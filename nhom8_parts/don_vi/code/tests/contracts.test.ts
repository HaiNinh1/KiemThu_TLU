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
