**Nguyễn Hồng Phúc – 2351170611**

**Phân hệ: Quản lý Tài khoản & Biến động Nhân sự**

**Kiểm thử tự động (Automation testing – Playwright)**

### KIỂM THỬ TỰ ĐỘNG - USE CASE 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.5-them-tai-khoan.spec.ts`. Trong 26 ca hộp đen đã thiết kế: **12 đạt / 6 không đạt / 8 chưa có kết quả** trong báo cáo chạy (tỷ lệ đạt 46,2%).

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
| TC_UC1.5_13 | Thêm thành công – giá trị danh nghĩa | Email: `long.dv@tlu.edu.vn` (18 ký tự), Hồ sơ `CB010`, Vai trò `Cán bộ nhân sự` | Báo "Tạo tài khoản thành công"; tài khoản `cb010` hiện trong danh sách, trạng thái khởi tạo "Đang hoạt động", vai trò Cán bộ nhân sự, liên kết hồ sơ `CB010`; ghi lịch sử; hộp thư nhận email chứa mật khẩu tạm thời. | `tests/uc-1.5-them-tai-khoan.spec.ts:211` |
| TC_UC1.5_14 | Email dài 254 ký tự (max-) | Email: `E(58)` (254 ký tự), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu đủ 254 ký tự (không bị cắt). | `tests/uc-1.5-them-tai-khoan.spec.ts:211` |
| TC_UC1.5_15 | Email dài 255 ký tự (max) | Email: `E(59)` (255 ký tự), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu đủ 255 ký tự (không bị cắt). | `tests/uc-1.5-them-tai-khoan.spec.ts:211` |
| TC_UC1.5_16 | Email có khoảng trắng đầu/cuối và chữ hoa | Email: `"  Long.DV@TLU.edu.vn "` (2 khoảng trắng đầu, 1 khoảng trắng cuối), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu là `long.dv@tlu.edu.vn` (đã bỏ khoảng trắng, chữ thường); email mật khẩu gửi tới `long.dv@tlu.edu.vn`. | `tests/uc-1.5-them-tai-khoan.spec.ts:248` |
| TC_UC1.5_17 | Email chỉ gồm khoảng trắng | Email: `"   "` (3 khoảng trắng) | Báo "Vui lòng nhập Email"; không tạo tài khoản. | `tests/uc-1.5-them-tai-khoan.spec.ts:263` |
| TC_UC1.5_18 | Hai trường sai cùng lúc – chỉ báo lỗi đầu tiên | Email: *(trống)*, Hồ sơ: `CB010 - Đỗ Văn Long`, Vai trò: *(chưa chọn)* | Chỉ báo "Vui lòng nhập Email" (không báo "Vui lòng chọn vai trò"); biểu mẫu vẫn giữ Hồ sơ `CB010` đã chọn; không tạo tài khoản. | `tests/uc-1.5-them-tai-khoan.spec.ts:271` |
| TC_UC1.5_19 | Email chứa khoảng trắng ở giữa | Email: `"long dv@tlu.edu.vn"` | Báo "Email không đúng định dạng"; không tạo tài khoản. | `tests/uc-1.5-them-tai-khoan.spec.ts:219` *(chưa chạy thực tế)* |
| TC_UC1.5_20 | Email chứa hai dấu chấm liên tiếp | Email: `"long..dv@tlu.edu.vn"` | Báo "Email không đúng định dạng"; không tạo tài khoản. | `tests/uc-1.5-them-tai-khoan.spec.ts:223` *(chưa chạy thực tế)* |
| TC_UC1.5_21 | Hồ sơ nhân sự đã thôi việc | Hồ sơ: `CB2025108 - Nguyễn Văn Nghỉ` (`Đã thôi việc`) | Báo "Không thể tạo tài khoản cho nhân sự đã thôi việc"; không tạo tài khoản. | `tests/uc-1.5-them-tai-khoan.spec.ts:227` *(chưa chạy thực tế)* |
| TC_UC1.5_22 | Mã cán bộ trùng tên đăng nhập đã có | Hồ sơ: `CB016 - Trần Minh Hải` (`userId` rỗng, đã có `username = "cb016"`) | Báo "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác"; không tạo tài khoản. | `tests/uc-1.5-them-tai-khoan.spec.ts:246` *(chưa chạy thực tế)* |
| TC_UC1.5_23 | Phần tên Email dài 65 ký tự (max+ tên) | Email: `long.dv` + `58` chữ `x` + `@tlu.edu.vn` (tên 65 ký tự, tổng 77 ≤ 255) | Báo "Email không đúng định dạng"; không tạo tài khoản. | `tests/uc-1.5-them-tai-khoan.spec.ts:287` *(chưa chạy thực tế)* |
| TC_UC1.5_24 | Nhãn tên miền dài 63 ký tự (max nhãn) | Email: `long.dv@` + `63` chữ `a` + `.tlu.edu.vn` (nhãn 63 ký tự, tổng 82 ≤ 255) | Như TC_UC1.5_13; Email được lưu đủ 82 ký tự. | `tests/uc-1.5-them-tai-khoan.spec.ts:294` *(chưa chạy thực tế)* |
| TC_UC1.5_25 | Nhãn tên miền dài 64 ký tự (max+ nhãn) | Email: `long.dv@` + `64` chữ `a` + `.tlu.edu.vn` (nhãn 64 ký tự, tổng 83 ≤ 255) | Báo "Email không đúng định dạng"; không tạo tài khoản. | `tests/uc-1.5-them-tai-khoan.spec.ts:300` *(chưa chạy thực tế)* |
| TC_UC1.5_26 | Phần tên và nhãn tên miền dài 1 ký tự (min) | Email: `a@t.vn` (phần tên 1 ký tự, nhãn `t` 1 ký tự, tổng 6 ký tự) | Như TC_UC1.5_13; Email được lưu là `a@t.vn`. | `tests/uc-1.5-them-tai-khoan.spec.ts:306` *(chưa chạy thực tế)* |

**b) Mã kịch bản kiểm thử**

