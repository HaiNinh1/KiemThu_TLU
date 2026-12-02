**Ngô Quang Tùng – 2351170631**

**Phân hệ: Hồ sơ Nhân sự & Thôi việc**

**Kiểm thử hộp trắng (White-box testing)**

*Quy ước:* `db.xxx()` là hàm truy vấn CSDL, mỗi lời gọi là 1 câu lệnh (không ghép thân hàm được gọi vào đồ thị); trong CFG, các câu lệnh tuần tự liền nhau được gộp thành một đỉnh và mọi `throw` / `return` nối về đỉnh `end`, số đỉnh N tính cả `start` và `end`. Trong DFG, mỗi câu lệnh là một đỉnh riêng (không gộp), đỉnh `1` là `def` của các tham số đầu vào, đỉnh `if` là đỉnh `Null` (`def = {}`, `c-use = {}`), các đỉnh `throw` / `return` là đỉnh kết thúc, và các biến đối tượng (`data`, `emp`, `unit`) được xem như một biến đơn (tương tự tham số mảng trong lý thuyết).

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.29: TÌM KIẾM HỒ SƠ NHÂN SỰ

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `searchEmployees(keyword, orgUnitId)` – tìm hồ sơ theo họ tên hoặc mã cán bộ trong một đơn vị. Điểm cuối API tham chiếu: `GET /api/employees`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function searchEmployees(keyword, orgUnitId) {
  if (!keyword)                                                    // 1
    throw new Error("Vui lòng nhập từ khóa tìm kiếm");             // 2
  const employees = await db.findEmployees(orgUnitId);             // 3
  const result = [];                                               // 4
  for (const emp of employees) {                                   // 5
    if (emp.fullName.includes(keyword) || emp.staffCode === keyword) // 6
      result.push(emp);                                            // 7
  }
  return { total: result.length, items: result };                  // 8
}
```

*Tiền đề của hàm `searchEmployees`:* thiết lập dữ liệu trả về của `db.findEmployees` như sau: Khoa CNTT có CB2025101 "Nguyễn Văn An", CB2025102 "Trần Minh Đức" (`db.findEmployees` trả về theo thứ tự này); Khoa Kinh tế có CB2025103 "Lê Văn Cường", CB2025104 "Phạm Thị Dung", CB2025105 "Nguyễn Thị Hoa"; Khoa Môi trường chưa có hồ sơ nào.

*Đối chiếu mã nguồn với đặc tả (`RB1–RB4` và `X1–X3`):*
- `RB1` *(câu 1–2 – kiểm tra rỗng `X1(1)`)*: kiểm tra `!keyword` trước khi truy vấn CSDL; nếu rỗng thì `throw` `"Vui lòng nhập từ khóa tìm kiếm"` và dừng *(lưu ý: hàm rút gọn chưa `trim()` chuỗi chỉ gồm khoảng trắng)*.
- `RB2` *(câu 3–7 – lọc theo đơn vị `X2` và so khớp `X1(2)`)*: gọi `db.findEmployees(orgUnitId)` để lấy danh sách hồ sơ thuộc đơn vị được chọn (`3`), rồi lặp từng hồ sơ (`5–7`) giữ lại hồ sơ có `fullName.includes(keyword)` hoặc `staffCode === keyword` *(mã rút gọn đang dùng `includes` phân biệt hoa/thường thay vì không phân biệt hoa/thường như đặc tả)*.
- `RB3`, `RB4` & `X3` *(hiển thị kết quả, phân trang và phân quyền)*: câu `8` trả về `{ total, items }`; thông báo `"Không tìm thấy hồ sơ phù hợp."` khi `total = 0`, phân trang từ trang 1 (`RB4`) và phân quyền vai trò Phòng TCCB/TCKT (`X3`) được xử lý ở tầng giao diện / định tuyến trước khi gọi hàm.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: không nhập từ khóa"| n2[2]
    n1 -->|"S: có từ khóa"| n34["3,4"]
    n34 --> n5{5}
    n5 -->|"Đ: còn hồ sơ"| n6{6}
    n5 -->|"S: hết hồ sơ"| n8[8]
    n6 -->|"Đ: khớp tên hoặc mã"| n7[7]
    n6 -->|"S: không khớp"| n5
    n7 --> n5
    n2 --> E(((end)))
    n8 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* lệnh `throw` (câu 2) và lệnh `return` (câu 8) nằm trên hai nhánh khác nhau của câu 1 nên cần 2 đường. WB_UC1.29_01 cho 1 Sai (có từ khóa) và chọn Khoa CNTT (2 hồ sơ): CB2025101 khớp "Nguyễn" nên 6 Đúng, phủ câu 7; CB2025102 không khớp. WB_UC1.29_02 cho 1 Đúng (từ khóa rỗng). Đầu ra mong đợi là giá trị `return` / thông báo `throw` ở cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.29_01 | start → 1 → 3 → 4 → 5 → 6 → 7 → 5 → 6 → 5 → 8 → end | `keyword` = "Nguyễn", `orgUnitId` = Khoa CNTT (CB2025101, CB2025102) | `{ total: 1, items: [CB2025101] }` | Đúng như mong đợi |
| WB_UC1.29_02 | start → 1 → 2 → end | `keyword` = "", `orgUnitId` = Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi |

**Độ bao phủ C1 = 8/8 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.29_01, WB_UC1.29_02}** (2 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* WB_UC1.29_01 đã cho câu 5 và câu 6 nhận cả Đúng lẫn Sai (vòng lặp chạy 2 lần, một hồ sơ khớp, một hồ sơ không khớp), WB_UC1.29_02 cho câu 1 Đúng. Để đủ V(G) = 4 đường cơ sở, thêm WB_UC1.29_03 (đơn vị không có hồ sơ – câu 5 Sai ngay lần đầu) và WB_UC1.29_04 (không hồ sơ nào khớp – câu 7 không chạy).

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 1 | `!keyword` | WB_UC1.29_02 | WB_UC1.29_01, 03, 04 |
| 5 | còn hồ sơ trong `employees` | WB_UC1.29_01, 04 | WB_UC1.29_01, 03, 04 |
| 6 | `emp.fullName.includes(keyword) \|\| emp.staffCode === keyword` | WB_UC1.29_01 | WB_UC1.29_01, 04 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.29_01 | start → 1 → 3 → 4 → 5 → 6 → 7 → 5 → 6 → 5 → 8 → end | `keyword` = "Nguyễn", `orgUnitId` = Khoa CNTT | `{ total: 1, items: [CB2025101] }` | Đúng như mong đợi |
| WB_UC1.29_02 | start → 1 → 2 → end | `keyword` = "", `orgUnitId` = Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi |
| WB_UC1.29_03 | start → 1 → 3 → 4 → 5 → 8 → end | `keyword` = "Nguyễn", `orgUnitId` = Khoa Môi trường (0 hồ sơ) | `{ total: 0, items: [] }` (giao diện báo "Không tìm thấy hồ sơ phù hợp.") | Đúng như mong đợi |
| WB_UC1.29_04 | start → 1 → 3 → 4 → 5 → 6 → 5 → 6 → 5 → 8 → end | `keyword` = "Trịnh Xuân Quang", `orgUnitId` = Khoa CNTT | `{ total: 0, items: [] }` (cả hai hồ sơ không khớp tên, không khớp mã) | Đúng như mong đợi |

**Độ bao phủ C2 = 6/6 nhánh = 100%** (4 ca ứng với 4 đường cơ sở).

*Kết luận C2:* bộ ca **{WB_UC1.29_01, WB_UC1.29_02, WB_UC1.29_03, WB_UC1.29_04}** (4 ca) đạt C2 = 100% và phủ đủ 4 đường cơ sở (riêng {WB_UC1.29_01, WB_UC1.29_02} đã đủ 6/6 nhánh).

*Độ phức tạp cyclomatic* (trên đồ thị mục b): N = 9 đỉnh (start, 1, 2, "3,4", 5, 6, 7, 8, end), E = 11 cạnh → **V(G) = E − N + 2 = 11 − 9 + 2 = 4**; đối chiếu: 3 điểm quyết định (1, 5, 6) + 1 = 4.

*Các đường cơ sở* (mỗi đường có ít nhất một cạnh mới so với các đường trước):

| Đường cơ sở | Đường đi | Cạnh mới | Ca |
|---|---|---|---|
| B1 | start → 1 → 2 → end | start→1, 1→2, 2→end | WB_UC1.29_02 |
| B2 | start → 1 → 3 → 4 → 5 → 8 → end | 1→"3,4", "3,4"→5, 5→8, 8→end | WB_UC1.29_03 |
| B3 | start → 1 → 3 → 4 → 5 → 6 → 5 → 6 → 5 → 8 → end | 5→6, 6→5 | WB_UC1.29_04 |
| B4 | start → 1 → 3 → 4 → 5 → 6 → 7 → 5 → 6 → 5 → 8 → end | 6→7, 7→5 | WB_UC1.29_01 |

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 6 tách thành **6a** `emp.fullName.includes(keyword)` và **6b** `emp.staffCode === keyword`; với `||`, 6a Đúng thì sang câu 7 luôn, không xét 6b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|Đ| n2[2]
    n1 -->|S| n34["3,4"]
    n34 --> n5{5}
    n5 -->|Đ| n6a{"6a: tên chứa từ khóa"}
    n5 -->|S| n8[8]
    n6a -->|Đ| n7[7]
    n6a -->|S| n6b{"6b: mã = từ khóa"}
    n6b -->|Đ| n7
    n6b -->|S| n5
    n7 --> n5
    n2 --> E(((end)))
    n8 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* với `||`, 6b chỉ được xét khi 6a Sai. WB_UC1.29_01 cho 6a Đúng (CB2025101) và 6a Sai, 6b Sai (CB2025102); cần thêm WB_UC1.29_05 tìm theo đúng mã cán bộ (tên không chứa từ khóa) để 6b Đúng.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 1 | `!keyword` | WB_UC1.29_02 | WB_UC1.29_01, 05 |
| 5 | còn hồ sơ trong `employees` | WB_UC1.29_01, 05 | WB_UC1.29_01, 05 |
| 6a | `emp.fullName.includes(keyword)` | WB_UC1.29_01 | WB_UC1.29_01, 05 |
| 6b | `emp.staffCode === keyword` | WB_UC1.29_05 | WB_UC1.29_01, 05 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.29_01 | start → 1 → 3 → 4 → 5 → 6a → 7 → 5 → 6a → 6b → 5 → 8 → end | `keyword` = "Nguyễn", `orgUnitId` = Khoa CNTT | `{ total: 1, items: [CB2025101] }` | Đúng như mong đợi |
| WB_UC1.29_02 | start → 1 → 2 → end | `keyword` = "", `orgUnitId` = Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi |
| WB_UC1.29_05 | start → 1 → 3 → 4 → 5 → 6a → 6b → 5 → 6a → 6b → 7 → 5 → 8 → end | `keyword` = "CB2025102" (mã của Trần Minh Đức), `orgUnitId` = Khoa CNTT | `{ total: 1, items: [CB2025102] }` (khớp theo mã cán bộ) | Đúng như mong đợi |

**Độ bao phủ C3 = 8/8 giá trị điều kiện con = 100%** (1, 5, 6a, 6b đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.29_01, WB_UC1.29_02, WB_UC1.29_05}** (3 ca) đạt C3 = 100%.

**g) Kiểm thử vòng lặp (`for` ở câu 5)**

Số lần lặp = số hồ sơ của đơn vị `orgUnitId`. Giả thiết một bộ môn có tối đa **n = 5** nhân sự, k = 3. CSDL mẫu không có đơn vị đủ 0…6 hồ sơ họ Nguyễn nên các ca vòng lặp dùng đơn vị giả lập (dữ liệu bổ sung từ hộp trắng). Mọi ca dùng `keyword` = "Nguyễn" và mọi hồ sơ trong đơn vị đều mang họ Nguyễn (câu 6 luôn Đúng); ký hiệu `(6, 7, 5)×m` là thân vòng lặp chạy m lần.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| tcl0 | 1, 3, 4, 5, 8 | Đơn vị có 0 hồ sơ | `{ total: 0, items: [] }` | Đúng như mong đợi |
| tcl1 | 1, 3, 4, 5, 6, 7, 5, 8 | Đơn vị có 1 hồ sơ | `total = 1` | Đúng như mong đợi |
| tcl2 | 1, 3, 4, 5, (6, 7, 5)×2, 8 | Đơn vị có 2 hồ sơ | `total = 2` | Đúng như mong đợi |
| tclk (k = 3) | 1, 3, 4, 5, (6, 7, 5)×3, 8 | Đơn vị có 3 hồ sơ | `total = 3` | Đúng như mong đợi |
| tcl(n−1) | 1, 3, 4, 5, (6, 7, 5)×4, 8 | Đơn vị có 4 hồ sơ | `total = 4` | Đúng như mong đợi |
| tcln | 1, 3, 4, 5, (6, 7, 5)×5, 8 | Đơn vị có 5 hồ sơ | `total = 5` | Đúng như mong đợi |
| tcl(n+1) | 1, 3, 4, 5, (6, 7, 5)×6, 8 | Đơn vị có 6 hồ sơ | `total = 6` (mã không giới hạn số hồ sơ) | Đúng như mong đợi |

*Kết luận vòng lặp:* bộ 7 ca **{tcl0, tcl1, tcl2, tclk, tcl(n−1), tcln, tcl(n+1)}** cho vòng lặp câu 5 chạy 0, 1, 2, 3, 4, 5, 6 lần, đều cho `total` đúng bằng số hồ sơ khớp.

**h) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `keyword`, `orgUnitId`; đỉnh `if` và đỉnh điều kiện của vòng lặp là đỉnh `Null` (không def, không c-use), biến trong điều kiện ghi ở p-use của cạnh ra. Câu 5 `for (const emp of employees)` làm hai việc nên tách thành hai đỉnh: đỉnh 6 kiểm tra "còn phần tử trong `employees`" (Null) và đỉnh 7 gán phần tử kế tiếp cho `emp` (def `emp`, c-use `employees`). `result.push(emp)` vừa dùng vừa thay đổi `result` nên ghi `result` ở cả def và c-use. Đỉnh kết thúc là 3 (`throw`) và 10 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `keyword`, `orgUnitId` – def tham số |
| 2 | `if (!keyword)` (câu 1) |
| 3 | `throw new Error("Vui lòng nhập từ khóa tìm kiếm")` (câu 2) |
| 4 | `const employees = await db.findEmployees(orgUnitId)` (câu 3) |
| 5 | `const result = []` (câu 4) |
| 6 | `for (… of employees)` – còn phần tử? (câu 5) |
| 7 | `emp` = phần tử kế tiếp của `employees` (câu 5) |
| 8 | `if (emp.fullName.includes(keyword) \|\| emp.staffCode === keyword)` (câu 6) |
| 9 | `result.push(emp)` (câu 7) |
| 10 | `return { total: result.length, items: result }` (câu 8) |

```mermaid
flowchart TD
    n1["1: keyword, orgUnitId"] --> n2{"2: Null"}
    n2 -->|"!keyword"| n3(["3: throw"])
    n2 -->|"~(!keyword)"| n4["4: employees = findEmployees(orgUnitId)"]
    n4 --> n5["5: result = []"]
    n5 --> n6{"6: Null"}
    n6 -->|"còn phần tử trong employees"| n7["7: emp = phần tử kế tiếp"]
    n6 -->|"~(còn phần tử)"| n10(["10: return {total, items}"])
    n7 --> n8{"8: Null"}
    n8 -->|"tên chứa keyword OR mã = keyword"| n9["9: result.push(emp)"]
    n8 -->|"~(tên chứa keyword OR mã = keyword)"| n6
    n9 --> n6
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {keyword, orgUnitId} | {} |
| 2 | {} | {} |
| 3 | {} | {} |
| 4 | {employees} | {orgUnitId} |
| 5 | {result} | {} |
| 6 | {} | {} |
| 7 | {emp} | {employees} |
| 8 | {} | {} |
| 9 | {result} | {result, emp} |
| 10 | {} | {result} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `4→5`, `5→6`, `7→8`, `9→6` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (2, 3) | `!keyword` | {keyword} |
| (2, 4) | `~(!keyword)` | {keyword} |
| (6, 7) | còn phần tử trong `employees` | {employees} |
| (6, 10) | `~`(còn phần tử trong `employees`) | {employees} |
| (8, 9) | `emp.fullName.includes(keyword) \|\| emp.staffCode === keyword` | {emp, keyword} |
| (8, 6) | `~(emp.fullName.includes(keyword) \|\| emp.staffCode === keyword)` | {emp, keyword} |

