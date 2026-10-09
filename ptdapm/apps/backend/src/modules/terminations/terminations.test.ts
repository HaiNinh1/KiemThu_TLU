import { eq, inArray } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { db } from "../../db";
import {
  contractTypes,
  employeeAssignments,
  employeeTerminations,
  employees,
  employmentContracts,
  orgUnits,
} from "../../db/schema";
import { auditLogs } from "../../db/schema/audit";
import { authRoles, authUsers, session as sessionTable } from "../../db/schema/auth";
import { loginCookies, sendRequest } from "../../test/helpers";

// UC 1.33 — Đánh dấu thôi việc nhân sự.

const suffix = `${Date.now()}`.slice(-8);
let seq = 0;
const createdEmployeeIds: string[] = [];
const createdUserIds: string[] = [];
let tccbCookies: string;
let orgUnitId: string;
let contractTypeId: string;
let employeeRoleId: string;

async function createEmployee(overrides: Partial<typeof employees.$inferInsert> = {}) {
  seq += 1;
  const [row] = await db
    .insert(employees)
    .values({
      staffCode: `TT${suffix}${seq}`,
      fullName: `Termination Test ${seq}`,
      dob: "1990-01-01",
      gender: "NAM",
      nationalId: `8${suffix}${String(seq).padStart(3, "0")}`,
      address: "175 Tây Sơn",
      email: `term.${suffix}.${seq}@example.com`,
      phone: "0901234567",
      workStatus: "working",
      currentOrgUnitId: orgUnitId,
      ...overrides,
    })
    .returning();
  createdEmployeeIds.push(row!.id);
  return row!;
}

async function addContract(employeeId: string, status: "valid" | "expired") {
  seq += 1;
  await db.insert(employmentContracts).values({
    employeeId,
    contractTypeId,
    contractNo: `HD-TT-${suffix}-${seq}`,
    signedOn: "2025-01-01",
    effectiveFrom: "2025-01-01",
    effectiveTo: "2027-12-31",
    orgUnitId,
    status,
  });
}

async function addLinkedAccount(employeeId: string) {
  seq += 1;
  const [user] = await db
    .insert(authUsers)
    .values({
      username: `term_${suffix}_${seq}`,
      name: "Linked account",
      employeeId,
      roleId: employeeRoleId,
    })
    .returning();
  createdUserIds.push(user!.id);
  await db.insert(sessionTable).values({
    id: `term-session-${suffix}-${seq}`,
    token: `term-token-${suffix}-${seq}`,
    userId: user!.id,
    expiresAt: new Date(Date.now() + 3_600_000),
  });
  return user!;
}

function terminate(employeeId: string, body: unknown, cookies = tccbCookies) {
  return sendRequest("POST", `/api/employees/${employeeId}/terminate`, { cookies, body });
}

async function reload(employeeId: string) {
  const [emp] = await db.select().from(employees).where(eq(employees.id, employeeId));
  return emp!;
}

beforeAll(async () => {
  tccbCookies = await loginCookies("tccb_user", "tccb1234");
  const [unit] = await db.select({ id: orgUnits.id }).from(orgUnits).limit(1);
  const [type] = await db.select({ id: contractTypes.id }).from(contractTypes).limit(1);
  const [role] = await db
    .select({ id: authRoles.id })
    .from(authRoles)
    .where(eq(authRoles.roleCode, "EMPLOYEE"));
  orgUnitId = unit!.id;
  contractTypeId = type!.id;
  employeeRoleId = role!.id;
});

afterAll(async () => {
  if (createdUserIds.length > 0) {
    await db.delete(authUsers).where(inArray(authUsers.id, createdUserIds));
  }
  if (createdEmployeeIds.length > 0) {
    await db.delete(auditLogs).where(inArray(auditLogs.entityId, createdEmployeeIds));
    await db.delete(employees).where(inArray(employees.id, createdEmployeeIds));
  }
});

