import { and, eq, inArray } from "drizzle-orm";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { db } from "../../db";
import { auditLogs } from "../../db/schema/audit";
import { campuses } from "../../db/schema/campuses";
import { contractAppendices, contractTypes, employmentContracts } from "../../db/schema/contracts";
import { employees } from "../../db/schema/employees";
import { orgUnits } from "../../db/schema/organization";
import { app, extractCookies, sendRequest, signIn } from "../../test/helpers";
import { addDays, addMonths, toDateString } from "./contract-status";

async function requestWithCookies(method: string, path: string, cookies: string, body?: unknown) {
  return sendRequest(method, path, { cookies, body });
}

const CANNOT_CREATE = "Không thể tạo hợp đồng mới";
const CHOOSE_OTHER_TYPE = "Vui lòng chọn loại hợp đồng khác.";
const PERIOD_INVALID = "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước";
const EDIT_ONLY_NOT_EFFECTIVE = "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.";

let tccbCookies: string;
let tcktCookies: string;
let employeeCookies: string;
let testEmployeeId: string;
let testContractTypeId: string; // 12–36 months, max 2 signings, grace 30
let inactiveContractTypeId: string;
let flexibleContractTypeId: string; // 1–60 months, many signings
let testOrgUnitId: string;
let testCampusId: string;
let createdContractId: string;
let createdAppendixId: string;
const uniqueSuffix = Date.now();
const employeeIds: string[] = [];
let employeeCounter = 0;

const today = toDateString(new Date());
/** Expiry of an N-month contract starting on `from` */
const endOf = (from: string, months: number) => addDays(addMonths(from, months), -1);

async function createEmployee(
  values: Partial<typeof employees.$inferInsert> = {},
): Promise<{ id: string; staffCode: string }> {
  employeeCounter++;
  const [emp] = await db
    .insert(employees)
    .values({
      fullName: `Contract Test Employee ${employeeCounter}`,
      dob: "1990-01-01",
      gender: "NAM",
      nationalId: `CT${uniqueSuffix}${employeeCounter}`.slice(0, 20),
      address: "123 Test St",
      email: `contract.test.${uniqueSuffix}.${employeeCounter}@example.com`,
      phone: "0901234567",
      workStatus: "working",
      ...values,
    })
    .returning({ id: employees.id, staffCode: employees.staffCode });
  const row = emp as { id: string; staffCode: string };
  employeeIds.push(row.id);
  return row;
}

async function insertContract(
  employeeId: string,
  values: Partial<typeof employmentContracts.$inferInsert> & {
    effectiveFrom: string;
    effectiveTo: string;
  },
) {
  const [row] = await db
    .insert(employmentContracts)
    .values({
      employeeId,
      contractTypeId: testContractTypeId,
      contractNo: `HD-SEED-${uniqueSuffix}-${Math.random().toString(36).slice(2, 10)}`,
      signedOn: values.effectiveFrom <= today ? values.effectiveFrom : today,
      orgUnitId: testOrgUnitId,
      status: "valid",
      ...values,
    })
    .returning();
  return row as typeof employmentContracts.$inferSelect;
}

async function getEmployee(id: string) {
  const [row] = await db.select().from(employees).where(eq(employees.id, id));
  return row as typeof employees.$inferSelect;
}

async function getContract(id: string) {
  const [row] = await db.select().from(employmentContracts).where(eq(employmentContracts.id, id));
  return row as typeof employmentContracts.$inferSelect;
}

beforeAll(async () => {
  tccbCookies = extractCookies(await signIn("tccb_user", "tccb1234"));
  tcktCookies = extractCookies(await signIn("tckt_user", "tckt1234"));
  employeeCookies = extractCookies(await signIn("employee_user", "employee1234"));

  const [campus] = await db
    .insert(campuses)
    .values({ campusCode: `CAMP_${uniqueSuffix}`, campusName: `Test Campus ${uniqueSuffix}` })
    .returning({ id: campuses.id });
  testCampusId = (campus as { id: string }).id;

  testEmployeeId = (await createEmployee()).id;

  const types = await db
    .insert(contractTypes)
    .values([
      {
        contractTypeName: `Test Type ${uniqueSuffix}`,
        minMonths: 12,
        maxMonths: 36,
        maxRenewals: 1,
        renewalGraceDays: 30,
      },
      {
        contractTypeName: `Inactive Type ${uniqueSuffix}`,
        minMonths: 1,
        maxMonths: 60,
        maxRenewals: 5,
        renewalGraceDays: 30,
        status: "inactive",
      },
      {
        contractTypeName: `Flexible Type ${uniqueSuffix}`,
        minMonths: 1,
        maxMonths: 60,
        maxRenewals: 10,
        renewalGraceDays: 30,
      },
    ])
    .returning({ id: contractTypes.id });
  testContractTypeId = types[0]?.id as string;
  inactiveContractTypeId = types[1]?.id as string;
  flexibleContractTypeId = types[2]?.id as string;

  const [ou] = await db
    .insert(orgUnits)
    .values({
      campusId: testCampusId,
      unitCode: `OU_${uniqueSuffix}`,
      unitName: `Test Org Unit ${uniqueSuffix}`,
      unitType: "PHONG",
    })
    .returning({ id: orgUnits.id });
  testOrgUnitId = (ou as { id: string }).id;
});

