// Các hàm xử lý thuần dùng trong 3 hàm nghiệp vụ của Ngô Quang Tùng (UC 1.29, 1.31, 1.33).
// Theo quy ước hộp trắng, mỗi lời gọi là 1 câu lệnh; thân các hàm này không thuộc đơn vị kiểm thử
// và không được đo độ bao phủ (vitest chỉ đo `*.service.ts`).

/** Chuẩn hóa chuỗi bỏ khoảng trắng hai đầu; giá trị thiếu/undefined trả về `""`. */
export function cleanStr(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

/** Giữ nguyên chuỗi gốc (không cắt khoảng trắng) để kiểm tra chính xác định dạng; thiếu trả về `""`. */
export function rawStr(v: unknown): string {
  return typeof v === "string" ? v : "";
}

/** Đặc tả UC 1.31 – X1 (1): họ tên chỉ gồm chữ cái (kể cả dấu tiếng Việt / Unicode) và khoảng trắng. */
export function isValidFullName(value: string): boolean {
  return /^[\p{L}\s]+$/u.test(value);
}

/** Ngày ISO `yyyy-mm-dd` có thật trên lịch (gồm quy tắc năm nhuận). */
export function isValidDate(value: string): boolean {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(Date.UTC(y, mo - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === mo - 1 && date.getUTCDate() === d;
}

/** Đặc tả UC 1.31 – X5 (1): đúng dạng `tên@tên-miền` (đúng một `@`, sau `@` có ít nhất một dấu `.`). */
export function isValidEmail(email: string): boolean {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
}

/** Đặc tả UC 1.31 – X6 (1): chỉ gồm chữ số, `+ - ( )` và khoảng trắng. */
export function isValidPhone(phone: string): boolean {
  return /^[0-9+\-()\s]+$/.test(phone);
}

/** Đặc tả UC 1.31 – X7 (2): tệp ảnh chân dung `.jpg` hoặc `.png`. */
export function isImageFile(fileName: unknown): boolean {
  return /\.(jpg|png)$/i.test(cleanStr(fileName));
}

/** Đặc tả UC 1.31 – X7 (3), X9 (4), X10 (3): tệp đính kèm `.pdf`. */
export function isPdfFile(fileName: unknown): boolean {
  return /\.pdf$/i.test(cleanStr(fileName));
}

/** Đặc tả UC 1.31 – X7 (1): kiểm tra đủ các thông tin bắt buộc ở các mục còn lại. */
export function missingRequiredOtherField(data: any): string | null {
  if (!cleanStr(data.hometown)) return "Quê quán không được để trống";
  if (!cleanStr(data.address)) return "Địa chỉ không được để trống";
  if (!Array.isArray(data.familyMembers) || data.familyMembers.length === 0)
    return "Thông tin gia đình không được để trống";
  if (!cleanStr(data.bankName)) return "Tên ngân hàng không được để trống";
  if (!cleanStr(data.bankAccount)) return "Số tài khoản không được để trống";
  if (!cleanStr(data.unionInfo)) return "Thông tin Đảng/Đoàn không được để trống";
  if (!cleanStr(data.portraitFile)) return "Ảnh chân dung không được để trống";
  if (!cleanStr(data.educationLevel)) return "Trình độ học vấn không được để trống";
  if (!cleanStr(data.degreePdf)) return "Bản PDF bằng cấp không được để trống";
  if (!cleanStr(data.salaryGrade)) return "Lương và phụ cấp không được để trống";
  return null;
}

/** Đặc tả UC 1.31 – X10 (2): kiểm tra đủ 7 trường mở rộng khi là Người nước ngoài. */
export function missingForeignField(data: any): string | null {
  if (!cleanStr(data.visaNo)) return "Số Visa không được để trống";
  if (!cleanStr(data.visaExpiry)) return "Ngày hết hạn Visa không được để trống";
  if (!cleanStr(data.passportNo)) return "Số Hộ chiếu không được để trống";
  if (!cleanStr(data.passportExpiry)) return "Ngày hết hạn Hộ chiếu không được để trống";
  if (!cleanStr(data.workPermitNo)) return "Số GPLĐ không được để trống";
  if (!cleanStr(data.workPermitExpiry)) return "Ngày hết hạn GPLĐ không được để trống";
  if (!cleanStr(data.workPermitPdf)) return "Bản PDF GPLĐ không được để trống";
  return null;
}

/** Tạo payload lưu hồ sơ: chuẩn hóa trường chuỗi/ngày và loại bỏ 7 trường mở rộng nếu `isForeigner = false` (RB3). */
export function buildEmployeePayload(
  data: any,
  fullName: string,
  dob: string,
  email: string,
  phone: string,
  staffCode: string,
) {
  const { visaNo, visaExpiry, passportNo, passportExpiry, workPermitNo, workPermitExpiry, workPermitPdf, ...base } = data;
  const foreignFields = data.isForeigner
    ? {
        visaNo: cleanStr(visaNo),
        visaExpiry: cleanStr(visaExpiry),
        passportNo: cleanStr(passportNo),
        passportExpiry: cleanStr(passportExpiry),
        workPermitNo: cleanStr(workPermitNo),
        workPermitExpiry: cleanStr(workPermitExpiry),
        workPermitPdf: cleanStr(workPermitPdf),
      }
    : {};
  return { ...base, ...foreignFields, fullName, dob, email, phone, staffCode, workStatus: "pending", contractStatus: "none" };
}