Tệp `tests/uc-1.5-them-tai-khoan.spec.ts` (các hàm dùng chung – đăng nhập, khôi phục dữ liệu, so khớp thông báo, nhập ngày – nằm trong `tests/support/`, xem phần chung):

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG (Nguyễn Hồng Phúc)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.5_01 … TC_UC1.5_26.
import type { Locator, Page } from "@playwright/test";
import { sql } from "./support/db";
import { expect, expectMessage, loginOk, test } from "./support/fixtures";
import { SmtpSink, decodeMail } from "./support/smtp-sink";
import { auditCount, ensureEmployee, resetAccountsOfCB010, userRow } from "./support/test-data";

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
  employeeTerminated: "Không thể tạo tài khoản cho nhân sự đã thôi việc",
  usernameTaken: "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác",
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

  test("TC_UC1.5_16 – Email có khoảng trắng đầu/cuối và chữ hoa", async ({ page }) => {
    const mailsBefore = sink.mailsTo(STD.email).length;
    await fill(page, { ...STD, email: "  Long.DV@TLU.edu.vn " });
    await save(page);
    await expectMessage(page, MSG.success);
    const row = await userRow("CB010");
    expect(row, "tạo tài khoản cb010").not.toBeNull();
    expect(row.email, "Email đã bỏ khoảng trắng, chữ thường").toBe(STD.email);
    await expect.poll(() => sink.mailsTo(STD.email).length, "email mật khẩu gửi tới long.dv@tlu.edu.vn").toBe(mailsBefore + 1);
  });

  test("TC_UC1.5_17 – Email chỉ gồm khoảng trắng", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "   " }, MSG.emailEmpty);
  });

  test("TC_UC1.5_18 – Hai trường sai cùng lúc – chỉ báo lỗi đầu tiên", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "", role: null }, MSG.emailEmpty);
    await expect(page.getByText(MSG.roleEmpty), "không báo lỗi Vai trò").toHaveCount(0);
    await expect(dialog(page).getByText(/CB010/).first(), "vẫn giữ Hồ sơ CB010").toBeVisible();
  });

  test("TC_UC1.5_19 – Email chứa khoảng trắng ở giữa", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "long dv@tlu.edu.vn" }, MSG.emailFormat);
  });

  test("TC_UC1.5_20 – Email chứa hai dấu chấm liên tiếp", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "long..dv@tlu.edu.vn" }, MSG.emailFormat);
  });

  test("TC_UC1.5_21 – Hồ sơ nhân sự đã thôi việc", async ({ page }) => {
    const empId = await ensureEmployee({
      code: "CB2025108",
      name: "Nguyễn Văn Nghỉ",
      workStatus: "terminated",
      contractStatus: "expired",
      terminatedOn: "2025-12-31",
    });
    await sql(`delete from auth_users where employee_id = $1 or username = 'cb2025108'`, [empId]);
    try {
      await fill(page, { ...STD, employee: "CB2025108" });
      await save(page);
      await expectMessage(page, MSG.employeeTerminated);
      expect(await userRow("CB2025108"), "không tạo tài khoản cho nhân sự đã thôi việc").toBeNull();
    } finally {
      await sql(`delete from auth_users where employee_id = $1 or username = 'cb2025108'`, [empId]);
    }
  });

  test("TC_UC1.5_22 – Mã cán bộ trùng tên đăng nhập đã có", async ({ page }) => {
    const empId = await ensureEmployee({
      code: "CB016",
      name: "Trần Minh Hải",
      workStatus: "working",
      contractStatus: "valid",
    });
    await sql(`delete from auth_users where employee_id = $1 or username = 'cb016'`, [empId]);
    await sql(
      `insert into auth_users (username, "displayUsername", full_name, email, employee_id, role_id, status)
       values ('cb016', 'CB016', 'Tài khoản CB016 cũ', 'cb016.cu@tlu.edu.vn', null,
               (select id from auth_roles where role_code = 'EMPLOYEE' limit 1), 'active')`,
    );
    try {
      await fill(page, { ...STD, employee: "CB016" });
      await save(page);
      await expectMessage(page, MSG.usernameTaken);
      expect(await accountsCountOfEmployee("CB016"), "không liên kết hồ sơ CB016").toBe(0);
    } finally {
      await sql(`delete from auth_users where employee_id = $1 or username = 'cb016'`, [empId]);
    }
  });

  async function expectCreatedWithEmail(page: Page, email: string) {
    await fill(page, { ...STD, email });
    await save(page);
    await expectMessage(page, MSG.success);
    const info = page.getByRole("dialog", { name: "Thông tin đăng nhập" });
    await expect(info).toBeVisible();
    const password = (await info.locator("dd").nth(1).innerText()).trim();
    await info.getByRole("button", { name: "Đã lưu" }).click();

    const row = await userRow("CB010");
    expect(row.staff_code, "liên kết hồ sơ CB010").toBe("CB010");
    expect(row.email, "Email được lưu đủ, không bị cắt").toBe(email.toLowerCase());
    expect(row.email).toHaveLength(email.length);
    expect(await auditCount(row.id, "CREATE"), "ghi lịch sử").toBe(1);
    await expect.poll(() => sink.mailsTo(email).length).toBe(1);
    expect(decodeMail(sink.mailsTo(email)[0]!.data)).toContain(password);
  }

  test("TC_UC1.5_23 – Phần tên Email dài 65 ký tự (max+ tên)", async ({ page }) => {
    const email = `long.dv${"x".repeat(58)}@tlu.edu.vn`;
    expect(email.split("@")[0]).toHaveLength(65);
    expect(email).toHaveLength(77);
    await expectRejected(page, { ...STD, email }, MSG.emailFormat);
  });

  test("TC_UC1.5_24 – Nhãn tên miền dài 63 ký tự (max nhãn)", async ({ page }) => {
    const email = `long.dv@${"a".repeat(63)}.tlu.edu.vn`;
    expect(email).toHaveLength(82);
    await expectCreatedWithEmail(page, email);
  });

  test("TC_UC1.5_25 – Nhãn tên miền dài 64 ký tự (max+ nhãn)", async ({ page }) => {
    const email = `long.dv@${"a".repeat(64)}.tlu.edu.vn`;
    expect(email).toHaveLength(83);
    await expectRejected(page, { ...STD, email }, MSG.emailFormat);
  });

  test("TC_UC1.5_26 – Phần tên và nhãn tên miền dài 1 ký tự (min)", async ({ page }) => {
    await expectCreatedWithEmail(page, "a@t.vn");
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.5_01 | Đạt | 4.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.5_02 | Đạt | 4.1 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.5_03 | Đạt | 3.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.5_04 | Đạt | 3.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.5_05 | Không đạt | 11.8 | Không thấy thông báo "Email không đúng định dạng". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please include an '@' in the email address. 'long.dvtlu.edu.vn' is missing an '@'." |
| TC_UC1.5_06 | Không đạt | 13.7 | Không thấy thông báo "Email không đúng định dạng". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a part following '@'. 'long.dv@' is incomplete." |
| TC_UC1.5_07 | Không đạt | 13.3 | Không thấy thông báo "Email không được vượt quá 255 ký tự". Hệ thống hiển thị: "Không thể tạo tài khoản" |
| TC_UC1.5_08 | Đạt | 5.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.5_09 | Đạt | 5.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.5_10 | Không đạt | 14.4 | Không thấy thông báo "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác". Hệ thống hiển thị: "Vui lòng chọn hồ sơ nhân sự" |
| TC_UC1.5_11 | Không đạt | 12.4 | Không thấy thông báo "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác". Hệ thống hiển thị: "Hồ sơ nhân sự đã được liên kết với tài khoản khác" |
| TC_UC1.5_12 | Đạt | 6.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.5_13 | Đạt | 7.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.5_14 | Đạt | 6.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.5_15 | Đạt | 5.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.5_16 | Đạt | 4.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.5_17 | Đạt | 4.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.5_18 | Không đạt | 11.3 | không báo lỗi Vai trò (Expected: 0; Received: 1) |
| TC_UC1.5_19 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy (ca mới bổ sung từ đặc tả X1). |
| TC_UC1.5_20 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy (ca mới bổ sung từ đặc tả X1). |
| TC_UC1.5_21 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy (ca mới bổ sung từ đặc tả X2/RB4). |
| TC_UC1.5_22 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy (ca mới bổ sung từ đặc tả X2/RB4). |
| TC_UC1.5_23 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy (ca mới bổ sung cho biên độ dài Ràng buộc (3) của X1). |
| TC_UC1.5_24 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy (ca mới bổ sung cho biên độ dài Ràng buộc (3) của X1). |
| TC_UC1.5_25 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy (ca mới bổ sung cho biên độ dài Ràng buộc (3) của X1). |
| TC_UC1.5_26 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy (ca mới bổ sung cho biên độ dài Ràng buộc (3) của X1). |

**d) Các ca không đạt – đối chiếu mong đợi và thực tế** (6 ca)

| Mã ca | Kết quả mong đợi (bảng hộp đen) | Kết quả thực tế (hệ thống) |
| :--- | :--- | :--- |
| TC_UC1.5_05 | Báo "Email không đúng định dạng"; không tạo tài khoản. | Không thấy thông báo "Email không đúng định dạng". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please include an '@' in the email address. 'long.dvtlu.edu.vn' is missing an '@'." |
| TC_UC1.5_06 | Báo "Email không đúng định dạng"; không tạo tài khoản. | Không thấy thông báo "Email không đúng định dạng". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a part following '@'. 'long.dv@' is incomplete." |
| TC_UC1.5_07 | Báo "Email không được vượt quá 255 ký tự"; không tạo tài khoản. | Không thấy thông báo "Email không được vượt quá 255 ký tự". Hệ thống hiển thị: "Không thể tạo tài khoản" |
| TC_UC1.5_10 | Báo "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"; không tạo tài khoản. | Không thấy thông báo "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác". Hệ thống hiển thị: "Vui lòng chọn hồ sơ nhân sự" |
| TC_UC1.5_11 | Như TC_UC1.5_10; hồ sơ `CB004` vẫn chỉ liên kết tài khoản `cb004`. | Không thấy thông báo "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác". Hệ thống hiển thị: "Hồ sơ nhân sự đã được liên kết với tài khoản khác" |
| TC_UC1.5_18 | Chỉ báo "Vui lòng nhập Email" (không báo "Vui lòng chọn vai trò"); biểu mẫu vẫn giữ Hồ sơ `CB010` đã chọn; không tạo tài khoản. | không báo lỗi Vai trò (Expected: 0; Received: 1) |

*Trích đầu ra của reporter `list` trong lần chạy toàn bộ `npx playwright test` (các dòng của `tests/uc-1.5-them-tai-khoan.spec.ts`; ✓ = đạt, ✘ = không đạt):*

```text
  ✓  306 tests/uc-1.5-them-tai-khoan.spec.ts:93:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_01 – Nhấn "Hủy" trên biểu mẫu (4.0s)
  ✓  307 tests/uc-1.5-them-tai-khoan.spec.ts:104:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_02 – Email để trống (4.1s)
  ✓  308 tests/uc-1.5-them-tai-khoan.spec.ts:112:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_03 – Chưa chọn hồ sơ nhân sự (3.5s)
  ✓  309 tests/uc-1.5-them-tai-khoan.spec.ts:120:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_04 – Chưa chọn vai trò (3.8s)
  ✘  310 tests/uc-1.5-them-tai-khoan.spec.ts:128:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_05 – Email thiếu ký tự @ (11.8s)
  ✘  311 tests/uc-1.5-them-tai-khoan.spec.ts:136:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_06 – Email thiếu tên miền sau @ (13.7s)
  ✘  312 tests/uc-1.5-them-tai-khoan.spec.ts:144:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_07 – Email dài 256 ký tự (max+) (13.3s)
  ✓  313 tests/uc-1.5-them-tai-khoan.spec.ts:153:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_08 – Email trùng email đã có (5.6s)
  ✓  314 tests/uc-1.5-them-tai-khoan.spec.ts:162:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_09 – Email trùng nhưng khác chữ hoa / thường (5.7s)
  ✘  315 tests/uc-1.5-them-tai-khoan.spec.ts:171:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_10 – Hồ sơ nhân sự không tồn tại (14.4s)
  ✘  316 tests/uc-1.5-them-tai-khoan.spec.ts:179:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_11 – Hồ sơ đã có tài khoản (12.4s)
  ✓  317 tests/uc-1.5-them-tai-khoan.spec.ts:192:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_12 – Gửi email mật khẩu tạm thời thất bại (6.3s)
  ✓  318 tests/uc-1.5-them-tai-khoan.spec.ts:211:5 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_13 – Thêm thành công – giá trị danh nghĩa (7.4s)
  ✓  319 tests/uc-1.5-them-tai-khoan.spec.ts:211:5 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_14 – Email dài 254 ký tự (max-) (6.8s)
  ✓  320 tests/uc-1.5-them-tai-khoan.spec.ts:211:5 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_15 – Email dài 255 ký tự (max) (5.9s)
  ✓  321 tests/uc-1.5-them-tai-khoan.spec.ts:248:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_16 – Email có khoảng trắng đầu/cuối và chữ hoa (4.9s)
  ✓  322 tests/uc-1.5-them-tai-khoan.spec.ts:263:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_17 – Email chỉ gồm khoảng trắng (4.2s)
  ✘  323 tests/uc-1.5-them-tai-khoan.spec.ts:271:3 › UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_18 – Hai trường sai cùng lúc – chỉ báo lỗi đầu tiên (11.3s)
```

**Nhận xét – lỗi phát hiện**

- **TC_UC1.5_05, 06:** ô Email là `<input type="email">`, trình duyệt tự chặn gửi biểu mẫu và hiện bong bóng tiếng Anh ("Please include an '@'…"), câu "Email không đúng định dạng" của hệ thống không bao giờ hiện ra.
- **TC_UC1.5_07:** Email 256 ký tự lọt qua kiểm tra phía máy khách, máy chủ báo chung "Không thể tạo tài khoản" (lỗi do cột Email chỉ có 255 ký tự) thay vì "Email không được vượt quá 255 ký tự".
- **TC_UC1.5_10:** ô chọn hồ sơ chỉ gợi ý hồ sơ có thật; gõ `CB998` không có gì để chọn nên hệ thống báo "Vui lòng chọn hồ sơ nhân sự" thay cho thông báo của đặc tả.
- **TC_UC1.5_11:** danh sách gợi ý vẫn có hồ sơ đã liên kết tài khoản; máy chủ báo "Hồ sơ nhân sự đã được liên kết với tài khoản khác" – khác câu chung của đặc tả.
- **Điều kiện môi trường của TC_UC1.5_12–15:** cấu hình mẫu ghi `SMTP_SECURE=false`, nhưng ứng dụng hiểu chuỗi `"false"` là `true` và bật TLS, không kết nối được tới máy chủ thư kiểm thử. Nhóm để trống biến này để tắt TLS, rồi kiểm thử cả hai trường hợp gửi thư thành công và thất bại.
- **Ca bổ sung (TC_UC1.5_16–18):** Email có khoảng trắng hai đầu và chữ hoa được chuẩn hóa về `long.dv@tlu.edu.vn` (đạt); Email chỉ gồm khoảng trắng bị chặn đúng (đạt). TC_18 không đạt: Email trống và chưa chọn Vai trò thì hệ thống báo **cả hai** lỗi cùng lúc, không theo RB2 "chỉ báo lỗi đầu tiên".
- **Ca mới mở rộng đặc tả (TC_UC1.5_19–26):** Đã viết kịch bản Playwright cho email có khoảng trắng ở giữa / `..`, các biên độ dài phần tên (`1, 65`) và nhãn tên miền (`1, 63, 64`) của Ràng buộc (3), hồ sơ `"Đã thôi việc"` (`CB2025108`) và trùng `username` theo `staffCode` (`CB016`); các ca này đang ở trạng thái *Chưa có kết quả* (chờ chạy bổ sung trên môi trường `ptdapm` + PostgreSQL).

### KIỂM THỬ TỰ ĐỘNG - USE CASE 1.6: GHI NHẬN ĐÁNH GIÁ CHO NHÂN SỰ

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.6-ghi-nhan-danh-gia.spec.ts`. Trong 56 ca hộp đen đã thiết kế: **42 đạt / 14 không đạt / 0 chưa có kết quả** trong báo cáo chạy (tỷ lệ đạt 75,0%).

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.6_01 | Mã nhân sự để trống | Mã nhân sự: *(trống)* | Báo "Vui lòng nhập mã nhân sự"; không mở biểu mẫu chi tiết. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:108` |
| TC_UC1.6_02 | Mã nhân sự không tồn tại | Mã nhân sự: `CB999999` | Báo "Không tìm thấy nhân sự"; không mở biểu mẫu chi tiết. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:117` |
| TC_UC1.6_03 | Nhân sự đã thôi việc | Mã nhân sự: `CB2025108` | Báo "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc."; không mở biểu mẫu chi tiết. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:126` |
| TC_UC1.6_04 | Nhấn "Hủy" trên biểu mẫu | Bộ chuẩn Khen thưởng | Đóng hộp thoại; không thêm bản đánh giá nào cho `CB2026001`. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:135` |
| TC_UC1.6_05 | Tên khen thưởng để trống | Tên khen thưởng: *(trống)* | Báo "Tên khen thưởng không được để trống"; không lưu. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:147` |
| TC_UC1.6_06 | Tên khen thưởng chỉ gồm khoảng trắng | Tên khen thưởng: `"   "` | Báo "Tên khen thưởng không được để trống"; không lưu. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:152` |
| TC_UC1.6_07 | Tên khen thưởng 256 ký tự (max+) | Tên khen thưởng: `T×256` | Báo "Tên đánh giá không được vượt quá 255 ký tự"; không lưu. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:157` |
| TC_UC1.6_08 | Ngày quyết định để trống | Ngày quyết định: *(trống)* | Báo "Ngày quyết định không được để trống"; không lưu. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:162` |
| TC_UC1.6_09 | Ngày quyết định không có thật | Ngày quyết định: `31/02/2026` | Báo "Ngày quyết định không hợp lệ"; không lưu. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:167` |
| TC_UC1.6_10 | Ngày QĐ trước ngày tuyển dụng (min-) | Ngày quyết định: `31/08/2020` (tuyển dụng `01/09/2020`) | Báo "Ngày quyết định không được trước ngày tuyển dụng của nhân sự"; không lưu. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:172` |
| TC_UC1.6_11 | Ngày QĐ sau hôm nay (max+) | Ngày quyết định: `10/10/2026` (hôm nay `09/10/2026`) | Báo "Ngày quyết định không được sau ngày hiện tại"; không lưu. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:177` |
| TC_UC1.6_12 | Kỷ luật thiếu Lý do | Loại: `Kỷ luật hành chính`, Tên: `Vi phạm quy chế`, Ngày: `15/05/2026`, Lý do: *(trống)*, Hình thức: `Khiển trách` | Báo "Lý do không được để trống"; không lưu. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:182` |
| TC_UC1.6_13 | Kỷ luật thiếu Hình thức xử lý | Lý do: `Đi muộn nhiều lần`, Hình thức xử lý: *(trống)* | Báo "Hình thức xử lý không được để trống"; không lưu. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:200` |
| TC_UC1.6_14 | Ghi nhận kỷ luật thành công | Loại: `Kỷ luật hành chính`, Tên: `Vi phạm quy chế`, Ngày: `15/05/2026`, Lý do: `Đi muộn nhiều lần`, Hình thức: `Khiển trách`, Hiển thị: Sai/Sai | Báo "Ghi nhận kỷ luật thành công"; lưu bản ghi kỷ luật (các cột khen thưởng trống, `visibleToEmployee = false`, `visibleToTckt = false`), ghi lịch sử. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:218` |
| TC_UC1.6_15 | Khen thưởng thiếu Loại khen thưởng | Loại khen thưởng: *(trống)* | Báo "Loại khen thưởng không được để trống"; không lưu. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:241` |
| TC_UC1.6_16 | Khen thưởng thiếu Nội dung | Nội dung: *(trống)* | Báo "Nội dung không được để trống"; không lưu. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:246` |
| TC_UC1.6_17 | Số quyết định để trống | Số quyết định: *(trống)* | Báo "Số quyết định không được để trống"; không lưu. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:251` |
| TC_UC1.6_18 | Số quyết định 51 ký tự (max+) | Số quyết định: `1020/QĐ-ĐHTL-TCCB-KT-2026` + `X×26` | Báo "Số quyết định không được vượt quá 50 ký tự"; không lưu. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:256` |
| TC_UC1.6_19 | Số tiền thưởng quá 2 chữ số thập phân | Số tiền thưởng: `1000.123` | Báo "Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân"; không lưu. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:261` |
| TC_UC1.6_20 | Số tiền thưởng âm (min-) | Số tiền thưởng: `-0.01` | Báo "Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân"; không lưu. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:266` |
| TC_UC1.6_21 | Khen thưởng tinh thần nhưng nhập tiền > 0 | Loại: `Khen thưởng tinh thần`, Số tiền thưởng: `500000` | Báo "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; không lưu. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:271` |
| TC_UC1.6_22 | Trùng Số QĐ cùng nhân sự cùng năm | Mã NS: `CB2026001`, Ngày QĐ: `15/05/2026`, Số QĐ: `099/QĐ-KT-2026` | Báo `Số quyết định "099/QĐ-KT-2026" đã tồn tại trong năm 2026. Vui lòng sử dụng số quyết định khác.`; không lưu. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:277` |
| TC_UC1.6_23 | Khen thưởng thành công – danh nghĩa | Bộ chuẩn Khen thưởng | Báo "Ghi nhận khen thưởng thành công"; bản ghi hiện trên hồ sơ `CB2026001` (đủ Tên 128, Số QĐ `1020/QĐ-ĐHTL-TCCB-KT-2026` 25 ký tự, Tiền `1500000.50`), ghi lịch sử `CREATE`. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324` |
| TC_UC1.6_24 | Tên khen thưởng 1 ký tự (min) | Tên khen thưởng: `A` | Như TC_UC1.6_23 (lưu Tên `A`). | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324` |
| TC_UC1.6_25 | Tên khen thưởng 2 ký tự (min+) | Tên khen thưởng: `AB` | Như TC_UC1.6_23 (lưu Tên `AB`). | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324` |
| TC_UC1.6_26 | Tên khen thưởng 254 ký tự (max-) | Tên khen thưởng: `T×254` | Như TC_UC1.6_23 (lưu đủ 254 ký tự). | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324` |
| TC_UC1.6_27 | Tên khen thưởng 255 ký tự (max) | Tên khen thưởng: `T×255` | Như TC_UC1.6_23 (lưu đủ 255 ký tự). | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324` |
| TC_UC1.6_28 | Ngày QĐ đúng ngày tuyển dụng (min) | Ngày quyết định: `01/09/2020`, Số QĐ: `102/QĐ-KT-2020` | Như TC_UC1.6_23 (lưu ngày `01/09/2020`). | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324` |
| TC_UC1.6_29 | Ngày QĐ sau ngày tuyển dụng 1 ngày (min+) | Ngày quyết định: `02/09/2020`, Số QĐ: `103/QĐ-KT-2020` | Như TC_UC1.6_23 (lưu ngày `02/09/2020`). | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324` |
| TC_UC1.6_30 | Ngày QĐ hôm qua (max-) | Ngày quyết định: `08/10/2026` | Như TC_UC1.6_23 (lưu ngày `08/10/2026`). | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324` |
| TC_UC1.6_31 | Ngày QĐ hôm nay (max) | Ngày quyết định: `09/10/2026` | Như TC_UC1.6_23 (lưu ngày `09/10/2026`). | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324` |
| TC_UC1.6_32 | Số QĐ 1 ký tự (min) | Số quyết định: `1` | Như TC_UC1.6_23 (lưu Số QĐ `1`). | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324` |
| TC_UC1.6_33 | Số QĐ 2 ký tự (min+) | Số quyết định: `12` | Như TC_UC1.6_23 (lưu Số QĐ `12`). | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324` |
| TC_UC1.6_34 | Số QĐ 49 ký tự (max-) | Số quyết định: `1020/QĐ-ĐHTL-TCCB-KT-2026` + `X×24` | Như TC_UC1.6_23 (lưu đủ 49 ký tự). | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324` |
| TC_UC1.6_35 | Số QĐ 50 ký tự (max) | Số quyết định: `1020/QĐ-ĐHTL-TCCB-KT-2026` + `X×25` | Như TC_UC1.6_23 (lưu đủ 50 ký tự). | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324` |
| TC_UC1.6_36 | Trùng Số QĐ cũ cùng nhân sự nhưng khác năm | Mã NS: `CB2026001`, Ngày QĐ: `15/05/2026`, Số QĐ: `010/QĐ-KT-2025` | Lưu thành công vì khác năm (`2026 ≠ 2025`). | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324` |
| TC_UC1.6_37 | Trùng Số QĐ cùng năm nhưng khác nhân sự | Mã NS: `CB2026001`, Ngày QĐ: `15/05/2026`, Số QĐ: `200/QĐ-KT-2026` | Lưu thành công vì khác nhân sự (`CB2026001 ≠ CB2026002`). | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324` |
| TC_UC1.6_38 | Số tiền thưởng để trống | Số tiền thưởng: *(trống)* | Như TC_UC1.6_23 (cột Số tiền thưởng lưu rỗng). | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324` |
| TC_UC1.6_39 | Số tiền thưởng bằng 0 (min) | Số tiền thưởng: `0` | Như TC_UC1.6_23 (lưu `0`). | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324` |
| TC_UC1.6_40 | Số tiền thưởng bằng 0.01 (min+) | Số tiền thưởng: `0.01` | Như TC_UC1.6_23 (lưu `0.01`). | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324` |
| TC_UC1.6_41 | Khen thưởng tinh thần không nhập tiền | Loại: `Khen thưởng tinh thần`, Số tiền thưởng: *(trống)* | Lưu thành công bản ghi khen thưởng tinh thần. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324` |
| TC_UC1.6_42 | Nhấn "Hủy" ở bước tra cứu | Mã nhân sự: `CB2026001`, Loại: `Khen thưởng` | Đóng hộp thoại; không mở biểu mẫu chi tiết; không thêm bản đánh giá nào cho `CB2026001`. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:344` |
| TC_UC1.6_43 | Kỷ luật – Tên kỷ luật để trống | Tên kỷ luật: *(trống)* | Báo "Tên kỷ luật không được để trống"; không lưu. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:403` |
| TC_UC1.6_44 | Kỷ luật – Ngày QĐ sau hôm nay (max+) | Ngày quyết định: `10/10/2026` (hôm nay `09/10/2026`) | Báo "Ngày quyết định không được sau ngày hiện tại"; không lưu. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:408` |
| TC_UC1.6_45 | Kỷ luật thiếu Loại kỷ luật | Loại kỷ luật: *(trống)* | Báo "Loại kỷ luật không được để trống"; không lưu. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:413` |
| TC_UC1.6_46 | Hình thức xử lý 256 ký tự (max+) | Hình thức xử lý: `H×256` | Báo "Hình thức xử lý không được vượt quá 255 ký tự"; không lưu. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:418` |
| TC_UC1.6_47 | Hình thức xử lý 1 ký tự (min) | Hình thức xử lý: `K` | Báo "Ghi nhận kỷ luật thành công"; lưu Hình thức xử lý `K`, ghi lịch sử. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:425` |
| TC_UC1.6_48 | Hình thức xử lý 2 ký tự (min+) | Hình thức xử lý: `KT` | Như TC_UC1.6_47 (lưu `KT`). | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:425` |
| TC_UC1.6_49 | Hình thức xử lý 254 ký tự (max-) | Hình thức xử lý: `H×254` | Như TC_UC1.6_47 (lưu đủ 254 ký tự). | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:425` |
| TC_UC1.6_50 | Hình thức xử lý 255 ký tự (max) | Hình thức xử lý: `H×255` | Như TC_UC1.6_47 (lưu đủ 255 ký tự, không bị cắt). | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:425` |
| TC_UC1.6_51 | Số quyết định chỉ gồm khoảng trắng | Số quyết định: `"   "` (3 khoảng trắng) | Báo "Số quyết định không được để trống"; không lưu. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:439` |
| TC_UC1.6_52 | Số tiền thưởng không phải là số | Số tiền thưởng: `abc` | Báo "Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân"; không lưu. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:444` |
| TC_UC1.6_53 | Khen thưởng tinh thần, tiền 0.01 (biên RB5) | Loại: `Khen thưởng tinh thần`, Số tiền thưởng: `0.01` | Báo "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; không lưu. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:449` |
| TC_UC1.6_54 | Ngày QĐ 29/02 năm không nhuận | Ngày quyết định: `29/02/2026` | Báo "Ngày quyết định không hợp lệ"; không lưu. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:455` |
| TC_UC1.6_55 | Ngày QĐ 29/02 năm nhuận | Ngày quyết định: `29/02/2024` | Như TC_UC1.6_23 (lưu ngày `29/02/2024`; Số QĐ `1020/QĐ-ĐHTL-TCCB-KT-2026` chưa có trong năm 2024 nên không trùng). | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:467` |
| TC_UC1.6_56 | Khen thưởng tinh thần, tiền 0 (biên RB5) | Loại: `Khen thưởng tinh thần`, Số tiền thưởng: `0` | Lưu thành công bản ghi khen thưởng tinh thần với tiền thưởng `0`. | `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:467` |

**b) Mã kịch bản kiểm thử**

