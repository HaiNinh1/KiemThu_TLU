**Nguyễn Hải Ninh – 2351170609**

**Phân hệ: Cơ cấu Tổ chức, Bổ nhiệm & Bãi nhiệm**

**Kiểm thử hộp trắng (White-box testing)**

*Quy ước:* `db.xxx()` là hàm truy vấn CSDL, mỗi lời gọi là 1 câu lệnh; các câu lệnh tuần tự liền nhau được gộp thành một đỉnh; mọi `throw` / `return` nối về đỉnh `end`. Số đỉnh N tính cả `start` và `end`.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.8: TẠO MỚI ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `createOrgUnit(data)` – tạo đơn vị mới. Điểm cuối API tham chiếu: `POST /api/org-units`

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

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.8_01 | start → 1 → 2 → 3 → 5 → 6 → 8 → 9 → end | `parentId` = Khoa CNTT (đang hoạt động), `unitCode` = "BM-HTTT" (chưa có), `unitName` = "Bộ môn Hệ thống thông tin" | Trả về đơn vị mới thuộc Khoa CNTT | Đúng như mong đợi |
| WB_UC1.8_03 | start → 1 → 2 → 3 → 4 → end | `parentId` = "id-khong-ton-tai", `unitCode` = "BM-X" | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi |
| WB_UC1.8_05 | start → 1 → 5 → 6 → 7 → end | Không có `parentId`, `unitCode` = "CNTT" (đã có) | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Đúng như mong đợi |

