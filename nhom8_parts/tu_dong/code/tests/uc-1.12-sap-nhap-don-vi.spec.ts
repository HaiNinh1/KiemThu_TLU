// KIỂM THỬ TỰ ĐỘNG – UC 1.12: SÁP NHẬP ĐƠN VỊ TỔ CHỨC NHÂN SỰ (Nguyễn Hải Ninh)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.12_01 … TC_UC1.12_41.
import type { Page } from "@playwright/test";
import { invalidField, expect, expectMessage, isoDate, loginOk, test } from "./support/fixtures";
import {
  type StatusForm,
  fillStatusForm,
  lastEvent,
  openUnit,
  resetOrgStatusData,
  searchUnitOptions,
  staffRow,
  statusDialog,
  submitStatusForm,
  unitStatus,
} from "./support/org-status";

const TITLE = "Sáp nhập đơn vị";
const UNIT = { name: "Phòng Thiết bị", code: "PTB", staff: ["CB2026011", "CB2026013"] };
const X = (n: number) => "X".repeat(n);
const QD = "2150/QĐ-ĐHTL-TCCB-SN-2026"; // 25 ký tự
/** Bộ D – dữ liệu chuẩn. */
const D: StatusForm = {
  effectiveOn: "14/02/2026",
  decisionNo: QD,
  decisionOn: "16/01/2026",
  file: "QD_2150_SapNhap.pdf",
  reason: "Sáp nhập",
  target: "Phòng Hành chính",
};
const TARGET_PH = "Chọn đơn vị nhận sáp nhập...";

const MSG = {
  inactive: "Đơn vị này không còn hoạt động",
  effEmpty: "Ngày hiệu lực không được để trống",
  effInvalid: "Ngày hiệu lực không hợp lệ",
  noEmpty: "Số quyết định không được để trống",
  noChars: "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -",
  noLong: "Số quyết định không được vượt quá 50 ký tự",
  decEmpty: "Ngày quyết định không được để trống",
  decInvalid: "Ngày quyết định không hợp lệ",
  file: "Vui lòng đính kèm file quyết định",
  reason: "Vui lòng chọn lý do sáp nhập",
  target: "Đơn vị nhận sáp nhập không được để trống",
  manager: "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập.",
  success: "Sáp nhập thành công",
};

/** Bước 1: chọn đơn vị trên sơ đồ, chọn chức năng "Sáp nhập đơn vị". */
async function openMerge(page: Page, unitName: string) {
  await openUnit(page, unitName);
  await page.getByRole("button", { name: "Sáp nhập", exact: true }).click();
  await expect(statusDialog(page, TITLE)).toBeVisible();
}

async function expectUnchanged(code = UNIT.code, staff: readonly string[] = UNIT.staff, unit = UNIT.code) {
  expect((await unitStatus(code)).status, "đơn vị vẫn Đang hoạt động").toBe("active");
  for (const s of staff) {
    const row = await staffRow(s);
    expect(row.unit, `${s} vẫn thuộc đơn vị cũ`).toBe(unit);
    expect(row.work_status).toBe("working");
    expect(row.contracts).toBe("valid");
  }
}

