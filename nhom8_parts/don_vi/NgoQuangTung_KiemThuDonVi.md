**Ngô Quang Tùng – 2351170631**

**Phân hệ: Hồ sơ Nhân sự & Thôi việc**

**Kiểm thử đơn vị (Unit testing)**

*Đơn vị kiểm thử:* `searchEmployees()` (UC 1.29), `createEmployee()` (UC 1.31), `terminateEmployee()` (UC 1.33) trong `src/employees/employees.service.ts`. Lớp truy cập CSDL `src/employees/db.ts` được thay bằng stub. Tệp kiểm thử: `tests/employees.test.ts`.

*Phần dùng chung của tệp kiểm thử:*

```ts
import { beforeEach, describe, expect, test, vi } from "vitest";
import { db } from "../src/employees/db";
import { createEmployee, searchEmployees, terminateEmployee } from "../src/employees/employees.service";

vi.mock("../src/employees/db");

const A = { id: "e-a", fullName: "Nguyễn Văn An", staffCode: "CB2026001" };
const B = { id: "e-b", fullName: "Phạm Thị Dung", staffCode: "CB2026002" };
const C = { id: "e-c", fullName: "Nguyễn Thị Hoa", staffCode: "CB2026003" };
const HO_SO_THEO_DON_VI = { "u-cntt": [A, B], "u-kt": [C], "u-mt": [] };

const HS_GOC = { fullName: "Lê Hoàng Long", dob: "1985-05-15", gender: "NAM", email: "long.lh@tlu.edu.vn", phone: "0987650001" };
const CCCD_DA_CO = "001085012399";

const LONG = { id: "e-long", workStatus: "working", contractStatus: "valid", isManager: false };
const DUNG = { id: "e-dung", workStatus: "pending", contractStatus: "none", isManager: false };
const HOA = { id: "e-hoa", workStatus: "terminated", contractStatus: "expired", isManager: false };
const AN = { id: "e-an", workStatus: "working", contractStatus: "valid", isManager: true };

function givenUnitEmployees() {
  vi.mocked(db.findEmployees).mockImplementation(async (unitId) => HO_SO_THEO_DON_VI[unitId] ?? []);
}

function nguyenEmployees(n) {
  return Array.from({ length: n }, (_, i) => ({ id: `e-${i}`, fullName: `Nguyễn Văn ${i + 1}`, staffCode: `CB20260${10 + i}` }));
}

function givenEmployeeData({ cccdDaCo = [], maTiepTheo = "CB2026001" } = {}) {
  vi.mocked(db.findByNationalId).mockImplementation(async (id) => (cccdDaCo.includes(id) ? { nationalId: id } : undefined));
  vi.mocked(db.findOrgUnit).mockImplementation(async (id) => (id === "u-cntt" ? { id, unitName: "Khoa CNTT" } : undefined));
  vi.mocked(db.nextStaffCode).mockResolvedValue(maTiepTheo);
  vi.mocked(db.insertEmployee).mockImplementation(async (data) => ({ id: "e-new", ...data }));
}

function givenEmployees(...emps) {
  vi.mocked(db.findEmployee).mockImplementation(async (id) => emps.find((e) => e.id === id));
}

beforeEach(() => {
  vi.resetAllMocks();
});
```

- `A`, `B`, `C` là 3 hồ sơ mẫu của phần hộp trắng; `HO_SO_THEO_DON_VI` cho biết mỗi đơn vị có những hồ sơ nào (Khoa CNTT: A, B; Khoa Kinh tế: C; Khoa Môi trường: chưa có ai).
- `nguyenEmployees(n)` tạo `n` hồ sơ đều mang họ Nguyễn, dùng cho kiểm thử vòng lặp.
- `givenEmployeeData(...)` dựng stub cho UC 1.31: danh sách CCCD đã có, đơn vị tồn tại (chỉ Khoa CNTT), mã cán bộ sinh tiếp theo.
- `givenEmployees(...)` dựng stub `db.findEmployee` cho UC 1.33 với 4 nhân sự mẫu: Lê Hoàng Long (còn HĐ), Phạm Thị Dung (chưa có HĐ), Nguyễn Thị Hoa (đã thôi việc), Nguyễn Văn An (Trưởng khoa).

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.29: TÌM KIẾM HỒ SƠ NHÂN SỰ

