// Dùng chung cho UC 1.25 (Thêm mới HĐ), UC 1.27 (Sửa HĐ chưa có hiệu lực), UC 1.28 (Chấm dứt HĐ trước hạn).
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { Locator, Page } from "@playwright/test";
import { sql } from "./db";
import { expect, typeDate } from "./fixtures";
import { employeeId, ensureContract, ensureEmployee, ensureUnit } from "./test-data";

const here = path.dirname(fileURLToPath(import.meta.url));
export const FILES_DIR = path.resolve(here, "../files");

// ----------------------------------------------------------------------------------------------
// "Hôm nay" của bảng ca kiểm thử là 09/10/2026. Kịch bản chạy vào ngày khác nên mọi ngày CÓ THẬT
// trong bảng ca (và trong dữ liệu có sẵn) được dời cùng một số ngày Δ = hôm nay thực − 09/10/2026.
// Nhờ vậy giữ nguyên mọi quan hệ với hôm nay: biên ±1 ngày, số ngày còn lại r của HĐ, thời hạn
// 12 / 36 tháng (Δ được chọn sao cho ngày đầu và ngày cuối cùng dời trong cùng cấu trúc tháng).
// Ngày KHÔNG có thật (31/09, 31/11, 30/02) được gõ nguyên văn.
// ----------------------------------------------------------------------------------------------
const SPEC_TODAY = Date.UTC(2026, 9, 9);
const now = new Date();
export const DELTA_DAYS = Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - SPEC_TODAY) / 86_400_000);

function parse(ddmmyyyy: string) {
  const [d, m, y] = ddmmyyyy.split("/").map(Number);
  const t = Date.UTC(y!, m! - 1, d!);
  const back = new Date(t);
  return back.getUTCDate() === d && back.getUTCMonth() === m! - 1 ? t : null; // null: ngày không có thật
}
const fmt = (t: number) => {
  const d = new Date(t);
  return `${String(d.getUTCDate()).padStart(2, "0")}/${String(d.getUTCMonth() + 1).padStart(2, "0")}/${d.getUTCFullYear()}`;
};
/** Ngày của bảng ca (dd/mm/yyyy) → ngày dùng khi chạy (đã dời Δ ngày). */
export function sd(ddmmyyyy: string) {
  if (!ddmmyyyy) return "";
  const t = parse(ddmmyyyy);
  return t === null ? ddmmyyyy : fmt(t + DELTA_DAYS * 86_400_000);
}
/** Như sd nhưng trả về dạng yyyy-mm-dd của CSDL. */
export const sdIso = (ddmmyyyy: string) => sd(ddmmyyyy).split("/").reverse().join("-");

// ----------------------------------------------------------------------------------------------
// Dữ liệu có sẵn
// ----------------------------------------------------------------------------------------------
export const L1 = "Hợp đồng xác định thời hạn";
export const L2 = "Hợp đồng theo mùa vụ";
export const UNIT_NAME = "Khoa Công nghệ thông tin";

/** Loại HĐ của bảng ca: L1 (12–36 tháng, ký tối đa 2 lần, chờ gia hạn 30 ngày), L2 ngừng sử dụng. */
export async function ensureContractTypes() {
  for (const t of [
    { name: L1, min: 12, max: 36, renewals: 1, grace: 30, status: "active" },
    { name: L2, min: 1, max: 12, renewals: 0, grace: 0, status: "inactive" },
  ]) {
    await sql(
      `insert into contract_types (contract_type_name, min_months, max_months, max_renewals, renewal_grace_days, status)
       values ($1, $2, $3, $4, $5, $6)
       on conflict (contract_type_name) do update set min_months = excluded.min_months, max_months = excluded.max_months,
         max_renewals = excluded.max_renewals, renewal_grace_days = excluded.renewal_grace_days, status = excluded.status`,
      [t.name, t.min, t.max, t.renewals, t.grace, t.status],
    );
  }
  // Đơn vị "Khoa Công nghệ thông tin" (đơn vị K_CNTT của dữ liệu mẫu, đặt đúng tên của bảng ca)
  await ensureUnit({ code: "K_CNTT", name: UNIT_NAME, type: "KHOA", parent: null });
}

type C = { no: string; from: string; to: string; status: string; type?: string; signed?: string; terminated?: string };

/**
 * Đặt hồ sơ nhân sự `code` về đúng trạng thái hợp đồng `contractStatus` với ĐÚNG các HĐ `contracts`
 * (xóa HĐ khác của nhân sự). Ngày truyền vào theo bảng ca, được dời Δ ngày.
 */
