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

**b) Mã kiểm thử**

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

Ca UT_UC1.3_07 được thiết kế theo đặc tả UC 1.3 (BR3), không có trong bộ ca hộp trắng.

**c) Ca kiểm thử và kết quả chạy**

Tiền đề chung: người dùng `cb004`, mật khẩu hiện tại `Canbo@2026`.

| Mã ca | Ca hộp trắng / nguồn | Đầu vào / giá trị stub | Kết quả mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- |
| UT_UC1.3_01 | WB_UC1.3_01 (P1) | MK mới `Abc@123456`, xác nhận khớp | "Đổi mật khẩu thành công"; `updatePassword(cb004, Abc@123456)` được gọi | Đạt |
| UT_UC1.3_02 | WB_UC1.3_02 (P2) | MK hiện tại `Canbo@2025` (sai) | Lỗi "Mật khẩu hiện tại không đúng"; không cập nhật | Đạt |
| UT_UC1.3_03 | WB_UC1.3_03 (P3, 5a Đ) | MK mới `Abc@123` (7 ký tự) | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" | Đạt |
| UT_UC1.3_04 | WB_UC1.3_04 (P3, 5b Đ) | MK mới 21 ký tự | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" | Đạt |
| UT_UC1.3_05 | WB_UC1.3_05 (P4) | Xác nhận `Abc@123457` khác MK mới | Lỗi "Mật khẩu xác nhận không khớp" | Đạt |
| UT_UC1.3_06 | WB_UC1.3_06 (P5) | MK mới = MK hiện tại `Canbo@2026` | Lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại" | Đạt |
| UT_UC1.3_07 | Đặc tả UC 1.3, BR3 | MK mới `Abcd12345` (9 ký tự, không có ký tự đặc biệt) | Lỗi "… và chứa ít nhất 1 ký tự đặc biệt" | **Không đạt** – `promise resolved "{ message: 'Đổi mật khẩu thành công' }" instead of rejecting` |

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

**b) Mã kiểm thử**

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

Ca UT_UC1.5_07 được thiết kế theo đặc tả UC 1.5 (BR2), không có trong bộ ca hộp trắng.

**c) Ca kiểm thử và kết quả chạy**

| Mã ca | Ca hộp trắng / nguồn | Đầu vào / giá trị stub | Kết quả mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- |
| UT_UC1.5_01 | WB_UC1.5_01 (P1) | `long.dv@tlu.edu.vn`, hồ sơ `CB010` (chưa có tài khoản), vai trò `EMPLOYEE` | `username = "cb010"`, "Tạo tài khoản thành công"; `linkEmployee(e-cb010, u-new)` được gọi | Đạt |
| UT_UC1.5_02 | WB_UC1.5_02 (P2) | Email `admin@test.local` đã có | Lỗi "Email đã tồn tại"; không tạo tài khoản | Đạt |
| UT_UC1.5_03 | WB_UC1.5_03 (P3, 6a Đ) | Hồ sơ không có trong CSDL | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đạt |
| UT_UC1.5_04 | WB_UC1.5_04 (P3, 6b Đ) | Hồ sơ của `tccb_user` (đã liên kết) | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đạt |
| UT_UC1.5_05 | WB_UC1.5_05 (P4) | Vai trò `TCKT` (không có) | Lỗi "Vai trò không hợp lệ" | Đạt |
| UT_UC1.5_06 | WB_UC1.5_06 (P2, dữ liệu 2) | `Admin@Test.local` (chỉ khác hoa/thường), hồ sơ `CB013` | Lỗi "Email đã tồn tại"; `findUserByEmail` nhận `admin@test.local`; `CB013` không được liên kết | Đạt |
| UT_UC1.5_07 | Đặc tả UC 1.5, BR2 | Email `long.dv-tlu.edu.vn` (thiếu `@`) | Lỗi "Email không đúng định dạng" | **Không đạt** – `promise resolved "{ username: 'cb010', …(1) }" instead of rejecting` |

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

**b) Mã kiểm thử**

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

**c) Ca kiểm thử và kết quả chạy**

Tiền đề chung: người thực hiện là `admin` (`actorId` = `u-admin`, đang `active`).

| Mã ca | Ca hộp trắng | Đầu vào / giá trị stub | Kết quả mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- |
| UT_UC1.7_01 | WB_UC1.7_01 (P1) | Khóa `cb005` đang `active` | `{ id, status: "locked" }`; `updateStatus` và `deleteSessions(u-cb005)` được gọi | Đạt |
| UT_UC1.7_02 | WB_UC1.7_02 (P2) | `admin` tự khóa chính mình | Lỗi "Không thể khóa tài khoản đang sử dụng"; `findUser` không được gọi | Đạt |
| UT_UC1.7_03 | WB_UC1.7_03 (P3) | `id` toàn số 0 (không tồn tại) | Lỗi "Không tìm thấy tài khoản" | Đạt |
| UT_UC1.7_04 | WB_UC1.7_04 (P4) | Khóa `cb005` đã `locked` | Lỗi "Tài khoản đã ở trạng thái này" | Đạt |
| UT_UC1.7_05 | WB_UC1.7_05 (P5) | Mở khóa `cb005` đang `locked` | `{ id, status: "active" }`; `deleteSessions` không được gọi | Đạt |
| UT_UC1.7_06 | WB_UC1.7_06 (P4, 1b S) | `admin` đặt `active` cho chính mình | Lỗi "Tài khoản đã ở trạng thái này" | Đạt |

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