test.describe("UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự", () => {
  test.beforeEach(async ({ page }) => {
    await resetOrgStatusData(); // CSDL được khôi phục về trạng thái có sẵn
    await loginOk(page, "CB001");
  });

  // ------------------------------------------------------------------ R1: đơn vị không còn hoạt động
  for (const [id, title, unit] of [
    ["TC_UC1.12_01", "Đơn vị đã giải thể", "Trung tâm Tin học"],
    ["TC_UC1.12_02", "Đơn vị đã sáp nhập", "Phòng Quản trị"],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openUnit(page, unit);
      await expect(page.getByRole("button", { name: "Sáp nhập", exact: true }), "chức năng bị vô hiệu hóa").toBeDisabled();
      await expectMessage(page, MSG.inactive);
      await expect(statusDialog(page, TITLE), "không mở biểu mẫu").toBeHidden();
    });
  }

  test("TC_UC1.12_03 – Nhấn \"Hủy\" trên biểu mẫu", async ({ page }) => {
    await openMerge(page, UNIT.name);
    await fillStatusForm(page, TITLE, D);
    await statusDialog(page, TITLE).getByRole("button", { name: "Hủy" }).click();
    await expect(statusDialog(page, TITLE)).toBeHidden();
    await expect(page, "quay lại sơ đồ cơ cấu tổ chức").toHaveURL(/\/org-units\/?$/);
    await expectUnchanged();
  });

  // ------------------------------------------------------------------ một trường sai
  const invalid: Array<[string, string, Partial<StatusForm>, string]> = [
    ["TC_UC1.12_04", "Ngày hiệu lực để trống", { effectiveOn: "" }, MSG.effEmpty],
    ["TC_UC1.12_05", "Ngày hiệu lực sai định dạng", { effectiveOn: "14-02-2026" }, MSG.effInvalid],
    ["TC_UC1.12_06", "Ngày hiệu lực ngày 00 (min-)", { effectiveOn: "00/02/2026" }, MSG.effInvalid],
    ["TC_UC1.12_07", "Ngày hiệu lực 29/02/2026 (max+)", { effectiveOn: "29/02/2026" }, MSG.effInvalid],
    ["TC_UC1.12_08", "Số quyết định để trống", { decisionNo: "" }, MSG.noEmpty],
    ["TC_UC1.12_09", "Số quyết định có ký tự đặc biệt", { decisionNo: "2150/QĐ-ĐHTL@2026" }, MSG.noChars],
    ["TC_UC1.12_10", "Số quyết định 51 ký tự (max+)", { decisionNo: QD + X(26) }, MSG.noLong],
    ["TC_UC1.12_11", "Ngày quyết định để trống", { decisionOn: "" }, MSG.decEmpty],
    ["TC_UC1.12_12", "Ngày quyết định sai định dạng", { decisionOn: "16-01-2026" }, MSG.decInvalid],
    ["TC_UC1.12_13", "Ngày quyết định ngày 00 (min-)", { decisionOn: "00/01/2026" }, MSG.decInvalid],
    ["TC_UC1.12_14", "Ngày quyết định 32/01/2026 (max+)", { decisionOn: "32/01/2026" }, MSG.decInvalid],
    ["TC_UC1.12_15", "Chưa đính kèm file quyết định", { file: null }, MSG.file],
    ["TC_UC1.12_16", "Chưa chọn lý do", { reason: null }, MSG.reason],
    ["TC_UC1.12_17", "Đơn vị nhận để trống", { target: null }, MSG.target],
    ["TC_UC1.12_38", "Số quyết định chỉ gồm khoảng trắng", { decisionNo: "   " }, MSG.noEmpty],
    ["TC_UC1.12_39", "Số quyết định có khoảng trắng ở giữa", { decisionNo: "2150/QĐ ĐHTL" }, MSG.noChars],
  ];
  for (const [id, title, change, message] of invalid) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openMerge(page, UNIT.name);
      await fillStatusForm(page, TITLE, { ...D, ...change });
      await submitStatusForm(page, TITLE);
      await expectMessage(page, message);
      if (id === "TC_UC1.12_04") {
        await expect.soft(invalidField(page, 'input[name="effectiveOn"]'), "đánh dấu trường Ngày hiệu lực").toHaveCount(1);
      }
      await expect(statusDialog(page, TITLE)).toBeVisible();
      await expectUnchanged();
    });
  }

  // ------------------------------------------------------------------ danh sách Đơn vị nhận
  const searches: Array<[string, string, string]> = [
    ["TC_UC1.12_18", "Tìm đơn vị đã giải thể trong danh sách Đơn vị nhận", "Trung tâm Tin học"],
    ["TC_UC1.12_19", "Tìm đơn vị nút trong danh sách Đơn vị nhận", "Phòng thí nghiệm Phần mềm"],
    ["TC_UC1.12_20", "Tìm chính đơn vị cần sáp nhập trong danh sách Đơn vị nhận", "Phòng Thiết bị"],
  ];
  for (const [id, title, name] of searches) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openMerge(page, UNIT.name);
      const options = await searchUnitOptions(page, TARGET_PH, name);
      expect(options, `"${name}" không có trong danh sách, không chọn được`).not.toContain(name);
    });
  }

  test("TC_UC1.12_21 – Đơn vị còn nhân sự giữ chức vụ quản lý", async ({ page }) => {
    await openMerge(page, "Phòng Đào tạo");
    await fillStatusForm(page, TITLE, D);
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.manager);
    await expectUnchanged("P_DT", ["CB2026030"], "P_DT");
  });

  // ------------------------------------------------------------------ sáp nhập thành công
  const ok: Array<[string, string, Partial<StatusForm>]> = [
    ["TC_UC1.12_22", "Sáp nhập thành công – giá trị danh nghĩa", {}],
    ["TC_UC1.12_23", "Ngày hiệu lực 01/02/2026 (min)", { effectiveOn: "01/02/2026" }],
    ["TC_UC1.12_24", "Ngày hiệu lực 02/02/2026 (min+)", { effectiveOn: "02/02/2026" }],
    ["TC_UC1.12_25", "Ngày hiệu lực 27/02/2026 (max-)", { effectiveOn: "27/02/2026" }],
    ["TC_UC1.12_26", "Ngày hiệu lực 28/02/2026 (max)", { effectiveOn: "28/02/2026" }],
    ["TC_UC1.12_27", "Số quyết định 1 ký tự (min)", { decisionNo: "8" }],
    ["TC_UC1.12_28", "Số quyết định 2 ký tự (min+)", { decisionNo: "85" }],
    ["TC_UC1.12_29", "Số quyết định 49 ký tự (max-)", { decisionNo: QD + X(24) }],
    ["TC_UC1.12_30", "Số quyết định 50 ký tự (max)", { decisionNo: QD + X(25) }],
    ["TC_UC1.12_31", "Ngày quyết định 01/01/2026 (min)", { decisionOn: "01/01/2026" }],
    ["TC_UC1.12_32", "Ngày quyết định 02/01/2026 (min+)", { decisionOn: "02/01/2026" }],
    ["TC_UC1.12_33", "Ngày quyết định 30/01/2026 (max-)", { decisionOn: "30/01/2026" }],
    ["TC_UC1.12_34", "Ngày quyết định 31/01/2026 (max)", { decisionOn: "31/01/2026" }],
  ];
  for (const [id, title, change] of ok) {
    test(`${id} – ${title}`, async ({ page }) => {
      const data = { ...D, ...change };
      await openMerge(page, UNIT.name);
      await fillStatusForm(page, TITLE, data);
      await submitStatusForm(page, TITLE);
      await expectMessage(page, MSG.success);
      await expect(statusDialog(page, TITLE)).toBeHidden();
      expect((await unitStatus(UNIT.code)).status, `"${UNIT.name}" Sáp nhập`).toBe("merged");
      for (const s of UNIT.staff) {
        const row = await staffRow(s);
        expect(row.unit, `${s} chuyển sang Phòng Hành chính`).toBe("PHC");
        expect(row.contracts, `${s} giữ nguyên trạng thái hợp đồng`).toBe("valid");
        expect(row.contract_status).toBe("valid");
        expect(row.work_status, `${s} "Đang công tác"`).toBe("working");
      }
      const ev = await lastEvent(UNIT.code, "MERGE");
      expect(ev, "có dòng lịch sử sáp nhập").not.toBeNull();
      expect(ev.decision_no).toBe(data.decisionNo);
      expect(ev.decision_on).toBe(isoDate(data.decisionOn));
      expect(ev.effective_on).toBe(isoDate(data.effectiveOn));
      expect(ev.merged_into).toBe("PHC");
    });
  }

  test("TC_UC1.12_35 – Sáp nhập đơn vị có đơn vị con", async ({ page }) => {
    await openMerge(page, "Khoa Cơ khí");
    await fillStatusForm(page, TITLE, { ...D, target: "Khoa Điện - Điện tử", reason: "Khác" });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.success);
    expect((await unitStatus("K_CK")).status, '"Khoa Cơ khí" Sáp nhập').toBe("merged");
    for (const [unit, staff] of [["BM-KTCK", "CB2026025"], ["BM-OTO", "CB2026024"]] as const) {
      const u = await unitStatus(unit);
      expect(u.status, `${unit} vẫn "Đang hoạt động"`).toBe("active");
      expect(u.parent, `${unit} hiển thị dưới Khoa Điện - Điện tử`).toBe("K_DDT");
      const s = await staffRow(staff);
      expect(s.unit, `${staff} vẫn thuộc ${unit}`).toBe(unit);
      expect(s.contracts).toBe("valid");
      expect(s.work_status).toBe("working");
    }
    await page.goto("/org-units");
    await page.getByPlaceholder("Tìm kiếm đơn vị...").fill("Bộ môn Ô tô");
    await expect(page.getByText("Khoa Điện - Điện tử", { exact: true })).toBeVisible();
    await expect(page.getByText("Bộ môn Ô tô", { exact: true })).toBeVisible();
  });

  test("TC_UC1.12_36 – Tìm đơn vị con của đơn vị cần sáp nhập trong danh sách Đơn vị nhận", async ({ page }) => {
    await openMerge(page, "Khoa Cơ khí");
    await fillStatusForm(page, TITLE, { ...D, target: null });
    for (const name of ["Bộ môn Ô tô", "Bộ môn Kỹ thuật cơ khí", "Khoa Cơ khí"]) {
      const options = await searchUnitOptions(page, TARGET_PH, name);
      expect.soft(options, `"${name}" không có trong danh sách, không chọn được`).not.toContain(name);
    }
  });

  test("TC_UC1.12_37 – Sáp nhập đơn vị có cả nhân sự và đơn vị con", async ({ page }) => {
    await openMerge(page, "Viện Thủy điện và Năng lượng tái tạo");
    await expect(statusDialog(page, TITLE).getByText("Phòng thí nghiệm Thủy lực"), "danh sách đơn vị con").toBeVisible();
    await fillStatusForm(page, TITLE, { ...D, target: "Khoa Điện - Điện tử", reason: "Tái cơ cấu" });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.success);
    expect((await unitStatus("V_TDNL")).status, "viện Sáp nhập").toBe("merged");
    for (const code of ["CB2026021", "CB2026022"]) {
      const r = await staffRow(code);
      expect(r.unit, `${code} chuyển sang Khoa Điện - Điện tử`).toBe("K_DDT");
      expect(r.contracts, `${code} giữ nguyên trạng thái hợp đồng`).toBe("valid");
      expect(r.work_status, `${code} "Đang công tác"`).toBe("working");
    }
    const u = await unitStatus("PTN-TL");
    expect(u.status, 'Phòng thí nghiệm Thủy lực vẫn "Đang hoạt động"').toBe("active");
    expect(u.parent, "hiển thị dưới Khoa Điện - Điện tử").toBe("K_DDT");
    expect((await staffRow("CB2026023")).unit, "CB2026023 vẫn thuộc Phòng thí nghiệm Thủy lực").toBe("PTN-TL");
  });

  test("TC_UC1.12_40 – Số quyết định có khoảng trắng đầu/cuối được bỏ", async ({ page }) => {
    await openMerge(page, UNIT.name);
    await fillStatusForm(page, TITLE, { ...D, decisionNo: "  85  " });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.success);
    expect((await unitStatus(UNIT.code)).status).toBe("merged");
    for (const s of UNIT.staff) expect((await staffRow(s)).unit, `${s} chuyển sang Phòng Hành chính`).toBe("PHC");
    const ev = await lastEvent(UNIT.code, "MERGE");
    expect(ev?.decision_no, "lịch sử lưu Số QĐ đã bỏ khoảng trắng").toBe("85");
  });

  test("TC_UC1.12_41 – Hai trường sai cùng lúc – chỉ báo trường đầu tiên", async ({ page }) => {
    await openMerge(page, UNIT.name);
    await fillStatusForm(page, TITLE, { ...D, effectiveOn: "", target: null });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.effEmpty);
    await expect(page.getByText(MSG.target), "không báo lỗi Đơn vị nhận").toHaveCount(0);
    const dlg = statusDialog(page, TITLE);
    await expect(dlg.locator('input[name="decisionNo"]'), "giữ Số QĐ").toHaveValue(D.decisionNo);
    await expect(dlg.locator('input[name="decisionOn"]'), "giữ Ngày QĐ").toHaveValue(isoDate(D.decisionOn));
    await expect(dlg.getByText(D.file!), "giữ File").toBeVisible();
    await expect(dlg.locator('button[role="combobox"]'), "giữ Lý do").toHaveText(new RegExp(D.reason!));
    await expectUnchanged();
  });
});
