**Nguyễn Hải Ninh – 2351170609**

**Phân hệ: Cơ cấu Tổ chức, Bổ nhiệm & Bãi nhiệm**

**Kiểm thử đơn vị (Unit testing)**

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* `createOrgUnit()` (UC 1.8), `dissolveOrgUnit()` (UC 1.10), `mergeOrgUnit()` (UC 1.12) trong `src/org-units/org-units.service.ts`. Lớp truy cập CSDL `src/org-units/db.ts` được thay bằng stub. Tệp kiểm thử: `tests/org-units.test.ts`.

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
const KHOA_CO_KHI = { id: "u-ck", unitCode: "CK", status: "active" };
const KHOA_DDT = { id: "u-ddt", unitCode: "DDT", status: "active" };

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

- Các hằng `KHOA_CNTT`, `TT_TIN_HOC`… là dữ liệu mẫu, khớp với dữ liệu của bảng ca kiểm thử hộp đen và phần hộp trắng (`status: "dissolved"` là đơn vị đã giải thể).
- `givenUnits(...)` dựng "CSDL giả": `db.findUnit(id)` trả về đơn vị có trong danh sách, không có thì trả về `undefined`.
- `employeesOf(n)` tạo danh sách `n` nhân sự, dùng cho kiểm thử vòng lặp.

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.8: TẠO MỚI ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `createOrgUnit(data)`; mã kiểm thử nằm trong khối `describe("createOrgUnit …")`.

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
| Câu 1 `if (data.parentId)` | Đ | `data.parentId` có giá trị | (đi tiếp câu 2) | UT_01, 03, 04, 05, 06 |
| | S | Không có `parentId` | `db.findUnit` **không** được gọi | UT_02 |
| Câu 3 `!parent` (3a) | Đ | Stub `findUnit` → `undefined` | Câu 4: lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động"; `insertUnit` không được gọi | UT_03 |
| Câu 3 `parent.status !== "active"` (3b) | Đ | Stub `findUnit` → đơn vị có `status: "dissolved"` / `"merged"` | Như câu 4 ở trên | UT_04, 05 |
| | S | Stub `findUnit` → đơn vị `status: "active"` | (đi tiếp câu 5) | UT_01, 06 |
| Câu 6 `if (existing)` | Đ | Stub `findUnitByCode` → đơn vị đã có | Câu 7: lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; `insertUnit` không được gọi | UT_06 |
| | S | Stub `findUnitByCode` → `undefined` | Câu 8, 9: `insertUnit` được gọi với đúng `data`; trả về đơn vị mới | UT_01, 02 |

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.8 (cột *Dữ liệu kiểm thử*); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.8_01–05). Mỗi ca hộp đen được chuyển thành tham số `data` và giá trị stub tương ứng: đơn vị cha → `parentId` + giá trị `findUnit` trả về; "mã đã có trong CSDL" → giá trị `findUnitByCode` trả về. Các ràng buộc về định dạng và độ dài (X2–X7) không nằm trong hàm `createOrgUnit` (được kiểm tra ở biểu mẫu) nên các ca hộp đen TC_UC1.8_04–14 không có ca đơn vị tương ứng ở đây. Nhánh "không có `parentId`" và "đơn vị cha không tồn tại" không xảy ra được từ giao diện (luôn chọn đơn vị cha có trên cây) nên không có ca hộp đen; dữ liệu của hai ca này **bổ sung từ hộp trắng** để đủ C1, C2, C3.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số `data`) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.8_01 | WB_UC1.8_01 (P1) | TC_UC1.8_28 | `parentId` = `u-cntt` (Khoa CNTT), `unitCode` = `PTN-MANG`, `unitName` = `Phòng thí nghiệm Mạng`, `unitType` = `Phòng thí nghiệm`, `isLeaf` = `true` | `findUnit` → Khoa CNTT (`active`); `findUnitByCode` → `undefined`; `insertUnit` → đơn vị mới | Trả về đơn vị có `parentId` = `u-cntt`; `insertUnit` được gọi với đúng `data` | Đạt |
| UT_UC1.8_02 | WB_UC1.8_02 (P2) | – (bổ sung từ hộp trắng) | Không có `parentId`, `unitCode` = `TT-DBCL`, `unitName` = `Trung tâm Đảm bảo chất lượng` | `findUnitByCode` → `undefined`; `insertUnit` → đơn vị mới | Trả về đơn vị có `unitCode` = `TT-DBCL`; `findUnit` không được gọi | Đạt |
| UT_UC1.8_03 | WB_UC1.8_03 (P3, 3a Đ) | – (bổ sung từ hộp trắng) | `parentId` = `id-khong-ton-tai`, `unitCode` = `KT`, `unitName` = `Khoa Kinh tế` | `findUnit` → `undefined` | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động"; `insertUnit` không được gọi | Đạt |
| UT_UC1.8_04 | WB_UC1.8_04 (P3, 3b Đ) | TC_UC1.8_01 | `parentId` = `u-tth` (Trung tâm Tin học), `unitCode` = `KT`, `unitName` = `Khoa Kinh tế` | `findUnit` → đơn vị `status: "dissolved"` | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động"; `insertUnit` không được gọi | Đạt |
| UT_UC1.8_05 | WB_UC1.8_04 (P3, 3b Đ) | TC_UC1.8_02 | `parentId` = `u-pqt-sn` (Phòng Quản trị), `unitCode` = `KT`, `unitName` = `Khoa Kinh tế` | `findUnit` → đơn vị `status: "merged"` | Như UT_UC1.8_04 | Đạt |
| UT_UC1.8_06 | WB_UC1.8_05 (6 Đ) | TC_UC1.8_15 | `parentId` = `u-tlu` (Trường Đại học Thủy Lợi), `unitCode` = `CNTT`, `unitName` = `Khoa Kinh tế` | `findUnit` → Trường (`active`); `findUnitByCode` → Khoa CNTT | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; `insertUnit` không được gọi | Đạt |

Sáu ca trên phủ đủ C1, C2, C3 = 100%: mọi câu lệnh 1–9 đều chạy; câu 1, 3 (cả 3a, 3b) và 6 đều nhận cả Đ và S (bảng trên). Đường đi của UT_UC1.8_06 là 1, 2, 3, 5, 6, 7 (có đơn vị cha, mã trùng) – khác đường 1, 5, 6, 7 của WB_UC1.8_05 nhưng cũng cho câu 6 nhận giá trị Đúng; không ca đơn vị nào đi đúng đường 1, 5, 6, 7.

