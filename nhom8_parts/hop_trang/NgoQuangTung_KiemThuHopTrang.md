**Ngô Quang Tùng – 2351170631**

**Phân hệ: Hồ sơ Nhân sự & Thôi việc**

**Kiểm thử hộp trắng (White-box testing)**

*Quy ước:* `db.xxx()` là hàm truy vấn CSDL, mỗi lời gọi là 1 câu lệnh; các câu lệnh tuần tự liền nhau được gộp thành một đỉnh; mọi `throw` / `return` nối về đỉnh `end`. Số đỉnh N tính cả `start` và `end`.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.29: TÌM KIẾM HỒ SƠ NHÂN SỰ

*Đơn vị kiểm thử:* hàm `searchEmployees(keyword, orgUnitId)` – tìm hồ sơ theo họ tên hoặc mã cán bộ trong một đơn vị, được gọi bởi `GET /api/employees`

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

*Tiền đề chung:* CSDL có 3 hồ sơ: **A** "Nguyễn Văn An" (`CB2026001`, Khoa CNTT), **B** "Phạm Thị Dung" (`CB2026002`, Khoa CNTT), **C** "Nguyễn Thị Hoa" (`CB2026003`, Khoa Kinh tế); Khoa Môi trường chưa có hồ sơ nào.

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

*Cách sinh ca kiểm thử:* lệnh `throw` (câu 2) và lệnh `return` (câu 8) nằm trên hai nhánh khác nhau của câu 1 nên cần 2 đường. WB_UC1.29_01 cho 1 Sai (có từ khóa) và vòng lặp chạy với một hồ sơ khớp tên để 6 Đúng, phủ câu 7; WB_UC1.29_02 cho 1 Đúng (từ khóa rỗng). Đầu ra mong đợi là giá trị `return` / thông báo `throw` ở cuối đường.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.29_01 | 1, 3, 4, 5, 6, 7, 5, 8 | `keyword` = "Nguyễn", `orgUnitId` = Khoa Kinh tế (chỉ có hồ sơ C) | `{ total: 1, items: [C] }` | Đúng như mong đợi |
| WB_UC1.29_02 | 1, 2 | `keyword` = "", `orgUnitId` = Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi |

**Độ bao phủ C1 = 8/8 câu lệnh = 100%.**

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca gốc WB_UC1.29_01 đi đường tìm thấy; mỗi ca còn lại lật đúng một điểm quyết định: 1 Đúng (từ khóa rỗng), 5 Sai ngay lần đầu (đơn vị không có hồ sơ), 6 Sai (hồ sơ không khớp tên, không khớp mã).

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 1 | `!keyword` | WB_UC1.29_02 | WB_UC1.29_01, 03, 04 |
| 5 | còn hồ sơ trong `employees` | WB_UC1.29_01, 04 | WB_UC1.29_01, 03, 04 |
| 6 | `emp.fullName.includes(keyword) \|\| emp.staffCode === keyword` | WB_UC1.29_01 | WB_UC1.29_04 |

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.29_01 | 1, 3, 4, 5, 6, 7, 5, 8 | `keyword` = "Nguyễn", `orgUnitId` = Khoa Kinh tế | `{ total: 1, items: [C] }` | Đúng như mong đợi |
| WB_UC1.29_02 | 1, 2 | `keyword` = "", `orgUnitId` = Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi |
| WB_UC1.29_03 | 1, 3, 4, 5, 8 | `keyword` = "Nguyễn", `orgUnitId` = Khoa Môi trường (0 hồ sơ) | `{ total: 0, items: [] }` (giao diện báo "Không tìm thấy hồ sơ phù hợp.") | Đúng như mong đợi |
| WB_UC1.29_04 | 1, 3, 4, 5, 6, 5, 8 | `keyword` = "Trần", `orgUnitId` = Khoa Kinh tế | `{ total: 0, items: [] }` (C không khớp tên, không khớp mã) | Đúng như mong đợi |

