# BÀI TẬP: KIỂM THỬ DÒNG DỮ LIỆU (HÀM `calFactorial`)
**Môn:** Kiểm thử phần mềm (CSE462)

---

## Đề bài: Cho hàm `calFactorial`

```c
1  int calFactorial (int n){
2      int result = 1;
       int i = 1;
3      while (i <= n){
4          result = result*i;
           i++;
       }//end while
5      return result;
   }//the end
```

* **Yêu cầu 1:** Liệt kê các câu lệnh ứng với các khái niệm `def`, `c-use`, và `p-use` ứng với các biến được sử dụng trong hàm.
* **Yêu cầu 2:** Vẽ đồ thị dòng dữ liệu của hàm.
* **Yêu cầu 3:** Xác định tập các đường đi và ca kiểm thử tương ứng thoả mãn độ đo `All-defs`, `All-c_use`, `All-p_use` cho từng biến.

---

## 1. Liệt kê các câu lệnh def, c-use và p-use theo biến

Hàm sử dụng 3 biến: `n`, `result`, `i`.

| Biến | def (định nghĩa / gán) | c-use (sử dụng tính toán) | p-use (sử dụng điều kiện) |
|:---:|---|---|---|
| **`n`** | `calFactorial(int n)` | — | `while (i <= n)` |
| **`result`** | `result = 1;`<br>`result = result*i;` | `result = result*i;`<br>`return result;` | — |
| **`i`** | `i = 1;`<br>`i++;` | `result = result*i;`<br>`i++;` | `while (i <= n)` |

---

## 2. Đồ thị dòng dữ liệu (Data Flow Graph)

### 2.1. Đánh số đỉnh câu lệnh

| Đỉnh | Câu lệnh |
|:---:|---|
| **1** | `int calFactorial(int n)` |
| **2** | `int result = 1; int i = 1;` |
| **3** | `while (i <= n)` |
| **4** | `result = result*i; i++;` |
| **5** | `return result;` |

### 2.2. Đồ thị dòng dữ liệu

```mermaid
flowchart TD
    n1((1)) -->|True| n2[2]
    n2 -->|True| n3{3}
    n3 -->|"(i <= n)"| n4[4]
    n4 -->|True| n3
    n3 -->|"~(i <= n)"| n5(((5)))
```

### 2.3. Bảng đặc trưng dòng dữ liệu

**Bảng 1 — `def()` và `c-use()` của các đỉnh:**

| Đỉnh $i$ | $def(i)$ | $c\text{-}use(i)$ |
|:---:|:---:|:---:|
| **1** | $\{n\}$ | $\emptyset$ |
| **2** | $\{result, i\}$ | $\emptyset$ |
| **3** | $\emptyset$ | $\emptyset$ |
| **4** | $\{result, i\}$ | $\{result, i\}$ |
| **5** | $\emptyset$ | $\{result\}$ |

**Bảng 2 — Điều kiện và `p-use()` của các cạnh:**

| Cạnh $(i, j)$ | Điều kiện tại cạnh | $p\text{-}use(i, j)$ |
|:---:|:---:|:---:|
| **(1, 2)** | `True` | $\emptyset$ |
| **(2, 3)** | `True` | $\emptyset$ |
| **(3, 4)** | `(i <= n)` | $\{i, n\}$ |
| **(4, 3)** | `True` | $\emptyset$ |
| **(3, 5)** | `~(i <= n)` *(tức `i > n`)* | $\{i, n\}$ |

---

## 3. Tập đường đi và Ca kiểm thử cho từng biến

### 3.1. Các đường đi hoàn chỉnh cơ bản (Complete-path)
* **P1** = `1-2-3-5` *(vòng lặp thực hiện 0 lần)*
* **P2** = `1-2-3-4-3-5` *(vòng lặp thực hiện 1 lần)*
* **P3** = `1-2-3-4-3-4-3-5` *(vòng lặp thực hiện 2 lần)*

---

### 3.2. Bảng tập đường đi thỏa mãn các độ đo cho từng biến

| Biến | All-defs | All-c-uses | All-p-uses |
|:---:|:---:|:---:|:---:|
| **`n`** | **{P1}** *(hoặc {P2})* | — *(không có c-use)* | **{P2}** *(hoặc {P1, P2})* |
| **`result`** | **{P2}** | **{P1, P3}** | — *(không có p-use)* |
| **`i`** | **{P2}** | **{P3}** | **{P1, P3}** |
| **Toàn bộ hàm** | **{P2}** | **{P1, P3}** | **{P1, P3}** |

*Giải thích tóm tắt:*
* **P1** cần thiết để phủ các use khi không lặp: `result`@2 $\to$ đỉnh 5 và `i`@2 $\to$ cạnh (3,5).
* **P2** phủ đủ các định nghĩa của mọi biến cho độ đo **All-defs**.
* **P3** cần thiết để phủ các use khi lặp lại $\ge 2$ lần: `result`@4 $\to$ đỉnh 4 và `i`@4 $\to$ đỉnh 4, cạnh (3,4).

---

### 3.3. Bảng ca kiểm thử (Test Cases)

Hệ điều kiện giải nghiệm tìm đầu vào:
* **P1:** $\sim(1 \le n) \iff n < 1 \Rightarrow$ chọn **$n = 0$**
* **P2:** $(1 \le n) \land \sim(2 \le n) \iff 1 \le n < 2 \Rightarrow$ chọn **$n = 1$**
* **P3:** $(1 \le n) \land (2 \le n) \land \sim(3 \le n) \iff 2 \le n < 3 \Rightarrow$ chọn **$n = 2$**

| ID | Test Path | Inputs ($n$) | EO | RO | Mục đích / Độ đo thỏa mãn |
|:---:|---|:---:|:---:|:---:|---|
| **tc1** | 1; 2; 3; 5 | 0 | 1 | | Vòng lặp 0 lần; thỏa mãn các cặp không lặp của All-c-uses, All-p-uses |
| **tc2** | 1; 2; 3; 4; 3; 5 | 1 | 1 | | Vòng lặp 1 lần; thỏa mãn **All-defs** cho cả 3 biến (`n`, `result`, `i`) |
| **tc3** | 1; 2; 3; 4; 3; 4; 3; 5 | 2 | 2 | | Vòng lặp 2 lần; thỏa mãn các cặp lặp lại của All-c-uses, All-p-uses |

---

### 3.4. Bảng ánh xạ ca kiểm thử cho từng biến

| Biến | All-defs | All-c-uses | All-p-uses |
|:---:|:---:|:---:|:---:|
| **`n`** | {tc1} hoặc {tc2} | — | {tc2} *(hoặc {tc1, tc2})* |
| **`result`** | {tc2} | {tc1, tc3} | — |
| **`i`** | {tc2} | {tc3} | {tc1, tc3} |
| **Toàn bộ hàm** | **{tc2}** | **{tc1, tc3}** | **{tc1, tc3}** |
