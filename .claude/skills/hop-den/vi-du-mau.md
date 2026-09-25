# Lời giải mẫu — kỹ thuật hộp đen (CSE462)

Lời giải đầy đủ theo **đúng quy ước slide** `Md_baigiang/Cac-ky-thuat-kiem-thu-phan-mem.md` (PHẦN I, dòng 47–286) cho các bài tập của slide. File slide **không có mốc `<!-- slide N -->`** — trích theo tiêu đề mục.
Khi đề đổi miền giá trị hoặc đặc tả, **tính lại mọi con số**; đừng chép nguyên.

Mục lục:
1. Bài toán tam giác — EP, BVA, giá trị đặc biệt, bảng quyết định (`📝 Bài tập (slide 26)`, `(slide 31)`, `(slide 36)`)
2. Ngày tháng hợp lệ — EP, BVA, giá trị đặc biệt, bảng quyết định có năm nhuận (`(slide 26)`, `(slide 36)`)
3. Phương trình bậc nhất và bậc 2 — EP (`📝 Bài tập (slide 18)`)
4. Nhập mã PIN ATM — chuyển trạng thái (ví dụ §I.4)
5. Pairwise 3 × 3 × 2 bằng mảng trực giao — mở rộng ngoài slide

---

## 1. Bài toán tam giác

**Đề:** nhập 3 số `a, b, c` là độ dài 3 cạnh; cho biết có phải tam giác không, nếu phải thì là tam giác gì (thường / cân / đều).

### 1.1. Giả định
- Slide **không cho** miền giá trị cạnh. Giả định: `a, b, c` là **số nguyên**, `1 ≤ a, b, c ≤ 200` — lấy theo ví dụ miền 1..200 của slide ở §I.1 "Cách xác định vùng tương đương" (dòng 69–75).
- Điều kiện tam giác dùng dấu `<` chặt như bảng quyết định của slide: `a < b+c`, `b < a+c`, `c < a+b`. Vì vậy `a = b + c` là **không phải tam giác**.
- Dữ liệu ngoài miền hoặc sai kiểu → **"Báo lỗi dữ liệu"** (đặt tên khác với hành động A5 "Không hợp lệ" của bảng quyết định để tránh nhầm).

### 1.2. Phân vùng tương đương

Mỗi cạnh có 5 lớp (1 hợp lệ + 4 không hợp lệ theo slide):

| Lớp | Cạnh a | Cạnh b | Cạnh c | Đại diện |
|---|---|---|---|---|
| 1 — hợp lệ | a1: 1 ≤ a ≤ 200 | b1: 1 ≤ b ≤ 200 | c1: 1 ≤ c ≤ 200 | a = 3, b = 4, c = 5 |
| 2 — `< 1` | a2: a < 1 | b2 | c2 | 0 |
| 3 — `> 200` | a3: a > 200 | b3 | c3 | 201 |
| 4 — không nguyên | a4 | b4 | c4 | 2.5 |
| 5 — không phải số | a5 | b5 | c5 | "x" |

**Yếu:** `max(5, 5, 5)` = **5 ca**.

| TT | Lớp | a | b | c | Kết quả mong đợi |
|---|---|---|---|---|---|
| 1 | a1, b1, c1 | 3 | 4 | 5 | Tam giác thường |
| 2 | a2, b2, c2 | 0 | 0 | 0 | Báo lỗi dữ liệu |
| 3 | a3, b3, c3 | 201 | 201 | 201 | Báo lỗi dữ liệu |
| 4 | a4, b4, c4 | 2.5 | 2.5 | 2.5 | Báo lỗi dữ liệu |
| 5 | a5, b5, c5 | "x" | "x" | "x" | Báo lỗi dữ liệu |

**Mạnh:** `5 × 5 × 5` = **125 ca** (a đổi chậm nhất, c đổi nhanh nhất):

| TT | Lớp | a | b | c | Kết quả mong đợi |
|---|---|---|---|---|---|
| 1 | a1, b1, c1 | 3 | 4 | 5 | Tam giác thường |
| 2 | a1, b1, c2 | 3 | 4 | 0 | Báo lỗi dữ liệu |
| 3 | a1, b1, c3 | 3 | 4 | 201 | Báo lỗi dữ liệu |
| 4 | a1, b1, c4 | 3 | 4 | 2.5 | Báo lỗi dữ liệu |
| 5 | a1, b1, c5 | 3 | 4 | "x" | Báo lỗi dữ liệu |
| 6 | a1, b2, c1 | 3 | 0 | 5 | Báo lỗi dữ liệu |
| 7 | a1, b2, c2 | 3 | 0 | 0 | Báo lỗi dữ liệu |
| 8 | a1, b2, c3 | 3 | 0 | 201 | Báo lỗi dữ liệu |
| … | … | … | … | … | … |
| 125 | a5, b5, c5 | "x" | "x" | "x" | Báo lỗi dữ liệu |

Chỉ ca 1 có cả 3 cạnh hợp lệ; 124 ca còn lại đều báo lỗi.

**Bổ sung — lớp theo đầu ra** (vì loại tam giác phụ thuộc **quan hệ** giữa 3 cạnh, lớp theo từng biến không phân biệt được):

| TT | Lớp đầu ra | a | b | c | Kết quả mong đợi |
|---|---|---|---|---|---|
| 6 | Đều | 5 | 5 | 5 | Tam giác đều |
| 7 | Cân | 2 | 2 | 3 | Tam giác cân |
| 8 | Thường | 3 | 4 | 5 | Tam giác thường |
| 9 | Không phải tam giác | 1 | 2 | 4 | Không phải tam giác |