describe("UC 1.33 — POST /api/employees/:id/terminate", () => {
  test("TC_UC1.33_01: expired contract, no position → terminated, removed from unit, account locked", async () => {
    const emp = await createEmployee({ contractStatus: "expired" });
    await addContract(emp.id, "expired");
    await db.insert(employeeAssignments).values({
      employeeId: emp.id,
      orgUnitId,
      positionTitle: null,
      startedOn: "2024-01-01",
    });
    const user = await addLinkedAccount(emp.id);

    const res = await terminate(emp.id, {
      terminatedOn: "2026-09-30",
      reason: "Chuyển công tác theo nguyện vọng",
    });
    expect(res.status).toBe(200);
    expect(res.body.data.reason).toBe("Chuyển công tác theo nguyện vọng");

    const after = await reload(emp.id);
    expect(after.workStatus).toBe("terminated");
    expect(after.currentOrgUnitId).toBeNull();
    expect(after.terminatedOn).toBe("2026-09-30");

    const [assignment] = await db
      .select()
      .from(employeeAssignments)
      .where(eq(employeeAssignments.employeeId, emp.id));
    expect(assignment!.endedOn).toBe("2026-09-30");

    const [account] = await db.select().from(authUsers).where(eq(authUsers.id, user.id));
    expect(account!.status).toBe("locked");
    const sessions = await db.select().from(sessionTable).where(eq(sessionTable.userId, user.id));
    expect(sessions).toHaveLength(0);

    const audit = await db.select().from(auditLogs).where(eq(auditLogs.entityId, emp.id));
    expect(audit.some((a) => a.action === "TERMINATE")).toBe(true);
  });

  test("TC_UC1.33_02: valid contract requires a liquidation reason, then expires the contract", async () => {
    const emp = await createEmployee({ contractStatus: "valid" });
    await addContract(emp.id, "valid");
    const user = await addLinkedAccount(emp.id);

    const first = await terminate(emp.id, {
      terminatedOn: "2026-09-30",
      reason: "Định cư nước ngoài",
    });
    expect(first.status).toBe(400);
    expect(first.body.error).toBe(
      "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn.",
    );
    expect(first.body.fields.contractLiquidationReason).toBeTruthy();
    expect((await reload(emp.id)).workStatus).toBe("working");

    const second = await terminate(emp.id, {
      terminatedOn: "2026-09-30",
      reason: "Định cư nước ngoài",
      contractLiquidationReason: "Thỏa thuận chấm dứt HĐ trước hạn",
    });
    expect(second.status).toBe(200);
    expect(second.body.data.contractLiquidationReason).toBe("Thỏa thuận chấm dứt HĐ trước hạn");

    const after = await reload(emp.id);
    expect(after.workStatus).toBe("terminated");
    expect(after.contractStatus).toBe("expired");
    const contracts = await db
      .select({ status: employmentContracts.status })
      .from(employmentContracts)
      .where(eq(employmentContracts.employeeId, emp.id));
    expect(contracts.every((c) => c.status === "expired")).toBe(true);
    const [account] = await db.select().from(authUsers).where(eq(authUsers.id, user.id));
    expect(account!.status).toBe("locked");
  });

  test("TC_UC1.33_03: renewal_wait contract → no liquidation reason needed, contract expired", async () => {
    const emp = await createEmployee({ contractStatus: "renewal_wait" });
    await addContract(emp.id, "valid");

    const res = await terminate(emp.id, {
      terminatedOn: "2026-09-30",
      reason: "Không có nhu cầu ký tiếp",
    });
    expect(res.status).toBe(200);
    const after = await reload(emp.id);
    expect(after.workStatus).toBe("terminated");
    expect(after.contractStatus).toBe("expired");
    expect(after.currentOrgUnitId).toBeNull();
  });

  test("Fix: employee who never had a contract keeps contractStatus 'none'", async () => {
    const emp = await createEmployee({ contractStatus: "none" });
    const res = await terminate(emp.id, { terminatedOn: "2026-09-30", reason: "Nghỉ việc" });
    expect(res.status).toBe(200);
    const after = await reload(emp.id);
    expect(after.workStatus).toBe("terminated");
    expect(after.contractStatus).toBe("none");
  });

  test("TC_UC1.33_04 (1): already terminated → E1 message", async () => {
    const emp = await createEmployee({ workStatus: "terminated", currentOrgUnitId: null });
    const res = await terminate(emp.id, { terminatedOn: "2026-09-30", reason: "Nghỉ việc" });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Nhân sự này đã được đánh dấu thôi việc trước đó.");
  });

  test("TC_UC1.33_04 (2): holds a management position → E2, nothing changes", async () => {
    const emp = await createEmployee({ currentPositionTitle: "Trưởng khoa" });
    await db.insert(employeeAssignments).values({
      employeeId: emp.id,
      orgUnitId,
      positionTitle: "Trưởng khoa",
      startedOn: "2024-01-01",
    });
    const user = await addLinkedAccount(emp.id);

    const res = await terminate(emp.id, { terminatedOn: "2026-09-30", reason: "Nghỉ hưu" });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(
      "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc.",
    );
    expect((await reload(emp.id)).workStatus).toBe("working");
    const [account] = await db.select().from(authUsers).where(eq(authUsers.id, user.id));
    expect(account!.status).toBe("active");
  });

  test("TC_UC1.33_05: impossible date / empty reason → field errors, status unchanged", async () => {
    const emp = await createEmployee();

    const badDate = await terminate(emp.id, { terminatedOn: "2026-09-31", reason: "Nghỉ việc" });
    expect(badDate.status).toBe(400);
    expect(badDate.body.fields.terminatedOn).toBeTruthy();

    const noReason = await terminate(emp.id, { terminatedOn: "2026-09-30", reason: "  " });
    expect(noReason.status).toBe(400);
    expect(noReason.body.fields.reason).toBeTruthy();

    const after = await reload(emp.id);
    expect(after.workStatus).toBe("working");
    expect(after.currentOrgUnitId).toBe(orgUnitId);
  });

  test("only TCCB can terminate (TCKT/ADMIN 403)", async () => {
    const emp = await createEmployee();
    const tckt = await terminate(
      emp.id,
      { terminatedOn: "2026-09-30", reason: "x" },
      await loginCookies("tckt_user", "tckt1234"),
    );
    expect(tckt.status).toBe(403);
    const admin = await terminate(
      emp.id,
      { terminatedOn: "2026-09-30", reason: "x" },
      await loginCookies("admin", "admin123"),
    );
    expect(admin.status).toBe(403);
  });

  test("unknown employee → 404", async () => {
    const res = await terminate("00000000-0000-4000-8000-000000000000", {
      terminatedOn: "2026-09-30",
      reason: "x",
    });
    expect(res.status).toBe(404);
  });
});

describe("GET /api/employees/:id/termination", () => {
  test("returns the latest termination record", async () => {
    const emp = await createEmployee({ workStatus: "terminated" });
    await db.insert(employeeTerminations).values({
      employeeId: emp.id,
      terminatedOn: "2020-01-01",
      reason: "old",
      createdAt: new Date("2020-01-01T00:00:00Z"),
    });
    await db.insert(employeeTerminations).values({
      employeeId: emp.id,
      terminatedOn: "2026-09-30",
      reason: "latest",
    });

    const res = await sendRequest("GET", `/api/employees/${emp.id}/termination`, {
      cookies: tccbCookies,
    });
    expect(res.status).toBe(200);
    expect(res.body.data.reason).toBe("latest");
  });
});
