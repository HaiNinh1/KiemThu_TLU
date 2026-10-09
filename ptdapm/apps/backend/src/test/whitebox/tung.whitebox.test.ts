import type { CreateEmployeeInput } from "@hrms/shared";
import { and, count, eq, inArray, sql } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { auth } from "../../common/auth";
import { FieldValidationError } from "../../common/utils/errors";
import { db } from "../../db";
import { auditLogs } from "../../db/schema/audit";
import { authRoles, authUsers, session as sessionTable } from "../../db/schema/auth";
import { campuses } from "../../db/schema/campuses";
import { contractTypes, employmentContracts } from "../../db/schema/contracts";
import { employeeAssignments, employeeTerminations, employees } from "../../db/schema/employees";
import { employeeEvaluations } from "../../db/schema/evaluations";
import { orgUnits } from "../../db/schema/organization";
import { salaryGradeSteps, salaryGrades } from "../../db/schema/salary";
import { addDays } from "../../modules/contracts/contract-status";
import { create as createEmployeeService } from "../../modules/employees/employee.service";
import {
  AUTO_TERMINATION_REASON,
  runContractStatusJob,
} from "../../modules/jobs/contract-status.job";
import {
  ACTIVE_CONTRACT_WARNING,
  ALREADY_TERMINATED_MESSAGE,
  MANAGER_POSITION_MESSAGE,
} from "../../modules/terminations/termination.service";
import { loginCookies, sendRequest } from "../helpers";

// Kiểm thử hộp trắng – Ngô Quang Tùng (UC 1.29, 1.31, 1.33, 1.34, 1.35).
// Mỗi `it` ứng với một dòng trong bảng ca kiểm thử của báo cáo NgoQuangTung_KiemThuHopTrang.md.

const suffix = `${Date.now()}`.slice(-8);
let seq = 0;
const createdEmployeeIds: string[] = [];
const createdUserIds: string[] = [];
let campusId: string;
let unit1Id: string; // "Khoa CNTT" của bộ test
let unit2Id: string;
let unit1Name: string;
let contractTypeId: string; // "HĐ 12 tháng", renewalGraceDays = 30
let employeeRoleId: string;
let adminRoleId: string;
let tccbCookies: string;
let tcktCookies: string;
let tccbUserId: string;

const UNKNOWN_ID = "00000000-0000-4000-8000-000000000000";
const PASSWORD = "wbtest1234";

async function createEmployee(overrides: Partial<typeof employees.$inferInsert> = {}) {
  seq += 1;
  const [row] = await db
    .insert(employees)
    .values({
      staffCode: `WBT${suffix}${seq}`,
      fullName: `WB Tung ${seq}`,
      dob: "1990-01-01",
      gender: "NAM",
      nationalId: `9${suffix}${String(seq).padStart(3, "0")}`,
      address: "175 Tây Sơn",
      email: `wbt.${suffix}.${seq}@wb.test`,
      phone: `08${suffix}`,
      workStatus: "working",
      currentOrgUnitId: unit1Id,
      ...overrides,
    })
    .returning();
  createdEmployeeIds.push(row!.id);
  return row!;
}

async function addContract(
  employeeId: string,
  status: "not_effective" | "valid" | "renewal_wait" | "expired",
  effectiveFrom = "2025-01-01",
  effectiveTo = "2027-12-31",
) {
  seq += 1;
  const [row] = await db
    .insert(employmentContracts)
    .values({
      employeeId,
      contractTypeId,
      contractNo: `HD-WBT-${suffix}-${seq}`,
      signedOn: "2025-01-01",
      effectiveFrom,
      effectiveTo,
      orgUnitId: unit1Id,
      status,
    })
    .returning();
  return row!;
}

/** Tài khoản liên kết (không mật khẩu) + 1 phiên đăng nhập, như terminations.test.ts. */
async function addLinkedAccount(employeeId: string) {
  seq += 1;
  const [user] = await db
    .insert(authUsers)
    .values({
      username: `wbt_${suffix}_${seq}`,
      name: "Linked account",
      employeeId,
      roleId: employeeRoleId,
    })
    .returning();
  createdUserIds.push(user!.id);
  await db.insert(sessionTable).values({
    id: `wbt-session-${suffix}-${seq}`,
    token: `wbt-token-${suffix}-${seq}`,
    userId: user!.id,
    expiresAt: new Date(Date.now() + 3_600_000),
  });
  return user!;
}

/** Tài khoản đăng nhập được (qua better-auth), tùy chọn liên kết hồ sơ; trả về cookie. */
async function createLoginUser(roleId: string, employeeId: string | null) {
  seq += 1;
  const username = `wbt_login_${suffix}_${seq}`;
  const result = await auth.api.signUpEmail({
    body: {
      email: `${username}@wb-nomatch.test`,
      password: PASSWORD,
      name: "WB login user",
      username,
      roleId,
    },
  });
  const userId = result.user.id;
  createdUserIds.push(userId);
  await db.update(authUsers).set({ employeeId }).where(eq(authUsers.id, userId));
  return loginCookies(username, PASSWORD);
}

async function reloadEmployee(id: string) {
  const [emp] = await db.select().from(employees).where(eq(employees.id, id));
  return emp!;
}

async function contractsOf(employeeId: string) {
  return db
    .select()
    .from(employmentContracts)
    .where(eq(employmentContracts.employeeId, employeeId));
}

async function countEmployees(where?: ReturnType<typeof eq>) {
  const [row] = await db.select({ n: count() }).from(employees).where(where);
  return Number(row!.n);
}

beforeAll(async () => {
  tccbCookies = await loginCookies("tccb_user", "tccb1234");
  tcktCookies = await loginCookies("tckt_user", "tckt1234");
  const [tccb] = await db
    .select({ id: authUsers.id })
    .from(authUsers)
    .where(eq(authUsers.username, "tccb_user"));
  tccbUserId = tccb!.id;
  const roles = await db.select().from(authRoles);
  employeeRoleId = roles.find((r) => r.roleCode === "EMPLOYEE")!.id;
  adminRoleId = roles.find((r) => r.roleCode === "ADMIN")!.id;

  const [campus] = await db
    .insert(campuses)
    .values({ campusCode: `WBTC_${suffix}`, campusName: `WB Campus ${suffix}` })
    .returning({ id: campuses.id });
  campusId = campus!.id;
  unit1Name = `Khoa Công nghệ thông tin WB ${suffix}`;
  const [u1] = await db
    .insert(orgUnits)
    .values({ campusId, unitCode: `WBT1_${suffix}`, unitName: unit1Name, unitType: "KHOA" })
    .returning({ id: orgUnits.id });
  unit1Id = u1!.id;
  const [u2] = await db
    .insert(orgUnits)
    .values({
      campusId,
      unitCode: `WBT2_${suffix}`,
      unitName: `Khoa Kinh tế WB ${suffix}`,
      unitType: "KHOA",
    })
    .returning({ id: orgUnits.id });
  unit2Id = u2!.id;
  const [type] = await db
    .insert(contractTypes)
    .values({
      contractTypeName: `HĐ 12 tháng WB ${suffix}`,
      minMonths: 12,
      maxMonths: 12,
      maxRenewals: 1,
      renewalGraceDays: 30,
    })
    .returning({ id: contractTypes.id });
  contractTypeId = type!.id;
});

