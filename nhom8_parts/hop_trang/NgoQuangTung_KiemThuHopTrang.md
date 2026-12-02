**Ngô Quang Tùng – 2351170631**

**Phân hệ: Hồ sơ Nhân sự & Thôi việc**

**Kiểm thử hộp trắng (White-box testing)**

*Quy ước:* `db.xxx()` là hàm truy vấn CSDL và `isValidFullName()`, `isValidDate()`, `isValidEmail()`, `isValidPhone()`, `isImageFile()`, `isPdfFile()`, `missingRequiredOtherField()`, `missingForeignField()` là các hàm xử lý thuần trong `helpers.ts`; mỗi lời gọi là 1 câu lệnh (không ghép thân hàm được gọi vào đồ thị). Trong CFG, các câu lệnh tuần tự liền nhau được gộp thành một đỉnh và mọi `throw` / `return` nối về đỉnh `end`; số đỉnh N tính cả `start` và `end`. Trong DFG, mỗi câu lệnh là một đỉnh riêng (không gộp), đỉnh `1` là `def` của các tham số đầu vào, đỉnh `if` và điều kiện lặp là đỉnh `Null` (`def = {}`, `c-use = {}`), các đỉnh `throw` / `return` là đỉnh kết thúc, và các biến đối tượng / mảng (`data`, `emp`, `unit`, `employees`, `job`, `cert`) được xem như một biến đơn (tương tự tham số mảng trong lý thuyết).

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.29: TÌM KIẾM HỒ SƠ NHÂN SỰ

