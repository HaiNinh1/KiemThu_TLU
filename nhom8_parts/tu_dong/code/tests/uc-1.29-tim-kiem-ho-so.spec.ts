// KIỂM THỬ TỰ ĐỘNG – UC 1.29: TÌM KIẾM HỒ SƠ NHÂN SỰ (Ngô Quang Tùng)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.29_01 … TC_UC1.29_12.
import type { Page } from "@playwright/test";
import { sql } from "./support/db";
import { resetSampleStaff } from "./support/employees";
import { expect, expectMessage, login, loginTccb, test } from "./support/fixtures";

const EMPTY = "Không tìm thấy hồ sơ phù hợp.";
const rows = (page: Page) => page.locator("tbody tr");

/** Chọn bộ lọc Đơn vị công tác (mặc định "Tất cả đơn vị"). */
async function chooseUnit(page: Page, unit: string) {
  const input = page.getByPlaceholder("Đơn vị công tác");
  await input.click();
  await input.fill(unit);
  await page.getByRole("option", { name: unit, exact: true }).click();
}

/** Gõ từ khóa – KHÔNG nhấn Enter: danh sách phải cập nhật ngay khi gõ. */
async function typeKeyword(page: Page, keyword: string) {
  await page.getByPlaceholder("Tìm theo họ tên, mã, CCCD, email, SĐT").fill(keyword);
}

/** Mã cán bộ của các dòng kết quả (khi danh sách không rỗng). */
const codes = async (page: Page) => (await rows(page).locator("td:first-child").allInnerTexts()).map((s) => s.trim());

test.describe("UC 1.29 – Tìm kiếm hồ sơ nhân sự", () => {
  test.beforeAll(async () => {
    await resetSampleStaff(); // CSDL mẫu ở đầu mục
  });

  test.beforeEach(async ({ page }, info) => {
    if (!info.title.startsWith("TC_UC1.29_07")) {
      await loginTccb(page); // mặc định đăng nhập Phòng TCCB
      await page.goto("/employees");
      await expect(rows(page).first()).toBeVisible();
    }
  });

  test("TC_UC1.29_01 – Từ khóa để trống", async ({ page }) => {
    await typeKeyword(page, "");
    await page.getByPlaceholder("Tìm theo họ tên, mã, CCCD, email, SĐT").press("Enter");
    await expectMessage(page, "Vui lòng nhập từ khóa tìm kiếm");
    // Danh sách vẫn hiển thị đủ mọi hồ sơ (CSDL kiểm thử có thêm hồ sơ của các UC khác), kể cả CB2025105 "Đã thôi việc"
    const [{ n }] = await sql("select count(*)::int n from employees");
    await expect(page.getByText(new RegExp(`/ ${n} hồ sơ`))).toBeVisible();
    await typeKeyword(page, "CB2025105");
    await expect(rows(page).filter({ hasText: "CB2025105" })).toHaveCount(1);
  });

  test("TC_UC1.29_02 – Từ khóa không khớp hồ sơ nào", async ({ page }) => {
    await typeKeyword(page, "Trịnh Xuân Quang");
    await expect(page.getByText(EMPTY)).toBeVisible();
  });

  test("TC_UC1.29_03 – Đơn vị chưa có hồ sơ nào", async ({ page }) => {
    await chooseUnit(page, "Khoa Môi trường");
    await typeKeyword(page, "Nguyễn");
    await expect(page.getByText(EMPTY)).toBeVisible();
  });

  test("TC_UC1.29_04 – Tìm theo họ tên đầy đủ – danh nghĩa", async ({ page }) => {
    await typeKeyword(page, "Nguyễn Văn An");
    await expect(rows(page)).toHaveCount(1);
    await expect(rows(page).first()).toContainText("CB2025101");
    await expect(rows(page).first()).toContainText("Nguyễn Văn An");
    // Đủ 11 cột thông tin (không kể cột "Thao tác")
    const headers = (await page.locator("thead th").allInnerTexts()).map((h) => h.trim()).filter((h) => h && h.toLowerCase() !== "thao tác");
    expect(headers, "11 cột thông tin").toHaveLength(11);
  });

  test("TC_UC1.29_05 – Tìm một phần họ tên trong một đơn vị", async ({ page }) => {
    await chooseUnit(page, "Khoa CNTT");
    await typeKeyword(page, "Nguyễn");
    await expect(rows(page)).toHaveCount(1);
    expect(await codes(page)).toEqual(["CB2025101"]);
  });

  test("TC_UC1.29_06 – Từ khóa viết thường, khác chữ hoa trong họ tên", async ({ page }) => {
    await typeKeyword(page, "nguyễn");
    await expect(rows(page)).toHaveCount(2);
    expect((await codes(page)).sort()).toEqual(["CB2025101", "CB2025105"]);
  });

  test("TC_UC1.29_07 – Phòng TCKT tìm theo mã cán bộ", async ({ page }) => {
    await login(page, "tckt_user", "tckt1234"); // Phòng TCKT
    await expect(page).not.toHaveURL(/\/login/);
    await page.goto("/employees");
    await expect(rows(page).first()).toBeVisible();
    await typeKeyword(page, "CB2025103");
    await expect(rows(page)).toHaveCount(1);
    await expect(rows(page).first()).toContainText("Lê Văn Cường");
  });

  test("TC_UC1.29_08 – Từ khóa là một phần Mã cán bộ", async ({ page }) => {
    await typeKeyword(page, "CB20251");
    await expect(page.getByText(EMPTY)).toBeVisible();
    await expect(rows(page).filter({ hasText: /CB20251\d\d/ })).toHaveCount(0);
  });

  test("TC_UC1.29_09 – Mã cán bộ viết chữ thường", async ({ page }) => {
    await typeKeyword(page, "cb2025103");
    await expect(page.getByText(EMPTY)).toBeVisible();
  });

  test("TC_UC1.29_10 – Từ khóa chỉ gồm khoảng trắng", async ({ page }) => {
    await typeKeyword(page, "   ");
    await page.getByPlaceholder("Tìm theo họ tên, mã, CCCD, email, SĐT").press("Enter");
    await expectMessage(page, "Vui lòng nhập từ khóa tìm kiếm");
    const [{ n }] = await sql("select count(*)::int n from employees");
    await expect(page.getByText(new RegExp(`/ ${n} hồ sơ`))).toBeVisible();
  });

  test("TC_UC1.29_11 – Họ tên gõ không dấu", async ({ page }) => {
    await typeKeyword(page, "nguyen");
    // CSDL kiểm thử có thêm hồ sơ seed tên không dấu ("Nguyen Van An"…) – các hồ sơ đó khớp đúng.
    // "Danh sách rỗng" xét trên 7 hồ sơ mẫu: không được hiện hồ sơ tên có dấu "Nguyễn".
    await expect(rows(page).first()).toBeVisible();
    await expect(rows(page).filter({ hasText: "Nguyễn" })).toHaveCount(0);
  });

  test("TC_UC1.29_12 – Lọc đơn vị cha không gồm hồ sơ của đơn vị con", async ({ page }) => {
    await chooseUnit(page, "Khoa CNTT");
    await typeKeyword(page, "Lê Hoàng Long");
    await expect(page.getByText(EMPTY)).toBeVisible();
  });
});
