import request from "supertest";
import { describe, expect, test, vi } from "vitest";
import { app } from "../../test/helpers";

vi.mock("../employees/employee.service", () => {
  return {
    list: vi.fn(async () => {
      return {
        items: [
          {
            id: "11111111-1111-1111-1111-111111111111",
            staffCode: "EMP001",
            fullName: "Nguyen Van A",
            gender: "NAM",
            dob: "1990-01-01",
            nationalId: "123456789",
            email: "nva@tlu.edu.vn",
            phone: "0123456789",
            workStatus: "working",
            contractStatus: "active",
          },
          {
            id: "22222222-2222-2222-2222-222222222222",
            staffCode: "EMP002",
            fullName: "Tran Thi B",
            gender: "NU",
            dob: null,
            nationalId: null,
            email: null,
            phone: null,
            workStatus: "pending",
            contractStatus: null,
          },
        ],
        total: 2,
        page: 1,
        pageSize: 500,
      };
    }),
    getAggregateById: vi.fn(async (employeeId: string) => {
      return {
        employee: {
          id: employeeId,
          staffCode: "EMP001",
          fullName: "Nguyen Van A",
          gender: "NAM",
          dob: "1990-01-01",
          nationalId: "123456789",
          email: "nva@tlu.edu.vn",
          phone: "0123456789",
          workStatus: "working",
          contractStatus: "active",
          address: "Hanoi",
          hometown: "Hanoi",
          taxCode: "TAX123",
          socialInsuranceNo: "SOC123",
          healthInsuranceNo: "HEA123",
          currentOrgUnitId: null,
          currentPositionTitle: null,
        },
        familyMembers: [
          {
            relation: "Vo",
            fullName: "Le Thi C",
            dob: "1992-02-02",
            phone: "0987654321",
            isDependent: true,
            note: "None",
          },
        ],
        bankAccounts: [
          {
            bankName: "Techcombank",
            accountNo: "1900123456",
            isPrimary: true,
          },
        ],
        previousJobs: [],
        partyMemberships: [],
        allowances: [],
        degrees: [],
        certifications: [],
        foreignWorkPermits: [],
        contracts: [],
        evaluations: [],
      };
    }),
  };
});

vi.mock("../auth/auth.service", () => {
  return {
    getSessionFromHeaders: vi.fn(async () => {
      return {
        user: {
          id: "admin-user",
          email: "admin@test.local",
          name: "Admin User",
          username: "admin",
          roleId: "admin-role",
          status: "active",
        },
        session: { expiresAt: new Date(Date.now() + 1000000) },
      };
    }),
    isUserLocked: vi.fn(async () => false),
    buildAuthUser: vi.fn(
      async (user: { id: string; username: string; name: string; email: string }) => ({
        id: user.id,
        username: user.username,
        fullName: user.name,
        email: user.email,
        role: "TCCB",
        status: "active",
        employeeId: null,
      }),
    ),
  };
});

// vi.mock calls are hoisted above the imports, so the app below already uses the mocked services.
describe("Employee Export API", () => {
  test("GET /api/employees/export without format defaults to CSV (200)", async () => {
    const res = await request(app).get("/api/employees/export");
    expect(res.status).toBe(200);
    expect(res.headers["content-type"]).toBe("text/csv");
  });

  test("GET /api/employees/export?format=csv returns valid CSV", async () => {
    const res = await request(app).get("/api/employees/export?format=csv");
    expect(res.status).toBe(200);
    expect(res.headers["content-type"]).toBe("text/csv");
    expect(res.headers["content-disposition"]).toBe('attachment; filename="employees.csv"');

    const csvText = res.text;
    // Headers length check
    expect(csvText).toContain(
      "staffCode,fullName,gender,dob,nationalId,email,phone,workStatus,contractStatus",
    );

    // Values check
    expect(csvText).toContain(
      "EMP001,Nguyen Van A,NAM,1990-01-01,123456789,nva@tlu.edu.vn,0123456789,working,active",
    );
    // Handle null values rendered as empty string (4 empty fields between NU and pending)
    expect(csvText).toContain("EMP002,Tran Thi B,NU,,,,,pending,");
  });

  test("GET /api/employees/:id/export without format defaults to CSV (200)", async () => {
    const validUuid = "f47ac10b-58cc-4372-a567-0e02b2c3d479";
    const res = await request(app).get(`/api/employees/${validUuid}/export`);
    expect(res.status).toBe(200);
    expect(res.headers["content-type"]).toBe("text/csv");
  });

  test("GET /api/employees/:id/export?format=csv returns multi-section CSV", async () => {
    const validUuid = "f47ac10b-58cc-4372-a567-0e02b2c3d479";
    const res = await request(app).get(`/api/employees/${validUuid}/export?format=csv`);
    expect(res.status).toBe(200);
    expect(res.headers["content-type"]).toBe("text/csv");
    expect(res.headers["content-disposition"]).toBe(
      `attachment; filename="employee-${validUuid}.csv"`,
    );

    const csvText = res.text;

    expect(csvText).toContain("Employee");
    expect(csvText).toContain(
      "staffCode,fullName,gender,dob,nationalId,email,phone,workStatus,contractStatus,address,hometown,taxCode,socialInsuranceNo,healthInsuranceNo,currentOrgUnitId,currentPositionTitle",
    );

    expect(csvText).toContain(
      "EMP001,Nguyen Van A,NAM,1990-01-01,123456789,nva@tlu.edu.vn,0123456789,working,active,Hanoi,Hanoi,TAX123,SOC123,HEA123,,",
    );

    expect(csvText).toContain("Family Members");
    expect(csvText).toContain("Vo,Le Thi C");

    expect(csvText).toContain("Bank Accounts");
    expect(csvText).toContain("Techcombank,1900123456");
  });

  test("GET /api/employees/export?format=xlsx returns Excel file", async () => {
    const res = await request(app).get("/api/employees/export?format=xlsx").responseType("blob");
    expect(res.status).toBe(200);
    expect(res.headers["content-type"]).toBe(
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
    expect(res.headers["content-disposition"]).toBe('attachment; filename="employees.xlsx"');

    expect((res.body as Buffer).length).toBeGreaterThan(0);
  });

  test("GET /api/employees/:id/export?format=xlsx returns Excel file", async () => {
    const validUuid = "f47ac10b-58cc-4372-a567-0e02b2c3d479";
    const res = await request(app)
      .get(`/api/employees/${validUuid}/export?format=xlsx`)
      .responseType("blob");
    expect(res.status).toBe(200);
    expect(res.headers["content-type"]).toBe(
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
    expect(res.headers["content-disposition"]).toBe(
      `attachment; filename="employee-${validUuid}.xlsx"`,
    );

    expect((res.body as Buffer).length).toBeGreaterThan(0);
  });

  test("GET /api/employees/:id/export?format=pdf returns PDF file", async () => {
    const validUuid = "f47ac10b-58cc-4372-a567-0e02b2c3d479";
    const res = await request(app)
      .get(`/api/employees/${validUuid}/export?format=pdf`)
      .responseType("blob");
    expect(res.status).toBe(200);
    expect(res.headers["content-type"]).toBe("application/pdf");
    expect(res.headers["content-disposition"]).toBe(
      `attachment; filename="employee-${validUuid}.pdf"`,
    );

    expect((res.body as Buffer).length).toBeGreaterThan(0);
  });
});
