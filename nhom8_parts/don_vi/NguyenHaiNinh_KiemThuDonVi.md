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

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `data` (`parentId`, `unitCode`, `unitName`) và **giá trị do CSDL trả về** ở câu 2 (`db.findUnit`) và câu 5 (`db.findUnitByCode`). Kiểm thử đơn vị không dùng CSDL thật nên hai lời gọi này được thay bằng **stub**: test tự quy định stub trả về gì, nhờ đó điều khiển được hàm đi vào nhánh mong muốn. *Đầu ra của đơn vị* là giá trị `return` ở câu 9 hoặc lỗi `throw` ở câu 4, 7; ngoài ra còn kiểm tra **tác dụng phụ** – câu 8 `db.insertUnit` có được gọi hay không (có gọi nghĩa là đã ghi CSDL).

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 1 `if (data.parentId)` | Đ | `data.parentId` có giá trị | (đi tiếp câu 2) | UT_01, 03, 04 |
| | S | Không có `parentId` | `db.findUnit` **không** được gọi | UT_02, 05 |
| Câu 3 `!parent` (3a) | Đ | Stub `findUnit` → `undefined` | Câu 4: lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động"; `insertUnit` không được gọi | UT_03 |
| Câu 3 `parent.status !== "active"` (3b) | Đ | Stub `findUnit` → đơn vị có `status: "dissolved"` | Như câu 4 ở trên | UT_04 |
| | S | Stub `findUnit` → đơn vị `status: "active"` | (đi tiếp câu 5) | UT_01 |
| Câu 6 `if (existing)` | Đ | Stub `findUnitByCode` → đơn vị đã có | Câu 7: lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; `insertUnit` không được gọi | UT_05 |
| | S | Stub `findUnitByCode` → `undefined` | Câu 8, 9: `insertUnit` được gọi với đúng `data`; trả về đơn vị mới | UT_01, 02 |

Năm ca trên trùng với 5 ca hộp trắng WB_UC1.8_01–05 nên bộ test đạt C1, C2, C3 = 100% như đã tính.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Đầu vào (tham số `data`) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.8_01 | WB_UC1.8_01 (P1) | `parentId` = `u-cntt`, `unitCode` = `BM-HTTT`, `unitName` = `Bộ môn Hệ thống thông tin` | `findUnit` → Khoa CNTT (`active`); `findUnitByCode` → `undefined`; `insertUnit` → đơn vị mới | Trả về đơn vị có `parentId` = `u-cntt`; `insertUnit` được gọi với đúng `data` | Đạt |
| UT_UC1.8_02 | WB_UC1.8_02 (P2) | Không có `parentId`, `unitCode` = `TT-DBCL` | `findUnitByCode` → `undefined`; `insertUnit` → đơn vị mới | Trả về đơn vị có `unitCode` = `TT-DBCL`; `findUnit` không được gọi | Đạt |
| UT_UC1.8_03 | WB_UC1.8_03 (P3, 3a Đ) | `parentId` = `id-khong-ton-tai` | `findUnit` → `undefined` | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động"; `insertUnit` không được gọi | Đạt |
| UT_UC1.8_04 | WB_UC1.8_04 (P3, 3b Đ) | `parentId` = `u-tth` (Trung tâm Tin học) | `findUnit` → đơn vị `status: "dissolved"` | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động"; `insertUnit` không được gọi | Đạt |
| UT_UC1.8_05 | WB_UC1.8_05 (P4) | Không có `parentId`, `unitCode` = `CNTT` | `findUnitByCode` → Khoa CNTT | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; `insertUnit` không được gọi | Đạt |

