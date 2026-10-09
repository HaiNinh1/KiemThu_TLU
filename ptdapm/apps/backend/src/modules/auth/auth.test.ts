import {
  CURRENT_PASSWORD_WRONG_MESSAGE,
  LOGIN_INVALID_MESSAGE,
  LOGIN_LOCKED_MESSAGE,
  LOGIN_REQUIRED_MESSAGE,
  PASSWORD_CONFIRM_MISMATCH_MESSAGE,
  PASSWORD_RULE_MESSAGE,
  PASSWORD_SAME_AS_CURRENT_MESSAGE,
} from "@hrms/shared";
import { and, eq } from "drizzle-orm";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, test, vi } from "vitest";
import { db } from "../../db";
import { auditLogs } from "../../db/schema/audit";
import { account, authUsers, session } from "../../db/schema/auth";
import { employees } from "../../db/schema/employees";
import {
  app,
  extractCookies,
  getSetCookies,
  loginCookies,
  signIn as login,
  sendRequest,
} from "../../test/helpers";

// SMTP is not available in tests; account creation must not depend on it.
vi.mock("../../common/utils/email", () => ({
  sendNewAccountEmail: vi.fn().mockResolvedValue(undefined),
}));

// ---------------------------------------------------------------------------
// Test account: an employee + an account created through the admin API, so the
// username is the employee's staff code. Each test file cleans up its own rows.
// ---------------------------------------------------------------------------
const suffix = Date.now().toString().slice(-8);
const staffCode = `AT${suffix}`;
let employeeId: string;
let accountId: string;
let password: string;

beforeAll(async () => {
  const [emp] = await db
    .insert(employees)
    .values({
      staffCode,
      fullName: "Auth Test User",
      dob: "1990-01-01",
      gender: "NAM",
      nationalId: `AT${suffix}`,
      address: "1 Test St",
      email: `auth.test.${suffix}@example.com`,
      phone: "0900000001",
    })
    .returning({ id: employees.id });
  employeeId = (emp as { id: string }).id;

  const adminCookies = await loginCookies("admin", "admin123");
  const res = await sendRequest("POST", "/api/accounts", {
    cookies: adminCookies,
    body: { email: `auth.test.${suffix}@example.com`, employeeId, roleCode: "EMPLOYEE" },
  });
  expect(res.status).toBe(200);
  accountId = res.body.data.account.id;
  password = res.body.data.generatedPassword;
});

afterAll(async () => {
  if (accountId) {
    await db.delete(auditLogs).where(eq(auditLogs.entityId, accountId));
    await db.delete(session).where(eq(session.userId, accountId));
    await db.delete(account).where(eq(account.userId, accountId));
    await db.delete(authUsers).where(eq(authUsers.id, accountId));
  }
  if (employeeId) await db.delete(employees).where(eq(employees.id, employeeId));
});

async function setStatus(status: "active" | "locked") {
  await db.update(authUsers).set({ status }).where(eq(authUsers.id, accountId));
}

describe("Auth Endpoints — Login/Logout/Session", () => {
  test("POST /auth/login with valid credentials returns 200 + SessionInfo", async () => {
    const res = await login("admin", "admin123");
    expect(res.status).toBe(200);

    const body = res.body;
    expect(body.data).toBeDefined();
    expect(body.data.user).toBeDefined();
    expect(body.data.user.id).toBeTypeOf("string");
    expect(body.data.user.username).toBe("admin");
    expect(body.data.user.fullName).toBeTypeOf("string");
    expect(body.data.user.role).toBe("ADMIN");
    expect(body.data.user.status).toBe("active");
    expect(body.data.user).toHaveProperty("employeeId");
    expect(body.data.session).toBeDefined();
    expect(body.data.session.expiresAt).toBeDefined();
  });

  test("POST /auth/login with valid credentials sets session cookie", async () => {
    const res = await login("admin", "admin123");
    expect(res.status).toBe(200);

    const setCookies = getSetCookies(res);
    expect(setCookies.length).toBeGreaterThan(0);
    expect(setCookies.some((c) => c.includes("__session"))).toBe(true);
  });

  test("POST /auth/login updates lastLoginAt", async () => {
    const before = await db
      .select({ lastLoginAt: authUsers.lastLoginAt })
      .from(authUsers)
      .where(eq(authUsers.username, "admin"))
      .limit(1);

    const beforeTimestamp = before[0]?.lastLoginAt;

    await login("admin", "admin123");

    const after = await db
      .select({ lastLoginAt: authUsers.lastLoginAt })
      .from(authUsers)
      .where(eq(authUsers.username, "admin"))
      .limit(1);

    const afterTimestamp = after[0]?.lastLoginAt;
    expect(afterTimestamp).toBeDefined();
    if (beforeTimestamp && afterTimestamp) {
      expect(afterTimestamp.getTime()).toBeGreaterThanOrEqual(beforeTimestamp.getTime());
    }
  });

  test("POST /auth/logout with valid session returns success", async () => {
    const cookies = await loginCookies("admin", "admin123");
    const res = await request(app).post("/auth/logout").set("Cookie", cookies);
    expect(res.status).toBe(200);
  });

  test("POST /auth/logout without session returns 401", async () => {
    const res = await request(app).post("/auth/logout");
    expect(res.status).toBe(401);
  });

  test("after logout, GET /auth/session returns 401", async () => {
    const cookies = await loginCookies("admin", "admin123");
    await request(app).post("/auth/logout").set("Cookie", cookies);

    const sessionRes = await request(app).get("/auth/session").set("Cookie", cookies);
    expect(sessionRes.status).toBe(401);
  });

  test("GET /auth/session with valid session returns user and session", async () => {
    const cookies = await loginCookies("admin", "admin123");

    const res = await request(app).get("/auth/session").set("Cookie", cookies);
    expect(res.status).toBe(200);

    const body = res.body;
    expect(body.data.user.username).toBe("admin");
    expect(body.data.session.expiresAt).toBeDefined();
  });

  test("GET /auth/session without session returns 401", async () => {
    const res = await request(app).get("/auth/session");
    expect(res.status).toBe(401);
  });

  test("GET /auth/me returns 404 (removed)", async () => {
    const res = await request(app).get("/auth/me");
    expect(res.status).toBe(404);
  });
});

