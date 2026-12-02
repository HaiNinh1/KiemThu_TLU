**Nguyễn Hồng Phúc – 2351170611**

**Phân hệ: Quản lý Tài khoản & Biến động Nhân sự**

**Kiểm thử đơn vị (Unit testing)**

*Đơn vị kiểm thử (mã đầy đủ theo đặc tả, không phải backend HRMS):* `createAccount()` (UC 1.5), `createEvaluation()` (UC 1.6), `appointEmployee()` (UC 1.7) trong `src/auth/auth.service.ts`. Lớp truy cập CSDL `src/auth/db.ts` được thay bằng stub. Tệp kiểm thử: `tests/auth.test.ts`.

Mã của 3 hàm được **chép nguyên văn từ mục a) của phần kiểm thử hộp trắng** (cùng đánh số câu lệnh). Ngoài lớp CSDL `db`, dịch vụ gửi thư `mailer` cũng được thay bằng stub. Các hàm xử lý thuần `isValidEmail`, `isValidDate`, `isValidAmount`, `generateTempPassword`, `isLeaderPosition` dùng bản cài đặt thật theo đặc tả; theo quy ước hộp trắng, mỗi lời gọi chỉ là một câu lệnh và thân các hàm này nằm ngoài đơn vị.

Cách dẫn ra bộ test: **mỗi đường đi `Tc` / `DF` ở phần hộp trắng ứng với đúng một test** (cho biết test phải đi nhánh nào), còn **dữ liệu đầu vào và kết quả mong đợi lấy từ bảng ca kiểm thử hộp đen** (cột *Dữ liệu kiểm thử* và *Kết quả mong đợi*). Mỗi test ghi chú `// Tc… – Dữ liệu: TC_…` để đối chiếu.

*Phần dùng chung của tệp kiểm thử:*

```ts
import { beforeEach, describe, expect, test, vi } from "vitest";
import { appointEmployee, createAccount, createEvaluation } from "../src/auth/auth.service";
import { db } from "../src/auth/db";
import { mailer } from "../src/auth/mailer";

vi.mock("../src/auth/db");
vi.mock("../src/auth/mailer");

const TODAY = "2026-10-09"; // ngày chạy mẫu 09/10/2026 của hộp đen, dạng ISO như ghi chú hộp trắng
const ACTOR = "tccb_user"; // tài khoản thao tác (Phòng TCCB)

beforeEach(() => {
  vi.resetAllMocks();
});
```

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG

*Đơn vị kiểm thử:* hàm `createAccount(data)`; mã kiểm thử nằm trong khối `describe("createAccount …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (chép từ mục a) phần hộp trắng UC 1.5, cùng 36 câu lệnh và đánh số; chỉ thêm `export` và khai báo kiểu)

```ts
export async function createAccount(data: any) {
  const email = data.email.trim().toLowerCase();                       // 1
  if (!email)                                                          // 2
    throw new Error("Vui lòng nhập Email");                            // 3
  if (!data.employeeId)                                                // 4
    throw new Error("Vui lòng chọn hồ sơ nhân sự");                    // 5
  if (!data.roleCode)                                                  // 6
    throw new Error("Vui lòng chọn vai trò");                          // 7
  if (!isValidEmail(email))                                            // 8
    throw new Error("Email không đúng định dạng");                     // 9
  if (email.length > 255)                                              // 10
    throw new Error("Email không được vượt quá 255 ký tự");            // 11
  const existing = await db.findUserByEmail(email);                    // 12
  if (existing)                                                        // 13
    throw new Error("Email đã tồn tại");                               // 14
  const employee = await db.findEmployee(data.employeeId);             // 15
  if (!employee)                                                       // 16
    throw new Error("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"); // 17
  if (employee.workStatus === "terminated")                            // 18
    throw new Error("Không thể tạo tài khoản cho nhân sự đã thôi việc"); // 19
  if (employee.userId)                                                 // 20
    throw new Error("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"); // 21
  const username = employee.staffCode.toLowerCase();                   // 22
  const dupUser = await db.findUserByUsername(username);               // 23
  if (dupUser)                                                         // 24
    throw new Error("Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác"); // 25
  const role = await db.findRole(data.roleCode);                       // 26
  if (!role)                                                           // 27
    throw new Error("Vai trò không hợp lệ");                           // 28
  const tempPassword = generateTempPassword();                         // 29
  const user = await db.insertUser(email, username, employee.id, role, tempPassword, "active"); // 30
  await db.linkEmployee(employee.id, user.id);                         // 31
  await db.insertAuditLog(user.id, "CREATE");                          // 32
  const sent = await mailer.sendTempPassword(email, tempPassword);     // 33
  if (!sent)                                                           // 34
    return { username, message: "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau." }; // 35
  return { username, message: "Tạo tài khoản thành công" };            // 36
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm tham số `data` (`email`, `employeeId`, `roleCode`) và **giá trị do stub trả về** ở câu 12 (`db.findUserByEmail`), 15 (`db.findEmployee`), 23 (`db.findUserByUsername`), 26 (`db.findRole`), 30 (`db.insertUser`) và 33 (`mailer.sendTempPassword`). Hàm `givenAccountData()` dựng "CSDL giả" theo *Dữ liệu chung* của hộp đen UC 1.5: tài khoản `cb002` dùng `binh.tt@tlu.edu.vn`; hồ sơ `CB010` chưa có tài khoản, `CB004` đã liên kết tài khoản `cb004`, `CB2025108` đã thôi việc, `CB016` chưa liên kết nhưng tên đăng nhập `cb016` đã có; không có `CB998`; có 4 vai trò `ADMIN`, `TCCB`, `TCKT`, `EMPLOYEE` (không có `KHACH`). Tham số `mailSent` quyết định dịch vụ gửi thư thành công hay lỗi.

*Đầu ra của đơn vị* là giá trị `return` ở câu 35, 36 hoặc lỗi `throw` ở 11 câu `3, 5, 7, 9, 11, 14, 17, 19, 21, 25, 28`. Ngoài ra còn kiểm tra **tác dụng phụ**: các lời gọi ghi ở câu 30–33 (`insertUser`, `linkEmployee`, `insertAuditLog`, `sendTempPassword`) có xảy ra hay không và nhận tham số gì.

| Điểm quyết định | Đầu vào làm điều kiện Đúng (tham số + stub) | Đầu ra khi Đúng | Ca Đúng | Ca Sai |
| :--- | :--- | :--- | :--- | :--- |
| 2 `!email` | `email` = `"   "` (sau `trim()` thành rỗng) | Câu 3: "Vui lòng nhập Email" | UT_02 | UT_01 |
| 4 `!data.employeeId` | `employeeId` = `""` | Câu 5: "Vui lòng chọn hồ sơ nhân sự" | UT_03 | UT_01 |
| 6 `!data.roleCode` | `roleCode` = `""` | Câu 7: "Vui lòng chọn vai trò" | UT_04 | UT_01 |
| 8 `!isValidEmail(email)` | `email` = `long.dvtlu.edu.vn` (thiếu `@`) | Câu 9: "Email không đúng định dạng" | UT_05 | UT_01 |
| 10 `email.length > 255` | `email` = `E(60)` (đúng định dạng, 256 ký tự) | Câu 11: "Email không được vượt quá 255 ký tự" | UT_06 | UT_01 |
| 13 `existing` | `email` = `Binh.TT@tlu.edu.vn` ⇒ stub `findUserByEmail("binh.tt@tlu.edu.vn")` → tài khoản `cb002` | Câu 14: "Email đã tồn tại" | UT_07 | UT_01 |
| 16 `!employee` | `employeeId` = `CB998` ⇒ stub `findEmployee` → `undefined` | Câu 17: "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | UT_08 | UT_01 |
| 18 `workStatus === "terminated"` | `employeeId` = `CB2025108` ⇒ hồ sơ `terminated` | Câu 19: "Không thể tạo tài khoản cho nhân sự đã thôi việc" | UT_09 | UT_01 |
| 20 `employee.userId` | `employeeId` = `CB004` ⇒ hồ sơ có `userId: "u-cb004"` | Câu 21 (cùng thông báo với câu 17) | UT_13 | UT_01 |
| 24 `dupUser` | `employeeId` = `CB016` ⇒ stub `findUserByUsername("cb016")` → tài khoản `cb016` | Câu 25: "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác" | UT_10 | UT_01 |
| 27 `!role` | `roleCode` = `KHACH` ⇒ stub `findRole` → `undefined` | Câu 28: "Vai trò không hợp lệ" | UT_11 | UT_01 |
| 34 `!sent` | stub `sendTempPassword` → `false` | Câu 35: cảnh báo gửi mail thất bại, tài khoản vẫn được lưu | UT_12 | UT_01 |

Ba điểm 16, 18, 20 kiểm tra hồ sơ theo đúng thứ tự `X2(1) → X2(2) → X2(3)` của Đặc tả (tồn tại → chưa thôi việc → chưa liên kết tài khoản).

Bộ 13 test đi đúng 13 đường đi của hộp trắng: **UT_UC1.5_k đi đường Tck** (k = 1…13), cũng là DF1–DF13 của kiểm thử dòng dữ liệu. Vì vậy bộ test giữ được **C1 = C2 = C3 = 100%** và **All-du-paths** đã chứng minh ở phần hộp trắng.

*Dữ liệu kiểm thử lấy từ đâu:*
- **Từ hộp đen (12/13 ca):** mỗi ca lỗi lấy đúng giá trị bị thay ở cột *Dữ liệu kiểm thử* của một ca hộp đen đi đúng đường Tc tương ứng; các trường còn lại giữ *Dữ liệu chuẩn* (`long.dv@tlu.edu.vn`, `CB010`, `Cán bộ nhân sự` = `EMPLOYEE`). Thông báo lỗi mong đợi chép nguyên văn cột *Kết quả mong đợi* của ca đó.
- **Bổ sung từ hộp trắng (1 ca):** UT_UC1.5_11 (`roleCode` = `KHACH`) thuộc vùng `X3-N2`, chỉ tạo được khi gọi API trực tiếp. Bảng ca hộp đen đã ghi vùng này được phủ ở kiểm thử đơn vị.
- Các ca hộp đen khác chỉ đi lại nhánh đã có test nên không viết thêm. Ví dụ: TC_UC1.5_06, 19, 20 (các dạng sai định dạng khác) cùng nhánh với UT_05; TC_UC1.5_08 (trùng email chính xác) cùng nhánh với UT_07; TC_UC1.5_13–15 (độ dài danh nghĩa, biên 254 và 255) cùng nhánh với UT_01. Riêng TC_UC1.5_01 (nhấn "Hủy", `RB1`) xử lý trên giao diện trước khi gọi hàm.

**c) Bảng ca kiểm thử**

Ngoài đầu ra ghi trong bảng, mọi ca lỗi còn khẳng định **không ghi CSDL và không gửi mail** (`expectNoAccountSaved()`).

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (khác dữ liệu chuẩn) | Giá trị stub quyết định nhánh | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.5_01 | Tc1 | TC_UC1.5_16 | `email` = `"  Long.DV@TLU.edu.vn "` | `findUserByEmail` → `undefined`; `findEmployee` → `CB010`; `findUserByUsername("cb010")` → `undefined`; `findRole` → `EMPLOYEE`; `insertUser` → `{ id: "u-new" }`; `sendTempPassword` → `true` | Trả về `{ username: "cb010", message: "Tạo tài khoản thành công" }`; `insertUser` nhận email `long.dv@tlu.edu.vn`, tên đăng nhập `cb010`, trạng thái `active`; gọi `linkEmployee("CB010", "u-new")`, `insertAuditLog("u-new", "CREATE")`; gửi mail tới `long.dv@tlu.edu.vn` đúng mật khẩu tạm đã lưu | Đạt |
| UT_UC1.5_02 | Tc2 | TC_UC1.5_17 | `email` = `"   "` | – (dừng trước khi tra CSDL) | Lỗi "Vui lòng nhập Email" | Đạt |
| UT_UC1.5_03 | Tc3 | TC_UC1.5_03 | `employeeId` = `""` | – | Lỗi "Vui lòng chọn hồ sơ nhân sự" | Đạt |
| UT_UC1.5_04 | Tc4 | TC_UC1.5_04 | `roleCode` = `""` | – | Lỗi "Vui lòng chọn vai trò" | Đạt |
| UT_UC1.5_05 | Tc5 | TC_UC1.5_05 | `email` = `long.dvtlu.edu.vn` | – | Lỗi "Email không đúng định dạng" | Đạt |
| UT_UC1.5_06 | Tc6 | TC_UC1.5_07 | `email` = `E(60)` (256 ký tự) | – | Lỗi "Email không được vượt quá 255 ký tự" | Đạt |
| UT_UC1.5_07 | Tc7 | TC_UC1.5_09 | `email` = `Binh.TT@tlu.edu.vn` | `findUserByEmail("binh.tt@tlu.edu.vn")` → tài khoản `cb002` | Lỗi "Email đã tồn tại"; `findUserByEmail` nhận email đã chuyển chữ thường | Đạt |
| UT_UC1.5_08 | Tc8 | TC_UC1.5_10 | `employeeId` = `CB998` | `findEmployee` → `undefined` | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đạt |
| UT_UC1.5_09 | Tc9 | TC_UC1.5_21 | `employeeId` = `CB2025108` | `findEmployee` → hồ sơ `terminated`, `userId: null` | Lỗi "Không thể tạo tài khoản cho nhân sự đã thôi việc" | Đạt |
| UT_UC1.5_10 | Tc10 | TC_UC1.5_22 | `employeeId` = `CB016` | `findUserByUsername("cb016")` → tài khoản `cb016` | Lỗi "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác" | Đạt |
| UT_UC1.5_11 | Tc11 | – (bổ sung từ hộp trắng, vùng `X3-N2`) | `roleCode` = `KHACH` | `findRole` → `undefined` | Lỗi "Vai trò không hợp lệ" | Đạt |
| UT_UC1.5_12 | Tc12 | TC_UC1.5_12 | Dữ liệu chuẩn, dịch vụ gửi thư lỗi | `sendTempPassword` → `false` | Trả về `{ username: "cb010", message: "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau." }`; vẫn gọi `linkEmployee`, `insertAuditLog` | Đạt |
| UT_UC1.5_13 | Tc13 | TC_UC1.5_11 | `employeeId` = `CB004` | `findEmployee` → hồ sơ có `userId: "u-cb004"` | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đạt |

