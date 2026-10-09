import {
  CONTRACT_PERIOD_INVALID_MESSAGE,
  type ContractDocStatusCode,
  type ContractStatusCode,
  type CreateEmploymentContractInput,
  type PaginatedResponse,
  type TerminateContractInput,
  type UpdateEmploymentContractInput,
} from "@hrms/shared";
import { type SQL, and, count, desc, eq, inArray, ne } from "drizzle-orm";
import {
  BadRequestError,
  ConflictError,
  FieldValidationError,
  NotFoundError,
} from "../../common/utils/errors";
import { buildPaginatedResponse, countRows } from "../../common/utils/pagination";
import { db } from "../../db";
import { auditLogs } from "../../db/schema/audit";
import {
  type ContractType,
  type EmploymentContract,
  contractTypes,
  employmentContracts,
} from "../../db/schema/contracts";
import { employees } from "../../db/schema/employees";
import { orgUnits } from "../../db/schema/organization";
import {
  type DbOrTx,
  contractEndDate,
  daysBetween,
  isDurationWithin,
  recomputeEmployeeContractStatus,
  toDateString,
} from "./contract-status";

const CANNOT_CREATE_MESSAGE = "Không thể tạo hợp đồng mới";
const CHOOSE_OTHER_TYPE_MESSAGE = "Vui lòng chọn loại hợp đồng khác.";
const EDIT_NOT_EFFECTIVE_ONLY_MESSAGE = "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.";
const TERMINATE_VALID_ONLY_MESSAGE = "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực";
const EFFECTIVE_AFTER_TODAY_MESSAGE = "Ngày hiệu lực phải sau ngày hiện tại";

async function getContractType(contractTypeId: string): Promise<ContractType> {
  const [item] = await db
    .select()
    .from(contractTypes)
    .where(eq(contractTypes.id, contractTypeId))
    .limit(1);
  if (!item) throw new NotFoundError("Không tìm thấy loại hợp đồng");
  return item;
}

/** Discontinued types cannot be chosen for a new or edited contract (UC 1.22). */
async function getSelectableContractType(contractTypeId: string): Promise<ContractType> {
  const type = await getContractType(contractTypeId);
  if (type.status !== "active") {
    throw new FieldValidationError(
      { contractTypeId: "Loại hợp đồng đã ngừng sử dụng" },
      "Loại hợp đồng đã ngừng sử dụng",
    );
  }
  return type;
}

async function ensureOrgUnitExists(orgUnitId: string): Promise<void> {
  const [item] = await db
    .select({ id: orgUnits.id })
    .from(orgUnits)
    .where(eq(orgUnits.id, orgUnitId))
    .limit(1);
  if (!item) throw new NotFoundError("Không tìm thấy đơn vị");
}

async function ensureContractNoUnique(contractNo: string, exceptId?: string): Promise<void> {
  const conditions: SQL[] = [eq(employmentContracts.contractNo, contractNo)];
  if (exceptId) conditions.push(ne(employmentContracts.id, exceptId));
  const [existing] = await db
    .select({ id: employmentContracts.id })
    .from(employmentContracts)
    .where(and(...conditions))
    .limit(1);
  if (existing) throw new ConflictError("Số hợp đồng đã tồn tại");
}

/**
 * UC 1.25 step 4: the employee must exist and have contract status "none", "renewal_wait",
 * "expired" while not terminated (e.g. after an early termination, UC 1.28),
 * or "valid" with the remaining days of the current contract ≤ its type's renewal grace days.
 */
async function assertEmployeeEligible(employeeId: string, today: string) {
  const [employee] = await db
    .select({
      id: employees.id,
      staffCode: employees.staffCode,
      fullName: employees.fullName,
      contractStatus: employees.contractStatus,
      workStatus: employees.workStatus,
    })
    .from(employees)
    .where(eq(employees.id, employeeId))
    .limit(1);
  if (!employee) throw new BadRequestError(CANNOT_CREATE_MESSAGE);

  if (employee.contractStatus === "none" || employee.contractStatus === "renewal_wait") {
    return employee;
  }

  if (employee.contractStatus === "expired" && employee.workStatus !== "terminated") {
    return employee;
  }

  if (employee.contractStatus === "valid") {
    const [current] = await db
      .select({
        effectiveTo: employmentContracts.effectiveTo,
        renewalGraceDays: contractTypes.renewalGraceDays,
      })
      .from(employmentContracts)
      .innerJoin(contractTypes, eq(employmentContracts.contractTypeId, contractTypes.id))
      .where(
        and(
          eq(employmentContracts.employeeId, employeeId),
          eq(employmentContracts.status, "valid"),
        ),
      )
      .orderBy(desc(employmentContracts.effectiveTo))
      .limit(1);
    if (!current || daysBetween(today, current.effectiveTo) <= current.renewalGraceDays) {
      return employee;
    }
  }

  throw new BadRequestError(CANNOT_CREATE_MESSAGE);
}

