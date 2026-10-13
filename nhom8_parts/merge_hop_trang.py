"""Ghép phần kiểm thử hộp trắng vào báo cáo nhóm (docx → docx).

Chạy:  uv run --no-project --with python-docx --with docxcompose python merge_hop_trang.py

- Nguồn hộp trắng: build/Nhom8_BaoCao_KiemThuHopTrang.docx (build_hop_trang.py).
- Báo cáo đích:   build/Nhom8_65KTPM_KiemThu_copy.docx (ghi đè tại chỗ).
- Phần hộp trắng của UC 1.N chèn ngay sau phần hộp đen của UC 1.N; phần phương pháp
  và quy ước hộp trắng chèn trước "II. ĐẶC TẢ CA SỬ DỤNG".
- Heading: La Mã → H1, phân hệ (… (UC …)) → H2, "1.N. Use Case" → H3,
  "BẢNG CA KIỂM THỬ HỘP ĐEN…", "KIỂM THỬ HỘP TRẮNG…", "a) … h)" → H4.
- Mọi section: A4 dọc; bảng và ảnh co về bề rộng vùng in.
"""
import copy
import os
import re

from docx import Document
from docx.oxml.ns import qn
from docxcompose.composer import Composer

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, 'build', 'Nhom8_BaoCao_KiemThuHopTrang.docx')
DST = os.path.join(HERE, 'build', 'Nhom8_65KTPM_KiemThu_copy.docx')

A4_W, A4_H, MARGIN = 11906, 16838, 1440
TEXT_W = A4_W - 2 * MARGIN                    # twip
TEXT_W_EMU, TEXT_H_EMU = TEXT_W * 635, (A4_H - 2 * MARGIN) * 635

WB_HEAD = re.compile(r'^KIỂM THỬ HỘP TRẮNG - USE CASE 1\.(\d+):')
BB_HEAD = re.compile(r'^BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1\.(\d+):')
UC_HEAD = re.compile(r'^1\.\d+\.\s*Use Case')
MODULE_HEAD = re.compile(r'^\d+(\.\d+)?\.\s.*\(UC')
SUB_HEAD = re.compile(r'^[a-h]\)\s')


def text(el):
    return ''.join(t.text or '' for t in el.iter(qn('w:t'))).strip()


def style(p):
    s = p.find(qn('w:pPr') + '/' + qn('w:pStyle'))
    return s.get(qn('w:val')) if s is not None else None


def is_bold(p):
    r = p.find(qn('w:r'))
    return r is not None and r.find(qn('w:rPr') + '/' + qn('w:b')) is not None


def is_page_break(p):
    return any(b.get(qn('w:type')) == 'page' for b in p.iter(qn('w:br')))


def is_p(el):
    return el.tag == qn('w:p')


def wb_ranges(body):
    """{số UC: (đầu, cuối)} và (đầu, cuối) của phần mở đầu (phương pháp + quy ước thành viên)."""
    kids = list(body)
    heads = [i for i, el in enumerate(kids) if is_p(el) and WB_HEAD.match(text(el))]
    stops = set(heads) | {i for i, el in enumerate(kids) if not is_p(el) and el.tag == qn('w:sectPr')}
    stops |= {i for i, el in enumerate(kids) if is_p(el) and is_page_break(el)}
    ranges = {}
    for h in heads:
        end = min(i for i in stops if i > h)
        ranges[int(WB_HEAD.match(text(kids[h])).group(1))] = (h, end)
    intro = next(i for i, el in enumerate(kids) if is_p(el) and style(el) == 'Heading1')
    return ranges, (intro, heads[-1])


def part_doc(start, end, drop_heads=False):
    """Bản sao của SRC chỉ giữ phần thân [start, end) (bỏ ngắt section và, nếu cần, các khối UC)."""
    doc = Document(SRC)
    body = doc.element.body
    kids = list(body)
    keep = set(range(start, end))
    if drop_heads:  # phần mở đầu: bỏ nội dung UC, giữ phương pháp + quy ước của từng thành viên
        inside = False
        for i in range(start, end):
            el = kids[i]
            if is_p(el) and WB_HEAD.match(text(el)):
                inside = True
            elif is_p(el) and is_page_break(el):
                inside = False
                keep.discard(i)
            if inside:
                keep.discard(i)
    for i, el in enumerate(kids):
        if i not in keep and el.tag != qn('w:sectPr'):
            body.remove(el)
    for sp in body.iter(qn('w:sectPr')):
        if sp.getparent() is not body:
            sp.getparent().remove(sp)
    return doc


def page_break_doc():
    doc = Document(SRC)
    body = doc.element.body
    for el in list(body):
        if el.tag != qn('w:sectPr'):
            body.remove(el)
    p = body.makeelement(qn('w:p'), {})
    r = p.makeelement(qn('w:r'), {})
    br = r.makeelement(qn('w:br'), {qn('w:type'): 'page'})
    r.append(br)
    p.append(r)
    body.insert(0, p)
    return doc


