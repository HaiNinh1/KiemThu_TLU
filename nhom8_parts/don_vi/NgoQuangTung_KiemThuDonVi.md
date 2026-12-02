**Ngô Quang Tùng – 2351170631**

**Phân hệ: Hồ sơ Nhân sự & Thôi việc**

**Kiểm thử đơn vị (Unit testing)**

*Đơn vị kiểm thử (mã đầy đủ theo đặc tả, không phải backend HRMS):* `searchEmployees()` (UC 1.29), `createEmployee()` (UC 1.31), `terminateEmployee()` (UC 1.33) trong `src/employees/employees.service.ts`. Lớp truy cập CSDL `src/employees/db.ts` được thay bằng stub. Tệp kiểm thử: `tests/employees.test.ts`.

Mã của 3 hàm được **chép nguyên văn từ mục a) của phần kiểm thử hộp trắng** (cùng đánh số câu lệnh). Các hàm kiểm tra thuần trong `src/employees/helpers.ts` (`isValidFullName`, `isValidDate`, `isValidEmail`, `isValidPhone`, `isImageFile`, `isPdfFile`, `missingRequiredOtherField`, `missingForeignField`) dùng bản cài đặt thật theo đặc tả; theo quy ước hộp trắng, mỗi lời gọi chỉ là một câu lệnh và vitest chỉ đo bao phủ trên `*.service.ts`.

Cách dẫn ra bộ test: **mỗi đường đi `WB_UC` / `DF_UC` ở phần hộp trắng ứng với đúng một test**, còn **dữ liệu đầu vào và kết quả mong đợi lấy từ bảng ca kiểm thử hộp đen** (cột *Dữ liệu kiểm thử* và *Kết quả mong đợi*).

*Phần dùng chung của tệp kiểm thử:*

```ts
import { beforeEach, describe, expect, test, vi } from "vitest";
import { db } from "../src/employees/db";
import { createEmployee, searchEmployees, terminateEmployee } from "../src/employees/employees.service";

vi.mock("../src/employees/db");

// Hồ sơ mẫu lấy từ "CSDL mẫu" của bảng ca kiểm thử hộp đen UC 1.29 / UC 1.33.
const AN = { id: "e-101", fullName: "Nguyễn Văn An", staffCode: "CB2025101", orgUnitId: "u-cntt", workStatus: "working", contractStatus: "valid", isManager: true };
const DUC = { id: "e-102", fullName: "Trần Minh Đức", staffCode: "CB2025102", orgUnitId: "u-cntt", workStatus: "working", contractStatus: "renewal", isManager: false };
const CUONG = { id: "e-103", fullName: "Lê Văn Cường", staffCode: "CB2025103", orgUnitId: "u-kt", workStatus: "working", contractStatus: "valid", isManager: false };
const DUNG = { id: "e-104", fullName: "Phạm Thị Dung", staffCode: "CB2025104", orgUnitId: "u-kt", workStatus: "pending", contractStatus: "none", isManager: false };
const HOA = { id: "e-105", fullName: "Nguyễn Thị Hoa", staffCode: "CB2025105", orgUnitId: "u-kt", workStatus: "terminated", contractStatus: "expired", isManager: false };
const LONG = { id: "e-107", fullName: "Lê Hoàng Long", staffCode: "CB2025107", orgUnitId: "u-bmth", workStatus: "working", contractStatus: "valid", isManager: false };
const MAI = { id: "e-108", fullName: "Vũ Thị Mai", staffCode: "CB2025108", orgUnitId: "u-bmth", workStatus: "working", contractStatus: "expired", isManager: false };
const TAT_CA = [AN, DUC, CUONG, DUNG, HOA, LONG, MAI];

// Dữ liệu chuẩn của bảng ca kiểm thử hộp đen UC 1.31.
const HS_STD = {
  fullName: "Lê Hoàng Long",
  dob: "1985-05-15",
  gender: "NAM",
  nationalId: "001085012399",
  email: "long.lh@tlu.edu.vn",
  phone: "0987650001",
  hometown: "Nam Định",
  address: "175 Tây Sơn",
  familyMembers: [{ relation: "Cha", fullName: "Lê Văn Hùng" }],
  bankName: "Vietcombank",
  bankAccount: "0011001234567",
  unionInfo: "26/03/2001",
  portraitFile: "chan_dung.jpg",
  educationLevel: "Thạc sĩ",
  degreePdf: "bang_ths.pdf",
  salaryGrade: "2,34",
  workHistories: [{ workplace: "Trường ĐH Bách khoa Hà Nội", from: "2008-09-01", to: "2012-09-01" }],
  certificates: [{ name: "Chứng chỉ tiếng Anh B2", issuedBy: "British Council", issuedOn: "2024-05-10", expiresOn: "2026-05-10", pdfFile: "cc_b2.pdf" }],
  isForeigner: false,
  orgUnitId: "u-cntt",
};
const FOREIGN_STD = {
  isForeigner: true,
  visaNo: "VN2026777",
  visaExpiry: "2028-06-30",
  passportNo: "C7654321",
  passportExpiry: "2028-06-30",
  workPermitNo: "LD-2026-101",
  workPermitExpiry: "2028-06-30",
  workPermitPdf: "gpld_anna.pdf",
};
const CCCD_DA_CO = "034088034567"; // CCCD của CB2025103 Lê Văn Cường

function givenUnitEmployees() {
  vi.mocked(db.findEmployees).mockImplementation(async (unitId) => (unitId ? TAT_CA.filter((e) => e.orgUnitId === unitId) : TAT_CA));
}

function nguyenEmployees(n: number) {
  return Array.from({ length: n }, (_, i) => ({ id: `e-${i}`, fullName: `Nguyễn Văn ${i + 1}`, staffCode: `CB20260${10 + i}` }));
}

function givenEmployeeData({ cccdDaCo = [CCCD_DA_CO], maTiepTheo = "CB2026015" } = {}) {
  vi.mocked(db.findByNationalId).mockImplementation(async (id) => (cccdDaCo.includes(id) ? { nationalId: id } : undefined));
  vi.mocked(db.findOrgUnit).mockImplementation(async (id) => (id === "u-cntt" ? { id, unitName: "Khoa CNTT" } : undefined));
  vi.mocked(db.nextStaffCode).mockResolvedValue(maTiepTheo);
  vi.mocked(db.insertEmployee).mockImplementation(async (data) => ({ id: "e-new", ...data }));
}

function givenEmployees(...emps: any[]) {
  vi.mocked(db.findEmployee).mockImplementation(async (id) => emps.find((e) => e.id === id));
}

beforeEach(() => {
  vi.resetAllMocks();
});
```

- `AN`, `DUC`, `CUONG`, `DUNG`, `HOA`, `LONG`, `MAI` là 7 hồ sơ của **CSDL mẫu trong bảng ca kiểm thử hộp đen** UC 1.29 / UC 1.33.
- `givenUnitEmployees()` dựng stub `db.findEmployees` theo bộ lọc đơn vị X2 của UC 1.29; `nguyenEmployees(n)` tạo n hồ sơ họ Nguyễn cho kiểm thử vòng lặp.
- `HS_STD`, `FOREIGN_STD`, `CCCD_DA_CO` dựng dữ liệu chuẩn của bảng ca hộp đen UC 1.31; `givenEmployeeData(...)` dựng stub cho `findByNationalId`, `findOrgUnit`, `nextStaffCode`, `insertEmployee`.
- `givenEmployees(...)` dựng stub `db.findEmployee` cho UC 1.33.

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.29: TÌM KIẾM HỒ SƠ NHÂN SỰ

