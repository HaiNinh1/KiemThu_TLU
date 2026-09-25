---
name: hop-den
description: Thiết kế ca kiểm thử hộp đen theo đúng quy ước giảng viên môn CSE462 — phân vùng tương đương (yếu/mạnh), phân tích giá trị biên kiểu Jorgensen (4n+1, 6n, 5^n, 7^n), bảng quyết định, sơ đồ chuyển trạng thái, kiểm thử dựa trên kinh nghiệm. Dùng khi đề bài cho đặc tả/yêu cầu chức năng và hỏi thiết kế ca kiểm thử mà không cho mã nguồn.
user-invocable: true
triggers: ["hộp đen", "black box", "phân vùng tương đương", "giá trị biên", "bảng quyết định", "chuyển trạng thái", "equivalence partitioning", "boundary value"]
---

# Kỹ thuật kiểm thử hộp đen

Nguồn chính, **đọc trước khi giải**: `Md_baigiang/Cac-ky-thuat-kiem-thu-phan-mem.md`, mục `# PHẦN I. KỸ THUẬT KIỂM THỬ HỘP ĐEN` (dòng 47–286).
Bổ sung: `Graham-ch04-Test-design-techniques.md` §4.3, `Spillner-ch05-*.md` (mục "Black Box Testing Techniques"), `ISTQB-CTFL-Syllabus-2018-V3.1.md` §4.2.
**Lời giải mẫu đầy đủ** cho các bài tập của slide: `vi-du-mau.md` cạnh file này.

> **Trích dẫn:** file slide này **không có** mốc `<!-- slide N -->`. Trích theo **tiêu đề mục** (kèm dòng nếu cần), ví dụ `(Cac-ky-thuat-kiem-thu-phan-mem.md, §I.2 "Kiểm thử giá trị biên mạnh")`. Chỉ các tiêu đề bài tập mới ghi số slide (`📝 Bài tập (slide 18)` …) — **không** viết "slide ~N" cho nội dung khác.

> **Cảnh báo quan trọng:** giảng viên dạy theo trường phái **Jorgensen**, khác ISTQB ở phần giá trị biên và ở khái niệm yếu/mạnh. Luôn mặc định theo slide. Chỉ nêu cách ISTQB như một ghi chú so sánh khi có ích.
> Mọi mục đánh dấu **[mở rộng ngoài slide — chỉ dùng khi đề yêu cầu]** không có trong slide; đừng đưa vào lời giải mặc định.

## Bốn kỹ thuật hộp đen trong phạm vi môn học

1. Phân vùng tương đương (equivalence partitioning)
2. Phân tích giá trị biên (boundary value analysis)
3. Bảng quyết định (decision table)
4. Sơ đồ chuyển trạng thái (state transition)

(theo `Cac-ky-thuat-kiem-thu-phan-mem.md`, đầu `# PHẦN I`, dòng 49–53.)
Kỹ thuật thứ năm — **dựa trên kinh nghiệm** (đoán lỗi, kiểm thử thăm dò, checklist) — thường dùng **kết hợp** với bốn cái trên, không dùng một mình (§0.2 "Ba loại kỹ thuật", dòng 21–24).

---

## 1. Phân vùng tương đương

Nguồn: §I.1 "PHÂN VÙNG TƯƠNG ĐƯƠNG" (dòng 57–112).

### Quy trình
1. Liệt kê **từng biến đầu vào** và miền giá trị của nó.
2. Với mỗi biến, chia thành **vùng hợp lệ** (giá trị hệ thống chấp nhận) và **vùng không hợp lệ** (giá trị bị từ chối).
3. **Đừng quên 4 loại vùng không hợp lệ điển hình** — slide lấy ví dụ `A` là số nguyên trong 1..200 (dòng 69–75):
   - dữ liệu không phải là số
   - giá trị số `< 1`
   - giá trị số `> 200`
   - giá trị không phải số nguyên
4. Chọn **một giá trị đại diện bất kỳ** cho mỗi vùng.
5. Sinh ca kiểm thử theo dạng **yếu** hay **mạnh** tuỳ đề yêu cầu.
6. Nếu kết quả phụ thuộc **quan hệ giữa các biến** (ví dụ Δ = b² − 4ac, loại tam giác) thì chia lớp theo **đầu ra** nữa — phân vùng từng biến riêng lẻ không đủ. Graham-ch04 dòng 310–311 nói có thể phân vùng cả đầu ra.

