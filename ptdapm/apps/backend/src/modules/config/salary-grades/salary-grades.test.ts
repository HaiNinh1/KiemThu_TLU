import { eq, inArray } from "drizzle-orm";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { db } from "../../../db";
import { salaryGradeSteps, salaryGrades } from "../../../db/schema";
import { auditLogs } from "../../../db/schema/audit";
import { app, extractCookies, sendRequest, signIn } from "../../../test/helpers";

async function adminRequest(method: string, path: string, body?: unknown) {
  const signInRes = await signIn("admin", "admin123");
  const cookies = extractCookies(signInRes);
  return sendRequest(method, path, { cookies, body });
}

let createdGradeId: string;
let createdStepId: string;
const suffix = Date.now();

afterAll(async () => {
  if (createdStepId) {
    await db.delete(salaryGradeSteps).where(eq(salaryGradeSteps.id, createdStepId));
  }
  if (createdGradeId) {
    await db.delete(salaryGradeSteps).where(eq(salaryGradeSteps.salaryGradeId, createdGradeId));
    await db.delete(salaryGrades).where(eq(salaryGrades.id, createdGradeId));
  }
});

// ── RBAC ──────────────────────────────────────────────────────────────────

describe("RBAC — ADMIN/TCCB only", () => {
  test("unauthenticated request → 401", async () => {
    const res = await request(app).get("/api/config/salary-grades");
    expect(res.status).toBe(401);
  });

  test("EMPLOYEE role cannot create → 403", async () => {
    const signInRes = await signIn("employee_user", "employee1234");
    const cookies = extractCookies(signInRes);
    const res = await request(app)
      .post("/api/config/salary-grades")
      .set("Cookie", cookies)
      .send({ gradeCode: "TEST_GR", gradeName: "Test" });
    expect(res.status).toBe(403);
  });
});

// ── GET /api/config/salary-grades — List ────────────────────────────────

describe("GET /api/config/salary-grades — List", () => {
  test("returns paginated list with correct shape", async () => {
    const res = await adminRequest("GET", "/api/config/salary-grades");
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data).toBeDefined();
    expect(body.data.items).toBeInstanceOf(Array);
    expect(typeof body.data.total).toBe("number");
    expect(typeof body.data.page).toBe("number");
    expect(typeof body.data.pageSize).toBe("number");
  });

  test("pagination works (pageSize=1)", async () => {
    const res = await adminRequest("GET", "/api/config/salary-grades?pageSize=1&page=1");
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.items.length).toBeLessThanOrEqual(1);
    expect(body.data.pageSize).toBe(1);
  });

  test("search by gradeName filters results", async () => {
    const res = await adminRequest("GET", "/api/config/salary-grades?search=nonexistent_xyz");
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.items.length).toBe(0);
  });
});

// ── GET /api/config/salary-grades/dropdown ──────────────────────────────

describe("GET /api/config/salary-grades/dropdown", () => {
  test("returns dropdown list", async () => {
    const res = await adminRequest("GET", "/api/config/salary-grades/dropdown");
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data).toBeInstanceOf(Array);
  });
});

// ── POST /api/config/salary-grades — Create ─────────────────────────────

describe("POST /api/config/salary-grades — Create", () => {
  test("valid data creates grade", async () => {
    const res = await adminRequest("POST", "/api/config/salary-grades", {
      gradeCode: `GRADE_${suffix}`,
      gradeName: `Ngạch lương test ${suffix}`,
    });
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data).toBeDefined();
    expect(body.data.id).toBeTypeOf("string");
    expect(body.data.gradeCode).toBe(`GRADE_${suffix}`);
    expect(body.data.status).toBe("active");
    createdGradeId = body.data.id;
  });

  test("duplicate gradeCode → 409", async () => {
    const res = await adminRequest("POST", "/api/config/salary-grades", {
      gradeCode: `GRADE_${suffix}`,
      gradeName: "Duplicate test",
    });
    expect(res.status).toBe(409);
  });

  test("missing required fields → error", async () => {
    const res = await adminRequest("POST", "/api/config/salary-grades", {});
    expect(res.status).toBeGreaterThanOrEqual(400);
  });
});

// ── GET /api/config/salary-grades/:id — Get by ID ───────────────────────

