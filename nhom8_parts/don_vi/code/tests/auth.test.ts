import { beforeEach, describe, expect, test, vi } from "vitest";
import { appointEmployee, createAccount, createEvaluation } from "../src/auth/auth.service";
import { db } from "../src/auth/db";

vi.mock("../src/auth/db");

// Dữ liệu mẫu lấy từ "Dữ liệu chung" của bảng ca kiểm thử hộp đen UC 1.5, 1.6, 1.7.
const TODAY = "2026-10-09";
const ACTOR = "u-tccb";
const TK_CB002 = { id: "u-cb002", email: "binh.tt@tlu.edu.vn", status: "active" };
const HS_CB010 = { id: "e-cb010", staffCode: "CB010", userId: null, workStatus: "pending", contractStatus: "valid", hiredOn: "2026-01-01" };
const HS_CB004 = { id: "e-cb004", staffCode: "CB004", userId: "u-cb004", workStatus: "working", contractStatus: "valid", hiredOn: "2020-09-01" };
const HS_CB016 = { id: "e-cb016", staffCode: "CB016", userId: null, workStatus: "working", contractStatus: "valid", hiredOn: "2024-01-01" };
const HS_CB001 = { id: "e-cb001", staffCode: "CB2026001", workStatus: "working", contractStatus: "valid", hiredOn: "2020-09-01" };
const HS_CB011 = { id: "e-cb011", staffCode: "CB2026011", workStatus: "working", contractStatus: "valid", hiredOn: "2021-01-01" };
const HS_CB012 = { id: "e-cb012", staffCode: "CB2026012", workStatus: "pending", contractStatus: "renewal_wait", hiredOn: "2024-11-01" };
const HS_CB015 = { id: "e-cb015", staffCode: "CB2026015", workStatus: "pending", contractStatus: "none", hiredOn: "2026-01-01" };
const HS_NGHI = { id: "e-cb108", staffCode: "CB2025108", userId: null, workStatus: "terminated", contractStatus: "expired", hiredOn: "2019-09-01" };
const ROLES = ["ADMIN", "TCCB", "TCKT", "EMPLOYEE"];

const KHOA_CNTT = { id: "org-cntt", status: "active", foundedOn: "2000-09-01" };
const KHOA_CO_KHI = { id: "org-ck", status: "active", foundedOn: "2000-09-01" };
const PHONG_TB = { id: "org-ptb", status: "active", foundedOn: "2005-01-01" };
const DON_VI_MOI = { id: "org-moi", status: "active", foundedOn: "2026-10-15" };
const TT_GIAI_THE = { id: "org-gt", status: "dissolved", foundedOn: "2000-09-01" };

const STD_REWARD = {
  evalType: "REWARD",
  rewardType: "Khen thưởng vật chất",
  rewardName: "Chiến sĩ thi đua",
  decisionOn: "2026-05-15",
  decisionNo: "1020/QĐ-ĐHTL-TCCB-KT-2026",
  content: "Hoàn thành xuất sắc nhiệm vụ năm học",
  rewardAmount: "1500000.50",
};

function givenAccountData() {
  vi.mocked(db.findUserByEmail).mockImplementation(async (email) => (email === TK_CB002.email ? TK_CB002 : undefined));
  vi.mocked(db.findEmployee).mockImplementation(async (id) => [HS_CB010, HS_CB004, HS_NGHI, HS_CB016].find((e) => e.id === id));
  vi.mocked(db.findRole).mockImplementation(async (code) => (ROLES.includes(code) ? { code } : undefined));
  vi.mocked(db.insertUser).mockImplementation(async (_, emp) => ({ id: "u-new", username: emp.staffCode.toLowerCase() }));
}

function givenEvaluationData() {
  vi.mocked(db.today).mockReturnValue(TODAY);
  vi.mocked(db.findEmployeeById).mockImplementation(async (id) => [HS_CB001, HS_NGHI].find((e) => e.id === id));
  vi.mocked(db.findEvaluationByDecision).mockImplementation(async (empId, decNo, year) =>
    empId === HS_CB001.id && decNo === "099/QĐ-KT-2026" && year === "2026" ? { id: "ev-old" } : undefined,
  );
  vi.mocked(db.insertEvaluation).mockResolvedValue({ id: "ev-new" });
}

