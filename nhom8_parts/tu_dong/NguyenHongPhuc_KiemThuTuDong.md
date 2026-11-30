**Nguyễn Hồng Phúc – 2351170611**

**Phân hệ: Quản lý Tài khoản & Biến động Nhân sự**

**Kiểm thử tự động (Automation testing – Playwright)**

### KIỂM THỬ TỰ ĐỘNG - USE CASE 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.5-them-tai-khoan.spec.ts` – 15 ca kiểm thử hộp đen, mỗi ca một `test(...)` mang đúng mã ca. Kết quả chạy thực tế: **10 đạt / 5 không đạt**.

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.5_01 | Nhấn "Hủy" trên biểu mẫu | Dữ liệu chuẩn | Quay lại danh sách tài khoản; không có tài khoản `cb010`. | `tests/uc-1.5-them-tai-khoan.spec.ts:93` |
| TC_UC1.5_02 | Email để trống | Email: *(trống)* | Báo "Vui lòng nhập Email"; quay lại biểu mẫu, không tạo tài khoản. | `tests/uc-1.5-them-tai-khoan.spec.ts:104` |
| TC_UC1.5_03 | Chưa chọn hồ sơ nhân sự | Hồ sơ: *(chưa chọn)* | Báo "Vui lòng chọn hồ sơ nhân sự"; không tạo tài khoản. | `tests/uc-1.5-them-tai-khoan.spec.ts:112` |
| TC_UC1.5_04 | Chưa chọn vai trò | Vai trò: *(chưa chọn)* | Báo "Vui lòng chọn vai trò"; không tạo tài khoản. | `tests/uc-1.5-them-tai-khoan.spec.ts:120` |
| TC_UC1.5_05 | Email thiếu ký tự `@` | Email: `long.dvtlu.edu.vn` | Báo "Email không đúng định dạng"; không tạo tài khoản. | `tests/uc-1.5-them-tai-khoan.spec.ts:128` |
| TC_UC1.5_06 | Email thiếu tên miền sau `@` | Email: `long.dv@` | Báo "Email không đúng định dạng"; không tạo tài khoản. | `tests/uc-1.5-them-tai-khoan.spec.ts:136` |
| TC_UC1.5_07 | Email dài 256 ký tự (max+) | Email: `E(60)` (256 ký tự) | Báo "Email không được vượt quá 255 ký tự"; không tạo tài khoản. | `tests/uc-1.5-them-tai-khoan.spec.ts:144` |
| TC_UC1.5_08 | Email trùng email đã có | Email: `binh.tt@tlu.edu.vn` | Báo "Email đã tồn tại"; không tạo tài khoản, tài khoản `cb002` không đổi. | `tests/uc-1.5-them-tai-khoan.spec.ts:153` |
| TC_UC1.5_09 | Email trùng nhưng khác chữ hoa / thường | Email: `Binh.TT@tlu.edu.vn` | Như TC_UC1.5_08. | `tests/uc-1.5-them-tai-khoan.spec.ts:162` |
| TC_UC1.5_10 | Hồ sơ nhân sự không tồn tại | Hồ sơ: `CB998` | Báo "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"; không tạo tài khoản. | `tests/uc-1.5-them-tai-khoan.spec.ts:171` |
| TC_UC1.5_11 | Hồ sơ đã có tài khoản | Hồ sơ: `CB004 - Phạm Thị Dung` | Như TC_UC1.5_10; hồ sơ `CB004` vẫn chỉ liên kết tài khoản `cb004`. | `tests/uc-1.5-them-tai-khoan.spec.ts:179` |
| TC_UC1.5_12 | Gửi email mật khẩu tạm thời thất bại | Dữ liệu chuẩn | Báo "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau."; tài khoản `cb010` vẫn được lưu và liên kết hồ sơ `CB010`; không có email gửi đi. | `tests/uc-1.5-them-tai-khoan.spec.ts:192` |
| TC_UC1.5_13 | Thêm thành công – giá trị danh nghĩa | Email: `long.dv@tlu.edu.vn` (18 ký tự), Hồ sơ `CB010`, Vai trò `Cán bộ nhân sự` | Báo "Tạo tài khoản thành công"; tài khoản `cb010` hiện trong danh sách, vai trò Cán bộ nhân sự, liên kết hồ sơ `CB010`; ghi lịch sử; hộp thư nhận email chứa mật khẩu tạm thời. | `tests/uc-1.5-them-tai-khoan.spec.ts:211` |
| TC_UC1.5_14 | Email dài 254 ký tự (max-) | Email: `E(58)` (254 ký tự), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu đủ 254 ký tự (không bị cắt). | `tests/uc-1.5-them-tai-khoan.spec.ts:211` |
| TC_UC1.5_15 | Email dài 255 ký tự (max) | Email: `E(59)` (255 ký tự), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu đủ 255 ký tự (không bị cắt). | `tests/uc-1.5-them-tai-khoan.spec.ts:211` |

**b) Mã kịch bản kiểm thử**

Tệp `tests/uc-1.5-them-tai-khoan.spec.ts` (các hàm dùng chung – đăng nhập, khôi phục dữ liệu, so khớp thông báo, nhập ngày – nằm trong `tests/support/`, xem phần chung):

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG (Nguyễn Hồng Phúc)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.5_01 … TC_UC1.5_15.
import type { Locator, Page } from "@playwright/test";
import { sql } from "./support/db";
import { expect, expectMessage, loginOk, test } from "./support/fixtures";
import { SmtpSink, decodeMail } from "./support/smtp-sink";
import { auditCount, resetAccountsOfCB010, userRow } from "./support/test-data";

/** Chuỗi Email biên E(m) của mục a: dài 196 + m ký tự, mọi nhãn tên miền ≤ 63 ký tự. */
const E = (m: number) =>
  `long.dv${"x".repeat(57)}@${"a".repeat(59)}.${"b".repeat(59)}.${"c".repeat(m)}.tlu.edu.vn`;