**d) Mã kiểm thử**

```ts
describe("createOrgUnit – UC 1.8 Tạo mới đơn vị tổ chức", () => {
  // Đơn vị cha lấy từ dữ liệu chuẩn của bảng ca kiểm thử hộp đen UC 1.8
  const TRUONG_TLU = { id: "u-tlu", unitCode: "TLU", status: "active" };
  const P_QUAN_TRI_SN = { id: "u-pqt-sn", unitCode: "PQT-SN", status: "merged" };

  test("UT_UC1.8_01 Test_CreateOrgUnit_DonViConCuaKhoaDangHoatDong_TaoThanhCong", async () => {
    // Dữ liệu: TC_UC1.8_28
    const data = { parentId: KHOA_CNTT.id, unitCode: "PTN-MANG", unitName: "Phòng thí nghiệm Mạng", unitType: "Phòng thí nghiệm", isLeaf: true };
    givenUnits(KHOA_CNTT);
    vi.mocked(db.findUnitByCode).mockResolvedValue(undefined);
    vi.mocked(db.insertUnit).mockResolvedValue({ id: "u-ptn-mang", ...data, status: "active" });

    const unit = await createOrgUnit(data);

    expect(unit.parentId, "đơn vị mới phải thuộc Khoa CNTT").toBe(KHOA_CNTT.id);
    expect(db.insertUnit).toHaveBeenCalledWith(data);
  });

  test("UT_UC1.8_02 Test_CreateOrgUnit_KhongCoDonViCha_TaoDonViGoc", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.8_02): giao diện luôn gửi đơn vị cha
    const data = { unitCode: "TT-DBCL", unitName: "Trung tâm Đảm bảo chất lượng" };
    vi.mocked(db.findUnitByCode).mockResolvedValue(undefined);
    vi.mocked(db.insertUnit).mockResolvedValue({ id: "u-dbcl", ...data, status: "active" });

    const unit = await createOrgUnit(data);

    expect(unit.unitCode).toBe("TT-DBCL");
    expect(db.findUnit, "không có parentId thì không tra cứu đơn vị cha").not.toHaveBeenCalled();
  });

  test("UT_UC1.8_03 Test_CreateOrgUnit_DonViChaKhongTonTai_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.8_03)
    givenUnits();

    await expect(createOrgUnit({ parentId: "id-khong-ton-tai", unitCode: "KT", unitName: "Khoa Kinh tế" }))
      .rejects.toThrow("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động");
    expect(db.insertUnit).not.toHaveBeenCalled();
  });

  test("UT_UC1.8_04 Test_CreateOrgUnit_DonViChaDaGiaiThe_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.8_01
    givenUnits(TT_TIN_HOC);

    await expect(createOrgUnit({ parentId: TT_TIN_HOC.id, unitCode: "KT", unitName: "Khoa Kinh tế" }))
      .rejects.toThrow("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động");
    expect(db.insertUnit).not.toHaveBeenCalled();
  });

  test("UT_UC1.8_05 Test_CreateOrgUnit_DonViChaDaSapNhap_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.8_02
    givenUnits(P_QUAN_TRI_SN);

    await expect(createOrgUnit({ parentId: P_QUAN_TRI_SN.id, unitCode: "KT", unitName: "Khoa Kinh tế" }))
      .rejects.toThrow("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động");
    expect(db.insertUnit).not.toHaveBeenCalled();
  });

  test("UT_UC1.8_06 Test_CreateOrgUnit_TrungMaDonVi_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.8_15
    givenUnits(TRUONG_TLU);
    vi.mocked(db.findUnitByCode).mockResolvedValue(KHOA_CNTT);

    await expect(createOrgUnit({ parentId: TRUONG_TLU.id, unitCode: "CNTT", unitName: "Khoa Kinh tế" }))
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
| UT_UC1.8_01 | `data` lấy từ TC_UC1.8_28, có `parentId: KHOA_CNTT.id`; `givenUnits(KHOA_CNTT)` → câu 3 Sai; `findUnitByCode` → `undefined` → câu 6 Sai | `createOrgUnit(data)` | `unit.parentId` là `KHOA_CNTT.id`; `insertUnit` được gọi với `data` (câu 8 đã chạy) |
| UT_UC1.8_02 | `data` không có `parentId` → câu 1 Sai; `findUnitByCode` → `undefined` | `createOrgUnit(data)` | `unit.unitCode` là `TT-DBCL`; `findUnit` không được gọi (chứng minh đã bỏ qua câu 2) |
| UT_UC1.8_03 | `givenUnits()` rỗng → `findUnit` trả `undefined` → 3a Đúng | `createOrgUnit({ parentId: "id-khong-ton-tai", … })` | `rejects.toThrow` đúng thông báo câu 4; `insertUnit` không được gọi |
| UT_UC1.8_04 | Dữ liệu TC_UC1.8_01: `givenUnits(TT_TIN_HOC)` (`dissolved`) → 3a Sai, 3b Đúng | `createOrgUnit({ parentId: TT_TIN_HOC.id, … })` | Như UT_UC1.8_03 |
| UT_UC1.8_05 | Dữ liệu TC_UC1.8_02: `givenUnits(P_QUAN_TRI_SN)` (`merged`) → 3a Sai, 3b Đúng | `createOrgUnit({ parentId: P_QUAN_TRI_SN.id, … })` | Như UT_UC1.8_03 |
| UT_UC1.8_06 | Dữ liệu TC_UC1.8_15: `givenUnits(TRUONG_TLU)` → câu 3 Sai; `findUnitByCode` → `KHOA_CNTT` → câu 6 Đúng | `createOrgUnit({ parentId: TRUONG_TLU.id, unitCode: "CNTT", … })` | `rejects.toThrow` đúng thông báo câu 7; `insertUnit` không được gọi |


---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.10: GIẢI THỂ ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `dissolveOrgUnit(id, body)`; mã kiểm thử nằm trong khối `describe("dissolveOrgUnit …")`.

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

*Thông báo mong đợi:* thông báo lỗi trong cột *Đầu ra mong đợi* là thông báo **của máy chủ** theo RB7 của đặc tả UC 1.10 (ví dụ UT_UC1.10_05, 06 mong đợi "Vui lòng nhập số và ngày hiệu lực của quyết định"), không phải thông báo giao diện của ca hộp đen tương ứng ("Số quyết định không được để trống", "Ngày hiệu lực không được để trống") – thông báo giao diện do biểu mẫu hiển thị trước khi gọi hàm.

*Phạm vi đơn vị:* theo RB7, hàm `dissolveOrgUnit` chỉ chuyển đơn vị con (câu 11) và đổi trạng thái đơn vị (câu 12). Việc cập nhật hợp đồng ("Hết hiệu lực", "Chưa hợp đồng"), trạng thái làm việc ("Đang chờ xét") và xóa liên kết đơn vị công tác của nhân sự do hàm khác của phân hệ Hồ sơ nhân sự đảm nhận, nằm ngoài đơn vị kiểm thử, nên các ca thành công (UT_UC1.10_01, 02) **không** kiểm tra phần nhân sự / hợp đồng trong đầu ra của TC_UC1.10_22, 36.

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.10 (cột *Dữ liệu kiểm thử* và bộ D: Số quyết định `1250/QĐ-ĐHTL-TCCB-GT-2026`, Ngày hiệu lực `14/02/2026`); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.10_01–07). Mỗi ca hộp đen được chuyển thành tham số và giá trị stub: đơn vị được chọn → `id` + giá trị `findUnit` trả về; Số quyết định, Ngày hiệu lực → `body.decisionNo`, `body.effectiveOn` (để trống thì bỏ khỏi `body`); đơn vị con trực thuộc → giá trị `findActiveChildren` trả về; Đơn vị cha mới → `body.newParentId`. Hàm `dissolveOrgUnit` chỉ kiểm tra *có hay không* Số quyết định và Ngày hiệu lực, còn loại ký tự, độ dài, định dạng ngày (X2–X4), File, Lý do (X5, X6), danh sách Đơn vị cha mới (X8-R2) và chức vụ quản lý (X1-N3) được kiểm tra ở biểu mẫu / lớp nghiệp vụ trước khi gọi hàm, nên các ca hộp đen TC_UC1.10_05–07, 09–16, 18–21, 23–35 không có ca đơn vị tương ứng ở đây; TC_UC1.10_03 (nhấn "Hủy") không gọi hàm; TC_UC1.10_02 (đơn vị đã sáp nhập) đi cùng nhánh câu 4 Đúng với TC_UC1.10_01 nên không thêm ca. Ca "đơn vị không tồn tại" không xảy ra được từ giao diện (chỉ chọn được đơn vị có trên cây) nên không có ca hộp đen; dữ liệu ca này **bổ sung từ hộp trắng** để đủ C1, C2, C3.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số `id`, `body`) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.10_01 | WB_UC1.10_01 (P1) | TC_UC1.10_36 | `id` = `u-mt` (Khoa Môi trường); `body` = `{ ...QD, newParentId: "u-tnn" }` (Khoa Kỹ thuật tài nguyên nước) | `findUnit` → Khoa Môi trường (`active`); `findActiveChildren` → `[bm-1, bm-2]` | Trả về `{ message: "Giải thể đơn vị thành công" }`; `moveChildren("u-mt", "u-tnn")`; `updateStatus("u-mt", "dissolved")` | Đạt |
| UT_UC1.10_02 | WB_UC1.10_02 (P1, 9a S) | TC_UC1.10_22 | `id` = `u-tud` (Bộ môn Tin học ứng dụng); `body` = `QD` | `findUnit` → Bộ môn Tin học ứng dụng (`active`); `findActiveChildren` → `[]` | Trả về `{ message: "Giải thể đơn vị thành công" }`; `updateStatus("u-tud", "dissolved")` (không kiểm tra cập nhật nhân sự / hợp đồng – ngoài đơn vị) | Đạt |
| UT_UC1.10_03 | WB_UC1.10_03 (P2) | – (bổ sung từ hộp trắng) | `id` = `id-khong-ton-tai`; `body` = `QD` | `findUnit` → `undefined` | Lỗi "Không tìm thấy đơn vị tổ chức"; `updateStatus` không được gọi | Đạt |
| UT_UC1.10_04 | WB_UC1.10_04 (P3) | TC_UC1.10_01 | `id` = `u-tth` (Trung tâm Tin học); `body` = `QD` | `findUnit` → đơn vị `status: "dissolved"` | Lỗi "Đơn vị này không còn hoạt động"; `updateStatus` không được gọi | Đạt |
| UT_UC1.10_05 | WB_UC1.10_05 (P4, 6a Đ) | TC_UC1.10_08 | `id` = `u-tud`; `body` = `{ effectiveOn: "14/02/2026" }` (Số quyết định để trống) | `findUnit` → Bộ môn Tin học ứng dụng (`active`) | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định"; `updateStatus` không được gọi | Đạt |
| UT_UC1.10_06 | WB_UC1.10_06 (P4, 6b Đ) | TC_UC1.10_04 | `id` = `u-tud`; `body` = `{ decisionNo: "1250/QĐ-ĐHTL-TCCB-GT-2026" }` (Ngày hiệu lực để trống) | `findUnit` → Bộ môn Tin học ứng dụng (`active`) | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định"; `updateStatus` không được gọi | Đạt |
| UT_UC1.10_07 | WB_UC1.10_07 (P5) | TC_UC1.10_17 | `id` = `u-mt`; `body` = `QD` (không có `newParentId`) | `findUnit` → Khoa Môi trường (`active`); `findActiveChildren` → `[bm-1, bm-2]` | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc"; `moveChildren`, `updateStatus` không được gọi | Đạt |

**d) Mã kiểm thử**

```ts
describe("dissolveOrgUnit – UC 1.10 Giải thể đơn vị tổ chức", () => {
  // Quyết định đầy đủ lấy từ bộ D của bảng ca kiểm thử hộp đen UC 1.10
  const QD = { decisionNo: "1250/QĐ-ĐHTL-TCCB-GT-2026", effectiveOn: "14/02/2026" };

  test("UT_UC1.10_01 Test_DissolveOrgUnit_CoDonViConVaChonDonViMoi_GiaiTheThanhCong", async () => {
    // Dữ liệu: TC_UC1.10_36
    givenUnits(KHOA_MT);
    vi.mocked(db.findActiveChildren).mockResolvedValue([{ id: "bm-1" }, { id: "bm-2" }]);

    const res = await dissolveOrgUnit(KHOA_MT.id, { ...QD, newParentId: KHOA_TNN.id });

    expect(res).toEqual({ message: "Giải thể đơn vị thành công" });
    expect(db.moveChildren).toHaveBeenCalledWith(KHOA_MT.id, KHOA_TNN.id);
    expect(db.updateStatus).toHaveBeenCalledWith(KHOA_MT.id, "dissolved");
  });

  test("UT_UC1.10_02 Test_DissolveOrgUnit_KhongCoDonViCon_GiaiTheThanhCong", async () => {
    // Dữ liệu: TC_UC1.10_22
    givenUnits(BM_TIN_UD);
    vi.mocked(db.findActiveChildren).mockResolvedValue([]);

    const res = await dissolveOrgUnit(BM_TIN_UD.id, QD);

    expect(res).toEqual({ message: "Giải thể đơn vị thành công" });
    expect(db.updateStatus).toHaveBeenCalledWith(BM_TIN_UD.id, "dissolved");
  });

  test("UT_UC1.10_03 Test_DissolveOrgUnit_KhongTimThayDonVi_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.10_03): giao diện chỉ chọn được đơn vị có trên cây
    givenUnits();

    await expect(dissolveOrgUnit("id-khong-ton-tai", QD)).rejects.toThrow("Không tìm thấy đơn vị tổ chức");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.10_04 Test_DissolveOrgUnit_DonViDaGiaiThe_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.10_01
    givenUnits(TT_TIN_HOC);

    await expect(dissolveOrgUnit(TT_TIN_HOC.id, QD)).rejects.toThrow("Đơn vị này không còn hoạt động");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.10_05 Test_DissolveOrgUnit_ThieuSoQuyetDinh_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.10_08 (Số quyết định để trống)
    givenUnits(BM_TIN_UD);

    await expect(dissolveOrgUnit(BM_TIN_UD.id, { effectiveOn: QD.effectiveOn }))
      .rejects.toThrow("Vui lòng nhập số và ngày hiệu lực của quyết định");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.10_06 Test_DissolveOrgUnit_ThieuNgayHieuLuc_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.10_04 (Ngày hiệu lực để trống)
    givenUnits(BM_TIN_UD);

    await expect(dissolveOrgUnit(BM_TIN_UD.id, { decisionNo: QD.decisionNo }))
      .rejects.toThrow("Vui lòng nhập số và ngày hiệu lực của quyết định");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.10_07 Test_DissolveOrgUnit_CoDonViConNhungChuaChonDonViMoi_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.10_17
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

- **Arrange** (chuẩn bị) ← cột *Đầu vào* và *Giá trị stub*: hằng `QD` khai báo một lần ở đầu khối `describe` là quyết định đầy đủ lấy từ bộ D của bảng ca hộp đen (6a Sai, 6b Sai), ca nào cần lật câu 6 thì tự viết `body` thiếu một trường như ca hộp đen tương ứng; `givenUnits(...)` quy định `db.findUnit` trả về đơn vị nào (quyết định câu 2, 4); `vi.mocked(db.findActiveChildren).mockResolvedValue(...)` quy định số đơn vị con (quyết định 9a); có hay không `newParentId` trong `body` quyết định 9b.
- **Act** (thực hiện) ← tên đơn vị: gọi `await dissolveOrgUnit(id, body)`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: thông báo thành công kiểm tra bằng `expect(res).toEqual({ message: … })`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc ghi CSDL ở câu 11, 12 kiểm tra bằng `toHaveBeenCalledWith(...)` / `not.toHaveBeenCalled()`.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.10_01 | Dữ liệu TC_UC1.10_36: `givenUnits(KHOA_MT)` → câu 2, 4 Sai; `findActiveChildren` → 2 bộ môn → 9a Đúng; `body` = `{ ...QD, newParentId: KHOA_TNN.id }` → 6 Sai, 9b Sai | `dissolveOrgUnit(KHOA_MT.id, …)` | `res` đúng thông báo câu 13; `moveChildren` gọi với `(KHOA_MT.id, KHOA_TNN.id)` (câu 11); `updateStatus` gọi với `(KHOA_MT.id, "dissolved")` (câu 12) |
| UT_UC1.10_02 | Dữ liệu TC_UC1.10_22: `givenUnits(BM_TIN_UD)`; `findActiveChildren` → `[]` → 9a Sai | `dissolveOrgUnit(BM_TIN_UD.id, QD)` | `res` đúng thông báo câu 13; `updateStatus` gọi với `(BM_TIN_UD.id, "dissolved")` |
| UT_UC1.10_03 | `givenUnits()` rỗng → `findUnit` trả `undefined` → câu 2 Đúng | `dissolveOrgUnit("id-khong-ton-tai", QD)` | `rejects.toThrow` đúng thông báo câu 3; `updateStatus` không được gọi |
| UT_UC1.10_04 | Dữ liệu TC_UC1.10_01: `givenUnits(TT_TIN_HOC)` (`dissolved`) → câu 4 Đúng | `dissolveOrgUnit(TT_TIN_HOC.id, QD)` | `rejects.toThrow` đúng thông báo câu 5; `updateStatus` không được gọi |
| UT_UC1.10_05 | Dữ liệu TC_UC1.10_08: `givenUnits(BM_TIN_UD)`; `body` thiếu `decisionNo` → 6a Đúng | `dissolveOrgUnit(BM_TIN_UD.id, { effectiveOn })` | `rejects.toThrow` đúng thông báo câu 7; `updateStatus` không được gọi |
| UT_UC1.10_06 | Dữ liệu TC_UC1.10_04: `givenUnits(BM_TIN_UD)`; `body` có `decisionNo`, thiếu `effectiveOn` → 6a Sai, 6b Đúng | `dissolveOrgUnit(BM_TIN_UD.id, { decisionNo })` | Như UT_UC1.10_05 |
| UT_UC1.10_07 | Dữ liệu TC_UC1.10_17: `givenUnits(KHOA_MT)`; `findActiveChildren` → 2 bộ môn → 9a Đúng; `body` = `QD` (không có `newParentId`) → 9b Đúng | `dissolveOrgUnit(KHOA_MT.id, QD)` | `rejects.toThrow` đúng thông báo câu 10; `moveChildren`, `updateStatus` không được gọi |

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.12: SÁP NHẬP ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `mergeOrgUnit(id, targetId)`; mã kiểm thử nằm trong khối `describe("mergeOrgUnit …")`.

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
| Câu 8 `for (emp of employees)` | Đ rồi S | Stub `findEmployees` → 2 nhân sự `CB2026011`, `CB2026013` (`NS_P_THIET_BI`) | Câu 9: `moveEmployee` gọi cho từng nhân sự với `targetId`; câu 10, 11: `updateStatus(id, "merged")`, trả về `{ moved: 2 }` | UT_01 |
| | S ngay lần đầu | Stub `findEmployees` → `[]` | `moveEmployee` không được gọi; trả về `{ moved: 0 }`; `updateStatus(id, "merged")` | UT_06 |
| Câu 8 – số lần lặp m = 0, 1, 2, 3, 4, 5, 6 | 7 trường hợp vòng lặp (n = 5) | Stub `findEmployees` → `employeesOf(m)` | Trả về `{ moved: m }`; `moveEmployee` được gọi đúng m lần | UT_tcl0 … tcl(n+1) |
| *Không có trong mã* – đặc tả RB7: đơn vị nhận phải đang hoạt động | – | `targetId` = Trung tâm Tin học (`dissolved`); `findEmployees` → 2 nhân sự | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | UT_07 |
| *Không có trong mã* – đặc tả RB5, RB7: đơn vị con chuyển sang đơn vị nhận | – | Khoa Cơ khí có 2 đơn vị con (stub `findActiveChildren`); `findEmployees` → `[]` | `moveChildren(id, targetId)` được gọi | UT_08 |

Sáu ca UT_01–06 trùng với 6 ca hộp trắng WB_UC1.12_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính; 7 ca vòng lặp cài đặt bảng mục g của phần hộp trắng. Kiểm thử hộp trắng chỉ thử được những gì **có** trong mã, nên không phát hiện được chỗ mã **thiếu** so với đặc tả; vì vậy thêm 2 ca UT_07, UT_08 lấy đầu ra mong đợi từ đặc tả UC 1.12 (RB5, RB7). Hai ca này dự kiến *không đạt* nếu mã thiếu xử lý – và thực tế đã không đạt (xem mục Lỗi phát hiện).

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.12 (cột *Dữ liệu kiểm thử* và CSDL có sẵn: Phòng Thiết bị có 2 nhân sự `CB2026011`, `CB2026013`; Khoa Cơ khí có 2 đơn vị con, không có nhân sự trực tiếp; Đơn vị nhận Phòng Hành chính, Khoa Điện - Điện tử); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.12_01–06, tcl0 … tcl(n+1)). Mỗi ca hộp đen được chuyển thành tham số và giá trị stub: đơn vị cần sáp nhập → `id`; Đơn vị nhận → `targetId`; các đơn vị "có trong CSDL" → danh sách của `givenUnits(...)`; nhân sự, đơn vị con → giá trị `findEmployees`, `findActiveChildren` trả về. Các ca TC_UC1.12_18, 20 (đơn vị nhận đã giải thể / chính đơn vị) trên giao diện chỉ quan sát được "không có trong danh sách"; ở mức đơn vị, dữ liệu này được gửi thẳng vào hàm để kiểm tra lần kiểm tra lại phía máy chủ (RB7). Hàm `mergeOrgUnit` không nhận thông tin quyết định, nên các ràng buộc X2–X6, danh sách Đơn vị nhận để trống (X7-N1), đơn vị nút (X7-N3) và chức vụ quản lý (X1-N3) không có ca đơn vị tương ứng (TC_UC1.12_04–17, 19, 21, 23–34); TC_UC1.12_03 (nhấn "Hủy") không gọi hàm; TC_UC1.12_02 (đơn vị đã sáp nhập) đi cùng nhánh 2b Đúng với TC_UC1.12_01 nên không thêm ca. Ca "đơn vị / đơn vị nhận không tồn tại" và 7 ca vòng lặp không xảy ra hoặc không quan sát được từ giao diện, dữ liệu **bổ sung từ hộp trắng**.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng / nguồn | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số `id`, `targetId`) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.12_01 | WB_UC1.12_01 (P1) | TC_UC1.12_22 | `id` = `u-ptb` (Phòng Thiết bị), `targetId` = `u-phc` (Phòng Hành chính) | `findUnit` → Phòng Thiết bị, Phòng Hành chính (`active`); `findEmployees` → `[CB2026011, CB2026013]` | Trả về `{ moved: 2 }`; `moveEmployee("CB2026011", "u-phc")`, `moveEmployee("CB2026013", "u-phc")`; `updateStatus("u-ptb", "merged")` | Đạt |
| UT_UC1.12_02 | WB_UC1.12_02 (P2, 2a Đ) | – (bổ sung từ hộp trắng) | `id` = `id-khong-ton-tai`, `targetId` = `u-phc` | `findUnit` → chỉ có Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đạt |
| UT_UC1.12_03 | WB_UC1.12_03 (P2, 2b Đ) | TC_UC1.12_01 | `id` = `u-tth` (Trung tâm Tin học), `targetId` = `u-phc` | `findUnit` → Trung tâm Tin học (`dissolved`), Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đạt |
| UT_UC1.12_04 | WB_UC1.12_04 (P3, 5a Đ) | – (bổ sung từ hộp trắng) | `id` = `u-ptb`, `targetId` = `id-khong-ton-tai` | `findUnit` → chỉ có Phòng Thiết bị | Lỗi "Đơn vị nhận sáp nhập không hợp lệ"; `moveEmployee` không được gọi | Đạt |
| UT_UC1.12_05 | WB_UC1.12_05 (P3, 5b Đ) | TC_UC1.12_20 | `id` = `targetId` = `u-ptb` | `findUnit` → Phòng Thiết bị | Lỗi "Đơn vị nhận sáp nhập không hợp lệ"; `moveEmployee` không được gọi | Đạt |
| UT_UC1.12_06 | WB_UC1.12_06 (P4) | TC_UC1.12_35 | `id` = `u-ck` (Khoa Cơ khí), `targetId` = `u-ddt` (Khoa Điện - Điện tử) | `findUnit` → Khoa Cơ khí, Khoa Điện - Điện tử; `findEmployees` → `[]` (không có nhân sự trực tiếp) | Trả về `{ moved: 0 }`; `moveEmployee` không được gọi; `updateStatus("u-ck", "merged")` | Đạt |
| UT_UC1.12_07 | Đặc tả UC 1.12, RB7 | TC_UC1.12_18 | `id` = `u-ptb`, `targetId` = `u-tth` (Trung tâm Tin học) | `findUnit` → Phòng Thiết bị, Trung tâm Tin học (`dissolved`); `findEmployees` → 2 nhân sự | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | **Không đạt** – `promise resolved "{ moved: 2 }" instead of rejecting` |
| UT_UC1.12_08 | Đặc tả UC 1.12, RB5, RB7 | TC_UC1.12_35 | `id` = `u-ck` (Khoa Cơ khí), `targetId` = `u-ddt` (Khoa Điện - Điện tử) | `findUnit` → Khoa Cơ khí, Khoa Điện - Điện tử; `findActiveChildren` → `[bm-ktck, bm-oto]`; `findEmployees` → `[]` | `moveChildren("u-ck", "u-ddt")` được gọi | **Không đạt** – `expected "moveChildren" to be called with arguments: [ 'u-ck', 'u-ddt' ]` |
| UT_UC1.12_tcl0 | tcl0 | – (bổ sung từ hộp trắng) | `id` = `u-ptb`, `targetId` = `u-phc` | `findEmployees` → `employeesOf(0)` (0 nhân sự) | `{ moved: 0 }`; `moveEmployee` gọi 0 lần | Đạt |
| UT_UC1.12_tcl1 | tcl1 | – (bổ sung từ hộp trắng) | như trên | `employeesOf(1)` | `{ moved: 1 }`; gọi 1 lần | Đạt |
| UT_UC1.12_tcl2 | tcl2 | – (bổ sung từ hộp trắng) | như trên | `employeesOf(2)` | `{ moved: 2 }`; gọi 2 lần | Đạt |
| UT_UC1.12_tclk | tclk (k = 3) | – (bổ sung từ hộp trắng) | như trên | `employeesOf(3)` | `{ moved: 3 }`; gọi 3 lần | Đạt |
| UT_UC1.12_tcl(n-1) | tcl(n−1) | – (bổ sung từ hộp trắng) | như trên | `employeesOf(4)` | `{ moved: 4 }`; gọi 4 lần | Đạt |
| UT_UC1.12_tcln | tcln (n = 5) | – (bổ sung từ hộp trắng) | như trên | `employeesOf(5)` | `{ moved: 5 }`; gọi 5 lần | Đạt |
| UT_UC1.12_tcl(n+1) | tcl(n+1) | – (bổ sung từ hộp trắng) | như trên | `employeesOf(6)` | `{ moved: 6 }`; gọi 6 lần | Đạt |

**d) Mã kiểm thử**

