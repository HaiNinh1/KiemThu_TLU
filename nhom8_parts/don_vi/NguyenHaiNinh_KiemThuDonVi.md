**Nguyễn Hải Ninh – 2351170609**

**Phân hệ: Cơ cấu Tổ chức, Bổ nhiệm & Bãi nhiệm**

**Kiểm thử đơn vị (Unit testing)**

*Đơn vị kiểm thử:* `createOrgUnit()` (UC 1.8), `dissolveOrgUnit()` (UC 1.10), `mergeOrgUnit()` (UC 1.12) trong `src/org-units/org-units.service.ts`. Lớp truy cập CSDL `src/org-units/db.ts` được thay bằng stub. Tệp kiểm thử: `tests/org-units.test.ts`.

*Phần dùng chung của tệp kiểm thử:*

```ts
import { beforeEach, describe, expect, test, vi } from "vitest";
import { db } from "../src/org-units/db";
import { createOrgUnit, dissolveOrgUnit, mergeOrgUnit } from "../src/org-units/org-units.service";

vi.mock("../src/org-units/db");

const KHOA_CNTT = { id: "u-cntt", unitCode: "CNTT", status: "active" };
const TT_TIN_HOC = { id: "u-tth", unitCode: "TTTH", status: "dissolved" };
const KHOA_MT = { id: "u-mt", unitCode: "MT", status: "active" };
const BM_TIN_UD = { id: "u-tud", unitCode: "BM-TUD", status: "active" };
const KHOA_TNN = { id: "u-tnn", unitCode: "TNN", status: "active" };
const P_THIET_BI = { id: "u-ptb", unitCode: "PTB", status: "active" };
const P_HANH_CHINH = { id: "u-phc", unitCode: "PHC", status: "active" };
const P_QUAN_TRI = { id: "u-pqt", unitCode: "PQT", status: "active" };

function givenUnits(...units) {
  vi.mocked(db.findUnit).mockImplementation(async (id) => units.find((u) => u.id === id));
}

function employeesOf(n) {
  return Array.from({ length: n }, (_, i) => ({ id: `CB20260${10 + i}` }));
}

beforeEach(() => {
  vi.resetAllMocks();
});
```

- Các hằng `KHOA_CNTT`, `TT_TIN_HOC`… là dữ liệu mẫu, khớp với dữ liệu ở phần hộp trắng (`status: "dissolved"` là đơn vị đã giải thể).
- `givenUnits(...)` dựng "CSDL giả": `db.findUnit(id)` trả về đơn vị có trong danh sách, không có thì trả về `undefined`.
- `employeesOf(n)` tạo danh sách `n` nhân sự, dùng cho kiểm thử vòng lặp.

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.8: TẠO MỚI ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Đơn vị kiểm thử:* hàm `createOrgUnit(data)`; mã kiểm thử nằm trong khối `describe("createOrgUnit …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function createOrgUnit(data) {
  if (data.parentId) {                                         // 1
    const parent = await db.findUnit(data.parentId);           // 2
    if (!parent || parent.status !== "active")                 // 3
      throw new Error("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động"); // 4
  }
  const existing = await db.findUnitByCode(data.unitCode);     // 5
  if (existing)                                                // 6
    throw new Error("Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."); // 7
  const unit = await db.insertUnit(data);                      // 8
  return unit;                                                 // 9
}
```

**b) Mã kiểm thử**

