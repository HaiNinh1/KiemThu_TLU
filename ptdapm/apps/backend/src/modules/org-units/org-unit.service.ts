import {
  ContractDocStatus,
  type ContractDocStatusCode,
  type CreateOrgUnitInput,
  type UpdateOrgUnitInput,
  dissolveOrgUnitSchema,
  getTodayDateString,
  isManagerPosition,
  mergeOrgUnitSchema,
} from "@hrms/shared";
import { type SQL, and, desc, eq, ilike, inArray, isNull, or } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { BadRequestError, ConflictError, NotFoundError } from "../../common/utils/errors";
import { db } from "../../db";
import {
  type OrgUnit,
  campuses,
  employeeAssignments,
  employees,
  employmentContracts,
  files,
  orgUnitStatusEvents,
  orgUnits,
} from "../../db/schema";

type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];

const INACTIVE_UNIT_MESSAGE = "Đơn vị này không còn hoạt động";

// ── Tree ────────────────────────────────────────────────────────────────────

export interface OrgUnitTreeNode extends OrgUnit {
  children: OrgUnitTreeNode[];
}

export async function getTree(campusId?: string): Promise<OrgUnitTreeNode[]> {
  const allUnits = await db.select().from(orgUnits).orderBy(orgUnits.unitName);

  const map = new Map<string, OrgUnitTreeNode>();
  for (const u of allUnits) {
    map.set(u.id, { ...u, children: [] });
  }

  const roots: OrgUnitTreeNode[] = [];
  for (const node of map.values()) {
    if (node.parentId && map.has(node.parentId)) {
      map.get(node.parentId)!.children.push(node);
    } else {
      roots.push(node);
    }
  }

  return roots;
}

// ── Dropdown ────────────────────────────────────────────────────────────────

export async function dropdown(search?: string, limit = 20) {
  let where: SQL | undefined = eq(orgUnits.status, "active");
  if (search) {
    where = and(
      where,
      or(ilike(orgUnits.unitName, `%${search}%`), ilike(orgUnits.unitCode, `%${search}%`)),
    );
  }

  const items = await db
    .select({ value: orgUnits.id, label: orgUnits.unitName })
    .from(orgUnits)
    .where(where)
    .limit(limit)
    .orderBy(orgUnits.unitName);

  return items;
}

// ── CRUD ────────────────────────────────────────────────────────────────────

export async function getById(id: string) {
  const [item] = await db.select().from(orgUnits).where(eq(orgUnits.id, id));
  if (!item) throw new NotFoundError("Không tìm thấy đơn vị tổ chức");
  return item;
}

