/**
 * Kiểm thử hộp trắng – Nguyễn Hải Ninh (UC 1.8, 1.10, 1.12, 1.38, 1.39).
 * Mỗi `it` ứng với một dòng trong bảng ca kiểm thử / bảng vòng lặp của
 * nhom8_parts/hop_trang/NguyenHaiNinh_KiemThuHopTrang.md.
 * Dữ liệu test: mã đơn vị bắt đầu bằng "WBN-", tên nhân sự bắt đầu bằng "WBN Emp".
 */
import { getTodayDateString } from "@hrms/shared";
import { and, eq, inArray, isNull, like, sql } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { db } from "../../db";
import {
  campuses,
  contractTypes,
  employeeAssignments,
  employees,
  employmentContracts,
  files,
  orgUnitStatusEvents,
  orgUnits,
} from "../../db/schema";
import { appoint } from "../../modules/assignments/assignment.service";
import { loginCookies, sendRequest } from "../helpers";

const ZERO_UUID = "00000000-0000-0000-0000-000000000000";
const MISSING_FILE_ID = "7d0c2f4e-9a1b-4c3d-8e5f-1a2b3c4d5e6f";
const TAG = crypto.randomUUID().slice(0, 6);

let cookies: string;
let campusId: string;
let decisionFileId: string;

function offsetDate(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return getTodayDateString(date);
}
const today = () => offsetDate(0);

function api(method: string, path: string, body?: unknown) {
  return sendRequest(method, path, { cookies, body });
}

async function unit(
  unitName: string,
  options: {
    code?: string;
    parentId?: string | null;
    status?: "active" | "dissolved" | "merged";
    isLeafConfirmed?: boolean;
  } = {},
) {
  const [row] = await db
    .insert(orgUnits)
    .values({
      campusId,
      unitCode: `WBN-${options.code ?? "U"}-${crypto.randomUUID().slice(0, 8)}`,
      unitName,
      unitType: "PHONG",
      parentId: options.parentId ?? null,
      status: options.status ?? "active",
      isLeafConfirmed: options.isLeafConfirmed ?? false,
    })
    .returning({ id: orgUnits.id });
  return row!.id;
}

async function employee(name: string, overrides: Partial<typeof employees.$inferInsert> = {}) {
  const unique = crypto.randomUUID().replaceAll("-", "").slice(0, 10);
  const [row] = await db
    .insert(employees)
    .values({
      fullName: `WBN Emp ${name} ${unique}`,
      dob: "1990-01-01",
      gender: "NAM",
      nationalId: `WN${unique}`,
      address: "175 Tây Sơn",
      email: `wbn.${unique}@example.com`,
      phone: "0901234567",
      contractStatus: "valid",
      ...overrides,
    })
    .returning({ id: employees.id });
  return row!.id;
}

/** Bổ nhiệm mở tạo thẳng trong CSDL; `syncEmployee` = false để tạo dữ liệu không nhất quán. */
async function appointDirect(
  employeeId: string,
  orgUnitId: string,
  positionTitle: string | null = null,
  syncEmployee = true,
) {
  const [row] = await db
    .insert(employeeAssignments)
    .values({ employeeId, orgUnitId, positionTitle, eventType: "APPOINT", startedOn: "2026-01-01" })
    .returning({ id: employeeAssignments.id });
  if (syncEmployee) {
    await db
      .update(employees)
      .set({
        currentOrgUnitId: orgUnitId,
        currentPositionTitle: positionTitle,
        workStatus: "working",
      })
      .where(eq(employees.id, employeeId));
  }
  return row!.id;
}

async function getUnit(id: string) {
  const [row] = await db.select().from(orgUnits).where(eq(orgUnits.id, id));
  return row!;
}

async function getEmployee(id: string) {
  const [row] = await db.select().from(employees).where(eq(employees.id, id));
  return row!;
}

async function eventsOf(unitIds: string[], eventType: "CREATE" | "DISSOLVE" | "MERGE") {
  return db
    .select()
    .from(orgUnitStatusEvents)
    .where(
      and(
        inArray(orgUnitStatusEvents.orgUnitId, unitIds),
        eq(orgUnitStatusEvents.eventType, eventType),
      ),
    );
}

async function assignmentsOf(employeeId: string) {
  return db
    .select()
    .from(employeeAssignments)
    .where(eq(employeeAssignments.employeeId, employeeId));
}

function D(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    effectiveOn: "2026-06-01",
    decisionNo: "QD-01/2026",
    decisionOn: "2026-05-20",
    decisionFileId,
    ...overrides,
  };
}

async function cleanup() {
  const emps = await db
    .select({ id: employees.id })
    .from(employees)
    .where(like(employees.fullName, "WBN Emp%"));
  const empIds = emps.map((e) => e.id);
  if (empIds.length > 0) {
    await db.delete(employeeAssignments).where(inArray(employeeAssignments.employeeId, empIds));
    await db.delete(employmentContracts).where(inArray(employmentContracts.employeeId, empIds));
    await db.delete(employees).where(inArray(employees.id, empIds));
  }
  const units = await db
    .select({ id: orgUnits.id })
    .from(orgUnits)
    .where(like(orgUnits.unitCode, "WBN-%"));
  const unitIds = units.map((u) => u.id);
  if (unitIds.length > 0) {
    await db.delete(orgUnitStatusEvents).where(inArray(orgUnitStatusEvents.orgUnitId, unitIds));
    await db.delete(employeeAssignments).where(inArray(employeeAssignments.orgUnitId, unitIds));
    await db.update(orgUnits).set({ parentId: null }).where(inArray(orgUnits.id, unitIds));
    await db.delete(orgUnits).where(inArray(orgUnits.id, unitIds));
  }
  await db.delete(files).where(like(files.originalName, "WBN_DECISION%"));
}

