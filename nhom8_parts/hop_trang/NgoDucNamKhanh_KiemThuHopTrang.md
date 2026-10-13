**Ngô Đức Nam Khánh – 2351060452**

**Phân hệ: Hợp đồng Lao động & Khen thưởng - Kỷ luật**

**Kiểm thử hộp trắng (White-box testing)**

*Phương pháp:* kiểm thử dòng điều khiển trên hàm xử lý backend của từng use case (hàm phụ có điểm quyết định được viết thẳng vào): đánh số câu lệnh, vẽ CFG, tính V(G), chọn đường cơ sở, thiết kế ca kiểm thử đạt C1, C2 (C3 với điều kiện phức hợp). Bước Zod ở route là điểm quyết định 1.

*Quy ước dữ liệu:* hôm nay = `2026-10-09`; hợp đồng N tháng có Ngày hết hạn = Ngày hiệu lực + N tháng − 1 ngày; lỗi Zod luôn là `400` "Dữ liệu không hợp lệ" kèm `fields`; `UUID-0` = `00000000-0000-0000-0000-000000000000` (không tồn tại).

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.22: THAY ĐỔI TRẠNG THÁI DANH MỤC LOẠI HỢP ĐỒNG

*Đơn vị kiểm thử:* `apps/backend/src/modules/config/contract-types/contract-type.service.ts` – hàm `setStatus()` (dòng 119–144, gọi `getById()` dòng 53–58); và `apps/backend/src/modules/contracts/contract.service.ts` – hàm `getSelectableContractType()` (dòng 54–63, gọi `getContractType()` dòng 43–51)

*Ghi chú:* ràng buộc "loại hợp đồng Ngừng sử dụng không được chọn" nằm ở `getSelectableContractType()` nên kiểm thử cả hai đơn vị **(A)** `setStatus()` và **(B)** `getSelectableContractType()`.

*Dữ liệu nền:* `L1` = `Hợp đồng xác định thời hạn` (Đang sử dụng, đang được dùng bởi `HĐ-2025-102`); `L2` = `Hợp đồng ngắn hạn` (Ngừng sử dụng); `L3` = `Hợp đồng thời vụ` (Ngừng sử dụng). `CB2026101` ở trạng thái hợp đồng "Chưa hợp đồng".

**a) Mã nguồn và đánh số câu lệnh**

*(A) `setStatus()` – route `PATCH /api/config/contract-types/:id/status`*

```ts
if (!zodHopLe(req.params, req.body))                                          // 1
    throw new ZodError(...);                                                  // 2
const [item] = await db.select().from(contractTypes).where(eq(contractTypes.id, id)); // 3
if (!item)                                                                    // 4
    throw new NotFoundError("Không tìm thấy loại hợp đồng");                  // 5
if (item.status === status)                                                   // 6
    throw new BadRequestError("Loại hợp đồng đã ở trạng thái này");           // 7
return db.transaction(async (tx) => {
    const [updated] = await tx.update(contractTypes)
        .set({ status, updatedAt: new Date() }).where(eq(contractTypes.id, id)).returning(); // 8
    await writeAudit(tx, actorUserId, "UPDATE_STATUS", id,
        { status: item.status }, { status: updated.status });                 // 9
    return updated;                                                           // 10
});
```

*(B) `getSelectableContractType()`*

```ts
const [type] = await db.select().from(contractTypes)
    .where(eq(contractTypes.id, contractTypeId)).limit(1);                    // 1
if (!type)                                                                    // 2
    throw new NotFoundError("Không tìm thấy loại hợp đồng");                  // 3
if (type.status !== "active")                                                 // 4
    throw new FieldValidationError(
        { contractTypeId: "Loại hợp đồng đã ngừng sử dụng" },
        "Loại hợp đồng đã ngừng sử dụng");                                    // 5
return type;                                                                  // 6
```

**b) Đồ thị dòng điều khiển (CFG)**

Cả hai đơn vị chỉ có điều kiện đơn ⇒ CFG cho C1, C2 (và C3) là cùng một đồ thị.

*(A) `setStatus()`*

```mermaid
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ"| n2[2]
    n1 -->|"S"| n3[3]
    n2 -->|"400 Dữ liệu không hợp lệ"| E(((end)))
    n3 --> n4{4}
    n4 -->|"Đ"| n5[5]
    n4 -->|"S"| n6{6}
    n5 -->|"404 Không tìm thấy loại HĐ"| E
    n6 -->|"Đ"| n7[7]
    n6 -->|"S"| n810["8–10"]
    n7 -->|"400 Loại HĐ đã ở trạng thái này"| E
    n810 --> E
```

Danh sách cạnh: `start→1, 1→2 (Đ), 1→3 (S), 2→end, 3→4, 4→5 (Đ), 4→6 (S), 5→end, 6→7 (Đ), 6→8–10 (S), 7→end, 8–10→end`.

*(B) `getSelectableContractType()`*

```mermaid
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ"| n3[3]
    n2 -->|"S"| n4{4}
    n3 -->|"404 Không tìm thấy loại HĐ"| E(((end)))
    n4 -->|"Đ"| n5[5]
    n4 -->|"S"| n6[6]
    n5 -->|"400 Loại HĐ đã ngừng sử dụng"| E
    n6 --> E
```

Danh sách cạnh: `start→1, 1→2, 2→3 (Đ), 2→4 (S), 3→end, 4→5 (Đ), 4→6 (S), 5→end, 6→end`.

**c) Độ phức tạp cyclomatic V(G)**

- (A): N = 9 (`1, 2, 3, 4, 5, 6, 7, 8–10, end`), E = 11 ⇒ `V(G) = E − N + 2 = 11 − 9 + 2 = 4`. Điểm quyết định {1, 4, 6} ⇒ `V(G) = P + 1 = 3 + 1 = 4` ✓.
- (B): N = 7 (`1…6, end`), E = 8 ⇒ `V(G) = 8 − 7 + 2 = 3`. Điểm quyết định {2, 4} ⇒ `V(G) = 2 + 1 = 3` ✓.

**d) Tập đường cơ sở**

- (A) P1: `1, 3, 4, 6, 8–10, end` (baseline) · P2: `1, 2, end` (lật 1) · P3: `1, 3, 4, 5, end` (lật 4) · P4: `1, 3, 4, 6, 7, end` (lật 6).
- (B) P1: `1, 2, 4, 6, end` (baseline) · P2: `1, 2, 3, end` (lật 2) · P3: `1, 2, 4, 5, end` (lật 4).

**e) Bảng điểm quyết định (C2)**

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
| :--- | :--- | :--- | :--- |
| (A) 1 | `!zodHopLe(params, body)` (`status` ∉ {`active`, `inactive`} hoặc `id` không phải UUID) | WB_UC1.22_03 | WB_UC1.22_01 |
| (A) 4 | `!item` | WB_UC1.22_04 | WB_UC1.22_01 |
| (A) 6 | `item.status === status` | WB_UC1.22_08 | WB_UC1.22_01 |
| (B) 2 | `!type` | WB_UC1.22_06 | WB_UC1.22_05 |
| (B) 4 | `type.status !== "active"` | WB_UC1.22_07 | WB_UC1.22_05 |

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **WB_UC1.22_01** | (A) P1: 1, 3, 4, 6, 8–10, end | Tiền đề: `L1` "Đang sử dụng", đang được dùng bởi `HĐ-2025-102`.<br>`PATCH /api/config/contract-types/{id L1}/status`<br>Body: `{ status: "inactive" }` | `200`; `data.status = "inactive"`; có 1 bản ghi `audit_logs` `UPDATE_STATUS` với `oldValues = { status: "active" }`, `newValues = { status: "inactive" }`; `HĐ-2025-102` giữ nguyên loại `L1`; `L1` không còn trong `/dropdown`. | Đúng như mong đợi | Đạt |
| **WB_UC1.22_02** | (A) P1: 1, 3, 4, 6, 8–10, end | Tiền đề: `L3` "Ngừng sử dụng".<br>Body: `{ status: "active" }` | `200`; `data.status = "active"`; `L3` xuất hiện lại trong `/dropdown`. | Đúng như mong đợi | Đạt |
| **WB_UC1.22_03** | (A) P2: 1, 2, end | `PATCH …/{id L1}/status`<br>Body: `{ status: "deleted" }` | `400`; `error = "Dữ liệu không hợp lệ"`, có `fields.status`; `L1` không đổi. | Đúng như mong đợi | Đạt |
| **WB_UC1.22_04** | (A) P3: 1, 3, 4, 5, end | `PATCH /api/config/contract-types/UUID-0/status`<br>Body: `{ status: "inactive" }` | `404`; `error = "Không tìm thấy loại hợp đồng"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.22_05** | (B) P1: 1, 2, 4, 6, end | `POST /api/employees/{id CB2026101}/contracts`<br>`contractTypeId = L1` ("Đang sử dụng"), `contractNo = HĐ-2026-101`, `signedOn = 2026-10-09`, `effectiveFrom = 2026-10-10`, `effectiveTo = 2027-10-09`, `orgUnitId` = Khoa Công nghệ thông tin | Hàm trả về `L1`, `create` chạy tiếp ⇒ `200`, tạo `HĐ-2026-101`. | Đúng như mong đợi | Đạt |
| **WB_UC1.22_06** | (B) P2: 1, 2, 3, end | Như ca 05, `contractTypeId = UUID-0` | `404`; `error = "Không tìm thấy loại hợp đồng"`; không tạo hợp đồng. | Đúng như mong đợi | Đạt |
| **WB_UC1.22_07** | (B) P3: 1, 2, 4, 5, end | Như ca 05, `contractTypeId = L2` ("Ngừng sử dụng") | `400`; `error = "Loại hợp đồng đã ngừng sử dụng"`, `fields.contractTypeId = "Loại hợp đồng đã ngừng sử dụng"`; không tạo hợp đồng. | Đúng như mong đợi | Đạt |
| **WB_UC1.22_08** | (A) P4: 1, 3, 4, 6, 7, end | Tiền đề: `L3` "Ngừng sử dụng".<br>`PATCH …/{id L3}/status`<br>Body: `{ status: "inactive" }` (trùng trạng thái hiện tại) | `400`; `error = "Loại hợp đồng đã ở trạng thái này"`; không ghi bản ghi `audit_logs` nào. | Đúng như mong đợi | Đạt |
**g) Độ bao phủ**

- (A): C1 = 10/10 câu lệnh = **100%** (ca 01, 03, 04, 08); C2 = 6/6 nhánh = **100%**.
- (B): C1 = 6/6 câu lệnh = **100%** (ca 05, 06, 07); C2 = 4/4 nhánh = **100%**.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.25: THÊM MỚI HỢP ĐỒNG LAO ĐỘNG

*Đơn vị kiểm thử:* `apps/backend/src/modules/contracts/contract.service.ts` – hàm `create()` (dòng 275–312), inline `assertEmployeeEligible()` (dòng 90–134), `getSelectableContractType()` (dòng 54–63), `assertSigningLimit()` (dòng 137–154), `ensureOrgUnitExists()` (dòng 65–72), `ensureContractNoUnique()` (dòng 74–83) và `contract-status.ts` – `isDurationWithin()` (dòng 51–60)

*Dữ liệu nền:* `L1` = `Hợp đồng xác định thời hạn` (12–36 tháng, gia hạn tối đa 1 lần ⇒ ký tối đa 2 lần, chờ gia hạn 30 ngày, Đang sử dụng); `L2` = `Hợp đồng ngắn hạn` (Ngừng sử dụng); `L4` = `Hợp đồng vụ việc` (1–12 tháng, gia hạn tối đa 3 lần, chờ gia hạn 15 ngày, Đang sử dụng). Đơn vị `Khoa Công nghệ thông tin` tồn tại. Payload mặc định: `contractTypeId = L1`, `signedOn = 2026-10-09`, `orgUnitId` = Khoa Công nghệ thông tin.

**a) Mã nguồn và đánh số câu lệnh**

```ts
if (!zodHopLe(req.params, req.body))                                          // 1
    throw new ZodError(...);                                                  // 2
