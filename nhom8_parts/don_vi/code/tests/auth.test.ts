import { beforeEach, describe, expect, test, vi } from "vitest";
import { appointEmployee, createAccount, createEvaluation } from "../src/auth/auth.service";
import { db } from "../src/auth/db";
import { mailer } from "../src/auth/mailer";

vi.mock("../src/auth/db");
vi.mock("../src/auth/mailer");

const TODAY = "2026-10-09"; // ngày chạy mẫu 09/10/2026 của hộp đen, dạng ISO như ghi chú hộp trắng
const ACTOR = "tccb_user"; // tài khoản thao tác (Phòng TCCB)

beforeEach(() => {
  vi.resetAllMocks();
});

describe("createAccount – UC 1.5 Thêm mới tài khoản người dùng", () => {
  // "Dữ liệu chung" của bảng ca kiểm thử hộp đen UC 1.5
  const ACCOUNTS = [
    { id: "u-cb002", username: "cb002", email: "binh.tt@tlu.edu.vn" },
    { id: "u-cb004", username: "cb004", email: "dung.pt@tlu.edu.vn" }, // đã liên kết hồ sơ CB004
    { id: "u-cb016", username: "cb016", email: "hai.tm@tlu.edu.vn" }, // tồn tại độc lập, chưa liên kết CB016
  ];
  const PROFILES = [
    { id: "CB010", staffCode: "CB010", userId: null, workStatus: "working" }, // Đỗ Văn Long
    { id: "CB004", staffCode: "CB004", userId: "u-cb004", workStatus: "working" }, // Phạm Thị Dung
    { id: "CB2025108", staffCode: "CB2025108", userId: null, workStatus: "terminated" }, // Nguyễn Văn Nghỉ
    { id: "CB016", staffCode: "CB016", userId: null, workStatus: "working" }, // Trần Minh Hải
  ]; // không có CB998
  const ROLES = ["ADMIN", "TCCB", "TCKT", "EMPLOYEE"]; // "Cán bộ nhân sự" = EMPLOYEE; không có KHACH
  const STD = { email: "long.dv@tlu.edu.vn", employeeId: "CB010", roleCode: "EMPLOYEE" }; // Dữ liệu chuẩn
  // Chuỗi biên E(m) của hộp đen: dài 196 + m ký tự, phần tên 64 ký tự, mỗi nhãn tên miền <= 63 ký tự
  const E = (m: number) =>
    "long.dv" + "x".repeat(57) + "@" + "a".repeat(59) + "." + "b".repeat(59) + "." + "c".repeat(m) + ".tlu.edu.vn";

  function givenAccountData(mailSent = true) {
    vi.mocked(db.findUserByEmail).mockImplementation(async (email) => ACCOUNTS.find((a) => a.email === email));
    vi.mocked(db.findEmployee).mockImplementation(async (id) => PROFILES.find((p) => p.id === id));
    vi.mocked(db.findUserByUsername).mockImplementation(async (u) => ACCOUNTS.find((a) => a.username === u));
    vi.mocked(db.findRole).mockImplementation(async (code) => (ROLES.includes(code) ? { code } : undefined));
    vi.mocked(db.insertUser).mockResolvedValue({ id: "u-new" });
    vi.mocked(mailer.sendTempPassword).mockResolvedValue(mailSent);
  }

  function expectNoAccountSaved() {
    expect(db.insertUser).not.toHaveBeenCalled();
    expect(db.linkEmployee).not.toHaveBeenCalled();
    expect(db.insertAuditLog).not.toHaveBeenCalled();
    expect(mailer.sendTempPassword).not.toHaveBeenCalled();
  }

  test("UT_UC1.5_01 Test_CreateAccount_DuLieuHopLeCanChuanHoa_TaoTaiKhoanVaGuiMail", async () => {
    // Tc1 – Dữ liệu: TC_UC1.5_16
    givenAccountData();
    const res = await createAccount({ ...STD, email: "  Long.DV@TLU.edu.vn " });
    expect(res).toEqual({ username: "cb010", message: "Tạo tài khoản thành công" });
    expect(db.insertUser).toHaveBeenCalledWith("long.dv@tlu.edu.vn", "cb010", "CB010", { code: "EMPLOYEE" }, expect.any(String), "active");
    expect(db.linkEmployee).toHaveBeenCalledWith("CB010", "u-new");
    expect(db.insertAuditLog).toHaveBeenCalledWith("u-new", "CREATE");
    const tempPassword = vi.mocked(db.insertUser).mock.calls[0][4];
    expect(mailer.sendTempPassword).toHaveBeenCalledWith("long.dv@tlu.edu.vn", tempPassword);
  });

  test("UT_UC1.5_02 Test_CreateAccount_EmailChiKhoangTrang_BaoLoi", async () => {
    // Tc2 – Dữ liệu: TC_UC1.5_17
    givenAccountData();
    await expect(createAccount({ ...STD, email: "   " })).rejects.toThrow("Vui lòng nhập Email");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_03 Test_CreateAccount_ChuaChonHoSo_BaoLoi", async () => {
    // Tc3 – Dữ liệu: TC_UC1.5_03
    givenAccountData();
    await expect(createAccount({ ...STD, employeeId: "" })).rejects.toThrow("Vui lòng chọn hồ sơ nhân sự");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_04 Test_CreateAccount_ChuaChonVaiTro_BaoLoi", async () => {
    // Tc4 – Dữ liệu: TC_UC1.5_04
    givenAccountData();
    await expect(createAccount({ ...STD, roleCode: "" })).rejects.toThrow("Vui lòng chọn vai trò");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_05 Test_CreateAccount_EmailThieuAcong_BaoLoi", async () => {
    // Tc5 – Dữ liệu: TC_UC1.5_05
    givenAccountData();
    await expect(createAccount({ ...STD, email: "long.dvtlu.edu.vn" })).rejects.toThrow("Email không đúng định dạng");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_06 Test_CreateAccount_EmailDai256KyTu_BaoLoi", async () => {
    // Tc6 – Dữ liệu: TC_UC1.5_07
    givenAccountData();
    expect(E(60)).toHaveLength(256);
    await expect(createAccount({ ...STD, email: E(60) })).rejects.toThrow("Email không được vượt quá 255 ký tự");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_07 Test_CreateAccount_EmailTrungKhacHoaThuong_BaoLoi", async () => {
    // Tc7 – Dữ liệu: TC_UC1.5_09
    givenAccountData();
    await expect(createAccount({ ...STD, email: "Binh.TT@tlu.edu.vn" })).rejects.toThrow("Email đã tồn tại");
    expect(db.findUserByEmail).toHaveBeenCalledWith("binh.tt@tlu.edu.vn");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_08 Test_CreateAccount_HoSoKhongTonTai_BaoLoi", async () => {
    // Tc8 – Dữ liệu: TC_UC1.5_10
    givenAccountData();
    await expect(createAccount({ ...STD, employeeId: "CB998" }))
      .rejects.toThrow("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_09 Test_CreateAccount_HoSoDaThoiViec_BaoLoi", async () => {
    // Tc9 – Dữ liệu: TC_UC1.5_21
    givenAccountData();
    await expect(createAccount({ ...STD, employeeId: "CB2025108" }))
      .rejects.toThrow("Không thể tạo tài khoản cho nhân sự đã thôi việc");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_10 Test_CreateAccount_MaCanBoTrungTenDangNhap_BaoLoi", async () => {
    // Tc10 – Dữ liệu: TC_UC1.5_22
    givenAccountData();
    await expect(createAccount({ ...STD, employeeId: "CB016" }))
      .rejects.toThrow("Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác");
    expect(db.findUserByUsername).toHaveBeenCalledWith("cb016");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_11 Test_CreateAccount_VaiTroKhongCoTrongHeThong_BaoLoi", async () => {
    // Tc11 – Dữ liệu bổ sung từ hộp trắng (vùng X3-N2 chỉ tạo được khi gọi API trực tiếp)
    givenAccountData();
    await expect(createAccount({ ...STD, roleCode: "KHACH" })).rejects.toThrow("Vai trò không hợp lệ");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_12 Test_CreateAccount_GuiMailThatBai_VanTaoTaiKhoan", async () => {
    // Tc12 – Dữ liệu: TC_UC1.5_12 (dịch vụ gửi thư lỗi)
    givenAccountData(false);
    const res = await createAccount(STD);
    expect(res).toEqual({
      username: "cb010",
      message: "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau.",
    });
    expect(db.linkEmployee).toHaveBeenCalledWith("CB010", "u-new");
    expect(db.insertAuditLog).toHaveBeenCalledWith("u-new", "CREATE");
  });

  test("UT_UC1.5_13 Test_CreateAccount_HoSoDaCoTaiKhoan_BaoLoi", async () => {
    // Tc13 – Dữ liệu: TC_UC1.5_11
    givenAccountData();
    await expect(createAccount({ ...STD, employeeId: "CB004" }))
      .rejects.toThrow("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác");
    expectNoAccountSaved();
  });
});

describe("createEvaluation – UC 1.6 Ghi nhận đánh giá cho nhân sự", () => {
  // "Dữ liệu chung" của bảng ca kiểm thử hộp đen UC 1.6
  const EMPLOYEES = [
    { id: "CB2026001", workStatus: "working", hiredOn: "2020-09-01" },
    { id: "CB2026002", workStatus: "working", hiredOn: "2018-09-01" },
    { id: "CB2025108", workStatus: "terminated", hiredOn: "2015-09-01" },
  ]; // không có CB999999
  const EVALUATIONS = [
    { empId: "CB2026001", decisionNo: "099/QĐ-KT-2026", year: "2026" },
    { empId: "CB2026001", decisionNo: "010/QĐ-KT-2025", year: "2025" },
    { empId: "CB2026002", decisionNo: "200/QĐ-KT-2026", year: "2026" },
  ];
  const STD_REWARD = { // Bộ chuẩn Khen thưởng
    evalType: "REWARD",
    rewardType: "Khen thưởng vật chất",
    rewardName: "T".repeat(128),
    decisionOn: "2026-05-15",
    decisionNo: "1020/QĐ-ĐHTL-TCCB-KT-2026",
    content: "Hoàn thành xuất sắc nhiệm vụ năm học",
    rewardAmount: "1500000.50",
    showToEmployee: true,
    showToFinance: true,
  };
  const STD_DISCIPLINE = { // Bộ chuẩn Kỷ luật
    evalType: "DISCIPLINE",
    disciplineType: "Kỷ luật hành chính",
    disciplineName: "Vi phạm quy chế",
    decisionOn: "2026-05-15",
    reason: "Đi muộn nhiều lần",
    actionForm: "Khiển trách",
    showToEmployee: true,
    showToFinance: true,
  };

  function givenEvaluationData() {
    vi.mocked(db.today).mockReturnValue(TODAY);
    vi.mocked(db.findEmployeeById).mockImplementation(async (id) => EMPLOYEES.find((e) => e.id === id));
    vi.mocked(db.findEvaluationByDecision).mockImplementation(async (empId, no, year) =>
      EVALUATIONS.find((e) => e.empId === empId && e.decisionNo === no && e.year === year),
    );
    vi.mocked(db.insertEvaluation).mockResolvedValue({ id: "ev-new" });
  }

  function expectNoEvaluationSaved() {
    expect(db.insertEvaluation).not.toHaveBeenCalled();
    expect(db.insertAuditLog).not.toHaveBeenCalled();
  }

  test("UT_UC1.6_01 Test_CreateEvaluation_KhenThuongHopLe_LuuVaGhiLichSu", async () => {
    // Tc1 – Dữ liệu: TC_UC1.6_23
    givenEvaluationData();
    const res = await createEvaluation("CB2026001", STD_REWARD, ACTOR);
    expect(res).toEqual({ id: "ev-new", evalType: "REWARD", message: "Ghi nhận khen thưởng thành công" });
    expect(db.findEvaluationByDecision).toHaveBeenCalledWith("CB2026001", "1020/QĐ-ĐHTL-TCCB-KT-2026", "2026");
    expect(db.insertEvaluation).toHaveBeenCalledWith("CB2026001", STD_REWARD, true, true);
    expect(db.insertAuditLog).toHaveBeenCalledWith(ACTOR, "CREATE", "ev-new");
  });

  test("UT_UC1.6_02 Test_CreateEvaluation_KyLuatHopLeTatHienThi_LuuVaGhiLichSu", async () => {
    // Tc2 – Dữ liệu: TC_UC1.6_14
    givenEvaluationData();
    const data = { ...STD_DISCIPLINE, showToEmployee: false, showToFinance: false };
    const res = await createEvaluation("CB2026001", data, ACTOR);
    expect(res).toEqual({ id: "ev-new", evalType: "DISCIPLINE", message: "Ghi nhận kỷ luật thành công" });
    expect(db.findEvaluationByDecision).not.toHaveBeenCalled();
    expect(db.insertEvaluation).toHaveBeenCalledWith("CB2026001", data, false, false);
    expect(db.insertAuditLog).toHaveBeenCalledWith(ACTOR, "CREATE", "ev-new");
  });

  test("UT_UC1.6_03 Test_CreateEvaluation_MaNhanSuTrong_BaoLoi", async () => {
    // Tc3 – Dữ liệu: TC_UC1.6_01
    givenEvaluationData();
    await expect(createEvaluation("", STD_REWARD, ACTOR)).rejects.toThrow("Vui lòng nhập mã nhân sự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_04 Test_CreateEvaluation_NhanSuKhongTonTai_BaoLoi", async () => {
    // Tc4 – Dữ liệu: TC_UC1.6_02
    givenEvaluationData();
    await expect(createEvaluation("CB999999", STD_REWARD, ACTOR)).rejects.toThrow("Không tìm thấy nhân sự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_05 Test_CreateEvaluation_NhanSuDaThoiViec_BaoLoi", async () => {
    // Tc5 – Dữ liệu: TC_UC1.6_03
    givenEvaluationData();
    await expect(createEvaluation("CB2025108", STD_REWARD, ACTOR))
      .rejects.toThrow("Không thể ghi nhận đánh giá cho nhân sự đã thôi việc.");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_06 Test_CreateEvaluation_LoaiKhenThuongTrong_BaoLoi", async () => {
    // Tc6 – Dữ liệu: TC_UC1.6_15
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, rewardType: "" }, ACTOR))
      .rejects.toThrow("Loại khen thưởng không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_07 Test_CreateEvaluation_LoaiKhenThuong256KyTu_BaoLoi", async () => {
    // Tc7 – Dữ liệu bổ sung từ hộp trắng (đặc tả X7(3), hộp đen chưa có ca)
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, rewardType: "T".repeat(256) }, ACTOR))
      .rejects.toThrow("Loại khen thưởng không được vượt quá 255 ký tự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_08 Test_CreateEvaluation_NoiDungTrong_BaoLoi", async () => {
    // Tc8 – Dữ liệu: TC_UC1.6_16
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, content: "" }, ACTOR))
      .rejects.toThrow("Nội dung không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_09 Test_CreateEvaluation_TenKhenThuongTrong_BaoLoi", async () => {
    // Tc9 – Dữ liệu: TC_UC1.6_05
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, rewardName: "" }, ACTOR))
      .rejects.toThrow("Tên khen thưởng không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_10 Test_CreateEvaluation_TenKhenThuong256KyTu_BaoLoi", async () => {
    // Tc10 – Dữ liệu: TC_UC1.6_07
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, rewardName: "T".repeat(256) }, ACTOR))
      .rejects.toThrow("Tên đánh giá không được vượt quá 255 ký tự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_11 Test_CreateEvaluation_TenKyLuatTrong_BaoLoi", async () => {
    // Tc11 – Dữ liệu: TC_UC1.6_43
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_DISCIPLINE, disciplineName: "" }, ACTOR))
      .rejects.toThrow("Tên kỷ luật không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_12 Test_CreateEvaluation_TenKyLuat256KyTu_BaoLoi", async () => {
    // Tc12 – Dữ liệu bổ sung từ hộp trắng (đặc tả X3(2), hộp đen chỉ có ca max+ ở nhánh Khen thưởng)
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_DISCIPLINE, disciplineName: "T".repeat(256) }, ACTOR))
      .rejects.toThrow("Tên đánh giá không được vượt quá 255 ký tự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_13 Test_CreateEvaluation_NgayQuyetDinhTrong_BaoLoi", async () => {
    // Tc13 – Dữ liệu: TC_UC1.6_08
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, decisionOn: "" }, ACTOR))
      .rejects.toThrow("Ngày quyết định không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_14 Test_CreateEvaluation_NgayQuyetDinhKhongCoThat_BaoLoi", async () => {
    // Tc14 – Dữ liệu: TC_UC1.6_09 (31/02/2026)
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, decisionOn: "2026-02-31" }, ACTOR))
      .rejects.toThrow("Ngày quyết định không hợp lệ");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_15 Test_CreateEvaluation_NgayQDTruocNgayTuyenDung_BaoLoi", async () => {
    // Tc15 – Dữ liệu: TC_UC1.6_10 (31/08/2020, tuyển dụng 01/09/2020)
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, decisionOn: "2020-08-31" }, ACTOR))
      .rejects.toThrow("Ngày quyết định không được trước ngày tuyển dụng của nhân sự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_16 Test_CreateEvaluation_NgayQDSauHomNay_BaoLoi", async () => {
    // Tc16 – Dữ liệu: TC_UC1.6_11 (10/10/2026, hôm nay 09/10/2026)
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, decisionOn: "2026-10-10" }, ACTOR))
      .rejects.toThrow("Ngày quyết định không được sau ngày hiện tại");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_17 Test_CreateEvaluation_SoQDChiKhoangTrang_BaoLoi", async () => {
    // Tc17 – Dữ liệu: TC_UC1.6_51
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, decisionNo: "   " }, ACTOR))
      .rejects.toThrow("Số quyết định không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_18 Test_CreateEvaluation_SoQD51KyTu_BaoLoi", async () => {
    // Tc18 – Dữ liệu: TC_UC1.6_18
    givenEvaluationData();
    const decisionNo = "1020/QĐ-ĐHTL-TCCB-KT-2026" + "X".repeat(26);
    expect(decisionNo).toHaveLength(51);
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, decisionNo }, ACTOR))
      .rejects.toThrow("Số quyết định không được vượt quá 50 ký tự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_19 Test_CreateEvaluation_TienThuong3ChuSoThapPhan_BaoLoi", async () => {
    // Tc19 – Dữ liệu: TC_UC1.6_19
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, rewardAmount: "1000.123" }, ACTOR))
      .rejects.toThrow("Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_20 Test_CreateEvaluation_TinhThanCoTienLonHon0_BaoLoi", async () => {
    // Tc20 – Dữ liệu: TC_UC1.6_21
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, rewardType: "Khen thưởng tinh thần", rewardAmount: "500000" }, ACTOR))
      .rejects.toThrow("Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_21 Test_CreateEvaluation_TrungSoQDCungNam_BaoLoi", async () => {
    // Tc21 – Dữ liệu: TC_UC1.6_22
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, decisionNo: "099/QĐ-KT-2026" }, ACTOR))
      .rejects.toThrow('Số quyết định "099/QĐ-KT-2026" đã tồn tại trong năm 2026. Vui lòng sử dụng số quyết định khác.');
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_22 Test_CreateEvaluation_LoaiKyLuatTrong_BaoLoi", async () => {
    // Tc22 – Dữ liệu: TC_UC1.6_45
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_DISCIPLINE, disciplineType: "" }, ACTOR))
      .rejects.toThrow("Loại kỷ luật không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_23 Test_CreateEvaluation_LoaiKyLuat256KyTu_BaoLoi", async () => {
    // Tc23 – Dữ liệu bổ sung từ hộp trắng (đặc tả X7(3), hộp đen chưa có ca)
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_DISCIPLINE, disciplineType: "T".repeat(256) }, ACTOR))
      .rejects.toThrow("Loại kỷ luật không được vượt quá 255 ký tự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_24 Test_CreateEvaluation_LyDoTrong_BaoLoi", async () => {
    // Tc24 – Dữ liệu: TC_UC1.6_12
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_DISCIPLINE, reason: "" }, ACTOR))
      .rejects.toThrow("Lý do không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_25 Test_CreateEvaluation_HinhThucXuLyTrong_BaoLoi", async () => {
    // Tc25 – Dữ liệu: TC_UC1.6_13
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_DISCIPLINE, actionForm: "" }, ACTOR))
      .rejects.toThrow("Hình thức xử lý không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_26 Test_CreateEvaluation_HinhThucXuLy256KyTu_BaoLoi", async () => {
    // Tc26 – Dữ liệu: TC_UC1.6_46
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_DISCIPLINE, actionForm: "H".repeat(256) }, ACTOR))
      .rejects.toThrow("Hình thức xử lý không được vượt quá 255 ký tự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_27 Test_CreateEvaluation_KhongNhapTienThuong_LuuThanhCong", async () => {
    // Tc27 – Dữ liệu: TC_UC1.6_38
    givenEvaluationData();
    const data = { ...STD_REWARD, rewardAmount: "" };
    const res = await createEvaluation("CB2026001", data, ACTOR);
    expect(res.message).toBe("Ghi nhận khen thưởng thành công");
    expect(db.insertEvaluation).toHaveBeenCalledWith("CB2026001", data, true, true);
  });

  test("UT_UC1.6_28 Test_CreateEvaluation_TinhThanTienBang0_LuuThanhCong", async () => {
    // Tc28 – Dữ liệu: TC_UC1.6_56
    givenEvaluationData();
    const data = { ...STD_REWARD, rewardType: "Khen thưởng tinh thần", rewardAmount: "0" };
    const res = await createEvaluation("CB2026001", data, ACTOR);
    expect(res.message).toBe("Ghi nhận khen thưởng thành công");
    expect(db.insertEvaluation).toHaveBeenCalledWith("CB2026001", data, true, true);
  });

  test("UT_UC1.6_29 Test_CreateEvaluation_TrungSoQDKhongNhapTien_BaoLoi", async () => {
    // DF28 – Dữ liệu: Số QĐ của TC_UC1.6_22 + tiền thưởng trống của TC_UC1.6_38
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, decisionNo: "099/QĐ-KT-2026", rewardAmount: "" }, ACTOR))
      .rejects.toThrow('Số quyết định "099/QĐ-KT-2026" đã tồn tại trong năm 2026. Vui lòng sử dụng số quyết định khác.');
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_30 Test_CreateEvaluation_KyLuatNgayTruocTuyenDung_BaoLoi", async () => {
    // DF29 – Dữ liệu: bộ chuẩn Kỷ luật + Ngày QĐ của TC_UC1.6_10
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_DISCIPLINE, decisionOn: "2020-08-31" }, ACTOR))
      .rejects.toThrow("Ngày quyết định không được trước ngày tuyển dụng của nhân sự");
    expectNoEvaluationSaved();
  });
});

