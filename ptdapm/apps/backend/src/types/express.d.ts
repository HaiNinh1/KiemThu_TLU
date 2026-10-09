import type { AuthUser } from "@hrms/shared";
import type { auth } from "../common/auth";

type AuthSession = typeof auth.$Infer.Session.session;

// Extra fields our middleware puts on every Express request.
declare global {
  namespace Express {
    interface Request {
      /** Logged-in user. Set by `requireAuth`, so only use it on routes that have it. */
      user: AuthUser;
      /** better-auth session row. Set by `requireAuth`. */
      session: AuthSession;
    }
  }
}
