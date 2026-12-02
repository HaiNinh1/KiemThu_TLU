### KIỂM THỬ ĐƠN VỊ - USE CASE 1.25: THÊM MỚI HỢP ĐỒNG LAO ĐỘNG

**a) Đối tượng kiểm thử (`createContract`)**

Hàm `createContract(employeeId, data, actorUserId)` trong `src/contracts/contracts.service.ts` (đánh số `1..58` khớp phần kiểm thử hộp trắng; dùng stub `db` tại `src/contracts/db.ts` và các hàm thuần ở `src/contracts/helpers.ts` nằm ngoài phạm vi đo coverage):

```ts
export async function createContract(
  employeeId: string,
  data: ContractFormData,
  actorUserId: string
) {
  const empId = employeeId.trim();                                              // 1
  if (!empId) {                                                                 // 2
    throw new Error("Không thể tạo hợp đồng mới");                              // 3
  }
  const employee = await db.findEmployee(empId);                                // 4
  if (!employee || employee.contractStatus === "valid") {                       // 5
    throw new Error("Không thể tạo hợp đồng mới");                              // 6
  }
  const type = await db.findContractType(data.contractTypeId);                  // 7
  if (!type || type.status !== "active") {                                      // 8
    throw new Error("Loại hợp đồng đã ngừng sử dụng");                          // 9
  }
  const signedCount = await db.countContractsByType(empId, type.id);            // 10
  if (signedCount >= 1 + type.maxRenewals) {                                    // 11
    throw new Error("Vui lòng chọn loại hợp đồng khác.");                       // 12
  }
  const contractNo = data.contractNo.trim();                                    // 13
  if (!contractNo) {                                                            // 14
    throw new Error("Số hợp đồng không được để trống");                         // 15
  }
  if (!isValidContractNo(contractNo)) {                                         // 16
    throw new Error("Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /");      // 17
  }
  if (!data.signedOn.trim()) {                                                  // 18
    throw new Error("Ngày ký không được để trống");                             // 19
  }
  const signedOn = toIsoDate(data.signedOn);                                    // 20
  if (!signedOn) {                                                              // 21
    throw new Error("Ngày ký không hợp lệ");                                    // 22
  }
  const today = db.today();                                                     // 23
  if (signedOn > today) {                                                       // 24
    throw new Error("Ngày ký không được trong tương lai");                      // 25
  }
  if (!data.effectiveFrom.trim()) {                                             // 26
    throw new Error("Ngày hiệu lực không được để trống");                       // 27
  }
  const effectiveFrom = toIsoDate(data.effectiveFrom);                          // 28
  if (!effectiveFrom) {                                                         // 29
    throw new Error("Ngày hiệu lực không hợp lệ");                              // 30
  }
  if (!data.effectiveTo.trim()) {                                               // 31
    throw new Error("Ngày hết hạn không được để trống");                        // 32
  }
  const effectiveTo = toIsoDate(data.effectiveTo);                              // 33
  if (!effectiveTo) {                                                           // 34
    throw new Error("Ngày hết hạn không hợp lệ");                               // 35
  }
  const orgUnitId = data.orgUnitId.trim();                                      // 36
  if (!orgUnitId) {                                                             // 37
    throw new Error("Vui lòng chọn đơn vị công tác");                           // 38
  }
  const fileName = trimOptional(data.fileName);                                 // 39
  if (fileName && !isPdfFile(fileName)) {                                       // 40
    throw new Error("Chỉ chấp nhận tệp PDF");                                   // 41
  }
  if (                                                                          // 42
    effectiveTo <= effectiveFrom ||
    !isDurationWithin(effectiveFrom, effectiveTo, type.minMonths, type.maxMonths)
  ) {
    throw new Error("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"); // 43
  }
  const existing = await db.findEmployeeContracts(empId);                       // 44
  if (hasContractOverlap(effectiveFrom, existing)) {                            // 45
    throw new Error("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"); // 46
  }
  const duplicated = await db.findContractByNo(contractNo);                     // 47
  if (duplicated) {                                                             // 48
    throw new Error("Số hợp đồng đã tồn tại");                                  // 49
  }
  let status: string;                                                           // 50
  if (effectiveFrom > today) {                                                  // 51
    status = "not_effective";                                                   // 52
  } else {
    status = "valid";                                                           // 53
  }
  const created = await db.insertContract(empId, {                              // 54
    contractTypeId: type.id,
    contractNo,
    signedOn,
    effectiveFrom,
    effectiveTo,
    orgUnitId,
    content: trimOptional(data.content),
    fileName,
    status,
  });
  if (status === "valid") {                                                     // 55
    await db.updateEmployeeContractStatus(empId, "valid");                      // 56
  }
  await db.insertAuditLog(actorUserId, "CREATE", created.id);                   // 57
  return {                                                                      // 58
    id: created.id,
    contractNo,
    status,
    message: "Thêm mới hợp đồng thành công",
  };
}
```

**b) Bảng các điểm quyết định và nguồn dữ liệu**

| Câu lệnh | Điểm quyết định | Vai trò trong kiểm thử đơn vị |
| :---: | :--- | :--- |
| `2, 5` | Mã nhân sự rỗng / không tồn tại / đang `"Còn hiệu lực"` | Kiểm tra thứ tự RB2 và đủ 3 tổ hợp C3 tại nút ghép `5` |
| `8, 11` | Loại HĐ không tồn tại hoặc ngừng sử dụng; vượt số lần ký `k` | Kiểm tra thứ tự RB3 và đủ 3 tổ hợp C3 tại nút ghép `8` |
| `14..40` | Biểu mẫu RB4: Số HĐ, Ngày ký, Ngày hiệu lực, Ngày hết hạn, Đơn vị, Tệp PDF | Kiểm tra chặn đúng thứ tự trường sai đầu tiên; phủ đủ nhánh có/không đính kèm PDF tại `40` |
| `42, 45, 48` | Thứ tự ngày / thời hạn 12–36 tháng, trùng HĐ cũ, trùng Số HĐ | Kiểm tra RB5 (`effectiveTo <= effectiveFrom` và `!isDurationWithin`), chồng lấn và RB6 |
| `51, 55` | Phân loại `"not_effective"` vs `"valid"` và cập nhật trạng thái nhân sự | Kiểm tra RB7 khi ngày hiệu lực `> today` (giữ trạng thái nhân sự) và `≤ today` (cập nhật `"valid"`) |

*Dữ liệu kiểm thử lấy từ đâu:* Toàn bộ **24 ca** tương ứng **1–1 với `Tc1..Tc24`** (đã đồng thời phủ C1, C2, C3 và 100% du-path ở mục hộp trắng). Trong đó **23 ca** dùng trực tiếp đầu vào từ bảng ca kiểm thử hộp đen UC 1.25 (`TC_UC1.25_02..22, 24, 25, 38, 47`); riêng **Tc22 (`UT_UC1.25_22`)** dùng mã loại `"L999"` không có trong CSDL để phủ nhánh phòng vệ `!type` cho C3 (chỉ tạo được khi gọi trực tiếp dịch vụ).

