**Nguyễn Hải Ninh – 2351170609**

**Phân hệ: Cơ cấu Tổ chức, Bổ nhiệm & Bãi nhiệm**

**Kiểm thử hộp trắng (White-box testing)**

*Quy ước:* `db.xxx()` là hàm truy vấn CSDL, mỗi lời gọi là 1 câu lệnh; các câu lệnh tuần tự liền nhau được gộp thành một đỉnh; mọi `throw` / `return` nối về đỉnh `end`. Số đỉnh N tính cả `start` và `end`.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.8: TẠO MỚI ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Đơn vị kiểm thử:* hàm `createOrgUnit(data)` – tạo đơn vị mới, được gọi bởi `POST /api/org-units`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function createOrgUnit(data) {
  if (data.parentId) {                                         // 1
    const parent = await db.findUnit(data.parentId);           // 2
    if (!parent || parent.status !== "active")                 // 3
      throw new Error("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động"); // 4
  }
  const existing = await db.findUnitByCode(data.unitCode);     // 5
  if (existing)                                                // 6
    throw new Error("Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."); // 7
  const unit = await db.insertUnit(data);                      // 8
  return unit;                                                 // 9
}
```

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: có parentId"| n2[2]
    n1 -->|"S: không có parentId"| n5[5]
    n2 --> n3{3}
    n3 -->|"Đ: cha không hợp lệ"| n4[4]
    n3 -->|"S: cha đang hoạt động"| n5
    n4 --> E(((end)))
    n5 --> n6{6}
    n6 -->|"Đ: trùng mã"| n7[7]
    n6 -->|"S: mã mới"| n89["8,9"]
    n7 --> E
    n89 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* câu 4 và câu 7 là hai lệnh `throw` nằm trên hai nhánh khác nhau, còn câu 8, 9 chỉ chạy khi không có lỗi, nên cần ít nhất 3 đường đi: đường thành công (WB_UC1.8_01) và một đường cho mỗi lệnh `throw` (WB_UC1.8_03, WB_UC1.8_05). Đầu vào được chọn sao cho các điểm quyết định trên đường nhận đúng giá trị Đ/S; đầu ra mong đợi là lệnh `return` / `throw` ở cuối đường.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.8_01 | 1, 2, 3, 5, 6, 8, 9 | `parentId` = Khoa CNTT (đang hoạt động), `unitCode` = "BM-HTTT" (chưa có), `unitName` = "Bộ môn Hệ thống thông tin" | Trả về đơn vị mới thuộc Khoa CNTT | Đúng như mong đợi |
| WB_UC1.8_03 | 1, 2, 3, 4 | `parentId` = "id-khong-ton-tai", `unitCode` = "BM-X" | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi |
| WB_UC1.8_05 | 1, 5, 6, 7 | Không có `parentId`, `unitCode` = "CNTT" (đã có) | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Đúng như mong đợi |

**Độ bao phủ C1 = 9/9 câu lệnh = 100%.**

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* WB_UC1.8_01 đi nhánh Đ ở câu 1 và nhánh S ở câu 3, 6; mỗi ca còn lại lật một điểm quyết định sang nhánh còn thiếu (03 lật câu 3, 05 lật câu 1 và 6); WB_UC1.8_02 thêm để đủ 4 đường cơ sở.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 1 | `data.parentId` | WB_UC1.8_01, WB_UC1.8_03 | WB_UC1.8_02, WB_UC1.8_05 |
| 3 | `!parent \|\| parent.status !== "active"` | WB_UC1.8_03 | WB_UC1.8_01 |
| 6 | `existing` | WB_UC1.8_05 | WB_UC1.8_01, WB_UC1.8_02 |

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.8_01 | 1, 2, 3, 5, 6, 8, 9 | `parentId` = Khoa CNTT (đang hoạt động), `unitCode` = "BM-HTTT" (chưa có) | Trả về đơn vị mới thuộc Khoa CNTT | Đúng như mong đợi |
| WB_UC1.8_02 | 1, 5, 6, 8, 9 | Không có `parentId`, `unitCode` = "TT-DBCL" (chưa có), `unitName` = "Trung tâm Đảm bảo chất lượng" | Trả về đơn vị cấp gốc | Đúng như mong đợi |
| WB_UC1.8_03 | 1, 2, 3, 4 | `parentId` = "id-khong-ton-tai", `unitCode` = "BM-X" | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi |
| WB_UC1.8_05 | 1, 5, 6, 7 | Không có `parentId`, `unitCode` = "CNTT" (đã có) | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Đúng như mong đợi |

**Độ bao phủ C2 = 6/6 nhánh = 100%** (4 ca ứng với 4 đường cơ sở).

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 3 tách thành **3a** `!parent` và **3b** `parent.status !== "active"`; với `||`, 3a Đúng thì sang câu 4 luôn, không xét 3b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|Đ| n2[2]
    n1 -->|S| n5[5]
    n2 --> n3a{"3a: !parent"}
    n3a -->|Đ| n4[4]
    n3a -->|S| n3b{"3b: status ≠ active"}
    n3b -->|Đ| n4
    n3b -->|S| n5
    n4 --> E(((end)))
    n5 --> n6{6}
    n6 -->|Đ| n7[7]
    n6 -->|S| n89["8,9"]
    n7 --> E
    n89 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* do `||` đánh giá tắt, 3b chỉ được xét khi 3a Sai (đơn vị cha có tồn tại). WB_UC1.8_03 cho 3a = Đ nhưng không xét 3b, nên muốn 3b = Đ phải thêm WB_UC1.8_04: đơn vị cha tồn tại nhưng đã giải thể.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 1 | `data.parentId` | WB_UC1.8_01, WB_UC1.8_03, WB_UC1.8_04 | WB_UC1.8_05 |
| 3a | `!parent` | WB_UC1.8_03 | WB_UC1.8_01, WB_UC1.8_04 |
| 3b | `parent.status !== "active"` | WB_UC1.8_04 | WB_UC1.8_01 |
| 6 | `existing` | WB_UC1.8_05 | WB_UC1.8_01 |

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.8_01 | 1, 2, 3a, 3b, 5, 6, 8, 9 | `parentId` = Khoa CNTT (đang hoạt động), `unitCode` = "BM-HTTT" (chưa có) | Trả về đơn vị mới thuộc Khoa CNTT | Đúng như mong đợi |
| WB_UC1.8_03 | 1, 2, 3a, 4 | `parentId` = "id-khong-ton-tai", `unitCode` = "BM-X" | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi |
| WB_UC1.8_04 | 1, 2, 3a, 3b, 4 | `parentId` = Trung tâm Tin học (đã giải thể), `unitCode` = "TO-HTKT" | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi |
| WB_UC1.8_05 | 1, 5, 6, 7 | Không có `parentId`, `unitCode` = "CNTT" (đã có) | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Đúng như mong đợi |

**Độ bao phủ C3 = 8/8 giá trị điều kiện con = 100%** (1, 3a, 3b, 6 đều nhận cả Đ và S).

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.10: GIẢI THỂ ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Đơn vị kiểm thử:* hàm `dissolveOrgUnit(id, body)` – giải thể một đơn vị, được gọi bởi `POST /api/org-units/:id/dissolve`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function dissolveOrgUnit(id, body) {
  const unit = await db.findUnit(id);                          // 1
  if (!unit)                                                   // 2
    throw new Error("Không tìm thấy đơn vị tổ chức");          // 3
  if (unit.status !== "active")                                // 4
    throw new Error("Đơn vị này không còn hoạt động");         // 5
  if (!body.decisionNo || !body.effectiveOn)                   // 6
    throw new Error("Vui lòng nhập số và ngày hiệu lực của quyết định"); // 7
  const children = await db.findActiveChildren(id);            // 8
  if (children.length > 0 && !body.newParentId)                // 9
    throw new Error("Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc"); // 10
  await db.moveChildren(id, body.newParentId);                 // 11
  await db.updateStatus(id, "dissolved");                      // 12
  return { message: "Giải thể đơn vị thành công" };            // 13
}
```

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
    n4 -->|"Đ: không active"| n5[5]
    n4 -->|"S: active"| n6{6}
    n6 -->|"Đ: thiếu quyết định"| n7[7]
    n6 -->|"S: đủ quyết định"| n8[8]
    n8 --> n9{9}
    n9 -->|"Đ: có con, chưa chọn đơn vị mới"| n10[10]
    n9 -->|"S: ngược lại"| n1113["11,12,13"]
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n10 --> E
    n1113 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* mỗi lệnh `throw` (câu 3, 5, 7, 10) kết thúc hàm nên phải nằm trên một đường riêng; cộng với đường thành công (câu 11–13) cần 5 ca. Với mỗi ca lỗi, các điểm quyết định đứng trước đi nhánh Sai, điểm ngay trước lệnh `throw` đi nhánh Đúng; đầu vào được chọn để thỏa các giá trị đó, đầu ra mong đợi là thông báo của lệnh `throw` / `return` cuối đường.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.10_01 | 1, 2, 4, 6, 8, 9, 11, 12, 13 | `id` = Khoa Môi trường (đang hoạt động, 2 bộ môn trực thuộc); `decisionNo` = "QD-01/2026", `effectiveOn` = "2026-06-01", `newParentId` = Khoa Kỹ thuật tài nguyên nước | "Giải thể đơn vị thành công"; 2 bộ môn chuyển sang Khoa Kỹ thuật tài nguyên nước | Đúng như mong đợi |
