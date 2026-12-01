**Nguyễn Hồng Phúc – 2351170611**

**Phân hệ: Quản lý Tài khoản & Biến động Nhân sự**

**Kiểm thử đơn vị (Unit testing)**

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* `createAccount()` (UC 1.5), `createEvaluation()` (UC 1.6), `appointEmployee()` (UC 1.7) trong `src/auth/auth.service.ts`. Lớp truy cập CSDL `src/auth/db.ts` được thay bằng stub. Tệp kiểm thử: `tests/auth.test.ts`.

*Phần dùng chung của tệp kiểm thử:*

```ts
import { beforeEach, describe, expect, test, vi } from "vitest";
import { appointEmployee, createAccount, createEvaluation } from "../src/auth/auth.service";
import { db } from "../src/auth/db";

vi.mock("../src/auth/db");

// Dữ liệu mẫu lấy từ "Dữ liệu chung" của bảng ca kiểm thử hộp đen UC 1.5, 1.6, 1.7.
const TODAY = "2026-10-09";
const ACTOR = "u-tccb";
const TK_CB002 = { id: "u-cb002", email: "binh.tt@tlu.edu.vn", status: "active" };
const HS_CB010 = { id: "e-cb010", staffCode: "CB010", userId: null, workStatus: "pending", contractStatus: "valid", hiredOn: "2026-01-01" };
const HS_CB004 = { id: "e-cb004", staffCode: "CB004", userId: "u-cb004", workStatus: "working", contractStatus: "valid", hiredOn: "2020-09-01" };
const HS_CB016 = { id: "e-cb016", staffCode: "CB016", userId: null, workStatus: "working", contractStatus: "valid", hiredOn: "2024-01-01" };
const HS_CB001 = { id: "e-cb001", staffCode: "CB2026001", workStatus: "working", contractStatus: "valid", hiredOn: "2020-09-01" };
const HS_CB011 = { id: "e-cb011", staffCode: "CB2026011", workStatus: "working", contractStatus: "valid", hiredOn: "2021-01-01" };
const HS_CB012 = { id: "e-cb012", staffCode: "CB2026012", workStatus: "pending", contractStatus: "renewal_wait", hiredOn: "2024-11-01" };
const HS_CB015 = { id: "e-cb015", staffCode: "CB2026015", workStatus: "pending", contractStatus: "none", hiredOn: "2026-01-01" };
const HS_NGHI = { id: "e-cb108", staffCode: "CB2025108", userId: null, workStatus: "terminated", contractStatus: "expired", hiredOn: "2019-09-01" };
const ROLES = ["ADMIN", "TCCB", "TCKT", "EMPLOYEE"];

const KHOA_CNTT = { id: "org-cntt", status: "active", foundedOn: "2000-09-01" };
const KHOA_CO_KHI = { id: "org-ck", status: "active", foundedOn: "2000-09-01" };
const PHONG_TB = { id: "org-ptb", status: "active", foundedOn: "2005-01-01" };
const DON_VI_MOI = { id: "org-moi", status: "active", foundedOn: "2026-10-15" };
const TT_GIAI_THE = { id: "org-gt", status: "dissolved", foundedOn: "2000-09-01" };

const STD_REWARD = {
  evalType: "REWARD",
  rewardType: "Khen thưởng vật chất",
  rewardName: "Chiến sĩ thi đua",
  decisionOn: "2026-05-15",
  decisionNo: "1020/QĐ-ĐHTL-TCCB-KT-2026",
  content: "Hoàn thành xuất sắc nhiệm vụ năm học",
  rewardAmount: "1500000.50",
};

function givenAccountData() {
  vi.mocked(db.findUserByEmail).mockImplementation(async (email) => (email === TK_CB002.email ? TK_CB002 : undefined));
  vi.mocked(db.findEmployee).mockImplementation(async (id) => [HS_CB010, HS_CB004, HS_NGHI, HS_CB016].find((e) => e.id === id));
  vi.mocked(db.findRole).mockImplementation(async (code) => (ROLES.includes(code) ? { code } : undefined));
  vi.mocked(db.insertUser).mockImplementation(async (_, emp) => ({ id: "u-new", username: emp.staffCode.toLowerCase() }));
}

function givenEvaluationData() {
  vi.mocked(db.today).mockReturnValue(TODAY);
  vi.mocked(db.findEmployeeById).mockImplementation(async (id) => [HS_CB001, HS_NGHI].find((e) => e.id === id));
  vi.mocked(db.findEvaluationByDecision).mockImplementation(async (empId, decNo, year) =>
    empId === HS_CB001.id && decNo === "099/QĐ-KT-2026" && year === "2026" ? { id: "ev-old" } : undefined,
  );
  vi.mocked(db.insertEvaluation).mockResolvedValue({ id: "ev-new" });
}

function givenAssignmentData() {
  vi.mocked(db.today).mockReturnValue(TODAY);
  vi.mocked(db.findOrgUnit).mockImplementation(async (id) =>
    [KHOA_CNTT, KHOA_CO_KHI, PHONG_TB, DON_VI_MOI, TT_GIAI_THE].find((u) => u.id === id),
  );
  vi.mocked(db.findEmployeeById).mockImplementation(async (id) =>
    [HS_CB010, HS_CB011, HS_CB012, HS_CB015, HS_CB001, HS_NGHI].find((e) => e.id === id),
  );
  vi.mocked(db.findActiveAssignments).mockImplementation(async (empId) => {
    if (empId === HS_CB001.id) return [{ orgUnitId: KHOA_CNTT.id }];
    if (empId === HS_CB011.id) return [{ orgUnitId: PHONG_TB.id }];
    return [];
  });
  vi.mocked(db.hasHeadPosition).mockImplementation(async (orgId, title) =>
    orgId === KHOA_CO_KHI.id && title === "Trưởng khoa",
  );
  vi.mocked(db.insertAssignment).mockResolvedValue({ id: "as-new" });
}

beforeEach(() => {
  vi.resetAllMocks();
});
```

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `createAccount(data)`; mã kiểm thử nằm trong khối `describe("createAccount …")`.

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

*Đầu vào của đơn vị* gồm hai phần: tham số `data` (`email`, `employeeId`, `roleCode`) và **giá trị do CSDL trả về** ở câu 2 (`db.findUserByEmail`), câu 5 (`db.findEmployee`), câu 8 (`db.findRole`) và câu 11 (`db.insertUser`). Các lời gọi này được thay bằng **stub**: `givenAccountData()` dựng một "CSDL giả" (email `binh.tt@tlu.edu.vn` của `cb002` đã dùng; hồ sơ `CB010` chưa liên kết, hồ sơ `CB004` đã liên kết tài khoản `cb004`; có 4 vai trò `ADMIN`, `TCCB`, `TCKT`, `EMPLOYEE`), nên giá trị stub trả về được quyết định bởi tham số mà ca truyền vào. *Đầu ra của đơn vị* là giá trị `return` ở câu 13 hoặc lỗi `throw` ở câu 4, 7, 10; ngoài ra còn kiểm tra **tác dụng phụ** – câu 11 `db.insertUser` và câu 12 `db.linkEmployee` có được gọi hay không (có gọi nghĩa là đã ghi CSDL), và tham số mà câu 2 nhận được (để kiểm tra câu 1 đã chuẩn hóa email).

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 1 `email.trim().toLowerCase()` | (không rẽ nhánh) | `email` = `Binh.TT@tlu.edu.vn` (khác hoa/thường với email đã có) | `findUserByEmail` nhận `"binh.tt@tlu.edu.vn"` | UT_06 |
| Câu 3 `if (existing)` | Đ | `email` (sau chuẩn hóa) = `binh.tt@tlu.edu.vn` ⇒ stub `findUserByEmail` → tài khoản `cb002` | Câu 4: lỗi "Email đã tồn tại"; `insertUser` / `linkEmployee` không được gọi | UT_02, 06 |
| | S | Email mới `long.dv@tlu.edu.vn` ⇒ stub → `undefined` | (đi tiếp câu 5) | UT_01, 03, 04, 05 |
| Câu 6 `!employee` (6a) | Đ | `employeeId` = `e-cb998` ⇒ stub `findEmployee` → `undefined` | Câu 7: lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"; `insertUser` không được gọi | UT_03 |
| Câu 6 `employee.userId` (6b) | Đ | `employeeId` = `e-cb004` ⇒ stub → hồ sơ có `userId: "u-cb004"` | Như câu 7 ở trên | UT_04 |
| | S | `employeeId` = `e-cb010` ⇒ stub → hồ sơ có `userId: null` | (đi tiếp câu 8) | UT_01, 05 |
| Câu 9 `if (!role)` | Đ | `roleCode` = `KHACH` ⇒ stub `findRole` → `undefined` | Câu 10: lỗi "Vai trò không hợp lệ"; `insertUser` không được gọi | UT_05 |
| | S | `roleCode` = `EMPLOYEE` (Cán bộ nhân sự) ⇒ stub → vai trò `EMPLOYEE` | Câu 11–13: stub `insertUser` → `{ id: "u-new", username: "cb010" }`; `linkEmployee(e-cb010, u-new)` được gọi; trả về `{ username: "cb010", message: "Tạo tài khoản thành công" }` | UT_01 |