**c) Bảng ca kiểm thử đơn vị (24 ca)**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Tên ca kiểm thử (UT) | Đầu vào & trạng thái stub CSDL | Kết quả mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **UT_UC1.25_01** | Tc1 | TC_UC1.25_25 | `Test_CreateContract_DuLieuHopLeHieuLucTuongLai_TaoHopDongChuaCoHieuLuc` | `CB2026101` (`"none"`), bộ chuẩn `STD` (`10/10/2026` – `09/10/2028`, `HD_2026_101.pdf`) | Trả về `status: "not_effective"`, `"Thêm mới hợp đồng thành công"`; lưu HĐ, ghi log, **không** gọi `updateEmployeeContractStatus` |
| **UT_UC1.25_02** | Tc2 | TC_UC1.25_24 | `Test_CreateContract_NgayHieuLucHomNay_TaoConHieuLucVaCapNhatNhanSu` | `CB2026101`, `effectiveFrom = "09/10/2026"`, `effectiveTo = "08/10/2028"` | Trả về `status: "valid"`, gọi `updateEmployeeContractStatus("CB2026101", "valid")` |
| **UT_UC1.25_03** | Tc3 | TC_UC1.25_02 | `Test_CreateContract_MaNhanSuDeTrong_BaoLoi` | `employeeId = ""`, `STD` | Ném `"Không thể tạo hợp đồng mới"`; không ghi CSDL |
| **UT_UC1.25_04** | Tc4 | TC_UC1.25_03 | `Test_CreateContract_MaNhanSuKhongTonTai_BaoLoi` | `employeeId = "CB9999999"`, `STD` | Ném `"Không thể tạo hợp đồng mới"` |
| **UT_UC1.25_05** | Tc5 | TC_UC1.25_05 | `Test_CreateContract_LoaiHopDongNgungSuDung_BaoLoi` | `CB2026101`, `contractTypeId = "L2"` (`inactive`) | Ném `"Loại hợp đồng đã ngừng sử dụng"` |
| **UT_UC1.25_06** | Tc6 | TC_UC1.25_06 | `Test_CreateContract_VuotSoLanKyLoaiHopDong_BaoLoi` | `CB2026106` (đã ký `L1` 2 lần), `L1` (`maxRenewals = 1`) | Ném `"Vui lòng chọn loại hợp đồng khác."` |
| **UT_UC1.25_07** | Tc7 | TC_UC1.25_07 | `Test_CreateContract_SoHopDongDeTrong_BaoLoi` | `CB2026101`, `contractNo = ""` | Ném `"Số hợp đồng không được để trống"` |
| **UT_UC1.25_08** | Tc8 | TC_UC1.25_08 | `Test_CreateContract_SoHopDongSaiKyTu_BaoLoi` | `CB2026101`, `contractNo = "hđ 2026#101"` | Ném `"Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /"` |
| **UT_UC1.25_09** | Tc9 | TC_UC1.25_09 | `Test_CreateContract_NgayKyDeTrong_BaoLoi` | `CB2026101`, `signedOn = ""` | Ném `"Ngày ký không được để trống"` |
| **UT_UC1.25_10** | Tc10 | TC_UC1.25_10 | `Test_CreateContract_NgayKyKhongCoThat_BaoLoi` | `CB2026101`, `signedOn = "31/09/2026"` | Ném `"Ngày ký không hợp lệ"` |
| **UT_UC1.25_11** | Tc11 | TC_UC1.25_11 | `Test_CreateContract_NgayKySauHomNay_BaoLoi` | `CB2026101`, `signedOn = "10/10/2026"` | Ném `"Ngày ký không được trong tương lai"` |
| **UT_UC1.25_12** | Tc12 | TC_UC1.25_12 | `Test_CreateContract_NgayHieuLucDeTrong_BaoLoi` | `CB2026101`, `effectiveFrom = ""` | Ném `"Ngày hiệu lực không được để trống"` |
| **UT_UC1.25_13** | Tc13 | TC_UC1.25_47 | `Test_CreateContract_NgayHieuLucKhongPhaiNgay_BaoLoi` | `CB2026101`, `effectiveFrom = "abc"` | Ném `"Ngày hiệu lực không hợp lệ"` |
| **UT_UC1.25_14** | Tc14 | TC_UC1.25_14 | `Test_CreateContract_NgayHetHanDeTrong_BaoLoi` | `CB2026101`, `effectiveTo = ""` | Ném `"Ngày hết hạn không được để trống"` |
| **UT_UC1.25_15** | Tc15 | TC_UC1.25_15 | `Test_CreateContract_NgayHetHanKhongCoThat_BaoLoi` | `CB2026101`, `effectiveTo = "30/02/2028"` | Ném `"Ngày hết hạn không hợp lệ"` |
| **UT_UC1.25_16** | Tc16 | TC_UC1.25_16 | `Test_CreateContract_ChuaChonDonViCongTac_BaoLoi` | `CB2026101`, `orgUnitId = ""` | Ném `"Vui lòng chọn đơn vị công tác"` |
| **UT_UC1.25_17** | Tc17 | TC_UC1.25_17 | `Test_CreateContract_TepKhongPhaiPdf_BaoLoi` | `CB2026101`, `fileName = "HD_2026_101.docx"` | Ném `"Chỉ chấp nhận tệp PDF"` |
| **UT_UC1.25_18** | Tc18 | TC_UC1.25_18 | `Test_CreateContract_NgayHetHanTruocNgayHieuLuc_BaoLoi` | `CB2026101`, `effectiveTo = "01/01/2026"` | Ném `"Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"` |
| **UT_UC1.25_19** | Tc19 | TC_UC1.25_21 | `Test_CreateContract_NgayHieuLucTrungHopDongCu_BaoLoi` | `CB2026102` (`HĐ-2025-102` hết hạn `24/10/2026`), `effectiveFrom = "24/10/2026"` | Ném `"Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"` |
| **UT_UC1.25_20** | Tc20 | TC_UC1.25_22 | `Test_CreateContract_SoHopDongDaTonTai_BaoLoi` | `CB2026101`, `contractNo = "HĐ-2025-102"` | Ném `"Số hợp đồng đã tồn tại"` |
| **UT_UC1.25_21** | Tc21 | TC_UC1.25_04 | `Test_CreateContract_NhanSuConHieuLucQua30Ngay_BaoLoi` | `CB2026105` (`contractStatus = "valid"`), `STD` | Ném `"Không thể tạo hợp đồng mới"` |
| **UT_UC1.25_22** | Tc22 | Bổ sung từ hộp trắng | `Test_CreateContract_LoaiHopDongKhongTonTai_BaoLoi` | `CB2026101`, `contractTypeId = "L999"` | Ném `"Loại hợp đồng đã ngừng sử dụng"` |
| **UT_UC1.25_23** | Tc23 | TC_UC1.25_38 | `Test_CreateContract_ChiNhapTruongBatBuocKhongTep_ThanhCong` | `CB2026101`, `content = ""`, `fileName = undefined` | Lưu thành công với `content = ""`, `fileName = ""` |
| **UT_UC1.25_24** | Tc24 | TC_UC1.25_19 | `Test_CreateContract_ThoiHanThieu1NgaySoVoi12Thang_BaoLoi` | `CB2026101`, `effectiveTo = "08/10/2027"` | Ném `"Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"` |

**d) Mã nguồn kiểm thử đơn vị (Vitest)**

Trích phần đầu và khối `describe("createContract ...")` trong `tests/contracts.test.ts`:

```ts
import { beforeEach, describe, expect, test, vi } from "vitest";
import {
  createContract,
  terminateContract,
  updateContract,
} from "../src/contracts/contracts.service";
import { db } from "../src/contracts/db";

vi.mock("../src/contracts/db");

const TODAY = "2026-10-09"; // ngày chạy mẫu 09/10/2026 của hộp đen
const ACTOR = "tccb_user"; // tài khoản thao tác (Phòng TCCB)

beforeEach(() => {
  vi.resetAllMocks();
});

describe("createContract – UC 1.25 Thêm mới hợp đồng lao động", () => {
  // "Dữ liệu chung" của bảng ca kiểm thử hộp đen UC 1.25
  const EMPLOYEES = [
    { id: "CB2026101", contractStatus: "none" },
    { id: "CB2026102", contractStatus: "renewal_wait" },
    { id: "CB2026105", contractStatus: "valid" },
    { id: "CB2026106", contractStatus: "renewal_wait" },
  ]; // không có CB9999999
  const TYPES = [
    { id: "L1", status: "active", minMonths: 12, maxMonths: 36, maxRenewals: 1 },
    { id: "L2", status: "inactive", minMonths: 1, maxMonths: 12, maxRenewals: 1 },
  ];
  const CONTRACTS = [
    {
      id: "hd-102",
      employeeId: "CB2026102",
      contractTypeId: "L1",
      contractNo: "HĐ-2025-102",
      effectiveFrom: "2025-10-25",
      effectiveTo: "2026-10-24",
      status: "renewal_wait",
    },
    {
      id: "hd-105",
      employeeId: "CB2026105",
      contractTypeId: "L1",
      contractNo: "HĐ-2025-105",
      effectiveFrom: "2025-11-10",
      effectiveTo: "2026-11-09",
      status: "valid",
    },
    {
      id: "hd-106-1",
      employeeId: "CB2026106",
      contractTypeId: "L1",
      contractNo: "HĐ-2023-106",
      effectiveFrom: "2023-11-01",
      effectiveTo: "2024-10-31",
      status: "expired",
    },
    {
      id: "hd-106-2",
      employeeId: "CB2026106",
      contractTypeId: "L1",
      contractNo: "HĐ-2025-106",
      effectiveFrom: "2024-11-01",
      effectiveTo: "2026-10-31",
      status: "renewal_wait",
    },
  ];
  const STD = {
    contractTypeId: "L1",
    contractNo: "HĐ-2026-101",
    signedOn: "01/10/2026",
    effectiveFrom: "10/10/2026",
    effectiveTo: "09/10/2028",
    orgUnitId: "KHOA_CNTT",
    content: "Giảng dạy, nghiên cứu khoa học theo phân công của Khoa",
    fileName: "HD_2026_101.pdf",
  };

  function givenContractData() {
    vi.mocked(db.today).mockReturnValue(TODAY);
    vi.mocked(db.findEmployee).mockImplementation(async (id) =>
      EMPLOYEES.find((e) => e.id === id)
    );
    vi.mocked(db.findContractType).mockImplementation(async (id) =>
      TYPES.find((t) => t.id === id)
    );
    vi.mocked(db.countContractsByType).mockImplementation(
      async (employeeId, typeId) =>
        CONTRACTS.filter(
          (c) => c.employeeId === employeeId && c.contractTypeId === typeId
        ).length
    );
    vi.mocked(db.findEmployeeContracts).mockImplementation(async (employeeId) =>
      CONTRACTS.filter((c) => c.employeeId === employeeId)
    );
    vi.mocked(db.findContractByNo).mockImplementation(async (no) =>
      CONTRACTS.find((c) => c.contractNo === no)
    );
    vi.mocked(db.insertContract).mockResolvedValue({ id: "hd-new" });
  }

  function expectNoContractSaved() {
    expect(db.insertContract).not.toHaveBeenCalled();
    expect(db.updateEmployeeContractStatus).not.toHaveBeenCalled();
    expect(db.insertAuditLog).not.toHaveBeenCalled();
  }

  test("UT_UC1.25_01 Test_CreateContract_DuLieuHopLeHieuLucTuongLai_TaoHopDongChuaCoHieuLuc", async () => {
    // Tc1 – Dữ liệu: TC_UC1.25_25
    givenContractData();
    const res = await createContract("CB2026101", STD, ACTOR);
    expect(res).toEqual({
      id: "hd-new",
      contractNo: "HĐ-2026-101",
      status: "not_effective",
      message: "Thêm mới hợp đồng thành công",
    });
    expect(db.insertContract).toHaveBeenCalledWith("CB2026101", {
      contractTypeId: "L1",
      contractNo: "HĐ-2026-101",
      signedOn: "2026-10-01",
      effectiveFrom: "2026-10-10",
      effectiveTo: "2028-10-09",
      orgUnitId: "KHOA_CNTT",
      content: "Giảng dạy, nghiên cứu khoa học theo phân công của Khoa",
      fileName: "HD_2026_101.pdf",
      status: "not_effective",
    });
    expect(db.updateEmployeeContractStatus).not.toHaveBeenCalled();
    expect(db.insertAuditLog).toHaveBeenCalledWith(ACTOR, "CREATE", "hd-new");
  });

  test("UT_UC1.25_02 Test_CreateContract_NgayHieuLucHomNay_TaoConHieuLucVaCapNhatNhanSu", async () => {
    // Tc2 – Dữ liệu: TC_UC1.25_24
    givenContractData();
    const res = await createContract(
      "CB2026101",
      { ...STD, effectiveFrom: "09/10/2026", effectiveTo: "08/10/2028" },
      ACTOR
    );
    expect(res).toEqual({
      id: "hd-new",
      contractNo: "HĐ-2026-101",
      status: "valid",
      message: "Thêm mới hợp đồng thành công",
    });
    expect(db.updateEmployeeContractStatus).toHaveBeenCalledWith(
      "CB2026101",
      "valid"
    );
    expect(db.insertAuditLog).toHaveBeenCalledWith(ACTOR, "CREATE", "hd-new");
  });

  test("UT_UC1.25_03 Test_CreateContract_MaNhanSuDeTrong_BaoLoi", async () => {
    // Tc3 – Dữ liệu: TC_UC1.25_02
    givenContractData();
    await expect(createContract("", STD, ACTOR)).rejects.toThrow(
      "Không thể tạo hợp đồng mới"
    );
    expectNoContractSaved();
  });

  test("UT_UC1.25_04 Test_CreateContract_MaNhanSuKhongTonTai_BaoLoi", async () => {
    // Tc4 – Dữ liệu: TC_UC1.25_03
    givenContractData();
    await expect(createContract("CB9999999", STD, ACTOR)).rejects.toThrow(
      "Không thể tạo hợp đồng mới"
    );
    expectNoContractSaved();
  });

  test("UT_UC1.25_05 Test_CreateContract_LoaiHopDongNgungSuDung_BaoLoi", async () => {
    // Tc5 – Dữ liệu: TC_UC1.25_05
    givenContractData();
    await expect(
      createContract("CB2026101", { ...STD, contractTypeId: "L2" }, ACTOR)
    ).rejects.toThrow("Loại hợp đồng đã ngừng sử dụng");
    expectNoContractSaved();
  });

  test("UT_UC1.25_06 Test_CreateContract_VuotSoLanKyLoaiHopDong_BaoLoi", async () => {
    // Tc6 – Dữ liệu: TC_UC1.25_06
    givenContractData();
    await expect(createContract("CB2026106", STD, ACTOR)).rejects.toThrow(
      "Vui lòng chọn loại hợp đồng khác."
    );
    expectNoContractSaved();
  });

  test("UT_UC1.25_07 Test_CreateContract_SoHopDongDeTrong_BaoLoi", async () => {
    // Tc7 – Dữ liệu: TC_UC1.25_07
    givenContractData();
    await expect(
      createContract("CB2026101", { ...STD, contractNo: "" }, ACTOR)
    ).rejects.toThrow("Số hợp đồng không được để trống");
    expectNoContractSaved();
  });

  test("UT_UC1.25_08 Test_CreateContract_SoHopDongSaiKyTu_BaoLoi", async () => {
    // Tc8 – Dữ liệu: TC_UC1.25_08
    givenContractData();
    await expect(
      createContract("CB2026101", { ...STD, contractNo: "hđ 2026#101" }, ACTOR)
    ).rejects.toThrow("Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /");
    expectNoContractSaved();
  });

  test("UT_UC1.25_09 Test_CreateContract_NgayKyDeTrong_BaoLoi", async () => {
    // Tc9 – Dữ liệu: TC_UC1.25_09
    givenContractData();
    await expect(
      createContract("CB2026101", { ...STD, signedOn: "" }, ACTOR)
    ).rejects.toThrow("Ngày ký không được để trống");
    expectNoContractSaved();
  });

  test("UT_UC1.25_10 Test_CreateContract_NgayKyKhongCoThat_BaoLoi", async () => {
    // Tc10 – Dữ liệu: TC_UC1.25_10
    givenContractData();
    await expect(
      createContract("CB2026101", { ...STD, signedOn: "31/09/2026" }, ACTOR)
    ).rejects.toThrow("Ngày ký không hợp lệ");
    expectNoContractSaved();
  });

  test("UT_UC1.25_11 Test_CreateContract_NgayKySauHomNay_BaoLoi", async () => {
    // Tc11 – Dữ liệu: TC_UC1.25_11
    givenContractData();
    await expect(
      createContract("CB2026101", { ...STD, signedOn: "10/10/2026" }, ACTOR)
    ).rejects.toThrow("Ngày ký không được trong tương lai");
    expectNoContractSaved();
  });

  test("UT_UC1.25_12 Test_CreateContract_NgayHieuLucDeTrong_BaoLoi", async () => {
    // Tc12 – Dữ liệu: TC_UC1.25_12
    givenContractData();
    await expect(
      createContract("CB2026101", { ...STD, effectiveFrom: "" }, ACTOR)
    ).rejects.toThrow("Ngày hiệu lực không được để trống");
    expectNoContractSaved();
  });

  test("UT_UC1.25_13 Test_CreateContract_NgayHieuLucKhongPhaiNgay_BaoLoi", async () => {
    // Tc13 – Dữ liệu: TC_UC1.25_47
    givenContractData();
    await expect(
      createContract(
        "CB2026101",
        { ...STD, effectiveFrom: "abc" },
        ACTOR
      )
    ).rejects.toThrow("Ngày hiệu lực không hợp lệ");
    expectNoContractSaved();
  });

  test("UT_UC1.25_14 Test_CreateContract_NgayHetHanDeTrong_BaoLoi", async () => {
    // Tc14 – Dữ liệu: TC_UC1.25_14
    givenContractData();
    await expect(
      createContract("CB2026101", { ...STD, effectiveTo: "" }, ACTOR)
    ).rejects.toThrow("Ngày hết hạn không được để trống");
    expectNoContractSaved();
  });

  test("UT_UC1.25_15 Test_CreateContract_NgayHetHanKhongCoThat_BaoLoi", async () => {
    // Tc15 – Dữ liệu: TC_UC1.25_15
    givenContractData();
    await expect(
      createContract("CB2026101", { ...STD, effectiveTo: "30/02/2028" }, ACTOR)
    ).rejects.toThrow("Ngày hết hạn không hợp lệ");
    expectNoContractSaved();
  });

  test("UT_UC1.25_16 Test_CreateContract_ChuaChonDonViCongTac_BaoLoi", async () => {
    // Tc16 – Dữ liệu: TC_UC1.25_16
    givenContractData();
    await expect(
      createContract("CB2026101", { ...STD, orgUnitId: "" }, ACTOR)
    ).rejects.toThrow("Vui lòng chọn đơn vị công tác");
    expectNoContractSaved();
  });

  test("UT_UC1.25_17 Test_CreateContract_TepKhongPhaiPdf_BaoLoi", async () => {
    // Tc17 – Dữ liệu: TC_UC1.25_17
    givenContractData();
    await expect(
      createContract(
        "CB2026101",
        { ...STD, fileName: "HD_2026_101.docx" },
        ACTOR
      )
    ).rejects.toThrow("Chỉ chấp nhận tệp PDF");
    expectNoContractSaved();
  });

  test("UT_UC1.25_18 Test_CreateContract_NgayHetHanTruocNgayHieuLuc_BaoLoi", async () => {
    // Tc18 – Dữ liệu: TC_UC1.25_18
    givenContractData();
    await expect(
      createContract("CB2026101", { ...STD, effectiveTo: "01/01/2026" }, ACTOR)
    ).rejects.toThrow(
      "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"
    );
    expectNoContractSaved();
  });

  test("UT_UC1.25_19 Test_CreateContract_NgayHieuLucTrungHopDongCu_BaoLoi", async () => {
    // Tc19 – Dữ liệu: TC_UC1.25_21
    givenContractData();
    await expect(
      createContract(
        "CB2026102",
        {
          ...STD,
          contractNo: "HĐ-2026-102",
          effectiveFrom: "24/10/2026",
          effectiveTo: "30/11/2028",
        },
        ACTOR
      )
    ).rejects.toThrow(
      "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"
    );
    expectNoContractSaved();
  });

  test("UT_UC1.25_20 Test_CreateContract_SoHopDongDaTonTai_BaoLoi", async () => {
    // Tc20 – Dữ liệu: TC_UC1.25_22
    givenContractData();
    await expect(
      createContract("CB2026101", { ...STD, contractNo: "HĐ-2025-102" }, ACTOR)
    ).rejects.toThrow("Số hợp đồng đã tồn tại");
    expectNoContractSaved();
  });

  test("UT_UC1.25_21 Test_CreateContract_NhanSuConHieuLucQua30Ngay_BaoLoi", async () => {
    // Tc21 – Dữ liệu: TC_UC1.25_04
    givenContractData();
    await expect(createContract("CB2026105", STD, ACTOR)).rejects.toThrow(
      "Không thể tạo hợp đồng mới"
    );
    expectNoContractSaved();
  });

  test("UT_UC1.25_22 Test_CreateContract_LoaiHopDongKhongTonTai_BaoLoi", async () => {
    // Tc22 – Dữ liệu bổ sung từ hộp trắng (loại hợp đồng không còn trong CSDL, chỉ tạo được khi gọi API)
    givenContractData();
    await expect(
      createContract("CB2026101", { ...STD, contractTypeId: "L999" }, ACTOR)
    ).rejects.toThrow("Loại hợp đồng đã ngừng sử dụng");
    expectNoContractSaved();
  });

  test("UT_UC1.25_23 Test_CreateContract_ChiNhapTruongBatBuocKhongTep_ThanhCong", async () => {
    // Tc23 – Dữ liệu: TC_UC1.25_38
    givenContractData();
    const res = await createContract(
      "CB2026101",
      { ...STD, content: "", fileName: undefined },
      ACTOR
    );
    expect(res).toEqual({
      id: "hd-new",
      contractNo: "HĐ-2026-101",
      status: "not_effective",
      message: "Thêm mới hợp đồng thành công",
    });
    expect(db.insertContract).toHaveBeenCalledWith("CB2026101", {
      contractTypeId: "L1",
      contractNo: "HĐ-2026-101",
      signedOn: "2026-10-01",
      effectiveFrom: "2026-10-10",
      effectiveTo: "2028-10-09",
      orgUnitId: "KHOA_CNTT",
      content: "",
      fileName: "",
      status: "not_effective",
    });
  });

  test("UT_UC1.25_24 Test_CreateContract_ThoiHanThieu1NgaySoVoi12Thang_BaoLoi", async () => {
    // Tc24 – Dữ liệu: TC_UC1.25_19
    givenContractData();
    await expect(
      createContract("CB2026101", { ...STD, effectiveTo: "08/10/2027" }, ACTOR)
    ).rejects.toThrow(
      "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"
    );
    expectNoContractSaved();
  });
});
```

**e) Diễn giải Arrange – Act – Assert**

- **Arrange:** `givenContractData()` cấu hình `db.today()` trả `"2026-10-09"`, nạp danh sách nhân sự (`CB2026101`, `CB2026102`, `CB2026105`, `CB2026106`), loại hợp đồng (`L1`, `L2`) và hợp đồng sẵn có tương ứng "Dữ liệu chung" của bảng hộp đen.
- **Act:** Gọi `await createContract(employeeId, input, ACTOR)` với từng bộ dữ liệu theo bảng `UT_UC1.25_01..24`.
- **Assert:** Các ca hợp lệ (`01, 02, 23`) kiểm tra đối tượng trả về, tham số chuẩn hóa truyền cho `db.insertContract`, điều kiện gọi `db.updateEmployeeContractStatus` và `db.insertAuditLog`; các ca lỗi kiểm tra đúng thông báo ném ra và xác nhận `expectNoContractSaved()` (không có thao tác ghi CSDL).

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.27: CHỈNH SỬA HỢP ĐỒNG LAO ĐỘNG CHƯA CÓ HIỆU LỰC

**a) Đối tượng kiểm thử (`updateContract`)**

