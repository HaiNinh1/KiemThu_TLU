**Nguyễn Hồng Phúc – 2351170611**

**Phân hệ: Xác thực & Phân quyền**

**Kiểm thử tự động (Automation testing – Playwright)**

### KIỂM THỬ TỰ ĐỘNG - USE CASE 1.3: ĐỔI MẬT KHẨU

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.3-doi-mat-khau.spec.ts` – 16 ca kiểm thử hộp đen, mỗi ca một `test(...)` mang đúng mã ca. Kết quả chạy thực tế: **15 đạt / 1 không đạt**.

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.3_01 | Mật khẩu hiện tại sai | Mật khẩu hiện tại: `Canbo@2025` | Báo "Mật khẩu hiện tại không đúng"; không hiện hộp thoại xác nhận; mật khẩu không đổi. | `tests/uc-1.3-doi-mat-khau.spec.ts:59` |
| TC_UC1.3_02 | Mật khẩu hiện tại để trống | Mật khẩu hiện tại: *(trống)* | Như TC_UC1.3_01. | `tests/uc-1.3-doi-mat-khau.spec.ts:67` |
| TC_UC1.3_03 | Mật khẩu mới để trống | Mật khẩu mới: *(trống)*, Xác nhận: *(trống)* | Báo "Mật khẩu mới phải dài 8–20 ký tự"; mật khẩu không đổi. | `tests/uc-1.3-doi-mat-khau.spec.ts:75` |
| TC_UC1.3_04 | Mật khẩu mới 7 ký tự (min-) | Mật khẩu mới: `Abc@123`, Xác nhận: `Abc@123` | Báo "Mật khẩu mới phải dài 8–20 ký tự"; mật khẩu không đổi. | `tests/uc-1.3-doi-mat-khau.spec.ts:84` |
| TC_UC1.3_05 | Mật khẩu mới 21 ký tự (max+) | Mật khẩu mới: `Abc@12345678901234567`, Xác nhận: `Abc@12345678901234567` | Báo "Mật khẩu mới phải dài 8–20 ký tự"; mật khẩu không đổi. | `tests/uc-1.3-doi-mat-khau.spec.ts:93` |
| TC_UC1.3_06 | Mật khẩu mới không có ký tự đặc biệt | Mật khẩu mới: `Abcd12345` (9 ký tự), Xác nhận: `Abcd12345` | Báo "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt"; mật khẩu không đổi. | `tests/uc-1.3-doi-mat-khau.spec.ts:104` |
| TC_UC1.3_07 | Xác nhận khác Mật khẩu mới | Xác nhận: `Abc@1234567891` | Báo "Mật khẩu xác nhận không khớp"; quay lại biểu mẫu, mật khẩu không đổi. | `tests/uc-1.3-doi-mat-khau.spec.ts:113` |
| TC_UC1.3_08 | Xác nhận chỉ khác chữ hoa / thường | Xác nhận: `abc@1234567890` | Như TC_UC1.3_07. | `tests/uc-1.3-doi-mat-khau.spec.ts:121` |
| TC_UC1.3_09 | Xác nhận để trống | Xác nhận: *(trống)* | Như TC_UC1.3_07. | `tests/uc-1.3-doi-mat-khau.spec.ts:129` |
| TC_UC1.3_10 | Mật khẩu mới trùng Mật khẩu hiện tại | Mật khẩu mới: `Canbo@2026`, Xác nhận: `Canbo@2026` | Báo "Mật khẩu mới không được trùng với mật khẩu hiện tại"; không ghi lịch sử, mật khẩu không đổi. | `tests/uc-1.3-doi-mat-khau.spec.ts:137` |
| TC_UC1.3_11 | Hủy trên hộp thoại xác nhận | Dữ liệu chuẩn | Đóng hộp thoại, quay lại màn hình trước đó; bước 5 đăng nhập thành công (mật khẩu không đổi), không có dòng lịch sử mới. | `tests/uc-1.3-doi-mat-khau.spec.ts:146` |
| TC_UC1.3_12 | Đổi thành công – giá trị danh nghĩa | Dữ liệu chuẩn: Mật khẩu mới `Abc@1234567890` (14 ký tự) | Hiện hộp thoại xác nhận; sau khi đồng ý báo "Đổi mật khẩu thành công", ghi 1 dòng lịch sử; bước 5 đăng nhập được bằng mật khẩu mới. | `tests/uc-1.3-doi-mat-khau.spec.ts:166` |
| TC_UC1.3_13 | Mật khẩu mới 8 ký tự (min) | Mật khẩu mới: `Abc@1234`, Xác nhận: `Abc@1234` | Như TC_UC1.3_12. | `tests/uc-1.3-doi-mat-khau.spec.ts:166` |
| TC_UC1.3_14 | Mật khẩu mới 9 ký tự (min+) | Mật khẩu mới: `Abc@12345`, Xác nhận: `Abc@12345` | Như TC_UC1.3_12. | `tests/uc-1.3-doi-mat-khau.spec.ts:166` |
| TC_UC1.3_15 | Mật khẩu mới 19 ký tự (max-) | Mật khẩu mới: `Abc@123456789012345`, Xác nhận: `Abc@123456789012345` | Như TC_UC1.3_12. | `tests/uc-1.3-doi-mat-khau.spec.ts:166` |
| TC_UC1.3_16 | Mật khẩu mới 20 ký tự (max) | Mật khẩu mới: `Abc@1234567890123456`, Xác nhận: `Abc@1234567890123456` | Như TC_UC1.3_12. | `tests/uc-1.3-doi-mat-khau.spec.ts:166` |

**b) Mã kịch bản kiểm thử**

Tệp `tests/uc-1.3-doi-mat-khau.spec.ts` (các hàm dùng chung – đăng nhập, khôi phục dữ liệu, so khớp thông báo, nhập ngày – nằm trong `tests/support/`, xem phần chung):

```ts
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
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.3_01 | Đạt | 4.7 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_02 | Đạt | 4.2 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_03 | Đạt | 4.3 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_04 | Đạt | 3.9 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_05 | Đạt | 4.5 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_06 | Không đạt | 12.3 | Không thấy thông báo "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt". Hệ thống hiển thị: "Mật khẩu mới phải dài 8–20 ký tự và chứa ít nhất 1 ký tự đặc biệt" |
| TC_UC1.3_07 | Đạt | 5.2 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_08 | Đạt | 4.1 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_09 | Đạt | 4.3 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_10 | Đạt | 4.1 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_11 | Đạt | 7.6 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_12 | Đạt | 12.8 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_13 | Đạt | 12.8 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_14 | Đạt | 12.3 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_15 | Đạt | 13.1 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_16 | Đạt | 12.8 | Hệ thống cho kết quả đúng như mong đợi. |