**d) Mã kiểm thử**

```ts
describe("createAccount – UC 1.5 Thêm mới tài khoản người dùng", () => {
  // "Dữ liệu chung" của bảng ca kiểm thử hộp đen UC 1.5
  const ACCOUNTS = [
    { id: "u-cb002", username: "cb002", email: "binh.tt@tlu.edu.vn" },
    { id: "u-cb004", username: "cb004", email: "dung.pt@tlu.edu.vn" }, // đã liên kết hồ sơ CB004
    { id: "u-cb016", username: "cb016", email: "hai.tm@tlu.edu.vn" }, // tồn tại độc lập, chưa liên kết CB016
  ];
  const PROFILES = [
    { id: "CB010", staffCode: "CB010", userId: null, workStatus: "working" }, // Đỗ Văn Long
    { id: "CB004", staffCode: "CB004", userId: "u-cb004", workStatus: "working" }, // Phạm Thị Dung
    { id: "CB2025108", staffCode: "CB2025108", userId: null, workStatus: "terminated" }, // Nguyễn Văn Nghỉ
    { id: "CB016", staffCode: "CB016", userId: null, workStatus: "working" }, // Trần Minh Hải
  ]; // không có CB998
  const ROLES = ["ADMIN", "TCCB", "TCKT", "EMPLOYEE"]; // "Cán bộ nhân sự" = EMPLOYEE; không có KHACH
  const STD = { email: "long.dv@tlu.edu.vn", employeeId: "CB010", roleCode: "EMPLOYEE" }; // Dữ liệu chuẩn
  // Chuỗi biên E(m) của hộp đen: dài 196 + m ký tự, phần tên 64 ký tự, mỗi nhãn tên miền <= 63 ký tự
  const E = (m: number) =>
    "long.dv" + "x".repeat(57) + "@" + "a".repeat(59) + "." + "b".repeat(59) + "." + "c".repeat(m) + ".tlu.edu.vn";

  function givenAccountData(mailSent = true) {
    vi.mocked(db.findUserByEmail).mockImplementation(async (email) => ACCOUNTS.find((a) => a.email === email));
    vi.mocked(db.findEmployee).mockImplementation(async (id) => PROFILES.find((p) => p.id === id));
    vi.mocked(db.findUserByUsername).mockImplementation(async (u) => ACCOUNTS.find((a) => a.username === u));
    vi.mocked(db.findRole).mockImplementation(async (code) => (ROLES.includes(code) ? { code } : undefined));
    vi.mocked(db.insertUser).mockResolvedValue({ id: "u-new" });
    vi.mocked(mailer.sendTempPassword).mockResolvedValue(mailSent);
  }

  function expectNoAccountSaved() {
    expect(db.insertUser).not.toHaveBeenCalled();
    expect(db.linkEmployee).not.toHaveBeenCalled();
    expect(db.insertAuditLog).not.toHaveBeenCalled();
    expect(mailer.sendTempPassword).not.toHaveBeenCalled();
  }

  test("UT_UC1.5_01 Test_CreateAccount_DuLieuHopLeCanChuanHoa_TaoTaiKhoanVaGuiMail", async () => {
    // Tc1 – Dữ liệu: TC_UC1.5_16
    givenAccountData();
    const res = await createAccount({ ...STD, email: "  Long.DV@TLU.edu.vn " });
    expect(res).toEqual({ username: "cb010", message: "Tạo tài khoản thành công" });
    expect(db.insertUser).toHaveBeenCalledWith("long.dv@tlu.edu.vn", "cb010", "CB010", { code: "EMPLOYEE" }, expect.any(String), "active");
    expect(db.linkEmployee).toHaveBeenCalledWith("CB010", "u-new");
    expect(db.insertAuditLog).toHaveBeenCalledWith("u-new", "CREATE");
    const tempPassword = vi.mocked(db.insertUser).mock.calls[0][4];
    expect(mailer.sendTempPassword).toHaveBeenCalledWith("long.dv@tlu.edu.vn", tempPassword);
  });

  test("UT_UC1.5_02 Test_CreateAccount_EmailChiKhoangTrang_BaoLoi", async () => {
    // Tc2 – Dữ liệu: TC_UC1.5_17
    givenAccountData();
    await expect(createAccount({ ...STD, email: "   " })).rejects.toThrow("Vui lòng nhập Email");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_03 Test_CreateAccount_ChuaChonHoSo_BaoLoi", async () => {
    // Tc3 – Dữ liệu: TC_UC1.5_03
    givenAccountData();
    await expect(createAccount({ ...STD, employeeId: "" })).rejects.toThrow("Vui lòng chọn hồ sơ nhân sự");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_04 Test_CreateAccount_ChuaChonVaiTro_BaoLoi", async () => {
    // Tc4 – Dữ liệu: TC_UC1.5_04
    givenAccountData();
    await expect(createAccount({ ...STD, roleCode: "" })).rejects.toThrow("Vui lòng chọn vai trò");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_05 Test_CreateAccount_EmailThieuAcong_BaoLoi", async () => {
    // Tc5 – Dữ liệu: TC_UC1.5_05
    givenAccountData();
    await expect(createAccount({ ...STD, email: "long.dvtlu.edu.vn" })).rejects.toThrow("Email không đúng định dạng");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_06 Test_CreateAccount_EmailDai256KyTu_BaoLoi", async () => {
    // Tc6 – Dữ liệu: TC_UC1.5_07
    givenAccountData();
    expect(E(60)).toHaveLength(256);
    await expect(createAccount({ ...STD, email: E(60) })).rejects.toThrow("Email không được vượt quá 255 ký tự");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_07 Test_CreateAccount_EmailTrungKhacHoaThuong_BaoLoi", async () => {
    // Tc7 – Dữ liệu: TC_UC1.5_09
    givenAccountData();
    await expect(createAccount({ ...STD, email: "Binh.TT@tlu.edu.vn" })).rejects.toThrow("Email đã tồn tại");
    expect(db.findUserByEmail).toHaveBeenCalledWith("binh.tt@tlu.edu.vn");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_08 Test_CreateAccount_HoSoKhongTonTai_BaoLoi", async () => {
    // Tc8 – Dữ liệu: TC_UC1.5_10
    givenAccountData();
    await expect(createAccount({ ...STD, employeeId: "CB998" }))
      .rejects.toThrow("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_09 Test_CreateAccount_HoSoDaThoiViec_BaoLoi", async () => {
    // Tc9 – Dữ liệu: TC_UC1.5_21
    givenAccountData();
    await expect(createAccount({ ...STD, employeeId: "CB2025108" }))
      .rejects.toThrow("Không thể tạo tài khoản cho nhân sự đã thôi việc");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_10 Test_CreateAccount_MaCanBoTrungTenDangNhap_BaoLoi", async () => {
    // Tc10 – Dữ liệu: TC_UC1.5_22
    givenAccountData();
    await expect(createAccount({ ...STD, employeeId: "CB016" }))
      .rejects.toThrow("Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác");
    expect(db.findUserByUsername).toHaveBeenCalledWith("cb016");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_11 Test_CreateAccount_VaiTroKhongCoTrongHeThong_BaoLoi", async () => {
    // Tc11 – Dữ liệu bổ sung từ hộp trắng (vùng X3-N2 chỉ tạo được khi gọi API trực tiếp)
    givenAccountData();
    await expect(createAccount({ ...STD, roleCode: "KHACH" })).rejects.toThrow("Vai trò không hợp lệ");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_12 Test_CreateAccount_GuiMailThatBai_VanTaoTaiKhoan", async () => {
    // Tc12 – Dữ liệu: TC_UC1.5_12 (dịch vụ gửi thư lỗi)
    givenAccountData(false);
    const res = await createAccount(STD);
    expect(res).toEqual({
      username: "cb010",
      message: "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau.",
    });
    expect(db.linkEmployee).toHaveBeenCalledWith("CB010", "u-new");
    expect(db.insertAuditLog).toHaveBeenCalledWith("u-new", "CREATE");
  });

  test("UT_UC1.5_13 Test_CreateAccount_HoSoDaCoTaiKhoan_BaoLoi", async () => {
    // Tc13 – Dữ liệu: TC_UC1.5_11
    givenAccountData();
    await expect(createAccount({ ...STD, employeeId: "CB004" }))
      .rejects.toThrow("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác");
    expectNoAccountSaved();
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenAccountData()` cài 5 stub CSDL và stub gửi thư theo "CSDL giả" ở mục b; UT_12 gọi `givenAccountData(false)` để dịch vụ gửi thư trả về lỗi. `STD` là *Dữ liệu chuẩn* của hộp đen; mỗi ca chỉ ghi đè trường ở cột *Đầu vào*, ví dụ `{ ...STD, employeeId: "CB016" }`.
- **Act** (thực hiện) ← cột *Đầu vào*: gọi `createAccount(...)` một lần với bộ dữ liệu của ca.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*:
  - Giá trị trả về kiểm tra bằng `expect(res).toEqual(...)`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`, thông báo chép đúng cột *Kết quả mong đợi* của ca hộp đen.
  - `expectNoAccountSaved()` khẳng định 4 lời gọi ghi (`insertUser`, `linkEmployee`, `insertAuditLog`, `sendTempPassword`) không xảy ra.
  - Ở ca thành công, `toHaveBeenCalledWith(...)` kiểm tra tham số của các lời gọi ghi. UT_01 lấy mật khẩu tạm từ lời gọi `insertUser` (`mock.calls[0][4]`) để khẳng định email gửi đi chứa đúng mật khẩu đã lưu (`RB6`).
  - UT_06 khẳng định chuỗi `E(60)` dài đúng 256 ký tự trước khi gọi hàm. UT_07 và UT_10 kiểm tra thêm tham số stub nhận được để xác nhận câu 1 đã chuyển email về chữ thường và câu 22 đã chuyển mã cán bộ về chữ thường.

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.6: GHI NHẬN ĐÁNH GIÁ CHO NHÂN SỰ

*Đơn vị kiểm thử:* hàm `createEvaluation(employeeId, data, actorUserId)`; mã kiểm thử nằm trong khối `describe("createEvaluation …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (chép từ mục a) phần hộp trắng UC 1.6, cùng 68 câu lệnh và đánh số; chỉ thêm `export` và khai báo kiểu)

```ts
export async function createEvaluation(employeeId: string, data: any, actorUserId: string) {
  const empId = employeeId.trim();                                          // 1
  if (!empId)                                                               // 2
    throw new Error("Vui lòng nhập mã nhân sự");                            // 3
  const employee = await db.findEmployeeById(empId);                        // 4
  if (!employee)                                                            // 5
    throw new Error("Không tìm thấy nhân sự");                              // 6
  if (employee.workStatus === "terminated")                                 // 7
    throw new Error("Không thể ghi nhận đánh giá cho nhân sự đã thôi việc."); // 8
  if (data.evalType === "REWARD") {                                         // 9
    const rewardType = data.rewardType.trim();                              // 10
    if (!rewardType)                                                        // 11
      throw new Error("Loại khen thưởng không được để trống");              // 12
    if (rewardType.length > 255)                                            // 13
      throw new Error("Loại khen thưởng không được vượt quá 255 ký tự");    // 14
    const content = data.content.trim();                                    // 15
    if (!content)                                                           // 16
      throw new Error("Nội dung không được để trống");                      // 17
    const rewardName = data.rewardName.trim();                              // 18
    if (!rewardName)                                                        // 19
      throw new Error("Tên khen thưởng không được để trống");               // 20
    if (rewardName.length > 255)                                            // 21
      throw new Error("Tên đánh giá không được vượt quá 255 ký tự");        // 22
  } else {
    const disciplineName = data.disciplineName.trim();                      // 23
    if (!disciplineName)                                                    // 24
      throw new Error("Tên kỷ luật không được để trống");                   // 25
    if (disciplineName.length > 255)                                        // 26
      throw new Error("Tên đánh giá không được vượt quá 255 ký tự");        // 27
  }
  const decisionOn = data.decisionOn.trim();                                // 28
  if (!decisionOn)                                                          // 29
    throw new Error("Ngày quyết định không được để trống");                 // 30
  if (!isValidDate(decisionOn))                                             // 31
    throw new Error("Ngày quyết định không hợp lệ");                        // 32
  if (decisionOn < employee.hiredOn)                                        // 33
    throw new Error("Ngày quyết định không được trước ngày tuyển dụng của nhân sự"); // 34
  if (decisionOn > db.today())                                              // 35
    throw new Error("Ngày quyết định không được sau ngày hiện tại");        // 36
  if (data.evalType === "REWARD") {                                         // 37
    const decisionNo = data.decisionNo.trim();                              // 38
    if (!decisionNo)                                                        // 39
      throw new Error("Số quyết định không được để trống");                 // 40
    if (decisionNo.length > 50)                                             // 41
      throw new Error("Số quyết định không được vượt quá 50 ký tự");        // 42
    const rawAmount = data.rewardAmount.trim();                             // 43
    if (rawAmount !== "") {                                                 // 44
      if (!isValidAmount(rawAmount))                                        // 45
        throw new Error("Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân"); // 46
      if (data.rewardType.trim() === "Khen thưởng tinh thần" && Number(rawAmount) > 0) // 47
        throw new Error("Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"); // 48
    }
    const year = decisionOn.slice(0, 4);                                    // 49
    const dup = await db.findEvaluationByDecision(empId, decisionNo, year); // 50
    if (dup)                                                                // 51
      throw new Error(`Số quyết định "${decisionNo}" đã tồn tại trong năm ${year}. Vui lòng sử dụng số quyết định khác.`); // 52
  } else {
    const disciplineType = data.disciplineType.trim();                      // 53
    if (!disciplineType)                                                    // 54
      throw new Error("Loại kỷ luật không được để trống");                  // 55
    if (disciplineType.length > 255)                                        // 56
      throw new Error("Loại kỷ luật không được vượt quá 255 ký tự");        // 57
    const reason = data.reason.trim();                                      // 58
    if (!reason)                                                            // 59
      throw new Error("Lý do không được để trống");                         // 60
    const actionForm = data.actionForm.trim();                              // 61
    if (!actionForm)                                                        // 62
      throw new Error("Hình thức xử lý không được để trống");               // 63
    if (actionForm.length > 255)                                            // 64
      throw new Error("Hình thức xử lý không được vượt quá 255 ký tự");     // 65
  }
  const saved = await db.insertEvaluation(empId, data, data.showToEmployee, data.showToFinance); // 66
  await db.insertAuditLog(actorUserId, "CREATE", saved.id);                 // 67
  return {
    id: saved.id,
    evalType: data.evalType,
    message: data.evalType === "REWARD" ? "Ghi nhận khen thưởng thành công" : "Ghi nhận kỷ luật thành công",
  };                                                                        // 68
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm 3 tham số (`employeeId`, `data`, `actorUserId`) và giá trị stub ở câu 4 (`db.findEmployeeById`), 35 (`db.today()`, cố định `"2026-10-09"`), 50 (`db.findEvaluationByDecision`) và 66 (`db.insertEvaluation`). Hàm `givenEvaluationData()` dựng dữ liệu theo *Dữ liệu chung* của hộp đen UC 1.6:
- `CB2026001` đang công tác, tuyển dụng `2020-09-01`, đã có QĐ `099/QĐ-KT-2026` (năm 2026) và `010/QĐ-KT-2025` (năm 2025).
- `CB2026002` đã có QĐ `200/QĐ-KT-2026`; `CB2025108` đã thôi việc; không có `CB999999`.

Ngày `dd/mm/yyyy` ở hộp đen được truyền vào hàm dạng ISO `yyyy-mm-dd` như ghi chú của hộp trắng (`31/02/2026` → `"2026-02-31"`).

*Đầu ra của đơn vị* là kết quả `return` ở câu 68 hoặc lỗi `throw` ở 24 câu (`3, 6, 8, 12, 14, 17, 20, 22, 25, 27, 30, 32, 34, 36, 40, 42, 46, 48, 52, 55, 57, 60, 63, 65`). Tác dụng phụ cần kiểm tra là `db.insertEvaluation` (kèm 2 cờ hiển thị `X8`) và `db.insertAuditLog`.

| Điểm quyết định | Đầu vào làm điều kiện Đúng | Đầu ra khi Đúng | Ca Đúng | Ca Sai |
| :--- | :--- | :--- | :--- | :--- |
| 2 `!empId` | `employeeId` = `""` | Câu 3: "Vui lòng nhập mã nhân sự" | UT_03 | UT_01 |
| 5 `!employee` | `CB999999` ⇒ stub → `undefined` | Câu 6: "Không tìm thấy nhân sự" | UT_04 | UT_01 |
| 7 `terminated` | `CB2025108` | Câu 8: "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." | UT_05 | UT_01 |
| 9, 37 `evalType === "REWARD"` | `REWARD` (Sai: `DISCIPLINE`) | Kiểm tra nhóm Khen thưởng (câu 10–22, 38–52) | UT_01 | UT_02 |
| 11 `!rewardType` | Loại khen thưởng `""` | Câu 12 | UT_06 | UT_01 |
| 13 `rewardType.length > 255` | Loại khen thưởng `T×256` | Câu 14 | UT_07 | UT_01 |
| 16 `!content` | Nội dung `""` | Câu 17 | UT_08 | UT_01 |
| 19 `!rewardName` | Tên khen thưởng `""` | Câu 20 | UT_09 | UT_01 |
| 21 `rewardName.length > 255` | Tên khen thưởng `T×256` | Câu 22 | UT_10 | UT_01 |
| 24 `!disciplineName` | Tên kỷ luật `""` | Câu 25 | UT_11 | UT_02 |
| 26 `disciplineName.length > 255` | Tên kỷ luật `T×256` | Câu 27 | UT_12 | UT_02 |
| 29 `!decisionOn` | Ngày QĐ `""` | Câu 30 | UT_13 | UT_01, 02 |
| 31 `!isValidDate(decisionOn)` | `2026-02-31` | Câu 32 | UT_14 | UT_01, 02 |
| 33 `decisionOn < employee.hiredOn` | `2020-08-31` (`hiredOn` = `2020-09-01`) | Câu 34 | UT_15 (Khen thưởng), UT_30 (Kỷ luật) | UT_01, 02 |
| 35 `decisionOn > db.today()` | `2026-10-10` (stub `today` = `2026-10-09`) | Câu 36 | UT_16 | UT_01, 02 |
| 39 `!decisionNo` | Số QĐ `"   "` | Câu 40 | UT_17 | UT_01 |
| 41 `decisionNo.length > 50` | Số QĐ 51 ký tự | Câu 42 | UT_18 | UT_01 |
| 44 `rawAmount !== ""` | Tiền `1500000.50` (Sai: `""`) | Kiểm tra tiền thưởng (câu 45–48) | UT_01 | UT_27, 29 |
| 45 `!isValidAmount(rawAmount)` | Tiền `1000.123` | Câu 46 | UT_19 | UT_01 |
| 47a loại `"Khen thưởng tinh thần"` | Loại `Khen thưởng tinh thần` | Xét tiếp 47b | UT_20, 28 | UT_01 |
| 47b `Number(rawAmount) > 0` | Tiền `500000` (Sai: `0`) | Câu 48 | UT_20 | UT_28 |
| 51 `dup` | Số QĐ `099/QĐ-KT-2026`, năm `2026` ⇒ stub trả bản ghi | Câu 52: trùng Số QĐ trong năm | UT_21, 29 | UT_01, 27, 28 |
| 54 `!disciplineType` | Loại kỷ luật `""` | Câu 55 | UT_22 | UT_02 |
| 56 `disciplineType.length > 255` | Loại kỷ luật `T×256` | Câu 57 | UT_23 | UT_02 |
| 59 `!reason` | Lý do `""` | Câu 60 | UT_24 | UT_02 |
| 62 `!actionForm` | Hình thức xử lý `""` | Câu 63 | UT_25 | UT_02 |
| 64 `actionForm.length > 255` | Hình thức xử lý `H×256` | Câu 65 | UT_26 | UT_02 |

**UT_UC1.6_k đi đường Tck** (k = 1…28; Tc1–Tc27 cũng là DF1–DF27). UT_UC1.6_29 và UT_UC1.6_30 đi đường DF28, DF29, là hai du-path bổ sung của kiểm thử dòng dữ liệu. Vì vậy bộ 30 test giữ được **C1 = C2 = C3 = 100%** và **All-du-paths** như phần hộp trắng.

*Dữ liệu kiểm thử lấy từ đâu:*
- **Từ hộp đen (25/30 ca):** dùng *Bộ chuẩn Khen thưởng* (`CB2026001`, Loại `Khen thưởng vật chất`, Tên `T×128`, Ngày `15/05/2026`, Số QĐ `1020/QĐ-ĐHTL-TCCB-KT-2026`, Nội dung `Hoàn thành xuất sắc nhiệm vụ năm học`, Tiền `1500000.50`, Hiển thị Đúng/Đúng) và *Bộ chuẩn Kỷ luật* của hộp đen. Mỗi ca lỗi chỉ thay một giá trị theo ca hộp đen ghi ở cột *Dữ liệu lấy từ ca hộp đen*.
- **Bổ sung từ hộp trắng (3 ca):** UT_07, UT_12, UT_23 thử độ dài 256 ký tự của Loại khen thưởng, Tên kỷ luật và Loại kỷ luật. Đặc tả có ràng buộc `≤ 255` cho các trường này (`X3(2)`, `X7(3)`), nhưng bảng ca hộp đen chỉ có ca `max+` ở Tên khen thưởng và Hình thức xử lý.
- **Ghép 2 ca hộp đen (2 ca):** UT_29 (DF28) ghép Số QĐ trùng của TC_UC1.6_22 với tiền thưởng trống của TC_UC1.6_38. UT_30 (DF29) ghép Bộ chuẩn Kỷ luật với ngày `31/08/2020` của TC_UC1.6_10.
- Các ca hộp đen khác chỉ đi lại nhánh đã có test, ví dụ biên độ dài TC_UC1.6_24–27, 32–35 và ca trùng Số QĐ hợp lệ TC_UC1.6_36, 37 cùng nhánh với UT_01. TC_UC1.6_04, 42 (nhấn "Hủy", `RB2`) xử lý trên giao diện.

**c) Bảng ca kiểm thử**

Ngoài đầu ra ghi trong bảng, mọi ca lỗi còn khẳng định **không lưu đánh giá và không ghi lịch sử** (`expectNoEvaluationSaved()`).

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (khác bộ chuẩn) | Giá trị stub quyết định nhánh | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.6_01 | Tc1 | TC_UC1.6_23 | Bộ chuẩn Khen thưởng | `findEvaluationByDecision("CB2026001", "1020/QĐ-ĐHTL-TCCB-KT-2026", "2026")` → `undefined`; `insertEvaluation` → `{ id: "ev-new" }` | Trả về `{ id: "ev-new", evalType: "REWARD", message: "Ghi nhận khen thưởng thành công" }`; lưu kèm hiển thị `true/true`; ghi lịch sử `CREATE` | Đạt |
| UT_UC1.6_02 | Tc2 | TC_UC1.6_14 | Bộ chuẩn Kỷ luật, Hiển thị `false/false` | `insertEvaluation` → `{ id: "ev-new" }` | "Ghi nhận kỷ luật thành công"; không tra trùng Số QĐ; lưu kèm hiển thị `false/false`; ghi lịch sử `CREATE` | Đạt |
| UT_UC1.6_03 | Tc3 | TC_UC1.6_01 | Mã nhân sự `""` | – | Lỗi "Vui lòng nhập mã nhân sự" | Đạt |
| UT_UC1.6_04 | Tc4 | TC_UC1.6_02 | Mã nhân sự `CB999999` | `findEmployeeById` → `undefined` | Lỗi "Không tìm thấy nhân sự" | Đạt |
| UT_UC1.6_05 | Tc5 | TC_UC1.6_03 | Mã nhân sự `CB2025108` | `findEmployeeById` → nhân sự `terminated` | Lỗi "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." | Đạt |
| UT_UC1.6_06 | Tc6 | TC_UC1.6_15 | Loại khen thưởng `""` | – | Lỗi "Loại khen thưởng không được để trống" | Đạt |
| UT_UC1.6_07 | Tc7 | – (bổ sung từ hộp trắng) | Loại khen thưởng `T×256` | – | Lỗi "Loại khen thưởng không được vượt quá 255 ký tự" | Đạt |
| UT_UC1.6_08 | Tc8 | TC_UC1.6_16 | Nội dung `""` | – | Lỗi "Nội dung không được để trống" | Đạt |
| UT_UC1.6_09 | Tc9 | TC_UC1.6_05 | Tên khen thưởng `""` | – | Lỗi "Tên khen thưởng không được để trống" | Đạt |
| UT_UC1.6_10 | Tc10 | TC_UC1.6_07 | Tên khen thưởng `T×256` | – | Lỗi "Tên đánh giá không được vượt quá 255 ký tự" | Đạt |
| UT_UC1.6_11 | Tc11 | TC_UC1.6_43 | Kỷ luật, Tên kỷ luật `""` | – | Lỗi "Tên kỷ luật không được để trống" | Đạt |
| UT_UC1.6_12 | Tc12 | – (bổ sung từ hộp trắng) | Kỷ luật, Tên kỷ luật `T×256` | – | Lỗi "Tên đánh giá không được vượt quá 255 ký tự" | Đạt |
| UT_UC1.6_13 | Tc13 | TC_UC1.6_08 | Ngày QĐ `""` | – | Lỗi "Ngày quyết định không được để trống" | Đạt |
| UT_UC1.6_14 | Tc14 | TC_UC1.6_09 | Ngày QĐ `2026-02-31` (31/02/2026) | – | Lỗi "Ngày quyết định không hợp lệ" | Đạt |
| UT_UC1.6_15 | Tc15 | TC_UC1.6_10 | Ngày QĐ `2020-08-31` | `hiredOn` của `CB2026001` = `2020-09-01` | Lỗi "Ngày quyết định không được trước ngày tuyển dụng của nhân sự" | Đạt |
| UT_UC1.6_16 | Tc16 | TC_UC1.6_11 | Ngày QĐ `2026-10-10` | `today()` → `2026-10-09` | Lỗi "Ngày quyết định không được sau ngày hiện tại" | Đạt |
| UT_UC1.6_17 | Tc17 | TC_UC1.6_51 | Số QĐ `"   "` | – | Lỗi "Số quyết định không được để trống" | Đạt |
| UT_UC1.6_18 | Tc18 | TC_UC1.6_18 | Số QĐ `1020/QĐ-ĐHTL-TCCB-KT-2026` + `X×26` (51 ký tự) | – | Lỗi "Số quyết định không được vượt quá 50 ký tự" | Đạt |
| UT_UC1.6_19 | Tc19 | TC_UC1.6_19 | Tiền thưởng `1000.123` | – | Lỗi "Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân" | Đạt |
| UT_UC1.6_20 | Tc20 | TC_UC1.6_21 | Loại `Khen thưởng tinh thần`, Tiền `500000` | – | Lỗi "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0" | Đạt |
| UT_UC1.6_21 | Tc21 | TC_UC1.6_22 | Số QĐ `099/QĐ-KT-2026` (Ngày QĐ `15/05/2026`) | `findEvaluationByDecision("CB2026001", "099/QĐ-KT-2026", "2026")` → bản ghi cũ | Lỗi `Số quyết định "099/QĐ-KT-2026" đã tồn tại trong năm 2026. Vui lòng sử dụng số quyết định khác.` | Đạt |
| UT_UC1.6_22 | Tc22 | TC_UC1.6_45 | Kỷ luật, Loại kỷ luật `""` | – | Lỗi "Loại kỷ luật không được để trống" | Đạt |
| UT_UC1.6_23 | Tc23 | – (bổ sung từ hộp trắng) | Kỷ luật, Loại kỷ luật `T×256` | – | Lỗi "Loại kỷ luật không được vượt quá 255 ký tự" | Đạt |
| UT_UC1.6_24 | Tc24 | TC_UC1.6_12 | Kỷ luật, Lý do `""` | – | Lỗi "Lý do không được để trống" | Đạt |
| UT_UC1.6_25 | Tc25 | TC_UC1.6_13 | Kỷ luật, Hình thức xử lý `""` | – | Lỗi "Hình thức xử lý không được để trống" | Đạt |
| UT_UC1.6_26 | Tc26 | TC_UC1.6_46 | Kỷ luật, Hình thức xử lý `H×256` | – | Lỗi "Hình thức xử lý không được vượt quá 255 ký tự" | Đạt |
| UT_UC1.6_27 | Tc27 | TC_UC1.6_38 | Tiền thưởng `""` | `findEvaluationByDecision` → `undefined` | "Ghi nhận khen thưởng thành công"; lưu tiền thưởng rỗng | Đạt |
| UT_UC1.6_28 | Tc28 (C3) | TC_UC1.6_56 | Loại `Khen thưởng tinh thần`, Tiền `0` | `findEvaluationByDecision` → `undefined` | "Ghi nhận khen thưởng thành công"; lưu tiền thưởng `0` | Đạt |
| UT_UC1.6_29 | DF28 | TC_UC1.6_22 + TC_UC1.6_38 | Số QĐ `099/QĐ-KT-2026`, Tiền `""` | `findEvaluationByDecision` → bản ghi cũ | Lỗi `Số quyết định "099/QĐ-KT-2026" đã tồn tại trong năm 2026. Vui lòng sử dụng số quyết định khác.` | Đạt |
| UT_UC1.6_30 | DF29 | Bộ chuẩn Kỷ luật + TC_UC1.6_10 | Kỷ luật, Ngày QĐ `2020-08-31` | `hiredOn` = `2020-09-01` | Lỗi "Ngày quyết định không được trước ngày tuyển dụng của nhân sự" | Đạt |

**d) Mã kiểm thử**

```ts
describe("createEvaluation – UC 1.6 Ghi nhận đánh giá cho nhân sự", () => {
  // "Dữ liệu chung" của bảng ca kiểm thử hộp đen UC 1.6
  const EMPLOYEES = [
    { id: "CB2026001", workStatus: "working", hiredOn: "2020-09-01" },
    { id: "CB2026002", workStatus: "working", hiredOn: "2018-09-01" },
    { id: "CB2025108", workStatus: "terminated", hiredOn: "2015-09-01" },
  ]; // không có CB999999
  const EVALUATIONS = [
    { empId: "CB2026001", decisionNo: "099/QĐ-KT-2026", year: "2026" },
    { empId: "CB2026001", decisionNo: "010/QĐ-KT-2025", year: "2025" },
    { empId: "CB2026002", decisionNo: "200/QĐ-KT-2026", year: "2026" },
  ];
  const STD_REWARD = { // Bộ chuẩn Khen thưởng
    evalType: "REWARD",
    rewardType: "Khen thưởng vật chất",
    rewardName: "T".repeat(128),
    decisionOn: "2026-05-15",
    decisionNo: "1020/QĐ-ĐHTL-TCCB-KT-2026",
    content: "Hoàn thành xuất sắc nhiệm vụ năm học",
    rewardAmount: "1500000.50",
    showToEmployee: true,
    showToFinance: true,
  };
  const STD_DISCIPLINE = { // Bộ chuẩn Kỷ luật
    evalType: "DISCIPLINE",
    disciplineType: "Kỷ luật hành chính",
    disciplineName: "Vi phạm quy chế",
    decisionOn: "2026-05-15",
    reason: "Đi muộn nhiều lần",
    actionForm: "Khiển trách",
    showToEmployee: true,
    showToFinance: true,
  };

  function givenEvaluationData() {
    vi.mocked(db.today).mockReturnValue(TODAY);
    vi.mocked(db.findEmployeeById).mockImplementation(async (id) => EMPLOYEES.find((e) => e.id === id));
    vi.mocked(db.findEvaluationByDecision).mockImplementation(async (empId, no, year) =>
      EVALUATIONS.find((e) => e.empId === empId && e.decisionNo === no && e.year === year),
    );
    vi.mocked(db.insertEvaluation).mockResolvedValue({ id: "ev-new" });
  }

  function expectNoEvaluationSaved() {
    expect(db.insertEvaluation).not.toHaveBeenCalled();
    expect(db.insertAuditLog).not.toHaveBeenCalled();
  }

  test("UT_UC1.6_01 Test_CreateEvaluation_KhenThuongHopLe_LuuVaGhiLichSu", async () => {
    // Tc1 – Dữ liệu: TC_UC1.6_23
    givenEvaluationData();
    const res = await createEvaluation("CB2026001", STD_REWARD, ACTOR);
    expect(res).toEqual({ id: "ev-new", evalType: "REWARD", message: "Ghi nhận khen thưởng thành công" });
    expect(db.findEvaluationByDecision).toHaveBeenCalledWith("CB2026001", "1020/QĐ-ĐHTL-TCCB-KT-2026", "2026");
    expect(db.insertEvaluation).toHaveBeenCalledWith("CB2026001", STD_REWARD, true, true);
    expect(db.insertAuditLog).toHaveBeenCalledWith(ACTOR, "CREATE", "ev-new");
  });

  test("UT_UC1.6_02 Test_CreateEvaluation_KyLuatHopLeTatHienThi_LuuVaGhiLichSu", async () => {
    // Tc2 – Dữ liệu: TC_UC1.6_14
    givenEvaluationData();
    const data = { ...STD_DISCIPLINE, showToEmployee: false, showToFinance: false };
    const res = await createEvaluation("CB2026001", data, ACTOR);
    expect(res).toEqual({ id: "ev-new", evalType: "DISCIPLINE", message: "Ghi nhận kỷ luật thành công" });
    expect(db.findEvaluationByDecision).not.toHaveBeenCalled();
    expect(db.insertEvaluation).toHaveBeenCalledWith("CB2026001", data, false, false);
    expect(db.insertAuditLog).toHaveBeenCalledWith(ACTOR, "CREATE", "ev-new");
  });

  test("UT_UC1.6_03 Test_CreateEvaluation_MaNhanSuTrong_BaoLoi", async () => {
    // Tc3 – Dữ liệu: TC_UC1.6_01
    givenEvaluationData();
    await expect(createEvaluation("", STD_REWARD, ACTOR)).rejects.toThrow("Vui lòng nhập mã nhân sự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_04 Test_CreateEvaluation_NhanSuKhongTonTai_BaoLoi", async () => {
    // Tc4 – Dữ liệu: TC_UC1.6_02
    givenEvaluationData();
    await expect(createEvaluation("CB999999", STD_REWARD, ACTOR)).rejects.toThrow("Không tìm thấy nhân sự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_05 Test_CreateEvaluation_NhanSuDaThoiViec_BaoLoi", async () => {
    // Tc5 – Dữ liệu: TC_UC1.6_03
    givenEvaluationData();
    await expect(createEvaluation("CB2025108", STD_REWARD, ACTOR))
      .rejects.toThrow("Không thể ghi nhận đánh giá cho nhân sự đã thôi việc.");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_06 Test_CreateEvaluation_LoaiKhenThuongTrong_BaoLoi", async () => {
    // Tc6 – Dữ liệu: TC_UC1.6_15
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, rewardType: "" }, ACTOR))
      .rejects.toThrow("Loại khen thưởng không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_07 Test_CreateEvaluation_LoaiKhenThuong256KyTu_BaoLoi", async () => {
    // Tc7 – Dữ liệu bổ sung từ hộp trắng (đặc tả X7(3), hộp đen chưa có ca)
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, rewardType: "T".repeat(256) }, ACTOR))
      .rejects.toThrow("Loại khen thưởng không được vượt quá 255 ký tự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_08 Test_CreateEvaluation_NoiDungTrong_BaoLoi", async () => {
    // Tc8 – Dữ liệu: TC_UC1.6_16
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, content: "" }, ACTOR))
      .rejects.toThrow("Nội dung không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_09 Test_CreateEvaluation_TenKhenThuongTrong_BaoLoi", async () => {
    // Tc9 – Dữ liệu: TC_UC1.6_05
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, rewardName: "" }, ACTOR))
      .rejects.toThrow("Tên khen thưởng không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_10 Test_CreateEvaluation_TenKhenThuong256KyTu_BaoLoi", async () => {
    // Tc10 – Dữ liệu: TC_UC1.6_07
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, rewardName: "T".repeat(256) }, ACTOR))
      .rejects.toThrow("Tên đánh giá không được vượt quá 255 ký tự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_11 Test_CreateEvaluation_TenKyLuatTrong_BaoLoi", async () => {
    // Tc11 – Dữ liệu: TC_UC1.6_43
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_DISCIPLINE, disciplineName: "" }, ACTOR))
      .rejects.toThrow("Tên kỷ luật không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_12 Test_CreateEvaluation_TenKyLuat256KyTu_BaoLoi", async () => {
    // Tc12 – Dữ liệu bổ sung từ hộp trắng (đặc tả X3(2), hộp đen chỉ có ca max+ ở nhánh Khen thưởng)
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_DISCIPLINE, disciplineName: "T".repeat(256) }, ACTOR))
      .rejects.toThrow("Tên đánh giá không được vượt quá 255 ký tự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_13 Test_CreateEvaluation_NgayQuyetDinhTrong_BaoLoi", async () => {
    // Tc13 – Dữ liệu: TC_UC1.6_08
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, decisionOn: "" }, ACTOR))
      .rejects.toThrow("Ngày quyết định không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_14 Test_CreateEvaluation_NgayQuyetDinhKhongCoThat_BaoLoi", async () => {
    // Tc14 – Dữ liệu: TC_UC1.6_09 (31/02/2026)
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, decisionOn: "2026-02-31" }, ACTOR))
      .rejects.toThrow("Ngày quyết định không hợp lệ");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_15 Test_CreateEvaluation_NgayQDTruocNgayTuyenDung_BaoLoi", async () => {
    // Tc15 – Dữ liệu: TC_UC1.6_10 (31/08/2020, tuyển dụng 01/09/2020)
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, decisionOn: "2020-08-31" }, ACTOR))
      .rejects.toThrow("Ngày quyết định không được trước ngày tuyển dụng của nhân sự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_16 Test_CreateEvaluation_NgayQDSauHomNay_BaoLoi", async () => {
    // Tc16 – Dữ liệu: TC_UC1.6_11 (10/10/2026, hôm nay 09/10/2026)
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, decisionOn: "2026-10-10" }, ACTOR))
      .rejects.toThrow("Ngày quyết định không được sau ngày hiện tại");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_17 Test_CreateEvaluation_SoQDChiKhoangTrang_BaoLoi", async () => {
    // Tc17 – Dữ liệu: TC_UC1.6_51
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, decisionNo: "   " }, ACTOR))
      .rejects.toThrow("Số quyết định không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_18 Test_CreateEvaluation_SoQD51KyTu_BaoLoi", async () => {
    // Tc18 – Dữ liệu: TC_UC1.6_18
    givenEvaluationData();
    const decisionNo = "1020/QĐ-ĐHTL-TCCB-KT-2026" + "X".repeat(26);
    expect(decisionNo).toHaveLength(51);
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, decisionNo }, ACTOR))
      .rejects.toThrow("Số quyết định không được vượt quá 50 ký tự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_19 Test_CreateEvaluation_TienThuong3ChuSoThapPhan_BaoLoi", async () => {
    // Tc19 – Dữ liệu: TC_UC1.6_19
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, rewardAmount: "1000.123" }, ACTOR))
      .rejects.toThrow("Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_20 Test_CreateEvaluation_TinhThanCoTienLonHon0_BaoLoi", async () => {
    // Tc20 – Dữ liệu: TC_UC1.6_21
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, rewardType: "Khen thưởng tinh thần", rewardAmount: "500000" }, ACTOR))
      .rejects.toThrow("Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_21 Test_CreateEvaluation_TrungSoQDCungNam_BaoLoi", async () => {
    // Tc21 – Dữ liệu: TC_UC1.6_22
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, decisionNo: "099/QĐ-KT-2026" }, ACTOR))
      .rejects.toThrow('Số quyết định "099/QĐ-KT-2026" đã tồn tại trong năm 2026. Vui lòng sử dụng số quyết định khác.');
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_22 Test_CreateEvaluation_LoaiKyLuatTrong_BaoLoi", async () => {
    // Tc22 – Dữ liệu: TC_UC1.6_45
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_DISCIPLINE, disciplineType: "" }, ACTOR))
      .rejects.toThrow("Loại kỷ luật không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_23 Test_CreateEvaluation_LoaiKyLuat256KyTu_BaoLoi", async () => {
    // Tc23 – Dữ liệu bổ sung từ hộp trắng (đặc tả X7(3), hộp đen chưa có ca)
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_DISCIPLINE, disciplineType: "T".repeat(256) }, ACTOR))
      .rejects.toThrow("Loại kỷ luật không được vượt quá 255 ký tự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_24 Test_CreateEvaluation_LyDoTrong_BaoLoi", async () => {
    // Tc24 – Dữ liệu: TC_UC1.6_12
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_DISCIPLINE, reason: "" }, ACTOR))
      .rejects.toThrow("Lý do không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_25 Test_CreateEvaluation_HinhThucXuLyTrong_BaoLoi", async () => {
    // Tc25 – Dữ liệu: TC_UC1.6_13
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_DISCIPLINE, actionForm: "" }, ACTOR))
      .rejects.toThrow("Hình thức xử lý không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_26 Test_CreateEvaluation_HinhThucXuLy256KyTu_BaoLoi", async () => {
    // Tc26 – Dữ liệu: TC_UC1.6_46
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_DISCIPLINE, actionForm: "H".repeat(256) }, ACTOR))
      .rejects.toThrow("Hình thức xử lý không được vượt quá 255 ký tự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_27 Test_CreateEvaluation_KhongNhapTienThuong_LuuThanhCong", async () => {
    // Tc27 – Dữ liệu: TC_UC1.6_38
    givenEvaluationData();
    const data = { ...STD_REWARD, rewardAmount: "" };
    const res = await createEvaluation("CB2026001", data, ACTOR);
    expect(res.message).toBe("Ghi nhận khen thưởng thành công");
    expect(db.insertEvaluation).toHaveBeenCalledWith("CB2026001", data, true, true);
  });

  test("UT_UC1.6_28 Test_CreateEvaluation_TinhThanTienBang0_LuuThanhCong", async () => {
    // Tc28 – Dữ liệu: TC_UC1.6_56
    givenEvaluationData();
    const data = { ...STD_REWARD, rewardType: "Khen thưởng tinh thần", rewardAmount: "0" };
    const res = await createEvaluation("CB2026001", data, ACTOR);
    expect(res.message).toBe("Ghi nhận khen thưởng thành công");
    expect(db.insertEvaluation).toHaveBeenCalledWith("CB2026001", data, true, true);
  });

  test("UT_UC1.6_29 Test_CreateEvaluation_TrungSoQDKhongNhapTien_BaoLoi", async () => {
    // DF28 – Dữ liệu: Số QĐ của TC_UC1.6_22 + tiền thưởng trống của TC_UC1.6_38
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, decisionNo: "099/QĐ-KT-2026", rewardAmount: "" }, ACTOR))
      .rejects.toThrow('Số quyết định "099/QĐ-KT-2026" đã tồn tại trong năm 2026. Vui lòng sử dụng số quyết định khác.');
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_30 Test_CreateEvaluation_KyLuatNgayTruocTuyenDung_BaoLoi", async () => {
    // DF29 – Dữ liệu: bộ chuẩn Kỷ luật + Ngày QĐ của TC_UC1.6_10
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_DISCIPLINE, decisionOn: "2020-08-31" }, ACTOR))
      .rejects.toThrow("Ngày quyết định không được trước ngày tuyển dụng của nhân sự");
    expectNoEvaluationSaved();
  });
});
```

**e) Giải thích mã kiểm thử**

- **Arrange** ← cột *Giá trị stub*: `givenEvaluationData()` cố định `db.today()` = `"2026-10-09"`, cài `findEmployeeById` và `findEvaluationByDecision` theo *Dữ liệu chung*, và cho `insertEvaluation` trả `{ id: "ev-new" }`. `STD_REWARD`, `STD_DISCIPLINE` là hai bộ chuẩn của hộp đen; mỗi ca chỉ ghi đè trường ở cột *Đầu vào*.
- **Act** ← cột *Đầu vào*: gọi `createEvaluation(employeeId, data, ACTOR)`.
- **Assert** ← cột *Đầu ra mong đợi*:
  - Ca thành công kiểm tra kết quả trả về. Ca thành công cũng kiểm tra tham số của `insertEvaluation`, gồm 2 cờ hiển thị `X8` (`true/true` ở UT_01, `false/false` ở UT_02), và của `insertAuditLog(ACTOR, "CREATE", "ev-new")`.
  - UT_02 còn khẳng định nhánh Kỷ luật **không** tra trùng Số QĐ (`findEvaluationByDecision` không được gọi).
  - Ca lỗi kiểm tra `rejects.toThrow(...)` đúng thông báo của đặc tả và `expectNoEvaluationSaved()`. UT_18 khẳng định Số QĐ dài đúng 51 ký tự trước khi gọi hàm.

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.7: BỔ NHIỆM VÀ ĐIỀU CHUYỂN NHÂN SỰ CHO ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Đơn vị kiểm thử:* hàm `appointEmployee(orgUnitId, data, userId)`; mã kiểm thử nằm trong khối `describe("appointEmployee …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (chép từ mục a) phần hộp trắng UC 1.7, cùng 43 câu lệnh và đánh số; chỉ thêm `export` và khai báo kiểu)

```ts
export async function appointEmployee(orgUnitId: string, data: any, userId: string) {
  const unit = await db.findOrgUnit(orgUnitId);                                // 1
  if (!unit || unit.status !== "active")                                       // 2
    throw new Error("Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm"); // 3
  if (data.mode === "TRANSFER") {                                              // 4
    if (!data.sourceOrgUnitId)                                                 // 5
      throw new Error("Vui lòng chọn đơn vị nguồn để điều chuyển");            // 6
    const srcUnit = await db.findOrgUnit(data.sourceOrgUnitId);                // 7
    if (!srcUnit || srcUnit.status !== "active")                               // 8
      throw new Error("Vui lòng chọn đơn vị nguồn để điều chuyển");            // 9
    if (data.sourceOrgUnitId === orgUnitId)                                    // 10
      throw new Error("Đơn vị nguồn không được trùng đơn vị đích");            // 11
  }
  if (!data.employeeId || !data.startedOn)                                     // 12
    throw new Error("Vui lòng nhập đầy đủ thông tin");                         // 13
  if (!isValidDate(data.startedOn))                                            // 14
    throw new Error("Ngày bắt đầu không hợp lệ");                              // 15
  if (data.startedOn < db.today())                                             // 16
    throw new Error("Ngày bắt đầu không được ở trong quá khứ");                // 17
  const employee = await db.findEmployeeById(data.employeeId);                 // 18
  if (!employee || employee.workStatus === "terminated")                       // 19
    throw new Error("Nhân sự đã thôi việc, không thể bổ nhiệm");               // 20
  if (employee.contractStatus !== "valid" && employee.contractStatus !== "renewal_wait") // 21
    throw new Error("Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"); // 22
  const active = await db.findActiveAssignments(data.employeeId);              // 23
  if (active.some((a: any) => a.orgUnitId === orgUnitId))                           // 24
    throw new Error("Nhân sự đã được bổ nhiệm tại đơn vị này");                // 25
  if (data.mode === "TRANSFER") {                                              // 26
    if (!active.some((a: any) => a.orgUnitId === data.sourceOrgUnitId))             // 27
      throw new Error("Nhân sự không đang công tác tại đơn vị nguồn đã chọn"); // 28
  } else if (employee.workStatus !== "pending" || active.length > 0) {         // 29
    throw new Error("Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"); // 30
  }
  if (data.startedOn < unit.establishedOn)                                     // 31
    throw new Error("Ngày bắt đầu không được trước ngày thành lập đơn vị");    // 32
  if (data.startedOn > employee.contractExpiredOn)                             // 33
    throw new Error("Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự"); // 34
  if (isLeaderPosition(data.positionTitle)) {                                  // 35
    const hasLeader = await db.hasActiveLeader(orgUnitId, data.positionTitle); // 36
    if (hasLeader)                                                             // 37
      throw new Error("Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới"); // 38
  }
  if (data.mode === "TRANSFER")                                                // 39
    await db.endAssignment(data.employeeId, data.sourceOrgUnitId, data.startedOn); // 40
  const created = await db.insertAssignment(orgUnitId, data, userId);          // 41
  await db.updateEmployeeUnit(data.employeeId, orgUnitId, data.positionTitle, "working"); // 42
  return { id: created.id, message: "Bổ nhiệm thành công" };                   // 43
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm `orgUnitId`, `data` (`mode`, `sourceOrgUnitId`, `employeeId`, `positionTitle`, `startedOn`), `userId` và giá trị stub ở các câu:
- câu 1, 7 (`db.findOrgUnit`), 16 (`db.today()`, cố định `"2026-10-09"`), 18 (`db.findEmployeeById`);
- câu 23 (`db.findActiveAssignments`), 36 (`db.hasActiveLeader`), 41 (`db.insertAssignment`).

Hàm `givenAssignmentData()` dựng dữ liệu theo *Dữ liệu chung* của hộp đen UC 1.7:
- **Đơn vị:**
  - `KHOA_CNTT` (thành lập `2000-09-01`, chưa có Trưởng khoa), `KHOA_CO_KHI` (`2005-09-01`, đã có Trưởng khoa);
  - `PHONG_TB` – Phòng Thiết bị (`2010-01-01`), `DON_VI_MOI` (`2026-10-15`), `TT_TIN_HOC` – Trung tâm Tin học (giải thể); không có `u-404`.
- **Nhân sự:**
  - `CB2026010` (chờ xét, HĐ còn hiệu lực đến `2027-12-31`), `CB2026012` (chờ xét, HĐ chờ gia hạn đến `2026-10-31`);
  - `CB2026011` (đang công tác tại `PHONG_TB`), `CB2026013` (chờ xét nhưng còn bổ nhiệm mở ở `PHONG_TB`), `CB2026001` (đang công tác tại `KHOA_CNTT`);
  - `CB2026015` (chưa có hợp đồng), `CB2025108` (đã thôi việc); không có `CB999999`.

*Đầu ra của đơn vị* là `{ id, message: "Bổ nhiệm thành công" }` ở câu 43 hoặc lỗi `throw` ở 15 câu (`3, 6, 9, 11, 13, 15, 17, 20, 22, 25, 28, 30, 32, 34, 38`). Tác dụng phụ cần kiểm tra:
- `db.endAssignment` (câu 40, chỉ khi điều chuyển);
- `db.insertAssignment` (câu 41);
- `db.updateEmployeeUnit` (câu 42, cập nhật đơn vị, chức vụ và trạng thái `"working"`).

| Điểm quyết định | Đầu vào làm điều kiện Đúng | Đầu ra khi Đúng | Ca Đúng | Ca Sai |
| :--- | :--- | :--- | :--- | :--- |
| 2a `!unit` | Đơn vị đích `u-404` ⇒ stub → `undefined` | Câu 3: "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" | UT_19 | UT_01 |
| 2b `unit.status !== "active"` | Đơn vị đích `TT_TIN_HOC` (`dissolved`) | Câu 3 (như trên) | UT_03 | UT_01 |
| 4, 26, 39 `mode === "TRANSFER"` | Điều chuyển (Sai: Chờ xét) | Kiểm tra đơn vị nguồn (5–11), nguồn hiện tại (27), đóng bổ nhiệm cũ (40) | UT_02 | UT_01 |
| 5 `!data.sourceOrgUnitId` | Đơn vị nguồn `""` | Câu 6: "Vui lòng chọn đơn vị nguồn để điều chuyển" | UT_04 | UT_02 |
| 8a `!srcUnit` | Đơn vị nguồn `u-404` | Câu 9 (như câu 6) | UT_20 | UT_02 |
| 8b `srcUnit.status !== "active"` | Đơn vị nguồn `TT_TIN_HOC` | Câu 9 | UT_05 | UT_02 |
| 10 `sourceOrgUnitId === orgUnitId` | Nguồn = đích = `KHOA_CNTT` | Câu 11: "Đơn vị nguồn không được trùng đơn vị đích" | UT_06 | UT_02 |
| 12a `!data.employeeId` | Nhân sự `""` | Câu 13: "Vui lòng nhập đầy đủ thông tin" | UT_07 (Chờ xét), UT_25 (Điều chuyển) | UT_01, 02 |
| 12b `!data.startedOn` | Ngày bắt đầu `""` | Câu 13 | UT_21 | UT_01 |
| 14 `!isValidDate(startedOn)` | `2026-11-31` | Câu 15: "Ngày bắt đầu không hợp lệ" | UT_08, 26 | UT_01, 02 |
| 16 `startedOn < db.today()` | `2026-10-08` (stub `today` = `2026-10-09`) | Câu 17: "Ngày bắt đầu không được ở trong quá khứ" | UT_09, 27 | UT_01, 02 |
| 19a `!employee` | `CB999999` ⇒ stub → `undefined` | Câu 20: "Nhân sự đã thôi việc, không thể bổ nhiệm" | UT_22 | UT_01 |
| 19b `workStatus === "terminated"` | `CB2025108` | Câu 20 | UT_10 | UT_01 |
| 21a `contractStatus !== "valid"` | `CB2026015` (`no_contract`), `CB2026012` (`renewal_wait`) | Xét tiếp 21b | UT_11, 18, 23 | UT_01 |
| 21b `contractStatus !== "renewal_wait"` | `CB2026015` | Câu 22: "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm" | UT_11 | UT_18, 23 |
| 24 đã có bổ nhiệm mở ở đơn vị đích | `CB2026001` (đang ở `KHOA_CNTT`) | Câu 25: "Nhân sự đã được bổ nhiệm tại đơn vị này" | UT_12, 28 | UT_01, 02 |
| 27 không có bổ nhiệm mở ở nguồn | Nguồn `KHOA_CO_KHI`, `CB2026011` đang ở `PHONG_TB` | Câu 28: "Nhân sự không đang công tác tại đơn vị nguồn đã chọn" | UT_13 | UT_02 |
| 29a `workStatus !== "pending"` | Chờ xét với `CB2026011` (`working`) | Câu 30: "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" | UT_14 | UT_01 |
| 29b `active.length > 0` | `CB2026013` (chờ xét, còn bổ nhiệm mở) | Câu 30 | UT_24 | UT_01 |
| 31 `startedOn < unit.establishedOn` | Đích `DON_VI_MOI` (`2026-10-15`), ngày `2026-10-14` | Câu 32: "Ngày bắt đầu không được trước ngày thành lập đơn vị" | UT_15, 29 | UT_01, 02 |
| 33 `startedOn > contractExpiredOn` | `2028-01-01` (HĐ hết hạn `2027-12-31`) | Câu 34: "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự" | UT_16, 30 | UT_01, 02 |
| 35 `isLeaderPosition(positionTitle)` | Chức vụ `Trưởng khoa` | Tra trưởng đương nhiệm (câu 36, 37) | UT_17, 18, 31 | UT_01, 02 |
| 37 `hasLeader` | Đích `KHOA_CO_KHI` ⇒ stub → `true` | Câu 38: "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới" | UT_17 | UT_18, 31 |

**UT_UC1.7_k đi đường Tck** (k = 1…24; Tc1–Tc18 cũng là DF1–DF18). UT_UC1.7_25–31 đi đường DF19–DF25, là các du-path qua nhánh Điều chuyển. Vì vậy bộ 31 test giữ được **C1 = C2 = C3 = 100%** và **All-du-paths** như phần hộp trắng. UT_18 dùng dữ liệu TC_UC1.7_22 (nhân sự HĐ chờ gia hạn làm Trưởng khoa). Ở mức nhánh, ca này đi cùng đường với Tc18 (21 Sai, 35 Đúng, 37 Sai).

*Dữ liệu kiểm thử lấy từ đâu:*
- **Từ hộp đen (24/31 ca):** dùng *Bộ chuẩn* (`Khoa CNTT`, `Nhân sự chờ xét`, `CB2026010`, `Không chức vụ`, `20/05/2027`) và *Bộ chuẩn Điều chuyển* (`Phòng Thiết bị` → `Khoa CNTT`, `CB2026011`, `Giảng viên`, `15/10/2026`) của hộp đen. Mỗi ca lỗi thay giá trị theo đúng ca hộp đen ghi ở cột *Dữ liệu lấy từ ca hộp đen*.
- **Bổ sung từ hộp trắng (4 ca):**
  - UT_19, UT_20, UT_22 dùng mã đơn vị đích, mã đơn vị nguồn và mã nhân sự không có trong CSDL. Giao diện chỉ cho chọn từ danh sách, nên trường hợp này chỉ xảy ra khi gọi API trực tiếp.
  - UT_23 lấy nhân sự `CB2026012` của TC_UC1.7_22 nhưng giữ chức vụ `Không chức vụ` và ngày `20/10/2026` theo Tc23 của hộp trắng.
- **Ghép 2 ca hộp đen (6 ca):** UT_25–30 (DF19–DF24) lấy Bộ chuẩn Điều chuyển (TC_UC1.7_23) rồi thay một giá trị lỗi của ca Chờ xét tương ứng (TC_UC1.7_06, 08, 09, 12, 27, 15). UT_31 (DF25) thay chức vụ `Trưởng khoa` của TC_UC1.7_22.
- Các ca hộp đen khác chỉ đi lại nhánh đã có test:
  - TC_UC1.7_02 (đơn vị sáp nhập) cùng nhánh với UT_03; TC_UC1.7_14 cùng nhánh với UT_15.
  - Biên ngày TC_UC1.7_18–21, 28 cùng nhánh với UT_01; TC_UC1.7_29, 30 cùng nhánh với UT_13, UT_10.
  - TC_UC1.7_03 (nhấn "Hủy", `RB2`) xử lý trên giao diện.

**c) Bảng ca kiểm thử**

Ngoài đầu ra ghi trong bảng, mọi ca lỗi còn khẳng định **không ghi phân công** (`endAssignment`, `insertAssignment`, `updateEmployeeUnit` không được gọi – `expectNoAssignmentSaved()`).

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (đơn vị đích; khác bộ chuẩn) | Giá trị stub quyết định nhánh | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.7_01 | Tc1 | TC_UC1.7_17 | `KHOA_CNTT`; Bộ chuẩn | `findActiveAssignments("CB2026010")` → `[]`; `insertAssignment` → `{ id: "as-new" }` | Trả về `{ id: "as-new", message: "Bổ nhiệm thành công" }`; không gọi `endAssignment`; gọi `updateEmployeeUnit("CB2026010", "KHOA_CNTT", "Không chức vụ", "working")` | Đạt |
| UT_UC1.7_02 | Tc2 | TC_UC1.7_23 | `KHOA_CNTT`; Bộ chuẩn Điều chuyển | `findActiveAssignments("CB2026011")` → `[PHONG_TB]` | "Bổ nhiệm thành công"; gọi `endAssignment("CB2026011", "PHONG_TB", "2026-10-15")` và `updateEmployeeUnit(…, "Giảng viên", "working")` | Đạt |
| UT_UC1.7_03 | Tc3 | TC_UC1.7_01 | `TT_TIN_HOC` | `findOrgUnit` → đơn vị `dissolved` | Lỗi "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" | Đạt |
| UT_UC1.7_04 | Tc4 | TC_UC1.7_04 | `KHOA_CNTT`; Điều chuyển, nguồn `""`, nhân sự `""` | – | Lỗi "Vui lòng chọn đơn vị nguồn để điều chuyển" | Đạt |
| UT_UC1.7_05 | Tc5 | TC_UC1.7_25 | `KHOA_CNTT`; Bộ chuẩn Điều chuyển, nguồn `TT_TIN_HOC` | `findOrgUnit("TT_TIN_HOC")` → đơn vị `dissolved` | Lỗi "Vui lòng chọn đơn vị nguồn để điều chuyển" | Đạt |
| UT_UC1.7_06 | Tc6 | TC_UC1.7_05 | `KHOA_CNTT`; Điều chuyển, nguồn `KHOA_CNTT`, nhân sự `CB2026001` | – | Lỗi "Đơn vị nguồn không được trùng đơn vị đích" | Đạt |
| UT_UC1.7_07 | Tc7 | TC_UC1.7_06 | `KHOA_CNTT`; nhân sự `""` | – | Lỗi "Vui lòng nhập đầy đủ thông tin" | Đạt |
| UT_UC1.7_08 | Tc8 | TC_UC1.7_08 | `KHOA_CNTT`; ngày `2026-11-31` (31/11/2026) | – | Lỗi "Ngày bắt đầu không hợp lệ" | Đạt |
| UT_UC1.7_09 | Tc9 | TC_UC1.7_09 | `KHOA_CNTT`; ngày `2026-10-08` | `today()` → `2026-10-09` | Lỗi "Ngày bắt đầu không được ở trong quá khứ" | Đạt |
| UT_UC1.7_10 | Tc10 | TC_UC1.7_10 | `KHOA_CNTT`; nhân sự `CB2025108` | `findEmployeeById` → nhân sự `terminated` | Lỗi "Nhân sự đã thôi việc, không thể bổ nhiệm" | Đạt |
| UT_UC1.7_11 | Tc11 | TC_UC1.7_11 | `KHOA_CNTT`; nhân sự `CB2026015` | `findEmployeeById` → HĐ `no_contract` | Lỗi "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm" | Đạt |
| UT_UC1.7_12 | Tc12 | TC_UC1.7_12 | `KHOA_CNTT`; nhân sự `CB2026001` | `findActiveAssignments` → `[KHOA_CNTT]` | Lỗi "Nhân sự đã được bổ nhiệm tại đơn vị này" | Đạt |
| UT_UC1.7_13 | Tc13 | TC_UC1.7_24 | `KHOA_CNTT`; Bộ chuẩn Điều chuyển, nguồn `KHOA_CO_KHI` | `findActiveAssignments("CB2026011")` → `[PHONG_TB]` | Lỗi "Nhân sự không đang công tác tại đơn vị nguồn đã chọn" | Đạt |
| UT_UC1.7_14 | Tc14 | TC_UC1.7_13 | `KHOA_CNTT`; Chờ xét, nhân sự `CB2026011` | `findEmployeeById` → `working` | Lỗi "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" | Đạt |
| UT_UC1.7_15 | Tc15 | TC_UC1.7_27 | `DON_VI_MOI`; ngày `2026-10-14` | `establishedOn` = `2026-10-15` | Lỗi "Ngày bắt đầu không được trước ngày thành lập đơn vị" | Đạt |
| UT_UC1.7_16 | Tc16 | TC_UC1.7_15 | `KHOA_CNTT`; ngày `2028-01-01` | `contractExpiredOn` = `2027-12-31` | Lỗi "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự" | Đạt |
| UT_UC1.7_17 | Tc17 | TC_UC1.7_16 | `KHOA_CO_KHI`; chức vụ `Trưởng khoa` | `hasActiveLeader("KHOA_CO_KHI", "Trưởng khoa")` → `true` | Lỗi "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới" | Đạt |
| UT_UC1.7_18 | Tc18 | TC_UC1.7_22 | `KHOA_CNTT`; nhân sự `CB2026012`, `Trưởng khoa`, ngày `2026-10-15` | HĐ `renewal_wait`; `hasActiveLeader("KHOA_CNTT", "Trưởng khoa")` → `false` | "Bổ nhiệm thành công"; `updateEmployeeUnit("CB2026012", "KHOA_CNTT", "Trưởng khoa", "working")` | Đạt |
| UT_UC1.7_19 | Tc19 (C3) | – (bổ sung từ hộp trắng) | `u-404` | `findOrgUnit` → `undefined` | Lỗi "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" | Đạt |
| UT_UC1.7_20 | Tc20 (C3) | – (bổ sung từ hộp trắng) | `KHOA_CNTT`; Bộ chuẩn Điều chuyển, nguồn `u-404` | `findOrgUnit("u-404")` → `undefined` | Lỗi "Vui lòng chọn đơn vị nguồn để điều chuyển" | Đạt |
| UT_UC1.7_21 | Tc21 (C3) | TC_UC1.7_07 | `KHOA_CNTT`; ngày `""` | – | Lỗi "Vui lòng nhập đầy đủ thông tin" | Đạt |
| UT_UC1.7_22 | Tc22 (C3) | – (bổ sung từ hộp trắng) | `KHOA_CNTT`; nhân sự `CB999999` | `findEmployeeById` → `undefined` | Lỗi "Nhân sự đã thôi việc, không thể bổ nhiệm" | Đạt |
| UT_UC1.7_23 | Tc23 (C3) | Nhân sự của TC_UC1.7_22 (chức vụ, ngày theo hộp trắng) | `KHOA_CNTT`; nhân sự `CB2026012`, ngày `2026-10-20` | HĐ `renewal_wait` | "Bổ nhiệm thành công"; không tra trưởng, không gọi `endAssignment` | Đạt |
| UT_UC1.7_24 | Tc24 (C3) | TC_UC1.7_26 | `KHOA_CNTT`; nhân sự `CB2026013` | `findActiveAssignments` → `[PHONG_TB]` | Lỗi "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" | Đạt |
| UT_UC1.7_25 | DF19 | TC_UC1.7_23 + TC_UC1.7_06 | `KHOA_CNTT`; Bộ chuẩn Điều chuyển, nhân sự `""` | – | Lỗi "Vui lòng nhập đầy đủ thông tin" | Đạt |
| UT_UC1.7_26 | DF20 | TC_UC1.7_23 + TC_UC1.7_08 | `KHOA_CNTT`; Bộ chuẩn Điều chuyển, ngày `2026-11-31` | – | Lỗi "Ngày bắt đầu không hợp lệ" | Đạt |
| UT_UC1.7_27 | DF21 | TC_UC1.7_23 + TC_UC1.7_09 | `KHOA_CNTT`; Bộ chuẩn Điều chuyển, ngày `2026-10-08` | `today()` → `2026-10-09` | Lỗi "Ngày bắt đầu không được ở trong quá khứ" | Đạt |
| UT_UC1.7_28 | DF22 | TC_UC1.7_23 + TC_UC1.7_12 | `KHOA_CNTT`; Bộ chuẩn Điều chuyển, nhân sự `CB2026001` | `findActiveAssignments` → `[KHOA_CNTT]` | Lỗi "Nhân sự đã được bổ nhiệm tại đơn vị này" | Đạt |
| UT_UC1.7_29 | DF23 | TC_UC1.7_23 + TC_UC1.7_27 | `DON_VI_MOI`; Bộ chuẩn Điều chuyển, ngày `2026-10-14` | `establishedOn` = `2026-10-15` | Lỗi "Ngày bắt đầu không được trước ngày thành lập đơn vị" | Đạt |
| UT_UC1.7_30 | DF24 | TC_UC1.7_23 + TC_UC1.7_15 | `KHOA_CNTT`; Bộ chuẩn Điều chuyển, ngày `2028-01-01` | `contractExpiredOn` = `2027-12-31` | Lỗi "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự" | Đạt |
| UT_UC1.7_31 | DF25 | TC_UC1.7_23 + TC_UC1.7_22 | `KHOA_CNTT`; Bộ chuẩn Điều chuyển, chức vụ `Trưởng khoa` | `hasActiveLeader("KHOA_CNTT", "Trưởng khoa")` → `false` | "Bổ nhiệm thành công"; gọi `endAssignment("CB2026011", "PHONG_TB", "2026-10-15")`, `updateEmployeeUnit(…, "Trưởng khoa", "working")` | Đạt |

**d) Mã kiểm thử**

```ts
describe("appointEmployee – UC 1.7 Bổ nhiệm và điều chuyển nhân sự", () => {
  // "Dữ liệu chung" của bảng ca kiểm thử hộp đen UC 1.7
  const UNITS = [
    { id: "KHOA_CNTT", status: "active", establishedOn: "2000-09-01" }, // chưa có Trưởng khoa
    { id: "KHOA_CO_KHI", status: "active", establishedOn: "2005-09-01" }, // đã có Trưởng khoa
    { id: "PHONG_TB", status: "active", establishedOn: "2010-01-01" }, // Phòng Thiết bị
    { id: "DON_VI_MOI", status: "active", establishedOn: "2026-10-15" },
    { id: "TT_TIN_HOC", status: "dissolved", establishedOn: "2002-09-01" }, // Trung tâm Tin học – giải thể
  ]; // không có u-404
  const STAFF = [
    { id: "CB2026010", workStatus: "pending", contractStatus: "valid", contractExpiredOn: "2027-12-31" },
    { id: "CB2026012", workStatus: "pending", contractStatus: "renewal_wait", contractExpiredOn: "2026-10-31" },
    { id: "CB2026011", workStatus: "working", contractStatus: "valid", contractExpiredOn: "2027-12-31" },
    { id: "CB2026013", workStatus: "pending", contractStatus: "valid", contractExpiredOn: "2027-12-31" },
    { id: "CB2026001", workStatus: "working", contractStatus: "valid", contractExpiredOn: "2028-08-31" },
    { id: "CB2026015", workStatus: "pending", contractStatus: "no_contract", contractExpiredOn: null },
    { id: "CB2025108", workStatus: "terminated", contractStatus: "expired", contractExpiredOn: "2025-08-31" },
  ]; // không có CB999999
  const OPEN_ASSIGNMENTS: Record<string, string[]> = {
    CB2026011: ["PHONG_TB"],
    CB2026013: ["PHONG_TB"],
    CB2026001: ["KHOA_CNTT"],
  };
  const STD = { mode: "PENDING", sourceOrgUnitId: "", employeeId: "CB2026010", positionTitle: "Không chức vụ", startedOn: "2027-05-20" }; // Bộ chuẩn (đơn vị đích Khoa CNTT)
  const STD_TRANSFER = { mode: "TRANSFER", sourceOrgUnitId: "PHONG_TB", employeeId: "CB2026011", positionTitle: "Giảng viên", startedOn: "2026-10-15" }; // Bộ chuẩn Điều chuyển

  function givenAssignmentData() {
    vi.mocked(db.today).mockReturnValue(TODAY);
    vi.mocked(db.findOrgUnit).mockImplementation(async (id) => UNITS.find((u) => u.id === id));
    vi.mocked(db.findEmployeeById).mockImplementation(async (id) => STAFF.find((s) => s.id === id));
    vi.mocked(db.findActiveAssignments).mockImplementation(async (empId) =>
      (OPEN_ASSIGNMENTS[empId] ?? []).map((orgUnitId) => ({ orgUnitId })),
    );
    vi.mocked(db.hasActiveLeader).mockImplementation(async (orgId, title) => orgId === "KHOA_CO_KHI" && title === "Trưởng khoa");
    vi.mocked(db.insertAssignment).mockResolvedValue({ id: "as-new" });
  }

  function expectNoAssignmentSaved() {
    expect(db.endAssignment).not.toHaveBeenCalled();
    expect(db.insertAssignment).not.toHaveBeenCalled();
    expect(db.updateEmployeeUnit).not.toHaveBeenCalled();
  }

  test("UT_UC1.7_01 Test_AppointEmployee_BoNhiemChoXetHopLe_ThanhCong", async () => {
    // Tc1 – Dữ liệu: TC_UC1.7_17
    givenAssignmentData();
    const res = await appointEmployee("KHOA_CNTT", STD, ACTOR);
    expect(res).toEqual({ id: "as-new", message: "Bổ nhiệm thành công" });
    expect(db.endAssignment).not.toHaveBeenCalled();
    expect(db.insertAssignment).toHaveBeenCalledWith("KHOA_CNTT", STD, ACTOR);
    expect(db.updateEmployeeUnit).toHaveBeenCalledWith("CB2026010", "KHOA_CNTT", "Không chức vụ", "working");
  });

  test("UT_UC1.7_02 Test_AppointEmployee_DieuChuyenHopLe_DongBoNhiemCu", async () => {
    // Tc2 – Dữ liệu: TC_UC1.7_23
    givenAssignmentData();
    const res = await appointEmployee("KHOA_CNTT", STD_TRANSFER, ACTOR);
    expect(res).toEqual({ id: "as-new", message: "Bổ nhiệm thành công" });
    expect(db.endAssignment).toHaveBeenCalledWith("CB2026011", "PHONG_TB", "2026-10-15");
    expect(db.updateEmployeeUnit).toHaveBeenCalledWith("CB2026011", "KHOA_CNTT", "Giảng viên", "working");
  });

  test("UT_UC1.7_03 Test_AppointEmployee_DonViDichDaGiaiThe_BaoLoi", async () => {
    // Tc3 – Dữ liệu: TC_UC1.7_01
    givenAssignmentData();
    await expect(appointEmployee("TT_TIN_HOC", STD, ACTOR))
      .rejects.toThrow("Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_04 Test_AppointEmployee_DieuChuyenChuaChonNguon_BaoLoi", async () => {
    // Tc4 – Dữ liệu: TC_UC1.7_04
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, mode: "TRANSFER", sourceOrgUnitId: "", employeeId: "" }, ACTOR))
      .rejects.toThrow("Vui lòng chọn đơn vị nguồn để điều chuyển");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_05 Test_AppointEmployee_DonViNguonDaGiaiThe_BaoLoi", async () => {
    // Tc5 – Dữ liệu: TC_UC1.7_25
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, sourceOrgUnitId: "TT_TIN_HOC" }, ACTOR))
      .rejects.toThrow("Vui lòng chọn đơn vị nguồn để điều chuyển");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_06 Test_AppointEmployee_NguonTrungDich_BaoLoi", async () => {
    // Tc6 – Dữ liệu: TC_UC1.7_05
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, sourceOrgUnitId: "KHOA_CNTT", employeeId: "CB2026001" }, ACTOR))
      .rejects.toThrow("Đơn vị nguồn không được trùng đơn vị đích");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_07 Test_AppointEmployee_ChuaChonNhanSu_BaoLoi", async () => {
    // Tc7 – Dữ liệu: TC_UC1.7_06
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, employeeId: "" }, ACTOR))
      .rejects.toThrow("Vui lòng nhập đầy đủ thông tin");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_08 Test_AppointEmployee_NgayBatDauKhongCoThat_BaoLoi", async () => {
    // Tc8 – Dữ liệu: TC_UC1.7_08 (31/11/2026)
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, startedOn: "2026-11-31" }, ACTOR))
      .rejects.toThrow("Ngày bắt đầu không hợp lệ");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_09 Test_AppointEmployee_NgayBatDauQuaKhu_BaoLoi", async () => {
    // Tc9 – Dữ liệu: TC_UC1.7_09 (08/10/2026, hôm nay 09/10/2026)
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, startedOn: "2026-10-08" }, ACTOR))
      .rejects.toThrow("Ngày bắt đầu không được ở trong quá khứ");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_10 Test_AppointEmployee_NhanSuDaThoiViec_BaoLoi", async () => {
    // Tc10 – Dữ liệu: TC_UC1.7_10
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, employeeId: "CB2025108" }, ACTOR))
      .rejects.toThrow("Nhân sự đã thôi việc, không thể bổ nhiệm");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_11 Test_AppointEmployee_ChuaCoHopDongHopLe_BaoLoi", async () => {
    // Tc11 – Dữ liệu: TC_UC1.7_11
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, employeeId: "CB2026015" }, ACTOR))
      .rejects.toThrow("Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_12 Test_AppointEmployee_DaBoNhiemTaiDonViDich_BaoLoi", async () => {
    // Tc12 – Dữ liệu: TC_UC1.7_12
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, employeeId: "CB2026001" }, ACTOR))
      .rejects.toThrow("Nhân sự đã được bổ nhiệm tại đơn vị này");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_13 Test_AppointEmployee_DieuChuyenSaiDonViNguon_BaoLoi", async () => {
    // Tc13 – Dữ liệu: TC_UC1.7_24
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, sourceOrgUnitId: "KHOA_CO_KHI" }, ACTOR))
      .rejects.toThrow("Nhân sự không đang công tác tại đơn vị nguồn đã chọn");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_14 Test_AppointEmployee_DangCongTacChonChoXet_BaoLoi", async () => {
    // Tc14 – Dữ liệu: TC_UC1.7_13
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, employeeId: "CB2026011" }, ACTOR))
      .rejects.toThrow("Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_15 Test_AppointEmployee_TruocNgayThanhLapDonVi_BaoLoi", async () => {
    // Tc15 – Dữ liệu: TC_UC1.7_27 (14/10/2026, Đơn vị mới thành lập 15/10/2026)
    givenAssignmentData();
    await expect(appointEmployee("DON_VI_MOI", { ...STD, startedOn: "2026-10-14" }, ACTOR))
      .rejects.toThrow("Ngày bắt đầu không được trước ngày thành lập đơn vị");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_16 Test_AppointEmployee_SauNgayHetHanHopDong_BaoLoi", async () => {
    // Tc16 – Dữ liệu: TC_UC1.7_15 (01/01/2028, HĐ hết hạn 31/12/2027)
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, startedOn: "2028-01-01" }, ACTOR))
      .rejects.toThrow("Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_17 Test_AppointEmployee_DonViDaCoTruongKhoa_BaoLoi", async () => {
    // Tc17 – Dữ liệu: TC_UC1.7_16
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CO_KHI", { ...STD, positionTitle: "Trưởng khoa" }, ACTOR))
      .rejects.toThrow("Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_18 Test_AppointEmployee_HDChoGiaHanLamTruongKhoa_ThanhCong", async () => {
    // Tc18 – Dữ liệu: TC_UC1.7_22
    givenAssignmentData();
    const data = { ...STD, employeeId: "CB2026012", positionTitle: "Trưởng khoa", startedOn: "2026-10-15" };
    const res = await appointEmployee("KHOA_CNTT", data, ACTOR);
    expect(res).toEqual({ id: "as-new", message: "Bổ nhiệm thành công" });
    expect(db.hasActiveLeader).toHaveBeenCalledWith("KHOA_CNTT", "Trưởng khoa");
    expect(db.updateEmployeeUnit).toHaveBeenCalledWith("CB2026012", "KHOA_CNTT", "Trưởng khoa", "working");
  });

  test("UT_UC1.7_19 Test_AppointEmployee_DonViDichKhongTonTai_BaoLoi", async () => {
    // Tc19 – Dữ liệu bổ sung từ hộp trắng (mã đơn vị không có trong CSDL, chỉ tạo được khi gọi API)
    givenAssignmentData();
    await expect(appointEmployee("u-404", STD, ACTOR))
      .rejects.toThrow("Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_20 Test_AppointEmployee_DonViNguonKhongTonTai_BaoLoi", async () => {
    // Tc20 – Dữ liệu bổ sung từ hộp trắng (mã đơn vị nguồn không có trong CSDL)
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, sourceOrgUnitId: "u-404" }, ACTOR))
      .rejects.toThrow("Vui lòng chọn đơn vị nguồn để điều chuyển");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_21 Test_AppointEmployee_NgayBatDauTrong_BaoLoi", async () => {
    // Tc21 – Dữ liệu: TC_UC1.7_07
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, startedOn: "" }, ACTOR))
      .rejects.toThrow("Vui lòng nhập đầy đủ thông tin");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_22 Test_AppointEmployee_NhanSuKhongTonTai_BaoLoi", async () => {
    // Tc22 – Dữ liệu bổ sung từ hộp trắng (mã nhân sự không có trong CSDL, chỉ tạo được khi gọi API)
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, employeeId: "CB999999" }, ACTOR))
      .rejects.toThrow("Nhân sự đã thôi việc, không thể bổ nhiệm");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_23 Test_AppointEmployee_HDChoGiaHanKhongChucVu_ThanhCong", async () => {
    // Tc23 – Dữ liệu: nhân sự CB2026012 của TC_UC1.7_22, chức vụ và ngày theo hộp trắng
    givenAssignmentData();
    const res = await appointEmployee("KHOA_CNTT", { ...STD, employeeId: "CB2026012", startedOn: "2026-10-20" }, ACTOR);
    expect(res).toEqual({ id: "as-new", message: "Bổ nhiệm thành công" });
    expect(db.hasActiveLeader).not.toHaveBeenCalled();
    expect(db.endAssignment).not.toHaveBeenCalled();
  });

  test("UT_UC1.7_24 Test_AppointEmployee_ChoXetConBoNhiemMo_BaoLoi", async () => {
    // Tc24 – Dữ liệu: TC_UC1.7_26
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, employeeId: "CB2026013" }, ACTOR))
      .rejects.toThrow("Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_25 Test_AppointEmployee_DieuChuyenChuaChonNhanSu_BaoLoi", async () => {
    // DF19 – Dữ liệu: bộ chuẩn Điều chuyển (TC_UC1.7_23) + Nhân sự trống (TC_UC1.7_06)
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, employeeId: "" }, ACTOR))
      .rejects.toThrow("Vui lòng nhập đầy đủ thông tin");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_26 Test_AppointEmployee_DieuChuyenNgayKhongCoThat_BaoLoi", async () => {
    // DF20 – Dữ liệu: bộ chuẩn Điều chuyển + Ngày bắt đầu của TC_UC1.7_08
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, startedOn: "2026-11-31" }, ACTOR))
      .rejects.toThrow("Ngày bắt đầu không hợp lệ");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_27 Test_AppointEmployee_DieuChuyenNgayQuaKhu_BaoLoi", async () => {
    // DF21 – Dữ liệu: bộ chuẩn Điều chuyển + Ngày bắt đầu của TC_UC1.7_09
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, startedOn: "2026-10-08" }, ACTOR))
      .rejects.toThrow("Ngày bắt đầu không được ở trong quá khứ");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_28 Test_AppointEmployee_DieuChuyenDaODonViDich_BaoLoi", async () => {
    // DF22 – Dữ liệu: bộ chuẩn Điều chuyển + Nhân sự của TC_UC1.7_12
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, employeeId: "CB2026001" }, ACTOR))
      .rejects.toThrow("Nhân sự đã được bổ nhiệm tại đơn vị này");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_29 Test_AppointEmployee_DieuChuyenTruocNgayThanhLap_BaoLoi", async () => {
    // DF23 – Dữ liệu: bộ chuẩn Điều chuyển + Đơn vị đích, Ngày bắt đầu của TC_UC1.7_27
    givenAssignmentData();
    await expect(appointEmployee("DON_VI_MOI", { ...STD_TRANSFER, startedOn: "2026-10-14" }, ACTOR))
      .rejects.toThrow("Ngày bắt đầu không được trước ngày thành lập đơn vị");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_30 Test_AppointEmployee_DieuChuyenSauHetHanHopDong_BaoLoi", async () => {
    // DF24 – Dữ liệu: bộ chuẩn Điều chuyển + Ngày bắt đầu của TC_UC1.7_15
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, startedOn: "2028-01-01" }, ACTOR))
      .rejects.toThrow("Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_31 Test_AppointEmployee_DieuChuyenLamTruongKhoa_ThanhCong", async () => {
    // DF25 – Dữ liệu: bộ chuẩn Điều chuyển + Chức vụ "Trưởng khoa" của TC_UC1.7_22
    givenAssignmentData();
    const res = await appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, positionTitle: "Trưởng khoa" }, ACTOR);
    expect(res).toEqual({ id: "as-new", message: "Bổ nhiệm thành công" });
    expect(db.hasActiveLeader).toHaveBeenCalledWith("KHOA_CNTT", "Trưởng khoa");
    expect(db.endAssignment).toHaveBeenCalledWith("CB2026011", "PHONG_TB", "2026-10-15");
    expect(db.updateEmployeeUnit).toHaveBeenCalledWith("CB2026011", "KHOA_CNTT", "Trưởng khoa", "working");
  });
});
```

**e) Giải thích mã kiểm thử**

- **Arrange** ← cột *Giá trị stub*: `givenAssignmentData()` cố định `db.today()` = `"2026-10-09"` và cài các stub sau theo *Dữ liệu chung*:
  - `findOrgUnit`, `findEmployeeById` trả đơn vị, nhân sự tương ứng;
  - `findActiveAssignments` trả các bổ nhiệm đang mở của nhân sự;
  - `hasActiveLeader` trả `true` chỉ với `Trưởng khoa` của `KHOA_CO_KHI`.

  `STD`, `STD_TRANSFER` là *Bộ chuẩn* và *Bộ chuẩn Điều chuyển* của hộp đen.
- **Act** ← cột *Đầu vào*: gọi `appointEmployee(orgUnitId, data, ACTOR)`.
- **Assert** ← cột *Đầu ra mong đợi*:
  - Ca thành công kiểm tra kết quả trả về và tham số của `insertAssignment`, `updateEmployeeUnit`.
  - Ca Điều chuyển kiểm tra thêm `endAssignment` (đóng bổ nhiệm cũ với ngày kết thúc bằng ngày bắt đầu mới, `RB6`). Ca Chờ xét khẳng định `endAssignment` **không** được gọi.
  - Ca có chức vụ trưởng kiểm tra lời gọi `hasActiveLeader(orgUnitId, "Trưởng khoa")`.
  - Ca lỗi kiểm tra `rejects.toThrow(...)` đúng thông báo của đặc tả và `expectNoAssignmentSaved()`.

---

### KIỂM THỬ ĐƠN VỊ - KẾT QUẢ CỦA NGUYỄN HỒNG PHÚC

**a) Kết quả chạy** – lệnh `npx vitest run tests/auth.test.ts --reporter=verbose`

```text
 ✓ createAccount – UC 1.5 Thêm mới tài khoản người dùng (13)
   ✓ UT_UC1.5_01 Test_CreateAccount_DuLieuHopLeCanChuanHoa_TaoTaiKhoanVaGuiMail 3ms
   ✓ UT_UC1.5_02 Test_CreateAccount_EmailChiKhoangTrang_BaoLoi 1ms
   ✓ UT_UC1.5_03 Test_CreateAccount_ChuaChonHoSo_BaoLoi 0ms
   ✓ UT_UC1.5_04 Test_CreateAccount_ChuaChonVaiTro_BaoLoi 0ms
   ✓ UT_UC1.5_05 Test_CreateAccount_EmailThieuAcong_BaoLoi 0ms
   ✓ UT_UC1.5_06 Test_CreateAccount_EmailDai256KyTu_BaoLoi 1ms
   ✓ UT_UC1.5_07 Test_CreateAccount_EmailTrungKhacHoaThuong_BaoLoi 0ms
   ✓ UT_UC1.5_08 Test_CreateAccount_HoSoKhongTonTai_BaoLoi 0ms
   ✓ UT_UC1.5_09 Test_CreateAccount_HoSoDaThoiViec_BaoLoi 0ms
   ✓ UT_UC1.5_10 Test_CreateAccount_MaCanBoTrungTenDangNhap_BaoLoi 0ms
   ✓ UT_UC1.5_11 Test_CreateAccount_VaiTroKhongCoTrongHeThong_BaoLoi 0ms
   ✓ UT_UC1.5_12 Test_CreateAccount_GuiMailThatBai_VanTaoTaiKhoan 0ms
   ✓ UT_UC1.5_13 Test_CreateAccount_HoSoDaCoTaiKhoan_BaoLoi 0ms
 ✓ createEvaluation – UC 1.6 Ghi nhận đánh giá cho nhân sự (30)
   ✓ UT_UC1.6_01 Test_CreateEvaluation_KhenThuongHopLe_LuuVaGhiLichSu 1ms
   ✓ UT_UC1.6_02 Test_CreateEvaluation_KyLuatHopLeTatHienThi_LuuVaGhiLichSu 0ms
   ✓ UT_UC1.6_03 Test_CreateEvaluation_MaNhanSuTrong_BaoLoi 0ms
   ✓ UT_UC1.6_04 Test_CreateEvaluation_NhanSuKhongTonTai_BaoLoi 0ms
   ✓ UT_UC1.6_05 Test_CreateEvaluation_NhanSuDaThoiViec_BaoLoi 0ms
   ✓ UT_UC1.6_06 Test_CreateEvaluation_LoaiKhenThuongTrong_BaoLoi 0ms
   ✓ UT_UC1.6_07 Test_CreateEvaluation_LoaiKhenThuong256KyTu_BaoLoi 0ms
   ✓ UT_UC1.6_08 Test_CreateEvaluation_NoiDungTrong_BaoLoi 0ms
   ✓ UT_UC1.6_09 Test_CreateEvaluation_TenKhenThuongTrong_BaoLoi 0ms
   ✓ UT_UC1.6_10 Test_CreateEvaluation_TenKhenThuong256KyTu_BaoLoi 0ms
   ✓ UT_UC1.6_11 Test_CreateEvaluation_TenKyLuatTrong_BaoLoi 0ms
   ✓ UT_UC1.6_12 Test_CreateEvaluation_TenKyLuat256KyTu_BaoLoi 0ms
   ✓ UT_UC1.6_13 Test_CreateEvaluation_NgayQuyetDinhTrong_BaoLoi 0ms
   ✓ UT_UC1.6_14 Test_CreateEvaluation_NgayQuyetDinhKhongCoThat_BaoLoi 0ms
   ✓ UT_UC1.6_15 Test_CreateEvaluation_NgayQDTruocNgayTuyenDung_BaoLoi 0ms
   ✓ UT_UC1.6_16 Test_CreateEvaluation_NgayQDSauHomNay_BaoLoi 0ms
   ✓ UT_UC1.6_17 Test_CreateEvaluation_SoQDChiKhoangTrang_BaoLoi 0ms
   ✓ UT_UC1.6_18 Test_CreateEvaluation_SoQD51KyTu_BaoLoi 0ms
   ✓ UT_UC1.6_19 Test_CreateEvaluation_TienThuong3ChuSoThapPhan_BaoLoi 0ms
   ✓ UT_UC1.6_20 Test_CreateEvaluation_TinhThanCoTienLonHon0_BaoLoi 0ms
   ✓ UT_UC1.6_21 Test_CreateEvaluation_TrungSoQDCungNam_BaoLoi 0ms
   ✓ UT_UC1.6_22 Test_CreateEvaluation_LoaiKyLuatTrong_BaoLoi 0ms
   ✓ UT_UC1.6_23 Test_CreateEvaluation_LoaiKyLuat256KyTu_BaoLoi 0ms
   ✓ UT_UC1.6_24 Test_CreateEvaluation_LyDoTrong_BaoLoi 0ms
   ✓ UT_UC1.6_25 Test_CreateEvaluation_HinhThucXuLyTrong_BaoLoi 0ms
   ✓ UT_UC1.6_26 Test_CreateEvaluation_HinhThucXuLy256KyTu_BaoLoi 0ms
   ✓ UT_UC1.6_27 Test_CreateEvaluation_KhongNhapTienThuong_LuuThanhCong 0ms
   ✓ UT_UC1.6_28 Test_CreateEvaluation_TinhThanTienBang0_LuuThanhCong 0ms
   ✓ UT_UC1.6_29 Test_CreateEvaluation_TrungSoQDKhongNhapTien_BaoLoi 0ms
   ✓ UT_UC1.6_30 Test_CreateEvaluation_KyLuatNgayTruocTuyenDung_BaoLoi 0ms
 ✓ appointEmployee – UC 1.7 Bổ nhiệm và điều chuyển nhân sự (31)
   ✓ UT_UC1.7_01 Test_AppointEmployee_BoNhiemChoXetHopLe_ThanhCong 0ms
   ✓ UT_UC1.7_02 Test_AppointEmployee_DieuChuyenHopLe_DongBoNhiemCu 0ms
   ✓ UT_UC1.7_03 Test_AppointEmployee_DonViDichDaGiaiThe_BaoLoi 0ms
   ✓ UT_UC1.7_04 Test_AppointEmployee_DieuChuyenChuaChonNguon_BaoLoi 0ms
   ✓ UT_UC1.7_05 Test_AppointEmployee_DonViNguonDaGiaiThe_BaoLoi 0ms
   ✓ UT_UC1.7_06 Test_AppointEmployee_NguonTrungDich_BaoLoi 0ms
   ✓ UT_UC1.7_07 Test_AppointEmployee_ChuaChonNhanSu_BaoLoi 0ms
   ✓ UT_UC1.7_08 Test_AppointEmployee_NgayBatDauKhongCoThat_BaoLoi 0ms
   ✓ UT_UC1.7_09 Test_AppointEmployee_NgayBatDauQuaKhu_BaoLoi 0ms
   ✓ UT_UC1.7_10 Test_AppointEmployee_NhanSuDaThoiViec_BaoLoi 0ms
   ✓ UT_UC1.7_11 Test_AppointEmployee_ChuaCoHopDongHopLe_BaoLoi 0ms
   ✓ UT_UC1.7_12 Test_AppointEmployee_DaBoNhiemTaiDonViDich_BaoLoi 0ms
   ✓ UT_UC1.7_13 Test_AppointEmployee_DieuChuyenSaiDonViNguon_BaoLoi 0ms
   ✓ UT_UC1.7_14 Test_AppointEmployee_DangCongTacChonChoXet_BaoLoi 0ms
   ✓ UT_UC1.7_15 Test_AppointEmployee_TruocNgayThanhLapDonVi_BaoLoi 0ms
   ✓ UT_UC1.7_16 Test_AppointEmployee_SauNgayHetHanHopDong_BaoLoi 0ms
   ✓ UT_UC1.7_17 Test_AppointEmployee_DonViDaCoTruongKhoa_BaoLoi 0ms
   ✓ UT_UC1.7_18 Test_AppointEmployee_HDChoGiaHanLamTruongKhoa_ThanhCong 0ms
   ✓ UT_UC1.7_19 Test_AppointEmployee_DonViDichKhongTonTai_BaoLoi 0ms
   ✓ UT_UC1.7_20 Test_AppointEmployee_DonViNguonKhongTonTai_BaoLoi 0ms
   ✓ UT_UC1.7_21 Test_AppointEmployee_NgayBatDauTrong_BaoLoi 0ms
   ✓ UT_UC1.7_22 Test_AppointEmployee_NhanSuKhongTonTai_BaoLoi 0ms
   ✓ UT_UC1.7_23 Test_AppointEmployee_HDChoGiaHanKhongChucVu_ThanhCong 0ms
   ✓ UT_UC1.7_24 Test_AppointEmployee_ChoXetConBoNhiemMo_BaoLoi 0ms
   ✓ UT_UC1.7_25 Test_AppointEmployee_DieuChuyenChuaChonNhanSu_BaoLoi 0ms
   ✓ UT_UC1.7_26 Test_AppointEmployee_DieuChuyenNgayKhongCoThat_BaoLoi 0ms
   ✓ UT_UC1.7_27 Test_AppointEmployee_DieuChuyenNgayQuaKhu_BaoLoi 0ms
   ✓ UT_UC1.7_28 Test_AppointEmployee_DieuChuyenDaODonViDich_BaoLoi 0ms
   ✓ UT_UC1.7_29 Test_AppointEmployee_DieuChuyenTruocNgayThanhLap_BaoLoi 0ms
   ✓ UT_UC1.7_30 Test_AppointEmployee_DieuChuyenSauHetHanHopDong_BaoLoi 0ms
   ✓ UT_UC1.7_31 Test_AppointEmployee_DieuChuyenLamTruongKhoa_ThanhCong 0ms
 Test Files  1 passed (1)
      Tests  74 passed (74)
   Duration  578ms
