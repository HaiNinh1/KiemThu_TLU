import { eq, inArray } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { db } from "../../db";
import { employees } from "../../db/schema";
import { auditLogs } from "../../db/schema/audit";
import { employeeEvaluations } from "../../db/schema/evaluations";
import { loginCookies, sendRequest } from "../../test/helpers";

// UC 1.40 — Ghi nhận đánh giá (khen thưởng / kỷ luật).

const suffix = `${Date.now()}`.slice(-8);
let tccbCookies: string;
let working: { id: string; staffCode: string };
let resigned: { id: string; staffCode: string };

async function insertEmployee(tag: string, workStatus: "working" | "terminated") {
  const [row] = await db
    .insert(employees)
    .values({
      staffCode: `EV${tag}${suffix}`,
      fullName: `Evaluation ${tag}`,
      dob: "1990-01-01",
      gender: "NAM",
      nationalId: `7${tag === "W" ? 1 : 2}${suffix}00`,
      address: "175 Tây Sơn",
      email: `eval.${tag}.${suffix}@example.com`,
      phone: "0901234567",
      workStatus,
    })
    .returning({ id: employees.id, staffCode: employees.staffCode });
  return row!;
}

const reward = {
  evalType: "REWARD",
  rewardType: "Giấy khen",
  rewardName: "Giấy khen hoàn thành xuất sắc nhiệm vụ năm học 2025-2026",
  decisionOn: "2026-09-15",
  decisionNo: `210/QĐ-ĐHTL-${suffix}`,
  content: "Hoàn thành xuất sắc nhiệm vụ giảng dạy",
  rewardAmount: "2000000",
};

const discipline = {
  evalType: "DISCIPLINE",
  disciplineType: "Kỷ luật lao động",
  disciplineName: "Vi phạm nội quy giờ giấc",
  decisionOn: "2026-09-20",
  reason: "Nghỉ không phép 3 ngày",
  actionForm: "Khiển trách",
};

function post(employeeId: string, body: unknown, cookies = tccbCookies) {
  return sendRequest("POST", `/api/employees/${employeeId}/evaluations`, { cookies, body });
}

beforeAll(async () => {
  tccbCookies = await loginCookies("tccb_user", "tccb1234");
  working = await insertEmployee("W", "working");
  resigned = await insertEmployee("R", "terminated");
});

afterAll(async () => {
  const ids = [working?.id, resigned?.id].filter(Boolean) as string[];
  const evals = await db
    .select({ id: employeeEvaluations.id })
    .from(employeeEvaluations)
    .where(inArray(employeeEvaluations.employeeId, ids));
  if (evals.length > 0) {
    await db.delete(auditLogs).where(
      inArray(
        auditLogs.entityId,
        evals.map((e) => e.id),
      ),
    );
  }
  await db.delete(employees).where(inArray(employees.id, ids));
});

describe("UC 1.40 — lookup by staff code", () => {
  test("known code returns the employee", async () => {
    const res = await sendRequest("GET", `/api/employees/by-code/${working.staffCode}`, {
      cookies: tccbCookies,
    });
    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe(working.id);
    expect(res.body.data.workStatus).toBe("working");
  });

  test("TC_UC1.40_04: unknown code CB9999999 → 404", async () => {
    const res = await sendRequest("GET", "/api/employees/by-code/CB9999999", {
      cookies: tccbCookies,
    });
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Không tìm thấy nhân sự");
  });
});

