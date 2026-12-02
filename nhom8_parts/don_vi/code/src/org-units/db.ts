// Lớp truy cập CSDL (DataAccess) cho phần kiểm thử đơn vị của Nguyễn Hải Ninh (UC 1.8, 1.10, 1.12).
// Khi kiểm thử đơn vị, toàn bộ module này được thay bằng stub (vi.mock).
function notConnected(): never {
  throw new Error("Chưa kết nối CSDL");
}

export const db = {
  today: (): string => "2026-10-25", // ngày chạy mẫu 25/10/2026 của hộp đen, dạng ISO
  // Dùng chung
  findUnit: async (id: string): Promise<any> => notConnected(),
  moveChildren: async (id: string, newParentId: string): Promise<void> => notConnected(),
  insertHistory: async (unitId: string, action: string, detail?: any): Promise<void> => notConnected(),
  // UC 1.8
  findUnitByCode: async (code: string): Promise<any> => notConnected(),
  insertUnit: async (data: any): Promise<any> => notConnected(),
  // UC 1.10
  findActiveChildren: async (id: string): Promise<any[]> => notConnected(),
  countManagers: async (unitIds: string[]): Promise<number> => notConnected(),
  updateUnitsStatus: async (unitIds: string[], status: string): Promise<void> => notConnected(),
  releaseEmployees: async (unitIds: string[]): Promise<void> => notConnected(),
  // UC 1.12
  findSubtreeIds: async (id: string): Promise<string[]> => notConnected(),
  hasActiveManager: async (id: string): Promise<boolean> => notConnected(),
  findEmployees: async (id: string): Promise<any[]> => notConnected(),
  moveEmployee: async (employeeId: string, unitId: string): Promise<void> => notConnected(),
  updateStatus: async (id: string, status: string): Promise<void> => notConnected(),
};