afterAll(async () => {
  const contracts = await db
    .select({ id: employmentContracts.id })
    .from(employmentContracts)
    .where(inArray(employmentContracts.employeeId, employeeIds));
  const contractIds = contracts.map((c) => c.id);
  if (contractIds.length > 0) {
    await db.delete(auditLogs).where(inArray(auditLogs.entityId, contractIds));
    await db.delete(contractAppendices).where(inArray(contractAppendices.contractId, contractIds));
  }
  await db.delete(employmentContracts).where(inArray(employmentContracts.employeeId, employeeIds));
  await db.delete(employees).where(inArray(employees.id, employeeIds));
  await db
    .delete(contractTypes)
    .where(
      inArray(contractTypes.id, [
        testContractTypeId,
        inactiveContractTypeId,
        flexibleContractTypeId,
      ]),
    );
  await db.delete(orgUnits).where(eq(orgUnits.id, testOrgUnitId));
  await db.delete(campuses).where(eq(campuses.id, testCampusId));
});

const basePath = (eid: string) => `/api/employees/${eid}/contracts`;

function contractPayload(overrides: Record<string, unknown> = {}) {
  return {
    contractTypeId: testContractTypeId,
    contractNo: `HD-${uniqueSuffix}-${Math.random().toString(36).slice(2, 8)}`,
    signedOn: today,
    effectiveFrom: today,
    effectiveTo: endOf(today, 12),
    orgUnitId: testOrgUnitId,
    ...overrides,
  };
}

