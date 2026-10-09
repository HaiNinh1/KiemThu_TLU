import { getTodayDateString } from "@hrms/shared";
import { and, eq, inArray, isNull, like, or } from "drizzle-orm";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { db } from "../../db";
import {
  campuses,
  contractTypes,
  employeeAssignments,
  employees,
  employmentContracts,
  files,
  orgUnitStatusEvents,
  orgUnits,
} from "../../db/schema";
import { app, extractCookies, sendRequest, signIn } from "../../test/helpers";

function offsetDate(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return getTodayDateString(date);
}

const today = () => offsetDate(0);

async function createTestOrgUnit(
  codePrefix: string,
  unitName: string,
  options: {
    parentId?: string;
    status?: "active" | "dissolved" | "merged";
    isLeafConfirmed?: boolean;
  } = {},
) {
  const unique = crypto.randomUUID().slice(0, 8);
  const [unit] = await db
    .insert(orgUnits)
    .values({
      campusId: testCampusId,
      unitCode: `${codePrefix}_${unique}`,
      unitName: `${unitName} ${unique}`,
      unitType: "PHONG",
      parentId: options.parentId ?? null,
      status: options.status ?? "active",
      isLeafConfirmed: options.isLeafConfirmed ?? false,
    })
    .returning({ id: orgUnits.id });

  return unit!.id;
}

async function createTestEmployee(
  namePrefix: string,
  overrides: Partial<typeof employees.$inferInsert> = {},
) {
  const unique = crypto.randomUUID().replaceAll("-", "").slice(0, 10);
  const [employee] = await db
    .insert(employees)
    .values({
      fullName: `${namePrefix} ${unique}`,
      dob: "1990-01-01",
      gender: "NAM",
      nationalId: `TO${unique}`,
      address: "123 Org Unit St",
      email: `org-unit.${unique}@example.com`,
      phone: "0901234567",
      contractStatus: "valid",
      ...overrides,
    })
    .returning({ id: employees.id });

  return employee!.id;
}

async function adminRequest(method: string, path: string, body?: unknown) {
  const signInRes = await signIn("admin", "admin123");
  const cookies = extractCookies(signInRes);
  return sendRequest(method, path, { cookies, body });
}

let createdUnitId: string;
let createdChildId: string;
let testCampusId: string;
let decisionFileId: string;
const suffix = crypto.randomUUID().slice(0, 8);

async function cleanupStaleUnits() {
  const staleEmployees = await db
    .select({ id: employees.id })
    .from(employees)
    .where(like(employees.fullName, "Test Org Unit Assignment Emp%"));
  for (const employee of staleEmployees) {
    await db.delete(employeeAssignments).where(eq(employeeAssignments.employeeId, employee.id));
    await db.delete(employees).where(eq(employees.id, employee.id));
  }

  await db.delete(files).where(like(files.originalName, "T_ORG_DECISION%"));

  const stale = await db
    .select({ id: orgUnits.id })
    .from(orgUnits)
    .where(
      or(
        like(orgUnits.unitCode, "T_UNIT_%"),
        like(orgUnits.unitCode, "T_CHILD_%"),
        like(orgUnits.unitCode, "T_DISSOLVE_%"),
        like(orgUnits.unitCode, "T_MERGE_%"),
      ),
    );
  for (const u of stale) {
    await db.delete(orgUnitStatusEvents).where(eq(orgUnitStatusEvents.orgUnitId, u.id));
    await db.delete(employeeAssignments).where(eq(employeeAssignments.orgUnitId, u.id));
    await db.update(orgUnits).set({ parentId: null }).where(eq(orgUnits.parentId, u.id));
  }
  for (const u of stale) {
    await db.delete(orgUnits).where(eq(orgUnits.id, u.id));
  }
}

