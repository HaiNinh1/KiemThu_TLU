# BÀI GIẢI – KIỂM TRA KIỂM THỬ HỘP TRẮNG: HÀM `SelectionSort`

> Lưu ý: hai bộ dữ liệu ở Câu 4 được đọc từ ảnh chụp hơi mờ — cần đối chiếu lại với đề gốc. Nếu số khác, chỉ cần làm lại phần vết chạy (Câu 4) theo đúng cách bên dưới.

## Mã nguồn và đánh số câu lệnh

Đánh số **tuần tự từ trên xuống, tăng dần theo thứ tự viết trong mã**. Mỗi vòng `for (khởi tạo; điều kiện; bước tăng)` được tính là **3 câu lệnh**, đánh 3 số liên tiếp theo thứ tự viết trên dòng `for`. Hàm có **13 câu lệnh**.

```cpp
void SelectionSort(int a[], int size)
{
    int i, j;                              // 1
    for (i = 0;                            // 2
         i < size - 1;                     // 3   (điểm quyết định – vòng ngoài)
         i++)                              // 4
    {
        int min = i;                       // 5
        for (j = i + 1;                    // 6
             j < size;                     // 7   (điểm quyết định – vòng trong)
             j++)                          // 8
        {
            if (a[j] < a[min])             // 9   (điểm quyết định)
                min = j;                   // 10
        }
        int tem = a[i];                    // 11
        a[i] = a[min];                     // 12
        a[min] = tem;                      // 13
    }
}                                          // end
```

| Đỉnh | Câu lệnh | Loại |
|---|---|---|
| 1 | `int i, j;` | Khối xử lý |
| 2 | `i = 0` | Khối xử lý |
| 3 | `i < size - 1` | Điểm quyết định (vòng ngoài) |
| 4 | `i++` | Khối xử lý (chạy sau 13, quay về 3) |
| 5 | `int min = i;` | Khối xử lý |
| 6 | `j = i + 1` | Khối xử lý |
| 7 | `j < size` | Điểm quyết định (vòng trong) |
| 8 | `j++` | Khối xử lý (điểm nối của 9→8 và 10→8, quay về 7) |
| 9 | `if (a[j] < a[min])` | Điểm quyết định |
| 10 | `min = j;` | Khối xử lý |
| 11 | `int tem = a[i];` | Khối xử lý |
| 12 | `a[i] = a[min];` | Khối xử lý |
| 13 | `a[min] = tem;` | Khối xử lý |
| end | kết thúc hàm | Điểm kết thúc |

Lưu ý thứ tự **thực thi**: bước tăng `i++` (4) và `j++` (8) được đánh số theo vị trí viết, nhưng chạy **sau** thân vòng lặp: `13 → 4 → 3` và `9/10 → 8 → 7`.

---

## Câu 1. Đồ thị dòng điều khiển ứng với C1 và C2

Cả ba điều kiện (`i < size-1`, `j < size`, `a[j] < a[min]`) đều là **điều kiện đơn**, nên CFG cho C1 và C2 là **cùng một đồ thị**.

```mermaid
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2[2]
    n2 --> n3{3}
    n3 -->|"i < size-1 (Đ)"| n5[5]
    n3 -->|"S"| E(((end)))
    n5 --> n6[6]
    n6 --> n7{7}
    n7 -->|"j < size (Đ)"| n9{9}
    n7 -->|"S"| n11[11]
    n9 -->|"a[j] < a[min] (Đ)"| n10[10]
    n9 -->|"S"| n8[8]
    n10 --> n8
    n8 --> n7
    n11 --> n12[12]
    n12 --> n13[13]
    n13 --> n4[4]
    n4 --> n3
```

Dạng ASCII:

```
 ● → 1 → 2 → 3 ──(Đ)──→ 5 → 6 → 7 ──(Đ)──→ 9 ──(Đ)──→ 10 ──→ 8
             │ ↑                 │ ↑         └───(S)──────────→ 8
             │ │                 │ └─────────────────────────────┘   (8 → 7)
             │ │                 └──(S)──→ 11 → 12 → 13 → 4
             │ └────────────────────────────────────────────┘     (4 → 3)
             └──(S)──→ ◉
```

