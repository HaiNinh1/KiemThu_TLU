**Ngô Đức Nam Khánh – 2351060452**

**Phân hệ: Hợp đồng Lao động & Khen thưởng - Kỷ luật**

**Kiểm thử hộp trắng (White-box testing)**

*Phương pháp:* với mỗi use case, lấy hàm xử lý chính ở backend (đã rút gọn, chỉ giữ các bước kiểm tra quan trọng), đánh số câu lệnh, vẽ CFG, tính V(G), chọn đường đi và thiết kế ca kiểm thử đạt C1, C2, C3.
*Quy ước:* `db.xxx()` là hàm truy vấn CSDL, mỗi lời gọi là 1 câu lệnh; các câu lệnh tuần tự liền nhau được gộp thành một đỉnh; mọi `throw` / `return` nối về đỉnh `end`. Hôm nay = `2026-10-09` (`db.today()`); ngày lưu dạng chuỗi `YYYY-MM-DD` nên so sánh trực tiếp được; `UUID-0` là mã không tồn tại.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.25: THÊM MỚI HỢP ĐỒNG LAO ĐỘNG

*Đơn vị kiểm thử:* hàm `createContract(employeeId, data)` – tạo hợp đồng mới cho nhân sự, được gọi bởi `POST /api/employees/:id/contracts`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function createContract(employeeId, data) {
  const employee = await db.findEmployee(employeeId);                  // 1
  if (!employee || employee.contractStatus === "valid")                // 2
    throw new Error("Không thể tạo hợp đồng mới");                     // 3
  const type = await db.findActiveContractType(data.contractTypeId);   // 4
  if (!type)                                                           // 5
    throw new Error("Loại hợp đồng đã ngừng sử dụng");                 // 6
  if (data.effectiveTo <= data.effectiveFrom)                          // 7
    throw new Error("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"); // 8
  const existing = await db.findContractByNo(data.contractNo);         // 9
  if (existing)                                                        // 10
    throw new Error("Số hợp đồng đã tồn tại");                         // 11
  const contract = await db.insertContract(employeeId, data);          // 12
  return contract;                                                     // 13
}
```

*Ghi chú:* `db.findActiveContractType()` chỉ trả về loại hợp đồng đang sử dụng, loại đã ngừng sử dụng trả về `null`.

**b) Phân tích mã nguồn và lựa chọn phương pháp**

| Đặc điểm trong mã nguồn | Vị trí | Phương pháp / độ đo áp dụng |
| :--- | :--- | :--- |
| 13 câu lệnh, có 4 lệnh `throw` (câu 3, 6, 8, 11) và 1 lệnh `return` | Câu 1–13 | **C1**: mỗi câu lệnh chạy ít nhất một lần |
| 4 điểm quyết định `if` | Câu 2, 5, 7, 10 | **C2**: phủ cả hai nhánh của mỗi điểm; V(G) = 5 |
| Câu 2 là điều kiện phức hợp `\|\|` | Câu 2 | **C3**: tách thành 2 điều kiện con |
| Không có vòng lặp | – | Không cần kiểm thử vòng lặp |

**c) Độ đo C1 – bao phủ câu lệnh**

*CFG cho C1:* câu 12, 13 tuần tự nên gộp một đỉnh. Cần phủ **13 câu lệnh**.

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
    n5 -->|S| n7{7}
    n7 -->|Đ| n8[8]
    n7 -->|S| n9[9]
    n9 --> n10{10}
    n10 -->|Đ| n11[11]
    n10 -->|S| n1213["12,13"]
    n3 --> E(((end)))
    n6 --> E
    n8 --> E
    n11 --> E
    n1213 --> E
```

Danh sách cạnh: `start→1, 1→2, 2→3 (Đ), 2→4 (S), 3→end, 4→5, 5→6 (Đ), 5→7 (S), 6→end, 7→8 (Đ), 7→9 (S), 8→end, 9→10, 10→11 (Đ), 10→12,13 (S), 11→end, 12,13→end`.

| Ca kiểm thử | Đường đi | Câu lệnh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.25_01 | 1, 2, 4, 5, 7, 9, 10, 12, 13 | 1, 2, 4, 5, 7, 9, 10, 12, 13 | 9/13 |
| WB_UC1.25_02 | 1, 2, 3 | 3 | 10/13 |
| WB_UC1.25_04 | 1, 2, 4, 5, 6 | 6 | 11/13 |
| WB_UC1.25_05 | 1, 2, 4, 5, 7, 8 | 8 | 12/13 |
| WB_UC1.25_06 | 1, 2, 4, 5, 7, 9, 10, 11 | 11 | 13/13 |

*Cách sinh ca kiểm thử cho C1:* (1) chọn một đường đi qua nhiều câu lệnh **chưa phủ** nhất; (2) viết **điều kiện đường đi** – giá trị mà mỗi điểm quyết định trên đường phải nhận; (3) giải điều kiện đó ra **đầu vào** (tham số `employeeId`, `data` và dữ liệu có sẵn trong CSDL); (4) chạy tay theo mã để có **đầu ra mong đợi** (giá trị `return` hoặc thông báo `throw`). Ca đầu tiên đi trọn nhánh thành công; mỗi lệnh `throw` còn lại cần một ca riêng vì `throw` kết thúc hàm.

| Ca | Đường đi | Câu lệnh cần phủ | Điều kiện đường đi | Đầu vào chọn | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.25_01 | 1, 2, 4, 5, 7, 9, 10, 12, 13 | 1, 2, 4, 5, 7, 9, 10, 12, 13 | 2 S (nhân sự tồn tại, không có HĐ còn hiệu lực); 5 S (loại HĐ đang sử dụng); 7 S (`effectiveTo` > `effectiveFrom`); 10 S (số HĐ chưa có) | `employeeId` = CB2026101 ("Chưa hợp đồng"); `contractTypeId` = L1, `contractNo` = `HĐ-2026-101` (chưa có), hiệu lực `2026-10-10` – `2027-10-09` | Câu 13: trả về hợp đồng mới `HĐ-2026-101` |
| WB_UC1.25_02 | 1, 2, 3 | 3 (lệnh `throw` thứ nhất) | 2 Đ (không tìm thấy nhân sự) | `employeeId` = UUID-0 | Câu 3: lỗi "Không thể tạo hợp đồng mới" |
| WB_UC1.25_04 | 1, 2, 4, 5, 6 | 6 (lệnh `throw` thứ hai) | 2 S; 5 Đ (loại HĐ đã ngừng sử dụng) | `employeeId` = CB2026114 ("Chưa hợp đồng"); `contractTypeId` = L2 | Câu 6: lỗi "Loại hợp đồng đã ngừng sử dụng" |
| WB_UC1.25_05 | 1, 2, 4, 5, 7, 8 | 8 (lệnh `throw` thứ ba) | 2 S; 5 S; 7 Đ (`effectiveTo` ≤ `effectiveFrom`) | `employeeId` = CB2026115; L1; `effectiveFrom` = `2026-10-10`, `effectiveTo` = `2026-01-01` | Câu 8: lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| WB_UC1.25_06 | 1, 2, 4, 5, 7, 9, 10, 11 | 11 (lệnh `throw` thứ tư) | 2 S; 5 S; 7 S; 10 Đ (số HĐ đã có) | `employeeId` = CB2026113; dữ liệu như ca 01, `contractNo` = `HĐ-2026-101` (đã có) | Câu 11: lỗi "Số hợp đồng đã tồn tại" |

