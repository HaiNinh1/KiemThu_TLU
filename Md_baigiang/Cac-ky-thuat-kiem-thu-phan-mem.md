# CÁC KỸ THUẬT KIỂM THỬ PHẦN MỀM

> Môn: Kiểm thử và đảm bảo chất lượng phần mềm — GV: Nguyễn Thị Phương Dung
> Nguồn: `Cac ky thuat kiem thu phan mem 16-9-25.pdf` (109 slide)

---

## PHẦN 0. TỔNG QUAN

### 0.1. Mục đích
Kỹ thuật kiểm thử dùng để xác định:
- **Điều kiện kiểm thử** (test condition)
- **Trường hợp kiểm thử** (test case)
- **Dữ liệu kiểm thử** (test data)

### 0.2. Ba loại kỹ thuật
| Loại | Tên khác | Dựa trên | Tập trung vào |
|---|---|---|---|
| **Hộp đen** (black-box) | Kiểm thử hành vi | Phân tích cơ sở kiểm thử (yêu cầu, đặc tả, use case, thói quen người dùng) | Đầu vào / đầu ra, **không** tham chiếu cấu trúc bên trong |
| **Hộp trắng** (white-box) | Kiểm thử cấu trúc | Kiến trúc, thiết kế chi tiết, cấu trúc bên trong, mã nguồn | Cấu trúc và xử lý bên trong |
| **Dựa trên kinh nghiệm** | — | Kinh nghiệm của developer, tester, người dùng | Lỗi có thể xảy ra và phân bố của chúng |

Hộp đen áp dụng được cho **cả kiểm thử chức năng và phi chức năng**.
Kỹ thuật kinh nghiệm thường **kết hợp** với hộp đen + hộp trắng.

### 0.3. Yếu tố chọn kỹ thuật kiểm thử
- Độ phức tạp của thành phần/hệ thống
- Tiêu chuẩn quy định, độ an toàn
- Yêu cầu khách hàng / hợp đồng
- Mức độ và loại rủi ro
- Tài liệu có sẵn
- Kiến thức & kỹ năng người kiểm thử
- Công cụ có sẵn
- Thời gian và ngân sách
- Mô hình vòng đời phát triển phần mềm
- Các loại lỗi dự kiến

> Có thể **kết hợp** nhiều kỹ thuật để có kết quả tốt hơn.

### 0.4. Đo mức độ phù hợp (coverage)
- Hộp đen: đo theo các hạng mục được kiểm tra **trong cơ sở kiểm thử**.
- Hộp trắng: đo theo các mục được kiểm tra **trong một cấu trúc đã chọn** (mã, giao diện).
- Tiêu chuẩn tham chiếu: **ISO/IEC/IEEE 29119-4**.

---

# PHẦN I. KỸ THUẬT KIỂM THỬ HỘP ĐEN

Bốn phương pháp xây dựng ca kiểm thử:
1. Phân vùng tương đương (Equivalence Partitioning)
2. Phân tích giá trị biên (Boundary Value Analysis)
3. Bảng quyết định (Decision Table)
4. Sơ đồ chuyển trạng thái (State Transition)

---

## I.1. PHÂN VÙNG TƯƠNG ĐƯƠNG

### Khái niệm
Chia dữ liệu đầu vào thành các **vùng tương đương**, sao cho mọi giá trị trong cùng một vùng có **tác động tương tự** với chương trình. Mỗi vùng chọn **một giá trị đại diện bất kỳ** để xây dựng ca kiểm thử.

- **Phân vùng hợp lệ**: chứa các giá trị được hệ thống chấp nhận.
- **Phân vùng không hợp lệ**: chứa các giá trị bị hệ thống từ chối.

### Cách xác định vùng tương đương
- Phân tích mã nguồn, hoặc
- Dựa vào hiểu biết về chức năng chương trình.

**Ví dụ:** `A` là số nguyên trong khoảng 1..200
- Miền hợp lệ: `1 ≤ A ≤ 200`
- Miền không hợp lệ (4 miền):
  1. Dữ liệu không phải là số
  2. Giá trị số `< 1`
  3. Giá trị số `> 200`
  4. Giá trị không phải số nguyên

### Xác định số ca kiểm thử
| Loại | Định nghĩa | Số ca kiểm thử |
|---|---|---|
| **Lớp tương đương yếu** (weak) | Mỗi vùng tương đương có **ít nhất một** phần tử xuất hiện trong một ca kiểm thử nào đó | = **số lớp tương đương lớn nhất** của các miền đầu vào |
| **Lớp tương đương mạnh** (strong) | Xét **mọi tổ hợp** của các miền tương đương | = **tích** số lớp của các miền |

**Ví dụ:** chương trình có 3 biến `a, b, c` với miền tương đương
`A = A1 ∪ A2 ∪ A3`, `B = B1 ∪ B2 ∪ B3 ∪ B4`, `C = C1 ∪ C2`

*Yếu* → max(3, 4, 2) = **4 ca**:

| TT | a | b | c |
|---|---|---|---|
| 1 | a1 | b1 | c1 |
| 2 | a2 | b2 | c2 |
| 3 | a3 | b3 | c1 |
| 4 | a1 | b4 | c2 |

*Mạnh* → 3 × 4 × 2 = **24 ca**:

| TT | a | b | c |
|---|---|---|---|
| 1 | a1 | b1 | c1 |
| 2 | a1 | b1 | c2 |
| 3 | a1 | b2 | c1 |
| 4 | a1 | b2 | c2 |
| 5 | a1 | b3 | c1 |
| 6 | a1 | b3 | c2 |
| 7 | a1 | b4 | c1 |
| 8 | a1 | b4 | c2 |
| … | … | … | … |
| 24 | a3 | b4 | c2 |

### 📝 Bài tập (slide 18)
1. Áp dụng phân vùng tương đương, xác định số ca kiểm thử cho chương trình **giải phương trình bậc nhất**.
2. Áp dụng phân vùng tương đương cho chương trình **giải phương trình bậc 2**.

