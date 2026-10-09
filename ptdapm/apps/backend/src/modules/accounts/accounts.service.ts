import type { CreateAccountInput, PaginatedResponse, UpdateAccountInput } from "@hrms/shared";
import { type SQL, and, eq, ilike, or, sql } from "drizzle-orm";
import { auth } from "../../common/auth";
import { sendNewAccountEmail } from "../../common/utils/email";
import { BadRequestError, FieldValidationError, NotFoundError } from "../../common/utils/errors";
import { buildPaginatedResponse } from "../../common/utils/pagination";
import { generateRandomPassword } from "../../common/utils/password";
import { withAuditLog } from "../../common/utils/user-context";
import { db } from "../../db";
import { authRoles, authUsers, session } from "../../db/schema/auth";
import { employees } from "../../db/schema/employees";

type AccountListItem = {
  id: string;
  username: string;
  name: string;
  email: string | null;
  roleCode: string;
  roleName: string;
  status: string;
  employeeId: string | null;
  staffCode: string | null;
  createdAt: Date;
  updatedAt: Date;
};

type AccountDetail = {
  id: string;
  username: string;
  name: string;
  email: string | null;
  roleCode: string;
  roleName: string;
  status: string;
  employeeId: string | null;
  staffCode: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export async function list(
  page: number,
  pageSize: number,
  search?: string,
  role?: string,
  status?: string,
): Promise<PaginatedResponse<AccountListItem>> {
  const conditions: SQL[] = [];

  if (search) {
    const pattern = `%${search}%`;
    const searchCondition = or(
      ilike(authUsers.username, pattern),
      ilike(authUsers.name, pattern),
      ilike(authUsers.email, pattern),
      ilike(employees.staffCode, pattern),
    );
    if (searchCondition) conditions.push(searchCondition);
  }

  if (role) {
    conditions.push(eq(authRoles.roleCode, role));
  }

  if (status) {
    conditions.push(eq(authUsers.status, status));
  }

  const where = conditions.length > 0 ? and(...conditions) : undefined;

  const baseQuery = db
    .select({
      id: authUsers.id,
      username: authUsers.username,
      name: authUsers.name,
      email: authUsers.email,
      roleCode: authRoles.roleCode,
      roleName: authRoles.roleName,
      status: authUsers.status,
      employeeId: authUsers.employeeId,
      staffCode: employees.staffCode,
      createdAt: authUsers.createdAt,
      updatedAt: authUsers.updatedAt,
    })
    .from(authUsers)
    .innerJoin(authRoles, eq(authUsers.roleId, authRoles.id))
    .leftJoin(employees, eq(authUsers.employeeId, employees.id));

  const [items, countResult] = await Promise.all([
    baseQuery
      .where(where)
      .orderBy(sql`${authUsers.createdAt} desc`)
      .limit(pageSize)
      .offset((page - 1) * pageSize),
    db
      .select({ count: sql<number>`count(*)` })
      .from(authUsers)
      .innerJoin(authRoles, eq(authUsers.roleId, authRoles.id))
      .leftJoin(employees, eq(authUsers.employeeId, employees.id))
      .where(where),
  ]);

  const total = Number(countResult[0]?.count ?? 0);
  return buildPaginatedResponse(items, total, page, pageSize);
}

export async function getById(id: string): Promise<AccountDetail> {
  const [item] = await db
    .select({
      id: authUsers.id,
      username: authUsers.username,
      name: authUsers.name,
      email: authUsers.email,
      roleCode: authRoles.roleCode,
      roleName: authRoles.roleName,
      status: authUsers.status,
      employeeId: authUsers.employeeId,
      staffCode: employees.staffCode,
      createdAt: authUsers.createdAt,
      updatedAt: authUsers.updatedAt,
    })
    .from(authUsers)
    .innerJoin(authRoles, eq(authUsers.roleId, authRoles.id))
    .leftJoin(employees, eq(authUsers.employeeId, employees.id))
    .where(eq(authUsers.id, id));

  if (!item) throw new NotFoundError("Không tìm thấy tài khoản");
  return item;
}

export const ACCOUNT_CREATED_MESSAGE =
  "Tạo tài khoản thành công. Mật khẩu tạm thời đã được gửi đến email.";
export const ACCOUNT_EMAIL_FAILED_MESSAGE =
  "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau.";

/**
 * UC 1.5 — checks in the spec's order: email unique → employee exists and has no account →
 * role valid. Username is the employee's staff code (Mã cán bộ). If the password email fails,
 * the account is kept and `emailSent` is false (E3).
 */
export async function create(
  data: CreateAccountInput,
  actorUserId: string,
): Promise<{
  account: AccountDetail;
  generatedPassword: string;
  emailSent: boolean;
  message: string;
}> {
  // better-auth stores emails lowercased, so compare case-insensitively.
  const email = data.email.trim().toLowerCase();
  const [existingEmail] = await db
    .select({ id: authUsers.id })
    .from(authUsers)
    .where(sql`lower(${authUsers.email}) = ${email}`);

  if (existingEmail) {
    throw new FieldValidationError<CreateAccountInput>(
      { email: "Email đã tồn tại" },
      "Email đã tồn tại",
    );
  }

  const [employee] = await db
    .select({
      id: employees.id,
      staffCode: employees.staffCode,
      fullName: employees.fullName,
    })
    .from(employees)
    .where(eq(employees.id, data.employeeId));

  if (!employee) {
    throw new FieldValidationError<CreateAccountInput>(
      { employeeId: "Hồ sơ nhân sự không tồn tại" },
      "Hồ sơ nhân sự không tồn tại",
    );
  }

  const [existingLink] = await db
    .select({ id: authUsers.id })
    .from(authUsers)
    .where(eq(authUsers.employeeId, data.employeeId));

  if (existingLink) {
    throw new FieldValidationError<CreateAccountInput>(
      { employeeId: "Hồ sơ nhân sự đã được liên kết với tài khoản khác" },
      "Hồ sơ nhân sự đã được liên kết với tài khoản khác",
    );
  }

  const [roleRow] = await db
    .select({ id: authRoles.id })
    .from(authRoles)
    .where(eq(authRoles.roleCode, data.roleCode));

  if (!roleRow) {
    throw new FieldValidationError<CreateAccountInput>(
      { roleCode: "Vai trò không hợp lệ" },
      "Vai trò không hợp lệ",
    );
  }

  const username = employee.staffCode;
  const [usernameTaken] = await db
    .select({ id: authUsers.id })
    .from(authUsers)
    .where(eq(authUsers.username, username.toLowerCase()));

  if (usernameTaken) {
    throw new FieldValidationError<CreateAccountInput>(
      { employeeId: "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác" },
      "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác",
    );
  }

  const name = employee.fullName;
  const password = generateRandomPassword(12);

  const result = await auth.api
    .signUpEmail({
      body: {
        email,
        password,
        name,
        username,
        roleId: roleRow.id,
      },
    })
    .catch(() => null);

  if (!result?.user?.id) {
    throw new BadRequestError("Không thể tạo tài khoản");
  }

  const [createdUser] = await db
    .select({ id: authUsers.id })
    .from(authUsers)
    .where(eq(authUsers.id, result.user.id));
  if (!createdUser) {
    throw new BadRequestError("Không thể tạo tài khoản");
  }

  await db
    .update(authUsers)
    .set({ employeeId: data.employeeId })
    .where(eq(authUsers.id, result.user.id));

  await withAuditLog(db, actorUserId, "CREATE", "auth_user", result.user.id, undefined, {
    username,
    email,
    employeeId: data.employeeId,
    roleCode: data.roleCode,
  });

  const emailSent = await sendNewAccountEmail(email, username, password).then(
    () => true,
    () => false,
  );

  const account = await getById(result.user.id);
  return {
    account,
    generatedPassword: password,
    emailSent,
    message: emailSent ? ACCOUNT_CREATED_MESSAGE : ACCOUNT_EMAIL_FAILED_MESSAGE,
  };
}

export async function update(
  id: string,
  data: UpdateAccountInput,
  actorUserId: string,
): Promise<AccountDetail> {
  const existing = await getById(id);

  if (data.email && data.email !== existing.email) {
    const [emailConflict] = await db
      .select({ id: authUsers.id })
      .from(authUsers)
      .where(eq(authUsers.email, data.email));

    if (emailConflict) {
      throw new FieldValidationError<UpdateAccountInput>({
        email: "Email đã tồn tại",
      });
    }
  }

  let roleId: string | undefined;
  if (data.roleCode) {
    const [roleRow] = await db
      .select({ id: authRoles.id })
      .from(authRoles)
      .where(eq(authRoles.roleCode, data.roleCode));

    if (!roleRow) throw new BadRequestError("Vai trò không hợp lệ");
    roleId = roleRow.id;
  }

  const updateSet: Record<string, unknown> = { updatedAt: new Date() };
  const oldValues: Record<string, unknown> = {};
  const newValues: Record<string, unknown> = {};

  if (data.email && data.email !== existing.email) {
    updateSet.email = data.email;
    oldValues.email = existing.email;
    newValues.email = data.email;
  }

  if (roleId) {
    updateSet.roleId = roleId;
    oldValues.roleCode = existing.roleCode;
    newValues.roleCode = data.roleCode;
  }

  await db.update(authUsers).set(updateSet).where(eq(authUsers.id, id));

  await withAuditLog(db, actorUserId, "UPDATE", "auth_user", id, oldValues, newValues);

  return getById(id);
}

/** UC 1.7 — lock / unlock. Locking deletes the user's sessions so they are logged out at once. */
export async function setStatus(
  id: string,
  status: string,
  actorUserId: string,
): Promise<AccountDetail> {
  if (id === actorUserId && status === "locked") {
    throw new BadRequestError("Không thể khóa tài khoản đang sử dụng");
  }

  const existing = await getById(id);

  if (existing.status === status) {
    throw new BadRequestError(
      status === "locked" ? "Tài khoản đã bị khóa" : "Tài khoản đang hoạt động",
    );
  }

  const oldStatus = existing.status;

  await db.update(authUsers).set({ status, updatedAt: new Date() }).where(eq(authUsers.id, id));

  if (status === "locked") {
    await db.delete(session).where(eq(session.userId, id));
  }

  await withAuditLog(
    db,
    actorUserId,
    status === "locked" ? "LOCK" : "UNLOCK",
    "auth_user",
    id,
    { status: oldStatus },
    { status },
  );

  return getById(id);
}