const today = toDateString(new Date());                                       // 3
const [employee] = await db.select({ id, staffCode, fullName, contractStatus, workStatus })
    .from(employees).where(eq(employees.id, employeeId)).limit(1);            // 4
if (!employee)                                                                // 5
    throw new BadRequestError(CANNOT_CREATE_MESSAGE);                         // 6
if (employee.contractStatus === "none" || employee.contractStatus === "renewal_wait") // 7
    return employee;                                                          // → 13
if (employee.contractStatus === "expired" && employee.workStatus !== "terminated")    // 8
    return employee;                                                          // → 13
if (employee.contractStatus === "valid") {                                    // 9
    const [current] = await db.select({ effectiveTo, renewalGraceDays })
        .from(employmentContracts).innerJoin(contractTypes, ...)
        .where(employeeId, status = "valid").orderBy(desc(effectiveTo)).limit(1); // 10
    if (!current || daysBetween(today, current.effectiveTo) <= current.renewalGraceDays) // 11
        return employee;                                                      // → 13
}
throw new BadRequestError(CANNOT_CREATE_MESSAGE);                             // 12
const [type] = await db.select().from(contractTypes)
    .where(eq(contractTypes.id, data.contractTypeId)).limit(1);               // 13
if (!type)                                                                    // 14
    throw new NotFoundError("Không tìm thấy loại hợp đồng");                  // 15
if (type.status !== "active")                                                 // 16
    throw new FieldValidationError({ contractTypeId: "Loại hợp đồng đã ngừng sử dụng" },
        "Loại hợp đồng đã ngừng sử dụng");                                    // 17
const [row] = await db.select({ total: count() }).from(employmentContracts)
    .where(and(eq(employeeId), eq(contractTypeId, type.id)));                 // 18
const signed = row?.total ?? 0;                                               // 19
if (signed >= 1 + type.maxRenewals)                                           // 20
    throw new BadRequestError(CHOOSE_OTHER_TYPE_MESSAGE);                     // 21
const others = await listOtherContracts(employeeId);                          // 22
const overlaps = others.some((c) => data.effectiveFrom <= contractEndDate(c)); // 23
if (overlaps ||
    !isDurationWithin(data.effectiveFrom, data.effectiveTo, type.minMonths, type.maxMonths)) // 24
    throw new BadRequestError(CONTRACT_PERIOD_INVALID_MESSAGE);               // 25
const [unit] = await db.select({ id }).from(orgUnits)
    .where(eq(orgUnits.id, data.orgUnitId)).limit(1);                         // 26
if (!unit)                                                                    // 27
    throw new NotFoundError("Không tìm thấy đơn vị");                         // 28
const [existing] = await db.select({ id }).from(employmentContracts)
    .where(eq(contractNo, data.contractNo)).limit(1);                         // 29
if (existing)                                                                 // 30
    throw new ConflictError("Số hợp đồng đã tồn tại");                        // 31
if (data.effectiveFrom > today)                                               // 32
    status = "not_effective";                                                 // 33
else
    status = "valid";                                                         // 34
const created = await db.transaction(insert employmentContracts
    + writeAudit("CREATE") + recomputeEmployeeContractStatus);                // 35
return created;                                                               // 36
```

Thông báo: `CANNOT_CREATE_MESSAGE = "Không thể tạo hợp đồng mới"`, `CHOOSE_OTHER_TYPE_MESSAGE = "Vui lòng chọn loại hợp đồng khác."`, `CONTRACT_PERIOD_INVALID_MESSAGE = "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"`.

**b) Đồ thị dòng điều khiển (CFG)**

*CFG cho C1, C2* (điều kiện phức hợp 7, 8, 11, 24 là một đỉnh):

```mermaid
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ"| n2[2]
    n1 -->|"S"| n34["3–4"]
    n2 -->|"400 Dữ liệu không hợp lệ"| E(((end)))
    n34 --> n5{5}
    n5 -->|"Đ"| n6[6]
    n5 -->|"S"| n7{7}
    n6 -->|"400 Không thể tạo HĐ mới"| E
    n7 -->|"Đ"| n13[13]
    n7 -->|"S"| n8{8}
    n8 -->|"Đ"| n13
    n8 -->|"S"| n9{9}
    n9 -->|"Đ"| n10[10]
    n9 -->|"S"| n12[12]
    n10 --> n11{11}
    n11 -->|"Đ"| n13
    n11 -->|"S"| n12
    n12 -->|"400 Không thể tạo HĐ mới"| E
    n13 --> n14{14}
    n14 -->|"Đ"| n15[15]
    n14 -->|"S"| n16{16}
    n15 -->|"404 Không tìm thấy loại HĐ"| E
    n16 -->|"Đ"| n17[17]
    n16 -->|"S"| n1819["18–19"]
    n17 -->|"400 Loại HĐ đã ngừng sử dụng"| E
    n1819 --> n20{20}
    n20 -->|"Đ"| n21[21]
    n20 -->|"S"| n2223["22–23"]
    n21 -->|"400 Vui lòng chọn loại HĐ khác"| E
    n2223 --> n24{24}
    n24 -->|"Đ"| n25[25]
    n24 -->|"S"| n26[26]
    n25 -->|"400 Thời gian HĐ không hợp lệ"| E
    n26 --> n27{27}
    n27 -->|"Đ"| n28[28]
    n27 -->|"S"| n29[29]
    n28 -->|"404 Không tìm thấy đơn vị"| E
    n29 --> n30{30}
    n30 -->|"Đ"| n31[31]
    n30 -->|"S"| n32{32}
    n31 -->|"409 Số HĐ đã tồn tại"| E
    n32 -->|"Đ"| n33[33]
    n32 -->|"S"| n34x[34]
    n33 --> n3536["35–36"]
    n34x --> n3536
    n3536 --> E
```

Danh sách cạnh (45 cạnh, không tính `start→1`): `1→2 (Đ), 1→3–4 (S), 2→end, 3–4→5, 5→6 (Đ), 5→7 (S), 6→end, 7→13 (Đ), 7→8 (S), 8→13 (Đ), 8→9 (S), 9→10 (Đ), 9→12 (S), 10→11, 11→13 (Đ), 11→12 (S), 12→end, 13→14, 14→15 (Đ), 14→16 (S), 15→end, 16→17 (Đ), 16→18–19 (S), 17→end, 18–19→20, 20→21 (Đ), 20→22–23 (S), 21→end, 22–23→24, 24→25 (Đ), 24→26 (S), 25→end, 26→27, 27→28 (Đ), 27→29 (S), 28→end, 29→30, 30→31 (Đ), 30→32 (S), 31→end, 32→33 (Đ), 32→34 (S), 33→35–36, 34→35–36, 35–36→end`.

*CFG cho C3* — tách điều kiện con theo đánh giá tắt: `7a: contractStatus === "none"`, `7b: contractStatus === "renewal_wait"`; `8a: contractStatus === "expired"`, `8b: workStatus !== "terminated"`; `11a: !current`, `11b: daysBetween(today, current.effectiveTo) <= current.renewalGraceDays`; `24a: overlaps`, `24b: effectiveTo >= effectiveFrom`, `24c: effectiveTo >= shortestEnd`, `24d: effectiveTo <= longestEnd`.

```mermaid
flowchart TD
    n5{5} -->|"S"| n7a{7a}
    n7a -->|"Đ"| n13[13]
    n7a -->|"S"| n7b{7b}
    n7b -->|"Đ"| n13
    n7b -->|"S"| n8a{8a}
    n8a -->|"Đ"| n8b{8b}
    n8a -->|"S"| n9{9}
    n8b -->|"Đ"| n13
    n8b -->|"S"| n9
    n9 -->|"Đ"| n10[10]
    n9 -->|"S"| n12[12]
    n10 --> n11a{11a}
    n11a -->|"Đ"| n13
    n11a -->|"S"| n11b{11b}
    n11b -->|"Đ"| n13
    n11b -->|"S"| n12
    n12 -->|"400 Không thể tạo HĐ mới"| E(((end)))
    n2223["22–23"] --> n24a{24a}
    n24a -->|"Đ"| n25[25]
    n24a -->|"S"| n24b{24b}
    n24b -->|"S"| n25
    n24b -->|"Đ"| n24c{24c}
    n24c -->|"S"| n25
    n24c -->|"Đ"| n24d{24d}
    n24d -->|"S"| n25
    n24d -->|"Đ"| n26[26]
    n25 -->|"400 Thời gian HĐ không hợp lệ"| E