Tệp `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts` (các hàm dùng chung – đăng nhập, khôi phục dữ liệu, so khớp thông báo, nhập ngày – nằm trong `tests/support/`, xem phần chung):

```ts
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
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.6_01 | Đạt | 3.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_02 | Đạt | 3.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_03 | Không đạt | 11.2 | Không thấy thông báo "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc.". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.6_04 | Đạt | 5.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_05 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_06 | Không đạt | 12.8 | Không thấy thông báo "Tên khen thưởng không được để trống"; hệ thống hiển thị (Expected value: "Tên khen thưởng không được để trống"; Received array: []) |
| TC_UC1.6_07 | Không đạt | 12.7 | Không thấy thông báo "Tên đánh giá không được vượt quá 255 ký tự"; hệ thống hiển thị (Expected value: "Tên đánh giá không được vượt quá 255 ký tự"; Received array: ["Too big: expected string to have <=255 characters"]) |
| TC_UC1.6_08 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_09 | Không đạt | 12.6 | Không thấy thông báo "Ngày quyết định không hợp lệ"; hệ thống hiển thị (Expected value: "Ngày quyết định không hợp lệ"; Received array: ["[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date."]) |
| TC_UC1.6_10 | Không đạt | 13.9 | Không thấy thông báo "Ngày quyết định không được trước ngày tuyển dụng của nhân sự"; hệ thống hiển thị (Expected value: "Ngày quyết định không được trước ngày tuyển dụng của nhân sự"; Received array: ["Ghi nhận khen thưởng thành công"]) • expect(received).toBe(expected) // Object.is equality (Expected: 6; Received: 7) |
| TC_UC1.6_11 | Không đạt | 13.9 | Không thấy thông báo "Ngày quyết định không được sau ngày hiện tại"; hệ thống hiển thị (Expected value: "Ngày quyết định không được sau ngày hiện tại"; Received array: ["Ghi nhận khen thưởng thành công"]) • expect(received).toBe(expected) // Object.is equality (Expected: 6; Received: 7) |
| TC_UC1.6_12 | Đạt | 5.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_13 | Đạt | 5.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_14 | Đạt | 5.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_15 | Đạt | 6.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_16 | Không đạt | 13.0 | Không thấy thông báo "Nội dung không được để trống"; hệ thống hiển thị (Expected value: "Nội dung không được để trống"; Received array: ["Nội dung khen thưởng không được để trống"]) |
| TC_UC1.6_17 | Đạt | 6.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_18 | Không đạt | 12.1 | Không thấy thông báo "Số quyết định không được vượt quá 50 ký tự"; hệ thống hiển thị (Expected value: "Số quyết định không được vượt quá 50 ký tự"; Received array: ["Too big: expected string to have <=50 characters"]) |
| TC_UC1.6_19 | Đạt | 5.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_20 | Đạt | 4.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_21 | Không đạt | 11.8 | Không thấy thông báo "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; hệ thống hiển thị (Expected value: "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; Received array: ["Ghi nhận khen thưởng thành công"]) • expect(received).toBe(expected) // Object.is equality (Expected: 7; Received: 8) |
| TC_UC1.6_22 | Đạt | 5.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_23 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_24 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_25 | Đạt | 5.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_26 | Đạt | 4.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_27 | Đạt | 4.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_28 | Đạt | 4.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_29 | Đạt | 4.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_30 | Đạt | 4.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_31 | Đạt | 4.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_32 | Đạt | 5.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_33 | Đạt | 4.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_34 | Đạt | 5.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_35 | Đạt | 4.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_36 | Đạt | 5.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_37 | Đạt | 5.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_38 | Đạt | 4.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_39 | Đạt | 4.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_40 | Đạt | 5.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_41 | Đạt | 5.1 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_42 | Đạt | 3.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_43 | Đạt | 6.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_44 | Không đạt | 12.5 | Không thấy thông báo "Ngày quyết định không được sau ngày hiện tại"; hệ thống hiển thị (Expected value: "Ngày quyết định không được sau ngày hiện tại"; Received array: ["Ghi nhận kỷ luật thành công"]) • expect(received).toBe(expected) // Object.is equality (Expected: 9; Received: 10) |
| TC_UC1.6_45 | Đạt | 6.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_46 | Không đạt | 14.0 | Không thấy thông báo "Hình thức xử lý không được vượt quá 255 ký tự"; hệ thống hiển thị (Expected value: "Hình thức xử lý không được vượt quá 255 ký tự"; Received array: ["Too big: expected string to have <=255 characters"]) |
| TC_UC1.6_47 | Đạt | 6.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_48 | Đạt | 6.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_49 | Đạt | 6.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_50 | Đạt | 5.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_51 | Không đạt | 12.8 | Không thấy thông báo "Số quyết định không được để trống"; hệ thống hiển thị (Expected value: "Số quyết định không được để trống"; Received array: []) |
| TC_UC1.6_52 | Đạt | 5.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_53 | Không đạt | 14.5 | Không thấy thông báo "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; hệ thống hiển thị (Expected value: "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; Received array: ["Ghi nhận khen thưởng thành công"]) • expect(received).toBe(expected) // Object.is equality (Expected: 14; Received: 15) |
| TC_UC1.6_54 | Không đạt | 15.1 | Không thấy thông báo "Ngày quyết định không hợp lệ"; hệ thống hiển thị (Expected value: "Ngày quyết định không hợp lệ"; Received array: ["[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date."]) |
| TC_UC1.6_55 | Đạt | 6.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_56 | Đạt | 7.2 | Đạt các kiểm tra trong kịch bản. |

**d) Các ca không đạt – đối chiếu mong đợi và thực tế** (14 ca)

| Mã ca | Kết quả mong đợi (bảng hộp đen) | Kết quả thực tế (hệ thống) |
| :--- | :--- | :--- |
| TC_UC1.6_03 | Báo "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc."; không mở biểu mẫu chi tiết. | Không thấy thông báo "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc.". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.6_06 | Báo "Tên khen thưởng không được để trống"; không lưu. | Không thấy thông báo "Tên khen thưởng không được để trống"; hệ thống hiển thị (Expected value: "Tên khen thưởng không được để trống"; Received array: []) |
| TC_UC1.6_07 | Báo "Tên đánh giá không được vượt quá 255 ký tự"; không lưu. | Không thấy thông báo "Tên đánh giá không được vượt quá 255 ký tự"; hệ thống hiển thị (Expected value: "Tên đánh giá không được vượt quá 255 ký tự"; Received array: ["Too big: expected string to have <=255 characters"]) |
| TC_UC1.6_09 | Báo "Ngày quyết định không hợp lệ"; không lưu. | Không thấy thông báo "Ngày quyết định không hợp lệ"; hệ thống hiển thị (Expected value: "Ngày quyết định không hợp lệ"; Received array: ["[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date."]) |
| TC_UC1.6_10 | Báo "Ngày quyết định không được trước ngày tuyển dụng của nhân sự"; không lưu. | Không thấy thông báo "Ngày quyết định không được trước ngày tuyển dụng của nhân sự"; hệ thống hiển thị (Expected value: "Ngày quyết định không được trước ngày tuyển dụng của nhân sự"; Received array: ["Ghi nhận khen thưởng thành công"]) • expect(received).toBe(expected) // Object.is equality (Expected: 6; Received: 7) |
| TC_UC1.6_11 | Báo "Ngày quyết định không được sau ngày hiện tại"; không lưu. | Không thấy thông báo "Ngày quyết định không được sau ngày hiện tại"; hệ thống hiển thị (Expected value: "Ngày quyết định không được sau ngày hiện tại"; Received array: ["Ghi nhận khen thưởng thành công"]) • expect(received).toBe(expected) // Object.is equality (Expected: 6; Received: 7) |
| TC_UC1.6_16 | Báo "Nội dung không được để trống"; không lưu. | Không thấy thông báo "Nội dung không được để trống"; hệ thống hiển thị (Expected value: "Nội dung không được để trống"; Received array: ["Nội dung khen thưởng không được để trống"]) |
| TC_UC1.6_18 | Báo "Số quyết định không được vượt quá 50 ký tự"; không lưu. | Không thấy thông báo "Số quyết định không được vượt quá 50 ký tự"; hệ thống hiển thị (Expected value: "Số quyết định không được vượt quá 50 ký tự"; Received array: ["Too big: expected string to have <=50 characters"]) |
| TC_UC1.6_21 | Báo "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; không lưu. | Không thấy thông báo "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; hệ thống hiển thị (Expected value: "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; Received array: ["Ghi nhận khen thưởng thành công"]) • expect(received).toBe(expected) // Object.is equality (Expected: 7; Received: 8) |
| TC_UC1.6_44 | Báo "Ngày quyết định không được sau ngày hiện tại"; không lưu. | Không thấy thông báo "Ngày quyết định không được sau ngày hiện tại"; hệ thống hiển thị (Expected value: "Ngày quyết định không được sau ngày hiện tại"; Received array: ["Ghi nhận kỷ luật thành công"]) • expect(received).toBe(expected) // Object.is equality (Expected: 9; Received: 10) |
| TC_UC1.6_46 | Báo "Hình thức xử lý không được vượt quá 255 ký tự"; không lưu. | Không thấy thông báo "Hình thức xử lý không được vượt quá 255 ký tự"; hệ thống hiển thị (Expected value: "Hình thức xử lý không được vượt quá 255 ký tự"; Received array: ["Too big: expected string to have <=255 characters"]) |
| TC_UC1.6_51 | Báo "Số quyết định không được để trống"; không lưu. | Không thấy thông báo "Số quyết định không được để trống"; hệ thống hiển thị (Expected value: "Số quyết định không được để trống"; Received array: []) |
| TC_UC1.6_53 | Báo "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; không lưu. | Không thấy thông báo "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; hệ thống hiển thị (Expected value: "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; Received array: ["Ghi nhận khen thưởng thành công"]) • expect(received).toBe(expected) // Object.is equality (Expected: 14; Received: 15) |
| TC_UC1.6_54 | Báo "Ngày quyết định không hợp lệ"; không lưu. | Không thấy thông báo "Ngày quyết định không hợp lệ"; hệ thống hiển thị (Expected value: "Ngày quyết định không hợp lệ"; Received array: ["[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date."]) |

*Trích đầu ra của reporter `list` trong lần chạy toàn bộ `npx playwright test` (các dòng của `tests/uc-1.6-ghi-nhan-danh-gia.spec.ts`; ✓ = đạt, ✘ = không đạt):*

```text
  ✓  324 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:108:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_01 – Mã nhân sự để trống (3.4s)
  ✓  325 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:117:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_02 – Mã nhân sự không tồn tại (3.3s)
  ✘  326 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:126:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_03 – Nhân sự đã thôi việc (11.2s)
  ✓  327 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:135:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_04 – Nhấn Hủy trên biểu mẫu (5.2s)
  ✓  328 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:147:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_05 – Tên khen thưởng để trống (4.7s)
  ✘  329 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:152:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_06 – Tên khen thưởng chỉ gồm khoảng trắng (12.8s)
  ✘  330 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:157:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_07 – Tên khen thưởng 256 ký tự (max+) (12.7s)
  ✓  331 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:162:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_08 – Ngày quyết định để trống (4.7s)
  ✘  332 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:167:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_09 – Ngày quyết định không có thật (31/02/2026) (12.6s)
  ✘  333 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:172:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_10 – Ngày QĐ trước ngày tuyển dụng (min-) (13.9s)
  ✘  334 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:177:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_11 – Ngày QĐ sau hôm nay (max+) (13.9s)
  ✓  335 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:182:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_12 – Kỷ luật thiếu Lý do (5.0s)
  ✓  336 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:200:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_13 – Kỷ luật thiếu Hình thức xử lý (5.9s)
  ✓  337 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:218:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_14 – Ghi nhận kỷ luật thành công (5.9s)
  ✓  338 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:241:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_15 – Khen thưởng thiếu Loại khen thưởng (6.2s)
  ✘  339 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:246:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_16 – Khen thưởng thiếu Nội dung (13.0s)
  ✓  340 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:251:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_17 – Số quyết định để trống (6.6s)
  ✘  341 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:256:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_18 – Số quyết định 51 ký tự (max+) (12.1s)
  ✓  342 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:261:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_19 – Số tiền thưởng quá 2 chữ số thập phân (5.4s)
  ✓  343 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:266:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_20 – Số tiền thưởng âm (min-) (4.6s)
  ✘  344 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:271:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_21 – Khen thưởng tinh thần nhưng nhập tiền > 0 (11.8s)
  ✓  345 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:277:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_22 – Trùng Số QĐ cùng nhân sự cùng năm (5.7s)
  ✓  346 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324:5 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_23 – Khen thưởng thành công – danh nghĩa (4.8s)
  ✓  347 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324:5 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_24 – Tên khen thưởng 1 ký tự (min) (4.8s)
  ✓  348 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324:5 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_25 – Tên khen thưởng 2 ký tự (min+) (5.2s)
  ✓  349 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324:5 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_26 – Tên khen thưởng 254 ký tự (max-) (4.4s)
  ✓  350 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324:5 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_27 – Tên khen thưởng 255 ký tự (max) (4.6s)
  ✓  351 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324:5 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_28 – Ngày QĐ đúng ngày tuyển dụng (min) (4.3s)
  ✓  352 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324:5 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_29 – Ngày QĐ sau ngày tuyển dụng 1 ngày (min+) (4.5s)
  ✓  353 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324:5 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_30 – Ngày QĐ hôm qua (max-) (4.4s)
  ✓  354 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324:5 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_31 – Ngày QĐ hôm nay (max) (4.9s)
  ✓  355 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324:5 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_32 – Số QĐ 1 ký tự (min) (5.3s)
  ✓  356 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324:5 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_33 – Số QĐ 2 ký tự (min+) (4.9s)
  ✓  357 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324:5 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_34 – Số QĐ 49 ký tự (max-) (5.2s)
  ✓  358 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324:5 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_35 – Số QĐ 50 ký tự (max) (4.5s)
  ✓  359 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324:5 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_36 – Trùng Số QĐ cũ cùng nhân sự nhưng khác năm (5.9s)
  ✓  360 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324:5 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_37 – Trùng Số QĐ cùng năm nhưng khác nhân sự (5.2s)
  ✓  361 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324:5 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_38 – Số tiền thưởng để trống (4.6s)
  ✓  362 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324:5 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_39 – Số tiền thưởng bằng 0 (min) (4.4s)
  ✓  363 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324:5 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_40 – Số tiền thưởng bằng 0.01 (min+) (5.0s)
  ✓  364 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:324:5 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_41 – Khen thưởng tinh thần không nhập tiền (5.1s)
  ✓  365 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:344:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_42 – Nhấn "Hủy" ở bước tra cứu (3.6s)
  ✓  366 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:403:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_43 – Kỷ luật – Tên kỷ luật để trống (6.0s)
  ✘  367 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:408:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_44 – Kỷ luật – Ngày QĐ sau hôm nay (max+) (12.5s)
  ✓  368 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:413:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_45 – Kỷ luật thiếu Loại kỷ luật (6.2s)
  ✘  369 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:418:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_46 – Hình thức xử lý 256 ký tự (max+) (14.0s)
  ✓  370 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:425:5 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_47 – Hình thức xử lý 1 ký tự (min) (6.2s)
  ✓  371 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:425:5 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_48 – Hình thức xử lý 2 ký tự (min+) (6.6s)
  ✓  372 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:425:5 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_49 – Hình thức xử lý 254 ký tự (max-) (6.4s)
  ✓  373 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:425:5 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_50 – Hình thức xử lý 255 ký tự (max) (5.7s)
  ✘  374 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:439:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_51 – Số quyết định chỉ gồm khoảng trắng (12.8s)
  ✓  375 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:444:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_52 – Số tiền thưởng không phải là số (5.4s)
  ✘  376 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:449:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_53 – Khen thưởng tinh thần, tiền 0.01 (biên RB5) (14.5s)
  ✘  377 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:455:3 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_54 – Ngày QĐ 29/02 năm không nhuận (15.1s)
  ✓  378 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:467:5 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_55 – Ngày QĐ 29/02 năm nhuận (6.6s)
  ✓  379 tests/uc-1.6-ghi-nhan-danh-gia.spec.ts:467:5 › UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_56 – Khen thưởng tinh thần, tiền 0 (biên RB5) (7.2s)