⇒ Bộ ca tối thiểu cho C1: **{WB_UC1.25_01, 02, 04, 05, 06}**, **C1 = 13/13 = 100%** (4 lệnh `throw` cần 4 ca riêng, cộng 1 ca thành công).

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
    n2 -->|"Đ: không có nhân sự / HĐ còn hiệu lực"| n3[3]
    n2 -->|"S: được tạo HĐ"| n4[4]
    n4 --> n5{5}
    n5 -->|"Đ: loại HĐ ngừng sử dụng"| n6[6]
    n5 -->|"S: loại HĐ đang dùng"| n7{7}
    n7 -->|"Đ: ngày hết hạn ≤ ngày hiệu lực"| n8[8]
    n7 -->|"S: thời gian hợp lệ"| n9[9]
    n9 --> n10{10}
    n10 -->|"Đ: trùng số HĐ"| n11[11]
    n10 -->|"S: số HĐ mới"| n1213["12,13"]
    n3 --> E(((end)))
    n6 --> E
    n8 --> E
    n11 --> E
    n1213 --> E
```

*Tập đường cơ sở:* V(G) = E − N + 2 = 17 − 14 + 2 = **5** (= 4 điểm quyết định + 1).

1. **P1:** 1, 2, 4, 5, 7, 9, 10, 12, 13 *(gốc: tạo hợp đồng thành công)*
2. **P2:** 1, 2, 3 *(lật 2)*
3. **P3:** 1, 2, 4, 5, 6 *(lật 5)*
4. **P4:** 1, 2, 4, 5, 7, 8 *(lật 7)*
5. **P5:** 1, 2, 4, 5, 7, 9, 10, 11 *(lật 10)*

| Ca kiểm thử | Đường đi | Nhánh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.25_01 | P1 | 2S, 5S, 7S, 10S | 4/8 |
| WB_UC1.25_02 | P2 | 2Đ | 5/8 |
| WB_UC1.25_04 | P3 | 5Đ | 6/8 |
| WB_UC1.25_05 | P4 | 7Đ | 7/8 |
| WB_UC1.25_06 | P5 | 10Đ | 8/8 |

*Cách sinh ca kiểm thử cho C2:* mỗi đường cơ sở cho một ca. Đường cơ sở sau được tạo từ P1 bằng cách **lật đúng một điểm quyết định**, nên đầu vào cũng chỉ đổi đúng phần dữ liệu quyết định nhánh đó; phần còn lại giữ như P1 (mỗi ca dùng một nhân sự riêng để dữ liệu các ca không ảnh hưởng nhau).

| Ca | Đường cơ sở | Nhánh cần phủ | Điều kiện đường đi | Đầu vào chọn (thay đổi so với P1) | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.25_01 | P1 | 2S, 5S, 7S, 10S | 2 S, 5 S, 7 S, 10 S | CB2026101 ("Chưa hợp đồng"), L1, `HĐ-2026-101`, `2026-10-10` – `2027-10-09` | Trả về hợp đồng mới `HĐ-2026-101` |
| WB_UC1.25_02 | P2 (lật 2) | 2Đ | 2 Đ | `employeeId` = UUID-0 (không tồn tại) | Lỗi "Không thể tạo hợp đồng mới" |
| WB_UC1.25_04 | P3 (lật 5) | 5Đ | 2 S, 5 Đ | `contractTypeId` = L2 (ngừng sử dụng) | Lỗi "Loại hợp đồng đã ngừng sử dụng" |
| WB_UC1.25_05 | P4 (lật 7) | 7Đ | 2 S, 5 S, 7 Đ | `effectiveTo` = `2026-01-01` (trước `effectiveFrom`) | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| WB_UC1.25_06 | P5 (lật 10) | 10Đ | 2 S, 5 S, 7 S, 10 Đ | `contractNo` = `HĐ-2026-101` đã tồn tại trong CSDL | Lỗi "Số hợp đồng đã tồn tại" |

⇒ Bộ ca tối thiểu cho C2: **{WB_UC1.25_01, 02, 04, 05, 06}**, **C2 = 8/8 = 100%**, cũng chính là 5 đường cơ sở.

**e) Độ đo C3 – bao phủ điều kiện con**

*CFG cho C3:* tách câu 2 thành **2a** `!employee` và **2b** `employee.contractStatus === "valid"`. Với `||`: 2a Đúng thì sang câu 3 luôn, không xét 2b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2a{"2a: !employee"}
    n2a -->|Đ| n3[3]
    n2a -->|S| n2b{"2b: status = valid"}
    n2b -->|Đ| n3
    n2b -->|S| n4[4]
    n4 --> n5{5}
    n5 -->|Đ| n6[6]
    n5 -->|S| n7{7}
    n7 -->|Đ| n8[8]
    n7 -->|S| n9[9]
    n9 --> n10{10}
    n10 -->|Đ| n11[11]
    n10 -->|S| n1213["12,13"]
    n3 --> E(((end)))
    n6 --> E
    n8 --> E
    n11 --> E
    n1213 --> E
```

V(G) trên CFG C3 = 19 − 15 + 2 = **6**. Cần phủ 5 điều kiện con (2a, 2b, 5, 7, 10) × 2 = **10 giá trị**.

| Ca kiểm thử | Giá trị điều kiện con | Lũy kế |
| :--- | :--- | :---: |
| WB_UC1.25_01 | 2a=S, 2b=S, 5=S, 7=S, 10=S | 5/10 |
| WB_UC1.25_02 | 2a=Đ | 6/10 |
| WB_UC1.25_03 | 2a=S, 2b=Đ | 7/10 |
| WB_UC1.25_04 | 5=Đ | 8/10 |
| WB_UC1.25_05 | 7=Đ | 9/10 |
| WB_UC1.25_06 | 10=Đ | 10/10 |

