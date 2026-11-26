import { beforeEach, describe, expect, test, vi } from "vitest";
import { db } from "../src/org-units/db";
import { createOrgUnit, dissolveOrgUnit, mergeOrgUnit } from "../src/org-units/org-units.service";

// Stub cho lớp DataAccess: mọi hàm db.xxx() thành vi.fn(), mỗi ca tự quy định giá trị trả về.
vi.mock("../src/org-units/db");

const KHOA_CNTT = { id: "u-cntt", unitCode: "CNTT", status: "active" };
const TT_TIN_HOC = { id: "u-tth", unitCode: "TTTH", status: "dissolved" };
const KHOA_MT = { id: "u-mt", unitCode: "MT", status: "active" };
const BM_TIN_UD = { id: "u-tud", unitCode: "BM-TUD", status: "active" };
const KHOA_TNN = { id: "u-tnn", unitCode: "TNN", status: "active" };
const P_THIET_BI = { id: "u-ptb", unitCode: "PTB", status: "active" };
const P_HANH_CHINH = { id: "u-phc", unitCode: "PHC", status: "active" };
const KHOA_CO_KHI = { id: "u-ck", unitCode: "CK", status: "active" };
const KHOA_DDT = { id: "u-ddt", unitCode: "DDT", status: "active" };

// findUnit(id) trả về đơn vị có trong "CSDL giả", không có thì trả về undefined.
function givenUnits(...units) {
  vi.mocked(db.findUnit).mockImplementation(async (id) => units.find((u) => u.id === id));
}

function employeesOf(n) {
  return Array.from({ length: n }, (_, i) => ({ id: `CB20260${10 + i}` }));
}

beforeEach(() => {
  vi.resetAllMocks();
});

// ---------------------------------------------------------------- UC 1.8
describe("createOrgUnit – UC 1.8 Tạo mới đơn vị tổ chức", () => {
  // Đơn vị cha lấy từ dữ liệu chuẩn của bảng ca kiểm thử hộp đen UC 1.8
  const TRUONG_TLU = { id: "u-tlu", unitCode: "TLU", status: "active" };
  const P_QUAN_TRI_SN = { id: "u-pqt-sn", unitCode: "PQT-SN", status: "merged" };

  test("UT_UC1.8_01 Test_CreateOrgUnit_DonViConCuaKhoaDangHoatDong_TaoThanhCong", async () => {
    // Dữ liệu: TC_UC1.8_28
    const data = { parentId: KHOA_CNTT.id, unitCode: "PTN-MANG", unitName: "Phòng thí nghiệm Mạng", unitType: "Phòng thí nghiệm", isLeaf: true };
    givenUnits(KHOA_CNTT);
    vi.mocked(db.findUnitByCode).mockResolvedValue(undefined);
    vi.mocked(db.insertUnit).mockResolvedValue({ id: "u-ptn-mang", ...data, status: "active" });

    const unit = await createOrgUnit(data);

    expect(unit.parentId, "đơn vị mới phải thuộc Khoa CNTT").toBe(KHOA_CNTT.id);
    expect(db.insertUnit).toHaveBeenCalledWith(data);
  });

  test("UT_UC1.8_02 Test_CreateOrgUnit_KhongCoDonViCha_TaoDonViGoc", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.8_02): giao diện luôn gửi đơn vị cha
    const data = { unitCode: "TT-DBCL", unitName: "Trung tâm Đảm bảo chất lượng" };
    vi.mocked(db.findUnitByCode).mockResolvedValue(undefined);
    vi.mocked(db.insertUnit).mockResolvedValue({ id: "u-dbcl", ...data, status: "active" });

    const unit = await createOrgUnit(data);

    expect(unit.unitCode).toBe("TT-DBCL");
    expect(db.findUnit, "không có parentId thì không tra cứu đơn vị cha").not.toHaveBeenCalled();
  });

  test("UT_UC1.8_03 Test_CreateOrgUnit_DonViChaKhongTonTai_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.8_03)
    givenUnits();

    await expect(createOrgUnit({ parentId: "id-khong-ton-tai", unitCode: "KT", unitName: "Khoa Kinh tế" }))
      .rejects.toThrow("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động");
    expect(db.insertUnit).not.toHaveBeenCalled();
  });

  test("UT_UC1.8_04 Test_CreateOrgUnit_DonViChaDaGiaiThe_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.8_01
    givenUnits(TT_TIN_HOC);

    await expect(createOrgUnit({ parentId: TT_TIN_HOC.id, unitCode: "KT", unitName: "Khoa Kinh tế" }))
      .rejects.toThrow("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động");
    expect(db.insertUnit).not.toHaveBeenCalled();
  });

  test("UT_UC1.8_05 Test_CreateOrgUnit_DonViChaDaSapNhap_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.8_02
    givenUnits(P_QUAN_TRI_SN);

    await expect(createOrgUnit({ parentId: P_QUAN_TRI_SN.id, unitCode: "KT", unitName: "Khoa Kinh tế" }))
      .rejects.toThrow("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động");
    expect(db.insertUnit).not.toHaveBeenCalled();
  });

  test("UT_UC1.8_06 Test_CreateOrgUnit_TrungMaDonVi_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.8_15
    givenUnits(TRUONG_TLU);
    vi.mocked(db.findUnitByCode).mockResolvedValue(KHOA_CNTT);

    await expect(createOrgUnit({ parentId: TRUONG_TLU.id, unitCode: "CNTT", unitName: "Khoa Kinh tế" }))
      .rejects.toThrow("Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.");
    expect(db.insertUnit).not.toHaveBeenCalled();
  });
});