```

**Nhận xét – lỗi phát hiện**

- **Môi trường:** trước đây UC 1.6 chưa từng chạy; lần này chạy đủ 56 ca. Dữ liệu `CB2026001` dùng chung với UC 1.10 (được dựng lại trước mỗi ca).
- **TC_UC1.6_44:** ngày quyết định kỷ luật là **ngày mai** (tính theo ngày chạy) vẫn được lưu – không kiểm tra "không sau ngày hiện tại".
- **TC_UC1.6_46:** Hình thức xử lý 256 ký tự bị chặn nhưng hiện thông báo kỹ thuật tiếng Anh "Too big: expected string to have <=255 characters".
- **TC_UC1.6_51:** Số quyết định chỉ gồm khoảng trắng không có thông báo nào; **TC_53:** khen thưởng tinh thần với tiền thưởng `0.01` vẫn được lưu; **TC_54:** ngày 29/02/2026 bị chính ô ngày của trình duyệt chặn (thông báo tiếng Anh).
- Đạt: Hủy ở bước tra cứu, Tên / Loại kỷ luật trống, biên độ dài Hình thức xử lý 1 / 2 / 254 / 255 ký tự, tiền thưởng `abc`, ngày 29/02/2024, khen thưởng tinh thần tiền 0.

### KIỂM THỬ TỰ ĐỘNG - USE CASE 1.7: BỔ NHIỆM VÀ ĐIỀU CHUYỂN NHÂN SỰ CHO ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts`. Trong 30 ca hộp đen đã thiết kế: **16 đạt / 14 không đạt / 0 chưa có kết quả** trong báo cáo chạy (tỷ lệ đạt 53,3%).

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.7_01 | Đơn vị đích đã giải thể | Đơn vị đích: `Trung tâm Tin học` (Giải thể) | Báo "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm"; không mở hộp thoại. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:189` |
| TC_UC1.7_02 | Đơn vị đích đã sáp nhập | Đơn vị đích: `Phòng Quản trị` (Sáp nhập) | Như TC_UC1.7_01. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:201` |
| TC_UC1.7_03 | Nhấn "Hủy" trên hộp thoại | Bộ chuẩn | Đóng hộp thoại; `CB2026010` vẫn `"Đang chờ xét"`, không có bổ nhiệm mới. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:213` |
| TC_UC1.7_04 | Điều chuyển nhưng chưa chọn Đơn vị nguồn | Loại: `Điều chuyển`, Đơn vị nguồn: *(trống)*, Ngày bắt đầu: `20/05/2027` | Báo "Vui lòng chọn đơn vị nguồn để điều chuyển"; không lưu. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:230` |
| TC_UC1.7_05 | Đơn vị nguồn trùng Đơn vị đích | Loại: `Điều chuyển`, Đơn vị nguồn: `Khoa CNTT`, Nhân sự: `CB2026001` | Báo "Đơn vị nguồn không được trùng đơn vị đích"; không lưu. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:250` |
| TC_UC1.7_06 | Chưa chọn nhân sự | Nhân sự: *(chưa chọn)* | Báo "Vui lòng nhập đầy đủ thông tin"; không lưu. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:267` |
| TC_UC1.7_07 | Ngày bắt đầu để trống | Ngày bắt đầu: *(trống)* | Báo "Vui lòng nhập đầy đủ thông tin"; không lưu. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:284` |
| TC_UC1.7_08 | Ngày bắt đầu không có thật | Ngày bắt đầu: `31/11/2026` | Báo "Ngày bắt đầu không hợp lệ"; không lưu. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:302` |
| TC_UC1.7_09 | Ngày bắt đầu ở quá khứ (min-) | Ngày bắt đầu: `08/10/2026` (hôm nay `09/10/2026`) | Báo "Ngày bắt đầu không được ở trong quá khứ"; không lưu. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:320` |
| TC_UC1.7_10 | Nhân sự đã thôi việc | Nhân sự: `CB2025108` (`Đã thôi việc`) | Báo "Nhân sự đã thôi việc, không thể bổ nhiệm"; không lưu. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:338` |
| TC_UC1.7_11 | Nhân sự chưa có hợp đồng hợp lệ | Nhân sự: `CB2026015` (`Chưa hợp đồng`) | Báo "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"; không lưu. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:351` |
| TC_UC1.7_12 | Nhân sự đã bổ nhiệm tại đơn vị đích | Nhân sự: `CB2026001` (đang ở `Khoa CNTT`) | Báo "Nhân sự đã được bổ nhiệm tại đơn vị này"; không lưu. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:364` |
| TC_UC1.7_13 | Nhân sự đang ở đơn vị khác nhưng chọn Chờ xét | Loại: `Nhân sự chờ xét`, Nhân sự: `CB2026011` (đang ở `Phòng Thiết bị`) | Báo "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"; không lưu. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:379` |
| TC_UC1.7_14 | Ngày bắt đầu trước ngày thành lập đơn vị | Đơn vị đích: `Đơn vị mới`, Nhân sự: `CB2026010`, Ngày bắt đầu: `10/10/2026` | Báo "Ngày bắt đầu không được trước ngày thành lập đơn vị"; không lưu. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:389` |
| TC_UC1.7_15 | Ngày bắt đầu sau ngày hết hạn HĐ (max+) | Ngày bắt đầu: `01/01/2028` (HĐ `CB2026010` hết hạn `31/12/2027`) | Báo "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự"; không lưu. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:407` |
| TC_UC1.7_16 | Đơn vị đã có người giữ chức vụ trưởng | Đơn vị đích: `Khoa Cơ khí`, Nhân sự: `CB2026010`, Chức vụ: `Trưởng khoa` | Báo "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới"; không lưu. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:425` |
| TC_UC1.7_17 | Bổ nhiệm thành công – danh nghĩa | Bộ chuẩn (`CB2026010`, `Không chức vụ`, `20/05/2027`) | Báo "Bổ nhiệm thành công"; `CB2026010` hiện trong danh sách `Khoa CNTT`, trạng thái `"Đang công tác"`. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:446` |
| TC_UC1.7_18 | Ngày bắt đầu là hôm nay (min) | Ngày bắt đầu: `09/10/2026` | Như TC_UC1.7_17 (ngày bổ nhiệm `09/10/2026`). | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:446` |
| TC_UC1.7_19 | Ngày bắt đầu là ngày mai (min+) | Ngày bắt đầu: `10/10/2026` | Như TC_UC1.7_17 (ngày bổ nhiệm `10/10/2026`). | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:446` |
| TC_UC1.7_20 | Ngày bắt đầu trước hết hạn HĐ 1 ngày (max-) | Ngày bắt đầu: `30/12/2027` | Như TC_UC1.7_17 (ngày bổ nhiệm `30/12/2027`). | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:446` |
| TC_UC1.7_21 | Ngày bắt đầu đúng ngày hết hạn HĐ (max) | Ngày bắt đầu: `31/12/2027` | Như TC_UC1.7_17 (ngày bổ nhiệm `31/12/2027`). | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:446` |
| TC_UC1.7_22 | Bổ nhiệm nhân sự HĐ Chờ gia hạn làm Trưởng khoa | Nhân sự: `CB2026012` (HĐ `"Chờ gia hạn"` đến `31/10/2026`), Chức vụ: `Trưởng khoa`, Ngày bắt đầu: `15/10/2026` | Báo "Bổ nhiệm thành công"; `CB2026012` làm `Trưởng khoa` tại `Khoa CNTT`, trạng thái `"Đang công tác"`. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:468` |
| TC_UC1.7_23 | Điều chuyển nhân sự từ đơn vị khác | Loại: `Điều chuyển`, Nguồn: `Phòng Thiết bị`, Nhân sự: `CB2026011`, Chức vụ: `Giảng viên`, Ngày: `15/10/2026` | Báo "Bổ nhiệm thành công"; bổ nhiệm cũ của `CB2026011` ở `Phòng Thiết bị` kết thúc (`endedOn = 15/10/2026`); `CB2026011` hiện ở `Khoa CNTT` với chức vụ `Giảng viên`. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:490` |
| TC_UC1.7_24 | Điều chuyển sai đơn vị nguồn | Đơn vị nguồn: `Khoa Cơ khí` (`CB2026011` đang ở `Phòng Thiết bị`) | Báo "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; không lưu; `CB2026011` vẫn ở `Phòng Thiết bị`. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:539` |
| TC_UC1.7_25 | Đơn vị nguồn đã giải thể | Đơn vị nguồn: `Trung tâm Tin học` (Giải thể) | Ô Đơn vị nguồn không gợi ý `Trung tâm Tin học` (chỉ có đơn vị đang hoạt động), ô vẫn trống; nhấn "Bổ nhiệm" báo "Vui lòng chọn đơn vị nguồn để điều chuyển"; không lưu. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:548` |
| TC_UC1.7_26 | Nhân sự chờ xét nhưng còn bổ nhiệm mở | Nhân sự: `CB2026013` (`Đang chờ xét`, còn bổ nhiệm mở ở `Phòng Thiết bị`) | Báo "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" *(giả định, bảng b)*; không lưu; không tạo bổ nhiệm thứ hai đang mở. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:570` |
| TC_UC1.7_27 | Ngày bắt đầu trước ngày thành lập 1 ngày (min- của ngày thành lập) | Đơn vị đích: `Đơn vị mới` (thành lập `15/10/2026`), Nhân sự: `CB2026010`, Ngày bắt đầu: `14/10/2026` | Báo "Ngày bắt đầu không được trước ngày thành lập đơn vị"; không lưu. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:594` |
| TC_UC1.7_28 | Ngày bắt đầu đúng ngày thành lập (min của ngày thành lập) | Đơn vị đích: `Đơn vị mới`, Nhân sự: `CB2026010`, Ngày bắt đầu: `15/10/2026` | Báo "Bổ nhiệm thành công"; `CB2026010` hiện trong danh sách `Đơn vị mới`, trạng thái `"Đang công tác"`, ngày bổ nhiệm `15/10/2026`. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:594` |
| TC_UC1.7_29 | Điều chuyển nhân sự đang chờ xét | Nhân sự: `CB2026010` (`Đang chờ xét`) | Báo "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; không lưu; `CB2026010` vẫn `"Đang chờ xét"`. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:622` |
| TC_UC1.7_30 | Điều chuyển nhân sự đã thôi việc | Nhân sự: `CB2025108` (`Đã thôi việc`) | Báo "Nhân sự đã thôi việc, không thể bổ nhiệm"; không lưu. | `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:631` |