describe("Contracts CRUD", () => {
  test("unauthenticated request returns 401", async () => {
    const res = await request(app).get(`${basePath(testEmployeeId)}`);
    expect(res.status).toBe(401);
  });

  test("TCCB can create contract", async () => {
    const payload = contractPayload({ contractNo: `HD-TCCB-${uniqueSuffix}` });
    const res = await requestWithCookies("POST", basePath(testEmployeeId), tccbCookies, payload);
    expect(res.status).toBe(200);
    expect(res.body.data.id).toBeTypeOf("string");
    expect(res.body.data.employeeId).toBe(testEmployeeId);
    expect(res.body.data.contractNo).toBe(payload.contractNo);
    expect(res.body.data.createdByUserId).toBeTypeOf("string");
    createdContractId = res.body.data.id;
  });

  test("TCCB can list contracts with paginated response", async () => {
    const res = await requestWithCookies("GET", basePath(testEmployeeId), tccbCookies);
    expect(res.status).toBe(200);
    expect(res.body.data.items).toBeInstanceOf(Array);
    expect(typeof res.body.data.total).toBe("number");
    expect(res.body.data.items.length).toBeGreaterThan(0);
  });

  test("TCKT can get contract by id", async () => {
    const res = await requestWithCookies(
      "GET",
      `${basePath(testEmployeeId)}/${createdContractId}`,
      tcktCookies,
    );
    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe(createdContractId);
  });

  test("List with ?status=valid filter returns only matching contracts", async () => {
    const res = await requestWithCookies(
      "GET",
      `${basePath(testEmployeeId)}?status=valid`,
      tcktCookies,
    );
    expect(res.status).toBe(200);
    expect(res.body.data.items.length).toBeGreaterThan(0);
    for (const item of res.body.data.items) expect(item.status).toBe("valid");
  });

  test("old status code ?status=draft is rejected", async () => {
    const res = await requestWithCookies(
      "GET",
      `${basePath(testEmployeeId)}?status=draft`,
      tcktCookies,
    );
    expect(res.status).toBe(400);
  });

  test("ADMIN / EMPLOYEE / TCKT cannot create contract (403)", async () => {
    const adminCookies = extractCookies(await signIn("admin", "admin123"));
    for (const cookies of [adminCookies, employeeCookies, tcktCookies]) {
      const res = await requestWithCookies(
        "POST",
        basePath(testEmployeeId),
        cookies,
        contractPayload(),
      );
      expect(res.status).toBe(403);
    }
  });

  test("EMPLOYEE / TCKT cannot update, terminate or delete contract (403)", async () => {
    for (const cookies of [employeeCookies, tcktCookies]) {
      const path = `${basePath(testEmployeeId)}/${createdContractId}`;
      expect((await requestWithCookies("PUT", path, cookies, { contractNo: "X" })).status).toBe(
        403,
      );
      expect(
        (
          await requestWithCookies("POST", `${path}/terminate`, cookies, {
            terminatedOn: today,
            reason: "x",
          })
        ).status,
      ).toBe(403);
      expect((await requestWithCookies("DELETE", path, cookies)).status).toBe(403);
    }
  });

  test("Create with effectiveTo < effectiveFrom returns validation error", async () => {
    const emp = await createEmployee();
    const res = await requestWithCookies(
      "POST",
      basePath(emp.id),
      tccbCookies,
      contractPayload({ effectiveFrom: "2025-06-01", effectiveTo: "2024-01-01" }),
    );
    expect(res.status).toBe(400);
    expect(res.body.fields.effectiveTo).toBe(PERIOD_INVALID);
  });

  test("Create with future signedOn returns validation error", async () => {
    const emp = await createEmployee();
    const res = await requestWithCookies(
      "POST",
      basePath(emp.id),
      tccbCookies,
      contractPayload({ signedOn: addDays(today, 365 * 5) }),
    );
    expect(res.status).toBe(400);
  });

  test("Create with duplicate contractNo returns 409 conflict", async () => {
    const emp = await createEmployee();
    const res = await requestWithCookies(
      "POST",
      basePath(emp.id),
      tccbCookies,
      contractPayload({ contractNo: `HD-TCCB-${uniqueSuffix}` }),
    );
    expect(res.status).toBe(409);
  });

  test("Get non-existent contract returns 404", async () => {
    const res = await requestWithCookies(
      "GET",
      `${basePath(testEmployeeId)}/00000000-0000-0000-0000-000000000000`,
      tcktCookies,
    );
    expect(res.status).toBe(404);
  });

  test("TCCB can delete contract and the employee status is recomputed", async () => {
    const emp = await createEmployee();
    const createRes = await requestWithCookies(
      "POST",
      basePath(emp.id),
      tccbCookies,
      contractPayload(),
    );
    expect(createRes.status).toBe(200);
    expect((await getEmployee(emp.id)).contractStatus).toBe("valid");

    const res = await requestWithCookies(
      "DELETE",
      `${basePath(emp.id)}/${createRes.body.data.id}`,
      tccbCookies,
    );
    expect(res.status).toBe(200);
    expect((await getEmployee(emp.id)).contractStatus).toBe("none");
  });
});

