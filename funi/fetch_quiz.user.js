// ==UserScript==
// @name         TLU Moodle Quiz Fetcher (Copy & Export)
// @namespace    https://lms.tlu.edu.vn/
// @version      1.1.0
// @description  Non-intrusive background quiz fetcher with compact corner pill, one-tap clipboard copy, and optional preview drawer.
// @match        https://lms.tlu.edu.vn/mod/quiz/attempt.php*
// @match        https://lms.tlu.edu.vn/mod/quiz/review.php*
// @match        http://127.0.0.1:*/mod/quiz/attempt.php*
// @match        http://127.0.0.1:*/mod/quiz/review.php*
// @match        http://localhost:*/mod/quiz/attempt.php*
// @match        http://localhost:*/mod/quiz/review.php*
// @grant        GM_setClipboard
// @run-at       document-idle
// ==/UserScript==

(function () {
    'use strict';

    if (document.getElementById('tlu-quiz-fetch-bar')) return;

    const DEFAULT_TOTAL_PAGES = 108;
    const CONCURRENCY = 10;

    function injectStyles() {
        if (document.getElementById('tlu-quiz-fetch-styles')) return;
        const style = document.createElement('style');
        style.id = 'tlu-quiz-fetch-styles';
        style.textContent = `
            #tlu-quiz-fetch-bar {
                position: fixed;
                inset-block-end: max(0.75rem, env(safe-area-inset-bottom));
                inset-inline-end: max(0.75rem, env(safe-area-inset-right));
                z-index: 99999;
                display: flex;
                align-items: center;
                gap: 0.35rem;
                padding: 0.3rem;
                border-radius: 999px;
                background: rgba(24, 28, 34, 0.92);
                color: #f0f6fc;
                border: 1px solid rgba(255, 255, 255, 0.16);
                box-shadow: 0 6px 20px rgba(0, 0, 0, 0.32);
                backdrop-filter: blur(8px);
                font: 600 13px/1.2 system-ui, -apple-system, sans-serif;
            }
            .tlu-qf-pill-btn {
                position: relative;
                overflow: hidden;
                min-inline-size: 36px;
                min-block-size: 36px;
                padding: 0.45rem 0.85rem;
                border: 0;
                border-radius: 999px;
                background: #0d6efd;
                color: #fff;
                font: inherit;
                cursor: pointer;
                touch-action: manipulation;
                white-space: nowrap;
            }
            .tlu-qf-pill-btn[data-state="fetching"] {
                background: #21262d;
                color: #e6edf3;
                cursor: progress;
            }
            .tlu-qf-pill-btn[data-state="ready"] {
                background: #1f883d;
            }
            .tlu-qf-pill-btn[data-state="copied"] {
                background: #0969da;
            }
            .tlu-qf-pill-btn::before {
                content: "";
                position: absolute;
                inset-block: 0;
                inset-inline-start: 0;
                inline-size: var(--qf-progress, 0%);
                background: rgba(13, 110, 253, 0.45);
                transition: inline-size 120ms linear;
                pointer-events: none;
            }
            .tlu-qf-pill-btn span {
                position: relative;
                z-index: 1;
            }
            .tlu-qf-icon-btn {
                min-inline-size: 34px;
                min-block-size: 34px;
                padding: 0 0.55rem;
                border: 0;
                border-radius: 999px;
                background: rgba(255, 255, 255, 0.1);
                color: #f0f6fc;
                font: inherit;
                cursor: pointer;
                touch-action: manipulation;
            }
            .tlu-qf-icon-btn:hover {
                background: rgba(255, 255, 255, 0.18);
            }
            .tlu-qf-icon-btn[hidden] {
                display: none;
            }
            .tlu-qf-items {
                display: flex;
                align-items: center;
                gap: 0.35rem;
            }
            #tlu-quiz-fetch-bar[data-collapsed="true"] {
                padding: 0.25rem;
            }
            #tlu-quiz-fetch-bar[data-collapsed="true"] .tlu-qf-items {
                display: none;
            }
            #tlu-qf-toggle {
                font-size: 15px;
                line-height: 1;
            }
            #tlu-quiz-fetch-drawer {
                position: fixed;
                inset-block-start: auto;
                inset-inline-start: auto;
                inset-block-end: calc(max(0.75rem, env(safe-area-inset-bottom)) + 3.4rem);
                inset-inline-end: max(0.75rem, env(safe-area-inset-right));
                margin: 0;
                width: min(92vw, 420px);
                max-height: 55dvh;
                padding: 0.85rem;
                border: 1px solid rgba(255, 255, 255, 0.16);
                border-radius: 12px;
                background: #161b22;
                color: #e6edf3;
                font: 13px/1.45 system-ui, -apple-system, sans-serif;
                box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
                z-index: 99998;
            }
            #tlu-quiz-fetch-drawer[open],
            #tlu-quiz-fetch-drawer:popover-open {
                display: flex;
                flex-direction: column;
                gap: 0.6rem;
            }
            .tlu-qf-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 0.5rem;
            }
            .tlu-qf-header h2 {
                margin: 0;
                font-size: 0.92rem;
                font-weight: 700;
            }
            .tlu-qf-close {
                min-inline-size: 30px;
                min-block-size: 30px;
                border: 1px solid rgba(255, 255, 255, 0.18);
                border-radius: 8px;
                background: #21262d;
                color: #e6edf3;
                font-size: 14px;
                cursor: pointer;
            }
            .tlu-qf-textarea {
                width: 100%;
                min-height: 160px;
                flex: 1 1 auto;
                box-sizing: border-box;
                padding: 0.55rem;
                border: 1px solid rgba(255, 255, 255, 0.16);
                border-radius: 8px;
                background: #0d1117;
                color: #e6edf3;
                font: 12px/1.4 ui-monospace, SFMono-Regular, Menlo, monospace;
                resize: vertical;
            }
            .tlu-qf-actions {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 0.45rem;
            }
            .tlu-qf-btn {
                min-inline-size: 40px;
                min-block-size: 34px;
                padding: 0.4rem 0.75rem;
                border: 1px solid rgba(255, 255, 255, 0.18);
                border-radius: 8px;
                background: #21262d;
                color: #e6edf3;
                font: 600 13px/1.2 system-ui, -apple-system, sans-serif;
                cursor: pointer;
                touch-action: manipulation;
            }
            .tlu-qf-btn-primary {
                border-color: #0d6efd;
                background: #0d6efd;
                color: #fff;
            }
            .tlu-qf-tip {
                font-size: 12px;
                font-weight: 600;
                color: #3fb950;
            }
            .tlu-qf-btn[data-failed] + .tlu-qf-tip {
                color: #f85149;
            }
        `;
        document.head.appendChild(style);
    }

    function detectTotalPages() {
        const navBtns = document.querySelectorAll('#mod_quiz_navblock .qnbutton[data-quiz-page]');
        let maxPage = -1;
        navBtns.forEach((btn) => {
            const p = parseInt(btn.getAttribute('data-quiz-page'), 10);
            if (!Number.isNaN(p) && p > maxPage) maxPage = p;
        });
        return maxPage >= 0 ? maxPage + 1 : DEFAULT_TOTAL_PAGES;
    }

    function extractTextWithImages(el, inlineImages) {
        if (!el) return '';
        const clone = el.cloneNode(true);
        clone.querySelectorAll('img').forEach((img) => {
            const alt = img.getAttribute('alt') || 'image';
            const src = img.getAttribute('src') || '';
            const md = inlineImages ? ` ![${alt}](${src}) ` : `\n\n![${alt}](${src})\n\n`;
            img.replaceWith(document.createTextNode(md));
        });
        clone.querySelectorAll('br').forEach((br) => br.replaceWith(document.createTextNode('\n')));
        return (clone.innerText || clone.textContent || '').trim();
    }

    function parseQuestionsFromHtml(html, pageIndex) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const queNodes = doc.querySelectorAll('.que');
        if (!queNodes.length) {
            return [{
                num: pageIndex + 1,
                content: `### Câu ${pageIndex + 1}\n\n*(Không tìm thấy nội dung)*\n\n---\n`
            }];
        }

        const parsed = [];
        queNodes.forEach((que, idx) => {
            const fallbackNum = pageIndex + idx + 1;
            const qnoEl = que.querySelector('.qno');
            const qno = qnoEl ? qnoEl.textContent.trim() : String(fallbackNum);
            const num = parseInt(qno, 10) || fallbackNum;

            const qtext = extractTextWithImages(que.querySelector('.qtext'), false);

            const choices = [];
            const answerDiv = que.querySelector('.answer');
            if (answerDiv) {
                answerDiv.querySelectorAll('div[class*="r0"], div[class*="r1"]').forEach((row) => {
                    const input = row.querySelector('input');
                    const isChecked = !!(input && (input.checked || input.hasAttribute('checked')));
                    const mark = isChecked ? '[x]' : '[ ]';
                    const label = row.querySelector('label') || row;
                    const txt = extractTextWithImages(label, true).replace(/\s+/g, ' ').trim();
                    if (txt) choices.push(`- ${mark} ${txt}`);
                });
            }

            let feedback = '';
            const feedbackDiv = que.querySelector('.feedback');
            if (feedbackDiv) {
                const fbText = extractTextWithImages(feedbackDiv, false)
                    .split('\n')
                    .map((line) => line.trim())
                    .filter(Boolean)
                    .join('\n> ');
                if (fbText) feedback = `\n> **Phản hồi / Giải thích:**\n> ${fbText}\n`;
            }

            let md = `### Câu ${qno}\n\n${qtext}\n\n`;
            if (choices.length) md += `${choices.join('\n')}\n\n`;
            if (feedback) md += `${feedback}\n`;
            md += '---\n';

            parsed.push({ num, content: md });
        });

        return parsed;
    }

    function legacyCopy(text) {
        const previousFocus = document.activeElement;
        const field = Object.assign(document.createElement('textarea'), { value: text });
        field.setAttribute('readonly', '');
        field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0;';
        document.body.append(field);
        field.focus();
        field.select();
        field.setSelectionRange(0, text.length);
        try {
            return document.execCommand('copy');
        } catch {
            return false;
        } finally {
            field.remove();
            previousFocus?.focus?.({ preventScroll: true });
        }
    }

    async function writeClipboard(text, fromUserGesture) {
        if (typeof GM_setClipboard === 'function') {
            try {
                GM_setClipboard(text, 'text');
                return true;
            } catch {
                // Fall through to Web Clipboard APIs
            }
        }
        if (navigator.clipboard && window.isSecureContext) {
            try {
                await navigator.clipboard.writeText(text);
                return true;
            } catch {
                // Fall through to legacyCopy when triggered by a user gesture
            }
        }
        return fromUserGesture ? legacyCopy(text) : false;
    }

    function downloadMarkdown(text, filename) {
        const blob = new Blob([text], { type: 'text/markdown;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    injectStyles();

    const bar = document.createElement('div');
    bar.id = 'tlu-quiz-fetch-bar';
    bar.innerHTML = `
        <div class="tlu-qf-items">
            <button type="button" class="tlu-qf-pill-btn" id="tlu-qf-main"><span>Fetch Quiz</span></button>
            <button type="button" class="tlu-qf-icon-btn" id="tlu-qf-preview" title="Xem trước / Tải về" aria-label="Xem trước" hidden>📄</button>
            <button type="button" class="tlu-qf-icon-btn" id="tlu-qf-dl-mini" title="Tải .md" aria-label="Tải Markdown" hidden>⬇</button>
        </div>
        <button type="button" class="tlu-qf-icon-btn" id="tlu-qf-toggle" aria-expanded="true" aria-label="Thu gọn thanh công cụ" title="Thu gọn">▸</button>
    `;
    document.body.appendChild(bar);

    const drawer = document.createElement('dialog');
    drawer.id = 'tlu-quiz-fetch-drawer';
    const supportsPopover = Object.hasOwn(HTMLElement.prototype, 'popover');
    if (supportsPopover) drawer.setAttribute('popover', 'manual');
    drawer.setAttribute('aria-labelledby', 'tlu-qf-title');
    drawer.innerHTML = `
        <div class="tlu-qf-header">
            <h2 id="tlu-qf-title">TLU Quiz Markdown</h2>
            <button type="button" class="tlu-qf-close" id="tlu-qf-close" aria-label="Đóng">✕</button>
        </div>
        <textarea class="tlu-qf-textarea" id="tlu-qf-output" readonly placeholder="Markdown sẽ xuất hiện ở đây..."></textarea>
        <div class="tlu-qf-actions">
            <button type="button" class="tlu-qf-btn tlu-qf-btn-primary" id="tlu-qf-copy">Copy Clipboard</button>
            <span class="tlu-qf-tip" id="tlu-qf-tip" role="status"></span>
            <button type="button" class="tlu-qf-btn" id="tlu-qf-download">Download .md</button>
            <button type="button" class="tlu-qf-btn" id="tlu-qf-refetch">Fetch lại</button>
        </div>
    `;
    document.body.appendChild(drawer);

    const mainBtn = bar.querySelector('#tlu-qf-main');
    const mainLabel = mainBtn.querySelector('span');
    const previewBtn = bar.querySelector('#tlu-qf-preview');
    const dlMiniBtn = bar.querySelector('#tlu-qf-dl-mini');
    const toggleBtn = bar.querySelector('#tlu-qf-toggle');
    const closeBtn = drawer.querySelector('#tlu-qf-close');
    const outputEl = drawer.querySelector('#tlu-qf-output');
    const copyBtn = drawer.querySelector('#tlu-qf-copy');
    const tipEl = drawer.querySelector('#tlu-qf-tip');
    const downloadBtn = drawer.querySelector('#tlu-qf-download');
    const refetchBtn = drawer.querySelector('#tlu-qf-refetch');

    let cachedMarkdown = '';
    let totalCount = 0;
    let isFetching = false;
    let isCollapsed = false;
    let lastPct = 0;
    let tipTimer = null;

    function updateToggleLabel() {
        toggleBtn.setAttribute('aria-expanded', String(!isCollapsed));
        toggleBtn.setAttribute('aria-label', isCollapsed ? 'Mở rộng thanh công cụ' : 'Thu gọn thanh công cụ');
        toggleBtn.title = isCollapsed ? 'Mở rộng' : 'Thu gọn';
        if (!isCollapsed) {
            toggleBtn.textContent = '▸';
        } else if (isFetching) {
            toggleBtn.textContent = `◂ ${lastPct}%`;
        } else {
            toggleBtn.textContent = '◂';
        }
    }

    function setCollapsed(collapsed) {
        isCollapsed = collapsed;
        bar.dataset.collapsed = collapsed ? 'true' : 'false';
        if (collapsed && isDrawerOpen()) toggleDrawer(false);
        updateToggleLabel();
    }

    function isDrawerOpen() {
        return supportsPopover ? drawer.matches(':popover-open') : drawer.open;
    }

    function toggleDrawer(forceOpen) {
        const open = typeof forceOpen === 'boolean' ? forceOpen : !isDrawerOpen();
        if (supportsPopover) {
            if (open && !isDrawerOpen()) drawer.showPopover();
            if (!open && isDrawerOpen()) drawer.hidePopover();
        } else {
            if (open && !drawer.open) drawer.show();
            if (!open && drawer.open) drawer.close();
        }
    }

    function showCopyFeedback(ok, customMsg) {
        clearTimeout(tipTimer);
        copyBtn.removeAttribute('data-copied');
        copyBtn.removeAttribute('data-failed');
        copyBtn.setAttribute(ok ? 'data-copied' : 'data-failed', '');
        tipEl.textContent = customMsg || (ok ? 'Copied!' : 'Copy failed');

        if (ok && cachedMarkdown) {
            mainBtn.dataset.state = 'copied';
            mainLabel.textContent = `✓ Copied (${totalCount})`;
        }

        tipTimer = setTimeout(() => {
            copyBtn.removeAttribute('data-copied');
            copyBtn.removeAttribute('data-failed');
            tipEl.textContent = '';
            if (cachedMarkdown && !isFetching) {
                mainBtn.dataset.state = 'ready';
                mainLabel.textContent = `Copy (${totalCount} câu)`;
            }
        }, 3000);
    }

    async function runFetch() {
        if (isFetching) return;
        isFetching = true;
        cachedMarkdown = '';
        outputEl.value = '';
        tipEl.textContent = '';
        previewBtn.hidden = true;
        dlMiniBtn.hidden = true;

        const urlParams = new URLSearchParams(window.location.search);
        const attempt = urlParams.get('attempt') || '194846';
        const cmid = urlParams.get('cmid') || '57242';
        const totalPages = detectTotalPages();
        const origin = (window.location.origin && window.location.origin !== 'null')
            ? window.location.origin
            : 'https://lms.tlu.edu.vn';
        const quizPath = /\/mod\/quiz\/(attempt|review)\.php$/.test(window.location.pathname)
            ? window.location.pathname
            : '/mod/quiz/attempt.php';
        const baseUrl = `${origin}${quizPath}?attempt=${encodeURIComponent(attempt)}&cmid=${encodeURIComponent(cmid)}&page=`;

        const results = new Map();
        let completed = 0;

        lastPct = 0;
        mainBtn.dataset.state = 'fetching';
        mainBtn.style.setProperty('--qf-progress', '0%');
        mainLabel.textContent = `Fetching 0/${totalPages}`;
        updateToggleLabel();

        async function fetchPage(pageIndex) {
            try {
                const res = await fetch(`${baseUrl}${pageIndex}`, { credentials: 'include' });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const html = await res.text();
                for (const item of parseQuestionsFromHtml(html, pageIndex)) {
                    results.set(item.num, item.content);
                }
            } catch (err) {
                results.set(
                    pageIndex + 1,
                    `### Câu ${pageIndex + 1}\n\n*(Lỗi tải câu hỏi: ${err.message})*\n\n---\n`
                );
            } finally {
                completed++;
                lastPct = Math.round((completed / totalPages) * 100);
                mainBtn.style.setProperty('--qf-progress', `${lastPct}%`);
                mainLabel.textContent = `Fetching ${completed}/${totalPages} (${lastPct}%)`;
                if (isCollapsed) updateToggleLabel();
            }
        }

        const queue = Array.from({ length: totalPages }, (_, i) => i);
        async function worker() {
            while (queue.length > 0) {
                await fetchPage(queue.shift());
            }
        }

        await Promise.all(Array.from({ length: Math.min(CONCURRENCY, totalPages) }, () => worker()));

        const sortedKeys = Array.from(results.keys()).sort((a, b) => a - b);
        totalCount = sortedKeys.length;
        let md = `# Bộ câu hỏi Kiểm thử phần mềm - ${totalCount} câu\n\n`;
        md += `- Nguồn: LMS TLU (Attempt: \`${attempt}\`, cmid: \`${cmid}\`)\n`;
        md += `- Thời gian xuất: ${new Date().toLocaleString('vi-VN')}\n\n---\n\n`;
        for (const k of sortedKeys) {
            md += `${results.get(k)}\n`;
        }

        cachedMarkdown = md;
        outputEl.value = md;
        isFetching = false;
        mainBtn.style.setProperty('--qf-progress', '0%');
        previewBtn.hidden = false;
        dlMiniBtn.hidden = false;
        updateToggleLabel();

        const autoCopied = await writeClipboard(cachedMarkdown, false);
        if (autoCopied) {
            showCopyFeedback(true, 'Đã copy tự động!');
        } else {
            mainBtn.dataset.state = 'ready';
            mainLabel.textContent = `Tap to Copy (${totalCount})`;
        }
    }

    toggleBtn.addEventListener('click', () => setCollapsed(!isCollapsed));

    mainBtn.addEventListener('click', async () => {
        if (isFetching) return;
        if (!cachedMarkdown) {
            runFetch();
            return;
        }
        const ok = await writeClipboard(cachedMarkdown, true);
        showCopyFeedback(ok, ok ? 'Copied!' : 'Copy failed — mở 📄 để copy');
    });

    previewBtn.addEventListener('click', () => toggleDrawer());
    closeBtn.addEventListener('click', () => toggleDrawer(false));

    dlMiniBtn.addEventListener('click', () => {
        if (cachedMarkdown) downloadMarkdown(cachedMarkdown, 'KiemThu_Quiz.md');
    });

    copyBtn.addEventListener('click', async () => {
        const text = cachedMarkdown || outputEl.value;
        if (!text) return;
        const ok = await writeClipboard(text, true);
        showCopyFeedback(ok, ok ? 'Copied!' : 'Copy failed — chọn text ở trên');
    });

    downloadBtn.addEventListener('click', () => {
        const text = cachedMarkdown || outputEl.value;
        if (text) downloadMarkdown(text, 'KiemThu_Quiz.md');
    });

    refetchBtn.addEventListener('click', () => {
        runFetch();
    });
})();
