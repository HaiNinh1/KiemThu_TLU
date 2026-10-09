import { randomUUID } from "node:crypto";
/**
 * Kiểm thử hộp trắng – Nguyễn Hồng Phúc (UC 1.1, 1.3, 1.5, 1.7, 1.13).
 * Mỗi `it` là một dòng của bảng ca kiểm thử trong NguyenHongPhuc_KiemThuHopTrang.md.
 * Dữ liệu tiền đề (hồ sơ, tài khoản) được tạo trong file này và xóa lại ở afterAll.
 */
import {
  CURRENT_PASSWORD_WRONG_MESSAGE,
  LOGIN_INVALID_MESSAGE,
  LOGIN_LOCKED_MESSAGE,
  LOGIN_REQUIRED_MESSAGE,
  PASSWORD_CONFIRM_MISMATCH_MESSAGE,
  PASSWORD_RULE_MESSAGE,
  PASSWORD_SAME_AS_CURRENT_MESSAGE,
} from "@hrms/shared";
import { hashPassword } from "better-auth/crypto";
import { and, eq, inArray } from "drizzle-orm";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { auth } from "../../common/auth";
import { db } from "../../db";
import { salaryGradeSteps, salaryGrades } from "../../db/schema";
import { auditLogs } from "../../db/schema/audit";
import { account, authRoles, authUsers, session } from "../../db/schema/auth";
import { employees } from "../../db/schema/employees";
import {
  ACCOUNT_CREATED_MESSAGE,
  ACCOUNT_EMAIL_FAILED_MESSAGE,
} from "../../modules/accounts/accounts.service";
import { extractCookies, getSetCookies, loginCookies, sendRequest, signIn } from "../helpers";

// SMTP is not configured in tests: the mock lets each case choose whether sending succeeds.
const emailMock = vi.hoisted(() => ({ fail: false }));
vi.mock("../../common/utils/email", () => ({
  sendNewAccountEmail: vi.fn(async () => {
    if (emailMock.fail) throw new Error("SMTP unavailable");
  }),
}));

beforeEach(() => {
  emailMock.fail = false;
});

const suffix = Date.now().toString().slice(-7);
const employeeIds: string[] = [];
const userIds: string[] = [];

async function insertEmployee(staffCode: string) {
  const [row] = await db
    .insert(employees)
    .values({
      staffCode,
      fullName: `WB Phuc ${staffCode}`,
      dob: "1990-01-01",
      gender: "NAM",
      nationalId: `WB${suffix}${employeeIds.length}`,
      address: "175 Tây Sơn",
      email: `wb.${staffCode.toLowerCase()}.${suffix}@example.com`,
      phone: "0901234567",
    })
    .returning({ id: employees.id });
  const id = (row as { id: string }).id;
  employeeIds.push(id);
  return id;
}

/** Creates an account the same way the seed does (better-auth sign-up), optionally linked to an employee. */
async function insertUser(username: string, password: string, employeeId?: string) {
  const [role] = await db
    .select({ id: authRoles.id })
    .from(authRoles)
    .where(eq(authRoles.roleCode, "EMPLOYEE"));
  const result = await auth.api.signUpEmail({
    body: {
      email: `${username}.${suffix}@example.com`,
      password,
      name: `WB ${username}`,
      username,
      roleId: (role as { id: string }).id,
    },
  });
  const id = result.user.id;
  userIds.push(id);
  if (employeeId) await db.update(authUsers).set({ employeeId }).where(eq(authUsers.id, id));
  return id;
}

async function userIdOf(username: string) {
  const [row] = await db
    .select({ id: authUsers.id })
    .from(authUsers)
    .where(eq(authUsers.username, username));
  return (row as { id: string }).id;
}

async function setUserStatus(id: string, status: "active" | "locked") {
  await db.update(authUsers).set({ status }).where(eq(authUsers.id, id));
}