**d) Mã kiểm thử**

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

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Đầu vào* và *Giá trị stub*: khai báo `data`; `givenUnits(...)` quy định `db.findUnit` trả về đơn vị nào; `vi.mocked(db.findUnitByCode).mockResolvedValue(...)` quy định mã đã tồn tại hay chưa; `vi.mocked(db.insertUnit).mockResolvedValue(...)` giả lập bản ghi vừa lưu.
- **Act** (thực hiện) ← tên đơn vị: gọi `await createOrgUnit(data)`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: giá trị trả về kiểm tra bằng `expect(...).toBe(...)`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc có / không ghi CSDL kiểm tra bằng `toHaveBeenCalledWith(data)` / `not.toHaveBeenCalled()`.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.8_01 | `data` có `parentId: KHOA_CNTT.id`; `givenUnits(KHOA_CNTT)` → câu 3 Sai; `findUnitByCode` → `undefined` → câu 6 Sai | `createOrgUnit(data)` | `unit.parentId` là `KHOA_CNTT.id`; `insertUnit` được gọi với `data` (câu 8 đã chạy) |
| UT_UC1.8_02 | `data` không có `parentId` → câu 1 Sai; `findUnitByCode` → `undefined` | `createOrgUnit(data)` | `unit.unitCode` là `TT-DBCL`; `findUnit` không được gọi (chứng minh đã bỏ qua câu 2) |
| UT_UC1.8_03 | `givenUnits()` rỗng → `findUnit` trả `undefined` → 3a Đúng | `createOrgUnit({ parentId: "id-khong-ton-tai", … })` | `rejects.toThrow` đúng thông báo câu 4; `insertUnit` không được gọi |
| UT_UC1.8_04 | `givenUnits(TT_TIN_HOC)` (`dissolved`) → 3a Sai, 3b Đúng | `createOrgUnit({ parentId: TT_TIN_HOC.id, … })` | Như UT_UC1.8_03 |
| UT_UC1.8_05 | Không có `parentId`; `findUnitByCode` → `KHOA_CNTT` → câu 6 Đúng | `createOrgUnit({ unitCode: "CNTT", … })` | `rejects.toThrow` đúng thông báo câu 7; `insertUnit` không được gọi |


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

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm tham số `id`, `body` (`decisionNo`, `effectiveOn`, `newParentId`) và **giá trị do CSDL trả về** ở câu 1 (`db.findUnit`) và câu 8 (`db.findActiveChildren`); hai lời gọi này được thay bằng **stub** để test quyết định đơn vị có tồn tại không, trạng thái gì, có bao nhiêu đơn vị con. *Đầu ra của đơn vị* là giá trị `return` ở câu 13 hoặc lỗi `throw` ở câu 3, 5, 7, 10; ngoài ra kiểm tra **tác dụng phụ** – câu 11 `db.moveChildren` (chuyển đơn vị con) và câu 12 `db.updateStatus` (đổi trạng thái) có được gọi, với tham số nào. Hai lời gọi ghi này cũng là stub (do `vi.mock` tự sinh, mặc định không làm gì) nên test chỉ cần kiểm tra chúng có được gọi hay không.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 2 `if (!unit)` | Đ | Stub `findUnit` → `undefined` | Câu 3: lỗi "Không tìm thấy đơn vị tổ chức"; `updateStatus` không được gọi | UT_03 |
| | S | Stub `findUnit` → đơn vị có | (đi tiếp câu 4) | UT_01, 02, 04–07 |
| Câu 4 `unit.status !== "active"` | Đ | Stub `findUnit` → đơn vị `status: "dissolved"` | Câu 5: lỗi "Đơn vị này không còn hoạt động"; `updateStatus` không được gọi | UT_04 |
| | S | Stub `findUnit` → đơn vị `status: "active"` | (đi tiếp câu 6) | UT_01, 02, 05, 06, 07 |
| Câu 6 `!body.decisionNo` (6a) | Đ | `body` không có `decisionNo` | Câu 7: lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định"; `updateStatus` không được gọi | UT_05 |
| Câu 6 `!body.effectiveOn` (6b) | Đ (6a S) | `body` có `decisionNo`, không có `effectiveOn` | Như câu 7 ở trên | UT_06 |
| | S (6a S) | `body` có đủ `decisionNo`, `effectiveOn` | (đi tiếp câu 8) | UT_01, 02, 07 |
| Câu 9 `children.length > 0` (9a) | S | Stub `findActiveChildren` → `[]` | Câu 11–13: `updateStatus(id, "dissolved")` được gọi; trả về "Giải thể đơn vị thành công" | UT_02 |
| Câu 9 `!body.newParentId` (9b) | Đ (9a Đ) | Stub `findActiveChildren` → 2 bộ môn; `body` không có `newParentId` | Câu 10: lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc"; `moveChildren`, `updateStatus` không được gọi | UT_07 |
| | S (9a Đ) | Stub `findActiveChildren` → 2 bộ môn; `newParentId` = Khoa TNN | Câu 11–13: `moveChildren(id, newParentId)`, `updateStatus(id, "dissolved")` được gọi; trả về "Giải thể đơn vị thành công" | UT_01 |