// ---------------------------------------------------------------- UC 1.10
describe("dissolveOrgUnit – UC 1.10 Giải thể đơn vị tổ chức", () => {
  // Quyết định đầy đủ lấy từ bộ D của bảng ca kiểm thử hộp đen UC 1.10
  const QD = { decisionNo: "1250/QĐ-ĐHTL-TCCB-GT-2026", effectiveOn: "14/02/2026" };

  test("UT_UC1.10_01 Test_DissolveOrgUnit_CoDonViConVaChonDonViMoi_GiaiTheThanhCong", async () => {
    // Dữ liệu: TC_UC1.10_36
    givenUnits(KHOA_MT);
    vi.mocked(db.findActiveChildren).mockResolvedValue([{ id: "bm-1" }, { id: "bm-2" }]);

    const res = await dissolveOrgUnit(KHOA_MT.id, { ...QD, newParentId: KHOA_TNN.id });

    expect(res).toEqual({ message: "Giải thể đơn vị thành công" });
    expect(db.moveChildren).toHaveBeenCalledWith(KHOA_MT.id, KHOA_TNN.id);
    expect(db.updateStatus).toHaveBeenCalledWith(KHOA_MT.id, "dissolved");
  });

  test("UT_UC1.10_02 Test_DissolveOrgUnit_KhongCoDonViCon_GiaiTheThanhCong", async () => {
    // Dữ liệu: TC_UC1.10_22
    givenUnits(BM_TIN_UD);
    vi.mocked(db.findActiveChildren).mockResolvedValue([]);

    const res = await dissolveOrgUnit(BM_TIN_UD.id, QD);

    expect(res).toEqual({ message: "Giải thể đơn vị thành công" });
    expect(db.updateStatus).toHaveBeenCalledWith(BM_TIN_UD.id, "dissolved");
  });

  test("UT_UC1.10_03 Test_DissolveOrgUnit_KhongTimThayDonVi_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.10_03): giao diện chỉ chọn được đơn vị có trên cây
    givenUnits();

    await expect(dissolveOrgUnit("id-khong-ton-tai", QD)).rejects.toThrow("Không tìm thấy đơn vị tổ chức");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.10_04 Test_DissolveOrgUnit_DonViDaGiaiThe_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.10_01
    givenUnits(TT_TIN_HOC);

    await expect(dissolveOrgUnit(TT_TIN_HOC.id, QD)).rejects.toThrow("Đơn vị này không còn hoạt động");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.10_05 Test_DissolveOrgUnit_ThieuSoQuyetDinh_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.10_08 (Số quyết định để trống)
    givenUnits(BM_TIN_UD);

    await expect(dissolveOrgUnit(BM_TIN_UD.id, { effectiveOn: QD.effectiveOn }))
      .rejects.toThrow("Vui lòng nhập số và ngày hiệu lực của quyết định");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.10_06 Test_DissolveOrgUnit_ThieuNgayHieuLuc_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.10_04 (Ngày hiệu lực để trống)
    givenUnits(BM_TIN_UD);

    await expect(dissolveOrgUnit(BM_TIN_UD.id, { decisionNo: QD.decisionNo }))
      .rejects.toThrow("Vui lòng nhập số và ngày hiệu lực của quyết định");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.10_07 Test_DissolveOrgUnit_CoDonViConNhungChuaChonDonViMoi_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.10_17
    givenUnits(KHOA_MT);
    vi.mocked(db.findActiveChildren).mockResolvedValue([{ id: "bm-1" }, { id: "bm-2" }]);

    await expect(dissolveOrgUnit(KHOA_MT.id, QD))
      .rejects.toThrow("Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc");
    expect(db.moveChildren).not.toHaveBeenCalled();
    expect(db.updateStatus).not.toHaveBeenCalled();
  });
});