async function sessionCount(userId: string) {
  const rows = await db.select({ id: session.id }).from(session).where(eq(session.userId, userId));
  return rows.length;
}

async function auditCount(entityId: string, action: string) {
  const rows = await db
    .select({ id: auditLogs.id })
    .from(auditLogs)
    .where(and(eq(auditLogs.entityId, entityId), eq(auditLogs.action, action)));
  return rows.length;
}

// Shared fixtures: `cb004` (UC 1.3) and `cb005` (UC 1.1, UC 1.7), each linked to a profile of the same code.
const CB004_PASSWORD = "Canbo@2026";
const CB005_PASSWORD = "Khoa@2026";
let cb004Id: string;
let cb005Id: string;
let adminId: string;

beforeAll(async () => {
  cb004Id = await insertUser("cb004", CB004_PASSWORD, await insertEmployee("CB004"));
  cb005Id = await insertUser("cb005", CB005_PASSWORD, await insertEmployee("CB005"));
  adminId = await userIdOf("admin");
});

afterAll(async () => {
  if (userIds.length > 0) {
    await db.delete(auditLogs).where(inArray(auditLogs.entityId, userIds));
    await db.delete(session).where(inArray(session.userId, userIds));
    await db.delete(account).where(inArray(account.userId, userIds));
    await db.delete(authUsers).where(inArray(authUsers.id, userIds));
  }
  if (employeeIds.length > 0) {
    await db
      .update(authUsers)
      .set({ employeeId: null })
      .where(inArray(authUsers.employeeId, employeeIds));
    await db.delete(employees).where(inArray(employees.id, employeeIds));
  }
});

// ---------------------------------------------------------------------------
describe("UC 1.1 – Đăng nhập (POST /auth/login)", () => {
  beforeEach(async () => {
    await setUserStatus(cb005Id, "active");
  });

  it("WB_UC1.1_01 – P1: đăng nhập thành công bằng username", async () => {
    const before = new Date(Date.now() - 1000);
    const res = await signIn("tccb_user", "tccb1234");
    expect(res.status).toBe(200);
    expect(res.body.data.user.role).toBe("TCCB");
    expect(extractCookies(res)).not.toBe("");
    const [row] = await db
      .select({ lastLoginAt: authUsers.lastLoginAt })
      .from(authUsers)
      .where(eq(authUsers.username, "tccb_user"));
    expect(row?.lastLoginAt).not.toBeNull();
    expect((row?.lastLoginAt as Date).getTime()).toBeGreaterThanOrEqual(before.getTime());
  });

  it("WB_UC1.1_02 – P2: thiếu Tên đăng nhập", async () => {
    const res = await signIn("", "admin123");
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(LOGIN_REQUIRED_MESSAGE);
    expect(getSetCookies(res)).toHaveLength(0);
  });

  it("WB_UC1.1_03 – P3: đăng nhập bằng Mã cán bộ khác username", async () => {
    // CB002 is the staff code of tccb_user's profile; no account has username cb002.
    const tccbId = await userIdOf("tccb_user");
    const [orig] = await db
      .select({ employeeId: authUsers.employeeId })
      .from(authUsers)
      .where(eq(authUsers.id, tccbId));
    const cb002 = await insertEmployee("CB002");
    await db.update(authUsers).set({ employeeId: cb002 }).where(eq(authUsers.id, tccbId));
    try {
      const res = await signIn("CB002", "tccb1234");
      expect(res.status).toBe(200);
      expect(res.body.data.user.role).toBe("TCCB");
      expect(res.body.data.user.username).toBe("tccb_user");
    } finally {
      await db
        .update(authUsers)
        .set({ employeeId: orig?.employeeId ?? null })
        .where(eq(authUsers.id, tccbId));
    }
  });

  it("WB_UC1.1_04 – P4: sai mật khẩu", async () => {
    const res = await signIn("admin", "wrongpassword");
    expect(res.status).toBe(401);
    expect(res.body.error).toBe(LOGIN_INVALID_MESSAGE);
  });

  it("WB_UC1.1_05 – P5: tài khoản bị khóa, mật khẩu đúng", async () => {
    await loginCookies("cb005", CB005_PASSWORD); // leaves one session
    expect(await sessionCount(cb005Id)).toBeGreaterThan(0);
    await setUserStatus(cb005Id, "locked");
    const res = await signIn("CB005", CB005_PASSWORD);
    expect(res.status).toBe(403);
    expect(res.body.error).toBe(LOGIN_LOCKED_MESSAGE);
    expect(await sessionCount(cb005Id)).toBe(0);
    expect(getSetCookies(res)).toHaveLength(0);
  });

  it("WB_UC1.1_06 – Mã cán bộ không tồn tại (?? input)", async () => {
    const res = await signIn("CB999", "Admin@2026");
    expect(res.status).toBe(401);
    expect(res.body.error).toBe(LOGIN_INVALID_MESSAGE);
  });

  it("WB_UC1.1_07 – tài khoản bị khóa, sai mật khẩu", async () => {
    await setUserStatus(cb005Id, "locked");
    const res = await signIn("CB005", "Sai@2026");
    expect(res.status).toBe(401);
    expect(res.body.error).toBe(LOGIN_INVALID_MESSAGE);
  });
});

