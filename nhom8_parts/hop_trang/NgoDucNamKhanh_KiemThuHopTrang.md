**Ngô Đức Nam Khánh – 2351060452**

**Phân hệ: Hợp đồng Lao động & Khen thưởng - Kỷ luật**

**Kiểm thử hộp trắng (White-box testing)**

*Quy ước:* `db.xxx()` là hàm truy vấn CSDL, mỗi lời gọi là 1 câu lệnh; các câu lệnh tuần tự liền nhau được gộp thành một đỉnh; mọi `throw` / `return` nối về đỉnh `end`. Số đỉnh N tính cả `start` và `end`. Hôm nay = `2026-10-09` (`db.today()`); ngày lưu dạng chuỗi `YYYY-MM-DD` nên so sánh trực tiếp được; `UUID-0` là mã không tồn tại.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.25: THÊM MỚI HỢP ĐỒNG LAO ĐỘNG

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `createContract(employeeId, data)` – tạo hợp đồng mới cho nhân sự. Điểm cuối API tham chiếu: `POST /api/employees/:id/contracts`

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

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.25_01 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 12 → 13 → end | `employeeId` = CB2026101 ("Chưa hợp đồng"); `contractTypeId` = L1, `contractNo` = "HĐ-2026-101" (chưa có), `effectiveFrom` = "2026-10-10", `effectiveTo` = "2028-10-09" | Trả về hợp đồng mới `HĐ-2026-101` | Đúng như mong đợi |
| WB_UC1.25_02 | start → 1 → 2 → 3 → end | `employeeId` = CB9999999 (không tồn tại); data như ca 01 | Lỗi "Không thể tạo hợp đồng mới" | Đúng như mong đợi |
| WB_UC1.25_04 | start → 1 → 2 → 4 → 5 → 6 → end | `employeeId` = CB2026101; data như ca 01 nhưng `contractTypeId` = L2 (ngừng sử dụng) | Lỗi "Loại hợp đồng đã ngừng sử dụng" | Đúng như mong đợi |
| WB_UC1.25_05 | start → 1 → 2 → 4 → 5 → 7 → 8 → end | `employeeId` = CB2026101; data như ca 01 nhưng `effectiveTo` = "2026-01-01" (trước ngày hiệu lực) | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | Đúng như mong đợi |
| WB_UC1.25_06 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → end | `employeeId` = CB2026101; data như ca 01 nhưng `contractNo` = "HĐ-2025-102" (đã có) | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi |

**Độ bao phủ C1 = 13/13 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.25_01, WB_UC1.25_02, WB_UC1.25_04, WB_UC1.25_05, WB_UC1.25_06}** (5 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca 01 đi nhánh Sai ở cả 4 điểm quyết định; mỗi ca 02, 04, 05, 06 lật đúng một điểm quyết định sang nhánh Đúng (đổi đúng phần dữ liệu quyết định nhánh đó), các điểm đứng trước giữ nhánh Sai.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!employee \|\| employee.contractStatus === "valid"` | WB_UC1.25_02 | WB_UC1.25_01, 04, 05, 06 |
| 5 | `!type` | WB_UC1.25_04 | WB_UC1.25_01, 05, 06 |
| 7 | `data.effectiveTo <= data.effectiveFrom` | WB_UC1.25_05 | WB_UC1.25_01, 06 |
| 10 | `existing` | WB_UC1.25_06 | WB_UC1.25_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.25_01 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 12 → 13 → end | `employeeId` = CB2026101 ("Chưa hợp đồng"); L1, "HĐ-2026-101", "2026-10-10" – "2028-10-09" | Trả về hợp đồng mới `HĐ-2026-101` | Đúng như mong đợi |
| WB_UC1.25_02 | start → 1 → 2 → 3 → end | `employeeId` = CB9999999 | Lỗi "Không thể tạo hợp đồng mới" | Đúng như mong đợi |
| WB_UC1.25_04 | start → 1 → 2 → 4 → 5 → 6 → end | `employeeId` = CB2026101; `contractTypeId` = L2 (ngừng sử dụng) | Lỗi "Loại hợp đồng đã ngừng sử dụng" | Đúng như mong đợi |
| WB_UC1.25_05 | start → 1 → 2 → 4 → 5 → 7 → 8 → end | `employeeId` = CB2026101; `effectiveTo` = "2026-01-01" (trước `effectiveFrom`) | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | Đúng như mong đợi |
| WB_UC1.25_06 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → end | `employeeId` = CB2026101; `contractNo` = "HĐ-2025-102" (đã có) | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

*Kết luận C2:* bộ ca **{WB_UC1.25_01, WB_UC1.25_02, WB_UC1.25_04, WB_UC1.25_05, WB_UC1.25_06}** (5 ca) đạt C2 = 100%.

*Độ phức tạp cyclomatic:* đồ thị mục b có N = 14 đỉnh (kể cả `start`, `end`) và E = 17 cạnh → V(G) = E − N + 2 = 17 − 14 + 2 = **5**; đối chiếu V(G) = P + 1 = 4 + 1 = 5 (P = 4 điểm quyết định: câu 2, 5, 7, 10). 5 đường cơ sở: B1 = start, 1, 2, 4, 5, 7, 9, 10, 12–13, end (WB_UC1.25_01); B2 = start, 1, 2, 3, end (WB_UC1.25_02); B3 = start, 1, 2, 4, 5, 6, end (WB_UC1.25_04); B4 = start, 1, 2, 4, 5, 7, 8, end (WB_UC1.25_05); B5 = start, 1, 2, 4, 5, 7, 9, 10, 11, end (WB_UC1.25_06). Mỗi đường B2–B5 lật đúng một điểm quyết định của B1 nên 5 đường độc lập tuyến tính; bộ ca C2 ở trên chính là bộ đường cơ sở.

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

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.25_01 | start → 1 → 2a → 2b → 4 → 5 → 7 → 9 → 10 → 12 → 13 → end | `employeeId` = CB2026101 ("Chưa hợp đồng"); L1, "HĐ-2026-101", "2026-10-10" – "2028-10-09" | Trả về hợp đồng mới `HĐ-2026-101` | Đúng như mong đợi |
| WB_UC1.25_02 | start → 1 → 2a → 3 → end | `employeeId` = CB9999999 | Lỗi "Không thể tạo hợp đồng mới" | Đúng như mong đợi |
| WB_UC1.25_03 | start → 1 → 2a → 2b → 3 → end | `employeeId` = CB2026105 (có `HĐ-2025-105` đang `valid`, còn 31 ngày); data như ca 01 | Lỗi "Không thể tạo hợp đồng mới" | Đúng như mong đợi |
| WB_UC1.25_04 | start → 1 → 2a → 2b → 4 → 5 → 6 → end | `employeeId` = CB2026101; `contractTypeId` = L2 (ngừng sử dụng) | Lỗi "Loại hợp đồng đã ngừng sử dụng" | Đúng như mong đợi |
| WB_UC1.25_05 | start → 1 → 2a → 2b → 4 → 5 → 7 → 8 → end | `employeeId` = CB2026101; `effectiveTo` = "2026-01-01" | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | Đúng như mong đợi |
| WB_UC1.25_06 | start → 1 → 2a → 2b → 4 → 5 → 7 → 9 → 10 → 11 → end | `employeeId` = CB2026101; `contractNo` = "HĐ-2025-102" (đã có) | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (2a, 2b, 5, 7, 10 đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.25_01, WB_UC1.25_02, WB_UC1.25_03, WB_UC1.25_04, WB_UC1.25_05, WB_UC1.25_06}** (6 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `employeeId`, `data`; đỉnh `if` không def, không c-use (ghi `Null`), biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 4, 7, 9, 12 (`throw`) và 14 (`return`); các đỉnh này nối về đỉnh `end` chung của đồ thị (`end` không def, không use nên không ghi vào Bảng 1). Hàm không có vòng lặp nên không có kiểm thử vòng lặp.

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `employeeId`, `data` – def tham số |
| 2 | `const employee = await db.findEmployee(employeeId)` (câu 1) |
| 3 | `if (!employee \|\| employee.contractStatus === "valid")` (câu 2) |
| 4 | `throw new Error("Không thể tạo hợp đồng mới")` (câu 3) |
| 5 | `const type = await db.findActiveContractType(data.contractTypeId)` (câu 4) |
| 6 | `if (!type)` (câu 5) |
| 7 | `throw new Error("Loại hợp đồng đã ngừng sử dụng")` (câu 6) |
| 8 | `if (data.effectiveTo <= data.effectiveFrom)` (câu 7) |
| 9 | `throw new Error("Thời gian hợp đồng không hợp lệ …")` (câu 8) |
| 10 | `const existing = await db.findContractByNo(data.contractNo)` (câu 9) |
| 11 | `if (existing)` (câu 10) |
| 12 | `throw new Error("Số hợp đồng đã tồn tại")` (câu 11) |
| 13 | `const contract = await db.insertContract(employeeId, data)` (câu 12) |
| 14 | `return contract` (câu 13) |

```mermaid
flowchart TD
    n1["1: employeeId, data"] --> n2["2: employee = findEmployee(employeeId)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!employee OR status = valid"| n4(["4: throw"])
    n3 -->|"~(!employee OR status = valid)"| n5["5: type = findActiveContractType(data.contractTypeId)"]
    n5 --> n6{"6: Null"}
    n6 -->|"!type"| n7(["7: throw"])
    n6 -->|"~!type"| n8{"8: Null"}
    n8 -->|"effectiveTo ≤ effectiveFrom"| n9(["9: throw"])
    n8 -->|"~(effectiveTo ≤ effectiveFrom)"| n10["10: existing = findContractByNo(data.contractNo)"]
    n10 --> n11{"11: Null"}
    n11 -->|"existing"| n12(["12: throw"])
    n11 -->|"~existing"| n13["13: contract = insertContract(employeeId, data)"]
    n13 --> n14(["14: return contract"])
    n4 --> E(((end)))
    n7 --> E
    n9 --> E
    n12 --> E
    n14 --> E
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {employeeId, data} | {} |
| 2 | {employee} | {employeeId} |
| 3 | {} | {} |
| 4 | {} | {} |
| 5 | {type} | {data} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {} | {} |
| 10 | {existing} | {data} |
| 11 | {} | {} |
| 12 | {} | {} |
| 13 | {contract} | {employeeId, data} |
| 14 | {} | {contract} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `2→3`, `5→6`, `10→11`, `13→14` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (3, 4) | `!employee \|\| employee.contractStatus === "valid"` | {employee} |
| (3, 5) | `~(!employee \|\| employee.contractStatus === "valid")` | {employee} |
| (6, 7) | `!type` | {type} |
| (6, 8) | `~(!type)` | {type} |
| (8, 9) | `data.effectiveTo <= data.effectiveFrom` | {data} |
| (8, 10) | `~(data.effectiveTo <= data.effectiveFrom)` | {data} |
| (11, 12) | `existing` | {existing} |
| (11, 13) | `~existing` | {existing} |

*Các biến:* hàm có **6 biến** – 2 tham số `employeeId`, `data` và 4 biến cục bộ `employee`, `type`, `existing`, `contract` (`db` là module dùng chung, không def trong hàm nên không xét).

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | employeeId | 1 | c-use đỉnh 2 | 1-2 |
| 2 | employeeId | 1 | c-use đỉnh 13 | 1-2-3-5-6-8-10-11-13 |
| 3 | data | 1 | c-use đỉnh 5 | 1-2-3-5 |
| 4 | data | 1 | c-use đỉnh 10 | 1-2-3-5-6-8-10 |
| 5 | data | 1 | c-use đỉnh 13 | 1-2-3-5-6-8-10-11-13 |
| 6 | data | 1 | p-use cạnh (8, 9) | 1-2-3-5-6-8-9 |
| 7 | data | 1 | p-use cạnh (8, 10) | 1-2-3-5-6-8-10 |
| 8 | employee | 2 | p-use cạnh (3, 4) | 2-3-4 |
| 9 | employee | 2 | p-use cạnh (3, 5) | 2-3-5 |
| 10 | type | 5 | p-use cạnh (6, 7) | 5-6-7 |
| 11 | type | 5 | p-use cạnh (6, 8) | 5-6-8 |
| 12 | existing | 10 | p-use cạnh (11, 12) | 10-11-12 |
| 13 | existing | 10 | p-use cạnh (11, 13) | 10-11-13 |
| 14 | contract | 13 | c-use đỉnh 14 | 13-14 |

Không biến nào bị gán lại sau khi gán lần đầu nên mọi đường trong bảng đều là def-clear; mỗi biến đều được gán trước khi dùng và được dùng sau khi gán, nên không có bất thường dòng dữ liệu. *Nhận xét:* `type` chỉ được dùng ở p-use của cạnh (6, ·); các thuộc tính thời hạn tối thiểu / tối đa của loại HĐ không bao giờ được dùng – dấu hiệu hàm thiếu kiểm tra thời hạn theo loại HĐ (khớp với lỗi do ca UT_UC1.25_07 phát hiện ở phần kiểm thử đơn vị). Ngoài ra không có biến nào chứa HĐ cũ của nhân sự, nên ràng buộc "Ngày hiệu lực sau HĐ cũ" cũng không được kiểm tra (khớp lỗi do UT_UC1.25_08 phát hiện).

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-5-6-8-10-11-13-14 (tạo thành công)
- **P2** = 1-2-3-4 (nhân sự không tồn tại hoặc "Còn hiệu lực")
- **P3** = 1-2-3-5-6-7 (loại HĐ ngừng sử dụng)
- **P4** = 1-2-3-5-6-8-9 (Ngày hết hạn không sau Ngày hiệu lực)
- **P5** = 1-2-3-5-6-8-10-11-12 (Số HĐ trùng)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `employeeId` | {P1}: P1 chứa 1-2 (def tại 1 → c-use tại 2) | {P1}: P1 chứa cả 1-2 và 1-2-…-13 | không áp dụng – không có p-use | {P1}: hai du-path đều nằm trên P1 |
| `data` | {P1}: P1 chứa 1-2-3-5 | {P1}: P1 tới cả 3 c-use tại 5, 10, 13 | {P1, P4}: cạnh (8, 10) chỉ có ở P1, (8, 9) chỉ có ở P4 | {P1, P4}: P1 phủ du-path #3, 4, 5, 7; P4 phủ #6 |
| `employee` | {P1} (2-3-5) | không áp dụng – không có c-use | {P1, P2}: (3, 5) ở P1, (3, 4) ở P2 | {P1, P2} |
| `type` | {P1} (5-6-8) | không áp dụng – không có c-use | {P1, P3}: (6, 8) ở P1, (6, 7) ở P3 | {P1, P3} |
| `existing` | {P1} (10-11-13) | không áp dụng – không có c-use | {P1, P5}: (11, 13) ở P1, (11, 12) ở P5 | {P1, P5} |
| `contract` | {P1} (13-14) | {P1} | không áp dụng – không có p-use | {P1} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `~(!employee ∨ status = valid)` ∧ `~(!type)` ∧ `~(effectiveTo ≤ effectiveFrom)` ∧ `~existing` | Nhân sự có thật, chưa hợp đồng (CB2026101); L1; "2026-10-10" – "2028-10-09"; số "HĐ-2026-101" chưa có |
| P2 | `!employee ∨ status = valid` | `employeeId` không tồn tại (CB9999999) |
| P3 | `~(!employee ∨ status = valid)` ∧ `!type` | Nhân sự hợp lệ (CB2026101); `contractTypeId` = L2 (ngừng sử dụng) |
| P4 | `~(!employee ∨ status = valid)` ∧ `~(!type)` ∧ `effectiveTo ≤ effectiveFrom` | CB2026101; L1; `effectiveTo` = "2026-01-01" < `effectiveFrom` = "2026-10-10" |
| P5 | `~(!employee ∨ status = valid)` ∧ `~(!type)` ∧ `~(effectiveTo ≤ effectiveFrom)` ∧ `existing` | CB2026101; L1; ngày hợp lệ; số "HĐ-2025-102" đã có |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Phủ cho |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.25_01 | P1 | `employeeId` = CB2026101; L1, "HĐ-2026-101", "2026-10-10" – "2028-10-09" | Trả về hợp đồng mới `HĐ-2026-101` | Đúng như mong đợi | All-defs của cả 6 biến; All-c-uses của `employeeId`, `data`, `contract`; p-use (3, 5), (6, 8), (8, 10), (11, 13) |
| DF_UC1.25_02 | P2 | `employeeId` = CB9999999 | Lỗi "Không thể tạo hợp đồng mới" | Đúng như mong đợi | All-p-uses của `employee` (cạnh (3, 4)) |
| DF_UC1.25_03 | P3 | `employeeId` = CB2026101; `contractTypeId` = L2 | Lỗi "Loại hợp đồng đã ngừng sử dụng" | Đúng như mong đợi | All-p-uses của `type` (cạnh (6, 7)) |
| DF_UC1.25_04 | P4 | `employeeId` = CB2026101; `effectiveTo` = "2026-01-01" | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | Đúng như mong đợi | All-p-uses của `data` (cạnh (8, 9)) |
| DF_UC1.25_05 | P5 | `employeeId` = CB2026101; `contractNo` = "HĐ-2025-102" (đã có) | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi | All-p-uses của `existing` (cạnh (11, 12)) |

*Kết luận dòng dữ liệu:* bộ 5 ca **{DF_UC1.25_01 … DF_UC1.25_05}** (trùng WB_UC1.25_01, 02, 04, 05, 06) đạt **All-du-paths** cho cả 6 biến `employeeId`, `data`, `employee`, `type`, `existing`, `contract`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.27: CHỈNH SỬA HỢP ĐỒNG LAO ĐỘNG CHƯA CÓ HIỆU LỰC

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `updateContract(contractId, data)` – sửa hợp đồng chưa có hiệu lực. Điểm cuối API tham chiếu: `PUT /api/employees/:id/contracts/:contractId`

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

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.27_01 | start → 1 → 2 → 3 → 5 → 7 → 9 → 10 → 12 → 13 → end | `contractId` = HĐ-2026-130 (`not_effective`, hiệu lực từ "2026-10-19"); data = `{ contractNo: "HĐ-2026-130A", effectiveFrom: "2026-10-20", effectiveTo: "2028-10-19" }` | Trả về hợp đồng số `HĐ-2026-130A`, hiệu lực "2026-10-20" – "2028-10-19", vẫn `not_effective` | Đúng như mong đợi |
| WB_UC1.27_02 | start → 1 → 2 → 3 → 4 → end | `contractId` = UUID-0; data như ca 01 | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi |
| WB_UC1.27_03 | start → 1 → 2 → 3 → 5 → 6 → end | `contractId` = HĐ-2025-131 (đang `valid`); data = `{ contractNo: "HĐ-2025-131", effectiveFrom: "2026-10-20", effectiveTo: "2028-10-19" }` | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | Đúng như mong đợi |
| WB_UC1.27_05 | start → 1 → 2 → 3 → 5 → 7 → 8 → end | `contractId` = HĐ-2026-130; data = `{ contractNo: "HĐ-2026-130A", effectiveFrom: "2026-10-09", effectiveTo: "2028-10-19" }` (ngày hiệu lực mới = hôm nay) | Lỗi "Ngày hiệu lực phải sau ngày hiện tại" | Đúng như mong đợi |
| WB_UC1.27_06 | start → 1 → 2 → 3 → 5 → 7 → 9 → 10 → 11 → end | `contractId` = HĐ-2026-130; data như ca 01 nhưng `contractNo` = "HĐ-2026-101" (của CB2026101) | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi |

**Độ bao phủ C1 = 13/13 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.27_01, WB_UC1.27_02, WB_UC1.27_03, WB_UC1.27_05, WB_UC1.27_06}** (5 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca 01 đi nhánh Sai ở cả 4 điểm quyết định; mỗi ca 02, 03, 05, 06 lật đúng một điểm quyết định sang nhánh Đúng, các điểm đứng trước giữ nhánh Sai.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 3 | `!contract` | WB_UC1.27_02 | WB_UC1.27_01, 03, 05, 06 |
| 5 | `contract.status !== "not_effective" \|\| contract.effectiveFrom <= today` | WB_UC1.27_03 | WB_UC1.27_01, 05, 06 |
| 7 | `data.effectiveFrom <= today` | WB_UC1.27_05 | WB_UC1.27_01, 06 |
| 10 | `duplicate` | WB_UC1.27_06 | WB_UC1.27_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.27_01 | start → 1 → 2 → 3 → 5 → 7 → 9 → 10 → 12 → 13 → end | `contractId` = HĐ-2026-130 (`not_effective`, từ "2026-10-19"); số "HĐ-2026-130A", hiệu lực mới "2026-10-20" – "2028-10-19" | Trả về hợp đồng đã sửa, vẫn `not_effective` | Đúng như mong đợi |
| WB_UC1.27_02 | start → 1 → 2 → 3 → 4 → end | `contractId` = UUID-0 | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi |
| WB_UC1.27_03 | start → 1 → 2 → 3 → 5 → 6 → end | `contractId` = HĐ-2025-131 (đang `valid`) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | Đúng như mong đợi |
| WB_UC1.27_05 | start → 1 → 2 → 3 → 5 → 7 → 8 → end | `contractId` = HĐ-2026-130; `effectiveFrom` mới = "2026-10-09" (= hôm nay) | Lỗi "Ngày hiệu lực phải sau ngày hiện tại" | Đúng như mong đợi |
| WB_UC1.27_06 | start → 1 → 2 → 3 → 5 → 7 → 9 → 10 → 11 → end | `contractId` = HĐ-2026-130; `contractNo` = "HĐ-2026-101" (thuộc hợp đồng khác) | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

*Kết luận C2:* bộ ca **{WB_UC1.27_01, WB_UC1.27_02, WB_UC1.27_03, WB_UC1.27_05, WB_UC1.27_06}** (5 ca) đạt C2 = 100%.

*Độ phức tạp cyclomatic:* đồ thị mục b có N = 13 đỉnh (kể cả `start`, `end`) và E = 16 cạnh → V(G) = E − N + 2 = 16 − 13 + 2 = **5**; đối chiếu V(G) = P + 1 = 4 + 1 = 5 (P = 4 điểm quyết định: câu 3, 5, 7, 10). 5 đường cơ sở: B1 = start, 1–2, 3, 5, 7, 9, 10, 12–13, end (WB_UC1.27_01); B2 = start, 1–2, 3, 4, end (WB_UC1.27_02); B3 = start, 1–2, 3, 5, 6, end (WB_UC1.27_03); B4 = start, 1–2, 3, 5, 7, 8, end (WB_UC1.27_05); B5 = start, 1–2, 3, 5, 7, 9, 10, 11, end (WB_UC1.27_06). Mỗi đường B2–B5 lật đúng một điểm quyết định của B1 nên 5 đường độc lập tuyến tính; bộ ca C2 ở trên chính là bộ đường cơ sở.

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

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.27_01 | start → 1 → 2 → 3 → 5a → 5b → 7 → 9 → 10 → 12 → 13 → end | `contractId` = HĐ-2026-130 (`not_effective`, từ "2026-10-19"); số "HĐ-2026-130A", hiệu lực mới "2026-10-20" – "2028-10-19" | Trả về hợp đồng đã sửa | Đúng như mong đợi |
| WB_UC1.27_02 | start → 1 → 2 → 3 → 4 → end | `contractId` = UUID-0 | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi |
| WB_UC1.27_03 | start → 1 → 2 → 3 → 5a → 6 → end | `contractId` = HĐ-2025-131 (đang `valid`) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | Đúng như mong đợi |
| WB_UC1.27_04 | start → 1 → 2 → 3 → 5a → 5b → 6 → end | `contractId` = HĐ-2026-134 (vẫn `not_effective` nhưng hiệu lực từ "2026-10-09" = hôm nay); data = `{ contractNo: "HĐ-2026-134", effectiveFrom: "2026-10-09", effectiveTo: "2028-10-08" }` (giữ ngày hiện có) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | Đúng như mong đợi |
| WB_UC1.27_05 | start → 1 → 2 → 3 → 5a → 5b → 7 → 8 → end | `contractId` = HĐ-2026-130; `effectiveFrom` mới = "2026-10-09" | Lỗi "Ngày hiệu lực phải sau ngày hiện tại" | Đúng như mong đợi |
| WB_UC1.27_06 | start → 1 → 2 → 3 → 5a → 5b → 7 → 9 → 10 → 11 → end | `contractId` = HĐ-2026-130; `contractNo` = "HĐ-2026-101" | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (3, 5a, 5b, 7, 10 đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.27_01, WB_UC1.27_02, WB_UC1.27_03, WB_UC1.27_04, WB_UC1.27_05, WB_UC1.27_06}** (6 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `contractId`, `data`; đỉnh `if` ghi `Null`, biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 5, 7, 9, 12 (`throw`) và 14 (`return`); các đỉnh này nối về đỉnh `end` chung của đồ thị (`end` không def, không use nên không ghi vào Bảng 1). Hàm không có vòng lặp nên không có kiểm thử vòng lặp.

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `contractId`, `data` – def tham số |
| 2 | `const today = db.today()` (câu 1) |
| 3 | `const contract = await db.findContract(contractId)` (câu 2) |
| 4 | `if (!contract)` (câu 3) |
| 5 | `throw new Error("Không tìm thấy hợp đồng")` (câu 4) |
| 6 | `if (contract.status !== "not_effective" \|\| contract.effectiveFrom <= today)` (câu 5) |
| 7 | `throw new Error("Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.")` (câu 6) |
| 8 | `if (data.effectiveFrom <= today)` (câu 7) |
| 9 | `throw new Error("Ngày hiệu lực phải sau ngày hiện tại")` (câu 8) |
| 10 | `const duplicate = await db.findOtherContractByNo(data.contractNo, contractId)` (câu 9) |
| 11 | `if (duplicate)` (câu 10) |
| 12 | `throw new Error("Số hợp đồng đã tồn tại")` (câu 11) |
| 13 | `const updated = await db.updateContract(contractId, data)` (câu 12) |
| 14 | `return updated` (câu 13) |

```mermaid
flowchart TD
    n1["1: contractId, data"] --> n2["2: today = db.today()"]
    n2 --> n3["3: contract = findContract(contractId)"]
    n3 --> n4{"4: Null"}
    n4 -->|"!contract"| n5(["5: throw"])
    n4 -->|"~!contract"| n6{"6: Null"}
    n6 -->|"status ≠ not_effective OR effectiveFrom ≤ today"| n7(["7: throw"])
    n6 -->|"~(status ≠ not_effective OR effectiveFrom ≤ today)"| n8{"8: Null"}
    n8 -->|"data.effectiveFrom ≤ today"| n9(["9: throw"])
    n8 -->|"~(data.effectiveFrom ≤ today)"| n10["10: duplicate = findOtherContractByNo(data.contractNo, contractId)"]
    n10 --> n11{"11: Null"}
    n11 -->|"duplicate"| n12(["12: throw"])
    n11 -->|"~duplicate"| n13["13: updated = updateContract(contractId, data)"]
    n13 --> n14(["14: return updated"])
    n5 --> E(((end)))
    n7 --> E
    n9 --> E
    n12 --> E
    n14 --> E
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {contractId, data} | {} |
| 2 | {today} | {} |
| 3 | {contract} | {contractId} |
| 4 | {} | {} |
| 5 | {} | {} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {} | {} |
| 10 | {duplicate} | {data, contractId} |
| 11 | {} | {} |
| 12 | {} | {} |
| 13 | {updated} | {contractId, data} |
| 14 | {} | {updated} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `2→3`, `3→4`, `10→11`, `13→14` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (4, 5) | `!contract` | {contract} |
| (4, 6) | `~(!contract)` | {contract} |
| (6, 7) | `contract.status !== "not_effective" \|\| contract.effectiveFrom <= today` | {contract, today} |
| (6, 8) | `~(contract.status !== "not_effective" \|\| contract.effectiveFrom <= today)` | {contract, today} |
| (8, 9) | `data.effectiveFrom <= today` | {data, today} |
| (8, 10) | `~(data.effectiveFrom <= today)` | {data, today} |
| (11, 12) | `duplicate` | {duplicate} |
| (11, 13) | `~duplicate` | {duplicate} |

*Các biến:* hàm có **6 biến** – 2 tham số `contractId`, `data` và 4 biến cục bộ `today`, `contract`, `duplicate`, `updated`.

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | contractId | 1 | c-use đỉnh 3 | 1-2-3 |
| 2 | contractId | 1 | c-use đỉnh 10 | 1-2-3-4-6-8-10 |
| 3 | contractId | 1 | c-use đỉnh 13 | 1-2-3-4-6-8-10-11-13 |
| 4 | data | 1 | c-use đỉnh 10 | 1-2-3-4-6-8-10 |
| 5 | data | 1 | c-use đỉnh 13 | 1-2-3-4-6-8-10-11-13 |
| 6 | data | 1 | p-use cạnh (8, 9) | 1-2-3-4-6-8-9 |
| 7 | data | 1 | p-use cạnh (8, 10) | 1-2-3-4-6-8-10 |
| 8 | today | 2 | p-use cạnh (6, 7) | 2-3-4-6-7 |
| 9 | today | 2 | p-use cạnh (6, 8) | 2-3-4-6-8 |
| 10 | today | 2 | p-use cạnh (8, 9) | 2-3-4-6-8-9 |
| 11 | today | 2 | p-use cạnh (8, 10) | 2-3-4-6-8-10 |
| 12 | contract | 3 | p-use cạnh (4, 5) | 3-4-5 |
| 13 | contract | 3 | p-use cạnh (4, 6) | 3-4-6 |
| 14 | contract | 3 | p-use cạnh (6, 7) | 3-4-6-7 |
| 15 | contract | 3 | p-use cạnh (6, 8) | 3-4-6-8 |
| 16 | duplicate | 10 | p-use cạnh (11, 12) | 10-11-12 |
| 17 | duplicate | 10 | p-use cạnh (11, 13) | 10-11-13 |
| 18 | updated | 13 | c-use đỉnh 14 | 13-14 |

Không biến nào bị gán lại nên mọi đường trong bảng đều là def-clear; mọi biến đều được gán trước khi dùng. *Nhận xét:* trên đường 1-2-3-4-5 (không tìm thấy HĐ), `today` được gán ở đỉnh 2 nhưng hàm kết thúc trước khi dùng – thuộc loại "đã gán nhưng không được sử dụng" trên riêng đường này; không gây sai kết quả (chỉ thừa một lời gọi `db.today()`), có thể dời câu 1 xuống sau câu 3. `data.effectiveTo` không được dùng ở bất kỳ điều kiện nào – dấu hiệu hàm thiếu kiểm tra thời hạn và thứ tự ngày (khớp lỗi do UT_UC1.27_07 phát hiện).

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-4-6-8-10-11-13-14 (sửa thành công)
- **P2** = 1-2-3-4-5 (không tìm thấy HĐ)
- **P3** = 1-2-3-4-6-7 (HĐ không còn "chưa có hiệu lực")
- **P4** = 1-2-3-4-6-8-9 (Ngày hiệu lực mới ≤ hôm nay)
- **P5** = 1-2-3-4-6-8-10-11-12 (Số HĐ trùng HĐ khác)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `contractId` | {P1}: P1 chứa 1-2-3 | {P1}: P1 tới cả 3 c-use tại 3, 10, 13 | không áp dụng – không có p-use | {P1} |
| `data` | {P1}: P1 chứa 1-…-10 | {P1}: tới c-use tại 10, 13 | {P1, P4}: (8, 10) ở P1, (8, 9) ở P4 | {P1, P4} |
| `today` | {P1} (2-3-4-6-8) | không áp dụng – không có c-use | {P1, P3, P4}: (6, 8), (8, 10) ở P1; (6, 7) ở P3; (8, 9) ở P4 | {P1, P3, P4} |
| `contract` | {P1} (3-4-6) | không áp dụng – không có c-use | {P1, P2, P3}: (4, 6), (6, 8) ở P1; (4, 5) ở P2; (6, 7) ở P3 | {P1, P2, P3} |
| `duplicate` | {P1} (10-11-13) | không áp dụng – không có c-use | {P1, P5}: (11, 13) ở P1, (11, 12) ở P5 | {P1, P5} |
| `updated` | {P1} (13-14) | {P1} | không áp dụng – không có p-use | {P1} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường* (`today` = "2026-10-09"):

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `~(!contract)` ∧ `~(status ≠ not_effective ∨ effectiveFrom ≤ today)` ∧ `~(data.effectiveFrom ≤ today)` ∧ `~duplicate` | HĐ-2026-130 (`not_effective`, từ "2026-10-19"); `effectiveFrom` mới "2026-10-20"; số "HĐ-2026-130A" chưa có |
| P2 | `!contract` | `contractId` = UUID-0 |
| P3 | `~(!contract)` ∧ `(status ≠ not_effective ∨ effectiveFrom ≤ today)` | HĐ-2025-131 (`valid`) |
| P4 | `~(!contract)` ∧ `~(…)` ∧ `data.effectiveFrom ≤ today` | HĐ-2026-130; `effectiveFrom` mới "2026-10-09" |
| P5 | `~(!contract)` ∧ `~(…)` ∧ `~(data.effectiveFrom ≤ today)` ∧ `duplicate` | HĐ-2026-130; số "HĐ-2026-101" của HĐ khác |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Phủ cho |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.27_01 | P1 | `contractId` = HĐ-2026-130; `{ contractNo: "HĐ-2026-130A", effectiveFrom: "2026-10-20", effectiveTo: "2028-10-19" }` | Trả về HĐ đã sửa, vẫn `not_effective` | Đúng như mong đợi | All-defs của cả 6 biến; All-c-uses của `contractId`, `data`, `updated`; p-use (4, 6), (6, 8), (8, 10), (11, 13) |
| DF_UC1.27_02 | P2 | `contractId` = UUID-0 | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi | All-p-uses của `contract` (cạnh (4, 5)) |
| DF_UC1.27_03 | P3 | `contractId` = HĐ-2025-131 (`valid`) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | Đúng như mong đợi | All-p-uses của `contract`, `today` (cạnh (6, 7)) |
| DF_UC1.27_04 | P4 | `contractId` = HĐ-2026-130; `effectiveFrom` mới = "2026-10-09" | Lỗi "Ngày hiệu lực phải sau ngày hiện tại" | Đúng như mong đợi | All-p-uses của `data`, `today` (cạnh (8, 9)) |
| DF_UC1.27_05 | P5 | `contractId` = HĐ-2026-130; `contractNo` = "HĐ-2026-101" | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi | All-p-uses của `duplicate` (cạnh (11, 12)) |

*Kết luận dòng dữ liệu:* bộ 5 ca **{DF_UC1.27_01 … DF_UC1.27_05}** (trùng WB_UC1.27_01, 02, 03, 05, 06) đạt **All-du-paths** cho cả 6 biến `contractId`, `data`, `today`, `contract`, `duplicate`, `updated`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.28: CHẤM DỨT HỢP ĐỒNG LAO ĐỘNG TRƯỚC HẠN

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `terminateContract(contractId, data)` – chấm dứt hợp đồng đang còn hiệu lực trước hạn. Điểm cuối API tham chiếu: `POST /api/employees/:id/contracts/:contractId/terminate`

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

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.28_01 | start → 1 → 3 → 4 → 6 → 8 → 10 → 11 → 12 → end | `contractId` = HĐ-2025-120 (`valid`, "2025-10-01" – "2027-09-30", HĐ duy nhất của CB2026120); data = `{ terminatedOn: "2026-09-30", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" }` | `{ noValidContractLeft: true }`; `HĐ-2025-120` chuyển `expired`, lưu ngày chấm dứt và lý do | Đúng như mong đợi |
| WB_UC1.28_02 | start → 1 → 2 → end | `contractId` = HĐ-2025-120; data = `{ terminatedOn: "2026-09-30", reason: "" }` | Lỗi "Lý do chấm dứt không được để trống" | Đúng như mong đợi |
| WB_UC1.28_03 | start → 1 → 3 → 4 → 5 → end | `contractId` = UUID-0; data = `{ terminatedOn: "2026-09-30", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" }` | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi |
| WB_UC1.28_04 | start → 1 → 3 → 4 → 6 → 7 → end | `contractId` = HĐ-2026-123 (của CB2026122, đang `not_effective`); data = `{ terminatedOn: "2026-09-30", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" }` | Lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" | Đúng như mong đợi |
| WB_UC1.28_05 | start → 1 → 3 → 4 → 6 → 8 → 9 → end | `contractId` = HĐ-2025-120; data = `{ terminatedOn: "2025-09-30", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" }` (trước ngày hiệu lực "2025-10-01") | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Đúng như mong đợi |

**Độ bao phủ C1 = 12/12 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.28_01, WB_UC1.28_02, WB_UC1.28_03, WB_UC1.28_04, WB_UC1.28_05}** (5 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca 01 đi nhánh Sai ở cả 4 điểm quyết định; mỗi ca 02–05 lật đúng một điểm quyết định sang nhánh Đúng. Ca 07 đi lại đường của ca 01 (không phủ thêm nhánh) nhưng nhân sự còn hợp đồng `valid` khác, để kiểm giá trị trả về `false` ở câu 12.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 1 | `!data.reason` | WB_UC1.28_02 | WB_UC1.28_01, 03, 04, 05, 07 |
| 4 | `!contract` | WB_UC1.28_03 | WB_UC1.28_01, 04, 05, 07 |
| 6 | `contract.status !== "valid"` | WB_UC1.28_04 | WB_UC1.28_01, 05, 07 |
| 8 | `data.terminatedOn < contract.effectiveFrom \|\| data.terminatedOn >= contract.effectiveTo` | WB_UC1.28_05 | WB_UC1.28_01, 07 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.28_01 | start → 1 → 3 → 4 → 6 → 8 → 10 → 11 → 12 → end | `contractId` = HĐ-2025-120 (`valid`, HĐ duy nhất của CB2026120); `terminatedOn` = "2026-09-30"; có lý do | `{ noValidContractLeft: true }`; HĐ chuyển `expired` | Đúng như mong đợi |
| WB_UC1.28_02 | start → 1 → 2 → end | `reason` = "" | Lỗi "Lý do chấm dứt không được để trống" | Đúng như mong đợi |
| WB_UC1.28_03 | start → 1 → 3 → 4 → 5 → end | `contractId` = UUID-0; có lý do | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi |
| WB_UC1.28_04 | start → 1 → 3 → 4 → 6 → 7 → end | `contractId` = HĐ-2026-123 (`not_effective`); `terminatedOn` = "2026-09-30" | Lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" | Đúng như mong đợi |
| WB_UC1.28_05 | start → 1 → 3 → 4 → 6 → 8 → 9 → end | `contractId` = HĐ-2025-120; `terminatedOn` = "2025-09-30" (trước ngày hiệu lực) | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Đúng như mong đợi |
| WB_UC1.28_07 | start → 1 → 3 → 4 → 6 → 8 → 10 → 11 → 12 → end | `contractId` = HĐ-2025-121; data = `{ terminatedOn: "2026-09-30", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" }`; CB2026121 có 2 HĐ `valid`: `HĐ-2025-121`, `HĐ-2026-122` | `{ noValidContractLeft: false }`; `HĐ-2025-121` chuyển `expired`, `HĐ-2026-122` vẫn `valid` | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca 01–05 ứng với 5 đường cơ sở; ca 07 đi lại đường của ca 01 để kiểm giá trị trả về `false` ở câu 12).

*Kết luận C2:* bộ ca **{WB_UC1.28_01, WB_UC1.28_02, WB_UC1.28_03, WB_UC1.28_04, WB_UC1.28_05}** (5 ca) đạt C2 = 100%; WB_UC1.28_07 không phủ thêm nhánh, chỉ bổ sung kiểm tra giá trị trả về `false`.

*Độ phức tạp cyclomatic:* đồ thị mục b có N = 12 đỉnh (kể cả `start`, `end`) và E = 15 cạnh → V(G) = E − N + 2 = 15 − 12 + 2 = **5**; đối chiếu V(G) = P + 1 = 4 + 1 = 5 (P = 4 điểm quyết định: câu 1, 4, 6, 8). 5 đường cơ sở: B1 = start, 1, 3, 4, 6, 8, 10–12, end (WB_UC1.28_01); B2 = start, 1, 2, end (WB_UC1.28_02); B3 = start, 1, 3, 4, 5, end (WB_UC1.28_03); B4 = start, 1, 3, 4, 6, 7, end (WB_UC1.28_04); B5 = start, 1, 3, 4, 6, 8, 9, end (WB_UC1.28_05). Mỗi đường B2–B5 lật đúng một điểm quyết định của B1 nên 5 đường độc lập tuyến tính; WB_UC1.28_07 đi lại B1.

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

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.28_01 | start → 1 → 3 → 4 → 6 → 8a → 8b → 10 → 11 → 12 → end | `contractId` = HĐ-2025-120 (`valid`, "2025-10-01" – "2027-09-30"); `terminatedOn` = "2026-09-30"; có lý do | `{ noValidContractLeft: true }` | Đúng như mong đợi |
| WB_UC1.28_02 | start → 1 → 2 → end | `reason` = "" | Lỗi "Lý do chấm dứt không được để trống" | Đúng như mong đợi |
| WB_UC1.28_03 | start → 1 → 3 → 4 → 5 → end | `contractId` = UUID-0; có lý do | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi |
| WB_UC1.28_04 | start → 1 → 3 → 4 → 6 → 7 → end | `contractId` = HĐ-2026-123 (`not_effective`) | Lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" | Đúng như mong đợi |
| WB_UC1.28_05 | start → 1 → 3 → 4 → 6 → 8a → 9 → end | `contractId` = HĐ-2025-120; `terminatedOn` = "2025-09-30" (< "2025-10-01") | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Đúng như mong đợi |
| WB_UC1.28_06 | start → 1 → 3 → 4 → 6 → 8a → 8b → 9 → end | `contractId` = HĐ-2025-120; data = `{ terminatedOn: "2027-09-30", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" }` (= ngày hết hạn) | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (1, 4, 6, 8a, 8b đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.28_01, WB_UC1.28_02, WB_UC1.28_03, WB_UC1.28_04, WB_UC1.28_05, WB_UC1.28_06}** (6 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `contractId`, `data`; đỉnh `if` ghi `Null`, biến trong điều kiện ghi ở p-use của cạnh ra. Biểu thức `remaining === 0` ở câu 12 dùng để **tính** giá trị trả về, không rẽ nhánh, nên là c-use. Đỉnh kết thúc là 3, 6, 8, 10 (`throw`) và 13 (`return`); các đỉnh này nối về đỉnh `end` chung của đồ thị (`end` không def, không use nên không ghi vào Bảng 1). Hàm không có vòng lặp nên không có kiểm thử vòng lặp.

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `contractId`, `data` – def tham số |
| 2 | `if (!data.reason)` (câu 1) |
| 3 | `throw new Error("Lý do chấm dứt không được để trống")` (câu 2) |
| 4 | `const contract = await db.findContract(contractId)` (câu 3) |
| 5 | `if (!contract)` (câu 4) |
| 6 | `throw new Error("Không tìm thấy hợp đồng")` (câu 5) |
| 7 | `if (contract.status !== "valid")` (câu 6) |
| 8 | `throw new Error("Chỉ được chấm dứt trước hạn …")` (câu 7) |
| 9 | `if (data.terminatedOn < contract.effectiveFrom \|\| data.terminatedOn >= contract.effectiveTo)` (câu 8) |
| 10 | `throw new Error("Ngày chấm dứt phải nằm trong thời hạn …")` (câu 9) |
| 11 | `await db.updateContract(contractId, { status: "expired", terminatedOn: data.terminatedOn, reason: data.reason })` (câu 10) |
| 12 | `const remaining = await db.countValidContracts(contract.employeeId)` (câu 11) |
| 13 | `return { noValidContractLeft: remaining === 0 }` (câu 12) |

```mermaid
flowchart TD
    n1["1: contractId, data"] --> n2{"2: Null"}
    n2 -->|"!data.reason"| n3(["3: throw"])
    n2 -->|"~!data.reason"| n4["4: contract = findContract(contractId)"]
    n4 --> n5{"5: Null"}
    n5 -->|"!contract"| n6(["6: throw"])
    n5 -->|"~!contract"| n7{"7: Null"}
    n7 -->|"status ≠ valid"| n8(["8: throw"])
    n7 -->|"~(status ≠ valid)"| n9{"9: Null"}
    n9 -->|"terminatedOn < effectiveFrom OR terminatedOn ≥ effectiveTo"| n10(["10: throw"])
    n9 -->|"~(…)"| n11["11: updateContract(contractId, {…data})"]
    n11 --> n12["12: remaining = countValidContracts(contract.employeeId)"]
    n12 --> n13(["13: return remaining === 0"])
    n3 --> E(((end)))
    n6 --> E
    n8 --> E
    n10 --> E
    n13 --> E
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {contractId, data} | {} |
| 2 | {} | {} |
| 3 | {} | {} |
| 4 | {contract} | {contractId} |
| 5 | {} | {} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {} | {} |
| 10 | {} | {} |
| 11 | {} | {contractId, data} |
| 12 | {remaining} | {contract} |
| 13 | {} | {remaining} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `4→5`, `11→12`, `12→13` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (2, 3) | `!data.reason` | {data} |
| (2, 4) | `~(!data.reason)` | {data} |
| (5, 6) | `!contract` | {contract} |
| (5, 7) | `~(!contract)` | {contract} |
| (7, 8) | `contract.status !== "valid"` | {contract} |
| (7, 9) | `~(contract.status !== "valid")` | {contract} |
| (9, 10) | `data.terminatedOn < contract.effectiveFrom \|\| data.terminatedOn >= contract.effectiveTo` | {data, contract} |
| (9, 11) | `~(data.terminatedOn < contract.effectiveFrom \|\| data.terminatedOn >= contract.effectiveTo)` | {data, contract} |

*Các biến:* hàm có **4 biến** – 2 tham số `contractId`, `data` và 2 biến cục bộ `contract`, `remaining`.

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | contractId | 1 | c-use đỉnh 4 | 1-2-4 |
| 2 | contractId | 1 | c-use đỉnh 11 | 1-2-4-5-7-9-11 |
| 3 | data | 1 | c-use đỉnh 11 | 1-2-4-5-7-9-11 |
| 4 | data | 1 | p-use cạnh (2, 3) | 1-2-3 |
| 5 | data | 1 | p-use cạnh (2, 4) | 1-2-4 |
| 6 | data | 1 | p-use cạnh (9, 10) | 1-2-4-5-7-9-10 |
| 7 | data | 1 | p-use cạnh (9, 11) | 1-2-4-5-7-9-11 |
| 8 | contract | 4 | c-use đỉnh 12 | 4-5-7-9-11-12 |
| 9 | contract | 4 | p-use cạnh (5, 6) | 4-5-6 |
| 10 | contract | 4 | p-use cạnh (5, 7) | 4-5-7 |
| 11 | contract | 4 | p-use cạnh (7, 8) | 4-5-7-8 |
| 12 | contract | 4 | p-use cạnh (7, 9) | 4-5-7-9 |
| 13 | contract | 4 | p-use cạnh (9, 10) | 4-5-7-9-10 |
| 14 | contract | 4 | p-use cạnh (9, 11) | 4-5-7-9-11 |
| 15 | remaining | 12 | c-use đỉnh 13 | 12-13 |

Không biến nào bị gán lại nên mọi đường trong bảng đều là def-clear; mọi biến đều được gán trước khi dùng và được dùng sau khi gán, nên không có bất thường dòng dữ liệu.

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-4-5-7-9-11-12-13 (chấm dứt thành công)
- **P2** = 1-2-3 (lý do rỗng)
- **P3** = 1-2-4-5-6 (không tìm thấy HĐ)
- **P4** = 1-2-4-5-7-8 (HĐ không "Còn hiệu lực")
- **P5** = 1-2-4-5-7-9-10 (Ngày chấm dứt ngoài thời hạn)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `contractId` | {P1}: P1 chứa 1-2-4 | {P1}: tới c-use tại 4 và 11 | không áp dụng – không có p-use | {P1} |
| `data` | {P1}: P1 chứa 1-2-4 (p-use (2, 4)) | {P1}: c-use tại 11 | {P1, P2, P5}: (2, 4), (9, 11) ở P1; (2, 3) ở P2; (9, 10) ở P5 | {P1, P2, P5} |
| `contract` | {P1} (4-5-7) | {P1}: c-use tại 12 | {P1, P3, P4, P5}: (5, 7), (7, 9), (9, 11) ở P1; (5, 6) ở P3; (7, 8) ở P4; (9, 10) ở P5 | {P1, P3, P4, P5} |
| `remaining` | {P1} (12-13) | {P1} | không áp dụng – không có p-use | {P1} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `~(!data.reason)` ∧ `~(!contract)` ∧ `~(status ≠ valid)` ∧ `~(terminatedOn < effectiveFrom ∨ terminatedOn ≥ effectiveTo)` | Có lý do; HĐ-2025-120 (`valid`, "2025-10-01" – "2027-09-30"); `terminatedOn` = "2026-09-30" |
| P2 | `!data.reason` | `reason` = "" |
| P3 | `~(!data.reason)` ∧ `!contract` | Có lý do; `contractId` = UUID-0 |
| P4 | `~(!data.reason)` ∧ `~(!contract)` ∧ `status ≠ valid` | Có lý do; HĐ-2026-123 (`not_effective`) |
| P5 | `~(!data.reason)` ∧ `~(!contract)` ∧ `~(status ≠ valid)` ∧ `(terminatedOn < effectiveFrom ∨ terminatedOn ≥ effectiveTo)` | Có lý do; HĐ-2025-120; `terminatedOn` = "2025-09-30" |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Phủ cho |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.28_01 | P1 | `contractId` = HĐ-2025-120; `{ terminatedOn: "2026-09-30", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" }` | `{ noValidContractLeft: true }`; HĐ chuyển `expired` | Đúng như mong đợi | All-defs của cả 4 biến; All-c-uses của cả 4 biến; p-use (2, 4), (5, 7), (7, 9), (9, 11) |
| DF_UC1.28_02 | P2 | `reason` = "" | Lỗi "Lý do chấm dứt không được để trống" | Đúng như mong đợi | All-p-uses của `data` (cạnh (2, 3)) |
| DF_UC1.28_03 | P3 | `contractId` = UUID-0; có lý do | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi | All-p-uses của `contract` (cạnh (5, 6)) |
| DF_UC1.28_04 | P4 | `contractId` = HĐ-2026-123 (`not_effective`); có lý do | Lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" | Đúng như mong đợi | All-p-uses của `contract` (cạnh (7, 8)) |
| DF_UC1.28_05 | P5 | `contractId` = HĐ-2025-120; `terminatedOn` = "2025-09-30" | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Đúng như mong đợi | All-p-uses của `data`, `contract` (cạnh (9, 10)) |

*Kết luận dòng dữ liệu:* bộ 5 ca **{DF_UC1.28_01 … DF_UC1.28_05}** (trùng WB_UC1.28_01–05) đạt **All-du-paths** cho cả 4 biến `contractId`, `data`, `contract`, `remaining`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs. Hai giá trị `true` / `false` của `remaining === 0` là kết quả tính toán (c-use) nên không cần thêm ca cho dòng dữ liệu; ca WB_UC1.28_07 vẫn được giữ để kiểm tra giá trị `false`.

---

**Tổng hợp kiểm thử hộp trắng – Ngô Đức Nam Khánh (2351060452)**

| Use Case | Hàm | Số ca | C1 | C2 | C3 | Dòng dữ liệu |
|---|---|---|---|---|---|---|
| 1.25 Thêm mới hợp đồng lao động | `createContract()` | 6 | 13/13 = 100% | 8/8 = 100% | 10/10 = 100% | 6 biến, 5 ca DF – All-du-paths |
| 1.27 Chỉnh sửa hợp đồng lao động chưa có hiệu lực | `updateContract()` | 6 | 13/13 = 100% | 8/8 = 100% | 10/10 = 100% | 6 biến, 5 ca DF – All-du-paths |
| 1.28 Chấm dứt hợp đồng lao động trước hạn | `terminateContract()` | 7 | 12/12 = 100% | 8/8 = 100% | 10/10 = 100% | 4 biến, 5 ca DF – All-du-paths |
| **Tổng** | | **19** | | | | **15 ca DF** (trùng ca WB) |