beforeAll(async () => {
  await cleanup();
  const [campus] = await db.select({ id: campuses.id }).from(campuses).limit(1);
  campusId = campus!.id;
  const [file] = await db
    .insert(files)
    .values({
      storagePath: "test/QD_2026.pdf",
      originalName: `WBN_DECISION_QD_2026_${TAG}.pdf`,
      mimeType: "application/pdf",
      byteSize: 1,
    })
    .returning({ id: files.id });
  decisionFileId = file!.id;
  cookies = await loginCookies("admin", "admin123");
});

afterAll(async () => {
  await cleanup();
});

// ── UC 1.8 ──────────────────────────────────────────────────────────────────

describe("UC 1.8 – create()", () => {
  it("WB_UC1.8_01 – tạo đơn vị con hợp lệ (P1)", async () => {
    const cntt = await unit("Khoa Công nghệ thông tin", { code: "CNTT" });
    const res = await api("POST", "/api/org-units", {
      parentId: cntt,
      unitCode: `WBN-BM-HTTT-${TAG}`,
      unitName: "Bộ môn Hệ thống thông tin",
      unitType: "BO_MON",
      foundedOn: "2026-09-01",
      email: "httt@tlu.edu.vn",
    });
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("active");
    expect(res.body.data.parentId).toBe(cntt);
    const events = await eventsOf([res.body.data.id], "CREATE");
    expect(events).toHaveLength(1);
    expect(events[0]!.effectiveOn).toBe("2026-09-01");
    expect(events[0]!.reason).toBe("THANH_LAP");
  });

  it("WB_UC1.8_02 – tạo đơn vị gốc, không có foundedOn (P2)", async () => {
    const res = await api("POST", "/api/org-units", {
      unitCode: `WBN-TT-DBCL-${TAG}`,
      unitName: "Trung tâm Đảm bảo chất lượng",
      unitType: "TRUNG_TAM",
    });
    expect(res.status).toBe(200);
    expect(res.body.data.parentId).toBeNull();
    expect(res.body.data.status).toBe("active");
    const events = await eventsOf([res.body.data.id], "CREATE");
    expect(events).toHaveLength(1);
    expect(events[0]!.effectiveOn).toBe(today());
  });

  it("WB_UC1.8_03 – đơn vị cha không tồn tại (P3)", async () => {
    const code = `WBN-BM-X-${TAG}`;
    const res = await api("POST", "/api/org-units", {
      parentId: ZERO_UUID,
      unitCode: code,
      unitName: "Bộ môn X",
      unitType: "BO_MON",
    });
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Không tìm thấy đơn vị tổ chức");
    expect(await db.select().from(orgUnits).where(eq(orgUnits.unitCode, code))).toHaveLength(0);
  });

  it("WB_UC1.8_04 – đơn vị cha đã giải thể / sáp nhập (P4)", async () => {
    const dissolved = await unit("Trung tâm Tin học", { status: "dissolved" });
    const merged = await unit("Phòng Quản trị", { status: "merged" });
    for (const parentId of [dissolved, merged]) {
      const res = await api("POST", "/api/org-units", {
        parentId,
        unitCode: `WBN-TT-TH-01-${crypto.randomUUID().slice(0, 6)}`,
        unitName: "Tổ Hỗ trợ kỹ thuật",
        unitType: "PHONG",
      });
      expect(res.status).toBe(400);
      expect(res.body.error).toBe(
        "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập.",
      );
    }
  });

  it("WB_UC1.8_05 – đơn vị cha là đơn vị nút (P5)", async () => {
    const leaf = await unit("Phòng thí nghiệm Phần mềm", { isLeafConfirmed: true });
    const res = await api("POST", "/api/org-units", {
      parentId: leaf,
      unitCode: `WBN-NHOM-PM-${TAG}`,
      unitName: "Nhóm Kiểm thử",
      unitType: "PHONG",
    });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(
      "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con.",
    );
  });

  it("WB_UC1.8_06 – trùng mã đơn vị (P6)", async () => {
    const code = `WBN-CNTT-${TAG}`;
    await db.insert(orgUnits).values({
      campusId,
      unitCode: code,
      unitName: "Khoa Công nghệ thông tin",
      unitType: "KHOA",
    });
    const res = await api("POST", "/api/org-units", {
      unitCode: code,
      unitName: "Khoa CNTT 2",
      unitType: "KHOA",
    });
    expect(res.status).toBe(409);
    expect(res.body.error).toBe("Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.");
  });

  it("WB_UC1.8_07 – chưa có cơ sở nào (P7)", async () => {
    // Bảng campuses rỗng: đổi tên bảng gốc (khóa ngoại đi theo bảng gốc) và tạo bảng rỗng cùng cấu trúc.
    await db.execute(sql`ALTER TABLE campuses RENAME TO campuses_wbn_bak`);
    await db.execute(sql`CREATE TABLE campuses (LIKE campuses_wbn_bak INCLUDING ALL)`);
    try {
      const res = await api("POST", "/api/org-units", {
        unitCode: `WBN-TRUONG-${TAG}`,
        unitName: "Trường Đại học Thủy Lợi",
        unitType: "HOI_DONG",
      });
      expect(res.status).toBe(400);
      expect(res.body.error).toBe("Không tìm thấy cơ sở — vui lòng kiểm tra dữ liệu hệ thống");
    } finally {
      await db.execute(sql`DROP TABLE campuses`);
      await db.execute(sql`ALTER TABLE campuses_wbn_bak RENAME TO campuses`);
    }
  });
});

// ── UC 1.10 ─────────────────────────────────────────────────────────────────