// ---------------------------------------------------------------------------
describe("UC 1.3 – Đổi mật khẩu (validateChangePassword)", () => {
  let cookies: string;
  const NEW = "Abc@1234567890";

  beforeAll(async () => {
    cookies = await loginCookies("cb004", CB004_PASSWORD);
  });

  function post(path: string, body: unknown) {
    return sendRequest("POST", path, { cookies, body });
  }

  it("WB_UC1.3_01 – P1: đổi mật khẩu hợp lệ", async () => {
    const body = { currentPassword: CB004_PASSWORD, newPassword: NEW, confirmPassword: NEW };
    const validate = await post("/auth/change-password/validate", body);
    expect(validate.status).toBe(200);
    expect(validate.body).toEqual({ data: { valid: true } });
    try {
      const res = await post("/auth/change-password", body);
      expect(res.status).toBe(200);
      expect(res.body.message).toBe("Đổi mật khẩu thành công");
      expect(await auditCount(cb004Id, "CHANGE_PASSWORD")).toBe(1);
    } finally {
      // Restore the fixture password for the next cases.
      await db
        .update(account)
        .set({ password: await hashPassword(CB004_PASSWORD) })
        .where(and(eq(account.userId, cb004Id), eq(account.providerId, "credential")));
    }
  });

  it("WB_UC1.3_02 – P2: Mật khẩu hiện tại rỗng", async () => {
    const res = await post("/auth/change-password", {
      currentPassword: "",
      newPassword: NEW,
      confirmPassword: NEW,
    });
    expect(res.status).toBe(400);
    expect(res.body.fields.currentPassword).toBe(CURRENT_PASSWORD_WRONG_MESSAGE);
  });

  it("WB_UC1.3_03 – P3: Mật khẩu hiện tại sai", async () => {
    const res = await post("/auth/change-password", {
      currentPassword: "Canbo@2025",
      newPassword: NEW,
      confirmPassword: NEW,
    });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(CURRENT_PASSWORD_WRONG_MESSAGE);
    expect(res.body.fields.currentPassword).toBe(CURRENT_PASSWORD_WRONG_MESSAGE);
  });

  it("WB_UC1.3_04 – P4: mật khẩu mới sai luật (7 ký tự; không có ký tự đặc biệt ASCII)", async () => {
    const res = await post("/auth/change-password", {
      currentPassword: CB004_PASSWORD,
      newPassword: "Abc@123",
      confirmPassword: "Abc@123",
    });
    expect(res.status).toBe(400);
    expect(res.body.fields.newPassword).toBe(PASSWORD_RULE_MESSAGE);
    // Đã sửa: dấu cách / chữ có dấu không còn được tính là ký tự đặc biệt.
    const accented = await post("/auth/change-password", {
      currentPassword: CB004_PASSWORD,
      newPassword: "Matkhau mới1",
      confirmPassword: "Matkhau mới1",
    });
    expect(accented.status).toBe(400);
    expect(accented.body.fields.newPassword).toBe(PASSWORD_RULE_MESSAGE);
  });

  it("WB_UC1.3_05 – P4: xác nhận không khớp", async () => {
    const res = await post("/auth/change-password", {
      currentPassword: CB004_PASSWORD,
      newPassword: NEW,
      confirmPassword: "Abc@1234567891",
    });
    expect(res.status).toBe(400);
    expect(res.body.fields.confirmPassword).toBe(PASSWORD_CONFIRM_MISMATCH_MESSAGE);
  });

  it("WB_UC1.3_06 – P4: mật khẩu mới trùng mật khẩu hiện tại", async () => {
    const before = await auditCount(cb004Id, "CHANGE_PASSWORD");
    const res = await post("/auth/change-password", {
      currentPassword: CB004_PASSWORD,
      newPassword: CB004_PASSWORD,
      confirmPassword: CB004_PASSWORD,
    });
    expect(res.status).toBe(400);
    expect(res.body.fields.newPassword).toBe(PASSWORD_SAME_AS_CURRENT_MESSAGE);
    expect(await auditCount(cb004Id, "CHANGE_PASSWORD")).toBe(before);
  });

  it("WB_UC1.3_07 – P2 (C3): không có trường currentPassword", async () => {
    const res = await post("/auth/change-password", { newPassword: NEW, confirmPassword: NEW });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(CURRENT_PASSWORD_WRONG_MESSAGE);
  });
});