Bảy ca trên trùng với 7 ca hộp trắng WB_UC1.10_01–07 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Các ca UT_03–06 dừng trước câu 8 nên không cần stub `findActiveChildren`.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Đầu vào (tham số `id`, `body`) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.10_01 | WB_UC1.10_01 (P1) | `id` = `u-mt` (Khoa Môi trường); `body` = `{ decisionNo: "QD-01/2026", effectiveOn: "2026-06-01", newParentId: "u-tnn" }` | `findUnit` → Khoa Môi trường (`active`); `findActiveChildren` → `[bm-1, bm-2]` | Trả về `{ message: "Giải thể đơn vị thành công" }`; `moveChildren("u-mt", "u-tnn")`; `updateStatus("u-mt", "dissolved")` | Đạt |
| UT_UC1.10_02 | WB_UC1.10_02 (P1, 9a S) | `id` = `u-tud` (Bộ môn Tin học ứng dụng); `body` = `{ decisionNo: "QD-02/2026", effectiveOn: "2026-06-01" }` | `findUnit` → Bộ môn Tin học ứng dụng (`active`); `findActiveChildren` → `[]` | Trả về `{ message: "Giải thể đơn vị thành công" }`; `updateStatus("u-tud", "dissolved")` | Đạt |
| UT_UC1.10_03 | WB_UC1.10_03 (P2) | `id` = `id-khong-ton-tai`; `body` = `QD` (đủ quyết định) | `findUnit` → `undefined` | Lỗi "Không tìm thấy đơn vị tổ chức"; `updateStatus` không được gọi | Đạt |
| UT_UC1.10_04 | WB_UC1.10_04 (P3) | `id` = `u-tth` (Trung tâm Tin học); `body` = `QD` | `findUnit` → đơn vị `status: "dissolved"` | Lỗi "Đơn vị này không còn hoạt động"; `updateStatus` không được gọi | Đạt |
| UT_UC1.10_05 | WB_UC1.10_05 (P4, 6a Đ) | `id` = `u-tud`; `body` = `{ effectiveOn: "2026-06-01" }` | `findUnit` → Bộ môn Tin học ứng dụng (`active`) | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định"; `updateStatus` không được gọi | Đạt |
| UT_UC1.10_06 | WB_UC1.10_06 (P4, 6b Đ) | `id` = `u-tud`; `body` = `{ decisionNo: "QD-02/2026" }` | `findUnit` → Bộ môn Tin học ứng dụng (`active`) | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định"; `updateStatus` không được gọi | Đạt |
| UT_UC1.10_07 | WB_UC1.10_07 (P5) | `id` = `u-mt`; `body` = `QD` (không có `newParentId`) | `findUnit` → Khoa Môi trường (`active`); `findActiveChildren` → `[bm-1, bm-2]` | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc"; `moveChildren`, `updateStatus` không được gọi | Đạt |