---

## I.2. PHÂN TÍCH GIÁ TRỊ BIÊN

### Bối cảnh
Xét hàm `y = f(x1, x2)` với: `x1, x2, y ∈ N`, `a < x1 < b`, `c < x2 < d` (a, b, c, d là hằng số).

Lỗi thường xảy ra khi lập trình viên **không kiểm tra đúng khoảng giá trị hợp lệ** (ví dụ nhầm `a < x1` với `a <= x1`).

### Các giá trị cần chọn cho mỗi biến
- **min** — cực tiểu
- **min+** — cạnh cực tiểu trong miền xác định
- **nom** — giá trị giữa miền (giá trị thông thường)
- **max-** — cạnh cực đại trong miền xác định
- **max** — cực đại

### Kiểm thử giá trị biên (thường) — `4n + 1`
Giữ các biến khác ở `nom`, cho một biến chạy qua min / min+ / max- / max.

| TT | X1 | X2 |
|---|---|---|
| 1 | x1(nom) | x2(nom) |
| 2 | x1(min) | x2(nom) |
| 3 | x1(min+) | x2(nom) |
| 4 | x1(max-) | x2(nom) |
| 5 | x1(max) | x2(nom) |
| 6 | x1(nom) | x2(min) |
| 7 | x1(nom) | x2(min+) |
| 8 | x1(nom) | x2(max-) |
| 9 | x1(nom) | x2(max) |

> Slide ghi tổng số ca của hàm n biến là **4*n** (bảng trên có thêm 1 ca nom-nom).
> Tùy miền xác định mà số ca có thể ít hơn — ví dụ biến kiểu Boolean chỉ có true/false nên **không có** giá trị cận biên và giá trị giữa.

### Kiểm thử giá trị biên mạnh — `6*n`
Bổ sung các giá trị **cận biên bên ngoài miền xác định** (min-, max+) → kiểm tra chương trình có **xử lý ngoại lệ** hay không.

### Kiểm thử giá trị biên tổ hợp
Mỗi biến đều lấy tất cả các giá trị biên, cận biên và giá trị thông thường:
- Chỉ trong miền xác định: **5ⁿ** ca
- Cả trong và ngoài miền xác định: **7ⁿ** ca

### Kiểm thử các giá trị đặc biệt
Dựa trên hiểu biết bài toán + miền ứng dụng + kinh nghiệm cá nhân. Hiệu quả **phụ thuộc vào khả năng của người kiểm thử**.

### Ưu / nhược điểm của kiểm thử giá trị biên
| Ưu điểm | Nhược điểm |
|---|---|
| Phù hợp khi các biến **độc lập** | Khó khi các biến có **quan hệ phụ thuộc** |
| | Không quan tâm tính chất, đặc trưng của hàm |
| | Không xét ngữ nghĩa của biến |

### 📝 Bài tập (slide 26)
1. Phân tích giá trị biên cho chương trình nhập 3 số, xác định có phải **ngày tháng hợp lệ** không.
2. Phân tích giá trị biên cho chương trình nhập 3 số, xác định có là **3 cạnh tam giác** không; nếu đúng thì loại tam giác gì.

---

## I.3. BẢNG QUYẾT ĐỊNH

### Cấu trúc bảng — 4 thành phần
1. **Biểu thức điều kiện** C1, C2, C3… (biến hoặc biểu thức quan hệ)
2. **Giá trị điều kiện**:
   - `T`, `F`, `–` (bảng quyết định **logic**)
   - Các giá trị cụ thể (bảng quyết định **tổng quát**)
3. **Hành động** A1, A2, A3, A4… (thủ tục/thao tác cần thực hiện)
4. **Giá trị hành động**: có xảy ra hay không — `X` là có.

**Ví dụ bảng tổng quát:**

| | Quy tắc | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| **Điều kiện** | C1 | T | T | T | F | F | F |
| | C2 | T | T | F | T | F | F |
| | C3 | T | F | – | – | T | F |
| **Hành động** | A1 | X | X | | X | | |
| | A2 | | X | | | X | |
| | A3 | X | | X | | | X |
| | A4 | | | X | | X | |

### Ví dụ: khắc phục sự cố máy in

| Điều kiện | | | | | | | | |
|---|---|---|---|---|---|---|---|---|
| Máy in không in | Y | Y | Y | Y | N | N | N | N |
| Đèn đỏ nhấp nháy | Y | Y | N | N | Y | Y | N | N |
| Không nhận ra máy in | Y | N | Y | N | Y | N | Y | N |
| **Hành động** | | | | | | | | |
| Kiểm tra dây nguồn | X | | | | | | | |
| Kiểm tra dây tín hiệu | X | | X | | | | | |
| Kiểm tra phần mềm in đã cài đúng | X | | X | | X | | X | |
| Kiểm tra / thay mực | X | X | | | X | X | | |
| Kiểm tra kẹt giấy | | X | | | | X | | |

### Thiết kế ca kiểm thử từ bảng quyết định
- Chuyển **điều kiện → đầu vào**, **hành động → đầu ra**.
- Một số điều kiện tham chiếu đến các **lớp tương đương đầu vào**; hành động tham chiếu đến phần xử lý chức năng chính của cột đang xét.
- **Số quy tắc (số cột) = số ca kiểm thử.**

### Khi nào dùng bảng quyết định
Phù hợp khi:
- Đặc tả có thể chuyển về dạng bảng
- Thứ tự các hành động xảy ra **không quan trọng**
- Thứ tự các luật **không ảnh hưởng** đến hành động
- Giảm số ca kiểm thử khi có luật quyết định thỏa mãn

⚠️ Trước khi dùng, cần đảm bảo:
- **Đầy đủ**: có mọi tổ hợp
- **Nhất quán**: mọi tổ hợp giá trị chân lý chỉ gây ra **một** hoặc một tập hành động

### Ví dụ: Bảng quyết định cho bài toán tam giác

