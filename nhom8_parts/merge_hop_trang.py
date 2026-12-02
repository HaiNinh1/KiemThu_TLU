"""Ghép phần kiểm thử hộp trắng vào báo cáo nhóm (docx → docx).

Chạy:  uv run --no-project --with pypandoc --with python-docx --with docxcompose --with pillow python merge_hop_trang.py

- Nguồn hộp trắng: build/2_HopTrang/Nhom8_BaoCao_KiemThuHopTrang.docx (build_hop_trang.py).
- Nền hộp đen:    build/1_HopDen/Nhom8_BaoCao_DacTa_KiemThuHopDen.docx (build.py).
- Báo cáo đích:   build/4_BaoCaoHoanChinh/Nhom8_65KTPM_KiemThu_copy.docx (tạo lại mỗi lần chạy).
  Thứ tự build: python build.py → python build_hop_trang.py → python build_don_vi.py → merge_hop_trang.py.
- Bìa và mục lục lấy từ trang_bia_muc_luc.docx (sửa bìa/mục lục thì sửa file đó trong Word).
- Phần hộp trắng của UC 1.N chèn ngay sau phần hộp đen của UC 1.N; phần phương pháp
  và quy ước hộp trắng chèn trước "II. ĐẶC TẢ CA SỬ DỤNG".
- Nguồn kiểm thử đơn vị: build/3_KiemThuDonVi/Nhom8_BaoCao_KiemThuDonVi.docx (build_don_vi.py). Phần kiểm thử đơn vị của
  UC 1.N chèn ngay sau phần hộp trắng của UC 1.N (phần tổng hợp của thành viên đi theo UC cuối của người đó);
  lý thuyết, hướng dẫn công cụ và phần dùng chung của thành viên chèn sau phần phương pháp hộp trắng.
- Nguồn kiểm thử tự động (tùy chọn): build/5_KiemThuTuDong/Nhom8_BaoCao_KiemThuTuDong.docx (build_tu_dong.py), chèn sau
  phần kiểm thử đơn vị của từng UC. Đưa phương pháp chung ngắn vào trước Phần II, tổng hợp kết quả vào Phần III;
  hướng dẫn kỹ thuật chi tiết giữ trong tài liệu kiểm thử tự động riêng.
- Phần IV và V (kết luận và lời cảm ơn) lấy từ 06_ket_luan_cam_on.md.
- Heading: chương → H1, phân hệ → H2, thành viên → H3, chức năng → H4, các phần kiểm thử → H5.
  Đánh số phân hệ và chức năng theo thứ tự trình bày; giữ mã UC gốc để đối chiếu bảng ca và kịch bản.
- Mọi section: A4 dọc; ảnh co về bề rộng vùng in; cột bảng chia theo nội dung, không tách từ;
  comment đánh số trong khối mã nằm cùng dòng với lệnh.
"""
import copy
import os
import re
import subprocess
import zipfile
from tempfile import TemporaryDirectory

import pypandoc
from docx import Document
from docx.oxml.ns import qn
from docxcompose.composer import Composer

from build import REF

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, 'build', '2_HopTrang', 'Nhom8_BaoCao_KiemThuHopTrang.docx')
BASE = os.path.join(HERE, 'build', '1_HopDen', 'Nhom8_BaoCao_DacTa_KiemThuHopDen.docx')
COVER = os.path.join(HERE, 'trang_bia_muc_luc.docx')  # bìa + mục lục chỉnh tay trong Word
CLOSING_MD = os.path.join(HERE, '06_ket_luan_cam_on.md')
UT_SRC = os.path.join(HERE, 'build', '3_KiemThuDonVi', 'Nhom8_BaoCao_KiemThuDonVi.docx')
TA_SRC = os.path.join(HERE, 'build', '5_KiemThuTuDong', 'Nhom8_BaoCao_KiemThuTuDong.docx')  # tùy chọn
DST = os.path.join(HERE, 'build', '4_BaoCaoHoanChinh', 'Nhom8_65KTPM_KiemThu_copy.docx')

A4_W, A4_H, MARGIN = 11906, 16838, 1440
MARGIN_RIGHT = 851                             # lề phải 1,5 cm (trái/trên/dưới 2,54 cm) để bảng rộng hơn
TEXT_W = A4_W - MARGIN - MARGIN_RIGHT          # twip
TEXT_W_EMU, TEXT_H_EMU = TEXT_W * 635, (A4_H - 2 * MARGIN) * 635

# Bảng ca kiểm thử: tỉ lệ cột cố định (theo lượng chữ thường gặp của từng cột) để mọi bảng cùng loại
# trông giống nhau; cột nào có từ dài hơn phần được chia thì giữ đủ từ đó, phần còn lại chia lại theo tỉ lệ.
# (chữ đầu của 2 ô tiêu đề đầu, tỉ lệ cột, cỡ chữ tối đa)
TABLE_PRESETS = [
    (('Mã Test Case', 'Tên ca kiểm thử'), [10, 15, 13, 19, 22, 21], 11),  # hộp đen
    (('Mã ca', 'Ca hộp trắng'), [9, 12, 22, 21, 27, 9], None),            # hộp trắng / đơn vị
    (('Mã ca', 'Ca hộp trắng', 'Dữ liệu lấy'), [8, 10, 10, 20, 19, 25, 8], None),  # đơn vị, có cột dữ liệu hộp đen
]