*Đơn vị kiểm thử:* hàm `searchEmployees(keyword, orgUnitId)`; mã kiểm thử nằm trong khối `describe("searchEmployees …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (chép từ mục a) phần hộp trắng UC 1.29, cùng 10 câu lệnh)

```ts
export async function searchEmployees(keyword: string, orgUnitId?: string) {
  const kw = keyword.trim();                                       // 1
  if (!kw)                                                         // 2
    throw new Error("Vui lòng nhập từ khóa tìm kiếm");             // 3
  const employees = await db.findEmployees(orgUnitId);             // 4
  const lowerKw = kw.toLowerCase();                                // 5
  const result = [];                                               // 6
  for (const emp of employees) {                                   // 7
    if (emp.fullName.toLowerCase().includes(lowerKw) || emp.staffCode === kw) // 8
      result.push(emp);                                            // 9
  }
  return { total: result.length, items: result };                  // 10
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm tham số `keyword`, `orgUnitId` và **giá trị stub trả về** ở câu 4 (`db.findEmployees(orgUnitId)`). *Đầu ra của đơn vị* là `{ total, items }` (câu 10) hoặc lỗi `throw` (câu 3); tác dụng phụ: khi từ khóa rỗng hoặc toàn khoảng trắng, `db.findEmployees` **không** được gọi.

Bộ test phủ đủ 4 đường cơ sở + C3 (`WB_UC1.29_01..06`), biến thể chỉ khoảng trắng (`UT_UC1.29_07`), 7 ca vòng lặp (`tcl0..tcl(n+1)`) và ca dòng dữ liệu `DF_UC1.29_04` (`UT_UC1.29_08` – hai hồ sơ khớp liên tiếp cuối danh sách), giữ nguyên **C1 = C2 = C3 = 100%** và **All-du-paths**.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng / nguồn | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số) | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.29_01 | WB_UC1.29_01 | TC_UC1.29_05 | `keyword = "Nguyễn"`, `orgUnitId = "u-cntt"` | `{ total: 1, items: [AN] }` | Đạt |
| UT_UC1.29_02 | WB_UC1.29_02 | TC_UC1.29_01 | `keyword = ""`, không chọn ĐV | Lỗi "Vui lòng nhập từ khóa tìm kiếm"; không gọi `findEmployees` | Đạt |
| UT_UC1.29_03 | WB_UC1.29_03 | TC_UC1.29_03 | `keyword = "Nguyễn"`, `orgUnitId = "u-mt"` | `{ total: 0, items: [] }` | Đạt |
| UT_UC1.29_04 | WB_UC1.29_04 | TC_UC1.29_02 | `keyword = "Trịnh Xuân Quang"` | `{ total: 0, items: [] }` | Đạt |
| UT_UC1.29_05 | WB_UC1.29_05 | TC_UC1.29_07 | `keyword = "CB2025103"` | `{ total: 1, items: [CUONG] }` | Đạt |
| UT_UC1.29_06 | WB_UC1.29_06 | TC_UC1.29_06 | `keyword = "nguyễn"` | `{ total: 2, items: [AN, HOA] }` | Đạt |
| UT_UC1.29_07 | WB_UC1.29_02 (`2 Đ`) | TC_UC1.29_10 | `keyword = "   "` | Lỗi "Vui lòng nhập từ khóa tìm kiếm"; không gọi `findEmployees` | Đạt |
| UT_UC1.29_08 | DF_UC1.29_04 | – (bổ sung DFG) | `keyword = "Thị"`, `orgUnitId = "u-kt"` | `{ total: 2, items: [DUNG, HOA] }` | Đạt |
| UT_UC1.29_tcl0…tcl(n+1) | tcl0…tcl(n+1) (7 ca) | – (bổ sung WB) | `keyword = "Nguyễn"`, `nguyenEmployees(n)` (`n = 0…6`) | `res.total = n` (7/7 ca đạt) | Đạt |

**d) Mã kiểm thử**

```ts
describe("searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự", () => {
  test("UT_UC1.29_01 Test_SearchEmployees_KhopHoTen_TraVe1HoSo", async () => {
    // WB_UC1.29_01 – Dữ liệu: TC_UC1.29_05
    givenUnitEmployees();
    const res = await searchEmployees("Nguyễn", "u-cntt");
    expect(res).toEqual({ total: 1, items: [AN] });
  });

  test("UT_UC1.29_02 Test_SearchEmployees_TuKhoaRong_BaoLoi", async () => {
    // WB_UC1.29_02 – Dữ liệu: TC_UC1.29_01
    givenUnitEmployees();
    await expect(searchEmployees("", undefined)).rejects.toThrow("Vui lòng nhập từ khóa tìm kiếm");
    expect(db.findEmployees).not.toHaveBeenCalled();
  });

  test("UT_UC1.29_03 Test_SearchEmployees_DonViKhongCoHoSo_TraVeRong", async () => {
    // WB_UC1.29_03 – Dữ liệu: TC_UC1.29_03
    givenUnitEmployees();
    const res = await searchEmployees("Nguyễn", "u-mt");
    expect(res).toEqual({ total: 0, items: [] });
  });

  test("UT_UC1.29_04 Test_SearchEmployees_KhongKhopTenVaMa_TraVeRong", async () => {
    // WB_UC1.29_04 – Dữ liệu: TC_UC1.29_02
    givenUnitEmployees();
    const res = await searchEmployees("Trịnh Xuân Quang", undefined);
    expect(res).toEqual({ total: 0, items: [] });
  });

  test("UT_UC1.29_05 Test_SearchEmployees_KhopMaCanBo_TraVe1HoSo", async () => {
    // WB_UC1.29_05 – Dữ liệu: TC_UC1.29_07
    givenUnitEmployees();
    const res = await searchEmployees("CB2025103", undefined);
    expect(res).toEqual({ total: 1, items: [CUONG] });
  });

  test("UT_UC1.29_06 Test_SearchEmployees_TuKhoaChuThuong_KhongPhanBietHoaThuong", async () => {
    // WB_UC1.29_06 – Dữ liệu: TC_UC1.29_06
    givenUnitEmployees();
    const res = await searchEmployees("nguyễn", undefined);
    expect(res).toEqual({ total: 2, items: [AN, HOA] });
  });

  test("UT_UC1.29_07 Test_SearchEmployees_TuKhoaChiKhoangTrang_BaoLoi", async () => {
    // WB_UC1.29_07 – Dữ liệu: TC_UC1.29_10
    givenUnitEmployees();
    await expect(searchEmployees("   ", undefined)).rejects.toThrow("Vui lòng nhập từ khóa tìm kiếm");
    expect(db.findEmployees).not.toHaveBeenCalled();
  });

  test("UT_UC1.29_08 Test_SearchEmployees_HaiHoSoKhopLienTiepCuoiDanhSach_DuPath", async () => {
    // DF4 – bổ sung từ hộp trắng (Kiểm thử dòng dữ liệu All-du-paths)
    givenUnitEmployees();
    const res = await searchEmployees("Thị", "u-kt");
    expect(res).toEqual({ total: 2, items: [DUNG, HOA] });
  });

  test.each([
    ["UT_UC1.29_tcl0", 0, "VongLap_0_HoSo"],
    ["UT_UC1.29_tcl1", 1, "VongLap_1_HoSo"],
    ["UT_UC1.29_tcl2", 2, "VongLap_2_HoSo"],
    ["UT_UC1.29_tclk", 3, "VongLap_3_HoSo"],
    ["UT_UC1.29_tcl(n-1)", 4, "VongLap_4_HoSo"],
    ["UT_UC1.29_tcln", 5, "VongLap_5_HoSo"],
    ["UT_UC1.29_tcl(n+1)", 6, "VongLap_6_HoSo"],
  ])("%s Test_SearchEmployees_%s", async (_code, n) => {
    vi.mocked(db.findEmployees).mockResolvedValue(nguyenEmployees(n));
    const res = await searchEmployees("Nguyễn", "u-bm");
    expect(res.total).toBe(n);
  });
});
```

**e) Giải thích mã:** mọi ca đều thiết lập stub bằng `givenUnitEmployees()` / `db.findEmployees` (Arrange), gọi `searchEmployees(...)` (Act), và khẳng định kết quả trả về hoặc lỗi `throw` + `not.toHaveBeenCalled()` (Assert).

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.31: THÊM MỚI HỒ SƠ NHÂN SỰ

