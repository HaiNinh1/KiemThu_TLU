import { beforeEach, describe, expect, test, vi } from "vitest";
import { db } from "../src/org-units/db";
import { createOrgUnit, dissolveOrgUnit, mergeOrgUnit } from "../src/org-units/org-units.service";

// Stub cho lớp DataAccess: mọi hàm db.xxx() thành vi.fn(), mỗi ca tự quy định giá trị trả về.
vi.mock("../src/org-units/db");

beforeEach(() => {
  vi.resetAllMocks();
});

// ---------------------------------------------------------------- UC 1.8
describe("createOrgUnit – UC 1.8 Tạo mới đơn vị tổ chức nhân sự", () => {
  // "Dữ liệu chung" của bảng ca kiểm thử hộp đen UC 1.8 (CSDL có sẵn)
  const UNITS = [
    { id: "u-tlu", unitCode: "TLU", status: "active", isLeaf: false }, // Trường Đại học Thủy Lợi
    { id: "u-cntt", unitCode: "CNTT", status: "active", isLeaf: false }, // Khoa CNTT
    { id: "u-tth", unitCode: "TTTH", status: "dissolved", isLeaf: false }, // Trung tâm Tin học (Giải thể)
    { id: "u-pqt", unitCode: "PQT", status: "merged", isLeaf: false }, // Phòng Quản trị (Sáp nhập)
    { id: "u-ptn-pm", unitCode: "PTN-PM", status: "active", isLeaf: true }, // Phòng thí nghiệm Phần mềm (đơn vị nút)
  ];
  const TODAY = "2026-10-25"; // hôm nay 25/10/2026 của hộp đen
  // Dữ liệu chuẩn của hộp đen UC 1.8
  const STD = {
    parentId: "u-tlu",
    unitName: "Khoa Kinh tế",
    unitCode: "KT",
    unitType: "Khoa",
    foundedOn: "01/09/2000",
    email: "kt@tlu.edu.vn",
    phone: "0243852201",
    isLeaf: false,
  };
  const B = (n: number) => "B".repeat(n); // ký hiệu B×n
  const M = (n: number) => "M".repeat(n); // ký hiệu M×n

  function givenOrgData() {
    vi.mocked(db.today).mockReturnValue(TODAY);
    vi.mocked(db.findUnit).mockImplementation(async (id) => UNITS.find((u) => u.id === id));
    vi.mocked(db.findUnitByCode).mockImplementation(async (code) => UNITS.find((u) => u.unitCode === code));
    vi.mocked(db.insertUnit).mockImplementation(async (d) => ({ id: "u-new", ...d }));
  }

  function expectNoUnitSaved() {
    expect(db.insertUnit).not.toHaveBeenCalled();
    expect(db.insertHistory).not.toHaveBeenCalled();
  }

  async function expectRejected(data: any, message: string) {
    await expect(createOrgUnit(data)).rejects.toThrow(message);
    expectNoUnitSaved();
  }

  test("UT_UC1.8_01 Test_CreateOrgUnit_DuLieuHopLeTenCoKhoangTrang_TaoThanhCong", async () => {
    // Tc1 – Dữ liệu: TC_UC1.8_30
    givenOrgData();
    const res = await createOrgUnit({ ...STD, unitName: "  Q  ", unitCode: "TT-DAO-TAO-QUOC-TE-HN-008" });
    expect(res.message).toBe("Thêm mới đơn vị thành công");
    expect(res.unit).toMatchObject({ id: "u-new", parentId: "u-tlu", unitName: "Q", status: "active" });
    expect(db.insertUnit).toHaveBeenCalledWith({
      ...STD, unitName: "Q", unitCode: "TT-DAO-TAO-QUOC-TE-HN-008", status: "active",
    });
    expect(db.insertHistory).toHaveBeenCalledWith("u-new", "CREATE");
  });

  test("UT_UC1.8_02 Test_CreateOrgUnit_DonViChaKhongTonTai_BaoLoi", async () => {
    // Tc2 – Dữ liệu bổ sung từ hộp trắng (chỉ xảy ra khi gọi API trực tiếp, RB6)
    givenOrgData();
    await expectRejected({ ...STD, parentId: "u-khong-ton-tai" }, "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động");
  });

  test("UT_UC1.8_03 Test_CreateOrgUnit_DonViChaDaGiaiThe_BaoLoi", async () => {
    // Tc3 – Dữ liệu: TC_UC1.8_01
    givenOrgData();
    await expectRejected({ ...STD, parentId: "u-tth" }, "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập.");
  });

  test("UT_UC1.8_04 Test_CreateOrgUnit_DonViChaLaDonViNut_BaoLoi", async () => {
    // Tc4 – Dữ liệu: TC_UC1.8_03
    givenOrgData();
    await expectRejected({ ...STD, parentId: "u-ptn-pm" }, "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con.");
  });

  test("UT_UC1.8_05 Test_CreateOrgUnit_TenTrongVaMaSai_ChiBaoLoiTen", async () => {
    // Tc5 – Dữ liệu: TC_UC1.8_37 (RB2: chỉ báo trường sai đầu tiên)
    givenOrgData();
    await expectRejected({ ...STD, unitName: "", unitCode: "kt 01" }, "Tên đơn vị không được để trống");
    expect(db.findUnitByCode).not.toHaveBeenCalled();
  });

  test("UT_UC1.8_06 Test_CreateOrgUnit_TenCoKyTuDacBiet_BaoLoi", async () => {
    // Tc6 – Dữ liệu: TC_UC1.8_05
    givenOrgData();
    await expectRejected({ ...STD, unitName: "Khoa Kinh tế @HN" }, "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng");
  });

  test("UT_UC1.8_07 Test_CreateOrgUnit_TenDai256KyTu_BaoLoi", async () => {
    // Tc7 – Dữ liệu: TC_UC1.8_06
    givenOrgData();
    await expectRejected({ ...STD, unitName: B(256) }, "Tên đơn vị không được vượt quá 255 ký tự");
  });

  test("UT_UC1.8_08 Test_CreateOrgUnit_MaTrong_BaoLoi", async () => {
    // Tc8 – Dữ liệu: TC_UC1.8_07
    givenOrgData();
    await expectRejected({ ...STD, unitCode: "" }, "Mã đơn vị không được để trống");
  });

  test("UT_UC1.8_09 Test_CreateOrgUnit_MaCoChuThuongKhoangTrang_BaoLoi", async () => {
    // Tc9 – Dữ liệu: TC_UC1.8_08
    givenOrgData();
    await expectRejected({ ...STD, unitCode: "kt 01" }, "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -");
  });

  test("UT_UC1.8_10 Test_CreateOrgUnit_MaDai51KyTu_BaoLoi", async () => {
    // Tc10 – Dữ liệu: TC_UC1.8_09
    givenOrgData();
    await expectRejected({ ...STD, unitCode: M(51) }, "Mã đơn vị không được vượt quá 50 ký tự");
  });

  test("UT_UC1.8_11 Test_CreateOrgUnit_ChuaChonLoai_BaoLoi", async () => {
    // Tc11 – Dữ liệu: TC_UC1.8_10
    givenOrgData();
    await expectRejected({ ...STD, unitType: "" }, "Vui lòng chọn loại đơn vị");
  });

  test("UT_UC1.8_12 Test_CreateOrgUnit_NgayThanhLapKhongCoThat_BaoLoi", async () => {
    // Tc12 – Dữ liệu: TC_UC1.8_11
    givenOrgData();
    await expectRejected({ ...STD, foundedOn: "31/02/2020" }, "Ngày thành lập không hợp lệ");
  });

  test("UT_UC1.8_13 Test_CreateOrgUnit_NgayThanhLapSauHomNay_BaoLoi", async () => {
    // Tc13 – Dữ liệu: TC_UC1.8_12 (hôm nay 25/10/2026)
    givenOrgData();
    await expectRejected({ ...STD, foundedOn: "26/10/2026" }, "Ngày thành lập không được sau ngày hiện tại");
  });

  test("UT_UC1.8_14 Test_CreateOrgUnit_EmailThieuAcong_BaoLoi", async () => {
    // Tc14 – Dữ liệu: TC_UC1.8_13
    givenOrgData();
    await expectRejected({ ...STD, email: "luat.tlu.edu.vn" }, "Email không hợp lệ");
  });

  test("UT_UC1.8_15 Test_CreateOrgUnit_SoDienThoaiCoDauGach_BaoLoi", async () => {
    // Tc15 – Dữ liệu: TC_UC1.8_14
    givenOrgData();
    await expectRejected({ ...STD, phone: "0243-852202" }, "Số điện thoại chỉ được nhập số");
  });

  test("UT_UC1.8_16 Test_CreateOrgUnit_MaDaTonTai_BaoLoi", async () => {
    // Tc16 – Dữ liệu: TC_UC1.8_15
    givenOrgData();
    await expectRejected({ ...STD, unitCode: "CNTT" }, "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.");
    expect(db.findUnitByCode).toHaveBeenCalledWith("CNTT");
  });

  test("UT_UC1.8_17 Test_CreateOrgUnit_ChiNhapTruongBatBuocDonViNut_TaoThanhCong", async () => {
    // Tc17 – Dữ liệu: TC_UC1.8_28 (bổ sung cho C3: các trường không bắt buộc để trống)
    givenOrgData();
    const data = {
      parentId: "u-cntt", unitName: "Phòng thí nghiệm Mạng", unitCode: "PTN-MANG", unitType: "Phòng thí nghiệm",
      foundedOn: "", email: "", phone: "", isLeaf: true,
    };
    const res = await createOrgUnit(data);
    expect(res.message).toBe("Thêm mới đơn vị thành công");
    expect(res.unit).toMatchObject({ parentId: "u-cntt", isLeaf: true, status: "active" });
    expect(db.insertUnit).toHaveBeenCalledWith({ ...data, status: "active" });
    expect(db.insertHistory).toHaveBeenCalledWith("u-new", "CREATE");
  });
});