| Điều kiện | | | | | | | | | | | |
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

### Ca kiểm thử cụ thể cho bài toán tam giác

| TT | a | b | c | Kết quả mong đợi |
|---|---|---|---|---|
| 1 | 4 | 1 | 2 | Không phải tam giác |
| 2 | 1 | 4 | 2 | Không phải tam giác |
| 3 | 1 | 2 | 4 | Không phải tam giác |
| 4 | 5 | 5 | 5 | Tam giác đều |
| 5 | ? | ? | ? | Không khả thi |
| 6 | ? | ? | ? | Không khả thi |
| 7 | 2 | 2 | 3 | Tam giác cân |
| 8 | ? | ? | ? | Không khả thi |
| 9 | 2 | 3 | 2 | Tam giác cân |
| 10 | 3 | 2 | 2 | Tam giác cân |
| 11 | 3 | 4 | 5 | Tam giác thường |

> "Không khả thi" = tổ hợp điều kiện logic mâu thuẫn, không tồn tại bộ (a,b,c) thỏa mãn.

### 📝 Bài tập (slide 31)
Dùng bảng quyết định xây dựng ca kiểm thử cho bài toán nhập 3 cạnh → kết luận có phải tam giác không, nếu đúng thì loại nào.

---

## I.4. SƠ ĐỒ CHUYỂN TRẠNG THÁI

### Khái niệm
Dùng khi một số khía cạnh của hệ thống mô tả được dưới dạng **máy trạng thái hữu hạn** (finite state machine) — hệ thống ở một trong số hữu hạn trạng thái.

Việc kiểm thử thực hiện các trường hợp dữ liệu **đi qua tất cả các trạng thái** của máy.

### Ví dụ: sơ đồ chuyển trạng thái nhập mã PIN (ATM)

```
start --card inserted--> wait for PIN
wait for PIN --enter PIN--> 1st try
1st try --PIN not OK--> 2nd try      1st try --PIN OK--> access to account
2nd try --PIN not OK--> 3rd try      2nd try --PIN OK--> access to account
3rd try --PIN not OK--> eat card     3rd try --PIN OK--> access to account
```

Trạng thái: `start`, `wait for PIN`, `1st try`, `2nd try`, `3rd try`, `access to account`, `eat card`.

### 📝 Bài tập tổng hợp hộp đen (slide 36)
1. Áp dụng **các** phương pháp xây dựng ca kiểm thử cho chương trình nhập 3 số → xác định có là **ngày tháng hợp lệ** không.
2. Áp dụng **các** phương pháp cho chương trình nhập 3 số → xác định có là **3 cạnh tam giác** không, loại tam giác gì.

---

# PHẦN II. KỸ THUẬT KIỂM THỬ HỘP TRẮNG

Hai phương pháp:
1. **Kiểm thử dòng điều khiển** (control flow testing)
2. **Kiểm thử dòng dữ liệu** (data flow testing)

---

## II.1. KIỂM THỬ DÒNG ĐIỀU KHIỂN

### Đồ thị dòng điều khiển (Control Flow Graph — CFG)
Đồ thị **có hướng** gồm:
- **Đỉnh**: câu lệnh / nhóm câu lệnh
- **Cạnh**: dòng điều khiển giữa các câu lệnh / nhóm câu lệnh

### Các thành phần cơ bản của đồ thị
| Ký hiệu | Ý nghĩa |
|---|---|
| ● (chấm đen, có mũi tên ra) | **Điểm xuất phát** |
| ○ (1 vào, 1 ra) | **Khối xử lý** |
| ○ (1 vào, 2 ra) | **Điểm quyết định** |
| ○ (2 vào, 1 ra) | **Điểm nối** |
| ◉ (chấm đen có vòng ngoài) | **Điểm kết thúc** |

### Các cấu trúc điều khiển phổ biến
`Tuần tự` · `Rẽ nhánh (if-else)` · `switch` · `while c do …` · `do … while c`

### Ví dụ: hàm `foo`

```c
float foo(int a, int b, int c, int d){
1.   float e;
2.   if (a==0)
3.       return 0;
4.   int x = 0;
5.   if ((a==b) || (c==d))
6.       x = 1;
7.   e = 1/x;
8.   return e;
}
```

**CFG:**
```
● → 1 → 2 → 4 → 5 → 6 → 7,8 → ◉
         ↓         ↓      ↑
         3 ────────┴──────┘ (3 → ◉)
   5 → 7,8 (nhánh sai)
```
Chi tiết cạnh: `start→1`, `1→2`, `2→4` (a≠0), `2→3` (a==0), `3→end`, `4→5`, `5→6` (đúng), `5→7,8` (sai), `6→7,8`, `7,8→end`.

---

### CÁC ĐỘ ĐO KIỂM THỬ (coverage)

**Định nghĩa:** Độ đo kiểm thử là **mức độ bao phủ** của một bộ kiểm thử, đo bằng tỷ lệ các thành phần thực sự được kiểm thử / tổng số thành phần cần kiểm thử.

Thành phần có thể là: câu lệnh, điểm quyết định, điều kiện con, đường thi hành, hoặc kết hợp.

> Độ bao phủ càng lớn → độ tin cậy càng cao.
> **Mục tiêu: số ca kiểm thử tối thiểu nhưng độ bao phủ tối đa.**

#### Độ đo C1 — bao phủ câu lệnh (statement coverage)
Mỗi câu lệnh được thực hiện **ít nhất một lần**.

Với hàm `foo`, cần **2 ca**:

| TT | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|
| Tc1 | 0, 1, 2, 3 | 0 | | |
| Tc2 | 1, 1, 2, 3 | 1 | | |

#### Độ đo C2 — bao phủ điểm quyết định / nhánh (branch coverage)
Mỗi **điểm quyết định** đều được thực hiện ít nhất một lần **cả hai nhánh đúng và sai**.

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 2 | `a==0` | Tc1 | Tc2 |
| 5 | `(a==b) \|\| (c==d)` | Tc2 | Tc3 |