afterAll(async () => {
  const entityIds = [...createdEmployeeIds, ...createdUserIds];
  if (entityIds.length > 0) {
    await db.delete(auditLogs).where(inArray(auditLogs.entityId, entityIds));
  }
  if (createdUserIds.length > 0) {
    await db.delete(authUsers).where(inArray(authUsers.id, createdUserIds));
  }
  if (createdEmployeeIds.length > 0) {
    // Hợp đồng, phân công, thôi việc, khen thưởng… bị xóa theo (ON DELETE CASCADE).
    await db.delete(employees).where(inArray(employees.id, createdEmployeeIds));
  }
  await db.delete(contractTypes).where(eq(contractTypes.id, contractTypeId));
  await db.delete(orgUnits).where(inArray(orgUnits.id, [unit1Id, unit2Id]));
  await db.delete(campuses).where(eq(campuses.id, campusId));
});

// ─────────────────────────────────────────────────────────────────────────────
describe("UC 1.29 – Tìm kiếm hồ sơ nhân sự (list)", () => {
  let an: typeof employees.$inferSelect; // Nguyễn Văn An – Nam, PGS, Trưởng khoa, HĐ valid, Khoa CNTT
  let dung: typeof employees.$inferSelect; // Phạm Thị Dung – Nữ, pending, Khoa CNTT
  let hoa: typeof employees.$inferSelect; // Nguyễn Thị Hoa – Nữ, terminated, Khoa Kinh tế

  const list = (query: string) =>
    sendRequest("GET", `/api/employees${query}`, { cookies: tccbCookies });

  beforeAll(async () => {
    an = await createEmployee({
      fullName: "Nguyễn Văn An",
      gender: "NAM",
      academicRank: "PGS",
      currentPositionTitle: "Trưởng khoa",
      contractStatus: "valid",
    });
    dung = await createEmployee({
      fullName: "Phạm Thị Dung",
      gender: "NU",
      email: `dung.pt.${suffix}@wb.test`,
      workStatus: "pending",
      contractStatus: "none",
    });
    hoa = await createEmployee({
      fullName: "Nguyễn Thị Hoa",
      gender: "NU",
      workStatus: "terminated",
      contractStatus: "expired",
      currentOrgUnitId: unit2Id,
    });
  });

  it("WB_UC1.29_01 – không tham số trả toàn bộ hồ sơ", async () => {
    const total = await countEmployees();
    const res = await list("");
    expect(res.status).toBe(200);
    expect(res.body.data.total).toBe(total);
    expect(res.body.data.page).toBe(1);
    expect(res.body.data.pageSize).toBe(20);
  });

  it("WB_UC1.29_02 – query sai enum bị Zod chặn (400)", async () => {
    const res = await list("?workStatus=nghi_viec");
    expect(res.status).toBe(400);
    expect(res.body.type).toBe("field");
    expect(res.body.error).toBe("Dữ liệu không hợp lệ");
    expect(res.body.fields.workStatus).toBeTruthy();
  });

  it("WB_UC1.29_03 – tìm theo họ tên", async () => {
    const res = await list(`?search=${encodeURIComponent("Nguyễn Văn An")}`);
    expect(res.status).toBe(200);
    expect(res.body.data.total).toBe(1);
    expect(res.body.data.items[0].id).toBe(an.id);
  });

  it("WB_UC1.29_04 – lọc theo đơn vị", async () => {
    const res = await list(`?orgUnitId=${unit1Id}&pageSize=100`);
    expect(res.status).toBe(200);
    const ids = res.body.data.items.map((e: { id: string }) => e.id).sort();
    expect(ids).toEqual([an.id, dung.id].sort());
  });

  it("WB_UC1.29_05 – lọc theo trạng thái làm việc", async () => {
    const res = await list("?workStatus=terminated&pageSize=100");
    expect(res.status).toBe(200);
    const items = res.body.data.items as Array<{ id: string; workStatus: string }>;
    expect(res.body.data.total).toBe(await countEmployees(eq(employees.workStatus, "terminated")));
    expect(items.every((e) => e.workStatus === "terminated")).toBe(true);
    expect(items.map((e) => e.id)).toContain(hoa.id);
  });

  it("WB_UC1.29_06 – lọc theo trạng thái hợp đồng", async () => {
    const res = await list("?contractStatus=valid&pageSize=100");
    expect(res.status).toBe(200);
    const items = res.body.data.items as Array<{ id: string; contractStatus: string }>;
    expect(items.every((e) => e.contractStatus === "valid")).toBe(true);
    expect(items.map((e) => e.id)).toContain(an.id);
  });

  it("WB_UC1.29_07 – lọc theo giới tính", async () => {
    const res = await list("?gender=NU&pageSize=100");
    expect(res.status).toBe(200);
    const items = res.body.data.items as Array<{ id: string; gender: string }>;
    expect(items.every((e) => e.gender === "NU")).toBe(true);
    expect(items.map((e) => e.id)).toEqual(expect.arrayContaining([dung.id, hoa.id]));
  });

  it("WB_UC1.29_08 – lọc theo học hàm/học vị", async () => {
    const res = await list("?academicRank=PGS&pageSize=100");
    expect(res.status).toBe(200);
    const items = res.body.data.items as Array<{ id: string; academicRank: string }>;
    expect(items.every((e) => e.academicRank === "PGS")).toBe(true);
    expect(items.map((e) => e.id)).toContain(an.id);
  });

  it("WB_UC1.29_09 – lọc theo chức vụ (ILIKE)", async () => {
    const res = await list(`?positionTitle=${encodeURIComponent("Trưởng")}&pageSize=100`);
    expect(res.status).toBe(200);
    const items = res.body.data.items as Array<{ id: string; currentPositionTitle: string }>;
    expect(items.every((e) => e.currentPositionTitle.toLowerCase().includes("trưởng"))).toBe(true);
    expect(items.map((e) => e.id)).toContain(an.id);
  });

  it("WB_UC1.29_10 – từ khóa và đơn vị cùng lúc (giao)", async () => {
    const res = await list(`?search=${encodeURIComponent("Nguyễn")}&orgUnitId=${unit1Id}`);
    expect(res.status).toBe(200);
    expect(res.body.data.total).toBe(1);
    expect(res.body.data.items[0].id).toBe(an.id);
  });

  it("WB_UC1.29_11 – từ khóa toàn dấu cách coi như không lọc", async () => {
    const total = await countEmployees();
    const res = await list("?search=%20%20%20");
    expect(res.status).toBe(200);
    expect(res.body.data.total).toBe(total);
  });

  it("WB_UC1.29_12 – ký tự đại diện % và _ được so khớp nguyên văn", async () => {
    const percent = await list("?search=%25");
    expect(percent.status).toBe(200);
    expect(percent.body.data.total).toBe(0);
    expect(percent.body.data.items).toEqual([]);

    const underscore = await list("?search=_&pageSize=100");
    expect(underscore.status).toBe(200);
    const fields = ["fullName", "staffCode", "email", "phone", "nationalId"] as const;
    for (const item of underscore.body.data.items as Array<Record<string, string | null>>) {
      expect(fields.some((f) => (item[f] ?? "").includes("_"))).toBe(true);
    }
    expect(underscore.body.data.total).toBeLessThan(await countEmployees());
  });
});

