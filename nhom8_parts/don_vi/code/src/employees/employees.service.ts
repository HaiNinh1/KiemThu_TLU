// Đơn vị cần kiểm thử (Ngô Quang Tùng): 3 hàm nghiệp vụ đầy đủ theo đặc tả UC 1.29, 1.31, 1.33,
// khớp với phần kiểm thử hộp trắng.
import { db } from "./db";
import {
  buildEmployeePayload,
  cleanStr,
  isImageFile,
  isPdfFile,
  isValidDate,
  isValidEmail,
  isValidFullName,
  isValidPhone,
  missingForeignField,
  missingRequiredOtherField,
  rawStr,
} from "./helpers";

export async function searchEmployees(keyword: string, orgUnitId?: string) {
  const kw = cleanStr(keyword);                                    // 1
  if (!kw)                                                         // 2
    throw new Error("Vui lòng nhập từ khóa tìm kiếm");             // 3
  const employees = await db.findEmployees(orgUnitId);             // 4
  const lowerKw = kw.toLowerCase();                                // 5
  const result = [];                                               // 6
  for (const emp of employees) {                                   // 7
    if (emp.fullName.toLowerCase().includes(lowerKw) || emp.staffCode === kw) // 8
      result.push(emp);                                            // 9
  }
  return { total: result.length, items: result };                  // 10
}

export async function createEmployee(data: any) {
  const fullName = cleanStr(data.fullName);                              // 1
  if (!fullName)                                                         // 2
    throw new Error("Họ tên không được để trống");                       // 3
  if (!isValidFullName(fullName))                                        // 4
    throw new Error("Họ tên chỉ được chứa chữ cái và khoảng trắng");    // 5
  const dob = cleanStr(data.dob);                                        // 6
  if (!dob)                                                              // 7
    throw new Error("Ngày sinh không được để trống");                    // 8
  if (!isValidDate(dob))                                                 // 9
    throw new Error("Ngày không hợp lệ");                                // 10
  if (data.gender !== "NAM" && data.gender !== "NU")                     // 11
    throw new Error("Giới tính không được để trống");                    // 12
  const nationalId = rawStr(data.nationalId);                            // 13
  if (!nationalId || !/^\d{12}$/.test(nationalId))                       // 14
    throw new Error("Số CCCD/CMND không hợp lệ");                        // 15
  const email = cleanStr(data.email);                                    // 16
  if (!email)                                                            // 17
    throw new Error("Email không được để trống");                        // 18
  if (!isValidEmail(email))                                              // 19
    throw new Error("Email không hợp lệ");                               // 20
  const phone = cleanStr(data.phone);                                    // 21
  if (!phone)                                                            // 22
    throw new Error("SĐT liên hệ không được để trống");                  // 23
  if (!isValidPhone(phone))                                              // 24
    throw new Error("Số điện thoại không hợp lệ (chỉ được nhập số)");    // 25
  const missingOther = missingRequiredOtherField(data);                  // 26
  if (missingOther)                                                      // 27
    throw new Error(missingOther);                                       // 28
  if (!isImageFile(data.portraitFile))                                   // 29
    throw new Error("Ảnh chân dung phải là tệp .jpg hoặc .png");         // 30
  if (!isPdfFile(data.degreePdf))                                        // 31
    throw new Error("Bằng cấp phải là tệp PDF");                         // 32
  if (data.workHistories.length === 0)                                   // 33
    throw new Error("Quá trình công tác không được để trống");           // 34
  for (const job of data.workHistories) {                                // 35
    if (!cleanStr(job.workplace))                                        // 36
      throw new Error("Quá trình công tác không được để trống");         // 37
    if (!isValidDate(cleanStr(job.from)) || !isValidDate(cleanStr(job.to))) // 38
      throw new Error("Ngày không hợp lệ");                              // 39
    if (cleanStr(job.to) <= cleanStr(job.from))                          // 40
      throw new Error("Ngày kết thúc phải sau ngày bắt đầu");            // 41
  }
  if (data.certificates.length === 0)                                    // 42
    throw new Error("Thông tin chứng chỉ không được để trống");          // 43
  for (const cert of data.certificates) {                                // 44
    if (!cleanStr(cert.name) || !cleanStr(cert.issuedBy))                // 45
      throw new Error("Thông tin chứng chỉ không được để trống");        // 46
    if (!isValidDate(cleanStr(cert.issuedOn)) || !isValidDate(cleanStr(cert.expiresOn))) // 47
      throw new Error("Ngày không hợp lệ");                              // 48
    if (cleanStr(cert.expiresOn) < cleanStr(cert.issuedOn))              // 49
      throw new Error("Ngày hết hạn không được trước ngày cấp");         // 50
    if (!isPdfFile(cert.pdfFile))                                        // 51
      throw new Error("Chứng chỉ phải là tệp PDF");                      // 52
  }
  if (data.isForeigner) {                                                // 53
    const missingForeign = missingForeignField(data);                    // 54
    if (missingForeign)                                                  // 55
      throw new Error(missingForeign);                                   // 56
    if (!isValidDate(cleanStr(data.visaExpiry)) || !isValidDate(cleanStr(data.passportExpiry)) || !isValidDate(cleanStr(data.workPermitExpiry))) // 57
      throw new Error("Ngày không hợp lệ");                              // 58
    if (!isPdfFile(data.workPermitPdf))                                  // 59
      throw new Error("Giấy phép lao động phải là tệp PDF");             // 60
  }
  const dup = await db.findByNationalId(nationalId);                     // 61
  if (dup)                                                               // 62
    throw new Error("Số CCCD/CMND đã tồn tại");                          // 63
  if (data.orgUnitId) {                                                  // 64
    const unit = await db.findOrgUnit(data.orgUnitId);                   // 65
    if (!unit || unit.status !== "active")                               // 66
      throw new Error("Đơn vị không tồn tại");                           // 67
  }
  const staffCode = await db.nextStaffCode();                            // 68
  const emp = await db.insertEmployee(buildEmployeePayload(data, fullName, dob, email, phone, staffCode)); // 69
  await db.insertAuditLog(emp.id, "CREATE");                             // 70
  return emp;                                                            // 71
}

