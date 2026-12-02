import { beforeEach, describe, expect, test, vi } from "vitest";
import { db } from "../src/employees/db";
import { createEmployee, searchEmployees, terminateEmployee } from "../src/employees/employees.service";

vi.mock("../src/employees/db");

// Hồ sơ mẫu lấy từ "CSDL mẫu" của bảng ca kiểm thử hộp đen UC 1.29 / UC 1.33.
const AN = { id: "e-101", fullName: "Nguyễn Văn An", staffCode: "CB2025101", orgUnitId: "u-cntt", workStatus: "working", contractStatus: "valid", isManager: true };
const DUC = { id: "e-102", fullName: "Trần Minh Đức", staffCode: "CB2025102", orgUnitId: "u-cntt", workStatus: "working", contractStatus: "renewal", isManager: false };
const CUONG = { id: "e-103", fullName: "Lê Văn Cường", staffCode: "CB2025103", orgUnitId: "u-kt", workStatus: "working", contractStatus: "valid", isManager: false };
const DUNG = { id: "e-104", fullName: "Phạm Thị Dung", staffCode: "CB2025104", orgUnitId: "u-kt", workStatus: "pending", contractStatus: "none", isManager: false };
const HOA = { id: "e-105", fullName: "Nguyễn Thị Hoa", staffCode: "CB2025105", orgUnitId: "u-kt", workStatus: "terminated", contractStatus: "expired", isManager: false };
const LONG = { id: "e-107", fullName: "Lê Hoàng Long", staffCode: "CB2025107", orgUnitId: "u-bmth", workStatus: "working", contractStatus: "valid", isManager: false };
const MAI = { id: "e-108", fullName: "Vũ Thị Mai", staffCode: "CB2025108", orgUnitId: "u-bmth", workStatus: "working", contractStatus: "expired", isManager: false };
const TAT_CA = [AN, DUC, CUONG, DUNG, HOA, LONG, MAI];

// Dữ liệu chuẩn của bảng ca kiểm thử hộp đen UC 1.31.
const HS_STD = {
  fullName: "Lê Hoàng Long",
  dob: "1985-05-15",
  gender: "NAM",
  nationalId: "001085012399",
  email: "long.lh@tlu.edu.vn",
  phone: "0987650001",
  hometown: "Nam Định",
  address: "175 Tây Sơn",
  familyMembers: [{ relation: "Cha", fullName: "Lê Văn Hùng" }],
  bankName: "Vietcombank",
  bankAccount: "0011001234567",
  unionInfo: "26/03/2001",
  portraitFile: "chan_dung.jpg",
  educationLevel: "Thạc sĩ",
  degreePdf: "bang_ths.pdf",
  salaryGrade: "2,34",
  workHistories: [{ workplace: "Trường ĐH Bách khoa Hà Nội", from: "2008-09-01", to: "2012-09-01" }],
  certificates: [{ name: "Chứng chỉ tiếng Anh B2", issuedBy: "British Council", issuedOn: "2024-05-10", expiresOn: "2026-05-10", pdfFile: "cc_b2.pdf" }],
  isForeigner: false,
  orgUnitId: "u-cntt",
};
const FOREIGN_STD = {
  isForeigner: true,
  visaNo: "VN2026777",
  visaExpiry: "2028-06-30",
  passportNo: "C7654321",
  passportExpiry: "2028-06-30",
  workPermitNo: "LD-2026-101",
  workPermitExpiry: "2028-06-30",
  workPermitPdf: "gpld_anna.pdf",
};
const CCCD_DA_CO = "034088034567"; // CCCD của CB2025103 Lê Văn Cường

function givenUnitEmployees() {
  vi.mocked(db.findEmployees).mockImplementation(async (unitId) => (unitId ? TAT_CA.filter((e) => e.orgUnitId === unitId) : TAT_CA));
}

function nguyenEmployees(n: number) {
  return Array.from({ length: n }, (_, i) => ({ id: `e-${i}`, fullName: `Nguyễn Văn ${i + 1}`, staffCode: `CB20260${10 + i}` }));
}