**Độ bao phủ C1 = 9/9 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.8_01, WB_UC1.8_03, WB_UC1.8_05}** (3 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* WB_UC1.8_01 đi nhánh Đ ở câu 1 và nhánh S ở câu 3, 6; mỗi ca còn lại lật điểm quyết định sang nhánh còn thiếu (03 lật câu 3, 05 lật câu 1 và 6). Ba ca này đã cho cả 3 điểm quyết định nhận đủ Đ và S.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 1 | `data.parentId` | WB_UC1.8_01, WB_UC1.8_03 | WB_UC1.8_05 |
| 3 | `!parent \|\| parent.status !== "active"` | WB_UC1.8_03 | WB_UC1.8_01 |
| 6 | `existing` | WB_UC1.8_05 | WB_UC1.8_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.8_01 | start → 1 → 2 → 3 → 5 → 6 → 8 → 9 → end | `parentId` = Khoa CNTT (đang hoạt động), `unitCode` = "BM-HTTT" (chưa có) | Trả về đơn vị mới thuộc Khoa CNTT | Đúng như mong đợi |
| WB_UC1.8_03 | start → 1 → 2 → 3 → 4 → end | `parentId` = "id-khong-ton-tai", `unitCode` = "BM-X" | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi |
| WB_UC1.8_05 | start → 1 → 5 → 6 → 7 → end | Không có `parentId`, `unitCode` = "CNTT" (đã có) | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Đúng như mong đợi |

**Độ bao phủ C2 = 6/6 nhánh = 100%.**

*Kết luận C2:* bộ ca **{WB_UC1.8_01, WB_UC1.8_03, WB_UC1.8_05}** (3 ca) đạt C2 = 100%.

*Độ phức tạp V(G) và đường cơ sở* (nội dung ngoài slide, theo Pezze ch.12 "Path Testing"; tính trên đồ thị mục b, đếm cả đỉnh start, end): N = 10 đỉnh (start, 1, 2, 3, 4, 5, 6, 7, "8,9", end), E = 12 cạnh → **V(G) = 12 − 10 + 2 = 4**; kiểm tra lại: 3 điểm quyết định (1, 3, 6) + 1 = 4. Bốn đường cơ sở, mỗi đường sau có ít nhất một cạnh mới:

| Đường cơ sở | Đường đi | Cách có được | Cạnh mới | Ca |
|---|---|---|---|---|
| B1 | start → 1 → 2 → 3 → 5 → 6 → 8 → 9 → end | Đường cơ sở ban đầu (thành công) | – | WB_UC1.8_01 |
| B2 | start → 1 → 5 → 6 → 8 → 9 → end | Lật câu 1 của B1 | 1→5 | WB_UC1.8_02 |
| B3 | start → 1 → 2 → 3 → 4 → end | Lật câu 3 của B1 | 3→4, 4→end | WB_UC1.8_03 |
| B4 | start → 1 → 5 → 6 → 7 → end | Lật câu 6 của B2 | 6→7, 7→end | WB_UC1.8_05 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.8_02 | start → 1 → 5 → 6 → 8 → 9 → end | Không có `parentId`, `unitCode` = "TT-DBCL" (chưa có), `unitName` = "Trung tâm Đảm bảo chất lượng" | Trả về đơn vị cấp gốc | Đúng như mong đợi |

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

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.8_01 | start → 1 → 2 → 3a → 3b → 5 → 6 → 8 → 9 → end | `parentId` = Khoa CNTT (đang hoạt động), `unitCode` = "BM-HTTT" (chưa có) | Trả về đơn vị mới thuộc Khoa CNTT | Đúng như mong đợi |
| WB_UC1.8_03 | start → 1 → 2 → 3a → 4 → end | `parentId` = "id-khong-ton-tai", `unitCode` = "BM-X" | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi |
| WB_UC1.8_04 | start → 1 → 2 → 3a → 3b → 4 → end | `parentId` = Trung tâm Tin học (đã giải thể), `unitCode` = "TO-HTKT" | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi |
| WB_UC1.8_05 | start → 1 → 5 → 6 → 7 → end | Không có `parentId`, `unitCode` = "CNTT" (đã có) | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Đúng như mong đợi |

**Độ bao phủ C3 = 8/8 giá trị điều kiện con = 100%** (1, 3a, 3b, 6 đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.8_01, WB_UC1.8_03, WB_UC1.8_04, WB_UC1.8_05}** (4 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của tham số `data`; đỉnh `if` không def, không c-use, biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 5, 8 (`throw`) và 10 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `data` – def tham số |
| 2 | `if (data.parentId)` (câu 1) |
| 3 | `const parent = await db.findUnit(data.parentId)` (câu 2) |
| 4 | `if (!parent \|\| parent.status !== "active")` (câu 3) |
| 5 | `throw new Error("Đơn vị cha không tồn tại …")` (câu 4) |
| 6 | `const existing = await db.findUnitByCode(data.unitCode)` (câu 5) |
| 7 | `if (existing)` (câu 6) |
| 8 | `throw new Error("Mã đơn vị đã tồn tại …")` (câu 7) |
| 9 | `const unit = await db.insertUnit(data)` (câu 8) |
| 10 | `return unit` (câu 9) |

```mermaid
flowchart TD
    n1["1: data"] --> n2{"2: Null"}
    n2 -->|"data.parentId"| n3["3: parent = findUnit(data.parentId)"]
    n2 -->|"~data.parentId"| n6["6: existing = findUnitByCode(data.unitCode)"]
    n3 --> n4{"4: Null"}
    n4 -->|"!parent OR status ≠ active"| n5(["5: throw"])
    n4 -->|"~(!parent OR status ≠ active)"| n6
    n6 --> n7{"7: Null"}
    n7 -->|"existing"| n8(["8: throw"])
    n7 -->|"~existing"| n9["9: unit = insertUnit(data)"]
    n9 --> n10(["10: return unit"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {data} | {} |
| 2 | {} | {} |
| 3 | {parent} | {data} |
| 4 | {} | {} |
| 5 | {} | {} |
| 6 | {existing} | {data} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {unit} | {data} |
| 10 | {} | {unit} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `3→4`, `6→7`, `9→10` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (2, 3) | `data.parentId` | {data} |
| (2, 6) | `~data.parentId` | {data} |
| (4, 5) | `!parent \|\| parent.status !== "active"` | {parent} |
| (4, 6) | `~(!parent \|\| parent.status !== "active")` | {parent} |
| (7, 8) | `existing` | {existing} |
| (7, 9) | `~existing` | {existing} |

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | data | 1 | c-use đỉnh 3 | 1-2-3 |
| 2 | data | 1 | c-use đỉnh 6 | 1-2-6; 1-2-3-4-6 |
| 3 | data | 1 | c-use đỉnh 9 | 1-2-6-7-9; 1-2-3-4-6-7-9 |
| 4 | data | 1 | p-use cạnh (2, 3) | 1-2-3 |
| 5 | data | 1 | p-use cạnh (2, 6) | 1-2-6 |
| 6 | parent | 3 | p-use cạnh (4, 5) | 3-4-5 |
| 7 | parent | 3 | p-use cạnh (4, 6) | 3-4-6 |
| 8 | existing | 6 | p-use cạnh (7, 8) | 6-7-8 |
| 9 | existing | 6 | p-use cạnh (7, 9) | 6-7-9 |
| 10 | unit | 9 | c-use đỉnh 10 | 9-10 |

Không biến nào bị gán lại sau khi gán lần đầu, nên mọi đường trong bảng đều là def-clear; không có bất thường dòng dữ liệu (biến nào cũng được gán trước khi dùng và được dùng sau khi gán).

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-4-6-7-9-10 (có đơn vị cha hợp lệ, mã mới)
- **P2** = 1-2-6-7-9-10 (không có đơn vị cha, mã mới)
- **P3** = 1-2-3-4-5 (đơn vị cha không hợp lệ)
- **P4** = 1-2-6-7-8 (không có đơn vị cha, mã trùng)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `data` | {P1}: P1 chứa 1-2-3 (def tại 1 → c-use tại 3) | {P1}: P1 chứa 1-2-3, 1-2-3-4-6, 1-2-3-4-6-7-9 → tới cả 3 c-use | {P1, P2}: cạnh (2, 3) chỉ có ở P1, cạnh (2, 6) chỉ có ở P2 | {P1, P2}: P1 phủ 1-2-3, 1-2-3-4-6, 1-2-3-4-6-7-9; P2 phủ 1-2-6, 1-2-6-7-9 |
| `parent` | {P1} (3-4-6) | không áp dụng – `parent` không có c-use | {P1, P3}: 3-4-6 ở P1, 3-4-5 ở P3 | {P1, P3} |
| `existing` | {P1} (6-7-9) | không áp dụng – không có c-use | {P1, P4}: 6-7-9 ở P1, 6-7-8 ở P4 | {P1, P4} |
| `unit` | {P1} (9-10) | {P1} | không áp dụng – không có p-use | {P1} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `data.parentId` ∧ `~(!parent \|\| parent.status !== "active")` ∧ `~existing` | `parentId` của đơn vị đang hoạt động (Khoa CNTT), `unitCode` chưa có (`BM-HTTT`) |
| P2 | `~data.parentId` ∧ `~existing` | Không có `parentId`, `unitCode` chưa có (`TT-DBCL`) |
| P3 | `data.parentId` ∧ `(!parent \|\| parent.status !== "active")` | `parentId` không tồn tại (`id-khong-ton-tai`) |
| P4 | `~data.parentId` ∧ `existing` | Không có `parentId`, `unitCode` đã có (`CNTT`) |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.8_01 | P1 | `parentId` = Khoa CNTT (đang hoạt động), `unitCode` = "BM-HTTT" | Trả về đơn vị mới thuộc Khoa CNTT | Đúng như mong đợi | All-defs của cả 4 biến; All-c-uses của `data`, `unit` |
| DF_UC1.8_02 | P2 | Không có `parentId`, `unitCode` = "TT-DBCL" | Trả về đơn vị cấp gốc | Đúng như mong đợi | All-p-uses của `data` (cạnh (2, 6)) |
| DF_UC1.8_03 | P3 | `parentId` = "id-khong-ton-tai" | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi | All-p-uses của `parent` (cạnh (4, 5)) |
| DF_UC1.8_04 | P4 | Không có `parentId`, `unitCode` = "CNTT" | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Đúng như mong đợi | All-p-uses của `existing` (cạnh (7, 8)) |

*Kết luận dòng dữ liệu:* bộ 4 ca **{DF_UC1.8_01 … DF_UC1.8_04}** (trùng WB_UC1.8_01, 02, 03, 05) đạt **All-du-paths** cho cả 4 biến `data`, `parent`, `existing`, `unit`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.10: GIẢI THỂ ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `dissolveOrgUnit(id, body)` – giải thể một đơn vị. Điểm cuối API tham chiếu: `POST /api/org-units/:id/dissolve`

*Tiền đề của hàm:* dùng số quyết định `1250/QĐ-ĐHTL-TCCB-GT-2026` và ngày hiệu lực `14/02/2026` làm giá trị nền. Trạng thái và quan hệ của đơn vị được thiết lập theo nhánh cần kiểm tra trong từng ca.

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

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.10_01 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 13 → end | `id` = Khoa Môi trường (đang hoạt động, 2 bộ môn trực thuộc); `decisionNo` = "1250/QĐ-ĐHTL-TCCB-GT-2026", `effectiveOn` = "14/02/2026", `newParentId` = Khoa Kỹ thuật tài nguyên nước | "Giải thể đơn vị thành công"; 2 bộ môn chuyển sang Khoa Kỹ thuật tài nguyên nước | Đúng như mong đợi |
| WB_UC1.10_03 | start → 1 → 2 → 3 → end | `id` = "id-khong-ton-tai" | Lỗi "Không tìm thấy đơn vị tổ chức" | Đúng như mong đợi |
| WB_UC1.10_04 | start → 1 → 2 → 4 → 5 → end | `id` = Trung tâm Tin học (đã giải thể) | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.10_05 | start → 1 → 2 → 4 → 6 → 7 → end | `id` = Bộ môn Tin học ứng dụng (đang hoạt động); `effectiveOn` = "14/02/2026", thiếu `decisionNo` | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" | Đúng như mong đợi |
| WB_UC1.10_07 | start → 1 → 2 → 4 → 6 → 8 → 9 → 10 → end | `id` = Khoa Môi trường (2 bộ môn); `decisionNo` = "1250/QĐ-ĐHTL-TCCB-GT-2026", `effectiveOn` = "14/02/2026", không có `newParentId` | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc" | Đúng như mong đợi |

**Độ bao phủ C1 = 13/13 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.10_01, WB_UC1.10_03, WB_UC1.10_04, WB_UC1.10_05, WB_UC1.10_07}** (5 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* WB_UC1.10_01 đi nhánh Sai ở cả 4 điểm quyết định (giải thể thành công); mỗi ca WB_UC1.10_03, 04, 05, 07 lật đúng một điểm quyết định sang nhánh Đúng, các điểm đứng trước giữ nhánh Sai.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!unit` | WB_UC1.10_03 | WB_UC1.10_01, WB_UC1.10_04, WB_UC1.10_05, WB_UC1.10_07 |
| 4 | `unit.status !== "active"` | WB_UC1.10_04 | WB_UC1.10_01, WB_UC1.10_05, WB_UC1.10_07 |
| 6 | `!body.decisionNo \|\| !body.effectiveOn` | WB_UC1.10_05 | WB_UC1.10_01, WB_UC1.10_07 |
| 9 | `children.length > 0 && !body.newParentId` | WB_UC1.10_07 | WB_UC1.10_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.10_01 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 13 → end | `id` = Khoa Môi trường (đang hoạt động, 2 bộ môn); `decisionNo` = "1250/QĐ-ĐHTL-TCCB-GT-2026", `effectiveOn` = "14/02/2026", `newParentId` = Khoa Kỹ thuật tài nguyên nước | "Giải thể đơn vị thành công" | Đúng như mong đợi |
| WB_UC1.10_03 | start → 1 → 2 → 3 → end | `id` = "id-khong-ton-tai" | Lỗi "Không tìm thấy đơn vị tổ chức" | Đúng như mong đợi |
| WB_UC1.10_04 | start → 1 → 2 → 4 → 5 → end | `id` = Trung tâm Tin học (đã giải thể) | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.10_05 | start → 1 → 2 → 4 → 6 → 7 → end | `id` = Bộ môn Tin học ứng dụng; `effectiveOn` = "14/02/2026", thiếu `decisionNo` | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" | Đúng như mong đợi |
| WB_UC1.10_07 | start → 1 → 2 → 4 → 6 → 8 → 9 → 10 → end | `id` = Khoa Môi trường (2 bộ môn); đủ `decisionNo`, `effectiveOn`; không có `newParentId` | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc" | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

*Kết luận C2:* bộ ca **{WB_UC1.10_01, WB_UC1.10_03, WB_UC1.10_04, WB_UC1.10_05, WB_UC1.10_07}** (5 ca) đạt C2 = 100%.

*Độ phức tạp V(G) và đường cơ sở* (nội dung ngoài slide, theo Pezze ch.12 "Path Testing"; tính trên đồ thị mục b, đếm cả đỉnh start, end): N = 13 đỉnh (start, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, "11,12,13", end), E = 16 cạnh → **V(G) = 16 − 13 + 2 = 5**; kiểm tra lại: 4 điểm quyết định (2, 4, 6, 9) + 1 = 5. Năm đường cơ sở chính là 5 ca của C2:

| Đường cơ sở | Đường đi | Cách có được | Cạnh mới | Ca |
|---|---|---|---|---|
| B1 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 13 → end | Đường cơ sở ban đầu (thành công) | – | WB_UC1.10_01 |
| B2 | start → 1 → 2 → 3 → end | Lật câu 2 của B1 | 2→3, 3→end | WB_UC1.10_03 |
| B3 | start → 1 → 2 → 4 → 5 → end | Lật câu 4 của B1 | 4→5, 5→end | WB_UC1.10_04 |
| B4 | start → 1 → 2 → 4 → 6 → 7 → end | Lật câu 6 của B1 | 6→7, 7→end | WB_UC1.10_05 |
| B5 | start → 1 → 2 → 4 → 6 → 8 → 9 → 10 → end | Lật câu 9 của B1 | 9→10, 10→end | WB_UC1.10_07 |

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

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.10_01 | start → 1 → 2 → 4 → 6a → 6b → 8 → 9a → 9b → 11 → 12 → 13 → end | `id` = Khoa Môi trường (đang hoạt động, 2 bộ môn); `decisionNo` = "1250/QĐ-ĐHTL-TCCB-GT-2026", `effectiveOn` = "14/02/2026", `newParentId` = Khoa Kỹ thuật tài nguyên nước | "Giải thể đơn vị thành công" | Đúng như mong đợi |
| WB_UC1.10_02 | start → 1 → 2 → 4 → 6a → 6b → 8 → 9a → 11 → 12 → 13 → end | `id` = Bộ môn Tin học ứng dụng (không có đơn vị con); `decisionNo` = "1250/QĐ-ĐHTL-TCCB-GT-2026", `effectiveOn` = "14/02/2026" | "Giải thể đơn vị thành công" | Đúng như mong đợi |
| WB_UC1.10_03 | start → 1 → 2 → 3 → end | `id` = "id-khong-ton-tai" | Lỗi "Không tìm thấy đơn vị tổ chức" | Đúng như mong đợi |
| WB_UC1.10_04 | start → 1 → 2 → 4 → 5 → end | `id` = Trung tâm Tin học (đã giải thể) | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.10_05 | start → 1 → 2 → 4 → 6a → 7 → end | `id` = Bộ môn Tin học ứng dụng; `effectiveOn` = "14/02/2026", thiếu `decisionNo` | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" | Đúng như mong đợi |
| WB_UC1.10_06 | start → 1 → 2 → 4 → 6a → 6b → 7 → end | `id` = Bộ môn Tin học ứng dụng; `decisionNo` = "1250/QĐ-ĐHTL-TCCB-GT-2026", thiếu `effectiveOn` | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" | Đúng như mong đợi |
| WB_UC1.10_07 | start → 1 → 2 → 4 → 6a → 6b → 8 → 9a → 9b → 10 → end | `id` = Khoa Môi trường (2 bộ môn); đủ `decisionNo`, `effectiveOn`; không có `newParentId` | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc" | Đúng như mong đợi |

**Độ bao phủ C3 = 12/12 giá trị điều kiện con = 100%** (2, 4, 6a, 6b, 9a, 9b đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.10_01, WB_UC1.10_02, WB_UC1.10_03, WB_UC1.10_04, WB_UC1.10_05, WB_UC1.10_06, WB_UC1.10_07}** (7 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `id`, `body`; đỉnh `if` không def, không c-use, biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 4, 6, 8, 11 (`throw`) và 14 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `id`, `body` – def tham số |
| 2 | `const unit = await db.findUnit(id)` (câu 1) |
| 3 | `if (!unit)` (câu 2) |
| 4 | `throw new Error("Không tìm thấy đơn vị tổ chức")` (câu 3) |
| 5 | `if (unit.status !== "active")` (câu 4) |
| 6 | `throw new Error("Đơn vị này không còn hoạt động")` (câu 5) |
| 7 | `if (!body.decisionNo \|\| !body.effectiveOn)` (câu 6) |
| 8 | `throw new Error("Vui lòng nhập số và ngày hiệu lực …")` (câu 7) |
| 9 | `const children = await db.findActiveChildren(id)` (câu 8) |
| 10 | `if (children.length > 0 && !body.newParentId)` (câu 9) |
| 11 | `throw new Error("Vui lòng chọn đơn vị quản lý mới …")` (câu 10) |
| 12 | `await db.moveChildren(id, body.newParentId)` (câu 11) |
| 13 | `await db.updateStatus(id, "dissolved")` (câu 12) |
| 14 | `return { message: "Giải thể đơn vị thành công" }` (câu 13) |

```mermaid
flowchart TD
    n1["1: id, body"] --> n2["2: unit = findUnit(id)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!unit"| n4(["4: throw"])
    n3 -->|"~(!unit)"| n5{"5: Null"}
    n5 -->|"status ≠ active"| n6(["6: throw"])
    n5 -->|"~(status ≠ active)"| n7{"7: Null"}
    n7 -->|"!decisionNo OR !effectiveOn"| n8(["8: throw"])
    n7 -->|"~(!decisionNo OR !effectiveOn)"| n9["9: children = findActiveChildren(id)"]
    n9 --> n10{"10: Null"}
    n10 -->|"length > 0 AND !newParentId"| n11(["11: throw"])
    n10 -->|"~(length > 0 AND !newParentId)"| n12["12: moveChildren(id, body.newParentId)"]
    n12 --> n13["13: updateStatus(id, dissolved)"]
    n13 --> n14(["14: return"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {id, body} | {} |
| 2 | {unit} | {id} |
| 3 | {} | {} |
| 4 | {} | {} |
| 5 | {} | {} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {children} | {id} |
| 10 | {} | {} |
| 11 | {} | {} |
| 12 | {} | {id, body} |
| 13 | {} | {id} |
| 14 | {} | {} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `2→3`, `9→10`, `12→13`, `13→14` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (3, 4) | `!unit` | {unit} |
| (3, 5) | `~(!unit)` | {unit} |
| (5, 6) | `unit.status !== "active"` | {unit} |
| (5, 7) | `~(unit.status !== "active")` | {unit} |
| (7, 8) | `!body.decisionNo \|\| !body.effectiveOn` | {body} |
| (7, 9) | `~(!body.decisionNo \|\| !body.effectiveOn)` | {body} |
| (10, 11) | `children.length > 0 && !body.newParentId` | {children, body} |
| (10, 12) | `~(children.length > 0 && !body.newParentId)` | {children, body} |

*Các biến của hàm:* có **4 biến** – hai tham số `id`, `body` và hai biến cục bộ `unit`, `children`.

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | id | 1 | c-use đỉnh 2 | 1-2 |
| 2 | id | 1 | c-use đỉnh 9 | 1-2-3-5-7-9 |
| 3 | id | 1 | c-use đỉnh 12 | 1-2-3-5-7-9-10-12 |
| 4 | id | 1 | c-use đỉnh 13 | 1-2-3-5-7-9-10-12-13 |
| 5 | body | 1 | c-use đỉnh 12 | 1-2-3-5-7-9-10-12 |
| 6 | body | 1 | p-use cạnh (7, 8) | 1-2-3-5-7-8 |
| 7 | body | 1 | p-use cạnh (7, 9) | 1-2-3-5-7-9 |
| 8 | body | 1 | p-use cạnh (10, 11) | 1-2-3-5-7-9-10-11 |
| 9 | body | 1 | p-use cạnh (10, 12) | 1-2-3-5-7-9-10-12 |
| 10 | unit | 2 | p-use cạnh (3, 4) | 2-3-4 |
| 11 | unit | 2 | p-use cạnh (3, 5) | 2-3-5 |
| 12 | unit | 2 | p-use cạnh (5, 6) | 2-3-5-6 |
| 13 | unit | 2 | p-use cạnh (5, 7) | 2-3-5-7 |
| 14 | children | 9 | p-use cạnh (10, 11) | 9-10-11 |
| 15 | children | 9 | p-use cạnh (10, 12) | 9-10-12 |

Hàm không có vòng lặp và không biến nào bị gán lại sau lần gán đầu, nên mỗi cặp def – use chỉ có đúng một du-path và mọi du-path đều là def-clear. Không có bất thường dòng dữ liệu: mọi biến đều được gán trước khi dùng (`unit` gán ở 2 trước khi dùng ở cạnh ra của 3, 5; `children` gán ở 9 trước khi dùng ở cạnh ra của 10) và mọi def đều có ít nhất một use.

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-5-7-9-10-12-13-14 (giải thể thành công)
- **P2** = 1-2-3-4 (không tìm thấy đơn vị)
- **P3** = 1-2-3-5-6 (đơn vị không còn hoạt động)
- **P4** = 1-2-3-5-7-8 (thiếu số hoặc ngày hiệu lực của quyết định)
- **P5** = 1-2-3-5-7-9-10-11 (có đơn vị con nhưng chưa chọn đơn vị quản lý mới)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `id` | {P1}: P1 chứa 1-2 (def tại 1 → c-use tại 2) | {P1}: P1 chứa cả 4 du-path tới c-use ở đỉnh 2, 9, 12, 13 | không áp dụng – `id` không có p-use | {P1} |
| `body` | {P1}: P1 chứa 1-…-7-9 (tới cạnh (7, 9)) | {P1}: P1 chứa 1-…-10-12 (c-use duy nhất ở đỉnh 12) | {P1, P4, P5}: cạnh (7, 9) và (10, 12) ở P1, (7, 8) chỉ có ở P4, (10, 11) chỉ có ở P5 | {P1, P4, P5}: mỗi du-path của `body` nằm trong đúng một đường này |
| `unit` | {P1} (2-3-5) | không áp dụng – `unit` không có c-use (chỉ dùng trong điều kiện) | {P1, P2, P3}: (3, 5), (5, 7) ở P1; (3, 4) chỉ có ở P2; (5, 6) chỉ có ở P3 | {P1, P2, P3} |
| `children` | {P1} (9-10-12) | không áp dụng – không có c-use | {P1, P5}: (10, 12) ở P1, (10, 11) ở P5 | {P1, P5} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `~(!unit)` ∧ `unit.status === "active"` ∧ `body.decisionNo` ∧ `body.effectiveOn` ∧ `~(children.length > 0 && !body.newParentId)` | Khoa Môi trường (đang hoạt động, 2 bộ môn), đủ `decisionNo`, `effectiveOn`, có `newParentId` = Khoa Kỹ thuật tài nguyên nước |
| P2 | `!unit` | `id` không tồn tại (`id-khong-ton-tai`) |
| P3 | `~(!unit)` ∧ `unit.status !== "active"` | `id` = Trung tâm Tin học (đã giải thể) |
| P4 | `~(!unit)` ∧ `unit.status === "active"` ∧ `(!body.decisionNo \|\| !body.effectiveOn)` | Bộ môn Tin học ứng dụng, thiếu `decisionNo` |
| P5 | `~(!unit)` ∧ `unit.status === "active"` ∧ `body.decisionNo` ∧ `body.effectiveOn` ∧ `children.length > 0` ∧ `!body.newParentId` | Khoa Môi trường (2 bộ môn), đủ quyết định, không có `newParentId` |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.10_01 | P1 | `id` = Khoa Môi trường; `decisionNo` = "1250/QĐ-ĐHTL-TCCB-GT-2026", `effectiveOn` = "14/02/2026", `newParentId` = Khoa Kỹ thuật tài nguyên nước | "Giải thể đơn vị thành công" | Đúng như mong đợi | All-defs của cả 4 biến; All-c-uses của `id`, `body`; p-use (3, 5), (5, 7), (7, 9), (10, 12) |
| DF_UC1.10_02 | P2 | `id` = "id-khong-ton-tai" | Lỗi "Không tìm thấy đơn vị tổ chức" | Đúng như mong đợi | All-p-uses của `unit` (cạnh (3, 4)) |
| DF_UC1.10_03 | P3 | `id` = Trung tâm Tin học (đã giải thể) | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi | All-p-uses của `unit` (cạnh (5, 6)) |
| DF_UC1.10_04 | P4 | `id` = Bộ môn Tin học ứng dụng; `effectiveOn` = "14/02/2026", thiếu `decisionNo` | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" | Đúng như mong đợi | All-p-uses của `body` (cạnh (7, 8)) |
| DF_UC1.10_05 | P5 | `id` = Khoa Môi trường (2 bộ môn); đủ `decisionNo`, `effectiveOn`; không có `newParentId` | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc" | Đúng như mong đợi | All-p-uses của `body`, `children` (cạnh (10, 11)) |

*Kết luận dòng dữ liệu:* bộ 5 ca **{DF_UC1.10_01 … DF_UC1.10_05}** (trùng WB_UC1.10_01, 03, 04, 05, 07) đạt **All-du-paths** cho cả 4 biến `id`, `body`, `unit`, `children`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.12: SÁP NHẬP ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `mergeOrgUnit(id, targetId)` – sáp nhập đơn vị `id` vào đơn vị `targetId`. Điểm cuối API tham chiếu: `POST /api/org-units/:id/merge`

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

*Cách đánh số cho thống nhất:* số 1–11 ở trên là **số câu lệnh**, dùng cho đồ thị dòng điều khiển (mục b, e) và các đường đi WB, tcl; ở đó câu 8 `for (const emp of employees)` là **một** đỉnh quyết định (còn / hết nhân sự). Đồ thị dòng dữ liệu (mục h) đánh số **đỉnh** riêng 1–13 vì phải tách tham số thành đỉnh def và tách câu 8 thành **hai** đỉnh – đỉnh 9 (điều kiện lặp) và đỉnh 10 (phép gán ngầm `emp` = nhân sự tiếp theo) – để ghi được def của `emp`; bảng đầu mục h đối chiếu từng đỉnh với số câu lệnh.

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

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.12_01 | start → 1 → 2 → 4 → 5 → 7 → 8 → 9 → 8 → 9 → 8 → 10 → 11 → end | `id` = Phòng Thiết bị (đang hoạt động, 2 nhân sự `CB2026011`, `CB2026013`), `targetId` = Phòng Hành chính | `{ moved: 2 }`; 2 nhân sự chuyển sang Phòng Hành chính; Phòng Thiết bị `merged` | Đúng như mong đợi |
| WB_UC1.12_02 | start → 1 → 2 → 3 → end | `id` = "id-khong-ton-tai", `targetId` = Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.12_04 | start → 1 → 2 → 4 → 5 → 6 → end | `id` = Phòng Thiết bị, `targetId` = "id-khong-ton-tai" | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |

**Độ bao phủ C1 = 11/11 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.12_01, WB_UC1.12_02, WB_UC1.12_04}** (3 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* WB_UC1.12_01 đi nhánh Sai ở câu 2, 5 và chuyển 2 nhân sự nên đi qua cả nhánh Đ và S của câu 8; WB_UC1.12_02, 04 lật câu 2, câu 5 sang nhánh Đúng. Ba ca này đã cho cả 3 điểm quyết định nhận đủ Đ và S.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!unit \|\| unit.status !== "active"` | WB_UC1.12_02 | WB_UC1.12_01, WB_UC1.12_04 |
| 5 | `!target \|\| target.id === id` | WB_UC1.12_04 | WB_UC1.12_01 |
| 8 | còn nhân sự chưa chuyển | WB_UC1.12_01 | WB_UC1.12_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.12_01 | start → 1 → 2 → 4 → 5 → 7 → 8 → 9 → 8 → 9 → 8 → 10 → 11 → end | `id` = Phòng Thiết bị (đang hoạt động, 2 nhân sự), `targetId` = Phòng Hành chính | `{ moved: 2 }`; Phòng Thiết bị `merged` | Đúng như mong đợi |
| WB_UC1.12_02 | start → 1 → 2 → 3 → end | `id` = "id-khong-ton-tai", `targetId` = Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.12_04 | start → 1 → 2 → 4 → 5 → 6 → end | `id` = Phòng Thiết bị, `targetId` = "id-khong-ton-tai" | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |

**Độ bao phủ C2 = 6/6 nhánh = 100%.**

*Kết luận C2:* bộ ca **{WB_UC1.12_01, WB_UC1.12_02, WB_UC1.12_04}** (3 ca) đạt C2 = 100%.

*Độ phức tạp V(G) và đường cơ sở* (nội dung ngoài slide, theo Pezze ch.12 "Path Testing"; tính trên đồ thị mục b, đếm cả đỉnh start, end): N = 12 đỉnh (start, 1, 2, 3, 4, 5, 6, 7, 8, 9, "10,11", end), E = 14 cạnh → **V(G) = 14 − 12 + 2 = 4**; kiểm tra lại: 3 điểm quyết định (2, 5, 8) + 1 = 4. Bốn đường cơ sở, mỗi đường sau có ít nhất một cạnh mới:

| Đường cơ sở | Đường đi | Cách có được | Cạnh mới | Ca |
|---|---|---|---|---|
| B1 | start → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → end | Đường cơ sở ban đầu (thành công, vòng lặp 0 lần) | – | WB_UC1.12_06 |
| B2 | start → 1 → 2 → 4 → 5 → 7 → 8 → 9 → 8 → 9 → 8 → 10 → 11 → end | Lật câu 8 của B1 (vào thân vòng lặp) | 8→9, 9→8 | WB_UC1.12_01 |
| B3 | start → 1 → 2 → 3 → end | Lật câu 2 của B1 | 2→3, 3→end | WB_UC1.12_02 |
| B4 | start → 1 → 2 → 4 → 5 → 6 → end | Lật câu 5 của B1 | 5→6, 6→end | WB_UC1.12_04 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.12_06 | start → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → end | `id` = Khoa Cơ khí (đang hoạt động, không có nhân sự trực tiếp), `targetId` = Khoa Điện - Điện tử | `{ moved: 0 }`; Khoa Cơ khí `merged` | Đúng như mong đợi |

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

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.12_01 | start → 1 → 2a → 2b → 4 → 5a → 5b → 7 → 8 → 9 → 8 → 9 → 8 → 10 → 11 → end | `id` = Phòng Thiết bị (đang hoạt động, 2 nhân sự), `targetId` = Phòng Hành chính | `{ moved: 2 }`; Phòng Thiết bị `merged` | Đúng như mong đợi |
| WB_UC1.12_02 | start → 1 → 2a → 3 → end | `id` = "id-khong-ton-tai", `targetId` = Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.12_03 | start → 1 → 2a → 2b → 3 → end | `id` = Trung tâm Tin học (đã giải thể), `targetId` = Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.12_04 | start → 1 → 2a → 2b → 4 → 5a → 6 → end | `id` = Phòng Thiết bị, `targetId` = "id-khong-ton-tai" | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |
| WB_UC1.12_05 | start → 1 → 2a → 2b → 4 → 5a → 5b → 6 → end | `id` = Phòng Thiết bị, `targetId` = Phòng Thiết bị (trùng chính nó) | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (2a, 2b, 5a, 5b, 8 đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.12_01, WB_UC1.12_02, WB_UC1.12_03, WB_UC1.12_04, WB_UC1.12_05}** (5 ca) đạt C3 = 100%.

**g) Kiểm thử vòng lặp (`for` ở câu 8)**

Số lần lặp = số nhân sự của đơn vị bị sáp nhập (danh sách do câu 7 trả về). Giả thiết một phòng có tối đa **n = 5** nhân sự, k = 3. Mọi ca dùng `id` = Phòng Thiết bị (đang hoạt động), `targetId` = Phòng Hành chính; ký hiệu `(9, 8)×m` là thân vòng lặp chạy m lần.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| tcl0 | 1, 2, 4, 5, 7, 8, 10, 11 | Đơn vị có 0 nhân sự | `{ moved: 0 }` | Đúng như mong đợi |
| tcl1 | 1, 2, 4, 5, 7, 8, 9, 8, 10, 11 | Đơn vị có 1 nhân sự | `{ moved: 1 }` | Đúng như mong đợi |
| tcl2 | 1, 2, 4, 5, 7, 8, (9, 8)×2, 10, 11 | Đơn vị có 2 nhân sự | `{ moved: 2 }` | Đúng như mong đợi |
| tclk (k = 3) | 1, 2, 4, 5, 7, 8, (9, 8)×3, 10, 11 | Đơn vị có 3 nhân sự | `{ moved: 3 }` | Đúng như mong đợi |
| tcl(n−1) | 1, 2, 4, 5, 7, 8, (9, 8)×4, 10, 11 | Đơn vị có 4 nhân sự | `{ moved: 4 }` | Đúng như mong đợi |
| tcln | 1, 2, 4, 5, 7, 8, (9, 8)×5, 10, 11 | Đơn vị có 5 nhân sự | `{ moved: 5 }` | Đúng như mong đợi |
| tcl(n+1) | 1, 2, 4, 5, 7, 8, (9, 8)×6, 10, 11 | Đơn vị có 6 nhân sự | `{ moved: 6 }` (mã không giới hạn số nhân sự) | Đúng như mong đợi |

**h) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `id`, `targetId`; đỉnh `if` và điều kiện lặp không def, không c-use, biến trong điều kiện ghi ở p-use của cạnh ra. Vòng `for (const emp of employees)` được hiểu như `while (còn nhân sự chưa duyệt) { emp = nhân sự tiếp theo; thân vòng lặp }`: điều kiện lặp là đỉnh 9 (Null), phép gán ngầm `emp` là đỉnh 10 – tương tự quy ước tách `for` thành các câu lệnh riêng. Đỉnh kết thúc là 4, 7 (`throw`) và 13 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `id`, `targetId` – def tham số |
| 2 | `const unit = await db.findUnit(id)` (câu 1) |
| 3 | `if (!unit \|\| unit.status !== "active")` (câu 2) |
| 4 | `throw new Error("Đơn vị này không còn hoạt động")` (câu 3) |
| 5 | `const target = await db.findUnit(targetId)` (câu 4) |
| 6 | `if (!target \|\| target.id === id)` (câu 5) |
| 7 | `throw new Error("Đơn vị nhận sáp nhập không hợp lệ")` (câu 6) |
| 8 | `const employees = await db.findEmployees(id)` (câu 7) |
| 9 | điều kiện lặp `for … of employees`: còn nhân sự chưa duyệt (câu 8) |
| 10 | `emp` = nhân sự tiếp theo của `employees` (câu 8, phép gán ngầm của `for … of`) |
| 11 | `await db.moveEmployee(emp.id, targetId)` (câu 9) |
| 12 | `await db.updateStatus(id, "merged")` (câu 10) |
| 13 | `return { moved: employees.length }` (câu 11) |

```mermaid
flowchart TD
    n1["1: id, targetId"] --> n2["2: unit = findUnit(id)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!unit OR status ≠ active"| n4(["4: throw"])
    n3 -->|"~(!unit OR status ≠ active)"| n5["5: target = findUnit(targetId)"]
    n5 --> n6{"6: Null"}
    n6 -->|"!target OR target.id = id"| n7(["7: throw"])
    n6 -->|"~(!target OR target.id = id)"| n8["8: employees = findEmployees(id)"]
    n8 --> n9{"9: Null"}
    n9 -->|"còn nhân sự trong employees"| n10["10: emp = nhân sự tiếp theo"]
    n10 --> n11["11: moveEmployee(emp.id, targetId)"]
    n11 --> n9
    n9 -->|"~(còn nhân sự trong employees)"| n12["12: updateStatus(id, merged)"]
    n12 --> n13(["13: return employees.length"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {id, targetId} | {} |
| 2 | {unit} | {id} |
| 3 | {} | {} |
| 4 | {} | {} |
| 5 | {target} | {targetId} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {employees} | {id} |
| 9 | {} | {} |
| 10 | {emp} | {employees} |
| 11 | {} | {emp, targetId} |
| 12 | {} | {id} |
| 13 | {} | {employees} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `2→3`, `5→6`, `8→9`, `10→11`, `11→9`, `12→13` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (3, 4) | `!unit \|\| unit.status !== "active"` | {unit} |
| (3, 5) | `~(!unit \|\| unit.status !== "active")` | {unit} |
| (6, 7) | `!target \|\| target.id === id` | {target, id} |
| (6, 8) | `~(!target \|\| target.id === id)` | {target, id} |
| (9, 10) | còn nhân sự chưa duyệt trong `employees` | {employees} |
| (9, 12) | `~`(còn nhân sự chưa duyệt trong `employees`) | {employees} |

*Các biến của hàm:* có **6 biến** – hai tham số `id`, `targetId` và bốn biến cục bộ `unit`, `target`, `employees`, `emp`.

*Các cặp def – use và du-path theo từng biến* (du-path tới c-use là simple path, du-path tới p-use là loop-free path rồi đi qua cạnh p-use):

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | id | 1 | c-use đỉnh 2 | 1-2 |
| 2 | id | 1 | c-use đỉnh 8 | 1-2-3-5-6-8 |
| 3 | id | 1 | c-use đỉnh 12 | 1-2-3-5-6-8-9-12 |
| 4 | id | 1 | p-use cạnh (6, 7) | 1-2-3-5-6-7 |
| 5 | id | 1 | p-use cạnh (6, 8) | 1-2-3-5-6-8 |
| 6 | targetId | 1 | c-use đỉnh 5 | 1-2-3-5 |
| 7 | targetId | 1 | c-use đỉnh 11 | 1-2-3-5-6-8-9-10-11 |
| 8 | unit | 2 | p-use cạnh (3, 4) | 2-3-4 |
| 9 | unit | 2 | p-use cạnh (3, 5) | 2-3-5 |
| 10 | target | 5 | p-use cạnh (6, 7) | 5-6-7 |
| 11 | target | 5 | p-use cạnh (6, 8) | 5-6-8 |
| 12 | employees | 8 | c-use đỉnh 10 | 8-9-10 |
| 13 | employees | 8 | c-use đỉnh 13 | 8-9-12-13 |
| 14 | employees | 8 | p-use cạnh (9, 10) | 8-9-10 |
| 15 | employees | 8 | p-use cạnh (9, 12) | 8-9-12 |
| 16 | emp | 10 | c-use đỉnh 11 | 10-11 |

*Kiểm tra def-clear và bất thường:* `id`, `targetId`, `unit`, `target`, `employees` chỉ được gán một lần nên mọi đường từ def tới use đều def-clear, kể cả các đường đi qua vòng lặp (ví dụ 8-9-10-11-9-12-13 vẫn def-clear với `employees`). `emp` được gán lại ở đỉnh 10 mỗi vòng lặp, nhưng giữa hai lần gán luôn có c-use ở đỉnh 11 (chuỗi hành động d – r – d), nên không có bất thường loại "gán rồi gán tiếp"; du-path 10-11 là def-clear. Không biến nào bị dùng trước khi gán, không def nào không có use → không có bất thường dòng dữ liệu.

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-5-6-8-9-10-11-9-10-11-9-12-13 (sáp nhập đơn vị có 2 nhân sự, vòng lặp chạy 2 lần)
- **P2** = 1-2-3-4 (đơn vị không tồn tại / không hoạt động)
- **P3** = 1-2-3-5-6-7 (đơn vị nhận không hợp lệ)
- **P4** = 1-2-3-5-6-8-9-12-13 (đơn vị không có nhân sự, vòng lặp chạy 0 lần)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `id` | {P1}: P1 chứa 1-2 | {P1}: P1 có đường def-clear từ 1 tới cả 3 c-use ở đỉnh 2, 8, 12 | {P1, P3}: cạnh (6, 8) ở P1, (6, 7) chỉ có ở P3 | {P1, P3, P4}: du-path 1-…-8-9-12 (không qua thân vòng lặp) chỉ có ở P4, vì P1 đi 8-9-10 chứ không đi 8-9-12 |
| `targetId` | {P1} (1-2-3-5) | {P1}: P1 chứa 1-2-3-5 và 1-…-9-10-11 | không áp dụng – không có p-use | {P1} |
| `unit` | {P1} (2-3-5) | không áp dụng – không có c-use | {P1, P2}: (3, 5) ở P1, (3, 4) chỉ có ở P2 | {P1, P2} |
| `target` | {P1} (5-6-8) | không áp dụng – không có c-use | {P1, P3}: (6, 8) ở P1, (6, 7) chỉ có ở P3 | {P1, P3} |
| `employees` | {P1} (8-9-10) | {P1}: P1 chứa 8-9-10 và đường def-clear 8-9-10-11-9-…-12-13 | {P1}: P1 đi qua cả cạnh (9, 10) và cạnh (9, 12) | {P1, P4}: du-path 8-9-12 và 8-9-12-13 (vòng lặp 0 lần) chỉ có ở P4 |
| `emp` | {P1} (10-11) | {P1} | không áp dụng – không có p-use | {P1} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `~(!unit \|\| unit.status !== "active")` ∧ `~(!target \|\| target.id === id)` ∧ `employees.length = 2` (cạnh (9, 10) hai lần rồi (9, 12)) | Phòng Thiết bị (đang hoạt động, 2 nhân sự) → Phòng Hành chính |
| P2 | `!unit \|\| unit.status !== "active"` | `id` không tồn tại (`id-khong-ton-tai`) |
| P3 | `~(!unit \|\| unit.status !== "active")` ∧ `(!target \|\| target.id === id)` | Phòng Thiết bị, `targetId` không tồn tại |
| P4 | `~(!unit \|\| unit.status !== "active")` ∧ `~(!target \|\| target.id === id)` ∧ `employees.length = 0` | Khoa Cơ khí (đang hoạt động, không có nhân sự trực tiếp) → Khoa Điện - Điện tử |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.12_01 | P1 | `id` = Phòng Thiết bị (2 nhân sự `CB2026011`, `CB2026013`), `targetId` = Phòng Hành chính | `{ moved: 2 }`; Phòng Thiết bị `merged` | Đúng như mong đợi | All-defs của cả 6 biến; All-c-uses của `id`, `targetId`, `employees`, `emp`; All-p-uses của `employees`; p-use (3, 5), (6, 8) |
| DF_UC1.12_02 | P2 | `id` = "id-khong-ton-tai", `targetId` = Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi | All-p-uses của `unit` (cạnh (3, 4)) |
| DF_UC1.12_03 | P3 | `id` = Phòng Thiết bị, `targetId` = "id-khong-ton-tai" | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi | All-p-uses của `id`, `target` (cạnh (6, 7)) |
| DF_UC1.12_04 | P4 | `id` = Khoa Cơ khí (không có nhân sự trực tiếp), `targetId` = Khoa Điện - Điện tử | `{ moved: 0 }`; Khoa Cơ khí `merged` | Đúng như mong đợi | All-du-paths của `id` (1-…-8-9-12), `employees` (8-9-12, 8-9-12-13) |

*Kết luận dòng dữ liệu:* bộ 4 ca **{DF_UC1.12_01 … DF_UC1.12_04}** (trùng WB_UC1.12_01, 02, 04, 06) đạt **All-du-paths** cho cả 6 biến `id`, `targetId`, `unit`, `target`, `employees`, `emp`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

**Tổng hợp kiểm thử hộp trắng – Nguyễn Hải Ninh (2351170609)**

| Use Case | Hàm | Số ca | C1 | C2 | C3 | Dòng dữ liệu |
|---|---|---|---|---|---|---|
| 1.8 Tạo mới đơn vị tổ chức nhân sự | `createOrgUnit()` | 5 | 9/9 = 100% | 6/6 = 100% | 8/8 = 100% | 4 biến, 4 ca DF (trùng WB) – All-du-paths |
| 1.10 Giải thể đơn vị tổ chức nhân sự | `dissolveOrgUnit()` | 7 | 13/13 = 100% | 8/8 = 100% | 12/12 = 100% | 4 biến, 5 ca DF (trùng WB) – All-du-paths |
| 1.12 Sáp nhập đơn vị tổ chức nhân sự | `mergeOrgUnit()` | 6 + 7 vòng lặp = 13 | 11/11 = 100% | 6/6 = 100% | 10/10 = 100% | 6 biến, 4 ca DF (trùng WB) – All-du-paths |
| **Tổng** | | **25** | | | | |