| WB_UC1.10_03 | 1, 2, 3 | `id` = "id-khong-ton-tai" | Lỗi "Không tìm thấy đơn vị tổ chức" | Đúng như mong đợi |
| WB_UC1.10_04 | 1, 2, 4, 5 | `id` = Trung tâm Tin học (đã giải thể) | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.10_05 | 1, 2, 4, 6, 7 | `id` = Bộ môn Tin học ứng dụng (đang hoạt động); `effectiveOn` = "2026-06-01", thiếu `decisionNo` | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" | Đúng như mong đợi |
| WB_UC1.10_07 | 1, 2, 4, 6, 8, 9, 10 | `id` = Khoa Môi trường (2 bộ môn); `decisionNo` = "QD-01/2026", `effectiveOn` = "2026-06-01", không có `newParentId` | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc" | Đúng như mong đợi |

**Độ bao phủ C1 = 13/13 câu lệnh = 100%.**

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* WB_UC1.10_01 đi nhánh Sai ở cả 4 điểm quyết định (giải thể thành công); mỗi ca WB_UC1.10_03, 04, 05, 07 lật đúng một điểm quyết định sang nhánh Đúng, các điểm đứng trước giữ nhánh Sai.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!unit` | WB_UC1.10_03 | WB_UC1.10_01, WB_UC1.10_04, WB_UC1.10_05, WB_UC1.10_07 |
| 4 | `unit.status !== "active"` | WB_UC1.10_04 | WB_UC1.10_01, WB_UC1.10_05, WB_UC1.10_07 |
| 6 | `!body.decisionNo \|\| !body.effectiveOn` | WB_UC1.10_05 | WB_UC1.10_01, WB_UC1.10_07 |
| 9 | `children.length > 0 && !body.newParentId` | WB_UC1.10_07 | WB_UC1.10_01 |

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.10_01 | 1, 2, 4, 6, 8, 9, 11, 12, 13 | `id` = Khoa Môi trường (đang hoạt động, 2 bộ môn); `decisionNo` = "QD-01/2026", `effectiveOn` = "2026-06-01", `newParentId` = Khoa Kỹ thuật tài nguyên nước | "Giải thể đơn vị thành công" | Đúng như mong đợi |
| WB_UC1.10_03 | 1, 2, 3 | `id` = "id-khong-ton-tai" | Lỗi "Không tìm thấy đơn vị tổ chức" | Đúng như mong đợi |
| WB_UC1.10_04 | 1, 2, 4, 5 | `id` = Trung tâm Tin học (đã giải thể) | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.10_05 | 1, 2, 4, 6, 7 | `id` = Bộ môn Tin học ứng dụng; `effectiveOn` = "2026-06-01", thiếu `decisionNo` | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" | Đúng như mong đợi |
| WB_UC1.10_07 | 1, 2, 4, 6, 8, 9, 10 | `id` = Khoa Môi trường (2 bộ môn); đủ `decisionNo`, `effectiveOn`; không có `newParentId` | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc" | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 6 (`||`) tách thành **6a** `!body.decisionNo`, **6b** `!body.effectiveOn` (6a Đúng thì sang 7 luôn). Câu 9 (`&&`) tách thành **9a** `children.length > 0`, **9b** `!body.newParentId` (9a Sai thì sang 11 luôn).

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
    n4 -->|S| n6a{"6a: !decisionNo"}
    n6a -->|Đ| n7[7]
    n6a -->|S| n6b{"6b: !effectiveOn"}
    n6b -->|Đ| n7
    n6b -->|S| n8[8]
    n8 --> n9a{"9a: có con"}
    n9a -->|Đ| n9b{"9b: !newParentId"}
    n9a -->|S| n1113["11,12,13"]
    n9b -->|Đ| n10[10]
    n9b -->|S| n1113
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n10 --> E
    n1113 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* câu 6 (`||`): 6b chỉ được xét khi 6a Sai, nên thêm WB_UC1.10_06 (có số quyết định, thiếu ngày hiệu lực) để 6b = Đ. Câu 9 (`&&`): 9b chỉ được xét khi 9a Đúng; muốn 9a = Sai phải dùng đơn vị không có đơn vị con, nên thêm WB_UC1.10_02.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2 | `!unit` | WB_UC1.10_03 | WB_UC1.10_01, WB_UC1.10_02, WB_UC1.10_04, WB_UC1.10_05, WB_UC1.10_06, WB_UC1.10_07 |
| 4 | `unit.status !== "active"` | WB_UC1.10_04 | WB_UC1.10_01, WB_UC1.10_02, WB_UC1.10_05, WB_UC1.10_06, WB_UC1.10_07 |
| 6a | `!body.decisionNo` | WB_UC1.10_05 | WB_UC1.10_01, WB_UC1.10_02, WB_UC1.10_06, WB_UC1.10_07 |
| 6b | `!body.effectiveOn` | WB_UC1.10_06 | WB_UC1.10_01, WB_UC1.10_02, WB_UC1.10_07 |
| 9a | `children.length > 0` | WB_UC1.10_01, WB_UC1.10_07 | WB_UC1.10_02 |
| 9b | `!body.newParentId` | WB_UC1.10_07 | WB_UC1.10_01 |

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.10_01 | 1, 2, 4, 6a, 6b, 8, 9a, 9b, 11, 12, 13 | `id` = Khoa Môi trường (đang hoạt động, 2 bộ môn); `decisionNo` = "QD-01/2026", `effectiveOn` = "2026-06-01", `newParentId` = Khoa Kỹ thuật tài nguyên nước | "Giải thể đơn vị thành công" | Đúng như mong đợi |
| WB_UC1.10_02 | 1, 2, 4, 6a, 6b, 8, 9a, 11, 12, 13 | `id` = Bộ môn Tin học ứng dụng (không có đơn vị con); `decisionNo` = "QD-02/2026", `effectiveOn` = "2026-06-01" | "Giải thể đơn vị thành công" | Đúng như mong đợi |
| WB_UC1.10_03 | 1, 2, 3 | `id` = "id-khong-ton-tai" | Lỗi "Không tìm thấy đơn vị tổ chức" | Đúng như mong đợi |
| WB_UC1.10_04 | 1, 2, 4, 5 | `id` = Trung tâm Tin học (đã giải thể) | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.10_05 | 1, 2, 4, 6a, 7 | `id` = Bộ môn Tin học ứng dụng; `effectiveOn` = "2026-06-01", thiếu `decisionNo` | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" | Đúng như mong đợi |
| WB_UC1.10_06 | 1, 2, 4, 6a, 6b, 7 | `id` = Bộ môn Tin học ứng dụng; `decisionNo` = "QD-02/2026", thiếu `effectiveOn` | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" | Đúng như mong đợi |
| WB_UC1.10_07 | 1, 2, 4, 6a, 6b, 8, 9a, 9b, 10 | `id` = Khoa Môi trường (2 bộ môn); đủ `decisionNo`, `effectiveOn`; không có `newParentId` | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc" | Đúng như mong đợi |

**Độ bao phủ C3 = 12/12 giá trị điều kiện con = 100%** (2, 4, 6a, 6b, 9a, 9b đều nhận cả Đ và S).

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.12: SÁP NHẬP ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Đơn vị kiểm thử:* hàm `mergeOrgUnit(id, targetId)` – sáp nhập đơn vị `id` vào đơn vị `targetId`, được gọi bởi `POST /api/org-units/:id/merge`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function mergeOrgUnit(id, targetId) {
  const unit = await db.findUnit(id);                          // 1
  if (!unit || unit.status !== "active")                       // 2
    throw new Error("Đơn vị này không còn hoạt động");         // 3
  const target = await db.findUnit(targetId);                  // 4
  if (!target || target.id === id)                             // 5
    throw new Error("Đơn vị nhận sáp nhập không hợp lệ");      // 6
  const employees = await db.findEmployees(id);                // 7
  for (const emp of employees) {                               // 8
    await db.moveEmployee(emp.id, targetId);                   // 9
  }
  await db.updateStatus(id, "merged");                         // 10
  return { moved: employees.length };                          // 11
}
```

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: không tìm thấy / không active"| n3[3]
    n2 -->|"S: đang hoạt động"| n4[4]
    n4 --> n5{5}
    n5 -->|"Đ: đích không hợp lệ"| n6[6]
    n5 -->|"S: đích hợp lệ"| n7[7]
    n7 --> n8{8}
    n8 -->|"Đ: còn nhân sự"| n9[9]
    n9 --> n8
    n8 -->|"S: hết nhân sự"| n1011["10,11"]
    n3 --> E(((end)))
    n6 --> E
    n1011 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* câu 3 và câu 6 là hai lệnh `throw` trên hai nhánh khác nhau; câu 9 nằm trong thân vòng lặp nên đường thành công phải có đơn vị có ít nhất 1 nhân sự. Vì vậy cần 3 ca: WB_UC1.12_01 (thành công, 2 nhân sự), WB_UC1.12_02 (đến câu 3), WB_UC1.12_04 (đến câu 6); đầu ra mong đợi là lệnh `return` / `throw` cuối đường.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.12_01 | 1, 2, 4, 5, 7, 8, 9, 8, 9, 8, 10, 11 | `id` = Phòng Thiết bị (đang hoạt động, 2 nhân sự `CB2026011`, `CB2026013`), `targetId` = Phòng Hành chính | `{ moved: 2 }`; 2 nhân sự chuyển sang Phòng Hành chính; Phòng Thiết bị `merged` | Đúng như mong đợi |
