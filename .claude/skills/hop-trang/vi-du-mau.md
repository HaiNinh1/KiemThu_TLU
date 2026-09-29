# Lời giải mẫu — kiểm thử hộp trắng (CSE462)

Tài liệu đi kèm `SKILL.md` của skill `hop-trang`. Mọi đoạn mã dưới đây **chép nguyên văn** từ `Md_baigiang/Cac-ky-thuat-kiem-thu-phan-mem.md`; chỉ thêm số thứ tự câu lệnh (vì đề gốc không đánh số). Mỗi đầu vào đều đã được **chạy tay** theo mã để xác nhận đường đi.

Quy ước trình bày theo slide:
- Độ đo gọi là **C1 / C2 / C3**.
- Bảng điểm quyết định: `Điểm quyết định | Điều kiện tương ứng | Đúng | Sai`.
- Bảng ca kiểm thử C1/C2/C3: `TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú`.
- Bảng vòng lặp / dòng dữ liệu: `ID | Test Path | Inputs | EO | RO | Note`.
- Phần nào **ngoài slide** (V(G), đường cơ sở, MC/DC…) đều được đánh dấu *mở rộng ngoài slide — chỉ dùng khi đề yêu cầu*.

Mục lục:
1. `Grade` — CFG, C1, C2 (+ V(G), đường cơ sở)
2. `LaSoNguyenTo` — CFG, C1, C2, kiểm thử vòng lặp `do…while`
3. `LaNamNhuan` — CFG cho C1/C2 và C3, ca kiểm thử C1, C2, C3
4. `calFactorial` — def/c-use/p-use, đồ thị dòng dữ liệu, du-path, All-defs / All-uses / All-du-paths
5. Ví dụ tự tạo — đa điều kiện, điều kiện/quyết định, MC/DC cho `(A && B) || C`
6. Tóm tắt ví dụ chuẩn `ReturnAverage` của slide

---

## 1. Hàm `Grade` — mục "📝 Bài tập — hàm Grade (slide 50)", dòng 405–429

### 1.1. Mã nguồn và đánh số câu lệnh

```c
char Grade(int score){
1       int res;
2       if(score < 0 || score > 10)
3           return 'I';
4       if(score >= 9)
5           res = 'A';
        else
6           if(score >= 8)
7               res = 'B';
            else
8               if(score >= 6.5)
9                   res = 'C';
                else
10                  if(score >= 5)
11                      res = 'D';
                    else
12                      res = 'F';
13      return res;
}
```

Đặc tả suy ra từ mã: điểm hợp lệ 0–10; `≥ 9` → A, `≥ 8` → B, `≥ 6.5` → C, `≥ 5` → D, còn lại → F; ngoài 0–10 → `I` (invalid).

### 1.2. CFG ứng với C1 và C2

Với C1/C2, điều kiện phức hợp `score < 0 || score > 10` là **một** đỉnh quyết định (đỉnh 2).

```mermaid
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|Đ| n3[3]
    n2 -->|S| n4{4}
    n4 -->|Đ| n5[5]
    n4 -->|S| n6{6}
    n6 -->|Đ| n7[7]
    n6 -->|S| n8{8}
    n8 -->|Đ| n9[9]
    n8 -->|S| n10{10}
    n10 -->|Đ| n11[11]
    n10 -->|S| n12[12]
    n5 --> n13[13]
    n7 --> n13
    n9 --> n13
    n11 --> n13
    n12 --> n13
    n3 --> E(((end)))
    n13 --> E
```

Cạnh: `start→1, 1→2, 2→3 (Đ), 2→4 (S), 3→end, 4→5 (Đ), 4→6 (S), 5→13, 6→7 (Đ), 6→8 (S), 7→13, 8→9 (Đ), 8→10 (S), 9→13, 10→11 (Đ), 10→12 (S), 11→13, 12→13, 13→end`.

### 1.3. C1 — đường đi và ca kiểm thử

Các câu lệnh `3, 5, 7, 9, 11, 12` nằm trên **6 nhánh loại trừ nhau** (mỗi lần chạy chỉ đi qua đúng một trong số chúng) ⇒ cần **tối thiểu 6 ca**.

