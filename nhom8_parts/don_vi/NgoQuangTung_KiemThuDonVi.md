**Ngô Quang Tùng – 2351170631**

**Phân hệ: Hồ sơ Nhân sự & Thôi việc**

**Kiểm thử đơn vị (Unit testing)**

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* `searchEmployees()` (UC 1.29), `createEmployee()` (UC 1.31), `terminateEmployee()` (UC 1.33) trong `src/employees/employees.service.ts`. Lớp truy cập CSDL `src/employees/db.ts` được thay bằng stub. Tệp kiểm thử: `tests/employees.test.ts`.

*Phần dùng chung của tệp kiểm thử:*

```ts
import { beforeEach, describe, expect, test, vi } from "vitest";
import { db } from "../src/employees/db";
import { createEmployee, searchEmployees, terminateEmployee } from "../src/employees/employees.service";

// Stub cho lớp DataAccess: mọi hàm db.xxx() thành vi.fn(), mỗi ca tự quy định giá trị trả về.
vi.mock("../src/employees/db");

// Hồ sơ mẫu lấy từ "CSDL mẫu" của bảng ca kiểm thử hộp đen UC 1.29 / UC 1.33.
// contractStatus: valid = Còn hiệu lực, renewal = Chờ gia hạn, expired = Hết hiệu lực, none = Chưa hợp đồng.
const AN = { id: "e-101", fullName: "Nguyễn Văn An", staffCode: "CB2025101", orgUnitId: "u-cntt", workStatus: "working", contractStatus: "valid", isManager: true };
const DUC = { id: "e-102", fullName: "Trần Minh Đức", staffCode: "CB2025102", orgUnitId: "u-cntt", workStatus: "working", contractStatus: "renewal", isManager: false };
const CUONG = { id: "e-103", fullName: "Lê Văn Cường", staffCode: "CB2025103", orgUnitId: "u-kt", workStatus: "working", contractStatus: "valid", isManager: false };
const DUNG = { id: "e-104", fullName: "Phạm Thị Dung", staffCode: "CB2025104", orgUnitId: "u-kt", workStatus: "pending", contractStatus: "none", isManager: false };
const HOA = { id: "e-105", fullName: "Nguyễn Thị Hoa", staffCode: "CB2025105", orgUnitId: "u-kt", workStatus: "terminated", contractStatus: "expired", isManager: false };
const LONG = { id: "e-107", fullName: "Lê Hoàng Long", staffCode: "CB2025107", orgUnitId: "u-bmth", workStatus: "working", contractStatus: "valid", isManager: false };
const MAI = { id: "e-108", fullName: "Vũ Thị Mai", staffCode: "CB2025108", orgUnitId: "u-bmth", workStatus: "working", contractStatus: "expired", isManager: false };
const TAT_CA = [AN, DUC, CUONG, DUNG, HOA, LONG, MAI];

// Dữ liệu chuẩn của bảng ca kiểm thử hộp đen UC 1.31.
const HS_GOC = { fullName: "Lê Hoàng Long", dob: "1985-05-15", gender: "NAM", email: "long.lh@tlu.edu.vn", phone: "0987650001" };
const CCCD_CHUAN = "001085012399";
const CCCD_DA_CO = "034088034567"; // CCCD của CB2025103 Lê Văn Cường

// Bộ lọc đơn vị: không truyền orgUnitId = "Tất cả đơn vị"; u-mt (Khoa Môi trường) chưa có hồ sơ.
function givenUnitEmployees() {
  vi.mocked(db.findEmployees).mockImplementation(async (unitId) => (unitId ? TAT_CA.filter((e) => e.orgUnitId === unitId) : TAT_CA));
}

// n hồ sơ, tất cả mang họ Nguyễn (dùng cho kiểm thử vòng lặp).
function nguyenEmployees(n) {
  return Array.from({ length: n }, (_, i) => ({ id: `e-${i}`, fullName: `Nguyễn Văn ${i + 1}`, staffCode: `CB20260${10 + i}` }));
}

function givenEmployeeData({ cccdDaCo = [], maTiepTheo = "CB2026015" } = {}) {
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

- `AN`, `DUC`, `CUONG`, `DUNG`, `HOA`, `LONG`, `MAI` là 7 hồ sơ của **CSDL mẫu trong bảng ca kiểm thử hộp đen** UC 1.29 / UC 1.33 (mã cán bộ, họ tên, đơn vị, trạng thái làm việc, trạng thái hợp đồng, chức vụ giữ đúng như bảng). `TAT_CA` là danh sách cả 7 hồ sơ.
- `givenUnitEmployees()` dựng stub `db.findEmployees` theo bộ lọc đơn vị X2 của UC 1.29: không truyền `orgUnitId` ("Tất cả đơn vị") thì trả về cả 7 hồ sơ, truyền mã đơn vị thì chỉ trả về hồ sơ của đơn vị đó (`u-mt` – Khoa Môi trường – không có ai).
- `nguyenEmployees(n)` tạo `n` hồ sơ đều mang họ Nguyễn, dùng cho kiểm thử vòng lặp (bổ sung từ hộp trắng).
- `HS_GOC`, `CCCD_CHUAN` là "dữ liệu chuẩn" của bảng ca kiểm thử hộp đen UC 1.31; `CCCD_DA_CO` là CCCD của CB2025103 đã có trong CSDL. `givenEmployeeData(...)` dựng stub cho UC 1.31: danh sách CCCD đã có, đơn vị tồn tại (chỉ Khoa CNTT), mã cán bộ sinh tiếp theo (mặc định `CB2026015` như bảng ca hộp đen).
- `givenEmployees(...)` dựng stub `db.findEmployee` cho UC 1.33: chỉ tìm thấy các nhân sự được truyền vào.

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.29: TÌM KIẾM HỒ SƠ NHÂN SỰ

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `searchEmployees(keyword, orgUnitId)`; mã kiểm thử nằm trong khối `describe("searchEmployees …")`.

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

*Đầu vào của đơn vị* gồm hai phần: tham số `keyword`, `orgUnitId` và **giá trị do CSDL trả về** ở câu 3 (`db.findEmployees(orgUnitId)` – danh sách hồ sơ của đơn vị). Danh sách này quyết định cả **số lần lặp** của câu 5 lẫn dữ liệu được so khớp ở câu 6, nên được thay bằng **stub** `givenUnitEmployees()`. *Đầu ra của đơn vị* là giá trị `return` ở câu 8 (`{ total, items }`) hoặc lỗi `throw` ở câu 2. Hàm chỉ đọc CSDL, nên **tác dụng phụ** duy nhất cần kiểm tra là: khi từ khóa rỗng thì câu 3 `db.findEmployees` **không** được gọi.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 1 `if (!keyword)` | Đ | `keyword = ""` | Câu 2: lỗi "Vui lòng nhập từ khóa tìm kiếm"; `findEmployees` không được gọi | UT_02 |
| | S | `keyword` khác rỗng | (đi tiếp câu 3) | UT_01, 03, 04, 05, 06 |
| Câu 5 `for` | S ngay lần đầu (0 lần lặp) | Stub `findEmployees("u-mt")` → `[]` | Câu 8: `{ total: 0, items: [] }` | UT_03 |
| | Đ (vào thân vòng lặp) | Stub → hồ sơ Khoa CNTT `[AN, DUC]` hoặc cả 7 hồ sơ | (đi tiếp câu 6) | UT_01, 04, 05, 06 |
| Câu 6 `emp.fullName.includes(keyword)` (6a) | Đ | `keyword = "Nguyễn"`, họ tên AN chứa "Nguyễn" | Câu 7, 8: `{ total: 1, items: [AN] }` | UT_01 |
| | S | Từ khóa không nằm trong họ tên (DUC ở UT_01; mọi hồ sơ ở UT_04, 05) | (xét tiếp 6b) | UT_01, 04, 05 |
| Câu 6 `emp.staffCode === keyword` (6b) | Đ | `keyword = "CB2025103"` (mã của CUONG) | Câu 7, 8: `{ total: 1, items: [CUONG] }` | UT_05 |
| | S | `keyword = "Trịnh Xuân Quang"` | Câu 7 không chạy; câu 8: `{ total: 0, items: [] }` | UT_04 |
| Vòng lặp câu 5 – số lần lặp | 0, 1, 2, 3, 4, 5, 6 lần | Stub `findEmployees` → `nguyenEmployees(n)` (n hồ sơ họ Nguyễn), `keyword = "Nguyễn"` | `total = n` | UT_tcl0 … tcl(n+1) |

Năm ca UT_01–05 cho các điểm quyết định 1, 5, 6a, 6b nhận đúng các giá trị Đ/S như 5 ca hộp trắng WB_UC1.29_01–05 nên bộ test đạt C1, C2, C3 = 100% như đã tính (cả hộp trắng và kiểm thử đơn vị đều dùng CSDL mẫu của hộp đen; UT_04, UT_05 lấy bộ lọc "Tất cả đơn vị" theo ca hộp đen nên vòng lặp chạy nhiều lần hơn WB_UC1.29_04, 05, nhưng các điểm quyết định nhận đúng giá trị Đ/S như WB); 7 ca `tcl` ứng với 7 trường hợp kiểm thử vòng lặp ở mục g phần hộp trắng. Ngoài ra thêm các ca **UT_06, UT_07** thiết kế theo đặc tả UC 1.29 (X1 – so khớp Họ tên không phân biệt hoa thường và từ khóa chỉ gồm khoảng trắng coi như để trống), không xuất phát từ mã nguồn.

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.29 (cột *Dữ liệu kiểm thử*); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.29_01–05 và 7 ca vòng lặp). Mỗi ca hộp đen được chuyển thành tham số và giá trị stub: Từ khóa (X1) → `keyword`; bộ lọc Đơn vị (X2) → `orgUnitId` ("Tất cả đơn vị" → không truyền); CSDL mẫu 7 hồ sơ → giá trị `findEmployees` trả về. Người thực hiện (X3) không phải tham số của hàm (được kiểm soát ở tầng phân quyền) nên TC_UC1.29_07 chỉ lấy từ khóa `CB2025103`. TC_UC1.29_04 (họ tên đầy đủ) đi cùng nhánh 6a Đ với TC_UC1.29_05 nên không cài thêm test. Các ca vòng lặp cần đơn vị có đúng 0…6 hồ sơ họ Nguyễn – CSDL mẫu không có – nên dữ liệu **bổ sung từ hộp trắng**.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng / nguồn | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.29_01 | WB_UC1.29_01 (6a Đ) | TC_UC1.29_05 | `keyword = "Nguyễn"`, `orgUnitId = "u-cntt"` (Khoa CNTT) | `findEmployees("u-cntt")` → `[AN, DUC]` | `{ total: 1, items: [AN] }` | Đạt |
| UT_UC1.29_02 | WB_UC1.29_02 (1 Đ) | TC_UC1.29_01 | `keyword = ""`, không truyền `orgUnitId` | `findEmployees` → 7 hồ sơ (không được dùng tới) | Lỗi "Vui lòng nhập từ khóa tìm kiếm"; `findEmployees` không được gọi | Đạt |
| UT_UC1.29_03 | WB_UC1.29_03 (5 S ngay lần đầu) | TC_UC1.29_03 | `keyword = "Nguyễn"`, `orgUnitId = "u-mt"` (Khoa Môi trường) | `findEmployees("u-mt")` → `[]` | `{ total: 0, items: [] }` | Đạt |
| UT_UC1.29_04 | WB_UC1.29_04 (6a S, 6b S) | TC_UC1.29_02 | `keyword = "Trịnh Xuân Quang"`, không truyền `orgUnitId` | `findEmployees()` → 7 hồ sơ | `{ total: 0, items: [] }` | Đạt |
| UT_UC1.29_05 | WB_UC1.29_05 (6b Đ) | TC_UC1.29_07 | `keyword = "CB2025103"`, không truyền `orgUnitId` | `findEmployees()` → 7 hồ sơ | `{ total: 1, items: [CUONG] }` (khớp mã cán bộ) | Đạt |
| UT_UC1.29_06 | Đặc tả UC 1.29, X1 | TC_UC1.29_06 | `keyword = "nguyễn"` (chữ thường), không truyền `orgUnitId` | `findEmployees()` → 7 hồ sơ | `{ total: 2, items: [AN, HOA] }` (không phân biệt hoa thường) | **Không đạt** – `expected { total: +0, items: [] } to deeply equal { total: 2, items: [ { …(7) }, …(1) ] }` |
| UT_UC1.29_07 | Đặc tả UC 1.29, X1/RB1 | TC_UC1.29_10 | `keyword = "   "` (chỉ gồm khoảng trắng), không truyền `orgUnitId` | `findEmployees` → 7 hồ sơ (không được gọi tới) | Lỗi "Vui lòng nhập từ khóa tìm kiếm"; `findEmployees` không được gọi | **Không đạt** – `promise resolved "{ total: +0, items: [] }" instead of rejecting` |
| UT_UC1.29_tcl0 | tcl0 | – (bổ sung từ hộp trắng) | `keyword = "Nguyễn"`, `orgUnitId = "u-bm"` | `findEmployees` → `nguyenEmployees(0)` | `total = 0` | Đạt |
| UT_UC1.29_tcl1 | tcl1 | – (bổ sung từ hộp trắng) | như trên | `findEmployees` → `nguyenEmployees(1)` | `total = 1` | Đạt |
| UT_UC1.29_tcl2 | tcl2 | – (bổ sung từ hộp trắng) | như trên | `findEmployees` → `nguyenEmployees(2)` | `total = 2` | Đạt |
| UT_UC1.29_tclk | tclk (k = 3) | – (bổ sung từ hộp trắng) | như trên | `findEmployees` → `nguyenEmployees(3)` | `total = 3` | Đạt |
| UT_UC1.29_tcl(n-1) | tcl(n−1) | – (bổ sung từ hộp trắng) | như trên | `findEmployees` → `nguyenEmployees(4)` | `total = 4` | Đạt |
| UT_UC1.29_tcln | tcln (n = 5) | – (bổ sung từ hộp trắng) | như trên | `findEmployees` → `nguyenEmployees(5)` | `total = 5` | Đạt |
| UT_UC1.29_tcl(n+1) | tcl(n+1) | – (bổ sung từ hộp trắng) | như trên | `findEmployees` → `nguyenEmployees(6)` | `total = 6` | Đạt |

**d) Mã kiểm thử**

```ts
describe("searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự", () => {
  test("UT_UC1.29_01 Test_SearchEmployees_KhopHoTen_TraVe1HoSo", async () => {
    // Dữ liệu: TC_UC1.29_05
    givenUnitEmployees();

    expect(await searchEmployees("Nguyễn", "u-cntt")).toEqual({ total: 1, items: [AN] });
  });

  test("UT_UC1.29_02 Test_SearchEmployees_TuKhoaRong_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.29_01
    givenUnitEmployees();

    await expect(searchEmployees("", undefined)).rejects.toThrow("Vui lòng nhập từ khóa tìm kiếm");
    expect(db.findEmployees).not.toHaveBeenCalled();
  });

  test("UT_UC1.29_03 Test_SearchEmployees_DonViKhongCoHoSo_TraVeRong", async () => {
    // Dữ liệu: TC_UC1.29_03
    givenUnitEmployees();

    expect(await searchEmployees("Nguyễn", "u-mt")).toEqual({ total: 0, items: [] });
  });

  test("UT_UC1.29_04 Test_SearchEmployees_KhongKhopTenVaMa_TraVeRong", async () => {
    // Dữ liệu: TC_UC1.29_02
    givenUnitEmployees();

    expect(await searchEmployees("Trịnh Xuân Quang", undefined)).toEqual({ total: 0, items: [] });
  });

  test("UT_UC1.29_05 Test_SearchEmployees_KhopMaCanBo_TraVe1HoSo", async () => {
    // Dữ liệu: TC_UC1.29_07
    givenUnitEmployees();

    expect(await searchEmployees("CB2025103", undefined)).toEqual({ total: 1, items: [CUONG] });
  });

  // Các ca dưới thiết kế theo đặc tả UC 1.29 (không có trong bộ ca hộp trắng).
  test("UT_UC1.29_06 Test_SearchEmployees_TuKhoaChuThuong_VanTimThay", async () => {
    // Dữ liệu: TC_UC1.29_06
    givenUnitEmployees();

    expect(await searchEmployees("nguyễn", undefined), "đặc tả X1: không phân biệt hoa thường")
      .toEqual({ total: 2, items: [AN, HOA] });
  });

  test("UT_UC1.29_07 Test_SearchEmployees_TuKhoaChiKhoangTrang_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.29_10
    givenUnitEmployees();

    await expect(searchEmployees("   ", undefined), "đặc tả X1: chỉ khoảng trắng coi như để trống")
      .rejects.toThrow("Vui lòng nhập từ khóa tìm kiếm");
    expect(db.findEmployees).not.toHaveBeenCalled();
  });

  // Kiểm thử vòng lặp for ở câu 5: số lần lặp = số hồ sơ của đơn vị, n = 5 (dữ liệu bổ sung từ hộp trắng).
  test.each([
    ["tcl0", 0], ["tcl1", 1], ["tcl2", 2], ["tclk", 3], ["tcl(n-1)", 4], ["tcln", 5], ["tcl(n+1)", 6],
  ])("UT_UC1.29_%s Test_SearchEmployees_VongLap_%i_HoSo", async (_, n) => {
    vi.mocked(db.findEmployees).mockResolvedValue(nguyenEmployees(n));

    const res = await searchEmployees("Nguyễn", "u-bm");

    expect(res.total).toBe(n);
  });
});
```

Các ca UT_UC1.29_06, UT_UC1.29_07 được thiết kế theo đặc tả UC 1.29 (X1, RB1), không có trong bộ ca hộp trắng. Ca kiểm thử vòng lặp dùng `test.each`: một khai báo sinh ra **7 test riêng biệt**, mỗi số lần lặp là một test có tên riêng, chạy và báo kết quả độc lập.

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenUnitEmployees()` quy định `db.findEmployees` trả về danh sách hồ sơ theo bộ lọc đơn vị (`u-cntt` → `[AN, DUC]`, `u-mt` → `[]`, không truyền → cả 7 hồ sơ); với ca vòng lặp, `vi.mocked(db.findEmployees).mockResolvedValue(nguyenEmployees(n))` tạo đúng `n` hồ sơ để vòng lặp câu 5 chạy `n` lần.
- **Act** (thực hiện) ← cột *Đầu vào (tham số)*: gọi `await searchEmployees(keyword, orgUnitId)` với đúng từ khóa và đơn vị của ca hộp đen (chú thích `// Dữ liệu: TC_UC1.29_xx`).
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: kết quả trả về ở câu 8 kiểm tra bằng `toEqual({ total, items })` (hoặc `res.total` bằng `toBe(n)` ở ca vòng lặp); lỗi ở câu 2 kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc câu 3 không chạy kiểm tra bằng `expect(db.findEmployees).not.toHaveBeenCalled()`.