// ─────────────────────────────────────────────────────────────────────────────
describe("UC 1.31 – Thêm mới hồ sơ nhân sự (create)", () => {
  const B = {
    fullName: "Lê Hoàng Long",
    dob: "1985-05-15",
    gender: "NAM",
    nationalId: "001085012399",
    hometown: "Hà Nội",
    address: "175 Tây Sơn",
    email: "long.lh@tlu.edu.vn",
    phone: "0987650001",
    educationLevel: "LOP_12_12",
    academicRank: "THAC_SI",
  };
  const fixedNationalIds = [
    "001085012399",
    "001085012400",
    "001085012401",
    "001085012402",
    "001085012403",
    "001085012500",
    "001085012501",
    "001085012502",
  ];
  const prefix = `CB${new Date().getFullYear()}`;

  const post = (body: unknown) =>
    sendRequest("POST", "/api/employees", { cookies: tccbCookies, body });

  async function maxStaffNo(): Promise<number> {
    const [row] = await db
      .select({
        maxNo: sql<
          string | null
        >`max(cast(substring(${employees.staffCode} from ${prefix.length + 1}::int) as integer))`,
      })
      .from(employees)
      .where(sql`${employees.staffCode} ~ ${`^${prefix}[0-9]{3,}$`}`);
    return Number(row?.maxNo ?? 0);
  }

  async function idsByNationalId(nationalId: string) {
    const rows = await db
      .select({ id: employees.id })
      .from(employees)
      .where(eq(employees.nationalId, nationalId));
    return rows.map((r) => r.id);
  }

  async function track(nationalId: string) {
    for (const id of await idsByNationalId(nationalId)) {
      if (!createdEmployeeIds.includes(id)) createdEmployeeIds.push(id);
    }
  }

  beforeAll(async () => {
    // CSDL riêng của bộ test: dọn dữ liệu sót lại từ lần chạy trước (nếu có).
    await db.delete(employees).where(inArray(employees.nationalId, fixedNationalIds));
  });

  afterAll(async () => {
    for (const id of fixedNationalIds) await track(id);
  });

  it("WB_UC1.31_01 – tạo thành công, mã cán bộ do hệ thống sinh", async () => {
    const expectedNo = (await maxStaffNo()) + 1;
    const res = await post({ ...B, staffCode: "HACKED", workStatus: "working" });
    expect(res.status).toBe(200);
    const created = res.body.data;
    createdEmployeeIds.push(created.id);
    expect(created.staffCode).toBe(`${prefix}${String(expectedNo).padStart(3, "0")}`);
    expect(created.workStatus).toBe("pending");
    expect(created.contractStatus).toBe("none");
    expect(created.taxCode).toBeNull();
    const audits = await db
      .select()
      .from(auditLogs)
      .where(and(eq(auditLogs.entityId, created.id), eq(auditLogs.action, "CREATE")));
    expect(audits).toHaveLength(1);
  });

  it("WB_UC1.31_02 – body sai bị Zod chặn (400 + fields)", async () => {
    const res = await post({
      ...B,
      fullName: "",
      nationalId: "00108501239",
      email: "long.lh@",
      dob: "1990-02-31",
    });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Dữ liệu không hợp lệ");
    expect(res.body.fields).toMatchObject({
      fullName: "Họ tên không được để trống",
      nationalId: "Số CCCD phải gồm đúng 12 chữ số",
      email: "Email không hợp lệ",
      dob: "Ngày không hợp lệ",
    });
    expect(await idsByNationalId("00108501239")).toHaveLength(0);
  });

  it("WB_UC1.31_03 – gọi thẳng create() với CCCD toàn dấu cách", async () => {
    const error = await createEmployeeService(
      { ...B, nationalId: "   " } as unknown as CreateEmployeeInput,
      tccbUserId,
    ).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(FieldValidationError);
    expect((error as FieldValidationError).fields).toEqual({
      nationalId: "Số CCCD/CMND không hợp lệ",
    });
  });

  it("WB_UC1.31_04 – gọi thẳng create() với email toàn dấu cách", async () => {
    const error = await createEmployeeService(
      { ...B, nationalId: "001085012401", email: "  " } as unknown as CreateEmployeeInput,
      tccbUserId,
    ).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(FieldValidationError);
    expect((error as FieldValidationError).fields).toEqual({ email: "Email không hợp lệ" });
    expect(await idsByNationalId("001085012401")).toHaveLength(0);
  });

  it("WB_UC1.31_05 – có đơn vị công tác hợp lệ", async () => {
    const res = await post({
      ...B,
      nationalId: "001085012502",
      email: "long.lh5@tlu.edu.vn",
      currentOrgUnitId: unit1Id,
    });
    expect(res.status).toBe(200);
    createdEmployeeIds.push(res.body.data.id);
    expect(res.body.data.currentOrgUnitId).toBe(unit1Id);
    expect(res.body.data.workStatus).toBe("pending");
  });

  it("WB_UC1.31_06 – đơn vị công tác không tồn tại (400 field)", async () => {
    const before = await countEmployees();
    const res = await post({
      ...B,
      nationalId: "001085012501",
      email: "long.lh6@tlu.edu.vn",
      currentOrgUnitId: UNKNOWN_ID,
    });
    expect(res.status).toBe(400);
    expect(res.body.type).toBe("field");
    expect(res.body.fields).toEqual({ currentOrgUnitId: "Đơn vị không tồn tại" });
    expect(await countEmployees()).toBe(before);
  });

  it("WB_UC1.31_07 – CCCD đã tồn tại", async () => {
    const maxBefore = await maxStaffNo();
    const res = await post({ ...B, email: "long.lh2@tlu.edu.vn" });
    expect(res.status).toBe(400);
    expect(res.body.fields).toEqual({ nationalId: "Số CCCD/CMND đã tồn tại" });
    const [byEmail] = await db
      .select({ n: count() })
      .from(employees)
      .where(eq(employees.email, "long.lh2@tlu.edu.vn"));
    expect(Number(byEmail!.n)).toBe(0);
    expect(await maxStaffNo()).toBe(maxBefore);
  });

  it("WB_UC1.31_08 – email đã tồn tại (không phân biệt hoa thường)", async () => {
    const res = await post({ ...B, nationalId: "001085012400", email: "LONG.LH@TLU.EDU.VN" });
    expect(res.status).toBe(400);
    expect(res.body.fields).toEqual({ email: "Email đã tồn tại" });
    expect(await idsByNationalId("001085012400")).toHaveLength(0);
  });

  it("WB_UC1.31_09 – tranh chấp đồng thời: INSERT vi phạm UNIQUE national_id", async () => {
    const nationalId = "001085012500";
    let pending: Promise<{ status: number; body: { fields?: Record<string, string> } }> | undefined;
    await db.transaction(async (tx) => {
      // Giao dịch "kia" đã INSERT nhưng chưa commit ⇒ kiểm tra ở đỉnh 15 không thấy.
      await tx.insert(employees).values({
        staffCode: `WBTX${suffix}`,
        fullName: "Giao dịch song song",
        dob: "1985-05-15",
        gender: "NAM",
        nationalId,
        address: "175 Tây Sơn",
        email: "long.lh4@tlu.edu.vn",
        phone: "0987650004",
      });
      pending = post({ ...B, nationalId, email: "long.lh3@tlu.edu.vn" }).then((r) => r);
      // Chờ tới khi yêu cầu HTTP bị chặn ở lệnh INSERT (đợi khóa chỉ mục UNIQUE).
      for (let i = 0; i < 100; i++) {
        const [row] = await db.execute<{ n: number }>(
          sql`select count(*)::int as n from pg_stat_activity
              where wait_event_type = 'Lock' and query ilike 'insert into "employees"%'`,
        );
        if (row && Number(row.n) > 0) break;
        await new Promise((r) => setTimeout(r, 50));
      }
    });
    const res = await pending!;
    expect(res.status).toBe(400);
    expect(res.body.fields).toEqual({ nationalId: "Số CCCD/CMND đã tồn tại" });
    expect(await idsByNationalId(nationalId)).toHaveLength(1);
  });

  it("WB_UC1.31_10 – bậc lương không tồn tại (400 field)", async () => {
    const before = await countEmployees();
    const res = await post({
      ...B,
      nationalId: "001085012401",
      email: "long.lh7@tlu.edu.vn",
      salaryGradeStepId: UNKNOWN_ID,
    });
    expect(res.status).toBe(400);
    expect(res.body.type).toBe("field");
    expect(res.body.fields).toEqual({ salaryGradeStepId: "Bậc lương không tồn tại" });
    expect(await countEmployees()).toBe(before);
  });

  it("WB_UC1.31_12 – lỗi CSDL khác 23505 (khóa ngoại ảnh chân dung) được ném lại", async () => {
    const before = await countEmployees();
    const res = await post({
      ...B,
      nationalId: "001085012402",
      email: "long.lh8@tlu.edu.vn",
      portraitFileId: UNKNOWN_ID,
    });
    expect(res.status).toBe(400);
    expect(res.body.type).toBe("toast");
    expect(res.body.error).toBe("Dữ liệu tham chiếu không tồn tại");
    expect(await countEmployees()).toBe(before);
  });

  it("WB_UC1.31_13 – có bậc lương hợp lệ", async () => {
    const [step] = await db.select({ id: salaryGradeSteps.id }).from(salaryGradeSteps).limit(1);
    const res = await post({
      ...B,
      nationalId: "001085012403",
      email: "long.lh9@tlu.edu.vn",
      salaryGradeStepId: step!.id,
    });
    expect(res.status).toBe(200);
    createdEmployeeIds.push(res.body.data.id);
    expect(res.body.data.salaryGradeStepId).toBe(step!.id);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
describe("UC 1.33 – Đánh dấu thôi việc nhân sự (terminate)", () => {
  const terminate = (employeeId: string, body: unknown) =>
    sendRequest("POST", `/api/employees/${employeeId}/terminate`, { cookies: tccbCookies, body });
  const validBody = {
    terminatedOn: "2026-09-30",
    reason: "Định cư nước ngoài",
    contractLiquidationReason: "Thỏa thuận chấm dứt HĐ trước hạn",
  };

  async function terminationsOf(employeeId: string) {
    return db
      .select()
      .from(employeeTerminations)
      .where(eq(employeeTerminations.employeeId, employeeId));
  }

  async function userOf(userId: string) {
    const [u] = await db.select().from(authUsers).where(eq(authUsers.id, userId));
    return u!;
  }

  async function sessionCount(userId: string) {
    const rows = await db.select().from(sessionTable).where(eq(sessionTable.userId, userId));
    return rows.length;
  }

  it("WB_UC1.33_01 – HĐ còn hiệu lực, có lý do thanh lý, có tài khoản", async () => {
    const emp = await createEmployee({ contractStatus: "valid" });
    await addContract(emp.id, "valid");
    const user = await addLinkedAccount(emp.id);
    const res = await terminate(emp.id, validBody);
    expect(res.status).toBe(200);
    expect(res.body.data.contractLiquidationReason).toBe(validBody.contractLiquidationReason);
    const after = await reloadEmployee(emp.id);
    expect(after.workStatus).toBe("terminated");
    expect(after.contractStatus).toBe("expired");
    expect(after.currentOrgUnitId).toBeNull();
    expect((await contractsOf(emp.id)).every((c) => c.status === "expired")).toBe(true);
    expect((await userOf(user.id)).status).toBe("locked");
    expect(await sessionCount(user.id)).toBe(0);
    const audits = await db
      .select()
      .from(auditLogs)
      .where(and(eq(auditLogs.entityId, emp.id), eq(auditLogs.action, "TERMINATE")));
    expect(audits).toHaveLength(1);
  });

  it("WB_UC1.33_02 – body sai bị Zod chặn", async () => {
    const emp = await createEmployee({ contractStatus: "expired" });
    const badDate = await terminate(emp.id, { terminatedOn: "2026-09-31", reason: "Nghỉ việc" });
    expect(badDate.status).toBe(400);
    expect(badDate.body.fields.terminatedOn).toBe("Ngày thôi việc không hợp lệ");
    const blankReason = await terminate(emp.id, { terminatedOn: "2026-09-30", reason: "  " });
    expect(blankReason.status).toBe(400);
    expect(blankReason.body.fields.reason).toBe("Lý do thôi việc không được để trống");
    expect((await reloadEmployee(emp.id)).workStatus).toBe("working");
  });

  it("WB_UC1.33_03 – không tìm thấy nhân sự (404)", async () => {
    const res = await terminate(UNKNOWN_ID, validBody);
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Không tìm thấy hồ sơ nhân sự");
  });

  it("WB_UC1.33_04 – nhân sự đã thôi việc (E1)", async () => {
    const emp = await createEmployee({ workStatus: "terminated", contractStatus: "expired" });
    const res = await terminate(emp.id, { terminatedOn: "2026-09-30", reason: "Nghỉ việc" });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(ALREADY_TERMINATED_MESSAGE);
  });

  it("WB_UC1.33_05 – đang giữ chức vụ quản lý (E2, 9a Đúng)", async () => {
    const emp = await createEmployee({
      currentPositionTitle: "Trưởng khoa",
      contractStatus: "valid",
    });
    await db.insert(employeeAssignments).values({
      employeeId: emp.id,
      orgUnitId: unit1Id,
      positionTitle: "Trưởng khoa",
      startedOn: "2024-01-01",
    });
    const user = await addLinkedAccount(emp.id);
    const res = await terminate(emp.id, { terminatedOn: "2026-09-30", reason: "Nghỉ hưu" });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(MANAGER_POSITION_MESSAGE);
    expect((await reloadEmployee(emp.id)).workStatus).toBe("working");
    expect((await userOf(user.id)).status).toBe("active");
  });

  it("WB_UC1.33_06 – HĐ chờ gia hạn, không đòi lý do thanh lý, không có tài khoản", async () => {
    const emp = await createEmployee({ contractStatus: "renewal_wait" });
    await addContract(emp.id, "renewal_wait", "2025-10-01", "2026-09-30");
    const res = await terminate(emp.id, {
      terminatedOn: "2026-09-30",
      reason: "Không có nhu cầu ký tiếp",
    });
    expect(res.status).toBe(200);
    expect(res.body.data.contractLiquidationReason).toBeNull();
    const after = await reloadEmployee(emp.id);
    expect(after.workStatus).toBe("terminated");
    expect(after.contractStatus).toBe("expired");
    expect(after.currentOrgUnitId).toBeNull();
    const [audit] = await db
      .select()
      .from(auditLogs)
      .where(and(eq(auditLogs.entityId, emp.id), eq(auditLogs.action, "TERMINATE")));
    expect((audit!.newValues as { lockedUserId: string | null }).lockedUserId).toBeNull();
  });

  it("WB_UC1.33_07 – HĐ hết hiệu lực, phân công không chức vụ, có tài khoản", async () => {
    const emp = await createEmployee({ contractStatus: "expired" });
    await addContract(emp.id, "expired", "2024-01-01", "2024-12-31");
    await db.insert(employeeAssignments).values({
      employeeId: emp.id,
      orgUnitId: unit1Id,
      positionTitle: null,
      startedOn: "2024-01-01",
    });
    const user = await addLinkedAccount(emp.id);
    const res = await terminate(emp.id, {
      terminatedOn: "2026-09-30",
      reason: "Chuyển công tác theo nguyện vọng",
    });
    expect(res.status).toBe(200);
    const after = await reloadEmployee(emp.id);
    expect(after.workStatus).toBe("terminated");
    expect(after.currentOrgUnitId).toBeNull();
    expect(after.terminatedOn).toBe("2026-09-30");
    const [assignment] = await db
      .select()
      .from(employeeAssignments)
      .where(eq(employeeAssignments.employeeId, emp.id));
    expect(assignment!.endedOn).toBe("2026-09-30");
    expect((await userOf(user.id)).status).toBe("locked");
    expect(await sessionCount(user.id)).toBe(0);
    const audits = await db
      .select()
      .from(auditLogs)
      .where(and(eq(auditLogs.entityId, emp.id), eq(auditLogs.action, "TERMINATE")));
    expect(audits).toHaveLength(1);
  });

  it("WB_UC1.33_08 – HĐ còn hiệu lực nhưng thiếu lý do thanh lý (A1)", async () => {
    const emp = await createEmployee({ contractStatus: "valid" });
    await addContract(emp.id, "valid");
    for (const extra of [{}, { contractLiquidationReason: "   " }]) {
      const res = await terminate(emp.id, {
        terminatedOn: "2026-09-30",
        reason: "Định cư nước ngoài",
        ...extra,
      });
      expect(res.status).toBe(400);
      expect(res.body.error).toBe(ACTIVE_CONTRACT_WARNING);
      expect(res.body.fields.contractLiquidationReason).toBe(
        "Lý do thanh lý hợp đồng trước hạn không được để trống",
      );
    }
    expect((await reloadEmployee(emp.id)).workStatus).toBe("working");
  });

  it("WB_UC1.33_09 – như _01 nhưng không có tài khoản liên kết", async () => {
    const emp = await createEmployee({ contractStatus: "valid" });
    await addContract(emp.id, "valid");
    const res = await terminate(emp.id, validBody);
    expect(res.status).toBe(200);
    const after = await reloadEmployee(emp.id);
    expect(after.workStatus).toBe("terminated");
    expect(after.contractStatus).toBe("expired");
    const [audit] = await db
      .select()
      .from(auditLogs)
      .where(and(eq(auditLogs.entityId, emp.id), eq(auditLogs.action, "TERMINATE")));
    expect((audit!.newValues as { lockedUserId: string | null }).lockedUserId).toBeNull();
  });

  it("WB_UC1.33_10 – not_effective nhưng vẫn còn HĐ valid (truy vấn 15,16)", async () => {
    const emp = await createEmployee({ contractStatus: "not_effective" });
    await addContract(emp.id, "valid", "2025-01-01", "2026-12-31");
    await addContract(emp.id, "not_effective", "2027-01-01", "2027-12-31");
    const withoutReason = await terminate(emp.id, {
      terminatedOn: "2026-09-30",
      reason: "Định cư nước ngoài",
    });
    expect(withoutReason.status).toBe(400);
    expect(withoutReason.body.error).toBe(ACTIVE_CONTRACT_WARNING);
    const res = await terminate(emp.id, validBody);
    expect(res.status).toBe(200);
    expect(res.body.data.contractLiquidationReason).toBe(validBody.contractLiquidationReason);
    const contracts = await contractsOf(emp.id);
    expect(contracts).toHaveLength(2);
    expect(contracts.every((c) => c.status === "expired")).toBe(true);
    expect((await reloadEmployee(emp.id)).workStatus).toBe("terminated");
  });

  it("WB_UC1.33_11 – chức danh thường nhưng phân công đang mở là quản lý (9b Đúng)", async () => {
    const emp = await createEmployee({ currentPositionTitle: "Giảng viên" });
    await db.insert(employeeAssignments).values({
      employeeId: emp.id,
      orgUnitId: unit1Id,
      positionTitle: "Trưởng bộ môn",
      startedOn: "2024-01-01",
    });
    const res = await terminate(emp.id, validBody);
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(MANAGER_POSITION_MESSAGE);
  });

  it("WB_UC1.33_12 – nhân sự chưa từng có HĐ giữ contractStatus = none", async () => {
    const emp = await createEmployee({ workStatus: "pending", contractStatus: "none" });
    const res = await terminate(emp.id, { terminatedOn: "2026-09-30", reason: "Không nhận việc" });
    expect(res.status).toBe(200);
    expect(res.body.data.contractLiquidationReason).toBeNull();
    const after = await reloadEmployee(emp.id);
    expect(after.workStatus).toBe("terminated");
    expect(after.contractStatus).toBe("none");
    expect(await terminationsOf(emp.id)).toHaveLength(1);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
describe("UC 1.34 – Thôi việc nhân sự tự động (runContractStatusJob)", () => {
  const D = "2026-09-25";
  const TODAY = new Date(2026, 8, 25, 12, 0, 0);
  const run = (ids: string[]) => runContractStatusJob(TODAY, { employeeIds: ids });
  const zero = { activated: 0, renewalWait: 0, expired: 0, terminatedEmployees: 0 };

  async function contractStatus(id: string) {
    const [c] = await db.select().from(employmentContracts).where(eq(employmentContracts.id, id));
    return c!.status;
  }

  it("WB_UC1.34_01 – có employeeIds, cả 3 vòng lặp 0 lần", async () => {
    const emp = await createEmployee({
      workStatus: "terminated",
      contractStatus: "expired",
      currentOrgUnitId: null,
      terminatedOn: "2026-08-20",
    });
    const contract = await addContract(emp.id, "expired", "2025-08-16", "2026-08-15");
    const before = await reloadEmployee(emp.id);
    expect(await run([emp.id])).toEqual(zero);
    const after = await reloadEmployee(emp.id);
    expect(after.updatedAt).toEqual(before.updatedAt);
    const [c] = await db
      .select()
      .from(employmentContracts)
      .where(eq(employmentContracts.id, contract.id));
    expect(c!.updatedAt).toEqual(contract.updatedAt);
    expect(c!.status).toBe("expired");
  });

  it("WB_UC1.34_02 – không truyền options (như bộ hẹn giờ)", async () => {
    // Ngày quá khứ 01/01/2000: không HĐ nào tới hạn kích hoạt/chờ gia hạn/quá hạn ⇒ idempotent,
    // không làm thay đổi dữ liệu seed.
    const snapshot = async () =>
      db
        .select({ id: employmentContracts.id, status: employmentContracts.status })
        .from(employmentContracts)
        .orderBy(employmentContracts.id);
    const before = await snapshot();
    const result = await runContractStatusJob(new Date(2000, 0, 1, 12, 0, 0));
    expect(result).toEqual(zero);
    expect(await snapshot()).toEqual(before);
  });

  it("WB_UC1.34_03 – employeeIds rỗng trả ngay kết quả rỗng", async () => {
    expect(await runContractStatusJob(TODAY, { employeeIds: [] })).toEqual(zero);
  });

  it("WB_UC1.34_04 – HĐ chưa có hiệu lực tới ngày hiệu lực (h = 0)", async () => {
    const emp = await createEmployee({ contractStatus: "not_effective" });
    const contract = await addContract(emp.id, "not_effective", D, addDays(D, 364));
    const result = await run([emp.id]);
    expect(result).toEqual({ ...zero, activated: 1 });
    expect(await contractStatus(contract.id)).toBe("valid");
    expect((await reloadEmployee(emp.id)).contractStatus).toBe("valid");
  });

  it("WB_UC1.34_05 – HĐ còn 31 ngày (> 30) giữ nguyên", async () => {
    const emp = await createEmployee({ contractStatus: "valid" });
    const contract = await addContract(emp.id, "valid", "2025-10-27", addDays(D, 31));
    expect(await run([emp.id])).toEqual(zero);
    expect(await contractStatus(contract.id)).toBe("valid");
  });

  it("WB_UC1.34_06 – HĐ còn 30 ngày chuyển chờ gia hạn", async () => {
    const emp = await createEmployee({ contractStatus: "valid" });
    const contract = await addContract(emp.id, "valid", "2025-10-26", addDays(D, 30));
    expect(await run([emp.id])).toEqual({ ...zero, renewalWait: 1 });
    expect(await contractStatus(contract.id)).toBe("renewal_wait");
    const after = await reloadEmployee(emp.id);
    expect(after.contractStatus).toBe("renewal_wait");
    expect(after.workStatus).toBe("working");
  });

  it("WB_UC1.34_07 – HĐ chờ gia hạn quá hạn, không có HĐ mới ⇒ thôi việc tự động", async () => {
    const emp = await createEmployee({ contractStatus: "renewal_wait" });
    const contract = await addContract(emp.id, "renewal_wait", "2025-09-25", addDays(D, -1));
    await db.insert(employeeAssignments).values({
      employeeId: emp.id,
      orgUnitId: unit1Id,
      startedOn: "2025-09-25",
    });
    const user = await addLinkedAccount(emp.id);
    expect(await run([emp.id])).toEqual({ ...zero, expired: 1, terminatedEmployees: 1 });
    expect(await contractStatus(contract.id)).toBe("expired");
    const after = await reloadEmployee(emp.id);
    expect(after.workStatus).toBe("terminated");
    expect(after.contractStatus).toBe("expired");
    expect(after.currentOrgUnitId).toBeNull();
    expect(after.terminatedOn).toBe(D);
    const [termination] = await db
      .select()
      .from(employeeTerminations)
      .where(eq(employeeTerminations.employeeId, emp.id));
    expect(termination!.isAuto).toBe(true);
    expect(termination!.reason).toBe(AUTO_TERMINATION_REASON);
    const [assignment] = await db
      .select()
      .from(employeeAssignments)
      .where(eq(employeeAssignments.employeeId, emp.id));
    expect(assignment!.endedOn).toBe(D);
    const [u] = await db.select().from(authUsers).where(eq(authUsers.id, user.id));
    expect(u!.status).toBe("locked");
    const sessions = await db.select().from(sessionTable).where(eq(sessionTable.userId, user.id));
    expect(sessions).toHaveLength(0);
    const actions = (
      await db
        .select({ action: auditLogs.action })
        .from(auditLogs)
        .where(inArray(auditLogs.entityId, [emp.id, user.id]))
    ).map((a) => a.action);
    expect(actions).toEqual(expect.arrayContaining(["AUTO_LOCK", "AUTO_TERMINATE"]));
  });

  it("WB_UC1.34_08 – quá hạn nhưng có HĐ mới chưa hiệu lực ⇒ chỉ tính lại contractStatus", async () => {
    const emp = await createEmployee({ contractStatus: "renewal_wait" });
    const old = await addContract(emp.id, "renewal_wait", "2025-09-25", addDays(D, -1));
    const newer = await addContract(emp.id, "not_effective", "2026-10-01", "2027-09-30");
    expect(await run([emp.id])).toEqual({ ...zero, expired: 1 });
    expect(await contractStatus(old.id)).toBe("expired");
    expect(await contractStatus(newer.id)).toBe("not_effective");
    const after = await reloadEmployee(emp.id);
    expect(after.workStatus).toBe("working");
    expect(after.currentOrgUnitId).toBe(unit1Id);
    expect(after.contractStatus).toBe("not_effective");
    const terminations = await db
      .select()
      .from(employeeTerminations)
      .where(eq(employeeTerminations.employeeId, emp.id));
    expect(terminations).toHaveLength(0);
  });

  it("WB_UC1.34_09 – nhân sự đã thôi việc còn HĐ chờ gia hạn quá hạn", async () => {
    const emp = await createEmployee({
      workStatus: "terminated",
      contractStatus: "renewal_wait",
      currentOrgUnitId: null,
      terminatedOn: "2026-09-01",
    });
    const contract = await addContract(emp.id, "renewal_wait", "2025-09-25", addDays(D, -1));
    const before = await reloadEmployee(emp.id);
    expect(await run([emp.id])).toEqual({ ...zero, expired: 1 });
    expect(await contractStatus(contract.id)).toBe("expired");
    const after = await reloadEmployee(emp.id);
    expect(after.updatedAt).toEqual(before.updatedAt);
    expect(after.contractStatus).toBe("renewal_wait");
    const terminations = await db
      .select()
      .from(employeeTerminations)
      .where(eq(employeeTerminations.employeeId, emp.id));
    expect(terminations).toHaveLength(0);
  });

  describe("Kiểm thử vòng lặp – vòng 3 (n = 5)", () => {
    /** 5 nhân sự, mỗi người 1 HĐ chờ gia hạn; m HĐ đầu quá hạn (D − 1), còn lại hết hạn đúng ngày D. */
    async function setup(m: number) {
      const ids: string[] = [];
      for (let i = 0; i < 5; i++) {
        const emp = await createEmployee({ contractStatus: "renewal_wait" });
        await addContract(emp.id, "renewal_wait", "2025-09-25", i < m ? addDays(D, -1) : D);
        ids.push(emp.id);
      }
      return ids;
    }

    async function workStatuses(ids: string[]) {
      return Promise.all(ids.map(async (id) => (await reloadEmployee(id)).workStatus));
    }

    for (const [name, m] of [
      ["tcl0", 0],
      ["tcl1", 1],
      ["tcl2", 2],
      ["tclk (k = 3)", 3],
      ["tcl(n−1)", 4],
      ["tcln", 5],
    ] as const) {
      it(`WB_UC1.34_${name} – lặp ${m} lần`, async () => {
        const ids = await setup(m);
        expect(await run(ids)).toEqual({ ...zero, expired: m, terminatedEmployees: m });
        const statuses = await workStatuses(ids);
        expect(statuses).toEqual(ids.map((_, i) => (i < m ? "terminated" : "working")));
        const contractStatuses = await Promise.all(
          ids.map(async (id) => (await contractsOf(id))[0]!.status),
        );
        expect(contractStatuses).toEqual(ids.map((_, i) => (i < m ? "expired" : "renewal_wait")));
        if (m === 1) {
          // T5 Sai: không có tài khoản ⇒ không có AUTO_LOCK
          const locks = await db
            .select()
            .from(auditLogs)
            .where(and(eq(auditLogs.action, "AUTO_LOCK"), eq(auditLogs.entityId, ids[0]!)));
          expect(locks).toHaveLength(0);
        }
        if (m === 5) {
          for (const id of ids) expect((await reloadEmployee(id)).currentOrgUnitId).toBeNull();
        }
      });
    }

    it("WB_UC1.34_tcl(n+1) – HĐ quá hạn ngoài employeeIds không bị xử lý", async () => {
      const ids = await setup(5);
      const outsider = await createEmployee({ contractStatus: "renewal_wait" });
      const outsiderContract = await addContract(
        outsider.id,
        "renewal_wait",
        "2025-09-25",
        addDays(D, -1),
      );
      expect(await run(ids)).toEqual({ ...zero, expired: 5, terminatedEmployees: 5 });
      expect((await reloadEmployee(outsider.id)).workStatus).toBe("working");
      expect(await contractStatus(outsiderContract.id)).toBe("renewal_wait");
    });
  });
});

// ─────────────────────────────────────────────────────────────────────────────
describe("UC 1.35 – Xem chi tiết hồ sơ nhân sự (getAggregateById, requireEmployeeViewAccess)", () => {
  let subject: typeof employees.$inferSelect; // "CB2025101" của báo cáo
  let adminSubject: typeof employees.$inferSelect; // hồ sơ liên kết tài khoản ADMIN (cùng E1–E4)
  let other: typeof employees.$inferSelect;
  let step: { id: string; stepNo: number; coefficient: string; gradeName: string };
  const evalNameById: Record<string, string> = {};
  let employeeCookies: string;
  let adminLinkedCookies: string;
  let adminUnlinkedCookies: string;

  const evalNames = (res: { body: { data: { evaluations: Array<{ id: string }> } } }) => {
    return res.body.data.evaluations.map((e) => evalNameById[e.id]).sort();
  };

  /** E1 hiện với cả hai; E2 ẩn với nhân viên; E3 ẩn với TCKT; E4 ẩn với cả hai. */
  async function insertEvaluations(employeeId: string) {
    const flags = {
      E1: [true, true],
      E2: [false, true],
      E3: [true, false],
      E4: [false, false],
    } as const;
    for (const [name, [visibleToEmployee, visibleToTckt]] of Object.entries(flags)) {
      const [row] = await db
        .insert(employeeEvaluations)
        .values({
          employeeId,
          evalType: "REWARD",
          rewardName: `WB ${name}`,
          visibleToEmployee,
          visibleToTckt,
        })
        .returning({ id: employeeEvaluations.id });
      evalNameById[row!.id] = name;
    }
  }

  beforeAll(async () => {
    const [s] = await db
      .select({
        id: salaryGradeSteps.id,
        stepNo: salaryGradeSteps.stepNo,
        coefficient: salaryGradeSteps.coefficient,
        gradeName: salaryGrades.gradeName,
      })
      .from(salaryGradeSteps)
      .innerJoin(salaryGrades, eq(salaryGradeSteps.salaryGradeId, salaryGrades.id))
      .where(and(eq(salaryGrades.gradeName, "Giảng viên"), eq(salaryGradeSteps.stepNo, 3)))
      .limit(1);
    step = s!;
    subject = await createEmployee({ fullName: "Nguyễn Văn An", salaryGradeStepId: step.id });
    adminSubject = await createEmployee({ fullName: "Hồ sơ của ADMIN" });
    other = await createEmployee({ fullName: "Lê Văn Cường" });
    await insertEvaluations(subject.id);
    await insertEvaluations(adminSubject.id);
    employeeCookies = await createLoginUser(employeeRoleId, subject.id);
    adminLinkedCookies = await createLoginUser(adminRoleId, adminSubject.id);
    adminUnlinkedCookies = await createLoginUser(adminRoleId, null);
  });

  it("WB_UC1.35_01 – TCCB xem hồ sơ có bậc lương và đơn vị", async () => {
    const res = await sendRequest("GET", `/api/employees/${subject.id}`, { cookies: tccbCookies });
    expect(res.status).toBe(200);
    const data = res.body.data;
    for (const key of [
      "employee",
      "currentOrgUnitName",
      "salaryGradeStep",
      "familyMembers",
      "bankAccounts",
      "previousJobs",
      "partyMemberships",
      "degrees",
      "certifications",
      "foreignWorkPermits",
      "allowances",
      "contracts",
      "evaluations",
      "assignments",
    ]) {
      expect(data).toHaveProperty(key);
    }
    expect(data.salaryGradeStep.stepName).toBe(`Bậc ${step.stepNo}`);
    expect(data.salaryGradeStep.coefficient).toBe(step.coefficient);
    expect(data.salaryGradeStep.gradeName).toBe("Giảng viên");
    expect(data.currentOrgUnitName).toBe(unit1Name);
    expect(evalNames(res)).toEqual(["E1", "E2", "E3", "E4"]);
  });

  it("WB_UC1.35_02 – hồ sơ không tồn tại (404)", async () => {
    const res = await sendRequest("GET", `/api/employees/${UNKNOWN_ID}`, { cookies: tccbCookies });
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Không tìm thấy hồ sơ nhân sự");
  });

  it("WB_UC1.35_03 – hồ sơ không có bậc lương", async () => {
    const emp = await createEmployee({ salaryGradeStepId: null });
    const res = await sendRequest("GET", `/api/employees/${emp.id}`, { cookies: tccbCookies });
    expect(res.status).toBe(200);
    expect(res.body.data.salaryGradeStep).toBeNull();
    expect(res.body.data.currentOrgUnitName).toBe(unit1Name);
    expect(Array.isArray(res.body.data.familyMembers)).toBe(true);
    expect(res.body.data.familyMembers).toHaveLength(0);
  });

  it("WB_UC1.35_05 – hồ sơ đã thôi việc, không còn đơn vị", async () => {
    const emp = await createEmployee({
      workStatus: "terminated",
      contractStatus: "expired",
      currentOrgUnitId: null,
      salaryGradeStepId: step.id,
      terminatedOn: "2026-08-20",
    });
    await addContract(emp.id, "expired", "2025-08-16", "2026-08-15");
    const res = await sendRequest("GET", `/api/employees/${emp.id}`, { cookies: tccbCookies });
    expect(res.status).toBe(200);
    expect(res.body.data.currentOrgUnitName).toBeNull();
    expect(res.body.data.employee.workStatus).toBe("terminated");
    expect(res.body.data.salaryGradeStep).not.toBeNull();
    expect(res.body.data.contracts.map((c: { status: string }) => c.status)).toEqual(["expired"]);
  });

  it("WB_UC1.35_06 – nhân viên xem /me chỉ thấy mục visibleToEmployee", async () => {
    const res = await sendRequest("GET", "/api/employees/me", { cookies: employeeCookies });
    expect(res.status).toBe(200);
    expect(res.body.data.employee.id).toBe(subject.id);
    expect(evalNames(res)).toEqual(["E1", "E3"]);
  });

  it("WB_UC1.35_07 – TCKT chỉ thấy mục visibleToTckt", async () => {
    const res = await sendRequest("GET", `/api/employees/${subject.id}`, { cookies: tcktCookies });
    expect(res.status).toBe(200);
    expect(evalNames(res)).toEqual(["E1", "E2"]);
  });

  it("WB_UC1.35_08 – ADMIN có liên kết xem /me được lọc như nhân viên", async () => {
    const res = await sendRequest("GET", "/api/employees/me", { cookies: adminLinkedCookies });
    expect(res.status).toBe(200);
    expect(res.body.data.employee.id).toBe(adminSubject.id);
    expect(evalNames(res)).toEqual(["E1", "E3"]);
  });

  it("WB_UC1.35_09 – TCCB qua requireEmployeeViewAccess (A2 Sai)", async () => {
    const res = await sendRequest("GET", `/api/employees/${subject.id}/family-members`, {
      cookies: tccbCookies,
    });
    expect(res.status).toBe(200);
  });

  it("WB_UC1.35_10 – nhân viên xem hồ sơ của chính mình (A5 Sai)", async () => {
    const res = await sendRequest("GET", `/api/employees/${subject.id}/family-members`, {
      cookies: employeeCookies,
    });
    expect(res.status).toBe(200);
  });

  it("WB_UC1.35_11 – nhân viên xem hồ sơ người khác (A5a Sai, A5b Đúng)", async () => {
    const res = await sendRequest("GET", `/api/employees/${other.id}/family-members`, {
      cookies: employeeCookies,
    });
    expect(res.status).toBe(403);
    expect(res.body.error).toBe("Không có quyền truy cập");
  });

  it("WB_UC1.35_12 – ADMIN chưa liên kết, email không khớp hồ sơ (A5a Đúng)", async () => {
    const res = await sendRequest("GET", `/api/employees/${subject.id}/family-members`, {
      cookies: adminUnlinkedCookies,
    });
    expect(res.status).toBe(403);
    expect(res.body.error).toBe("Không có quyền truy cập");
  });
});