**Độ bao phủ C2 = 6/6 nhánh = 100%** (4 ca ứng với 4 đường cơ sở).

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

*Cách sinh ca kiểm thử:* với `||`, 6b chỉ được xét khi 6a Sai; WB_UC1.29_01 cho 6a Đúng nên không xét 6b, WB_UC1.29_04 cho 6a Sai, 6b Sai; cần thêm WB_UC1.29_05 tìm theo đúng mã cán bộ (tên không chứa từ khóa) để 6b Đúng.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 1 | `!keyword` | WB_UC1.29_02 | WB_UC1.29_01, 04, 05 |
| 5 | còn hồ sơ trong `employees` | WB_UC1.29_01, 04, 05 | WB_UC1.29_01, 04, 05 |
| 6a | `emp.fullName.includes(keyword)` | WB_UC1.29_01 | WB_UC1.29_04, 05 |
| 6b | `emp.staffCode === keyword` | WB_UC1.29_05 | WB_UC1.29_04 |

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.29_01 | 1, 3, 4, 5, 6a, 7, 5, 8 | `keyword` = "Nguyễn", `orgUnitId` = Khoa Kinh tế | `{ total: 1, items: [C] }` | Đúng như mong đợi |
| WB_UC1.29_02 | 1, 2 | `keyword` = "", `orgUnitId` = Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi |
| WB_UC1.29_04 | 1, 3, 4, 5, 6a, 6b, 5, 8 | `keyword` = "Trần", `orgUnitId` = Khoa Kinh tế | `{ total: 0, items: [] }` | Đúng như mong đợi |
| WB_UC1.29_05 | 1, 3, 4, 5, 6a, 6b, 7, 5, 8 | `keyword` = "CB2026003" (mã của C), `orgUnitId` = Khoa Kinh tế | `{ total: 1, items: [C] }` (khớp theo mã cán bộ) | Đúng như mong đợi |

**Độ bao phủ C3 = 8/8 giá trị điều kiện con = 100%** (1, 5, 6a, 6b đều nhận cả Đ và S).

**g) Kiểm thử vòng lặp (`for` ở câu 5)**

Số lần lặp = số hồ sơ của đơn vị `orgUnitId`. Giả thiết một bộ môn có tối đa **n = 5** nhân sự, k = 3. Mọi ca dùng `keyword` = "Nguyễn" và mọi hồ sơ trong đơn vị đều mang họ Nguyễn (câu 6 luôn Đúng); ký hiệu `(6, 7, 5)×m` là thân vòng lặp chạy m lần.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| tcl0 | 1, 3, 4, 5, 8 | Đơn vị có 0 hồ sơ | `{ total: 0, items: [] }` | Đúng như mong đợi |
| tcl1 | 1, 3, 4, 5, 6, 7, 5, 8 | Đơn vị có 1 hồ sơ | `total = 1` | Đúng như mong đợi |
| tcl2 | 1, 3, 4, 5, (6, 7, 5)×2, 8 | Đơn vị có 2 hồ sơ | `total = 2` | Đúng như mong đợi |
| tclk (k = 3) | 1, 3, 4, 5, (6, 7, 5)×3, 8 | Đơn vị có 3 hồ sơ | `total = 3` | Đúng như mong đợi |
| tcl(n−1) | 1, 3, 4, 5, (6, 7, 5)×4, 8 | Đơn vị có 4 hồ sơ | `total = 4` | Đúng như mong đợi |
| tcln | 1, 3, 4, 5, (6, 7, 5)×5, 8 | Đơn vị có 5 hồ sơ | `total = 5` | Đúng như mong đợi |
| tcl(n+1) | 1, 3, 4, 5, (6, 7, 5)×6, 8 | Đơn vị có 6 hồ sơ | `total = 6` (mã không giới hạn số hồ sơ) | Đúng như mong đợi |

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.31: THÊM MỚI HỒ SƠ NHÂN SỰ