```ts
describe("createOrgUnit – UC 1.8 Tạo mới đơn vị tổ chức", () => {
  test("UT_UC1.8_01 Test_CreateOrgUnit_DonViConCuaKhoaDangHoatDong_TaoThanhCong", async () => {
    const data = { parentId: KHOA_CNTT.id, unitCode: "BM-HTTT", unitName: "Bộ môn Hệ thống thông tin" };
    givenUnits(KHOA_CNTT);
    vi.mocked(db.findUnitByCode).mockResolvedValue(undefined);
    vi.mocked(db.insertUnit).mockResolvedValue({ id: "u-httt", ...data, status: "active" });

    const unit = await createOrgUnit(data);

    expect(unit.parentId, "đơn vị mới phải thuộc Khoa CNTT").toBe(KHOA_CNTT.id);
    expect(db.insertUnit).toHaveBeenCalledWith(data);
  });

  test("UT_UC1.8_02 Test_CreateOrgUnit_KhongCoDonViCha_TaoDonViGoc", async () => {
    const data = { unitCode: "TT-DBCL", unitName: "Trung tâm Đảm bảo chất lượng" };
    vi.mocked(db.findUnitByCode).mockResolvedValue(undefined);
    vi.mocked(db.insertUnit).mockResolvedValue({ id: "u-dbcl", ...data, status: "active" });

    const unit = await createOrgUnit(data);

    expect(unit.unitCode).toBe("TT-DBCL");
    expect(db.findUnit, "không có parentId thì không tra cứu đơn vị cha").not.toHaveBeenCalled();
  });

  test("UT_UC1.8_03 Test_CreateOrgUnit_DonViChaKhongTonTai_BaoLoi", async () => {
    givenUnits();

    await expect(createOrgUnit({ parentId: "id-khong-ton-tai", unitCode: "BM-X", unitName: "Bộ môn X" }))
      .rejects.toThrow("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động");
    expect(db.insertUnit).not.toHaveBeenCalled();
  });

  test("UT_UC1.8_04 Test_CreateOrgUnit_DonViChaDaGiaiThe_BaoLoi", async () => {
    givenUnits(TT_TIN_HOC);

    await expect(createOrgUnit({ parentId: TT_TIN_HOC.id, unitCode: "TO-HTKT", unitName: "Tổ Hỗ trợ kỹ thuật" }))
      .rejects.toThrow("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động");
    expect(db.insertUnit).not.toHaveBeenCalled();
  });

  test("UT_UC1.8_05 Test_CreateOrgUnit_TrungMaDonVi_BaoLoi", async () => {
    vi.mocked(db.findUnitByCode).mockResolvedValue(KHOA_CNTT);

    await expect(createOrgUnit({ unitCode: "CNTT", unitName: "Khoa CNTT 2" }))
      .rejects.toThrow("Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.");
    expect(db.insertUnit).not.toHaveBeenCalled();
  });
});
```

**c) Ca kiểm thử và kết quả chạy**

| Mã ca | Ca hộp trắng | Đầu vào / giá trị stub | Kết quả mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- |
| UT_UC1.8_01 | WB_UC1.8_01 (P1) | `parentId` = Khoa CNTT (active), `unitCode` = `BM-HTTT`; `findUnitByCode` → không có | Trả về đơn vị mới thuộc Khoa CNTT; `insertUnit` được gọi với đúng dữ liệu | Đạt |
| UT_UC1.8_02 | WB_UC1.8_02 (P2) | Không có `parentId`, `unitCode` = `TT-DBCL` | Tạo đơn vị gốc; `findUnit` không được gọi | Đạt |
| UT_UC1.8_03 | WB_UC1.8_03 (P3, 3a Đ) | `parentId` = `id-khong-ton-tai`; `findUnit` → `undefined` | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động"; không ghi CSDL | Đạt |
| UT_UC1.8_04 | WB_UC1.8_04 (P3, 3b Đ) | `parentId` = Trung tâm Tin học (`dissolved`) | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động"; không ghi CSDL | Đạt |
| UT_UC1.8_05 | WB_UC1.8_05 (P4) | `unitCode` = `CNTT`; `findUnitByCode` → Khoa CNTT | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; không ghi CSDL | Đạt |

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.10: GIẢI THỂ ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Đơn vị kiểm thử:* hàm `dissolveOrgUnit(id, body)`; mã kiểm thử nằm trong khối `describe("dissolveOrgUnit …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function dissolveOrgUnit(id, body) {
  const unit = await db.findUnit(id);                          // 1
  if (!unit)                                                   // 2
    throw new Error("Không tìm thấy đơn vị tổ chức");          // 3
  if (unit.status !== "active")                                // 4
    throw new Error("Đơn vị này không còn hoạt động");         // 5
  if (!body.decisionNo || !body.effectiveOn)                   // 6
    throw new Error("Vui lòng nhập số và ngày hiệu lực của quyết định"); // 7
  const children = await db.findActiveChildren(id);            // 8
  if (children.length > 0 && !body.newParentId)                // 9
    throw new Error("Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc"); // 10
  await db.moveChildren(id, body.newParentId);                 // 11
  await db.updateStatus(id, "dissolved");                      // 12
  return { message: "Giải thể đơn vị thành công" };            // 13
}
```

**b) Mã kiểm thử**

