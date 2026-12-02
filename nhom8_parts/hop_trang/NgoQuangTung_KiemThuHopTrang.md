**Ngô Quang Tùng – 2351170631**

**Phân hệ: Hồ sơ Nhân sự & Thôi việc**

**Kiểm thử hộp trắng (White-box testing)**

*Quy ước:* `db.xxx()` là hàm truy vấn CSDL và `cleanStr()`, `rawStr()`, `isValidFullName()`, `isValidDate()`, `isValidEmail()`, `isValidPhone()`, `isImageFile()`, `isPdfFile()`, `missingRequiredOtherField()`, `missingForeignField()`, `buildEmployeePayload()` là các hàm xử lý thuần trong `helpers.ts`; mỗi lời gọi là 1 câu lệnh (không ghép thân hàm được gọi vào đồ thị). Các trường chuỗi đầu vào từ biểu mẫu bỏ trống được truyền dạng `""` (cũng như thiếu thuộc tính/khoảng trắng hai đầu đều được chuẩn hóa qua `cleanStr` / `rawStr`); ngày biểu mẫu `dd/mm/yyyy` được chuẩn hóa sang ISO `yyyy-mm-dd` khi truyền vào hàm. Trong CFG, các câu lệnh tuần tự liền nhau được gộp thành một đỉnh và mọi `throw` / `return` nối về đỉnh `end`; số đỉnh N tính cả `start` và `end`. Trong DFG, mỗi câu lệnh là một đỉnh riêng (không gộp), đỉnh `1` là `def` của các tham số đầu vào, đỉnh `if` và điều kiện lặp là đỉnh `Null` (`def = {}`, `c-use = {}`), các đỉnh `throw` / `return` là đỉnh kết thúc, và các biến đối tượng / mảng (`data`, `emp`, `unit`, `employees`, `job`, `cert`) được xem như một biến đơn (tương tự tham số mảng trong lý thuyết).

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.29: TÌM KIẾM HỒ SƠ NHÂN SỰ

*Hàm được phân tích (mã đầy đủ theo đặc tả UC 1.29):* `searchEmployees(keyword, orgUnitId)` – chuẩn hóa khoảng trắng từ khóa, tìm hồ sơ theo họ tên (không phân biệt chữ hoa/thường) hoặc mã cán bộ (khớp chính xác) trong một đơn vị. Điểm cuối API tham chiếu: `GET /api/employees`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function searchEmployees(keyword, orgUnitId) {
  const kw = cleanStr(keyword);                                    // 1
  if (!kw)                                                         // 2
    throw new Error("Vui lòng nhập từ khóa tìm kiếm");             // 3
  const employees = await db.findEmployees(orgUnitId);             // 4
  const lowerKw = kw.toLowerCase();                                // 5
  const result = [];                                               // 6
  for (const emp of employees) {                                   // 7
    if (emp.fullName.toLowerCase().includes(lowerKw) || emp.staffCode === kw) // 8
      result.push(emp);                                            // 9
  }
  return { total: result.length, items: result };                  // 10
}
```

*Tiền đề của hàm `searchEmployees`:* Khoa CNTT có CB2025101 "Nguyễn Văn An", CB2025102 "Trần Minh Đức" (theo thứ tự này); Khoa Kinh tế có CB2025103 "Lê Văn Cường", CB2025104 "Phạm Thị Dung", CB2025105 "Nguyễn Thị Hoa"; Khoa Môi trường chưa có hồ sơ nào.

*Đối chiếu mã nguồn với đặc tả (`RB1–RB4` và `X1–X3`):*
- `RB1` *(câu 1–3 – kiểm tra rỗng `X1(1)`)*: chuẩn hóa `kw = cleanStr(keyword)` (`1`) và kiểm tra `!kw` (`2–3`); cả chuỗi rỗng lẫn chỉ khoảng trắng đều báo `"Vui lòng nhập từ khóa tìm kiếm"` trước khi gọi CSDL.
- `RB2` *(câu 4–9 – lọc theo đơn vị `X2` và so khớp `X1(2)`)*: gọi `db.findEmployees(orgUnitId)` (`4`), chuyển từ khóa sang chữ thường (`5`), lặp từng hồ sơ (`7–9`) giữ lại hồ sơ có `fullName` chứa `lowerKw` hoặc `staffCode === kw`.
- `RB3`, `RB4` & `X3` *(thông báo rỗng, phân trang trang 1, phân quyền TCCB/TCKT)*: câu `10` trả về `{ total, items }`; hiển thị rỗng, phân trang trang 1 (`RB4`) và phân quyền (`X3`) do giao diện/định tuyến đảm nhiệm.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: từ khóa rỗng"| n3[3]
    n2 -->|"S: có từ khóa"| n456["4,5,6"]
    n456 --> n7{7}
    n7 -->|"Đ: còn hồ sơ"| n8{8}
    n7 -->|"S: hết hồ sơ"| n10[10]
    n8 -->|"Đ: khớp tên hoặc mã"| n9[9]
    n8 -->|"S: không khớp"| n7
    n9 --> n7
    n3 --> E(((end)))
    n10 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* lệnh `throw` (3) và `return` (10) nằm trên hai nhánh khác nhau của câu 2 nên cần 2 đường: `WB_UC1.29_01` đi nhánh Sai tại 2, duyệt 2 hồ sơ Khoa CNTT (1 khớp, 1 không khớp) và `WB_UC1.29_02` đi nhánh Đúng tại 2.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.29_01 | start → 1 → 2 → 4,5,6 → 7 → 8 → 9 → 7 → 8 → 7 → 10 → end | `keyword` = "Nguyễn", `orgUnitId` = Khoa CNTT | `{ total: 1, items: [CB2025101] }` | Đúng như mong đợi |
| WB_UC1.29_02 | start → 1 → 2 → 3 → end | `keyword` = "", `orgUnitId` = Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi |

*Kết luận C1:* bộ ca **{WB_UC1.29_01, WB_UC1.29_02}** (2 ca) phủ **10/10 câu lệnh = 100%**.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* bổ sung `WB_UC1.29_03` (Khoa Môi trường 0 hồ sơ) và `WB_UC1.29_04` (không hồ sơ nào khớp) để phủ đủ **V(G) = 4 đường cơ sở** độc lập.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!kw` | WB_UC1.29_02 | WB_UC1.29_01, 03, 04 |
| 7 | còn hồ sơ trong `employees` | WB_UC1.29_01, 04 | WB_UC1.29_01, 03, 04 |
| 8 | `emp.fullName.toLowerCase().includes(lowerKw) \|\| emp.staffCode === kw` | WB_UC1.29_01 | WB_UC1.29_01, 04 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.29_01 | start → 1 → 2 → 4,5,6 → 7 → 8 → 9 → 7 → 8 → 7 → 10 → end | `keyword` = "Nguyễn", `orgUnitId` = Khoa CNTT | `{ total: 1, items: [CB2025101] }` | Đúng như mong đợi |
| WB_UC1.29_02 | start → 1 → 2 → 3 → end | `keyword` = "", `orgUnitId` = Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi |
| WB_UC1.29_03 | start → 1 → 2 → 4,5,6 → 7 → 10 → end | `keyword` = "Nguyễn", `orgUnitId` = Khoa Môi trường | `{ total: 0, items: [] }` | Đúng như mong đợi |
| WB_UC1.29_04 | start → 1 → 2 → 4,5,6 → 7 → 8 → 7 → 8 → 7 → 10 → end | `keyword` = "Trịnh Xuân Quang", `orgUnitId` = Khoa CNTT | `{ total: 0, items: [] }` | Đúng như mong đợi |

*Độ phức tạp cyclomatic:* N = 10 đỉnh, E = 12 cạnh → **V(G) = 12 − 10 + 2 = 4**.

| Đường cơ sở | Đường đi | Cạnh mới | Ca |
|---|---|---|---|
| B1 | start → 1 → 2 → 3 → end | start→1, 1→2, 2→3, 3→end | WB_UC1.29_02 |
| B2 | start → 1 → 2 → 4,5,6 → 7 → 10 → end | 2→"4,5,6", "4,5,6"→7, 7→10, 10→end | WB_UC1.29_03 |
| B3 | start → 1 → 2 → 4,5,6 → 7 → 8 → 7 → 8 → 7 → 10 → end | 7→8, 8→7 | WB_UC1.29_04 |
| B4 | start → 1 → 2 → 4,5,6 → 7 → 8 → 9 → 7 → 8 → 7 → 10 → end | 8→9, 9→7 | WB_UC1.29_01 |

*Kết luận C2:* bộ 4 ca **{WB_UC1.29_01 … WB_UC1.29_04}** phủ **6/6 nhánh = 100%**.

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 8 tách thành **8a** `emp.fullName.toLowerCase().includes(lowerKw)` và **8b** `emp.staffCode === kw` (4 điều kiện con, 8 giá trị Đ/S).

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|Đ| n3[3]
    n2 -->|S| n456["4,5,6"]
    n456 --> n7{7}
    n7 -->|Đ| n8a{"8a: tên chứa lowerKw"}
    n7 -->|S| n10[10]
    n8a -->|Đ| n9[9]
    n8a -->|S| n8b{"8b: mã = kw"}
    n8b -->|Đ| n9
    n8b -->|S| n7
    n9 --> n7
    n3 --> E(((end)))
    n10 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2 | `!kw` | WB_UC1.29_02 | WB_UC1.29_01, 05, 06 |
| 7 | còn hồ sơ trong `employees` | WB_UC1.29_01, 05, 06 | WB_UC1.29_01, 05, 06 |
| 8a | `emp.fullName.toLowerCase().includes(lowerKw)` | WB_UC1.29_01, 06 | WB_UC1.29_01, 05, 06 |
| 8b | `emp.staffCode === kw` | WB_UC1.29_05 | WB_UC1.29_01, 05, 06 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.29_01 | start → 1 → 2 → 4,5,6 → 7 → 8a → 9 → 7 → 8a → 8b → 7 → 10 → end | `keyword` = "Nguyễn", Khoa CNTT | `{ total: 1, items: [CB2025101] }` | Đúng như mong đợi |
| WB_UC1.29_02 | start → 1 → 2 → 3 → end | `keyword` = "", Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi |
| WB_UC1.29_05 | start → 1 → 2 → 4,5,6 → 7 → (8a → 8b → 7)×2 → 8a → 8b → 9 → 7 → (8a → 8b → 7)×4 → 10 → end | `keyword` = "CB2025103", tất cả ĐV | `{ total: 1, items: [CB2025103] }` | Đúng như mong đợi |
| WB_UC1.29_06 | start → 1 → 2 → 4,5,6 → 7 → 8a → 9 → (7 → 8a → 8b)×3 → 7 → 8a → 9 → (7 → 8a → 8b)×2 → 7 → 10 → end | `keyword` = "nguyễn", tất cả ĐV | `{ total: 2, items: [CB2025101, CB2025105] }` | Đúng như mong đợi |

*Kết luận C3:* bộ **{WB_UC1.29_01, WB_UC1.29_02, WB_UC1.29_05}** (kèm `WB_UC1.29_06`) đạt **8/8 giá trị điều kiện con = 100%**.

**g) Kiểm thử vòng lặp (`for` ở câu 7)**

Giả thiết bộ môn có tối đa **n = 5** nhân sự, k = 3 (`(8 → 9 → 7)×m` là thân vòng lặp chạy m lần).

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| tcl0 | start → 1 → 2 → 4,5,6 → 7 → 10 → end | Đơn vị có 0 hồ sơ | `{ total: 0, items: [] }` | Đúng như mong đợi |
| tcl1 | start → 1 → 2 → 4,5,6 → 7 → 8 → 9 → 7 → 10 → end | Đơn vị có 1 hồ sơ | `total = 1` | Đúng như mong đợi |
| tcl2 | start → 1 → 2 → 4,5,6 → 7 → (8 → 9 → 7)×2 → 10 → end | Đơn vị có 2 hồ sơ | `total = 2` | Đúng như mong đợi |
| tclk (k = 3) | start → 1 → 2 → 4,5,6 → 7 → (8 → 9 → 7)×3 → 10 → end | Đơn vị có 3 hồ sơ | `total = 3` | Đúng như mong đợi |
| tcl(n−1) | start → 1 → 2 → 4,5,6 → 7 → (8 → 9 → 7)×4 → 10 → end | Đơn vị có 4 hồ sơ | `total = 4` | Đúng như mong đợi |
| tcln | start → 1 → 2 → 4,5,6 → 7 → (8 → 9 → 7)×5 → 10 → end | Đơn vị có 5 hồ sơ | `total = 5` | Đúng như mong đợi |
| tcl(n+1) | start → 1 → 2 → 4,5,6 → 7 → (8 → 9 → 7)×6 → 10 → end | Đơn vị có 6 hồ sơ | `total = 6` | Đúng như mong đợi |

*Kết luận vòng lặp:* bộ 7 ca **{tcl0 … tcl(n+1)}** phủ đủ 0, 1, 2, 3, 4, 5, 6 lần lặp.