// ---------------------------------------------------------------- UC 1.12
describe("mergeOrgUnit – UC 1.12 Sáp nhập đơn vị tổ chức", () => {
  // 2 nhân sự của Phòng Thiết bị trong CSDL có sẵn của bảng ca kiểm thử hộp đen UC 1.12
  const NS_P_THIET_BI = [{ id: "CB2026011" }, { id: "CB2026013" }];

  test("UT_UC1.12_01 Test_MergeOrgUnit_DonViCo2NhanSu_ChuyenNhanSuVaSapNhap", async () => {
    // Dữ liệu: TC_UC1.12_22
    givenUnits(P_THIET_BI, P_HANH_CHINH);
    vi.mocked(db.findEmployees).mockResolvedValue(NS_P_THIET_BI);

    const res = await mergeOrgUnit(P_THIET_BI.id, P_HANH_CHINH.id);

    expect(res).toEqual({ moved: 2 });
    expect(db.moveEmployee).toHaveBeenCalledWith("CB2026011", P_HANH_CHINH.id);
    expect(db.moveEmployee).toHaveBeenCalledWith("CB2026013", P_HANH_CHINH.id);
    expect(db.updateStatus).toHaveBeenCalledWith(P_THIET_BI.id, "merged");
  });

  test("UT_UC1.12_02 Test_MergeOrgUnit_DonViKhongTonTai_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.12_02): giao diện chỉ chọn được đơn vị có trên cây
    givenUnits(P_HANH_CHINH);

    await expect(mergeOrgUnit("id-khong-ton-tai", P_HANH_CHINH.id)).rejects.toThrow("Đơn vị này không còn hoạt động");
  });

  test("UT_UC1.12_03 Test_MergeOrgUnit_DonViDaGiaiThe_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.12_01
    givenUnits(TT_TIN_HOC, P_HANH_CHINH);

    await expect(mergeOrgUnit(TT_TIN_HOC.id, P_HANH_CHINH.id)).rejects.toThrow("Đơn vị này không còn hoạt động");
  });

  test("UT_UC1.12_04 Test_MergeOrgUnit_DonViNhanKhongTonTai_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.12_04): danh sách Đơn vị nhận chỉ có đơn vị có thật
    givenUnits(P_THIET_BI);

    await expect(mergeOrgUnit(P_THIET_BI.id, "id-khong-ton-tai")).rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
    expect(db.moveEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.12_05 Test_MergeOrgUnit_SapNhapVaoChinhNo_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.12_20 (máy chủ phải từ chối dù giao diện đã ẩn đơn vị này)
    givenUnits(P_THIET_BI);

    await expect(mergeOrgUnit(P_THIET_BI.id, P_THIET_BI.id)).rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
    expect(db.moveEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.12_06 Test_MergeOrgUnit_DonViKhongCoNhanSu_SapNhapVoiMoved0", async () => {
    // Dữ liệu: TC_UC1.12_35 (Khoa Cơ khí không có nhân sự trực tiếp)
    givenUnits(KHOA_CO_KHI, KHOA_DDT);
    vi.mocked(db.findEmployees).mockResolvedValue([]);

    const res = await mergeOrgUnit(KHOA_CO_KHI.id, KHOA_DDT.id);

    expect(res).toEqual({ moved: 0 });
    expect(db.moveEmployee).not.toHaveBeenCalled();
    expect(db.updateStatus).toHaveBeenCalledWith(KHOA_CO_KHI.id, "merged");
  });

  // Hai ca dưới thiết kế theo đặc tả UC 1.12 (không có trong bộ ca hộp trắng).
  test("UT_UC1.12_07 Test_MergeOrgUnit_DonViNhanDaGiaiThe_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.12_18 (máy chủ phải từ chối dù giao diện đã ẩn đơn vị này)
    givenUnits(P_THIET_BI, TT_TIN_HOC);
    vi.mocked(db.findEmployees).mockResolvedValue(NS_P_THIET_BI);

    await expect(mergeOrgUnit(P_THIET_BI.id, TT_TIN_HOC.id),
      "đặc tả bước 5: đơn vị nhận phải đang hoạt động").rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
  });

  test("UT_UC1.12_08 Test_MergeOrgUnit_DonViCoDonViCon_ChuyenDonViConSangDonViNhan", async () => {
    // Dữ liệu: TC_UC1.12_35
    givenUnits(KHOA_CO_KHI, KHOA_DDT);
    vi.mocked(db.findActiveChildren).mockResolvedValue([{ id: "bm-ktck" }, { id: "bm-oto" }]);
    vi.mocked(db.findEmployees).mockResolvedValue([]);

    await mergeOrgUnit(KHOA_CO_KHI.id, KHOA_DDT.id);

    expect(db.moveChildren, "đặc tả bước 6: đơn vị con chuyển sang đơn vị nhận")
      .toHaveBeenCalledWith(KHOA_CO_KHI.id, KHOA_DDT.id);
  });

  // Kiểm thử vòng lặp for ở câu 8: số lần lặp = số nhân sự, n = 5.
  // Dữ liệu bổ sung từ hộp trắng (tcl0 … tcl(n+1)); đơn vị lấy từ TC_UC1.12_22.
  test.each([
    ["tcl0", 0], ["tcl1", 1], ["tcl2", 2], ["tclk", 3], ["tcl(n-1)", 4], ["tcln", 5], ["tcl(n+1)", 6],
  ])("UT_UC1.12_%s Test_MergeOrgUnit_VongLap_%i_NhanSu", async (_, n) => {
    givenUnits(P_THIET_BI, P_HANH_CHINH);
    vi.mocked(db.findEmployees).mockResolvedValue(employeesOf(n));

    const res = await mergeOrgUnit(P_THIET_BI.id, P_HANH_CHINH.id);

    expect(res).toEqual({ moved: n });
    expect(db.moveEmployee).toHaveBeenCalledTimes(n);
  });
});