```ts
export async function updateContract(
  contractId: string,
  data: ContractFormData,
  actorUserId: string
) {
  const contractNo = data.contractNo.trim();                                    // 1
  if (!contractNo) {                                                            // 2
    throw new Error("Số hợp đồng không được để trống");                         // 3
  }
  if (!isValidContractNo(contractNo)) {                                         // 4
    throw new Error("Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /");      // 5
  }
  if (!data.signedOn.trim()) {                                                  // 6
    throw new Error("Ngày ký không được để trống");                             // 7
  }
  const signedOn = toIsoDate(data.signedOn);                                    // 8
  if (!signedOn) {                                                              // 9
    throw new Error("Ngày ký không hợp lệ");                                    // 10
  }
  const today = db.today();                                                     // 11
  if (signedOn > today) {                                                       // 12
    throw new Error("Ngày ký không được trong tương lai");                      // 13
  }
  if (!data.effectiveFrom.trim()) {                                             // 14
    throw new Error("Ngày hiệu lực không được để trống");                       // 15
  }
  const effectiveFrom = toIsoDate(data.effectiveFrom);                          // 16
  if (!effectiveFrom) {                                                         // 17
    throw new Error("Ngày hiệu lực không hợp lệ");                              // 18
  }
  if (!data.effectiveTo.trim()) {                                               // 19
    throw new Error("Ngày hết hạn không được để trống");                        // 20
  }
  const effectiveTo = toIsoDate(data.effectiveTo);                              // 21
  if (!effectiveTo) {                                                           // 22
    throw new Error("Ngày hết hạn không hợp lệ");                               // 23
  }
  const orgUnitId = data.orgUnitId.trim();                                      // 24
  if (!orgUnitId) {                                                             // 25
    throw new Error("Vui lòng chọn đơn vị công tác");                           // 26
  }
  const fileName = trimOptional(data.fileName);                                 // 27
  if (fileName && !isPdfFile(fileName)) {                                       // 28
    throw new Error("Chỉ chấp nhận tệp PDF");                                   // 29
  }
  const contract = await db.findContract(contractId);                           // 30
  if (!contract) {                                                              // 31
    throw new Error("Không tìm thấy hợp đồng");                                 // 32
  }
  if (contract.status !== "not_effective" || contract.effectiveFrom <= today) { // 33
    throw new Error("Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.");           // 34
  }
  if (effectiveFrom <= today) {                                                 // 35
    throw new Error("Ngày hiệu lực phải sau ngày hiện tại");                    // 36
  }
  const type = await db.findContractType(data.contractTypeId);                  // 37
  if (                                                                          // 38
    effectiveTo <= effectiveFrom ||
    !isDurationWithin(effectiveFrom, effectiveTo, type.minMonths, type.maxMonths)
  ) {
    throw new Error("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"); // 39
  }
  const others = await db.findOtherEmployeeContracts(contract.employeeId, contractId); // 40
  if (hasContractOverlap(effectiveFrom, others)) {                              // 41
    throw new Error("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"); // 42
  }
  const duplicated = await db.findOtherContractByNo(contractNo, contractId);    // 43
  if (duplicated) {                                                             // 44
    throw new Error("Số hợp đồng đã tồn tại");                                  // 45
  }
  const updated = await db.updateContract(contractId, {                         // 46
    contractTypeId: data.contractTypeId,
    contractNo,
    signedOn,
    effectiveFrom,
    effectiveTo,
    orgUnitId,
    content: trimOptional(data.content),
    fileName: resolveFileName(fileName, contract.fileName),
  });
  await db.insertAuditLog(actorUserId, "UPDATE", contractId);                   // 47
  return {                                                                      // 48
    id: updated.id,
    contractNo,
    status: contract.status,
    message: "Cập nhật hợp đồng thành công",
  };
}
```

**b) Bảng các điểm quyết định và nguồn dữ liệu**

| Câu lệnh | Điểm quyết định | Vai trò trong kiểm thử đơn vị |
| :---: | :--- | :--- |
| `2..28` | Kiểm tra biểu mẫu RB2 và điều kiện tệp PDF mới tại `28` | Kiểm tra chặn trường sai đầu tiên; phủ giữ tệp cũ (`""`), thay tệp `.pdf` và thay tệp `.docx` |
| `31, 33, 35` | HĐ tồn tại, chưa có hiệu lực (`status` & `c.effectiveFrom > today`), hiệu lực mới `> today` | Kiểm tra RB3 (tách 2 nhánh C3 tại `33`) và RB4 |
| `38, 41, 44` | Thứ tự ngày / thời hạn 12–36 tháng, trùng HĐ khác, trùng Số HĐ khác | Kiểm tra RB5 (`38, 41`) và RB6 (`44`, loại trừ chính `contractId`) |

*Dữ liệu kiểm thử lấy từ đâu:* Tất cả **21 ca** tương ứng **1–1 với `Tc1..Tc21`** ở mục hộp trắng UC 1.27 và dùng hoàn toàn dữ liệu từ bảng ca kiểm thử hộp đen UC 1.27 (`TC_UC1.27_01, 04..18, 20..22, 36, 41`).

**c) Bảng ca kiểm thử đơn vị (21 ca)**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Tên ca kiểm thử (UT) | Đầu vào & trạng thái stub CSDL | Kết quả mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **UT_UC1.27_01** | Tc1 | TC_UC1.27_22 | `Test_UpdateContract_HopLeGiuTepCu_CapNhatThanhCong` | `hd-130` (`not_effective`), bộ chuẩn `STD` (`fileName: ""` để giữ tệp cũ) | Cập nhật `HĐ-2026-130A`, giữ `HD_2026_130.pdf`, ghi audit log `"UPDATE"` |
| **UT_UC1.27_02** | Tc2 | TC_UC1.27_04 | `Test_UpdateContract_SoHopDongTrong_BaoLoi` | `hd-130`, `contractNo = ""` | Ném `"Số hợp đồng không được để trống"` |
| **UT_UC1.27_03** | Tc3 | TC_UC1.27_05 | `Test_UpdateContract_SoHopDongSaiKyTu_BaoLoi` | `hd-130`, `contractNo = "hđ 2026#130"` | Ném `"Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /"` |
| **UT_UC1.27_04** | Tc4 | TC_UC1.27_06 | `Test_UpdateContract_NgayKyTrong_BaoLoi` | `hd-130`, `signedOn = ""` | Ném `"Ngày ký không được để trống"` |
| **UT_UC1.27_05** | Tc5 | TC_UC1.27_07 | `Test_UpdateContract_NgayKyKhongCoThat_BaoLoi` | `hd-130`, `signedOn = "31/09/2026"` | Ném `"Ngày ký không hợp lệ"` |
| **UT_UC1.27_06** | Tc6 | TC_UC1.27_08 | `Test_UpdateContract_NgayKySauHomNay_BaoLoi` | `hd-130`, `signedOn = "10/10/2026"` | Ném `"Ngày ký không được trong tương lai"` |
| **UT_UC1.27_07** | Tc7 | TC_UC1.27_09 | `Test_UpdateContract_NgayHieuLucTrong_BaoLoi` | `hd-130`, `effectiveFrom = ""` | Ném `"Ngày hiệu lực không được để trống"` |
| **UT_UC1.27_08** | Tc8 | TC_UC1.27_10 | `Test_UpdateContract_NgayHieuLucKhongCoThat_BaoLoi` | `hd-130`, `effectiveFrom = "31/11/2026"` | Ném `"Ngày hiệu lực không hợp lệ"` |
| **UT_UC1.27_09** | Tc9 | TC_UC1.27_11 | `Test_UpdateContract_NgayHetHanTrong_BaoLoi` | `hd-130`, `effectiveTo = ""` | Ném `"Ngày hết hạn không được để trống"` |
| **UT_UC1.27_10** | Tc10 | TC_UC1.27_12 | `Test_UpdateContract_NgayHetHanKhongCoThat_BaoLoi` | `hd-130`, `effectiveTo = "30/02/2028"` | Ném `"Ngày hết hạn không hợp lệ"` |
| **UT_UC1.27_11** | Tc11 | TC_UC1.27_13 | `Test_UpdateContract_DonViCongTacTrong_BaoLoi` | `hd-130`, `orgUnitId = ""` | Ném `"Vui lòng chọn đơn vị công tác"` |
| **UT_UC1.27_12** | Tc12 | TC_UC1.27_14 | `Test_UpdateContract_TepMoiKhongPhaiPdf_BaoLoi` | `hd-130`, `fileName = "HD_2026_130.docx"` | Ném `"Chỉ chấp nhận tệp PDF"` |
| **UT_UC1.27_13** | Tc13 | TC_UC1.27_41 | `Test_UpdateContract_HopDongKhongTonTai_BaoLoi` | `contractId = "hd-deleted"`, `STD` | Ném `"Không tìm thấy hợp đồng"` |
| **UT_UC1.27_14** | Tc14 | TC_UC1.27_01 | `Test_UpdateContract_HopDongConHieuLuc_BaoLoi` | `hd-131` (`status = "valid"`), `STD` | Ném `"Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."` |
| **UT_UC1.27_15** | Tc15 | TC_UC1.27_16 | `Test_UpdateContract_NgayHieuLucMoiLaHomNay_BaoLoi` | `hd-130`, `effectiveFrom = "09/10/2026"` | Ném `"Ngày hiệu lực phải sau ngày hiện tại"` |
| **UT_UC1.27_16** | Tc16 | TC_UC1.27_17 | `Test_UpdateContract_NgayHetHanTruocNgayHieuLuc_BaoLoi` | `hd-130`, `effectiveTo = "20/10/2025"` | Ném `"Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"` |
| **UT_UC1.27_17** | Tc17 | TC_UC1.27_20 | `Test_UpdateContract_NgayHieuLucTrungHopDongTruoc_BaoLoi` | `hd-045` (`CB2026021`), `effectiveFrom = "31/10/2026"` (trùng `hd-030`) | Ném `"Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"` |
| **UT_UC1.27_18** | Tc18 | TC_UC1.27_21 | `Test_UpdateContract_SoHopDongTrungHopDongKhac_BaoLoi` | `hd-130`, `contractNo = "HĐ-2026-101"` | Ném `"Số hợp đồng đã tồn tại"` |
| **UT_UC1.27_19** | Tc19 | TC_UC1.27_36 | `Test_UpdateContract_ThayTepPdfMoiXoaNoiDung_CapNhatThanhCong` | `hd-130`, `content = ""`, `fileName = "HD_2026_130_ky_lai.pdf"` | Cập nhật thành công với `content = ""` và `fileName = "HD_2026_130_ky_lai.pdf"` |
| **UT_UC1.27_20** | Tc20 | TC_UC1.27_15 | `Test_UpdateContract_HopDongDenNgayHieuLucTrongLucSua_BaoLoi` | `hd-134` (`not_effective`, `effectiveFrom = "2026-10-09"`) | Ném `"Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."` |
| **UT_UC1.27_21** | Tc21 | TC_UC1.27_18 | `Test_UpdateContract_ThoiHanThieu1NgaySoVoi12Thang_BaoLoi` | `hd-130`, `effectiveTo = "18/10/2027"` | Ném `"Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"` |