*Đơn vị kiểm thử:* hàm `createEmployee(data)`; mã kiểm thử nằm trong khối `describe("createEmployee …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (chép từ mục a) phần hộp trắng UC 1.31, cùng 71 câu lệnh)

```ts
export async function createEmployee(data: any) {
  const fullName = data.fullName.trim();                                 // 1
  if (!fullName)                                                         // 2
    throw new Error("Họ tên không được để trống");                       // 3
  if (!isValidFullName(fullName))                                        // 4
    throw new Error("Họ tên chỉ được chứa chữ cái và khoảng trắng");    // 5
  const dob = data.dob.trim();                                           // 6
  if (!dob)                                                              // 7
    throw new Error("Ngày sinh không được để trống");                    // 8
  if (!isValidDate(dob))                                                 // 9
    throw new Error("Ngày không hợp lệ");                                // 10
  if (data.gender !== "NAM" && data.gender !== "NU")                     // 11
    throw new Error("Giới tính không được để trống");                    // 12
  const nationalId = data.nationalId;                                    // 13
  if (!nationalId || !/^\d{12}$/.test(nationalId))                       // 14
    throw new Error("Số CCCD/CMND không hợp lệ");                        // 15
  const email = data.email.trim();                                       // 16
  if (!email)                                                            // 17
    throw new Error("Email không được để trống");                        // 18
  if (!isValidEmail(email))                                              // 19
    throw new Error("Email không hợp lệ");                               // 20
  const phone = data.phone.trim();                                       // 21
  if (!phone)                                                            // 22
    throw new Error("SĐT liên hệ không được để trống");                  // 23
  if (!isValidPhone(phone))                                              // 24
    throw new Error("Số điện thoại không hợp lệ (chỉ được nhập số)");    // 25
  const missingOther = missingRequiredOtherField(data);                  // 26
  if (missingOther)                                                      // 27
    throw new Error(missingOther);                                       // 28
  if (!isImageFile(data.portraitFile))                                   // 29
    throw new Error("Ảnh chân dung phải là tệp .jpg hoặc .png");         // 30
  if (!isPdfFile(data.degreePdf))                                        // 31
    throw new Error("Bằng cấp phải là tệp PDF");                         // 32
  if (data.workHistories.length === 0)                                   // 33
    throw new Error("Quá trình công tác không được để trống");           // 34
  for (const job of data.workHistories) {                                // 35
    if (!job.workplace.trim())                                           // 36
      throw new Error("Quá trình công tác không được để trống");         // 37
    if (!isValidDate(job.from) || !isValidDate(job.to))                  // 38
      throw new Error("Ngày không hợp lệ");                              // 39
    if (job.to <= job.from)                                              // 40
      throw new Error("Ngày kết thúc phải sau ngày bắt đầu");            // 41
  }
  if (data.certificates.length === 0)                                    // 42
    throw new Error("Thông tin chứng chỉ không được để trống");          // 43
  for (const cert of data.certificates) {                                // 44
    if (!cert.name.trim() || !cert.issuedBy.trim())                      // 45
      throw new Error("Thông tin chứng chỉ không được để trống");        // 46
    if (!isValidDate(cert.issuedOn) || !isValidDate(cert.expiresOn))     // 47
      throw new Error("Ngày không hợp lệ");                              // 48
    if (cert.expiresOn < cert.issuedOn)                                  // 49
      throw new Error("Ngày hết hạn không được trước ngày cấp");         // 50
    if (!isPdfFile(cert.pdfFile))                                        // 51
      throw new Error("Chứng chỉ phải là tệp PDF");                      // 52
  }
  if (data.isForeigner) {                                                // 53
    const missingForeign = missingForeignField(data);                    // 54
    if (missingForeign)                                                  // 55
      throw new Error(missingForeign);                                   // 56
    if (!isValidDate(data.visaExpiry) || !isValidDate(data.passportExpiry) || !isValidDate(data.workPermitExpiry)) // 57
      throw new Error("Ngày không hợp lệ");                              // 58
    if (!isPdfFile(data.workPermitPdf))                                  // 59
      throw new Error("Giấy phép lao động phải là tệp PDF");             // 60
  }
  const dup = await db.findByNationalId(nationalId);                     // 61
  if (dup)                                                               // 62
    throw new Error("Số CCCD/CMND đã tồn tại");                          // 63
  if (data.orgUnitId) {                                                  // 64
    const unit = await db.findOrgUnit(data.orgUnitId);                   // 65
    if (!unit)                                                           // 66
      throw new Error("Đơn vị không tồn tại");                           // 67
  }
  const staffCode = await db.nextStaffCode();                            // 68
  const emp = await db.insertEmployee({
    ...data, fullName, dob, email, phone, staffCode, workStatus: "pending", contractStatus: "none",
  });                                                                    // 69
  await db.insertAuditLog(emp.id, "CREATE");                             // 70
  return emp;                                                            // 71
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào* gồm `data` (`HS_STD` cùng trường cần thay đổi) và stub ở `db.findByNationalId`, `db.findOrgUnit`, `db.nextStaffCode`, `db.insertEmployee`, `db.insertAuditLog`. *Tác dụng phụ:* mọi ca lỗi trước câu 61 đều kiểm tra `expectNoEmployeeSaved()` (không tra trùng CCCD, không chèn CSDL, không ghi audit log). Bộ **38 ca** (`UT_UC1.31_01..38`) phủ **100% C1, C2, C3, 2 lần lặp** (`UT_36`) và **All-du-paths** (`UT_37, 38`).

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng / nguồn | Dữ liệu lấy từ ca hộp đen | Đầu vào (khác `HS_STD`) | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.31_01 | WB_UC1.31_01 | TC_UC1.31_28 | `HS_STD` (có `u-cntt`) | Tạo mã `CB2026015`, `pending`, audit `CREATE` | Đạt |
| UT_UC1.31_02 | WB_UC1.31_02 | TC_UC1.31_39 | `fullName = "   "` | Lỗi "Họ tên không được để trống" | Đạt |
| UT_UC1.31_03 | WB_UC1.31_03 | TC_UC1.31_03 | `fullName = "Lê Hoàng Long 2"` | Lỗi "Họ tên chỉ được chứa chữ cái và khoảng trắng" | Đạt |
| UT_UC1.31_04 | WB_UC1.31_04 | TC_UC1.31_04 | `dob = ""` | Lỗi "Ngày sinh không được để trống" | Đạt |
| UT_UC1.31_05 | WB_UC1.31_05 | TC_UC1.31_05 | `dob = "1985-02-31"` | Lỗi "Ngày không hợp lệ" | Đạt |
| UT_UC1.31_06 | WB_UC1.31_06 | TC_UC1.31_06 | `gender = ""` | Lỗi "Giới tính không được để trống" | Đạt |
| UT_UC1.31_07 | WB_UC1.31_07 | TC_UC1.31_07 | `nationalId = ""` | Lỗi "Số CCCD/CMND không hợp lệ" | Đạt |
| UT_UC1.31_08 | WB_UC1.31_08 | TC_UC1.31_08 | `nationalId = "00108501239A"` | Lỗi "Số CCCD/CMND không hợp lệ" | Đạt |
| UT_UC1.31_09 | WB_UC1.31_09 | TC_UC1.31_11 | `email = ""` | Lỗi "Email không được để trống" | Đạt |
| UT_UC1.31_10 | WB_UC1.31_10 | TC_UC1.31_12 | `email = "long.lh@"` | Lỗi "Email không hợp lệ" | Đạt |
| UT_UC1.31_11 | WB_UC1.31_11 | TC_UC1.31_13 | `phone = ""` | Lỗi "SĐT liên hệ không được để trống" | Đạt |
| UT_UC1.31_12 | WB_UC1.31_12 | TC_UC1.31_14 | `phone = "09876abc01"` | Lỗi "Số điện thoại không hợp lệ (chỉ được nhập số)" | Đạt |
| UT_UC1.31_13 | WB_UC1.31_13 | TC_UC1.31_15 | `portraitFile = ""` | Lỗi "Ảnh chân dung không được để trống" | Đạt |
| UT_UC1.31_14 | WB_UC1.31_14 | TC_UC1.31_16 | `portraitFile = "chan_dung.pdf"` | Lỗi "Ảnh chân dung phải là tệp .jpg hoặc .png" | Đạt |
| UT_UC1.31_15 | WB_UC1.31_15 | TC_UC1.31_17 | `degreePdf = "bang_ths.docx"` | Lỗi "Bằng cấp phải là tệp PDF" | Đạt |
| UT_UC1.31_16 | WB_UC1.31_16 | TC_UC1.31_18 | `workHistories = []` | Lỗi "Quá trình công tác không được để trống" | Đạt |
| UT_UC1.31_17 | WB_UC1.31_17 | TC_UC1.31_46 | `job.workplace = ""` | Lỗi "Quá trình công tác không được để trống" | Đạt |
| UT_UC1.31_18 | WB_UC1.31_18 | TC_UC1.31_47 | `job.from = "2008-02-30"` | Lỗi "Ngày không hợp lệ" | Đạt |
| UT_UC1.31_19 | WB_UC1.31_19 | TC_UC1.31_19 | `job.to = "2008-09-31"` | Lỗi "Ngày không hợp lệ" | Đạt |
| UT_UC1.31_20 | WB_UC1.31_20 | TC_UC1.31_20 | `job.to = "2008-09-01"` | Lỗi "Ngày kết thúc phải sau ngày bắt đầu" | Đạt |
| UT_UC1.31_21 | WB_UC1.31_21 | TC_UC1.31_21 | `certificates = []` | Lỗi "Thông tin chứng chỉ không được để trống" | Đạt |
| UT_UC1.31_22 | WB_UC1.31_22 | TC_UC1.31_49 | `cert.name = ""` | Lỗi "Thông tin chứng chỉ không được để trống" | Đạt |
| UT_UC1.31_23 | WB_UC1.31_23 | TC_UC1.31_50 | `cert.issuedBy = ""` | Lỗi "Thông tin chứng chỉ không được để trống" | Đạt |
| UT_UC1.31_24 | WB_UC1.31_24 | TC_UC1.31_51 | `cert.issuedOn = "2024-04-31"` | Lỗi "Ngày không hợp lệ" | Đạt |
| UT_UC1.31_25 | WB_UC1.31_25 | TC_UC1.31_22 | `cert.expiresOn = "2026-04-31"` | Lỗi "Ngày không hợp lệ" | Đạt |
| UT_UC1.31_26 | WB_UC1.31_26 | TC_UC1.31_23 | `cert.expiresOn = "2024-05-09"` | Lỗi "Ngày hết hạn không được trước ngày cấp" | Đạt |
| UT_UC1.31_27 | WB_UC1.31_27 | TC_UC1.31_53 | `cert.pdfFile = "cc_b2.docx"` | Lỗi "Chứng chỉ phải là tệp PDF" | Đạt |
| UT_UC1.31_28 | WB_UC1.31_28 | TC_UC1.31_24 | `isForeigner = true`, `visaNo = ""` | Lỗi "Số Visa không được để trống" | Đạt |
| UT_UC1.31_29 | WB_UC1.31_29 | TC_UC1.31_25 | `visaExpiry = "2028-06-31"` | Lỗi "Ngày không hợp lệ" | Đạt |
| UT_UC1.31_30 | WB_UC1.31_30 | – (bổ sung C3) | `passportExpiry = "2028-02-30"` | Lỗi "Ngày không hợp lệ" | Đạt |
| UT_UC1.31_31 | WB_UC1.31_31 | – (bổ sung C3) | `workPermitExpiry = "2028/06/30"` | Lỗi "Ngày không hợp lệ" | Đạt |
| UT_UC1.31_32 | WB_UC1.31_32 | TC_UC1.31_26 | `workPermitPdf = "gpld_anna.docx"` | Lỗi "Giấy phép lao động phải là tệp PDF" | Đạt |
| UT_UC1.31_33 | WB_UC1.31_33 | TC_UC1.31_27 | `nationalId = "034088034567"` (đã có) | Lỗi "Số CCCD/CMND đã tồn tại" | Đạt |
| UT_UC1.31_34 | WB_UC1.31_34 | – (bổ sung WB) | `orgUnitId = "0000...0000"` | Lỗi "Đơn vị không tồn tại" | Đạt |
| UT_UC1.31_35 | WB_UC1.31_35 | TC_UC1.31_33 | `Anna Müller`, `NU`, `.png`, người NN, không ĐV | Thành công, không gọi `findOrgUnit` | Đạt |
| UT_UC1.31_36 | WB_UC1.31_36 | – (bổ sung vòng lặp) | 2 quá trình công tác, 2 chứng chỉ hợp lệ | Thành công, lưu đủ 2 quá trình & 2 chứng chỉ | Đạt |
| UT_UC1.31_37 | DF_UC1.31_36 | – (bổ sung DFG) | `HS_STD` không có `orgUnitId` (`53 S, 64 S`) | Thành công, không gọi `findOrgUnit` | Đạt |
| UT_UC1.31_38 | DF_UC1.31_37 | – (bổ sung DFG) | `HS_STD` người NN có Khoa CNTT (`53 Đ, 64 Đ`) | Thành công, gọi `findOrgUnit("u-cntt")` | Đạt |

**d) Mã kiểm thử**

