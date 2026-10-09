import { fromNodeHeaders } from "better-auth/node";
import type { NextFunction, Request, Response } from "express";
import {
  buildAuthUser,
  getSessionFromHeaders,
  isUserLocked,
} from "../../modules/auth/auth.service";

/**
 * Only lets logged-in users through.
 * Reads the better-auth session cookie and puts `req.user` / `req.session` on the request.
 * - no valid session  → 401
 * - account is locked → its sessions are deleted, then 403
 */
export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  const result = await getSessionFromHeaders(fromNodeHeaders(req.headers));

  if (!result) {
    res.status(401).send("Unauthorized");
    return;
  }

  const { user, session } = result;

  if (await isUserLocked(user.id, user.status)) {
    res.status(403).send("Account is locked");
    return;
  }

  req.user = await buildAuthUser(user);
  req.session = session;
  next();
}