*Đơn vị kiểm thử:* hàm `createEmployee(data)` – tạo hồ sơ nhân sự mới, được gọi bởi `POST /api/employees`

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

*Dữ liệu gốc `B`:* `fullName: "Lê Hoàng Long"`, `dob: "1985-05-15"`, `gender: "NAM"`, `email: "long.lh@tlu.edu.vn"`, `phone: "0987650001"`. Tiền đề: năm 2026 chưa có mã cán bộ nào.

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

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.31_01 | 1, 3, 4, 6, 7, 8, 10, 11, 12 | `{ ...B, nationalId: "001085012399", orgUnitId: <id Khoa CNTT> }` (CCCD chưa có) | Tạo thành công, `staffCode = "CB2026001"`, `workStatus = "pending"`, thuộc Khoa CNTT | Đúng như mong đợi |
| WB_UC1.31_02 | 1, 2 | `{ ...B }` (không nhập `nationalId`) | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_04 | 1, 3, 4, 5 | `{ ...B, email: "long.lh2@tlu.edu.vn", nationalId: "001085012399" }` (CCCD đã có từ WB_UC1.31_01) | Lỗi "Số CCCD/CMND đã tồn tại" | Đúng như mong đợi |
| WB_UC1.31_06 | 1, 3, 4, 6, 7, 8, 9 | `{ ...B, email: "long.lh6@tlu.edu.vn", nationalId: "001085012401", orgUnitId: "00000000-0000-4000-8000-000000000000" }` | Lỗi "Đơn vị không tồn tại" | Đúng như mong đợi |

**Độ bao phủ C1 = 12/12 câu lệnh = 100%.**

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca gốc WB_UC1.31_01 đi nhánh Sai ở 1, 4, 8 và Đúng ở 6; mỗi ca còn lại lật đúng một điểm quyết định: 1 (WB_UC1.31_02), 4 (WB_UC1.31_04), 6 (WB_UC1.31_05 – không chọn đơn vị), 8 (WB_UC1.31_06).

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 1 | `!data.nationalId \|\| data.nationalId.length !== 12` | WB_UC1.31_02 | WB_UC1.31_01, 04, 05, 06 |
| 4 | `dup` | WB_UC1.31_04 | WB_UC1.31_01, 05, 06 |
| 6 | `data.orgUnitId` | WB_UC1.31_01, 06 | WB_UC1.31_05 |
| 8 | `!unit` | WB_UC1.31_06 | WB_UC1.31_01 |

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.31_01 | 1, 3, 4, 6, 7, 8, 10, 11, 12 | `{ ...B, nationalId: "001085012399", orgUnitId: <id Khoa CNTT> }` | Tạo thành công, `staffCode = "CB2026001"`, thuộc Khoa CNTT | Đúng như mong đợi |
| WB_UC1.31_02 | 1, 2 | `{ ...B }` (không nhập `nationalId`) | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_04 | 1, 3, 4, 5 | `{ ...B, email: "long.lh2@tlu.edu.vn", nationalId: "001085012399" }` (CCCD đã có) | Lỗi "Số CCCD/CMND đã tồn tại" | Đúng như mong đợi |
| WB_UC1.31_05 | 1, 3, 4, 6, 10, 11, 12 | `{ ...B, email: "long.lh5@tlu.edu.vn", nationalId: "001085012400" }` (không chọn đơn vị; đã có `CB2026001`) | Tạo thành công, `staffCode = "CB2026002"`, `workStatus = "pending"`, chưa có đơn vị | Đúng như mong đợi |
| WB_UC1.31_06 | 1, 3, 4, 6, 7, 8, 9 | `{ ...B, email: "long.lh6@tlu.edu.vn", nationalId: "001085012401", orgUnitId: "00000000-0000-4000-8000-000000000000" }` | Lỗi "Đơn vị không tồn tại" | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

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

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.31_01 | 1a, 1b, 3, 4, 6, 7, 8, 10, 11, 12 | `{ ...B, nationalId: "001085012399", orgUnitId: <id Khoa CNTT> }` | Tạo thành công, `staffCode = "CB2026001"` | Đúng như mong đợi |
| WB_UC1.31_02 | 1a, 2 | `{ ...B }` (không nhập `nationalId`) | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_03 | 1a, 1b, 2 | `{ ...B, nationalId: "00108501239" }` (11 chữ số) | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_04 | 1a, 1b, 3, 4, 5 | `{ ...B, email: "long.lh2@tlu.edu.vn", nationalId: "001085012399" }` (CCCD đã có) | Lỗi "Số CCCD/CMND đã tồn tại" | Đúng như mong đợi |
| WB_UC1.31_05 | 1a, 1b, 3, 4, 6, 10, 11, 12 | `{ ...B, email: "long.lh5@tlu.edu.vn", nationalId: "001085012400" }` (không chọn đơn vị) | Tạo thành công, `staffCode = "CB2026002"`, chưa có đơn vị | Đúng như mong đợi |
| WB_UC1.31_06 | 1a, 1b, 3, 4, 6, 7, 8, 9 | `{ ...B, email: "long.lh6@tlu.edu.vn", nationalId: "001085012401", orgUnitId: "00000000-0000-4000-8000-000000000000" }` | Lỗi "Đơn vị không tồn tại" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (1a, 1b, 4, 6, 8 đều nhận cả Đ và S).

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.33: ĐÁNH DẤU THÔI VIỆC NHÂN SỰ