**h) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* gồm **12 đỉnh** (đỉnh `1` là `def` của `keyword, orgUnitId`; câu 7 tách thành đỉnh `8` và đỉnh `9`):

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `keyword`, `orgUnitId` – def tham số |
| 2 | `const kw = cleanStr(keyword)` (câu 1) |
| 3 | `if (!kw)` (câu 2) |
| 4 | `throw new Error("Vui lòng nhập từ khóa tìm kiếm")` (câu 3) |
| 5 | `const employees = await db.findEmployees(orgUnitId)` (câu 4) |
| 6 | `const lowerKw = kw.toLowerCase()` (câu 5) |
| 7 | `const result = []` (câu 6) |
| 8 | `for (… of employees)` – còn phần tử? (câu 7) |
| 9 | `emp` = phần tử kế tiếp của `employees` (câu 7) |
| 10 | `if (emp.fullName.toLowerCase().includes(lowerKw) \|\| emp.staffCode === kw)` (câu 8) |
| 11 | `result.push(emp)` (câu 9) |
| 12 | `return { total: result.length, items: result }` (câu 10) |

```mermaid
flowchart TD
    n1["1: keyword, orgUnitId"] --> n2["2: kw = cleanStr()"]
    n2 --> n3{"3: Null"}
    n3 -->|"!kw"| n4(["4: throw"])
    n3 -->|"~(!kw)"| n5["5: employees = findEmployees(orgUnitId)"]
    n5 --> n6["6: lowerKw = toLowerCase()"]
    n6 --> n7["7: result = []"]
    n7 --> n8{"8: Null"}
    n8 -->|"còn phần tử"| n9["9: emp = phần tử kế tiếp"]
    n8 -->|"~(còn phần tử)"| n12(["12: return"])
    n9 --> n10{"10: Null"}
    n10 -->|"khớp tên | mã"| n11["11: result.push(emp)"]
    n10 -->|"~(khớp tên | mã)"| n8
    n11 --> n8
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {keyword, orgUnitId} | {} |
| 2 | {kw} | {keyword} |
| 5 | {employees} | {orgUnitId} |
| 6 | {lowerKw} | {kw} |
| 7 | {result} | {} |
| 9 | {emp} | {employees} |
| 11 | {result} | {result, emp} |
| 12 | {} | {result} |
| 3, 4, 8, 10 | {} | {} |

*Bảng 2 – điều kiện và p-use trên các cạnh rẽ nhánh:*

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (3, 4) / (3, 5) | `!kw` / `~(!kw)` | {kw} |
| (8, 9) / (8, 12) | còn phần tử / hết phần tử | {employees} |
| (10, 11) / (10, 8) | khớp tên hoặc mã / ngược lại | {emp, lowerKw, kw} |

*Các cặp def – use và du-path theo 7 biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | `keyword` | 1 | c-use đỉnh 2 | `1-2` |
| 2 | `orgUnitId` | 1 | c-use đỉnh 5 | `1-2-3-5` |
| 3 | `kw` | 2 | p-use `(3,4)` / `(3,5)` | `2-3-4` / `2-3-5` |
| 4 | `kw` | 2 | c-use đỉnh 6 | `2-3-5-6` |
| 5 | `kw` | 2 | p-use `(10,11)` / `(10,8)` | `2-3-5-6-7-8-9-10-11` / `2-3-5-6-7-8-9-10-8` |
| 6 | `employees` | 5 | c-use đỉnh 9; p-use `(8,9)` / `(8,12)` | `5-6-7-8-9` / `5-6-7-8-12` |
| 7 | `lowerKw` | 6 | p-use `(10,11)` / `(10,8)` | `6-7-8-9-10-11` / `6-7-8-9-10-8` |
| 8 | `result` | 7 | c-use đỉnh 11 / đỉnh 12 | `7-8-9-10-11` / `7-8-12` |
| 9 | `result` | 11 | c-use đỉnh 11 / đỉnh 12 | `11-8-9-10-11` / `11-8-12` |
| 10 | `emp` | 9 | c-use đỉnh 11; p-use `(10,11)` / `(10,8)` | `9-10-11` / `9-10-8` |

*Complete-path:*
- **P1** = `1-2-3-4`
- **P2** = `1-2-3-5-6-7-8-12`
- **P3** = `1-2-3-5-6-7-8-9-10-11-8-9-10-8-12`
- **P4** = `1-2-3-5-6-7-8-9-10-8-9-10-11-8-9-10-11-8-12`

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `keyword` | {P1} (`1-2`) | {P1} (`2`) | không có `p-use` | {P1} (`1-2`) |
| `orgUnitId` | {P2} (`1-2-3-5`) | {P2} (`5`) | không có `p-use` | {P2} (`1-2-3-5`) |
| `kw` | {P1} (`2-3-4`) | {P2} (`6`) | {P1, P3, P4} | {P1, P3, P4} (`P4` phủ `2-3-5-6-7-8-9-10-8`) |
| `employees` | {P3} (`5-6-7-8-9`) | {P3} (`9`) | {P2, P3} | {P2, P3} |
| `lowerKw` | {P3} (`6-7-8-9-10-11`) | không có `c-use` | {P3, P4} | {P3, P4} (`P4` phủ `6-7-8-9-10-8`) |
| `result` | {P3} (`def 7` và `def 11`) | {P2, P4} | không có `p-use` | {P2, P3, P4} (`P4` phủ `11-8-9-10-11` & `11-8-12`) |
| `emp` | {P3} (`9-10-11`) | {P3} (`11`) | {P3} | {P3} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `!kw` | `keyword` = `""`, Khoa CNTT |
| P2 | `kw && employees = []` | `keyword` = `"Nguyễn"`, Khoa Môi trường |
| P3 | `kw && employees = [e1, e2] && khớp(e1) && ~khớp(e2)` | `keyword` = `"Nguyễn"`, Khoa CNTT |
| P4 | `kw && employees = [e1, e2, e3] && ~khớp(e1) && khớp(e2) && khớp(e3)` | `keyword` = `"Thị"`, Khoa Kinh tế |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.29_01 | P1 | `keyword` = `""`, Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi | All-defs & All-c-uses `keyword`; p-use `(3,4)` `kw` |
| DF_UC1.29_02 | P2 | `keyword` = `"Nguyễn"`, Khoa Môi trường | `{ total: 0, items: [] }` | Đúng như mong đợi | All-defs & All-c-uses `orgUnitId`; c-use `6` `kw`; `(8,12)` `employees`; `7-8-12` `result` |
| DF_UC1.29_03 | P3 | `keyword` = `"Nguyễn"`, Khoa CNTT | `{ total: 1, items: [CB2025101] }` | Đúng như mong đợi | All-defs/c-uses/p-uses `employees, emp`; `(10,11)` `kw, lowerKw`; `7-…-11` `result` |
| DF_UC1.29_04 | P4 | `keyword` = `"Thị"`, Khoa Kinh tế | `{ total: 2, items: [CB2025104, CB2025105] }` | Đúng như mong đợi | `11-8-9-10-11`, `11-8-12` (`result`); `2-…-10-8` (`kw`), `6-…-10-8` (`lowerKw`) |

*Kết luận dòng dữ liệu:* bộ 4 ca **{DF_UC1.29_01 … DF_UC1.29_04}** đạt **All-du-paths** cho cả 7 biến.

---


### KIỂM THỬ HỘP TRẮNG - USE CASE 1.31: THÊM MỚI HỒ SƠ NHÂN SỰ

*Hàm được phân tích (mã đầy đủ theo đặc tả UC 1.31 – luồng chính biểu mẫu):* `createEmployee(data)` – kiểm tra lần lượt `X1–X10` theo thứ tự `RB2`, `RB3` (Người nước ngoài), đối chiếu trùng CCCD (`RB4`), đơn vị hoạt động (`X11`), sinh mã và ghi audit log (`RB5`). Điểm cuối API tham chiếu: `POST /api/employees`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function createEmployee(data) {
  const fullName = cleanStr(data.fullName);                              // 1
  if (!fullName)                                                         // 2
    throw new Error("Họ tên không được để trống");                       // 3
  if (!isValidFullName(fullName))                                        // 4
    throw new Error("Họ tên chỉ được chứa chữ cái và khoảng trắng");    // 5
  const dob = cleanStr(data.dob);                                        // 6
  if (!dob)                                                              // 7
    throw new Error("Ngày sinh không được để trống");                    // 8
  if (!isValidDate(dob))                                                 // 9
    throw new Error("Ngày không hợp lệ");                                // 10
  if (data.gender !== "NAM" && data.gender !== "NU")                     // 11
    throw new Error("Giới tính không được để trống");                    // 12
  const nationalId = rawStr(data.nationalId);                            // 13
  if (!nationalId || !/^\d{12}$/.test(nationalId))                       // 14
    throw new Error("Số CCCD/CMND không hợp lệ");                        // 15
  const email = cleanStr(data.email);                                    // 16
  if (!email)                                                            // 17
    throw new Error("Email không được để trống");                        // 18
  if (!isValidEmail(email))                                              // 19
    throw new Error("Email không hợp lệ");                               // 20
  const phone = cleanStr(data.phone);                                    // 21
  if (!phone)                                                            // 22
    throw new Error("SĐT liên hệ không được để trống");                  // 23
  if (!isValidPhone(phone))                                              // 24
    throw new Error("Số điện thoại không hợp lệ (chỉ được nhập số)");    // 25
  const missingOther = missingRequiredOtherField(data);                  // 26
  if (missingOther)                                                      // 27
    throw new Error(missingOther);                                       // 28
  if (!isImageFile(data.portraitFile))                                   // 29
    throw new Error("Ảnh chân dung phải là tệp .jpg hoặc .png");         // 30
  if (!isPdfFile(data.degreePdf))                                        // 31
    throw new Error("Bằng cấp phải là tệp PDF");                         // 32
  if (data.workHistories.length === 0)                                   // 33
    throw new Error("Quá trình công tác không được để trống");           // 34
  for (const job of data.workHistories) {                                // 35
    if (!cleanStr(job.workplace))                                        // 36
      throw new Error("Quá trình công tác không được để trống");         // 37
    if (!isValidDate(cleanStr(job.from)) || !isValidDate(cleanStr(job.to))) // 38
      throw new Error("Ngày không hợp lệ");                              // 39
    if (cleanStr(job.to) <= cleanStr(job.from))                          // 40
      throw new Error("Ngày kết thúc phải sau ngày bắt đầu");            // 41
  }
  if (data.certificates.length === 0)                                    // 42
    throw new Error("Thông tin chứng chỉ không được để trống");          // 43
  for (const cert of data.certificates) {                                // 44
    if (!cleanStr(cert.name) || !cleanStr(cert.issuedBy))                // 45
      throw new Error("Thông tin chứng chỉ không được để trống");        // 46
    if (!isValidDate(cleanStr(cert.issuedOn)) || !isValidDate(cleanStr(cert.expiresOn))) // 47
      throw new Error("Ngày không hợp lệ");                              // 48
    if (cleanStr(cert.expiresOn) < cleanStr(cert.issuedOn))              // 49
      throw new Error("Ngày hết hạn không được trước ngày cấp");         // 50
    if (!isPdfFile(cert.pdfFile))                                        // 51
      throw new Error("Chứng chỉ phải là tệp PDF");                      // 52
  }
  if (data.isForeigner) {                                                // 53
    const missingForeign = missingForeignField(data);                    // 54
    if (missingForeign)                                                  // 55
      throw new Error(missingForeign);                                   // 56
    if (!isValidDate(cleanStr(data.visaExpiry)) || !isValidDate(cleanStr(data.passportExpiry)) || !isValidDate(cleanStr(data.workPermitExpiry))) // 57
      throw new Error("Ngày không hợp lệ");                              // 58
    if (!isPdfFile(data.workPermitPdf))                                  // 59
      throw new Error("Giấy phép lao động phải là tệp PDF");             // 60
  }
  const dup = await db.findByNationalId(nationalId);                     // 61
  if (dup)                                                               // 62
    throw new Error("Số CCCD/CMND đã tồn tại");                          // 63
  if (data.orgUnitId) {                                                  // 64
    const unit = await db.findOrgUnit(data.orgUnitId);                   // 65
    if (!unit || unit.status !== "active")                               // 66
      throw new Error("Đơn vị không tồn tại");                           // 67
  }
  const staffCode = await db.nextStaffCode();                            // 68
  const emp = await db.insertEmployee(buildEmployeePayload(data, fullName, dob, email, phone, staffCode)); // 69
  await db.insertAuditLog(emp.id, "CREATE");                             // 70
  return emp;                                                            // 71
}
```

*Dữ liệu gốc `HS_STD`:* `fullName: "Lê Hoàng Long"`, `dob: "1985-05-15"`, `gender: "NAM"`, `nationalId: "001085012399"`, `email: "long.lh@tlu.edu.vn"`, `phone: "0987650001"`, đủ thông tin `X7`, 1 quá trình công tác `2008-09-01` → `2012-09-01`, 1 chứng chỉ hợp lệ `cc_b2.pdf`, `isForeigner: false`, `orgUnitId: "u-cntt"`. Tiền đề: CCCD `034088034567` đã có; Khoa CNTT (`active`) và `u-dissolved` (`dissolved`); mã sinh tiếp theo `CB2026015`.

