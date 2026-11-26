# Tiếp tục công việc sửa bài theo góp ý giảng viên (cập nhật 27/11/2026, ~01:15)

Góp ý của giảng viên (checklist bắt buộc): `nhom8_parts/_new/gop_y_giang_vien_26-11-2026.md`. Brief đã giao cho các agent: `nhom8_parts/_new/BRIEF_agents.md`.

## TRẠNG THÁI: đã commit + push, báo cáo đã build đủ 5 phần
- **Đặc tả + hộp đen 12 UC** viết lại theo bố cục mới, nằm trực tiếp trong `nhom8_parts/03_…md` và `05_…md` (bỏ bảng luồng sự kiện; xét từng biến → vùng không chồng chéo, chốt số vùng → biên → bảng QĐ biến → bảng QĐ toàn chức năng → bảng ca). Tổng **293 ca**: Phúc 37, Ninh 99, Tùng 67, Khánh 90 (đã ghi trong `02_bang_phan_cong.md`). Các bản nháp `_new/uc_*.md` cũ đã bị loại – **nguồn duy nhất là 03/05**.
- **Hộp trắng 12 UC** (`hop_trang/`): V(G) + đường cơ sở, *Kết luận* C1/C2/C3, kiểm thử dòng dữ liệu (bảng def/c-use theo đỉnh, p-use theo cạnh, xét từng biến).
- **Kiểm thử đơn vị** (`don_vi/`): dữ liệu lấy từ ca hộp đen. `cd nhom8_parts/don_vi/code && npm install && npx vitest run` → **97 test: 85 đạt, 12 không đạt có chủ đích** (lỗi mã so với đặc tả, ghi ở mục "Lỗi phát hiện").
- Đặc tả/hộp đen/hộp trắng/đơn vị đã qua **1 vòng chấm độc lập** và đã sửa hết lỗi được báo.
- **Kiểm thử tự động** (`tu_dong/`): 12 tệp Playwright `tu_dong/code/tests/uc-1.N-*.spec.ts`; tài liệu `tu_dong/00_kiem_thu_tu_dong_chung.md` + 4 tệp `tu_dong/<Tên>_KiemThuTuDong.md`. Lần chạy đầy đủ 23:54 26/11 → 00:36 27/11: **293 kịch bản, 173 đạt, 120 không đạt** (không đạt = hệ thống khác đặc tả). Tài liệu phản ánh lần chạy này.
- **Đã build cả 5 phần**: `build/1_HopDen`, `2_HopTrang`, `3_KiemThuDonVi`, `5_KiemThuTuDong`, và báo cáo nộp `build/4_BaoCaoHoanChinh/Nhom8_65KTPM_KiemThu_copy.docx` – mỗi UC đúng thứ tự Đặc tả → Hộp đen → Hộp trắng → Đơn vị → Tự động (đã kiểm tra tự động cả 12 UC).

## VIỆC CÒN LẠI để hoàn tất (Claude: làm lần lượt, hỏi user trước bước 4)
1. **Rà soát độc lập phần kiểm thử tự động** (chưa từng được chấm) – giao agent chỉ đọc kiểm tra:
   - mã ca trong 4 tệp `tu_dong/<Tên>_KiemThuTuDong.md` và trong `tests/*.spec.ts` khớp đúng bảng ca hộp đen hiện tại trong 03/05 (UC 1.25 = 38, 1.31 = 37, 1.33 = 23 ca);
   - kịch bản kiểm tra đúng dữ liệu + kết quả mong đợi của ca; không có test bị "làm yếu" để cho đạt;
   - các ca không đạt vì cùng một nguyên nhân (vd UC 1.8 câu "Thêm đơn vị thành công" ≠ "Thêm mới đơn vị thành công") được gộp thành MỘT lỗi kèm danh sách ca;
   - bố cục mỗi UC: a) bảng ánh xạ ca hộp đen → test, b) mã kịch bản, c) kết quả chạy thực tế.
   Sửa theo kết quả rà soát (sửa tài liệu hoặc `nhan_xet.md`/`gen_tu_dong_md.py`; nếu sửa kịch bản thì phải chạy lại – bước 2).
2. **(Chỉ khi đã sửa kịch bản ở bước 1) Chạy lại kiểm thử tự động** – mất ~42 phút, cần 3 cửa sổ:
   - Lần đầu trên máy mới: `cd nhom8_parts/tu_dong/code && npm install && npx playwright install chromium`; `cd ptdapm && npm install && cp .env.example .env` rồi sửa trong `ptdapm/.env` dòng `SMTP_SECURE=false` thành `SMTP_SECURE=` (để trống – `@hrms/env` dùng `z.coerce.boolean()` nên chuỗi "false" bị hiểu là true, không gửi được mail).
   - Cửa sổ 1: `cd nhom8_parts/tu_dong/code && npm run db:start` (PostgreSQL nhúng, không cần Docker).
   - Cửa sổ 2: `cd ptdapm && npm run db:push -w @hrms/backend && npm run seed -w @hrms/backend && npm run dev`.
   - Cửa sổ 3: `cd nhom8_parts/tu_dong/code && npx playwright test 2>&1 | tee run-log.txt`.
   - Rồi `cd nhom8_parts && python tu_dong/gen_tu_dong_md.py` để sinh lại 4 tệp .md. ⚠ **Chỉ chạy script này sau một lần chạy ĐỦ 293 kịch bản** (nó đọc `code/results/results.json` + `run-log.txt`; hai tệp này không được commit).
   - Dừng hết server + DB (Ctrl+C) khi xong. Chi tiết: mục 4 của `tu_dong/00_kiem_thu_tu_dong_chung.md`.
3. **Build lại** (trong `nhom8_parts`, Windows: `set PYTHONIOENCODING=utf-8`; cần `pip install pypandoc_binary python-docx docxcompose pillow`):
   `python build.py && python build_hop_trang.py && python build_don_vi.py && python build_tu_dong.py && python merge_hop_trang.py`
   Kiểm tra: báo cáo nộp có đủ 12 UC theo thứ tự 5 phần; `don_vi/code` vitest vẫn 85 đạt / 12 không đạt.
4. **Commit + push** lên `origin main` (làm trực tiếp trên `main`, không tạo nhánh). Không commit `ptdapm/.env`, `node_modules`, `.pgdata`, `results/`, `run-log.txt`, `test-results`, `playwright-report` (đã gitignore).

## Điểm nhóm cần quyết định (ghi lại để báo user)
- UC 1.29: đặc tả đã thu hẹp theo mã (chỉ tìm theo Họ tên, Mã cán bộ thay vì 5 trường).
- UC 1.10: cập nhật hợp đồng/nhân sự khi giải thể coi là việc của hàm khác *(giả định)*.
- BUG_UC1.33_02 (gọi `expireContracts` khi nhân sự chưa có HĐ) có thể bị phản biện.