| TT | Đường đi | Đầu vào (score) | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| Tc1 | 1, 2, 3 | -1 | 'I' | | |
| Tc2 | 1, 2, 4, 5, 13 | 9 | 'A' | | |
| Tc3 | 1, 2, 4, 6, 7, 13 | 8 | 'B' | | |
| Tc4 | 1, 2, 4, 6, 8, 9, 13 | 7 | 'C' | | |
| Tc5 | 1, 2, 4, 6, 8, 10, 11, 13 | 5 | 'D' | | |
| Tc6 | 1, 2, 4, 6, 8, 10, 12, 13 | 3 | 'F' | | |

Độ bao phủ C1: Tc1–Tc6 đi qua đủ 13/13 câu lệnh ⇒ **100%**. (Nếu bỏ Tc6 thì câu lệnh 12 chưa được thực hiện: 12/13 ≈ 92,3%.)

### 1.4. C2 — bảng điểm quyết định và ca kiểm thử

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 2 | `score < 0 \|\| score > 10` | Tc1 | Tc2 |
| 4 | `score >= 9` | Tc2 | Tc3 |
| 6 | `score >= 8` | Tc3 | Tc4 |
| 8 | `score >= 6.5` | Tc4 | Tc5 |
| 10 | `score >= 5` | Tc5 | Tc6 |

Kiểm từng ô bằng cách thay số: Tc4 (`7`): `7 >= 8` Sai, `7 >= 6.5` Đúng ✓. Tc5 (`5`): `5 >= 6.5` Sai, `5 >= 5` Đúng ✓. Tc6 (`3`): `3 >= 5` Sai ✓.

Bộ ca C2 **trùng** bộ ca C1 ở mục 1.3 (cùng 6 ca, cùng đường đi). Độ bao phủ C2: 10/10 nhánh ⇒ **100%**. (Nếu bỏ Tc6 thì thiếu nhánh Sai của đỉnh 10: 9/10 = 90%.)

**Ghi chú nộp bài:**
- `score` kiểu `int` nên `score >= 6.5` tương đương `score >= 7`; điểm `6` cho `'D'`. Nếu đặc tả muốn điểm lẻ 6.5 thì kiểu tham số sai — **ghi vào Ghi chú** như một phát hiện.
- Bộ ca trên chỉ phủ C1/C2; các giá trị biên (`0, 10, 11, 4, 5, 6, 7, 8, 9`) là việc của hộp đen, không bắt buộc ở đây.

### 1.5. *(Mở rộng ngoài slide — chỉ dùng khi đề yêu cầu)* V(G) và đường cơ sở

Đếm trên CFG C1/C2 ở mục 1.2, **không** tính đỉnh start (và cạnh start→1), có tính đỉnh end:
- N = 13 đỉnh (1…13) + end = **14**; E = **18** (đếm danh sách cạnh ở mục 1.2, bỏ `start→1`).
- Cách 1: `V(G) = E − N + 2 = 18 − 14 + 2 = 6`.
- Cách 2: điểm quyết định = {2, 4, 6, 8, 10} = 5 ⇒ `V(G) = 5 + 1 = 6` ✓.
- Nếu tính theo **từng điều kiện con** (đỉnh 2 có 2 điều kiện con) thì được `6 + 1 = 7` — đó là V(G) của CFG **cho C3** (đỉnh 2 tách thành hai đỉnh), không phải của đồ thị trên.

Đường cơ sở (baseline = đường "F", lật lần lượt từng quyết định):

| # | Đường đi | Lật quyết định | Đầu vào |
|---|---|---|---|
| B1 | 1, 2, 4, 6, 8, 10, 12, 13 | (baseline: mọi quyết định Sai) | 3 |
| B2 | 1, 2, 3 | 2 → Đúng | -1 |
| B3 | 1, 2, 4, 5, 13 | 4 → Đúng | 9 |
| B4 | 1, 2, 4, 6, 7, 13 | 6 → Đúng | 8 |
| B5 | 1, 2, 4, 6, 8, 9, 13 | 8 → Đúng | 7 |
| B6 | 1, 2, 4, 6, 8, 10, 11, 13 | 10 → Đúng | 5 |

