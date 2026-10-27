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

**b) Mã kiểm thử**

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

**c) Ca kiểm thử và kết quả chạy**

| Mã ca | Ca hộp trắng / nguồn | Đầu vào / giá trị stub | Kết quả mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- |
| UT_UC1.29_01 | WB_UC1.29_01 (P1, 6a Đ) | `"Nguyễn"`, Khoa Kinh tế (có C) | `{ total: 1, items: [C] }` | Đạt |
| UT_UC1.29_02 | WB_UC1.29_02 (P2) | Từ khóa rỗng, Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm"; `findEmployees` không được gọi | Đạt |
| UT_UC1.29_03 | WB_UC1.29_03 (P3) | `"Nguyễn"`, Khoa Môi trường (không có hồ sơ) | `{ total: 0, items: [] }` | Đạt |
| UT_UC1.29_04 | WB_UC1.29_04 (P4) | `"Trần"`, Khoa Kinh tế | `{ total: 0, items: [] }` | Đạt |
| UT_UC1.29_05 | WB_UC1.29_05 (P1, 6b Đ) | `"CB2026003"`, Khoa Kinh tế | `{ total: 1, items: [C] }` (khớp mã cán bộ) | Đạt |
| UT_UC1.29_06 | Đặc tả UC 1.29, BR1 | `"nguyễn"` (chữ thường), Khoa Kinh tế | `{ total: 1, items: [C] }` (không phân biệt hoa thường) | **Không đạt** – `expected { total: +0, items: [] } to deeply equal { total: 1, items: [ { …(3) } ] }` |
| UT_UC1.29_tcl0 | tcl0 | 0 hồ sơ | `total = 0` | Đạt |
| UT_UC1.29_tcl1 | tcl1 | 1 hồ sơ | `total = 1` | Đạt |
| UT_UC1.29_tcl2 | tcl2 | 2 hồ sơ | `total = 2` | Đạt |
| UT_UC1.29_tclk | tclk (k = 3) | 3 hồ sơ | `total = 3` | Đạt |
| UT_UC1.29_tcl(n-1) | tcl(n−1) | 4 hồ sơ | `total = 4` | Đạt |
| UT_UC1.29_tcln | tcln (n = 5) | 5 hồ sơ | `total = 5` | Đạt |
| UT_UC1.29_tcl(n+1) | tcl(n+1) | 6 hồ sơ | `total = 6` | Đạt |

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

**b) Mã kiểm thử**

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

**c) Ca kiểm thử và kết quả chạy**

Dữ liệu gốc `HS_GOC`: Lê Hoàng Long, sinh 1985-05-15, nam, `long.lh@tlu.edu.vn`, `0987650001`.

| Mã ca | Ca hộp trắng / nguồn | Đầu vào / giá trị stub | Kết quả mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- |
| UT_UC1.31_01 | WB_UC1.31_01 (P1) | CCCD `001085012399`, Khoa CNTT; mã tiếp theo `CB2026001` | Tạo hồ sơ `CB2026001`, `workStatus = "pending"`, thuộc Khoa CNTT | Đạt |
| UT_UC1.31_02 | WB_UC1.31_02 (P2, 1a Đ) | Không nhập CCCD | Lỗi "Số CCCD/CMND không hợp lệ"; không ghi CSDL | Đạt |
| UT_UC1.31_03 | WB_UC1.31_03 (P2, 1b Đ) | CCCD 11 chữ số | Lỗi "Số CCCD/CMND không hợp lệ" | Đạt |
| UT_UC1.31_04 | WB_UC1.31_04 (P3) | CCCD `001085012399` đã có | Lỗi "Số CCCD/CMND đã tồn tại" | Đạt |
| UT_UC1.31_05 | WB_UC1.31_05 (P4) | CCCD `001085012400`, không chọn đơn vị; mã tiếp theo `CB2026002` | Tạo hồ sơ `CB2026002`, chưa có đơn vị; `findOrgUnit` không được gọi | Đạt |
| UT_UC1.31_06 | WB_UC1.31_06 (P5) | Đơn vị không tồn tại | Lỗi "Đơn vị không tồn tại" | Đạt |
| UT_UC1.31_07 | Đặc tả UC 1.31, BR2 | CCCD `00108501239A` (đủ 12 ký tự nhưng có chữ cái) | Lỗi "Số CCCD/CMND không hợp lệ" | **Không đạt** – `promise resolved "{ id: 'e-new', …(8) }" instead of rejecting` |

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

**b) Mã kiểm thử**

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

**c) Ca kiểm thử và kết quả chạy**

| Mã ca | Ca hộp trắng | Đầu vào / giá trị stub | Kết quả mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- |
| UT_UC1.33_01 | WB_UC1.33_01 (P1, 8a Đ) | Lê Hoàng Long (HĐ còn hiệu lực), có lý do thanh lý | "Đánh dấu thôi việc thành công"; `workStatus = "terminated"`; `expireContracts` được gọi | Đạt |
| UT_UC1.33_02 | WB_UC1.33_02 (P1, 8a S) | Phạm Thị Dung (chưa có HĐ), không có lý do thanh lý | "Đánh dấu thôi việc thành công" | Đạt |
| UT_UC1.33_03 | WB_UC1.33_03 (P2) | `id` không tồn tại | Lỗi "Không tìm thấy hồ sơ nhân sự"; không ghi CSDL | Đạt |
| UT_UC1.33_04 | WB_UC1.33_04 (P3) | Nguyễn Thị Hoa (đã thôi việc) | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." | Đạt |
| UT_UC1.33_05 | WB_UC1.33_05 (P4) | Nguyễn Văn An (Trưởng khoa) | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đạt |
| UT_UC1.33_06 | WB_UC1.33_06 (P5) | Lê Hoàng Long, thiếu lý do thanh lý | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."; không ghi CSDL | Đạt |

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
