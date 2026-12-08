#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Mock Moodle LMS server built from lms.tlu.edu.vn.har for testing fetch_quiz.py and fetch_quiz.js."""

import argparse
import base64
from email.parser import BytesParser
from email.policy import default as email_policy
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import os
import random
import re
import threading
import time
from urllib.parse import parse_qs, urlparse


DEFAULT_ATTEMPT = "194846"
DEFAULT_CMID = "57242"
DEFAULT_QUBAID = "205990"
DEFAULT_SESSKEY = "UixrwZHoEx"
TOTAL_QUESTIONS = 108
HAR_ORIGIN = "https://lms.tlu.edu.vn"
HAR_ORIGIN_ESCAPED = r"https:\/\/lms.tlu.edu.vn"


def _mock_question_data(page_idx: int) -> tuple[str, list[str]]:
    """Return a deterministic mock question and 4 choices for pages not recorded in the HAR."""
    qno = page_idx + 1
    topics = [
        ("Kiểm thử phân vùng tương đương (Equivalence Partitioning)", "chia miền đầu vào thành các lớp tương đương hợp lệ và không hợp lệ"),
        ("Kiểm thử đơn vị (Unit Testing)", "kiểm tra từng thành phần hoặc hàm độc lập ở mức nhỏ nhất"),
        ("Kiểm thử tích hợp (Integration Testing)", "xác minh sự tương tác và giao tiếp giữa các mô-đun"),
        ("Kiểm thử hệ thống (System Testing)", "đánh giá toàn bộ hệ thống tích hợp theo đặc tả yêu cầu"),
        ("Kiểm thử chấp nhận (Acceptance Testing)", "xác nhận phần mềm đáp ứng nhu cầu nghiệp vụ của người dùng cuối"),
        ("Kiểm thử hồi quy (Regression Testing)", "đảm bảo thay đổi mới không làm hỏng các chức năng hiện có"),
        ("Kiểm thử hộp trắng (White-box Testing)", "thiết kế ca kiểm thử dựa trên cấu trúc bên trong và luồng điều khiển của mã nguồn"),
        ("Kiểm thử đường dẫn cơ sở (Basis Path Testing)", "sử dụng độ phức tạp Cyclomatic để xác định số đường đi độc lập tối thiểu"),
        ("Kiểm thử đột biến (Mutation Testing)", "đánh giá chất lượng bộ test bằng cách đưa lỗi nhỏ vào chương trình"),
        ("Kiểm thử hiệu năng (Performance Testing)", "đo lường thời gian phản hồi, thông lượng và độ ổn định dưới tải"),
    ]
    topic, desc = topics[page_idx % len(topics)]
    prompt = f"[Mock HAR #{qno}] Phát biểu nào mô tả đúng nhất mục đích của {topic}?"
    choices = [
        f"a. Giúp {desc}",
        "b. Chỉ dùng để thay thế hoàn toàn việc phân tích yêu cầu phần mềm",
        "c. Loại bỏ nhu cầu viết tài liệu thiết kế kiến trúc hệ thống",
        "d. Tự động biên dịch mã nguồn sang mã máy tối ưu hơn",
    ]
    return prompt, choices


