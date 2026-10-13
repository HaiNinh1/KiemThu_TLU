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
OUT = os.path.join(HERE, 'build')
REF = os.path.join(HERE, '..', 'my-style.docx')
PARTS = ['00_trang_bia.md', '01_gioi_thieu_de_tai.md', '02_bang_phan_cong.md']
UC_FILES = ['03_quan_ly_nguoi_dung_UC1_1_to_1_12.md', '04_quan_ly_danh_muc_UC1_13_to_1_24.md',
            '05_quan_ly_hop_dong_ho_so_UC1_25_to_1_37.md', '06_quan_ly_dieu_chuyen_danh_gia_UC1_38_to_1_50.md']
MEMBERS = [
    ('NguyenHongPhuc', 'Nguyễn Hồng Phúc', '2351170611', 'Xác thực, Phân quyền & Cấu hình Lương'),
    ('NgoQuangTung', 'Ngô Quang Tùng', '2351170631', 'Hồ sơ Nhân sự & Thôi việc'),
    ('NguyenHaiNinh', 'Nguyễn Hải Ninh', '2351170609', 'Cơ cấu Tổ chức, Bổ nhiệm & Bãi nhiệm'),
    ('NgoDucNamKhanh', 'Ngô Đức Nam Khánh', '2351060452', 'Hợp đồng Lao động & Khen thưởng - Kỷ luật'),
]

UC_HEAD = re.compile(r'^(?:\*\*|### )1\.(\d+)\. Use Case')
# Trang dọc: tiêu đề UC/phân hệ, đầu phần hộp trắng, mục f) trở đi của hộp trắng.
SPEC_HEAD = re.compile(r'^(?:(?:\*\*|### )1\.\d+\. |### KIỂM THỬ HỘP TRẮNG|\*\*[f-z]\) )')
# Trang ngang: bảng ca kiểm thử hộp đen và hộp trắng.
TEST_HEAD = re.compile(r'^(?:### BẢNG CA KIỂM THỬ|\*\*e\) Bảng ca kiểm thử)')
WB_HEAD = re.compile(r'^### KIỂM THỬ HỘP TRẮNG - USE CASE 1\.(\d+):')
WB_FILES = [f'hop_trang/{m[0]}_KiemThuHopTrang.md' for m in MEMBERS]
PORTRAIT = ('<w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" '
            'w:left="1440" w:header="720" w:footer="720" w:gutter="0"/>')
LANDSCAPE = ('<w:pgSz w:w="15840" w:h="12240" w:orient="landscape"/><w:pgMar w:top="1134" w:right="1134" '
             'w:bottom="1134" w:left="1134" w:header="720" w:footer="720" w:gutter="0"/>')
LUA_BR = 'function RawInline(el) if el.format == "html" and el.text:match("^<br%s*/?>$") then return pandoc.LineBreak() end end\n'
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


def uc_blocks():
    """Trả về [(số UC, người phụ trách, markdown của UC gồm đặc tả + ca kiểm thử)]."""
    blocks = []
    for name in UC_FILES:
        cur = None
        for line in read(name).split('\n'):
            m = UC_HEAD.match(line)
            if m:
                cur = [int(m.group(1)), None, []]
                blocks.append(cur)
            if cur is None:
                continue
            owner = re.match(r'^\*Phụ trách: (.+?) \(', line)
            if owner:
                cur[1] = owner.group(1)
            cur[2].append(line)
    return [(n, who, '\n'.join(lines)) for n, who, lines in blocks]


def wb_parts():
    """Trả về (phần mở đầu của từng thành viên, {số UC: markdown kiểm thử hộp trắng của UC})."""
    heads, sections = [], {}
    for name in WB_FILES:
        cur = None
        for line in read(name).split('\n'):
            m = WB_HEAD.match(line)
            if m:
                cur = sections.setdefault(int(m.group(1)), [])
            (heads if cur is None else cur).append(line)
        heads.append(PAGE_BREAK)
    strip = lambda lines: '\n'.join(lines).strip().removesuffix('---').strip()
    return '\n'.join(heads), {n: strip(lines) for n, lines in sections.items()}


def with_white_box(md, wb):
    """Chèn phần hộp trắng của mỗi UC ngay sau phần hộp đen của UC đó."""
    out, cur = [], None
    for line in md.split('\n') + [None]:
        m = UC_HEAD.match(line) if line is not None else True
        if m and cur in wb:
            out += ['', wb.pop(cur), '']
        if line is None:
            break
        if m:
            cur = int(m.group(1))
        out.append(line)
    return '\n'.join(out)


def build(md, out_name, lua, mmdc=None):
    if mmdc:
        from build_hop_trang import render_mermaid
        md = render_mermaid(md, mmdc)
    md, ends_landscape = add_section_breaks(md)
    out = os.path.join(OUT, out_name)
    pypandoc.convert_text(md, 'docx', format='markdown', outputfile=out,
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
        from build_hop_trang import find_mmdc
        wb_heads, wb = wb_parts()
        group = (read(PARTS[0]) + PAGE_BREAK + '\n\n'.join(read(p) for p in PARTS[1:])
                 + PAGE_BREAK + read('hop_trang/00_phan_cong_hop_trang.md') + PAGE_BREAK + wb_heads
                 + with_white_box('\n\n'.join(read(p) for p in UC_FILES), wb))
        assert not wb, f'UC hộp trắng không có phần hộp đen: {sorted(wb)}'
        build(group, 'Nhom8_BaoCao_KiemThu.docx', lua, find_mmdc())

        blocks = uc_blocks()
        for file_name, full_name, msv, module in MEMBERS:
            mine = sorted((b for b in blocks if b[1] == full_name), key=lambda b: b[0])
            head = (f'**{full_name} – {msv}**\n\n**Phân hệ: {module}**\n\n'
                    f'**Đặc tả chức năng và ca kiểm thử hộp đen**\n\n')
            build(head + '\n\n'.join(b[2] for b in mine), f'{file_name}_KiemThuHopDen.docx', lua)
            print('  UC:', ', '.join(f'1.{b[0]}' for b in mine))
    finally:
        os.remove(lua)


if __name__ == '__main__':
    main()
