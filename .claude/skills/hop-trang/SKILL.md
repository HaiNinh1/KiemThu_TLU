---
name: hop-trang
description: Thiết kế ca kiểm thử hộp trắng theo đúng ký hiệu giảng viên môn CSE462 — đồ thị luồng điều khiển (CFG), độ đo C1/C2/C3, sinh đường đi, độ phức tạp cyclomatic V(G), đường cơ sở, kiểm thử vòng lặp 7 trường hợp, và kiểm thử dòng dữ liệu (def/c-use/p-use, du-path, All-defs/All-uses/All-du-paths). Dùng khi đề bài CHO MÃ NGUỒN và hỏi vẽ đồ thị, tính bao phủ, hoặc sinh đường đi.
user-invocable: true
triggers: ["hộp trắng", "white box", "CFG", "đồ thị luồng điều khiển", "bao phủ câu lệnh", "bao phủ nhánh", "C1 C2 C3", "dòng dữ liệu", "du-path", "def-use", "cyclomatic", "đường cơ sở", "basis path", "MC/DC"]
---

# Kỹ thuật kiểm thử hộp trắng

Nguồn chính, **đọc trước khi giải**: `Md_baigiang/Cac-ky-thuat-kiem-thu-phan-mem.md`, mục `# PHẦN II. KỸ THUẬT KIỂM THỬ HỘP TRẮNG` (dòng 289–866). File này **không có** mốc `<!-- slide N -->`; chỉ trích "slide N" khi chính tiêu đề mục ghi số slide (các mục "📝 Bài tập … (slide N)", "🔁 Ôn tập (slide 61)").
Bổ sung: `Naik-ch04-Control-Flow-Testing.md`, `Naik-ch05-Data-Flow-Testing.md`, `Pezze-ch12-Structural-Testing.md`, `Pezze-ch13-Data-Flow-Testing.md`, `Graham-ch04-Test-design-techniques.md` mục `4.4 STRUCTURE-BASED OR WHITE-BOX`, `Spillner-ch05-Dynamic-Analysis-Test-Design-Techniques.md` mục `White Box Testing Techniques`.

**Lời giải mẫu đầy đủ** (Grade, LaSoNguyenTo, LaNamNhuan, calFactorial, tóm tắt ReturnAverage, ví dụ MC/DC): [`vi-du-mau.md`](vi-du-mau.md). Đọc file đó khi cần xem cách trình bày một bài hoàn chỉnh.

> **Ký hiệu bắt buộc theo slide:** giảng viên gọi các độ đo là **C1 / C2 / C3**, không gọi "statement/branch/condition coverage" như tên chính. Dùng `C1`, `C2`, `C3` làm tên chính, tiếng Anh để trong ngoặc.

Nguyên tắc phân biệt (mục "🔁 Ôn tập (slide 61)", dòng 539–541):
- **Hộp đen** ⇒ xác định **số ca kiểm thử tối thiểu**.
- **Hộp trắng** ⇒ xác định **đường đi** phủ một độ đo, và **dữ liệu vào/ra** tương ứng cho từng đường đi.

---

## Phần A — Kiểm thử dòng điều khiển

### A.1. Đồ thị luồng điều khiển (CFG)

Đồ thị **có hướng**: **đỉnh** = câu lệnh / nhóm câu lệnh; **cạnh** = luồng điều khiển (mục `Đồ thị dòng điều khiển`, dòng 299–314).

| Ký hiệu | Ý nghĩa |
|---|---|
| ● (chấm đen, có mũi tên ra) | Điểm xuất phát |
| ○ (1 vào, 1 ra) | Khối xử lý |
| ○ (1 vào, 2 ra) | Điểm quyết định |
| ○ (2 vào, 1 ra) | Điểm nối |
| ◉ (chấm đen có vòng ngoài) | Điểm kết thúc |

Cấu trúc cần vẽ được: tuần tự · `if-else` · `switch` · `while c do …` · `do … while c`.

**Quy tắc đánh số (theo ví dụ `foo`, dòng 316–338):**
1. Đánh số đỉnh **theo số dòng/câu lệnh** trong đề. Nếu đề không đánh số (như `Grade`, `LaNamNhuan`), tự đánh số **từng câu lệnh theo thứ tự xuất hiện** (kể cả khai báo như `int i, j;`) và ghi rõ bảng đánh số trước khi vẽ.
   - **Vòng `for(init; cond; inc)` tính là 3 câu lệnh, đánh 3 số liên tiếp theo thứ tự VIẾT trên dòng `for`** (đánh số tuần tự tăng dần từ trên xuống — **không** dời số của `inc` xuống cuối thân theo thứ tự thực thi). Thứ tự thực thi thể hiện bằng cạnh: lệnh cuối thân → `inc` → `cond`. Ví dụ `SelectionSort` (2 vòng `for` lồng nhau) có **13** câu lệnh: `1 int i,j; 2 i=0; 3 i<size-1; 4 i++; 5 int min=i; 6 j=i+1; 7 j<size; 8 j++; 9 if(a[j]<a[min]); 10 min=j; 11 int tem=a[i]; 12 a[i]=a[min]; 13 a[min]=tem`, với cạnh `9→8 (S), 10→8, 8→7, 13→4, 4→3`. Không được gộp init/inc vào số của lệnh khác khi đánh số.
