import { getTodayDateString } from "@hrms/shared";
import { and, eq, isNull, like, or } from "drizzle-orm";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { db } from "../../db";
import { campuses, employeeAssignments, employees, orgUnits } from "../../db/schema";
import { app, extractCookies, sendRequest, signIn } from "../../test/helpers";
import { getStatistics } from "../dashboard/dashboard.service";

function offsetDate(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return getTodayDateString(date);
}

async function createTestOrgUnit(campusId: string, codePrefix: string) {
  const unique = crypto.randomUUID().slice(0, 8);
  const [unit] = await db
    .insert(orgUnits)
    .values({
      campusId,
      unitCode: `${codePrefix}_${unique}`,
      unitName: `${codePrefix} ${unique}`,
      unitType: "PHONG",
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
      nationalId: `TA${unique}`,
      address: "123 Assignment St",
      email: `assign.${unique}@example.com`,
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

let testOrgUnitId: string;
let testEmployeeId: string;
let createdAssignmentId: string;
let testCampusId: string;
const suffix = crypto.randomUUID().slice(0, 8);

async function cleanupStaleData() {
  const staleEmps = await db
    .select({ id: employees.id })
    .from(employees)
    .where(like(employees.fullName, "Test Assignment Emp%"));
  for (const e of staleEmps) {
    await db.delete(employeeAssignments).where(eq(employeeAssignments.employeeId, e.id));
    await db.delete(employees).where(eq(employees.id, e.id));
  }
  const staleUnits = await db
    .select({ id: orgUnits.id })
    .from(orgUnits)
    .where(like(orgUnits.unitCode, "T_ASG_%"));
  for (const u of staleUnits) {
    await db.delete(employeeAssignments).where(eq(employeeAssignments.orgUnitId, u.id));
    await db.delete(orgUnits).where(eq(orgUnits.id, u.id));
  }
}

beforeAll(async () => {
  await cleanupStaleData();

  // Ensure a campus exists
  let campusId: string;
  const [existing] = await db.select({ id: campuses.id }).from(campuses).limit(1);
  if (existing) {
    campusId = existing.id;
  } else {
    const [created] = await db
      .insert(campuses)
      .values({
        campusCode: "CAMPUS_TEST",
        campusName: "Test Campus",
      })
      .returning({ id: campuses.id });
    campusId = created!.id;
  }

  testCampusId = campusId;

  // Create test org unit
  const [unit] = await db
    .insert(orgUnits)
    .values({
      campusId,
      unitCode: `T_ASG_${suffix}`,
      unitName: `Assignment Test Unit ${suffix}`,
      unitType: "PHONG",
    })
    .returning({ id: orgUnits.id });
  testOrgUnitId = unit!.id;

  // Create test employee
  const [emp] = await db
    .insert(employees)
    .values({
      fullName: `Test Assignment Emp ${suffix}`,
      dob: "1990-01-01",
      gender: "NAM",
      nationalId: `TA${suffix}`,
      address: "123 Assignment St",
      email: `assign.${suffix}@example.com`,
      phone: "0901234567",
      contractStatus: "valid",
    })
    .returning({ id: employees.id });
  testEmployeeId = emp!.id;
});

afterAll(async () => {
  await cleanupStaleData();
});

// ── RBAC ──────────────────────────────────────────────────────────────────

describe("RBAC — ADMIN/TCCB only", () => {
  test("unauthenticated request → 401", async () => {
    const res = await request(app).get(`/api/org-units/${testOrgUnitId}/assignments`);
    expect(res.status).toBe(401);
  });

  test("EMPLOYEE role cannot appoint → 403", async () => {
    const signInRes = await signIn("employee_user", "employee1234");
    const cookies = extractCookies(signInRes);
    const res = await request(app)
      .post(`/api/org-units/${testOrgUnitId}/assignments`)
      .set("Cookie", cookies)
      .send({
        employeeId: testEmployeeId,
        startedOn: offsetDate(0),
      });
    expect(res.status).toBe(403);
  });
});

// ── GET /api/org-units/:orgUnitId/assignments — List ─────────────────────

describe("GET /api/org-units/:orgUnitId/assignments — List", () => {
  test("returns assignment list", async () => {
    const res = await adminRequest("GET", `/api/org-units/${testOrgUnitId}/assignments`);
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data).toBeInstanceOf(Array);
  });

  test("non-existent org unit → 404", async () => {
    const res = await adminRequest(
      "GET",
      "/api/org-units/00000000-0000-0000-0000-000000000000/assignments",
    );
    expect(res.status).toBe(404);
  });
});

// ── POST /api/org-units/:orgUnitId/assignments — Appoint ────────────────

describe("POST /api/org-units/:orgUnitId/assignments — Appoint", () => {
  test("valid data appoints employee", async () => {
    const startedOn = offsetDate(0);

    const res = await adminRequest("POST", `/api/org-units/${testOrgUnitId}/assignments`, {
      employeeId: testEmployeeId,
      positionTitle: "Trưởng phòng",
      startedOn,
    });
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data).toBeDefined();
    expect(body.data.employeeId).toBe(testEmployeeId);
    expect(body.data.orgUnitId).toBe(testOrgUnitId);
    createdAssignmentId = body.data.id;

    // Verify employee was updated
    const [emp] = await db
      .select({ currentOrgUnitId: employees.currentOrgUnitId, workStatus: employees.workStatus })
      .from(employees)
      .where(eq(employees.id, testEmployeeId));
    expect(emp!.currentOrgUnitId).toBe(testOrgUnitId);
    expect(emp!.workStatus).toBe("working");
  });

  test("duplicate appointment → 400", async () => {
    const startedOn = offsetDate(0);

    const res = await adminRequest("POST", `/api/org-units/${testOrgUnitId}/assignments`, {
      employeeId: testEmployeeId,
      startedOn,
    });
    expect(res.status).toBe(400);
  });

  test("non-existent employee → 404", async () => {
    const startedOn = offsetDate(0);

    const res = await adminRequest("POST", `/api/org-units/${testOrgUnitId}/assignments`, {
      employeeId: "00000000-0000-0000-0000-000000000000",
      startedOn,
    });
    expect(res.status).toBe(404);
  });

  test("past startedOn is rejected", async () => {
    const employeeId = await createTestEmployee("Test Assignment Emp Past");

    const res = await adminRequest("POST", `/api/org-units/${testOrgUnitId}/assignments`, {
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

  test("appointment transfers employee from previous org unit", async () => {
    const sourceOrgUnitId = await createTestOrgUnit(testCampusId, "T_ASG_SRC");
    const targetOrgUnitId = await createTestOrgUnit(testCampusId, "T_ASG_DST");
    const employeeId = await createTestEmployee("Test Assignment Emp Transfer");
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
        positionTitle: "Phó phòng",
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
    // Transfer only closes the old appointment; its history is kept as APPOINT
    expect(originalAssignment!.eventType).toBe("APPOINT");

    const [employee] = await db
      .select({
        currentOrgUnitId: employees.currentOrgUnitId,
        currentPositionTitle: employees.currentPositionTitle,
        workStatus: employees.workStatus,
      })
      .from(employees)
      .where(eq(employees.id, employeeId))
      .limit(1);
    expect(employee!.currentOrgUnitId).toBe(targetOrgUnitId);
    expect(employee!.currentPositionTitle).toBe("Phó phòng");
    expect(employee!.workStatus).toBe("working");

    expect(transferBody.data.orgUnitId).toBe(targetOrgUnitId);
  });

  test("transfer rejects mismatched source org unit", async () => {
    const sourceOrgUnitId = await createTestOrgUnit(testCampusId, "T_ASG_SRC");
    const wrongSourceOrgUnitId = await createTestOrgUnit(testCampusId, "T_ASG_WRONG");
    const targetOrgUnitId = await createTestOrgUnit(testCampusId, "T_ASG_DST");
    const employeeId = await createTestEmployee("Test Assignment Emp Wrong Source");

    const firstRes = await adminRequest("POST", `/api/org-units/${sourceOrgUnitId}/assignments`, {
      employeeId,
      positionTitle: "Chuyên viên",
      startedOn: offsetDate(0),
    });
    expect(firstRes.status).toBe(200);

    const transferRes = await adminRequest(
      "POST",
      `/api/org-units/${targetOrgUnitId}/assignments`,
      {
        employeeId,
        sourceOrgUnitId: wrongSourceOrgUnitId,
        positionTitle: "Phó phòng",
        startedOn: offsetDate(0),
      },
    );

    expect(transferRes.status).toBe(400);
  });

  test("missing required fields → error", async () => {
    const res = await adminRequest("POST", `/api/org-units/${testOrgUnitId}/assignments`, {});
    expect(res.status).toBeGreaterThanOrEqual(400);
  });
});

// ── DELETE /api/org-units/:orgUnitId/assignments/:id — Dismiss ────────────

describe("DELETE /api/org-units/:orgUnitId/assignments/:id — Dismiss", () => {
  test("dismiss employee succeeds", async () => {
    const res = await adminRequest(
      "DELETE",
      `/api/org-units/${testOrgUnitId}/assignments/${createdAssignmentId}`,
    );
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.id).toBe(createdAssignmentId);

    // Verify employee status changed to pending (no other active assignments)
    const [emp] = await db
      .select({ currentOrgUnitId: employees.currentOrgUnitId, workStatus: employees.workStatus })
      .from(employees)
      .where(eq(employees.id, testEmployeeId));
    expect(emp!.currentOrgUnitId).toBeNull();
    expect(emp!.workStatus).toBe("pending");
    createdAssignmentId = "";
  });

  test("non-existent assignment → 404", async () => {
    const res = await adminRequest(
      "DELETE",
      `/api/org-units/${testOrgUnitId}/assignments/00000000-0000-0000-0000-000000000000`,
    );
    expect(res.status).toBe(404);
  });
});

// ── UC 1.38 — Bổ nhiệm / điều chuyển ────────────────────────────────────

describe("UC 1.38 — appoint / transfer", () => {
  test("TC_UC1.38_04: assignable list only has pending + valid/renewal_wait", async () => {
    const unitId = await createTestOrgUnit(testCampusId, "T_ASG_PICK");
    const tag = `Pick${crypto.randomUUID().slice(0, 6)}`;
    const a = await createTestEmployee(`Test Assignment Emp ${tag} A`);
    const e = await createTestEmployee(`Test Assignment Emp ${tag} E`, {
      contractStatus: "renewal_wait",
    });
    const b = await createTestEmployee(`Test Assignment Emp ${tag} B`, { contractStatus: "none" });
    const c = await createTestEmployee(`Test Assignment Emp ${tag} C`, {
      contractStatus: "expired",
    });
    const d = await createTestEmployee(`Test Assignment Emp ${tag} D`, {
      workStatus: "terminated",
    });

    const res = await adminRequest(
      "GET",
      `/api/org-units/${unitId}/assignable-employees?mode=new&search=${tag}`,
    );
    expect(res.status).toBe(200);
    const ids = (res.body.data as { value: string }[]).map((o) => o.value);
    expect(ids).toContain(a);
    expect(ids).toContain(e);
    expect(ids).not.toContain(b);
    expect(ids).not.toContain(c);
    expect(ids).not.toContain(d);
  });

  test("TC_UC1.38_01: 'Không chức vụ' is stored as null; manager title kept", async () => {
    const unitId = await createTestOrgUnit(testCampusId, "T_ASG_NEW");
    const emp1 = await createTestEmployee("Test Assignment Emp NoPos");
    const emp2 = await createTestEmployee("Test Assignment Emp Dean");

    const res1 = await adminRequest("POST", `/api/org-units/${unitId}/assignments`, {
      employeeId: emp1,
      positionTitle: "Không chức vụ",
      startedOn: offsetDate(0),
    });
    expect(res1.status).toBe(200);
    expect(res1.body.data.positionTitle).toBeNull();

    const res2 = await adminRequest("POST", `/api/org-units/${unitId}/assignments`, {
      employeeId: emp2,
      positionTitle: "Trưởng khoa",
      startedOn: offsetDate(30),
    });
    expect(res2.status).toBe(200);
    const [emp] = await db.select().from(employees).where(eq(employees.id, emp2));
    expect(emp!.currentPositionTitle).toBe("Trưởng khoa");
    expect(emp!.workStatus).toBe("working");
  });

  test("unknown position title → 400", async () => {
    const emp = await createTestEmployee("Test Assignment Emp BadPos");
    const res = await adminRequest("POST", `/api/org-units/${testOrgUnitId}/assignments`, {
      employeeId: emp,
      positionTitle: "Vua",
      startedOn: offsetDate(0),
    });
    expect(res.status).toBe(400);
  });

  test("employee without valid contract cannot be appointed", async () => {
    const emp = await createTestEmployee("Test Assignment Emp NoContract", {
      contractStatus: "none",
    });
    const res = await adminRequest("POST", `/api/org-units/${testOrgUnitId}/assignments`, {
      employeeId: emp,
      startedOn: offsetDate(0),
    });
    expect(res.status).toBe(400);
  });

  test("working employee in 'new' mode is rejected (must use transfer)", async () => {
    const src = await createTestOrgUnit(testCampusId, "T_ASG_SRC");
    const dst = await createTestOrgUnit(testCampusId, "T_ASG_DST");
    const emp = await createTestEmployee("Test Assignment Emp Working");
    expect(
      (
        await adminRequest("POST", `/api/org-units/${src}/assignments`, {
          employeeId: emp,
          startedOn: offsetDate(0),
        })
      ).status,
    ).toBe(200);

    const res = await adminRequest("POST", `/api/org-units/${dst}/assignments`, {
      employeeId: emp,
      startedOn: offsetDate(0),
    });
    expect(res.status).toBe(400);

    const list = await adminRequest(
      "GET",
      `/api/org-units/${dst}/assignable-employees?mode=transfer&sourceOrgUnitId=${src}`,
    );
    expect((list.body.data as { value: string }[]).map((o) => o.value)).toContain(emp);
  });

  test("TC_UC1.38_03: yesterday rejected in transfer mode, employee stays at source", async () => {
    const src = await createTestOrgUnit(testCampusId, "T_ASG_SRC");
    const dst = await createTestOrgUnit(testCampusId, "T_ASG_DST");
    const emp = await createTestEmployee("Test Assignment Emp Yesterday");
    await adminRequest("POST", `/api/org-units/${src}/assignments`, {
      employeeId: emp,
      startedOn: offsetDate(0),
    });
    const res = await adminRequest("POST", `/api/org-units/${dst}/assignments`, {
      employeeId: emp,
      sourceOrgUnitId: src,
      startedOn: offsetDate(-1),
    });
    expect(res.status).toBe(400);
    const [e] = await db.select().from(employees).where(eq(employees.id, emp));
    expect(e!.currentOrgUnitId).toBe(src);
  });

  test("TC_UC1.38_05: inactive unit → refused", async () => {
    const emp = await createTestEmployee("Test Assignment Emp Inactive");
    for (const status of ["dissolved", "merged"] as const) {
      const unitId = await createTestOrgUnit(testCampusId, "T_ASG_OFF");
      await db.update(orgUnits).set({ status }).where(eq(orgUnits.id, unitId));
      const res = await adminRequest("POST", `/api/org-units/${unitId}/assignments`, {
        employeeId: emp,
        startedOn: offsetDate(0),
      });
      expect(res.status).toBe(400);
    }
  });
});

// ── UC 1.39 — Bãi nhiệm ─────────────────────────────────────────────────

describe("UC 1.39 — dismiss", () => {
  test("TC_UC1.39_02/04: dismiss keeps APPOINT, records DISMISS, re-appoint works", async () => {
    const unitId = await createTestOrgUnit(testCampusId, "T_ASG_DIS");
    const otherUnit = await createTestOrgUnit(testCampusId, "T_ASG_DIS2");
    const emp = await createTestEmployee("Test Assignment Emp Dismiss");

    const appointRes = await adminRequest("POST", `/api/org-units/${unitId}/assignments`, {
      employeeId: emp,
      positionTitle: "Trưởng khoa",
      startedOn: offsetDate(0),
    });
    expect(appointRes.status).toBe(200);

    const endRes = await adminRequest(
      "POST",
      `/api/org-units/${unitId}/assignments/${appointRes.body.data.id}/end`,
    );
    expect(endRes.status).toBe(200);

    const rows = await db
      .select()
      .from(employeeAssignments)
      .where(
        and(eq(employeeAssignments.employeeId, emp), eq(employeeAssignments.orgUnitId, unitId)),
      );
    const appointRow = rows.find((r) => r.eventType === "APPOINT");
    const dismissRow = rows.find((r) => r.eventType === "DISMISS");
    expect(appointRow!.endedOn).toBe(offsetDate(0));
    expect(dismissRow!.startedOn).toBe(offsetDate(0));
    expect(dismissRow!.positionTitle).toBe("Trưởng khoa");

    const [e] = await db.select().from(employees).where(eq(employees.id, emp));
    expect(e!.workStatus).toBe("pending");
    expect(e!.currentOrgUnitId).toBeNull();
    expect(e!.currentPositionTitle).toBeNull();

    // History tab shows both events
    const detail = await adminRequest("GET", `/api/org-units/${unitId}`);
    const types = (detail.body.data.assignmentEvents as { eventType: string }[]).map(
      (r) => r.eventType,
    );
    expect(types).toEqual(expect.arrayContaining(["APPOINT", "DISMISS"]));
    expect(detail.body.data.assignments).toHaveLength(0);

    // Re-appointment after dismissal
    const again = await adminRequest("POST", `/api/org-units/${otherUnit}/assignments`, {
      employeeId: emp,
      startedOn: offsetDate(0),
    });
    expect(again.status).toBe(200);
    const [e2] = await db.select().from(employees).where(eq(employees.id, emp));
    expect(e2!.workStatus).toBe("working");

    // Dashboard counts the dismissal in the current month
    const stats = await getStatistics();
    const month = offsetDate(0).slice(0, 7);
    const row = (
      stats as { dismissalsByMonth: { month: string; count: number }[] }
    ).dismissalsByMonth.find((r) => r.month === month);
    expect(row?.count ?? 0).toBeGreaterThanOrEqual(1);
  });

  test("TC_UC1.39_05: dismissal at inactive unit → refused", async () => {
    const unitId = await createTestOrgUnit(testCampusId, "T_ASG_DIS3");
    const emp = await createTestEmployee("Test Assignment Emp DisOff");
    const res = await adminRequest("POST", `/api/org-units/${unitId}/assignments`, {
      employeeId: emp,
      startedOn: offsetDate(0),
    });
    await db.update(orgUnits).set({ status: "dissolved" }).where(eq(orgUnits.id, unitId));
    const endRes = await adminRequest(
      "POST",
      `/api/org-units/${unitId}/assignments/${res.body.data.id}/end`,
    );
    expect(endRes.status).toBe(400);
  });
});
