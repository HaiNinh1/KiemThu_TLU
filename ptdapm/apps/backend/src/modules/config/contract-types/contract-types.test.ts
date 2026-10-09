import { and, eq, inArray } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { db } from "../../../db";
import { auditLogs } from "../../../db/schema/audit";
import { contractTypes } from "../../../db/schema/contracts";
import { extractCookies, sendRequest, signIn } from "../../../test/helpers";

const suffix = Date.now();
const basePath = "/api/config/contract-types";
const createdIds: string[] = [];
let tccbCookies: string;
let employeeCookies: string;

const payload = (overrides: Record<string, unknown> = {}) => ({
  contractTypeName: `CT ${suffix} ${Math.random().toString(36).slice(2, 8)}`,
  minMonths: 12,
  maxMonths: 36,
  maxRenewals: 1,
  renewalGraceDays: 30,
  ...overrides,
});

beforeAll(async () => {
  tccbCookies = extractCookies(await signIn("tccb_user", "tccb1234"));
  employeeCookies = extractCookies(await signIn("employee_user", "employee1234"));
});

afterAll(async () => {
  if (createdIds.length === 0) return;
  await db.delete(auditLogs).where(inArray(auditLogs.entityId, createdIds));
  await db.delete(contractTypes).where(inArray(contractTypes.id, createdIds));
});

describe("Contract types — create / update validation", () => {
  test("min ≤ max months accepted (min = max too)", async () => {
    for (const body of [payload(), payload({ minMonths: 12, maxMonths: 12 })]) {
      const res = await sendRequest("POST", basePath, { cookies: tccbCookies, body });
      expect(res.status).toBe(200);
      createdIds.push(res.body.data.id);
    }
  });

  test("min > max months rejected on create and update", async () => {
    const res = await sendRequest("POST", basePath, {
      cookies: tccbCookies,
      body: payload({ minMonths: 37, maxMonths: 36 }),
    });
    expect(res.status).toBe(400);
    expect(res.body.fields.maxMonths).toBe("Số tháng tối thiểu không được lớn hơn số tháng tối đa");

    const upd = await sendRequest("PUT", `${basePath}/${createdIds[0]}`, {
      cookies: tccbCookies,
      body: payload({ minMonths: 40, maxMonths: 36 }),
    });
    expect(upd.status).toBe(400);
  });

  test("negative grace days rejected", async () => {
    const res = await sendRequest("POST", basePath, {
      cookies: tccbCookies,
      body: payload({ renewalGraceDays: -1 }),
    });
    expect(res.status).toBe(400);
    expect(res.body.fields.renewalGraceDays).toBeDefined();
  });
});

describe("UC 1.22 — status toggle", () => {
  test("T1: Đang sử dụng → Ngừng sử dụng, audited, hidden from dropdown", async () => {
    const id = createdIds[0] as string;
    const res = await sendRequest("PATCH", `${basePath}/${id}/status`, {
      cookies: tccbCookies,
      body: { status: "inactive" },
    });
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("inactive");

    const audits = await db
      .select()
      .from(auditLogs)
      .where(and(eq(auditLogs.entityId, id), eq(auditLogs.action, "UPDATE_STATUS")));
    expect(audits).toHaveLength(1);

    const dropdown = await sendRequest("GET", `${basePath}/dropdown?limit=100&search=${suffix}`, {
      cookies: tccbCookies,
    });
    expect(dropdown.body.data.map((o: { value: string }) => o.value)).not.toContain(id);
  });

  test("T2: Ngừng sử dụng → Đang sử dụng, back in dropdown", async () => {
    const id = createdIds[0] as string;
    const res = await sendRequest("PATCH", `${basePath}/${id}/status`, {
      cookies: tccbCookies,
      body: { status: "active" },
    });
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("active");
    const dropdown = await sendRequest("GET", `${basePath}/dropdown?limit=100&search=${suffix}`, {
      cookies: tccbCookies,
    });
    expect(dropdown.body.data.map((o: { value: string }) => o.value)).toContain(id);
  });

  test("Fix: setting the current status again → 400, no audit written", async () => {
    const id = createdIds[0] as string;
    const auditCount = async () =>
      (
        await db
          .select()
          .from(auditLogs)
          .where(and(eq(auditLogs.entityId, id), eq(auditLogs.action, "UPDATE_STATUS")))
      ).length;
    const before = await auditCount();
    const res = await sendRequest("PATCH", `${basePath}/${id}/status`, {
      cookies: tccbCookies,
      body: { status: "active" },
    });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Loại hợp đồng đã ở trạng thái này");
    expect(await auditCount()).toBe(before);
  });

  test("invalid status and non-TCCB roles are rejected", async () => {
    const id = createdIds[0] as string;
    const bad = await sendRequest("PATCH", `${basePath}/${id}/status`, {
      cookies: tccbCookies,
      body: { status: "deleted" },
    });
    expect(bad.status).toBe(400);
    const forbidden = await sendRequest("PATCH", `${basePath}/${id}/status`, {
      cookies: employeeCookies,
      body: { status: "inactive" },
    });
    expect(forbidden.status).toBe(403);
  });
});