export async function getDetail(id: string) {
  const unit = await getById(id);

  const children = await db
    .select()
    .from(orgUnits)
    .where(eq(orgUnits.parentId, id))
    .orderBy(orgUnits.unitName);

  const assignments = await db
    .select({
      id: employeeAssignments.id,
      employeeId: employeeAssignments.employeeId,
      positionTitle: employeeAssignments.positionTitle,
      startedOn: employeeAssignments.startedOn,
      endedOn: employeeAssignments.endedOn,
      staffCode: employees.staffCode,
      fullName: employees.fullName,
      workStatus: employees.workStatus,
      contractStatus: employees.contractStatus,
    })
    .from(employeeAssignments)
    .innerJoin(employees, eq(employeeAssignments.employeeId, employees.id))
    .where(
      and(
        eq(employeeAssignments.orgUnitId, id),
        eq(employeeAssignments.eventType, "APPOINT"),
        isNull(employeeAssignments.endedOn),
      ),
    )
    .orderBy(employeeAssignments.startedOn);

  const mergedInto = alias(orgUnits, "merged_into");
  const statusEvents = await db
    .select({
      id: orgUnitStatusEvents.id,
      orgUnitId: orgUnitStatusEvents.orgUnitId,
      eventType: orgUnitStatusEvents.eventType,
      effectiveOn: orgUnitStatusEvents.effectiveOn,
      decisionNo: orgUnitStatusEvents.decisionNo,
      decisionOn: orgUnitStatusEvents.decisionOn,
      decisionFileId: orgUnitStatusEvents.decisionFileId,
      decisionFileName: files.originalName,
      reason: orgUnitStatusEvents.reason,
      note: orgUnitStatusEvents.note,
      mergedIntoOrgUnitId: orgUnitStatusEvents.mergedIntoOrgUnitId,
      mergedIntoOrgUnitName: mergedInto.unitName,
      createdByUserId: orgUnitStatusEvents.createdByUserId,
      createdAt: orgUnitStatusEvents.createdAt,
    })
    .from(orgUnitStatusEvents)
    .leftJoin(files, eq(orgUnitStatusEvents.decisionFileId, files.id))
    .leftJoin(mergedInto, eq(orgUnitStatusEvents.mergedIntoOrgUnitId, mergedInto.id))
    .where(eq(orgUnitStatusEvents.orgUnitId, id))
    .orderBy(orgUnitStatusEvents.createdAt);

  // Lịch sử bổ nhiệm/bãi nhiệm của đơn vị (cả bản ghi đã kết thúc)
  const assignmentEvents = await db
    .select({
      id: employeeAssignments.id,
      employeeId: employeeAssignments.employeeId,
      eventType: employeeAssignments.eventType,
      positionTitle: employeeAssignments.positionTitle,
      startedOn: employeeAssignments.startedOn,
      endedOn: employeeAssignments.endedOn,
      note: employeeAssignments.note,
      createdAt: employeeAssignments.createdAt,
      staffCode: employees.staffCode,
      fullName: employees.fullName,
    })
    .from(employeeAssignments)
    .innerJoin(employees, eq(employeeAssignments.employeeId, employees.id))
    .where(eq(employeeAssignments.orgUnitId, id))
    .orderBy(desc(employeeAssignments.startedOn), desc(employeeAssignments.createdAt));

  return { ...unit, children, assignments, statusEvents, assignmentEvents };
}

export async function create(data: CreateOrgUnitInput, createdByUserId?: string) {
  if (data.parentId) {
    const parent = await getById(data.parentId);
    if (parent.status !== "active") {
      throw new BadRequestError(
        "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập.",
      );
    }
    if (parent.isLeafConfirmed) {
      throw new BadRequestError(
        "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con.",
      );
    }
  }

  const existing = await db
    .select({ id: orgUnits.id })
    .from(orgUnits)
    .where(eq(orgUnits.unitCode, data.unitCode))
    .limit(1);

  if (existing.length > 0) {
    throw new ConflictError("Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.");
  }

  // Get default campus
  const [campus] = await db.select({ id: campuses.id }).from(campuses).limit(1);
  if (!campus)
    throw new BadRequestError("Không tìm thấy cơ sở — vui lòng kiểm tra dữ liệu hệ thống");

  return db.transaction(async (tx) => {
    const [created] = await tx
      .insert(orgUnits)
      .values({
        ...data,
        foundedOn: data.foundedOn || null,
        campusId: campus.id,
        email: data.email || null,
      })
      .returning();

    if (!created) throw new BadRequestError("Không thể tạo đơn vị tổ chức");

    await tx.insert(orgUnitStatusEvents).values({
      orgUnitId: created.id,
      eventType: "CREATE",
      effectiveOn: created.foundedOn ?? getTodayDateString(),
      reason: "THANH_LAP",
      createdByUserId,
    });

    return created;
  });
}