### Yếu và mạnh — quy ước bắt buộc nhớ

| Loại | Định nghĩa | Số ca kiểm thử |
|---|---|---|
| **Lớp tương đương yếu** (weak) | Mỗi vùng tương đương có **ít nhất một** phần tử xuất hiện trong một ca kiểm thử nào đó | = **số lớp tương đương lớn nhất** trong các miền đầu vào |
| **Lớp tương đương mạnh** (strong) | Xét **mọi tổ hợp** của các miền tương đương | = **tích** số lớp của các miền |

Ví dụ mẫu của slide (dòng 83–108): `A` có 3 lớp, `B` có 4 lớp, `C` có 2 lớp
→ yếu = `max(3,4,2)` = **4 ca**; mạnh = `3 × 4 × 2` = **24 ca**.

Khi làm bài **yếu**, ghép các lớp theo đường chéo, lớp nào hết thì quay vòng lại lớp đầu:

| TT | a | b | c |
|---|---|---|---|
| 1 | a1 | b1 | c1 |
| 2 | a2 | b2 | c2 |
| 3 | a3 | b3 | c1 |
| 4 | a1 | b4 | c2 |

Khi làm bài **mạnh** mà số ca lớn (>20), liệt kê đủ nếu đề yêu cầu; nếu không, liệt kê ~8 dòng đầu, dấu `…`, rồi dòng cuối — đúng như slide trình bày — và ghi rõ tổng số ca.

> Ghi chú so sánh (ISTQB §4.2.1, dòng 1465–1476): ISTQB khuyên lớp **không hợp lệ** nên được kiểm thử **riêng từng lớp** (không ghép nhiều lớp sai trong một ca) để tránh che lỗi (masking). Cách ghép đường chéo của slide có thể ghép nhiều lớp sai vào một ca — vẫn làm theo slide, nhưng nên ghi một dòng nhận xét này.

### Thuật ngữ Jorgensen — KHÔNG có trong tài liệu môn học
Các tên *weak normal / strong normal / weak robust / strong robust* **không xuất hiện** trong slide hay bất kỳ file nào của `Md_baigiang/` (đã grep). Chỉ dùng bảng đối chiếu sau khi GV hỏi đích danh, và ghi rõ là ngoài tài liệu:

| Thuật ngữ Jorgensen | Nội dung | Tương ứng trong slide |
|---|---|---|
| Weak normal | Chỉ lớp **hợp lệ**, mỗi lớp xuất hiện ≥ 1 lần | "yếu" nhưng bỏ lớp không hợp lệ → `max` số lớp hợp lệ |
| Strong normal | Tích các lớp **hợp lệ** | "mạnh" nhưng bỏ lớp không hợp lệ |
| Weak robust | Weak normal + mỗi lớp không hợp lệ thử **riêng** một ca (biến khác hợp lệ) | gần với ghi chú ISTQB ở trên |
| Strong robust | Tích **mọi** lớp (hợp lệ + không hợp lệ) | đúng bằng "mạnh" của slide khi có liệt kê lớp không hợp lệ |

Tương tự cho biên: "biên thường" ≈ *normal BVA*, "biên mạnh" ≈ *robustness testing*, "biên tổ hợp" ≈ *worst-case*, "tổ hợp mạnh" ≈ *robust worst-case*.

### Bảng kết quả bắt buộc

| Mã ca | Vùng tương đương | Giá trị đại diện | Kết quả mong đợi | Loại |
|---|---|---|---|---|
| TC01 | 1 ≤ A ≤ 200 | A = 100 | Chấp nhận | Hợp lệ |
| TC02 | A < 1 | A = 0 | Báo lỗi | Không hợp lệ |

---

## 2. Phân tích giá trị biên

Nguồn: §I.2 "PHÂN TÍCH GIÁ TRỊ BIÊN" (dòng 116–168).

### Bối cảnh chuẩn của slide
Hàm `y = f(x1, x2)` với `a < x1 < b`, `c < x2 < d`.
Lý do dùng: lập trình viên hay **nhầm biên** (`a < x1` với `a <= x1`).

### Năm giá trị của mỗi biến — học thuộc ký hiệu

`min` (cực tiểu) · `min+` (cạnh cực tiểu trong miền) · `nom` (giá trị giữa miền) · `max-` (cạnh cực đại trong miền) · `max` (cực đại)