*Hàm được phân tích (mã đầy đủ theo đặc tả UC 1.29):* `searchEmployees(keyword, orgUnitId)` – chuẩn hóa khoảng trắng từ khóa, tìm hồ sơ theo họ tên (không phân biệt chữ hoa/thường) hoặc mã cán bộ (khớp chính xác) trong một đơn vị. Điểm cuối API tham chiếu: `GET /api/employees`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function searchEmployees(keyword, orgUnitId) {
  const kw = keyword.trim();                                       // 1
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

*Tiền đề của hàm `searchEmployees`:* thiết lập dữ liệu trả về của `db.findEmployees` theo CSDL mẫu: Khoa CNTT có CB2025101 "Nguyễn Văn An", CB2025102 "Trần Minh Đức" (trả về theo thứ tự này); Khoa Kinh tế có CB2025103 "Lê Văn Cường", CB2025104 "Phạm Thị Dung", CB2025105 "Nguyễn Thị Hoa"; Khoa Môi trường chưa có hồ sơ nào.

*Đối chiếu mã nguồn với đặc tả (`RB1–RB4` và `X1–X3`):*
- `RB1` *(câu 1–3 – kiểm tra rỗng `X1(1)`)*: chuẩn hóa `kw = keyword.trim()` (`1`) và kiểm tra `!kw` (`2–3`); cả chuỗi rỗng lẫn chuỗi chỉ gồm khoảng trắng đều báo lỗi `"Vui lòng nhập từ khóa tìm kiếm"` trước khi gọi CSDL.
- `RB2` *(câu 4–9 – lọc theo đơn vị `X2` và so khớp `X1(2)`)*: gọi `db.findEmployees(orgUnitId)` (`4`), chuyển từ khóa sang chữ thường (`5`), rồi lặp từng hồ sơ (`7–9`) giữ lại hồ sơ có `fullName` chứa `lowerKw` (không phân biệt hoa/thường, có dấu tiếng Việt) hoặc `staffCode === kw` (khớp toàn bộ, phân biệt hoa/thường).
- `RB3`, `RB4` & `X3` *(hiển thị thông báo rỗng, phân trang trang 1, phân quyền TCCB/TCKT)*: câu `10` trả về `{ total, items }`; tầng giao diện hiển thị `"Không tìm thấy hồ sơ phù hợp."` khi `total = 0`, đặt về trang 1 (`RB4`), và tầng xác thực/định tuyến kiểm soát vai trò Phòng TCCB/TCKT (`X3`) trước khi gọi hàm.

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

*Cách sinh ca kiểm thử:* lệnh `throw` (câu 3) và lệnh `return` (câu 10) nằm trên hai nhánh khác nhau của câu 2 nên cần tối thiểu 2 đường. `WB_UC1.29_01` đi nhánh Sai tại 2 và duyệt 2 hồ sơ Khoa CNTT (CB2025101 khớp `"Nguyễn"`, CB2025102 không khớp) nên thực thi các câu 1, 2, 4, 5, 6, 7, 8, 9, 10; `WB_UC1.29_02` đi nhánh Đúng tại 2 để phủ câu 3.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.29_01 | start → 1 → 2 → 4,5,6 → 7 → 8 → 9 → 7 → 8 → 7 → 10 → end | `keyword` = "Nguyễn", `orgUnitId` = Khoa CNTT (CB2025101, CB2025102) | `{ total: 1, items: [CB2025101] }` | Đúng như mong đợi |
| WB_UC1.29_02 | start → 1 → 2 → 3 → end | `keyword` = "", `orgUnitId` = Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi |

**Độ bao phủ C1 = 10/10 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.29_01, WB_UC1.29_02}** (2 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* hai ca ở C1 đã cho các điểm quyết định 2, 7, 8 nhận đủ 6 nhánh Đúng/Sai; bổ sung `WB_UC1.29_03` (Khoa Môi trường 0 hồ sơ – thoát vòng lặp ngay lần đầu) và `WB_UC1.29_04` (không hồ sơ nào khớp) để phủ đủ **V(G) = 4 đường cơ sở** độc lập.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!kw` | WB_UC1.29_02 | WB_UC1.29_01, 03, 04 |
| 7 | còn hồ sơ trong `employees` | WB_UC1.29_01, 04 | WB_UC1.29_01, 03, 04 |
| 8 | `emp.fullName.toLowerCase().includes(lowerKw) \|\| emp.staffCode === kw` | WB_UC1.29_01 | WB_UC1.29_01, 04 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.29_01 | start → 1 → 2 → 4,5,6 → 7 → 8 → 9 → 7 → 8 → 7 → 10 → end | `keyword` = "Nguyễn", `orgUnitId` = Khoa CNTT | `{ total: 1, items: [CB2025101] }` | Đúng như mong đợi |
| WB_UC1.29_02 | start → 1 → 2 → 3 → end | `keyword` = "", `orgUnitId` = Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi |
| WB_UC1.29_03 | start → 1 → 2 → 4,5,6 → 7 → 10 → end | `keyword` = "Nguyễn", `orgUnitId` = Khoa Môi trường (0 hồ sơ) | `{ total: 0, items: [] }` | Đúng như mong đợi |
| WB_UC1.29_04 | start → 1 → 2 → 4,5,6 → 7 → 8 → 7 → 8 → 7 → 10 → end | `keyword` = "Trịnh Xuân Quang", `orgUnitId` = Khoa CNTT | `{ total: 0, items: [] }` | Đúng như mong đợi |

**Độ bao phủ C2 = 6/6 nhánh = 100%** (4 ca ứng với 4 đường cơ sở).

*Độ phức tạp cyclomatic* (trên đồ thị mục b): N = 10 đỉnh (`start, 1, 2, 3, "4,5,6", 7, 8, 9, 10, end`), E = 12 cạnh → **V(G) = E − N + 2 = 12 − 10 + 2 = 4**; đối chiếu: 3 điểm quyết định (2, 7, 8) + 1 = 4.

| Đường cơ sở | Đường đi | Cạnh mới | Ca |
|---|---|---|---|
| B1 | start → 1 → 2 → 3 → end | start→1, 1→2, 2→3, 3→end | WB_UC1.29_02 |
| B2 | start → 1 → 2 → 4,5,6 → 7 → 10 → end | 2→"4,5,6", "4,5,6"→7, 7→10, 10→end | WB_UC1.29_03 |
| B3 | start → 1 → 2 → 4,5,6 → 7 → 8 → 7 → 8 → 7 → 10 → end | 7→8, 8→7 | WB_UC1.29_04 |
| B4 | start → 1 → 2 → 4,5,6 → 7 → 8 → 9 → 7 → 8 → 7 → 10 → end | 8→9, 9→7 | WB_UC1.29_01 |

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 8 tách theo đánh giá tắt (`||`) thành **8a** `emp.fullName.toLowerCase().includes(lowerKw)` và **8b** `emp.staffCode === kw`. Toàn hàm có 4 điều kiện con (8 giá trị Đ/S).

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

*Cách sinh ca kiểm thử:* bổ sung `WB_UC1.29_05` tìm theo mã cán bộ `"CB2025103"` để phủ `8a = S, 8b = Đ`; ngoài ra bổ sung `WB_UC1.29_06` tìm chữ thường `"nguyễn"` trên tất cả đơn vị để xác nhận so khớp không phân biệt hoa/thường theo đặc tả X1.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2 | `!kw` | WB_UC1.29_02 | WB_UC1.29_01, 05, 06 |
| 7 | còn hồ sơ trong `employees` | WB_UC1.29_01, 05, 06 | WB_UC1.29_01, 05, 06 |
| 8a | `emp.fullName.toLowerCase().includes(lowerKw)` | WB_UC1.29_01, 06 | WB_UC1.29_01, 05, 06 |
| 8b | `emp.staffCode === kw` | WB_UC1.29_05 | WB_UC1.29_01, 05, 06 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.29_01 | start → 1 → 2 → 4,5,6 → 7 → 8a → 9 → 7 → 8a → 8b → 7 → 10 → end | `keyword` = "Nguyễn", `orgUnitId` = Khoa CNTT | `{ total: 1, items: [CB2025101] }` | Đúng như mong đợi |
| WB_UC1.29_02 | start → 1 → 2 → 3 → end | `keyword` = "", `orgUnitId` = Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi |
| WB_UC1.29_05 | start → 1 → 2 → 4,5,6 → 7 → (8a → 8b → 7)×2 → 8a → 8b → 9 → 7 → (8a → 8b → 7)×4 → 10 → end | `keyword` = "CB2025103", tất cả đơn vị | `{ total: 1, items: [CB2025103] }` | Đúng như mong đợi |
| WB_UC1.29_06 | start → 1 → 2 → 4,5,6 → 7 → 8a → 9 → (7 → 8a → 8b)×3 → 7 → 8a → 9 → (7 → 8a → 8b)×2 → 7 → 10 → end | `keyword` = "nguyễn", tất cả đơn vị | `{ total: 2, items: [CB2025101, CB2025105] }` | Đúng như mong đợi |

**Độ bao phủ C3 = 8/8 giá trị điều kiện con = 100%.**

*Kết luận C3:* bộ ca **{WB_UC1.29_01, WB_UC1.29_02, WB_UC1.29_05}** (3 ca; kèm `WB_UC1.29_06` kiểm chứng không phân biệt hoa/thường) đạt C3 = 100%.

**g) Kiểm thử vòng lặp (`for` ở câu 7)**

Giả thiết một bộ môn có tối đa **n = 5** nhân sự, k = 3. Các ca chạy trên đơn vị giả lập có 0…6 hồ sơ mang họ Nguyễn (`(8, 9, 7)×m` là thân vòng lặp chạy m lần).

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| tcl0 | 1, 2, 4, 5, 6, 7, 10 | Đơn vị có 0 hồ sơ | `{ total: 0, items: [] }` | Đúng như mong đợi |
| tcl1 | 1, 2, 4, 5, 6, 7, 8, 9, 7, 10 | Đơn vị có 1 hồ sơ | `total = 1` | Đúng như mong đợi |
| tcl2 | 1, 2, 4, 5, 6, 7, (8, 9, 7)×2, 10 | Đơn vị có 2 hồ sơ | `total = 2` | Đúng như mong đợi |
| tclk (k = 3) | 1, 2, 4, 5, 6, 7, (8, 9, 7)×3, 10 | Đơn vị có 3 hồ sơ | `total = 3` | Đúng như mong đợi |
| tcl(n−1) | 1, 2, 4, 5, 6, 7, (8, 9, 7)×4, 10 | Đơn vị có 4 hồ sơ | `total = 4` | Đúng như mong đợi |
| tcln | 1, 2, 4, 5, 6, 7, (8, 9, 7)×5, 10 | Đơn vị có 5 hồ sơ | `total = 5` | Đúng như mong đợi |
| tcl(n+1) | 1, 2, 4, 5, 6, 7, (8, 9, 7)×6, 10 | Đơn vị có 6 hồ sơ | `total = 6` | Đúng như mong đợi |

*Kết luận vòng lặp:* bộ 7 ca **{tcl0 … tcl(n+1)}** phủ đủ 0, 1, 2, 3, 4, 5, 6 lần lặp của câu 7.

**h) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* gồm **12 đỉnh** (đỉnh `1` là `def` của `keyword, orgUnitId`; vòng `for` câu 7 tách thành đỉnh `8` kiểm tra điều kiện và đỉnh `9` gán `emp`).

```mermaid
flowchart TD
    n1["1: keyword, orgUnitId"] --> n2["2: kw = trim()"]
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

*Bảng 1 – def và c-use của các đỉnh:* `1`: def `{keyword, orgUnitId}`; `2`: def `{kw}`, c-use `{keyword}`; `5`: def `{employees}`, c-use `{orgUnitId}`; `6`: def `{lowerKw}`, c-use `{kw}`; `7`: def `{result}`; `9`: def `{emp}`, c-use `{employees}`; `11`: def `{result}`, c-use `{result, emp}`; `12`: c-use `{result}` (`3, 4, 8, 10` là Null / throw có `def={}, c-use={}`).

*Bảng 2 – p-use trên các cạnh rẽ nhánh:* `(3, 4)` và `(3, 5)`: `{kw}`; `(8, 9)` và `(8, 12)`: `{employees}`; `(10, 11)` và `(10, 8)`: `{emp, lowerKw, kw}`.

*Các cặp def – use và du-path theo **7 biến**:*
1. `keyword` (`1→2`: `1-2`); `orgUnitId` (`1→5`: `1-2-3-5`).
2. `kw`: `2→(3,4)` (`2-3-4`), `2→(3,5)` (`2-3-5`), `2→6` (`2-3-5-6`), `2→(10,11)` (`2-3-5-6-7-8-9-10-11`), `2→(10,8)` (`2-3-5-6-7-8-9-10-8`).
3. `employees`: `5→9` (`5-6-7-8-9`), `5→(8,9)` (`5-6-7-8-9`), `5→(8,12)` (`5-6-7-8-12`).
4. `lowerKw`: `6→(10,11)` (`6-7-8-9-10-11`), `6→(10,8)` (`6-7-8-9-10-8`).
5. `result`: `7→11` (`7-8-9-10-11`), `7→12` (`7-8-12`), `11→11` (`11-8-9-10-11`), `11→12` (`11-8-12`).
6. `emp`: `9→11` (`9-10-11`), `9→(10,11)` (`9-10-11`), `9→(10,8)` (`9-10-8`).

*Complete-path:*
- **P1** = `1-2-3-4` (từ khóa rỗng)
- **P2** = `1-2-3-5-6-7-8-12` (đơn vị không có hồ sơ – 0 lần lặp)
- **P3** = `1-2-3-5-6-7-8-9-10-11-8-9-10-8-12` (Khoa CNTT, `"Nguyễn"`: hồ sơ 1 khớp, hồ sơ 2 không khớp)
- **P4** = `1-2-3-5-6-7-8-9-10-8-9-10-11-8-9-10-11-8-12` (Khoa Kinh tế, `"Thị"`: hồ sơ 1 không khớp, hai hồ sơ 2 & 3 khớp liên tiếp)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `keyword` | {P1}: `P1` đi qua `1-2`. | {P1}: `P1` đi qua `c-use` duy nhất tại đỉnh `2`. | không áp dụng – không có `p-use` | {P1}: chỉ có 1 `du-path` duy nhất `1-2`. |
| `orgUnitId` | {P2}: `P2` đi qua `1-2-3-5`. | {P2}: `P2` đi qua `c-use` duy nhất tại đỉnh `5`. | không áp dụng – không có `p-use` | {P2}: chỉ có 1 `du-path` duy nhất `1-2-3-5`. |
| `kw` | {P1}: `P1` đi qua `2-3-4`. | {P2}: `P2` đi qua `c-use` duy nhất tại đỉnh `6`. | {P1, P3, P4}: `(3,4)` ở `P1`; `(3,5)` và `(10,11)` ở `P3`; `(10,8)` với hồ sơ đầu không khớp ở `P4`. | {P1, P3, P4}: phủ thêm `du-path` `2-3-5-6-7-8-9-10-8` ở `P4`. |
| `employees` | {P3}: `P3` qua `5-6-7-8-9`. | {P3}: `P3` tới `c-use` duy nhất ở đỉnh `9`. | {P2, P3}: `(8,12)` ở `P2`, `(8,9)` ở `P3`. | {P2, P3}: phủ cả `5-6-7-8-9` và `5-6-7-8-12`. |
| `lowerKw` | {P3}: `P3` qua `6-7-8-9-10-11`. | không áp dụng – chỉ dùng trong điều kiện (`p-use`) | {P3, P4}: `(10,11)` ở `P3`, `(10,8)` (lần lặp đầu) ở `P4`. | {P3, P4}: phủ cả `6-7-8-9-10-11` và `6-7-8-9-10-8`. |
| `result` | {P3}: `P3` qua `7-8-9-10-11` (`def 7`) và `11-8-9-10-8-12` (`def 11`). | {P2, P4}: `7-8-12` ở `P2`; `P4` qua đủ `7-…-11`, `11-8-9-10-11` (2 khớp liên tiếp) và `11-8-12`. | không áp dụng – không có `p-use` | {P2, P3, P4}: phủ đủ 4 `du-path` của `result`. |
| `emp` | {P3}: `P3` qua `9-10-11`. | {P3}: `P3` tới `c-use` tại đỉnh `11`. | {P3}: `(10,11)` ở hồ sơ 1, `(10,8)` ở hồ sơ 2 đều từ lần gán `emp` mới nhất. | {P3}: phủ cả `9-10-11` và `9-10-8`. |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.29_01 | P1 | `keyword` = `""`, Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi | All-defs & All-c-uses `keyword`; p-use `(3,4)` của `kw` |
| DF_UC1.29_02 | P2 | `keyword` = `"Nguyễn"`, Khoa Môi trường | `{ total: 0, items: [] }` | Đúng như mong đợi | All-defs & All-c-uses `orgUnitId`; c-use `6` của `kw`; `(8,12)` của `employees`; `7-8-12` của `result` |
| DF_UC1.29_03 | P3 | `keyword` = `"Nguyễn"`, Khoa CNTT | `{ total: 1, items: [CB2025101] }` | Đúng như mong đợi | All-defs/c-uses/p-uses `employees, emp`; `(10,11)` của `kw, lowerKw`; `7-…-11` của `result` |
| DF_UC1.29_04 | P4 | `keyword` = `"Thị"`, Khoa Kinh tế | `{ total: 2, items: [CB2025104, CB2025105] }` | Đúng như mong đợi | `du-path` `11-8-9-10-11`, `11-8-12` của `result`; `2-…-10-8` của `kw`, `6-…-10-8` của `lowerKw` |

*Kết luận dòng dữ liệu:* bộ 4 ca **{DF_UC1.29_01 … DF_UC1.29_04}** đạt **All-du-paths** cho cả 7 biến; `DF_UC1.29_04` là ca mới chứng minh kiểm thử dòng dữ liệu đòi hỏi mạnh hơn C2/C3.

---


### KIỂM THỬ HỘP TRẮNG - USE CASE 1.31: THÊM MỚI HỒ SƠ NHÂN SỰ

*Hàm được phân tích (mã đầy đủ theo đặc tả UC 1.31 – luồng chính biểu mẫu):* `createEmployee(data)` – kiểm tra lần lượt `X1–X10` theo đúng thứ tự `RB2`, kiểm tra `RB3` (Người nước ngoài), đối chiếu trùng CCCD (`RB4`), kiểm tra đơn vị (`X11`), sinh mã, lưu hồ sơ trạng thái mặc định và ghi audit log (`RB5`). Điểm cuối API tham chiếu: `POST /api/employees`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function createEmployee(data) {
  const fullName = data.fullName.trim();                                 // 1
  if (!fullName)                                                         // 2
    throw new Error("Họ tên không được để trống");                       // 3
  if (!isValidFullName(fullName))                                        // 4
    throw new Error("Họ tên chỉ được chứa chữ cái và khoảng trắng");    // 5
  const dob = data.dob.trim();                                           // 6
  if (!dob)                                                              // 7
    throw new Error("Ngày sinh không được để trống");                    // 8
  if (!isValidDate(dob))                                                 // 9
    throw new Error("Ngày không hợp lệ");                                // 10
  if (data.gender !== "NAM" && data.gender !== "NU")                     // 11
    throw new Error("Giới tính không được để trống");                    // 12
  const nationalId = data.nationalId;                                    // 13
  if (!nationalId || !/^\d{12}$/.test(nationalId))                       // 14
    throw new Error("Số CCCD/CMND không hợp lệ");                        // 15
  const email = data.email.trim();                                       // 16
  if (!email)                                                            // 17
    throw new Error("Email không được để trống");                        // 18
  if (!isValidEmail(email))                                              // 19
    throw new Error("Email không hợp lệ");                               // 20
  const phone = data.phone.trim();                                       // 21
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
    if (!job.workplace.trim())                                           // 36
      throw new Error("Quá trình công tác không được để trống");         // 37
    if (!isValidDate(job.from) || !isValidDate(job.to))                  // 38
      throw new Error("Ngày không hợp lệ");                              // 39
    if (job.to <= job.from)                                              // 40
      throw new Error("Ngày kết thúc phải sau ngày bắt đầu");            // 41
  }
  if (data.certificates.length === 0)                                    // 42
    throw new Error("Thông tin chứng chỉ không được để trống");          // 43
  for (const cert of data.certificates) {                                // 44
    if (!cert.name.trim() || !cert.issuedBy.trim())                      // 45
      throw new Error("Thông tin chứng chỉ không được để trống");        // 46
    if (!isValidDate(cert.issuedOn) || !isValidDate(cert.expiresOn))     // 47
      throw new Error("Ngày không hợp lệ");                              // 48
    if (cert.expiresOn < cert.issuedOn)                                  // 49
      throw new Error("Ngày hết hạn không được trước ngày cấp");         // 50
    if (!isPdfFile(cert.pdfFile))                                        // 51
      throw new Error("Chứng chỉ phải là tệp PDF");                      // 52
  }
  if (data.isForeigner) {                                                // 53
    const missingForeign = missingForeignField(data);                    // 54
    if (missingForeign)                                                  // 55
      throw new Error(missingForeign);                                   // 56
    if (!isValidDate(data.visaExpiry) || !isValidDate(data.passportExpiry) || !isValidDate(data.workPermitExpiry)) // 57
      throw new Error("Ngày không hợp lệ");                              // 58
    if (!isPdfFile(data.workPermitPdf))                                  // 59
      throw new Error("Giấy phép lao động phải là tệp PDF");             // 60
  }
  const dup = await db.findByNationalId(nationalId);                     // 61
  if (dup)                                                               // 62
    throw new Error("Số CCCD/CMND đã tồn tại");                          // 63
  if (data.orgUnitId) {                                                  // 64
    const unit = await db.findOrgUnit(data.orgUnitId);                   // 65
    if (!unit)                                                           // 66
      throw new Error("Đơn vị không tồn tại");                           // 67
  }
  const staffCode = await db.nextStaffCode();                            // 68
  const emp = await db.insertEmployee({
    ...data, fullName, dob, email, phone, staffCode, workStatus: "pending", contractStatus: "none",
  });                                                                    // 69
  await db.insertAuditLog(emp.id, "CREATE");                             // 70
  return emp;                                                            // 71
}
```

*Dữ liệu gốc `HS_STD`:* `fullName: "Lê Hoàng Long"`, `dob: "1985-05-15"`, `gender: "NAM"`, `nationalId: "001085012399"`, `email: "long.lh@tlu.edu.vn"`, `phone: "0987650001"`, đủ thông tin `X7`, 1 quá trình công tác `2008-09-01` → `2012-09-01`, 1 chứng chỉ hợp lệ `cc_b2.pdf`, `isForeigner: false`, `orgUnitId: "u-cntt"`. Tiền đề: CCCD `034088034567` đã có trong CSDL; Khoa CNTT tồn tại; mã sinh tiếp theo là `CB2026015`.

*Đối chiếu mã nguồn với đặc tả (`RB1–RB6` và `X1–X12`):*
- `RB1` & `RB6` (`X12`): nút "Hủy" (`RB1`) đóng biểu mẫu trên UI; luồng nhập nhiều hồ sơ từ Excel (`X12` / `RB6`) xử lý qua endpoint `/employees/import` tách khỏi hàm tạo đơn lẻ `createEmployee(data)`.
- `RB2` *(câu 1–52 – `X1–X9`)*: kiểm tra tuần tự `X1` (`1–5`), `X2` (`6–10`), `X3` (`11–12`), định dạng `X4(1)–(2)` (`13–15`), `X5` (`16–20`), `X6` (`21–25`), `X7` qua `missingRequiredOtherField`, `isImageFile`, `isPdfFile` (`26–32`), `X8` (`33–41`), `X9` (`42–52`); gặp lỗi đầu tiên thì `throw` và dừng.
- `RB3` *(câu 53–60 – `X10`)*: chỉ khi `data.isForeigner` Đúng (`53`) mới kiểm tra 7 trường mở rộng, 3 ngày hết hạn và PDF GPLĐ (`54–60`).
- `RB4` & `X11` *(câu 61–67 – `X4(3)`, `X11`)*: kiểm tra trùng CCCD trong CSDL (`61–63`), rồi kiểm tra `orgUnitId` nếu có (`64–67`).
- `RB5` *(câu 68–71)*: sinh `staffCode` (`68`), lưu hồ sơ với `workStatus: "pending"`, `contractStatus: "none"` (`69`), ghi audit log `CREATE` (`70`) và trả về `emp` (`71`).

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

Hàm gồm 71 câu lệnh, gộp khối cuối (`68..71`), gồm 31 điểm quyết định (`2, 4, 7, 9, 11, 14, 17, 19, 22, 24, 27, 29, 31, 33, 35, 36, 38, 40, 42, 44, 45, 47, 49, 51, 53, 55, 57, 59, 62, 64, 66`), 27 lệnh `throw` và khối `return` (`68..71`) nối về `end`.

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

*Cách sinh ca kiểm thử:* 27 lệnh `throw` nằm trên 27 nhánh thoát riêng; `WB_UC1.31_01` (nội địa, có đơn vị) đi qua 2 vòng lặp `35`, `44` và khối `68..71`; kết hợp thêm `WB_UC1.31_35` (người NN, không chọn đơn vị) sẽ phủ cả 71/71 câu lệnh và 62/62 nhánh Đúng/Sai. Bảng dưới liệt kê đủ **29 ca** cho C1 và C2 (`...` biểu thị đoạn đi qua các câu kiểm tra hợp lệ đứng trước):

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.31_01 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 13 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 26 → 27 → 29 → 31 → 33 → 35 → 36 → 38 → 40 → 35 → 42 → 44 → 45 → 47 → 49 → 51 → 44 → 53 → 61 → 62 → 64 → 65 → 66 → 68..71 → end | Dữ liệu chuẩn `HS_STD` (có `orgUnitId = u-cntt`, `isForeigner = false`) | Tạo thành công, `staffCode = CB2026015`, `workStatus = pending`, ghi audit log `CREATE` | Đúng như mong đợi |
| WB_UC1.31_02 | start → 1 → 2 → 3 → end | `fullName = "   "` | Lỗi "Họ tên không được để trống" | Đúng như mong đợi |
| WB_UC1.31_03 | start → 1 → 2 → 4 → 5 → end | `fullName = "Lê Hoàng Long 2"` | Lỗi "Họ tên chỉ được chứa chữ cái và khoảng trắng" | Đúng như mong đợi |
| WB_UC1.31_04 | start → 1 → 2 → 4 → 6 → 7 → 8 → end | `dob = ""` | Lỗi "Ngày sinh không được để trống" | Đúng như mong đợi |
| WB_UC1.31_05 | start → 1 → 2 → 4 → 6 → 7 → 9 → 10 → end | `dob = "1985-02-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_06 | start → … → 11 → 12 → end | `gender = ""` | Lỗi "Giới tính không được để trống" | Đúng như mong đợi |
| WB_UC1.31_07 | start → … → 14 → 15 → end | `nationalId = ""` | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_09 | start → … → 17 → 18 → end | `email = ""` | Lỗi "Email không được để trống" | Đúng như mong đợi |
| WB_UC1.31_10 | start → … → 19 → 20 → end | `email = "long.lh@"` | Lỗi "Email không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_11 | start → … → 22 → 23 → end | `phone = ""` | Lỗi "SĐT liên hệ không được để trống" | Đúng như mong đợi |
| WB_UC1.31_12 | start → … → 24 → 25 → end | `phone = "09876abc01"` | Lỗi "Số điện thoại không hợp lệ (chỉ được nhập số)" | Đúng như mong đợi |
| WB_UC1.31_13 | start → … → 27 → 28 → end | `portraitFile = ""` (thiếu ảnh chân dung) | Lỗi "Ảnh chân dung không được để trống" | Đúng như mong đợi |
| WB_UC1.31_14 | start → … → 29 → 30 → end | `portraitFile = "chan_dung.pdf"` | Lỗi "Ảnh chân dung phải là tệp .jpg hoặc .png" | Đúng như mong đợi |
| WB_UC1.31_15 | start → … → 31 → 32 → end | `degreePdf = "bang_ths.docx"` | Lỗi "Bằng cấp phải là tệp PDF" | Đúng như mong đợi |
| WB_UC1.31_16 | start → … → 33 → 34 → end | `workHistories = []` | Lỗi "Quá trình công tác không được để trống" | Đúng như mong đợi |
| WB_UC1.31_17 | start → … → 35 → 36 → 37 → end | `workplace = ""` | Lỗi "Quá trình công tác không được để trống" | Đúng như mong đợi |
| WB_UC1.31_19 | start → … → 38a → 38b → 39 → end | `job.to = "2008-09-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_20 | start → … → 40 → 41 → end | `job.to = "2008-09-01"` (bằng Từ ngày) | Lỗi "Ngày kết thúc phải sau ngày bắt đầu" | Đúng như mong đợi |
| WB_UC1.31_21 | start → … → 42 → 43 → end | `certificates = []` | Lỗi "Thông tin chứng chỉ không được để trống" | Đúng như mong đợi |
| WB_UC1.31_22 | start → … → 45a → 46 → end | `cert.name = ""` | Lỗi "Thông tin chứng chỉ không được để trống" | Đúng như mong đợi |
| WB_UC1.31_25 | start → … → 47a → 47b → 48 → end | `cert.expiresOn = "2026-04-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_26 | start → … → 49 → 50 → end | `cert.expiresOn = "2024-05-09"` (`< issuedOn`) | Lỗi "Ngày hết hạn không được trước ngày cấp" | Đúng như mong đợi |
| WB_UC1.31_27 | start → … → 51 → 52 → end | `cert.pdfFile = "cc_b2.docx"` | Lỗi "Chứng chỉ phải là tệp PDF" | Đúng như mong đợi |
| WB_UC1.31_28 | start → … → 53 → 54 → 55 → 56 → end | `isForeigner = true`, `visaNo = ""` | Lỗi "Số Visa không được để trống" | Đúng như mong đợi |
| WB_UC1.31_29 | start → … → 57a → 58 → end | `isForeigner = true`, `visaExpiry = "2028-06-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_32 | start → … → 59 → 60 → end | `isForeigner = true`, `workPermitPdf = "gpld_anna.docx"` | Lỗi "Giấy phép lao động phải là tệp PDF" | Đúng như mong đợi |
| WB_UC1.31_33 | start → … → 61 → 62 → 63 → end | `nationalId = "034088034567"` (đã có) | Lỗi "Số CCCD/CMND đã tồn tại" | Đúng như mong đợi |
| WB_UC1.31_34 | start → … → 64 → 65 → 66 → 67 → end | `orgUnitId = "00000000-0000-4000-8000-000000000000"` | Lỗi "Đơn vị không tồn tại" | Đúng như mong đợi |
| WB_UC1.31_35 | start → … → 11a → 11b → … → 53 → 54 → 55 → 57 → 59 → 61 → 62 → 64 → 68..71 → end | `Anna Müller`, `gender = "NU"`, `portraitFile = ".png"`, `isForeigner = true` đủ 7 trường, `orgUnitId = ""` | Tạo thành công, `workStatus = pending`, chưa gắn đơn vị, lưu đủ 7 trường | Đúng như mong đợi |

**Độ bao phủ C1 = 71/71 câu lệnh = 100%** (riêng 28 ca `WB_UC1.31_01..07, 09..17, 19..22, 25..29, 32..34` đã phủ 71/71 câu lệnh).

**d) Độ đo C2 – bao phủ nhánh**

*Độ phức tạp cyclomatic:* N = 70 đỉnh (`start`, `1..67`, `"68..71"`, `end`), E = 100 cạnh → **V(G) = E − N + 2 = 100 − 70 + 2 = 32** (bằng 31 điểm quyết định + 1). *Lưu ý:* đường cơ sở bỏ qua thân vòng lặp ngay lần đầu (`35 → 42` và `44 → 53`) bất khả thi vì câu `33`, `42` đã chặn mảng rỗng; bộ **29 ca** ở mục c đã phủ **62/62 nhánh (100% C2)** của mọi điểm quyết định (từ chối tại 27 `throw`, `WB_UC1.31_01` cho nhánh Đúng vòng lặp, nhánh Sai của `53`, nhánh Đúng của `64`; `WB_UC1.31_35` cho nhánh Đúng của `53` và nhánh Sai của `55, 57, 59, 64`).

**e) Đồ thị dòng điều khiển ứng với C3**

Các điều kiện phức hợp được tách theo đánh giá tắt (`&&`, `||`): `11a, 11b` (`gender`); `14a, 14b` (`nationalId`); `38a, 38b` (`job.from, job.to`); `45a, 45b` (`cert.name, cert.issuedBy`); `47a, 47b` (`cert.issuedOn, cert.expiresOn`); `57a, 57b, 57c` (`visaExpiry, passportExpiry, workPermitExpiry`). Tổng cộng **38 điều kiện con** (76 giá trị Đ/S).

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
    n65 --> n66{66}
    n66 -->|Đ| n67[67]
    n66 -->|S| n6871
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

Từ 29 ca ở C2, bổ sung **6 ca** (`WB_UC1.31_08, 18, 23, 24, 30, 31`) cho các điều kiện con thứ 2, 3 của `14, 38, 45, 47, 57` (`11b = S` đã phủ ở `WB_UC1.31_35` với `gender = "NU"`):

| Mã ca (bổ sung cho C3) | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.31_08 | start → … → 14a → 14b → 15 → end | `nationalId = "00108501239A"` (đủ 12 ký tự có chữ cái) | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_18 | start → … → 38a → 39 → end | `job.from = "2008-02-30"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_23 | start → … → 45a → 45b → 46 → end | `cert.issuedBy = ""` | Lỗi "Thông tin chứng chỉ không được để trống" | Đúng như mong đợi |
| WB_UC1.31_24 | start → … → 47a → 48 → end | `cert.issuedOn = "2024-04-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_30 | start → … → 57a → 57b → 58 → end | `isForeigner = true`, `passportExpiry = "2028-02-30"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_31 | start → … → 57a → 57b → 57c → 58 → end | `isForeigner = true`, `workPermitExpiry = "2028/06/30"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |

**Độ bao phủ C3 = 76/76 giá trị điều kiện con = 100%** với bộ 35 ca **{WB_UC1.31_01 … WB_UC1.31_35}**.

**g) Kiểm thử vòng lặp (`for` ở câu 35 và câu 44)**

Vì câu `33` (`workHistories.length === 0`) và câu `42` (`certificates.length === 0`) đã chặn trường hợp 0 phần tử ngay trước vòng lặp (`WB_UC1.31_16`, `WB_UC1.31_21`), hai vòng `for` luôn chạy từ 1 lần trở lên: 1 lần ở `WB_UC1.31_01`, và bổ sung ca **WB_UC1.31_36** (2 quá trình công tác + 2 chứng chỉ hợp lệ) để kiểm tra lặp 2 lần liên tiếp thành công (`(36→38→40→35)×2` và `(45→47→49→51→44)×2`).

**h) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* gồm **74 đỉnh** (đỉnh `1` là `def` tham số `data`; hai vòng `for` câu 35 và câu 44 tách phần kiểm tra phần tử và phần gán `job` = đỉnh `37`, `cert` = đỉnh `47`; đỉnh kết thúc là 27 đỉnh `throw` và đỉnh `74` `return emp`).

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
    n69 -->|"!unit"| n70
    n69 -->|"unit"| n71
    n71 --> n72
    n72 --> n73
    n73 --> n74
```