export async function terminateEmployee(id: string, data: any) {
  const emp = await db.findEmployee(id);                                 // 1
  if (!emp)                                                              // 2
    throw new Error("Không tìm thấy hồ sơ nhân sự");                     // 3
  if (emp.workStatus === "terminated")                                   // 4
    throw new Error("Nhân sự này đã được đánh dấu thôi việc trước đó."); // 5
  const terminatedOn = cleanStr(data.terminatedOn);                      // 6
  if (!terminatedOn)                                                     // 7
    throw new Error("Ngày thôi việc không được để trống");               // 8
  if (!isValidDate(terminatedOn))                                        // 9
    throw new Error("Ngày thôi việc không hợp lệ");                      // 10
  const reason = cleanStr(data.reason);                                  // 11
  if (!reason)                                                           // 12
    throw new Error("Lý do thôi việc không được để trống");              // 13
  if (reason.length > 1000)                                              // 14
    throw new Error("Lý do thôi việc không được quá 1000 ký tự");        // 15
  if (emp.isManager)                                                     // 16
    throw new Error("Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."); // 17
  let liquidationReason: string | null = null;                           // 18
  if (emp.contractStatus === "valid") {                                  // 19
    const liq = cleanStr(data.contractLiquidationReason);                // 20
    if (!liq)                                                            // 21
      throw new Error("Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."); // 22
    if (liq.length > 1000)                                               // 23
      throw new Error("Lý do thanh lý hợp đồng không được quá 1000 ký tự"); // 24
    liquidationReason = liq;                                             // 25
  }
  await db.updateEmployee(id, {
    workStatus: "terminated", terminatedOn, reason, orgUnitId: null, contractLiquidationReason: liquidationReason,
  });                                                                    // 26
  if (emp.contractStatus === "valid" || emp.contractStatus === "renewal") // 27
    await db.expireContracts(id);                                        // 28
  await db.lockUserAccount(id);                                          // 29
  return { message: "Đánh dấu thôi việc thành công" };                   // 30
}