type Data = { email: string; employee: string | null; role: string | null };
// Dữ liệu chuẩn. Vai trò "Cán bộ nhân sự" của đặc tả là vai trò EMPLOYEE, nhãn trên giao diện: "Cán bộ".
const STD: Data = { email: "long.dv@tlu.edu.vn", employee: "CB010", role: "Cán bộ" };

const MSG = {
  emailEmpty: "Vui lòng nhập Email",
  employeeEmpty: "Vui lòng chọn hồ sơ nhân sự",
  roleEmpty: "Vui lòng chọn vai trò",
  emailFormat: "Email không đúng định dạng",
  emailLength: "Email không được vượt quá 255 ký tự",
  emailExists: "Email đã tồn tại",
  employeeInvalid: "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác",
  mailFailed: "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau.",
  success: "Tạo tài khoản thành công",
};

const sink = new SmtpSink();

async function accountsCountOfEmployee(staffCode: string) {
  const [r] = await sql(
    `select count(*)::int n from auth_users u join employees e on e.id = u.employee_id where e.staff_code = $1`,
    [staffCode],
  );
  return r.n as number;
}

test.describe("UC 1.5 – Thêm mới tài khoản người dùng", () => {
  test.beforeAll(async () => {
    await sink.start(); // dịch vụ gửi thư hoạt động bình thường
  });
  test.afterAll(async () => {
    await sink.stop();
  });

  test.beforeEach(async ({ page }) => {
    await resetAccountsOfCB010(); // CSDL có sẵn được khôi phục trước mỗi ca
    await loginOk(page, "CB001"); // tài khoản Quản trị viên
    await page.goto("/accounts");
    await page.getByRole("button", { name: "Thêm tài khoản" }).click(); // "Thêm mới người dùng"
  });

  const dialog = (page: Page) => page.getByRole("dialog", { name: "Tạo tài khoản" });

  async function pickEmployee(page: Page, d: Locator, staffCode: string) {
    const input = d.getByPlaceholder("Chọn hồ sơ nhân sự");
    await input.click();
    await input.fill(staffCode); // gõ mã hồ sơ vào ô tìm kiếm
    const option = page.getByRole("option", { name: new RegExp(staffCode) });
    const empty = page.getByText("Không tìm thấy nhân sự.");
    await expect(option.or(empty).first()).toBeVisible();
    if (await option.count()) await option.first().click();
    else await d.getByRole("heading", { name: "Tạo tài khoản" }).click(); // không có gợi ý nào để chọn
  }

  /** Bước 2: nhập biểu mẫu theo dữ liệu kiểm thử. */
  async function fill(page: Page, data: Data) {
    const d = dialog(page);
    await d.locator('input[name="email"]').fill(data.email);
    if (data.employee) await pickEmployee(page, d, data.employee);
    if (data.role) {
      await d.locator('button[role="combobox"]').click();
      await page.getByRole("option", { name: data.role, exact: true }).click();
    }
  }

  /** Bước 3: nhấn "Lưu" (nút "Tạo tài khoản"). */
  const save = (page: Page) => dialog(page).getByRole("button", { name: "Tạo tài khoản" }).click();

  async function expectRejected(page: Page, data: Data, message: string) {
    await fill(page, data);
    await save(page);
    await expectMessage(page, message);
    await expect(dialog(page)).toBeVisible(); // quay lại biểu mẫu
    expect(await userRow("CB010"), "không tạo tài khoản").toBeNull();
    expect(await accountsCountOfEmployee("CB010")).toBe(0);
  }

  test("TC_UC1.5_01 – Nhấn \"Hủy\" trên biểu mẫu", async ({ page }) => {
    await fill(page, STD);
    await dialog(page).getByRole("button", { name: "Hủy" }).click();
    await expect(dialog(page)).toBeHidden();
    await expect(page).toHaveURL(/\/accounts/);
    expect(await userRow("CB010")).toBeNull();
  });

  test("TC_UC1.5_02 – Email để trống", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "" }, MSG.emailEmpty);
  });

  test("TC_UC1.5_03 – Chưa chọn hồ sơ nhân sự", async ({ page }) => {
    await expectRejected(page, { ...STD, employee: null }, MSG.employeeEmpty);
  });

  test("TC_UC1.5_04 – Chưa chọn vai trò", async ({ page }) => {
    await expectRejected(page, { ...STD, role: null }, MSG.roleEmpty);
  });

  test("TC_UC1.5_05 – Email thiếu ký tự @", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "long.dvtlu.edu.vn" }, MSG.emailFormat);
  });

  test("TC_UC1.5_06 – Email thiếu tên miền sau @", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "long.dv@" }, MSG.emailFormat);
  });

  test("TC_UC1.5_07 – Email dài 256 ký tự (max+)", async ({ page }) => {
    expect(E(60)).toHaveLength(256);
    await expectRejected(page, { ...STD, email: E(60) }, MSG.emailLength);
  });

  test("TC_UC1.5_08 – Email trùng email đã có", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "binh.tt@tlu.edu.vn" }, MSG.emailExists);
    expect((await userRow("CB002")).email, "tài khoản cb002 không đổi").toBe("binh.tt@tlu.edu.vn");
  });

  test("TC_UC1.5_09 – Email trùng nhưng khác chữ hoa / thường", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "Binh.TT@tlu.edu.vn" }, MSG.emailExists);
    expect((await userRow("CB002")).email).toBe("binh.tt@tlu.edu.vn");
  });

  test("TC_UC1.5_10 – Hồ sơ nhân sự không tồn tại", async ({ page }) => {
    await expectRejected(page, { ...STD, employee: "CB998" }, MSG.employeeInvalid);
  });

  test("TC_UC1.5_11 – Hồ sơ đã có tài khoản", async ({ page }) => {
    await fill(page, { ...STD, employee: "CB004" });
    await save(page);
    await expectMessage(page, MSG.employeeInvalid);
    await expect(dialog(page)).toBeVisible();
    expect(await accountsCountOfEmployee("CB004"), "CB004 vẫn chỉ liên kết cb004").toBe(1);
    expect((await userRow("CB004")).staff_code).toBe("CB004");
  });

  test("TC_UC1.5_12 – Gửi email mật khẩu tạm thời thất bại", async ({ page }) => {
    await sink.stop(); // tiền đề: tắt dịch vụ gửi thư
    try {
      const mailsBefore = sink.mails.length;
      await fill(page, STD);
      await save(page);
      await expectMessage(page, MSG.mailFailed);
      const row = await userRow("CB010");
      expect(row, "tài khoản cb010 vẫn được lưu").not.toBeNull();
      expect(row.staff_code, "liên kết hồ sơ CB010").toBe("CB010");
      expect(sink.mails.length, "không có email gửi đi").toBe(mailsBefore);
    } finally {
      await sink.start();
    }
  });

  const success: Array<[string, string, string]> = [
    ["TC_UC1.5_13", "Thêm thành công – giá trị danh nghĩa", STD.email],
    ["TC_UC1.5_14", "Email dài 254 ký tự (max-)", E(58)],
    ["TC_UC1.5_15", "Email dài 255 ký tự (max)", E(59)],
  ];
  for (const [id, title, email] of success) {
    test(`${id} – ${title}`, async ({ page }) => {
      await fill(page, { ...STD, email });
      await save(page);
      await expectMessage(page, MSG.success);
      // Hệ thống hiện mật khẩu tạm thời một lần trong hộp "Thông tin đăng nhập"
      const info = page.getByRole("dialog", { name: "Thông tin đăng nhập" });
      await expect(info).toBeVisible();
      const password = (await info.locator("dd").nth(1).innerText()).trim();
      await info.getByRole("button", { name: "Đã lưu" }).click();

      // Tài khoản cb010 hiện trong danh sách, vai trò Cán bộ nhân sự
      const listRow = page.getByRole("row").filter({ hasText: "CB010" });
      await expect(listRow).toBeVisible();
      await expect(listRow).toContainText("Cán bộ");

      const row = await userRow("CB010");
      expect(row.staff_code, "liên kết hồ sơ CB010").toBe("CB010");
      expect(row.role_code).toBe("EMPLOYEE");
      expect(row.email, "Email được lưu đủ, không bị cắt").toBe(email.toLowerCase());
      expect(row.email).toHaveLength(email.length);
      expect(await auditCount(row.id, "CREATE"), "ghi lịch sử").toBe(1);

      // Hộp thư nhận email chứa mật khẩu tạm thời
      await expect.poll(() => sink.mailsTo(email).length).toBe(1);
      expect(decodeMail(sink.mailsTo(email)[0]!.data)).toContain(password);
    });
  }
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.5_01 | Đạt | 6.1 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_02 | Đạt | 5.8 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_03 | Đạt | 5.2 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_04 | Đạt | 5.4 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_05 | Không đạt | 12.9 | Không thấy thông báo "Email không đúng định dạng". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please include an '@' in the email address. 'long.dvtlu.edu.vn' is missing an '@'." |
| TC_UC1.5_06 | Không đạt | 14.5 | Không thấy thông báo "Email không đúng định dạng". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a part following '@'. 'long.dv@' is incomplete." |
| TC_UC1.5_07 | Không đạt | 13.6 | Không thấy thông báo "Email không được vượt quá 255 ký tự". Hệ thống hiển thị: "Không thể tạo tài khoản" |
| TC_UC1.5_08 | Đạt | 7.2 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_09 | Đạt | 5.9 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_10 | Không đạt | 12.9 | Không thấy thông báo "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác". Hệ thống hiển thị: "Vui lòng chọn hồ sơ nhân sự" |
| TC_UC1.5_11 | Không đạt | 13.9 | Không thấy thông báo "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác". Hệ thống hiển thị: "Hồ sơ nhân sự đã được liên kết với tài khoản khác" |
| TC_UC1.5_12 | Đạt | 7.1 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_13 | Đạt | 7.2 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_14 | Đạt | 6.0 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_15 | Đạt | 5.9 | Hệ thống cho kết quả đúng như mong đợi. |