export async function update(id: string, data: UpdateOrgUnitInput) {
  const unit = await getById(id);

  if (unit.status !== "active") {
    throw new BadRequestError("Không thể chỉnh sửa đơn vị đã giải thể hoặc sáp nhập.");
  }

  if (data.isLeafConfirmed && !unit.isLeafConfirmed) {
    const [activeChild] = await db
      .select({ id: orgUnits.id })
      .from(orgUnits)
      .where(and(eq(orgUnits.parentId, id), eq(orgUnits.status, "active")))
      .limit(1);
    if (activeChild) {
      throw new BadRequestError(
        "Đơn vị đang có đơn vị trực thuộc, không thể đánh dấu là đơn vị nút.",
      );
    }
  }

  const [updated] = await db
    .update(orgUnits)
    .set({
      ...data,
      ...(data.foundedOn !== undefined ? { foundedOn: data.foundedOn || null } : {}),
      email: data.email || null,
      updatedAt: new Date(),
    })
    .where(eq(orgUnits.id, id))
    .returning();

  if (!updated) throw new BadRequestError("Không thể cập nhật đơn vị tổ chức");
  return updated;
}

// ── Dissolve (UC 1.10) ──────────────────────────────────────────────────────

/**
 * Thứ tự kiểm tra theo bảng quyết định UC 1.10:
 * đơn vị còn hoạt động → phương án đơn vị con → thông tin bắt buộc → chức vụ quản lý.
 * Vì vậy body được parse trong service chứ không ở middleware validate.
 */
export async function dissolve(id: string, body: unknown, userId?: string) {
  const unit = await getById(id);
  if (unit.status !== "active") throw new BadRequestError(INACTIVE_UNIT_MESSAGE);

  const raw = (body ?? {}) as { childAction?: unknown; newParentId?: unknown };
  const allUnits = await db
    .select({
      id: orgUnits.id,
      parentId: orgUnits.parentId,
      status: orgUnits.status,
      isLeafConfirmed: orgUnits.isLeafConfirmed,
    })
    .from(orgUnits);
  const activeChildren = allUnits.filter((u) => u.parentId === id && u.status === "active");

  if (activeChildren.length > 0) {
    if (raw.childAction !== "dissolve_all" && raw.childAction !== "reassign") {
      throw new BadRequestError("Vui lòng chọn phương án xử lý các đơn vị trực thuộc.");
    }
    if (raw.childAction === "reassign") {
      if (!raw.newParentId) {
        throw new BadRequestError(
          "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể.",
        );
      }
      assertValidTargetUnit(allUnits, id, String(raw.newParentId), "Đơn vị quản lý mới");
    }
  }

  const data = dissolveOrgUnitSchema.parse(body);
  await assertFileExists(data.decisionFileId);

  const dissolveSubtree = activeChildren.length > 0 && data.childAction === "dissolve_all";
  const unitIds = dissolveSubtree
    ? [id, ...collectDescendantIds(allUnits, id).filter((d) => isActive(allUnits, d))]
    : [id];

  await assertNoManagers(
    unitIds,
    "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể.",
  );

  return db.transaction(async (tx) => {
    const now = new Date();

    if (activeChildren.length > 0 && data.childAction === "reassign") {
      await tx
        .update(orgUnits)
        .set({ parentId: data.newParentId, updatedAt: now })
        .where(and(eq(orgUnits.parentId, id), eq(orgUnits.status, "active")));
    }

    await releaseEmployeesOnDissolve(tx, unitIds, data.effectiveOn);

    await tx
      .update(orgUnits)
      .set({ status: "dissolved", statusUpdatedAt: now, updatedAt: now })
      .where(inArray(orgUnits.id, unitIds));

    await tx.insert(orgUnitStatusEvents).values(
      unitIds.map((unitId) => ({
        orgUnitId: unitId,
        eventType: "DISSOLVE" as const,
        effectiveOn: data.effectiveOn,
        decisionNo: data.decisionNo,
        decisionOn: data.decisionOn,
        decisionFileId: data.decisionFileId,
        reason: data.reason,
        note: unitId === id ? data.note : `Giải thể theo đơn vị cấp trên "${unit.unitName}"`,
        createdByUserId: userId,
      })),
    );

    const [updated] = await tx.select().from(orgUnits).where(eq(orgUnits.id, id));
    if (!updated) throw new BadRequestError("Không thể cập nhật trạng thái đơn vị");
    return updated;
  });
}

