import { rateLimit } from "express-rate-limit";

// Both limiters count requests per client IP (express-rate-limit's default key).
// app.ts sets `trust proxy` so the real IP is used behind nginx.

/** All endpoints except the health check: 100 requests per minute per IP. */
export const globalRateLimit = rateLimit({
  windowMs: 60_000,
  limit: 100,
  skip: (req) => req.path === "/",
  message: { error: "Too many requests, please try again later" },
});

/** POST /auth/login: 5 attempts per minute per IP (brute-force protection). */
export const loginRateLimit = rateLimit({
  windowMs: 60_000,
  limit: 5,
  message: { error: "Too many login attempts, please try again later" },
});