*Các biến:* hàm có **14 biến** – `data` (1), `fullName` (2), `dob` (7), `nationalId` (14), `email` (17), `phone` (22), `missingOther` (27), `job` (37), `cert` (47), `missingForeign` (57), `dup` (64), `unit` (68), `staffCode` (71), `emp` (72). Ngoài `job` và `cert` (gán lại mỗi vòng lặp, mọi `du-path` đều nằm gọn trong 1 vòng lặp nên được phủ bởi 35 ca trên), biến `data` đi qua hai hình thoi song song ở đỉnh `56` (`isForeigner`) và `67` (`orgUnitId`) trước khi tới `c-use` tại `72` (`insertEmployee`).

*Complete-path:* **P1 … P35** ứng với `WB_UC1.31_01 … WB_UC1.31_35` (`P1` đi nhánh `(56 S, 67 Đ)`, `P35` đi nhánh `(56 Đ, 67 S)`), bổ sung thêm **2 đường** để phủ 2 tổ hợp còn lại của `data`:
- **P36** (nội địa, không chọn đơn vị – `56 S, 67 S`): `DF_UC1.31_36`
- **P37** (người nước ngoài, có chọn Khoa CNTT – `56 Đ, 67 Đ`): `DF_UC1.31_37`

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `data` | {P1} | {P1, P35}: `P1` qua đủ các `c-use` chung và `68` (`findOrgUnit`), `P35` bổ sung `c-use` `57` (`missingForeignField`). | {P1, P16, P21, P35}: phủ đủ `p-use` `gender`, `length`, `isForeigner`, `orgUnitId`. | {P1, P16, P21, P35, P36, P37}: 4 đường `P1, P35, P36, P37` phủ đủ cả 4 nhánh kết hợp `(56 Đ/S) × (67 Đ/S)` từ `1` tới `72`. |
| `fullName, dob, email, phone` | {P1} | `fullName` (72), `dob` (72), `email` (72), `phone` (72) đều ở {P1} | {P1..P5, P9..P12}: mỗi lỗi 1 ca, nhánh đạt ở `P1`. | Trùng tập All-p-uses (`P1..P5, P9..P12`). |
| `nationalId` | {P1} | {P1}: tới `c-use` `64` (`findByNationalId`). | {P1, P7}: `(15,16)` ở `P7`, `(15,17)` ở `P1`. | {P1, P7}: mỗi cặp `def–use` có đúng 1 `du-path`. |
| `missingOther, missingForeign` | {P1} / {P35} | không có `c-use` | {P1, P13} / {P28, P35} | {P1, P13} / {P28, P35} |
| `job, cert` | {P1} | không có `c-use` | {P1, P17..P20} / {P1, P22..P27} | {P1, P17..P20} / {P1, P22..P27}: mọi `du-path` nằm trong vòng lặp đơn. |
| `dup, unit` | {P1} | không có `c-use` | {P1, P33} / {P1, P34} | {P1, P33} / {P1, P34} |
| `staffCode, emp` | {P1} | {P1} (`72, 73, 74`) | không có `p-use` | {P1}: chỉ có 1 `du-path` duy nhất trên `P1`. |

