import { eq } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { db } from "../../db";
import { employeePartyMemberships, employees } from "../../db/schema";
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
      fullName: "Test PartyMembership Employee",
      dob: "1990-01-01",
      gender: "NAM",
      nationalId: `PM_EMP_${Date.now()}`,
      address: "123 Test St",
      email: `pm.test.${Date.now()}@example.com`,
      phone: "0901234567",
    })
    .returning({ id: employees.id });
  testEmployeeId = (inserted[0] as { id: string }).id;
});

afterAll(async () => {
  for (const id of createdIds) {
    await db.delete(employeePartyMemberships).where(eq(employeePartyMemberships.id, id));
  }
  if (testEmployeeId) {
    await db.delete(employees).where(eq(employees.id, testEmployeeId));
  }
});

const BASE = () => `/api/employees/${testEmployeeId}/party-memberships`;

describe("RBAC — Party Memberships role guards", () => {
  test("TCCB can list party memberships (200)", async () => {
    const res = await tccbRequest("GET", BASE());
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.items).toBeInstanceOf(Array);
  });

  test("EMPLOYEE cannot list another employee's party memberships (403)", async () => {
    const res = await requestAs("employee_user", "employee1234", "GET", BASE());
    expect(res.status).toBe(403);
  });

  test("EMPLOYEE cannot create party membership (403)", async () => {
    const res = await requestAs("employee_user", "employee1234", "POST", BASE(), {
      organizationType: "DOAN",
      joinedOn: "2010-03-26",
      details: "Blocked",
    });
    expect(res.status).toBe(403);
  });

  test("TCKT cannot create party membership (403)", async () => {
    const res = await requestAs("tckt_user", "tckt1234", "POST", BASE(), {
      organizationType: "DOAN",
      joinedOn: "2010-03-26",
      details: "Blocked",
    });
    expect(res.status).toBe(403);
  });
});

describe("CRUD — Party Memberships", () => {
  let membershipId: string;

  test("TCCB can create DOAN membership (200)", async () => {
    const res = await tccbRequest("POST", BASE(), {
      organizationType: "DOAN",
      joinedOn: "2010-03-26",
      details: "Gia nhap Doan thanh nien",
    });
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.organizationType).toBe("DOAN");
    expect(body.data.joinedOn).toBe("2010-03-26");
    membershipId = body.data.id;
    createdIds.push(membershipId);
  });

  test("TCCB can create DANG membership (200)", async () => {
    const res = await requestAs("tccb_user", "tccb1234", "POST", BASE(), {
      organizationType: "DANG",
      joinedOn: "2015-07-01",
      details: "Ket nap Dang vien",
    });
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.organizationType).toBe("DANG");
    createdIds.push(body.data.id);
  });

  test("list returns created memberships with pagination", async () => {
    const res = await tccbRequest("GET", BASE());
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.items.length).toBeGreaterThanOrEqual(2);
    expect(body.data.total).toBeGreaterThanOrEqual(2);
  });

  test("TCCB can update party membership (200)", async () => {
    const res = await tccbRequest("PUT", `${BASE()}/${membershipId}`, {
      details: "Cap nhat chi tiet Doan",
    });
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.details).toBe("Cap nhat chi tiet Doan");
  });

  test("EMPLOYEE cannot update party membership (403)", async () => {
    const res = await requestAs(
      "employee_user",
      "employee1234",
      "PUT",
      `${BASE()}/${membershipId}`,
      { details: "Should not work" },
    );
    expect(res.status).toBe(403);
  });

  test("EMPLOYEE cannot delete party membership (403)", async () => {
    const res = await requestAs(
      "employee_user",
      "employee1234",
      "DELETE",
      `${BASE()}/${membershipId}`,
    );
    expect(res.status).toBe(403);
  });

  test("TCCB can delete party membership (200)", async () => {
    const res = await tccbRequest("DELETE", `${BASE()}/${membershipId}`);
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.id).toBe(membershipId);
    const idx = createdIds.indexOf(membershipId);
    if (idx > -1) createdIds.splice(idx, 1);
  });
});