2. Gộp các câu lệnh **tuần tự liền nhau** thành một đỉnh và ghi kèm, ví dụ đỉnh `7,8`. **Không** gộp câu lệnh đứng trước vào đỉnh quyết định — slide để `1 (float e;)` tách khỏi `2 (if)`, `4 (int x=0;)` tách khỏi `5 (if)`.
3. Mọi lệnh `return` đều nối về **một** đỉnh kết thúc ◉ duy nhất (`3→end`, `7,8→end`).
4. **CFG phụ thuộc độ đo.** Với C1/C2, điều kiện phức hợp `(a==b) || (c==d)` là **một** đỉnh quyết định. Với **C3 phải tách mỗi điều kiện con thành một đỉnh riêng**, nối theo **đánh giá tắt** (short-circuit): với `A || B`, nhánh đúng của `A` đi thẳng tới khối "đúng", nhánh sai của `A` mới tới `B`; với `A && B`, nhánh sai của `A` đi thẳng tới khối "sai". Slide đánh số **mới** cho từng điều kiện con (ví dụ `average`, dòng 446–448: điều kiện `while` thành đỉnh `(2)` và `(3)`). Khi đề hỏi "CFG ứng với C1, C2, C3" thì phải vẽ **hai đồ thị khác nhau**.

**Trình bày bằng Mermaid** (`flowchart TD`) — mẫu cho hàm `foo`:

```mermaid
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"a==0 (Đ)"| n3[3]
    n2 -->|"a≠0 (S)"| n4[4]
    n4 --> n5{5}
    n5 -->|Đ| n6[6]
    n5 -->|S| n78["7,8"]
    n6 --> n78
    n3 --> E(((end)))
    n78 --> E
```

- Đỉnh quyết định dùng `{…}`, khối xử lý `[…]`, bắt đầu `((start))`, kết thúc `(((end)))`.
- ID của Mermaid không được chứa dấu phẩy → đặt ID `n78` và nhãn `["7,8"]`.
- Mọi cạnh ra từ đỉnh quyết định **phải có nhãn** Đ/S (hoặc điều kiện).

**Trình bày bằng ASCII** (khi không render được Mermaid) — luôn kèm **danh sách cạnh**, vì danh sách cạnh mới là phần chấm điểm:

```
● → 1 → 2 ──(a≠0)──→ 4 → 5 ──(Đ)──→ 6 → 7,8 → ◉
        │                 └──(S)──────────↗
        └──(a==0)──→ 3 ──────────────────→ ◉
Cạnh: start→1, 1→2, 2→3 (a==0), 2→4 (a≠0), 3→end, 4→5, 5→6 (Đ), 5→7,8 (S), 6→7,8, 7,8→end
```

### A.2. Ba độ đo của slide

**Định nghĩa độ đo kiểm thử** (mục `CÁC ĐỘ ĐO KIỂM THỬ`, dòng 342–349): mức độ bao phủ của một bộ kiểm thử = tỷ lệ thành phần thực sự được kiểm thử / tổng số thành phần cần kiểm thử.
Mục tiêu: **số ca kiểm thử tối thiểu, độ bao phủ tối đa.**

| Độ đo | Tên | Yêu cầu |
|---|---|---|
| **C1** | Bao phủ câu lệnh (statement coverage) | Mỗi câu lệnh được thực hiện **ít nhất một lần** |
| **C2** | Bao phủ điểm quyết định / nhánh (branch coverage) | Mỗi **điểm quyết định** được thực hiện ít nhất một lần **cả nhánh đúng và nhánh sai** |
| **C3** | Bao phủ điều kiện con (condition coverage) | Mỗi **điều kiện con** trong các điều kiện phức hợp đều nhận **cả giá trị đúng và sai** ít nhất một lần |

Công thức `% bao phủ = (số thành phần được phủ / tổng số thành phần) × 100` — slide chỉ mô tả bằng lời; dạng công thức tường minh lấy từ `Graham-ch04` mục `4.4` (dòng 762, 809–810) và `4.4.3 Decision coverage and decision testing` (dòng 856–858).

**Quan hệ bao hàm — bẫy thi kinh điển:**
- C2 **bao hàm** C1: đạt 100% C2 thì tự động đạt 100% C1. Chiều ngược lại **không** đúng.
- C3 (bao phủ điều kiện con) và C2 **không bao hàm lẫn nhau** — đạt 100% C3 vẫn có thể **không** đạt 100% C2. Nguồn: `Pezze-ch12` mục `Condition Testing` (dòng 261–288, định nghĩa riêng tiêu chí "branch and condition"), và `Spillner-ch05` mục `Test of Conditions` (dòng 1183–1193: ví dụ `x > 3 OR y < 5` với `(6, 8)` và `(2, 3)` phủ đủ Đ/S cho từng điều kiện con nhưng cả điều kiện luôn **Đúng** → "a weaker criterion than statement or branch coverage"). Đừng viết "C3 mạnh hơn C2".