```ts
describe("createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự", () => {
  function expectNoEmployeeSaved() {
    expect(db.findByNationalId).not.toHaveBeenCalled();
    expect(db.insertEmployee).not.toHaveBeenCalled();
    expect(db.insertAuditLog).not.toHaveBeenCalled();
  }

  test("UT_UC1.31_01 Test_CreateEmployee_DuLieuHopLeCoDonVi_TaoThanhCong", async () => {
    // WB_UC1.31_01 – Dữ liệu: TC_UC1.31_28
    givenEmployeeData();
    const res = await createEmployee(HS_STD);
    expect(res).toMatchObject({ staffCode: "CB2026015", workStatus: "pending", contractStatus: "none", orgUnitId: "u-cntt" });
    expect(db.insertEmployee).toHaveBeenCalledTimes(1);
    expect(db.insertAuditLog).toHaveBeenCalledWith("e-new", "CREATE");
  });

  test("UT_UC1.31_02 Test_CreateEmployee_HoTenTrong_BaoLoi", async () => {
    // WB_UC1.31_02 – Dữ liệu: TC_UC1.31_39
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, fullName: "   " })).rejects.toThrow("Họ tên không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_03 Test_CreateEmployee_HoTenCoChuSo_BaoLoi", async () => {
    // WB_UC1.31_03 – Dữ liệu: TC_UC1.31_03
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, fullName: "Lê Hoàng Long 2" })).rejects.toThrow("Họ tên chỉ được chứa chữ cái và khoảng trắng");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_04 Test_CreateEmployee_NgaySinhTrong_BaoLoi", async () => {
    // WB_UC1.31_04 – Dữ liệu: TC_UC1.31_04
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, dob: "" })).rejects.toThrow("Ngày sinh không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_05 Test_CreateEmployee_NgaySinhKhongHopLe_BaoLoi", async () => {
    // WB_UC1.31_05 – Dữ liệu: TC_UC1.31_05
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, dob: "1985-02-31" })).rejects.toThrow("Ngày không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_06 Test_CreateEmployee_ChuaChonGioiTinh_BaoLoi", async () => {
    // WB_UC1.31_06 – Dữ liệu: TC_UC1.31_06
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, gender: "" })).rejects.toThrow("Giới tính không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_07 Test_CreateEmployee_CCCDTrong_BaoLoi", async () => {
    // WB_UC1.31_07 – Dữ liệu: TC_UC1.31_07
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, nationalId: "" })).rejects.toThrow("Số CCCD/CMND không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_08 Test_CreateEmployee_CCCDCoChuCai_BaoLoi", async () => {
    // WB_UC1.31_08 – Dữ liệu: TC_UC1.31_08
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, nationalId: "00108501239A" })).rejects.toThrow("Số CCCD/CMND không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_09 Test_CreateEmployee_EmailTrong_BaoLoi", async () => {
    // WB_UC1.31_09 – Dữ liệu: TC_UC1.31_11
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, email: "" })).rejects.toThrow("Email không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_10 Test_CreateEmployee_EmailSaiDinhDang_BaoLoi", async () => {
    // WB_UC1.31_10 – Dữ liệu: TC_UC1.31_12
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, email: "long.lh@" })).rejects.toThrow("Email không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_11 Test_CreateEmployee_SDTTrong_BaoLoi", async () => {
    // WB_UC1.31_11 – Dữ liệu: TC_UC1.31_13
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, phone: "" })).rejects.toThrow("SĐT liên hệ không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_12 Test_CreateEmployee_SDTCoChuCai_BaoLoi", async () => {
    // WB_UC1.31_12 – Dữ liệu: TC_UC1.31_14
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, phone: "09876abc01" })).rejects.toThrow("Số điện thoại không hợp lệ (chỉ được nhập số)");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_13 Test_CreateEmployee_ThieuAnhChanDung_BaoLoi", async () => {
    // WB_UC1.31_13 – Dữ liệu: TC_UC1.31_15
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, portraitFile: "" })).rejects.toThrow("Ảnh chân dung không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_14 Test_CreateEmployee_AnhChanDungSaiLoai_BaoLoi", async () => {
    // WB_UC1.31_14 – Dữ liệu: TC_UC1.31_16
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, portraitFile: "chan_dung.pdf" })).rejects.toThrow("Ảnh chân dung phải là tệp .jpg hoặc .png");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_15 Test_CreateEmployee_BangCapKhongPhaiPDF_BaoLoi", async () => {
    // WB_UC1.31_15 – Dữ liệu: TC_UC1.31_17
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, degreePdf: "bang_ths.docx" })).rejects.toThrow("Bằng cấp phải là tệp PDF");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_16 Test_CreateEmployee_KhongCoQuaTrinhCongTac_BaoLoi", async () => {
    // WB_UC1.31_16 – Dữ liệu: TC_UC1.31_18
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, workHistories: [] })).rejects.toThrow("Quá trình công tác không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_17 Test_CreateEmployee_CongTacThieuNoiCongTac_BaoLoi", async () => {
    // WB_UC1.31_17 – Dữ liệu: TC_UC1.31_46
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, workHistories: [{ workplace: "", from: "2008-09-01", to: "2012-09-01" }] }))
      .rejects.toThrow("Quá trình công tác không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_18 Test_CreateEmployee_TuNgayCongTacKhongHopLe_BaoLoi", async () => {
    // WB_UC1.31_18 – Dữ liệu: TC_UC1.31_47
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, workHistories: [{ workplace: "ĐHBK", from: "2008-02-30", to: "2012-09-01" }] }))
      .rejects.toThrow("Ngày không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_19 Test_CreateEmployee_DenNgayCongTacKhongHopLe_BaoLoi", async () => {
    // WB_UC1.31_19 – Dữ liệu: TC_UC1.31_19
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, workHistories: [{ workplace: "ĐHBK", from: "2008-09-01", to: "2008-09-31" }] }))
      .rejects.toThrow("Ngày không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_20 Test_CreateEmployee_DenNgayBangTuNgay_BaoLoi", async () => {
    // WB_UC1.31_20 – Dữ liệu: TC_UC1.31_20
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, workHistories: [{ workplace: "ĐHBK", from: "2008-09-01", to: "2008-09-01" }] }))
      .rejects.toThrow("Ngày kết thúc phải sau ngày bắt đầu");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_21 Test_CreateEmployee_KhongCoChungChi_BaoLoi", async () => {
    // WB_UC1.31_21 – Dữ liệu: TC_UC1.31_21
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, certificates: [] })).rejects.toThrow("Thông tin chứng chỉ không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_22 Test_CreateEmployee_ChungChiThieuTen_BaoLoi", async () => {
    // WB_UC1.31_22 – Dữ liệu: TC_UC1.31_49
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, certificates: [{ ...HS_STD.certificates[0], name: "" }] }))
      .rejects.toThrow("Thông tin chứng chỉ không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_23 Test_CreateEmployee_ChungChiThieuNoiCap_BaoLoi", async () => {
    // WB_UC1.31_23 – Dữ liệu: TC_UC1.31_50
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, certificates: [{ ...HS_STD.certificates[0], issuedBy: "" }] }))
      .rejects.toThrow("Thông tin chứng chỉ không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_24 Test_CreateEmployee_NgayCapChungChiKhongHopLe_BaoLoi", async () => {
    // WB_UC1.31_24 – Dữ liệu: TC_UC1.31_51
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, certificates: [{ ...HS_STD.certificates[0], issuedOn: "2024-04-31" }] }))
      .rejects.toThrow("Ngày không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_25 Test_CreateEmployee_NgayHetHanChungChiKhongHopLe_BaoLoi", async () => {
    // WB_UC1.31_25 – Dữ liệu: TC_UC1.31_22
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, certificates: [{ ...HS_STD.certificates[0], expiresOn: "2026-04-31" }] }))
      .rejects.toThrow("Ngày không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_26 Test_CreateEmployee_NgayHetHanTruocNgayCap_BaoLoi", async () => {
    // WB_UC1.31_26 – Dữ liệu: TC_UC1.31_23
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, certificates: [{ ...HS_STD.certificates[0], expiresOn: "2024-05-09" }] }))
      .rejects.toThrow("Ngày hết hạn không được trước ngày cấp");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_27 Test_CreateEmployee_ChungChiKhongPhaiPDF_BaoLoi", async () => {
    // WB_UC1.31_27 – Dữ liệu: TC_UC1.31_53
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, certificates: [{ ...HS_STD.certificates[0], pdfFile: "cc_b2.docx" }] }))
      .rejects.toThrow("Chứng chỉ phải là tệp PDF");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_28 Test_CreateEmployee_NguoiNuocNgoaiThieuVisa_BaoLoi", async () => {
    // WB_UC1.31_28 – Dữ liệu: TC_UC1.31_24
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, ...FOREIGN_STD, visaNo: "" })).rejects.toThrow("Số Visa không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_29 Test_CreateEmployee_NgayHetHanVisaKhongHopLe_BaoLoi", async () => {
    // WB_UC1.31_29 – Dữ liệu: TC_UC1.31_25
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, ...FOREIGN_STD, visaExpiry: "2028-06-31" })).rejects.toThrow("Ngày không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_30 Test_CreateEmployee_NgayHetHanHoChieuKhongHopLe_BaoLoi", async () => {
    // WB_UC1.31_30 – bổ sung C3 từ hộp trắng
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, ...FOREIGN_STD, passportExpiry: "2028-02-30" })).rejects.toThrow("Ngày không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_31 Test_CreateEmployee_NgayHetHanGPLDKhongHopLe_BaoLoi", async () => {
    // WB_UC1.31_31 – bổ sung C3 từ hộp trắng
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, ...FOREIGN_STD, workPermitExpiry: "2028/06/30" })).rejects.toThrow("Ngày không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_32 Test_CreateEmployee_GPLDKhongPhaiPDF_BaoLoi", async () => {
    // WB_UC1.31_32 – Dữ liệu: TC_UC1.31_26
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, ...FOREIGN_STD, workPermitPdf: "gpld_anna.docx" })).rejects.toThrow("Giấy phép lao động phải là tệp PDF");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_33 Test_CreateEmployee_CCCDDaTonTai_BaoLoi", async () => {
    // WB_UC1.31_33 – Dữ liệu: TC_UC1.31_27
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, nationalId: CCCD_DA_CO })).rejects.toThrow("Số CCCD/CMND đã tồn tại");
    expect(db.findByNationalId).toHaveBeenCalledWith(CCCD_DA_CO);
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_34 Test_CreateEmployee_DonViKhongTonTai_BaoLoi", async () => {
    // WB_UC1.31_34 – bổ sung từ hộp trắng
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, orgUnitId: "00000000-0000-4000-8000-000000000000" }))
      .rejects.toThrow("Đơn vị không tồn tại");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_35 Test_CreateEmployee_NguoiNuocNgoaiKhongDonVi_TaoThanhCong", async () => {
    // WB_UC1.31_35 – Dữ liệu: TC_UC1.31_33
    givenEmployeeData();
    const res = await createEmployee({
      ...HS_STD,
      ...FOREIGN_STD,
      fullName: "Anna Müller",
      dob: "1990-08-20",
      gender: "NU",
      nationalId: "276090012301",
      email: "anna.m@tlu.edu.vn",
      phone: "+84 912 345 678",
      portraitFile: "chan_dung.png",
      orgUnitId: "",
    });
    expect(db.findOrgUnit).not.toHaveBeenCalled();
    expect(res).toMatchObject({ staffCode: "CB2026015", workStatus: "pending", isForeigner: true, visaNo: "VN2026777" });
    expect(db.insertAuditLog).toHaveBeenCalledWith("e-new", "CREATE");
  });

  test("UT_UC1.31_36 Test_CreateEmployee_NhieuQuaTrinhCongTacVaChungChi_VongLap2Lan", async () => {
    // Bổ sung kiểm thử vòng lặp (2 phần tử cho vòng lặp câu 35 và 44)
    givenEmployeeData();
    const res = await createEmployee({
      ...HS_STD,
      workHistories: [
        { workplace: "Trường ĐH Bách khoa Hà Nội", from: "2008-09-01", to: "2012-09-01" },
        { workplace: "Viện CNTT", from: "2012-10-01", to: "2020-08-31" },
      ],
      certificates: [
        HS_STD.certificates[0],
        { name: "Chứng chỉ Sư phạm", issuedBy: "ĐH Sư phạm HN", issuedOn: "2022-01-15", expiresOn: "2027-01-15", pdfFile: "cc_sp.pdf" },
      ],
    });
    expect(res.workHistories).toHaveLength(2);
    expect(res.certificates).toHaveLength(2);
    expect(db.insertEmployee).toHaveBeenCalledTimes(1);
  });

  test("UT_UC1.31_37 Test_CreateEmployee_KhongNuocNgoaiKhongDonVi_DuPath", async () => {
    // DF36 (53 S, 64 S) – bổ sung All-du-paths cho biến data
    givenEmployeeData();
    const res = await createEmployee({ ...HS_STD, orgUnitId: "" });
    expect(db.findOrgUnit).not.toHaveBeenCalled();
    expect(res).toMatchObject({ staffCode: "CB2026015", workStatus: "pending", orgUnitId: "" });
  });

  test("UT_UC1.31_38 Test_CreateEmployee_NguoiNuocNgoaiCoDonVi_DuPath", async () => {
    // DF37 (53 Đ, 64 Đ) – bổ sung All-du-paths cho biến data
    givenEmployeeData();
    const res = await createEmployee({ ...HS_STD, ...FOREIGN_STD, nationalId: "276090012302", orgUnitId: "u-cntt" });
    expect(db.findOrgUnit).toHaveBeenCalledWith("u-cntt");
    expect(res).toMatchObject({ staffCode: "CB2026015", workStatus: "pending", isForeigner: true, orgUnitId: "u-cntt" });
  });
});
```