| Test | Arrange (lấy từ giá trị stub) | Act (lấy từ đầu vào) | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.29_01 | `givenUnitEmployees()` → `u-cntt` có `[AN, DUC]` → câu 5 Đ; tên AN chứa "Nguyễn" → 6a Đ; tên DUC không chứa, mã không trùng → 6a S, 6b S | `searchEmployees("Nguyễn", "u-cntt")` | `toEqual({ total: 1, items: [AN] })` (bộ lọc loại HOA ở Khoa Kinh tế) |
| UT_UC1.29_02 | `givenUnitEmployees()` (không cần tới vì dừng ở câu 2) | `searchEmployees("", undefined)` → câu 1 Đ | `rejects.toThrow` đúng thông báo câu 2; `findEmployees` không được gọi (chứng minh đã dừng trước câu 3) |
| UT_UC1.29_03 | `givenUnitEmployees()` → `u-mt` rỗng → câu 5 S ngay lần đầu | `searchEmployees("Nguyễn", "u-mt")` | `toEqual({ total: 0, items: [] })` |
| UT_UC1.29_04 | `givenUnitEmployees()` → 7 hồ sơ; "Trịnh Xuân Quang" không khớp tên, không khớp mã → 6a S, 6b S ở mọi vòng | `searchEmployees("Trịnh Xuân Quang", undefined)` | `toEqual({ total: 0, items: [] })` (câu 7 không chạy) |
| UT_UC1.29_05 | `givenUnitEmployees()` → 7 hồ sơ; "CB2025103" không nằm trong tên nào → 6a S, bằng mã CUONG → 6b Đ | `searchEmployees("CB2025103", undefined)` | `toEqual({ total: 1, items: [CUONG] })` |
| UT_UC1.29_06 | `givenUnitEmployees()` → 7 hồ sơ | `searchEmployees("nguyễn", undefined)` | `toEqual({ total: 2, items: [AN, HOA] })` theo đặc tả X1; thông điệp `"đặc tả X1: …"` giải thích khi test không đạt |
| UT_UC1.29_07 | `givenUnitEmployees()` | `searchEmployees("   ", undefined)` | `rejects.toThrow("Vui lòng nhập từ khóa tìm kiếm")` theo đặc tả X1/RB1; `findEmployees` không được gọi |
| UT_UC1.29_tcl… | `findEmployees` → `nguyenEmployees(n)` với n = 0…6 (lấy từ cột thứ hai của mảng `test.each`) | `searchEmployees("Nguyễn", "u-bm")` | `res.total` bằng `n` |

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.31: THÊM MỚI HỒ SƠ NHÂN SỰ

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `createEmployee(data)`; mã kiểm thử nằm trong khối `describe("createEmployee …")`.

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