describe("UC 1.25 Thêm mới hợp đồng", () => {
  test("R6: effective date = today → contract and employee 'valid', audit written", async () => {
    const emp = await createEmployee();
    const res = await requestWithCookies("POST", basePath(emp.id), tccbCookies, contractPayload());
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("valid");
    expect((await getEmployee(emp.id)).contractStatus).toBe("valid");

    const audits = await db
      .select()
      .from(auditLogs)
      .where(and(eq(auditLogs.entityId, res.body.data.id), eq(auditLogs.action, "CREATE")));
    expect(audits.length).toBe(1);
  });

  test("R5: effective date > today → 'not_effective'", async () => {
    const emp = await createEmployee();
    const from = addDays(today, 1);
    const res = await requestWithCookies(
      "POST",
      basePath(emp.id),
      tccbCookies,
      contractPayload({ effectiveFrom: from, effectiveTo: endOf(from, 12) }),
    );
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("not_effective");
    expect((await getEmployee(emp.id)).contractStatus).toBe("not_effective");
  });

  test("R1: employee does not exist → 'Không thể tạo hợp đồng mới'", async () => {
    const res = await requestWithCookies(
      "POST",
      basePath("00000000-0000-0000-0000-000000000000"),
      tccbCookies,
      contractPayload(),
    );
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(CANNOT_CREATE);

    const check = await requestWithCookies(
      "GET",
      `/api/contracts/eligibility?employeeCode=CB9999999-${uniqueSuffix}`,
      tccbCookies,
    );
    expect(check.status).toBe(400);
    expect(check.body.error).toBe(CANNOT_CREATE);
  });

  test("R2: valid contract with 462 days left → 'Không thể tạo hợp đồng mới'", async () => {
    const emp = await createEmployee({ contractStatus: "valid" });
    await insertContract(emp.id, {
      effectiveFrom: addDays(today, -200),
      effectiveTo: addDays(today, 462),
    });
    const res = await requestWithCookies(
      "POST",
      basePath(emp.id),
      tccbCookies,
      contractPayload({
        effectiveFrom: addDays(today, 463),
        effectiveTo: endOf(addDays(today, 463), 12),
      }),
    );
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(CANNOT_CREATE);
  });

  test("valid contract boundary: 31 days left rejected, 30 days left accepted (grace 30)", async () => {
    const emp31 = await createEmployee({ contractStatus: "valid" });
    await insertContract(emp31.id, {
      effectiveFrom: addDays(today, -300),
      effectiveTo: addDays(today, 31),
    });
    const check31 = await requestWithCookies(
      "GET",
      `/api/contracts/eligibility?employeeCode=${emp31.staffCode}`,
      tccbCookies,
    );
    expect(check31.status).toBe(400);
    expect(check31.body.error).toBe(CANNOT_CREATE);

    const emp30 = await createEmployee({ contractStatus: "valid" });
    const old = await insertContract(emp30.id, {
      effectiveFrom: addDays(today, -300),
      effectiveTo: addDays(today, 30),
    });
    const check30 = await requestWithCookies(
      "GET",
      `/api/contracts/eligibility?employeeCode=${emp30.staffCode}&contractTypeId=${testContractTypeId}`,
      tccbCookies,
    );
    expect(check30.status).toBe(200);
    expect(check30.body.data.employeeId).toBe(emp30.id);
    expect(check30.body.data.contractType.maxSignings).toBe(2);
    expect(check30.body.data.contractType.signedCount).toBe(1);

    const from = addDays(today, 31);
    const res = await requestWithCookies(
      "POST",
      basePath(emp30.id),
      tccbCookies,
      contractPayload({ effectiveFrom: from, effectiveTo: endOf(from, 12) }),
    );
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("not_effective");
    // the old contract is unchanged
    expect((await getContract(old.id)).status).toBe("valid");
  });

  test("R3: type already signed 1 + maxRenewals times → 'Vui lòng chọn loại hợp đồng khác.'", async () => {
    const emp = await createEmployee({ contractStatus: "renewal_wait" });
    await insertContract(emp.id, {
      effectiveFrom: addDays(today, -800),
      effectiveTo: addDays(today, -401),
      status: "expired",
    });
    await insertContract(emp.id, {
      effectiveFrom: addDays(today, -400),
      effectiveTo: addDays(today, 10),
      status: "renewal_wait",
    });

    const check = await requestWithCookies(
      "GET",
      `/api/contracts/eligibility?employeeCode=${emp.staffCode}&contractTypeId=${testContractTypeId}`,
      tccbCookies,
    );
    expect(check.status).toBe(400);
    expect(check.body.error).toBe(CHOOSE_OTHER_TYPE);

    const from = addDays(today, 11);
    const res = await requestWithCookies(
      "POST",
      basePath(emp.id),
      tccbCookies,
      contractPayload({ effectiveFrom: from, effectiveTo: endOf(from, 12) }),
    );
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(CHOOSE_OTHER_TYPE);

    // another type is still allowed
    const other = await requestWithCookies(
      "POST",
      basePath(emp.id),
      tccbCookies,
      contractPayload({
        contractTypeId: flexibleContractTypeId,
        effectiveFrom: from,
        effectiveTo: endOf(from, 12),
      }),
    );
    expect(other.status).toBe(200);
  });

  test("R4 BVA months (12–36): 11 and 37 rejected, 12 / 13 / 35 / 36 accepted", async () => {
    const from = addDays(today, 2);
    for (const [months, ok] of [
      [11, false],
      [12, true],
      [13, true],
      [35, true],
      [36, true],
      [37, false],
    ] as const) {
      const emp = await createEmployee();
      const res = await requestWithCookies(
        "POST",
        basePath(emp.id),
        tccbCookies,
        contractPayload({ effectiveFrom: from, effectiveTo: endOf(from, months) }),
      );
      if (ok) {
        expect(res.status, `${months} months`).toBe(200);
      } else {
        expect(res.status, `${months} months`).toBe(400);
        expect(res.body.error).toBe(PERIOD_INVALID);
      }
    }
  });

  test("R4: effective date equal to previous expiry rejected, next day accepted", async () => {
    const emp = await createEmployee({ contractStatus: "renewal_wait" });
    const prevEnd = addDays(today, 15);
    await insertContract(emp.id, {
      contractTypeId: flexibleContractTypeId,
      effectiveFrom: addDays(today, -350),
      effectiveTo: prevEnd,
      status: "renewal_wait",
    });

    const same = await requestWithCookies(
      "POST",
      basePath(emp.id),
      tccbCookies,
      contractPayload({ effectiveFrom: prevEnd, effectiveTo: endOf(prevEnd, 24) }),
    );
    expect(same.status).toBe(400);
    expect(same.body.error).toBe(PERIOD_INVALID);

    const next = addDays(prevEnd, 1);
    const ok = await requestWithCookies(
      "POST",
      basePath(emp.id),
      tccbCookies,
      contractPayload({ effectiveFrom: next, effectiveTo: endOf(next, 24) }),
    );
    expect(ok.status).toBe(200);
  });

  test("R4: missing dates → field error with the E3 message", async () => {
    const emp = await createEmployee();
    const res = await requestWithCookies(
      "POST",
      basePath(emp.id),
      tccbCookies,
      contractPayload({ effectiveFrom: "", effectiveTo: undefined }),
    );
    expect(res.status).toBe(400);
    expect(res.body.fields.effectiveFrom).toBe(PERIOD_INVALID);
    expect(res.body.fields.effectiveTo).toBe(PERIOD_INVALID);
  });

  test("discontinued contract type cannot be chosen", async () => {
    const emp = await createEmployee();
    const res = await requestWithCookies(
      "POST",
      basePath(emp.id),
      tccbCookies,
      contractPayload({ contractTypeId: inactiveContractTypeId }),
    );
    expect(res.status).toBe(400);
    expect(res.body.fields.contractTypeId).toBe("Loại hợp đồng đã ngừng sử dụng");
  });

  test("employee with a not_effective contract cannot get another one", async () => {
    const emp = await createEmployee({ contractStatus: "not_effective" });
    await insertContract(emp.id, {
      effectiveFrom: addDays(today, 5),
      effectiveTo: endOf(addDays(today, 5), 12),
      status: "not_effective",
    });
    const check = await requestWithCookies(
      "GET",
      `/api/contracts/eligibility?employeeCode=${emp.staffCode}`,
      tccbCookies,
    );
    expect(check.status).toBe(400);
    expect(check.body.error).toBe(CANNOT_CREATE);
  });
});