**e) Giải thích mã:** Arrange dùng `givenEmployeeData()`, Act gọi `createEmployee(...)`, Assert kiểm tra thông báo lỗi chính xác + `expectNoEmployeeSaved()` cho ca lỗi, hoặc kiểm tra `staffCode`, `workStatus`, `insertAuditLog` cho ca thành công.

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.33: ĐÁNH DẤU THÔI VIỆC NHÂN SỰ

*Đơn vị kiểm thử:* hàm `terminateEmployee(id, data)`; mã kiểm thử nằm trong khối `describe("terminateEmployee …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (chép từ mục a) phần hộp trắng UC 1.33, cùng 30 câu lệnh)

```ts
export async function terminateEmployee(id: string, data: any) {
  const emp = await db.findEmployee(id);                                 // 1
  if (!emp)                                                              // 2
    throw new Error("Không tìm thấy hồ sơ nhân sự");                     // 3
  if (emp.workStatus === "terminated")                                   // 4
    throw new Error("Nhân sự này đã được đánh dấu thôi việc trước đó."); // 5
  const terminatedOn = data.terminatedOn.trim();                         // 6
  if (!terminatedOn)                                                     // 7
    throw new Error("Ngày thôi việc không được để trống");               // 8
  if (!isValidDate(terminatedOn))                                        // 9
    throw new Error("Ngày thôi việc không hợp lệ");                      // 10
  const reason = data.reason.trim();                                     // 11
  if (!reason)                                                           // 12
    throw new Error("Lý do thôi việc không được để trống");              // 13
  if (reason.length > 1000)                                              // 14
    throw new Error("Lý do thôi việc không được quá 1000 ký tự");        // 15
  if (emp.isManager)                                                     // 16
    throw new Error("Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."); // 17
  let liquidationReason: string | null = null;                           // 18
  if (emp.contractStatus === "valid") {                                  // 19
    const liq = data.contractLiquidationReason.trim();                   // 20
    if (!liq)                                                            // 21
      throw new Error("Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."); // 22
    if (liq.length > 1000)                                               // 23
      throw new Error("Lý do thanh lý hợp đồng không được quá 1000 ký tự"); // 24
    liquidationReason = liq;                                             // 25
  }
  await db.updateEmployee(id, {
    workStatus: "terminated", terminatedOn, reason, orgUnitId: null, contractLiquidationReason: liquidationReason,
  });                                                                    // 26
  if (emp.contractStatus === "valid" || emp.contractStatus === "renewal") // 27
    await db.expireContracts(id);                                        // 28
  await db.lockUserAccount(id);                                          // 29
  return { message: "Đánh dấu thôi việc thành công" };                   // 30
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào* gồm `id`, `data` và stub `db.findEmployee(id)` dựng bởi `givenEmployees(...)`. *Tác dụng phụ:* mọi ca lỗi kiểm tra `expectNoTerminationSaved()` (`updateEmployee`, `expireContracts`, `lockUserAccount` đều không được gọi); ca thành công kiểm tra `updateEmployee` nhận đúng `{ workStatus: "terminated", terminatedOn, reason, orgUnitId: null, contractLiquidationReason }`, kiểm tra `expireContracts` chỉ được gọi khi HĐ là `valid` / `renewal`, và `lockUserAccount` được gọi. Bộ **12 ca** (`UT_UC1.33_01..12`) phủ **100% C1, C2, C3 và All-du-paths**.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng / nguồn | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số) | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.33_01 | WB_UC1.33_01 | TC_UC1.33_12, 32 | `LONG.id`, lý do `"Định cư nước ngoài"`, thanh lý `" " + T×500 + " "` | Thành công; lưu lý do đã trim, `orgUnitId: null`; gọi `expireContracts`, `lockUserAccount` | Đạt |
| UT_UC1.33_02 | WB_UC1.33_02 | – (bổ sung WB) | `id = "0000...0000"` | Lỗi "Không tìm thấy hồ sơ nhân sự"; `expectNoTerminationSaved()` | Đạt |
| UT_UC1.33_03 | WB_UC1.33_03 | TC_UC1.33_01 | `HOA.id` (`terminated`) | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó."; `expectNoTerminationSaved()` | Đạt |
| UT_UC1.33_04 | WB_UC1.33_04 | TC_UC1.33_03, 24 | `AN.id`, `terminatedOn = ""` | Lỗi "Ngày thôi việc không được để trống"; `expectNoTerminationSaved()` | Đạt |
| UT_UC1.33_05 | WB_UC1.33_05 | TC_UC1.33_04 | `MAI.id`, `terminatedOn = "2026-09-31"` | Lỗi "Ngày thôi việc không hợp lệ"; `expectNoTerminationSaved()` | Đạt |
| UT_UC1.33_06 | WB_UC1.33_06 | TC_UC1.33_06 | `MAI.id`, `reason = "   "` | Lỗi "Lý do thôi việc không được để trống"; `expectNoTerminationSaved()` | Đạt |
| UT_UC1.33_07 | WB_UC1.33_07 | TC_UC1.33_07 | `MAI.id`, `reason = L×1001` | Lỗi "Lý do thôi việc không được quá 1000 ký tự"; `expectNoTerminationSaved()` | Đạt |
| UT_UC1.33_08 | WB_UC1.33_08 | TC_UC1.33_08, 25 | `AN.id` (Trưởng khoa), `contractLiquidationReason = ""` | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đạt |
| UT_UC1.33_09 | WB_UC1.33_09 | TC_UC1.33_10 | `LONG.id`, `contractLiquidationReason = "   "` | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực..." | Đạt |
| UT_UC1.33_10 | WB_UC1.33_10 | TC_UC1.33_11 | `LONG.id`, `contractLiquidationReason = T×1001` | Lỗi "Lý do thanh lý hợp đồng không được quá 1000 ký tự" | Đạt |
| UT_UC1.33_11 | WB_UC1.33_11 | TC_UC1.33_17 | `DUC.id` (HĐ `renewal`) | Thành công; `contractLiquidationReason: null`; gọi `expireContracts`, `lockUserAccount` | Đạt |
| UT_UC1.33_12 | WB_UC1.33_12 | TC_UC1.33_23 | `DUNG.id` (HĐ `none`) | Thành công; **không** gọi `expireContracts`; gọi `lockUserAccount` | Đạt |

