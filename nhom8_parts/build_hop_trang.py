"""Build báo cáo kiểm thử hộp trắng (docx) từ các file Markdown trong hop_trang/.

Chạy:  python build_hop_trang.py
Cần:   pip install pypandoc_binary
       Node.js (có npx) — script tự gọi mermaid-cli qua npx, không cần cài mmdc riêng.
       Tùy chọn: npm i -g @mermaid-js/mermaid-cli, hoặc đặt MMDC=/đường/dẫn/tới/mmdc.

- Mỗi khối ```mermaid được vẽ thành ảnh PNG (lưu ở hop_trang/media/, đặt tên theo hash nội dung).
  Ảnh đã có trong media/ được dùng lại luôn; chỉ CFG mới/đã sửa mới cần mmdc.
- Kiểu vẽ thống nhất cả nhóm (MERMAID_CONFIG, round_nodes): nền trắng viền đen, nút nhãn ngắn là
  hình tròn, nhãn dài là viên thuốc, ôm sát chữ. Đổi kiểu thì mọi CFG tự vẽ lại (tên ảnh gồm STYLE_KEY).
- Bảng ca kiểm thử (mục "f) Bảng ca kiểm thử") đặt ở trang ngang, phần còn lại ở trang dọc.
- Style lấy từ ../my-style.docx, giống build.py.
"""
import hashlib
import json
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
                r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
                '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome']
CHROME_NAMES = ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser',
                'microsoft-edge', 'microsoft-edge-stable']
MMDC_PKG = '@mermaid-js/mermaid-cli@11'


def find_mmdc():
    """Trả về lệnh gọi mermaid-cli dạng list, hoặc None nếu không có cách nào.

    Thứ tự: biến MMDC → mmdc trên PATH → npx tự tải @mermaid-js/mermaid-cli (lần đầu cần mạng).
    """
    # mmdc cần Chrome; nếu puppeteer chưa tải Chrome riêng thì dùng Chrome/Edge đã cài trên máy
    # (khi đó npx cũng bỏ qua bước tải Chrome ~150 MB của puppeteer).
    if not os.environ.get('PUPPETEER_EXECUTABLE_PATH'):
        chrome = (next((c for c in CHROME_PATHS if os.path.exists(c)), None)
                  or next(filter(None, map(shutil.which, CHROME_NAMES)), None))
        if chrome:
            os.environ['PUPPETEER_EXECUTABLE_PATH'] = chrome
            os.environ.setdefault('PUPPETEER_SKIP_DOWNLOAD', '1')
    exe = os.environ.get('MMDC') or shutil.which('mmdc')
    if exe:
        return [exe]
    npx = shutil.which('npx')
    if npx:
        return [npx, '--yes', '--package', MMDC_PKG, 'mmdc']
    print('! Không tìm thấy mmdc lẫn npx (cần cài Node.js) — CFG chưa có ảnh trong media/ sẽ giữ dạng mã Mermaid')
    return None


def png_size(path):
    with open(path, 'rb') as f:
        head = f.read(24)
    return struct.unpack('>II', head[16:24])


# ---- Kiểu vẽ CFG chung cho cả nhóm (áp lúc vẽ, không sửa .md nguồn) ----
# Nền trắng, viền/mũi tên/chữ đen, đệm nhỏ để nút ôm sát chữ.
MERMAID_CONFIG = {
    'theme': 'base',
    'themeVariables': {
        'background': '#ffffff', 'fontFamily': 'Arial, sans-serif',
        'primaryColor': '#ffffff', 'primaryBorderColor': '#000000', 'primaryTextColor': '#000000',
        'secondaryColor': '#ffffff', 'tertiaryColor': '#ffffff',
        'lineColor': '#000000', 'textColor': '#000000', 'edgeLabelBackground': '#ffffff',
        'clusterBkg': '#ffffff', 'clusterBorder': '#000000',
        'useGradient': False, 'dropShadow': 'none',
    },
    'flowchart': {'padding': 6, 'nodeSpacing': 30, 'rankSpacing': 40, 'wrappingWidth': 260},
    'themeCSS': '.node * { filter: none !important; }',  # bỏ bóng đổ dưới nút
}
CIRCLE_MAX_LEN = 8  # nhãn ≤ 8 ký tự (số nút, start/end) → hình tròn; dài hơn → viên thuốc
# Đổi chuỗi này (hoặc MERMAID_CONFIG/CIRCLE_MAX_LEN) là mọi ảnh cache được vẽ lại.
STYLE_KEY = 'round-v1|' + json.dumps(MERMAID_CONFIG, sort_keys=True) + f'|{CIRCLE_MAX_LEN}'

# Nhãn cạnh |...| đứng trước để được giữ nguyên; sau đó là nút "id + ngoặc mở + nhãn + ngoặc đóng".
_NODE = re.compile(
    r'(?P<edge>\|[^|\n]*\|)'
    r'|(?P<id>\b[A-Za-z_]\w*)'
    r'(?P<open>\(\(\(|\(\(|\(\[|\[\[|\[\(|\{\{|\[/|\[\\|\[|\{|\()'
    r'(?P<label>"[^"\n]*"|[^"\]\)\}\n]*?)'
    r'(?P<close>\)\)\)|\)\)|\]\)|\]\]|\)\]|\}\}|/\]|\\\]|\]|\}|\))')
_SKIP_LINE = re.compile(r'^\s*(subgraph|classDef|class |style |linkStyle|click |direction |%%|end\s*$)')


def round_nodes(code):
    """Đổi mọi nút sang hình tròn (nhãn ngắn) hoặc viên thuốc (nhãn dài); nút kết thúc ((( ))) giữ vòng đôi."""
    def node(m):
        if m.group('edge'):
            return m.group(0)
        text = m.group('label').strip()
        text = text[1:-1] if text.startswith('"') and text.endswith('"') else text
        label = '"' + text.replace('"', '#quot;') + '"'
        if len(text) > CIRCLE_MAX_LEN:
            return f'{m.group("id")}([{label}])'
        if m.group('open') == '(((':
            return f'{m.group("id")}((({label})))'
        return f'{m.group("id")}(({label}))'

    out, front = [], False
    for line in code.split('\n'):
        if line.strip() == '---':  # khối front-matter "--- config: ... ---"
            front = not front
        elif not front and not _SKIP_LINE.match(line):
            line = _NODE.sub(node, line)
        out.append(line)
    return '\n'.join(out)


def mermaid_png_name(code):
    return hashlib.sha1((STYLE_KEY + '\n' + code).encode('utf-8')).hexdigest()[:12] + '.png'


def draw_mermaid(code, png, mmdc):
    with tempfile.TemporaryDirectory() as tmp:
        src, cfg = os.path.join(tmp, 'cfg.mmd'), os.path.join(tmp, 'config.json')
        with open(src, 'w', encoding='utf-8') as f:
            f.write(round_nodes(code))
        with open(cfg, 'w', encoding='utf-8') as f:
            json.dump(MERMAID_CONFIG, f)
        subprocess.run([*mmdc, '-i', src, '-o', png, '-c', cfg, '-s', '2', '-b', 'white', '-q'], check=True)


def render_mermaid(md, mmdc):
    os.makedirs(MEDIA, exist_ok=True)

    def repl(m):
        code = m.group(1)
        name = mermaid_png_name(code)
        png = os.path.join(MEDIA, name)
        if not os.path.exists(png):
            if not mmdc:
                return m.group(0)
            print('  vẽ CFG →', name)
            draw_mermaid(code, png, mmdc)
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
    pypandoc.convert_text(md, 'docx', format='markdown+lists_without_preceding_blankline', outputfile=out,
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
