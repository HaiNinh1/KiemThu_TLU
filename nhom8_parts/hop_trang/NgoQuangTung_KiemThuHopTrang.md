**Ngô Quang Tùng – 2351170631**

**Phân hệ: Hồ sơ Nhân sự & Thôi việc**

**Kiểm thử hộp trắng (White-box testing)**

*Phương pháp:* với mỗi use case, lấy hàm xử lý chính ở backend (đã rút gọn, chỉ giữ các bước kiểm tra quan trọng), đánh số câu lệnh, vẽ CFG, tính V(G), chọn đường đi và thiết kế ca kiểm thử đạt C1, C2, C3; hàm có vòng lặp được kiểm thử thêm 7 trường hợp số lần lặp.
*Quy ước:* `db.xxx()` là hàm truy vấn CSDL, mỗi lời gọi là 1 câu lệnh; các câu lệnh tuần tự liền nhau được gộp thành một đỉnh; mọi `throw` / `return` nối về đỉnh `end`.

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

**b) Phân tích mã nguồn và lựa chọn phương pháp**

| Đặc điểm trong mã nguồn | Vị trí | Phương pháp / độ đo áp dụng |
| :--- | :--- | :--- |
| 8 câu lệnh, có 1 lệnh `throw` (câu 2) và 1 lệnh `return` (câu 8) | Câu 1–8 | **C1**: mỗi câu lệnh chạy ít nhất một lần |
| 2 điểm quyết định `if` và 1 điểm quyết định của vòng lặp `for` (còn phần tử / hết) | Câu 1, 5, 6 | **C2**: phủ cả hai nhánh của mỗi điểm; V(G) = 4 |
| Câu 6 là điều kiện phức hợp `\|\|` (khớp họ tên hoặc khớp mã cán bộ) | Câu 6 | **C3**: tách thành 2 điều kiện con |
| Vòng lặp `for` duyệt danh sách hồ sơ của đơn vị | Câu 5–7 | **Kiểm thử vòng lặp 7 trường hợp** (mục h) |

**c) Độ đo C1 – bao phủ câu lệnh**

*CFG cho C1:* câu 3, 4 tuần tự nên gộp một đỉnh; đỉnh 5 là điều kiện lặp, đỉnh 6 (nhánh Sai) và đỉnh 7 quay về 5. Cần phủ **8 câu lệnh**.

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
    n5 -->|Đ| n6{6}
    n5 -->|S| n8[8]
    n6 -->|Đ| n7[7]
    n6 -->|S| n5
    n7 --> n5
    n2 --> E(((end)))
    n8 --> E
