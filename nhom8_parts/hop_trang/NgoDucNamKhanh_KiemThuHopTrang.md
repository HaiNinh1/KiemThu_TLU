**Ngô Đức Nam Khánh – 2351060452**

**Phân hệ: Hợp đồng Lao động & Khen thưởng - Kỷ luật**

**Kiểm thử hộp trắng (White-box testing)**

*Quy ước:* `db.xxx()` là hàm truy vấn CSDL, mỗi lời gọi là 1 câu lệnh; các câu lệnh tuần tự liền nhau được gộp thành một đỉnh; mọi `throw` / `return` nối về đỉnh `end`. Số đỉnh N tính cả `start` và `end`. Hôm nay = `2026-10-09` (`db.today()`); ngày lưu dạng chuỗi `YYYY-MM-DD` nên so sánh trực tiếp được; `UUID-0` là mã không tồn tại.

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

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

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

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 4 lệnh `throw` (câu 3, 6, 8, 11) và lệnh `return` (câu 13) nằm trên 5 nhánh khác nhau, mỗi lệnh kết thúc hàm, nên cần 5 đường: một đường thành công đi nhánh Sai ở mọi điểm quyết định, và 4 đường dừng ở từng lệnh `throw`. Đầu vào chọn sao cho các điểm quyết định đứng trước nhận nhánh Sai, điểm ngay trước lệnh `throw` nhận nhánh Đúng; đầu ra mong đợi là giá trị trả về hoặc thông báo lỗi ở cuối đường.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.25_01 | 1, 2, 4, 5, 7, 9, 10, 12, 13 | `employeeId` = CB2026101 ("Chưa hợp đồng"); `contractTypeId` = L1, `contractNo` = "HĐ-2026-101" (chưa có), `effectiveFrom` = "2026-10-10", `effectiveTo` = "2027-10-09" | Trả về hợp đồng mới `HĐ-2026-101` | Đúng như mong đợi |
| WB_UC1.25_02 | 1, 2, 3 | `employeeId` = UUID-0; data như ca 01 (`contractNo` = "HĐ-2026-104") | Lỗi "Không thể tạo hợp đồng mới" | Đúng như mong đợi |
| WB_UC1.25_04 | 1, 2, 4, 5, 6 | `employeeId` = CB2026114 ("Chưa hợp đồng"); data như ca 01 nhưng `contractTypeId` = L2 (ngừng sử dụng), `contractNo` = "HĐ-2026-110" | Lỗi "Loại hợp đồng đã ngừng sử dụng" | Đúng như mong đợi |
| WB_UC1.25_05 | 1, 2, 4, 5, 7, 8 | `employeeId` = CB2026115; data như ca 01 nhưng `contractNo` = "HĐ-2026-103", `effectiveTo` = "2026-01-01" (trước ngày hiệu lực) | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | Đúng như mong đợi |
| WB_UC1.25_06 | 1, 2, 4, 5, 7, 9, 10, 11 | `employeeId` = CB2026113; data như ca 01 (`contractNo` = "HĐ-2026-101" đã có) | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi |

**Độ bao phủ C1 = 13/13 câu lệnh = 100%.**

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca 01 đi nhánh Sai ở cả 4 điểm quyết định; mỗi ca 02, 04, 05, 06 lật đúng một điểm quyết định sang nhánh Đúng (đổi đúng phần dữ liệu quyết định nhánh đó), các điểm đứng trước giữ nhánh Sai.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!employee \|\| employee.contractStatus === "valid"` | WB_UC1.25_02 | WB_UC1.25_01, 04, 05, 06 |
| 5 | `!type` | WB_UC1.25_04 | WB_UC1.25_01, 05, 06 |
| 7 | `data.effectiveTo <= data.effectiveFrom` | WB_UC1.25_05 | WB_UC1.25_01, 06 |
| 10 | `existing` | WB_UC1.25_06 | WB_UC1.25_01 |

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.25_01 | 1, 2, 4, 5, 7, 9, 10, 12, 13 | `employeeId` = CB2026101 ("Chưa hợp đồng"); L1, "HĐ-2026-101", "2026-10-10" – "2027-10-09" | Trả về hợp đồng mới `HĐ-2026-101` | Đúng như mong đợi |
| WB_UC1.25_02 | 1, 2, 3 | `employeeId` = UUID-0 | Lỗi "Không thể tạo hợp đồng mới" | Đúng như mong đợi |
| WB_UC1.25_04 | 1, 2, 4, 5, 6 | `employeeId` = CB2026114; `contractTypeId` = L2 (ngừng sử dụng) | Lỗi "Loại hợp đồng đã ngừng sử dụng" | Đúng như mong đợi |
| WB_UC1.25_05 | 1, 2, 4, 5, 7, 8 | `employeeId` = CB2026115; `effectiveTo` = "2026-01-01" (trước `effectiveFrom`) | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | Đúng như mong đợi |
| WB_UC1.25_06 | 1, 2, 4, 5, 7, 9, 10, 11 | `employeeId` = CB2026113; `contractNo` = "HĐ-2026-101" (đã có) | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 2 tách thành **2a** `!employee` và **2b** `employee.contractStatus === "valid"`; với `||`, 2a Đúng thì sang câu 3 luôn, không xét 2b.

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

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* ca 02 (nhân sự không tồn tại) cho 2a = Đ nhưng do đánh giá tắt của `||` nên 2b không được xét; muốn 2b = Đ thì nhân sự phải **tồn tại** và đang có hợp đồng `valid` → thêm ca 03. Các điều kiện đơn 5, 7, 10 đã được phủ Đ/S như ở C2.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2a | `!employee` | WB_UC1.25_02 | WB_UC1.25_01, 03, 04, 05, 06 |
| 2b | `employee.contractStatus === "valid"` | WB_UC1.25_03 | WB_UC1.25_01, 04, 05, 06 |
| 5 | `!type` | WB_UC1.25_04 | WB_UC1.25_01, 05, 06 |
| 7 | `data.effectiveTo <= data.effectiveFrom` | WB_UC1.25_05 | WB_UC1.25_01, 06 |
| 10 | `existing` | WB_UC1.25_06 | WB_UC1.25_01 |

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.25_01 | 1, 2a, 2b, 4, 5, 7, 9, 10, 12, 13 | `employeeId` = CB2026101 ("Chưa hợp đồng"); L1, "HĐ-2026-101", "2026-10-10" – "2027-10-09" | Trả về hợp đồng mới `HĐ-2026-101` | Đúng như mong đợi |
| WB_UC1.25_02 | 1, 2a, 3 | `employeeId` = UUID-0 | Lỗi "Không thể tạo hợp đồng mới" | Đúng như mong đợi |
| WB_UC1.25_03 | 1, 2a, 2b, 3 | `employeeId` = CB2026105 (có `HĐ-2025-105` đang `valid`); L1, `contractNo` = "HĐ-2026-105", "2026-11-09" – "2027-11-08" | Lỗi "Không thể tạo hợp đồng mới" | Đúng như mong đợi |
| WB_UC1.25_04 | 1, 2a, 2b, 4, 5, 6 | `employeeId` = CB2026114; `contractTypeId` = L2 (ngừng sử dụng) | Lỗi "Loại hợp đồng đã ngừng sử dụng" | Đúng như mong đợi |
| WB_UC1.25_05 | 1, 2a, 2b, 4, 5, 7, 8 | `employeeId` = CB2026115; `effectiveTo` = "2026-01-01" | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | Đúng như mong đợi |
| WB_UC1.25_06 | 1, 2a, 2b, 4, 5, 7, 9, 10, 11 | `employeeId` = CB2026113; `contractNo` = "HĐ-2026-101" (đã có) | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (2a, 2b, 5, 7, 10 đều nhận cả Đ và S).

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

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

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

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 4 lệnh `throw` (câu 4, 6, 8, 11) và lệnh `return` (câu 13) nằm trên 5 nhánh khác nhau nên cần 5 đường: một đường sửa thành công và 4 đường dừng ở từng lệnh `throw`. Đầu vào chọn sao cho các điểm quyết định đứng trước nhận nhánh Sai, điểm ngay trước lệnh `throw` nhận nhánh Đúng (so sánh ngày với hôm nay = "2026-10-09"); đầu ra mong đợi là giá trị trả về hoặc thông báo lỗi ở cuối đường.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.27_01 | 1, 2, 3, 5, 7, 9, 10, 12, 13 | `contractId` = HĐ-2026-130 (`not_effective`, hiệu lực từ "2026-10-19"); data = `{ contractNo: "HĐ-2026-130A", effectiveFrom: "2026-10-20", effectiveTo: "2028-10-19" }` | Trả về hợp đồng số `HĐ-2026-130A`, hiệu lực "2026-10-20" – "2028-10-19", vẫn `not_effective` | Đúng như mong đợi |
| WB_UC1.27_02 | 1, 2, 3, 4 | `contractId` = UUID-0; data như ca 01 | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi |
| WB_UC1.27_03 | 1, 2, 3, 5, 6 | `contractId` = HĐ-2025-131 (đang `valid`); data = `{ contractNo: "HĐ-2025-131", effectiveFrom: "2026-10-20", effectiveTo: "2028-10-19" }` | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | Đúng như mong đợi |
| WB_UC1.27_05 | 1, 2, 3, 5, 7, 8 | `contractId` = HĐ-2026-130; data = `{ contractNo: "HĐ-2026-130", effectiveFrom: "2026-10-09", effectiveTo: "2028-10-08" }` (ngày hiệu lực mới = hôm nay) | Lỗi "Ngày hiệu lực phải sau ngày hiện tại" | Đúng như mong đợi |
| WB_UC1.27_06 | 1, 2, 3, 5, 7, 9, 10, 11 | `contractId` = HĐ-2026-130; data như ca 01 nhưng `contractNo` = "HĐ-2026-101" (của CB2026101) | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi |

**Độ bao phủ C1 = 13/13 câu lệnh = 100%.**

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca 01 đi nhánh Sai ở cả 4 điểm quyết định; mỗi ca 02, 03, 05, 06 lật đúng một điểm quyết định sang nhánh Đúng, các điểm đứng trước giữ nhánh Sai.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 3 | `!contract` | WB_UC1.27_02 | WB_UC1.27_01, 03, 05, 06 |
| 5 | `contract.status !== "not_effective" \|\| contract.effectiveFrom <= today` | WB_UC1.27_03 | WB_UC1.27_01, 05, 06 |
| 7 | `data.effectiveFrom <= today` | WB_UC1.27_05 | WB_UC1.27_01, 06 |
| 10 | `duplicate` | WB_UC1.27_06 | WB_UC1.27_01 |

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.27_01 | 1, 2, 3, 5, 7, 9, 10, 12, 13 | `contractId` = HĐ-2026-130 (`not_effective`, từ "2026-10-19"); số "HĐ-2026-130A", hiệu lực mới "2026-10-20" – "2028-10-19" | Trả về hợp đồng đã sửa, vẫn `not_effective` | Đúng như mong đợi |
| WB_UC1.27_02 | 1, 2, 3, 4 | `contractId` = UUID-0 | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi |
| WB_UC1.27_03 | 1, 2, 3, 5, 6 | `contractId` = HĐ-2025-131 (đang `valid`) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | Đúng như mong đợi |
| WB_UC1.27_05 | 1, 2, 3, 5, 7, 8 | `contractId` = HĐ-2026-130; `effectiveFrom` mới = "2026-10-09" (= hôm nay) | Lỗi "Ngày hiệu lực phải sau ngày hiện tại" | Đúng như mong đợi |
| WB_UC1.27_06 | 1, 2, 3, 5, 7, 9, 10, 11 | `contractId` = HĐ-2026-130; `contractNo` = "HĐ-2026-101" (thuộc hợp đồng khác) | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 5 tách thành **5a** `contract.status !== "not_effective"` và **5b** `contract.effectiveFrom <= today`; với `||`, 5a Đúng thì sang câu 6 luôn, không xét 5b.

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

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* ca 03 (hợp đồng đang `valid`) cho 5a = Đ nên 5b không được xét; muốn 5b = Đ thì hợp đồng phải vẫn `not_effective` (5a = S) nhưng ngày hiệu lực ≤ hôm nay → thêm ca 04. Các điều kiện đơn 3, 7, 10 đã được phủ Đ/S như ở C2.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 3 | `!contract` | WB_UC1.27_02 | WB_UC1.27_01, 03, 04, 05, 06 |
| 5a | `contract.status !== "not_effective"` | WB_UC1.27_03 | WB_UC1.27_01, 04, 05, 06 |
| 5b | `contract.effectiveFrom <= today` | WB_UC1.27_04 | WB_UC1.27_01, 05, 06 |
| 7 | `data.effectiveFrom <= today` | WB_UC1.27_05 | WB_UC1.27_01, 06 |
| 10 | `duplicate` | WB_UC1.27_06 | WB_UC1.27_01 |

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.27_01 | 1, 2, 3, 5a, 5b, 7, 9, 10, 12, 13 | `contractId` = HĐ-2026-130 (`not_effective`, từ "2026-10-19"); số "HĐ-2026-130A", hiệu lực mới "2026-10-20" – "2028-10-19" | Trả về hợp đồng đã sửa | Đúng như mong đợi |
| WB_UC1.27_02 | 1, 2, 3, 4 | `contractId` = UUID-0 | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi |
| WB_UC1.27_03 | 1, 2, 3, 5a, 6 | `contractId` = HĐ-2025-131 (đang `valid`) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | Đúng như mong đợi |
| WB_UC1.27_04 | 1, 2, 3, 5a, 5b, 6 | `contractId` = HĐ-2026-134 (vẫn `not_effective` nhưng hiệu lực từ "2026-10-09" = hôm nay); data = `{ contractNo: "HĐ-2026-134", effectiveFrom: "2026-10-20", effectiveTo: "2027-10-19" }` | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | Đúng như mong đợi |
| WB_UC1.27_05 | 1, 2, 3, 5a, 5b, 7, 8 | `contractId` = HĐ-2026-130; `effectiveFrom` mới = "2026-10-09" | Lỗi "Ngày hiệu lực phải sau ngày hiện tại" | Đúng như mong đợi |
| WB_UC1.27_06 | 1, 2, 3, 5a, 5b, 7, 9, 10, 11 | `contractId` = HĐ-2026-130; `contractNo` = "HĐ-2026-101" | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (3, 5a, 5b, 7, 10 đều nhận cả Đ và S).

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

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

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

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 4 lệnh `throw` (câu 2, 5, 7, 9) và lệnh `return` (câu 12) nằm trên 5 nhánh khác nhau nên cần 5 đường: một đường chấm dứt thành công và 4 đường dừng ở từng lệnh `throw`. Đầu vào chọn sao cho các điểm quyết định đứng trước nhận nhánh Sai, điểm ngay trước lệnh `throw` nhận nhánh Đúng; đầu ra mong đợi là giá trị trả về hoặc thông báo lỗi ở cuối đường.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.28_01 | 1, 3, 4, 6, 8, 10, 11, 12 | `contractId` = HĐ-2025-120 (`valid`, "2025-10-01" – "2027-09-30", HĐ duy nhất của CB2026120); data = `{ terminatedOn: "2026-10-09", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" }` | `{ noValidContractLeft: true }`; `HĐ-2025-120` chuyển `expired`, lưu ngày chấm dứt và lý do | Đúng như mong đợi |
| WB_UC1.28_02 | 1, 2 | `contractId` = HĐ-2025-120; data = `{ terminatedOn: "2026-10-09", reason: "" }` | Lỗi "Lý do chấm dứt không được để trống" | Đúng như mong đợi |
| WB_UC1.28_03 | 1, 3, 4, 5 | `contractId` = UUID-0; data = `{ terminatedOn: "2026-10-09", reason: "Chấm dứt theo thỏa thuận" }` | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi |
| WB_UC1.28_04 | 1, 3, 4, 6, 7 | `contractId` = HĐ-2026-123 (của CB2026122, đang `not_effective`); data = `{ terminatedOn: "2026-10-20", reason: "Chấm dứt theo thỏa thuận" }` | Lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" | Đúng như mong đợi |
| WB_UC1.28_05 | 1, 3, 4, 6, 8, 9 | `contractId` = HĐ-2025-120; data = `{ terminatedOn: "2025-09-30", reason: "Chấm dứt theo thỏa thuận" }` (trước ngày hiệu lực "2025-10-01") | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Đúng như mong đợi |

**Độ bao phủ C1 = 12/12 câu lệnh = 100%.**

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca 01 đi nhánh Sai ở cả 4 điểm quyết định; mỗi ca 02–05 lật đúng một điểm quyết định sang nhánh Đúng. Ca 07 đi lại đường của ca 01 (không phủ thêm nhánh) nhưng nhân sự còn hợp đồng `valid` khác, để kiểm giá trị trả về `false` ở câu 12.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 1 | `!data.reason` | WB_UC1.28_02 | WB_UC1.28_01, 03, 04, 05, 07 |
| 4 | `!contract` | WB_UC1.28_03 | WB_UC1.28_01, 04, 05, 07 |
| 6 | `contract.status !== "valid"` | WB_UC1.28_04 | WB_UC1.28_01, 05, 07 |
| 8 | `data.terminatedOn < contract.effectiveFrom \|\| data.terminatedOn >= contract.effectiveTo` | WB_UC1.28_05 | WB_UC1.28_01, 07 |

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.28_01 | 1, 3, 4, 6, 8, 10, 11, 12 | `contractId` = HĐ-2025-120 (`valid`, HĐ duy nhất của CB2026120); `terminatedOn` = "2026-10-09"; có lý do | `{ noValidContractLeft: true }`; HĐ chuyển `expired` | Đúng như mong đợi |
| WB_UC1.28_02 | 1, 2 | `reason` = "" | Lỗi "Lý do chấm dứt không được để trống" | Đúng như mong đợi |
| WB_UC1.28_03 | 1, 3, 4, 5 | `contractId` = UUID-0; có lý do | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi |
| WB_UC1.28_04 | 1, 3, 4, 6, 7 | `contractId` = HĐ-2026-123 (`not_effective`); `terminatedOn` = "2026-10-20" | Lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" | Đúng như mong đợi |
| WB_UC1.28_05 | 1, 3, 4, 6, 8, 9 | `contractId` = HĐ-2025-120; `terminatedOn` = "2025-09-30" (trước ngày hiệu lực) | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Đúng như mong đợi |
| WB_UC1.28_07 | 1, 3, 4, 6, 8, 10, 11, 12 | `contractId` = HĐ-2025-121; data = `{ terminatedOn: "2026-10-09", reason: "Chấm dứt theo thỏa thuận" }`; CB2026121 có 2 HĐ `valid`: `HĐ-2025-121`, `HĐ-2026-122` | `{ noValidContractLeft: false }`; `HĐ-2025-121` chuyển `expired`, `HĐ-2026-122` vẫn `valid` | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca 01–05 ứng với 5 đường cơ sở; ca 07 đi lại đường của ca 01 để kiểm giá trị trả về `false` ở câu 12).

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 8 tách thành **8a** `data.terminatedOn < contract.effectiveFrom` và **8b** `data.terminatedOn >= contract.effectiveTo`; với `||`, 8a Đúng thì sang câu 9 luôn, không xét 8b.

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

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* ca 05 (ngày chấm dứt trước ngày hiệu lực) cho 8a = Đ nên 8b không được xét; muốn 8b = Đ thì ngày chấm dứt phải ≥ ngày hiệu lực (8a = S) và ≥ ngày hết hạn → thêm ca 06 với ngày chấm dứt đúng bằng ngày hết hạn. Các điều kiện đơn 1, 4, 6 đã được phủ Đ/S như ở C2.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 1 | `!data.reason` | WB_UC1.28_02 | WB_UC1.28_01, 03, 04, 05, 06 |
| 4 | `!contract` | WB_UC1.28_03 | WB_UC1.28_01, 04, 05, 06 |
| 6 | `contract.status !== "valid"` | WB_UC1.28_04 | WB_UC1.28_01, 05, 06 |
| 8a | `data.terminatedOn < contract.effectiveFrom` | WB_UC1.28_05 | WB_UC1.28_01, 06 |
| 8b | `data.terminatedOn >= contract.effectiveTo` | WB_UC1.28_06 | WB_UC1.28_01 |

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.28_01 | 1, 3, 4, 6, 8a, 8b, 10, 11, 12 | `contractId` = HĐ-2025-120 (`valid`, "2025-10-01" – "2027-09-30"); `terminatedOn` = "2026-10-09"; có lý do | `{ noValidContractLeft: true }` | Đúng như mong đợi |
| WB_UC1.28_02 | 1, 2 | `reason` = "" | Lỗi "Lý do chấm dứt không được để trống" | Đúng như mong đợi |
| WB_UC1.28_03 | 1, 3, 4, 5 | `contractId` = UUID-0; có lý do | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi |
| WB_UC1.28_04 | 1, 3, 4, 6, 7 | `contractId` = HĐ-2026-123 (`not_effective`) | Lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" | Đúng như mong đợi |
| WB_UC1.28_05 | 1, 3, 4, 6, 8a, 9 | `contractId` = HĐ-2025-120; `terminatedOn` = "2025-09-30" (< "2025-10-01") | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Đúng như mong đợi |
| WB_UC1.28_06 | 1, 3, 4, 6, 8a, 8b, 9 | `contractId` = HĐ-2025-120; data = `{ terminatedOn: "2027-09-30", reason: "Chấm dứt theo thỏa thuận" }` (= ngày hết hạn) | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (1, 4, 6, 8a, 8b đều nhận cả Đ và S).

---

**Tổng hợp kiểm thử hộp trắng – Ngô Đức Nam Khánh (2351060452)**

| Use Case | Hàm | Số ca | C1 | C2 | C3 |
|---|---|---|---|---|---|
| 1.25 Thêm mới hợp đồng lao động | `createContract()` | 6 | 13/13 = 100% | 8/8 = 100% | 10/10 = 100% |
| 1.27 Chỉnh sửa hợp đồng lao động chưa có hiệu lực | `updateContract()` | 6 | 13/13 = 100% | 8/8 = 100% | 10/10 = 100% |
| 1.28 Chấm dứt hợp đồng lao động trước hạn | `terminateContract()` | 7 | 12/12 = 100% | 8/8 = 100% | 10/10 = 100% |
| **Tổng** | | **19** | | | |