Ca kiểm thử:

| TT | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|
| Tc1 | 0, 1, 2, 3 | 0 | | |
| Tc2 | 1, 1, 2, 3 | 1 | | |
| Tc3 | 1, 2, 1, 2 | | | **Lỗi chia 0** |

#### Độ đo C3 — bao phủ điều kiện con (condition coverage)
Mỗi **điều kiện con** thuộc các điều kiện phức tạp tương ứng với các điểm quyết định đều được thực hiện ít nhất một lần **cả hai nhánh đúng và sai**.

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 2 | `a==0` | Tc1 | Tc2 |
| 5 | `(a==b)` | Tc2 | Tc3 |
| 5 | `(c==d)` | Tc4 | ? |

Ca kiểm thử:

| TT | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|
| Tc1 | 0, 1, 2, 3 | 0 | | |
| Tc2 | 1, 1, 2, 3 | 1 | | |
| Tc3 | 1, 2, 1, 2 | | | Lỗi chia 0 |
| Tc4 | 1, 2, 1, 1 | 1 | | |

### Sinh đường đi
Lập bảng gồm các thành phần (đỉnh) mà ca kiểm thử sẽ đi qua.

Ví dụ — đường đi của độ đo C1 với hàm `foo`:

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| Tc1 | 1, 2, 3 | 0, 1, 2, 3 | 0 | | |
| Tc2 | 1, 2, 4, 5, 6, 7, 8 | 1, 1, 2, 3 | 1 | | |

### 📝 Bài tập — hàm `Grade` (slide 50)
```c
char Grade(int score){
    int res;
    if(score < 0 || score > 10)
        return 'I';
    if(score >= 9)
        res = 'A';
    else
        if(score >= 8)
            res = 'B';
        else
            if(score >= 6.5)
                res = 'C';
            else
                if(score >= 5)
                    res = 'D';
                else
                    res = 'F';
    return res;
}
```
- Xây dựng CFG cho hàm `Grade` ứng với độ đo C1 và C2.
- Sinh các đường đi và ca kiểm thử với độ đo C1.
- Sinh các đường đi và ca kiểm thử với độ đo C2.

---

### KIỂM THỬ VÒNG LẶP

Ba trường hợp cần quan tâm:
1. **Lệnh lặp đơn giản**: chương trình chỉ chứa đúng một vòng lặp (thân không chứa vòng lặp khác).
2. **Lệnh lặp liền kề**: chỉ chứa các lệnh lặp kế tiếp nhau.
3. **Lệnh lặp lồng nhau**: chứa các vòng lặp chứa các lệnh lặp khác.

#### Ví dụ: hàm `average`
```c
double average(double value[], double min, double max, int& tcnt, int& vcnt) {
    double sum = 0;
    int i = 1;                                    // (1)
    tcnt = vcnt = 0;
    while (value[i] <> -999 && tcnt < 100) {      // (2) value[i]<>-999 ; (3) tcnt<100
        tcnt++;                                   // (4)
        if (min <= value[i] && value[i] <= max) { // (5) min<=value[i] ; (6) value[i]<=max
            sum += value[i];                      // (7)
            vcnt++;
        }
        i++;                                      // (8)
    }//end while
    if (vcnt > 0)                                 // (9)
        return sum/vcnt;                          // (10)
    return -999;                                  // (11)
}//end
```

**CFG ứng với độ đo C3** (tách từng điều kiện con thành một đỉnh):
```
● → 1 → 2 ⇄ ...
2 → 3 (value[i] != -999)     2 → 9 (sai)
3 → 4 (tcnt < 100)           3 → 9 (sai)
4 → 5
5 → 6 (min<=value[i])        5 → 8 (sai)
6 → 7 (value[i]<=max)        6 → 8 (sai)
7 → 8
8 → 2 (quay lại vòng lặp)
9 → 10 (vcnt>0)              9 → 11 (sai)
10 → ◉                       11 → ◉
```

**Đường đi và ca kiểm thử tương ứng với độ đo C3:**

| ID | Test Path | Inputs | EO | RO | Note |
|---|---|---|---|---|---|
| tc1 | 1; 2; 9; 10 | | | | tc6 |
| tc2 | 1; 2; 9; 11 | [-999, …], 1, 2 | -999 | | |
| tc3 | 1; 2; 3; 9; 10 | | | | tc6 |
| tc4 | 1; 2; 3; 4; 5; 8; 2; 9; 11 | [0, -999], 1, 2 | -999 | | |
| tc5 | 1; 2; 3; 4; 5; 6; 8; 2; 9; 11 | [3, -999], 1, 2 | -999 | | |
| tc6 | 1; 2; 3; 4; 5; 6; 7; 8; 2; 9; 10 | [1, -999], 1, 2 | 1 | | |

> **EO** = Expected Output, **RO** = Real Output.
> Vấn đề: với các đường đi trên, vòng lặp `while` chỉ chạy **tối đa một lần lặp** → rất khó phát hiện lỗi tiềm ẩn bên trong vòng lặp.

#### 7 trường hợp cần sinh thêm để kiểm thử vòng lặp
Với `n` = số lần lặp tối đa:
1. Vòng lặp thực hiện **0** lần
2. Vòng lặp thực hiện **1** lần
3. Vòng lặp thực hiện **2** lần
4. Vòng lặp thực hiện **k** lần, với `2 < k < n-1`
5. Vòng lặp thực hiện **n-1** lần
6. Vòng lặp thực hiện **n** lần
7. Vòng lặp thực hiện **n+1** lần

**Ca kiểm thử cho vòng lặp `while` của hàm `average`** (n = 100):