/** UC 1.25 step 6: an employee can sign a type at most 1 + maxRenewals times. */
async function assertSigningLimit(
  employeeId: string,
  type: ContractType,
  exceptContractId?: string,
): Promise<number> {
  const conditions: SQL[] = [
    eq(employmentContracts.employeeId, employeeId),
    eq(employmentContracts.contractTypeId, type.id),
  ];
  if (exceptContractId) conditions.push(ne(employmentContracts.id, exceptContractId));
  const [row] = await db
    .select({ total: count() })
    .from(employmentContracts)
    .where(and(...conditions));
  const signed = row?.total ?? 0;
  if (signed >= 1 + type.maxRenewals) throw new BadRequestError(CHOOSE_OTHER_TYPE_MESSAGE);
  return signed;
}

async function listOtherContracts(employeeId: string, exceptContractId?: string) {
  const conditions: SQL[] = [eq(employmentContracts.employeeId, employeeId)];
  if (exceptContractId) conditions.push(ne(employmentContracts.id, exceptContractId));
  return db
    .select({
      effectiveFrom: employmentContracts.effectiveFrom,
      effectiveTo: employmentContracts.effectiveTo,
      terminatedOn: employmentContracts.terminatedOn,
    })
    .from(employmentContracts)
    .where(and(...conditions));
}

async function writeAudit(
  tx: DbOrTx,
  actorUserId: string,
  action: string,
  entityId: string,
  oldValues?: Record<string, unknown>,
  newValues?: Record<string, unknown>,
) {
  await tx.insert(auditLogs).values({
    actorUserId,
    action,
    entityType: "employment_contract",
    entityId,
    oldValues,
    newValues,
  });
}

export async function getByIdForEmployee(
  employeeId: string,
  id: string,
): Promise<EmploymentContract> {
  const [item] = await db
    .select()
    .from(employmentContracts)
    .where(and(eq(employmentContracts.id, id), eq(employmentContracts.employeeId, employeeId)));

  if (!item) throw new NotFoundError("Không tìm thấy hợp đồng");
  return item;
}

export async function listByEmployee(
  employeeId: string,
  page: number,
  pageSize: number,
  status?: ContractDocStatusCode,
): Promise<PaginatedResponse<EmploymentContract>> {
  const conditions: SQL[] = [eq(employmentContracts.employeeId, employeeId)];
  if (status) conditions.push(eq(employmentContracts.status, status));
  const where = and(...conditions);

  const [items, total]: [EmploymentContract[], number] = await Promise.all([
    db
      .select()
      .from(employmentContracts)
      .where(where)
      .limit(pageSize)
      .offset((page - 1) * pageSize)
      .orderBy(employmentContracts.createdAt),
    countRows(employmentContracts, where),
  ]);

  return buildPaginatedResponse(items, total, page, pageSize);
}

export interface ContractEligibility {
  employeeId: string;
  staffCode: string;
  fullName: string;
  contractStatus: ContractStatusCode;
  contractType?: {
    id: string;
    contractTypeName: string;
    minMonths: number;
    maxMonths: number;
    signedCount: number;
    maxSignings: number;
  };
}

/** UC 1.25 steps 3-6: check the employee code, then (optionally) the chosen contract type. */
export async function checkEligibility(
  employeeCode: string,
  contractTypeId?: string,
  today = toDateString(new Date()),
): Promise<ContractEligibility> {
  const [found] = await db
    .select({ id: employees.id })
    .from(employees)
    .where(eq(employees.staffCode, employeeCode))
    .limit(1);
  if (!found) throw new BadRequestError(CANNOT_CREATE_MESSAGE);

  const employee = await assertEmployeeEligible(found.id, today);
  const result: ContractEligibility = {
    employeeId: employee.id,
    staffCode: employee.staffCode,
    fullName: employee.fullName,
    contractStatus: employee.contractStatus,
  };

  if (contractTypeId) {
    const type = await getSelectableContractType(contractTypeId);
    const signedCount = await assertSigningLimit(employee.id, type);
    result.contractType = {
      id: type.id,
      contractTypeName: type.contractTypeName,
      minMonths: type.minMonths,
      maxMonths: type.maxMonths,
      signedCount,
      maxSignings: 1 + type.maxRenewals,
    };
  }
  return result;
}

export async function create(
  employeeId: string,
  data: CreateEmploymentContractInput,
  createdByUserId: string,
): Promise<EmploymentContract> {
  const today = toDateString(new Date());

  await assertEmployeeEligible(employeeId, today);
  const type = await getSelectableContractType(data.contractTypeId);
  await assertSigningLimit(employeeId, type);

  // E3: duration outside [min, max] months, or not strictly after every earlier contract
  const others = await listOtherContracts(employeeId);
  const overlaps = others.some((c) => data.effectiveFrom <= contractEndDate(c));
  if (
    overlaps ||
    !isDurationWithin(data.effectiveFrom, data.effectiveTo, type.minMonths, type.maxMonths)
  ) {
    throw new BadRequestError(CONTRACT_PERIOD_INVALID_MESSAGE);
  }

  await ensureOrgUnitExists(data.orgUnitId);
  await ensureContractNoUnique(data.contractNo);

  const status: ContractDocStatusCode = data.effectiveFrom > today ? "not_effective" : "valid";

  return db.transaction(async (tx) => {
    const [created] = await tx
      .insert(employmentContracts)
      .values({ ...data, employeeId, status, createdByUserId })
      .returning();
    if (!created) throw new BadRequestError("Không thể tạo hợp đồng");

    await writeAudit(tx, createdByUserId, "CREATE", created.id, undefined, created);
    await recomputeEmployeeContractStatus(tx, employeeId);
    return created;
  });
}

