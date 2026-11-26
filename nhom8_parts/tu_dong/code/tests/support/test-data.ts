// Dữ liệu kiểm thử dùng chung – đúng phần "Dữ liệu chung / CSDL có sẵn" của bảng ca kiểm thử hộp đen.
// Được nạp một lần trong global-setup và khôi phục từng phần trước mỗi ca (beforeEach).
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { sql } from "./db";

const here = path.dirname(fileURLToPath(import.meta.url));
export const PTDAPM_DIR = process.env.PTDAPM_DIR ?? path.resolve(here, "../../../../../ptdapm");

/** Tài khoản kiểm thử. Tên đăng nhập = mã cán bộ (hệ thống dùng mã cán bộ làm username). */
export const USERS = {
  CB001: { name: "Đặng Minh Quân", email: "quan.nm@tlu.edu.vn", role: "ADMIN", password: "Admin@2026", status: "active" },
  CB002: { name: "Trần Thị Bình", email: "binh.tt@tlu.edu.vn", role: "EMPLOYEE", password: "Canbo@2026", status: "active" },
  CB004: { name: "Phạm Thị Dung", email: "dung.pt@tlu.edu.vn", role: "EMPLOYEE", password: "Canbo@2026", status: "active" },
  CB005: { name: "Hoàng Văn Em", email: "em.hv@tlu.edu.vn", role: "EMPLOYEE", password: "Khoa@2026", status: "locked" },
} as const;
export type UserCode = keyof typeof USERS;

/** Hồ sơ nhân sự kiểm thử (CB010 chưa có tài khoản; không có CB998). */
export const EMPLOYEES: Record<string, string> = {
  CB001: USERS.CB001.name,
  CB002: USERS.CB002.name,
  CB004: USERS.CB004.name,
  CB005: USERS.CB005.name,
  CB010: "Đỗ Văn Long",
};

/** Đơn vị có sẵn cho UC 1.8 (đều trực thuộc "Trường Đại học Thủy Lợi"). */
export const ORG_UNITS = [
  { code: "CNTT", name: "Khoa CNTT", type: "KHOA", status: "active", leaf: false },
  { code: "TTTH", name: "Trung tâm Tin học", type: "TRUNG_TAM", status: "dissolved", leaf: false },
  { code: "PQT", name: "Phòng Quản trị", type: "PHONG", status: "merged", leaf: false },
  { code: "PTN-PM", name: "Phòng thí nghiệm Phần mềm", type: "PHONG_THI_NGHIEM", status: "active", leaf: true },
] as const;
export const ROOT_UNIT = { code: "TRUONG", name: "Trường Đại học Thủy Lợi" };

let hashPasswordFn: ((password: string) => Promise<string>) | null = null;

/** Băm mật khẩu bằng đúng thư viện better-auth mà hệ thống dùng. */
export async function hashPassword(password: string) {
  if (!hashPasswordFn) {
    const mod = path.join(PTDAPM_DIR, "node_modules/better-auth/dist/crypto/index.mjs");
    hashPasswordFn = (await import(pathToFileURL(mod).href)).hashPassword;
  }
  return hashPasswordFn!(password);
}

async function roleId(code: string) {
  const [row] = await sql("select id from auth_roles where role_code = $1", [code]);
  if (!row) throw new Error(`Thiếu vai trò ${code} – hãy chạy seed của hệ thống trước`);
  return row.id as string;
}

export async function unitId(code: string) {
  const [row] = await sql("select id from org_units where unit_code = $1", [code]);
  return (row?.id as string | undefined) ?? null;
}

export async function employeeId(staffCode: string) {
  const [row] = await sql("select id from employees where staff_code = $1", [staffCode]);
  return (row?.id as string | undefined) ?? null;
}

async function upsertEmployee(staffCode: string, fullName: string, index: number) {
  await sql(
    `insert into employees (staff_code, full_name, dob, gender, national_id, address, email, phone, work_status, contract_status)
     values ($1, $2, '1990-01-01', 'NU', $3, '175 Tây Sơn, Đống Đa, Hà Nội', $4, $5, 'working', 'valid')
     on conflict (staff_code) do update set full_name = excluded.full_name, work_status = 'working'`,
    [staffCode, fullName, `0019000000${String(index).padStart(2, "0")}`, `${staffCode.toLowerCase()}@nhom8.test`, `09000000${String(index).padStart(2, "0")}`],
  );
}

async function deleteUser(where: string, params: unknown[]) {
  const rows = await sql(`select id from auth_users where ${where}`, params);
  for (const { id } of rows) {
    await sql(`delete from session where "userId" = $1`, [id]);
    await sql(`delete from account where "userId" = $1`, [id]);
    await sql(`delete from auth_users where id = $1`, [id]);
  }
  return rows.length;
}

