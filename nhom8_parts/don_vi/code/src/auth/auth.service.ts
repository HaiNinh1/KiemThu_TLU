// Đơn vị cần kiểm thử (Nguyễn Hồng Phúc): 3 hàm nghiệp vụ UC 1.5, 1.6, 1.7.
// Chép nguyên văn từ mục a) của phần kiểm thử hộp trắng (cùng đánh số câu lệnh); chỉ thêm `export` và kiểu `any`.
import { db } from "./db";
import { mailer } from "./mailer";
import { generateTempPassword, isLeaderPosition, isValidAmount, isValidDate, isValidEmail } from "./helpers";

export async function createAccount(data: any) {
  const email = data.email.trim().toLowerCase();                       // 1
  if (!email)                                                          // 2
    throw new Error("Vui lòng nhập Email");                            // 3
  if (!data.employeeId)                                                // 4
    throw new Error("Vui lòng chọn hồ sơ nhân sự");                    // 5
  if (!data.roleCode)                                                  // 6
    throw new Error("Vui lòng chọn vai trò");                          // 7
  if (!isValidEmail(email))                                            // 8
    throw new Error("Email không đúng định dạng");                     // 9
  if (email.length > 255)                                              // 10
    throw new Error("Email không được vượt quá 255 ký tự");            // 11
  const existing = await db.findUserByEmail(email);                    // 12
  if (existing)                                                        // 13
    throw new Error("Email đã tồn tại");                               // 14
  const employee = await db.findEmployee(data.employeeId);             // 15
  if (!employee)                                                       // 16
    throw new Error("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"); // 17
  if (employee.workStatus === "terminated")                            // 18
    throw new Error("Không thể tạo tài khoản cho nhân sự đã thôi việc"); // 19
  if (employee.userId)                                                 // 20
    throw new Error("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"); // 21
  const username = employee.staffCode.toLowerCase();                   // 22
  const dupUser = await db.findUserByUsername(username);               // 23
  if (dupUser)                                                         // 24
    throw new Error("Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác"); // 25
  const role = await db.findRole(data.roleCode);                       // 26
  if (!role)                                                           // 27
    throw new Error("Vai trò không hợp lệ");                           // 28
  const tempPassword = generateTempPassword();                         // 29
  const user = await db.insertUser(email, username, employee.id, role, tempPassword, "active"); // 30
  await db.linkEmployee(employee.id, user.id);                         // 31
  await db.insertAuditLog(user.id, "CREATE");                          // 32
  const sent = await mailer.sendTempPassword(email, tempPassword);     // 33
  if (!sent)                                                           // 34
    return { username, message: "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau." }; // 35
  return { username, message: "Tạo tài khoản thành công" };            // 36
}

export async function createEvaluation(employeeId: string, data: any, actorUserId: string) {
  const empId = employeeId.trim();                                          // 1
  if (!empId)                                                               // 2
    throw new Error("Vui lòng nhập mã nhân sự");                            // 3
  const employee = await db.findEmployeeById(empId);                        // 4
  if (!employee)                                                            // 5
    throw new Error("Không tìm thấy nhân sự");                              // 6
  if (employee.workStatus === "terminated")                                 // 7
    throw new Error("Không thể ghi nhận đánh giá cho nhân sự đã thôi việc."); // 8
  if (data.evalType === "REWARD") {                                         // 9
    const rewardType = data.rewardType.trim();                              // 10
    if (!rewardType)                                                        // 11
      throw new Error("Loại khen thưởng không được để trống");              // 12
    if (rewardType.length > 255)                                            // 13
      throw new Error("Loại khen thưởng không được vượt quá 255 ký tự");    // 14
    const content = data.content.trim();                                    // 15
    if (!content)                                                           // 16
      throw new Error("Nội dung không được để trống");                      // 17
    const rewardName = data.rewardName.trim();                              // 18
    if (!rewardName)                                                        // 19
      throw new Error("Tên khen thưởng không được để trống");               // 20
    if (rewardName.length > 255)                                            // 21
      throw new Error("Tên đánh giá không được vượt quá 255 ký tự");        // 22
  } else {
    const disciplineName = data.disciplineName.trim();                      // 23
    if (!disciplineName)                                                    // 24
      throw new Error("Tên kỷ luật không được để trống");                   // 25
    if (disciplineName.length > 255)                                        // 26
      throw new Error("Tên đánh giá không được vượt quá 255 ký tự");        // 27
  }
  const decisionOn = data.decisionOn.trim();                                // 28
  if (!decisionOn)                                                          // 29
    throw new Error("Ngày quyết định không được để trống");                 // 30
  if (!isValidDate(decisionOn))                                             // 31
    throw new Error("Ngày quyết định không hợp lệ");                        // 32
  if (decisionOn < employee.hiredOn)                                        // 33
    throw new Error("Ngày quyết định không được trước ngày tuyển dụng của nhân sự"); // 34
  if (decisionOn > db.today())                                              // 35
    throw new Error("Ngày quyết định không được sau ngày hiện tại");        // 36
  if (data.evalType === "REWARD") {                                         // 37
    const decisionNo = data.decisionNo.trim();                              // 38
    if (!decisionNo)                                                        // 39
      throw new Error("Số quyết định không được để trống");                 // 40
    if (decisionNo.length > 50)                                             // 41
      throw new Error("Số quyết định không được vượt quá 50 ký tự");        // 42
    const rawAmount = data.rewardAmount.trim();                             // 43
    if (rawAmount !== "") {                                                 // 44
      if (!isValidAmount(rawAmount))                                        // 45
        throw new Error("Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân"); // 46
      if (data.rewardType.trim() === "Khen thưởng tinh thần" && Number(rawAmount) > 0) // 47
        throw new Error("Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"); // 48
    }
    const year = decisionOn.slice(0, 4);                                    // 49
    const dup = await db.findEvaluationByDecision(empId, decisionNo, year); // 50
    if (dup)                                                                // 51
      throw new Error(`Số quyết định "${decisionNo}" đã tồn tại trong năm ${year}. Vui lòng sử dụng số quyết định khác.`); // 52
  } else {
    const disciplineType = data.disciplineType.trim();                      // 53
    if (!disciplineType)                                                    // 54
      throw new Error("Loại kỷ luật không được để trống");                  // 55
    if (disciplineType.length > 255)                                        // 56
      throw new Error("Loại kỷ luật không được vượt quá 255 ký tự");        // 57
    const reason = data.reason.trim();                                      // 58
    if (!reason)                                                            // 59
      throw new Error("Lý do không được để trống");                         // 60
    const actionForm = data.actionForm.trim();                              // 61
    if (!actionForm)                                                        // 62
      throw new Error("Hình thức xử lý không được để trống");               // 63
    if (actionForm.length > 255)                                            // 64
      throw new Error("Hình thức xử lý không được vượt quá 255 ký tự");     // 65
  }
  const saved = await db.insertEvaluation(empId, data, data.showToEmployee, data.showToFinance); // 66
  await db.insertAuditLog(actorUserId, "CREATE", saved.id);                 // 67
  return {
    id: saved.id,
    evalType: data.evalType,
    message: data.evalType === "REWARD" ? "Ghi nhận khen thưởng thành công" : "Ghi nhận kỷ luật thành công",
  };                                                                        // 68
}

