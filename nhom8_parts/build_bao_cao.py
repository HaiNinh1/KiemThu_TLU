"""Gộp Markdown các phần của từng thành viên thành 4 file Markdown,
rồi ghép cùng 4 file Markdown ngoài (và phần phương pháp chung) thành báo cáo DOCX hoàn chỉnh.

Chạy (trong nhom8_parts/):
  uv run --no-project --with pypandoc --with python-docx --with docxcompose --with pillow python build_bao_cao.py

Đầu ra:
  - <TenThanhVien>.md                         (4 file Markdown đặt ngay trong nhom8_parts/)
  - build/4_BaoCaoHoanChinh/Nhom8_BaoCaoHoanChinh.md
  - build/4_BaoCaoHoanChinh/Nhom8_65KTPM_KiemThu_copy.docx
"""
import argparse
import hashlib
import os
import re
import subprocess
import tempfile

import pypandoc
from docx import Document
from docx.oxml.ns import qn
from docxcompose.composer import Composer

from build import LUA_BR, PAGE_BREAK, REF, read
from build_don_vi import report_part as dv_report_part
from build_hop_trang import DPI, MAX_H_IN, MAX_W_IN, find_mmdc, png_size
from build_tu_dong import report_part as ta_report_part

HERE = os.path.dirname(os.path.abspath(__file__))
MEMBER_MD_OUT = HERE
FULL_MD_OUT = os.path.join(HERE, 'build', '4_BaoCaoHoanChinh', 'Nhom8_BaoCaoHoanChinh.md')
DOCX_OUT = os.path.join(HERE, 'build', '4_BaoCaoHoanChinh', 'Nhom8_65KTPM_KiemThu_copy.docx')
MEDIA = os.path.join(HERE, 'hop_trang', 'media')
COVER = os.path.join(HERE, 'trang_bia_muc_luc.docx')

MEMBERS = [
    ('NguyenHongPhuc', 'Nguyễn Hồng Phúc', '2351170611'),
    ('NguyenHaiNinh', 'Nguyễn Hải Ninh', '2351170609'),
    ('NgoDucNamKhanh', 'Ngô Đức Nam Khánh', '2351060452'),
    ('NgoQuangTung', 'Ngô Quang Tùng', '2351170631'),
]

A4_W, A4_H, MARGIN, MARGIN_RIGHT = 11906, 16838, 1440, 851
TEXT_W_EMU = (A4_W - MARGIN - MARGIN_RIGHT) * 635
TEXT_H_EMU = (A4_H - 2 * MARGIN) * 635
FONT_DIRS = (
    '/mnt/c/Windows/Fonts',
    'C:/Windows/Fonts',
    '/Applications/Microsoft Word.app/Contents/Resources/DFonts',
)

UC_SPLIT = re.compile(r'^\*\*1\.(\d+)\.\s*Use Case:\s*(.+?)\*\*\s*$')
BB_HEAD = re.compile(r'^### (?:BẢNG CA KIỂM THỬ HỘP ĐEN|KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG) - USE CASE 1\.(\d+):')
SPEC_HEAD = re.compile(r'^### ĐẶC TẢ CHỨC NĂNG - USE CASE 1\.(\d+):')
WB_HEAD = re.compile(r'^### KIỂM THỬ HỘP TRẮNG(?: CHO TOÀN BỘ CHỨC NĂNG)? - USE CASE 1\.(\d+):')
UT_HEAD = re.compile(r'^### KIỂM THỬ ĐƠN VỊ - USE CASE 1\.(\d+):')
UT_SUMMARY_HEAD = re.compile(r'^### KIỂM THỬ ĐƠN VỊ - KẾT QUẢ CỦA ')
TA_HEAD = re.compile(r'^### KIỂM THỬ TỰ ĐỘNG - USE CASE 1\.(\d+):')
MERMAID = re.compile(r'```mermaid\n(.*?)```', re.S)
TOC_LEVELS = re.compile(r'(?<=\\o ")[1-9]-[1-9](?=")')


def split_sections(md, pattern, stop_pattern=None):
    """Tách văn bản theo tiêu đề khớp `pattern` (bỏ qua các dòng trong khối mã ```).

    Trả về (preamble, [(match, body), ...], trailing).
    """
    lines = md.split('\n')
    preamble, items, trailing = [], [], []
    cur_match, cur_lines = None, []
    in_fence, in_trailing = False, False

    for line in lines:
        if line.lstrip().startswith('```'):
            in_fence = not in_fence
        if not in_fence:
            if stop_pattern and stop_pattern.match(line):
                if cur_match is not None:
                    items.append((cur_match, '\n'.join(cur_lines).strip()))
                    cur_match, cur_lines = None, []
                in_trailing = True
                continue
            m = pattern.match(line)
            if m and not in_trailing:
                if cur_match is not None:
                    items.append((cur_match, '\n'.join(cur_lines).strip()))
                cur_match, cur_lines = m, []
                continue
        if in_trailing:
            trailing.append(line)
        elif cur_match is None:
            preamble.append(line)
        else:
            cur_lines.append(line)

    if cur_match is not None:
        items.append((cur_match, '\n'.join(cur_lines).strip()))
    return '\n'.join(preamble).strip(), items, '\n'.join(trailing).strip()