```

Danh sách cạnh thay đổi: `5→7a (S), 7a→13 (Đ), 7a→7b (S), 7b→13 (Đ), 7b→8a (S), 8a→8b (Đ), 8a→9 (S), 8b→13 (Đ), 8b→9 (S), 10→11a, 11a→13 (Đ), 11a→11b (S), 11b→13 (Đ), 11b→12 (S), 22–23→24a, 24a→25 (Đ), 24a→24b (S), 24b→25 (S), 24b→24c (Đ), 24c→25 (S), 24c→24d (Đ), 24d→25 (S), 24d→26 (Đ)`.

**c) Độ phức tạp cyclomatic V(G)**

- CFG C1/C2: N = 33 (32 đỉnh `1 … 35–36` + end), E = 45 ⇒ `V(G) = 45 − 33 + 2 = 14`. Điểm quyết định {1, 5, 7, 8, 9, 11, 14, 16, 20, 24, 27, 30, 32} = 13 ⇒ `V(G) = 13 + 1 = 14` ✓.
- CFG C3: tách 7, 8 và 11 (mỗi đỉnh +1 đỉnh, +2 cạnh), tách 24 thành 4 đỉnh (+3 đỉnh, +6 cạnh) ⇒ N = 39, E = 57 ⇒ `V(G) = 57 − 39 + 2 = 20`. Điều kiện con = 13 − 4 + 2 + 2 + 2 + 4 = 19 ⇒ `V(G) = 19 + 1 = 20` ✓.

**d) Tập đường cơ sở** (trên CFG C1/C2, baseline = tạo hợp đồng "Chưa có hiệu lực" cho nhân sự "Chưa hợp đồng", sau đó lật lần lượt từng điểm quyết định)

| # | Đường đi | Lật quyết định |
| :--- | :--- | :--- |
| P1 | 1, 3–4, 5, 7, 13, 14, 16, 18–19, 20, 22–23, 24, 26, 27, 29, 30, 32, 33, 35–36, end | baseline |
| P2 | 1, 3–4, 5, 7, 13, 14, 16, 18–19, 20, 22–23, 24, 26, 27, 29, 30, 32, 34, 35–36, end | 32 → S |
| P3 | 1, 2, end | 1 → Đ |
| P4 | 1, 3–4, 5, 6, end | 5 → Đ |
| P5 | 1, 3–4, 5, 7, 8, 13, 14, 16, 18–19, 20, 22–23, 24, 26, 27, 29, 30, 32, 33, 35–36, end | 7 → S (8 Đ) |
| P6 | 1, 3–4, 5, 7, 8, 9, 10, 11, 13, 14, 16, 18–19, 20, 22–23, 24, 26, 27, 29, 30, 32, 33, 35–36, end | 8 → S (9 Đ, 11 Đ) |
| P7 | 1, 3–4, 5, 7, 8, 9, 10, 11, 12, end | 11 → S |
| P8 | 1, 3–4, 5, 7, 8, 9, 12, end | 9 → S |
| P9 | 1, 3–4, 5, 7, 13, 14, 15, end | 14 → Đ |
| P10 | 1, 3–4, 5, 7, 13, 14, 16, 17, end | 16 → Đ |
| P11 | 1, 3–4, 5, 7, 13, 14, 16, 18–19, 20, 21, end | 20 → Đ |
| P12 | 1, 3–4, 5, 7, 13, 14, 16, 18–19, 20, 22–23, 24, 25, end | 24 → Đ |
| P13 | 1, 3–4, 5, 7, 13, 14, 16, 18–19, 20, 22–23, 24, 26, 27, 28, end | 27 → Đ |
| P14 | 1, 3–4, 5, 7, 13, 14, 16, 18–19, 20, 22–23, 24, 26, 27, 29, 30, 31, end | 30 → Đ |

**e) Bảng điểm quyết định (C2)**

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
| :--- | :--- | :--- | :--- |
| 1 | `!zodHopLe(params, body)` | WB_UC1.25_03 | WB_UC1.25_01 |
| 5 | `!employee` | WB_UC1.25_04 | WB_UC1.25_01 |
| 7 | `contractStatus === "none" \|\| contractStatus === "renewal_wait"` | WB_UC1.25_01 | WB_UC1.25_05 |
| 8 | `contractStatus === "expired" && workStatus !== "terminated"` | WB_UC1.25_17 | WB_UC1.25_05 |
| 9 | `contractStatus === "valid"` | WB_UC1.25_05 | WB_UC1.25_07 |
| 11 | `!current \|\| daysBetween(today, current.effectiveTo) <= current.renewalGraceDays` | WB_UC1.25_05 | WB_UC1.25_06 |
| 14 | `!type` | WB_UC1.25_08 | WB_UC1.25_01 |
| 16 | `type.status !== "active"` | WB_UC1.25_09 | WB_UC1.25_01 |
| 20 | `signed >= 1 + type.maxRenewals` | WB_UC1.25_10 | WB_UC1.25_01 |
| 24 | `overlaps \|\| !isDurationWithin(effectiveFrom, effectiveTo, minMonths, maxMonths)` | WB_UC1.25_11 | WB_UC1.25_01 |
| 27 | `!unit` | WB_UC1.25_12 | WB_UC1.25_01 |
| 30 | `existing` | WB_UC1.25_13 | WB_UC1.25_01 |
| 32 | `data.effectiveFrom > today` | WB_UC1.25_01 | WB_UC1.25_02 |

*Bảng điều kiện con (C3)* — trên CFG C3, chỉ tính điều kiện con **thực sự được đánh giá** (đánh giá tắt):

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
| :--- | :--- | :--- | :--- |
| 7a | `contractStatus === "none"` | WB_UC1.25_01 | WB_UC1.25_05 |
| 7b | `contractStatus === "renewal_wait"` | WB_UC1.25_10 | WB_UC1.25_05 |
| 8a | `contractStatus === "expired"` | WB_UC1.25_17 | WB_UC1.25_05 |
| 8b | `workStatus !== "terminated"` | WB_UC1.25_17 | WB_UC1.25_18 |
| 11a | `!current` | WB_UC1.25_16 | WB_UC1.25_05 |
| 11b | `daysBetween(today, current.effectiveTo) <= current.renewalGraceDays` | WB_UC1.25_05 | WB_UC1.25_06 |
| 24a | `overlaps` | WB_UC1.25_11 | WB_UC1.25_01 |
| 24b | `effectiveTo >= effectiveFrom` | WB_UC1.25_01 | WB_UC1.25_19 (chỉ gọi trực tiếp service) |
| 24c | `effectiveTo >= shortestEnd` | WB_UC1.25_01 | WB_UC1.25_14 |
| 24d | `effectiveTo <= longestEnd` | WB_UC1.25_01 | WB_UC1.25_15 |

Giá trị Sai của 24b bị Zod chặn ở đỉnh 1, chỉ phủ được khi gọi trực tiếp `create()` (ca 19).

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **WB_UC1.25_01** | P1: 1, 3–4, 5, 7, 13, 14, 16, 18–19, 20, 22–23, 24, 26, 27, 29, 30, 32, 33, 35–36, end | Tiền đề: `CB2026101` "Chưa hợp đồng" (`none`), chưa có hợp đồng nào.<br>`POST /api/employees/{id CB2026101}/contracts`<br>`contractNo = HĐ-2026-101`, `effectiveFrom = 2026-10-10`, `effectiveTo = 2027-10-09` (12 tháng) | `200`; hợp đồng `HĐ-2026-101` có `status = "not_effective"`; `employees.contractStatus` của CB2026101 = `"not_effective"`; có 1 bản ghi `audit_logs` `CREATE`. | Đúng như mong đợi | Đạt |
| **WB_UC1.25_02** | P2: 1, 3–4, 5, 7, 13, 14, 16, 18–19, 20, 22–23, 24, 26, 27, 29, 30, 32, 34, 35–36, end | Tiền đề: `CB2026102` "Chưa hợp đồng".<br>`contractNo = HĐ-2026-102`, `effectiveFrom = 2026-10-09` (= hôm nay), `effectiveTo = 2027-10-08` | `200`; `status = "valid"`; `employees.contractStatus` = `"valid"`; có bản ghi `CREATE`. | Đúng như mong đợi | Đạt |
| **WB_UC1.25_03** | P3: 1, 2, end | Tiền đề: `CB2026103` "Chưa hợp đồng".<br>`contractNo = HĐ-2026-103`, `effectiveFrom = 2026-10-10`, `effectiveTo = 2026-01-01` | `400`; `error = "Dữ liệu không hợp lệ"`, `fields.effectiveTo = "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"`; không tạo hợp đồng. | Đúng như mong đợi | Đạt |
| **WB_UC1.25_04** | P4: 1, 3–4, 5, 6, end | `POST /api/employees/UUID-0/contracts` với payload hợp lệ như ca 01 | `400`; `error = "Không thể tạo hợp đồng mới"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.25_05** | P6: 1, 3–4, 5, 7, 8, 9, 10, 11, 13, 14, 16, 18–19, 20, 22–23, 24, 26, 27, 29, 30, 32, 33, 35–36, end | Tiền đề: `CB2026105` "Còn hiệu lực", có `HĐ-2025-105` (`L1`, `valid`, `2025-11-09` – `2026-11-08`), còn 30 ngày = thời gian chờ gia hạn 30.<br>`contractNo = HĐ-2026-105`, `effectiveFrom = 2026-11-09`, `effectiveTo = 2027-11-08` | `200`; `HĐ-2026-105` có `status = "not_effective"`; `HĐ-2025-105` vẫn `valid`; `employees.contractStatus` = `"not_effective"` (hợp đồng có ngày hiệu lực mới nhất quyết định). | Đúng như mong đợi | Đạt |
| **WB_UC1.25_06** | P7: 1, 3–4, 5, 7, 8, 9, 10, 11, 12, end | Tiền đề: `CB2026106` "Còn hiệu lực", có `HĐ-2025-106` (`L1`, `valid`, `2025-11-10` – `2026-11-09`), còn 31 ngày.<br>`contractNo = HĐ-2026-106`, `effectiveFrom = 2026-11-10`, `effectiveTo = 2027-11-09` | `400`; `error = "Không thể tạo hợp đồng mới"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.25_07** | P8: 1, 3–4, 5, 7, 8, 9, 12, end | Tiền đề: `CB2026107` "Chưa có hiệu lực" (`not_effective`), có `HĐ-2026-107` (`not_effective`, `2026-10-14` – `2027-10-13`).<br>`contractNo = HĐ-2026-108`, `effectiveFrom = 2027-10-14`, `effectiveTo = 2028-10-13` | `400`; `error = "Không thể tạo hợp đồng mới"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.25_08** | P9: 1, 3–4, 5, 7, 13, 14, 15, end | Tiền đề: `CB2026108` "Chưa hợp đồng".<br>`contractTypeId = UUID-0`, còn lại như ca 01 (`contractNo = HĐ-2026-109`) | `404`; `error = "Không tìm thấy loại hợp đồng"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.25_09** | P10: 1, 3–4, 5, 7, 13, 14, 16, 17, end | Tiền đề: `CB2026109` "Chưa hợp đồng".<br>`contractTypeId = L2` ("Ngừng sử dụng"), `contractNo = HĐ-2026-110` | `400`; `error = "Loại hợp đồng đã ngừng sử dụng"`, `fields.contractTypeId = "Loại hợp đồng đã ngừng sử dụng"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.25_10** | P11: 1, 3–4, 5, 7, 13, 14, 16, 18–19, 20, 21, end | Tiền đề: `CB2026110` "Chờ gia hạn" (`renewal_wait`), đã ký `L1` 2 lần: `HĐ-2024-110` (`expired`, `2024-10-20` – `2025-10-19`), `HĐ-2025-110` (`renewal_wait`, `2025-10-20` – `2026-10-19`).<br>`contractTypeId = L1`, `contractNo = HĐ-2026-111`, `effectiveFrom = 2026-10-20`, `effectiveTo = 2027-10-19` | `400`; `error = "Vui lòng chọn loại hợp đồng khác."`. | Đúng như mong đợi | Đạt |
| **WB_UC1.25_11** | P12: 1, 3–4, 5, 7, 13, 14, 16, 18–19, 20, 22–23, 24, 25, end | Tiền đề: `CB2026111` "Chờ gia hạn", có `HĐ-2025-111` (`L4`, `renewal_wait`, `2025-10-25` – `2026-10-24`).<br>`contractTypeId = L1`, `contractNo = HĐ-2026-112`, `effectiveFrom = 2026-10-24` (= ngày hết hạn HĐ cũ), `effectiveTo = 2027-10-23` | `400`; `error = "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.25_12** | P13: 1, 3–4, 5, 7, 13, 14, 16, 18–19, 20, 22–23, 24, 26, 27, 28, end | Tiền đề: `CB2026112` "Chưa hợp đồng".<br>Như ca 01, `contractNo = HĐ-2026-113`, `orgUnitId = UUID-0` | `404`; `error = "Không tìm thấy đơn vị"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.25_13** | P14: 1, 3–4, 5, 7, 13, 14, 16, 18–19, 20, 22–23, 24, 26, 27, 29, 30, 31, end | Tiền đề: `CB2026113` "Chưa hợp đồng"; `HĐ-2026-101` đã tồn tại (ca 01).<br>Như ca 01, `contractNo = HĐ-2026-101` | `409`; `error = "Số hợp đồng đã tồn tại"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.25_14** | (C3) 1, 3–4, 5, 7a, 13, 14, 16, 18–19, 20, 22–23, 24a, 24b, 24c, 25, end | Tiền đề: `CB2026114` "Chưa hợp đồng".<br>`contractNo = HĐ-2026-114`, `effectiveFrom = 2026-10-10`, `effectiveTo = 2027-09-09` (11 tháng) | `400`; `error = "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.25_15** | (C3) 1, 3–4, 5, 7a, 13, 14, 16, 18–19, 20, 22–23, 24a, 24b, 24c, 24d, 25, end | Tiền đề: `CB2026115` "Chưa hợp đồng".<br>`contractNo = HĐ-2026-115`, `effectiveFrom = 2026-10-10`, `effectiveTo = 2029-11-09` (37 tháng) | `400`; `error = "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.25_16** | (C3) 1, 3–4, 5, 7a, 7b, 8a, 9, 10, 11a, 13, 14, 16, 18–19, 20, 22–23, 24a, 24b, 24c, 24d, 26, 27, 29, 30, 32, 33, 35–36, end | Tiền đề: `CB2026116` có `contractStatus = "valid"` nhưng **không có** hợp đồng nào ở trạng thái `valid` (dữ liệu lệch).<br>`contractNo = HĐ-2026-116`, `effectiveFrom = 2026-10-10`, `effectiveTo = 2027-10-09` | `200`; `status = "not_effective"`; `employees.contractStatus` được tính lại = `"not_effective"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.25_17** | P5: 1, 3–4, 5, 7, 8, 13, 14, 16, 18–19, 20, 22–23, 24, 26, 27, 29, 30, 32, 33, 35–36, end | Tiền đề: `CB2026117` "Hết hiệu lực" (`expired`), "Đang công tác" (`working`); có `HĐ-2025-117` (`L1`, `expired`, `2025-10-09` – `2027-10-08`, đã chấm dứt trước hạn `terminatedOn = 2026-09-30`).<br>`contractNo = HĐ-2026-117`, `effectiveFrom = 2026-10-10`, `effectiveTo = 2027-10-09` | `200`; `status = "not_effective"`; `employees.contractStatus` = `"not_effective"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.25_18** | (C3) 1, 3–4, 5, 7a, 7b, 8a, 8b, 9, 12, end | Tiền đề: `CB2026118` "Hết hiệu lực" (`expired`), "Đã thôi việc" (`terminated`); có `HĐ-2025-118` (`L1`, `expired`, `2025-09-09` – `2026-09-08`).<br>Như ca 01, `contractNo = HĐ-2026-118` | `400`; `error = "Không thể tạo hợp đồng mới"`; không tạo hợp đồng. | Đúng như mong đợi | Đạt |
| **WB_UC1.25_19** | (C3) 3–4, 5, 7a, 13, 14, 16, 18–19, 20, 22–23, 24a, 24b, 25, end | Tiền đề: `CB2026119` "Chưa hợp đồng".<br>Gọi trực tiếp `create(id CB2026119, { contractTypeId: L1, contractNo: "HĐ-2026-119", signedOn: "2026-10-09", effectiveFrom: "2026-10-19", effectiveTo: "2026-10-14", orgUnitId }, actorUserId)` (bỏ qua middleware Zod) | Ném `BadRequestError` (`statusCode = 400`) `"Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"`; không tạo hợp đồng. | Đúng như mong đợi | Không thực thi được qua API (Zod chặn ở đỉnh 1); kiểm thử bằng gọi trực tiếp service. Đạt |
**g) Độ bao phủ**