beforeAll(async () => {
  await cleanupStaleUnits();

  // Ensure a campus exists for org unit creation
  const [existing] = await db.select({ id: campuses.id }).from(campuses).limit(1);
  if (existing) {
    testCampusId = existing.id;
  } else {
    const [created] = await db
      .insert(campuses)
      .values({
        campusCode: "CAMPUS_TEST",
        campusName: "Test Campus",
      })
      .returning({ id: campuses.id });
    testCampusId = created!.id;
  }

  const [file] = await db
    .insert(files)
    .values({
      storagePath: "test/org-decision.pdf",
      originalName: `T_ORG_DECISION_${suffix}.pdf`,
      mimeType: "application/pdf",
      byteSize: 1,
    })
    .returning({ id: files.id });
  decisionFileId = file!.id;
});

afterAll(async () => {
  await cleanupStaleUnits();
});

// ── RBAC ──────────────────────────────────────────────────────────────────

describe("RBAC — ADMIN/TCCB only", () => {
  test("unauthenticated request → 401", async () => {
    const res = await request(app).get("/api/org-units/tree");
    expect(res.status).toBe(401);
  });

  test("EMPLOYEE role cannot create → 403", async () => {
    const signInRes = await signIn("employee_user", "employee1234");
    const cookies = extractCookies(signInRes);
    const res = await request(app).post("/api/org-units").set("Cookie", cookies).send({
      unitCode: "TEST",
      unitName: "Test",
      unitType: "PHONG",
    });
    expect(res.status).toBe(403);
  });
});

// ── GET /api/org-units/tree ─────────────────────────────────────────────

describe("GET /api/org-units/tree", () => {
  test("returns tree array", async () => {
    const res = await adminRequest("GET", "/api/org-units/tree");
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data).toBeInstanceOf(Array);
  });
});

// ── GET /api/org-units/dropdown ─────────────────────────────────────────

describe("GET /api/org-units/dropdown", () => {
  test("returns dropdown list (active only)", async () => {
    const res = await adminRequest("GET", "/api/org-units/dropdown");
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data).toBeInstanceOf(Array);
  });
});

// ── POST /api/org-units — Create ────────────────────────────────────────

describe("POST /api/org-units — Create", () => {
  test("valid data creates org unit", async () => {
    const res = await adminRequest("POST", "/api/org-units", {
      unitCode: `T_UNIT_${suffix}`,
      unitName: `Đơn vị test ${suffix}`,
      unitType: "PHONG",
      address: "123 Test St",
    });
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data).toBeDefined();
    expect(body.data.id).toBeTypeOf("string");
    expect(body.data.unitCode).toBe(`T_UNIT_${suffix}`);
    expect(body.data.status).toBe("active");
    createdUnitId = body.data.id;
  });

  test("duplicate unitCode → 409", async () => {
    const res = await adminRequest("POST", "/api/org-units", {
      unitCode: `T_UNIT_${suffix}`,
      unitName: "Duplicate test",
      unitType: "PHONG",
    });
    expect(res.status).toBe(409);
  });

  test("child unit creation succeeds", async () => {
    const res = await adminRequest("POST", "/api/org-units", {
      parentId: createdUnitId,
      unitCode: `T_CHILD_${suffix}`,
      unitName: `Đơn vị con test ${suffix}`,
      unitType: "BO_MON",
    });
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.parentId).toBe(createdUnitId);
    createdChildId = body.data.id;
  });

  test("missing required fields → error", async () => {
    const res = await adminRequest("POST", "/api/org-units", {});
    expect(res.status).toBeGreaterThanOrEqual(400);
  });
});

// ── GET /api/org-units/:id — Detail ─────────────────────────────────────

describe("GET /api/org-units/:id — Detail", () => {
  test("valid ID returns detail with children", async () => {
    const res = await adminRequest("GET", `/api/org-units/${createdUnitId}`);
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.id).toBe(createdUnitId);
    expect(body.data.children).toBeInstanceOf(Array);
    expect(body.data.assignments).toBeInstanceOf(Array);
    expect(body.data.statusEvents).toBeInstanceOf(Array);
  });

  test("non-existent UUID → 404", async () => {
    const res = await adminRequest("GET", "/api/org-units/00000000-0000-0000-0000-000000000000");
    expect(res.status).toBe(404);
  });

  test("invalid format → 400", async () => {
    const res = await adminRequest("GET", "/api/org-units/not-a-uuid");
    expect(res.status).toBe(400);
  });
});