```

Danh sách cạnh: `start→1, 1→2 (Đ), 1→3,4 (S), 2→end, 3,4→5, 5→6 (Đ), 5→8 (S), 6→7 (Đ), 6→5 (S), 7→5, 8→end`.

| Ca kiểm thử | Đường đi | Câu lệnh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.29_01 | 1, 3, 4, 5, 6, 7, 5, 8 | 1, 3, 4, 5, 6, 7, 8 | 7/8 |
| WB_UC1.29_02 | 1, 2 | 2 | 8/8 |

*Cách sinh ca kiểm thử cho C1:* (1) chọn một đường đi qua nhiều câu lệnh **chưa phủ** nhất – đường đi vào thân vòng lặp và qua câu 7 phủ được 7 câu một lúc; (2) viết **điều kiện đường đi** – giá trị mà mỗi điểm quyết định trên đường phải nhận (với vòng lặp: số lần câu 5 Đúng trước khi Sai); (3) giải điều kiện đó ra **đầu vào** (tham số `keyword`, `orgUnitId` và các hồ sơ có sẵn trong đơn vị); (4) chạy tay theo mã để có **đầu ra mong đợi** (giá trị `return` ở câu 8 hoặc thông báo `throw` ở câu 2). Lặp lại đến khi mọi câu lệnh đều được phủ.

| Ca | Đường đi | Câu lệnh cần phủ | Điều kiện đường đi | Đầu vào chọn | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.29_01 | 1, 3, 4, 5, 6, 7, 5, 8 | 1, 3, 4, 5, 6, 7, 8 | 1 S (có từ khóa); 5 Đ lần 1 (đơn vị có đúng 1 hồ sơ); 6 Đ (hồ sơ khớp từ khóa); 5 S lần 2 (hết hồ sơ) | `keyword = "Nguyễn"`, `orgUnitId` = Khoa Kinh tế (chỉ có C "Nguyễn Thị Hoa") | Câu 8: `{ total: 1, items: [C] }` |
| WB_UC1.29_02 | 1, 2 | 2 (lệnh `throw`) | 1 Đ (từ khóa rỗng) | `keyword = ""`, `orgUnitId` = Khoa CNTT | Câu 2: lỗi "Vui lòng nhập từ khóa tìm kiếm" |

⇒ Bộ ca tối thiểu cho C1: **{WB_UC1.29_01, 02}**, **C1 = 8/8 = 100%**.

**d) Độ đo C2 – bao phủ điểm quyết định**

*CFG cho C2:* giống CFG C1, cần phủ **6 nhánh** Đ/S của 3 điểm quyết định.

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

*Tập đường cơ sở:* V(G) = E − N + 2 = 11 − 9 + 2 = **4** (= 3 điểm quyết định + 1).

1. **P1:** 1, 3, 4, 5, 6, 7, 5, 8 *(gốc: đơn vị có 1 hồ sơ, hồ sơ khớp)*
2. **P2:** 1, 2 *(lật 1)*
3. **P3:** 1, 3, 4, 5, 8 *(lật 5: đơn vị không có hồ sơ, vòng lặp chạy 0 lần)*
4. **P4:** 1, 3, 4, 5, 6, 5, 8 *(lật 6: hồ sơ không khớp)*

| Ca kiểm thử | Đường đi | Nhánh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.29_01 | P1 | 1S, 5Đ, 5S, 6Đ | 4/6 |
| WB_UC1.29_02 | P2 | 1Đ | 5/6 |
| WB_UC1.29_04 | P4 | 6S | 6/6 |
| WB_UC1.29_03 | P3 | – (đường cơ sở thứ 4) | 6/6 |

*Cách sinh ca kiểm thử cho C2:* mỗi đường cơ sở cho một ca. Đường cơ sở sau được tạo từ P1 bằng cách **lật đúng một điểm quyết định**, nên đầu vào cũng chỉ đổi đúng phần dữ liệu quyết định nhánh đó; phần còn lại giữ nguyên. Lật câu 5 nghĩa là đổi **số hồ sơ** của đơn vị (về 0), lật câu 6 nghĩa là đổi **từ khóa** để hồ sơ không khớp.

| Ca | Đường cơ sở | Nhánh cần phủ | Điều kiện đường đi | Đầu vào chọn (thay đổi so với P1) | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.29_01 | P1 | 1S, 5Đ, 6Đ, 5S | 1 S; 5 Đ; 6 Đ; 5 S (sau 1 lần lặp) | `keyword = "Nguyễn"`, `orgUnitId` = Khoa Kinh tế (1 hồ sơ C) | `{ total: 1, items: [C] }` |
| WB_UC1.29_02 | P2 (lật 1) | 1Đ | 1 Đ | Đổi `keyword = ""` (đơn vị không ảnh hưởng, dùng Khoa CNTT) | Lỗi "Vui lòng nhập từ khóa tìm kiếm" |
| WB_UC1.29_03 | P3 (lật 5) | – (5S ngay lần đầu) | 1 S; 5 S ngay lần đầu (0 lần lặp) | Giữ `"Nguyễn"`; đổi `orgUnitId` = Khoa Môi trường (0 hồ sơ) | `{ total: 0, items: [] }` |
| WB_UC1.29_04 | P4 (lật 6) | 6S | 1 S; 5 Đ; 6 S (6a S và 6b S); 5 S | Giữ Khoa Kinh tế; đổi `keyword = "Trần"` (tên C không chứa "Trần", mã C ≠ "Trần") | `{ total: 0, items: [] }` |

⇒ Bộ ca tối thiểu cho C2: **{WB_UC1.29_01, 02, 04}**, **C2 = 6/6 = 100%**; thêm WB_UC1.29_03 cho đủ 4 đường cơ sở.

**e) Độ đo C3 – bao phủ điều kiện con**

*CFG cho C3:* tách câu 6 thành **6a** `emp.fullName.includes(keyword)` và **6b** `emp.staffCode === keyword`. Với `||`: 6a Đúng thì sang câu 7 luôn, không xét 6b.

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

V(G) trên CFG C3 = 13 − 10 + 2 = **5**. Cần phủ 4 điều kiện con (1, 5, 6a, 6b) × 2 = **8 giá trị**.

| Ca kiểm thử | Giá trị điều kiện con | Lũy kế |
| :--- | :--- | :---: |
| WB_UC1.29_01 | 1=S, 5=Đ, 5=S, 6a=Đ | 4/8 |
| WB_UC1.29_02 | 1=Đ | 5/8 |
| WB_UC1.29_04 | 6a=S, 6b=S | 7/8 |
| WB_UC1.29_05 | 6a=S, 6b=Đ | 8/8 |

*Cách sinh ca kiểm thử cho C3:* liệt kê các giá trị Đ/S mà mỗi điều kiện con còn thiếu, rồi chọn đầu vào làm điều kiện con đó nhận giá trị cần thiếu. Vì `||` đánh giá tắt, 6b chỉ được xét khi 6a Sai (họ tên **không** chứa từ khóa); ở WB_UC1.29_01 6a Đúng nên 6b chưa được xét. Muốn 6b = Đ phải chọn từ khóa không nằm trong họ tên nhưng **bằng đúng mã cán bộ** – đó là ca WB_UC1.29_05; 6b = S có sẵn ở WB_UC1.29_04.

| Ca | Điều kiện con cần phủ | Điều kiện đầu vào phải thỏa | Đầu vào chọn | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- |
| WB_UC1.29_01 | 1=S, 5=Đ, 5=S, 6a=Đ | Có từ khóa; đơn vị có ít nhất 1 hồ sơ; họ tên hồ sơ chứa từ khóa | Như C1: `"Nguyễn"`, Khoa Kinh tế | `{ total: 1, items: [C] }` |
| WB_UC1.29_02 | 1=Đ | Từ khóa rỗng | `keyword = ""` | Lỗi "Vui lòng nhập từ khóa tìm kiếm" |
| WB_UC1.29_04 | 6a=S, 6b=S | Họ tên không chứa từ khóa **và** mã cán bộ khác từ khóa | `"Trần"`, Khoa Kinh tế | `{ total: 0, items: [] }` |
| WB_UC1.29_05 | 6a=S, 6b=Đ | Họ tên không chứa từ khóa **nhưng** mã cán bộ bằng từ khóa | `"CB2026003"` (mã của C), Khoa Kinh tế | `{ total: 1, items: [C] }` (khớp theo mã) |

⇒ Bộ ca tối thiểu cho C3: **{WB_UC1.29_01, 02, 04, 05}**, **C3 = 8/8 = 100%**.

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

*Tiền đề chung:* CSDL có 3 hồ sơ: **A** "Nguyễn Văn An" (`CB2026001`, Khoa CNTT), **B** "Phạm Thị Dung" (`CB2026002`, Khoa CNTT), **C** "Nguyễn Thị Hoa" (`CB2026003`, Khoa Kinh tế); Khoa Môi trường chưa có hồ sơ nào.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.29_01** | P1 (6a Đ) | `keyword = "Nguyễn"`, `orgUnitId` = Khoa Kinh tế | `{ total: 1, items: [C] }` | Đúng như mong đợi | Đạt |
| **WB_UC1.29_02** | P2 | `keyword = ""`, `orgUnitId` = Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi | Đạt |
| **WB_UC1.29_03** | P3 | `keyword = "Nguyễn"`, `orgUnitId` = Khoa Môi trường | `{ total: 0, items: [] }` (giao diện báo "Không tìm thấy hồ sơ phù hợp.") | Đúng như mong đợi | Đạt |
| **WB_UC1.29_04** | P4 | `keyword = "Trần"`, `orgUnitId` = Khoa Kinh tế | `{ total: 0, items: [] }` (C không khớp tên, không khớp mã) | Đúng như mong đợi | Đạt |
| **WB_UC1.29_05** | P1 (6b Đ) | `keyword = "CB2026003"`, `orgUnitId` = Khoa Kinh tế | `{ total: 1, items: [C] }` (khớp theo mã cán bộ) | Đúng như mong đợi | Đạt |

**g) Độ bao phủ**

| Độ đo | Thành phần cần phủ | Bộ ca tối thiểu | Kết quả |
| :--- | :--- | :--- | :---: |
| C1 | 8 câu lệnh | WB_UC1.29_01, 02 | 8/8 = **100%** |
| C2 | 3 điểm quyết định × 2 = 6 nhánh | WB_UC1.29_01, 02, 04 (+03 cho đủ 4 đường cơ sở) | 6/6 = **100%** |
| C3 | 4 điều kiện con × 2 = 8 giá trị | WB_UC1.29_01, 02, 04, 05 | 8/8 = **100%** |
| Vòng lặp câu 5 | 7 trường hợp số lần lặp | tcl0 … tcl(n+1) (mục h) | 7/7 |

**h) Kiểm thử vòng lặp (`for` ở câu 5)**

Số lần lặp = số hồ sơ của đơn vị `orgUnitId`. Giả thiết một bộ môn có tối đa **n = 5** nhân sự. Mọi ca dùng `keyword = "Nguyễn"` và mọi hồ sơ trong đơn vị đều mang họ Nguyễn.

*Cách chọn đầu vào và đầu ra cho từng số lần lặp:* số lần câu 5 Đúng bằng số phần tử của `employees` (kết quả câu 3), nên chỉ cần thay **số hồ sơ của đơn vị**, giữ cố định từ khóa. Vì mọi hồ sơ đều mang họ Nguyễn, ở mỗi vòng câu 6 đều Đúng và câu 7 chạy đúng một lần, do đó đầu ra mong đợi `total` **bằng đúng số lần lặp**.

| Trường hợp | Mục đích | Đầu vào chọn | Suy ra đầu ra |
| :--- | :--- | :--- | :--- |
| tcl0 | Bỏ qua vòng lặp (câu 5 Sai ngay lần đầu) | Đơn vị 0 hồ sơ | Câu 7 không chạy → `{ total: 0, items: [] }` |
| tcl1 | Lặp đúng 1 lần | 1 hồ sơ họ Nguyễn | Câu 7 chạy 1 lần → `total = 1` |
| tcl2 | Lặp 2 lần | 2 hồ sơ họ Nguyễn | `total = 2` |
| tclk | Lặp k lần, 2 < k < n − 1 (k = 3) | 3 hồ sơ họ Nguyễn | `total = 3` |
| tcl(n−1) | Lặp n − 1 = 4 lần | 4 hồ sơ họ Nguyễn | `total = 4` |
| tcln | Lặp n = 5 lần (số tối đa giả thiết) | 5 hồ sơ họ Nguyễn | `total = 5` |
| tcl(n+1) | Lặp vượt tối đa n + 1 = 6 lần | 6 hồ sơ họ Nguyễn | Mã không giới hạn số hồ sơ → `total = 6` |

| ID | Số lần lặp | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| tcl0 | 0 | Đơn vị không có hồ sơ | `{ total: 0, items: [] }` | Đúng như mong đợi | Đạt |
| tcl1 | 1 | Đơn vị có 1 hồ sơ | `total = 1` | Đúng như mong đợi | Đạt |
| tcl2 | 2 | Đơn vị có 2 hồ sơ | `total = 2` | Đúng như mong đợi | Đạt |
| tclk (k = 3) | 3 | Đơn vị có 3 hồ sơ | `total = 3` | Đúng như mong đợi | Đạt |
| tcl(n−1) | 4 | Đơn vị có 4 hồ sơ | `total = 4` | Đúng như mong đợi | Đạt |
| tcln | 5 | Đơn vị có 5 hồ sơ | `total = 5` | Đúng như mong đợi | Đạt |
| tcl(n+1) | 6 | Đơn vị có 6 hồ sơ | `total = 6` (mã không giới hạn số hồ sơ) | Đúng như mong đợi | Đạt |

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

**b) Phân tích mã nguồn và lựa chọn phương pháp**

| Đặc điểm trong mã nguồn | Vị trí | Phương pháp / độ đo áp dụng |
| :--- | :--- | :--- |
| 12 câu lệnh, có 3 lệnh `throw` (câu 2, 5, 9) và 1 lệnh `return` | Câu 1–12 | **C1**: mỗi câu lệnh chạy ít nhất một lần |
| 4 điểm quyết định `if` | Câu 1, 4, 6, 8 | **C2**: phủ cả hai nhánh của mỗi điểm; V(G) = 5 |
| Câu 1 là điều kiện phức hợp `\|\|` (thiếu CCCD hoặc CCCD không đủ 12 số) | Câu 1 | **C3**: tách thành 2 điều kiện con |
| Không có vòng lặp | – | Không cần kiểm thử vòng lặp |

**c) Độ đo C1 – bao phủ câu lệnh**

*CFG cho C1:* câu 10, 11, 12 tuần tự nên gộp một đỉnh. Cần phủ **12 câu lệnh**.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|Đ| n2[2]
    n1 -->|S| n3[3]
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

Danh sách cạnh: `start→1, 1→2 (Đ), 1→3 (S), 2→end, 3→4, 4→5 (Đ), 4→6 (S), 5→end, 6→7 (Đ), 6→10,11,12 (S), 7→8, 8→9 (Đ), 8→10,11,12 (S), 9→end, 10,11,12→end`.

| Ca kiểm thử | Đường đi | Câu lệnh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.31_01 | 1, 3, 4, 6, 7, 8, 10, 11, 12 | 1, 3, 4, 6, 7, 8, 10, 11, 12 | 9/12 |
| WB_UC1.31_02 | 1, 2 | 2 | 10/12 |
| WB_UC1.31_04 | 1, 3, 4, 5 | 5 | 11/12 |
| WB_UC1.31_06 | 1, 3, 4, 6, 7, 8, 9 | 9 | 12/12 |

*Cách sinh ca kiểm thử cho C1:* (1) chọn một đường đi qua nhiều câu lệnh **chưa phủ** nhất – đường tạo hồ sơ thành công có chọn đơn vị phủ 9 câu; (2) viết **điều kiện đường đi** – giá trị mà mỗi điểm quyết định trên đường phải nhận; (3) giải điều kiện đó ra **đầu vào** (tham số `data` và dữ liệu có sẵn trong CSDL: CCCD đã có, đơn vị tồn tại); (4) chạy tay theo mã để có **đầu ra mong đợi** (hồ sơ trả về ở câu 12 hoặc thông báo `throw`). Mỗi lệnh `throw` nằm trên một nhánh riêng nên cần thêm một ca cho mỗi lệnh.

| Ca | Đường đi | Câu lệnh cần phủ | Điều kiện đường đi | Đầu vào chọn | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.31_01 | 1, 3, 4, 6, 7, 8, 10, 11, 12 | 1, 3, 4, 6, 7, 8, 10, 11, 12 | 1 S (có CCCD, đủ 12 ký tự); 4 S (CCCD chưa có); 6 Đ (có `orgUnitId`); 8 S (đơn vị tồn tại) | `{ ...B, nationalId: "001085012399", orgUnitId: <id Khoa CNTT> }`; CSDL chưa có CCCD này | Câu 12: hồ sơ mới `staffCode = "CB2026001"`, `workStatus = "pending"` |
| WB_UC1.31_02 | 1, 2 | 2 (lệnh `throw` thứ nhất) | 1 Đ (thiếu CCCD) | `{ ...B }` (không có `nationalId`) | Câu 2: lỗi "Số CCCD/CMND không hợp lệ" |
| WB_UC1.31_04 | 1, 3, 4, 5 | 5 (lệnh `throw` thứ hai) | 1 S; 4 Đ (CCCD đã có) | `nationalId: "001085012399"`; CSDL đã có hồ sơ với CCCD này | Câu 5: lỗi "Số CCCD/CMND đã tồn tại" |
| WB_UC1.31_06 | 1, 3, 4, 6, 7, 8, 9 | 9 (lệnh `throw` thứ ba) | 1 S; 4 S; 6 Đ; 8 Đ (đơn vị không tồn tại) | `nationalId: "001085012401"` (chưa có), `orgUnitId: "00000000-0000-4000-8000-000000000000"` | Câu 9: lỗi "Đơn vị không tồn tại" |

⇒ Bộ ca tối thiểu cho C1: **{WB_UC1.31_01, 02, 04, 06}**, **C1 = 12/12 = 100%** (3 lệnh `throw` cần 3 ca riêng, cộng 1 ca thành công).

**d) Độ đo C2 – bao phủ điểm quyết định**

*CFG cho C2:* giống CFG C1, cần phủ **8 nhánh** Đ/S của 4 điểm quyết định.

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

*Tập đường cơ sở:* V(G) = E − N + 2 = 15 − 12 + 2 = **5** (= 4 điểm quyết định + 1).

1. **P1:** 1, 3, 4, 6, 7, 8, 10, 11, 12 *(gốc: tạo hồ sơ có đơn vị công tác thành công)*
2. **P2:** 1, 2 *(lật 1)*
3. **P3:** 1, 3, 4, 5 *(lật 4)*
4. **P4:** 1, 3, 4, 6, 10, 11, 12 *(lật 6: không chọn đơn vị)*
5. **P5:** 1, 3, 4, 6, 7, 8, 9 *(lật 8)*

| Ca kiểm thử | Đường đi | Nhánh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.31_01 | P1 | 1S, 4S, 6Đ, 8S | 4/8 |
| WB_UC1.31_02 | P2 | 1Đ | 5/8 |
| WB_UC1.31_04 | P3 | 4Đ | 6/8 |
| WB_UC1.31_05 | P4 | 6S | 7/8 |
| WB_UC1.31_06 | P5 | 8Đ | 8/8 |

*Cách sinh ca kiểm thử cho C2:* mỗi đường cơ sở cho một ca. Mỗi đường P2–P5 được tạo từ P1 bằng cách **lật đúng một điểm quyết định**, nên đầu vào cũng chỉ đổi đúng phần dữ liệu quyết định nhánh đó; phần còn lại giữ nguyên. (Riêng email và CCCD ở các ca sau được đổi sang giá trị mới để không vô tình rơi vào nhánh trùng CCCD của câu 4.)

| Ca | Đường cơ sở | Nhánh cần phủ | Điều kiện đường đi | Đầu vào chọn (thay đổi so với P1) | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.31_01 | P1 | 1S, 4S, 6Đ, 8S | 1 S, 4 S, 6 Đ, 8 S | `nationalId: "001085012399"` (chưa có), `orgUnitId` = Khoa CNTT | Tạo hồ sơ `CB2026001`, `workStatus = "pending"`, thuộc Khoa CNTT |
| WB_UC1.31_02 | P2 (lật 1) | 1Đ | 1 Đ | Bỏ `nationalId` | Lỗi "Số CCCD/CMND không hợp lệ" |
| WB_UC1.31_04 | P3 (lật 4) | 4Đ | 1 S, 4 Đ | Giữ `nationalId: "001085012399"` nhưng CSDL **đã có** CCCD này (tạo ở WB_UC1.31_01) | Lỗi "Số CCCD/CMND đã tồn tại" |
| WB_UC1.31_05 | P4 (lật 6) | 6S | 1 S, 4 S, 6 S | Bỏ `orgUnitId`; CCCD mới `"001085012400"` | Tạo hồ sơ `CB2026002`, `workStatus = "pending"`, chưa có đơn vị |
| WB_UC1.31_06 | P5 (lật 8) | 8Đ | 1 S, 4 S, 6 Đ, 8 Đ | `orgUnitId: "00000000-0000-4000-8000-000000000000"` (không tồn tại); CCCD mới `"001085012401"` | Lỗi "Đơn vị không tồn tại" |

⇒ Bộ ca tối thiểu cho C2: **{WB_UC1.31_01, 02, 04, 05, 06}**, **C2 = 8/8 = 100%**, cũng chính là 5 đường cơ sở.

**e) Độ đo C3 – bao phủ điều kiện con**

*CFG cho C3:* tách câu 1 thành **1a** `!data.nationalId` và **1b** `data.nationalId.length !== 12`. Với `||`: 1a Đúng thì sang câu 2 luôn, không xét 1b.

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

V(G) trên CFG C3 = 17 − 13 + 2 = **6**. Cần phủ 5 điều kiện con (1a, 1b, 4, 6, 8) × 2 = **10 giá trị**.

| Ca kiểm thử | Giá trị điều kiện con | Lũy kế |
| :--- | :--- | :---: |
| WB_UC1.31_01 | 1a=S, 1b=S, 4=S, 6=Đ, 8=S | 5/10 |
| WB_UC1.31_02 | 1a=Đ | 6/10 |
| WB_UC1.31_03 | 1a=S, 1b=Đ | 7/10 |
| WB_UC1.31_04 | 4=Đ | 8/10 |
| WB_UC1.31_05 | 6=S | 9/10 |
| WB_UC1.31_06 | 8=Đ | 10/10 |

*Cách sinh ca kiểm thử cho C3:* liệt kê các giá trị Đ/S mà mỗi điều kiện con còn thiếu, rồi chọn đầu vào làm điều kiện con đó nhận giá trị cần thiếu. Vì `||` đánh giá tắt, 1b chỉ được xét khi 1a Sai (**có** nhập CCCD); ở WB_UC1.31_02 1a Đúng nên 1b không được xét. Vì vậy phải thêm ca WB_UC1.31_03: có CCCD nhưng độ dài khác 12 (11 chữ số) để 1b = Đ.

| Ca | Điều kiện con cần phủ | Điều kiện đầu vào phải thỏa | Đầu vào chọn | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- |
| WB_UC1.31_01 | 1a=S, 1b=S, 4=S, 6=Đ, 8=S | Có CCCD đủ 12 ký tự, chưa có trong CSDL; có `orgUnitId` của đơn vị tồn tại | Như C1 | Tạo hồ sơ `CB2026001` |
| WB_UC1.31_02 | 1a=Đ | Không có `nationalId` | `{ ...B }` | Lỗi "Số CCCD/CMND không hợp lệ" |
| WB_UC1.31_03 | 1a=S, 1b=Đ | Có CCCD nhưng độ dài ≠ 12 | `nationalId: "00108501239"` (11 chữ số) | Lỗi "Số CCCD/CMND không hợp lệ" |
| WB_UC1.31_04 | 4=Đ | CCCD hợp lệ nhưng đã có trong CSDL | `nationalId: "001085012399"` (đã có) | Lỗi "Số CCCD/CMND đã tồn tại" |
| WB_UC1.31_05 | 6=S | CCCD hợp lệ, chưa có; không có `orgUnitId` | `nationalId: "001085012400"`, không chọn đơn vị | Tạo hồ sơ `CB2026002`, chưa có đơn vị |
| WB_UC1.31_06 | 8=Đ | Có `orgUnitId` nhưng đơn vị không tồn tại | `orgUnitId: "00000000-0000-4000-8000-000000000000"` | Lỗi "Đơn vị không tồn tại" |

⇒ Bộ ca tối thiểu cho C3: **{WB_UC1.31_01 … 06}**, **C3 = 10/10 = 100%**.

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

*Dữ liệu gốc `B`:* `fullName: "Lê Hoàng Long"`, `dob: "1985-05-15"`, `gender: "NAM"`, `email: "long.lh@tlu.edu.vn"`, `phone: "0987650001"`.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.31_01** | P1 | `{ ...B, nationalId: "001085012399", orgUnitId: <id Khoa CNTT> }`<br>Tiền đề: năm 2026 chưa có mã cán bộ nào, chưa có CCCD này | Tạo thành công, `staffCode = "CB2026001"`, `workStatus = "pending"`, thuộc Khoa CNTT | Đúng như mong đợi | Đạt |
| **WB_UC1.31_02** | P2 (1a Đ) | `{ ...B }` (không nhập `nationalId`) | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi | Đạt |
| **WB_UC1.31_03** | P2 (1b Đ) | `{ ...B, nationalId: "00108501239" }` (11 chữ số) | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi | Đạt |
| **WB_UC1.31_04** | P3 | `{ ...B, email: "long.lh2@tlu.edu.vn", nationalId: "001085012399" }`<br>Tiền đề: đã có hồ sơ `CB2026001` với CCCD này (tạo ở WB_UC1.31_01) | Lỗi "Số CCCD/CMND đã tồn tại" | Đúng như mong đợi | Đạt |
| **WB_UC1.31_05** | P4 | `{ ...B, email: "long.lh5@tlu.edu.vn", nationalId: "001085012400" }` (không chọn đơn vị)<br>Tiền đề: đã có `CB2026001` | Tạo thành công, `staffCode = "CB2026002"`, `workStatus = "pending"`, chưa có đơn vị | Đúng như mong đợi | Đạt |
| **WB_UC1.31_06** | P5 | `{ ...B, email: "long.lh6@tlu.edu.vn", nationalId: "001085012401", orgUnitId: "00000000-0000-4000-8000-000000000000" }` | Lỗi "Đơn vị không tồn tại" | Đúng như mong đợi | Đạt |

**g) Độ bao phủ**

| Độ đo | Thành phần cần phủ | Bộ ca tối thiểu | Kết quả |
| :--- | :--- | :--- | :---: |
| C1 | 12 câu lệnh | WB_UC1.31_01, 02, 04, 06 | 12/12 = **100%** |
| C2 | 4 điểm quyết định × 2 = 8 nhánh | WB_UC1.31_01, 02, 04, 05, 06 | 8/8 = **100%** |
| C3 | 5 điều kiện con × 2 = 10 giá trị | WB_UC1.31_01 … 06 | 10/10 = **100%** |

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

**b) Phân tích mã nguồn và lựa chọn phương pháp**

| Đặc điểm trong mã nguồn | Vị trí | Phương pháp / độ đo áp dụng |
| :--- | :--- | :--- |
| 12 câu lệnh, có 4 lệnh `throw` (câu 3, 5, 7, 9) và 1 lệnh `return` | Câu 1–12 | **C1**: mỗi câu lệnh chạy ít nhất một lần |
| 4 điểm quyết định `if` | Câu 2, 4, 6, 8 | **C2**: phủ cả hai nhánh của mỗi điểm; V(G) = 5 |
| Câu 8 là điều kiện phức hợp `&&` (HĐ còn hiệu lực và thiếu lý do thanh lý) | Câu 8 | **C3**: tách thành 2 điều kiện con |
| Không có vòng lặp | – | Không cần kiểm thử vòng lặp |

**c) Độ đo C1 – bao phủ câu lệnh**

*CFG cho C1:* câu 10, 11, 12 tuần tự nên gộp một đỉnh. Cần phủ **12 câu lệnh**.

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
    n6 -->|S| n8{8}
    n8 -->|Đ| n9[9]
    n8 -->|S| n1012["10,11,12"]
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n1012 --> E
```

