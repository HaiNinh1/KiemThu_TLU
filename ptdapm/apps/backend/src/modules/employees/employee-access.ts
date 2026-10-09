import { type AuthUser, EMPLOYEE_PROFILE_VIEW_ROLES } from "@hrms/shared";
import { eq } from "drizzle-orm";
import type { NextFunction, Request, Response } from "express";
import { ForbiddenError, NotFoundError } from "../../common/utils/errors";
import { db } from "../../db";
import { employees } from "../../db/schema";

export const EMPLOYEE_NOT_FOUND_MESSAGE = "Không tìm thấy hồ sơ nhân sự";

/** Throws 404 when the employee record does not exist (instead of a misleading FK 409). */
export async function ensureEmployeeExists(employeeId: string) {
  const [employee] = await db
    .select({ id: employees.id, workStatus: employees.workStatus })
    .from(employees)
    .where(eq(employees.id, employeeId))
    .limit(1);
  if (!employee) throw new NotFoundError(EMPLOYEE_NOT_FOUND_MESSAGE);
  return employee;
}

/**
 * The employee record of the signed-in user: the linked `employeeId`, or (like GET /me)
 * the employee with the same email when the account is not linked yet.
 */
export async function resolveOwnEmployeeId(user: AuthUser): Promise<string | null> {
  if (user.employeeId) return user.employeeId;
  if (!user.email) return null;
  const [employee] = await db
    .select({ id: employees.id })
    .from(employees)
    .where(eq(employees.email, user.email))
    .limit(1);
  return employee?.id ?? null;
}

/**
 * Profile data of an employee is readable by TCCB/TCKT, or by the employee themself.
 * Must come after `requireAuth`; reads `:employeeId` from the (merged) route params.
 */
export async function requireEmployeeViewAccess(req: Request, _res: Response, next: NextFunction) {
  const { user } = req;
  if (!EMPLOYEE_PROFILE_VIEW_ROLES.includes(user.role)) {
    const employeeId = (req.params as { employeeId?: string }).employeeId;
    const ownEmployeeId = await resolveOwnEmployeeId(user);
    if (!ownEmployeeId || ownEmployeeId !== employeeId) throw new ForbiddenError();
  }
  next();
}
