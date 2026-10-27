import { beforeEach, describe, expect, test, vi } from "vitest";
import { db } from "../src/employees/db";
import { createEmployee, searchEmployees, terminateEmployee } from "../src/employees/employees.service";

// Stub cho lớp DataAccess: mọi hàm db.xxx() thành vi.fn(), mỗi ca tự quy định giá trị trả về.
vi.mock("../src/employees/db");

const A = { id: "e-a", fullName: "Nguyễn Văn An", staffCode: "CB2026001" };
const B = { id: "e-b", fullName: "Phạm Thị Dung", staffCode: "CB2026002" };
const C = { id: "e-c", fullName: "Nguyễn Thị Hoa", staffCode: "CB2026003" };
const HO_SO_THEO_DON_VI = { "u-cntt": [A, B], "u-kt": [C], "u-mt": [] };

const HS_GOC = { fullName: "Lê Hoàng Long", dob: "1985-05-15", gender: "NAM", email: "long.lh@tlu.edu.vn", phone: "0987650001" };
const CCCD_DA_CO = "001085012399";

const LONG = { id: "e-long", workStatus: "working", contractStatus: "valid", isManager: false };
const DUNG = { id: "e-dung", workStatus: "pending", contractStatus: "none", isManager: false };
const HOA = { id: "e-hoa", workStatus: "terminated", contractStatus: "expired", isManager: false };
const AN = { id: "e-an", workStatus: "working", contractStatus: "valid", isManager: true };

function givenUnitEmployees() {
  vi.mocked(db.findEmployees).mockImplementation(async (unitId) => HO_SO_THEO_DON_VI[unitId] ?? []);
}

// n hồ sơ, tất cả mang họ Nguyễn (dùng cho kiểm thử vòng lặp).
function nguyenEmployees(n) {
  return Array.from({ length: n }, (_, i) => ({ id: `e-${i}`, fullName: `Nguyễn Văn ${i + 1}`, staffCode: `CB20260${10 + i}` }));
}

function givenEmployeeData({ cccdDaCo = [], maTiepTheo = "CB2026001" } = {}) {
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
    givenUnitEmployees();

    expect(await searchEmployees("Nguyễn", "u-kt")).toEqual({ total: 1, items: [C] });
  });

  test("UT_UC1.29_02 Test_SearchEmployees_TuKhoaRong_BaoLoi", async () => {
    givenUnitEmployees();

    await expect(searchEmployees("", "u-cntt")).rejects.toThrow("Vui lòng nhập từ khóa tìm kiếm");
    expect(db.findEmployees).not.toHaveBeenCalled();
  });

  test("UT_UC1.29_03 Test_SearchEmployees_DonViKhongCoHoSo_TraVeRong", async () => {
    givenUnitEmployees();

    expect(await searchEmployees("Nguyễn", "u-mt")).toEqual({ total: 0, items: [] });
  });

  test("UT_UC1.29_04 Test_SearchEmployees_KhongKhopTenVaMa_TraVeRong", async () => {
    givenUnitEmployees();

    expect(await searchEmployees("Trần", "u-kt")).toEqual({ total: 0, items: [] });
  });

  test("UT_UC1.29_05 Test_SearchEmployees_KhopMaCanBo_TraVe1HoSo", async () => {
    givenUnitEmployees();

    expect(await searchEmployees("CB2026003", "u-kt")).toEqual({ total: 1, items: [C] });
  });

  // Ca dưới thiết kế theo đặc tả UC 1.29 (không có trong bộ ca hộp trắng).
  test("UT_UC1.29_06 Test_SearchEmployees_TuKhoaChuThuong_VanTimThay", async () => {
    givenUnitEmployees();

    expect(await searchEmployees("nguyễn", "u-kt"), "đặc tả BR1: không phân biệt hoa thường")
      .toEqual({ total: 1, items: [C] });
  });

  // Kiểm thử vòng lặp for ở câu 5: số lần lặp = số hồ sơ của đơn vị, n = 5.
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
    givenEmployeeData();

    const emp = await createEmployee({ ...HS_GOC, nationalId: CCCD_DA_CO, orgUnitId: "u-cntt" });

    expect(emp).toMatchObject({ staffCode: "CB2026001", workStatus: "pending", orgUnitId: "u-cntt" });
  });

  test("UT_UC1.31_02 Test_CreateEmployee_ThieuCCCD_BaoLoi", async () => {
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC })).rejects.toThrow("Số CCCD/CMND không hợp lệ");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_03 Test_CreateEmployee_CCCD11ChuSo_BaoLoi", async () => {
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, nationalId: "00108501239" })).rejects.toThrow("Số CCCD/CMND không hợp lệ");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_04 Test_CreateEmployee_CCCDDaTonTai_BaoLoi", async () => {
    givenEmployeeData({ cccdDaCo: [CCCD_DA_CO] });

    await expect(createEmployee({ ...HS_GOC, email: "long.lh2@tlu.edu.vn", nationalId: CCCD_DA_CO }))
      .rejects.toThrow("Số CCCD/CMND đã tồn tại");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_05 Test_CreateEmployee_KhongChonDonVi_TaoThanhCong", async () => {
    givenEmployeeData({ cccdDaCo: [CCCD_DA_CO], maTiepTheo: "CB2026002" });

    const emp = await createEmployee({ ...HS_GOC, email: "long.lh5@tlu.edu.vn", nationalId: "001085012400" });

    expect(emp).toMatchObject({ staffCode: "CB2026002", workStatus: "pending" });
    expect(emp.orgUnitId).toBeUndefined();
    expect(db.findOrgUnit).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_06 Test_CreateEmployee_DonViKhongTonTai_BaoLoi", async () => {
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, email: "long.lh6@tlu.edu.vn", nationalId: "001085012401",
      orgUnitId: "00000000-0000-4000-8000-000000000000" })).rejects.toThrow("Đơn vị không tồn tại");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  // Ca dưới thiết kế theo đặc tả UC 1.31 (không có trong bộ ca hộp trắng).
  test("UT_UC1.31_07 Test_CreateEmployee_CCCDCoChuCai_BaoLoi", async () => {
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, nationalId: "00108501239A" }),
      "đặc tả BR2: CCCD chỉ gồm chữ số").rejects.toThrow("Số CCCD/CMND không hợp lệ");
  });
});