```ts
describe("dissolveOrgUnit – UC 1.10 Giải thể đơn vị tổ chức", () => {
  const QD = { decisionNo: "QD-01/2026", effectiveOn: "2026-06-01" };

  test("UT_UC1.10_01 Test_DissolveOrgUnit_CoDonViConVaChonDonViMoi_GiaiTheThanhCong", async () => {
    givenUnits(KHOA_MT);
    vi.mocked(db.findActiveChildren).mockResolvedValue([{ id: "bm-1" }, { id: "bm-2" }]);

    const res = await dissolveOrgUnit(KHOA_MT.id, { ...QD, newParentId: KHOA_TNN.id });

    expect(res).toEqual({ message: "Giải thể đơn vị thành công" });
    expect(db.moveChildren).toHaveBeenCalledWith(KHOA_MT.id, KHOA_TNN.id);
    expect(db.updateStatus).toHaveBeenCalledWith(KHOA_MT.id, "dissolved");
  });

  test("UT_UC1.10_02 Test_DissolveOrgUnit_KhongCoDonViCon_GiaiTheThanhCong", async () => {
    givenUnits(BM_TIN_UD);
    vi.mocked(db.findActiveChildren).mockResolvedValue([]);

    const res = await dissolveOrgUnit(BM_TIN_UD.id, { decisionNo: "QD-02/2026", effectiveOn: "2026-06-01" });

    expect(res).toEqual({ message: "Giải thể đơn vị thành công" });
    expect(db.updateStatus).toHaveBeenCalledWith(BM_TIN_UD.id, "dissolved");
  });

  test("UT_UC1.10_03 Test_DissolveOrgUnit_KhongTimThayDonVi_BaoLoi", async () => {
    givenUnits();

    await expect(dissolveOrgUnit("id-khong-ton-tai", QD)).rejects.toThrow("Không tìm thấy đơn vị tổ chức");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.10_04 Test_DissolveOrgUnit_DonViDaGiaiThe_BaoLoi", async () => {
    givenUnits(TT_TIN_HOC);

    await expect(dissolveOrgUnit(TT_TIN_HOC.id, QD)).rejects.toThrow("Đơn vị này không còn hoạt động");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.10_05 Test_DissolveOrgUnit_ThieuSoQuyetDinh_BaoLoi", async () => {
    givenUnits(BM_TIN_UD);

    await expect(dissolveOrgUnit(BM_TIN_UD.id, { effectiveOn: "2026-06-01" }))
      .rejects.toThrow("Vui lòng nhập số và ngày hiệu lực của quyết định");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.10_06 Test_DissolveOrgUnit_ThieuNgayHieuLuc_BaoLoi", async () => {
    givenUnits(BM_TIN_UD);

    await expect(dissolveOrgUnit(BM_TIN_UD.id, { decisionNo: "QD-02/2026" }))
      .rejects.toThrow("Vui lòng nhập số và ngày hiệu lực của quyết định");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.10_07 Test_DissolveOrgUnit_CoDonViConNhungChuaChonDonViMoi_BaoLoi", async () => {
    givenUnits(KHOA_MT);
    vi.mocked(db.findActiveChildren).mockResolvedValue([{ id: "bm-1" }, { id: "bm-2" }]);

    await expect(dissolveOrgUnit(KHOA_MT.id, QD))
      .rejects.toThrow("Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc");
    expect(db.moveChildren).not.toHaveBeenCalled();
    expect(db.updateStatus).not.toHaveBeenCalled();
  });
});
```

**c) Ca kiểm thử và kết quả chạy**

