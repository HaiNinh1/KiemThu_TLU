import { eq, inArray } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { db } from "../../db";
import { employeeEvaluations, employees, salaryGradeSteps, salaryGrades } from "../../db/schema";
import { auditLogs } from "../../db/schema/audit";
import { authUsers } from "../../db/schema/auth";
import type { Request, Response } from "express";
import { errorHandler } from "../../common/middleware/error-handler";
import { extractCookies, sendRequest, signIn } from "../../test/helpers";

async function requestAs(
  username: string,
  password: string,
  method: string,
  path: string,
  body?: unknown,
) {
  const signInRes = await signIn(username, password);
  const cookies = extractCookies(signInRes);
  return sendRequest(method, path, { cookies, body });
}

async function tccbRequest(method: string, path: string, body?: unknown) {
  return requestAs("tccb_user", "tccb1234", method, path, body);
}

async function getSalaryBoundarySteps() {
  const steps = await db
    .select({
      id: salaryGradeSteps.id,
      coefficient: salaryGradeSteps.coefficient,
    })
    .from(salaryGradeSteps);

  const sortedSteps = [...steps].sort(
    (left, right) => Number(left.coefficient) - Number(right.coefficient),
  );

  return {
    lowestStep: sortedSteps[0],
    highestStep: sortedSteps[sortedSteps.length - 1],
  };
}

async function createEmployeeForSalaryGuardTest(salaryGradeStepId: string) {
  const uniqueSuffix = `${Date.now()}${Math.floor(Math.random() * 1000)}`;

  const [createdEmployee] = await db
    .insert(employees)
    .values({
      fullName: `Salary Guard ${uniqueSuffix}`,
      dob: "1991-01-01",
      gender: "NAM",
      nationalId: `SG${uniqueSuffix}`.slice(0, 20),
      address: "123 Salary Guard St",
      email: `salary-guard-${uniqueSuffix}@example.com`,
      phone: `09${uniqueSuffix}`.slice(0, 30),
      salaryGradeStepId,
    })
    .returning({ id: employees.id });

  if (!createdEmployee) {
    throw new Error("Expected employee to be created for salary guard test");
  }

  return createdEmployee.id;
}

let testEmployeeId: string;
let employeeForMeId: string;
const testEvalIds: string[] = [];
let shouldDeleteEmployeeForMe = false;
let linkedEmployeeId: string | null = null;
const searchSeedSuffix = Date.now().toString().slice(-6);
const searchSeed = {
  fullName: `Search Target ${searchSeedSuffix}`,
  staffCode: `SRCH-${searchSeedSuffix}`,
  nationalId: `SID${searchSeedSuffix}`,
  email: `search.${searchSeedSuffix}@example.com`,
  phone: `0912${searchSeedSuffix}`,
};

beforeAll(async () => {
  const inserted = await db
    .insert(employees)
    .values({
      fullName: searchSeed.fullName,
      staffCode: searchSeed.staffCode,
      dob: "1990-01-01",
      gender: "NAM",
      nationalId: searchSeed.nationalId,
      address: "123 Test St",
      email: searchSeed.email,
      phone: searchSeed.phone,
    })
    .returning({ id: employees.id });
  testEmployeeId = (inserted[0] as { id: string }).id;

  const existingEmployeeForMe = await db
    .select({ id: employees.id, fullName: employees.fullName })
    .from(employees)
    .where(eq(employees.email, "employee@test.local"))
    .limit(1);

  if (existingEmployeeForMe[0]) {
    employeeForMeId = existingEmployeeForMe[0].id;
  } else {
    const meInserted = await db
      .insert(employees)
      .values({
        fullName: "Employee User Linked",
        dob: "1995-03-15",
        gender: "NU",
        nationalId: `ME${Date.now()}`,
        address: "456 Me St",
        email: "employee@test.local",
        phone: "0909999999",
      })
      .returning({ id: employees.id });
    employeeForMeId = (meInserted[0] as { id: string }).id;
    shouldDeleteEmployeeForMe = true;
  }

  await db
    .update(authUsers)
    .set({ employeeId: employeeForMeId, updatedAt: new Date() })
    .where(eq(authUsers.username, "employee_user"));

  const evalInserts = await db
    .insert(employeeEvaluations)
    .values([
      {
        employeeId: employeeForMeId,
        evalType: "REWARD",
        rewardName: "Visible to all",
        visibleToEmployee: true,
        visibleToTckt: true,
      },
      {
        employeeId: employeeForMeId,
        evalType: "DISCIPLINE",
        disciplineName: "Hidden from employee",
        visibleToEmployee: false,
        visibleToTckt: true,
      },
      {
        employeeId: employeeForMeId,
        evalType: "REWARD",
        rewardName: "Hidden from TCKT",
        visibleToEmployee: true,
        visibleToTckt: false,
      },
      {
        employeeId: employeeForMeId,
        evalType: "DISCIPLINE",
        disciplineName: "Hidden from both",
        visibleToEmployee: false,
        visibleToTckt: false,
      },
    ])
    .returning({ id: employeeEvaluations.id });
  for (const row of evalInserts) {
    testEvalIds.push(row.id);
  }
});