*Đối chiếu mã nguồn với đặc tả (`RB1–RB6` và `X1–X12`):*
- `RB1` & `RB6` (`X12`): nút "Hủy" (`RB1`) đóng biểu mẫu trên UI; luồng Excel (`X12` / `RB6`) xử lý qua endpoint `/employees/import` tách khỏi hàm tạo đơn lẻ.
- `RB2` *(câu 1–52 – `X1–X9`)*: kiểm tra tuần tự `X1` (`1–5`), `X2` (`6–10`), `X3` (`11–12`), `X4(1)–(2)` (`13–15`), `X5` (`16–20`), `X6` (`21–25`), `X7` (`26–32`), `X8` (`33–41`), `X9` (`42–52`); gặp lỗi đầu tiên thì `throw` và dừng.
- `RB3` *(câu 53–60 – `X10`)*: chỉ khi `data.isForeigner` (`53`) mới kiểm tra 7 trường mở rộng, 3 ngày hết hạn và PDF GPLĐ (`54–60`); khi lưu (`69`), `buildEmployeePayload` loại bỏ các trường mở rộng nếu `isForeigner = false`.
- `RB4` & `X11` *(câu 61–67 – `X4(3)`, `X11`)*: kiểm tra trùng CCCD (`61–63`), rồi kiểm tra `orgUnitId` tồn tại và đang `"active"` (`64–67`).
- `RB5` *(câu 68–71)*: sinh `staffCode` (`68`), lưu hồ sơ (`69`), ghi audit log `CREATE` (`70`) và trả về `emp` (`71`).

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ"| n3[3]
    n2 -->|"S"| n4{4}
    n4 -->|"Đ"| n5[5]
    n4 -->|"S"| n6[6]
    n6 --> n7{7}
    n7 -->|"Đ"| n8[8]
    n7 -->|"S"| n9{9}
    n9 -->|"Đ"| n10[10]
    n9 -->|"S"| n11{11}
    n11 -->|"Đ"| n12[12]
    n11 -->|"S"| n13[13]
    n13 --> n14{14}
    n14 -->|"Đ"| n15[15]
    n14 -->|"S"| n16[16]
    n16 --> n17{17}
    n17 -->|"Đ"| n18[18]
    n17 -->|"S"| n19{19}
    n19 -->|"Đ"| n20[20]
    n19 -->|"S"| n21[21]
    n21 --> n22{22}
    n22 -->|"Đ"| n23[23]
    n22 -->|"S"| n24{24}
    n24 -->|"Đ"| n25[25]
    n24 -->|"S"| n26[26]
    n26 --> n27{27}
    n27 -->|"Đ"| n28[28]
    n27 -->|"S"| n29{29}
    n29 -->|"Đ"| n30[30]
    n29 -->|"S"| n31{31}
    n31 -->|"Đ"| n32[32]
    n31 -->|"S"| n33{33}
    n33 -->|"Đ"| n34[34]
    n33 -->|"S"| n35{35}
    n35 -->|"Đ: còn CT"| n36{36}
    n35 -->|"S: hết CT"| n42{42}
    n36 -->|"Đ"| n37[37]
    n36 -->|"S"| n38{38}
    n38 -->|"Đ"| n39[39]
    n38 -->|"S"| n40{40}
    n40 -->|"Đ"| n41[41]
    n40 -->|"S"| n35
    n42 -->|"Đ"| n43[43]
    n42 -->|"S"| n44{44}
    n44 -->|"Đ: còn CC"| n45{45}
    n44 -->|"S: hết CC"| n53{53}
    n45 -->|"Đ"| n46[46]
    n45 -->|"S"| n47{47}
    n47 -->|"Đ"| n48[48]
    n47 -->|"S"| n49{49}
    n49 -->|"Đ"| n50[50]
    n49 -->|"S"| n51{51}
    n51 -->|"Đ"| n52[52]
    n51 -->|"S"| n44
    n53 -->|"Đ: người NN"| n54[54]
    n53 -->|"S"| n61[61]
    n54 --> n55{55}
    n55 -->|"Đ"| n56[56]
    n55 -->|"S"| n57{57}
    n57 -->|"Đ"| n58[58]
    n57 -->|"S"| n59{59}
    n59 -->|"Đ"| n60[60]
    n59 -->|"S"| n61
    n61 --> n62{62}
    n62 -->|"Đ"| n63[63]
    n62 -->|"S"| n64{64}
    n64 -->|"Đ: có đơn vị"| n65[65]
    n64 -->|"S"| n6871["68..71"]
    n65 --> n66{66}
    n66 -->|"Đ"| n67[67]
    n66 -->|"S"| n6871
    n3 --> E(((end)))
    n5 --> E(((end)))
    n8 --> E(((end)))
    n10 --> E(((end)))
    n12 --> E(((end)))
    n15 --> E(((end)))
    n18 --> E(((end)))
    n20 --> E(((end)))
    n23 --> E(((end)))
    n25 --> E(((end)))
    n28 --> E(((end)))
    n30 --> E(((end)))
    n32 --> E(((end)))
    n34 --> E(((end)))
    n37 --> E(((end)))
    n39 --> E(((end)))
    n41 --> E(((end)))
    n43 --> E(((end)))
    n46 --> E(((end)))
    n48 --> E(((end)))
    n50 --> E(((end)))
    n52 --> E(((end)))
    n56 --> E(((end)))
    n58 --> E(((end)))
    n60 --> E(((end)))
    n63 --> E(((end)))
    n67 --> E(((end)))
    n6871 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 27 lệnh `throw` nằm trên 27 nhánh thoát riêng; `WB_UC1.31_01` phủ vòng lặp `35`, `44` và khối `68..71`; kết hợp thêm `WB_UC1.31_35` phủ đoạn `54..60` ở nhánh đạt và `64` Sai. Bộ **29 ca** dưới đây (riêng 28 ca trừ `WB_UC1.31_35` đã đủ 71/71 câu lệnh) dùng đúng tên đỉnh của đồ thị mục b):

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.31_01 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 13 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 26 → 27 → 29 → 31 → 33 → 35 → 36 → 38 → 40 → 35 → 42 → 44 → 45 → 47 → 49 → 51 → 44 → 53 → 61 → 62 → 64 → 65 → 66 → 68..71 → end | Dữ liệu chuẩn `HS_STD` (`orgUnitId = u-cntt`, `isForeigner = false`) | Tạo thành công, `staffCode = CB2026015`, `workStatus = pending`, audit `CREATE` | Đúng như mong đợi |
| WB_UC1.31_02 | start → 1 → 2 → 3 → end | `fullName = "   "` | Lỗi "Họ tên không được để trống" | Đúng như mong đợi |
| WB_UC1.31_03 | start → 1 → 2 → 4 → 5 → end | `fullName = "Lê Hoàng Long 2"` | Lỗi "Họ tên chỉ được chứa chữ cái và khoảng trắng" | Đúng như mong đợi |
| WB_UC1.31_04 | start → … → 6 → 7 → 8 → end | `dob = ""` | Lỗi "Ngày sinh không được để trống" | Đúng như mong đợi |
| WB_UC1.31_05 | start → … → 7 → 9 → 10 → end | `dob = "1985-02-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_06 | start → … → 9 → 11 → 12 → end | `gender = ""` | Lỗi "Giới tính không được để trống" | Đúng như mong đợi |
| WB_UC1.31_07 | start → … → 13 → 14 → 15 → end | `nationalId = ""` | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_09 | start → … → 16 → 17 → 18 → end | `email = ""` | Lỗi "Email không được để trống" | Đúng như mong đợi |
| WB_UC1.31_10 | start → … → 17 → 19 → 20 → end | `email = "long.lh@"` | Lỗi "Email không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_11 | start → … → 21 → 22 → 23 → end | `phone = ""` | Lỗi "SĐT liên hệ không được để trống" | Đúng như mong đợi |
| WB_UC1.31_12 | start → … → 22 → 24 → 25 → end | `phone = "09876abc01"` | Lỗi "Số điện thoại không hợp lệ (chỉ được nhập số)" | Đúng như mong đợi |
| WB_UC1.31_13 | start → … → 26 → 27 → 28 → end | `portraitFile = ""` | Lỗi "Ảnh chân dung không được để trống" | Đúng như mong đợi |
| WB_UC1.31_14 | start → … → 27 → 29 → 30 → end | `portraitFile = "chan_dung.pdf"` | Lỗi "Ảnh chân dung phải là tệp .jpg hoặc .png" | Đúng như mong đợi |
| WB_UC1.31_15 | start → … → 29 → 31 → 32 → end | `degreePdf = "bang_ths.docx"` | Lỗi "Bằng cấp phải là tệp PDF" | Đúng như mong đợi |
| WB_UC1.31_16 | start → … → 31 → 33 → 34 → end | `workHistories = []` | Lỗi "Quá trình công tác không được để trống" | Đúng như mong đợi |
| WB_UC1.31_17 | start → … → 35 → 36 → 37 → end | `workplace = ""` | Lỗi "Quá trình công tác không được để trống" | Đúng như mong đợi |
| WB_UC1.31_19 | start → … → 36 → 38 → 39 → end | `job.to = "2008-09-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_20 | start → … → 38 → 40 → 41 → end | `job.to = "2008-09-01"` | Lỗi "Ngày kết thúc phải sau ngày bắt đầu" | Đúng như mong đợi |
| WB_UC1.31_21 | start → … → 40 → 35 → 42 → 43 → end | `certificates = []` | Lỗi "Thông tin chứng chỉ không được để trống" | Đúng như mong đợi |
| WB_UC1.31_22 | start → … → 44 → 45 → 46 → end | `cert.name = ""` | Lỗi "Thông tin chứng chỉ không được để trống" | Đúng như mong đợi |
| WB_UC1.31_25 | start → … → 45 → 47 → 48 → end | `cert.expiresOn = "2026-04-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_26 | start → … → 47 → 49 → 50 → end | `cert.expiresOn = "2024-05-09"` | Lỗi "Ngày hết hạn không được trước ngày cấp" | Đúng như mong đợi |
| WB_UC1.31_27 | start → … → 49 → 51 → 52 → end | `cert.pdfFile = "cc_b2.docx"` | Lỗi "Chứng chỉ phải là tệp PDF" | Đúng như mong đợi |
| WB_UC1.31_28 | start → … → 51 → 44 → 53 → 54 → 55 → 56 → end | `isForeigner = true`, `visaNo = ""` | Lỗi "Số Visa không được để trống" | Đúng như mong đợi |
| WB_UC1.31_29 | start → … → 55 → 57 → 58 → end | `isForeigner = true`, `visaExpiry = "2028-06-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_32 | start → … → 57 → 59 → 60 → end | `isForeigner = true`, `workPermitPdf = "gpld_anna.docx"` | Lỗi "Giấy phép lao động phải là tệp PDF" | Đúng như mong đợi |
| WB_UC1.31_33 | start → … → 61 → 62 → 63 → end | `nationalId = "034088034567"` (đã có) | Lỗi "Số CCCD/CMND đã tồn tại" | Đúng như mong đợi |
| WB_UC1.31_34 | start → … → 64 → 65 → 66 → 67 → end | `orgUnitId = "00000000-0000-4000-8000-000000000000"` | Lỗi "Đơn vị không tồn tại" | Đúng như mong đợi |
| WB_UC1.31_35 | start → … → 11 → … → 53 → 54 → 55 → 57 → 59 → 61 → 62 → 64 → 68..71 → end | `Anna Müller`, `gender = "NU"`, `.png`, người NN, `orgUnitId = ""` | Tạo thành công, `workStatus = pending`, chưa gắn ĐV | Đúng như mong đợi |

*Kết luận C1:* bộ **28 ca** (không cần `WB_UC1.31_35`) phủ **71/71 câu lệnh = 100%**.

