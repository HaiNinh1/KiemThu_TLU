// KIỂM THỬ TỰ ĐỘNG – UC 1.3: ĐỔI MẬT KHẨU (Nguyễn Hồng Phúc)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.3_01 … TC_UC1.3_16.
import { expect, expectMessage, login, loginOk, logout, test } from "./support/fixtures";
import { sql } from "./support/db";
import { auditCount, resetPassword, userRow } from "./support/test-data";

const CURRENT = "Canbo@2026"; // mật khẩu đang lưu của cb004
const STD = { current: CURRENT, next: "Abc@1234567890", confirm: "Abc@1234567890" }; // dữ liệu chuẩn

const MSG = {
  wrongCurrent: "Mật khẩu hiện tại không đúng",
  length: "Mật khẩu mới phải dài 8–20 ký tự",
  special: "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt",
  mismatch: "Mật khẩu xác nhận không khớp",
  same: "Mật khẩu mới không được trùng với mật khẩu hiện tại",
  success: "Đổi mật khẩu thành công",
};

async function storedHash() {
  const [row] = await sql(
    `select a.password from account a join auth_users u on u.id = a."userId" where u.username = 'cb004'`,
  );
  return row.password as string;
}

test.describe("UC 1.3 – Đổi mật khẩu", () => {
  let userId: string;

  test.beforeEach(async ({ page }) => {
    await resetPassword("CB004"); // trước mỗi ca mật khẩu được khôi phục về Canbo@2026
    userId = (await userRow("CB004")).id;
    await loginOk(page, "CB004", CURRENT);
    await page.goto("/my/change-password"); // bước 1: chọn "Đổi mật khẩu"
  });

  /** Bước 2–3: nhập biểu mẫu và nhấn "Lưu" (nút "Lưu mật khẩu"). */
  async function submit(page: import("@playwright/test").Page, d: typeof STD) {
    await page.locator("#currentPassword").fill(d.current);
    await page.locator("#newPassword").fill(d.next);
    await page.locator("#confirmPassword").fill(d.confirm);
    await page.getByRole("button", { name: "Lưu mật khẩu" }).click();
  }

  const confirmDialog = (page: import("@playwright/test").Page) =>
    page.getByRole("alertdialog", { name: "Xác nhận đổi mật khẩu" });

  /** Ca không hợp lệ: báo đúng thông báo, không hiện hộp thoại xác nhận, mật khẩu không đổi. */
  async function expectRejected(page: import("@playwright/test").Page, data: typeof STD, message: string) {
    const before = await storedHash();
    const historyBefore = await auditCount(userId, "CHANGE_PASSWORD");
    await submit(page, data);
    await expectMessage(page, message);
    await expect(confirmDialog(page)).toBeHidden();
    expect(await storedHash(), "mật khẩu không đổi").toBe(before);
    expect(await auditCount(userId, "CHANGE_PASSWORD"), "không ghi lịch sử").toBe(historyBefore);
  }

  test("TC_UC1.3_01 – Mật khẩu hiện tại sai", async ({ page }) => {
    await expectRejected(page, { ...STD, current: "Canbo@2025" }, MSG.wrongCurrent);
  });

  test("TC_UC1.3_02 – Mật khẩu hiện tại để trống", async ({ page }) => {
    await expectRejected(page, { ...STD, current: "" }, MSG.wrongCurrent);
  });

  test("TC_UC1.3_03 – Mật khẩu mới để trống", async ({ page }) => {
    await expectRejected(page, { ...STD, next: "", confirm: "" }, MSG.length);
  });

  test("TC_UC1.3_04 – Mật khẩu mới 7 ký tự (min-)", async ({ page }) => {
    await expectRejected(page, { ...STD, next: "Abc@123", confirm: "Abc@123" }, MSG.length);
  });

  test("TC_UC1.3_05 – Mật khẩu mới 21 ký tự (max+)", async ({ page }) => {
    const pw = "Abc@12345678901234567";
    expect(pw).toHaveLength(21);
    await expectRejected(page, { ...STD, next: pw, confirm: pw }, MSG.length);
  });

  test("TC_UC1.3_06 – Mật khẩu mới không có ký tự đặc biệt", async ({ page }) => {
    await expectRejected(page, { ...STD, next: "Abcd12345", confirm: "Abcd12345" }, MSG.special);
  });

  test("TC_UC1.3_07 – Xác nhận khác Mật khẩu mới", async ({ page }) => {
    await expectRejected(page, { ...STD, confirm: "Abc@1234567891" }, MSG.mismatch);
  });

  test("TC_UC1.3_08 – Xác nhận chỉ khác chữ hoa / thường", async ({ page }) => {
    await expectRejected(page, { ...STD, confirm: "abc@1234567890" }, MSG.mismatch);
  });

  test("TC_UC1.3_09 – Xác nhận để trống", async ({ page }) => {
    await expectRejected(page, { ...STD, confirm: "" }, MSG.mismatch);
  });

  test("TC_UC1.3_10 – Mật khẩu mới trùng Mật khẩu hiện tại", async ({ page }) => {
    await expectRejected(page, { ...STD, next: CURRENT, confirm: CURRENT }, MSG.same);
  });

  test("TC_UC1.3_11 – Hủy trên hộp thoại xác nhận", async ({ page }) => {
    const before = await storedHash();
    const historyBefore = await auditCount(userId, "CHANGE_PASSWORD");
    await submit(page, STD);
    await expect(confirmDialog(page)).toBeVisible();
    await confirmDialog(page).getByRole("button", { name: "Hủy" }).click(); // bước 4
    await expect(confirmDialog(page)).toBeHidden();
    await expect(page.locator("#currentPassword")).toBeVisible(); // quay lại biểu mẫu
    expect(await storedHash()).toBe(before);
    expect(await auditCount(userId, "CHANGE_PASSWORD")).toBe(historyBefore);
    // bước 5: đăng xuất, đăng nhập lại bằng mật khẩu cũ
    await logout(page);
    await loginOk(page, "CB004", CURRENT);
  });

  const success: Array<[string, string, string]> = [
    ["TC_UC1.3_12", "Đổi thành công – giá trị danh nghĩa (14 ký tự)", "Abc@1234567890"],
    ["TC_UC1.3_13", "Mật khẩu mới 8 ký tự (min)", "Abc@1234"],
    ["TC_UC1.3_14", "Mật khẩu mới 9 ký tự (min+)", "Abc@12345"],
    ["TC_UC1.3_15", "Mật khẩu mới 19 ký tự (max-)", "Abc@123456789012345"],
    ["TC_UC1.3_16", "Mật khẩu mới 20 ký tự (max)", "Abc@1234567890123456"],
  ];
  for (const [id, title, pw] of success) {
    test(`${id} – ${title}`, async ({ page }) => {
      const historyBefore = await auditCount(userId, "CHANGE_PASSWORD");
      await submit(page, { current: CURRENT, next: pw, confirm: pw });
      await expect(confirmDialog(page)).toBeVisible(); // hiện hộp thoại xác nhận
      await confirmDialog(page).getByRole("button", { name: "Xác nhận" }).click(); // "Đồng ý"
      await expectMessage(page, MSG.success);
      expect(await auditCount(userId, "CHANGE_PASSWORD"), "ghi 1 dòng lịch sử").toBe(historyBefore + 1);
      // bước 5: đăng xuất, đăng nhập lại bằng mật khẩu mới
      await logout(page);
      await login(page, "cb004", pw);
      await expect(page).not.toHaveURL(/\/login/, { timeout: 15_000 });
    });
  }
});