afterAll(async () => {
  for (const evalId of testEvalIds) {
    await db.delete(employeeEvaluations).where(eq(employeeEvaluations.id, evalId));
  }
  if (testEmployeeId) {
    await db.delete(employees).where(eq(employees.id, testEmployeeId));
  }
  if (employeeForMeId && shouldDeleteEmployeeForMe) {
    await db.delete(employees).where(eq(employees.id, employeeForMeId));
  }
  if (linkedEmployeeId) {
    await db.delete(employees).where(eq(employees.id, linkedEmployeeId));
  }
  await db
    .update(authUsers)
    .set({ employeeId: null, updatedAt: new Date() })
    .where(eq(authUsers.username, "employee_user"));
});

describe("RBAC — Employee list/detail role guards", () => {
  test("TCKT can GET employee list (200)", async () => {
    const res = await requestAs("tckt_user", "tckt1234", "GET", "/api/employees");
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data).toBeDefined();
    expect(body.data.items).toBeInstanceOf(Array);
  });

  test("TCKT can GET employee detail (200)", async () => {
    const res = await requestAs("tckt_user", "tckt1234", "GET", `/api/employees/${testEmployeeId}`);
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data).toBeDefined();
    expect(body.data.employee).toBeDefined();
  });

  test("EMPLOYEE cannot GET employee list (403)", async () => {
    const res = await requestAs("employee_user", "employee1234", "GET", "/api/employees");
    expect(res.status).toBe(403);
  });

  test("EMPLOYEE cannot GET employee detail (403)", async () => {
    const res = await requestAs(
      "employee_user",
      "employee1234",
      "GET",
      `/api/employees/${testEmployeeId}`,
    );
    expect(res.status).toBe(403);
  });

  test("TCCB can GET employee list (200)", async () => {
    const res = await requestAs("tccb_user", "tccb1234", "GET", "/api/employees");
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.items).toBeInstanceOf(Array);
  });

  test("ADMIN cannot GET employee list (403)", async () => {
    const res = await requestAs("admin", "admin123", "GET", "/api/employees");
    expect(res.status).toBe(403);
  });
});