*Trích đầu ra của reporter `list` trong lần chạy toàn bộ `npx playwright test` (các dòng của `tests/uc-1.5-them-tai-khoan.spec.ts`; ✓ = đạt, ✘ = không đạt):*

```text
  ✓  245 tests/uc-1.5-them-tai-khoan.spec.ts:93:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_01 – Nhấn "Hủy" trên biểu mẫu (6.1s)
  ✓  246 tests/uc-1.5-them-tai-khoan.spec.ts:104:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_02 – Email để trống (5.8s)
  ✓  247 tests/uc-1.5-them-tai-khoan.spec.ts:112:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_03 – Chưa chọn hồ sơ nhân sự (5.2s)
  ✓  248 tests/uc-1.5-them-tai-khoan.spec.ts:120:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_04 – Chưa chọn vai trò (5.4s)
  ✘  249 tests/uc-1.5-them-tai-khoan.spec.ts:128:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_05 – Email thiếu ký tự @ (12.9s)
  ✘  250 tests/uc-1.5-them-tai-khoan.spec.ts:136:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_06 – Email thiếu tên miền sau @ (14.5s)
  ✘  251 tests/uc-1.5-them-tai-khoan.spec.ts:144:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_07 – Email dài 256 ký tự (max+) (13.6s)
  ✓  252 tests/uc-1.5-them-tai-khoan.spec.ts:153:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_08 – Email trùng email đã có (7.2s)
  ✓  253 tests/uc-1.5-them-tai-khoan.spec.ts:162:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_09 – Email trùng nhưng khác chữ hoa / thường (5.9s)
  ✘  254 tests/uc-1.5-them-tai-khoan.spec.ts:171:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_10 – Hồ sơ nhân sự không tồn tại (12.9s)
  ✘  255 tests/uc-1.5-them-tai-khoan.spec.ts:179:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_11 – Hồ sơ đã có tài khoản (13.9s)
  ✓  256 tests/uc-1.5-them-tai-khoan.spec.ts:192:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_12 – Gửi email mật khẩu tạm thời thất bại (7.1s)
  ✓  257 tests/uc-1.5-them-tai-khoan.spec.ts:211:5 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_13 – Thêm thành công – giá trị danh nghĩa (7.2s)
  ✓  258 tests/uc-1.5-them-tai-khoan.spec.ts:211:5 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_14 – Email dài 254 ký tự (max-) (6.0s)
  ✓  259 tests/uc-1.5-them-tai-khoan.spec.ts:211:5 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_15 – Email dài 255 ký tự (max) (5.9s)
```

