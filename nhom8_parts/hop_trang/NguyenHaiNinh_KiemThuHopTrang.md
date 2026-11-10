**Nguyễn Hải Ninh – 2351170609**

**Phân hệ: Cơ cấu Tổ chức, Bổ nhiệm & Bãi nhiệm**

**Kiểm thử hộp trắng (White-box testing)**

*Phương pháp:* với mỗi use case, lấy hàm xử lý chính ở backend (đã rút gọn, chỉ giữ các bước kiểm tra quan trọng), đánh số câu lệnh, vẽ CFG, tính V(G), chọn đường đi và thiết kế ca kiểm thử đạt C1, C2, C3; hàm có vòng lặp được kiểm thử thêm 7 trường hợp số lần lặp.
*Quy ước:* `db.xxx()` là hàm truy vấn CSDL, mỗi lời gọi là 1 câu lệnh; các câu lệnh tuần tự liền nhau được gộp thành một đỉnh; mọi `throw` / `return` nối về đỉnh `end`.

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

**b) Phân tích mã nguồn và lựa chọn phương pháp**

| Đặc điểm trong mã nguồn | Vị trí | Phương pháp / độ đo áp dụng |
| :--- | :--- | :--- |
| 9 câu lệnh, có 2 lệnh `throw` (câu 4, 7) và 1 lệnh `return` | Câu 1–9 | **C1**: mỗi câu lệnh chạy ít nhất một lần |
| 3 điểm quyết định `if` | Câu 1, 3, 6 | **C2**: mỗi điểm quyết định đi cả nhánh Đúng và Sai; V(G) = 4 |
| Câu 3 là điều kiện phức hợp `\|\|` | Câu 3 | **C3**: tách thành 2 điều kiện con |
| Không có vòng lặp | – | Không cần kiểm thử vòng lặp |

**c) Độ đo C1 – bao phủ câu lệnh**

*CFG cho C1:* mỗi đỉnh là một câu lệnh, câu 8, 9 tuần tự nên gộp thành một đỉnh. Cần phủ **9 câu lệnh**.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|Đ| n2[2]
    n1 -->|S| n5[5]
    n2 --> n3{3}
    n3 -->|Đ| n4[4]
    n3 -->|S| n5
    n4 --> E(((end)))
    n5 --> n6{6}
    n6 -->|Đ| n7[7]
    n6 -->|S| n89["8,9"]
    n7 --> E
    n89 --> E
