**Nguyễn Hồng Phúc – 2351170611**

**Phân hệ: Xác thực, Phân quyền & Cấu hình Lương**

**Kiểm thử đơn vị (Unit testing)**

*Đơn vị kiểm thử:* `changePassword()` (UC 1.3), `createAccount()` (UC 1.5), `setStatus()` (UC 1.7) trong `src/auth/auth.service.ts`. Lớp truy cập CSDL `src/auth/db.ts` được thay bằng stub. Tệp kiểm thử: `tests/auth.test.ts`.

*Phần dùng chung của tệp kiểm thử:*

```ts
import { beforeEach, describe, expect, test, vi } from "vitest";
import { changePassword, createAccount, setStatus } from "../src/auth/auth.service";
import { db } from "../src/auth/db";

vi.mock("../src/auth/db");

const CB004 = "u-cb004";
const MK_HIEN_TAI = "Canbo@2026";
const ADMIN = { id: "u-admin", email: "admin@test.local", status: "active" };
const CB005_ACTIVE = { id: "u-cb005", status: "active" };
const CB005_LOCKED = { id: "u-cb005", status: "locked" };
const HS_CB010 = { id: "e-cb010", staffCode: "CB010", userId: null };
const HS_CB013 = { id: "e-cb013", staffCode: "CB013", userId: null };
const HS_TCCB = { id: "e-tccb", staffCode: "CB002", userId: "u-tccb" };
const ROLE_EMPLOYEE = { code: "EMPLOYEE" };

function givenCurrentPassword(pw) {
  vi.mocked(db.checkPassword).mockImplementation(async (_, input) => input === pw);
}

function givenAccountData() {
  vi.mocked(db.findUserByEmail).mockImplementation(async (email) => (email === ADMIN.email ? ADMIN : undefined));
  vi.mocked(db.findEmployee).mockImplementation(async (id) => [HS_CB010, HS_CB013, HS_TCCB].find((e) => e.id === id));
  vi.mocked(db.findRole).mockImplementation(async (code) => (code === "EMPLOYEE" ? ROLE_EMPLOYEE : undefined));
  vi.mocked(db.insertUser).mockImplementation(async (_, emp) => ({ id: "u-new", username: emp.staffCode.toLowerCase() }));
}

function givenUser(user) {
  vi.mocked(db.findUser).mockImplementation(async (id) => (user && user.id === id ? user : undefined));
}

beforeEach(() => {
  vi.resetAllMocks();
});
```

- `givenCurrentPassword(pw)` dựng stub `db.checkPassword`: trả về `true` khi mật khẩu nhập vào đúng bằng `pw` (mật khẩu đang lưu của `cb004`).
- `givenAccountData()` dựng "CSDL giả" cho UC 1.5: email `admin@test.local` đã dùng; hồ sơ `CB010`, `CB013` chưa có tài khoản, hồ sơ của `tccb_user` đã liên kết; chỉ có vai trò `EMPLOYEE`; `insertUser` lấy mã cán bộ viết thường làm tên đăng nhập.
- `givenUser(user)` dựng stub `db.findUser` cho UC 1.7.

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.3: ĐỔI MẬT KHẨU