// ── Merge (UC 1.12) ─────────────────────────────────────────────────────────

/** Thứ tự kiểm tra: đơn vị còn hoạt động → thông tin bắt buộc → chức vụ quản lý. */
export async function merge(id: string, body: unknown, userId?: string) {
  const unit = await getById(id);
  if (unit.status !== "active") throw new BadRequestError(INACTIVE_UNIT_MESSAGE);

  const data = mergeOrgUnitSchema.parse(body);
  await assertFileExists(data.decisionFileId);

  const allUnits = await db
    .select({
      id: orgUnits.id,
      parentId: orgUnits.parentId,
      status: orgUnits.status,
      isLeafConfirmed: orgUnits.isLeafConfirmed,
    })
    .from(orgUnits);
  assertValidTargetUnit(allUnits, id, data.targetOrgUnitId, "Đơn vị nhận sáp nhập");

  await assertNoManagers(
    [id],
    "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập.",
  );

  return db.transaction(async (tx) => {
    const now = new Date();
    const targetId = data.targetOrgUnitId;

    // Đơn vị con chuyển về đơn vị nhận sáp nhập
    await tx
      .update(orgUnits)
      .set({ parentId: targetId, updatedAt: now })
      .where(and(eq(orgUnits.parentId, id), eq(orgUnits.status, "active")));

    // Bổ nhiệm đang mở: kết thúc ở đơn vị cũ, tạo lại ở đơn vị nhận
    const openAssignments = await tx
      .select()
      .from(employeeAssignments)
      .where(
        and(
          eq(employeeAssignments.orgUnitId, id),
          eq(employeeAssignments.eventType, "APPOINT"),
          isNull(employeeAssignments.endedOn),
        ),
      );

    for (const assignment of openAssignments) {
      await tx
        .update(employeeAssignments)
        .set({ endedOn: data.effectiveOn })
        .where(eq(employeeAssignments.id, assignment.id));

      await tx.insert(employeeAssignments).values({
        employeeId: assignment.employeeId,
        orgUnitId: targetId,
        positionTitle: assignment.positionTitle,
        eventType: "APPOINT",
        startedOn: data.effectiveOn,
        note: `Chuyển từ đơn vị sáp nhập "${unit.unitName}"`,
        createdByUserId: userId,
      });
    }

    // Nhân sự giữ nguyên trạng thái hợp đồng và trạng thái làm việc, chỉ đổi đơn vị
    await tx
      .update(employees)
      .set({ currentOrgUnitId: targetId, updatedAt: now })
      .where(eq(employees.currentOrgUnitId, id));

    const [updated] = await tx
      .update(orgUnits)
      .set({ status: "merged", statusUpdatedAt: now, updatedAt: now })
      .where(eq(orgUnits.id, id))
      .returning();

    await tx.insert(orgUnitStatusEvents).values({
      orgUnitId: id,
      eventType: "MERGE",
      effectiveOn: data.effectiveOn,
      decisionNo: data.decisionNo,
      decisionOn: data.decisionOn,
      decisionFileId: data.decisionFileId,
      reason: data.reason,
      note: data.note,
      mergedIntoOrgUnitId: targetId,
      createdByUserId: userId,
    });

    if (!updated) throw new BadRequestError("Không thể cập nhật trạng thái đơn vị");
    return updated;
  });
}

// ── Helpers ─────────────────────────────────────────────────────────────────

type UnitNode = { id: string; parentId: string | null; status: string; isLeafConfirmed?: boolean };

function isActive(units: UnitNode[], id: string) {
  return units.find((u) => u.id === id)?.status === "active";
}

function collectDescendantIds(units: UnitNode[], rootId: string): string[] {
  const result: string[] = [];
  const queue = [rootId];
  while (queue.length > 0) {
    const current = queue.shift()!;
    for (const u of units) {
      // rootId is never its own descendant, even if the data contains a cycle.
      if (u.parentId === current && u.id !== rootId && !result.includes(u.id)) {
        result.push(u.id);
        queue.push(u.id);
      }
    }
  }
  return result;
}

