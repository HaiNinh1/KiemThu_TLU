import { beforeEach, describe, expect, test, vi } from "vitest";
import { db } from "../src/employees/db";
import { createEmployee, searchEmployees, terminateEmployee } from "../src/employees/employees.service";

// Stub cho lớp DataAccess: mọi hàm db.xxx() thành vi.fn(), mỗi ca tự quy định giá trị trả về.
vi.mock("../src/employees/db");

// Hồ sơ mẫu lấy từ "CSDL mẫu" của bảng ca kiểm thử hộp đen UC 1.29 / UC 1.33.
// contractStatus: valid = Còn hiệu lực, renewal = Chờ gia hạn, expired = Hết hiệu lực, none = Chưa hợp đồng.
const AN = { id: "e-101", fullName: "Nguyễn Văn An", staffCode: "CB2025101", orgUnitId: "u-cntt", workStatus: "working", contractStatus: "valid", isManager: true };
const DUC = { id: "e-102", fullName: "Trần Minh Đức", staffCode: "CB2025102", orgUnitId: "u-cntt", workStatus: "working", contractStatus: "renewal", isManager: false };
const CUONG = { id: "e-103", fullName: "Lê Văn Cường", staffCode: "CB2025103", orgUnitId: "u-kt", workStatus: "working", contractStatus: "valid", isManager: false };
const DUNG = { id: "e-104", fullName: "Phạm Thị Dung", staffCode: "CB2025104", orgUnitId: "u-kt", workStatus: "pending", contractStatus: "none", isManager: false };
const HOA = { id: "e-105", fullName: "Nguyễn Thị Hoa", staffCode: "CB2025105", orgUnitId: "u-kt", workStatus: "terminated", contractStatus: "expired", isManager: false };
const LONG = { id: "e-107", fullName: "Lê Hoàng Long", staffCode: "CB2025107", orgUnitId: "u-bmth", workStatus: "working", contractStatus: "valid", isManager: false };
const MAI = { id: "e-108", fullName: "Vũ Thị Mai", staffCode: "CB2025108", orgUnitId: "u-bmth", workStatus: "working", contractStatus: "expired", isManager: false };
const TAT_CA = [AN, DUC, CUONG, DUNG, HOA, LONG, MAI];

// Dữ liệu chuẩn của bảng ca kiểm thử hộp đen UC 1.31.
const HS_GOC = { fullName: "Lê Hoàng Long", dob: "1985-05-15", gender: "NAM", email: "long.lh@tlu.edu.vn", phone: "0987650001" };
const CCCD_CHUAN = "001085012399";
const CCCD_DA_CO = "034088034567"; // CCCD của CB2025103 Lê Văn Cường

// Bộ lọc đơn vị: không truyền orgUnitId = "Tất cả đơn vị"; u-mt (Khoa Môi trường) chưa có hồ sơ.
function givenUnitEmployees() {
  vi.mocked(db.findEmployees).mockImplementation(async (unitId) => (unitId ? TAT_CA.filter((e) => e.orgUnitId === unitId) : TAT_CA));
}

// n hồ sơ, tất cả mang họ Nguyễn (dùng cho kiểm thử vòng lặp).
function nguyenEmployees(n) {
  return Array.from({ length: n }, (_, i) => ({ id: `e-${i}`, fullName: `Nguyễn Văn ${i + 1}`, staffCode: `CB20260${10 + i}` }));
}

function givenEmployeeData({ cccdDaCo = [], maTiepTheo = "CB2026015" } = {}) {
  vi.mocked(db.findByNationalId).mockImplementation(async (id) => (cccdDaCo.includes(id) ? { nationalId: id } : undefined));
  vi.mocked(db.findOrgUnit).mockImplementation(async (id) => (id === "u-cntt" ? { id, unitName: "Khoa CNTT" } : undefined));
  vi.mocked(db.nextStaffCode).mockResolvedValue(maTiepTheo);
  vi.mocked(db.insertEmployee).mockImplementation(async (data) => ({ id: "e-new", ...data }));
}

function givenEmployees(...emps) {
  vi.mocked(db.findEmployee).mockImplementation(async (id) => emps.find((e) => e.id === id));
}

beforeEach(() => {
  vi.resetAllMocks();
});