function givenAssignmentData() {
  vi.mocked(db.today).mockReturnValue(TODAY);
  vi.mocked(db.findOrgUnit).mockImplementation(async (id) =>
    [KHOA_CNTT, KHOA_CO_KHI, PHONG_TB, DON_VI_MOI, TT_GIAI_THE].find((u) => u.id === id),
  );
  vi.mocked(db.findEmployeeById).mockImplementation(async (id) =>
    [HS_CB010, HS_CB011, HS_CB012, HS_CB015, HS_CB001, HS_NGHI].find((e) => e.id === id),
  );
  vi.mocked(db.findActiveAssignments).mockImplementation(async (empId) => {
    if (empId === HS_CB001.id) return [{ orgUnitId: KHOA_CNTT.id }];
    if (empId === HS_CB011.id) return [{ orgUnitId: PHONG_TB.id }];
    return [];
  });
  vi.mocked(db.hasHeadPosition).mockImplementation(async (orgId, title) =>
    orgId === KHOA_CO_KHI.id && title === "Trưởng khoa",
  );
  vi.mocked(db.insertAssignment).mockResolvedValue({ id: "as-new" });
}

beforeEach(() => {
  vi.resetAllMocks();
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
  });

  test("UT_UC1.5_04 Test_CreateAccount_HoSoDaCoTaiKhoan_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.5_11
    givenAccountData();
    await expect(createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_CB004.id, roleCode: "EMPLOYEE" }))
      .rejects.toThrow("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác");
  });

  test("UT_UC1.5_05 Test_CreateAccount_VaiTroKhongHopLe_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.5_05)
    givenAccountData();
    await expect(createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_CB010.id, roleCode: "KHACH" }))
      .rejects.toThrow("Vai trò không hợp lệ");
  });

  test("UT_UC1.5_06 Test_CreateAccount_EmailKhacHoaThuong_VanBaoTrung", async () => {
    // Dữ liệu: TC_UC1.5_09
    givenAccountData();
    await expect(createAccount({ email: "Binh.TT@tlu.edu.vn", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" }))
      .rejects.toThrow("Email đã tồn tại");
    expect(db.findUserByEmail).toHaveBeenCalledWith("binh.tt@tlu.edu.vn");
  });

  test("UT_UC1.5_07 Test_CreateAccount_EmailSaiDinhDang_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.5_05 (ca đặc tả phát hiện BUG_UC1.5_01)
    givenAccountData();
    await expect(createAccount({ email: "long.dvtlu.edu.vn", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" }),
      "đặc tả X1: email phải có dạng tên@tên-miền").rejects.toThrow("Email không đúng định dạng");
  });

  test("UT_UC1.5_08 Test_CreateAccount_HoSoDaThoiViec_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.5_21 (ca đặc tả phát hiện BUG_UC1.5_02)
    givenAccountData();
    await expect(createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_NGHI.id, roleCode: "EMPLOYEE" }),
      "đặc tả X2/RB4: không cấp tài khoản cho nhân sự đã thôi việc")
      .rejects.toThrow("Không thể tạo tài khoản cho nhân sự đã thôi việc");
  });

  test("UT_UC1.5_09 Test_CreateAccount_TrungTenDangNhap_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.5_22 (ca đặc tả phát hiện BUG_UC1.5_03)
    givenAccountData();
    await expect(createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_CB016.id, roleCode: "EMPLOYEE" }),
      "đặc tả X2/RB4: tên đăng nhập (staffCode) không được trùng tài khoản khác")
      .rejects.toThrow("Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác");
  });
});

