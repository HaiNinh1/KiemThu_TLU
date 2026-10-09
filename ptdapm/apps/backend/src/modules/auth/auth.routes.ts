import {
  LOGIN_INVALID_MESSAGE,
  LOGIN_LOCKED_MESSAGE,
  LOGIN_REQUIRED_MESSAGE,
  loginSchema,
} from "@hrms/shared";
import type { SessionInfo } from "@hrms/shared";
import { fromNodeHeaders } from "better-auth/node";
import { Router } from "express";
import type { Response as ExpressResponse } from "express";
import { auth } from "../../common/auth";
import { requireAuth } from "../../common/middleware/auth";
import {
  AppError,
  BadRequestError,
  ForbiddenError,
  UnauthorizedError,
} from "../../common/utils/errors";
import { withAuditLog } from "../../common/utils/user-context";
import { db } from "../../db";
import {
  buildAuthUser,
  getSessionFromHeaders,
  isUserLocked,
  resolveLoginUsername,
  signIn,
  signOut,
  updateLastLogin,
  validateChangePassword,
} from "./auth.service";

export const authRouter = Router();

// better-auth answers with a Web `Response`; copy its Set-Cookie headers onto the Express response.
function copySetCookies(from: Response, to: ExpressResponse) {
  const cookies = from.headers.getSetCookie();
  if (cookies.length > 0) to.append("Set-Cookie", cookies);
}

// UC 1.1 — check order: empty fields → credentials → locked.
// A locked account with a wrong password gets the wrong-credentials message.
authRouter.post("/login", async (req, res) => {
  const parsed = loginSchema.safeParse(req.body ?? {});
  if (!parsed.success) throw new BadRequestError(LOGIN_REQUIRED_MESSAGE);

  const username = await resolveLoginUsername(parsed.data.username);
  const signInRes = await signIn(username, parsed.data.password);
  if (!signInRes.ok) throw new UnauthorizedError(LOGIN_INVALID_MESSAGE);

  // Read the new session back using the cookies better-auth just created.
  const cookieHeader = signInRes.headers
    .getSetCookie()
    .map((c) => c.split(";")[0])
    .join("; ");

  const sessionResult = await getSessionFromHeaders(new Headers({ cookie: cookieHeader }));
  if (!sessionResult) throw new AppError(500, "Không thể tạo phiên đăng nhập");

  // Password was correct but the account is locked: drop the session just created.
  if (await isUserLocked(sessionResult.user.id, sessionResult.user.status)) {
    throw new ForbiddenError(LOGIN_LOCKED_MESSAGE);
  }

  await updateLastLogin(sessionResult.user.username ?? username);

  const data: SessionInfo = {
    user: await buildAuthUser(sessionResult.user),
    session: { expiresAt: sessionResult.session.expiresAt },
  };

  copySetCookies(signInRes, res);
  res.json({ data });
});

authRouter.post("/logout", requireAuth, async (req, res) => {
  const signOutRes = await signOut(fromNodeHeaders(req.headers));
  copySetCookies(signOutRes, res);
  res.json({});
});

authRouter.get("/session", requireAuth, (req, res) => {
  const data: SessionInfo = {
    user: req.user,
    session: { expiresAt: req.session.expiresAt },
  };
  res.json({ data });
});

// UC 1.3 — the form calls this before showing its confirmation dialog.
authRouter.post("/change-password/validate", requireAuth, async (req, res) => {
  await validateChangePassword(req.user.id, req.body);
  res.json({ data: { valid: true } });
});

authRouter.post("/change-password", requireAuth, async (req, res) => {
  const input = await validateChangePassword(req.user.id, req.body);
  try {
    await auth.api.changePassword({
      body: {
        currentPassword: input.currentPassword,
        newPassword: input.newPassword,
        revokeOtherSessions: false,
      },
      headers: fromNodeHeaders(req.headers),
    });
  } catch {
    throw new BadRequestError("Không thể đổi mật khẩu");
  }
  await withAuditLog(db, req.user.id, "CHANGE_PASSWORD", "auth_user", req.user.id);
  res.json({ message: "Đổi mật khẩu thành công" });
});