**d) Độ đo C2 – bao phủ nhánh**

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!fullName` | WB_UC1.31_02 | WB_UC1.31_01, 03..35 |
| 4 | `!isValidFullName(fullName)` | WB_UC1.31_03 | WB_UC1.31_01, 04..35 |
| 7 | `!dob` | WB_UC1.31_04 | WB_UC1.31_01, 05..35 |
| 9 | `!isValidDate(dob)` | WB_UC1.31_05 | WB_UC1.31_01, 06..35 |
| 11 | `gender !== "NAM" && gender !== "NU"` | WB_UC1.31_06 | WB_UC1.31_01, 07..35 |
| 14 | `!nationalId \|\| !/^\d{12}$/` | WB_UC1.31_07 | WB_UC1.31_01, 09..35 |
| 17 | `!email` | WB_UC1.31_09 | WB_UC1.31_01, 10..35 |
| 19 | `!isValidEmail(email)` | WB_UC1.31_10 | WB_UC1.31_01, 11..35 |
| 22 | `!phone` | WB_UC1.31_11 | WB_UC1.31_01, 12..35 |
| 24 | `!isValidPhone(phone)` | WB_UC1.31_12 | WB_UC1.31_01, 13..35 |
| 27 | `missingOther` | WB_UC1.31_13 | WB_UC1.31_01, 14..35 |
| 29 | `!isImageFile(portraitFile)` | WB_UC1.31_14 | WB_UC1.31_01, 15..35 |
| 31 | `!isPdfFile(degreePdf)` | WB_UC1.31_15 | WB_UC1.31_01, 16..35 |
| 33 | `workHistories.length === 0` | WB_UC1.31_16 | WB_UC1.31_01, 17..35 |
| 35 | còn phần tử `workHistories` | WB_UC1.31_01, 17..35 | WB_UC1.31_01, 21..35 |
| 36 | `!cleanStr(job.workplace)` | WB_UC1.31_17 | WB_UC1.31_01, 19..35 |
| 38 | `!isValidDate(from) \|\| !isValidDate(to)` | WB_UC1.31_19 | WB_UC1.31_01, 20..35 |
| 40 | `to <= from` | WB_UC1.31_20 | WB_UC1.31_01, 21..35 |
| 42 | `certificates.length === 0` | WB_UC1.31_21 | WB_UC1.31_01, 22..35 |
| 44 | còn phần tử `certificates` | WB_UC1.31_01, 22..35 | WB_UC1.31_01, 28..35 |
| 45 | `!cleanStr(cert.name) \|\| !cleanStr(cert.issuedBy)` | WB_UC1.31_22 | WB_UC1.31_01, 25..35 |
| 47 | `!isValidDate(issuedOn) \|\| !isValidDate(expiresOn)` | WB_UC1.31_25 | WB_UC1.31_01, 26..35 |
| 49 | `expiresOn < issuedOn` | WB_UC1.31_26 | WB_UC1.31_01, 27..35 |
| 51 | `!isPdfFile(cert.pdfFile)` | WB_UC1.31_27 | WB_UC1.31_01, 28..35 |
| 53 | `data.isForeigner` | WB_UC1.31_28, 29, 32, 35 | WB_UC1.31_01, 33, 34 |
| 55 | `missingForeign` | WB_UC1.31_28 | WB_UC1.31_29, 32, 35 |
| 57 | `!isValidDate(visa) \|\| !pass \|\| !wp` | WB_UC1.31_29 | WB_UC1.31_32, 35 |
| 59 | `!isPdfFile(workPermitPdf)` | WB_UC1.31_32 | WB_UC1.31_35 |
| 62 | `dup` | WB_UC1.31_33 | WB_UC1.31_01, 34, 35 |
| 64 | `data.orgUnitId` | WB_UC1.31_01, 34 | WB_UC1.31_35 |
| 66 | `!unit \|\| unit.status !== "active"` | WB_UC1.31_34 | WB_UC1.31_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.31_01 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 13 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 26 → 27 → 29 → 31 → 33 → 35 → 36 → 38 → 40 → 35 → 42 → 44 → 45 → 47 → 49 → 51 → 44 → 53 → 61 → 62 → 64 → 65 → 66 → 68..71 → end | Dữ liệu chuẩn `HS_STD` (`orgUnitId = u-cntt`, `isForeigner = false`) | Tạo thành công, `staffCode = CB2026015`, `workStatus = pending`, audit `CREATE` | Đúng như mong đợi |
| WB_UC1.31_02 | start → 1 → 2 → 3 → end | `fullName = "   "` | Lỗi "Họ tên không được để trống" | Đúng như mong đợi |
| WB_UC1.31_03 | start → 1 → 2 → 4 → 5 → end | `fullName = "Lê Hoàng Long 2"` | Lỗi "Họ tên chỉ được chứa chữ cái và khoảng trắng" | Đúng như mong đợi |
| WB_UC1.31_04 | start → … → 6 → 7 → 8 → end | `dob = ""` | Lỗi "Ngày sinh không được để trống" | Đúng như mong đợi |
| WB_UC1.31_05 | start → … → 7 → 9 → 10 → end | `dob = "1985-02-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_06 | start → … → 9 → 11 → 12 → end | `gender = ""` | Lỗi "Giới tính không được để trống" | Đúng như mong đợi |
| WB_UC1.31_07 | start → … → 13 → 14 → 15 → end | `nationalId = ""` | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_09 | start → … → 16 → 17 → 18 → end | `email = ""` | Lỗi "Email không được để trống" | Đúng như mong đợi |
| WB_UC1.31_10 | start → … → 17 → 19 → 20 → end | `email = "long.lh@"` | Lỗi "Email không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_11 | start → … → 21 → 22 → 23 → end | `phone = ""` | Lỗi "SĐT liên hệ không được để trống" | Đúng như mong đợi |
| WB_UC1.31_12 | start → … → 22 → 24 → 25 → end | `phone = "09876abc01"` | Lỗi "Số điện thoại không hợp lệ (chỉ được nhập số)" | Đúng như mong đợi |
| WB_UC1.31_13 | start → … → 26 → 27 → 28 → end | `portraitFile = ""` | Lỗi "Ảnh chân dung không được để trống" | Đúng như mong đợi |
| WB_UC1.31_14 | start → … → 27 → 29 → 30 → end | `portraitFile = "chan_dung.pdf"` | Lỗi "Ảnh chân dung phải là tệp .jpg hoặc .png" | Đúng như mong đợi |
| WB_UC1.31_15 | start → … → 29 → 31 → 32 → end | `degreePdf = "bang_ths.docx"` | Lỗi "Bằng cấp phải là tệp PDF" | Đúng như mong đợi |
| WB_UC1.31_16 | start → … → 31 → 33 → 34 → end | `workHistories = []` | Lỗi "Quá trình công tác không được để trống" | Đúng như mong đợi |
| WB_UC1.31_17 | start → … → 35 → 36 → 37 → end | `workplace = ""` | Lỗi "Quá trình công tác không được để trống" | Đúng như mong đợi |
| WB_UC1.31_19 | start → … → 36 → 38 → 39 → end | `job.to = "2008-09-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_20 | start → … → 38 → 40 → 41 → end | `job.to = "2008-09-01"` | Lỗi "Ngày kết thúc phải sau ngày bắt đầu" | Đúng như mong đợi |
| WB_UC1.31_21 | start → … → 40 → 35 → 42 → 43 → end | `certificates = []` | Lỗi "Thông tin chứng chỉ không được để trống" | Đúng như mong đợi |
| WB_UC1.31_22 | start → … → 44 → 45 → 46 → end | `cert.name = ""` | Lỗi "Thông tin chứng chỉ không được để trống" | Đúng như mong đợi |
| WB_UC1.31_25 | start → … → 45 → 47 → 48 → end | `cert.expiresOn = "2026-04-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_26 | start → … → 47 → 49 → 50 → end | `cert.expiresOn = "2024-05-09"` | Lỗi "Ngày hết hạn không được trước ngày cấp" | Đúng như mong đợi |
| WB_UC1.31_27 | start → … → 49 → 51 → 52 → end | `cert.pdfFile = "cc_b2.docx"` | Lỗi "Chứng chỉ phải là tệp PDF" | Đúng như mong đợi |
| WB_UC1.31_28 | start → … → 51 → 44 → 53 → 54 → 55 → 56 → end | `isForeigner = true`, `visaNo = ""` | Lỗi "Số Visa không được để trống" | Đúng như mong đợi |
| WB_UC1.31_29 | start → … → 55 → 57 → 58 → end | `isForeigner = true`, `visaExpiry = "2028-06-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_32 | start → … → 57 → 59 → 60 → end | `isForeigner = true`, `workPermitPdf = "gpld_anna.docx"` | Lỗi "Giấy phép lao động phải là tệp PDF" | Đúng như mong đợi |
| WB_UC1.31_33 | start → … → 61 → 62 → 63 → end | `nationalId = "034088034567"` (đã có) | Lỗi "Số CCCD/CMND đã tồn tại" | Đúng như mong đợi |
| WB_UC1.31_34 | start → … → 64 → 65 → 66 → 67 → end | `orgUnitId = "00000000-0000-4000-8000-000000000000"` | Lỗi "Đơn vị không tồn tại" | Đúng như mong đợi |
| WB_UC1.31_35 | start → … → 11 → … → 53 → 54 → 55 → 57 → 59 → 61 → 62 → 64 → 68..71 → end | `Anna Müller`, `gender = "NU"`, `.png`, người NN, `orgUnitId = ""` | Tạo thành công, `workStatus = pending`, chưa gắn ĐV | Đúng như mong đợi |

*Độ phức tạp cyclomatic:* N = 70 đỉnh (`start, 1..67, "68..71", end`), E = 100 cạnh → **V(G) = 100 − 70 + 2 = 32** (= 31 điểm quyết định + 1; các đường bỏ qua vòng lặp ngay lần đầu `35→42`, `44→53` bất khả thi vì câu 33, 42 đã chặn mảng rỗng).

*Kết luận C2:* bộ **29 ca** ở trên phủ **62/62 nhánh = 100%**.

**e) Đồ thị dòng điều khiển ứng với C3**

Tách các điều kiện phức hợp theo đánh giá tắt (`&&`, `||`): `11a/11b`, `14a/14b`, `38a/38b`, `45a/45b`, `47a/47b`, `57a/57b/57c`, `66a/66b` (tổng **39 điều kiện con**, 78 giá trị Đ/S).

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
    n4 -->|S| n6[6]
    n6 --> n7{7}
    n7 -->|Đ| n8[8]
    n7 -->|S| n9{9}
    n9 -->|Đ| n10[10]
    n9 -->|S| n11a{"11a: ≠ NAM"}
    n11a -->|Đ| n11b{"11b: ≠ NU"}
    n11a -->|S| n13[13]
    n11b -->|Đ| n12[12]
    n11b -->|S| n13
    n13 --> n14a{"14a: !CCCD"}
    n14a -->|Đ| n15[15]
    n14a -->|S| n14b{"14b: ≠ 12 số"}
    n14b -->|Đ| n15
    n14b -->|S| n16[16]
    n16 --> n17{17}
    n17 -->|Đ| n18[18]
    n17 -->|S| n19{19}
    n19 -->|Đ| n20[20]
    n19 -->|S| n21[21]
    n21 --> n22{22}
    n22 -->|Đ| n23[23]
    n22 -->|S| n24{24}
    n24 -->|Đ| n25[25]
    n24 -->|S| n26[26]
    n26 --> n27{27}
    n27 -->|Đ| n28[28]
    n27 -->|S| n29{29}
    n29 -->|Đ| n30[30]
    n29 -->|S| n31{31}
    n31 -->|Đ| n32[32]
    n31 -->|S| n33{33}
    n33 -->|Đ| n34[34]
    n33 -->|S| n35{35}
    n35 -->|Đ| n36{36}
    n35 -->|S| n42{42}
    n36 -->|Đ| n37[37]
    n36 -->|S| n38a{"38a: !date(from)"}
    n38a -->|Đ| n39[39]
    n38a -->|S| n38b{"38b: !date(to)"}
    n38b -->|Đ| n39
    n38b -->|S| n40{40}
    n40 -->|Đ| n41[41]
    n40 -->|S| n35
    n42 -->|Đ| n43[43]
    n42 -->|S| n44{44}
    n44 -->|Đ| n45a{"45a: !name"}
    n44 -->|S| n53{53}
    n45a -->|Đ| n46[46]
    n45a -->|S| n45b{"45b: !issuedBy"}
    n45b -->|Đ| n46
    n45b -->|S| n47a{"47a: !date(issued)"}
    n47a -->|Đ| n48[48]
    n47a -->|S| n47b{"47b: !date(exp)"}
    n47b -->|Đ| n48
    n47b -->|S| n49{49}
    n49 -->|Đ| n50[50]
    n49 -->|S| n51{51}
    n51 -->|Đ| n52[52]
    n51 -->|S| n44
    n53 -->|Đ| n54[54]
    n53 -->|S| n61[61]
    n54 --> n55{55}
    n55 -->|Đ| n56[56]
    n55 -->|S| n57a{"57a: !visaExp"}
    n57a -->|Đ| n58[58]
    n57a -->|S| n57b{"57b: !passExp"}
    n57b -->|Đ| n58
    n57b -->|S| n57c{"57c: !wpExp"}
    n57c -->|Đ| n58
    n57c -->|S| n59{59}
    n59 -->|Đ| n60[60]
    n59 -->|S| n61
    n61 --> n62{62}
    n62 -->|Đ| n63[63]
    n62 -->|S| n64{64}
    n64 -->|Đ| n65[65]
    n64 -->|S| n6871["68..71"]
    n65 --> n66a{"66a: !unit"}
    n66a -->|Đ| n67[67]
    n66a -->|S| n66b{"66b: ≠ active"}
    n66b -->|Đ| n67
    n66b -->|S| n6871
    n3 --> E(((end)))
    n5 --> E(((end)))
    n8 --> E(((end)))
    n10 --> E(((end)))
    n12 --> E(((end)))
    n15 --> E(((end)))
    n18 --> E(((end)))
    n20 --> E(((end)))
    n23 --> E(((end)))
    n25 --> E(((end)))
    n28 --> E(((end)))
    n30 --> E(((end)))
    n32 --> E(((end)))
    n34 --> E(((end)))
    n37 --> E(((end)))
    n39 --> E(((end)))
    n41 --> E(((end)))
    n43 --> E(((end)))
    n46 --> E(((end)))
    n48 --> E(((end)))
    n50 --> E(((end)))
    n52 --> E(((end)))
    n56 --> E(((end)))
    n58 --> E(((end)))
    n60 --> E(((end)))
    n63 --> E(((end)))
    n67 --> E(((end)))
    n6871 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 11a | `data.gender !== "NAM"` | WB_UC1.31_06, 35 | WB_UC1.31_01, 07..34 |
| 11b | `data.gender !== "NU"` | WB_UC1.31_06 | WB_UC1.31_35 |
| 14a | `!nationalId` | WB_UC1.31_07 | WB_UC1.31_01, 08..35 |
| 14b | `!/^\d{12}$/.test(nationalId)` | WB_UC1.31_08 | WB_UC1.31_01, 09..35 |
| 38a | `!isValidDate(cleanStr(job.from))` | WB_UC1.31_18 | WB_UC1.31_01, 19..35 |
| 38b | `!isValidDate(cleanStr(job.to))` | WB_UC1.31_19 | WB_UC1.31_01, 20..35 |
| 45a | `!cleanStr(cert.name)` | WB_UC1.31_22 | WB_UC1.31_01, 23..35 |
| 45b | `!cleanStr(cert.issuedBy)` | WB_UC1.31_23 | WB_UC1.31_01, 24..35 |
| 47a | `!isValidDate(cleanStr(cert.issuedOn))` | WB_UC1.31_24 | WB_UC1.31_01, 25..35 |
| 47b | `!isValidDate(cleanStr(cert.expiresOn))` | WB_UC1.31_25 | WB_UC1.31_01, 26..35 |
| 57a | `!isValidDate(cleanStr(data.visaExpiry))` | WB_UC1.31_29 | WB_UC1.31_30, 31, 32, 35 |
| 57b | `!isValidDate(cleanStr(data.passportExpiry))` | WB_UC1.31_30 | WB_UC1.31_31, 32, 35 |
| 57c | `!isValidDate(cleanStr(data.workPermitExpiry))` | WB_UC1.31_31 | WB_UC1.31_32, 35 |
| 66a | `!unit` | WB_UC1.31_34 | WB_UC1.31_01, 39 |
| 66b | `unit.status !== "active"` | WB_UC1.31_39 | WB_UC1.31_01 |
| 24 điều kiện đơn còn lại | *(2, 4, 7, 9, 17, 19, 22, 24, 27, 29, 31, 33, 35, 36, 40, 42, 44, 49, 51, 53, 55, 59, 62, 64)* | Như bảng C2 ở mục d | Như bảng C2 ở mục d |

*Bổ sung **7 ca** (`WB_UC1.31_08, 18, 23, 24, 30, 31, 39`) từ đồ thị mục e):*

| Mã ca (bổ sung cho C3) | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.31_08 | start → … → 13 → 14a → 14b → 15 → end | `nationalId = "00108501239A"` | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_18 | start → … → 35 → 36 → 38a → 39 → end | `job.from = "2008-02-30"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_23 | start → … → 44 → 45a → 45b → 46 → end | `cert.issuedBy = ""` | Lỗi "Thông tin chứng chỉ không được để trống" | Đúng như mong đợi |
| WB_UC1.31_24 | start → … → 45a → 45b → 47a → 48 → end | `cert.issuedOn = "2024-04-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_30 | start → … → 55 → 57a → 57b → 58 → end | `isForeigner = true`, `passportExpiry = "2028-02-30"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_31 | start → … → 57a → 57b → 57c → 58 → end | `isForeigner = true`, `workPermitExpiry = "2028/06/30"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_39 | start → … → 64 → 65 → 66a → 66b → 67 → end | `orgUnitId = "u-dissolved"` (đã giải thể) | Lỗi "Đơn vị không tồn tại" | Đúng như mong đợi |

*Kết luận C3:* bộ **36 ca** (`29 ca C2 + 7 ca C3`) phủ **78/78 giá trị điều kiện con = 100%**.

**g) Kiểm thử vòng lặp (`for` ở câu 35 và câu 44)**

Câu `33` và `42` chặn trường hợp mảng rỗng (`0` phần tử) trước khi vào vòng lặp (`WB_UC1.31_16`, `WB_UC1.31_21`), nên thân vòng lặp bắt đầu kiểm thử từ `1` và `2` lần lặp (bổ sung ca `WB_UC1.31_36` với 2 quá trình công tác và 2 chứng chỉ hợp lệ):

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.31_16 | start → … → 33 → 34 → end | `workHistories = []` (chặn 0 lần lặp CT) | Lỗi "Quá trình công tác không được để trống" | Đúng như mong đợi |
| WB_UC1.31_21 | start → … → 35 → 42 → 43 → end | `certificates = []` (chặn 0 lần lặp CC) | Lỗi "Thông tin chứng chỉ không được để trống" | Đúng như mong đợi |
| WB_UC1.31_01 | start → … → 35 → 36 → 38 → 40 → 35 → 42 → 44 → 45 → 47 → 49 → 51 → 44 → 53 → … → end | 1 quá trình CT + 1 chứng chỉ (1 lần lặp) | Tạo hồ sơ thành công (`CB2026015`) | Đúng như mong đợi |
| WB_UC1.31_36 | start → … → 35 → (36 → 38 → 40 → 35)×2 → 42 → 44 → (45 → 47 → 49 → 51 → 44)×2 → 53 → … → end | 2 quá trình CT + 2 chứng chỉ (2 lần lặp) | Tạo hồ sơ thành công, lưu đủ 2 CT và 2 CC | Đúng như mong đợi |

**h) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* gồm **74 đỉnh** (`1` là `def {data}`; đỉnh `2..36` ứng câu `1..35`; đỉnh `37` gán `job`; đỉnh `38..46` ứng câu `36..44`; đỉnh `47` gán `cert`; đỉnh `48..74` ứng câu `45..71`). Ánh xạ chi tiết: `2–35` (`1–34`), `36` (`for job`), `37` (`def job`), `38–46` (`36–44`), `47` (`def cert`), `48–74` (`45–71`).

```mermaid
---
config:
  layout: elk