// ---------------------------------------------------------------- UC 1.6
describe("createEvaluation – UC 1.6 Ghi nhận đánh giá cho nhân sự", () => {
  test("UT_UC1.6_01 Test_CreateEvaluation_KhenThuongHopLe_LuuVaGhiLog", async () => {
    // Dữ liệu: TC_UC1.6_23
    givenEvaluationData();
    const res = await createEvaluation(HS_CB001.id, STD_REWARD, ACTOR);
    expect(res).toEqual({ id: "ev-new", evalType: "REWARD", message: "Ghi nhận khen thưởng thành công" });
    expect(db.insertAuditLog).toHaveBeenCalledWith(ACTOR, "CREATE", "ev-new");
  });

  test("UT_UC1.6_02 Test_CreateEvaluation_KyLuatHopLe_KhongTraTrungSoQD", async () => {
    // Dữ liệu: TC_UC1.6_14
    givenEvaluationData();
    const res = await createEvaluation(HS_CB001.id, {
      evalType: "DISCIPLINE", disciplineName: "Vi phạm quy chế", reason: "Đi muộn nhiều lần", decisionOn: "2026-05-15",
    }, ACTOR);
    expect(res).toEqual({ id: "ev-new", evalType: "DISCIPLINE", message: "Ghi nhận kỷ luật thành công" });
    expect(db.findEvaluationByDecision).not.toHaveBeenCalled();
  });

  test("UT_UC1.6_03 Test_CreateEvaluation_NhanSuKhongTonTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.6_02
    givenEvaluationData();
    await expect(createEvaluation("e-999", STD_REWARD, ACTOR)).rejects.toThrow("Không tìm thấy nhân sự");
    expect(db.insertEvaluation).not.toHaveBeenCalled();
  });

  test("UT_UC1.6_04 Test_CreateEvaluation_NhanSuDaThoiViec_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.6_03
    givenEvaluationData();
    await expect(createEvaluation(HS_NGHI.id, STD_REWARD, ACTOR))
      .rejects.toThrow("Không thể ghi nhận đánh giá cho nhân sự đã thôi việc.");
  });

  test("UT_UC1.6_05 Test_CreateEvaluation_KhenThuongThieuSoQD_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.6_17
    givenEvaluationData();
    await expect(createEvaluation(HS_CB001.id, { ...STD_REWARD, decisionNo: "" }, ACTOR))
      .rejects.toThrow("Thiếu thông tin khen thưởng bắt buộc");
  });

  test("UT_UC1.6_06 Test_CreateEvaluation_KyLuatThieuLyDo_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.6_12
    givenEvaluationData();
    await expect(createEvaluation(HS_CB001.id, {
      evalType: "DISCIPLINE", disciplineName: "Vi phạm quy chế", reason: "", decisionOn: "2026-05-15",
    }, ACTOR)).rejects.toThrow("Thiếu thông tin kỷ luật bắt buộc");
  });

  test("UT_UC1.6_07 Test_CreateEvaluation_NgayQDSauHomNay_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.6_11
    givenEvaluationData();
    await expect(createEvaluation(HS_CB001.id, { ...STD_REWARD, decisionOn: "2026-10-10" }, ACTOR))
      .rejects.toThrow("Ngày quyết định không được sau ngày hiện tại");
  });

  test("UT_UC1.6_08 Test_CreateEvaluation_TrungSoQDCungNam_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.6_22
    givenEvaluationData();
    await expect(createEvaluation(HS_CB001.id, { ...STD_REWARD, decisionNo: "099/QĐ-KT-2026" }, ACTOR))
      .rejects.toThrow('Số quyết định "099/QĐ-KT-2026" đã tồn tại trong năm 2026.');
  });

  test("UT_UC1.6_09 Test_CreateEvaluation_TrungSoQDKhacNam_VanHopLe", async () => {
    // Dữ liệu: TC_UC1.6_36
    givenEvaluationData();
    const res = await createEvaluation(HS_CB001.id, { ...STD_REWARD, decisionNo: "010/QĐ-KT-2025", decisionOn: "2026-05-15" }, ACTOR);
    expect(res.message).toBe("Ghi nhận khen thưởng thành công");
  });

  // 2 ca dưới thiết kế theo đặc tả semantic cross-field UC 1.6 (phát hiện BUG_UC1.6_01, BUG_UC1.6_02)
  test("UT_UC1.6_10 Test_CreateEvaluation_NgayQDTruocNgayTuyenDung_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.6_10
    givenEvaluationData();
    await expect(createEvaluation(HS_CB001.id, { ...STD_REWARD, decisionOn: "2020-08-31" }, ACTOR),
      "đặc tả RB4: ngày quyết định không được trước ngày tuyển dụng của nhân sự")
      .rejects.toThrow("Ngày quyết định không được trước ngày tuyển dụng của nhân sự");
  });

  test("UT_UC1.6_11 Test_CreateEvaluation_KhenThuongTinhThanCoTien_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.6_21
    givenEvaluationData();
    await expect(createEvaluation(HS_CB001.id, { ...STD_REWARD, rewardType: "Khen thưởng tinh thần", rewardAmount: "500000" }, ACTOR),
      "đặc tả RB5: khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0")
      .rejects.toThrow("Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0");
  });
});

