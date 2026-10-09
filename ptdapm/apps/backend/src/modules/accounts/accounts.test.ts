import { and, eq, inArray } from "drizzle-orm";
import request from "supertest";
import { afterAll, beforeAll, beforeEach, describe, expect, test, vi } from "vitest";
import { db } from "../../db";
import { auditLogs } from "../../db/schema/audit";
import { account, authUsers, session } from "../../db/schema/auth";
import { employees } from "../../db/schema/employees";
import { app, extractCookies, loginCookies, sendRequest, signIn } from "../../test/helpers";

// SMTP is not configured in tests: the mock lets each test choose whether sending succeeds.
const emailMock = vi.hoisted(() => ({ fail: false }));
vi.mock("../../common/utils/email", () => ({
  sendNewAccountEmail: vi.fn(async () => {
    if (emailMock.fail) throw new Error("SMTP unavailable");
  }),
}));

beforeEach(() => {
  emailMock.fail = false;
});

let adminCookies: string;

async function adminRequest(method: string, path: string, body?: unknown) {
  return sendRequest(method, path, { cookies: adminCookies, body });
}

const suffix = Date.now().toString().slice(-8);
const testEmployeeIds: string[] = [];
const createdAccountIds: string[] = [];
let testEmployeeId: string;
let testEmployee2Id: string;
let testEmployee3Id: string;

async function insertEmployee(n: number) {
  const [row] = await db
    .insert(employees)
    .values({
      staffCode: `AC${suffix}${n}`,
      fullName: `Account Test ${n}`,
      dob: "1990-01-01",
      gender: "NAM",
      nationalId: `AC${suffix}${n}`,
      address: "123 Test St",
      email: `emp${n}.${suffix}@example.com`,
      phone: "0901234567",
    })
    .returning({ id: employees.id, staffCode: employees.staffCode });
  const emp = row as { id: string; staffCode: string };
  testEmployeeIds.push(emp.id);
  return emp;
}

async function auditCount(entityId: string, action: string) {
  const rows = await db
    .select({ id: auditLogs.id })
    .from(auditLogs)
    .where(and(eq(auditLogs.entityId, entityId), eq(auditLogs.action, action)));
  return rows.length;
}

beforeAll(async () => {
  adminCookies = await loginCookies("admin", "admin123");
  testEmployeeId = (await insertEmployee(1)).id;
  testEmployee2Id = (await insertEmployee(2)).id;
  testEmployee3Id = (await insertEmployee(3)).id;
});

afterAll(async () => {
  if (createdAccountIds.length > 0) {
    await db.delete(auditLogs).where(inArray(auditLogs.entityId, createdAccountIds));
    await db.delete(session).where(inArray(session.userId, createdAccountIds));
    await db.delete(account).where(inArray(account.userId, createdAccountIds));
    await db.delete(authUsers).where(inArray(authUsers.id, createdAccountIds));
  }
  if (testEmployeeIds.length > 0) {
    await db.delete(employees).where(inArray(employees.id, testEmployeeIds));
  }
});

describe("RBAC — ADMIN only", () => {
  test("unauthenticated request → 401", async () => {
    const res = await request(app).get("/api/accounts");
    expect(res.status).toBe(401);
  });

  test("EMPLOYEE role → 403", async () => {
    const signInRes = await signIn("employee_user", "employee1234");
    const cookies = extractCookies(signInRes);
    const res = await request(app).get("/api/accounts").set("Cookie", cookies);
    expect(res.status).toBe(403);
  });

  test("TCCB role → 403", async () => {
    const signInRes = await signIn("tccb_user", "tccb1234");
    const cookies = extractCookies(signInRes);
    const res = await request(app).get("/api/accounts").set("Cookie", cookies);
    expect(res.status).toBe(403);
  });

  test("TCKT role → 403", async () => {
    const signInRes = await signIn("tckt_user", "tckt1234");
    const cookies = extractCookies(signInRes);
    const res = await request(app).get("/api/accounts").set("Cookie", cookies);
    expect(res.status).toBe(403);
  });

  test("non-ADMIN POST → 403", async () => {
    const signInRes = await signIn("tccb_user", "tccb1234");
    const cookies = extractCookies(signInRes);
    const res = await request(app).post("/api/accounts").set("Cookie", cookies).send({
      email: "x@x.com",
      employeeId: testEmployeeId,
      roleCode: "EMPLOYEE",
    });
    expect(res.status).toBe(403);
  });
});

