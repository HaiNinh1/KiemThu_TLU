**Ngô Đức Nam Khánh – 2351060452**

**Phân hệ: Hợp đồng Lao động & Khen thưởng - Kỷ luật**

**Kiểm thử đơn vị (Unit testing)**

*Đơn vị kiểm thử:* `createContract()` (UC 1.25), `updateContract()` (UC 1.27), `terminateContract()` (UC 1.28) trong `src/contracts/contracts.service.ts`. Lớp truy cập CSDL `src/contracts/db.ts` được thay bằng stub. Tệp kiểm thử: `tests/contracts.test.ts`.

*Phần dùng chung của tệp kiểm thử:*

```ts
import { beforeEach, describe, expect, test, vi } from "vitest";
import { createContract, terminateContract, updateContract } from "../src/contracts/contracts.service";
import { db } from "../src/contracts/db";

vi.mock("../src/contracts/db");

const HOM_NAY = "2026-10-09";
const L1 = { id: "L1", name: "Hợp đồng xác định thời hạn", minMonths: 12, maxMonths: 36 };
const NV = {
  CB2026101: { id: "CB2026101", contractStatus: "none" },
  CB2026105: { id: "CB2026105", contractStatus: "valid" },
  CB2026113: { id: "CB2026113", contractStatus: "none" },
  CB2026114: { id: "CB2026114", contractStatus: "none" },
  CB2026115: { id: "CB2026115", contractStatus: "none" },
};
const HD = {
  "HĐ-2026-130": { id: "HĐ-2026-130", status: "not_effective", effectiveFrom: "2026-10-19", employeeId: "CB2026130" },
  "HĐ-2025-131": { id: "HĐ-2025-131", status: "valid", effectiveFrom: "2025-10-01", employeeId: "CB2026131" },
  "HĐ-2026-134": { id: "HĐ-2026-134", status: "not_effective", effectiveFrom: "2026-10-09", employeeId: "CB2026134" },
  "HĐ-2025-120": { id: "HĐ-2025-120", status: "valid", effectiveFrom: "2025-10-01", effectiveTo: "2027-09-30", employeeId: "CB2026120" },
  "HĐ-2025-121": { id: "HĐ-2025-121", status: "valid", effectiveFrom: "2025-10-01", effectiveTo: "2027-09-30", employeeId: "CB2026121" },
  "HĐ-2026-123": { id: "HĐ-2026-123", status: "not_effective", effectiveFrom: "2026-10-20", effectiveTo: "2027-10-19", employeeId: "CB2026122" },
};
const SO_HD_DA_CO = "HĐ-2026-101";
const HOP_DONG_MOI = { contractTypeId: "L1", contractNo: "HĐ-2026-101", effectiveFrom: "2026-10-10", effectiveTo: "2027-10-09" };

function givenContractData({ soHdDaCo = [] } = {}) {
  vi.mocked(db.today).mockReturnValue(HOM_NAY);
  vi.mocked(db.findEmployee).mockImplementation(async (id) => NV[id]);
  vi.mocked(db.findActiveContractType).mockImplementation(async (id) => (id === "L1" ? L1 : null));
  vi.mocked(db.findContractByNo).mockImplementation(async (no) => (soHdDaCo.includes(no) ? { contractNo: no } : null));
  vi.mocked(db.findOtherContractByNo).mockImplementation(async (no) => (no === SO_HD_DA_CO ? { contractNo: no } : null));
  vi.mocked(db.insertContract).mockImplementation(async (employeeId, data) => ({ employeeId, ...data }));
  vi.mocked(db.findContract).mockImplementation(async (id) => HD[id]);
  vi.mocked(db.updateContract).mockImplementation(async (id, data) => ({ ...HD[id], ...data }));
  vi.mocked(db.countValidContracts).mockImplementation(async (employeeId) => (employeeId === "CB2026121" ? 1 : 0));
}

beforeEach(() => {
  vi.resetAllMocks();
});
```

- `HOM_NAY = "2026-10-09"` là giá trị stub `db.today()` trả về, giống quy ước "hôm nay" của phần hộp trắng.
- `L1` là loại hợp đồng xác định thời hạn đang sử dụng (thời hạn 12–36 tháng); loại `L2` đã ngừng sử dụng nên `findActiveContractType("L2")` trả về `null`.
- `NV`, `HD` là nhân sự và hợp đồng mẫu khớp với dữ liệu ở phần hộp trắng; `givenContractData(...)` dựng stub dùng chung cho cả ba hàm, tham số `soHdDaCo` cho biết số hợp đồng nào đã tồn tại.

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.25: THÊM MỚI HỢP ĐỒNG LAO ĐỘNG