describe("GET /api/employees — Search behavior", () => {
  test("search matches full name", async () => {
    const res = await tccbRequest(
      "GET",
      `/api/employees?search=${encodeURIComponent(searchSeed.fullName)}`,
    );
    expect(res.status).toBe(200);

    const body = res.body;
    expect(body.data.items.some((item: { id: string }) => item.id === testEmployeeId)).toBe(true);
  });

  test("search matches personnel code", async () => {
    const res = await tccbRequest(
      "GET",
      `/api/employees?search=${encodeURIComponent(searchSeed.staffCode)}`,
    );
    expect(res.status).toBe(200);

    const body = res.body;
    expect(body.data.items.some((item: { id: string }) => item.id === testEmployeeId)).toBe(true);
  });

  test("search matches CCCD, email, and phone", async () => {
    for (const keyword of [searchSeed.nationalId, searchSeed.email, searchSeed.phone]) {
      const res = await tccbRequest("GET", `/api/employees?search=${encodeURIComponent(keyword)}`);
      expect(res.status).toBe(200);

      const body = res.body;
      expect(body.data.items.some((item: { id: string }) => item.id === testEmployeeId)).toBe(true);
    }
  });

  test("empty search returns the full employee list", async () => {
    const [defaultRes, emptyRes] = await Promise.all([
      tccbRequest("GET", "/api/employees"),
      tccbRequest("GET", "/api/employees?search="),
    ]);

    expect(defaultRes.status).toBe(200);
    expect(emptyRes.status).toBe(200);

    const defaultBody = defaultRes.body;
    const emptyBody = emptyRes.body;

    expect(emptyBody.data.total).toBe(defaultBody.data.total);
    expect(emptyBody.data.items.map((item: { id: string }) => item.id)).toEqual(
      defaultBody.data.items.map((item: { id: string }) => item.id),
    );
  });
});

describe("PUT /api/employees/:id — Salary coefficient guard", () => {
  test("allows updating to a higher salary coefficient", async () => {
    const { lowestStep, highestStep } = await getSalaryBoundarySteps();

    expect(lowestStep).toBeDefined();
    expect(highestStep).toBeDefined();

    if (!lowestStep || !highestStep) {
      throw new Error("Expected seeded salary steps to exist");
    }

    const employeeId = await createEmployeeForSalaryGuardTest(lowestStep.id);

    try {
      const res = await tccbRequest("PUT", `/api/employees/${employeeId}`, {
        salaryGradeStepId: highestStep.id,
      });

      expect(res.status).toBe(200);

      const body = res.body;
      expect(body.data.salaryGradeStepId).toBe(highestStep.id);
    } finally {
      await db.delete(employees).where(eq(employees.id, employeeId));
    }
  });

  test("rejects lowering salary coefficient below the current level", async () => {
    const { lowestStep, highestStep } = await getSalaryBoundarySteps();

    expect(lowestStep).toBeDefined();
    expect(highestStep).toBeDefined();

    if (!lowestStep || !highestStep) {
      throw new Error("Expected seeded salary steps to exist");
    }

    const employeeId = await createEmployeeForSalaryGuardTest(highestStep.id);

    try {
      const res = await tccbRequest("PUT", `/api/employees/${employeeId}`, {
        salaryGradeStepId: lowestStep.id,
      });

      expect(res.status).toBe(400);

      const body = res.body;
      expect(body.type).toBe("toast");
      expect(body.error).toBe("Không thể hạ hệ số lương xuống thấp hơn mức hiện tại");
    } finally {
      await db.delete(employees).where(eq(employees.id, employeeId));
    }
  });
});