/** Tạo lại tài khoản đăng nhập (tên đăng nhập = mã cán bộ) liên kết hồ sơ `code`. */
export async function ensureAccount(code: string, name: string, role: string, password: string, status = "active") {
  await deleteUser("username = $1 or employee_id = (select id from employees where staff_code = $2)", [code.toLowerCase(), code]);
  const [user] = await sql(
    `insert into auth_users (username, "displayUsername", full_name, email, employee_id, role_id, status)
     values ($1, $2, $3, $4, $5, $6, $7) returning id`,
    [code.toLowerCase(), code, name, `${code.toLowerCase()}@tlu.edu.vn`, await employeeId(code), await roleId(role), status],
  );
  await sql(
    `insert into account (id, "accountId", "providerId", "userId", password)
     values (gen_random_uuid()::text, $1::text, 'credential', $1::uuid, $2)`,
    [user.id, await hashPassword(password)],
  );
}

async function createUser(code: UserCode) {
  const u = USERS[code];
  await deleteUser("username = $1", [code.toLowerCase()]);
  const [user] = await sql(
    `insert into auth_users (username, "displayUsername", full_name, email, employee_id, role_id, status)
     values ($1, $2, $3, $4, $5, $6, $7) returning id`,
    [code.toLowerCase(), code, u.name, u.email, await employeeId(code), await roleId(u.role), u.status],
  );
  await sql(
    `insert into account (id, "accountId", "providerId", "userId", password)
     values (gen_random_uuid()::text, $1::text, 'credential', $1::uuid, $2)`,
    [user.id, await hashPassword(u.password)],
  );
}

/** Nạp toàn bộ dữ liệu kiểm thử (chạy lại được nhiều lần). */
export async function seedTestData() {
  const codes = Object.keys(EMPLOYEES);
  for (const [i, code] of codes.entries()) await upsertEmployee(code, EMPLOYEES[code]!, i + 1);
  await sql("delete from employees where staff_code = 'CB998'");
  for (const code of Object.keys(USERS) as UserCode[]) await createUser(code);
  await resetAccountsOfCB010();

  const root = await unitId(ROOT_UNIT.code);
  if (!root) throw new Error("Thiếu đơn vị gốc TRUONG – hãy chạy seed của hệ thống trước");
  const [campus] = await sql("select id from campuses order by campus_code limit 1");
  for (const u of ORG_UNITS) {
    await sql(
      `insert into org_units (campus_id, parent_id, unit_code, unit_name, unit_type, status, is_leaf_confirmed)
       values ($1, $2, $3, $4, $5, $6, $7)
       on conflict (unit_code) do update set parent_id = excluded.parent_id, unit_name = excluded.unit_name,
         unit_type = excluded.unit_type, status = excluded.status, is_leaf_confirmed = excluded.is_leaf_confirmed`,
      [campus.id, root, u.code, u.name, u.type, u.status, u.leaf],
    );
  }
}

/** Tạo / khôi phục một hồ sơ nhân sự kiểm thử (đang công tác, hợp đồng còn hiệu lực…). */
export async function ensureEmployee(e: {
  code: string;
  name: string;
  unitCode?: string | null;
  position?: string | null;
  workStatus?: string;
  contractStatus?: string;
  nationalId?: string;
  terminatedOn?: string | null;
}) {
  const unit = e.unitCode ? await unitId(e.unitCode) : null;
  const nationalId = e.nationalId ?? `07${e.code.replace(/\D/g, "").padStart(10, "0")}`;
  // Số CCCD là duy nhất: giải phóng số này nếu hồ sơ khác (ví dụ do UC 1.31 tạo) đang dùng
  await sql("delete from employees where national_id = $1 and staff_code <> $2", [nationalId, e.code]);
  const [row] = await sql(
    `insert into employees (staff_code, full_name, dob, gender, national_id, address, email, phone,
                            work_status, contract_status, current_org_unit_id, current_position_title, terminated_on)
     values ($1, $2, '1990-01-01', 'NAM', $3, '175 Tây Sơn, Đống Đa, Hà Nội', $4, '0912345678', $5, $6, $7, $8, $9)
     on conflict (staff_code) do update set full_name = excluded.full_name, work_status = excluded.work_status,
       contract_status = excluded.contract_status, current_org_unit_id = excluded.current_org_unit_id,
       current_position_title = excluded.current_position_title, national_id = excluded.national_id,
       terminated_on = excluded.terminated_on, termination_reason = null
     returning id`,
    [e.code, e.name, nationalId, `${e.code.toLowerCase()}@nhom8.test`, e.workStatus ?? "working",
     e.contractStatus ?? "valid", unit, e.position ?? null, e.terminatedOn ?? null],
  );
  await sql("delete from employee_terminations where employee_id = $1", [row.id]);
  return row.id as string;
}