- C1 = 36/36 câu lệnh = **100%**.
- C2 = 26/26 nhánh = **100%**.
- C3 = 19/20 = **95%** qua API; **100%** khi thêm ca 19 gọi trực tiếp service.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.27: CHỈNH SỬA HỢP ĐỒNG LAO ĐỘNG CHƯA CÓ HIỆU LỰC

*Đơn vị kiểm thử:* `apps/backend/src/modules/contracts/contract.service.ts` – hàm `update()` (dòng 315–372), inline `getByIdForEmployee()` (dòng 187–198), `getSelectableContractType()` / `getContractType()` (dòng 43–63), `assertSigningLimit()` (dòng 137–154), `ensureOrgUnitExists()` (dòng 65–72), `ensureContractNoUnique()` (dòng 74–83), `isDurationWithin()` (`contract-status.ts` dòng 51–60)

*Dữ liệu nền:* như UC 1.25. Hợp đồng gốc: `CB2026130` chỉ có `HĐ-2026-130` (`L1`, `not_effective`, `2026-10-19` – `2028-10-18`, Khoa Công nghệ thông tin). Route: `PUT /api/employees/{employeeId}/contracts/{contractId}`.

**a) Mã nguồn và đánh số câu lệnh**

```ts
if (!zodHopLe(req.params, req.body))                                          // 1
    throw new ZodError(...);                                                  // 2
const today = toDateString(new Date());                                       // 3
const [current] = await db.select().from(employmentContracts)
    .where(and(eq(id), eq(employeeId)));                                      // 4
if (!current)                                                                 // 5
    throw new NotFoundError("Không tìm thấy hợp đồng");                       // 6
if (current.status !== "not_effective" || current.effectiveFrom <= today)     // 7
    throw new BadRequestError(EDIT_NOT_EFFECTIVE_ONLY_MESSAGE);               // 8
const next = { ...current, ...data };                                         // 9
if (next.effectiveFrom <= today)                                              // 10
    throw new FieldValidationError({ effectiveFrom: EFFECTIVE_AFTER_TODAY_MESSAGE },
        EFFECTIVE_AFTER_TODAY_MESSAGE);                                       // 11
if (next.contractTypeId !== current.contractTypeId) {                         // 12
    const [type] = await db.select().from(contractTypes)
        .where(eq(contractTypes.id, next.contractTypeId)).limit(1);           // 13
    if (!type)                                                                // 14
        throw new NotFoundError("Không tìm thấy loại hợp đồng");              // 15
    if (type.status !== "active")                                             // 16
        throw new FieldValidationError({ contractTypeId: "Loại hợp đồng đã ngừng sử dụng" },
            "Loại hợp đồng đã ngừng sử dụng");                                // 17
    const [row] = await db.select({ total: count() }).from(employmentContracts)
        .where(employeeId, contractTypeId = type.id, id <> id);               // 18
    const signed = row?.total ?? 0;                                           // 19
    if (signed >= 1 + type.maxRenewals)                                       // 20
        throw new BadRequestError(CHOOSE_OTHER_TYPE_MESSAGE);                 // 21
} else {
    type = await getContractType(next.contractTypeId);                        // 22
}
const others = await listOtherContracts(employeeId, id);                      // 23
const overlaps = others.some((c) =>
    next.effectiveFrom <= contractEndDate(c) && c.effectiveFrom <= next.effectiveTo); // 24
if (overlaps ||
    !isDurationWithin(next.effectiveFrom, next.effectiveTo, type.minMonths, type.maxMonths)) // 25
    throw new BadRequestError(CONTRACT_PERIOD_INVALID_MESSAGE);               // 26
if (data.orgUnitId) {                                                         // 27
    const [unit] = await db.select({ id }).from(orgUnits)
        .where(eq(orgUnits.id, data.orgUnitId)).limit(1);                     // 28
    if (!unit)                                                                // 29
        throw new NotFoundError("Không tìm thấy đơn vị");                     // 30
}
if (data.contractNo) {                                                        // 31
    const [existing] = await db.select({ id }).from(employmentContracts)
        .where(contractNo = data.contractNo, id <> id).limit(1);              // 32
    if (existing)                                                             // 33
        throw new ConflictError("Số hợp đồng đã tồn tại");                    // 34
}
const updated = await db.transaction(update employmentContracts
    + writeAudit("UPDATE") + recomputeEmployeeContractStatus);                // 35
return updated;                                                               // 36
```

Thông báo: `EDIT_NOT_EFFECTIVE_ONLY_MESSAGE = "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."`, `EFFECTIVE_AFTER_TODAY_MESSAGE = "Ngày hiệu lực phải sau ngày hiện tại"`, `CHOOSE_OTHER_TYPE_MESSAGE = "Vui lòng chọn loại hợp đồng khác."`.

**b) Đồ thị dòng điều khiển (CFG)**

*CFG cho C1, C2:*

```mermaid
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ"| n2[2]
    n1 -->|"S"| n34["3–4"]
    n2 -->|"400 Dữ liệu không hợp lệ"| E(((end)))
    n34 --> n5{5}
    n5 -->|"Đ"| n6[6]
    n5 -->|"S"| n7{7}
    n6 -->|"404 Không tìm thấy HĐ"| E
    n7 -->|"Đ"| n8[8]
    n7 -->|"S"| n9[9]
    n8 -->|"400 Chỉ được sửa HĐ chưa có hiệu lực"| E
    n9 --> n10{10}
    n10 -->|"Đ"| n11[11]
    n10 -->|"S"| n12{12}
    n11 -->|"400 Ngày hiệu lực phải sau hôm nay"| E
    n12 -->|"Đ"| n13[13]
    n12 -->|"S"| n22[22]
    n13 --> n14{14}
    n14 -->|"Đ"| n15[15]
    n14 -->|"S"| n16{16}
    n15 -->|"404 Không tìm thấy loại HĐ"| E
    n16 -->|"Đ"| n17[17]
    n16 -->|"S"| n1819["18–19"]
    n17 -->|"400 Loại HĐ đã ngừng sử dụng"| E
    n1819 --> n20{20}
    n20 -->|"Đ"| n21[21]
    n20 -->|"S"| n2324["23–24"]
    n21 -->|"400 Vui lòng chọn loại HĐ khác"| E
    n22 --> n2324
    n2324 --> n25{25}
    n25 -->|"Đ"| n26[26]
    n25 -->|"S"| n27{27}
    n26 -->|"400 Thời gian HĐ không hợp lệ"| E
    n27 -->|"Đ"| n28[28]
    n27 -->|"S"| n31{31}
    n28 --> n29{29}
    n29 -->|"Đ"| n30[30]
    n29 -->|"S"| n31
    n30 -->|"404 Không tìm thấy đơn vị"| E
    n31 -->|"Đ"| n32[32]
    n31 -->|"S"| n3536["35–36"]
    n32 --> n33{33}
    n33 -->|"Đ"| n34x[34]
    n33 -->|"S"| n3536
    n34x -->|"409 Số HĐ đã tồn tại"| E
    n3536 --> E
```