describe("GET /api/employees/:id — Aggregate response", () => {
  test("returns object with all aggregate keys including salaryGradeStep", async () => {
    const res = await tccbRequest("GET", `/api/employees/${testEmployeeId}`);
    expect(res.status).toBe(200);
    const body = res.body;
    const data = body.data;

    const expectedKeys = [
      "employee",
      "salaryGradeStep",
      "familyMembers",
      "bankAccounts",
      "previousJobs",
      "partyMemberships",
      "degrees",
      "certifications",
      "foreignWorkPermits",
      "allowances",
      "contracts",
      "evaluations",
    ];

    for (const key of expectedKeys) {
      expect(data).toHaveProperty(key);
    }
  });

  test("each sub-entity value is an array", async () => {
    const res = await tccbRequest("GET", `/api/employees/${testEmployeeId}`);
    expect(res.status).toBe(200);
    const body = res.body;
    const data = body.data;

    const arrayKeys = [
      "familyMembers",
      "bankAccounts",
      "previousJobs",
      "partyMemberships",
      "degrees",
      "certifications",
      "foreignWorkPermits",
      "allowances",
      "contracts",
      "evaluations",
    ];

    for (const key of arrayKeys) {
      expect(data[key]).toBeInstanceOf(Array);
    }
  });

  test("empty sub-entity arrays are valid (no error)", async () => {
    const res = await tccbRequest("GET", `/api/employees/${testEmployeeId}`);
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.familyMembers).toEqual([]);
    expect(body.data.bankAccounts).toEqual([]);
    expect(body.data.previousJobs).toEqual([]);
  });

  test("returns salaryGradeStep summary when employee has assigned salary step", async () => {
    const [salaryGrade] = await db
      .select({ id: salaryGrades.id, gradeName: salaryGrades.gradeName })
      .from(salaryGrades)
      .limit(1);

    expect(salaryGrade).toBeDefined();
    if (!salaryGrade) {
      throw new Error("Expected at least one salary grade in seed data");
    }

    const [salaryStep] = await db
      .select({
        id: salaryGradeSteps.id,
        salaryGradeId: salaryGradeSteps.salaryGradeId,
        coefficient: salaryGradeSteps.coefficient,
        stepNo: salaryGradeSteps.stepNo,
      })
      .from(salaryGradeSteps)
      .where(eq(salaryGradeSteps.salaryGradeId, salaryGrade.id))
      .limit(1);

    expect(salaryStep).toBeDefined();
    if (!salaryStep) {
      throw new Error("Expected at least one salary step in seed data");
    }

    await db
      .update(employees)
      .set({ salaryGradeStepId: salaryStep.id, updatedAt: new Date() })
      .where(eq(employees.id, testEmployeeId));

    const res = await tccbRequest("GET", `/api/employees/${testEmployeeId}`);
    expect(res.status).toBe(200);

    const body = res.body;
    expect(body.data.salaryGradeStep).toEqual({
      id: salaryStep.id,
      salaryGradeId: salaryStep.salaryGradeId,
      gradeId: salaryGrade.id,
      gradeName: salaryGrade.gradeName,
      stepName: `Bậc ${salaryStep.stepNo}`,
      coefficient: salaryStep.coefficient,
    });
  });
});