// ---------------------------------------------------------------------------
describe("UC 1.5 – Thêm mới tài khoản người dùng (create)", () => {
  let adminCookies: string;

  beforeAll(async () => {
    adminCookies = await loginCookies("admin", "admin123");
  });

  function createAccount(body: unknown) {
    return sendRequest("POST", "/api/accounts", { cookies: adminCookies, body });
  }

  function track(res: { status: number; body: { data?: { account?: { id: string } } } }) {
    const id = res.body.data?.account?.id;
    if (id) userIds.push(id);
  }

  it("WB_UC1.5_01 – P1: tạo thành công, gửi được email", async () => {
    const employeeId = await insertEmployee("CB010");
    const res = await createAccount({
      email: `long.dv.${suffix}@tlu.edu.vn`,
      employeeId,
      roleCode: "EMPLOYEE",
    });
    track(res);
    expect(res.status).toBe(200);
    expect(res.body.data.account.username).toBe("cb010");
    expect(res.body.data.account.employeeId).toBe(employeeId);
    expect(res.body.data.emailSent).toBe(true);
    expect(res.body.data.message).toBe(ACCOUNT_CREATED_MESSAGE);
    expect(await auditCount(res.body.data.account.id, "CREATE")).toBe(1);
  });

  it("WB_UC1.5_02 – P2: email đã tồn tại", async () => {
    const employeeId = await insertEmployee(`CB02${suffix}`);
    const res = await createAccount({
      email: "admin@test.local",
      employeeId,
      roleCode: "EMPLOYEE",
    });
    expect(res.status).toBe(400);
    expect(res.body.fields.email).toBe("Email đã tồn tại");
  });

  it("WB_UC1.5_03 – P3: hồ sơ nhân sự không tồn tại", async () => {
    const res = await createAccount({
      email: `p3.${suffix}@tlu.edu.vn`,
      employeeId: "3f2b8c1e-9d4a-4c6b-8e7f-1a2b3c4d5e6f",
      roleCode: "EMPLOYEE",
    });
    expect(res.status).toBe(400);
    expect(res.body.fields.employeeId).toBe("Hồ sơ nhân sự không tồn tại");
  });

  it("WB_UC1.5_04 – P4: hồ sơ đã liên kết tài khoản khác", async () => {
    const [tccb] = await db
      .select({ employeeId: authUsers.employeeId })
      .from(authUsers)
      .where(eq(authUsers.username, "tccb_user"));
    const res = await createAccount({
      email: `p4.${suffix}@tlu.edu.vn`,
      employeeId: tccb?.employeeId,
      roleCode: "EMPLOYEE",
    });
    expect(res.status).toBe(400);
    expect(res.body.fields.employeeId).toBe("Hồ sơ nhân sự đã được liên kết với tài khoản khác");
  });

  it("WB_UC1.5_05 – P5: vai trò không có trong auth_roles", async () => {
    const employeeId = await insertEmployee(`CB05${suffix}`);
    const tmpCode = `TCKT_${suffix}`;
    await db.update(authRoles).set({ roleCode: tmpCode }).where(eq(authRoles.roleCode, "TCKT"));
    try {
      const res = await createAccount({
        email: `p5.${suffix}@tlu.edu.vn`,
        employeeId,
        roleCode: "TCKT",
      });
      track(res);
      expect(res.status).toBe(400);
      expect(res.body.fields.roleCode).toBe("Vai trò không hợp lệ");
    } finally {
      await db.update(authRoles).set({ roleCode: "TCKT" }).where(eq(authRoles.roleCode, tmpCode));
    }
  });

  it("WB_UC1.5_06 – P6: Mã cán bộ đã là username của tài khoản khác", async () => {
    const employeeId = await insertEmployee("CB011");
    await insertUser("cb011", "Old@2026x"); // old account, not linked to any profile
    const res = await createAccount({
      email: `p6.${suffix}@tlu.edu.vn`,
      employeeId,
      roleCode: "EMPLOYEE",
    });
    track(res);
    expect(res.status).toBe(400);
    expect(res.body.fields.employeeId).toBe(
      "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác",
    );
  });

  it("WB_UC1.5_07 – P7: better-auth từ chối username (Mã cán bộ có dấu -)", async () => {
    const employeeId = await insertEmployee("CB-07");
    const email = `p7.${suffix}@tlu.edu.vn`;
    const res = await createAccount({ email, employeeId, roleCode: "EMPLOYEE" });
    track(res);
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Không thể tạo tài khoản");
    const rows = await db
      .select({ id: authUsers.id })
      .from(authUsers)
      .where(eq(authUsers.email, email));
    expect(rows).toHaveLength(0);
  });

  it("WB_UC1.5_08 – P8: tạo được tài khoản nhưng gửi email lỗi", async () => {
    emailMock.fail = true;
    const employeeId = await insertEmployee("CB012");
    const res = await createAccount({
      email: `mailfail.${suffix}@tlu.edu.vn`,
      employeeId,
      roleCode: "TCCB",
    });
    track(res);
    expect(res.status).toBe(200);
    expect(res.body.data.account.employeeId).toBe(employeeId);
    expect(res.body.data.account.roleCode).toBe("TCCB");
    expect(res.body.data.emailSent).toBe(false);
    expect(res.body.data.message).toBe(ACCOUNT_EMAIL_FAILED_MESSAGE);
  });

  it("WB_UC1.5_09 – email trùng chỉ khác hoa/thường", async () => {
    const employeeId = await insertEmployee("CB013");
    const res = await createAccount({
      email: "Admin@Test.local",
      employeeId,
      roleCode: "EMPLOYEE",
    });
    track(res);
    expect(res.status).toBe(400);
    expect(res.body.fields.email).toBe("Email đã tồn tại");
    const [link] = await db
      .select({ id: authUsers.id })
      .from(authUsers)
      .where(eq(authUsers.employeeId, employeeId));
    expect(link).toBeUndefined();
  });

  it("WB_UC1.5_10 – P9: signUpEmail trả về user không có trong CSDL", async () => {
    // Stub better-auth: simulates its fake-user answer when the email appears between check 2 and signUp.
    const fakeId = randomUUID();
    const spy = vi
      .spyOn(auth.api, "signUpEmail")
      .mockResolvedValueOnce({ token: null, user: { id: fakeId } } as never);
    try {
      const employeeId = await insertEmployee("CB014");
      const res = await createAccount({
        email: `race.${suffix}@tlu.edu.vn`,
        employeeId,
        roleCode: "EMPLOYEE",
      });
      expect(res.status).toBe(400);
      expect(res.body.error).toBe("Không thể tạo tài khoản");
      expect(await auditCount(fakeId, "CREATE")).toBe(0);
    } finally {
      spy.mockRestore();
    }
  });
});

