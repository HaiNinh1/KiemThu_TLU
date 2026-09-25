---
name: kiem-thu
description: Điều hướng làm bài tập môn Kiểm thử và đảm bảo chất lượng phần mềm (CSE462, ĐH Thủy lợi). Dùng khi người dùng đưa bất kỳ đề bài, câu hỏi, hoặc yêu cầu viết tài liệu nào thuộc môn kiểm thử phần mềm — thiết kế ca kiểm thử, bao phủ mã, test plan, báo cáo lỗi, unit test, trắc nghiệm ISTQB. Xác định loại bài, nạp đúng nguồn trong Md_baigiang/, rồi chuyển sang skill chuyên sâu tương ứng.
user-invocable: true
triggers: ["kiểm thử", "test case", "ca kiểm thử", "bài tập lớn kiểm thử", "BTL kiểm thử", "ISTQB", "bao phủ", "coverage", "NUnit", "test plan"]
---

# Làm bài môn Kiểm thử & Đảm bảo chất lượng phần mềm

Bộ skill này chỉ được phép dựa trên tài liệu đã convert trong `Md_baigiang/`.
**Không bịa kiến thức từ trí nhớ.** Nếu nguồn không có, phải nói rõ là không có.

## Quy tắc bất biến (áp dụng cho MỌI skill trong bộ này)

1. **Slide của giảng viên thắng giáo trình.** Khi slide và sách mâu thuẫn, làm theo slide và ghi chú một dòng về khác biệt. Xem `## Bảng ưu tiên nguồn` bên dưới.
2. **Trích dẫn nguồn cho mọi khẳng định lý thuyết.** Mốc tra cứu **khác nhau theo file** (kiểm bằng `grep -c '<!-- slide' Md_baigiang/*.md` và `grep -c '<!-- p\.' Md_baigiang/*.md`):
   - `<!-- slide N -->` — **chỉ** có ở `00-Gioi-thieu-mon-hoc.md`, `02-Kiem-thu-trong-vong-doi-phat-trien-phan-mem.md`, `Kiem-thu-don-vi-voi-NUnit.md` → trích `(00-Gioi-thieu-mon-hoc.md, slide 12)`.
   - `<!-- p.N -->` — mọi file giáo trình/chuẩn: `Graham-*`, `Naik-*`, `Pezze-*`, `Spillner-*`, `ISTQB-CTFL-Syllabus-2018-V3.1.md`, `ISTQB-500-cau-hoi-mau.md` → trích `(Graham-ch04, p.103)`.
   - `Cac-ky-thuat-kiem-thu-phan-mem.md` **không có mốc nào** → trích theo **tiêu đề mục**, kèm dòng nếu cần: `(Cac-ky-thuat-kiem-thu-phan-mem.md, §I.2 "Kiểm thử giá trị biên mạnh", dòng 148)`. Chỉ các tiêu đề bài tập ghi số slide (`📝 Bài tập (slide 26)`) — không viết "slide ~N" cho nội dung khác của file này vì không tra lại được.
3. **Đọc nguồn trước khi trả lời.** Không trả lời từ trí nhớ kể cả khi biết chắc. Nếu đã đọc file đó trong phiên này rồi thì không cần đọc lại.
4. **Ngôn ngữ**: tiếng Việt, thuật ngữ chuyên môn kèm tiếng Anh trong ngoặc ở lần xuất hiện đầu tiên — *"phân vùng tương đương (equivalence partitioning)"*. Giữ nguyên cách gọi mà slide dùng — tra bảng `thuat-ngu.md` cạnh file này khi không chắc.
5. **Đầu ra là Markdown** (người dùng tự chuyển sang Word). Dùng bảng Markdown cho mọi danh sách ca kiểm thử. Không dùng ảnh.
6. **Nêu rõ giả định.** Đề bài môn này thường thiếu dữ kiện (miền giá trị, kiểu dữ liệu). Ghi một mục "Giả định" ở đầu lời giải thay vì im lặng chọn bừa.
7. **Không tự ý thu hẹp đề.** Đề hỏi 3 kỹ thuật thì làm đủ 3, không làm 1 rồi bảo "tương tự".

## Bước 1 — Phân loại đề bài

| Dấu hiệu trong đề | Skill cần dùng |
|---|---|
| Phân vùng tương đương, giá trị biên, bảng quyết định, chuyển trạng thái, đoán lỗi, đặc tả/yêu cầu | `hop-den` |
| Đoạn mã nguồn, đồ thị luồng điều khiển, bao phủ câu lệnh/nhánh/đường đi, độ phức tạp cyclomatic, luồng dữ liệu (def-use) | `hop-trang` |
| Viết kế hoạch kiểm thử, đặc tả ca kiểm thử, báo cáo lỗi, báo cáo tổng kết, ước lượng, rủi ro, tiêu chí vào/ra | `tai-lieu-kiem-thu` |
| Viết code test C#, NUnit, `[Test]`, `Assert`, Visual Studio, Test Explorer | `nunit` |
| Câu hỏi A/B/C/D, đề thi thử, luyện ISTQB | `trac-nghiem-istqb` |
| Bài tập lớn nhiều phần | Gọi lần lượt nhiều skill; xem `## Bài tập lớn` |

Đề thường **trộn nhiều loại**. Ví dụ "cho đoạn mã sau, thiết kế ca kiểm thử hộp đen và hộp trắng" → dùng cả `hop-den` và `hop-trang`.

## Bước 2 — Nạp nguồn

Luôn đọc `Md_baigiang/INDEX.md` trước nếu chưa rõ file nào chứa gì.

### Bảng ưu tiên nguồn