describe("GET /api/employees/me — Aggregate + visibility filtering", () => {
  test("/me ưu tiên employeeId đã liên kết thay vì dò theo email", async () => {
    const linkedInserted = await db
      .insert(employees)
      .values({
        fullName: `Linked Employee ${searchSeedSuffix}`,
        dob: "1994-04-04",
        gender: "NU",
        nationalId: `LNK${searchSeedSuffix}`,
        address: "789 Linked St",
        email: `linked.${searchSeedSuffix}@example.com`,
        phone: `0922${searchSeedSuffix}`,
      })
      .returning({ id: employees.id });

    linkedEmployeeId = linkedInserted[0]?.id ?? null;

    await db
      .update(authUsers)
      .set({ employeeId: linkedEmployeeId, updatedAt: new Date() })
      .where(eq(authUsers.username, "employee_user"));

    const res = await requestAs("employee_user", "employee1234", "GET", "/api/employees/me");
    expect(res.status).toBe(200);

    const body = res.body;
    expect(body.data.employee.id).toBe(linkedEmployeeId);

    await db
      .update(authUsers)
      .set({ employeeId: employeeForMeId, updatedAt: new Date() })
      .where(eq(authUsers.username, "employee_user"));

    if (linkedEmployeeId) {
      await db.delete(employees).where(eq(employees.id, linkedEmployeeId));
      linkedEmployeeId = null;
    }
  });

  test("EMPLOYEE /me returns full aggregate with salaryGradeStep", async () => {
    const res = await requestAs("employee_user", "employee1234", "GET", "/api/employees/me");
    expect(res.status).toBe(200);
    const body = res.body;
    const data = body.data;

    expect(data.employee).toBeDefined();
    expect(data.employee.email).toBe("employee@test.local");
    expect(data.employee.id).toBe(employeeForMeId);

    expect(data).toHaveProperty("salaryGradeStep");
    expect(data).toHaveProperty("familyMembers");
    expect(data).toHaveProperty("bankAccounts");
    expect(data).toHaveProperty("previousJobs");
    expect(data).toHaveProperty("partyMemberships");
    expect(data).toHaveProperty("degrees");
    expect(data).toHaveProperty("certifications");
    expect(data).toHaveProperty("foreignWorkPermits");
    expect(data).toHaveProperty("allowances");
    expect(data).toHaveProperty("contracts");
    expect(data).toHaveProperty("evaluations");
  });

  test("EMPLOYEE sees only visibleToEmployee evaluations", async () => {
    const res = await requestAs("employee_user", "employee1234", "GET", "/api/employees/me");
    expect(res.status).toBe(200);
    const body = res.body;
    const evaluations = body.data.evaluations as Array<{
      id: string;
      visibleToEmployee: boolean;
      disciplineName?: string | null;
      rewardName?: string | null;
    }>;

    const evaluationIds = evaluations.map((evaluation) => evaluation.id);
    expect(evaluationIds).toContain(testEvalIds[0]);
    expect(evaluationIds).toContain(testEvalIds[2]);
    expect(evaluationIds).not.toContain(testEvalIds[1]);
    expect(evaluationIds).not.toContain(testEvalIds[3]);

    for (const evaluation of evaluations) {
      expect(evaluation.visibleToEmployee).toBe(true);
    }

    expect(
      evaluations.some(
        (evaluation) =>
          evaluation.rewardName === "Visible to all" ||
          evaluation.rewardName === "Hidden from TCKT",
      ),
    ).toBe(true);
  });

  test("TCKT sees only visibleToTckt evaluations via /:id", async () => {
    const res = await requestAs(
      "tckt_user",
      "tckt1234",
      "GET",
      `/api/employees/${employeeForMeId}`,
    );
    expect(res.status).toBe(200);
    const body = res.body;
    const evaluations = body.data.evaluations as Array<{
      id: string;
      visibleToTckt: boolean;
      disciplineName?: string | null;
      rewardName?: string | null;
    }>;

    const evaluationIds = evaluations.map((evaluation) => evaluation.id);
    expect(evaluationIds).toContain(testEvalIds[0]);
    expect(evaluationIds).toContain(testEvalIds[1]);
    expect(evaluationIds).not.toContain(testEvalIds[2]);
    expect(evaluationIds).not.toContain(testEvalIds[3]);

    for (const evaluation of evaluations) {
      expect(evaluation.visibleToTckt).toBe(true);
    }

    expect(
      evaluations.some(
        (evaluation) =>
          evaluation.rewardName === "Visible to all" ||
          evaluation.disciplineName === "Hidden from employee",
      ),
    ).toBe(true);
  });

  test("TCCB sees all evaluations (no filter)", async () => {
    const res = await requestAs(
      "tccb_user",
      "tccb1234",
      "GET",
      `/api/employees/${employeeForMeId}`,
    );
    expect(res.status).toBe(200);
    const body = res.body;
    const evaluations = body.data.evaluations as Array<{ id: string }>;

    const evaluationIds = evaluations.map((evaluation) => evaluation.id);
    expect(evaluationIds).toContain(testEvalIds[0]);
    expect(evaluationIds).toContain(testEvalIds[1]);
    expect(evaluationIds).toContain(testEvalIds[2]);
    expect(evaluationIds).toContain(testEvalIds[3]);
  });
});

