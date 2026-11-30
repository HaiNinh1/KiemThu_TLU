"""Sinh 4 file tu_dong/<Tên>_KiemThuTuDong.md từ:
  - bảng ca kiểm thử hộp đen trong 03_*.md, 05_*.md (mã ca, tên, dữ liệu, kết quả mong đợi);
  - mã kịch bản Playwright trong tu_dong/code/tests/uc-1.N-*.spec.ts;
  - kết quả chạy thực tế: tu_dong/code/results/results.json (reporter JSON) và run-log.txt (reporter list);
  - nhận xét từng UC trong tu_dong/nhan_xet.md (mỗi UC một mục "## 1.N").

Chạy (sau khi `npx playwright test` trong tu_dong/code):  python tu_dong/gen_tu_dong_md.py
"""
import glob
import json
import os
import re
from datetime import datetime, timedelta, timezone

VN = timezone(timedelta(hours=7))
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
CODE = os.path.join(HERE, 'code')
SPECS = [
    os.path.join('hop_den', 'NguyenHongPhuc_KiemThuHopDen.md'),
    os.path.join('hop_den', 'NguyenHaiNinh_KiemThuHopDen.md'),
    os.path.join('hop_den', 'NgoDucNamKhanh_KiemThuHopDen.md'),
    os.path.join('hop_den', 'NgoQuangTung_KiemThuHopDen.md'),
]

MEMBERS = [
    ('NguyenHongPhuc', 'Nguyễn Hồng Phúc – 2351170611', 'Quản lý Tài khoản & Biến động Nhân sự', ['1.5', '1.6', '1.7']),
    ('NguyenHaiNinh', 'Nguyễn Hải Ninh – 2351170609', 'Cơ cấu Tổ chức, Bổ nhiệm & Bãi nhiệm', ['1.8', '1.10', '1.12']),
    ('NgoQuangTung', 'Ngô Quang Tùng – 2351170631', 'Hồ sơ Nhân sự & Thôi việc', ['1.29', '1.31', '1.33']),
    ('NgoDucNamKhanh', 'Ngô Đức Nam Khánh – 2351060452', 'Hợp đồng Lao động & Khen thưởng - Kỷ luật', ['1.25', '1.27', '1.28']),
]
ANSI = re.compile(r'\x1b\[[0-9;]*[A-Za-z]')


def read(path):
    with open(path, encoding='utf-8') as f:
        return f.read().replace('\ufeff', '').replace('\r\n', '\n')


def cells(line):
    return [c.strip() for c in line.strip().strip('|').split('|')]


def blackbox():
    """{uc: {'name': ..., 'cases': [(id, title, data, expected)]}} từ bảng ca kiểm thử hộp đen."""
    out = {}
    for name in SPECS:
        text = read(os.path.join(ROOT, name))
        for m in re.finditer(r'^\*\*(1\.\d+)\. Use Case: (.+?)\*\*$', text, re.M):
            out.setdefault(m.group(1), {'name': m.group(2).strip(), 'cases': []})
        for line in text.split('\n'):
            m = re.match(r'^\| \*\*TC_UC(1\.\d+)_(\d+)\*\* \|', line)
            if m:
                c = cells(line)
                out[m.group(1)]['cases'].append((c[0].strip('*'), c[1], c[4], c[5]))
    return out


def walk(suite, acc):
    for spec in suite.get('specs', []):
        acc.append(spec)
    for s in suite.get('suites', []):
        walk(s, acc)
    return acc


def summarize(errors):
    """Lý do không đạt: câu thông báo lỗi tùy biến + Expected/Received, bỏ mã màu và vết ngăn xếp."""
    parts = []
    for e in errors:
        msg = ANSI.sub('', e.get('message', ''))
        lines = [l.rstrip() for l in msg.split('\n')]
        head = lines[0].replace('TimeoutError: ', 'Hết thời gian chờ: ').replace('Error: ', '').strip()
        extra = []
        for l in lines[1:]:
            s = l.strip()
            if re.match(r'^(Expected|Received)( value| string| pattern| array| length)?:', s):
                extra.append(s)
            if s.startswith('Call log') or s.startswith('>') or re.match(r'^\d+ \|', s):
                break
        txt = head + (' (' + '; '.join(extra) + ')' if extra else '')
        if txt not in parts:
            parts.append(txt)
    return ' • '.join(parts)


def md_escape(s):
    return s.replace('|', '\\|').replace('\n', ' ')