| ID | Số lần lặp | Inputs | EO | RO | Note |
|---|---|---|---|---|---|
| tcl0 | 0 | [-999, …], 1, 2 | -999 | | |
| tcl1 | 1 | [1, -999], 1, 2 | 1 | | |
| tcl2 | 2 | [1, 2, -999], 1, 2 | 1.5 | | |
| tclk | 5 | [1,2,3,4,5,-999], 1, 10 | 3 | | |
| tcl(n-1) | 99 | [1,2,…,99,-999], 1, 100 | 50 | | |
| tcln | 100 | [1,2,…,100], 1, 2 | 50.5 | | |
| tcl(n+1) | 101 | | | | |

### 📝 Bài tập — hàm `LaSoNguyenTo` (slide 59)
```c
//Hàm trả về 1 nếu n là số nguyên tố và ngược lại
int LaSoNguyenTo(int n){
    int i = 2;
    do{
        if((n % i) == 0)
            return 0;
        i++;
    } while(i <= n/2);
    return 1;
}
```
- Xây dựng CFG ứng với độ đo C1 và C2.
- Sinh các đường đi và ca kiểm thử với độ đo C1 và C2.
- Sinh các ca kiểm thử để kiểm thử vòng lặp `do … while`.

### 📝 Bài tập — hàm `LaNamNhuan` (slide 60)
```c
//tra ve 1 neu year la nham nhuan, nguoc lai tra ve 0
int LaNamNhuan(int year){
    if( (year%400==0) || (year%4==0 && year%100!=0) )
        return 1;
    return 0;
}
```
- Xây dựng CFG ứng với độ đo C1, C2, C3.
- Sinh các đường đi và ca kiểm thử với các đồ thị tương ứng.

### 🔁 Ôn tập (slide 61)
- **Hộp đen** ⇒ xác định được **số testcase tối thiểu**.
- **Hộp trắng** ⇒ xác định được **đường đi** để phủ một độ đo nào đó, và **dữ liệu đầu vào / đầu ra** tương ứng cho từng đường đi.

---

## II.2. KIỂM THỬ DÒNG DỮ LIỆU

Chú trọng vào các **biến** trong đơn vị chương trình. Chia làm 2 loại:
- Kiểm thử dựa trên việc **gán và sử dụng** các biến
- Kiểm thử dựa trên **lát cắt** (slice)

### II.2.1. Ba vấn đề phổ biến về dòng dữ liệu

#### Loại 1 — Gán giá trị rồi gán tiếp giá trị
Ví dụ: `x = f1(y); x = f2(z);`
Các tình huống có thể:
- Khi lệnh thứ hai chạy, giá trị của `x` bị ghi đè → **lệnh đầu vô nghĩa**.
- Nhầm ở lệnh đầu — lẽ ra là `w = f1(y)`.
- Nhầm ở lệnh thứ hai — lẽ ra là `w = f2(z)`.
- **Thiếu** một/một số lệnh giữa hai lệnh này, ví dụ `w = f3(x)`.

#### Loại 2 — Chưa gán giá trị nhưng đã được sử dụng
Ví dụ: `y = f(x1); int z; x = y + z;`
`z` chưa được khởi tạo nhưng đã dùng để tính `x`.
- Lập trình viên **quên** lệnh gán giá trị cho `z`.
- **Nhầm lẫn** giữa `z` với một biến đã được khai báo và gán giá trị.

#### Loại 3 — Đã khai báo và gán giá trị nhưng không được sử dụng
- **Nhầm lẫn** giữa biến này với biến khác (bị thay thế do nhầm).
- Biến thực sự không cần dùng — lập trình viên định dùng làm biến tạm/trung gian rồi bỏ, và **quên xóa** lệnh khai báo/gán.

### II.2.2. Sơ đồ chuyển trạng thái phát hiện bất thường trong dùng biến

**Các trạng thái:**
| Ký hiệu | Ý nghĩa |
|---|---|
| **U** | Biến **chưa được gán** giá trị (undefined) |
| **D** | Biến **đã được gán** giá trị nhưng **chưa được sử dụng** (defined) |
| **R** | Biến **đã được sử dụng** (referenced) |
| **A** | **Trạng thái lỗi** (abnormal) |

**Các hành động:**
| Ký hiệu | Ý nghĩa |
|---|---|
| **d** | Biến được gán giá trị |
| **r** | Biến được sử dụng |
| **u** | Biến chưa được gán giá trị / được khai báo lại và chưa gán giá trị |

**Sơ đồ chuyển trạng thái:**
```
U --u--> U (tự lặp)     U --d--> D       U --r--> A   (lỗi: dùng khi chưa gán)
D --r--> R              D --u--> A       D --d--> A   (lỗi: gán rồi gán tiếp)
R --r--> R (tự lặp)     R --d--> D       R --u--> U
A --d,u,r--> A          (A là trạng thái hấp thụ)
```

### II.2.3. Kiểm thử dòng dữ liệu động

Cần chắc chắn rằng một biến **phải được gán đúng giá trị** — tức xác định được đường đi của biến từ điểm nó **được định nghĩa** đến điểm nó **được sử dụng**.
- Nếu chưa có ca kiểm thử đi qua đường này → **không thể tự tin** khẳng định biến đã được gán đúng.
- Ngay cả khi gán đúng, giá trị sinh ra vẫn có thể sai do **tính toán hoặc biểu thức điều kiện sai** (biến được *sử dụng* sai).

**Các bước kiểm thử dòng dữ liệu động:**
1. Xây dựng **đồ thị dòng dữ liệu** của chương trình/đơn vị chương trình.
2. Chọn một hoặc một số **tiêu chí (độ đo)** kiểm thử dòng dữ liệu.
3. Xác định các **đường dẫn** phù hợp với tiêu chí đã chọn.
4. Lấy ra các **biểu thức điều kiện** từ tập đường đi, **giải** chúng để có giá trị đầu vào cho các ca kiểm thử, và tính giá trị đầu ra mong đợi.
5. **Thực hiện** các ca kiểm thử để xác định lỗi.
6. **Sửa lỗi** (nếu có) và **chạy lại toàn bộ** ca kiểm thử.

### II.2.4. Các định nghĩa cơ bản