WB_HEAD = re.compile(r'^KIỂM THỬ HỘP TRẮNG(?: CHO TOÀN BỘ CHỨC NĂNG)? - USE CASE 1\.(\d+):')
UT_SUMMARY_HEAD = re.compile(r'^KIỂM THỬ ĐƠN VỊ - KẾT QUẢ CỦA ')
UT_UC_HEAD = re.compile(r'^KIỂM THỬ ĐƠN VỊ - USE CASE 1\.(\d+):')
TA_UC_HEAD = re.compile(r'^KIỂM THỬ TỰ ĐỘNG - USE CASE 1\.(\d+):')
TA_METHOD = 'Phương pháp kiểm thử tự động chung'
TA_GUIDE = 'Hướng dẫn kỹ thuật kiểm thử tự động'
TA_SUMMARY = 'Tổng hợp kết quả kiểm thử tự động'
BB_HEAD = re.compile(r'^(?:BẢNG CA KIỂM THỬ HỘP ĐEN|KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG) - USE CASE 1\.(\d+):')
SPEC_HEAD = re.compile(r'^ĐẶC TẢ CHỨC NĂNG - USE CASE 1\.(\d+):')
UC_HEAD = re.compile(r'^(1\.\d+)\.\s*Use Case:\s*')
MODULE_HEAD = re.compile(r'^\d+(?:\.\d+)?\.\s+(?=.*\(UC)')
TOC_LEVELS = re.compile(r'(?<=\\o ")[1-9]-[1-9](?=")')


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


def wb_ranges(body, head=WB_HEAD):
    """{số UC: (đầu, cuối)} và (đầu, cuối) của phần mở đầu (phương pháp + quy ước thành viên).
    Phần sau UC cuối của mỗi thành viên (tổng hợp) thuộc khối của UC đó."""
    kids = list(body)
    heads = [i for i, el in enumerate(kids) if is_p(el) and head.match(text(el))]
    stops = set(heads) | {i for i, el in enumerate(kids) if not is_p(el) and el.tag == qn('w:sectPr')}
    stops |= {i for i, el in enumerate(kids) if is_p(el) and is_page_break(el)}
    ranges = {}
    for h in heads:
        end = min(i for i in stops if i > h)
        ranges[int(head.match(text(kids[h])).group(1))] = (h, end)
    intro = next(i for i, el in enumerate(kids) if is_p(el) and style(el) == 'Heading1')
    return ranges, (intro, heads[-1])


def automation_shared_ranges(body):
    """Các khối phương pháp và tổng hợp; không lấy hướng dẫn kỹ thuật hay tiêu đề thành viên."""
    kids = list(body)
    headings = {text(el): i for i, el in enumerate(kids) if is_p(el) and style(el) == 'Heading1'}
    try:
        method, guide, summary = (headings[title] for title in (TA_METHOD, TA_GUIDE, TA_SUMMARY))
    except KeyError as exc:
        raise ValueError('Thiếu mục kiểm thử tự động. Hãy chạy lại build_tu_dong.py trước khi ghép.') from exc
    end = next(i for i in range(summary + 1, len(kids)) if is_page_break(kids[i]))
    # Pandoc có thể đặt dấu trang ở ngoài đoạn tiêu đề. Không mang dấu trang lẻ sang báo cáo ghép.
    bookmarks = {qn('w:bookmarkStart'), qn('w:bookmarkEnd')}
    while kids[guide - 1].tag in bookmarks:
        guide -= 1
    return (method, guide), (summary, end)


def part_doc(start, end, drop_heads=False, src=SRC, head=WB_HEAD):
    """Bản sao của src chỉ giữ phần thân [start, end) (bỏ ngắt section và, nếu cần, các khối UC)."""
    doc = Document(src)
    body = doc.element.body
    kids = list(body)
    keep = set(range(start, end))
    if drop_heads:  # phần mở đầu: bỏ nội dung UC, giữ phương pháp + quy ước của từng thành viên
        inside = False
        for i in range(start, end):
            el = kids[i]
            if is_p(el) and head.match(text(el)):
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


OWNER_LINE = re.compile(r'^Phụ trách:\s*(.+)$')


def owner_headings(body):
    """Bỏ dòng "Phụ trách: …" dưới từng bảng hộp đen; thay bằng một heading "Tên (MSSV)"
    đặt trước UC đầu tiên của mỗi thành viên (giống bản chỉnh tay của nhóm)."""
    uc_head, last_owner = None, None
    for el in list(body):
        if not is_p(el):
            continue
        t = text(el)
        if UC_HEAD.match(t):
            uc_head = el
            continue
        m = OWNER_LINE.match(t)
        if not m:
            continue
        body.remove(el)
        owner = m.group(1).strip()
        if owner == last_owner or uc_head is None:
            continue
        last_owner = owner
        h = copy.deepcopy(uc_head)
        runs = h.findall(qn('w:r'))
        for r in runs[1:]:
            h.remove(r)
        for t_el in runs[0].findall(qn('w:t'))[1:]:
            runs[0].remove(t_el)
        runs[0].find(qn('w:t')).text = owner
        set_style(h, 'Heading3')
        uc_head.addprevious(h)


def insert_points(body):
    """{số UC: chỉ số chèn} — ngay trước phần tử mở đầu UC/phân hệ/H1 kế tiếp sau bảng hộp đen."""
    kids = list(body)
    points, cur = {}, None
    for i, el in enumerate(kids):
        t = text(el) if is_p(el) else ''
        boundary = el.tag == qn('w:sectPr') or (is_p(el) and (
            UC_HEAD.match(t) or MODULE_HEAD.match(t) or style(el) in ('Heading1', 'Heading3')))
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


def set_heading_text(p, value):
    """Đổi nhãn tiêu đề dạng chữ thuần, giữ định dạng của run đầu."""
    first, *rest = p.iter(qn('w:t'))
    first.text = value
    for node in rest:
        node.text = ''


