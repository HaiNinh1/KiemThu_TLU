/**
 * Kiểm thử hộp trắng – Ngô Đức Nam Khánh (UC 1.22, 1.25, 1.27, 1.28, 1.40).
 * Mỗi `it` ứng với một dòng trong bảng ca kiểm thử của
 * nhom8_parts/hop_trang/NgoDucNamKhanh_KiemThuHopTrang.md.
 * Ngày trong tài liệu tính theo "hôm nay = 09/10/2026"; ở đây tính theo ngày chạy thật
 * (giữ nguyên khoảng cách tương đối) để test luôn chạy được.
 */
import { and, eq, inArray } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { db } from "../../db";
import { auditLogs } from "../../db/schema/audit";
import { authUsers } from "../../db/schema/auth";
import { campuses } from "../../db/schema/campuses";
import { contractTypes, employmentContracts } from "../../db/schema/contracts";
import { employees } from "../../db/schema/employees";
import { employeeEvaluations } from "../../db/schema/evaluations";
import { orgUnits } from "../../db/schema/organization";
import { addDays, addMonths, toDateString } from "../../modules/contracts/contract-status";
import * as contractService from "../../modules/contracts/contract.service";
import * as evaluationService from "../../modules/evaluations/evaluations.service";
import { loginCookies, sendRequest } from "../helpers";

const UUID0 = "00000000-0000-0000-0000-000000000000";
const INVALID = "Dữ liệu không hợp lệ";
const CANNOT_CREATE = "Không thể tạo hợp đồng mới";
const CHOOSE_OTHER_TYPE = "Vui lòng chọn loại hợp đồng khác.";
const PERIOD_INVALID = "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước";
const TYPE_NOT_FOUND = "Không tìm thấy loại hợp đồng";
const TYPE_INACTIVE = "Loại hợp đồng đã ngừng sử dụng";
const EDIT_ONLY = "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.";
const EFFECTIVE_AFTER_TODAY = "Ngày hiệu lực phải sau ngày hiện tại";
const TERMINATE_VALID_ONLY = "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực";
const TERMINATE_DATE = "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn";
const TERMINATED_EMPLOYEE = "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc.";

const T = toDateString(new Date());
const YEAR = T.slice(0, 4);
const d = (days: number) => addDays(T, days);
/** Ngày hết hạn của hợp đồng N tháng bắt đầu từ `from`. */
const endOf = (from: string, months: number) => addDays(addMonths(from, months), -1);

const suffix = String(Date.now()).slice(-8);
let counter = 0;
const uniq = () => `${suffix}-${++counter}`;

let tccb: string;
let actorUserId: string;
let campusId: string;
let ou1: string; // "Khoa Công nghệ thông tin"
let ou2: string; // "Phòng Tổ chức cán bộ"
let L1: string; // 12–36 tháng, gia hạn tối đa 1, chờ 30 ngày, active
let L2: string; // inactive
let L4: string; // 1–12 tháng, gia hạn tối đa 3, chờ 15 ngày, active
const typeIds: string[] = [];
const employeeIds: string[] = [];

type ContractStatus = "none" | "not_effective" | "valid" | "renewal_wait" | "expired";

async function createEmployee(
  contractStatus: ContractStatus = "none",
  workStatus: "working" | "terminated" = "working",
) {
  const n = ++counter;
  const [row] = await db
    .insert(employees)
    .values({
      fullName: `WB Khanh ${n}`,
      dob: "1990-01-01",
      gender: "NAM",
      nationalId: `WK${suffix}${n}`.slice(0, 20),
      address: "175 Tây Sơn",
      email: `wb.khanh.${suffix}.${n}@example.com`,
      phone: "0901234567",
      workStatus,
      contractStatus,
    })
    .returning({ id: employees.id, staffCode: employees.staffCode });
  const emp = row as { id: string; staffCode: string };
  employeeIds.push(emp.id);
  return emp;
}

async function insertContract(
  employeeId: string,
  values: Partial<typeof employmentContracts.$inferInsert> & {
    effectiveFrom: string;
    effectiveTo: string;
  },
) {
  const [row] = await db
    .insert(employmentContracts)
    .values({
      employeeId,
      contractTypeId: L1,
      contractNo: `HĐ-WB-${uniq()}`,
      signedOn: values.effectiveFrom <= T ? values.effectiveFrom : T,
      orgUnitId: ou1,
      status: "valid",
      ...values,
    })
    .returning();
  return row as typeof employmentContracts.$inferSelect;
}

async function createType(values: Partial<typeof contractTypes.$inferInsert> = {}) {
  const [row] = await db
    .insert(contractTypes)
    .values({
      contractTypeName: `WB Khanh Type ${uniq()}`,
      minMonths: 12,
      maxMonths: 36,
      maxRenewals: 1,
      renewalGraceDays: 30,
      ...values,
    })
    .returning();
  const type = row as typeof contractTypes.$inferSelect;
  typeIds.push(type.id);
  return type;
}

const getEmployee = async (id: string) =>
  (await db.select().from(employees).where(eq(employees.id, id)))[0];
const getContract = async (id: string) =>
  (await db.select().from(employmentContracts).where(eq(employmentContracts.id, id)))[0];