### A.3. Các tiêu chí điều kiện mở rộng — *mở rộng ngoài slide, chỉ dùng khi đề yêu cầu*

Slide chỉ có C1/C2/C3. Khi đề hỏi đích danh các tiêu chí dưới đây, lấy định nghĩa từ giáo trình và **ghi rõ nguồn**:

| Tiêu chí | Yêu cầu | Số ca (n điều kiện con) |
|---|---|---|
| **Điều kiện/quyết định** (decision/condition, "branch and condition") | Đạt **cả** C2 **và** C3 | thường 2 nếu chọn khéo |
| **Đa điều kiện** (multiple condition, compound condition, condition combination) | Mọi **tổ hợp** Đ/S của các điều kiện con | tối đa `2^n` (đánh giá tắt làm giảm số tổ hợp thực sự xảy ra) |
| **MC/DC** (modified condition/decision, condition determination) | Mỗi điều kiện con được chứng minh **tác động độc lập** lên kết quả: có **cặp ca** chỉ khác nhau ở điều kiện đó (các điều kiện được đánh giá khác giữ nguyên) mà kết quả quyết định đổi Đ↔S | thường `n + 1` |

Nguồn — **có ở nhiều sách, không chỉ Pezze**:
- `Spillner-ch05` mục `Test of Conditions` (dòng 1174–1260): condition testing, multiple condition testing (`2^n`, tổ hợp không khả thi như `3 ≤ x AND x < 5`), condition determination testing (= MC/DC, chú thích dòng 1075).
- `Pezze-ch12` mục `Condition Testing` (dòng 261–440): basic condition, branch and condition, compound condition (chú thích dòng 296: "also known as multiple condition coverage"), MC/DC với `N + 1` ca (dòng 396–400).
- `Graham-ch04` mục `4.4.3` (dòng 894–897): chỉ **nhắc tên** condition coverage, multiple condition coverage (condition combination coverage), condition determination coverage (MCDC), LCSAJ, path coverage.

Quy trình MC/DC: (1) lập bảng chân trị `2^n` dòng; (2) với mỗi điều kiện con, tìm các **cặp dòng** chỉ khác ở điều kiện đó mà kết quả khác nhau; (3) chọn tập dòng nhỏ nhất chứa **ít nhất một cặp** cho mỗi điều kiện. Ví dụ đầy đủ `(A && B) || C` → 4 ca: xem `vi-du-mau.md` mục 5.

Path coverage **bất khả thi** khi có vòng lặp — `Graham-ch04` dòng 897, `Pezze-ch12` mục `Path Testing` dòng 453.

### A.4. Bảng bắt buộc — điểm quyết định

Với C2 và C3, luôn lập bảng này **trước** khi liệt kê ca kiểm thử (mẫu của slide, dòng 364–384):

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 2 | `a==0` | Tc1 | Tc2 |
| 5 | `(a==b)` | Tc2 | Tc3 |
| 5 | `(c==d)` | Tc4 | ? |

Dấu `?` nghĩa là **chưa có ca nào phủ** — giữ nguyên `?` như slide làm, và nêu rõ trong nhận xét là bộ ca chưa đạt 100%.

> **Tự kiểm lại, đừng chép máy móc:** trong chính bảng C3 của slide (dòng 380–393), `Tc3 = (1, 2, 1, 2)` cho `a==b` Sai và `c==d` là `1==2` → **Sai**, nên ô `?` đó thực ra đã được `Tc3` phủ. Với mỗi ô, hãy **thay số vào điều kiện** để xác nhận, và chỉ tính điều kiện con **thực sự được đánh giá** (đánh giá tắt).

### A.5. Bảng bắt buộc — đường đi và ca kiểm thử

Slide dùng **hai kiểu tiêu đề cột**: phần C1/C2/C3 dùng tiếng Việt (dòng 356, 400), phần kiểm thử vòng lặp chuyển sang tiếng Anh (dòng 476, 500). Giữ đúng như slide:

**Kiểu 1 — dùng cho C1/C2/C3 (mặc định):**

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| Tc1 | 1, 2, 3 | 0, 1, 2, 3 | 0 | | |
| Tc2 | 1, 2, 4, 5, 6, 7, 8 | 1, 1, 2, 3 | 1 | | |
| Tc3 | 1, 2, 4, 5, 7, 8 | 1, 2, 1, 2 | | | **Lỗi chia 0** |

Bảng gốc của slide cho C1/C2/C3 là `TT | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú`; cột `Đường đi` được thêm vào ở mục `Sinh đường đi` (dòng 395–403). Khi đề hỏi "sinh đường đi và ca kiểm thử" thì **dùng bảng có cột Đường đi**.

**Kiểu 2 — dùng cho kiểm thử vòng lặp và dòng dữ liệu:**