def restyle(body):
    """Đổi nhãn của bản nộp sau khi ghép theo mã UC gốc."""
    intro_title = 'GIỚI THIỆU ĐỀ TÀI VÀ CÁC CHỨC NĂNG HỆ THỐNG'
    methods = {
        'Bảng phân công thành viên': '3. Bảng phân công thành viên',
        'Kiểm thử hộp trắng – Bảng phân công và phương pháp': '4. Phương pháp kiểm thử hộp trắng',
        'Kiểm thử đơn vị – Lý thuyết, công cụ và phân công': '5. Phương pháp kiểm thử đơn vị',
        TA_METHOD: '6. Phương pháp kiểm thử tự động',
    }
    sections = (
        (SPEC_HEAD, 'Đặc tả chức năng'),
        (BB_HEAD, 'Kiểm thử hộp đen'),
        (WB_HEAD, 'Kiểm thử hộp trắng'),
        (UT_UC_HEAD, 'Kiểm thử đơn vị'),
        (TA_UC_HEAD, 'Kiểm thử tự động'),
    )
    chapter = ''
    in_unit_method = False
    module_no = uc_no = 0
    for p in body.iterchildren(qn('w:p')):
        st, t = style(p), text(p)
        if st == 'Heading1':
            in_unit_method = t == 'Kiểm thử đơn vị – Lý thuyết, công cụ và phân công'
            if t == intro_title:
                chapter = 'I'
                set_heading_text(p, f'I. {t}')
            elif chapter == 'I' and t in methods:
                set_heading_text(p, methods[t])
                set_style(p, 'Heading2')
            elif t.startswith('II. ĐẶC TẢ'):
                chapter = 'II'
            elif t == TA_SUMMARY:
                chapter = 'III'
                set_heading_text(p, 'III. TỔNG HỢP KẾT QUẢ KIỂM THỬ TỰ ĐỘNG')
            continue
        if chapter == 'I' and in_unit_method and st == 'Heading2':
            set_heading_text(p, '5.' + t)
            set_style(p, 'Heading3')
        if chapter != 'II' or not t:
            continue
        module = MODULE_HEAD.match(t)
        uc = UC_HEAD.match(t)
        if module and is_bold(p):
            title = t[module.end():].replace('1.1–.12', '1.1–1.12').replace('1.25– 1.37', '1.25–1.37')
            set_heading_text(p, f'{chr(ord("A") + module_no)}. {title}')
            module_no += 1
            set_style(p, 'Heading2')
        elif uc and is_bold(p):
            uc_no += 1
            set_heading_text(p, f'{uc_no}. {t[uc.end():]} (UC {uc[1]})')
            set_style(p, 'Heading4')
        elif UT_SUMMARY_HEAD.match(t):
            set_heading_text(p, 'Tổng hợp kiểm thử đơn vị của thành viên')
            set_style(p, 'Heading6')
        else:
            for n, (pattern, label) in enumerate(sections, 1):
                if pattern.match(t):
                    set_heading_text(p, f'{uc_no}.{n}. {label}')
                    set_style(p, 'Heading5')
                    break


def update_toc(doc):
    """Mở rộng mục lục Word để hiển thị phân hệ, thành viên, UC và các phần kiểm thử."""
    for instr in doc.element.iter(qn('w:instrText')):
        if instr.text and instr.text.lstrip().startswith('TOC '):
            instr.text = TOC_LEVELS.sub('1-5', instr.text)
    settings = doc.settings.element
    update = settings.find(qn('w:updateFields'))
    if update is None:
        update = settings.makeelement(qn('w:updateFields'), {})
        settings.append(update)
    update.set(qn('w:val'), 'true')


def add_page_numbers(doc):
    """Số trang (trường PAGE) căn giữa chân trang; trang bìa (trang đầu) không hiện số.
    Các section sau không có footerReference riêng nên kế thừa chân trang của section đầu."""
    sec = doc.sections[0]
    sec.different_first_page_header_footer = True
    p = sec.footer.paragraphs[0]
    ppr = p._p.get_or_add_pPr()
    jc = ppr.makeelement(qn('w:jc'), {qn('w:val'): 'center'})
    ppr.append(jc)
    for kind, value in (('begin', None), ('instr', ' PAGE '), ('separate', None), ('text', '1'), ('end', None)):
        r = p._p.makeelement(qn('w:r'), {})
        if kind == 'instr':
            c = r.makeelement(qn('w:instrText'), {'{http://www.w3.org/XML/1998/namespace}space': 'preserve'})
            c.text = value
        elif kind == 'text':
            c = r.makeelement(qn('w:t'), {})
            c.text = value
        else:
            c = r.makeelement(qn('w:fldChar'), {qn('w:fldCharType'): kind})
        r.append(c)
        p._p.append(r)
    for s in doc.sections[1:]:
        s.footer.is_linked_to_previous = True
        s.different_first_page_header_footer = False


