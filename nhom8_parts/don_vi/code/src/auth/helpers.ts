// Các hàm xử lý thuần dùng trong 3 hàm nghiệp vụ của Nguyễn Hồng Phúc (UC 1.5, 1.6, 1.7).
// Theo quy ước hộp trắng, mỗi lời gọi là 1 câu lệnh; thân các hàm này không thuộc đơn vị kiểm thử
// và không được đo độ bao phủ (vitest chỉ đo `*.service.ts`).

/** Đặc tả UC 1.5 – X1 (1), (3): đúng dạng `tên@tên-miền`. */
export function isValidEmail(email: string): boolean {
  if (/\s/.test(email)) return false; // không khoảng trắng
  const parts = email.split("@");
  if (parts.length !== 2) return false; // đúng 1 ký tự @
  const [local, domain] = parts;
  if (local.length < 1 || local.length > 64) return false; // phần tên 1..64
  if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) return false;
  const labels = domain.split(".");
  if (labels.length < 2) return false; // tên miền >= 2 nhãn
  if (labels.some((l) => !/^[a-z0-9-]{1,63}$/i.test(l))) return false; // mỗi nhãn 1..63
  return /^[a-z]{2,}$/i.test(labels[labels.length - 1]); // đuôi >= 2 chữ cái
}

/** Ngày ISO `yyyy-mm-dd` có thật trên lịch (gồm quy tắc năm nhuận). */
export function isValidDate(value: string): boolean {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(Date.UTC(y, mo - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === mo - 1 && date.getUTCDate() === d;
}

/** Đặc tả UC 1.6 – X6 (1), (3): số thực không âm, tối đa 2 chữ số thập phân. */
export function isValidAmount(raw: string): boolean {
  return /^\d+(\.\d{1,2})?$/.test(raw);
}

/** Đặc tả UC 1.5 – mật khẩu tạm thời do hệ thống sinh. */
export function generateTempPassword(): string {
  return Math.random().toString(36).slice(2, 10);
}

/** Đặc tả UC 1.7 – X5 (2): các chức vụ trưởng đơn vị duy nhất. */
export function isLeaderPosition(positionTitle: string): boolean {
  return ["Trưởng khoa", "Trưởng phòng", "Trưởng bộ môn"].includes(positionTitle);
}
