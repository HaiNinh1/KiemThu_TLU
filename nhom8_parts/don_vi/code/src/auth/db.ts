// Lớp truy cập CSDL (DataAccess) của phân hệ Xác thực & Phân quyền.
// Khi kiểm thử đơn vị, toàn bộ module này được thay bằng stub (vi.mock).
function notConnected(): never {
  throw new Error("Chưa kết nối CSDL");
}

export const db = {
  checkPassword: async (userId: string, password: string): Promise<boolean> => notConnected(),
  updatePassword: async (userId: string, password: string): Promise<void> => notConnected(),
  findUserByEmail: async (email: string): Promise<any> => notConnected(),
  findEmployee: async (id: string): Promise<any> => notConnected(),
  findRole: async (code: string): Promise<any> => notConnected(),
  insertUser: async (email: string, employee: any, role: any): Promise<any> => notConnected(),
  linkEmployee: async (employeeId: string, userId: string): Promise<void> => notConnected(),
  findUser: async (id: string): Promise<any> => notConnected(),
  updateStatus: async (id: string, status: string): Promise<void> => notConnected(),
  deleteSessions: async (id: string): Promise<void> => notConnected(),
};