Đủ 6 = V(G) đường; mỗi đường thêm ít nhất một cạnh mới (`2→3`, `4→5`, `6→7`, `8→9`, `10→11`). Ở hàm này bộ đường cơ sở trùng bộ ca C2.

---

## 2. Hàm `LaSoNguyenTo` — mục "📝 Bài tập — hàm LaSoNguyenTo (slide 59)", dòng 510–525

### 2.1. Mã nguồn và đánh số

```c
//Hàm trả về 1 nếu n là số nguyên tố và ngược lại
int LaSoNguyenTo(int n){
1       int i = 2;
        do{
2           if((n % i) == 0)
3               return 0;
4           i++;
5       } while(i <= n/2);
6       return 1;
}
```

### 2.2. CFG ứng với C1 và C2

```mermaid
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|Đ| n3[3]
    n2 -->|S| n4[4]
    n4 --> n5{5}
    n5 -->|Đ| n2
    n5 -->|S| n6[6]
    n3 --> E(((end)))
    n6 --> E
```

Cạnh: `start→1, 1→2, 2→3 (Đ), 2→4 (S), 3→end, 4→5, 5→2 (Đ), 5→6 (S), 6→end`.
`do…while`: thân (đỉnh 2) chạy **trước**, điều kiện lặp (đỉnh 5) kiểm tra **sau** — cạnh quay lui là `5→2`.

V(G) *(ngoài slide)*: N = 6 + end = 7, E = 8 ⇒ `8 − 7 + 2 = 3`; điểm quyết định {2, 5} ⇒ `2 + 1 = 3` ✓.

### 2.3. C1

| TT | Đường đi | Đầu vào (n) | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| Tc1 | 1, 2, 3 | 4 | 0 | | `4 % 2 == 0` |
| Tc2 | 1, 2, 4, 5, 6 | 5 | 1 | | `5 % 2 = 1`; `i = 3`; `3 <= 5/2 = 2` Sai |

Độ bao phủ C1: 6/6 câu lệnh ⇒ **100%**.

### 2.4. C2

Với bộ C1 ở trên, nhánh Đúng của đỉnh 5 (quay lại vòng lặp) **chưa được phủ**:

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 2 | `(n % i) == 0` | Tc1 | Tc2 |
| 5 | `i <= n/2` | ? | Tc2 |

⇒ C2 của bộ C1 = 3/4 = 75%. Thay Tc2 bằng một đầu vào lặp ít nhất 2 lần:

| TT | Đường đi | Đầu vào (n) | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| Tc1 | 1, 2, 3 | 4 | 0 | | |
| Tc2 | 1, 2, 4, 5, 2, 4, 5, 6 | 7 | 1 | | `i=2`: 7%2=1, `i=3`, `3<=3` Đ; `i=3`: 7%3=1, `i=4`, `4<=3` S |

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 2 | `(n % i) == 0` | Tc1 | Tc2 |
| 5 | `i <= n/2` | Tc2 | Tc2 |

Độ bao phủ C2: 4/4 ⇒ **100%** với 2 ca.

**Ca bổ sung phát hiện lỗi** (không bắt buộc cho C2, nhưng là phần lấy điểm ở cột Ghi chú):

| TT | Đường đi | Đầu vào (n) | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| Tc3 | 1, 2, 3 | 2 | 1 | | **Lỗi**: `2 % 2 == 0` ⇒ hàm trả 0, nhưng 2 là số nguyên tố |
| Tc4 | 1, 2, 4, 5, 6 | 1 | 0 | | **Lỗi**: `1 % 2 = 1`, `3 <= 0` Sai ⇒ hàm trả 1, nhưng 1 không là số nguyên tố |

### 2.5. Kiểm thử vòng lặp `do…while`

Đếm "số lần lặp" = số lần thân vòng lặp (đỉnh 2→4→5) được thực hiện. Vòng lặp **không có cận cố định**: với số nguyên tố `p ≥ 5`, thân chạy với `i = 2 … ⌊p/2⌋`, tức `⌊p/2⌋ − 1` lần; với hợp số có ước nhỏ nhất `d`, hàm dừng ở lần thứ `d − 1`.
Lấy miền `int` 32 bit: `n_max` đạt tại số nguyên tố lớn nhất `2147483647` (= 2³¹ − 1) ⇒ `n_max = 1073741823 − 1 = 1073741822`.