*Đơn vị kiểm thử:* hàm `searchEmployees(keyword, orgUnitId)`; mã kiểm thử nằm trong khối `describe("searchEmployees …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function searchEmployees(keyword, orgUnitId) {
  if (!keyword)                                                    // 1
    throw new Error("Vui lòng nhập từ khóa tìm kiếm");             // 2
  const employees = await db.findEmployees(orgUnitId);             // 3
  const result = [];                                               // 4
  for (const emp of employees) {                                   // 5
    if (emp.fullName.includes(keyword) || emp.staffCode === keyword) // 6
      result.push(emp);                                            // 7
  }
  return { total: result.length, items: result };                  // 8
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `keyword`, `orgUnitId` và **giá trị do CSDL trả về** ở câu 3 (`db.findEmployees(orgUnitId)` – danh sách hồ sơ của đơn vị). Danh sách này quyết định cả **số lần lặp** của câu 5 lẫn dữ liệu được so khớp ở câu 6, nên được thay bằng **stub**: test tự quy định mỗi đơn vị có những hồ sơ nào (`u-cntt` → A, B; `u-kt` → C; `u-mt` → rỗng). *Đầu ra của đơn vị* là giá trị `return` ở câu 8 (`{ total, items }`) hoặc lỗi `throw` ở câu 2. Hàm chỉ đọc CSDL, nên **tác dụng phụ** duy nhất cần kiểm tra là: khi từ khóa rỗng thì câu 3 `db.findEmployees` **không** được gọi.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 1 `if (!keyword)` | Đ | `keyword = ""` | Câu 2: lỗi "Vui lòng nhập từ khóa tìm kiếm"; `findEmployees` không được gọi | UT_02 |
| | S | `keyword` khác rỗng | (đi tiếp câu 3) | UT_01, 03, 04, 05 |
| Câu 5 `for` | S ngay lần đầu (0 lần lặp) | Stub `findEmployees` → `[]` (`u-mt`) | Câu 8: `{ total: 0, items: [] }` | UT_03 |
| | Đ (vào thân vòng lặp) | Stub `findEmployees` → `[C]` (`u-kt`) | (đi tiếp câu 6) | UT_01, 04, 05 |
| Câu 6 `emp.fullName.includes(keyword)` (6a) | Đ | `keyword = "Nguyễn"`, họ tên C chứa "Nguyễn" | Câu 7, 8: `{ total: 1, items: [C] }` | UT_01 |
| | S | Từ khóa không nằm trong họ tên C | (xét tiếp 6b) | UT_04, 05 |
| Câu 6 `emp.staffCode === keyword` (6b) | Đ | `keyword = "CB2026003"` (mã của C) | Câu 7, 8: `{ total: 1, items: [C] }` | UT_05 |
| | S | `keyword = "Trần"` | Câu 7 không chạy; câu 8: `{ total: 0, items: [] }` | UT_04 |
| Vòng lặp câu 5 – số lần lặp | 0, 1, 2, 3, 4, 5, 6 lần | Stub `findEmployees` → `nguyenEmployees(n)` (n hồ sơ họ Nguyễn), `keyword = "Nguyễn"` | `total = n` | UT_tcl0 … tcl(n+1) |

Năm ca UT_01–05 trùng với 5 ca hộp trắng WB_UC1.29_01–05 nên bộ test đạt C1, C2, C3 = 100% như đã tính; 7 ca `tcl` ứng với 7 trường hợp kiểm thử vòng lặp ở mục h phần hộp trắng. Ngoài ra thêm ca UT_06 thiết kế theo đặc tả UC 1.29 (BR1 – tìm kiếm không phân biệt hoa thường), không xuất phát từ mã nguồn.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng / nguồn | Đầu vào (tham số) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.29_01 | WB_UC1.29_01 (P1, 6a Đ) | `keyword = "Nguyễn"`, `orgUnitId = "u-kt"` | `findEmployees("u-kt")` → `[C]` | `{ total: 1, items: [C] }` | Đạt |
| UT_UC1.29_02 | WB_UC1.29_02 (P2) | `keyword = ""`, `orgUnitId = "u-cntt"` | `findEmployees` → `[A, B]` (không được dùng tới) | Lỗi "Vui lòng nhập từ khóa tìm kiếm"; `findEmployees` không được gọi | Đạt |
| UT_UC1.29_03 | WB_UC1.29_03 (P3) | `keyword = "Nguyễn"`, `orgUnitId = "u-mt"` | `findEmployees("u-mt")` → `[]` | `{ total: 0, items: [] }` | Đạt |
| UT_UC1.29_04 | WB_UC1.29_04 (P4) | `keyword = "Trần"`, `orgUnitId = "u-kt"` | `findEmployees("u-kt")` → `[C]` | `{ total: 0, items: [] }` | Đạt |
| UT_UC1.29_05 | WB_UC1.29_05 (P1, 6b Đ) | `keyword = "CB2026003"`, `orgUnitId = "u-kt"` | `findEmployees("u-kt")` → `[C]` | `{ total: 1, items: [C] }` (khớp mã cán bộ) | Đạt |
| UT_UC1.29_06 | Đặc tả UC 1.29, BR1 | `keyword = "nguyễn"` (chữ thường), `orgUnitId = "u-kt"` | `findEmployees("u-kt")` → `[C]` | `{ total: 1, items: [C] }` (không phân biệt hoa thường) | **Không đạt** – `expected { total: +0, items: [] } to deeply equal { total: 1, items: [ { …(3) } ] }` |
| UT_UC1.29_tcl0 | tcl0 | `keyword = "Nguyễn"`, `orgUnitId = "u-bm"` | `findEmployees` → `nguyenEmployees(0)` | `total = 0` | Đạt |
| UT_UC1.29_tcl1 | tcl1 | như trên | `findEmployees` → `nguyenEmployees(1)` | `total = 1` | Đạt |
| UT_UC1.29_tcl2 | tcl2 | như trên | `findEmployees` → `nguyenEmployees(2)` | `total = 2` | Đạt |
| UT_UC1.29_tclk | tclk (k = 3) | như trên | `findEmployees` → `nguyenEmployees(3)` | `total = 3` | Đạt |
| UT_UC1.29_tcl(n-1) | tcl(n−1) | như trên | `findEmployees` → `nguyenEmployees(4)` | `total = 4` | Đạt |
| UT_UC1.29_tcln | tcln (n = 5) | như trên | `findEmployees` → `nguyenEmployees(5)` | `total = 5` | Đạt |
| UT_UC1.29_tcl(n+1) | tcl(n+1) | như trên | `findEmployees` → `nguyenEmployees(6)` | `total = 6` | Đạt |

**d) Mã kiểm thử**

```ts
describe("searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự", () => {
  test("UT_UC1.29_01 Test_SearchEmployees_KhopHoTen_TraVe1HoSo", async () => {
    givenUnitEmployees();

    expect(await searchEmployees("Nguyễn", "u-kt")).toEqual({ total: 1, items: [C] });
  });

  test("UT_UC1.29_02 Test_SearchEmployees_TuKhoaRong_BaoLoi", async () => {
    givenUnitEmployees();

    await expect(searchEmployees("", "u-cntt")).rejects.toThrow("Vui lòng nhập từ khóa tìm kiếm");
    expect(db.findEmployees).not.toHaveBeenCalled();
  });

  test("UT_UC1.29_03 Test_SearchEmployees_DonViKhongCoHoSo_TraVeRong", async () => {
    givenUnitEmployees();

    expect(await searchEmployees("Nguyễn", "u-mt")).toEqual({ total: 0, items: [] });
  });

  test("UT_UC1.29_04 Test_SearchEmployees_KhongKhopTenVaMa_TraVeRong", async () => {
    givenUnitEmployees();

    expect(await searchEmployees("Trần", "u-kt")).toEqual({ total: 0, items: [] });
  });

  test("UT_UC1.29_05 Test_SearchEmployees_KhopMaCanBo_TraVe1HoSo", async () => {
    givenUnitEmployees();

    expect(await searchEmployees("CB2026003", "u-kt")).toEqual({ total: 1, items: [C] });
  });

  test("UT_UC1.29_06 Test_SearchEmployees_TuKhoaChuThuong_VanTimThay", async () => {
    givenUnitEmployees();

    expect(await searchEmployees("nguyễn", "u-kt"), "đặc tả BR1: không phân biệt hoa thường")
      .toEqual({ total: 1, items: [C] });
  });

  test.each([
    ["tcl0", 0], ["tcl1", 1], ["tcl2", 2], ["tclk", 3], ["tcl(n-1)", 4], ["tcln", 5], ["tcl(n+1)", 6],
  ])("UT_UC1.29_%s Test_SearchEmployees_VongLap_%i_HoSo", async (_, n) => {
    vi.mocked(db.findEmployees).mockResolvedValue(nguyenEmployees(n));

    const res = await searchEmployees("Nguyễn", "u-bm");

    expect(res.total).toBe(n);
  });
});
```

Ca UT_UC1.29_06 được thiết kế theo đặc tả UC 1.29 (BR1), không có trong bộ ca hộp trắng. Ca kiểm thử vòng lặp dùng `test.each`: một khai báo sinh ra **7 test riêng biệt**, mỗi số lần lặp là một test có tên riêng, chạy và báo kết quả độc lập.

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenUnitEmployees()` quy định `db.findEmployees` trả về danh sách hồ sơ theo mã đơn vị (`u-kt` → `[C]`, `u-mt` → `[]`, `u-cntt` → `[A, B]`); với ca vòng lặp, `vi.mocked(db.findEmployees).mockResolvedValue(nguyenEmployees(n))` tạo đúng `n` hồ sơ để vòng lặp câu 5 chạy `n` lần.
- **Act** (thực hiện) ← cột *Đầu vào (tham số)*: gọi `await searchEmployees(keyword, orgUnitId)` với đúng từ khóa và mã đơn vị của ca.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: kết quả trả về ở câu 8 kiểm tra bằng `toEqual({ total, items })` (hoặc `res.total` bằng `toBe(n)` ở ca vòng lặp); lỗi ở câu 2 kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc câu 3 không chạy kiểm tra bằng `expect(db.findEmployees).not.toHaveBeenCalled()`.