// ---------------------------------------------------------------- UC 1.33
describe("terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự", () => {
  test("UT_UC1.33_01 Test_TerminateEmployee_ConHopDongCoLyDoThanhLy_ThanhCong", async () => {
    givenEmployees(LONG);

    const res = await terminateEmployee(LONG.id, { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài",
      contractLiquidationReason: "Thỏa thuận chấm dứt HĐ trước hạn" });

    expect(res).toEqual({ message: "Đánh dấu thôi việc thành công" });
    expect(db.updateEmployee).toHaveBeenCalledWith(LONG.id, { workStatus: "terminated", terminatedOn: "2026-09-30" });
    expect(db.expireContracts).toHaveBeenCalledWith(LONG.id);
  });

  test("UT_UC1.33_02 Test_TerminateEmployee_ChuaCoHopDong_ThanhCongKhongCanLyDoThanhLy", async () => {
    givenEmployees(DUNG);

    const res = await terminateEmployee(DUNG.id, { terminatedOn: "2026-09-30", reason: "Không nhận việc" });

    expect(res).toEqual({ message: "Đánh dấu thôi việc thành công" });
    expect(db.updateEmployee).toHaveBeenCalledWith(DUNG.id, { workStatus: "terminated", terminatedOn: "2026-09-30" });
  });

  test("UT_UC1.33_03 Test_TerminateEmployee_KhongTimThayHoSo_BaoLoi", async () => {
    givenEmployees();

    await expect(terminateEmployee("00000000-0000-4000-8000-000000000000", { terminatedOn: "2026-09-30", reason: "Nghỉ" }))
      .rejects.toThrow("Không tìm thấy hồ sơ nhân sự");
    expect(db.updateEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.33_04 Test_TerminateEmployee_DaThoiViec_BaoLoi", async () => {
    givenEmployees(HOA);

    await expect(terminateEmployee(HOA.id, { terminatedOn: "2026-09-30", reason: "Nghỉ việc" }))
      .rejects.toThrow("Nhân sự này đã được đánh dấu thôi việc trước đó.");
    expect(db.updateEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.33_05 Test_TerminateEmployee_DangGiuChucVu_BaoLoi", async () => {
    givenEmployees(AN);

    await expect(terminateEmployee(AN.id, { terminatedOn: "2026-09-30", reason: "Nghỉ hưu" }))
      .rejects.toThrow("Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc.");
    expect(db.updateEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.33_06 Test_TerminateEmployee_ConHopDongThieuLyDoThanhLy_BaoLoi", async () => {
    givenEmployees(LONG);

    await expect(terminateEmployee(LONG.id, { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài" }))
      .rejects.toThrow("Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn.");
    expect(db.updateEmployee).not.toHaveBeenCalled();
  });
});