describe("UC 1.1 — Đăng nhập", () => {
  test("TC_UC1.1_01: each role logs in and gets its role", async () => {
    const cases = [
      ["admin", "admin123", "ADMIN"],
      ["tccb_user", "tccb1234", "TCCB"],
      ["employee_user", "employee1234", "EMPLOYEE"],
    ] as const;
    for (const [username, pwd, role] of cases) {
      const res = await login(username, pwd);
      expect(res.status).toBe(200);
      expect(res.body.data.user.role).toBe(role);
    }
  });

  test("TC_UC1.1_01: username is the staff code (Mã cán bộ)", async () => {
    const res = await login(staffCode, password);
    expect(res.status).toBe(200);
    expect(res.body.data.user.id).toBe(accountId);
    expect(res.body.data.user.employeeId).toBe(employeeId);
  });

  test("TC_UC1.1_02: empty username or password → E3 message", async () => {
    for (const body of [
      { username: "", password: "admin123" },
      { username: "admin", password: "" },
      { username: "   ", password: "admin123" },
      {},
    ]) {
      const res = await request(app).post("/auth/login").send(body);
      expect(res.status).toBe(400);
      expect(res.body.error).toBe(LOGIN_REQUIRED_MESSAGE);
      expect(getSetCookies(res)).toHaveLength(0);
    }
  });

  test("TC_UC1.1_03: unknown user / wrong password → E1 message", async () => {
    const unknown = await login("CB999_unknown", "Admin@2026");
    expect(unknown.status).toBe(401);
    expect(unknown.body.error).toBe(LOGIN_INVALID_MESSAGE);

    const wrong = await login("admin", "wrongpassword");
    expect(wrong.status).toBe(401);
    expect(wrong.body.error).toBe(LOGIN_INVALID_MESSAGE);
  });

  test("TC_UC1.1_03: locked account + wrong password → E1, not the locked message", async () => {
    await setStatus("locked");
    try {
      const res = await login(staffCode, "Sai@2026");
      expect(res.status).toBe(401);
      expect(res.body.error).toBe(LOGIN_INVALID_MESSAGE);
    } finally {
      await setStatus("active");
    }
  });

  test("TC_UC1.1_04: locked account + correct password → E2, no session", async () => {
    await setStatus("locked");
    try {
      const res = await login(staffCode, password);
      expect(res.status).toBe(403);
      expect(res.body.error).toBe(LOGIN_LOCKED_MESSAGE);
      expect(getSetCookies(res).some((c) => c.includes("session_token="))).toBe(false);

      const sessions = await db.select().from(session).where(eq(session.userId, accountId));
      expect(sessions).toHaveLength(0);
    } finally {
      await setStatus("active");
    }
  });

  test("an active session is rejected once the account is locked", async () => {
    const cookies = extractCookies(await login(staffCode, password));
    expect((await request(app).get("/auth/session").set("Cookie", cookies)).status).toBe(200);

    await setStatus("locked");
    try {
      const lockedRes = await request(app).get("/auth/session").set("Cookie", cookies);
      expect(lockedRes.status).toBe(403);

      const afterRes = await request(app).get("/auth/session").set("Cookie", cookies);
      expect(afterRes.status).toBe(401);
    } finally {
      await setStatus("active");
    }
  });
});

// /auth/admin-test was a stub and is gone; GET /api/accounts is a real ADMIN-only route.
describe("Authorization — Role Guard", () => {
  test("ADMIN accessing admin-only route returns 200", async () => {
    const cookies = await loginCookies("admin", "admin123");
    const res = await request(app).get("/api/accounts").set("Cookie", cookies);
    expect(res.status).toBe(200);
  });

  test("EMPLOYEE accessing admin-only route returns 403", async () => {
    const cookies = await loginCookies("employee_user", "employee1234");
    const res = await request(app).get("/api/accounts").set("Cookie", cookies);
    expect(res.status).toBe(403);
  });

  test("TCCB accessing admin-only route returns 403", async () => {
    const cookies = await loginCookies("tccb_user", "tccb1234");
    const res = await request(app).get("/api/accounts").set("Cookie", cookies);
    expect(res.status).toBe(403);
  });
});

