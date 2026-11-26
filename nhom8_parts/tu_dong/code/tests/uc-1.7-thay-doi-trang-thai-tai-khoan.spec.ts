// KIỂM THỬ TỰ ĐỘNG – UC 1.7: THAY ĐỔI TRẠNG THÁI TÀI KHOẢN NGƯỜI DÙNG (Nguyễn Hồng Phúc)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.7_01 … TC_UC1.7_06.
import type { Page } from "@playwright/test";
import { expect, expectMessage, login, loginOk, newClient, newSession, test } from "./support/fixtures";
import { auditCount, resetPassword, setUserStatus, userRow } from "./support/test-data";

const MSG = {
  self: "Không thể khóa tài khoản đang sử dụng",
  sameState: "Tài khoản đã ở trạng thái này",
  success: "thành công", // "Báo cập nhật thành công"
  lockedLogin: "đã bị khóa", // thông báo tài khoản đã bị khóa của UC 1.1
};

const row = (page: Page, code: string) =>
  page.getByRole("row").filter({ has: page.getByRole("cell", { name: code, exact: true }) });
const lockBtn = (page: Page, code: string) => row(page, code).getByRole("button", { name: "Khóa", exact: true });
const unlockBtn = (page: Page, code: string) => row(page, code).getByRole("button", { name: "Mở khóa", exact: true });
const dialog = (page: Page) => page.getByRole("alertdialog");

/** Danh sách tài khoản, lọc theo "CB00" để các tài khoản của bảng ca cùng nằm ở trang đầu. */
async function openList(page: Page) {
  await page.goto("/accounts?search=CB00");
  await expect(row(page, "CB004")).toBeVisible();
}