### Bốn biến thể

| Biến thể | Cách làm | Số ca (n biến) |
|---|---|---|
| **Giá trị biên thường** | Giữ các biến khác ở `nom`, cho một biến chạy qua `min`, `min+`, `max-`, `max` | **4n + 1** (thêm 1 ca `nom` toàn phần) |
| **Giá trị biên mạnh** (robustness) | Bổ sung `min-` và `max+` — giá trị **ngoài** miền, để kiểm tra xử lý ngoại lệ | **6n** |
| **Giá trị biên tổ hợp** (worst case) | Mọi biến lấy đủ 5 giá trị, tổ hợp chéo | **5ⁿ** |
| **Tổ hợp mạnh** (robust worst case) | Mọi biến lấy đủ 7 giá trị (thêm `min-`, `max+`) | **7ⁿ** |

> **Chú ý con số:** slide ghi công thức BVA thường là `4*n` (dòng 145), nhưng bảng ví dụ của chính slide có `4n+1` dòng (thêm ca `nom-nom` dùng chung). Trong bài, **dùng 4n+1 và ghi chú một dòng** về khác biệt này.
> Riêng biên mạnh, slide ghi `6*n` (tiêu đề dòng 148). Cách trình bày khớp con số này: mỗi biến chạy qua 6 giá trị `min-, min, min+, max-, max, max+`, các biến khác ở `nom` → đúng 6n ca; ca `nom-nom` đã có trong bảng 4n+1. Nếu GV hỏi theo Jorgensen (ngoài tài liệu) thì cộng ca `nom-nom` thành 6n+1 — ghi chú một dòng, không tự ý đổi con số của slide.

### Lưu ý bắt buộc nêu khi làm bài
- Biến **kiểu Boolean** chỉ có `true`/`false` → **không có** `min+`, `nom`, `max-`. Số ca ít hơn công thức (dòng 146).
- Với miền rời rạc nhỏ, một số giá trị trùng nhau → gộp và ghi rõ.
- Ưu điểm: phù hợp khi các biến **độc lập**. Nhược điểm: khó khi biến **phụ thuộc nhau**, không xét tính chất hàm, không xét ngữ nghĩa của biến (bảng "Ưu / nhược điểm", dòng 159–164).
- Luôn ghi **giá trị số cụ thể** bên cạnh ký hiệu, ví dụ `x1(min) = 1`.

### Kiểm thử các giá trị đặc biệt (có trong slide, dòng 156–157)
Slide có mục riêng: chọn giá trị dựa trên hiểu biết bài toán + miền ứng dụng + kinh nghiệm, hiệu quả **phụ thuộc người kiểm thử**. Khi làm bài, thêm một bảng nhỏ "Giá trị đặc biệt" sau bảng BVA, ví dụ: ngày `29/2` năm nhuận/không nhuận, năm `1900`/`2000`; tam giác suy biến `a = b + c`; hệ số `a = 0` của phương trình bậc 2. Xem `vi-du-mau.md`.

### Biến có nhiều khoảng / nhiều biên
Khi miền hợp lệ chia thành nhiều khoảng liền nhau (ví dụ lãi suất 3% / 5% / 7% theo số dư — Graham-ch04 dòng 300–306; thuế theo AGI — Naik-ch09 mục "BOUNDARY VALUE ANALYSIS", dòng 836–864):
- Mỗi khoảng là một lớp tương đương; **mỗi ranh giới giữa hai khoảng** là một biên → lấy giá trị ở **cả hai phía** (ví dụ `100.00` và `100.01`).
- Áp dụng `min, min+, nom, max-, max` **cho từng khoảng**, gộp giá trị trùng giữa khoảng kề nhau.
- Khoảng **mở** (không có max) → phải hỏi/giả định giới hạn (Graham-ch04 dòng 358–360: "open boundary").

### Đầu vào không phải số
- Tập giá trị **không có thứ tự** (hạng vé, loại tài khoản, lựa chọn trong drop-down): **chỉ phân vùng, không có biên** (Graham-ch04 dòng 365–367; ISTQB §4.2.2: BVA chỉ dùng khi phân vùng có thứ tự).
- Chuỗi ký tự: lấy biên theo **độ dài** (1..30 ký tự → biên 0, 1, 30, 31) (Graham-ch04 dòng 390).
- Một mục đặc tả có thể có nhiều loại biên cùng lúc: loại ký tự, số chữ số, khoảng giá trị (ví dụ số máy lẻ 100..699 — Graham-ch04 dòng 373–383).