def clean_member_preamble(text):
    """Bỏ 3 dòng tiêu đề thành viên/phân hệ/loại kiểm thử và dấu `---` ở đầu phần mở đầu."""
    lines = [
        l for l in text.split('\n')
        if not re.match(r'^\*\*(?:.+? – \d+|Phân hệ:|Kiểm thử |Đặc tả chức năng)', l.strip())
        and l.strip() != '---'
    ]
    return '\n'.join(lines).strip()


def parse_hop_den(key):
    """Trả về [(uc_no, uc_title, spec_body, bb_body)] từ hop_den/<key>_KiemThuHopDen.md."""
    md = read(os.path.join('hop_den', f'{key}_KiemThuHopDen.md'))
    _, uc_items, _ = split_sections(md, UC_SPLIT)
    result = []
    for m, block in uc_items:
        uc_no, uc_title = int(m.group(1)), m.group(2).strip()
        _, parts, _ = split_sections(block, re.compile(r'^### (ĐẶC TẢ|KIỂM THỬ HỘP ĐEN)'))
        assert len(parts) == 2, f'UC 1.{uc_no} trong hop_den/{key} thiếu Đặc tả hoặc Hộp đen'
        spec_lines = [
            l for l in parts[0][1].split('\n')
            if not re.match(r'^\*Phụ trách: .+\*$', l.strip())
        ]
        result.append((uc_no, uc_title, '\n'.join(spec_lines).strip(), parts[1][1].strip()))
    return result


def parse_hop_trang(key):
    md = read(os.path.join('hop_trang', f'{key}_KiemThuHopTrang.md'))
    preamble, items, _ = split_sections(md, WB_HEAD)
    return clean_member_preamble(preamble), {int(m.group(1)): body for m, body in items}


def parse_don_vi(key):
    md = dv_report_part(read(os.path.join('don_vi', f'{key}_KiemThuDonVi.md')))
    preamble, items, summary = split_sections(md, UT_HEAD, stop_pattern=UT_SUMMARY_HEAD)
    # Bỏ dấu `---` ngay trước mục tổng hợp kết quả cuối phần đơn vị.
    uc_map = {int(m.group(1)): re.sub(r'\n+---\s*$', '', body).strip() for m, body in items}
    return clean_member_preamble(preamble), uc_map, summary.strip()


def parse_tu_dong(key):
    md = ta_report_part(read(os.path.join('tu_dong', f'{key}_KiemThuTuDong.md')))
    _, items, _ = split_sections(md, TA_HEAD)
    return {int(m.group(1)): body for m, body in items}


def build_member_markdown(key, full_name, msv):
    """Gộp 4 phần (hộp đen, hộp trắng, đơn vị, tự động) của 1 thành viên thành 1 file Markdown."""
    hd_ucs = parse_hop_den(key)
    wb_pre, wb_map = parse_hop_trang(key)
    ut_pre, ut_map, ut_summary = parse_don_vi(key)
    ta_map = parse_tu_dong(key)

    chunks = [f'## {full_name} ({msv})']

    for idx, (uc_no, uc_title, spec_body, bb_body) in enumerate(hd_ucs):
        assert uc_no in wb_map and uc_no in ut_map and uc_no in ta_map, (
            f'UC 1.{uc_no} của {full_name} thiếu ở một trong các phần hộp trắng/đơn vị/tự động'
        )
        chunks.append(f'### {uc_title} (UC 1.{uc_no})')
        chunks.append(f'#### Đặc tả chức năng\n\n{spec_body}')
        chunks.append(f'#### Kiểm thử hộp đen\n\n{bb_body}')
        wb_body = f'{wb_pre}\n\n{wb_map[uc_no]}' if idx == 0 and wb_pre else wb_map[uc_no]
        chunks.append(f'#### Kiểm thử hộp trắng\n\n{wb_body}')
        ut_body = f'{ut_pre}\n\n{ut_map[uc_no]}' if idx == 0 and ut_pre else ut_map[uc_no]
        chunks.append(f'#### Kiểm thử đơn vị\n\n{ut_body}')
        if idx == len(hd_ucs) - 1 and ut_summary:
            chunks.append(f'##### Tổng hợp kiểm thử đơn vị của thành viên\n\n{ut_summary}')
        chunks.append(f'#### Kiểm thử tự động\n\n{ta_map[uc_no]}')

    return '\n\n'.join(chunks).strip() + '\n'


