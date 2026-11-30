// KIỂM THỬ TỰ ĐỘNG – UC 1.6: GHI NHẬN ĐÁNH GIÁ CHO NHÂN SỰ (Nguyễn Hồng Phúc)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.6_01 … TC_UC1.6_56.
import type { Page } from "@playwright/test";
import { sql } from "./support/db";
import { expect, expectMessage, expectMessageSoft, isoDate, loginTccb, test, typeDate } from "./support/fixtures";

type RewardData = {
  staffCode?: string;
  rewardType: string;
  rewardName: string;
  decisionOn: string;
  decisionNo: string;
  content: string;
  rewardAmount: string;
  visibleToEmployee?: boolean;
  visibleToTckt?: boolean;
};

const STD_REWARD: RewardData = {
  staffCode: "CB2026001",
  rewardType: "Khen thưởng vật chất",
  rewardName: "T".repeat(128),
  decisionOn: "15/05/2026",
  decisionNo: "1020/QĐ-ĐHTL-TCCB-KT-2026",
  content: "Hoàn thành xuất sắc nhiệm vụ năm học",
  rewardAmount: "1500000.50",
  visibleToEmployee: true,
  visibleToTckt: true,
};

const MSG = {
  staffEmpty: "Vui lòng nhập mã nhân sự",
  staffNotFound: "Không tìm thấy nhân sự",
  staffTerminated: "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc.",
  rewardNameEmpty: "Tên khen thưởng không được để trống",
  evalNameMax: "Tên đánh giá không được vượt quá 255 ký tự",
  decisionOnEmpty: "Ngày quyết định không được để trống",
  decisionOnInvalid: "Ngày quyết định không hợp lệ",
  decisionOnBeforeHired: "Ngày quyết định không được trước ngày tuyển dụng của nhân sự",
  decisionOnFuture: "Ngày quyết định không được sau ngày hiện tại",
  reasonEmpty: "Lý do không được để trống",
  actionFormEmpty: "Hình thức xử lý không được để trống",
  disciplineSuccess: "Ghi nhận kỷ luật thành công",
  rewardTypeEmpty: "Loại khen thưởng không được để trống",
  contentEmpty: "Nội dung không được để trống",
  decisionNoEmpty: "Số quyết định không được để trống",
  decisionNoMax: "Số quyết định không được vượt quá 50 ký tự",
  amountInvalid: "Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân",
  spiritualHasAmount: "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0",
  rewardSuccess: "Ghi nhận khen thưởng thành công",
};

async function evalCount(staffCode: string) {
  const [r] = await sql(
    `select count(*)::int n from employee_evaluations ev join employees e on e.id = ev.employee_id where e.staff_code = $1`,
    [staffCode],
  );
  return r.n as number;
}

async function latestEval(staffCode: string) {
  const [r] = await sql(
    `select ev.id, ev.eval_type, ev.reward_type, ev.reward_name, ev.decision_on::text decision_on,
            ev.decision_no, ev.content, ev.reward_amount::text reward_amount,
            ev.discipline_name, ev.reason, ev.action_form, ev.visible_to_employee, ev.visible_to_tckt
       from employee_evaluations ev join employees e on e.id = ev.employee_id
      where e.staff_code = $1 order by ev.created_at desc limit 1`,
    [staffCode],
  );
  return r ?? null;
}

async function seedEvaluationFixtures() {
  await sql(`delete from employee_evaluations where decision_no like '102/QĐ%' or decision_no like '1020/QĐ%' or decision_no like '010/QĐ%' or decision_no in ('1', '12') or reward_name in ('A', 'AB')`);
  // Bảo đảm CB2026001 có sẵn bản ghi QĐ 099/QĐ-KT-2026 (năm 2026) và 010/QĐ-KT-2025 (năm 2025) để kiểm tra trùng số QĐ
  await sql(
    `insert into employee_evaluations (employee_id, eval_type, reward_type, reward_name, decision_on, decision_no, content)
     select e.id, 'REWARD', 'Khen thưởng vật chất', 'Mẫu trùng năm 2026', '2026-02-01', '099/QĐ-KT-2026', 'Dữ liệu kiểm thử'
       from employees e where e.staff_code = 'CB2026001'
        and not exists (select 1 from employee_evaluations x where x.employee_id = e.id and x.decision_no = '099/QĐ-KT-2026')`,
  );
}