| ID | Test Path | Inputs | EO | RO | Note |
|---|---|---|---|---|---|
| tc1 | 1; 2; 9; 10 | | | | |

- **EO** = Expected Output (đầu ra mong đợi), **RO** = Real Output (đầu ra thực tế — để trống nếu chưa chạy).
- Cột **Note** dùng để ghi lỗi phát hiện được. Đây là phần lấy điểm: ví dụ mẫu `foo` có `Tc3` gây **lỗi chia cho 0** ở `e = 1/x`.
- Nếu một đường đi **không thực thi được** (không tồn tại đầu vào nào đi qua), ghi rõ trong Note và **đừng bịa dữ liệu**. Slide làm mẫu ở bảng `average` (dòng 476–483): `tc1`, `tc3` để trống Inputs và Note ghi `tc6` (đường đi thay thế).

### A.6. Độ phức tạp cyclomatic V(G) — *ngoài slide*

**Slide GV không có phần này.** Nếu đề hỏi, lấy từ giáo trình và **ghi rõ là nội dung ngoài slide**. Ba cách tính, phải cho **cùng một kết quả** trên cùng một đồ thị:

| # | Công thức | Nguồn trong tài liệu môn |
|---|---|---|
| 1 | `V(G) = E − N + 2` (E = số cạnh, N = số đỉnh, đồ thị liên thông một thành phần). Tổng quát `E − N + 2P` với P = số thành phần liên thông. Nếu thêm cạnh ảo exit→entry thì `E − N + 1` | `Spillner-ch04-Static-Test.md` mục `Determining Metrics` (dòng 439–466: `v(G) = e − n + 2`, `e − n + 2p`, ví dụ `17 − 13 + 2 = 6`, "the number of independent paths"); `Graham-ch03-Static-techniques.md` mục `3.3.2 Code metrics` (dòng 334–338: ví dụ `8 − 7 + 2 = 3`); `Naik-ch03-Unit-Testing.md` Table 3.3 (dòng 612–618: `e − n + 2`, `e − n + 1` cho đồ thị liên thông mạnh, ví dụ `9 − 8 + 2 = 3`); `Pezze-ch12` mục `Path Testing` (dòng 618: `e − n + c`, thành `e − n + 2` khi thêm cạnh ảo) |
| 2 | `V(G) = số điểm quyết định nhị phân + 1` | `Graham-ch03` mục `3.3.2 Code metrics` (dòng 308: "sum the number of binary decision statements (e.g. if, while, for, etc.) and add 1"; dòng 340–344: ví dụ `2 + 1 = 3`). Cũng là đáp án B của câu Q.305 trong `ISTQB-500-cau-hoi-mau.md` (dòng 2297–2305) |
| 3 | `V(G) = số miền (region) của đồ thị phẳng`, **tính cả miền ngoài** | **Không có trong tài liệu môn** — kiến thức phổ biến (McCabe/Pressman); ghi rõ là ngoài giáo trình. Suy ra từ công thức Euler `F = E − N + 2` nên luôn khớp cách 1 |

Lưu ý khi tính:
- Đồ thị phải có **một** đỉnh kết thúc (các `return` cùng nối về ◉), nếu không `E − N + 2` sẽ lệch. Nói rõ có đếm đỉnh start/end hay không; đếm hay không đều được **miễn nhất quán** (thêm đỉnh start với một cạnh start→1 làm E và N cùng tăng 1).
- **Điều kiện phức hợp:** với cách 2, mỗi **điều kiện con** được tính là một điểm quyết định (`A || B` tính 2) — kết quả bằng V(G) của **CFG cho C3** (đã tách điều kiện con). Trên **CFG cho C1/C2** (điều kiện phức hợp là một đỉnh), cách 1 cho giá trị nhỏ hơn. Luôn ghi rõ đang tính trên đồ thị nào. `Spillner-ch04` (dòng 465–466) lưu ý chính công thức gốc **không** phân biệt điều kiện đơn và điều kiện phức hợp.
- `switch` với k nhánh (kể cả `default`) tính là `k − 1` điểm quyết định.
- Ý nghĩa: `V(G)` = số **đường đi độc lập tuyến tính** (`Spillner-ch04` dòng 461–462; `Pezze-ch23` dòng 113), là **cận trên** của số ca tối thiểu cần cho C2 và là số ca của kiểm thử đường cơ sở. McCabe: `V(G) > 10` là quá phức tạp (`Spillner-ch04` dòng 453–454; `Naik-ch03` dòng 139).

Ví dụ tính đầy đủ (hàm `Grade`: `18 − 14 + 2 = 6 = 5 + 1`; `LaNamNhuan`: 2 trên CFG C1/C2, 4 trên CFG C3): `vi-du-mau.md` mục 1 và 3.

### A.7. Kiểm thử đường cơ sở (basis path) — *mở rộng ngoài slide, chỉ dùng khi đề yêu cầu*