Sáu ca trên đi đúng các đường của ca hộp trắng WB_UC1.5_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Mã nguồn **chưa có câu lệnh** kiểm tra định dạng Email (`X1`), trạng thái `"Đã thôi việc"` và trùng `username` theo `staffCode` (`X2`), nên phân tích mã không sinh ra ca cho các ràng buộc này; vì vậy bổ sung các ca **UT_UC1.5_07, UT_UC1.5_08, UT_UC1.5_09** thiết kế theo đặc tả.

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.5 (cột *Dữ liệu kiểm thử*, kèm "dữ liệu chuẩn": Email `long.dv@tlu.edu.vn`, Hồ sơ `CB010 - Đỗ Văn Long`, Vai trò `Cán bộ nhân sự`); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.5_01–06). Mỗi ca hộp đen được chuyển thành tham số `data` và giá trị stub tương ứng: hồ sơ → `employeeId` + giá trị `findEmployee` trả về; "Email đã có trong CSDL" → giá trị `findUserByEmail` trả về; vai trò "Cán bộ nhân sự" → `roleCode` = `EMPLOYEE`. Nhánh "mã vai trò không có trong hệ thống" (câu 9 Đúng) không xảy ra được từ giao diện (danh sách chỉ có 4 vai trò, vùng X3-N2 của hộp đen) nên không có ca hộp đen; dữ liệu của UT_UC1.5_05 **bổ sung từ hộp trắng**. Các ràng buộc mới/chi tiết của X1, X2 được phân loại như sau:

- **Định dạng Email – máy chủ phải kiểm tra lại.** API `POST /api/accounts` gọi được trực tiếp, bỏ qua biểu mẫu (giống nhánh vai trò không hợp lệ ở trên). Nếu hàm nhận Email sai định dạng (thiếu `@`, thiếu tên miền, có khoảng trắng ở giữa, hoặc có `..`) thì tài khoản được lưu với Email không dùng được. Vì vậy hàm `createAccount` thiếu kiểm tra này là một lỗi: ca UT_UC1.5_07 (dữ liệu TC_UC1.5_05) phát hiện **BUG_UC1.5_01**; các ca TC_UC1.5_06, 19, 20 thuộc cùng luật (R5) nên không viết thêm ca đơn vị.
- **Độ dài Email ≤ 255 – chỉ biểu mẫu kiểm tra** *(giả định)*. Giới hạn này trùng độ dài cột Email trong CSDL, nên khi bị vượt qua thì chính CSDL từ chối lưu, không có dữ liệu sai được ghi. Do đó không đòi hàm kiểm tra lại, và các ca biên TC_UC1.5_07, 14, 15 không có ca đơn vị.
- **Nhân sự đã thôi việc & trùng `username` theo `staffCode` (X2/RB4):** hàm `createAccount` chưa kiểm tra `employee.workStatus === "terminated"` (UT_UC1.5_08, dữ liệu TC_UC1.5_21 → **BUG_UC1.5_02**) và chưa đối chiếu `staffCode` viết thường với `username` tài khoản đã có (UT_UC1.5_09, dữ liệu TC_UC1.5_22 → **BUG_UC1.5_03**).

Các ca hộp đen về trường bắt buộc, Hủy và gửi email (TC_UC1.5_01–04, 12) không có ca đơn vị riêng vì các kiểm tra đó do biểu mẫu và dịch vụ gửi thư đảm nhận, không nằm trong hàm `createAccount`.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số `data`) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.5_01 | WB_UC1.5_01 (P1) | TC_UC1.5_13 | `email` = `long.dv@tlu.edu.vn`, `employeeId` = `e-cb010`, `roleCode` = `EMPLOYEE` | `findUserByEmail` → `undefined`; `findEmployee` → hồ sơ `CB010` (`userId: null`); `findRole` → `EMPLOYEE`; `insertUser` → `{ id: "u-new", username: "cb010" }` | Trả về `{ username: "cb010", message: "Tạo tài khoản thành công" }`; `linkEmployee(e-cb010, u-new)` được gọi | Đạt |
| UT_UC1.5_02 | WB_UC1.5_02 (P2) | TC_UC1.5_08 | `email` = `binh.tt@tlu.edu.vn`, `employeeId` = `e-cb010`, `roleCode` = `EMPLOYEE` | `findUserByEmail` → tài khoản `cb002` | Lỗi "Email đã tồn tại"; `insertUser` không được gọi | Đạt |
| UT_UC1.5_03 | WB_UC1.5_03 (P3, 6a Đ) | TC_UC1.5_10 | `email` = `long.dv@tlu.edu.vn`, `employeeId` = `e-cb998`, `roleCode` = `EMPLOYEE` | `findUserByEmail` → `undefined`; `findEmployee` → `undefined` | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"; `insertUser` không được gọi | Đạt |
| UT_UC1.5_04 | WB_UC1.5_04 (P3, 6b Đ) | TC_UC1.5_11 | `email` = `long.dv@tlu.edu.vn`, `employeeId` = `e-cb004`, `roleCode` = `EMPLOYEE` | `findUserByEmail` → `undefined`; `findEmployee` → hồ sơ `CB004` (`userId: "u-cb004"`) | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"; `insertUser` không được gọi | Đạt |
| UT_UC1.5_05 | WB_UC1.5_05 (P4) | – (bổ sung từ hộp trắng: vai trò ngoài danh sách không chọn được trên giao diện) | `email` = `long.dv@tlu.edu.vn`, `employeeId` = `e-cb010`, `roleCode` = `KHACH` | `findUserByEmail` → `undefined`; `findEmployee` → hồ sơ `CB010`; `findRole` → `undefined` | Lỗi "Vai trò không hợp lệ"; `insertUser` không được gọi | Đạt |
| UT_UC1.5_06 | WB_UC1.5_06 (P2, dữ liệu 2) | TC_UC1.5_09 | `email` = `Binh.TT@tlu.edu.vn`, `employeeId` = `e-cb010`, `roleCode` = `EMPLOYEE` | `findUserByEmail("binh.tt@tlu.edu.vn")` → tài khoản `cb002` | Lỗi "Email đã tồn tại"; `findUserByEmail` nhận `binh.tt@tlu.edu.vn`; `linkEmployee` không được gọi | Đạt |
| UT_UC1.5_07 | – (đặc tả X1: định dạng Email) | TC_UC1.5_05 | `email` = `long.dvtlu.edu.vn` (thiếu `@`), `employeeId` = `e-cb010`, `roleCode` = `EMPLOYEE` | Như UT_UC1.5_01 | Lỗi "Email không đúng định dạng" | **Không đạt** – `promise resolved "{ username: 'cb010', …(1) }" instead of rejecting` |
| UT_UC1.5_08 | – (đặc tả X2/RB4: đã thôi việc) | TC_UC1.5_21 | `email` = `long.dv@tlu.edu.vn`, `employeeId` = `e-cb108`, `roleCode` = `EMPLOYEE` | `findUserByEmail` → `undefined`; `findEmployee` → `HS_NGHI` (`workStatus: "terminated"`, `userId: null`) | Lỗi "Không thể tạo tài khoản cho nhân sự đã thôi việc" | **Không đạt** – `promise resolved "{ username: 'cb2025108', …(1) }" instead of rejecting` |
| UT_UC1.5_09 | – (đặc tả X2/RB4: trùng `username`) | TC_UC1.5_22 | `email` = `long.dv@tlu.edu.vn`, `employeeId` = `e-cb016`, `roleCode` = `EMPLOYEE` | `findUserByEmail` → `undefined`; `findEmployee` → `HS_CB016` (`staffCode: "CB016"`, `userId: null`); thiếu bước tra trùng `username = "cb016"` | Lỗi "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác" | **Không đạt** – `promise resolved "{ username: 'cb016', …(1) }" instead of rejecting` |