---
flowchart TD
    n1["1: data"]
    n2["2: fullName"]
    n3{"3: Null"}
    n4(["4: throw"])
    n5{"5: Null"}
    n6(["6: throw"])
    n7["7: dob"]
    n8{"8: Null"}
    n9(["9: throw"])
    n10{"10: Null"}
    n11(["11: throw"])
    n12{"12: Null"}
    n13(["13: throw"])
    n14["14: nationalId"]
    n15{"15: Null"}
    n16(["16: throw"])
    n17["17: email"]
    n18{"18: Null"}
    n19(["19: throw"])
    n20{"20: Null"}
    n21(["21: throw"])
    n22["22: phone"]
    n23{"23: Null"}
    n24(["24: throw"])
    n25{"25: Null"}
    n26(["26: throw"])
    n27["27: missingOther"]
    n28{"28: Null"}
    n29(["29: throw"])
    n30{"30: Null"}
    n31(["31: throw"])
    n32{"32: Null"}
    n33(["33: throw"])
    n34{"34: Null"}
    n35(["35: throw"])
    n36{"36: Null (for CT)"}
    n37["37: job = next"]
    n38{"38: Null"}
    n39(["39: throw"])
    n40{"40: Null"}
    n41(["41: throw"])
    n42{"42: Null"}
    n43(["43: throw"])
    n44{"44: Null"}
    n45(["45: throw"])
    n46{"46: Null (for CC)"}
    n47["47: cert = next"]
    n48{"48: Null"}
    n49(["49: throw"])
    n50{"50: Null"}
    n51(["51: throw"])
    n52{"52: Null"}
    n53(["53: throw"])
    n54{"54: Null"}
    n55(["55: throw"])
    n56{"56: Null (NN?)"}
    n57["57: missingForeign"]
    n58{"58: Null"}
    n59(["59: throw"])
    n60{"60: Null"}
    n61(["61: throw"])
    n62{"62: Null"}
    n63(["63: throw"])
    n64["64: dup"]
    n65{"65: Null"}
    n66(["66: throw"])
    n67{"67: Null"}
    n68["68: unit"]
    n69{"69: Null"}
    n70(["70: throw"])
    n71["71: staffCode"]
    n72["72: emp"]
    n73["73: auditLog"]
    n74(["74: return emp"])
    n1 --> n2
    n2 --> n3
    n3 -->|"!fullName"| n4
    n3 -->|"~(!fullName)"| n5
    n5 -->|"!validName"| n6
    n5 -->|"validName"| n7
    n7 --> n8
    n8 -->|"!dob"| n9
    n8 -->|"~(!dob)"| n10
    n10 -->|"!validDate"| n11
    n10 -->|"validDate"| n12
    n12 -->|"~NAM & ~NU"| n13
    n12 -->|"NAM | NU"| n14
    n14 --> n15
    n15 -->|"!cccd"| n16
    n15 -->|"validCccd"| n17
    n17 --> n18
    n18 -->|"!email"| n19
    n18 -->|"~(!email)"| n20
    n20 -->|"!validEmail"| n21
    n20 -->|"validEmail"| n22
    n22 --> n23
    n23 -->|"!phone"| n24
    n23 -->|"~(!phone)"| n25
    n25 -->|"!validPhone"| n26
    n25 -->|"validPhone"| n27
    n27 --> n28
    n28 -->|"missingOther"| n29
    n28 -->|"~missingOther"| n30
    n30 -->|"!img"| n31
    n30 -->|"img"| n32
    n32 -->|"!pdf"| n33
    n32 -->|"pdf"| n34
    n34 -->|"len=0"| n35
    n34 -->|"len>0"| n36
    n36 -->|"còn job"| n37
    n36 -->|"hết job"| n44
    n37 --> n38
    n38 -->|"!place"| n39
    n38 -->|"place"| n40
    n40 -->|"!dates"| n41
    n40 -->|"dates"| n42
    n42 -->|"to<=from"| n43
    n42 -->|"to>from"| n36
    n44 -->|"len=0"| n45
    n44 -->|"len>0"| n46
    n46 -->|"còn cert"| n47
    n46 -->|"hết cert"| n56
    n47 --> n48
    n48 -->|"!name|by"| n49
    n48 -->|"ok"| n50
    n50 -->|"!dates"| n51
    n50 -->|"dates"| n52
    n52 -->|"exp<iss"| n53
    n52 -->|"exp>=iss"| n54
    n54 -->|"!pdf"| n55
    n54 -->|"pdf"| n46
    n56 -->|"isForeigner"| n57
    n56 -->|"~isForeigner"| n64
    n57 --> n58
    n58 -->|"missingF"| n59
    n58 -->|"~missingF"| n60
    n60 -->|"!datesF"| n61
    n60 -->|"datesF"| n62
    n62 -->|"!pdfF"| n63
    n62 -->|"pdfF"| n64
    n64 --> n65
    n65 -->|"dup"| n66
    n65 -->|"~dup"| n67
    n67 -->|"orgUnitId"| n68
    n67 -->|"~orgUnitId"| n71
    n68 --> n69
    n69 -->|"!unit | ≠active"| n70
    n69 -->|"active"| n71
    n71 --> n72
    n72 --> n73
    n73 --> n74