Danh sách cạnh (45 cạnh, không tính `start→1`): `1→2 (Đ), 1→3–4 (S), 2→end, 3–4→5, 5→6 (Đ), 5→7 (S), 6→end, 7→8 (Đ), 7→9 (S), 8→end, 9→10, 10→11 (Đ), 10→12 (S), 11→end, 12→13 (Đ), 12→22 (S), 13→14, 14→15 (Đ), 14→16 (S), 15→end, 16→17 (Đ), 16→18–19 (S), 17→end, 18–19→20, 20→21 (Đ), 20→23–24 (S), 21→end, 22→23–24, 23–24→25, 25→26 (Đ), 25→27 (S), 26→end, 27→28 (Đ), 27→31 (S), 28→29, 29→30 (Đ), 29→31 (S), 30→end, 31→32 (Đ), 31→35–36 (S), 32→33, 33→34 (Đ), 33→35–36 (S), 34→end, 35–36→end`.

*CFG cho C3* — tách đỉnh 7 → `7a: current.status !== "not_effective"`, `7b: current.effectiveFrom <= today` (dạng `A || B`); đỉnh 25 → `25a: overlaps`, `25b: next.effectiveTo >= next.effectiveFrom`, `25c: next.effectiveTo >= shortestEnd`, `25d: next.effectiveTo <= longestEnd` (dạng `A || !(B && C && D)`). Các đỉnh khác giữ nguyên.

```mermaid
flowchart TD
    n5{5} -->|"S"| n7a{7a}
    n7a -->|"Đ"| n8[8]
    n7a -->|"S"| n7b{7b}
    n7b -->|"Đ"| n8
    n7b -->|"S"| n9[9]
    n8 -->|"400 Chỉ được sửa HĐ chưa có hiệu lực"| E(((end)))
    n2324["23–24"] --> n25a{25a}
    n25a -->|"Đ"| n26[26]
    n25a -->|"S"| n25b{25b}
    n25b -->|"S"| n26
    n25b -->|"Đ"| n25c{25c}
    n25c -->|"S"| n26
    n25c -->|"Đ"| n25d{25d}
    n25d -->|"S"| n26
    n25d -->|"Đ"| n27{27}
    n26 -->|"400 Thời gian HĐ không hợp lệ"| E
```

Danh sách cạnh thay đổi: `5→7a (S), 7a→8 (Đ), 7a→7b (S), 7b→8 (Đ), 7b→9 (S), 23–24→25a, 25a→26 (Đ), 25a→25b (S), 25b→26 (S), 25b→25c (Đ), 25c→26 (S), 25c→25d (Đ), 25d→26 (S), 25d→27 (Đ)`.

**c) Độ phức tạp cyclomatic V(G)**

- CFG C1/C2: N = 33 (32 đỉnh `1 … 35–36` + end), E = 45 ⇒ `V(G) = 45 − 33 + 2 = 14`. Điểm quyết định {1, 5, 7, 10, 12, 14, 16, 20, 25, 27, 29, 31, 33} = 13 ⇒ `V(G) = 13 + 1 = 14` ✓.
- CFG C3: tách 7 (+1 đỉnh, +2 cạnh), tách 25 (+3 đỉnh, +6 cạnh) ⇒ N = 37, E = 53 ⇒ `V(G) = 53 − 37 + 2 = 18`. Điều kiện con = 13 − 2 + 2 + 4 = 17 ⇒ `V(G) = 17 + 1 = 18` ✓.

**d) Tập đường cơ sở** (baseline = sửa thành công có đổi loại hợp đồng, đổi đơn vị và đổi số hợp đồng)

| # | Đường đi | Lật quyết định |
| :--- | :--- | :--- |
| P1 | 1, 3–4, 5, 7, 9, 10, 12, 13, 14, 16, 18–19, 20, 23–24, 25, 27, 28, 29, 31, 32, 33, 35–36, end | baseline |
| P2 | 1, 3–4, 5, 7, 9, 10, 12, 22, 23–24, 25, 27, 28, 29, 31, 32, 33, 35–36, end | 12 → S |
| P3 | 1, 3–4, 5, 7, 9, 10, 12, 13, 14, 16, 18–19, 20, 23–24, 25, 27, 31, 32, 33, 35–36, end | 27 → S |
| P4 | 1, 3–4, 5, 7, 9, 10, 12, 13, 14, 16, 18–19, 20, 23–24, 25, 27, 28, 29, 31, 35–36, end | 31 → S |
| P5 | 1, 2, end | 1 → Đ |
| P6 | 1, 3–4, 5, 6, end | 5 → Đ |
| P7 | 1, 3–4, 5, 7, 8, end | 7 → Đ |
| P8 | 1, 3–4, 5, 7, 9, 10, 11, end | 10 → Đ |
| P9 | 1, 3–4, 5, 7, 9, 10, 12, 13, 14, 15, end | 14 → Đ |
| P10 | 1, 3–4, 5, 7, 9, 10, 12, 13, 14, 16, 17, end | 16 → Đ |
| P11 | 1, 3–4, 5, 7, 9, 10, 12, 13, 14, 16, 18–19, 20, 21, end | 20 → Đ |
| P12 | 1, 3–4, 5, 7, 9, 10, 12, 22, 23–24, 25, 26, end | 25 → Đ (đi qua nhánh 12 = S) |
| P13 | 1, 3–4, 5, 7, 9, 10, 12, 13, 14, 16, 18–19, 20, 23–24, 25, 27, 28, 29, 30, end | 29 → Đ |
| P14 | 1, 3–4, 5, 7, 9, 10, 12, 13, 14, 16, 18–19, 20, 23–24, 25, 27, 28, 29, 31, 32, 33, 34, end | 33 → Đ |

**e) Bảng điểm quyết định (C2)**

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
| :--- | :--- | :--- | :--- |
| 1 | `!zodHopLe(params, body)` | WB_UC1.27_05 | WB_UC1.27_01 |
| 5 | `!current` | WB_UC1.27_06 | WB_UC1.27_01 |
| 7 | `current.status !== "not_effective" \|\| current.effectiveFrom <= today` | WB_UC1.27_07 | WB_UC1.27_01 |
| 10 | `next.effectiveFrom <= today` | WB_UC1.27_08 | WB_UC1.27_01 |
| 12 | `next.contractTypeId !== current.contractTypeId` | WB_UC1.27_01 | WB_UC1.27_02 |
| 14 | `!type` | WB_UC1.27_09 | WB_UC1.27_01 |
| 16 | `type.status !== "active"` | WB_UC1.27_10 | WB_UC1.27_01 |
| 20 | `signed >= 1 + type.maxRenewals` | WB_UC1.27_11 | WB_UC1.27_01 |
| 25 | `overlaps \|\| !isDurationWithin(next.effectiveFrom, next.effectiveTo, minMonths, maxMonths)` | WB_UC1.27_12 | WB_UC1.27_01 |
| 27 | `data.orgUnitId` | WB_UC1.27_01 | WB_UC1.27_03 |
| 29 | `!unit` | WB_UC1.27_13 | WB_UC1.27_01 |
| 31 | `data.contractNo` | WB_UC1.27_01 | WB_UC1.27_04 |
| 33 | `existing` | WB_UC1.27_14 | WB_UC1.27_01 |