**Nhận xét – lỗi phát hiện**

- **TC_UC1.5_05, 06:** ô Email là `<input type="email">`, trình duyệt tự chặn gửi biểu mẫu và hiện bong bóng tiếng Anh ("Please include an '@'…"), câu "Email không đúng định dạng" của hệ thống không bao giờ hiện ra.
- **TC_UC1.5_07:** Email 256 ký tự lọt qua kiểm tra phía máy khách, máy chủ báo chung "Không thể tạo tài khoản" (lỗi do cột Email chỉ có 255 ký tự) thay vì "Email không được vượt quá 255 ký tự".
- **TC_UC1.5_10:** ô chọn hồ sơ chỉ gợi ý hồ sơ có thật; gõ `CB998` không có gì để chọn nên hệ thống báo "Vui lòng chọn hồ sơ nhân sự" thay cho thông báo của đặc tả.
- **TC_UC1.5_11:** danh sách gợi ý vẫn có hồ sơ đã liên kết tài khoản; máy chủ báo "Hồ sơ nhân sự đã được liên kết với tài khoản khác" – khác câu chung của đặc tả.
- **Điều kiện môi trường của TC_UC1.5_12–15:** cấu hình mẫu ghi `SMTP_SECURE=false`, nhưng ứng dụng hiểu chuỗi `"false"` là `true` và bật TLS, không kết nối được tới máy chủ thư kiểm thử. Nhóm để trống biến này để tắt TLS, rồi kiểm thử cả hai trường hợp gửi thư thành công và thất bại.