**d) Mã nguồn kiểm thử đơn vị (Vitest)**

Trích khối `describe("updateContract ...")` trong `tests/contracts.test.ts`:

```ts
describe("updateContract – UC 1.27 Chỉnh sửa hợp đồng lao động chưa có hiệu lực", () => {
  // "Dữ liệu chung" của bảng ca kiểm thử hộp đen UC 1.27
  const TYPES = [
    { id: "L1", status: "active", minMonths: 12, maxMonths: 36, maxRenewals: 1 },
  ];
  const CONTRACTS = [
    {
      id: "hd-130",
      employeeId: "CB2026130",
      contractTypeId: "L1",
      contractNo: "HĐ-2026-130",
      effectiveFrom: "2026-10-19",
      effectiveTo: "2028-10-18",
      fileName: "HD_2026_130.pdf",
      status: "not_effective",
    },
    {
      id: "hd-131",
      employeeId: "CB2026131",
      contractTypeId: "L1",
      contractNo: "HĐ-2025-131",
      effectiveFrom: "2025-10-01",
      effectiveTo: "2027-09-30",
      fileName: "HD_2025_131.pdf",
      status: "valid",
    },
    {
      id: "hd-134",
      employeeId: "CB2026134",
      contractTypeId: "L1",
      contractNo: "HĐ-2026-134",
      effectiveFrom: "2026-10-09",
      effectiveTo: "2028-10-08",
      fileName: "HD_2026_134.pdf",
      status: "not_effective",
    },
    {
      id: "hd-030",
      employeeId: "CB2026021",
      contractTypeId: "L1",
      contractNo: "HĐ-2024-030",
      effectiveFrom: "2024-11-01",
      effectiveTo: "2026-10-31",
      fileName: "HD_2024_030.pdf",
      status: "renewal_wait",
    },
    {
      id: "hd-045",
      employeeId: "CB2026021",
      contractTypeId: "L1",
      contractNo: "HĐ-2026-045",
      effectiveFrom: "2026-11-01",
      effectiveTo: "2028-10-31",
      fileName: "HD_2026_045.pdf",
      status: "not_effective",
    },
    {
      id: "hd-101",
      employeeId: "CB2026101",
      contractTypeId: "L1",
      contractNo: "HĐ-2026-101",
      effectiveFrom: "2026-10-10",
      effectiveTo: "2028-10-09",
      fileName: "HD_2026_101.pdf",
      status: "not_effective",
    },
  ];
  const STD = {
    contractTypeId: "L1",
    contractNo: "HĐ-2026-130A",
    signedOn: "01/10/2026",
    effectiveFrom: "20/10/2026",
    effectiveTo: "19/10/2028",
    orgUnitId: "KHOA_CNTT",
    content: "Bổ sung điều khoản làm việc tại cơ sở 2",
    fileName: "",
  };

  function givenUpdateData() {
    vi.mocked(db.today).mockReturnValue(TODAY);
    vi.mocked(db.findContract).mockImplementation(async (id) =>
      CONTRACTS.find((c) => c.id === id)
    );
    vi.mocked(db.findContractType).mockImplementation(async (id) =>
      TYPES.find((t) => t.id === id)
    );
    vi.mocked(db.findOtherEmployeeContracts).mockImplementation(
      async (employeeId, exceptId) =>
        CONTRACTS.filter(
          (c) => c.employeeId === employeeId && c.id !== exceptId
        )
    );
    vi.mocked(db.findOtherContractByNo).mockImplementation(
      async (no, exceptId) =>
        CONTRACTS.find((c) => c.contractNo === no && c.id !== exceptId)
    );
    vi.mocked(db.updateContract).mockImplementation(async (id) => ({ id }));
  }

  function expectNoContractUpdated() {
    expect(db.updateContract).not.toHaveBeenCalled();
    expect(db.insertAuditLog).not.toHaveBeenCalled();
  }

  test("UT_UC1.27_01 Test_UpdateContract_HopLeGiuTepCu_CapNhatThanhCong", async () => {
    // Tc1 – Dữ liệu: TC_UC1.27_22
    givenUpdateData();
    const res = await updateContract("hd-130", STD, ACTOR);
    expect(res).toEqual({
      id: "hd-130",
      contractNo: "HĐ-2026-130A",
      status: "not_effective",
      message: "Cập nhật hợp đồng thành công",
    });
    expect(db.updateContract).toHaveBeenCalledWith("hd-130", {
      contractTypeId: "L1",
      contractNo: "HĐ-2026-130A",
      signedOn: "2026-10-01",
      effectiveFrom: "2026-10-20",
      effectiveTo: "2028-10-19",
      orgUnitId: "KHOA_CNTT",
      content: "Bổ sung điều khoản làm việc tại cơ sở 2",
      fileName: "HD_2026_130.pdf",
    });
    expect(db.insertAuditLog).toHaveBeenCalledWith(ACTOR, "UPDATE", "hd-130");
  });

  test("UT_UC1.27_02 Test_UpdateContract_SoHopDongTrong_BaoLoi", async () => {
    // Tc2 – Dữ liệu: TC_UC1.27_04
    givenUpdateData();
    await expect(
      updateContract("hd-130", { ...STD, contractNo: "" }, ACTOR)
    ).rejects.toThrow("Số hợp đồng không được để trống");
    expectNoContractUpdated();
  });

  test("UT_UC1.27_03 Test_UpdateContract_SoHopDongSaiKyTu_BaoLoi", async () => {
    // Tc3 – Dữ liệu: TC_UC1.27_05
    givenUpdateData();
    await expect(
      updateContract("hd-130", { ...STD, contractNo: "hđ 2026#130" }, ACTOR)
    ).rejects.toThrow("Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /");
    expectNoContractUpdated();
  });

  test("UT_UC1.27_04 Test_UpdateContract_NgayKyTrong_BaoLoi", async () => {
    // Tc4 – Dữ liệu: TC_UC1.27_06
    givenUpdateData();
    await expect(
      updateContract("hd-130", { ...STD, signedOn: "" }, ACTOR)
    ).rejects.toThrow("Ngày ký không được để trống");
    expectNoContractUpdated();
  });

  test("UT_UC1.27_05 Test_UpdateContract_NgayKyKhongCoThat_BaoLoi", async () => {
    // Tc5 – Dữ liệu: TC_UC1.27_07
    givenUpdateData();
    await expect(
      updateContract("hd-130", { ...STD, signedOn: "31/09/2026" }, ACTOR)
    ).rejects.toThrow("Ngày ký không hợp lệ");
    expectNoContractUpdated();
  });

  test("UT_UC1.27_06 Test_UpdateContract_NgayKySauHomNay_BaoLoi", async () => {
    // Tc6 – Dữ liệu: TC_UC1.27_08
    givenUpdateData();
    await expect(
      updateContract("hd-130", { ...STD, signedOn: "10/10/2026" }, ACTOR)
    ).rejects.toThrow("Ngày ký không được trong tương lai");
    expectNoContractUpdated();
  });

  test("UT_UC1.27_07 Test_UpdateContract_NgayHieuLucTrong_BaoLoi", async () => {
    // Tc7 – Dữ liệu: TC_UC1.27_09
    givenUpdateData();
    await expect(
      updateContract("hd-130", { ...STD, effectiveFrom: "" }, ACTOR)
    ).rejects.toThrow("Ngày hiệu lực không được để trống");
    expectNoContractUpdated();
  });

  test("UT_UC1.27_08 Test_UpdateContract_NgayHieuLucKhongCoThat_BaoLoi", async () => {
    // Tc8 – Dữ liệu: TC_UC1.27_10
    givenUpdateData();
    await expect(
      updateContract("hd-130", { ...STD, effectiveFrom: "31/11/2026" }, ACTOR)
    ).rejects.toThrow("Ngày hiệu lực không hợp lệ");
    expectNoContractUpdated();
  });

  test("UT_UC1.27_09 Test_UpdateContract_NgayHetHanTrong_BaoLoi", async () => {
    // Tc9 – Dữ liệu: TC_UC1.27_11
    givenUpdateData();
    await expect(
      updateContract("hd-130", { ...STD, effectiveTo: "" }, ACTOR)
    ).rejects.toThrow("Ngày hết hạn không được để trống");
    expectNoContractUpdated();
  });

  test("UT_UC1.27_10 Test_UpdateContract_NgayHetHanKhongCoThat_BaoLoi", async () => {
    // Tc10 – Dữ liệu: TC_UC1.27_12
    givenUpdateData();
    await expect(
      updateContract("hd-130", { ...STD, effectiveTo: "30/02/2028" }, ACTOR)
    ).rejects.toThrow("Ngày hết hạn không hợp lệ");
    expectNoContractUpdated();
  });

  test("UT_UC1.27_11 Test_UpdateContract_DonViCongTacTrong_BaoLoi", async () => {
    // Tc11 – Dữ liệu: TC_UC1.27_13
    givenUpdateData();
    await expect(
      updateContract("hd-130", { ...STD, orgUnitId: "" }, ACTOR)
    ).rejects.toThrow("Vui lòng chọn đơn vị công tác");
    expectNoContractUpdated();
  });

  test("UT_UC1.27_12 Test_UpdateContract_TepMoiKhongPhaiPdf_BaoLoi", async () => {
    // Tc12 – Dữ liệu: TC_UC1.27_14
    givenUpdateData();
    await expect(
      updateContract("hd-130", { ...STD, fileName: "HD_2026_130.docx" }, ACTOR)
    ).rejects.toThrow("Chỉ chấp nhận tệp PDF");
    expectNoContractUpdated();
  });

  test("UT_UC1.27_13 Test_UpdateContract_HopDongKhongTonTai_BaoLoi", async () => {
    // Tc13 – Dữ liệu: TC_UC1.27_41
    givenUpdateData();
    await expect(updateContract("hd-deleted", STD, ACTOR)).rejects.toThrow(
      "Không tìm thấy hợp đồng"
    );
    expectNoContractUpdated();
  });

  test("UT_UC1.27_14 Test_UpdateContract_HopDongConHieuLuc_BaoLoi", async () => {
    // Tc14 – Dữ liệu: TC_UC1.27_01
    givenUpdateData();
    await expect(updateContract("hd-131", STD, ACTOR)).rejects.toThrow(
      "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."
    );
    expectNoContractUpdated();
  });

  test("UT_UC1.27_15 Test_UpdateContract_NgayHieuLucMoiLaHomNay_BaoLoi", async () => {
    // Tc15 – Dữ liệu: TC_UC1.27_16
    givenUpdateData();
    await expect(
      updateContract("hd-130", { ...STD, effectiveFrom: "09/10/2026" }, ACTOR)
    ).rejects.toThrow("Ngày hiệu lực phải sau ngày hiện tại");
    expectNoContractUpdated();
  });

  test("UT_UC1.27_16 Test_UpdateContract_NgayHetHanTruocNgayHieuLuc_BaoLoi", async () => {
    // Tc16 – Dữ liệu: TC_UC1.27_17
    givenUpdateData();
    await expect(
      updateContract("hd-130", { ...STD, effectiveTo: "20/10/2025" }, ACTOR)
    ).rejects.toThrow(
      "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"
    );
    expectNoContractUpdated();
  });

  test("UT_UC1.27_17 Test_UpdateContract_NgayHieuLucTrungHopDongTruoc_BaoLoi", async () => {
    // Tc17 – Dữ liệu: TC_UC1.27_20
    givenUpdateData();
    await expect(
      updateContract(
        "hd-045",
        {
          ...STD,
          contractNo: "HĐ-2026-045",
          effectiveFrom: "31/10/2026",
          effectiveTo: "31/10/2028",
        },
        ACTOR
      )
    ).rejects.toThrow(
      "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"
    );
    expectNoContractUpdated();
  });

  test("UT_UC1.27_18 Test_UpdateContract_SoHopDongTrungHopDongKhac_BaoLoi", async () => {
    // Tc18 – Dữ liệu: TC_UC1.27_21
    givenUpdateData();
    await expect(
      updateContract("hd-130", { ...STD, contractNo: "HĐ-2026-101" }, ACTOR)
    ).rejects.toThrow("Số hợp đồng đã tồn tại");
    expectNoContractUpdated();
  });

  test("UT_UC1.27_19 Test_UpdateContract_ThayTepPdfMoiXoaNoiDung_CapNhatThanhCong", async () => {
    // Tc19 – Dữ liệu: TC_UC1.27_36
    givenUpdateData();
    const res = await updateContract(
      "hd-130",
      { ...STD, content: "", fileName: "HD_2026_130_ky_lai.pdf" },
      ACTOR
    );
    expect(res).toEqual({
      id: "hd-130",
      contractNo: "HĐ-2026-130A",
      status: "not_effective",
      message: "Cập nhật hợp đồng thành công",
    });
    expect(db.updateContract).toHaveBeenCalledWith("hd-130", {
      contractTypeId: "L1",
      contractNo: "HĐ-2026-130A",
      signedOn: "2026-10-01",
      effectiveFrom: "2026-10-20",
      effectiveTo: "2028-10-19",
      orgUnitId: "KHOA_CNTT",
      content: "",
      fileName: "HD_2026_130_ky_lai.pdf",
    });
  });

  test("UT_UC1.27_20 Test_UpdateContract_HopDongDenNgayHieuLucTrongLucSua_BaoLoi", async () => {
    // Tc20 – Dữ liệu: TC_UC1.27_15
    givenUpdateData();
    await expect(
      updateContract(
        "hd-134",
        {
          ...STD,
          contractNo: "HĐ-2026-134",
          content: "Sửa đổi mô tả công việc",
        },
        ACTOR
      )
    ).rejects.toThrow("Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.");
    expectNoContractUpdated();
  });

  test("UT_UC1.27_21 Test_UpdateContract_ThoiHanThieu1NgaySoVoi12Thang_BaoLoi", async () => {
    // Tc21 – Dữ liệu: TC_UC1.27_18
    givenUpdateData();
    await expect(
      updateContract("hd-130", { ...STD, effectiveTo: "18/10/2027" }, ACTOR)
    ).rejects.toThrow(
      "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"
    );
    expectNoContractUpdated();
  });
});
```

