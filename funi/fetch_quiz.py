#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
TOOL FETCH & EXTRACT CÂU HỎI TRẮC NGHIỆM MOODLE LMS (TLU) SANG MARKDOWN
Hỗ trợ:
  1. Trích xuất offline trực tiếp từ file .har (không cần mạng, không cần cookie).
  2. Fetch online đa luồng (concurrent) toàn bộ câu hỏi (1 -> 108) từ server LMS.
  3. Hỗ trợ cả trang làm bài (attempt.php) và trang xem lại kết quả (review.php).
"""

import sys
import os
import re
import time
import json
import glob
import argparse
from concurrent.futures import ThreadPoolExecutor, as_completed
import requests
from bs4 import BeautifulSoup

# Thông số mặc định trích xuất từ lms.tlu.edu.vn.har
DEFAULT_ATTEMPT_ID = "194846"
DEFAULT_CMID = "57242"
DEFAULT_TOTAL = 108
BASE_URL = "https://lms.tlu.edu.vn/mod/quiz/attempt.php"
REVIEW_URL = "https://lms.tlu.edu.vn/mod/quiz/review.php"

HEADERS = {
    "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36 Edg/149.0.0.0",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
    "Accept-Language": "vi,en-US;q=0.9,en;q=0.8",
}

def parse_single_question_element(que, fallback_idx=1):
    """Parse một khối div.que của Moodle thành chuỗi Markdown."""
    if not que:
        return None

    # 1. Số thứ tự câu hỏi
    qno_el = que.find(class_="qno")
    qno = qno_el.get_text(strip=True) if qno_el else str(fallback_idx)

    # 2. Nội dung câu hỏi (.qtext)
    qtext_el = que.find(class_="qtext")
    qtext = ""
    if qtext_el:
        # Giữ hình ảnh dạng markdown
        for img in qtext_el.find_all("img"):
            src = img.get("src", "")
            alt = img.get("alt", "image")
            img.replace_with(f"\n\n![{alt}]({src})\n\n")
        qtext = qtext_el.get_text("\n", strip=True)

    # 3. Các lựa chọn đáp án (.answer)
    choices = []
    answer_div = que.find(class_="answer")
    if answer_div:
        for row in answer_div.find_all("div", class_=re.compile(r"r[01]")):
            inp = row.find("input")
            checked = inp.has_attr("checked") if inp else False
            mark = "[x]" if checked else "[ ]"

            for img in row.find_all("img"):
                src = img.get("src", "")
                alt = img.get("alt", "image")
                img.replace_with(f" ![{alt}]({src}) ")

            lbl = row.find("label")
            txt = lbl.get_text(" ", strip=True) if lbl else row.get_text(" ", strip=True)
            txt = " ".join(txt.split())
            if txt:
                choices.append(f"- {mark} {txt}")

    # 4. Phản hồi đáp án đúng (nếu là trang review)
    feedback_div = que.find(class_="feedback")
    feedback = ""
    if feedback_div:
        feedback = "\n> **Phản hồi / Giải thích:**\n> " + feedback_div.get_text("\n> ", strip=True) + "\n"

    # Định dạng Markdown
    md = f"### Câu {qno}\n\n{qtext}\n\n"
    if choices:
        md += "\n".join(choices) + "\n\n"
    if feedback:
        md += feedback + "\n"
    md += "---\n"

    num = int(qno) if qno.isdigit() else fallback_idx
    return num, md

def parse_html_page(html, page_idx=0):
    """Trích xuất tất cả câu hỏi xuất hiện trong 1 trang HTML."""
    soup = BeautifulSoup(html, "html.parser")
    que_list = soup.find_all("div", class_="que")
    if not que_list:
        return []
    
    results = []
    for i, que in enumerate(que_list):
        parsed = parse_single_question_element(que, fallback_idx=page_idx + i + 1)
        if parsed:
            results.append(parsed)
    return results

def extract_from_har(har_path):
    """Trích xuất tất cả câu hỏi đã được ghi lại trong file .har."""
    print(f"[*] Đang đọc file HAR: {har_path}...")
    with open(har_path, "r", encoding="utf-8", errors="ignore") as f:
        data = json.load(f)

    entries = data.get("log", {}).get("entries", [])
    questions_map = {}

    for e in entries:
        url = e.get("request", {}).get("url", "")
        if "attempt.php" in url or "review.php" in url:
            status = e.get("response", {}).get("status")
            if status == 200:
                html = e.get("response", {}).get("content", {}).get("text", "")
                if html:
                    parsed_list = parse_html_page(html)
                    for q_num, md_content in parsed_list:
                        questions_map[q_num] = md_content

    return questions_map

def find_cookie_in_ram():
    """Tự động quét bộ nhớ tiến trình Edge/Chrome đang chạy để tìm MoodleSession."""
    cookie_pattern = re.compile(rb"MoodleSession=([a-zA-Z0-9]{15,40})")
    for pid_dir in glob.glob("/proc/[0-9]*"):
        try:
            cmd = open(f"{pid_dir}/cmdline", "rb").read().decode("utf-8", errors="ignore")
            if "msedge" in cmd or "chrome" in cmd:
                with open(f"{pid_dir}/maps", "r") as mf, open(f"{pid_dir}/mem", "rb") as mem:
                    for line in mf:
                        parts = line.strip().split()
                        if len(parts) >= 2 and "rw" in parts[1]:
                            addr = parts[0].split("-")
                            start, end = int(addr[0], 16), int(addr[1], 16)
                            if end - start < 8 * 1024 * 1024:
                                mem.seek(start)
                                chunk = mem.read(end - start)
                                matches = cookie_pattern.findall(chunk)
                                if matches:
                                    return matches[0].decode("latin1")
        except Exception:
            continue
    return None

def fetch_page_worker(session, page_idx, attempt_id, cmid, base_url=BASE_URL, max_retries=3):
    """Worker tải một trang câu hỏi qua HTTP GET."""
    url = f"{base_url}?attempt={attempt_id}&cmid={cmid}&page={page_idx}"
    for _ in range(max_retries):
        try:
            resp = session.get(url, timeout=12)
            if resp.status_code == 200:
                results = parse_html_page(resp.text, page_idx=page_idx)
                if results:
                    return results[0]
            time.sleep(0.5)
        except Exception:
            time.sleep(0.5)
    return page_idx + 1, f"### Câu {page_idx + 1}\n\n*(Không thể tải câu này)*\n\n---\n"

def main():
    parser = argparse.ArgumentParser(description="Moodle Quiz Fetcher & HAR Extractor")
    parser.add_argument("--har", help="Đường dẫn file .har để trích xuất offline (VD: lms.tlu.edu.vn.har)")
    parser.add_argument("--cookie", "-c", help="Cookie MoodleSession để tải live từ server")
    parser.add_argument("--base-url", default=os.environ.get("LMS_BASE_URL", "https://lms.tlu.edu.vn"), help="Origin URL của server LMS (VD: http://127.0.0.1:8000)")
    parser.add_argument("--review", action="store_true", help="Tải từ trang review.php thay vì attempt.php")
    parser.add_argument("--attempt", default=DEFAULT_ATTEMPT_ID, help=f"Attempt ID (mặc định: {DEFAULT_ATTEMPT_ID})")
    parser.add_argument("--cmid", default=DEFAULT_CMID, help=f"cmid (mặc định: {DEFAULT_CMID})")
    parser.add_argument("--total", type=int, default=DEFAULT_TOTAL, help=f"Tổng số câu cần fetch (mặc định: {DEFAULT_TOTAL})")
    parser.add_argument("--threads", "-t", type=int, default=10, help="Số luồng đồng thời (mặc định: 10)")
    parser.add_argument("--output", "-o", default="KiemThu_108_Cau.md", help="Tên file Markdown xuất ra")
    args = parser.parse_args()

    results = {}

    # Chế độ 1: Trích xuất từ file HAR (Offline)
    if args.har:
        if not os.path.exists(args.har):
            print(f"[!] Không tìm thấy file: {args.har}")
            sys.exit(1)
        results = extract_from_har(args.har)
        print(f"[+] Đã trích xuất được {len(results)} câu hỏi từ file HAR!")

    # Chế độ 2: Tải trực tiếp từ server
    else:
        cookie = args.cookie
        if not cookie:
            # Thử tìm tự động từ RAM trình duyệt
            auto_cookie = find_cookie_in_ram()
            if auto_cookie:
                print(f"[+] Đã tự động phát hiện MoodleSession từ trình duyệt: {auto_cookie[:6]}***")
                cookie = f"MoodleSession={auto_cookie}"
            else:
                cookie = input("Nhập Cookie MoodleSession: ").strip()

        if not cookie:
            print("[!] Thiếu Cookie. Không thể kết nối server.")
            sys.exit(1)

        if not cookie.startswith("MoodleSession="):
            cookie = f"MoodleSession={cookie}"

        session = requests.Session()
        session.headers.update(HEADERS)
        session.headers.update({"Cookie": cookie})

        base_origin = args.base_url.rstrip("/")
        quiz_endpoint = "review.php" if args.review else "attempt.php"
        target_url = f"{base_origin}/mod/quiz/{quiz_endpoint}"

        print(f"[*] Bắt đầu fetch {args.total} câu từ {target_url} với {args.threads} luồng...")
        start_t = time.time()
        with ThreadPoolExecutor(max_workers=args.threads) as executor:
            futures = {
                executor.submit(fetch_page_worker, session, p, args.attempt, args.cmid, target_url): p
                for p in range(args.total)
            }
            done = 0
            for fut in as_completed(futures):
                q_num, content = fut.result()
                results[q_num] = content
                done += 1
                print(f"\r[*] Tiến độ: {done}/{args.total} ({(done/args.total)*100:.1f}%)", end="", flush=True)

        print(f"\n[+] Tải hoàn tất trong {time.time() - start_t:.2f} giây!")

    if not results:
        print("[!] Không có dữ liệu câu hỏi nào để ghi.")
        sys.exit(1)

    # Ghi ra Markdown
    with open(args.output, "w", encoding="utf-8") as f:
        f.write("# Bộ câu hỏi Kiểm thử phần mềm - LMS TLU\n\n")
        f.write(f"- Attempt: `{args.attempt}` | cmid: `{args.cmid}`\n")
        f.write(f"- Tổng số câu trích xuất: {len(results)}\n")
        f.write(f"- Thời gian: {time.strftime('%Y-%m-%d %H:%M:%S')}\n\n---\n\n")

        for q_num in sorted(results.keys()):
            f.write(results[q_num] + "\n")

    print(f"[+] Đã lưu toàn bộ vào file: {args.output}")

if __name__ == "__main__":
    main()