**Nhận xét:** EP yếu của slide ghép nhiều lớp sai trong một ca (ca 2–5) → nếu chương trình dừng ở lỗi đầu tiên thì không biết cạnh nào được kiểm tra. ISTQB §4.2.1 khuyên thử riêng từng lớp không hợp lệ (ghi chú so sánh, không bắt buộc).

### 1.3. Phân tích giá trị biên

Giá trị của mỗi cạnh trên miền 1..200: `min = 1`, `min+ = 2`, `nom = 100`, `max- = 199`, `max = 200`; ngoài miền `min- = 0`, `max+ = 201`.

**Biên thường — 4n + 1 = 4×3 + 1 = 13 ca** (slide ghi `4*n`, bảng của slide có thêm ca nom–nom):

| TT | a | b | c | Loại giá trị | Kết quả mong đợi |
|---|---|---|---|---|---|
| 1 | 100 | 100 | 100 | nom–nom–nom | Tam giác đều |
| 2 | 1 | 100 | 100 | a(min) | Tam giác cân |
| 3 | 2 | 100 | 100 | a(min+) | Tam giác cân |
| 4 | 199 | 100 | 100 | a(max-) | Tam giác cân |
| 5 | 200 | 100 | 100 | a(max) | Không phải tam giác (200 < 100+100 sai) |
| 6 | 100 | 1 | 100 | b(min) | Tam giác cân |
| 7 | 100 | 2 | 100 | b(min+) | Tam giác cân |
| 8 | 100 | 199 | 100 | b(max-) | Tam giác cân |
| 9 | 100 | 200 | 100 | b(max) | Không phải tam giác |
| 10 | 100 | 100 | 1 | c(min) | Tam giác cân |
| 11 | 100 | 100 | 2 | c(min+) | Tam giác cân |
| 12 | 100 | 100 | 199 | c(max-) | Tam giác cân |
| 13 | 100 | 100 | 200 | c(max) | Không phải tam giác |

**Biên mạnh — 6n = 6×3 = 18 ca** (mỗi cạnh chạy qua `min-, min, min+, max-, max, max+`, hai cạnh kia ở `nom = 100`; ca nom–nom đã có ở ca 1 bảng trên):

| TT | a | b | c | Loại giá trị | Kết quả mong đợi |
|---|---|---|---|---|---|
| 1 | 0 | 100 | 100 | a(min-) | Báo lỗi dữ liệu |
| 2 | 1 | 100 | 100 | a(min) | Tam giác cân |
| 3 | 2 | 100 | 100 | a(min+) | Tam giác cân |
| 4 | 199 | 100 | 100 | a(max-) | Tam giác cân |
| 5 | 200 | 100 | 100 | a(max) | Không phải tam giác |
| 6 | 201 | 100 | 100 | a(max+) | Báo lỗi dữ liệu |
| 7 | 100 | 0 | 100 | b(min-) | Báo lỗi dữ liệu |
| 8 | 100 | 1 | 100 | b(min) | Tam giác cân |
| 9 | 100 | 2 | 100 | b(min+) | Tam giác cân |
| 10 | 100 | 199 | 100 | b(max-) | Tam giác cân |
| 11 | 100 | 200 | 100 | b(max) | Không phải tam giác |
| 12 | 100 | 201 | 100 | b(max+) | Báo lỗi dữ liệu |
| 13 | 100 | 100 | 0 | c(min-) | Báo lỗi dữ liệu |
| 14 | 100 | 100 | 1 | c(min) | Tam giác cân |
| 15 | 100 | 100 | 2 | c(min+) | Tam giác cân |
| 16 | 100 | 100 | 199 | c(max-) | Tam giác cân |
| 17 | 100 | 100 | 200 | c(max) | Không phải tam giác |
| 18 | 100 | 100 | 201 | c(max+) | Báo lỗi dữ liệu |

Nếu GV tính theo Jorgensen (ngoài tài liệu) thì thêm ca nom–nom thành 19 = 6n + 1 — ghi một dòng chú thích.

**Biên tổ hợp:** `5³ = 125` ca; **tổ hợp mạnh:** `7³ = 343` ca — chỉ nêu số, liệt kê khi đề yêu cầu.

**Giá trị đặc biệt** (§I.2 "Kiểm thử các giá trị đặc biệt", dòng 156–157):

| TT | a | b | c | Lý do chọn | Kết quả mong đợi |
|---|---|---|---|---|---|
| 1 | 1 | 1 | 1 | Tam giác đều nhỏ nhất | Tam giác đều |
| 2 | 200 | 200 | 200 | Tam giác đều lớn nhất | Tam giác đều |
| 3 | 1 | 1 | 2 | Suy biến `c = a + b` | Không phải tam giác |
| 4 | 1 | 2 | 1 | Suy biến `b = a + c` | Không phải tam giác |
| 5 | 2 | 1 | 1 | Suy biến `a = b + c` | Không phải tam giác |
| 6 | 1 | 200 | 200 | Cạnh rất lệch nhưng vẫn là tam giác | Tam giác cân |

**Nhận xét:** BVA giữ 2 biến ở `nom` nên hầu như chỉ sinh tam giác cân — đúng nhược điểm slide nêu: khó khi các biến **phụ thuộc nhau**, không xét ngữ nghĩa (bảng "Ưu / nhược điểm", dòng 159–164).

### 1.4. Bảng quyết định (dùng lại bảng 11 cột của slide, dòng 224–257)