*Cách sinh ca kiểm thử cho C3:* liệt kê các giá trị Đ/S mà mỗi điều kiện con còn thiếu, rồi chọn đầu vào làm điều kiện con đó nhận giá trị cần thiếu. Vì `||` đánh giá tắt, muốn 2b được xét thì 2a phải Sai (nhân sự **có tồn tại**); vì vậy không thể dùng lại WB_UC1.25_02 cho 2b = Đ mà phải thêm ca WB_UC1.25_03 với nhân sự tồn tại nhưng đang có hợp đồng còn hiệu lực.

| Ca | Điều kiện con cần phủ | Điều kiện đầu vào phải thỏa | Đầu vào chọn | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- |
| WB_UC1.25_01 | 2a=S, 2b=S, 5=S, 7=S, 10=S | Nhân sự tồn tại; `contractStatus ≠ "valid"`; loại HĐ đang dùng; `effectiveTo` > `effectiveFrom`; số HĐ chưa có | Như C1 | Trả về hợp đồng mới `HĐ-2026-101` |
| WB_UC1.25_02 | 2a=Đ | `findEmployee(employeeId)` trả về rỗng | `employeeId` = UUID-0 | Lỗi "Không thể tạo hợp đồng mới" |
| WB_UC1.25_03 | 2a=S, 2b=Đ | Nhân sự tồn tại nhưng `contractStatus = "valid"` | `employeeId` = CB2026105 (có `HĐ-2025-105` đang `valid`); `contractNo` = `HĐ-2026-105`, hiệu lực `2026-11-09` – `2027-11-08` | Lỗi "Không thể tạo hợp đồng mới" |
| WB_UC1.25_04 | 5=Đ | 2a, 2b Sai; `findActiveContractType()` trả về rỗng | CB2026114; `contractTypeId` = L2 | Lỗi "Loại hợp đồng đã ngừng sử dụng" |
| WB_UC1.25_05 | 7=Đ | 2a, 2b, 5 Sai; `effectiveTo` ≤ `effectiveFrom` | CB2026115; `effectiveTo` = `2026-01-01` | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| WB_UC1.25_06 | 10=Đ | 2a, 2b, 5, 7 Sai; `findContractByNo()` trả về hợp đồng đã có | CB2026113; `contractNo` = `HĐ-2026-101` (đã có) | Lỗi "Số hợp đồng đã tồn tại" |

⇒ Bộ ca tối thiểu cho C3: **{WB_UC1.25_01 … 06}**, **C3 = 10/10 = 100%**.

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.25_01** | P1 | `employeeId` = CB2026101; data = `{ contractTypeId: L1, contractNo: "HĐ-2026-101", effectiveFrom: "2026-10-10", effectiveTo: "2027-10-09" }`<br>Tiền đề: CB2026101 "Chưa hợp đồng", chưa có số `HĐ-2026-101` | Tạo thành công, trả về hợp đồng mới `HĐ-2026-101` | Đúng như mong đợi | Đạt |
| **WB_UC1.25_02** | P2 (2a Đ) | `employeeId` = UUID-0; data như ca 01 (`contractNo: "HĐ-2026-104"`) | Lỗi "Không thể tạo hợp đồng mới" | Đúng như mong đợi | Đạt |
| **WB_UC1.25_03** | P2 (2b Đ) | `employeeId` = CB2026105; data = `{ contractTypeId: L1, contractNo: "HĐ-2026-105", effectiveFrom: "2026-11-09", effectiveTo: "2027-11-08" }`<br>Tiền đề: CB2026105 "Còn hiệu lực" (có `HĐ-2025-105` đang `valid`) | Lỗi "Không thể tạo hợp đồng mới" | Đúng như mong đợi | Đạt |
| **WB_UC1.25_04** | P3 | `employeeId` = CB2026114; data như ca 01 nhưng `contractTypeId: L2` ("Hợp đồng ngắn hạn" – Ngừng sử dụng), `contractNo: "HĐ-2026-110"` | Lỗi "Loại hợp đồng đã ngừng sử dụng" | Đúng như mong đợi | Đạt |
| **WB_UC1.25_05** | P4 | `employeeId` = CB2026115; data như ca 01 nhưng `contractNo: "HĐ-2026-103"`, `effectiveTo: "2026-01-01"` (trước ngày hiệu lực `2026-10-10`) | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | Đúng như mong đợi | Đạt |
| **WB_UC1.25_06** | P5 | `employeeId` = CB2026113; data như ca 01 (`contractNo: "HĐ-2026-101"`)<br>Tiền đề: `HĐ-2026-101` đã tồn tại (của CB2026101) | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi | Đạt |

**g) Độ bao phủ**

| Độ đo | Thành phần cần phủ | Bộ ca tối thiểu | Kết quả |
| :--- | :--- | :--- | :---: |
| C1 | 13 câu lệnh | WB_UC1.25_01, 02, 04, 05, 06 | 13/13 = **100%** |
| C2 | 4 điểm quyết định × 2 = 8 nhánh | WB_UC1.25_01, 02, 04, 05, 06 | 8/8 = **100%** |
| C3 | 5 điều kiện con × 2 = 10 giá trị | WB_UC1.25_01 … 06 | 10/10 = **100%** |

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.27: CHỈNH SỬA HỢP ĐỒNG LAO ĐỘNG CHƯA CÓ HIỆU LỰC

*Đơn vị kiểm thử:* hàm `updateContract(contractId, data)` – sửa hợp đồng chưa có hiệu lực, được gọi bởi `PUT /api/employees/:id/contracts/:contractId`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function updateContract(contractId, data) {
  const today = db.today();                                            // 1
  const contract = await db.findContract(contractId);                  // 2
  if (!contract)                                                       // 3
    throw new Error("Không tìm thấy hợp đồng");                        // 4
  if (contract.status !== "not_effective" || contract.effectiveFrom <= today) // 5
    throw new Error("Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.");  // 6
  if (data.effectiveFrom <= today)                                     // 7
    throw new Error("Ngày hiệu lực phải sau ngày hiện tại");           // 8
  const duplicate = await db.findOtherContractByNo(data.contractNo, contractId); // 9
  if (duplicate)                                                       // 10
    throw new Error("Số hợp đồng đã tồn tại");                         // 11
  const updated = await db.updateContract(contractId, data);           // 12
  return updated;                                                      // 13
}
```

*Ghi chú:* `db.findOtherContractByNo(no, id)` tìm hợp đồng **khác** hợp đồng đang sửa có cùng số, nên giữ nguyên số cũ không bị báo trùng.

**b) Phân tích mã nguồn và lựa chọn phương pháp**

| Đặc điểm trong mã nguồn | Vị trí | Phương pháp / độ đo áp dụng |
| :--- | :--- | :--- |
| 13 câu lệnh, có 4 lệnh `throw` (câu 4, 6, 8, 11) và 1 lệnh `return` | Câu 1–13 | **C1**: mỗi câu lệnh chạy ít nhất một lần |
| 4 điểm quyết định `if` | Câu 3, 5, 7, 10 | **C2**: phủ cả hai nhánh của mỗi điểm; V(G) = 5 |
| Câu 5 là điều kiện phức hợp `\|\|` | Câu 5 | **C3**: tách thành 2 điều kiện con |
| Không có vòng lặp | – | Không cần kiểm thử vòng lặp |

**c) Độ đo C1 – bao phủ câu lệnh**

*CFG cho C1:* câu 1, 2 tuần tự nên gộp một đỉnh; câu 12, 13 cũng gộp một đỉnh. Cần phủ **13 câu lệnh**.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n12["1,2"]
    n12 --> n3{3}
    n3 -->|Đ| n4[4]
    n3 -->|S| n5{5}
    n5 -->|Đ| n6[6]
    n5 -->|S| n7{7}
    n7 -->|Đ| n8[8]
    n7 -->|S| n9[9]
    n9 --> n10{10}
    n10 -->|Đ| n11[11]
    n10 -->|S| n1213["12,13"]
    n4 --> E(((end)))
    n6 --> E
    n8 --> E
    n11 --> E
    n1213 --> E
```