describe("UC 1.40 — POST /api/employees/:id/evaluations", () => {
  test("TC_UC1.40_01: reward with and without bonus amount is saved and audited", async () => {
    const res = await post(working.id, reward);
    expect(res.status).toBe(200);
    expect(res.body.data.rewardName).toBe(reward.rewardName);
    expect(res.body.data.rewardAmount).toBe("2000000.00");

    const audit = await db.select().from(auditLogs).where(eq(auditLogs.entityId, res.body.data.id));
    expect(audit.some((a) => a.action === "CREATE")).toBe(true);

    const noAmount = await post(working.id, {
      ...reward,
      rewardName: "Giấy khen phong trào thi đua",
      decisionNo: `205/QĐ-ĐHTL-${suffix}`,
      rewardAmount: "",
    });
    expect(noAmount.status).toBe(200);
    expect(noAmount.body.data.rewardAmount).toBeNull();
  });

  test("TC_UC1.40_02: discipline is saved without a decision number", async () => {
    const res = await post(working.id, { ...discipline, decisionNo: "should-be-dropped" });
    expect(res.status).toBe(200);
    expect(res.body.data.actionForm).toBe("Khiển trách");
    expect(res.body.data.reason).toBe("Nghỉ không phép 3 ngày");
    expect(res.body.data.decisionNo).toBeNull();
  });

  test("TC_UC1.40_03: missing reward name / discipline reason → 400, nothing saved", async () => {
    const before = await db
      .select({ id: employeeEvaluations.id })
      .from(employeeEvaluations)
      .where(eq(employeeEvaluations.employeeId, working.id));

    const r1 = await post(working.id, { ...reward, rewardName: "", decisionNo: "x-1" });
    expect(r1.status).toBe(400);
    expect(r1.body.fields.rewardName).toBeTruthy();

    const r2 = await post(working.id, { ...discipline, reason: "" });
    expect(r2.status).toBe(400);
    expect(r2.body.fields.reason).toBeTruthy();

    const r3 = await post(working.id, { ...reward, content: "", decisionNo: "x-2" });
    expect(r3.status).toBe(400);
    expect(r3.body.fields.content).toBeTruthy();

    const after = await db
      .select({ id: employeeEvaluations.id })
      .from(employeeEvaluations)
      .where(eq(employeeEvaluations.employeeId, working.id));
    expect(after).toHaveLength(before.length);
  });

  test("TC_UC1.40_05: resigned employee → E4 message", async () => {
    const res = await post(resigned.id, { ...reward, decisionNo: `999/${suffix}` });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Không thể ghi nhận đánh giá cho nhân sự đã thôi việc.");
  });

  test("only TCCB may record evaluations (ADMIN/TCKT 403)", async () => {
    const admin = await post(working.id, discipline, await loginCookies("admin", "admin123"));
    expect(admin.status).toBe(403);
    const tckt = await post(working.id, discipline, await loginCookies("tckt_user", "tckt1234"));
    expect(tckt.status).toBe(403);
  });
});

describe("Fix: UC 1.40 — decision number per year, unknown employee", () => {
  test("Fix: duplicate decision number in the same year → 400; other year accepted", async () => {
    const decisionNo = `FIX/QĐ-${suffix}`;
    const first = await post(working.id, { ...reward, decisionNo, decisionOn: "2026-01-01" });
    expect(first.status).toBe(200);

    const dup = await post(working.id, { ...reward, decisionNo, decisionOn: "2026-12-31" });
    expect(dup.status).toBe(400);
    expect(dup.body.error).toBe(
      `Số quyết định "${decisionNo}" đã tồn tại trong năm 2026. Vui lòng sử dụng số quyết định khác.`,
    );

    const otherYear = await post(working.id, { ...reward, decisionNo, decisionOn: "2025-12-31" });
    expect(otherYear.status).toBe(200);
  });

  test("Fix: group reward — same decision number, same year for two employees → both accepted", async () => {
    const [colleague] = await db
      .insert(employees)
      .values({
        staffCode: `EVG${suffix}`,
        fullName: "Evaluation G",
        dob: "1990-01-01",
        gender: "NAM",
        nationalId: `73${suffix}00`,
        address: "175 Tây Sơn",
        email: `eval.G.${suffix}@example.com`,
        phone: "0901234567",
        workStatus: "working",
      })
      .returning({ id: employees.id });
    try {
      const decisionNo = `GROUP/QĐ-${suffix}`;
      const a = await post(working.id, { ...reward, decisionNo, decisionOn: "2026-05-19" });
      expect(a.status).toBe(200);
      const b = await post(colleague!.id, { ...reward, decisionNo, decisionOn: "2026-05-19" });
      expect(b.status).toBe(200);

      const again = await post(working.id, { ...reward, decisionNo, decisionOn: "2026-06-01" });
      expect(again.status).toBe(400);
    } finally {
      const evals = await db
        .select({ id: employeeEvaluations.id })
        .from(employeeEvaluations)
        .where(eq(employeeEvaluations.employeeId, colleague!.id));
      if (evals.length > 0) {
        await db.delete(auditLogs).where(
          inArray(
            auditLogs.entityId,
            evals.map((e) => e.id),
          ),
        );
      }
      await db.delete(employees).where(eq(employees.id, colleague!.id));
    }
  });

  test("Fix: POST for a non-existent employee id → 404", async () => {
    const res = await post("00000000-0000-4000-8000-000000000000", reward);
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Không tìm thấy nhân sự");
  });
});