| Điều kiện | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| C1: a < b+c? | F | T | T | T | T | T | T | T | T | T | T |
| C2: b < a+c? | – | F | T | T | T | T | T | T | T | T | T |
| C3: c < a+b? | – | – | F | T | T | T | T | T | T | T | T |
| C4: a = b? | – | – | – | T | T | T | T | F | F | F | F |
| C5: a = c? | – | – | – | T | T | F | F | T | T | F | F |
| C6: b = c? | – | – | – | T | F | T | F | T | F | T | F |
| **Hành động** | | | | | | | | | | | |
| A1: Không phải tam giác | X | X | X | | | | | | | | |
| A2: Tam giác thường | | | | | | | | | | | X |
| A3: Tam giác cân | | | | | | | X | | X | X | |
| A4: Tam giác đều | | | | X | | | | | | | |
| A5: Không hợp lệ | | | | | X | X | | X | | | |

**Kiểm tra đầy đủ** (mỗi `–` tính ×2, n = 6): cột 1 có 5 dấu `–` → 2⁵ = 32; cột 2 có 4 → 16; cột 3 có 3 → 8; cột 4–11 không có `–` → 8 × 1 = 8. Tổng `32 + 16 + 8 + 8 = 64 = 2⁶` ✓. Các cột không chồng lấn (cột 1 có C1 = F; cột 2 có C1 = T, C2 = F; cột 3 có C1 = C2 = T, C3 = F; cột 4–11 đều T,T,T và khác nhau ở C4–C6) → **nhất quán** ✓.

**Vì sao cột 5, 6, 8 không khả thi:** cột 5: a = b và a = c nhưng b ≠ c — trái tính bắc cầu; cột 6: a = b, b = c nhưng a ≠ c; cột 8: a = c, b = c nhưng a ≠ b.

**Ca kiểm thử — 11 ca = 11 cột:**

| TT | a | b | c | Kiểm tra điều kiện | Kết quả mong đợi |
|---|---|---|---|---|---|
| 1 | 4 | 1 | 2 | 4 < 3 sai | Không phải tam giác |
| 2 | 1 | 4 | 2 | 1 < 6 đúng; 4 < 3 sai | Không phải tam giác |
| 3 | 1 | 2 | 4 | 1 < 6, 2 < 5 đúng; 4 < 3 sai | Không phải tam giác |
| 4 | 5 | 5 | 5 | a = b = c | Tam giác đều |
| 5 | ? | ? | ? | — | Không khả thi |
| 6 | ? | ? | ? | — | Không khả thi |
| 7 | 2 | 2 | 3 | a = b, a ≠ c | Tam giác cân |
| 8 | ? | ? | ? | — | Không khả thi |
| 9 | 2 | 3 | 2 | a = c, a ≠ b | Tam giác cân |
| 10 | 3 | 2 | 2 | b = c, a ≠ b | Tam giác cân |
| 11 | 3 | 4 | 5 | ba cạnh khác nhau | Tam giác thường |

Bảng này giả định dữ liệu đã hợp lệ về miền; các ca ngoài miền đã có ở EP và BVA mạnh.

### 1.5. Chuyển trạng thái
Bài toán tam giác là hàm **không có trạng thái** (cùng đầu vào luôn cho cùng đầu ra) → **không áp dụng** sơ đồ chuyển trạng thái; ghi một dòng như vậy khi làm bài tổng hợp (slide 36).

### 1.6. So sánh (dùng cho bài tổng hợp slide 36)

| Kỹ thuật | Số ca | Phát hiện tốt | Hạn chế |
|---|---|---|---|
| EP yếu (+ lớp đầu ra) | 5 (+4) | Dữ liệu sai kiểu, ngoài miền; mỗi loại tam giác | Ghép nhiều lớp sai trong một ca |
| EP mạnh | 125 | Mọi tổ hợp lớp | Quá nhiều ca báo lỗi trùng nhau |
| BVA thường / mạnh | 13 / 18 | Nhầm `<` với `<=` ở biên 1, 200; suy biến `a = b + c` ở max | Gần như chỉ sinh tam giác cân |
| Bảng quyết định | 11 (8 khả thi) | Mọi tổ hợp logic, hoán vị cạnh, cả 4 kết quả | Không kiểm tra miền giá trị |

---

## 2. Ngày tháng hợp lệ

**Đề:** nhập 3 số `ngày, tháng, năm`; cho biết có phải ngày tháng hợp lệ không.

### 2.1. Giả định
- Ba số nguyên; `1 ≤ tháng ≤ 12`; `1 ≤ ngày ≤ 31` (giới hạn thật phụ thuộc tháng/năm); năm trong **1900..2100** (slide không cho — chọn khoảng này để chứa cả 1900, 2000, 2100, ba năm quan trọng của quy tắc năm nhuận).
- Năm nhuận: chia hết cho 400, **hoặc** chia hết cho 4 nhưng không chia hết cho 100.
- Đầu ra: **"Hợp lệ"** hoặc **"Không hợp lệ"** (mọi đầu vào sai — kể cả không phải số — đều trả "Không hợp lệ").
- Tháng 30 ngày: 4, 6, 9, 11. Tháng 31 ngày: 1, 3, 5, 7, 8, 10, 12. Tháng 2: 28 hoặc 29 ngày.

### 2.2. Phân vùng tương đương

| Biến | Lớp hợp lệ | Lớp không hợp lệ | Số lớp |
|---|---|---|---|
| Ngày | D1: 1–28 · D2: 29 · D3: 30 · D4: 31 | D5: < 1 · D6: > 31 · D7: không nguyên · D8: không phải số | 8 |
| Tháng | T1: tháng 30 ngày · T2: tháng 31 ngày · T3: tháng 2 | T4: < 1 · T5: > 12 · T6: không nguyên · T7: không phải số | 7 |
| Năm | N1: chia hết 400 (2000) · N2: chia hết 4, không chia hết 100 (2024) · N3: chia hết 100, không chia hết 400 (1900) · N4: không chia hết 4 (2023) | N5: < 1900 · N6: > 2100 · N7: không nguyên · N8: không phải số | 8 |