```ts
describe("mergeOrgUnit – UC 1.12 Sáp nhập đơn vị tổ chức", () => {
  // 2 nhân sự của Phòng Thiết bị trong CSDL có sẵn của bảng ca kiểm thử hộp đen UC 1.12
  const NS_P_THIET_BI = [{ id: "CB2026011" }, { id: "CB2026013" }];

  test("UT_UC1.12_01 Test_MergeOrgUnit_DonViCo2NhanSu_ChuyenNhanSuVaSapNhap", async () => {
    // Dữ liệu: TC_UC1.12_22
    givenUnits(P_THIET_BI, P_HANH_CHINH);
    vi.mocked(db.findEmployees).mockResolvedValue(NS_P_THIET_BI);

    const res = await mergeOrgUnit(P_THIET_BI.id, P_HANH_CHINH.id);

    expect(res).toEqual({ moved: 2 });
    expect(db.moveEmployee).toHaveBeenCalledWith("CB2026011", P_HANH_CHINH.id);
    expect(db.moveEmployee).toHaveBeenCalledWith("CB2026013", P_HANH_CHINH.id);
    expect(db.updateStatus).toHaveBeenCalledWith(P_THIET_BI.id, "merged");
  });

  test("UT_UC1.12_02 Test_MergeOrgUnit_DonViKhongTonTai_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.12_02): giao diện chỉ chọn được đơn vị có trên cây
    givenUnits(P_HANH_CHINH);

    await expect(mergeOrgUnit("id-khong-ton-tai", P_HANH_CHINH.id)).rejects.toThrow("Đơn vị này không còn hoạt động");
  });

  test("UT_UC1.12_03 Test_MergeOrgUnit_DonViDaGiaiThe_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.12_01
    givenUnits(TT_TIN_HOC, P_HANH_CHINH);

    await expect(mergeOrgUnit(TT_TIN_HOC.id, P_HANH_CHINH.id)).rejects.toThrow("Đơn vị này không còn hoạt động");
  });

  test("UT_UC1.12_04 Test_MergeOrgUnit_DonViNhanKhongTonTai_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.12_04): danh sách Đơn vị nhận chỉ có đơn vị có thật
    givenUnits(P_THIET_BI);

    await expect(mergeOrgUnit(P_THIET_BI.id, "id-khong-ton-tai")).rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
    expect(db.moveEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.12_05 Test_MergeOrgUnit_SapNhapVaoChinhNo_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.12_20 (máy chủ phải từ chối dù giao diện đã ẩn đơn vị này)
    givenUnits(P_THIET_BI);

    await expect(mergeOrgUnit(P_THIET_BI.id, P_THIET_BI.id)).rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
    expect(db.moveEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.12_06 Test_MergeOrgUnit_DonViKhongCoNhanSu_SapNhapVoiMoved0", async () => {
    // Dữ liệu: TC_UC1.12_35 (Khoa Cơ khí không có nhân sự trực tiếp)
    givenUnits(KHOA_CO_KHI, KHOA_DDT);
    vi.mocked(db.findEmployees).mockResolvedValue([]);

    const res = await mergeOrgUnit(KHOA_CO_KHI.id, KHOA_DDT.id);

    expect(res).toEqual({ moved: 0 });
    expect(db.moveEmployee).not.toHaveBeenCalled();
    expect(db.updateStatus).toHaveBeenCalledWith(KHOA_CO_KHI.id, "merged");
  });

  // Hai ca dưới thiết kế theo đặc tả UC 1.12 (không có trong bộ ca hộp trắng).
  test("UT_UC1.12_07 Test_MergeOrgUnit_DonViNhanDaGiaiThe_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.12_18 (máy chủ phải từ chối dù giao diện đã ẩn đơn vị này)
    givenUnits(P_THIET_BI, TT_TIN_HOC);
    vi.mocked(db.findEmployees).mockResolvedValue(NS_P_THIET_BI);

    await expect(mergeOrgUnit(P_THIET_BI.id, TT_TIN_HOC.id),
      "đặc tả bước 5: đơn vị nhận phải đang hoạt động").rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
  });

  test("UT_UC1.12_08 Test_MergeOrgUnit_DonViCoDonViCon_ChuyenDonViConSangDonViNhan", async () => {
    // Dữ liệu: TC_UC1.12_35
    givenUnits(KHOA_CO_KHI, KHOA_DDT);
    vi.mocked(db.findActiveChildren).mockResolvedValue([{ id: "bm-ktck" }, { id: "bm-oto" }]);
    vi.mocked(db.findEmployees).mockResolvedValue([]);

    await mergeOrgUnit(KHOA_CO_KHI.id, KHOA_DDT.id);

    expect(db.moveChildren, "đặc tả bước 6: đơn vị con chuyển sang đơn vị nhận")
      .toHaveBeenCalledWith(KHOA_CO_KHI.id, KHOA_DDT.id);
  });

  // Kiểm thử vòng lặp for ở câu 8: số lần lặp = số nhân sự, n = 5.
  // Dữ liệu bổ sung từ hộp trắng (tcl0 … tcl(n+1)); đơn vị lấy từ TC_UC1.12_22.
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
| UT_UC1.12_01 | Dữ liệu TC_UC1.12_22: `givenUnits(P_THIET_BI, P_HANH_CHINH)` → câu 2, 5 Sai; `findEmployees` → `NS_P_THIET_BI` (2 nhân sự) → câu 8 lặp 2 lần | `mergeOrgUnit(P_THIET_BI.id, P_HANH_CHINH.id)` | `res` là `{ moved: 2 }`; `moveEmployee` gọi với từng mã nhân sự và `P_HANH_CHINH.id` (câu 9); `updateStatus` gọi với `(P_THIET_BI.id, "merged")` (câu 10) |
| UT_UC1.12_02 | `givenUnits(P_HANH_CHINH)` – không có đơn vị `id` → 2a Đúng | `mergeOrgUnit("id-khong-ton-tai", P_HANH_CHINH.id)` | `rejects.toThrow` đúng thông báo câu 3 |
| UT_UC1.12_03 | Dữ liệu TC_UC1.12_01: `givenUnits(TT_TIN_HOC, P_HANH_CHINH)` (`dissolved`) → 2a Sai, 2b Đúng | `mergeOrgUnit(TT_TIN_HOC.id, P_HANH_CHINH.id)` | Như UT_UC1.12_02 |
| UT_UC1.12_04 | `givenUnits(P_THIET_BI)` – không có đơn vị nhận → 5a Đúng | `mergeOrgUnit(P_THIET_BI.id, "id-khong-ton-tai")` | `rejects.toThrow` đúng thông báo câu 6; `moveEmployee` không được gọi |
| UT_UC1.12_05 | Dữ liệu TC_UC1.12_20: `givenUnits(P_THIET_BI)`; `targetId` = `id` → 5a Sai, 5b Đúng | `mergeOrgUnit(P_THIET_BI.id, P_THIET_BI.id)` | Như UT_UC1.12_04 |
| UT_UC1.12_06 | Dữ liệu TC_UC1.12_35: `givenUnits(KHOA_CO_KHI, KHOA_DDT)`; `findEmployees` → `[]` (khoa không có nhân sự trực tiếp) → câu 8 Sai ngay | `mergeOrgUnit(KHOA_CO_KHI.id, KHOA_DDT.id)` | `res` là `{ moved: 0 }`; `moveEmployee` không được gọi; `updateStatus` gọi với `(KHOA_CO_KHI.id, "merged")` |
| UT_UC1.12_07 | Dữ liệu TC_UC1.12_18: `givenUnits(P_THIET_BI, TT_TIN_HOC)` – đơn vị nhận đã giải thể; `findEmployees` → `NS_P_THIET_BI` (2 nhân sự) để nếu mã cho sáp nhập thì kết quả `{ moved: 2 }` hiện rõ trong báo cáo | `mergeOrgUnit(P_THIET_BI.id, TT_TIN_HOC.id)` | `rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ")` theo đặc tả RB7 |
| UT_UC1.12_08 | Dữ liệu TC_UC1.12_35: `givenUnits(KHOA_CO_KHI, KHOA_DDT)`; `findActiveChildren` → 2 bộ môn (Kỹ thuật cơ khí, Ô tô); `findEmployees` → `[]` (chỉ xét đơn vị con) | `mergeOrgUnit(KHOA_CO_KHI.id, KHOA_DDT.id)` | `moveChildren` gọi với `(KHOA_CO_KHI.id, KHOA_DDT.id)` theo đặc tả RB5, RB7 |
| UT_UC1.12_tcl… (7 test) | `givenUnits(P_THIET_BI, P_HANH_CHINH)`; `findEmployees` → `employeesOf(n)` → câu 8 lặp đúng n lần | `mergeOrgUnit(P_THIET_BI.id, P_HANH_CHINH.id)` | `res` là `{ moved: n }`; `moveEmployee` `toHaveBeenCalledTimes(n)` |