// ---------------------------------------------------------------- UC 1.29
describe("searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự", () => {
  test("UT_UC1.29_01 Test_SearchEmployees_KhopHoTen_TraVe1HoSo", async () => {
    // Dữ liệu: TC_UC1.29_05
    givenUnitEmployees();

    expect(await searchEmployees("Nguyễn", "u-cntt")).toEqual({ total: 1, items: [AN] });
  });

  test("UT_UC1.29_02 Test_SearchEmployees_TuKhoaRong_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.29_01
    givenUnitEmployees();

    await expect(searchEmployees("", undefined)).rejects.toThrow("Vui lòng nhập từ khóa tìm kiếm");
    expect(db.findEmployees).not.toHaveBeenCalled();
  });

  test("UT_UC1.29_03 Test_SearchEmployees_DonViKhongCoHoSo_TraVeRong", async () => {
    // Dữ liệu: TC_UC1.29_03
    givenUnitEmployees();

    expect(await searchEmployees("Nguyễn", "u-mt")).toEqual({ total: 0, items: [] });
  });

  test("UT_UC1.29_04 Test_SearchEmployees_KhongKhopTenVaMa_TraVeRong", async () => {
    // Dữ liệu: TC_UC1.29_02
    givenUnitEmployees();

    expect(await searchEmployees("Trịnh Xuân Quang", undefined)).toEqual({ total: 0, items: [] });
  });

  test("UT_UC1.29_05 Test_SearchEmployees_KhopMaCanBo_TraVe1HoSo", async () => {
    // Dữ liệu: TC_UC1.29_07
    givenUnitEmployees();

    expect(await searchEmployees("CB2025103", undefined)).toEqual({ total: 1, items: [CUONG] });
  });

  // Các ca dưới thiết kế theo đặc tả UC 1.29 (không có trong bộ ca hộp trắng).
  test("UT_UC1.29_06 Test_SearchEmployees_TuKhoaChuThuong_VanTimThay", async () => {
    // Dữ liệu: TC_UC1.29_06
    givenUnitEmployees();

    expect(await searchEmployees("nguyễn", undefined), "đặc tả X1: không phân biệt hoa thường")
      .toEqual({ total: 2, items: [AN, HOA] });
  });

  test("UT_UC1.29_07 Test_SearchEmployees_TuKhoaChiKhoangTrang_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.29_10
    givenUnitEmployees();

    await expect(searchEmployees("   ", undefined), "đặc tả X1: chỉ khoảng trắng coi như để trống")
      .rejects.toThrow("Vui lòng nhập từ khóa tìm kiếm");
    expect(db.findEmployees).not.toHaveBeenCalled();
  });

  // Kiểm thử vòng lặp for ở câu 5: số lần lặp = số hồ sơ của đơn vị, n = 5 (dữ liệu bổ sung từ hộp trắng).
  test.each([
    ["tcl0", 0], ["tcl1", 1], ["tcl2", 2], ["tclk", 3], ["tcl(n-1)", 4], ["tcln", 5], ["tcl(n+1)", 6],
  ])("UT_UC1.29_%s Test_SearchEmployees_VongLap_%i_HoSo", async (_, n) => {
    vi.mocked(db.findEmployees).mockResolvedValue(nguyenEmployees(n));

    const res = await searchEmployees("Nguyễn", "u-bm");

    expect(res.total).toBe(n);
  });
});

// ---------------------------------------------------------------- UC 1.31
describe("createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự", () => {
  test("UT_UC1.31_01 Test_CreateEmployee_DuLieuHopLeCoDonVi_TaoThanhCong", async () => {
    // Dữ liệu: TC_UC1.31_28
    givenEmployeeData({ cccdDaCo: [CCCD_DA_CO] });

    const emp = await createEmployee({ ...HS_GOC, nationalId: CCCD_CHUAN, orgUnitId: "u-cntt" });

    expect(emp).toMatchObject({ staffCode: "CB2026015", workStatus: "pending", orgUnitId: "u-cntt" });
  });

  test("UT_UC1.31_02 Test_CreateEmployee_ThieuCCCD_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.31_07
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, nationalId: "", orgUnitId: "u-cntt" })).rejects.toThrow("Số CCCD/CMND không hợp lệ");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_03 Test_CreateEmployee_CCCD11ChuSo_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.31_09
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, nationalId: "00108501239", orgUnitId: "u-cntt" })).rejects.toThrow("Số CCCD/CMND không hợp lệ");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_04 Test_CreateEmployee_CCCDDaTonTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.31_27
    givenEmployeeData({ cccdDaCo: [CCCD_DA_CO] });

    await expect(createEmployee({ ...HS_GOC, nationalId: CCCD_DA_CO, orgUnitId: "u-cntt" }))
      .rejects.toThrow("Số CCCD/CMND đã tồn tại");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_05 Test_CreateEmployee_KhongChonDonVi_TaoThanhCong", async () => {
    // Dữ liệu: TC_UC1.31_33 (người nước ngoài, để trống Đơn vị công tác)
    givenEmployeeData({ cccdDaCo: [CCCD_DA_CO] });

    const emp = await createEmployee({ fullName: "Anna Müller", dob: "1990-08-20", gender: "NU", nationalId: "276090012301",
      email: "anna.m@tlu.edu.vn", phone: "+84 912 345 678", isForeigner: true,
      visaNo: "VN2026777", passportNo: "C7654321", workPermitNo: "LD-2026-101" });

    expect(emp).toMatchObject({ staffCode: "CB2026015", workStatus: "pending", visaNo: "VN2026777" });
    expect(emp.orgUnitId).toBeUndefined();
    expect(db.findOrgUnit).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_06 Test_CreateEmployee_DonViKhongTonTai_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.31_06): giao diện chỉ cho chọn đơn vị có thật
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, nationalId: "001085012401",
      orgUnitId: "00000000-0000-4000-8000-000000000000" })).rejects.toThrow("Đơn vị không tồn tại");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  // Các ca dưới thiết kế theo đặc tả UC 1.31 (không có trong bộ ca hộp trắng).
  test("UT_UC1.31_07 Test_CreateEmployee_CCCDCoChuCai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.31_08
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, nationalId: "00108501239A", orgUnitId: "u-cntt" }),
      "đặc tả X4: CCCD chỉ gồm chữ số").rejects.toThrow("Số CCCD/CMND không hợp lệ");
  });

  test("UT_UC1.31_08 Test_CreateEmployee_HoTenCoChuSo_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.31_03
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, fullName: "Lê Hoàng Long 2", nationalId: CCCD_CHUAN, orgUnitId: "u-cntt" }),
      "đặc tả X1: họ tên chỉ được chứa chữ cái và khoảng trắng")
      .rejects.toThrow("Họ tên chỉ được chứa chữ cái và khoảng trắng");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_09 Test_CreateEmployee_EmailSaiDinhDang_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.31_12
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, email: "long.lh@", nationalId: CCCD_CHUAN, orgUnitId: "u-cntt" }),
      "đặc tả X5: email phải đúng dạng tên@tên-miền")
      .rejects.toThrow("Email không hợp lệ");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });
});