**Danh sách cạnh (16 cạnh, không tính start→1):**
`start→1, 1→2, 2→3, 3→5 (Đ), 3→end (S), 5→6, 6→7, 7→9 (Đ), 7→11 (S), 9→10 (Đ), 9→8 (S), 10→8, 8→7, 11→12, 12→13, 13→4, 4→3`

---

## Câu 2. Đường đi và ca kiểm thử ứng với C1 và C2

### 2.1. Độ đo C1 (phủ mọi câu lệnh)

Cần một đường đi qua đủ 13 câu lệnh, tức là phải có ít nhất một lần `a[j] < a[min]` **Đúng** (để đi qua đỉnh 10).

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| Tc1 | 1, 2, 3, 5, 6, 7, 9, 10, 8, 7, 11, 12, 13, 4, 3, end | a = {2, 1}, size = 2 | a = {1, 2} | | |

Chạy tay Tc1: i = 0 → `0 < 1` Đ → min = 0, j = 1 → `1 < 2` Đ → `a[1]=1 < a[0]=2` Đ → min = 1 → j++ (j = 2) → `2 < 2` S → hoán đổi → a = {1, 2} → i++ (i = 1) → `1 < 1` S → end.

**Độ bao phủ C1 = 13/13 câu lệnh = 100%.**

### 2.2. Độ đo C2 (phủ nhánh Đúng và Sai của mọi điểm quyết định)

**Bảng điểm quyết định:**

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 3 | `i < size - 1` | Tc1 (i = 0: `0 < 1`) | Tc1 (i = 1: `1 < 1` sai) |
| 7 | `j < size` | Tc1 (j = 1: `1 < 2`) | Tc1 (j = 2: `2 < 2` sai) |
| 9 | `a[j] < a[min]` | Tc1 (`1 < 2`) | **Tc2** (`2 < 1` sai) |

Tc1 chưa đi qua nhánh **Sai** của đỉnh 9 → chỉ đạt 5/6 nhánh ≈ 83,3%. Bổ sung Tc2:

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| Tc1 | 1, 2, 3, 5, 6, 7, 9, 10, 8, 7, 11, 12, 13, 4, 3, end | a = {2, 1}, size = 2 | a = {1, 2} | | |
| Tc2 | 1, 2, 3, 5, 6, 7, 9, 8, 7, 11, 12, 13, 4, 3, end | a = {1, 2}, size = 2 | a = {1, 2} | | |

**Độ bao phủ C2 = 6/6 nhánh = 100%** (và vì C2 bao hàm C1 nên cũng đạt 100% C1).

> Cách khác: có thể đạt C2 chỉ với **một** ca a = {3, 1, 2}, size = 3:
> đường đi `1,2,3,5,6,7,9,10,8,7,9,8,7,11,12,13,4,3,5,6,7,9,10,8,7,11,12,13,4,3,end`, đầu ra a = {1, 2, 3}.

---

## Câu 3. Kiểm thử các vòng lặp lồng nhau

**Vì sao cần:** bộ ca C1/C2 ở Câu 2 chỉ cho mỗi vòng lặp chạy 1 lần → chưa phát hiện được lỗi tiềm ẩn trong thân vòng lặp. Áp dụng **7 trường hợp** kiểm thử vòng lặp: 0, 1, 2, k (2 < k < n−1), n−1, n, n+1 lần.

**Phân tích hai vòng lặp:**
- Vòng ngoài (đỉnh 3) lặp `size − 1` lần.
- Ở lượt `i`, vòng trong (đỉnh 7) lặp `size − 1 − i` lần → số lần lặp nhiều nhất của vòng trong (ở lượt i = 0) **bằng** số lần lặp của vòng ngoài.
- Hai vòng **phụ thuộc nhau qua `size`**: không thể giữ vòng ngoài ở mức nhỏ nhất rồi cho vòng trong lặp nhiều lần (vòng ngoài chạy 1 lần thì vòng trong cũng chỉ chạy đúng 1 lần). Vì vậy các trường hợp được tham số hóa theo `size`.
- **Giả thiết:** mảng được khai báo 7 phần tử (như dữ liệu đề cho) → số lần lặp tối đa của vòng ngoài là **n = 6** (size = 7).