describe("POST /api/org-units/:id/assignments + /end regression paths", () => {
  test("rejects past startedOn", async () => {
    const orgUnitId = await createTestOrgUnit("T_UNIT_ASG", "Org Unit Assignment Test");
    const employeeId = await createTestEmployee("Test Org Unit Assignment Emp Past");

    const res = await adminRequest("POST", `/api/org-units/${orgUnitId}/assignments`, {
      employeeId,
      startedOn: offsetDate(-1),
    });

    expect(res.status).toBeGreaterThanOrEqual(400);

    const [activeAssignment] = await db
      .select({ id: employeeAssignments.id })
      .from(employeeAssignments)
      .where(
        and(eq(employeeAssignments.employeeId, employeeId), isNull(employeeAssignments.endedOn)),
      )
      .limit(1);
    expect(activeAssignment).toBeUndefined();
  });

  test("handles transfer and clears employee state on /end dismissal", async () => {
    const sourceOrgUnitId = await createTestOrgUnit("T_UNIT_ASG_SRC", "Org Unit Source");
    const targetOrgUnitId = await createTestOrgUnit("T_UNIT_ASG_DST", "Org Unit Target");
    const employeeId = await createTestEmployee("Test Org Unit Assignment Emp Transfer");
    const sourceStartedOn = offsetDate(0);
    const transferStartedOn = offsetDate(0);

    const firstRes = await adminRequest("POST", `/api/org-units/${sourceOrgUnitId}/assignments`, {
      employeeId,
      positionTitle: "Chuyên viên",
      startedOn: sourceStartedOn,
    });
    expect(firstRes.status).toBe(200);
    const firstBody = firstRes.body;

    const transferRes = await adminRequest(
      "POST",
      `/api/org-units/${targetOrgUnitId}/assignments`,
      {
        employeeId,
        sourceOrgUnitId,
        positionTitle: "Trưởng phòng",
        startedOn: transferStartedOn,
      },
    );
    expect(transferRes.status).toBe(200);
    const transferBody = transferRes.body;

    const [originalAssignment] = await db
      .select({
        endedOn: employeeAssignments.endedOn,
        eventType: employeeAssignments.eventType,
      })
      .from(employeeAssignments)
      .where(eq(employeeAssignments.id, firstBody.data.id))
      .limit(1);
    expect(originalAssignment!.endedOn).toBe(transferStartedOn);
    expect(originalAssignment!.eventType).toBe("APPOINT");

    const endRes = await adminRequest(
      "POST",
      `/api/org-units/${targetOrgUnitId}/assignments/${transferBody.data.id}/end`,
    );
    expect(endRes.status).toBe(200);
    const endBody = endRes.body;
    expect(endBody.data.endedOn).toBe(today());
    expect(endBody.data.eventType).toBe("APPOINT");

    const [employee] = await db
      .select({
        currentOrgUnitId: employees.currentOrgUnitId,
        currentPositionTitle: employees.currentPositionTitle,
        workStatus: employees.workStatus,
      })
      .from(employees)
      .where(eq(employees.id, employeeId))
      .limit(1);
    expect(employee!.currentOrgUnitId).toBeNull();
    expect(employee!.currentPositionTitle).toBeNull();
    expect(employee!.workStatus).toBe("pending");

    const activeAssignments = await db
      .select({ id: employeeAssignments.id })
      .from(employeeAssignments)
      .where(
        and(eq(employeeAssignments.employeeId, employeeId), isNull(employeeAssignments.endedOn)),
      );
    expect(activeAssignments).toHaveLength(0);
  });
});

// ── PUT /api/org-units/:id — Update ─────────────────────────────────────

describe("PUT /api/org-units/:id — Update", () => {
  test("update unitName succeeds", async () => {
    const res = await adminRequest("PUT", `/api/org-units/${createdUnitId}`, {
      unitName: `Updated ${suffix}`,
    });
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.unitName).toBe(`Updated ${suffix}`);
  });

  test("non-existent unit → 404", async () => {
    const res = await adminRequest("PUT", "/api/org-units/00000000-0000-0000-0000-000000000000", {
      unitName: "Nope",
    });
    expect(res.status).toBe(404);
  });
});