def _build_question_html(
    page_idx: int,
    slot: int,
    qubaid: str,
    sesskey: str,
    selected_answer: str | None,
    flagged: bool,
    review_mode: bool,
) -> str:
    """Build a Moodle div.que block matching the exact DOM structure in lms.tlu.edu.vn.har."""
    qno = page_idx + 1
    prompt, choices = _mock_question_data(page_idx)
    state_cls = "complete" if review_mode else ("answersaved" if selected_answer not in (None, "-1") else "notyetanswered")
    if review_mode:
        state_text = "Correct" if selected_answer == "0" else "Finished"
    elif selected_answer not in (None, "-1"):
        state_text = "Answer saved"
    else:
        state_text = "Not yet answered"

    flag_val = "1" if flagged else "0"
    flag_checked = ' checked="checked"' if flagged else ""
    flag_alt = "Flagged" if flagged else "Not flagged"
    flag_icon = "flagged" if flagged else "unflagged"

    rows_html = []
    letters = ["a. ", "b. ", "c. ", "d. "]
    for idx, choice_text in enumerate(choices):
        r_cls = "r0" if idx % 2 == 0 else "r1"
        body = choice_text[3:] if choice_text.startswith(letters[idx]) else choice_text
        checked_attr = ' checked="checked"' if selected_answer == str(idx) else ""
        rows_html.append(
            f'<div class="{r_cls}">'
            f'<input type="radio" name="q{qubaid}:{slot}_answer" value="{idx}" id="q{qubaid}:{slot}_answer{idx}" '
            f'aria-labelledby="q{qubaid}:{slot}_answer{idx}_label"{checked_attr} />'
            f'<div class="d-flex w-100" id="q{qubaid}:{slot}_answer{idx}_label" data-region="answer-label">'
            f'<span class="answernumber">{letters[idx]}</span><div class="flex-fill ml-1">{body}</div></div> </div>'
        )

    clear_checked = ' checked="checked"' if selected_answer in (None, "-1") else ""
    feedback_html = ""
    if review_mode:
        feedback_html = (
            '<div class="outcome clearfix"><h4 class="accesshide">Feedback</h4>'
            '<div class="feedback"><div class="specificfeedback">Câu trả lời của bạn đã được ghi nhận.</div>'
            f'<div class="rightanswer">The correct answer is: {choices[0]}</div></div></div>'
        )

    return (
        f'<div id="question-{qubaid}-{slot}" class="que multichoice deferredfeedback {state_cls}">'
        f'<div class="info"><h3 class="no">Question <span class="qno">{qno}</span></h3>'
        f'<div class="state">{state_text}</div><div class="grade">Marked out of 1.00</div>'
        f'<div class="questionflag editable" aria-live="assertive" aria-relevant="text" aria-atomic="true">'
        f'<input type="hidden" name="q{qubaid}:{slot}_:flagged" value="0" />'
        f'<input type="checkbox" id="q{qubaid}:{slot}_:flaggedcheckbox" name="q{qubaid}:{slot}_:flagged" value="{flag_val}"{flag_checked} />'
        f'<input type="hidden" value="qaid={5349700 + qno}&amp;qubaid={qubaid}&amp;qid={284300 + qno}&amp;slot={slot}&amp;checksum=mock&amp;sesskey={sesskey}&amp;newstate=" class="questionflagpostdata" />'
        f'<label id="q{qubaid}:{slot}_:flaggedlabel" for="q{qubaid}:{slot}_:flaggedcheckbox">'
        f'<img src="{HAR_ORIGIN}/theme/image.php/academi/core/1730275553/i/{flag_icon}" alt="{flag_alt}" class="questionflagimage" id="q{qubaid}:{slot}_:flaggedimg" />'
        f'<span>Flag question</span></label>\n</div></div>'
        f'<div class="content"><div class="formulation clearfix"><h4 class="accesshide">Question text</h4>'
        f'<input type="hidden" name="q{qubaid}:{slot}_:sequencecheck" value="1" />'
        f'<div class="qtext">{prompt}</div>'
        f'<div class="ablock no-overflow visual-scroll-x"><div class="answer">'
        + "\n".join(rows_html)
        + '</div>'
        f'<div id="q{qubaid}:{slot}_clearchoice" class="qtype_multichoice_clearchoice sr-only" aria-hidden="true">'
        f'<input type="radio" name="q{qubaid}:{slot}_answer" id="q{qubaid}:{slot}_answer-1" value="-1"{clear_checked} class="sr-only" aria-hidden="true" />'
        f'<label for="q{qubaid}:{slot}_answer-1"><a tabindex="-1" role="button" class="btn btn-link ml-3 mt-n1 mb-n1" href="#">Clear my choice</a></label>'
        f'</div></div></div>{feedback_html}</div></div>'
    )


