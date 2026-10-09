import request from "supertest";
import { describe, expect, test } from "vitest";
import { app, extractCookies, signIn } from "../../test/helpers";

async function adminRequest(method: string, path: string) {
  const signInRes = await signIn("admin", "admin123");
  const cookies = extractCookies(signInRes);
  return request(app).get(`${path}`).set("Cookie", cookies);
}

// ── RBAC ──────────────────────────────────────────────────────────────────

describe("RBAC — Auth required", () => {
  test("unauthenticated request → 401", async () => {
    const res = await request(app).get("/api/dashboard/statistics");
    expect(res.status).toBe(401);
  });
});

// ── GET /api/dashboard/statistics ───────────────────────────────────────

describe("GET /api/dashboard/statistics", () => {
  test("returns statistics with correct shape", async () => {
    const res = await adminRequest("GET", "/api/dashboard/statistics");
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data).toBeDefined();
    expect(typeof body.data.totalEmployees).toBe("number");
    expect(typeof body.data.totalOrgUnits).toBe("number");
    expect(body.data.byWorkStatus).toBeInstanceOf(Array);
    expect(body.data.byContractStatus).toBeInstanceOf(Array);
    expect(body.data.byOrgUnit).toBeInstanceOf(Array);
    expect(body.data.byGender).toBeInstanceOf(Array);
    expect(body.data.byEducationLevel).toBeInstanceOf(Array);
    expect(body.data.byAcademicRank).toBeInstanceOf(Array);
  });

  test("totalEmployees is non-negative", async () => {
    const res = await adminRequest("GET", "/api/dashboard/statistics");
    const body = res.body;
    expect(body.data.totalEmployees).toBeGreaterThanOrEqual(0);
  });

  test("totalOrgUnits is non-negative", async () => {
    const res = await adminRequest("GET", "/api/dashboard/statistics");
    const body = res.body;
    expect(body.data.totalOrgUnits).toBeGreaterThanOrEqual(0);
  });

  test("byWorkStatus entries have status and count", async () => {
    const res = await adminRequest("GET", "/api/dashboard/statistics");
    const body = res.body;
    for (const entry of body.data.byWorkStatus) {
      expect(entry.status).toBeTypeOf("string");
      expect(typeof entry.count).toBe("number");
    }
  });

  test("byGender entries have gender and count", async () => {
    const res = await adminRequest("GET", "/api/dashboard/statistics");
    const body = res.body;
    for (const entry of body.data.byGender) {
      expect(entry.gender).toBeTypeOf("string");
      expect(typeof entry.count).toBe("number");
    }
  });

  test("EMPLOYEE role can also access statistics", async () => {
    const signInRes = await signIn("employee_user", "employee1234");
    const cookies = extractCookies(signInRes);
    const res = await request(app).get("/api/dashboard/statistics").set("Cookie", cookies);
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data).toBeDefined();
    expect(typeof body.data.totalEmployees).toBe("number");
  });
});