```

Danh sách cạnh: `start→1, 1→2 (Đ), 1→5 (S), 2→3, 3→4 (Đ), 3→5 (S), 4→end, 5→6, 6→7 (Đ), 6→8,9 (S), 7→end, 8,9→end`.

| Ca kiểm thử | Đường đi | Câu lệnh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.8_01 | 1, 2, 3, 5, 6, 8, 9 | 1, 2, 3, 5, 6, 8, 9 | 7/9 |
| WB_UC1.8_03 | 1, 2, 3, 4 | 4 | 8/9 |
| WB_UC1.8_05 | 1, 5, 6, 7 | 7 | 9/9 |

*Cách sinh ca kiểm thử cho C1:* (1) chọn một đường đi qua nhiều câu lệnh **chưa phủ** nhất; (2) viết **điều kiện đường đi** – giá trị mà mỗi điểm quyết định trên đường phải nhận; (3) giải điều kiện đó ra **đầu vào** (tham số `data` và dữ liệu có sẵn trong CSDL); (4) chạy tay theo mã để có **đầu ra mong đợi** (giá trị `return` hoặc thông báo `throw`). Lặp lại đến khi mọi câu lệnh đều được phủ.

| Ca | Đường đi | Câu lệnh cần phủ | Điều kiện đường đi | Đầu vào chọn | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.8_01 | 1, 2, 3, 5, 6, 8, 9 | 1, 2, 3, 5, 6, 8, 9 | 1 Đ (có `parentId`); 3 S (cha tồn tại và `active`); 6 S (mã chưa có) | `parentId` = Khoa CNTT (`active`), `unitCode` = `BM-HTTT` (chưa có) | Câu 9: trả về đơn vị mới |
| WB_UC1.8_03 | 1, 2, 3, 4 | 4 (lệnh `throw` đầu tiên) | 1 Đ; 3 Đ (cha không tồn tại) | `parentId` = `id-khong-ton-tai` | Câu 4: lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" |
| WB_UC1.8_05 | 1, 5, 6, 7 | 7 (lệnh `throw` thứ hai) | 1 S (không có `parentId`); 6 Đ (mã đã có) | Không gửi `parentId`, `unitCode` = `CNTT` (đã có) | Câu 7: lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." |

⇒ Bộ ca tối thiểu cho C1: **{WB_UC1.8_01, 03, 05}**, **C1 = 9/9 = 100%**.

**d) Độ đo C2 – bao phủ điểm quyết định**

*CFG cho C2:* giống CFG C1, nhưng cần phủ **6 nhánh** Đ/S của 3 điểm quyết định.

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

*Tập đường cơ sở:* V(G) = E − N + 2 = 12 − 10 + 2 = **4** (= 3 điểm quyết định + 1).

1. **P1:** 1, 2, 3, 5, 6, 8, 9 *(gốc: tạo đơn vị con thành công)*
2. **P2:** 1, 5, 6, 8, 9 *(lật 1: tạo đơn vị gốc)*
3. **P3:** 1, 2, 3, 4 *(lật 3)*
4. **P4:** 1, 5, 6, 7 *(lật 6, trên P2)*

| Ca kiểm thử | Đường đi | Nhánh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.8_01 | P1 | 1Đ, 3S, 6S | 3/6 |
| WB_UC1.8_03 | P3 | 3Đ | 4/6 |
| WB_UC1.8_05 | P4 | 1S, 6Đ | 6/6 |
| WB_UC1.8_02 | P2 | – (đường cơ sở thứ 4) | 6/6 |

*Cách sinh ca kiểm thử cho C2:* mỗi đường cơ sở cho một ca. Đường cơ sở sau được tạo từ đường trước bằng cách **lật đúng một điểm quyết định**, nên đầu vào cũng chỉ đổi đúng phần dữ liệu quyết định nhánh đó; phần còn lại giữ nguyên.

| Ca | Đường cơ sở | Nhánh cần phủ | Điều kiện đường đi | Đầu vào chọn (thay đổi so với P1) | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.8_01 | P1 | 1Đ, 3S, 6S | 1 Đ, 3 S, 6 S | `parentId` = Khoa CNTT (`active`), `unitCode` = `BM-HTTT` | Trả về đơn vị mới thuộc Khoa CNTT |
| WB_UC1.8_02 | P2 (lật 1) | 1S | 1 S, 6 S | Bỏ `parentId`; `unitCode` = `TT-DBCL` (chưa có) | Trả về đơn vị cấp gốc |
| WB_UC1.8_03 | P3 (lật 3) | 3Đ | 1 Đ, 3 Đ | `parentId` = `id-khong-ton-tai` | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" |
| WB_UC1.8_05 | P4 (lật 6 trên P2) | 6Đ | 1 S, 6 Đ | Bỏ `parentId`; `unitCode` = `CNTT` (đã có) | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." |

⇒ Bộ ca tối thiểu cho C2: **{WB_UC1.8_01, 03, 05}**, **C2 = 6/6 = 100%**; thêm WB_UC1.8_02 cho đủ 4 đường cơ sở.

**e) Độ đo C3 – bao phủ điều kiện con**

*CFG cho C3:* tách câu 3 thành **3a** `!parent` và **3b** `parent.status !== "active"`. Với `||`: 3a Đúng thì sang câu 4 luôn, không xét 3b.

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

V(G) trên CFG C3 = 14 − 11 + 2 = **5**. Cần phủ 4 điều kiện con (1, 3a, 3b, 6) × 2 = **8 giá trị**.

| Ca kiểm thử | Giá trị điều kiện con | Lũy kế |
| :--- | :--- | :---: |
| WB_UC1.8_01 | 1=Đ, 3a=S, 3b=S, 6=S | 4/8 |
| WB_UC1.8_03 | 3a=Đ | 5/8 |
| WB_UC1.8_04 | 3a=S, 3b=Đ | 6/8 |
| WB_UC1.8_05 | 1=S, 6=Đ | 8/8 |

*Cách sinh ca kiểm thử cho C3:* liệt kê các giá trị Đ/S mà mỗi điều kiện con còn thiếu, rồi chọn đầu vào làm điều kiện con đó nhận giá trị cần thiếu. Vì `||` đánh giá tắt, muốn 3b được xét thì 3a phải Sai (đơn vị cha **có tồn tại**); vì vậy không thể dùng lại WB_UC1.8_03 cho 3b = Đ mà phải thêm ca WB_UC1.8_04 với đơn vị cha tồn tại nhưng đã giải thể.

| Ca | Điều kiện con cần phủ | Điều kiện đầu vào phải thỏa | Đầu vào chọn | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- |
| WB_UC1.8_01 | 1=Đ, 3a=S, 3b=S, 6=S | Có `parentId`; cha tồn tại; `status = "active"`; mã chưa có | Như C1 | Trả về đơn vị mới |
| WB_UC1.8_03 | 3a=Đ | `findUnit(parentId)` trả về rỗng | `parentId` = `id-khong-ton-tai` | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" |
| WB_UC1.8_04 | 3a=S, 3b=Đ | Cha tồn tại nhưng `status ≠ "active"` | `parentId` = Trung tâm Tin học (`dissolved`) | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" |
| WB_UC1.8_05 | 1=S, 6=Đ | Không có `parentId`; mã đã có | `unitCode` = `CNTT` | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." |

⇒ Bộ ca tối thiểu cho C3: **{WB_UC1.8_01, 03, 04, 05}**, **C3 = 8/8 = 100%**.

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.8_01** | P1 | `{ parentId: <id Khoa CNTT>, unitCode: "BM-HTTT", unitName: "Bộ môn Hệ thống thông tin" }`<br>Tiền đề: Khoa CNTT đang hoạt động, chưa có mã `BM-HTTT` | Tạo thành công, trả về đơn vị mới thuộc Khoa CNTT | Đúng như mong đợi | Đạt |
| **WB_UC1.8_02** | P2 | `{ unitCode: "TT-DBCL", unitName: "Trung tâm Đảm bảo chất lượng" }` (không có đơn vị cha) | Tạo thành công đơn vị gốc | Đúng như mong đợi | Đạt |
| **WB_UC1.8_03** | P3 (3a Đ) | `{ parentId: "id-khong-ton-tai", unitCode: "BM-X", unitName: "Bộ môn X" }` | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi | Đạt |
| **WB_UC1.8_04** | P3 (3b Đ) | `{ parentId: <id Trung tâm Tin học>, unitCode: "TO-HTKT", unitName: "Tổ Hỗ trợ kỹ thuật" }`<br>Tiền đề: Trung tâm Tin học đã giải thể | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi | Đạt |
| **WB_UC1.8_05** | P4 | `{ unitCode: "CNTT", unitName: "Khoa CNTT 2" }`<br>Tiền đề: đã có mã `CNTT` | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Đúng như mong đợi | Đạt |

**g) Độ bao phủ**

| Độ đo | Thành phần cần phủ | Bộ ca tối thiểu | Kết quả |
| :--- | :--- | :--- | :---: |
| C1 | 9 câu lệnh | WB_UC1.8_01, 03, 05 | 9/9 = **100%** |
| C2 | 3 điểm quyết định × 2 = 6 nhánh | WB_UC1.8_01, 03, 05 (+02 cho đủ 4 đường cơ sở) | 6/6 = **100%** |
| C3 | 4 điều kiện con × 2 = 8 giá trị | WB_UC1.8_01, 03, 04, 05 | 8/8 = **100%** |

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

**b) Phân tích mã nguồn và lựa chọn phương pháp**

| Đặc điểm trong mã nguồn | Vị trí | Phương pháp / độ đo áp dụng |
| :--- | :--- | :--- |
| 13 câu lệnh, có 4 lệnh `throw` (câu 3, 5, 7, 10) và 1 lệnh `return` | Câu 1–13 | **C1**: mỗi câu lệnh chạy ít nhất một lần |
| 4 điểm quyết định `if` | Câu 2, 4, 6, 9 | **C2**: phủ cả hai nhánh của mỗi điểm; V(G) = 5 |
| Câu 6 dùng `\|\|`, câu 9 dùng `&&` | Câu 6, 9 | **C3**: tách mỗi câu thành 2 điều kiện con |
| Không có vòng lặp | – | Không cần kiểm thử vòng lặp |

**c) Độ đo C1 – bao phủ câu lệnh**

*CFG cho C1:* câu 11, 12, 13 tuần tự nên gộp một đỉnh. Cần phủ **13 câu lệnh**.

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
    n6 -->|S| n8[8]
    n8 --> n9{9}
    n9 -->|Đ| n10[10]
    n9 -->|S| n1113["11,12,13"]
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n10 --> E
    n1113 --> E
```