def insert_points(body):
    """{số UC: chỉ số chèn} — ngay trước phần tử mở đầu UC/phân hệ/H1 kế tiếp sau bảng hộp đen."""
    kids = list(body)
    points, cur = {}, None
    for i, el in enumerate(kids):
        t = text(el) if is_p(el) else ''
        boundary = el.tag == qn('w:sectPr') or (is_p(el) and (
            UC_HEAD.match(t) or MODULE_HEAD.match(t) or style(el) == 'Heading1'))
        if boundary and cur is not None:
            points[cur] = i
            cur = None
        m = BB_HEAD.match(t)
        if m:
            cur = int(m.group(1))
    return points


def set_style(p, sid):
    ppr = p.find(qn('w:pPr'))
    if ppr is None:
        ppr = p.makeelement(qn('w:pPr'), {})
        p.insert(0, ppr)
    ps = ppr.find(qn('w:pStyle'))
    if ps is None:
        ps = ppr.makeelement(qn('w:pStyle'), {})
        ppr.insert(0, ps)
    ps.set(qn('w:val'), sid)


def restyle(body):
    started = False
    for p in body.iterchildren(qn('w:p')):
        st, t = style(p), text(p)
        started = started or st == 'Heading1'
        if not started or not t:
            continue
        if st == 'Heading1' or st == 'Heading2':
            continue
        if MODULE_HEAD.match(t) and is_bold(p):
            set_style(p, 'Heading2')
        elif UC_HEAD.match(t) and is_bold(p):
            set_style(p, 'Heading3')
        elif BB_HEAD.match(t) or WB_HEAD.match(t) or (SUB_HEAD.match(t) and is_bold(p)):
            set_style(p, 'Heading4')


def a4_portrait(root):
    for sp in root.iter(qn('w:sectPr')):
        sz, mar = sp.find(qn('w:pgSz')), sp.find(qn('w:pgMar'))
        if sz is not None:
            sz.attrib.clear()
            sz.set(qn('w:w'), str(A4_W))
            sz.set(qn('w:h'), str(A4_H))
        if mar is not None:
            for k in ('top', 'right', 'bottom', 'left'):
                mar.set(qn(f'w:{k}'), str(MARGIN))


def fit_tables(root):
    for tbl in root.iter(qn('w:tbl')):
        grid = tbl.find(qn('w:tblGrid'))
        cols = [] if grid is None else grid.findall(qn('w:gridCol'))
        total = sum(int(c.get(qn('w:w'), 0)) for c in cols)
        avail = TEXT_W if tbl.getparent().tag == qn('w:body') else None
        if not total or avail is None:
            continue
        if len({c.get(qn('w:w')) for c in cols}) == 1:  # cột chia đều (pandoc) → Word tự co theo nội dung
            layout = tbl.find(qn('w:tblPr') + '/' + qn('w:tblLayout'))
            if layout is not None:
                layout.set(qn('w:type'), 'autofit')
        k = avail / total
        for c in cols:
            c.set(qn('w:w'), str(int(int(c.get(qn('w:w'))) * k)))
        for tcw in tbl.iter(qn('w:tcW')):
            if tcw.get(qn('w:type')) == 'dxa':
                tcw.set(qn('w:w'), str(int(int(tcw.get(qn('w:w'))) * k)))
        tw = tbl.find(qn('w:tblPr') + '/' + qn('w:tblW'))
        if tw is not None:
            tw.set(qn('w:type'), 'pct')
            tw.set(qn('w:w'), '5000')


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


def main():
    src_body = Document(SRC).element.body
    ranges, intro = wb_ranges(src_body)

    dst = Document(DST)
    points = insert_points(dst.element.body)
    missing = set(ranges) ^ set(points)
    assert not missing, f'UC không khớp giữa hai báo cáo: {sorted(missing)}'

    kids = list(dst.element.body)
    part2 = next(i for i, el in enumerate(kids) if is_p(el) and style(el) == 'Heading1'
                 and text(el).startswith('II.'))

    composer = Composer(dst)
    # Chèn từ cuối lên đầu để chỉ số phía trước không đổi.
    jobs = [(points[n], [part_doc(*ranges[n]), page_break_doc()]) for n in ranges]
    jobs.append((part2, [part_doc(*intro, drop_heads=True), page_break_doc()]))
    for idx, docs in sorted(jobs, key=lambda j: -j[0]):
        for d in reversed(docs):
            composer.insert(idx, d)

    root = composer.doc.element
    restyle(root.body)
    a4_portrait(root)
    fit_tables(root)
    fit_images(root)

    settings = composer.doc.settings.element
    if settings.find(qn('w:updateFields')) is None:  # Word cập nhật mục lục khi mở
        uf = settings.makeelement(qn('w:updateFields'), {qn('w:val'): 'true'})
        settings.append(uf)
    composer.save(DST)
    print('merged', len(ranges), 'UC →', os.path.relpath(DST, HERE))


if __name__ == '__main__':
    main()