function givenEmployeeData({ cccdDaCo = [CCCD_DA_CO], maTiepTheo = "CB2026015" } = {}) {
  vi.mocked(db.findByNationalId).mockImplementation(async (id) => (cccdDaCo.includes(id) ? { nationalId: id } : undefined));
  vi.mocked(db.findOrgUnit).mockImplementation(async (id) => {
    if (id === "u-cntt") return { id, unitName: "Khoa CNTT", status: "active" };
    if (id === "u-dissolved") return { id, unitName: "Trung tâm cũ", status: "dissolved" };
    return undefined;
  });
  vi.mocked(db.nextStaffCode).mockResolvedValue(maTiepTheo);
  vi.mocked(db.insertEmployee).mockImplementation(async (data) => ({ id: "e-new", ...data }));
}

function givenEmployees(...emps: any[]) {
  vi.mocked(db.findEmployee).mockImplementation(async (id) => emps.find((e) => e.id === id));
}

beforeEach(() => {
  vi.resetAllMocks();
});

// ---------------------------------------------------------------- UC 1.29
describe("searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự", () => {
  test("UT_UC1.29_01 Test_SearchEmployees_KhopHoTen_TraVe1HoSo", async () => {
    // WB_UC1.29_01 – Dữ liệu: TC_UC1.29_05
    givenUnitEmployees();
    const res = await searchEmployees("Nguyễn", "u-cntt");
    expect(res).toEqual({ total: 1, items: [AN] });
  });

  test("UT_UC1.29_02 Test_SearchEmployees_TuKhoaRong_BaoLoi", async () => {
    // WB_UC1.29_02 – Dữ liệu: TC_UC1.29_01
    givenUnitEmployees();
    await expect(searchEmployees("", undefined)).rejects.toThrow("Vui lòng nhập từ khóa tìm kiếm");
    expect(db.findEmployees).not.toHaveBeenCalled();
  });

  test("UT_UC1.29_03 Test_SearchEmployees_DonViKhongCoHoSo_TraVeRong", async () => {
    // WB_UC1.29_03 – Dữ liệu: TC_UC1.29_03
    givenUnitEmployees();
    const res = await searchEmployees("Nguyễn", "u-mt");
    expect(res).toEqual({ total: 0, items: [] });
  });

  test("UT_UC1.29_04 Test_SearchEmployees_KhongKhopTenVaMa_TraVeRong", async () => {
    // WB_UC1.29_04 – Dữ liệu: TC_UC1.29_02
    givenUnitEmployees();
    const res = await searchEmployees("Trịnh Xuân Quang", undefined);
    expect(res).toEqual({ total: 0, items: [] });
  });

  test("UT_UC1.29_05 Test_SearchEmployees_KhopMaCanBo_TraVe1HoSo", async () => {
    // WB_UC1.29_05 – Dữ liệu: TC_UC1.29_07
    givenUnitEmployees();
    const res = await searchEmployees("CB2025103", undefined);
    expect(res).toEqual({ total: 1, items: [CUONG] });
  });

  test("UT_UC1.29_06 Test_SearchEmployees_TuKhoaChuThuong_KhongPhanBietHoaThuong", async () => {
    // WB_UC1.29_06 – Dữ liệu: TC_UC1.29_06
    givenUnitEmployees();
    const res = await searchEmployees("nguyễn", undefined);
    expect(res).toEqual({ total: 2, items: [AN, HOA] });
  });

  test("UT_UC1.29_07 Test_SearchEmployees_TuKhoaChiKhoangTrang_BaoLoi", async () => {
    // WB_UC1.29_07 – Dữ liệu: TC_UC1.29_10
    givenUnitEmployees();
    await expect(searchEmployees("   ", undefined)).rejects.toThrow("Vui lòng nhập từ khóa tìm kiếm");
    expect(db.findEmployees).not.toHaveBeenCalled();
  });

  test("UT_UC1.29_08 Test_SearchEmployees_HaiHoSoKhopLienTiepCuoiDanhSach_DuPath", async () => {
    // DF4 – bổ sung từ hộp trắng (Kiểm thử dòng dữ liệu All-du-paths)
    givenUnitEmployees();
    const res = await searchEmployees("Thị", "u-kt");
    expect(res).toEqual({ total: 2, items: [DUNG, HOA] });
  });

  test.each([
    ["UT_UC1.29_tcl0", "VongLap_0_HoSo", 0],
    ["UT_UC1.29_tcl1", "VongLap_1_HoSo", 1],
    ["UT_UC1.29_tcl2", "VongLap_2_HoSo", 2],
    ["UT_UC1.29_tclk", "VongLap_3_HoSo", 3],
    ["UT_UC1.29_tcl(n-1)", "VongLap_4_HoSo", 4],
    ["UT_UC1.29_tcln", "VongLap_5_HoSo", 5],
    ["UT_UC1.29_tcl(n+1)", "VongLap_6_HoSo", 6],
  ])("%s Test_SearchEmployees_%s", async (_code, _desc, n) => {
    const sample = nguyenEmployees(n);
    vi.mocked(db.findEmployees).mockResolvedValue(sample);
    const res = await searchEmployees("Nguyễn", "u-bm");
    expect(res.total).toBe(n);
    expect(res.items).toEqual(sample);
  });
});