export async function appointEmployee(orgUnitId: string, data: any, userId: string) {
  const unit = await db.findOrgUnit(orgUnitId);                                // 1
  if (!unit || unit.status !== "active")                                       // 2
    throw new Error("Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm"); // 3
  if (data.mode === "TRANSFER") {                                              // 4
    if (!data.sourceOrgUnitId)                                                 // 5
      throw new Error("Vui lòng chọn đơn vị nguồn để điều chuyển");            // 6
    const srcUnit = await db.findOrgUnit(data.sourceOrgUnitId);                // 7
    if (!srcUnit || srcUnit.status !== "active")                               // 8
      throw new Error("Vui lòng chọn đơn vị nguồn để điều chuyển");            // 9
    if (data.sourceOrgUnitId === orgUnitId)                                    // 10
      throw new Error("Đơn vị nguồn không được trùng đơn vị đích");            // 11
  }
  if (!data.employeeId || !data.startedOn)                                     // 12
    throw new Error("Vui lòng nhập đầy đủ thông tin");                         // 13
  if (!isValidDate(data.startedOn))                                            // 14
    throw new Error("Ngày bắt đầu không hợp lệ");                              // 15
  if (data.startedOn < db.today())                                             // 16
    throw new Error("Ngày bắt đầu không được ở trong quá khứ");                // 17
  const employee = await db.findEmployeeById(data.employeeId);                 // 18
  if (!employee || employee.workStatus === "terminated")                       // 19
    throw new Error("Nhân sự đã thôi việc, không thể bổ nhiệm");               // 20
  if (employee.contractStatus !== "valid" && employee.contractStatus !== "renewal_wait") // 21
    throw new Error("Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"); // 22
  const active = await db.findActiveAssignments(data.employeeId);              // 23
  if (active.some((a: any) => a.orgUnitId === orgUnitId))                           // 24
    throw new Error("Nhân sự đã được bổ nhiệm tại đơn vị này");                // 25
  if (data.mode === "TRANSFER") {                                              // 26
    if (!active.some((a: any) => a.orgUnitId === data.sourceOrgUnitId))             // 27
      throw new Error("Nhân sự không đang công tác tại đơn vị nguồn đã chọn"); // 28
  } else if (employee.workStatus !== "pending" || active.length > 0) {         // 29
    throw new Error("Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"); // 30
  }
  if (data.startedOn < unit.establishedOn)                                     // 31
    throw new Error("Ngày bắt đầu không được trước ngày thành lập đơn vị");    // 32
  if (data.startedOn > employee.contractExpiredOn)                             // 33
    throw new Error("Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự"); // 34
  if (isLeaderPosition(data.positionTitle)) {                                  // 35
    const hasLeader = await db.hasActiveLeader(orgUnitId, data.positionTitle); // 36
    if (hasLeader)                                                             // 37
      throw new Error("Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới"); // 38
  }
  if (data.mode === "TRANSFER")                                                // 39
    await db.endAssignment(data.employeeId, data.sourceOrgUnitId, data.startedOn); // 40
  const created = await db.insertAssignment(orgUnitId, data, userId);          // 41
  await db.updateEmployeeUnit(data.employeeId, orgUnitId, data.positionTitle, "working"); // 42
  return { id: created.id, message: "Bổ nhiệm thành công" };                   // 43
}