// ── UC 1.8 — Tạo mới đơn vị ─────────────────────────────────────────────

describe("UC 1.8 — create org unit rules", () => {
  test("TC_UC1.8_01: create writes a CREATE history event", async () => {
    const res = await adminRequest("POST", "/api/org-units", {
      parentId: createdUnitId,
      unitCode: `T_UNIT_HIST_${suffix}`,
      unitName: `Khoa Kinh tế ${suffix}`,
      unitType: "KHOA",
      foundedOn: "2000-09-01",
      email: "kt@tlu.edu.vn",
      phone: "0243852201",
    });
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("active");

    const events = await db
      .select()
      .from(orgUnitStatusEvents)
      .where(eq(orgUnitStatusEvents.orgUnitId, res.body.data.id));
    expect(events).toHaveLength(1);
    expect(events[0]!.eventType).toBe("CREATE");
    expect(events[0]!.effectiveOn).toBe("2000-09-01");
  });

  test("TC_UC1.8_02: leaf flag is stored", async () => {
    const res = await adminRequest("POST", "/api/org-units", {
      parentId: createdUnitId,
      unitCode: `T_UNIT_LEAF_${suffix}`,
      unitName: `PTN Phần mềm ${suffix}`,
      unitType: "PHONG_THI_NGHIEM",
      isLeafConfirmed: true,
    });
    expect(res.status).toBe(200);
    expect(res.body.data.isLeafConfirmed).toBe(true);
  });

  test("TC_UC1.8_03: each missing required field → 400 field error", async () => {
    const full = { unitCode: `T_UNIT_MISS_${suffix}`, unitName: "Khoa Luật", unitType: "KHOA" };
    for (const key of ["unitCode", "unitName", "unitType"] as const) {
      const body: Record<string, string> = { ...full };
      delete body[key];
      const res = await adminRequest("POST", "/api/org-units", body);
      expect(res.status).toBe(400);
      expect(res.body.fields[key]).toBeDefined();
    }
  });

  test("TC_UC1.8_04: duplicate code → exact message", async () => {
    const res = await adminRequest("POST", "/api/org-units", {
      unitCode: `T_UNIT_${suffix}`,
      unitName: "Khoa CNTT 2",
      unitType: "KHOA",
    });
    expect(res.status).toBe(409);
    expect(res.body.error).toBe("Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.");
  });

  test("TC_UC1.8_05: dissolved / merged / leaf parent is rejected", async () => {
    const dissolvedParent = await createTestOrgUnit("T_UNIT_P", "Trung tâm Tin học", {
      status: "dissolved",
    });
    const mergedParent = await createTestOrgUnit("T_UNIT_P", "Phòng Quản trị", {
      status: "merged",
    });
    const leafParent = await createTestOrgUnit("T_UNIT_P", "PTN", { isLeafConfirmed: true });

    for (const parentId of [dissolvedParent, mergedParent]) {
      const res = await adminRequest("POST", "/api/org-units", {
        parentId,
        unitCode: `T_UNIT_X_${crypto.randomUUID().slice(0, 8)}`,
        unitName: "X",
        unitType: "PHONG",
      });
      expect(res.status).toBe(400);
      expect(res.body.error).toBe(
        "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập.",
      );
    }

    const res = await adminRequest("POST", "/api/org-units", {
      parentId: leafParent,
      unitCode: `T_UNIT_X_${crypto.randomUUID().slice(0, 8)}`,
      unitName: "X",
      unitType: "PHONG",
    });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(
      "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con.",
    );
  });
});

// ── UC 1.10 — Giải thể ──────────────────────────────────────────────────

function decisionBody(overrides: Record<string, unknown> = {}) {
  return {
    effectiveOn: "2026-06-01",
    decisionNo: "QD-01/2026",
    decisionOn: "2026-05-20",
    decisionFileId,
    ...overrides,
  };
}