| ID | Số lần lặp | Inputs (n) | EO | RO | Note |
|---|---|---|---|---|---|
| tcl0 | 0 | | | | **Không thực thi được**: `do…while` luôn chạy thân ≥ 1 lần |
| tcl1 | 1 | 5 | 1 | | `i=2` rồi `3 <= 2` Sai |
| tcl2 | 2 | 7 | 1 | | `i=2, 3` |
| tclk | 5 | 13 | 1 | | `i=2…6`, `⌊13/2⌋ = 6` |
| tcl(n-1) | 1073741821 | | | | **Không thực thi được**: cần số nguyên tố `p` với `⌊p/2⌋ = 1073741822` ⇒ `p ∈ {2147483644, 2147483645}`, cả hai là hợp số; hợp số thì dừng ở lần `d − 1` với `d ≤ √n < 46341` |
| tcln | 1073741822 | 2147483647 | 1 | | Chạy rất lâu nhưng đúng về logic |
| tcl(n+1) | 1073741823 | | | | **Không thực thi được**: vượt miền `int` |

Nếu đề cho giới hạn đầu vào nhỏ hơn (ví dụ `n ≤ 100`), làm lại `n_max` theo giới hạn đó (số nguyên tố lớn nhất ≤ 100 là 97 ⇒ `n_max = 48 − 1 = 47`).

---

## 3. Hàm `LaNamNhuan` — mục "📝 Bài tập — hàm LaNamNhuan (slide 60)", dòng 527–537

```c
//tra ve 1 neu year la nham nhuan, nguoc lai tra ve 0
int LaNamNhuan(int year){
    if( (year%400==0) || (year%4==0 && year%100!=0) )
        return 1;
    return 0;
}
```

### 3.1. CFG ứng với C1 và C2

Đánh số: `1` = cả điều kiện `if`, `2` = `return 1`, `3` = `return 0`.

```mermaid
flowchart TD
    S((start)) --> n1{1}
    n1 -->|Đ| n2[2]
    n1 -->|S| n3[3]
    n2 --> E(((end)))
    n3 --> E
```

Cạnh: `start→1, 1→2 (Đ), 1→3 (S), 2→end, 3→end`. V(G) *(ngoài slide)*: `4 − 4 + 2 = 2` = 1 điểm quyết định + 1.

### 3.2. CFG ứng với C3 (tách điều kiện con)

Đánh số **mới** theo điều kiện con (như slide làm với `average`): `1` = `year%400==0`, `2` = `year%4==0`, `3` = `year%100!=0`, `4` = `return 1`, `5` = `return 0`.
Nối theo đánh giá tắt: `1` Đúng ⇒ cả `||` Đúng ⇒ tới 4; `2` Sai ⇒ cả `&&` Sai ⇒ tới 5.

```mermaid
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ"| n4[4]
    n1 -->|"S"| n2{2}
    n2 -->|"Đ"| n3{3}
    n2 -->|"S"| n5[5]
    n3 -->|"Đ"| n4
    n3 -->|"S"| n5
    n4 --> E(((end)))
    n5 --> E
```

Cạnh: `start→1, 1→4 (Đ), 1→2 (S), 2→3 (Đ), 2→5 (S), 3→4 (Đ), 3→5 (S), 4→end, 5→end`.
V(G) *(ngoài slide)*: N = 6, E = 8 ⇒ `8 − 6 + 2 = 4` = 3 điều kiện con + 1. Đây chính là giá trị khi đếm "số điểm quyết định + 1" **theo từng điều kiện con** trên đồ thị 3.1.

### 3.3. C1 và C2 (trên CFG 3.1)

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 1 | `(year%400==0) \|\| (year%4==0 && year%100!=0)` | Tc1 | Tc2 |

| TT | Đường đi | Đầu vào (year) | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| Tc1 | 1, 2 | 2000 | 1 | | |
| Tc2 | 1, 3 | 2001 | 0 | | |

