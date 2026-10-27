# Thư mục build – file Word đã xuất

| Thư mục | Nội dung | Script tạo ra | Nguồn Markdown |
| :--- | :--- | :--- | :--- |
| `1_HopDen/` | Đặc tả UC + kiểm thử hộp đen: bản nhóm `Nhom8_BaoCao_DacTa_KiemThuHopDen.docx` và bản từng người `<Tên>_KiemThuHopDen.docx` | `build.py` | `03_…md`, `05_…md` |
| `2_HopTrang/` | Kiểm thử hộp trắng: bản nhóm `Nhom8_BaoCao_KiemThuHopTrang.docx` và bản từng người `<Tên>_KiemThuHopTrang.docx` | `build_hop_trang.py` | `hop_trang/` |
| `3_KiemThuDonVi/` | Kiểm thử đơn vị (Vitest): bản nhóm `Nhom8_BaoCao_KiemThuDonVi.docx` và bản từng người `<Tên>_KiemThuDonVi.docx` | `build_don_vi.py` | `don_vi/` (mã test: `don_vi/code/`) |
| `4_BaoCaoHoanChinh/` | **Báo cáo hoàn chỉnh để nộp** `Nhom8_65KTPM_KiemThu_copy.docx`: bìa + mục lục + hộp đen + hộp trắng + kiểm thử đơn vị, ghép theo từng UC | `merge_hop_trang.py` | 3 thư mục trên + `trang_bia_muc_luc.docx` |
| `backup/` | Bản cũ / bản sửa tay trong Word, không script nào ghi đè | – | – |

Thứ tự build (chạy trong `nhom8_parts/`):

```bash
python build.py              # → 1_HopDen/
python build_hop_trang.py    # → 2_HopTrang/
python build_don_vi.py       # → 3_KiemThuDonVi/
python merge_hop_trang.py    # → 4_BaoCaoHoanChinh/
```