class HarQuizStore:
    """In-memory index of static assets, HAR quiz pages, and template metadata."""

    def __init__(self, har_path: str):
        with open(har_path, "r", encoding="utf-8", errors="ignore") as f:
            har = json.load(f)

        self.assets_exact: dict[tuple[str, str], tuple[bytes, str]] = {}
        self.assets_by_path: dict[str, tuple[bytes, str]] = {}
        self.har_pages: dict[int, str] = {}
        self.page_to_slot: dict[int, int] = {}

        entries = har.get("log", {}).get("entries", [])
        for entry in entries:
            req = entry.get("request", {})
            res = entry.get("response", {})
            if req.get("method") != "GET" or res.get("status") != 200:
                continue

            url = req.get("url", "")
            parsed = urlparse(url)
            content = res.get("content", {})
            text = content.get("text", "")
            mime = content.get("mimeType") or "application/octet-stream"

            if parsed.path == "/mod/quiz/attempt.php":
                qs = parse_qs(parsed.query)
                page_vals = qs.get("page")
                if page_vals and page_vals[0].isdigit():
                    self.har_pages[int(page_vals[0])] = text
                continue

            if content.get("encoding") == "base64":
                body = base64.b64decode(text)
            else:
                body = text.encode("utf-8")

            self.assets_exact[(parsed.path, parsed.query)] = (body, mime)
            self.assets_by_path.setdefault(parsed.path, (body, mime))

        if not self.har_pages:
            raise ValueError(f"No 200 attempt.php pages found in {har_path}")

        template_page = min(self.har_pages.keys())
        template_html = self.har_pages[template_page]

        for m in re.finditer(
            r'<a [^>]*id="quiznavbutton(\d+)"[^>]*data-quiz-page="(\d+)"',
            template_html,
        ):
            slot = int(m.group(1))
            page = int(m.group(2))
            self.page_to_slot[page] = slot

        # Split template_html into reusable parts for fast O(1) page synthesis.
        title_start = template_html.find("<title>")
        title_end = template_html.find("</title>", title_start) + len("</title>")

        q_start = template_html.find('<div id="question-')
        submit_start = template_html.find('<div class="submitbtns">', q_start)
        form_tail_end = template_html.find("</form>", submit_start) + len("</form>")

        nav_start = template_html.find('<div class="qn_buttons clearfix multipages">', form_tail_end)
        nav_end = template_html.find('</div><div class="othernav">', nav_start) + len("</div>")

        self.tpl_head = template_html[:title_start]
        self.tpl_after_title = template_html[title_end:q_start]
        self.tpl_between_form_and_nav = template_html[form_tail_end:nav_start]
        self.tpl_tail = template_html[nav_end:]

    def _build_nav_html(
        self,
        current_page: int,
        attempt: str,
        cmid: str,
        answers: dict[int, str],
        flags: dict[int, bool],
    ) -> str:
        parts = ['<div class="qn_buttons clearfix multipages">']
        for page_idx in range(TOTAL_QUESTIONS):
            slot = self.page_to_slot.get(page_idx, page_idx + 1)
            qno = page_idx + 1
            answered = slot in answers and answers[slot] != "-1"
            flagged = flags.get(slot, False)
            state_cls = "answersaved" if answered else "notyetanswered"
            state_title = "Answer saved" if answered else "Not yet answered"
            flag_cls = " flagged" if flagged else ""
            flag_txt = "Flagged" if flagged else ""
            if page_idx == current_page:
                cls = f"qnbutton {state_cls} free btn{flag_cls} thispage"
                href = "#"
                this_txt = " This page "
            else:
                cls = f"qnbutton {state_cls} free btn{flag_cls}"
                page_q = f"&amp;page={page_idx}" if page_idx > 0 else ""
                href = f"{HAR_ORIGIN}/mod/quiz/attempt.php?attempt={attempt}&amp;cmid={cmid}{page_q}#"
                this_txt = " "
            parts.append(
                f'<a class="{cls}" id="quiznavbutton{slot}" title="{state_title}" '
                f'data-quiz-page="{page_idx}" href="{href}">'
                f'<span class="thispageholder"></span><span class="trafficlight"></span>'
                f'<span class="accesshide">Question </span>{qno}'
                f'<span class="accesshide">{this_txt}<span class="flagstate">{flag_txt}</span></span></a>'
            )
        parts.append("</div>")
        return "".join(parts)

    def _apply_session_state_to_har_html(
        self,
        html: str,
        page_idx: int,
        slot: int,
        attempt: str,
        cmid: str,
        answers: dict[int, str],
        flags: dict[int, bool],
        review_mode: bool,
    ) -> str:
        selected = answers.get(slot)
        if selected is not None and selected != "-1":
            # Clear default checked on -1 and apply to the chosen option.
            html = re.sub(
                rf'(<input[^>]*name="q{DEFAULT_QUBAID}:{slot}_answer"[^>]*?) checked="checked"',
                r"\1",
                html,
            )
            html = re.sub(
                rf'(<input[^>]*name="q{DEFAULT_QUBAID}:{slot}_answer"[^>]*value="{re.escape(selected)}"[^>]*)>',
                r'\1 checked="checked">',
                html,
            )
            html = html.replace("notyetanswered", "answersaved", 1)
            html = html.replace('<div class="state">Not yet answered</div>', '<div class="state">Answer saved</div>', 1)

        if flags.get(slot):
            html = html.replace(
                f'id="q{DEFAULT_QUBAID}:{slot}_:flaggedcheckbox" name="q{DEFAULT_QUBAID}:{slot}_:flagged" value="1"',
                f'id="q{DEFAULT_QUBAID}:{slot}_:flaggedcheckbox" name="q{DEFAULT_QUBAID}:{slot}_:flagged" value="1" checked="checked"',
                1,
            )

        if review_mode:
            feedback_block = (
                '<div class="outcome clearfix"><h4 class="accesshide">Feedback</h4>'
                '<div class="feedback"><div class="specificfeedback">Câu trả lời của bạn đã được ghi nhận.</div>'
                '<div class="rightanswer">Xem lại từ dữ liệu HAR gốc.</div></div></div>'
            )
            html = html.replace(
                '</div></div><div class="submitbtns">',
                f'{feedback_block}</div></div><div class="submitbtns">',
                1,
            )

        if attempt != DEFAULT_ATTEMPT or cmid != DEFAULT_CMID:
            html = html.replace(f"attempt={DEFAULT_ATTEMPT}", f"attempt={attempt}")
            html = html.replace(f"cmid={DEFAULT_CMID}", f"cmid={cmid}")
            html = html.replace(f'name="attempt" value="{DEFAULT_ATTEMPT}"', f'name="attempt" value="{attempt}"')

        if answers or flags:
            nav_start = html.find('<div class="qn_buttons clearfix multipages">')
            nav_end = html.find('</div><div class="othernav">', nav_start) + len("</div>")
            if nav_start != -1 and nav_end > nav_start:
                nav_html = self._build_nav_html(page_idx, attempt, cmid, answers, flags)
                html = html[:nav_start] + nav_html + html[nav_end:]
        return html

    def render_page(
        self,
        page_idx: int,
        attempt: str,
        cmid: str,
        host_origin: str,
        answers: dict[int, str],
        flags: dict[int, bool],
        review_mode: bool = False,
        strict_har: bool = False,
    ) -> str | None:
        """Render attempt.php or review.php HTML with URLs rewritten to host_origin."""
        if page_idx < 0 or page_idx >= TOTAL_QUESTIONS:
            return None

        slot = self.page_to_slot.get(page_idx, page_idx + 1)

        if page_idx in self.har_pages:
            html = self._apply_session_state_to_har_html(
                self.har_pages[page_idx], page_idx, slot, attempt, cmid, answers, flags, review_mode
            )
        else:
            if strict_har:
                return None

            title_html = f"<title>Bài kiểm tra 1 (page {page_idx + 1} of {TOTAL_QUESTIONS})</title>"
            que_html = _build_question_html(
                page_idx=page_idx,
                slot=slot,
                qubaid=DEFAULT_QUBAID,
                sesskey=DEFAULT_SESSKEY,
                selected_answer=answers.get(slot),
                flagged=flags.get(slot, False),
                review_mode=review_mode,
            )

            btns = []
            if page_idx > 0:
                btns.append(
                    '<input type="submit" name="previous" value="Previous page" '
                    'class="mod_quiz-prev-nav btn btn-secondary" id="mod_quiz-prev-nav" />'
                )
            if page_idx < TOTAL_QUESTIONS - 1:
                btns.append(
                    '<input type="submit" name="next" value="Next page" '
                    'class="mod_quiz-next-nav btn btn-primary" id="mod_quiz-next-nav" />'
                )
            else:
                btns.append(
                    '<input type="submit" name="next" value="Finish attempt ..." '
                    'class="mod_quiz-next-nav btn btn-primary" id="mod_quiz-next-nav" />'
                )

            nextpage = page_idx + 1 if page_idx < TOTAL_QUESTIONS - 1 else -1
            form_tail = (
                f'<div class="submitbtns">{"".join(btns)}</div>'
                f'<input type="hidden" name="attempt" value="{attempt}" />'
                f'<input type="hidden" name="thispage" value="{page_idx}" id="followingpage" />'
                f'<input type="hidden" name="nextpage" value="{nextpage}" />'
                f'<input type="hidden" name="timeup" value="0" id="timeup" />'
                f'<input type="hidden" name="sesskey" value="{DEFAULT_SESSKEY}" />'
                f'<input type="hidden" name="scrollpos" value="" id="scrollpos" />'
                f'<input type="hidden" name="slots" value="{slot}" />'
                f"</div></form>"
            )

            nav_html = self._build_nav_html(page_idx, attempt, cmid, answers, flags)
            after_title = self.tpl_after_title
            if attempt != DEFAULT_ATTEMPT or cmid != DEFAULT_CMID:
                after_title = after_title.replace(f"attempt={DEFAULT_ATTEMPT}", f"attempt={attempt}").replace(
                    f"cmid={DEFAULT_CMID}", f"cmid={cmid}"
                )

            html = (
                self.tpl_head
                + title_html
                + after_title
                + que_html
                + form_tail
                + self.tpl_between_form_and_nav
                + nav_html
                + self.tpl_tail
            )

        escaped_origin = host_origin.replace("/", r"\/")
        return html.replace(HAR_ORIGIN, host_origin).replace(HAR_ORIGIN_ESCAPED, escaped_origin)