describe("UC 1.31 — POST /api/employees (create)", () => {
  const createdIds: string[] = [];
  const stamp = `${Date.now()}`.slice(-9);
  const validBody = (n: number) => ({
    fullName: "Lê Hoàng Long",
    dob: "1985-05-15",
    gender: "NAM",
    nationalId: `${stamp}${n}`.padStart(12, "0").slice(-12),
    hometown: "Hà Nội",
    address: "175 Tây Sơn",
    email: `long.lh.${stamp}.${n}@tlu.edu.vn`,
    phone: "0987650001",
    educationLevel: "LOP_12_12",
    academicRank: "THAC_SI",
    // must be ignored by the server
    staffCode: "HACKED",
    workStatus: "working",
  });

  afterAll(async () => {
    if (createdIds.length > 0) {
      await db.delete(auditLogs).where(inArray(auditLogs.entityId, createdIds));
      await db.delete(employees).where(inArray(employees.id, createdIds));
    }
  });

  test("TC_UC1.31_01: generates CB{YYYY}{NNN}, pending/none, writes audit", async () => {
    const first = await tccbRequest("POST", "/api/employees", validBody(1));
    expect(first.status).toBe(200);
    createdIds.push(first.body.data.id);
    const second = await tccbRequest("POST", "/api/employees", validBody(2));
    expect(second.status).toBe(200);
    createdIds.push(second.body.data.id);

    const year = new Date().getFullYear();
    expect(first.body.data.staffCode).toMatch(new RegExp(`^CB${year}\\d{3}$`));
    expect(Number(second.body.data.staffCode.slice(6))).toBe(
      Number(first.body.data.staffCode.slice(6)) + 1,
    );
    expect(first.body.data.workStatus).toBe("pending");
    expect(first.body.data.contractStatus).toBe("none");
    expect(first.body.data.taxCode).toBeNull();

    const audit = await db
      .select()
      .from(auditLogs)
      .where(eq(auditLogs.entityId, first.body.data.id));
    expect(audit.some((a) => a.action === "CREATE")).toBe(true);
  });

  test("TC_UC1.31_03: missing name, 11-digit CCCD, bad email, impossible date → field errors", async () => {
    const res = await tccbRequest("POST", "/api/employees", {
      ...validBody(3),
      fullName: "",
      nationalId: "00108501239",
      email: "long.lh@",
      dob: "1990-02-31",
    });
    expect(res.status).toBe(400);
    expect(Object.keys(res.body.fields)).toEqual(
      expect.arrayContaining(["fullName", "nationalId", "email", "dob"]),
    );
  });

  test("PUT ignores workStatus/contractStatus and keeps isForeigner on partial update", async () => {
    const [emp] = await db
      .insert(employees)
      .values({
        fullName: "Partial Update",
        dob: "1990-01-01",
        gender: "NAM",
        nationalId: `${stamp}9`.slice(-12),
        address: "x",
        email: `partial.${stamp}@example.com`,
        phone: "0900000000",
        isForeigner: true,
      })
      .returning();
    createdIds.push(emp!.id);

    const res = await tccbRequest("PUT", `/api/employees/${emp!.id}`, {
      address: "New address",
      workStatus: "terminated",
      contractStatus: "valid",
      terminatedOn: "2026-01-01",
    });
    expect(res.status).toBe(200);
    expect(res.body.data.address).toBe("New address");
    expect(res.body.data.isForeigner).toBe(true);
    expect(res.body.data.workStatus).toBe("pending");
    expect(res.body.data.contractStatus).toBe("none");
    expect(res.body.data.terminatedOn).toBeNull();
  });

  test("sub-resource create for unknown employee → 404", async () => {
    const res = await tccbRequest(
      "POST",
      "/api/employees/00000000-0000-4000-8000-000000000000/bank-accounts",
      { bankName: "VCB", accountNo: "123" },
    );
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Không tìm thấy hồ sơ nhân sự");
  });
});

describe("UC 1.35 — GET /api/employees/:id", () => {
  test("TC_UC1.35_04: unknown id → 404 not-found message", async () => {
    const res = await tccbRequest("GET", "/api/employees/00000000-0000-4000-8000-000000000000");
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Không tìm thấy hồ sơ nhân sự");
  });
});

describe("Fix: UC 1.29 — search keyword wildcards are matched literally", () => {
  test("Fix: searching '%' or '_' does not return every employee", async () => {
    const all = await tccbRequest("GET", "/api/employees?pageSize=100");
    expect(all.status).toBe(200);
    for (const keyword of ["%", "_", "\\"]) {
      const res = await tccbRequest(
        "GET",
        `/api/employees?pageSize=100&search=${encodeURIComponent(keyword)}`,
      );
      expect(res.status).toBe(200);
      expect(res.body.data.total).toBeLessThan(all.body.data.total);
      for (const item of res.body.data.items as Record<string, string | null>[]) {
        const fields = [item.fullName, item.staffCode, item.email, item.phone, item.nationalId];
        expect(fields.some((value) => value?.includes(keyword))).toBe(true);
      }
    }
    const byPosition = await tccbRequest("GET", "/api/employees?pageSize=100&positionTitle=%25");
    expect(byPosition.status).toBe(200);
    for (const item of byPosition.body.data.items as { currentPositionTitle: string | null }[]) {
      expect(item.currentPositionTitle).toContain("%");
    }
  });
});