def number_chapter_two(md):
    """Đánh số tuần tự 1..12 cho UC (###) và 1.1..1.5 cho các phần kiểm thử (####)."""
    out, uc_no, sec_no, in_fence = [], 0, 0, False
    for line in md.split('\n'):
        if line.lstrip().startswith('```'):
            in_fence = not in_fence
        if not in_fence:
            if line.startswith('### '):
                uc_no += 1
                sec_no = 0
                line = f'### {uc_no}. {line[4:]}'
            elif line.startswith('#### '):
                sec_no += 1
                line = f'#### {uc_no}.{sec_no}. {line[5:]}'
        out.append(line)
    return '\n'.join(out)


def build_full_markdown(member_mds):
    """Ghép 4 file Markdown thành viên + 4 file Markdown ngoài (+ tổng hợp tự động Chương III)."""
    cover = read('00_trang_bia.md').strip()
    intro = read('01_gioi_thieu_de_tai.md').strip()
    intro = re.sub(r'^# ', '# I. ', intro, count=1)

    assign = read('02_bang_phan_cong.md').strip()
    assign = re.sub(r'\n+# II\. ĐẶC TẢ VÀ KIỂM THỬ CÁC CHỨC NĂNG\s*$', '', assign)
    assign = re.sub(r'^# Bảng phân công thành viên$', '## 3. Bảng phân công thành viên', assign, flags=re.M)

    ta_all = read(os.path.join('tu_dong', '00_kiem_thu_tu_dong_chung.md'))
    m_sum = re.search(r'^# Tổng hợp kết quả kiểm thử tự động$', ta_all, flags=re.M)
    assert m_sum, 'Thiếu tiêu đề Tổng hợp trong tu_dong/00_kiem_thu_tu_dong_chung.md'
    ta_summary = ta_all[m_sum.start():].strip()
    ta_summary = re.sub(
        r'^# Tổng hợp kết quả kiểm thử tự động$',
        '# III. TỔNG HỢP KẾT QUẢ KIỂM THỬ TỰ ĐỘNG',
        ta_summary,
        flags=re.M,
    )

    chapter_two_parts = ['# II. ĐẶC TẢ VÀ KIỂM THỬ CÁC CHỨC NĂNG']
    for key, *_ in MEMBERS:
        chapter_two_parts.append(member_mds[key].strip())
    chapter_two = number_chapter_two('\n\n'.join(chapter_two_parts))

    closing = read('06_ket_luan_cam_on.md').strip()

    return '\n\n'.join([
        cover,
        intro,
        assign,
        chapter_two,
        ta_summary,
        closing,
    ]) + '\n'


def render_mermaid_cached(md, mmdc=None):
    """Chuyển khối ```mermaid thành ảnh PNG trong hop_trang/media/ nếu đã có sẵn hoặc có mmdc."""
    os.makedirs(MEDIA, exist_ok=True)

    def repl(m):
        code = m.group(1)
        name = hashlib.sha1(code.encode('utf-8')).hexdigest()[:12] + '.png'
        png = os.path.join(MEDIA, name)
        if not os.path.exists(png):
            if not mmdc:
                return m.group(0)
            with tempfile.NamedTemporaryFile('w', suffix='.mmd', delete=False, encoding='utf-8') as f:
                f.write(code)
            try:
                subprocess.run([*mmdc, '-i', f.name, '-o', png, '-s', '2', '-b', 'white', '-q'], check=True)
            finally:
                os.remove(f.name)
        w, h = png_size(png)
        scale = min(MAX_W_IN / (w / DPI), MAX_H_IN / (h / DPI), 1.0)
        return f'![](hop_trang/media/{name}){{width="{w / DPI * scale:.2f}in" height="{h / DPI * scale:.2f}in"}}\n'

    return MERMAID.sub(repl, md)


def insert_chapter_page_breaks(md):
    """Chèn ngắt trang trước các chương `# I.`, `# II.`, `# III.`, `# IV.`."""
    out, in_fence = [], False
    for line in md.split('\n'):
        if line.lstrip().startswith('```'):
            in_fence = not in_fence
        if not in_fence and re.match(r'^# (?:I|II|III|IV)\.\s', line):
            out.append(PAGE_BREAK.strip())
        out.append(line)
    return '\n'.join(out)


def a4_portrait(root):
    for sp in root.iter(qn('w:sectPr')):
        sz, mar = sp.find(qn('w:pgSz')), sp.find(qn('w:pgMar'))
        if sz is not None:
            sz.attrib.clear()
            sz.set(qn('w:w'), str(A4_W))
            sz.set(qn('w:h'), str(A4_H))
        if mar is not None:
            for k in ('top', 'bottom', 'left'):
                mar.set(qn(f'w:{k}'), str(MARGIN))
            mar.set(qn('w:right'), str(MARGIN_RIGHT))