def word_refresh(path):
    """Nhờ Microsoft Word (nếu có trên máy) dàn trang, cập nhật mục lục và mọi trường rồi lưu,
    để tệp mở ra đã có số trang trong mục lục. Thành công thì bỏ w:updateFields để Word không hỏi lại."""
    ps = r'''
$ErrorActionPreference = 'Stop'
$w = New-Object -ComObject Word.Application
$w.Visible = $false; $w.DisplayAlerts = 0
try {
  $d = $w.Documents.Open($env:DOCX_PATH, $false, $false, $false)
  foreach ($t in $d.TablesOfContents) { $t.Update() }
  $d.Fields.Update() | Out-Null
  foreach ($t in $d.TablesOfContents) { $t.UpdatePageNumbers() }
  $d.Save(); $d.Close()
} finally { $w.Quit() }
'''
    env = dict(os.environ, DOCX_PATH=os.path.abspath(path))
    try:
        res = subprocess.run(['powershell', '-NoProfile', '-NonInteractive', '-Command', ps],
                             env=env, capture_output=True, text=True, timeout=900)
    except (OSError, subprocess.TimeoutExpired) as e:
        print('Word refresh skipped:', e)
        return False
    if res.returncode != 0:
        print('Word refresh failed (mục lục sẽ cập nhật khi mở tệp):', res.stderr.strip()[:300])
        return False
    tmp = path + '.tmp'
    with zipfile.ZipFile(path) as zin, zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED) as zout:
        for item in zin.infolist():
            data = zin.read(item.filename)
            if item.filename == 'word/settings.xml':
                data = re.sub(rb'<w:updateFields[^>]*/>', b'', data)
            zout.writestr(item, data)
    os.replace(tmp, path)
    return True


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


FONT_DIR = next((d for d in ('/mnt/c/Windows/Fonts', 'C:/Windows/Fonts', '/Applications/Microsoft Word.app/Contents/Resources/DFonts') if os.path.isdir(d)), None)  # font thật để đo chữ (WSL / Windows / macOS có Word)
PT = 13                                        # cỡ chữ Normal
FONTS = {(False, False): ('times.ttf', PT), (True, False): ('timesbd.ttf', PT),     # (đậm, mã nguồn)
         (False, True): ('consola.ttf', 11), (True, True): ('consolab.ttf', 11)}  # VerbatimChar: Consolas 11
CELL_PAD = 2 * 108 + 60                        # lề trái/phải mặc định của ô + dư an toàn (twip)
TBLPR_ORDER = ['tblStyle', 'tblpPr', 'tblOverlap', 'bidiVisual', 'tblStyleRowBandSize', 'tblStyleColBandSize',
               'tblW', 'jc', 'tblCellSpacing', 'tblInd', 'tblBorders', 'shd', 'tblLayout', 'tblCellMar',
               'tblLook', 'tblCaption', 'tblDescription']
_fonts, _chars = {}, {}


def char_w(ch, bold, mono):
    """Bề rộng một ký tự (twip)."""
    key = (ch, bold, mono)
    if key not in _chars:
        name, pt = FONTS[bold, mono]
        if FONT_DIR is None:
            _chars[key] = 0 if ch == ZWSP else pt * 11
            return _chars[key]
        from PIL import ImageFont
        if name not in _fonts:
            _fonts[name] = ImageFont.truetype(os.path.join(FONT_DIR, name), 1000)
        _chars[key] = 0 if ch == ZWSP else _fonts[name].getlength(ch) / 1000 * pt * 20
    return _chars[key]


def is_mono(r):
    rs = r.find(qn('w:rPr') + '/' + qn('w:rStyle'))
    return rs is not None and rs.get(qn('w:val')) == 'VerbatimChar'


ZWSP = '\u200b'
BREAK_AFTER = re.compile(r'([./?&=(,_])')     # chỗ được ngắt trong chuỗi mã/URL dài
WORD_CAP = TEXT_W * 0.35                       # từ dài hơn mức này (chỉ có ở mã nguồn) để Word tự ngắt


def soft_breaks(tc, bold):
    """Chèn zero-width space vào token mã nguồn quá dài để Word ngắt ở '.', '/', '_'… thay vì giữa chữ."""
    for r in tc.iter(qn('w:r')):
        mono = is_mono(r)
        for t in r.iterchildren(qn('w:t')):
            if t.text:
                t.text = ' '.join(
                    BREAK_AFTER.sub('\\1' + ZWSP, w) if sum(char_w(c, bold, mono) for c in w) > WORD_CAP else w
                    for w in t.text.replace(ZWSP, '').split(' '))


def cell_need(tc, bold, pt=PT):
    """(bề rộng từ dài nhất, bề rộng dòng dài nhất, tổng bề rộng chữ) của một ô, từ/dòng đã cộng lề ô.
    `pt`: cỡ chữ thường của ô (chữ mã nguồn giữ cỡ riêng)."""
    words, lines = [0], [0]
    for p in tc.iter(qn('w:p')):
        line = word = 0
        for r in p.iter(qn('w:r')):
            mono = is_mono(r)
            k = 1 if mono else pt / PT
            for el in r:
                chars = el.text or '' if el.tag == qn('w:t') else ' ' if el.tag in (
                    qn('w:br'), qn('w:cr'), qn('w:tab')) else ''
                for c in chars:
                    w = char_w(c, bold, mono) * k
                    line += w
                    if c.isspace() or c == ZWSP:  # Word ngắt ở khoảng trắng, zero-width space, sau '-'
                        words.append(min(word, WORD_CAP))
                        word = 0
                    else:
                        word += w
                        if c == '-':
                            words.append(min(word, WORD_CAP))
                            word = 0
        words.append(min(word, WORD_CAP))
        lines.append(line)
    return max(words) + CELL_PAD, max(lines) + CELL_PAD, sum(lines)


RPR_AFTER_SZ = {'szCs', 'highlight', 'u', 'effect', 'bdr', 'shd', 'fitText', 'vertAlign', 'rtl', 'cs', 'em',
                'lang', 'eastAsianLayout', 'specVanish', 'oMath'}


