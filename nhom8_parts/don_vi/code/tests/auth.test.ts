import { beforeEach, describe, expect, test, vi } from "vitest";
import { changePassword, createAccount, setStatus } from "../src/auth/auth.service";
import { db } from "../src/auth/db";

// Stub cho lớp DataAccess: mọi hàm db.xxx() thành vi.fn(), mỗi ca tự quy định giá trị trả về.
vi.mock("../src/auth/db");

// Dữ liệu mẫu lấy từ "Dữ liệu chung" của bảng ca kiểm thử hộp đen UC 1.3, 1.5, 1.7.
const CB004 = "u-cb004";
const MK_HIEN_TAI = "Canbo@2026";
const MK_MOI = "Abc@1234567890"; // Mật khẩu mới chuẩn (14 ký tự) của UC 1.3
const ADMIN = { id: "u-cb001", status: "active" }; // cb001 (hồ sơ CB001) – Quản trị viên đang đăng nhập
const TK_CB002 = { id: "u-cb002", email: "binh.tt@tlu.edu.vn", status: "active" };
const CB004_ACTIVE = { id: CB004, status: "active" };
const CB004_LOCKED = { id: CB004, status: "locked" };
const CB005_LOCKED = { id: "u-cb005", status: "locked" };
const HS_CB010 = { id: "e-cb010", staffCode: "CB010", userId: null }; // CB010 - Đỗ Văn Long, chưa có tài khoản
const HS_CB004 = { id: "e-cb004", staffCode: "CB004", userId: CB004 }; // CB004 - Phạm Thị Dung, đã có tài khoản cb004
const ROLES = ["ADMIN", "TCCB", "TCKT", "EMPLOYEE"]; // 4 vai trò; EMPLOYEE = Cán bộ nhân sự

// checkPassword(userId, pw) đúng khi pw là mật khẩu đang lưu của cb004.
function givenCurrentPassword(pw) {
  vi.mocked(db.checkPassword).mockImplementation(async (_, input) => input === pw);
}

// "CSDL giả" cho UC 1.5: email đã dùng, các hồ sơ nhân sự, các vai trò có trong hệ thống.
function givenAccountData() {
  vi.mocked(db.findUserByEmail).mockImplementation(async (email) => (email === TK_CB002.email ? TK_CB002 : undefined));
  vi.mocked(db.findEmployee).mockImplementation(async (id) => [HS_CB010, HS_CB004].find((e) => e.id === id));
  vi.mocked(db.findRole).mockImplementation(async (code) => (ROLES.includes(code) ? { code } : undefined));
  vi.mocked(db.insertUser).mockImplementation(async (_, emp) => ({ id: "u-new", username: emp.staffCode.toLowerCase() }));
}

function givenUser(user) {
  vi.mocked(db.findUser).mockImplementation(async (id) => (user && user.id === id ? user : undefined));
}

beforeEach(() => {
  vi.resetAllMocks();
});