| WB_UC1.12_02 | 1, 2, 3 | `id` = "id-khong-ton-tai", `targetId` = Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.12_04 | 1, 2, 4, 5, 6 | `id` = Phòng Thiết bị, `targetId` = "id-khong-ton-tai" | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |

**Độ bao phủ C1 = 11/11 câu lệnh = 100%.**

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* WB_UC1.12_01 đi nhánh Sai ở câu 2, 5 và chuyển 2 nhân sự nên đi qua cả nhánh Đ và S của câu 8; WB_UC1.12_02, 04 lật câu 2, câu 5 sang nhánh Đúng; WB_UC1.12_06 (không có nhân sự, câu 8 Sai ngay lần đầu) thêm để đủ 4 đường cơ sở.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!unit \|\| unit.status !== "active"` | WB_UC1.12_02 | WB_UC1.12_01, WB_UC1.12_04, WB_UC1.12_06 |
| 5 | `!target \|\| target.id === id` | WB_UC1.12_04 | WB_UC1.12_01, WB_UC1.12_06 |
| 8 | còn nhân sự chưa chuyển | WB_UC1.12_01 | WB_UC1.12_01, WB_UC1.12_06 |

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.12_01 | 1, 2, 4, 5, 7, 8, 9, 8, 9, 8, 10, 11 | `id` = Phòng Thiết bị (đang hoạt động, 2 nhân sự), `targetId` = Phòng Hành chính | `{ moved: 2 }`; Phòng Thiết bị `merged` | Đúng như mong đợi |
| WB_UC1.12_02 | 1, 2, 3 | `id` = "id-khong-ton-tai", `targetId` = Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.12_04 | 1, 2, 4, 5, 6 | `id` = Phòng Thiết bị, `targetId` = "id-khong-ton-tai" | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |
| WB_UC1.12_06 | 1, 2, 4, 5, 7, 8, 10, 11 | `id` = Phòng Quản trị (đang hoạt động, không có nhân sự), `targetId` = Phòng Hành chính | `{ moved: 0 }`; Phòng Quản trị `merged` | Đúng như mong đợi |

**Độ bao phủ C2 = 6/6 nhánh = 100%** (4 ca ứng với 4 đường cơ sở).

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 2 tách thành **2a** `!unit`, **2b** `unit.status !== "active"`; câu 5 tách thành **5a** `!target`, **5b** `target.id === id`. Cả hai đều là `||`: điều kiện con thứ nhất Đúng thì không xét điều kiện con thứ hai.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2a{"2a: !unit"}
    n2a -->|Đ| n3[3]
    n2a -->|S| n2b{"2b: status ≠ active"}
    n2b -->|Đ| n3
    n2b -->|S| n4[4]
    n4 --> n5a{"5a: !target"}
    n5a -->|Đ| n6[6]
    n5a -->|S| n5b{"5b: target.id = id"}
    n5b -->|Đ| n6
    n5b -->|S| n7[7]
    n7 --> n8{8}
    n8 -->|Đ| n9[9]
    n9 --> n8
    n8 -->|S| n1011["10,11"]
    n3 --> E(((end)))
    n6 --> E
    n1011 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* câu 2 và câu 5 đều là `||`, điều kiện con thứ hai chỉ được xét khi điều kiện con thứ nhất Sai. Vì vậy thêm WB_UC1.12_03 (đơn vị tồn tại nhưng đã giải thể) để 2b = Đ, và WB_UC1.12_05 (đơn vị nhận tồn tại nhưng trùng chính đơn vị bị sáp nhập) để 5b = Đ.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2a | `!unit` | WB_UC1.12_02 | WB_UC1.12_01, WB_UC1.12_03, WB_UC1.12_04, WB_UC1.12_05 |
| 2b | `unit.status !== "active"` | WB_UC1.12_03 | WB_UC1.12_01, WB_UC1.12_04, WB_UC1.12_05 |
| 5a | `!target` | WB_UC1.12_04 | WB_UC1.12_01, WB_UC1.12_05 |
| 5b | `target.id === id` | WB_UC1.12_05 | WB_UC1.12_01 |
| 8 | còn nhân sự chưa chuyển | WB_UC1.12_01 | WB_UC1.12_01 |

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.12_01 | 1, 2a, 2b, 4, 5a, 5b, 7, 8, 9, 8, 9, 8, 10, 11 | `id` = Phòng Thiết bị (đang hoạt động, 2 nhân sự), `targetId` = Phòng Hành chính | `{ moved: 2 }`; Phòng Thiết bị `merged` | Đúng như mong đợi |
| WB_UC1.12_02 | 1, 2a, 3 | `id` = "id-khong-ton-tai", `targetId` = Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.12_03 | 1, 2a, 2b, 3 | `id` = Trung tâm Tin học (đã giải thể), `targetId` = Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.12_04 | 1, 2a, 2b, 4, 5a, 6 | `id` = Phòng Thiết bị, `targetId` = "id-khong-ton-tai" | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |
| WB_UC1.12_05 | 1, 2a, 2b, 4, 5a, 5b, 6 | `id` = Phòng Thiết bị, `targetId` = Phòng Thiết bị (trùng chính nó) | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (2a, 2b, 5a, 5b, 8 đều nhận cả Đ và S).

**g) Kiểm thử vòng lặp (`for` ở câu 8)**

Số lần lặp = số nhân sự của đơn vị bị sáp nhập (danh sách do câu 7 trả về). Giả thiết một phòng có tối đa **n = 5** nhân sự, k = 3. Mọi ca dùng `id` = Phòng Thiết bị (đang hoạt động), `targetId` = Phòng Hành chính; ký hiệu `(9, 8)×m` là thân vòng lặp chạy m lần.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| tcl0 | 1, 2, 4, 5, 7, 8, 10, 11 | Đơn vị có 0 nhân sự | `{ moved: 0 }` | Đúng như mong đợi |
| tcl1 | 1, 2, 4, 5, 7, 8, 9, 8, 10, 11 | Đơn vị có 1 nhân sự | `{ moved: 1 }` | Đúng như mong đợi |
| tcl2 | 1, 2, 4, 5, 7, 8, (9, 8)×2, 10, 11 | Đơn vị có 2 nhân sự | `{ moved: 2 }` | Đúng như mong đợi |
| tclk (k = 3) | 1, 2, 4, 5, 7, 8, (9, 8)×3, 10, 11 | Đơn vị có 3 nhân sự | `{ moved: 3 }` | Đúng như mong đợi |
| tcl(n−1) | 1, 2, 4, 5, 7, 8, (9, 8)×4, 10, 11 | Đơn vị có 4 nhân sự | `{ moved: 4 }` | Đúng như mong đợi |
| tcln | 1, 2, 4, 5, 7, 8, (9, 8)×5, 10, 11 | Đơn vị có 5 nhân sự | `{ moved: 5 }` | Đúng như mong đợi |
| tcl(n+1) | 1, 2, 4, 5, 7, 8, (9, 8)×6, 10, 11 | Đơn vị có 6 nhân sự | `{ moved: 6 }` (mã không giới hạn số nhân sự) | Đúng như mong đợi |

---

**Tổng hợp kiểm thử hộp trắng – Nguyễn Hải Ninh (2351170609)**

| Use Case | Hàm | Số ca | C1 | C2 | C3 |
|---|---|---|---|---|---|
| 1.8 Tạo mới đơn vị tổ chức nhân sự | `createOrgUnit()` | 5 | 9/9 = 100% | 6/6 = 100% | 8/8 = 100% |
| 1.10 Giải thể đơn vị tổ chức nhân sự | `dissolveOrgUnit()` | 7 | 13/13 = 100% | 8/8 = 100% | 12/12 = 100% |
| 1.12 Sáp nhập đơn vị tổ chức nhân sự | `mergeOrgUnit()` | 6 + 7 vòng lặp = 13 | 11/11 = 100% | 6/6 = 100% | 10/10 = 100% |
| **Tổng** | | **25** | | | |