**d) Mã kiểm thử**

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

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Đầu vào* và *Giá trị stub*: hằng `QD` khai báo một lần ở đầu khối `describe` là quyết định đầy đủ (6a Sai, 6b Sai), ca nào cần lật câu 6 thì tự viết `body` thiếu một trường; `givenUnits(...)` quy định `db.findUnit` trả về đơn vị nào (quyết định câu 2, 4); `vi.mocked(db.findActiveChildren).mockResolvedValue(...)` quy định số đơn vị con (quyết định 9a); có hay không `newParentId` trong `body` quyết định 9b.
- **Act** (thực hiện) ← tên đơn vị: gọi `await dissolveOrgUnit(id, body)`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: thông báo thành công kiểm tra bằng `expect(res).toEqual({ message: … })`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc ghi CSDL ở câu 11, 12 kiểm tra bằng `toHaveBeenCalledWith(...)` / `not.toHaveBeenCalled()`.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.10_01 | `givenUnits(KHOA_MT)` → câu 2, 4 Sai; `findActiveChildren` → 2 bộ môn → 9a Đúng; `body` = `{ ...QD, newParentId: KHOA_TNN.id }` → 6 Sai, 9b Sai | `dissolveOrgUnit(KHOA_MT.id, …)` | `res` đúng thông báo câu 13; `moveChildren` gọi với `(KHOA_MT.id, KHOA_TNN.id)` (câu 11); `updateStatus` gọi với `(KHOA_MT.id, "dissolved")` (câu 12) |
| UT_UC1.10_02 | `givenUnits(BM_TIN_UD)`; `findActiveChildren` → `[]` → 9a Sai | `dissolveOrgUnit(BM_TIN_UD.id, { decisionNo, effectiveOn })` | `res` đúng thông báo câu 13; `updateStatus` gọi với `(BM_TIN_UD.id, "dissolved")` |
| UT_UC1.10_03 | `givenUnits()` rỗng → `findUnit` trả `undefined` → câu 2 Đúng | `dissolveOrgUnit("id-khong-ton-tai", QD)` | `rejects.toThrow` đúng thông báo câu 3; `updateStatus` không được gọi |
| UT_UC1.10_04 | `givenUnits(TT_TIN_HOC)` (`dissolved`) → câu 4 Đúng | `dissolveOrgUnit(TT_TIN_HOC.id, QD)` | `rejects.toThrow` đúng thông báo câu 5; `updateStatus` không được gọi |
| UT_UC1.10_05 | `givenUnits(BM_TIN_UD)`; `body` thiếu `decisionNo` → 6a Đúng | `dissolveOrgUnit(BM_TIN_UD.id, { effectiveOn })` | `rejects.toThrow` đúng thông báo câu 7; `updateStatus` không được gọi |
| UT_UC1.10_06 | `givenUnits(BM_TIN_UD)`; `body` có `decisionNo`, thiếu `effectiveOn` → 6a Sai, 6b Đúng | `dissolveOrgUnit(BM_TIN_UD.id, { decisionNo })` | Như UT_UC1.10_05 |
| UT_UC1.10_07 | `givenUnits(KHOA_MT)`; `findActiveChildren` → 2 bộ môn → 9a Đúng; `body` = `QD` (không có `newParentId`) → 9b Đúng | `dissolveOrgUnit(KHOA_MT.id, QD)` | `rejects.toThrow` đúng thông báo câu 10; `moveChildren`, `updateStatus` không được gọi |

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

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm tham số `id`, `targetId` và **giá trị do CSDL trả về** ở câu 1, 4 (`db.findUnit`, cả hai câu dùng chung một stub nên `givenUnits(...)` phải liệt kê cả đơn vị bị sáp nhập lẫn đơn vị nhận) và câu 7 (`db.findEmployees`, danh sách nhân sự – **quyết định số lần lặp** của câu 8). *Đầu ra của đơn vị* là giá trị `return` ở câu 11 (`{ moved: số nhân sự đã chuyển }`) hoặc lỗi `throw` ở câu 3, 6; ngoài ra kiểm tra **tác dụng phụ**: câu 9 `db.moveEmployee` được gọi bao nhiêu lần, với nhân sự nào, và câu 10 `db.updateStatus(id, "merged")`.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 2 `!unit` (2a) | Đ | `id` không có trong `givenUnits` → `findUnit(id)` → `undefined` | Câu 3: lỗi "Đơn vị này không còn hoạt động" | UT_02 |
| Câu 2 `unit.status !== "active"` (2b) | Đ (2a S) | Stub `findUnit(id)` → đơn vị `status: "dissolved"` | Như câu 3 ở trên | UT_03 |
| | S | Stub `findUnit(id)` → đơn vị `active` | (đi tiếp câu 4) | UT_01, 04, 05, 06 |
| Câu 5 `!target` (5a) | Đ | `targetId` không có trong `givenUnits` → `findUnit(targetId)` → `undefined` | Câu 6: lỗi "Đơn vị nhận sáp nhập không hợp lệ"; `moveEmployee` không được gọi | UT_04 |
| Câu 5 `target.id === id` (5b) | Đ (5a S) | `targetId` = `id` | Như câu 6 ở trên | UT_05 |
| | S | Đơn vị nhận tồn tại, khác `id` | (đi tiếp câu 7) | UT_01, 06 |
| Câu 8 `for (emp of employees)` | Đ rồi S | Stub `findEmployees` → 2 nhân sự `CB2026011`, `CB2026013` | Câu 9: `moveEmployee` gọi cho từng nhân sự với `targetId`; câu 10, 11: `updateStatus(id, "merged")`, trả về `{ moved: 2 }` | UT_01 |
| | S ngay lần đầu | Stub `findEmployees` → `[]` | `moveEmployee` không được gọi; trả về `{ moved: 0 }`; `updateStatus(id, "merged")` | UT_06 |
| Câu 8 – số lần lặp m = 0, 1, 2, 3, 4, 5, 6 | 7 trường hợp vòng lặp (n = 5) | Stub `findEmployees` → `employeesOf(m)` | Trả về `{ moved: m }`; `moveEmployee` được gọi đúng m lần | UT_tcl0 … tcl(n+1) |
| *Không có trong mã* – đặc tả bước 5: đơn vị nhận phải đang hoạt động | – | `targetId` = Trung tâm Tin học (`dissolved`); `findEmployees` → 2 nhân sự | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | UT_07 |
| *Không có trong mã* – đặc tả bước 6: đơn vị con chuyển sang đơn vị nhận | – | Khoa Môi trường có 2 đơn vị con (stub `findActiveChildren`); `findEmployees` → `[]` | `moveChildren(id, targetId)` được gọi | UT_08 |