async function appointDirect(employeeId: string, orgUnitId: string, positionTitle?: string) {
  await db.insert(employeeAssignments).values({
    employeeId,
    orgUnitId,
    positionTitle: positionTitle ?? null,
    eventType: "APPOINT",
    startedOn: "2026-01-01",
  });
  await db
    .update(employees)
    .set({
      currentOrgUnitId: orgUnitId,
      currentPositionTitle: positionTitle ?? null,
      workStatus: "working",
    })
    .where(eq(employees.id, employeeId));
}

async function getUnit(id: string) {
  const [unit] = await db.select().from(orgUnits).where(eq(orgUnits.id, id));
  return unit!;
}

describe("UC 1.10 — dissolve org unit", () => {
  test("TC_UC1.10_01 (lần 1): no children — employees released, contracts expired", async () => {
    const unitId = await createTestOrgUnit("T_DISSOLVE", "Bộ môn Tin học ứng dụng");
    const empA = await createTestEmployee("Test Org Unit Assignment Emp DisA");
    const empB = await createTestEmployee("Test Org Unit Assignment Emp DisB");
    await appointDirect(empA, unitId, "Giảng viên");
    await appointDirect(empB, unitId);

    const [contractType] = await db.select({ id: contractTypes.id }).from(contractTypes).limit(1);
    if (contractType) {
      await db.insert(employmentContracts).values({
        employeeId: empA,
        contractTypeId: contractType.id,
        contractNo: `T_ORG_HD_${crypto.randomUUID().slice(0, 8)}`,
        signedOn: "2026-01-01",
        effectiveFrom: "2026-01-01",
        effectiveTo: "2027-01-01",
        orgUnitId: unitId,
        status: "valid",
      });
    }

    const res = await adminRequest(
      "POST",
      `/api/org-units/${unitId}/dissolve`,
      decisionBody({ reason: "GIAI_THE" }),
    );
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("dissolved");

    const emps = await db
      .select()
      .from(employees)
      .where(inArray(employees.id, [empA, empB]));
    for (const emp of emps) {
      expect(emp.workStatus).toBe("pending");
      expect(emp.contractStatus).toBe("none");
      expect(emp.currentOrgUnitId).toBeNull();
      expect(emp.currentPositionTitle).toBeNull();
    }

    const open = await db
      .select()
      .from(employeeAssignments)
      .where(and(eq(employeeAssignments.orgUnitId, unitId), isNull(employeeAssignments.endedOn)));
    expect(open).toHaveLength(0);

    if (contractType) {
      const contracts = await db
        .select({ status: employmentContracts.status })
        .from(employmentContracts)
        .where(eq(employmentContracts.employeeId, empA));
      expect(contracts.every((c) => c.status === "expired")).toBe(true);
      await db.delete(employmentContracts).where(eq(employmentContracts.employeeId, empA));
    }

    const [event] = await db
      .select()
      .from(orgUnitStatusEvents)
      .where(
        and(
          eq(orgUnitStatusEvents.orgUnitId, unitId),
          eq(orgUnitStatusEvents.eventType, "DISSOLVE"),
        ),
      );
    expect(event!.decisionFileId).toBe(decisionFileId);
    expect(event!.decisionNo).toBe("QD-01/2026");
  });

  test("TC_UC1.10_01 (lần 2): option A dissolves the whole subtree", async () => {
    const unitId = await createTestOrgUnit("T_DISSOLVE", "Khoa Môi trường A");
    const child = await createTestOrgUnit("T_DISSOLVE", "Bộ môn 1", { parentId: unitId });
    const grandChild = await createTestOrgUnit("T_DISSOLVE", "Nhóm 1", { parentId: child });
    const emp = await createTestEmployee("Test Org Unit Assignment Emp DisSub");
    await appointDirect(emp, grandChild);

    const res = await adminRequest(
      "POST",
      `/api/org-units/${unitId}/dissolve`,
      decisionBody({ reason: "TAI_CO_CAU", childAction: "dissolve_all" }),
    );
    expect(res.status).toBe(200);
    expect((await getUnit(child)).status).toBe("dissolved");
    expect((await getUnit(grandChild)).status).toBe("dissolved");
    const [e] = await db.select().from(employees).where(eq(employees.id, emp));
    expect(e!.workStatus).toBe("pending");
  });

  test("TC_UC1.10_01 (lần 3): option B moves children to the new parent", async () => {
    const unitId = await createTestOrgUnit("T_DISSOLVE", "Khoa Môi trường B");
    const child1 = await createTestOrgUnit("T_DISSOLVE", "Bộ môn 1", { parentId: unitId });
    const child2 = await createTestOrgUnit("T_DISSOLVE", "Bộ môn 2", { parentId: unitId });
    const newParent = await createTestOrgUnit("T_DISSOLVE", "Khoa KTTNN");

    const res = await adminRequest(
      "POST",
      `/api/org-units/${unitId}/dissolve`,
      decisionBody({ reason: "KHAC", childAction: "reassign", newParentId: newParent }),
    );
    expect(res.status).toBe(200);
    for (const c of [child1, child2]) {
      const unit = await getUnit(c);
      expect(unit.status).toBe("active");
      expect(unit.parentId).toBe(newParent);
    }
  });

  test("TC_UC1.10_02: option B without new parent → E3 (checked before fields)", async () => {
    const unitId = await createTestOrgUnit("T_DISSOLVE", "Khoa Môi trường C");
    await createTestOrgUnit("T_DISSOLVE", "Bộ môn", { parentId: unitId });

    const res = await adminRequest("POST", `/api/org-units/${unitId}/dissolve`, {
      childAction: "reassign",
    });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(
      "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể.",
    );
    expect((await getUnit(unitId)).status).toBe("active");
  });

  test("option B to self or a descendant is rejected", async () => {
    const unitId = await createTestOrgUnit("T_DISSOLVE", "Khoa D");
    const child = await createTestOrgUnit("T_DISSOLVE", "Bộ môn", { parentId: unitId });
    const grandChild = await createTestOrgUnit("T_DISSOLVE", "Nhóm", { parentId: child });

    for (const newParentId of [unitId, grandChild]) {
      const res = await adminRequest(
        "POST",
        `/api/org-units/${unitId}/dissolve`,
        decisionBody({ reason: "GIAI_THE", childAction: "reassign", newParentId }),
      );
      expect(res.status).toBe(400);
    }
    expect((await getUnit(unitId)).status).toBe("active");
  });

  test("TC_UC1.10_03: each missing field or impossible date → 400", async () => {
    const unitId = await createTestOrgUnit("T_DISSOLVE", "Bộ môn THUD");
    const full = decisionBody({ reason: "GIAI_THE" });
    for (const key of ["effectiveOn", "decisionNo", "decisionOn", "decisionFileId", "reason"]) {
      const body: Record<string, unknown> = { ...full };
      delete body[key];
      const res = await adminRequest("POST", `/api/org-units/${unitId}/dissolve`, body);
      expect(res.status).toBe(400);
      expect(res.body.fields[key]).toBeDefined();
    }

    const res = await adminRequest(
      "POST",
      `/api/org-units/${unitId}/dissolve`,
      decisionBody({ reason: "GIAI_THE", effectiveOn: "2026-02-31" }),
    );
    expect(res.status).toBe(400);
    expect(res.body.fields.effectiveOn).toBeDefined();
    expect((await getUnit(unitId)).status).toBe("active");
  });

  test("TC_UC1.10_04: unit with a manager → E4", async () => {
    const unitId = await createTestOrgUnit("T_DISSOLVE", "Khoa Kinh tế");
    const emp = await createTestEmployee("Test Org Unit Assignment Emp Mgr");
    await appointDirect(emp, unitId, "Trưởng khoa");

    const res = await adminRequest(
      "POST",
      `/api/org-units/${unitId}/dissolve`,
      decisionBody({ reason: "GIAI_THE" }),
    );
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(
      "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể.",
    );
    expect((await getUnit(unitId)).status).toBe("active");
    const [e] = await db.select().from(employees).where(eq(employees.id, emp));
    expect(e!.workStatus).toBe("working");
  });

  test("TC_UC1.10_05: inactive unit → E1", async () => {
    for (const status of ["dissolved", "merged"] as const) {
      const unitId = await createTestOrgUnit("T_DISSOLVE", "Trung tâm Tin học", { status });
      const res = await adminRequest(
        "POST",
        `/api/org-units/${unitId}/dissolve`,
        decisionBody({ reason: "GIAI_THE" }),
      );
      expect(res.status).toBe(400);
      expect(res.body.error).toBe("Đơn vị này không còn hoạt động");
    }
  });

  test("cannot edit dissolved unit → 400", async () => {
    const unitId = await createTestOrgUnit("T_DISSOLVE", "Đã giải thể", { status: "dissolved" });
    const res = await adminRequest("PUT", `/api/org-units/${unitId}`, { unitName: "Should fail" });
    expect(res.status).toBe(400);
  });
});