/** UC 1.27: only contracts that are still "not_effective" can be edited. */
export async function update(
  employeeId: string,
  id: string,
  data: UpdateEmploymentContractInput,
  actorUserId: string,
): Promise<EmploymentContract> {
  const today = toDateString(new Date());
  const current = await getByIdForEmployee(employeeId, id);

  // Re-check at save time: the contract may have become effective since it was opened
  if (current.status !== "not_effective" || current.effectiveFrom <= today) {
    throw new BadRequestError(EDIT_NOT_EFFECTIVE_ONLY_MESSAGE);
  }

  const next = { ...current, ...data };

  if (next.effectiveFrom <= today) {
    throw new FieldValidationError(
      { effectiveFrom: EFFECTIVE_AFTER_TODAY_MESSAGE },
      EFFECTIVE_AFTER_TODAY_MESSAGE,
    );
  }

  let type: ContractType;
  if (next.contractTypeId !== current.contractTypeId) {
    type = await getSelectableContractType(next.contractTypeId);
    await assertSigningLimit(employeeId, type, id);
  } else {
    type = await getContractType(next.contractTypeId);
  }

  const others = await listOtherContracts(employeeId, id);
  const overlaps = others.some(
    (c) => next.effectiveFrom <= contractEndDate(c) && c.effectiveFrom <= next.effectiveTo,
  );
  if (
    overlaps ||
    !isDurationWithin(next.effectiveFrom, next.effectiveTo, type.minMonths, type.maxMonths)
  ) {
    throw new BadRequestError(CONTRACT_PERIOD_INVALID_MESSAGE);
  }

  if (data.orgUnitId) await ensureOrgUnitExists(data.orgUnitId);
  if (data.contractNo) await ensureContractNoUnique(data.contractNo, id);

  return db.transaction(async (tx) => {
    const [updated] = await tx
      .update(employmentContracts)
      .set({ ...data, updatedAt: new Date() })
      .where(and(eq(employmentContracts.id, id), eq(employmentContracts.employeeId, employeeId)))
      .returning();
    if (!updated) throw new BadRequestError("Không thể cập nhật hợp đồng");

    await writeAudit(tx, actorUserId, "UPDATE", id, current, updated);
    await recomputeEmployeeContractStatus(tx, employeeId);
    return updated;
  });
}

/** UC 1.28: early termination of a "valid" contract. */
export async function terminate(
  employeeId: string,
  id: string,
  data: TerminateContractInput,
  actorUserId: string,
): Promise<{ contract: EmploymentContract; noValidContractLeft: boolean }> {
  const current = await getByIdForEmployee(employeeId, id);
  if (current.status !== "valid") throw new BadRequestError(TERMINATE_VALID_ONLY_MESSAGE);

  // "Trước hạn": effectiveFrom ≤ terminatedOn < effectiveTo.
  if (data.terminatedOn < current.effectiveFrom || data.terminatedOn >= current.effectiveTo) {
    const message = "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn";
    throw new FieldValidationError({ terminatedOn: message }, message);
  }

  return db.transaction(async (tx) => {
    const [contract] = await tx
      .update(employmentContracts)
      .set({
        status: "expired",
        terminatedOn: data.terminatedOn,
        terminationReason: data.reason,
        updatedAt: new Date(),
      })
      .where(eq(employmentContracts.id, id))
      .returning();
    if (!contract) throw new BadRequestError("Không thể chấm dứt hợp đồng");

    await writeAudit(
      tx,
      actorUserId,
      "TERMINATE",
      id,
      { status: current.status },
      { status: contract.status, terminatedOn: data.terminatedOn, reason: data.reason },
    );
    await recomputeEmployeeContractStatus(tx, employeeId);

    const [remaining] = await tx
      .select({ total: count() })
      .from(employmentContracts)
      .where(
        and(
          eq(employmentContracts.employeeId, employeeId),
          inArray(employmentContracts.status, ["valid", "renewal_wait"]),
        ),
      );

    return { contract, noValidContractLeft: (remaining?.total ?? 0) === 0 };
  });
}

export async function remove(employeeId: string, id: string): Promise<{ id: string }> {
  await getByIdForEmployee(employeeId, id);

  await db.transaction(async (tx) => {
    await tx
      .delete(employmentContracts)
      .where(and(eq(employmentContracts.id, id), eq(employmentContracts.employeeId, employeeId)));
    await recomputeEmployeeContractStatus(tx, employeeId);
  });
  return { id };
}
