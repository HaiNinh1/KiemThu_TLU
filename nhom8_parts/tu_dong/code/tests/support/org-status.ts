// Dùng chung cho UC 1.10 (Giải thể) và UC 1.12 (Sáp nhập): dữ liệu có sẵn và thao tác trên
// hộp thoại "Giải thể đơn vị" / "Sáp nhập đơn vị" của trang chi tiết đơn vị.
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { Page } from "@playwright/test";
import { sql } from "./db";
import { expect, test, typeDate } from "./fixtures";
import { ensureContract, ensureEmployee, ensureUnit } from "./test-data";

const here = path.dirname(fileURLToPath(import.meta.url));
export const FILES_DIR = path.resolve(here, "../files");

/** Nhân sự kiểm thử của hai UC: mã, họ tên, đơn vị, chức vụ. */
export const ORG_STAFF = [
  // UC 1.10
  { code: "CB2026001", name: "Lê Thị Hoa", unit: "BM-THUD", position: "Giảng viên" },
  { code: "CB2026002", name: "Trần Văn Hùng", unit: "BM-THUD", position: "Giảng viên" },
  { code: "CB2026003", name: "Phạm Văn Khải", unit: "BM-KTMT", position: "Giảng viên" },
  { code: "CB2026004", name: "Ngô Thị Lan", unit: "BM-QLMT", position: "Giảng viên" },
  { code: "CB2026005", name: "Vũ Minh Đức", unit: "K_LLD", position: "Trưởng khoa" },
  { code: "CB2026006", name: "Mai Văn Biển", unit: "BM-CTB", position: "Trưởng bộ môn" },
  // UC 1.12
  { code: "CB2026011", name: "Đặng Văn Tú", unit: "PTB", position: "Chuyên viên" },
  { code: "CB2026013", name: "Hồ Thị Mai", unit: "PTB", position: "Chuyên viên" },
  { code: "CB2026025", name: "Bùi Văn Nam", unit: "BM-KTCK", position: "Giảng viên" },
  { code: "CB2026024", name: "Lý Thị Thu", unit: "BM-OTO", position: "Giảng viên" },
  { code: "CB2026030", name: "Đinh Quang Huy", unit: "P_DT", position: "Trưởng phòng" },
  { code: "CB2026021", name: "Tạ Văn Thủy", unit: "V_TDNL", position: "Giảng viên" },
  { code: "CB2026022", name: "Lương Thị Điện", unit: "V_TDNL", position: "Chuyên viên" },
  { code: "CB2026023", name: "Bùi Văn Nam", unit: "PTN-TL", position: "Giảng viên" },
] as const;

/**
 * Khôi phục "CSDL có sẵn" của UC 1.10 và UC 1.12 (chạy trước mỗi ca):
 * đơn vị đang hoạt động đúng đơn vị cha, nhân sự "Đang công tác" có hợp đồng "Còn hiệu lực".
 */