*Đơn vị kiểm thử:* hàm `terminateEmployee(id, data)` – đánh dấu một nhân sự thôi việc, được gọi bởi `POST /api/employees/:id/terminate`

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

*Tiền đề chung:* đăng nhập Phòng TCCB; CSDL có "Lê Hoàng Long" (đang công tác, HĐ "Còn hiệu lực", không chức vụ), "Phạm Thị Dung" (đang chờ xét, chưa có HĐ), "Nguyễn Thị Hoa" (đã thôi việc), "Nguyễn Văn An" (Trưởng khoa).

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

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.33_01 | 1, 2, 4, 6, 8, 10, 11, 12 | `id` = Lê Hoàng Long; data = `{ terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "Thỏa thuận chấm dứt HĐ trước hạn" }` | "Đánh dấu thôi việc thành công"; `workStatus = "terminated"`, HĐ chuyển "expired" | Đúng như mong đợi |
| WB_UC1.33_03 | 1, 2, 3 | `id` = "00000000-0000-4000-8000-000000000000" | Lỗi "Không tìm thấy hồ sơ nhân sự" | Đúng như mong đợi |
| WB_UC1.33_04 | 1, 2, 4, 5 | `id` = Nguyễn Thị Hoa (đã thôi việc); data = `{ terminatedOn: "2026-09-30", reason: "Nghỉ việc" }` | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." | Đúng như mong đợi |
| WB_UC1.33_05 | 1, 2, 4, 6, 7 | `id` = Nguyễn Văn An (Trưởng khoa); data = `{ terminatedOn: "2026-09-30", reason: "Nghỉ hưu" }` | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đúng như mong đợi |
| WB_UC1.33_06 | 1, 2, 4, 6, 8, 9 | `id` = Lê Hoàng Long; data = `{ terminatedOn: "2026-09-30", reason: "Định cư nước ngoài" }` (không có lý do thanh lý) | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." | Đúng như mong đợi |