describe("UC 1.10 – dissolve()", () => {
  it("WB_UC1.10_01 – phương án B chuyển đơn vị con (P1)", async () => {
    const mt = await unit("Khoa Môi trường");
    const c1 = await unit("Bộ môn Kỹ thuật môi trường", { parentId: mt });
    const c2 = await unit("Bộ môn Quản lý môi trường", { parentId: mt });
    const kttnn = await unit("Khoa Kỹ thuật tài nguyên nước");
    const res = await api(
      "POST",
      `/api/org-units/${mt}/dissolve`,
      D({ reason: "KHAC", childAction: "reassign", newParentId: kttnn }),
    );
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("dissolved");
    expect(await eventsOf([mt], "DISSOLVE")).toHaveLength(1);
    for (const c of [c1, c2]) {
      const u = await getUnit(c);
      expect(u.status).toBe("active");
      expect(u.parentId).toBe(kttnn);
    }
  });

  it("WB_UC1.10_02 – phương án A giải thể cả cây (P2)", async () => {
    const mtName = "Khoa Môi trường";
    const mt = await unit(mtName);
    const bm = await unit("Bộ môn Kỹ thuật môi trường", { parentId: mt });
    const ptn = await unit("Phòng thí nghiệm Môi trường", { parentId: bm });
    const emp = await employee("CB2026031");
    await appointDirect(emp, ptn);
    const res = await api(
      "POST",
      `/api/org-units/${mt}/dissolve`,
      D({ reason: "TAI_CO_CAU", childAction: "dissolve_all" }),
    );
    expect(res.status).toBe(200);
    for (const id of [mt, bm, ptn]) expect((await getUnit(id)).status).toBe("dissolved");
    const events = await eventsOf([mt, bm, ptn], "DISSOLVE");
    expect(events).toHaveLength(3);
    for (const e of events.filter((ev) => ev.orgUnitId !== mt)) {
      expect(e.note).toBe(`Giải thể theo đơn vị cấp trên "${mtName}"`);
    }
    expect((await getEmployee(emp)).workStatus).toBe("pending");
  });

  it("WB_UC1.10_03 – không có đơn vị con (P3)", async () => {
    const bm = await unit("Bộ môn Tin học ứng dụng");
    const empA = await employee("CB2026021");
    const empB = await employee("CB2026022");
    await appointDirect(empA, bm, "Giảng viên");
    await appointDirect(empB, bm);
    const [ct] = await db.select({ id: contractTypes.id }).from(contractTypes).limit(1);
    await db.insert(employmentContracts).values({
      employeeId: empA,
      contractTypeId: ct!.id,
      contractNo: `WBN-HD-${crypto.randomUUID().slice(0, 8)}`,
      signedOn: "2026-01-01",
      effectiveFrom: "2026-01-01",
      effectiveTo: "2027-01-01",
      orgUnitId: bm,
      status: "valid",
    });
    const res = await api("POST", `/api/org-units/${bm}/dissolve`, D({ reason: "GIAI_THE" }));
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("dissolved");
    const [contract] = await db
      .select()
      .from(employmentContracts)
      .where(eq(employmentContracts.employeeId, empA));
    expect(contract!.status).toBe("expired");
    for (const id of [empA, empB]) {
      const e = await getEmployee(id);
      expect(e.contractStatus).toBe("none");
      expect(e.workStatus).toBe("pending");
      expect(e.currentOrgUnitId).toBeNull();
      expect(e.currentPositionTitle).toBeNull();
      const [a] = await assignmentsOf(id);
      expect(a!.endedOn).toBe("2026-06-01");
    }
  });

  it("WB_UC1.10_04 – đơn vị không tồn tại (P4)", async () => {
    const res = await api(
      "POST",
      `/api/org-units/${ZERO_UUID}/dissolve`,
      D({ reason: "GIAI_THE" }),
    );
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Không tìm thấy đơn vị tổ chức");
  });

  it("WB_UC1.10_05 – đơn vị đã giải thể / sáp nhập (P5)", async () => {
    for (const [name, status] of [
      ["Trung tâm Tin học", "dissolved"],
      ["Phòng Quản trị", "merged"],
    ] as const) {
      const id = await unit(name, { status });
      const res = await api("POST", `/api/org-units/${id}/dissolve`, D({ reason: "GIAI_THE" }));
      expect(res.status).toBe(400);
      expect(res.body.error).toBe("Đơn vị này không còn hoạt động");
    }
  });

  it("WB_UC1.10_06 – có đơn vị con nhưng chưa chọn phương án (P6)", async () => {
    const mt = await unit("Khoa Môi trường");
    await unit("Bộ môn Kỹ thuật môi trường", { parentId: mt });
    await unit("Bộ môn Quản lý môi trường", { parentId: mt });
    const res = await api("POST", `/api/org-units/${mt}/dissolve`, D({ reason: "GIAI_THE" }));
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Vui lòng chọn phương án xử lý các đơn vị trực thuộc.");
    expect((await getUnit(mt)).status).toBe("active");
  });

  it("WB_UC1.10_07 – phương án B thiếu đơn vị quản lý mới (P7)", async () => {
    const mt = await unit("Khoa Môi trường");
    await unit("Bộ môn Kỹ thuật môi trường", { parentId: mt });
    const res = await api("POST", `/api/org-units/${mt}/dissolve`, { childAction: "reassign" });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(
      "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể.",
    );
    expect((await getUnit(mt)).status).toBe("active");
  });

  it("WB_UC1.10_08 – đơn vị quản lý mới là chính nó / con cháu (P8)", async () => {
    const mt = await unit("Khoa Môi trường");
    const bm = await unit("Bộ môn Kỹ thuật môi trường", { parentId: mt });
    const ptn = await unit("Phòng thí nghiệm Môi trường", { parentId: bm });
    for (const newParentId of [mt, ptn]) {
      const res = await api(
        "POST",
        `/api/org-units/${mt}/dissolve`,
        D({ reason: "GIAI_THE", childAction: "reassign", newParentId }),
      );
      expect(res.status).toBe(400);
      expect(res.body.error).toBe(
        "Đơn vị quản lý mới không được là chính đơn vị này hoặc đơn vị trực thuộc",
      );
    }
    expect((await getUnit(mt)).status).toBe("active");
  });

  it("WB_UC1.10_09 – body sai Zod (P9)", async () => {
    const bm = await unit("Bộ môn Tin học ứng dụng");
    const { decisionNo: _omit, ...withoutNo } = D({ reason: "GIAI_THE" });
    let res = await api("POST", `/api/org-units/${bm}/dissolve`, withoutNo);
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Dữ liệu không hợp lệ");
    expect(res.body.fields.decisionNo).toBe("Số quyết định không được để trống");
    res = await api(
      "POST",
      `/api/org-units/${bm}/dissolve`,
      D({ reason: "GIAI_THE", effectiveOn: "2026-02-31" }),
    );
    expect(res.status).toBe(400);
    expect(res.body.fields.effectiveOn).toBe("Ngày hiệu lực không hợp lệ");
    expect((await getUnit(bm)).status).toBe("active");
  });

  it("WB_UC1.10_10 – file quyết định không tồn tại (P10)", async () => {
    const bm = await unit("Bộ môn Tin học ứng dụng");
    const res = await api(
      "POST",
      `/api/org-units/${bm}/dissolve`,
      D({ reason: "GIAI_THE", decisionFileId: MISSING_FILE_ID }),
    );
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("File quyết định không tồn tại");
    expect((await getUnit(bm)).status).toBe("active");
  });

  it("WB_UC1.10_11 – còn người giữ chức vụ quản lý (P11)", async () => {
    const kt = await unit("Khoa Kinh tế");
    const emp = await employee("CB2026041");
    await appointDirect(emp, kt, "Trưởng khoa");
    const res = await api("POST", `/api/org-units/${kt}/dissolve`, D({ reason: "GIAI_THE" }));
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(
      "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể.",
    );
    expect((await getUnit(kt)).status).toBe("active");
    expect((await getEmployee(emp)).workStatus).toBe("working");
  });

  it("WB_UC1.10_12 – phương án A nhưng thiếu lý do (P12)", async () => {
    const mt = await unit("Khoa Môi trường");
    await unit("Bộ môn Kỹ thuật môi trường", { parentId: mt });
    const res = await api(
      "POST",
      `/api/org-units/${mt}/dissolve`,
      D({ childAction: "dissolve_all" }),
    );
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Dữ liệu không hợp lệ");
    expect(res.body.fields.reason).toBe("Vui lòng chọn lý do giải thể");
    expect((await getUnit(mt)).status).toBe("active");
  });

  it("WB_UC1.10_13 – phương án B hợp lệ nhưng còn chức vụ quản lý (P13)", async () => {
    const mt = await unit("Khoa Môi trường");
    const c1 = await unit("Bộ môn Kỹ thuật môi trường", { parentId: mt });
    const c2 = await unit("Bộ môn Quản lý môi trường", { parentId: mt });
    const kttnn = await unit("Khoa Kỹ thuật tài nguyên nước");
    const emp = await employee("Truong khoa MT");
    await appointDirect(emp, mt, "Trưởng khoa");
    const res = await api(
      "POST",
      `/api/org-units/${mt}/dissolve`,
      D({ reason: "KHAC", childAction: "reassign", newParentId: kttnn }),
    );
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(
      "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể.",
    );
    for (const c of [c1, c2]) expect((await getUnit(c)).parentId).toBe(mt);
    expect((await getUnit(mt)).status).toBe("active");
  });

  it("WB_UC1.10_14 – đơn vị quản lý mới là đơn vị nút (P8, 13 Đ)", async () => {
    const mt = await unit("Khoa Môi trường");
    const bm = await unit("Bộ môn Kỹ thuật môi trường", { parentId: mt });
    const leaf = await unit("Phòng thí nghiệm Phần mềm", { isLeafConfirmed: true });
    const res = await api(
      "POST",
      `/api/org-units/${mt}/dissolve`,
      D({ reason: "KHAC", childAction: "reassign", newParentId: leaf }),
    );
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(
      "Đơn vị quản lý mới là đơn vị nút, không thể nhận đơn vị trực thuộc",
    );
    expect((await getUnit(mt)).status).toBe("active");
    expect((await getUnit(bm)).parentId).toBe(mt);
  });
});