**b) Mã kịch bản kiểm thử**

Tệp `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts` (các hàm dùng chung – đăng nhập, khôi phục dữ liệu, so khớp thông báo, nhập ngày – nằm trong `tests/support/`, xem phần chung):

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.7: BỔ NHIỆM VÀ ĐIỀU CHUYỂN NHÂN SỰ CHO ĐƠN VỊ TỔ CHỨC NHÂN SỰ (Nguyễn Hồng Phúc)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.7_01 … TC_UC1.7_30.
// Ngày trong bảng ca tính theo "hôm nay" 09/10/2026 – xem sd() trong support/contracts.ts.
import type { Page } from "@playwright/test";
import { sql } from "./support/db";
import { expect, expectMessage, expectMessageSoft, loginTccb, test, typeDate } from "./support/fixtures";
import { ensureContractTypes, sd, sdIso, setupStaff } from "./support/contracts";
import { ensureUnit, unitId } from "./support/test-data";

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

/** Mở một bổ nhiệm đang hiệu lực (chưa có ngày kết thúc) cho nhân sự tại đơn vị. */
async function openAssignment(code: string, unitCode: string, position: string, startedOn: string) {
  await sql(
    `insert into employee_assignments (employee_id, org_unit_id, position_title, event_type, started_on)
     select e.id, u.id, $3, 'APPOINT', $4 from employees e, org_units u where e.staff_code = $1 and u.unit_code = $2`,
    [code, unitCode, position, sdIso(startedOn)],
  );
}