test.describe("UC 1.7 – Thay đổi trạng thái tài khoản", () => {
  test.beforeEach(async ({ page }) => {
    // CSDL có sẵn (khôi phục trước mỗi ca): CB004 "Đang hoạt động", CB005 "Bị khóa"
    await setUserStatus("CB001", "active");
    await setUserStatus("CB004", "active");
    await setUserStatus("CB005", "locked");
    await resetPassword("CB004"); // mật khẩu Canbo@2026
    await resetPassword("CB005"); // mật khẩu Khoa@2026
    await loginOk(page, "CB001"); // Quản trị viên
    await openList(page);
  });

  test("TC_UC1.7_01 – Khóa chính tài khoản đang sử dụng", async ({ page }) => {
    await lockBtn(page, "CB001").click();
    // Mong đợi: báo lỗi ngay, KHÔNG hiện hộp thoại xác nhận
    await expect.soft(dialog(page), "không hiện hộp thoại xác nhận").toBeHidden();
    if (await dialog(page).isVisible()) {
      // Hệ thống vẫn hỏi xác nhận – đồng ý để xem hệ thống có chặn hay không
      await dialog(page).getByRole("button", { name: "Khóa", exact: true }).click();
    }
    await expectMessage(page, MSG.self);
    expect((await userRow("CB001")).status, "CB001 vẫn Đang hoạt động").toBe("active");
  });

  test("TC_UC1.7_02 – Hủy trên hộp thoại xác nhận", async ({ page }) => {
    const id = (await userRow("CB004")).id;
    const history = await auditCount(id);
    await lockBtn(page, "CB004").click();
    await expect(dialog(page)).toBeVisible();
    await dialog(page).getByRole("button", { name: "Hủy" }).click();
    await expect(dialog(page)).toBeHidden();
    await expect(row(page, "CB004")).toContainText("Đang hoạt động");
    await expect(lockBtn(page, "CB004")).toBeVisible();
    expect((await userRow("CB004")).status).toBe("active");
    expect(await auditCount(id), "không thêm dòng lịch sử").toBe(history);
  });

  test("TC_UC1.7_03 – Khóa tài khoản đã bị khóa (trang chưa tải lại)", async ({ page }) => {
    const id = (await userRow("CB004")).id;
    const history = await auditCount(id, "LOCK");
    const tabB = await page.context().newPage(); // bước 1: Tab A = page, Tab B
    await openList(tabB);
    await lockBtn(page, "CB004").click(); // bước 2: Tab A khóa CB004, đồng ý
    await dialog(page).getByRole("button", { name: "Khóa", exact: true }).click();
    await expect(row(page, "CB004")).toContainText("Bị khóa");
    await lockBtn(tabB, "CB004").click(); // bước 3: Tab B vẫn hiện "Khóa"
    await dialog(tabB).getByRole("button", { name: "Khóa", exact: true }).click();
    await expectMessage(tabB, MSG.sameState);
    expect((await userRow("CB004")).status).toBe("locked");
    expect(await auditCount(id, "LOCK"), "lịch sử chỉ có 1 dòng của bước 2").toBe(history + 1);
  });

  test("TC_UC1.7_04 – Mở khóa tài khoản đang hoạt động (trang chưa tải lại)", async ({ page }) => {
    const id = (await userRow("CB005")).id;
    const history = await auditCount(id, "UNLOCK");
    const tabB = await page.context().newPage();
    await openList(tabB);
    await unlockBtn(page, "CB005").click(); // bước 2: Tab A mở khóa CB005, đồng ý
    await dialog(page).getByRole("button", { name: "Mở khóa", exact: true }).click();
    await expect(row(page, "CB005")).toContainText("Đang hoạt động");
    await unlockBtn(tabB, "CB005").click(); // bước 3: Tab B vẫn hiện "Mở khóa"
    await dialog(tabB).getByRole("button", { name: "Mở khóa", exact: true }).click();
    await expectMessage(tabB, MSG.sameState);
    expect((await userRow("CB005")).status).toBe("active");
    expect(await auditCount(id, "UNLOCK"), "lịch sử chỉ có 1 dòng của bước 2").toBe(history + 1);
  });

  test("TC_UC1.7_05 – Khóa tài khoản đang hoạt động", async ({ page, browser }) => {
    const id = (await userRow("CB004")).id;
    const history = await auditCount(id, "LOCK");
    const oldSession = await newSession(browser, "CB004"); // phiên đăng nhập đang có của CB004
    await lockBtn(page, "CB004").click(); // bước 1
    await expect(dialog(page)).toBeVisible();
    await dialog(page).getByRole("button", { name: "Khóa", exact: true }).click(); // bước 2: đồng ý
    await expectMessage(page, MSG.success);
    await expect(row(page, "CB004")).toContainText("Bị khóa");
    await expect(unlockBtn(page, "CB004")).toBeVisible();
    expect((await userRow("CB004")).status).toBe("locked");
    expect(await auditCount(id, "LOCK"), "ghi lịch sử").toBe(history + 1);
    // Phiên đăng nhập cũ của CB004 bị kết thúc
    await oldSession.goto("/my/profile");
    await expect(oldSession).toHaveURL(/\/login/);
    await oldSession.context().close();
    // Bước 3: trên trình duyệt khác đăng nhập bằng CB004 / Canbo@2026 → bị từ chối
    const p3 = await newClient(browser);
    await login(p3, "CB004", "Canbo@2026");
    await expectMessage(p3, MSG.lockedLogin);
    await expect(p3).toHaveURL(/\/login/);
    await p3.context().close();
  });

  test("TC_UC1.7_06 – Mở khóa tài khoản bị khóa", async ({ page, browser }) => {
    const id = (await userRow("CB005")).id;
    const history = await auditCount(id, "UNLOCK");
    await unlockBtn(page, "CB005").click(); // bước 1
    await expect(dialog(page)).toBeVisible();
    await dialog(page).getByRole("button", { name: "Mở khóa", exact: true }).click(); // bước 2
    await expectMessage(page, MSG.success);
    await expect(row(page, "CB005")).toContainText("Đang hoạt động");
    await expect(lockBtn(page, "CB005")).toBeVisible();
    expect((await userRow("CB005")).status).toBe("active");
    expect(await auditCount(id, "UNLOCK"), "ghi lịch sử").toBe(history + 1);
    // Bước 3: trên trình duyệt khác đăng nhập bằng CB005 / Khoa@2026 → thành công
    const p3 = await newSession(browser, "CB005", "Khoa@2026");
    await expect(p3).not.toHaveURL(/\/login/);
    await p3.context().close();
  });
});