*Đơn vị kiểm thử:* hàm `changePassword(userId, body)`; mã kiểm thử nằm trong khối `describe("changePassword …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function changePassword(userId, body) {
  const ok = await db.checkPassword(userId, body.currentPassword);   // 1
  if (!ok)                                                             // 2
    throw new Error("Mật khẩu hiện tại không đúng");                   // 3
  const pw = body.newPassword;                                         // 4
  if (pw.length < 8 || pw.length > 20)                                 // 5
    throw new Error("Mật khẩu mới phải dài 8–20 ký tự");               // 6
  if (body.confirmPassword !== pw)                                     // 7
    throw new Error("Mật khẩu xác nhận không khớp");                   // 8
  if (pw === body.currentPassword)                                     // 9
    throw new Error("Mật khẩu mới không được trùng với mật khẩu hiện tại"); // 10
  await db.updatePassword(userId, pw);                                 // 11
  return { message: "Đổi mật khẩu thành công" };                       // 12
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `userId`, `body` (`currentPassword`, `newPassword`, `confirmPassword`) và **giá trị do CSDL trả về** ở câu 1 (`db.checkPassword` trả về `true` / `false`). Kiểm thử đơn vị không dùng CSDL thật nên lời gọi này được thay bằng **stub**: test quy định mật khẩu đang lưu của `cb004` là `Canbo@2026`, stub trả về `true` khi `currentPassword` trùng giá trị đó, nhờ đó điều khiển được câu 2 đi vào nhánh mong muốn. Các điểm quyết định còn lại (câu 5, 7, 9) chỉ phụ thuộc tham số `body`. *Đầu ra của đơn vị* là giá trị `return` ở câu 12 hoặc lỗi `throw` ở câu 3, 6, 8, 10; ngoài ra còn kiểm tra **tác dụng phụ** – câu 11 `db.updatePassword` có được gọi hay không (có gọi nghĩa là mật khẩu đã bị ghi vào CSDL).

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 2 `if (!ok)` | Đ | `currentPassword` = `Canbo@2025` ≠ MK đang lưu ⇒ stub `checkPassword` → `false` | Câu 3: lỗi "Mật khẩu hiện tại không đúng"; `updatePassword` không được gọi | UT_02 |
| | S | `currentPassword` = `Canbo@2026` ⇒ stub → `true` | (đi tiếp câu 4) | UT_01, 03–06 |
| Câu 5 `pw.length < 8` (5a) | Đ | `newPassword` = `Abc@123` (7 ký tự) | Câu 6: lỗi "Mật khẩu mới phải dài 8–20 ký tự"; `updatePassword` không được gọi | UT_03 |
| Câu 5 `pw.length > 20` (5b) | Đ | `newPassword` 21 ký tự (5a Sai nên 5b mới được xét) | Như câu 6 ở trên | UT_04 |
| | S | `newPassword` dài 8–20 ký tự (`Abc@123456`, `Canbo@2026`) | (đi tiếp câu 7) | UT_01, 05, 06 |
| Câu 7 `confirmPassword !== pw` | Đ | `confirmPassword` = `Abc@123457` ≠ `newPassword` | Câu 8: lỗi "Mật khẩu xác nhận không khớp"; `updatePassword` không được gọi | UT_05 |
| | S | `confirmPassword` = `newPassword` | (đi tiếp câu 9) | UT_01, 06 |
| Câu 9 `pw === currentPassword` | Đ | `newPassword` = `currentPassword` = `Canbo@2026` | Câu 10: lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại"; `updatePassword` không được gọi | UT_06 |
| | S | `newPassword` = `Abc@123456` ≠ `currentPassword` | Câu 11, 12: `updatePassword(cb004, "Abc@123456")` được gọi; trả về `{ message: "Đổi mật khẩu thành công" }` | UT_01 |

Sáu ca trên trùng với 6 ca hộp trắng WB_UC1.3_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Mã nguồn **không có câu lệnh nào** kiểm tra ký tự đặc biệt, nên phân tích mã không sinh ra ca cho quy tắc BR3 của đặc tả; vì vậy bổ sung ca UT_UC1.3_07 thiết kế theo đặc tả (mong đợi lỗi, hàm thật lại đổi thành công ⇒ phát hiện lỗi thiếu chức năng).

**c) Bảng ca kiểm thử**

Tiền đề chung: người dùng `cb004` (`userId` = `u-cb004`), mật khẩu đang lưu `Canbo@2026`.

| Mã ca | Ca hộp trắng | Đầu vào (tham số `body`) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.3_01 | WB_UC1.3_01 (P1) | `currentPassword` = `Canbo@2026`, `newPassword` = `confirmPassword` = `Abc@123456` | `checkPassword` → `true` | Trả về `{ message: "Đổi mật khẩu thành công" }`; `updatePassword(u-cb004, "Abc@123456")` được gọi | Đạt |
| UT_UC1.3_02 | WB_UC1.3_02 (P2) | `currentPassword` = `Canbo@2025` (sai), `newPassword` = `confirmPassword` = `Abc@123456` | `checkPassword` → `false` | Lỗi "Mật khẩu hiện tại không đúng"; `updatePassword` không được gọi | Đạt |
| UT_UC1.3_03 | WB_UC1.3_03 (P3, 5a Đ) | `currentPassword` = `Canbo@2026`, `newPassword` = `confirmPassword` = `Abc@123` (7 ký tự) | `checkPassword` → `true` | Lỗi "Mật khẩu mới phải dài 8–20 ký tự"; `updatePassword` không được gọi | Đạt |
| UT_UC1.3_04 | WB_UC1.3_04 (P3, 5b Đ) | `currentPassword` = `Canbo@2026`, `newPassword` = `confirmPassword` = `Abc@12345678901234567` (21 ký tự) | `checkPassword` → `true` | Lỗi "Mật khẩu mới phải dài 8–20 ký tự"; `updatePassword` không được gọi | Đạt |
| UT_UC1.3_05 | WB_UC1.3_05 (P4) | `currentPassword` = `Canbo@2026`, `newPassword` = `Abc@123456`, `confirmPassword` = `Abc@123457` | `checkPassword` → `true` | Lỗi "Mật khẩu xác nhận không khớp"; `updatePassword` không được gọi | Đạt |
| UT_UC1.3_06 | WB_UC1.3_06 (P5) | `currentPassword` = `newPassword` = `confirmPassword` = `Canbo@2026` | `checkPassword` → `true` | Lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại"; `updatePassword` không được gọi | Đạt |
| UT_UC1.3_07 | Đặc tả UC 1.3, BR3 | `currentPassword` = `Canbo@2026`, `newPassword` = `confirmPassword` = `Abcd12345` (9 ký tự, không có ký tự đặc biệt) | `checkPassword` → `true` | Lỗi "… và chứa ít nhất 1 ký tự đặc biệt" | **Không đạt** – `promise resolved "{ message: 'Đổi mật khẩu thành công' }" instead of rejecting` |

**d) Mã kiểm thử**

```ts
describe("changePassword – UC 1.3 Đổi mật khẩu", () => {
  test("UT_UC1.3_01 Test_ChangePassword_DuLieuHopLe_DoiThanhCong", async () => {
    givenCurrentPassword(MK_HIEN_TAI);

    const res = await changePassword(CB004,
      { currentPassword: MK_HIEN_TAI, newPassword: "Abc@123456", confirmPassword: "Abc@123456" });

    expect(res).toEqual({ message: "Đổi mật khẩu thành công" });
    expect(db.updatePassword).toHaveBeenCalledWith(CB004, "Abc@123456");
  });

  test("UT_UC1.3_02 Test_ChangePassword_SaiMatKhauHienTai_BaoLoi", async () => {
    givenCurrentPassword(MK_HIEN_TAI);

    await expect(changePassword(CB004,
      { currentPassword: "Canbo@2025", newPassword: "Abc@123456", confirmPassword: "Abc@123456" }))
      .rejects.toThrow("Mật khẩu hiện tại không đúng");
    expect(db.updatePassword).not.toHaveBeenCalled();
  });

  test("UT_UC1.3_03 Test_ChangePassword_MatKhauMoi7KyTu_BaoLoi", async () => {
    givenCurrentPassword(MK_HIEN_TAI);

    await expect(changePassword(CB004,
      { currentPassword: MK_HIEN_TAI, newPassword: "Abc@123", confirmPassword: "Abc@123" }))
      .rejects.toThrow("Mật khẩu mới phải dài 8–20 ký tự");
    expect(db.updatePassword).not.toHaveBeenCalled();
  });

  test("UT_UC1.3_04 Test_ChangePassword_MatKhauMoi21KyTu_BaoLoi", async () => {
    givenCurrentPassword(MK_HIEN_TAI);

    await expect(changePassword(CB004,
      { currentPassword: MK_HIEN_TAI, newPassword: "Abc@12345678901234567", confirmPassword: "Abc@12345678901234567" }))
      .rejects.toThrow("Mật khẩu mới phải dài 8–20 ký tự");
    expect(db.updatePassword).not.toHaveBeenCalled();
  });

  test("UT_UC1.3_05 Test_ChangePassword_XacNhanKhongKhop_BaoLoi", async () => {
    givenCurrentPassword(MK_HIEN_TAI);

    await expect(changePassword(CB004,
      { currentPassword: MK_HIEN_TAI, newPassword: "Abc@123456", confirmPassword: "Abc@123457" }))
      .rejects.toThrow("Mật khẩu xác nhận không khớp");
    expect(db.updatePassword).not.toHaveBeenCalled();
  });

  test("UT_UC1.3_06 Test_ChangePassword_TrungMatKhauHienTai_BaoLoi", async () => {
    givenCurrentPassword(MK_HIEN_TAI);

    await expect(changePassword(CB004,
      { currentPassword: MK_HIEN_TAI, newPassword: MK_HIEN_TAI, confirmPassword: MK_HIEN_TAI }))
      .rejects.toThrow("Mật khẩu mới không được trùng với mật khẩu hiện tại");
    expect(db.updatePassword).not.toHaveBeenCalled();
  });

  test("UT_UC1.3_07 Test_ChangePassword_KhongCoKyTuDacBiet_BaoLoi", async () => {
    givenCurrentPassword(MK_HIEN_TAI);

    await expect(changePassword(CB004,
      { currentPassword: MK_HIEN_TAI, newPassword: "Abcd12345", confirmPassword: "Abcd12345" }),
      "đặc tả BR3: mật khẩu mới phải có ít nhất 1 ký tự đặc biệt")
      .rejects.toThrow("chứa ít nhất 1 ký tự đặc biệt");
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenCurrentPassword(MK_HIEN_TAI)` quy định mật khẩu đang lưu là `Canbo@2026`, nên stub `db.checkPassword` tự trả `true` / `false` tùy `currentPassword` mà ca truyền vào. Mọi test đều dùng cùng một lệnh Arrange này; chính cột *Đầu vào* quyết định nhánh của câu 2.
- **Act** (thực hiện) ← cột *Đầu vào*: gọi `changePassword(CB004, { currentPassword, newPassword, confirmPassword })` với đúng bộ giá trị của ca.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: giá trị trả về kiểm tra bằng `expect(res).toEqual({ message: … })`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc có / không ghi CSDL ở câu 11 kiểm tra bằng `expect(db.updatePassword).toHaveBeenCalledWith(CB004, "Abc@123456")` / `.not.toHaveBeenCalled()`.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.3_01 | `givenCurrentPassword(MK_HIEN_TAI)`; `currentPassword` đúng → câu 2 Sai; MK mới 10 ký tự, khớp, khác MK cũ → câu 5, 7, 9 Sai | `changePassword(CB004, { currentPassword: MK_HIEN_TAI, newPassword: "Abc@123456", confirmPassword: "Abc@123456" })` | `res` bằng `{ message: "Đổi mật khẩu thành công" }`; `updatePassword` được gọi với `(CB004, "Abc@123456")` (câu 11 đã chạy) |
| UT_UC1.3_02 | Như trên; `currentPassword` = `"Canbo@2025"` → stub trả `false` → câu 2 Đúng | `changePassword(CB004, { currentPassword: "Canbo@2025", … })` | `rejects.toThrow` đúng thông báo câu 3; `updatePassword` không được gọi |
| UT_UC1.3_03 | MK mới `"Abc@123"` → 5a Đúng | `changePassword(CB004, { …, newPassword: "Abc@123", confirmPassword: "Abc@123" })` | `rejects.toThrow` đúng thông báo câu 6; `updatePassword` không được gọi |
| UT_UC1.3_04 | MK mới 21 ký tự → 5a Sai, 5b Đúng | `changePassword(CB004, { …, newPassword: "Abc@12345678901234567", … })` | Như UT_UC1.3_03 |
| UT_UC1.3_05 | `confirmPassword` = `"Abc@123457"` → câu 7 Đúng | `changePassword(CB004, { …, newPassword: "Abc@123456", confirmPassword: "Abc@123457" })` | `rejects.toThrow` đúng thông báo câu 8; `updatePassword` không được gọi |
| UT_UC1.3_06 | MK mới = `MK_HIEN_TAI` → câu 9 Đúng | `changePassword(CB004, { currentPassword: MK_HIEN_TAI, newPassword: MK_HIEN_TAI, confirmPassword: MK_HIEN_TAI })` | `rejects.toThrow` đúng thông báo câu 10; `updatePassword` không được gọi |
| UT_UC1.3_07 | MK mới `"Abcd12345"` (hợp lệ theo mã, sai theo BR3) | `changePassword(CB004, { …, newPassword: "Abcd12345", confirmPassword: "Abcd12345" })` | `rejects.toThrow("chứa ít nhất 1 ký tự đặc biệt")`; tham số thứ hai của `expect` là thông điệp giải thích khi test không đạt |

Ca UT_UC1.3_07 được thiết kế theo đặc tả UC 1.3 (BR3), không có trong bộ ca hộp trắng.

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG

*Đơn vị kiểm thử:* hàm `createAccount(data)`; mã kiểm thử nằm trong khối `describe("createAccount …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function createAccount(data) {
  const email = data.email.trim().toLowerCase();                       // 1
  const existing = await db.findUserByEmail(email);                    // 2
  if (existing)                                                        // 3
    throw new Error("Email đã tồn tại");                               // 4
  const employee = await db.findEmployee(data.employeeId);             // 5
  if (!employee || employee.userId)                                    // 6
    throw new Error("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"); // 7
  const role = await db.findRole(data.roleCode);                       // 8
  if (!role)                                                           // 9
    throw new Error("Vai trò không hợp lệ");                           // 10
  const user = await db.insertUser(email, employee, role);             // 11
  await db.linkEmployee(employee.id, user.id);                         // 12
  return { username: user.username, message: "Tạo tài khoản thành công" }; // 13
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `data` (`email`, `employeeId`, `roleCode`) và **giá trị do CSDL trả về** ở câu 2 (`db.findUserByEmail`), câu 5 (`db.findEmployee`), câu 8 (`db.findRole`) và câu 11 (`db.insertUser`). Các lời gọi này được thay bằng **stub**: `givenAccountData()` dựng một "CSDL giả" (email `admin@test.local` đã dùng; hồ sơ `CB010`, `CB013` chưa liên kết, hồ sơ `CB002` của `tccb_user` đã liên kết; chỉ có vai trò `EMPLOYEE`), nên giá trị stub trả về được quyết định bởi tham số mà ca truyền vào. *Đầu ra của đơn vị* là giá trị `return` ở câu 13 hoặc lỗi `throw` ở câu 4, 7, 10; ngoài ra còn kiểm tra **tác dụng phụ** – câu 11 `db.insertUser` và câu 12 `db.linkEmployee` có được gọi hay không (có gọi nghĩa là đã ghi CSDL), và tham số mà câu 2 nhận được (để kiểm tra câu 1 đã chuẩn hóa email).

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 1 `email.trim().toLowerCase()` | (không rẽ nhánh) | `email` = `Admin@Test.local` (khác hoa/thường với email đã có) | `findUserByEmail` nhận `"admin@test.local"` | UT_06 |
| Câu 3 `if (existing)` | Đ | `email` (sau chuẩn hóa) = `admin@test.local` ⇒ stub `findUserByEmail` → tài khoản `admin` | Câu 4: lỗi "Email đã tồn tại"; `insertUser` / `linkEmployee` không được gọi | UT_02, 06 |
| | S | Email mới ⇒ stub → `undefined` | (đi tiếp câu 5) | UT_01, 03, 04, 05 |
| Câu 6 `!employee` (6a) | Đ | `employeeId` = `e-khong-ton-tai` ⇒ stub `findEmployee` → `undefined` | Câu 7: lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"; `insertUser` không được gọi | UT_03 |
| Câu 6 `employee.userId` (6b) | Đ | `employeeId` = `e-tccb` ⇒ stub → hồ sơ có `userId: "u-tccb"` | Như câu 7 ở trên | UT_04 |
| | S | `employeeId` = `e-cb010` ⇒ stub → hồ sơ có `userId: null` | (đi tiếp câu 8) | UT_01, 05 |
| Câu 9 `if (!role)` | Đ | `roleCode` = `TCKT` ⇒ stub `findRole` → `undefined` | Câu 10: lỗi "Vai trò không hợp lệ"; `insertUser` không được gọi | UT_05 |
| | S | `roleCode` = `EMPLOYEE` ⇒ stub → vai trò `EMPLOYEE` | Câu 11–13: stub `insertUser` → `{ id: "u-new", username: "cb010" }`; `linkEmployee(e-cb010, u-new)` được gọi; trả về `{ username: "cb010", message: "Tạo tài khoản thành công" }` | UT_01 |

Sáu ca trên trùng với 6 ca hộp trắng WB_UC1.5_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Mã nguồn **không có câu lệnh nào** kiểm tra định dạng email, nên phân tích mã không sinh ra ca cho quy tắc BR2 của đặc tả; vì vậy bổ sung ca UT_UC1.5_07 thiết kế theo đặc tả.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Đầu vào (tham số `data`) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.5_01 | WB_UC1.5_01 (P1) | `email` = `long.dv@tlu.edu.vn`, `employeeId` = `e-cb010`, `roleCode` = `EMPLOYEE` | `findUserByEmail` → `undefined`; `findEmployee` → hồ sơ `CB010` (`userId: null`); `findRole` → `EMPLOYEE`; `insertUser` → `{ id: "u-new", username: "cb010" }` | Trả về `{ username: "cb010", message: "Tạo tài khoản thành công" }`; `linkEmployee(e-cb010, u-new)` được gọi | Đạt |
| UT_UC1.5_02 | WB_UC1.5_02 (P2) | `email` = `admin@test.local`, `employeeId` = `e-cb010`, `roleCode` = `EMPLOYEE` | `findUserByEmail` → tài khoản `admin` | Lỗi "Email đã tồn tại"; `insertUser` không được gọi | Đạt |
| UT_UC1.5_03 | WB_UC1.5_03 (P3, 6a Đ) | `email` = `moi@tlu.edu.vn`, `employeeId` = `e-khong-ton-tai`, `roleCode` = `EMPLOYEE` | `findUserByEmail` → `undefined`; `findEmployee` → `undefined` | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"; `insertUser` không được gọi | Đạt |
| UT_UC1.5_04 | WB_UC1.5_04 (P3, 6b Đ) | `email` = `moi@tlu.edu.vn`, `employeeId` = `e-tccb`, `roleCode` = `EMPLOYEE` | `findUserByEmail` → `undefined`; `findEmployee` → hồ sơ `userId: "u-tccb"` | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"; `insertUser` không được gọi | Đạt |
| UT_UC1.5_05 | WB_UC1.5_05 (P4) | `email` = `moi@tlu.edu.vn`, `employeeId` = `e-cb010`, `roleCode` = `TCKT` | `findUserByEmail` → `undefined`; `findEmployee` → hồ sơ `CB010`; `findRole` → `undefined` | Lỗi "Vai trò không hợp lệ"; `insertUser` không được gọi | Đạt |
| UT_UC1.5_06 | WB_UC1.5_06 (P2, dữ liệu 2) | `email` = `Admin@Test.local`, `employeeId` = `e-cb013`, `roleCode` = `EMPLOYEE` | `findUserByEmail("admin@test.local")` → tài khoản `admin` | Lỗi "Email đã tồn tại"; `findUserByEmail` nhận `admin@test.local`; `linkEmployee` không được gọi | Đạt |
| UT_UC1.5_07 | Đặc tả UC 1.5, BR2 | `email` = `long.dv-tlu.edu.vn` (thiếu `@`), `employeeId` = `e-cb010`, `roleCode` = `EMPLOYEE` | Như UT_UC1.5_01 | Lỗi "Email không đúng định dạng" | **Không đạt** – `promise resolved "{ username: 'cb010', …(1) }" instead of rejecting` |

**d) Mã kiểm thử**

```ts
describe("createAccount – UC 1.5 Thêm mới tài khoản người dùng", () => {
  test("UT_UC1.5_01 Test_CreateAccount_DuLieuHopLe_TaoVaLienKetHoSo", async () => {
    givenAccountData();

    const res = await createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" });

    expect(res).toEqual({ username: "cb010", message: "Tạo tài khoản thành công" });
    expect(db.linkEmployee).toHaveBeenCalledWith(HS_CB010.id, "u-new");
  });

  test("UT_UC1.5_02 Test_CreateAccount_EmailDaTonTai_BaoLoi", async () => {
    givenAccountData();

    await expect(createAccount({ email: "admin@test.local", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" }))
      .rejects.toThrow("Email đã tồn tại");
    expect(db.insertUser).not.toHaveBeenCalled();
  });

  test("UT_UC1.5_03 Test_CreateAccount_HoSoKhongTonTai_BaoLoi", async () => {
    givenAccountData();

    await expect(createAccount({ email: "moi@tlu.edu.vn", employeeId: "e-khong-ton-tai", roleCode: "EMPLOYEE" }))
      .rejects.toThrow("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác");
    expect(db.insertUser).not.toHaveBeenCalled();
  });

  test("UT_UC1.5_04 Test_CreateAccount_HoSoDaCoTaiKhoan_BaoLoi", async () => {
    givenAccountData();

    await expect(createAccount({ email: "moi@tlu.edu.vn", employeeId: HS_TCCB.id, roleCode: "EMPLOYEE" }))
      .rejects.toThrow("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác");
    expect(db.insertUser).not.toHaveBeenCalled();
  });

  test("UT_UC1.5_05 Test_CreateAccount_VaiTroKhongHopLe_BaoLoi", async () => {
    givenAccountData();

    await expect(createAccount({ email: "moi@tlu.edu.vn", employeeId: HS_CB010.id, roleCode: "TCKT" }))
      .rejects.toThrow("Vai trò không hợp lệ");
    expect(db.insertUser).not.toHaveBeenCalled();
  });

  test("UT_UC1.5_06 Test_CreateAccount_EmailKhacHoaThuong_VanBaoTrung", async () => {
    givenAccountData();

    await expect(createAccount({ email: "Admin@Test.local", employeeId: HS_CB013.id, roleCode: "EMPLOYEE" }))
      .rejects.toThrow("Email đã tồn tại");
    expect(db.findUserByEmail, "email phải được chuẩn hóa về chữ thường").toHaveBeenCalledWith("admin@test.local");
    expect(db.linkEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.5_07 Test_CreateAccount_EmailSaiDinhDang_BaoLoi", async () => {
    givenAccountData();

    await expect(createAccount({ email: "long.dv-tlu.edu.vn", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" }),
      "đặc tả BR2: email phải có dạng tên@tên miền").rejects.toThrow("Email không đúng định dạng");
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenAccountData()` cài cả 4 stub `findUserByEmail`, `findEmployee`, `findRole`, `insertUser` theo "CSDL giả" ở trên. Mọi test dùng chung lệnh này; giá trị mỗi stub trả về trong từng ca được quyết định bởi cột *Đầu vào* (email nào, hồ sơ nào, vai trò nào).
- **Act** (thực hiện) ← cột *Đầu vào*: gọi `createAccount({ email, employeeId, roleCode })` với đúng bộ giá trị của ca; hồ sơ được tham chiếu qua hằng `HS_CB010.id`, `HS_CB013.id`, `HS_TCCB.id`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: giá trị trả về kiểm tra bằng `expect(res).toEqual(...)`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc có / không ghi CSDL kiểm tra bằng `toHaveBeenCalledWith(...)` / `not.toHaveBeenCalled()` trên `insertUser`, `linkEmployee`; tham số câu 2 nhận được kiểm tra bằng `expect(db.findUserByEmail).toHaveBeenCalledWith("admin@test.local")`.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.5_01 | `givenAccountData()`; email mới → câu 3 Sai; `HS_CB010` (`userId: null`) → câu 6 Sai; `EMPLOYEE` → câu 9 Sai | `createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" })` | `res` bằng `{ username: "cb010", message: "Tạo tài khoản thành công" }`; `linkEmployee` được gọi với `(HS_CB010.id, "u-new")` (câu 11, 12 đã chạy) |
| UT_UC1.5_02 | `givenAccountData()`; `admin@test.local` đã có → câu 3 Đúng | `createAccount({ email: "admin@test.local", … })` | `rejects.toThrow` đúng thông báo câu 4; `insertUser` không được gọi |
| UT_UC1.5_03 | `employeeId` = `"e-khong-ton-tai"` → `findEmployee` trả `undefined` → 6a Đúng | `createAccount({ email: "moi@tlu.edu.vn", employeeId: "e-khong-ton-tai", … })` | `rejects.toThrow` đúng thông báo câu 7; `insertUser` không được gọi |
| UT_UC1.5_04 | `HS_TCCB` (`userId: "u-tccb"`) → 6a Sai, 6b Đúng | `createAccount({ …, employeeId: HS_TCCB.id, … })` | Như UT_UC1.5_03 |
| UT_UC1.5_05 | `roleCode` = `"TCKT"` → `findRole` trả `undefined` → câu 9 Đúng | `createAccount({ …, employeeId: HS_CB010.id, roleCode: "TCKT" })` | `rejects.toThrow` đúng thông báo câu 10; `insertUser` không được gọi |
| UT_UC1.5_06 | `"Admin@Test.local"` → sau câu 1 thành `admin@test.local` → câu 3 Đúng | `createAccount({ email: "Admin@Test.local", employeeId: HS_CB013.id, … })` | `rejects.toThrow("Email đã tồn tại")`; `findUserByEmail` được gọi với `"admin@test.local"`; `linkEmployee` không được gọi |
| UT_UC1.5_07 | Email `"long.dv-tlu.edu.vn"` (hợp lệ theo mã, sai theo BR2) | `createAccount({ email: "long.dv-tlu.edu.vn", … })` | `rejects.toThrow("Email không đúng định dạng")` |

Ca UT_UC1.5_07 được thiết kế theo đặc tả UC 1.5 (BR2), không có trong bộ ca hộp trắng.

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.7: THAY ĐỔI TRẠNG THÁI CHO TÀI KHOẢN NGƯỜI DÙNG

*Đơn vị kiểm thử:* hàm `setStatus(id, status, actorId)`; mã kiểm thử nằm trong khối `describe("setStatus …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function setStatus(id, status, actorId) {
  if (id === actorId && status === "locked")                           // 1
    throw new Error("Không thể khóa tài khoản đang sử dụng");          // 2
  const user = await db.findUser(id);                                  // 3
  if (!user)                                                           // 4
    throw new Error("Không tìm thấy tài khoản");                       // 5
  if (user.status === status)                                          // 6
    throw new Error("Tài khoản đã ở trạng thái này");                  // 7
  await db.updateStatus(id, status);                                   // 8
  if (status === "locked")                                             // 9
    await db.deleteSessions(id);                                       // 10
  return { id, status };                                               // 11
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `id`, `status`, `actorId` và **giá trị do CSDL trả về** ở câu 3 (`db.findUser`). Lời gọi này được thay bằng **stub**: `givenUser(user)` quy định `findUser(id)` trả về `user` khi trùng `id`, ngược lại trả về `undefined`; trạng thái `user.status` trong stub quyết định nhánh của câu 6. Câu 1 và câu 9 chỉ phụ thuộc tham số. *Đầu ra của đơn vị* là giá trị `return` ở câu 11 hoặc lỗi `throw` ở câu 2, 5, 7; ngoài ra còn kiểm tra **tác dụng phụ** – câu 3 `db.findUser` có được gọi không (chứng minh hàm đã qua câu 1), câu 8 `db.updateStatus` và câu 10 `db.deleteSessions` có được gọi không (có gọi nghĩa là đã ghi CSDL / xóa phiên).

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 1 `id === actorId` (1a) | Đ | `id` = `actorId` = `u-admin` | (xét tiếp 1b) | UT_02, 06 |
| | S | `id` ≠ `actorId` (1b không được xét) | (đi tiếp câu 3) | UT_01, 03, 04, 05 |
| Câu 1 `status === "locked"` (1b) | Đ | 1a Đúng; `status` = `"locked"` | Câu 2: lỗi "Không thể khóa tài khoản đang sử dụng"; `findUser` **không** được gọi | UT_02 |
| | S | 1a Đúng; `status` = `"active"` | `findUser(u-admin)` được gọi (đi tiếp câu 3) | UT_06 |
| Câu 4 `if (!user)` | Đ | Stub `findUser` → `undefined` | Câu 5: lỗi "Không tìm thấy tài khoản"; `updateStatus` không được gọi | UT_03 |
| | S | Stub `findUser` → tài khoản | (đi tiếp câu 6) | UT_01, 04, 05, 06 |
| Câu 6 `user.status === status` | Đ | Stub trả về tài khoản có `status` bằng tham số `status` | Câu 7: lỗi "Tài khoản đã ở trạng thái này"; `updateStatus` không được gọi | UT_04, 06 |
| | S | Stub trả về tài khoản có `status` khác tham số | Câu 8: `updateStatus(id, status)` được gọi | UT_01, 05 |
| Câu 9 `status === "locked"` | Đ | `status` = `"locked"` (stub `cb005` đang `active`) | Câu 10: `deleteSessions(u-cb005)` được gọi; câu 11 trả về `{ id, status: "locked" }` | UT_01 |
| | S | `status` = `"active"` (stub `cb005` đang `locked`) | `deleteSessions` **không** được gọi; câu 11 trả về `{ id, status: "active" }` | UT_05 |

Sáu ca trên trùng với 6 ca hộp trắng WB_UC1.7_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính.

**c) Bảng ca kiểm thử**

Tiền đề chung: người thực hiện là `admin` (`actorId` = `u-admin`, đang `active`).

| Mã ca | Ca hộp trắng | Đầu vào (tham số) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.7_01 | WB_UC1.7_01 (P1) | `id` = `u-cb005`, `status` = `"locked"`, `actorId` = `u-admin` | `findUser` → `{ id: "u-cb005", status: "active" }` | Trả về `{ id: "u-cb005", status: "locked" }`; `updateStatus(u-cb005, "locked")` và `deleteSessions(u-cb005)` được gọi | Đạt |
| UT_UC1.7_02 | WB_UC1.7_02 (P2) | `id` = `u-admin`, `status` = `"locked"`, `actorId` = `u-admin` | `findUser` → `admin` (cài sẵn nhưng hàm không được gọi tới) | Lỗi "Không thể khóa tài khoản đang sử dụng"; `findUser` không được gọi | Đạt |
| UT_UC1.7_03 | WB_UC1.7_03 (P3) | `id` = `00000000-0000-0000-0000-000000000000`, `status` = `"locked"`, `actorId` = `u-admin` | `findUser` → `undefined` | Lỗi "Không tìm thấy tài khoản"; `updateStatus` không được gọi | Đạt |
| UT_UC1.7_04 | WB_UC1.7_04 (P4) | `id` = `u-cb005`, `status` = `"locked"`, `actorId` = `u-admin` | `findUser` → `{ id: "u-cb005", status: "locked" }` | Lỗi "Tài khoản đã ở trạng thái này"; `updateStatus` không được gọi | Đạt |
| UT_UC1.7_05 | WB_UC1.7_05 (P5) | `id` = `u-cb005`, `status` = `"active"`, `actorId` = `u-admin` | `findUser` → `{ id: "u-cb005", status: "locked" }` | Trả về `{ id: "u-cb005", status: "active" }`; `updateStatus(u-cb005, "active")` được gọi; `deleteSessions` không được gọi | Đạt |
| UT_UC1.7_06 | WB_UC1.7_06 (P4, 1b S) | `id` = `u-admin`, `status` = `"active"`, `actorId` = `u-admin` | `findUser` → `admin` (`status: "active"`) | Lỗi "Tài khoản đã ở trạng thái này"; `findUser(u-admin)` được gọi | Đạt |

**d) Mã kiểm thử**

```ts
describe("setStatus – UC 1.7 Thay đổi trạng thái tài khoản", () => {
  test("UT_UC1.7_01 Test_SetStatus_KhoaTaiKhoanDangHoatDong_XoaPhien", async () => {
    givenUser(CB005_ACTIVE);

    const res = await setStatus(CB005_ACTIVE.id, "locked", ADMIN.id);

    expect(res).toEqual({ id: CB005_ACTIVE.id, status: "locked" });
    expect(db.updateStatus).toHaveBeenCalledWith(CB005_ACTIVE.id, "locked");
    expect(db.deleteSessions).toHaveBeenCalledWith(CB005_ACTIVE.id);
  });

  test("UT_UC1.7_02 Test_SetStatus_TuKhoaChinhMinh_BaoLoi", async () => {
    givenUser(ADMIN);

    await expect(setStatus(ADMIN.id, "locked", ADMIN.id)).rejects.toThrow("Không thể khóa tài khoản đang sử dụng");
    expect(db.findUser).not.toHaveBeenCalled();
  });

  test("UT_UC1.7_03 Test_SetStatus_KhongTimThayTaiKhoan_BaoLoi", async () => {
    givenUser(undefined);

    await expect(setStatus("00000000-0000-0000-0000-000000000000", "locked", ADMIN.id))
      .rejects.toThrow("Không tìm thấy tài khoản");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.7_04 Test_SetStatus_KhoaTaiKhoanDaBiKhoa_BaoLoi", async () => {
    givenUser(CB005_LOCKED);

    await expect(setStatus(CB005_LOCKED.id, "locked", ADMIN.id)).rejects.toThrow("Tài khoản đã ở trạng thái này");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.7_05 Test_SetStatus_MoKhoaTaiKhoan_KhongXoaPhien", async () => {
    givenUser(CB005_LOCKED);

    const res = await setStatus(CB005_LOCKED.id, "active", ADMIN.id);

    expect(res).toEqual({ id: CB005_LOCKED.id, status: "active" });
    expect(db.updateStatus).toHaveBeenCalledWith(CB005_LOCKED.id, "active");
    expect(db.deleteSessions).not.toHaveBeenCalled();
  });

  test("UT_UC1.7_06 Test_SetStatus_MoKhoaChinhMinhDangHoatDong_BaoLoi", async () => {
    givenUser(ADMIN);

    await expect(setStatus(ADMIN.id, "active", ADMIN.id)).rejects.toThrow("Tài khoản đã ở trạng thái này");
    expect(db.findUser).toHaveBeenCalledWith(ADMIN.id);
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenUser(...)` quy định `db.findUser` trả về tài khoản nào – `CB005_ACTIVE`, `CB005_LOCKED`, `ADMIN` hoặc `undefined` (không có tài khoản).
- **Act** (thực hiện) ← cột *Đầu vào*: gọi `setStatus(id, status, ADMIN.id)`; `actorId` luôn là `ADMIN.id` theo tiền đề chung.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: giá trị trả về kiểm tra bằng `expect(res).toEqual({ id, status })`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc hàm có đi qua câu 3, 8, 10 hay không kiểm tra bằng `toHaveBeenCalledWith(...)` / `not.toHaveBeenCalled()` trên `findUser`, `updateStatus`, `deleteSessions`.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.7_01 | `givenUser(CB005_ACTIVE)`; `id` ≠ `actorId` → câu 1 Sai; có tài khoản, đang `active` ≠ `locked` → câu 4, 6 Sai; `"locked"` → câu 9 Đúng | `setStatus(CB005_ACTIVE.id, "locked", ADMIN.id)` | `res` bằng `{ id: "u-cb005", status: "locked" }`; `updateStatus` được gọi với `(u-cb005, "locked")`; `deleteSessions` được gọi với `u-cb005` (câu 10 đã chạy) |
| UT_UC1.7_02 | `givenUser(ADMIN)`; `id` = `actorId` và `"locked"` → 1a, 1b Đúng | `setStatus(ADMIN.id, "locked", ADMIN.id)` | `rejects.toThrow` đúng thông báo câu 2; `findUser` không được gọi (dừng trước câu 3) |
| UT_UC1.7_03 | `givenUser(undefined)` → `findUser` trả `undefined` → câu 4 Đúng | `setStatus("00000000-…", "locked", ADMIN.id)` | `rejects.toThrow` đúng thông báo câu 5; `updateStatus` không được gọi |
| UT_UC1.7_04 | `givenUser(CB005_LOCKED)`; khóa tài khoản đã `locked` → câu 6 Đúng | `setStatus(CB005_LOCKED.id, "locked", ADMIN.id)` | `rejects.toThrow` đúng thông báo câu 7; `updateStatus` không được gọi |
| UT_UC1.7_05 | `givenUser(CB005_LOCKED)`; `"active"` → câu 6 Sai, câu 9 Sai | `setStatus(CB005_LOCKED.id, "active", ADMIN.id)` | `res` bằng `{ id: "u-cb005", status: "active" }`; `updateStatus` được gọi với `(u-cb005, "active")`; `deleteSessions` không được gọi (bỏ qua câu 10) |
| UT_UC1.7_06 | `givenUser(ADMIN)`; `id` = `actorId` nhưng `"active"` → 1a Đúng, 1b Sai; `admin` đang `active` → câu 6 Đúng | `setStatus(ADMIN.id, "active", ADMIN.id)` | `rejects.toThrow` đúng thông báo câu 7; `findUser` được gọi với `ADMIN.id` (chứng minh 1b Sai nên hàm đi qua câu 1) |

---

### KIỂM THỬ ĐƠN VỊ - KẾT QUẢ CỦA NGUYỄN HỒNG PHÚC

**a) Kết quả chạy** – lệnh `npx vitest run tests/auth.test.ts --reporter=verbose`

```text
 ✓ UT_UC1.3_01 Test_ChangePassword_DuLieuHopLe_DoiThanhCong 2ms
 ✓ UT_UC1.3_02 Test_ChangePassword_SaiMatKhauHienTai_BaoLoi 1ms
 ✓ UT_UC1.3_03 Test_ChangePassword_MatKhauMoi7KyTu_BaoLoi 0ms
 ✓ UT_UC1.3_04 Test_ChangePassword_MatKhauMoi21KyTu_BaoLoi 0ms
 ✓ UT_UC1.3_05 Test_ChangePassword_XacNhanKhongKhop_BaoLoi 0ms
 ✓ UT_UC1.3_06 Test_ChangePassword_TrungMatKhauHienTai_BaoLoi 0ms
 × UT_UC1.3_07 Test_ChangePassword_KhongCoKyTuDacBiet_BaoLoi 7ms
   → promise resolved "{ message: 'Đổi mật khẩu thành công' }" instead of rejecting
 ✓ UT_UC1.5_01 Test_CreateAccount_DuLieuHopLe_TaoVaLienKetHoSo 0ms
 ✓ UT_UC1.5_02 Test_CreateAccount_EmailDaTonTai_BaoLoi 0ms
 ✓ UT_UC1.5_03 Test_CreateAccount_HoSoKhongTonTai_BaoLoi 0ms
 ✓ UT_UC1.5_04 Test_CreateAccount_HoSoDaCoTaiKhoan_BaoLoi 0ms
 ✓ UT_UC1.5_05 Test_CreateAccount_VaiTroKhongHopLe_BaoLoi 0ms
 ✓ UT_UC1.5_06 Test_CreateAccount_EmailKhacHoaThuong_VanBaoTrung 0ms
 × UT_UC1.5_07 Test_CreateAccount_EmailSaiDinhDang_BaoLoi 1ms
   → promise resolved "{ username: 'cb010', …(1) }" instead of rejecting
 ✓ UT_UC1.7_01 Test_SetStatus_KhoaTaiKhoanDangHoatDong_XoaPhien 0ms
 ✓ UT_UC1.7_02 Test_SetStatus_TuKhoaChinhMinh_BaoLoi 0ms
 ✓ UT_UC1.7_03 Test_SetStatus_KhongTimThayTaiKhoan_BaoLoi 0ms
 ✓ UT_UC1.7_04 Test_SetStatus_KhoaTaiKhoanDaBiKhoa_BaoLoi 0ms
 ✓ UT_UC1.7_05 Test_SetStatus_MoKhoaTaiKhoan_KhongXoaPhien 0ms
 ✓ UT_UC1.7_06 Test_SetStatus_MoKhoaChinhMinhDangHoatDong_BaoLoi 0ms
 Test Files  1 failed (1)
      Tests  2 failed | 18 passed (20)
   Duration  399ms
```

**b) Độ bao phủ** – lệnh `npm run coverage`, đo trên `auth.service.ts`

```text
------------------------|---------|----------|---------|---------
File                    | % Stmts | % Branch | % Funcs | % Lines
------------------------|---------|----------|---------|---------
auth.service.ts         |     100 |      100 |     100 |     100
------------------------|---------|----------|---------|---------
```

Công cụ xác nhận bộ test đạt **100% câu lệnh (C1)** và **100% nhánh (C2)**, khớp với kết quả tính tay ở phần hộp trắng. C3 = 100% được bảo đảm vì các ca phủ điều kiện con ở phần hộp trắng (UT_UC1.3_03/04 cho 5a/5b, UT_UC1.5_03/04 cho 6a/6b, UT_UC1.7_02/06 cho 1b) đều đã được cài thành test.

**c) Lỗi phát hiện**

| Mã lỗi (ca phát hiện) | Mô tả và nguyên nhân | Đề xuất sửa |
| :--- | :--- | :--- |
| BUG_UC1.3_01<br>(UT_UC1.3_07) | Chấp nhận mật khẩu mới **không có ký tự đặc biệt** (`Abcd12345`) và đổi thành công. Đặc tả BR3 yêu cầu mật khẩu mới chứa ít nhất 1 ký tự đặc biệt. *Nguyên nhân:* Câu 5 chỉ kiểm tra độ dài `pw.length`. | Câu 5 thêm điều kiện "không có ký tự đặc biệt" (`!/[^A-Za-z0-9]/.test(pw)`), thông báo đổi theo BR2 |
| BUG_UC1.5_01<br>(UT_UC1.5_07) | Tạo được tài khoản với email **sai định dạng** (`long.dv-tlu.edu.vn`). Đặc tả BR2 yêu cầu email dạng `tên@tên miền`. *Nguyên nhân:* Hàm không kiểm tra định dạng email. | Sau câu 1 kiểm tra email có dạng `tên@tên.miền` (biểu thức chính quy), sai thì báo "Email không đúng định dạng" |

Đã chạy lại bộ test trên bản mã có 2 chỗ sửa trên: **20/20 test đạt**.

**Tổng hợp kiểm thử đơn vị – Nguyễn Hồng Phúc (2351170611)**

| Use Case | Đơn vị (hàm) | Số test | Đạt | Không đạt | Bao phủ câu lệnh / nhánh |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1.3 Đổi mật khẩu | `changePassword()` | 7 | 6 | 1 | 100% / 100% |
| 1.5 Thêm mới tài khoản người dùng | `createAccount()` | 7 | 6 | 1 | 100% / 100% |
| 1.7 Thay đổi trạng thái cho tài khoản người dùng | `setStatus()` | 6 | 6 | 0 | 100% / 100% |
| **Tổng** | | **20** | **18** | **2** | |
