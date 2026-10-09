// ---------------------------------------------------------------------------
// Chức vụ trong đơn vị (UC 1.10, 1.12, 1.38)
// ---------------------------------------------------------------------------

/** Giá trị hiển thị cho nhân sự không giữ chức vụ — lưu xuống DB là null. */
export const NO_POSITION_TITLE = "Không chức vụ";

/** Chức vụ quản lý — đơn vị còn người giữ các chức vụ này thì không được giải thể/sáp nhập. */
export const MANAGER_POSITION_TITLES = [
  "Chủ tịch",
  "Phó chủ tịch",
  "Hiệu trưởng",
  "Phó hiệu trưởng",
  "Giám đốc",
  "Phó giám đốc",
  "Trưởng khoa",
  "Phó trưởng khoa",
  "Trưởng phòng",
  "Phó trưởng phòng",
  "Phó phòng",
  "Trưởng bộ môn",
  "Phó trưởng bộ môn",
  "Trưởng ban",
  "Phó trưởng ban",
  "Trưởng trung tâm",
  "Phó trưởng trung tâm",
  "Trưởng phòng thí nghiệm",
] as const;

/** Chức vụ không mang tính quản lý. */
export const BASIC_POSITION_TITLES = [
  "Giảng viên",
  "Giảng viên chính",
  "Trợ giảng",
  "Chuyên viên",
  "Chuyên viên chính",
  "Kỹ thuật viên",
  "Nhân viên",
  "Trợ lý",
  "Thư ký",
] as const;

/** Danh sách chọn chức vụ khi bổ nhiệm. */
export const POSITION_TITLES = [
  NO_POSITION_TITLE,
  ...MANAGER_POSITION_TITLES,
  ...BASIC_POSITION_TITLES,
] as const;

const normalizeTitle = (value: string) =>
  value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();

const NORMALIZED_MANAGER_TITLES = MANAGER_POSITION_TITLES.map(normalizeTitle);

/**
 * Chức vụ có phải chức vụ quản lý không. So khớp tiền tố, không phân biệt dấu/hoa thường,
 * để nhận cả dữ liệu cũ như "Phó Giám đốc Trung tâm CNTT" hay "Hieu truong".
 */
export function isManagerPosition(title: string | null | undefined): boolean {
  if (!title) return false;
  const normalized = normalizeTitle(title);
  return NORMALIZED_MANAGER_TITLES.some(
    (manager) => normalized === manager || normalized.startsWith(`${manager} `),
  );
}