def results():
    data = json.load(open(os.path.join(CODE, 'results', 'results.json'), encoding='utf-8'))
    out = {}
    for spec in walk({'suites': data['suites']}, []):
        m = re.match(r'(TC_UC1\.\d+_\d+)', spec['title'])
        if not m:
            continue
        t = spec['tests'][0]
        r = t['results'][-1] if t['results'] else {}
        notes = [a.get('description', '') for a in (t.get('annotations', []) + r.get('annotations', [])) if a.get('description')]
        out[(os.path.basename(spec['file']), m.group(1))] = {
            'title': spec['title'], 'file': spec['file'], 'line': spec['line'],
            'ok': r.get('status') == 'passed', 'status': r.get('status'),
            'duration': r.get('duration', 0) / 1000, 'reason': summarize(r.get('errors', [])),
            'notes': list(dict.fromkeys(notes)),
        }
    return out, data.get('stats', {})


def log_lines(spec_file):
    path = os.path.join(CODE, 'run-log.txt')
    if not os.path.exists(path):
        return []
    base = os.path.basename(spec_file)
    return [ANSI.sub('', l.rstrip()) for l in read(path).split('\n') if base in l and re.match(r'^\s+[✓✘-]', ANSI.sub('', l))]


def notes_md():
    path = os.path.join(HERE, 'nhan_xet.md')
    out = {}
    if os.path.exists(path):
        for block in re.split(r'^## ', read(path), flags=re.M)[1:]:
            uc, _, body = block.partition('\n')
            out[uc.strip()] = body.strip()
    return out


def verdict(result):
    status = (result or {}).get('status')
    if status == 'passed':
        return 'Đạt'
    if status in {'failed', 'timedOut'}:
        return 'Không đạt'
    return 'Chưa có kết quả'


def count_verdicts(cases, res, spec_base=None):
    labels = ('Đạt', 'Không đạt', 'Chưa có kết quả')
    counts = dict.fromkeys(labels, 0)
    for cid, *_ in cases:
        counts[verdict(res.get((spec_base, cid)))] += 1
    return tuple(counts[label] for label in labels)


def uc_section(uc, bb, res, notes):
    name = bb[uc]['name']
    cases = bb[uc]['cases']
    spec_files = glob.glob(os.path.join(CODE, 'tests', f'uc-{uc}-*.spec.ts'))
    spec = spec_files[0]
    spec_base = os.path.basename(spec)
    rel = 'tests/' + spec_base
    out = [f'### KIỂM THỬ TỰ ĐỘNG - USE CASE {uc}: {name.upper()}', '']
    passed, failed, pending = count_verdicts(cases, res, spec_base)
    out.append(f'*Tệp kịch bản:* `tu_dong/code/{rel}`. Trong {len(cases)} ca hộp đen đã thiết kế: '
               f'**{passed} đạt / {failed} không đạt / {pending} chưa có kết quả** trong báo cáo chạy '
               f'(tỷ lệ đạt {pct(passed, len(cases))}).')
    out.append('')
    # a) ánh xạ
    out.append('**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**')
    out.append('')
    out.append('| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |')
    out.append('| :--- | :--- | :--- | :--- | :--- |')
    for cid, title, data, exp in cases:
        r = res.get((spec_base, cid))
        where = f'`{rel}:{r["line"]}`' if r else '*(không có trong báo cáo chạy)*'
        out.append(f'| {cid} | {md_escape(title)} | {md_escape(data)} | {md_escape(exp)} | {where} |')
    out.append('')
    # b) mã
    out.append('**b) Mã kịch bản kiểm thử**')
    out.append('')
    out.append(f'Tệp `{rel}` (các hàm dùng chung – đăng nhập, khôi phục dữ liệu, so khớp thông báo, nhập ngày – nằm trong `tests/support/`, xem phần chung):')
    out.append('')
    out.append('```ts')
    out.append(read(spec).rstrip())
    out.append('```')
    out.append('')
    # c) kết quả
    out.append('**c) Kết quả chạy thực tế**')
    out.append('')
    out.append('| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |')
    out.append('| :--- | :---: | ---: | :--- |')
    for cid, *_ in cases:
        r = res.get((spec_base, cid))
        label = verdict(r)
        if label == 'Chưa có kết quả':
            detail = r['status'] if r and r.get('status') else 'Không có kết quả trong báo cáo chạy.'
            out.append(f'| {cid} | {label} | – | {detail} |')
            continue
        detail = 'Đạt các kiểm tra trong kịch bản.' if label == 'Đạt' else r['reason']
        if r['notes']:
            detail += ' *Ghi chú:* ' + '; '.join(r['notes'])
        out.append(f'| {cid} | {label} | {r["duration"]:.1f} | {md_escape(detail)} |')
    out.append('')
    fails = [(cid, exp, res[(spec_base, cid)]) for cid, _, _, exp in cases if verdict(res.get((spec_base, cid))) == 'Không đạt']
    if fails:
        out.append(f'**d) Các ca không đạt – đối chiếu mong đợi và thực tế** ({len(fails)} ca)')
        out.append('')
        out.append('| Mã ca | Kết quả mong đợi (bảng hộp đen) | Kết quả thực tế (hệ thống) |')
        out.append('| :--- | :--- | :--- |')
        for cid, exp, r in fails:
            out.append(f'| {cid} | {md_escape(exp)} | {md_escape(r["reason"])} |')
        out.append('')
    lines = log_lines(spec)
    if lines:
        out.append(f'*Trích đầu ra của reporter `list` trong lần chạy toàn bộ `npx playwright test` (các dòng của `{rel}`; ✓ = đạt, ✘ = không đạt):*')
        out.append('')
        out.append('```text')
        out.extend(l.replace(' [chromium] › ', ' ') for l in lines)
        out.append('```')
        out.append('')
    if uc in notes:
        out.append('**Nhận xét – lỗi phát hiện**')
        out.append('')
        out.append(notes[uc])
        out.append('')
    return '\n'.join(out)