// ---------------------------------------------------------------------------
describe("UC 1.7 – Thay đổi trạng thái tài khoản (setStatus)", () => {
  let adminCookies: string;

  beforeAll(async () => {
    adminCookies = await loginCookies("admin", "admin123");
  });

  function patchStatus(id: string, status: string) {
    return sendRequest("PATCH", `/api/accounts/${id}/status`, {
      cookies: adminCookies,
      body: { status },
    });
  }

  it("WB_UC1.7_01 – P1: khóa tài khoản đang hoạt động", async () => {
    await setUserStatus(cb005Id, "active");
    await loginCookies("cb005", CB005_PASSWORD);
    expect(await sessionCount(cb005Id)).toBeGreaterThan(0);
    const lockBefore = await auditCount(cb005Id, "LOCK");
    const res = await patchStatus(cb005Id, "locked");
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("locked");
    expect(await sessionCount(cb005Id)).toBe(0);
    expect(await auditCount(cb005Id, "LOCK")).toBe(lockBefore + 1);
    const login = await signIn("cb005", CB005_PASSWORD);
    expect(login.status).toBe(403);
    expect(login.body.error).toBe(LOGIN_LOCKED_MESSAGE);
  });

  it("WB_UC1.7_02 – P2: tự khóa tài khoản đang dùng", async () => {
    const res = await patchStatus(adminId, "locked");
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Không thể khóa tài khoản đang sử dụng");
    const [row] = await db
      .select({ status: authUsers.status })
      .from(authUsers)
      .where(eq(authUsers.id, adminId));
    expect(row?.status).toBe("active");
  });

  it("WB_UC1.7_03 – P3: tài khoản không tồn tại", async () => {
    const res = await patchStatus("00000000-0000-0000-0000-000000000000", "locked");
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Không tìm thấy tài khoản");
  });

  it("WB_UC1.7_04 – P4: khóa tài khoản đã bị khóa", async () => {
    await setUserStatus(cb005Id, "locked");
    const res = await patchStatus(cb005Id, "locked");
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Tài khoản đã bị khóa");
  });

  it("WB_UC1.7_05 – P5: mở khóa tài khoản đang hoạt động", async () => {
    await setUserStatus(cb005Id, "active");
    const res = await patchStatus(cb005Id, "active");
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Tài khoản đang hoạt động");
  });

  it("WB_UC1.7_06 – P6: mở khóa tài khoản đang bị khóa", async () => {
    await setUserStatus(cb005Id, "active");
    await loginCookies("cb005", CB005_PASSWORD);
    await setUserStatus(cb005Id, "locked"); // session row stays, so we can see it is not deleted
    const sessionsBefore = await sessionCount(cb005Id);
    expect(sessionsBefore).toBeGreaterThan(0);
    const unlockBefore = await auditCount(cb005Id, "UNLOCK");
    const res = await patchStatus(cb005Id, "active");
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("active");
    expect(await sessionCount(cb005Id)).toBe(sessionsBefore);
    expect(await auditCount(cb005Id, "UNLOCK")).toBe(unlockBefore + 1);
    expect((await signIn("cb005", CB005_PASSWORD)).status).toBe(200);
  });

  it("WB_UC1.7_07 – P5 (C3): admin đặt chính mình về active", async () => {
    const res = await patchStatus(adminId, "active");
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Tài khoản đang hoạt động");
  });
});