*Kết luận dòng dữ liệu:* bộ 37 ca **{DF_UC1.31_01 … DF_UC1.31_37}** (`35` ca trùng `WB_UC1.31_01..35` cộng `2` ca mới `DF_UC1.31_36`, `DF_UC1.31_37`) đạt **All-du-paths** cho toàn bộ 14 biến.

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
  const terminatedOn = data.terminatedOn.trim();                         // 6
  if (!terminatedOn)                                                     // 7
    throw new Error("Ngày thôi việc không được để trống");               // 8
  if (!isValidDate(terminatedOn))                                        // 9
    throw new Error("Ngày thôi việc không hợp lệ");                      // 10
  const reason = data.reason.trim();                                     // 11
  if (!reason)                                                           // 12
    throw new Error("Lý do thôi việc không được để trống");              // 13
  if (reason.length > 1000)                                              // 14
    throw new Error("Lý do thôi việc không được quá 1000 ký tự");        // 15
  if (emp.isManager)                                                     // 16
    throw new Error("Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."); // 17
  let liquidationReason = null;                           // 18
  if (emp.contractStatus === "valid") {                                  // 19
    const liq = data.contractLiquidationReason.trim();                   // 20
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
- `RB2` & `RB4` *(câu 6–25 – `X3 → X4 → X1(2) → X5`)*: kiểm tra `X3` (`6–10`), `X4` đã `trim()` và độ dài ≤ 1000 (`11–15`), chức vụ `emp.isManager` (`16–17`), rồi chỉ khi `emp.contractStatus === "valid"` (`19`) mới kiểm tra `X5` đã `trim()` và ≤ 1000 (`20–25`).
- `RB5` *(câu 26–30)*: lưu `workStatus: "terminated"`, `terminatedOn`, `reason`, `orgUnitId: null`, `contractLiquidationReason` (`26`), chỉ gọi `db.expireContracts(id)` khi `contractStatus` là `"valid"` hoặc `"renewal"` (`27–28`), gọi `db.lockUserAccount(id)` (`29`) và trả kết quả (`30`).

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
| WB_UC1.33_04 | start → 1 → 2 → 4 → 6 → 7 → 8 → end | `id` = AN (Trưởng khoa), `terminatedOn = ""` (`RB4` kiểm tra X3 trước) | Lỗi "Ngày thôi việc không được để trống" | Đúng như mong đợi |
| WB_UC1.33_05 | start → 1 → 2 → 4 → 6 → 7 → 9 → 10 → end | `id` = MAI, `terminatedOn = "2026-09-31"` | Lỗi "Ngày thôi việc không hợp lệ" | Đúng như mong đợi |
| WB_UC1.33_06 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 13 → end | `id` = MAI, `terminatedOn = "2026-09-30"`, `reason = "   "` | Lỗi "Lý do thôi việc không được để trống" | Đúng như mong đợi |
| WB_UC1.33_07 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 15 → end | `id` = MAI, `reason = L×1001` | Lỗi "Lý do thôi việc không được quá 1000 ký tự" | Đúng như mong đợi |
| WB_UC1.33_08 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 17 → end | `id` = AN (Trưởng khoa), `reason = "Nghỉ hưu"`, `contractLiquidationReason = ""` | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đúng như mong đợi |
| WB_UC1.33_09 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 18 → 19 → 20 → 21 → 22 → end | `id` = LONG (HĐ `valid`), `contractLiquidationReason = "   "` | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." | Đúng như mong đợi |
| WB_UC1.33_10 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 18 → 19 → 20 → 21 → 23 → 24 → end | `id` = LONG (HĐ `valid`), `contractLiquidationReason = T×1001` | Lỗi "Lý do thanh lý hợp đồng không được quá 1000 ký tự" | Đúng như mong đợi |
| WB_UC1.33_12 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 18 → 19 → 26 → 27 → 29,30 → end | `id` = DUNG (HĐ `none`), `terminatedOn = "2026-09-30"`, `reason = "Không nhận việc"` | "Đánh dấu thôi việc thành công"; **không** gọi `expireContracts`; gọi `lockUserAccount` | Đúng như mong đợi |

**Độ bao phủ C1 = 30/30 câu lệnh = 100%** (11 ca `WB_UC1.33_01..10, 12`).

**d) Độ đo C2 – bao phủ nhánh**