// ---------------------------------------------------------------- UC 1.7
describe("appointEmployee – UC 1.7 Bổ nhiệm và điều chuyển nhân sự", () => {
  test("UT_UC1.7_01 Test_AppointEmployee_BoNhiemMoiHopLe_ThanhCong", async () => {
    // Dữ liệu: TC_UC1.7_17
    givenAssignmentData();
    const res = await appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_CB010.id, positionTitle: "Không chức vụ", startedOn: "2027-05-20",
    }, ACTOR);
    expect(res).toEqual({ id: "as-new", message: "Bổ nhiệm thành công" });
    expect(db.endAssignment).not.toHaveBeenCalled();
    expect(db.updateEmployeeUnit).toHaveBeenCalledWith(HS_CB010.id, KHOA_CNTT.id, "Không chức vụ");
  });

  test("UT_UC1.7_02 Test_AppointEmployee_DieuChuyenHopLe_DongBoNhiemCu", async () => {
    // Dữ liệu: TC_UC1.7_23
    givenAssignmentData();
    const res = await appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_CB011.id, sourceOrgUnitId: PHONG_TB.id, positionTitle: "Giảng viên", startedOn: "2026-10-15",
    }, ACTOR);
    expect(res).toEqual({ id: "as-new", message: "Bổ nhiệm thành công" });
    expect(db.endAssignment).toHaveBeenCalledWith(HS_CB011.id, PHONG_TB.id, "2026-10-15");
  });

  test("UT_UC1.7_03 Test_AppointEmployee_DonViDaGiaiThe_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_01
    givenAssignmentData();
    await expect(appointEmployee(TT_GIAI_THE.id, {
      employeeId: HS_CB010.id, positionTitle: "Không chức vụ", startedOn: "2027-05-20",
    }, ACTOR)).rejects.toThrow("Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm");
  });

  test("UT_UC1.7_04 Test_AppointEmployee_NgayBatDauQuaKhu_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_09
    givenAssignmentData();
    await expect(appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_CB010.id, positionTitle: "Không chức vụ", startedOn: "2026-10-08",
    }, ACTOR)).rejects.toThrow("Ngày bắt đầu không được ở trong quá khứ");
  });

  test("UT_UC1.7_05 Test_AppointEmployee_NhanSuDaThoiViec_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_10
    givenAssignmentData();
    await expect(appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_NGHI.id, positionTitle: "Không chức vụ", startedOn: "2027-05-20",
    }, ACTOR)).rejects.toThrow("Nhân sự đã thôi việc, không thể bổ nhiệm");
  });

  test("UT_UC1.7_06 Test_AppointEmployee_NhanSuChuaHopDong_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_11
    givenAssignmentData();
    await expect(appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_CB015.id, positionTitle: "Không chức vụ", startedOn: "2027-05-20",
    }, ACTOR)).rejects.toThrow("Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm");
  });

  test("UT_UC1.7_07 Test_AppointEmployee_HopDongChoGiaHan_VanHopLe", async () => {
    // Dữ liệu: TC_UC1.7_22
    givenAssignmentData();
    const res = await appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_CB012.id, positionTitle: "Trưởng khoa", startedOn: "2026-10-15",
    }, ACTOR);
    expect(res.message).toBe("Bổ nhiệm thành công");
  });

  test("UT_UC1.7_08 Test_AppointEmployee_DaBoNhiemTaiDonViDich_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_12
    givenAssignmentData();
    await expect(appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_CB001.id, positionTitle: "Không chức vụ", startedOn: "2027-05-20",
    }, ACTOR)).rejects.toThrow("Nhân sự đã được bổ nhiệm tại đơn vị này");
  });

  test("UT_UC1.7_09 Test_AppointEmployee_DieuChuyenSaiDonViNguon_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_05
    givenAssignmentData();
    await expect(appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_CB011.id, sourceOrgUnitId: KHOA_CNTT.id, positionTitle: "Giảng viên", startedOn: "2026-10-15",
    }, ACTOR)).rejects.toThrow("Nhân sự không đang công tác tại đơn vị nguồn đã chọn");
  });

  test("UT_UC1.7_10 Test_AppointEmployee_NhanSuDangCongTacChonModeChoXet_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_13
    givenAssignmentData();
    await expect(appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_CB011.id, positionTitle: "Không chức vụ", startedOn: "2026-10-15",
    }, ACTOR)).rejects.toThrow("Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển");
  });

  // 2 ca dưới thiết kế theo đặc tả semantic cross-field UC 1.7 (phát hiện BUG_UC1.7_01, BUG_UC1.7_02)
  test("UT_UC1.7_11 Test_AppointEmployee_NgayBatDauTruocNgayThanhLapDonVi_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_14
    givenAssignmentData();
    await expect(appointEmployee(DON_VI_MOI.id, {
      employeeId: HS_CB010.id, positionTitle: "Không chức vụ", startedOn: "2026-10-10",
    }, ACTOR), "đặc tả RB5: ngày bắt đầu không được trước ngày thành lập đơn vị")
      .rejects.toThrow("Ngày bắt đầu không được trước ngày thành lập đơn vị");
  });

  test("UT_UC1.7_12 Test_AppointEmployee_DonViDaCoTruongKhoa_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_16
    givenAssignmentData();
    await expect(appointEmployee(KHOA_CO_KHI.id, {
      employeeId: HS_CB010.id, positionTitle: "Trưởng khoa", startedOn: "2027-05-20",
    }, ACTOR), "đặc tả RB5: đơn vị đã có người giữ chức vụ trưởng")
      .rejects.toThrow("Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới");
  });
});