def set_sz(r, pt):
    rpr = r.find(qn('w:rPr'))
    if rpr is None:
        rpr = r.makeelement(qn('w:rPr'), {})
        r.insert(0, rpr)
    for tag in ('sz', 'szCs'):
        el = rpr.find(qn('w:' + tag))
        if el is None:  # chèn đúng thứ tự schema của rPr
            el = rpr.makeelement(qn('w:' + tag), {})
            later = RPR_AFTER_SZ - ({'szCs'} if tag == 'szCs' else set())
            nxt = next((c for c in rpr if c.tag.split('}')[1] in later), None)
            rpr.insert(rpr.index(nxt) if nxt is not None else len(rpr), el)
        el.set(qn('w:val'), str(int(pt * 2)))


def table_preset(tbl, n):
    """(tỉ lệ cột, cỡ chữ tối đa) nếu bảng là bảng ca kiểm thử đã biết, ngược lại None."""
    tr = tbl.find(qn('w:tr'))
    head = [''.join(t.text or '' for t in tc.iter(qn('w:t'))).strip() for tc in tr.iterchildren(qn('w:tc'))]
    for prefixes, ratio, pt in TABLE_PRESETS:
        if len(ratio) == n == len(head) and all(h.startswith(p) for h, p in zip(head, prefixes)):
            return ratio, pt
    return None


def fit_tables(root):
    """Cột theo nội dung: mỗi cột ≥ từ dài nhất (không tách từ), phần dư chia theo độ dài nội dung."""
    for tbl in root.iter(qn('w:tbl')):
        grid = tbl.find(qn('w:tblGrid'))
        cols = [] if grid is None else grid.findall(qn('w:gridCol'))
        if not cols or tbl.getparent().tag != qn('w:body'):
            continue
        n = len(cols)
        lo, hi, ink = [CELL_PAD] * n, [CELL_PAD] * n, [0] * n
        preset = table_preset(tbl, n)
        tpt = preset[1] if preset and preset[1] and preset[1] < PT else PT  # cỡ chữ thường của bảng
        for ri, tr in enumerate(tbl.iterchildren(qn('w:tr'))):
            ci = 0
            for tc in tr.iterchildren(qn('w:tc')):
                span = tc.find(qn('w:tcPr') + '/' + qn('w:gridSpan'))
                span = int(span.get(qn('w:val'))) if span is not None else 1
                if span == 1 and ci < n:
                    soft_breaks(tc, ri == 0)
                    w, l, a = cell_need(tc, ri == 0, tpt)
                    lo[ci], hi[ci], ink[ci] = max(lo[ci], w), max(hi[ci], l), ink[ci] + a
                ci += span
        if tpt != PT:  # bảng ca kiểm thử nhiều cột: chữ thường nhỏ hơn thân bài, chữ mã nguồn giữ cỡ riêng
            for r in tbl.iter(qn('w:r')):
                if not is_mono(r):
                    set_sz(r, tpt)
        if sum(lo) > TEXT_W:  # không đủ chỗ cho mọi từ → giảm cỡ chữ riêng bảng này
            k = (TEXT_W - n * CELL_PAD) / (sum(lo) - n * CELL_PAD)
            pt = max(int(tpt * k * 2) / 2, 10)
            for r in tbl.iter(qn('w:r')):
                set_sz(r, pt)
            lo = [(x - CELL_PAD) * pt / tpt + CELL_PAD for x in lo]
            hi = [(x - CELL_PAD) * pt / tpt + CELL_PAD for x in hi]
        if sum(lo) >= TEXT_W:  # vẫn không đủ (cỡ 10pt) → co đều
            width = [x * TEXT_W / sum(lo) for x in lo]
        elif preset:  # bảng ca kiểm thử: chia theo tỉ lệ cố định, cột nào hụt so với từ dài nhất thì giữ đủ từ đó
            ratio, width, free = preset[0], [0] * n, set(range(n))
            while free:
                rest = TEXT_W - sum(width[i] for i in range(n) if i not in free)
                share = {i: rest * ratio[i] / sum(ratio[j] for j in free) for i in free}
                short = {i for i in free if share[i] < lo[i]}
                if not short:
                    for i in free:
                        width[i] = share[i]
                    break
                for i in short:
                    width[i] = lo[i]
                free -= short
        elif sum(hi) <= TEXT_W:  # vừa một dòng → giãn theo tỉ lệ nội dung
            width = [x * TEXT_W / sum(hi) for x in hi]
        else:  # phần dư chia theo lượng chữ của cột (cân chiều cao hàng), cột nào đủ một dòng thì dừng
            width, free = lo[:], set(range(n))
            while free:
                extra = TEXT_W - sum(width)
                wt = {i: ink[i] or 1 for i in free}
                full = {i for i in free if width[i] + extra * wt[i] / sum(wt.values()) >= hi[i]}
                if not full:
                    for i in free:
                        width[i] += extra * wt[i] / sum(wt.values())
                    break
                for i in full:
                    width[i] = hi[i]
                free -= full
        width = [int(x) for x in width]
        for c, w in zip(cols, width):
            c.set(qn('w:w'), str(w))
        for tr in tbl.iterchildren(qn('w:tr')):
            ci = 0
            for tc in tr.iterchildren(qn('w:tc')):
                tcpr = tc.find(qn('w:tcPr'))
                if tcpr is None:
                    tcpr = tc.makeelement(qn('w:tcPr'), {})
                    tc.insert(0, tcpr)
                span = tcpr.find(qn('w:gridSpan'))
                span = int(span.get(qn('w:val'))) if span is not None else 1
                tcw = tcpr.find(qn('w:tcW'))
                if tcw is None:
                    tcw = tcpr.makeelement(qn('w:tcW'), {})
                    tcpr.insert(0, tcw)
                tcw.set(qn('w:type'), 'dxa')
                tcw.set(qn('w:w'), str(sum(width[ci:ci + span])))
                ci += span
        tblpr = tbl.find(qn('w:tblPr'))
        for tag, val in (('tblW', str(sum(width))), ('tblLayout', None)):
            el = tblpr.find(qn('w:' + tag))
            if el is None:  # chèn đúng thứ tự schema của tblPr
                el = tblpr.makeelement(qn('w:' + tag), {})
                after = TBLPR_ORDER[TBLPR_ORDER.index(tag) + 1:]
                nxt = next((c for c in tblpr if c.tag.split('}')[1] in after), None)
                tblpr.insert(tblpr.index(nxt) if nxt is not None else len(tblpr), el)
            el.attrib.clear()
            if val:
                el.set(qn('w:type'), 'dxa')
                el.set(qn('w:w'), val)
            else:  # cố định để Word giữ đúng bề rộng đã tính
                el.set(qn('w:type'), 'fixed')