test.describe("UC 1.6 – Ghi nhận đánh giá cho nhân sự", () => {
  test.beforeEach(async ({ page }) => {
    await seedEvaluationFixtures();
    await loginTccb(page);
    await page.goto("/employees");
    await page.getByRole("button", { name: "Thêm đánh giá" }).click();
  });

  async function lookupStaff(page: Page, staffCode: string, evalType: "REWARD" | "DISCIPLINE" = "REWARD") {
    const dlg = page.getByRole("dialog", { name: "Thêm đánh giá khen thưởng / kỷ luật" });
    await dlg.locator("#evaluation-staff-code").fill(staffCode);
    await dlg.getByRole("radio", { name: evalType === "REWARD" ? "Khen thưởng" : "Kỷ luật" }).click();
    await dlg.getByRole("button", { name: "Tiếp tục" }).click();
  }

  async function fillReward(page: Page, d: RewardData) {
    const dlg = page.getByRole("dialog", { name: "Thêm khen thưởng" });
    await dlg.getByPlaceholder("Nhập loại khen thưởng").fill(d.rewardType);
    await dlg.getByPlaceholder("Nhập tên khen thưởng").fill(d.rewardName);
    await typeDate(dlg.locator('input[type="date"]'), d.decisionOn);
    await dlg.getByPlaceholder("Nhập số quyết định").fill(d.decisionNo);
    await dlg.getByPlaceholder("Nhập nội dung khen thưởng").fill(d.content);
    await dlg.getByPlaceholder("VD: 1000000 hoặc 1000000.00").fill(d.rewardAmount);
    return dlg;
  }

  async function submitRewardAndExpectError(page: Page, patch: Partial<RewardData>, msg: string) {
    const d = { ...STD_REWARD, ...patch };
    const before = await evalCount(d.staffCode ?? "CB2026001");
    await lookupStaff(page, d.staffCode ?? "CB2026001", "REWARD");
    const dlg = await fillReward(page, d);
    await dlg.getByRole("button", { name: "Lưu" }).click();
    await expectMessageSoft(page, msg);
    expect(await evalCount(d.staffCode ?? "CB2026001")).toBe(before);
  }

  test("TC_UC1.6_01 – Mã nhân sự để trống", async ({ page }) => {
    await lookupStaff(page, "");
    await expectMessage(page, MSG.staffEmpty);
    await expect(page.getByRole("dialog", { name: "Thêm khen thưởng" })).toHaveCount(0);
  });

  test("TC_UC1.6_02 – Mã nhân sự không tồn tại", async ({ page }) => {
    await lookupStaff(page, "CB999999");
    await expectMessage(page, MSG.staffNotFound);
    await expect(page.getByRole("dialog", { name: "Thêm khen thưởng" })).toHaveCount(0);
  });

  test("TC_UC1.6_03 – Nhân sự đã thôi việc", async ({ page }) => {
    await lookupStaff(page, "CB2025108");
    await expectMessage(page, MSG.staffTerminated);
    await expect(page.getByRole("dialog", { name: "Thêm khen thưởng" })).toHaveCount(0);
  });

  test("TC_UC1.6_04 – Nhấn Hủy trên biểu mẫu", async ({ page }) => {
    const before = await evalCount("CB2026001");
    await lookupStaff(page, "CB2026001", "REWARD");
    const dlg = await fillReward(page, STD_REWARD);
    await dlg.getByRole("button", { name: "Hủy" }).click();
    await expect(dlg).toHaveCount(0);
    expect(await evalCount("CB2026001")).toBe(before);
  });

  test("TC_UC1.6_05 – Tên khen thưởng để trống", async ({ page }) => submitRewardAndExpectError(page, { rewardName: "" }, MSG.rewardNameEmpty));
  test("TC_UC1.6_06 – Tên khen thưởng chỉ gồm khoảng trắng", async ({ page }) => submitRewardAndExpectError(page, { rewardName: "   " }, MSG.rewardNameEmpty));
  test("TC_UC1.6_07 – Tên khen thưởng 256 ký tự (max+)", async ({ page }) => submitRewardAndExpectError(page, { rewardName: "T".repeat(256) }, MSG.evalNameMax));
  test("TC_UC1.6_08 – Ngày quyết định để trống", async ({ page }) => submitRewardAndExpectError(page, { decisionOn: "" }, MSG.decisionOnEmpty));
  test("TC_UC1.6_09 – Ngày quyết định không có thật (31/02/2026)", async ({ page }) => submitRewardAndExpectError(page, { decisionOn: "31/02/2026" }, MSG.decisionOnInvalid));
  test("TC_UC1.6_10 – Ngày QĐ trước ngày tuyển dụng (min-)", async ({ page }) => submitRewardAndExpectError(page, { decisionOn: "31/08/2020" }, MSG.decisionOnBeforeHired));
  test("TC_UC1.6_11 – Ngày QĐ sau hôm nay (max+)", async ({ page }) => submitRewardAndExpectError(page, { decisionOn: "10/10/2026" }, MSG.decisionOnFuture));

  test("TC_UC1.6_12 – Kỷ luật thiếu Lý do", async ({ page }) => {
    const before = await evalCount("CB2026001");
    await lookupStaff(page, "CB2026001", "DISCIPLINE");
    const dlg = page.getByRole("dialog", { name: "Thêm kỷ luật" });
    await dlg.getByPlaceholder("Nhập loại kỷ luật").fill("Kỷ luật hành chính");
    await dlg.getByPlaceholder("Nhập tên kỷ luật").fill("Vi phạm quy chế");
    await typeDate(dlg.locator('input[type="date"]'), "15/05/2026");
    await dlg.getByPlaceholder("Nhập hình thức xử lý").fill("Khiển trách");
    await dlg.getByRole("button", { name: "Lưu" }).click();
    await expectMessageSoft(page, MSG.reasonEmpty);
    expect(await evalCount("CB2026001")).toBe(before);
  });

  test("TC_UC1.6_13 – Kỷ luật thiếu Hình thức xử lý", async ({ page }) => {
    const before = await evalCount("CB2026001");
    await lookupStaff(page, "CB2026001", "DISCIPLINE");
    const dlg = page.getByRole("dialog", { name: "Thêm kỷ luật" });
    await dlg.getByPlaceholder("Nhập loại kỷ luật").fill("Kỷ luật hành chính");
    await dlg.getByPlaceholder("Nhập tên kỷ luật").fill("Vi phạm quy chế");
    await typeDate(dlg.locator('input[type="date"]'), "15/05/2026");
    await dlg.getByPlaceholder("Nhập lý do kỷ luật").fill("Đi muộn nhiều lần");
    await dlg.getByRole("button", { name: "Lưu" }).click();
    await expectMessageSoft(page, MSG.actionFormEmpty);
    expect(await evalCount("CB2026001")).toBe(before);
  });

  test("TC_UC1.6_14 – Ghi nhận kỷ luật thành công", async ({ page }) => {
    await lookupStaff(page, "CB2026001", "DISCIPLINE");
    const dlg = page.getByRole("dialog", { name: "Thêm kỷ luật" });
    await dlg.getByPlaceholder("Nhập loại kỷ luật").fill("Kỷ luật hành chính");
    await dlg.getByPlaceholder("Nhập tên kỷ luật").fill("Vi phạm quy chế");
    await typeDate(dlg.locator('input[type="date"]'), "15/05/2026");
    await dlg.getByPlaceholder("Nhập lý do kỷ luật").fill("Đi muộn nhiều lần");
    await dlg.getByPlaceholder("Nhập hình thức xử lý").fill("Khiển trách");
    await dlg.getByLabel("Hiển thị với Cán bộ/Giảng viên").uncheck();
    await dlg.getByLabel("Hiển thị với Phòng TCKT").uncheck();
    await dlg.getByRole("button", { name: "Lưu" }).click();
    await expectMessageSoft(page, MSG.disciplineSuccess);
    const row = await latestEval("CB2026001");
    expect(row?.eval_type).toBe("DISCIPLINE");
    expect(row?.visible_to_employee).toBe(false);
    expect(row?.visible_to_tckt).toBe(false);
  });

  test("TC_UC1.6_15 – Khen thưởng thiếu Loại khen thưởng", async ({ page }) => submitRewardAndExpectError(page, { rewardType: "" }, MSG.rewardTypeEmpty));
  test("TC_UC1.6_16 – Khen thưởng thiếu Nội dung", async ({ page }) => submitRewardAndExpectError(page, { content: "" }, MSG.contentEmpty));
  test("TC_UC1.6_17 – Số quyết định để trống", async ({ page }) => submitRewardAndExpectError(page, { decisionNo: "" }, MSG.decisionNoEmpty));
  test("TC_UC1.6_18 – Số quyết định 51 ký tự (max+)", async ({ page }) => submitRewardAndExpectError(page, { decisionNo: "1020/QĐ-ĐHTL-TCCB-KT-2026" + "X".repeat(26) }, MSG.decisionNoMax));
  test("TC_UC1.6_19 – Số tiền thưởng quá 2 chữ số thập phân", async ({ page }) => submitRewardAndExpectError(page, { rewardAmount: "1000.123" }, MSG.amountInvalid));
  test("TC_UC1.6_20 – Số tiền thưởng âm (min-)", async ({ page }) => submitRewardAndExpectError(page, { rewardAmount: "-0.01" }, MSG.amountInvalid));
  test("TC_UC1.6_21 – Khen thưởng tinh thần nhưng nhập tiền > 0", async ({ page }) => submitRewardAndExpectError(page, { rewardType: "Khen thưởng tinh thần", rewardAmount: "500000" }, MSG.spiritualHasAmount));

  test("TC_UC1.6_22 – Trùng Số QĐ cùng nhân sự cùng năm", async ({ page }) =>
    submitRewardAndExpectError(
      page,
      { decisionNo: "099/QĐ-KT-2026" },
      'Số quyết định "099/QĐ-KT-2026" đã tồn tại trong năm 2026. Vui lòng sử dụng số quyết định khác.',
    ));

  const successRewards: Array<[string, string, Partial<RewardData>]> = [
    ["TC_UC1.6_23", "Khen thưởng thành công – danh nghĩa", {}],
    ["TC_UC1.6_24", "Tên khen thưởng 1 ký tự (min)", { rewardName: "A" }],
    ["TC_UC1.6_25", "Tên khen thưởng 2 ký tự (min+)", { rewardName: "AB" }],
    ["TC_UC1.6_26", "Tên khen thưởng 254 ký tự (max-)", { rewardName: "T".repeat(254) }],
    ["TC_UC1.6_27", "Tên khen thưởng 255 ký tự (max)", { rewardName: "T".repeat(255) }],
    ["TC_UC1.6_28", "Ngày QĐ đúng ngày tuyển dụng (min)", { decisionOn: "01/09/2020", decisionNo: "102/QĐ-KT-2020" }],
    ["TC_UC1.6_29", "Ngày QĐ sau ngày tuyển dụng 1 ngày (min+)", { decisionOn: "02/09/2020", decisionNo: "103/QĐ-KT-2020" }],
    ["TC_UC1.6_30", "Ngày QĐ hôm qua (max-)", { decisionOn: "08/10/2026" }],
    ["TC_UC1.6_31", "Ngày QĐ hôm nay (max)", { decisionOn: "09/10/2026" }],
    ["TC_UC1.6_32", "Số QĐ 1 ký tự (min)", { decisionNo: "1" }],
    ["TC_UC1.6_33", "Số QĐ 2 ký tự (min+)", { decisionNo: "12" }],
    ["TC_UC1.6_34", "Số QĐ 49 ký tự (max-)", { decisionNo: "1020/QĐ-ĐHTL-TCCB-KT-2026" + "X".repeat(24) }],
    ["TC_UC1.6_35", "Số QĐ 50 ký tự (max)", { decisionNo: "1020/QĐ-ĐHTL-TCCB-KT-2026" + "X".repeat(25) }],
    ["TC_UC1.6_36", "Trùng Số QĐ cũ cùng nhân sự nhưng khác năm", { decisionNo: "010/QĐ-KT-2025", decisionOn: "15/05/2026" }],
    ["TC_UC1.6_37", "Trùng Số QĐ cùng năm nhưng khác nhân sự", { decisionNo: "200/QĐ-KT-2026" }],
    ["TC_UC1.6_38", "Số tiền thưởng để trống", { rewardAmount: "" }],
    ["TC_UC1.6_39", "Số tiền thưởng bằng 0 (min)", { rewardAmount: "0" }],
    ["TC_UC1.6_40", "Số tiền thưởng bằng 0.01 (min+)", { rewardAmount: "0.01" }],
    ["TC_UC1.6_41", "Khen thưởng tinh thần không nhập tiền", { rewardType: "Khen thưởng tinh thần", rewardAmount: "" }],
  ];

  for (const [id, title, patch] of successRewards) {
    test(`${id} – ${title}`, async ({ page }) => {
      const d = { ...STD_REWARD, ...patch };
      await lookupStaff(page, d.staffCode ?? "CB2026001", "REWARD");
      const dlg = await fillReward(page, d);
      await dlg.getByRole("button", { name: "Lưu" }).click();
      await expectMessageSoft(page, MSG.rewardSuccess);
      const row = await latestEval("CB2026001");
      expect(row?.reward_name).toBe(d.rewardName);
      expect(row?.decision_no).toBe(d.decisionNo);
      expect(row?.decision_on).toBe(isoDate(d.decisionOn));
    });
  }

  test("TC_UC1.6_42 – Nhấn \"Hủy\" ở bước tra cứu", async ({ page }) => {
    const before = await evalCount("CB2026001");
    const dlg = page.getByRole("dialog", { name: "Thêm đánh giá khen thưởng / kỷ luật" });
    await dlg.locator("#evaluation-staff-code").fill("CB2026001");
    await dlg.getByRole("radio", { name: "Khen thưởng" }).click();
    await dlg.getByRole("button", { name: "Hủy" }).click();
    await expect(dlg).toHaveCount(0);
    await expect(page.getByRole("dialog", { name: "Thêm khen thưởng" })).toHaveCount(0);
    expect(await evalCount("CB2026001")).toBe(before);
  });

  // Bộ chuẩn Kỷ luật (như TC_UC1.6_14)
  const STD_DISCIPLINE = {
    type: "Kỷ luật hành chính",
    name: "Vi phạm quy chế",
    decisionOn: "15/05/2026",
    reason: "Đi muộn nhiều lần",
    actionForm: "Khiển trách",
  };
  type DisciplineData = typeof STD_DISCIPLINE;

  async function submitDiscipline(page: Page, patch: Partial<DisciplineData>) {
    const d = { ...STD_DISCIPLINE, ...patch };
    await lookupStaff(page, "CB2026001", "DISCIPLINE");
    const dlg = page.getByRole("dialog", { name: "Thêm kỷ luật" });
    await dlg.getByPlaceholder("Nhập loại kỷ luật").fill(d.type);
    await dlg.getByPlaceholder("Nhập tên kỷ luật").fill(d.name);
    await typeDate(dlg.locator('input[type="date"]'), d.decisionOn);
    await dlg.getByPlaceholder("Nhập lý do kỷ luật").fill(d.reason);
    await dlg.getByPlaceholder("Nhập hình thức xử lý").fill(d.actionForm);
    await dlg.getByRole("button", { name: "Lưu" }).click();
  }

  async function disciplineRejected(page: Page, patch: Partial<DisciplineData>, msg: string) {
    const before = await evalCount("CB2026001");
    await submitDiscipline(page, patch);
    await expectMessageSoft(page, msg);
    expect(await evalCount("CB2026001")).toBe(before);
  }

  /** Ngày mai (dd/mm/yyyy) – biên max+ của "không sau hôm nay" tính theo ngày chạy. */
  const tomorrow = () => {
    const t = new Date(Date.now() + 86_400_000);
    return `${String(t.getDate()).padStart(2, "0")}/${String(t.getMonth() + 1).padStart(2, "0")}/${t.getFullYear()}`;
  };

  test("TC_UC1.6_43 – Kỷ luật – Tên kỷ luật để trống", async ({ page }) =>
    disciplineRejected(page, { name: "" }, "Tên kỷ luật không được để trống"));
  test("TC_UC1.6_44 – Kỷ luật – Ngày QĐ sau hôm nay (max+)", async ({ page }) =>
    disciplineRejected(page, { decisionOn: tomorrow() }, MSG.decisionOnFuture));
  test("TC_UC1.6_45 – Kỷ luật thiếu Loại kỷ luật", async ({ page }) =>
    disciplineRejected(page, { type: "" }, "Loại kỷ luật không được để trống"));
  test("TC_UC1.6_46 – Hình thức xử lý 256 ký tự (max+)", async ({ page }) =>
    disciplineRejected(page, { actionForm: "H".repeat(256) }, "Hình thức xử lý không được vượt quá 255 ký tự"));

  const successDisciplines: Array<[string, string, string]> = [
    ["TC_UC1.6_47", "Hình thức xử lý 1 ký tự (min)", "K"],
    ["TC_UC1.6_48", "Hình thức xử lý 2 ký tự (min+)", "KT"],
    ["TC_UC1.6_49", "Hình thức xử lý 254 ký tự (max-)", "H".repeat(254)],
    ["TC_UC1.6_50", "Hình thức xử lý 255 ký tự (max)", "H".repeat(255)],
  ];
  for (const [id, title, actionForm] of successDisciplines) {
    test(`${id} – ${title}`, async ({ page }) => {
      const before = await evalCount("CB2026001");
      await submitDiscipline(page, { actionForm });
      await expectMessageSoft(page, MSG.disciplineSuccess);
      expect(await evalCount("CB2026001")).toBe(before + 1);
      const row = await latestEval("CB2026001");
      expect(row?.eval_type).toBe("DISCIPLINE");
      expect(row?.action_form, "lưu đủ, không bị cắt").toBe(actionForm);
    });
  }

  test("TC_UC1.6_51 – Số quyết định chỉ gồm khoảng trắng", async ({ page }) => submitRewardAndExpectError(page, { decisionNo: "   " }, MSG.decisionNoEmpty));
  test("TC_UC1.6_52 – Số tiền thưởng không phải là số", async ({ page }) => submitRewardAndExpectError(page, { rewardAmount: "abc" }, MSG.amountInvalid));
  test("TC_UC1.6_53 – Khen thưởng tinh thần, tiền 0.01 (biên RB5)", async ({ page }) =>
    submitRewardAndExpectError(page, { rewardType: "Khen thưởng tinh thần", rewardAmount: "0.01" }, MSG.spiritualHasAmount));
  test("TC_UC1.6_54 – Ngày QĐ 29/02 năm không nhuận", async ({ page }) => submitRewardAndExpectError(page, { decisionOn: "29/02/2026" }, MSG.decisionOnInvalid));

  const successRewards2: Array<[string, string, Partial<RewardData>]> = [
    ["TC_UC1.6_55", "Ngày QĐ 29/02 năm nhuận", { decisionOn: "29/02/2024" }],
    ["TC_UC1.6_56", "Khen thưởng tinh thần, tiền 0 (biên RB5)", { rewardType: "Khen thưởng tinh thần", rewardAmount: "0" }],
  ];
  for (const [id, title, patch] of successRewards2) {
    test(`${id} – ${title}`, async ({ page }) => {
      const d = { ...STD_REWARD, ...patch };
      await lookupStaff(page, "CB2026001", "REWARD");
      const dlg = await fillReward(page, d);
      await dlg.getByRole("button", { name: "Lưu" }).click();
      await expectMessageSoft(page, MSG.rewardSuccess);
      const row = await latestEval("CB2026001");
      expect(row?.decision_on).toBe(isoDate(d.decisionOn));
      expect(row?.reward_type).toBe(d.rewardType);
      expect(Number(row?.reward_amount)).toBe(Number(d.rewardAmount));
    });
  }
});
