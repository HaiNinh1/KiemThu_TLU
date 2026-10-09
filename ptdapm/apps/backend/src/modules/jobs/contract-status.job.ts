import { and, eq, gt, inArray, isNull, lt, lte, ne } from "drizzle-orm";
import { db } from "../../db";
import { auditLogs } from "../../db/schema/audit";
import { authUsers, session as sessionTable } from "../../db/schema/auth";
import { contractTypes, employmentContracts } from "../../db/schema/contracts";
import { employeeAssignments, employeeTerminations, employees } from "../../db/schema/employees";
import {
  type DbOrTx,
  daysBetween,
  recomputeEmployeeContractStatus,
  toDateString,
} from "../contracts/contract-status";

export const AUTO_TERMINATION_REASON = "Hết hạn hợp đồng, không gia hạn";

export interface ContractStatusJobResult {
  /** not_effective → valid */
  activated: number;
  /** valid → renewal_wait */
  renewalWait: number;
  /** renewal_wait → expired */
  expired: number;
  /** employees automatically terminated (UC 1.34 A1) */
  terminatedEmployees: number;
}

export interface ContractStatusJobOptions {
  /** Restrict the run to these employees (used by tests to avoid touching other data). */
  employeeIds?: string[];
}

/**
 * UC 1.34 — daily contract status job. Idempotent: expired contracts and already
 * terminated employees are left untouched.
 */
export async function runContractStatusJob(
  today: Date = new Date(),
  options: ContractStatusJobOptions = {},
): Promise<ContractStatusJobResult> {
  const todayStr = toDateString(today);
  const scope = options.employeeIds
    ? inArray(employmentContracts.employeeId, options.employeeIds)
    : undefined;
  const result: ContractStatusJobResult = {
    activated: 0,
    renewalWait: 0,
    expired: 0,
    terminatedEmployees: 0,
  };
  if (options.employeeIds?.length === 0) return result;

  // 1. "Chưa có hiệu lực" with effective date ≤ today → "Còn hiệu lực"
  const toActivate = await db
    .select({ id: employmentContracts.id, employeeId: employmentContracts.employeeId })
    .from(employmentContracts)
    .where(
      and(
        eq(employmentContracts.status, "not_effective"),
        lte(employmentContracts.effectiveFrom, todayStr),
        scope,
      ),
    );
  for (const contract of toActivate) {
    await db.transaction(async (tx) => {
      await tx
        .update(employmentContracts)
        .set({ status: "valid", updatedAt: new Date() })
        .where(eq(employmentContracts.id, contract.id));
      await recomputeEmployeeContractStatus(tx, contract.employeeId);
    });
    result.activated++;
  }

  // 2. "Còn hiệu lực" with days left ≤ renewal grace days → "Chờ gia hạn"
  const validContracts = await db
    .select({
      id: employmentContracts.id,
      employeeId: employmentContracts.employeeId,
      effectiveTo: employmentContracts.effectiveTo,
      renewalGraceDays: contractTypes.renewalGraceDays,
    })
    .from(employmentContracts)
    .innerJoin(contractTypes, eq(employmentContracts.contractTypeId, contractTypes.id))
    .where(and(eq(employmentContracts.status, "valid"), scope));
  for (const contract of validContracts) {
    if (daysBetween(todayStr, contract.effectiveTo) > contract.renewalGraceDays) continue;
    await db.transaction(async (tx) => {
      await tx
        .update(employmentContracts)
        .set({ status: "renewal_wait", updatedAt: new Date() })
        .where(eq(employmentContracts.id, contract.id));
      await recomputeEmployeeContractStatus(tx, contract.employeeId);
    });
    result.renewalWait++;
  }

  // 3. "Chờ gia hạn" past its expiry date (expiry < today) → "Hết hiệu lực".
  //    Without a newer contract the employee is terminated automatically (A1).
  const overdue = await db
    .select({
      id: employmentContracts.id,
      employeeId: employmentContracts.employeeId,
      effectiveFrom: employmentContracts.effectiveFrom,
    })
    .from(employmentContracts)
    .where(
      and(
        eq(employmentContracts.status, "renewal_wait"),
        lt(employmentContracts.effectiveTo, todayStr),
        scope,
      ),
    );
  for (const contract of overdue) {
    const [newer] = await db
      .select({ id: employmentContracts.id })
      .from(employmentContracts)
      .where(
        and(
          eq(employmentContracts.employeeId, contract.employeeId),
          ne(employmentContracts.id, contract.id),
          ne(employmentContracts.status, "expired"),
          gt(employmentContracts.effectiveFrom, contract.effectiveFrom),
        ),
      )
      .limit(1);

    const terminated = await db.transaction(async (tx) => {
      await tx
        .update(employmentContracts)
        .set({ status: "expired", updatedAt: new Date() })
        .where(eq(employmentContracts.id, contract.id));

      const [employee] = await tx
        .select({ workStatus: employees.workStatus })
        .from(employees)
        .where(eq(employees.id, contract.employeeId))
        .limit(1);

      if (newer || !employee || employee.workStatus === "terminated") {
        if (employee && employee.workStatus !== "terminated") {
          await recomputeEmployeeContractStatus(tx, contract.employeeId);
        }
        return false;
      }

      await terminateEmployee(tx, contract.employeeId, todayStr);
      return true;
    });

    result.expired++;
    if (terminated) result.terminatedEmployees++;
  }

  return result;
}

async function terminateEmployee(tx: DbOrTx, employeeId: string, terminatedOn: string) {
  await tx.insert(employeeTerminations).values({
    employeeId,
    terminatedOn,
    reason: AUTO_TERMINATION_REASON,
    isAuto: true,
  });

  await tx
    .update(employees)
    .set({
      workStatus: "terminated",
      contractStatus: "expired",
      currentOrgUnitId: null,
      currentPositionTitle: null,
      terminatedOn,
      terminationReason: AUTO_TERMINATION_REASON,
      updatedAt: new Date(),
    })
    .where(eq(employees.id, employeeId));

  await tx
    .update(employeeAssignments)
    .set({ endedOn: terminatedOn, eventType: "DISMISS" })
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
    await tx.insert(auditLogs).values({
      action: "AUTO_LOCK",
      entityType: "auth_user",
      entityId: linkedUser.id,
      newValues: { status: "locked" },
      metadata: { source: "contract-status-job", employeeId },
    });
  }

  await tx.insert(auditLogs).values({
    action: "AUTO_TERMINATE",
    entityType: "employee",
    entityId: employeeId,
    newValues: { workStatus: "terminated", terminatedOn, reason: AUTO_TERMINATION_REASON },
    metadata: { source: "contract-status-job" },
  });
}