**d) Mã kiểm thử**

```ts
describe("createAccount – UC 1.5 Thêm mới tài khoản người dùng", () => {
  test("UT_UC1.5_01 Test_CreateAccount_DuLieuHopLe_TaoVaLienKetHoSo", async () => {
    // Dữ liệu: TC_UC1.5_13
    givenAccountData();

    const res = await createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" });

    expect(res).toEqual({ username: "cb010", message: "Tạo tài khoản thành công" });
    expect(db.linkEmployee).toHaveBeenCalledWith(HS_CB010.id, "u-new");
  });

  test("UT_UC1.5_02 Test_CreateAccount_EmailDaTonTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.5_08
    givenAccountData();

    await expect(createAccount({ email: "binh.tt@tlu.edu.vn", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" }))
      .rejects.toThrow("Email đã tồn tại");
    expect(db.insertUser).not.toHaveBeenCalled();
  });

  test("UT_UC1.5_03 Test_CreateAccount_HoSoKhongTonTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.5_10
    givenAccountData();

    await expect(createAccount({ email: "long.dv@tlu.edu.vn", employeeId: "e-cb998", roleCode: "EMPLOYEE" }))
      .rejects.toThrow("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác");
    expect(db.insertUser).not.toHaveBeenCalled();
  });

  test("UT_UC1.5_04 Test_CreateAccount_HoSoDaCoTaiKhoan_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.5_11
    givenAccountData();

    await expect(createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_CB004.id, roleCode: "EMPLOYEE" }))
      .rejects.toThrow("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác");
    expect(db.insertUser).not.toHaveBeenCalled();
  });

  test("UT_UC1.5_05 Test_CreateAccount_VaiTroKhongHopLe_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.5_05): giao diện chỉ cho chọn 4 vai trò có sẵn
    givenAccountData();

    await expect(createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_CB010.id, roleCode: "KHACH" }))
      .rejects.toThrow("Vai trò không hợp lệ");
    expect(db.insertUser).not.toHaveBeenCalled();
  });

  test("UT_UC1.5_06 Test_CreateAccount_EmailKhacHoaThuong_VanBaoTrung", async () => {
    // Dữ liệu: TC_UC1.5_09
    givenAccountData();

    await expect(createAccount({ email: "Binh.TT@tlu.edu.vn", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" }))
      .rejects.toThrow("Email đã tồn tại");
    expect(db.findUserByEmail, "email phải được chuẩn hóa về chữ thường").toHaveBeenCalledWith("binh.tt@tlu.edu.vn");
    expect(db.linkEmployee).not.toHaveBeenCalled();
  });

  // Các ca dưới thiết kế theo đặc tả UC 1.5 (không có trong bộ ca hộp trắng).
  test("UT_UC1.5_07 Test_CreateAccount_EmailSaiDinhDang_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.5_05
    givenAccountData();

    await expect(createAccount({ email: "long.dvtlu.edu.vn", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" }),
      "đặc tả X1: email phải có dạng tên@tên-miền").rejects.toThrow("Email không đúng định dạng");
  });

  test("UT_UC1.5_08 Test_CreateAccount_HoSoDaThoiViec_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.5_21
    givenAccountData();

    await expect(createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_NGHI.id, roleCode: "EMPLOYEE" }),
      "đặc tả X2/RB4: không cấp tài khoản cho nhân sự đã thôi việc")
      .rejects.toThrow("Không thể tạo tài khoản cho nhân sự đã thôi việc");
  });

  test("UT_UC1.5_09 Test_CreateAccount_TrungTenDangNhap_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.5_22
    givenAccountData();

    await expect(createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_CB016.id, roleCode: "EMPLOYEE" }),
      "đặc tả X2/RB4: tên đăng nhập (staffCode) không được trùng tài khoản khác")
      .rejects.toThrow("Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác");
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenAccountData()` cài cả 4 stub `findUserByEmail`, `findEmployee`, `findRole`, `insertUser` theo "CSDL giả" ở trên. Mọi test dùng chung lệnh này; giá trị mỗi stub trả về trong từng ca được quyết định bởi cột *Đầu vào* (email nào, hồ sơ nào, vai trò nào).
- **Act** (thực hiện) ← cột *Đầu vào* (lấy từ ca hộp đen ghi trong chú thích `// Dữ liệu: …`): gọi `createAccount({ email, employeeId, roleCode })` với đúng bộ giá trị của ca; hồ sơ được tham chiếu qua hằng `HS_CB010.id`, `HS_CB004.id`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: giá trị trả về kiểm tra bằng `expect(res).toEqual(...)`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc có / không ghi CSDL kiểm tra bằng `toHaveBeenCalledWith(...)` / `not.toHaveBeenCalled()` trên `insertUser`, `linkEmployee`; tham số câu 2 nhận được kiểm tra bằng `expect(db.findUserByEmail).toHaveBeenCalledWith("binh.tt@tlu.edu.vn")`.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.5_01 | Dữ liệu TC_UC1.5_13: `givenAccountData()`; email mới → câu 3 Sai; `HS_CB010` (`userId: null`) → câu 6 Sai; `EMPLOYEE` → câu 9 Sai | `createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" })` | `res` bằng `{ username: "cb010", message: "Tạo tài khoản thành công" }`; `linkEmployee` được gọi với `(HS_CB010.id, "u-new")` (câu 11, 12 đã chạy) |
| UT_UC1.5_02 | Dữ liệu TC_UC1.5_08: `binh.tt@tlu.edu.vn` đã có → câu 3 Đúng | `createAccount({ email: "binh.tt@tlu.edu.vn", … })` | `rejects.toThrow` đúng thông báo câu 4; `insertUser` không được gọi |
| UT_UC1.5_03 | Dữ liệu TC_UC1.5_10: `employeeId` = `"e-cb998"` → `findEmployee` trả `undefined` → 6a Đúng | `createAccount({ …, employeeId: "e-cb998", … })` | `rejects.toThrow` đúng thông báo câu 7; `insertUser` không được gọi |
| UT_UC1.5_04 | Dữ liệu TC_UC1.5_11: `HS_CB004` (`userId: "u-cb004"`) → 6a Sai, 6b Đúng | `createAccount({ …, employeeId: HS_CB004.id, … })` | Như UT_UC1.5_03 |
| UT_UC1.5_05 | Bổ sung từ hộp trắng: `roleCode` = `"KHACH"` → `findRole` trả `undefined` → câu 9 Đúng | `createAccount({ …, employeeId: HS_CB010.id, roleCode: "KHACH" })` | `rejects.toThrow` đúng thông báo câu 10; `insertUser` không được gọi |
| UT_UC1.5_06 | Dữ liệu TC_UC1.5_09: `"Binh.TT@tlu.edu.vn"` → sau câu 1 thành `binh.tt@tlu.edu.vn` → câu 3 Đúng | `createAccount({ email: "Binh.TT@tlu.edu.vn", employeeId: HS_CB010.id, … })` | `rejects.toThrow("Email đã tồn tại")`; `findUserByEmail` được gọi với `"binh.tt@tlu.edu.vn"`; `linkEmployee` không được gọi |
| UT_UC1.5_07 | Dữ liệu TC_UC1.5_05: Email `"long.dvtlu.edu.vn"` (hợp lệ theo mã, sai định dạng theo đặc tả X1) | `createAccount({ email: "long.dvtlu.edu.vn", … })` | `rejects.toThrow("Email không đúng định dạng")` |
| UT_UC1.5_08 | Dữ liệu TC_UC1.5_21: `HS_NGHI` (`workStatus: "terminated"`, `userId: null`) | `createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_NGHI.id, … })` | `rejects.toThrow("Không thể tạo tài khoản cho nhân sự đã thôi việc")` |
| UT_UC1.5_09 | Dữ liệu TC_UC1.5_22: `HS_CB016` (`staffCode: "CB016"`, `userId: null`) | `createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_CB016.id, … })` | `rejects.toThrow("Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác")` |

