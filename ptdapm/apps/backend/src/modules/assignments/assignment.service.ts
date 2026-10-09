import {
  type AssignableEmployeesQuery,
  type CreateAssignmentInput,
  NO_POSITION_TITLE,
  getTodayDateString,
  isTodayOrFutureDateString,
} from "@hrms/shared";
import { type SQL, and, desc, eq, ilike, inArray, isNull, or } from "drizzle-orm";
import { BadRequestError, NotFoundError } from "../../common/utils/errors";
import { db } from "../../db";
import { employeeAssignments, employees, orgUnits } from "../../db/schema";

type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];

/** Trạng thái hợp đồng cho phép bổ nhiệm (UC 1.38). */
const ASSIGNABLE_CONTRACT_STATUSES = ["valid", "renewal_wait"] as const;

function assertStartedOnNotPast(startedOn: string) {
  if (!isTodayOrFutureDateString(startedOn)) {
    throw new BadRequestError("Ngày bắt đầu không được ở trong quá khứ");
  }
}

async function getActiveOrgUnit(orgUnitId: string, action: "appoint" | "dismiss") {
  const [unit] = await db.select().from(orgUnits).where(eq(orgUnits.id, orgUnitId));
  if (!unit) throw new NotFoundError("Không tìm thấy đơn vị tổ chức");

  if (unit.status !== "active") {
    throw new BadRequestError(
      action === "appoint"
        ? "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm"
        : "Đơn vị này không còn hoạt động, không thể tiếp tục bãi nhiệm",
    );
  }

  return unit;
}

async function getEmployeeOrThrow(employeeId: string) {
  const [employee] = await db.select().from(employees).where(eq(employees.id, employeeId));
  if (!employee) throw new NotFoundError("Không tìm thấy nhân sự");
  return employee;
}

/** Các bổ nhiệm đang mở (bản ghi APPOINT chưa có ngày kết thúc) của nhân sự. */
async function listActiveAssignmentsByEmployee(employeeId: string, executor: Tx | typeof db = db) {
  return executor
    .select({
      id: employeeAssignments.id,
      orgUnitId: employeeAssignments.orgUnitId,
      positionTitle: employeeAssignments.positionTitle,
      startedOn: employeeAssignments.startedOn,
      createdAt: employeeAssignments.createdAt,
    })
    .from(employeeAssignments)
    .where(
      and(
        eq(employeeAssignments.employeeId, employeeId),
        eq(employeeAssignments.eventType, "APPOINT"),
        isNull(employeeAssignments.endedOn),
      ),
    )
    .orderBy(desc(employeeAssignments.startedOn), desc(employeeAssignments.createdAt));
}

async function syncEmployeeAssignmentState(
  tx: Tx,
  employeeId: string,
  assignment?: { orgUnitId: string; positionTitle: string | null },
) {
  if (assignment) {
    await tx
      .update(employees)
      .set({
        currentOrgUnitId: assignment.orgUnitId,
        currentPositionTitle: assignment.positionTitle ?? null,
        workStatus: "working",
        updatedAt: new Date(),
      })
      .where(eq(employees.id, employeeId));

    return;
  }

  await tx
    .update(employees)
    .set({
      currentOrgUnitId: null,
      currentPositionTitle: null,
      workStatus: "pending",
      updatedAt: new Date(),
    })
    .where(eq(employees.id, employeeId));
}

export async function listByOrgUnit(orgUnitId: string) {
  const [unit] = await db.select().from(orgUnits).where(eq(orgUnits.id, orgUnitId));
  if (!unit) throw new NotFoundError("Không tìm thấy đơn vị tổ chức");

  return db
    .select({
      id: employeeAssignments.id,
      employeeId: employeeAssignments.employeeId,
      positionTitle: employeeAssignments.positionTitle,
      eventType: employeeAssignments.eventType,
      startedOn: employeeAssignments.startedOn,
      endedOn: employeeAssignments.endedOn,
      note: employeeAssignments.note,
      staffCode: employees.staffCode,
      fullName: employees.fullName,
    })
    .from(employeeAssignments)
    .innerJoin(employees, eq(employeeAssignments.employeeId, employees.id))
    .where(eq(employeeAssignments.orgUnitId, orgUnitId))
    .orderBy(employeeAssignments.startedOn);
}

/**
 * Danh sách nhân sự có thể bổ nhiệm (UC 1.38):
 * - mode "new": đang chờ xét, hợp đồng còn hiệu lực/chờ gia hạn
 * - mode "transfer": đang công tác tại đơn vị nguồn, hợp đồng còn hiệu lực/chờ gia hạn
 */
