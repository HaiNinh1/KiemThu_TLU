// KIỂM THỬ TỰ ĐỘNG – UC 1.33: ĐÁNH DẤU THÔI VIỆC NHÂN SỰ (Ngô Quang Tùng)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.33_01 … TC_UC1.33_33.
import type { Page } from "@playwright/test";
import { resetSampleStaff, staff } from "./support/employees";
import { expect, expectFeedbackMessage, expectMessage, invalidField, isoDate, loginTccb, pressButton, test, typeDate } from "./support/fixtures";
import { employeeId } from "./support/test-data";

const L = (n: number) => "L".repeat(n);
const T = (n: number) => "T".repeat(n);
/** Dữ liệu chuẩn. */
const STD = { staff: "CB2025108", date: "30/09/2026", reason: "Chuyển công tác theo nguyện vọng", liquidation: undefined as string | undefined };
const WARNING = "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn.";

const MSG = {
  already: "Nhân sự này đã được đánh dấu thôi việc trước đó.",
  dateEmpty: "Ngày thôi việc không được để trống",
  dateInvalid: "Ngày thôi việc không hợp lệ",
  reasonEmpty: "Lý do thôi việc không được để trống",
  reasonLong: "Lý do thôi việc không được quá 1000 ký tự",
  manager: "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc.",
  liquidationLong: "Lý do thanh lý hợp đồng không được quá 1000 ký tự",
  success: "Đánh dấu thôi việc thành công",
};

const dialog = (page: Page) => page.getByRole("dialog", { name: "Đánh dấu thôi việc" });
const liquidationField = (page: Page) => dialog(page).locator('textarea[name="contractLiquidationReason"]');

/** Bước 1: chọn "Đánh dấu thôi việc" ở nhân sự (nút trên trang hồ sơ nhân sự). */
async function openDialog(page: Page, code: string) {
  await page.goto(`/employees/${await employeeId(code)}`);
  await page.getByRole("button", { name: "Đánh dấu thôi việc" }).click();
  await expect(dialog(page)).toBeVisible();
}

/** Bước 2–3: nhập Ngày thôi việc, Lý do (và Lý do thanh lý nếu có), nhấn "Xác nhận". */
async function fillAndConfirm(page: Page, d: typeof STD) {
  await typeDate(dialog(page).locator('input[name="terminatedOn"]'), d.date);
  await dialog(page).locator('textarea[name="reason"]').fill(d.reason);
  if (d.liquidation !== undefined) await liquidationField(page).fill(d.liquidation);
  await pressButton(dialog(page).getByRole("button", { name: "Xác nhận" }));
}

async function expectUnchanged(code: string, before: Awaited<ReturnType<typeof staff>>) {
  expect(await staff(code), "trạng thái, đơn vị, hợp đồng, tài khoản không đổi").toEqual(before);
}