*Độ phức tạp cyclomatic:* N = 31 đỉnh (`start, 1..28, "29,30", end`), E = 41 cạnh → **V(G) = E − N + 2 = 41 − 31 + 2 = 12** (= 11 điểm quyết định + 1). *Lưu ý:* đường cơ sở kết hợp `19 = Đ` với `27 = S` bất khả thi vì `19` Đúng (`contractStatus === "valid"`) kéo theo `27` luôn Đúng; bộ **11 ca** ở mục c đã phủ **22/22 nhánh (100% C2)**:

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

**Độ bao phủ C2 = 22/22 nhánh = 100%.**

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 27 tách theo đánh giá tắt (`||`) thành **27a** `emp.contractStatus === "valid"` và **27b** `emp.contractStatus === "renewal"`. Toàn hàm có **12 điều kiện con** (24 giá trị Đ/S).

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

Ở C2, `27a` mới nhận Đúng (`WB_UC1.33_01`) và Sai (`WB_UC1.33_12`), nhưng ở `WB_UC1.33_12` thì `27b` lại Sai nên `27b` chưa nhận Đúng. Bổ sung **WB_UC1.33_11** (HĐ `"Chờ gia hạn"`) để phủ `27a = S, 27b = Đ`:

| Mã ca (bổ sung cho C3) | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.33_11 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 18 → 19 → 26 → 27 → 28 → 29,30 → end | `id` = DUC (HĐ `renewal`), `terminatedOn = "2026-09-30"`, `reason = "Chuyển công tác"` | "Đánh dấu thôi việc thành công"; `contractLiquidationReason = null`; gọi `expireContracts` và `lockUserAccount` | Đúng như mong đợi |