Danh sách cạnh: `start→1, 1→2, 2→3 (Đ), 2→4 (S), 3→end, 4→5 (Đ), 4→6 (S), 5→end, 6→7 (Đ), 6→8 (S), 7→end, 8→9 (Đ), 8→10,11,12 (S), 9→end, 10,11,12→end`.

| Ca kiểm thử | Đường đi | Câu lệnh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.33_01 | 1, 2, 4, 6, 8, 10, 11, 12 | 1, 2, 4, 6, 8, 10, 11, 12 | 8/12 |
| WB_UC1.33_03 | 1, 2, 3 | 3 | 9/12 |
| WB_UC1.33_04 | 1, 2, 4, 5 | 5 | 10/12 |
| WB_UC1.33_05 | 1, 2, 4, 6, 7 | 7 | 11/12 |
| WB_UC1.33_06 | 1, 2, 4, 6, 8, 9 | 9 | 12/12 |

*Cách sinh ca kiểm thử cho C1:* (1) chọn một đường đi qua nhiều câu lệnh **chưa phủ** nhất – đường đánh dấu thôi việc thành công phủ 8 câu; (2) viết **điều kiện đường đi** – giá trị mà mỗi điểm quyết định trên đường phải nhận; (3) giải điều kiện đó ra **đầu vào** (tham số `id`, `data` và trạng thái của hồ sơ trong CSDL: tình trạng công tác, chức vụ, hợp đồng); (4) chạy tay theo mã để có **đầu ra mong đợi** (thông báo `return` ở câu 12 hoặc thông báo `throw`). Mỗi lệnh `throw` cần một ca riêng.