Ví dụ tham chiếu — hàm `VarTypes`:
```c
int VarTypes(int x, int y){
1.   int i;
2.   int *iptr;
3.   i = x;
4.   iptr = malloc(sizeof(int));
5.   *iptr = i + x;
6.   if (*iptr > y)
7.       return (x);
8.   else {
9.       iptr = malloc(sizeof(int));
10.      *iptr = x + y;
11.      return(*iptr);
12.  }//end if
}//the end
```

| # | Định nghĩa | Nội dung | Ví dụ trong `VarTypes` |
|---|---|---|---|
| **1** | **def** (Định nghĩa của một biến) | Câu lệnh thực hiện việc **gán giá trị** cho một biến | Dòng 3: `i = x` là def của `i` |
| **2** | **undef** (Chưa định nghĩa) | Câu lệnh **khai báo** biến nhưng **chưa gán** giá trị | Dòng 4: `iptr = malloc(...)` là undef của `iptr`; dòng 5 `*iptr = i + x` mới là def |
| **3** | **use** (Biến được sử dụng) | Câu lệnh **sử dụng** biến (để tính toán hoặc kiểm tra điều kiện). Chia 2 loại: **c-use** và **p-use** | |
| **4** | **c-use** (computation use) | Dùng biến để **tính toán** giá trị của biến khác | Dòng 5: `*iptr = i + x` là c-use của `i` và `x` |
| **5** | **p-use** (predicate use) | Dùng biến trong **biểu thức điều kiện** (rẽ nhánh, lặp…) | Dòng 6: `if (*iptr > y)` là p-use của `iptr` và `y` |
| **6** | **Đồ thị dòng dữ liệu** | Đồ thị có hướng `G = <N, E>`: **N** = tập đỉnh ứng với các câu lệnh **def** hoặc **c-use**; G có 2 đỉnh đặc biệt là **đỉnh bắt đầu** (ứng với def của các biến tham số) và **đỉnh kết thúc**. **E** = tập cạnh ứng với các câu lệnh **p-use** | |

### II.2.5. Ví dụ chuẩn — hàm `ReturnAverage`

```c
1  double ReturnAverage(int value[], int AS, int MIN, int MAX){
2      int i, ti, tv, sum;
       double av;
3      i = 0; ti = 0; tv = 0; sum = 0;
4      while (ti < AS && value[i] != -999) {
5          ti++;
6          if (value[i] >= MIN && value[i] <= MAX) {
7              tv++;
               sum = sum + value[i];
           }
8          i++;
       }//end while
9      if (tv > 0)
10         av = (double)sum/tv;
       else
11         av = (double) -999;
12     return (av);
   } //the end
```

**Đồ thị dòng dữ liệu** (10 đỉnh — đánh số lại theo slide 80):
```
1 (khởi tạo biến: value[], AS, MIN, MAX)
2 (khai báo i, ti, tv, sum, av; khởi tạo i=0, ti=0, tv=0, sum=0)
3 (điểm quyết định while)
4 (ti++)                      5 (tv++; sum = sum + value[i])
6 (i++)                       7 (điểm quyết định if tv>0)
8 (av = -999)                 9 (av = sum/tv)
10 (return av)
```
Cạnh chính: `1→2`, `2→3`, `3→4`, `4→5`, `4→6`, `5→6`, `6→3`, `3→7`, `7→8`, `7→9`, `8→10`, `9→10`.

#### Bảng 1 — `def()` và `c-use()` của các đỉnh

| Đỉnh i | def(i) | c-use(i) |
|---|---|---|
| 1 | {value, AS, MIN, MAX} | {} |
| 2 | {i, ti, tv, sum} | {} |
| 3 | {} | {} |
| 4 | {ti} | {ti} |
| 5 | {tv, sum} | {tv, i, sum, value} |
| 6 | {i} | {i} |
| 7 | {} | {} |
| 8 | {av} | {} |
| 9 | {av} | {sum, tv} |
| 10 | {} | {av} |

#### Bảng 2 — Các điều kiện và `p-use()` của các cạnh

| (i, j) | Điều kiện tại cạnh (i, j) | p-use(i, j) |
|---|---|---|
| (1, 2) | True | {} |
| (2, 3) | True | {} |
| (3, 4) | `(ti<AS) && (value[i] != -999)` | {i, ti, AS, value} |
| (4, 5) | `(value[i]>=MIN) && (value[i]<=MAX)` | {i, MIN, MAX, value} |
| (4, 6) | `~((value[i]>=MIN) && (value[i]<=MAX))` | {i, MIN, MAX, value} |
| (5, 6) | True | {} |
| (6, 3) | True | {} |
| (3, 7) | `~((ti<AS) && (value[i] != -999))` | {i, ti, AS, value} |
| (7, 8) | `~(tv > 0)` | {tv} |
| (7, 9) | `(tv > 0)` | {tv} |
| (8, 10) | True | {} |
| (9, 10) | True | {} |

### II.2.6. Các khái niệm nâng cao về dòng dữ liệu