describe("GET /api/config/salary-grades/:id — Get by ID", () => {
  test("valid ID returns grade detail", async () => {
    const res = await adminRequest("GET", `/api/config/salary-grades/${createdGradeId}`);
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.id).toBe(createdGradeId);
  });

  test("non-existent UUID → 404", async () => {
    const res = await adminRequest(
      "GET",
      "/api/config/salary-grades/00000000-0000-0000-0000-000000000000",
    );
    expect(res.status).toBe(404);
  });

  test("invalid format → 400", async () => {
    const res = await adminRequest("GET", "/api/config/salary-grades/not-a-uuid");
    expect(res.status).toBe(400);
  });
});

// ── PUT /api/config/salary-grades/:id — Update ──────────────────────────

describe("PUT /api/config/salary-grades/:id — Update", () => {
  test("update gradeName succeeds", async () => {
    const res = await adminRequest("PUT", `/api/config/salary-grades/${createdGradeId}`, {
      gradeName: `Updated ${suffix}`,
    });
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.gradeName).toBe(`Updated ${suffix}`);
  });

  test("toggle status to inactive succeeds", async () => {
    const res = await adminRequest("PUT", `/api/config/salary-grades/${createdGradeId}`, {
      status: "inactive",
    });
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.status).toBe("inactive");
  });

  test("toggle status back to active succeeds", async () => {
    const res = await adminRequest("PUT", `/api/config/salary-grades/${createdGradeId}`, {
      status: "active",
    });
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.status).toBe("active");
  });

  test("non-existent grade → 404", async () => {
    const res = await adminRequest(
      "PUT",
      "/api/config/salary-grades/00000000-0000-0000-0000-000000000000",
      { gradeName: "Nope" },
    );
    expect(res.status).toBe(404);
  });
});

// ── Steps CRUD ──────────────────────────────────────────────────────────

describe("Salary Grade Steps — CRUD", () => {
  test("POST step — valid data creates step", async () => {
    const res = await adminRequest("POST", `/api/config/salary-grades/${createdGradeId}/steps`, {
      stepNo: 1,
      coefficient: "2.34",
    });
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data).toBeDefined();
    expect(body.data.stepNo).toBe(1);
    expect(body.data.salaryGradeId).toBe(createdGradeId);
    createdStepId = body.data.id;
  });

  test("POST step — duplicate stepNo in the same grade → 400 field error", async () => {
    const res = await adminRequest("POST", `/api/config/salary-grades/${createdGradeId}/steps`, {
      stepNo: 1,
      coefficient: "3.00",
    });
    expect(res.status).toBe(400);
    expect(res.body.fields.stepNo).toBe("Bậc lương trong cùng ngạch đã tồn tại");
  });

  test("GET steps — lists steps for grade", async () => {
    const res = await adminRequest("GET", `/api/config/salary-grades/${createdGradeId}/steps`);
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data).toBeInstanceOf(Array);
    expect(body.data.length).toBeGreaterThan(0);
  });

  test("GET steps with activeOnly hides inactive steps", async () => {
    const deactivateRes = await adminRequest(
      "PUT",
      `/api/config/salary-grades/${createdGradeId}/steps/${createdStepId}`,
      { status: "inactive" },
    );
    expect(deactivateRes.status).toBe(200);

    const filteredRes = await adminRequest(
      "GET",
      `/api/config/salary-grades/${createdGradeId}/steps?activeOnly=true`,
    );
    expect(filteredRes.status).toBe(200);
    const filteredBody = filteredRes.body;
    expect(filteredBody.data).toBeInstanceOf(Array);
    expect(
      filteredBody.data.find((item: { id: string }) => item.id === createdStepId),
    ).toBeUndefined();

    const reactivateRes = await adminRequest(
      "PUT",
      `/api/config/salary-grades/${createdGradeId}/steps/${createdStepId}`,
      { status: "active" },
    );
    expect(reactivateRes.status).toBe(200);
  });

  test("cannot create step under inactive grade", async () => {
    const gradeRes = await adminRequest("POST", "/api/config/salary-grades", {
      gradeCode: `INACTIVE_${suffix}`,
      gradeName: `Inactive grade ${suffix}`,
    });
    expect(gradeRes.status).toBe(200);
    const gradeBody = gradeRes.body;
    const inactiveGradeId = gradeBody.data.id as string;

    const deactivateRes = await adminRequest(
      "PUT",
      `/api/config/salary-grades/${inactiveGradeId}`,
      {
        status: "inactive",
      },
    );
    expect(deactivateRes.status).toBe(200);

    const createStepRes = await adminRequest(
      "POST",
      `/api/config/salary-grades/${inactiveGradeId}/steps`,
      {
        stepNo: 1,
        coefficient: "2.55",
      },
    );
    expect(createStepRes.status).toBe(400);

    await db.delete(salaryGrades).where(eq(salaryGrades.id, inactiveGradeId));
  });

  test("cannot edit inactive step fields except status", async () => {
    const deactivateRes = await adminRequest(
      "PUT",
      `/api/config/salary-grades/${createdGradeId}/steps/${createdStepId}`,
      { status: "inactive" },
    );
    expect(deactivateRes.status).toBe(200);

    const updateRes = await adminRequest(
      "PUT",
      `/api/config/salary-grades/${createdGradeId}/steps/${createdStepId}`,
      { coefficient: "6.78" },
    );
    expect(updateRes.status).toBe(400);

    const reactivateRes = await adminRequest(
      "PUT",
      `/api/config/salary-grades/${createdGradeId}/steps/${createdStepId}`,
      { status: "active" },
    );
    expect(reactivateRes.status).toBe(200);
  });

  test("PUT step — update coefficient succeeds", async () => {
    const res = await adminRequest(
      "PUT",
      `/api/config/salary-grades/${createdGradeId}/steps/${createdStepId}`,
      { coefficient: "5.67" },
    );
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.coefficient).toBe("5.670");
  });

  test("DELETE step — succeeds", async () => {
    const res = await adminRequest(
      "DELETE",
      `/api/config/salary-grades/${createdGradeId}/steps/${createdStepId}`,
    );
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.id).toBe(createdStepId);
    createdStepId = ""; // already deleted
  });
});

