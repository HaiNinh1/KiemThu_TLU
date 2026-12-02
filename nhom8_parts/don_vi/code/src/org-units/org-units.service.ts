// Đơn vị cần kiểm thử (Nguyễn Hải Ninh): 3 hàm nghiệp vụ UC 1.8, 1.10, 1.12 – mã đầy đủ theo đặc tả.
// Chép nguyên văn từ mục a) của phần kiểm thử hộp trắng (cùng đánh số câu lệnh); chỉ thêm `export` và kiểu `any`.
import { db } from "./db";
import {
  isDigitsOnly, isMergeReason, isValidDate, isValidDecisionNo, isValidEmail, isValidReason,
  isValidUnitCode, isValidUnitName, isValidUnitType, toIsoDate,
} from "./helpers";

export async function createOrgUnit(data: any) {
  const parent = await db.findUnit(data.parentId);                       // 1
  if (!parent)                                                           // 2
    throw new Error("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động"); // 3
  if (parent.status !== "active")                                        // 4
    throw new Error("Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập."); // 5
  if (parent.isLeaf)                                                     // 6
    throw new Error("Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con."); // 7
  const name = data.unitName.trim();                                     // 8
  if (!name)                                                             // 9
    throw new Error("Tên đơn vị không được để trống");                   // 10
  if (!isValidUnitName(name))                                            // 11
    throw new Error("Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng"); // 12
  if (name.length > 255)                                                 // 13
    throw new Error("Tên đơn vị không được vượt quá 255 ký tự");         // 14
  if (!data.unitCode)                                                    // 15
    throw new Error("Mã đơn vị không được để trống");                    // 16
  if (!isValidUnitCode(data.unitCode))                                   // 17
    throw new Error("Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -");    // 18
  if (data.unitCode.length > 50)                                         // 19
    throw new Error("Mã đơn vị không được vượt quá 50 ký tự");           // 20
  if (!isValidUnitType(data.unitType))                                   // 21
    throw new Error("Vui lòng chọn loại đơn vị");                        // 22
  if (data.foundedOn && !isValidDate(data.foundedOn))                    // 23
    throw new Error("Ngày thành lập không hợp lệ");                      // 24
  if (data.foundedOn && toIsoDate(data.foundedOn) > db.today())          // 25
    throw new Error("Ngày thành lập không được sau ngày hiện tại");      // 26
  if (data.email && !isValidEmail(data.email))                           // 27
    throw new Error("Email không hợp lệ");                               // 28
  if (data.phone && !isDigitsOnly(data.phone))                           // 29
    throw new Error("Số điện thoại chỉ được nhập số");                   // 30
  const existing = await db.findUnitByCode(data.unitCode);               // 31
  if (existing)                                                          // 32
    throw new Error("Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.");     // 33
  const unit = await db.insertUnit({ ...data, unitName: name, status: "active" }); // 34
  await db.insertHistory(unit.id, "CREATE");                             // 35
  return { unit, message: "Thêm mới đơn vị thành công" };                // 36
}