| # | Khái niệm | Định nghĩa | Ví dụ (`ReturnAverage`) |
|---|---|---|---|
| **7** | **Global c-use** | Biến `x` được c-use tại đỉnh `i`, và `x` **đã được định nghĩa ở các đỉnh trước đó** | Dùng `tv` tại đỉnh 9 là Global c-use vì `tv` đã def tại đỉnh 2 và 5 |
| **8** | **Def-clear path** | Biến `x` def tại `i`, use tại `j`. Đường `(i - n1 - … - nm - j)`, `m ≥ 0`, là Def-clear path của `x` nếu `x` **không** được định nghĩa lại tại các đỉnh `n1..nm` | `(2-3-4-5)` là def-clear path của `tv`; `(2-3-4-6-3-4-6-3-4-5)` cũng vậy |
| **9** | **Global def** | Đỉnh `i` def biến `x` **và** tồn tại def-clear path của `x` từ `i` tới đỉnh chứa Global c-use, hoặc tới cạnh chứa p-use của `x` | (xem Bảng 1 & 2) |
| **10** | **Simple path** | Các đỉnh chỉ xuất hiện **đúng một lần**, **trừ đỉnh đầu và đỉnh cuối** | `(2-3-4-5)` và `(3-4-6-3)` là simple paths |
| **11** | **Loop-free path** | Các đỉnh chỉ xuất hiện **đúng một lần** (kể cả đầu và cuối) | |
| **12** | **Complete-path** | Đường đi có điểm bắt đầu và kết thúc **chính là** điểm bắt đầu và kết thúc của đồ thị dòng dữ liệu | `(1-2-3-4-5-6-3-7-9-10)` |
| **13** | **Du-path** (definition-use path) | Đường `(n1 - n2 - … - nj - nk)` với `n1` là Global def của `x`, **và** (a) `nk` có Global c-use của `x` và đường đó là **def-clear simple path**; **hoặc** (b) cạnh `(nj, nk)` có p-use của `x` và `(n1 - … - nj)` là **def-clear loop-free path** | `(2-3-4-5)` là du-path của `tv` (đỉnh 2 = global def, đỉnh 5 có global c-use). `(2-3-7-9)` cũng là du-path của `tv` (cạnh (7,9) có p-use của `tv`) |

### II.2.7. Các độ đo cho kiểm thử dòng dữ liệu

> Tóm tắt trực quan (slide 90): All-defs ~ tất cả các đường đi · All-c-uses ~ đường đi qua tất cả các đỉnh · All-p-uses ~ đường đi qua tất cả các cạnh.

#### 1. All-defs
Với mỗi biến `x ∈ V` và mỗi đỉnh `i ∈ N` sao cho `x` có Global def tại `i`: chọn **một** Complete-path chứa **một** Def-clear path từ `i` tới đỉnh `j` có Global c-use của `x`, **hoặc** tới cạnh `(j,k)` có p-use của `x`.

*Ví dụ:* biến `tv` có 2 Global def tại đỉnh 2 và 5. Có Global c-use của `tv` tại đỉnh 5 và tồn tại Def-clear path `(2-3-4-5)`. Complete-path `(1-2-3-4-5-6-3-7-9-10)` chứa đường đi này → thỏa mãn All-defs.

#### 2. All-c-uses
Với mỗi biến `x` và mỗi đỉnh `i` là Global def của `x`: chọn các Complete-path bao gồm các Def-clear path từ `i` tới **tất cả** các đỉnh `j` là Global c-use của `x`.

*Ví dụ với biến `ti`:*
- 2 Global def tại đỉnh 2 và 4. Với đỉnh 2: có Global c-use của `ti` tại đỉnh 4, def-clear path là `(2-3-4)`. Với Global def tại đỉnh 4: **không tìm thấy** Global c-use nào của `ti`.
- Có thể dùng 1 trong 4 Complete-path:
  - `(1-2-3-4-5-6-3-7-8-10)`
  - `(1-2-3-4-5-6-3-7-9-10)`
  - `(1-2-3-4-6-3-7-8-10)`
  - `(1-2-3-4-6-3-7-9-10)`
- Cần làm tương tự với các biến còn lại (`i`, `tv`, `sum`).

#### 3. All-p-uses
Với mỗi biến `x` và mỗi đỉnh `i` là Global def của `x`: chọn các Complete-path bao gồm các Def-clear path từ `i` tới **tất cả** các cạnh `(j,k)` có p-use của `x`.

*Ví dụ với biến `tv`:*
- 2 Global def tại đỉnh 2 và 5. Tại đỉnh 2 có hai p-use của `tv` tại cạnh (7,8) và (7,9).
- `(2-3-7-8)`, `(2-3-7-9)`, `(5-6-3-7-8)`, `(5-6-3-7-9)` là các def-clear path.
- Có thể dùng 1 trong 4 Complete-path:
  - `(1-2-3-7-8-10)`
  - `(1-2-3-7-9-10)`
  - `(1-2-3-4-5-6-3-7-8-10)`
  - `(1-2-3-4-5-6-3-7-9-10)`

#### 4. All-p-uses / Some-c-uses
**Some-c-uses**: với mỗi biến `x` và mỗi đỉnh `i` là Global def của `x`, chọn Complete-path bao gồm Def-clear path từ `i` tới **một số** đỉnh `j` là Global c-use của `x`.

*Ví dụ với biến `i`:*
- `i` có 2 Global def tại đỉnh 2 và đỉnh 6, nhưng **không có p-use** của biến này → phải dùng đến Some-c-uses.
- Tại đỉnh 2 có Global c-use của `i` tại đỉnh 6 với def-clear path `(2-3-4-5-6)`.
- ⇒ chọn Complete-path `(1-2-3-4-5-6-3-7-9-10)`.

#### 5. All-c-uses / Some-p-uses
**Some-p-uses**: với mỗi biến `x` và mỗi đỉnh `i` là Global def của `x`, chọn Complete-path bao gồm Def-clear path từ `i` tới **một số** cạnh `(j,k)` có p-use của `x`.

*Ví dụ với biến `AS`:*
- `AS` chỉ có một Global def tại đỉnh 1, **không có** Global c-use → dùng Some-p-uses.
- Từ đỉnh 1 có p-use của `AS` tại cạnh (3,7) và (3,4), với def-clear path `(1-2-3-7)` và `(1-2-3-4)`.
- Nhiều Complete-path chứa hai đường này, ví dụ `(1-2-3-4-5-6-3-7-9-10)`.

#### 6. All-uses
Bao gồm các đường đi sinh ra từ **cả All-p-uses và All-c-uses** — tức với **mỗi** lần sử dụng (c-use hoặc p-use) của một biến đều có một đường đi từ def của biến đó tới đỉnh/cạnh sử dụng nó.