*Đầu vào của đơn vị* gồm hai phần: tham số `data` (dữ liệu biểu mẫu: `HS_GOC` cộng với `nationalId`, `orgUnitId`) và **giá trị do CSDL trả về** ở bốn lời gọi: câu 3 `db.findByNationalId` (CCCD đã có chưa), câu 7 `db.findOrgUnit` (đơn vị có tồn tại không), câu 10 `db.nextStaffCode` (mã cán bộ tiếp theo) và câu 11 `db.insertEmployee` (bản ghi vừa lưu). Cả bốn được thay bằng **stub** qua hàm `givenEmployeeData({ cccdDaCo, maTiepTheo })`: `cccdDaCo` là danh sách CCCD đã có, chỉ `u-cntt` là đơn vị tồn tại, `maTiepTheo` là mã cán bộ sẽ sinh. *Đầu ra của đơn vị* là hồ sơ `return` ở câu 12 hoặc lỗi `throw` ở câu 2, 5, 9; ngoài ra còn kiểm tra **tác dụng phụ** – câu 11 `db.insertEmployee` có được gọi hay không (có gọi nghĩa là đã ghi CSDL) và câu 7 `db.findOrgUnit` có bị bỏ qua khi không chọn đơn vị.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 1 `!data.nationalId` (1a) | Đ | `nationalId = ""` (để trống) | Câu 2: lỗi "Số CCCD/CMND không hợp lệ"; `insertEmployee` không được gọi | UT_02 |
| | S | Có `nationalId` | (xét tiếp 1b) | UT_01, 03, 04, 05, 06, 07 |
| Câu 1 `data.nationalId.length !== 12` (1b) | Đ | `nationalId` 11 chữ số | Như câu 2 ở trên | UT_03 |
| | S | `nationalId` đủ 12 ký tự | (đi tiếp câu 3) | UT_01, 04, 05, 06, 07 |
| Câu 4 `if (dup)` | Đ | Stub `findByNationalId` → hồ sơ đã có (`cccdDaCo` chứa CCCD) | Câu 5: lỗi "Số CCCD/CMND đã tồn tại"; `insertEmployee` không được gọi | UT_04 |
| | S | Stub `findByNationalId` → `undefined` | (đi tiếp câu 6) | UT_01, 05, 06 |
| Câu 6 `if (data.orgUnitId)` | Đ | Có `orgUnitId` | (đi tiếp câu 7) | UT_01, 06 |
| | S | Không có `orgUnitId` | `findOrgUnit` **không** được gọi; câu 10–12 tạo hồ sơ chưa có đơn vị | UT_05 |
| Câu 8 `if (!unit)` | Đ | Stub `findOrgUnit` → `undefined` (đơn vị không tồn tại) | Câu 9: lỗi "Đơn vị không tồn tại"; `insertEmployee` không được gọi | UT_06 |
| | S | Stub `findOrgUnit("u-cntt")` → Khoa CNTT | Câu 10–12: hồ sơ có `staffCode` = giá trị stub `nextStaffCode`, `workStatus = "pending"` | UT_01 |