| Test | Arrange (lấy từ giá trị stub) | Act (lấy từ đầu vào) | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.29_01 | `givenUnitEmployees()` → `u-kt` có `[C]` → câu 5 Đ; tên C chứa "Nguyễn" → 6a Đ | `searchEmployees("Nguyễn", "u-kt")` | `toEqual({ total: 1, items: [C] })` |
| UT_UC1.29_02 | `givenUnitEmployees()` (không cần tới vì dừng ở câu 2) | `searchEmployees("", "u-cntt")` → câu 1 Đ | `rejects.toThrow` đúng thông báo câu 2; `findEmployees` không được gọi (chứng minh đã dừng trước câu 3) |
| UT_UC1.29_03 | `givenUnitEmployees()` → `u-mt` rỗng → câu 5 S ngay lần đầu | `searchEmployees("Nguyễn", "u-mt")` | `toEqual({ total: 0, items: [] })` |
| UT_UC1.29_04 | `givenUnitEmployees()` → `[C]`; "Trần" không khớp tên, không khớp mã → 6a S, 6b S | `searchEmployees("Trần", "u-kt")` | `toEqual({ total: 0, items: [] })` (câu 7 không chạy) |
| UT_UC1.29_05 | `givenUnitEmployees()` → `[C]`; "CB2026003" không nằm trong tên → 6a S, bằng mã C → 6b Đ | `searchEmployees("CB2026003", "u-kt")` | `toEqual({ total: 1, items: [C] })` |
| UT_UC1.29_06 | `givenUnitEmployees()` → `[C]` | `searchEmployees("nguyễn", "u-kt")` | `toEqual({ total: 1, items: [C] })` theo BR1; thông điệp `"đặc tả BR1: …"` giải thích khi test không đạt |
| UT_UC1.29_tcl… | `findEmployees` → `nguyenEmployees(n)` với n = 0…6 (lấy từ cột thứ hai của mảng `test.each`) | `searchEmployees("Nguyễn", "u-bm")` | `res.total` bằng `n` |

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.31: THÊM MỚI HỒ SƠ NHÂN SỰ

