// Dùng chung cho UC 1.29 (Tìm kiếm hồ sơ), UC 1.31 (Thêm hồ sơ), UC 1.33 (Đánh dấu thôi việc):
// "CSDL mẫu dùng cho mọi ca" của bảng ca kiểm thử.
import { sql } from "./db";
import { ensureAccount, ensureContract, ensureEmployee, ensureUnit } from "./test-data";

export const SAMPLE = [
  { code: "CB2025101", name: "Nguyễn Văn An", cccd: "001080034501", unit: "CNTT", work: "working", contract: "valid", position: "Trưởng khoa" },
  { code: "CB2025102", name: "Trần Minh Đức", cccd: "001082034502", unit: "CNTT", work: "working", contract: "renewal_wait", position: null },
  { code: "CB2025103", name: "Lê Văn Cường", cccd: "034088034567", unit: "KKT", work: "working", contract: "valid", position: null },
  { code: "CB2025104", name: "Phạm Thị Dung", cccd: "001095034504", unit: "KKT", work: "pending", contract: "none", position: null },
  { code: "CB2025105", name: "Nguyễn Thị Hoa", cccd: "001079034505", unit: "KKT", work: "terminated", contract: "expired", position: null },
  { code: "CB2025107", name: "Lê Hoàng Long", cccd: "001085034507", unit: "BMTH", work: "working", contract: "valid", position: null },
  { code: "CB2025108", name: "Vũ Thị Mai", cccd: "001090034508", unit: "BMTH", work: "working", contract: "expired", position: null },
] as const;

/** Khôi phục CSDL mẫu: 3 đơn vị, 7 hồ sơ, hợp đồng và tài khoản ("Hoạt động", riêng CB2025105 "Bị khóa"). */
export async function resetSampleStaff() {
  await ensureUnit({ code: "CNTT", name: "Khoa CNTT", type: "KHOA", parent: "TRUONG" });
  await ensureUnit({ code: "KKT", name: "Khoa Kinh tế", type: "KHOA", parent: "TRUONG" });
  await ensureUnit({ code: "BMTH", name: "Bộ môn Tin học", type: "BO_MON", parent: "CNTT" });
  for (const s of SAMPLE) {
    const id = await ensureEmployee({
      code: s.code, name: s.name, nationalId: s.cccd, unitCode: s.unit, position: s.position,
      workStatus: s.work, contractStatus: s.contract, terminatedOn: s.work === "terminated" ? "2025-06-30" : null,
    });
    await sql("delete from employee_assignments where employee_id = $1", [id]);
    await sql("delete from employment_contracts where employee_id = $1", [id]);
    if (s.contract !== "none") {
      await ensureContract({
        contractNo: `HĐ-MAU-${s.code}`, employeeId: id, unitCode: s.unit, type: "Hợp đồng xác định thời hạn (3 năm)",
        status: s.contract,
        from: s.contract === "expired" ? "2022-01-01" : "2025-01-01",
        to: s.contract === "expired" ? "2024-12-31" : s.contract === "renewal_wait" ? "2026-12-31" : "2027-12-31",
      });
    }
    if (s.position) {
      await sql(
        `insert into employee_assignments (employee_id, org_unit_id, position_title, event_type, started_on)
         values ($1, (select id from org_units where unit_code = $2), $3, 'APPOINT', '2024-01-01')`,
        [id, s.unit, s.position],
      );
    }
    await ensureAccount(s.code, s.name, "EMPLOYEE", "Canbo@2026", s.work === "terminated" ? "locked" : "active");
  }
}

export async function staff(code: string) {
  const [row] = await sql(
    `select e.id, e.work_status, e.contract_status, e.terminated_on::text terminated_on, e.termination_reason,
            u.unit_code unit, a.status account,
            (select string_agg(c.status, ',') from employment_contracts c where c.employee_id = e.id) contracts,
            (select string_agg(coalesce(c.termination_reason, ''), ',') from employment_contracts c where c.employee_id = e.id) contract_reasons
       from employees e left join org_units u on u.id = e.current_org_unit_id
       left join auth_users a on a.employee_id = e.id
      where e.staff_code = $1`,
    [code],
  );
  return row ?? null;
}