Sáu ca UT_01–06 trùng đường đi với 6 ca hộp trắng WB_UC1.31_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Ngoài ra thêm các ca **UT_07, UT_08, UT_09** thiết kế theo đặc tả UC 1.31 (X4 – CCCD chỉ gồm chữ số, X1 – Họ tên chỉ gồm chữ cái và khoảng trắng, X5 – Email đúng dạng `tên@tên-miền`), không xuất phát từ mã nguồn.

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.31 (cột *Dữ liệu kiểm thử* và "dữ liệu chuẩn"); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.31_01–06). Mỗi ca hộp đen được chuyển thành tham số `data` (ngày `dd/mm/yyyy` đổi sang `yyyy-mm-dd`, giới tính `Nam` / `Nữ` thành `NAM` / `NU`) và giá trị stub: "CCCD đã có trong CSDL" → `cccdDaCo`; "mã sinh `CB2026015`" → `maTiepTheo`. Điểm cuối `POST /api/employees` có thể được gọi trực tiếp bỏ qua biểu mẫu nên hàm `createEmployee` phải kiểm tra cả định dạng Họ tên (X1), CCCD (X4), Email (X5) và đơn vị (X11); các ca hộp đen TC_UC1.31_01, 02, 04–06, 13–26, 29–32, 34–37 không có ca đơn vị tương ứng ở đây. TC_UC1.31_10 (CCCD 13 chữ số) đi cùng nhánh 1b Đ với TC_UC1.31_09 nên không cài thêm. Nhánh "đơn vị không tồn tại" không xảy ra được từ giao diện (danh sách chỉ chứa đơn vị có thật) nên không có ca hộp đen; dữ liệu của UT_06 **bổ sung từ hộp trắng**.

**c) Bảng ca kiểm thử**

Dữ liệu gốc `HS_GOC` (dữ liệu chuẩn của hộp đen): Lê Hoàng Long, sinh 1985-05-15, nam, `long.lh@tlu.edu.vn`, `0987650001`.

| Mã ca | Ca hộp trắng / nguồn | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số `data`) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.31_01 | WB_UC1.31_01 (P1) | TC_UC1.31_28 | `HS_GOC`, `nationalId = "001085012399"`, `orgUnitId = "u-cntt"` | `findByNationalId` → `undefined`; `findOrgUnit` → Khoa CNTT; `nextStaffCode` → `CB2026015`; `insertEmployee` → `{ id: "e-new", ...data }` | Hồ sơ có `staffCode = "CB2026015"`, `workStatus = "pending"`, `orgUnitId = "u-cntt"` | Đạt |
| UT_UC1.31_02 | WB_UC1.31_02 (P2, 1a Đ) | TC_UC1.31_07 | `HS_GOC`, `nationalId = ""`, `orgUnitId = "u-cntt"` | (không được dùng tới) | Lỗi "Số CCCD/CMND không hợp lệ"; `insertEmployee` không được gọi | Đạt |
| UT_UC1.31_03 | WB_UC1.31_03 (P2, 1b Đ) | TC_UC1.31_09 | `HS_GOC`, `nationalId = "00108501239"` (11 chữ số), `orgUnitId = "u-cntt"` | (không được dùng tới) | Lỗi "Số CCCD/CMND không hợp lệ"; `insertEmployee` không được gọi | Đạt |
| UT_UC1.31_04 | WB_UC1.31_04 (P3) | TC_UC1.31_27 | `HS_GOC`, `nationalId = "034088034567"`, `orgUnitId = "u-cntt"` | `findByNationalId` → hồ sơ đã có (`cccdDaCo = ["034088034567"]`) | Lỗi "Số CCCD/CMND đã tồn tại"; `insertEmployee` không được gọi | Đạt |
| UT_UC1.31_05 | WB_UC1.31_05 (P4) | TC_UC1.31_33 | `Anna Müller`, `1990-08-20`, `NU`, `nationalId = "276090012301"`, `anna.m@tlu.edu.vn`, `+84 912 345 678`, `isForeigner = true`, Visa `VN2026777`, Hộ chiếu `C7654321`, GPLĐ `LD-2026-101`; không có `orgUnitId` | `findByNationalId` → `undefined`; `nextStaffCode` → `CB2026015`; `insertEmployee` → `{ id: "e-new", ...data }` | Hồ sơ có `staffCode = "CB2026015"`, `workStatus = "pending"`, lưu `visaNo`; `orgUnitId` không có; `findOrgUnit` không được gọi | Đạt |
| UT_UC1.31_06 | WB_UC1.31_06 (P5) | – (bổ sung từ hộp trắng) | `HS_GOC`, `nationalId = "001085012401"`, `orgUnitId = "00000000-0000-4000-8000-000000000000"` | `findByNationalId` → `undefined`; `findOrgUnit` → `undefined` | Lỗi "Đơn vị không tồn tại"; `insertEmployee` không được gọi | Đạt |
| UT_UC1.31_07 | Đặc tả UC 1.31, X4 | TC_UC1.31_08 | `HS_GOC`, `nationalId = "00108501239A"` (đủ 12 ký tự nhưng có chữ cái), `orgUnitId = "u-cntt"` | `findByNationalId` → `undefined`; `nextStaffCode` → `CB2026015` | Lỗi "Số CCCD/CMND không hợp lệ" | **Không đạt** – `promise resolved "{ id: 'e-new', …(9) }" instead of rejecting` |
| UT_UC1.31_08 | Đặc tả UC 1.31, X1 | TC_UC1.31_03 | `HS_GOC`, `fullName = "Lê Hoàng Long 2"`, `nationalId = "001085012399"`, `orgUnitId = "u-cntt"` | Như trên | Lỗi "Họ tên chỉ được chứa chữ cái và khoảng trắng"; `insertEmployee` không được gọi | **Không đạt** – `promise resolved "{ id: 'e-new', …(9) }" instead of rejecting` |
| UT_UC1.31_09 | Đặc tả UC 1.31, X5 | TC_UC1.31_12 | `HS_GOC`, `email = "long.lh@"`, `nationalId = "001085012399"`, `orgUnitId = "u-cntt"` | Như trên | Lỗi "Email không hợp lệ"; `insertEmployee` không được gọi | **Không đạt** – `promise resolved "{ id: 'e-new', …(9) }" instead of rejecting` |

**d) Mã kiểm thử**

```ts
describe("createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự", () => {
  test("UT_UC1.31_01 Test_CreateEmployee_DuLieuHopLeCoDonVi_TaoThanhCong", async () => {
    // Dữ liệu: TC_UC1.31_28
    givenEmployeeData({ cccdDaCo: [CCCD_DA_CO] });

    const emp = await createEmployee({ ...HS_GOC, nationalId: CCCD_CHUAN, orgUnitId: "u-cntt" });

    expect(emp).toMatchObject({ staffCode: "CB2026015", workStatus: "pending", orgUnitId: "u-cntt" });
  });

  test("UT_UC1.31_02 Test_CreateEmployee_ThieuCCCD_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.31_07
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, nationalId: "", orgUnitId: "u-cntt" })).rejects.toThrow("Số CCCD/CMND không hợp lệ");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_03 Test_CreateEmployee_CCCD11ChuSo_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.31_09
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, nationalId: "00108501239", orgUnitId: "u-cntt" })).rejects.toThrow("Số CCCD/CMND không hợp lệ");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_04 Test_CreateEmployee_CCCDDaTonTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.31_27
    givenEmployeeData({ cccdDaCo: [CCCD_DA_CO] });

    await expect(createEmployee({ ...HS_GOC, nationalId: CCCD_DA_CO, orgUnitId: "u-cntt" }))
      .rejects.toThrow("Số CCCD/CMND đã tồn tại");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_05 Test_CreateEmployee_KhongChonDonVi_TaoThanhCong", async () => {
    // Dữ liệu: TC_UC1.31_33 (người nước ngoài, để trống Đơn vị công tác)
    givenEmployeeData({ cccdDaCo: [CCCD_DA_CO] });

    const emp = await createEmployee({ fullName: "Anna Müller", dob: "1990-08-20", gender: "NU", nationalId: "276090012301",
      email: "anna.m@tlu.edu.vn", phone: "+84 912 345 678", isForeigner: true,
      visaNo: "VN2026777", passportNo: "C7654321", workPermitNo: "LD-2026-101" });

    expect(emp).toMatchObject({ staffCode: "CB2026015", workStatus: "pending", visaNo: "VN2026777" });
    expect(emp.orgUnitId).toBeUndefined();
    expect(db.findOrgUnit).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_06 Test_CreateEmployee_DonViKhongTonTai_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.31_06): giao diện chỉ cho chọn đơn vị có thật
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, nationalId: "001085012401",
      orgUnitId: "00000000-0000-4000-8000-000000000000" })).rejects.toThrow("Đơn vị không tồn tại");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  // Các ca dưới thiết kế theo đặc tả UC 1.31 (không có trong bộ ca hộp trắng).
  test("UT_UC1.31_07 Test_CreateEmployee_CCCDCoChuCai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.31_08
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, nationalId: "00108501239A", orgUnitId: "u-cntt" }),
      "đặc tả X4: CCCD chỉ gồm chữ số").rejects.toThrow("Số CCCD/CMND không hợp lệ");
  });

  test("UT_UC1.31_08 Test_CreateEmployee_HoTenCoChuSo_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.31_03
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, fullName: "Lê Hoàng Long 2", nationalId: CCCD_CHUAN, orgUnitId: "u-cntt" }),
      "đặc tả X1: họ tên chỉ được chứa chữ cái và khoảng trắng")
      .rejects.toThrow("Họ tên chỉ được chứa chữ cái và khoảng trắng");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_09 Test_CreateEmployee_EmailSaiDinhDang_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.31_12
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, email: "long.lh@", nationalId: CCCD_CHUAN, orgUnitId: "u-cntt" }),
      "đặc tả X5: email phải đúng dạng tên@tên-miền")
      .rejects.toThrow("Email không hợp lệ");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });
});
```