Thứ tự đọc: từ trái sang phải, dừng khi đủ.

| Chủ đề | Nguồn 1 (slide GV) | Nguồn 2 (chuẩn) | Nguồn 3 (giáo trình) |
|---|---|---|---|
| Khái niệm nền, lỗi/sai/thất bại, 7 nguyên tắc, quy trình kiểm thử | `00-Gioi-thieu-mon-hoc.md` | `ISTQB-CTFL-Syllabus-2018-V3.1.md` §1 | `Graham-ch01`, `Spillner-ch02` |
| Mô hình phát triển, mức kiểm thử, loại kiểm thử, bảo trì | `02-Kiem-thu-trong-vong-doi-phat-trien-phan-mem.md` | Syllabus §2 | `Graham-ch02`, `Spillner-ch03` |
| Kỹ thuật hộp đen | `Cac-ky-thuat-kiem-thu-phan-mem.md` | Syllabus §4 | `Graham-ch04`, `Spillner-ch05`, `Pezze-ch10/11/14` |
| Kỹ thuật hộp trắng | `Cac-ky-thuat-kiem-thu-phan-mem.md` | Syllabus §4.3 | `Naik-ch04/05/06`, `Pezze-ch12/13`, `Graham-ch04` |
| Kiểm thử tĩnh, review | — | Syllabus §3 | `Graham-ch03`, `Spillner-ch04`, `Pezze-ch18` |
| Quản lý kiểm thử, tài liệu, rủi ro | — | Syllabus §5 | `Graham-ch05`, `Spillner-ch06`, `Naik-ch12`, `Pezze-ch24` |
| Công cụ, tự động hóa | `Kiem-thu-don-vi-voi-NUnit.md` | Syllabus §6 | `Graham-ch06`, `Spillner-ch07`, `Pezze-ch23` |
| Unit test thực hành | `Kiem-thu-don-vi-voi-NUnit.md` | — | `Naik-ch03` |
| Tích hợp / hệ thống / chấp nhận | `02-Kiem-thu-trong-vong-doi-phat-trien-phan-mem.md` | Syllabus §2.2 | `Naik-ch07/08/11/13/14`, `Pezze-ch21/22` |
| Chất lượng, độ tin cậy, CMM | — | — | `Naik-ch15/17/18` |

## Bước 3 — Cấu trúc lời giải chuẩn

Mọi bài giải đều theo khung này, kể cả bài ngắn:

```markdown
## <Tên bài / câu hỏi>

### 1. Phân tích đề
<Đề cho gì, hỏi gì, thuộc kỹ thuật nào.>

### 2. Giả định
<Những dữ kiện đề thiếu và cách tôi chọn. Bỏ mục này nếu đề đã đủ.>

### 3. Lời giải
<Nội dung chính — theo đúng quy trình của skill chuyên sâu.>

### 4. Kết quả
<Bảng ca kiểm thử / bảng bao phủ / tài liệu.>

### 5. Nhận xét
<Số ca, độ bao phủ đạt được, hạn chế của kỹ thuật, nguồn tham chiếu.>
```

## Bài tập lớn

Bài tập lớn (BTL) môn này thường yêu cầu chọn một phần mềm nhỏ rồi làm trọn quy trình. Trình tự đề xuất:

1. **Mô tả đối tượng kiểm thử** — đặc tả chức năng, phạm vi. (`tai-lieu-kiem-thu`)
2. **Kế hoạch kiểm thử** theo IEEE 829. (`tai-lieu-kiem-thu`)
3. **Thiết kế ca kiểm thử hộp đen** cho từng chức năng. (`hop-den`)
4. **Thiết kế ca kiểm thử hộp trắng** cho các hàm cốt lõi. (`hop-trang`)
5. **Cài đặt và chạy** bằng NUnit. (`nunit`)
6. **Báo cáo lỗi + báo cáo tổng kết**. (`tai-lieu-kiem-thu`)

Làm từng phần một, hỏi người dùng xác nhận trước khi sang phần sau. Không sinh cả BTL trong một lượt — sẽ mất chất lượng và khó sửa.

## Hai bài toán xuyên suốt môn học

Slide dùng lặp lại hai bài toán ở hầu hết bài tập hộp đen (slide 26, 31, 36): **kiểm tra ngày tháng hợp lệ** (nhập 3 số) và **kiểm tra 3 cạnh tam giác** (nếu đúng thì loại tam giác gì). Bài tam giác đã có sẵn **lời giải mẫu bằng bảng quyết định** trong `Cac-ky-thuat-kiem-thu-phan-mem.md` — dùng nó làm khuôn khi gặp đề tương tự. Lời giải đầy đủ cho cả hai bài (EP, BVA, bảng quyết định) nằm ở `.claude/skills/hop-den/vi-du-mau.md`.

## Chống lỗi thường gặp

- **Đừng đưa số liệu bao phủ mà không tính.** Nếu nói "đạt 100% bao phủ nhánh" thì phải có bảng chứng minh từng nhánh được ca nào phủ.
- **Đừng dùng công thức ISTQB khi slide dùng công thức khác.** Ví dụ BVA: slide dùng 5 giá trị `min, min+, nom, max-, max`, ISTQB dùng 2 hoặc 3 giá trị. Mặc định theo slide, ghi chú khác biệt.
- **Đừng bỏ ca kiểm thử không hợp lệ (invalid).** Đề gần như luôn tính điểm phần này.
- **Sai sót có thật trong tài liệu gốc** đã được ghi chú trong các file `.md` (ví dụ bảng Assert của NUnit ở slide 25 bị đảo nghĩa). Khi gặp, theo bản đúng và nói rõ slide sai chỗ nào.