// ---------------------------------------------------------------- UC 1.10
describe("dissolveOrgUnit – UC 1.10 Giải thể đơn vị tổ chức nhân sự", () => {
  // "CSDL có sẵn" của bảng ca kiểm thử hộp đen UC 1.10
  const KHOA_MT = { id: "u-mt", unitCode: "MT", status: "active" }; // 2 bộ môn trực thuộc, không ai giữ chức vụ quản lý
  const KHOA_TNN = { id: "u-tnn", unitCode: "TNN", status: "active" }; // Khoa Kỹ thuật tài nguyên nước
  const BM_TIN_UD = { id: "u-tud", unitCode: "BM-TUD", status: "active" }; // không có đơn vị con
  const KHOA_LLCT = { id: "u-llct", unitCode: "LLCT", status: "active" }; // có "Trưởng khoa", không có đơn vị con
  const TT_TIN_HOC = { id: "u-tth", unitCode: "TTTH", status: "dissolved" }; // đã giải thể
  const UNITS = [KHOA_MT, KHOA_TNN, BM_TIN_UD, KHOA_LLCT, TT_TIN_HOC];
  const CHILDREN: Record<string, { id: string }[]> = { "u-mt": [{ id: "bm-mt-1" }, { id: "bm-mt-2" }] };
  const MANAGER_UNITS = ["u-llct"]; // đơn vị còn nhân sự giữ chức vụ quản lý
  // Bộ D của bảng ca kiểm thử hộp đen
  const D = {
    effectiveOn: "14/02/2026",
    decisionNo: "1250/QĐ-ĐHTL-TCCB-GT-2026",
    decidedOn: "16/01/2026",
    decisionFile: "QD_1250_GiaiThe.pdf",
    reason: "Giải thể",
  };
  const childrenOf = (m: number) => Array.from({ length: m }, (_, i) => ({ id: `bm-${i + 1}` }));

  function givenOrgData() {
    vi.mocked(db.findUnit).mockImplementation(async (id) => UNITS.find((u) => u.id === id));
    vi.mocked(db.findActiveChildren).mockImplementation(async (id) => CHILDREN[id] ?? []);
    vi.mocked(db.countManagers).mockImplementation(async (ids) => ids.filter((x) => MANAGER_UNITS.includes(x)).length);
  }

  function expectNothingSaved() {
    expect(db.updateUnitsStatus).not.toHaveBeenCalled();
    expect(db.releaseEmployees).not.toHaveBeenCalled();
    expect(db.moveChildren).not.toHaveBeenCalled();
    expect(db.insertHistory).not.toHaveBeenCalled();
  }

  test("UT_UC1.10_01 Test_DissolveOrgUnit_CoDonViConTuyChonB_GiaiTheVaChuyenDonViCon", async () => {
    // Tc1 – Dữ liệu: TC_UC1.10_36
    givenOrgData();
    const res = await dissolveOrgUnit(KHOA_MT.id, { ...D, reason: "Khác", childOption: "B", newParentId: KHOA_TNN.id });
    expect(res).toEqual({ message: "Giải thể đơn vị thành công" });
    expect(db.countManagers).toHaveBeenCalledWith(["u-mt"]);
    expect(db.updateUnitsStatus).toHaveBeenCalledWith(["u-mt"], "dissolved");
    expect(db.releaseEmployees).toHaveBeenCalledWith(["u-mt"]);
    expect(db.moveChildren).toHaveBeenCalledWith("u-mt", "u-tnn");
    expect(db.insertHistory).toHaveBeenCalledWith("u-mt", "DISSOLVE", { decisionNo: "1250/QĐ-ĐHTL-TCCB-GT-2026", decidedOn: "16/01/2026", effectiveOn: "14/02/2026" });
  });

  test("UT_UC1.10_02 Test_DissolveOrgUnit_KhongTimThayDonVi_BaoLoi", async () => {
    // Tc2 – Dữ liệu bổ sung từ hộp trắng (RB7: chỉ xảy ra khi gọi API trực tiếp)
    givenOrgData();
    await expect(dissolveOrgUnit("id-khong-ton-tai", D)).rejects.toThrow("Không tìm thấy đơn vị tổ chức");
    expectNothingSaved();
  });

  test("UT_UC1.10_03 Test_DissolveOrgUnit_DonViDaGiaiThe_BaoLoi", async () => {
    // Tc3 – Dữ liệu: TC_UC1.10_01
    givenOrgData();
    await expect(dissolveOrgUnit(TT_TIN_HOC.id, D)).rejects.toThrow("Đơn vị này không còn hoạt động");
    expectNothingSaved();
  });

  test("UT_UC1.10_04 Test_DissolveOrgUnit_NgayHieuLucTrong_BaoLoi", async () => {
    // Tc4 – Dữ liệu: TC_UC1.10_04
    givenOrgData();
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, effectiveOn: "" })).rejects.toThrow("Ngày hiệu lực không được để trống");
    expectNothingSaved();
  });

  test("UT_UC1.10_05 Test_DissolveOrgUnit_NgayHieuLucSaiDinhDang_BaoLoi", async () => {
    // Tc5 – Dữ liệu: TC_UC1.10_05
    givenOrgData();
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, effectiveOn: "14-02-2026" })).rejects.toThrow("Ngày hiệu lực không hợp lệ");
    expectNothingSaved();
  });

  test("UT_UC1.10_06 Test_DissolveOrgUnit_SoQuyetDinhChiKhoangTrang_BaoLoi", async () => {
    // Tc6 – Dữ liệu: TC_UC1.10_37
    givenOrgData();
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, decisionNo: "   " })).rejects.toThrow("Số quyết định không được để trống");
    expectNothingSaved();
  });

  test("UT_UC1.10_07 Test_DissolveOrgUnit_SoQuyetDinhCoKyTuDacBiet_BaoLoi", async () => {
    // Tc7 – Dữ liệu: TC_UC1.10_09
    givenOrgData();
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, decisionNo: "1250/QĐ-ĐHTL#2026" }))
      .rejects.toThrow("Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -");
    expectNothingSaved();
  });

  test("UT_UC1.10_08 Test_DissolveOrgUnit_SoQuyetDinh51KyTu_BaoLoi", async () => {
    // Tc8 – Dữ liệu: TC_UC1.10_10 (nom + X×26)
    givenOrgData();
    const no51 = D.decisionNo + "X".repeat(26);
    expect(no51).toHaveLength(51);
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, decisionNo: no51 }))
      .rejects.toThrow("Số quyết định không được vượt quá 50 ký tự");
    expectNothingSaved();
  });

  test("UT_UC1.10_09 Test_DissolveOrgUnit_NgayQuyetDinhTrong_BaoLoi", async () => {
    // Tc9 – Dữ liệu: TC_UC1.10_11
    givenOrgData();
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, decidedOn: "" })).rejects.toThrow("Ngày quyết định không được để trống");
    expectNothingSaved();
  });

  test("UT_UC1.10_10 Test_DissolveOrgUnit_NgayQuyetDinh32_BaoLoi", async () => {
    // Tc10 – Dữ liệu: TC_UC1.10_14 (max+)
    givenOrgData();
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, decidedOn: "32/01/2026" })).rejects.toThrow("Ngày quyết định không hợp lệ");
    expectNothingSaved();
  });

  test("UT_UC1.10_11 Test_DissolveOrgUnit_ChuaDinhKemFile_BaoLoi", async () => {
    // Tc11 – Dữ liệu: TC_UC1.10_15
    givenOrgData();
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, decisionFile: null })).rejects.toThrow("Vui lòng đính kèm file quyết định");
    expectNothingSaved();
  });

  test("UT_UC1.10_12 Test_DissolveOrgUnit_ChuaChonLyDo_BaoLoi", async () => {
    // Tc12 – Dữ liệu: TC_UC1.10_16
    givenOrgData();
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, reason: "" })).rejects.toThrow("Vui lòng chọn lý do giải thể");
    expectNothingSaved();
  });

  test("UT_UC1.10_13 Test_DissolveOrgUnit_TuyChonBChuaChonDonViChaMoi_BaoLoi", async () => {
    // Tc13 – Dữ liệu: TC_UC1.10_17
    givenOrgData();
    await expect(dissolveOrgUnit(KHOA_MT.id, { ...D, childOption: "B", newParentId: "" }))
      .rejects.toThrow("Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể.");
    expect(db.countManagers).not.toHaveBeenCalled();
    expectNothingSaved();
  });

  test("UT_UC1.10_14 Test_DissolveOrgUnit_ConChucVuQuanLy_BaoLoi", async () => {
    // Tc14 – Dữ liệu: TC_UC1.10_21
    givenOrgData();
    await expect(dissolveOrgUnit(KHOA_LLCT.id, D))
      .rejects.toThrow("Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể.");
    expect(db.countManagers).toHaveBeenCalledWith(["u-llct"]);
    expectNothingSaved();
  });

  test("UT_UC1.10_15 Test_DissolveOrgUnit_CoDonViConTuyChonA_GiaiTheCaDonViCon", async () => {
    // Tc15 – Dữ liệu: TC_UC1.10_35 (vòng lặp câu 30 chạy 2 lần)
    givenOrgData();
    const res = await dissolveOrgUnit(KHOA_MT.id, { ...D, reason: "Tái cơ cấu", childOption: "A" });
    expect(res).toEqual({ message: "Giải thể đơn vị thành công" });
    expect(db.countManagers).toHaveBeenCalledWith(["u-mt", "bm-mt-1", "bm-mt-2"]);
    expect(db.updateUnitsStatus).toHaveBeenCalledWith(["u-mt", "bm-mt-1", "bm-mt-2"], "dissolved");
    expect(db.releaseEmployees).toHaveBeenCalledWith(["u-mt", "bm-mt-1", "bm-mt-2"]);
    expect(db.moveChildren).not.toHaveBeenCalled();
    expect(db.insertHistory).toHaveBeenCalledWith("u-mt", "DISSOLVE", { decisionNo: "1250/QĐ-ĐHTL-TCCB-GT-2026", decidedOn: "16/01/2026", effectiveOn: "14/02/2026" });
  });

  test("UT_UC1.10_16 Test_DissolveOrgUnit_KhongCoDonViCon_GiaiTheThanhCong", async () => {
    // Tc16 – Dữ liệu: TC_UC1.10_22 (bộ D)
    givenOrgData();
    const res = await dissolveOrgUnit(BM_TIN_UD.id, D);
    expect(res).toEqual({ message: "Giải thể đơn vị thành công" });
    expect(db.updateUnitsStatus).toHaveBeenCalledWith(["u-tud"], "dissolved");
    expect(db.releaseEmployees).toHaveBeenCalledWith(["u-tud"]);
    expect(db.moveChildren).not.toHaveBeenCalled();
    expect(db.insertHistory).toHaveBeenCalledWith("u-tud", "DISSOLVE", { decisionNo: "1250/QĐ-ĐHTL-TCCB-GT-2026", decidedOn: "16/01/2026", effectiveOn: "14/02/2026" });
  });

  test("UT_UC1.10_17 Test_DissolveOrgUnit_TuyChonAKhongCoDonViCon_GiaiTheThanhCong", async () => {
    // Tc17 – Dữ liệu bổ sung từ hộp trắng (vòng lặp 0 lần; giao diện ẩn X7 khi không có đơn vị con)
    givenOrgData();
    const res = await dissolveOrgUnit(BM_TIN_UD.id, { ...D, childOption: "A" });
    expect(res).toEqual({ message: "Giải thể đơn vị thành công" });
    expect(db.updateUnitsStatus).toHaveBeenCalledWith(["u-tud"], "dissolved");
    expect(db.moveChildren).not.toHaveBeenCalled();
  });

  // Kiểm thử vòng lặp (câu 30): n = 5 đơn vị con, k = 3
  test.each([
    ["UT_UC1.10_tcl0", "VongLap_0_DonViCon", 0],
    ["UT_UC1.10_tcl1", "VongLap_1_DonViCon", 1],
    ["UT_UC1.10_tcl2", "VongLap_2_DonViCon", 2],
    ["UT_UC1.10_tclk", "VongLap_3_DonViCon", 3],
    ["UT_UC1.10_tcl(n-1)", "VongLap_4_DonViCon", 4],
    ["UT_UC1.10_tcln", "VongLap_5_DonViCon", 5],
    ["UT_UC1.10_tcl(n+1)", "VongLap_6_DonViCon", 6],
  ])("%s Test_DissolveOrgUnit_%s_GiaiTheThanhCong", async (_code, _name, m) => {
    givenOrgData();
    vi.mocked(db.findActiveChildren).mockResolvedValue(childrenOf(m));
    const res = await dissolveOrgUnit(KHOA_MT.id, { ...D, reason: "Tái cơ cấu", childOption: "A" });
    expect(res).toEqual({ message: "Giải thể đơn vị thành công" });
    const expectedIds = ["u-mt", ...childrenOf(m).map((c) => c.id)];
    expect(expectedIds).toHaveLength(m + 1);
    expect(db.updateUnitsStatus).toHaveBeenCalledWith(expectedIds, "dissolved");
    expect(db.moveChildren).not.toHaveBeenCalled();
  });
});

