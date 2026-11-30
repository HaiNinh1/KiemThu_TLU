# KiemThu_TLU – Ghi chú dự án cho Claude

Báo cáo Kiểm thử & Đảm bảo chất lượng phần mềm Nhóm 8 – Hệ thống HRMS (`ptdapm/`). Toàn bộ tài liệu báo cáo và mã kiểm thử nằm trong `nhom8_parts/`.

## 1. Quy ước lấy nguồn nội dung (Single Source of Truth)

Mọi chỉnh sửa nội dung đều thực hiện ở các tệp Markdown/mã nguồn gốc; **không sửa tay** các tệp do script sinh ra.

- **Phần chung của báo cáo** (`nhom8_parts/`):
  - `01_gioi_thieu_de_tai.md`, `02_bang_phan_cong.md`, `06_ket_luan_cam_on.md`
  - Bìa & mục lục Word: `trang_bia_muc_luc.docx`; template style: `../my-style.docx`
- **4 thư mục nguồn theo giai đoạn** (`nhom8_parts/`):
  - **Đặc tả & Hộp đen:** `hop_den/<TenThanhVien>_KiemThuHopDen.md`
  - **Hộp trắng:** `hop_trang/<TenThanhVien>_KiemThuHopTrang.md`, `hop_trang/00_phan_cong_hop_trang.md`, ảnh Mermaid cache tại `hop_trang/media/`
  - **Kiểm thử đơn vị (Vitest):** `don_vi/<TenThanhVien>_KiemThuDonVi.md`, `don_vi/00_kiem_thu_don_vi_chung.md`, mã giả lập & test tại `don_vi/code/` (`src/*` và `tests/*.test.ts`)
  - **Kiểm thử tự động (Playwright):** `tu_dong/<TenThanhVien>_KiemThuTuDong.md`, `tu_dong/00_kiem_thu_tu_dong_chung.md`, `tu_dong/nhan_xet.md`, kịch bản tại `tu_dong/code/tests/uc-1.N-*.spec.ts`
- **Tệp sinh tự động (KHÔNG sửa tay):**
  - `nhom8_parts/<TenThanhVien>.md` (4 tệp gộp theo từng thành viên)
  - `nhom8_parts/build/1_HopDen/`, `2_HopTrang/`, `3_KiemThuDonVi/`, `5_KiemThuTuDong/`
  - `nhom8_parts/build/4_BaoCaoHoanChinh/Nhom8_BaoCaoHoanChinh.md` và `Nhom8_65KTPM_KiemThu_copy.docx`
  - Riêng `nhom8_parts/build/backup/` lưu bản chỉnh tay/bản cũ và không bị script ghi đè.
(xem `nhom8_parts/build/README.md`)

## 2. Quy ước Git

- Làm trực tiếp trên nhánh `main`; không tự commit hoặc push nếu người dùng chưa yêu cầu.
- Thư mục `ptdapm/` là hệ thống bị kiểm thử để đối chiếu đặc tả/giao diện, không sửa mã của `ptdapm/` trừ khi được yêu cầu.