Các ca UT_UC1.5_07, UT_UC1.5_08, UT_UC1.5_09 được thiết kế theo đặc tả UC 1.5 (ràng buộc định dạng của X1 và trạng thái / tên đăng nhập của X2), không có trong bộ ca hộp trắng.

---

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.6: GHI NHẬN ĐÁNH GIÁ CHO NHÂN SỰ

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `createEvaluation(employeeId, data, actorUserId)`; mã kiểm thử nằm trong khối `describe("createEvaluation …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function createEvaluation(employeeId, data, actorUserId) {
  const employee = await db.findEmployeeById(employeeId);                  // 1
  if (!employee)                                                           // 2
    throw new Error("Không tìm thấy nhân sự");                             // 3
  if (employee.workStatus === "terminated")                                // 4
    throw new Error("Không thể ghi nhận đánh giá cho nhân sự đã thôi việc."); // 5
  if (data.evalType === "REWARD" && (!data.rewardName || !data.decisionNo)) // 6
    throw new Error("Thiếu thông tin khen thưởng bắt buộc");               // 7
  if (data.evalType === "DISCIPLINE" && (!data.disciplineName || !data.reason)) // 8
    throw new Error("Thiếu thông tin kỷ luật bắt buộc");                 // 9
  if (data.decisionOn > db.today())                                        // 10
    throw new Error("Ngày quyết định không được sau ngày hiện tại");       // 11
  if (data.evalType === "REWARD") {                                        // 12
    const year = data.decisionOn.slice(0, 4);                              // 13
    const dup = await db.findEvaluationByDecision(employeeId, data.decisionNo, year); // 14
    if (dup)                                                               // 15
      throw new Error(`Số quyết định "${data.decisionNo}" đã tồn tại trong năm ${year}. Vui lòng sử dụng số quyết định khác.`); // 16
  }
  const saved = await db.insertEvaluation(employeeId, data);               // 17
  await db.insertAuditLog(actorUserId, "CREATE", saved.id);                // 18
  return {
    id: saved.id,
    evalType: data.evalType,
    message: data.evalType === "REWARD" ? "Ghi nhận khen thưởng thành công" : "Ghi nhận kỷ luật thành công",
  };                                                                       // 19
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm 3 tham số (`employeeId`, `data`, `actorUserId`) và giá trị stub trả về từ `db.today()` (`"2026-10-09"`), `db.findEmployeeById` (`HS_CB001` đang công tác, `HS_NGHI` đã thôi việc), `db.findEvaluationByDecision` (trùng số `"099/QĐ-KT-2026"` của `CB2026001` trong năm `"2026"`) và `db.insertEvaluation`. *Đầu ra của đơn vị* là kết quả `return` ở câu 19 hoặc lỗi `throw` ở câu 3, 5, 7, 9, 11, 16 cùng tác dụng phụ gọi `db.insertAuditLog`.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 2 `if (!employee)` | Đ / S | `e-999` (`undefined`) vs `HS_CB001` | Lỗi "Không tìm thấy nhân sự"; `insertEvaluation` không gọi | UT_03 / UT_01 |
| Câu 4 `terminated` | Đ / S | `HS_NGHI` (`terminated`) vs `HS_CB001` | Lỗi "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." | UT_04 / UT_01 |
| Câu 6 `REWARD` thiếu | Đ / S | `REWARD` thiếu `decisionNo` vs đủ trường | Lỗi "Thiếu thông tin khen thưởng bắt buộc" | UT_05 / UT_01 |
| Câu 8 `DISCIPLINE` thiếu | Đ / S | `DISCIPLINE` thiếu `reason` vs đủ trường | Lỗi "Thiếu thông tin kỷ luật bắt buộc" | UT_06 / UT_02 |
| Câu 10 `decisionOn > today` | Đ / S | `2026-10-10` vs `2026-05-15` | Lỗi "Ngày quyết định không được sau ngày hiện tại" | UT_07 / UT_01 |
| Câu 12 `REWARD` / `DISCIPLINE` | Đ / S | `REWARD` vs `DISCIPLINE` | `DISCIPLINE` không gọi `findEvaluationByDecision` | UT_01, 08, 09 / UT_02 |
| Câu 15 `if (dup)` | Đ / S | `099/QĐ-KT-2026` (năm `2026`) vs số mới hoặc `010/QĐ-KT-2025` | Lỗi trùng số QĐ trong năm `2026` / khác năm vẫn hợp lệ | UT_08 / UT_01, 09 |

*Ca bổ sung theo đặc tả kiểm tra chéo ngữ nghĩa (RB4, RB5):*
- Mã nguồn chưa đối chiếu `decisionOn` với `employee.hiredOn` (**UT_UC1.6_10** từ `TC_UC1.6_10` phát hiện **BUG_UC1.6_01**).
- Mã nguồn chưa kiểm tra rule *Khen thưởng tinh thần không được nhập số tiền thưởng > 0* (**UT_UC1.6_11** từ `TC_UC1.6_21` phát hiện **BUG_UC1.6_02**).

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.6_01 | WB_UC1.6_01 | TC_UC1.6_23 | `HS_CB001`, `STD_REWARD` (`2026-05-15`) | `"Ghi nhận khen thưởng thành công"`, gọi `insertAuditLog` | Đạt |
| UT_UC1.6_02 | WB_UC1.6_02 | TC_UC1.6_14 | `HS_CB001`, `DISCIPLINE` hợp lệ | `"Ghi nhận kỷ luật thành công"`, không gọi `findEvaluationByDecision` | Đạt |
| UT_UC1.6_03 | WB_UC1.6_03 | TC_UC1.6_02 | `"e-999"`, `STD_REWARD` | Lỗi "Không tìm thấy nhân sự" | Đạt |
| UT_UC1.6_04 | WB_UC1.6_04 | TC_UC1.6_03 | `HS_NGHI` (`terminated`), `STD_REWARD` | Lỗi "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." | Đạt |
| UT_UC1.6_05 | WB_UC1.6_05 | TC_UC1.6_17 | `HS_CB001`, `decisionNo = ""` | Lỗi "Thiếu thông tin khen thưởng bắt buộc" | Đạt |
| UT_UC1.6_06 | WB_UC1.6_06 | TC_UC1.6_12 | `HS_CB001`, `DISCIPLINE`, `reason = ""` | Lỗi "Thiếu thông tin kỷ luật bắt buộc" | Đạt |
| UT_UC1.6_07 | WB_UC1.6_07 | TC_UC1.6_11 | `HS_CB001`, `decisionOn = "2026-10-10"` | Lỗi "Ngày quyết định không được sau ngày hiện tại" | Đạt |
| UT_UC1.6_08 | WB_UC1.6_08 | TC_UC1.6_22 | `HS_CB001`, `decisionNo = "099/QĐ-KT-2026"` | Lỗi `Số quyết định "099/QĐ-KT-2026" đã tồn tại trong năm 2026.` | Đạt |
| UT_UC1.6_09 | – (biên năm) | TC_UC1.6_36 | `HS_CB001`, `decisionNo = "010/QĐ-KT-2025"`, `decisionOn = "2026-05-15"` | `"Ghi nhận khen thưởng thành công"` | Đạt |
| UT_UC1.6_10 | – (RB4 cross-field) | TC_UC1.6_10 | `HS_CB001` (`hiredOn = 2020-09-01`), `decisionOn = "2020-08-31"` | Lỗi "Ngày quyết định không được trước ngày tuyển dụng của nhân sự" | **Không đạt** – `promise resolved ...` |
| UT_UC1.6_11 | – (RB5 cross-field) | TC_UC1.6_21 | `HS_CB001`, `rewardType = "Khen thưởng tinh thần"`, `rewardAmount = "500000"` | Lỗi "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0" | **Không đạt** – `promise resolved ...` |

**d) Mã kiểm thử**

```ts
describe("createEvaluation – UC 1.6 Ghi nhận đánh giá cho nhân sự", () => {
  test("UT_UC1.6_01 Test_CreateEvaluation_KhenThuongHopLe_LuuVaGhiLog", async () => {
    // Dữ liệu: TC_UC1.6_23
    givenEvaluationData();
    const res = await createEvaluation(HS_CB001.id, STD_REWARD, ACTOR);
    expect(res).toEqual({ id: "ev-new", evalType: "REWARD", message: "Ghi nhận khen thưởng thành công" });
    expect(db.insertAuditLog).toHaveBeenCalledWith(ACTOR, "CREATE", "ev-new");
  });

  test("UT_UC1.6_02 Test_CreateEvaluation_KyLuatHopLe_KhongTraTrungSoQD", async () => {
    // Dữ liệu: TC_UC1.6_14
    givenEvaluationData();
    const res = await createEvaluation(HS_CB001.id, {
      evalType: "DISCIPLINE", disciplineName: "Vi phạm quy chế", reason: "Đi muộn nhiều lần", decisionOn: "2026-05-15",
    }, ACTOR);
    expect(res).toEqual({ id: "ev-new", evalType: "DISCIPLINE", message: "Ghi nhận kỷ luật thành công" });
    expect(db.findEvaluationByDecision).not.toHaveBeenCalled();
  });

  test("UT_UC1.6_03 Test_CreateEvaluation_NhanSuKhongTonTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.6_02
    givenEvaluationData();
    await expect(createEvaluation("e-999", STD_REWARD, ACTOR)).rejects.toThrow("Không tìm thấy nhân sự");
    expect(db.insertEvaluation).not.toHaveBeenCalled();
  });

  test("UT_UC1.6_04 Test_CreateEvaluation_NhanSuDaThoiViec_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.6_03
    givenEvaluationData();
    await expect(createEvaluation(HS_NGHI.id, STD_REWARD, ACTOR))
      .rejects.toThrow("Không thể ghi nhận đánh giá cho nhân sự đã thôi việc.");
  });

  test("UT_UC1.6_05 Test_CreateEvaluation_KhenThuongThieuSoQD_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.6_17
    givenEvaluationData();
    await expect(createEvaluation(HS_CB001.id, { ...STD_REWARD, decisionNo: "" }, ACTOR))
      .rejects.toThrow("Thiếu thông tin khen thưởng bắt buộc");
  });

  test("UT_UC1.6_06 Test_CreateEvaluation_KyLuatThieuLyDo_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.6_12
    givenEvaluationData();
    await expect(createEvaluation(HS_CB001.id, {
      evalType: "DISCIPLINE", disciplineName: "Vi phạm quy chế", reason: "", decisionOn: "2026-05-15",
    }, ACTOR)).rejects.toThrow("Thiếu thông tin kỷ luật bắt buộc");
  });

  test("UT_UC1.6_07 Test_CreateEvaluation_NgayQDSauHomNay_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.6_11
    givenEvaluationData();
    await expect(createEvaluation(HS_CB001.id, { ...STD_REWARD, decisionOn: "2026-10-10" }, ACTOR))
      .rejects.toThrow("Ngày quyết định không được sau ngày hiện tại");
  });

  test("UT_UC1.6_08 Test_CreateEvaluation_TrungSoQDCungNam_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.6_22
    givenEvaluationData();
    await expect(createEvaluation(HS_CB001.id, { ...STD_REWARD, decisionNo: "099/QĐ-KT-2026" }, ACTOR))
      .rejects.toThrow('Số quyết định "099/QĐ-KT-2026" đã tồn tại trong năm 2026.');
  });

  test("UT_UC1.6_09 Test_CreateEvaluation_TrungSoQDKhacNam_VanHopLe", async () => {
    // Dữ liệu: TC_UC1.6_36
    givenEvaluationData();
    const res = await createEvaluation(HS_CB001.id, { ...STD_REWARD, decisionNo: "010/QĐ-KT-2025", decisionOn: "2026-05-15" }, ACTOR);
    expect(res.message).toBe("Ghi nhận khen thưởng thành công");
  });

  // 2 ca dưới thiết kế theo đặc tả semantic cross-field UC 1.6 (phát hiện BUG_UC1.6_01, BUG_UC1.6_02)
  test("UT_UC1.6_10 Test_CreateEvaluation_NgayQDTruocNgayTuyenDung_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.6_10
    givenEvaluationData();
    await expect(createEvaluation(HS_CB001.id, { ...STD_REWARD, decisionOn: "2020-08-31" }, ACTOR),
      "đặc tả RB4: ngày quyết định không được trước ngày tuyển dụng của nhân sự")
      .rejects.toThrow("Ngày quyết định không được trước ngày tuyển dụng của nhân sự");
  });

  test("UT_UC1.6_11 Test_CreateEvaluation_KhenThuongTinhThanCoTien_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.6_21
    givenEvaluationData();
    await expect(createEvaluation(HS_CB001.id, { ...STD_REWARD, rewardType: "Khen thưởng tinh thần", rewardAmount: "500000" }, ACTOR),
      "đặc tả RB5: khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0")
      .rejects.toThrow("Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0");
  });
});
```

**e) Giải thích mã kiểm thử**

- **Arrange:** `givenEvaluationData()` cấu hình `db.today()` trả `"2026-10-09"`, `db.findEmployeeById` trả `HS_CB001` hoặc `HS_NGHI`, `db.findEvaluationByDecision` trả bản ghi trùng khi gặp số quyết định `"099/QĐ-KT-2026"` trong năm `"2026"`.
- **Act:** gọi `createEvaluation(employeeId, data, ACTOR)` ứng với dữ liệu hộp đen từng ca.
- **Assert:** ca hợp lệ kiểm tra kết quả trả về và lời gọi `db.insertAuditLog(ACTOR, "CREATE", "ev-new")` (hoặc `not.toHaveBeenCalled()` với `findEvaluationByDecision` ở kỷ luật); ca lỗi kiểm tra `rejects.toThrow(...)` đúng thông báo đặc tả; `UT_UC1.6_10` và `UT_UC1.6_11` kiểm tra 2 ràng buộc chéo ngữ nghĩa RB4, RB5 nên phát hiện lỗi thiếu kiểm tra trong mã.

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.7: BỔ NHIỆM VÀ ĐIỀU CHUYỂN NHÂN SỰ CHO ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `appointEmployee(orgUnitId, data, userId)`; mã kiểm thử nằm trong khối `describe("appointEmployee …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function appointEmployee(orgUnitId, data, userId) {
  const unit = await db.findOrgUnit(orgUnitId);                                // 1
  if (!unit || unit.status !== "active")                                       // 2
    throw new Error("Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm"); // 3
  if (data.startedOn < db.today())                                             // 4
    throw new Error("Ngày bắt đầu không được ở trong quá khứ");                // 5
  const employee = await db.findEmployeeById(data.employeeId);                 // 6
  if (!employee || employee.workStatus === "terminated")                       // 7
    throw new Error("Nhân sự đã thôi việc, không thể bổ nhiệm");               // 8
  if (employee.contractStatus !== "valid" && employee.contractStatus !== "renewal_wait") // 9
    throw new Error("Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"); // 10
  const active = await db.findActiveAssignments(data.employeeId);              // 11
  if (active.some((a) => a.orgUnitId === orgUnitId))                           // 12
    throw new Error("Nhân sự đã được bổ nhiệm tại đơn vị này");                // 13
  if (data.sourceOrgUnitId) {                                                  // 14
    if (data.sourceOrgUnitId === orgUnitId || !active.some((a) => a.orgUnitId === data.sourceOrgUnitId)) // 15
      throw new Error("Nhân sự không đang công tác tại đơn vị nguồn đã chọn"); // 16
    await db.endAssignment(data.employeeId, data.sourceOrgUnitId, data.startedOn); // 17
  } else if (employee.workStatus !== "pending" || active.length > 0) {         // 18
    throw new Error("Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"); // 19
  }
  const created = await db.insertAssignment(orgUnitId, data, userId);          // 20
  await db.updateEmployeeUnit(data.employeeId, orgUnitId, data.positionTitle); // 21
  return { id: created.id, message: "Bổ nhiệm thành công" };                   // 22
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào:* `orgUnitId`, `data` (`employeeId`, `sourceOrgUnitId`, `positionTitle`, `startedOn`), `userId` và stub `db.findOrgUnit`, `db.today` (`"2026-10-09"`), `db.findEmployeeById`, `db.findActiveAssignments`. *Đầu ra:* trả về `{ id, message: "Bổ nhiệm thành công" }` kèm đóng phân công cũ (`db.endAssignment` khi điều chuyển) và cập nhật đơn vị (`db.updateEmployeeUnit`), hoặc ném 7 thông báo lỗi theo câu 3, 5, 8, 10, 13, 16, 19.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào chính | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 2 `unit.status !== "active"` | Đ / S | `TT_GIAI_THE` vs `KHOA_CNTT` | Lỗi đơn vị không còn hoạt động | UT_03 / UT_01 |
| Câu 4 `startedOn < today` | Đ / S | `2026-10-08` vs `2027-05-20` | Lỗi ngày bắt đầu ở quá khứ | UT_04 / UT_01 |
| Câu 7 `terminated` | Đ / S | `HS_NGHI` vs `HS_CB010` | Lỗi nhân sự đã thôi việc | UT_05 / UT_01 |
| Câu 9 `contractStatus` (`&&`) | `valid` / `renewal_wait` / `none` | `HS_CB010` / `HS_CB012` / `HS_CB015` | `valid` và `renewal_wait` thành công; `none` báo lỗi | UT_01, 07, 06 |
| Câu 12 trùng đơn vị đích | Đ / S | `HS_CB001` vào `KHOA_CNTT` | Lỗi đã bổ nhiệm tại đơn vị này | UT_08 / UT_01 |
| Câu 14 + 15 Điều chuyển | Đ / S | `HS_CB011` từ `PHONG_TB` vs `KHOA_CNTT` | Thành công gọi `endAssignment` / Lỗi sai nguồn | UT_02 / UT_09 |
| Câu 14 + 18 Chờ xét | Đ / S | `HS_CB011` (`working`) vs `HS_CB010` (`pending`) | Lỗi chọn sai mode / Thành công không gọi `endAssignment` | UT_10 / UT_01 |

*Ca bổ sung theo đặc tả kiểm tra chéo ngữ nghĩa (RB5):*
- Chưa kiểm tra `startedOn >= unit.foundedOn` (**UT_UC1.7_11** từ `TC_UC1.7_14` phát hiện **BUG_UC1.7_01**).
- Chưa kiểm tra đơn vị đã có người giữ chức vụ trưởng duy nhất (**UT_UC1.7_12** từ `TC_UC1.7_16` phát hiện **BUG_UC1.7_02**).

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.7_01 | WB_UC1.7_01 | TC_UC1.7_17 | `KHOA_CNTT`, `HS_CB010` (chờ xét, `valid`), `2027-05-20` | `"Bổ nhiệm thành công"`, không gọi `endAssignment` | Đạt |
| UT_UC1.7_02 | WB_UC1.7_02 | TC_UC1.7_23 | `KHOA_CNTT`, `HS_CB011`, nguồn `PHONG_TB`, `2026-10-15` | `"Bổ nhiệm thành công"`, gọi `endAssignment` | Đạt |
| UT_UC1.7_03 | WB_UC1.7_03 | TC_UC1.7_01 | `TT_GIAI_THE`, `HS_CB010` | Lỗi đơn vị không còn hoạt động | Đạt |
| UT_UC1.7_04 | WB_UC1.7_04 | TC_UC1.7_09 | `KHOA_CNTT`, `HS_CB010`, `startedOn = 2026-10-08` | Lỗi ngày bắt đầu ở quá khứ | Đạt |
| UT_UC1.7_05 | WB_UC1.7_05 | TC_UC1.7_10 | `KHOA_CNTT`, `HS_NGHI` (`terminated`) | Lỗi nhân sự đã thôi việc | Đạt |
| UT_UC1.7_06 | WB_UC1.7_06 | TC_UC1.7_11 | `KHOA_CNTT`, `HS_CB015` (`none`) | Lỗi chưa có hợp đồng hiệu lực | Đạt |
| UT_UC1.7_07 | WB_UC1.7_12 | TC_UC1.7_22 | `KHOA_CNTT`, `HS_CB012` (`renewal_wait`), `Trưởng khoa` | `"Bổ nhiệm thành công"` | Đạt |
| UT_UC1.7_08 | WB_UC1.7_07 | TC_UC1.7_12 | `KHOA_CNTT`, `HS_CB001` (đang ở `KHOA_CNTT`) | Lỗi đã bổ nhiệm tại đơn vị này | Đạt |
| UT_UC1.7_09 | WB_UC1.7_08, 13 | TC_UC1.7_05 | `KHOA_CNTT`, `HS_CB011`, nguồn `KHOA_CNTT` | Lỗi không đang công tác tại đơn vị nguồn | Đạt |
| UT_UC1.7_10 | WB_UC1.7_09 | TC_UC1.7_13 | `KHOA_CNTT`, `HS_CB011` (`working`), mode Chờ xét | Lỗi vui lòng chọn hình thức điều chuyển | Đạt |
| UT_UC1.7_11 | – (RB5 cross-field) | TC_UC1.7_14 | `DON_VI_MOI` (`foundedOn = 2026-10-15`), `startedOn = 2026-10-10` | Lỗi ngày bắt đầu trước ngày thành lập đơn vị | **Không đạt** – `promise resolved ...` |
| UT_UC1.7_12 | – (RB5 cross-field) | TC_UC1.7_16 | `KHOA_CO_KHI` (đã có `Trưởng khoa`), bổ nhiệm `Trưởng khoa` | Lỗi đơn vị đã có người giữ chức vụ trưởng | **Không đạt** – `promise resolved ...` |

**d) Mã kiểm thử**