*Đơn vị kiểm thử:* hàm `createEmployee(data)`; mã kiểm thử nằm trong khối `describe("createEmployee …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function createEmployee(data) {
  if (!data.nationalId || data.nationalId.length !== 12)           // 1
    throw new Error("Số CCCD/CMND không hợp lệ");                  // 2
  const dup = await db.findByNationalId(data.nationalId);          // 3
  if (dup)                                                         // 4
    throw new Error("Số CCCD/CMND đã tồn tại");                    // 5
  if (data.orgUnitId) {                                            // 6
    const unit = await db.findOrgUnit(data.orgUnitId);             // 7
    if (!unit)                                                     // 8
      throw new Error("Đơn vị không tồn tại");                     // 9
  }
  const staffCode = await db.nextStaffCode();                      // 10
  const emp = await db.insertEmployee({ ...data, staffCode, workStatus: "pending" }); // 11
  return emp;                                                      // 12
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `data` (dữ liệu gốc `HS_GOC` cộng với `nationalId`, `orgUnitId`) và **giá trị do CSDL trả về** ở bốn lời gọi: câu 3 `db.findByNationalId` (CCCD đã có chưa), câu 7 `db.findOrgUnit` (đơn vị có tồn tại không), câu 10 `db.nextStaffCode` (mã cán bộ tiếp theo) và câu 11 `db.insertEmployee` (bản ghi vừa lưu). Cả bốn được thay bằng **stub** qua hàm `givenEmployeeData({ cccdDaCo, maTiepTheo })`: `cccdDaCo` là danh sách CCCD đã có, chỉ `u-cntt` là đơn vị tồn tại, `maTiepTheo` là mã cán bộ sẽ sinh. *Đầu ra của đơn vị* là hồ sơ `return` ở câu 12 hoặc lỗi `throw` ở câu 2, 5, 9; ngoài ra còn kiểm tra **tác dụng phụ** – câu 11 `db.insertEmployee` có được gọi hay không (có gọi nghĩa là đã ghi CSDL) và câu 7 `db.findOrgUnit` có bị bỏ qua khi không chọn đơn vị.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 1 `!data.nationalId` (1a) | Đ | `data` không có `nationalId` | Câu 2: lỗi "Số CCCD/CMND không hợp lệ"; `insertEmployee` không được gọi | UT_02 |
| | S | Có `nationalId` | (xét tiếp 1b) | UT_01, 03, 04, 05, 06 |
| Câu 1 `data.nationalId.length !== 12` (1b) | Đ | `nationalId` 11 chữ số | Như câu 2 ở trên | UT_03 |
| | S | `nationalId` đủ 12 ký tự | (đi tiếp câu 3) | UT_01, 04, 05, 06 |
| Câu 4 `if (dup)` | Đ | Stub `findByNationalId` → hồ sơ đã có (`cccdDaCo` chứa CCCD) | Câu 5: lỗi "Số CCCD/CMND đã tồn tại"; `insertEmployee` không được gọi | UT_04 |
| | S | Stub `findByNationalId` → `undefined` | (đi tiếp câu 6) | UT_01, 05, 06 |
| Câu 6 `if (data.orgUnitId)` | Đ | Có `orgUnitId` | (đi tiếp câu 7) | UT_01, 06 |
| | S | Không có `orgUnitId` | `findOrgUnit` **không** được gọi; câu 10–12 tạo hồ sơ chưa có đơn vị | UT_05 |
| Câu 8 `if (!unit)` | Đ | Stub `findOrgUnit` → `undefined` (đơn vị không tồn tại) | Câu 9: lỗi "Đơn vị không tồn tại"; `insertEmployee` không được gọi | UT_06 |
| | S | Stub `findOrgUnit("u-cntt")` → Khoa CNTT | Câu 10–12: hồ sơ có `staffCode` = giá trị stub `nextStaffCode`, `workStatus = "pending"` | UT_01 |

Sáu ca UT_01–06 trùng với 6 ca hộp trắng WB_UC1.31_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Ngoài ra thêm ca UT_07 thiết kế theo đặc tả UC 1.31 (BR2 – CCCD chỉ gồm đúng 12 chữ số), không xuất phát từ mã nguồn.

**c) Bảng ca kiểm thử**

Dữ liệu gốc `HS_GOC`: Lê Hoàng Long, sinh 1985-05-15, nam, `long.lh@tlu.edu.vn`, `0987650001`.

| Mã ca | Ca hộp trắng / nguồn | Đầu vào (tham số `data`) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.31_01 | WB_UC1.31_01 (P1) | `HS_GOC`, `nationalId = "001085012399"`, `orgUnitId = "u-cntt"` | `findByNationalId` → `undefined`; `findOrgUnit` → Khoa CNTT; `nextStaffCode` → `CB2026001`; `insertEmployee` → `{ id: "e-new", ...data }` | Hồ sơ có `staffCode = "CB2026001"`, `workStatus = "pending"`, `orgUnitId = "u-cntt"` | Đạt |
| UT_UC1.31_02 | WB_UC1.31_02 (P2, 1a Đ) | `HS_GOC`, không có `nationalId` | (không được dùng tới) | Lỗi "Số CCCD/CMND không hợp lệ"; `insertEmployee` không được gọi | Đạt |
| UT_UC1.31_03 | WB_UC1.31_03 (P2, 1b Đ) | `HS_GOC`, `nationalId = "00108501239"` (11 chữ số) | (không được dùng tới) | Lỗi "Số CCCD/CMND không hợp lệ"; `insertEmployee` không được gọi | Đạt |
| UT_UC1.31_04 | WB_UC1.31_04 (P3) | `HS_GOC`, `email = "long.lh2@tlu.edu.vn"`, `nationalId = "001085012399"` | `findByNationalId` → hồ sơ đã có (`cccdDaCo = ["001085012399"]`) | Lỗi "Số CCCD/CMND đã tồn tại"; `insertEmployee` không được gọi | Đạt |
| UT_UC1.31_05 | WB_UC1.31_05 (P4) | `HS_GOC`, `email = "long.lh5@tlu.edu.vn"`, `nationalId = "001085012400"`, không có `orgUnitId` | `findByNationalId` → `undefined`; `nextStaffCode` → `CB2026002`; `insertEmployee` → `{ id: "e-new", ...data }` | Hồ sơ có `staffCode = "CB2026002"`, `workStatus = "pending"`, `orgUnitId` không có; `findOrgUnit` không được gọi | Đạt |
| UT_UC1.31_06 | WB_UC1.31_06 (P5) | `HS_GOC`, `email = "long.lh6@tlu.edu.vn"`, `nationalId = "001085012401"`, `orgUnitId = "00000000-0000-4000-8000-000000000000"` | `findByNationalId` → `undefined`; `findOrgUnit` → `undefined` | Lỗi "Đơn vị không tồn tại"; `insertEmployee` không được gọi | Đạt |
| UT_UC1.31_07 | Đặc tả UC 1.31, BR2 | `HS_GOC`, `nationalId = "00108501239A"` (đủ 12 ký tự nhưng có chữ cái) | `findByNationalId` → `undefined`; `nextStaffCode` → `CB2026001` | Lỗi "Số CCCD/CMND không hợp lệ" | **Không đạt** – `promise resolved "{ id: 'e-new', …(8) }" instead of rejecting` |

**d) Mã kiểm thử**

```ts
describe("createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự", () => {
  test("UT_UC1.31_01 Test_CreateEmployee_DuLieuHopLeCoDonVi_TaoThanhCong", async () => {
    givenEmployeeData();

    const emp = await createEmployee({ ...HS_GOC, nationalId: CCCD_DA_CO, orgUnitId: "u-cntt" });

    expect(emp).toMatchObject({ staffCode: "CB2026001", workStatus: "pending", orgUnitId: "u-cntt" });
  });

  test("UT_UC1.31_02 Test_CreateEmployee_ThieuCCCD_BaoLoi", async () => {
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC })).rejects.toThrow("Số CCCD/CMND không hợp lệ");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_03 Test_CreateEmployee_CCCD11ChuSo_BaoLoi", async () => {
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, nationalId: "00108501239" })).rejects.toThrow("Số CCCD/CMND không hợp lệ");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_04 Test_CreateEmployee_CCCDDaTonTai_BaoLoi", async () => {
    givenEmployeeData({ cccdDaCo: [CCCD_DA_CO] });

    await expect(createEmployee({ ...HS_GOC, email: "long.lh2@tlu.edu.vn", nationalId: CCCD_DA_CO }))
      .rejects.toThrow("Số CCCD/CMND đã tồn tại");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_05 Test_CreateEmployee_KhongChonDonVi_TaoThanhCong", async () => {
    givenEmployeeData({ cccdDaCo: [CCCD_DA_CO], maTiepTheo: "CB2026002" });

    const emp = await createEmployee({ ...HS_GOC, email: "long.lh5@tlu.edu.vn", nationalId: "001085012400" });

    expect(emp).toMatchObject({ staffCode: "CB2026002", workStatus: "pending" });
    expect(emp.orgUnitId).toBeUndefined();
    expect(db.findOrgUnit).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_06 Test_CreateEmployee_DonViKhongTonTai_BaoLoi", async () => {
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, email: "long.lh6@tlu.edu.vn", nationalId: "001085012401",
      orgUnitId: "00000000-0000-4000-8000-000000000000" })).rejects.toThrow("Đơn vị không tồn tại");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_07 Test_CreateEmployee_CCCDCoChuCai_BaoLoi", async () => {
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, nationalId: "00108501239A" }),
      "đặc tả BR2: CCCD chỉ gồm chữ số").rejects.toThrow("Số CCCD/CMND không hợp lệ");
  });
});
```

Ca UT_UC1.31_07 được thiết kế theo đặc tả UC 1.31 (BR2), không có trong bộ ca hộp trắng.

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenEmployeeData()` dựng stub cho cả bốn lời gọi CSDL; tham số `cccdDaCo` quy định `findByNationalId` có tìm thấy CCCD hay không (câu 4), `maTiepTheo` quy định `nextStaffCode` trả về mã nào (câu 10); `findOrgUnit` chỉ tìm thấy `u-cntt` (câu 8); `insertEmployee` trả lại đúng dữ liệu được ghi kèm `id: "e-new"` (câu 11).
- **Act** (thực hiện) ← cột *Đầu vào (tham số `data`)*: gọi `await createEmployee({ ...HS_GOC, ... })`, chỉ thay các trường quyết định nhánh (`nationalId`, `orgUnitId`, `email`).
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: hồ sơ trả về ở câu 12 kiểm tra bằng `toMatchObject({ staffCode, workStatus, ... })`; lỗi ở câu 2, 5, 9 kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc có / không ghi CSDL kiểm tra bằng `expect(db.insertEmployee).not.toHaveBeenCalled()`, việc bỏ qua câu 7 bằng `expect(db.findOrgUnit).not.toHaveBeenCalled()`.

