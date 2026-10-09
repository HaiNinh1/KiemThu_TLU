import type { RoleCode } from "@hrms/shared";
import type { NextFunction, Request, Response } from "express";
import { ForbiddenError } from "../utils/errors";

/**
 * Only lets users with one of the given roles through (403 otherwise).
 * Must come after `requireAuth`, which sets `req.user`.
 *
 * Example: router.post("/", requireAuth, requireRole("ADMIN", "TCCB"), handler)
 */
export function requireRole(...allowedRoles: RoleCode[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!allowedRoles.includes(req.user.role)) {
      throw new ForbiddenError();
    }
    next();
  };
}