describe("UC 1.27 Chỉnh sửa hợp đồng chưa có hiệu lực", () => {
  async function createNotEffective(from = addDays(today, 10)) {
    const emp = await createEmployee();
    const res = await requestWithCookies(
      "POST",
      basePath(emp.id),
      tccbCookies,
      contractPayload({ effectiveFrom: from, effectiveTo: endOf(from, 24) }),
    );
    expect(res.status).toBe(200);
    return { employeeId: emp.id, contract: res.body.data };
  }

  test("TC01: edit content and dates (effective = today+1, today+2) succeeds with audit", async () => {
    const { employeeId, contract } = await createNotEffective();
    const path = `${basePath(employeeId)}/${contract.id}`;

    const r1 = await requestWithCookies("PUT", path, tccbCookies, {
      contentHtml: "Bổ sung điều khoản làm việc tại cơ sở 2",
    });
    expect(r1.status).toBe(200);
    expect(r1.body.data.contentHtml).toBe("Bổ sung điều khoản làm việc tại cơ sở 2");
    expect(r1.body.data.status).toBe("not_effective");

    for (const offset of [1, 2]) {
      const from = addDays(today, offset);
      const res = await requestWithCookies("PUT", path, tccbCookies, {
        effectiveFrom: from,
        effectiveTo: endOf(from, 24),
      });
      expect(res.status, `today+${offset}`).toBe(200);
      expect(res.body.data.status).toBe("not_effective");
    }

    const audits = await db
      .select()
      .from(auditLogs)
      .where(and(eq(auditLogs.entityId, contract.id), eq(auditLogs.action, "UPDATE")));
    expect(audits.length).toBe(3);
  });

  test("TC02: empty contract number, effective = today, expiry < effective are rejected", async () => {
    const { employeeId, contract } = await createNotEffective();
    const path = `${basePath(employeeId)}/${contract.id}`;

    const empty = await requestWithCookies("PUT", path, tccbCookies, { contractNo: "" });
    expect(empty.status).toBe(400);
    expect(empty.body.fields.contractNo).toBeDefined();

    const todayRes = await requestWithCookies("PUT", path, tccbCookies, {
      effectiveFrom: today,
      effectiveTo: endOf(today, 24),
    });
    expect(todayRes.status).toBe(400);
    expect(todayRes.body.fields.effectiveFrom).toBe("Ngày hiệu lực phải sau ngày hiện tại");

    const reversed = await requestWithCookies("PUT", path, tccbCookies, {
      effectiveFrom: addDays(today, 370),
      effectiveTo: addDays(today, 5),
    });
    expect(reversed.status).toBe(400);

    const months = await requestWithCookies("PUT", path, tccbCookies, {
      effectiveTo: endOf(contract.effectiveFrom, 11),
    });
    expect(months.status).toBe(400);
    expect(months.body.error).toBe(PERIOD_INVALID);

    expect((await getContract(contract.id)).effectiveFrom).toBe(contract.effectiveFrom);
  });

  test("TC03: overlap with the employee's previous contract rejected, next day accepted", async () => {
    const emp = await createEmployee({ contractStatus: "valid" });
    const prevEnd = addDays(today, 5);
    await insertContract(emp.id, {
      contractTypeId: flexibleContractTypeId,
      effectiveFrom: addDays(today, -360),
      effectiveTo: prevEnd,
    });
    const from = addDays(prevEnd, 1);
    const created = await requestWithCookies(
      "POST",
      basePath(emp.id),
      tccbCookies,
      contractPayload({ effectiveFrom: from, effectiveTo: endOf(from, 24) }),
    );
    expect(created.status).toBe(200);
    const path = `${basePath(emp.id)}/${created.body.data.id}`;

    const overlap = await requestWithCookies("PUT", path, tccbCookies, {
      effectiveFrom: prevEnd,
      effectiveTo: endOf(prevEnd, 24),
    });
    expect(overlap.status).toBe(400);
    expect(overlap.body.error).toBe(PERIOD_INVALID);

    const ok = await requestWithCookies("PUT", path, tccbCookies, {
      effectiveFrom: from,
      effectiveTo: endOf(from, 24),
      contentHtml: "ok",
    });
    expect(ok.status).toBe(200);
  });

  test("TC04: contract whose effective date has arrived (job not run yet) cannot be edited", async () => {
    const emp = await createEmployee({ contractStatus: "not_effective" });
    const contract = await insertContract(emp.id, {
      effectiveFrom: today,
      effectiveTo: endOf(today, 24),
      status: "not_effective",
    });
    const res = await requestWithCookies("PUT", `${basePath(emp.id)}/${contract.id}`, tccbCookies, {
      contentHtml: "Sửa đổi mô tả công việc",
    });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(EDIT_ONLY_NOT_EFFECTIVE);
  });

  test("TC05: valid and expired contracts cannot be edited", async () => {
    const emp = await createEmployee();
    for (const status of ["valid", "expired", "renewal_wait"] as const) {
      const contract = await insertContract(emp.id, {
        effectiveFrom: addDays(today, -500),
        effectiveTo: addDays(today, -200),
        status,
      });
      const res = await requestWithCookies(
        "PUT",
        `${basePath(emp.id)}/${contract.id}`,
        tccbCookies,
        { contentHtml: "x" },
      );
      expect(res.status, status).toBe(400);
      expect(res.body.error).toBe(EDIT_ONLY_NOT_EFFECTIVE);
    }
  });

  test("switching to a discontinued type is rejected", async () => {
    const { employeeId, contract } = await createNotEffective();
    const res = await requestWithCookies(
      "PUT",
      `${basePath(employeeId)}/${contract.id}`,
      tccbCookies,
      { contractTypeId: inactiveContractTypeId },
    );
    expect(res.status).toBe(400);
  });
});