| Ca | Đường đi | Câu lệnh cần phủ | Điều kiện đường đi | Đầu vào chọn | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.33_01 | 1, 2, 4, 6, 8, 10, 11, 12 | 1, 2, 4, 6, 8, 10, 11, 12 | 2 S (tìm thấy); 4 S (chưa thôi việc); 6 S (không giữ chức vụ); 8 S (HĐ còn hiệu lực nhưng **có** lý do thanh lý) | `id` = Lê Hoàng Long; `data` có `terminatedOn`, `reason`, `contractLiquidationReason` | Câu 12: "Đánh dấu thôi việc thành công" |
| WB_UC1.33_03 | 1, 2, 3 | 3 | 2 Đ (không tìm thấy) | `id = "00000000-0000-4000-8000-000000000000"` | Câu 3: lỗi "Không tìm thấy hồ sơ nhân sự" |
| WB_UC1.33_04 | 1, 2, 4, 5 | 5 | 2 S; 4 Đ (`workStatus = "terminated"`) | `id` = Nguyễn Thị Hoa (đã thôi việc) | Câu 5: lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." |
| WB_UC1.33_05 | 1, 2, 4, 6, 7 | 7 | 2 S; 4 S; 6 Đ (`isManager`) | `id` = Nguyễn Văn An (Trưởng khoa) | Câu 7: lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." |
| WB_UC1.33_06 | 1, 2, 4, 6, 8, 9 | 9 | 2 S; 4 S; 6 S; 8 Đ (HĐ còn hiệu lực **và** thiếu lý do thanh lý) | `id` = Lê Hoàng Long; `data` không có `contractLiquidationReason` | Câu 9: lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." |