*Cách `test.each` sinh 7 test vòng lặp:* bảng 7 trường hợp ở mục g phần hộp trắng được chép thành mảng 7 phần tử `[tên trường hợp, n]`. `test.each(mảng)(tên, hàm)` chạy hàm test một lần cho **mỗi phần tử**, truyền phần tử đó làm tham số `(_, n)` (`_` là tên trường hợp, chỉ dùng để đặt tên nên bỏ qua). Trong tên test, `%s` được thay bằng phần tử thứ nhất và `%i` bằng số nguyên n, nên phần tử `["tcl0", 0]` sinh test `UT_UC1.12_tcl0 Test_MergeOrgUnit_VongLap_0_NhanSu`, phần tử `["tcl(n+1)", 6]` sinh test `UT_UC1.12_tcl(n+1) Test_MergeOrgUnit_VongLap_6_NhanSu`… Kết quả là **7 test riêng biệt**, có tên riêng, chạy và báo kết quả độc lập (một trường hợp không đạt không làm dừng các trường hợp khác), trong khi phần thân test chỉ viết một lần.

---

### KIỂM THỬ ĐƠN VỊ - KẾT QUẢ CỦA NGUYỄN HẢI NINH

**a) Kết quả chạy** – lệnh `npx vitest run tests/org-units.test.ts --reporter=verbose`