Sáu ca UT_01–06 trùng với 6 ca hộp trắng WB_UC1.12_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính; 7 ca vòng lặp cài đặt bảng mục h của phần hộp trắng. Kiểm thử hộp trắng chỉ thử được những gì **có** trong mã, nên không phát hiện được chỗ mã **thiếu** so với đặc tả; vì vậy thêm 2 ca UT_07, UT_08 lấy đầu ra mong đợi từ đặc tả UC 1.12 (bước 5, bước 6). Hai ca này dự kiến *không đạt* nếu mã thiếu xử lý – và thực tế đã không đạt (xem mục Lỗi phát hiện).

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng / nguồn | Đầu vào (tham số `id`, `targetId`) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.12_01 | WB_UC1.12_01 (P1) | `id` = `u-ptb` (Phòng Thiết bị), `targetId` = `u-phc` (Phòng Hành chính) | `findUnit` → Phòng Thiết bị, Phòng Hành chính (`active`); `findEmployees` → `[CB2026011, CB2026013]` | Trả về `{ moved: 2 }`; `moveEmployee("CB2026011", "u-phc")`, `moveEmployee("CB2026013", "u-phc")`; `updateStatus("u-ptb", "merged")` | Đạt |
| UT_UC1.12_02 | WB_UC1.12_02 (P2, 2a Đ) | `id` = `id-khong-ton-tai`, `targetId` = `u-phc` | `findUnit` → chỉ có Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đạt |
| UT_UC1.12_03 | WB_UC1.12_03 (P2, 2b Đ) | `id` = `u-tth` (Trung tâm Tin học), `targetId` = `u-phc` | `findUnit` → Trung tâm Tin học (`dissolved`), Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đạt |
| UT_UC1.12_04 | WB_UC1.12_04 (P3, 5a Đ) | `id` = `u-ptb`, `targetId` = `id-khong-ton-tai` | `findUnit` → chỉ có Phòng Thiết bị | Lỗi "Đơn vị nhận sáp nhập không hợp lệ"; `moveEmployee` không được gọi | Đạt |
| UT_UC1.12_05 | WB_UC1.12_05 (P3, 5b Đ) | `id` = `targetId` = `u-ptb` | `findUnit` → Phòng Thiết bị | Lỗi "Đơn vị nhận sáp nhập không hợp lệ"; `moveEmployee` không được gọi | Đạt |
| UT_UC1.12_06 | WB_UC1.12_06 (P4) | `id` = `u-pqt` (Phòng Quản trị), `targetId` = `u-phc` | `findUnit` → Phòng Quản trị, Phòng Hành chính; `findEmployees` → `[]` | Trả về `{ moved: 0 }`; `moveEmployee` không được gọi; `updateStatus("u-pqt", "merged")` | Đạt |
| UT_UC1.12_07 | Đặc tả UC 1.12, bước 5 | `id` = `u-ptb`, `targetId` = `u-tth` (Trung tâm Tin học) | `findUnit` → Phòng Thiết bị, Trung tâm Tin học (`dissolved`); `findEmployees` → 2 nhân sự | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | **Không đạt** – `promise resolved "{ moved: 2 }" instead of rejecting` |
| UT_UC1.12_08 | Đặc tả UC 1.12, bước 6 | `id` = `u-mt` (Khoa Môi trường), `targetId` = `u-tnn` (Khoa TNN) | `findUnit` → Khoa Môi trường, Khoa TNN; `findActiveChildren` → `[bm-1, bm-2]`; `findEmployees` → `[]` | `moveChildren("u-mt", "u-tnn")` được gọi | **Không đạt** – `expected "moveChildren" to be called with arguments: [ 'u-mt', 'u-tnn' ]` |
| UT_UC1.12_tcl0 | tcl0 | `id` = `u-ptb`, `targetId` = `u-phc` | `findEmployees` → `employeesOf(0)` (0 nhân sự) | `{ moved: 0 }`; `moveEmployee` gọi 0 lần | Đạt |
| UT_UC1.12_tcl1 | tcl1 | như trên | `employeesOf(1)` | `{ moved: 1 }`; gọi 1 lần | Đạt |
| UT_UC1.12_tcl2 | tcl2 | như trên | `employeesOf(2)` | `{ moved: 2 }`; gọi 2 lần | Đạt |
| UT_UC1.12_tclk | tclk (k = 3) | như trên | `employeesOf(3)` | `{ moved: 3 }`; gọi 3 lần | Đạt |
| UT_UC1.12_tcl(n-1) | tcl(n−1) | như trên | `employeesOf(4)` | `{ moved: 4 }`; gọi 4 lần | Đạt |
| UT_UC1.12_tcln | tcln (n = 5) | như trên | `employeesOf(5)` | `{ moved: 5 }`; gọi 5 lần | Đạt |
| UT_UC1.12_tcl(n+1) | tcl(n+1) | như trên | `employeesOf(6)` | `{ moved: 6 }`; gọi 6 lần | Đạt |

