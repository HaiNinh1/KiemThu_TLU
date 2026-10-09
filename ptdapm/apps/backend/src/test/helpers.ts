import request from "supertest";
import type { Response } from "supertest";
import { createApp } from "../app";

// One Express app shared by the tests. Rate limiting is off because tests log in many times a minute.
export const app = createApp({ rateLimit: false });

type Method = "get" | "post" | "put" | "patch" | "delete";

/** Sends a request to the test app, optionally with a Cookie header and a JSON body. */
export function sendRequest(
  method: string,
  path: string,
  options: { cookies?: string; body?: unknown } = {},
) {
  const methodName = method.toLowerCase() as Method;
  let req = request(app)[methodName](path);
  if (options.cookies) req = req.set("Cookie", options.cookies);
  if (options.body !== undefined) req = req.send(options.body as object);
  return req;
}

/** POST /auth/login. The session cookie is in the response's Set-Cookie header. */
export function signIn(username: string, password: string) {
  return sendRequest("POST", "/auth/login", { body: { username, password } });
}

/** Turns a response's Set-Cookie headers into a Cookie header value for the next request. */
export function extractCookies(res: Response): string {
  return getSetCookies(res)
    .map((c) => c.split(";")[0])
    .join("; ");
}

/** All Set-Cookie headers of a response (empty array when there are none). */
export function getSetCookies(res: Response): string[] {
  const header = res.headers["set-cookie"] as string[] | string | undefined;
  if (!header) return [];
  return Array.isArray(header) ? header : [header];
}

/** Logs in and returns the Cookie header value for that user. */
export async function loginCookies(username: string, password: string): Promise<string> {
  return extractCookies(await signIn(username, password));
}