describe("UC 1.28 Chấm dứt hợp đồng trước hạn", () => {
  const terminatePath = (employeeId: string, contractId: string) =>
    `${basePath(employeeId)}/${contractId}/terminate`;

  test("TC02: missing date or reason → field error, contract unchanged", async () => {
    const emp = await createEmployee({ contractStatus: "valid" });
    const contract = await insertContract(emp.id, {
      effectiveFrom: addDays(today, -100),
      effectiveTo: addDays(today, 300),
    });
    const noDate = await requestWithCookies(
      "POST",
      terminatePath(emp.id, contract.id),
      tccbCookies,
      { reason: "Chấm dứt theo thỏa thuận" },
    );
    expect(noDate.status).toBe(400);
    expect(noDate.body.fields.terminatedOn).toBeDefined();

    const noReason = await requestWithCookies(
      "POST",
      terminatePath(emp.id, contract.id),
      tccbCookies,
      { terminatedOn: today, reason: "  " },
    );
    expect(noReason.status).toBe(400);
    expect(noReason.body.fields.reason).toBeDefined();
    expect((await getContract(contract.id)).status).toBe("valid");
  });

  test("TC01: the only valid contract → expired with date/reason, suggest UC 1.33", async () => {
    const emp = await createEmployee({ contractStatus: "valid" });
    const contract = await insertContract(emp.id, {
      effectiveFrom: addDays(today, -100),
      effectiveTo: addDays(today, 300),
    });
    const res = await requestWithCookies("POST", terminatePath(emp.id, contract.id), tccbCookies, {
      terminatedOn: today,
      reason: "Nhân sự xin nghỉ việc theo nguyện vọng",
    });
    expect(res.status).toBe(200);
    expect(res.body.data.noValidContractLeft).toBe(true);
    expect(res.body.data.contract.status).toBe("expired");

    const saved = await getContract(contract.id);
    expect(saved.terminatedOn).toBe(today);
    expect(saved.terminationReason).toBe("Nhân sự xin nghỉ việc theo nguyện vọng");
    expect((await getEmployee(emp.id)).contractStatus).toBe("expired");

    const audits = await db
      .select()
      .from(auditLogs)
      .where(and(eq(auditLogs.entityId, contract.id), eq(auditLogs.action, "TERMINATE")));
    expect(audits.length).toBe(1);
  });

  test("TC04: not_effective / renewal_wait / expired contracts cannot be terminated", async () => {
    const emp = await createEmployee();
    for (const status of ["not_effective", "renewal_wait", "expired"] as const) {
      const contract = await insertContract(emp.id, {
        effectiveFrom: addDays(today, -100),
        effectiveTo: addDays(today, 300),
        status,
      });
      const res = await requestWithCookies(
        "POST",
        terminatePath(emp.id, contract.id),
        tccbCookies,
        { terminatedOn: today, reason: "x" },
      );
      expect(res.status, status).toBe(400);
      expect(res.body.error).toBe("Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực");
      expect((await getContract(contract.id)).status).toBe(status);
    }
  });

  test("TC05: employee with two valid contracts → no UC 1.33 suggestion", async () => {
    const emp = await createEmployee({ contractStatus: "valid" });
    const first = await insertContract(emp.id, {
      effectiveFrom: addDays(today, -300),
      effectiveTo: addDays(today, 300),
    });
    const second = await insertContract(emp.id, {
      contractTypeId: flexibleContractTypeId,
      effectiveFrom: addDays(today, -10),
      effectiveTo: addDays(today, 700),
    });
    const res = await requestWithCookies("POST", terminatePath(emp.id, first.id), tccbCookies, {
      terminatedOn: today,
      reason: "Chấm dứt theo thỏa thuận",
    });
    expect(res.status).toBe(200);
    expect(res.body.data.noValidContractLeft).toBe(false);
    expect((await getContract(second.id)).status).toBe("valid");
    expect((await getEmployee(emp.id)).contractStatus).toBe("valid");
  });

  test("termination date outside the contract period is rejected", async () => {
    const emp = await createEmployee({ contractStatus: "valid" });
    const contract = await insertContract(emp.id, {
      effectiveFrom: addDays(today, -100),
      effectiveTo: addDays(today, 300),
    });
    const res = await requestWithCookies("POST", terminatePath(emp.id, contract.id), tccbCookies, {
      terminatedOn: addDays(today, 301),
      reason: "x",
    });
    expect(res.status).toBe(400);
  });
});