*Bảng điều kiện con (C3):*

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
| :--- | :--- | :--- | :--- |
| 7a | `current.status !== "not_effective"` | WB_UC1.27_07 | WB_UC1.27_01 |
| 7b | `current.effectiveFrom <= today` | WB_UC1.27_15 | WB_UC1.27_01 |
| 25a | `overlaps` | WB_UC1.27_12 | WB_UC1.27_01 |
| 25b | `next.effectiveTo >= next.effectiveFrom` | WB_UC1.27_01 | WB_UC1.27_16 |
| 25c | `next.effectiveTo >= shortestEnd` | WB_UC1.27_01 | WB_UC1.27_17 |
| 25d | `next.effectiveTo <= longestEnd` | WB_UC1.27_01 | WB_UC1.27_18 |

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **WB_UC1.27_01** | P1: 1, 3–4, 5, 7, 9, 10, 12, 13, 14, 16, 18–19, 20, 23–24, 25, 27, 28, 29, 31, 32, 33, 35–36, end | Hợp đồng gốc `HĐ-2026-130`.<br>Body: `contractTypeId = L4`, `effectiveTo = 2027-10-18`, `orgUnitId` = Phòng Tổ chức cán bộ, `contractNo = HĐ-2026-130A` | `200`; hợp đồng có loại `L4`, hết hạn `2027-10-18`, đơn vị Phòng Tổ chức cán bộ, số `HĐ-2026-130A`; vẫn `status = "not_effective"`; có bản ghi `audit_logs` `UPDATE`. | Đúng như mong đợi | Đạt |
| **WB_UC1.27_02** | P2: 1, 3–4, 5, 7, 9, 10, 12, 22, 23–24, 25, 27, 28, 29, 31, 32, 33, 35–36, end | Hợp đồng gốc.<br>Body: `orgUnitId` = Phòng Tổ chức cán bộ, `contractNo = HĐ-2026-130B` (giữ loại `L1`) | `200`; đơn vị và số hợp đồng được cập nhật; vẫn `not_effective`; có bản ghi `UPDATE`. | Đúng như mong đợi | Đạt |
| **WB_UC1.27_03** | P3: 1, 3–4, 5, 7, 9, 10, 12, 13, 14, 16, 18–19, 20, 23–24, 25, 27, 31, 32, 33, 35–36, end | Hợp đồng gốc.<br>Body: `contractTypeId = L4`, `effectiveTo = 2027-10-18`, `contractNo = HĐ-2026-130C` | `200`; loại, ngày hết hạn, số hợp đồng được cập nhật; đơn vị giữ nguyên. | Đúng như mong đợi | Đạt |
| **WB_UC1.27_04** | P4: 1, 3–4, 5, 7, 9, 10, 12, 13, 14, 16, 18–19, 20, 23–24, 25, 27, 28, 29, 31, 35–36, end | Hợp đồng gốc.<br>Body: `contractTypeId = L4`, `effectiveTo = 2027-10-18`, `orgUnitId` = Phòng Tổ chức cán bộ | `200`; loại, ngày hết hạn, đơn vị được cập nhật; số hợp đồng giữ `HĐ-2026-130`. | Đúng như mong đợi | Đạt |
| **WB_UC1.27_05** | P5: 1, 2, end | Hợp đồng gốc.<br>Body: `{ contractNo: "" }` | `400`; `error = "Dữ liệu không hợp lệ"`, `fields.contractNo = "Số hợp đồng không được để trống"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.27_06** | P6: 1, 3–4, 5, 6, end | `PUT /api/employees/{id CB2026130}/contracts/{id HĐ-2026-101}` (`HĐ-2026-101` thuộc CB2026101)<br>Body: `{ contentHtml: "Bổ sung điều khoản" }` | `404`; `error = "Không tìm thấy hợp đồng"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.27_07** | P7: 1, 3–4, 5, 7, 8, end | Tiền đề: `CB2026131` có `HĐ-2025-131` (`valid`, `2025-10-01` – `2027-09-30`).<br>Body: `{ contentHtml: "Sửa đổi mô tả công việc" }` | `400`; `error = "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."`; hợp đồng không đổi. | Đúng như mong đợi | Đạt |
| **WB_UC1.27_08** | P8: 1, 3–4, 5, 7, 9, 10, 11, end | Hợp đồng gốc.<br>Body: `effectiveFrom = 2026-10-09` (= hôm nay), `effectiveTo = 2028-10-08` | `400`; `error = "Ngày hiệu lực phải sau ngày hiện tại"`, `fields.effectiveFrom = "Ngày hiệu lực phải sau ngày hiện tại"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.27_09** | P9: 1, 3–4, 5, 7, 9, 10, 12, 13, 14, 15, end | Hợp đồng gốc.<br>Body: `{ contractTypeId: UUID-0 }` | `404`; `error = "Không tìm thấy loại hợp đồng"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.27_10** | P10: 1, 3–4, 5, 7, 9, 10, 12, 13, 14, 16, 17, end | Hợp đồng gốc.<br>Body: `{ contractTypeId: L2 }` ("Ngừng sử dụng") | `400`; `error = "Loại hợp đồng đã ngừng sử dụng"`, `fields.contractTypeId = "Loại hợp đồng đã ngừng sử dụng"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.27_11** | P11: 1, 3–4, 5, 7, 9, 10, 12, 13, 14, 16, 18–19, 20, 21, end | Tiền đề: `CB2026132` đã ký `L1` 2 lần: `HĐ-2022-132` (`expired`, `2022-10-19` – `2024-10-18`), `HĐ-2024-132` (`renewal_wait`, `2024-10-19` – `2026-10-18`); hợp đồng cần sửa `HĐ-2026-132` (`L4`, `not_effective`, `2026-10-19` – `2027-10-18`).<br>Body: `contractTypeId = L1`, `effectiveTo = 2028-10-18` | `400`; `error = "Vui lòng chọn loại hợp đồng khác."`. | Đúng như mong đợi | Đạt |
| **WB_UC1.27_12** | P12: 1, 3–4, 5, 7, 9, 10, 12, 22, 23–24, 25, 26, end | Tiền đề: `CB2026133` có `HĐ-2025-133` (`L4`, `valid`, `2025-10-15` – `2026-10-14`) và `HĐ-2026-133` (`L1`, `not_effective`, `2026-10-15` – `2028-10-14`).<br>Sửa `HĐ-2026-133`, body: `effectiveFrom = 2026-10-14`, `effectiveTo = 2028-10-13` | `400`; `error = "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"`; hợp đồng không đổi. | Đúng như mong đợi | Đạt |
| **WB_UC1.27_13** | P13: 1, 3–4, 5, 7, 9, 10, 12, 13, 14, 16, 18–19, 20, 23–24, 25, 27, 28, 29, 30, end | Hợp đồng gốc.<br>Body như ca 01 nhưng `orgUnitId = UUID-0`, `contractNo = HĐ-2026-130D` | `404`; `error = "Không tìm thấy đơn vị"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.27_14** | P14: 1, 3–4, 5, 7, 9, 10, 12, 13, 14, 16, 18–19, 20, 23–24, 25, 27, 28, 29, 31, 32, 33, 34, end | Tiền đề: `HĐ-2026-101` tồn tại (của CB2026101).<br>Body như ca 01 nhưng `contractNo = HĐ-2026-101` | `409`; `error = "Số hợp đồng đã tồn tại"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.27_15** | (C3) 1, 3–4, 5, 7a, 7b, 8, end | Tiền đề: `CB2026134` có `HĐ-2026-134` vẫn `not_effective` nhưng `effectiveFrom = 2026-10-09` (đã đến ngày hiệu lực, job chưa chạy).<br>Body: `{ contentHtml: "Sửa đổi mô tả công việc" }` | `400`; `error = "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."`. | Đúng như mong đợi | Đạt |
| **WB_UC1.27_16** | (C3) 1, 3–4, 5, 7a, 7b, 9, 10, 12, 22, 23–24, 25a, 25b, 26, end | Hợp đồng gốc.<br>Body: `{ effectiveTo: "2026-10-01" }` (chỉ gửi ngày hết hạn, sớm hơn ngày hiệu lực hiện tại `2026-10-19`) | `400`; `error = "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.27_17** | (C3) 1, 3–4, 5, 7a, 7b, 9, 10, 12, 22, 23–24, 25a, 25b, 25c, 26, end | Hợp đồng gốc.<br>Body: `{ effectiveTo: "2027-09-18" }` (11 tháng) | `400`; `error = "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.27_18** | (C3) 1, 3–4, 5, 7a, 7b, 9, 10, 12, 22, 23–24, 25a, 25b, 25c, 25d, 26, end | Hợp đồng gốc.<br>Body: `{ effectiveTo: "2029-11-18" }` (37 tháng) | `400`; `error = "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"`. | Đúng như mong đợi | Đạt |
**g) Độ bao phủ**

- C1 = 36/36 câu lệnh = **100%**.
- C2 = 26/26 nhánh = **100%**.
- C3 = 12/12 giá trị điều kiện con = **100%** (thêm ca 15–18).

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.28: CHẤM DỨT HỢP ĐỒNG LAO ĐỘNG TRƯỚC HẠN

*Đơn vị kiểm thử:* `apps/backend/src/modules/contracts/contract.service.ts` – hàm `terminate()` (dòng 375–425), inline `getByIdForEmployee()` (dòng 187–198)

*Dữ liệu nền:* `CB2026120` chỉ có `HĐ-2025-120` (`L1`, `valid`, `2025-10-01` – `2027-09-30`). Route: `POST /api/employees/{employeeId}/contracts/{contractId}/terminate`.

**a) Mã nguồn và đánh số câu lệnh**

```ts
if (!zodHopLe(req.params, req.body))                                          // 1
    throw new ZodError(...);                                                  // 2
const [current] = await db.select().from(employmentContracts)
    .where(and(eq(id), eq(employeeId)));                                      // 3
if (!current)                                                                 // 4
    throw new NotFoundError("Không tìm thấy hợp đồng");                       // 5
if (current.status !== "valid")                                               // 6
    throw new BadRequestError(TERMINATE_VALID_ONLY_MESSAGE);                  // 7
if (data.terminatedOn < current.effectiveFrom || data.terminatedOn >= current.effectiveTo) { // 8
    const message = "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"; // 9
    throw new FieldValidationError({ terminatedOn: message }, message);       // 10
}
return db.transaction(async (tx) => {
    const [contract] = await tx.update(employmentContracts)
        .set({ status: "expired", terminatedOn: data.terminatedOn,
               terminationReason: data.reason, updatedAt: new Date() })
        .where(eq(employmentContracts.id, id)).returning();                   // 11
    await writeAudit(tx, actorUserId, "TERMINATE", id, { status: current.status },
        { status: contract.status, terminatedOn: data.terminatedOn, reason: data.reason }); // 12
    await recomputeEmployeeContractStatus(tx, employeeId);                    // 13
    const [remaining] = await tx.select({ total: count() }).from(employmentContracts)
        .where(and(eq(employeeId), inArray(status, ["valid", "renewal_wait"]))); // 14
    return { contract, noValidContractLeft: (remaining?.total ?? 0) === 0 };  // 15
});
```

`TERMINATE_VALID_ONLY_MESSAGE = "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"`.

**b) Đồ thị dòng điều khiển (CFG)**

*CFG cho C1, C2:*

```mermaid
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ"| n2[2]
    n1 -->|"S"| n3[3]
    n2 -->|"400 Dữ liệu không hợp lệ"| E(((end)))
    n3 --> n4{4}
    n4 -->|"Đ"| n5[5]
    n4 -->|"S"| n6{6}
    n5 -->|"404 Không tìm thấy HĐ"| E
    n6 -->|"Đ"| n7[7]
    n6 -->|"S"| n8{8}
    n7 -->|"400 Chỉ chấm dứt HĐ còn hiệu lực"| E
    n8 -->|"Đ"| n910["9–10"]
    n8 -->|"S"| n1115["11–15"]
    n910 -->|"400 Ngày chấm dứt ngoài thời hạn"| E
    n1115 --> E
```

Danh sách cạnh (14 cạnh, không tính `start→1`): `1→2 (Đ), 1→3 (S), 2→end, 3→4, 4→5 (Đ), 4→6 (S), 5→end, 6→7 (Đ), 6→8 (S), 7→end, 8→9–10 (Đ), 8→11–15 (S), 9–10→end, 11–15→end`.

*CFG cho C3* — tách đỉnh 8 (`A || B`) thành `8a: terminatedOn < effectiveFrom`, `8b: terminatedOn >= effectiveTo`:

```mermaid
flowchart TD
    n6{6} -->|"S"| n8a{8a}
    n8a -->|"Đ"| n910["9–10"]
    n8a -->|"S"| n8b{8b}
    n8b -->|"Đ"| n910
    n8b -->|"S"| n1115["11–15"]
    n910 -->|"400 Ngày chấm dứt ngoài thời hạn"| E(((end)))
    n1115 --> E
```

Danh sách cạnh thay đổi: `6→8a (S), 8a→9–10 (Đ), 8a→8b (S), 8b→9–10 (Đ), 8b→11–15 (S)`.

**c) Độ phức tạp cyclomatic V(G)**

- CFG C1/C2: N = 11 (`1, 2, 3, 4, 5, 6, 7, 8, 9–10, 11–15, end`), E = 14 ⇒ `V(G) = 14 − 11 + 2 = 5`. Điểm quyết định {1, 4, 6, 8} ⇒ `V(G) = 4 + 1 = 5` ✓.
- CFG C3: N = 12, E = 16 ⇒ `V(G) = 16 − 12 + 2 = 6`. Điều kiện con {1, 4, 6, 8a, 8b} ⇒ `V(G) = 5 + 1 = 6` ✓.

**d) Tập đường cơ sở**

| # | Đường đi | Lật quyết định |
| :--- | :--- | :--- |
| P1 | 1, 3, 4, 6, 8, 11–15, end | baseline (chấm dứt thành công) |
| P2 | 1, 2, end | 1 → Đ |
| P3 | 1, 3, 4, 5, end | 4 → Đ |
| P4 | 1, 3, 4, 6, 7, end | 6 → Đ |
| P5 | 1, 3, 4, 6, 8, 9–10, end | 8 → Đ |