// ── UC 1.10 h) assertValidTargetUnit() – kiểm thử qua POST /merge ──────────

describe("UC 1.10 – assertValidTargetUnit() (gọi qua merge)", () => {
  async function source() {
    const ptb = await unit("Phòng Thiết bị");
    const to = await unit("Tổ Kỹ thuật thiết bị", { parentId: ptb });
    return { ptb, to };
  }
  const merge = (id: string, targetOrgUnitId: string) =>
    api("POST", `/api/org-units/${id}/merge`, D({ reason: "SAP_NHAP", targetOrgUnitId }));

  it("WB_AVT_01 – đích không tồn tại", async () => {
    const { ptb } = await source();
    const res = await merge(ptb, crypto.randomUUID());
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Đơn vị nhận sáp nhập không tồn tại");
  });

  it("WB_AVT_02 – đích không còn hoạt động", async () => {
    const { ptb } = await source();
    const res = await merge(ptb, await unit("Trung tâm Tin học", { status: "dissolved" }));
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Đơn vị nhận sáp nhập không còn hoạt động");
  });

  it("WB_AVT_03 – đích là đơn vị nút", async () => {
    const { ptb } = await source();
    const res = await merge(
      ptb,
      await unit("Phòng thí nghiệm Phần mềm", { isLeafConfirmed: true }),
    );
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(
      "Đơn vị nhận sáp nhập là đơn vị nút, không thể nhận đơn vị trực thuộc",
    );
  });

  it("WB_AVT_04 – đích là chính đơn vị nguồn", async () => {
    const { ptb } = await source();
    const res = await merge(ptb, ptb);
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(
      "Đơn vị nhận sáp nhập không được là chính đơn vị này hoặc đơn vị trực thuộc",
    );
  });

  it("WB_AVT_05 – đích là đơn vị con", async () => {
    const { ptb, to } = await source();
    const res = await merge(ptb, to);
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(
      "Đơn vị nhận sáp nhập không được là chính đơn vị này hoặc đơn vị trực thuộc",
    );
  });

  it("WB_AVT_06 – đích hợp lệ", async () => {
    const { ptb } = await source();
    const res = await merge(ptb, await unit("Phòng Hành chính"));
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("merged");
  });
});

// ── UC 1.10 i) collectDescendantIds() – kiểm thử vòng lặp qua dissolve/merge ─