// ---------------------------------------------------------------- UC 1.31
describe("createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự", () => {
  function expectNoEmployeeSaved() {
    expect(db.findByNationalId).not.toHaveBeenCalled();
    expect(db.insertEmployee).not.toHaveBeenCalled();
    expect(db.insertAuditLog).not.toHaveBeenCalled();
  }

  test("UT_UC1.31_01 Test_CreateEmployee_DuLieuHopLeCoDonVi_TaoThanhCong", async () => {
    // WB_UC1.31_01 – Dữ liệu: TC_UC1.31_28
    givenEmployeeData();
    const res = await createEmployee(HS_STD);
    expect(res).toMatchObject({ staffCode: "CB2026015", workStatus: "pending", contractStatus: "none", orgUnitId: "u-cntt" });
    expect(db.insertEmployee).toHaveBeenCalledTimes(1);
    expect(db.insertAuditLog).toHaveBeenCalledWith("e-new", "CREATE");
  });

  test("UT_UC1.31_02 Test_CreateEmployee_HoTenTrong_BaoLoi", async () => {
    // WB_UC1.31_02 – Dữ liệu: TC_UC1.31_39
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, fullName: "   " })).rejects.toThrow("Họ tên không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_03 Test_CreateEmployee_HoTenCoChuSo_BaoLoi", async () => {
    // WB_UC1.31_03 – Dữ liệu: TC_UC1.31_03
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, fullName: "Lê Hoàng Long 2" })).rejects.toThrow("Họ tên chỉ được chứa chữ cái và khoảng trắng");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_04 Test_CreateEmployee_NgaySinhTrong_BaoLoi", async () => {
    // WB_UC1.31_04 – Dữ liệu: TC_UC1.31_04
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, dob: "" })).rejects.toThrow("Ngày sinh không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_05 Test_CreateEmployee_NgaySinhKhongHopLe_BaoLoi", async () => {
    // WB_UC1.31_05 – Dữ liệu: TC_UC1.31_05
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, dob: "1985-02-31" })).rejects.toThrow("Ngày không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_06 Test_CreateEmployee_ChuaChonGioiTinh_BaoLoi", async () => {
    // WB_UC1.31_06 – Dữ liệu: TC_UC1.31_06
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, gender: "" })).rejects.toThrow("Giới tính không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_07 Test_CreateEmployee_CCCDTrong_BaoLoi", async () => {
    // WB_UC1.31_07 – Dữ liệu: TC_UC1.31_07
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, nationalId: "" })).rejects.toThrow("Số CCCD/CMND không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_08 Test_CreateEmployee_CCCDCoChuCai_BaoLoi", async () => {
    // WB_UC1.31_08 – Dữ liệu: TC_UC1.31_08
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, nationalId: "00108501239A" })).rejects.toThrow("Số CCCD/CMND không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_09 Test_CreateEmployee_EmailTrong_BaoLoi", async () => {
    // WB_UC1.31_09 – Dữ liệu: TC_UC1.31_11
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, email: "" })).rejects.toThrow("Email không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_10 Test_CreateEmployee_EmailSaiDinhDang_BaoLoi", async () => {
    // WB_UC1.31_10 – Dữ liệu: TC_UC1.31_12
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, email: "long.lh@" })).rejects.toThrow("Email không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_11 Test_CreateEmployee_SDTTrong_BaoLoi", async () => {
    // WB_UC1.31_11 – Dữ liệu: TC_UC1.31_13
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, phone: "" })).rejects.toThrow("SĐT liên hệ không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_12 Test_CreateEmployee_SDTCoChuCai_BaoLoi", async () => {
    // WB_UC1.31_12 – Dữ liệu: TC_UC1.31_14
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, phone: "09876abc01" })).rejects.toThrow("Số điện thoại không hợp lệ (chỉ được nhập số)");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_13 Test_CreateEmployee_ThieuAnhChanDung_BaoLoi", async () => {
    // WB_UC1.31_13 – Dữ liệu: TC_UC1.31_15
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, portraitFile: "" })).rejects.toThrow("Ảnh chân dung không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_14 Test_CreateEmployee_AnhChanDungSaiLoai_BaoLoi", async () => {
    // WB_UC1.31_14 – Dữ liệu: TC_UC1.31_16
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, portraitFile: "chan_dung.pdf" })).rejects.toThrow("Ảnh chân dung phải là tệp .jpg hoặc .png");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_15 Test_CreateEmployee_BangCapKhongPhaiPDF_BaoLoi", async () => {
    // WB_UC1.31_15 – Dữ liệu: TC_UC1.31_17
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, degreePdf: "bang_ths.docx" })).rejects.toThrow("Bằng cấp phải là tệp PDF");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_16 Test_CreateEmployee_KhongCoQuaTrinhCongTac_BaoLoi", async () => {
    // WB_UC1.31_16 – Dữ liệu: TC_UC1.31_18
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, workHistories: [] })).rejects.toThrow("Quá trình công tác không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_17 Test_CreateEmployee_CongTacThieuNoiCongTac_BaoLoi", async () => {
    // WB_UC1.31_17 – Dữ liệu: TC_UC1.31_46
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, workHistories: [{ workplace: "", from: "2008-09-01", to: "2012-09-01" }] }))
      .rejects.toThrow("Quá trình công tác không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_18 Test_CreateEmployee_TuNgayCongTacKhongHopLe_BaoLoi", async () => {
    // WB_UC1.31_18 – Dữ liệu: TC_UC1.31_47
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, workHistories: [{ workplace: "ĐHBK", from: "2008-02-30", to: "2012-09-01" }] }))
      .rejects.toThrow("Ngày không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_19 Test_CreateEmployee_DenNgayCongTacKhongHopLe_BaoLoi", async () => {
    // WB_UC1.31_19 – Dữ liệu: TC_UC1.31_19
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, workHistories: [{ workplace: "ĐHBK", from: "2008-09-01", to: "2008-09-31" }] }))
      .rejects.toThrow("Ngày không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_20 Test_CreateEmployee_DenNgayBangTuNgay_BaoLoi", async () => {
    // WB_UC1.31_20 – Dữ liệu: TC_UC1.31_20
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, workHistories: [{ workplace: "ĐHBK", from: "2008-09-01", to: "2008-09-01" }] }))
      .rejects.toThrow("Ngày kết thúc phải sau ngày bắt đầu");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_21 Test_CreateEmployee_KhongCoChungChi_BaoLoi", async () => {
    // WB_UC1.31_21 – Dữ liệu: TC_UC1.31_21
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, certificates: [] })).rejects.toThrow("Thông tin chứng chỉ không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_22 Test_CreateEmployee_ChungChiThieuTen_BaoLoi", async () => {
    // WB_UC1.31_22 – Dữ liệu: TC_UC1.31_49
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, certificates: [{ ...HS_STD.certificates[0], name: "" }] }))
      .rejects.toThrow("Thông tin chứng chỉ không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_23 Test_CreateEmployee_ChungChiThieuNoiCap_BaoLoi", async () => {
    // WB_UC1.31_23 – Dữ liệu: TC_UC1.31_50
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, certificates: [{ ...HS_STD.certificates[0], issuedBy: "" }] }))
      .rejects.toThrow("Thông tin chứng chỉ không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_24 Test_CreateEmployee_NgayCapChungChiKhongHopLe_BaoLoi", async () => {
    // WB_UC1.31_24 – Dữ liệu: TC_UC1.31_51
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, certificates: [{ ...HS_STD.certificates[0], issuedOn: "2024-04-31" }] }))
      .rejects.toThrow("Ngày không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_25 Test_CreateEmployee_NgayHetHanChungChiKhongHopLe_BaoLoi", async () => {
    // WB_UC1.31_25 – Dữ liệu: TC_UC1.31_22
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, certificates: [{ ...HS_STD.certificates[0], expiresOn: "2026-04-31" }] }))
      .rejects.toThrow("Ngày không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_26 Test_CreateEmployee_NgayHetHanTruocNgayCap_BaoLoi", async () => {
    // WB_UC1.31_26 – Dữ liệu: TC_UC1.31_23
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, certificates: [{ ...HS_STD.certificates[0], expiresOn: "2024-05-09" }] }))
      .rejects.toThrow("Ngày hết hạn không được trước ngày cấp");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_27 Test_CreateEmployee_ChungChiKhongPhaiPDF_BaoLoi", async () => {
    // WB_UC1.31_27 – Dữ liệu: TC_UC1.31_53
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, certificates: [{ ...HS_STD.certificates[0], pdfFile: "cc_b2.docx" }] }))
      .rejects.toThrow("Chứng chỉ phải là tệp PDF");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_28 Test_CreateEmployee_NguoiNuocNgoaiThieuVisa_BaoLoi", async () => {
    // WB_UC1.31_28 – Dữ liệu: TC_UC1.31_24
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, ...FOREIGN_STD, visaNo: "" })).rejects.toThrow("Số Visa không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_29 Test_CreateEmployee_NgayHetHanVisaKhongHopLe_BaoLoi", async () => {
    // WB_UC1.31_29 – Dữ liệu: TC_UC1.31_25
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, ...FOREIGN_STD, visaExpiry: "2028-06-31" })).rejects.toThrow("Ngày không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_30 Test_CreateEmployee_NgayHetHanHoChieuKhongHopLe_BaoLoi", async () => {
    // WB_UC1.31_30 – bổ sung C3 từ hộp trắng
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, ...FOREIGN_STD, passportExpiry: "2028-02-30" })).rejects.toThrow("Ngày không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_31 Test_CreateEmployee_NgayHetHanGPLDKhongHopLe_BaoLoi", async () => {
    // WB_UC1.31_31 – bổ sung C3 từ hộp trắng
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, ...FOREIGN_STD, workPermitExpiry: "2028/06/30" })).rejects.toThrow("Ngày không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_32 Test_CreateEmployee_GPLDKhongPhaiPDF_BaoLoi", async () => {
    // WB_UC1.31_32 – Dữ liệu: TC_UC1.31_26
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, ...FOREIGN_STD, workPermitPdf: "gpld_anna.docx" })).rejects.toThrow("Giấy phép lao động phải là tệp PDF");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_33 Test_CreateEmployee_CCCDDaTonTai_BaoLoi", async () => {
    // WB_UC1.31_33 – Dữ liệu: TC_UC1.31_27
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, nationalId: CCCD_DA_CO })).rejects.toThrow("Số CCCD/CMND đã tồn tại");
    expect(db.findByNationalId).toHaveBeenCalledWith(CCCD_DA_CO);
    expect(db.nextStaffCode).not.toHaveBeenCalled();
    expect(db.insertEmployee).not.toHaveBeenCalled();
    expect(db.insertAuditLog).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_34 Test_CreateEmployee_DonViKhongTonTai_BaoLoi", async () => {
    // WB_UC1.31_34 (66a Đ) – bổ sung từ hộp trắng
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, orgUnitId: "00000000-0000-4000-8000-000000000000" }))
      .rejects.toThrow("Đơn vị không tồn tại");
    expect(db.nextStaffCode).not.toHaveBeenCalled();
    expect(db.insertEmployee).not.toHaveBeenCalled();
    expect(db.insertAuditLog).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_35 Test_CreateEmployee_NguoiNuocNgoaiKhongDonVi_TaoThanhCong", async () => {
    // WB_UC1.31_35 (11a Đ, 11b S; 53 Đ; 64 S; PNG) – Dữ liệu: TC_UC1.31_33
    givenEmployeeData();
    const res = await createEmployee({
      ...HS_STD,
      ...FOREIGN_STD,
      fullName: "Anna Müller",
      dob: "1990-08-20",
      gender: "NU",
      nationalId: "276090012301",
      email: "anna.m@tlu.edu.vn",
      phone: "+84 912 345 678",
      portraitFile: "chan_dung.png",
      orgUnitId: "",
    });
    expect(db.findOrgUnit).not.toHaveBeenCalled();
    expect(db.insertEmployee).toHaveBeenCalledTimes(1);
    expect(res).toMatchObject({ staffCode: "CB2026015", workStatus: "pending", isForeigner: true, visaNo: "VN2026777" });
    expect(db.insertAuditLog).toHaveBeenCalledWith("e-new", "CREATE");
  });

  test("UT_UC1.31_36 Test_CreateEmployee_NhieuQuaTrinhCongTacVaChungChi_VongLap2Lan", async () => {
    // WB_UC1.31_36 – bổ sung kiểm thử vòng lặp (2 phần tử cho vòng lặp câu 35 và 44)
    givenEmployeeData();
    const res = await createEmployee({
      ...HS_STD,
      workHistories: [
        { workplace: "Trường ĐH Bách khoa Hà Nội", from: "2008-09-01", to: "2012-09-01" },
        { workplace: "Viện CNTT", from: "2012-10-01", to: "2020-08-31" },
      ],
      certificates: [
        HS_STD.certificates[0],
        { name: "Chứng chỉ Sư phạm", issuedBy: "ĐH Sư phạm HN", issuedOn: "2022-01-15", expiresOn: "2027-01-15", pdfFile: "cc_sp.pdf" },
      ],
    });
    expect(res.workHistories).toHaveLength(2);
    expect(res.certificates).toHaveLength(2);
    expect(db.insertEmployee).toHaveBeenCalledTimes(1);
    expect(db.insertAuditLog).toHaveBeenCalledWith("e-new", "CREATE");
  });

  test("UT_UC1.31_37 Test_CreateEmployee_KhongNuocNgoaiKhongDonVi_LoaiTruongMoRong", async () => {
    // DF_UC1.31_36 (53 S, 64 S) – Dữ liệu: TC_UC1.31_56 (tích Người nước ngoài rồi bỏ tích)
    givenEmployeeData();
    const res = await createEmployee({ ...HS_STD, isForeigner: false, visaNo: "OLD_VISA", orgUnitId: "" });
    expect(db.findOrgUnit).not.toHaveBeenCalled();
    expect(db.insertEmployee).toHaveBeenCalledWith(expect.not.objectContaining({ visaNo: "OLD_VISA" }));
    expect(res).toMatchObject({ staffCode: "CB2026015", workStatus: "pending", orgUnitId: "" });
    expect(db.insertAuditLog).toHaveBeenCalledWith("e-new", "CREATE");
  });

  test("UT_UC1.31_38 Test_CreateEmployee_NguoiNuocNgoaiCoDonVi_DuPath", async () => {
    // DF_UC1.31_37 (53 Đ, 64 Đ) – bổ sung All-du-paths cho biến data
    givenEmployeeData();
    const res = await createEmployee({ ...HS_STD, ...FOREIGN_STD, nationalId: "276090012302", orgUnitId: "u-cntt" });
    expect(db.findOrgUnit).toHaveBeenCalledWith("u-cntt");
    expect(db.insertEmployee).toHaveBeenCalledTimes(1);
    expect(res).toMatchObject({ staffCode: "CB2026015", workStatus: "pending", isForeigner: true, orgUnitId: "u-cntt" });
    expect(db.insertAuditLog).toHaveBeenCalledWith("e-new", "CREATE");
  });

  test("UT_UC1.31_39 Test_CreateEmployee_DonViDaGiaiThe_BaoLoi", async () => {
    // WB_UC1.31_39 (66a S, 66b Đ) – kiểm tra X11 đơn vị phải đang hoạt động
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, orgUnitId: "u-dissolved" }))
      .rejects.toThrow("Đơn vị không tồn tại");
    expect(db.nextStaffCode).not.toHaveBeenCalled();
    expect(db.insertEmployee).not.toHaveBeenCalled();
    expect(db.insertAuditLog).not.toHaveBeenCalled();
  });
});