**e) Bảng điểm quyết định (C2)**

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
| :--- | :--- | :--- | :--- |
| 1 | `!zodHopLe(params, body)` | WB_UC1.28_02 | WB_UC1.28_01 |
| 4 | `!current` | WB_UC1.28_03 | WB_UC1.28_01 |
| 6 | `current.status !== "valid"` | WB_UC1.28_04 | WB_UC1.28_01 |
| 8 | `data.terminatedOn < current.effectiveFrom \|\| data.terminatedOn >= current.effectiveTo` | WB_UC1.28_05 | WB_UC1.28_01 |

*Bảng điều kiện con (C3):*

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
| :--- | :--- | :--- | :--- |
| 8a | `data.terminatedOn < current.effectiveFrom` | WB_UC1.28_06 | WB_UC1.28_01 |
| 8b | `data.terminatedOn >= current.effectiveTo` | WB_UC1.28_05, WB_UC1.28_08 | WB_UC1.28_01 |

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **WB_UC1.28_01** | P1: 1, 3, 4, 6, 8, 11–15, end | Chấm dứt `HĐ-2025-120` của CB2026120.<br>Body: `terminatedOn = 2026-10-09`, `reason = "Nhân sự xin nghỉ việc theo nguyện vọng"` | `200`; `data.contract.status = "expired"`, lưu `terminatedOn = 2026-10-09` và lý do; `data.noValidContractLeft = true` (gợi ý UC 1.33); `employees.contractStatus` = `"expired"`; có 1 bản ghi `audit_logs` `TERMINATE`. | Đúng như mong đợi | Đạt |
| **WB_UC1.28_02** | P2: 1, 2, end | Lần 1: body `{ reason: "Chấm dứt theo thỏa thuận" }` (thiếu ngày)<br>Lần 2: body `{ terminatedOn: "2026-10-09", reason: "  " }` | `400`, `error = "Dữ liệu không hợp lệ"`; Lần 1 `fields.terminatedOn = "Ngày chấm dứt trước hạn không được để trống"`; Lần 2 `fields.reason = "Lý do chấm dứt không được để trống"`; `HĐ-2025-120` vẫn `valid`. | Đúng như mong đợi | Đạt |
| **WB_UC1.28_03** | P3: 1, 3, 4, 5, end | `POST /api/employees/{id CB2026120}/contracts/UUID-0/terminate`<br>Body: `terminatedOn = 2026-10-09`, `reason = "Chấm dứt theo thỏa thuận"` | `404`; `error = "Không tìm thấy hợp đồng"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.28_04** | P4: 1, 3, 4, 6, 7, end | Tiền đề: `CB2026122` có `HĐ-2026-123` (`not_effective`, `2026-10-19` – `2028-10-18`).<br>Body: `terminatedOn = 2026-10-20`, `reason = "Chấm dứt theo thỏa thuận"` | `400`; `error = "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"`; `HĐ-2026-123` giữ `not_effective`. | Đúng như mong đợi | Đạt |
| **WB_UC1.28_05** | P5: 1, 3, 4, 6, 8, 9–10, end<br>(C3: …, 8a, 8b, 9–10, end) | Chấm dứt `HĐ-2025-120`.<br>Body: `terminatedOn = 2027-10-01` (sau ngày hết hạn `2027-09-30`), `reason = "Chấm dứt theo thỏa thuận"` | `400`; `error = "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"`, `fields.terminatedOn` cùng nội dung; hợp đồng không đổi. | Đúng như mong đợi | Đạt |
| **WB_UC1.28_06** | (C3) 1, 3, 4, 6, 8a, 9–10, end | Chấm dứt `HĐ-2025-120`.<br>Body: `terminatedOn = 2025-09-30` (trước ngày hiệu lực `2025-10-01`), `reason = "Chấm dứt theo thỏa thuận"` | `400`; `error = "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"`; hợp đồng không đổi. | Đúng như mong đợi | Đạt |
| **WB_UC1.28_07** | P1: 1, 3, 4, 6, 8, 11–15, end | Tiền đề: `CB2026121` có 2 hợp đồng `valid`: `HĐ-2025-121` (`L1`, `2025-10-01` – `2027-09-30`) và `HĐ-2026-122` (`L4`, `2026-09-29` – `2027-09-28`).<br>Chấm dứt `HĐ-2025-121`, body: `terminatedOn = 2026-10-09`, `reason = "Chấm dứt theo thỏa thuận"` | `200`; `HĐ-2025-121` → `expired`; `data.noValidContractLeft = false` (không gợi ý UC 1.33); `HĐ-2026-122` vẫn `valid`; `employees.contractStatus` = `"valid"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.28_08** | P5: 1, 3, 4, 6, 8, 9–10, end<br>(C3: …, 8a, 8b, 9–10, end) | Chấm dứt `HĐ-2025-120`.<br>Body: `terminatedOn = 2027-09-30` (= ngày hết hạn), `reason = "Chấm dứt theo thỏa thuận"` | `400`; `error = "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"`, `fields.terminatedOn` cùng nội dung; hợp đồng vẫn `valid`. | Đúng như mong đợi | Đạt |
**g) Độ bao phủ**

- C1 = 15/15 câu lệnh = **100%** (ca 01–05).
- C2 = 8/8 nhánh = **100%** (ca 01–05 = tập đường cơ sở).
- C3 = 4/4 giá trị điều kiện con = **100%** (ca 01, 05/08, 06).

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.40: GHI NHẬN ĐÁNH GIÁ CHO NHÂN SỰ

*Đơn vị kiểm thử:* `apps/backend/src/modules/evaluations/evaluations.service.ts` – hàm `create()` (dòng 149–183), inline `ensureEmployeeExists()` (dòng 35–43), `ensureEmployeeCanBeEvaluated()` (dòng 45–49), `toEvaluationColumns()` (dòng 16–33), `ensureDecisionNoNotDuplicate()` (dòng 75–109); và `apps/backend/src/modules/employees/employee.service.ts` – hàm `getByStaffCode()` (dòng 305–321, tra cứu mã nhân sự ở bước 3)

*Dữ liệu nền:* `CB2026001`, `CB2026002` (Đang công tác, `working`), `CB2026099` (Đã thôi việc, `terminated`). Route ghi nhận: `POST /api/employees/{employeeId}/evaluations`; route tra cứu: `GET /api/employees/by-code/{staffCode}`. Body khen thưởng mặc định (`R`): `evalType = "REWARD"`, `rewardType = "Giấy khen"`, `rewardName = "Giấy khen hoàn thành xuất sắc nhiệm vụ năm học 2025-2026"`, `decisionOn = "2026-09-15"`, `decisionNo = "210/QĐ-ĐHTL"`, `content = "Hoàn thành xuất sắc nhiệm vụ giảng dạy"`, `rewardAmount = "2000000"`. Body kỷ luật mặc định (`K`): `evalType = "DISCIPLINE"`, `disciplineType = "Kỷ luật lao động"`, `disciplineName = "Vi phạm nội quy giờ giấc"`, `decisionOn = "2026-09-20"`, `reason = "Nghỉ không phép 3 ngày"`, `actionForm = "Khiển trách"`.

**a) Mã nguồn và đánh số câu lệnh**

*(A) `create()`*

```ts
if (!zodHopLe(req.params, req.body))                                          // 1
    throw new ZodError(...);                                                  // 2
const [employee] = await db.select({ id, workStatus }).from(employees)
    .where(eq(employees.id, employeeId));                                     // 3
if (!employee)                                                                // 4
    throw new NotFoundError("Không tìm thấy nhân sự");                        // 5
if (employee.workStatus === "terminated")                                     // 6
    throw new BadRequestError(TERMINATED_EMPLOYEE_MESSAGE);                   // 7
const isReward = data.evalType === "REWARD";                                  // 8
if (isReward)                                                                 // 9
    values = { evalType, decisionOn: data.decisionOn || null,
               rewardType, rewardName, decisionNo: data.decisionNo ?? null, content, rewardAmount,
               disciplineType: null, disciplineName: null, reason: null, actionForm: null, ... }; // 10
else
    values = { evalType, decisionOn: data.decisionOn || null,
               rewardType: null, rewardName: null, decisionNo: null, content: null, rewardAmount: null,
               disciplineType, disciplineName, reason, actionForm, ... };     // 11
if (!values.decisionNo || !values.decisionOn)                                 // 12
    return;                                                                   // → 19
const year = decisionOn.slice(0, 4);                                          // 13
const startOfYear = `${year}-01-01`;                                          // 14
const endOfYear = `${year}-12-31`;                                            // 15
const [existing] = await db.select({ id }).from(employeeEvaluations)
    .where(employeeId = employeeId, decisionNo = decisionNo,
           decisionOn BETWEEN startOfYear AND endOfYear).limit(1);            // 16
if (existing)                                                                 // 17
    throw new BadRequestError(`Số quyết định "${decisionNo}" đã tồn tại trong năm ${year}. Vui lòng sử dụng số quyết định khác.`); // 18
const [created] = await db.transaction(insert employeeEvaluations
    + insert auditLogs("CREATE"));                                            // 19
return created;                                                               // 20
```

`TERMINATED_EMPLOYEE_MESSAGE = "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc."`. Các toán tử `isReward ? … : …` luôn chọn cùng nhánh nên gộp thành điểm quyết định 9.

*(B) `getByStaffCode()`*

```ts
if (!zodHopLe(req.params))                                                    // 1
    throw new ZodError(...);                                                  // 2
const [employee] = await db.select({ id, staffCode, fullName, workStatus,
        currentOrgUnitName, currentPositionTitle })
    .from(employees).leftJoin(orgUnits, ...)
    .where(eq(employees.staffCode, staffCode.trim())).limit(1);               // 3
if (!employee)                                                                // 4
    throw new NotFoundError("Không tìm thấy nhân sự");                        // 5
return employee;                                                              // 6
```

**b) Đồ thị dòng điều khiển (CFG)**

*(A) `create()` – CFG cho C1, C2:*

```mermaid
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ"| n2[2]
    n1 -->|"S"| n3[3]
    n2 -->|"400 Dữ liệu không hợp lệ"| E(((end)))
    n3 --> n4{4}
    n4 -->|"Đ"| n5[5]
    n4 -->|"S"| n6{6}
    n5 -->|"404 Không tìm thấy nhân sự"| E
    n6 -->|"Đ"| n7[7]
    n6 -->|"S"| n8[8]
    n7 -->|"400 Nhân sự đã thôi việc"| E
    n8 --> n9{9}
    n9 -->|"Đ"| n10[10]
    n9 -->|"S"| n11[11]
    n10 --> n12{12}
    n11 --> n12
    n12 -->|"Đ"| n1920["19–20"]
    n12 -->|"S"| n1316["13–16"]
    n1316 --> n17{17}
    n17 -->|"Đ"| n18[18]
    n17 -->|"S"| n1920
    n18 -->|"400 Số QĐ đã tồn tại trong năm"| E
    n1920 --> E
```

Danh sách cạnh (22 cạnh, không tính `start→1`): `1→2 (Đ), 1→3 (S), 2→end, 3→4, 4→5 (Đ), 4→6 (S), 5→end, 6→7 (Đ), 6→8 (S), 7→end, 8→9, 9→10 (Đ), 9→11 (S), 10→12, 11→12, 12→19–20 (Đ), 12→13–16 (S), 13–16→17, 17→18 (Đ), 17→19–20 (S), 18→end, 19–20→end`.

