import { eq } from "drizzle-orm";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { db } from "../../../db";
import { allowanceTypes } from "../../../db/schema";
import { app, extractCookies, sendRequest, signIn } from "../../../test/helpers";

async function adminRequest(method: string, path: string, body?: unknown) {
  const signInRes = await signIn("admin", "admin123");
  const cookies = extractCookies(signInRes);
  return sendRequest(method, path, { cookies, body });
}

let createdAllowanceTypeId: string;
const suffix = Date.now();

afterAll(async () => {
  if (createdAllowanceTypeId) {
    await db.delete(allowanceTypes).where(eq(allowanceTypes.id, createdAllowanceTypeId));
  }
});

// ── RBAC ──────────────────────────────────────────────────────────────────

describe("RBAC — ADMIN/TCCB only", () => {
  test("unauthenticated request → 401", async () => {
    const res = await request(app).get("/api/config/allowance-types");
    expect(res.status).toBe(401);
  });

  test("EMPLOYEE role cannot create → 403", async () => {
    const signInRes = await signIn("employee_user", "employee1234");
    const cookies = extractCookies(signInRes);
    const res = await request(app)
      .post("/api/config/allowance-types")
      .set("Cookie", cookies)
      .send({ allowanceName: "Test", defaultAmount: 1000 });
    expect(res.status).toBe(403);
  });
});

// ── GET /api/config/allowance-types — List ──────────────────────────────

describe("GET /api/config/allowance-types — List", () => {
  test("returns paginated list with correct shape", async () => {
    const res = await adminRequest("GET", "/api/config/allowance-types");
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data).toBeDefined();
    expect(body.data.items).toBeInstanceOf(Array);
    expect(typeof body.data.total).toBe("number");
    expect(typeof body.data.page).toBe("number");
    expect(typeof body.data.pageSize).toBe("number");
  });

  test("pagination works (pageSize=1)", async () => {
    const res = await adminRequest("GET", "/api/config/allowance-types?pageSize=1&page=1");
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.items.length).toBeLessThanOrEqual(1);
  });

  test("search by allowanceName filters results", async () => {
    const res = await adminRequest("GET", "/api/config/allowance-types?search=nonexistent_xyz");
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.items.length).toBe(0);
  });
});

// ── GET /api/config/allowance-types/dropdown ────────────────────────────

describe("GET /api/config/allowance-types/dropdown", () => {
  test("returns dropdown list", async () => {
    const res = await adminRequest("GET", "/api/config/allowance-types/dropdown");
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data).toBeInstanceOf(Array);
  });
});

// ── POST /api/config/allowance-types — Create ───────────────────────────

describe("POST /api/config/allowance-types — Create", () => {
  test("valid data creates allowance type", async () => {
    const res = await adminRequest("POST", "/api/config/allowance-types", {
      allowanceName: `Phụ cấp test ${suffix}`,
      defaultAmount: 1250000,
      description: "Mô tả phụ cấp test",
      calcMethod: "Tính theo tháng",
    });
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data).toBeDefined();
    expect(body.data.id).toBeTypeOf("string");
    expect(body.data.allowanceName).toBe(`Phụ cấp test ${suffix}`);
    expect(body.data.defaultAmount).toBe("1250000.00");
    expect(body.data.status).toBe("active");
    createdAllowanceTypeId = body.data.id;
  });

  test("duplicate allowanceName → 409", async () => {
    const res = await adminRequest("POST", "/api/config/allowance-types", {
      allowanceName: `Phụ cấp test ${suffix}`,
      defaultAmount: 1250000,
    });
    expect(res.status).toBe(409);
  });

  test("missing required fields → error", async () => {
    const res = await adminRequest("POST", "/api/config/allowance-types", {});
    expect(res.status).toBeGreaterThanOrEqual(400);
  });
});

// ── GET /api/config/allowance-types/:id — Get by ID ─────────────────────

describe("GET /api/config/allowance-types/:id — Get by ID", () => {
  test("valid ID returns detail", async () => {
    const res = await adminRequest("GET", `/api/config/allowance-types/${createdAllowanceTypeId}`);
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.id).toBe(createdAllowanceTypeId);
  });

  test("non-existent UUID → 404", async () => {
    const res = await adminRequest(
      "GET",
      "/api/config/allowance-types/00000000-0000-0000-0000-000000000000",
    );
    expect(res.status).toBe(404);
  });

  test("invalid format → 400", async () => {
    const res = await adminRequest("GET", "/api/config/allowance-types/not-a-uuid");
    expect(res.status).toBe(400);
  });
});

// ── PUT /api/config/allowance-types/:id — Update ────────────────────────

describe("PUT /api/config/allowance-types/:id — Update", () => {
  test("update description succeeds", async () => {
    const res = await adminRequest("PUT", `/api/config/allowance-types/${createdAllowanceTypeId}`, {
      description: "Mô tả mới",
      defaultAmount: 1500000,
    });
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.description).toBe("Mô tả mới");
    expect(body.data.defaultAmount).toBe("1500000.00");
  });

  test("toggle status to inactive succeeds", async () => {
    const res = await adminRequest("PUT", `/api/config/allowance-types/${createdAllowanceTypeId}`, {
      status: "inactive",
    });
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.status).toBe("inactive");
  });

  test("cannot edit inactive type (without status field) → 400", async () => {
    const res = await adminRequest("PUT", `/api/config/allowance-types/${createdAllowanceTypeId}`, {
      description: "Should fail",
    });
    expect(res.status).toBe(400);
  });

  test("toggle status back to active succeeds", async () => {
    const res = await adminRequest("PUT", `/api/config/allowance-types/${createdAllowanceTypeId}`, {
      status: "active",
    });
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.status).toBe("active");
  });

  test("non-existent type → 404", async () => {
    const res = await adminRequest(
      "PUT",
      "/api/config/allowance-types/00000000-0000-0000-0000-000000000000",
      { description: "Nope" },
    );
    expect(res.status).toBe(404);
  });
});
