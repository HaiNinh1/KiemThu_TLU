// Fixture dùng chung: đăng nhập qua giao diện và kiểm tra thông báo.
import { type Browser, type Locator, type Page, expect, test as base } from "@playwright/test";
import { USERS, type UserCode } from "./test-data";

export const BASE_URL = process.env.BASE_URL ?? "http://localhost:5173";

/** Đăng nhập bằng màn hình /login (UC 1.1). Tên đăng nhập là mã cán bộ. */
export async function login(page: Page, username: string, password: string) {
  await page.goto("/login");
  await page.locator("#login-username").fill(username);
  await page.locator("#login-password").fill(password);
  await page.getByRole("button", { name: "Đăng nhập" }).click();
}

export async function loginOk(page: Page, code: UserCode, password: string = USERS[code].password) {
  await login(page, code, password);
  await expect(page).not.toHaveURL(/\/login/, { timeout: 15_000 });
}

/** Đăng nhập bằng tài khoản Phòng TCCB của dữ liệu mẫu (chức năng hồ sơ, hợp đồng chỉ dành cho TCCB). */
export async function loginTccb(page: Page) {
  await login(page, "tccb_user", "tccb1234");
  await expect(page).not.toHaveURL(/\/login/, { timeout: 15_000 });
}

/** Đăng xuất qua menu người dùng ở góc phải đầu trang. */
export async function logout(page: Page) {
  await page.locator("header").getByRole("button").last().click();
  await page.getByRole("menuitem", { name: "Đăng xuất" }).click();
  await page.getByRole("alertdialog").getByRole("button", { name: "Đăng xuất" }).click();
  await expect(page).toHaveURL(/\/login/);
}

/** Mở một trình duyệt (context) mới – như một máy người dùng khác – chưa đăng nhập. */
export async function newClient(browser: Browser) {
  const context = await browser.newContext({
    baseURL: BASE_URL,
    locale: "vi-VN",
    timezoneId: "Asia/Ho_Chi_Minh",
    extraHTTPHeaders: clientIpHeaders(),
  });
  await context.addInitScript(recordToasts);
  return context.newPage();
}

/** Mở một trình duyệt mới và đăng nhập. */
export async function newSession(browser: Browser, code: UserCode, password?: string) {
  const page = await newClient(browser);
  await loginOk(page, code, password);
  return page;
}

/**
 * "Báo <thông báo>": thông báo phải hiện trên màn hình (toast của sonner hoặc dòng lỗi dưới trường).
 * So khớp: màn hình có một phần tử chứa NGUYÊN VĂN câu thông báo của bảng ca kiểm thử.
 * Khi không thấy, lỗi ghi lại các thông báo hệ thống THỰC SỰ hiển thị để làm lý do "Không đạt".
 */
export async function expectMessage(page: Page, message: string) {
  try {
    await expect(page.getByText(message, { exact: false }).first()).toBeVisible();
  } catch {
    const shown = await shownMessages(page);
    throw new Error(
      `Không thấy thông báo "${message}". Hệ thống hiển thị: ${
        shown.length ? shown.map((m) => `"${m}"`).join("; ") : "(không có thông báo nào)"
      }`,
    );
  }
}

/**
 * Như expectMessage nhưng là kiểm tra "mềm" (expect.soft): ca vẫn chạy tiếp để kiểm tra phần
 * "Thay đổi dữ liệu", cuối cùng vẫn được tính là Không đạt nếu thiếu thông báo.
 */
export async function expectMessageSoft(page: Page, message: string) {
  const found = await page
    .getByText(message, { exact: false })
    .first()
    .waitFor({ state: "visible", timeout: 7_000 })
    .then(
      () => true,
      () => false,
    );
  if (!found) {
    expect.soft(await shownMessages(page), `Không thấy thông báo "${message}"; hệ thống hiển thị`).toContain(message);
  }
}

/**
 * Thông báo PHẢN HỒI thao tác (toast hoặc dòng lỗi dưới trường) – không tính chữ tĩnh đã có sẵn trên
 * màn hình/hộp thoại. Dùng khi câu thông báo trùng với một dòng chữ cố định (vd cảnh báo thanh lý).
 */
export async function expectFeedbackMessage(page: Page, message: string) {
  await expect
    .poll(async () => (await shownMessages(page)).some((m) => m.includes(message)), {
      message: `Không thấy thông báo phản hồi "${message}" (toast hoặc lỗi dưới trường); hệ thống hiển thị: ${(
        await shownMessages(page)
      ).join("; ")}`,
      timeout: 7_000,
    })
    .toBe(true);
}