**Độ bao phủ C3 = 24/24 giá trị điều kiện con = 100%** với bộ 12 ca **{WB_UC1.33_01 … WB_UC1.33_12}**.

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
    n5 -->|"~terminated"| n7["7: terminatedOn = trim()"]
    n7 --> n8{"8: Null"}
    n8 -->|"!terminatedOn"| n9(["9: throw"])
    n8 -->|"terminatedOn"| n10{"10: Null"}
    n10 -->|"!validDate"| n11(["11: throw"])
    n10 -->|"validDate"| n12["12: reason = trim()"]
    n12 --> n13{"13: Null"}
    n13 -->|"!reason"| n14(["14: throw"])
    n13 -->|"reason"| n15{"15: Null"}
    n15 -->|"len>1000"| n16(["16: throw"])
    n15 -->|"len<=1000"| n17{"17: Null"}
    n17 -->|"isManager"| n18(["18: throw"])
    n17 -->|"~isManager"| n19["19: liquidationReason = null"]
    n19 --> n20{"20: Null"}
    n20 -->|"valid"| n21["21: liq = trim()"]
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

*Các biến:* hàm có **7 biến** – `id` (1), `data` (1), `emp` (2), `terminatedOn` (7), `reason` (12), `liquidationReason` (có hai `def` ở đỉnh `19` và đỉnh `26`), `liq` (21). Trong đó đường `19-20-27` (`def 19 → c-use 27` của `liquidationReason`) bị định nghĩa `26` ghi đè ở nhánh `valid`, nên chỉ đi được qua nhánh `~valid` (`P11` / `P12`).