```

*Bảng 1 – def và c-use tại các đỉnh có định nghĩa/sử dụng (nhóm gọn theo câu lệnh mục a):*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | `data` | {} |
| 2, 7, 14, 17, 22, 27, 57 | `fullName` (`2`), `dob` (`7`), `nationalId` (`14`), `email` (`17`), `phone` (`22`), `missingOther` (`27`), `missingForeign` (`57`) | `data` |
| 37, 47 | `job` (`37`), `cert` (`47`) | `data` |
| 64, 68, 71 | `dup` (`64`), `unit` (`68`), `staffCode` (`71`) | `nationalId` (`64`), `data` (`68`), `{}` (`71`) |
| 72 | `emp` | `data, fullName, dob, email, phone, staffCode` |
| 73, 74 | {} | `emp` |
| Các đỉnh còn lại (`3..6`, …, `70`) | {} | {} (các đỉnh `Null` / `throw`) |

*Bảng 2 – điều kiện và p-use trên các cạnh rẽ nhánh:*

| Nhóm đỉnh quyết định | Điều kiện nhánh (Đ / S) | p-use(i, j) |
| :--- | :--- | :--- |
| `3, 5` / `8, 10` / `15` / `18, 20` / `23, 25` / `28` | kiểm tra chuỗi/định dạng từng biến đơn | `fullName`, `dob`, `nationalId`, `email`, `phone`, `missingOther` |
| `12, 30, 32, 34, 36, 44, 46, 56, 60, 62, 67` | giới tính, tệp, độ dài mảng, điều kiện lặp, `isForeigner`, ngày/PDF NN, `orgUnitId` | `data` |
| `38, 40, 42` / `48, 50, 52, 54` | kiểm tra phần tử trong vòng lặp `for` | `job` (`38, 40, 42`) / `cert` (`48, 50, 52, 54`) |
| `58` / `65` / `69` | `missingForeign` / `dup` / `!unit \|\| unit.status !== "active"` | `missingForeign` (`58`) / `dup` (`65`) / `unit` (`69`) |

*Các cặp def – use và du-path tiêu biểu của 14 biến:*

| # | Biến | Def tại | Use (c-use / p-use) | Du-path tiêu biểu |
| :---: | :--- | :---: | :--- | :--- |
| 1 | `data` | 1 | c-use `2,7,14,17,22,27,37,47,57,68,72`; p-use `12,30,32,34,36,44,46,56,60,62,67` | 4 `du-path` từ `1` tới `72` qua `(56 Đ/S) × (67 Đ/S)` |
| 2 | `fullName, dob, email, phone` | 2, 7, 17, 22 | p-use tương ứng; c-use `72` | 4 `du-path` tới `72` qua `(56 Đ/S) × (67 Đ/S)` |
| 3 | `nationalId` | 14 | p-use `15`; c-use `64` | `14-…-56(S)-64` (`P1`) và `14-…-56(Đ)-…-64` (`P29`) |
| 4 | `missingOther, missingForeign` | 27, 57 | p-use `28` / `58` | `27-28-29` / `27-28-30`; `57-58-59` / `57-58-60` |
| 5 | `job, cert` | 37, 47 | p-use `38,40,42` / `48,50,52,54` | Các đường 1 vòng lặp `37-…-36` / `47-…-46` |
| 6 | `dup, unit` | 64, 68 | p-use `65` / `69` | `64-65-66` / `64-65-67`; `68-69-70` / `68-69-71` |
| 7 | `staffCode, emp` | 71, 72 | c-use `72` / `73, 74` | `71-72` / `72-73-74` |

*Complete-path & hệ điều kiện giải nghiệm:* **P1 … P29** ứng đúng 29 đường C2 (`P1` đi `(56 S, 67 Đ)`, `P29` ứng `WB_UC1.31_35` đi `(56 Đ, 67 S)`), bổ sung **P30** (`!isForeigner && !orgUnitId`, nhánh `(56 S, 67 S)`) và **P31** (`isForeigner && orgUnitId = "u-cntt"`, nhánh `(56 Đ, 67 Đ)`) để phủ đủ 4 tổ hợp hai hình thoi song song `56 × 67`.

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `data` | {P1} | {P1, P29}: `P1` tới `2,7,14,17,22,27,37,47,68,72`; `P29` bổ sung `57`. | {P1, P6, P13, P14, P15, P19, P25, P26, P29}: phủ đủ 11 đỉnh `p-use` của `data`. | {P1, P6, P13, P14, P15, P19, P25, P26, P29, P30, P31}: `P1, P29, P30, P31` phủ đủ 4 đường `1 → 72` qua `56 × 67`. |
| `fullName, dob, email, phone` | {P1} | {P1} (`c-use 72`) | {P1..P5, P8..P11} (mỗi `p-use` lỗi 1 ca, nhánh Đạt ở `P1`). | {P1..P5, P8..P11, P29, P30, P31}: từ các `def` trước `56` tới `c-use 72` có 4 `du-path` qua `56 × 67`, nên phải kèm `P29, P30, P31`. |
| `nationalId` | {P1} | {P1} (`c-use 64`) | {P1, P7} (`15`) | {P1, P7, P29} (`P1` và `P29` phủ cả 2 nhánh của hình thoi `56` từ `14` tới `c-use 64`). |
| `missingOther, missingForeign` | {P1} / {P29} | không có `c-use` | {P1, P12} / {P24, P29} | {P1, P12} / {P24, P29} |
| `job, cert` | {P1} | không có `c-use` | {P1, P16..P18} / {P1, P20..P23} | {P1, P16..P18} / {P1, P20..P23} (mọi `du-path` nằm trong 1 lần lặp). |
| `dup, unit` | {P1} | không có `c-use` | {P1, P27} / {P1, P28} | {P1, P27} / {P1, P28} |
| `staffCode, emp` | {P1} | {P1} (`72, 73, 74`) | không có `p-use` | {P1}: mỗi biến chỉ có 1 `du-path` duy nhất trên `P1`. |

*Bảng ca kiểm thử dòng dữ liệu (31 ca đạt All-du-paths):*

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
| :--- | :--- | :--- | :--- | :--- |
| DF_UC1.31_01 | P1 (WB_UC1.31_01) | Dữ liệu chuẩn `HS_STD` (`orgUnitId = u-cntt`, `isForeigner = false`) | Tạo thành công, `staffCode = CB2026015`, `workStatus = pending`, audit `CREATE` | Đúng như mong đợi |
| DF_UC1.31_02 | P2 (WB_UC1.31_02) | `fullName = "   "` | Lỗi "Họ tên không được để trống" | Đúng như mong đợi |
| DF_UC1.31_03 | P3 (WB_UC1.31_03) | `fullName = "Lê Hoàng Long 2"` | Lỗi "Họ tên chỉ được chứa chữ cái và khoảng trắng" | Đúng như mong đợi |
| DF_UC1.31_04 | P4 (WB_UC1.31_04) | `dob = ""` | Lỗi "Ngày sinh không được để trống" | Đúng như mong đợi |
| DF_UC1.31_05 | P5 (WB_UC1.31_05) | `dob = "1985-02-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| DF_UC1.31_06 | P6 (WB_UC1.31_06) | `gender = ""` | Lỗi "Giới tính không được để trống" | Đúng như mong đợi |
| DF_UC1.31_07 | P7 (WB_UC1.31_07) | `nationalId = ""` | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| DF_UC1.31_08 | P8 (WB_UC1.31_09) | `email = ""` | Lỗi "Email không được để trống" | Đúng như mong đợi |
| DF_UC1.31_09 | P9 (WB_UC1.31_10) | `email = "long.lh@"` | Lỗi "Email không hợp lệ" | Đúng như mong đợi |
| DF_UC1.31_10 | P10 (WB_UC1.31_11) | `phone = ""` | Lỗi "SĐT liên hệ không được để trống" | Đúng như mong đợi |
| DF_UC1.31_11 | P11 (WB_UC1.31_12) | `phone = "09876abc01"` | Lỗi "Số điện thoại không hợp lệ (chỉ được nhập số)" | Đúng như mong đợi |
| DF_UC1.31_12 | P12 (WB_UC1.31_13) | `portraitFile = ""` | Lỗi "Ảnh chân dung không được để trống" | Đúng như mong đợi |
| DF_UC1.31_13 | P13 (WB_UC1.31_14) | `portraitFile = "chan_dung.pdf"` | Lỗi "Ảnh chân dung phải là tệp .jpg hoặc .png" | Đúng như mong đợi |
| DF_UC1.31_14 | P14 (WB_UC1.31_15) | `degreePdf = "bang_ths.docx"` | Lỗi "Bằng cấp phải là tệp PDF" | Đúng như mong đợi |
| DF_UC1.31_15 | P15 (WB_UC1.31_16) | `workHistories = []` | Lỗi "Quá trình công tác không được để trống" | Đúng như mong đợi |
| DF_UC1.31_16 | P16 (WB_UC1.31_17) | `workplace = ""` | Lỗi "Quá trình công tác không được để trống" | Đúng như mong đợi |
| DF_UC1.31_17 | P17 (WB_UC1.31_19) | `job.to = "2008-09-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| DF_UC1.31_18 | P18 (WB_UC1.31_20) | `job.to = "2008-09-01"` | Lỗi "Ngày kết thúc phải sau ngày bắt đầu" | Đúng như mong đợi |
| DF_UC1.31_19 | P19 (WB_UC1.31_21) | `certificates = []` | Lỗi "Thông tin chứng chỉ không được để trống" | Đúng như mong đợi |
| DF_UC1.31_20 | P20 (WB_UC1.31_22) | `cert.name = ""` | Lỗi "Thông tin chứng chỉ không được để trống" | Đúng như mong đợi |
| DF_UC1.31_21 | P21 (WB_UC1.31_25) | `cert.expiresOn = "2026-04-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| DF_UC1.31_22 | P22 (WB_UC1.31_26) | `cert.expiresOn = "2024-05-09"` | Lỗi "Ngày hết hạn không được trước ngày cấp" | Đúng như mong đợi |
| DF_UC1.31_23 | P23 (WB_UC1.31_27) | `cert.pdfFile = "cc_b2.docx"` | Lỗi "Chứng chỉ phải là tệp PDF" | Đúng như mong đợi |
| DF_UC1.31_24 | P24 (WB_UC1.31_28) | `isForeigner = true`, `visaNo = ""` | Lỗi "Số Visa không được để trống" | Đúng như mong đợi |
| DF_UC1.31_25 | P25 (WB_UC1.31_29) | `isForeigner = true`, `visaExpiry = "2028-06-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| DF_UC1.31_26 | P26 (WB_UC1.31_32) | `isForeigner = true`, `workPermitPdf = "gpld_anna.docx"` | Lỗi "Giấy phép lao động phải là tệp PDF" | Đúng như mong đợi |
| DF_UC1.31_27 | P27 (WB_UC1.31_33) | `nationalId = "034088034567"` (đã có) | Lỗi "Số CCCD/CMND đã tồn tại" | Đúng như mong đợi |
| DF_UC1.31_28 | P28 (WB_UC1.31_34) | `orgUnitId = "00000000-0000-4000-8000-000000000000"` | Lỗi "Đơn vị không tồn tại" | Đúng như mong đợi |
| DF_UC1.31_29 | P29 (WB_UC1.31_35) | `Anna Müller`, `gender = "NU"`, `.png`, người NN, `orgUnitId = ""` | Tạo thành công, `workStatus = pending`, chưa gắn ĐV | Đúng như mong đợi |
| DF_UC1.31_30 | P30 (56 S, 67 S) | `isForeigner = false`, `visaNo = "OLD_VISA"`, `orgUnitId = ""` | Thành công, bỏ 7 trường mở rộng | Đúng như mong đợi |
| DF_UC1.31_31 | P31 (56 Đ, 67 Đ) | `isForeigner = true`, `nationalId = "276090012302"`, `orgUnitId = "u-cntt"` | Thành công, gọi `findOrgUnit("u-cntt")` | Đúng như mong đợi |

*Kết luận dòng dữ liệu:* bộ 31 ca **{DF_UC1.31_01 … DF_UC1.31_31}** (`29` ca trùng C2 + `2` ca mới `DF_UC1.31_30, 31`) đạt **All-du-paths** cho cả 14 biến.

---


### KIỂM THỬ HỘP TRẮNG - USE CASE 1.33: ĐÁNH DẤU THÔI VIỆC NHÂN SỰ

*Hàm được phân tích (mã đầy đủ theo đặc tả UC 1.33):* `terminateEmployee(id, data)` – kiểm tra tồn tại và trạng thái (`RB1`), kiểm tra `X3`, `X4`, chức vụ `X1(2)` và `X5` theo đúng thứ tự `RB4`, cập nhật hồ sơ, kết thúc hợp đồng (`valid` / `renewal`), khóa tài khoản (`RB5`). Điểm cuối API tham chiếu: `POST /api/employees/:id/terminate`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function terminateEmployee(id, data) {
  const emp = await db.findEmployee(id);                                 // 1
  if (!emp)                                                              // 2
    throw new Error("Không tìm thấy hồ sơ nhân sự");                     // 3
  if (emp.workStatus === "terminated")                                   // 4
    throw new Error("Nhân sự này đã được đánh dấu thôi việc trước đó."); // 5
  const terminatedOn = cleanStr(data.terminatedOn);                      // 6
  if (!terminatedOn)                                                     // 7
    throw new Error("Ngày thôi việc không được để trống");               // 8
  if (!isValidDate(terminatedOn))                                        // 9
    throw new Error("Ngày thôi việc không hợp lệ");                      // 10
  const reason = cleanStr(data.reason);                                  // 11
  if (!reason)                                                           // 12
    throw new Error("Lý do thôi việc không được để trống");              // 13
  if (reason.length > 1000)                                              // 14
    throw new Error("Lý do thôi việc không được quá 1000 ký tự");        // 15
  if (emp.isManager)                                                     // 16
    throw new Error("Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."); // 17
  let liquidationReason = null;                           // 18
  if (emp.contractStatus === "valid") {                                  // 19
    const liq = cleanStr(data.contractLiquidationReason);                // 20
    if (!liq)                                                            // 21
      throw new Error("Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."); // 22
    if (liq.length > 1000)                                               // 23
      throw new Error("Lý do thanh lý hợp đồng không được quá 1000 ký tự"); // 24
    liquidationReason = liq;                                             // 25
  }
  await db.updateEmployee(id, {
    workStatus: "terminated", terminatedOn, reason, orgUnitId: null, contractLiquidationReason: liquidationReason,
  });                                                                    // 26
  if (emp.contractStatus === "valid" || emp.contractStatus === "renewal") // 27
    await db.expireContracts(id);                                        // 28
  await db.lockUserAccount(id);                                          // 29
  return { message: "Đánh dấu thôi việc thành công" };                   // 30
}
```

