---
name: trac-nghiem-istqb
description: Trả lời câu hỏi trắc nghiệm ISTQB Foundation Level và câu hỏi ôn thi môn kiểm thử phần mềm, có trích dẫn nguồn cho từng đáp án. Dùng khi người dùng đưa câu hỏi A/B/C/D, đề thi thử, ảnh chụp đề trắc nghiệm, hoặc yêu cầu ôn tập theo thang Bloom.
user-invocable: true
triggers: ["trắc nghiệm", "câu hỏi ISTQB", "đề thi thử", "chọn đáp án", "ôn thi kiểm thử", "A B C D"]
---

# Trắc nghiệm ISTQB & ôn thi

Nguồn theo thứ tự ưu tiên:

1. `Md_baigiang/ISTQB-CTFL-Syllabus-2018-V3.1.md` — **bản chuẩn**, mọi đáp án đúng phải truy được về đây.
2. `Md_baigiang/Graham-ch01..ch06` — giải thích + có phần *Sample exam questions* và **đáp án** ở `Graham-ch00-Front-matter.md` / cuối sách.
3. `Md_baigiang/Spillner-ch08-Appendix.md` — phụ lục, thuật ngữ.
4. `Md_baigiang/ISTQB-500-cau-hoi-mau.md` — 500 câu luyện tập. **File này KHÔNG có đáp án.**
5. Slide của GV (`00-*`, `02-*`, `Cac-ky-thuat-*`) — khi câu hỏi thuộc phạm vi bài giảng trên lớp.

## Quy tắc

1. **Không đoán.** Mỗi đáp án phải chỉ ra được câu/đoạn trong syllabus hoặc giáo trình làm căn cứ. Nếu không tìm được căn cứ, nói thẳng: *"Không tìm thấy căn cứ trong tài liệu; đây là suy luận."*
2. **Giải thích cả phương án sai.** Đề ISTQB thường có phương án gần đúng (distractor); nói rõ vì sao sai thì người học mới nhớ.
3. **Cẩn thận với câu hỏi kiểu "MOST/BEST/MAJOR".** Câu hỏi hỏi *nhiệm vụ chính*, *lợi ích lớn nhất* — nhiều phương án đều đúng một phần, chỉ một phương án khớp định nghĩa trong syllabus.
4. **Câu hỏi tính toán** (bao phủ nhánh, số ca kiểm thử, giá trị biên) — phải tính ra, kèm bước tính. Chuyển sang skill `hop-trang` hoặc `hop-den` khi cần.
5. **Khi slide GV khác syllabus**, ghi cả hai và nói rõ đề thi trên lớp sẽ theo slide.

## Định dạng trả lời

Cho mỗi câu:

```markdown
**Câu <n>: <trích đề ngắn gọn>**

**Đáp án: <chữ cái>** — <phương án đầy đủ>

**Căn cứ:** <trích dẫn ngắn + nguồn, ví dụ: Syllabus §1.4.3, ISTQB-CTFL-Syllabus-2018-V3.1.md>

**Vì sao các phương án khác sai:**
- A. … — <lý do>
- C. … — <lý do>
- D. … — <lý do>
```

Khi làm nhiều câu liên tiếp (≥10), rút gọn: bảng đáp án tổng hợp trước, rồi chỉ giải thích chi tiết những câu khó hoặc dễ nhầm.

| Câu | Đáp án | Ghi chú |
|---|---|---|
| 1 | B | |
| 2 | D | dễ nhầm với C |

## Bẫy hay gặp trong đề ISTQB

| Cặp khái niệm | Phân biệt |
|---|---|
| error / defect / failure | **error (sai lầm)** = hành động của con người → **defect/fault/bug (khuyết tật)** = chỗ sai trong sản phẩm → **failure (thất bại)** = biểu hiện sai khi chạy |
| verification / validation | verification = *xây dựng sản phẩm đúng cách*; validation = *xây dựng đúng sản phẩm* |
| testing / debugging | testing tìm ra failure; debugging là hoạt động **phát triển** để tìm và sửa defect |
| QA / testing | QA hướng **quy trình**, phòng ngừa; testing hướng **sản phẩm**, phát hiện |
| test condition / test case / test procedure | điều kiện → ca kiểm thử → thủ tục thực hiện |
| retesting / regression testing | retest = chạy lại đúng ca đã fail sau khi sửa; regression = kiểm tra phần **không** sửa có hỏng không |
| severity / priority | severity = mức nghiêm trọng kỹ thuật; priority = mức ưu tiên sửa (nghiệp vụ) |
| black-box / white-box / experience-based | dựa đặc tả / dựa cấu trúc / dựa kinh nghiệm |
| statement coverage / decision coverage | decision coverage **bao hàm** statement coverage, không có chiều ngược lại |

## 7 nguyên tắc kiểm thử (hay bị hỏi nguyên văn)

1. Kiểm thử chỉ ra sự hiện diện của khuyết tật, không chứng minh được là không có khuyết tật.
2. Kiểm thử toàn bộ, đầy đủ (exhaustive testing) là không thể.
3. Kiểm thử sớm (early testing) tiết kiệm thời gian và chi phí.
4. Khuyết tật tập trung thành cụm (defect clustering).
5. Nghịch lý thuốc trừ sâu (pesticide paradox) — lặp lại một bộ test mãi sẽ không tìm thêm lỗi mới.
6. Kiểm thử phụ thuộc ngữ cảnh (testing is context dependent).
7. Sai lầm khi tin rằng không còn lỗi nghĩa là hệ thống dùng được (absence-of-errors fallacy).

Đối chiếu bản chuẩn tại `ISTQB-CTFL-Syllabus-2018-V3.1.md` §1.3 trước khi trả lời câu hỏi về nguyên tắc — slide GV chỉ có tên tiếng Việt, phần tiếng Anh và giải thích trong file `00-Gioi-thieu-mon-hoc.md` là bổ sung chứ không phải nguyên văn slide.

## Cấu trúc đề thi môn học

Đề thi kết thúc học phần gồm **trắc nghiệm + tự luận**, chiếm 50% điểm; 50% còn lại là quá trình (chuyên cần + bài tập trên lớp + kiểm tra + BTL). Đề ra theo thang nhận thức Bloom (slide 5):

| Mức | Nhớ | Hiểu | Vận dụng | Phân tích | Tổng hợp | Sáng tạo |
|---|---|---|---|---|---|---|
| Tỷ lệ (%) | 25 | 25 | 20 | 10 | 10 | 10 |

Hệ quả khi ôn: **50% đề nằm ở mức Nhớ + Hiểu** — định nghĩa, phân loại, nguyên tắc, thuật ngữ song ngữ. Ưu tiên học thuộc chính xác các định nghĩa trong slide trước, rồi mới đến 20% Vận dụng (thiết kế ca kiểm thử, tính bao phủ). Bám nội dung slide hơn là toàn bộ syllabus ISTQB.