/** Mọi toast đã xuất hiện từ lúc tải trang + các dòng lỗi dưới trường đang hiển thị. */
export async function shownMessages(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const toasts: string[] = (window as any).__nhom8Toasts ?? [];
    const inline = [...document.querySelectorAll("p.text-destructive")]
      .map((e) => (e as HTMLElement).innerText.trim())
      .filter(Boolean);
    // Kiểm tra ràng buộc của chính trình duyệt (ví dụ <input type="email">) – chặn gửi biểu mẫu
    const native = [...document.querySelectorAll("input")]
      .filter((i) => !i.validity.valid && i.validationMessage)
      .map((i) => `[trình duyệt chặn gửi biểu mẫu] ${i.validationMessage}`);
    return [...new Set([...toasts, ...inline, ...native])];
  });
}

/** Ghi lại nội dung mọi toast (sonner tự ẩn toast sau ~4 giây). */
function recordToasts() {
  const w = window as any;
  w.__nhom8Toasts = [];
  new MutationObserver(() => {
    for (const t of document.querySelectorAll("[data-sonner-toast]")) {
      const text = (t as HTMLElement).innerText.trim();
      if (text && !w.__nhom8Toasts.includes(text)) w.__nhom8Toasts.push(text);
    }
  }).observe(document, { subtree: true, childList: true, characterData: true });
}

/**
 * Gõ ngày vào ô <input type="date"> như người dùng. Chromium tự quyết định thứ tự ô ngày/tháng
 * (dd/mm/yyyy hoặc mm/dd/yyyy tùy ngôn ngữ trình duyệt), nên với giá trị dạng dd/mm/yyyy, trước hết
 * gõ thử một ngày mẫu để biết thứ tự rồi gõ đúng ngày, tháng, năm của bảng ca kiểm thử (kể cả ngày
 * không có thật như 31/02, 00/02). Giá trị khác dạng (ví dụ "14-02-2026") được gõ nguyên văn.
 */
export async function typeDate(input: Locator, value: string) {
  const type = async (keys: string) => {
    await input.fill(""); // xóa ngày cũ
    await input.focus();
    for (let i = 0; i < 3; i++) await input.press("ArrowLeft"); // về ô đầu tiên của trường ngày
    await input.pressSequentially(keys);
  };
  if (value === "") return input.fill("");
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (!m) return type(value);
  await type("01022003");
  const dayFirst = (await input.inputValue()) === "2003-02-01";
  const [, dd, mm, yyyy] = m;
  await type(dayFirst ? `${dd}${mm}${yyyy}` : `${mm}${dd}${yyyy}`);
}

/**
 * Nhấn một nút như người dùng. Khi nội dung dài (chuỗi liền không dấu cách, lý do 1000 ký tự…) đẩy
 * nút ra ngoài màn hình và không cuộn tới được, người dùng vẫn chọn được nút bằng bàn phím
 * (Tab rồi Enter): kịch bản làm như vậy và ghi chú hiện tượng vào kết quả.
 */
export async function pressButton(button: Locator) {
  await expect(button).toBeVisible();
  await button.scrollIntoViewIfNeeded().catch(() => {});
  const inView = await button.evaluate((b) => {
    const r = b.getBoundingClientRect();
    return r.top >= 0 && r.left >= 0 && r.bottom <= window.innerHeight && r.right <= window.innerWidth;
  });
  if (inView) return button.click();
  const name = (await button.innerText()).trim();
  test.info().annotations.push({
    type: "Ghi chú",
    description: `Nút "${name}" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím`,
  });
  await button.focus();
  await button.press("Enter");
}

/** "dd/mm/yyyy" → "yyyy-mm-dd" (dạng lưu trong CSDL). */
export const isoDate = (ddmmyyyy: string) => ddmmyyyy.split("/").reverse().join("-");

/** Thông báo dạng toast (sonner) đang hiển thị. */
export const toasts = (page: Page) => page.locator("[data-sonner-toast]");

/** Trường đang bị đánh dấu lỗi (aria-invalid). */
export const invalidField = (page: Page, selector: string) =>
  page.locator(`${selector}[aria-invalid="true"]`);

/**
 * Hệ thống giới hạn 5 lần đăng nhập / phút và 100 yêu cầu / phút cho MỖI địa chỉ IP
 * (app.set("trust proxy", 1) – IP lấy từ X-Forwarded-For). Bộ kiểm thử đăng nhập lại ở mỗi ca,
 * nên mỗi trình duyệt (context) được gán một địa chỉ IP giả riêng để mô phỏng một máy người dùng
 * khác nhau; nhờ vậy giới hạn chống dò mật khẩu không làm hỏng các ca chạy liên tiếp.
 */
export function clientIpHeaders() {
  const r = () => Math.floor(Math.random() * 250) + 1;
  return { "X-Forwarded-For": `10.${r()}.${r()}.${r()}` };
}

export const test = base.extend({
  context: async ({ context }, use) => {
    await context.setExtraHTTPHeaders(clientIpHeaders());
    await context.addInitScript(recordToasts);
    await use(context);
  },
});
export { expect };