C1: 3/3 câu lệnh = **100%**; C2: 2/2 nhánh = **100%**. Hai độ đo dùng chung 2 ca.

Nếu dùng đúng bộ này để đo C3: `2000` chỉ đánh giá `year%400==0` (Đúng); `2001` đánh giá `year%400==0` Sai, `year%4==0` Sai, còn `year%100!=0` **không được đánh giá**. ⇒ C3 = 3/6 = 50%:

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 1 | `year%400==0` | Tc1 | Tc2 |
| 2 | `year%4==0` | ? | Tc2 |
| 3 | `year%100!=0` | ? | ? |

### 3.4. C3 (trên CFG 3.2)

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 1 | `year%400==0` | Tc1 | Tc2 |
| 2 | `year%4==0` | Tc2 | Tc4 |
| 3 | `year%100!=0` | Tc2 | Tc3 |

| TT | Đường đi | Đầu vào (year) | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| Tc1 | 1, 4 | 2000 | 1 | | `2000%400 = 0` |
| Tc2 | 1, 2, 3, 4 | 2004 | 1 | | `2004%400 = 4`, `2004%4 = 0`, `2004%100 = 4` |
| Tc3 | 1, 2, 3, 5 | 1900 | 0 | | `1900%400 = 300`, `1900%4 = 0`, `1900%100 = 0` |
| Tc4 | 1, 2, 5 | 2001 | 0 | | `2001%400 = 1`, `2001%4 = 1` |

C3: 6/6 giá trị điều kiện con ⇒ **100%**. Bộ này cũng phủ đủ 4 đường đi của CFG C3 (= V(G) = 4) và đạt luôn C2.
**4 là tối thiểu:** ca cho `year%400==0` Đúng dừng ngay, không đánh giá điều kiện nào khác; ca cho `year%4==0` Sai không đánh giá `year%100!=0`; `year%100!=0` cần hai ca riêng cho Đúng và Sai.

---

## 4. Hàm `calFactorial` — mục "Bài tập 1 — hàm calFactorial (slide 107)", dòng 826–839

> Lời giải theo **đúng cách GV chữa trên lớp**: mỗi câu lệnh một đỉnh (không gộp), đỉnh `while` là đỉnh rỗng `Null`, bảng p-use chỉ ghi các cạnh có điều kiện. Xem quy tắc ở `SKILL.md` mục B.4.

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

### 4.1. Liệt kê def / c-use / p-use theo biến

| Biến | def | c-use | p-use |
|---|---|---|---|
| `n` | tham số `int n` | — | `while (i <= n)` |
| `result` | `int result = 1;` · `result = result*i;` | `result = result*i;` · `return result;` | — |
| `i` | `int i = 1;` · `i++;` | `result = result*i;` · `i++;` | `while (i <= n)` |

### 4.2. Đồ thị dòng dữ liệu

| Đỉnh | Câu lệnh |
|---|---|
| 1 | `n` — def tham số |
| 2 | `int result = 1;` |
| 3 | `int i = 1;` |
| 4 | `Null` — đỉnh của `while (i <= n)` |
| 5 | `result = result*i;` |
| 6 | `i++;` |
| 7 | `return result;` |

```mermaid
flowchart TD
    n1["1: n"] --> n2["2: result = 1"]
    n2 --> n3["3: i = 1"]
    n3 --> n4{"4: Null"}
    n4 -->|"(i <= n)"| n5["5: result = result*i"]
    n5 --> n6["6: i++"]
    n6 --> n4
    n4 -->|"~(i <= n)"| n7(["7: return result"])
```

Cạnh: `1→2, 2→3, 3→4, 4→5 (i<=n), 5→6, 6→4, 4→7 ~(i<=n)`.

**Bảng 1 — def() và c-use() của các đỉnh:**

| Đỉnh i | def(i) | c-use(i) |
|---|---|---|
| 1 | {n} | {} |
| 2 | {result} | {} |
| 3 | {i} | {} |
| 4 | {} | {} |
| 5 | {result} | {result, i} |
| 6 | {i} | {i} |
| 7 | {} | {result} |

**Bảng 2 — điều kiện và p-use() của các cạnh** (các cạnh còn lại là `True`, p-use `{}`):

