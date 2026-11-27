# Tiếp tục công việc sửa bài theo góp ý giảng viên (cập nhật 27/11/2026, ~10:50)

Góp ý của giảng viên (checklist bắt buộc): `nhom8_parts/_new/gop_y_giang_vien_26-11-2026.md`. Brief đã giao cho các agent: `nhom8_parts/_new/BRIEF_agents.md`.

## TRẠNG THÁI: đã commit + push, báo cáo đã build đủ 5 phần
- **Đặc tả + hộp đen 12 UC** viết lại theo bố cục mới, nằm trực tiếp trong `nhom8_parts/03_…md` và `05_…md` (bỏ bảng luồng sự kiện; xét từng biến → vùng không chồng chéo, chốt số vùng → biên → bảng QĐ biến → bảng QĐ toàn chức năng → bảng ca). Tổng **293 ca**: Phúc 37, Ninh 99, Tùng 67, Khánh 90 (đã ghi trong `02_bang_phan_cong.md`). Các bản nháp `_new/uc_*.md` cũ đã bị loại – **nguồn duy nhất là 03/05**.
- **Hộp trắng 12 UC** (`hop_trang/`): V(G) + đường cơ sở, *Kết luận* C1/C2/C3, kiểm thử dòng dữ liệu (bảng def/c-use theo đỉnh, p-use theo cạnh, xét từng biến).
- **Kiểm thử đơn vị** (`don_vi/`): dữ liệu lấy từ ca hộp đen. `cd nhom8_parts/don_vi/code && npm install && npx vitest run` → **97 test: 85 đạt, 12 không đạt có chủ đích** (lỗi mã so với đặc tả, ghi ở mục "Lỗi phát hiện").
- Đặc tả/hộp đen/hộp trắng/đơn vị đã qua **1 vòng chấm độc lập** và đã sửa hết lỗi được báo.
- **Kiểm thử tự động** (`tu_dong/`): 12 tệp Playwright `tu_dong/code/tests/uc-1.N-*.spec.ts`; tài liệu `tu_dong/00_kiem_thu_tu_dong_chung.md` + 4 tệp `tu_dong/<Tên>_KiemThuTuDong.md`. Đã rà soát độc lập (27/11) và sửa kịch bản theo kết quả (mã cán bộ sinh chính xác UC 1.31, cảnh báo thanh lý UC 1.33 kiểm tra trong toast/lỗi trường, kiểm tra "đánh dấu trường/mục" UC 1.8/1.10/1.12/1.31, đủ 7 trường người nước ngoài, nút sửa HĐ bị ẩn/vô hiệu UC 1.27). Lần chạy đầy đủ 09:36 → 10:34 27/11 (macOS): **293 kịch bản, 169 đạt, 124 không đạt**; TC_UC1.27_21 lỗi kết nối ECONNRESET nên chạy lại riêng (đạt), đã ghi trong tài liệu. Tài liệu đã sinh lại từ lần chạy này.
- **Đã build cả 5 phần**: `build/1_HopDen`, `2_HopTrang`, `3_KiemThuDonVi`, `5_KiemThuTuDong`, và báo cáo nộp `build/4_BaoCaoHoanChinh/Nhom8_65KTPM_KiemThu_copy.docx` – mỗi UC đúng thứ tự Đặc tả → Hộp đen → Hộp trắng → Đơn vị → Tự động (đã kiểm tra tự động cả 12 UC).

## VIỆC CÒN LẠI
Bước 1–3 (rà soát tự động, chạy lại, build lại) **đã xong 27/11**. Chỉ còn:
4. ~~Commit + push~~ – **đã xong 27/11**. Không commit `ptdapm/.env`, `node_modules`, `.pgdata`, `results/`, `run-log.txt`, `test-results`, `playwright-report`. Sau đó xóa mục "Đang làm dở" trong `CLAUDE.md`.

Ghi chú chạy trên macOS: cổng 3000 có thể bị dự án khác chiếm → chạy backend `PORT=3001 BETTER_AUTH_URL=http://localhost:3001`, frontend `VITE_API_URL=http://localhost:3001`, Playwright `API_URL=http://localhost:3001`; nếu `ptdapm/.env` trỏ CSDL khác thì đặt `DATABASE_URL=postgres://user:password@localhost:5432/hrms` khi chạy. Build trên macOS: không có `mmdc` thì KHÔNG build lại phần 2 (hộp trắng) – sơ đồ CFG sẽ thành mã Mermaid; `merge_hop_trang.py` đã nhận font từ Microsoft Word for Mac.

## Điểm nhóm cần quyết định (ghi lại để báo user)
- UC 1.29: đặc tả đã thu hẹp theo mã (chỉ tìm theo Họ tên, Mã cán bộ thay vì 5 trường).
- UC 1.10: cập nhật hợp đồng/nhân sự khi giải thể coi là việc của hàm khác *(giả định)*.
- BUG_UC1.33_02 (gọi `expireContracts` khi nhân sự chưa có HĐ) có thể bị phản biện.
