"""Build báo cáo kiểm thử tự động (docx) từ các file Markdown trong tu_dong/.

Chạy:  python build_tu_dong.py      (cần: pip install pypandoc_binary python-docx docxcompose pillow)

- tu_dong/00_kiem_thu_tu_dong_chung.md: công cụ Playwright, cách dựng hệ thống, cách chạy (dùng chung).
- tu_dong/<Tên>_KiemThuTuDong.md: kịch bản và kết quả của từng thành viên (mỗi UC một mục "KIỂM THỬ TỰ ĐỘNG - USE CASE 1.N: …").
- Kết quả: build/5_KiemThuTuDong/Nhom8_BaoCao_KiemThuTuDong.docx và build/5_KiemThuTuDong/<Tên>_KiemThuTuDong.docx.
- merge_hop_trang.py ghép phần của mỗi UC vào báo cáo nhóm, ngay sau phần kiểm thử đơn vị của UC đó.
- Mã kiểm thử chạy được nằm ở tu_dong/code/ (npm install && npx playwright test).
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
OUT = os.path.join(HERE, 'build', '5_KiemThuTuDong')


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


def report_part(md):
    """Trình bày kịch bản trong Word theo mã ca, không theo đường dẫn trong repo."""
    md = re.sub(r'^\*Tệp kịch bản:\* `[^`]+` (?:– |\. ?)', '**Kiểm thử bằng Playwright:** ', md, flags=re.M)
    md = re.sub(r'^\*\*Kiểm thử bằng Playwright:\*\* (\d+ ca trong .+?) Số dòng của \d+ ca cũ[^\n]+$',
                r'**Kiểm thử bằng Playwright:** \1', md, flags=re.M)
    md = re.sub(r'^Tệp `tests/[^`]+\.spec\.ts` \(các hàm dùng chung[^\n]+$',
                'Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.', md, flags=re.M)
    md = md.replace('// Ngày trong bảng ca tính theo "hôm nay" 09/10/2026 – xem sd() trong support/contracts.ts.',
                    '// sd() dời các ngày hợp lệ cùng số ngày chênh giữa ngày chạy và ngày mốc 09/10/2026.')
    md = re.sub(r'^\*Trích đầu ra của reporter [^\n]+$',
                '*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*', md, flags=re.M)
    md = re.sub(r'^(\s*[✓✘-]\s+\d+ )tests/[^\n]+?\.spec\.ts:\d+:\d+ › ', r'\1', md, flags=re.M)
    md = re.sub(r'^(\| (TC_UC1\.\d+_\d+) \|[^\n]*) `tests/[^`]+\.spec\.ts:\d+` \|$',
                r'\1 `\2` (mục b) |', md, flags=re.M)
    # Hai ca bổ sung không nằm trong đoạn mã của lần chạy đầu; in kịch bản ngay trong mục b.
    def supplemental(match):
        prose, cid, spec_name, detail, code = match.groups()
        spec = read(os.path.join(HERE, 'tu_dong', 'code', 'tests', spec_name))
        test = re.search(r'^  test\("' + re.escape(cid) + r'\b[^\n]*\n.*?^  \}\);$', spec, re.M | re.S)
        if test is None:
            raise ValueError(f'Không tìm thấy mã kiểm thử bổ sung của {cid}')
        return (prose + '\n\n' + code + '\n\n' + f'**Kịch bản bổ sung `{cid}`:** {detail}'
                + '\n\n```ts\n' + test[0] + '\n```')

    md = re.sub(r'^(Mã kịch bản của \d+ ca ban đầu được trích bên dưới\.) Kịch bản bổ sung `(TC_UC1\.\d+_\d+)` nằm tại `tests/([^`]+\.spec\.ts):\d+`: ([^\n]+)\n\n(```ts\n.*?^```)',
                supplemental, md, flags=re.M | re.S)
    return md


def main():
    os.makedirs(OUT, exist_ok=True)
    with tempfile.NamedTemporaryFile('w', suffix='.lua', delete=False, encoding='utf-8') as f:
        f.write(LUA_BR)
        lua = f.name
    try:
        shared = read(os.path.join('tu_dong', '00_kiem_thu_tu_dong_chung.md'))
        parts = {key: report_part(read(os.path.join('tu_dong', f'{key}_KiemThuTuDong.md'))) for key, _ in MEMBERS}
        group = read('00_trang_bia.md') + PAGE_BREAK + shared + PAGE_BREAK + PAGE_BREAK.join(parts.values())
        build(group, 'Nhom8_BaoCao_KiemThuTuDong.docx', lua)
        for key, _ in MEMBERS:
            build(shared + PAGE_BREAK + parts[key], f'{key}_KiemThuTuDong.docx', lua)
    finally:
        os.remove(lua)


if __name__ == '__main__':
    main()