⇒ Bộ ca tối thiểu cho C1: **{WB_UC1.33_01, 03, 04, 05, 06}**, **C1 = 12/12 = 100%** (4 lệnh `throw` cần 4 ca riêng, cộng 1 ca thành công).

**d) Độ đo C2 – bao phủ điểm quyết định**

*CFG cho C2:* giống CFG C1, cần phủ **8 nhánh** Đ/S của 4 điểm quyết định.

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

*Tập đường cơ sở:* V(G) = E − N + 2 = 15 − 12 + 2 = **5** (= 4 điểm quyết định + 1).

1. **P1:** 1, 2, 4, 6, 8, 10, 11, 12 *(gốc: đánh dấu thôi việc thành công)*
2. **P2:** 1, 2, 3 *(lật 2)*
3. **P3:** 1, 2, 4, 5 *(lật 4)*
4. **P4:** 1, 2, 4, 6, 7 *(lật 6)*
5. **P5:** 1, 2, 4, 6, 8, 9 *(lật 8)*

| Ca kiểm thử | Đường đi | Nhánh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.33_01 | P1 | 2S, 4S, 6S, 8S | 4/8 |
| WB_UC1.33_03 | P2 | 2Đ | 5/8 |
| WB_UC1.33_04 | P3 | 4Đ | 6/8 |
| WB_UC1.33_05 | P4 | 6Đ | 7/8 |
| WB_UC1.33_06 | P5 | 8Đ | 8/8 |