class SessionState:
    """Thread-safe quiz state keyed by (session_id, attempt)."""

    def __init__(self):
        self._lock = threading.Lock()
        self._answers: dict[tuple[str, str], dict[int, str]] = {}
        self._flags: dict[tuple[str, str], dict[int, bool]] = {}

    def get(self, session_id: str, attempt: str) -> tuple[dict[int, str], dict[int, bool]]:
        with self._lock:
            key = (session_id, attempt)
            return dict(self._answers.get(key, {})), dict(self._flags.get(key, {}))

    def update(self, session_id: str, attempt: str, form_fields: dict[str, list[str]]) -> None:
        with self._lock:
            key = (session_id, attempt)
            ans = self._answers.setdefault(key, {})
            flg = self._flags.setdefault(key, {})
            for name, values in form_fields.items():
                if not values:
                    continue
                val = values[-1]
                m_ans = re.match(r"q\d+:(\d+)_answer$", name)
                if m_ans:
                    ans[int(m_ans.group(1))] = val
                    continue
                m_flg = re.match(r"q\d+:(\d+)_:flagged$", name)
                if m_flg:
                    flg[int(m_flg.group(1))] = val == "1"


def _parse_post_fields(content_type: str, body: bytes) -> dict[str, list[str]]:
    """Parse multipart/form-data or application/x-www-form-urlencoded request bodies."""
    if "multipart/form-data" in content_type:
        raw = f"Content-Type: {content_type}\r\nMIME-Version: 1.0\r\n\r\n".encode("utf-8") + body
        msg = BytesParser(policy=email_policy).parsebytes(raw)
        fields: dict[str, list[str]] = {}
        if msg.is_multipart():
            for part in msg.iter_parts():
                name = part.get_param("name", header="content-disposition")
                if name:
                    payload = part.get_payload(decode=True)
                    val = payload.decode("utf-8", errors="replace") if payload is not None else ""
                    fields.setdefault(name, []).append(val)
        return fields

    decoded = body.decode("utf-8", errors="replace")
    return parse_qs(decoded, keep_blank_values=True)