**d) Mã kiểm thử**

```ts
describe("terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự", () => {
  function expectNoTerminationSaved() {
    expect(db.updateEmployee).not.toHaveBeenCalled();
    expect(db.expireContracts).not.toHaveBeenCalled();
    expect(db.lockUserAccount).not.toHaveBeenCalled();
  }

  test("UT_UC1.33_01 Test_TerminateEmployee_ConHopDongCoLyDoThanhLy_ThanhCong", async () => {
    // WB_UC1.33_01 – Dữ liệu: TC_UC1.33_12 (và TC_UC1.33_32 kèm khoảng trắng)
    givenEmployees(LONG);
    const res = await terminateEmployee(LONG.id, {
      terminatedOn: "2026-09-30",
      reason: "Định cư nước ngoài",
      contractLiquidationReason: " " + "T".repeat(500) + " ",
    });
    expect(res).toEqual({ message: "Đánh dấu thôi việc thành công" });
    expect(db.updateEmployee).toHaveBeenCalledWith(LONG.id, {
      workStatus: "terminated",
      terminatedOn: "2026-09-30",
      reason: "Định cư nước ngoài",
      orgUnitId: null,
      contractLiquidationReason: "T".repeat(500),
    });
    expect(db.expireContracts).toHaveBeenCalledWith(LONG.id);
    expect(db.lockUserAccount).toHaveBeenCalledWith(LONG.id);
  });

  test("UT_UC1.33_02 Test_TerminateEmployee_KhongTimThayHoSo_BaoLoi", async () => {
    // WB_UC1.33_02 – bổ sung từ hộp trắng
    givenEmployees(...TAT_CA);
    await expect(terminateEmployee("00000000-0000-4000-8000-000000000000", { terminatedOn: "2026-09-30", reason: "Chuyển công tác" }))
      .rejects.toThrow("Không tìm thấy hồ sơ nhân sự");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_03 Test_TerminateEmployee_DaThoiViec_BaoLoi", async () => {
    // WB_UC1.33_03 – Dữ liệu: TC_UC1.33_01
    givenEmployees(HOA);
    await expect(terminateEmployee(HOA.id, { terminatedOn: "2026-09-30", reason: "Chuyển công tác" }))
      .rejects.toThrow("Nhân sự này đã được đánh dấu thôi việc trước đó.");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_04 Test_TerminateEmployee_NgayThoiViecTrong_BaoLoi", async () => {
    // WB_UC1.33_04 – Dữ liệu: TC_UC1.33_03 (và TC_UC1.33_24 kiểm tra thứ tự RB4)
    givenEmployees(AN);
    await expect(terminateEmployee(AN.id, { terminatedOn: "", reason: "Nghỉ hưu" }))
      .rejects.toThrow("Ngày thôi việc không được để trống");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_05 Test_TerminateEmployee_NgayThoiViecKhongHopLe_BaoLoi", async () => {
    // WB_UC1.33_05 – Dữ liệu: TC_UC1.33_04
    givenEmployees(MAI);
    await expect(terminateEmployee(MAI.id, { terminatedOn: "2026-09-31", reason: "Chuyển công tác" }))
      .rejects.toThrow("Ngày thôi việc không hợp lệ");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_06 Test_TerminateEmployee_LyDoThoiViecChiKhoangTrang_BaoLoi", async () => {
    // WB_UC1.33_06 – Dữ liệu: TC_UC1.33_06
    givenEmployees(MAI);
    await expect(terminateEmployee(MAI.id, { terminatedOn: "2026-09-30", reason: "   " }))
      .rejects.toThrow("Lý do thôi việc không được để trống");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_07 Test_TerminateEmployee_LyDoThoiViec1001KyTu_BaoLoi", async () => {
    // WB_UC1.33_07 – Dữ liệu: TC_UC1.33_07
    givenEmployees(MAI);
    await expect(terminateEmployee(MAI.id, { terminatedOn: "2026-09-30", reason: "L".repeat(1001) }))
      .rejects.toThrow("Lý do thôi việc không được quá 1000 ký tự");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_08 Test_TerminateEmployee_DangGiuChucVu_BaoLoi", async () => {
    // WB_UC1.33_08 – Dữ liệu: TC_UC1.33_08 / TC_UC1.33_25 (RB4: kiểm tra chức vụ trước X5)
    givenEmployees(AN);
    await expect(terminateEmployee(AN.id, { terminatedOn: "2026-09-30", reason: "Nghỉ hưu", contractLiquidationReason: "" }))
      .rejects.toThrow("Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc.");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_09 Test_TerminateEmployee_ConHopDongThieuLyDoThanhLy_BaoLoi", async () => {
    // WB_UC1.33_09 – Dữ liệu: TC_UC1.33_10 (chỉ khoảng trắng)
    givenEmployees(LONG);
    await expect(terminateEmployee(LONG.id, { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "   " }))
      .rejects.toThrow("Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn.");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_10 Test_TerminateEmployee_LyDoThanhLy1001KyTu_BaoLoi", async () => {
    // WB_UC1.33_10 – Dữ liệu: TC_UC1.33_11
    givenEmployees(LONG);
    await expect(terminateEmployee(LONG.id, { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "T".repeat(1001) }))
      .rejects.toThrow("Lý do thanh lý hợp đồng không được quá 1000 ký tự");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_11 Test_TerminateEmployee_HDChoGiaHan_HetHieuLucHopDong", async () => {
    // WB_UC1.33_11 – Dữ liệu: TC_UC1.33_17
    givenEmployees(DUC);
    const res = await terminateEmployee(DUC.id, { terminatedOn: "2026-09-30", reason: "Chuyển công tác" });
    expect(res).toEqual({ message: "Đánh dấu thôi việc thành công" });
    expect(db.updateEmployee).toHaveBeenCalledWith(DUC.id, {
      workStatus: "terminated",
      terminatedOn: "2026-09-30",
      reason: "Chuyển công tác",
      orgUnitId: null,
      contractLiquidationReason: null,
    });
    expect(db.expireContracts).toHaveBeenCalledWith(DUC.id);
    expect(db.lockUserAccount).toHaveBeenCalledWith(DUC.id);
  });

  test("UT_UC1.33_12 Test_TerminateEmployee_ChuaCoHopDong_GiuNguyenHopDong", async () => {
    // WB_UC1.33_12 – Dữ liệu: TC_UC1.33_23
    givenEmployees(DUNG);
    const res = await terminateEmployee(DUNG.id, { terminatedOn: "2026-09-30", reason: "Không nhận việc" });
    expect(res).toEqual({ message: "Đánh dấu thôi việc thành công" });
    expect(db.expireContracts).not.toHaveBeenCalled();
    expect(db.lockUserAccount).toHaveBeenCalledWith(DUNG.id);
  });
});
```