| Test | Arrange (lấy từ giá trị stub) | Act (lấy từ đầu vào) | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.31_01 | `givenEmployeeData()`: chưa có CCCD nào → câu 4 S; `u-cntt` tồn tại → câu 8 S; mã tiếp theo `CB2026001` | `createEmployee({ ...HS_GOC, nationalId: CCCD_DA_CO, orgUnitId: "u-cntt" })` | `toMatchObject({ staffCode: "CB2026001", workStatus: "pending", orgUnitId: "u-cntt" })` (câu 10–12 đã chạy) |
| UT_UC1.31_02 | `givenEmployeeData()` | `createEmployee({ ...HS_GOC })` → 1a Đ | `rejects.toThrow` đúng thông báo câu 2; `insertEmployee` không được gọi |
| UT_UC1.31_03 | `givenEmployeeData()` | `nationalId: "00108501239"` → 1a S, 1b Đ | Như UT_UC1.31_02 |
| UT_UC1.31_04 | `givenEmployeeData({ cccdDaCo: [CCCD_DA_CO] })` → `findByNationalId` tìm thấy → câu 4 Đ | `nationalId: CCCD_DA_CO` | `rejects.toThrow` đúng thông báo câu 5; `insertEmployee` không được gọi |
| UT_UC1.31_05 | `givenEmployeeData({ cccdDaCo: [CCCD_DA_CO], maTiepTheo: "CB2026002" })`; CCCD mới → câu 4 S | Không có `orgUnitId` → câu 6 S | `staffCode = "CB2026002"`, `workStatus = "pending"`; `emp.orgUnitId` là `undefined`; `findOrgUnit` không được gọi (chứng minh đã bỏ qua câu 7) |
| UT_UC1.31_06 | `givenEmployeeData()` → `findOrgUnit` không tìm thấy id lạ → câu 8 Đ | `orgUnitId: "00000000-0000-4000-8000-000000000000"` | `rejects.toThrow` đúng thông báo câu 9; `insertEmployee` không được gọi |
| UT_UC1.31_07 | `givenEmployeeData()` | `nationalId: "00108501239A"` | `rejects.toThrow("Số CCCD/CMND không hợp lệ")` theo BR2; thông điệp `"đặc tả BR2: …"` giải thích khi test không đạt |

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.33: ĐÁNH DẤU THÔI VIỆC NHÂN SỰ

