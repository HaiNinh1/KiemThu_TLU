"""Build báo cáo kiểm thử đơn vị (docx) từ các file Markdown trong don_vi/.

Chạy:  python build_don_vi.py      (cần: pip install pypandoc_binary python-docx docxcompose pillow)

- don_vi/00_kiem_thu_don_vi_chung.md: lý thuyết, hướng dẫn Vitest, phân công, tổng hợp kết quả (dùng chung).
- don_vi/<Tên>_KiemThuDonVi.md: phần thực hiện của từng thành viên.
- Kết quả: build/3_KiemThuDonVi/Nhom8_BaoCao_KiemThuDonVi.docx (bìa + phần chung + 4 thành viên) và
  build/3_KiemThuDonVi/<Tên>_KiemThuDonVi.docx (phần chung + phần của thành viên đó).
  Dàn trang như báo cáo nhóm: A4 dọc, cột bảng theo nội dung, comment đánh số cùng dòng với lệnh.
- merge_hop_trang.py ghép phần của mỗi UC vào báo cáo nhóm, ngay sau phần hộp trắng của UC đó.
- Mã kiểm thử chạy được nằm ở don_vi/code/ (npm install && npm test).
"""
import os
import re
import tempfile

import pypandoc
from docx import Document

from build import LUA_BR, PAGE_BREAK, REF, read
from build_hop_trang import MEMBERS
from merge_hop_trang import a4_portrait, fit_code, fit_tables

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'build', '3_KiemThuDonVi')


def build(md, out_name, lua):
    out = os.path.join(OUT, out_name)
    pypandoc.convert_text(md, 'docx', format='markdown+lists_without_preceding_blankline', outputfile=out,
                          extra_args=[f'--reference-doc={REF}', f'--lua-filter={lua}', f'--resource-path={HERE}'])
    doc = Document(out)
    a4_portrait(doc.element)
    fit_tables(doc.element)
    fit_code(doc.element)
    doc.save(out)
    print('built', out_name)


def report_shared(md):
    """Giữ phương pháp và số liệu; không đưa hướng dẫn thao tác với repo vào Word."""
    md = re.sub(r'^\*\*b\) Cài đặt\*\*$.*?(?=^## 3\. Phương pháp thực hiện$)', '', md, flags=re.M | re.S)
    md = md.replace('mỗi tệp kiểm thử gọi `vi.mock("../src/<phân hệ>/db")`; Vitest thay',
                    'Vitest dùng `vi.mock()` để thay')
    return md.replace('v8 đo độ bao phủ trên các tệp `*.service.ts` trong `don_vi/code/src/`',
                      'v8 đo độ bao phủ của các hàm theo đặc tả được trình bày trong báo cáo')


def report_part(md):
    md = re.sub(r'^(\*Đơn vị kiểm thử [^\n]+?) trong `src/[^`]+`\. Lớp truy cập CSDL `src/[^`]+` được thay bằng stub\. Tệp kiểm thử: `tests/[^`]+`\.$',
                r'\1. Lớp truy cập CSDL được thay bằng stub.', md, flags=re.M)
    md = re.sub(r'^\*\*a\) Kết quả chạy\*\* – lệnh [^\n]+$', '**a) Kết quả chạy Vitest**', md, flags=re.M)
    md = re.sub(r'^\*\*b\) Độ bao phủ\*\* – lệnh [^\n]+$', '**b) Độ bao phủ trên mã theo đặc tả**', md, flags=re.M)
    md = re.sub(r'chưa áp dụng vào `src/[^`]*`', 'chưa áp dụng vào mã theo đặc tả', md)
    md = re.sub(r'chạy lại (?:toàn bộ )?`(?:npx vitest run )?tests/[^`]+\.test\.ts`',
                'chạy lại bộ kiểm thử đơn vị của phân hệ', md)
    return md


def main():
    os.makedirs(OUT, exist_ok=True)
    with tempfile.NamedTemporaryFile('w', suffix='.lua', delete=False, encoding='utf-8') as f:
        f.write(LUA_BR)
        lua = f.name
    try:
        shared = report_shared(read(os.path.join('don_vi', '00_kiem_thu_don_vi_chung.md')))
        parts = {key: report_part(read(os.path.join('don_vi', f'{key}_KiemThuDonVi.md'))) for key, _ in MEMBERS}
        group = read('00_trang_bia.md') + PAGE_BREAK + shared + PAGE_BREAK + PAGE_BREAK.join(parts.values())
        build(group, 'Nhom8_BaoCao_KiemThuDonVi.docx', lua)
        for key, _ in MEMBERS:
            build(shared + PAGE_BREAK + parts[key], f'{key}_KiemThuDonVi.docx', lua)
    finally:
        os.remove(lua)


if __name__ == '__main__':
    main()