CODE_PT = (11, 8)                              # cỡ chữ khối mã: mặc định (Source Code) và nhỏ nhất
CONSOLAS_EM = 1126 / 2048                      # bề rộng một ký tự Consolas / cỡ chữ


def code_lines(p):
    """Các dòng của khối mã: mỗi dòng là danh sách (run, w:t)."""
    lines, cur = [], []
    for r in p.iter(qn('w:r')):
        for el in r:
            if el.tag == qn('w:br'):
                lines.append(cur)
                cur = []
            elif el.tag == qn('w:t'):
                cur.append((r, el))
    return lines + [cur]


def split_long_line(ts, cpl, label_len):
    """Ngắt một dòng mã quá dài ở chỗ hợp lý (trước '.method(', 'return', '||'/'&&'; sau ', ', '. ', '{ ');
    phần sau xuống dòng, thụt thêm 4 cách."""
    code = ''.join(t.text or '' for _, t in ts)
    indent = len(code) - len(code.lstrip()) + 4
    cuts = [m.start() for m in re.finditer(r'(?<=\))\.\w+\(|(?<=, |\. |\{ )\S| (?:\|\||&&) |(?<=\) )return ', code)]
    ok = [i for i in cuts if len(code[:i].rstrip()) <= cpl and indent + len(code[i:].strip()) + label_len <= cpl]
    if not ok:
        return
    i = min(ok, key=lambda i: max(len(code[:i]), indent + len(code) - i))  # hai nửa cân nhất
    pos = 0
    for r, t in ts:
        txt = t.text or ''
        if pos <= i < pos + len(txt):
            k = i - pos
            t.text = txt[:k].rstrip()
            new = copy.deepcopy(r)
            for el in list(new):
                if el.tag in (qn('w:t'), qn('w:br')):
                    new.remove(el)
            nt = new.makeelement(qn('w:t'), {'{http://www.w3.org/XML/1998/namespace}space': 'preserve'})
            nt.text = ' ' * indent + txt[k:].lstrip()
            new.append(nt)
            br = r.makeelement(qn('w:r'), {})
            br.append(br.makeelement(qn('w:br'), {}))
            r.addnext(br)
            br.addnext(new)
            return
        pos += len(txt)


def fit_code(root):
    """Khối mã: comment đánh số (// N) nằm cùng dòng với lệnh, căn ngay sau dòng lệnh dài nhất;
    giảm cỡ chữ (tối thiểu 8pt) cho khối có dòng dài để không phải xuống dòng."""
    for p in root.iter(qn('w:p')):
        if style(p) != 'SourceCode':
            continue
        min_cpl = int(TEXT_W / (CONSOLAS_EM * CODE_PT[1] * 20))
        for ts in code_lines(p):  # dòng không vừa cả ở cỡ nhỏ nhất → tự ngắt thay vì để Word gãy
            ts = [x for x in ts if x[1].text]
            label = ts[-1][1].text.strip() if ts and ts[-1][1].text.strip().startswith('//') else ''
            code = ts[:-1] if label else ts
            if len(''.join(t.text for _, t in code).rstrip()) + (len(label) + 2 if label else 0) > min_cpl:
                split_long_line(code, min_cpl, len(label) + 2 if label else 0)
        lines = code_lines(p)
        rows = []  # (đoạn mã, phần tử comment hoặc None)
        for ts in lines:
            ts = [x for x in ts if x[1].text]
            label = None
            if ts:
                rs = ts[-1][0].find(qn('w:rPr') + '/' + qn('w:rStyle'))
                if rs is not None and rs.get(qn('w:val')) == 'CommentTok' and ts[-1][1].text.strip().startswith('//'):
                    label = ts.pop()[1]
                    for _, t in reversed(ts):  # bỏ khoảng trắng đệm trước comment
                        t.text = t.text.rstrip()
                        if t.text:
                            break
            code = ''.join(t.text for _, t in ts)
            rows.append((code, label))
        need = max(len(c) + (len(l.text.strip()) + 2 if l is not None else 0) for c, l in rows)
        pt = CODE_PT[0]
        while pt > CODE_PT[1] and TEXT_W / (CONSOLAS_EM * pt * 20) < need:
            pt -= 0.5
        cpl = int(TEXT_W / (CONSOLAS_EM * pt * 20))
        labeled = [(c, l) for c, l in rows if l is not None]
        if labeled:
            col = min(max(len(c) for c, _ in labeled) + 2, cpl - max(len(l.text.strip()) for _, l in labeled))
            for c, l in labeled:
                l.text = ' ' * max(col - len(c), 2) + l.text.strip()
                l.set('{http://www.w3.org/XML/1998/namespace}space', 'preserve')
        if pt < CODE_PT[0]:
            for r in p.iter(qn('w:r')):
                set_sz(r, pt)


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


