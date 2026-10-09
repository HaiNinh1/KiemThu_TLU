import { type CreateTerminationInput, isManagerPosition } from "@hrms/shared";
import { and, desc, eq, isNull, sql } from "drizzle-orm";
import { BadRequestError, FieldValidationError, NotFoundError } from "../../common/utils/errors";
import { db } from "../../db";
import {
  employeeAssignments,
  employeeTerminations,
  employees,
  employmentContracts,
} from "../../db/schema";
import { auditLogs } from "../../db/schema/audit";
import { authUsers, session as sessionTable } from "../../db/schema/auth";
import { recomputeEmployeeContractStatus } from "../contracts/contract-status";
import { EMPLOYEE_NOT_FOUND_MESSAGE } from "../employees/employee-access";

export const ALREADY_TERMINATED_MESSAGE = "Nhân sự này đã được đánh dấu thôi việc trước đó.";
export const MANAGER_POSITION_MESSAGE =
  "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc.";
export const ACTIVE_CONTRACT_WARNING =
  "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn.";

// Contracts already in a final state are left untouched; everything else is expired on termination.
const FINAL_CONTRACT_STATUSES = sql`('expired', 'terminated')`;

export async function getByEmployeeId(employeeId: string) {
  const [emp] = await db
    .select({ id: employees.id })
    .from(employees)
    .where(eq(employees.id, employeeId))
    .limit(1);
  if (!emp) throw new NotFoundError(EMPLOYEE_NOT_FOUND_MESSAGE);

  const [termination] = await db
    .select()
    .from(employeeTerminations)
    .where(eq(employeeTerminations.employeeId, employeeId))
    .orderBy(desc(employeeTerminations.createdAt))
    .limit(1);

  return termination ?? null;
}

/** UC 1.33 A1: the employee still has a "Còn hiệu lực" contract ("Chờ gia hạn" does not count). */
async function hasActiveContract(employeeId: string, contractStatus: string) {
  if (contractStatus === "valid") return true;
  if (contractStatus === "renewal_wait") return false;
  const [validContract] = await db
    .select({ id: employmentContracts.id })
    .from(employmentContracts)
    .where(
      and(eq(employmentContracts.employeeId, employeeId), eq(employmentContracts.status, "valid")),
    )
    .limit(1);
  return !!validContract;
}

export async function terminate(employeeId: string, data: CreateTerminationInput, userId: string) {
  const [emp] = await db
    .select({
      id: employees.id,
      workStatus: employees.workStatus,
      contractStatus: employees.contractStatus,
      currentPositionTitle: employees.currentPositionTitle,
    })
    .from(employees)
    .where(eq(employees.id, employeeId))
    .limit(1);
  if (!emp) throw new NotFoundError(EMPLOYEE_NOT_FOUND_MESSAGE);

  // E1
  if (emp.workStatus === "terminated") {
    throw new BadRequestError(ALREADY_TERMINATED_MESSAGE);
  }

  // E2: still holds a management position
  const openAssignments = await db
    .select({ id: employeeAssignments.id, positionTitle: employeeAssignments.positionTitle })
    .from(employeeAssignments)
    .where(
      and(eq(employeeAssignments.employeeId, employeeId), isNull(employeeAssignments.endedOn)),
    );
  if (
    isManagerPosition(emp.currentPositionTitle) ||
    openAssignments.some((a) => isManagerPosition(a.positionTitle))
  ) {
    throw new BadRequestError(MANAGER_POSITION_MESSAGE);
  }

  // A1: a valid contract is liquidated early, which needs a reason
  const liquidatesContract = await hasActiveContract(employeeId, emp.contractStatus);
  if (liquidatesContract && !data.contractLiquidationReason) {
    throw new FieldValidationError(
      { contractLiquidationReason: "Lý do thanh lý hợp đồng trước hạn không được để trống" },
      ACTIVE_CONTRACT_WARNING,
    );
  }
  const contractLiquidationReason = liquidatesContract
    ? (data.contractLiquidationReason ?? null)
    : null;

  return await db.transaction(async (tx) => {
    const [termination] = await tx
      .insert(employeeTerminations)
      .values({
        employeeId,
        terminatedOn: data.terminatedOn,
        reason: data.reason,
        contractLiquidationReason,
        isAuto: false,
        createdByUserId: userId,
      })
      .returning();

    await tx
      .update(employees)
      .set({
        workStatus: "terminated",
        currentOrgUnitId: null,
        currentPositionTitle: null,
        terminatedOn: data.terminatedOn,
        terminationReason: data.reason,
        updatedAt: new Date(),
      })
      .where(eq(employees.id, employeeId));

    await tx
      .update(employmentContracts)
      .set({
        status: "expired",
        terminatedOn: data.terminatedOn,
        terminationReason: contractLiquidationReason ?? data.reason,
        updatedAt: new Date(),
      })
      .where(
        and(
          eq(employmentContracts.employeeId, employeeId),
          sql`${employmentContracts.status} not in ${FINAL_CONTRACT_STATUSES}`,
        ),
      );
    // "expired" when the employee had contracts, "none" when they never had one.
    await recomputeEmployeeContractStatus(tx, employeeId);

    // Only non-manager assignments can be open here (managers are blocked above).
    await tx
      .update(employeeAssignments)
      .set({ endedOn: data.terminatedOn, eventType: "DISMISS" })
      .where(
        and(eq(employeeAssignments.employeeId, employeeId), isNull(employeeAssignments.endedOn)),
      );

    const [linkedUser] = await tx
      .select({ id: authUsers.id })
      .from(authUsers)
      .where(eq(authUsers.employeeId, employeeId))
      .limit(1);

    if (linkedUser) {
      await tx
        .update(authUsers)
        .set({ status: "locked", updatedAt: new Date() })
        .where(eq(authUsers.id, linkedUser.id));
      await tx.delete(sessionTable).where(eq(sessionTable.userId, linkedUser.id));
    }

    await tx.insert(auditLogs).values({
      actorUserId: userId,
      action: "TERMINATE",
      entityType: "employee",
      entityId: employeeId,
      oldValues: { workStatus: emp.workStatus, contractStatus: emp.contractStatus },
      newValues: {
        workStatus: "terminated",
        terminatedOn: data.terminatedOn,
        reason: data.reason,
        contractLiquidationReason,
        lockedUserId: linkedUser?.id ?? null,
      },
    });

    return termination!;
  });
}