// ---------------------------------------------------------------- UC 1.12
describe("mergeOrgUnit – UC 1.12 Sáp nhập đơn vị tổ chức nhân sự", () => {
  // "CSDL có sẵn" của bảng ca kiểm thử hộp đen UC 1.12
  const UNITS = [
    { id: "u-ptb", name: "Phòng Thiết bị", status: "active", isLeaf: false },
    { id: "u-phc", name: "Phòng Hành chính", status: "active", isLeaf: false },
    { id: "u-ck", name: "Khoa Cơ khí", status: "active", isLeaf: false },
    { id: "u-bmktck", name: "Bộ môn Kỹ thuật cơ khí", status: "active", isLeaf: false },
    { id: "u-oto", name: "Bộ môn Ô tô", status: "active", isLeaf: false },
    { id: "u-ddt", name: "Khoa Điện - Điện tử", status: "active", isLeaf: false },
    { id: "u-pdt", name: "Phòng Đào tạo", status: "active", isLeaf: false }, // có "Trưởng phòng"
    { id: "u-tth", name: "Trung tâm Tin học", status: "dissolved", isLeaf: false },
    { id: "u-pqt", name: "Phòng Quản trị", status: "merged", isLeaf: false },
    { id: "u-ptnpm", name: "Phòng thí nghiệm Phần mềm", status: "active", isLeaf: true }, // đơn vị nút
  ];
  const SUBTREE: Record<string, string[]> = { "u-ck": ["u-bmktck", "u-oto"] }; // đơn vị trực thuộc
  const MANAGED = ["u-pdt"]; // đơn vị còn nhân sự giữ chức vụ quản lý
  const STAFF: Record<string, { id: string }[]> = {
    "u-ptb": [{ id: "CB2026011" }, { id: "CB2026013" }], // Khoa Cơ khí không có nhân sự trực tiếp
  };
  // "Bộ D" của hộp đen: Ngày hiệu lực, Số QĐ (25 ký tự), Ngày QĐ, File, Lý do, Đơn vị nhận
  const D = {
    effectiveOn: "14/02/2026",
    decisionNo: "2150/QĐ-ĐHTL-TCCB-SN-2026",
    decisionDate: "16/01/2026",
    decisionFile: "QD_2150_SapNhap.pdf",
    reason: "Sáp nhập",
    targetId: "u-phc",
  };
  const X = (n: number) => "X".repeat(n); // X×n của hộp đen

  function givenOrgData(staff = STAFF) {
    vi.mocked(db.findUnit).mockImplementation(async (id) => UNITS.find((u) => u.id === id));
    vi.mocked(db.findSubtreeIds).mockImplementation(async (id) => SUBTREE[id] ?? []);
    vi.mocked(db.hasActiveManager).mockImplementation(async (id) => MANAGED.includes(id));
    vi.mocked(db.findEmployees).mockImplementation(async (id) => staff[id] ?? []);
  }

  function expectNoChange() {
    expect(db.moveEmployee).not.toHaveBeenCalled();
    expect(db.moveChildren).not.toHaveBeenCalled();
    expect(db.updateStatus).not.toHaveBeenCalled();
    expect(db.insertHistory).not.toHaveBeenCalled();
  }

  test("UT_UC1.12_01 Test_MergeOrgUnit_BoDuLieuHopLe_SapNhapVaChuyenNhanSu", async () => {
    // Tc1 – Dữ liệu: TC_UC1.12_22 (bộ D)
    givenOrgData();
    const res = await mergeOrgUnit("u-ptb", D);
    expect(res).toEqual({ moved: 2, message: "Sáp nhập thành công" });
    expect(db.hasActiveManager).toHaveBeenCalledWith("u-ptb");
    expect(db.moveEmployee).toHaveBeenNthCalledWith(1, "CB2026011", "u-phc");
    expect(db.moveEmployee).toHaveBeenNthCalledWith(2, "CB2026013", "u-phc");
    expect(db.moveChildren).toHaveBeenCalledWith("u-ptb", "u-phc");
    expect(db.updateStatus).toHaveBeenCalledWith("u-ptb", "merged");
    expect(db.insertHistory).toHaveBeenCalledWith("u-ptb", "MERGE", {
      targetId: "u-phc", decisionNo: "2150/QĐ-ĐHTL-TCCB-SN-2026", decisionDate: "16/01/2026", effectiveOn: "14/02/2026",
    });
  });

  test("UT_UC1.12_02 Test_MergeOrgUnit_DonViDaGiaiThe_BaoLoi", async () => {
    // Tc2 – Dữ liệu: TC_UC1.12_01
    givenOrgData();
    await expect(mergeOrgUnit("u-tth", D)).rejects.toThrow("Đơn vị này không còn hoạt động");
    expectNoChange();
  });

  test("UT_UC1.12_03 Test_MergeOrgUnit_NgayHieuLucTrong_BaoLoi", async () => {
    // Tc3 – Dữ liệu: TC_UC1.12_04
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, effectiveOn: "" })).rejects.toThrow("Ngày hiệu lực không được để trống");
    expectNoChange();
  });

  test("UT_UC1.12_04 Test_MergeOrgUnit_NgayHieuLucSaiDinhDang_BaoLoi", async () => {
    // Tc4 – Dữ liệu: TC_UC1.12_05
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, effectiveOn: "14-02-2026" })).rejects.toThrow("Ngày hiệu lực không hợp lệ");
    expectNoChange();
  });

  test("UT_UC1.12_05 Test_MergeOrgUnit_SoQuyetDinhTrong_BaoLoi", async () => {
    // Tc5 – Dữ liệu: TC_UC1.12_08
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, decisionNo: "" })).rejects.toThrow("Số quyết định không được để trống");
    expectNoChange();
  });

  test("UT_UC1.12_06 Test_MergeOrgUnit_SoQuyetDinhCoKyTuDacBiet_BaoLoi", async () => {
    // Tc6 – Dữ liệu: TC_UC1.12_09
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, decisionNo: "2150/QĐ-ĐHTL@2026" }))
      .rejects.toThrow("Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -");
    expectNoChange();
  });

  test("UT_UC1.12_07 Test_MergeOrgUnit_SoQuyetDinh51KyTu_BaoLoi", async () => {
    // Tc7 – Dữ liệu: TC_UC1.12_10
    givenOrgData();
    const no51 = D.decisionNo + X(26);
    expect(no51).toHaveLength(51);
    await expect(mergeOrgUnit("u-ptb", { ...D, decisionNo: no51 })).rejects.toThrow("Số quyết định không được vượt quá 50 ký tự");
    expectNoChange();
  });

  test("UT_UC1.12_08 Test_MergeOrgUnit_NgayQuyetDinhTrong_BaoLoi", async () => {
    // Tc8 – Dữ liệu: TC_UC1.12_11
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, decisionDate: "" })).rejects.toThrow("Ngày quyết định không được để trống");
    expectNoChange();
  });

  test("UT_UC1.12_09 Test_MergeOrgUnit_NgayQuyetDinhSaiDinhDang_BaoLoi", async () => {
    // Tc9 – Dữ liệu: TC_UC1.12_12
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, decisionDate: "16-01-2026" })).rejects.toThrow("Ngày quyết định không hợp lệ");
    expectNoChange();
  });

  test("UT_UC1.12_10 Test_MergeOrgUnit_ChuaDinhKemFile_BaoLoi", async () => {
    // Tc10 – Dữ liệu: TC_UC1.12_15
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, decisionFile: "" })).rejects.toThrow("Vui lòng đính kèm file quyết định");
    expectNoChange();
  });

  test("UT_UC1.12_11 Test_MergeOrgUnit_ChuaChonLyDo_BaoLoi", async () => {
    // Tc11 – Dữ liệu: TC_UC1.12_16
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, reason: "" })).rejects.toThrow("Vui lòng chọn lý do sáp nhập");
    expectNoChange();
  });

  test("UT_UC1.12_12 Test_MergeOrgUnit_DonViNhanTrong_BaoLoi", async () => {
    // Tc12 – Dữ liệu: TC_UC1.12_17
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, targetId: "" })).rejects.toThrow("Đơn vị nhận sáp nhập không được để trống");
    expect(db.hasActiveManager).not.toHaveBeenCalled();
    expectNoChange();
  });

  test("UT_UC1.12_13 Test_MergeOrgUnit_DonViNhanDaGiaiThe_BaoLoi", async () => {
    // Tc13 – Dữ liệu: TC_UC1.12_18 (máy chủ kiểm tra lại dù danh sách đã lọc – RB7)
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, targetId: "u-tth" })).rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
    expect(db.hasActiveManager).not.toHaveBeenCalled();
    expectNoChange();
  });

  test("UT_UC1.12_14 Test_MergeOrgUnit_ConChucVuQuanLy_BaoLoi", async () => {
    // Tc14 – Dữ liệu: TC_UC1.12_21
    givenOrgData();
    await expect(mergeOrgUnit("u-pdt", D))
      .rejects.toThrow("Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập.");
    expectNoChange();
  });

  test("UT_UC1.12_15 Test_MergeOrgUnit_DonViCoDonViConKhongCoNhanSu_ChuyenDonViCon", async () => {
    // Tc15 – Dữ liệu: TC_UC1.12_35 (vòng lặp chạy 0 lần)
    givenOrgData();
    const res = await mergeOrgUnit("u-ck", { ...D, targetId: "u-ddt", reason: "Khác" });
    expect(res).toEqual({ moved: 0, message: "Sáp nhập thành công" });
    expect(db.moveEmployee).not.toHaveBeenCalled();
    expect(db.moveChildren).toHaveBeenCalledWith("u-ck", "u-ddt");
    expect(db.updateStatus).toHaveBeenCalledWith("u-ck", "merged");
    expect(db.insertHistory).toHaveBeenCalledWith("u-ck", "MERGE", {
      targetId: "u-ddt", decisionNo: D.decisionNo, decisionDate: D.decisionDate, effectiveOn: D.effectiveOn,
    });
  });

  test("UT_UC1.12_16 Test_MergeOrgUnit_DonViKhongTonTai_BaoLoi", async () => {
    // Tc16 – Dữ liệu bổ sung từ hộp trắng (giao diện chỉ chọn được đơn vị có trên cây)
    givenOrgData();
    await expect(mergeOrgUnit("id-khong-ton-tai", D)).rejects.toThrow("Đơn vị này không còn hoạt động");
    expectNoChange();
  });

  test("UT_UC1.12_17 Test_MergeOrgUnit_DonViNhanKhongTonTai_BaoLoi", async () => {
    // Tc17 – Dữ liệu bổ sung từ hộp trắng (danh sách Đơn vị nhận chỉ có đơn vị có thật)
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, targetId: "id-khong-ton-tai" })).rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
    expectNoChange();
  });

  test("UT_UC1.12_18 Test_MergeOrgUnit_DonViNhanLaDonViNut_BaoLoi", async () => {
    // Tc18 – Dữ liệu: TC_UC1.12_19
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, targetId: "u-ptnpm" })).rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
    expectNoChange();
  });

  test("UT_UC1.12_19 Test_MergeOrgUnit_DonViNhanLaChinhNo_BaoLoi", async () => {
    // Tc19 – Dữ liệu: TC_UC1.12_20
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, targetId: "u-ptb" })).rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
    expectNoChange();
  });

  test("UT_UC1.12_20 Test_MergeOrgUnit_DonViNhanLaDonViCon_BaoLoi", async () => {
    // Tc20 – Dữ liệu: TC_UC1.12_36
    givenOrgData();
    await expect(mergeOrgUnit("u-ck", { ...D, targetId: "u-oto" })).rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
    expect(db.findSubtreeIds).toHaveBeenCalledWith("u-ck");
    expectNoChange();
  });

  // Kiểm thử vòng lặp for ở câu 33: số lần lặp = số nhân sự trực tiếp, n = 5, k = 3.
  // Dữ liệu bổ sung từ hộp trắng (tcl0 … tcl(n+1)); đơn vị và bộ D lấy từ TC_UC1.12_22.
  test.each([
    ["tcl0", 0], ["tcl1", 1], ["tcl2", 2], ["tclk", 3], ["tcl(n-1)", 4], ["tcln", 5], ["tcl(n+1)", 6],
  ])("UT_UC1.12_%s Test_MergeOrgUnit_VongLap%iNhanSu_ChuyenDuNhanSu", async (_, m) => {
    const list = Array.from({ length: m }, (_, i) => ({ id: `CB20260${10 + i}` }));
    givenOrgData({ "u-ptb": list });
    const res = await mergeOrgUnit("u-ptb", D);
    expect(res).toEqual({ moved: m, message: "Sáp nhập thành công" });
    expect(db.moveEmployee).toHaveBeenCalledTimes(m);
    list.forEach((e, i) => expect(db.moveEmployee).toHaveBeenNthCalledWith(i + 1, e.id, "u-phc"));
    expect(db.updateStatus).toHaveBeenCalledWith("u-ptb", "merged");
  });
});