Ngày được chia 4 lớp hợp lệ vì 28/29/30/31 là các ngưỡng cuối tháng; năm chia 4 lớp theo đúng 4 nhánh của quy tắc năm nhuận.

**Yếu:** `max(8, 7, 8)` = **8 ca** (tháng hết lớp ở ca 7 → ca 8 quay về T1):

| TT | Lớp | Ngày | Tháng | Năm | Kết quả mong đợi |
|---|---|---|---|---|---|
| 1 | D1, T1, N1 | 15 | 4 | 2000 | Hợp lệ |
| 2 | D2, T2, N2 | 29 | 1 | 2024 | Hợp lệ |
| 3 | D3, T3, N3 | 30 | 2 | 1900 | Không hợp lệ (tháng 2 không có ngày 30) |
| 4 | D4, T4, N4 | 31 | 0 | 2023 | Không hợp lệ |
| 5 | D5, T5, N5 | 0 | 13 | 1899 | Không hợp lệ |
| 6 | D6, T6, N6 | 32 | 6.5 | 2101 | Không hợp lệ |
| 7 | D7, T7, N7 | 15.5 | "abc" | 2000.5 | Không hợp lệ |
| 8 | D8, T1, N8 | "x" | 4 | "y" | Không hợp lệ |

**Mạnh:** `8 × 7 × 8` = **448 ca**:

| TT | Lớp | Ngày | Tháng | Năm | Kết quả mong đợi |
|---|---|---|---|---|---|
| 1 | D1, T1, N1 | 15 | 4 | 2000 | Hợp lệ |
| 2 | D1, T1, N2 | 15 | 4 | 2024 | Hợp lệ |
| 3 | D1, T1, N3 | 15 | 4 | 1900 | Hợp lệ |
| 4 | D1, T1, N4 | 15 | 4 | 2023 | Hợp lệ |
| 5 | D1, T1, N5 | 15 | 4 | 1899 | Không hợp lệ |
| 6 | D1, T1, N6 | 15 | 4 | 2101 | Không hợp lệ |
| 7 | D1, T1, N7 | 15 | 4 | 2000.5 | Không hợp lệ |
| 8 | D1, T1, N8 | 15 | 4 | "y" | Không hợp lệ |
| … | … | … | … | … | … |
| 448 | D8, T7, N8 | "x" | "abc" | "y" | Không hợp lệ |

Nếu chỉ tổ hợp các lớp **hợp lệ**: `4 × 3 × 4 = 48` ca (ứng với *strong normal* của Jorgensen — ngoài tài liệu, chỉ nêu khi được hỏi).

**Nhận xét:** trong EP yếu, lớp N3 (năm 1900) chỉ xuất hiện ở ca 3, nơi kết quả đã sai vì ngày 30/2 → quy tắc năm thế kỷ **không được kiểm tra thực sự**. Bảng quyết định (2.4) và giá trị đặc biệt (2.3) bù chỗ này.

### 2.3. Phân tích giá trị biên

| Biến | min- | min | min+ | nom | max- | max | max+ |
|---|---|---|---|---|---|---|---|
| Ngày (1..31) | 0 | 1 | 2 | 16 | 30 | 31 | 32 |
| Tháng (1..12) | 0 | 1 | 2 | 6 | 11 | 12 | 13 |
| Năm (1900..2100) | 1899 | 1900 | 1901 | 2000 | 2099 | 2100 | 2101 |

`nom` = giá trị giữa miền: ngày (1+31)/2 = 16; tháng (1+12)/2 = 6,5 → chọn 6; năm (1900+2100)/2 = 2000.

**Biên thường — 4n + 1 = 13 ca:**

| TT | Ngày | Tháng | Năm | Loại giá trị | Kết quả mong đợi |
|---|---|---|---|---|---|
| 1 | 16 | 6 | 2000 | nom–nom–nom | Hợp lệ |
| 2 | 1 | 6 | 2000 | ngày(min) | Hợp lệ |
| 3 | 2 | 6 | 2000 | ngày(min+) | Hợp lệ |
| 4 | 30 | 6 | 2000 | ngày(max-) | Hợp lệ |
| 5 | 31 | 6 | 2000 | ngày(max) | **Không hợp lệ** (tháng 6 có 30 ngày) |
| 6 | 16 | 1 | 2000 | tháng(min) | Hợp lệ |
| 7 | 16 | 2 | 2000 | tháng(min+) | Hợp lệ |
| 8 | 16 | 11 | 2000 | tháng(max-) | Hợp lệ |
| 9 | 16 | 12 | 2000 | tháng(max) | Hợp lệ |
| 10 | 16 | 6 | 1900 | năm(min) | Hợp lệ |
| 11 | 16 | 6 | 1901 | năm(min+) | Hợp lệ |
| 12 | 16 | 6 | 2099 | năm(max-) | Hợp lệ |
| 13 | 16 | 6 | 2100 | năm(max) | Hợp lệ |

**Biên mạnh — 6n = 18 ca:**