export async function listAssignableEmployees(orgUnitId: string, query: AssignableEmployeesQuery) {
  const [unit] = await db
    .select({ id: orgUnits.id })
    .from(orgUnits)
    .where(eq(orgUnits.id, orgUnitId));
  if (!unit) throw new NotFoundError("Không tìm thấy đơn vị tổ chức");

  const conditions: (SQL | undefined)[] = [
    inArray(employees.contractStatus, [...ASSIGNABLE_CONTRACT_STATUSES]),
  ];
  if (query.search) {
    conditions.push(
      or(
        ilike(employees.fullName, `%${query.search}%`),
        ilike(employees.staffCode, `%${query.search}%`),
      ),
    );
  }

  if (query.mode === "new") {
    conditions.push(eq(employees.workStatus, "pending"));
    return db
      .select({ value: employees.id, label: employees.fullName, staffCode: employees.staffCode })
      .from(employees)
      .where(and(...conditions))
      .orderBy(employees.fullName)
      .limit(query.limit);
  }

  if (!query.sourceOrgUnitId || query.sourceOrgUnitId === orgUnitId) return [];

  conditions.push(eq(employees.workStatus, "working"));
  return db
    .selectDistinct({
      value: employees.id,
      label: employees.fullName,
      staffCode: employees.staffCode,
    })
    .from(employees)
    .innerJoin(employeeAssignments, eq(employeeAssignments.employeeId, employees.id))
    .where(
      and(
        ...conditions,
        eq(employeeAssignments.orgUnitId, query.sourceOrgUnitId),
        eq(employeeAssignments.eventType, "APPOINT"),
        isNull(employeeAssignments.endedOn),
      ),
    )
    .orderBy(employees.fullName)
    .limit(query.limit);
}

export async function appoint(orgUnitId: string, data: CreateAssignmentInput, userId?: string) {
  await getActiveOrgUnit(orgUnitId, "appoint");
  const employee = await getEmployeeOrThrow(data.employeeId);
  assertStartedOnNotPast(data.startedOn);

  if (employee.workStatus === "terminated") {
    throw new BadRequestError("Nhân sự đã thôi việc, không thể bổ nhiệm");
  }
  if (!(ASSIGNABLE_CONTRACT_STATUSES as readonly string[]).includes(employee.contractStatus)) {
    throw new BadRequestError(
      "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm",
    );
  }

  const activeAssignments = await listActiveAssignmentsByEmployee(data.employeeId);
  if (activeAssignments.some((assignment) => assignment.orgUnitId === orgUnitId)) {
    throw new BadRequestError("Nhân sự đã được bổ nhiệm tại đơn vị này");
  }

  if (data.sourceOrgUnitId) {
    // Điều chuyển (A1): nhân sự phải đang công tác tại đơn vị nguồn
    if (!activeAssignments.some((assignment) => assignment.orgUnitId === data.sourceOrgUnitId)) {
      throw new BadRequestError("Nhân sự không đang công tác tại đơn vị nguồn đã chọn");
    }
  } else if (employee.workStatus !== "pending" || activeAssignments.length > 0) {
    throw new BadRequestError(
      "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển",
    );
  }

  const positionTitle =
    data.positionTitle && data.positionTitle !== NO_POSITION_TITLE ? data.positionTitle : null;

  return db.transaction(async (tx) => {
    if (data.sourceOrgUnitId) {
      // Giữ nguyên eventType APPOINT, chỉ đóng bổ nhiệm cũ
      await tx
        .update(employeeAssignments)
        .set({ endedOn: data.startedOn })
        .where(
          and(
            eq(employeeAssignments.employeeId, data.employeeId),
            eq(employeeAssignments.orgUnitId, data.sourceOrgUnitId),
            eq(employeeAssignments.eventType, "APPOINT"),
            isNull(employeeAssignments.endedOn),
          ),
        );
    }

    const [assignment] = await tx
      .insert(employeeAssignments)
      .values({
        employeeId: data.employeeId,
        orgUnitId,
        positionTitle,
        eventType: "APPOINT",
        startedOn: data.startedOn,
        createdByUserId: userId,
      })
      .returning();

    await syncEmployeeAssignmentState(tx, data.employeeId, { orgUnitId, positionTitle });

    if (!assignment) throw new Error("Insert failed");
    return assignment;
  });
}

/**
 * Bãi nhiệm (UC 1.39): đóng bản ghi APPOINT (giữ lịch sử bổ nhiệm) và ghi thêm một
 * bản ghi DISMISS với started_on = ngày bãi nhiệm.
 */
export async function dismissAssignment(orgUnitId: string, assignmentId: string, userId?: string) {
  await getActiveOrgUnit(orgUnitId, "dismiss");

  const [assignment] = await db
    .select()
    .from(employeeAssignments)
    .where(
      and(eq(employeeAssignments.id, assignmentId), eq(employeeAssignments.orgUnitId, orgUnitId)),
    );

  if (!assignment || assignment.eventType !== "APPOINT") {
    throw new NotFoundError("Không tìm thấy bổ nhiệm");
  }
  if (assignment.endedOn) {
    throw new BadRequestError("Bổ nhiệm này đã kết thúc");
  }

  const today = getTodayDateString();

  return db.transaction(async (tx) => {
    const [updatedAssignment] = await tx
      .update(employeeAssignments)
      .set({ endedOn: today })
      .where(eq(employeeAssignments.id, assignmentId))
      .returning();

    await tx.insert(employeeAssignments).values({
      employeeId: assignment.employeeId,
      orgUnitId,
      positionTitle: assignment.positionTitle,
      eventType: "DISMISS",
      startedOn: today,
      endedOn: today,
      createdByUserId: userId,
    });

    const [nextAssignment] = await listActiveAssignmentsByEmployee(assignment.employeeId, tx);
    await syncEmployeeAssignmentState(tx, assignment.employeeId, nextAssignment);

    if (!updatedAssignment) throw new Error("Update failed");
    return updatedAssignment;
  });
}

export async function dismiss(orgUnitId: string, assignmentId: string, userId?: string) {
  const updatedAssignment = await dismissAssignment(orgUnitId, assignmentId, userId);
  return { id: updatedAssignment.id };
}
