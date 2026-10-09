import { eq } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { db } from "../../db";
import { employeePreviousJobs, employees } from "../../db/schema";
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
      fullName: "Test PreviousJob Employee",
      dob: "1990-01-01",
      gender: "NAM",
      nationalId: `PJ_EMP_${Date.now()}`,
      address: "123 Test St",
      email: `pj.test.${Date.now()}@example.com`,
      phone: "0901234567",
    })
    .returning({ id: employees.id });
  testEmployeeId = (inserted[0] as { id: string }).id;
});

afterAll(async () => {
  for (const id of createdIds) {
    await db.delete(employeePreviousJobs).where(eq(employeePreviousJobs.id, id));
  }
  if (testEmployeeId) {
    await db.delete(employees).where(eq(employees.id, testEmployeeId));
  }
});

const BASE = () => `/api/employees/${testEmployeeId}/previous-jobs`;

describe("RBAC — Previous Jobs role guards", () => {
  test("TCCB can list previous jobs (200)", async () => {
    const res = await tccbRequest("GET", BASE());
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.items).toBeInstanceOf(Array);
  });

  test("EMPLOYEE cannot list another employee's previous jobs (403)", async () => {
    const res = await requestAs("employee_user", "employee1234", "GET", BASE());
    expect(res.status).toBe(403);
  });

  test("EMPLOYEE cannot create previous job (403)", async () => {
    const res = await requestAs("employee_user", "employee1234", "POST", BASE(), {
      workplace: "Blocked Corp",
      startedOn: "2015-01-01",
      endedOn: "2018-12-31",
    });
    expect(res.status).toBe(403);
  });

  test("TCKT cannot create previous job (403)", async () => {
    const res = await requestAs("tckt_user", "tckt1234", "POST", BASE(), {
      workplace: "Blocked Corp",
      startedOn: "2015-01-01",
      endedOn: "2018-12-31",
    });
    expect(res.status).toBe(403);
  });
});

describe("CRUD — Previous Jobs", () => {
  let jobId: string;

  test("TCCB can create previous job (200)", async () => {
    const res = await tccbRequest("POST", BASE(), {
      workplace: "Cong ty ABC",
      startedOn: "2015-01-01",
      endedOn: "2018-12-31",
      note: "Lam viec tai phong IT",
    });
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.workplace).toBe("Cong ty ABC");
    expect(body.data.startedOn).toBe("2015-01-01");
    expect(body.data.endedOn).toBe("2018-12-31");
    jobId = body.data.id;
    createdIds.push(jobId);
  });

  test("TCCB can create previous job (200)", async () => {
    const res = await requestAs("tccb_user", "tccb1234", "POST", BASE(), {
      workplace: "Dai hoc XYZ",
      startedOn: "2019-01-01",
      endedOn: "2022-06-30",
    });
    expect(res.status).toBe(200);
    const body = res.body;
    createdIds.push(body.data.id);
  });

  test("list returns created jobs with pagination", async () => {
    const res = await tccbRequest("GET", BASE());
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.items.length).toBeGreaterThanOrEqual(2);
    expect(body.data.total).toBeGreaterThanOrEqual(2);
  });

  test("TCCB can update previous job (200)", async () => {
    const res = await tccbRequest("PUT", `${BASE()}/${jobId}`, {
      workplace: "Cong ty ABC Updated",
      note: "Cap nhat ghi chu",
    });
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.workplace).toBe("Cong ty ABC Updated");
  });

  test("EMPLOYEE cannot update previous job (403)", async () => {
    const res = await requestAs("employee_user", "employee1234", "PUT", `${BASE()}/${jobId}`, {
      workplace: "Should not work",
    });
    expect(res.status).toBe(403);
  });

  test("EMPLOYEE cannot delete previous job (403)", async () => {
    const res = await requestAs("employee_user", "employee1234", "DELETE", `${BASE()}/${jobId}`);
    expect(res.status).toBe(403);
  });

  test("TCCB can delete previous job (200)", async () => {
    const res = await tccbRequest("DELETE", `${BASE()}/${jobId}`);
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.id).toBe(jobId);
    const idx = createdIds.indexOf(jobId);
    if (idx > -1) createdIds.splice(idx, 1);
  });
});

describe("Validation — Previous Jobs", () => {
  test("endedOn before startedOn returns validation error", async () => {
    const res = await tccbRequest("POST", BASE(), {
      workplace: "Invalid dates",
      startedOn: "2020-01-01",
      endedOn: "2019-01-01",
    });
    // The validate middleware rejects it with a Zod error → 400
    expect(res.status).toBeGreaterThanOrEqual(400);
  });
});