### KIỂM THỬ TỰ ĐỘNG - USE CASE 1.6: GHI NHẬN ĐÁNH GIÁ CHO NHÂN SỰ

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.6-ghi-nhan-danh-gia.spec.ts`. Trong 56 ca hộp đen đã thiết kế (41 ca TC_UC1.6_01–41 đã có kịch bản Playwright; 15 ca bổ sung TC_UC1.6_42–56 chưa cài đặt kịch bản): **0 đạt / 0 không đạt / 56 chưa có kết quả** trong báo cáo chạy.

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.6_01 | Mã nhân sự để trống | Mã nhân sự: *(trống)* | Báo "Vui lòng nhập mã nhân sự"; không mở biểu mẫu chi tiết. | *(không có trong báo cáo chạy)* |
| TC_UC1.6_02 | Mã nhân sự không tồn tại | Mã nhân sự: `CB999999` | Báo "Không tìm thấy nhân sự"; không mở biểu mẫu chi tiết. | *(không có trong báo cáo chạy)* |
| TC_UC1.6_03 | Nhân sự đã thôi việc | Mã nhân sự: `CB2025108` | Báo "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc."; không mở biểu mẫu chi tiết. | *(không có trong báo cáo chạy)* |
| TC_UC1.6_04 | Nhấn "Hủy" trên biểu mẫu | Bộ chuẩn Khen thưởng | Đóng hộp thoại; không thêm bản đánh giá nào cho `CB2026001`. | *(không có trong báo cáo chạy)* |
| TC_UC1.6_05 | Tên khen thưởng để trống | Tên khen thưởng: *(trống)* | Báo "Tên khen thưởng không được để trống"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.6_06 | Tên khen thưởng chỉ gồm khoảng trắng | Tên khen thưởng: `"   "` | Báo "Tên khen thưởng không được để trống"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.6_07 | Tên khen thưởng 256 ký tự (max+) | Tên khen thưởng: `T×256` | Báo "Tên đánh giá không được vượt quá 255 ký tự"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.6_08 | Ngày quyết định để trống | Ngày quyết định: *(trống)* | Báo "Ngày quyết định không được để trống"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.6_09 | Ngày quyết định không có thật | Ngày quyết định: `31/02/2026` | Báo "Ngày quyết định không hợp lệ"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.6_10 | Ngày QĐ trước ngày tuyển dụng (min-) | Ngày quyết định: `31/08/2020` (tuyển dụng `01/09/2020`) | Báo "Ngày quyết định không được trước ngày tuyển dụng của nhân sự"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.6_11 | Ngày QĐ sau hôm nay (max+) | Ngày quyết định: `10/10/2026` (hôm nay `09/10/2026`) | Báo "Ngày quyết định không được sau ngày hiện tại"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.6_12 | Kỷ luật thiếu Lý do | Loại: `Kỷ luật hành chính`, Tên: `Vi phạm quy chế`, Ngày: `15/05/2026`, Lý do: *(trống)*, Hình thức: `Khiển trách` | Báo "Lý do không được để trống"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.6_13 | Kỷ luật thiếu Hình thức xử lý | Lý do: `Đi muộn nhiều lần`, Hình thức xử lý: *(trống)* | Báo "Hình thức xử lý không được để trống"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.6_14 | Ghi nhận kỷ luật thành công | Loại: `Kỷ luật hành chính`, Tên: `Vi phạm quy chế`, Ngày: `15/05/2026`, Lý do: `Đi muộn nhiều lần`, Hình thức: `Khiển trách`, Hiển thị: Sai/Sai | Báo "Ghi nhận kỷ luật thành công"; lưu bản ghi kỷ luật (các cột khen thưởng trống, `visibleToEmployee = false`, `visibleToTckt = false`), ghi lịch sử. | *(không có trong báo cáo chạy)* |
| TC_UC1.6_15 | Khen thưởng thiếu Loại khen thưởng | Loại khen thưởng: *(trống)* | Báo "Loại khen thưởng không được để trống"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.6_16 | Khen thưởng thiếu Nội dung | Nội dung: *(trống)* | Báo "Nội dung không được để trống"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.6_17 | Số quyết định để trống | Số quyết định: *(trống)* | Báo "Số quyết định không được để trống"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.6_18 | Số quyết định 51 ký tự (max+) | Số quyết định: `1020/QĐ-ĐHTL-TCCB-KT-2026` + `X×26` | Báo "Số quyết định không được vượt quá 50 ký tự"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.6_19 | Số tiền thưởng quá 2 chữ số thập phân | Số tiền thưởng: `1000.123` | Báo "Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.6_20 | Số tiền thưởng âm (min-) | Số tiền thưởng: `-0.01` | Báo "Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.6_21 | Khen thưởng tinh thần nhưng nhập tiền > 0 | Loại: `Khen thưởng tinh thần`, Số tiền thưởng: `500000` | Báo "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.6_22 | Trùng Số QĐ cùng nhân sự cùng năm | Mã NS: `CB2026001`, Ngày QĐ: `15/05/2026`, Số QĐ: `099/QĐ-KT-2026` | Báo `Số quyết định "099/QĐ-KT-2026" đã tồn tại trong năm 2026. Vui lòng sử dụng số quyết định khác.`; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.6_23 | Khen thưởng thành công – danh nghĩa | Bộ chuẩn Khen thưởng | Báo "Ghi nhận khen thưởng thành công"; bản ghi hiện trên hồ sơ `CB2026001` (đủ Tên 128, Số QĐ 25, Tiền `1500000.50`), ghi lịch sử `CREATE`. | *(không có trong báo cáo chạy)* |
| TC_UC1.6_24 | Tên khen thưởng 1 ký tự (min) | Tên khen thưởng: `A` | Như TC_UC1.6_23 (lưu Tên `A`). | *(không có trong báo cáo chạy)* |
| TC_UC1.6_25 | Tên khen thưởng 2 ký tự (min+) | Tên khen thưởng: `AB` | Như TC_UC1.6_23 (lưu Tên `AB`). | *(không có trong báo cáo chạy)* |
| TC_UC1.6_26 | Tên khen thưởng 254 ký tự (max-) | Tên khen thưởng: `T×254` | Như TC_UC1.6_23 (lưu đủ 254 ký tự). | *(không có trong báo cáo chạy)* |
| TC_UC1.6_27 | Tên khen thưởng 255 ký tự (max) | Tên khen thưởng: `T×255` | Như TC_UC1.6_23 (lưu đủ 255 ký tự). | *(không có trong báo cáo chạy)* |
| TC_UC1.6_28 | Ngày QĐ đúng ngày tuyển dụng (min) | Ngày quyết định: `01/09/2020`, Số QĐ: `102/QĐ-KT-2020` | Như TC_UC1.6_23 (lưu ngày `01/09/2020`). | *(không có trong báo cáo chạy)* |
| TC_UC1.6_29 | Ngày QĐ sau ngày tuyển dụng 1 ngày (min+) | Ngày quyết định: `02/09/2020`, Số QĐ: `103/QĐ-KT-2020` | Như TC_UC1.6_23 (lưu ngày `02/09/2020`). | *(không có trong báo cáo chạy)* |
| TC_UC1.6_30 | Ngày QĐ hôm qua (max-) | Ngày quyết định: `08/10/2026` | Như TC_UC1.6_23 (lưu ngày `08/10/2026`). | *(không có trong báo cáo chạy)* |
| TC_UC1.6_31 | Ngày QĐ hôm nay (max) | Ngày quyết định: `09/10/2026` | Như TC_UC1.6_23 (lưu ngày `09/10/2026`). | *(không có trong báo cáo chạy)* |
| TC_UC1.6_32 | Số QĐ 1 ký tự (min) | Số quyết định: `1` | Như TC_UC1.6_23 (lưu Số QĐ `1`). | *(không có trong báo cáo chạy)* |
| TC_UC1.6_33 | Số QĐ 2 ký tự (min+) | Số quyết định: `12` | Như TC_UC1.6_23 (lưu Số QĐ `12`). | *(không có trong báo cáo chạy)* |
| TC_UC1.6_34 | Số QĐ 49 ký tự (max-) | Số quyết định: `1020/QĐ-ĐHTL-TCCB-KT-2026` + `X×24` | Như TC_UC1.6_23 (lưu đủ 49 ký tự). | *(không có trong báo cáo chạy)* |
| TC_UC1.6_35 | Số QĐ 50 ký tự (max) | Số quyết định: `1020/QĐ-ĐHTL-TCCB-KT-2026` + `X×25` | Như TC_UC1.6_23 (lưu đủ 50 ký tự). | *(không có trong báo cáo chạy)* |
| TC_UC1.6_36 | Trùng Số QĐ cũ cùng nhân sự nhưng khác năm | Mã NS: `CB2026001`, Ngày QĐ: `15/05/2026`, Số QĐ: `010/QĐ-KT-2025` | Lưu thành công vì khác năm (`2026 ≠ 2025`). | *(không có trong báo cáo chạy)* |
| TC_UC1.6_37 | Trùng Số QĐ cùng năm nhưng khác nhân sự | Mã NS: `CB2026001`, Ngày QĐ: `15/05/2026`, Số QĐ: `200/QĐ-KT-2026` | Lưu thành công vì khác nhân sự (`CB2026001 ≠ CB2026002`). | *(không có trong báo cáo chạy)* |
| TC_UC1.6_38 | Số tiền thưởng để trống | Số tiền thưởng: *(trống)* | Như TC_UC1.6_23 (cột Số tiền thưởng lưu rỗng). | *(không có trong báo cáo chạy)* |
| TC_UC1.6_39 | Số tiền thưởng bằng 0 (min) | Số tiền thưởng: `0` | Như TC_UC1.6_23 (lưu `0`). | *(không có trong báo cáo chạy)* |
| TC_UC1.6_40 | Số tiền thưởng bằng 0.01 (min+) | Số tiền thưởng: `0.01` | Như TC_UC1.6_23 (lưu `0.01`). | *(không có trong báo cáo chạy)* |
| TC_UC1.6_41 | Khen thưởng tinh thần không nhập tiền | Loại: `Khen thưởng tinh thần`, Số tiền thưởng: *(trống)* | Lưu thành công bản ghi khen thưởng tinh thần. | *(không có trong báo cáo chạy)* |

**b) Mã kịch bản kiểm thử**

Tệp `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts` (các hàm dùng chung – đăng nhập, khôi phục dữ liệu, so khớp thông báo, nhập ngày – nằm trong `tests/support/`, xem phần chung):

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.6: GHI NHẬN ĐÁNH GIÁ CHO NHÂN SỰ (Nguyễn Hồng Phúc)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.6_01 … TC_UC1.6_41.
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
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.6_01 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_02 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_03 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_04 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_05 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_06 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_07 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_08 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_09 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_10 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_11 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_12 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_13 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_14 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_15 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_16 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_17 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_18 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_19 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_20 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_21 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_22 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_23 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_24 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_25 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_26 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_27 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_28 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_29 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_30 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_31 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_32 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_33 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_34 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_35 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_36 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_37 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_38 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_39 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_40 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.6_41 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |

### KIỂM THỬ TỰ ĐỘNG - USE CASE 1.7: BỔ NHIỆM VÀ ĐIỀU CHUYỂN NHÂN SỰ CHO ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts`. Trong 23 ca hộp đen đã thiết kế: **0 đạt / 0 không đạt / 23 chưa có kết quả** trong báo cáo chạy.

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.7_01 | Đơn vị đích đã giải thể | Đơn vị đích: `Trung tâm Tin học` (Giải thể) | Báo "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm"; không mở hộp thoại. | *(không có trong báo cáo chạy)* |
| TC_UC1.7_02 | Đơn vị đích đã sáp nhập | Đơn vị đích: `Phòng Quản trị` (Sáp nhập) | Như TC_UC1.7_01. | *(không có trong báo cáo chạy)* |
| TC_UC1.7_03 | Nhấn "Hủy" trên hộp thoại | Bộ chuẩn | Đóng hộp thoại; `CB2026010` vẫn `"Đang chờ xét"`, không có bổ nhiệm mới. | *(không có trong báo cáo chạy)* |
| TC_UC1.7_04 | Điều chuyển nhưng chưa chọn Đơn vị nguồn | Loại: `Điều chuyển`, Đơn vị nguồn: *(trống)*, Ngày bắt đầu: `20/05/2027` | Báo "Vui lòng chọn đơn vị nguồn để điều chuyển"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.7_05 | Đơn vị nguồn trùng Đơn vị đích | Loại: `Điều chuyển`, Đơn vị nguồn: `Khoa CNTT`, Nhân sự: `CB2026001` | Báo "Đơn vị nguồn không được trùng đơn vị đích"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.7_06 | Chưa chọn nhân sự | Nhân sự: *(chưa chọn)* | Báo "Vui lòng nhập đầy đủ thông tin"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.7_07 | Ngày bắt đầu để trống | Ngày bắt đầu: *(trống)* | Báo "Vui lòng nhập đầy đủ thông tin"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.7_08 | Ngày bắt đầu không có thật | Ngày bắt đầu: `31/11/2026` | Báo "Ngày bắt đầu không hợp lệ"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.7_09 | Ngày bắt đầu ở quá khứ (min-) | Ngày bắt đầu: `08/10/2026` (hôm nay `09/10/2026`) | Báo "Ngày bắt đầu không được ở trong quá khứ"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.7_10 | Nhân sự đã thôi việc | Nhân sự: `CB2025108` (`Đã thôi việc`) | Báo "Nhân sự đã thôi việc, không thể bổ nhiệm"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.7_11 | Nhân sự chưa có hợp đồng hợp lệ | Nhân sự: `CB2026015` (`Chưa hợp đồng`) | Báo "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.7_12 | Nhân sự đã bổ nhiệm tại đơn vị đích | Nhân sự: `CB2026001` (đang ở `Khoa CNTT`) | Báo "Nhân sự đã được bổ nhiệm tại đơn vị này"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.7_13 | Nhân sự đang ở đơn vị khác nhưng chọn Chờ xét | Loại: `Nhân sự chờ xét`, Nhân sự: `CB2026011` (đang ở `Phòng Thiết bị`) | Báo "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.7_14 | Ngày bắt đầu trước ngày thành lập đơn vị | Đơn vị đích: `Đơn vị mới`, Nhân sự: `CB2026010`, Ngày bắt đầu: `10/10/2026` | Báo "Ngày bắt đầu không được trước ngày thành lập đơn vị"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.7_15 | Ngày bắt đầu sau ngày hết hạn HĐ (max+) | Ngày bắt đầu: `01/01/2028` (HĐ `CB2026010` hết hạn `31/12/2027`) | Báo "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.7_16 | Đơn vị đã có người giữ chức vụ trưởng | Đơn vị đích: `Khoa Cơ khí`, Nhân sự: `CB2026010`, Chức vụ: `Trưởng khoa` | Báo "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới"; không lưu. | *(không có trong báo cáo chạy)* |
| TC_UC1.7_17 | Bổ nhiệm thành công – danh nghĩa | Bộ chuẩn (`CB2026010`, `Không chức vụ`, `20/05/2027`) | Báo "Bổ nhiệm thành công"; `CB2026010` hiện trong danh sách `Khoa CNTT`, trạng thái `"Đang công tác"`. | *(không có trong báo cáo chạy)* |
| TC_UC1.7_18 | Ngày bắt đầu là hôm nay (min) | Ngày bắt đầu: `09/10/2026` | Như TC_UC1.7_17 (ngày bổ nhiệm `09/10/2026`). | *(không có trong báo cáo chạy)* |
| TC_UC1.7_19 | Ngày bắt đầu là ngày mai (min+) | Ngày bắt đầu: `10/10/2026` | Như TC_UC1.7_17 (ngày bổ nhiệm `10/10/2026`). | *(không có trong báo cáo chạy)* |
| TC_UC1.7_20 | Ngày bắt đầu trước hết hạn HĐ 1 ngày (max-) | Ngày bắt đầu: `30/12/2027` | Như TC_UC1.7_17 (ngày bổ nhiệm `30/12/2027`). | *(không có trong báo cáo chạy)* |
| TC_UC1.7_21 | Ngày bắt đầu đúng ngày hết hạn HĐ (max) | Ngày bắt đầu: `31/12/2027` | Như TC_UC1.7_17 (ngày bổ nhiệm `31/12/2027`). | *(không có trong báo cáo chạy)* |
| TC_UC1.7_22 | Bổ nhiệm nhân sự HĐ Chờ gia hạn làm Trưởng khoa | Nhân sự: `CB2026012` (HĐ `"Chờ gia hạn"` đến `31/10/2026`), Chức vụ: `Trưởng khoa`, Ngày bắt đầu: `15/10/2026` | Báo "Bổ nhiệm thành công"; `CB2026012` làm `Trưởng khoa` tại `Khoa CNTT`, trạng thái `"Đang công tác"`. | *(không có trong báo cáo chạy)* |
| TC_UC1.7_23 | Điều chuyển nhân sự từ đơn vị khác | Loại: `Điều chuyển`, Nguồn: `Phòng Thiết bị`, Nhân sự: `CB2026011`, Chức vụ: `Giảng viên`, Ngày: `15/10/2026` | Báo "Bổ nhiệm thành công"; bổ nhiệm cũ của `CB2026011` ở `Phòng Thiết bị` kết thúc (`endedOn = 15/10/2026`); `CB2026011` hiện ở `Khoa CNTT` với chức vụ `Giảng viên`. | *(không có trong báo cáo chạy)* |