// ── DELETE /api/config/salary-grades/:id ─────────────────────────────────

describe("DELETE /api/config/salary-grades/:id — Delete", () => {
  test("delete unused grade succeeds", async () => {
    const res = await adminRequest("DELETE", `/api/config/salary-grades/${createdGradeId}`);
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.id).toBe(createdGradeId);
    createdGradeId = ""; // already deleted
  });

  test("non-existent grade → 404", async () => {
    const res = await adminRequest(
      "DELETE",
      "/api/config/salary-grades/00000000-0000-0000-0000-000000000000",
    );
    expect(res.status).toBe(404);
  });
});

// ── UC 1.13 Thêm mới danh mục hệ số lương ───────────────────────────────

describe("UC 1.13 — salary steps validation", () => {
  const COEFFICIENT_INVALID = "Hệ số lương phải là số thực, không được nhỏ hơn 0";
  const STEP_NOT_INTEGER = "Bậc lương phải là số nguyên";
  let gvId: string; // "Giảng viên" — already has bậc 1, 2
  let gvcId: string; // "Giảng viên chính"
  const stepIds: string[] = [];

  const tccbRequest = async (method: string, path: string, body?: unknown) => {
    const cookies = extractCookies(await signIn("tccb_user", "tccb1234"));
    return sendRequest(method, path, { cookies, body });
  };
  const stepsPath = (gradeId: string) => `/api/config/salary-grades/${gradeId}/steps`;

  beforeAll(async () => {
    const grades = await db
      .insert(salaryGrades)
      .values([
        { gradeCode: `GV_${suffix}`, gradeName: `Giảng viên ${suffix}` },
        { gradeCode: `GVC_${suffix}`, gradeName: `Giảng viên chính ${suffix}` },
      ])
      .returning({ id: salaryGrades.id });
    gvId = grades[0]?.id as string;
    gvcId = grades[1]?.id as string;
    await db.insert(salaryGradeSteps).values([
      { salaryGradeId: gvId, stepNo: 1, coefficient: "2.34" },
      { salaryGradeId: gvId, stepNo: 2, coefficient: "2.67" },
    ]);
  });

  afterAll(async () => {
    if (stepIds.length > 0) await db.delete(auditLogs).where(inArray(auditLogs.entityId, stepIds));
    await db.delete(salaryGrades).where(inArray(salaryGrades.id, [gvId, gvcId]));
  });

  test("TC01: bậc 6 (5.00) and bậc 1 (exists only in another grade) are created, audit written", async () => {
    for (const body of [
      { stepNo: 6, coefficient: "5.00" },
      { stepNo: 1, coefficient: "4.40" },
    ]) {
      const res = await tccbRequest("POST", stepsPath(gvcId), body);
      expect(res.status).toBe(200);
      stepIds.push(res.body.data.id);
    }
    const audits = await db.select().from(auditLogs).where(inArray(auditLogs.entityId, stepIds));
    expect(audits.filter((a) => a.action === "CREATE")).toHaveLength(2);
  });

  test("TC02: coefficient 0.00 and 0.01 accepted (BVA min, min+)", async () => {
    for (const [stepNo, coefficient] of [
      [7, "0.00"],
      [8, "0.01"],
    ] as const) {
      const res = await tccbRequest("POST", stepsPath(gvcId), { stepNo, coefficient });
      expect(res.status, coefficient).toBe(200);
      stepIds.push(res.body.data.id);
    }
  });

  test("TC03: coefficient -0.01 and 'abc' rejected", async () => {
    for (const coefficient of ["-0.01", "abc", -1]) {
      const res = await tccbRequest("POST", stepsPath(gvcId), { stepNo: 9, coefficient });
      expect(res.status, String(coefficient)).toBe(400);
      expect(res.body.fields.coefficient).toBe(COEFFICIENT_INVALID);
    }
  });

  test("TC04: duplicate bậc in the same grade; bậc 2.5 / 'abc' not integers", async () => {
    const dup = await tccbRequest("POST", stepsPath(gvId), { stepNo: 2, coefficient: "2.70" });
    expect(dup.status).toBe(400);
    expect(dup.body.fields.stepNo).toBe("Bậc lương trong cùng ngạch đã tồn tại");
    const [kept] = await db
      .select()
      .from(salaryGradeSteps)
      .where(eq(salaryGradeSteps.salaryGradeId, gvId))
      .orderBy(salaryGradeSteps.stepNo)
      .offset(1);
    expect(kept?.coefficient).toBe("2.670");

    for (const stepNo of [2.5, "2.5", "abc"]) {
      const res = await tccbRequest("POST", stepsPath(gvcId), { stepNo, coefficient: "5.00" });
      expect(res.status, String(stepNo)).toBe(400);
      expect(res.body.fields.stepNo).toBe(STEP_NOT_INTEGER);
    }
  });

  test("TC05: each required field missing → field error", async () => {
    const noStep = await tccbRequest("POST", stepsPath(gvcId), { coefficient: "5.00" });
    expect(noStep.status).toBe(400);
    expect(noStep.body.fields.stepNo).toBe("Bậc lương không được để trống");

    const emptyCoef = await tccbRequest("POST", stepsPath(gvcId), { stepNo: 10, coefficient: "" });
    expect(emptyCoef.status).toBe(400);
    expect(emptyCoef.body.fields.coefficient).toBe("Hệ số lương không được để trống");

    const noGrade = await tccbRequest("POST", "/api/config/salary-grades/not-a-uuid/steps", {
      stepNo: 10,
      coefficient: "5.00",
    });
    expect(noGrade.status).toBe(400);
  });

  test("update to a duplicate step number is rejected; update is audited", async () => {
    const [first, second] = stepIds;
    const dup = await tccbRequest("PUT", `${stepsPath(gvcId)}/${second}`, { stepNo: 6 });
    expect(dup.status).toBe(400);
    expect(dup.body.fields.stepNo).toBe("Bậc lương trong cùng ngạch đã tồn tại");

    const ok = await tccbRequest("PUT", `${stepsPath(gvcId)}/${first}`, { coefficient: "5.10" });
    expect(ok.status).toBe(200);
    const audits = await db
      .select()
      .from(auditLogs)
      .where(eq(auditLogs.entityId, first as string));
    expect(audits.some((a) => a.action === "UPDATE")).toBe(true);
  });
});