describe("UC 1.3 — Đổi mật khẩu", () => {
  async function changePassword(body: Record<string, string>, path = "/auth/change-password") {
    const cookies = await loginCookies(staffCode, password);
    return sendRequest("POST", path, { cookies, body });
  }

  async function changePasswordAuditCount() {
    const rows = await db
      .select({ id: auditLogs.id })
      .from(auditLogs)
      .where(and(eq(auditLogs.entityId, accountId), eq(auditLogs.action, "CHANGE_PASSWORD")));
    return rows.length;
  }

  function expectFieldError(
    res: Awaited<ReturnType<typeof changePassword>>,
    field: string,
    message: string,
  ) {
    expect(res.status).toBe(400);
    expect(res.body.type).toBe("field");
    expect(res.body.error).toBe(message);
    expect(res.body.fields).toEqual({ [field]: message });
  }

  test("requires a session", async () => {
    const res = await request(app).post("/auth/change-password").send({});
    expect(res.status).toBe(401);
  });

  test("TC_UC1.3_02: wrong or empty current password → current-password error first", async () => {
    for (const currentPassword of ["Canbo@2025", ""]) {
      const res = await changePassword({
        currentPassword,
        newPassword: "Abc@1234567890",
        confirmPassword: "Abc@1234567890",
      });
      expectFieldError(res, "currentPassword", CURRENT_PASSWORD_WRONG_MESSAGE);
    }
    // Wrong current password wins over every later check.
    const res = await changePassword({
      currentPassword: "Canbo@2025",
      newPassword: "short",
      confirmPassword: "different",
    });
    expectFieldError(res, "currentPassword", CURRENT_PASSWORD_WRONG_MESSAGE);
  });

  test("TC_UC1.3_03: new password breaks the rule (7, 21 chars, no special char)", async () => {
    for (const newPassword of ["Abc@123", "Abc@12345678901234567", "Abcd12345"]) {
      const res = await changePassword({
        currentPassword: password,
        newPassword,
        confirmPassword: newPassword,
      });
      expectFieldError(res, "newPassword", PASSWORD_RULE_MESSAGE);
    }
    // Rule is checked before the confirmation.
    const res = await changePassword({
      currentPassword: password,
      newPassword: "Abc@123",
      confirmPassword: "nope",
    });
    expectFieldError(res, "newPassword", PASSWORD_RULE_MESSAGE);
  });

  test("Fix: spaces and Vietnamese accented letters do not count as special characters", async () => {
    for (const newPassword of ["Abcd 12345", "Mậtkhẩu123", "Đổi mật khẩu1"]) {
      const res = await changePassword(
        { currentPassword: password, newPassword, confirmPassword: newPassword },
        "/auth/change-password/validate",
      );
      expectFieldError(res, "newPassword", PASSWORD_RULE_MESSAGE);
    }
    const ok = await changePassword(
      { currentPassword: password, newPassword: "Mậtkhẩu#123", confirmPassword: "Mậtkhẩu#123" },
      "/auth/change-password/validate",
    );
    expect(ok.status).toBe(200);
  });

  test("TC_UC1.3_04: confirmation does not match", async () => {
    const res = await changePassword({
      currentPassword: password,
      newPassword: "Abc@1234567890",
      confirmPassword: "Abc@1234567891",
    });
    expectFieldError(res, "confirmPassword", PASSWORD_CONFIRM_MISMATCH_MESSAGE);
  });

  test("TC_UC1.3_05: new password equals current → error, no history written", async () => {
    const before = await changePasswordAuditCount();
    const res = await changePassword({
      currentPassword: password,
      newPassword: password,
      confirmPassword: password,
    });
    expectFieldError(res, "newPassword", PASSWORD_SAME_AS_CURRENT_MESSAGE);
    expect(await changePasswordAuditCount()).toBe(before);
  });

  test("validate endpoint checks without changing the password", async () => {
    const res = await changePassword(
      {
        currentPassword: password,
        newPassword: "Abc@1234567890",
        confirmPassword: "Abc@1234567890",
      },
      "/auth/change-password/validate",
    );
    expect(res.status).toBe(200);
    expect((await login(staffCode, password)).status).toBe(200);
  });

  test("TC_UC1.3_01: success at 14, 8 and 20 chars, history recorded each time", async () => {
    for (const newPassword of ["Abc@1234567890", "Abc@1234", "Abc@1234567890123456"]) {
      const before = await changePasswordAuditCount();
      const res = await changePassword({
        currentPassword: password,
        newPassword,
        confirmPassword: newPassword,
      });
      expect(res.status).toBe(200);
      expect(res.body.message).toBe("Đổi mật khẩu thành công");
      expect(await changePasswordAuditCount()).toBe(before + 1);

      expect((await login(staffCode, password)).status).toBe(401);
      expect((await login(staffCode, newPassword)).status).toBe(200);
      password = newPassword;
    }
  });
});