// ---------------------------------------------------------------- UC 1.33
describe("terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự", () => {
  test("UT_UC1.33_01 Test_TerminateEmployee_ConHopDongCoLyDoThanhLy_ThanhCong", async () => {
    // Dữ liệu: TC_UC1.33_12 (Lý do thanh lý T×500)
    givenEmployees(LONG);

    const res = await terminateEmployee(LONG.id, { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài",
      contractLiquidationReason: "T".repeat(500) });

    expect(res).toEqual({ message: "Đánh dấu thôi việc thành công" });
    expect(db.expireContracts).toHaveBeenCalledWith(LONG.id);
    // Đặc tả UC 1.33: lưu Ngày, Lý do thôi việc và Lý do thanh lý
    expect(db.updateEmployee, "đặc tả: lưu Lý do thôi việc và Lý do thanh lý").toHaveBeenCalledWith(LONG.id, expect.objectContaining({
      workStatus: "terminated", terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "T".repeat(500) }));
  });

  test("UT_UC1.33_02 Test_TerminateEmployee_ChuaCoHopDong_ThanhCongKhongCanLyDoThanhLy", async () => {
    // Dữ liệu: TC_UC1.33_23
    givenEmployees(DUNG);

    const res = await terminateEmployee(DUNG.id, { terminatedOn: "2026-09-30", reason: "Không nhận việc" });

    expect(res).toEqual({ message: "Đánh dấu thôi việc thành công" });
    expect(db.updateEmployee).toHaveBeenCalledWith(DUNG.id, expect.objectContaining({ workStatus: "terminated", terminatedOn: "2026-09-30" }));
    // Đặc tả UC 1.33: HĐ ở trạng thái khác ("Chưa hợp đồng") giữ nguyên
    expect(db.expireContracts, "đặc tả: HĐ trạng thái khác giữ nguyên").not.toHaveBeenCalled();
  });

  test("UT_UC1.33_03 Test_TerminateEmployee_KhongTimThayHoSo_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.33_03): giao diện chỉ cho chọn hồ sơ đã có
    givenEmployees(...TAT_CA);

    await expect(terminateEmployee("00000000-0000-4000-8000-000000000000", { terminatedOn: "2026-09-30", reason: "Chuyển công tác theo nguyện vọng" }))
      .rejects.toThrow("Không tìm thấy hồ sơ nhân sự");
    expect(db.updateEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.33_04 Test_TerminateEmployee_DaThoiViec_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.33_01 (kèm dữ liệu chuẩn)
    givenEmployees(HOA);

    await expect(terminateEmployee(HOA.id, { terminatedOn: "2026-09-30", reason: "Chuyển công tác theo nguyện vọng" }))
      .rejects.toThrow("Nhân sự này đã được đánh dấu thôi việc trước đó.");
    expect(db.updateEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.33_05 Test_TerminateEmployee_DangGiuChucVu_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.33_08
    givenEmployees(AN);

    await expect(terminateEmployee(AN.id, { terminatedOn: "2026-09-30", reason: "Nghỉ hưu" }))
      .rejects.toThrow("Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc.");
    expect(db.updateEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.33_06 Test_TerminateEmployee_ConHopDongThieuLyDoThanhLy_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.33_09 (Lý do thanh lý để trống)
    givenEmployees(LONG);

    await expect(terminateEmployee(LONG.id, { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "" }))
      .rejects.toThrow("Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn.");
    expect(db.updateEmployee).not.toHaveBeenCalled();
  });
});
