import { eq, inArray } from "drizzle-orm";
import ExcelJS from "exceljs";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { db } from "../../db";
import { employees } from "../../db/schema";
import { app, extractCookies, signIn } from "../../test/helpers";

async function importAs(username: string, password: string, file: File) {
  const signInRes = await signIn(username, password);
  const cookies = extractCookies(signInRes);
  return request(app)
    .post("/api/employees/import")
    .set("Cookie", cookies)
    .attach("file", Buffer.from(await file.arrayBuffer()), {
      filename: file.name,
      contentType: file.type,
    });
}

async function tccbImport(file: File) {
  return importAs("tccb_user", "tccb1234", file);
}

const TEMPLATE_HEADERS = [
  "Họ tên (*)",
  "Ngày sinh (*)",
  "Giới tính (*)",
  "Số CCCD/CMND (*)",
  "Số điện thoại (*)",
  "Email (*)",
  "Quê quán (*)",
  "Địa chỉ (*)",
  "Mã số thuế (*)",
  "Trình độ văn hóa (*)",
  "Học hàm/Học vị (*)",
];

let nidCounter = 0;
/** Unique 12-digit CCCD for each call. */
function newNationalId() {
  nidCounter += 1;
  return `9${String(Date.now()).slice(-8)}${String(nidCounter).padStart(3, "0")}`;
}

type ImportRow = {
  fullName: string;
  dob: string;
  gender: string;
  nationalId: string;
  phone?: string;
  email?: string;
};

async function buildValidExcel(rows: ImportRow[], filename = "test-import.xlsx"): Promise<File> {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Employees");
  worksheet.addRow(TEMPLATE_HEADERS);
  for (const row of rows) {
    worksheet.addRow([
      row.fullName,
      row.dob,
      row.gender,
      row.nationalId,
      row.phone ?? "0912345678",
      row.email ?? `${row.nationalId}@example.com`,
      "Hà Nội",
      "175 Tây Sơn",
      "",
      "12/12",
      "Thạc sĩ",
    ]);
  }
  const buffer = await workbook.xlsx.writeBuffer();
  return new File([buffer], filename, {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
}

const importedNationalIds: string[] = [];

let existingEmployeeNationalId: string;

beforeAll(async () => {
  existingEmployeeNationalId = newNationalId();
  await db.insert(employees).values({
    fullName: "Existing Employee",
    dob: "1990-01-01",
    gender: "NAM",
    nationalId: existingEmployeeNationalId,
    address: "123 Existing St",
    email: `existing.${Date.now()}@example.com`,
    phone: "0901111111",
  });
});

afterAll(async () => {
  if (importedNationalIds.length > 0) {
    await db.delete(employees).where(inArray(employees.nationalId, importedNationalIds));
  }
  await db.delete(employees).where(eq(employees.nationalId, existingEmployeeNationalId));
});

describe("POST /api/employees/import — Valid import", () => {
  test("TC_UC1.31_04: valid Excel file imports all rows with sequential CB{YYYY}{NNN} codes", async () => {
    const nids = [newNationalId(), newNationalId(), newNationalId()];
    importedNationalIds.push(...nids);

    const file = await buildValidExcel([
      { fullName: "Import One", dob: "1990-01-01", gender: "Nam", nationalId: nids[0]! },
      { fullName: "Import Two", dob: "15/06/1992", gender: "Nữ", nationalId: nids[1]! },
      { fullName: "Import Three", dob: "1993-03-03", gender: "Nam", nationalId: nids[2]! },
    ]);

    const res = await tccbImport(file);
    expect(res.status).toBe(200);
    expect(res.body.data.imported).toBe(3);
    expect(res.body.data.errors).toEqual([]);

    const rows = await db
      .select({
        staffCode: employees.staffCode,
        workStatus: employees.workStatus,
        contractStatus: employees.contractStatus,
      })
      .from(employees)
      .where(inArray(employees.nationalId, nids));
    const codes = rows.map((r) => r.staffCode).sort();
    const year = new Date().getFullYear();
    for (const code of codes) expect(code).toMatch(new RegExp(`^CB${year}\\d{3,}$`));
    const numbers = codes.map((c) => Number(c.slice(6)));
    expect(numbers[1]! - numbers[0]!).toBe(1);
    expect(numbers[2]! - numbers[1]!).toBe(1);
    for (const r of rows) {
      expect(r.workStatus).toBe("pending");
      expect(r.contractStatus).toBe("none");
    }
  });
});

describe("POST /api/employees/import — Validation errors", () => {
  test("invalid row data returns errors with row numbers", async () => {
    const file = await buildValidExcel([
      { fullName: "", dob: "not-a-date", gender: "Nam", nationalId: "123" },
    ]);

    const res = await tccbImport(file);
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.imported).toBe(0);
    expect(body.data.errors.length).toBeGreaterThan(0);
    expect(body.data.errors[0].row).toBe(2);
    expect(body.data.errors[0].errors.length).toBeGreaterThan(0);
  });

  test("TC_UC1.31_05: row 3 missing email + row 5 dob 31/02/1990 → errors on rows 3 and 5, nothing imported", async () => {
    const nids = [1, 2, 3, 4, 5].map(() => newNationalId());
    importedNationalIds.push(...nids);
    const file = await buildValidExcel(
      nids.map((nid, i) => ({
        fullName: `Row ${i + 2}`,
        dob: i === 3 ? "31/02/1990" : "1990-01-01",
        gender: "Nam",
        nationalId: nid,
        email: i === 1 ? " " : undefined,
      })),
      "ds_5_thieu.xlsx",
    );

    const res = await tccbImport(file);
    expect(res.status).toBe(200);
    expect(res.body.data.imported).toBe(0);
    expect(res.body.data.errors.map((e: { row: number }) => e.row)).toEqual([3, 5]);

    const inserted = await db
      .select({ id: employees.id })
      .from(employees)
      .where(inArray(employees.nationalId, nids));
    expect(inserted).toHaveLength(0);
  });

  test("duplicate nationalId within file returns error", async () => {
    const dupNid = newNationalId();
    const file = await buildValidExcel([
      {
        fullName: "Person A",
        dob: "1990-01-01",
        gender: "Nam",
        nationalId: dupNid,
        email: "a.dup@example.com",
      },
      {
        fullName: "Person B",
        dob: "1991-02-02",
        gender: "Nữ",
        nationalId: dupNid,
        email: "b.dup@example.com",
      },
    ]);

    const res = await tccbImport(file);
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.imported).toBe(0);
    expect(body.data.errors.length).toBe(2);
    const allMessages = body.data.errors.flatMap((e: { errors: string[] }) => e.errors);
    expect(allMessages.some((m: string) => m.includes("trùng"))).toBe(true);
  });

  test("nationalId already in DB returns error", async () => {
    const file = await buildValidExcel([
      {
        fullName: "Duplicate DB",
        dob: "1990-01-01",
        gender: "Nam",
        nationalId: existingEmployeeNationalId,
        email: "dup.db@example.com",
      },
    ]);

    const res = await tccbImport(file);
    expect(res.status).toBe(200);
    const body = res.body;
    expect(body.data.imported).toBe(0);
    const allMessages = body.data.errors.flatMap((e: { errors: string[] }) => e.errors);
    expect(allMessages.some((m: string) => m.includes("tồn tại"))).toBe(true);
  });
});