*Tiền đề của hàm `terminateEmployee`:* CB2025107 "Lê Hoàng Long" (`working`, HĐ `valid`), CB2025102 "Trần Minh Đức" (`working`, HĐ `renewal`), CB2025104 "Phạm Thị Dung" (`pending`, HĐ `none`), CB2025105 "Nguyễn Thị Hoa" (`terminated`), CB2025101 "Nguyễn Văn An" (Trưởng khoa).

*Đối chiếu mã nguồn với đặc tả (`RB1–RB5` và `X1–X5`):*
- `RB1` *(câu 1–5 – `X1(1)`)*: truy vấn `db.findEmployee(id)` (`1`), chặn nếu không tìm thấy (`2–3`) hoặc đã `"terminated"` (`4–5`).
- `RB3` *(nút "Hủy")*: đóng hộp thoại trên giao diện trước khi gọi hàm.
- `RB2` & `RB4` *(câu 6–25 – `X3 → X4 → X1(2) → X5`)*: kiểm tra `X3` (`6–10`), `X4` đã `trim()` và ≤ 1000 (`11–15`), chức vụ `emp.isManager` (`16–17`), rồi chỉ khi `emp.contractStatus === "valid"` (`19`) mới kiểm tra `X5` đã `trim()` và ≤ 1000 (`20–25`).
- `RB5` *(câu 26–30)*: cập nhật `{ workStatus: "terminated", terminatedOn, reason, orgUnitId: null, contractLiquidationReason }` (`26`), chỉ gọi `db.expireContracts(id)` khi `contractStatus` là `"valid"` hoặc `"renewal"` (`27–28`), gọi `db.lockUserAccount(id)` (`29`) và trả kết quả (`30`).

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ"| n3[3]
    n2 -->|"S"| n4{4}
    n4 -->|"Đ"| n5[5]
    n4 -->|"S"| n6[6]
    n6 --> n7{7}
    n7 -->|"Đ"| n8[8]
    n7 -->|"S"| n9{9}
    n9 -->|"Đ"| n10[10]
    n9 -->|"S"| n11[11]
    n11 --> n12{12}
    n12 -->|"Đ"| n13[13]
    n12 -->|"S"| n14{14}
    n14 -->|"Đ"| n15[15]
    n14 -->|"S"| n16{16}
    n16 -->|"Đ"| n17[17]
    n16 -->|"S"| n18[18]
    n18 --> n19{19}
    n19 -->|"Đ: HĐ valid"| n20[20]
    n19 -->|"S: HĐ khác"| n26[26]
    n20 --> n21{21}
    n21 -->|"Đ"| n22[22]
    n21 -->|"S"| n23{23}
    n23 -->|"Đ"| n24[24]
    n23 -->|"S"| n25[25]
    n25 --> n26
    n26 --> n27{27}
    n27 -->|"Đ: valid | renewal"| n28[28]
    n27 -->|"S: none | expired"| n2930["29,30"]
    n28 --> n2930
    n3 --> E(((end)))
    n5 --> E
    n8 --> E
    n10 --> E
    n13 --> E
    n15 --> E
    n17 --> E
    n22 --> E
    n24 --> E
    n2930 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 9 lệnh `throw` (`3, 5, 8, 10, 13, 15, 17, 22, 24`) nằm trên 9 nhánh thoát riêng; `WB_UC1.33_01` đi nhánh `valid` phủ các câu còn lại; `WB_UC1.33_12` đi nhánh `none` (`19` Sai, `27` Sai) bảo đảm nhánh thoát cuối cũng kiểm tra không gọi `expireContracts`.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.33_01 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 18 → 19 → 20 → 21 → 23 → 25 → 26 → 27 → 28 → 29,30 → end | `id` = LONG (HĐ `valid`), `terminatedOn = "2026-09-30"`, `reason = "Định cư nước ngoài"`, `contractLiquidationReason = " " + T×500 + " "` | "Đánh dấu thôi việc thành công"; lưu `reason`, `contractLiquidationReason` đã trim, `orgUnitId = null`; gọi `expireContracts`, `lockUserAccount` | Đúng như mong đợi |
| WB_UC1.33_02 | start → 1 → 2 → 3 → end | `id` = "00000000-0000-4000-8000-000000000000" | Lỗi "Không tìm thấy hồ sơ nhân sự" | Đúng như mong đợi |
| WB_UC1.33_03 | start → 1 → 2 → 4 → 5 → end | `id` = HOA (`terminated`) | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." | Đúng như mong đợi |
| WB_UC1.33_04 | start → 1 → 2 → 4 → 6 → 7 → 8 → end | `id` = AN (Trưởng khoa), `terminatedOn = ""` (`RB4`) | Lỗi "Ngày thôi việc không được để trống" | Đúng như mong đợi |
| WB_UC1.33_05 | start → 1 → 2 → 4 → 6 → 7 → 9 → 10 → end | `id` = MAI, `terminatedOn = "2026-09-31"` | Lỗi "Ngày thôi việc không hợp lệ" | Đúng như mong đợi |
| WB_UC1.33_06 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 13 → end | `id` = MAI, `terminatedOn = "2026-09-30"`, `reason = "   "` | Lỗi "Lý do thôi việc không được để trống" | Đúng như mong đợi |
| WB_UC1.33_07 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 15 → end | `id` = MAI, `reason = L×1001` | Lỗi "Lý do thôi việc không được quá 1000 ký tự" | Đúng như mong đợi |
| WB_UC1.33_08 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 17 → end | `id` = AN, `reason = "Nghỉ hưu"`, `contractLiquidationReason = ""` | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đúng như mong đợi |
| WB_UC1.33_09 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 18 → 19 → 20 → 21 → 22 → end | `id` = LONG (HĐ `valid`), thiếu khóa hoặc `contractLiquidationReason = "   "` | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." | Đúng như mong đợi |
| WB_UC1.33_10 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 18 → 19 → 20 → 21 → 23 → 24 → end | `id` = LONG, `contractLiquidationReason = T×1001` | Lỗi "Lý do thanh lý hợp đồng không được quá 1000 ký tự" | Đúng như mong đợi |
| WB_UC1.33_12 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 18 → 19 → 26 → 27 → 29,30 → end | `id` = DUNG (HĐ `none`), `terminatedOn = "2026-09-30"`, `reason = "Không nhận việc"` | "Đánh dấu thôi việc thành công"; **không** gọi `expireContracts`; gọi `lockUserAccount` | Đúng như mong đợi |

*Kết luận C1:* bộ **11 ca** (`WB_UC1.33_01..10, 12`) phủ **30/30 câu lệnh = 100%**.

**d) Độ đo C2 – bao phủ nhánh**

*Độ phức tạp cyclomatic:* N = 31 đỉnh, E = 41 cạnh → **V(G) = 41 − 31 + 2 = 12** (= 11 điểm quyết định + 1; tổ hợp `19 = Đ` với `27 = S` bất khả thi vì `contractStatus === "valid"` kéo theo `27` luôn Đúng).

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!emp` | WB_UC1.33_02 | WB_UC1.33_01, 03..10, 12 |
| 4 | `emp.workStatus === "terminated"` | WB_UC1.33_03 | WB_UC1.33_01, 04..10, 12 |
| 7 | `!terminatedOn` | WB_UC1.33_04 | WB_UC1.33_01, 05..10, 12 |
| 9 | `!isValidDate(terminatedOn)` | WB_UC1.33_05 | WB_UC1.33_01, 06..10, 12 |
| 12 | `!reason` | WB_UC1.33_06 | WB_UC1.33_01, 07..10, 12 |
| 14 | `reason.length > 1000` | WB_UC1.33_07 | WB_UC1.33_01, 08..10, 12 |
| 16 | `emp.isManager` | WB_UC1.33_08 | WB_UC1.33_01, 09, 10, 12 |
| 19 | `emp.contractStatus === "valid"` | WB_UC1.33_01, 09, 10 | WB_UC1.33_12 |
| 21 | `!liq` | WB_UC1.33_09 | WB_UC1.33_01, 10 |
| 23 | `liq.length > 1000` | WB_UC1.33_10 | WB_UC1.33_01 |
| 27 | `contractStatus === "valid" \|\| contractStatus === "renewal"` | WB_UC1.33_01 | WB_UC1.33_12 |

*Bảng ca kiểm thử C2 (11 ca phủ 22/22 nhánh):*

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.33_01 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 18 → 19 → 20 → 21 → 23 → 25 → 26 → 27 → 28 → 29,30 → end | `id` = LONG (HĐ `valid`), `terminatedOn = "2026-09-30"`, `reason = "Định cư nước ngoài"`, `contractLiquidationReason = " " + T×500 + " "` | "Đánh dấu thôi việc thành công"; lưu `reason`, `contractLiquidationReason` đã trim, `orgUnitId = null`; gọi `expireContracts`, `lockUserAccount` | Đúng như mong đợi |
| WB_UC1.33_02 | start → 1 → 2 → 3 → end | `id` = "00000000-0000-4000-8000-000000000000" | Lỗi "Không tìm thấy hồ sơ nhân sự" | Đúng như mong đợi |
| WB_UC1.33_03 | start → 1 → 2 → 4 → 5 → end | `id` = HOA (`terminated`) | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." | Đúng như mong đợi |
| WB_UC1.33_04 | start → 1 → 2 → 4 → 6 → 7 → 8 → end | `id` = AN (Trưởng khoa), `terminatedOn = ""` (`RB4`) | Lỗi "Ngày thôi việc không được để trống" | Đúng như mong đợi |
| WB_UC1.33_05 | start → 1 → 2 → 4 → 6 → 7 → 9 → 10 → end | `id` = MAI, `terminatedOn = "2026-09-31"` | Lỗi "Ngày thôi việc không hợp lệ" | Đúng như mong đợi |
| WB_UC1.33_06 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 13 → end | `id` = MAI, `terminatedOn = "2026-09-30"`, `reason = "   "` | Lỗi "Lý do thôi việc không được để trống" | Đúng như mong đợi |
| WB_UC1.33_07 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 15 → end | `id` = MAI, `reason = L×1001` | Lỗi "Lý do thôi việc không được quá 1000 ký tự" | Đúng như mong đợi |
| WB_UC1.33_08 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 17 → end | `id` = AN, `reason = "Nghỉ hưu"`, `contractLiquidationReason = ""` | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đúng như mong đợi |
| WB_UC1.33_09 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 18 → 19 → 20 → 21 → 22 → end | `id` = LONG (HĐ `valid`), thiếu khóa hoặc `contractLiquidationReason = "   "` | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." | Đúng như mong đợi |
| WB_UC1.33_10 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 18 → 19 → 20 → 21 → 23 → 24 → end | `id` = LONG, `contractLiquidationReason = T×1001` | Lỗi "Lý do thanh lý hợp đồng không được quá 1000 ký tự" | Đúng như mong đợi |
| WB_UC1.33_12 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 18 → 19 → 26 → 27 → 29,30 → end | `id` = DUNG (HĐ `none`), `terminatedOn = "2026-09-30"`, `reason = "Không nhận việc"` | "Đánh dấu thôi việc thành công"; **không** gọi `expireContracts`; gọi `lockUserAccount` | Đúng như mong đợi |

*Kết luận C2:* bộ **11 ca** ở trên phủ **22/22 nhánh = 100%**.

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 27 tách thành **27a** `emp.contractStatus === "valid"` và **27b** `emp.contractStatus === "renewal"` (12 điều kiện con, 24 giá trị Đ/S).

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
    n4 -->|S| n6[6]
    n6 --> n7{7}
    n7 -->|Đ| n8[8]
    n7 -->|S| n9{9}
    n9 -->|Đ| n10[10]
    n9 -->|S| n11[11]
    n11 --> n12{12}
    n12 -->|Đ| n13[13]
    n12 -->|S| n14{14}
    n14 -->|Đ| n15[15]
    n14 -->|S| n16{16}
    n16 -->|Đ| n17[17]
    n16 -->|S| n18[18]
    n18 --> n19{19}
    n19 -->|Đ| n20[20]
    n19 -->|S| n26[26]
    n20 --> n21{21}
    n21 -->|Đ| n22[22]
    n21 -->|S| n23{23}
    n23 -->|Đ| n24[24]
    n23 -->|S| n25[25]
    n25 --> n26
    n26 --> n27a{"27a: valid"}
    n27a -->|Đ| n28[28]
    n27a -->|S| n27b{"27b: renewal"}
    n27b -->|Đ| n28
    n27b -->|S| n2930["29,30"]
    n28 --> n2930
    n3 --> E(((end)))
    n5 --> E
    n8 --> E
    n10 --> E
    n13 --> E
    n15 --> E
    n17 --> E
    n22 --> E
    n24 --> E
    n2930 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 27a | `emp.contractStatus === "valid"` | WB_UC1.33_01 | WB_UC1.33_11, 12 |
| 27b | `emp.contractStatus === "renewal"` | WB_UC1.33_11 | WB_UC1.33_12 |
| 10 điều kiện đơn còn lại | *(2, 4, 7, 9, 12, 14, 16, 19, 21, 23)* | Như bảng C2 ở mục d | Như bảng C2 ở mục d |

*Bổ sung **WB_UC1.33_11** (HĐ `"Chờ gia hạn"`) để phủ `27a = S, 27b = Đ`:*

| Mã ca (bổ sung cho C3) | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.33_11 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 18 → 19 → 26 → 27a → 27b → 28 → 29,30 → end | `id` = DUC (HĐ `renewal`), `terminatedOn = "2026-09-30"`, `reason = "Chuyển công tác"` | "Đánh dấu thôi việc thành công"; `contractLiquidationReason = null`; gọi `expireContracts`, `lockUserAccount` | Đúng như mong đợi |

*Kết luận C3:* bộ 12 ca **{WB_UC1.33_01 … WB_UC1.33_12}** phủ **24/24 giá trị điều kiện con = 100%**.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* gồm **31 đỉnh** (`1` là `def` của `id, data`; đỉnh `2 … 31` tương ứng câu lệnh `1 … 30` ở mục a; đỉnh kết thúc là `4, 6, 9, 11, 14, 16, 18, 23, 25` và `31`).

```mermaid
---
config:
  layout: elk