Nguồn: `Pezze-ch12` mục `Path Testing` (dòng 618–653: basis set, cyclomatic testing). Slide không dạy; nếu đề chỉ hỏi C1/C2 thì **không** cần làm phần này.

1. **Vẽ CFG** (theo A.1; ghi rõ là CFG cho C1/C2 hay C3).
2. **Tính V(G)** bằng ít nhất hai công thức ở A.6, đối chiếu cho khớp.
3. **Chọn đường cơ sở:**
   - Đường 1 (baseline): một đường đi "bình thường", thực thi được, đi qua càng nhiều điểm quyết định càng tốt.
   - Mỗi đường tiếp theo: lấy baseline, **lật đúng một điểm quyết định** (Đ↔S) chưa lật, giữ nguyên các quyết định khác càng nhiều càng tốt. Mỗi đường mới phải có **ít nhất một cạnh chưa xuất hiện** trong các đường trước.
   - Dừng khi đủ `V(G)` đường.
4. **Sinh dữ liệu:** với mỗi đường, viết **hệ điều kiện** trên các cạnh của đường rồi giải để ra đầu vào; tính đầu ra mong đợi từ đặc tả (không phải từ mã).
5. **Lập bảng ca kiểm thử** theo kiểu 1 ở A.5 (`TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú`).

**Đường không thực thi được (infeasible):** nếu hệ điều kiện vô nghiệm (ví dụ điều kiện phụ thuộc nhau, hoặc vòng lặp bắt buộc chạy ≥ 1 lần như `do…while`), ghi "không thực thi được" ở Ghi chú, rồi chọn **đường khác** vẫn lật quyết định đó (ví dụ đi thêm một vòng lặp) để giữ đủ `V(G)` đường độc lập. Không bịa dữ liệu.

### A.8. Kiểm thử vòng lặp

Ba trường hợp (mục `KIỂM THỬ VÒNG LẶP`, dòng 433–438): **lặp đơn giản** (một vòng, thân không chứa vòng khác) · **lặp liền kề** (các vòng kế tiếp nhau) · **lặp lồng nhau**.

Lý do phải làm riêng (dòng 486): bộ ca phủ C1/C2/C3 thường chỉ cho vòng lặp chạy **tối đa một lần** → không phát hiện được lỗi tiềm ẩn trong thân vòng lặp.

**Lặp đơn giản — 7 trường hợp bắt buộc** (mục `7 trường hợp cần sinh thêm để kiểm thử vòng lặp`, dòng 488–508), với `n` = số lần lặp tối đa:

| # | Số lần lặp |
|---|---|
| 1 | 0 |
| 2 | 1 |
| 3 | 2 |
| 4 | k, với `2 < k < n-1` |
| 5 | n-1 |
| 6 | n |
| 7 | n+1 |

Trình bày bằng bảng `| ID | Số lần lặp | Inputs | EO | RO | Note |`, ID đặt `tcl0, tcl1, tcl2, tclk, tcl(n-1), tcln, tcl(n+1)`.
- Trường hợp `n+1` thường **không thực thi được** (điều kiện lặp chặn lại) — ghi rõ thay vì bỏ trống im lặng.
- Với `do…while`, trường hợp **0 lần không thực thi được** (thân luôn chạy ≥ 1 lần) — ghi rõ trong Note.
- Nếu vòng lặp **không có cận cố định** (số lần lặp phụ thuộc đầu vào, như `LaSoNguyenTo`), nói rõ `n` được hiểu theo từng đầu vào hoặc theo giới hạn miền giá trị.

**Lặp lồng nhau và lặp liền kề — *mở rộng ngoài slide, chỉ dùng khi đề yêu cầu*.** Slide chỉ nêu tên ba loại, chỉ có quy trình cho lặp đơn giản; tài liệu môn chỉ nhắc tên "Nested Loops / Concatenated Loops" ở câu Q.212 của `ISTQB-500-cau-hoi-mau.md` (dòng 1590–1593). Quy trình dưới đây là kiến thức phổ biến (Beizer/Pressman), ghi rõ ngoài giáo trình:

*Lặp lồng nhau* (tránh bùng nổ `7^k` tổ hợp):
1. **Bắt đầu từ vòng trong cùng**; đặt **mọi vòng ngoài ở giá trị nhỏ nhất** (số lần lặp tối thiểu để vòng trong còn được chạy, thường là 1).
2. Áp dụng **7 trường hợp lặp đơn giản** cho vòng trong cùng, giữ các vòng ngoài ở giá trị nhỏ nhất.
3. **Chuyển ra ngoài một mức**: áp dụng 7 trường hợp cho vòng này, giữ các vòng **ngoài hơn** ở giá trị nhỏ nhất và các vòng **trong** ở giá trị **điển hình** (typical, ví dụ `k`).
4. Lặp lại cho tới khi đã kiểm thử vòng ngoài cùng.

