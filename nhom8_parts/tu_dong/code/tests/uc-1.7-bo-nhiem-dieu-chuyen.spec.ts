// KIỂM THỬ TỰ ĐỘNG – UC 1.7: BỔ NHIỆM VÀ ĐIỀU CHUYỂN NHÂN SỰ CHO ĐƠN VỊ TỔ CHỨC NHÂN SỰ (Nguyễn Hồng Phúc)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.7_01 … TC_UC1.7_30.
// Ngày trong bảng ca tính theo "hôm nay" 09/10/2026 – xem sd() trong support/contracts.ts.
import type { Page } from "@playwright/test";
import { sql } from "./support/db";
import { expect, expectMessage, expectMessageSoft, loginTccb, test, typeDate } from "./support/fixtures";
import { ensureContractTypes, sd, sdIso, setupStaff } from "./support/contracts";
import { ensureUnit, unitId } from "./support/test-data";

const MSG = {
  inactiveUnit: "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm",
  missingSource: "Vui lòng chọn đơn vị nguồn để điều chuyển",
  sameUnit: "Đơn vị nguồn không được trùng đơn vị đích",
  missingRequired: "Vui lòng nhập đầy đủ thông tin",
  invalidDate: "Ngày bắt đầu không hợp lệ",
  pastDate: "Ngày bắt đầu không được ở trong quá khứ",
  terminated: "Nhân sự đã thôi việc, không thể bổ nhiệm",
  noValidContract: "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm",
  alreadyHere: "Nhân sự đã được bổ nhiệm tại đơn vị này",
  mustTransfer: "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển",
  beforeFounded: "Ngày bắt đầu không được trước ngày thành lập đơn vị",
  afterContract: "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự",
  headExists: "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới",
  success: "Bổ nhiệm thành công",
};

async function activeAssignmentRow(staffCode: string) {
  const [r] = await sql(
    `select a.id, a.org_unit_id, o.unit_name, a.position_title, a.started_on::text started_on,
            a.ended_on::text ended_on, e.work_status
       from employee_assignments a
       join employees e on e.id = a.employee_id
       join org_units o on o.id = a.org_unit_id
      where e.staff_code = $1 and a.ended_on is null order by a.created_at desc limit 1`,
    [staffCode],
  );
  return r ?? null;
}

/** Mở một bổ nhiệm đang hiệu lực (chưa có ngày kết thúc) cho nhân sự tại đơn vị. */
async function openAssignment(code: string, unitCode: string, position: string, startedOn: string) {
  await sql(
    `insert into employee_assignments (employee_id, org_unit_id, position_title, event_type, started_on)
     select e.id, u.id, $3, 'APPOINT', $4 from employees e, org_units u where e.staff_code = $1 and u.unit_code = $2`,
    [code, unitCode, position, sdIso(startedOn)],
  );
}

/** Đặt trạng thái công tác / đơn vị / chức vụ hiện tại của nhân sự (không qua giao diện). */
async function setWork(code: string, workStatus: string, unitCode: string | null, position: string | null) {
  await sql(
    `update employees set work_status = $2, current_org_unit_id = (select id from org_units where unit_code = $3),
            current_position_title = $4 where staff_code = $1`,
    [code, workStatus, unitCode, position],
  );
}