/**
 * Đơn vị đích phải tồn tại, đang hoạt động, không phải đơn vị nút (nó sẽ nhận đơn vị trực thuộc),
 * khác đơn vị nguồn và không phải đơn vị con cháu.
 */
function assertValidTargetUnit(
  units: UnitNode[],
  sourceId: string,
  targetId: string,
  label: string,
) {
  const target = units.find((u) => u.id === targetId);
  if (!target) throw new BadRequestError(`${label} không tồn tại`);
  if (target.status !== "active") throw new BadRequestError(`${label} không còn hoạt động`);
  if (target.isLeafConfirmed) {
    throw new BadRequestError(`${label} là đơn vị nút, không thể nhận đơn vị trực thuộc`);
  }
  if (targetId === sourceId || collectDescendantIds(units, sourceId).includes(targetId)) {
    throw new BadRequestError(`${label} không được là chính đơn vị này hoặc đơn vị trực thuộc`);
  }
}

async function assertFileExists(fileId: string) {
  const [file] = await db.select({ id: files.id }).from(files).where(eq(files.id, fileId));
  if (!file) throw new BadRequestError("File quyết định không tồn tại");
}

async function assertNoManagers(unitIds: string[], message: string) {
  const openAssignments = await db
    .select({ positionTitle: employeeAssignments.positionTitle })
    .from(employeeAssignments)
    .where(
      and(
        inArray(employeeAssignments.orgUnitId, unitIds),
        eq(employeeAssignments.eventType, "APPOINT"),
        isNull(employeeAssignments.endedOn),
      ),
    );
  const currentEmployees = await db
    .select({ positionTitle: employees.currentPositionTitle })
    .from(employees)
    .where(inArray(employees.currentOrgUnitId, unitIds));

  if ([...openAssignments, ...currentEmployees].some((a) => isManagerPosition(a.positionTitle))) {
    throw new BadRequestError(message);
  }
}

/** Hợp đồng còn hiệu lực hoặc chưa đến ngày hiệu lực — chuyển "Hết hiệu lực" khi giải thể. */
const LIVE_CONTRACT_DOC_STATUSES = (
  Object.keys(ContractDocStatus) as ContractDocStatusCode[]
).filter((code) => !["draft", "expired", "terminated"].includes(code));

async function releaseEmployeesOnDissolve(tx: Tx, unitIds: string[], effectiveOn: string) {
  const byCurrentUnit = await tx
    .select({ id: employees.id })
    .from(employees)
    .where(inArray(employees.currentOrgUnitId, unitIds));
  const byAssignment = await tx
    .select({ id: employeeAssignments.employeeId })
    .from(employeeAssignments)
    .where(
      and(
        inArray(employeeAssignments.orgUnitId, unitIds),
        eq(employeeAssignments.eventType, "APPOINT"),
        isNull(employeeAssignments.endedOn),
      ),
    );
  const employeeIds = [...new Set([...byCurrentUnit, ...byAssignment].map((e) => e.id))];
  if (employeeIds.length === 0) return;

  const now = new Date();

  await tx
    .update(employmentContracts)
    .set({ status: "expired", updatedAt: now })
    .where(
      and(
        inArray(employmentContracts.employeeId, employeeIds),
        inArray(employmentContracts.status, LIVE_CONTRACT_DOC_STATUSES),
      ),
    );

  await tx
    .update(employeeAssignments)
    .set({ endedOn: effectiveOn })
    .where(
      and(
        inArray(employeeAssignments.employeeId, employeeIds),
        inArray(employeeAssignments.orgUnitId, unitIds),
        isNull(employeeAssignments.endedOn),
      ),
    );

  await tx
    .update(employees)
    .set({
      currentOrgUnitId: null,
      currentPositionTitle: null,
      contractStatus: "none",
      workStatus: "pending",
      updatedAt: now,
    })
    .where(inArray(employees.id, employeeIds));
}