*(A) `create()` – CFG cho C3:* tách đỉnh 12 (`A || B`) thành `12a: !values.decisionNo`, `12b: !values.decisionOn`:

```mermaid
flowchart TD
    n10[10] --> n12a{12a}
    n11[11] --> n12a
    n12a -->|"Đ"| n1920["19–20"]
    n12a -->|"S"| n12b{12b}
    n12b -->|"Đ"| n1920
    n12b -->|"S"| n1316["13–16"]
    n1920 --> E(((end)))
```

Danh sách cạnh thay đổi: `10→12a, 11→12a, 12a→19–20 (Đ), 12a→12b (S), 12b→19–20 (Đ), 12b→13–16 (S)`.

*(B) `getByStaffCode()`:*

```mermaid
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ"| n2[2]
    n1 -->|"S"| n3[3]
    n2 -->|"400 Dữ liệu không hợp lệ"| E(((end)))
    n3 --> n4{4}
    n4 -->|"Đ"| n5[5]
    n4 -->|"S"| n6[6]
    n5 -->|"404 Không tìm thấy nhân sự"| E
    n6 --> E
```

Danh sách cạnh: `start→1, 1→2 (Đ), 1→3 (S), 2→end, 3→4, 4→5 (Đ), 4→6 (S), 5→end, 6→end`.

**c) Độ phức tạp cyclomatic V(G)**

- (A) CFG C1/C2: N = 17 (`1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13–16, 17, 18, 19–20, end`), E = 22 ⇒ `V(G) = 22 − 17 + 2 = 7`. Điểm quyết định {1, 4, 6, 9, 12, 17} ⇒ `V(G) = 6 + 1 = 7` ✓.
- (A) CFG C3: N = 18, E = 24 ⇒ `V(G) = 24 − 18 + 2 = 8` = 7 điều kiện con + 1 ✓.
- (B): N = 7, E = 8 ⇒ `V(G) = 8 − 7 + 2 = 3` = 2 + 1 ✓.

**d) Tập đường cơ sở**

*(A) `create()`* (baseline = ghi nhận khen thưởng thành công):

| # | Đường đi | Lật quyết định |
| :--- | :--- | :--- |
| P1 | 1, 3, 4, 6, 8, 9, 10, 12, 13–16, 17, 19–20, end | baseline |
| P2 | 1, 3, 4, 6, 8, 9, 11, 12, 19–20, end | 9 → S (kéo theo 12 → Đ) |
| P3 | 1, 3, 4, 6, 8, 9, 10, 12, 13–16, 17, 18, end | 17 → Đ |
| P4 | 1, 2, end | 1 → Đ |
| P5 | 1, 3, 4, 5, end | 4 → Đ |
| P6 | 1, 3, 4, 6, 7, end | 6 → Đ |
| P7 | 1, 3, 4, 6, 8, 9, 10, 12, 19–20, end | 12 → Đ (giữ 9 = Đ) – **không thực thi được qua API** |

*Ghi chú:* P7 không thực thi được qua API (khen thưởng bắt buộc có `decisionNo`, `decisionOn` nên `9 = Đ` kéo theo `12 = S`); chỉ thực thi được khi gọi trực tiếp `create()` (ca 07).

*(B) `getByStaffCode()`:* P1: `1, 3, 4, 6, end` · P2: `1, 2, end` · P3: `1, 3, 4, 5, end`.

**e) Bảng điểm quyết định (C2)**

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
| :--- | :--- | :--- | :--- |
| (A) 1 | `!zodHopLe(params, body)` | WB_UC1.40_04 | WB_UC1.40_01 |
| (A) 4 | `!employee` | WB_UC1.40_05 | WB_UC1.40_01 |
| (A) 6 | `employee.workStatus === "terminated"` | WB_UC1.40_06 | WB_UC1.40_01 |
| (A) 9 | `isReward` (`data.evalType === "REWARD"`) | WB_UC1.40_01 | WB_UC1.40_02 |
| (A) 12 | `!values.decisionNo \|\| !values.decisionOn` | WB_UC1.40_02 | WB_UC1.40_01 |
| (A) 17 | `existing` | WB_UC1.40_03 | WB_UC1.40_01 |
| (B) 1 | `!zodHopLe(params)` (`staffCode` rỗng hoặc dài quá 30 ký tự) | WB_UC1.40_11 | WB_UC1.40_09 |
| (B) 4 | `!employee` | WB_UC1.40_10 | WB_UC1.40_09 |

*Bảng điều kiện con (C3) cho đỉnh 12:*

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
| :--- | :--- | :--- | :--- |
| 12a | `!values.decisionNo` | WB_UC1.40_02 | WB_UC1.40_01 |
| 12b | `!values.decisionOn` | WB_UC1.40_08 (chỉ gọi trực tiếp service) | WB_UC1.40_01 |

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **WB_UC1.40_01** | (A) P1: 1, 3, 4, 6, 8, 9, 10, 12, 13–16, 17, 19–20, end | Tiền đề: chưa có đánh giá nào mang Số QĐ `210/QĐ-ĐHTL` trong năm 2026.<br>`POST /api/employees/{id CB2026001}/evaluations`, body `R` | `200`; bản ghi có `rewardName` đúng, `rewardAmount = "2000000.00"`, các trường kỷ luật = `null`; có bản ghi `audit_logs` `CREATE`. | Đúng như mong đợi | Đạt |
| **WB_UC1.40_02** | (A) P2: 1, 3, 4, 6, 8, 9, 11, 12, 19–20, end | `POST /api/employees/{id CB2026002}/evaluations`, body `K` kèm `decisionNo = "15/QĐ-KL"` | `200`; `actionForm = "Khiển trách"`, `reason = "Nghỉ không phép 3 ngày"`, `decisionNo = null` (bị bỏ vì là kỷ luật); không truy vấn kiểm tra trùng. | Đúng như mong đợi | Đạt |
| **WB_UC1.40_03** | (A) P3: 1, 3, 4, 6, 8, 9, 10, 12, 13–16, 17, 18, end | Tiền đề: đã thực hiện ca 01 (CB2026001, Số QĐ `210/QĐ-ĐHTL`, ngày `2026-09-15`).<br>`POST /api/employees/{id CB2026001}/evaluations`, body `R` với `decisionOn = "2026-11-20"` | `400`; `error` = `Số quyết định "210/QĐ-ĐHTL" đã tồn tại trong năm 2026. Vui lòng sử dụng số quyết định khác.`; không tạo bản ghi. | Đúng như mong đợi | Đạt |
| **WB_UC1.40_04** | (A) P4: 1, 2, end | `POST /api/employees/{id CB2026001}/evaluations`, body `R` với `rewardName = ""` | `400`; `error = "Dữ liệu không hợp lệ"`, `fields.rewardName = "Tên khen thưởng không được để trống"`; số bản ghi đánh giá không đổi. | Đúng như mong đợi | Đạt |
| **WB_UC1.40_05** | (A) P5: 1, 3, 4, 5, end | `POST /api/employees/UUID-0/evaluations`, body `R` | `404`; `error = "Không tìm thấy nhân sự"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.40_06** | (A) P6: 1, 3, 4, 6, 7, end | `POST /api/employees/{id CB2026099}/evaluations`, body `R` với `decisionNo = "999/QĐ-ĐHTL"` | `400`; `error = "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc."`. | Đúng như mong đợi | Đạt |
| **WB_UC1.40_07** | (A) P7: 1, 3, 4, 6, 8, 9, 10, 12, 19–20, end | Gọi trực tiếp `create(id CB2026001, { ...R, decisionNo: undefined, decisionOn: "2026-09-25" }, actorUserId)` (bỏ qua middleware Zod) | Bản ghi khen thưởng được lưu với `decisionNo = null`, không kiểm tra trùng. | Đúng như mong đợi | Không thực thi được qua API (Zod bắt buộc Số QĐ); kiểm thử bằng gọi trực tiếp service. Đạt |
| **WB_UC1.40_08** | (A, C3) 1, 3, 4, 6, 8, 9, 10, 12a, 12b, 19–20, end | Gọi trực tiếp `create(id CB2026001, { ...R, decisionNo: "211/QĐ-ĐHTL", decisionOn: null }, actorUserId)` | Bản ghi được lưu với `decisionOn = null`, bỏ qua kiểm tra trùng. | Đúng như mong đợi | Không thực thi được qua API (Zod bắt buộc Ngày QĐ); kiểm thử bằng gọi trực tiếp service. Đạt |
| **WB_UC1.40_09** | (B) P1: 1, 3, 4, 6, end | `GET /api/employees/by-code/CB2026001` | `200`; `data.id` = id CB2026001, `data.workStatus = "working"`, kèm `fullName`, `currentOrgUnitName`, `currentPositionTitle`. | Đúng như mong đợi | Đạt |
| **WB_UC1.40_10** | (B) P3: 1, 3, 4, 5, end | `GET /api/employees/by-code/CB9999999` | `404`; `error = "Không tìm thấy nhân sự"`. | Đúng như mong đợi | Đạt |
| **WB_UC1.40_11** | (B) P2: 1, 2, end | `GET /api/employees/by-code/CB00000000000000000000000000001` (31 ký tự) | `400`; `error = "Dữ liệu không hợp lệ"`, có `fields.staffCode`. | Đúng như mong đợi | Đạt |
**g) Độ bao phủ**

- (A) C1 = 20/20 câu lệnh = **100%** (ca 01–06, tất cả qua API).
- (A) C2 = 12/12 nhánh = **100%** (ca 01–06, qua API).
- (A) C3 (đỉnh 12) = 3/4 giá trị = **75%** qua API; **100%** khi thêm ca 08 gọi trực tiếp service.
- (A) Đường cơ sở: 6/7 thực thi được qua API; P7 chỉ thực thi được ở mức unit (ca 07).
- (B) C1 = 6/6 = **100%**, C2 = 4/4 = **100%** (ca 09–11).

---

**Tổng hợp kiểm thử hộp trắng – Ngô Đức Nam Khánh**

| Use Case | Hàm | V(G) | Số ca | C1 | C2 |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1.22 | `setStatus()` + `getSelectableContractType()` | 4 + 3 | 8 | 100% | 100% |
| 1.25 | `create()` (contracts) | 14 (CFG C3: 20) | 19 | 100% | 100% |
| 1.27 | `update()` (contracts) | 14 (CFG C3: 18) | 18 | 100% | 100% |
| 1.28 | `terminate()` | 5 (CFG C3: 6) | 8 | 100% | 100% |
| 1.40 | `create()` (evaluations) + `getByStaffCode()` | 7 (CFG C3: 8) + 3 | 11 | 100% | 100% |
| **Tổng** | | | **64** | | |

*Kết quả thực thi* (vitest, 09/10/2026): **64/64 ca đạt**. C3 ở UC 1.25 và UC 1.40 đạt 100% khi gọi trực tiếp service.