**d) Mã kiểm thử**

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

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Đầu vào* và *Giá trị stub*: `givenUnits(...)` liệt kê các đơn vị "có trong CSDL" – vì câu 1 và câu 4 cùng gọi `db.findUnit`, muốn câu 2 Sai và câu 5 Sai phải đưa **cả** đơn vị bị sáp nhập lẫn đơn vị nhận vào danh sách; bỏ bớt một đơn vị khỏi danh sách là cách tạo 2a Đúng hoặc 5a Đúng. `vi.mocked(db.findEmployees).mockResolvedValue(...)` quy định danh sách nhân sự, tức số lần lặp của câu 8; `employeesOf(n)` tạo nhanh n nhân sự.
- **Act** (thực hiện) ← tên đơn vị: gọi `await mergeOrgUnit(id, targetId)`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: giá trị trả về kiểm tra bằng `expect(res).toEqual({ moved: … })`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; số lần chạy thân vòng lặp kiểm tra bằng `toHaveBeenCalledTimes(n)` hoặc `toHaveBeenCalledWith(<mã nhân sự>, targetId)` cho từng nhân sự; câu 10 kiểm tra bằng `updateStatus` `toHaveBeenCalledWith(id, "merged")`. Với 2 ca theo đặc tả, đối số thứ hai của `expect(…, "<thông điệp>")` ghi bước đặc tả bị vi phạm để khi không đạt, báo cáo của Vitest chỉ ra ngay nguyên nhân.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.12_01 | `givenUnits(P_THIET_BI, P_HANH_CHINH)` → câu 2, 5 Sai; `findEmployees` → 2 nhân sự → câu 8 lặp 2 lần | `mergeOrgUnit(P_THIET_BI.id, P_HANH_CHINH.id)` | `res` là `{ moved: 2 }`; `moveEmployee` gọi với từng mã nhân sự và `P_HANH_CHINH.id` (câu 9); `updateStatus` gọi với `(P_THIET_BI.id, "merged")` (câu 10) |
| UT_UC1.12_02 | `givenUnits(P_HANH_CHINH)` – không có đơn vị `id` → 2a Đúng | `mergeOrgUnit("id-khong-ton-tai", P_HANH_CHINH.id)` | `rejects.toThrow` đúng thông báo câu 3 |
| UT_UC1.12_03 | `givenUnits(TT_TIN_HOC, P_HANH_CHINH)` (`dissolved`) → 2a Sai, 2b Đúng | `mergeOrgUnit(TT_TIN_HOC.id, P_HANH_CHINH.id)` | Như UT_UC1.12_02 |
| UT_UC1.12_04 | `givenUnits(P_THIET_BI)` – không có đơn vị nhận → 5a Đúng | `mergeOrgUnit(P_THIET_BI.id, "id-khong-ton-tai")` | `rejects.toThrow` đúng thông báo câu 6; `moveEmployee` không được gọi |
| UT_UC1.12_05 | `givenUnits(P_THIET_BI)`; `targetId` = `id` → 5a Sai, 5b Đúng | `mergeOrgUnit(P_THIET_BI.id, P_THIET_BI.id)` | Như UT_UC1.12_04 |
| UT_UC1.12_06 | `givenUnits(P_QUAN_TRI, P_HANH_CHINH)`; `findEmployees` → `[]` → câu 8 Sai ngay | `mergeOrgUnit(P_QUAN_TRI.id, P_HANH_CHINH.id)` | `res` là `{ moved: 0 }`; `moveEmployee` không được gọi; `updateStatus` gọi với `(P_QUAN_TRI.id, "merged")` |
| UT_UC1.12_07 | `givenUnits(P_THIET_BI, TT_TIN_HOC)` – đơn vị nhận đã giải thể; `findEmployees` → `employeesOf(2)` để nếu mã cho sáp nhập thì kết quả `{ moved: 2 }` hiện rõ trong báo cáo | `mergeOrgUnit(P_THIET_BI.id, TT_TIN_HOC.id)` | `rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ")` theo đặc tả bước 5 |
| UT_UC1.12_08 | `givenUnits(KHOA_MT, KHOA_TNN)`; `findActiveChildren` → 2 bộ môn; `findEmployees` → `[]` (chỉ xét đơn vị con) | `mergeOrgUnit(KHOA_MT.id, KHOA_TNN.id)` | `moveChildren` gọi với `(KHOA_MT.id, KHOA_TNN.id)` theo đặc tả bước 6 |
| UT_UC1.12_tcl… (7 test) | `givenUnits(P_THIET_BI, P_HANH_CHINH)`; `findEmployees` → `employeesOf(n)` → câu 8 lặp đúng n lần | `mergeOrgUnit(P_THIET_BI.id, P_HANH_CHINH.id)` | `res` là `{ moved: n }`; `moveEmployee` `toHaveBeenCalledTimes(n)` |

*Cách `test.each` sinh 7 test vòng lặp:* bảng 7 trường hợp ở mục h phần hộp trắng được chép thành mảng 7 phần tử `[tên trường hợp, n]`. `test.each(mảng)(tên, hàm)` chạy hàm test một lần cho **mỗi phần tử**, truyền phần tử đó làm tham số `(_, n)` (`_` là tên trường hợp, chỉ dùng để đặt tên nên bỏ qua). Trong tên test, `%s` được thay bằng phần tử thứ nhất và `%i` bằng số nguyên n, nên phần tử `["tcl0", 0]` sinh test `UT_UC1.12_tcl0 Test_MergeOrgUnit_VongLap_0_NhanSu`, phần tử `["tcl(n+1)", 6]` sinh test `UT_UC1.12_tcl(n+1) Test_MergeOrgUnit_VongLap_6_NhanSu`… Kết quả là **7 test riêng biệt**, có tên riêng, chạy và báo kết quả độc lập (một trường hợp không đạt không làm dừng các trường hợp khác), trong khi phần thân test chỉ viết một lần.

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