describe("UC 1.10 – Kiểm thử vòng lặp collectDescendantIds()", () => {
  type Key = "CNTT" | "CNPM" | "HTTT" | "KHMT" | "PTN-PM" | "NHOM-AI";
  const ALL: Key[] = ["CNTT", "CNPM", "HTTT", "KHMT", "PTN-PM", "NHOM-AI"];

  /** Dữ liệu gốc U, có thể đổi cha của một số đơn vị. */
  async function buildU(parentOverride: Partial<Record<Key, Key | null>> = {}) {
    const parentOf: Record<Key, Key | null> = {
      CNTT: null,
      CNPM: "CNTT",
      HTTT: "CNTT",
      KHMT: "CNTT",
      "PTN-PM": "CNPM",
      "NHOM-AI": "KHMT",
      ...parentOverride,
    };
    const ids = {} as Record<Key, string>;
    for (const key of ALL) ids[key] = await unit(key, { code: key });
    for (const key of ALL) {
      const p = parentOf[key];
      await db
        .update(orgUnits)
        .set({ parentId: p ? ids[p] : null })
        .where(eq(orgUnits.id, ids[key]));
    }
    return ids;
  }

  async function dissolveAll(id: string) {
    return api(
      "POST",
      `/api/org-units/${id}/dissolve`,
      D({ reason: "GIAI_THE", childAction: "dissolve_all" }),
    );
  }

  async function dissolvedKeys(ids: Record<Key, string>) {
    const result: Key[] = [];
    for (const key of ALL) if ((await getUnit(ids[key])).status === "dissolved") result.push(key);
    return result;
  }

  it("tcl1 – rootId = HTTT (đơn vị lá), qua merge", async () => {
    const ids = await buildU();
    const phc = await unit("Phòng Hành chính");
    const res = await api(
      "POST",
      `/api/org-units/${ids.HTTT}/merge`,
      D({ reason: "SAP_NHAP", targetOrgUnitId: phc }),
    );
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("merged");
  });

  it("tcl2 – rootId = CNPM", async () => {
    const ids = await buildU();
    const res = await dissolveAll(ids.CNPM);
    expect(res.status).toBe(200);
    expect(await dissolvedKeys(ids)).toEqual(["CNPM", "PTN-PM"]);
    expect(await eventsOf(Object.values(ids), "DISSOLVE")).toHaveLength(2);
  });

  it("tclk – k = 3, NHOM-AI dưới PTN-PM, rootId = CNPM", async () => {
    const ids = await buildU({ "NHOM-AI": "PTN-PM" });
    const res = await dissolveAll(ids.CNPM);
    expect(res.status).toBe(200);
    expect(await dissolvedKeys(ids)).toEqual(["CNPM", "PTN-PM", "NHOM-AI"]);
    expect(await eventsOf(Object.values(ids), "DISSOLVE")).toHaveLength(3);
  });

  it("tcl(n−1) – HTTT tách khỏi cây, rootId = CNTT", async () => {
    const ids = await buildU({ HTTT: null });
    const res = await dissolveAll(ids.CNTT);
    expect(res.status).toBe(200);
    expect(await dissolvedKeys(ids)).toEqual(["CNTT", "CNPM", "KHMT", "PTN-PM", "NHOM-AI"]);
    expect(await eventsOf(Object.values(ids), "DISSOLVE")).toHaveLength(5);
  });

  it("tcln – rootId = CNTT", async () => {
    const ids = await buildU();
    const res = await dissolveAll(ids.CNTT);
    expect(res.status).toBe(200);
    expect(await dissolvedKeys(ids)).toEqual(ALL);
    expect(await eventsOf(Object.values(ids), "DISSOLVE")).toHaveLength(6);
  });

  it("tcl(n+1) – chu trình CNTT.parentId = NHOM-AI, rootId = CNTT", async () => {
    const ids = await buildU({ CNTT: "NHOM-AI" });
    const res = await dissolveAll(ids.CNTT);
    expect(res.status).toBe(200);
    expect(await dissolvedKeys(ids)).toEqual(ALL);
    expect(await eventsOf([ids.CNTT], "DISSOLVE")).toHaveLength(1);
    expect(await eventsOf(Object.values(ids), "DISSOLVE")).toHaveLength(6);
  });
});

// ── UC 1.12 ─────────────────────────────────────────────────────────────────