/** Đặt trạng thái công tác / đơn vị / chức vụ hiện tại của nhân sự (không qua giao diện). */
async function setWork(code: string, workStatus: string, unitCode: string | null, position: string | null) {
  await sql(
    `update employees set work_status = $2, current_org_unit_id = (select id from org_units where unit_code = $3),
            current_position_title = $4 where staff_code = $1`,
    [code, workStatus, unitCode, position],
  );
}

/** CSDL có sẵn của UC 1.7 (khôi phục trước mỗi ca), ngày đã dời theo "hôm nay" (sd). */
async function resetAssignments() {
  await ensureContractTypes();
  await ensureUnit({ code: "CNTT", name: "Khoa CNTT", type: "KHOA", parent: "TRUONG" });
  await ensureUnit({ code: "K_CK", name: "Khoa Cơ khí", type: "KHOA", parent: null });
  await ensureUnit({ code: "PTB", name: "Phòng Thiết bị", type: "PHONG", parent: "TRUONG" });
  await ensureUnit({ code: "DVM", name: "Đơn vị mới", type: "PHONG", parent: "TRUONG" });
  for (const [code, founded] of [["CNTT", "01/09/2000"], ["K_CK", "01/09/2005"], ["PTB", "01/01/2010"], ["DVM", "15/10/2026"]]) {
    await sql("update org_units set founded_on = $2 where unit_code = $1", [code, sdIso(founded!)]);
  }
  const valid = { from: "01/01/2026", to: "31/12/2027", status: "valid" };
  await setupStaff("CB2026010", "Tạ Thị Uyên", "valid", [{ no: "HĐ-2026-010", ...valid }]);
  await setupStaff("CB2026012", "Lâm Văn Bảo", "renewal_wait", [{ no: "HĐ-2024-012", from: "01/11/2024", to: "31/10/2026", status: "renewal_wait" }]);
  await setupStaff("CB2026011", "Đặng Văn Tú", "valid", [{ no: "HĐ-2026-011", ...valid }]);
  await setupStaff("CB2026013", "Hồ Thị Mai", "valid", [{ no: "HĐ-2026-013", ...valid }]);
  await setupStaff("CB2026001", "Lê Thị Hoa", "valid", [{ no: "HĐ-2025-001", from: "01/09/2025", to: "31/08/2028", status: "valid" }]);
  await setupStaff("CB2026015", "Phan Văn Long", "none", []);
  await setupStaff("CB2026016", "Kha Văn Cường", "valid", [{ no: "HĐ-2025-016", from: "01/09/2025", to: "31/08/2028", status: "valid" }]);
  const codes = ["CB2026010", "CB2026011", "CB2026012", "CB2026013", "CB2026001", "CB2026015", "CB2026016", "CB2025108"];
  await sql("delete from employee_assignments where employee_id in (select id from employees where staff_code = any($1))", [codes]);
  await setWork("CB2026010", "pending", null, null);
  await setWork("CB2026012", "pending", null, null);
  await setWork("CB2026015", "pending", null, null);
  await setWork("CB2026011", "working", "PTB", "Chuyên viên");
  await openAssignment("CB2026011", "PTB", "Chuyên viên", "01/01/2026");
  await setWork("CB2026013", "pending", null, null); // "Đang chờ xét" nhưng còn bổ nhiệm mở ở Phòng Thiết bị
  await openAssignment("CB2026013", "PTB", "Chuyên viên", "01/01/2026");
  await setWork("CB2026001", "working", "CNTT", "Giảng viên");
  await openAssignment("CB2026001", "CNTT", "Giảng viên", "01/09/2025");
  await setWork("CB2026016", "working", "K_CK", "Trưởng khoa"); // Khoa Cơ khí đã có Trưởng khoa
  await openAssignment("CB2026016", "K_CK", "Trưởng khoa", "01/09/2025");
  await setWork("CB2025108", "terminated", null, null);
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

  /** Gõ từ khóa vào ô chọn (Combobox có ô nhập) và chọn gợi ý. Không có gợi ý → ghi chú, ô vẫn trống. */
  async function pickComboboxOption(page: Page, placeholder: string, keyword: string) {
    const picked = await tryPick(page, placeholder, keyword);
    if (!picked) {
      test.info().annotations.push({ type: "Ghi chú", description: `Ô "${placeholder}" không gợi ý "${keyword}" – không chọn được` });
    }
    return picked;
  }

  /** Gõ từ khóa vào ô chọn; chọn gợi ý nếu có. Trả về false khi hệ thống không gợi ý (ô vẫn trống). */
  async function tryPick(page: Page, placeholder: string, keyword: string) {
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    const box = dlg.getByPlaceholder(placeholder);
    await box.click();
    await box.fill(keyword);
    // Chờ danh sách gợi ý tải xong (Combobox gọi API theo từ khóa)
    await page.waitForTimeout(500);
    await expect(page.locator("[cmdk-list] svg.animate-spin")).toHaveCount(0, { timeout: 10_000 });
    const option = page.getByRole("option", { name: new RegExp(keyword) });
    if (!(await option.first().isVisible({ timeout: 5_000 }).catch(() => false))) {
      await dlg.getByRole("heading", { name: "Bổ nhiệm nhân sự" }).click(); // đóng danh sách, giữ hộp thoại
      return false;
    }
    await option.first().click();
    return true;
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
    await typeDate(dlg.locator('input[type="date"]'), sd("20/05/2027"));
    await dlg.getByRole("button", { name: "Hủy" }).click();
    await expect(dlg).toHaveCount(0);
    expect(await activeAssignmentRow("CB2026010")).toBeNull();
  });

  test("TC_UC1.7_04 – Điều chuyển nhưng chưa chọn Đơn vị nguồn", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await dlg.getByRole("button", { name: "Điều chuyển từ đơn vị khác" }).click();
    await typeDate(dlg.locator('input[type="date"]'), sd("20/05/2027"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.missingRequired);
  });

  test("TC_UC1.7_05 – Đơn vị nguồn trùng Đơn vị đích", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await dlg.getByRole("button", { name: "Điều chuyển từ đơn vị khác" }).click();
    await expect(dlg.getByPlaceholder("Chọn đơn vị nguồn...")).toBeVisible();
    // Giao diện lọc bỏ đơn vị đích khỏi danh sách đơn vị nguồn; kiểm tra bảo vệ nghiệp vụ ở máy chủ
    await expectMessageSoft(page, MSG.sameUnit);
  });

  test("TC_UC1.7_06 – Chưa chọn nhân sự", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await typeDate(dlg.locator('input[type="date"]'), sd("20/05/2027"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.missingRequired);
  });

  test("TC_UC1.7_07 – Ngày bắt đầu để trống", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
    await typeDate(dlg.locator('input[type="date"]'), sd(""));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.missingRequired);
  });

  test("TC_UC1.7_08 – Ngày bắt đầu không có thật (31/11/2026)", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
    await typeDate(dlg.locator('input[type="date"]'), sd("31/11/2026"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.invalidDate);
  });

  test("TC_UC1.7_09 – Ngày bắt đầu ở quá khứ (min-)", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
    await typeDate(dlg.locator('input[type="date"]'), sd("08/10/2026"));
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
    await typeDate(dlg.locator('input[type="date"]'), sd("10/10/2026"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.beforeFounded);
  });

  test("TC_UC1.7_15 – Ngày bắt đầu sau ngày hết hạn HĐ (max+)", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
    await typeDate(dlg.locator('input[type="date"]'), sd("01/01/2028"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.afterContract);
  });

  test("TC_UC1.7_16 – Đơn vị đã có người giữ chức vụ trưởng", async ({ page }) => {
    await gotoUnitStaff(page, "K_CK");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
    await pickPosition(page, "Trưởng khoa");
    await typeDate(dlg.locator('input[type="date"]'), sd("20/05/2027"));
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
      await typeDate(dlg.locator('input[type="date"]'), sd(startedOn));
      await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
      await expectMessageSoft(page, MSG.success);
      const row = await activeAssignmentRow("CB2026010");
      expect(row?.started_on).toBe(sdIso(startedOn));
      expect(row?.work_status).toBe("working");
    });
  }

  test("TC_UC1.7_22 – Bổ nhiệm nhân sự HĐ Chờ gia hạn làm Trưởng khoa", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026012");
    await pickPosition(page, "Trưởng khoa");
    await typeDate(dlg.locator('input[type="date"]'), sd("15/10/2026"));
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
    await typeDate(dlg.locator('input[type="date"]'), sd("15/10/2026"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.success);
    const row = await activeAssignmentRow("CB2026011");
    expect(row?.position_title).toBe("Giảng viên");
    expect(row?.started_on).toBe(sdIso("15/10/2026"));
  });

  /** Bộ chuẩn Điều chuyển (như TC_UC1.7_23) với đơn vị nguồn / nhân sự thay theo cột Dữ liệu. */
  async function transfer(page: Page, source: string, staffCode: string) {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await dlg.getByRole("button", { name: "Điều chuyển từ đơn vị khác" }).click();
    await tryPick(page, "Chọn đơn vị nguồn...", source);
    const picked = await tryPick(page, "Tìm kiếm nhân sự đang công tác...", staffCode);
    if (picked) await pickPosition(page, "Giảng viên");
    await typeDate(dlg.locator('input[type="date"]'), sd("15/10/2026"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    return picked;
  }

  test("TC_UC1.7_24 – Điều chuyển sai đơn vị nguồn", async ({ page }) => {
    const before = await activeAssignmentRow("CB2026011");
    await transfer(page, "Khoa Cơ khí", "CB2026011");
    await expectMessageSoft(page, "Nhân sự không đang công tác tại đơn vị nguồn đã chọn");
    expect((await activeAssignmentRow("CB2026011"))?.unit_name, "vẫn ở Phòng Thiết bị").toBe(before?.unit_name ?? "Phòng Thiết bị");
  });

  test("TC_UC1.7_25 – Đơn vị nguồn đã giải thể", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await dlg.getByRole("button", { name: "Điều chuyển từ đơn vị khác" }).click();
    expect(await tryPick(page, "Chọn đơn vị nguồn...", "Trung tâm Tin học"), "không gợi ý đơn vị đã giải thể").toBe(false);
    await expect(dlg.getByPlaceholder("Chọn đơn vị nguồn..."), "ô vẫn trống").toHaveValue("");
    await typeDate(dlg.locator('input[type="date"]'), sd("15/10/2026"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.missingSource);
  });

  test("TC_UC1.7_26 – Nhân sự chờ xét nhưng còn bổ nhiệm mở", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026013");
    await typeDate(dlg.locator('input[type="date"]'), sd("20/05/2027"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.mustTransfer);
    const [{ n }] = await sql(
      `select count(*)::int n from employee_assignments a join employees e on e.id = a.employee_id
        where e.staff_code = 'CB2026013' and a.ended_on is null`,
    );
    expect(n, "không tạo bổ nhiệm thứ hai đang mở").toBe(1);
  });

  for (const [id, title, startedOn, ok] of [
    ["TC_UC1.7_27", "Ngày bắt đầu trước ngày thành lập 1 ngày (min-)", "14/10/2026", false],
    ["TC_UC1.7_28", "Ngày bắt đầu đúng ngày thành lập (min)", "15/10/2026", true],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await gotoUnitStaff(page, "DVM");
      await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
      const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
      await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
      await typeDate(dlg.locator('input[type="date"]'), sd(startedOn));
      await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
      if (!ok) {
        await expectMessageSoft(page, MSG.beforeFounded);
        expect(await activeAssignmentRow("CB2026010")).toBeNull();
        return;
      }
      await expectMessageSoft(page, MSG.success);
      const row = await activeAssignmentRow("CB2026010");
      expect(row?.unit_name).toBe("Đơn vị mới");
      expect(row?.started_on).toBe(sdIso(startedOn));
      expect(row?.work_status).toBe("working");
    });
  }

  test("TC_UC1.7_29 – Điều chuyển nhân sự đang chờ xét", async ({ page }) => {
    await transfer(page, "Phòng Thiết bị", "CB2026010");
    await expectMessageSoft(page, "Nhân sự không đang công tác tại đơn vị nguồn đã chọn");
    expect(await activeAssignmentRow("CB2026010")).toBeNull();
    const [e] = await sql(`select work_status from employees where staff_code = 'CB2026010'`);
    expect(e?.work_status, "vẫn Đang chờ xét").toBe("pending");
  });

  test("TC_UC1.7_30 – Điều chuyển nhân sự đã thôi việc", async ({ page }) => {
    await transfer(page, "Phòng Thiết bị", "CB2025108");
    await expectMessageSoft(page, MSG.terminated);
    expect(await activeAssignmentRow("CB2025108")).toBeNull();
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.7_01 | Đạt | 3.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_02 | Đạt | 3.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_03 | Đạt | 4.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_04 | Đạt | 7.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_05 | Không đạt | 12.2 | Không thấy thông báo "Đơn vị nguồn không được trùng đơn vị đích"; hệ thống hiển thị (Expected value: "Đơn vị nguồn không được trùng đơn vị đích"; Received array: []) |
| TC_UC1.7_06 | Đạt | 5.1 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_07 | Đạt | 4.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_08 | Không đạt | 12.4 | Không thấy thông báo "Ngày bắt đầu không hợp lệ"; hệ thống hiển thị (Expected value: "Ngày bắt đầu không hợp lệ"; Received array: ["Vui lòng nhập đầy đủ thông tin", "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date."]) |
| TC_UC1.7_09 | Đạt | 6.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_10 | Không đạt | 12.3 | Không thấy thông báo "Nhân sự đã thôi việc, không thể bổ nhiệm"; hệ thống hiển thị (Expected value: "Nhân sự đã thôi việc, không thể bổ nhiệm"; Received array: []) *Ghi chú:* Ô "Tìm nhân sự đang chờ xét" không gợi ý "CB2025108" – không chọn được |
| TC_UC1.7_11 | Không đạt | 11.8 | Không thấy thông báo "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"; hệ thống hiển thị (Expected value: "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"; Received array: []) *Ghi chú:* Ô "Tìm nhân sự đang chờ xét" không gợi ý "CB2026015" – không chọn được |
| TC_UC1.7_12 | Không đạt | 11.7 | Không thấy thông báo "Nhân sự đã được bổ nhiệm tại đơn vị này"; hệ thống hiển thị (Expected value: "Nhân sự đã được bổ nhiệm tại đơn vị này"; Received array: []) |
| TC_UC1.7_13 | Không đạt | 11.3 | Không thấy thông báo "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"; hệ thống hiển thị (Expected value: "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"; Received array: []) *Ghi chú:* Ô "Tìm nhân sự đang chờ xét" không gợi ý "CB2026011" – không chọn được |
| TC_UC1.7_14 | Không đạt | 12.3 | Không thấy thông báo "Ngày bắt đầu không được trước ngày thành lập đơn vị"; hệ thống hiển thị (Expected value: "Ngày bắt đầu không được trước ngày thành lập đơn vị"; Received array: ["Bổ nhiệm thành công"]) |
| TC_UC1.7_15 | Không đạt | 12.3 | Không thấy thông báo "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự"; hệ thống hiển thị (Expected value: "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự"; Received array: ["Bổ nhiệm thành công"]) |
| TC_UC1.7_16 | Không đạt | 12.1 | Không thấy thông báo "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới"; hệ thống hiển thị (Expected value: "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới"; Received array: ["Bổ nhiệm thành công"]) |
| TC_UC1.7_17 | Đạt | 5.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_18 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_19 | Đạt | 4.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_20 | Đạt | 5.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_21 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_22 | Đạt | 5.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_23 | Đạt | 5.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_24 | Không đạt | 12.8 | Không thấy thông báo "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; hệ thống hiển thị (Expected value: "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; Received array: ["Vui lòng nhập đầy đủ thông tin"]) |
| TC_UC1.7_25 | Không đạt | 12.1 | Không thấy thông báo "Vui lòng chọn đơn vị nguồn để điều chuyển"; hệ thống hiển thị (Expected value: "Vui lòng chọn đơn vị nguồn để điều chuyển"; Received array: ["Vui lòng nhập đầy đủ thông tin"]) |
| TC_UC1.7_26 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_27 | Không đạt | 11.6 | Không thấy thông báo "Ngày bắt đầu không được trước ngày thành lập đơn vị"; hệ thống hiển thị (Expected value: "Ngày bắt đầu không được trước ngày thành lập đơn vị"; Received array: ["Bổ nhiệm thành công"]) • expect(received).toBeNull() (Received: {"ended_on": null, "id": "2d98d281-4f39-4b58-adfe-15048996916c", "org_unit_id": "ec63a211-8c22-4fe8-abd5-749492272821", "position_title": null, "started_on": "2026-12-05", "unit_name": "Đơn vị mới", "work_status": "working"}) |
| TC_UC1.7_28 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_29 | Không đạt | 13.3 | Không thấy thông báo "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; hệ thống hiển thị (Expected value: "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; Received array: ["Vui lòng nhập đầy đủ thông tin"]) |
| TC_UC1.7_30 | Không đạt | 13.2 | Không thấy thông báo "Nhân sự đã thôi việc, không thể bổ nhiệm"; hệ thống hiển thị (Expected value: "Nhân sự đã thôi việc, không thể bổ nhiệm"; Received array: ["Vui lòng nhập đầy đủ thông tin"]) |

**d) Các ca không đạt – đối chiếu mong đợi và thực tế** (14 ca)

