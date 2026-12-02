**Nguyễn Hải Ninh – 2351170609**

**Phân hệ: Cơ cấu Tổ chức, Bổ nhiệm & Bãi nhiệm**

**Kiểm thử đơn vị (Unit testing)**

*Đơn vị kiểm thử (mã đầy đủ theo đặc tả, không phải backend HRMS):* `createOrgUnit()` (UC 1.8), `dissolveOrgUnit()` (UC 1.10), `mergeOrgUnit()` (UC 1.12) trong `src/org-units/org-units.service.ts`. Lớp truy cập CSDL `src/org-units/db.ts` được thay bằng stub. Tệp kiểm thử: `tests/org-units.test.ts`.

Mã của 3 hàm được **chép nguyên văn từ mục a) của phần kiểm thử hộp trắng** (cùng đánh số câu lệnh). Các hàm xử lý thuần trong `src/org-units/helpers.ts` (`isValidUnitName`, `isValidUnitCode`, `isValidUnitType`, `isValidDate`, `toIsoDate`, `isValidEmail`, `isDigitsOnly`, `isValidDecisionNo`, `isValidReason`, `isMergeReason`) dùng bản cài đặt thật theo đặc tả; theo quy ước hộp trắng, mỗi lời gọi chỉ là một câu lệnh và thân các hàm này nằm ngoài đơn vị.

Cách dẫn ra bộ test: **mỗi đường đi `Tc` / `DF` ở phần hộp trắng ứng với đúng một test** (cho biết test phải đi nhánh nào), còn **dữ liệu đầu vào và kết quả mong đợi lấy từ bảng ca kiểm thử hộp đen** (cột *Dữ liệu kiểm thử* và *Kết quả mong đợi*). Hàm có vòng lặp được cài thêm 7 test số lần lặp bằng `test.each`. Mỗi test ghi chú `// Tc… – Dữ liệu: TC_…` để đối chiếu.

*Phần dùng chung của tệp kiểm thử:*

```ts
import { beforeEach, describe, expect, test, vi } from "vitest";
import { db } from "../src/org-units/db";
import { createOrgUnit, dissolveOrgUnit, mergeOrgUnit } from "../src/org-units/org-units.service";

// Stub cho lớp DataAccess: mọi hàm db.xxx() thành vi.fn(), mỗi ca tự quy định giá trị trả về.
vi.mock("../src/org-units/db");

beforeEach(() => {
  vi.resetAllMocks();
});
```

- Dữ liệu mẫu (đơn vị, bộ dữ liệu chuẩn `D`…) khai báo **trong** khối `describe` của từng UC, khớp với "Dữ liệu chung" của bảng ca kiểm thử hộp đen UC tương ứng, nên ba khối không phụ thuộc nhau.
- `beforeEach(() => vi.resetAllMocks())` xóa trạng thái stub trước mỗi test để các test độc lập.

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.8: TẠO MỚI ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Đơn vị kiểm thử (mã đầy đủ theo đặc tả, không phải backend HRMS):* hàm `createOrgUnit(data)`; mã kiểm thử nằm trong khối `describe("createOrgUnit …")`. Lớp CSDL `db` (`findUnit`, `findUnitByCode`, `insertUnit`, `insertHistory`, `today`) được thay bằng stub; các hàm xử lý thuần `isValidUnitName`, `isValidUnitCode`, `isValidUnitType`, `isValidDate`, `toIsoDate`, `isValidEmail`, `isDigitsOnly` dùng bản cài đặt thật theo đặc tả (theo quy ước hộp trắng, mỗi lời gọi là một câu lệnh, thân hàm nằm ngoài đơn vị).

**a) Mã nguồn đơn vị cần kiểm thử** (chép từ mục a) phần hộp trắng UC 1.8, cùng 36 câu lệnh và đánh số; chỉ thêm `export` và khai báo kiểu)