### So sánh với ISTQB (2 giá trị / 3 giá trị) — chỉ ghi chú
ISTQB §4.2.2 (dòng 1478–1483) và Graham-ch04 (dòng 401–408). Ví dụ miền hợp lệ 1..200:

| Cách | Giá trị kiểm thử cho một biến | Nguồn |
|---|---|---|
| Slide — biên thường | 1, 2, 100, 199, 200 | slide §I.2 |
| Slide — biên mạnh | 0, 1, 2, 100, 199, 200, 201 | slide §I.2 |
| ISTQB 2 giá trị | 0, 1, 200, 201 (giá trị tại biên + giá trị kề ở phân vùng bên cạnh) | Syllabus §4.2.2 |
| ISTQB 3 giá trị | 0, 1, 2, 199, 200, 201 (trước, tại, sau biên) | Syllabus §4.2.2 |

Khác biệt cốt lõi: slide có `nom` và tính số ca theo **nhiều biến** (4n+1, 6n…); ISTQB xét **từng biên** của một phân vùng và đo "boundary coverage". Mặc định theo slide.

### Bảng kết quả bắt buộc

| TT | x1 | x2 | Loại giá trị | Kết quả mong đợi |
|---|---|---|---|---|
| 1 | x1(nom) = 100 | x2(nom) = 100 | nom–nom | … |
| 2 | x1(min) = 1 | x2(nom) = 100 | biên dưới x1 | … |

---

## 3. Bảng quyết định

Nguồn: §I.3 "BẢNG QUYẾT ĐỊNH" (dòng 172–260).

### Bốn thành phần
1. **Biểu thức điều kiện** `C1, C2, C3…`
2. **Giá trị điều kiện** — `T`/`F`/`–` (bảng **logic**) hoặc giá trị cụ thể (bảng **tổng quát**)
3. **Hành động** `A1, A2…`
4. **Giá trị hành động** — `X` nghĩa là hành động xảy ra