| Mã ca | Ca hộp trắng | Đầu vào / giá trị stub | Kết quả mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- |
| UT_UC1.10_01 | WB_UC1.10_01 (P1) | Khoa Môi trường (active), 2 bộ môn con; đủ quyết định; `newParentId` = Khoa TNN | "Giải thể đơn vị thành công"; đơn vị con chuyển sang Khoa TNN; trạng thái `dissolved` | Đạt |
| UT_UC1.10_02 | WB_UC1.10_02 (P1, 9a S) | Bộ môn Tin học ứng dụng, không có đơn vị con; đủ quyết định | "Giải thể đơn vị thành công"; trạng thái `dissolved` | Đạt |
| UT_UC1.10_03 | WB_UC1.10_03 (P2) | `id` = `id-khong-ton-tai` | Lỗi "Không tìm thấy đơn vị tổ chức"; không ghi CSDL | Đạt |
| UT_UC1.10_04 | WB_UC1.10_04 (P3) | Trung tâm Tin học (`dissolved`) | Lỗi "Đơn vị này không còn hoạt động"; không ghi CSDL | Đạt |
| UT_UC1.10_05 | WB_UC1.10_05 (P4, 6a Đ) | Thiếu `decisionNo` | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" | Đạt |
| UT_UC1.10_06 | WB_UC1.10_06 (P4, 6b Đ) | Thiếu `effectiveOn` | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" | Đạt |
| UT_UC1.10_07 | WB_UC1.10_07 (P5) | Khoa Môi trường có 2 bộ môn con; không có `newParentId` | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc"; không chuyển đơn vị con | Đạt |

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.12: SÁP NHẬP ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Đơn vị kiểm thử:* hàm `mergeOrgUnit(id, targetId)`; mã kiểm thử nằm trong khối `describe("mergeOrgUnit …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function mergeOrgUnit(id, targetId) {
  const unit = await db.findUnit(id);                          // 1
  if (!unit || unit.status !== "active")                       // 2
    throw new Error("Đơn vị này không còn hoạt động");         // 3
  const target = await db.findUnit(targetId);                  // 4
  if (!target || target.id === id)                             // 5
    throw new Error("Đơn vị nhận sáp nhập không hợp lệ");      // 6
  const employees = await db.findEmployees(id);                // 7
  for (const emp of employees) {                               // 8
    await db.moveEmployee(emp.id, targetId);                   // 9
  }
  await db.updateStatus(id, "merged");                         // 10
  return { moved: employees.length };                          // 11
}
```

**b) Mã kiểm thử**

```ts
describe("mergeOrgUnit – UC 1.12 Sáp nhập đơn vị tổ chức", () => {
  test("UT_UC1.12_01 Test_MergeOrgUnit_DonViCo2NhanSu_ChuyenNhanSuVaSapNhap", async () => {
    givenUnits(P_THIET_BI, P_HANH_CHINH);
    vi.mocked(db.findEmployees).mockResolvedValue([{ id: "CB2026011" }, { id: "CB2026013" }]);

    const res = await mergeOrgUnit(P_THIET_BI.id, P_HANH_CHINH.id);

    expect(res).toEqual({ moved: 2 });
    expect(db.moveEmployee).toHaveBeenCalledWith("CB2026011", P_HANH_CHINH.id);
    expect(db.moveEmployee).toHaveBeenCalledWith("CB2026013", P_HANH_CHINH.id);
    expect(db.updateStatus).toHaveBeenCalledWith(P_THIET_BI.id, "merged");
  });

  test("UT_UC1.12_02 Test_MergeOrgUnit_DonViKhongTonTai_BaoLoi", async () => {
    givenUnits(P_HANH_CHINH);

    await expect(mergeOrgUnit("id-khong-ton-tai", P_HANH_CHINH.id)).rejects.toThrow("Đơn vị này không còn hoạt động");
  });

  test("UT_UC1.12_03 Test_MergeOrgUnit_DonViDaGiaiThe_BaoLoi", async () => {
    givenUnits(TT_TIN_HOC, P_HANH_CHINH);

    await expect(mergeOrgUnit(TT_TIN_HOC.id, P_HANH_CHINH.id)).rejects.toThrow("Đơn vị này không còn hoạt động");
  });

  test("UT_UC1.12_04 Test_MergeOrgUnit_DonViNhanKhongTonTai_BaoLoi", async () => {
    givenUnits(P_THIET_BI);

    await expect(mergeOrgUnit(P_THIET_BI.id, "id-khong-ton-tai")).rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
    expect(db.moveEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.12_05 Test_MergeOrgUnit_SapNhapVaoChinhNo_BaoLoi", async () => {
    givenUnits(P_THIET_BI);

    await expect(mergeOrgUnit(P_THIET_BI.id, P_THIET_BI.id)).rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
    expect(db.moveEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.12_06 Test_MergeOrgUnit_DonViKhongCoNhanSu_SapNhapVoiMoved0", async () => {
    givenUnits(P_QUAN_TRI, P_HANH_CHINH);
    vi.mocked(db.findEmployees).mockResolvedValue([]);

    const res = await mergeOrgUnit(P_QUAN_TRI.id, P_HANH_CHINH.id);

    expect(res).toEqual({ moved: 0 });
    expect(db.moveEmployee).not.toHaveBeenCalled();
    expect(db.updateStatus).toHaveBeenCalledWith(P_QUAN_TRI.id, "merged");
  });

  test("UT_UC1.12_07 Test_MergeOrgUnit_DonViNhanDaGiaiThe_BaoLoi", async () => {
    givenUnits(P_THIET_BI, TT_TIN_HOC);
    vi.mocked(db.findEmployees).mockResolvedValue(employeesOf(2));

    await expect(mergeOrgUnit(P_THIET_BI.id, TT_TIN_HOC.id),
      "đặc tả bước 5: đơn vị nhận phải đang hoạt động").rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
  });

  test("UT_UC1.12_08 Test_MergeOrgUnit_DonViCoDonViCon_ChuyenDonViConSangDonViNhan", async () => {
    givenUnits(KHOA_MT, KHOA_TNN);
    vi.mocked(db.findActiveChildren).mockResolvedValue([{ id: "bm-1" }, { id: "bm-2" }]);
    vi.mocked(db.findEmployees).mockResolvedValue([]);

    await mergeOrgUnit(KHOA_MT.id, KHOA_TNN.id);

    expect(db.moveChildren, "đặc tả bước 6: đơn vị con chuyển sang đơn vị nhận")
      .toHaveBeenCalledWith(KHOA_MT.id, KHOA_TNN.id);
  });

  test.each([
    ["tcl0", 0], ["tcl1", 1], ["tcl2", 2], ["tclk", 3], ["tcl(n-1)", 4], ["tcln", 5], ["tcl(n+1)", 6],
  ])("UT_UC1.12_%s Test_MergeOrgUnit_VongLap_%i_NhanSu", async (_, n) => {
    givenUnits(P_THIET_BI, P_HANH_CHINH);
    vi.mocked(db.findEmployees).mockResolvedValue(employeesOf(n));

    const res = await mergeOrgUnit(P_THIET_BI.id, P_HANH_CHINH.id);

    expect(res).toEqual({ moved: n });
    expect(db.moveEmployee).toHaveBeenCalledTimes(n);
  });
});
```