// ── UC 1.12 — Sáp nhập ──────────────────────────────────────────────────

describe("UC 1.12 — merge org unit", () => {
  test("TC_UC1.12_01/02: employees move and keep statuses, children re-parented", async () => {
    const source = await createTestOrgUnit("T_MERGE", "Phòng Thiết bị");
    const child = await createTestOrgUnit("T_MERGE", "Tổ", { parentId: source });
    const target = await createTestOrgUnit("T_MERGE", "Phòng Hành chính");
    const empA = await createTestEmployee("Test Org Unit Assignment Emp MrgA");
    const empB = await createTestEmployee("Test Org Unit Assignment Emp MrgB", {
      contractStatus: "renewal_wait",
    });
    await appointDirect(empA, source, "Chuyên viên");
    await appointDirect(empB, source);

    const res = await adminRequest(
      "POST",
      `/api/org-units/${source}/merge`,
      decisionBody({ reason: "SAP_NHAP", targetOrgUnitId: target }),
    );
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("merged");
    expect((await getUnit(child)).parentId).toBe(target);

    const emps = await db
      .select()
      .from(employees)
      .where(inArray(employees.id, [empA, empB]));
    for (const emp of emps) {
      expect(emp.currentOrgUnitId).toBe(target);
      expect(emp.workStatus).toBe("working");
    }
    expect(emps.find((e) => e.id === empB)!.contractStatus).toBe("renewal_wait");

    const openAtTarget = await db
      .select()
      .from(employeeAssignments)
      .where(and(eq(employeeAssignments.orgUnitId, target), isNull(employeeAssignments.endedOn)));
    expect(openAtTarget).toHaveLength(2);

    const [event] = await db
      .select()
      .from(orgUnitStatusEvents)
      .where(
        and(eq(orgUnitStatusEvents.orgUnitId, source), eq(orgUnitStatusEvents.eventType, "MERGE")),
      );
    expect(event!.mergedIntoOrgUnitId).toBe(target);
    expect(event!.decisionFileId).toBe(decisionFileId);
  });

  test("TC_UC1.12_03: unit with a manager → merge wording", async () => {
    const source = await createTestOrgUnit("T_MERGE", "Phòng Đào tạo");
    const target = await createTestOrgUnit("T_MERGE", "Đích");
    const emp = await createTestEmployee("Test Org Unit Assignment Emp MrgMgr");
    await appointDirect(emp, source, "Trưởng phòng");

    const res = await adminRequest(
      "POST",
      `/api/org-units/${source}/merge`,
      decisionBody({ reason: "SAP_NHAP", targetOrgUnitId: target }),
    );
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(
      "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập.",
    );
    expect((await getUnit(source)).status).toBe("active");
  });

  test("TC_UC1.12_04: missing field / impossible date / no file → 400", async () => {
    const source = await createTestOrgUnit("T_MERGE", "Phòng Thiết bị 2");
    const target = await createTestOrgUnit("T_MERGE", "Đích 2");
    const full = decisionBody({ reason: "SAP_NHAP", targetOrgUnitId: target });
    for (const key of [
      "effectiveOn",
      "decisionNo",
      "decisionOn",
      "reason",
      "targetOrgUnitId",
      "decisionFileId",
    ]) {
      const body: Record<string, unknown> = { ...full };
      delete body[key];
      const res = await adminRequest("POST", `/api/org-units/${source}/merge`, body);
      expect(res.status).toBe(400);
      expect(res.body.fields[key]).toBeDefined();
    }
    const res = await adminRequest("POST", `/api/org-units/${source}/merge`, {
      ...full,
      effectiveOn: "2026-02-30",
    });
    expect(res.status).toBe(400);
    expect((await getUnit(source)).status).toBe("active");
  });

  test("merge into self or a descendant is rejected", async () => {
    const source = await createTestOrgUnit("T_MERGE", "Nguồn");
    const child = await createTestOrgUnit("T_MERGE", "Con", { parentId: source });
    for (const targetOrgUnitId of [source, child]) {
      const res = await adminRequest(
        "POST",
        `/api/org-units/${source}/merge`,
        decisionBody({ reason: "SAP_NHAP", targetOrgUnitId }),
      );
      expect(res.status).toBe(400);
    }
  });

  test("TC_UC1.12_05: inactive unit → E1", async () => {
    const target = await createTestOrgUnit("T_MERGE", "Đích 3");
    for (const status of ["dissolved", "merged"] as const) {
      const source = await createTestOrgUnit("T_MERGE", "Không hoạt động", { status });
      const res = await adminRequest(
        "POST",
        `/api/org-units/${source}/merge`,
        decisionBody({ reason: "SAP_NHAP", targetOrgUnitId: target }),
      );
      expect(res.status).toBe(400);
      expect(res.body.error).toBe("Đơn vị này không còn hoạt động");
    }
  });
});