describe("Fix: UC 1.25 / 1.28 — new contract after early termination, terminatedOn boundary", () => {
  const terminatePath = (employeeId: string, contractId: string) =>
    `${basePath(employeeId)}/${contractId}/terminate`;

  test("Fix: employee whose contract was terminated early can sign a new contract", async () => {
    const emp = await createEmployee({ contractStatus: "valid" });
    const contract = await insertContract(emp.id, {
      effectiveFrom: addDays(today, -100),
      effectiveTo: addDays(today, 300),
    });
    const term = await requestWithCookies("POST", terminatePath(emp.id, contract.id), tccbCookies, {
      terminatedOn: today,
      reason: "Chấm dứt theo thỏa thuận",
    });
    expect(term.status).toBe(200);
    expect((await getEmployee(emp.id)).contractStatus).toBe("expired");

    const from = addDays(today, 1);
    const res = await requestWithCookies(
      "POST",
      basePath(emp.id),
      tccbCookies,
      contractPayload({
        contractTypeId: flexibleContractTypeId,
        effectiveFrom: from,
        effectiveTo: endOf(from, 12),
      }),
    );
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("not_effective");
  });

  test("Fix: terminated employee with expired contracts still cannot get a new contract", async () => {
    const emp = await createEmployee({ contractStatus: "expired", workStatus: "terminated" });
    const res = await requestWithCookies("POST", basePath(emp.id), tccbCookies, contractPayload());
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(CANNOT_CREATE);
  });

  test("Fix: terminatedOn equal to effectiveTo is rejected, the day before is accepted", async () => {
    const emp = await createEmployee({ contractStatus: "valid" });
    const contract = await insertContract(emp.id, {
      effectiveFrom: addDays(today, -100),
      effectiveTo: addDays(today, 300),
    });
    const onExpiry = await requestWithCookies(
      "POST",
      terminatePath(emp.id, contract.id),
      tccbCookies,
      { terminatedOn: addDays(today, 300), reason: "x" },
    );
    expect(onExpiry.status).toBe(400);
    expect(onExpiry.body.fields.terminatedOn).toBe(
      "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn",
    );
    expect((await getContract(contract.id)).status).toBe("valid");

    const dayBefore = await requestWithCookies(
      "POST",
      terminatePath(emp.id, contract.id),
      tccbCookies,
      { terminatedOn: addDays(today, 299), reason: "x" },
    );
    expect(dayBefore.status).toBe(200);
  });
});