Các ca UT_UC1.31_07, UT_UC1.31_08, UT_UC1.31_09 được thiết kế theo đặc tả UC 1.31 (X4, X1, X5), không có trong bộ ca hộp trắng.

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenEmployeeData()` dựng stub cho cả bốn lời gọi CSDL; tham số `cccdDaCo` quy định `findByNationalId` có tìm thấy CCCD hay không (câu 4), `maTiepTheo` quy định `nextStaffCode` trả về mã nào (câu 10, mặc định `CB2026015`); `findOrgUnit` chỉ tìm thấy `u-cntt` (câu 8); `insertEmployee` trả lại đúng dữ liệu được ghi kèm `id: "e-new"` (câu 11).
- **Act** (thực hiện) ← cột *Đầu vào (tham số `data`)*: gọi `await createEmployee({ ...HS_GOC, ... })` với đúng CCCD, đơn vị của ca hộp đen (chú thích `// Dữ liệu: TC_UC1.31_xx`).
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: hồ sơ trả về ở câu 12 kiểm tra bằng `toMatchObject({ staffCode, workStatus, ... })`; lỗi ở câu 2, 5, 9 kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc có / không ghi CSDL kiểm tra bằng `expect(db.insertEmployee).not.toHaveBeenCalled()`, việc bỏ qua câu 7 bằng `expect(db.findOrgUnit).not.toHaveBeenCalled()`.

| Test | Arrange (lấy từ giá trị stub) | Act (lấy từ đầu vào) | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.31_01 | `givenEmployeeData({ cccdDaCo: [CCCD_DA_CO] })`: CCCD chuẩn chưa có → câu 4 S; `u-cntt` tồn tại → câu 8 S; mã tiếp theo `CB2026015` | `createEmployee({ ...HS_GOC, nationalId: CCCD_CHUAN, orgUnitId: "u-cntt" })` | `toMatchObject({ staffCode: "CB2026015", workStatus: "pending", orgUnitId: "u-cntt" })` (câu 10–12 đã chạy) |
| UT_UC1.31_02 | `givenEmployeeData()` | `nationalId: ""` → 1a Đ | `rejects.toThrow` đúng thông báo câu 2; `insertEmployee` không được gọi |
| UT_UC1.31_03 | `givenEmployeeData()` | `nationalId: "00108501239"` → 1a S, 1b Đ | Như UT_UC1.31_02 |
| UT_UC1.31_04 | `givenEmployeeData({ cccdDaCo: [CCCD_DA_CO] })` → `findByNationalId` tìm thấy → câu 4 Đ | `nationalId: CCCD_DA_CO` | `rejects.toThrow` đúng thông báo câu 5; `insertEmployee` không được gọi |
| UT_UC1.31_05 | `givenEmployeeData({ cccdDaCo: [CCCD_DA_CO] })`; CCCD `276090012301` mới → câu 4 S | Dữ liệu Anna Müller, không có `orgUnitId` → câu 6 S | `staffCode = "CB2026015"`, `workStatus = "pending"`, `visaNo` được lưu; `emp.orgUnitId` là `undefined`; `findOrgUnit` không được gọi (chứng minh đã bỏ qua câu 7) |
| UT_UC1.31_06 | `givenEmployeeData()` → `findOrgUnit` không tìm thấy id lạ → câu 8 Đ | `orgUnitId: "00000000-0000-4000-8000-000000000000"` | `rejects.toThrow` đúng thông báo câu 9; `insertEmployee` không được gọi |
| UT_UC1.31_07 | `givenEmployeeData()` | `nationalId: "00108501239A"` | `rejects.toThrow("Số CCCD/CMND không hợp lệ")` theo đặc tả X4; thông điệp `"đặc tả X4: …"` giải thích khi test không đạt |
| UT_UC1.31_08 | `givenEmployeeData()` | `fullName: "Lê Hoàng Long 2"` | `rejects.toThrow("Họ tên chỉ được chứa chữ cái và khoảng trắng")` theo đặc tả X1; `insertEmployee` không được gọi |
| UT_UC1.31_09 | `givenEmployeeData()` | `email: "long.lh@"` | `rejects.toThrow("Email không hợp lệ")` theo đặc tả X5; `insertEmployee` không được gọi |

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.33: ĐÁNH DẤU THÔI VIỆC NHÂN SỰ

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `terminateEmployee(id, data)`; mã kiểm thử nằm trong khối `describe("terminateEmployee …")`.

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

*Đầu vào của đơn vị* gồm hai phần: tham số `id`, `data` (`terminatedOn`, `reason`, `contractLiquidationReason`) và **giá trị do CSDL trả về** ở câu 1 (`db.findEmployee(id)`). Ba điểm quyết định câu 4, 6, 8a đều đọc thuộc tính của hồ sơ này (`workStatus`, `isManager`, `contractStatus`), nên chỉ cần stub `findEmployee` trả về đúng nhân sự mẫu là điều khiển được nhánh: `givenEmployees(...)` nhận danh sách nhân sự của CSDL mẫu (LONG – HĐ còn hiệu lực; DUNG – chưa có HĐ; HOA – đã thôi việc; AN – Trưởng khoa). *Đầu ra của đơn vị* là thông báo `return` ở câu 12 hoặc lỗi `throw` ở câu 3, 5, 7, 9; ngoài ra còn kiểm tra **tác dụng phụ** – câu 10 `db.updateEmployee` được gọi với đúng tham số (`workStatus: "terminated"`, `terminatedOn`) và câu 11 `db.expireContracts` được gọi, hoặc `updateEmployee` **không** được gọi khi hàm báo lỗi.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 2 `if (!emp)` | Đ | `id` không có trong stub `findEmployee` | Câu 3: lỗi "Không tìm thấy hồ sơ nhân sự"; `updateEmployee` không được gọi | UT_03 |
| | S | Stub `findEmployee` → một nhân sự mẫu | (đi tiếp câu 4) | UT_01, 02, 04, 05, 06 |
| Câu 4 `emp.workStatus === "terminated"` | Đ | Stub → HOA (`workStatus = "terminated"`) | Câu 5: lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó."; `updateEmployee` không được gọi | UT_04 |
| | S | Stub → nhân sự `working` / `pending` | (đi tiếp câu 6) | UT_01, 02, 05, 06 |
| Câu 6 `if (emp.isManager)` | Đ | Stub → AN (`isManager = true`) | Câu 7: lỗi "Vui lòng bãi nhiệm chức vụ …"; `updateEmployee` không được gọi | UT_05 |
| | S | Stub → nhân sự `isManager = false` | (đi tiếp câu 8) | UT_01, 02, 06 |
| Câu 8 `emp.contractStatus === "valid"` (8a) | S (8b không được xét) | Stub → DUNG (`contractStatus = "none"`); `data` không có lý do thanh lý | Câu 10–12: thành công; `updateEmployee(DUNG.id, …)`; theo đặc tả (HĐ "Chưa hợp đồng" giữ nguyên) `expireContracts` **không** được gọi | UT_02 |
| | Đ | Stub → LONG (`contractStatus = "valid"`) | (xét tiếp 8b) | UT_01, 06 |
| Câu 8 `!data.contractLiquidationReason` (8b) | Đ | LONG; `contractLiquidationReason = ""` | Câu 9: lỗi "Nhân sự này vẫn còn hợp đồng …"; `updateEmployee` không được gọi | UT_06 |
| | S | LONG; `contractLiquidationReason` = chuỗi 500 ký tự | Câu 10–12: `{ message: "Đánh dấu thôi việc thành công" }`; `expireContracts(LONG.id)`; theo đặc tả `updateEmployee(LONG.id, …)` phải chứa cả `reason` và `contractLiquidationReason` | UT_01 |