BREAK_HEADINGS = {'Heading1', 'Heading2', 'Heading4', 'Heading5'}  # mục lớn: chương, phân hệ, UC, phần kiểm thử
NO_BREAK_TITLES = {'V. LỜI CẢM ƠN'}                               # mục ngắn, giữ chung trang với phần trước


def has_break(el):
    """Đoạn chứa ngắt trang, ngắt section hoặc đã đặt "page break before"."""
    if not is_p(el):
        return False
    ppr = el.find(qn('w:pPr'))
    return is_page_break(el) or (ppr is not None and (ppr.find(qn('w:sectPr')) is not None
                                                      or ppr.find(qn('w:pageBreakBefore')) is not None))


def ensure_page_breaks(body):
    """Mỗi mục lớn (chương, phân hệ, chức năng, phần kiểm thử) bắt đầu ở trang mới.
    Bỏ qua tiêu đề đứng ngay sau tiêu đề cha (đã sang trang theo tiêu đề cha) và các mục nhỏ."""
    kids = list(body)
    added = 0
    for i, el in enumerate(kids):
        if not (is_p(el) and style(el) in BREAK_HEADINGS) or text(el) in NO_BREAK_TITLES or has_break(el):
            continue
        j = i - 1
        while j >= 0:
            prev = kids[j]
            if has_break(prev) or (is_p(prev) and (style(prev) or '').startswith('Heading')):
                break  # đã có ngắt trang, hoặc tiêu đề đi ngay sau tiêu đề cha
            if prev.tag == qn('w:tbl') or (is_p(prev) and (text(prev) or prev.find('.//' + qn('w:drawing')) is not None)):
                ppr = el.find(qn('w:pPr'))
                if ppr is None:
                    ppr = el.makeelement(qn('w:pPr'), {})
                    el.insert(0, ppr)
                ps = ppr.find(qn('w:pStyle'))
                ppr.insert(list(ppr).index(ps) + 1 if ps is not None else 0, ppr.makeelement(qn('w:pageBreakBefore'), {}))
                added += 1
                break
            j -= 1
    return added


def toc_style_ids(doc):
    """styleId của "toc 1" … "toc 5"; tạo "toc 4", "toc 5" (thụt lề tăng dần) nếu mẫu bìa chưa có."""
    styles = doc.styles.element
    by_name = {s.find(qn('w:name')).get(qn('w:val')): s for s in styles.findall(qn('w:style'))
               if s.find(qn('w:name')) is not None}
    ids = {}
    for level in range(1, 6):
        st = by_name.get(f'toc {level}')
        if st is None:
            st = copy.deepcopy(by_name['toc 3'])
            st.set(qn('w:styleId'), f'TOC{level}')
            st.find(qn('w:name')).set(qn('w:val'), f'toc {level}')
            ind = st.find(qn('w:pPr') + '/' + qn('w:ind'))
            ind.set(qn('w:left'), str(260 * (level - 1)))
            styles.append(st)
        ids[level] = st.get(qn('w:styleId'))
    return ids


def rebuild_toc(doc, levels=5):
    """Dựng lại nội dung mục lục (trường TOC) theo các tiêu đề cấp 1–5 của bản ghép.
    Mỗi dòng là liên kết tới bookmark của tiêu đề kèm trường PAGEREF; số trang do Word tính khi
    cập nhật trường lúc mở tệp (w:updateFields), vì không có trình dàn trang để tính sẵn."""
    body = doc.element.body
    sdt = next((el for el in body.iter(qn('w:sdt'))
                if el.find('.//' + qn('w:docPartGallery')) is not None
                and el.find('.//' + qn('w:docPartGallery')).get(qn('w:val')) == 'Table of Contents'), None)
    if sdt is None:
        return 0
    content = sdt.find(qn('w:sdtContent'))
    for p in list(content):
        if p.find('.//' + qn('w:fldChar')) is not None or p.find('.//' + qn('w:hyperlink')) is not None:
            content.remove(p)
    ids = toc_style_ids(doc)
    heads = [el for el in body if is_p(el) and (style(el) or '').startswith('Heading')
             and style(el)[7:].isdigit() and 1 <= int(style(el)[7:]) <= levels and text(el)]

    def run(parent, child_tag=None, **attrs):
        r = parent.makeelement(qn('w:r'), {})
        if child_tag:
            c = r.makeelement(qn(child_tag), {qn(k): v for k, v in attrs.items()})
            r.append(c)
        parent.append(r)
        return r

    def instr(parent, value):
        r = run(parent)
        t = r.makeelement(qn('w:instrText'), {'{http://www.w3.org/XML/1998/namespace}space': 'preserve'})
        t.text = value
        r.append(t)

    for n, h in enumerate(heads):
        name = f'_Toc9{n:05d}'
        start = h.makeelement(qn('w:bookmarkStart'), {qn('w:id'): str(900000 + n), qn('w:name'): name})
        end = h.makeelement(qn('w:bookmarkEnd'), {qn('w:id'): str(900000 + n)})
        ppr = h.find(qn('w:pPr'))
        h.insert(list(h).index(ppr) + 1 if ppr is not None else 0, start)
        h.append(end)

        p = content.makeelement(qn('w:p'), {})
        ppr = p.makeelement(qn('w:pPr'), {})
        ps = ppr.makeelement(qn('w:pStyle'), {qn('w:val'): ids[int(style(h)[7:])]})
        tabs = ppr.makeelement(qn('w:tabs'), {})
        tabs.append(tabs.makeelement(qn('w:tab'), {qn('w:val'): 'right', qn('w:leader'): 'dot', qn('w:pos'): str(TEXT_W)}))
        ppr.extend([ps, tabs])
        p.append(ppr)
        if n == 0:
            run(p, 'w:fldChar', **{'w:fldCharType': 'begin'})
            instr(p, rf' TOC \o "1-{levels}" \h \z \u ')
            run(p, 'w:fldChar', **{'w:fldCharType': 'separate'})
        link = p.makeelement(qn('w:hyperlink'), {qn('w:anchor'): name, qn('w:history'): '1'})
        r = run(link)
        t = r.makeelement(qn('w:t'), {'{http://www.w3.org/XML/1998/namespace}space': 'preserve'})
        t.text = text(h)
        r.append(t)
        run(link, 'w:tab')
        run(link, 'w:fldChar', **{'w:fldCharType': 'begin'})
        instr(link, rf' PAGEREF {name} \h ')
        run(link, 'w:fldChar', **{'w:fldCharType': 'separate'})
        run(link, 'w:fldChar', **{'w:fldCharType': 'end'})
        p.append(link)
        if n == len(heads) - 1:
            run(p, 'w:fldChar', **{'w:fldCharType': 'end'})
        content.append(p)
    return len(heads)