describe("UC 1.12 – merge()", () => {
  const PTB_NAME = "Phòng Thiết bị";
  const Dm = (targetOrgUnitId: string, overrides: Record<string, unknown> = {}) =>
    D({ reason: "SAP_NHAP", targetOrgUnitId, ...overrides });

  it("WB_UC1.12_01 – sáp nhập, 1 bổ nhiệm mở (P1)", async () => {
    const ptb = await unit(PTB_NAME);
    const to = await unit("Tổ Kỹ thuật thiết bị", { parentId: ptb });
    const phc = await unit("Phòng Hành chính");
    const emp = await employee("CB2026011");
    const oldId = await appointDirect(emp, ptb, "Chuyên viên");
    const res = await api("POST", `/api/org-units/${ptb}/merge`, Dm(phc));
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("merged");
    expect((await getUnit(to)).parentId).toBe(phc);
    const rows = await assignmentsOf(emp);
    expect(rows.find((a) => a.id === oldId)!.endedOn).toBe("2026-06-01");
    const fresh = rows.find((a) => a.id !== oldId)!;
    expect(fresh.orgUnitId).toBe(phc);
    expect(fresh.startedOn).toBe("2026-06-01");
    expect(fresh.note).toBe(`Chuyển từ đơn vị sáp nhập "${PTB_NAME}"`);
    const e = await getEmployee(emp);
    expect(e.contractStatus).toBe("valid");
    expect(e.workStatus).toBe("working");
    expect(e.currentOrgUnitId).toBe(phc);
    const [event] = await eventsOf([ptb], "MERGE");
    expect(event!.mergedIntoOrgUnitId).toBe(phc);
  });

  it("WB_UC1.12_02 – sáp nhập, không có bổ nhiệm mở (P2)", async () => {
    const ptb = await unit(PTB_NAME);
    const phc = await unit("Phòng Hành chính");
    const res = await api("POST", `/api/org-units/${ptb}/merge`, Dm(phc));
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("merged");
    expect(
      await db.select().from(employeeAssignments).where(eq(employeeAssignments.orgUnitId, phc)),
    ).toHaveLength(0);
  });

  it("WB_UC1.12_03 – đơn vị không tồn tại (P3)", async () => {
    const phc = await unit("Phòng Hành chính");
    const res = await api("POST", `/api/org-units/${ZERO_UUID}/merge`, Dm(phc));
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Không tìm thấy đơn vị tổ chức");
  });

  it("WB_UC1.12_04 – đơn vị đã giải thể / sáp nhập (P4)", async () => {
    const phc = await unit("Phòng Hành chính");
    for (const [name, status] of [
      ["Trung tâm Tin học", "dissolved"],
      ["Phòng Quản trị", "merged"],
    ] as const) {
      const id = await unit(name, { status });
      const res = await api("POST", `/api/org-units/${id}/merge`, Dm(phc));
      expect(res.status).toBe(400);
      expect(res.body.error).toBe("Đơn vị này không còn hoạt động");
    }
  });

  it("WB_UC1.12_05 – body sai Zod (P5)", async () => {
    const ptb = await unit(PTB_NAME);
    const phc = await unit("Phòng Hành chính");
    let res = await api(
      "POST",
      `/api/org-units/${ptb}/merge`,
      Dm(phc, { effectiveOn: "2026-02-30" }),
    );
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Dữ liệu không hợp lệ");
    expect(res.body.fields.effectiveOn).toBe("Ngày hiệu lực không hợp lệ");
    const { targetOrgUnitId: _t, ...noTarget } = Dm(phc);
    res = await api("POST", `/api/org-units/${ptb}/merge`, noTarget);
    expect(res.status).toBe(400);
    expect(res.body.fields.targetOrgUnitId).toBe("Đơn vị nhận sáp nhập không được để trống");
    const { decisionFileId: _f, ...noFile } = Dm(phc);
    res = await api("POST", `/api/org-units/${ptb}/merge`, noFile);
    expect(res.status).toBe(400);
    expect(res.body.fields.decisionFileId).toBe("Vui lòng đính kèm file quyết định");
    expect((await getUnit(ptb)).status).toBe("active");
  });

  it("WB_UC1.12_06 – file quyết định không tồn tại (P6)", async () => {
    const ptb = await unit(PTB_NAME);
    const phc = await unit("Phòng Hành chính");
    const res = await api(
      "POST",
      `/api/org-units/${ptb}/merge`,
      Dm(phc, { decisionFileId: MISSING_FILE_ID }),
    );
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("File quyết định không tồn tại");
  });

  it("WB_UC1.12_07 – đích là chính nó / đơn vị con (P7)", async () => {
    const ptb = await unit(PTB_NAME);
    const to = await unit("Tổ Kỹ thuật thiết bị", { parentId: ptb });
    for (const target of [ptb, to]) {
      const res = await api("POST", `/api/org-units/${ptb}/merge`, Dm(target));
      expect(res.status).toBe(400);
      expect(res.body.error).toBe(
        "Đơn vị nhận sáp nhập không được là chính đơn vị này hoặc đơn vị trực thuộc",
      );
    }
  });

  it("WB_UC1.12_08 – còn người giữ chức vụ quản lý (P8)", async () => {
    const pdt = await unit("Phòng Đào tạo");
    const phc = await unit("Phòng Hành chính");
    const emp = await employee("CB2026012");
    await appointDirect(emp, pdt, "Trưởng phòng");
    const res = await api("POST", `/api/org-units/${pdt}/merge`, Dm(phc));
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(
      "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập.",
    );
    expect((await getUnit(pdt)).status).toBe("active");
  });

  it("WB_UC1.12_09 – đích là đơn vị nút (P7, 7 Đ)", async () => {
    const ptb = await unit(PTB_NAME);
    const to = await unit("Tổ Kỹ thuật thiết bị", { parentId: ptb });
    const leaf = await unit("Phòng thí nghiệm Phần mềm", { isLeafConfirmed: true });
    const res = await api("POST", `/api/org-units/${ptb}/merge`, Dm(leaf));
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(
      "Đơn vị nhận sáp nhập là đơn vị nút, không thể nhận đơn vị trực thuộc",
    );
    expect((await getUnit(ptb)).status).toBe("active");
    expect((await getUnit(to)).parentId).toBe(ptb);
  });
});

describe("UC 1.12 – Kiểm thử vòng lặp (for ở câu 13)", () => {
  const TITLES = ["Chuyên viên", "Kỹ thuật viên", "Nhân viên"];

  async function runLoop(k: number) {
    const ptb = await unit("Phòng Thiết bị");
    const phc = await unit("Phòng Hành chính");
    const emps: string[] = [];
    for (let i = 0; i < k; i++) {
      const emp = await employee(`Loop${i}`, {
        contractStatus: i === 1 ? "renewal_wait" : "valid",
      });
      await appointDirect(emp, ptb, TITLES[i % TITLES.length]!);
      emps.push(emp);
    }
    const res = await api(
      "POST",
      `/api/org-units/${ptb}/merge`,
      D({ reason: "SAP_NHAP", targetOrgUnitId: phc }),
    );
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("merged");
    const closed = await db
      .select()
      .from(employeeAssignments)
      .where(
        and(eq(employeeAssignments.orgUnitId, ptb), eq(employeeAssignments.endedOn, "2026-06-01")),
      );
    const opened = await db
      .select()
      .from(employeeAssignments)
      .where(and(eq(employeeAssignments.orgUnitId, phc), isNull(employeeAssignments.endedOn)));
    expect(closed).toHaveLength(k);
    expect(opened).toHaveLength(k);
    for (const [i, id] of emps.entries()) {
      const e = await getEmployee(id);
      expect(e.currentOrgUnitId).toBe(phc);
      expect(e.workStatus).toBe("working");
      expect(e.contractStatus).toBe(i === 1 ? "renewal_wait" : "valid");
    }
  }

  it("tcl0 – 0 bổ nhiệm mở", () => runLoop(0));
  it("tcl1 – 1 bổ nhiệm mở", () => runLoop(1));
  it("tcl2 – 2 bổ nhiệm mở", () => runLoop(2));
  it("tclk – k = 3 bổ nhiệm mở", () => runLoop(3));
  it("tcl(n−1) – 5 bổ nhiệm mở", () => runLoop(5));
  it("tcln – 6 bổ nhiệm mở", () => runLoop(6));
  it("tcl(n+1) – 7 bổ nhiệm mở", () => runLoop(7));
});