describe("Fix: UC 1.31 — org unit must exist, email unique case-insensitively", () => {
  const createdIds: string[] = [];
  const stamp = `${Date.now()}`.slice(-9);
  const body = (n: number) => ({
    fullName: "Fix Test",
    dob: "1985-05-15",
    gender: "NAM",
    nationalId: `${stamp}${n}`.padStart(12, "0").slice(-12),
    hometown: "Hà Nội",
    address: "175 Tây Sơn",
    educationLevel: "LOP_12_12",
    academicRank: "THAC_SI",
    email: `fix.case.${stamp}.${n}@tlu.edu.vn`,
    phone: "0987650001",
  });
  const missingUnitId = "00000000-0000-4000-8000-000000000000";

  afterAll(async () => {
    if (createdIds.length > 0) {
      await db.delete(auditLogs).where(inArray(auditLogs.entityId, createdIds));
      await db.delete(employees).where(inArray(employees.id, createdIds));
    }
  });

  test("Fix: create/update with a non-existent currentOrgUnitId → field error, not 500", async () => {
    const created = await tccbRequest("POST", "/api/employees", {
      ...body(5),
      currentOrgUnitId: missingUnitId,
    });
    expect(created.status).toBe(400);
    expect(created.body.fields.currentOrgUnitId).toBe("Đơn vị không tồn tại");

    const updated = await tccbRequest("PUT", `/api/employees/${testEmployeeId}`, {
      currentOrgUnitId: missingUnitId,
    });
    expect(updated.status).toBe(400);
    expect(updated.body.fields.currentOrgUnitId).toBe("Đơn vị không tồn tại");
  });

  test("Fix: create/update with a non-existent salaryGradeStepId → field error, not FK toast", async () => {
    const created = await tccbRequest("POST", "/api/employees", {
      ...body(8),
      salaryGradeStepId: missingUnitId,
    });
    expect(created.status).toBe(400);
    expect(created.body.type).toBe("field");
    expect(created.body.fields.salaryGradeStepId).toBe("Bậc lương không tồn tại");

    const updated = await tccbRequest("PUT", `/api/employees/${testEmployeeId}`, {
      salaryGradeStepId: missingUnitId,
    });
    expect(updated.status).toBe(400);
    expect(updated.body.fields.salaryGradeStepId).toBe("Bậc lương không tồn tại");
  });

  test("Fix: create/update with an existing email in different case → 'Email đã tồn tại'", async () => {
    const first = await tccbRequest("POST", "/api/employees", body(6));
    expect(first.status).toBe(200);
    createdIds.push(first.body.data.id);

    const dup = await tccbRequest("POST", "/api/employees", {
      ...body(7),
      email: body(6).email.toUpperCase(),
    });
    expect(dup.status).toBe(400);
    expect(dup.body.fields.email).toBe("Email đã tồn tại");

    const upd = await tccbRequest("PUT", `/api/employees/${testEmployeeId}`, {
      email: body(6).email.toUpperCase(),
    });
    expect(upd.status).toBe(400);
    expect(upd.body.fields.email).toBe("Email đã tồn tại");
  });
});