describe("Fix: UC 1.10 / 1.12 — leaf target and cyclic hierarchy", () => {
  test("Fix: dissolve option B to a leaf unit is rejected", async () => {
    const unitId = await createTestOrgUnit("T_DISSOLVE", "Khoa Fix");
    await createTestOrgUnit("T_DISSOLVE", "Bộ môn", { parentId: unitId });
    const leaf = await createTestOrgUnit("T_DISSOLVE", "Nút", { isLeafConfirmed: true });
    const res = await adminRequest(
      "POST",
      `/api/org-units/${unitId}/dissolve`,
      decisionBody({ reason: "GIAI_THE", childAction: "reassign", newParentId: leaf }),
    );
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(
      "Đơn vị quản lý mới là đơn vị nút, không thể nhận đơn vị trực thuộc",
    );
    expect((await getUnit(unitId)).status).toBe("active");
  });

  test("Fix: merge into a leaf unit is rejected", async () => {
    const source = await createTestOrgUnit("T_MERGE", "Nguồn Fix");
    const leaf = await createTestOrgUnit("T_MERGE", "Đích nút", { isLeafConfirmed: true });
    const res = await adminRequest(
      "POST",
      `/api/org-units/${source}/merge`,
      decisionBody({ reason: "SAP_NHAP", targetOrgUnitId: leaf }),
    );
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(
      "Đơn vị nhận sáp nhập là đơn vị nút, không thể nhận đơn vị trực thuộc",
    );
    expect((await getUnit(source)).status).toBe("active");
  });

  test("Fix: dissolving a subtree with a parent cycle records the root only once", async () => {
    const unitId = await createTestOrgUnit("T_DISSOLVE", "Vòng A");
    const child = await createTestOrgUnit("T_DISSOLVE", "Vòng B", { parentId: unitId });
    await db.update(orgUnits).set({ parentId: child }).where(eq(orgUnits.id, unitId));

    const res = await adminRequest(
      "POST",
      `/api/org-units/${unitId}/dissolve`,
      decisionBody({ reason: "GIAI_THE", childAction: "dissolve_all" }),
    );
    expect(res.status).toBe(200);
    const events = await db
      .select({ id: orgUnitStatusEvents.id })
      .from(orgUnitStatusEvents)
      .where(
        and(
          eq(orgUnitStatusEvents.orgUnitId, unitId),
          eq(orgUnitStatusEvents.eventType, "DISSOLVE"),
        ),
      );
    expect(events).toHaveLength(1);
    expect((await getUnit(child)).status).toBe("dissolved");
  });
});