*Lặp liền kề:*
- Hai vòng **độc lập** (bộ đếm/kết quả của vòng trước không ảnh hưởng số lần lặp của vòng sau) → kiểm thử **mỗi vòng như lặp đơn giản**.
- Hai vòng **phụ thuộc** (ví dụ giá trị kết thúc vòng 1 làm giá trị khởi tạo hay cận của vòng 2) → xử lý **như lặp lồng nhau** (coi vòng đứng trước như vòng ngoài).

---

## Phần B — Kiểm thử dòng dữ liệu

Chú trọng vào **biến**. Hai hướng: dựa trên **gán và sử dụng** biến, và dựa trên **lát cắt** (slice). Nguồn: mục `II.2. KIỂM THỬ DÒNG DỮ LIỆU` (dòng 545–866).

### B.1. Ba loại bất thường phải nêu khi đề hỏi lý thuyết

| Loại | Mô tả | Nguyên nhân có thể |
|---|---|---|
| 1 | Gán giá trị rồi **gán tiếp** (`x=f1(y); x=f2(z);`) | Lệnh đầu vô nghĩa; nhầm tên biến ở lệnh 1 hoặc 2; **thiếu** lệnh ở giữa |
| 2 | **Chưa gán** nhưng đã **được sử dụng** | Quên lệnh gán; nhầm với biến khác đã khởi tạo |
| 3 | Đã gán nhưng **không được sử dụng** | Nhầm biến; biến tạm bỏ đi mà quên xóa |

### B.2. Sơ đồ trạng thái phát hiện bất thường

Trạng thái: **U** (chưa gán) · **D** (đã gán, chưa dùng) · **R** (đã dùng) · **A** (lỗi, trạng thái hấp thụ).
Hành động: **d** (được gán) · **r** (được sử dụng) · **u** (chưa gán / khai báo lại chưa gán).

Chuyển hợp lệ: `U--d-->D`, `D--r-->R`, `R--r-->R`, `R--d-->D`, `R--u-->U`, `U--u-->U`.
Chuyển **sinh lỗi**: `U--r-->A` (dùng khi chưa gán) · `D--d-->A` (gán rồi gán tiếp) · `D--u-->A`.

### B.3. Định nghĩa cơ bản — học thuộc

| Thuật ngữ | Định nghĩa |
|---|---|
| **def** | Câu lệnh **gán giá trị** cho biến |
| **undef** | Câu lệnh **khai báo** biến nhưng **chưa gán** giá trị |
| **use** | Câu lệnh **sử dụng** biến — chia thành c-use và p-use |
| **c-use** (computation use) | Dùng biến để **tính toán** giá trị biến khác |
| **p-use** (predicate use) | Dùng biến trong **biểu thức điều kiện** (rẽ nhánh, lặp) |
| **Đồ thị dòng dữ liệu** | `G = <N, E>`: **N** = đỉnh ứng với câu lệnh **def** hoặc **c-use** (có đỉnh bắt đầu ứng với def của tham số, và đỉnh kết thúc); **E** = cạnh ứng với câu lệnh **p-use** |

Khái niệm nâng cao:

| Thuật ngữ | Định nghĩa |
|---|---|
| **Global c-use** | `x` được c-use tại đỉnh `i` và `x` **đã được def ở các đỉnh trước đó** |
| **Def-clear path** | Đường từ def của `x` tại `i` tới use tại `j` mà `x` **không bị def lại** ở các đỉnh trung gian |
| **Global def** | Đỉnh `i` def `x` **và** tồn tại def-clear path từ `i` tới global c-use hoặc tới cạnh có p-use của `x` |
| **Simple path** | Mọi đỉnh xuất hiện **đúng một lần**, **trừ** đỉnh đầu và đỉnh cuối |
| **Loop-free path** | Mọi đỉnh xuất hiện **đúng một lần**, kể cả đầu và cuối |
| **Complete-path** | Đường có điểm đầu và điểm cuối **chính là** điểm đầu/cuối của đồ thị |
| **Du-path** | `(n1…nk)` với `n1` là global def của `x`, và (a) `nk` có global c-use của `x` và đường là **def-clear simple path**, **hoặc** (b) cạnh `(nj,nk)` có p-use của `x` và `(n1…nj)` là **def-clear loop-free path** |

> Phân biệt (a) dùng **simple path**, (b) dùng **loop-free path** — chỗ này rất hay bị nhầm, và đề hay hỏi đúng vào đây.

### B.4. Hai bảng bắt buộc

**Quy tắc đánh số đỉnh đồ thị dòng dữ liệu — theo cách GV chữa bài `calFactorial` trên lớp (ưu tiên hơn cách gộp ở `ReturnAverage` của slide):**
1. **Mỗi câu lệnh là một đỉnh riêng, KHÔNG gộp** các lệnh tuần tự (khác với CFG ở A.1). Ví dụ `int result = 1;` là đỉnh 2, `int i = 1;` là đỉnh 3; `result = result*i;` là đỉnh 5, `i++;` là đỉnh 6.
2. Đỉnh 1 là **def tham số** (GV vẽ ô ghi tên tham số, ví dụ `n`).
3. Điều kiện vòng lặp `while (...)` là **một đỉnh rỗng ghi `Null`**: `def = {}`, `c-use = {}`; biến trong điều kiện chỉ xuất hiện ở **p-use của các cạnh ra** từ đỉnh này.
4. `return x;` là một đỉnh riêng (đỉnh cuối), `c-use = {x}`.
5. Bảng 2 (p-use theo cạnh) GV chỉ liệt kê **các cạnh có điều kiện** (ví dụ `4→5 (i<=n)`, `4→7 ~(i<=n)`); cạnh không điều kiện là `True` / `{}` có thể bỏ qua.