Danh sách cạnh: `start→1, 1→2, 2→3 (Đ), 2→4 (S), 3→end, 4→5 (Đ), 4→6 (S), 5→end, 6→7 (Đ), 6→8 (S), 7→end, 8→9, 9→10 (Đ), 9→11,12,13 (S), 10→end, 11,12,13→end`.

| Ca kiểm thử | Đường đi | Câu lệnh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.10_01 | 1, 2, 4, 6, 8, 9, 11, 12, 13 | 1, 2, 4, 6, 8, 9, 11, 12, 13 | 9/13 |
| WB_UC1.10_03 | 1, 2, 3 | 3 | 10/13 |
| WB_UC1.10_04 | 1, 2, 4, 5 | 5 | 11/13 |
| WB_UC1.10_05 | 1, 2, 4, 6, 7 | 7 | 12/13 |
| WB_UC1.10_07 | 1, 2, 4, 6, 8, 9, 10 | 10 | 13/13 |

*Cách sinh ca kiểm thử cho C1:* (1) chọn đường đi thành công dài nhất (đi qua cả 4 điểm quyết định theo nhánh Sai) để phủ nhiều câu lệnh nhất; (2) với mỗi lệnh `throw` còn lại (câu 3, 5, 7, 10), viết **điều kiện đường đi** dẫn tới đúng lệnh đó – các điểm quyết định đứng trước phải nhận nhánh Sai, riêng điểm quyết định ngay trước lệnh `throw` phải nhận nhánh Đúng; (3) giải điều kiện ra **đầu vào** (tham số `id`, `body` và dữ liệu có sẵn trong CSDL); (4) chạy tay theo mã để có **đầu ra mong đợi**. Mỗi lệnh `throw` kết thúc hàm nên không thể có hai lệnh `throw` trên cùng một đường, do đó cần 4 ca lỗi riêng.

| Ca | Đường đi | Câu lệnh cần phủ | Điều kiện đường đi | Đầu vào chọn | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.10_01 | 1, 2, 4, 6, 8, 9, 11, 12, 13 | 1, 2, 4, 6, 8, 9, 11, 12, 13 | 2 S (tìm thấy đơn vị); 4 S (đang `active`); 6 S (có cả `decisionNo` và `effectiveOn`); 9 S (có đơn vị con **và** đã chọn `newParentId`) | `id` = Khoa Môi trường (`active`, 2 bộ môn trực thuộc); `decisionNo` = `QD-01/2026`, `effectiveOn` = `2026-06-01`, `newParentId` = Khoa Kỹ thuật tài nguyên nước | Câu 13: "Giải thể đơn vị thành công"; 2 bộ môn chuyển sang Khoa Kỹ thuật tài nguyên nước |
| WB_UC1.10_03 | 1, 2, 3 | 3 (lệnh `throw` thứ nhất) | 2 Đ (`findUnit(id)` trả về rỗng) | `id` = `id-khong-ton-tai` | Câu 3: lỗi "Không tìm thấy đơn vị tổ chức" |
| WB_UC1.10_04 | 1, 2, 4, 5 | 5 (lệnh `throw` thứ hai) | 2 S; 4 Đ (đơn vị có nhưng `status ≠ "active"`) | `id` = Trung tâm Tin học (`dissolved`) | Câu 5: lỗi "Đơn vị này không còn hoạt động" |
| WB_UC1.10_05 | 1, 2, 4, 6, 7 | 7 (lệnh `throw` thứ ba) | 2 S; 4 S; 6 Đ (thiếu số hoặc ngày quyết định) | `id` = Bộ môn Tin học ứng dụng (`active`); `body` = `{ effectiveOn: "2026-06-01" }` (thiếu `decisionNo`) | Câu 7: lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" |
| WB_UC1.10_07 | 1, 2, 4, 6, 8, 9, 10 | 10 (lệnh `throw` thứ tư) | 2 S; 4 S; 6 S; 9 Đ (có đơn vị con **và** không có `newParentId`) | `id` = Khoa Môi trường (2 bộ môn); `decisionNo` = `QD-01/2026`, `effectiveOn` = `2026-06-01`, không gửi `newParentId` | Câu 10: lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc" |