---
flowchart TD
    n1["1: id, data"] --> n2["2: emp = findEmployee(id)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!emp"| n4(["4: throw"])
    n3 -->|"emp"| n5{"5: Null"}
    n5 -->|"terminated"| n6(["6: throw"])
    n5 -->|"~terminated"| n7["7: terminatedOn = cleanStr()"]
    n7 --> n8{"8: Null"}
    n8 -->|"!terminatedOn"| n9(["9: throw"])
    n8 -->|"terminatedOn"| n10{"10: Null"}
    n10 -->|"!validDate"| n11(["11: throw"])
    n10 -->|"validDate"| n12["12: reason = cleanStr()"]
    n12 --> n13{"13: Null"}
    n13 -->|"!reason"| n14(["14: throw"])
    n13 -->|"reason"| n15{"15: Null"}
    n15 -->|"len>1000"| n16(["16: throw"])
    n15 -->|"len<=1000"| n17{"17: Null"}
    n17 -->|"isManager"| n18(["18: throw"])
    n17 -->|"~isManager"| n19["19: liquidationReason = null"]
    n19 --> n20{"20: Null"}
    n20 -->|"valid"| n21["21: liq = cleanStr()"]
    n20 -->|"~valid"| n27["27: updateEmployee"]
    n21 --> n22{"22: Null"}
    n22 -->|"!liq"| n23(["23: throw"])
    n22 -->|"liq"| n24{"24: Null"}
    n24 -->|"len>1000"| n25(["25: throw"])
    n24 -->|"len<=1000"| n26["26: liquidationReason = liq"]
    n26 --> n27
    n27 --> n28{"28: Null"}
    n28 -->|"valid | renewal"| n29["29: expireContracts"]
    n28 -->|"none | expired"| n30["30: lockUserAccount"]
    n29 --> n30
    n30 --> n31(["31: return"])
```

*Bảng 1 – def và c-use của các đỉnh (7 biến của hàm):*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {id, data} | {} |
| 2 | {emp} | {id} |
| 7 | {terminatedOn} | {data} |
| 12 | {reason} | {data} |
| 19 | {liquidationReason} | {} |
| 21 | {liq} | {data} |
| 26 | {liquidationReason} | {liq} |
| 27 | {} | {id, terminatedOn, reason, liquidationReason} |
| 29, 30 | {} | {id} |
| Các đỉnh còn lại (`3..6`, …, `31`) | {} | {} (`Null` / `throw` / `return`) |

*Bảng 2 – điều kiện và p-use trên các cạnh rẽ nhánh:*

| Cạnh (i, j) | Điều kiện (Đ / S) | p-use(i, j) |
| :---: | :--- | :--- |
| `(3, 4) / (3, 5)` | `!emp` / `emp` | {emp} |
| `(5, 6) / (5, 7)` | `workStatus === "terminated"` / ngược lại | {emp} |
| `(8, 9) / (8, 10)` | `!terminatedOn` / ngược lại | {terminatedOn} |
| `(10, 11) / (10, 12)` | `!isValidDate(terminatedOn)` / ngược lại | {terminatedOn} |
| `(13, 14) / (13, 15)` | `!reason` / ngược lại | {reason} |
| `(15, 16) / (15, 17)` | `reason.length > 1000` / ngược lại | {reason} |
| `(17, 18) / (17, 19)` | `emp.isManager` / ngược lại | {emp} |
| `(20, 21) / (20, 27)` | `contractStatus === "valid"` / ngược lại | {emp} |
| `(22, 23) / (22, 24)` | `!liq` / ngược lại | {liq} |
| `(24, 25) / (24, 26)` | `liq.length > 1000` / ngược lại | {liq} |
| `(28, 29) / (28, 30)` | `valid \|\| renewal` / `none \|\| expired` | {emp} |

*Các cặp def – use và du-path theo 7 biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | `id` | 1 | c-use `2, 27, 29, 30` | `1-2`; từ `1` tới `27, 29, 30` qua nhánh `20 Đ` (`P1`), `20 S` (`P11`) và `28 S` (`P12`) |
| 2 | `data` | 1 | c-use `7, 12, 21` | `1-…-7`, `1-…-12`, `1-…-21` (`P1`) |
| 3 | `emp` | 2 | p-use `3, 5, 17, 20, 28` | `2-3-4`/`2-3-5`, `…-5-6`/`5-7`, `…-17-18`/`17-19`, `…-20-21`/`20-27`, `…-28-29`/`28-30` |
| 4 | `terminatedOn` | 7 | p-use `8, 10`; c-use `27` | `7-8-9`, `7-8-10-11`, `7-…-20(Đ)-…-27` (`P1`), `7-…-20(S)-27` (`P11`) |
| 5 | `reason` | 12 | p-use `13, 15`; c-use `27` | `12-13-14`, `12-13-15-16`, `12-…-20(Đ)-…-27` (`P1`), `12-…-20(S)-27` (`P11`) |
| 6 | `liquidationReason` | 19 / 26 | c-use `27` | `19-20-27` (def-clear qua `~valid`, `P11`) / `26-27` (`P1`) |
| 7 | `liq` | 21 | p-use `22, 24`; c-use `26` | `21-22-23`, `21-22-24-25`, `21-22-24-26` |

*Complete-path & hệ điều kiện giải nghiệm:* **P1 … P12** ứng với đúng 12 ca `WB_UC1.33_01 … WB_UC1.33_12` (`P1`: `emp` hợp lệ HĐ `valid` + `liq` hợp lệ; `P2..P10`: lần lượt vi phạm từng điều kiện tại `3, 5, 8, 10, 13, 15, 17, 22, 24`; `P11`: HĐ `renewal` đi `19-20-27-28-29-30-31`; `P12`: HĐ `none` đi `19-20-27-28-30-31`).

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `id` | {P1} | {P1, P12} (`2, 27, 29, 30`) | không có `p-use` | {P1, P11, P12} |
| `data` | {P1} | {P1} (`7, 12, 21`) | không có `p-use` | {P1} (`7, 12, 21`) |
| `emp` | {P1} | không có `c-use` | {P1..P3, P8, P11, P12}: phủ đủ **5 đỉnh `p-use`** (`3, 5, 17, 20, 28` – 10 cạnh rẽ nhánh). | {P1..P3, P8, P11, P12}: trùng All-p-uses. |
| `terminatedOn` | {P1} | {P1, P11, P12} (`27`) | {P1, P4, P5} (`8, 10`) | {P1, P4, P5, P11, P12} |
| `reason` | {P1} | {P1, P11, P12} (`27`) | {P1, P6, P7} (`13, 15`) | {P1, P6, P7, P11, P12} |
| `liquidationReason` | {P1, P11} (`def 26`, `def 19`) | {P1, P11} (`27`) | không có `p-use` | {P1, P11}: `26-27` và `19-20-27` (def-clear). |
| `liq` | {P1} | {P1} (`26`) | {P1, P9, P10} (`22, 24`) | {P1, P9, P10} |

*Bảng ca kiểm thử dòng dữ liệu (12 ca đạt All-du-paths):*

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
| :--- | :--- | :--- | :--- | :--- |
| DF_UC1.33_01 | P1 (WB_UC1.33_01) | `id` = LONG (HĐ `valid`), `terminatedOn = "2026-09-30"`, `reason = "Định cư nước ngoài"`, `contractLiquidationReason = " " + T×500 + " "` | "Đánh dấu thôi việc thành công"; lưu `reason`, `contractLiquidationReason` đã trim, `orgUnitId = null`; gọi `expireContracts`, `lockUserAccount` | Đúng như mong đợi |
| DF_UC1.33_02 | P2 (WB_UC1.33_02) | `id` = "00000000-0000-4000-8000-000000000000" | Lỗi "Không tìm thấy hồ sơ nhân sự" | Đúng như mong đợi |
| DF_UC1.33_03 | P3 (WB_UC1.33_03) | `id` = HOA (`terminated`) | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." | Đúng như mong đợi |
| DF_UC1.33_04 | P4 (WB_UC1.33_04) | `id` = AN (Trưởng khoa), `terminatedOn = ""` (`RB4`) | Lỗi "Ngày thôi việc không được để trống" | Đúng như mong đợi |
| DF_UC1.33_05 | P5 (WB_UC1.33_05) | `id` = MAI, `terminatedOn = "2026-09-31"` | Lỗi "Ngày thôi việc không hợp lệ" | Đúng như mong đợi |
| DF_UC1.33_06 | P6 (WB_UC1.33_06) | `id` = MAI, `terminatedOn = "2026-09-30"`, `reason = "   "` | Lỗi "Lý do thôi việc không được để trống" | Đúng như mong đợi |
| DF_UC1.33_07 | P7 (WB_UC1.33_07) | `id` = MAI, `reason = L×1001` | Lỗi "Lý do thôi việc không được quá 1000 ký tự" | Đúng như mong đợi |
| DF_UC1.33_08 | P8 (WB_UC1.33_08) | `id` = AN, `reason = "Nghỉ hưu"`, `contractLiquidationReason = ""` | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đúng như mong đợi |
| DF_UC1.33_09 | P9 (WB_UC1.33_09) | `id` = LONG (HĐ `valid`), thiếu khóa hoặc `contractLiquidationReason = "   "` | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." | Đúng như mong đợi |
| DF_UC1.33_10 | P10 (WB_UC1.33_10) | `id` = LONG, `contractLiquidationReason = T×1001` | Lỗi "Lý do thanh lý hợp đồng không được quá 1000 ký tự" | Đúng như mong đợi |
| DF_UC1.33_11 | P11 (WB_UC1.33_11) | `id` = DUC (HĐ `renewal`), `terminatedOn = "2026-09-30"`, `reason = "Chuyển công tác"` | "Đánh dấu thôi việc thành công"; `contractLiquidationReason = null`; gọi `expireContracts`, `lockUserAccount` | Đúng như mong đợi |
| DF_UC1.33_12 | P12 (WB_UC1.33_12) | `id` = DUNG (HĐ `none`), `terminatedOn = "2026-09-30"`, `reason = "Không nhận việc"` | "Đánh dấu thôi việc thành công"; **không** gọi `expireContracts`; gọi `lockUserAccount` | Đúng như mong đợi |

*Kết luận dòng dữ liệu:* bộ 12 ca **{DF_UC1.33_01 … DF_UC1.33_12}** (trùng `WB_UC1.33_01 … WB_UC1.33_12`) đạt **All-du-paths** cho cả 7 biến.

---

**Tổng hợp kiểm thử hộp trắng – Ngô Quang Tùng (2351170631)**

| Use Case | Hàm | Số ca | C1 | C2 | C3 | Dòng dữ liệu |
|---|---|---|---|---|---|---|
| 1.29 Tìm kiếm hồ sơ nhân sự | `searchEmployees()` | 6 + 7 vòng lặp + 1 DF = 14 | 10/10 = 100% | 6/6 = 100% | 8/8 = 100% | V(G) = 4; 7 biến, 4 ca DF (1 mới) – All-du-paths |
| 1.31 Thêm mới hồ sơ nhân sự | `createEmployee()` | 36 + 1 vòng lặp + 2 DF = 39 | 71/71 = 100% | 62/62 = 100% | 78/78 = 100% | V(G) = 32; 14 biến, 31 ca DF (2 mới) – All-du-paths |
| 1.33 Đánh dấu thôi việc nhân sự | `terminateEmployee()` | 12 | 30/30 = 100% | 22/22 = 100% | 24/24 = 100% | V(G) = 12; 7 biến, 12 ca DF (trùng WB) – All-du-paths |
| **Tổng** | | **65** | | | | |