#### 7. All-du-paths
Với mỗi biến `x` và mỗi đỉnh `i` là Global def của `x`: chọn các Complete-path chứa **tất cả** các Du-path từ `i` tới:
- Tất cả các đỉnh `j` có Global c-use của `x` tại `j`
- Tất cả các cạnh `(j,k)` có p-use của `x` tại `(j,k)`

### II.2.8. So sánh các độ đo

- **Quan hệ bao gồm**: `c1` bao gồm `c2` nếu **mọi** Complete-path sinh ra từ đồ thị dòng dữ liệu thỏa mãn `c1` thì **cũng** thỏa mãn `c2`.
- **Quan hệ bao gồm chặt** (`c1 → c2`): `c1` bao gồm `c2` **và** tồn tại một số Complete-path thỏa mãn `c2` nhưng **không** thỏa mãn `c1`.

**Phân cấp các độ đo (mạnh → yếu):**
```
                        All-paths
                            ↓
                       All-du-paths
                            ↓
                        All-uses
                       ↙        ↘
   All-c-uses/Some-p-uses      All-p-uses/Some-c-uses
        ↓         ↘             ↙          ↓
   All-c-uses      All-defs               All-p-uses
                                              ↓
                                         All-branches
                                              ↓
                                        All-statements
```

**Với các độ đo *thực thi được* (executable — ký hiệu `*`):**
```
                      (All-paths)*
              ↙            ↓            ↘
  (All-du-paths)*      (All-uses)*    (All-branches)*
                      ↙          ↘          ↓
 (All-c-uses/Some-p-uses)*  (All-p-uses/Some-c-uses)*  (All-statements)*
        ↓        ↘            ↙          ↓
  (All-c-uses)*   (All-defs)*      (All-p-uses)*
```

### II.2.9. Sinh các ca kiểm thử
1. Sinh đồ thị kiểm thử dòng dữ liệu.
2. Với độ đo `C`, xác định **đường đi thực thi được** từ các Complete-path thỏa mãn độ đo.
   - *Đường đi thực thi được* = đường đi mà tồn tại bộ dữ liệu đầu vào làm chương trình đi qua nó.
3. Xác định bộ dữ liệu đầu vào cho các đường đi thực thi được.

**Ví dụ:** Complete-path `(1-2-3-4-5-6-3-7-9)`, các biểu thức p-use trên cạnh:
- `((ti<AS) && (value[i] != -999))` — cạnh (3,4)
- `((value[i] >= MIN) && (value[i] <= MAX))` — cạnh (4,5)
- `~((ti<AS) && (value[i] != -999))` — cạnh (3,7)
- `(tv > 0)` — cạnh (7,9)

⇒ Sinh bộ giá trị đầu vào thỏa mãn tất cả điều kiện trên, ví dụ `([1, -999], 2, 1, 2)`.

---

## 📝 BÀI TẬP DÒNG DỮ LIỆU

### Bài tập 1 — hàm `calFactorial` (slide 107)
```c
int calFactorial (int n){
    int result = 1;
    int i = 1;
    while (i <= n){
        result = result*i;
        i++;
    }//end while
    return result;
}//the end
```
- Liệt kê các câu lệnh ứng với **def**, **c-use**, **p-use** cho các biến trong hàm.
- Vẽ **đồ thị dòng dữ liệu** của hàm.

### Bài tập 2 — đồ thị cho sẵn (slide 108)
Đồ thị dòng dữ liệu: `0 → 1`, `1 → 2`, `1 → 4`, `2 → 3`, `2 → 4`, `3 → 2` (đỉnh 0 là bắt đầu, đỉnh 4 là kết thúc).
- Xác định **tất cả các Complete-path**.
- Các đường `(0-1-2-3)`, `(1-2-3-2-4)`, `(3-2-4)`, `(2-3-2)`, `(0-1-4)` có phải **simple-paths** không? Giải thích.
- Các đường `(2-3-2)`, `(2-3)`, `(3-2-4)` có phải **loop-free-paths** không? Giải thích.

### Bài tập 3 — đoạn mã `intValue` (slide 109)
```c
1  #define MAX=50
2  int intValue=0;
3  int iCount=0;
4  for(int i=0; i<MAX; i++){
5      if(i%2==0){
6          intValue = intValue+i;
       }
7      else {
8          intValue = intValue*i;
9      }//end if-else
10 }//end for
```
- Biến `i` trong vòng lặp `for` có ảnh hưởng đến giá trị của `intValue` không? Tại sao?
- Xác định các câu lệnh ảnh hưởng đến giá trị của `intValue` tại câu lệnh **6** và **8**.
- Xây dựng **đồ thị dòng dữ liệu** cho đoạn mã.
- Sinh đường đi và ca kiểm thử ứng với độ đo **All-c-use** của biến `i`.
- Sinh đường đi và ca kiểm thử ứng với độ đo **All-p-use** của biến `i`.

---

## PHỤ LỤC — DANH MỤC TOÀN BỘ BÀI TẬP TRONG TÀI LIỆU

| # | Slide | Nội dung |
|---|---|---|
| 1 | 18 | Phân vùng tương đương: phương trình bậc nhất, phương trình bậc 2 |
| 2 | 26 | Giá trị biên: ngày tháng hợp lệ; 3 cạnh tam giác |
| 3 | 31 | Bảng quyết định: bài toán tam giác |
| 4 | 36 | Tổng hợp hộp đen: ngày tháng hợp lệ; tam giác |
| 5 | 50 | CFG + C1, C2 cho hàm `Grade` |
| 6 | 59 | CFG + C1, C2 + kiểm thử `do…while` cho `LaSoNguyenTo` |
| 7 | 60 | CFG + C1, C2, C3 cho `LaNamNhuan` |
| 8 | 107 | def / c-use / p-use + đồ thị dòng dữ liệu cho `calFactorial` |
| 9 | 108 | Complete-path / simple-path / loop-free-path trên đồ thị cho sẵn |
| 10 | 109 | Dòng dữ liệu cho đoạn mã `intValue` (All-c-use, All-p-use của `i`) |
