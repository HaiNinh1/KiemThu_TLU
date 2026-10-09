import {
  type AuthUser,
  CURRENT_PASSWORD_WRONG_MESSAGE,
  type ChangePasswordInput,
  changePasswordSchema,
} from "@hrms/shared";
import { verifyPassword } from "better-auth/crypto";
import { and, eq, sql } from "drizzle-orm";
import { auth } from "../../common/auth";
import { FieldValidationError } from "../../common/utils/errors";
import { db } from "../../db";
import {
  account as accountTable,
  authRoles,
  authUsers,
  session as sessionTable,
} from "../../db/schema/auth";
import { employees } from "../../db/schema/employees";

export async function buildAuthUser(user: {
  id: string;
  username?: string | null;
  name: string;
  email: string;
  roleId: string;
  status?: string | null;
  employeeId?: string | null;
}): Promise<AuthUser> {
  const roleRow = await db
    .select({ roleCode: authRoles.roleCode })
    .from(authRoles)
    .where(eq(authRoles.id, user.roleId))
    .limit(1);

  return {
    id: user.id,
    username: user.username ?? "",
    fullName: user.name,
    email: user.email,
    role: (roleRow[0]?.roleCode ?? "EMPLOYEE") as AuthUser["role"],
    status: user.status ?? "active",
    employeeId: user.employeeId ?? null,
  };
}

export async function getSessionFromHeaders(headers: Headers) {
  return auth.api.getSession({ headers });
}

export async function isUserLocked(
  userId: string,
  status: string | undefined | null,
): Promise<boolean> {
  if (status === "locked") {
    await db.delete(sessionTable).where(eq(sessionTable.userId, userId));
    return true;
  }
  return false;
}

/**
 * Users log in with their staff code (Mã cán bộ). Accounts created by UC 1.5 already use it as
 * username; for older accounts (e.g. the seeded `admin`) the staff code of the linked employee
 * is mapped to the account's username. An existing username always wins.
 */
export async function resolveLoginUsername(input: string): Promise<string> {
  const [byUsername] = await db
    .select({ id: authUsers.id })
    .from(authUsers)
    .where(eq(authUsers.username, input.toLowerCase()))
    .limit(1);
  if (byUsername) return input;

  const [byStaffCode] = await db
    .select({ username: authUsers.username })
    .from(authUsers)
    .innerJoin(employees, eq(authUsers.employeeId, employees.id))
    .where(sql`lower(${employees.staffCode}) = ${input.toLowerCase()}`)
    .limit(1);
  return byStaffCode?.username ?? input;
}

/**
 * UC 1.3 checks, in the order the spec requires:
 * current password → password rule → confirmation → same as current.
 * Throws a field error for the first failing check.
 */
export async function validateChangePassword(
  userId: string,
  body: unknown,
): Promise<ChangePasswordInput> {
  const currentPassword =
    typeof body === "object" && body !== null && "currentPassword" in body
      ? body.currentPassword
      : undefined;

  const [credential] =
    typeof currentPassword === "string" && currentPassword
      ? await db
          .select({ password: accountTable.password })
          .from(accountTable)
          .where(and(eq(accountTable.userId, userId), eq(accountTable.providerId, "credential")))
          .limit(1)
      : [];

  const currentOk =
    typeof currentPassword === "string" &&
    !!credential?.password &&
    (await verifyPassword({ hash: credential.password, password: currentPassword }));

  if (!currentOk) {
    throw new FieldValidationError<ChangePasswordInput>(
      { currentPassword: CURRENT_PASSWORD_WRONG_MESSAGE },
      CURRENT_PASSWORD_WRONG_MESSAGE,
    );
  }

  const parsed = changePasswordSchema.safeParse(body);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const message = issue?.message ?? "Dữ liệu không hợp lệ";
    const field = issue?.path.join(".") || "newPassword";
    throw new FieldValidationError({ [field]: message }, message);
  }
  return parsed.data;
}

export async function signIn(username: string, password: string) {
  return auth.api.signInUsername({
    body: { username, password },
    asResponse: true,
  });
}

export async function signOut(headers: Headers) {
  return auth.api.signOut({
    headers,
    asResponse: true,
  });
}

export async function updateLastLogin(username: string) {
  await db
    .update(authUsers)
    .set({ lastLoginAt: new Date() })
    .where(eq(authUsers.username, username));
}

export function forwardCookies(from: Response, to: Headers) {
  for (const cookie of from.headers.getSetCookie()) {
    to.append("Set-Cookie", cookie);
  }
}