export async function dissolveOrgUnit(id: any, body: any) {
  const unit = await db.findUnit(id);                                   // 1
  if (!unit)                                                            // 2
    throw new Error("Không tìm thấy đơn vị tổ chức");                   // 3
  if (unit.status !== "active")                                         // 4
    throw new Error("Đơn vị này không còn hoạt động");                  // 5
  if (!body.effectiveOn)                                                // 6
    throw new Error("Ngày hiệu lực không được để trống");               // 7
  if (!isValidDate(body.effectiveOn))                                   // 8
    throw new Error("Ngày hiệu lực không hợp lệ");                      // 9
  const decisionNo = body.decisionNo.trim();                            // 10
  if (!decisionNo)                                                      // 11
    throw new Error("Số quyết định không được để trống");               // 12
  if (!isValidDecisionNo(decisionNo))                                   // 13
    throw new Error("Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"); // 14
  if (decisionNo.length > 50)                                           // 15
    throw new Error("Số quyết định không được vượt quá 50 ký tự");      // 16
  if (!body.decidedOn)                                                  // 17
    throw new Error("Ngày quyết định không được để trống");             // 18
  if (!isValidDate(body.decidedOn))                                     // 19
    throw new Error("Ngày quyết định không hợp lệ");                    // 20
  if (!body.decisionFile)                                               // 21
    throw new Error("Vui lòng đính kèm file quyết định");               // 22
  if (!isValidReason(body.reason))                                      // 23
    throw new Error("Vui lòng chọn lý do giải thể");                    // 24
  const children = await db.findActiveChildren(id);                     // 25
  if (children.length > 0 && body.childOption !== "A" && !body.newParentId) // 26
    throw new Error("Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."); // 27
  const unitIds = [id];                                                 // 28
  if (body.childOption === "A")                                         // 29
    for (const child of children)                                       // 30
      unitIds.push(child.id);                                           // 31
  const managers = await db.countManagers(unitIds);                     // 32
  if (managers > 0)                                                     // 33
    throw new Error("Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể."); // 34
  await db.updateUnitsStatus(unitIds, "dissolved");                     // 35
  await db.releaseEmployees(unitIds);                                   // 36
  if (children.length > 0 && body.childOption !== "A")                  // 37
    await db.moveChildren(id, body.newParentId);                        // 38
  await db.insertHistory(id, "DISSOLVE", { decisionNo, decidedOn: body.decidedOn, effectiveOn: body.effectiveOn }); // 39
  return { message: "Giải thể đơn vị thành công" };                     // 40
}

export async function mergeOrgUnit(id: string, body: any) {
  const unit = await db.findUnit(id);                                    // 1
  if (!unit || unit.status !== "active")                                 // 2
    throw new Error("Đơn vị này không còn hoạt động");                   // 3
  if (!body.effectiveOn)                                                 // 4
    throw new Error("Ngày hiệu lực không được để trống");                // 5
  if (!isValidDate(body.effectiveOn))                                    // 6
    throw new Error("Ngày hiệu lực không hợp lệ");                       // 7
  const decisionNo = body.decisionNo.trim();                             // 8
  if (!decisionNo)                                                       // 9
    throw new Error("Số quyết định không được để trống");                // 10
  if (!isValidDecisionNo(decisionNo))                                    // 11
    throw new Error("Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"); // 12
  if (decisionNo.length > 50)                                            // 13
    throw new Error("Số quyết định không được vượt quá 50 ký tự");       // 14
  if (!body.decisionDate)                                                // 15
    throw new Error("Ngày quyết định không được để trống");              // 16
  if (!isValidDate(body.decisionDate))                                   // 17
    throw new Error("Ngày quyết định không hợp lệ");                     // 18
  if (!body.decisionFile)                                                // 19
    throw new Error("Vui lòng đính kèm file quyết định");                // 20
  if (!isMergeReason(body.reason))                                       // 21
    throw new Error("Vui lòng chọn lý do sáp nhập");                     // 22
  if (!body.targetId)                                                    // 23
    throw new Error("Đơn vị nhận sáp nhập không được để trống");         // 24
  const target = await db.findUnit(body.targetId);                       // 25
  const subtreeIds = await db.findSubtreeIds(id);                        // 26
  if (!target || target.status !== "active" || target.isLeaf || target.id === id || subtreeIds.includes(target.id)) // 27
    throw new Error("Đơn vị nhận sáp nhập không hợp lệ");                // 28
  const hasManager = await db.hasActiveManager(id);                      // 29
  if (hasManager)                                                        // 30
    throw new Error("Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập."); // 31
  const employees = await db.findEmployees(id);                          // 32
  for (const emp of employees) {                                         // 33
    await db.moveEmployee(emp.id, target.id);                            // 34
  }
  await db.moveChildren(id, target.id);                                  // 35
  await db.updateStatus(id, "merged");                                   // 36
  await db.insertHistory(id, "MERGE", { targetId: target.id, decisionNo, decisionDate: body.decisionDate, effectiveOn: body.effectiveOn }); // 37
  return { moved: employees.length, message: "Sáp nhập thành công" };    // 38
}