describe("Contract Appendices CRUD", () => {
  const appendixBasePath = () => `${basePath(testEmployeeId)}/${createdContractId}/appendices`;

  test("TCCB can create appendix", async () => {
    const res = await requestWithCookies("POST", appendixBasePath(), tccbCookies, {
      effectiveOn: "2024-06-01",
      terms: "Appendix terms content",
      notes: "Some notes",
    });
    expect(res.status).toBe(200);
    expect(res.body.data.id).toBeTypeOf("string");
    expect(res.body.data.contractId).toBe(createdContractId);
    expect(res.body.data.createdByUserId).toBeTypeOf("string");
    createdAppendixId = res.body.data.id;
  });

  test("TCKT can list appendices with paginated response", async () => {
    const res = await requestWithCookies("GET", appendixBasePath(), tcktCookies);
    expect(res.status).toBe(200);
    expect(res.body.data.items).toBeInstanceOf(Array);
    expect(res.body.data.items.length).toBeGreaterThan(0);
  });

  test("TCKT can get appendix by id", async () => {
    const res = await requestWithCookies(
      "GET",
      `${appendixBasePath()}/${createdAppendixId}`,
      tcktCookies,
    );
    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe(createdAppendixId);
  });

  test("TCCB can update appendix", async () => {
    const res = await requestWithCookies(
      "PUT",
      `${appendixBasePath()}/${createdAppendixId}`,
      tccbCookies,
      { terms: "Updated appendix terms" },
    );
    expect(res.status).toBe(200);
    expect(res.body.data.terms).toBe("Updated appendix terms");
  });

  test("TCKT / EMPLOYEE cannot create appendix (403)", async () => {
    for (const cookies of [tcktCookies, employeeCookies]) {
      const res = await requestWithCookies("POST", appendixBasePath(), cookies, {
        effectiveOn: "2024-07-01",
        terms: "Unauthorized appendix",
      });
      expect(res.status).toBe(403);
    }
  });

  test("Cannot create appendix for contract belonging to different employee (404)", async () => {
    const path = `${basePath("00000000-0000-0000-0000-000000000000")}/${createdContractId}/appendices`;
    const res = await requestWithCookies("POST", path, tccbCookies, {
      effectiveOn: "2024-08-01",
      terms: "Wrong employee appendix",
    });
    expect(res.status).toBe(404);
  });

  test("TCCB can delete appendix", async () => {
    const createRes = await requestWithCookies("POST", appendixBasePath(), tccbCookies, {
      effectiveOn: "2024-09-01",
      terms: "Appendix to delete",
    });
    const deleteId = createRes.body.data.id;
    const res = await requestWithCookies(
      "DELETE",
      `${appendixBasePath()}/${deleteId}`,
      tccbCookies,
    );
    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe(deleteId);
  });
});