const contractsOf = (employeeId: string) =>
  db.select().from(employmentContracts).where(eq(employmentContracts.employeeId, employeeId));
const auditsOf = (entityId: string, action: string) =>
  db
    .select()
    .from(auditLogs)
    .where(and(eq(auditLogs.entityId, entityId), eq(auditLogs.action, action)));

const contractsPath = (employeeId: string) => `/api/employees/${employeeId}/contracts`;

function contractPayload(overrides: Record<string, unknown> = {}) {
  return {
    contractTypeId: L1,
    contractNo: `HĐ-WB-${uniq()}`,
    signedOn: T,
    effectiveFrom: d(1),
    effectiveTo: endOf(d(1), 12),
    orgUnitId: ou1,
    ...overrides,
  };
}

const post = (path: string, body: unknown) => sendRequest("POST", path, { cookies: tccb, body });
const put = (path: string, body: unknown) => sendRequest("PUT", path, { cookies: tccb, body });
const patch = (path: string, body: unknown) => sendRequest("PATCH", path, { cookies: tccb, body });
const get = (path: string) => sendRequest("GET", path, { cookies: tccb });

beforeAll(async () => {
  tccb = await loginCookies("tccb_user", "tccb1234");
  const [user] = await db
    .select({ id: authUsers.id })
    .from(authUsers)
    .where(eq(authUsers.username, "tccb_user"));
  actorUserId = (user as { id: string }).id;

  const [campus] = await db
    .insert(campuses)
    .values({ campusCode: `WBK_${suffix}`, campusName: `WB Khanh Campus ${suffix}` })
    .returning({ id: campuses.id });
  campusId = (campus as { id: string }).id;
  const units = await db
    .insert(orgUnits)
    .values([
      {
        campusId,
        unitCode: `WBK1_${suffix}`,
        unitName: `WB Khoa CNTT ${suffix}`,
        unitType: "KHOA",
      },
      {
        campusId,
        unitCode: `WBK2_${suffix}`,
        unitName: `WB Phòng TCCB ${suffix}`,
        unitType: "PHONG",
      },
    ])
    .returning({ id: orgUnits.id });
  ou1 = units[0]?.id as string;
  ou2 = units[1]?.id as string;

  L1 = (await createType()).id;
  L2 = (await createType({ minMonths: 1, maxMonths: 12, maxRenewals: 3, status: "inactive" })).id;
  L4 = (await createType({ minMonths: 1, maxMonths: 12, maxRenewals: 3, renewalGraceDays: 15 })).id;
});

afterAll(async () => {
  if (employeeIds.length > 0) {
    const contracts = await db
      .select({ id: employmentContracts.id })
      .from(employmentContracts)
      .where(inArray(employmentContracts.employeeId, employeeIds));
    const evaluations = await db
      .select({ id: employeeEvaluations.id })
      .from(employeeEvaluations)
      .where(inArray(employeeEvaluations.employeeId, employeeIds));
    const entityIds = [...contracts.map((c) => c.id), ...evaluations.map((e) => e.id)];
    if (entityIds.length > 0)
      await db.delete(auditLogs).where(inArray(auditLogs.entityId, entityIds));
    await db
      .delete(employmentContracts)
      .where(inArray(employmentContracts.employeeId, employeeIds));
    await db.delete(employees).where(inArray(employees.id, employeeIds));
  }
  if (typeIds.length > 0) {
    await db.delete(auditLogs).where(inArray(auditLogs.entityId, typeIds));
    await db.delete(contractTypes).where(inArray(contractTypes.id, typeIds));
  }
  await db.delete(orgUnits).where(inArray(orgUnits.id, [ou1, ou2]));
  await db.delete(campuses).where(eq(campuses.id, campusId));
});