export async function resetOrgStatusData() {
  // UC 1.10
  await ensureUnit({ code: "BM-THUD", name: "Bộ môn Tin học ứng dụng", type: "BO_MON", parent: "CNTT" });
  await ensureUnit({ code: "K_MT", name: "Khoa Môi trường", type: "KHOA", parent: null });
  await ensureUnit({ code: "BM-KTMT", name: "Bộ môn Kỹ thuật môi trường", type: "BO_MON", parent: "K_MT" });
  await ensureUnit({ code: "BM-QLMT", name: "Bộ môn Quản lý môi trường", type: "BO_MON", parent: "K_MT" });
  await ensureUnit({ code: "KTTNN", name: "Khoa Kỹ thuật tài nguyên nước", type: "KHOA", parent: "TRUONG" });
  await ensureUnit({ code: "K_LLD", name: "Khoa Lý luận chính trị", type: "KHOA", parent: null });
  // Hệ thống không có loại "Viện" – dùng loại Trung tâm
  await ensureUnit({ code: "V_KTB", name: "Viện Kỹ thuật biển", type: "TRUNG_TAM", parent: "TRUONG" });
  await ensureUnit({ code: "BM-CTB", name: "Bộ môn Công trình biển", type: "BO_MON", parent: "V_KTB" });
  // UC 1.12
  await ensureUnit({ code: "PTB", name: "Phòng Thiết bị", type: "PHONG", parent: "TRUONG" });
  await ensureUnit({ code: "K_CK", name: "Khoa Cơ khí", type: "KHOA", parent: null });
  await ensureUnit({ code: "BM-KTCK", name: "Bộ môn Kỹ thuật cơ khí", type: "BO_MON", parent: "K_CK" });
  await ensureUnit({ code: "BM-OTO", name: "Bộ môn Ô tô", type: "BO_MON", parent: "K_CK" });
  await ensureUnit({ code: "PHC", name: "Phòng Hành chính", type: "PHONG", parent: "TRUONG" });
  await ensureUnit({ code: "K_DDT", name: "Khoa Điện - Điện tử", type: "KHOA", parent: null });
  await ensureUnit({ code: "P_DT", name: "Phòng Đào tạo", type: "PHONG", parent: "TRUONG" });
  await ensureUnit({ code: "V_TDNL", name: "Viện Thủy điện và Năng lượng tái tạo", type: "TRUNG_TAM", parent: "TRUONG" });
  await ensureUnit({ code: "PTN-TL", name: "Phòng thí nghiệm Thủy lực", type: "PHONG_THI_NGHIEM", parent: "V_TDNL" });
  for (const s of ORG_STAFF) {
    const id = await ensureEmployee({ code: s.code, name: s.name, unitCode: s.unit, position: s.position });
    await sql("delete from employee_assignments where employee_id = $1", [id]);
    // Bỏ hợp đồng do UC khác tạo cho cùng mã nhân sự (ví dụ UC 1.7) – mỗi nhân sự chỉ có 1 HĐ "Còn hiệu lực"
    await sql("delete from employment_contracts where employee_id = $1 and contract_no <> $2", [id, `HD-N8-${s.code}`]);
    await ensureContract({ contractNo: `HD-N8-${s.code}`, employeeId: id, unitCode: s.unit });
  }
  // Gỡ nhân sự ngoài danh sách khỏi các đơn vị của hai UC (ví dụ Trưởng khoa Cơ khí của UC 1.7)
  const codes = ORG_STAFF.map((s) => s.code);
  const units = [...new Set(ORG_STAFF.map((s) => s.unit)), "K_MT", "KTTNN", "V_KTB", "V_TDNL", "K_CK", "PHC", "K_DDT"];
  await sql(
    `delete from employee_assignments a using employees e, org_units u
      where e.id = a.employee_id and u.id = a.org_unit_id and u.unit_code = any($1) and e.staff_code <> all($2)`,
    [units, codes],
  );
  await sql(
    `update employees e set current_org_unit_id = null, current_position_title = null
       from org_units u where u.id = e.current_org_unit_id and u.unit_code = any($1) and e.staff_code <> all($2)`,
    [units, codes],
  );
}

export async function unitStatus(code: string) {
  const [row] = await sql(
    `select c.status, p.unit_code parent from org_units c left join org_units p on p.id = c.parent_id where c.unit_code = $1`,
    [code],
  );
  return row as { status: string; parent: string | null };
}

export async function staffRow(code: string) {
  const [row] = await sql(
    `select e.work_status, e.contract_status, u.unit_code unit,
            (select string_agg(status, ',') from employment_contracts c where c.employee_id = e.id) contracts
       from employees e left join org_units u on u.id = e.current_org_unit_id where e.staff_code = $1`,
    [code],
  );
  return row as { work_status: string; contract_status: string; unit: string | null; contracts: string };
}

export async function lastEvent(code: string, type: "DISSOLVE" | "MERGE") {
  const [row] = await sql(
    `select ev.decision_no, ev.decision_on::text decision_on, ev.effective_on::text effective_on, ev.reason,
            m.unit_code merged_into
       from org_unit_status_events ev join org_units u on u.id = ev.org_unit_id
       left join org_units m on m.id = ev.merged_into_org_unit_id
      where u.unit_code = $1 and ev.event_type = $2 order by ev.created_at desc limit 1`,
    [code, type],
  );
  return row ?? null;
}

// ----------------------------------------------------------------------------------------------
// Thao tác trên giao diện
// ----------------------------------------------------------------------------------------------

