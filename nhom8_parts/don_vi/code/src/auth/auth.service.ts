// Đơn vị cần kiểm thử (Nguyễn Hồng Phúc): 3 hàm nghiệp vụ (UC 1.5, 1.6, 1.7),
// giống hệt mã đã dùng ở phần kiểm thử hộp trắng.
import { db } from "./db";

export async function createAccount(data: any) {
  const email = data.email.trim().toLowerCase();                       // 1
  const existing = await db.findUserByEmail(email);                    // 2
  if (existing)                                                        // 3
    throw new Error("Email đã tồn tại");                               // 4
  const employee = await db.findEmployee(data.employeeId);             // 5
  if (!employee || employee.userId)                                    // 6
    throw new Error("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"); // 7
  const role = await db.findRole(data.roleCode);                       // 8
  if (!role)                                                           // 9
    throw new Error("Vai trò không hợp lệ");                           // 10
  const user = await db.insertUser(email, employee, role);             // 11
  await db.linkEmployee(employee.id, user.id);                         // 12
  return { username: user.username, message: "Tạo tài khoản thành công" }; // 13
}

export async function createEvaluation(employeeId: string, data: any, actorUserId: string) {
  const employee = await db.findEmployeeById(employeeId);              // 1
  if (!employee)                                                       // 2
    throw new Error("Không tìm thấy nhân sự");                         // 3
  if (employee.workStatus === "terminated")                            // 4
    throw new Error("Không thể ghi nhận đánh giá cho nhân sự đã thôi việc."); // 5
  if (data.evalType === "REWARD" && (!data.rewardName || !data.decisionNo)) // 6
    throw new Error("Thiếu thông tin khen thưởng bắt buộc");           // 7
  if (data.evalType === "DISCIPLINE" && (!data.disciplineName || !data.reason)) // 8
    throw new Error("Thiếu thông tin kỷ luật bắt buộc");             // 9
  if (data.decisionOn > db.today())                                    // 10
    throw new Error("Ngày quyết định không được sau ngày hiện tại");   // 11
  if (data.evalType === "REWARD") {                                    // 12
    const year = data.decisionOn.slice(0, 4);                          // 13
    const dup = await db.findEvaluationByDecision(employeeId, data.decisionNo, year); // 14
    if (dup)                                                           // 15
      throw new Error(`Số quyết định "${data.decisionNo}" đã tồn tại trong năm ${year}. Vui lòng sử dụng số quyết định khác.`); // 16
  }
  const saved = await db.insertEvaluation(employeeId, data);           // 17
  await db.insertAuditLog(actorUserId, "CREATE", saved.id);            // 18
  return {
    id: saved.id,
    evalType: data.evalType,
    message: data.evalType === "REWARD" ? "Ghi nhận khen thưởng thành công" : "Ghi nhận kỷ luật thành công",
  };                                                                   // 19
}

export async function appointEmployee(orgUnitId: string, data: any, userId: string) {
  const unit = await db.findOrgUnit(orgUnitId);                        // 1
  if (!unit || unit.status !== "active")                               // 2
    throw new Error("Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm"); // 3
  if (data.startedOn < db.today())                                     // 4
    throw new Error("Ngày bắt đầu không được ở trong quá khứ");        // 5
  const employee = await db.findEmployeeById(data.employeeId);         // 6
  if (!employee || employee.workStatus === "terminated")               // 7
    throw new Error("Nhân sự đã thôi việc, không thể bổ nhiệm");       // 8
  if (employee.contractStatus !== "valid" && employee.contractStatus !== "renewal_wait") // 9
    throw new Error("Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"); // 10
  const active = await db.findActiveAssignments(data.employeeId);      // 11
  if (active.some((a) => a.orgUnitId === orgUnitId))                   // 12
    throw new Error("Nhân sự đã được bổ nhiệm tại đơn vị này");        // 13
  if (data.sourceOrgUnitId) {                                          // 14
    if (data.sourceOrgUnitId === orgUnitId || !active.some((a) => a.orgUnitId === data.sourceOrgUnitId)) // 15
      throw new Error("Nhân sự không đang công tác tại đơn vị nguồn đã chọn"); // 16
    await db.endAssignment(data.employeeId, data.sourceOrgUnitId, data.startedOn); // 17
  } else if (employee.workStatus !== "pending" || active.length > 0) { // 18
    throw new Error("Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"); // 19
  }
  const created = await db.insertAssignment(orgUnitId, data, userId);  // 20
  await db.updateEmployeeUnit(data.employeeId, orgUnitId, data.positionTitle); // 21
  return { id: created.id, message: "Bổ nhiệm thành công" };           // 22
}