*Complete-path:* **P1 … P12** ứng với đúng 12 ca `WB_UC1.33_01 … WB_UC1.33_12`.

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `id` | {P1} | {P1, P12}: `P1` qua `2, 27, 29, 30`; `P12` đi `27→28→30` bỏ qua `29`. | không có `p-use` | {P1, P11, P12}: phủ đủ 3 nhánh đi qua `20` & `28` tới `27, 29, 30`. |
| `data` | {P1} | {P1, P12}: `7, 12` chung; `21` chỉ ở `P1`. | không có `p-use` | {P1} (`7, 12, 21`). |
| `emp` | {P1} | không có `c-use` | {P1..P3, P8, P11, P12}: phủ đủ 6 điểm `p-use` `3, 5, 17, 20, 28`. | {P1..P3, P8, P11, P12}: trùng All-p-uses. |
| `terminatedOn` | {P1} | {P1, P11, P12}: tới `27`. | {P1, P4, P5}: phủ `8, 10`. | {P1, P4, P5, P11, P12}. |
| `reason` | {P1} | {P1, P11, P12}: tới `27`. | {P1, P6, P7}: phủ `13, 15`. | {P1, P6, P7, P11, P12}. |
| `liquidationReason` | {P1, P11}: `P1` phủ `def 26 → 27`; `P11` phủ `def 19 → 27`. | {P1, P11}: phủ đủ cả 2 `def` tới `27`. | không có `p-use` | {P1, P11}: `26-27` và `19-20-27` (def-clear). |
| `liq` | {P1} | {P1}: tới `26`. | {P1, P9, P10}: phủ `22, 24`. | {P1, P9, P10}. |