⇒ Bộ ca tối thiểu cho C1: **{WB_UC1.10_01, 03, 04, 05, 07}**, **C1 = 13/13 = 100%** (4 lệnh `throw` cần 4 ca riêng, cộng 1 ca thành công).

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

*Tập đường cơ sở:* V(G) = E − N + 2 = 16 − 13 + 2 = **5** (= 4 điểm quyết định + 1).

1. **P1:** 1, 2, 4, 6, 8, 9, 11, 12, 13 *(gốc: giải thể thành công)*
2. **P2:** 1, 2, 3 *(lật 2)*
3. **P3:** 1, 2, 4, 5 *(lật 4)*
4. **P4:** 1, 2, 4, 6, 7 *(lật 6)*
5. **P5:** 1, 2, 4, 6, 8, 9, 10 *(lật 9)*

| Ca kiểm thử | Đường đi | Nhánh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.10_01 | P1 | 2S, 4S, 6S, 9S | 4/8 |
| WB_UC1.10_03 | P2 | 2Đ | 5/8 |
| WB_UC1.10_04 | P3 | 4Đ | 6/8 |
| WB_UC1.10_05 | P4 | 6Đ | 7/8 |
| WB_UC1.10_07 | P5 | 9Đ | 8/8 |

*Cách sinh ca kiểm thử cho C2:* mỗi đường cơ sở cho một ca. P1 đi nhánh Sai ở cả 4 điểm quyết định; mỗi đường P2–P5 **lật đúng một điểm quyết định** của P1 sang nhánh Đúng, các điểm đứng trước giữ nhánh Sai. Vì vậy đầu vào chỉ đổi phần dữ liệu quyết định điểm bị lật (đơn vị, trạng thái, quyết định, đơn vị quản lý mới).

| Ca | Đường cơ sở | Nhánh cần phủ | Điều kiện đường đi | Đầu vào chọn (thay đổi so với P1) | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.10_01 | P1 | 2S, 4S, 6S, 9S | 2 S, 4 S, 6 S, 9 S | Khoa Môi trường (`active`, 2 bộ môn); đủ `decisionNo`, `effectiveOn`; `newParentId` = Khoa Kỹ thuật tài nguyên nước | "Giải thể đơn vị thành công" |
| WB_UC1.10_03 | P2 (lật 2) | 2Đ | 2 Đ | `id` = `id-khong-ton-tai` | Lỗi "Không tìm thấy đơn vị tổ chức" |
| WB_UC1.10_04 | P3 (lật 4) | 4Đ | 2 S, 4 Đ | `id` = Trung tâm Tin học (`dissolved`) | Lỗi "Đơn vị này không còn hoạt động" |
| WB_UC1.10_05 | P4 (lật 6) | 6Đ | 2 S, 4 S, 6 Đ | `id` = Bộ môn Tin học ứng dụng (`active`); bỏ `decisionNo` | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" |
| WB_UC1.10_07 | P5 (lật 9) | 9Đ | 2 S, 4 S, 6 S, 9 Đ | Giữ Khoa Môi trường (2 bộ môn) và đủ quyết định; bỏ `newParentId` | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc" |

⇒ Bộ ca tối thiểu cho C2: **{WB_UC1.10_01, 03, 04, 05, 07}**, **C2 = 8/8 = 100%**, cũng chính là 5 đường cơ sở.

**e) Độ đo C3 – bao phủ điều kiện con**

*CFG cho C3:* tách hai điều kiện phức hợp theo đánh giá tắt:

- Câu 6 (`||`) → **6a** `!body.decisionNo`, **6b** `!body.effectiveOn`. 6a Đúng thì sang 7 luôn.
- Câu 9 (`&&`) → **9a** `children.length > 0`, **9b** `!body.newParentId`. 9a Sai thì sang 11 luôn.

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

V(G) trên CFG C3 = 20 − 15 + 2 = **7**. Cần phủ 6 điều kiện con (2, 4, 6a, 6b, 9a, 9b) × 2 = **12 giá trị**.

| Ca kiểm thử | Giá trị điều kiện con | Lũy kế |
| :--- | :--- | :---: |
| WB_UC1.10_01 | 2=S, 4=S, 6a=S, 6b=S, 9a=Đ, 9b=S | 6/12 |
| WB_UC1.10_02 | 9a=S | 7/12 |
| WB_UC1.10_03 | 2=Đ | 8/12 |
| WB_UC1.10_04 | 4=Đ | 9/12 |
| WB_UC1.10_05 | 6a=Đ | 10/12 |
| WB_UC1.10_06 | 6a=S, 6b=Đ | 11/12 |
| WB_UC1.10_07 | 9a=Đ, 9b=Đ | 12/12 |

*Cách sinh ca kiểm thử cho C3:* liệt kê các giá trị Đ/S mà mỗi điều kiện con còn thiếu sau WB_UC1.10_01, rồi chọn đầu vào làm điều kiện con đó nhận giá trị cần thiếu, có tính đến **đánh giá tắt**:

- Câu 6 (`||`): 6b chỉ được xét khi 6a Sai. Ca thiếu `decisionNo` (WB_UC1.10_05) cho 6a = Đ nhưng không xét 6b; muốn 6b = Đ phải **có** `decisionNo` và thiếu `effectiveOn` → thêm ca WB_UC1.10_06.
- Câu 9 (`&&`): 9b chỉ được xét khi 9a Đúng (có đơn vị con). WB_UC1.10_01 cho 9a = Đ, 9b = S; WB_UC1.10_07 cho 9a = Đ, 9b = Đ; còn 9a = S đòi hỏi đơn vị **không có** đơn vị con → thêm ca WB_UC1.10_02 (khi đó 9b không được xét và hàm đi thẳng tới câu 11).