*Đơn vị kiểm thử:* hàm `terminateEmployee(id, data)`; mã kiểm thử nằm trong khối `describe("terminateEmployee …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function terminateEmployee(id, data) {
  const emp = await db.findEmployee(id);                           // 1
  if (!emp)                                                        // 2
    throw new Error("Không tìm thấy hồ sơ nhân sự");               // 3
  if (emp.workStatus === "terminated")                             // 4
    throw new Error("Nhân sự này đã được đánh dấu thôi việc trước đó."); // 5
  if (emp.isManager)                                               // 6
    throw new Error("Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."); // 7
  if (emp.contractStatus === "valid" && !data.contractLiquidationReason) // 8
    throw new Error("Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."); // 9
  await db.updateEmployee(id, { workStatus: "terminated", terminatedOn: data.terminatedOn }); // 10
  await db.expireContracts(id);                                    // 11
  return { message: "Đánh dấu thôi việc thành công" };             // 12
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `id`, `data` (`terminatedOn`, `reason`, `contractLiquidationReason`) và **giá trị do CSDL trả về** ở câu 1 (`db.findEmployee(id)`). Ba điểm quyết định câu 4, 6, 8a đều đọc thuộc tính của hồ sơ này (`workStatus`, `isManager`, `contractStatus`), nên chỉ cần stub `findEmployee` trả về đúng nhân sự mẫu là điều khiển được nhánh: `givenEmployees(...)` nhận danh sách nhân sự mẫu (LONG – còn HĐ; DUNG – chưa có HĐ; HOA – đã thôi việc; AN – Trưởng khoa). *Đầu ra của đơn vị* là thông báo `return` ở câu 12 hoặc lỗi `throw` ở câu 3, 5, 7, 9; ngoài ra còn kiểm tra **tác dụng phụ** – câu 10 `db.updateEmployee` được gọi với đúng tham số (`workStatus: "terminated"`, `terminatedOn`) và câu 11 `db.expireContracts` được gọi, hoặc `updateEmployee` **không** được gọi khi hàm báo lỗi.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 2 `if (!emp)` | Đ | Stub `findEmployee` → `undefined` (`givenEmployees()` rỗng) | Câu 3: lỗi "Không tìm thấy hồ sơ nhân sự"; `updateEmployee` không được gọi | UT_03 |
| | S | Stub `findEmployee` → một nhân sự mẫu | (đi tiếp câu 4) | UT_01, 02, 04, 05, 06 |
| Câu 4 `emp.workStatus === "terminated"` | Đ | Stub → HOA (`workStatus = "terminated"`) | Câu 5: lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó."; `updateEmployee` không được gọi | UT_04 |
| | S | Stub → nhân sự `working` / `pending` | (đi tiếp câu 6) | UT_01, 02, 05, 06 |
| Câu 6 `if (emp.isManager)` | Đ | Stub → AN (`isManager = true`) | Câu 7: lỗi "Vui lòng bãi nhiệm chức vụ …"; `updateEmployee` không được gọi | UT_05 |
| | S | Stub → nhân sự `isManager = false` | (đi tiếp câu 8) | UT_01, 02, 06 |
| Câu 8 `emp.contractStatus === "valid"` (8a) | S (8b không được xét) | Stub → DUNG (`contractStatus = "none"`); `data` không có lý do thanh lý | Câu 10–12: thành công; `updateEmployee(DUNG.id, …)` | UT_02 |
| | Đ | Stub → LONG (`contractStatus = "valid"`) | (xét tiếp 8b) | UT_01, 06 |
| Câu 8 `!data.contractLiquidationReason` (8b) | Đ | LONG; `data` không có `contractLiquidationReason` | Câu 9: lỗi "Nhân sự này vẫn còn hợp đồng …"; `updateEmployee` không được gọi | UT_06 |
| | S | LONG; `data` có `contractLiquidationReason` | Câu 10–12: `{ message: "Đánh dấu thôi việc thành công" }`; `updateEmployee(LONG.id, { workStatus: "terminated", terminatedOn })`; `expireContracts(LONG.id)` | UT_01 |

Sáu ca trên trùng với 6 ca hộp trắng WB_UC1.33_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Đầu vào (tham số) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.33_01 | WB_UC1.33_01 (P1, 8a Đ) | `id = "e-long"`; `data = { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "Thỏa thuận chấm dứt HĐ trước hạn" }` | `findEmployee` → LONG (`working`, HĐ `valid`, không chức vụ) | `{ message: "Đánh dấu thôi việc thành công" }`; `updateEmployee("e-long", { workStatus: "terminated", terminatedOn: "2026-09-30" })`; `expireContracts("e-long")` | Đạt |
| UT_UC1.33_02 | WB_UC1.33_02 (P1, 8a S) | `id = "e-dung"`; `data = { terminatedOn: "2026-09-30", reason: "Không nhận việc" }` | `findEmployee` → DUNG (`pending`, HĐ `none`) | `{ message: "Đánh dấu thôi việc thành công" }`; `updateEmployee("e-dung", { workStatus: "terminated", terminatedOn: "2026-09-30" })` | Đạt |
| UT_UC1.33_03 | WB_UC1.33_03 (P2) | `id = "00000000-0000-4000-8000-000000000000"`; `data = { terminatedOn: "2026-09-30", reason: "Nghỉ" }` | `findEmployee` → `undefined` | Lỗi "Không tìm thấy hồ sơ nhân sự"; `updateEmployee` không được gọi | Đạt |
| UT_UC1.33_04 | WB_UC1.33_04 (P3) | `id = "e-hoa"`; `data = { terminatedOn: "2026-09-30", reason: "Nghỉ việc" }` | `findEmployee` → HOA (`terminated`) | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó."; `updateEmployee` không được gọi | Đạt |
| UT_UC1.33_05 | WB_UC1.33_05 (P4) | `id = "e-an"`; `data = { terminatedOn: "2026-09-30", reason: "Nghỉ hưu" }` | `findEmployee` → AN (`isManager = true`) | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."; `updateEmployee` không được gọi | Đạt |
| UT_UC1.33_06 | WB_UC1.33_06 (P5) | `id = "e-long"`; `data = { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài" }` (không có lý do thanh lý) | `findEmployee` → LONG (HĐ `valid`) | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."; `updateEmployee` không được gọi | Đạt |

**d) Mã kiểm thử**