Lời giải hoàn chỉnh theo cách này: `vi-du-mau.md` mục 4.

Mẫu bảng từ ví dụ `ReturnAverage` (mục `II.2.5`, dòng 674–704):

**Bảng 1 — def và c-use theo đỉnh:**

| Đỉnh i | def(i) | c-use(i) |
|---|---|---|
| 1 | {value, AS, MIN, MAX} | {} |
| 5 | {tv, sum} | {tv, i, sum, value} |

**Bảng 2 — điều kiện và p-use theo cạnh:**

| (i, j) | Điều kiện tại cạnh (i,j) | p-use(i,j) |
|---|---|---|
| (3, 4) | `(ti<AS) && (value[i] != -999)` | {i, ti, AS, value} |
| (3, 7) | `~((ti<AS) && (value[i] != -999))` | {i, ti, AS, value} |

Cạnh không có điều kiện ghi `True` và `p-use = {}`. Nhánh sai ghi bằng phủ định `~(...)`.
Một đỉnh vừa dùng vừa gán cùng biến (`ti++`, `i++`, `result = result*i`) ghi biến đó ở **cả** def và c-use.

### B.5. Bảy độ đo dòng dữ liệu

| Độ đo | Yêu cầu |
|---|---|
| **All-defs** | Với mỗi biến và mỗi global def tại `i`: chọn **một** complete-path chứa **một** def-clear path từ `i` tới **một** global c-use hoặc **một** cạnh p-use |
| **All-c-uses** | Def-clear path từ `i` tới **tất cả** đỉnh có global c-use |
| **All-p-uses** | Def-clear path từ `i` tới **tất cả** cạnh có p-use |
| **All-p-uses / Some-c-uses** | Ưu tiên p-use; nếu biến **không có p-use** thì dùng một số c-use |
| **All-c-uses / Some-p-uses** | Ưu tiên c-use; nếu biến **không có global c-use** thì dùng một số p-use |
| **All-uses** | Hợp của All-c-uses và All-p-uses — mỗi lần sử dụng đều có đường từ def tới nó |
| **All-du-paths** | Chứa **tất cả** du-path từ mỗi global def tới mọi global c-use và mọi cạnh p-use |

Ghi nhớ trực quan (mục `II.2.7`, dòng 720): **All-defs** ~ tất cả các đường đi · **All-c-uses** ~ đường qua tất cả các **đỉnh** · **All-p-uses** ~ đường qua tất cả các **cạnh**.

Cách làm gọn cho mọi độ đo: lập bảng **cặp (def, use)** cho từng biến — mỗi dòng là `biến | đỉnh def | use (đỉnh hoặc cạnh) | du-path` — rồi chọn complete-path phủ các dòng mà độ đo yêu cầu. Xem `vi-du-mau.md` mục 4 (`calFactorial`).

### B.6. Phân cấp bao hàm (mạnh → yếu)

```
All-paths → All-du-paths → All-uses
   ├── All-c-uses/Some-p-uses → All-c-uses, All-defs
   └── All-p-uses/Some-c-uses → All-p-uses → All-branches → All-statements
```

`c1` **bao gồm** `c2` nếu mọi complete-path thỏa `c1` đều thỏa `c2`.
`c1 → c2` (**bao gồm chặt**) nếu thêm điều kiện: tồn tại complete-path thỏa `c2` mà **không** thỏa `c1`.

### B.7. Quy trình sinh ca kiểm thử dòng dữ liệu

Mục `II.2.3` (dòng 602–608) và `II.2.9` (dòng 808–820):

1. Xây dựng đồ thị dòng dữ liệu.
2. Chọn độ đo.
3. Xác định các đường dẫn phù hợp độ đo.
4. Lấy các **biểu thức điều kiện** trên các cạnh của đường đi, **giải hệ** để tìm đầu vào, tính đầu ra mong đợi.
5. Thực hiện ca kiểm thử.
6. Sửa lỗi và **chạy lại toàn bộ** (kiểm thử hồi quy).

Bước 4 là bước mất điểm nhiều nhất — phải **viết ra hệ điều kiện** rồi mới đưa bộ số, không được đưa số "cho có".
Chỉ chọn **đường đi thực thi được** (tồn tại bộ đầu vào đi qua nó).

---

## Danh mục bài tập hộp trắng trong tài liệu