Danh sách cạnh: `start→1,2, 1,2→3, 3→4 (Đ), 3→5 (S), 4→end, 5→6 (Đ), 5→7 (S), 6→end, 7→8 (Đ), 7→9 (S), 8→end, 9→10, 10→11 (Đ), 10→12,13 (S), 11→end, 12,13→end`.

| Ca kiểm thử | Đường đi | Câu lệnh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.27_01 | 1, 2, 3, 5, 7, 9, 10, 12, 13 | 1, 2, 3, 5, 7, 9, 10, 12, 13 | 9/13 |
| WB_UC1.27_02 | 1, 2, 3, 4 | 4 | 10/13 |
| WB_UC1.27_03 | 1, 2, 3, 5, 6 | 6 | 11/13 |
| WB_UC1.27_05 | 1, 2, 3, 5, 7, 8 | 8 | 12/13 |
| WB_UC1.27_06 | 1, 2, 3, 5, 7, 9, 10, 11 | 11 | 13/13 |

*Cách sinh ca kiểm thử cho C1:* (1) chọn một đường đi qua nhiều câu lệnh **chưa phủ** nhất; (2) viết **điều kiện đường đi** – giá trị mà mỗi điểm quyết định trên đường phải nhận (so sánh với hôm nay `today` = `2026-10-09`); (3) giải điều kiện đó ra **đầu vào** (tham số `contractId`, `data` và hợp đồng có sẵn trong CSDL); (4) chạy tay theo mã để có **đầu ra mong đợi**. Mỗi lệnh `throw` cần một ca riêng.

| Ca | Đường đi | Câu lệnh cần phủ | Điều kiện đường đi | Đầu vào chọn | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.27_01 | 1, 2, 3, 5, 7, 9, 10, 12, 13 | 1, 2, 3, 5, 7, 9, 10, 12, 13 | 3 S (tìm thấy HĐ); 5 S (HĐ `not_effective` và `effectiveFrom` > hôm nay); 7 S (ngày hiệu lực mới > hôm nay); 10 S (không có HĐ khác trùng số) | `contractId` = HĐ-2026-130 (`not_effective`, từ `2026-10-19`); `contractNo` = `HĐ-2026-130A`, hiệu lực mới `2026-10-20` – `2028-10-19` | Câu 13: trả về hợp đồng đã sửa |
| WB_UC1.27_02 | 1, 2, 3, 4 | 4 (lệnh `throw` thứ nhất) | 3 Đ (không tìm thấy HĐ) | `contractId` = UUID-0 | Câu 4: lỗi "Không tìm thấy hợp đồng" |
| WB_UC1.27_03 | 1, 2, 3, 5, 6 | 6 (lệnh `throw` thứ hai) | 3 S; 5 Đ (HĐ đang `valid`) | `contractId` = HĐ-2025-131 (`valid`) | Câu 6: lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." |
| WB_UC1.27_05 | 1, 2, 3, 5, 7, 8 | 8 (lệnh `throw` thứ ba) | 3 S; 5 S; 7 Đ (ngày hiệu lực mới ≤ hôm nay) | `contractId` = HĐ-2026-130; `effectiveFrom` mới = `2026-10-09` (= hôm nay) | Câu 8: lỗi "Ngày hiệu lực phải sau ngày hiện tại" |
| WB_UC1.27_06 | 1, 2, 3, 5, 7, 9, 10, 11 | 11 (lệnh `throw` thứ tư) | 3 S; 5 S; 7 S; 10 Đ (số mới trùng HĐ khác) | `contractId` = HĐ-2026-130; `contractNo` = `HĐ-2026-101` (của CB2026101), `effectiveFrom` = `2026-10-20` | Câu 11: lỗi "Số hợp đồng đã tồn tại" |

⇒ Bộ ca tối thiểu cho C1: **{WB_UC1.27_01, 02, 03, 05, 06}**, **C1 = 13/13 = 100%** (4 lệnh `throw` cần 4 ca riêng, cộng 1 ca thành công).

**d) Độ đo C2 – bao phủ điểm quyết định**

*CFG cho C2:* giống CFG C1, cần phủ **8 nhánh** Đ/S của 4 điểm quyết định.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n12["1,2"]
    n12 --> n3{3}
    n3 -->|"Đ: không tìm thấy HĐ"| n4[4]
    n3 -->|"S: tìm thấy HĐ"| n5{5}
    n5 -->|"Đ: HĐ không còn ở trạng thái chưa hiệu lực"| n6[6]
    n5 -->|"S: HĐ chưa có hiệu lực"| n7{7}
    n7 -->|"Đ: ngày hiệu lực mới ≤ hôm nay"| n8[8]
    n7 -->|"S: ngày hiệu lực mới > hôm nay"| n9[9]
    n9 --> n10{10}
    n10 -->|"Đ: trùng số HĐ khác"| n11[11]
    n10 -->|"S: số HĐ hợp lệ"| n1213["12,13"]
    n4 --> E(((end)))
    n6 --> E
    n8 --> E
    n11 --> E
    n1213 --> E