/** Tạo / khôi phục một hợp đồng lao động của nhân sự (mặc định "Còn hiệu lực"). */
export async function ensureContract(c: {
  contractNo: string;
  employeeId: string;
  unitCode: string;
  type?: string;
  status?: string;
  from?: string;
  to?: string;
  signedOn?: string;
}) {
  const [type] = await sql("select id from contract_types where contract_type_name = $1", [
    c.type ?? "Hợp đồng không xác định thời hạn",
  ]);
  await sql(
    `insert into employment_contracts (employee_id, contract_type_id, contract_no, signed_on, effective_from, effective_to, org_unit_id, status)
     values ($1, $2, $3, $4, $5, $6, $7, $8)
     on conflict (contract_no) do update set employee_id = excluded.employee_id, contract_type_id = excluded.contract_type_id,
       signed_on = excluded.signed_on, effective_from = excluded.effective_from, effective_to = excluded.effective_to,
       org_unit_id = excluded.org_unit_id, status = excluded.status, terminated_on = null, termination_reason = null`,
    [c.employeeId, type.id, c.contractNo, c.signedOn ?? "2024-01-01", c.from ?? "2024-01-01", c.to ?? "2054-01-01",
     await unitId(c.unitCode), c.status ?? "valid"],
  );
}

/** Tạo / khôi phục một đơn vị (đang hoạt động, không phải đơn vị nút) dưới đơn vị cha. */
export async function ensureUnit(u: { code: string; name: string; type: string; parent: string | null;
  status?: string; leaf?: boolean }) {
  const [campus] = await sql("select id from campuses order by campus_code limit 1");
  await sql(
    `insert into org_units (campus_id, parent_id, unit_code, unit_name, unit_type, status, is_leaf_confirmed)
     values ($1, $2, $3, $4, $5, $6, $7)
     on conflict (unit_code) do update set parent_id = excluded.parent_id, unit_name = excluded.unit_name,
       unit_type = excluded.unit_type, status = excluded.status, is_leaf_confirmed = excluded.is_leaf_confirmed`,
    [campus.id, u.parent ? await unitId(u.parent) : null, u.code, u.name, u.type, u.status ?? "active", u.leaf ?? false],
  );
  // Bỏ lịch sử giải thể / sáp nhập do các ca trước ghi
  await sql(
    `delete from org_unit_status_events where event_type in ('DISSOLVE','MERGE')
       and org_unit_id = (select id from org_units where unit_code = $1)`,
    [u.code],
  );
}

// ----------------------------------------------------------------------------------------------
// Khôi phục trước mỗi ca
// ----------------------------------------------------------------------------------------------

/** Đặt lại mật khẩu đang lưu của tài khoản (ví dụ cb004 → Canbo@2026). */
export async function resetPassword(code: UserCode) {
  await sql(
    `update account set password = $2 where "providerId" = 'credential'
       and "userId" = (select id from auth_users where username = $1)`,
    [code.toLowerCase(), await hashPassword(USERS[code].password)],
  );
}

export async function setUserStatus(code: UserCode, status: "active" | "locked") {
  await sql("update auth_users set status = $2 where username = $1", [code.toLowerCase(), status]);
}

export async function userRow(code: string) {
  const [row] = await sql(
    `select u.id, u.username, u.email, u.status, r.role_code, e.staff_code
       from auth_users u join auth_roles r on r.id = u.role_id
       left join employees e on e.id = u.employee_id
      where u.username = $1`,
    [code.toLowerCase()],
  );
  return row ?? null;
}

/** Xóa tài khoản do các ca UC 1.5 tạo ra (CB010 trở lại "chưa có tài khoản"). */
export async function resetAccountsOfCB010() {
  await deleteUser(
    "username = 'cb010' or employee_id = (select id from employees where staff_code = 'CB010') or email like 'long.dv%'",
    [],
  );
}

/** Số dòng lịch sử (audit_logs) của một đối tượng. */
export async function auditCount(entityId: string, action?: string) {
  const [row] = await sql(
    `select count(*)::int n from audit_logs where entity_id = $1 ${action ? "and action = $2" : ""}`,
    action ? [entityId, action] : [entityId],
  );
  return row.n as number;
}

/** Xóa các đơn vị do UC 1.8 tạo ra. */
export async function deleteOrgUnits(codes: string[]) {
  if (codes.length === 0) return;
  await sql("delete from org_units where unit_code = any($1)", [codes]);
}

export async function orgUnitRow(code: string) {
  const [row] = await sql(
    `select c.id, c.unit_code, c.unit_name, c.unit_type, c.status, c.is_leaf_confirmed, c.founded_on::text founded_on,
            c.email, c.phone, p.unit_code parent_code,
            (select count(*)::int from org_unit_status_events ev where ev.org_unit_id = c.id) history
       from org_units c left join org_units p on p.id = c.parent_id
      where c.unit_code = $1`,
    [code],
  );
  return row ?? null;
}