| TT | Ngày | Tháng | Năm | Loại giá trị | Kết quả mong đợi |
|---|---|---|---|---|---|
| 1 | 0 | 6 | 2000 | ngày(min-) | Không hợp lệ |
| 2 | 1 | 6 | 2000 | ngày(min) | Hợp lệ |
| 3 | 2 | 6 | 2000 | ngày(min+) | Hợp lệ |
| 4 | 30 | 6 | 2000 | ngày(max-) | Hợp lệ |
| 5 | 31 | 6 | 2000 | ngày(max) | Không hợp lệ (tháng 6 có 30 ngày) |
| 6 | 32 | 6 | 2000 | ngày(max+) | Không hợp lệ |
| 7 | 16 | 0 | 2000 | tháng(min-) | Không hợp lệ |
| 8 | 16 | 1 | 2000 | tháng(min) | Hợp lệ |
| 9 | 16 | 2 | 2000 | tháng(min+) | Hợp lệ |
| 10 | 16 | 11 | 2000 | tháng(max-) | Hợp lệ |
| 11 | 16 | 12 | 2000 | tháng(max) | Hợp lệ |
| 12 | 16 | 13 | 2000 | tháng(max+) | Không hợp lệ |
| 13 | 16 | 6 | 1899 | năm(min-) | Không hợp lệ |
| 14 | 16 | 6 | 1900 | năm(min) | Hợp lệ |
| 15 | 16 | 6 | 1901 | năm(min+) | Hợp lệ |
| 16 | 16 | 6 | 2099 | năm(max-) | Hợp lệ |
| 17 | 16 | 6 | 2100 | năm(max) | Hợp lệ |
| 18 | 16 | 6 | 2101 | năm(max+) | Không hợp lệ |

**Biên tổ hợp:** `5³ = 125`; **tổ hợp mạnh:** `7³ = 343`.

**Giá trị đặc biệt** (§I.2 "Kiểm thử các giá trị đặc biệt") — biên thật của ngày phụ thuộc tháng/năm nên BVA độc lập từng biến bỏ sót:

| TT | Ngày | Tháng | Năm | Lý do chọn | Kết quả mong đợi |
|---|---|---|---|---|---|
| 1 | 29 | 2 | 2000 | Chia hết 400 → nhuận | Hợp lệ |
| 2 | 29 | 2 | 1900 | Chia hết 100, không chia hết 400 → không nhuận | Không hợp lệ |
| 3 | 29 | 2 | 2024 | Chia hết 4, không chia hết 100 → nhuận | Hợp lệ |
| 4 | 29 | 2 | 2023 | Không chia hết 4 | Không hợp lệ |
| 5 | 28 | 2 | 2023 | Ngày cuối tháng 2 năm thường | Hợp lệ |
| 6 | 29 | 2 | 2100 | Biên trên của miền năm, không nhuận | Không hợp lệ |
| 7 | 31 | 4 | 2023 | Ngày 31 của tháng 30 ngày | Không hợp lệ |
| 8 | 31 | 12 | 2100 | Ngày lớn nhất của miền | Hợp lệ |
| 9 | 1 | 1 | 1900 | Ngày nhỏ nhất của miền | Hợp lệ |

### 2.4. Bảng quyết định (bảng hỗn hợp: logic + tổng quát)

Điều kiện:
- **C0:** dữ liệu trong miền? (ba số nguyên, `1 ≤ ngày ≤ 31`, `1 ≤ tháng ≤ 12`, `1900 ≤ năm ≤ 2100`) — `T`/`F`
- **C1:** loại tháng — `M30` (4, 6, 9, 11) / `M31` (1, 3, 5, 7, 8, 10, 12) / `M2` (tháng 2) — 3 giá trị
- **C2:** ngày — `1–28` / `29` / `30` / `31` — 4 giá trị
- **C3:** năm nhuận? — `T`/`F` (xác định bằng bảng phụ 2.5)

Hành động: **A1: Hợp lệ**, **A2: Không hợp lệ**.

| Điều kiện | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| C0: trong miền? | F | T | T | T | T | T | T | T | T | T | T |
| C1: loại tháng | – | M30 | M30 | M30 | M30 | M31 | M2 | M2 | M2 | M2 | M2 |
| C2: ngày | – | 1–28 | 29 | 30 | 31 | – | 1–28 | 29 | 29 | 30 | 31 |
| C3: năm nhuận? | – | – | – | – | – | – | – | T | F | – | – |
| **Hành động** | | | | | | | | | | | |
| A1: Hợp lệ | | X | X | X | | X | X | X | | | |
| A2: Không hợp lệ | X | | | | X | | | | X | X | X |

**Kiểm tra đầy đủ.** Không gian tổ hợp = `2 (C0) × 3 (C1) × 4 (C2) × 2 (C3)` = **48**. Mỗi `–` nhân với số giá trị của điều kiện đó:
- Cột 1: C1 `–` (×3), C2 `–` (×4), C3 `–` (×2) → 24
- Cột 2–5: C3 `–` (×2) → 4 × 2 = 8
- Cột 6: C2 `–` (×4), C3 `–` (×2) → 8
- Cột 7: C3 `–` → 2; cột 8: 1; cột 9: 1; cột 10: C3 `–` → 2; cột 11: C3 `–` → 2 → cộng 8

Tổng `24 + 8 + 8 + 8 = 48` ✓. Các cột khác nhau ở ít nhất một điều kiện có giá trị cụ thể → không chồng lấn → **nhất quán** ✓. Không có cột không khả thi.

**Ca kiểm thử — 11 ca = 11 cột:**