*Cách sinh ca kiểm thử cho C2:* mỗi đường cơ sở cho một ca. Mỗi đường P2–P5 được tạo từ P1 bằng cách **lật đúng một điểm quyết định**, nên đầu vào chỉ đổi đúng phần dữ liệu quyết định nhánh đó: lật 2, 4, 6 là đổi **nhân sự** (không tồn tại / đã thôi việc / đang giữ chức vụ); lật 8 là giữ nguyên nhân sự Lê Hoàng Long và **bỏ lý do thanh lý**.

| Ca | Đường cơ sở | Nhánh cần phủ | Điều kiện đường đi | Đầu vào chọn (thay đổi so với P1) | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.33_01 | P1 | 2S, 4S, 6S, 8S | 2 S, 4 S, 6 S, 8 S | `id` = Lê Hoàng Long (đang công tác, HĐ còn hiệu lực, không chức vụ); `data` có lý do thanh lý | "Đánh dấu thôi việc thành công"; HĐ chuyển "expired" |
| WB_UC1.33_03 | P2 (lật 2) | 2Đ | 2 Đ | Đổi `id` = `"00000000-0000-4000-8000-000000000000"` | Lỗi "Không tìm thấy hồ sơ nhân sự" |
| WB_UC1.33_04 | P3 (lật 4) | 4Đ | 2 S, 4 Đ | Đổi `id` = Nguyễn Thị Hoa (đã thôi việc) | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." |
| WB_UC1.33_05 | P4 (lật 6) | 6Đ | 2 S, 4 S, 6 Đ | Đổi `id` = Nguyễn Văn An (Trưởng khoa) | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." |
| WB_UC1.33_06 | P5 (lật 8) | 8Đ | 2 S, 4 S, 6 S, 8 Đ | Giữ Lê Hoàng Long; bỏ `contractLiquidationReason` | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." |