def main():
    ranges, intro = wb_ranges(Document(SRC).element.body)
    ut_ranges, ut_intro = wb_ranges(Document(UT_SRC).element.body, UT_UC_HEAD)
    assert set(ut_ranges) <= set(ranges), f'UC kiểm thử đơn vị không có hộp trắng: {sorted(set(ut_ranges) - set(ranges))}'

    dst = Document(BASE)  # luôn ghép lại từ bản hộp đen mới build, không ghép chồng lên DST
    # Bỏ bìa sinh từ 00_trang_bia.md (mọi thứ trước Heading1 đầu tiên); chèn lại bìa + mục lục từ COVER.
    for el in list(dst.element.body):
        if is_p(el) and style(el) == 'Heading1':
            break
        if el.tag != qn('w:sectPr'):
            dst.element.body.remove(el)
    points = insert_points(dst.element.body)
    missing = set(ranges) ^ set(points)
    assert not missing, f'UC không khớp giữa hai báo cáo: {sorted(missing)}'

    kids = list(dst.element.body)
    part2 = next(i for i, el in enumerate(kids) if is_p(el) and style(el) == 'Heading1'
                 and text(el).startswith('II.'))

    composer = Composer(dst)
    # Chèn từ cuối lên đầu để chỉ số phía trước không đổi.
    def ut_part(*rng, **kw):
        return part_doc(*rng, src=UT_SRC, head=UT_UC_HEAD, **kw)

    # Kiểm thử tự động (Playwright): chèn sau kiểm thử đơn vị của từng UC, nếu đã build.
    ta_ranges, ta_method = {}, []
    jobs = []
    if os.path.exists(TA_SRC):
        ta_body = Document(TA_SRC).element.body
        ta_ranges, _ = wb_ranges(ta_body, TA_UC_HEAD)
        method, summary = automation_shared_ranges(ta_body)
        ta_method = [part_doc(*method, src=TA_SRC), page_break_doc()]
        # Chèn tổng hợp trước nếu trùng chỉ số với UC cuối, để khối UC nằm trước tổng hợp.
        jobs.append((len(kids) - 1, [part_doc(*summary, src=TA_SRC)]))

    jobs.extend((points[n], [part_doc(*ranges[n]), page_break_doc()]
                 + ([ut_part(*ut_ranges[n]), page_break_doc()] if n in ut_ranges else [])
                 + ([part_doc(*ta_ranges[n], src=TA_SRC), page_break_doc()] if n in ta_ranges else []))
                for n in ranges)
    jobs.append((part2, [part_doc(*intro, drop_heads=True), page_break_doc(),
                         ut_part(*ut_intro, drop_heads=True), page_break_doc()] + ta_method))
    for idx, docs in sorted(jobs, key=lambda j: -j[0]):
        for d in reversed(docs):
            composer.insert(idx, d)
    cover = Document(COVER)
    # Hình khối trang trí của Word có <v:imagedata> rỗng (không r:id) làm docxcompose lỗi; bỏ đi.
    vml = '{urn:schemas-microsoft-com:vml}imagedata'
    for img in list(cover.element.body.iter(vml)):
        if img.get(qn('r:id')) is None:
            img.getparent().remove(img)
    composer.insert(0, cover)

    with TemporaryDirectory() as tmp:
        closing = os.path.join(tmp, 'ket_luan_cam_on.docx')
        pypandoc.convert_file(CLOSING_MD, 'docx', format='markdown+lists_without_preceding_blankline', outputfile=closing,
                              extra_args=[f'--reference-doc={REF}'])
        composer.append(Document(closing))

    root = composer.doc.element
    owner_headings(root.body)  # sau khi ghép, để heading thành viên đứng ngay trước UC đầu tiên
    restyle(root.body)
    a4_portrait(root)
    fit_tables(root)
    fit_code(root)
    fit_images(root)

    print('page breaks added:', ensure_page_breaks(root.body))
    print('toc entries:', rebuild_toc(composer.doc))
    update_toc(composer.doc)
    add_page_numbers(composer.doc)
    os.makedirs(os.path.dirname(DST), exist_ok=True)
    composer.save(DST)
    if os.environ.get('NO_WORD_REFRESH') != '1':
        print('Word refresh:', 'ok' if word_refresh(DST) else 'skipped')
    print('merged', len(ranges), 'UC →', os.path.relpath(DST, HERE))


if __name__ == '__main__':
    main()