| TT | Cột | Ngày | Tháng | Năm | Kết quả mong đợi |
|---|---|---|---|---|---|
| 1 | 1 | 15 | 13 | 2023 | Không hợp lệ |
| 2 | 2 | 15 | 4 | 2023 | Hợp lệ |
| 3 | 3 | 29 | 4 | 2023 | Hợp lệ |
| 4 | 4 | 30 | 4 | 2023 | Hợp lệ |
| 5 | 5 | 31 | 4 | 2023 | Không hợp lệ |
| 6 | 6 | 31 | 1 | 2023 | Hợp lệ |
| 7 | 7 | 28 | 2 | 2023 | Hợp lệ |
| 8 | 8 | 29 | 2 | 2024 | Hợp lệ |
| 9 | 9 | 29 | 2 | 2023 | Không hợp lệ |
| 10 | 10 | 30 | 2 | 2024 | Không hợp lệ |
| 11 | 11 | 31 | 2 | 2024 | Không hợp lệ |

### 2.5. Bảng phụ — năm nhuận (bảng logic)

| Điều kiện | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| C1: năm chia hết 4? | F | T | T | T |
| C2: năm chia hết 100? | – | F | T | T |
| C3: năm chia hết 400? | – | – | F | T |
| **Hành động** | | | | |
| A1: Năm nhuận | | X | | X |
| A2: Năm không nhuận | X | | X | |
| Ví dụ năm | 2023 | 2024 | 1900 | 2000 |

Kiểm tra đầy đủ: `2² + 2¹ + 1 + 1 = 4 + 2 + 1 + 1 = 8 = 2³` ✓. Các tổ hợp mâu thuẫn (chia hết 100 mà không chia hết 4; chia hết 400 mà không chia hết 100) đã nằm trong cột có `–`, nên không cần cột "Không khả thi" riêng.

Ca 8 (2024) và ca 9 (2023) ở 2.4 đã phủ cột 2 và cột 1 của bảng phụ. Để phủ **cả 4 cột**, thêm 2 ca:

| TT | Ngày | Tháng | Năm | Cột bảng phụ | Kết quả mong đợi |
|---|---|---|---|---|---|
| 12 | 29 | 2 | 1900 | 3 | Không hợp lệ |
| 13 | 29 | 2 | 2000 | 4 | Hợp lệ |

→ Bảng quyết định cho tổng cộng **13 ca**.

### 2.6. Chuyển trạng thái
Hàm kiểm tra ngày **không có trạng thái** → không áp dụng; ghi rõ khi làm bài tổng hợp.

---

## 3. Phương trình bậc nhất và bậc 2 — phân vùng tương đương (`📝 Bài tập (slide 18)`)

### 3.1. Giả định chung
- Hệ số là **số thực** → không có lớp "không phải số nguyên"; lớp không hợp lệ chỉ còn "không phải số".
- Dữ liệu không phải số → "Báo lỗi dữ liệu".

### 3.2. Bậc nhất `ax + b = 0`

| Biến | Lớp 1 | Lớp 2 | Lớp 3 (không hợp lệ) |
|---|---|---|---|
| a | a ≠ 0 | a = 0 | không phải số |
| b | b ≠ 0 | b = 0 | không phải số |

**Yếu:** `max(3, 3)` = **3 ca**; **mạnh:** `3 × 3` = **9 ca**.

| TT (mạnh) | a | b | Kết quả mong đợi |
|---|---|---|---|
| 1 | 2 | −4 | x = 2 |
| 2 | 2 | 0 | x = 0 |
| 3 | 2 | "b" | Báo lỗi dữ liệu |
| 4 | 0 | −4 | Vô nghiệm |
| 5 | 0 | 0 | Vô số nghiệm |
| 6 | 0 | "b" | Báo lỗi dữ liệu |
| 7 | "a" | −4 | Báo lỗi dữ liệu |
| 8 | "a" | 0 | Báo lỗi dữ liệu |
| 9 | "a" | "b" | Báo lỗi dữ liệu |

Ca yếu (đường chéo): (2, −4) → x = 2; (0, 0) → vô số nghiệm; ("a", "b") → báo lỗi.

### 3.3. Bậc 2 `ax² + bx + c = 0`

**Cách 1 — phân vùng theo từng biến** (đúng công thức của slide):

| Biến | Lớp 1 | Lớp 2 | Lớp 3 (không hợp lệ) |
|---|---|---|---|
| a | a ≠ 0 | a = 0 | không phải số |
| b | b ≠ 0 | b = 0 | không phải số |
| c | c ≠ 0 | c = 0 | không phải số |

**Yếu:** `max(3, 3, 3)` = **3 ca**:

| TT | a | b | c | Kết quả mong đợi |
|---|---|---|---|---|
| 1 | 1 | −3 | 2 | Δ = 1 → x₁ = 1, x₂ = 2 |
| 2 | 0 | 0 | 0 | Vô số nghiệm |
| 3 | "a" | "b" | "c" | Báo lỗi dữ liệu |

**Mạnh:** `3 × 3 × 3` = **27 ca**. Có `2 × 2 × 2 = 8` ca cả ba hệ số hợp lệ; `27 − 8 = 19` ca còn lại chứa ít nhất một hệ số không phải số → báo lỗi dữ liệu. Tám ca hợp lệ:

| TT | Lớp (a, b, c) | a | b | c | Kết quả mong đợi |
|---|---|---|---|---|---|
| 1 | ≠0, ≠0, ≠0 | 1 | −3 | 2 | Δ = 9 − 8 = 1 → x₁ = 1, x₂ = 2 |
| 2 | ≠0, ≠0, =0 | 1 | −3 | 0 | Δ = 9 → x₁ = 0, x₂ = 3 |
| 3 | ≠0, =0, ≠0 | 1 | 0 | −4 | Δ = 16 → x = ±2 |
| 4 | ≠0, =0, =0 | 2 | 0 | 0 | Δ = 0 → nghiệm kép x = 0 |
| 5 | =0, ≠0, ≠0 | 0 | 2 | −4 | Bậc nhất → x = 2 |
| 6 | =0, ≠0, =0 | 0 | 2 | 0 | Bậc nhất → x = 0 |
| 7 | =0, =0, ≠0 | 0 | 0 | 5 | Vô nghiệm |
| 8 | =0, =0, =0 | 0 | 0 | 0 | Vô số nghiệm |

