import { beforeEach, describe, expect, test, vi } from "vitest";
import { createContract, terminateContract, updateContract } from "../src/contracts/contracts.service";
import { db } from "../src/contracts/db";

// Stub cho lớp DataAccess: mọi hàm db.xxx() thành vi.fn(), mỗi ca tự quy định giá trị trả về.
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

// "CSDL giả" dùng chung cho cả ba hàm.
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

// ---------------------------------------------------------------- UC 1.25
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

// ---------------------------------------------------------------- UC 1.27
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

// ---------------------------------------------------------------- UC 1.28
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