```

*Tập đường cơ sở:* V(G) = E − N + 2 = 16 − 13 + 2 = **5** (= 4 điểm quyết định + 1).

1. **P1:** 1, 2, 3, 5, 7, 9, 10, 12, 13 *(gốc: sửa hợp đồng thành công)*
2. **P2:** 1, 2, 3, 4 *(lật 3)*
3. **P3:** 1, 2, 3, 5, 6 *(lật 5)*
4. **P4:** 1, 2, 3, 5, 7, 8 *(lật 7)*
5. **P5:** 1, 2, 3, 5, 7, 9, 10, 11 *(lật 10)*

| Ca kiểm thử | Đường đi | Nhánh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.27_01 | P1 | 3S, 5S, 7S, 10S | 4/8 |
| WB_UC1.27_02 | P2 | 3Đ | 5/8 |
| WB_UC1.27_03 | P3 | 5Đ | 6/8 |
| WB_UC1.27_05 | P4 | 7Đ | 7/8 |
| WB_UC1.27_06 | P5 | 10Đ | 8/8 |

*Cách sinh ca kiểm thử cho C2:* mỗi đường cơ sở cho một ca. Đường cơ sở sau được tạo từ P1 bằng cách **lật đúng một điểm quyết định**, nên đầu vào cũng chỉ đổi đúng phần dữ liệu quyết định nhánh đó; phần còn lại giữ như P1.

| Ca | Đường cơ sở | Nhánh cần phủ | Điều kiện đường đi | Đầu vào chọn (thay đổi so với P1) | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.27_01 | P1 | 3S, 5S, 7S, 10S | 3 S, 5 S, 7 S, 10 S | HĐ-2026-130 (`not_effective`, từ `2026-10-19`); số `HĐ-2026-130A`, hiệu lực mới `2026-10-20` – `2028-10-19` | Trả về hợp đồng đã sửa, vẫn `not_effective` |
| WB_UC1.27_02 | P2 (lật 3) | 3Đ | 3 Đ | `contractId` = UUID-0 | Lỗi "Không tìm thấy hợp đồng" |
| WB_UC1.27_03 | P3 (lật 5) | 5Đ | 3 S, 5 Đ | `contractId` = HĐ-2025-131 (đang `valid`) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." |
| WB_UC1.27_05 | P4 (lật 7) | 7Đ | 3 S, 5 S, 7 Đ | `effectiveFrom` mới = `2026-10-09` (= hôm nay) | Lỗi "Ngày hiệu lực phải sau ngày hiện tại" |
| WB_UC1.27_06 | P5 (lật 10) | 10Đ | 3 S, 5 S, 7 S, 10 Đ | `contractNo` = `HĐ-2026-101` (đã thuộc hợp đồng khác) | Lỗi "Số hợp đồng đã tồn tại" |

⇒ Bộ ca tối thiểu cho C2: **{WB_UC1.27_01, 02, 03, 05, 06}**, **C2 = 8/8 = 100%**, cũng chính là 5 đường cơ sở.

**e) Độ đo C3 – bao phủ điều kiện con**

*CFG cho C3:* tách câu 5 thành **5a** `contract.status !== "not_effective"` và **5b** `contract.effectiveFrom <= today`. Với `||`: 5a Đúng thì sang câu 6 luôn, không xét 5b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n12["1,2"]
    n12 --> n3{3}
    n3 -->|Đ| n4[4]
    n3 -->|S| n5a{"5a: status ≠ not_effective"}
    n5a -->|Đ| n6[6]
    n5a -->|S| n5b{"5b: effectiveFrom ≤ today"}
    n5b -->|Đ| n6
    n5b -->|S| n7{7}
    n7 -->|Đ| n8[8]
    n7 -->|S| n9[9]
    n9 --> n10{10}
    n10 -->|Đ| n11[11]
    n10 -->|S| n1213["12,13"]
    n4 --> E(((end)))
    n6 --> E
    n8 --> E
    n11 --> E
    n1213 --> E
```

V(G) trên CFG C3 = 18 − 14 + 2 = **6**. Cần phủ 5 điều kiện con (3, 5a, 5b, 7, 10) × 2 = **10 giá trị**.

| Ca kiểm thử | Giá trị điều kiện con | Lũy kế |
| :--- | :--- | :---: |
| WB_UC1.27_01 | 3=S, 5a=S, 5b=S, 7=S, 10=S | 5/10 |
| WB_UC1.27_02 | 3=Đ | 6/10 |
| WB_UC1.27_03 | 5a=Đ | 7/10 |
| WB_UC1.27_04 | 5a=S, 5b=Đ | 8/10 |
| WB_UC1.27_05 | 7=Đ | 9/10 |
| WB_UC1.27_06 | 10=Đ | 10/10 |

*Cách sinh ca kiểm thử cho C3:* liệt kê các giá trị Đ/S mà mỗi điều kiện con còn thiếu, rồi chọn đầu vào làm điều kiện con đó nhận giá trị cần thiếu. Vì `||` đánh giá tắt, muốn 5b được xét thì 5a phải Sai (hợp đồng **vẫn** `not_effective`); vì vậy WB_UC1.27_03 (5a Đ) không phủ được 5b = Đ mà phải thêm ca WB_UC1.27_04: hợp đồng vẫn `not_effective` nhưng ngày hiệu lực đã đến (chọn đúng biên `effectiveFrom` = hôm nay để kiểm phép so sánh `<=`).

| Ca | Điều kiện con cần phủ | Điều kiện đầu vào phải thỏa | Đầu vào chọn | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- |
| WB_UC1.27_01 | 3=S, 5a=S, 5b=S, 7=S, 10=S | HĐ tồn tại; `status = "not_effective"`; `effectiveFrom` > hôm nay; ngày hiệu lực mới > hôm nay; không HĐ khác trùng số | Như C1 | Trả về hợp đồng đã sửa |
| WB_UC1.27_02 | 3=Đ | `findContract(contractId)` trả về rỗng | `contractId` = UUID-0 | Lỗi "Không tìm thấy hợp đồng" |
| WB_UC1.27_03 | 5a=Đ | HĐ tồn tại, `status ≠ "not_effective"` | `contractId` = HĐ-2025-131 (`valid`) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." |
| WB_UC1.27_04 | 5a=S, 5b=Đ | HĐ `not_effective` nhưng `effectiveFrom` ≤ hôm nay | `contractId` = HĐ-2026-134 (`not_effective`, từ `2026-10-09`) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." |
| WB_UC1.27_05 | 7=Đ | 3, 5a, 5b Sai; ngày hiệu lực mới ≤ hôm nay | HĐ-2026-130; `effectiveFrom` mới = `2026-10-09` | Lỗi "Ngày hiệu lực phải sau ngày hiện tại" |
| WB_UC1.27_06 | 10=Đ | 3, 5a, 5b, 7 Sai; `findOtherContractByNo()` trả về HĐ khác | HĐ-2026-130; `contractNo` = `HĐ-2026-101` | Lỗi "Số hợp đồng đã tồn tại" |