```ts
describe("terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự", () => {
  test("UT_UC1.33_01 Test_TerminateEmployee_ConHopDongCoLyDoThanhLy_ThanhCong", async () => {
    givenEmployees(LONG);

    const res = await terminateEmployee(LONG.id, { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài",
      contractLiquidationReason: "Thỏa thuận chấm dứt HĐ trước hạn" });

    expect(res).toEqual({ message: "Đánh dấu thôi việc thành công" });
    expect(db.updateEmployee).toHaveBeenCalledWith(LONG.id, { workStatus: "terminated", terminatedOn: "2026-09-30" });
    expect(db.expireContracts).toHaveBeenCalledWith(LONG.id);
  });

  test("UT_UC1.33_02 Test_TerminateEmployee_ChuaCoHopDong_ThanhCongKhongCanLyDoThanhLy", async () => {
    givenEmployees(DUNG);

    const res = await terminateEmployee(DUNG.id, { terminatedOn: "2026-09-30", reason: "Không nhận việc" });

    expect(res).toEqual({ message: "Đánh dấu thôi việc thành công" });
    expect(db.updateEmployee).toHaveBeenCalledWith(DUNG.id, { workStatus: "terminated", terminatedOn: "2026-09-30" });
  });

  test("UT_UC1.33_03 Test_TerminateEmployee_KhongTimThayHoSo_BaoLoi", async () => {
    givenEmployees();

    await expect(terminateEmployee("00000000-0000-4000-8000-000000000000", { terminatedOn: "2026-09-30", reason: "Nghỉ" }))
      .rejects.toThrow("Không tìm thấy hồ sơ nhân sự");
    expect(db.updateEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.33_04 Test_TerminateEmployee_DaThoiViec_BaoLoi", async () => {
    givenEmployees(HOA);

    await expect(terminateEmployee(HOA.id, { terminatedOn: "2026-09-30", reason: "Nghỉ việc" }))
      .rejects.toThrow("Nhân sự này đã được đánh dấu thôi việc trước đó.");
    expect(db.updateEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.33_05 Test_TerminateEmployee_DangGiuChucVu_BaoLoi", async () => {
    givenEmployees(AN);

    await expect(terminateEmployee(AN.id, { terminatedOn: "2026-09-30", reason: "Nghỉ hưu" }))
      .rejects.toThrow("Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc.");
    expect(db.updateEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.33_06 Test_TerminateEmployee_ConHopDongThieuLyDoThanhLy_BaoLoi", async () => {
    givenEmployees(LONG);

    await expect(terminateEmployee(LONG.id, { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài" }))
      .rejects.toThrow("Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn.");
    expect(db.updateEmployee).not.toHaveBeenCalled();
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenEmployees(LONG | DUNG | HOA | AN)` quy định `db.findEmployee` trả về nhân sự mẫu nào – chính thuộc tính của nhân sự đó (`workStatus`, `isManager`, `contractStatus`) quyết định nhánh ở câu 4, 6, 8a; `givenEmployees()` không có tham số làm `findEmployee` trả `undefined` (câu 2 Đ). `updateEmployee`, `expireContracts` là stub rỗng do `vi.mock`, chỉ dùng để ghi nhận lời gọi.
- **Act** (thực hiện) ← cột *Đầu vào (tham số)*: gọi `await terminateEmployee(id, data)`; có / không có `contractLiquidationReason` trong `data` quyết định 8b.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: thông báo trả về ở câu 12 kiểm tra bằng `toEqual({ message: ... })`; lỗi ở câu 3, 5, 7, 9 kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc ghi CSDL ở câu 10, 11 kiểm tra bằng `toHaveBeenCalledWith(...)`, việc không ghi bằng `expect(db.updateEmployee).not.toHaveBeenCalled()`.

| Test | Arrange (lấy từ giá trị stub) | Act (lấy từ đầu vào) | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.33_01 | `givenEmployees(LONG)` → câu 2, 4, 6 S; HĐ `valid` → 8a Đ | `terminateEmployee(LONG.id, { …, contractLiquidationReason: "…" })` → 8b S | `toEqual({ message: "Đánh dấu thôi việc thành công" })`; `updateEmployee` được gọi với `(LONG.id, { workStatus: "terminated", terminatedOn: "2026-09-30" })`; `expireContracts` được gọi với `LONG.id` |
| UT_UC1.33_02 | `givenEmployees(DUNG)` → HĐ `none` → 8a S (8b không xét) | `terminateEmployee(DUNG.id, { terminatedOn, reason })` (không có lý do thanh lý) | `toEqual({ message: … })`; `updateEmployee` được gọi với `(DUNG.id, { workStatus: "terminated", terminatedOn: "2026-09-30" })` |
| UT_UC1.33_03 | `givenEmployees()` rỗng → `findEmployee` trả `undefined` → câu 2 Đ | `terminateEmployee("00000000-…", …)` | `rejects.toThrow` đúng thông báo câu 3; `updateEmployee` không được gọi |
| UT_UC1.33_04 | `givenEmployees(HOA)` → `terminated` → câu 4 Đ | `terminateEmployee(HOA.id, …)` | `rejects.toThrow` đúng thông báo câu 5; `updateEmployee` không được gọi |
| UT_UC1.33_05 | `givenEmployees(AN)` → `isManager` → câu 6 Đ | `terminateEmployee(AN.id, …)` | `rejects.toThrow` đúng thông báo câu 7; `updateEmployee` không được gọi |
| UT_UC1.33_06 | `givenEmployees(LONG)` → 8a Đ | `terminateEmployee(LONG.id, { terminatedOn, reason })` → 8b Đ | `rejects.toThrow` đúng thông báo câu 9; `updateEmployee` không được gọi |

---

### KIỂM THỬ ĐƠN VỊ - KẾT QUẢ CỦA NGÔ QUANG TÙNG

**a) Kết quả chạy** – lệnh `npx vitest run tests/employees.test.ts --reporter=verbose`