**e) Giải thích mã:** Arrange gọi `givenEmployees(...)`, Act gọi `terminateEmployee(...)`, Assert kiểm tra thông báo lỗi + `expectNoTerminationSaved()` khi lỗi, hoặc kiểm tra payload `updateEmployee` cùng `expireContracts` / `lockUserAccount` khi thành công.

---

### KIỂM THỬ ĐƠN VỊ - KẾT QUẢ CỦA NGÔ QUANG TÙNG

**a) Kết quả chạy toàn bộ bộ test** (`npx vitest run tests/employees.test.ts --reporter=verbose --coverage`)

```text
✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_01 Test_SearchEmployees_KhopHoTen_TraVe1HoSo 3ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_02 Test_SearchEmployees_TuKhoaRong_BaoLoi 2ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_03 Test_SearchEmployees_DonViKhongCoHoSo_TraVeRong 0ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_04 Test_SearchEmployees_KhongKhopTenVaMa_TraVeRong 0ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_05 Test_SearchEmployees_KhopMaCanBo_TraVe1HoSo 0ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_06 Test_SearchEmployees_TuKhoaChuThuong_KhongPhanBietHoaThuong 0ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_07 Test_SearchEmployees_TuKhoaChiKhoangTrang_BaoLoi 0ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_08 Test_SearchEmployees_HaiHoSoKhopLienTiepCuoiDanhSach_DuPath 0ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_tcl0 Test_SearchEmployees_0 0ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_tcl1 Test_SearchEmployees_1 0ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_tcl2 Test_SearchEmployees_2 0ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_tclk Test_SearchEmployees_3 0ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_tcl(n-1) Test_SearchEmployees_4 0ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_tcln Test_SearchEmployees_5 0ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_tcl(n+1) Test_SearchEmployees_6 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_01 Test_CreateEmployee_DuLieuHopLeCoDonVi_TaoThanhCong 3ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_02 Test_CreateEmployee_HoTenTrong_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_03 Test_CreateEmployee_HoTenCoChuSo_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_04 Test_CreateEmployee_NgaySinhTrong_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_05 Test_CreateEmployee_NgaySinhKhongHopLe_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_06 Test_CreateEmployee_ChuaChonGioiTinh_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_07 Test_CreateEmployee_CCCDTrong_BaoLoi 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_08 Test_CreateEmployee_CCCDCoChuCai_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_09 Test_CreateEmployee_EmailTrong_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_10 Test_CreateEmployee_EmailSaiDinhDang_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_11 Test_CreateEmployee_SDTTrong_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_12 Test_CreateEmployee_SDTCoChuCai_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_13 Test_CreateEmployee_ThieuAnhChanDung_BaoLoi 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_14 Test_CreateEmployee_AnhChanDungSaiLoai_BaoLoi 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_15 Test_CreateEmployee_BangCapKhongPhaiPDF_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_16 Test_CreateEmployee_KhongCoQuaTrinhCongTac_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_17 Test_CreateEmployee_CongTacThieuNoiCongTac_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_18 Test_CreateEmployee_TuNgayCongTacKhongHopLe_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_19 Test_CreateEmployee_DenNgayCongTacKhongHopLe_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_20 Test_CreateEmployee_DenNgayBangTuNgay_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_21 Test_CreateEmployee_KhongCoChungChi_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_22 Test_CreateEmployee_ChungChiThieuTen_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_23 Test_CreateEmployee_ChungChiThieuNoiCap_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_24 Test_CreateEmployee_NgayCapChungChiKhongHopLe_BaoLoi 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_25 Test_CreateEmployee_NgayHetHanChungChiKhongHopLe_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_26 Test_CreateEmployee_NgayHetHanTruocNgayCap_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_27 Test_CreateEmployee_ChungChiKhongPhaiPDF_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_28 Test_CreateEmployee_NguoiNuocNgoaiThieuVisa_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_29 Test_CreateEmployee_NgayHetHanVisaKhongHopLe_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_30 Test_CreateEmployee_NgayHetHanHoChieuKhongHopLe_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_31 Test_CreateEmployee_NgayHetHanGPLDKhongHopLe_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_32 Test_CreateEmployee_GPLDKhongPhaiPDF_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_33 Test_CreateEmployee_CCCDDaTonTai_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_34 Test_CreateEmployee_DonViKhongTonTai_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_35 Test_CreateEmployee_NguoiNuocNgoaiKhongDonVi_TaoThanhCong 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_36 Test_CreateEmployee_NhieuQuaTrinhCongTacVaChungChi_VongLap2Lan 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_37 Test_CreateEmployee_KhongNuocNgoaiKhongDonVi_DuPath 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_38 Test_CreateEmployee_NguoiNuocNgoaiCoDonVi_DuPath 0ms
 ✓ tests/employees.test.ts > terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự > UT_UC1.33_01 Test_TerminateEmployee_ConHopDongCoLyDoThanhLy_ThanhCong 1ms
 ✓ tests/employees.test.ts > terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự > UT_UC1.33_02 Test_TerminateEmployee_KhongTimThayHoSo_BaoLoi 0ms
 ✓ tests/employees.test.ts > terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự > UT_UC1.33_03 Test_TerminateEmployee_DaThoiViec_BaoLoi 0ms
 ✓ tests/employees.test.ts > terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự > UT_UC1.33_04 Test_TerminateEmployee_NgayThoiViecTrong_BaoLoi 0ms
 ✓ tests/employees.test.ts > terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự > UT_UC1.33_05 Test_TerminateEmployee_NgayThoiViecKhongHopLe_BaoLoi 0ms
 ✓ tests/employees.test.ts > terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự > UT_UC1.33_06 Test_TerminateEmployee_LyDoThoiViecChiKhoangTrang_BaoLoi 0ms
 ✓ tests/employees.test.ts > terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự > UT_UC1.33_07 Test_TerminateEmployee_LyDoThoiViec1001KyTu_BaoLoi 0ms
 ✓ tests/employees.test.ts > terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự > UT_UC1.33_08 Test_TerminateEmployee_DangGiuChucVu_BaoLoi 0ms
 ✓ tests/employees.test.ts > terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự > UT_UC1.33_09 Test_TerminateEmployee_ConHopDongThieuLyDoThanhLy_BaoLoi 0ms
 ✓ tests/employees.test.ts > terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự > UT_UC1.33_10 Test_TerminateEmployee_LyDoThanhLy1001KyTu_BaoLoi 0ms
 ✓ tests/employees.test.ts > terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự > UT_UC1.33_11 Test_TerminateEmployee_HDChoGiaHan_HetHieuLucHopDong 0ms
 ✓ tests/employees.test.ts > terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự > UT_UC1.33_12 Test_TerminateEmployee_ChuaCoHopDong_GiuNguyenHopDong 0ms

 Test Files  1 passed (1)
      Tests  65 passed (65)
   Start at  19:52:37
   Duration  1.01s (transform 142ms, setup 0ms, collect 210ms, tests 30ms, environment 0ms, prepare 245ms)
```