⇒ Bộ ca tối thiểu cho C3: **{WB_UC1.27_01 … 06}**, **C3 = 10/10 = 100%**.

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.27_01** | P1 | `contractId` = HĐ-2026-130; data = `{ contractNo: "HĐ-2026-130A", effectiveFrom: "2026-10-20", effectiveTo: "2028-10-19" }`<br>Tiền đề: `HĐ-2026-130` của CB2026130 đang `not_effective`, hiệu lực từ `2026-10-19` | Sửa thành công, trả về hợp đồng số `HĐ-2026-130A`, hiệu lực `2026-10-20` – `2028-10-19`, vẫn `not_effective` | Đúng như mong đợi | Đạt |
| **WB_UC1.27_02** | P2 | `contractId` = UUID-0; data như ca 01 | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi | Đạt |
| **WB_UC1.27_03** | P3 (5a Đ) | `contractId` = HĐ-2025-131; data = `{ contractNo: "HĐ-2025-131", effectiveFrom: "2026-10-20", effectiveTo: "2028-10-19" }`<br>Tiền đề: `HĐ-2025-131` đang `valid` | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | Đúng như mong đợi | Đạt |
| **WB_UC1.27_04** | P3 (5b Đ) | `contractId` = HĐ-2026-134; data = `{ contractNo: "HĐ-2026-134", effectiveFrom: "2026-10-20", effectiveTo: "2027-10-19" }`<br>Tiền đề: `HĐ-2026-134` vẫn `not_effective` nhưng hiệu lực từ `2026-10-09` (= hôm nay) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | Đúng như mong đợi | Đạt |
| **WB_UC1.27_05** | P4 | `contractId` = HĐ-2026-130; data = `{ contractNo: "HĐ-2026-130", effectiveFrom: "2026-10-09", effectiveTo: "2028-10-08" }` (ngày hiệu lực mới = hôm nay) | Lỗi "Ngày hiệu lực phải sau ngày hiện tại" | Đúng như mong đợi | Đạt |
| **WB_UC1.27_06** | P5 | `contractId` = HĐ-2026-130; data như ca 01 nhưng `contractNo: "HĐ-2026-101"`<br>Tiền đề: `HĐ-2026-101` đã tồn tại (của CB2026101) | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi | Đạt |

**g) Độ bao phủ**

| Độ đo | Thành phần cần phủ | Bộ ca tối thiểu | Kết quả |
| :--- | :--- | :--- | :---: |
| C1 | 13 câu lệnh | WB_UC1.27_01, 02, 03, 05, 06 | 13/13 = **100%** |
| C2 | 4 điểm quyết định × 2 = 8 nhánh | WB_UC1.27_01, 02, 03, 05, 06 | 8/8 = **100%** |
| C3 | 5 điều kiện con × 2 = 10 giá trị | WB_UC1.27_01 … 06 | 10/10 = **100%** |

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.28: CHẤM DỨT HỢP ĐỒNG LAO ĐỘNG TRƯỚC HẠN

*Đơn vị kiểm thử:* hàm `terminateContract(contractId, data)` – chấm dứt hợp đồng đang còn hiệu lực trước hạn, được gọi bởi `POST /api/employees/:id/contracts/:contractId/terminate`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function terminateContract(contractId, data) {
  if (!data.reason)                                                    // 1
    throw new Error("Lý do chấm dứt không được để trống");             // 2
  const contract = await db.findContract(contractId);                  // 3
  if (!contract)                                                       // 4
    throw new Error("Không tìm thấy hợp đồng");                        // 5
  if (contract.status !== "valid")                                     // 6
    throw new Error("Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"); // 7
  if (data.terminatedOn < contract.effectiveFrom || data.terminatedOn >= contract.effectiveTo) // 8
    throw new Error("Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"); // 9
  await db.updateContract(contractId, { status: "expired", terminatedOn: data.terminatedOn, reason: data.reason }); // 10
  const remaining = await db.countValidContracts(contract.employeeId); // 11
  return { noValidContractLeft: remaining === 0 };                     // 12
}
```

**b) Phân tích mã nguồn và lựa chọn phương pháp**

| Đặc điểm trong mã nguồn | Vị trí | Phương pháp / độ đo áp dụng |
| :--- | :--- | :--- |
| 12 câu lệnh, có 4 lệnh `throw` (câu 2, 5, 7, 9) và 1 lệnh `return` | Câu 1–12 | **C1**: mỗi câu lệnh chạy ít nhất một lần |
| 4 điểm quyết định `if` | Câu 1, 4, 6, 8 | **C2**: phủ cả hai nhánh của mỗi điểm; V(G) = 5 |
| Câu 8 là điều kiện phức hợp `\|\|` | Câu 8 | **C3**: tách thành 2 điều kiện con |
| `remaining === 0` ở câu 12 chỉ tính giá trị trả về, không rẽ nhánh | Câu 12 | Không là điểm quyết định; vẫn kiểm cả `true` (WB_UC1.28_01) và `false` (WB_UC1.28_07) |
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
    n6 -->|S| n8{8}
    n8 -->|Đ| n9[9]
    n8 -->|S| n1012["10,11,12"]
    n2 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n1012 --> E
```

Danh sách cạnh: `start→1, 1→2 (Đ), 1→3 (S), 2→end, 3→4, 4→5 (Đ), 4→6 (S), 5→end, 6→7 (Đ), 6→8 (S), 7→end, 8→9 (Đ), 8→10,11,12 (S), 9→end, 10,11,12→end`.

| Ca kiểm thử | Đường đi | Câu lệnh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.28_01 | 1, 3, 4, 6, 8, 10, 11, 12 | 1, 3, 4, 6, 8, 10, 11, 12 | 8/12 |
| WB_UC1.28_02 | 1, 2 | 2 | 9/12 |
| WB_UC1.28_03 | 1, 3, 4, 5 | 5 | 10/12 |
| WB_UC1.28_04 | 1, 3, 4, 6, 7 | 7 | 11/12 |
| WB_UC1.28_05 | 1, 3, 4, 6, 8, 9 | 9 | 12/12 |

*Cách sinh ca kiểm thử cho C1:* (1) chọn một đường đi qua nhiều câu lệnh **chưa phủ** nhất; (2) viết **điều kiện đường đi** – giá trị mà mỗi điểm quyết định trên đường phải nhận; (3) giải điều kiện đó ra **đầu vào** (tham số `contractId`, `data` và hợp đồng có sẵn trong CSDL); (4) chạy tay theo mã để có **đầu ra mong đợi** (giá trị `return` ở câu 12 hoặc thông báo `throw`). Mỗi lệnh `throw` cần một ca riêng.