def fit_images(root):
    wp = '{http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing}'
    a = '{http://schemas.openxmlformats.org/drawingml/2006/main}'
    for ext in root.iter(wp + 'extent'):
        cx, cy = int(ext.get('cx')), int(ext.get('cy'))
        k = min(TEXT_W_EMU / cx, TEXT_H_EMU / cy, 1.0)
        if k >= 1.0:
            continue
        ext.set('cx', str(int(cx * k)))
        ext.set('cy', str(int(cy * k)))
        for x in ext.getparent().iter(a + 'ext'):
            if x.get('cx') == str(cx):
                x.set('cx', str(int(cx * k)))
                x.set('cy', str(int(cy * k)))


def update_toc(doc):
    for instr in doc.element.iter(qn('w:instrText')):
        if instr.text and instr.text.lstrip().startswith('TOC '):
            instr.text = TOC_LEVELS.sub('1-5', instr.text)
    settings = doc.settings.element
    update = settings.find(qn('w:updateFields'))
    if update is None:
        update = settings.makeelement(qn('w:updateFields'), {})
        settings.append(update)
    update.set(qn('w:val'), 'true')


def build_docx(full_md, out_path, render_missing_mermaid=False):
    mmdc = find_mmdc() if render_missing_mermaid else None
    md_for_docx = insert_chapter_page_breaks(render_mermaid_cached(full_md, mmdc=mmdc))

    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with tempfile.NamedTemporaryFile('w', suffix='.lua', delete=False, encoding='utf-8') as f:
        f.write(LUA_BR)
        lua = f.name
    try:
        pypandoc.convert_text(
            md_for_docx,
            'docx',
            format='markdown+lists_without_preceding_blankline',
            outputfile=out_path,
            extra_args=[f'--reference-doc={REF}', f'--lua-filter={lua}', f'--resource-path={HERE}'],
        )
    finally:
        os.remove(lua)

    doc = Document(out_path)
    if os.path.exists(COVER):
        body = doc.element.body
        for el in list(body):
            s = el.find(qn('w:pPr') + '/' + qn('w:pStyle')) if el.tag == qn('w:p') else None
            if s is not None and s.get(qn('w:val')) == 'Heading1':
                break
            if el.tag != qn('w:sectPr'):
                body.remove(el)
        composer = Composer(doc)
        cover = Document(COVER)
        vml = '{urn:schemas-microsoft-com:vml}imagedata'
        for img in list(cover.element.body.iter(vml)):
            if img.get(qn('r:id')) is None:
                img.getparent().remove(img)
        composer.insert(0, cover)
        doc = composer.doc

    root = doc.element
    a4_portrait(root)
    fit_images(root)
    if any(os.path.isdir(d) for d in FONT_DIRS):
        from merge_hop_trang import fit_code, fit_tables
        fit_tables(root)
        fit_code(root)
    else:
        print('! Bỏ qua fit_tables/fit_code vì không tìm thấy thư mục font Windows/macOS.')

    update_toc(doc)
    doc.save(out_path)
    print('built', os.path.relpath(out_path, HERE))


def main():
    parser = argparse.ArgumentParser(description='Gộp Markdown từng thành viên và build báo cáo DOCX hoàn chỉnh.')
    parser.add_argument('--md-only', action='store_true', help='Chỉ tạo 4 file Markdown thành viên + Markdown tổng hợp.')
    parser.add_argument('--render-mermaid', action='store_true', help='Gọi mmdc nếu có khối Mermaid chưa có PNG cache.')
    parser.add_argument('--out', default=DOCX_OUT, help='Đường dẫn file DOCX đầu ra.')
    args = parser.parse_args()

    os.makedirs(MEMBER_MD_OUT, exist_ok=True)
    member_mds = {}
    for key, full_name, msv in MEMBERS:
        md = build_member_markdown(key, full_name, msv)
        member_mds[key] = md
        out_md = os.path.join(MEMBER_MD_OUT, f'{key}.md')
        with open(out_md, 'w', encoding='utf-8', newline='\n') as f:
            f.write(md)
        print('built', os.path.relpath(out_md, HERE))

    full_md = build_full_markdown(member_mds)
    os.makedirs(os.path.dirname(FULL_MD_OUT), exist_ok=True)
    with open(FULL_MD_OUT, 'w', encoding='utf-8', newline='\n') as f:
        f.write(full_md)
    print('built', os.path.relpath(FULL_MD_OUT, HERE))

    if not args.md_only:
        build_docx(full_md, args.out, render_missing_mermaid=args.render_mermaid)


if __name__ == '__main__':
    main()