describe("GET /api/accounts — List", () => {
  test("returns paginated list with correct shape", async () => {
    const res = await adminRequest("GET", "/api/accounts");
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data).toBeDefined();
    expect(body.data.items).toBeInstanceOf(Array);
    expect(typeof body.data.total).toBe("number");
    expect(typeof body.data.page).toBe("number");
    expect(typeof body.data.pageSize).toBe("number");
  });

  test("pagination works (pageSize=1)", async () => {
    const res = await adminRequest("GET", "/api/accounts?pageSize=1&page=1");
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.items.length).toBeLessThanOrEqual(1);
    expect(body.data.pageSize).toBe(1);
    expect(body.data.page).toBe(1);
  });

  test("search by keyword filters results", async () => {
    const res = await adminRequest("GET", "/api/accounts?search=admin");
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.items.length).toBeGreaterThan(0);
    const hasAdmin = body.data.items.some(
      (item: { username: string }) => item.username === "admin",
    );
    expect(hasAdmin).toBe(true);
  });

  test("filter by role works", async () => {
    const res = await adminRequest("GET", "/api/accounts?role=ADMIN");
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.items.length).toBeGreaterThan(0);
    for (const item of body.data.items) {
      expect(item.roleCode).toBe("ADMIN");
    }
  });

  test("filter by status works", async () => {
    const res = await adminRequest("GET", "/api/accounts?status=active");
    expect(res.status).toBe(200);
    const body = res.body;
    for (const item of body.data.items) {
      expect(item.status).toBe("active");
    }
  });
});

describe("GET /api/accounts/:id — Get by ID", () => {
  test("valid ID returns account detail", async () => {
    const rows = await db
      .select({ id: authUsers.id })
      .from(authUsers)
      .where(eq(authUsers.username, "admin"));
    const adminUser = rows[0] ?? { id: "" };

    const res = await adminRequest("GET", `/api/accounts/${adminUser.id}`);
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data).toBeDefined();
    expect(body.data.id).toBe(adminUser.id);
    expect(body.data.username).toBe("admin");
    expect(body.data.roleCode).toBe("ADMIN");
  });

  test("non-existent UUID → 404", async () => {
    const res = await adminRequest("GET", "/api/accounts/00000000-0000-0000-0000-000000000000");
    expect(res.status).toBe(404);
  });

  test("invalid format (non-UUID) → 400", async () => {
    const res = await adminRequest("GET", "/api/accounts/not-a-uuid");
    expect(res.status).toBe(400);
  });
});

describe("UC 1.5 — Thêm mới tài khoản (POST /api/accounts)", () => {
  test("TC_UC1.5_01: valid data creates account, username = staff code, email sent, audit", async () => {
    const [emp] = await db
      .select({ staffCode: employees.staffCode })
      .from(employees)
      .where(eq(employees.id, testEmployeeId));

    const res = await adminRequest("POST", "/api/accounts", {
      email: `test.create.${suffix}@example.com`,
      employeeId: testEmployeeId,
      roleCode: "EMPLOYEE",
    });
    expect(res.status).toBe(200);
    const data = res.body.data;
    createdAccountIds.push(data.account.id);

    expect(data.account.employeeId).toBe(testEmployeeId);
    expect(data.account.roleCode).toBe("EMPLOYEE");
    expect(data.account.username).toBe(emp?.staffCode.toLowerCase());
    expect(data.account.staffCode).toBe(emp?.staffCode);
    expect(data.generatedPassword).toBeTypeOf("string");
    expect(data.generatedPassword.length).toBeGreaterThanOrEqual(12);
    expect(data.emailSent).toBe(true);
    expect(data.message).toBe("Tạo tài khoản thành công. Mật khẩu tạm thời đã được gửi đến email.");
    expect(await auditCount(data.account.id, "CREATE")).toBe(1);

    // The new user logs in with the staff code and the temporary password.
    const login = await signIn(emp?.staffCode ?? "", data.generatedPassword);
    expect(login.status).toBe(200);
  });

  test("TC_UC1.5_02: each required field left empty → field message", async () => {
    const valid = {
      email: `missing.${suffix}@example.com`,
      employeeId: testEmployee2Id,
      roleCode: "EMPLOYEE",
    };
    const cases: [Record<string, unknown>, string, string][] = [
      [{ ...valid, email: "" }, "email", "Vui lòng nhập Email"],
      [{ ...valid, employeeId: "" }, "employeeId", "Vui lòng chọn hồ sơ nhân sự"],
      [{ ...valid, roleCode: undefined }, "roleCode", "Vui lòng chọn vai trò"],
    ];
    for (const [body, field, message] of cases) {
      const res = await adminRequest("POST", "/api/accounts", body);
      expect(res.status).toBe(400);
      expect(res.body.type).toBe("field");
      expect(res.body.fields[field]).toBe(message);
    }
  });

  test("TC_UC1.5_03: bad email format / duplicate email", async () => {
    for (const email of ["long.dvtlu.edu.vn", "long.dv@"]) {
      const res = await adminRequest("POST", "/api/accounts", {
        email,
        employeeId: testEmployee2Id,
        roleCode: "EMPLOYEE",
      });
      expect(res.status).toBe(400);
      expect(res.body.fields.email).toBe("Email không đúng định dạng");
    }

    const [admin] = await db
      .select({ email: authUsers.email })
      .from(authUsers)
      .where(eq(authUsers.username, "admin"));
    const res = await adminRequest("POST", "/api/accounts", {
      email: admin?.email,
      employeeId: testEmployee2Id,
      roleCode: "EMPLOYEE",
    });
    expect(res.status).toBe(400);
    expect(res.body.type).toBe("field");
    expect(res.body.fields.email).toBe("Email đã tồn tại");
  });

  test("TC_UC1.5_04: employee does not exist / already linked", async () => {
    const missing = await adminRequest("POST", "/api/accounts", {
      email: `nonexistent.${suffix}@example.com`,
      employeeId: "00000000-0000-0000-0000-000000000000",
      roleCode: "EMPLOYEE",
    });
    expect(missing.status).toBe(400);
    expect(missing.body.fields.employeeId).toBe("Hồ sơ nhân sự không tồn tại");

    const linked = await adminRequest("POST", "/api/accounts", {
      email: `another.${suffix}@example.com`,
      employeeId: testEmployeeId,
      roleCode: "EMPLOYEE",
    });
    expect(linked.status).toBe(400);
    expect(linked.body.fields.employeeId).toBe("Hồ sơ nhân sự đã được liên kết với tài khoản khác");
  });

  test("invalid roleCode → field message", async () => {
    const res = await adminRequest("POST", "/api/accounts", {
      email: `invalid.role.${suffix}@example.com`,
      employeeId: testEmployee2Id,
      roleCode: "INVALID_ROLE",
    });
    expect(res.status).toBe(400);
    expect(res.body.fields.roleCode).toBe("Vai trò không hợp lệ");
  });

  test("TC_UC1.5_05: email sending fails → account still created, E3 message", async () => {
    emailMock.fail = true;
    const res = await adminRequest("POST", "/api/accounts", {
      email: `mailfail.${suffix}@example.com`,
      employeeId: testEmployee2Id,
      roleCode: "TCCB",
    });
    expect(res.status).toBe(200);
    createdAccountIds.push(res.body.data.account.id);
    expect(res.body.data.emailSent).toBe(false);
    expect(res.body.data.message).toBe(
      "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau.",
    );

    const [row] = await db
      .select({ employeeId: authUsers.employeeId })
      .from(authUsers)
      .where(eq(authUsers.id, res.body.data.account.id));
    expect(row?.employeeId).toBe(testEmployee2Id);
  });
});

