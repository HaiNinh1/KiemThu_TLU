# Thư mục build – file Word đã xuất

| Thư mục | Nội dung | Script tạo ra | Nguồn Markdown |
| :--- | :--- | :--- | :--- |
| `1_HopDen/` | Đặc tả UC + kiểm thử hộp đen: bản nhóm `Nhom8_BaoCao_DacTa_KiemThuHopDen.docx` và bản từng người `<Tên>_KiemThuHopDen.docx` | `build.py` | `03_…md`, `05_…md` |
| `2_HopTrang/` | Kiểm thử hộp trắng: bản nhóm `Nhom8_BaoCao_KiemThuHopTrang.docx` và bản từng người `<Tên>_KiemThuHopTrang.docx` | `build_hop_trang.py` | `hop_trang/` |
| `3_KiemThuDonVi/` | Kiểm thử đơn vị (Vitest): bản nhóm `Nhom8_BaoCao_KiemThuDonVi.docx` và bản từng người `<Tên>_KiemThuDonVi.docx` | `build_don_vi.py` | `don_vi/` (mã test: `don_vi/code/`) |
| `5_KiemThuTuDong/` | Kiểm thử tự động (Playwright): bản nhóm `Nhom8_BaoCao_KiemThuTuDong.docx` và bản từng người `<Tên>_KiemThuTuDong.docx` | `build_tu_dong.py` | `tu_dong/` (mã test: `tu_dong/code/`) |
| `4_BaoCaoHoanChinh/` | **Báo cáo hoàn chỉnh để nộp** `Nhom8_65KTPM_KiemThu_copy.docx`: bìa + mục lục + (theo từng UC) đặc tả + hộp đen + hộp trắng + kiểm thử đơn vị + kiểm thử tự động | `merge_hop_trang.py` | 4 thư mục trên + `trang_bia_muc_luc.docx` |
| `backup/` | Bản cũ / bản sửa tay trong Word, không script nào ghi đè | – | – |

Thứ tự build (chạy trong `nhom8_parts/`):

```bash
python build.py              # → 1_HopDen/
python build_hop_trang.py    # → 2_HopTrang/
python build_don_vi.py       # → 3_KiemThuDonVi/
python build_tu_dong.py      # → 5_KiemThuTuDong/
python merge_hop_trang.py    # → 4_BaoCaoHoanChinh/
```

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

Ví dụ: heading “Tên thành viên (MSSV)” trước UC đầu tiên của mỗi người (thay cho dòng “Phụ trách: …”
dưới từng bảng hộp đen) được sinh bởi hàm `owner_headings()` trong `merge_hop_trang.py`.

Trên Windows nếu lỗi `UnicodeEncodeError` khi in, chạy với `PYTHONIOENCODING=utf-8`.