| Cạnh | Điều kiện | p-use |
|---|---|---|
| 4 → 5 | `(i <= n)` | {i, n} |
| 4 → 7 | `~(i <= n)` | {i, n} |

Ở đỉnh 5 và 6, biến được **dùng trước rồi mới gán lại**, giá trị dùng đến từ def ở đỉnh trước ⇒ là **global c-use**.

### 4.3. Global def và du-path

| # | Biến | Def tại | Use | Du-path | Loại |
|---|---|---|---|---|---|
| 1 | n | 1 | cạnh (4,5) | 1-2-3-4-5 | (b) `1-2-3-4` loop-free |
| 2 | n | 1 | cạnh (4,7) | 1-2-3-4-7 | (b) |
| 3 | result | 2 | đỉnh 5 | 2-3-4-5 | (a) simple |
| 4 | result | 2 | đỉnh 7 | 2-3-4-7 | (a) |
| 5 | result | 5 | đỉnh 5 | 5-6-4-5 | (a) simple: chỉ đỉnh đầu = cuối lặp lại; 6, 4 không def `result` |
| 6 | result | 5 | đỉnh 7 | 5-6-4-7 | (a) |
| 7 | i | 3 | đỉnh 5 | 3-4-5 | (a) |
| 8 | i | 3 | đỉnh 6 | 3-4-5-6 | (a) — đỉnh 5 không def `i` |
| 9 | i | 3 | cạnh (4,5) | 3-4-5 | (b) `3-4` loop-free |
| 10 | i | 3 | cạnh (4,7) | 3-4-7 | (b) |
| 11 | i | 6 | đỉnh 5 | 6-4-5 | (a) |
| 12 | i | 6 | đỉnh 6 | 6-4-5-6 | (a) simple: đỉnh đầu = cuối |
| 13 | i | 6 | cạnh (4,5) | 6-4-5 | (b) `6-4` loop-free |
| 14 | i | 6 | cạnh (4,7) | 6-4-7 | (b) |

### 4.4. Complete-path và các độ đo theo từng biến

Complete-path (đầu = 1, cuối = 7):
- **P1** = `1-2-3-4-7` (lặp 0 lần)
- **P2** = `1-2-3-4-5-6-4-7` (lặp 1 lần)
- **P3** = `1-2-3-4-5-6-4-5-6-4-7` (lặp 2 lần)

| Biến | All-defs | All-c-uses | All-p-uses |
|---|---|---|---|
| `n` | **{P2}** (1-2-3-4-5) | không áp dụng — `n` không có c-use | **{P1, P2}**: 1-2-3-4-5, 1-2-3-4-7 |
| `result` | **{P2}**: def@2 → 2-3-4-5; def@5 → 5-6-4-7 | **{P1, P3}**: 2-3-4-7 chỉ có ở P1; 2-3-4-5, 5-6-4-5, 5-6-4-7 ở P3 | không áp dụng — `result` không có p-use |
| `i` | **{P2}**: def@3 → 3-4-5; def@6 → 6-4-7 | **{P3}**: 3-4-5, 3-4-5-6, 6-4-5, 6-4-5-6 | **{P1, P3}**: 3-4-7 chỉ có ở P1; 3-4-5, 6-4-5, 6-4-7 ở P3 |

Các du-path `5-6-4-5`, `6-4-5`, `6-4-5-6` cần lặp **≥ 2 lần** ⇒ P2 không đủ cho All-c-uses / All-p-uses.

### 4.5. Sinh ca kiểm thử — viết hệ điều kiện rồi mới đưa số

| Đường | Hệ điều kiện trên cạnh | Nghiệm |
|---|---|---|
| P1 | `~(1 <= n)` | `n < 1`, chọn `n = 0` |
| P2 | `(1 <= n)` ∧ `~(2 <= n)` | `n = 1` |
| P3 | `(1 <= n)` ∧ `(2 <= n)` ∧ `~(3 <= n)` | `n = 2` |