Ca UT_UC1.12_07 và UT_UC1.12_08 được thiết kế theo đặc tả UC 1.12, không có trong bộ ca hộp trắng. Ca kiểm thử vòng lặp dùng `test.each`: một khai báo sinh ra **7 test riêng biệt**, mỗi số lần lặp là một test có tên riêng, chạy và báo kết quả độc lập.

**c) Ca kiểm thử và kết quả chạy**

| Mã ca | Ca hộp trắng / nguồn | Đầu vào / giá trị stub | Kết quả mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- |
| UT_UC1.12_01 | WB_UC1.12_01 (P1) | Phòng Thiết bị (active) có 2 nhân sự `CB2026011`, `CB2026013` → Phòng Hành chính | `{ moved: 2 }`; 2 nhân sự chuyển sang Phòng Hành chính; trạng thái `merged` | Đạt |
| UT_UC1.12_02 | WB_UC1.12_02 (P2, 2a Đ) | `id` = `id-khong-ton-tai` | Lỗi "Đơn vị này không còn hoạt động" | Đạt |
| UT_UC1.12_03 | WB_UC1.12_03 (P2, 2b Đ) | Trung tâm Tin học (`dissolved`) | Lỗi "Đơn vị này không còn hoạt động" | Đạt |
| UT_UC1.12_04 | WB_UC1.12_04 (P3, 5a Đ) | `targetId` = `id-khong-ton-tai` | Lỗi "Đơn vị nhận sáp nhập không hợp lệ"; không chuyển nhân sự | Đạt |
| UT_UC1.12_05 | WB_UC1.12_05 (P3, 5b Đ) | `targetId` = chính Phòng Thiết bị | Lỗi "Đơn vị nhận sáp nhập không hợp lệ"; không chuyển nhân sự | Đạt |
| UT_UC1.12_06 | WB_UC1.12_06 (P4) | Phòng Quản trị không có nhân sự | `{ moved: 0 }`; trạng thái `merged` | Đạt |
| UT_UC1.12_07 | Đặc tả UC 1.12, bước 5 | Đơn vị nhận = Trung tâm Tin học (`dissolved`) | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | **Không đạt** – `promise resolved "{ moved: 2 }" instead of rejecting` |
| UT_UC1.12_08 | Đặc tả UC 1.12, bước 6 | Khoa Môi trường có 2 đơn vị con → Khoa TNN | `moveChildren(u-mt, u-tnn)` được gọi | **Không đạt** – `expected "moveChildren" to be called with arguments: [ 'u-mt', 'u-tnn' ]` |
| UT_UC1.12_tcl0 | tcl0 | 0 nhân sự | `{ moved: 0 }`, `moveEmployee` gọi 0 lần | Đạt |
| UT_UC1.12_tcl1 | tcl1 | 1 nhân sự | `{ moved: 1 }`, gọi 1 lần | Đạt |
| UT_UC1.12_tcl2 | tcl2 | 2 nhân sự | `{ moved: 2 }`, gọi 2 lần | Đạt |
| UT_UC1.12_tclk | tclk (k = 3) | 3 nhân sự | `{ moved: 3 }`, gọi 3 lần | Đạt |
| UT_UC1.12_tcl(n-1) | tcl(n−1) | 4 nhân sự | `{ moved: 4 }`, gọi 4 lần | Đạt |
| UT_UC1.12_tcln | tcln (n = 5) | 5 nhân sự | `{ moved: 5 }`, gọi 5 lần | Đạt |
| UT_UC1.12_tcl(n+1) | tcl(n+1) | 6 nhân sự | `{ moved: 6 }`, gọi 6 lần | Đạt |