| Mã ca | Kết quả mong đợi (bảng hộp đen) | Kết quả thực tế (hệ thống) |
| :--- | :--- | :--- |
| TC_UC1.7_05 | Báo "Đơn vị nguồn không được trùng đơn vị đích"; không lưu. | Không thấy thông báo "Đơn vị nguồn không được trùng đơn vị đích"; hệ thống hiển thị (Expected value: "Đơn vị nguồn không được trùng đơn vị đích"; Received array: []) |
| TC_UC1.7_08 | Báo "Ngày bắt đầu không hợp lệ"; không lưu. | Không thấy thông báo "Ngày bắt đầu không hợp lệ"; hệ thống hiển thị (Expected value: "Ngày bắt đầu không hợp lệ"; Received array: ["Vui lòng nhập đầy đủ thông tin", "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date."]) |
| TC_UC1.7_10 | Báo "Nhân sự đã thôi việc, không thể bổ nhiệm"; không lưu. | Không thấy thông báo "Nhân sự đã thôi việc, không thể bổ nhiệm"; hệ thống hiển thị (Expected value: "Nhân sự đã thôi việc, không thể bổ nhiệm"; Received array: []) |
| TC_UC1.7_11 | Báo "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"; không lưu. | Không thấy thông báo "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"; hệ thống hiển thị (Expected value: "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"; Received array: []) |
| TC_UC1.7_12 | Báo "Nhân sự đã được bổ nhiệm tại đơn vị này"; không lưu. | Không thấy thông báo "Nhân sự đã được bổ nhiệm tại đơn vị này"; hệ thống hiển thị (Expected value: "Nhân sự đã được bổ nhiệm tại đơn vị này"; Received array: []) |
| TC_UC1.7_13 | Báo "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"; không lưu. | Không thấy thông báo "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"; hệ thống hiển thị (Expected value: "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"; Received array: []) |
| TC_UC1.7_14 | Báo "Ngày bắt đầu không được trước ngày thành lập đơn vị"; không lưu. | Không thấy thông báo "Ngày bắt đầu không được trước ngày thành lập đơn vị"; hệ thống hiển thị (Expected value: "Ngày bắt đầu không được trước ngày thành lập đơn vị"; Received array: ["Bổ nhiệm thành công"]) |
| TC_UC1.7_15 | Báo "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự"; không lưu. | Không thấy thông báo "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự"; hệ thống hiển thị (Expected value: "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự"; Received array: ["Bổ nhiệm thành công"]) |
| TC_UC1.7_16 | Báo "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới"; không lưu. | Không thấy thông báo "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới"; hệ thống hiển thị (Expected value: "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới"; Received array: ["Bổ nhiệm thành công"]) |
| TC_UC1.7_24 | Báo "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; không lưu; `CB2026011` vẫn ở `Phòng Thiết bị`. | Không thấy thông báo "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; hệ thống hiển thị (Expected value: "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; Received array: ["Vui lòng nhập đầy đủ thông tin"]) |
| TC_UC1.7_25 | Ô Đơn vị nguồn không gợi ý `Trung tâm Tin học` (chỉ có đơn vị đang hoạt động), ô vẫn trống; nhấn "Bổ nhiệm" báo "Vui lòng chọn đơn vị nguồn để điều chuyển"; không lưu. | Không thấy thông báo "Vui lòng chọn đơn vị nguồn để điều chuyển"; hệ thống hiển thị (Expected value: "Vui lòng chọn đơn vị nguồn để điều chuyển"; Received array: ["Vui lòng nhập đầy đủ thông tin"]) |
| TC_UC1.7_27 | Báo "Ngày bắt đầu không được trước ngày thành lập đơn vị"; không lưu. | Không thấy thông báo "Ngày bắt đầu không được trước ngày thành lập đơn vị"; hệ thống hiển thị (Expected value: "Ngày bắt đầu không được trước ngày thành lập đơn vị"; Received array: ["Bổ nhiệm thành công"]) • expect(received).toBeNull() (Received: {"ended_on": null, "id": "2d98d281-4f39-4b58-adfe-15048996916c", "org_unit_id": "ec63a211-8c22-4fe8-abd5-749492272821", "position_title": null, "started_on": "2026-12-05", "unit_name": "Đơn vị mới", "work_status": "working"}) |
| TC_UC1.7_29 | Báo "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; không lưu; `CB2026010` vẫn `"Đang chờ xét"`. | Không thấy thông báo "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; hệ thống hiển thị (Expected value: "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; Received array: ["Vui lòng nhập đầy đủ thông tin"]) |
| TC_UC1.7_30 | Báo "Nhân sự đã thôi việc, không thể bổ nhiệm"; không lưu. | Không thấy thông báo "Nhân sự đã thôi việc, không thể bổ nhiệm"; hệ thống hiển thị (Expected value: "Nhân sự đã thôi việc, không thể bổ nhiệm"; Received array: ["Vui lòng nhập đầy đủ thông tin"]) |

*Trích đầu ra của reporter `list` trong lần chạy toàn bộ `npx playwright test` (các dòng của `tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts`; ✓ = đạt, ✘ = không đạt):*

```text
  ✓  380 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:189:3 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_01 – Đơn vị đích đã giải thể (3.6s)
  ✓  381 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:201:3 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_02 – Đơn vị đích đã sáp nhập (3.3s)
  ✓  382 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:213:3 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_03 – Nhấn Hủy trên hộp thoại (4.9s)
  ✓  383 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:230:3 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_04 – Điều chuyển nhưng chưa chọn Đơn vị nguồn (7.4s)
  ✘  384 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:250:3 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_05 – Đơn vị nguồn trùng Đơn vị đích (12.2s)
  ✓  385 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:267:3 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_06 – Chưa chọn nhân sự (5.1s)
  ✓  386 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:284:3 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_07 – Ngày bắt đầu để trống (4.4s)
  ✘  387 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:302:3 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_08 – Ngày bắt đầu không có thật (31/11/2026) (12.4s)
  ✓  388 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:320:3 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_09 – Ngày bắt đầu ở quá khứ (min-) (6.3s)
  ✘  389 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:338:3 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_10 – Nhân sự đã thôi việc (CB2025108) (12.3s)
  ✘  390 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:351:3 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_11 – Nhân sự chưa có hợp đồng hợp lệ (CB2026015) (11.8s)
  ✘  391 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:364:3 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_12 – Nhân sự đã bổ nhiệm tại đơn vị đích (CB2026001) (11.7s)
  ✘  392 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:379:3 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_13 – Nhân sự đang ở đơn vị khác nhưng chọn Chờ xét (11.3s)
  ✘  393 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:389:3 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_14 – Ngày bắt đầu trước ngày thành lập đơn vị (12.3s)
  ✘  394 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:407:3 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_15 – Ngày bắt đầu sau ngày hết hạn HĐ (max+) (12.3s)
  ✘  395 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:425:3 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_16 – Đơn vị đã có người giữ chức vụ trưởng (12.1s)
  ✓  396 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:446:5 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_17 – Bổ nhiệm thành công – danh nghĩa (5.9s)
  ✓  397 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:446:5 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_18 – Ngày bắt đầu là hôm nay (min) (4.7s)
  ✓  398 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:446:5 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_19 – Ngày bắt đầu là ngày mai (min+) (4.6s)
  ✓  399 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:446:5 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_20 – Ngày bắt đầu trước hết hạn HĐ 1 ngày (max-) (5.2s)
  ✓  400 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:446:5 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_21 – Ngày bắt đầu đúng ngày hết hạn HĐ (max) (4.8s)
  ✓  401 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:468:3 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_22 – Bổ nhiệm nhân sự HĐ Chờ gia hạn làm Trưởng khoa (5.0s)
  ✓  402 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:490:3 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_23 – Điều chuyển nhân sự từ đơn vị khác (5.8s)
  ✘  403 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:539:3 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_24 – Điều chuyển sai đơn vị nguồn (12.8s)
  ✘  404 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:548:3 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_25 – Đơn vị nguồn đã giải thể (12.1s)
  ✓  405 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:570:3 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_26 – Nhân sự chờ xét nhưng còn bổ nhiệm mở (4.8s)
  ✘  406 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:594:5 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_27 – Ngày bắt đầu trước ngày thành lập 1 ngày (min-) (11.6s)
  ✓  407 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:594:5 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_28 – Ngày bắt đầu đúng ngày thành lập (min) (4.7s)
  ✘  408 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:622:3 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_29 – Điều chuyển nhân sự đang chờ xét (13.3s)
  ✘  409 tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts:631:3 › UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_30 – Điều chuyển nhân sự đã thôi việc (13.2s)
```

**Nhận xét – lỗi phát hiện**

- **Sửa kịch bản trước khi chạy:** các ô chọn Đơn vị nguồn / Nhân sự là ô nhập có gợi ý (placeholder), không phải nút; kịch bản chọn theo placeholder và mã cán bộ (nhãn gợi ý `CB… - Họ tên`). CSDL có sẵn (CB2026010, CB2026012, CB2026013, CB2026015, `Đơn vị mới` thành lập 15/10/2026, Khoa Cơ khí đã có Trưởng khoa…) được dựng lại trước mỗi ca; mọi ngày có thật được dời Δ ngày như UC 1.25–1.28.
- **Danh sách gợi ý ẩn nhân sự không đủ điều kiện:** ô Nhân sự (chờ xét) chỉ gợi ý người "Đang chờ xét" có HĐ "Còn hiệu lực"/"Chờ gia hạn"; ô Nhân sự (điều chuyển) chỉ gợi ý người đang công tác tại đơn vị nguồn. Vì vậy với CB2025108 (đã thôi việc), CB2026015 (chưa hợp đồng), CB2026011 khi chọn "Chờ xét"… người dùng không chọn được, hệ thống chỉ báo chung "Vui lòng nhập đầy đủ thông tin" thay cho thông báo của đặc tả (TC_10, 11, 13, 24, 29, 30).
- **Thiếu kiểm tra nghiệp vụ:** ngày bắt đầu trước ngày thành lập đơn vị (TC_14, 27), sau ngày hết hạn HĐ (TC_15), đơn vị đã có Trưởng khoa (TC_16) đều được "Bổ nhiệm thành công".
- **TC_25:** đơn vị đã giải thể không có trong gợi ý Đơn vị nguồn (đúng) nhưng báo "Vui lòng nhập đầy đủ thông tin" thay cho "Vui lòng chọn đơn vị nguồn để điều chuyển".
- Đạt: Hủy, các biên ngày bắt đầu (hôm nay, ngày mai, max-, max, đúng ngày thành lập), bổ nhiệm nhân sự HĐ "Chờ gia hạn" làm Trưởng khoa, điều chuyển từ Phòng Thiết bị, chặn nhân sự còn bổ nhiệm mở (TC_26).