**b) Độ bao phủ trên mã theo đặc tả** (bộ đo v8 của Vitest)

```text
-------------------|---------|----------|---------|---------
File               | % Stmts | % Branch | % Funcs | % Lines
-------------------|---------|----------|---------|---------
employees.service.ts |   100 |      100 |     100 |     100
-------------------|---------|----------|---------|---------
```

Công cụ xác nhận bộ test đạt **100% câu lệnh (C1)**, **100% nhánh (C2)**, **100% hàm** và **100% dòng** trên cả 3 hàm. C3 = 100% và All-du-paths = 100% được bảo đảm vì bộ test bao gồm đầy đủ các ca điều kiện con và cặp định nghĩa–sử dụng đã chứng minh ở phần hộp trắng.

**c) Đối chiếu kết quả với đặc tả**

Cả 65 test đều đạt. Với dữ liệu lấy từ hộp đen, cả 3 hàm cho đúng kết quả mong đợi của đặc tả ở mọi nhánh (chuẩn hóa khoảng trắng và không phân biệt hoa/thường ở UC 1.29; kiểm tra đủ `X1–X11` theo thứ tự `RB2–RB5` ở UC 1.31; kiểm tra `X3 → X4 → chức vụ → X5`, lưu đủ trường và chỉ kết thúc hợp đồng `valid`/`renewal` ở UC 1.33). Phần này **không ghi nhận sai khác** giữa mã đơn vị và đặc tả.

Kết luận trên chỉ áp dụng cho mã đầy đủ theo đặc tả được trình bày ở phần hộp trắng (chạy với stub). Đây không phải backend HRMS; hành vi trên hệ thống thật được đánh giá ở phần Kiểm thử tự động.

**Tổng hợp kiểm thử đơn vị – Ngô Quang Tùng (2351170631)**

| Use Case | Đơn vị (hàm) | Số test | Đạt | Không đạt | Bao phủ câu lệnh / nhánh |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1.29 Tìm kiếm hồ sơ nhân sự | `searchEmployees()` | 15 (8 + 7 vòng lặp) | 15 | 0 | 100% / 100% |
| 1.31 Thêm mới hồ sơ nhân sự | `createEmployee()` | 38 (35 + 1 vòng lặp + 2 DF) | 38 | 0 | 100% / 100% |
| 1.33 Đánh dấu thôi việc nhân sự | `terminateEmployee()` | 12 | 12 | 0 | 100% / 100% |
| **Tổng** | | **65** | **65** | **0** | |