**e) Diễn giải Arrange – Act – Assert**

- **Arrange:** `givenUpdateData()` chuẩn bị các bản ghi HĐ tương ứng "Dữ liệu chung" của UC 1.27 (`hd-130`, `hd-131`, `hd-134`, `hd-030`, `hd-045`, `hd-101`) và tách riêng kiểm tra HĐ khác (`findOtherEmployeeContracts`, `findOtherContractByNo`).
- **Act:** Gọi `await updateContract(contractId, data, ACTOR)` cho từng ca `UT_UC1.27_01..21`.
- **Assert:** Ca `01` và `19` kiểm tra dữ liệu cập nhật giữ hoặc thay tệp PDF đúng quy tắc, ghi audit `"UPDATE"` và giữ trạng thái `"not_effective"`; các ca lỗi kiểm tra thông báo và xác nhận `expectNoContractUpdated()`.

---

### KIỂM THỬ ĐƠN VỊ - USE CASE 1.28: CHẤM DỨT HỢP ĐỒNG LAO ĐỘNG TRƯỚC HẠN

**a) Đối tượng kiểm thử (`terminateContract`)**

```ts
export async function terminateContract(
  contractId: string,
  data: TerminateContractData,
  actorUserId: string
) {
  if (!data.terminatedOn.trim()) {                                              // 1
    throw new Error("Ngày chấm dứt trước hạn không được để trống");             // 2
  }
  const terminatedOn = toIsoDate(data.terminatedOn);                            // 3
  if (!terminatedOn) {                                                          // 4
    throw new Error("Ngày chấm dứt trước hạn không hợp lệ");                    // 5
  }
  const reason = data.reason.trim();                                            // 6
  if (!reason) {                                                                // 7
    throw new Error("Lý do chấm dứt không được để trống");                      // 8
  }
  const contract = await db.findContract(contractId);                           // 9
  if (!contract) {                                                              // 10
    throw new Error("Không tìm thấy hợp đồng");                                 // 11
  }
  if (contract.status !== "valid") {                                            // 12
    throw new Error("Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực");  // 13
  }
  if (terminatedOn < contract.effectiveFrom || terminatedOn >= contract.effectiveTo) { // 14
    throw new Error("Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"); // 15
  }
  await db.updateContract(contractId, {                                         // 16
    status: "expired",
    terminatedOn,
    reason,
  });
  await db.insertAuditLog(actorUserId, "TERMINATE", contractId);                // 17
  const remaining = await db.findAppliedContracts(contract.employeeId);         // 18
  let nextEmpStatus: string;                                                    // 19
  if (remaining.length === 0) {                                                 // 20
    nextEmpStatus = "none";                                                     // 21
  } else if (hasValidContract(remaining)) {                                     // 22
    nextEmpStatus = "valid";                                                    // 23
  } else {
    nextEmpStatus = "renewal_wait";                                             // 24
  }
  await db.updateEmployeeContractStatus(contract.employeeId, nextEmpStatus);    // 25
  return {                                                                      // 26
    noValidContractLeft: nextEmpStatus === "none",
    message: "Chấm dứt hợp đồng trước hạn thành công",
  };
}
```

**b) Bảng các điểm quyết định và nguồn dữ liệu**

| Câu lệnh | Điểm quyết định | Vai trò trong kiểm thử đơn vị |
| :---: | :--- | :--- |
| `1, 4, 7` | Ngày chấm dứt trống / không hợp lệ, Lý do rỗng | Kiểm tra RB2 trước khi xác nhận/truy vấn HĐ |
| `10, 12, 14` | HĐ tồn tại, còn `"valid"`, `terminatedOn` trong `[effectiveFrom, effectiveTo)` | Kiểm tra RB4 và đủ 3 tổ hợp C3 tại nút `14` (`< effFrom`, `>= effTo`, trong khoảng) |
| `20, 22` | Phân loại HĐ đang áp dụng còn lại của nhân sự (`none`, `valid`, `renewal_wait`) | Kiểm tra RB5 (cập nhật trạng thái nhân sự) và RB6 (`noValidContractLeft` cho bước 10 / UC 1.33) |

*Dữ liệu kiểm thử lấy từ đâu:* Tất cả **10 ca** tương ứng **1–1 với `Tc1..Tc10`** ở mục hộp trắng UC 1.28 và dùng hoàn toàn dữ liệu từ bảng ca kiểm thử hộp đen UC 1.28 (`TC_UC1.28_04..06, 09..11, 16, 18, 19, 21`).

**c) Bảng ca kiểm thử đơn vị (10 ca)**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Tên ca kiểm thử (UT) | Đầu vào & trạng thái stub CSDL | Kết quả mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **UT_UC1.28_01** | Tc1 | TC_UC1.28_11 | `Test_TerminateContract_HopDongDuyNhat_KhongConHopDongHieuLuc` | `hd-120` (`CB2026120`, không còn HĐ áp dụng khác), `STD` | Chuyển `hd-120` thành `"expired"`, cập nhật nhân sự `"none"`, `noValidContractLeft: true` |
| **UT_UC1.28_02** | Tc2 | TC_UC1.28_16 | `Test_TerminateContract_VanConHopDongConHieuLucKhac_GiuTrangThaiConHieuLuc` | `hd-121` (`CB2026121` còn `hd-122` `"valid"`), `STD` | Nhân sự giữ `"valid"`, `noValidContractLeft: false` |
| **UT_UC1.28_03** | Tc3 | TC_UC1.28_21 | `Test_TerminateContract_ConHopDongChoGiaHan_CapNhatChoGiaHan` | `hd-124` (`CB2026124` còn `hd-129` `"renewal_wait"`), `STD` | Cập nhật nhân sự `"renewal_wait"`, `noValidContractLeft: false` |
| **UT_UC1.28_04** | Tc4 | TC_UC1.28_04 | `Test_TerminateContract_NgayChamDutDeTrong_BaoLoi` | `hd-120`, `terminatedOn = ""` | Ném `"Ngày chấm dứt trước hạn không được để trống"` |
| **UT_UC1.28_05** | Tc5 | TC_UC1.28_05 | `Test_TerminateContract_NgayChamDutKhongCoThat_BaoLoi` | `hd-120`, `terminatedOn = "31/09/2026"` | Ném `"Ngày chấm dứt trước hạn không hợp lệ"` |
| **UT_UC1.28_06** | Tc6 | TC_UC1.28_06 | `Test_TerminateContract_LyDoDeTrong_BaoLoi` | `hd-120`, `reason = ""` | Ném `"Lý do chấm dứt không được để trống"` |
| **UT_UC1.28_07** | Tc7 | TC_UC1.28_18 | `Test_TerminateContract_HopDongKhongTonTai_BaoLoi` | `contractId = "hd-deleted"`, `STD` | Ném `"Không tìm thấy hợp đồng"` |
| **UT_UC1.28_08** | Tc8 | TC_UC1.28_19 | `Test_TerminateContract_HopDongDaChuyenChoGiaHan_BaoLoi` | `hd-125` (`status = "renewal_wait"`), `STD` | Ném `"Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"` |
| **UT_UC1.28_09** | Tc9 | TC_UC1.28_09 | `Test_TerminateContract_NgayChamDutTruocNgayHieuLuc_BaoLoi` | `hd-120`, `terminatedOn = "30/09/2025"` | Ném `"Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"` |
| **UT_UC1.28_10** | Tc10 | TC_UC1.28_10 | `Test_TerminateContract_NgayChamDutBangNgayHetHan_BaoLoi` | `hd-120`, `terminatedOn = "30/09/2027"` | Ném `"Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"` |

