import { eq, inArray } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { db } from "../../db";
import { auditLogs } from "../../db/schema/audit";
import { authRoles, authUsers, session as sessionTable } from "../../db/schema/auth";
import { campuses } from "../../db/schema/campuses";
import { contractTypes, employmentContracts } from "../../db/schema/contracts";
import { employeeAssignments, employeeTerminations, employees } from "../../db/schema/employees";
import { orgUnits } from "../../db/schema/organization";
import { extractCookies, sendRequest, signIn } from "../../test/helpers";
import { addDays } from "../contracts/contract-status";
import { AUTO_TERMINATION_REASON, runContractStatusJob } from "./contract-status.job";

// UC 1.34 test table uses D = 25/09/2026 and a "HĐ 12 tháng" type with grace t = 30
const D = "2026-09-25";
const TODAY = new Date(2026, 8, 25, 12, 0, 0);
const uniqueSuffix = Date.now();
const employeeIds: string[] = [];
let counter = 0;
let typeId: string;
let campusId: string;
let orgUnitId: string;
let authUserId: string;

async function createEmployee(values: Partial<typeof employees.$inferInsert> = {}) {
  counter++;
  const [row] = await db
    .insert(employees)
    .values({
      fullName: `Job Test Employee ${counter}`,
      dob: "1990-01-01",
      gender: "NAM",
      nationalId: `JB${uniqueSuffix}${counter}`.slice(0, 20),
      address: "Test",
      email: `job.test.${uniqueSuffix}.${counter}@example.com`,
      phone: "0901234567",
      workStatus: "working",
      currentOrgUnitId: orgUnitId,
      ...values,
    })
    .returning({ id: employees.id });
  const id = (row as { id: string }).id;
  employeeIds.push(id);
  return id;
}

async function insertContract(
  employeeId: string,
  values: { status: "not_effective" | "valid" | "renewal_wait" | "expired" } & {
    effectiveFrom: string;
    effectiveTo: string;
  },
) {
  const [row] = await db
    .insert(employmentContracts)
    .values({
      employeeId,
      contractTypeId: typeId,
      contractNo: `HD-JOB-${uniqueSuffix}-${Math.random().toString(36).slice(2, 10)}`,
      signedOn: "2025-01-01",
      orgUnitId,
      ...values,
    })
    .returning({ id: employmentContracts.id });
  return (row as { id: string }).id;
}

const contractStatus = async (id: string) =>
  (await db.select().from(employmentContracts).where(eq(employmentContracts.id, id)))[0]?.status;
const employee = async (id: string) =>
  (
    await db.select().from(employees).where(eq(employees.id, id))
  )[0] as typeof employees.$inferSelect;
const run = (ids: string[], today = TODAY) => runContractStatusJob(today, { employeeIds: ids });

beforeAll(async () => {
  const [campus] = await db
    .insert(campuses)
    .values({ campusCode: `JCAMP_${uniqueSuffix}`, campusName: `Job Campus ${uniqueSuffix}` })
    .returning({ id: campuses.id });
  campusId = (campus as { id: string }).id;
  const [ou] = await db
    .insert(orgUnits)
    .values({
      campusId,
      unitCode: `JOU_${uniqueSuffix}`,
      unitName: `Khoa CNTT ${uniqueSuffix}`,
      unitType: "PHONG",
    })
    .returning({ id: orgUnits.id });
  orgUnitId = (ou as { id: string }).id;
  const [type] = await db
    .insert(contractTypes)
    .values({
      contractTypeName: `HĐ 12 tháng ${uniqueSuffix}`,
      minMonths: 12,
      maxMonths: 12,
      maxRenewals: 1,
      renewalGraceDays: 30,
    })
    .returning({ id: contractTypes.id });
  typeId = (type as { id: string }).id;
});

afterAll(async () => {
  await db
    .delete(auditLogs)
    .where(inArray(auditLogs.entityId, authUserId ? [...employeeIds, authUserId] : employeeIds));
  if (authUserId) await db.delete(authUsers).where(eq(authUsers.id, authUserId));
  await db.delete(employmentContracts).where(inArray(employmentContracts.employeeId, employeeIds));
  await db.delete(employees).where(inArray(employees.id, employeeIds));
  await db.delete(contractTypes).where(eq(contractTypes.id, typeId));
  await db.delete(orgUnits).where(eq(orgUnits.id, orgUnitId));
  await db.delete(campuses).where(eq(campuses.id, campusId));
});