/** CSDL có sẵn của UC 1.7 (khôi phục trước mỗi ca), ngày đã dời theo "hôm nay" (sd). */
async function resetAssignments() {
  await ensureContractTypes();
  await ensureUnit({ code: "CNTT", name: "Khoa CNTT", type: "KHOA", parent: "TRUONG" });
  await ensureUnit({ code: "K_CK", name: "Khoa Cơ khí", type: "KHOA", parent: null });
  await ensureUnit({ code: "PTB", name: "Phòng Thiết bị", type: "PHONG", parent: "TRUONG" });
  await ensureUnit({ code: "DVM", name: "Đơn vị mới", type: "PHONG", parent: "TRUONG" });
  for (const [code, founded] of [["CNTT", "01/09/2000"], ["K_CK", "01/09/2005"], ["PTB", "01/01/2010"], ["DVM", "15/10/2026"]]) {
    await sql("update org_units set founded_on = $2 where unit_code = $1", [code, sdIso(founded!)]);
  }
  const valid = { from: "01/01/2026", to: "31/12/2027", status: "valid" };
  await setupStaff("CB2026010", "Tạ Thị Uyên", "valid", [{ no: "HĐ-2026-010", ...valid }]);
  await setupStaff("CB2026012", "Lâm Văn Bảo", "renewal_wait", [{ no: "HĐ-2024-012", from: "01/11/2024", to: "31/10/2026", status: "renewal_wait" }]);
  await setupStaff("CB2026011", "Đặng Văn Tú", "valid", [{ no: "HĐ-2026-011", ...valid }]);
  await setupStaff("CB2026013", "Hồ Thị Mai", "valid", [{ no: "HĐ-2026-013", ...valid }]);
  await setupStaff("CB2026001", "Lê Thị Hoa", "valid", [{ no: "HĐ-2025-001", from: "01/09/2025", to: "31/08/2028", status: "valid" }]);
  await setupStaff("CB2026015", "Phan Văn Long", "none", []);
  await setupStaff("CB2026016", "Kha Văn Cường", "valid", [{ no: "HĐ-2025-016", from: "01/09/2025", to: "31/08/2028", status: "valid" }]);
  const codes = ["CB2026010", "CB2026011", "CB2026012", "CB2026013", "CB2026001", "CB2026015", "CB2026016", "CB2025108"];
  await sql("delete from employee_assignments where employee_id in (select id from employees where staff_code = any($1))", [codes]);
  await setWork("CB2026010", "pending", null, null);
  await setWork("CB2026012", "pending", null, null);
  await setWork("CB2026015", "pending", null, null);
  await setWork("CB2026011", "working", "PTB", "Chuyên viên");
  await openAssignment("CB2026011", "PTB", "Chuyên viên", "01/01/2026");
  await setWork("CB2026013", "pending", null, null); // "Đang chờ xét" nhưng còn bổ nhiệm mở ở Phòng Thiết bị
  await openAssignment("CB2026013", "PTB", "Chuyên viên", "01/01/2026");
  await setWork("CB2026001", "working", "CNTT", "Giảng viên");
  await openAssignment("CB2026001", "CNTT", "Giảng viên", "01/09/2025");
  await setWork("CB2026016", "working", "K_CK", "Trưởng khoa"); // Khoa Cơ khí đã có Trưởng khoa
  await openAssignment("CB2026016", "K_CK", "Trưởng khoa", "01/09/2025");
  await setWork("CB2025108", "terminated", null, null);
}