describe("Fix: UC 1.5 — email is compared case-insensitively", () => {
  test("Fix: duplicate email with different case → field error, no account created", async () => {
    const [admin] = await db
      .select({ email: authUsers.email })
      .from(authUsers)
      .where(eq(authUsers.username, "admin"));
    const emp = await insertEmployee(4);
    const res = await adminRequest("POST", "/api/accounts", {
      email: (admin?.email ?? "").toUpperCase(),
      employeeId: emp.id,
      roleCode: "EMPLOYEE",
    });
    expect(res.status).toBe(400);
    expect(res.body.fields.email).toBe("Email đã tồn tại");
    const linked = await db
      .select({ id: authUsers.id })
      .from(authUsers)
      .where(eq(authUsers.employeeId, emp.id));
    expect(linked).toHaveLength(0);
  });

  test("Fix: mixed-case new email → account created with lowercased email", async () => {
    const emp = await insertEmployee(5);
    const res = await adminRequest("POST", "/api/accounts", {
      email: `Mixed.Case.${suffix}@Example.COM`,
      employeeId: emp.id,
      roleCode: "EMPLOYEE",
    });
    expect(res.status).toBe(200);
    createdAccountIds.push(res.body.data.account.id);
    expect(res.body.data.account.email).toBe(`mixed.case.${suffix}@example.com`);
    expect(res.body.data.account.employeeId).toBe(emp.id);
  });
});

describe("PUT /api/accounts/:id — Update", () => {
  test("update email succeeds", async () => {
    const accountId = createdAccountIds[0];
    expect(accountId).toBeTypeOf("string");

    const newEmail = `updated.${Date.now()}@example.com`;
    const res = await adminRequest("PUT", `/api/accounts/${accountId}`, {
      email: newEmail,
    });
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.email).toBe(newEmail);
  });

  test("update role succeeds", async () => {
    const accountId = createdAccountIds[0];
    const res = await adminRequest("PUT", `/api/accounts/${accountId}`, {
      roleCode: "TCCB",
    });
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.roleCode).toBe("TCCB");
  });

  test("duplicate email → field error", async () => {
    const accountId = createdAccountIds[0];
    const rows = await db
      .select({ email: authUsers.email })
      .from(authUsers)
      .where(eq(authUsers.username, "admin"));
    const adminEmail = (rows[0] ?? { email: "" }).email;

    const res = await adminRequest("PUT", `/api/accounts/${accountId}`, {
      email: adminEmail,
    });
    expect(res.status).toBe(400);
    const body = res.body;
    expect(body.type).toBe("field");
    expect(body.fields.email).toBeDefined();
  });

  test("non-existent account → 404", async () => {
    const res = await adminRequest("PUT", "/api/accounts/00000000-0000-0000-0000-000000000000", {
      email: "update.nonexist@example.com",
    });
    expect(res.status).toBe(404);
  });
});

