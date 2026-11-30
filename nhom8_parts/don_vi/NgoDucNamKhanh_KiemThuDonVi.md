**Ngô Đức Nam Khánh – 2351060452**

**Phân hệ: Hợp đồng Lao động & Khen thưởng - Kỷ luật**

**Kiểm thử đơn vị (Unit testing)**

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* `createContract()` (UC 1.25), `updateContract()` (UC 1.27), `terminateContract()` (UC 1.28) trong `src/contracts/contracts.service.ts`. Lớp truy cập CSDL `src/contracts/db.ts` được thay bằng stub. Tệp kiểm thử: `tests/contracts.test.ts`.

*Phần dùng chung của tệp kiểm thử:*

```ts
import { beforeEach, describe, expect, test, vi } from "vitest";
import { createContract, terminateContract, updateContract } from "../src/contracts/contracts.service";
import { db } from "../src/contracts/db";

vi.mock("../src/contracts/db");

// Dữ liệu mẫu lấy từ "Dữ liệu chung" của các bảng ca kiểm thử hộp đen UC 1.25, 1.27, 1.28 (hôm nay 09/10/2026).
const HOM_NAY = "2026-10-09";
const L1 = { id: "L1", name: "Hợp đồng xác định thời hạn", minMonths: 12, maxMonths: 36 };
const NV = {
  CB2026101: { id: "CB2026101", contractStatus: "none" },   // "Chưa hợp đồng"
  CB2026105: { id: "CB2026105", contractStatus: "valid" },  // "Còn hiệu lực", HĐ-2025-105 còn 31 ngày
  // "Chờ gia hạn": HĐ cũ HĐ-2025-102 (L1) hết hạn 2026-10-24
  CB2026102: { id: "CB2026102", contractStatus: "pending_renewal", currentContract: { contractNo: "HĐ-2025-102", effectiveTo: "2026-10-24" } },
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
// Dữ liệu chuẩn của bảng ca hộp đen UC 1.25 (TC_UC1.25_25): L1, HĐ-2026-101, 10/10/2026 – 09/10/2028.
const HOP_DONG_MOI = { contractTypeId: "L1", contractNo: "HĐ-2026-101", effectiveFrom: "2026-10-10", effectiveTo: "2028-10-09" };
// Dữ liệu chuẩn của bảng ca hộp đen UC 1.27 (TC_UC1.27_22): sửa HĐ-2026-130.
const SUA_HD_130 = { contractNo: "HĐ-2026-130A", effectiveFrom: "2026-10-20", effectiveTo: "2028-10-19" };
// Dữ liệu chuẩn của bảng ca hộp đen UC 1.28 (TC_UC1.28_11).
const CHAM_DUT = { terminatedOn: "2026-09-30", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" };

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

- `HOM_NAY = "2026-10-09"` là giá trị stub `db.today()` trả về – trùng ngày thực hiện kiểm thử của các bảng ca hộp đen (`09/10/2026`) và quy ước "hôm nay" của phần hộp trắng.
- `L1` là loại hợp đồng xác định thời hạn đang sử dụng (thời hạn 12–36 tháng); loại `L2` (`Hợp đồng theo mùa vụ`) đã ngừng sử dụng nên `findActiveContractType("L2")` trả về `null`.
- `NV`, `HD` là nhân sự và hợp đồng lấy từ phần *Dữ liệu chung* của các bảng ca hộp đen; mã không có trong `NV` / `HD` (`CB9999999`, `UUID-0`) thì stub trả về `undefined`. Nhân sự CB2026102 mang kèm HĐ đang áp dụng (`currentContract`, hết hạn `2026-10-24`) đúng như dữ liệu chung của UC 1.25; hàm `createContract` hiện không đọc thông tin này.
- `HOP_DONG_MOI`, `SUA_HD_130`, `CHAM_DUT` là **dữ liệu chuẩn** của bảng ca hộp đen UC 1.25, 1.27, 1.28; mỗi test chỉ ghi đè trường mà ca hộp đen tương ứng thay đổi (`{ ...HOP_DONG_MOI, <trường>: <giá trị> }`), đúng như cột *Dữ liệu kiểm thử* của ca đó.
- `givenContractData(...)` dựng stub dùng chung cho cả ba hàm, tham số `soHdDaCo` cho biết số hợp đồng nào đã tồn tại.

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.25: THÊM MỚI HỢP ĐỒNG LAO ĐỘNG

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `createContract(employeeId, data)`; mã kiểm thử nằm trong khối `describe("createContract …")`.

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
| Câu 2 `!employee` (2a) | Đ | `employeeId` = `CB9999999` → stub `findEmployee` → `undefined` | Câu 3: lỗi "Không thể tạo hợp đồng mới"; `insertContract` không được gọi | UT_02 |
| Câu 2 `employee.contractStatus === "valid"` (2b) | Đ | Stub `findEmployee` → nhân sự `contractStatus: "valid"` (CB2026105) | Như câu 3 ở trên | UT_03 |
| | S | Stub `findEmployee` → nhân sự `contractStatus: "none"` (CB2026101) | (đi tiếp câu 4) | UT_01, 04, 05, 06 |
| Câu 5 `if (!type)` | Đ | `contractTypeId` = `L2` → stub `findActiveContractType` → `null` | Câu 6: lỗi "Loại hợp đồng đã ngừng sử dụng"; `insertContract` không được gọi | UT_04 |
| | S | `contractTypeId` = `L1` → stub trả về `L1` | (đi tiếp câu 7) | UT_01, 05, 06 |
| Câu 7 `data.effectiveTo <= data.effectiveFrom` | Đ | `effectiveTo` = `2026-01-01` ≤ `effectiveFrom` = `2026-10-10` | Câu 8: lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"; `insertContract` không được gọi | UT_05 |
| | S | `effectiveTo` = `2028-10-09` > `effectiveFrom` | (đi tiếp câu 9) | UT_01, 06 |
| Câu 10 `if (existing)` | Đ | `contractNo` = `HĐ-2025-102` → stub `findContractByNo` → hợp đồng đã có | Câu 11: lỗi "Số hợp đồng đã tồn tại"; `insertContract` không được gọi | UT_06 |
| | S | Stub `findContractByNo` → `null` | Câu 12, 13: `insertContract` được gọi với `("CB2026101", data)`; trả về hợp đồng mới | UT_01 |
| Đặc tả: thời hạn 12–36 tháng của L1 (câu 7 chưa kiểm) | Thời hạn thiếu 1 ngày so với 12 tháng | `effectiveFrom` = `2026-10-10`, `effectiveTo` = `2027-10-08` | Theo đặc tả: lỗi như câu 8 | UT_07 |
| Đặc tả: Ngày hiệu lực sau ngày kết thúc HĐ cũ (hàm không đọc HĐ cũ) | Ngày hiệu lực trùng ngày hết hạn HĐ cũ | `employeeId` = `CB2026102` (HĐ cũ hết hạn `2026-10-24`), `effectiveFrom` = `2026-10-24`, `effectiveTo` = `2028-11-30` | Theo đặc tả: lỗi như câu 8 | UT_08 |

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.25 (cột *Dữ liệu kiểm thử*, trên nền *dữ liệu chuẩn* `HOP_DONG_MOI`); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.25_01–06). Mỗi ca hộp đen được chuyển thành tham số và giá trị stub: Mã nhân sự → `employeeId` + nhân sự `findEmployee` trả về (trạng thái "Còn hiệu lực" → `contractStatus: "valid"`); loại ngừng sử dụng → `findActiveContractType` trả `null`; "Số HĐ đã có trong CSDL" → `soHdDaCo`. Ngày `dd/mm/yyyy` của ca hộp đen được ghi theo dạng `yyyy-mm-dd` mà hàm nhận. Các ràng buộc do biểu mẫu kiểm tra (trường trống, ngày không có thật, Ngày ký, loại tệp, số lần ký – TC_UC1.25_06–17) và trạng thái HĐ được gán khi lưu không nằm trong hàm `createContract` nên không có ca đơn vị tương ứng. Riêng UT_UC1.25_07 (TC_UC1.25_19 – `min-` của Ngày hết hạn) và UT_UC1.25_08 (TC_UC1.25_21 – Ngày hiệu lực trùng ngày hết hạn HĐ cũ) kiểm tra hai phần của RB5 mà câu 7 chưa cài đặt; TC_UC1.25_20 (`max+` của thời hạn) cùng nguyên nhân với UT_UC1.25_07 nên không thêm ca đơn vị riêng.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.25_01 | WB_UC1.25_01 (P1) | TC_UC1.25_25 | `employeeId` = `CB2026101`; `data` = `HOP_DONG_MOI` (L1, `HĐ-2026-101`, `2026-10-10` – `2028-10-09`) | `findEmployee` → `contractStatus: "none"`; `findActiveContractType` → `L1`; `findContractByNo` → `null`; `insertContract` → `{ employeeId, ...data }` | Trả về hợp đồng `contractNo` = `HĐ-2026-101`; `insertContract` được gọi với `("CB2026101", HOP_DONG_MOI)` | Đạt |
| UT_UC1.25_02 | WB_UC1.25_02 (P2, 2a Đ) | TC_UC1.25_03 | `employeeId` = `CB9999999`; `data` = `HOP_DONG_MOI` | `findEmployee` → `undefined` | Lỗi "Không thể tạo hợp đồng mới"; `insertContract` không được gọi | Đạt |
| UT_UC1.25_03 | WB_UC1.25_03 (P2, 2b Đ) | TC_UC1.25_04 | `employeeId` = `CB2026105`; `data` = `HOP_DONG_MOI` | `findEmployee` → `contractStatus: "valid"` | Lỗi "Không thể tạo hợp đồng mới"; `insertContract` không được gọi | Đạt |
| UT_UC1.25_04 | WB_UC1.25_04 (P3) | TC_UC1.25_05 | `employeeId` = `CB2026101`; `HOP_DONG_MOI` với `contractTypeId` = `L2` | `findEmployee` → `contractStatus: "none"`; `findActiveContractType("L2")` → `null` | Lỗi "Loại hợp đồng đã ngừng sử dụng"; `insertContract` không được gọi | Đạt |
| UT_UC1.25_05 | WB_UC1.25_05 (P4) | TC_UC1.25_18 | `employeeId` = `CB2026101`; `HOP_DONG_MOI` với `effectiveTo` = `2026-01-01` | `findEmployee` → `contractStatus: "none"`; `findActiveContractType` → `L1` | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"; `insertContract` không được gọi | Đạt |
| UT_UC1.25_06 | WB_UC1.25_06 (P5) | TC_UC1.25_22 | `employeeId` = `CB2026101`; `HOP_DONG_MOI` với `contractNo` = `HĐ-2025-102` | `findEmployee` → `contractStatus: "none"`; `findActiveContractType` → `L1`; `findContractByNo("HĐ-2025-102")` → hợp đồng đã có (`soHdDaCo`) | Lỗi "Số hợp đồng đã tồn tại"; `insertContract` không được gọi | Đạt |
| UT_UC1.25_07 | – (đặc tả: thời hạn 12–36 tháng) | TC_UC1.25_19 | `employeeId` = `CB2026101`; `HOP_DONG_MOI` với `effectiveTo` = `2027-10-08` (12 tháng − 1 ngày) | Như UT_UC1.25_01 | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | **Không đạt** – `promise resolved "{ employeeId: 'CB2026101', …(4) }" instead of rejecting` |
| UT_UC1.25_08 | – (đặc tả: không trùng HĐ cũ) | TC_UC1.25_21 | `employeeId` = `CB2026102`; `{ contractTypeId: "L1", contractNo: "HĐ-2026-102", effectiveFrom: "2026-10-24", effectiveTo: "2028-11-30" }` | `findEmployee` → CB2026102 (`pending_renewal`, HĐ cũ hết hạn `2026-10-24`); `findActiveContractType` → `L1`; `findContractByNo` → `null` | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | **Không đạt** – `promise resolved "{ employeeId: 'CB2026102', …(4) }" instead of rejecting` |

Sáu ca UT_UC1.25_01–06 đi đúng 6 đường của ca hộp trắng WB_UC1.25_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Hai ca UT_UC1.25_07, 08 không có trong bộ ca hộp trắng: mã chỉ so sánh hai ngày của chính HĐ mới nên hai ca này kiểm tra phần yêu cầu mà mã còn thiếu.

**d) Mã kiểm thử**

```ts
describe("createContract – UC 1.25 Thêm mới hợp đồng lao động", () => {
  test("UT_UC1.25_01 Test_CreateContract_NhanSuChuaHopDong_TaoThanhCong", async () => {
    // Dữ liệu: TC_UC1.25_25
    givenContractData();

    const hd = await createContract("CB2026101", HOP_DONG_MOI);

    expect(hd.contractNo).toBe("HĐ-2026-101");
    expect(db.insertContract).toHaveBeenCalledWith("CB2026101", HOP_DONG_MOI);
  });

  test("UT_UC1.25_02 Test_CreateContract_NhanSuKhongTonTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.25_03
    givenContractData();

    await expect(createContract("CB9999999", HOP_DONG_MOI)).rejects.toThrow("Không thể tạo hợp đồng mới");
    expect(db.insertContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.25_03 Test_CreateContract_NhanSuConHopDongHieuLuc_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.25_04
    givenContractData();

    await expect(createContract("CB2026105", HOP_DONG_MOI)).rejects.toThrow("Không thể tạo hợp đồng mới");
    expect(db.insertContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.25_04 Test_CreateContract_LoaiHopDongNgungSuDung_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.25_05
    givenContractData();

    await expect(createContract("CB2026101", { ...HOP_DONG_MOI, contractTypeId: "L2" }))
      .rejects.toThrow("Loại hợp đồng đã ngừng sử dụng");
    expect(db.insertContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.25_05 Test_CreateContract_NgayHetHanTruocNgayHieuLuc_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.25_18
    givenContractData();

    await expect(createContract("CB2026101", { ...HOP_DONG_MOI, effectiveTo: "2026-01-01" }))
      .rejects.toThrow("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước");
    expect(db.insertContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.25_06 Test_CreateContract_SoHopDongDaTonTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.25_22
    givenContractData({ soHdDaCo: ["HĐ-2025-102"] });

    await expect(createContract("CB2026101", { ...HOP_DONG_MOI, contractNo: "HĐ-2025-102" }))
      .rejects.toThrow("Số hợp đồng đã tồn tại");
    expect(db.insertContract).not.toHaveBeenCalled();
  });

  // Ca dưới thiết kế theo đặc tả UC 1.25 (không có trong bộ ca hộp trắng).
  test("UT_UC1.25_07 Test_CreateContract_ThoiHanThieu1NgayDuoiToiThieu_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.25_19 (min- của Ngày hết hạn: 12 tháng − 1 ngày)
    givenContractData();

    await expect(createContract("CB2026101", { ...HOP_DONG_MOI, effectiveTo: "2027-10-08" }),
      "đặc tả: loại L1 có thời hạn 12–36 tháng")
      .rejects.toThrow("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước");
  });

  // Ca dưới thiết kế theo đặc tả UC 1.25 (không có trong bộ ca hộp trắng).
  test("UT_UC1.25_08 Test_CreateContract_NgayHieuLucTrungNgayHetHanHopDongCu_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.25_21 (BR5 min-: Ngày hiệu lực = ngày hết hạn HĐ cũ 2026-10-24)
    givenContractData();

    await expect(createContract("CB2026102",
      { contractTypeId: "L1", contractNo: "HĐ-2026-102", effectiveFrom: "2026-10-24", effectiveTo: "2028-11-30" }),
      "đặc tả: Ngày hiệu lực phải sau ngày kết thúc HĐ cũ")
      .rejects.toThrow("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước");
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Dữ liệu lấy từ ca hộp đen*, *Đầu vào* và *Giá trị stub*: `givenContractData()` dựng toàn bộ stub dùng chung (nhân sự trong `NV`, loại `L1`, hôm nay…); riêng UT_UC1.25_06 gọi `givenContractData({ soHdDaCo: ["HĐ-2025-102"] })` để `findContractByNo` báo số `HĐ-2025-102` đã tồn tại. Tham số `data` lấy từ dữ liệu chuẩn `HOP_DONG_MOI`, chỉ ghi đè trường mà ca hộp đen thay đổi – đúng như cột *Dữ liệu kiểm thử* của ca đó; chú thích `// Dữ liệu: TC_UC1.25_xx` ghi ca hộp đen nguồn.
- **Act** (thực hiện) ← tên đơn vị: gọi `createContract(employeeId, data)`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: giá trị trả về kiểm tra bằng `expect(hd.contractNo).toBe(...)`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc có / không ghi CSDL kiểm tra bằng `toHaveBeenCalledWith(...)` / `not.toHaveBeenCalled()` trên `db.insertContract`.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.25_01 | Dữ liệu TC_UC1.25_25: CB2026101 `none` → câu 2 Sai; `L1` → câu 5 Sai; `2026-10-10` – `2028-10-09` → câu 7 Sai; `findContractByNo` → `null` → câu 10 Sai | `createContract("CB2026101", HOP_DONG_MOI)` | `hd.contractNo` là `HĐ-2026-101`; `insertContract` được gọi với `("CB2026101", HOP_DONG_MOI)` (câu 12 đã chạy) |
| UT_UC1.25_02 | Dữ liệu TC_UC1.25_03: `CB9999999` không có trong `NV` → `findEmployee` trả `undefined` → 2a Đúng | `createContract("CB9999999", HOP_DONG_MOI)` | `rejects.toThrow` đúng thông báo câu 3; `insertContract` không được gọi |
| UT_UC1.25_03 | Dữ liệu TC_UC1.25_04: CB2026105 có `contractStatus: "valid"` → 2a Sai, 2b Đúng | `createContract("CB2026105", HOP_DONG_MOI)` | Như UT_UC1.25_02 |
| UT_UC1.25_04 | Dữ liệu TC_UC1.25_05: `contractTypeId: "L2"` → `findActiveContractType` trả `null` → câu 5 Đúng | `createContract("CB2026101", { ...HOP_DONG_MOI, contractTypeId: "L2" })` | `rejects.toThrow` đúng thông báo câu 6; `insertContract` không được gọi |
| UT_UC1.25_05 | Dữ liệu TC_UC1.25_18: `effectiveTo: "2026-01-01"` ≤ `effectiveFrom` → câu 7 Đúng | `createContract("CB2026101", { ...HOP_DONG_MOI, effectiveTo: "2026-01-01" })` | `rejects.toThrow` đúng thông báo câu 8; `insertContract` không được gọi |
| UT_UC1.25_06 | Dữ liệu TC_UC1.25_22: `soHdDaCo: ["HĐ-2025-102"]` → `findContractByNo` trả hợp đồng → câu 10 Đúng | `createContract("CB2026101", { ...HOP_DONG_MOI, contractNo: "HĐ-2025-102" })` | `rejects.toThrow` đúng thông báo câu 11; `insertContract` không được gọi |
| UT_UC1.25_07 | Dữ liệu TC_UC1.25_19: như ca 01 nhưng `effectiveTo: "2027-10-08"` (12 tháng − 1 ngày) | `createContract("CB2026101", { ...HOP_DONG_MOI, effectiveTo: "2027-10-08" })` | `rejects.toThrow` thông báo câu 8 (theo đặc tả); tham số thứ hai của `expect` là thông điệp giải thích khi test không đạt |
| UT_UC1.25_08 | Dữ liệu TC_UC1.25_21: CB2026102 `pending_renewal` → câu 2 Sai; `effectiveFrom: "2026-10-24"` = ngày hết hạn HĐ cũ | `createContract("CB2026102", { …, effectiveFrom: "2026-10-24", … })` | `rejects.toThrow` thông báo câu 8 (theo đặc tả); hàm không tra HĐ cũ nên dự kiến không đạt |

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.27: CHỈNH SỬA HỢP ĐỒNG LAO ĐỘNG CHƯA CÓ HIỆU LỰC

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `updateContract(contractId, data)`; mã kiểm thử nằm trong khối `describe("updateContract …")`.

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
| Đặc tả RB5 (hàm không có bước kiểm tra thời gian) | Ngày hết hạn trước Ngày hiệu lực | `effectiveFrom` = `2026-10-20`, `effectiveTo` = `2025-10-20` | Theo đặc tả: lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | UT_07 |

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.27 (cột *Dữ liệu kiểm thử*, trên nền *dữ liệu chuẩn* `SUA_HD_130` – các giá trị sửa của `HĐ-2026-130`); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.27_01–06). HĐ được sửa → `contractId` + hợp đồng `findContract` trả về (trạng thái "Còn hiệu lực" → `status: "valid"`, "Chưa có hiệu lực" → `"not_effective"`); "Số HĐ của HĐ khác" → `findOtherContractByNo` trả hợp đồng. Ca TC_UC1.27_01 bị chặn ở giao diện (nút "Sửa hợp đồng" bị ẩn) nên `data` của UT_UC1.27_03 giữ nguyên số cũ; ca đơn vị kiểm tra rằng hàm vẫn từ chối nếu được gọi trực tiếp. Nhánh "không tìm thấy hợp đồng" không xảy ra được từ giao diện (luôn mở HĐ có thật) nên dữ liệu của UT_UC1.27_02 **bổ sung từ hộp trắng**. Các ràng buộc do biểu mẫu kiểm tra (TC_UC1.27_04–14) không nằm trong hàm `updateContract` nên không có ca đơn vị tương ứng. UT_UC1.27_04 giữ đúng ngày hiện có `2026-10-09` – `2028-10-08` như TC_UC1.27_15 (ca này chỉ sửa Nội dung). UT_UC1.27_07 lấy dữ liệu TC_UC1.27_17 (Ngày hết hạn `20/10/2025` trước Ngày hiệu lực) để kiểm tra RB5. Các ca TC_UC1.27_18–20 (thời hạn `min-`, `max+`, trùng HĐ trước) **không có UT riêng** vì cùng một nguyên nhân – hàm không có bước kiểm tra thời gian nào ngoài câu 7 (so với hôm nay) – nên một ca đại diện đủ để ghi nhận BUG_UC1.27_01; riêng TC_UC1.27_20 cần dữ liệu HĐ trước mà hàm hiện không truy vấn (không có lời gọi `db` nào để stub). Sau khi sửa lỗi cần bổ sung ca đơn vị cho ba giá trị này.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.27_01 | WB_UC1.27_01 (P1) | TC_UC1.27_22 | `contractId` = `HĐ-2026-130`; `data` = `SUA_HD_130` (`HĐ-2026-130A`, `2026-10-20` – `2028-10-19`) | `today` → `2026-10-09`; `findContract` → `HĐ-2026-130` (`not_effective`, từ `2026-10-19`); `findOtherContractByNo` → `null`; `updateContract` → hợp đồng cũ ghép `data` | Trả về hợp đồng có các trường của `data`, `status` vẫn `not_effective`; `updateContract` được gọi với `("HĐ-2026-130", SUA_HD_130)` | Đạt |
| UT_UC1.27_02 | WB_UC1.27_02 (P2) | – (bổ sung từ hộp trắng) | `contractId` = `UUID-0`; `data` = `SUA_HD_130` | `findContract` → `undefined` | Lỗi "Không tìm thấy hợp đồng"; `updateContract` không được gọi | Đạt |
| UT_UC1.27_03 | WB_UC1.27_03 (P3, 5a Đ) | TC_UC1.27_01 | `contractId` = `HĐ-2025-131`; `SUA_HD_130` với `contractNo` = `HĐ-2025-131` | `findContract` → `HĐ-2025-131` (`valid`) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."; `updateContract` không được gọi | Đạt |
| UT_UC1.27_04 | WB_UC1.27_04 (P3, 5b Đ) | TC_UC1.27_15 | `contractId` = `HĐ-2026-134`; `{ contractNo: "HĐ-2026-134", effectiveFrom: "2026-10-09", effectiveTo: "2028-10-08" }` (giữ ngày hiện có) | `today` → `2026-10-09`; `findContract` → `HĐ-2026-134` (`not_effective`, từ `2026-10-09`) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."; `updateContract` không được gọi | Đạt |
| UT_UC1.27_05 | WB_UC1.27_05 (P4) | TC_UC1.27_16 | `contractId` = `HĐ-2026-130`; `SUA_HD_130` với `effectiveFrom` = `HOM_NAY` (`2026-10-09`) | `today` → `2026-10-09`; `findContract` → `HĐ-2026-130` | Lỗi "Ngày hiệu lực phải sau ngày hiện tại"; `updateContract` không được gọi | Đạt |
| UT_UC1.27_06 | WB_UC1.27_06 (P5) | TC_UC1.27_21 | `contractId` = `HĐ-2026-130`; `SUA_HD_130` với `contractNo` = `SO_HD_DA_CO` (`HĐ-2026-101`) | `findContract` → `HĐ-2026-130`; `findOtherContractByNo("HĐ-2026-101")` → hợp đồng khác | Lỗi "Số hợp đồng đã tồn tại"; `updateContract` không được gọi | Đạt |
| UT_UC1.27_07 | – (đặc tả RB5) | TC_UC1.27_17 | `contractId` = `HĐ-2026-130`; `SUA_HD_130` với `effectiveTo` = `2025-10-20` | Như UT_UC1.27_01 | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"; `updateContract` không được gọi | **Không đạt** – `promise resolved "{ id: 'HĐ-2026-130', …(5) }" instead of rejecting` |

Sáu ca UT_UC1.27_01–06 đi đúng 6 đường của ca hộp trắng WB_UC1.27_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Ca UT_UC1.27_07 không có trong bộ ca hộp trắng: hàm không kiểm tra `effectiveTo` nên ca này kiểm tra phần yêu cầu (RB5) mà mã còn thiếu.

**d) Mã kiểm thử**

```ts
describe("updateContract – UC 1.27 Chỉnh sửa hợp đồng chưa có hiệu lực", () => {
  test("UT_UC1.27_01 Test_UpdateContract_HopDongChuaHieuLuc_SuaThanhCong", async () => {
    // Dữ liệu: TC_UC1.27_22
    givenContractData();

    const hd = await updateContract("HĐ-2026-130", SUA_HD_130);

    expect(hd).toMatchObject({ ...SUA_HD_130, status: "not_effective" });
    expect(db.updateContract).toHaveBeenCalledWith("HĐ-2026-130", SUA_HD_130);
  });

  test("UT_UC1.27_02 Test_UpdateContract_KhongTimThayHopDong_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.27_02): giao diện luôn mở hợp đồng có thật
    givenContractData();

    await expect(updateContract("UUID-0", SUA_HD_130)).rejects.toThrow("Không tìm thấy hợp đồng");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.27_03 Test_UpdateContract_HopDongDangHieuLuc_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.27_01 (HĐ "Còn hiệu lực"; data giữ nguyên số cũ vì biểu mẫu không mở)
    givenContractData();

    await expect(updateContract("HĐ-2025-131", { ...SUA_HD_130, contractNo: "HĐ-2025-131" }))
      .rejects.toThrow("Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.27_04 Test_UpdateContract_HopDongHieuLucTuHomNay_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.27_15 (chỉ sửa Nội dung, giữ ngày hiện có 2026-10-09 – 2028-10-08)
    givenContractData();

    await expect(updateContract("HĐ-2026-134", { contractNo: "HĐ-2026-134", effectiveFrom: "2026-10-09", effectiveTo: "2028-10-08" }))
      .rejects.toThrow("Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.27_05 Test_UpdateContract_NgayHieuLucMoiLaHomNay_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.27_16
    givenContractData();

    await expect(updateContract("HĐ-2026-130", { ...SUA_HD_130, effectiveFrom: HOM_NAY }))
      .rejects.toThrow("Ngày hiệu lực phải sau ngày hiện tại");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.27_06 Test_UpdateContract_SoHopDongTrungHopDongKhac_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.27_21
    givenContractData();

    await expect(updateContract("HĐ-2026-130", { ...SUA_HD_130, contractNo: SO_HD_DA_CO }))
      .rejects.toThrow("Số hợp đồng đã tồn tại");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  // Ca dưới thiết kế theo đặc tả UC 1.27 (không có trong bộ ca hộp trắng).
  test("UT_UC1.27_07 Test_UpdateContract_NgayHetHanTruocNgayHieuLuc_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.27_17
    givenContractData();

    await expect(updateContract("HĐ-2026-130", { ...SUA_HD_130, effectiveTo: "2025-10-20" }),
      "đặc tả RB5: Ngày hết hạn phải sau Ngày hiệu lực, thời hạn 12–36 tháng")
      .rejects.toThrow("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước");
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Dữ liệu lấy từ ca hộp đen*, *Đầu vào* và *Giá trị stub*: `givenContractData()` cố định `db.today()` = `HOM_NAY`, cho `findContract` tra trong `HD`, cho `findOtherContractByNo` chỉ báo trùng với `SO_HD_DA_CO`; tham số `contractId` chọn hợp đồng mẫu có trạng thái / ngày hiệu lực đúng như ca hộp đen, `data` là dữ liệu chuẩn `SUA_HD_130` ghi đè đúng trường mà ca hộp đen thay đổi.
- **Act** (thực hiện) ← tên đơn vị: gọi `updateContract(contractId, data)`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: hợp đồng trả về kiểm tra bằng `toMatchObject({ ...SUA_HD_130, status: "not_effective" })`; lỗi kiểm tra bằng `rejects.toThrow("<thông báo>")`; có / không ghi CSDL kiểm tra bằng `toHaveBeenCalledWith(...)` / `not.toHaveBeenCalled()` trên `db.updateContract`.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.27_01 | Dữ liệu TC_UC1.27_22: `HĐ-2026-130` `not_effective`, từ `2026-10-19` > hôm nay → câu 3, 5 Sai; `effectiveFrom` = `2026-10-20` → câu 7 Sai; số `HĐ-2026-130A` không trùng → câu 10 Sai | `updateContract("HĐ-2026-130", SUA_HD_130)` | `hd` khớp `{ ...SUA_HD_130, status: "not_effective" }`; `updateContract` được gọi với `("HĐ-2026-130", SUA_HD_130)` (câu 12 đã chạy) |
| UT_UC1.27_02 | Bổ sung từ hộp trắng: `UUID-0` không có trong `HD` → `findContract` trả `undefined` → câu 3 Đúng | `updateContract("UUID-0", SUA_HD_130)` | `rejects.toThrow` đúng thông báo câu 4; `updateContract` không được gọi |
| UT_UC1.27_03 | Dữ liệu TC_UC1.27_01: `HĐ-2025-131` `valid` → 5a Đúng | `updateContract("HĐ-2025-131", { … })` | `rejects.toThrow` đúng thông báo câu 6; `updateContract` không được gọi |
| UT_UC1.27_04 | Dữ liệu TC_UC1.27_15: `HĐ-2026-134` `not_effective` → 5a Sai; `effectiveFrom` = `2026-10-09` ≤ `HOM_NAY` → 5b Đúng | `updateContract("HĐ-2026-134", { … })` | Như UT_UC1.27_03 |
| UT_UC1.27_05 | Dữ liệu TC_UC1.27_16: `HĐ-2026-130` → câu 5 Sai; `effectiveFrom: HOM_NAY` → câu 7 Đúng | `updateContract("HĐ-2026-130", { ...SUA_HD_130, effectiveFrom: HOM_NAY })` | `rejects.toThrow` đúng thông báo câu 8; `updateContract` không được gọi |
| UT_UC1.27_06 | Dữ liệu TC_UC1.27_21: `contractNo: SO_HD_DA_CO` → `findOtherContractByNo` trả hợp đồng khác → câu 10 Đúng | `updateContract("HĐ-2026-130", { ...SUA_HD_130, contractNo: SO_HD_DA_CO })` | `rejects.toThrow` đúng thông báo câu 11; `updateContract` không được gọi |
| UT_UC1.27_07 | Dữ liệu TC_UC1.27_17: như UT_UC1.27_01 nhưng `effectiveTo: "2025-10-20"` (trước Ngày hiệu lực) | `updateContract("HĐ-2026-130", { ...SUA_HD_130, effectiveTo: "2025-10-20" })` | `rejects.toThrow` thông báo E3 (theo đặc tả RB5); hàm không kiểm tra `effectiveTo` nên dự kiến không đạt |

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.28: CHẤM DỨT HỢP ĐỒNG LAO ĐỘNG TRƯỚC HẠN

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `terminateContract(contractId, data)`; mã kiểm thử nằm trong khối `describe("terminateContract …")`.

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
| | S | `terminatedOn` = `2026-09-30` (trong thời hạn) | Câu 10: `updateContract` được gọi với `{ status: "expired", terminatedOn, reason }` | UT_01, 07 |
| Câu 12 `remaining === 0` | `true` | Stub `countValidContracts("CB2026120")` → `0` | Trả về `{ noValidContractLeft: true }` | UT_01 |
| | `false` | Stub `countValidContracts("CB2026121")` → `1` | Trả về `{ noValidContractLeft: false }`; `countValidContracts` được gọi với `CB2026121` | UT_07 |
| Đặc tả: lý do không tính khoảng trắng (câu 1 chưa kiểm) | Lý do chỉ gồm khoảng trắng | `reason` = `"   "` | Theo đặc tả: lỗi như câu 2 | UT_08 |

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.28 (cột *Dữ liệu kiểm thử*, trên nền *dữ liệu chuẩn* `CHAM_DUT` – `HĐ-2025-120`, Ngày chấm dứt `30/09/2026` = nom, Lý do `Nhân sự xin nghỉ việc theo nguyện vọng`); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.28_01–07). HĐ cần chấm dứt → `contractId` + hợp đồng `findContract` trả về; "nhân sự còn HĐ đang áp dụng khác" → `countValidContracts` trả `1`. Hai giá trị biên `min-`, `max+` của Ngày chấm dứt (TC_UC1.28_09, 10) chính là hai giá trị làm 8a, 8b Đúng. Ca TC_UC1.28_01 bị chặn ở giao diện nên Ngày chấm dứt, Lý do của UT_UC1.28_04 lấy theo dữ liệu chuẩn. Nhánh "không tìm thấy hợp đồng" không xảy ra được từ giao diện nên dữ liệu của UT_UC1.28_03 **bổ sung từ hộp trắng**. Ngày trống / không có thật, hộp thoại Hủy (TC_UC1.28_04, 05, 08) do giao diện xử lý, không nằm trong hàm.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.28_01 | WB_UC1.28_01 (P1) | TC_UC1.28_11 | `contractId` = `HĐ-2025-120`; `data` = `CHAM_DUT` (`2026-09-30`, "Nhân sự xin nghỉ việc theo nguyện vọng") | `findContract` → `HĐ-2025-120` (`valid`, `2025-10-01` – `2027-09-30`, CB2026120); `countValidContracts` → `0` | `{ noValidContractLeft: true }`; `updateContract` được gọi với `("HĐ-2025-120", { status: "expired", terminatedOn, reason })` | Đạt |
| UT_UC1.28_02 | WB_UC1.28_02 (P2) | TC_UC1.28_06 | `contractId` = `HĐ-2025-120`; `CHAM_DUT` với `reason` = `""` | (không cần – hàm dừng trước khi gọi CSDL) | Lỗi "Lý do chấm dứt không được để trống"; `findContract` không được gọi | Đạt |
| UT_UC1.28_03 | WB_UC1.28_03 (P3) | – (bổ sung từ hộp trắng) | `contractId` = `UUID-0`; `data` = `CHAM_DUT` | `findContract` → `undefined` | Lỗi "Không tìm thấy hợp đồng"; `updateContract` không được gọi | Đạt |
| UT_UC1.28_04 | WB_UC1.28_04 (P4) | TC_UC1.28_01 | `contractId` = `HĐ-2026-123`; `data` = `CHAM_DUT` | `findContract` → `HĐ-2026-123` (`not_effective`) | Lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"; `updateContract` không được gọi | Đạt |
| UT_UC1.28_05 | WB_UC1.28_05 (P5, 8a Đ) | TC_UC1.28_09 | `contractId` = `HĐ-2025-120`; `CHAM_DUT` với `terminatedOn` = `2025-09-30` | `findContract` → `HĐ-2025-120` (từ `2025-10-01`) | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"; `updateContract` không được gọi | Đạt |
| UT_UC1.28_06 | WB_UC1.28_06 (P5, 8b Đ) | TC_UC1.28_10 | `contractId` = `HĐ-2025-120`; `CHAM_DUT` với `terminatedOn` = `2027-09-30` | `findContract` → `HĐ-2025-120` (đến `2027-09-30`) | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"; `updateContract` không được gọi | Đạt |
| UT_UC1.28_07 | WB_UC1.28_07 (P1) | TC_UC1.28_16 | `contractId` = `HĐ-2025-121`; `data` = `CHAM_DUT` | `findContract` → `HĐ-2025-121` (`valid`, CB2026121); `countValidContracts("CB2026121")` → `1` | `{ noValidContractLeft: false }`; `countValidContracts` được gọi với `CB2026121` | Đạt |
| UT_UC1.28_08 | – (đặc tả: lý do không tính khoảng trắng) | TC_UC1.28_07 | `contractId` = `HĐ-2025-120`; `CHAM_DUT` với `reason` = `"   "` | Như UT_UC1.28_01 | Lỗi "Lý do chấm dứt không được để trống" | **Không đạt** – `promise resolved "{ noValidContractLeft: true }" instead of rejecting` |

Bảy ca UT_UC1.28_01–07 đi đúng 7 đường của ca hộp trắng WB_UC1.28_01–07 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Ca UT_UC1.28_08 không có trong bộ ca hộp trắng: chuỗi `"   "` khác rỗng nên câu 1 vẫn đi nhánh Sai, ca này kiểm tra phần yêu cầu mà mã còn thiếu.

**d) Mã kiểm thử**

```ts
describe("terminateContract – UC 1.28 Chấm dứt hợp đồng trước hạn", () => {
  test("UT_UC1.28_01 Test_TerminateContract_HopDongDuyNhat_ChamDutVaBaoHetHopDong", async () => {
    // Dữ liệu: TC_UC1.28_11
    givenContractData();

    const res = await terminateContract("HĐ-2025-120", CHAM_DUT);

    expect(res).toEqual({ noValidContractLeft: true });
    expect(db.updateContract).toHaveBeenCalledWith("HĐ-2025-120", { status: "expired", ...CHAM_DUT });
  });

  test("UT_UC1.28_02 Test_TerminateContract_LyDoRong_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.28_06
    givenContractData();

    await expect(terminateContract("HĐ-2025-120", { ...CHAM_DUT, reason: "" }))
      .rejects.toThrow("Lý do chấm dứt không được để trống");
    expect(db.findContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.28_03 Test_TerminateContract_KhongTimThayHopDong_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.28_03): giao diện luôn mở hợp đồng có thật
    givenContractData();

    await expect(terminateContract("UUID-0", CHAM_DUT)).rejects.toThrow("Không tìm thấy hợp đồng");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.28_04 Test_TerminateContract_HopDongChuaHieuLuc_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.28_01 (HĐ "Chưa có hiệu lực")
    givenContractData();

    await expect(terminateContract("HĐ-2026-123", CHAM_DUT))
      .rejects.toThrow("Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.28_05 Test_TerminateContract_NgayChamDutTruocNgayHieuLuc_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.28_09 (min-)
    givenContractData();

    await expect(terminateContract("HĐ-2025-120", { ...CHAM_DUT, terminatedOn: "2025-09-30" }))
      .rejects.toThrow("Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.28_06 Test_TerminateContract_NgayChamDutBangNgayHetHan_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.28_10 (max+)
    givenContractData();

    await expect(terminateContract("HĐ-2025-120", { ...CHAM_DUT, terminatedOn: "2027-09-30" }))
      .rejects.toThrow("Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.28_07 Test_TerminateContract_ConHopDongKhac_KhongBaoHetHopDong", async () => {
    // Dữ liệu: TC_UC1.28_16
    givenContractData();

    const res = await terminateContract("HĐ-2025-121", CHAM_DUT);

    expect(res).toEqual({ noValidContractLeft: false });
    expect(db.countValidContracts).toHaveBeenCalledWith("CB2026121");
  });

  // Ca dưới thiết kế theo đặc tả UC 1.28 (không có trong bộ ca hộp trắng).
  test("UT_UC1.28_08 Test_TerminateContract_LyDoChiCoKhoangTrang_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.28_07
    givenContractData();

    await expect(terminateContract("HĐ-2025-120", { ...CHAM_DUT, reason: "   " }),
      "đặc tả: lý do bắt buộc, không tính khoảng trắng hai đầu")
      .rejects.toThrow("Lý do chấm dứt không được để trống");
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Dữ liệu lấy từ ca hộp đen*, *Đầu vào* và *Giá trị stub*: `givenContractData()` cho `findContract` tra trong `HD` và cho `countValidContracts` trả `1` với CB2026121 (còn hợp đồng khác), `0` với nhân sự còn lại; tham số `contractId` chọn hợp đồng mẫu đúng như ca hộp đen, `data` là dữ liệu chuẩn `CHAM_DUT` ghi đè đúng trường (`terminatedOn` hoặc `reason`) mà ca hộp đen thay đổi.
- **Act** (thực hiện) ← tên đơn vị: gọi `terminateContract(contractId, data)`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: đối tượng trả về kiểm tra bằng `toEqual({ noValidContractLeft: … })`; lỗi kiểm tra bằng `rejects.toThrow("<thông báo>")`; việc ghi CSDL kiểm tra bằng `toHaveBeenCalledWith(...)` / `not.toHaveBeenCalled()` trên `db.updateContract`; riêng UT_UC1.28_02 kiểm tra `db.findContract` không được gọi để chứng minh hàm dừng ngay ở câu 2.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.28_01 | Dữ liệu TC_UC1.28_11: có lý do → câu 1 Sai; `HĐ-2025-120` `valid` → câu 4, 6 Sai; `2026-09-30` trong `2025-10-01` – `2027-09-30` → câu 8 Sai; `countValidContracts("CB2026120")` → `0` | `terminateContract("HĐ-2025-120", CHAM_DUT)` | Kết quả bằng `{ noValidContractLeft: true }`; `updateContract` được gọi với `("HĐ-2025-120", { status: "expired", ...CHAM_DUT })` (câu 10 đã chạy) |
| UT_UC1.28_02 | Dữ liệu TC_UC1.28_06: `reason: ""` → câu 1 Đúng | `terminateContract("HĐ-2025-120", { ...CHAM_DUT, reason: "" })` | `rejects.toThrow` đúng thông báo câu 2; `findContract` không được gọi |
| UT_UC1.28_03 | Bổ sung từ hộp trắng: `UUID-0` không có trong `HD` → `findContract` trả `undefined` → câu 4 Đúng | `terminateContract("UUID-0", CHAM_DUT)` | `rejects.toThrow` đúng thông báo câu 5; `updateContract` không được gọi |
| UT_UC1.28_04 | Dữ liệu TC_UC1.28_01: `HĐ-2026-123` `not_effective` → câu 6 Đúng | `terminateContract("HĐ-2026-123", CHAM_DUT)` | `rejects.toThrow` đúng thông báo câu 7; `updateContract` không được gọi |
| UT_UC1.28_05 | Dữ liệu TC_UC1.28_09: `terminatedOn: "2025-09-30"` < `effectiveFrom` → 8a Đúng | `terminateContract("HĐ-2025-120", { ...CHAM_DUT, terminatedOn: "2025-09-30" })` | `rejects.toThrow` đúng thông báo câu 9; `updateContract` không được gọi |
| UT_UC1.28_06 | Dữ liệu TC_UC1.28_10: `terminatedOn: "2027-09-30"` → 8a Sai, 8b Đúng (= `effectiveTo`) | `terminateContract("HĐ-2025-120", { ...CHAM_DUT, terminatedOn: "2027-09-30" })` | Như UT_UC1.28_05 |
| UT_UC1.28_07 | Dữ liệu TC_UC1.28_16: `HĐ-2025-121` `valid`, ngày hợp lệ → đi P1; `countValidContracts("CB2026121")` → `1` | `terminateContract("HĐ-2025-121", CHAM_DUT)` | Kết quả bằng `{ noValidContractLeft: false }`; `countValidContracts` được gọi với `"CB2026121"` |
| UT_UC1.28_08 | Dữ liệu TC_UC1.28_07: như UT_UC1.28_01 nhưng `reason: "   "` | `terminateContract("HĐ-2025-120", { ...CHAM_DUT, reason: "   " })` | `rejects.toThrow` thông báo câu 2 (theo đặc tả); tham số thứ hai của `expect` là thông điệp giải thích khi test không đạt |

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
 × UT_UC1.25_07 Test_CreateContract_ThoiHanThieu1NgayDuoiToiThieu_BaoLoi 7ms
   → promise resolved "{ employeeId: 'CB2026101', …(4) }" instead of rejecting
 × UT_UC1.25_08 Test_CreateContract_NgayHieuLucTrungNgayHetHanHopDongCu_BaoLoi 1ms
   → promise resolved "{ employeeId: 'CB2026102', …(4) }" instead of rejecting
 ✓ UT_UC1.27_01 Test_UpdateContract_HopDongChuaHieuLuc_SuaThanhCong 1ms
 ✓ UT_UC1.27_02 Test_UpdateContract_KhongTimThayHopDong_BaoLoi 0ms
 ✓ UT_UC1.27_03 Test_UpdateContract_HopDongDangHieuLuc_BaoLoi 0ms
 ✓ UT_UC1.27_04 Test_UpdateContract_HopDongHieuLucTuHomNay_BaoLoi 0ms
 ✓ UT_UC1.27_05 Test_UpdateContract_NgayHieuLucMoiLaHomNay_BaoLoi 0ms
 ✓ UT_UC1.27_06 Test_UpdateContract_SoHopDongTrungHopDongKhac_BaoLoi 0ms
 × UT_UC1.27_07 Test_UpdateContract_NgayHetHanTruocNgayHieuLuc_BaoLoi 1ms
   → promise resolved "{ id: 'HĐ-2026-130', …(5) }" instead of rejecting
 ✓ UT_UC1.28_01 Test_TerminateContract_HopDongDuyNhat_ChamDutVaBaoHetHopDong 0ms
 ✓ UT_UC1.28_02 Test_TerminateContract_LyDoRong_BaoLoi 0ms
 ✓ UT_UC1.28_03 Test_TerminateContract_KhongTimThayHopDong_BaoLoi 0ms
 ✓ UT_UC1.28_04 Test_TerminateContract_HopDongChuaHieuLuc_BaoLoi 0ms
 ✓ UT_UC1.28_05 Test_TerminateContract_NgayChamDutTruocNgayHieuLuc_BaoLoi 0ms
 ✓ UT_UC1.28_06 Test_TerminateContract_NgayChamDutBangNgayHetHan_BaoLoi 0ms
 ✓ UT_UC1.28_07 Test_TerminateContract_ConHopDongKhac_KhongBaoHetHopDong 0ms
 × UT_UC1.28_08 Test_TerminateContract_LyDoChiCoKhoangTrang_BaoLoi 0ms
   → promise resolved "{ noValidContractLeft: true }" instead of rejecting
 Test Files  1 failed (1)
      Tests  4 failed | 19 passed (23)
   Duration  438ms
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

**c) Sai khác giữa mã rút gọn và đặc tả**

Các mã lỗi dưới đây ghi nhận hành vi của hàm rút gọn khi chạy với stub; chưa xác nhận lỗi trên HRMS.

| Mã lỗi (ca phát hiện) | Mô tả và nguyên nhân | Đề xuất sửa |
| :--- | :--- | :--- |
| BUG_UC1.25_01<br>(UT_UC1.25_07, dữ liệu TC_UC1.25_19) | Tạo được hợp đồng loại L1 có thời hạn **12 tháng − 1 ngày** (`2026-10-10` – `2027-10-08`). Đặc tả yêu cầu thời hạn nằm trong khoảng tối thiểu – tối đa của loại hợp đồng (L1: 12–36 tháng). *Nguyên nhân:* Câu 7 chỉ so sánh ngày hết hạn với ngày hiệu lực, không dùng thời hạn tối thiểu / tối đa của loại hợp đồng `type` (phần dòng dữ liệu cũng cho thấy `type` chỉ được dùng ở câu 5). | Câu 7 kiểm tra ngày hết hạn nằm trong khoảng thời hạn tối thiểu – tối đa (`minMonths`, `maxMonths`) của loại hợp đồng (đoạn mã đề xuất bên dưới) |
| BUG_UC1.25_02<br>(UT_UC1.25_08, dữ liệu TC_UC1.25_21) | Tạo được HĐ mới cho CB2026102 có Ngày hiệu lực `24/10/2026` **trùng** ngày hết hạn HĐ cũ `HĐ-2025-102`. Đặc tả RB5 yêu cầu Ngày hiệu lực sau Ngày kết thúc HĐ cũ. *Nguyên nhân:* hàm không tra HĐ cũ của nhân sự (không có lời gọi CSDL nào lấy HĐ trước). | Thêm truy vấn HĐ gần nhất của nhân sự và so sánh với Ngày hiệu lực trước câu 9 |
| BUG_UC1.27_01<br>(UT_UC1.27_07, dữ liệu TC_UC1.27_17) | Sửa được HĐ `HĐ-2026-130` thành Ngày hết hạn `20/10/2025` **trước** Ngày hiệu lực `20/10/2026`. Đặc tả RB5 yêu cầu Ngày hết hạn sau Ngày hiệu lực, thời hạn 12–36 tháng và không trùng HĐ trước. *Nguyên nhân:* `updateContract` không có bước kiểm tra thời gian nào ngoài câu 7 (Ngày hiệu lực so với hôm nay); `data.effectiveTo` không được dùng ở điều kiện nào. | Thêm sau câu 8 cùng kiểm tra thời gian như `createContract` đã sửa |
| BUG_UC1.28_01<br>(UT_UC1.28_08, dữ liệu TC_UC1.28_07) | Chấp nhận lý do chấm dứt **chỉ gồm khoảng trắng** và chấm dứt hợp đồng. Đặc tả yêu cầu lý do bắt buộc, không tính khoảng trắng hai đầu. *Nguyên nhân:* Câu 1 dùng `!data.reason`, chuỗi `"   "` vẫn là giá trị đúng. | Câu 1 kiểm tra thêm `!data.reason.trim()` |

*Đề xuất sửa* (chưa áp dụng vào `src/`; `db.findPreviousContract` là hàm CSDL mới cần bổ sung):

```ts
// Ngày hết hạn của thời hạn n tháng: from + n tháng − 1 ngày (dạng "yyyy-mm-dd")
function endOfTerm(from, months) {
  const d = new Date(from + "T00:00:00Z");
  d.setUTCMonth(d.getUTCMonth() + months);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

// createContract – thay câu 7 (BUG_UC1.25_01, BUG_UC1.25_02)
const prev = await db.findPreviousContract(employeeId, null);           // HĐ gần nhất của nhân sự
if (data.effectiveTo < endOfTerm(data.effectiveFrom, type.minMonths) ||
    data.effectiveTo > endOfTerm(data.effectiveFrom, type.maxMonths) ||
    (prev && data.effectiveFrom <= (prev.terminatedOn ?? prev.effectiveTo)))
  throw new Error("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước");

// updateContract – thêm sau câu 8 (BUG_UC1.27_01), với loại HĐ và HĐ trước của chính HĐ đang sửa
const type = await db.findActiveContractType(data.contractTypeId ?? contract.contractTypeId);
const prev = await db.findPreviousContract(contract.employeeId, contractId);
// … cùng điều kiện như createContract ở trên …

// terminateContract – câu 1 (BUG_UC1.28_01)
if (!data.reason || !data.reason.trim())
  throw new Error("Lý do chấm dứt không được để trống");
```

Sau khi sửa cần chạy lại toàn bộ `tests/contracts.test.ts` (kiểm thử hồi quy) và bổ sung ca đơn vị cho TC_UC1.25_20, TC_UC1.27_18–20.

**Tổng hợp kiểm thử đơn vị – Ngô Đức Nam Khánh (2351060452)**

| Use Case | Đơn vị (hàm) | Số test | Đạt | Không đạt | Bao phủ câu lệnh / nhánh |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1.25 Thêm mới hợp đồng lao động | `createContract()` | 8 | 6 | 2 | 100% / 100% |
| 1.27 Chỉnh sửa hợp đồng lao động chưa có hiệu lực | `updateContract()` | 7 | 6 | 1 | 100% / 100% |
| 1.28 Chấm dứt hợp đồng lao động trước hạn | `terminateContract()` | 8 | 7 | 1 | 100% / 100% |
| **Tổng** | | **23** | **19** | **4** | |
