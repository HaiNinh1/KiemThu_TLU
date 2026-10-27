// Lớp truy cập CSDL (DataAccess). Khi kiểm thử đơn vị, toàn bộ module này được thay bằng stub (vi.mock).
function notConnected(): never {
  throw new Error("Chưa kết nối CSDL");
}

export const db = {
  findUnit: async (id: string): Promise<any> => notConnected(),
  findUnitByCode: async (code: string): Promise<any> => notConnected(),
  insertUnit: async (data: any): Promise<any> => notConnected(),
  findActiveChildren: async (id: string): Promise<any[]> => notConnected(),
  moveChildren: async (id: string, newParentId: string): Promise<void> => notConnected(),
  updateStatus: async (id: string, status: string): Promise<void> => notConnected(),
  findEmployees: async (id: string): Promise<any[]> => notConnected(),
  moveEmployee: async (employeeId: string, unitId: string): Promise<void> => notConnected(),
};