| ID | Số lần lặp vòng ngoài | Số lần lặp vòng trong (i = 0, 1, …) | Inputs (a, size) | EO | RO | Note |
|---|---|---|---|---|---|---|
| tcl0 | 0 | không chạy | {5}, 1 | {5} | | đường đi 1, 2, 3, end; size = 0 cũng cho 0 lần |
| tcl1 | 1 | 1 | {20, 13}, 2 | {13, 20} | | |
| tcl2 | 2 | 2, 1 | {20, 13, 24}, 3 | {13, 20, 24} | | |
| tclk (k = 4) | 4 | 4, 3, 2, 1 | {20, 13, 24, 11, 61}, 5 | {11, 13, 20, 24, 61} | | 2 < k < n−1 |
| tcl(n−1) | 5 | 5, 4, 3, 2, 1 | {20, 13, 24, 11, 61, 15}, 6 | {11, 13, 15, 20, 24, 61} | | |
| tcln | 6 | 6, 5, 4, 3, 2, 1 | {20, 13, 24, 11, 61, 15, 7}, 7 | {7, 11, 13, 15, 20, 24, 61} | | |
| tcl(n+1) | 7 | 7, 6, …, 1 | mảng 7 phần tử, size = 8 | — | | **Không thực thi hợp lệ**: hàm không kiểm tra `size` so với độ dài mảng → đọc/ghi `a[7]` ngoài mảng (lỗi tiềm ẩn) |

**Nhận xét:**
- Vòng trong **không bao giờ lặp 0 lần** khi đã vào thân vòng ngoài, vì `i < size − 1` ⇒ `j = i + 1 < size`. Trường hợp "0 lần" của vòng trong là **không thực thi được**.
- Trường hợp n+1 phát hiện điểm yếu: hàm tin tưởng tham số `size` mà không kiểm tra.

---

## Câu 4. Sinh đường đi với bộ dữ liệu cho trước (size = 7)

Đường đi bắt đầu bằng `1, 2`. Mỗi lượt `i` của vòng ngoài có dạng `3, 5, 6, [7, 9, (10), 8] × (6 − i), 7, 11, 12, 13, 4`; đỉnh 10 chỉ xuất hiện khi `a[j] < a[min]` **Đúng**. Lượt cuối (i = 6): `6 < 6` Sai → `3, end`.

### 4.1. Bộ 1: `a[] = {20, 13, 24, 11, 61, 15, 7}`

| Lượt i | `a[j] < a[min]` với j = i+1 … 6 | Đoạn đường đi | min | Mảng sau hoán đổi |
|---|---|---|---|---|
| — | | 1, 2 | | {20, 13, 24, 11, 61, 15, 7} |
| 0 | Đ S Đ S S Đ | 3,5,6, 7,9,10,8, 7,9,8, 7,9,10,8, 7,9,8, 7,9,8, 7,9,10,8, 7,11,12,13,4 | 6 | {7, 13, 24, 11, 61, 15, 20} |
| 1 | S Đ S S S | 3,5,6, 7,9,8, 7,9,10,8, 7,9,8, 7,9,8, 7,9,8, 7,11,12,13,4 | 3 | {7, 11, 24, 13, 61, 15, 20} |
| 2 | Đ S S S | 3,5,6, 7,9,10,8, 7,9,8, 7,9,8, 7,9,8, 7,11,12,13,4 | 3 | {7, 11, 13, 24, 61, 15, 20} |
| 3 | S Đ S | 3,5,6, 7,9,8, 7,9,10,8, 7,9,8, 7,11,12,13,4 | 5 | {7, 11, 13, 15, 61, 24, 20} |
| 4 | Đ Đ | 3,5,6, 7,9,10,8, 7,9,10,8, 7,11,12,13,4 | 6 | {7, 11, 13, 15, 20, 24, 61} |
| 5 | S | 3,5,6, 7,9,8, 7,11,12,13,4 | 5 | {7, 11, 13, 15, 20, 24, 61} |
| 6 | (`6 < 6` sai) | 3, end | | |