*Các biến:* hàm có **5 biến** – `keyword`, `orgUnitId` (tham số), `employees`, `result`, `emp` (biến cục bộ). `result` có hai global def (đỉnh 5 và đỉnh 9).

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | keyword | 1 | p-use cạnh (2, 3) | 1-2-3 |
| 2 | keyword | 1 | p-use cạnh (2, 4) | 1-2-4 |
| 3 | keyword | 1 | p-use cạnh (8, 9) | 1-2-4-5-6-7-8-9 |
| 4 | keyword | 1 | p-use cạnh (8, 6) | 1-2-4-5-6-7-8-6 |
| 5 | orgUnitId | 1 | c-use đỉnh 4 | 1-2-4 |
| 6 | employees | 4 | c-use đỉnh 7 | 4-5-6-7 |
| 7 | employees | 4 | p-use cạnh (6, 7) | 4-5-6-7 |
| 8 | employees | 4 | p-use cạnh (6, 10) | 4-5-6-10 |
| 9 | result | 5 | c-use đỉnh 9 | 5-6-7-8-9 |
| 10 | result | 5 | c-use đỉnh 10 | 5-6-10 |
| 11 | result | 9 | c-use đỉnh 9 | 9-6-7-8-9 |
| 12 | result | 9 | c-use đỉnh 10 | 9-6-10 |
| 13 | emp | 7 | c-use đỉnh 9 | 7-8-9 |
| 14 | emp | 7 | p-use cạnh (8, 9) | 7-8-9 |
| 15 | emp | 7 | p-use cạnh (8, 6) | 7-8-6 |