Sáu ca trên trùng đường đi với 6 ca hộp trắng WB_UC1.33_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Đầu ra mong đợi lấy theo **đặc tả** (bảng đầu vào → đầu ra của UC 1.33), không theo hành vi hiện tại của mã: ca thành công phải lưu Lý do thôi việc, Lý do thanh lý (UT_01) và chỉ kết thúc hợp đồng "Còn hiệu lực" / "Chờ gia hạn" (UT_02).

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.33 (CSDL mẫu và cột *Dữ liệu kiểm thử*); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.33_01–06). Nhân sự được chọn (X1) và trạng thái hợp đồng (X2) → hồ sơ do stub `findEmployee` trả về; Ngày thôi việc (X3) → `terminatedOn` (đổi sang `yyyy-mm-dd`); Lý do thôi việc (X4) → `reason`; Lý do thanh lý (X5) → `contractLiquidationReason` (`T×500` viết là `"T".repeat(500)`). Hàm `terminateEmployee` không kiểm tra X3, X4 và độ dài X5 (được kiểm tra ở biểu mẫu), không xử lý nút "Hủy", nên các ca hộp đen TC_UC1.33_02–07, 11 không có ca đơn vị tương ứng; TC_UC1.33_10 (Lý do thanh lý chỉ gồm khoảng trắng) tới hàm là chuỗi rỗng vì giao diện bỏ khoảng trắng hai đầu *(giả định)*, cùng nhánh với UT_06 nên không cài thêm; các ca thành công còn lại (TC_UC1.33_13–22) đi cùng đường với UT_01 / UT_02 nên không cài thêm. Nhánh "không tìm thấy hồ sơ" không xảy ra được từ giao diện (chỉ chọn được nhân sự đã có trên danh sách) nên dữ liệu của UT_03 **bổ sung từ hộp trắng**.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.33_01 | WB_UC1.33_01 (P1, 8a Đ) | TC_UC1.33_12 | `id = LONG.id`; `data = { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: T×500 }` | `findEmployee` → LONG (CB2025107, `working`, HĐ `valid`, không chức vụ) | `{ message: "Đánh dấu thôi việc thành công" }`; `expireContracts(LONG.id)`; `updateEmployee(LONG.id, …)` chứa `workStatus: "terminated"`, `terminatedOn: "2026-09-30"`, `reason: "Định cư nước ngoài"`, `contractLiquidationReason: T×500` | **Không đạt** – `expected "updateEmployee" to be called with arguments: [ 'e-107', ObjectContaining{…} ]` |
| UT_UC1.33_02 | WB_UC1.33_02 (P1, 8a S) | TC_UC1.33_23 | `id = DUNG.id`; `data = { terminatedOn: "2026-09-30", reason: "Không nhận việc" }` | `findEmployee` → DUNG (CB2025104, `pending`, HĐ `none`) | `{ message: "Đánh dấu thôi việc thành công" }`; `updateEmployee(DUNG.id, …)` chứa `workStatus: "terminated"`, `terminatedOn: "2026-09-30"`; `expireContracts` **không** được gọi (HĐ "Chưa hợp đồng" giữ nguyên) | **Không đạt** – `expected "expireContracts" to not be called at all, but actually been called 1 times` |
| UT_UC1.33_03 | WB_UC1.33_03 (P2) | – (bổ sung từ hộp trắng) | `id = "00000000-0000-4000-8000-000000000000"`; `data` = dữ liệu chuẩn | `findEmployee` chỉ biết 7 hồ sơ của CSDL mẫu → `undefined` | Lỗi "Không tìm thấy hồ sơ nhân sự"; `updateEmployee` không được gọi | Đạt |
| UT_UC1.33_04 | WB_UC1.33_04 (P3) | TC_UC1.33_01 | `id = HOA.id`; `data` = dữ liệu chuẩn (`"2026-09-30"`, `"Chuyển công tác theo nguyện vọng"`) | `findEmployee` → HOA (CB2025105, `terminated`) | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó."; `updateEmployee` không được gọi | Đạt |
| UT_UC1.33_05 | WB_UC1.33_05 (P4) | TC_UC1.33_08 | `id = AN.id`; `data = { terminatedOn: "2026-09-30", reason: "Nghỉ hưu" }` | `findEmployee` → AN (CB2025101, `isManager = true`) | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."; `updateEmployee` không được gọi | Đạt |
| UT_UC1.33_06 | WB_UC1.33_06 (P5) | TC_UC1.33_09 | `id = LONG.id`; `data = { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "" }` | `findEmployee` → LONG (HĐ `valid`) | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."; `updateEmployee` không được gọi | Đạt |

**d) Mã kiểm thử**

```ts
describe("terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự", () => {
  test("UT_UC1.33_01 Test_TerminateEmployee_ConHopDongCoLyDoThanhLy_ThanhCong", async () => {
    // Dữ liệu: TC_UC1.33_12 (Lý do thanh lý T×500)
    givenEmployees(LONG);

    const res = await terminateEmployee(LONG.id, { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài",
      contractLiquidationReason: "T".repeat(500) });

    expect(res).toEqual({ message: "Đánh dấu thôi việc thành công" });
    expect(db.expireContracts).toHaveBeenCalledWith(LONG.id);
    // Đặc tả UC 1.33: lưu Ngày, Lý do thôi việc và Lý do thanh lý
    expect(db.updateEmployee, "đặc tả: lưu Lý do thôi việc và Lý do thanh lý").toHaveBeenCalledWith(LONG.id, expect.objectContaining({
      workStatus: "terminated", terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "T".repeat(500) }));
  });

  test("UT_UC1.33_02 Test_TerminateEmployee_ChuaCoHopDong_ThanhCongKhongCanLyDoThanhLy", async () => {
    // Dữ liệu: TC_UC1.33_23
    givenEmployees(DUNG);

    const res = await terminateEmployee(DUNG.id, { terminatedOn: "2026-09-30", reason: "Không nhận việc" });

    expect(res).toEqual({ message: "Đánh dấu thôi việc thành công" });
    expect(db.updateEmployee).toHaveBeenCalledWith(DUNG.id, expect.objectContaining({ workStatus: "terminated", terminatedOn: "2026-09-30" }));
    // Đặc tả UC 1.33: HĐ ở trạng thái khác ("Chưa hợp đồng") giữ nguyên
    expect(db.expireContracts, "đặc tả: HĐ trạng thái khác giữ nguyên").not.toHaveBeenCalled();
  });

  test("UT_UC1.33_03 Test_TerminateEmployee_KhongTimThayHoSo_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.33_03): giao diện chỉ cho chọn hồ sơ đã có
    givenEmployees(...TAT_CA);

    await expect(terminateEmployee("00000000-0000-4000-8000-000000000000", { terminatedOn: "2026-09-30", reason: "Chuyển công tác theo nguyện vọng" }))
      .rejects.toThrow("Không tìm thấy hồ sơ nhân sự");
    expect(db.updateEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.33_04 Test_TerminateEmployee_DaThoiViec_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.33_01 (kèm dữ liệu chuẩn)
    givenEmployees(HOA);

    await expect(terminateEmployee(HOA.id, { terminatedOn: "2026-09-30", reason: "Chuyển công tác theo nguyện vọng" }))
      .rejects.toThrow("Nhân sự này đã được đánh dấu thôi việc trước đó.");
    expect(db.updateEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.33_05 Test_TerminateEmployee_DangGiuChucVu_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.33_08
    givenEmployees(AN);

    await expect(terminateEmployee(AN.id, { terminatedOn: "2026-09-30", reason: "Nghỉ hưu" }))
      .rejects.toThrow("Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc.");
    expect(db.updateEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.33_06 Test_TerminateEmployee_ConHopDongThieuLyDoThanhLy_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.33_09 (Lý do thanh lý để trống)
    givenEmployees(LONG);

    await expect(terminateEmployee(LONG.id, { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "" }))
      .rejects.toThrow("Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn.");
    expect(db.updateEmployee).not.toHaveBeenCalled();
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenEmployees(LONG | DUNG | HOA | AN)` quy định `db.findEmployee` trả về nhân sự nào của CSDL mẫu – chính thuộc tính của nhân sự đó (`workStatus`, `isManager`, `contractStatus`) quyết định nhánh ở câu 4, 6, 8a; `givenEmployees(...TAT_CA)` với `id` lạ làm `findEmployee` trả `undefined` (câu 2 Đ). `updateEmployee`, `expireContracts` là stub rỗng do `vi.mock`, chỉ dùng để ghi nhận lời gọi.
- **Act** (thực hiện) ← cột *Đầu vào (tham số)*: gọi `await terminateEmployee(id, data)` với ngày, lý do của ca hộp đen (chú thích `// Dữ liệu: TC_UC1.33_xx`); `contractLiquidationReason` rỗng hay có dữ liệu quyết định 8b.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: thông báo trả về ở câu 12 kiểm tra bằng `toEqual({ message: ... })`; lỗi ở câu 3, 5, 7, 9 kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc ghi CSDL ở câu 10, 11 kiểm tra bằng `toHaveBeenCalledWith(...)`, việc không ghi bằng `expect(db.updateEmployee).not.toHaveBeenCalled()`.