**Đường đi đầy đủ:**

```
1,2,
3,5,6,7,9,10,8,7,9,8,7,9,10,8,7,9,8,7,9,8,7,9,10,8,7,11,12,13,4,
3,5,6,7,9,8,7,9,10,8,7,9,8,7,9,8,7,9,8,7,11,12,13,4,
3,5,6,7,9,10,8,7,9,8,7,9,8,7,9,8,7,11,12,13,4,
3,5,6,7,9,8,7,9,10,8,7,9,8,7,11,12,13,4,
3,5,6,7,9,10,8,7,9,10,8,7,11,12,13,4,
3,5,6,7,9,8,7,11,12,13,4,
3,end
```

**Đầu ra mong đợi:** a = {7, 11, 13, 15, 20, 24, 61}

### 4.2. Bộ 2: `a[] = {39, 20, 40, 15, 27, 35, 70}`

| Lượt i | `a[j] < a[min]` với j = i+1 … 6 | Đoạn đường đi | min | Mảng sau hoán đổi |
|---|---|---|---|---|
| — | | 1, 2 | | {39, 20, 40, 15, 27, 35, 70} |
| 0 | Đ S Đ S S S | 3,5,6, 7,9,10,8, 7,9,8, 7,9,10,8, 7,9,8, 7,9,8, 7,9,8, 7,11,12,13,4 | 3 | {15, 20, 40, 39, 27, 35, 70} |
| 1 | S S S S S | 3,5,6, 7,9,8, 7,9,8, 7,9,8, 7,9,8, 7,9,8, 7,11,12,13,4 | 1 | {15, 20, 40, 39, 27, 35, 70} (tự hoán đổi) |
| 2 | Đ Đ S S | 3,5,6, 7,9,10,8, 7,9,10,8, 7,9,8, 7,9,8, 7,11,12,13,4 | 4 | {15, 20, 27, 39, 40, 35, 70} |
| 3 | S Đ S | 3,5,6, 7,9,8, 7,9,10,8, 7,9,8, 7,11,12,13,4 | 5 | {15, 20, 27, 35, 40, 39, 70} |
| 4 | Đ S | 3,5,6, 7,9,10,8, 7,9,8, 7,11,12,13,4 | 5 | {15, 20, 27, 35, 39, 40, 70} |
| 5 | S | 3,5,6, 7,9,8, 7,11,12,13,4 | 5 | {15, 20, 27, 35, 39, 40, 70} |
| 6 | (`6 < 6` sai) | 3, end | | |

**Đường đi đầy đủ:**

```
1,2,
3,5,6,7,9,10,8,7,9,8,7,9,10,8,7,9,8,7,9,8,7,9,8,7,11,12,13,4,
3,5,6,7,9,8,7,9,8,7,9,8,7,9,8,7,9,8,7,11,12,13,4,
3,5,6,7,9,10,8,7,9,10,8,7,9,8,7,9,8,7,11,12,13,4,
3,5,6,7,9,8,7,9,10,8,7,9,8,7,11,12,13,4,
3,5,6,7,9,10,8,7,9,8,7,11,12,13,4,
3,5,6,7,9,8,7,11,12,13,4,
3,end
```

**Đầu ra mong đợi:** a = {15, 20, 27, 35, 39, 40, 70}

**Nhận xét:** ở bộ 2, các lượt i = 1 và i = 5 có `min` không đổi → hàm tự hoán đổi `a[i]` với chính nó. Kết quả vẫn đúng nhưng thừa thao tác (có thể thêm `if (min != i)` trước khi hoán đổi).

---

## Phụ lục (mở rộng ngoài slide, chỉ trình bày nếu được hỏi): độ phức tạp cyclomatic

Nguồn: `Graham-ch03` mục 3.3.2 Code metrics.

- E = 16 cạnh, N = 14 đỉnh (1…13 và end, không tính start) → V(G) = 16 − 14 + 2 = **4**.
- Số điểm quyết định nhị phân + 1 = 3 + 1 = **4**. Hai cách cho cùng kết quả.