---

### KIỂM THỬ ĐƠN VỊ - KẾT QUẢ CỦA NGUYỄN HẢI NINH

**a) Kết quả chạy** – lệnh `npx vitest run tests/org-units.test.ts --reporter=verbose`

```text
 ✓ UT_UC1.8_01 Test_CreateOrgUnit_DonViConCuaKhoaDangHoatDong_TaoThanhCong 2ms
 ✓ UT_UC1.8_02 Test_CreateOrgUnit_KhongCoDonViCha_TaoDonViGoc 0ms
 ✓ UT_UC1.8_03 Test_CreateOrgUnit_DonViChaKhongTonTai_BaoLoi 1ms
 ✓ UT_UC1.8_04 Test_CreateOrgUnit_DonViChaDaGiaiThe_BaoLoi 0ms
 ✓ UT_UC1.8_05 Test_CreateOrgUnit_TrungMaDonVi_BaoLoi 0ms
 ✓ UT_UC1.10_01 Test_DissolveOrgUnit_CoDonViConVaChonDonViMoi_GiaiTheThanhCong 0ms
 ✓ UT_UC1.10_02 Test_DissolveOrgUnit_KhongCoDonViCon_GiaiTheThanhCong 0ms
 ✓ UT_UC1.10_03 Test_DissolveOrgUnit_KhongTimThayDonVi_BaoLoi 0ms
 ✓ UT_UC1.10_04 Test_DissolveOrgUnit_DonViDaGiaiThe_BaoLoi 0ms
 ✓ UT_UC1.10_05 Test_DissolveOrgUnit_ThieuSoQuyetDinh_BaoLoi 0ms
 ✓ UT_UC1.10_06 Test_DissolveOrgUnit_ThieuNgayHieuLuc_BaoLoi 0ms
 ✓ UT_UC1.10_07 Test_DissolveOrgUnit_CoDonViConNhungChuaChonDonViMoi_BaoLoi 0ms
 ✓ UT_UC1.12_01 Test_MergeOrgUnit_DonViCo2NhanSu_ChuyenNhanSuVaSapNhap 0ms
 ✓ UT_UC1.12_02 Test_MergeOrgUnit_DonViKhongTonTai_BaoLoi 0ms
 ✓ UT_UC1.12_03 Test_MergeOrgUnit_DonViDaGiaiThe_BaoLoi 0ms
 ✓ UT_UC1.12_04 Test_MergeOrgUnit_DonViNhanKhongTonTai_BaoLoi 0ms
 ✓ UT_UC1.12_05 Test_MergeOrgUnit_SapNhapVaoChinhNo_BaoLoi 0ms
 ✓ UT_UC1.12_06 Test_MergeOrgUnit_DonViKhongCoNhanSu_SapNhapVoiMoved0 0ms
 × UT_UC1.12_07 Test_MergeOrgUnit_DonViNhanDaGiaiThe_BaoLoi 6ms
   → promise resolved "{ moved: 2 }" instead of rejecting
 × UT_UC1.12_08 Test_MergeOrgUnit_DonViCoDonViCon_ChuyenDonViConSangDonViNhan 1ms
   → đặc tả bước 6: đơn vị con chuyển sang đơn vị nhận:
     expected "moveChildren" to be called with arguments: [ 'u-mt', 'u-tnn' ]
 ✓ UT_UC1.12_tcl0 Test_MergeOrgUnit_VongLap_0_NhanSu 0ms
 ✓ UT_UC1.12_tcl1 Test_MergeOrgUnit_VongLap_1_NhanSu 0ms
 ✓ UT_UC1.12_tcl2 Test_MergeOrgUnit_VongLap_2_NhanSu 0ms
 ✓ UT_UC1.12_tclk Test_MergeOrgUnit_VongLap_3_NhanSu 0ms
 ✓ UT_UC1.12_tcl(n-1) Test_MergeOrgUnit_VongLap_4_NhanSu 0ms
 ✓ UT_UC1.12_tcln Test_MergeOrgUnit_VongLap_5_NhanSu 0ms
 ✓ UT_UC1.12_tcl(n+1) Test_MergeOrgUnit_VongLap_6_NhanSu 0ms
 Test Files  1 failed (1)
      Tests  2 failed | 25 passed (27)
   Duration  385ms
```