test.describe("UC 1.33 – Đánh dấu thôi việc nhân sự", () => {
  test.beforeEach(async ({ page }) => {
    await resetSampleStaff(); // CSDL mẫu, khôi phục trước mỗi ca
    await loginTccb(page);
  });

  test("TC_UC1.33_01 – Nhân sự đã thôi việc", async ({ page }) => {
    const before = await staff("CB2025105");
    await page.goto(`/employees/${await employeeId("CB2025105")}`);
    const btn = page.getByRole("button", { name: /Đánh dấu thôi việc|Đã thôi việc/ });
    await expect(btn).toBeVisible();
    if (await btn.isEnabled()) await btn.click();
    else {
      const title = await btn.getAttribute("title");
      test.info().annotations.push({
        type: "Ghi chú",
        description: `Nút "${(await btn.innerText()).trim()}" bị vô hiệu hóa; câu "${title}" chỉ nằm trong thuộc tính title của nút bị vô hiệu hóa (không nhận rê chuột nên không hiện ra)`,
      });
    }
    await expectMessage(page, MSG.already);
    await expect(dialog(page), "không mở hộp thoại").toBeHidden();
    await expectUnchanged("CB2025105", before);
  });

  test("TC_UC1.33_02 – Hủy trong hộp thoại", async ({ page }) => {
    const before = await staff(STD.staff);
    await openDialog(page, STD.staff);
    await typeDate(dialog(page).locator('input[name="terminatedOn"]'), STD.date);
    await dialog(page).locator('textarea[name="reason"]').fill(STD.reason);
    await dialog(page).getByRole("button", { name: "Hủy" }).click();
    await expect(page, "quay lại danh sách nhân sự").toHaveURL(/\/employees\/?(\?.*)?$/);
    await expectUnchanged(STD.staff, before);
    expect([before.work_status, before.unit, before.account]).toEqual(["working", "BMTH", "active"]);
  });

  const invalid: Array<[string, string, Partial<typeof STD>, string]> = [
    ["TC_UC1.33_03", "Ngày thôi việc để trống", { date: "" }, MSG.dateEmpty],
    ["TC_UC1.33_04", "Ngày thôi việc không có thật", { date: "31/09/2026" }, MSG.dateInvalid],
    ["TC_UC1.33_05", "Lý do thôi việc để trống (min-)", { reason: "" }, MSG.reasonEmpty],
    ["TC_UC1.33_06", "Lý do thôi việc chỉ gồm khoảng trắng", { reason: "   " }, MSG.reasonEmpty],
    ["TC_UC1.33_07", "Lý do thôi việc 1001 ký tự (max+)", { reason: L(1001) }, MSG.reasonLong],
    ["TC_UC1.33_08", "Nhân sự đang giữ chức vụ Trưởng khoa", { staff: "CB2025101", reason: "Nghỉ hưu" }, MSG.manager],
    ["TC_UC1.33_27", "Nhân sự đang chờ xét, Lý do thôi việc trống", { staff: "CB2025104", reason: "" }, MSG.reasonEmpty],
    ["TC_UC1.33_29", "Ngày thôi việc sai định dạng", { date: "2026-09-30" }, MSG.dateInvalid],
  ];
  for (const [id, title, change, message] of invalid) {
    test(`${id} – ${title}`, async ({ page }) => {
      const d = { ...STD, ...change };
      if (d.staff === "CB2025101") d.liquidation = "Nghỉ hưu"; // nhân sự có HĐ còn hiệu lực
      const before = await staff(d.staff);
      await openDialog(page, d.staff);
      await fillAndConfirm(page, d);
      await expectMessage(page, message);
      await expectUnchanged(d.staff, before);
    });
  }

  // ------------------------------------------------------------------ HĐ còn hiệu lực (CB2025107)
  const LONG = { staff: "CB2025107", date: STD.date, reason: "Định cư nước ngoài" };
  for (const [id, title, liquidation] of [
    ["TC_UC1.33_09", "HĐ còn hiệu lực, Lý do thanh lý để trống (min-)", ""],
    ["TC_UC1.33_10", "HĐ còn hiệu lực, Lý do thanh lý chỉ gồm khoảng trắng", "   "],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      const before = await staff(LONG.staff);
      await openDialog(page, LONG.staff);
      await expect(dialog(page).getByText(WARNING), "khi mở hộp thoại hiện cảnh báo thanh lý").toBeVisible();
      await expect(liquidationField(page), "có trường Lý do thanh lý").toBeVisible();
      await fillAndConfirm(page, { ...LONG, liquidation });
      await expectFeedbackMessage(page, WARNING); // khi xác nhận hiện lại cảnh báo (toast/lỗi dưới trường, không tính chữ tĩnh trong hộp thoại)
      await expect(invalidField(page, 'textarea[name="contractLiquidationReason"]'), "đánh dấu trường").toHaveCount(1);
      await expectUnchanged(LONG.staff, before);
    });
  }

  test("TC_UC1.33_11 – HĐ còn hiệu lực, Lý do thanh lý 1001 ký tự (max+)", async ({ page }) => {
    const before = await staff(LONG.staff);
    await openDialog(page, LONG.staff);
    await fillAndConfirm(page, { ...LONG, liquidation: T(1001) });
    await expectMessage(page, MSG.liquidationLong);
    await expectUnchanged(LONG.staff, before);
  });

  for (const [id, title, n] of [
    ["TC_UC1.33_12", "HĐ còn hiệu lực – thanh lý thành công, giá trị danh nghĩa", 500],
    ["TC_UC1.33_13", "Lý do thanh lý 1 ký tự (min)", 1],
    ["TC_UC1.33_14", "Lý do thanh lý 2 ký tự (min+)", 2],
    ["TC_UC1.33_15", "Lý do thanh lý 999 ký tự (max-)", 999],
    ["TC_UC1.33_16", "Lý do thanh lý 1000 ký tự (max)", 1000],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openDialog(page, LONG.staff);
      await expect(dialog(page).getByText(WARNING), "có cảnh báo thanh lý khi mở hộp thoại").toBeVisible();
      await fillAndConfirm(page, { ...LONG, liquidation: T(n) });
      await expectMessage(page, MSG.success);
      const s = await staff(LONG.staff);
      expect([s.work_status, s.terminated_on, s.termination_reason], '"Đã thôi việc", lưu Ngày và Lý do').toEqual([
        "terminated", isoDate(LONG.date), LONG.reason,
      ]);
      expect(s.contracts, 'HĐ "Hết hiệu lực"').toBe("expired");
      expect(s.contract_reasons, `lưu Lý do thanh lý đủ ${n} ký tự`).toBe(T(n));
      expect(s.unit, "gỡ khỏi Bộ môn Tin học").toBeNull();
      expect(s.account, 'tài khoản "Bị khóa"').toBe("locked");
    });
  }

  test("TC_UC1.33_17 – HĐ \"Chờ gia hạn\"", async ({ page }) => {
    const d = { ...STD, staff: "CB2025102", reason: "Không có nhu cầu ký tiếp" };
    await openDialog(page, d.staff);
    await expect(dialog(page).getByText(WARNING), "không hiện cảnh báo thanh lý").toBeHidden();
    await expect(liquidationField(page), "không có trường Lý do thanh lý").toHaveCount(0);
    await fillAndConfirm(page, d);
    await expectMessage(page, MSG.success);
    const s = await staff(d.staff);
    expect(s.contracts, 'HĐ "Hết hiệu lực"').toBe("expired");
    expect(s.work_status).toBe("terminated");
    expect(s.unit, "gỡ khỏi Khoa CNTT").toBeNull();
    expect(s.account, 'tài khoản "Bị khóa"').toBe("locked");
  });

  for (const [id, title, reason] of [
    ["TC_UC1.33_18", "HĐ đã hết hiệu lực – giá trị danh nghĩa", L(500)],
    ["TC_UC1.33_19", "Lý do thôi việc 1 ký tự (min)", "N"],
    ["TC_UC1.33_20", "Lý do thôi việc 2 ký tự (min+)", "NV"],
    ["TC_UC1.33_21", "Lý do thôi việc 999 ký tự (max-)", L(999)],
    ["TC_UC1.33_22", "Lý do thôi việc 1000 ký tự (max)", L(1000)],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openDialog(page, STD.staff);
      await expect(dialog(page).getByText(WARNING), "không hiện cảnh báo thanh lý").toBeHidden();
      await fillAndConfirm(page, { ...STD, reason });
      await expectMessage(page, MSG.success);
      const s = await staff(STD.staff);
      expect([s.work_status, s.terminated_on], '"Đã thôi việc"').toEqual(["terminated", isoDate(STD.date)]);
      expect(s.termination_reason, `lưu Lý do đủ ${reason.length} ký tự`).toBe(reason);
      expect(s.unit, "gỡ khỏi Bộ môn Tin học").toBeNull();
      expect(s.contracts, 'HĐ vẫn "Hết hiệu lực"').toBe("expired");
      expect(s.account, 'tài khoản "Bị khóa"').toBe("locked");
    });
  }

  test("TC_UC1.33_23 – Nhân sự đang chờ xét, chưa có hợp đồng", async ({ page }) => {
    const d = { ...STD, staff: "CB2025104", reason: "Không nhận việc" };
    await openDialog(page, d.staff);
    await expect(dialog(page).getByText(WARNING), "không hiện cảnh báo thanh lý").toBeHidden();
    await fillAndConfirm(page, d);
    await expectMessage(page, MSG.success);
    const s = await staff(d.staff);
    expect(s.work_status, '"Đã thôi việc"').toBe("terminated");
    expect(s.unit, "gỡ khỏi Khoa Kinh tế").toBeNull();
    expect(s.contract_status, 'trạng thái hợp đồng vẫn "Chưa hợp đồng"').toBe("none");
    expect(s.account, 'tài khoản "Bị khóa"').toBe("locked");
  });

  // ------------------------------------------------------------------ RB3, RB4: thứ tự kiểm tra, Hủy
  const HEAD = { staff: "CB2025101", date: STD.date, reason: "Nghỉ hưu", liquidation: "Nghỉ hưu" as string | undefined };

  test("TC_UC1.33_24 – Giữ chức vụ nhưng Ngày thôi việc trống – lỗi ngày báo trước", async ({ page }) => {
    const before = await staff(HEAD.staff);
    await openDialog(page, HEAD.staff);
    await fillAndConfirm(page, { ...HEAD, date: "" });
    await expectMessage(page, MSG.dateEmpty);
    await expect(page.getByText(MSG.manager), "không báo thông báo bãi nhiệm chức vụ").toHaveCount(0);
    await expectUnchanged(HEAD.staff, before);
  });

  test("TC_UC1.33_25 – Giữ chức vụ, Lý do thanh lý trống – báo chức vụ trước", async ({ page }) => {
    const before = await staff(HEAD.staff);
    await openDialog(page, HEAD.staff);
    await expect(dialog(page).getByText(WARNING), "có cảnh báo thanh lý khi mở hộp thoại").toBeVisible();
    await fillAndConfirm(page, { ...HEAD, liquidation: "" });
    await expectMessage(page, MSG.manager);
    await expect(invalidField(page, 'textarea[name="contractLiquidationReason"]'), "không đánh dấu trường Lý do thanh lý").toHaveCount(0);
    await expectUnchanged(HEAD.staff, before);
    expect([before.work_status, before.contracts, before.account]).toEqual(["working", "valid", "active"]);
  });

  test("TC_UC1.33_26 – Hủy sau khi đã hiện cảnh báo thanh lý", async ({ page }) => {
    const before = await staff(HEAD.staff);
    await openDialog(page, HEAD.staff);
    await expect(dialog(page).getByText(WARNING), "có cảnh báo thanh lý khi mở hộp thoại").toBeVisible();
    await typeDate(dialog(page).locator('input[name="terminatedOn"]'), HEAD.date);
    await dialog(page).locator('textarea[name="reason"]').fill(HEAD.reason);
    await liquidationField(page).fill(HEAD.liquidation!);
    await dialog(page).getByRole("button", { name: "Hủy" }).click();
    await expect(page, "quay lại danh sách nhân sự").toHaveURL(/\/employees\/?(\?.*)?$/);
    await expectUnchanged(HEAD.staff, before);
    expect([before.work_status, before.contracts, before.account]).toEqual(["working", "valid", "active"]);
  });

  test("TC_UC1.33_28 – Nhân sự đang chờ xét – nhấn Hủy", async ({ page }) => {
    const code = "CB2025104";
    const before = await staff(code);
    await openDialog(page, code);
    await typeDate(dialog(page).locator('input[name="terminatedOn"]'), STD.date);
    await dialog(page).locator('textarea[name="reason"]').fill("Không nhận việc");
    await dialog(page).getByRole("button", { name: "Hủy" }).click();
    await expect(page, "quay lại danh sách nhân sự").toHaveURL(/\/employees\/?(\?.*)?$/);
    await expectUnchanged(code, before);
    expect([before.work_status, before.unit, before.contract_status, before.account]).toEqual(["pending", "KKT", "none", "active"]);
  });

  // ------------------------------------------------------------------ bỏ khoảng trắng hai đầu
  for (const [id, title, raw, saved] of [
    ["TC_UC1.33_30", "Lý do thôi việc 1 ký tự kèm khoảng trắng hai đầu", " N ", "N"],
    ["TC_UC1.33_31", "Lý do thôi việc 1000 ký tự kèm khoảng trắng hai đầu", ` ${L(1000)} `, L(1000)],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openDialog(page, STD.staff);
      await fillAndConfirm(page, { ...STD, reason: raw });
      await expectMessage(page, MSG.success);
      await expect(page.getByText(MSG.reasonLong), 'không báo "quá 1000 ký tự"').toHaveCount(0);
      const s = await staff(STD.staff);
      expect([s.work_status, s.terminated_on], '"Đã thôi việc"').toEqual(["terminated", isoDate(STD.date)]);
      expect(s.termination_reason, "lưu Lý do đã bỏ khoảng trắng hai đầu").toBe(saved);
      expect(s.account, 'tài khoản "Bị khóa"').toBe("locked");
    });
  }

  for (const [id, title, raw, saved] of [
    ["TC_UC1.33_32", "Lý do thanh lý 1 ký tự kèm khoảng trắng hai đầu", " T ", "T"],
    ["TC_UC1.33_33", "Lý do thanh lý 1000 ký tự kèm khoảng trắng hai đầu", ` ${T(1000)} `, T(1000)],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openDialog(page, LONG.staff);
      await fillAndConfirm(page, { ...LONG, liquidation: raw });
      await expectMessage(page, MSG.success);
      await expect(page.getByText(MSG.liquidationLong), 'không báo "quá 1000 ký tự"').toHaveCount(0);
      const s = await staff(LONG.staff);
      expect(s.work_status).toBe("terminated");
      expect(s.contracts, 'HĐ "Hết hiệu lực"').toBe("expired");
      expect(s.contract_reasons, "lưu Lý do thanh lý đã bỏ khoảng trắng hai đầu").toBe(saved);
      expect(s.account, 'tài khoản "Bị khóa"').toBe("locked");
    });
  }
});