⇒ Bộ ca tối thiểu cho C2: **{WB_UC1.33_01, 03, 04, 05, 06}**, **C2 = 8/8 = 100%**, cũng chính là 5 đường cơ sở.

**e) Độ đo C3 – bao phủ điều kiện con**

*CFG cho C3:* tách câu 8 thành **8a** `emp.contractStatus === "valid"` và **8b** `!data.contractLiquidationReason`. Với `&&`: 8a Sai thì sang câu 10 luôn, không xét 8b.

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

V(G) trên CFG C3 = 17 − 13 + 2 = **6**. Cần phủ 5 điều kiện con (2, 4, 6, 8a, 8b) × 2 = **10 giá trị**.

| Ca kiểm thử | Giá trị điều kiện con | Lũy kế |
| :--- | :--- | :---: |
| WB_UC1.33_01 | 2=S, 4=S, 6=S, 8a=Đ, 8b=S | 5/10 |
| WB_UC1.33_02 | 8a=S | 6/10 |
| WB_UC1.33_03 | 2=Đ | 7/10 |
| WB_UC1.33_04 | 4=Đ | 8/10 |
| WB_UC1.33_05 | 6=Đ | 9/10 |
| WB_UC1.33_06 | 8a=Đ, 8b=Đ | 10/10 |