**Điểm yếu của cách 1:** lớp (≠0, ≠0, ≠0) có thể cho **cả ba** kết quả tuỳ Δ (ví dụ `1, −3, 2` → 2 nghiệm; `1, −2, 1` → nghiệm kép; `1, 1, 1` → vô nghiệm) → các giá trị trong lớp **không** "tác động tương tự" như định nghĩa của slide (§I.1 "Khái niệm", dòng 60). Cần cách 2.

**Cách 2 — phân vùng theo đầu ra (Δ = b² − 4ac)** — nên nộp kèm cách 1:

| TT | Lớp | a | b | c | Tính | Kết quả mong đợi |
|---|---|---|---|---|---|---|
| 1 | a ≠ 0, Δ > 0 | 1 | −3 | 2 | Δ = 9 − 8 = 1 | Hai nghiệm phân biệt x₁ = 1, x₂ = 2 |
| 2 | a ≠ 0, Δ = 0 | 1 | −2 | 1 | Δ = 4 − 4 = 0 | Nghiệm kép x = 1 |
| 3 | a ≠ 0, Δ < 0 | 1 | 1 | 1 | Δ = 1 − 4 = −3 | Vô nghiệm (thực) |
| 4 | a = 0, b ≠ 0 | 0 | 2 | −4 | x = −c/b | x = 2 |
| 5 | a = 0, b = 0, c = 0 | 0 | 0 | 0 | — | Vô số nghiệm |
| 6 | a = 0, b = 0, c ≠ 0 | 0 | 0 | 5 | — | Vô nghiệm |
| 7 | a không phải số | "a" | 1 | 1 | — | Báo lỗi dữ liệu |
| 8 | b không phải số | 1 | "b" | 1 | — | Báo lỗi dữ liệu |
| 9 | c không phải số | 1 | 1 | "c" | — | Báo lỗi dữ liệu |

6 lớp hợp lệ + 3 lớp không hợp lệ (mỗi hệ số thử riêng) = **9 ca**.

---

## 4. Nhập mã PIN ATM — sơ đồ chuyển trạng thái (ví dụ §I.4, dòng 271–281)

### 4.1. Mô hình (giữ nguyên slide)
Trạng thái: **S1** start · **S2** wait for PIN · **S3** 1st try · **S4** 2nd try · **S5** 3rd try · **S6** access to account · **S7** eat card.
Sự kiện: **E1** card inserted · **E2** enter PIN · **E3** PIN OK · **E4** PIN not OK.

| Chuyển | Từ | Sự kiện | Đến |
|---|---|---|---|
| T1 | S1 | E1 card inserted | S2 |
| T2 | S2 | E2 enter PIN | S3 |
| T3 | S3 | E3 PIN OK | S6 |
| T4 | S3 | E4 PIN not OK | S4 |
| T5 | S4 | E3 PIN OK | S6 |
| T6 | S4 | E4 PIN not OK | S5 |
| T7 | S5 | E3 PIN OK | S6 |
| T8 | S5 | E4 PIN not OK | S7 |

```mermaid
stateDiagram-v2
    [*] --> S1
    S1 --> S2: T1 card inserted
    S2 --> S3: T2 enter PIN
    S3 --> S6: T3 PIN OK
    S3 --> S4: T4 PIN not OK
    S4 --> S6: T5 PIN OK
    S4 --> S5: T6 PIN not OK
    S5 --> S6: T7 PIN OK
    S5 --> S7: T8 PIN not OK
    S6 --> [*]
    S7 --> [*]
```

### 4.2. Bảng trạng thái (7 trạng thái × 4 sự kiện = 28 ô)

| Trạng thái \ Sự kiện | E1 card inserted | E2 enter PIN | E3 PIN OK | E4 PIN not OK |
|---|---|---|---|---|
| S1 start | S2 | – | – | – |
| S2 wait for PIN | – | S3 | – | – |
| S3 1st try | – | – | S6 | S4 |
| S4 2nd try | – | – | S6 | S5 |
| S5 3rd try | – | – | S6 | S7 |
| S6 access to account | – | – | – | – |
| S7 eat card | – | – | – | – |

8 ô hợp lệ (đúng 8 chuyển T1–T8), **20 ô `–`** là chuyển không hợp lệ (28 − 8 = 20).
Graham-ch04 dòng 630–633 cũng dùng `–` cho ô không hợp lệ; S6 là điểm bắt đầu của một sơ đồ giao dịch khác (dòng 616).

### 4.3. Ca kiểm thử theo mức bao phủ

| Ca | Kịch bản | Dãy chuyển | Trạng thái đi qua | Kết quả mong đợi |
|---|---|---|---|---|
| TC1 | PIN đúng lần 1 | T1, T2, T3 | S1, S2, S3, S6 | Vào tài khoản |
| TC2 | PIN sai cả 3 lần | T1, T2, T4, T6, T8 | S1, S2, S3, S4, S5, S7 | Nuốt thẻ |
| TC3 | Sai lần 1, đúng lần 2 | T1, T2, T4, T5 | S1, S2, S3, S4, S6 | Vào tài khoản |
| TC4 | Sai 2 lần, đúng lần 3 | T1, T2, T4, T6, T7 | S1, S2, S3, S4, S5, S6 | Vào tài khoản |

