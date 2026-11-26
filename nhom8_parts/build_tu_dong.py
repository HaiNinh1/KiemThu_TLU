"""Build báo cáo kiểm thử tự động (docx) từ các file Markdown trong tu_dong/.

Chạy:  python build_tu_dong.py      (cần: pip install pypandoc_binary python-docx docxcompose pillow)

- tu_dong/00_kiem_thu_tu_dong_chung.md: công cụ Playwright, cách dựng hệ thống, cách chạy (dùng chung).
- tu_dong/<Tên>_KiemThuTuDong.md: kịch bản và kết quả của từng thành viên (mỗi UC một mục "KIỂM THỬ TỰ ĐỘNG - USE CASE 1.N: …").
- Kết quả: build/5_KiemThuTuDong/Nhom8_BaoCao_KiemThuTuDong.docx và build/5_KiemThuTuDong/<Tên>_KiemThuTuDong.docx.
- merge_hop_trang.py ghép phần của mỗi UC vào báo cáo nhóm, ngay sau phần kiểm thử đơn vị của UC đó.
- Mã kiểm thử chạy được nằm ở tu_dong/code/ (npm install && npx playwright test).
"""
import os
import tempfile

import pypandoc
from docx import Document

from build import LUA_BR, PAGE_BREAK, REF, read
from build_hop_trang import MEMBERS
from merge_hop_trang import a4_portrait, fit_code, fit_tables

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'build', '5_KiemThuTuDong')


def build(md, out_name, lua):
    out = os.path.join(OUT, out_name)
    pypandoc.convert_text(md, 'docx', format='markdown', outputfile=out,
                          extra_args=[f'--reference-doc={REF}', f'--lua-filter={lua}', f'--resource-path={HERE}'])
    doc = Document(out)
    a4_portrait(doc.element)
    fit_tables(doc.element)
    fit_code(doc.element)
    doc.save(out)
    print('built', out_name)


def main():
    os.makedirs(OUT, exist_ok=True)
    with tempfile.NamedTemporaryFile('w', suffix='.lua', delete=False, encoding='utf-8') as f:
        f.write(LUA_BR)
        lua = f.name
    try:
        shared = read(os.path.join('tu_dong', '00_kiem_thu_tu_dong_chung.md'))
        parts = {key: read(os.path.join('tu_dong', f'{key}_KiemThuTuDong.md')) for key, _ in MEMBERS}
        group = read('00_trang_bia.md') + PAGE_BREAK + shared + PAGE_BREAK + PAGE_BREAK.join(parts.values())
        build(group, 'Nhom8_BaoCao_KiemThuTuDong.docx', lua)
        for key, _ in MEMBERS:
            build(shared + PAGE_BREAK + parts[key], f'{key}_KiemThuTuDong.docx', lua)
    finally:
        os.remove(lua)


if __name__ == '__main__':
    main()