| Ca | Điều kiện con cần phủ | Điều kiện đầu vào phải thỏa | Đầu vào chọn | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- |
| WB_UC1.10_01 | 2=S, 4=S, 6a=S, 6b=S, 9a=Đ, 9b=S | Đơn vị tồn tại, `active`; có `decisionNo` và `effectiveOn`; `findActiveChildren` trả về ≥ 1 đơn vị; có `newParentId` | Như C1 | "Giải thể đơn vị thành công" |
| WB_UC1.10_02 | 9a=S | Đơn vị tồn tại, `active`, đủ quyết định; `findActiveChildren` trả về danh sách rỗng | `id` = Bộ môn Tin học ứng dụng (không có đơn vị con); `decisionNo` = `QD-02/2026`, `effectiveOn` = `2026-06-01` | "Giải thể đơn vị thành công" |
| WB_UC1.10_03 | 2=Đ | `findUnit(id)` trả về rỗng | `id` = `id-khong-ton-tai` | Lỗi "Không tìm thấy đơn vị tổ chức" |
| WB_UC1.10_04 | 4=Đ | Đơn vị tồn tại nhưng `status ≠ "active"` | `id` = Trung tâm Tin học (`dissolved`) | Lỗi "Đơn vị này không còn hoạt động" |
| WB_UC1.10_05 | 6a=Đ | Đơn vị `active`; không có `decisionNo` (6b không được xét) | Bộ môn Tin học ứng dụng; `body` = `{ effectiveOn: "2026-06-01" }` | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" |
| WB_UC1.10_06 | 6a=S, 6b=Đ | Đơn vị `active`; có `decisionNo`, không có `effectiveOn` | Bộ môn Tin học ứng dụng; `body` = `{ decisionNo: "QD-02/2026" }` | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" |
| WB_UC1.10_07 | 9a=Đ, 9b=Đ | Đơn vị `active`, đủ quyết định; `findActiveChildren` trả về ≥ 1 đơn vị; không có `newParentId` | Khoa Môi trường (2 bộ môn); `decisionNo` = `QD-01/2026`, `effectiveOn` = `2026-06-01` | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc" |

⇒ Bộ ca tối thiểu cho C3: **{WB_UC1.10_01 … 07}**, **C3 = 12/12 = 100%**.

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.10_01** | P1 | `id` = Khoa Môi trường; body = `{ decisionNo: "QD-01/2026", effectiveOn: "2026-06-01", newParentId: <id Khoa Kỹ thuật tài nguyên nước> }`<br>Tiền đề: Khoa Môi trường đang hoạt động, có 2 bộ môn trực thuộc | "Giải thể đơn vị thành công"; 2 bộ môn chuyển sang Khoa Kỹ thuật tài nguyên nước | Đúng như mong đợi | Đạt |
| **WB_UC1.10_02** | P1 (9a S) | `id` = Bộ môn Tin học ứng dụng; body = `{ decisionNo: "QD-02/2026", effectiveOn: "2026-06-01" }`<br>Tiền đề: không có đơn vị con | "Giải thể đơn vị thành công" | Đúng như mong đợi | Đạt |
| **WB_UC1.10_03** | P2 | `id` = "id-khong-ton-tai" | Lỗi "Không tìm thấy đơn vị tổ chức" | Đúng như mong đợi | Đạt |
| **WB_UC1.10_04** | P3 | `id` = Trung tâm Tin học (đã giải thể) | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi | Đạt |
| **WB_UC1.10_05** | P4 (6a Đ) | `id` = Bộ môn Tin học ứng dụng; body = `{ effectiveOn: "2026-06-01" }` (thiếu số quyết định) | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" | Đúng như mong đợi | Đạt |
| **WB_UC1.10_06** | P4 (6b Đ) | `id` = Bộ môn Tin học ứng dụng; body = `{ decisionNo: "QD-02/2026" }` (thiếu ngày hiệu lực) | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" | Đúng như mong đợi | Đạt |
| **WB_UC1.10_07** | P5 | `id` = Khoa Môi trường (có 2 bộ môn); body = `{ decisionNo: "QD-01/2026", effectiveOn: "2026-06-01" }` (không có `newParentId`) | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc" | Đúng như mong đợi | Đạt |

**g) Độ bao phủ**

| Độ đo | Thành phần cần phủ | Bộ ca tối thiểu | Kết quả |
| :--- | :--- | :--- | :---: |
| C1 | 13 câu lệnh | WB_UC1.10_01, 03, 04, 05, 07 | 13/13 = **100%** |
| C2 | 4 điểm quyết định × 2 = 8 nhánh | WB_UC1.10_01, 03, 04, 05, 07 | 8/8 = **100%** |
| C3 | 6 điều kiện con × 2 = 12 giá trị | WB_UC1.10_01 … 07 | 12/12 = **100%** |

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

**b) Phân tích mã nguồn và lựa chọn phương pháp**

| Đặc điểm trong mã nguồn | Vị trí | Phương pháp / độ đo áp dụng |
| :--- | :--- | :--- |
| 11 câu lệnh, có 2 lệnh `throw` (câu 3, 6) và 1 lệnh `return` | Câu 1–11 | **C1**: mỗi câu lệnh chạy ít nhất một lần |
| 2 điểm quyết định `if` và 1 điểm quyết định của vòng lặp `for` (còn phần tử / hết) | Câu 2, 5, 8 | **C2**: phủ cả hai nhánh của mỗi điểm; V(G) = 4 |
| Câu 2 và câu 5 dùng `\|\|` | Câu 2, 5 | **C3**: tách mỗi câu thành 2 điều kiện con |
| Vòng lặp `for` duyệt danh sách nhân sự | Câu 8–9 | **Kiểm thử vòng lặp 7 trường hợp** (mục h) |