describe("appointEmployee – UC 1.7 Bổ nhiệm và điều chuyển nhân sự", () => {
  // "Dữ liệu chung" của bảng ca kiểm thử hộp đen UC 1.7
  const UNITS = [
    { id: "KHOA_CNTT", status: "active", establishedOn: "2000-09-01" }, // chưa có Trưởng khoa
    { id: "KHOA_CO_KHI", status: "active", establishedOn: "2005-09-01" }, // đã có Trưởng khoa
    { id: "PHONG_TB", status: "active", establishedOn: "2010-01-01" }, // Phòng Thiết bị
    { id: "DON_VI_MOI", status: "active", establishedOn: "2026-10-15" },
    { id: "TT_TIN_HOC", status: "dissolved", establishedOn: "2002-09-01" }, // Trung tâm Tin học – giải thể
  ]; // không có u-404
  const STAFF = [
    { id: "CB2026010", workStatus: "pending", contractStatus: "valid", contractExpiredOn: "2027-12-31" },
    { id: "CB2026012", workStatus: "pending", contractStatus: "renewal_wait", contractExpiredOn: "2026-10-31" },
    { id: "CB2026011", workStatus: "working", contractStatus: "valid", contractExpiredOn: "2027-12-31" },
    { id: "CB2026013", workStatus: "pending", contractStatus: "valid", contractExpiredOn: "2027-12-31" },
    { id: "CB2026001", workStatus: "working", contractStatus: "valid", contractExpiredOn: "2028-08-31" },
    { id: "CB2026015", workStatus: "pending", contractStatus: "no_contract", contractExpiredOn: null },
    { id: "CB2025108", workStatus: "terminated", contractStatus: "expired", contractExpiredOn: "2025-08-31" },
  ]; // không có CB999999
  const OPEN_ASSIGNMENTS: Record<string, string[]> = {
    CB2026011: ["PHONG_TB"],
    CB2026013: ["PHONG_TB"],
    CB2026001: ["KHOA_CNTT"],
  };
  const STD = { mode: "PENDING", sourceOrgUnitId: "", employeeId: "CB2026010", positionTitle: "Không chức vụ", startedOn: "2027-05-20" }; // Bộ chuẩn (đơn vị đích Khoa CNTT)
  const STD_TRANSFER = { mode: "TRANSFER", sourceOrgUnitId: "PHONG_TB", employeeId: "CB2026011", positionTitle: "Giảng viên", startedOn: "2026-10-15" }; // Bộ chuẩn Điều chuyển

  function givenAssignmentData() {
    vi.mocked(db.today).mockReturnValue(TODAY);
    vi.mocked(db.findOrgUnit).mockImplementation(async (id) => UNITS.find((u) => u.id === id));
    vi.mocked(db.findEmployeeById).mockImplementation(async (id) => STAFF.find((s) => s.id === id));
    vi.mocked(db.findActiveAssignments).mockImplementation(async (empId) =>
      (OPEN_ASSIGNMENTS[empId] ?? []).map((orgUnitId) => ({ orgUnitId })),
    );
    vi.mocked(db.hasActiveLeader).mockImplementation(async (orgId, title) => orgId === "KHOA_CO_KHI" && title === "Trưởng khoa");
    vi.mocked(db.insertAssignment).mockResolvedValue({ id: "as-new" });
  }

  function expectNoAssignmentSaved() {
    expect(db.endAssignment).not.toHaveBeenCalled();
    expect(db.insertAssignment).not.toHaveBeenCalled();
    expect(db.updateEmployeeUnit).not.toHaveBeenCalled();
  }

  test("UT_UC1.7_01 Test_AppointEmployee_BoNhiemChoXetHopLe_ThanhCong", async () => {
    // Tc1 – Dữ liệu: TC_UC1.7_17
    givenAssignmentData();
    const res = await appointEmployee("KHOA_CNTT", STD, ACTOR);
    expect(res).toEqual({ id: "as-new", message: "Bổ nhiệm thành công" });
    expect(db.endAssignment).not.toHaveBeenCalled();
    expect(db.insertAssignment).toHaveBeenCalledWith("KHOA_CNTT", STD, ACTOR);
    expect(db.updateEmployeeUnit).toHaveBeenCalledWith("CB2026010", "KHOA_CNTT", "Không chức vụ", "working");
  });

  test("UT_UC1.7_02 Test_AppointEmployee_DieuChuyenHopLe_DongBoNhiemCu", async () => {
    // Tc2 – Dữ liệu: TC_UC1.7_23
    givenAssignmentData();
    const res = await appointEmployee("KHOA_CNTT", STD_TRANSFER, ACTOR);
    expect(res).toEqual({ id: "as-new", message: "Bổ nhiệm thành công" });
    expect(db.endAssignment).toHaveBeenCalledWith("CB2026011", "PHONG_TB", "2026-10-15");
    expect(db.updateEmployeeUnit).toHaveBeenCalledWith("CB2026011", "KHOA_CNTT", "Giảng viên", "working");
  });

  test("UT_UC1.7_03 Test_AppointEmployee_DonViDichDaGiaiThe_BaoLoi", async () => {
    // Tc3 – Dữ liệu: TC_UC1.7_01
    givenAssignmentData();
    await expect(appointEmployee("TT_TIN_HOC", STD, ACTOR))
      .rejects.toThrow("Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_04 Test_AppointEmployee_DieuChuyenChuaChonNguon_BaoLoi", async () => {
    // Tc4 – Dữ liệu: TC_UC1.7_04
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, mode: "TRANSFER", sourceOrgUnitId: "", employeeId: "" }, ACTOR))
      .rejects.toThrow("Vui lòng chọn đơn vị nguồn để điều chuyển");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_05 Test_AppointEmployee_DonViNguonDaGiaiThe_BaoLoi", async () => {
    // Tc5 – Dữ liệu: TC_UC1.7_25
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, sourceOrgUnitId: "TT_TIN_HOC" }, ACTOR))
      .rejects.toThrow("Vui lòng chọn đơn vị nguồn để điều chuyển");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_06 Test_AppointEmployee_NguonTrungDich_BaoLoi", async () => {
    // Tc6 – Dữ liệu: TC_UC1.7_05
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, sourceOrgUnitId: "KHOA_CNTT", employeeId: "CB2026001" }, ACTOR))
      .rejects.toThrow("Đơn vị nguồn không được trùng đơn vị đích");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_07 Test_AppointEmployee_ChuaChonNhanSu_BaoLoi", async () => {
    // Tc7 – Dữ liệu: TC_UC1.7_06
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, employeeId: "" }, ACTOR))
      .rejects.toThrow("Vui lòng nhập đầy đủ thông tin");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_08 Test_AppointEmployee_NgayBatDauKhongCoThat_BaoLoi", async () => {
    // Tc8 – Dữ liệu: TC_UC1.7_08 (31/11/2026)
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, startedOn: "2026-11-31" }, ACTOR))
      .rejects.toThrow("Ngày bắt đầu không hợp lệ");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_09 Test_AppointEmployee_NgayBatDauQuaKhu_BaoLoi", async () => {
    // Tc9 – Dữ liệu: TC_UC1.7_09 (08/10/2026, hôm nay 09/10/2026)
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, startedOn: "2026-10-08" }, ACTOR))
      .rejects.toThrow("Ngày bắt đầu không được ở trong quá khứ");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_10 Test_AppointEmployee_NhanSuDaThoiViec_BaoLoi", async () => {
    // Tc10 – Dữ liệu: TC_UC1.7_10
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, employeeId: "CB2025108" }, ACTOR))
      .rejects.toThrow("Nhân sự đã thôi việc, không thể bổ nhiệm");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_11 Test_AppointEmployee_ChuaCoHopDongHopLe_BaoLoi", async () => {
    // Tc11 – Dữ liệu: TC_UC1.7_11
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, employeeId: "CB2026015" }, ACTOR))
      .rejects.toThrow("Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_12 Test_AppointEmployee_DaBoNhiemTaiDonViDich_BaoLoi", async () => {
    // Tc12 – Dữ liệu: TC_UC1.7_12
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, employeeId: "CB2026001" }, ACTOR))
      .rejects.toThrow("Nhân sự đã được bổ nhiệm tại đơn vị này");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_13 Test_AppointEmployee_DieuChuyenSaiDonViNguon_BaoLoi", async () => {
    // Tc13 – Dữ liệu: TC_UC1.7_24
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, sourceOrgUnitId: "KHOA_CO_KHI" }, ACTOR))
      .rejects.toThrow("Nhân sự không đang công tác tại đơn vị nguồn đã chọn");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_14 Test_AppointEmployee_DangCongTacChonChoXet_BaoLoi", async () => {
    // Tc14 – Dữ liệu: TC_UC1.7_13
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, employeeId: "CB2026011" }, ACTOR))
      .rejects.toThrow("Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_15 Test_AppointEmployee_TruocNgayThanhLapDonVi_BaoLoi", async () => {
    // Tc15 – Dữ liệu: TC_UC1.7_27 (14/10/2026, Đơn vị mới thành lập 15/10/2026)
    givenAssignmentData();
    await expect(appointEmployee("DON_VI_MOI", { ...STD, startedOn: "2026-10-14" }, ACTOR))
      .rejects.toThrow("Ngày bắt đầu không được trước ngày thành lập đơn vị");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_16 Test_AppointEmployee_SauNgayHetHanHopDong_BaoLoi", async () => {
    // Tc16 – Dữ liệu: TC_UC1.7_15 (01/01/2028, HĐ hết hạn 31/12/2027)
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, startedOn: "2028-01-01" }, ACTOR))
      .rejects.toThrow("Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_17 Test_AppointEmployee_DonViDaCoTruongKhoa_BaoLoi", async () => {
    // Tc17 – Dữ liệu: TC_UC1.7_16
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CO_KHI", { ...STD, positionTitle: "Trưởng khoa" }, ACTOR))
      .rejects.toThrow("Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_18 Test_AppointEmployee_HDChoGiaHanLamTruongKhoa_ThanhCong", async () => {
    // Tc18 – Dữ liệu: TC_UC1.7_22
    givenAssignmentData();
    const data = { ...STD, employeeId: "CB2026012", positionTitle: "Trưởng khoa", startedOn: "2026-10-15" };
    const res = await appointEmployee("KHOA_CNTT", data, ACTOR);
    expect(res).toEqual({ id: "as-new", message: "Bổ nhiệm thành công" });
    expect(db.hasActiveLeader).toHaveBeenCalledWith("KHOA_CNTT", "Trưởng khoa");
    expect(db.updateEmployeeUnit).toHaveBeenCalledWith("CB2026012", "KHOA_CNTT", "Trưởng khoa", "working");
  });

  test("UT_UC1.7_19 Test_AppointEmployee_DonViDichKhongTonTai_BaoLoi", async () => {
    // Tc19 – Dữ liệu bổ sung từ hộp trắng (mã đơn vị không có trong CSDL, chỉ tạo được khi gọi API)
    givenAssignmentData();
    await expect(appointEmployee("u-404", STD, ACTOR))
      .rejects.toThrow("Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_20 Test_AppointEmployee_DonViNguonKhongTonTai_BaoLoi", async () => {
    // Tc20 – Dữ liệu bổ sung từ hộp trắng (mã đơn vị nguồn không có trong CSDL)
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, sourceOrgUnitId: "u-404" }, ACTOR))
      .rejects.toThrow("Vui lòng chọn đơn vị nguồn để điều chuyển");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_21 Test_AppointEmployee_NgayBatDauTrong_BaoLoi", async () => {
    // Tc21 – Dữ liệu: TC_UC1.7_07
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, startedOn: "" }, ACTOR))
      .rejects.toThrow("Vui lòng nhập đầy đủ thông tin");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_22 Test_AppointEmployee_NhanSuKhongTonTai_BaoLoi", async () => {
    // Tc22 – Dữ liệu bổ sung từ hộp trắng (mã nhân sự không có trong CSDL, chỉ tạo được khi gọi API)
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, employeeId: "CB999999" }, ACTOR))
      .rejects.toThrow("Nhân sự đã thôi việc, không thể bổ nhiệm");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_23 Test_AppointEmployee_HDChoGiaHanKhongChucVu_ThanhCong", async () => {
    // Tc23 – Dữ liệu: nhân sự CB2026012 của TC_UC1.7_22, chức vụ và ngày theo hộp trắng
    givenAssignmentData();
    const res = await appointEmployee("KHOA_CNTT", { ...STD, employeeId: "CB2026012", startedOn: "2026-10-20" }, ACTOR);
    expect(res).toEqual({ id: "as-new", message: "Bổ nhiệm thành công" });
    expect(db.hasActiveLeader).not.toHaveBeenCalled();
    expect(db.endAssignment).not.toHaveBeenCalled();
  });

  test("UT_UC1.7_24 Test_AppointEmployee_ChoXetConBoNhiemMo_BaoLoi", async () => {
    // Tc24 – Dữ liệu: TC_UC1.7_26
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, employeeId: "CB2026013" }, ACTOR))
      .rejects.toThrow("Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_25 Test_AppointEmployee_DieuChuyenChuaChonNhanSu_BaoLoi", async () => {
    // DF19 – Dữ liệu: bộ chuẩn Điều chuyển (TC_UC1.7_23) + Nhân sự trống (TC_UC1.7_06)
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, employeeId: "" }, ACTOR))
      .rejects.toThrow("Vui lòng nhập đầy đủ thông tin");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_26 Test_AppointEmployee_DieuChuyenNgayKhongCoThat_BaoLoi", async () => {
    // DF20 – Dữ liệu: bộ chuẩn Điều chuyển + Ngày bắt đầu của TC_UC1.7_08
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, startedOn: "2026-11-31" }, ACTOR))
      .rejects.toThrow("Ngày bắt đầu không hợp lệ");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_27 Test_AppointEmployee_DieuChuyenNgayQuaKhu_BaoLoi", async () => {
    // DF21 – Dữ liệu: bộ chuẩn Điều chuyển + Ngày bắt đầu của TC_UC1.7_09
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, startedOn: "2026-10-08" }, ACTOR))
      .rejects.toThrow("Ngày bắt đầu không được ở trong quá khứ");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_28 Test_AppointEmployee_DieuChuyenDaODonViDich_BaoLoi", async () => {
    // DF22 – Dữ liệu: bộ chuẩn Điều chuyển + Nhân sự của TC_UC1.7_12
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, employeeId: "CB2026001" }, ACTOR))
      .rejects.toThrow("Nhân sự đã được bổ nhiệm tại đơn vị này");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_29 Test_AppointEmployee_DieuChuyenTruocNgayThanhLap_BaoLoi", async () => {
    // DF23 – Dữ liệu: bộ chuẩn Điều chuyển + Đơn vị đích, Ngày bắt đầu của TC_UC1.7_27
    givenAssignmentData();
    await expect(appointEmployee("DON_VI_MOI", { ...STD_TRANSFER, startedOn: "2026-10-14" }, ACTOR))
      .rejects.toThrow("Ngày bắt đầu không được trước ngày thành lập đơn vị");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_30 Test_AppointEmployee_DieuChuyenSauHetHanHopDong_BaoLoi", async () => {
    // DF24 – Dữ liệu: bộ chuẩn Điều chuyển + Ngày bắt đầu của TC_UC1.7_15
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, startedOn: "2028-01-01" }, ACTOR))
      .rejects.toThrow("Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_31 Test_AppointEmployee_DieuChuyenLamTruongKhoa_ThanhCong", async () => {
    // DF25 – Dữ liệu: bộ chuẩn Điều chuyển + Chức vụ "Trưởng khoa" của TC_UC1.7_22
    givenAssignmentData();
    const res = await appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, positionTitle: "Trưởng khoa" }, ACTOR);
    expect(res).toEqual({ id: "as-new", message: "Bổ nhiệm thành công" });
    expect(db.hasActiveLeader).toHaveBeenCalledWith("KHOA_CNTT", "Trưởng khoa");
    expect(db.endAssignment).toHaveBeenCalledWith("CB2026011", "PHONG_TB", "2026-10-15");
    expect(db.updateEmployeeUnit).toHaveBeenCalledWith("CB2026011", "KHOA_CNTT", "Trưởng khoa", "working");
  });
});
