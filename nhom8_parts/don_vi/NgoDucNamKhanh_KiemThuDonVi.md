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

**b) Mã kiểm thử**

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

Ca UT_UC1.25_07 được thiết kế theo đặc tả UC 1.25 (BR4), không có trong bộ ca hộp trắng.

**c) Ca kiểm thử và kết quả chạy**

Hợp đồng mẫu `HOP_DONG_MOI`: loại L1, số `HĐ-2026-101`, hiệu lực `2026-10-10` – `2027-10-09` (12 tháng).

| Mã ca | Ca hộp trắng / nguồn | Đầu vào / giá trị stub | Kết quả mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- |
| UT_UC1.25_01 | WB_UC1.25_01 (P1) | CB2026101 (chưa hợp đồng), `HOP_DONG_MOI` | Trả về hợp đồng `HĐ-2026-101`; `insertContract` được gọi đúng dữ liệu | Đạt |
| UT_UC1.25_02 | WB_UC1.25_02 (P2, 2a Đ) | Nhân sự `UUID-0` (không tồn tại) | Lỗi "Không thể tạo hợp đồng mới"; không ghi CSDL | Đạt |
| UT_UC1.25_03 | WB_UC1.25_03 (P2, 2b Đ) | CB2026105 (HĐ còn hiệu lực) | Lỗi "Không thể tạo hợp đồng mới" | Đạt |
| UT_UC1.25_04 | WB_UC1.25_04 (P3) | Loại `L2` (ngừng sử dụng) | Lỗi "Loại hợp đồng đã ngừng sử dụng" | Đạt |
| UT_UC1.25_05 | WB_UC1.25_05 (P4) | Ngày hết hạn `2026-01-01` trước ngày hiệu lực | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | Đạt |
| UT_UC1.25_06 | WB_UC1.25_06 (P5) | Số `HĐ-2026-101` đã tồn tại | Lỗi "Số hợp đồng đã tồn tại" | Đạt |
| UT_UC1.25_07 | Đặc tả UC 1.25, BR4 | Loại L1, hiệu lực `2026-10-10` – `2026-11-09` (1 tháng < 12 tháng tối thiểu) | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | **Không đạt** – `promise resolved "{ employeeId: 'CB2026101', …(4) }" instead of rejecting` |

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

**b) Mã kiểm thử**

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

**c) Ca kiểm thử và kết quả chạy**

| Mã ca | Ca hộp trắng | Đầu vào / giá trị stub | Kết quả mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- |
| UT_UC1.27_01 | WB_UC1.27_01 (P1) | `HĐ-2026-130` (`not_effective`, từ `2026-10-19`); số mới `HĐ-2026-130A`, hiệu lực `2026-10-20` | Trả về hợp đồng đã sửa, vẫn `not_effective`; `updateContract` được gọi đúng dữ liệu | Đạt |
| UT_UC1.27_02 | WB_UC1.27_02 (P2) | `UUID-0` (không tồn tại) | Lỗi "Không tìm thấy hợp đồng" | Đạt |
| UT_UC1.27_03 | WB_UC1.27_03 (P3, 5a Đ) | `HĐ-2025-131` (`valid`) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | Đạt |
| UT_UC1.27_04 | WB_UC1.27_04 (P3, 5b Đ) | `HĐ-2026-134` (`not_effective` nhưng hiệu lực từ hôm nay) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | Đạt |
| UT_UC1.27_05 | WB_UC1.27_05 (P4) | Ngày hiệu lực mới = hôm nay `2026-10-09` | Lỗi "Ngày hiệu lực phải sau ngày hiện tại" | Đạt |
| UT_UC1.27_06 | WB_UC1.27_06 (P5) | Số mới `HĐ-2026-101` trùng hợp đồng khác | Lỗi "Số hợp đồng đã tồn tại"; không ghi CSDL | Đạt |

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

**b) Mã kiểm thử**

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

Ca UT_UC1.28_08 được thiết kế theo đặc tả UC 1.28 (BR3), không có trong bộ ca hộp trắng.

**c) Ca kiểm thử và kết quả chạy**

| Mã ca | Ca hộp trắng / nguồn | Đầu vào / giá trị stub | Kết quả mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- |
| UT_UC1.28_01 | WB_UC1.28_01 (P1) | `HĐ-2025-120` (HĐ `valid` duy nhất của CB2026120), chấm dứt `2026-10-09`, có lý do | `{ noValidContractLeft: true }`; hợp đồng chuyển `expired`, lưu ngày và lý do | Đạt |
| UT_UC1.28_02 | WB_UC1.28_02 (P2) | Lý do rỗng | Lỗi "Lý do chấm dứt không được để trống"; `findContract` không được gọi | Đạt |
| UT_UC1.28_03 | WB_UC1.28_03 (P3) | `UUID-0` (không tồn tại) | Lỗi "Không tìm thấy hợp đồng" | Đạt |
| UT_UC1.28_04 | WB_UC1.28_04 (P4) | `HĐ-2026-123` (`not_effective`) | Lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" | Đạt |
| UT_UC1.28_05 | WB_UC1.28_05 (P5, 8a Đ) | Ngày chấm dứt `2025-09-30` trước ngày hiệu lực | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Đạt |
| UT_UC1.28_06 | WB_UC1.28_06 (P5, 8b Đ) | Ngày chấm dứt `2027-09-30` = ngày hết hạn | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Đạt |
| UT_UC1.28_07 | WB_UC1.28_07 (P1) | `HĐ-2025-121` (CB2026121 còn 1 HĐ `valid` khác) | `{ noValidContractLeft: false }` | Đạt |
| UT_UC1.28_08 | Đặc tả UC 1.28, BR3 | Lý do `"   "` (chỉ có khoảng trắng) | Lỗi "Lý do chấm dứt không được để trống" | **Không đạt** – `promise resolved "{ noValidContractLeft: true }" instead of rejecting` |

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