describe("UC 1.34 runContractStatusJob", () => {
  test("TC01: not_effective with h = -1 and 0 → valid, h = 1 stays", async () => {
    const cases: Array<[number, string]> = [
      [-1, "valid"],
      [0, "valid"],
      [1, "not_effective"],
    ];
    const ids: Array<{ emp: string; contract: string; expected: string }> = [];
    for (const [h, expected] of cases) {
      const emp = await createEmployee({ contractStatus: "not_effective" });
      const from = addDays(D, h);
      const contract = await insertContract(emp, {
        status: "not_effective",
        effectiveFrom: from,
        effectiveTo: addDays(from, 364),
      });
      ids.push({ emp, contract, expected });
    }
    const result = await run(ids.map((i) => i.emp));
    expect(result.activated).toBe(2);
    for (const { emp, contract, expected } of ids) {
      expect(await contractStatus(contract)).toBe(expected);
      expect((await employee(emp)).contractStatus).toBe(expected);
    }
  });

  test("TC02: valid with r = 29 and 30 → renewal_wait (work status unchanged), r = 31 stays", async () => {
    const ids: Array<{ emp: string; contract: string; expected: string }> = [];
    for (const [r, expected] of [
      [29, "renewal_wait"],
      [30, "renewal_wait"],
      [31, "valid"],
    ] as const) {
      const emp = await createEmployee({ contractStatus: "valid" });
      const to = addDays(D, r);
      const contract = await insertContract(emp, {
        status: "valid",
        effectiveFrom: addDays(to, -364),
        effectiveTo: to,
      });
      ids.push({ emp, contract, expected });
    }
    const result = await run(ids.map((i) => i.emp));
    expect(result.renewalWait).toBe(2);
    for (const { emp, contract, expected } of ids) {
      expect(await contractStatus(contract)).toBe(expected);
      const e = await employee(emp);
      expect(e.contractStatus).toBe(expected);
      expect(e.workStatus).toBe("working");
      expect(e.currentOrgUnitId).toBe(orgUnitId);
    }
  });

  test("TC03: renewal_wait 1 day overdue, no new contract → expired, terminated, removed, locked", async () => {
    const emp = await createEmployee({
      contractStatus: "renewal_wait",
      currentPositionTitle: "Giảng viên",
    });
    await db
      .insert(employeeAssignments)
      .values({ employeeId: emp, orgUnitId, positionTitle: "Phó khoa", startedOn: "2025-01-01" });
    const [role] = await db.select({ id: authRoles.id }).from(authRoles).limit(1);
    const [user] = await db
      .insert(authUsers)
      .values({
        username: `job_${uniqueSuffix}`,
        name: "Job Test User",
        employeeId: emp,
        roleId: (role as { id: string }).id,
      })
      .returning({ id: authUsers.id });
    authUserId = (user as { id: string }).id;
    await db.insert(sessionTable).values({
      id: `job-session-${uniqueSuffix}`,
      token: `job-token-${uniqueSuffix}`,
      userId: authUserId,
      expiresAt: new Date(Date.now() + 86_400_000),
    });

    const contract = await insertContract(emp, {
      status: "renewal_wait",
      effectiveFrom: addDays(D, -365),
      effectiveTo: addDays(D, -1),
    });

    const result = await run([emp]);
    expect(result).toMatchObject({ expired: 1, terminatedEmployees: 1 });

    expect(await contractStatus(contract)).toBe("expired");
    const e = await employee(emp);
    expect(e.workStatus).toBe("terminated");
    expect(e.contractStatus).toBe("expired");
    expect(e.currentOrgUnitId).toBeNull();
    expect(e.currentPositionTitle).toBeNull();
    expect(e.terminatedOn).toBe(D);

    const terminations = await db
      .select()
      .from(employeeTerminations)
      .where(eq(employeeTerminations.employeeId, emp));
    expect(terminations).toHaveLength(1);
    expect(terminations[0]?.isAuto).toBe(true);
    expect(terminations[0]?.reason).toBe(AUTO_TERMINATION_REASON);

    const assignments = await db
      .select()
      .from(employeeAssignments)
      .where(eq(employeeAssignments.employeeId, emp));
    expect(assignments[0]?.endedOn).toBe(D);

    const [account] = await db.select().from(authUsers).where(eq(authUsers.id, authUserId));
    expect(account?.status).toBe("locked");
    const sessions = await db
      .select()
      .from(sessionTable)
      .where(eq(sessionTable.userId, authUserId));
    expect(sessions).toHaveLength(0);

    const audits = await db
      .select()
      .from(auditLogs)
      .where(inArray(auditLogs.entityId, [emp, authUserId]));
    expect(audits.map((a) => a.action).sort()).toEqual(["AUTO_LOCK", "AUTO_TERMINATE"]);
  });

  test("TC04 run 1: expiry = today is not overdue", async () => {
    const emp = await createEmployee({ contractStatus: "renewal_wait" });
    const contract = await insertContract(emp, {
      status: "renewal_wait",
      effectiveFrom: addDays(D, -364),
      effectiveTo: D,
    });
    const result = await run([emp]);
    expect(result).toEqual({ activated: 0, renewalWait: 0, expired: 0, terminatedEmployees: 0 });
    expect(await contractStatus(contract)).toBe("renewal_wait");
    expect((await employee(emp)).workStatus).toBe("working");
  });

  test("TC04 run 2: overdue but a newer not_effective contract exists → employee kept", async () => {
    const emp = await createEmployee({ contractStatus: "not_effective" });
    await insertContract(emp, {
      status: "renewal_wait",
      effectiveFrom: addDays(D, -365),
      effectiveTo: addDays(D, -1),
    });
    const renewal = await insertContract(emp, {
      status: "not_effective",
      effectiveFrom: addDays(D, 6),
      effectiveTo: addDays(D, 370),
    });
    const result = await run([emp]);
    expect(result.terminatedEmployees).toBe(0);
    expect(await contractStatus(renewal)).toBe("not_effective");
    const e = await employee(emp);
    expect(e.workStatus).toBe("working");
    expect(e.currentOrgUnitId).toBe(orgUnitId);
    expect(e.contractStatus).toBe("not_effective");
    const terminations = await db
      .select()
      .from(employeeTerminations)
      .where(eq(employeeTerminations.employeeId, emp));
    expect(terminations).toHaveLength(0);
  });

  test("TC05 + idempotency: already terminated / expired data is untouched", async () => {
    const emp = await createEmployee({
      contractStatus: "expired",
      workStatus: "terminated",
      currentOrgUnitId: null,
      terminatedOn: "2026-08-20",
    });
    const contract = await insertContract(emp, {
      status: "expired",
      effectiveFrom: "2025-08-16",
      effectiveTo: "2026-08-15",
    });
    const before = await employee(emp);
    const result = await run([emp]);
    expect(result).toEqual({ activated: 0, renewalWait: 0, expired: 0, terminatedEmployees: 0 });
    expect(await contractStatus(contract)).toBe("expired");
    const after = await employee(emp);
    expect(after.terminatedOn).toBe("2026-08-20");
    expect(after.updatedAt.getTime()).toBe(before.updatedAt.getTime());

    // Re-running over every employee of this file changes nothing anymore
    const again = await run(employeeIds);
    expect(again).toEqual({ activated: 0, renewalWait: 0, expired: 0, terminatedEmployees: 0 });
  });
});

describe("POST /api/jobs/contract-status/run", () => {
  test("EMPLOYEE / TCKT are forbidden, unauthenticated is 401", async () => {
    expect((await sendRequest("POST", "/api/jobs/contract-status/run")).status).toBe(401);
    for (const [u, p] of [
      ["employee_user", "employee1234"],
      ["tckt_user", "tckt1234"],
    ]) {
      const cookies = extractCookies(await signIn(u as string, p as string));
      const res = await sendRequest("POST", "/api/jobs/contract-status/run", { cookies });
      expect(res.status).toBe(403);
    }
  });
});
