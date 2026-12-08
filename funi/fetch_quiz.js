/**
 * SCRIPT FETCH 108 CÂU HỎI TRẮC NGHIỆM TRÊN LMS TLU
 * 
 * HƯỚNG DẪN DÙNG (CỰC NHANH - 5 GIÂY XONG):
 * 1. Mở tab làm bài kiểm tra trên trình duyệt: https://lms.tlu.edu.vn/mod/quiz/attempt.php...
 * 2. Bấm phím F12 (hoặc chuột phải chọn "Kiểm tra" / "Inspect") -> Chọn tab "Console".
 * 3. Dán toàn bộ mã nguồn bên dưới vào và nhấn ENTER.
 * 4. Đợi vài giây, trình duyệt sẽ tự động tải file "KiemThu_108_Cau.md" về máy!
 */

(async function fetchTLUQuiz() {
    console.clear();
    console.log("%c🚀 BẮT ĐẦU QUÁ TRÌNH FETCH CÂU HỎI TỪ LMS TLU...", "color: #00bcd4; font-size: 16px; font-weight: bold;");

    // Lấy thông số từ URL hiện tại hoặc dùng mặc định từ HAR
    const urlParams = new URLSearchParams(window.location.search);
    const attempt = urlParams.get('attempt') || '194846';
    const cmid = urlParams.get('cmid') || '57242';
    const totalQuestions = 108;
    const concurrency = 10; // Số request tải đồng thời

    const origin = (window.location.origin && window.location.origin !== 'null') ? window.location.origin : 'https://lms.tlu.edu.vn';
    const quizPath = /\/mod\/quiz\/(attempt|review)\.php$/.test(window.location.pathname)
        ? window.location.pathname
        : '/mod/quiz/attempt.php';
    const baseUrl = `${origin}${quizPath}?attempt=${attempt}&cmid=${cmid}&page=`;
    const results = new Map();
    let completed = 0;

    // Hàm parse HTML sang Markdown
    function parseQuestion(html, pageIndex) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const que = doc.querySelector('.que');

        if (!que) {
            return {
                num: pageIndex + 1,
                content: `### Câu ${pageIndex + 1}\n\n*(Không tìm thấy nội dung)*\n\n---\n`
            };
        }

        const qnoEl = que.querySelector('.qno');
        const qno = qnoEl ? qnoEl.textContent.trim() : `${pageIndex + 1}`;
        const num = parseInt(qno) || (pageIndex + 1);

        // Lấy text câu hỏi
        const qtextEl = que.querySelector('.qtext');
        let qtext = '';
        if (qtextEl) {
            // Chuyển ảnh thành markdown
            qtextEl.querySelectorAll('img').forEach(img => {
                const alt = img.getAttribute('alt') || 'image';
                const src = img.getAttribute('src') || '';
                const textNode = document.createTextNode(`\n\n![${alt}](${src})\n\n`);
                img.parentNode.replaceChild(textNode, img);
            });
            qtext = qtextEl.innerText.trim();
        }

        // Lấy các lựa chọn đáp án
        const choices = [];
        const answerDiv = que.querySelector('.answer');
        if (answerDiv) {
            const rows = answerDiv.querySelectorAll('div[class*="r0"], div[class*="r1"]');
            rows.forEach(row => {
                const input = row.querySelector('input');
                const isChecked = input && input.checked;
                const mark = isChecked ? '[x]' : '[ ]';

                row.querySelectorAll('img').forEach(img => {
                    const alt = img.getAttribute('alt') || 'image';
                    const src = img.getAttribute('src') || '';
                    const textNode = document.createTextNode(` ![${alt}](${src}) `);
                    img.parentNode.replaceChild(textNode, img);
                });

                const label = row.querySelector('label') || row;
                const txt = label.innerText.replace(/\s+/g, ' ').trim();
                if (txt) {
                    choices.push(`- ${mark} ${txt}`);
                }
            });
        }

        let md = `### Câu ${qno}\n\n${qtext}\n\n`;
        if (choices.length > 0) {
            md += choices.join('\n') + '\n\n';
        }
        md += '---\n';

        return { num, content: md };
    }

    // Worker fetch từng trang
    async function fetchPage(pageIndex) {
        try {
            const res = await fetch(`${baseUrl}${pageIndex}`, {
                credentials: 'include'
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const html = await res.text();
            const parsed = parseQuestion(html, pageIndex);
            results.set(parsed.num, parsed.content);
        } catch (err) {
            console.error(`Lỗi tải trang ${pageIndex}:`, err);
            results.set(pageIndex + 1, `### Câu ${pageIndex + 1}\n\n*(Lỗi tải câu hỏi: ${err.message})*\n\n---\n`);
        } finally {
            completed++;
            const pct = Math.round((completed / totalQuestions) * 100);
            console.log(`%c[${completed}/${totalQuestions}] Đã tải xong câu ${pageIndex + 1} (${pct}%)`, "color: #4caf50;");
        }
    }

    // Pool quản lý đồng thời
    const queue = Array.from({ length: totalQuestions }, (_, i) => i);
    async function worker() {
        while (queue.length > 0) {
            const pageIndex = queue.shift();
            await fetchPage(pageIndex);
        }
    }

    const startTime = Date.now();
    await Promise.all(Array.from({ length: concurrency }, () => worker()));
    const duration = ((Date.now() - startTime) / 1000).toFixed(2);

    console.log(`%c✨ ĐÃ FETCH THÀNH CÔNG ${totalQuestions} CÂU HỎI TRONG ${duration} GIÂY!`, "color: #ff9800; font-size: 16px; font-weight: bold;");

    // Ghép Markdown
    let finalMarkdown = `# Bộ câu hỏi Kiểm thử phần mềm - 108 câu\n\n`;
    finalMarkdown += `- Nguồn: LMS TLU (Attempt: \`${attempt}\`, cmid: \`${cmid}\`)\n`;
    finalMarkdown += `- Thời gian xuất: ${new Date().toLocaleString('vi-VN')}\n\n---\n\n`;

    const sortedKeys = Array.from(results.keys()).sort((a, b) => a - b);
    for (const k of sortedKeys) {
        finalMarkdown += results.get(k) + '\n';
    }

    // Kích hoạt download file
    const blob = new Blob([finalMarkdown], { type: 'text/markdown;charset=utf-8;' });
    const downloadUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = downloadUrl;
    a.download = `KiemThu_108_Cau.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(downloadUrl);

    console.log("%c🎉 File KiemThu_108_Cau.md đã được tải về máy của bạn!", "color: #2196f3; font-size: 15px; font-weight: bold;");
})();