| Ca | Đường đi | Câu lệnh cần phủ | Điều kiện đường đi | Đầu vào chọn | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.28_01 | 1, 3, 4, 6, 8, 10, 11, 12 | 1, 3, 4, 6, 8, 10, 11, 12 | 1 S (có lý do); 4 S (tìm thấy HĐ); 6 S (HĐ `valid`); 8 S (`effectiveFrom` ≤ `terminatedOn` < `effectiveTo`) | `contractId` = HĐ-2025-120 (`valid`, `2025-10-01` – `2027-09-30`, HĐ duy nhất của CB2026120); `terminatedOn` = `2026-10-09`, `reason` = "Nhân sự xin nghỉ việc theo nguyện vọng" | Câu 10: HĐ chuyển `expired`; câu 12: trả về `{ noValidContractLeft: true }` (câu 11 đếm được 0) |
| WB_UC1.28_02 | 1, 2 | 2 (lệnh `throw` thứ nhất) | 1 Đ (lý do rỗng) | `reason` = `""` | Câu 2: lỗi "Lý do chấm dứt không được để trống" |
| WB_UC1.28_03 | 1, 3, 4, 5 | 5 (lệnh `throw` thứ hai) | 1 S; 4 Đ (không tìm thấy HĐ) | `contractId` = UUID-0; có lý do | Câu 5: lỗi "Không tìm thấy hợp đồng" |
| WB_UC1.28_04 | 1, 3, 4, 6, 7 | 7 (lệnh `throw` thứ ba) | 1 S; 4 S; 6 Đ (HĐ không ở trạng thái `valid`) | `contractId` = HĐ-2026-123 (`not_effective`); `terminatedOn` = `2026-10-20` | Câu 7: lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" |
| WB_UC1.28_05 | 1, 3, 4, 6, 8, 9 | 9 (lệnh `throw` thứ tư) | 1 S; 4 S; 6 S; 8 Đ (`terminatedOn` < `effectiveFrom`) | `contractId` = HĐ-2025-120; `terminatedOn` = `2025-09-30` | Câu 9: lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" |

⇒ Bộ ca tối thiểu cho C1: **{WB_UC1.28_01, 02, 03, 04, 05}**, **C1 = 12/12 = 100%** (4 lệnh `throw` cần 4 ca riêng, cộng 1 ca thành công).

**d) Độ đo C2 – bao phủ điểm quyết định**

*CFG cho C2:* giống CFG C1, cần phủ **8 nhánh** Đ/S của 4 điểm quyết định.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: thiếu lý do"| n2[2]
    n1 -->|"S: có lý do"| n3[3]
    n3 --> n4{4}
    n4 -->|"Đ: không tìm thấy HĐ"| n5[5]
    n4 -->|"S: tìm thấy HĐ"| n6{6}
    n6 -->|"Đ: HĐ không còn hiệu lực"| n7[7]
    n6 -->|"S: HĐ còn hiệu lực"| n8{8}
    n8 -->|"Đ: ngày chấm dứt ngoài thời hạn"| n9[9]
    n8 -->|"S: ngày chấm dứt hợp lệ"| n1012["10,11,12"]
    n2 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n1012 --> E
```

*Tập đường cơ sở:* V(G) = E − N + 2 = 15 − 12 + 2 = **5** (= 4 điểm quyết định + 1).

1. **P1:** 1, 3, 4, 6, 8, 10, 11, 12 *(gốc: chấm dứt thành công)*
2. **P2:** 1, 2 *(lật 1)*
3. **P3:** 1, 3, 4, 5 *(lật 4)*
4. **P4:** 1, 3, 4, 6, 7 *(lật 6)*
5. **P5:** 1, 3, 4, 6, 8, 9 *(lật 8)*

| Ca kiểm thử | Đường đi | Nhánh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.28_01 | P1 | 1S, 4S, 6S, 8S | 4/8 |
| WB_UC1.28_02 | P2 | 1Đ | 5/8 |
| WB_UC1.28_03 | P3 | 4Đ | 6/8 |
| WB_UC1.28_04 | P4 | 6Đ | 7/8 |
| WB_UC1.28_05 | P5 | 8Đ | 8/8 |

*Cách sinh ca kiểm thử cho C2:* mỗi đường cơ sở cho một ca. Đường cơ sở sau được tạo từ P1 bằng cách **lật đúng một điểm quyết định**, nên đầu vào cũng chỉ đổi đúng phần dữ liệu quyết định nhánh đó; phần còn lại giữ như P1.

| Ca | Đường cơ sở | Nhánh cần phủ | Điều kiện đường đi | Đầu vào chọn (thay đổi so với P1) | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.28_01 | P1 | 1S, 4S, 6S, 8S | 1 S, 4 S, 6 S, 8 S | HĐ-2025-120 (`valid`, `2025-10-01` – `2027-09-30`); `terminatedOn` = `2026-10-09`; có lý do | `{ noValidContractLeft: true }`; HĐ chuyển `expired` |
| WB_UC1.28_02 | P2 (lật 1) | 1Đ | 1 Đ | `reason` = `""` | Lỗi "Lý do chấm dứt không được để trống" |
| WB_UC1.28_03 | P3 (lật 4) | 4Đ | 1 S, 4 Đ | `contractId` = UUID-0 | Lỗi "Không tìm thấy hợp đồng" |
| WB_UC1.28_04 | P4 (lật 6) | 6Đ | 1 S, 4 S, 6 Đ | `contractId` = HĐ-2026-123 (`not_effective`), `terminatedOn` = `2026-10-20` | Lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" |
| WB_UC1.28_05 | P5 (lật 8) | 8Đ | 1 S, 4 S, 6 S, 8 Đ | `terminatedOn` = `2025-09-30` (trước ngày hiệu lực) | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" |

⇒ Bộ ca tối thiểu cho C2: **{WB_UC1.28_01, 02, 03, 04, 05}**, **C2 = 8/8 = 100%**, cũng chính là 5 đường cơ sở.

**e) Độ đo C3 – bao phủ điều kiện con**

*CFG cho C3:* tách câu 8 thành **8a** `data.terminatedOn < contract.effectiveFrom` và **8b** `data.terminatedOn >= contract.effectiveTo`. Với `||`: 8a Đúng thì sang câu 9 luôn, không xét 8b.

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
    n6 -->|S| n8a{"8a: terminatedOn < effectiveFrom"}
    n8a -->|Đ| n9[9]
    n8a -->|S| n8b{"8b: terminatedOn ≥ effectiveTo"}
    n8b -->|Đ| n9
    n8b -->|S| n1012["10,11,12"]
    n2 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n1012 --> E
```

V(G) trên CFG C3 = 17 − 13 + 2 = **6**. Cần phủ 5 điều kiện con (1, 4, 6, 8a, 8b) × 2 = **10 giá trị**.