// ── UC 1.38 ─────────────────────────────────────────────────────────────────

describe("UC 1.38 – appoint()", () => {
  const appointReq = (orgUnitId: string, body: Record<string, unknown>) =>
    api("POST", `/api/org-units/${orgUnitId}/assignments`, body);

  async function transferSetup() {
    const cntt = await unit("Khoa Công nghệ thông tin");
    const kkt = await unit("Khoa Kinh tế");
    const emp = await employee("CB2026005 Tran Van Hung");
    const oldId = await appointDirect(emp, kkt, "Giảng viên");
    return { cntt, kkt, emp, oldId };
  }

  it("WB_UC1.38_01 – điều chuyển có chức vụ (P1)", async () => {
    const { cntt, kkt, emp, oldId } = await transferSetup();
    const res = await appointReq(cntt, {
      employeeId: emp,
      sourceOrgUnitId: kkt,
      positionTitle: "Phó trưởng khoa",
      startedOn: today(),
    });
    expect(res.status).toBe(200);
    expect(res.body.data.orgUnitId).toBe(cntt);
    expect(res.body.data.positionTitle).toBe("Phó trưởng khoa");
    const old = (await assignmentsOf(emp)).find((a) => a.id === oldId)!;
    expect(old.endedOn).toBe(today());
    expect(old.eventType).toBe("APPOINT");
    const e = await getEmployee(emp);
    expect(e.currentOrgUnitId).toBe(cntt);
    expect(e.currentPositionTitle).toBe("Phó trưởng khoa");
    expect(e.workStatus).toBe("working");
  });

  it('WB_UC1.38_02 – bổ nhiệm mới, "Không chức vụ" (P2)', async () => {
    const cntt = await unit("Khoa Công nghệ thông tin");
    const emp = await employee("CB2026001 Nguyen Van An");
    const res = await appointReq(cntt, {
      employeeId: emp,
      positionTitle: "Không chức vụ",
      startedOn: today(),
    });
    expect(res.status).toBe(200);
    expect(res.body.data.positionTitle).toBeNull();
    const e = await getEmployee(emp);
    expect(e.workStatus).toBe("working");
    expect(e.currentOrgUnitId).toBe(cntt);
  });

  it("WB_UC1.38_03 – đơn vị không tồn tại (P3)", async () => {
    const emp = await employee("CB2026001");
    const res = await appointReq(ZERO_UUID, { employeeId: emp, startedOn: today() });
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Không tìm thấy đơn vị tổ chức");
  });

  it("WB_UC1.38_04 – đơn vị đã giải thể / sáp nhập (P4)", async () => {
    const emp = await employee("CB2026001");
    for (const [name, status] of [
      ["Trung tâm Tin học", "dissolved"],
      ["Phòng Quản trị", "merged"],
    ] as const) {
      const id = await unit(name, { status });
      const res = await appointReq(id, { employeeId: emp, startedOn: today() });
      expect(res.status).toBe(400);
      expect(res.body.error).toBe("Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm");
    }
  });

  it("WB_UC1.38_05 – nhân sự không tồn tại (P5)", async () => {
    const cntt = await unit("Khoa Công nghệ thông tin");
    const res = await appointReq(cntt, { employeeId: ZERO_UUID, startedOn: today() });
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Không tìm thấy nhân sự");
  });

  it("WB_UC1.38_06 – ngày bắt đầu trong quá khứ, gọi trực tiếp service (P6)", async () => {
    const cntt = await unit("Khoa Công nghệ thông tin");
    const emp = await employee("CB2026004 Pham Thi Dung");
    await expect(
      appoint(cntt, { employeeId: emp, startedOn: offsetDate(-1) }),
    ).rejects.toMatchObject({
      statusCode: 400,
      message: "Ngày bắt đầu không được ở trong quá khứ",
    });
    expect(await assignmentsOf(emp)).toHaveLength(0);
  });

  it("WB_UC1.38_07 – nhân sự đã thôi việc (P7)", async () => {
    const cntt = await unit("Khoa Công nghệ thông tin");
    const emp = await employee("CB2026009", { workStatus: "terminated", contractStatus: "none" });
    const res = await appointReq(cntt, { employeeId: emp, startedOn: today() });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Nhân sự đã thôi việc, không thể bổ nhiệm");
  });

  it("WB_UC1.38_08 – hợp đồng không hợp lệ (P8)", async () => {
    const cntt = await unit("Khoa Công nghệ thông tin");
    const emp = await employee("CB2026007", { workStatus: "pending", contractStatus: "none" });
    const res = await appointReq(cntt, { employeeId: emp, startedOn: today() });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(
      "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm",
    );
  });

  it("WB_UC1.38_09 – đã bổ nhiệm tại đơn vị này (P9)", async () => {
    const cntt = await unit("Khoa Công nghệ thông tin");
    const emp = await employee("CB2026001");
    await appointDirect(emp, cntt);
    const res = await appointReq(cntt, { employeeId: emp, startedOn: today() });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Nhân sự đã được bổ nhiệm tại đơn vị này");
  });

  it("WB_UC1.38_10 – sai đơn vị nguồn (P10)", async () => {
    const { cntt, emp } = await transferSetup();
    const pdt = await unit("Phòng Đào tạo");
    const res = await appointReq(cntt, {
      employeeId: emp,
      sourceOrgUnitId: pdt,
      startedOn: today(),
    });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Nhân sự không đang công tác tại đơn vị nguồn đã chọn");
  });

  it("WB_UC1.38_11 – đang công tác nhưng không chọn điều chuyển (P11)", async () => {
    const { cntt, emp } = await transferSetup();
    const res = await appointReq(cntt, { employeeId: emp, startedOn: today() });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(
      "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển",
    );
  });

  it("WB_UC1.38_12 – điều chuyển không gửi chức vụ (P12)", async () => {
    const { cntt, kkt, emp, oldId } = await transferSetup();
    const res = await appointReq(cntt, {
      employeeId: emp,
      sourceOrgUnitId: kkt,
      startedOn: today(),
    });
    expect(res.status).toBe(200);
    expect(res.body.data.positionTitle).toBeNull();
    expect((await assignmentsOf(emp)).find((a) => a.id === oldId)!.endedOn).toBe(today());
    const e = await getEmployee(emp);
    expect(e.currentPositionTitle).toBeNull();
    expect(e.workStatus).toBe("working");
  });

  it("WB_UC1.38_14 – pending nhưng còn bổ nhiệm mở (C3: a S, b Đ)", async () => {
    const cntt = await unit("Khoa Công nghệ thông tin");
    const kkt = await unit("Khoa Kinh tế");
    const emp = await employee("CB2026010", { workStatus: "pending" });
    await appointDirect(emp, kkt, null, false);
    const res = await appointReq(cntt, { employeeId: emp, startedOn: today() });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(
      "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển",
    );
  });
});