```ts
describe("appointEmployee – UC 1.7 Bổ nhiệm và điều chuyển nhân sự", () => {
  test("UT_UC1.7_01 Test_AppointEmployee_BoNhiemMoiHopLe_ThanhCong", async () => {
    // Dữ liệu: TC_UC1.7_17
    givenAssignmentData();
    const res = await appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_CB010.id, positionTitle: "Không chức vụ", startedOn: "2027-05-20",
    }, ACTOR);
    expect(res).toEqual({ id: "as-new", message: "Bổ nhiệm thành công" });
    expect(db.endAssignment).not.toHaveBeenCalled();
    expect(db.updateEmployeeUnit).toHaveBeenCalledWith(HS_CB010.id, KHOA_CNTT.id, "Không chức vụ");
  });

  test("UT_UC1.7_02 Test_AppointEmployee_DieuChuyenHopLe_DongBoNhiemCu", async () => {
    // Dữ liệu: TC_UC1.7_23
    givenAssignmentData();
    const res = await appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_CB011.id, sourceOrgUnitId: PHONG_TB.id, positionTitle: "Giảng viên", startedOn: "2026-10-15",
    }, ACTOR);
    expect(res).toEqual({ id: "as-new", message: "Bổ nhiệm thành công" });
    expect(db.endAssignment).toHaveBeenCalledWith(HS_CB011.id, PHONG_TB.id, "2026-10-15");
  });

  test("UT_UC1.7_03 Test_AppointEmployee_DonViDaGiaiThe_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_01
    givenAssignmentData();
    await expect(appointEmployee(TT_GIAI_THE.id, {
      employeeId: HS_CB010.id, positionTitle: "Không chức vụ", startedOn: "2027-05-20",
    }, ACTOR)).rejects.toThrow("Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm");
  });

  test("UT_UC1.7_04 Test_AppointEmployee_NgayBatDauQuaKhu_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_09
    givenAssignmentData();
    await expect(appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_CB010.id, positionTitle: "Không chức vụ", startedOn: "2026-10-08",
    }, ACTOR)).rejects.toThrow("Ngày bắt đầu không được ở trong quá khứ");
  });

  test("UT_UC1.7_05 Test_AppointEmployee_NhanSuDaThoiViec_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_10
    givenAssignmentData();
    await expect(appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_NGHI.id, positionTitle: "Không chức vụ", startedOn: "2027-05-20",
    }, ACTOR)).rejects.toThrow("Nhân sự đã thôi việc, không thể bổ nhiệm");
  });

  test("UT_UC1.7_06 Test_AppointEmployee_NhanSuChuaHopDong_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_11
    givenAssignmentData();
    await expect(appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_CB015.id, positionTitle: "Không chức vụ", startedOn: "2027-05-20",
    }, ACTOR)).rejects.toThrow("Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm");
  });

  test("UT_UC1.7_07 Test_AppointEmployee_HopDongChoGiaHan_VanHopLe", async () => {
    // Dữ liệu: TC_UC1.7_22
    givenAssignmentData();
    const res = await appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_CB012.id, positionTitle: "Trưởng khoa", startedOn: "2026-10-15",
    }, ACTOR);
    expect(res.message).toBe("Bổ nhiệm thành công");
  });

  test("UT_UC1.7_08 Test_AppointEmployee_DaBoNhiemTaiDonViDich_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_12
    givenAssignmentData();
    await expect(appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_CB001.id, positionTitle: "Không chức vụ", startedOn: "2027-05-20",
    }, ACTOR)).rejects.toThrow("Nhân sự đã được bổ nhiệm tại đơn vị này");
  });

  test("UT_UC1.7_09 Test_AppointEmployee_DieuChuyenSaiDonViNguon_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_05
    givenAssignmentData();
    await expect(appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_CB011.id, sourceOrgUnitId: KHOA_CNTT.id, positionTitle: "Giảng viên", startedOn: "2026-10-15",
    }, ACTOR)).rejects.toThrow("Nhân sự không đang công tác tại đơn vị nguồn đã chọn");
  });

  test("UT_UC1.7_10 Test_AppointEmployee_NhanSuDangCongTacChonModeChoXet_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_13
    givenAssignmentData();
    await expect(appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_CB011.id, positionTitle: "Không chức vụ", startedOn: "2026-10-15",
    }, ACTOR)).rejects.toThrow("Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển");
  });

  // 2 ca dưới thiết kế theo đặc tả semantic cross-field UC 1.7 (phát hiện BUG_UC1.7_01, BUG_UC1.7_02)
  test("UT_UC1.7_11 Test_AppointEmployee_NgayBatDauTruocNgayThanhLapDonVi_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_14
    givenAssignmentData();
    await expect(appointEmployee(DON_VI_MOI.id, {
      employeeId: HS_CB010.id, positionTitle: "Không chức vụ", startedOn: "2026-10-10",
    }, ACTOR), "đặc tả RB5: ngày bắt đầu không được trước ngày thành lập đơn vị")
      .rejects.toThrow("Ngày bắt đầu không được trước ngày thành lập đơn vị");
  });

  test("UT_UC1.7_12 Test_AppointEmployee_DonViDaCoTruongKhoa_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_16
    givenAssignmentData();
    await expect(appointEmployee(KHOA_CO_KHI.id, {
      employeeId: HS_CB010.id, positionTitle: "Trưởng khoa", startedOn: "2027-05-20",
    }, ACTOR), "đặc tả RB5: đơn vị đã có người giữ chức vụ trưởng")
      .rejects.toThrow("Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới");
  });
});
```