*Trích đầu ra của reporter `list` trong lần chạy toàn bộ `npx playwright test` (các dòng của `tests/uc-1.3-doi-mat-khau.spec.ts`; ✓ = đạt, ✘ = không đạt):*

```text
  ✓  169 tests/uc-1.3-doi-mat-khau.spec.ts:59:3 › UC 1.3 – Đổi mật khẩu › TC_UC1.3_01 – Mật khẩu hiện tại sai (4.7s)
  ✓  170 tests/uc-1.3-doi-mat-khau.spec.ts:67:3 › UC 1.3 – Đổi mật khẩu › TC_UC1.3_02 – Mật khẩu hiện tại để trống (4.2s)
  ✓  171 tests/uc-1.3-doi-mat-khau.spec.ts:75:3 › UC 1.3 – Đổi mật khẩu › TC_UC1.3_03 – Mật khẩu mới để trống (4.3s)
  ✓  172 tests/uc-1.3-doi-mat-khau.spec.ts:84:3 › UC 1.3 – Đổi mật khẩu › TC_UC1.3_04 – Mật khẩu mới 7 ký tự (min-) (3.9s)
  ✓  173 tests/uc-1.3-doi-mat-khau.spec.ts:93:3 › UC 1.3 – Đổi mật khẩu › TC_UC1.3_05 – Mật khẩu mới 21 ký tự (max+) (4.5s)
  ✘  174 tests/uc-1.3-doi-mat-khau.spec.ts:104:3 › UC 1.3 – Đổi mật khẩu › TC_UC1.3_06 – Mật khẩu mới không có ký tự đặc biệt (12.3s)
  ✓  175 tests/uc-1.3-doi-mat-khau.spec.ts:113:3 › UC 1.3 – Đổi mật khẩu › TC_UC1.3_07 – Xác nhận khác Mật khẩu mới (5.2s)
  ✓  176 tests/uc-1.3-doi-mat-khau.spec.ts:121:3 › UC 1.3 – Đổi mật khẩu › TC_UC1.3_08 – Xác nhận chỉ khác chữ hoa / thường (4.1s)
  ✓  177 tests/uc-1.3-doi-mat-khau.spec.ts:129:3 › UC 1.3 – Đổi mật khẩu › TC_UC1.3_09 – Xác nhận để trống (4.3s)
  ✓  178 tests/uc-1.3-doi-mat-khau.spec.ts:137:3 › UC 1.3 – Đổi mật khẩu › TC_UC1.3_10 – Mật khẩu mới trùng Mật khẩu hiện tại (4.1s)
  ✓  179 tests/uc-1.3-doi-mat-khau.spec.ts:146:3 › UC 1.3 – Đổi mật khẩu › TC_UC1.3_11 – Hủy trên hộp thoại xác nhận (7.6s)
  ✓  180 tests/uc-1.3-doi-mat-khau.spec.ts:166:5 › UC 1.3 – Đổi mật khẩu › TC_UC1.3_12 – Đổi thành công – giá trị danh nghĩa (14 ký tự) (12.8s)
  ✓  181 tests/uc-1.3-doi-mat-khau.spec.ts:166:5 › UC 1.3 – Đổi mật khẩu › TC_UC1.3_13 – Mật khẩu mới 8 ký tự (min) (12.8s)
  ✓  182 tests/uc-1.3-doi-mat-khau.spec.ts:166:5 › UC 1.3 – Đổi mật khẩu › TC_UC1.3_14 – Mật khẩu mới 9 ký tự (min+) (12.3s)
  ✓  183 tests/uc-1.3-doi-mat-khau.spec.ts:166:5 › UC 1.3 – Đổi mật khẩu › TC_UC1.3_15 – Mật khẩu mới 19 ký tự (max-) (13.1s)
  ✓  184 tests/uc-1.3-doi-mat-khau.spec.ts:166:5 › UC 1.3 – Đổi mật khẩu › TC_UC1.3_16 – Mật khẩu mới 20 ký tự (max) (12.8s)
```