// ── UC 1.39 ─────────────────────────────────────────────────────────────────

describe("UC 1.39 – dismissAssignment()", () => {
  const endReq = (orgUnitId: string, assignmentId: string) =>
    api("POST", `/api/org-units/${orgUnitId}/assignments/${assignmentId}/end`);

  async function dismissSetup() {
    const cntt = await unit("Khoa Công nghệ thông tin");
    const emp = await employee("CB2026006 Le Thi Hoa");
    const assignmentId = await appointDirect(emp, cntt, "Trưởng khoa");
    return { cntt, emp, assignmentId };
  }

  it("WB_UC1.39_01 – bãi nhiệm, không còn bổ nhiệm khác (P1)", async () => {
    const { cntt, emp, assignmentId } = await dismissSetup();
    const res = await endReq(cntt, assignmentId);
    expect(res.status).toBe(200);
    expect(res.body.data.endedOn).toBe(today());
    expect(res.body.data.eventType).toBe("APPOINT");
    const dismissRows = (await assignmentsOf(emp)).filter((a) => a.eventType === "DISMISS");
    expect(dismissRows).toHaveLength(1);
    expect(dismissRows[0]!.startedOn).toBe(today());
    expect(dismissRows[0]!.endedOn).toBe(today());
    expect(dismissRows[0]!.positionTitle).toBe("Trưởng khoa");
    const e = await getEmployee(emp);
    expect(e.workStatus).toBe("pending");
    expect(e.currentOrgUnitId).toBeNull();
    expect(e.currentPositionTitle).toBeNull();
  });

  it("WB_UC1.39_02 – còn bổ nhiệm mở khác (P2)", async () => {
    const cntt = await unit("Khoa Công nghệ thông tin");
    const tttv = await unit("Trung tâm Thông tin – Thư viện");
    const emp = await employee("CB2026001 Nguyen Van An");
    await appointDirect(emp, tttv, "Chuyên viên");
    const assignmentId = await appointDirect(emp, cntt, "Giảng viên");
    const res = await endReq(cntt, assignmentId);
    expect(res.status).toBe(200);
    expect(res.body.data.endedOn).toBe(today());
    expect((await assignmentsOf(emp)).filter((a) => a.eventType === "DISMISS")).toHaveLength(1);
    const e = await getEmployee(emp);
    expect(e.workStatus).toBe("working");
    expect(e.currentOrgUnitId).toBe(tttv);
    expect(e.currentPositionTitle).toBe("Chuyên viên");
  });

  it("WB_UC1.39_03 – đơn vị không tồn tại (P3)", async () => {
    const res = await endReq(ZERO_UUID, crypto.randomUUID());
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Không tìm thấy đơn vị tổ chức");
  });

  it("WB_UC1.39_04 – đơn vị đã giải thể / sáp nhập (P4)", async () => {
    for (const [name, status] of [
      ["Trung tâm Tin học", "dissolved"],
      ["Phòng Quản trị", "merged"],
    ] as const) {
      const id = await unit(name);
      const emp = await employee("CB2026099");
      const assignmentId = await appointDirect(emp, id, "Chuyên viên");
      await db.update(orgUnits).set({ status }).where(eq(orgUnits.id, id));
      const res = await endReq(id, assignmentId);
      expect(res.status).toBe(400);
      expect(res.body.error).toBe("Đơn vị này không còn hoạt động, không thể tiếp tục bãi nhiệm");
    }
  });

  it("WB_UC1.39_05 – bổ nhiệm không tồn tại (P5)", async () => {
    const cntt = await unit("Khoa Công nghệ thông tin");
    const res = await endReq(cntt, ZERO_UUID);
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Không tìm thấy bổ nhiệm");
  });

  it("WB_UC1.39_06 – bổ nhiệm đã kết thúc (P6)", async () => {
    const { cntt, emp, assignmentId } = await dismissSetup();
    expect((await endReq(cntt, assignmentId)).status).toBe(200);
    const res = await endReq(cntt, assignmentId);
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Bổ nhiệm này đã kết thúc");
    expect((await assignmentsOf(emp)).filter((a) => a.eventType === "DISMISS")).toHaveLength(1);
  });

  it("WB_UC1.39_07 – id là bản ghi DISMISS (C3: a S, b Đ)", async () => {
    const { cntt, emp, assignmentId } = await dismissSetup();
    expect((await endReq(cntt, assignmentId)).status).toBe(200);
    const [dismissRow] = (await assignmentsOf(emp)).filter((a) => a.eventType === "DISMISS");
    const res = await endReq(cntt, dismissRow!.id);
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Không tìm thấy bổ nhiệm");
  });
});