test.describe("UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự", () => {
  test.beforeEach(async ({ page }) => {
    await resetAssignments();
    await loginTccb(page);
  });

  async function gotoUnitStaff(page: Page, unitCode: string) {
    const id = await unitId(unitCode);
    await page.goto(`/org-units/${id}/staff`);
  }

  /** Gõ từ khóa vào ô chọn (Combobox có ô nhập) và chọn gợi ý. Không có gợi ý → ghi chú, ô vẫn trống. */
  async function pickComboboxOption(page: Page, placeholder: string, keyword: string) {
    const picked = await tryPick(page, placeholder, keyword);
    if (!picked) {
      test.info().annotations.push({ type: "Ghi chú", description: `Ô "${placeholder}" không gợi ý "${keyword}" – không chọn được` });
    }
    return picked;
  }

  /** Gõ từ khóa vào ô chọn; chọn gợi ý nếu có. Trả về false khi hệ thống không gợi ý (ô vẫn trống). */
  async function tryPick(page: Page, placeholder: string, keyword: string) {
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    const box = dlg.getByPlaceholder(placeholder);
    await box.click();
    await box.fill(keyword);
    // Chờ danh sách gợi ý tải xong (Combobox gọi API theo từ khóa)
    await page.waitForTimeout(500);
    await expect(page.locator("[cmdk-list] svg.animate-spin")).toHaveCount(0, { timeout: 10_000 });
    const option = page.getByRole("option", { name: new RegExp(keyword) });
    if (!(await option.first().isVisible({ timeout: 5_000 }).catch(() => false))) {
      await dlg.getByRole("heading", { name: "Bổ nhiệm nhân sự" }).click(); // đóng danh sách, giữ hộp thoại
      return false;
    }
    await option.first().click();
    return true;
  }

  async function pickPosition(page: Page, title: string) {
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await dlg.getByRole("combobox").last().click();
    await page.getByRole("option", { name: title, exact: true }).click();
  }

  test("TC_UC1.7_01 – Đơn vị đích đã giải thể", async ({ page }) => {
    await gotoUnitStaff(page, "TTTH");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    await expectMessage(page, MSG.inactiveUnit);
    await expect(page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" })).toHaveCount(0);
  });

  test("TC_UC1.7_02 – Đơn vị đích đã sáp nhập", async ({ page }) => {
    await gotoUnitStaff(page, "PQT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    await expectMessage(page, MSG.inactiveUnit);
    await expect(page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" })).toHaveCount(0);
  });

  test("TC_UC1.7_03 – Nhấn Hủy trên hộp thoại", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await typeDate(dlg.locator('input[type="date"]'), sd("20/05/2027"));
    await dlg.getByRole("button", { name: "Hủy" }).click();
    await expect(dlg).toHaveCount(0);
    expect(await activeAssignmentRow("CB2026010")).toBeNull();
  });

  test("TC_UC1.7_04 – Điều chuyển nhưng chưa chọn Đơn vị nguồn", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await dlg.getByRole("button", { name: "Điều chuyển từ đơn vị khác" }).click();
    await typeDate(dlg.locator('input[type="date"]'), sd("20/05/2027"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.missingRequired);
  });

  test("TC_UC1.7_05 – Đơn vị nguồn trùng Đơn vị đích", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await dlg.getByRole("button", { name: "Điều chuyển từ đơn vị khác" }).click();
    await expect(dlg.getByPlaceholder("Chọn đơn vị nguồn...")).toBeVisible();
    // Giao diện lọc bỏ đơn vị đích khỏi danh sách đơn vị nguồn; kiểm tra bảo vệ nghiệp vụ ở máy chủ
    await expectMessageSoft(page, MSG.sameUnit);
  });

  test("TC_UC1.7_06 – Chưa chọn nhân sự", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await typeDate(dlg.locator('input[type="date"]'), sd("20/05/2027"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.missingRequired);
  });

  test("TC_UC1.7_07 – Ngày bắt đầu để trống", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
    await typeDate(dlg.locator('input[type="date"]'), sd(""));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.missingRequired);
  });

  test("TC_UC1.7_08 – Ngày bắt đầu không có thật (31/11/2026)", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
    await typeDate(dlg.locator('input[type="date"]'), sd("31/11/2026"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.invalidDate);
  });

  test("TC_UC1.7_09 – Ngày bắt đầu ở quá khứ (min-)", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
    await typeDate(dlg.locator('input[type="date"]'), sd("08/10/2026"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.pastDate);
  });

  test("TC_UC1.7_10 – Nhân sự đã thôi việc (CB2025108)", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2025108");
    await expectMessageSoft(page, MSG.terminated);
  });

  test("TC_UC1.7_11 – Nhân sự chưa có hợp đồng hợp lệ (CB2026015)", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026015");
    await expectMessageSoft(page, MSG.noValidContract);
  });

  test("TC_UC1.7_12 – Nhân sự đã bổ nhiệm tại đơn vị đích (CB2026001)", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await dlg.getByRole("button", { name: "Điều chuyển từ đơn vị khác" }).click();
    await expectMessageSoft(page, MSG.alreadyHere);
  });

  test("TC_UC1.7_13 – Nhân sự đang ở đơn vị khác nhưng chọn Chờ xét", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026011");
    await expectMessageSoft(page, MSG.mustTransfer);
  });

  test("TC_UC1.7_14 – Ngày bắt đầu trước ngày thành lập đơn vị", async ({ page }) => {
    await gotoUnitStaff(page, "DVM");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
    await typeDate(dlg.locator('input[type="date"]'), sd("10/10/2026"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.beforeFounded);
  });

  test("TC_UC1.7_15 – Ngày bắt đầu sau ngày hết hạn HĐ (max+)", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
    await typeDate(dlg.locator('input[type="date"]'), sd("01/01/2028"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.afterContract);
  });

  test("TC_UC1.7_16 – Đơn vị đã có người giữ chức vụ trưởng", async ({ page }) => {
    await gotoUnitStaff(page, "K_CK");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
    await pickPosition(page, "Trưởng khoa");
    await typeDate(dlg.locator('input[type="date"]'), sd("20/05/2027"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.headExists);
  });

  const dateBoundaries: Array<[string, string, string]> = [
    ["TC_UC1.7_17", "Bổ nhiệm thành công – danh nghĩa", "20/05/2027"],
    ["TC_UC1.7_18", "Ngày bắt đầu là hôm nay (min)", "09/10/2026"],
    ["TC_UC1.7_19", "Ngày bắt đầu là ngày mai (min+)", "10/10/2026"],
    ["TC_UC1.7_20", "Ngày bắt đầu trước hết hạn HĐ 1 ngày (max-)", "30/12/2027"],
    ["TC_UC1.7_21", "Ngày bắt đầu đúng ngày hết hạn HĐ (max)", "31/12/2027"],
  ];

  for (const [id, title, startedOn] of dateBoundaries) {
    test(`${id} – ${title}`, async ({ page }) => {
      await gotoUnitStaff(page, "CNTT");
      await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
      const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
      await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
      await typeDate(dlg.locator('input[type="date"]'), sd(startedOn));
      await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
      await expectMessageSoft(page, MSG.success);
      const row = await activeAssignmentRow("CB2026010");
      expect(row?.started_on).toBe(sdIso(startedOn));
      expect(row?.work_status).toBe("working");
    });
  }

  test("TC_UC1.7_22 – Bổ nhiệm nhân sự HĐ Chờ gia hạn làm Trưởng khoa", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026012");
    await pickPosition(page, "Trưởng khoa");
    await typeDate(dlg.locator('input[type="date"]'), sd("15/10/2026"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.success);
    const row = await activeAssignmentRow("CB2026012");
    expect(row?.position_title).toBe("Trưởng khoa");
    expect(row?.work_status).toBe("working");
  });

  test("TC_UC1.7_23 – Điều chuyển nhân sự từ đơn vị khác", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await dlg.getByRole("button", { name: "Điều chuyển từ đơn vị khác" }).click();
    await pickComboboxOption(page, "Chọn đơn vị nguồn...", "Phòng Thiết bị");
    await pickComboboxOption(page, "Tìm kiếm nhân sự đang công tác...", "CB2026011");
    await pickPosition(page, "Giảng viên");
    await typeDate(dlg.locator('input[type="date"]'), sd("15/10/2026"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.success);
    const row = await activeAssignmentRow("CB2026011");
    expect(row?.position_title).toBe("Giảng viên");
    expect(row?.started_on).toBe(sdIso("15/10/2026"));
  });

  /** Bộ chuẩn Điều chuyển (như TC_UC1.7_23) với đơn vị nguồn / nhân sự thay theo cột Dữ liệu. */
  async function transfer(page: Page, source: string, staffCode: string) {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await dlg.getByRole("button", { name: "Điều chuyển từ đơn vị khác" }).click();
    await tryPick(page, "Chọn đơn vị nguồn...", source);
    const picked = await tryPick(page, "Tìm kiếm nhân sự đang công tác...", staffCode);
    if (picked) await pickPosition(page, "Giảng viên");
    await typeDate(dlg.locator('input[type="date"]'), sd("15/10/2026"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    return picked;
  }

  test("TC_UC1.7_24 – Điều chuyển sai đơn vị nguồn", async ({ page }) => {
    const before = await activeAssignmentRow("CB2026011");
    await transfer(page, "Khoa Cơ khí", "CB2026011");
    await expectMessageSoft(page, "Nhân sự không đang công tác tại đơn vị nguồn đã chọn");
    expect((await activeAssignmentRow("CB2026011"))?.unit_name, "vẫn ở Phòng Thiết bị").toBe(before?.unit_name ?? "Phòng Thiết bị");
  });

  test("TC_UC1.7_25 – Đơn vị nguồn đã giải thể", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await dlg.getByRole("button", { name: "Điều chuyển từ đơn vị khác" }).click();
    expect(await tryPick(page, "Chọn đơn vị nguồn...", "Trung tâm Tin học"), "không gợi ý đơn vị đã giải thể").toBe(false);
    await expect(dlg.getByPlaceholder("Chọn đơn vị nguồn..."), "ô vẫn trống").toHaveValue("");
    await typeDate(dlg.locator('input[type="date"]'), sd("15/10/2026"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.missingSource);
  });

  test("TC_UC1.7_26 – Nhân sự chờ xét nhưng còn bổ nhiệm mở", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026013");
    await typeDate(dlg.locator('input[type="date"]'), sd("20/05/2027"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.mustTransfer);
    const [{ n }] = await sql(
      `select count(*)::int n from employee_assignments a join employees e on e.id = a.employee_id
        where e.staff_code = 'CB2026013' and a.ended_on is null`,
    );
    expect(n, "không tạo bổ nhiệm thứ hai đang mở").toBe(1);
  });

  for (const [id, title, startedOn, ok] of [
    ["TC_UC1.7_27", "Ngày bắt đầu trước ngày thành lập 1 ngày (min-)", "14/10/2026", false],
    ["TC_UC1.7_28", "Ngày bắt đầu đúng ngày thành lập (min)", "15/10/2026", true],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await gotoUnitStaff(page, "DVM");
      await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
      const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
      await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
      await typeDate(dlg.locator('input[type="date"]'), sd(startedOn));
      await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
      if (!ok) {
        await expectMessageSoft(page, MSG.beforeFounded);
        expect(await activeAssignmentRow("CB2026010")).toBeNull();
        return;
      }
      await expectMessageSoft(page, MSG.success);
      const row = await activeAssignmentRow("CB2026010");
      expect(row?.unit_name).toBe("Đơn vị mới");
      expect(row?.started_on).toBe(sdIso(startedOn));
      expect(row?.work_status).toBe("working");
    });
  }

  test("TC_UC1.7_29 – Điều chuyển nhân sự đang chờ xét", async ({ page }) => {
    await transfer(page, "Phòng Thiết bị", "CB2026010");
    await expectMessageSoft(page, "Nhân sự không đang công tác tại đơn vị nguồn đã chọn");
    expect(await activeAssignmentRow("CB2026010")).toBeNull();
    const [e] = await sql(`select work_status from employees where staff_code = 'CB2026010'`);
    expect(e?.work_status, "vẫn Đang chờ xét").toBe("pending");
  });

  test("TC_UC1.7_30 – Điều chuyển nhân sự đã thôi việc", async ({ page }) => {
    await transfer(page, "Phòng Thiết bị", "CB2025108");
    await expectMessageSoft(page, MSG.terminated);
    expect(await activeAssignmentRow("CB2025108")).toBeNull();
  });
});