**e) Giải thích mã kiểm thử**

- **Arrange:** `givenAssignmentData()` thiết lập 5 đơn vị (`KHOA_CNTT`, `KHOA_CO_KHI`, `PHONG_TB`, `DON_VI_MOI`, `TT_GIAI_THE`), 6 nhân sự với các trạng thái công tác/hợp đồng khác nhau và lịch sử phân công đang hoạt động (`HS_CB001` tại `KHOA_CNTT`, `HS_CB011` tại `PHONG_TB`).
- **Act:** gọi `appointEmployee(orgUnitId, data, ACTOR)`.
- **Assert:** kiểm tra `"Bổ nhiệm thành công"` cùng `db.updateEmployeeUnit` / `db.endAssignment` ở các ca thành công; kiểm tra `rejects.toThrow(...)` ở các ca lỗi; `UT_UC1.7_11` và `UT_UC1.7_12` phát hiện 2 lỗi kiểm tra chéo ngữ nghĩa RB5 trong mã rút gọn.

---

### KIỂM THỬ ĐƠN VỊ - KẾT QUẢ CỦA NGUYỄN HỒNG PHÚC

**a) Kết quả chạy** – lệnh `npx vitest run tests/auth.test.ts --reporter=verbose`

```text
 ✓ createAccount – UC 1.5 Thêm mới tài khoản người dùng (9)
   ✓ UT_UC1.5_01 Test_CreateAccount_DuLieuHopLe_TaoVaLienKetHoSo 4ms
   ✓ UT_UC1.5_02 Test_CreateAccount_EmailDaTonTai_BaoLoi 2ms
   ✓ UT_UC1.5_03 Test_CreateAccount_HoSoKhongTonTai_BaoLoi 0ms
   ✓ UT_UC1.5_04 Test_CreateAccount_HoSoDaCoTaiKhoan_BaoLoi 0ms
   ✓ UT_UC1.5_05 Test_CreateAccount_VaiTroKhongHopLe_BaoLoi 0ms
   ✓ UT_UC1.5_06 Test_CreateAccount_EmailKhacHoaThuong_VanBaoTrung 0ms
   × UT_UC1.5_07 Test_CreateAccount_EmailSaiDinhDang_BaoLoi 11ms
     → promise resolved "{ username: 'cb010', …(1) }" instead of rejecting
   × UT_UC1.5_08 Test_CreateAccount_HoSoDaThoiViec_BaoLoi 1ms
     → promise resolved "{ username: 'cb2025108', …(1) }" instead of rejecting
   × UT_UC1.5_09 Test_CreateAccount_TrungTenDangNhap_BaoLoi 1ms
     → promise resolved "{ username: 'cb016', …(1) }" instead of rejecting
 ✓ createEvaluation – UC 1.6 Ghi nhận đánh giá cho nhân sự (11)
   ✓ UT_UC1.6_01 Test_CreateEvaluation_KhenThuongHopLe_LuuVaGhiLog 1ms
   ✓ UT_UC1.6_02 Test_CreateEvaluation_KyLuatHopLe_KhongTraTrungSoQD 0ms
   ✓ UT_UC1.6_03 Test_CreateEvaluation_NhanSuKhongTonTai_BaoLoi 0ms
   ✓ UT_UC1.6_04 Test_CreateEvaluation_NhanSuDaThoiViec_BaoLoi 0ms
   ✓ UT_UC1.6_05 Test_CreateEvaluation_KhenThuongThieuSoQD_BaoLoi 0ms
   ✓ UT_UC1.6_06 Test_CreateEvaluation_KyLuatThieuLyDo_BaoLoi 0ms
   ✓ UT_UC1.6_07 Test_CreateEvaluation_NgayQDSauHomNay_BaoLoi 0ms
   ✓ UT_UC1.6_08 Test_CreateEvaluation_TrungSoQDCungNam_BaoLoi 0ms
   ✓ UT_UC1.6_09 Test_CreateEvaluation_TrungSoQDKhacNam_VanHopLe 0ms
   × UT_UC1.6_10 Test_CreateEvaluation_NgayQDTruocNgayTuyenDung_BaoLoi 1ms
     → promise resolved "{ id: 'ev-new', …(2) }" instead of rejecting
   × UT_UC1.6_11 Test_CreateEvaluation_KhenThuongTinhThanCoTien_BaoLoi 1ms
     → promise resolved "{ id: 'ev-new', …(2) }" instead of rejecting
 ✓ appointEmployee – UC 1.7 Bổ nhiệm và điều chuyển nhân sự (12)
   ✓ UT_UC1.7_01 Test_AppointEmployee_BoNhiemMoiHopLe_ThanhCong 1ms
   ✓ UT_UC1.7_02 Test_AppointEmployee_DieuChuyenHopLe_DongBoNhiemCu 0ms
   ✓ UT_UC1.7_03 Test_AppointEmployee_DonViDaGiaiThe_BaoLoi 0ms
   ✓ UT_UC1.7_04 Test_AppointEmployee_NgayBatDauQuaKhu_BaoLoi 0ms
   ✓ UT_UC1.7_05 Test_AppointEmployee_NhanSuDaThoiViec_BaoLoi 0ms
   ✓ UT_UC1.7_06 Test_AppointEmployee_NhanSuChuaHopDong_BaoLoi 0ms
   ✓ UT_UC1.7_07 Test_AppointEmployee_HopDongChoGiaHan_VanHopLe 0ms
   ✓ UT_UC1.7_08 Test_AppointEmployee_DaBoNhiemTaiDonViDich_BaoLoi 0ms
   ✓ UT_UC1.7_09 Test_AppointEmployee_DieuChuyenSaiDonViNguon_BaoLoi 0ms
   ✓ UT_UC1.7_10 Test_AppointEmployee_NhanSuDangCongTacChonModeChoXet_BaoLoi 0ms
   × UT_UC1.7_11 Test_AppointEmployee_NgayBatDauTruocNgayThanhLapDonVi_BaoLoi 1ms
     → promise resolved "{ id: 'as-new', …(1) }" instead of rejecting
   × UT_UC1.7_12 Test_AppointEmployee_DonViDaCoTruongKhoa_BaoLoi 1ms
     → promise resolved "{ id: 'as-new', …(1) }" instead of rejecting
 Test Files  1 failed (1)
      Tests  7 failed | 25 passed (32)
   Duration  803ms
```