**d) Mã nguồn kiểm thử đơn vị (Vitest)**

Trích khối `describe("terminateContract ...")` trong `tests/contracts.test.ts`:

```ts
describe("terminateContract – UC 1.28 Chấm dứt hợp đồng lao động trước hạn", () => {
  // "Dữ liệu chung" của bảng ca kiểm thử hộp đen UC 1.28
  const CONTRACTS = [
    {
      id: "hd-120",
      employeeId: "CB2026120",
      contractNo: "HĐ-2025-120",
      effectiveFrom: "2025-10-01",
      effectiveTo: "2027-09-30",
      status: "valid",
    },
    {
      id: "hd-121",
      employeeId: "CB2026121",
      contractNo: "HĐ-2025-121",
      effectiveFrom: "2025-10-01",
      effectiveTo: "2027-09-30",
      status: "valid",
    },
    {
      id: "hd-122",
      employeeId: "CB2026121",
      contractNo: "HĐ-2026-122",
      effectiveFrom: "2026-01-01",
      effectiveTo: "2027-12-31",
      status: "valid",
    },
    {
      id: "hd-124",
      employeeId: "CB2026124",
      contractNo: "HĐ-2025-124",
      effectiveFrom: "2025-10-01",
      effectiveTo: "2027-09-30",
      status: "valid",
    },
    {
      id: "hd-129",
      employeeId: "CB2026124",
      contractNo: "HĐ-2024-129",
      effectiveFrom: "2024-11-01",
      effectiveTo: "2026-10-31",
      status: "renewal_wait",
    },
    {
      id: "hd-125",
      employeeId: "CB2026125",
      contractNo: "HĐ-2025-125",
      effectiveFrom: "2025-11-09",
      effectiveTo: "2026-11-08",
      status: "renewal_wait",
    },
  ];
  const STD = {
    terminatedOn: "30/09/2026",
    reason: "Nhân sự xin nghỉ việc theo nguyện vọng",
  };

  function givenTerminateData() {
    vi.mocked(db.findContract).mockImplementation(async (id) =>
      CONTRACTS.find((c) => c.id === id)
    );
    vi.mocked(db.findAppliedContracts).mockImplementation(async (employeeId) =>
      CONTRACTS.filter(
        (c) =>
          c.employeeId === employeeId &&
          c.id !== terminatedContractId &&
          (c.status === "valid" || c.status === "renewal_wait")
      )
    );
    let terminatedContractId = "";
    vi.mocked(db.updateContract).mockImplementation(async (id) => {
      terminatedContractId = id;
      return { id };
    });
  }

  function expectNoTerminateSaved() {
    expect(db.updateContract).not.toHaveBeenCalled();
    expect(db.insertAuditLog).not.toHaveBeenCalled();
    expect(db.updateEmployeeContractStatus).not.toHaveBeenCalled();
  }

  test("UT_UC1.28_01 Test_TerminateContract_HopDongDuyNhat_KhongConHopDongHieuLuc", async () => {
    // Tc1 – Dữ liệu: TC_UC1.28_11
    givenTerminateData();
    const res = await terminateContract("hd-120", STD, ACTOR);
    expect(res).toEqual({
      noValidContractLeft: true,
      message: "Chấm dứt hợp đồng trước hạn thành công",
    });
    expect(db.updateContract).toHaveBeenCalledWith("hd-120", {
      status: "expired",
      terminatedOn: "2026-09-30",
      reason: "Nhân sự xin nghỉ việc theo nguyện vọng",
    });
    expect(db.insertAuditLog).toHaveBeenCalledWith(ACTOR, "TERMINATE", "hd-120");
    expect(db.updateEmployeeContractStatus).toHaveBeenCalledWith(
      "CB2026120",
      "none"
    );
  });

  test("UT_UC1.28_02 Test_TerminateContract_VanConHopDongConHieuLucKhac_GiuTrangThaiConHieuLuc", async () => {
    // Tc2 – Dữ liệu: TC_UC1.28_16
    givenTerminateData();
    const res = await terminateContract("hd-121", STD, ACTOR);
    expect(res).toEqual({
      noValidContractLeft: false,
      message: "Chấm dứt hợp đồng trước hạn thành công",
    });
    expect(db.updateEmployeeContractStatus).toHaveBeenCalledWith(
      "CB2026121",
      "valid"
    );
  });

  test("UT_UC1.28_03 Test_TerminateContract_ConHopDongChoGiaHan_CapNhatChoGiaHan", async () => {
    // Tc3 – Dữ liệu: TC_UC1.28_21
    givenTerminateData();
    const res = await terminateContract("hd-124", STD, ACTOR);
    expect(res).toEqual({
      noValidContractLeft: false,
      message: "Chấm dứt hợp đồng trước hạn thành công",
    });
    expect(db.updateEmployeeContractStatus).toHaveBeenCalledWith(
      "CB2026124",
      "renewal_wait"
    );
  });

  test("UT_UC1.28_04 Test_TerminateContract_NgayChamDutDeTrong_BaoLoi", async () => {
    // Tc4 – Dữ liệu: TC_UC1.28_04
    givenTerminateData();
    await expect(
      terminateContract("hd-120", { ...STD, terminatedOn: "" }, ACTOR)
    ).rejects.toThrow("Ngày chấm dứt trước hạn không được để trống");
    expectNoTerminateSaved();
  });

  test("UT_UC1.28_05 Test_TerminateContract_NgayChamDutKhongCoThat_BaoLoi", async () => {
    // Tc5 – Dữ liệu: TC_UC1.28_05
    givenTerminateData();
    await expect(
      terminateContract("hd-120", { ...STD, terminatedOn: "31/09/2026" }, ACTOR)
    ).rejects.toThrow("Ngày chấm dứt trước hạn không hợp lệ");
    expectNoTerminateSaved();
  });

  test("UT_UC1.28_06 Test_TerminateContract_LyDoDeTrong_BaoLoi", async () => {
    // Tc6 – Dữ liệu: TC_UC1.28_06
    givenTerminateData();
    await expect(
      terminateContract("hd-120", { ...STD, reason: "" }, ACTOR)
    ).rejects.toThrow("Lý do chấm dứt không được để trống");
    expectNoTerminateSaved();
  });

  test("UT_UC1.28_07 Test_TerminateContract_HopDongKhongTonTai_BaoLoi", async () => {
    // Tc7 – Dữ liệu: TC_UC1.28_18
    givenTerminateData();
    await expect(terminateContract("hd-deleted", STD, ACTOR)).rejects.toThrow(
      "Không tìm thấy hợp đồng"
    );
    expectNoTerminateSaved();
  });

  test("UT_UC1.28_08 Test_TerminateContract_HopDongDaChuyenChoGiaHan_BaoLoi", async () => {
    // Tc8 – Dữ liệu: TC_UC1.28_19
    givenTerminateData();
    await expect(terminateContract("hd-125", STD, ACTOR)).rejects.toThrow(
      "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"
    );
    expectNoTerminateSaved();
  });

  test("UT_UC1.28_09 Test_TerminateContract_NgayChamDutTruocNgayHieuLuc_BaoLoi", async () => {
    // Tc9 – Dữ liệu: TC_UC1.28_09
    givenTerminateData();
    await expect(
      terminateContract("hd-120", { ...STD, terminatedOn: "30/09/2025" }, ACTOR)
    ).rejects.toThrow(
      "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"
    );
    expectNoTerminateSaved();
  });

  test("UT_UC1.28_10 Test_TerminateContract_NgayChamDutBangNgayHetHan_BaoLoi", async () => {
    // Tc10 – Dữ liệu: TC_UC1.28_10
    givenTerminateData();
    await expect(
      terminateContract("hd-120", { ...STD, terminatedOn: "30/09/2027" }, ACTOR)
    ).rejects.toThrow(
      "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"
    );
    expectNoTerminateSaved();
  });
});
```

**e) Diễn giải Arrange – Act – Assert**

- **Arrange:** `givenTerminateData()` giả lập các HĐ tương ứng "Dữ liệu chung" của UC 1.28 (`hd-120`, `hd-121`/`hd-122`, `hd-124`/`hd-129`, `hd-125`) và loại bỏ HĐ vừa chấm dứt khi `db.findAppliedContracts` được gọi sau bước cập nhật.
- **Act:** Gọi `await terminateContract(contractId, data, ACTOR)` cho các ca `UT_UC1.28_01..10`.
- **Assert:** Ba ca thành công (`01..03`) kiểm tra trạng thái HĐ chuyển `"expired"`, ghi nhật ký `"TERMINATE"`, tính đúng `nextEmpStatus` (`"none"`, `"valid"`, `"renewal_wait"`) và `noValidContractLeft`; bảy ca lỗi kiểm tra đúng thông báo và đảm bảo `expectNoTerminateSaved()`.

---

### KIỂM THỬ ĐƠN VỊ - KẾT QUẢ CỦA NGÔ ĐỨC NAM KHÁNH

**a) Kết quả chạy thực tế (Vitest)**

Chạy `npx vitest run tests/contracts.test.ts --reporter=verbose` trong thư mục `nhom8_parts/don_vi/code`:

