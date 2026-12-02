// Các hàm xử lý thuần dùng trong createOrgUnit, dissolveOrgUnit, mergeOrgUnit (UC 1.8, 1.10, 1.12). Theo quy ước hộp trắng, mỗi lời gọi là 1 câu lệnh;
// thân các hàm này không thuộc đơn vị kiểm thử và không được đo độ bao phủ (vitest chỉ đo `*.service.ts`).

/** Đặc tả UC 1.8 – X4: 7 loại đơn vị. */
export const UNIT_TYPES = ["Hội đồng", "Ban", "Khoa", "Phòng", "Bộ môn", "Phòng thí nghiệm", "Trung tâm"];

/** UC 1.8 X2: chỉ chữ cái (kể cả tiếng Việt có dấu), chữ số và khoảng trắng. */
export function isValidUnitName(name: string): boolean {
  return /^[\p{L}\p{M}0-9 ]+$/u.test(name);
}

/** UC 1.8 X3: chỉ chữ in hoa không dấu A–Z, chữ số 0–9 và dấu gạch ngang. */
export function isValidUnitCode(code: string): boolean {
  return /^[A-Z0-9-]+$/.test(code);
}

/** UC 1.8 X4: một trong 7 loại đơn vị. */
export function isValidUnitType(type: string): boolean {
  return UNIT_TYPES.includes(type);
}

/** UC 1.8 X5; UC 1.10, 1.12 X2, X4: đúng định dạng dd/mm/yyyy và là ngày có thật trên lịch (gồm quy tắc năm nhuận). */
export function isValidDate(value: string): boolean {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (!m) return false;
  const [d, mo, y] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(Date.UTC(y, mo - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === mo - 1 && date.getUTCDate() === d;
}

/** Chuyển ngày dd/mm/yyyy (đã hợp lệ) sang ISO yyyy-mm-dd để so sánh với db.today(). */
export function toIsoDate(value: string): string {
  const [d, mo, y] = value.split("/");
  return `${y}-${mo}-${d}`;
}

/** UC 1.8 X6: đúng một '@', phần tên khác rỗng, sau '@' có ít nhất một dấu '.'. */
export function isValidEmail(email: string): boolean {
  const parts = email.split("@");
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  return local.length > 0 && /^[^.\s]+(\.[^.\s]+)+$/.test(domain);
}

/** UC 1.8 X7: chỉ gồm chữ số 0–9. */
export function isDigitsOnly(value: string): boolean {
  return /^[0-9]+$/.test(value);
}

/** UC 1.10, 1.12 X3: Số quyết định chỉ gồm chữ cái (kể cả có dấu), chữ số, dấu `/` và dấu `-`. */
export function isValidDecisionNo(value: string): boolean {
  return /^[\p{L}\p{N}/-]+$/u.test(value);
}

/** UC 1.10 X6: một trong 3 lý do giải thể. */
export function isValidReason(reason: string): boolean {
  return ["Giải thể", "Tái cơ cấu", "Khác"].includes(reason);
}

/** UC 1.12 X6: một trong 3 lý do sáp nhập. */
export function isMergeReason(value: string): boolean {
  return ["Sáp nhập", "Tái cơ cấu", "Khác"].includes(value);
}