```text
 ✓ UT_UC1.8_01 Test_CreateOrgUnit_DonViConCuaKhoaDangHoatDong_TaoThanhCong 3ms
 ✓ UT_UC1.8_02 Test_CreateOrgUnit_KhongCoDonViCha_TaoDonViGoc 0ms
 ✓ UT_UC1.8_03 Test_CreateOrgUnit_DonViChaKhongTonTai_BaoLoi 1ms
 ✓ UT_UC1.8_04 Test_CreateOrgUnit_DonViChaDaGiaiThe_BaoLoi 0ms
 ✓ UT_UC1.8_05 Test_CreateOrgUnit_DonViChaDaSapNhap_BaoLoi 0ms
 ✓ UT_UC1.8_06 Test_CreateOrgUnit_TrungMaDonVi_BaoLoi 0ms
 ✓ UT_UC1.10_01 Test_DissolveOrgUnit_CoDonViConVaChonDonViMoi_GiaiTheThanhCong 1ms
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
 × UT_UC1.12_07 Test_MergeOrgUnit_DonViNhanDaGiaiThe_BaoLoi 9ms
   → promise resolved "{ moved: 2 }" instead of rejecting
 × UT_UC1.12_08 Test_MergeOrgUnit_DonViCoDonViCon_ChuyenDonViConSangDonViNhan 1ms
   → đặc tả bước 6: đơn vị con chuyển sang đơn vị nhận: expected "moveChildren" to be called with arguments: [ 'u-ck', 'u-ddt' ]
 ✓ UT_UC1.12_tcl0 Test_MergeOrgUnit_VongLap_0_NhanSu 0ms
 ✓ UT_UC1.12_tcl1 Test_MergeOrgUnit_VongLap_1_NhanSu 0ms
 ✓ UT_UC1.12_tcl2 Test_MergeOrgUnit_VongLap_2_NhanSu 0ms
 ✓ UT_UC1.12_tclk Test_MergeOrgUnit_VongLap_3_NhanSu 0ms
 ✓ UT_UC1.12_tcl(n-1) Test_MergeOrgUnit_VongLap_4_NhanSu 0ms
 ✓ UT_UC1.12_tcln Test_MergeOrgUnit_VongLap_5_NhanSu 0ms
 ✓ UT_UC1.12_tcl(n+1) Test_MergeOrgUnit_VongLap_6_NhanSu 0ms
 Test Files  1 failed (1)
      Tests  2 failed | 26 passed (28)
   Duration  1.06s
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

**c) Sai khác giữa mã rút gọn và đặc tả**

Các mã lỗi dưới đây ghi nhận hành vi của hàm rút gọn khi chạy với stub; chưa xác nhận lỗi trên HRMS.

Cả 2 ca không đạt đều do **lỗi trong mã nguồn**, không phải lỗi của test: hàm `mergeOrgUnit()` thiếu xử lý so với đặc tả UC 1.12.

| Mã lỗi (ca phát hiện) | Mô tả và nguyên nhân | Đề xuất sửa |
| :--- | :--- | :--- |
| BUG_UC1.12_01<br>(UT_UC1.12_07, dữ liệu TC_UC1.12_18) | Cho phép sáp nhập vào một đơn vị **đã giải thể**; hàm trả về `{ moved: 2 }` thay vì báo lỗi. Đặc tả (biến X7, RB7) yêu cầu đơn vị nhận sáp nhập phải "Đang hoạt động" và máy chủ phải kiểm tra lại khi lưu. *Nguyên nhân:* Câu 5 chỉ kiểm tra `!target` và `target.id === id`, không kiểm tra `target.status`. | Câu 5 thêm điều kiện `target.status !== "active"` |
| BUG_UC1.12_02<br>(UT_UC1.12_08, dữ liệu TC_UC1.12_35) | Đơn vị con của đơn vị bị sáp nhập **không được chuyển** sang đơn vị nhận (stub `moveChildren` được gọi 0 lần). Đặc tả RB5, RB7 và đầu ra của ca TC_UC1.12_35 yêu cầu chuyển toàn bộ đơn vị con sang đơn vị nhận. *Nguyên nhân:* Hàm không có lệnh chuyển đơn vị con. | Thêm `await db.moveChildren(id, targetId);` trước câu 10 |

*Đoạn mã sửa đề xuất* cho hàm `mergeOrgUnit()` (chưa áp dụng vào `src/` để bộ test vẫn báo đúng 2 lỗi; sau khi sửa cần chạy lại toàn bộ `tests/org-units.test.ts` để kiểm thử hồi quy, kỳ vọng UT_UC1.12_07, 08 chuyển sang Đạt):

```ts
  const target = await db.findUnit(targetId);                              // 4
  if (!target || target.id === id || target.status !== "active")           // 5 – sửa BUG_UC1.12_01
    throw new Error("Đơn vị nhận sáp nhập không hợp lệ");                  // 6
  const employees = await db.findEmployees(id);                            // 7
  for (const emp of employees) {                                           // 8
    await db.moveEmployee(emp.id, targetId);                               // 9
  }
  await db.moveChildren(id, targetId);                                     // thêm – sửa BUG_UC1.12_02
  await db.updateStatus(id, "merged");                                     // 10
  return { moved: employees.length };                                      // 11
```

**Tổng hợp kiểm thử đơn vị – Nguyễn Hải Ninh (2351170609)**

| Use Case | Đơn vị (hàm) | Số test | Đạt | Không đạt | Bao phủ câu lệnh / nhánh |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1.8 Tạo mới đơn vị tổ chức nhân sự | `createOrgUnit()` | 6 | 6 | 0 | 100% / 100% |
| 1.10 Giải thể đơn vị tổ chức nhân sự | `dissolveOrgUnit()` | 7 | 7 | 0 | 100% / 100% |
| 1.12 Sáp nhập đơn vị tổ chức nhân sự | `mergeOrgUnit()` | 8 + 7 vòng lặp = 15 | 13 | 2 | 100% / 100% |
| **Tổng** | | **28** | **26** | **2** | |