// ---------------------------------------------------------------- UC 1.3
describe("changePassword – UC 1.3 Đổi mật khẩu", () => {
  test("UT_UC1.3_01 Test_ChangePassword_DuLieuHopLe_DoiThanhCong", async () => {
    // Dữ liệu: TC_UC1.3_12
    givenCurrentPassword(MK_HIEN_TAI);

    const res = await changePassword(CB004,
      { currentPassword: MK_HIEN_TAI, newPassword: MK_MOI, confirmPassword: MK_MOI });

    expect(res).toEqual({ message: "Đổi mật khẩu thành công" });
    expect(db.updatePassword).toHaveBeenCalledWith(CB004, MK_MOI);
  });

  test("UT_UC1.3_02 Test_ChangePassword_SaiMatKhauHienTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.3_01
    givenCurrentPassword(MK_HIEN_TAI);

    await expect(changePassword(CB004,
      { currentPassword: "Canbo@2025", newPassword: MK_MOI, confirmPassword: MK_MOI }))
      .rejects.toThrow("Mật khẩu hiện tại không đúng");
    expect(db.updatePassword).not.toHaveBeenCalled();
  });

  test("UT_UC1.3_03 Test_ChangePassword_MatKhauMoi7KyTu_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.3_04
    givenCurrentPassword(MK_HIEN_TAI);

    await expect(changePassword(CB004,
      { currentPassword: MK_HIEN_TAI, newPassword: "Abc@123", confirmPassword: "Abc@123" }))
      .rejects.toThrow("Mật khẩu mới phải dài 8–20 ký tự");
    expect(db.updatePassword).not.toHaveBeenCalled();
  });

  test("UT_UC1.3_04 Test_ChangePassword_MatKhauMoi21KyTu_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.3_05
    givenCurrentPassword(MK_HIEN_TAI);

    await expect(changePassword(CB004,
      { currentPassword: MK_HIEN_TAI, newPassword: "Abc@12345678901234567", confirmPassword: "Abc@12345678901234567" }))
      .rejects.toThrow("Mật khẩu mới phải dài 8–20 ký tự");
    expect(db.updatePassword).not.toHaveBeenCalled();
  });

  test("UT_UC1.3_05 Test_ChangePassword_XacNhanKhongKhop_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.3_07
    givenCurrentPassword(MK_HIEN_TAI);

    await expect(changePassword(CB004,
      { currentPassword: MK_HIEN_TAI, newPassword: MK_MOI, confirmPassword: "Abc@1234567891" }))
      .rejects.toThrow("Mật khẩu xác nhận không khớp");
    expect(db.updatePassword).not.toHaveBeenCalled();
  });

  test("UT_UC1.3_06 Test_ChangePassword_TrungMatKhauHienTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.3_10
    givenCurrentPassword(MK_HIEN_TAI);

    await expect(changePassword(CB004,
      { currentPassword: MK_HIEN_TAI, newPassword: MK_HIEN_TAI, confirmPassword: MK_HIEN_TAI }))
      .rejects.toThrow("Mật khẩu mới không được trùng với mật khẩu hiện tại");
    expect(db.updatePassword).not.toHaveBeenCalled();
  });

  // Ca dưới thiết kế theo đặc tả UC 1.3 (không có trong bộ ca hộp trắng).
  test("UT_UC1.3_07 Test_ChangePassword_KhongCoKyTuDacBiet_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.3_06
    givenCurrentPassword(MK_HIEN_TAI);

    await expect(changePassword(CB004,
      { currentPassword: MK_HIEN_TAI, newPassword: "Abcd12345", confirmPassword: "Abcd12345" }),
      "đặc tả X2: mật khẩu mới phải có ít nhất 1 ký tự đặc biệt")
      .rejects.toThrow("Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt");
  });
});

