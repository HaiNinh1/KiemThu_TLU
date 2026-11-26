"""Build báo cáo kiểm thử hộp trắng (docx) từ các file Markdown trong hop_trang/.

Chạy:  python build_hop_trang.py
Cần:   pip install pypandoc_binary
       mermaid-cli (mmdc) để vẽ CFG thành ảnh: npm i -g @mermaid-js/mermaid-cli
       (hoặc đặt biến môi trường MMDC=/đường/dẫn/tới/mmdc)

- Mỗi khối ```mermaid được vẽ thành ảnh PNG (lưu ở hop_trang/media/, đặt tên theo hash nội dung).
- Bảng ca kiểm thử (mục "f) Bảng ca kiểm thử") đặt ở trang ngang, phần còn lại ở trang dọc.
- Style lấy từ ../my-style.docx, giống build.py.
"""
import hashlib
import os
import re
import shutil
import struct
import subprocess
import tempfile

import pypandoc

from build import LANDSCAPE, LUA_BR, PAGE_BREAK, PORTRAIT, REF, read, section_end, set_last_section_landscape

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, 'hop_trang')
MEDIA = os.path.join(SRC, 'media')
OUT = os.path.join(HERE, 'build', '2_HopTrang')
MEMBERS = [
    ('NguyenHongPhuc', 'Nguyễn Hồng Phúc'),
    ('NguyenHaiNinh', 'Nguyễn Hải Ninh'),
    ('NgoQuangTung', 'Ngô Quang Tùng'),
    ('NgoDucNamKhanh', 'Ngô Đức Nam Khánh'),
]
MERMAID = re.compile(r'```mermaid\n(.*?)```', re.S)
LANDSCAPE_START = re.compile(r'^\*\*[a-z]\) Bảng ca kiểm thử')
PORTRAIT_START = re.compile(r'^(\*\*[a-z]\) (?!Bảng ca kiểm thử)|\*\*1\.\d+\. Use Case|### )')
MAX_W_IN, MAX_H_IN, DPI = 6.0, 8.0, 192  # mmdc -s 2 → ảnh gấp đôi 96 dpi


CHROME_PATHS = [r'C:\Program Files\Google\Chrome\Application\chrome.exe',
                r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe']


def find_mmdc():
    # mmdc cần Chrome; nếu puppeteer chưa tải Chrome riêng thì dùng Chrome/Edge đã cài trên máy.
    if not os.environ.get('PUPPETEER_EXECUTABLE_PATH'):
        chrome = next((c for c in CHROME_PATHS if os.path.exists(c)), None)
        if chrome:
            os.environ['PUPPETEER_EXECUTABLE_PATH'] = chrome
    exe = os.environ.get('MMDC') or shutil.which('mmdc')
    if not exe:
        print('! Không tìm thấy mmdc — các CFG sẽ giữ nguyên dạng mã Mermaid')
    return exe


def png_size(path):
    with open(path, 'rb') as f:
        head = f.read(24)
    return struct.unpack('>II', head[16:24])


def render_mermaid(md, mmdc):
    if not mmdc:
        return md
    os.makedirs(MEDIA, exist_ok=True)

    def repl(m):
        code = m.group(1)
        name = hashlib.sha1(code.encode('utf-8')).hexdigest()[:12] + '.png'
        png = os.path.join(MEDIA, name)
        if not os.path.exists(png):
            with tempfile.NamedTemporaryFile('w', suffix='.mmd', delete=False, encoding='utf-8') as f:
                f.write(code)
            try:
                subprocess.run([mmdc, '-i', f.name, '-o', png, '-s', '2', '-b', 'white', '-q'], check=True)
            finally:
                os.remove(f.name)
        w, h = png_size(png)
        scale = min(MAX_W_IN / (w / DPI), MAX_H_IN / (h / DPI), 1.0)
        return f'![](hop_trang/media/{name}){{width="{w / DPI * scale:.2f}in" height="{h / DPI * scale:.2f}in"}}\n'

    return MERMAID.sub(repl, md)


def add_section_breaks(md):
    out, landscape = [], False
    for line in md.split('\n'):
        if LANDSCAPE_START.match(line) and not landscape:
            out.append(section_end(PORTRAIT))
            landscape = True
        elif PORTRAIT_START.match(line) and landscape:
            out.append(section_end(LANDSCAPE))
            landscape = False
        out.append(line)
    return '\n'.join(out), landscape


def build(md, out_name, lua, mmdc):
    md, ends_landscape = add_section_breaks(render_mermaid(md, mmdc))
    out = os.path.join(OUT, out_name)
    pypandoc.convert_text(md, 'docx', format='markdown', outputfile=out,
                          extra_args=[f'--reference-doc={REF}', f'--lua-filter={lua}',
                                      f'--resource-path={HERE}'])
    if ends_landscape:
        set_last_section_landscape(out)
    print('built', out_name)


def main():
    os.makedirs(OUT, exist_ok=True)
    mmdc = find_mmdc()
    with tempfile.NamedTemporaryFile('w', suffix='.lua', delete=False, encoding='utf-8') as f:
        f.write(LUA_BR)
        lua = f.name
    try:
        parts = {key: read(os.path.join('hop_trang', f'{key}_KiemThuHopTrang.md')) for key, _ in MEMBERS}
        intro = read(os.path.join('hop_trang', '00_phan_cong_hop_trang.md'))
        group = read('00_trang_bia.md') + PAGE_BREAK + intro + PAGE_BREAK + PAGE_BREAK.join(parts.values())
        build(group, 'Nhom8_BaoCao_KiemThuHopTrang.docx', lua, mmdc)
        for key, _ in MEMBERS:
            build(parts[key], f'{key}_KiemThuHopTrang.docx', lua, mmdc)
    finally:
        os.remove(lua)


if __name__ == '__main__':
    main()