| Ca kiểm thử | Giá trị điều kiện con | Lũy kế |
| :--- | :--- | :---: |
| WB_UC1.28_01 | 1=S, 4=S, 6=S, 8a=S, 8b=S | 5/10 |
| WB_UC1.28_02 | 1=Đ | 6/10 |
| WB_UC1.28_03 | 4=Đ | 7/10 |
| WB_UC1.28_04 | 6=Đ | 8/10 |
| WB_UC1.28_05 | 8a=Đ | 9/10 |
| WB_UC1.28_06 | 8a=S, 8b=Đ | 10/10 |

*Cách sinh ca kiểm thử cho C3:* liệt kê các giá trị Đ/S mà mỗi điều kiện con còn thiếu, rồi chọn đầu vào làm điều kiện con đó nhận giá trị cần thiếu. Vì `||` đánh giá tắt, muốn 8b được xét thì 8a phải Sai (ngày chấm dứt **không** trước ngày hiệu lực); vì vậy WB_UC1.28_05 (8a Đ) không phủ được 8b = Đ mà phải thêm ca WB_UC1.28_06 với ngày chấm dứt sau ngày hiệu lực nhưng đúng bằng ngày hết hạn (giá trị biên của phép so sánh `>=`).

| Ca | Điều kiện con cần phủ | Điều kiện đầu vào phải thỏa | Đầu vào chọn | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- |
| WB_UC1.28_01 | 1=S, 4=S, 6=S, 8a=S, 8b=S | Có lý do; HĐ tồn tại, `valid`; `effectiveFrom` ≤ `terminatedOn` < `effectiveTo` | Như C1 | `{ noValidContractLeft: true }` |
| WB_UC1.28_02 | 1=Đ | `data.reason` rỗng | `reason` = `""` | Lỗi "Lý do chấm dứt không được để trống" |
| WB_UC1.28_03 | 4=Đ | `findContract(contractId)` trả về rỗng | `contractId` = UUID-0 | Lỗi "Không tìm thấy hợp đồng" |
| WB_UC1.28_04 | 6=Đ | HĐ tồn tại, `status ≠ "valid"` | HĐ-2026-123 (`not_effective`) | Lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" |
| WB_UC1.28_05 | 8a=Đ | HĐ `valid`; `terminatedOn` < `effectiveFrom` | HĐ-2025-120; `terminatedOn` = `2025-09-30` (< `2025-10-01`) | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" |
| WB_UC1.28_06 | 8a=S, 8b=Đ | `terminatedOn` ≥ `effectiveFrom` và `terminatedOn` ≥ `effectiveTo` | HĐ-2025-120; `terminatedOn` = `2027-09-30` (= ngày hết hạn) | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" |

⇒ Bộ ca tối thiểu cho C3: **{WB_UC1.28_01 … 06}**, **C3 = 10/10 = 100%**. WB_UC1.28_07 đi lại P1, chỉ để kiểm giá trị trả về `noValidContractLeft = false`.

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.28_01** | P1 | `contractId` = HĐ-2025-120; data = `{ terminatedOn: "2026-10-09", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" }`<br>Tiền đề: CB2026120 chỉ có `HĐ-2025-120` (`valid`, `2025-10-01` – `2027-09-30`) | `{ noValidContractLeft: true }`; `HĐ-2025-120` chuyển `expired`, lưu ngày chấm dứt và lý do | Đúng như mong đợi | Đạt |
| **WB_UC1.28_02** | P2 | `contractId` = HĐ-2025-120; data = `{ terminatedOn: "2026-10-09", reason: "" }` | Lỗi "Lý do chấm dứt không được để trống" | Đúng như mong đợi | Đạt |
| **WB_UC1.28_03** | P3 | `contractId` = UUID-0; data = `{ terminatedOn: "2026-10-09", reason: "Chấm dứt theo thỏa thuận" }` | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi | Đạt |
| **WB_UC1.28_04** | P4 | `contractId` = HĐ-2026-123; data = `{ terminatedOn: "2026-10-20", reason: "Chấm dứt theo thỏa thuận" }`<br>Tiền đề: `HĐ-2026-123` của CB2026122 đang `not_effective` | Lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" | Đúng như mong đợi | Đạt |
| **WB_UC1.28_05** | P5 (8a Đ) | `contractId` = HĐ-2025-120; data = `{ terminatedOn: "2025-09-30", reason: "Chấm dứt theo thỏa thuận" }` (trước ngày hiệu lực `2025-10-01`) | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Đúng như mong đợi | Đạt |
| **WB_UC1.28_06** | P5 (8b Đ) | `contractId` = HĐ-2025-120; data = `{ terminatedOn: "2027-09-30", reason: "Chấm dứt theo thỏa thuận" }` (= ngày hết hạn) | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Đúng như mong đợi | Đạt |
| **WB_UC1.28_07** | P1 | `contractId` = HĐ-2025-121; data = `{ terminatedOn: "2026-10-09", reason: "Chấm dứt theo thỏa thuận" }`<br>Tiền đề: CB2026121 có 2 hợp đồng `valid`: `HĐ-2025-121` và `HĐ-2026-122` | `{ noValidContractLeft: false }`; `HĐ-2025-121` chuyển `expired`, `HĐ-2026-122` vẫn `valid` | Đúng như mong đợi | Đạt |

**g) Độ bao phủ**

| Độ đo | Thành phần cần phủ | Bộ ca tối thiểu | Kết quả |
| :--- | :--- | :--- | :---: |
| C1 | 12 câu lệnh | WB_UC1.28_01, 02, 03, 04, 05 | 12/12 = **100%** |
| C2 | 4 điểm quyết định × 2 = 8 nhánh | WB_UC1.28_01, 02, 03, 04, 05 | 8/8 = **100%** |
| C3 | 5 điều kiện con × 2 = 10 giá trị | WB_UC1.28_01 … 06 | 10/10 = **100%** |

---

**Tổng hợp kiểm thử hộp trắng – Ngô Đức Nam Khánh (2351060452)**

| Use Case | Hàm | Số ca | C1 | C2 | C3 |
|---|---|---|---|---|---|
| 1.25 Thêm mới hợp đồng lao động | `createContract()` | 6 | 13/13 = 100% | 8/8 = 100% | 10/10 = 100% |
| 1.27 Chỉnh sửa hợp đồng lao động chưa có hiệu lực | `updateContract()` | 6 | 13/13 = 100% | 8/8 = 100% | 10/10 = 100% |
| 1.28 Chấm dứt hợp đồng lao động trước hạn | `terminateContract()` | 7 | 12/12 = 100% | 8/8 = 100% | 10/10 = 100% |
| **Tổng** | | **19** | | | |