*Kết luận dòng dữ liệu:* bộ 12 ca **{DF_UC1.33_01 … DF_UC1.33_12}** (trùng `WB_UC1.33_01 … WB_UC1.33_12`) đạt **All-du-paths** cho cả 7 biến, đạt 100% C1, C2, C3 và All-du-paths.

---

**Tổng hợp kiểm thử hộp trắng – Ngô Quang Tùng (2351170631)**

| Use Case | Hàm | Số ca | C1 | C2 | C3 | Dòng dữ liệu |
|---|---|---|---|---|---|---|
| 1.29 Tìm kiếm hồ sơ nhân sự | `searchEmployees()` | 6 + 7 vòng lặp + 1 DF = 14 | 10/10 = 100% | 6/6 = 100% | 8/8 = 100% | V(G) = 4; 7 biến, 4 ca DF (1 mới) – All-du-paths |
| 1.31 Thêm mới hồ sơ nhân sự | `createEmployee()` | 35 + 1 vòng lặp + 2 DF = 38 | 71/71 = 100% | 62/62 = 100% | 76/76 = 100% | V(G) = 32; 14 biến, 37 ca DF (2 mới) – All-du-paths |
| 1.33 Đánh dấu thôi việc nhân sự | `terminateEmployee()` | 12 | 30/30 = 100% | 22/22 = 100% | 24/24 = 100% | V(G) = 12; 7 biến, 12 ca DF (trùng WB) – All-du-paths |
| **Tổng** | | **64** | | | | |