```text
 ✓ tests/contracts.test.ts (55 tests) 33ms
   ✓ createContract – UC 1.25 Thêm mới hợp đồng lao động (24)
     ✓ UT_UC1.25_01 Test_CreateContract_DuLieuHopLeHieuLucTuongLai_TaoHopDongChuaCoHieuLuc 4ms
     ✓ UT_UC1.25_02 Test_CreateContract_NgayHieuLucHomNay_TaoConHieuLucVaCapNhatNhanSu 1ms
     ✓ UT_UC1.25_03 Test_CreateContract_MaNhanSuDeTrong_BaoLoi 3ms
     ✓ UT_UC1.25_04 Test_CreateContract_MaNhanSuKhongTonTai_BaoLoi 1ms
     ✓ UT_UC1.25_05 Test_CreateContract_LoaiHopDongNgungSuDung_BaoLoi 1ms
     ✓ UT_UC1.25_06 Test_CreateContract_VuotSoLanKyLoaiHopDong_BaoLoi 1ms
     ✓ UT_UC1.25_07 Test_CreateContract_SoHopDongDeTrong_BaoLoi 1ms
     ✓ UT_UC1.25_08 Test_CreateContract_SoHopDongSaiKyTu_BaoLoi 0ms
     ✓ UT_UC1.25_09 Test_CreateContract_NgayKyDeTrong_BaoLoi 0ms
     ✓ UT_UC1.25_10 Test_CreateContract_NgayKyKhongCoThat_BaoLoi 0ms
     ✓ UT_UC1.25_11 Test_CreateContract_NgayKySauHomNay_BaoLoi 0ms
     ✓ UT_UC1.25_12 Test_CreateContract_NgayHieuLucDeTrong_BaoLoi 0ms
     ✓ UT_UC1.25_13 Test_CreateContract_NgayHieuLucKhongPhaiNgay_BaoLoi 0ms
     ✓ UT_UC1.25_14 Test_CreateContract_NgayHetHanDeTrong_BaoLoi 0ms
     ✓ UT_UC1.25_15 Test_CreateContract_NgayHetHanKhongCoThat_BaoLoi 0ms
     ✓ UT_UC1.25_16 Test_CreateContract_ChuaChonDonViCongTac_BaoLoi 0ms
     ✓ UT_UC1.25_17 Test_CreateContract_TepKhongPhaiPdf_BaoLoi 0ms
     ✓ UT_UC1.25_18 Test_CreateContract_NgayHetHanTruocNgayHieuLuc_BaoLoi 1ms
     ✓ UT_UC1.25_19 Test_CreateContract_NgayHieuLucTrungHopDongCu_BaoLoi 1ms
     ✓ UT_UC1.25_20 Test_CreateContract_SoHopDongDaTonTai_BaoLoi 0ms
     ✓ UT_UC1.25_21 Test_CreateContract_NhanSuConHieuLucQua30Ngay_BaoLoi 0ms
     ✓ UT_UC1.25_22 Test_CreateContract_LoaiHopDongKhongTonTai_BaoLoi 1ms
     ✓ UT_UC1.25_23 Test_CreateContract_ChiNhapTruongBatBuocKhongTep_ThanhCong 1ms
     ✓ UT_UC1.25_24 Test_CreateContract_ThoiHanThieu1NgaySoVoi12Thang_BaoLoi 0ms
   ✓ updateContract – UC 1.27 Chỉnh sửa hợp đồng lao động chưa có hiệu lực (21)
     ✓ UT_UC1.27_01 Test_UpdateContract_HopLeGiuTepCu_CapNhatThanhCong 1ms
     ✓ UT_UC1.27_02 Test_UpdateContract_SoHopDongTrong_BaoLoi 0ms
     ✓ UT_UC1.27_03 Test_UpdateContract_SoHopDongSaiKyTu_BaoLoi 0ms
     ✓ UT_UC1.27_04 Test_UpdateContract_NgayKyTrong_BaoLoi 0ms
     ✓ UT_UC1.27_05 Test_UpdateContract_NgayKyKhongCoThat_BaoLoi 0ms
     ✓ UT_UC1.27_06 Test_UpdateContract_NgayKySauHomNay_BaoLoi 0ms
     ✓ UT_UC1.27_07 Test_UpdateContract_NgayHieuLucTrong_BaoLoi 0ms
     ✓ UT_UC1.27_08 Test_UpdateContract_NgayHieuLucKhongCoThat_BaoLoi 0ms
     ✓ UT_UC1.27_09 Test_UpdateContract_NgayHetHanTrong_BaoLoi 0ms
     ✓ UT_UC1.27_10 Test_UpdateContract_NgayHetHanKhongCoThat_BaoLoi 0ms
     ✓ UT_UC1.27_11 Test_UpdateContract_DonViCongTacTrong_BaoLoi 0ms
     ✓ UT_UC1.27_12 Test_UpdateContract_TepMoiKhongPhaiPdf_BaoLoi 1ms
     ✓ UT_UC1.27_13 Test_UpdateContract_HopDongKhongTonTai_BaoLoi 0ms
     ✓ UT_UC1.27_14 Test_UpdateContract_HopDongConHieuLuc_BaoLoi 0ms
     ✓ UT_UC1.27_15 Test_UpdateContract_NgayHieuLucMoiLaHomNay_BaoLoi 0ms
     ✓ UT_UC1.27_16 Test_UpdateContract_NgayHetHanTruocNgayHieuLuc_BaoLoi 0ms
     ✓ UT_UC1.27_17 Test_UpdateContract_NgayHieuLucTrungHopDongTruoc_BaoLoi 0ms
     ✓ UT_UC1.27_18 Test_UpdateContract_SoHopDongTrungHopDongKhac_BaoLoi 0ms
     ✓ UT_UC1.27_19 Test_UpdateContract_ThayTepPdfMoiXoaNoiDung_CapNhatThanhCong 1ms
     ✓ UT_UC1.27_20 Test_UpdateContract_HopDongDenNgayHieuLucTrongLucSua_BaoLoi 1ms
     ✓ UT_UC1.27_21 Test_UpdateContract_ThoiHanThieu1NgaySoVoi12Thang_BaoLoi 1ms
   ✓ terminateContract – UC 1.28 Chấm dứt hợp đồng lao động trước hạn (10)
     ✓ UT_UC1.28_01 Test_TerminateContract_HopDongDuyNhat_KhongConHopDongHieuLuc 1ms
     ✓ UT_UC1.28_02 Test_TerminateContract_VanConHopDongConHieuLucKhac_GiuTrangThaiConHieuLuc 0ms
     ✓ UT_UC1.28_03 Test_TerminateContract_ConHopDongChoGiaHan_CapNhatChoGiaHan 0ms
     ✓ UT_UC1.28_04 Test_TerminateContract_NgayChamDutDeTrong_BaoLoi 0ms
     ✓ UT_UC1.28_05 Test_TerminateContract_NgayChamDutKhongCoThat_BaoLoi 0ms
     ✓ UT_UC1.28_06 Test_TerminateContract_LyDoDeTrong_BaoLoi 0ms
     ✓ UT_UC1.28_07 Test_TerminateContract_HopDongKhongTonTai_BaoLoi 0ms
     ✓ UT_UC1.28_08 Test_TerminateContract_HopDongDaChuyenChoGiaHan_BaoLoi 0ms
     ✓ UT_UC1.28_09 Test_TerminateContract_NgayChamDutTruocNgayHieuLuc_BaoLoi 0ms
     ✓ UT_UC1.28_10 Test_TerminateContract_NgayChamDutBangNgayHetHan_BaoLoi 0ms

 Test Files  1 passed (1)
      Tests  55 passed (55)
   Start at  20:39:26
   Duration  462ms (transform 147ms, setup 0ms, collect 159ms, tests 33ms, environment 0ms, prepare 66ms)
```

**b) Độ bao phủ trên mã theo đặc tả (`src/contracts/contracts.service.ts`)**

Chạy `npx vitest run tests/contracts.test.ts --coverage --coverage.include="src/contracts/contracts.service.ts"`:

```text
 % Coverage report from v8
-------------------|---------|----------|---------|---------|-------------------
File               | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s 
-------------------|---------|----------|---------|---------|-------------------
All files          |     100 |      100 |     100 |     100 |                   
 ...cts.service.ts |     100 |      100 |     100 |     100 |                   
-------------------|---------|----------|---------|---------|-------------------
```

Kết quả v8 coverage trên `src/contracts/contracts.service.ts` đạt **100% Statements, 100% Branches, 100% Functions, 100% Lines** (0 dòng chưa phủ), khớp hoàn toàn với mức **100% C1, 100% C2, 100% C3 và 100% All-du-paths** đã chứng minh ở phần kiểm thử hộp trắng.

**c) Đối chiếu kết quả với đặc tả**

Toàn bộ **55/55 test đạt** (0 test thất bại, 0 sai khác giữa mã thực thi và đặc tả):
- **UC 1.25 (`createContract` – 24/24 đạt):** đã cài đặt đầy đủ RB2 (mã nhân sự, trạng thái `"Còn hiệu lực"`), RB3 (ngừng sử dụng trước giới hạn `k ≤ 1 + maxRenewals`), RB4 (đủ định dạng Số HĐ `[\p{Lu}0-9\-\/]+`, ngày `dd/mm/yyyy` và lịch, tệp `.pdf` không bắt buộc), RB5 (thời hạn 12–36 tháng và không trùng HĐ cũ kể cả HĐ đã chấm dứt theo `terminatedOn`), RB6 (trùng Số HĐ) và RB7 (phân loại `"not_effective"` / `"valid"` và cập nhật trạng thái nhân sự có điều kiện).
- **UC 1.27 (`updateContract` – 21/21 đạt):** đã cài đặt đầy đủ RB2 (giữ tệp cũ hoặc thay tệp `.pdf`, xóa nội dung), RB3 (HĐ tồn tại, còn `"not_effective"` và Ngày hiệu lực hiện có `> today`), RB4, RB5 (thời hạn và chồng lấn với các HĐ khác trừ chính nó), RB6 (trùng Số HĐ khác) và RB7.
- **UC 1.28 (`terminateContract` – 10/10 đạt):** đã cài đặt đầy đủ RB2 (ngày `dd/mm/yyyy` có thật, lý do cắt khoảng trắng hai đầu), RB4 (`[Ngày hiệu lực, Ngày hết hạn)`), RB5 và RB6 (chuyển `"expired"`, tính lại trạng thái nhân sự `"none"` / `"valid"` / `"renewal_wait"` và cờ `noValidContractLeft` cho UC 1.33).

**Tổng hợp kiểm thử đơn vị (Ngô Đức Nam Khánh)**

| Use Case | Hàm kiểm thử | Số test | Đạt | Không đạt | Bao phủ câu lệnh (C1 / Stmts) | Bao phủ nhánh (C2 / Branch) | Sai khác với đặc tả |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| UC 1.25 – Thêm mới hợp đồng | `createContract()` | 24 | 24 | 0 | 100% | 100% | 0 |
| UC 1.27 – Chỉnh sửa hợp đồng | `updateContract()` | 21 | 21 | 0 | 100% | 100% | 0 |
| UC 1.28 – Chấm dứt trước hạn | `terminateContract()` | 10 | 10 | 0 | 100% | 100% | 0 |
| **Tổng** | **3 hàm** | **55** | **55** | **0** | **100%** | **100%** | **0** |