| ID | Test Path | Inputs (n) | EO | RO | Note |
|---|---|---|---|---|---|
| tc1 | 1; 2; 3; 4; 7 | 0 | 1 | | 0! = 1 |
| tc2 | 1; 2; 3; 4; 5; 6; 4; 7 | 1 | 1 | | All-defs (cả 3 biến); All-p-uses của `n` |
| tc3 | 1; 2; 3; 4; 5; 6; 4; 5; 6; 4; 7 | 2 | 2 | | All-c-uses của `result`, `i`; All-p-uses của `i` |

Nhận xét có thể ghi thêm: với `n < 0` hàm vẫn trả 1 (giai thừa số âm không xác định — cần hỏi đặc tả); với `int` 32 bit, `n ≥ 13` bị **tràn số** (12! = 479001600 còn vừa, 13! = 6227020800 > 2147483647).

---

## 5. *(Mở rộng ngoài slide — chỉ dùng khi đề yêu cầu)* Ví dụ tự tạo: đa điều kiện và MC/DC

**Ví dụ tự tạo** (không có trong tài liệu môn): `if ((a > 0 && b > 0) || c == 0) return 1; else return 0;`
Đặt `A = a > 0`, `B = b > 0`, `C = c == 0`; quyết định `D = (A && B) || C`. Nguồn định nghĩa: `Spillner-ch05` mục `Test of Conditions`, `Pezze-ch12` mục `Condition Testing`.

### 5.1. Bảng chân trị — đa điều kiện (multiple condition): 2³ = 8 tổ hợp

| # | A | B | C | D | Đánh giá tắt trong C/Java (– = không được đánh giá) |
|---|---|---|---|---|---|
| 1 | Đ | Đ | Đ | Đ | A=Đ, B=Đ, C=– |
| 2 | Đ | Đ | S | Đ | A=Đ, B=Đ, C=– |
| 3 | Đ | S | Đ | Đ | A=Đ, B=S, C=Đ |
| 4 | Đ | S | S | S | A=Đ, B=S, C=S |
| 5 | S | Đ | Đ | Đ | A=S, B=–, C=Đ |
| 6 | S | Đ | S | S | A=S, B=–, C=S |
| 7 | S | S | Đ | Đ | A=S, B=–, C=Đ |
| 8 | S | S | S | S | A=S, B=–, C=S |

Đa điều kiện đòi đủ 8 dòng. Với đánh giá tắt, chỉ có **5** tổ hợp giá trị thực sự phân biệt được: `(Đ,Đ,–)`, `(Đ,S,Đ)`, `(Đ,S,S)`, `(S,–,Đ)`, `(S,–,S)` — đúng như `Pezze-ch12` nhận xét đánh giá tắt làm giảm số ca.

### 5.2. Điều kiện/quyết định (decision/condition)

Chọn dòng **{2, 4, 7}**: A nhận Đ (2, 4) và S (7); B nhận Đ (2) và S (4); C nhận S (4) và Đ (7); D nhận Đ (2, 7) và S (4). Đúng cả khi xét đánh giá tắt. ⇒ 3 ca.

### 5.3. MC/DC — n + 1 = 4 ca

Tìm cặp chỉ khác ở một điều kiện mà D đổi giá trị:

| Điều kiện | Cặp độc lập | Giải thích |
|---|---|---|
| A | (2, 6) | Đ Đ S → Đ và S Đ S → S |
| B | (2, 4) | Đ Đ S → Đ và Đ S S → S |
| C | (4, 3), (6, 5), (8, 7) | ví dụ Đ S S → S và Đ S Đ → Đ |

Tập nhỏ nhất: **{2, 3, 4, 6}** (dùng cặp (2,6) cho A, (2,4) cho B, (4,3) cho C) — 4 ca = n + 1.
Xét đánh giá tắt: trong mỗi cặp, các điều kiện **cùng được đánh giá** ở cả hai dòng đều giữ nguyên giá trị (ô `–` không tính) — thỏa định nghĩa của `Pezze-ch12` (dòng 396–400: "the truth values of all evaluated conditions except C are the same").

| TT | Đầu vào (a, b, c) | A, B, C | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| Tc1 (dòng 2) | 1, 1, 1 | Đ, Đ, S | 1 | | |
| Tc2 (dòng 3) | 1, 0, 0 | Đ, S, Đ | 1 | | |
| Tc3 (dòng 4) | 1, 0, 1 | Đ, S, S | 0 | | |
| Tc4 (dòng 6) | 0, 1, 1 | S, Đ, S | 0 | | |