| Test | Arrange (lấy từ giá trị stub) | Act (lấy từ đầu vào) | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.33_01 | `givenEmployees(LONG)` → câu 2, 4, 6 S; HĐ `valid` → 8a Đ | `terminateEmployee(LONG.id, { …, contractLiquidationReason: "T".repeat(500) })` → 8b S | `toEqual({ message: "Đánh dấu thôi việc thành công" })`; `expireContracts` được gọi với `LONG.id`; `updateEmployee` được gọi với `(LONG.id, expect.objectContaining({ workStatus, terminatedOn, reason, contractLiquidationReason }))` theo đặc tả; thông điệp `"đặc tả: …"` giải thích khi test không đạt |
| UT_UC1.33_02 | `givenEmployees(DUNG)` → HĐ `none` → 8a S (8b không xét) | `terminateEmployee(DUNG.id, { terminatedOn, reason })` (không có lý do thanh lý) | `toEqual({ message: … })`; `updateEmployee` được gọi với `(DUNG.id, expect.objectContaining({ workStatus: "terminated", terminatedOn: "2026-09-30" }))`; `expect(db.expireContracts).not.toHaveBeenCalled()` theo đặc tả (HĐ "Chưa hợp đồng" giữ nguyên) |
| UT_UC1.33_03 | `givenEmployees(...TAT_CA)`; `id` không thuộc CSDL mẫu → `findEmployee` trả `undefined` → câu 2 Đ | `terminateEmployee("00000000-…", …)` | `rejects.toThrow` đúng thông báo câu 3; `updateEmployee` không được gọi |
| UT_UC1.33_04 | `givenEmployees(HOA)` → `terminated` → câu 4 Đ | `terminateEmployee(HOA.id, …)` | `rejects.toThrow` đúng thông báo câu 5; `updateEmployee` không được gọi |
| UT_UC1.33_05 | `givenEmployees(AN)` → `isManager` → câu 6 Đ | `terminateEmployee(AN.id, …)` | `rejects.toThrow` đúng thông báo câu 7; `updateEmployee` không được gọi |
| UT_UC1.33_06 | `givenEmployees(LONG)` → 8a Đ | `terminateEmployee(LONG.id, { …, contractLiquidationReason: "" })` → 8b Đ | `rejects.toThrow` đúng thông báo câu 9; `updateEmployee` không được gọi |

---

### KIỂM THỬ ĐƠN VỊ - KẾT QUẢ CỦA NGÔ QUANG TÙNG

**a) Kết quả chạy** – lệnh `npx vitest run tests/employees.test.ts --reporter=verbose`

