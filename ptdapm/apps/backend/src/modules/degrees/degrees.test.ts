import { eq } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { db } from "../../db";
import { employeeDegrees, employees } from "../../db/schema";
import { extractCookies, sendRequest, signIn } from "../../test/helpers";

async function requestAs(
  username: string,
  password: string,
  method: string,
  path: string,
  body?: unknown,
) {
  const signInRes = await signIn(username, password);
  const cookies = extractCookies(signInRes);
  return sendRequest(method, path, { cookies, body });
}

async function tccbRequest(method: string, path: string, body?: unknown) {
  return requestAs("tccb_user", "tccb1234", method, path, body);
}

let testEmployeeId: string;
const createdIds: string[] = [];

beforeAll(async () => {
  const inserted = await db
    .insert(employees)
    .values({
      fullName: "Test Degree Employee",
      dob: "1990-01-01",
      gender: "NAM",
      nationalId: `DG_EMP_${Date.now()}`,
      address: "123 Test St",
      email: `deg.test.${Date.now()}@example.com`,
      phone: "0901234567",
    })
    .returning({ id: employees.id });
  testEmployeeId = (inserted[0] as { id: string }).id;
});

afterAll(async () => {
  for (const id of createdIds) {
    await db.delete(employeeDegrees).where(eq(employeeDegrees.id, id));
  }
  if (testEmployeeId) {
    await db.delete(employees).where(eq(employees.id, testEmployeeId));
  }
});

const BASE = () => `/api/employees/${testEmployeeId}/degrees`;

describe("RBAC — Degrees role guards", () => {
  test("TCCB can list degrees (200)", async () => {
    const res = await tccbRequest("GET", BASE());
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.items).toBeInstanceOf(Array);
  });

  test("EMPLOYEE cannot list another employee's degrees (403)", async () => {
    const res = await requestAs("employee_user", "employee1234", "GET", BASE());
    expect(res.status).toBe(403);
  });

  test("EMPLOYEE cannot create degree (403)", async () => {
    const res = await requestAs("employee_user", "employee1234", "POST", BASE(), {
      degreeName: "Blocked",
      school: "Test",
    });
    expect(res.status).toBe(403);
  });

  test("TCKT cannot create degree (403)", async () => {
    const res = await requestAs("tckt_user", "tckt1234", "POST", BASE(), {
      degreeName: "Blocked",
      school: "Test",
    });
    expect(res.status).toBe(403);
  });
});

describe("CRUD — Degrees", () => {
  let degreeId: string;

  test("TCCB can create degree (200)", async () => {
    const res = await tccbRequest("POST", BASE(), {
      degreeName: "Cử nhân CNTT",
      school: "Đại học Bách Khoa",
    });
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.degreeName).toBe("Cử nhân CNTT");
    expect(body.data.school).toBe("Đại học Bách Khoa");
    degreeId = body.data.id;
    createdIds.push(degreeId);
  });

  test("TCCB can create a second degree (200)", async () => {
    const res = await requestAs("tccb_user", "tccb1234", "POST", BASE(), {
      degreeName: "Thạc sĩ Kinh tế",
      school: "Đại học Kinh tế",
    });
    expect(res.status).toBe(200);
    const body = res.body;
    createdIds.push(body.data.id);
  });

  test("list returns created degrees with pagination", async () => {
    const res = await tccbRequest("GET", BASE());
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.items.length).toBeGreaterThanOrEqual(2);
    expect(body.data.total).toBeGreaterThanOrEqual(2);
  });

  test("TCCB can update degree (200)", async () => {
    const res = await tccbRequest("PUT", `${BASE()}/${degreeId}`, {
      degreeName: "Cử nhân CNTT Updated",
    });
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.degreeName).toBe("Cử nhân CNTT Updated");
  });

  test("EMPLOYEE cannot update degree (403)", async () => {
    const res = await requestAs("employee_user", "employee1234", "PUT", `${BASE()}/${degreeId}`, {
      degreeName: "Should not work",
    });
    expect(res.status).toBe(403);
  });

  test("EMPLOYEE cannot delete degree (403)", async () => {
    const res = await requestAs("employee_user", "employee1234", "DELETE", `${BASE()}/${degreeId}`);
    expect(res.status).toBe(403);
  });

  test("TCCB can delete degree (200)", async () => {
    const res = await tccbRequest("DELETE", `${BASE()}/${degreeId}`);
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.id).toBe(degreeId);
    const idx = createdIds.indexOf(degreeId);
    if (idx > -1) createdIds.splice(idx, 1);
  });
});

describe("Validation — Degrees", () => {
  test("empty degreeName returns validation error", async () => {
    const res = await tccbRequest("POST", BASE(), {
      degreeName: "",
      school: "Test",
    });
    expect(res.status).toBeGreaterThanOrEqual(400);
  });

  test("empty school returns validation error", async () => {
    const res = await tccbRequest("POST", BASE(), {
      degreeName: "Test",
      school: "",
    });
    expect(res.status).toBeGreaterThanOrEqual(400);
  });
});