*Cách sinh ca kiểm thử cho C3:* liệt kê các giá trị Đ/S mà mỗi điều kiện con còn thiếu, rồi chọn đầu vào làm điều kiện con đó nhận giá trị cần thiếu. Vì `&&` đánh giá tắt, 8b chỉ được xét khi 8a Đúng (HĐ **còn hiệu lực**); muốn 8a = S phải chọn nhân sự không có HĐ hiệu lực – đó là ca WB_UC1.33_02 (Phạm Thị Dung, chưa có HĐ), khi đó 8b không được xét và hàm đi thẳng câu 10 dù không có lý do thanh lý. Hai giá trị của 8b lấy từ cùng nhân sự Lê Hoàng Long: có lý do thanh lý (WB_UC1.33_01) và không có (WB_UC1.33_06).

| Ca | Điều kiện con cần phủ | Điều kiện đầu vào phải thỏa | Đầu vào chọn | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- |
| WB_UC1.33_01 | 2=S, 4=S, 6=S, 8a=Đ, 8b=S | Hồ sơ tồn tại, chưa thôi việc, không chức vụ; `contractStatus = "valid"`; **có** lý do thanh lý | Như C1: Lê Hoàng Long, có `contractLiquidationReason` | "Đánh dấu thôi việc thành công" |
| WB_UC1.33_02 | 8a=S | Hồ sơ hợp lệ nhưng `contractStatus ≠ "valid"` | Phạm Thị Dung (`contractStatus = "none"`), không có lý do thanh lý | "Đánh dấu thôi việc thành công"; không đòi lý do thanh lý |
| WB_UC1.33_03 | 2=Đ | `findEmployee(id)` trả về rỗng | `id = "00000000-0000-4000-8000-000000000000"` | Lỗi "Không tìm thấy hồ sơ nhân sự" |
| WB_UC1.33_04 | 4=Đ | `workStatus = "terminated"` | Nguyễn Thị Hoa | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." |
| WB_UC1.33_05 | 6=Đ | `isManager = true` | Nguyễn Văn An (Trưởng khoa) | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." |
| WB_UC1.33_06 | 8a=Đ, 8b=Đ | `contractStatus = "valid"` **và** không có lý do thanh lý | Lê Hoàng Long, không có `contractLiquidationReason` | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." |

⇒ Bộ ca tối thiểu cho C3: **{WB_UC1.33_01 … 06}**, **C3 = 10/10 = 100%**.

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

*Tiền đề chung:* đăng nhập Phòng TCCB; CSDL có "Lê Hoàng Long" (đang công tác, HĐ "Còn hiệu lực", không chức vụ), "Phạm Thị Dung" (đang chờ xét, chưa có HĐ), "Nguyễn Thị Hoa" (đã thôi việc), "Nguyễn Văn An" (Trưởng khoa).

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.33_01** | P1 (8a Đ) | `id` = Lê Hoàng Long; data = `{ terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "Thỏa thuận chấm dứt HĐ trước hạn" }` | "Đánh dấu thôi việc thành công"; `workStatus = "terminated"`, HĐ chuyển "expired" | Đúng như mong đợi | Đạt |
| **WB_UC1.33_02** | P1 (8a S) | `id` = Phạm Thị Dung (`contractStatus = "none"`); data = `{ terminatedOn: "2026-09-30", reason: "Không nhận việc" }` (không có lý do thanh lý) | "Đánh dấu thôi việc thành công"; không đòi lý do thanh lý | Đúng như mong đợi | Đạt |
| **WB_UC1.33_03** | P2 | `id` = "00000000-0000-4000-8000-000000000000" | Lỗi "Không tìm thấy hồ sơ nhân sự" | Đúng như mong đợi | Đạt |
| **WB_UC1.33_04** | P3 | `id` = Nguyễn Thị Hoa (đã thôi việc); data = `{ terminatedOn: "2026-09-30", reason: "Nghỉ việc" }` | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." | Đúng như mong đợi | Đạt |
| **WB_UC1.33_05** | P4 | `id` = Nguyễn Văn An (Trưởng khoa); data = `{ terminatedOn: "2026-09-30", reason: "Nghỉ hưu" }` | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đúng như mong đợi | Đạt |
| **WB_UC1.33_06** | P5 | `id` = Lê Hoàng Long; data = `{ terminatedOn: "2026-09-30", reason: "Định cư nước ngoài" }` (không có lý do thanh lý) | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."; nhân sự vẫn đang công tác | Đúng như mong đợi | Đạt |

**g) Độ bao phủ**

| Độ đo | Thành phần cần phủ | Bộ ca tối thiểu | Kết quả |
| :--- | :--- | :--- | :---: |
| C1 | 12 câu lệnh | WB_UC1.33_01, 03, 04, 05, 06 | 12/12 = **100%** |
| C2 | 4 điểm quyết định × 2 = 8 nhánh | WB_UC1.33_01, 03, 04, 05, 06 | 8/8 = **100%** |
| C3 | 5 điều kiện con × 2 = 10 giá trị | WB_UC1.33_01 … 06 | 10/10 = **100%** |

---

**Tổng hợp kiểm thử hộp trắng – Ngô Quang Tùng (2351170631)**

| Use Case | Hàm | Số ca | C1 | C2 | C3 |
|---|---|---|---|---|---|
| 1.29 Tìm kiếm hồ sơ nhân sự | `searchEmployees()` | 5 + 7 vòng lặp = 12 | 8/8 = 100% | 6/6 = 100% | 8/8 = 100% |
| 1.31 Thêm mới hồ sơ nhân sự | `createEmployee()` | 6 | 12/12 = 100% | 8/8 = 100% | 10/10 = 100% |
| 1.33 Đánh dấu thôi việc nhân sự | `terminateEmployee()` | 6 | 12/12 = 100% | 8/8 = 100% | 10/10 = 100% |
| **Tổng** | | **24** | | | |