describe("UC 1.7 — Khóa / mở khóa (PATCH /api/accounts/:id/status)", () => {
  let lockAccountId: string;
  let lockStaffCode: string;
  let lockPassword: string;

  beforeAll(async () => {
    const [emp] = await db
      .select({ staffCode: employees.staffCode })
      .from(employees)
      .where(eq(employees.id, testEmployee3Id));
    lockStaffCode = emp?.staffCode ?? "";
    const res = await adminRequest("POST", "/api/accounts", {
      email: `lock.${suffix}@example.com`,
      employeeId: testEmployee3Id,
      roleCode: "EMPLOYEE",
    });
    lockAccountId = res.body.data.account.id;
    lockPassword = res.body.data.generatedPassword;
    createdAccountIds.push(lockAccountId);
  });

  test("TC_UC1.7_01: lock an active account → locked, sessions removed, audit, login refused", async () => {
    const userCookies = extractCookies(await signIn(lockStaffCode, lockPassword));
    expect((await request(app).get("/auth/session").set("Cookie", userCookies)).status).toBe(200);

    const res = await adminRequest("PATCH", `/api/accounts/${lockAccountId}/status`, {
      status: "locked",
    });
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("locked");
    expect(await auditCount(lockAccountId, "LOCK")).toBe(1);

    const sessions = await db.select().from(session).where(eq(session.userId, lockAccountId));
    expect(sessions).toHaveLength(0);
    expect((await request(app).get("/auth/session").set("Cookie", userCookies)).status).toBe(401);

    const login = await signIn(lockStaffCode, lockPassword);
    expect(login.status).toBe(403);
    expect(login.body.error).toBe("Tài khoản của bạn đã bị khóa. Vui lòng liên hệ Quản trị viên");
  });

  test("TC_UC1.7_05: a locked account cannot be locked again", async () => {
    const res = await adminRequest("PATCH", `/api/accounts/${lockAccountId}/status`, {
      status: "locked",
    });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Tài khoản đã bị khóa");
  });

  test("TC_UC1.7_02: unlock a locked account → active, audit, login works", async () => {
    const res = await adminRequest("PATCH", `/api/accounts/${lockAccountId}/status`, {
      status: "active",
    });
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("active");
    expect(await auditCount(lockAccountId, "UNLOCK")).toBe(1);
    expect((await signIn(lockStaffCode, lockPassword)).status).toBe(200);
  });

  test("TC_UC1.7_05: an active account cannot be unlocked", async () => {
    const res = await adminRequest("PATCH", `/api/accounts/${lockAccountId}/status`, {
      status: "active",
    });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Tài khoản đang hoạt động");
  });

  test("TC_UC1.7_04: lock then unlock → two history entries, login works", async () => {
    const lock = await adminRequest("PATCH", `/api/accounts/${lockAccountId}/status`, {
      status: "locked",
    });
    expect(lock.body.data.status).toBe("locked");
    const unlock = await adminRequest("PATCH", `/api/accounts/${lockAccountId}/status`, {
      status: "active",
    });
    expect(unlock.body.data.status).toBe("active");
    expect(await auditCount(lockAccountId, "LOCK")).toBe(2);
    expect(await auditCount(lockAccountId, "UNLOCK")).toBe(2);
    expect((await signIn(lockStaffCode, lockPassword)).status).toBe(200);
  });

  test("TC_UC1.7_03: cannot lock the account in use", async () => {
    const [admin] = await db
      .select({ id: authUsers.id })
      .from(authUsers)
      .where(eq(authUsers.username, "admin"));

    const res = await adminRequest("PATCH", `/api/accounts/${admin?.id}/status`, {
      status: "locked",
    });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Không thể khóa tài khoản đang sử dụng");

    const [after] = await db
      .select({ status: authUsers.status })
      .from(authUsers)
      .where(eq(authUsers.id, admin?.id ?? ""));
    expect(after?.status).toBe("active");
  });

  test("non-existent account → 404", async () => {
    const res = await adminRequest(
      "PATCH",
      "/api/accounts/00000000-0000-0000-0000-000000000000/status",
      { status: "locked" },
    );
    expect(res.status).toBe(404);
  });
});