// ─────────────────────────────────────────────────────────────────────────────
describe("UC 1.22 – Thay đổi trạng thái danh mục loại hợp đồng", () => {
  const statusPath = (id: string) => `/api/config/contract-types/${id}/status`;
  const dropdownIds = async (name: string) => {
    const res = await get(
      `/api/config/contract-types/dropdown?limit=100&search=${encodeURIComponent(name)}`,
    );
    return (res.body.data as { value: string }[]).map((o) => o.value);
  };

  it("WB_UC1.22_01 – Đang sử dụng → Ngừng sử dụng (đang được dùng), ghi lịch sử", async () => {
    const type = await createType();
    const emp = await createEmployee("valid");
    const used = await insertContract(emp.id, {
      contractTypeId: type.id,
      effectiveFrom: d(-30),
      effectiveTo: endOf(d(-30), 12),
    });

    const res = await patch(statusPath(type.id), { status: "inactive" });
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("inactive");
    const audits = await auditsOf(type.id, "UPDATE_STATUS");
    expect(audits).toHaveLength(1);
    expect(audits[0]?.oldValues).toEqual({ status: "active" });
    expect(audits[0]?.newValues).toEqual({ status: "inactive" });
    expect((await getContract(used.id))?.contractTypeId).toBe(type.id);
    expect(await dropdownIds(type.contractTypeName)).not.toContain(type.id);
  });

  it("WB_UC1.22_02 – Ngừng sử dụng → Đang sử dụng, xuất hiện lại trong dropdown", async () => {
    const type = await createType({ status: "inactive" });
    const res = await patch(statusPath(type.id), { status: "active" });
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("active");
    expect(await dropdownIds(type.contractTypeName)).toContain(type.id);
  });

  it("WB_UC1.22_03 – status không hợp lệ → 400 Zod", async () => {
    const type = await createType();
    const res = await patch(statusPath(type.id), { status: "deleted" });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(INVALID);
    expect(res.body.fields.status).toBeTruthy();
    const [row] = await db.select().from(contractTypes).where(eq(contractTypes.id, type.id));
    expect(row?.status).toBe("active");
  });

  it("WB_UC1.22_04 – loại hợp đồng không tồn tại → 404", async () => {
    const res = await patch(statusPath(UUID0), { status: "inactive" });
    expect(res.status).toBe(404);
    expect(res.body.error).toBe(TYPE_NOT_FOUND);
  });

  it("WB_UC1.22_05 – chọn loại Đang sử dụng khi tạo hợp đồng → 200", async () => {
    const emp = await createEmployee("none");
    const res = await post(contractsPath(emp.id), contractPayload({ contractTypeId: L1 }));
    expect(res.status).toBe(200);
    expect(res.body.data.contractTypeId).toBe(L1);
  });

  it("WB_UC1.22_06 – chọn loại không tồn tại → 404", async () => {
    const emp = await createEmployee("none");
    const res = await post(contractsPath(emp.id), contractPayload({ contractTypeId: UUID0 }));
    expect(res.status).toBe(404);
    expect(res.body.error).toBe(TYPE_NOT_FOUND);
    expect(await contractsOf(emp.id)).toHaveLength(0);
  });

  it("WB_UC1.22_07 – chọn loại Ngừng sử dụng → 400 lỗi trường", async () => {
    const emp = await createEmployee("none");
    const res = await post(contractsPath(emp.id), contractPayload({ contractTypeId: L2 }));
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(TYPE_INACTIVE);
    expect(res.body.fields.contractTypeId).toBe(TYPE_INACTIVE);
    expect(await contractsOf(emp.id)).toHaveLength(0);
  });

  it("WB_UC1.22_08 – đặt lại đúng trạng thái hiện tại → 400, không ghi lịch sử", async () => {
    const type = await createType({ status: "inactive" });
    const res = await patch(statusPath(type.id), { status: "inactive" });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Loại hợp đồng đã ở trạng thái này");
    expect(await auditsOf(type.id, "UPDATE_STATUS")).toHaveLength(0);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
describe("UC 1.25 – Thêm mới hợp đồng lao động", () => {
  it("WB_UC1.25_01 – nhân sự Chưa hợp đồng, hiệu lực từ ngày mai → not_effective", async () => {
    const emp = await createEmployee("none");
    const res = await post(contractsPath(emp.id), contractPayload());
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("not_effective");
    expect((await getEmployee(emp.id))?.contractStatus).toBe("not_effective");
    expect(await auditsOf(res.body.data.id, "CREATE")).toHaveLength(1);
  });

  it("WB_UC1.25_02 – hiệu lực = hôm nay → valid", async () => {
    const emp = await createEmployee("none");
    const res = await post(
      contractsPath(emp.id),
      contractPayload({ effectiveFrom: T, effectiveTo: endOf(T, 12) }),
    );
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("valid");
    expect((await getEmployee(emp.id))?.contractStatus).toBe("valid");
    expect(await auditsOf(res.body.data.id, "CREATE")).toHaveLength(1);
  });

  it("WB_UC1.25_03 – ngày hết hạn < ngày hiệu lực → 400 Zod", async () => {
    const emp = await createEmployee("none");
    const res = await post(contractsPath(emp.id), contractPayload({ effectiveTo: d(-281) }));
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(INVALID);
    expect(res.body.fields.effectiveTo).toBe(PERIOD_INVALID);
    expect(await contractsOf(emp.id)).toHaveLength(0);
  });

  it("WB_UC1.25_04 – nhân sự không tồn tại → 400 Không thể tạo hợp đồng mới", async () => {
    const res = await post(contractsPath(UUID0), contractPayload());
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(CANNOT_CREATE);
  });

  it("WB_UC1.25_05 – Còn hiệu lực, còn 30 ngày = thời gian chờ 30 → 200", async () => {
    const emp = await createEmployee("valid");
    const old = await insertContract(emp.id, {
      effectiveFrom: addMonths(d(31), -12),
      effectiveTo: d(30),
    });
    const res = await post(
      contractsPath(emp.id),
      contractPayload({ effectiveFrom: d(31), effectiveTo: endOf(d(31), 12) }),
    );
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("not_effective");
    expect((await getContract(old.id))?.status).toBe("valid");
    expect((await getEmployee(emp.id))?.contractStatus).toBe("not_effective");
  });

  it("WB_UC1.25_06 – Còn hiệu lực, còn 31 ngày → 400", async () => {
    const emp = await createEmployee("valid");
    await insertContract(emp.id, { effectiveFrom: addMonths(d(32), -12), effectiveTo: d(31) });
    const res = await post(
      contractsPath(emp.id),
      contractPayload({ effectiveFrom: d(32), effectiveTo: endOf(d(32), 12) }),
    );
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(CANNOT_CREATE);
  });

  it("WB_UC1.25_07 – nhân sự Chưa có hiệu lực → 400", async () => {
    const emp = await createEmployee("not_effective");
    await insertContract(emp.id, {
      status: "not_effective",
      effectiveFrom: d(5),
      effectiveTo: endOf(d(5), 12),
    });
    const res = await post(
      contractsPath(emp.id),
      contractPayload({
        effectiveFrom: addMonths(d(5), 12),
        effectiveTo: endOf(addMonths(d(5), 12), 12),
      }),
    );
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(CANNOT_CREATE);
  });

  it("WB_UC1.25_08 – loại hợp đồng không tồn tại → 404", async () => {
    const emp = await createEmployee("none");
    const res = await post(contractsPath(emp.id), contractPayload({ contractTypeId: UUID0 }));
    expect(res.status).toBe(404);
    expect(res.body.error).toBe(TYPE_NOT_FOUND);
  });

  it("WB_UC1.25_09 – loại Ngừng sử dụng → 400 lỗi trường", async () => {
    const emp = await createEmployee("none");
    const res = await post(contractsPath(emp.id), contractPayload({ contractTypeId: L2 }));
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(TYPE_INACTIVE);
    expect(res.body.fields.contractTypeId).toBe(TYPE_INACTIVE);
  });

  it("WB_UC1.25_10 – đã ký L1 đủ 1 + maxRenewals lần → 400 chọn loại khác", async () => {
    const emp = await createEmployee("renewal_wait");
    const first = d(11 - 365 * 2);
    await insertContract(emp.id, {
      status: "expired",
      effectiveFrom: first,
      effectiveTo: endOf(first, 12),
    });
    await insertContract(emp.id, {
      status: "renewal_wait",
      effectiveFrom: addMonths(first, 12),
      effectiveTo: d(10),
    });
    const res = await post(
      contractsPath(emp.id),
      contractPayload({ effectiveFrom: d(11), effectiveTo: endOf(d(11), 12) }),
    );
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(CHOOSE_OTHER_TYPE);
  });

  it("WB_UC1.25_11 – ngày hiệu lực = ngày hết hạn HĐ cũ → 400 trùng thời gian", async () => {
    const emp = await createEmployee("renewal_wait");
    await insertContract(emp.id, {
      contractTypeId: L4,
      status: "renewal_wait",
      effectiveFrom: addMonths(d(16), -12),
      effectiveTo: d(15),
    });
    const res = await post(
      contractsPath(emp.id),
      contractPayload({ effectiveFrom: d(15), effectiveTo: endOf(d(15), 12) }),
    );
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(PERIOD_INVALID);
  });

  it("WB_UC1.25_12 – đơn vị không tồn tại → 404", async () => {
    const emp = await createEmployee("none");
    const res = await post(contractsPath(emp.id), contractPayload({ orgUnitId: UUID0 }));
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Không tìm thấy đơn vị");
  });

  it("WB_UC1.25_13 – số hợp đồng đã tồn tại → 409", async () => {
    const owner = await createEmployee("valid");
    const existing = await insertContract(owner.id, {
      effectiveFrom: d(-10),
      effectiveTo: endOf(d(-10), 12),
    });
    const emp = await createEmployee("none");
    const res = await post(
      contractsPath(emp.id),
      contractPayload({ contractNo: existing.contractNo }),
    );
    expect(res.status).toBe(409);
    expect(res.body.error).toBe("Số hợp đồng đã tồn tại");
  });

  it("WB_UC1.25_14 – thời hạn 11 tháng (< min 12) → 400", async () => {
    const emp = await createEmployee("none");
    const res = await post(
      contractsPath(emp.id),
      contractPayload({ effectiveTo: endOf(d(1), 11) }),
    );
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(PERIOD_INVALID);
  });

  it("WB_UC1.25_15 – thời hạn 37 tháng (> max 36) → 400", async () => {
    const emp = await createEmployee("none");
    const res = await post(
      contractsPath(emp.id),
      contractPayload({ effectiveTo: endOf(d(1), 37) }),
    );
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(PERIOD_INVALID);
  });

  it("WB_UC1.25_16 – hồ sơ ghi valid nhưng không có HĐ valid → 200", async () => {
    const emp = await createEmployee("valid");
    const res = await post(contractsPath(emp.id), contractPayload());
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("not_effective");
    expect((await getEmployee(emp.id))?.contractStatus).toBe("not_effective");
  });

  it("WB_UC1.25_17 – Hết hiệu lực (sau chấm dứt trước hạn), Đang công tác → 200", async () => {
    const emp = await createEmployee("expired", "working");
    const from = addMonths(T, -12);
    await insertContract(emp.id, {
      status: "expired",
      effectiveFrom: from,
      effectiveTo: endOf(from, 24),
      terminatedOn: d(-9),
      terminationReason: "Chấm dứt theo thỏa thuận",
    });
    const res = await post(contractsPath(emp.id), contractPayload());
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("not_effective");
    expect((await getEmployee(emp.id))?.contractStatus).toBe("not_effective");
  });

  it("WB_UC1.25_18 – Hết hiệu lực và Đã thôi việc → 400", async () => {
    const emp = await createEmployee("expired", "terminated");
    const from = addMonths(T, -13);
    await insertContract(emp.id, {
      status: "expired",
      effectiveFrom: from,
      effectiveTo: endOf(from, 12),
    });
    const res = await post(contractsPath(emp.id), contractPayload());
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(CANNOT_CREATE);
    expect(await contractsOf(emp.id)).toHaveLength(1);
  });

  it("WB_UC1.25_19 – gọi trực tiếp create() với ngày hết hạn < ngày hiệu lực → lỗi E3", async () => {
    const emp = await createEmployee("none");
    await expect(
      contractService.create(
        emp.id,
        contractPayload({ effectiveFrom: d(10), effectiveTo: d(5) }) as never,
        actorUserId,
      ),
    ).rejects.toMatchObject({ statusCode: 400, message: PERIOD_INVALID });
    expect(await contractsOf(emp.id)).toHaveLength(0);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
describe("UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực", () => {
  const from = d(10);
  /** Hợp đồng gốc "HĐ-2026-130": L1, not_effective, 24 tháng từ hôm nay + 10, đơn vị ou1. */
  async function base() {
    const emp = await createEmployee("not_effective");
    const contract = await insertContract(emp.id, {
      status: "not_effective",
      effectiveFrom: from,
      effectiveTo: endOf(from, 24),
    });
    return { emp, contract, path: `${contractsPath(emp.id)}/${contract.id}` };
  }
  const changeAll = () => ({
    contractTypeId: L4,
    effectiveTo: endOf(from, 12),
    orgUnitId: ou2,
    contractNo: `HĐ-WB-${uniq()}A`,
  });

  it("WB_UC1.27_01 – đổi loại, ngày hết hạn, đơn vị và số hợp đồng → 200", async () => {
    const { contract, path } = await base();
    const body = changeAll();
    const res = await put(path, body);
    expect(res.status).toBe(200);
    expect(res.body.data).toMatchObject({ ...body, status: "not_effective" });
    expect(await auditsOf(contract.id, "UPDATE")).toHaveLength(1);
  });

  it("WB_UC1.27_02 – giữ loại, đổi đơn vị và số hợp đồng → 200", async () => {
    const { contract, path } = await base();
    const contractNo = `HĐ-WB-${uniq()}B`;
    const res = await put(path, { orgUnitId: ou2, contractNo });
    expect(res.status).toBe(200);
    expect(res.body.data).toMatchObject({
      contractTypeId: L1,
      orgUnitId: ou2,
      contractNo,
      status: "not_effective",
    });
    expect(await auditsOf(contract.id, "UPDATE")).toHaveLength(1);
  });

  it("WB_UC1.27_03 – đổi loại, ngày hết hạn, số hợp đồng (không gửi đơn vị) → 200", async () => {
    const { path } = await base();
    const contractNo = `HĐ-WB-${uniq()}C`;
    const res = await put(path, { contractTypeId: L4, effectiveTo: endOf(from, 12), contractNo });
    expect(res.status).toBe(200);
    expect(res.body.data).toMatchObject({
      contractTypeId: L4,
      effectiveTo: endOf(from, 12),
      contractNo,
      orgUnitId: ou1,
    });
  });

  it("WB_UC1.27_04 – đổi loại, ngày hết hạn, đơn vị (không gửi số HĐ) → 200", async () => {
    const { contract, path } = await base();
    const res = await put(path, {
      contractTypeId: L4,
      effectiveTo: endOf(from, 12),
      orgUnitId: ou2,
    });
    expect(res.status).toBe(200);
    expect(res.body.data).toMatchObject({
      contractTypeId: L4,
      effectiveTo: endOf(from, 12),
      orgUnitId: ou2,
      contractNo: contract.contractNo,
    });
  });

  it("WB_UC1.27_05 – số hợp đồng rỗng → 400 Zod", async () => {
    const { path } = await base();
    const res = await put(path, { contractNo: "" });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(INVALID);
    expect(res.body.fields.contractNo).toBe("Số hợp đồng không được để trống");
  });

  it("WB_UC1.27_06 – hợp đồng không thuộc nhân sự → 404", async () => {
    const { emp } = await base();
    const other = await createEmployee("not_effective");
    const foreign = await insertContract(other.id, {
      status: "not_effective",
      effectiveFrom: from,
      effectiveTo: endOf(from, 12),
    });
    const res = await put(`${contractsPath(emp.id)}/${foreign.id}`, {
      contentHtml: "Bổ sung điều khoản",
    });
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Không tìm thấy hợp đồng");
  });

  it("WB_UC1.27_07 – hợp đồng đang Còn hiệu lực → 400", async () => {
    const emp = await createEmployee("valid");
    const valid = await insertContract(emp.id, {
      effectiveFrom: d(-373),
      effectiveTo: endOf(d(-373), 24),
    });
    const res = await put(`${contractsPath(emp.id)}/${valid.id}`, {
      contentHtml: "Sửa đổi mô tả công việc",
    });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(EDIT_ONLY);
    expect((await getContract(valid.id))?.contentHtml ?? null).toBeNull();
  });

  it("WB_UC1.27_08 – ngày hiệu lực mới = hôm nay → 400 lỗi trường", async () => {
    const { path } = await base();
    const res = await put(path, { effectiveFrom: T, effectiveTo: endOf(T, 24) });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(EFFECTIVE_AFTER_TODAY);
    expect(res.body.fields.effectiveFrom).toBe(EFFECTIVE_AFTER_TODAY);
  });

  it("WB_UC1.27_09 – loại hợp đồng mới không tồn tại → 404", async () => {
    const { path } = await base();
    const res = await put(path, { contractTypeId: UUID0 });
    expect(res.status).toBe(404);
    expect(res.body.error).toBe(TYPE_NOT_FOUND);
  });

  it("WB_UC1.27_10 – loại hợp đồng mới Ngừng sử dụng → 400 lỗi trường", async () => {
    const { path } = await base();
    const res = await put(path, { contractTypeId: L2 });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(TYPE_INACTIVE);
    expect(res.body.fields.contractTypeId).toBe(TYPE_INACTIVE);
  });

  it("WB_UC1.27_11 – đổi sang loại đã ký đủ số lần → 400 chọn loại khác", async () => {
    const emp = await createEmployee("not_effective");
    const first = addMonths(from, -48);
    await insertContract(emp.id, {
      status: "expired",
      effectiveFrom: first,
      effectiveTo: endOf(first, 24),
    });
    await insertContract(emp.id, {
      status: "renewal_wait",
      effectiveFrom: addMonths(first, 24),
      effectiveTo: d(9),
    });
    const target = await insertContract(emp.id, {
      contractTypeId: L4,
      status: "not_effective",
      effectiveFrom: from,
      effectiveTo: endOf(from, 12),
    });
    const res = await put(`${contractsPath(emp.id)}/${target.id}`, {
      contractTypeId: L1,
      effectiveTo: endOf(from, 24),
    });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(CHOOSE_OTHER_TYPE);
  });

  it("WB_UC1.27_12 – thời gian mới trùng hợp đồng trước → 400", async () => {
    const emp = await createEmployee("valid");
    await insertContract(emp.id, {
      contractTypeId: L4,
      effectiveFrom: addMonths(d(6), -12),
      effectiveTo: d(5),
    });
    const target = await insertContract(emp.id, {
      status: "not_effective",
      effectiveFrom: d(6),
      effectiveTo: endOf(d(6), 24),
    });
    const res = await put(`${contractsPath(emp.id)}/${target.id}`, {
      effectiveFrom: d(5),
      effectiveTo: endOf(d(5), 24),
    });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(PERIOD_INVALID);
    expect((await getContract(target.id))?.effectiveFrom).toBe(d(6));
  });

  it("WB_UC1.27_13 – đơn vị không tồn tại → 404", async () => {
    const { path } = await base();
    const res = await put(path, { ...changeAll(), orgUnitId: UUID0 });
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Không tìm thấy đơn vị");
  });

  it("WB_UC1.27_14 – số hợp đồng trùng hợp đồng khác → 409", async () => {
    const { path } = await base();
    const owner = await createEmployee("valid");
    const existing = await insertContract(owner.id, {
      effectiveFrom: d(-10),
      effectiveTo: endOf(d(-10), 12),
    });
    const res = await put(path, { ...changeAll(), contractNo: existing.contractNo });
    expect(res.status).toBe(409);
    expect(res.body.error).toBe("Số hợp đồng đã tồn tại");
  });

  it("WB_UC1.27_15 – not_effective nhưng đã đến ngày hiệu lực (job chưa chạy) → 400", async () => {
    const emp = await createEmployee("not_effective");
    const c = await insertContract(emp.id, {
      status: "not_effective",
      effectiveFrom: T,
      effectiveTo: endOf(T, 24),
    });
    const res = await put(`${contractsPath(emp.id)}/${c.id}`, {
      contentHtml: "Sửa đổi mô tả công việc",
    });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(EDIT_ONLY);
  });

  it("WB_UC1.27_16 – chỉ gửi ngày hết hạn sớm hơn ngày hiệu lực hiện tại → 400 E3", async () => {
    const { path } = await base();
    const res = await put(path, { effectiveTo: d(-8) });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(PERIOD_INVALID);
  });

  it("WB_UC1.27_17 – thời hạn mới 11 tháng → 400 E3", async () => {
    const { path } = await base();
    const res = await put(path, { effectiveTo: endOf(from, 11) });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(PERIOD_INVALID);
  });

  it("WB_UC1.27_18 – thời hạn mới 37 tháng → 400 E3", async () => {
    const { path } = await base();
    const res = await put(path, { effectiveTo: endOf(from, 37) });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(PERIOD_INVALID);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
describe("UC 1.28 – Chấm dứt hợp đồng lao động trước hạn", () => {
  const from = addDays(addMonths(T, -12), -8); // "2025-10-01"
  const to = endOf(from, 24); // "2027-09-30"
  const reason = "Chấm dứt theo thỏa thuận";
  async function base() {
    const emp = await createEmployee("valid");
    const contract = await insertContract(emp.id, { effectiveFrom: from, effectiveTo: to });
    return { emp, contract, path: `${contractsPath(emp.id)}/${contract.id}/terminate` };
  }

  it("WB_UC1.28_01 – chấm dứt hợp đồng valid duy nhất → expired, gợi ý UC 1.33", async () => {
    const { emp, contract, path } = await base();
    const res = await post(path, {
      terminatedOn: T,
      reason: "Nhân sự xin nghỉ việc theo nguyện vọng",
    });
    expect(res.status).toBe(200);
    expect(res.body.data.contract).toMatchObject({
      status: "expired",
      terminatedOn: T,
      terminationReason: "Nhân sự xin nghỉ việc theo nguyện vọng",
    });
    expect(res.body.data.noValidContractLeft).toBe(true);
    expect((await getEmployee(emp.id))?.contractStatus).toBe("expired");
    expect(await auditsOf(contract.id, "TERMINATE")).toHaveLength(1);
  });

  it("WB_UC1.28_02 – thiếu ngày / lý do rỗng → 400 Zod", async () => {
    const { contract, path } = await base();
    const r1 = await post(path, { reason });
    expect(r1.status).toBe(400);
    expect(r1.body.error).toBe(INVALID);
    expect(r1.body.fields.terminatedOn).toBe("Ngày chấm dứt trước hạn không được để trống");
    const r2 = await post(path, { terminatedOn: T, reason: "  " });
    expect(r2.status).toBe(400);
    expect(r2.body.error).toBe(INVALID);
    expect(r2.body.fields.reason).toBe("Lý do chấm dứt không được để trống");
    expect((await getContract(contract.id))?.status).toBe("valid");
  });

  it("WB_UC1.28_03 – hợp đồng không tồn tại → 404", async () => {
    const { emp } = await base();
    const res = await post(`${contractsPath(emp.id)}/${UUID0}/terminate`, {
      terminatedOn: T,
      reason,
    });
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Không tìm thấy hợp đồng");
  });

  it("WB_UC1.28_04 – hợp đồng Chưa có hiệu lực → 400", async () => {
    const emp = await createEmployee("not_effective");
    const c = await insertContract(emp.id, {
      status: "not_effective",
      effectiveFrom: d(10),
      effectiveTo: endOf(d(10), 24),
    });
    const res = await post(`${contractsPath(emp.id)}/${c.id}/terminate`, {
      terminatedOn: d(11),
      reason,
    });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(TERMINATE_VALID_ONLY);
    expect((await getContract(c.id))?.status).toBe("not_effective");
  });

  it("WB_UC1.28_05 – ngày chấm dứt sau ngày hết hạn → 400", async () => {
    const { contract, path } = await base();
    const res = await post(path, { terminatedOn: addDays(to, 1), reason });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(TERMINATE_DATE);
    expect(res.body.fields.terminatedOn).toBe(TERMINATE_DATE);
    expect((await getContract(contract.id))?.status).toBe("valid");
  });

  it("WB_UC1.28_06 – ngày chấm dứt trước ngày hiệu lực → 400", async () => {
    const { contract, path } = await base();
    const res = await post(path, { terminatedOn: addDays(from, -1), reason });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(TERMINATE_DATE);
    expect((await getContract(contract.id))?.status).toBe("valid");
  });

  it("WB_UC1.28_07 – nhân sự còn hợp đồng valid khác → không gợi ý UC 1.33", async () => {
    const emp = await createEmployee("valid");
    const c1 = await insertContract(emp.id, { effectiveFrom: from, effectiveTo: to });
    const c2 = await insertContract(emp.id, {
      contractTypeId: L4,
      effectiveFrom: d(-10),
      effectiveTo: endOf(d(-10), 12),
    });
    const res = await post(`${contractsPath(emp.id)}/${c1.id}/terminate`, {
      terminatedOn: T,
      reason,
    });
    expect(res.status).toBe(200);
    expect(res.body.data.contract.status).toBe("expired");
    expect(res.body.data.noValidContractLeft).toBe(false);
    expect((await getContract(c2.id))?.status).toBe("valid");
    expect((await getEmployee(emp.id))?.contractStatus).toBe("valid");
  });

  it("WB_UC1.28_08 – ngày chấm dứt = ngày hết hạn → 400 (không còn là trước hạn)", async () => {
    const { contract, path } = await base();
    const res = await post(path, { terminatedOn: to, reason });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(TERMINATE_DATE);
    expect(res.body.fields.terminatedOn).toBe(TERMINATE_DATE);
    expect((await getContract(contract.id))?.status).toBe("valid");
  });
});

// ─────────────────────────────────────────────────────────────────────────────
describe("UC 1.40 – Ghi nhận đánh giá cho nhân sự", () => {
  let working1: { id: string; staffCode: string };
  let working2: { id: string; staffCode: string };
  let resigned: { id: string; staffCode: string };
  const decisionNo = `210/QĐ-ĐHTL-${suffix}`;
  const R = (overrides: Record<string, unknown> = {}) => ({
    evalType: "REWARD",
    rewardType: "Giấy khen",
    rewardName: "Giấy khen hoàn thành xuất sắc nhiệm vụ năm học 2025-2026",
    decisionOn: `${YEAR}-09-15`,
    decisionNo,
    content: "Hoàn thành xuất sắc nhiệm vụ giảng dạy",
    rewardAmount: "2000000",
    ...overrides,
  });
  const K = (overrides: Record<string, unknown> = {}) => ({
    evalType: "DISCIPLINE",
    disciplineType: "Kỷ luật lao động",
    disciplineName: "Vi phạm nội quy giờ giấc",
    decisionOn: `${YEAR}-09-20`,
    reason: "Nghỉ không phép 3 ngày",
    actionForm: "Khiển trách",
    ...overrides,
  });
  const evalPath = (id: string) => `/api/employees/${id}/evaluations`;
  const countEvaluations = async (employeeId: string) =>
    (
      await db
        .select()
        .from(employeeEvaluations)
        .where(eq(employeeEvaluations.employeeId, employeeId))
    ).length;

  beforeAll(async () => {
    working1 = await createEmployee("valid", "working");
    working2 = await createEmployee("valid", "working");
    resigned = await createEmployee("expired", "terminated");
  });

  it("WB_UC1.40_01 – ghi nhận khen thưởng hợp lệ → 200, có audit", async () => {
    const res = await post(evalPath(working1.id), R());
    expect(res.status).toBe(200);
    expect(res.body.data).toMatchObject({
      rewardName: "Giấy khen hoàn thành xuất sắc nhiệm vụ năm học 2025-2026",
      rewardAmount: "2000000.00",
      disciplineType: null,
      disciplineName: null,
      reason: null,
      actionForm: null,
    });
    expect(await auditsOf(res.body.data.id, "CREATE")).toHaveLength(1);
  });

  it("WB_UC1.40_02 – ghi nhận kỷ luật (kèm số QĐ) → 200, decisionNo bị bỏ", async () => {
    const res = await post(evalPath(working2.id), K({ decisionNo: `15/QĐ-KL-${suffix}` }));
    expect(res.status).toBe(200);
    expect(res.body.data).toMatchObject({
      actionForm: "Khiển trách",
      reason: "Nghỉ không phép 3 ngày",
      decisionNo: null,
    });
  });

  it("WB_UC1.40_03 – số QĐ đã tồn tại trong cùng năm (cùng nhân sự) → 400", async () => {
    const before = await countEvaluations(working1.id);
    const res = await post(evalPath(working1.id), R({ decisionOn: `${YEAR}-11-20` }));
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(
      `Số quyết định "${decisionNo}" đã tồn tại trong năm ${YEAR}. Vui lòng sử dụng số quyết định khác.`,
    );
    expect(await countEvaluations(working1.id)).toBe(before);
  });

  it("WB_UC1.40_04 – tên khen thưởng rỗng → 400 Zod", async () => {
    const before = await countEvaluations(working1.id);
    const res = await post(evalPath(working1.id), R({ rewardName: "" }));
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(INVALID);
    expect(res.body.fields.rewardName).toBe("Tên khen thưởng không được để trống");
    expect(await countEvaluations(working1.id)).toBe(before);
  });

  it("WB_UC1.40_05 – nhân sự không tồn tại → 404", async () => {
    const res = await post(evalPath(UUID0), R());
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Không tìm thấy nhân sự");
  });

  it("WB_UC1.40_06 – nhân sự đã thôi việc → 400", async () => {
    const res = await post(evalPath(resigned.id), R({ decisionNo: `999/QĐ-ĐHTL-${suffix}` }));
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(TERMINATED_EMPLOYEE);
    expect(await countEvaluations(resigned.id)).toBe(0);
  });

  it("WB_UC1.40_07 – gọi trực tiếp create(): khen thưởng không có số QĐ → lưu, bỏ qua kiểm tra trùng", async () => {
    const created = await evaluationService.create(
      working1.id,
      R({ decisionNo: undefined, decisionOn: `${YEAR}-09-25` }) as never,
      actorUserId,
    );
    expect(created.evalType).toBe("REWARD");
    expect(created.decisionNo).toBeNull();
    expect(created.decisionOn).toBe(`${YEAR}-09-25`);
  });

  it("WB_UC1.40_08 – gọi trực tiếp create(): có số QĐ nhưng decisionOn = null → lưu, bỏ qua kiểm tra trùng", async () => {
    const created = await evaluationService.create(
      working1.id,
      R({ decisionNo: `211/QĐ-ĐHTL-${suffix}`, decisionOn: null }) as never,
      actorUserId,
    );
    expect(created.decisionNo).toBe(`211/QĐ-ĐHTL-${suffix}`);
    expect(created.decisionOn).toBeNull();
  });

  it("WB_UC1.40_09 – tra cứu mã nhân sự tồn tại → 200", async () => {
    const res = await get(`/api/employees/by-code/${working1.staffCode}`);
    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe(working1.id);
    expect(res.body.data.workStatus).toBe("working");
    expect(res.body.data).toHaveProperty("fullName");
    expect(res.body.data).toHaveProperty("currentOrgUnitName");
    expect(res.body.data).toHaveProperty("currentPositionTitle");
  });

  it("WB_UC1.40_10 – tra cứu mã không tồn tại → 404", async () => {
    const res = await get("/api/employees/by-code/CB9999999");
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Không tìm thấy nhân sự");
  });

  it("WB_UC1.40_11 – mã nhân sự dài 31 ký tự → 400 Zod", async () => {
    const res = await get("/api/employees/by-code/CB00000000000000000000000000001");
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(INVALID);
    expect(res.body.fields.staffCode).toBeTruthy();
  });
});