**c) Độ đo C1 – bao phủ câu lệnh**

*CFG cho C1:* câu 10, 11 tuần tự nên gộp một đỉnh; đỉnh 8 là điều kiện lặp, đỉnh 9 quay về 8. Cần phủ **11 câu lệnh**.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|Đ| n3[3]
    n2 -->|S| n4[4]
    n4 --> n5{5}
    n5 -->|Đ| n6[6]
    n5 -->|S| n7[7]
    n7 --> n8{8}
    n8 -->|Đ| n9[9]
    n9 --> n8
    n8 -->|S| n1011["10,11"]
    n3 --> E(((end)))
    n6 --> E
    n1011 --> E
```

Danh sách cạnh: `start→1, 1→2, 2→3 (Đ), 2→4 (S), 3→end, 4→5, 5→6 (Đ), 5→7 (S), 6→end, 7→8, 8→9 (Đ), 9→8, 8→10,11 (S), 10,11→end`.

| Ca kiểm thử | Đường đi | Câu lệnh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.12_01 | 1, 2, 4, 5, 7, 8, 9, 8, 9, 8, 10, 11 | 1, 2, 4, 5, 7, 8, 9, 10, 11 | 9/11 |
| WB_UC1.12_02 | 1, 2, 3 | 3 | 10/11 |
| WB_UC1.12_04 | 1, 2, 4, 5, 6 | 6 | 11/11 |

*Cách sinh ca kiểm thử cho C1:* (1) chọn đường sáp nhập thành công, trong đó vòng lặp chạy ít nhất một lần để câu 9 được phủ (đơn vị phải **có nhân sự**); (2) với mỗi lệnh `throw` (câu 3, 6) viết điều kiện đường đi dẫn tới lệnh đó; (3) giải ra đầu vào (`id`, `targetId` và dữ liệu đơn vị, nhân sự có sẵn trong CSDL); (4) chạy tay theo mã để có đầu ra mong đợi.

| Ca | Đường đi | Câu lệnh cần phủ | Điều kiện đường đi | Đầu vào chọn | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.12_01 | 1, 2, 4, 5, 7, 8, 9, 8, 9, 8, 10, 11 | 1, 2, 4, 5, 7, 8, 9, 10, 11 | 2 S (đơn vị tồn tại và `active`); 5 S (đơn vị nhận tồn tại và khác `id`); 8 Đ hai lần rồi 8 S (danh sách có 2 nhân sự) | `id` = Phòng Thiết bị (`active`, 2 nhân sự `CB2026011`, `CB2026013`), `targetId` = Phòng Hành chính | Câu 11: `{ moved: 2 }`; 2 nhân sự chuyển sang Phòng Hành chính; Phòng Thiết bị `merged` |
| WB_UC1.12_02 | 1, 2, 3 | 3 (lệnh `throw` thứ nhất) | 2 Đ (đơn vị không tồn tại) | `id` = `id-khong-ton-tai`, `targetId` = Phòng Hành chính | Câu 3: lỗi "Đơn vị này không còn hoạt động" |
| WB_UC1.12_04 | 1, 2, 4, 5, 6 | 6 (lệnh `throw` thứ hai) | 2 S; 5 Đ (đơn vị nhận không tồn tại) | `id` = Phòng Thiết bị, `targetId` = `id-khong-ton-tai` | Câu 6: lỗi "Đơn vị nhận sáp nhập không hợp lệ" |

⇒ Bộ ca tối thiểu cho C1: **{WB_UC1.12_01, 02, 04}**, **C1 = 11/11 = 100%**.

**d) Độ đo C2 – bao phủ điểm quyết định**

*CFG cho C2:* giống CFG C1, cần phủ **6 nhánh** Đ/S của 3 điểm quyết định.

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

*Tập đường cơ sở:* V(G) = E − N + 2 = 14 − 12 + 2 = **4** (= 3 điểm quyết định + 1).

1. **P1:** 1, 2, 4, 5, 7, 8, 9, 8, 10, 11 *(gốc: sáp nhập thành công, có nhân sự)*
2. **P2:** 1, 2, 3 *(lật 2)*
3. **P3:** 1, 2, 4, 5, 6 *(lật 5)*
4. **P4:** 1, 2, 4, 5, 7, 8, 10, 11 *(lật 8: không có nhân sự, vòng lặp chạy 0 lần)*

| Ca kiểm thử | Đường đi | Nhánh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.12_01 | P1 | 2S, 5S, 8Đ, 8S | 4/6 |
| WB_UC1.12_02 | P2 | 2Đ | 5/6 |
| WB_UC1.12_04 | P3 | 5Đ | 6/6 |
| WB_UC1.12_06 | P4 | – (đường cơ sở thứ 4) | 6/6 |

*Cách sinh ca kiểm thử cho C2:* mỗi đường cơ sở cho một ca, P2–P4 lật đúng một điểm quyết định của P1. Điểm quyết định câu 8 là điều kiện lặp: nhánh Đ là "còn nhân sự chưa chuyển", nhánh S là "đã duyệt hết". Một đường có vòng lặp chạy ≥ 1 lần phủ cả 8Đ và 8S, nên WB_UC1.12_01 (lặp 2 lần, đi theo P1 với thân vòng lặp lặp lại) đã phủ 2 nhánh của câu 8; lật 8 ngay lần kiểm tra đầu tiên nghĩa là danh sách nhân sự **rỗng** (P4).

| Ca | Đường cơ sở | Nhánh cần phủ | Điều kiện đường đi | Đầu vào chọn (thay đổi so với P1) | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.12_01 | P1 | 2S, 5S, 8Đ, 8S | 2 S, 5 S, 8 Đ (ít nhất 1 lần), 8 S | Phòng Thiết bị (`active`, 2 nhân sự) → Phòng Hành chính | `{ moved: 2 }`; Phòng Thiết bị `merged` |
| WB_UC1.12_02 | P2 (lật 2) | 2Đ | 2 Đ | `id` = `id-khong-ton-tai` | Lỗi "Đơn vị này không còn hoạt động" |
| WB_UC1.12_04 | P3 (lật 5) | 5Đ | 2 S, 5 Đ | `targetId` = `id-khong-ton-tai` | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" |
| WB_UC1.12_06 | P4 (lật 8) | – (8S ngay lần đầu) | 2 S, 5 S, 8 S ngay lần kiểm tra đầu | `id` = Phòng Quản trị (`active`, **không có** nhân sự) | `{ moved: 0 }`; Phòng Quản trị `merged` |

⇒ Bộ ca tối thiểu cho C2: **{WB_UC1.12_01, 02, 04}**, **C2 = 6/6 = 100%**; thêm WB_UC1.12_06 cho đủ 4 đường cơ sở.

**e) Độ đo C3 – bao phủ điều kiện con**

*CFG cho C3:* tách hai điều kiện `||`:

- Câu 2 → **2a** `!unit`, **2b** `unit.status !== "active"`.
- Câu 5 → **5a** `!target`, **5b** `target.id === id`.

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

V(G) trên CFG C3 = 18 − 14 + 2 = **6**. Cần phủ 5 điều kiện con (2a, 2b, 5a, 5b, 8) × 2 = **10 giá trị**.

| Ca kiểm thử | Giá trị điều kiện con | Lũy kế |
| :--- | :--- | :---: |
| WB_UC1.12_01 | 2a=S, 2b=S, 5a=S, 5b=S, 8=Đ, 8=S | 6/10 |
| WB_UC1.12_02 | 2a=Đ | 7/10 |
| WB_UC1.12_03 | 2a=S, 2b=Đ | 8/10 |
| WB_UC1.12_04 | 5a=Đ | 9/10 |
| WB_UC1.12_05 | 5a=S, 5b=Đ | 10/10 |

*Cách sinh ca kiểm thử cho C3:* cả câu 2 và câu 5 đều là `||` nên điều kiện con thứ hai chỉ được xét khi điều kiện con thứ nhất Sai. Ca có đơn vị không tồn tại (WB_UC1.12_02) cho 2a = Đ nhưng không xét 2b; muốn 2b = Đ phải có đơn vị **tồn tại** nhưng đã ngừng hoạt động → thêm WB_UC1.12_03. Tương tự, WB_UC1.12_04 (đơn vị nhận không tồn tại) chỉ phủ 5a = Đ; muốn 5b = Đ thì đơn vị nhận phải **tồn tại** và trùng với chính đơn vị bị sáp nhập → thêm WB_UC1.12_05.

| Ca | Điều kiện con cần phủ | Điều kiện đầu vào phải thỏa | Đầu vào chọn | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- |
| WB_UC1.12_01 | 2a=S, 2b=S, 5a=S, 5b=S, 8=Đ, 8=S | Đơn vị tồn tại, `active`; đơn vị nhận tồn tại, khác `id`; có ≥ 1 nhân sự | Như C1 | `{ moved: 2 }` |
| WB_UC1.12_02 | 2a=Đ | `findUnit(id)` trả về rỗng (2b không được xét) | `id` = `id-khong-ton-tai`, `targetId` = Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" |
| WB_UC1.12_03 | 2a=S, 2b=Đ | Đơn vị tồn tại nhưng `status ≠ "active"` | `id` = Trung tâm Tin học (`dissolved`), `targetId` = Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" |
| WB_UC1.12_04 | 5a=Đ | Đơn vị hợp lệ; `findUnit(targetId)` trả về rỗng (5b không được xét) | `id` = Phòng Thiết bị, `targetId` = `id-khong-ton-tai` | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" |
| WB_UC1.12_05 | 5a=S, 5b=Đ | Đơn vị hợp lệ; đơn vị nhận tồn tại và `target.id === id` | `id` = `targetId` = Phòng Thiết bị | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" |

⇒ Bộ ca tối thiểu cho C3: **{WB_UC1.12_01, 02, 03, 04, 05}**, **C3 = 10/10 = 100%**.

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.12_01** | P1 | `id` = Phòng Thiết bị, `targetId` = Phòng Hành chính<br>Tiền đề: Phòng Thiết bị đang hoạt động, có 2 nhân sự `CB2026011`, `CB2026013` | `{ moved: 2 }`; 2 nhân sự chuyển sang Phòng Hành chính; Phòng Thiết bị `merged` | Đúng như mong đợi | Đạt |
| **WB_UC1.12_02** | P2 (2a Đ) | `id` = "id-khong-ton-tai", `targetId` = Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi | Đạt |
| **WB_UC1.12_03** | P2 (2b Đ) | `id` = Trung tâm Tin học (đã giải thể), `targetId` = Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi | Đạt |
| **WB_UC1.12_04** | P3 (5a Đ) | `id` = Phòng Thiết bị, `targetId` = "id-khong-ton-tai" | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi | Đạt |
| **WB_UC1.12_05** | P3 (5b Đ) | `id` = Phòng Thiết bị, `targetId` = Phòng Thiết bị | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi | Đạt |
| **WB_UC1.12_06** | P4 | `id` = Phòng Quản trị (không có nhân sự), `targetId` = Phòng Hành chính | `{ moved: 0 }`; Phòng Quản trị `merged` | Đúng như mong đợi | Đạt |

**g) Độ bao phủ**

| Độ đo | Thành phần cần phủ | Bộ ca tối thiểu | Kết quả |
| :--- | :--- | :--- | :---: |
| C1 | 11 câu lệnh | WB_UC1.12_01, 02, 04 | 11/11 = **100%** |
| C2 | 3 điểm quyết định × 2 = 6 nhánh | WB_UC1.12_01, 02, 04 (+06 cho đủ 4 đường cơ sở) | 6/6 = **100%** |
| C3 | 5 điều kiện con × 2 = 10 giá trị | WB_UC1.12_01 … 05 | 10/10 = **100%** |
| Vòng lặp câu 8 | 7 trường hợp số lần lặp | tcl0 … tcl(n+1) (mục h) | 7/7 |

**h) Kiểm thử vòng lặp (`for` ở câu 8)**

Số lần lặp = số nhân sự của đơn vị bị sáp nhập. Giả thiết một phòng có tối đa **n = 5** nhân sự. Mọi ca dùng `targetId` = Phòng Hành chính.

*Cách sinh ca kiểm thử vòng lặp:* vòng lặp `for…of` ở câu 8 duyệt hết danh sách do câu 7 `db.findEmployees(id)` trả về, nên **số lần lặp đúng bằng số phần tử của danh sách này**; muốn vòng lặp chạy m lần chỉ cần cho đơn vị bị sáp nhập (Phòng Thiết bị, đang hoạt động) có đúng m nhân sự, các câu 2 và 5 luôn đi nhánh Sai. Mã không có giới hạn trên cho vòng lặp, nên n là giới hạn **giả thiết** theo quy mô một phòng nhỏ trong dữ liệu mẫu; chọn n = 5 để dữ liệu nhỏ mà vẫn tách được đủ 7 mức 0, 1, 2, k, n−1, n, n+1 khác nhau (k = 3 nằm giữa 2 và n−1). Đầu ra mong đợi suy ra từ câu 9–11: thân vòng lặp chạy m lần (mỗi lần chuyển 1 nhân sự), sau đó trả về `{ moved: m }` và đơn vị chuyển sang `merged`.

| Trường hợp | Ý nghĩa | Số nhân sự m (= số lần lặp) | Cách chọn đầu vào | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| tcl0 | Bỏ qua vòng lặp (8 S ngay lần đầu) | 0 | Đơn vị không có nhân sự (danh sách rỗng) | `{ moved: 0 }`; không chuyển nhân sự nào |
| tcl1 | Lặp đúng 1 lần | 1 | Danh sách có 1 nhân sự | `{ moved: 1 }`; câu 9 chạy 1 lần |
| tcl2 | Lặp 2 lần | 2 | Danh sách có 2 nhân sự | `{ moved: 2 }`; câu 9 chạy 2 lần |
| tclk | Lặp k lần, 2 < k < n−1 | 3 | Danh sách có 3 nhân sự | `{ moved: 3 }`; câu 9 chạy 3 lần |
| tcl(n−1) | Lặp n−1 lần | 4 | Danh sách có 4 nhân sự | `{ moved: 4 }`; câu 9 chạy 4 lần |
| tcln | Lặp n lần (tối đa giả thiết) | 5 | Danh sách có 5 nhân sự | `{ moved: 5 }`; câu 9 chạy 5 lần |
| tcl(n+1) | Vượt giới hạn giả thiết | 6 | Danh sách có 6 nhân sự | `{ moved: 6 }`; câu 9 chạy 6 lần (mã không chặn số nhân sự nên không báo lỗi) |

| ID | Số lần lặp | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| tcl0 | 0 | Đơn vị không có nhân sự | `{ moved: 0 }` | Đúng như mong đợi | Đạt |
| tcl1 | 1 | Đơn vị có 1 nhân sự | `{ moved: 1 }` | Đúng như mong đợi | Đạt |
| tcl2 | 2 | Đơn vị có 2 nhân sự | `{ moved: 2 }` | Đúng như mong đợi | Đạt |
| tclk (k = 3) | 3 | Đơn vị có 3 nhân sự | `{ moved: 3 }` | Đúng như mong đợi | Đạt |
| tcl(n−1) | 4 | Đơn vị có 4 nhân sự | `{ moved: 4 }` | Đúng như mong đợi | Đạt |
| tcln | 5 | Đơn vị có 5 nhân sự | `{ moved: 5 }` | Đúng như mong đợi | Đạt |
| tcl(n+1) | 6 | Đơn vị có 6 nhân sự | `{ moved: 6 }` (mã không giới hạn số nhân sự) | Đúng như mong đợi | Đạt |

---

**Tổng hợp kiểm thử hộp trắng – Nguyễn Hải Ninh (2351170609)**

| Use Case | Hàm | Số ca | C1 | C2 | C3 |
|---|---|---|---|---|---|
| 1.8 Tạo mới đơn vị tổ chức nhân sự | `createOrgUnit()` | 5 | 9/9 = 100% | 6/6 = 100% | 8/8 = 100% |
| 1.10 Giải thể đơn vị tổ chức nhân sự | `dissolveOrgUnit()` | 7 | 13/13 = 100% | 8/8 = 100% | 12/12 = 100% |
| 1.12 Sáp nhập đơn vị tổ chức nhân sự | `mergeOrgUnit()` | 6 + 7 vòng lặp = 13 | 11/11 = 100% | 6/6 = 100% | 10/10 = 100% |
| **Tổng** | | **25** | | | |