**Độ bao phủ C1 = 12/12 câu lệnh = 100%.**

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca gốc WB_UC1.33_01 đi nhánh Sai ở cả 4 điểm quyết định; mỗi ca còn lại lật đúng một điểm sang Đúng: 2 (WB_UC1.33_03), 4 (WB_UC1.33_04), 6 (WB_UC1.33_05), 8 (WB_UC1.33_06).

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!emp` | WB_UC1.33_03 | WB_UC1.33_01, 04, 05, 06 |
| 4 | `emp.workStatus === "terminated"` | WB_UC1.33_04 | WB_UC1.33_01, 05, 06 |
| 6 | `emp.isManager` | WB_UC1.33_05 | WB_UC1.33_01, 06 |
| 8 | `emp.contractStatus === "valid" && !data.contractLiquidationReason` | WB_UC1.33_06 | WB_UC1.33_01 |

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.33_01 | 1, 2, 4, 6, 8, 10, 11, 12 | `id` = Lê Hoàng Long; data có `terminatedOn`, `reason`, `contractLiquidationReason` | "Đánh dấu thôi việc thành công"; HĐ chuyển "expired" | Đúng như mong đợi |
| WB_UC1.33_03 | 1, 2, 3 | `id` = "00000000-0000-4000-8000-000000000000" | Lỗi "Không tìm thấy hồ sơ nhân sự" | Đúng như mong đợi |
| WB_UC1.33_04 | 1, 2, 4, 5 | `id` = Nguyễn Thị Hoa (đã thôi việc) | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." | Đúng như mong đợi |
| WB_UC1.33_05 | 1, 2, 4, 6, 7 | `id` = Nguyễn Văn An (Trưởng khoa) | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đúng như mong đợi |
| WB_UC1.33_06 | 1, 2, 4, 6, 8, 9 | `id` = Lê Hoàng Long; data không có `contractLiquidationReason` | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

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

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.33_01 | 1, 2, 4, 6, 8a, 8b, 10, 11, 12 | `id` = Lê Hoàng Long; data có `contractLiquidationReason` | "Đánh dấu thôi việc thành công" | Đúng như mong đợi |
| WB_UC1.33_02 | 1, 2, 4, 6, 8a, 10, 11, 12 | `id` = Phạm Thị Dung (`contractStatus = "none"`); data = `{ terminatedOn: "2026-09-30", reason: "Không nhận việc" }` (không có lý do thanh lý) | "Đánh dấu thôi việc thành công"; không đòi lý do thanh lý | Đúng như mong đợi |
| WB_UC1.33_03 | 1, 2, 3 | `id` = "00000000-0000-4000-8000-000000000000" | Lỗi "Không tìm thấy hồ sơ nhân sự" | Đúng như mong đợi |
| WB_UC1.33_04 | 1, 2, 4, 5 | `id` = Nguyễn Thị Hoa (đã thôi việc) | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." | Đúng như mong đợi |
| WB_UC1.33_05 | 1, 2, 4, 6, 7 | `id` = Nguyễn Văn An (Trưởng khoa) | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đúng như mong đợi |
| WB_UC1.33_06 | 1, 2, 4, 6, 8a, 8b, 9 | `id` = Lê Hoàng Long; data không có `contractLiquidationReason` | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."; nhân sự vẫn đang công tác | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (2, 4, 6, 8a, 8b đều nhận cả Đ và S).

---

**Tổng hợp kiểm thử hộp trắng – Ngô Quang Tùng (2351170631)**

| Use Case | Hàm | Số ca | C1 | C2 | C3 |
|---|---|---|---|---|---|
| 1.29 Tìm kiếm hồ sơ nhân sự | `searchEmployees()` | 5 + 7 vòng lặp = 12 | 8/8 = 100% | 6/6 = 100% | 8/8 = 100% |
| 1.31 Thêm mới hồ sơ nhân sự | `createEmployee()` | 6 | 12/12 = 100% | 8/8 = 100% | 10/10 = 100% |
| 1.33 Đánh dấu thôi việc nhân sự | `terminateEmployee()` | 6 | 12/12 = 100% | 8/8 = 100% | 10/10 = 100% |
| **Tổng** | | **24** | | | |