```text
 ✓ UT_UC1.29_01 Test_SearchEmployees_KhopHoTen_TraVe1HoSo 1ms
 ✓ UT_UC1.29_02 Test_SearchEmployees_TuKhoaRong_BaoLoi 1ms
 ✓ UT_UC1.29_03 Test_SearchEmployees_DonViKhongCoHoSo_TraVeRong 0ms
 ✓ UT_UC1.29_04 Test_SearchEmployees_KhongKhopTenVaMa_TraVeRong 0ms
 ✓ UT_UC1.29_05 Test_SearchEmployees_KhopMaCanBo_TraVe1HoSo 0ms
 × UT_UC1.29_06 Test_SearchEmployees_TuKhoaChuThuong_VanTimThay 6ms
   → đặc tả BR1: không phân biệt hoa thường:
     expected { total: +0, items: [] } to deeply equal { total: 1, items: [ { …(3) } ] }
 ✓ UT_UC1.29_tcl0 Test_SearchEmployees_VongLap_0_HoSo 0ms
 ✓ UT_UC1.29_tcl1 Test_SearchEmployees_VongLap_1_HoSo 0ms
 ✓ UT_UC1.29_tcl2 Test_SearchEmployees_VongLap_2_HoSo 0ms
 ✓ UT_UC1.29_tclk Test_SearchEmployees_VongLap_3_HoSo 0ms
 ✓ UT_UC1.29_tcl(n-1) Test_SearchEmployees_VongLap_4_HoSo 0ms
 ✓ UT_UC1.29_tcln Test_SearchEmployees_VongLap_5_HoSo 0ms
 ✓ UT_UC1.29_tcl(n+1) Test_SearchEmployees_VongLap_6_HoSo 0ms
 ✓ UT_UC1.31_01 Test_CreateEmployee_DuLieuHopLeCoDonVi_TaoThanhCong 1ms
 ✓ UT_UC1.31_02 Test_CreateEmployee_ThieuCCCD_BaoLoi 0ms
 ✓ UT_UC1.31_03 Test_CreateEmployee_CCCD11ChuSo_BaoLoi 0ms
 ✓ UT_UC1.31_04 Test_CreateEmployee_CCCDDaTonTai_BaoLoi 0ms
 ✓ UT_UC1.31_05 Test_CreateEmployee_KhongChonDonVi_TaoThanhCong 0ms
 ✓ UT_UC1.31_06 Test_CreateEmployee_DonViKhongTonTai_BaoLoi 0ms
 × UT_UC1.31_07 Test_CreateEmployee_CCCDCoChuCai_BaoLoi 2ms
   → promise resolved "{ id: 'e-new', …(8) }" instead of rejecting
 ✓ UT_UC1.33_01 Test_TerminateEmployee_ConHopDongCoLyDoThanhLy_ThanhCong 0ms
 ✓ UT_UC1.33_02 Test_TerminateEmployee_ChuaCoHopDong_ThanhCongKhongCanLyDoThanhLy 0ms
 ✓ UT_UC1.33_03 Test_TerminateEmployee_KhongTimThayHoSo_BaoLoi 0ms
 ✓ UT_UC1.33_04 Test_TerminateEmployee_DaThoiViec_BaoLoi 0ms
 ✓ UT_UC1.33_05 Test_TerminateEmployee_DangGiuChucVu_BaoLoi 0ms
 ✓ UT_UC1.33_06 Test_TerminateEmployee_ConHopDongThieuLyDoThanhLy_BaoLoi 0ms
 Test Files  1 failed (1)
      Tests  2 failed | 24 passed (26)
   Duration  393ms
```

**b) Độ bao phủ** – lệnh `npm run coverage`, đo trên `employees.service.ts`

```text
------------------------|---------|----------|---------|---------
File                    | % Stmts | % Branch | % Funcs | % Lines
------------------------|---------|----------|---------|---------
employees.service.ts    |     100 |      100 |     100 |     100
------------------------|---------|----------|---------|---------
```

Công cụ xác nhận bộ test đạt **100% câu lệnh (C1)** và **100% nhánh (C2)**, khớp với kết quả tính tay ở phần hộp trắng. C3 = 100% được bảo đảm vì các ca phủ điều kiện con ở phần hộp trắng (UT_UC1.29_01/05 cho 6a/6b, UT_UC1.31_02/03 cho 1a/1b, UT_UC1.33_01/02 cho 8a) đều đã được cài thành test.

**c) Lỗi phát hiện**

| Mã lỗi (ca phát hiện) | Mô tả và nguyên nhân | Đề xuất sửa |
| :--- | :--- | :--- |
| BUG_UC1.29_01<br>(UT_UC1.29_06) | Tìm `"nguyễn"` (chữ thường) **không ra** hồ sơ "Nguyễn Thị Hoa". Đặc tả BR1 yêu cầu so khớp không phân biệt hoa thường. *Nguyên nhân:* Câu 6 dùng `includes` phân biệt hoa thường. | Câu 6 chuyển cả họ tên và từ khóa về chữ thường (`toLowerCase()`) trước khi so khớp |
| BUG_UC1.31_01<br>(UT_UC1.31_07) | Tạo được hồ sơ với CCCD **có chữ cái** (`00108501239A`). Đặc tả BR2 yêu cầu CCCD chỉ gồm đúng 12 chữ số. *Nguyên nhân:* Câu 1 chỉ kiểm tra độ dài `nationalId.length !== 12`. | Câu 1 kiểm tra bằng biểu thức `/^\d{12}$/` thay cho kiểm tra độ dài |

Đã chạy lại bộ test trên bản mã có 2 chỗ sửa trên: **26/26 test đạt**.

**Tổng hợp kiểm thử đơn vị – Ngô Quang Tùng (2351170631)**

| Use Case | Đơn vị (hàm) | Số test | Đạt | Không đạt | Bao phủ câu lệnh / nhánh |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1.29 Tìm kiếm hồ sơ nhân sự | `searchEmployees()` | 6 + 7 vòng lặp = 13 | 12 | 1 | 100% / 100% |
| 1.31 Thêm mới hồ sơ nhân sự | `createEmployee()` | 7 | 6 | 1 | 100% / 100% |
| 1.33 Đánh dấu thôi việc nhân sự | `terminateEmployee()` | 6 | 6 | 0 | 100% / 100% |
| **Tổng** | | **26** | **24** | **2** | |