---

## 6. Tóm tắt ví dụ chuẩn `ReturnAverage` của slide — mục `II.2.5`–`II.2.9`, dòng 639–820

Đây là ví dụ slide dùng xuyên suốt phần dòng dữ liệu; khi đề hỏi lý thuyết, trích đúng các số liệu dưới đây.

**Đồ thị** (10 đỉnh, dòng 662–672): `1` def tham số `value, AS, MIN, MAX` · `2` khởi tạo `i, ti, tv, sum` · `3` quyết định `while` · `4` `ti++` + quyết định `if` · `5` `tv++; sum = sum + value[i]` · `6` `i++` · `7` quyết định `if (tv > 0)` · `8` `av = -999` · `9` `av = sum/tv` · `10` `return av`.
Cạnh: `1→2, 2→3, 3→4, 4→5, 4→6, 5→6, 6→3, 3→7, 7→8, 7→9, 8→10, 9→10`.

**Bảng 1** (dòng 676–687): def/c-use đáng nhớ — đỉnh 4 `{ti}/{ti}`, đỉnh 5 `{tv, sum}/{tv, i, sum, value}`, đỉnh 6 `{i}/{i}`, đỉnh 9 `{av}/{sum, tv}`, đỉnh 10 `{}/{av}`.
**Bảng 2** (dòng 691–704): cạnh (3,4)/(3,7) có p-use `{i, ti, AS, value}`; (4,5)/(4,6) có `{i, MIN, MAX, value}`; (7,8)/(7,9) có `{tv}`; các cạnh còn lại `True`, `{}`.

**Khái niệm minh họa** (dòng 708–716): `(2-3-4-5)` là def-clear path và du-path của `tv`; `(2-3-7-9)` là du-path của `tv` qua p-use cạnh (7,9); `(3-4-6-3)` là simple path; complete-path mẫu `(1-2-3-4-5-6-3-7-9-10)`.

**Độ đo** (dòng 722–773):

| Độ đo | Biến minh họa | Kết quả của slide |
|---|---|---|
| All-defs | `tv` (def tại 2, 5) | def-clear `(2-3-4-5)` ⊂ `(1-2-3-4-5-6-3-7-9-10)` |
| All-c-uses | `ti` (def tại 2, 4) | `(2-3-4)`; def tại 4 **không** có global c-use; chọn 1 trong 4 complete-path qua `1-2-3-4-…` |
| All-p-uses | `tv` | `(2-3-7-8)`, `(2-3-7-9)`, `(5-6-3-7-8)`, `(5-6-3-7-9)` |
| All-p-uses/Some-c-uses | `i` | def-clear `(2-3-4-5-6)` ⇒ `(1-2-3-4-5-6-3-7-9-10)` |
| All-c-uses/Some-p-uses | `AS` (chỉ def tại 1, không có c-use) | `(1-2-3-7)`, `(1-2-3-4)` |

**Sinh ca kiểm thử** (dòng 814–820): complete-path `(1-2-3-4-5-6-3-7-9)` ⇒ hệ `(ti<AS) && (value[i] != -999)` ∧ `(value[i]>=MIN) && (value[i]<=MAX)` ∧ `~((ti<AS) && (value[i] != -999))` ∧ `(tv > 0)` ⇒ đầu vào `([1, -999], 2, 1, 2)`. Chạy tay: vòng 1 `ti=1, tv=1, sum=1, i=1`; vòng 2 gặp `value[1] = -999` nên thoát; `tv = 1 > 0` ⇒ `av = 1.0`.

> **Lưu ý mâu thuẫn trong slide:** dòng 755 viết biến `i` "không có p-use", nhưng Bảng 2 (dòng 695–700) lại liệt kê `i` trong p-use của các cạnh (3,4), (3,7), (4,5), (4,6) (vì điều kiện dùng `value[i]`). Khi tự làm bài, theo **định nghĩa** thì `i` **có** p-use; nếu đề hỏi đúng ví dụ này, nêu cả hai và giải thích.