describe("Fix: UC 1.35 — /me is a self view whatever the role", () => {
  test("Fix: ADMIN linked to an employee does not see hidden evaluations on /me", async () => {
    const [admin] = await db
      .select({ id: authUsers.id, employeeId: authUsers.employeeId })
      .from(authUsers)
      .where(eq(authUsers.username, "admin"));
    const stamp = `${Date.now()}`.slice(-8);
    const [emp] = await db
      .insert(employees)
      .values({
        fullName: "Admin Self",
        dob: "1990-01-01",
        gender: "NAM",
        nationalId: `ADM${stamp}`,
        address: "x",
        email: `admin.self.${stamp}@example.com`,
        phone: "0900000001",
      })
      .returning({ id: employees.id });
    const evals = await db
      .insert(employeeEvaluations)
      .values([
        { employeeId: emp!.id, evalType: "REWARD", rewardName: "Shown", visibleToEmployee: true },
        {
          employeeId: emp!.id,
          evalType: "DISCIPLINE",
          disciplineName: "Hidden",
          visibleToEmployee: false,
        },
      ])
      .returning({ id: employeeEvaluations.id });
    try {
      await db.update(authUsers).set({ employeeId: emp!.id }).where(eq(authUsers.id, admin!.id));
      const res = await requestAs("admin", "admin123", "GET", "/api/employees/me");
      expect(res.status).toBe(200);
      const ids = (res.body.data.evaluations as { id: string }[]).map((e) => e.id);
      expect(ids).toEqual([evals[0]!.id]);
    } finally {
      await db
        .update(authUsers)
        .set({ employeeId: admin!.employeeId })
        .where(eq(authUsers.id, admin!.id));
      await db.delete(employeeEvaluations).where(eq(employeeEvaluations.employeeId, emp!.id));
      await db.delete(employees).where(eq(employees.id, emp!.id));
    }
  });

  test("Fix: /me without a profile → 'Không tìm thấy hồ sơ nhân sự'", async () => {
    const [admin] = await db
      .select({ id: authUsers.id, employeeId: authUsers.employeeId, email: authUsers.email })
      .from(authUsers)
      .where(eq(authUsers.username, "admin"));
    const email = admin!.email ?? "";
    const hidden = await db
      .update(employees)
      .set({ email: `hidden.${email}` })
      .where(eq(employees.email, email))
      .returning({ id: employees.id });
    try {
      await db.update(authUsers).set({ employeeId: null }).where(eq(authUsers.id, admin!.id));
      const res = await requestAs("admin", "admin123", "GET", "/api/employees/me");
      expect(res.status).toBe(404);
      expect(res.body.error).toBe("Không tìm thấy hồ sơ nhân sự");
    } finally {
      for (const row of hidden) {
        await db.update(employees).set({ email }).where(eq(employees.id, row.id));
      }
      await db
        .update(authUsers)
        .set({ employeeId: admin!.employeeId })
        .where(eq(authUsers.id, admin!.id));
    }
  });
});

describe("Fix: global error handler unwraps Drizzle-wrapped Postgres errors", () => {
  test("Fix: FK violation on INSERT thrown through Drizzle → 400 'missing reference', not 500", async () => {
    const error = await db
      .insert(employeeEvaluations)
      .values({ employeeId: "00000000-0000-4000-8000-000000000000", evalType: "REWARD" })
      .then(
        () => null,
        (e: unknown) => e,
      );
    expect(error).toBeInstanceOf(Error);
    expect((error as { code?: unknown }).code).toBeUndefined();

    let statusCode = 0;
    let body: { type?: string; error?: string } = {};
    const res = {
      status(code: number) {
        statusCode = code;
        return this;
      },
      json(payload: typeof body) {
        body = payload;
        return this;
      },
    } as unknown as Response;
    errorHandler(error, {} as Request, res, () => {});
    expect(statusCode).toBe(400);
    expect(body.type).toBe("toast");
    expect(body.error).toBe("Dữ liệu tham chiếu không tồn tại");

    // DELETE of a still-referenced row keeps the 409 "cannot delete" message.
    const deleteError = {
      code: "23503",
      detail: 'Key (id)=(x) is still referenced from table "employee_evaluations".',
    };
    errorHandler(deleteError, {} as Request, res, () => {});
    expect(statusCode).toBe(409);
    expect(body.error).toBe("Không thể xoá vì dữ liệu đang được tham chiếu");
  });
});