class MockMoodleServer(ThreadingHTTPServer):
    allow_reuse_address = True

    def __init__(self, server_address, RequestHandlerClass, store: HarQuizStore, config: argparse.Namespace):
        self.store = store
        self.config = config
        self.sessions = SessionState()
        super().__init__(server_address, RequestHandlerClass)


class MockMoodleHandler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, format: str, *args) -> None:
        if not self.server.config.quiet:
            super().log_message(format, *args)

    def _host_origin(self) -> str:
        host = self.headers.get("Host") or f"{self.server.config.host}:{self.server.config.port}"
        return f"http://{host}"

    def _get_moodle_session(self) -> str | None:
        cookie_hdr = self.headers.get("Cookie", "")
        if not cookie_hdr:
            return None
        cookie = SimpleCookie()
        cookie.load(cookie_hdr)
        morsel = cookie.get("MoodleSession")
        return morsel.value if morsel and morsel.value else None

    def _send_common_headers(self, content_type: str, content_length: int, extra_headers: dict[str, str] | None = None):
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(content_length))
        self.send_header("Server", "Microsoft-IIS/10.0")
        self.send_header("X-Powered-By", "PHP/7.4.13")
        origin = self.headers.get("Origin")
        if origin:
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Access-Control-Allow-Credentials", "true")
        if extra_headers:
            for k, v in extra_headers.items():
                self.send_header(k, v)

    def _send_bytes(self, status: int, body: bytes, content_type: str, extra_headers: dict[str, str] | None = None):
        self.send_response(status)
        self._send_common_headers(content_type, len(body), extra_headers)
        self.end_headers()
        if body:
            self.wfile.write(body)

    def _send_redirect(self, location: str, extra_headers: dict[str, str] | None = None):
        self.send_response(303)
        self._send_common_headers("text/html; charset=utf-8", 0, extra_headers)
        self.send_header("Location", location)
        self.end_headers()

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", self.headers.get("Origin", "*"))
        self.send_header("Access-Control-Allow-Credentials", "true")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Cookie")
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path
        qs = parse_qs(parsed.query)
        cfg = self.server.config
        host_origin = self._host_origin()

        if path == "/":
            self._send_redirect(f"{host_origin}/mod/quiz/attempt.php?attempt={DEFAULT_ATTEMPT}&cmid={DEFAULT_CMID}&page=11")
            return

        if path == "/login/index.php":
            html = (
                "<!DOCTYPE html><html><head><meta charset='utf-8'><title>Log in - Mock LMS TLU</title></head>"
                "<body style='font-family:sans-serif;max-width:420px;margin:4rem auto;'>"
                "<h2>Mock LMS TLU Login</h2>"
                "<form method='post' action='/login/index.php'>"
                "<p><label>Username <input name='username' value='student'></label></p>"
                "<p><label>Password <input type='password' name='password' value='password'></label></p>"
                "<button type='submit'>Log in</button></form></body></html>"
            ).encode("utf-8")
            self._send_bytes(200, html, "text/html; charset=utf-8")
            return

        if path in ("/mod/quiz/attempt.php", "/mod/quiz/review.php"):
            session_id = self._get_moodle_session()
            extra_headers: dict[str, str] = {
                "Cache-Control": "no-store, no-cache, must-revalidate,post-check=0, pre-check=0, no-transform",
                "Pragma": "no-cache",
            }
            if cfg.require_auth and not session_id:
                self._send_redirect(f"{host_origin}/login/index.php")
                return
            if not session_id:
                session_id = f"mock_session_{DEFAULT_ATTEMPT}"
                extra_headers["Set-Cookie"] = f"MoodleSession={session_id}; Path=/"

            if cfg.delay_ms > 0:
                time.sleep(cfg.delay_ms / 1000.0)
            if cfg.fail_rate > 0 and random.random() < cfg.fail_rate:
                self._send_bytes(500, b"Internal Server Error (simulated)", "text/plain; charset=utf-8")
                return

            attempt = qs.get("attempt", [DEFAULT_ATTEMPT])[0]
            cmid = qs.get("cmid", [DEFAULT_CMID])[0]
            try:
                page_idx = int(qs.get("page", ["0"])[0])
            except ValueError:
                self._send_bytes(400, b"Invalid page parameter", "text/plain; charset=utf-8")
                return

            answers, flags = self.server.sessions.get(session_id, attempt)
            html = self.server.store.render_page(
                page_idx=page_idx,
                attempt=attempt,
                cmid=cmid,
                host_origin=host_origin,
                answers=answers,
                flags=flags,
                review_mode=(path == "/mod/quiz/review.php"),
                strict_har=cfg.strict_har,
            )
            if html is None:
                self._send_bytes(404, b"Quiz page not found", "text/plain; charset=utf-8")
                return

            self._send_bytes(200, html.encode("utf-8"), "text/html; charset=utf-8", extra_headers)
            return

        if path == "/mod/quiz/summary.php":
            attempt = qs.get("attempt", [DEFAULT_ATTEMPT])[0]
            cmid = qs.get("cmid", [DEFAULT_CMID])[0]
            html = (
                "<!DOCTYPE html><html><head><meta charset='utf-8'><title>Summary of attempt</title></head>"
                "<body style='font-family:sans-serif;max-width:600px;margin:3rem auto;'>"
                f"<h2>Summary of attempt ({attempt})</h2>"
                f"<p><a href='{host_origin}/mod/quiz/attempt.php?attempt={attempt}&cmid={cmid}&page=0'>Return to attempt</a></p>"
                f"<p><a href='{host_origin}/mod/quiz/review.php?attempt={attempt}&cmid={cmid}&page=0'>Submit all and finish (View Review)</a></p>"
                "</body></html>"
            ).encode("utf-8")
            self._send_bytes(200, html, "text/html; charset=utf-8")
            return

        asset = self.server.store.assets_exact.get((path, parsed.query)) or self.server.store.assets_by_path.get(path)
        if asset is not None:
            body, mime = asset
            self._send_bytes(200, body, mime)
            return

        self._send_bytes(404, b"Not Found", "text/plain; charset=utf-8")

    def do_POST(self):
        parsed = urlparse(self.path)
        path = parsed.path
        qs = parse_qs(parsed.query)
        host_origin = self._host_origin()

        content_len = int(self.headers.get("Content-Length", "0") or 0)
        body = self.rfile.read(content_len) if content_len > 0 else b""

        if path == "/login/index.php":
            session_id = f"mock_session_{DEFAULT_ATTEMPT}"
            self._send_redirect(
                f"{host_origin}/mod/quiz/attempt.php?attempt={DEFAULT_ATTEMPT}&cmid={DEFAULT_CMID}&page=11",
                extra_headers={"Set-Cookie": f"MoodleSession={session_id}; Path=/"},
            )
            return

        if path == "/mod/quiz/processattempt.php":
            session_id = self._get_moodle_session() or f"mock_session_{DEFAULT_ATTEMPT}"
            fields = _parse_post_fields(self.headers.get("Content-Type", ""), body)
            attempt = (fields.get("attempt") or [DEFAULT_ATTEMPT])[0]
            cmid = qs.get("cmid", [DEFAULT_CMID])[0]
            self.server.sessions.update(session_id, attempt, fields)

            try:
                this_page = int((fields.get("thispage") or ["0"])[0])
            except ValueError:
                this_page = 0

            if "previous" in fields:
                target_page = max(0, this_page - 1)
            else:
                try:
                    target_page = int((fields.get("nextpage") or [str(this_page + 1)])[0])
                except ValueError:
                    target_page = this_page + 1

            if target_page < 0 or target_page >= TOTAL_QUESTIONS:
                self._send_redirect(f"{host_origin}/mod/quiz/summary.php?attempt={attempt}&cmid={cmid}")
            else:
                self._send_redirect(
                    f"{host_origin}/mod/quiz/attempt.php?attempt={attempt}&cmid={cmid}&page={target_page}"
                )
            return

        self._send_bytes(404, b"Not Found", "text/plain; charset=utf-8")


