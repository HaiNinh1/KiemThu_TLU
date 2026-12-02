// Lớp truy cập CSDL (DataAccess) của phân hệ Hợp đồng lao động.
// Khi kiểm thử đơn vị, toàn bộ module này được thay bằng stub (vi.mock).
function notConnected(): never {
  throw new Error("Chưa kết nối CSDL");
}

export const db = {
  today: (): string => notConnected(),
  findEmployee: async (id: string): Promise<any> => notConnected(),
  findContractType: async (id: string): Promise<any> => notConnected(),
  countContractsByType: async (employeeId: string, typeId: string): Promise<number> => notConnected(),
  findEmployeeContracts: async (employeeId: string): Promise<any[]> => notConnected(),
  findContractByNo: async (no: string): Promise<any> => notConnected(),
  insertContract: async (employeeId: string, data: any): Promise<any> => notConnected(),
  findContract: async (id: string): Promise<any> => notConnected(),
  findOtherEmployeeContracts: async (employeeId: string, exceptId: string): Promise<any[]> => notConnected(),
  findOtherContractByNo: async (no: string, exceptId: string): Promise<any> => notConnected(),
  updateContract: async (id: string, data: any): Promise<any> => notConnected(),
  findAppliedContracts: async (employeeId: string): Promise<any[]> => notConnected(),
  updateEmployeeContractStatus: async (employeeId: string, status: string): Promise<void> => notConnected(),
  insertAuditLog: async (actorUserId: string, action: string, entityId: string): Promise<void> => notConnected(),
};