**b) Mã kịch bản kiểm thử**

Tệp `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts` (các hàm dùng chung – đăng nhập, khôi phục dữ liệu, so khớp thông báo, nhập ngày – nằm trong `tests/support/`, xem phần chung):

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.7: BỔ NHIỆM VÀ ĐIỀU CHUYỂN NHÂN SỰ CHO ĐƠN VỊ TỔ CHỨC NHÂN SỰ (Nguyễn Hồng Phúc)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.7_01 … TC_UC1.7_23.
import type { Page } from "@playwright/test";
import { sql } from "./support/db";
import { expect, expectMessage, expectMessageSoft, isoDate, loginTccb, test, typeDate } from "./support/fixtures";
import { unitId } from "./support/test-data";

const MSG = {
  inactiveUnit: "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm",
  missingSource: "Vui lòng chọn đơn vị nguồn để điều chuyển",
  sameUnit: "Đơn vị nguồn không được trùng đơn vị đích",
  missingRequired: "Vui lòng nhập đầy đủ thông tin",
  invalidDate: "Ngày bắt đầu không hợp lệ",
  pastDate: "Ngày bắt đầu không được ở trong quá khứ",
  terminated: "Nhân sự đã thôi việc, không thể bổ nhiệm",
  noValidContract: "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm",
  alreadyHere: "Nhân sự đã được bổ nhiệm tại đơn vị này",
  mustTransfer: "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển",
  beforeFounded: "Ngày bắt đầu không được trước ngày thành lập đơn vị",
  afterContract: "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự",
  headExists: "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới",
  success: "Bổ nhiệm thành công",
};