def main():
    default_har = os.path.join(os.path.dirname(os.path.abspath(__file__)), "lms.tlu.edu.vn.har")
    parser = argparse.ArgumentParser(description="Mock Moodle LMS TLU Server from HAR")
    parser.add_argument("--har", default=default_har, help="Path to HAR file (default: lms.tlu.edu.vn.har)")
    parser.add_argument("--host", default="127.0.0.1", help="Bind host (default: 127.0.0.1)")
    parser.add_argument("--port", type=int, default=8000, help="Bind port (default: 8000)")
    parser.add_argument("--strict-har", action="store_true", help="Only serve the 9 pages recorded in the HAR (11..19)")
    parser.add_argument("--require-auth", action="store_true", help="Require MoodleSession cookie and redirect to /login/index.php")
    parser.add_argument("--delay-ms", type=int, default=0, help="Artificial per-page delay in ms")
    parser.add_argument("--fail-rate", type=float, default=0.0, help="Simulated HTTP 500 probability (0.0 - 1.0)")
    parser.add_argument("--quiet", action="store_true", help="Suppress HTTP request logs")
    args = parser.parse_args()

    print(f"[*] Loading HAR from {args.har}...")
    store = HarQuizStore(args.har)
    har_pages_str = ", ".join(str(p) for p in sorted(store.har_pages.keys()))
    print(f"[+] Loaded {len(store.assets_exact)} assets and {len(store.har_pages)} HAR quiz pages (pages: {har_pages_str})")
    mode = "strict HAR only" if args.strict_har else f"HAR + synthesized ({TOTAL_QUESTIONS} pages)"
    print(f"[*] Mode: {mode} | Auth required: {args.require_auth}")

    server = MockMoodleServer((args.host, args.port), MockMoodleHandler, store, args)
    base_url = f"http://{args.host}:{args.port}"
    print(f"[+] Mock LMS TLU listening on {base_url}")
    print(f"[+] Quiz URL (for fetch_quiz.js): {base_url}/mod/quiz/attempt.php?attempt={DEFAULT_ATTEMPT}&cmid={DEFAULT_CMID}&page=11")
    print(f"[+] Test fetch_quiz.py: python3 fetch_quiz.py --base-url {base_url} --cookie mock")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n[*] Shutting down mock server.")
        server.server_close()


if __name__ == "__main__":
    main()
