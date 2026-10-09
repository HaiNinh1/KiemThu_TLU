import type { CreateEvaluationInput, PaginatedResponse, UpdateEvaluationInput } from "@hrms/shared";
import { type SQL, and, eq, ne, sql } from "drizzle-orm";
import { BadRequestError, NotFoundError } from "../../common/utils/errors";
import { buildPaginatedResponse, countRows } from "../../common/utils/pagination";
import { db } from "../../db";
import { auditLogs } from "../../db/schema/audit";
import { employees } from "../../db/schema/employees";
import { type EmployeeEvaluation, employeeEvaluations } from "../../db/schema/evaluations";

export const TERMINATED_EMPLOYEE_MESSAGE = "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc.";

/**
 * Keeps only the fields of the chosen evaluation type: a discipline has no decision number
 * or reward fields (UC 1.40), a reward has no discipline fields.
 */
function toEvaluationColumns(data: CreateEvaluationInput) {
  const isReward = data.evalType === "REWARD";
  return {
    evalType: data.evalType,
    decisionOn: data.decisionOn || null,
    rewardType: isReward ? (data.rewardType ?? null) : null,
    rewardName: isReward ? (data.rewardName ?? null) : null,
    decisionNo: isReward ? (data.decisionNo ?? null) : null,
    content: isReward ? (data.content ?? null) : null,
    rewardAmount: isReward ? (data.rewardAmount ?? null) : null,
    disciplineType: isReward ? null : (data.disciplineType ?? null),
    disciplineName: isReward ? null : (data.disciplineName ?? null),
    reason: isReward ? null : (data.reason ?? null),
    actionForm: isReward ? null : (data.actionForm ?? null),
    visibleToEmployee: data.visibleToEmployee ?? true,
    visibleToTckt: data.visibleToTckt ?? true,
  };
}

async function ensureEmployeeExists(employeeId: string) {
  const [employee] = await db
    .select({ id: employees.id, workStatus: employees.workStatus })
    .from(employees)
    .where(eq(employees.id, employeeId));

  if (!employee) throw new NotFoundError("Không tìm thấy nhân sự");
  return employee;
}

function ensureEmployeeCanBeEvaluated(workStatus: string) {
  if (workStatus === "terminated") {
    throw new BadRequestError(TERMINATED_EMPLOYEE_MESSAGE);
  }
}

async function ensureEvaluationExists(
  employeeId: string,
  evaluationId: string,
): Promise<EmployeeEvaluation> {
  const [evaluation] = await db
    .select()
    .from(employeeEvaluations)
    .where(
      and(eq(employeeEvaluations.id, evaluationId), eq(employeeEvaluations.employeeId, employeeId)),
    );

  if (!evaluation) throw new NotFoundError("Không tìm thấy bản đánh giá");
  return evaluation;
}

/**
 * Check if a decision number already exists for the same employee within the same year
 * (scoped per employee: a group reward shares one decision number across many people)
 * @param employeeId - The employee the evaluation belongs to
 * @param decisionNo - The decision number to check
 * @param decisionOn - The decision date (to extract year)
 * @param excludeId - Optional ID to exclude (for update operations)
 * @throws BadRequestError if a duplicate is found
 */
async function ensureDecisionNoNotDuplicate(
  employeeId: string,
  decisionNo: string | null | undefined,
  decisionOn: string | null | undefined,
  excludeId?: string,
): Promise<void> {
  if (!decisionNo || !decisionOn) return;

  const year = decisionOn.slice(0, 4);
  const startOfYear = `${year}-01-01`;
  const endOfYear = `${year}-12-31`;

  const conditions: SQL[] = [
    eq(employeeEvaluations.employeeId, employeeId),
    eq(employeeEvaluations.decisionNo, decisionNo),
    sql`${employeeEvaluations.decisionOn} >= ${startOfYear}`,
    sql`${employeeEvaluations.decisionOn} <= ${endOfYear}`,
  ];

  if (excludeId) {
    conditions.push(ne(employeeEvaluations.id, excludeId));
  }

  const [existing] = await db
    .select({ id: employeeEvaluations.id })
    .from(employeeEvaluations)
    .where(and(...conditions))
    .limit(1);

  if (existing) {
    throw new BadRequestError(
      `Số quyết định "${decisionNo}" đã tồn tại trong năm ${year}. Vui lòng sử dụng số quyết định khác.`,
    );
  }
}