// ---------------------------------------------------------------------------
describe("UC 1.13 – Thêm mới danh mục hệ số lương (createStep)", () => {
  let tccbCookies: string;
  const createdStepIds: string[] = [];

  async function gradeId(code: string) {
    const [row] = await db
      .select({ id: salaryGrades.id })
      .from(salaryGrades)
      .where(eq(salaryGrades.gradeCode, code));
    return (row as { id: string }).id;
  }

  beforeAll(async () => {
    tccbCookies = await loginCookies("tccb_user", "tccb1234");
  });

  afterAll(async () => {
    if (createdStepIds.length > 0) {
      await db.delete(auditLogs).where(inArray(auditLogs.entityId, createdStepIds));
      await db.delete(salaryGradeSteps).where(inArray(salaryGradeSteps.id, createdStepIds));
    }
  });

  function postStep(id: string, body: unknown) {
    return sendRequest("POST", `/api/config/salary-grades/${id}/steps`, {
      cookies: tccbCookies,
      body,
    });
  }

  it("WB_UC1.13_01 – P1: thêm bậc thành công", async () => {
    const gvc = await gradeId("GVC");
    const res = await postStep(gvc, { stepNo: 9, coefficient: "7.12" });
    if (res.body.data?.id) createdStepIds.push(res.body.data.id);
    expect(res.status).toBe(200);
    expect(res.body.data.stepNo).toBe(9);
    expect(res.body.data.salaryGradeId).toBe(gvc);
    const logs = await db
      .select({ id: auditLogs.id })
      .from(auditLogs)
      .where(
        and(
          eq(auditLogs.entityId, res.body.data.id),
          eq(auditLogs.action, "CREATE"),
          eq(auditLogs.entityType, "salary_grade_step"),
        ),
      );
    expect(logs).toHaveLength(1);
  });

  it("WB_UC1.13_02 – P2: ngạch không tồn tại", async () => {
    const res = await postStep("7c1e2a90-4b3d-4f6a-9e21-5d8c0b7a1f34", {
      stepNo: 1,
      coefficient: "2.34",
    });
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Không tìm thấy ngạch lương");
  });

  it("WB_UC1.13_03 – P3: ngạch đã ngừng sử dụng", async () => {
    const ncv = await gradeId("NCV");
    await db.update(salaryGrades).set({ status: "inactive" }).where(eq(salaryGrades.id, ncv));
    try {
      const res = await postStep(ncv, { stepNo: 1, coefficient: "2.55" });
      expect(res.status).toBe(400);
      expect(res.body.error).toBe("Không thể thêm bậc lương cho ngạch đã ngừng sử dụng");
    } finally {
      await db.update(salaryGrades).set({ status: "active" }).where(eq(salaryGrades.id, ncv));
    }
  });

  it("WB_UC1.13_04 – P4: trùng bậc trong cùng ngạch", async () => {
    const gv = await gradeId("GV");
    const res = await postStep(gv, { stepNo: 2, coefficient: "2.70" });
    expect(res.status).toBe(400);
    expect(res.body.fields.stepNo).toBe("Bậc lương trong cùng ngạch đã tồn tại");
    const [step] = await db
      .select({ coefficient: salaryGradeSteps.coefficient })
      .from(salaryGradeSteps)
      .where(and(eq(salaryGradeSteps.salaryGradeId, gv), eq(salaryGradeSteps.stepNo, 2)));
    expect(step?.coefficient).toBe("2.670");
  });
});