**Nhận xét – lỗi phát hiện**

- **Thông báo gộp:** hệ thống chỉ có một câu "Mật khẩu mới phải dài 8–20 ký tự và chứa ít nhất 1 ký tự đặc biệt" cho cả ràng buộc độ dài và ràng buộc ký tự đặc biệt. Các ca về độ dài (TC_UC1.3_03 – 05) vẫn đạt vì câu của hệ thống chứa nguyên văn câu mong đợi; TC_UC1.3_06 (thiếu ký tự đặc biệt) không đạt vì đặc tả tách riêng câu "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt".
- Các ca thành công đều kiểm tra được đủ ba ý của kết quả mong đợi: hộp thoại xác nhận, ghi 1 dòng lịch sử `CHANGE_PASSWORD`, đăng nhập lại được bằng mật khẩu mới.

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

### KIỂM THỬ TỰ ĐỘNG - USE CASE 1.7: THAY ĐỔI TRẠNG THÁI CHO TÀI KHOẢN NGƯỜI DÙNG

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.7-thay-doi-trang-thai-tai-khoan.spec.ts` – 6 ca kiểm thử hộp đen, mỗi ca một `test(...)` mang đúng mã ca. Kết quả chạy thực tế: **3 đạt / 3 không đạt**.

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.7_01 | Khóa chính tài khoản đang sử dụng | Tài khoản: `CB001` (đang đăng nhập), thao tác Khóa | Báo "Không thể khóa tài khoản đang sử dụng"; không hiện hộp thoại; `CB001` vẫn "Đang hoạt động". | `tests/uc-1.7-thay-doi-trang-thai-tai-khoan.spec.ts:47` |
| TC_UC1.7_02 | Hủy trên hộp thoại xác nhận | Tài khoản: `CB004` (Đang hoạt động), thao tác Khóa | Đóng hộp thoại; `CB004` vẫn "Đang hoạt động", vẫn hiện biểu tượng "Khóa"; không thêm dòng lịch sử. | `tests/uc-1.7-thay-doi-trang-thai-tai-khoan.spec.ts:63` |
| TC_UC1.7_03 | Khóa tài khoản đã bị khóa (trang chưa tải lại) | Tài khoản: `CB004` (trong CSDL đã "Bị khóa"), thao tác Khóa | Bước 3 báo "Tài khoản đã ở trạng thái này"; `CB004` vẫn "Bị khóa"; lịch sử chỉ có 1 dòng của bước 2. | `tests/uc-1.7-thay-doi-trang-thai-tai-khoan.spec.ts:79` |
| TC_UC1.7_04 | Mở khóa tài khoản đang hoạt động (trang chưa tải lại) | Tài khoản: `CB005` (trong CSDL đã "Đang hoạt động"), thao tác Mở khóa | Bước 3 báo "Tài khoản đã ở trạng thái này"; `CB005` vẫn "Đang hoạt động"; lịch sử chỉ có 1 dòng của bước 2. | `tests/uc-1.7-thay-doi-trang-thai-tai-khoan.spec.ts:101` |
| TC_UC1.7_05 | Khóa tài khoản đang hoạt động | Tài khoản: `CB004` (Đang hoạt động), thao tác Khóa | Báo cập nhật thành công; `CB004` hiển thị "Bị khóa" và biểu tượng "Mở khóa"; phiên đăng nhập cũ của `CB004` bị kết thúc; ghi lịch sử; bước 3 bị từ chối với thông báo tài khoản đã bị khóa (UC 1.1). | `tests/uc-1.7-thay-doi-trang-thai-tai-khoan.spec.ts:123` |
| TC_UC1.7_06 | Mở khóa tài khoản bị khóa | Tài khoản: `CB005` (Bị khóa), thao tác Mở khóa | Báo cập nhật thành công; `CB005` hiển thị "Đang hoạt động" và biểu tượng "Khóa"; ghi lịch sử; bước 3 đăng nhập thành công. | `tests/uc-1.7-thay-doi-trang-thai-tai-khoan.spec.ts:152` |

**b) Mã kịch bản kiểm thử**

Tệp `tests/uc-1.7-thay-doi-trang-thai-tai-khoan.spec.ts` (các hàm dùng chung – đăng nhập, khôi phục dữ liệu, so khớp thông báo, nhập ngày – nằm trong `tests/support/`, xem phần chung):

```ts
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
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.7_01 | Không đạt | 12.5 | không hiện hộp thoại xác nhận (Expected: hidden; Received: visible) |
| TC_UC1.7_02 | Đạt | 5.8 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.7_03 | Không đạt | 14.8 | Không thấy thông báo "Tài khoản đã ở trạng thái này". Hệ thống hiển thị: "Tài khoản đã bị khóa" |
| TC_UC1.7_04 | Không đạt | 16.0 | Không thấy thông báo "Tài khoản đã ở trạng thái này". Hệ thống hiển thị: "Tài khoản đang hoạt động" |
| TC_UC1.7_05 | Đạt | 13.4 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.7_06 | Đạt | 7.9 | Hệ thống cho kết quả đúng như mong đợi. |