describe("POST /api/employees/import — File validation", () => {
  test("TC_UC1.31_05: .csv file is rejected (400)", async () => {
    const signInRes = await signIn("tccb_user", "tccb1234");
    const cookies = extractCookies(signInRes);
    const res = await request(app)
      .post("/api/employees/import")
      .set("Cookie", cookies)
      .attach("file", Buffer.from("fullName,dob\nA,1990-01-01"), {
        filename: "ds_nhansu.csv",
        contentType: "text/csv",
      });
    expect(res.status).toBe(400);
    expect(res.body.error).toContain("Định dạng file không hợp lệ");
  });

  test("non-Excel file returns 400", async () => {
    const signInRes = await signIn("tccb_user", "tccb1234");
    const cookies = extractCookies(signInRes);
    const res = await request(app)
      .post("/api/employees/import")
      .set("Cookie", cookies)
      .attach("file", Buffer.from("not excel"), {
        filename: "data.txt",
        contentType: "text/plain",
      });
    expect(res.status).toBe(400);
  });

  test("EMPLOYEE cannot import (403)", async () => {
    const file = await buildValidExcel([
      { fullName: "No Access", dob: "1990-01-01", gender: "Nam", nationalId: newNationalId() },
    ]);
    const res = await importAs("employee_user", "employee1234", file);
    expect(res.status).toBe(403);
  });
});

describe("GET /api/employees/import/template", () => {
  test("template download returns xlsx", async () => {
    const signInRes = await signIn("tccb_user", "tccb1234");
    const cookies = extractCookies(signInRes);
    const res = await request(app).get("/api/employees/import/template").set("Cookie", cookies);
    expect(res.status).toBe(200);
    expect(res.headers["content-type"]).toBe(
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
    expect(res.headers["content-disposition"]).toContain("import-template.xlsx");
  });

  test("ADMIN cannot download template (403)", async () => {
    const signInRes = await signIn("admin", "admin123");
    const cookies = extractCookies(signInRes);
    const res = await request(app).get("/api/employees/import/template").set("Cookie", cookies);
    expect(res.status).toBe(403);
  });
});