*Đơn vị kiểm thử:* hàm `createContract(employeeId, data)`; mã kiểm thử nằm trong khối `describe("createContract …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function createContract(employeeId, data) {
  const employee = await db.findEmployee(employeeId);                  // 1
  if (!employee || employee.contractStatus === "valid")                // 2
    throw new Error("Không thể tạo hợp đồng mới");                     // 3
  const type = await db.findActiveContractType(data.contractTypeId);   // 4
  if (!type)                                                           // 5
    throw new Error("Loại hợp đồng đã ngừng sử dụng");                 // 6
  if (data.effectiveTo <= data.effectiveFrom)                          // 7
    throw new Error("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"); // 8
  const existing = await db.findContractByNo(data.contractNo);         // 9
  if (existing)                                                        // 10
    throw new Error("Số hợp đồng đã tồn tại");                         // 11
  const contract = await db.insertContract(employeeId, data);          // 12
  return contract;                                                     // 13
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `employeeId`, `data` (`contractTypeId`, `contractNo`, `effectiveFrom`, `effectiveTo`) và **giá trị do CSDL trả về** ở câu 1 (`db.findEmployee`), câu 4 (`db.findActiveContractType`), câu 9 (`db.findContractByNo`). Ba lời gọi này được thay bằng **stub** (dựng bởi `givenContractData`), nhờ đó test điều khiển được hàm đi vào nhánh mong muốn. *Đầu ra của đơn vị* là giá trị `return` ở câu 13 hoặc lỗi `throw` ở câu 3, 6, 8, 11; ngoài ra còn kiểm tra **tác dụng phụ** – câu 12 `db.insertContract` có được gọi hay không (có gọi nghĩa là đã ghi hợp đồng vào CSDL).

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 2 `!employee` (2a) | Đ | `employeeId` = `UUID-0` → stub `findEmployee` → `undefined` | Câu 3: lỗi "Không thể tạo hợp đồng mới"; `insertContract` không được gọi | UT_02 |
| Câu 2 `employee.contractStatus === "valid"` (2b) | Đ | Stub `findEmployee` → nhân sự `contractStatus: "valid"` (CB2026105) | Như câu 3 ở trên | UT_03 |
| | S | Stub `findEmployee` → nhân sự `contractStatus: "none"` | (đi tiếp câu 4) | UT_01, 04, 05, 06 |
| Câu 5 `if (!type)` | Đ | `contractTypeId` = `L2` → stub `findActiveContractType` → `null` | Câu 6: lỗi "Loại hợp đồng đã ngừng sử dụng"; `insertContract` không được gọi | UT_04 |
| | S | `contractTypeId` = `L1` → stub trả về `L1` | (đi tiếp câu 7) | UT_01, 05, 06 |
| Câu 7 `data.effectiveTo <= data.effectiveFrom` | Đ | `effectiveTo` = `2026-01-01` ≤ `effectiveFrom` = `2026-10-10` | Câu 8: lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"; `insertContract` không được gọi | UT_05 |
| | S | `effectiveTo` = `2027-10-09` > `effectiveFrom` | (đi tiếp câu 9) | UT_01, 06 |
| Câu 10 `if (existing)` | Đ | Stub `findContractByNo("HĐ-2026-101")` → hợp đồng đã có | Câu 11: lỗi "Số hợp đồng đã tồn tại"; `insertContract` không được gọi | UT_06 |
| | S | Stub `findContractByNo` → `null` | Câu 12, 13: `insertContract` được gọi với `("CB2026101", data)`; trả về hợp đồng mới | UT_01 |
| Đặc tả BR4 (câu 7 chưa kiểm) | Thời hạn ngoài 12–36 tháng của L1 | `effectiveFrom` = `2026-10-10`, `effectiveTo` = `2026-11-09` (1 tháng) | Theo đặc tả: lỗi như câu 8 | UT_07 |

Sáu ca UT_UC1.25_01–06 trùng với 6 ca hộp trắng WB_UC1.25_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Ca UT_UC1.25_07 được thiết kế theo đặc tả UC 1.25 (BR4), không có trong bộ ca hộp trắng: mã chỉ so sánh hai ngày nên ca này dùng để kiểm tra phần yêu cầu mà mã còn thiếu.

**c) Bảng ca kiểm thử**

Hợp đồng mẫu `HOP_DONG_MOI`: loại L1, số `HĐ-2026-101`, hiệu lực `2026-10-10` – `2027-10-09` (12 tháng).

| Mã ca | Ca hộp trắng | Đầu vào (tham số) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.25_01 | WB_UC1.25_01 (P1) | `employeeId` = `CB2026101`; `data` = `HOP_DONG_MOI` | `findEmployee` → `contractStatus: "none"`; `findActiveContractType` → `L1`; `findContractByNo` → `null`; `insertContract` → `{ employeeId, ...data }` | Trả về hợp đồng `contractNo` = `HĐ-2026-101`; `insertContract` được gọi với `("CB2026101", HOP_DONG_MOI)` | Đạt |
| UT_UC1.25_02 | WB_UC1.25_02 (P2, 2a Đ) | `employeeId` = `UUID-0`; `data` = `HOP_DONG_MOI` với `contractNo` = `HĐ-2026-104` | `findEmployee` → `undefined` | Lỗi "Không thể tạo hợp đồng mới"; `insertContract` không được gọi | Đạt |
| UT_UC1.25_03 | WB_UC1.25_03 (P2, 2b Đ) | `employeeId` = `CB2026105`; `data` = L1, `HĐ-2026-105`, `2026-11-09` – `2027-11-08` | `findEmployee` → `contractStatus: "valid"` | Lỗi "Không thể tạo hợp đồng mới"; `insertContract` không được gọi | Đạt |
| UT_UC1.25_04 | WB_UC1.25_04 (P3) | `employeeId` = `CB2026114`; `HOP_DONG_MOI` với `contractTypeId` = `L2`, `contractNo` = `HĐ-2026-110` | `findEmployee` → `contractStatus: "none"`; `findActiveContractType("L2")` → `null` | Lỗi "Loại hợp đồng đã ngừng sử dụng"; `insertContract` không được gọi | Đạt |
| UT_UC1.25_05 | WB_UC1.25_05 (P4) | `employeeId` = `CB2026115`; `HOP_DONG_MOI` với `contractNo` = `HĐ-2026-103`, `effectiveTo` = `2026-01-01` | `findEmployee` → `contractStatus: "none"`; `findActiveContractType` → `L1` | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"; `insertContract` không được gọi | Đạt |
| UT_UC1.25_06 | WB_UC1.25_06 (P5) | `employeeId` = `CB2026113`; `data` = `HOP_DONG_MOI` | `findEmployee` → `contractStatus: "none"`; `findActiveContractType` → `L1`; `findContractByNo("HĐ-2026-101")` → hợp đồng đã có (`soHdDaCo`) | Lỗi "Số hợp đồng đã tồn tại"; `insertContract` không được gọi | Đạt |
| UT_UC1.25_07 | Đặc tả UC 1.25, BR4 | `employeeId` = `CB2026101`; `HOP_DONG_MOI` với `effectiveTo` = `2026-11-09` (1 tháng < 12 tháng tối thiểu) | Như UT_UC1.25_01 | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | **Không đạt** – `promise resolved "{ employeeId: 'CB2026101', …(4) }" instead of rejecting` |

**d) Mã kiểm thử**

```ts
describe("createContract – UC 1.25 Thêm mới hợp đồng lao động", () => {
  test("UT_UC1.25_01 Test_CreateContract_NhanSuChuaHopDong_TaoThanhCong", async () => {
    givenContractData();

    const hd = await createContract("CB2026101", HOP_DONG_MOI);

    expect(hd.contractNo).toBe("HĐ-2026-101");
    expect(db.insertContract).toHaveBeenCalledWith("CB2026101", HOP_DONG_MOI);
  });

  test("UT_UC1.25_02 Test_CreateContract_NhanSuKhongTonTai_BaoLoi", async () => {
    givenContractData();

    await expect(createContract("UUID-0", { ...HOP_DONG_MOI, contractNo: "HĐ-2026-104" }))
      .rejects.toThrow("Không thể tạo hợp đồng mới");
    expect(db.insertContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.25_03 Test_CreateContract_NhanSuConHopDongHieuLuc_BaoLoi", async () => {
    givenContractData();

    await expect(createContract("CB2026105",
      { contractTypeId: "L1", contractNo: "HĐ-2026-105", effectiveFrom: "2026-11-09", effectiveTo: "2027-11-08" }))
      .rejects.toThrow("Không thể tạo hợp đồng mới");
    expect(db.insertContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.25_04 Test_CreateContract_LoaiHopDongNgungSuDung_BaoLoi", async () => {
    givenContractData();

    await expect(createContract("CB2026114", { ...HOP_DONG_MOI, contractTypeId: "L2", contractNo: "HĐ-2026-110" }))
      .rejects.toThrow("Loại hợp đồng đã ngừng sử dụng");
    expect(db.insertContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.25_05 Test_CreateContract_NgayHetHanTruocNgayHieuLuc_BaoLoi", async () => {
    givenContractData();

    await expect(createContract("CB2026115", { ...HOP_DONG_MOI, contractNo: "HĐ-2026-103", effectiveTo: "2026-01-01" }))
      .rejects.toThrow("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước");
    expect(db.insertContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.25_06 Test_CreateContract_SoHopDongDaTonTai_BaoLoi", async () => {
    givenContractData({ soHdDaCo: [SO_HD_DA_CO] });

    await expect(createContract("CB2026113", HOP_DONG_MOI)).rejects.toThrow("Số hợp đồng đã tồn tại");
    expect(db.insertContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.25_07 Test_CreateContract_ThoiHan1ThangNhoHonToiThieu_BaoLoi", async () => {
    givenContractData();

    await expect(createContract("CB2026101", { ...HOP_DONG_MOI, effectiveTo: "2026-11-09" }),
      "đặc tả BR4: loại L1 có thời hạn 12–36 tháng")
      .rejects.toThrow("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước");
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub* và *Đầu vào*: `givenContractData()` dựng toàn bộ stub dùng chung (nhân sự trong `NV`, loại `L1`, hôm nay…); riêng UT_UC1.25_06 gọi `givenContractData({ soHdDaCo: [SO_HD_DA_CO] })` để `findContractByNo` báo số `HĐ-2026-101` đã tồn tại. Tham số `data` lấy từ `HOP_DONG_MOI`, chỉ ghi đè trường cần đổi bằng `{ ...HOP_DONG_MOI, <trường>: <giá trị> }` – đúng như cột *Đầu vào* chỉ ghi phần khác ca 01.
- **Act** (thực hiện) ← tên đơn vị: gọi `createContract(employeeId, data)`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: giá trị trả về kiểm tra bằng `expect(hd.contractNo).toBe(...)`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc có / không ghi CSDL kiểm tra bằng `toHaveBeenCalledWith(...)` / `not.toHaveBeenCalled()` trên `db.insertContract`.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.25_01 | `givenContractData()`: CB2026101 `none` → câu 2 Sai; `L1` → câu 5 Sai; ngày hợp lệ → câu 7 Sai; `findContractByNo` → `null` → câu 10 Sai | `createContract("CB2026101", HOP_DONG_MOI)` | `hd.contractNo` là `HĐ-2026-101`; `insertContract` được gọi với `("CB2026101", HOP_DONG_MOI)` (câu 12 đã chạy) |
| UT_UC1.25_02 | `UUID-0` không có trong `NV` → `findEmployee` trả `undefined` → 2a Đúng | `createContract("UUID-0", { ...HOP_DONG_MOI, contractNo: "HĐ-2026-104" })` | `rejects.toThrow` đúng thông báo câu 3; `insertContract` không được gọi |
| UT_UC1.25_03 | CB2026105 có `contractStatus: "valid"` → 2a Sai, 2b Đúng | `createContract("CB2026105", { … "HĐ-2026-105" … })` | Như UT_UC1.25_02 |
| UT_UC1.25_04 | `contractTypeId: "L2"` → `findActiveContractType` trả `null` → câu 5 Đúng | `createContract("CB2026114", { ...HOP_DONG_MOI, contractTypeId: "L2", … })` | `rejects.toThrow` đúng thông báo câu 6; `insertContract` không được gọi |
| UT_UC1.25_05 | `effectiveTo: "2026-01-01"` ≤ `effectiveFrom` → câu 7 Đúng | `createContract("CB2026115", { ...HOP_DONG_MOI, …, effectiveTo: "2026-01-01" })` | `rejects.toThrow` đúng thông báo câu 8; `insertContract` không được gọi |
| UT_UC1.25_06 | `givenContractData({ soHdDaCo: [SO_HD_DA_CO] })` → `findContractByNo` trả hợp đồng → câu 10 Đúng | `createContract("CB2026113", HOP_DONG_MOI)` | `rejects.toThrow` đúng thông báo câu 11; `insertContract` không được gọi |
| UT_UC1.25_07 | Như ca 01 nhưng `effectiveTo: "2026-11-09"` (1 tháng) | `createContract("CB2026101", { ...HOP_DONG_MOI, effectiveTo: "2026-11-09" })` | `rejects.toThrow` thông báo câu 8 (theo BR4); tham số thứ hai của `expect` là thông điệp giải thích khi test không đạt |

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.27: CHỈNH SỬA HỢP ĐỒNG LAO ĐỘNG CHƯA CÓ HIỆU LỰC

*Đơn vị kiểm thử:* hàm `updateContract(contractId, data)`; mã kiểm thử nằm trong khối `describe("updateContract …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function updateContract(contractId, data) {
  const today = db.today();                                            // 1
  const contract = await db.findContract(contractId);                  // 2
  if (!contract)                                                       // 3
    throw new Error("Không tìm thấy hợp đồng");                        // 4
  if (contract.status !== "not_effective" || contract.effectiveFrom <= today) // 5
    throw new Error("Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.");  // 6
  if (data.effectiveFrom <= today)                                     // 7
    throw new Error("Ngày hiệu lực phải sau ngày hiện tại");           // 8
  const duplicate = await db.findOtherContractByNo(data.contractNo, contractId); // 9
  if (duplicate)                                                       // 10
    throw new Error("Số hợp đồng đã tồn tại");                         // 11
  const updated = await db.updateContract(contractId, data);           // 12
  return updated;                                                      // 13
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `contractId`, `data` (`contractNo`, `effectiveFrom`, `effectiveTo`) và **giá trị do CSDL trả về** ở câu 1 (`db.today()` – ngày hôm nay), câu 2 (`db.findContract`), câu 9 (`db.findOtherContractByNo`). Các lời gọi này được thay bằng **stub**; đặc biệt `db.today()` được cố định là `2026-10-09` để các phép so sánh ngày ở câu 5, 7 cho kết quả lặp lại được. *Đầu ra của đơn vị* là giá trị `return` ở câu 13 hoặc lỗi `throw` ở câu 4, 6, 8, 11; tác dụng phụ cần kiểm tra là câu 12 `db.updateContract` có được gọi hay không.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 3 `if (!contract)` | Đ | `contractId` = `UUID-0` → stub `findContract` → `undefined` | Câu 4: lỗi "Không tìm thấy hợp đồng"; `updateContract` không được gọi | UT_02 |
| | S | Stub `findContract` → hợp đồng có trong `HD` | (đi tiếp câu 5) | UT_01, 03–06 |
| Câu 5 `contract.status !== "not_effective"` (5a) | Đ | Stub `findContract` → `HĐ-2025-131` (`valid`) | Câu 6: lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."; `updateContract` không được gọi | UT_03 |
| Câu 5 `contract.effectiveFrom <= today` (5b) | Đ | Stub `findContract` → `HĐ-2026-134` (`not_effective`, `effectiveFrom` = `2026-10-09`); `today` → `2026-10-09` | Như câu 6 ở trên | UT_04 |
| | S | Stub `findContract` → `HĐ-2026-130` (`not_effective`, `effectiveFrom` = `2026-10-19` > hôm nay) | (đi tiếp câu 7) | UT_01, 05, 06 |
| Câu 7 `data.effectiveFrom <= today` | Đ | `data.effectiveFrom` = `2026-10-09` (= `today`) | Câu 8: lỗi "Ngày hiệu lực phải sau ngày hiện tại"; `updateContract` không được gọi | UT_05 |
| | S | `data.effectiveFrom` = `2026-10-20` | (đi tiếp câu 9) | UT_01, 06 |
| Câu 10 `if (duplicate)` | Đ | `data.contractNo` = `HĐ-2026-101` → stub `findOtherContractByNo` → hợp đồng khác | Câu 11: lỗi "Số hợp đồng đã tồn tại"; `updateContract` không được gọi | UT_06 |
| | S | `data.contractNo` = `HĐ-2026-130A` → stub → `null` | Câu 12, 13: `updateContract` được gọi với `("HĐ-2026-130", data)`; trả về hợp đồng đã sửa | UT_01 |

Sáu ca trên trùng với 6 ca hộp trắng WB_UC1.27_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Đầu vào (tham số) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.27_01 | WB_UC1.27_01 (P1) | `contractId` = `HĐ-2026-130`; `data` = `{ contractNo: "HĐ-2026-130A", effectiveFrom: "2026-10-20", effectiveTo: "2028-10-19" }` | `today` → `2026-10-09`; `findContract` → `HĐ-2026-130` (`not_effective`, từ `2026-10-19`); `findOtherContractByNo` → `null`; `updateContract` → hợp đồng cũ ghép `data` | Trả về hợp đồng có các trường của `data`, `status` vẫn `not_effective`; `updateContract` được gọi với `("HĐ-2026-130", data)` | Đạt |
| UT_UC1.27_02 | WB_UC1.27_02 (P2) | `contractId` = `UUID-0`; `contractNo` = `HĐ-2026-130A`, `effectiveFrom` = `2026-10-20` | `findContract` → `undefined` | Lỗi "Không tìm thấy hợp đồng"; `updateContract` không được gọi | Đạt |
| UT_UC1.27_03 | WB_UC1.27_03 (P3, 5a Đ) | `contractId` = `HĐ-2025-131`; `contractNo` = `HĐ-2025-131`, `effectiveFrom` = `2026-10-20` | `findContract` → `HĐ-2025-131` (`valid`) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."; `updateContract` không được gọi | Đạt |
| UT_UC1.27_04 | WB_UC1.27_04 (P3, 5b Đ) | `contractId` = `HĐ-2026-134`; `contractNo` = `HĐ-2026-134`, `effectiveFrom` = `2026-10-20` | `today` → `2026-10-09`; `findContract` → `HĐ-2026-134` (`not_effective`, từ `2026-10-09`) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."; `updateContract` không được gọi | Đạt |
| UT_UC1.27_05 | WB_UC1.27_05 (P4) | `contractId` = `HĐ-2026-130`; `contractNo` = `HĐ-2026-130`, `effectiveFrom` = `HOM_NAY` (`2026-10-09`) | `today` → `2026-10-09`; `findContract` → `HĐ-2026-130` | Lỗi "Ngày hiệu lực phải sau ngày hiện tại"; `updateContract` không được gọi | Đạt |
| UT_UC1.27_06 | WB_UC1.27_06 (P5) | `contractId` = `HĐ-2026-130`; `contractNo` = `SO_HD_DA_CO` (`HĐ-2026-101`), `effectiveFrom` = `2026-10-20` | `findContract` → `HĐ-2026-130`; `findOtherContractByNo("HĐ-2026-101")` → hợp đồng khác | Lỗi "Số hợp đồng đã tồn tại"; `updateContract` không được gọi | Đạt |

**d) Mã kiểm thử**

```ts
describe("updateContract – UC 1.27 Chỉnh sửa hợp đồng chưa có hiệu lực", () => {
  test("UT_UC1.27_01 Test_UpdateContract_HopDongChuaHieuLuc_SuaThanhCong", async () => {
    givenContractData();
    const data = { contractNo: "HĐ-2026-130A", effectiveFrom: "2026-10-20", effectiveTo: "2028-10-19" };

    const hd = await updateContract("HĐ-2026-130", data);

    expect(hd).toMatchObject({ ...data, status: "not_effective" });
    expect(db.updateContract).toHaveBeenCalledWith("HĐ-2026-130", data);
  });

  test("UT_UC1.27_02 Test_UpdateContract_KhongTimThayHopDong_BaoLoi", async () => {
    givenContractData();

    await expect(updateContract("UUID-0", { contractNo: "HĐ-2026-130A", effectiveFrom: "2026-10-20" }))
      .rejects.toThrow("Không tìm thấy hợp đồng");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.27_03 Test_UpdateContract_HopDongDangHieuLuc_BaoLoi", async () => {
    givenContractData();

    await expect(updateContract("HĐ-2025-131", { contractNo: "HĐ-2025-131", effectiveFrom: "2026-10-20" }))
      .rejects.toThrow("Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.27_04 Test_UpdateContract_HopDongHieuLucTuHomNay_BaoLoi", async () => {
    givenContractData();

    await expect(updateContract("HĐ-2026-134", { contractNo: "HĐ-2026-134", effectiveFrom: "2026-10-20" }))
      .rejects.toThrow("Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.27_05 Test_UpdateContract_NgayHieuLucMoiLaHomNay_BaoLoi", async () => {
    givenContractData();

    await expect(updateContract("HĐ-2026-130", { contractNo: "HĐ-2026-130", effectiveFrom: HOM_NAY }))
      .rejects.toThrow("Ngày hiệu lực phải sau ngày hiện tại");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.27_06 Test_UpdateContract_SoHopDongTrungHopDongKhac_BaoLoi", async () => {
    givenContractData();

    await expect(updateContract("HĐ-2026-130", { contractNo: SO_HD_DA_CO, effectiveFrom: "2026-10-20" }))
      .rejects.toThrow("Số hợp đồng đã tồn tại");
    expect(db.updateContract).not.toHaveBeenCalled();
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub* và *Đầu vào*: `givenContractData()` cố định `db.today()` = `HOM_NAY`, cho `findContract` tra trong `HD`, cho `findOtherContractByNo` chỉ báo trùng với `SO_HD_DA_CO`; tham số `contractId` chọn hợp đồng mẫu có trạng thái / ngày hiệu lực đúng như cột *Giá trị stub*, `data` ghi đúng như cột *Đầu vào*.
- **Act** (thực hiện) ← tên đơn vị: gọi `updateContract(contractId, data)`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: hợp đồng trả về kiểm tra bằng `toMatchObject({ ...data, status: "not_effective" })`; lỗi kiểm tra bằng `rejects.toThrow("<thông báo>")`; có / không ghi CSDL kiểm tra bằng `toHaveBeenCalledWith(...)` / `not.toHaveBeenCalled()` trên `db.updateContract`.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.27_01 | `HĐ-2026-130` `not_effective`, từ `2026-10-19` > hôm nay → câu 3, 5 Sai; `data.effectiveFrom` = `2026-10-20` → câu 7 Sai; số `HĐ-2026-130A` không trùng → câu 10 Sai | `updateContract("HĐ-2026-130", data)` | `hd` khớp `{ ...data, status: "not_effective" }`; `updateContract` được gọi với `("HĐ-2026-130", data)` (câu 12 đã chạy) |
| UT_UC1.27_02 | `UUID-0` không có trong `HD` → `findContract` trả `undefined` → câu 3 Đúng | `updateContract("UUID-0", { … })` | `rejects.toThrow` đúng thông báo câu 4; `updateContract` không được gọi |
| UT_UC1.27_03 | `HĐ-2025-131` `valid` → 5a Đúng | `updateContract("HĐ-2025-131", { … })` | `rejects.toThrow` đúng thông báo câu 6; `updateContract` không được gọi |
| UT_UC1.27_04 | `HĐ-2026-134` `not_effective` → 5a Sai; `effectiveFrom` = `2026-10-09` ≤ `HOM_NAY` → 5b Đúng | `updateContract("HĐ-2026-134", { … })` | Như UT_UC1.27_03 |
| UT_UC1.27_05 | `HĐ-2026-130` → câu 5 Sai; `data.effectiveFrom: HOM_NAY` → câu 7 Đúng | `updateContract("HĐ-2026-130", { contractNo: "HĐ-2026-130", effectiveFrom: HOM_NAY })` | `rejects.toThrow` đúng thông báo câu 8; `updateContract` không được gọi |
| UT_UC1.27_06 | `data.contractNo: SO_HD_DA_CO` → `findOtherContractByNo` trả hợp đồng khác → câu 10 Đúng | `updateContract("HĐ-2026-130", { contractNo: SO_HD_DA_CO, … })` | `rejects.toThrow` đúng thông báo câu 11; `updateContract` không được gọi |

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.28: CHẤM DỨT HỢP ĐỒNG LAO ĐỘNG TRƯỚC HẠN

*Đơn vị kiểm thử:* hàm `terminateContract(contractId, data)`; mã kiểm thử nằm trong khối `describe("terminateContract …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function terminateContract(contractId, data) {
  if (!data.reason)                                                    // 1
    throw new Error("Lý do chấm dứt không được để trống");             // 2
  const contract = await db.findContract(contractId);                  // 3
  if (!contract)                                                       // 4
    throw new Error("Không tìm thấy hợp đồng");                        // 5
  if (contract.status !== "valid")                                     // 6
    throw new Error("Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"); // 7
  if (data.terminatedOn < contract.effectiveFrom || data.terminatedOn >= contract.effectiveTo) // 8
    throw new Error("Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"); // 9
  await db.updateContract(contractId, { status: "expired", terminatedOn: data.terminatedOn, reason: data.reason }); // 10
  const remaining = await db.countValidContracts(contract.employeeId); // 11
  return { noValidContractLeft: remaining === 0 };                     // 12
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `contractId`, `data` (`terminatedOn`, `reason`) và **giá trị do CSDL trả về** ở câu 3 (`db.findContract` – trạng thái, ngày hiệu lực, ngày hết hạn của hợp đồng) và câu 11 (`db.countValidContracts` – số hợp đồng còn hiệu lực của nhân sự). Các lời gọi này được thay bằng **stub**. *Đầu ra của đơn vị* là đối tượng `return` ở câu 12 (`noValidContractLeft` đúng khi không còn hợp đồng nào hiệu lực) hoặc lỗi `throw` ở câu 2, 5, 7, 9; tác dụng phụ cần kiểm tra là câu 10 `db.updateContract` (ghi trạng thái `expired`, ngày và lý do chấm dứt) có được gọi hay không, và ở ca lý do rỗng thì `db.findContract` không được gọi vì hàm dừng ngay ở câu 2.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 1 `if (!data.reason)` | Đ | `reason` = `""` | Câu 2: lỗi "Lý do chấm dứt không được để trống"; `findContract` không được gọi | UT_02 |
| | S | `reason` có nội dung | (đi tiếp câu 3) | UT_01, 03–07 |
| Câu 4 `if (!contract)` | Đ | `contractId` = `UUID-0` → stub `findContract` → `undefined` | Câu 5: lỗi "Không tìm thấy hợp đồng"; `updateContract` không được gọi | UT_03 |
| Câu 6 `contract.status !== "valid"` | Đ | Stub `findContract` → `HĐ-2026-123` (`not_effective`) | Câu 7: lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"; `updateContract` không được gọi | UT_04 |
| | S | Stub `findContract` → `HĐ-2025-120` (`valid`, `2025-10-01` – `2027-09-30`) | (đi tiếp câu 8) | UT_01, 05, 06, 07 |
| Câu 8 `terminatedOn < effectiveFrom` (8a) | Đ | `terminatedOn` = `2025-09-30` < `2025-10-01` | Câu 9: lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"; `updateContract` không được gọi | UT_05 |
| Câu 8 `terminatedOn >= effectiveTo` (8b) | Đ | `terminatedOn` = `2027-09-30` (= ngày hết hạn) | Như câu 9 ở trên | UT_06 |
| | S | `terminatedOn` = `2026-10-09` (trong thời hạn) | Câu 10: `updateContract` được gọi với `{ status: "expired", terminatedOn, reason }` | UT_01, 07 |
| Câu 12 `remaining === 0` | `true` | Stub `countValidContracts("CB2026120")` → `0` | Trả về `{ noValidContractLeft: true }` | UT_01 |
| | `false` | Stub `countValidContracts("CB2026121")` → `1` | Trả về `{ noValidContractLeft: false }`; `countValidContracts` được gọi với `CB2026121` | UT_07 |
| Đặc tả BR3 (câu 1 chưa kiểm) | Lý do chỉ gồm khoảng trắng | `reason` = `"   "` | Theo đặc tả: lỗi như câu 2 | UT_08 |

Bảy ca UT_UC1.28_01–07 trùng với 7 ca hộp trắng WB_UC1.28_01–07 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Ca UT_UC1.28_08 được thiết kế theo đặc tả UC 1.28 (BR3), không có trong bộ ca hộp trắng: chuỗi `"   "` khác rỗng nên câu 1 vẫn đi nhánh Sai, ca này kiểm tra phần yêu cầu mà mã còn thiếu.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Đầu vào (tham số) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.28_01 | WB_UC1.28_01 (P1) | `contractId` = `HĐ-2025-120`; `terminatedOn` = `2026-10-09`, `reason` = "Nhân sự xin nghỉ việc theo nguyện vọng" | `findContract` → `HĐ-2025-120` (`valid`, `2025-10-01` – `2027-09-30`, CB2026120); `countValidContracts` → `0` | `{ noValidContractLeft: true }`; `updateContract` được gọi với `("HĐ-2025-120", { status: "expired", terminatedOn, reason })` | Đạt |
| UT_UC1.28_02 | WB_UC1.28_02 (P2) | `contractId` = `HĐ-2025-120`; `terminatedOn` = `2026-10-09`, `reason` = `""` | (không cần – hàm dừng trước khi gọi CSDL) | Lỗi "Lý do chấm dứt không được để trống"; `findContract` không được gọi | Đạt |
| UT_UC1.28_03 | WB_UC1.28_03 (P3) | `contractId` = `UUID-0`; `terminatedOn` = `2026-10-09`, `reason` = "Chấm dứt theo thỏa thuận" | `findContract` → `undefined` | Lỗi "Không tìm thấy hợp đồng"; `updateContract` không được gọi | Đạt |
| UT_UC1.28_04 | WB_UC1.28_04 (P4) | `contractId` = `HĐ-2026-123`; `terminatedOn` = `2026-10-20`, có lý do | `findContract` → `HĐ-2026-123` (`not_effective`) | Lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"; `updateContract` không được gọi | Đạt |
| UT_UC1.28_05 | WB_UC1.28_05 (P5, 8a Đ) | `contractId` = `HĐ-2025-120`; `terminatedOn` = `2025-09-30`, có lý do | `findContract` → `HĐ-2025-120` (từ `2025-10-01`) | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"; `updateContract` không được gọi | Đạt |
| UT_UC1.28_06 | WB_UC1.28_06 (P5, 8b Đ) | `contractId` = `HĐ-2025-120`; `terminatedOn` = `2027-09-30`, có lý do | `findContract` → `HĐ-2025-120` (đến `2027-09-30`) | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"; `updateContract` không được gọi | Đạt |
| UT_UC1.28_07 | WB_UC1.28_07 (P1) | `contractId` = `HĐ-2025-121`; `terminatedOn` = `2026-10-09`, có lý do | `findContract` → `HĐ-2025-121` (`valid`, CB2026121); `countValidContracts("CB2026121")` → `1` | `{ noValidContractLeft: false }`; `countValidContracts` được gọi với `CB2026121` | Đạt |
| UT_UC1.28_08 | Đặc tả UC 1.28, BR3 | `contractId` = `HĐ-2025-120`; `terminatedOn` = `2026-10-09`, `reason` = `"   "` | Như UT_UC1.28_01 | Lỗi "Lý do chấm dứt không được để trống" | **Không đạt** – `promise resolved "{ noValidContractLeft: true }" instead of rejecting` |

**d) Mã kiểm thử**

```ts
describe("terminateContract – UC 1.28 Chấm dứt hợp đồng trước hạn", () => {
  test("UT_UC1.28_01 Test_TerminateContract_HopDongDuyNhat_ChamDutVaBaoHetHopDong", async () => {
    givenContractData();
    const data = { terminatedOn: "2026-10-09", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" };

    const res = await terminateContract("HĐ-2025-120", data);

    expect(res).toEqual({ noValidContractLeft: true });
    expect(db.updateContract).toHaveBeenCalledWith("HĐ-2025-120", { status: "expired", ...data });
  });

  test("UT_UC1.28_02 Test_TerminateContract_LyDoRong_BaoLoi", async () => {
    givenContractData();

    await expect(terminateContract("HĐ-2025-120", { terminatedOn: "2026-10-09", reason: "" }))
      .rejects.toThrow("Lý do chấm dứt không được để trống");
    expect(db.findContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.28_03 Test_TerminateContract_KhongTimThayHopDong_BaoLoi", async () => {
    givenContractData();

    await expect(terminateContract("UUID-0", { terminatedOn: "2026-10-09", reason: "Chấm dứt theo thỏa thuận" }))
      .rejects.toThrow("Không tìm thấy hợp đồng");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.28_04 Test_TerminateContract_HopDongChuaHieuLuc_BaoLoi", async () => {
    givenContractData();

    await expect(terminateContract("HĐ-2026-123", { terminatedOn: "2026-10-20", reason: "Chấm dứt theo thỏa thuận" }))
      .rejects.toThrow("Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.28_05 Test_TerminateContract_NgayChamDutTruocNgayHieuLuc_BaoLoi", async () => {
    givenContractData();

    await expect(terminateContract("HĐ-2025-120", { terminatedOn: "2025-09-30", reason: "Chấm dứt theo thỏa thuận" }))
      .rejects.toThrow("Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.28_06 Test_TerminateContract_NgayChamDutBangNgayHetHan_BaoLoi", async () => {
    givenContractData();

    await expect(terminateContract("HĐ-2025-120", { terminatedOn: "2027-09-30", reason: "Chấm dứt theo thỏa thuận" }))
      .rejects.toThrow("Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.28_07 Test_TerminateContract_ConHopDongKhac_KhongBaoHetHopDong", async () => {
    givenContractData();

    const res = await terminateContract("HĐ-2025-121", { terminatedOn: "2026-10-09", reason: "Chấm dứt theo thỏa thuận" });

    expect(res).toEqual({ noValidContractLeft: false });
    expect(db.countValidContracts).toHaveBeenCalledWith("CB2026121");
  });

  test("UT_UC1.28_08 Test_TerminateContract_LyDoChiCoKhoangTrang_BaoLoi", async () => {
    givenContractData();

    await expect(terminateContract("HĐ-2025-120", { terminatedOn: "2026-10-09", reason: "   " }),
      "đặc tả BR3: lý do bắt buộc, không tính khoảng trắng hai đầu")
      .rejects.toThrow("Lý do chấm dứt không được để trống");
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub* và *Đầu vào*: `givenContractData()` cho `findContract` tra trong `HD` và cho `countValidContracts` trả `1` với CB2026121 (còn hợp đồng khác), `0` với nhân sự còn lại; tham số `contractId` chọn hợp đồng mẫu có trạng thái / thời hạn đúng như cột *Giá trị stub*, `data` (`terminatedOn`, `reason`) ghi đúng như cột *Đầu vào*.
- **Act** (thực hiện) ← tên đơn vị: gọi `terminateContract(contractId, data)`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: đối tượng trả về kiểm tra bằng `toEqual({ noValidContractLeft: … })`; lỗi kiểm tra bằng `rejects.toThrow("<thông báo>")`; việc ghi CSDL kiểm tra bằng `toHaveBeenCalledWith(...)` / `not.toHaveBeenCalled()` trên `db.updateContract`; riêng UT_UC1.28_02 kiểm tra `db.findContract` không được gọi để chứng minh hàm dừng ngay ở câu 2.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.28_01 | Có lý do → câu 1 Sai; `HĐ-2025-120` `valid` → câu 4, 6 Sai; `2026-10-09` trong `2025-10-01` – `2027-09-30` → câu 8 Sai; `countValidContracts("CB2026120")` → `0` | `terminateContract("HĐ-2025-120", data)` | Kết quả bằng `{ noValidContractLeft: true }`; `updateContract` được gọi với `("HĐ-2025-120", { status: "expired", ...data })` (câu 10 đã chạy) |
| UT_UC1.28_02 | `reason: ""` → câu 1 Đúng | `terminateContract("HĐ-2025-120", { …, reason: "" })` | `rejects.toThrow` đúng thông báo câu 2; `findContract` không được gọi |
| UT_UC1.28_03 | `UUID-0` không có trong `HD` → `findContract` trả `undefined` → câu 4 Đúng | `terminateContract("UUID-0", { … })` | `rejects.toThrow` đúng thông báo câu 5; `updateContract` không được gọi |
| UT_UC1.28_04 | `HĐ-2026-123` `not_effective` → câu 6 Đúng | `terminateContract("HĐ-2026-123", { terminatedOn: "2026-10-20", … })` | `rejects.toThrow` đúng thông báo câu 7; `updateContract` không được gọi |
| UT_UC1.28_05 | `terminatedOn: "2025-09-30"` < `effectiveFrom` → 8a Đúng | `terminateContract("HĐ-2025-120", { terminatedOn: "2025-09-30", … })` | `rejects.toThrow` đúng thông báo câu 9; `updateContract` không được gọi |
| UT_UC1.28_06 | `terminatedOn: "2027-09-30"` → 8a Sai, 8b Đúng (= `effectiveTo`) | `terminateContract("HĐ-2025-120", { terminatedOn: "2027-09-30", … })` | Như UT_UC1.28_05 |
| UT_UC1.28_07 | `HĐ-2025-121` `valid`, ngày hợp lệ → đi P1; `countValidContracts("CB2026121")` → `1` | `terminateContract("HĐ-2025-121", { … })` | Kết quả bằng `{ noValidContractLeft: false }`; `countValidContracts` được gọi với `"CB2026121"` |
| UT_UC1.28_08 | Như UT_UC1.28_01 nhưng `reason: "   "` | `terminateContract("HĐ-2025-120", { …, reason: "   " })` | `rejects.toThrow` thông báo câu 2 (theo BR3); tham số thứ hai của `expect` là thông điệp giải thích khi test không đạt |

---

### KIỂM THỬ ĐƠN VỊ - KẾT QUẢ CỦA NGÔ ĐỨC NAM KHÁNH

**a) Kết quả chạy** – lệnh `npx vitest run tests/contracts.test.ts --reporter=verbose`

```text
 ✓ UT_UC1.25_01 Test_CreateContract_NhanSuChuaHopDong_TaoThanhCong 2ms
 ✓ UT_UC1.25_02 Test_CreateContract_NhanSuKhongTonTai_BaoLoi 1ms
 ✓ UT_UC1.25_03 Test_CreateContract_NhanSuConHopDongHieuLuc_BaoLoi 0ms
 ✓ UT_UC1.25_04 Test_CreateContract_LoaiHopDongNgungSuDung_BaoLoi 0ms
 ✓ UT_UC1.25_05 Test_CreateContract_NgayHetHanTruocNgayHieuLuc_BaoLoi 0ms
 ✓ UT_UC1.25_06 Test_CreateContract_SoHopDongDaTonTai_BaoLoi 0ms
 × UT_UC1.25_07 Test_CreateContract_ThoiHan1ThangNhoHonToiThieu_BaoLoi 7ms
   → promise resolved "{ employeeId: 'CB2026101', …(4) }" instead of rejecting
 ✓ UT_UC1.27_01 Test_UpdateContract_HopDongChuaHieuLuc_SuaThanhCong 1ms
 ✓ UT_UC1.27_02 Test_UpdateContract_KhongTimThayHopDong_BaoLoi 0ms
 ✓ UT_UC1.27_03 Test_UpdateContract_HopDongDangHieuLuc_BaoLoi 0ms
 ✓ UT_UC1.27_04 Test_UpdateContract_HopDongHieuLucTuHomNay_BaoLoi 0ms
 ✓ UT_UC1.27_05 Test_UpdateContract_NgayHieuLucMoiLaHomNay_BaoLoi 0ms
 ✓ UT_UC1.27_06 Test_UpdateContract_SoHopDongTrungHopDongKhac_BaoLoi 0ms
 ✓ UT_UC1.28_01 Test_TerminateContract_HopDongDuyNhat_ChamDutVaBaoHetHopDong 0ms
 ✓ UT_UC1.28_02 Test_TerminateContract_LyDoRong_BaoLoi 0ms
 ✓ UT_UC1.28_03 Test_TerminateContract_KhongTimThayHopDong_BaoLoi 0ms
 ✓ UT_UC1.28_04 Test_TerminateContract_HopDongChuaHieuLuc_BaoLoi 0ms
 ✓ UT_UC1.28_05 Test_TerminateContract_NgayChamDutTruocNgayHieuLuc_BaoLoi 0ms
 ✓ UT_UC1.28_06 Test_TerminateContract_NgayChamDutBangNgayHetHan_BaoLoi 0ms
 ✓ UT_UC1.28_07 Test_TerminateContract_ConHopDongKhac_KhongBaoHetHopDong 0ms
 × UT_UC1.28_08 Test_TerminateContract_LyDoChiCoKhoangTrang_BaoLoi 1ms
   → promise resolved "{ noValidContractLeft: true }" instead of rejecting
 Test Files  1 failed (1)
      Tests  2 failed | 19 passed (21)
   Duration  433ms
```

**b) Độ bao phủ** – lệnh `npm run coverage`, đo trên `contracts.service.ts`

```text
------------------------|---------|----------|---------|---------
File                    | % Stmts | % Branch | % Funcs | % Lines
------------------------|---------|----------|---------|---------
contracts.service.ts    |     100 |      100 |     100 |     100
------------------------|---------|----------|---------|---------
```

Công cụ xác nhận bộ test đạt **100% câu lệnh (C1)** và **100% nhánh (C2)**, khớp với kết quả tính tay ở phần hộp trắng. C3 = 100% được bảo đảm vì các ca phủ điều kiện con ở phần hộp trắng (UT_UC1.25_02/03 cho 2a/2b, UT_UC1.27_03/04 cho 5a/5b, UT_UC1.28_05/06 cho 8a/8b) đều đã được cài thành test.

**c) Lỗi phát hiện**

| Mã lỗi (ca phát hiện) | Mô tả và nguyên nhân | Đề xuất sửa |
| :--- | :--- | :--- |
| BUG_UC1.25_01<br>(UT_UC1.25_07) | Tạo được hợp đồng loại L1 chỉ **1 tháng**. Đặc tả BR4 yêu cầu thời hạn nằm trong khoảng tối thiểu – tối đa của loại hợp đồng (L1: 12–36 tháng). *Nguyên nhân:* Câu 7 chỉ so sánh ngày hết hạn với ngày hiệu lực, không dùng thời hạn tối thiểu / tối đa của loại hợp đồng `type`. | Câu 7 kiểm tra ngày hết hạn nằm trong khoảng thời hạn tối thiểu – tối đa (`minMonths`, `maxMonths`) của loại hợp đồng |
| BUG_UC1.28_01<br>(UT_UC1.28_08) | Chấp nhận lý do chấm dứt **chỉ gồm khoảng trắng** và chấm dứt hợp đồng. Đặc tả BR3 yêu cầu lý do bắt buộc, không tính khoảng trắng hai đầu. *Nguyên nhân:* Câu 1 dùng `!data.reason`, chuỗi `"   "` vẫn là giá trị đúng. | Câu 1 kiểm tra thêm `!data.reason.trim()` |

Đã chạy lại bộ test trên bản mã có 2 chỗ sửa trên: **21/21 test đạt**.

**Tổng hợp kiểm thử đơn vị – Ngô Đức Nam Khánh (2351060452)**

| Use Case | Đơn vị (hàm) | Số test | Đạt | Không đạt | Bao phủ câu lệnh / nhánh |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1.25 Thêm mới hợp đồng lao động | `createContract()` | 7 | 6 | 1 | 100% / 100% |
| 1.27 Chỉnh sửa hợp đồng lao động chưa có hiệu lực | `updateContract()` | 6 | 6 | 0 | 100% / 100% |
| 1.28 Chấm dứt hợp đồng lao động trước hạn | `terminateContract()` | 8 | 7 | 1 | 100% / 100% |
| **Tổng** | | **21** | **19** | **2** | |