async function activeAssignmentRow(staffCode: string) {
  const [r] = await sql(
    `select a.id, a.org_unit_id, o.unit_name, a.position_title, a.started_on::text started_on,
            a.ended_on::text ended_on, e.work_status
       from employee_assignments a
       join employees e on e.id = a.employee_id
       join org_units o on o.id = a.org_unit_id
      where e.staff_code = $1 and a.ended_on is null order by a.created_at desc limit 1`,
    [staffCode],
  );
  return r ?? null;
}

async function resetAssignments() {
  await sql(`delete from employee_assignments where employee_id in (select id from employees where staff_code in ('CB2026010','CB2026012'))`);
  await sql(`update employees set work_status = 'pending', current_org_unit_id = null, current_position_title = null where staff_code in ('CB2026010','CB2026012')`);
}

test.describe("UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự", () => {
  test.beforeEach(async ({ page }) => {
    await resetAssignments();
    await loginTccb(page);
  });

  async function gotoUnitStaff(page: Page, unitCode: string) {
    const id = await unitId(unitCode);
    await page.goto(`/org-units/${id}/staff`);
  }

  async function pickComboboxOption(page: Page, placeholder: string, keyword: string) {
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await dlg.getByRole("combobox").filter({ hasText: placeholder }).first().click();
    await page.getByPlaceholder("Tìm kiếm...").fill(keyword).catch(() => {});
    await page.getByRole("option", { name: new RegExp(keyword) }).first().click();
  }

  async function pickPosition(page: Page, title: string) {
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await dlg.getByRole("combobox").last().click();
    await page.getByRole("option", { name: title, exact: true }).click();
  }

  test("TC_UC1.7_01 – Đơn vị đích đã giải thể", async ({ page }) => {
    await gotoUnitStaff(page, "TTTH");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    await expectMessage(page, MSG.inactiveUnit);
    await expect(page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" })).toHaveCount(0);
  });

  test("TC_UC1.7_02 – Đơn vị đích đã sáp nhập", async ({ page }) => {
    await gotoUnitStaff(page, "PQT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    await expectMessage(page, MSG.inactiveUnit);
    await expect(page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" })).toHaveCount(0);
  });

  test("TC_UC1.7_03 – Nhấn Hủy trên hộp thoại", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await typeDate(dlg.locator('input[type="date"]'), "20/05/2027");
    await dlg.getByRole("button", { name: "Hủy" }).click();
    await expect(dlg).toHaveCount(0);
    expect(await activeAssignmentRow("CB2026010")).toBeNull();
  });

  test("TC_UC1.7_04 – Điều chuyển nhưng chưa chọn Đơn vị nguồn", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await dlg.getByRole("button", { name: "Điều chuyển từ đơn vị khác" }).click();
    await typeDate(dlg.locator('input[type="date"]'), "20/05/2027");
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.missingRequired);
  });

  test("TC_UC1.7_05 – Đơn vị nguồn trùng Đơn vị đích", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await dlg.getByRole("button", { name: "Điều chuyển từ đơn vị khác" }).click();
    await expect(dlg.getByText("Chọn đơn vị nguồn...")).toBeVisible();
    // Giao diện lọc bỏ đơn vị đích khỏi danh sách đơn vị nguồn; kiểm tra bảo vệ nghiệp vụ ở máy chủ
    await expectMessageSoft(page, MSG.sameUnit);
  });

  test("TC_UC1.7_06 – Chưa chọn nhân sự", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await typeDate(dlg.locator('input[type="date"]'), "20/05/2027");
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.missingRequired);
  });

  test("TC_UC1.7_07 – Ngày bắt đầu để trống", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
    await typeDate(dlg.locator('input[type="date"]'), "");
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.missingRequired);
  });

  test("TC_UC1.7_08 – Ngày bắt đầu không có thật (31/11/2026)", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
    await typeDate(dlg.locator('input[type="date"]'), "31/11/2026");
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.invalidDate);
  });

  test("TC_UC1.7_09 – Ngày bắt đầu ở quá khứ (min-)", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
    await typeDate(dlg.locator('input[type="date"]'), "08/10/2026");
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.pastDate);
  });

  test("TC_UC1.7_10 – Nhân sự đã thôi việc (CB2025108)", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2025108");
    await expectMessageSoft(page, MSG.terminated);
  });

  test("TC_UC1.7_11 – Nhân sự chưa có hợp đồng hợp lệ (CB2026015)", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026015");
    await expectMessageSoft(page, MSG.noValidContract);
  });

  test("TC_UC1.7_12 – Nhân sự đã bổ nhiệm tại đơn vị đích (CB2026001)", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await dlg.getByRole("button", { name: "Điều chuyển từ đơn vị khác" }).click();
    await expectMessageSoft(page, MSG.alreadyHere);
  });

  test("TC_UC1.7_13 – Nhân sự đang ở đơn vị khác nhưng chọn Chờ xét", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026011");
    await expectMessageSoft(page, MSG.mustTransfer);
  });

  test("TC_UC1.7_14 – Ngày bắt đầu trước ngày thành lập đơn vị", async ({ page }) => {
    await gotoUnitStaff(page, "DVM");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
    await typeDate(dlg.locator('input[type="date"]'), "10/10/2026");
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.beforeFounded);
  });

  test("TC_UC1.7_15 – Ngày bắt đầu sau ngày hết hạn HĐ (max+)", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
    await typeDate(dlg.locator('input[type="date"]'), "01/01/2028");
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.afterContract);
  });

  test("TC_UC1.7_16 – Đơn vị đã có người giữ chức vụ trưởng", async ({ page }) => {
    await gotoUnitStaff(page, "CK");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
    await pickPosition(page, "Trưởng khoa");
    await typeDate(dlg.locator('input[type="date"]'), "20/05/2027");
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.headExists);
  });

  const dateBoundaries: Array<[string, string, string]> = [
    ["TC_UC1.7_17", "Bổ nhiệm thành công – danh nghĩa", "20/05/2027"],
    ["TC_UC1.7_18", "Ngày bắt đầu là hôm nay (min)", "09/10/2026"],
    ["TC_UC1.7_19", "Ngày bắt đầu là ngày mai (min+)", "10/10/2026"],
    ["TC_UC1.7_20", "Ngày bắt đầu trước hết hạn HĐ 1 ngày (max-)", "30/12/2027"],
    ["TC_UC1.7_21", "Ngày bắt đầu đúng ngày hết hạn HĐ (max)", "31/12/2027"],
  ];

  for (const [id, title, startedOn] of dateBoundaries) {
    test(`${id} – ${title}`, async ({ page }) => {
      await gotoUnitStaff(page, "CNTT");
      await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
      const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
      await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
      await typeDate(dlg.locator('input[type="date"]'), startedOn);
      await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
      await expectMessageSoft(page, MSG.success);
      const row = await activeAssignmentRow("CB2026010");
      expect(row?.started_on).toBe(isoDate(startedOn));
      expect(row?.work_status).toBe("working");
    });
  }

  test("TC_UC1.7_22 – Bổ nhiệm nhân sự HĐ Chờ gia hạn làm Trưởng khoa", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026012");
    await pickPosition(page, "Trưởng khoa");
    await typeDate(dlg.locator('input[type="date"]'), "15/10/2026");
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.success);
    const row = await activeAssignmentRow("CB2026012");
    expect(row?.position_title).toBe("Trưởng khoa");
    expect(row?.work_status).toBe("working");
  });

  test("TC_UC1.7_23 – Điều chuyển nhân sự từ đơn vị khác", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await dlg.getByRole("button", { name: "Điều chuyển từ đơn vị khác" }).click();
    await pickComboboxOption(page, "Chọn đơn vị nguồn...", "Phòng Thiết bị");
    await pickComboboxOption(page, "Tìm kiếm nhân sự đang công tác...", "CB2026011");
    await pickPosition(page, "Giảng viên");
    await typeDate(dlg.locator('input[type="date"]'), "15/10/2026");
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.success);
    const row = await activeAssignmentRow("CB2026011");
    expect(row?.position_title).toBe("Giảng viên");
    expect(row?.started_on).toBe("2026-10-15");
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.7_01 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.7_02 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.7_03 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.7_04 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.7_05 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.7_06 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.7_07 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.7_08 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.7_09 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.7_10 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.7_11 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.7_12 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.7_13 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.7_14 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.7_15 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.7_16 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.7_17 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.7_18 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.7_19 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.7_20 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.7_21 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.7_22 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
| TC_UC1.7_23 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy. |