def pct(part, whole):
    return f'{100 * part / whole:.1f}%'.replace('.', ',') if whole else '–'


def summary(bb, res, stats):
    """Bảng tổng hợp chèn vào 00_kiem_thu_tu_dong_chung.md (giữa hai dấu <!-- TONG_HOP -->)."""
    rows = ['| UC | Chức năng | Thành viên | Số ca thiết kế | Đạt | Không đạt | Chưa có kết quả | Tỷ lệ đạt |',
            '| :--- | :--- | :--- | ---: | ---: | ---: | ---: | ---: |']
    total = passed = failed = pending = 0
    for _, who, _, ucs in MEMBERS:
        for uc in ucs:
            cases = bb[uc]['cases']
            spec_files = glob.glob(os.path.join(CODE, 'tests', f'uc-{uc}-*.spec.ts'))
            spec_base = os.path.basename(spec_files[0]) if spec_files else None
            p, f, n = count_verdicts(cases, res, spec_base)
            total += len(cases)
            passed += p
            failed += f
            pending += n
            rows.append(f'| {uc} | {bb[uc]["name"]} | {who.split(" – ")[0]} | {len(cases)} | {p} | {f} | {n} | {pct(p, len(cases))} |')
    rows.append(f'| **Tổng** | | | **{total}** | **{passed}** | **{failed}** | **{pending}** | **{pct(passed, total)}** |')
    when = ''
    if stats.get('startTime'):
        t0 = datetime.fromisoformat(stats['startTime'].replace('Z', '+00:00')).astimezone(VN)
        t1 = t0 + timedelta(milliseconds=stats.get('duration', 0))
        when = f' từ {t0:%H:%M %d/%m/%Y} đến {t1:%H:%M %d/%m/%Y}'
    head = (f'Báo cáo Playwright{when}: **{total} ca thiết kế**, **{passed} đạt**, '
            f'**{failed} không đạt**, **{pending} chưa có kết quả**.')
    return head + '\n\n' + '\n'.join(rows)


def main():
    bb = blackbox()
    res, stats = results()
    shared = os.path.join(HERE, '00_kiem_thu_tu_dong_chung.md')
    text = read(shared)
    text = re.sub(r'<!-- TONG_HOP -->.*?<!-- /TONG_HOP -->',
                  lambda _: '<!-- TONG_HOP -->\n' + summary(bb, res, stats) + '\n<!-- /TONG_HOP -->', text, flags=re.S)
    with open(shared, 'w', encoding='utf-8', newline='\n') as f:
        f.write(text)
    notes = notes_md()
    for key, who, area, ucs in MEMBERS:
        parts = [f'**{who}**', '', f'**Phân hệ: {area}**', '', '**Kiểm thử tự động (Automation testing – Playwright)**', '']
        for uc in ucs:
            parts.append(uc_section(uc, bb, res, notes))
        with open(os.path.join(HERE, f'{key}_KiemThuTuDong.md'), 'w', encoding='utf-8', newline='\n') as f:
            f.write('\n'.join(parts).rstrip() + '\n')
        print('wrote', f'{key}_KiemThuTuDong.md')


if __name__ == '__main__':
    main()