*Trích đầu ra của reporter `list` trong lần chạy toàn bộ `npx playwright test` (các dòng của `tests/uc-1.7-thay-doi-trang-thai-tai-khoan.spec.ts`; ✓ = đạt, ✘ = không đạt):*

```text
  ✘  260 tests/uc-1.7-thay-doi-trang-thai-tai-khoan.spec.ts:47:3 › UC 1.7 – Thay đổi trạng thái tài khoản › TC_UC1.7_01 – Khóa chính tài khoản đang sử dụng (12.5s)
  ✓  261 tests/uc-1.7-thay-doi-trang-thai-tai-khoan.spec.ts:63:3 › UC 1.7 – Thay đổi trạng thái tài khoản › TC_UC1.7_02 – Hủy trên hộp thoại xác nhận (5.8s)
  ✘  262 tests/uc-1.7-thay-doi-trang-thai-tai-khoan.spec.ts:79:3 › UC 1.7 – Thay đổi trạng thái tài khoản › TC_UC1.7_03 – Khóa tài khoản đã bị khóa (trang chưa tải lại) (14.8s)
  ✘  263 tests/uc-1.7-thay-doi-trang-thai-tai-khoan.spec.ts:101:3 › UC 1.7 – Thay đổi trạng thái tài khoản › TC_UC1.7_04 – Mở khóa tài khoản đang hoạt động (trang chưa tải lại) (16.0s)
  ✓  264 tests/uc-1.7-thay-doi-trang-thai-tai-khoan.spec.ts:123:3 › UC 1.7 – Thay đổi trạng thái tài khoản › TC_UC1.7_05 – Khóa tài khoản đang hoạt động (13.4s)
  ✓  265 tests/uc-1.7-thay-doi-trang-thai-tai-khoan.spec.ts:152:3 › UC 1.7 – Thay đổi trạng thái tài khoản › TC_UC1.7_06 – Mở khóa tài khoản bị khóa (7.9s)
```

**Nhận xét – lỗi phát hiện**

- **TC_UC1.7_01:** đặc tả yêu cầu báo lỗi ngay, không hiện hộp thoại; khi nhấn khóa chính tài khoản đang dùng, hệ thống vẫn hiện hộp thoại xác nhận (kịch bản dừng ở bước này). Đọc mã xử lý trên máy chủ cho thấy hệ thống chỉ từ chối sau bước xác nhận với câu "Không thể khóa tài khoản đang sử dụng"; đây không phải kết quả quan sát của ca chạy trên.
- **TC_UC1.7_05** đạt: kịch bản đặt lại mật khẩu của CB004, CB005 trước khi chạy, vì UC 1.3 (chạy trước theo thứ tự tệp) đổi mật khẩu của CB004 ở ca cuối.
- **TC_UC1.7_03, 04:** thao tác không đúng trạng thái bị chặn đúng (dữ liệu và lịch sử không đổi) nhưng thông báo là "Tài khoản đã bị khóa" / "Tài khoản đang hoạt động" thay cho "Tài khoản đã ở trạng thái này".