**b) Độ bao phủ** – lệnh `npm run coverage`, đo trên `org-units.service.ts`

```text
------------------------|---------|----------|---------|---------
File                    | % Stmts | % Branch | % Funcs | % Lines
------------------------|---------|----------|---------|---------
org-units.service.ts    |     100 |      100 |     100 |     100
------------------------|---------|----------|---------|---------
```

Công cụ xác nhận bộ test đạt **100% câu lệnh (C1)** và **100% nhánh (C2)**, khớp với kết quả tính tay ở phần hộp trắng. Công cụ v8 không đo C3 (điều kiện con); C3 = 100% được bảo đảm vì mọi ca phủ điều kiện con ở phần hộp trắng (ví dụ UT_UC1.8_03/04 cho 3a/3b, UT_UC1.10_05/06 cho 6a/6b) đều đã được cài thành test.

**c) Lỗi phát hiện**

Cả 2 ca không đạt đều do **lỗi trong mã nguồn**, không phải lỗi của test: hàm `mergeOrgUnit()` thiếu xử lý so với đặc tả UC 1.12.

| Mã lỗi (ca phát hiện) | Mô tả và nguyên nhân | Đề xuất sửa |
| :--- | :--- | :--- |
| BUG_UC1.12_01<br>(UT_UC1.12_07) | Cho phép sáp nhập vào một đơn vị **đã giải thể**; hàm trả về `{ moved: 2 }` thay vì báo lỗi. Đặc tả bước 5 yêu cầu đơn vị nhận sáp nhập phải được "chọn từ danh sách đơn vị đang hoạt động". *Nguyên nhân:* Câu 5 chỉ kiểm tra `!target` và `target.id === id`, không kiểm tra `target.status`. | Câu 5 thêm điều kiện `target.status !== "active"` |
| BUG_UC1.12_02<br>(UT_UC1.12_08) | Đơn vị con của đơn vị bị sáp nhập **không được chuyển** sang đơn vị nhận (stub `moveChildren` được gọi 0 lần). Đặc tả bước 6, bước 9 và điều kiện thành công yêu cầu chuyển toàn bộ đơn vị con. *Nguyên nhân:* Hàm không có lệnh chuyển đơn vị con. | Thêm `await db.moveChildren(id, targetId);` trước câu 10 |

Đã chạy lại bộ test trên bản mã có 2 chỗ sửa trên: **27/27 test đạt**.

**Tổng hợp kiểm thử đơn vị – Nguyễn Hải Ninh (2351170609)**

| Use Case | Đơn vị (hàm) | Số test | Đạt | Không đạt | Bao phủ câu lệnh / nhánh |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1.8 Tạo mới đơn vị tổ chức nhân sự | `createOrgUnit()` | 5 | 5 | 0 | 100% / 100% |
| 1.10 Giải thể đơn vị tổ chức nhân sự | `dissolveOrgUnit()` | 7 | 7 | 0 | 100% / 100% |
| 1.12 Sáp nhập đơn vị tổ chức nhân sự | `mergeOrgUnit()` | 8 + 7 vòng lặp = 15 | 13 | 2 | 100% / 100% |
| **Tổng** | | **27** | **25** | **2** | |
