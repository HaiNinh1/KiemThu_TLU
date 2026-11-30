# Thư mục build – file Word đã xuất

| Thư mục | Nội dung | Script tạo ra | Nguồn Markdown |
| :--- | :--- | :--- | :--- |
| `1_HopDen/` | Đặc tả UC + kiểm thử hộp đen: bản nhóm `Nhom8_BaoCao_DacTa_KiemThuHopDen.docx` và bản từng người `<Tên>_KiemThuHopDen.docx` | `build.py` | `03_…md`, `05_…md` |
| `2_HopTrang/` | Kiểm thử hộp trắng: bản nhóm `Nhom8_BaoCao_KiemThuHopTrang.docx` và bản từng người `<Tên>_KiemThuHopTrang.docx` | `build_hop_trang.py` | `hop_trang/` |
| `3_KiemThuDonVi/` | Kiểm thử đơn vị (Vitest): bản nhóm `Nhom8_BaoCao_KiemThuDonVi.docx` và bản từng người `<Tên>_KiemThuDonVi.docx` | `build_don_vi.py` | `don_vi/` (mã test: `don_vi/code/`) |
| `5_KiemThuTuDong/` | Kiểm thử tự động (Playwright): bản nhóm `Nhom8_BaoCao_KiemThuTuDong.docx` và bản từng người `<Tên>_KiemThuTuDong.docx` | `build_tu_dong.py` | `tu_dong/` (mã test: `tu_dong/code/`) |
| `4_BaoCaoHoanChinh/` | **Báo cáo hoàn chỉnh để nộp** `Nhom8_65KTPM_KiemThu_copy.docx`: bìa + mục lục + phương pháp chung + (theo từng UC) đặc tả, hộp đen, hộp trắng, kiểm thử đơn vị, kiểm thử tự động + tổng hợp kết quả tự động + kết luận và lời cảm ơn | `merge_hop_trang.py` | 4 thư mục trên + `trang_bia_muc_luc.docx` + `06_ket_luan_cam_on.md` |
| `backup/` | Bản cũ / bản sửa tay trong Word, không script nào ghi đè | – | – |

Thứ tự build (chạy trong `nhom8_parts/`):

```bash
python build.py              # → 1_HopDen/
python build_hop_trang.py    # → 2_HopTrang/
python build_don_vi.py       # → 3_KiemThuDonVi/
python build_tu_dong.py      # → 5_KiemThuTuDong/
python merge_hop_trang.py    # → 4_BaoCaoHoanChinh/
```

Hướng dẫn dựng môi trường và chạy lại Playwright nằm trong [tài liệu kiểm thử tự động](../tu_dong/00_kiem_thu_tu_dong_chung.md#hướng-dẫn-kỹ-thuật-kiểm-thử-tự-động), không lặp lại trong báo cáo hoàn chỉnh. Khi chỉ sửa phần này, chạy `python build_tu_dong.py` rồi `python merge_hop_trang.py` để dùng lại các bản build hộp đen, hộp trắng và đơn vị hiện có.

## Làm việc nhóm – tránh xung đột file Word

File `.docx` trong `build/` **do script sinh ra**, git không trộn được hai bản sửa khác nhau. Vì vậy:

1. **Không sửa tay** file trong `1_HopDen/`, `2_HopTrang/`, `3_KiemThuDonVi/`, `5_KiemThuTuDong/`, `4_BaoCaoHoanChinh/`.
   - Sửa nội dung → sửa file `.md` tương ứng (`03_…md`, `05_…md`, `hop_trang/`, `don_vi/`, `tu_dong/`).
   - Sửa bìa / mục lục → sửa `trang_bia_muc_luc.docx` trong Word.
   - Sửa bố cục báo cáo hoàn chỉnh (heading, thứ tự phần, cỡ bảng…) → sửa `merge_hop_trang.py`.
   - Muốn giữ một bản chỉnh tay → lưu vào `backup/` (không script nào ghi đè).
2. Trước khi làm: `git pull`. Sau khi sửa nguồn: chạy lại 5 lệnh build ở trên rồi commit cả nguồn lẫn `.docx`.
3. Nếu `git pull` báo xung đột ở file `.docx` trong `build/`: lấy bản bất kỳ
   (`git checkout --theirs <file>`), chạy lại 5 lệnh build, `git add` rồi commit — bản build mới đã gồm
   thay đổi nguồn của cả hai bên.

Khi chỉ sửa kết luận hoặc lời cảm ơn trong `06_ket_luan_cam_on.md`, chạy lại `python merge_hop_trang.py`.

Trong báo cáo hoàn chỉnh, mục lục theo cấp **Phần (I–V) → Phân hệ (A, B trong phần II) → Thành viên → UC → Mục con**. Script ghép đánh số UC từ `1` đến `12` theo vị trí xuất hiện và giữ mã nghiệp vụ trong ngoặc, ví dụ `1. Đổi mật khẩu (UC 1.3)`. Năm mục con của UC này là `1.1. Đặc tả chức năng` đến `1.5. Kiểm thử tự động`. Mã UC và mã ca ở các nguồn không đổi. Nếu Word chưa cập nhật mục lục khi mở, chọn **Update Table → Update entire table**.

Trên Windows nếu lỗi `UnicodeEncodeError` khi in, chạy với `PYTHONIOENCODING=utf-8`.
