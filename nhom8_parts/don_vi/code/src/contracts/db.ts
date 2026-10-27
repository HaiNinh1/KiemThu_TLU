// Lớp truy cập CSDL (DataAccess) của phân hệ Hợp đồng lao động.
// Khi kiểm thử đơn vị, toàn bộ module này được thay bằng stub (vi.mock).
function notConnected(): never {
  throw new Error("Chưa kết nối CSDL");
}

export const db = {
  today: (): string => notConnected(),
  findEmployee: async (id: string): Promise<any> => notConnected(),
  findActiveContractType: async (id: string): Promise<any> => notConnected(),
  findContractByNo: async (no: string): Promise<any> => notConnected(),
  insertContract: async (employeeId: string, data: any): Promise<any> => notConnected(),
  findContract: async (id: string): Promise<any> => notConnected(),
  findOtherContractByNo: async (no: string, id: string): Promise<any> => notConnected(),
  updateContract: async (id: string, data: any): Promise<any> => notConnected(),
  countValidContracts: async (employeeId: string): Promise<number> => notConnected(),
};