- **Mọi trạng thái (mức của slide):** TC1 + TC2 đi qua đủ 7/7 trạng thái → **2 ca**. (Graham-ch04 dòng 618 chọn đúng hai ca này.)
- **Mọi chuyển / 0-switch** [mở rộng ngoài slide]: TC1 + TC2 mới phủ T1, T2, T3, T4, T6, T8 (6/8); thiếu T5, T7 → thêm TC3, TC4 → **4 ca**, phủ 8/8.
- **Cặp chuyển / 1-switch** [mở rộng ngoài slide]: số cặp = Σ (chuyển vào X) × (chuyển ra khỏi X):

| Trạng thái X | Chuyển vào | Chuyển ra | Số cặp | Các cặp |
|---|---|---|---|---|
| S2 | T1 | T2 | 1 × 1 = 1 | (T1, T2) |
| S3 | T2 | T3, T4 | 1 × 2 = 2 | (T2, T3), (T2, T4) |
| S4 | T4 | T5, T6 | 1 × 2 = 2 | (T4, T5), (T4, T6) |
| S5 | T6 | T7, T8 | 1 × 2 = 2 | (T6, T7), (T6, T8) |
| S1, S6, S7 | — | — | 0 | S1 không có chuyển vào; S6, S7 không có chuyển ra |

Tổng **7 cặp**. TC1 phủ (T1,T2), (T2,T3); TC2 phủ (T1,T2), (T2,T4), (T4,T6), (T6,T8); TC3 phủ (T4,T5); TC4 phủ (T6,T7) → **7/7**. Vì sơ đồ của slide không có vòng lặp, 4 ca của 0-switch đã đạt luôn 1-switch. Nếu đề bổ sung chuyển `cancel` hay `time-out` về S1 (Graham-ch04 dòng 611–616), phải tính lại.

### 4.4. Ca kiểm thử chuyển không hợp lệ (chọn từ 20 ô `–`)
Giả định: hệ thống **bỏ qua** sự kiện không hợp lệ, giữ nguyên trạng thái.

| Ca | Trạng thái hiện tại | Sự kiện | Kết quả mong đợi |
|---|---|---|---|
| TC5 | S1 start | E2 enter PIN (chưa đưa thẻ) | Bỏ qua, vẫn ở S1 |
| TC6 | S2 wait for PIN | E1 card inserted (đưa thẻ thứ hai) | Bỏ qua, vẫn ở S2 |
| TC7 | S3 1st try | E1 card inserted | Bỏ qua, vẫn ở S3 |
| TC8 | S7 eat card | E3 PIN OK | Bỏ qua, thẻ vẫn bị giữ |

Muốn phủ **mọi** chuyển không hợp lệ thì cần 20 ca, mỗi ô `–` một ca (Graham-ch04 dòng 782).

---

## 5. Pairwise 3 × 3 × 2 bằng mảng trực giao — [mở rộng ngoài slide — chỉ dùng khi đề yêu cầu]

Nguồn: Naik-ch09 §9.3 (mảng `L9(3⁴)`, dòng 434–450); ví dụ cùng kích thước ở Spillner-ch05 "Pairwise Combination Testing" (dòng 925–962, cũng ra 9 ca).
Tham số: HĐH {Win, Linux, Mac} · Ngôn ngữ {VI, EN, FR} · Màn hình {Nhỏ, Lớn}. Đủ tổ hợp = `3 × 3 × 2 = 18`.

Các bước: 3 tham số → cần ≥ 3 cột; nhiều nhất 3 giá trị → 3 mức → chọn `L9(3⁴)` (9 hàng, 4 cột), dùng 3 cột đầu, bỏ cột 4. Màn hình chỉ có 2 giá trị: mức 1 = Nhỏ, mức 2 = Lớn, mức 3 = **chọn tự do**.

| Ca | Cột 1 | Cột 2 | Cột 3 | HĐH | Ngôn ngữ | Màn hình |
|---|---|---|---|---|---|---|
| 1 | 1 | 1 | 1 | Win | VI | Nhỏ |
| 2 | 1 | 2 | 2 | Win | EN | Lớn |
| 3 | 1 | 3 | 3 | Win | FR | tự chọn |
| 4 | 2 | 1 | 2 | Linux | VI | Lớn |
| 5 | 2 | 2 | 3 | Linux | EN | tự chọn |
| 6 | 2 | 3 | 1 | Linux | FR | Nhỏ |
| 7 | 3 | 1 | 3 | Mac | VI | tự chọn |
| 8 | 3 | 2 | 1 | Mac | EN | Nhỏ |
| 9 | 3 | 3 | 2 | Mac | FR | Lớn |

Kiểm tra từng đôi cột:
- (HĐH, Ngôn ngữ): 9 hàng cho đủ 9 cặp (1,1) … (3,3) ✓
- (HĐH, Màn hình): Win–Nhỏ (1), Win–Lớn (2); Linux–Nhỏ (6), Linux–Lớn (4); Mac–Nhỏ (8), Mac–Lớn (9) ✓
- (Ngôn ngữ, Màn hình): VI–Nhỏ (1), VI–Lớn (4); EN–Nhỏ (8), EN–Lớn (2); FR–Nhỏ (6), FR–Lớn (9) ✓

→ **9 ca** thay cho 18, đủ mọi cặp; ba ô "tự chọn" có thể lấy giá trị dùng nhiều nhất (Spillner dòng 961).
