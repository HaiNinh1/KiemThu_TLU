// Lớp truy cập CSDL (DataAccess) của phân hệ Hồ sơ nhân sự.
// Khi kiểm thử đơn vị, toàn bộ module này được thay bằng stub (vi.mock).
function notConnected(): never {
  throw new Error("Chưa kết nối CSDL");
}

export const db = {
  findEmployees: async (orgUnitId?: string): Promise<any[]> => notConnected(),
  findByNationalId: async (nationalId: string): Promise<any> => notConnected(),
  findOrgUnit: async (id: string): Promise<any> => notConnected(),
  nextStaffCode: async (): Promise<string> => notConnected(),
  insertEmployee: async (data: any): Promise<any> => notConnected(),
  insertAuditLog: async (entityId: string, action: string): Promise<void> => notConnected(),
  findEmployee: async (id: string): Promise<any> => notConnected(),
  updateEmployee: async (id: string, data: any): Promise<void> => notConnected(),
  expireContracts: async (id: string): Promise<void> => notConnected(),
  lockUserAccount: async (id: string): Promise<void> => notConnected(),
};
