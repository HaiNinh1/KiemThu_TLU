// Lớp truy cập CSDL (DataAccess) cho phần kiểm thử đơn vị của Nguyễn Hồng Phúc (UC 1.5, 1.6, 1.7).
// Khi kiểm thử đơn vị, toàn bộ module này được thay bằng stub (vi.mock).
function notConnected(): never {
  throw new Error("Chưa kết nối CSDL");
}

export const db = {
  today: (): string => "2026-10-09",
  // UC 1.5
  findUserByEmail: async (email: string): Promise<any> => notConnected(),
  findEmployee: async (id: string): Promise<any> => notConnected(),
  findUserByUsername: async (username: string): Promise<any> => notConnected(),
  findRole: async (code: string): Promise<any> => notConnected(),
  insertUser: async (email: string, username: string, employeeId: string, role: any, tempPassword: string, status: string): Promise<any> => notConnected(),
  linkEmployee: async (employeeId: string, userId: string): Promise<void> => notConnected(),
  insertAuditLog: async (actorUserId: string, action: string, entityId?: string): Promise<void> => notConnected(),
  // UC 1.6
  findEmployeeById: async (id: string): Promise<any> => notConnected(),
  findEvaluationByDecision: async (employeeId: string, decisionNo: string, year: string): Promise<any> => notConnected(),
  insertEvaluation: async (employeeId: string, data: any, showToEmployee: boolean, showToFinance: boolean): Promise<any> => notConnected(),
  // UC 1.7
  findOrgUnit: async (id: string): Promise<any> => notConnected(),
  findActiveAssignments: async (employeeId: string): Promise<any[]> => notConnected(),
  hasActiveLeader: async (orgUnitId: string, positionTitle: string): Promise<boolean> => notConnected(),
  endAssignment: async (employeeId: string, orgUnitId: string, endedOn: string): Promise<void> => notConnected(),
  insertAssignment: async (orgUnitId: string, data: any, userId: string): Promise<any> => notConnected(),
  updateEmployeeUnit: async (employeeId: string, orgUnitId: string, positionTitle: string, workStatus: string): Promise<void> => notConnected(),
};