```

**b) Độ bao phủ trên mã theo đặc tả** (bộ đo v8 của Vitest)

```text
-------------------|---------|----------|---------|---------
File               | % Stmts | % Branch | % Funcs | % Lines
-------------------|---------|----------|---------|---------
auth.service.ts    |     100 |      100 |     100 |     100
-------------------|---------|----------|---------|---------
```

Công cụ xác nhận bộ test đạt **100% câu lệnh (C1)** và **100% nhánh (C2)** trên cả 3 hàm. Bộ đo v8 không tách điều kiện con của `||` / `&&`. UC 1.5 không có điều kiện phức hợp nên C3 trùng C2. Với UC 1.6 và UC 1.7, kết luận **C3 = 100%** dựa vào việc bộ test có đủ các ca C3 của hộp trắng: Tc28 của UC 1.6 và Tc19–Tc24 của UC 1.7.

**c) Đối chiếu kết quả với đặc tả**

Cả 74 test đều đạt. Với dữ liệu lấy từ hộp đen, hàm cho đúng kết quả mong đợi của đặc tả ở mọi nhánh: thông báo lỗi, thứ tự kiểm tra (`RB2`–`RB6` của UC 1.5, `RB1`, `RB3`–`RB7` của UC 1.6, `RB1`, `RB3`–`RB6` của UC 1.7; riêng nút "Hủy" (`RB1` của UC 1.5, `RB2` của UC 1.6, 1.7) xử lý trên giao diện) và các lời gọi ghi CSDL. Phần này **không ghi nhận sai khác** giữa mã đơn vị và đặc tả.

Kết luận trên chỉ áp dụng cho mã đầy đủ theo đặc tả được trình bày ở phần hộp trắng. Đây không phải backend HRMS; hành vi trên hệ thống thật được đánh giá ở phần kiểm thử tự động.

**Tổng hợp kiểm thử đơn vị – Nguyễn Hồng Phúc (2351170611)**

| Use Case | Đơn vị (hàm) | Số test (Tc + DF bổ sung) | Đạt | Không đạt | Bao phủ câu lệnh / nhánh |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1.5 Thêm mới tài khoản người dùng | `createAccount()` | 13 (13 + 0) | 13 | 0 | 100% / 100% |
| 1.6 Ghi nhận đánh giá cho nhân sự | `createEvaluation()` | 30 (28 + 2) | 30 | 0 | 100% / 100% |
| 1.7 Bổ nhiệm và điều chuyển nhân sự | `appointEmployee()` | 31 (24 + 7) | 31 | 0 | 100% / 100% |
| **Tổng** | | **74** | **74** | **0** | |