**b) Độ bao phủ** – lệnh `npx vitest run tests/auth.test.ts --coverage`, đo trên `auth.service.ts`

```text
-------------------|---------|----------|---------|-------------------
File               | % Stmts | % Branch | % Funcs | % Lines
-------------------|---------|----------|---------|-------------------
  auth.service.ts  |     100 |      100 |     100 |     100
-------------------|---------|----------|---------|-------------------
```

Công cụ xác nhận bộ test đạt **100% câu lệnh (C1)** và **100% nhánh (C2)** trên cả 3 hàm trong `auth.service.ts`.

**c) Sai khác giữa mã rút gọn và đặc tả**

Các mã lỗi dưới đây ghi nhận hành vi của hàm rút gọn khi chạy với stub; chưa xác nhận lỗi trên HRMS.

| Mã lỗi (ca phát hiện) | Mô tả và nguyên nhân | Đề xuất sửa |
| :--- | :--- | :--- |
| BUG_UC1.5_01<br>(UT_UC1.5_07, dữ liệu TC_UC1.5_05) | Tạo được tài khoản với email **sai định dạng** (`long.dvtlu.edu.vn`, hoặc có khoảng trắng giữa / dấu `..` liên tiếp). *Nguyên nhân:* `createAccount` chưa kiểm tra định dạng email. | Sau câu 1 thêm kiểm tra cấu trúc email (không khoảng trắng, không `..`, không chấm đầu/cuối phần tên hoặc nhãn miền, đúng dạng `tên@tên-miền` đuôi `≥ 2` chữ cái) |
| BUG_UC1.5_02<br>(UT_UC1.5_08, dữ liệu TC_UC1.5_21) | Tạo được tài khoản cho nhân sự **đã thôi việc** (`CB2025108`). *Nguyên nhân:* câu 6 chỉ kiểm tra `!employee \|\| employee.userId`, không kiểm tra `employee.workStatus === "terminated"`. | Sau câu 6 thêm `if (employee.workStatus === "terminated") throw new Error("Không thể tạo tài khoản cho nhân sự đã thôi việc")` |
| BUG_UC1.5_03<br>(UT_UC1.5_09, dữ liệu TC_UC1.5_22) | Tạo được tài khoản ngay cả khi `staffCode` viết thường trùng `username` của tài khoản khác (`CB016`). *Nguyên nhân:* `createAccount` thiếu bước truy vấn `findUserByUsername(employee.staffCode.toLowerCase())` như `accounts.service.ts` của HRMS. | Trước câu 11 thêm kiểm tra trùng `username` theo `staffCode.toLowerCase()`, trùng thì ném lỗi `"Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác"` |
| BUG_UC1.6_01<br>(UT_UC1.6_10, dữ liệu TC_UC1.6_10) | Cho phép ghi nhận quyết định có `decisionOn` (`2020-08-31`) **trước ngày tuyển dụng** `hiredOn` (`2020-09-01`) của nhân sự. *Nguyên nhân:* câu 10 chỉ kiểm tra chặn trên `decisionOn <= today`, bỏ sót chặn dưới `decisionOn >= employee.hiredOn`. | Sau câu 10 thêm `if (data.decisionOn < employee.hiredOn) throw new Error(...)` |
| BUG_UC1.6_02<br>(UT_UC1.6_11, dữ liệu TC_UC1.6_21) | Cho phép lưu **Khen thưởng tinh thần** kèm `rewardAmount = 500000 > 0`. *Nguyên nhân:* `createEvaluation` không kiểm tra chéo giữa `rewardType` và `rewardAmount`. | Kiểm tra nếu `rewardType === "Khen thưởng tinh thần"` và `Number(rewardAmount) > 0` thì báo lỗi |
| BUG_UC1.7_01<br>(UT_UC1.7_11, dữ liệu TC_UC1.7_14) | Cho phép bổ nhiệm ngày bắt đầu (`2026-10-10`) **trước ngày thành lập đơn vị** (`2026-10-15`). *Nguyên nhân:* câu 4 chỉ so `startedOn < today`, không đối chiếu với `unit.foundedOn`. | Sau câu 4 kiểm tra thêm `if (data.startedOn < unit.foundedOn) throw new Error(...)` |
| BUG_UC1.7_02<br>(UT_UC1.7_12, dữ liệu TC_UC1.7_16) | Cho phép bổ nhiệm thêm **Trưởng khoa** vào `Khoa Cơ khí` dù đơn vị đã có Trưởng khoa đương nhiệm. *Nguyên nhân:* `appointEmployee` không truy vấn `db.hasHeadPosition(orgUnitId, data.positionTitle)`. | Kiểm tra chức vụ trưởng duy nhất bằng `db.hasHeadPosition` trước khi chèn phân công |

**Tổng hợp kiểm thử đơn vị – Nguyễn Hồng Phúc (2351170611)**

| Use Case | Đơn vị (hàm) | Số test | Đạt | Không đạt | Bao phủ câu lệnh / nhánh |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1.5 Thêm mới tài khoản người dùng | `createAccount()` | 9 | 6 | 3 | 100% / 100% |
| 1.6 Ghi nhận đánh giá cho nhân sự | `createEvaluation()` | 11 | 9 | 2 | 100% / 100% |
| 1.7 Bổ nhiệm và điều chuyển nhân sự | `appointEmployee()` | 12 | 10 | 2 | 100% / 100% |
| **Tổng** | | **32** | **25** | **7** | |
