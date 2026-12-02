"""Build báo cáo nhóm và báo cáo từng thành viên (docx) từ các file Markdown.

Chạy:  python build.py      (cần: pip install pypandoc_binary)

- Đặc tả UC đặt ở trang dọc, bảng ca kiểm thử hộp đen đặt ở trang ngang.
- Style lấy từ ../my-style.docx.
"""
import os
import re
import tempfile
import zipfile

import pypandoc

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'build', '1_HopDen')
REF = os.path.join(HERE, '..', 'my-style.docx')
PARTS = ['00_trang_bia.md', '01_gioi_thieu_de_tai.md', '02_bang_phan_cong.md']
MEMBERS = [
    ('NguyenHongPhuc', 'Nguyễn Hồng Phúc', '2351170611', 'Xác thực & Phân quyền'),
    ('NguyenHaiNinh', 'Nguyễn Hải Ninh', '2351170609', 'Cơ cấu Tổ chức, Bổ nhiệm & Bãi nhiệm'),
    ('NgoDucNamKhanh', 'Ngô Đức Nam Khánh', '2351060452', 'Hợp đồng Lao động & Khen thưởng - Kỷ luật'),
    ('NgoQuangTung', 'Ngô Quang Tùng', '2351170631', 'Hồ sơ Nhân sự & Thôi việc'),
]
MODULES = [
    ('**1. Quản lý người dùng, cơ cấu tổ chức (UC 1.1--.12)**', ['NguyenHongPhuc', 'NguyenHaiNinh']),
    ('**1.3. Quản lý hợp đồng lao động và hồ sơ nhân sự (UC 1.25-- 1.37)**', ['NgoDucNamKhanh', 'NgoQuangTung']),
]

UC_HEAD = re.compile(r'^(?:\*\*|### )1\.(\d+)\. Use Case')
SPEC_HEAD = re.compile(r'^(?:\*\*|### )1\.\d+\. ')  # tiêu đề UC hoặc tiêu đề phân hệ
TEST_HEAD = re.compile(r'^### (?:BẢNG CA KIỂM THỬ|KIỂM THỬ HỘP ĐEN)')
PORTRAIT = ('<w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" '
            'w:left="1440" w:header="720" w:footer="720" w:gutter="0"/>')
LANDSCAPE = ('<w:pgSz w:w="15840" w:h="12240" w:orient="landscape"/><w:pgMar w:top="1134" w:right="1134" '
             'w:bottom="1134" w:left="1134" w:header="720" w:footer="720" w:gutter="0"/>')
LUA_BR = ('function RawInline(el) if el.format == "html" and el.text:match("^<br%s*/?>$") then return pandoc.LineBreak() end end\n'
          # pandoc giữ dấu \ của \| (cần để không vỡ bảng) bên trong code span
          'function Code(el) el.text = el.text:gsub("\\\\|", "|") return el end\n')
PAGE_BREAK = '\n```{=openxml}\n<w:p><w:r><w:br w:type="page"/></w:r></w:p>\n```\n'


def read(name):
    with open(os.path.join(HERE, name), encoding='utf-8') as f:
        return f.read().replace('﻿', '').replace('\r\n', '\n')


def section_end(page):
    """Đoạn ngắt section: kết thúc section hiện tại với khổ giấy `page`."""
    return f'\n```{{=openxml}}\n<w:p><w:pPr><w:sectPr>{page}<w:cols w:space="720"/></w:sectPr></w:pPr></w:p>\n```\n'


def add_section_breaks(md):
    """Đặc tả UC ở trang dọc, bảng ca kiểm thử ở trang ngang."""
    out, landscape = [], False
    for line in md.split('\n'):
        if TEST_HEAD.match(line) and not landscape:
            out.append(section_end(PORTRAIT))
            landscape = True
        elif SPEC_HEAD.match(line) and landscape:
            out.append(section_end(LANDSCAPE))
            landscape = False
        out.append(line)
    return '\n'.join(out), landscape


def strip_member_header(md):
    """Bỏ phần tiêu đề thành viên đầu file hop_den/*.md khi ghép báo cáo nhóm."""
    return re.sub(r'^.*?\n---\n+', '', md, count=1, flags=re.S)


def build(md, out_name, lua):
    md, ends_landscape = add_section_breaks(md)
    out = os.path.join(OUT, out_name)
    pypandoc.convert_text(md, 'docx', format='markdown+lists_without_preceding_blankline', outputfile=out,
                          extra_args=[f'--reference-doc={REF}', f'--lua-filter={lua}',
                                      f'--resource-path={HERE}'])
    if ends_landscape:
        set_last_section_landscape(out)
    print('built', out_name)


def set_last_section_landscape(path):
    with zipfile.ZipFile(path) as z:
        items = {i: z.read(i) for i in z.namelist()}
    doc = items['word/document.xml'].decode('utf-8')
    # Thay pgSz/pgMar tại chỗ để giữ đúng thứ tự phần tử trong sectPr.
    i = doc.rfind('<w:sectPr')
    pg_sz, pg_mar = re.match(r'(<w:pgSz[^>]*/>)(<w:pgMar[^>]*/>)', LANDSCAPE).groups()
    tail, n1 = re.subn(r'<w:pgSz[^>]*/>', pg_sz, doc[i:])
    tail, n2 = re.subn(r'<w:pgMar[^>]*/>', pg_mar, tail)
    assert n1 == n2 == 1, 'sectPr cuối của reference doc thiếu pgSz/pgMar'
    items['word/document.xml'] = (doc[:i] + tail).encode('utf-8')
    with zipfile.ZipFile(path, 'w', zipfile.ZIP_DEFLATED) as z:
        for name, data in items.items():
            z.writestr(name, data)


def main():
    os.makedirs(OUT, exist_ok=True)
    with tempfile.NamedTemporaryFile('w', suffix='.lua', delete=False, encoding='utf-8') as f:
        f.write(LUA_BR)
        lua = f.name
    try:
        member_info = {key: (full_name, msv) for key, full_name, msv, _ in MEMBERS}
        parts = {key: read(os.path.join('hop_den', f'{key}_KiemThuHopDen.md')) for key, *_ in MEMBERS}
        module_sections = [
            f'{title}\n\n' + '\n\n'.join(
                f'### {member_info[key][0]} ({member_info[key][1]})\n\n' + strip_member_header(parts[key])
                for key in keys
            )
            for title, keys in MODULES
        ]
        group = read(PARTS[0]) + PAGE_BREAK + '\n\n'.join([read(p) for p in PARTS[1:]] + module_sections)
        build(group, 'Nhom8_BaoCao_DacTa_KiemThuHopDen.docx', lua)

        for key, *_ in MEMBERS:
            build(parts[key], f'{key}_KiemThuHopDen.docx', lua)
            ucs = re.findall(UC_HEAD.pattern, parts[key], re.M)
            print('  UC:', ', '.join(f'1.{u}' for u in ucs))
    finally:
        os.remove(lua)


if __name__ == '__main__':
    main()