| Mục trong `Cac-ky-thuat-kiem-thu-phan-mem.md` | Dòng | Hàm | Yêu cầu | Lời giải mẫu |
|---|---|---|---|---|
| `📝 Bài tập — hàm Grade (slide 50)` | 405–429 | `Grade` | CFG cho C1, C2; đường đi + ca kiểm thử C1, C2 | `vi-du-mau.md` mục 1 |
| `📝 Bài tập — hàm LaSoNguyenTo (slide 59)` | 510–525 | `LaSoNguyenTo` | CFG cho C1, C2; đường đi + ca kiểm thử; kiểm thử `do…while` | `vi-du-mau.md` mục 2 |
| `📝 Bài tập — hàm LaNamNhuan (slide 60)` | 527–537 | `LaNamNhuan` | CFG cho C1, C2, C3; đường đi + ca kiểm thử | `vi-du-mau.md` mục 3 |
| `Bài tập 1 — hàm calFactorial (slide 107)` | 826–839 | `calFactorial` | Liệt kê def / c-use / p-use; vẽ đồ thị dòng dữ liệu | `vi-du-mau.md` mục 4 |
| `Bài tập 2 — đồ thị cho sẵn (slide 108)` | 841–845 | đồ thị cho sẵn | Complete-path; phân biệt simple-path và loop-free-path | — |
| `Bài tập 3 — đoạn mã intValue (slide 109)` | 847–865 | `intValue` | Đồ thị dòng dữ liệu; All-c-use và All-p-use của biến `i` | — |

Khi người dùng đưa một trong các bài này, **đọc đúng đoạn mã trong file** thay vì nhớ lại — đề có chi tiết dễ sai (ví dụ `LaSoNguyenTo` dùng `do…while` chứ không phải `while`; `Grade` so sánh `score >= 6.5` với `score` kiểu `int`).

## Kiểm tra trước khi nộp

**CFG và độ đo**
- [ ] Đã ghi **bảng đánh số câu lệnh** (khi đề không đánh số) và danh sách cạnh có nhãn Đ/S?
- [ ] Mọi `return` nối về **một** đỉnh kết thúc ◉?
- [ ] Đã vẽ **riêng** CFG cho C3 (tách điều kiện con theo đánh giá tắt) khi đề yêu cầu C3?
- [ ] Bảng điểm quyết định đã liệt kê **cả cột Đúng và Sai**, ô chưa phủ ghi `?` — và đã **thay số vào điều kiện** để kiểm từng ô (chỉ tính điều kiện con thực sự được đánh giá)?
- [ ] Mỗi ca kiểm thử có đủ **Đường đi + Đầu vào + Đầu ra mong đợi** (hoặc Test Path + Inputs + EO)?
- [ ] Đã **chạy tay** từng đầu vào theo mã để chắc nó đi đúng đường đi đã ghi?
- [ ] Đã tính và ghi **% bao phủ** đạt được, kèm phép tính?
- [ ] Đầu ra mong đợi lấy theo **đặc tả/chú thích** của hàm; chỗ mã trả khác đặc tả đã ghi vào Ghi chú là **lỗi**?

**V(G) và đường cơ sở (chỉ khi đề hỏi)**
- [ ] Đã ghi rõ là **nội dung ngoài slide** và nêu nguồn?
- [ ] Đã tính V(G) bằng **ít nhất hai công thức** và chúng khớp nhau; ghi rõ tính trên CFG C1/C2 hay CFG C3?
- [ ] Số đường cơ sở = V(G); mỗi đường mới có ít nhất một cạnh mới; đường không thực thi được đã ghi chú và thay thế?

**Tiêu chí mở rộng (chỉ khi đề hỏi)**
- [ ] Đa điều kiện: đủ `2^n` dòng bảng chân trị, tổ hợp không khả thi đã ghi rõ?
- [ ] MC/DC: mỗi điều kiện con có **một cặp** ca chỉ khác ở điều kiện đó và kết quả đổi Đ↔S?

**Vòng lặp**
- [ ] Có vòng lặp mà chưa làm **7 trường hợp** kiểm thử vòng lặp?
- [ ] Trường hợp không thực thi được (`n+1`; `0` lần với `do…while`) đã ghi rõ trong Note?
- [ ] Lặp lồng nhau/liền kề: đã làm từ vòng trong cùng ra, vòng ngoài giữ ở giá trị nhỏ nhất (và ghi là mở rộng ngoài slide)?

**Dòng dữ liệu**
- [ ] Đã có **cả hai bảng** (def/c-use theo đỉnh, điều kiện/p-use theo cạnh)?
- [ ] Du-path loại (a) là **simple path**, loại (b) là **loop-free path** tới đỉnh đầu của cạnh p-use?
- [ ] Đã viết **hệ điều kiện** trên cạnh trước khi đưa bộ đầu vào?

**Chung**
- [ ] Đường đi không thực thi được đã được **ghi chú** thay vì bịa dữ liệu?
- [ ] Mọi trích dẫn ghi **tên file + tên mục (hoặc dòng)**, không ghi "slide N" nếu tiêu đề mục không có số slide đó?