Du-path tới c-use là simple path (dòng 11: đỉnh đầu và đỉnh cuối cùng là 9, được phép); du-path tới p-use có phần trước cạnh là loop-free path (dòng 4: 1-2-4-5-6-7-8 rồi cạnh (8, 6)). Đường đi qua thân vòng lặp hai lần (ví dụ 4-5-6-7-8-6-7) lặp lại đỉnh 6, 7 nên không phải du-path. Mọi du-path trong bảng là **def-clear**: `keyword`, `orgUnitId`, `employees` chỉ được gán ở đỉnh 1, 4; `emp` được gán lại ở đỉnh 7 mỗi vòng nhưng du-path của `emp` không đi qua đỉnh 7 lần thứ hai; `result` gán ở 5 và 9, du-path từ đỉnh 5 dừng ngay tại đỉnh 9 đầu tiên. *Bất thường dòng dữ liệu:* không có – `result` bị gán ở 5 rồi gán ở 9 nhưng đỉnh 9 dùng `result` trước khi gán (trạng thái D → R → D, hợp lệ); mọi biến đều được gán trước khi dùng và được dùng sau khi gán.

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc; dữ liệu theo CSDL mẫu):

- **P1** = 1-2-3 (từ khóa rỗng)
- **P2** = 1-2-4-5-6-10 (đơn vị không có hồ sơ – 0 lần lặp)
- **P3** = 1-2-4-5-6-7-8-9-6-7-8-6-10 (Khoa CNTT, "Nguyễn": hồ sơ thứ nhất khớp, hồ sơ thứ hai không khớp)
- **P4** = 1-2-4-5-6-7-8-6-7-8-9-6-7-8-9-6-10 (Khoa Kinh tế, "Thị": hồ sơ thứ nhất không khớp, hai hồ sơ sau khớp liên tiếp)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `keyword` | {P1}: P1 chứa 1-2-3 (def tại 1 → p-use cạnh (2, 3)) | không áp dụng – `keyword` chỉ có p-use | {P1, P3}: (2, 3) chỉ ở P1; P3 có đường def-clear từ đỉnh 1 tới cả (2, 4), (8, 9) và (8, 6) | {P1, P3, P4}: du-path 1-2-4-5-6-7-8-6 (hồ sơ **đầu tiên** không khớp) chỉ có ở P4 |
| `orgUnitId` | {P2}: `P2` đi qua `1-2-4` (`def` tại `1` → `c-use` tại đỉnh `4`). | {P2}: `P2` (cũng như `P3`, `P4`) phủ `c-use` duy nhất của `orgUnitId` tại đỉnh `4`. | không áp dụng – không có `p-use` | {P2}: chỉ có 1 `du-path` duy nhất `1-2-4`. |
| `employees` | {P3}: `P3` chứa `4-5-6-7` (`def` tại `4` → `c-use` tại `7`). | {P3}: `c-use` duy nhất ở đỉnh `7` nằm trên `P3`. | {P2, P3}: `(6, 10)` ngay lần đầu chỉ ở `P2`; `(6, 7)` ở `P3`. | {P2, P3}: phủ đủ `4-5-6-7` và `4-5-6-10`. |
| `result` | {P3}: `P3` chứa `5-6-7-8-9` (`def` `5`) và đường def-clear `9-6-7-8-6-10` (`def` `9`). | {P2, P4}: `5-6-10` chỉ ở `P2`; `P4` chứa `5-6-7-8-9`, `9-6-7-8-9` và `9-6-10`. | không áp dụng – không có `p-use` | {P2, P3, P4}: `5-6-7-8-9` ở `P3`; `5-6-10` ở `P2`; `9-6-7-8-9` và `9-6-10` ở `P4`. |
| `emp` | {P3}: `P3` chứa `7-8-9` (`def` tại `7` → `c-use` tại `9`). | {P3}: `c-use` duy nhất tại đỉnh `9` nằm trên `P3`. | {P3}: `(8, 9)` với hồ sơ thứ nhất, `(8, 6)` với hồ sơ thứ hai, mỗi lần `emp` vừa được gán ở đỉnh `7`. | {P3}: `P3` chứa cả `7-8-9` và `7-8-6`. |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường* (`khớp(e)` viết tắt cho `e.fullName.includes(keyword) || e.staffCode === keyword`):

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `!keyword` | `keyword` = "" |
| P2 | `~(!keyword)` ∧ `employees` = [] | `keyword` = "Nguyễn", `orgUnitId` = Khoa Môi trường (0 hồ sơ) |
| P3 | `~(!keyword)` ∧ `employees` = [e₁, e₂] ∧ `khớp(e₁)` ∧ `~khớp(e₂)` | `keyword` = "Nguyễn", `orgUnitId` = Khoa CNTT ([CB2025101 "Nguyễn Văn An", CB2025102 "Trần Minh Đức"]) |
| P4 | `~(!keyword)` ∧ `employees` = [e₁, e₂, e₃] ∧ `~khớp(e₁)` ∧ `khớp(e₂)` ∧ `khớp(e₃)` | `keyword` = "Thị", `orgUnitId` = Khoa Kinh tế ([CB2025103 "Lê Văn Cường", CB2025104 "Phạm Thị Dung", CB2025105 "Nguyễn Thị Hoa"]) |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.29_01 | P1 | `keyword` = "", `orgUnitId` = Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi | All-defs, p-use (2, 3) của `keyword` |
| DF_UC1.29_02 | P2 | `keyword` = "Nguyễn", `orgUnitId` = Khoa Môi trường | `{ total: 0, items: [] }` | Đúng như mong đợi | All-defs, All-c-uses của `orgUnitId`; p-use (6, 10) của `employees`; du-path 5-6-10 của `result` |
| DF_UC1.29_03 | P3 | `keyword` = "Nguyễn", `orgUnitId` = Khoa CNTT | `{ total: 1, items: [CB2025101] }` | Đúng như mong đợi | All-defs của `employees`, `result`, `emp`; All-p-uses của `keyword`, `emp`; du-path 5-6-7-8-9 của `result` |
| DF_UC1.29_04 | P4 | `keyword` = "Thị", `orgUnitId` = Khoa Kinh tế | `{ total: 2, items: [CB2025104, CB2025105] }` | Đúng như mong đợi | du-path 1-2-4-5-6-7-8-6 của `keyword`; du-path 9-6-7-8-9, 9-6-10 của `result` |

*Kết luận dòng dữ liệu:* bộ 4 ca **{DF_UC1.29_01 … DF_UC1.29_04}** (DF_01, 02, 03 trùng WB_UC1.29_02, 03, 01; DF_04 là ca mới) đạt **All-du-paths** cho cả 5 biến `keyword`, `orgUnitId`, `employees`, `result`, `emp`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs. Bộ ca C2 {WB_UC1.29_01 … 04} chưa đạt All-du-paths: thiếu du-path 9-6-7-8-9, 9-6-10 (hai hồ sơ khớp liên tiếp, hồ sơ cuối khớp) và 1-2-4-5-6-7-8-6 – đây là chỗ kiểm thử dòng dữ liệu đòi hỏi mạnh hơn bao phủ nhánh.