const treeRow = (page: Page, name: string) =>
  page.locator("div.group.rounded-md", { has: page.getByText(name, { exact: true }) });

/** Chọn đơn vị trên sơ đồ cơ cấu tổ chức (ô tìm kiếm + biểu tượng "xem") → trang chi tiết đơn vị. */
export async function openUnit(page: Page, name: string) {
  await page.goto("/org-units");
  await page.getByPlaceholder("Tìm kiếm đơn vị...").fill(name);
  const row = treeRow(page, name);
  await row.locator("button:has(svg.lucide-eye)").click();
  await expect(page).toHaveURL(/\/org-units\/[0-9a-f-]{36}/);
  await expect(page.getByText("Trạng thái:")).toBeVisible();
}

export type StatusForm = {
  effectiveOn: string;
  decisionNo: string;
  decisionOn: string;
  file: string | null;
  reason: string | null;
  childAction?: "A" | "B";
  newParent?: string | null; // UC 1.10 – Tùy chọn B
  target?: string | null; // UC 1.12 – Đơn vị nhận sáp nhập
};

export const statusDialog = (page: Page, title: string) => page.getByRole("dialog", { name: title });

/** Chọn một đơn vị trong ô chọn có tìm kiếm (Combobox) của hộp thoại. */
export async function pickUnit(page: Page, placeholder: string, name: string) {
  const input = page.getByPlaceholder(placeholder);
  await input.click();
  const response = page.waitForResponse((r) => r.url().includes("/api/org-units/dropdown") && r.url().includes("search="));
  await input.fill(name);
  await response;
  await page.getByRole("option", { name, exact: true }).click();
}

/** Gõ tìm một đơn vị trong ô chọn và trả về các lựa chọn hệ thống đưa ra. */
export async function searchUnitOptions(page: Page, placeholder: string, name: string) {
  const input = page.getByPlaceholder(placeholder);
  await input.click();
  const response = page.waitForResponse((r) => r.url().includes("/api/org-units/dropdown") && r.url().includes("search="));
  await input.fill(name);
  await response;
  await expect(page.locator("[cmdk-list] svg.animate-spin")).toHaveCount(0);
  return page.locator("[cmdk-item]").allInnerTexts();
}

/** Bước 2: nhập biểu mẫu Giải thể / Sáp nhập. */
export async function fillStatusForm(page: Page, title: string, d: StatusForm) {
  const dlg = statusDialog(page, title);
  await expect(dlg).toBeVisible();
  await typeDate(dlg.locator('input[name="effectiveOn"]'), d.effectiveOn);
  await dlg.locator('input[name="decisionNo"]').fill(d.decisionNo);
  await typeDate(dlg.locator('input[name="decisionOn"]'), d.decisionOn);
  if (d.file) {
    await dlg.locator('input[type="file"]').setInputFiles(path.join(FILES_DIR, d.file));
    await expect(dlg.getByText(d.file)).toBeVisible(); // đã tải file lên
  }
  if (d.reason) {
    await dlg.locator('button[role="combobox"]').click();
    await page.getByRole("option", { name: d.reason, exact: true }).click();
  }
  if (d.childAction === "B") await dlg.locator("#child-reassign").click();
  if (d.childAction === "A") await dlg.locator("#child-dissolve").click();
  if (d.newParent) await pickUnit(page, "Chọn đơn vị quản lý mới...", d.newParent);
  if (d.target) await pickUnit(page, "Chọn đơn vị nhận sáp nhập...", d.target);
}

/** Bước 3: nhấn "Lưu" (nút "Lưu xác nhận"). Ghi chú giá trị thực của hai ô ngày lúc gửi. */
export async function submitStatusForm(page: Page, title: string) {
  const dlg = statusDialog(page, title);
  const eff = await dlg.locator('input[name="effectiveOn"]').inputValue();
  const dec = await dlg.locator('input[name="decisionOn"]').inputValue();
  test.info().annotations.push({
    type: "Giá trị ô ngày khi gửi",
    description: `Ngày hiệu lực = "${eff}", Ngày quyết định = "${dec}"`,
  });
  await statusDialog(page, title).getByRole("button", { name: "Lưu xác nhận" }).click();
}