```text
 ✓ UT_UC1.29_01 Test_SearchEmployees_KhopHoTen_TraVe1HoSo 5ms
 ✓ UT_UC1.29_02 Test_SearchEmployees_TuKhoaRong_BaoLoi 4ms
 ✓ UT_UC1.29_03 Test_SearchEmployees_DonViKhongCoHoSo_TraVeRong 1ms
 ✓ UT_UC1.29_04 Test_SearchEmployees_KhongKhopTenVaMa_TraVeRong 0ms
 ✓ UT_UC1.29_05 Test_SearchEmployees_KhopMaCanBo_TraVe1HoSo 0ms
 × UT_UC1.29_06 Test_SearchEmployees_TuKhoaChuThuong_VanTimThay 30ms
   → đặc tả X1: không phân biệt hoa thường:
     expected { total: +0, items: [] } to deeply equal { total: 2, items: [ { …(7) }, …(1) ] }
 × UT_UC1.29_07 Test_SearchEmployees_TuKhoaChiKhoangTrang_BaoLoi 7ms
   → promise resolved "{ total: +0, items: [] }" instead of rejecting
 ✓ UT_UC1.29_tcl0 Test_SearchEmployees_VongLap_0_HoSo 1ms
 ✓ UT_UC1.29_tcl1 Test_SearchEmployees_VongLap_1_HoSo 1ms
 ✓ UT_UC1.29_tcl2 Test_SearchEmployees_VongLap_2_HoSo 0ms
 ✓ UT_UC1.29_tclk Test_SearchEmployees_VongLap_3_HoSo 0ms
 ✓ UT_UC1.29_tcl(n-1) Test_SearchEmployees_VongLap_4_HoSo 0ms
 ✓ UT_UC1.29_tcln Test_SearchEmployees_VongLap_5_HoSo 0ms
 ✓ UT_UC1.29_tcl(n+1) Test_SearchEmployees_VongLap_6_HoSo 0ms
 ✓ UT_UC1.31_01 Test_CreateEmployee_DuLieuHopLeCoDonVi_TaoThanhCong 3ms
 ✓ UT_UC1.31_02 Test_CreateEmployee_ThieuCCCD_BaoLoi 1ms
 ✓ UT_UC1.31_03 Test_CreateEmployee_CCCD11ChuSo_BaoLoi 1ms
 ✓ UT_UC1.31_04 Test_CreateEmployee_CCCDDaTonTai_BaoLoi 1ms
 ✓ UT_UC1.31_05 Test_CreateEmployee_KhongChonDonVi_TaoThanhCong 1ms
 ✓ UT_UC1.31_06 Test_CreateEmployee_DonViKhongTonTai_BaoLoi 1ms
 × UT_UC1.31_07 Test_CreateEmployee_CCCDCoChuCai_BaoLoi 3ms
   → promise resolved "{ id: 'e-new', …(9) }" instead of rejecting
 × UT_UC1.31_08 Test_CreateEmployee_HoTenCoChuSo_BaoLoi 2ms
   → promise resolved "{ id: 'e-new', …(9) }" instead of rejecting
 × UT_UC1.31_09 Test_CreateEmployee_EmailSaiDinhDang_BaoLoi 2ms
   → promise resolved "{ id: 'e-new', …(9) }" instead of rejecting
 × UT_UC1.33_01 Test_TerminateEmployee_ConHopDongCoLyDoThanhLy_ThanhCong 6ms
   → đặc tả: lưu Lý do thôi việc và Lý do thanh lý:
     expected "updateEmployee" to be called with arguments: [ 'e-107', ObjectContaining{…} ]
 × UT_UC1.33_02 Test_TerminateEmployee_ChuaCoHopDong_ThanhCongKhongCanLyDoThanhLy 2ms
   → đặc tả: HĐ trạng thái khác giữ nguyên:
     expected "expireContracts" to not be called at all, but actually been called 1 times
 ✓ UT_UC1.33_03 Test_TerminateEmployee_KhongTimThayHoSo_BaoLoi 2ms
 ✓ UT_UC1.33_04 Test_TerminateEmployee_DaThoiViec_BaoLoi 1ms
 ✓ UT_UC1.33_05 Test_TerminateEmployee_DangGiuChucVu_BaoLoi 1ms
 ✓ UT_UC1.33_06 Test_TerminateEmployee_ConHopDongThieuLyDoThanhLy_BaoLoi 2ms
 Test Files  1 failed (1)
      Tests  7 failed | 22 passed (29)
   Duration  2.51s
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

**c) Sai khác giữa mã rút gọn và đặc tả**

Các mã lỗi dưới đây ghi nhận hành vi của hàm rút gọn khi chạy với stub; chưa xác nhận lỗi trên HRMS. Các ca kiểm thử thiết kế từ đặc tả tập trung vào những quy tắc cốt lõi ở tầng xử lý (`employees.service.ts`), còn toàn bộ ràng buộc kiểm tra trường trên biểu mẫu đầy đủ được kiểm thử ở phần Hộp đen và Tự động.

| Mã lỗi (ca phát hiện) | Mô tả và nguyên nhân | Đề xuất sửa |
| :--- | :--- | :--- |
| BUG_UC1.29_01<br>(UT_UC1.29_06, dữ liệu TC_UC1.29_06) | Tìm `"nguyễn"` (chữ thường) **không ra** hồ sơ nào, trong khi "Nguyễn Văn An" và "Nguyễn Thị Hoa" phải được tìm thấy. Đặc tả X1 của UC 1.29 yêu cầu so khớp Họ tên không phân biệt hoa thường. *Nguyên nhân:* Câu 6 dùng `includes` phân biệt hoa thường. | Câu 6 chuyển cả họ tên và từ khóa về chữ thường (`toLowerCase()`) trước khi so khớp |
| BUG_UC1.29_02<br>(UT_UC1.29_07, dữ liệu TC_UC1.29_10) | Tìm `"   "` (chỉ gồm khoảng trắng) **không báo lỗi**, trả về `{ total: 0, items: [] }` thay vì `"Vui lòng nhập từ khóa tìm kiếm"`. Đặc tả X1/RB1 giả định chuỗi chỉ khoảng trắng coi như để trống. *Nguyên nhân:* Câu 1 chỉ kiểm tra `!keyword`, không `trim()`. | Chuẩn hóa `const kw = (keyword ?? "").trim()` trước câu 1 và kiểm tra `!kw` |
| BUG_UC1.31_01<br>(UT_UC1.31_07, dữ liệu TC_UC1.31_08) | Tạo được hồ sơ với CCCD **có chữ cái** (`00108501239A`). Đặc tả X4 của UC 1.31 yêu cầu CCCD chỉ gồm đúng 12 chữ số. *Nguyên nhân:* Câu 1 chỉ kiểm tra độ dài `nationalId.length !== 12`. | Câu 1 kiểm tra bằng biểu thức `/^\d{12}$/` thay cho kiểm tra độ dài |
| BUG_UC1.31_02<br>(UT_UC1.31_08, dữ liệu TC_UC1.31_03) | Tạo được hồ sơ với Họ tên **có chữ số** (`"Lê Hoàng Long 2"`). Đặc tả X1 yêu cầu Họ tên chỉ gồm chữ cái và khoảng trắng. *Nguyên nhân:* `createEmployee` chưa kiểm tra định dạng `data.fullName`. | Trước câu 1 kiểm tra `data.fullName` chỉ gồm chữ cái (Unicode) và khoảng trắng |
| BUG_UC1.31_03<br>(UT_UC1.31_09, dữ liệu TC_UC1.31_12) | Tạo được hồ sơ với Email **sai định dạng** (`"long.lh@"`). Đặc tả X5 yêu cầu Email đúng dạng `tên@tên-miền`. *Nguyên nhân:* `createEmployee` chưa kiểm tra định dạng `data.email`. | Kiểm tra `!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email ?? "")` trước khi truy vấn CSDL |
| BUG_UC1.33_01<br>(UT_UC1.33_01, dữ liệu TC_UC1.33_12) | Thôi việc thành công nhưng **không lưu Lý do thôi việc và Lý do thanh lý hợp đồng**. Đặc tả UC 1.33 (bảng đầu vào → đầu ra) yêu cầu lưu Ngày, Lý do thôi việc và Lý do thanh lý. *Nguyên nhân:* Câu 10 chỉ ghi `{ workStatus, terminatedOn }`. | Câu 10 ghi thêm `reason`, `contractLiquidationReason` |
| BUG_UC1.33_02<br>(UT_UC1.33_02, dữ liệu TC_UC1.33_23) | Nhân sự "Chưa hợp đồng" (cũng như HĐ "Hết hiệu lực") vẫn bị gọi kết thúc hợp đồng. Đặc tả RB / bảng đầu ra: chỉ HĐ "Còn hiệu lực" hoặc "Chờ gia hạn" chuyển "Hết hiệu lực", trạng thái khác giữ nguyên. *Nguyên nhân:* Câu 11 `expireContracts(id)` chạy với mọi nhân sự, không xét `contractStatus`. *(Lưu ý: ngay cả khi tầng CSDL có thể tự lọc khi cập nhật, tầng xử lý nghiệp vụ vẫn cần kiểm tra điều kiện theo đặc tả để tránh gọi dư.)* | Chỉ gọi `expireContracts` khi `contractStatus` là `valid` hoặc `renewal` |

*Đề xuất sửa mã* (chưa áp dụng vào `src/`; nhóm không sửa mã nguồn đơn vị được kiểm thử, các test trên giữ trạng thái "Không đạt" để làm bằng chứng lỗi). Sau khi sửa như dưới đây, cả 7 test đang không đạt được kỳ vọng sẽ đạt; cần chạy lại `npx vitest run tests/employees.test.ts` để xác nhận:

```ts
// searchEmployees – câu 1, 6 (BUG_UC1.29_02, BUG_UC1.29_01)
const kw = (keyword ?? "").trim();                                 // 1
if (!kw)
  throw new Error("Vui lòng nhập từ khóa tìm kiếm");               // 2
// ...
if (emp.fullName.toLowerCase().includes(kw.toLowerCase()) || emp.staffCode === kw) // 6

// createEmployee – kiểm tra đầu vào & câu 1 (BUG_UC1.31_02, BUG_UC1.31_03, BUG_UC1.31_01)
if (!/^[\p{L}\s]+$/u.test((data.fullName ?? "").trim()))
  throw new Error("Họ tên chỉ được chứa chữ cái và khoảng trắng");
if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email ?? ""))
  throw new Error("Email không hợp lệ");
if (!/^\d{12}$/.test(data.nationalId ?? ""))                       // 1
  throw new Error("Số CCCD/CMND không hợp lệ");                    // 2

// terminateEmployee – câu 10, 11 (BUG_UC1.33_01, BUG_UC1.33_02)
await db.updateEmployee(id, { workStatus: "terminated", terminatedOn: data.terminatedOn,
  reason: data.reason, contractLiquidationReason: data.contractLiquidationReason });       // 10
if (emp.contractStatus === "valid" || emp.contractStatus === "renewal")
  await db.expireContracts(id);                                                          // 11
```

**Tổng hợp kiểm thử đơn vị – Ngô Quang Tùng (2351170631)**

| Use Case | Đơn vị (hàm) | Số test | Đạt | Không đạt | Bao phủ câu lệnh / nhánh |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1.29 Tìm kiếm hồ sơ nhân sự | `searchEmployees()` | 7 + 7 vòng lặp = 14 | 12 | 2 | 100% / 100% |
| 1.31 Thêm mới hồ sơ nhân sự | `createEmployee()` | 9 | 6 | 3 | 100% / 100% |
| 1.33 Đánh dấu thôi việc nhân sự | `terminateEmployee()` | 6 | 4 | 2 | 100% / 100% |
| **Tổng** | | **29** | **22** | **7** | |