*Ghi chú đối chiếu đặc tả:* hàm `searchEmployees` rút gọn chưa chuẩn hóa khoảng trắng ở câu 1 (`trim()` trước khi kiểm tra rỗng) và so khớp Họ tên đang phân biệt chữ hoa/thường ở câu 6; các điều kiện này được kiểm tra từ đặc tả trong phần kiểm thử đơn vị (`UT_UC1.29_06`, `UT_UC1.29_07`, phát hiện `BUG_UC1.29_01`, `BUG_UC1.29_02`).

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.31: THÊM MỚI HỒ SƠ NHÂN SỰ

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `createEmployee(data)` – tạo hồ sơ nhân sự mới. Điểm cuối API tham chiếu: `POST /api/employees`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function createEmployee(data) {
  if (!data.nationalId || data.nationalId.length !== 12)           // 1
    throw new Error("Số CCCD/CMND không hợp lệ");                  // 2
  const dup = await db.findByNationalId(data.nationalId);          // 3
  if (dup)                                                         // 4
    throw new Error("Số CCCD/CMND đã tồn tại");                    // 5
  if (data.orgUnitId) {                                            // 6
    const unit = await db.findOrgUnit(data.orgUnitId);             // 7
    if (!unit)                                                     // 8
      throw new Error("Đơn vị không tồn tại");                     // 9
  }
  const staffCode = await db.nextStaffCode();                      // 10
  const emp = await db.insertEmployee({ ...data, staffCode, workStatus: "pending" }); // 11
  return emp;                                                      // 12
}
```

*Dữ liệu gốc `B`:* `fullName: "Lê Hoàng Long"`, `dob: "1985-05-15"`, `gender: "NAM"`, `email: "long.lh@tlu.edu.vn"`, `phone: "0987650001"`. Tiền đề của hàm `createEmployee`: CCCD `034088034567` đã thuộc hồ sơ CB2025103 Lê Văn Cường; Khoa CNTT tồn tại; năm 2026 đã có 14 hồ sơ, CSDL được khôi phục trước mỗi ca nên mã sinh cho hồ sơ mới là `CB2026015`.

*Đối chiếu mã nguồn với đặc tả (`RB1–RB6` và `X1–X12`):*
- `RB1`, `RB3`, `RB6` *(nút "Hủy", ẩn/hiện trường Người nước ngoài, luồng nhập Excel `X12`)*: xử lý trên giao diện / luồng nhập tệp riêng trước hoặc tách khỏi hàm `createEmployee(data)`.
- `RB2` *(câu 1–2 – kiểm tra CCCD `X4(2)`)*: hàm rút gọn chỉ kiểm tra `!data.nationalId || data.nationalId.length !== 12` (`1–2`); việc kiểm tra `X4(1)` (chỉ gồm chữ số) và các trường biểu mẫu còn lại (`X1–X3`, `X5–X10`) chưa nằm trong thân hàm rút gọn (được kiểm tra ở Kiểm thử đơn vị, Hộp đen và Tự động).
- `RB4` *(câu 3–5 – `X4(3)` ↔ CSDL)*: chỉ sau bước kiểm tra định dạng CCCD mới gọi `db.findByNationalId` để kiểm tra trùng CCCD (`3–5`).
- `X11` *(câu 6–9 – Đơn vị công tác)*: nếu có `data.orgUnitId` (`6`), gọi `db.findOrgUnit` (`7`) và báo lỗi nếu đơn vị không tồn tại (`8–9`).
- `RB5` *(câu 10–12 – sinh mã và gán trạng thái mặc định)*: sinh `staffCode` (`10`), lưu hồ sơ với `workStatus: "pending"` (`11`) và trả về `emp` (`12`).

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: CCCD không hợp lệ"| n2[2]
    n1 -->|"S: CCCD đủ 12 số"| n3[3]
    n3 --> n4{4}
    n4 -->|"Đ: trùng CCCD"| n5[5]
    n4 -->|"S: CCCD mới"| n6{6}
    n6 -->|"Đ: có chọn đơn vị"| n7[7]
    n6 -->|"S: không chọn đơn vị"| n1012["10,11,12"]
    n7 --> n8{8}
    n8 -->|"Đ: đơn vị không tồn tại"| n9[9]
    n8 -->|"S: đơn vị tồn tại"| n1012
    n2 --> E(((end)))
    n5 --> E
    n9 --> E
    n1012 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* ba lệnh `throw` (câu 2, 5, 9) và lệnh `return` (câu 12) nằm trên bốn nhánh khác nhau nên cần 4 đường. WB_UC1.31_01 đi đường thành công có chọn đơn vị (1 S, 4 S, 6 Đ, 8 S) để phủ cả câu 7; mỗi ca lỗi giữ các điểm đứng trước ở nhánh Sai và cho điểm ngay trước lệnh `throw` nhận Đúng (thiếu CCCD, CCCD trùng, đơn vị không tồn tại). Đầu ra mong đợi là thông báo của lệnh `throw` hoặc hồ sơ được `return`.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.31_01 | start → 1 → 3 → 4 → 6 → 7 → 8 → 10 → 11 → 12 → end | `{ ...B, nationalId: "001085012399", orgUnitId: <id Khoa CNTT> }` (CCCD chưa có) | Tạo thành công, `staffCode = "CB2026015"`, `workStatus = "pending"`, thuộc Khoa CNTT | Đúng như mong đợi |
| WB_UC1.31_02 | start → 1 → 2 → end | `{ ...B }` (không nhập `nationalId`) | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_04 | start → 1 → 3 → 4 → 5 → end | `{ ...B, nationalId: "034088034567" }` (CCCD của CB2025103, đã có trong CSDL) | Lỗi "Số CCCD/CMND đã tồn tại" | Đúng như mong đợi |
| WB_UC1.31_06 | start → 1 → 3 → 4 → 6 → 7 → 8 → 9 → end | `{ ...B, nationalId: "001085012401", orgUnitId: "00000000-0000-4000-8000-000000000000" }` | Lỗi "Đơn vị không tồn tại" | Đúng như mong đợi |

*Đối chiếu C1:* `WB_UC1.31_01` phủ các câu 1, 3, 4, 6, 7, 8, 10, 11, 12; ba ca `WB_UC1.31_02`, `WB_UC1.31_04`, `WB_UC1.31_06` lần lượt bổ sung các câu 2, 5, 9. Hợp các tập này phủ đủ 12 câu được đánh số ở mục a.

*Kết luận C1:* bộ ca **{WB_UC1.31_01, WB_UC1.31_02, WB_UC1.31_04, WB_UC1.31_06}** (4 ca) phủ **12/12 câu lệnh** của đoạn mã được phân tích.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca gốc WB_UC1.31_01 đi nhánh Sai ở 1, 4, 8 và Đúng ở 6; mỗi ca còn lại lật đúng một điểm quyết định: 1 (WB_UC1.31_02), 4 (WB_UC1.31_04), 6 (WB_UC1.31_05 – không chọn đơn vị), 8 (WB_UC1.31_06).

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 1 | `!data.nationalId \|\| data.nationalId.length !== 12` | WB_UC1.31_02 | WB_UC1.31_01, 04, 05, 06 |
| 4 | `dup` | WB_UC1.31_04 | WB_UC1.31_01, 05, 06 |
| 6 | `data.orgUnitId` | WB_UC1.31_01, 06 | WB_UC1.31_05 |
| 8 | `!unit` | WB_UC1.31_06 | WB_UC1.31_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.31_01 | start → 1 → 3 → 4 → 6 → 7 → 8 → 10 → 11 → 12 → end | `{ ...B, nationalId: "001085012399", orgUnitId: <id Khoa CNTT> }` | Tạo thành công, `staffCode = "CB2026015"`, thuộc Khoa CNTT | Đúng như mong đợi |
| WB_UC1.31_02 | start → 1 → 2 → end | `{ ...B }` (không nhập `nationalId`) | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_04 | start → 1 → 3 → 4 → 5 → end | `{ ...B, nationalId: "034088034567" }` (CCCD đã có) | Lỗi "Số CCCD/CMND đã tồn tại" | Đúng như mong đợi |
| WB_UC1.31_05 | start → 1 → 3 → 4 → 6 → 10 → 11 → 12 → end | `{ ...B, nationalId: "001085012400" }` (không chọn đơn vị) | Tạo thành công, `staffCode = "CB2026015"`, `workStatus = "pending"`, chưa có đơn vị | Đúng như mong đợi |
| WB_UC1.31_06 | start → 1 → 3 → 4 → 6 → 7 → 8 → 9 → end | `{ ...B, nationalId: "001085012401", orgUnitId: "00000000-0000-4000-8000-000000000000" }` | Lỗi "Đơn vị không tồn tại" | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

*Kết luận C2:* bộ ca **{WB_UC1.31_01, WB_UC1.31_02, WB_UC1.31_04, WB_UC1.31_05, WB_UC1.31_06}** (5 ca) đạt C2 = 100%.

*Độ phức tạp cyclomatic* (trên đồ thị mục b): N = 12 đỉnh (start, 1, 2, 3, 4, 5, 6, 7, 8, 9, "10,11,12", end), E = 15 cạnh → **V(G) = E − N + 2 = 15 − 12 + 2 = 5**; đối chiếu: 4 điểm quyết định (1, 4, 6, 8) + 1 = 5.

*Các đường cơ sở:*

| Đường cơ sở | Đường đi | Cạnh mới | Ca |
|---|---|---|---|
| B1 | start → 1 → 3 → 4 → 6 → 7 → 8 → 10 → 11 → 12 → end | start→1, 1→3, 3→4, 4→6, 6→7, 7→8, 8→"10,11,12", "10,11,12"→end | WB_UC1.31_01 |
| B2 | start → 1 → 2 → end | 1→2, 2→end | WB_UC1.31_02 |
| B3 | start → 1 → 3 → 4 → 5 → end | 4→5, 5→end | WB_UC1.31_04 |
| B4 | start → 1 → 3 → 4 → 6 → 10 → 11 → 12 → end | 6→"10,11,12" | WB_UC1.31_05 |
| B5 | start → 1 → 3 → 4 → 6 → 7 → 8 → 9 → end | 8→9, 9→end | WB_UC1.31_06 |

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 1 tách thành **1a** `!data.nationalId` và **1b** `data.nationalId.length !== 12`; với `||`, 1a Đúng thì sang câu 2 luôn, không xét 1b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1a{"1a: !nationalId"}
    n1a -->|Đ| n2[2]
    n1a -->|S| n1b{"1b: độ dài ≠ 12"}
    n1b -->|Đ| n2
    n1b -->|S| n3[3]
    n3 --> n4{4}
    n4 -->|Đ| n5[5]
    n4 -->|S| n6{6}
    n6 -->|Đ| n7[7]
    n6 -->|S| n1012["10,11,12"]
    n7 --> n8{8}
    n8 -->|Đ| n9[9]
    n8 -->|S| n1012
    n2 --> E(((end)))
    n5 --> E
    n9 --> E
    n1012 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* với `||`, 1b chỉ được xét khi 1a Sai; WB_UC1.31_02 (không nhập CCCD) cho 1a Đúng nên không xét 1b, vì vậy cần thêm WB_UC1.31_03 có nhập CCCD nhưng chỉ 11 chữ số để 1b Đúng.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 1a | `!data.nationalId` | WB_UC1.31_02 | WB_UC1.31_01, 03, 04, 05, 06 |
| 1b | `data.nationalId.length !== 12` | WB_UC1.31_03 | WB_UC1.31_01, 04, 05, 06 |
| 4 | `dup` | WB_UC1.31_04 | WB_UC1.31_01, 05, 06 |
| 6 | `data.orgUnitId` | WB_UC1.31_01, 06 | WB_UC1.31_05 |
| 8 | `!unit` | WB_UC1.31_06 | WB_UC1.31_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.31_01 | start → 1a → 1b → 3 → 4 → 6 → 7 → 8 → 10 → 11 → 12 → end | `{ ...B, nationalId: "001085012399", orgUnitId: <id Khoa CNTT> }` | Tạo thành công, `staffCode = "CB2026015"` | Đúng như mong đợi |
| WB_UC1.31_02 | start → 1a → 2 → end | `{ ...B }` (không nhập `nationalId`) | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_03 | start → 1a → 1b → 2 → end | `{ ...B, nationalId: "00108501239" }` (11 chữ số) | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_04 | start → 1a → 1b → 3 → 4 → 5 → end | `{ ...B, nationalId: "034088034567" }` (CCCD đã có) | Lỗi "Số CCCD/CMND đã tồn tại" | Đúng như mong đợi |
| WB_UC1.31_05 | start → 1a → 1b → 3 → 4 → 6 → 10 → 11 → 12 → end | `{ ...B, nationalId: "001085012400" }` (không chọn đơn vị) | Tạo thành công, `staffCode = "CB2026015"`, chưa có đơn vị | Đúng như mong đợi |
| WB_UC1.31_06 | start → 1a → 1b → 3 → 4 → 6 → 7 → 8 → 9 → end | `{ ...B, nationalId: "001085012401", orgUnitId: "00000000-0000-4000-8000-000000000000" }` | Lỗi "Đơn vị không tồn tại" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (1a, 1b, 4, 6, 8 đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.31_01, WB_UC1.31_02, WB_UC1.31_03, WB_UC1.31_04, WB_UC1.31_05, WB_UC1.31_06}** (6 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của tham số `data`; đỉnh `if` là đỉnh `Null`, biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 3, 6, 10 (`throw`) và 13 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `data` – def tham số |
| 2 | `if (!data.nationalId \|\| data.nationalId.length !== 12)` (câu 1) |
| 3 | `throw new Error("Số CCCD/CMND không hợp lệ")` (câu 2) |
| 4 | `const dup = await db.findByNationalId(data.nationalId)` (câu 3) |
| 5 | `if (dup)` (câu 4) |
| 6 | `throw new Error("Số CCCD/CMND đã tồn tại")` (câu 5) |
| 7 | `if (data.orgUnitId)` (câu 6) |
| 8 | `const unit = await db.findOrgUnit(data.orgUnitId)` (câu 7) |
| 9 | `if (!unit)` (câu 8) |
| 10 | `throw new Error("Đơn vị không tồn tại")` (câu 9) |
| 11 | `const staffCode = await db.nextStaffCode()` (câu 10) |
| 12 | `const emp = await db.insertEmployee({ ...data, staffCode, workStatus: "pending" })` (câu 11) |
| 13 | `return emp` (câu 12) |

```mermaid
flowchart TD
    n1["1: data"] --> n2{"2: Null"}
    n2 -->|"!nationalId OR length ≠ 12"| n3(["3: throw"])
    n2 -->|"~(!nationalId OR length ≠ 12)"| n4["4: dup = findByNationalId(data.nationalId)"]
    n4 --> n5{"5: Null"}
    n5 -->|"dup"| n6(["6: throw"])
    n5 -->|"~dup"| n7{"7: Null"}
    n7 -->|"data.orgUnitId"| n8["8: unit = findOrgUnit(data.orgUnitId)"]
    n7 -->|"~data.orgUnitId"| n11["11: staffCode = nextStaffCode()"]
    n8 --> n9{"9: Null"}
    n9 -->|"!unit"| n10(["10: throw"])
    n9 -->|"~(!unit)"| n11
    n11 --> n12["12: emp = insertEmployee({...data, staffCode, …})"]
    n12 --> n13(["13: return emp"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {data} | {} |
| 2 | {} | {} |
| 3 | {} | {} |
| 4 | {dup} | {data} |
| 5 | {} | {} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {unit} | {data} |
| 9 | {} | {} |
| 10 | {} | {} |
| 11 | {staffCode} | {} |
| 12 | {emp} | {data, staffCode} |
| 13 | {} | {emp} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `4→5`, `8→9`, `11→12`, `12→13` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (2, 3) | `!data.nationalId \|\| data.nationalId.length !== 12` | {data} |
| (2, 4) | `~(!data.nationalId \|\| data.nationalId.length !== 12)` | {data} |
| (5, 6) | `dup` | {dup} |
| (5, 7) | `~dup` | {dup} |
| (7, 8) | `data.orgUnitId` | {data} |
| (7, 11) | `~data.orgUnitId` | {data} |
| (9, 10) | `!unit` | {unit} |
| (9, 11) | `~(!unit)` | {unit} |

*Các biến:* hàm có **5 biến** – `data` (tham số), `dup`, `unit`, `staffCode`, `emp` (biến cục bộ), mỗi biến có đúng một def.

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | data | 1 | c-use đỉnh 4 | 1-2-4 |
| 2 | data | 1 | c-use đỉnh 8 | 1-2-4-5-7-8 |
| 3 | data | 1 | c-use đỉnh 12 | 1-2-4-5-7-11-12; 1-2-4-5-7-8-9-11-12 |
| 4 | data | 1 | p-use cạnh (2, 3) | 1-2-3 |
| 5 | data | 1 | p-use cạnh (2, 4) | 1-2-4 |
| 6 | data | 1 | p-use cạnh (7, 8) | 1-2-4-5-7-8 |
| 7 | data | 1 | p-use cạnh (7, 11) | 1-2-4-5-7-11 |
| 8 | dup | 4 | p-use cạnh (5, 6) | 4-5-6 |
| 9 | dup | 4 | p-use cạnh (5, 7) | 4-5-7 |
| 10 | unit | 8 | p-use cạnh (9, 10) | 8-9-10 |
| 11 | unit | 8 | p-use cạnh (9, 11) | 8-9-11 |
| 12 | staffCode | 11 | c-use đỉnh 12 | 11-12 |
| 13 | emp | 12 | c-use đỉnh 13 | 12-13 |

Không biến nào bị gán lại sau khi gán lần đầu và hàm không có vòng lặp, nên mọi đường trong bảng đều là def-clear; không có bất thường dòng dữ liệu (biến nào cũng được gán trước khi dùng và được dùng sau khi gán).

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-4-5-7-8-9-11-12-13 (CCCD hợp lệ, chưa có, chọn đơn vị có thật)
- **P2** = 1-2-3 (CCCD thiếu hoặc sai độ dài)
- **P3** = 1-2-4-5-6 (CCCD đã có)
- **P4** = 1-2-4-5-7-11-12-13 (không chọn đơn vị)
- **P5** = 1-2-4-5-7-8-9-10 (đơn vị không tồn tại)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `data` | {P1}: P1 chứa 1-2-4 (def tại 1 → c-use tại 4) | {P1}: P1 chứa 1-2-4, 1-2-4-5-7-8, 1-2-4-5-7-8-9-11-12 → tới cả 3 c-use | {P1, P2, P4}: (2, 3) chỉ ở P2; (2, 4), (7, 8) ở P1; (7, 11) chỉ ở P4 | {P1, P2, P4}: P4 phủ thêm 1-2-4-5-7-11-12 và 1-2-4-5-7-11 |
| `dup` | {P1}: `P1` đi qua `4-5-7`. | không áp dụng – `dup` chỉ kiểm tra ở `if` (không có `c-use`) | {P1, P3}: `4-5-7` (`~dup`) ở `P1`, `4-5-6` (`dup`) ở `P3`. | {P1, P3}: có đúng 2 `du-path` đơn `4-5-6` và `4-5-7`. |
| `unit` | {P1}: `P1` đi qua `8-9-11`. | không áp dụng – `unit` chỉ kiểm tra ở `if` (không có `c-use`) | {P1, P5}: `8-9-11` (`unit`) ở `P1`, `8-9-10` (`!unit`) ở `P5`. | {P1, P5}: có đúng 2 `du-path` đơn `8-9-10` và `8-9-11`. |
| `staffCode` | {P1}: `P1` đi qua `11-12`. | {P1}: `P1` tới `c-use` duy nhất ở đỉnh `12`. | không áp dụng – không có `p-use` | {P1}: chỉ có 1 `du-path` đơn `11-12`. |
| `emp` | {P1}: `P1` đi qua `12-13`. | {P1}: `P1` tới `c-use` duy nhất ở đỉnh `13`. | không áp dụng – không có `p-use` | {P1}: chỉ có 1 `du-path` đơn `12-13`. |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `~(!nationalId ∨ length ≠ 12)` ∧ `~dup` ∧ `data.orgUnitId` ∧ `~(!unit)` | `nationalId` 12 ký tự chưa có (`001085012399`), `orgUnitId` = Khoa CNTT |
| P2 | `!nationalId ∨ length ≠ 12` | không có `nationalId` |
| P3 | `~(!nationalId ∨ length ≠ 12)` ∧ `dup` | `nationalId` = "034088034567" đã có (CB2025103) |
| P4 | `~(!nationalId ∨ length ≠ 12)` ∧ `~dup` ∧ `~data.orgUnitId` | `nationalId` = "001085012400" chưa có, không có `orgUnitId` |
| P5 | `~(!nationalId ∨ length ≠ 12)` ∧ `~dup` ∧ `data.orgUnitId` ∧ `!unit` | `nationalId` = "001085012401", `orgUnitId` = "00000000-0000-4000-8000-000000000000" |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.31_01 | P1 | `{ ...B, nationalId: "001085012399", orgUnitId: <id Khoa CNTT> }` | Tạo thành công, `staffCode = "CB2026015"`, `workStatus = "pending"` | Đúng như mong đợi | All-defs của cả 5 biến; All-c-uses của `data`, `staffCode`, `emp` |
| DF_UC1.31_02 | P2 | `{ ...B }` (không có `nationalId`) | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi | All-p-uses của `data` (cạnh (2, 3)) |
| DF_UC1.31_03 | P3 | `{ ...B, nationalId: "034088034567" }` (CCCD đã có) | Lỗi "Số CCCD/CMND đã tồn tại" | Đúng như mong đợi | All-p-uses của `dup` (cạnh (5, 6)) |
| DF_UC1.31_04 | P4 | `{ ...B, nationalId: "001085012400" }` | Tạo thành công, `staffCode = "CB2026015"`, chưa có đơn vị | Đúng như mong đợi | All-p-uses của `data` (cạnh (7, 11)); du-path 1-2-4-5-7-11-12 của `data` |
| DF_UC1.31_05 | P5 | `{ ...B, nationalId: "001085012401", orgUnitId: "00000000-0000-4000-8000-000000000000" }` | Lỗi "Đơn vị không tồn tại" | Đúng như mong đợi | All-p-uses của `unit` (cạnh (9, 10)) |

*Kết luận dòng dữ liệu:* bộ 5 ca **{DF_UC1.31_01 … DF_UC1.31_05}** (trùng WB_UC1.31_01, 02, 04, 05, 06) đạt **All-du-paths** cho cả 5 biến `data`, `dup`, `unit`, `staffCode`, `emp`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs. Ca WB_UC1.31_03 (CCCD 11 chữ số) đi cùng đường P2 nên không cần cho dòng dữ liệu; nó chỉ cần cho C3.

*Ghi chú đối chiếu đặc tả:* hàm `createEmployee` rút gọn mới kiểm tra độ dài CCCD (`nationalId.length !== 12`), chưa kiểm tra CCCD chỉ gồm chữ số (`X4`), định dạng Họ tên (`X1`) và định dạng Email (`X5`); các điều kiện này được bổ sung từ đặc tả trong phần kiểm thử đơn vị (`UT_UC1.31_07…09`, phát hiện `BUG_UC1.31_01…03`).

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.33: ĐÁNH DẤU THÔI VIỆC NHÂN SỰ

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `terminateEmployee(id, data)` – đánh dấu một nhân sự thôi việc. Điểm cuối API tham chiếu: `POST /api/employees/:id/terminate`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function terminateEmployee(id, data) {
  const emp = await db.findEmployee(id);                           // 1
  if (!emp)                                                        // 2
    throw new Error("Không tìm thấy hồ sơ nhân sự");               // 3
  if (emp.workStatus === "terminated")                             // 4
    throw new Error("Nhân sự này đã được đánh dấu thôi việc trước đó."); // 5
  if (emp.isManager)                                               // 6
    throw new Error("Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."); // 7
  if (emp.contractStatus === "valid" && !data.contractLiquidationReason) // 8
    throw new Error("Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."); // 9
  await db.updateEmployee(id, { workStatus: "terminated", terminatedOn: data.terminatedOn }); // 10
  await db.expireContracts(id);                                    // 11
  return { message: "Đánh dấu thôi việc thành công" };             // 12
}
```

*Tiền đề của hàm `terminateEmployee`:* dữ liệu nhân sự dùng để tạo các trạng thái cần kiểm tra – CB2025107 "Lê Hoàng Long" (đang công tác, HĐ "Còn hiệu lực", không chức vụ), CB2025104 "Phạm Thị Dung" (đang chờ xét, chưa có HĐ), CB2025105 "Nguyễn Thị Hoa" (đã thôi việc), CB2025101 "Nguyễn Văn An" (Trưởng khoa).

*Đối chiếu mã nguồn với đặc tả (`RB1–RB5` và `X1–X5`):*
- `RB1` *(câu 1–5 – kiểm tra hồ sơ tồn tại và trạng thái `X1(1)`)*: truy vấn `db.findEmployee(id)` (`1`), chặn nếu không tồn tại (`2–3`) hoặc đã `"terminated"` (`4–5`).
- `RB2`, `RB4` *(câu 6–9 – thứ tự kiểm tra chức vụ `X1(2)` và lý do thanh lý `X5` khi `X2 = "valid"`)*: kiểm tra `emp.isManager` (`6–7`) rồi kiểm tra `emp.contractStatus === "valid" && !data.contractLiquidationReason` (`8–9`). Các bước kiểm tra Ngày thôi việc `X3`, Lý do thôi việc `X4`, độ dài `X5` và nút "Hủy" (`RB3`) thực hiện ở biểu mẫu trước khi gọi hàm.
- `RB5` *(câu 10–12 – cập nhật trạng thái và hợp đồng)*: cập nhật `{ workStatus: "terminated", terminatedOn }` (`10`), gọi `db.expireContracts(id)` (`11`) và trả thông báo thành công (`12`) *(mã rút gọn chưa lưu `reason`, `contractLiquidationReason` và gọi `expireContracts` không kiểm tra trạng thái HĐ)*.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: không tìm thấy"| n3[3]
    n2 -->|"S: tìm thấy"| n4{4}
    n4 -->|"Đ: đã thôi việc"| n5[5]
    n4 -->|"S: chưa thôi việc"| n6{6}
    n6 -->|"Đ: đang giữ chức vụ"| n7[7]
    n6 -->|"S: không giữ chức vụ"| n8{8}
    n8 -->|"Đ: HĐ còn hiệu lực, thiếu lý do thanh lý"| n9[9]
    n8 -->|"S: ngược lại"| n1012["10,11,12"]
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n1012 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* bốn lệnh `throw` (câu 3, 5, 7, 9) và lệnh `return` (câu 12) nằm trên năm nhánh khác nhau nên cần 5 đường. WB_UC1.33_01 đi đường thành công (2, 4, 6, 8 đều Sai); mỗi ca lỗi giữ các điểm đứng trước ở nhánh Sai và cho điểm ngay trước lệnh `throw` nhận Đúng (không tìm thấy, đã thôi việc, đang giữ chức vụ, HĐ còn hiệu lực mà thiếu lý do thanh lý). Đầu ra mong đợi là thông báo `throw` hoặc giá trị `return` ở cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.33_01 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 12 → end | `id` = Lê Hoàng Long; data = `{ terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "Thỏa thuận chấm dứt HĐ trước hạn" }` | "Đánh dấu thôi việc thành công"; `workStatus = "terminated"`, HĐ chuyển "expired" | Đúng như mong đợi |
| WB_UC1.33_03 | start → 1 → 2 → 3 → end | `id` = "00000000-0000-4000-8000-000000000000" | Lỗi "Không tìm thấy hồ sơ nhân sự" | Đúng như mong đợi |
| WB_UC1.33_04 | start → 1 → 2 → 4 → 5 → end | `id` = Nguyễn Thị Hoa (đã thôi việc); data = `{ terminatedOn: "2026-09-30", reason: "Nghỉ việc" }` | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." | Đúng như mong đợi |
| WB_UC1.33_05 | start → 1 → 2 → 4 → 6 → 7 → end | `id` = Nguyễn Văn An (Trưởng khoa); data = `{ terminatedOn: "2026-09-30", reason: "Nghỉ hưu" }` | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đúng như mong đợi |
| WB_UC1.33_06 | start → 1 → 2 → 4 → 6 → 8 → 9 → end | `id` = Lê Hoàng Long; data = `{ terminatedOn: "2026-09-30", reason: "Định cư nước ngoài" }` (không có lý do thanh lý) | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." | Đúng như mong đợi |

**Độ bao phủ C1 = 12/12 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.33_01, WB_UC1.33_03, WB_UC1.33_04, WB_UC1.33_05, WB_UC1.33_06}** (5 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca gốc WB_UC1.33_01 đi nhánh Sai ở cả 4 điểm quyết định; mỗi ca còn lại lật đúng một điểm sang Đúng: 2 (WB_UC1.33_03), 4 (WB_UC1.33_04), 6 (WB_UC1.33_05), 8 (WB_UC1.33_06).

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!emp` | WB_UC1.33_03 | WB_UC1.33_01, 04, 05, 06 |
| 4 | `emp.workStatus === "terminated"` | WB_UC1.33_04 | WB_UC1.33_01, 05, 06 |
| 6 | `emp.isManager` | WB_UC1.33_05 | WB_UC1.33_01, 06 |
| 8 | `emp.contractStatus === "valid" && !data.contractLiquidationReason` | WB_UC1.33_06 | WB_UC1.33_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.33_01 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 12 → end | `id` = Lê Hoàng Long; data có `terminatedOn`, `reason`, `contractLiquidationReason` | "Đánh dấu thôi việc thành công"; HĐ chuyển "expired" | Đúng như mong đợi |
| WB_UC1.33_03 | start → 1 → 2 → 3 → end | `id` = "00000000-0000-4000-8000-000000000000" | Lỗi "Không tìm thấy hồ sơ nhân sự" | Đúng như mong đợi |
| WB_UC1.33_04 | start → 1 → 2 → 4 → 5 → end | `id` = Nguyễn Thị Hoa (đã thôi việc) | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." | Đúng như mong đợi |
| WB_UC1.33_05 | start → 1 → 2 → 4 → 6 → 7 → end | `id` = Nguyễn Văn An (Trưởng khoa) | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đúng như mong đợi |
| WB_UC1.33_06 | start → 1 → 2 → 4 → 6 → 8 → 9 → end | `id` = Lê Hoàng Long; data không có `contractLiquidationReason` | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

*Kết luận C2:* bộ ca **{WB_UC1.33_01, WB_UC1.33_03, WB_UC1.33_04, WB_UC1.33_05, WB_UC1.33_06}** (5 ca) đạt C2 = 100%.

*Độ phức tạp cyclomatic* (trên đồ thị mục b): N = 12 đỉnh (start, 1, 2, 3, 4, 5, 6, 7, 8, 9, "10,11,12", end), E = 15 cạnh → **V(G) = E − N + 2 = 15 − 12 + 2 = 5**; đối chiếu: 4 điểm quyết định (2, 4, 6, 8) + 1 = 5.

*Các đường cơ sở:*

| Đường cơ sở | Đường đi | Cạnh mới | Ca |
|---|---|---|---|
| B1 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 12 → end | start→1, 1→2, 2→4, 4→6, 6→8, 8→"10,11,12", "10,11,12"→end | WB_UC1.33_01 |
| B2 | start → 1 → 2 → 3 → end | 2→3, 3→end | WB_UC1.33_03 |
| B3 | start → 1 → 2 → 4 → 5 → end | 4→5, 5→end | WB_UC1.33_04 |
| B4 | start → 1 → 2 → 4 → 6 → 7 → end | 6→7, 7→end | WB_UC1.33_05 |
| B5 | start → 1 → 2 → 4 → 6 → 8 → 9 → end | 8→9, 9→end | WB_UC1.33_06 |

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 8 tách thành **8a** `emp.contractStatus === "valid"` và **8b** `!data.contractLiquidationReason`; với `&&`, 8a Sai thì sang câu 10 luôn, không xét 8b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|Đ| n3[3]
    n2 -->|S| n4{4}
    n4 -->|Đ| n5[5]
    n4 -->|S| n6{6}
    n6 -->|Đ| n7[7]
    n6 -->|S| n8a{"8a: HĐ = valid"}
    n8a -->|Đ| n8b{"8b: !lý do thanh lý"}
    n8a -->|S| n1012["10,11,12"]
    n8b -->|Đ| n9[9]
    n8b -->|S| n1012
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n1012 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* với `&&`, 8b chỉ được xét khi 8a Đúng; WB_UC1.33_01 và WB_UC1.33_06 đều có HĐ còn hiệu lực (8a Đúng) nên 8a chưa nhận Sai, vì vậy cần thêm WB_UC1.33_02 cho nhân sự chưa có HĐ (8a Sai, không xét 8b).

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2 | `!emp` | WB_UC1.33_03 | WB_UC1.33_01, 02, 04, 05, 06 |
| 4 | `emp.workStatus === "terminated"` | WB_UC1.33_04 | WB_UC1.33_01, 02, 05, 06 |
| 6 | `emp.isManager` | WB_UC1.33_05 | WB_UC1.33_01, 02, 06 |
| 8a | `emp.contractStatus === "valid"` | WB_UC1.33_01, 06 | WB_UC1.33_02 |
| 8b | `!data.contractLiquidationReason` | WB_UC1.33_06 | WB_UC1.33_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.33_01 | start → 1 → 2 → 4 → 6 → 8a → 8b → 10 → 11 → 12 → end | `id` = Lê Hoàng Long; data có `contractLiquidationReason` | "Đánh dấu thôi việc thành công" | Đúng như mong đợi |
| WB_UC1.33_02 | start → 1 → 2 → 4 → 6 → 8a → 10 → 11 → 12 → end | `id` = Phạm Thị Dung (`contractStatus = "none"`); data = `{ terminatedOn: "2026-09-30", reason: "Không nhận việc" }` (không có lý do thanh lý) | "Đánh dấu thôi việc thành công"; không đòi lý do thanh lý | Đúng như mong đợi |
| WB_UC1.33_03 | start → 1 → 2 → 3 → end | `id` = "00000000-0000-4000-8000-000000000000" | Lỗi "Không tìm thấy hồ sơ nhân sự" | Đúng như mong đợi |
| WB_UC1.33_04 | start → 1 → 2 → 4 → 5 → end | `id` = Nguyễn Thị Hoa (đã thôi việc) | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." | Đúng như mong đợi |
| WB_UC1.33_05 | start → 1 → 2 → 4 → 6 → 7 → end | `id` = Nguyễn Văn An (Trưởng khoa) | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đúng như mong đợi |
| WB_UC1.33_06 | start → 1 → 2 → 4 → 6 → 8a → 8b → 9 → end | `id` = Lê Hoàng Long; data không có `contractLiquidationReason` | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."; nhân sự vẫn đang công tác | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (2, 4, 6, 8a, 8b đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.33_01, WB_UC1.33_02, WB_UC1.33_03, WB_UC1.33_04, WB_UC1.33_05, WB_UC1.33_06}** (6 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `id`, `data`; đỉnh `if` là đỉnh `Null`, biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 4, 6, 8, 10 (`throw`) và 13 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `id`, `data` – def tham số |
| 2 | `const emp = await db.findEmployee(id)` (câu 1) |
| 3 | `if (!emp)` (câu 2) |
| 4 | `throw new Error("Không tìm thấy hồ sơ nhân sự")` (câu 3) |
| 5 | `if (emp.workStatus === "terminated")` (câu 4) |
| 6 | `throw new Error("Nhân sự này đã được đánh dấu thôi việc trước đó.")` (câu 5) |
| 7 | `if (emp.isManager)` (câu 6) |
| 8 | `throw new Error("Vui lòng bãi nhiệm chức vụ …")` (câu 7) |
| 9 | `if (emp.contractStatus === "valid" && !data.contractLiquidationReason)` (câu 8) |
| 10 | `throw new Error("Nhân sự này vẫn còn hợp đồng …")` (câu 9) |
| 11 | `await db.updateEmployee(id, { workStatus: "terminated", terminatedOn: data.terminatedOn })` (câu 10) |
| 12 | `await db.expireContracts(id)` (câu 11) |
| 13 | `return { message: "Đánh dấu thôi việc thành công" }` (câu 12) |

```mermaid
flowchart TD
    n1["1: id, data"] --> n2["2: emp = findEmployee(id)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!emp"| n4(["4: throw"])
    n3 -->|"~(!emp)"| n5{"5: Null"}
    n5 -->|"workStatus = terminated"| n6(["6: throw"])
    n5 -->|"~(workStatus = terminated)"| n7{"7: Null"}
    n7 -->|"isManager"| n8(["8: throw"])
    n7 -->|"~isManager"| n9{"9: Null"}
    n9 -->|"contract = valid AND !reason"| n10(["10: throw"])
    n9 -->|"~(contract = valid AND !reason)"| n11["11: updateEmployee(id, … data.terminatedOn)"]
    n11 --> n12["12: expireContracts(id)"]
    n12 --> n13(["13: return"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {id, data} | {} |
| 2 | {emp} | {id} |
| 3 | {} | {} |
| 4 | {} | {} |
| 5 | {} | {} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {} | {} |
| 10 | {} | {} |
| 11 | {} | {id, data} |
| 12 | {} | {id} |
| 13 | {} | {} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `2→3`, `11→12`, `12→13` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (3, 4) | `!emp` | {emp} |
| (3, 5) | `~(!emp)` | {emp} |
| (5, 6) | `emp.workStatus === "terminated"` | {emp} |
| (5, 7) | `~(emp.workStatus === "terminated")` | {emp} |
| (7, 8) | `emp.isManager` | {emp} |
| (7, 9) | `~emp.isManager` | {emp} |
| (9, 10) | `emp.contractStatus === "valid" && !data.contractLiquidationReason` | {emp, data} |
| (9, 11) | `~(emp.contractStatus === "valid" && !data.contractLiquidationReason)` | {emp, data} |

*Các biến:* hàm có **3 biến** – `id`, `data` (tham số), `emp` (biến cục bộ), mỗi biến có đúng một def.

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | id | 1 | c-use đỉnh 2 | 1-2 |
| 2 | id | 1 | c-use đỉnh 11 | 1-2-3-5-7-9-11 |
| 3 | id | 1 | c-use đỉnh 12 | 1-2-3-5-7-9-11-12 |
| 4 | data | 1 | c-use đỉnh 11 | 1-2-3-5-7-9-11 |
| 5 | data | 1 | p-use cạnh (9, 10) | 1-2-3-5-7-9-10 |
| 6 | data | 1 | p-use cạnh (9, 11) | 1-2-3-5-7-9-11 |
| 7 | emp | 2 | p-use cạnh (3, 4) | 2-3-4 |
| 8 | emp | 2 | p-use cạnh (3, 5) | 2-3-5 |
| 9 | emp | 2 | p-use cạnh (5, 6) | 2-3-5-6 |
| 10 | emp | 2 | p-use cạnh (5, 7) | 2-3-5-7 |
| 11 | emp | 2 | p-use cạnh (7, 8) | 2-3-5-7-8 |
| 12 | emp | 2 | p-use cạnh (7, 9) | 2-3-5-7-9 |
| 13 | emp | 2 | p-use cạnh (9, 10) | 2-3-5-7-9-10 |
| 14 | emp | 2 | p-use cạnh (9, 11) | 2-3-5-7-9-11 |

Không biến nào bị gán lại và hàm không có vòng lặp, nên mọi đường trong bảng đều là def-clear; không có bất thường dòng dữ liệu. `emp` chỉ được dùng trong điều kiện (không có c-use); `data.terminatedOn` là c-use của `data` tại đỉnh 11.

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-5-7-9-11-12-13 (thôi việc thành công)
- **P2** = 1-2-3-4 (không tìm thấy hồ sơ)
- **P3** = 1-2-3-5-6 (đã thôi việc)
- **P4** = 1-2-3-5-7-8 (đang giữ chức vụ)
- **P5** = 1-2-3-5-7-9-10 (HĐ còn hiệu lực, thiếu lý do thanh lý)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `id` | {P1}: `P1` đi qua `1-2` (`def` tại `1` → `c-use` tại đỉnh `2`). | {P1}: `P1` đi thẳng tới cuối hàm nên chứa `1-2`, `1-2-3-5-7-9-11` và `1-2-3-5-7-9-11-12` tới cả 3 `c-use`. | không áp dụng – `id` không có `p-use` | {P1}: mỗi cặp `def–use` của `id` chỉ có 1 `du-path` duy nhất nằm trên `P1`. |
| `data` | {P1}: `P1` chứa `1-2-3-5-7-9-11`. | {P1}: `c-use` duy nhất ở đỉnh `11` nằm trên `P1`. | {P1, P5}: `(9, 11)` ở `P1`, `(9, 10)` chỉ ở `P5`. | {P1, P5}: phủ đủ `c-use` tại `11` và cả 2 nhánh `p-use` tại `9`. |
| `emp` | {P1}: `P1` chứa `2-3-5`. | không áp dụng – `emp` chỉ kiểm tra ở `if` (không có `c-use`) | {P1, P2, P3, P4, P5}: `(3, 4)` ở `P2`, `(5, 6)` ở `P3`, `(7, 8)` ở `P4`, `(9, 10)` ở `P5`, các cạnh Sai ở `P1`. | {P1, P2, P3, P4, P5}: mỗi cặp `def–use` của `emp` có 1 `du-path` duy nhất, trùng tập All-p-uses. |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `emp` ≠ ∅ ∧ `workStatus ≠ "terminated"` ∧ `~isManager` ∧ `~(contractStatus = "valid" ∧ !reason)` | `id` = Lê Hoàng Long (HĐ `valid`), có `contractLiquidationReason` |
| P2 | `!emp` | `id` không có trong CSDL |
| P3 | `emp` ≠ ∅ ∧ `workStatus = "terminated"` | `id` = Nguyễn Thị Hoa |
| P4 | `emp` ≠ ∅ ∧ `workStatus ≠ "terminated"` ∧ `isManager` | `id` = Nguyễn Văn An (Trưởng khoa) |
| P5 | `emp` ≠ ∅ ∧ `workStatus ≠ "terminated"` ∧ `~isManager` ∧ `contractStatus = "valid"` ∧ `!reason` | `id` = Lê Hoàng Long, không có `contractLiquidationReason` |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.33_01 | P1 | `id` = Lê Hoàng Long; data = `{ terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "Thỏa thuận chấm dứt HĐ trước hạn" }` | "Đánh dấu thôi việc thành công"; `updateEmployee`, `expireContracts` được gọi với `id` | Đúng như mong đợi | All-defs của cả 3 biến; All-c-uses của `id`, `data`; p-use (9, 11) |
| DF_UC1.33_02 | P2 | `id` = "00000000-0000-4000-8000-000000000000" | Lỗi "Không tìm thấy hồ sơ nhân sự" | Đúng như mong đợi | All-p-uses của `emp` (cạnh (3, 4)) |
| DF_UC1.33_03 | P3 | `id` = Nguyễn Thị Hoa | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." | Đúng như mong đợi | All-p-uses của `emp` (cạnh (5, 6)) |
| DF_UC1.33_04 | P4 | `id` = Nguyễn Văn An | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đúng như mong đợi | All-p-uses của `emp` (cạnh (7, 8)) |
| DF_UC1.33_05 | P5 | `id` = Lê Hoàng Long; data không có `contractLiquidationReason` | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." | Đúng như mong đợi | All-p-uses của `data`, `emp` (cạnh (9, 10)) |

*Kết luận dòng dữ liệu:* bộ 5 ca **{DF_UC1.33_01 … DF_UC1.33_05}** (trùng WB_UC1.33_01, 03, 04, 05, 06) đạt **All-du-paths** cho cả 3 biến `id`, `data`, `emp`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs. Ca WB_UC1.33_02 đi cùng đường P1 nên không cần cho dòng dữ liệu; nó chỉ cần cho C3 (8a Sai).

*Ghi chú đối chiếu đặc tả:* hàm `terminateEmployee` rút gọn ở câu 10 chỉ ghi `{ workStatus, terminatedOn }` (chưa lưu `reason`, `contractLiquidationReason`) và ở câu 11 luôn gọi `expireContracts(id)` bất kể `contractStatus`; các sai khác này được ghi nhận từ đặc tả trong phần kiểm thử đơn vị (`UT_UC1.33_01`, `UT_UC1.33_02`, phát hiện `BUG_UC1.33_01`, `BUG_UC1.33_02`).

---

**Tổng hợp kiểm thử hộp trắng – Ngô Quang Tùng (2351170631)**

| Use Case | Hàm | Số ca | C1 | C2 | C3 | Dòng dữ liệu |
|---|---|---|---|---|---|---|
| 1.29 Tìm kiếm hồ sơ nhân sự | `searchEmployees()` | 5 + 7 vòng lặp + 1 DF = 13 | 8/8 = 100% | 6/6 = 100% | 8/8 = 100% | V(G) = 4; 5 biến, 4 ca DF (3 trùng WB, 1 mới) – All-du-paths |
| 1.31 Thêm mới hồ sơ nhân sự | `createEmployee()` | 6 | 12/12 = 100% | 8/8 = 100% | 10/10 = 100% | V(G) = 5; 5 biến, 5 ca DF (trùng WB) – All-du-paths |
| 1.33 Đánh dấu thôi việc nhân sự | `terminateEmployee()` | 6 | 12/12 = 100% | 8/8 = 100% | 10/10 = 100% | V(G) = 5; 3 biến, 5 ca DF (trùng WB) – All-du-paths |
| **Tổng** | | **25** | | | | |