```ts
export async function createOrgUnit(data: any) {
  const parent = await db.findUnit(data.parentId);                       // 1
  if (!parent)                                                           // 2
    throw new Error("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động"); // 3
  if (parent.status !== "active")                                        // 4
    throw new Error("Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập."); // 5
  if (parent.isLeaf)                                                     // 6
    throw new Error("Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con."); // 7
  const name = data.unitName.trim();                                     // 8
  if (!name)                                                             // 9
    throw new Error("Tên đơn vị không được để trống");                   // 10
  if (!isValidUnitName(name))                                            // 11
    throw new Error("Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng"); // 12
  if (name.length > 255)                                                 // 13
    throw new Error("Tên đơn vị không được vượt quá 255 ký tự");         // 14
  if (!data.unitCode)                                                    // 15
    throw new Error("Mã đơn vị không được để trống");                    // 16
  if (!isValidUnitCode(data.unitCode))                                   // 17
    throw new Error("Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -");    // 18
  if (data.unitCode.length > 50)                                         // 19
    throw new Error("Mã đơn vị không được vượt quá 50 ký tự");           // 20
  if (!isValidUnitType(data.unitType))                                   // 21
    throw new Error("Vui lòng chọn loại đơn vị");                        // 22
  if (data.foundedOn && !isValidDate(data.foundedOn))                    // 23
    throw new Error("Ngày thành lập không hợp lệ");                      // 24
  if (data.foundedOn && toIsoDate(data.foundedOn) > db.today())          // 25
    throw new Error("Ngày thành lập không được sau ngày hiện tại");      // 26
  if (data.email && !isValidEmail(data.email))                           // 27
    throw new Error("Email không hợp lệ");                               // 28
  if (data.phone && !isDigitsOnly(data.phone))                           // 29
    throw new Error("Số điện thoại chỉ được nhập số");                   // 30
  const existing = await db.findUnitByCode(data.unitCode);               // 31
  if (existing)                                                          // 32
    throw new Error("Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.");     // 33
  const unit = await db.insertUnit({ ...data, unitName: name, status: "active" }); // 34
  await db.insertHistory(unit.id, "CREATE");                             // 35
  return { unit, message: "Thêm mới đơn vị thành công" };                // 36
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm tham số `data` (`parentId`, `unitName`, `unitCode`, `unitType`, `foundedOn`, `email`, `phone`, `isLeaf`) và **giá trị do stub trả về** ở câu 1 (`db.findUnit`), 25 (`db.today`), 31 (`db.findUnitByCode`) và 34 (`db.insertUnit`). Hàm `givenOrgData()` dựng "CSDL giả" theo *Dữ liệu chung* của hộp đen UC 1.8: Trường Đại học Thủy Lợi (`u-tlu`, `active`), Khoa CNTT (`u-cntt`, mã `CNTT`, `active`), Trung tâm Tin học (`u-tth`, mã `TTTH`, `dissolved`), Phòng Quản trị (`u-pqt`, `merged`), Phòng thí nghiệm Phần mềm (`u-ptn-pm`, `active`, `isLeaf: true`); hôm nay `db.today()` = `"2026-10-25"`; `insertUnit` trả về bản ghi đã nhận kèm `id: "u-new"`.

*Đầu ra của đơn vị* là giá trị `return` ở câu 36 hoặc lỗi `throw` ở 15 câu `3, 5, 7, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 33`. Ngoài ra còn kiểm tra **tác dụng phụ**: hai lời gọi ghi ở câu 34, 35 (`insertUnit`, `insertHistory`) có xảy ra hay không và nhận tham số gì.

| Điểm quyết định | Đầu vào làm điều kiện Đúng (tham số + stub) | Đầu ra khi Đúng | Ca Đúng | Ca Sai |
| :--- | :--- | :--- | :--- | :--- |
| 2 `!parent` | `parentId` = `u-khong-ton-tai` ⇒ stub `findUnit` → `undefined` | Câu 3: "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | UT_02 | UT_01 |
| 4 `parent.status !== "active"` | `parentId` = `u-tth` ⇒ đơn vị `dissolved` | Câu 5: "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập." | UT_03 | UT_01 |
| 6 `parent.isLeaf` | `parentId` = `u-ptn-pm` ⇒ đơn vị `isLeaf: true` | Câu 7: "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." | UT_04 | UT_01 |
| 9 `!name` | `unitName` = `""` (kèm `unitCode` = `"kt 01"`) | Câu 10: "Tên đơn vị không được để trống"; chưa tra mã trùng | UT_05 | UT_01 |
| 11 `!isValidUnitName(name)` | `unitName` = `"Khoa Kinh tế @HN"` | Câu 12: "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng" | UT_06 | UT_01 |
| 13 `name.length > 255` | `unitName` = `B×256` | Câu 14: "Tên đơn vị không được vượt quá 255 ký tự" | UT_07 | UT_01 |
| 15 `!data.unitCode` | `unitCode` = `""` | Câu 16: "Mã đơn vị không được để trống" | UT_08 | UT_01 |
| 17 `!isValidUnitCode(…)` | `unitCode` = `"kt 01"` | Câu 18: "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -" | UT_09 | UT_01 |
| 19 `data.unitCode.length > 50` | `unitCode` = `M×51` | Câu 20: "Mã đơn vị không được vượt quá 50 ký tự" | UT_10 | UT_01 |
| 21 `!isValidUnitType(…)` | `unitType` = `""` | Câu 22: "Vui lòng chọn loại đơn vị" | UT_11 | UT_01 |
| 23 `foundedOn && !isValidDate(…)` | `foundedOn` = `"31/02/2020"` | Câu 24: "Ngày thành lập không hợp lệ" | UT_12 | UT_01, UT_17 |
| 25 `foundedOn && toIsoDate(…) > db.today()` | `foundedOn` = `"26/10/2026"`, stub `today` → `"2026-10-25"` | Câu 26: "Ngày thành lập không được sau ngày hiện tại" | UT_13 | UT_01, UT_17 |
| 27 `email && !isValidEmail(…)` | `email` = `"luat.tlu.edu.vn"` | Câu 28: "Email không hợp lệ" | UT_14 | UT_01, UT_17 |
| 29 `phone && !isDigitsOnly(…)` | `phone` = `"0243-852202"` | Câu 30: "Số điện thoại chỉ được nhập số" | UT_15 | UT_01, UT_17 |
| 32 `existing` | `unitCode` = `"CNTT"` ⇒ stub `findUnitByCode` → Khoa CNTT | Câu 33: "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | UT_16 | UT_01, UT_17 |

Ở bốn điểm `&&` (23, 25, 27, 29), UT_01 cho Sai vì điều kiện con thứ hai Sai (trường có nhập và hợp lệ), còn UT_17 cho Sai vì điều kiện con thứ nhất Sai (trường để trống) – đúng hai cách của C3.

Bộ 17 test đi đúng 17 đường đi của hộp trắng: **UT_UC1.8_k đi đường Tck** (k = 1…17); UT_UC1.8_01…16 cũng là DF1–DF16 của kiểm thử dòng dữ liệu. Vì vậy bộ test giữ được **C1 = C2 = C3 = 100%** và **All-du-paths** đã chứng minh ở phần hộp trắng.

*Dữ liệu kiểm thử lấy từ đâu:*
- **Từ hộp đen (16/17 ca):** mỗi ca lấy đúng giá trị bị thay ở cột *Dữ liệu kiểm thử* của một ca hộp đen đi đúng đường Tc tương ứng; các trường còn lại giữ *Dữ liệu chuẩn* (`STD`: đơn vị cha `Trường Đại học Thủy Lợi`, Tên `Khoa Kinh tế`, Mã `KT`, Loại `Khoa`, Ngày thành lập `01/09/2000`, Email `kt@tlu.edu.vn`, SĐT `0243852201`, Đơn vị nút: Không). Thông báo lỗi mong đợi chép nguyên văn cột *Kết quả mong đợi* của ca đó. UT_05 dùng TC_UC1.8_37 (sai cả Tên và Mã) để kiểm tra `RB2`: chỉ báo trường sai đầu tiên.
- **Bổ sung từ hộp trắng (1 ca):** UT_UC1.8_02 (đơn vị cha không tồn tại) chỉ xảy ra khi gọi API trực tiếp – trên giao diện người dùng luôn chọn đơn vị có trên cây – nên không có ca hộp đen.
- Các ca hộp đen khác chỉ đi lại nhánh đã có test nên không viết thêm: TC_UC1.8_02 (sáp nhập) cùng nhánh UT_03; TC_UC1.8_04, 29 (Tên trống / chỉ khoảng trắng) cùng nhánh UT_05; TC_UC1.8_31 (mã `TTTH` của đơn vị đã giải thể) cùng nhánh UT_16; TC_UC1.8_32, 33 cùng nhánh UT_12; TC_UC1.8_35, 36 cùng nhánh UT_14; TC_UC1.8_17–27 và 34 (các giá trị biên, danh nghĩa, đặc biệt hợp lệ) cùng nhánh UT_01. Riêng TC_UC1.8_16 (chọn "Hủy" ở hộp xác nhận, `RB4`) xử lý trên giao diện trước khi gọi hàm nên không có ca đơn vị.

**c) Bảng ca kiểm thử**

Ngoài đầu ra ghi trong bảng, mọi ca lỗi còn khẳng định **không ghi CSDL** (`insertUnit`, `insertHistory` không được gọi – `expectNoUnitSaved()`).

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (khác dữ liệu chuẩn) | Giá trị stub quyết định nhánh | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.8_01 | Tc1 / DF1 | TC_UC1.8_30 | `unitName` = `"  Q  "`, `unitCode` = `"TT-DAO-TAO-QUOC-TE-HN-008"` | `findUnit("u-tlu")` → Trường (`active`, không nút); `today` → `"2026-10-25"`; `findUnitByCode` → `undefined`; `insertUnit` → bản ghi + `id: "u-new"` | `message` = "Thêm mới đơn vị thành công"; `insertUnit` nhận `unitName = "Q"`, `status = "active"`; gọi `insertHistory("u-new", "CREATE")` | Đạt |
| UT_UC1.8_02 | Tc2 / DF2 | – (bổ sung từ hộp trắng) | `parentId` = `"u-khong-ton-tai"` | `findUnit` → `undefined` | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đạt |
| UT_UC1.8_03 | Tc3 / DF3 | TC_UC1.8_01 | `parentId` = `u-tth` (Trung tâm Tin học) | `findUnit` → đơn vị `dissolved` | Lỗi "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập." | Đạt |
| UT_UC1.8_04 | Tc4 / DF4 | TC_UC1.8_03 | `parentId` = `u-ptn-pm` (Phòng thí nghiệm Phần mềm) | `findUnit` → đơn vị `isLeaf: true` | Lỗi "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." | Đạt |
| UT_UC1.8_05 | Tc5 / DF5 | TC_UC1.8_37 | `unitName` = `""`, `unitCode` = `"kt 01"` | – (dừng trước khi tra mã) | Chỉ lỗi "Tên đơn vị không được để trống"; `findUnitByCode` không được gọi | Đạt |
| UT_UC1.8_06 | Tc6 / DF6 | TC_UC1.8_05 | `unitName` = `"Khoa Kinh tế @HN"` | – | Lỗi "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng" | Đạt |
| UT_UC1.8_07 | Tc7 / DF7 | TC_UC1.8_06 | `unitName` = `B×256` | – | Lỗi "Tên đơn vị không được vượt quá 255 ký tự" | Đạt |
| UT_UC1.8_08 | Tc8 / DF8 | TC_UC1.8_07 | `unitCode` = `""` | – | Lỗi "Mã đơn vị không được để trống" | Đạt |
| UT_UC1.8_09 | Tc9 / DF9 | TC_UC1.8_08 | `unitCode` = `"kt 01"` | – | Lỗi "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -" | Đạt |
| UT_UC1.8_10 | Tc10 / DF10 | TC_UC1.8_09 | `unitCode` = `M×51` | – | Lỗi "Mã đơn vị không được vượt quá 50 ký tự" | Đạt |
| UT_UC1.8_11 | Tc11 / DF11 | TC_UC1.8_10 | `unitType` = `""` | – | Lỗi "Vui lòng chọn loại đơn vị" | Đạt |
| UT_UC1.8_12 | Tc12 / DF12 | TC_UC1.8_11 | `foundedOn` = `"31/02/2020"` | – | Lỗi "Ngày thành lập không hợp lệ" | Đạt |
| UT_UC1.8_13 | Tc13 / DF13 | TC_UC1.8_12 | `foundedOn` = `"26/10/2026"` | `today` → `"2026-10-25"` | Lỗi "Ngày thành lập không được sau ngày hiện tại" | Đạt |
| UT_UC1.8_14 | Tc14 / DF14 | TC_UC1.8_13 | `email` = `"luat.tlu.edu.vn"` | `today` → `"2026-10-25"` | Lỗi "Email không hợp lệ" | Đạt |
| UT_UC1.8_15 | Tc15 / DF15 | TC_UC1.8_14 | `phone` = `"0243-852202"` | `today` → `"2026-10-25"` | Lỗi "Số điện thoại chỉ được nhập số" | Đạt |
| UT_UC1.8_16 | Tc16 / DF16 | TC_UC1.8_15 | `unitCode` = `"CNTT"` | `findUnitByCode("CNTT")` → Khoa CNTT | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; `findUnitByCode` nhận `"CNTT"` | Đạt |
| UT_UC1.8_17 | Tc17 (C3) | TC_UC1.8_28 | `parentId` = `u-cntt`, `unitName` = `"Phòng thí nghiệm Mạng"`, `unitCode` = `"PTN-MANG"`, `unitType` = `"Phòng thí nghiệm"`, `foundedOn` = `email` = `phone` = `""`, `isLeaf` = `true` | `findUnit("u-cntt")` → Khoa CNTT (`active`, không nút); `findUnitByCode` → `undefined` | `message` = "Thêm mới đơn vị thành công"; đơn vị thuộc `u-cntt`, `isLeaf = true`, `status = "active"`; gọi `insertHistory("u-new", "CREATE")` | Đạt |

**d) Mã kiểm thử**

Khối `describe` tự chứa dữ liệu mẫu (`UNITS`, `STD`) nên không phụ thuộc các hằng dùng chung của UC 1.10, 1.12; phần đầu tệp chỉ cần `import { createOrgUnit } …`, `import { db } …`, `vi.mock(…db)` và `beforeEach(() => vi.resetAllMocks())` như phần dùng chung.

```ts
describe("createOrgUnit – UC 1.8 Tạo mới đơn vị tổ chức nhân sự", () => {
  // "Dữ liệu chung" của bảng ca kiểm thử hộp đen UC 1.8 (CSDL có sẵn)
  const UNITS = [
    { id: "u-tlu", unitCode: "TLU", status: "active", isLeaf: false }, // Trường Đại học Thủy Lợi
    { id: "u-cntt", unitCode: "CNTT", status: "active", isLeaf: false }, // Khoa CNTT
    { id: "u-tth", unitCode: "TTTH", status: "dissolved", isLeaf: false }, // Trung tâm Tin học (Giải thể)
    { id: "u-pqt", unitCode: "PQT", status: "merged", isLeaf: false }, // Phòng Quản trị (Sáp nhập)
    { id: "u-ptn-pm", unitCode: "PTN-PM", status: "active", isLeaf: true }, // Phòng thí nghiệm Phần mềm (đơn vị nút)
  ];
  const TODAY = "2026-10-25"; // hôm nay 25/10/2026 của hộp đen
  // Dữ liệu chuẩn của hộp đen UC 1.8
  const STD = {
    parentId: "u-tlu",
    unitName: "Khoa Kinh tế",
    unitCode: "KT",
    unitType: "Khoa",
    foundedOn: "01/09/2000",
    email: "kt@tlu.edu.vn",
    phone: "0243852201",
    isLeaf: false,
  };
  const B = (n: number) => "B".repeat(n); // ký hiệu B×n
  const M = (n: number) => "M".repeat(n); // ký hiệu M×n

  function givenOrgData() {
    vi.mocked(db.today).mockReturnValue(TODAY);
    vi.mocked(db.findUnit).mockImplementation(async (id) => UNITS.find((u) => u.id === id));
    vi.mocked(db.findUnitByCode).mockImplementation(async (code) => UNITS.find((u) => u.unitCode === code));
    vi.mocked(db.insertUnit).mockImplementation(async (d) => ({ id: "u-new", ...d }));
  }

  function expectNoUnitSaved() {
    expect(db.insertUnit).not.toHaveBeenCalled();
    expect(db.insertHistory).not.toHaveBeenCalled();
  }

  async function expectRejected(data: any, message: string) {
    await expect(createOrgUnit(data)).rejects.toThrow(message);
    expectNoUnitSaved();
  }

  test("UT_UC1.8_01 Test_CreateOrgUnit_DuLieuHopLeTenCoKhoangTrang_TaoThanhCong", async () => {
    // Tc1 – Dữ liệu: TC_UC1.8_30
    givenOrgData();
    const res = await createOrgUnit({ ...STD, unitName: "  Q  ", unitCode: "TT-DAO-TAO-QUOC-TE-HN-008" });
    expect(res.message).toBe("Thêm mới đơn vị thành công");
    expect(res.unit).toMatchObject({ id: "u-new", parentId: "u-tlu", unitName: "Q", status: "active" });
    expect(db.insertUnit).toHaveBeenCalledWith({
      ...STD, unitName: "Q", unitCode: "TT-DAO-TAO-QUOC-TE-HN-008", status: "active",
    });
    expect(db.insertHistory).toHaveBeenCalledWith("u-new", "CREATE");
  });

  test("UT_UC1.8_02 Test_CreateOrgUnit_DonViChaKhongTonTai_BaoLoi", async () => {
    // Tc2 – Dữ liệu bổ sung từ hộp trắng (chỉ xảy ra khi gọi API trực tiếp, RB6)
    givenOrgData();
    await expectRejected({ ...STD, parentId: "u-khong-ton-tai" }, "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động");
  });

  test("UT_UC1.8_03 Test_CreateOrgUnit_DonViChaDaGiaiThe_BaoLoi", async () => {
    // Tc3 – Dữ liệu: TC_UC1.8_01
    givenOrgData();
    await expectRejected({ ...STD, parentId: "u-tth" }, "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập.");
  });

  test("UT_UC1.8_04 Test_CreateOrgUnit_DonViChaLaDonViNut_BaoLoi", async () => {
    // Tc4 – Dữ liệu: TC_UC1.8_03
    givenOrgData();
    await expectRejected({ ...STD, parentId: "u-ptn-pm" }, "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con.");
  });

  test("UT_UC1.8_05 Test_CreateOrgUnit_TenTrongVaMaSai_ChiBaoLoiTen", async () => {
    // Tc5 – Dữ liệu: TC_UC1.8_37 (RB2: chỉ báo trường sai đầu tiên)
    givenOrgData();
    await expectRejected({ ...STD, unitName: "", unitCode: "kt 01" }, "Tên đơn vị không được để trống");
    expect(db.findUnitByCode).not.toHaveBeenCalled();
  });

  test("UT_UC1.8_06 Test_CreateOrgUnit_TenCoKyTuDacBiet_BaoLoi", async () => {
    // Tc6 – Dữ liệu: TC_UC1.8_05
    givenOrgData();
    await expectRejected({ ...STD, unitName: "Khoa Kinh tế @HN" }, "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng");
  });

  test("UT_UC1.8_07 Test_CreateOrgUnit_TenDai256KyTu_BaoLoi", async () => {
    // Tc7 – Dữ liệu: TC_UC1.8_06
    givenOrgData();
    await expectRejected({ ...STD, unitName: B(256) }, "Tên đơn vị không được vượt quá 255 ký tự");
  });

  test("UT_UC1.8_08 Test_CreateOrgUnit_MaTrong_BaoLoi", async () => {
    // Tc8 – Dữ liệu: TC_UC1.8_07
    givenOrgData();
    await expectRejected({ ...STD, unitCode: "" }, "Mã đơn vị không được để trống");
  });

  test("UT_UC1.8_09 Test_CreateOrgUnit_MaCoChuThuongKhoangTrang_BaoLoi", async () => {
    // Tc9 – Dữ liệu: TC_UC1.8_08
    givenOrgData();
    await expectRejected({ ...STD, unitCode: "kt 01" }, "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -");
  });

  test("UT_UC1.8_10 Test_CreateOrgUnit_MaDai51KyTu_BaoLoi", async () => {
    // Tc10 – Dữ liệu: TC_UC1.8_09
    givenOrgData();
    await expectRejected({ ...STD, unitCode: M(51) }, "Mã đơn vị không được vượt quá 50 ký tự");
  });

  test("UT_UC1.8_11 Test_CreateOrgUnit_ChuaChonLoai_BaoLoi", async () => {
    // Tc11 – Dữ liệu: TC_UC1.8_10
    givenOrgData();
    await expectRejected({ ...STD, unitType: "" }, "Vui lòng chọn loại đơn vị");
  });

  test("UT_UC1.8_12 Test_CreateOrgUnit_NgayThanhLapKhongCoThat_BaoLoi", async () => {
    // Tc12 – Dữ liệu: TC_UC1.8_11
    givenOrgData();
    await expectRejected({ ...STD, foundedOn: "31/02/2020" }, "Ngày thành lập không hợp lệ");
  });

  test("UT_UC1.8_13 Test_CreateOrgUnit_NgayThanhLapSauHomNay_BaoLoi", async () => {
    // Tc13 – Dữ liệu: TC_UC1.8_12 (hôm nay 25/10/2026)
    givenOrgData();
    await expectRejected({ ...STD, foundedOn: "26/10/2026" }, "Ngày thành lập không được sau ngày hiện tại");
  });

  test("UT_UC1.8_14 Test_CreateOrgUnit_EmailThieuAcong_BaoLoi", async () => {
    // Tc14 – Dữ liệu: TC_UC1.8_13
    givenOrgData();
    await expectRejected({ ...STD, email: "luat.tlu.edu.vn" }, "Email không hợp lệ");
  });

  test("UT_UC1.8_15 Test_CreateOrgUnit_SoDienThoaiCoDauGach_BaoLoi", async () => {
    // Tc15 – Dữ liệu: TC_UC1.8_14
    givenOrgData();
    await expectRejected({ ...STD, phone: "0243-852202" }, "Số điện thoại chỉ được nhập số");
  });

  test("UT_UC1.8_16 Test_CreateOrgUnit_MaDaTonTai_BaoLoi", async () => {
    // Tc16 – Dữ liệu: TC_UC1.8_15
    givenOrgData();
    await expectRejected({ ...STD, unitCode: "CNTT" }, "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.");
    expect(db.findUnitByCode).toHaveBeenCalledWith("CNTT");
  });

  test("UT_UC1.8_17 Test_CreateOrgUnit_ChiNhapTruongBatBuocDonViNut_TaoThanhCong", async () => {
    // Tc17 – Dữ liệu: TC_UC1.8_28 (bổ sung cho C3: các trường không bắt buộc để trống)
    givenOrgData();
    const data = {
      parentId: "u-cntt", unitName: "Phòng thí nghiệm Mạng", unitCode: "PTN-MANG", unitType: "Phòng thí nghiệm",
      foundedOn: "", email: "", phone: "", isLeaf: true,
    };
    const res = await createOrgUnit(data);
    expect(res.message).toBe("Thêm mới đơn vị thành công");
    expect(res.unit).toMatchObject({ parentId: "u-cntt", isLeaf: true, status: "active" });
    expect(db.insertUnit).toHaveBeenCalledWith({ ...data, status: "active" });
    expect(db.insertHistory).toHaveBeenCalledWith("u-new", "CREATE");
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenOrgData()` cài 4 stub (`today`, `findUnit`, `findUnitByCode`, `insertUnit`) theo "CSDL giả" ở mục b; `findUnit` và `findUnitByCode` tra trong `UNITS` nên đơn vị cha và mã trùng được quyết định bởi chính dữ liệu đầu vào. `STD` là *Dữ liệu chuẩn* của hộp đen; mỗi ca chỉ ghi đè trường ở cột *Đầu vào*, ví dụ `{ ...STD, unitCode: "CNTT" }`. `B(n)`, `M(n)` sinh chuỗi biên `B×n`, `M×n`.
- **Act** (thực hiện) ← cột *Đầu vào*: gọi `createOrgUnit(...)` một lần với bộ dữ liệu của ca.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*:
  - Ca lỗi dùng `expectRejected(data, "<thông báo>")`: `await expect(...).rejects.toThrow(...)` với thông báo chép đúng cột *Kết quả mong đợi* của ca hộp đen, rồi `expectNoUnitSaved()` khẳng định `insertUnit`, `insertHistory` không được gọi.
  - Ca thành công (UT_01, UT_17) kiểm tra `message`, thuộc tính của bản ghi trả về bằng `toMatchObject(...)` và tham số của lời gọi ghi bằng `toHaveBeenCalledWith(...)`: UT_01 xác nhận câu 8 đã bỏ khoảng trắng (`unitName = "Q"`) và câu 34 gán `status = "active"` (`RB5`); UT_17 xác nhận `isLeaf = true` được lưu (`X8`) và các trường không bắt buộc để trống vẫn được chấp nhận; cả hai kiểm tra lịch sử `insertHistory("u-new", "CREATE")`.
  - UT_05 kiểm tra thêm `findUnitByCode` **không** được gọi (`RB2` dừng ở Tên, `RB3` chưa chạy); UT_16 kiểm tra `findUnitByCode` nhận đúng mã `"CNTT"`.

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.10: GIẢI THỂ ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Đơn vị kiểm thử:* hàm `dissolveOrgUnit(id, body)`; mã kiểm thử nằm trong khối `describe("dissolveOrgUnit …")`. Lớp CSDL `db` (`findUnit`, `findActiveChildren`, `countManagers`, `updateUnitsStatus`, `releaseEmployees`, `moveChildren`, `insertHistory`) được thay bằng stub; các hàm xử lý thuần `isValidDate`, `isValidDecisionNo`, `isValidReason` dùng bản cài đặt thật theo đặc tả (mỗi lời gọi là một câu lệnh, thân hàm nằm ngoài đơn vị).

**a) Mã nguồn đơn vị cần kiểm thử** (chép từ mục a) phần hộp trắng UC 1.10, cùng 40 câu lệnh và đánh số; chỉ thêm `export` và khai báo kiểu)

```ts
export async function dissolveOrgUnit(id: any, body: any) {
  const unit = await db.findUnit(id);                                   // 1
  if (!unit)                                                            // 2
    throw new Error("Không tìm thấy đơn vị tổ chức");                   // 3
  if (unit.status !== "active")                                         // 4
    throw new Error("Đơn vị này không còn hoạt động");                  // 5
  if (!body.effectiveOn)                                                // 6
    throw new Error("Ngày hiệu lực không được để trống");               // 7
  if (!isValidDate(body.effectiveOn))                                   // 8
    throw new Error("Ngày hiệu lực không hợp lệ");                      // 9
  const decisionNo = body.decisionNo.trim();                            // 10
  if (!decisionNo)                                                      // 11
    throw new Error("Số quyết định không được để trống");               // 12
  if (!isValidDecisionNo(decisionNo))                                   // 13
    throw new Error("Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"); // 14
  if (decisionNo.length > 50)                                           // 15
    throw new Error("Số quyết định không được vượt quá 50 ký tự");      // 16
  if (!body.decidedOn)                                                  // 17
    throw new Error("Ngày quyết định không được để trống");             // 18
  if (!isValidDate(body.decidedOn))                                     // 19
    throw new Error("Ngày quyết định không hợp lệ");                    // 20
  if (!body.decisionFile)                                               // 21
    throw new Error("Vui lòng đính kèm file quyết định");               // 22
  if (!isValidReason(body.reason))                                      // 23
    throw new Error("Vui lòng chọn lý do giải thể");                    // 24
  const children = await db.findActiveChildren(id);                     // 25
  if (children.length > 0 && body.childOption !== "A" && !body.newParentId) // 26
    throw new Error("Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."); // 27
  const unitIds = [id];                                                 // 28
  if (body.childOption === "A")                                         // 29
    for (const child of children)                                       // 30
      unitIds.push(child.id);                                           // 31
  const managers = await db.countManagers(unitIds);                     // 32
  if (managers > 0)                                                     // 33
    throw new Error("Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể."); // 34
  await db.updateUnitsStatus(unitIds, "dissolved");                     // 35
  await db.releaseEmployees(unitIds);                                   // 36
  if (children.length > 0 && body.childOption !== "A")                  // 37
    await db.moveChildren(id, body.newParentId);                        // 38
  await db.insertHistory(id, "DISSOLVE", { decisionNo, decidedOn: body.decidedOn, effectiveOn: body.effectiveOn }); // 39
  return { message: "Giải thể đơn vị thành công" };                     // 40
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm tham số `id`, `body` (`effectiveOn`, `decisionNo`, `decidedOn`, `decisionFile`, `reason`, `childOption`, `newParentId`) và **giá trị do stub trả về** ở câu 1 (`db.findUnit`), 25 (`db.findActiveChildren`) và 32 (`db.countManagers`). Hàm `givenOrgData()` dựng "CSDL giả" theo *Dữ liệu chung* của hộp đen UC 1.10: `Khoa Môi trường` (`u-mt`, 2 bộ môn `bm-mt-1`, `bm-mt-2`), `Khoa Kỹ thuật tài nguyên nước` (`u-tnn`), `Bộ môn Tin học ứng dụng` (`u-tud`, không có đơn vị con), `Khoa Lý luận chính trị` (`u-llct`, có "Trưởng khoa"), `Trung tâm Tin học` (`u-tth`, `dissolved`); không có `id-khong-ton-tai`. Stub `countManagers` đếm số đơn vị trong `unitIds` thuộc danh sách đơn vị còn chức vụ quản lý.

*Đầu ra của đơn vị* là giá trị `return` ở câu 40 hoặc lỗi `throw` ở 13 câu `3, 5, 7, 9, 12, 14, 16, 18, 20, 22, 24, 27, 34`. Ngoài ra còn kiểm tra **tác dụng phụ**: các lời gọi ghi ở câu 35–39 (`updateUnitsStatus`, `releaseEmployees`, `moveChildren`, `insertHistory`) có xảy ra hay không và nhận tham số gì, cùng tham số `unitIds` mà câu 32 truyền cho `countManagers`.

| Điểm quyết định | Đầu vào làm điều kiện Đúng (tham số + stub) | Đầu ra khi Đúng | Ca Đúng | Ca Sai |
| :--- | :--- | :--- | :--- | :--- |
| 2 `!unit` | `id` = `id-khong-ton-tai` ⇒ stub `findUnit` → `undefined` | Câu 3: "Không tìm thấy đơn vị tổ chức" | UT_02 | UT_01 |
| 4 `unit.status !== "active"` | `id` = `u-tth` ⇒ đơn vị `dissolved` | Câu 5: "Đơn vị này không còn hoạt động" | UT_03 | UT_01 |
| 6 `!body.effectiveOn` | `effectiveOn` = `""` | Câu 7: "Ngày hiệu lực không được để trống" | UT_04 | UT_01 |
| 8 `!isValidDate(body.effectiveOn)` | `effectiveOn` = `14-02-2026` | Câu 9: "Ngày hiệu lực không hợp lệ" | UT_05 | UT_01 |
| 11 `!decisionNo` | `decisionNo` = `"   "` (sau `trim()` thành rỗng) | Câu 12: "Số quyết định không được để trống" | UT_06 | UT_01 |
| 13 `!isValidDecisionNo(decisionNo)` | `decisionNo` = `1250/QĐ-ĐHTL#2026` | Câu 14: "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" | UT_07 | UT_01 |
| 15 `decisionNo.length > 50` | `decisionNo` = nom + `X×26` (51 ký tự) | Câu 16: "Số quyết định không được vượt quá 50 ký tự" | UT_08 | UT_01 |
| 17 `!body.decidedOn` | `decidedOn` = `""` | Câu 18: "Ngày quyết định không được để trống" | UT_09 | UT_01 |
| 19 `!isValidDate(body.decidedOn)` | `decidedOn` = `32/01/2026` | Câu 20: "Ngày quyết định không hợp lệ" | UT_10 | UT_01 |
| 21 `!body.decisionFile` | `decisionFile` = `null` | Câu 22: "Vui lòng đính kèm file quyết định" | UT_11 | UT_01 |
| 23 `!isValidReason(body.reason)` | `reason` = `""` | Câu 24: "Vui lòng chọn lý do giải thể" | UT_12 | UT_01 |
| 26 (26a ∧ 26b ∧ 26c) | `id` = `u-mt` ⇒ stub `findActiveChildren` → 2 bộ môn; `childOption` = `"B"`, `newParentId` = `""` | Câu 27: "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể." | UT_13 | UT_01 (26c S), UT_15 (26b S), UT_14, UT_16 (26a S) |
| 29 `body.childOption === "A"` | `childOption` = `"A"` | Vào vòng lặp câu 30 | UT_15, UT_17 | UT_01, UT_14, UT_16 |
| 30 còn đơn vị con | `childOption` = `"A"`, stub `findActiveChildren` → ≥ 1 đơn vị con | Câu 31: thêm mã đơn vị con vào `unitIds` | UT_15, tcl1.. | UT_17 (tcl0), UT_15 (lần kiểm tra cuối) |
| 33 `managers > 0` | `id` = `u-llct` ⇒ stub `countManagers(["u-llct"])` → 1 | Câu 34: "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." | UT_14 | UT_01, UT_15, UT_16 |
| 37 (37a ∧ 37b) | có đơn vị con và `childOption` ≠ `"A"` | Câu 38: `moveChildren(id, newParentId)` | UT_01 | UT_15 (37b S), UT_16, UT_17 (37a S) |

Các điểm `6 → 24` kiểm tra lần lượt `X2 → X3 → X4 → X5 → X6` đúng thứ tự `RB3` của đặc tả; điểm `26` là `X7 ↔ X8` (`RB4`), điểm `33` là chức vụ quản lý (`RB5`).

Bộ 17 test đi đúng 17 đường cơ sở của hộp trắng: **UT_UC1.10_k đi đường Tck** (k = 1…17), cũng là DF1–DF17 của kiểm thử dòng dữ liệu; thêm 7 test vòng lặp `UT_UC1.10_tcl0 … tcl(n+1)` cài đặt bảng mục f) của phần hộp trắng. Vì vậy bộ test giữ được **C1 = C2 = C3 = 100%**, đủ V(G) = 17 đường cơ sở và **All-du-paths** đã chứng minh ở phần hộp trắng.

*Thông báo mong đợi:* thông báo lỗi các trường là thông báo của bảng đặc tả b (trùng cột *Kết quả mong đợi* của ca hộp đen). Hai thông báo chỉ có ở máy chủ theo `RB7` là "Không tìm thấy đơn vị tổ chức" (UT_02) và "Giải thể đơn vị thành công" (các ca thành công); giao diện hiển thị "Giải thể thành công".

*Phạm vi đơn vị:* hàm gọi `db.releaseEmployees(unitIds)` để cập nhật nhân sự theo bảng d của đặc tả, nhưng thân hàm này thuộc lớp CSDL (đã thay bằng stub). Vì vậy test chỉ khẳng định lời gọi xảy ra với đúng `unitIds`; còn giá trị "Hết hiệu lực", "Chưa hợp đồng", "Đang chờ xét" của từng nhân sự được kiểm tra ở mức hệ thống (TC_UC1.10_22, 35).

*Dữ liệu kiểm thử lấy từ đâu:*
- **Từ hộp đen (15/17 ca):** mỗi ca lấy đúng giá trị bị thay ở cột *Dữ liệu kiểm thử* của một ca hộp đen đi đúng đường Tc tương ứng; các trường còn lại giữ bộ D (`14/02/2026`, `1250/QĐ-ĐHTL-TCCB-GT-2026`, `16/01/2026`, `QD_1250_GiaiThe.pdf`, `Giải thể`). Thông báo mong đợi chép nguyên văn cột *Kết quả mong đợi*.
- **Bổ sung từ hộp trắng (2 ca + 7 ca vòng lặp):** UT_UC1.10_02 (đơn vị không tồn tại – chỉ xảy ra khi gọi API trực tiếp, `RB7`), UT_UC1.10_17 (Tùy chọn A với đơn vị không có đơn vị con – giao diện ẩn `X7` nên chỉ gửi được qua API) và 7 ca `tcl*` (số đơn vị con 0…6).
- Các ca hộp đen khác chỉ đi lại nhánh đã có test nên không viết thêm. Ví dụ: TC_UC1.10_02 (đã sáp nhập) cùng nhánh 4 Đúng với UT_03; TC_UC1.10_06, 07 cùng nhánh với UT_05; TC_UC1.10_08 cùng nhánh với UT_06; TC_UC1.10_38 cùng nhánh với UT_07; TC_UC1.10_12, 13 cùng nhánh với UT_10; TC_UC1.10_41 (giữ mặc định, không gửi `childOption`) cùng nhánh 26 Đúng với UT_13; TC_UC1.10_39 (Tùy chọn A, đơn vị con còn "Trưởng bộ môn") cùng nhánh 33 Đúng với UT_14; TC_UC1.10_42 (hai trường trống) cùng đường với UT_04; TC_UC1.10_23–34 (biên hợp lệ) và TC_UC1.10_40 cùng đường với UT_16 / UT_01. TC_UC1.10_03 (nhấn "Hủy", `RB2`) và TC_UC1.10_18–20 (danh sách đơn vị cha mới, `X8`) xử lý trên giao diện, không gọi hàm.

**c) Bảng ca kiểm thử**

Ngoài đầu ra ghi trong bảng, mọi ca lỗi còn khẳng định **không ghi CSDL** (`expectNothingSaved()`: không gọi `updateUnitsStatus`, `releaseEmployees`, `moveChildren`, `insertHistory`).

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (khác bộ D) | Giá trị stub quyết định nhánh | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.10_01 | Tc1 | TC_UC1.10_36 | `id` = `u-mt`; `reason` = `Khác`, `childOption` = `"B"`, `newParentId` = `u-tnn` | `findUnit` → Khoa Môi trường (`active`); `findActiveChildren` → 2 bộ môn; `countManagers(["u-mt"])` → 0 | `{ message: "Giải thể đơn vị thành công" }`; `updateUnitsStatus(["u-mt"], "dissolved")`; `releaseEmployees(["u-mt"])`; `moveChildren("u-mt", "u-tnn")`; `insertHistory("u-mt", "DISSOLVE", {Số QĐ, Ngày QĐ, Ngày hiệu lực})` | Đạt |
| UT_UC1.10_02 | Tc2 | – (bổ sung từ hộp trắng, `RB7`) | `id` = `id-khong-ton-tai` | `findUnit` → `undefined` | Lỗi "Không tìm thấy đơn vị tổ chức" | Đạt |
| UT_UC1.10_03 | Tc3 | TC_UC1.10_01 | `id` = `u-tth` | `findUnit` → đơn vị `dissolved` | Lỗi "Đơn vị này không còn hoạt động" | Đạt |
| UT_UC1.10_04 | Tc4 | TC_UC1.10_04 | `id` = `u-tud`; `effectiveOn` = `""` | `findUnit` → Bộ môn Tin học ứng dụng | Lỗi "Ngày hiệu lực không được để trống" | Đạt |
| UT_UC1.10_05 | Tc5 | TC_UC1.10_05 | `effectiveOn` = `14-02-2026` | như UT_04 | Lỗi "Ngày hiệu lực không hợp lệ" | Đạt |
| UT_UC1.10_06 | Tc6 | TC_UC1.10_37 | `decisionNo` = `"   "` | như UT_04 | Lỗi "Số quyết định không được để trống" | Đạt |
| UT_UC1.10_07 | Tc7 | TC_UC1.10_09 | `decisionNo` = `1250/QĐ-ĐHTL#2026` | như UT_04 | Lỗi "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" | Đạt |
| UT_UC1.10_08 | Tc8 | TC_UC1.10_10 | `decisionNo` = nom + `X×26` (51 ký tự) | như UT_04 | Lỗi "Số quyết định không được vượt quá 50 ký tự" | Đạt |
| UT_UC1.10_09 | Tc9 | TC_UC1.10_11 | `decidedOn` = `""` | như UT_04 | Lỗi "Ngày quyết định không được để trống" | Đạt |
| UT_UC1.10_10 | Tc10 | TC_UC1.10_14 | `decidedOn` = `32/01/2026` | như UT_04 | Lỗi "Ngày quyết định không hợp lệ" | Đạt |
| UT_UC1.10_11 | Tc11 | TC_UC1.10_15 | `decisionFile` = `null` | như UT_04 | Lỗi "Vui lòng đính kèm file quyết định" | Đạt |
| UT_UC1.10_12 | Tc12 | TC_UC1.10_16 | `reason` = `""` | như UT_04 | Lỗi "Vui lòng chọn lý do giải thể" | Đạt |
| UT_UC1.10_13 | Tc13 | TC_UC1.10_17 | `id` = `u-mt`; `childOption` = `"B"`, `newParentId` = `""` | `findActiveChildren` → 2 bộ môn | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."; không gọi `countManagers` | Đạt |
| UT_UC1.10_14 | Tc14 | TC_UC1.10_21 | `id` = `u-llct` | `findActiveChildren` → `[]`; `countManagers(["u-llct"])` → 1 | Lỗi "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." | Đạt |
| UT_UC1.10_15 | Tc15 | TC_UC1.10_35 | `id` = `u-mt`; `reason` = `Tái cơ cấu`, `childOption` = `"A"` | `findActiveChildren` → 2 bộ môn; `countManagers([u-mt, bm-mt-1, bm-mt-2])` → 0 | `{ message: "Giải thể đơn vị thành công" }`; `countManagers`, `updateUnitsStatus`, `releaseEmployees` nhận `["u-mt", "bm-mt-1", "bm-mt-2"]`; không gọi `moveChildren`; ghi lịch sử | Đạt |
| UT_UC1.10_16 | Tc16 | TC_UC1.10_22 | `id` = `u-tud`; bộ D | `findActiveChildren` → `[]`; `countManagers` → 0 | `{ message: "Giải thể đơn vị thành công" }`; `updateUnitsStatus(["u-tud"], "dissolved")`; `releaseEmployees(["u-tud"])`; không gọi `moveChildren`; ghi lịch sử | Đạt |
| UT_UC1.10_17 | Tc17 | – (bổ sung từ hộp trắng, vòng lặp 0 lần) | `id` = `u-tud`; `childOption` = `"A"` | `findActiveChildren` → `[]`; `countManagers` → 0 | `{ message: "Giải thể đơn vị thành công" }`; `updateUnitsStatus(["u-tud"], "dissolved")`; không gọi `moveChildren` | Đạt |
| UT_UC1.10_tcl0 … tcl(n+1) | tcl0 … tcl(n+1) (7 ca) | – (bổ sung từ hộp trắng) | `id` = `u-mt`; `reason` = `Tái cơ cấu`, `childOption` = `"A"`; m = 0…6 | `findActiveChildren` → `childrenOf(m)` | Thành công; `updateUnitsStatus` nhận `["u-mt", bm-1 … bm-m]` (m + 1 phần tử); không gọi `moveChildren` (7/7 ca đạt) | Đạt |

**d) Mã kiểm thử**

```ts
describe("dissolveOrgUnit – UC 1.10 Giải thể đơn vị tổ chức nhân sự", () => {
  // "CSDL có sẵn" của bảng ca kiểm thử hộp đen UC 1.10
  const KHOA_MT = { id: "u-mt", unitCode: "MT", status: "active" }; // 2 bộ môn trực thuộc, không ai giữ chức vụ quản lý
  const KHOA_TNN = { id: "u-tnn", unitCode: "TNN", status: "active" }; // Khoa Kỹ thuật tài nguyên nước
  const BM_TIN_UD = { id: "u-tud", unitCode: "BM-TUD", status: "active" }; // không có đơn vị con
  const KHOA_LLCT = { id: "u-llct", unitCode: "LLCT", status: "active" }; // có "Trưởng khoa", không có đơn vị con
  const TT_TIN_HOC = { id: "u-tth", unitCode: "TTTH", status: "dissolved" }; // đã giải thể
  const UNITS = [KHOA_MT, KHOA_TNN, BM_TIN_UD, KHOA_LLCT, TT_TIN_HOC];
  const CHILDREN: Record<string, { id: string }[]> = { "u-mt": [{ id: "bm-mt-1" }, { id: "bm-mt-2" }] };
  const MANAGER_UNITS = ["u-llct"]; // đơn vị còn nhân sự giữ chức vụ quản lý
  // Bộ D của bảng ca kiểm thử hộp đen
  const D = {
    effectiveOn: "14/02/2026",
    decisionNo: "1250/QĐ-ĐHTL-TCCB-GT-2026",
    decidedOn: "16/01/2026",
    decisionFile: "QD_1250_GiaiThe.pdf",
    reason: "Giải thể",
  };
  const childrenOf = (m: number) => Array.from({ length: m }, (_, i) => ({ id: `bm-${i + 1}` }));

  function givenOrgData() {
    vi.mocked(db.findUnit).mockImplementation(async (id) => UNITS.find((u) => u.id === id));
    vi.mocked(db.findActiveChildren).mockImplementation(async (id) => CHILDREN[id] ?? []);
    vi.mocked(db.countManagers).mockImplementation(async (ids) => ids.filter((x) => MANAGER_UNITS.includes(x)).length);
  }

  function expectNothingSaved() {
    expect(db.updateUnitsStatus).not.toHaveBeenCalled();
    expect(db.releaseEmployees).not.toHaveBeenCalled();
    expect(db.moveChildren).not.toHaveBeenCalled();
    expect(db.insertHistory).not.toHaveBeenCalled();
  }

  test("UT_UC1.10_01 Test_DissolveOrgUnit_CoDonViConTuyChonB_GiaiTheVaChuyenDonViCon", async () => {
    // Tc1 – Dữ liệu: TC_UC1.10_36
    givenOrgData();
    const res = await dissolveOrgUnit(KHOA_MT.id, { ...D, reason: "Khác", childOption: "B", newParentId: KHOA_TNN.id });
    expect(res).toEqual({ message: "Giải thể đơn vị thành công" });
    expect(db.countManagers).toHaveBeenCalledWith(["u-mt"]);
    expect(db.updateUnitsStatus).toHaveBeenCalledWith(["u-mt"], "dissolved");
    expect(db.releaseEmployees).toHaveBeenCalledWith(["u-mt"]);
    expect(db.moveChildren).toHaveBeenCalledWith("u-mt", "u-tnn");
    expect(db.insertHistory).toHaveBeenCalledWith("u-mt", "DISSOLVE", { decisionNo: "1250/QĐ-ĐHTL-TCCB-GT-2026", decidedOn: "16/01/2026", effectiveOn: "14/02/2026" });
  });

  test("UT_UC1.10_02 Test_DissolveOrgUnit_KhongTimThayDonVi_BaoLoi", async () => {
    // Tc2 – Dữ liệu bổ sung từ hộp trắng (RB7: chỉ xảy ra khi gọi API trực tiếp)
    givenOrgData();
    await expect(dissolveOrgUnit("id-khong-ton-tai", D)).rejects.toThrow("Không tìm thấy đơn vị tổ chức");
    expectNothingSaved();
  });

  test("UT_UC1.10_03 Test_DissolveOrgUnit_DonViDaGiaiThe_BaoLoi", async () => {
    // Tc3 – Dữ liệu: TC_UC1.10_01
    givenOrgData();
    await expect(dissolveOrgUnit(TT_TIN_HOC.id, D)).rejects.toThrow("Đơn vị này không còn hoạt động");
    expectNothingSaved();
  });

  test("UT_UC1.10_04 Test_DissolveOrgUnit_NgayHieuLucTrong_BaoLoi", async () => {
    // Tc4 – Dữ liệu: TC_UC1.10_04
    givenOrgData();
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, effectiveOn: "" })).rejects.toThrow("Ngày hiệu lực không được để trống");
    expectNothingSaved();
  });

  test("UT_UC1.10_05 Test_DissolveOrgUnit_NgayHieuLucSaiDinhDang_BaoLoi", async () => {
    // Tc5 – Dữ liệu: TC_UC1.10_05
    givenOrgData();
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, effectiveOn: "14-02-2026" })).rejects.toThrow("Ngày hiệu lực không hợp lệ");
    expectNothingSaved();
  });

  test("UT_UC1.10_06 Test_DissolveOrgUnit_SoQuyetDinhChiKhoangTrang_BaoLoi", async () => {
    // Tc6 – Dữ liệu: TC_UC1.10_37
    givenOrgData();
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, decisionNo: "   " })).rejects.toThrow("Số quyết định không được để trống");
    expectNothingSaved();
  });

  test("UT_UC1.10_07 Test_DissolveOrgUnit_SoQuyetDinhCoKyTuDacBiet_BaoLoi", async () => {
    // Tc7 – Dữ liệu: TC_UC1.10_09
    givenOrgData();
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, decisionNo: "1250/QĐ-ĐHTL#2026" }))
      .rejects.toThrow("Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -");
    expectNothingSaved();
  });

  test("UT_UC1.10_08 Test_DissolveOrgUnit_SoQuyetDinh51KyTu_BaoLoi", async () => {
    // Tc8 – Dữ liệu: TC_UC1.10_10 (nom + X×26)
    givenOrgData();
    const no51 = D.decisionNo + "X".repeat(26);
    expect(no51).toHaveLength(51);
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, decisionNo: no51 }))
      .rejects.toThrow("Số quyết định không được vượt quá 50 ký tự");
    expectNothingSaved();
  });

  test("UT_UC1.10_09 Test_DissolveOrgUnit_NgayQuyetDinhTrong_BaoLoi", async () => {
    // Tc9 – Dữ liệu: TC_UC1.10_11
    givenOrgData();
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, decidedOn: "" })).rejects.toThrow("Ngày quyết định không được để trống");
    expectNothingSaved();
  });

  test("UT_UC1.10_10 Test_DissolveOrgUnit_NgayQuyetDinh32_BaoLoi", async () => {
    // Tc10 – Dữ liệu: TC_UC1.10_14 (max+)
    givenOrgData();
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, decidedOn: "32/01/2026" })).rejects.toThrow("Ngày quyết định không hợp lệ");
    expectNothingSaved();
  });

  test("UT_UC1.10_11 Test_DissolveOrgUnit_ChuaDinhKemFile_BaoLoi", async () => {
    // Tc11 – Dữ liệu: TC_UC1.10_15
    givenOrgData();
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, decisionFile: null })).rejects.toThrow("Vui lòng đính kèm file quyết định");
    expectNothingSaved();
  });

  test("UT_UC1.10_12 Test_DissolveOrgUnit_ChuaChonLyDo_BaoLoi", async () => {
    // Tc12 – Dữ liệu: TC_UC1.10_16
    givenOrgData();
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, reason: "" })).rejects.toThrow("Vui lòng chọn lý do giải thể");
    expectNothingSaved();
  });

  test("UT_UC1.10_13 Test_DissolveOrgUnit_TuyChonBChuaChonDonViChaMoi_BaoLoi", async () => {
    // Tc13 – Dữ liệu: TC_UC1.10_17
    givenOrgData();
    await expect(dissolveOrgUnit(KHOA_MT.id, { ...D, childOption: "B", newParentId: "" }))
      .rejects.toThrow("Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể.");
    expect(db.countManagers).not.toHaveBeenCalled();
    expectNothingSaved();
  });

  test("UT_UC1.10_14 Test_DissolveOrgUnit_ConChucVuQuanLy_BaoLoi", async () => {
    // Tc14 – Dữ liệu: TC_UC1.10_21
    givenOrgData();
    await expect(dissolveOrgUnit(KHOA_LLCT.id, D))
      .rejects.toThrow("Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể.");
    expect(db.countManagers).toHaveBeenCalledWith(["u-llct"]);
    expectNothingSaved();
  });

  test("UT_UC1.10_15 Test_DissolveOrgUnit_CoDonViConTuyChonA_GiaiTheCaDonViCon", async () => {
    // Tc15 – Dữ liệu: TC_UC1.10_35 (vòng lặp câu 30 chạy 2 lần)
    givenOrgData();
    const res = await dissolveOrgUnit(KHOA_MT.id, { ...D, reason: "Tái cơ cấu", childOption: "A" });
    expect(res).toEqual({ message: "Giải thể đơn vị thành công" });
    expect(db.countManagers).toHaveBeenCalledWith(["u-mt", "bm-mt-1", "bm-mt-2"]);
    expect(db.updateUnitsStatus).toHaveBeenCalledWith(["u-mt", "bm-mt-1", "bm-mt-2"], "dissolved");
    expect(db.releaseEmployees).toHaveBeenCalledWith(["u-mt", "bm-mt-1", "bm-mt-2"]);
    expect(db.moveChildren).not.toHaveBeenCalled();
    expect(db.insertHistory).toHaveBeenCalledWith("u-mt", "DISSOLVE", { decisionNo: "1250/QĐ-ĐHTL-TCCB-GT-2026", decidedOn: "16/01/2026", effectiveOn: "14/02/2026" });
  });

  test("UT_UC1.10_16 Test_DissolveOrgUnit_KhongCoDonViCon_GiaiTheThanhCong", async () => {
    // Tc16 – Dữ liệu: TC_UC1.10_22 (bộ D)
    givenOrgData();
    const res = await dissolveOrgUnit(BM_TIN_UD.id, D);
    expect(res).toEqual({ message: "Giải thể đơn vị thành công" });
    expect(db.updateUnitsStatus).toHaveBeenCalledWith(["u-tud"], "dissolved");
    expect(db.releaseEmployees).toHaveBeenCalledWith(["u-tud"]);
    expect(db.moveChildren).not.toHaveBeenCalled();
    expect(db.insertHistory).toHaveBeenCalledWith("u-tud", "DISSOLVE", { decisionNo: "1250/QĐ-ĐHTL-TCCB-GT-2026", decidedOn: "16/01/2026", effectiveOn: "14/02/2026" });
  });

  test("UT_UC1.10_17 Test_DissolveOrgUnit_TuyChonAKhongCoDonViCon_GiaiTheThanhCong", async () => {
    // Tc17 – Dữ liệu bổ sung từ hộp trắng (vòng lặp 0 lần; giao diện ẩn X7 khi không có đơn vị con)
    givenOrgData();
    const res = await dissolveOrgUnit(BM_TIN_UD.id, { ...D, childOption: "A" });
    expect(res).toEqual({ message: "Giải thể đơn vị thành công" });
    expect(db.updateUnitsStatus).toHaveBeenCalledWith(["u-tud"], "dissolved");
    expect(db.moveChildren).not.toHaveBeenCalled();
  });

  // Kiểm thử vòng lặp (câu 30): n = 5 đơn vị con, k = 3
  test.each([
    ["UT_UC1.10_tcl0", "VongLap_0_DonViCon", 0],
    ["UT_UC1.10_tcl1", "VongLap_1_DonViCon", 1],
    ["UT_UC1.10_tcl2", "VongLap_2_DonViCon", 2],
    ["UT_UC1.10_tclk", "VongLap_3_DonViCon", 3],
    ["UT_UC1.10_tcl(n-1)", "VongLap_4_DonViCon", 4],
    ["UT_UC1.10_tcln", "VongLap_5_DonViCon", 5],
    ["UT_UC1.10_tcl(n+1)", "VongLap_6_DonViCon", 6],
  ])("%s Test_DissolveOrgUnit_%s_GiaiTheThanhCong", async (_code, _name, m) => {
    givenOrgData();
    vi.mocked(db.findActiveChildren).mockResolvedValue(childrenOf(m));
    const res = await dissolveOrgUnit(KHOA_MT.id, { ...D, reason: "Tái cơ cấu", childOption: "A" });
    expect(res).toEqual({ message: "Giải thể đơn vị thành công" });
    const expectedIds = ["u-mt", ...childrenOf(m).map((c) => c.id)];
    expect(expectedIds).toHaveLength(m + 1);
    expect(db.updateUnitsStatus).toHaveBeenCalledWith(expectedIds, "dissolved");
    expect(db.moveChildren).not.toHaveBeenCalled();
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenOrgData()` cài 3 stub đọc CSDL (`findUnit`, `findActiveChildren`, `countManagers`) theo "CSDL giả" ở mục b. Các stub ghi (`updateUnitsStatus`, `releaseEmployees`, `moveChildren`, `insertHistory`) do `vi.mock` tự sinh, mặc định không làm gì. `D` là bộ D của hộp đen; mỗi ca chỉ ghi đè trường ở cột *Đầu vào*, ví dụ `{ ...D, decidedOn: "32/01/2026" }`. Test vòng lặp ghi đè `findActiveChildren` bằng `childrenOf(m)`.
- **Act** (thực hiện) ← cột *Đầu vào*: gọi `dissolveOrgUnit(id, body)` một lần với bộ dữ liệu của ca.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*:
  - Giá trị trả về kiểm tra bằng `expect(res).toEqual({ message: "Giải thể đơn vị thành công" })`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`, thông báo chép đúng cột *Kết quả mong đợi* của ca hộp đen.
  - `expectNothingSaved()` khẳng định 4 lời gọi ghi (câu 35–39) không xảy ra, tức lỗi được phát hiện trước khi thay đổi dữ liệu (`RB8`).
  - Ở ca thành công, `toHaveBeenCalledWith(...)` kiểm tra tham số của các lời gọi ghi. UT_01 và UT_15 là cặp phân biệt Tùy chọn B / A: UT_01 khẳng định `unitIds = ["u-mt"]` và có `moveChildren`; UT_15 khẳng định `unitIds` gồm cả 2 bộ môn (vòng lặp câu 30–31 chạy 2 lần) và **không** có `moveChildren`.
  - UT_08 khẳng định chuỗi Số quyết định dài đúng 51 ký tự trước khi gọi hàm. UT_13 kiểm tra thêm `countManagers` chưa được gọi (`RB5`: chỉ tra chức vụ quản lý khi mọi trường hợp lệ). UT_14 kiểm tra phạm vi tra là `["u-llct"]`.
  - Test vòng lặp dùng `test.each` cho 7 giá trị m = 0…6 và khẳng định `updateUnitsStatus` nhận đúng m + 1 mã đơn vị.

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.12: SÁP NHẬP ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Đơn vị kiểm thử:* hàm `mergeOrgUnit(id, body)` (mã đầy đủ theo đặc tả UC 1.12); mã kiểm thử nằm trong khối `describe("mergeOrgUnit …")`. Lớp CSDL `db` được thay bằng stub (`vi.mock`); các hàm xử lý thuần `isValidDate`, `isValidDecisionNo`, `isMergeReason` dùng bản cài đặt thật theo đặc tả, theo quy ước hộp trắng mỗi lời gọi chỉ là một câu lệnh và thân các hàm này nằm ngoài đơn vị.

**a) Mã nguồn đơn vị cần kiểm thử** (chép từ mục a) phần hộp trắng UC 1.12, cùng 38 câu lệnh và đánh số; chỉ thêm `export` và khai báo kiểu)

```ts
export async function mergeOrgUnit(id: string, body: any) {
  const unit = await db.findUnit(id);                                    // 1
  if (!unit || unit.status !== "active")                                 // 2
    throw new Error("Đơn vị này không còn hoạt động");                   // 3
  if (!body.effectiveOn)                                                 // 4
    throw new Error("Ngày hiệu lực không được để trống");                // 5
  if (!isValidDate(body.effectiveOn))                                    // 6
    throw new Error("Ngày hiệu lực không hợp lệ");                       // 7
  const decisionNo = body.decisionNo.trim();                             // 8
  if (!decisionNo)                                                       // 9
    throw new Error("Số quyết định không được để trống");                // 10
  if (!isValidDecisionNo(decisionNo))                                    // 11
    throw new Error("Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"); // 12
  if (decisionNo.length > 50)                                            // 13
    throw new Error("Số quyết định không được vượt quá 50 ký tự");       // 14
  if (!body.decisionDate)                                                // 15
    throw new Error("Ngày quyết định không được để trống");              // 16
  if (!isValidDate(body.decisionDate))                                   // 17
    throw new Error("Ngày quyết định không hợp lệ");                     // 18
  if (!body.decisionFile)                                                // 19
    throw new Error("Vui lòng đính kèm file quyết định");                // 20
  if (!isMergeReason(body.reason))                                       // 21
    throw new Error("Vui lòng chọn lý do sáp nhập");                     // 22
  if (!body.targetId)                                                    // 23
    throw new Error("Đơn vị nhận sáp nhập không được để trống");         // 24
  const target = await db.findUnit(body.targetId);                       // 25
  const subtreeIds = await db.findSubtreeIds(id);                        // 26
  if (!target || target.status !== "active" || target.isLeaf || target.id === id || subtreeIds.includes(target.id)) // 27
    throw new Error("Đơn vị nhận sáp nhập không hợp lệ");                // 28
  const hasManager = await db.hasActiveManager(id);                      // 29
  if (hasManager)                                                        // 30
    throw new Error("Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập."); // 31
  const employees = await db.findEmployees(id);                          // 32
  for (const emp of employees) {                                         // 33
    await db.moveEmployee(emp.id, target.id);                            // 34
  }
  await db.moveChildren(id, target.id);                                  // 35
  await db.updateStatus(id, "merged");                                   // 36
  await db.insertHistory(id, "MERGE", { targetId: target.id, decisionNo, decisionDate: body.decisionDate, effectiveOn: body.effectiveOn }); // 37
  return { moved: employees.length, message: "Sáp nhập thành công" };    // 38
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm tham số `id` (đơn vị cần sáp nhập – X1), `body` (`effectiveOn`, `decisionNo`, `decisionDate`, `decisionFile`, `reason`, `targetId` – X2…X7) và **giá trị do stub trả về** ở câu 1, 25 (`db.findUnit` – hai câu dùng chung một stub nên "CSDL giả" phải có cả đơn vị cần sáp nhập lẫn Đơn vị nhận), 26 (`db.findSubtreeIds`), 29 (`db.hasActiveManager`) và 32 (`db.findEmployees` – danh sách nhân sự trực tiếp, **quyết định số lần lặp** của câu 33). Hàm `givenOrgData()` dựng "CSDL giả" theo *CSDL có sẵn* của hộp đen UC 1.12: Phòng Thiết bị (2 nhân sự `CB2026011`, `CB2026013`), Khoa Cơ khí (không có nhân sự trực tiếp, 2 đơn vị con Bộ môn Kỹ thuật cơ khí, Bộ môn Ô tô), Phòng Hành chính, Khoa Điện - Điện tử (đang hoạt động), Phòng Đào tạo (còn "Trưởng phòng"), Trung tâm Tin học (`dissolved`), Phòng Quản trị (`merged`), Phòng thí nghiệm Phần mềm (đơn vị nút, `isLeaf: true`).

*Đầu ra của đơn vị* là giá trị `return` ở câu 38 (`{ moved, message: "Sáp nhập thành công" }`) hoặc lỗi `throw` ở 13 câu `3, 5, 7, 10, 12, 14, 16, 18, 20, 22, 24, 28, 31`. Ngoài ra kiểm tra **tác dụng phụ**: các lời gọi ghi ở câu 34–37 (`moveEmployee` – bao nhiêu lần, với nhân sự nào; `moveChildren`; `updateStatus(id, "merged")`; `insertHistory(id, "MERGE", …)`) có xảy ra hay không và nhận tham số gì.

| Điểm quyết định | Đầu vào làm điều kiện Đúng (tham số + stub) | Đầu ra khi Đúng | Ca Đúng | Ca Sai |
| :--- | :--- | :--- | :--- | :--- |
| 2a `!unit` | `id` = `id-khong-ton-tai` ⇒ `findUnit` → `undefined` | Câu 3: "Đơn vị này không còn hoạt động" | UT_16 | UT_01 |
| 2b `unit.status !== "active"` | `id` = Trung tâm Tin học ⇒ `status: "dissolved"` | Câu 3 (như trên) | UT_02 | UT_01 |
| 4 `!body.effectiveOn` | `effectiveOn` = `""` | Câu 5: "Ngày hiệu lực không được để trống" | UT_03 | UT_01 |
| 6 `!isValidDate(body.effectiveOn)` | `effectiveOn` = `"14-02-2026"` | Câu 7: "Ngày hiệu lực không hợp lệ" | UT_04 | UT_01 |
| 9 `!decisionNo` | `decisionNo` = `""` | Câu 10: "Số quyết định không được để trống" | UT_05 | UT_01 |
| 11 `!isValidDecisionNo(decisionNo)` | `decisionNo` = `"2150/QĐ-ĐHTL@2026"` | Câu 12: "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" | UT_06 | UT_01 |
| 13 `decisionNo.length > 50` | `decisionNo` = bộ D + `X×26` (51 ký tự) | Câu 14: "Số quyết định không được vượt quá 50 ký tự" | UT_07 | UT_01 |
| 15 `!body.decisionDate` | `decisionDate` = `""` | Câu 16: "Ngày quyết định không được để trống" | UT_08 | UT_01 |
| 17 `!isValidDate(body.decisionDate)` | `decisionDate` = `"16-01-2026"` | Câu 18: "Ngày quyết định không hợp lệ" | UT_09 | UT_01 |
| 19 `!body.decisionFile` | `decisionFile` = `""` | Câu 20: "Vui lòng đính kèm file quyết định" | UT_10 | UT_01 |
| 21 `!isMergeReason(body.reason)` | `reason` = `""` | Câu 22: "Vui lòng chọn lý do sáp nhập" | UT_11 | UT_01 |
| 23 `!body.targetId` | `targetId` = `""` | Câu 24: "Đơn vị nhận sáp nhập không được để trống" | UT_12 | UT_01 |
| 27a `!target` | `targetId` = `id-khong-ton-tai` ⇒ `findUnit` → `undefined` | Câu 28: "Đơn vị nhận sáp nhập không hợp lệ" | UT_17 | UT_01 |
| 27b `target.status !== "active"` | `targetId` = Trung tâm Tin học (`dissolved`) | Câu 28 | UT_13 | UT_01 |
| 27c `target.isLeaf` | `targetId` = Phòng thí nghiệm Phần mềm (`isLeaf: true`) | Câu 28 | UT_18 | UT_01 |
| 27d `target.id === id` | `targetId` = `id` = Phòng Thiết bị | Câu 28 | UT_19 | UT_01 |
| 27e `subtreeIds.includes(target.id)` | `id` = Khoa Cơ khí, `targetId` = Bộ môn Ô tô ⇒ `findSubtreeIds` → `[u-bmktck, u-oto]` | Câu 28 | UT_20 | UT_01 |
| 30 `hasManager` | `id` = Phòng Đào tạo ⇒ `hasActiveManager` → `true` | Câu 31: "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." | UT_14 | UT_01 |
| 33 còn nhân sự | `findEmployees` → 2 nhân sự (Đúng 2 lần rồi Sai) / `[]` (Sai ngay) | Câu 34 gọi `moveEmployee` cho từng nhân sự | UT_01 | UT_01, UT_15 |
| 33 – số lần lặp m = 0…6 | `findEmployees` → m nhân sự (n = 5, k = 3) | `{ moved: m, … }`; `moveEmployee` gọi đúng m lần, đúng thứ tự | UT_tcl0 … tcl(n+1) | – |

Bộ 20 test đi đúng 20 đường đi của hộp trắng: **UT_UC1.12_k đi đường Tck** (k = 1…20); UT_01…UT_15 cũng là DF1–DF15 của kiểm thử dòng dữ liệu, 7 test `tcl…` cài đặt bảng kiểm thử vòng lặp mục f. Vì vậy bộ test giữ được **C1 = C2 = C3 = 100%**, **V(G) = 15 đường cơ sở** và **All-du-paths** đã chứng minh ở phần hộp trắng. Các câu 29–31 (`RB4`) chỉ chạy khi mọi trường hợp lệ: UT_12, UT_13 khẳng định thêm `hasActiveManager` **chưa** được gọi.

*Dữ liệu kiểm thử lấy từ đâu:*
- **Từ hộp đen (18/20 ca):** mỗi ca lấy đúng giá trị bị thay ở cột *Dữ liệu kiểm thử* của một ca hộp đen đi đúng đường Tc tương ứng; các trường còn lại giữ **bộ D** (`14/02/2026`, `2150/QĐ-ĐHTL-TCCB-SN-2026`, `16/01/2026`, `QD_2150_SapNhap.pdf`, `Sáp nhập`, Phòng Hành chính). Thông báo lỗi mong đợi chép nguyên văn cột *Kết quả mong đợi*. Các ca TC_UC1.12_18, 19, 20, 36 trên giao diện chỉ quan sát được "không có trong danh sách"; ở mức đơn vị dữ liệu này được gửi thẳng vào hàm để kiểm tra lần kiểm tra lại phía máy chủ (`RB7`) và đầu ra mong đợi là thông báo máy chủ "Đơn vị nhận sáp nhập không hợp lệ".
- **Bổ sung từ hộp trắng (2 ca + 7 ca vòng lặp):** UT_16 (đơn vị không tồn tại) và UT_17 (Đơn vị nhận không tồn tại) cần cho 2a, 27a = Đúng nhưng không tạo được qua giao diện; 7 ca vòng lặp thay số nhân sự của Phòng Thiết bị (0…6).
- Các ca hộp đen khác chỉ đi lại nhánh đã có test nên không viết thêm: TC_UC1.12_02 (đơn vị đã sáp nhập) cùng nhánh 2b với UT_02; TC_UC1.12_06, 07 (ngày `00`, `29/02`) cùng nhánh với UT_04; TC_UC1.12_13, 14 cùng nhánh với UT_09; TC_UC1.12_38 (chỉ khoảng trắng) cùng nhánh với UT_05; TC_UC1.12_39 (khoảng trắng ở giữa) cùng nhánh với UT_06; TC_UC1.12_41 (hai trường sai) cùng đường với UT_03; TC_UC1.12_23–34, 37, 40 (các giá trị hợp lệ, biên và đơn vị có cả nhân sự lẫn đơn vị con) cùng đường với UT_01. Riêng TC_UC1.12_03 (nhấn "Hủy", `RB2`) xử lý trên giao diện, không gọi hàm.

**c) Bảng ca kiểm thử**

Ngoài đầu ra ghi trong bảng, mọi ca lỗi còn khẳng định **không thay đổi dữ liệu** (`expectNoChange()`: không gọi `moveEmployee`, `moveChildren`, `updateStatus`, `insertHistory`).

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (khác bộ D) | Giá trị stub quyết định nhánh | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.12_01 | Tc1 / DF1 | TC_UC1.12_22 | `id` = `u-ptb` (Phòng Thiết bị), bộ D | `findUnit` → Phòng Thiết bị, Phòng Hành chính (`active`); `findSubtreeIds` → `[]`; `hasActiveManager` → `false`; `findEmployees` → `[CB2026011, CB2026013]` | Trả về `{ moved: 2, message: "Sáp nhập thành công" }`; `moveEmployee` lần 1 `("CB2026011", "u-phc")`, lần 2 `("CB2026013", "u-phc")`; `moveChildren("u-ptb", "u-phc")`; `updateStatus("u-ptb", "merged")`; `insertHistory("u-ptb", "MERGE", { targetId: "u-phc", decisionNo, decisionDate, effectiveOn })` | Đạt |
| UT_UC1.12_02 | Tc2 / DF2 | TC_UC1.12_01 | `id` = `u-tth` (Trung tâm Tin học) | `findUnit` → `status: "dissolved"` | Lỗi "Đơn vị này không còn hoạt động" | Đạt |
| UT_UC1.12_03 | Tc3 / DF3 | TC_UC1.12_04 | `effectiveOn` = `""` | – (dừng trước khi tra Đơn vị nhận) | Lỗi "Ngày hiệu lực không được để trống" | Đạt |
| UT_UC1.12_04 | Tc4 / DF4 | TC_UC1.12_05 | `effectiveOn` = `"14-02-2026"` | – | Lỗi "Ngày hiệu lực không hợp lệ" | Đạt |
| UT_UC1.12_05 | Tc5 / DF5 | TC_UC1.12_08 | `decisionNo` = `""` | – | Lỗi "Số quyết định không được để trống" | Đạt |
| UT_UC1.12_06 | Tc6 / DF6 | TC_UC1.12_09 | `decisionNo` = `"2150/QĐ-ĐHTL@2026"` | – | Lỗi "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" | Đạt |
| UT_UC1.12_07 | Tc7 / DF7 | TC_UC1.12_10 | `decisionNo` = bộ D + `X×26` (51 ký tự) | – | Lỗi "Số quyết định không được vượt quá 50 ký tự" | Đạt |
| UT_UC1.12_08 | Tc8 / DF8 | TC_UC1.12_11 | `decisionDate` = `""` | – | Lỗi "Ngày quyết định không được để trống" | Đạt |
| UT_UC1.12_09 | Tc9 / DF9 | TC_UC1.12_12 | `decisionDate` = `"16-01-2026"` | – | Lỗi "Ngày quyết định không hợp lệ" | Đạt |
| UT_UC1.12_10 | Tc10 / DF10 | TC_UC1.12_15 | `decisionFile` = `""` | – | Lỗi "Vui lòng đính kèm file quyết định" | Đạt |
| UT_UC1.12_11 | Tc11 / DF11 | TC_UC1.12_16 | `reason` = `""` | – | Lỗi "Vui lòng chọn lý do sáp nhập" | Đạt |
| UT_UC1.12_12 | Tc12 / DF12 | TC_UC1.12_17 | `targetId` = `""` | – | Lỗi "Đơn vị nhận sáp nhập không được để trống"; `hasActiveManager` không được gọi | Đạt |
| UT_UC1.12_13 | Tc13 / DF13 | TC_UC1.12_18 | `targetId` = `u-tth` (Trung tâm Tin học) | `findUnit(u-tth)` → `status: "dissolved"` | Lỗi "Đơn vị nhận sáp nhập không hợp lệ"; `hasActiveManager` không được gọi | Đạt |
| UT_UC1.12_14 | Tc14 / DF14 | TC_UC1.12_21 | `id` = `u-pdt` (Phòng Đào tạo) | `hasActiveManager(u-pdt)` → `true` | Lỗi "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." | Đạt |
| UT_UC1.12_15 | Tc15 / DF15 | TC_UC1.12_35 | `id` = `u-ck` (Khoa Cơ khí), `targetId` = `u-ddt` (Khoa Điện - Điện tử), `reason` = `"Khác"` | `findEmployees(u-ck)` → `[]` | Trả về `{ moved: 0, message: "Sáp nhập thành công" }`; `moveEmployee` không được gọi; `moveChildren("u-ck", "u-ddt")`; `updateStatus("u-ck", "merged")`; `insertHistory("u-ck", "MERGE", …)` | Đạt |
| UT_UC1.12_16 | Tc16 | – (bổ sung từ hộp trắng) | `id` = `id-khong-ton-tai` | `findUnit` → `undefined` | Lỗi "Đơn vị này không còn hoạt động" | Đạt |
| UT_UC1.12_17 | Tc17 | – (bổ sung từ hộp trắng) | `targetId` = `id-khong-ton-tai` | `findUnit(targetId)` → `undefined` | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đạt |
| UT_UC1.12_18 | Tc18 | TC_UC1.12_19 | `targetId` = `u-ptnpm` (Phòng thí nghiệm Phần mềm) | `findUnit(u-ptnpm)` → `isLeaf: true` | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đạt |
| UT_UC1.12_19 | Tc19 | TC_UC1.12_20 | `targetId` = `u-ptb` (chính nó) | `findUnit(u-ptb)` → Phòng Thiết bị | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đạt |
| UT_UC1.12_20 | Tc20 | TC_UC1.12_36 | `id` = `u-ck`, `targetId` = `u-oto` (Bộ môn Ô tô) | `findSubtreeIds(u-ck)` → `[u-bmktck, u-oto]` | Lỗi "Đơn vị nhận sáp nhập không hợp lệ"; `findSubtreeIds` nhận `u-ck` | Đạt |
| UT_UC1.12_tcl0 | tcl0 | – (bổ sung từ hộp trắng) | `id` = `u-ptb`, bộ D | `findEmployees` → 0 nhân sự | `{ moved: 0, … }`; `moveEmployee` gọi 0 lần | Đạt |
| UT_UC1.12_tcl1 | tcl1 | – (bổ sung từ hộp trắng) | như trên | 1 nhân sự | `{ moved: 1, … }`; gọi 1 lần | Đạt |
| UT_UC1.12_tcl2 | tcl2 | – (bổ sung từ hộp trắng) | như trên | 2 nhân sự | `{ moved: 2, … }`; gọi 2 lần | Đạt |
| UT_UC1.12_tclk | tclk (k = 3) | – (bổ sung từ hộp trắng) | như trên | 3 nhân sự | `{ moved: 3, … }`; gọi 3 lần | Đạt |
| UT_UC1.12_tcl(n-1) | tcl(n−1) | – (bổ sung từ hộp trắng) | như trên | 4 nhân sự | `{ moved: 4, … }`; gọi 4 lần | Đạt |
| UT_UC1.12_tcln | tcln (n = 5) | – (bổ sung từ hộp trắng) | như trên | 5 nhân sự | `{ moved: 5, … }`; gọi 5 lần | Đạt |
| UT_UC1.12_tcl(n+1) | tcl(n+1) | – (bổ sung từ hộp trắng) | như trên | 6 nhân sự | `{ moved: 6, … }`; gọi 6 lần | Đạt |

**d) Mã kiểm thử**

```ts
describe("mergeOrgUnit – UC 1.12 Sáp nhập đơn vị tổ chức nhân sự", () => {
  // "CSDL có sẵn" của bảng ca kiểm thử hộp đen UC 1.12
  const UNITS = [
    { id: "u-ptb", name: "Phòng Thiết bị", status: "active", isLeaf: false },
    { id: "u-phc", name: "Phòng Hành chính", status: "active", isLeaf: false },
    { id: "u-ck", name: "Khoa Cơ khí", status: "active", isLeaf: false },
    { id: "u-bmktck", name: "Bộ môn Kỹ thuật cơ khí", status: "active", isLeaf: false },
    { id: "u-oto", name: "Bộ môn Ô tô", status: "active", isLeaf: false },
    { id: "u-ddt", name: "Khoa Điện - Điện tử", status: "active", isLeaf: false },
    { id: "u-pdt", name: "Phòng Đào tạo", status: "active", isLeaf: false }, // có "Trưởng phòng"
    { id: "u-tth", name: "Trung tâm Tin học", status: "dissolved", isLeaf: false },
    { id: "u-pqt", name: "Phòng Quản trị", status: "merged", isLeaf: false },
    { id: "u-ptnpm", name: "Phòng thí nghiệm Phần mềm", status: "active", isLeaf: true }, // đơn vị nút
  ];
  const SUBTREE: Record<string, string[]> = { "u-ck": ["u-bmktck", "u-oto"] }; // đơn vị trực thuộc
  const MANAGED = ["u-pdt"]; // đơn vị còn nhân sự giữ chức vụ quản lý
  const STAFF: Record<string, { id: string }[]> = {
    "u-ptb": [{ id: "CB2026011" }, { id: "CB2026013" }], // Khoa Cơ khí không có nhân sự trực tiếp
  };
  // "Bộ D" của hộp đen: Ngày hiệu lực, Số QĐ (25 ký tự), Ngày QĐ, File, Lý do, Đơn vị nhận
  const D = {
    effectiveOn: "14/02/2026",
    decisionNo: "2150/QĐ-ĐHTL-TCCB-SN-2026",
    decisionDate: "16/01/2026",
    decisionFile: "QD_2150_SapNhap.pdf",
    reason: "Sáp nhập",
    targetId: "u-phc",
  };
  const X = (n: number) => "X".repeat(n); // X×n của hộp đen

  function givenOrgData(staff = STAFF) {
    vi.mocked(db.findUnit).mockImplementation(async (id) => UNITS.find((u) => u.id === id));
    vi.mocked(db.findSubtreeIds).mockImplementation(async (id) => SUBTREE[id] ?? []);
    vi.mocked(db.hasActiveManager).mockImplementation(async (id) => MANAGED.includes(id));
    vi.mocked(db.findEmployees).mockImplementation(async (id) => staff[id] ?? []);
  }

  function expectNoChange() {
    expect(db.moveEmployee).not.toHaveBeenCalled();
    expect(db.moveChildren).not.toHaveBeenCalled();
    expect(db.updateStatus).not.toHaveBeenCalled();
    expect(db.insertHistory).not.toHaveBeenCalled();
  }

  test("UT_UC1.12_01 Test_MergeOrgUnit_BoDuLieuHopLe_SapNhapVaChuyenNhanSu", async () => {
    // Tc1 – Dữ liệu: TC_UC1.12_22 (bộ D)
    givenOrgData();
    const res = await mergeOrgUnit("u-ptb", D);
    expect(res).toEqual({ moved: 2, message: "Sáp nhập thành công" });
    expect(db.hasActiveManager).toHaveBeenCalledWith("u-ptb");
    expect(db.moveEmployee).toHaveBeenNthCalledWith(1, "CB2026011", "u-phc");
    expect(db.moveEmployee).toHaveBeenNthCalledWith(2, "CB2026013", "u-phc");
    expect(db.moveChildren).toHaveBeenCalledWith("u-ptb", "u-phc");
    expect(db.updateStatus).toHaveBeenCalledWith("u-ptb", "merged");
    expect(db.insertHistory).toHaveBeenCalledWith("u-ptb", "MERGE", {
      targetId: "u-phc", decisionNo: "2150/QĐ-ĐHTL-TCCB-SN-2026", decisionDate: "16/01/2026", effectiveOn: "14/02/2026",
    });
  });

  test("UT_UC1.12_02 Test_MergeOrgUnit_DonViDaGiaiThe_BaoLoi", async () => {
    // Tc2 – Dữ liệu: TC_UC1.12_01
    givenOrgData();
    await expect(mergeOrgUnit("u-tth", D)).rejects.toThrow("Đơn vị này không còn hoạt động");
    expectNoChange();
  });

  test("UT_UC1.12_03 Test_MergeOrgUnit_NgayHieuLucTrong_BaoLoi", async () => {
    // Tc3 – Dữ liệu: TC_UC1.12_04
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, effectiveOn: "" })).rejects.toThrow("Ngày hiệu lực không được để trống");
    expectNoChange();
  });

  test("UT_UC1.12_04 Test_MergeOrgUnit_NgayHieuLucSaiDinhDang_BaoLoi", async () => {
    // Tc4 – Dữ liệu: TC_UC1.12_05
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, effectiveOn: "14-02-2026" })).rejects.toThrow("Ngày hiệu lực không hợp lệ");
    expectNoChange();
  });

  test("UT_UC1.12_05 Test_MergeOrgUnit_SoQuyetDinhTrong_BaoLoi", async () => {
    // Tc5 – Dữ liệu: TC_UC1.12_08
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, decisionNo: "" })).rejects.toThrow("Số quyết định không được để trống");
    expectNoChange();
  });

  test("UT_UC1.12_06 Test_MergeOrgUnit_SoQuyetDinhCoKyTuDacBiet_BaoLoi", async () => {
    // Tc6 – Dữ liệu: TC_UC1.12_09
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, decisionNo: "2150/QĐ-ĐHTL@2026" }))
      .rejects.toThrow("Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -");
    expectNoChange();
  });

  test("UT_UC1.12_07 Test_MergeOrgUnit_SoQuyetDinh51KyTu_BaoLoi", async () => {
    // Tc7 – Dữ liệu: TC_UC1.12_10
    givenOrgData();
    const no51 = D.decisionNo + X(26);
    expect(no51).toHaveLength(51);
    await expect(mergeOrgUnit("u-ptb", { ...D, decisionNo: no51 })).rejects.toThrow("Số quyết định không được vượt quá 50 ký tự");
    expectNoChange();
  });

  test("UT_UC1.12_08 Test_MergeOrgUnit_NgayQuyetDinhTrong_BaoLoi", async () => {
    // Tc8 – Dữ liệu: TC_UC1.12_11
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, decisionDate: "" })).rejects.toThrow("Ngày quyết định không được để trống");
    expectNoChange();
  });

  test("UT_UC1.12_09 Test_MergeOrgUnit_NgayQuyetDinhSaiDinhDang_BaoLoi", async () => {
    // Tc9 – Dữ liệu: TC_UC1.12_12
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, decisionDate: "16-01-2026" })).rejects.toThrow("Ngày quyết định không hợp lệ");
    expectNoChange();
  });

  test("UT_UC1.12_10 Test_MergeOrgUnit_ChuaDinhKemFile_BaoLoi", async () => {
    // Tc10 – Dữ liệu: TC_UC1.12_15
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, decisionFile: "" })).rejects.toThrow("Vui lòng đính kèm file quyết định");
    expectNoChange();
  });

  test("UT_UC1.12_11 Test_MergeOrgUnit_ChuaChonLyDo_BaoLoi", async () => {
    // Tc11 – Dữ liệu: TC_UC1.12_16
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, reason: "" })).rejects.toThrow("Vui lòng chọn lý do sáp nhập");
    expectNoChange();
  });

  test("UT_UC1.12_12 Test_MergeOrgUnit_DonViNhanTrong_BaoLoi", async () => {
    // Tc12 – Dữ liệu: TC_UC1.12_17
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, targetId: "" })).rejects.toThrow("Đơn vị nhận sáp nhập không được để trống");
    expect(db.hasActiveManager).not.toHaveBeenCalled();
    expectNoChange();
  });

  test("UT_UC1.12_13 Test_MergeOrgUnit_DonViNhanDaGiaiThe_BaoLoi", async () => {
    // Tc13 – Dữ liệu: TC_UC1.12_18 (máy chủ kiểm tra lại dù danh sách đã lọc – RB7)
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, targetId: "u-tth" })).rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
    expect(db.hasActiveManager).not.toHaveBeenCalled();
    expectNoChange();
  });

  test("UT_UC1.12_14 Test_MergeOrgUnit_ConChucVuQuanLy_BaoLoi", async () => {
    // Tc14 – Dữ liệu: TC_UC1.12_21
    givenOrgData();
    await expect(mergeOrgUnit("u-pdt", D))
      .rejects.toThrow("Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập.");
    expectNoChange();
  });

  test("UT_UC1.12_15 Test_MergeOrgUnit_DonViCoDonViConKhongCoNhanSu_ChuyenDonViCon", async () => {
    // Tc15 – Dữ liệu: TC_UC1.12_35 (vòng lặp chạy 0 lần)
    givenOrgData();
    const res = await mergeOrgUnit("u-ck", { ...D, targetId: "u-ddt", reason: "Khác" });
    expect(res).toEqual({ moved: 0, message: "Sáp nhập thành công" });
    expect(db.moveEmployee).not.toHaveBeenCalled();
    expect(db.moveChildren).toHaveBeenCalledWith("u-ck", "u-ddt");
    expect(db.updateStatus).toHaveBeenCalledWith("u-ck", "merged");
    expect(db.insertHistory).toHaveBeenCalledWith("u-ck", "MERGE", {
      targetId: "u-ddt", decisionNo: D.decisionNo, decisionDate: D.decisionDate, effectiveOn: D.effectiveOn,
    });
  });

  test("UT_UC1.12_16 Test_MergeOrgUnit_DonViKhongTonTai_BaoLoi", async () => {
    // Tc16 – Dữ liệu bổ sung từ hộp trắng (giao diện chỉ chọn được đơn vị có trên cây)
    givenOrgData();
    await expect(mergeOrgUnit("id-khong-ton-tai", D)).rejects.toThrow("Đơn vị này không còn hoạt động");
    expectNoChange();
  });

  test("UT_UC1.12_17 Test_MergeOrgUnit_DonViNhanKhongTonTai_BaoLoi", async () => {
    // Tc17 – Dữ liệu bổ sung từ hộp trắng (danh sách Đơn vị nhận chỉ có đơn vị có thật)
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, targetId: "id-khong-ton-tai" })).rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
    expectNoChange();
  });

  test("UT_UC1.12_18 Test_MergeOrgUnit_DonViNhanLaDonViNut_BaoLoi", async () => {
    // Tc18 – Dữ liệu: TC_UC1.12_19
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, targetId: "u-ptnpm" })).rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
    expectNoChange();
  });

  test("UT_UC1.12_19 Test_MergeOrgUnit_DonViNhanLaChinhNo_BaoLoi", async () => {
    // Tc19 – Dữ liệu: TC_UC1.12_20
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, targetId: "u-ptb" })).rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
    expectNoChange();
  });

  test("UT_UC1.12_20 Test_MergeOrgUnit_DonViNhanLaDonViCon_BaoLoi", async () => {
    // Tc20 – Dữ liệu: TC_UC1.12_36
    givenOrgData();
    await expect(mergeOrgUnit("u-ck", { ...D, targetId: "u-oto" })).rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
    expect(db.findSubtreeIds).toHaveBeenCalledWith("u-ck");
    expectNoChange();
  });

  // Kiểm thử vòng lặp for ở câu 33: số lần lặp = số nhân sự trực tiếp, n = 5, k = 3.
  // Dữ liệu bổ sung từ hộp trắng (tcl0 … tcl(n+1)); đơn vị và bộ D lấy từ TC_UC1.12_22.
  test.each([
    ["tcl0", 0], ["tcl1", 1], ["tcl2", 2], ["tclk", 3], ["tcl(n-1)", 4], ["tcln", 5], ["tcl(n+1)", 6],
  ])("UT_UC1.12_%s Test_MergeOrgUnit_VongLap%iNhanSu_ChuyenDuNhanSu", async (_, m) => {
    const list = Array.from({ length: m }, (_, i) => ({ id: `CB20260${10 + i}` }));
    givenOrgData({ "u-ptb": list });
    const res = await mergeOrgUnit("u-ptb", D);
    expect(res).toEqual({ moved: m, message: "Sáp nhập thành công" });
    expect(db.moveEmployee).toHaveBeenCalledTimes(m);
    list.forEach((e, i) => expect(db.moveEmployee).toHaveBeenNthCalledWith(i + 1, e.id, "u-phc"));
    expect(db.updateStatus).toHaveBeenCalledWith("u-ptb", "merged");
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenOrgData()` cài 4 stub đọc (`findUnit`, `findSubtreeIds`, `hasActiveManager`, `findEmployees`) theo "CSDL giả" `UNITS`, `SUBTREE`, `MANAGED`, `STAFF` ở mục b. Vì câu 1 và câu 25 cùng gọi `findUnit`, "CSDL giả" luôn chứa cả đơn vị cần sáp nhập lẫn Đơn vị nhận; truyền `id` hoặc `targetId` không có trong `UNITS` là cách tạo 2a hoặc 27a = Đúng. `D` là bộ D của hộp đen; mỗi ca chỉ ghi đè trường ở cột *Đầu vào*, ví dụ `{ ...D, targetId: "u-ptnpm" }`.
- **Act** (thực hiện) ← cột *Đầu vào*: gọi `await mergeOrgUnit(id, body)` một lần.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*:
  - Giá trị trả về kiểm tra bằng `expect(res).toEqual({ moved, message })`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`, thông báo chép đúng cột *Kết quả mong đợi* của ca hộp đen.
  - `expectNoChange()` khẳng định 4 lời gọi ghi (`moveEmployee`, `moveChildren`, `updateStatus`, `insertHistory`) không xảy ra – tức "đơn vị vẫn Đang hoạt động, dữ liệu không đổi" của hộp đen.
  - Ở ca thành công, `toHaveBeenNthCalledWith(i, …)` kiểm tra nhân sự thứ i được chuyển sang đúng Đơn vị nhận (câu 34), `toHaveBeenCalledWith(...)` kiểm tra tham số của `moveChildren`, `updateStatus`, `insertHistory` (câu 35–37).
  - UT_07 khẳng định chuỗi 51 ký tự có độ dài đúng 51 trước khi gọi hàm. UT_12, UT_13 khẳng định `hasActiveManager` chưa được gọi (đúng thứ tự `RB3 → RB4`); UT_20 khẳng định `findSubtreeIds` nhận đúng mã đơn vị cần sáp nhập.

*Cách `test.each` sinh 7 test vòng lặp:* bảng 7 trường hợp ở mục f phần hộp trắng được chép thành mảng 7 phần tử `[tên trường hợp, m]`. `test.each(mảng)(tên, hàm)` chạy hàm test một lần cho **mỗi phần tử**, truyền phần tử đó làm tham số `(_, m)` (`_` là tên trường hợp, chỉ dùng để đặt tên). Trong tên test, `%s` được thay bằng phần tử thứ nhất và `%i` bằng số nguyên m, nên phần tử `["tcl0", 0]` sinh test `UT_UC1.12_tcl0 Test_MergeOrgUnit_VongLap0NhanSu_ChuyenDuNhanSu`, phần tử `["tcl(n+1)", 6]` sinh test `UT_UC1.12_tcl(n+1) Test_MergeOrgUnit_VongLap6NhanSu_ChuyenDuNhanSu`. Mỗi lần chạy, thân test tạo danh sách m nhân sự (`CB2026010`, `CB2026011`, …), cài vào `givenOrgData({ "u-ptb": list })` để câu 33 lặp đúng m lần, rồi khẳng định `moveEmployee` được gọi đúng m lần (`toHaveBeenCalledTimes(m)`) và lần thứ i nhận nhân sự thứ i. Kết quả là **7 test riêng biệt**, có tên riêng, chạy và báo kết quả độc lập, trong khi phần thân test chỉ viết một lần.

*Kết quả chạy* (`npx vitest run tests/org-units.test.ts --reporter=verbose`, phần UC 1.12): **27/27 test đạt** (20 test `UT_UC1.12_01…20` + 7 test vòng lặp). *Độ bao phủ* trên hàm `mergeOrgUnit`: **100% câu lệnh, 100% nhánh** (v8), khớp kết quả tính tay ở phần hộp trắng.

---

### KIỂM THỬ ĐƠN VỊ - KẾT QUẢ CỦA NGUYỄN HẢI NINH

**a) Kết quả chạy** – lệnh `npx vitest run tests/org-units.test.ts --reporter=verbose`

```text
 ✓ UT_UC1.8_01 Test_CreateOrgUnit_DuLieuHopLeTenCoKhoangTrang_TaoThanhCong 3ms
 ✓ UT_UC1.8_02 Test_CreateOrgUnit_DonViChaKhongTonTai_BaoLoi 1ms
 ✓ UT_UC1.8_03 Test_CreateOrgUnit_DonViChaDaGiaiThe_BaoLoi 0ms
 ✓ UT_UC1.8_04 Test_CreateOrgUnit_DonViChaLaDonViNut_BaoLoi 0ms
 ✓ UT_UC1.8_05 Test_CreateOrgUnit_TenTrongVaMaSai_ChiBaoLoiTen 0ms
 ✓ UT_UC1.8_06 Test_CreateOrgUnit_TenCoKyTuDacBiet_BaoLoi 2ms
 ✓ UT_UC1.8_07 Test_CreateOrgUnit_TenDai256KyTu_BaoLoi 0ms
 ✓ UT_UC1.8_08 Test_CreateOrgUnit_MaTrong_BaoLoi 0ms
 ✓ UT_UC1.8_09 Test_CreateOrgUnit_MaCoChuThuongKhoangTrang_BaoLoi 0ms
 ✓ UT_UC1.8_10 Test_CreateOrgUnit_MaDai51KyTu_BaoLoi 0ms
 ✓ UT_UC1.8_11 Test_CreateOrgUnit_ChuaChonLoai_BaoLoi 0ms
 ✓ UT_UC1.8_12 Test_CreateOrgUnit_NgayThanhLapKhongCoThat_BaoLoi 0ms
 ✓ UT_UC1.8_13 Test_CreateOrgUnit_NgayThanhLapSauHomNay_BaoLoi 0ms
 ✓ UT_UC1.8_14 Test_CreateOrgUnit_EmailThieuAcong_BaoLoi 0ms
 ✓ UT_UC1.8_15 Test_CreateOrgUnit_SoDienThoaiCoDauGach_BaoLoi 0ms
 ✓ UT_UC1.8_16 Test_CreateOrgUnit_MaDaTonTai_BaoLoi 0ms
 ✓ UT_UC1.8_17 Test_CreateOrgUnit_ChiNhapTruongBatBuocDonViNut_TaoThanhCong 0ms
 ✓ UT_UC1.10_01 Test_DissolveOrgUnit_CoDonViConTuyChonB_GiaiTheVaChuyenDonViCon 2ms
 ✓ UT_UC1.10_02 Test_DissolveOrgUnit_KhongTimThayDonVi_BaoLoi 0ms
 ✓ UT_UC1.10_03 Test_DissolveOrgUnit_DonViDaGiaiThe_BaoLoi 0ms
 ✓ UT_UC1.10_04 Test_DissolveOrgUnit_NgayHieuLucTrong_BaoLoi 0ms
 ✓ UT_UC1.10_05 Test_DissolveOrgUnit_NgayHieuLucSaiDinhDang_BaoLoi 0ms
 ✓ UT_UC1.10_06 Test_DissolveOrgUnit_SoQuyetDinhChiKhoangTrang_BaoLoi 0ms
 ✓ UT_UC1.10_07 Test_DissolveOrgUnit_SoQuyetDinhCoKyTuDacBiet_BaoLoi 0ms
 ✓ UT_UC1.10_08 Test_DissolveOrgUnit_SoQuyetDinh51KyTu_BaoLoi 0ms
 ✓ UT_UC1.10_09 Test_DissolveOrgUnit_NgayQuyetDinhTrong_BaoLoi 0ms
 ✓ UT_UC1.10_10 Test_DissolveOrgUnit_NgayQuyetDinh32_BaoLoi 0ms
 ✓ UT_UC1.10_11 Test_DissolveOrgUnit_ChuaDinhKemFile_BaoLoi 0ms
 ✓ UT_UC1.10_12 Test_DissolveOrgUnit_ChuaChonLyDo_BaoLoi 0ms
 ✓ UT_UC1.10_13 Test_DissolveOrgUnit_TuyChonBChuaChonDonViChaMoi_BaoLoi 0ms
 ✓ UT_UC1.10_14 Test_DissolveOrgUnit_ConChucVuQuanLy_BaoLoi 0ms
 ✓ UT_UC1.10_15 Test_DissolveOrgUnit_CoDonViConTuyChonA_GiaiTheCaDonViCon 0ms
 ✓ UT_UC1.10_16 Test_DissolveOrgUnit_KhongCoDonViCon_GiaiTheThanhCong 0ms
 ✓ UT_UC1.10_17 Test_DissolveOrgUnit_TuyChonAKhongCoDonViCon_GiaiTheThanhCong 0ms
 ✓ UT_UC1.10_tcl0 Test_DissolveOrgUnit_VongLap_0_DonViCon_GiaiTheThanhCong 0ms
 ✓ UT_UC1.10_tcl1 Test_DissolveOrgUnit_VongLap_1_DonViCon_GiaiTheThanhCong 0ms
 ✓ UT_UC1.10_tcl2 Test_DissolveOrgUnit_VongLap_2_DonViCon_GiaiTheThanhCong 0ms
 ✓ UT_UC1.10_tclk Test_DissolveOrgUnit_VongLap_3_DonViCon_GiaiTheThanhCong 0ms
 ✓ UT_UC1.10_tcl(n-1) Test_DissolveOrgUnit_VongLap_4_DonViCon_GiaiTheThanhCong 0ms
 ✓ UT_UC1.10_tcln Test_DissolveOrgUnit_VongLap_5_DonViCon_GiaiTheThanhCong 0ms
 ✓ UT_UC1.10_tcl(n+1) Test_DissolveOrgUnit_VongLap_6_DonViCon_GiaiTheThanhCong 0ms
 ✓ UT_UC1.12_01 Test_MergeOrgUnit_BoDuLieuHopLe_SapNhapVaChuyenNhanSu 1ms
 ✓ UT_UC1.12_02 Test_MergeOrgUnit_DonViDaGiaiThe_BaoLoi 0ms
 ✓ UT_UC1.12_03 Test_MergeOrgUnit_NgayHieuLucTrong_BaoLoi 0ms
 ✓ UT_UC1.12_04 Test_MergeOrgUnit_NgayHieuLucSaiDinhDang_BaoLoi 0ms
 ✓ UT_UC1.12_05 Test_MergeOrgUnit_SoQuyetDinhTrong_BaoLoi 0ms
 ✓ UT_UC1.12_06 Test_MergeOrgUnit_SoQuyetDinhCoKyTuDacBiet_BaoLoi 0ms
 ✓ UT_UC1.12_07 Test_MergeOrgUnit_SoQuyetDinh51KyTu_BaoLoi 0ms
 ✓ UT_UC1.12_08 Test_MergeOrgUnit_NgayQuyetDinhTrong_BaoLoi 0ms
 ✓ UT_UC1.12_09 Test_MergeOrgUnit_NgayQuyetDinhSaiDinhDang_BaoLoi 0ms
 ✓ UT_UC1.12_10 Test_MergeOrgUnit_ChuaDinhKemFile_BaoLoi 0ms
 ✓ UT_UC1.12_11 Test_MergeOrgUnit_ChuaChonLyDo_BaoLoi 0ms
 ✓ UT_UC1.12_12 Test_MergeOrgUnit_DonViNhanTrong_BaoLoi 0ms
 ✓ UT_UC1.12_13 Test_MergeOrgUnit_DonViNhanDaGiaiThe_BaoLoi 0ms
 ✓ UT_UC1.12_14 Test_MergeOrgUnit_ConChucVuQuanLy_BaoLoi 0ms
 ✓ UT_UC1.12_15 Test_MergeOrgUnit_DonViCoDonViConKhongCoNhanSu_ChuyenDonViCon 0ms
 ✓ UT_UC1.12_16 Test_MergeOrgUnit_DonViKhongTonTai_BaoLoi 0ms
 ✓ UT_UC1.12_17 Test_MergeOrgUnit_DonViNhanKhongTonTai_BaoLoi 0ms
 ✓ UT_UC1.12_18 Test_MergeOrgUnit_DonViNhanLaDonViNut_BaoLoi 0ms
 ✓ UT_UC1.12_19 Test_MergeOrgUnit_DonViNhanLaChinhNo_BaoLoi 0ms
 ✓ UT_UC1.12_20 Test_MergeOrgUnit_DonViNhanLaDonViCon_BaoLoi 0ms
 ✓ UT_UC1.12_tcl0 Test_MergeOrgUnit_VongLap0NhanSu_ChuyenDuNhanSu 0ms
 ✓ UT_UC1.12_tcl1 Test_MergeOrgUnit_VongLap1NhanSu_ChuyenDuNhanSu 0ms
 ✓ UT_UC1.12_tcl2 Test_MergeOrgUnit_VongLap2NhanSu_ChuyenDuNhanSu 0ms
 ✓ UT_UC1.12_tclk Test_MergeOrgUnit_VongLap3NhanSu_ChuyenDuNhanSu 0ms
 ✓ UT_UC1.12_tcl(n-1) Test_MergeOrgUnit_VongLap4NhanSu_ChuyenDuNhanSu 0ms
 ✓ UT_UC1.12_tcln Test_MergeOrgUnit_VongLap5NhanSu_ChuyenDuNhanSu 0ms
 ✓ UT_UC1.12_tcl(n+1) Test_MergeOrgUnit_VongLap6NhanSu_ChuyenDuNhanSu 0ms
 Test Files  1 passed (1)
      Tests  68 passed (68)
   Duration  419ms
```

**b) Độ bao phủ trên mã theo đặc tả** (bộ đo v8 của Vitest)

```text
----------------------|---------|----------|---------|---------
File                  | % Stmts | % Branch | % Funcs | % Lines
----------------------|---------|----------|---------|---------
org-units.service.ts  |     100 |      100 |     100 |     100
----------------------|---------|----------|---------|---------
```

Công cụ xác nhận bộ test đạt **100% câu lệnh (C1)** và **100% nhánh (C2)** trên cả 3 hàm. Bộ đo v8 không tách điều kiện con của `||` / `&&`; kết luận **C3 = 100%** dựa vào việc bộ test có đủ các ca C3 của hộp trắng: Tc17 của UC 1.8, Tc16 của UC 1.10 và Tc16–Tc20 của UC 1.12. Bảy test vòng lặp của mỗi hàm `dissolveOrgUnit`, `mergeOrgUnit` phủ đủ 7 trường hợp `0, 1, 2, k, n−1, n, n+1` của mục kiểm thử vòng lặp.

**c) Đối chiếu kết quả với đặc tả**

Cả 68 test đều đạt. Với dữ liệu lấy từ hộp đen, hàm cho đúng kết quả mong đợi của đặc tả ở mọi nhánh: thông báo lỗi, thứ tự kiểm tra (`RB1`–`RB3`, `RB5` của UC 1.8; `RB1`, `RB3`–`RB5`, `RB8` của UC 1.10; `RB1`, `RB3`–`RB5`, `RB8` của UC 1.12; riêng hộp xác nhận / nút "Hủy" (`RB4` của UC 1.8, `RB2` của UC 1.10, 1.12) xử lý trên giao diện) và các lời gọi ghi CSDL. Hai sai khác của bản mã rút gọn trước đây ở UC 1.12 (không kiểm tra trạng thái Đơn vị nhận; không chuyển đơn vị con) nay đã được mã theo đặc tả xử lý và được UT_UC1.12_13 (dữ liệu TC_UC1.12_18), UT_UC1.12_15 (dữ liệu TC_UC1.12_35) xác nhận. Phần này **không ghi nhận sai khác** giữa mã đơn vị và đặc tả.

Kết luận trên chỉ áp dụng cho mã đầy đủ theo đặc tả được trình bày ở phần hộp trắng. Đây không phải backend HRMS; hành vi trên hệ thống thật được đánh giá ở phần kiểm thử tự động.

**Tổng hợp kiểm thử đơn vị – Nguyễn Hải Ninh (2351170609)**

| Use Case | Đơn vị (hàm) | Số test (Tc + vòng lặp) | Đạt | Không đạt | Bao phủ câu lệnh / nhánh |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1.8 Tạo mới đơn vị tổ chức nhân sự | `createOrgUnit()` | 17 (17 + 0) | 17 | 0 | 100% / 100% |
| 1.10 Giải thể đơn vị tổ chức nhân sự | `dissolveOrgUnit()` | 24 (17 + 7) | 24 | 0 | 100% / 100% |
| 1.12 Sáp nhập đơn vị tổ chức nhân sự | `mergeOrgUnit()` | 27 (20 + 7) | 27 | 0 | 100% / 100% |
| **Tổng** | | **68** | **68** | **0** | |