`–` (don't care) dùng khi giá trị điều kiện đó **không ảnh hưởng** kết quả → đây là cách **rút gọn** số cột.

### Quy trình
1. Liệt kê điều kiện và hành động từ đặc tả.
2. Lập đủ `2ⁿ` cột nếu n điều kiện đều nhị phân (bảng tổng quát: tích số giá trị của các điều kiện).
3. **Rút gọn** bằng `–` theo quy tắc gộp bên dưới.
4. Điền hành động cho từng cột.
5. **Kiểm tra đầy đủ + nhất quán** (bên dưới).
6. **Số quy tắc (số cột) = số ca kiểm thử.** Chuyển điều kiện → đầu vào, hành động → đầu ra.

### Quy tắc gộp cột bằng `–`
- Hai cột **gộp được** khi và chỉ khi: chúng **chỉ khác nhau ở đúng một** điều kiện `Ci` (một cột `T`, một cột `F`), **mọi điều kiện khác giống hệt**, và **tập hành động giống hệt**. Cột mới ghi `–` tại `Ci`.
- Gộp lặp lại được: hai cột đã có `–` ở cùng vị trí vẫn gộp tiếp nếu thoả điều kiện trên.
- Bảng tổng quát: `–` tại điều kiện có k giá trị chỉ được dùng khi **cả k giá trị** cho cùng hành động.

### Kiểm tra bảng sau khi rút gọn (bắt buộc ghi vào bài)
- **Đầy đủ** — đếm mỗi `–` là **×2** (bảng tổng quát: ×số giá trị của điều kiện đó). Tổng qua mọi cột phải bằng **`2ⁿ`** (hoặc tích số giá trị). Ví dụ bảng tam giác 11 cột của slide, n = 6: `2⁵ + 2⁴ + 2³ + 8×1 = 32 + 16 + 8 + 8 = 64 = 2⁶` ✓. Thiếu → có tổ hợp chưa được đặc tả; thừa → hai cột chồng lấn.
- **Nhất quán** — không có hai cột nào cùng khớp một tổ hợp mà cho hành động khác nhau (khi tổng đúng bằng `2ⁿ` và không cột nào chồng lấn thì thoả).
- Hai yêu cầu này slide nêu ở mục "Khi nào dùng bảng quyết định" (dòng 220–222).

### Xử lý cột không khả thi
Một số tổ hợp logic **mâu thuẫn**, không tồn tại dữ liệu thoả mãn. Slide (ví dụ tam giác, dòng 241–257) ghi `?` và ghi **"Không khả thi"** ở cột kết quả. Bắt chước đúng cách này — **đừng bịa dữ liệu** cho cột không khả thi. Cột không khả thi **vẫn được đếm** khi kiểm tra tổng `2ⁿ`.

### Điều kiện áp dụng — nêu khi đề hỏi "khi nào dùng"
Phù hợp khi: đặc tả chuyển được về dạng bảng; **thứ tự hành động không quan trọng**; thứ tự các luật không ảnh hưởng hành động (dòng 213–218).

### Bài toán tam giác — dạng bài ruột của môn này
Slide dùng 6 điều kiện: `C1: a < b+c`, `C2: b < a+c`, `C3: c < a+b`, `C4: a = b`, `C5: a = c`, `C6: b = c`;
5 hành động: `Không phải tam giác`, `Tam giác thường`, `Tam giác cân`, `Tam giác đều`, `Không hợp lệ`.
Bảng rút gọn còn **11 cột**, trong đó các cột 5, 6, 8 là **không khả thi** (dòng 224–257).
Khi gặp đề tam giác, **dùng đúng bộ điều kiện và thứ tự cột này**. Lời giải đầy đủ: `vi-du-mau.md` mục 1.

### Đồ thị nhân–quả (cause-effect graph) — [mở rộng ngoài slide — chỉ dùng khi đề yêu cầu]
Nguồn: Spillner-ch05 mục "Logic-Based Techniques (Cause-Effect Graphing and Decision Table Technique, Pairwise Testing)" (dòng 786–835); Graham-ch04 §4.3.2 (dòng 439–440) gọi bảng quyết định là "cause-effect table".
- **Nguyên nhân (cause)** = điều kiện đầu vào, đặt bên trái; **kết quả (effect)** = hành động đầu ra, đặt bên phải. Mỗi nút đúng/sai.
- Ký hiệu nối trong tài liệu: đường thẳng (đồng nhất — nguyên nhân kéo theo kết quả), **NOT** (phủ định), **AND**, **OR** (Spillner dòng 793; chú giải Hình 5-7 chỉ có "Negation" và "logical AND"). Các ràng buộc khác của Myers (E, I, O, R, M) **không có** trong `Md_baigiang/` — không dùng.
- Chuyển sang bảng quyết định (Spillner dòng 832–836): (1) chọn một kết quả; (2) tìm các tổ hợp nguyên nhân gây ra và không gây ra kết quả đó; (3) mỗi tổ hợp thêm một cột, ghi trạng thái các kết quả còn lại; (4) xoá cột trùng. Sau đó kiểm tra đầy đủ/nhất quán như trên.
- Ví dụ trong nguồn: máy ATM rút tiền, 4 nguyên nhân → 5 cột (Spillner Bảng 5-11).

---

## 4. Sơ đồ chuyển trạng thái

Nguồn: §I.4 "SƠ ĐỒ CHUYỂN TRẠNG THÁI" (dòng 264–281); mở rộng: Graham-ch04 §4.3.3 (dòng 594–636), ISTQB §4.2.4 (dòng 1501–1506).
Dùng khi hệ thống mô tả được bằng **máy trạng thái hữu hạn** (finite state machine).
Mục tiêu theo slide: sinh dữ liệu **đi qua tất cả các trạng thái** (dòng 269).

### Quy trình
1. Xác định **tập trạng thái**.
2. Xác định **sự kiện** gây chuyển trạng thái và **hành động** kèm theo. Đánh số chuyển `T1, T2…`.
3. Vẽ **sơ đồ** (dùng mermaid `stateDiagram-v2`) — sơ đồ chỉ cho thấy chuyển **hợp lệ**.
4. Lập **bảng trạng thái** (state table): hàng = trạng thái, cột = sự kiện, ô = trạng thái kế tiếp; ô **không hợp lệ** ghi `–`. Số ô = số trạng thái × số sự kiện; ô `–` là nguồn ca kiểm thử âm (Graham-ch04 dòng 624–633).
5. Sinh ca kiểm thử theo mức bao phủ đề yêu cầu (mặc định theo slide: **mọi trạng thái**), rồi thêm ca cho chuyển không hợp lệ.

### Mức bao phủ
| Mức | Yêu cầu | Nguồn |
|---|---|---|
| Mọi trạng thái (all states) | Mỗi trạng thái được đi qua ≥ 1 lần | **slide** (dòng 269) |
| Mọi chuyển / **0-switch** | Mỗi chuyển hợp lệ được thực hiện ≥ 1 lần | Graham-ch04 dòng 622, 779 — [mở rộng ngoài slide] |
| Cặp chuyển / **1-switch** | Mỗi cặp chuyển liên tiếp (vào X rồi ra khỏi X) được thực hiện ≥ 1 lần | Graham-ch04 dòng 622, 780–781 — [mở rộng ngoài slide] |
| Chuyển không hợp lệ | Thử các ô `–` của bảng trạng thái | Graham-ch04 dòng 624–633, 782 |

Cách đếm cặp chuyển cho 1-switch: với mỗi trạng thái X, số cặp = (số chuyển **vào** X) × (số chuyển **ra** khỏi X); cộng qua mọi X.
Ví dụ PIN ATM của slide làm đầy đủ (sơ đồ, bảng trạng thái 7×4 với 8 ô hợp lệ và 20 ô `–`, 2 ca phủ mọi trạng thái, 4 ca phủ 0-switch và cũng đạt 1-switch 7/7 cặp): `vi-du-mau.md` mục 4.

---

## 5. Kiểm thử dựa trên ca sử dụng (use case) — [mở rộng ngoài slide — chỉ dùng khi đề yêu cầu]

Slide chỉ nhắc use case là **một cơ sở kiểm thử** của hộp đen (§0.2, dòng 19); cách thiết kế lấy từ ISTQB §4.2.5 (dòng 1508–1514) và Graham-ch04 §4.3.4 (dòng 638–651).

Quy trình:
1. Ghi use case: tác nhân, **tiền điều kiện**, **luồng chính** (main/basic), **luồng thay thế** (alternative), **luồng ngoại lệ/lỗi** (exception), **hậu điều kiện**.
2. **Một ca cho luồng chính + một ca cho mỗi luồng thay thế/ngoại lệ** (Graham-ch04 dòng 649: "a test of the success scenario and one test for each extension").
3. Bao phủ = số hành vi (luồng) đã kiểm thử / tổng số hành vi (ISTQB §4.2.5).

| Mã ca | Luồng | Tiền điều kiện | Các bước | Kết quả mong đợi |
|---|---|---|---|---|
| UC-01 | Chính: rút tiền thành công | Thẻ hợp lệ, số dư ≥ số tiền | Đưa thẻ → PIN đúng → nhập 500.000 → xác nhận | Nhả tiền, trả thẻ |
| UC-02 | Thay thế: PIN sai lần 1, đúng lần 2 | Như trên | … PIN sai → PIN đúng → … | Yêu cầu nhập lại PIN, sau đó rút được |
| UC-03 | Ngoại lệ: PIN sai 3 lần | Như trên | PIN sai ×3 | Nuốt thẻ |
| UC-04 | Ngoại lệ: số tiền > số dư | Số dư 100.000 | Nhập 500.000 | Báo không đủ số dư, yêu cầu nhập số khác |

---

## 6. Kiểm thử tổ hợp cặp (pairwise) / mảng trực giao — [mở rộng ngoài slide — chỉ dùng khi đề yêu cầu]

Slide **không** dạy kỹ thuật này, nhưng **giáo trình trong `Md_baigiang/` có**: Spillner-ch05 mục "Pairwise Combination Testing" (dòng 925–966), Pezze-ch11 mục "Pairwise Combination Testing" (dòng 189–400), Naik-ch09 §9.3 "PAIRWISE TESTING" — mảng trực giao (orthogonal array) dòng 333–450 và thuật toán IPO dòng 563–713. Graham-ch04 dòng 445 cũng nhắc tên.

Ý tưởng: mỗi **cặp giá trị** của mọi cặp tham số xuất hiện ≥ 1 lần, thay vì mọi tổ hợp. Dùng khi tham số được coi là **độc lập** (ngược với đồ thị nhân–quả dùng khi biết phụ thuộc — Spillner dòng 926).

Quy trình mảng trực giao (Naik-ch09 dòng 387–400):
1. Số tham số độc lập → số **cột** (factor).
2. Số giá trị lớn nhất của một tham số → số **mức** (level).
3. Chọn mảng `L_runs(levels^factors)` nhỏ nhất đủ cột và đủ mức (ví dụ `L4(2³)`, `L9(3⁴)`).
4. Ánh xạ tham số → cột, giá trị → mức; cột thừa bỏ đi; mức thừa ở tham số ít giá trị → **chọn tự do**.
5. Kiểm tra: với mọi cặp cột, đủ mọi cặp mức.

Ví dụ nhỏ: 3 tham số, mỗi tham số 2 giá trị — Hệ điều hành {Win, Mac}, Trình duyệt {Chrome, Firefox}, Ngôn ngữ {VI, EN}. Đủ tổ hợp = 2³ = 8; `L4(2³)` chỉ cần **4 ca**:

| Ca | HĐH | Trình duyệt | Ngôn ngữ |
|---|---|---|---|
| 1 | Win | Chrome | VI |
| 2 | Win | Firefox | EN |
| 3 | Mac | Chrome | EN |
| 4 | Mac | Firefox | VI |

Kiểm tra: (HĐH, Trình duyệt) có WC, WF, MC, MF; (HĐH, Ngôn ngữ) có WV, WE, ME, MV; (Trình duyệt, Ngôn ngữ) có CV, FE, CE, FV → đủ 4 cặp mỗi đôi ✓. Ví dụ 3 × 3 × 2 (9 ca bằng `L9(3⁴)`) ở `vi-du-mau.md` mục 5.

---

## 7. Kỹ thuật dựa trên kinh nghiệm

> **Phạm vi:** phần hộp đen của slide **không có mục riêng** cho kỹ thuật này — slide chỉ nhắc ở §0.2 "Ba loại kỹ thuật" (dòng 21–24) rằng nó dựa vào kinh nghiệm về *"lỗi có thể xảy ra và phân bố của chúng"* và **thường kết hợp** với hộp đen + hộp trắng. Không có ví dụ, không có bài tập. Mục gần nhất trong slide là "Kiểm thử các giá trị đặc biệt" (§I.2, dòng 156–157).
> Khi đề hỏi sâu, lấy nội dung từ `ISTQB-CTFL-Syllabus-2018-V3.1.md` §4.4 (dòng 1533–1552) và Graham-ch04 §4.5 (dòng 902–925), **ghi rõ đây là bổ sung ngoài slide**.

Ba kỹ thuật theo ISTQB §4.4:
- **Đoán lỗi (error guessing)** — dựa kinh nghiệm quá khứ + danh sách lỗi thường gặp; cách có hệ thống là **lập danh sách lỗi có thể có rồi thiết kế ca để làm lộ chúng**.
- **Kiểm thử thăm dò (exploratory testing)** — không định trước, vừa học vừa test; thường dùng *session-based testing* với time-box và *test charter*.
- **Kiểm thử theo checklist (checklist-based testing)** — theo checklist có sẵn hoặc tự xây.

Hiệu quả **phụ thuộc năng lực người kiểm thử** — nêu điểm này khi đề hỏi nhược điểm.

### Checklist đoán lỗi cho đầu vào
Bốn mục đầu có trong Graham-ch04 dòng 920 ("division by zero, blank (or no) input, empty files and the wrong kind of data"); phần còn lại là danh sách kinh nghiệm chung — ghi là "bổ sung" khi dùng.

| Nhóm | Giá trị thử |
|---|---|
| Rỗng / thiếu | Để trống, chỉ có dấu cách, file rỗng, thiếu một trong nhiều trường |
| Số đặc biệt | `0`, số âm, `-0`, chia cho 0, số rất lớn (tràn `int`), số thập phân khi yêu cầu số nguyên, `1e10`, dấu phẩy thay dấu chấm |
| Sai kiểu | Chữ khi cần số, số khi cần chữ, ký tự đặc biệt `' " ; < > % &`, emoji, tiếng Việt có dấu |
| Độ dài | Chuỗi 1 ký tự, đúng độ dài tối đa, vượt tối đa 1 ký tự, chuỗi rất dài |
| Ngày giờ | `29/02` năm nhuận và không nhuận, năm `1900`/`2000`, `31/04`, `00/00`, cuối tháng/cuối năm `31/12`, định dạng `dd/mm` vs `mm/dd` |
| Trùng / lặp | Bản ghi trùng khoá, nhập trùng tên, bấm gửi hai lần |
| Thứ tự / trạng thái | Thao tác sai thứ tự, huỷ giữa chừng, hết thời gian chờ, quay lại (Back) sau khi gửi |
| Quan hệ giữa biến | Tam giác suy biến `a = b + c`, `min > max`, ngày bắt đầu sau ngày kết thúc |

---

## Khi đề yêu cầu "áp dụng các phương pháp" (mục `📝 Bài tập tổng hợp hộp đen (slide 36)`, dòng 283–285)

Nghĩa là làm **đủ cả bốn** kỹ thuật của slide cho cùng một bài toán, theo thứ tự: phân vùng tương đương → giá trị biên (+ giá trị đặc biệt) → bảng quyết định → chuyển trạng thái (nếu bài toán có trạng thái; nếu không có thì **nói rõ vì sao bỏ qua**). Cuối cùng thêm mục **so sánh**:

| Kỹ thuật | Số ca | Loại lỗi phát hiện tốt | Hạn chế |
|---|---|---|---|

Hai đề gốc hay ra: **ngày tháng hợp lệ** (3 số) và **ba cạnh tam giác**. Các bài tập của slide nằm ở các mục `📝 Bài tập (slide 18)`, `(slide 26)`, `(slide 31)`, `(slide 36)` trong `Cac-ky-thuat-kiem-thu-phan-mem.md` (danh mục ở "PHỤ LỤC", dòng 869–882).

## Lời giải mẫu — `vi-du-mau.md`

| Mục | Bài | Kỹ thuật |
|---|---|---|
| 1 | Tam giác (slide 26, 31, 36) | EP yếu/mạnh, BVA 4n+1 và 6n, giá trị đặc biệt, bảng quyết định 11 cột |
| 2 | Ngày tháng hợp lệ (slide 26, 36) | EP yếu/mạnh, BVA 4n+1 và 6n, giá trị đặc biệt, bảng quyết định có năm nhuận |
| 3 | Phương trình bậc nhất, bậc 2 (slide 18) | EP theo biến + EP theo đầu ra (Δ) |
| 4 | PIN ATM (ví dụ §I.4) | Sơ đồ, bảng trạng thái, all-states / 0-switch / 1-switch, chuyển không hợp lệ |
| 5 | Pairwise 3 × 3 × 2 | Mảng trực giao `L9(3⁴)` — mở rộng |

Dùng làm **khuôn trình bày**; khi đề đổi miền giá trị, **tính lại mọi con số**, đừng chép.

## Kiểm tra trước khi nộp

- [ ] Đã liệt kê **cả vùng hợp lệ và không hợp lệ** (đủ 4 loại không hợp lệ của slide nếu hợp với kiểu dữ liệu)?
- [ ] Số ca có khớp công thức đã nêu (`max`, tích, `4n+1`, `6n`, `5ⁿ`, `7ⁿ`, số cột bảng quyết định)? Nếu lệch, đã giải thích vì sao (Boolean, trùng giá trị, cột không khả thi)?
- [ ] Nếu kết quả phụ thuộc quan hệ giữa các biến: đã thêm lớp theo **đầu ra** chưa?
- [ ] Bảng BVA có **giá trị số cụ thể** và mục **giá trị đặc biệt**?
- [ ] Bảng quyết định: đã **đếm mỗi `–` là ×2** và tổng = `2ⁿ` (hoặc tích số giá trị)? Cột không khả thi ghi `?` + "Không khả thi"?
- [ ] Chuyển trạng thái: có **bảng trạng thái** với ô `–`, nêu rõ mức bao phủ đạt được (trạng thái / 0-switch / 1-switch), có ca cho chuyển không hợp lệ?
- [ ] Mọi ca đều có **kết quả mong đợi** cụ thể, không để trống?
- [ ] Đã ghi mục **Giả định** cho các dữ kiện đề không cho (kiểu dữ liệu, miền giá trị, số chữ số thập phân, thông báo lỗi)?
- [ ] Ký hiệu dùng đúng slide (`min, min+, nom, max-, max`; `T/F/–`; `X`)?
- [ ] Phần nào ngoài slide (Jorgensen weak/strong normal/robust, ISTQB 2/3 giá trị, 0/1-switch, use case, pairwise, nhân–quả) đã ghi **"mở rộng ngoài slide"**?
- [ ] Trích dẫn slide theo **tiêu đề mục/dòng**, không có "slide ~N"?