// ---------------------------------------------------------------- UC 1.33
describe("terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự", () => {
  function expectNoTerminationSaved() {
    expect(db.updateEmployee).not.toHaveBeenCalled();
    expect(db.expireContracts).not.toHaveBeenCalled();
    expect(db.lockUserAccount).not.toHaveBeenCalled();
  }

  test("UT_UC1.33_01 Test_TerminateEmployee_ConHopDongCoLyDoThanhLy_ThanhCong", async () => {
    // WB_UC1.33_01 – Dữ liệu: TC_UC1.33_12 (và TC_UC1.33_32 kèm khoảng trắng)
    givenEmployees(LONG);
    const res = await terminateEmployee(LONG.id, {
      terminatedOn: "2026-09-30",
      reason: "Định cư nước ngoài",
      contractLiquidationReason: " " + "T".repeat(500) + " ",
    });
    expect(res).toEqual({ message: "Đánh dấu thôi việc thành công" });
    expect(db.updateEmployee).toHaveBeenCalledWith(LONG.id, {
      workStatus: "terminated",
      terminatedOn: "2026-09-30",
      reason: "Định cư nước ngoài",
      orgUnitId: null,
      contractLiquidationReason: "T".repeat(500),
    });
    expect(db.expireContracts).toHaveBeenCalledWith(LONG.id);
    expect(db.lockUserAccount).toHaveBeenCalledWith(LONG.id);
  });

  test("UT_UC1.33_02 Test_TerminateEmployee_KhongTimThayHoSo_BaoLoi", async () => {
    // WB_UC1.33_02 – bổ sung từ hộp trắng
    givenEmployees(...TAT_CA);
    await expect(terminateEmployee("00000000-0000-4000-8000-000000000000", { terminatedOn: "2026-09-30", reason: "Chuyển công tác" }))
      .rejects.toThrow("Không tìm thấy hồ sơ nhân sự");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_03 Test_TerminateEmployee_DaThoiViec_BaoLoi", async () => {
    // WB_UC1.33_03 – Dữ liệu: TC_UC1.33_01
    givenEmployees(HOA);
    await expect(terminateEmployee(HOA.id, { terminatedOn: "2026-09-30", reason: "Chuyển công tác" }))
      .rejects.toThrow("Nhân sự này đã được đánh dấu thôi việc trước đó.");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_04 Test_TerminateEmployee_NgayThoiViecTrong_BaoLoi", async () => {
    // WB_UC1.33_04 – Dữ liệu: TC_UC1.33_03 (và TC_UC1.33_24 kiểm tra thứ tự RB4)
    givenEmployees(AN);
    await expect(terminateEmployee(AN.id, { terminatedOn: "", reason: "Nghỉ hưu" }))
      .rejects.toThrow("Ngày thôi việc không được để trống");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_05 Test_TerminateEmployee_NgayThoiViecKhongHopLe_BaoLoi", async () => {
    // WB_UC1.33_05 – Dữ liệu: TC_UC1.33_04
    givenEmployees(MAI);
    await expect(terminateEmployee(MAI.id, { terminatedOn: "2026-09-31", reason: "Chuyển công tác" }))
      .rejects.toThrow("Ngày thôi việc không hợp lệ");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_06 Test_TerminateEmployee_LyDoThoiViecChiKhoangTrang_BaoLoi", async () => {
    // WB_UC1.33_06 – Dữ liệu: TC_UC1.33_06
    givenEmployees(MAI);
    await expect(terminateEmployee(MAI.id, { terminatedOn: "2026-09-30", reason: "   " }))
      .rejects.toThrow("Lý do thôi việc không được để trống");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_07 Test_TerminateEmployee_LyDoThoiViec1001KyTu_BaoLoi", async () => {
    // WB_UC1.33_07 – Dữ liệu: TC_UC1.33_07
    givenEmployees(MAI);
    await expect(terminateEmployee(MAI.id, { terminatedOn: "2026-09-30", reason: "L".repeat(1001) }))
      .rejects.toThrow("Lý do thôi việc không được quá 1000 ký tự");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_08 Test_TerminateEmployee_DangGiuChucVu_BaoLoi", async () => {
    // WB_UC1.33_08 – Dữ liệu: TC_UC1.33_08 / TC_UC1.33_25 (RB4: kiểm tra chức vụ trước X5)
    givenEmployees(AN);
    await expect(terminateEmployee(AN.id, { terminatedOn: "2026-09-30", reason: "Nghỉ hưu", contractLiquidationReason: "" }))
      .rejects.toThrow("Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc.");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_09 Test_TerminateEmployee_ConHopDongThieuLyDoThanhLy_BaoLoi", async () => {
    // WB_UC1.33_09 – Dữ liệu: TC_UC1.33_09 / TC_UC1.33_10 (thiếu khóa hoặc chỉ khoảng trắng)
    givenEmployees(LONG);
    await expect(terminateEmployee(LONG.id, { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài" }))
      .rejects.toThrow("Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn.");
    await expect(terminateEmployee(LONG.id, { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "   " }))
      .rejects.toThrow("Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn.");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_10 Test_TerminateEmployee_LyDoThanhLy1001KyTu_BaoLoi", async () => {
    // WB_UC1.33_10 – Dữ liệu: TC_UC1.33_11
    givenEmployees(LONG);
    await expect(terminateEmployee(LONG.id, { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "T".repeat(1001) }))
      .rejects.toThrow("Lý do thanh lý hợp đồng không được quá 1000 ký tự");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_11 Test_TerminateEmployee_HDChoGiaHan_HetHieuLucHopDong", async () => {
    // WB_UC1.33_11 – Dữ liệu: TC_UC1.33_17
    givenEmployees(DUC);
    const res = await terminateEmployee(DUC.id, { terminatedOn: "2026-09-30", reason: "Chuyển công tác" });
    expect(res).toEqual({ message: "Đánh dấu thôi việc thành công" });
    expect(db.updateEmployee).toHaveBeenCalledWith(DUC.id, {
      workStatus: "terminated",
      terminatedOn: "2026-09-30",
      reason: "Chuyển công tác",
      orgUnitId: null,
      contractLiquidationReason: null,
    });
    expect(db.expireContracts).toHaveBeenCalledWith(DUC.id);
    expect(db.lockUserAccount).toHaveBeenCalledWith(DUC.id);
  });

  test("UT_UC1.33_12 Test_TerminateEmployee_ChuaCoHopDong_GiuNguyenHopDong", async () => {
    // WB_UC1.33_12 – Dữ liệu: TC_UC1.33_23
    givenEmployees(DUNG);
    const res = await terminateEmployee(DUNG.id, { terminatedOn: "2026-09-30", reason: "Không nhận việc" });
    expect(res).toEqual({ message: "Đánh dấu thôi việc thành công" });
    expect(db.updateEmployee).toHaveBeenCalledWith(DUNG.id, {
      workStatus: "terminated",
      terminatedOn: "2026-09-30",
      reason: "Không nhận việc",
      orgUnitId: null,
      contractLiquidationReason: null,
    });
    expect(db.expireContracts).not.toHaveBeenCalled();
    expect(db.lockUserAccount).toHaveBeenCalledWith(DUNG.id);
  });
});