export async function setupStaff(code: string, name: string, contractStatus: string, contracts: C[]) {
  const id = await ensureEmployee({ code, name, unitCode: "K_CNTT", position: "Giảng viên", contractStatus,
    workStatus: contractStatus === "none" ? "pending" : "working" });
  await sql("delete from employment_contracts where employee_id = $1 and contract_no <> all($2)", [id, contracts.map((c) => c.no)]);
  for (const c of contracts) {
    await sql("delete from employment_contracts where contract_no = $1 and employee_id <> $2", [c.no, id]);
    await ensureContract({
      contractNo: c.no, employeeId: id, unitCode: "K_CNTT", type: c.type ?? L1, status: c.status,
      from: sdIso(c.from), to: sdIso(c.to), signedOn: sdIso(c.signed ?? c.from),
    });
    if (c.terminated) {
      await sql(
        "update employment_contracts set terminated_on = $2, termination_reason = $3 where contract_no = $1",
        [c.no, sdIso(c.terminated), "Chấm dứt trước hạn theo thỏa thuận"],
      );
    }
  }
  await sql(
    `update employment_contracts set content_html = null, contract_file_id = null, updated_at = now()
      where employee_id = $1`,
    [id],
  );
  return id;
}

export async function contractRow(no: string) {
  const [row] = await sql(
    `select c.id, c.contract_no, c.status, c.signed_on::text signed_on, c.effective_from::text effective_from,
            c.effective_to::text effective_to, c.content_html, c.contract_file_id, c.terminated_on::text terminated_on,
            c.termination_reason, t.contract_type_name type, u.unit_name unit, e.staff_code, f.original_name file_name
       from employment_contracts c join contract_types t on t.id = c.contract_type_id
       join employees e on e.id = c.employee_id join org_units u on u.id = c.org_unit_id
       left join files f on f.id = c.contract_file_id
      where c.contract_no = $1`,
    [no],
  );
  return row ?? null;
}

export async function staffContractStatus(code: string) {
  const [row] = await sql("select contract_status, work_status from employees where staff_code = $1", [code]);
  return row as { contract_status: string; work_status: string };
}

/** Số lần nhân sự đã ký loại HĐ `type`. */
export async function signedCount(code: string, type = L1) {
  const [row] = await sql(
    `select count(*)::int n from employment_contracts c join contract_types t on t.id = c.contract_type_id
       join employees e on e.id = c.employee_id where e.staff_code = $1 and t.contract_type_name = $2`,
    [code, type],
  );
  return row.n as number;
}

// ----------------------------------------------------------------------------------------------
// Giao diện
// ----------------------------------------------------------------------------------------------

/** Mở tab "Hợp đồng" của hồ sơ nhân sự. */
export async function openContracts(page: Page, staffCode: string) {
  await page.goto(`/employees/${await employeeId(staffCode)}/contracts`);
  await expect(page.getByRole("columnheader", { name: "Thao tác" }).or(page.getByText("Thêm mới hợp đồng")).first()).toBeVisible();
}

export const contractRowUi = (page: Page, no: string) =>
  page.getByRole("row").filter({ has: page.getByRole("cell", { name: no, exact: true }) });

export type Details = {
  contractNo?: string;
  signedOn?: string;
  effectiveFrom?: string;
  effectiveTo?: string;
  unit?: string | null; // null = bỏ chọn
  content?: string;
  file?: string | null;
};

/** Chọn một giá trị trong Select (Radix) có nhãn `label`. */
async function choose(page: Page, scope: Locator, label: string, option: string) {
  await scope.getByRole("combobox", { name: new RegExp(`^${label}`) }).click();
  await page.getByRole("option", { name: option, exact: true }).click();
}

/** Nhập các trường chi tiết HĐ (dùng chung cho Thêm mới và Sửa). Ngày theo bảng ca, tự dời Δ. */
export async function fillDetails(page: Page, scope: Locator, d: Details) {
  if (d.contractNo !== undefined) await scope.locator('input[name="contractNo"]').fill(d.contractNo);
  if (d.signedOn !== undefined) await typeDate(scope.locator('input[name="signedOn"]'), sd(d.signedOn));
  if (d.effectiveFrom !== undefined) await typeDate(scope.locator('input[name="effectiveFrom"]'), sd(d.effectiveFrom));
  if (d.effectiveTo !== undefined) await typeDate(scope.locator('input[name="effectiveTo"]'), sd(d.effectiveTo));
  if (d.unit) await choose(page, scope, "Đơn vị công tác theo hợp đồng", d.unit);
  if (d.content !== undefined) await scope.locator('textarea[name="contentHtml"]').fill(d.content);
  if (d.file) {
    await scope.locator('input[type="file"][accept*="pdf"]').setInputFiles(path.join(FILES_DIR, d.file));
    await page.waitForTimeout(500); // chờ tải tệp lên xong (nút "Đã tải PDF" / thông báo lỗi)
    await expect(scope.getByText("Đang tải...")).toHaveCount(0);
  }
}

export { choose as chooseSelect };