export async function list(
  employeeId: string,
  page: number,
  pageSize: number,
  evalType?: string,
): Promise<PaginatedResponse<EmployeeEvaluation>> {
  await ensureEmployeeExists(employeeId);

  const conditions: SQL[] = [eq(employeeEvaluations.employeeId, employeeId)];

  if (evalType) {
    conditions.push(eq(employeeEvaluations.evalType, evalType));
  }

  const where = and(...conditions);

  const [items, total] = await Promise.all([
    db
      .select()
      .from(employeeEvaluations)
      .where(where)
      .limit(pageSize)
      .offset((page - 1) * pageSize)
      .orderBy(employeeEvaluations.createdAt),
    countRows(employeeEvaluations, where),
  ]);

  return buildPaginatedResponse(items, total, page, pageSize);
}

export async function getById(
  employeeId: string,
  evaluationId: string,
): Promise<EmployeeEvaluation> {
  await ensureEmployeeExists(employeeId);
  return ensureEvaluationExists(employeeId, evaluationId);
}

export async function create(
  employeeId: string,
  data: CreateEvaluationInput,
  actorUserId: string,
): Promise<EmployeeEvaluation> {
  const employee = await ensureEmployeeExists(employeeId);
  ensureEmployeeCanBeEvaluated(employee.workStatus);

  const values = toEvaluationColumns(data);
  // Check for duplicate decision number within the same year
  await ensureDecisionNoNotDuplicate(employeeId, values.decisionNo, values.decisionOn);

  const [created] = await db.transaction(async (tx) => {
    const [row] = await tx
      .insert(employeeEvaluations)
      .values({ employeeId, ...values, createdByUserId: actorUserId })
      .returning();

    if (!row) throw new Error("Insert evaluation failed");

    await tx.insert(auditLogs).values({
      actorUserId,
      action: "CREATE",
      entityType: "employee_evaluation",
      entityId: row.id,
      newValues: { employeeId, ...values },
    });

    return [row] as const;
  });

  if (!created) throw new Error("Insert evaluation failed");

  return created;
}

export async function update(
  employeeId: string,
  evaluationId: string,
  data: UpdateEvaluationInput,
  actorUserId: string,
): Promise<EmployeeEvaluation> {
  const employee = await ensureEmployeeExists(employeeId);
  ensureEmployeeCanBeEvaluated(employee.workStatus);
  const existing = await ensureEvaluationExists(employeeId, evaluationId);

  // Check for duplicate decision number within the same year (excluding current record)
  const values = toEvaluationColumns(data);
  await ensureDecisionNoNotDuplicate(
    employeeId,
    values.decisionNo,
    values.decisionOn,
    evaluationId,
  );

  const [updated] = await db.transaction(async (tx) => {
    const [row] = await tx
      .update(employeeEvaluations)
      .set(values)
      .where(eq(employeeEvaluations.id, evaluationId))
      .returning();

    if (!row) throw new Error("Update evaluation failed");

    await tx.insert(auditLogs).values({
      actorUserId,
      action: "UPDATE",
      entityType: "employee_evaluation",
      entityId: evaluationId,
      oldValues: existing,
      newValues: values,
    });

    return [row] as const;
  });

  if (!updated) throw new Error("Update evaluation failed");

  return updated;
}

export async function remove(
  employeeId: string,
  evaluationId: string,
  actorUserId: string,
): Promise<{ id: string }> {
  await ensureEmployeeExists(employeeId);
  const existing = await ensureEvaluationExists(employeeId, evaluationId);

  await db.transaction(async (tx) => {
    await tx.delete(employeeEvaluations).where(eq(employeeEvaluations.id, evaluationId));

    await tx.insert(auditLogs).values({
      actorUserId,
      action: "DELETE",
      entityType: "employee_evaluation",
      entityId: evaluationId,
      oldValues: { evalType: existing.evalType, employeeId },
    });
  });

  return { id: evaluationId };
}