// ---------------------------------------------------------------- UC 1.5
describe("createAccount – UC 1.5 Thêm mới tài khoản người dùng", () => {
  test("UT_UC1.5_01 Test_CreateAccount_DuLieuHopLe_TaoVaLienKetHoSo", async () => {
    // Dữ liệu: TC_UC1.5_13
    givenAccountData();

    const res = await createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" });

    expect(res).toEqual({ username: "cb010", message: "Tạo tài khoản thành công" });
    expect(db.linkEmployee).toHaveBeenCalledWith(HS_CB010.id, "u-new");
  });

  test("UT_UC1.5_02 Test_CreateAccount_EmailDaTonTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.5_08
    givenAccountData();

    await expect(createAccount({ email: "binh.tt@tlu.edu.vn", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" }))
      .rejects.toThrow("Email đã tồn tại");
    expect(db.insertUser).not.toHaveBeenCalled();
  });

  test("UT_UC1.5_03 Test_CreateAccount_HoSoKhongTonTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.5_10
    givenAccountData();

    await expect(createAccount({ email: "long.dv@tlu.edu.vn", employeeId: "e-cb998", roleCode: "EMPLOYEE" }))
      .rejects.toThrow("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác");
    expect(db.insertUser).not.toHaveBeenCalled();
  });

  test("UT_UC1.5_04 Test_CreateAccount_HoSoDaCoTaiKhoan_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.5_11
    givenAccountData();

    await expect(createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_CB004.id, roleCode: "EMPLOYEE" }))
      .rejects.toThrow("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác");
    expect(db.insertUser).not.toHaveBeenCalled();
  });

  test("UT_UC1.5_05 Test_CreateAccount_VaiTroKhongHopLe_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.5_05): giao diện chỉ cho chọn 4 vai trò có sẵn
    givenAccountData();

    await expect(createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_CB010.id, roleCode: "KHACH" }))
      .rejects.toThrow("Vai trò không hợp lệ");
    expect(db.insertUser).not.toHaveBeenCalled();
  });

  test("UT_UC1.5_06 Test_CreateAccount_EmailKhacHoaThuong_VanBaoTrung", async () => {
    // Dữ liệu: TC_UC1.5_09
    givenAccountData();

    await expect(createAccount({ email: "Binh.TT@tlu.edu.vn", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" }))
      .rejects.toThrow("Email đã tồn tại");
    expect(db.findUserByEmail, "email phải được chuẩn hóa về chữ thường").toHaveBeenCalledWith("binh.tt@tlu.edu.vn");
    expect(db.linkEmployee).not.toHaveBeenCalled();
  });

  // Ca dưới thiết kế theo đặc tả UC 1.5 (không có trong bộ ca hộp trắng).
  test("UT_UC1.5_07 Test_CreateAccount_EmailSaiDinhDang_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.5_05
    givenAccountData();

    await expect(createAccount({ email: "long.dvtlu.edu.vn", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" }),
      "đặc tả X1: email phải có dạng tên@tên-miền").rejects.toThrow("Email không đúng định dạng");
  });
});

// ---------------------------------------------------------------- UC 1.7
describe("setStatus – UC 1.7 Thay đổi trạng thái tài khoản", () => {
  test("UT_UC1.7_01 Test_SetStatus_KhoaTaiKhoanDangHoatDong_XoaPhien", async () => {
    // Dữ liệu: TC_UC1.7_05
    givenUser(CB004_ACTIVE);

    const res = await setStatus(CB004_ACTIVE.id, "locked", ADMIN.id);

    expect(res).toEqual({ id: CB004_ACTIVE.id, status: "locked" });
    expect(db.updateStatus).toHaveBeenCalledWith(CB004_ACTIVE.id, "locked");
    expect(db.deleteSessions).toHaveBeenCalledWith(CB004_ACTIVE.id);
  });

  test("UT_UC1.7_02 Test_SetStatus_TuKhoaChinhMinh_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_01
    givenUser(ADMIN);

    await expect(setStatus(ADMIN.id, "locked", ADMIN.id)).rejects.toThrow("Không thể khóa tài khoản đang sử dụng");
    expect(db.findUser).not.toHaveBeenCalled();
  });

  test("UT_UC1.7_03 Test_SetStatus_KhongTimThayTaiKhoan_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.7_03): giao diện chỉ hiện tài khoản đã có
    givenUser(undefined);

    await expect(setStatus("00000000-0000-0000-0000-000000000000", "locked", ADMIN.id))
      .rejects.toThrow("Không tìm thấy tài khoản");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.7_04 Test_SetStatus_KhoaTaiKhoanDaBiKhoa_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_03
    givenUser(CB004_LOCKED);

    await expect(setStatus(CB004_LOCKED.id, "locked", ADMIN.id)).rejects.toThrow("Tài khoản đã ở trạng thái này");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.7_05 Test_SetStatus_MoKhoaTaiKhoan_KhongXoaPhien", async () => {
    // Dữ liệu: TC_UC1.7_06
    givenUser(CB005_LOCKED);

    const res = await setStatus(CB005_LOCKED.id, "active", ADMIN.id);

    expect(res).toEqual({ id: CB005_LOCKED.id, status: "active" });
    expect(db.updateStatus).toHaveBeenCalledWith(CB005_LOCKED.id, "active");
    expect(db.deleteSessions).not.toHaveBeenCalled();
  });

  test("UT_UC1.7_06 Test_SetStatus_MoKhoaChinhMinhDangHoatDong_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.7_06): dòng của tài khoản đang đăng nhập chỉ có "Khóa"
    givenUser(ADMIN);

    await expect(setStatus(ADMIN.id, "active", ADMIN.id)).rejects.toThrow("Tài khoản đã ở trạng thái này");
    expect(db.findUser).toHaveBeenCalledWith(ADMIN.id);
  });
});
