// Các hàm xử lý thuần dùng trong 3 hàm nghiệp vụ của Ngô Quang Tùng (UC 1.29, 1.31, 1.33).
// Theo quy ước hộp trắng, mỗi lời gọi là 1 câu lệnh; thân các hàm này không thuộc đơn vị kiểm thử
// và không được đo độ bao phủ (vitest chỉ đo `*.service.ts`).

/** Đặc tả UC 1.31 – X1 (1): họ tên chỉ gồm chữ cái (kể cả dấu tiếng Việt / Unicode) và khoảng trắng. */
export function isValidFullName(value: string): boolean {
  return /^[\p{L}\s]+$/u.test(value);
}

/** Ngày ISO `yyyy-mm-dd` có thật trên lịch (gồm quy tắc năm nhuận). */
export function isValidDate(value: string): boolean {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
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
export function isImageFile(fileName: string): boolean {
  return /\.(jpg|png)$/i.test((fileName ?? "").trim());
}

/** Đặc tả UC 1.31 – X7 (3), X9 (4), X10 (3): tệp đính kèm `.pdf`. */
export function isPdfFile(fileName: string): boolean {
  return /\.pdf$/i.test((fileName ?? "").trim());
}

/** Đặc tả UC 1.31 – X7 (1): kiểm tra đủ các thông tin bắt buộc ở các mục còn lại. */
export function missingRequiredOtherField(data: any): string | null {
  if (!data.hometown?.trim()) return "Quê quán không được để trống";
  if (!data.address?.trim()) return "Địa chỉ không được để trống";
  if (!Array.isArray(data.familyMembers) || data.familyMembers.length === 0)
    return "Thông tin gia đình không được để trống";
  if (!data.bankName?.trim()) return "Tên ngân hàng không được để trống";
  if (!data.bankAccount?.trim()) return "Số tài khoản không được để trống";
  if (!data.unionInfo?.trim()) return "Thông tin Đảng/Đoàn không được để trống";
  if (!data.portraitFile?.trim()) return "Ảnh chân dung không được để trống";
  if (!data.educationLevel?.trim()) return "Trình độ học vấn không được để trống";
  if (!data.degreePdf?.trim()) return "Bản PDF bằng cấp không được để trống";
  if (!data.salaryGrade?.trim()) return "Lương và phụ cấp không được để trống";
  return null;
}

/** Đặc tả UC 1.31 – X10 (2): kiểm tra đủ 7 trường mở rộng khi là Người nước ngoài. */
export function missingForeignField(data: any): string | null {
  if (!data.visaNo?.trim()) return "Số Visa không được để trống";
  if (!data.visaExpiry?.trim()) return "Ngày hết hạn Visa không được để trống";
  if (!data.passportNo?.trim()) return "Số Hộ chiếu không được để trống";
  if (!data.passportExpiry?.trim()) return "Ngày hết hạn Hộ chiếu không được để trống";
  if (!data.workPermitNo?.trim()) return "Số GPLĐ không được để trống";
  if (!data.workPermitExpiry?.trim()) return "Ngày hết hạn GPLĐ không được để trống";
  if (!data.workPermitPdf?.trim()) return "Bản PDF GPLĐ không được để trống";
  return null;
}
