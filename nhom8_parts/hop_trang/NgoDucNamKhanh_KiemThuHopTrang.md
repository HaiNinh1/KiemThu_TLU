**Ngô Đức Nam Khánh – 2351060452**

**Phân hệ: Hợp đồng Lao động & Khen thưởng - Kỷ luật**

**Kiểm thử hộp trắng (White-box testing)**

*Phương pháp:* kiểm thử dòng điều khiển trên hàm xử lý backend của từng use case (hàm phụ có điểm quyết định được viết thẳng vào): đánh số câu lệnh, vẽ CFG, chọn đường cơ sở, thiết kế ca kiểm thử đạt C1, C2 (C3 với điều kiện phức hợp). Bước Zod ở route là điểm quyết định 1.

*Quy ước dữ liệu:* hôm nay = `2026-10-09`; hợp đồng N tháng có Ngày hết hạn = Ngày hiệu lực + N tháng − 1 ngày; lỗi Zod luôn là `400` "Dữ liệu không hợp lệ" kèm `fields`; `UUID-0` = `00000000-0000-0000-0000-000000000000` (không tồn tại).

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

**b) Phân tích mã nguồn và lựa chọn phương pháp**

| Đặc điểm trong mã nguồn | Vị trí | Phương pháp / độ đo áp dụng |
| :--- | :--- | :--- |
| 36 câu lệnh, có 9 lệnh `throw` (mỗi lệnh kết thúc hàm bằng một lỗi riêng) và một lệnh `return` | Câu 1–36; `throw` ở 2, 6, 12, 15, 17, 21, 25, 28, 31; `return` ở 36 | **C1**: mỗi câu lệnh chạy ít nhất một lần; mỗi `throw` cần một ca riêng |
| 13 điểm quyết định (12 lệnh `if` và toán tử ba ngôi `? :` ở câu 32), mỗi điểm có nhánh Đúng và nhánh Sai | Câu 1, 5, 7, 8, 9, 11, 14, 16, 20, 24, 27, 30, 32 | **C2**: phủ cả hai nhánh của mỗi điểm; thêm **đường cơ sở** vì V(G) = 14 |
| Điều kiện phức hợp nối bằng `\|\|` / `&&` | Câu 7 (`A \|\| B`), câu 8 (`A && B`), câu 11 (`A \|\| B`), câu 24 (`A \|\| !(B && C && D)`, với `B && C && D` là thân `isDurationWithin()` được viết thẳng vào) | **C3**: vẽ CFG riêng, tách 10 điều kiện con thành 10 đỉnh theo đánh giá tắt |
| Không có vòng lặp tường minh; `others.some(...)` ở câu 23 là duyệt mảng bên trong hàm thư viện, chỉ dùng để tính `overlaps` | Câu 23 | Tính là **một** câu lệnh gán, không áp dụng 7 trường hợp kiểm thử vòng lặp; dữ liệu đã có mảng rỗng (WB_UC1.25_01) và mảng có phần tử (WB_UC1.25_05, 11) |
| Câu 1 gom toàn bộ luật Zod của route vào một lời gọi | Câu 1 | Tính là **một** điều kiện (quy ước chung) |
| `if (!created) throw ...` trong giao dịch (gộp vào câu 35) | Câu 35 | Không đưa vào CFG: `insert ... returning()` luôn trả về bản ghi vừa tạo nên nhánh Đúng không thực thi được |

**c) Độ đo C1 – bao phủ câu lệnh**

*CFG cho C1:* mỗi đỉnh là một câu lệnh (hoặc khối câu lệnh tuần tự `3–4`, `18–19`, `22–23`, `35–36`); các điều kiện phức hợp 7, 8, 11, 24 giữ nguyên là **một** đỉnh. Thành phần cần phủ là **36 câu lệnh**.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|Đ| n2[2]
    n1 -->|S| n34["3–4"]
    n34 --> n5{5}
    n5 -->|Đ| n6[6]
    n5 -->|S| n7{7}
    n7 -->|Đ| n13[13]
    n7 -->|S| n8{8}
    n8 -->|Đ| n13
    n8 -->|S| n9{9}
    n9 -->|Đ| n10[10]
    n9 -->|S| n12[12]
    n10 --> n11{11}
    n11 -->|Đ| n13
    n11 -->|S| n12
    n13 --> n14{14}
    n14 -->|Đ| n15[15]
    n14 -->|S| n16{16}
    n16 -->|Đ| n17[17]
    n16 -->|S| n1819["18–19"]
    n1819 --> n20{20}
    n20 -->|Đ| n21[21]
    n20 -->|S| n2223["22–23"]
    n2223 --> n24{24}
    n24 -->|Đ| n25[25]
    n24 -->|S| n26[26]
    n26 --> n27{27}
    n27 -->|Đ| n28[28]
    n27 -->|S| n29[29]
    n29 --> n30{30}
    n30 -->|Đ| n31[31]
    n30 -->|S| n32{32}
    n32 -->|Đ| n33[33]
    n32 -->|S| n34x[34]
    n33 --> n3536["35–36"]
    n34x --> n3536
    n2 --> E(((end)))
    n6 --> E
    n12 --> E
    n15 --> E
    n17 --> E
    n21 --> E
    n25 --> E
    n28 --> E
    n31 --> E
    n3536 --> E
```

Danh sách cạnh (46 cạnh, tính cả `start→1`): `start→1, 1→2 (Đ), 1→3–4 (S), 2→end, 3–4→5, 5→6 (Đ), 5→7 (S), 6→end, 7→13 (Đ), 7→8 (S), 8→13 (Đ), 8→9 (S), 9→10 (Đ), 9→12 (S), 10→11, 11→13 (Đ), 11→12 (S), 12→end, 13→14, 14→15 (Đ), 14→16 (S), 15→end, 16→17 (Đ), 16→18–19 (S), 17→end, 18–19→20, 20→21 (Đ), 20→22–23 (S), 21→end, 22–23→24, 24→25 (Đ), 24→26 (S), 25→end, 26→27, 27→28 (Đ), 27→29 (S), 28→end, 29→30, 30→31 (Đ), 30→32 (S), 31→end, 32→33 (Đ), 32→34 (S), 33→35–36, 34→35–36, 35–36→end`.

*Chọn đường đi:* bắt đầu bằng đường thành công dài nhất (P1), sau đó chỉ thêm đường đi qua câu lệnh **chưa được phủ**. Chín lệnh `throw` nằm trên chín đường kết thúc khác nhau, câu 33 và 34 loại trừ nhau, nên cần ít nhất 9 + 2 = **11** ca.

| Ca kiểm thử | Đường đi | Câu lệnh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.25_01 | P1: 1, 3–4, 5, 7, 13, 14, 16, 18–19, 20, 22–23, 24, 26, 27, 29, 30, 32, 33, 35–36 | 1, 3, 4, 5, 7, 13, 14, 16, 18, 19, 20, 22, 23, 24, 26, 27, 29, 30, 32, 33, 35, 36 | 22/36 |
| WB_UC1.25_02 | P2: 1, 3–4, 5, 7, 13, 14, 16, 18–19, 20, 22–23, 24, 26, 27, 29, 30, 32, 34, 35–36 | 34 | 23/36 |
| WB_UC1.25_03 | P3: 1, 2 | 2 | 24/36 |
| WB_UC1.25_04 | P4: 1, 3–4, 5, 6 | 6 | 25/36 |
| WB_UC1.25_06 | P7: 1, 3–4, 5, 7, 8, 9, 10, 11, 12 | 8, 9, 10, 11, 12 | 30/36 |
| WB_UC1.25_08 | P9: 1, 3–4, 5, 7, 13, 14, 15 | 15 | 31/36 |
| WB_UC1.25_09 | P10: 1, 3–4, 5, 7, 13, 14, 16, 17 | 17 | 32/36 |
| WB_UC1.25_10 | P11: 1, 3–4, 5, 7, 13, 14, 16, 18–19, 20, 21 | 21 | 33/36 |
| WB_UC1.25_11 | P12: 1, 3–4, 5, 7, 13, 14, 16, 18–19, 20, 22–23, 24, 25 | 25 | 34/36 |
| WB_UC1.25_12 | P13: 1, 3–4, 5, 7, 13, 14, 16, 18–19, 20, 22–23, 24, 26, 27, 28 | 28 | 35/36 |
| WB_UC1.25_13 | P14: 1, 3–4, 5, 7, 13, 14, 16, 18–19, 20, 22–23, 24, 26, 27, 29, 30, 31 | 31 | 36/36 |

⇒ Bộ ca tối thiểu cho C1: **{WB_UC1.25_01, 02, 03, 04, 06, 08, 09, 10, 11, 12, 13}** (11 ca), **C1 = 36/36 = 100%**.

**d) Độ đo C2 – bao phủ điểm quyết định**

*CFG cho C2:* cùng cấu trúc với CFG cho C1 (điều kiện phức hợp vẫn là một đỉnh), nhưng thành phần cần phủ là **26 nhánh** Đ/S của 13 điểm quyết định, nên mọi cạnh ra từ đỉnh quyết định đều ghi điều kiện.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: Zod lỗi"| n2[2]
    n1 -->|"S: Zod hợp lệ"| n34["3–4"]
    n34 --> n5{5}
    n5 -->|"Đ: không có nhân sự"| n6[6]
    n5 -->|"S: có nhân sự"| n7{7}
    n7 -->|"Đ: none / renewal_wait"| n13[13]
    n7 -->|"S: trạng thái khác"| n8{8}
    n8 -->|"Đ: expired, chưa thôi việc"| n13
    n8 -->|"S"| n9{9}
    n9 -->|"Đ: valid"| n10[10]
    n9 -->|"S: khác valid"| n12[12]
    n10 --> n11{11}
    n11 -->|"Đ: không có HĐ valid / còn ≤ số ngày chờ"| n13
    n11 -->|"S: còn > số ngày chờ"| n12
    n13 --> n14{14}
    n14 -->|"Đ: không có loại HĐ"| n15[15]
    n14 -->|"S: có loại HĐ"| n16{16}
    n16 -->|"Đ: loại HĐ ngừng sử dụng"| n17[17]
    n16 -->|"S: đang sử dụng"| n1819["18–19"]
    n1819 --> n20{20}
    n20 -->|"Đ: đã ký đủ số lần"| n21[21]
    n20 -->|"S: còn lượt ký"| n2223["22–23"]
    n2223 --> n24{24}
    n24 -->|"Đ: trùng hoặc sai thời hạn"| n25[25]
    n24 -->|"S: thời gian hợp lệ"| n26[26]
    n26 --> n27{27}
    n27 -->|"Đ: không có đơn vị"| n28[28]
    n27 -->|"S: có đơn vị"| n29[29]
    n29 --> n30{30}
    n30 -->|"Đ: số HĐ đã tồn tại"| n31[31]
    n30 -->|"S: số HĐ mới"| n32{32}
    n32 -->|"Đ: effectiveFrom > today"| n33[33]
    n32 -->|"S: effectiveFrom ≤ today"| n34x[34]
    n33 --> n3536["35–36"]
    n34x --> n3536
    n2 -->|"400 Dữ liệu không hợp lệ"| E(((end)))
    n6 -->|"400 Không thể tạo HĐ mới"| E
    n12 -->|"400 Không thể tạo HĐ mới"| E
    n15 -->|"404 Không tìm thấy loại HĐ"| E
    n17 -->|"400 Loại HĐ đã ngừng sử dụng"| E
    n21 -->|"400 Vui lòng chọn loại HĐ khác"| E
    n25 -->|"400 Thời gian HĐ không hợp lệ"| E
    n28 -->|"404 Không tìm thấy đơn vị"| E
    n31 -->|"409 Số HĐ đã tồn tại"| E
    n3536 -->|"200 tạo HĐ"| E
```

*Bảng điểm quyết định:*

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

*Tập đường cơ sở* (V(G) = E − N + 2 = 46 − 34 + 2 = **14** = 13 điểm quyết định + 1; N gồm `start`, `end` và 32 đỉnh của mã). Baseline = tạo hợp đồng "Chưa có hiệu lực" cho nhân sự "Chưa hợp đồng", sau đó lật lần lượt từng điểm quyết định:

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

*Đường không thực thi được:* cả 14 đường cơ sở đều thực thi được qua API. Ràng buộc cần lưu ý khi sinh dữ liệu: nhánh 9 Đ chỉ đến được khi 7 S và 8 S, tức `contractStatus = "valid"`; nhánh 9 S ứng với `not_effective` hoặc `expired` của nhân sự đã thôi việc.

*Chọn ca:* mười nhánh kết thúc bằng lỗi (1Đ, 5Đ, 9S, 11S, 14Đ, 16Đ, 20Đ, 24Đ, 27Đ, 30Đ) mỗi nhánh cần một ca; ba nhánh 7Đ, 8Đ, 11Đ cùng nhảy tới đỉnh 13 nên loại trừ nhau, cần ba ca thành công, và hai nhánh 32Đ/32S được phân vào ba ca này ⇒ tối thiểu **13** ca.

| Ca kiểm thử | Đường đi | Nhánh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.25_05 | P6 | 1S, 5S, 7S, 8S, 9Đ, 11Đ, 14S, 16S, 20S, 24S, 27S, 30S, 32Đ | 13/26 |
| WB_UC1.25_17 | P5 | 8Đ | 14/26 |
| WB_UC1.25_02 | P2 | 7Đ, 32S | 16/26 |
| WB_UC1.25_03 | P3 | 1Đ | 17/26 |
| WB_UC1.25_04 | P4 | 5Đ | 18/26 |
| WB_UC1.25_06 | P7 | 11S | 19/26 |
| WB_UC1.25_07 | P8 | 9S | 20/26 |
| WB_UC1.25_08 | P9 | 14Đ | 21/26 |
| WB_UC1.25_09 | P10 | 16Đ | 22/26 |
| WB_UC1.25_10 | P11 | 20Đ | 23/26 |
| WB_UC1.25_11 | P12 | 24Đ | 24/26 |
| WB_UC1.25_12 | P13 | 27Đ | 25/26 |
| WB_UC1.25_13 | P14 | 30Đ | 26/26 |
| WB_UC1.25_01 | P1 | – (đường cơ sở baseline) | 26/26 |

⇒ Bộ ca tối thiểu cho C2: **{WB_UC1.25_02, 03, 04, 05, 06, 07, 08, 09, 10, 11, 12, 13, 17}** (13 ca), **C2 = 26/26 = 100%**; thêm WB_UC1.25_01 để đủ 14 đường cơ sở.

**e) Độ đo C3 – bao phủ điều kiện con**

*CFG cho C3:* tách bốn điều kiện phức hợp thành các đỉnh điều kiện con, nối theo đánh giá tắt (với `||`, điều kiện con Đúng nhảy thẳng sang nhánh Đúng; với `&&`, điều kiện con Sai nhảy thẳng sang nhánh Sai). Các đỉnh khác giữ nguyên như CFG C2.

- Câu 7 → **7a** `contractStatus === "none"`, **7b** `contractStatus === "renewal_wait"` (dạng `A || B`).
- Câu 8 → **8a** `contractStatus === "expired"`, **8b** `workStatus !== "terminated"` (dạng `A && B`).
- Câu 11 → **11a** `!current`, **11b** `daysBetween(today, current.effectiveTo) <= current.renewalGraceDays` (dạng `A || B`).
- Câu 24 → **24a** `overlaps`, **24b** `effectiveTo >= effectiveFrom`, **24c** `effectiveTo >= shortestEnd`, **24d** `effectiveTo <= longestEnd` (dạng `A || !(B && C && D)`: 24b, 24c hoặc 24d Sai ⇒ câu 25).

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|Đ| n2[2]
    n1 -->|S| n34["3–4"]
    n34 --> n5{5}
    n5 -->|Đ| n6[6]
    n5 -->|S| n7a{7a}
    n7a -->|Đ| n13[13]
    n7a -->|S| n7b{7b}
    n7b -->|Đ| n13
    n7b -->|S| n8a{8a}
    n8a -->|Đ| n8b{8b}
    n8a -->|S| n9{9}
    n8b -->|Đ| n13
    n8b -->|S| n9
    n9 -->|Đ| n10[10]
    n9 -->|S| n12[12]
    n10 --> n11a{11a}
    n11a -->|Đ| n13
    n11a -->|S| n11b{11b}
    n11b -->|Đ| n13
    n11b -->|S| n12
    n13 --> n14{14}
    n14 -->|Đ| n15[15]
    n14 -->|S| n16{16}
    n16 -->|Đ| n17[17]
    n16 -->|S| n1819["18–19"]
    n1819 --> n20{20}
    n20 -->|Đ| n21[21]
    n20 -->|S| n2223["22–23"]
    n2223 --> n24a{24a}
    n24a -->|Đ| n25[25]
    n24a -->|S| n24b{24b}
    n24b -->|S| n25
    n24b -->|Đ| n24c{24c}
    n24c -->|S| n25
    n24c -->|Đ| n24d{24d}
    n24d -->|S| n25
    n24d -->|Đ| n26[26]
    n26 --> n27{27}
    n27 -->|Đ| n28[28]
    n27 -->|S| n29[29]
    n29 --> n30{30}
    n30 -->|Đ| n31[31]
    n30 -->|S| n32{32}
    n32 -->|Đ| n33[33]
    n32 -->|S| n34x[34]
    n33 --> n3536["35–36"]
    n34x --> n3536
    n2 --> E(((end)))
    n6 --> E
    n12 --> E
    n15 --> E
    n17 --> E
    n21 --> E
    n25 --> E
    n28 --> E
    n31 --> E
    n3536 --> E
```

Danh sách cạnh (58 cạnh, tính cả `start→1`): `start→1, 1→2 (Đ), 1→3–4 (S), 2→end, 3–4→5, 5→6 (Đ), 5→7a (S), 6→end, 7a→13 (Đ), 7a→7b (S), 7b→13 (Đ), 7b→8a (S), 8a→8b (Đ), 8a→9 (S), 8b→13 (Đ), 8b→9 (S), 9→10 (Đ), 9→12 (S), 10→11a, 11a→13 (Đ), 11a→11b (S), 11b→13 (Đ), 11b→12 (S), 12→end, 13→14, 14→15 (Đ), 14→16 (S), 15→end, 16→17 (Đ), 16→18–19 (S), 17→end, 18–19→20, 20→21 (Đ), 20→22–23 (S), 21→end, 22–23→24a, 24a→25 (Đ), 24a→24b (S), 24b→25 (S), 24b→24c (Đ), 24c→25 (S), 24c→24d (Đ), 24d→25 (S), 24d→26 (Đ), 25→end, 26→27, 27→28 (Đ), 27→29 (S), 28→end, 29→30, 30→31 (Đ), 30→32 (S), 31→end, 32→33 (Đ), 32→34 (S), 33→35–36, 34→35–36, 35–36→end`.
V(G) trên CFG C3 = E − N + 2 = 58 − 40 + 2 = **20** = 19 đỉnh điều kiện (9 điểm quyết định đơn + 10 điều kiện con) + 1.

*Bảng điều kiện con* (chỉ tính điều kiện con được đánh giá thật):

| Điểm quyết định | Điều kiện con | Đúng | Sai |
| :--- | :--- | :--- | :--- |
| 7 | 7a – `contractStatus === "none"` | WB_UC1.25_14 | WB_UC1.25_05 |
| 7 | 7b – `contractStatus === "renewal_wait"` | WB_UC1.25_11 | WB_UC1.25_05 |
| 8 | 8a – `contractStatus === "expired"` | WB_UC1.25_17 | WB_UC1.25_05 |
| 8 | 8b – `workStatus !== "terminated"` | WB_UC1.25_17 | WB_UC1.25_18 |
| 11 | 11a – `!current` | WB_UC1.25_16 | WB_UC1.25_05 |
| 11 | 11b – `daysBetween(today, current.effectiveTo) <= current.renewalGraceDays` | WB_UC1.25_05 | WB_UC1.25_06 |
| 24 | 24a – `overlaps` | WB_UC1.25_11 | WB_UC1.25_05 |
| 24 | 24b – `effectiveTo >= effectiveFrom` | WB_UC1.25_05 | WB_UC1.25_19 (chỉ gọi trực tiếp service) |
| 24 | 24c – `effectiveTo >= shortestEnd` | WB_UC1.25_05 | WB_UC1.25_14 |
| 24 | 24d – `effectiveTo <= longestEnd` | WB_UC1.25_05 | WB_UC1.25_15 |

*Chọn ca:* các giá trị 7aĐ, 7bĐ, 8bĐ, 11aĐ, 11bĐ đều nhảy tới đỉnh 13 nên loại trừ nhau (5 đường); 8bS và 11bS kết thúc ở câu 12 (thêm 2 đường); bốn giá trị 24aĐ, 24bS, 24cS, 24dS loại trừ nhau và phải đi chung với một trong 5 đường tới đỉnh 13. Lý thuyết cần ít nhất 7 ca; với dữ liệu của các ca hiện có, mỗi ca dưới đây phủ ít nhất một giá trị mà các ca còn lại trong bộ không phủ, nên không bỏ được ca nào.

| Ca kiểm thử | Đường đi trên CFG C3 | Giá trị điều kiện con | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.25_05 | 1, 3–4, 5, 7a, 7b, 8a, 9, 10, 11a, 11b, 13, 14, 16, 18–19, 20, 22–23, 24a, 24b, 24c, 24d, 26, 27, 29, 30, 32, 33, 35–36 | 7a=S, 7b=S, 8a=S, 11a=S, 11b=Đ, 24a=S, 24b=Đ, 24c=Đ, 24d=Đ | 9/20 |
| WB_UC1.25_14 | 1, 3–4, 5, 7a, 13, 14, 16, 18–19, 20, 22–23, 24a, 24b, 24c, 25 | 7a=Đ, 24a=S, 24b=Đ, 24c=S | 11/20 |
| WB_UC1.25_15 | 1, 3–4, 5, 7a, 13, 14, 16, 18–19, 20, 22–23, 24a, 24b, 24c, 24d, 25 | 7a=Đ, 24a=S, 24b=Đ, 24c=Đ, 24d=S | 12/20 |
| WB_UC1.25_11 | 1, 3–4, 5, 7a, 7b, 13, 14, 16, 18–19, 20, 22–23, 24a, 25 | 7a=S, 7b=Đ, 24a=Đ | 14/20 |
| WB_UC1.25_17 | 1, 3–4, 5, 7a, 7b, 8a, 8b, 13, 14, 16, 18–19, 20, 22–23, 24a, 24b, 24c, 24d, 26, 27, 29, 30, 32, 33, 35–36 | 7a=S, 7b=S, 8a=Đ, 8b=Đ, 24a=S, 24b=Đ, 24c=Đ, 24d=Đ | 16/20 |
| WB_UC1.25_18 | 1, 3–4, 5, 7a, 7b, 8a, 8b, 9, 12 | 7a=S, 7b=S, 8a=Đ, 8b=S | 17/20 |
| WB_UC1.25_16 | 1, 3–4, 5, 7a, 7b, 8a, 9, 10, 11a, 13, 14, 16, 18–19, 20, 22–23, 24a, 24b, 24c, 24d, 26, 27, 29, 30, 32, 33, 35–36 | 7a=S, 7b=S, 8a=S, 11a=Đ, 24a=S, 24b=Đ, 24c=Đ, 24d=Đ | 18/20 |
| WB_UC1.25_06 | 1, 3–4, 5, 7a, 7b, 8a, 9, 10, 11a, 11b, 12 | 7a=S, 7b=S, 8a=S, 11a=S, 11b=S | 19/20 |
| WB_UC1.25_19 | 3–4, 5, 7a, 13, 14, 16, 18–19, 20, 22–23, 24a, 24b, 25 (gọi trực tiếp `create()`) | 7a=Đ, 24a=S, 24b=S | 20/20 |

*Giá trị không thực thi được qua API:* 24b = Sai (`effectiveTo < effectiveFrom`) bị Zod chặn ở đỉnh 1 (ca WB_UC1.25_03 đi đường 1, 2), nên cạnh 24b → 25 chỉ đi được khi gọi trực tiếp `create()` bỏ qua middleware (ca WB_UC1.25_19).

⇒ Bộ ca tối thiểu cho C3: **{WB_UC1.25_05, 06, 11, 14, 15, 16, 17, 18, 19}** (9 ca), **C3 = 19/20 = 95%** qua API và **20/20 = 100%** khi thêm WB_UC1.25_19 gọi trực tiếp service. WB_UC1.25_14, 15, 16, 18, 19 chỉ cần cho C3: C1 và C2 không đòi hỏi tách từng lý do sai của câu 24, nhân sự "Hết hiệu lực" đã thôi việc hay nhân sự "Còn hiệu lực" mà không có hợp đồng `valid`.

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

| Độ đo | CFG sử dụng | Thành phần cần phủ | Bộ ca tối thiểu | Kết quả |
| :--- | :--- | :--- | :--- | :---: |
| C1 | CFG C1 (mục c) | 36 câu lệnh | WB_UC1.25_01, 02, 03, 04, 06, 08, 09, 10, 11, 12, 13 | 36/36 = **100%** |
| C2 | CFG C2 (mục d) | 13 điểm quyết định × 2 = 26 nhánh | WB_UC1.25_02 – 13, 17 (+01 cho đủ 14 đường cơ sở) | 26/26 = **100%** |
| C3 | CFG C3 (mục e) | 10 điều kiện con × 2 = 20 giá trị | WB_UC1.25_05, 06, 11, 14, 15, 16, 17, 18, 19 | 19/20 = **95%** qua API; 20/20 = **100%** khi thêm WB_UC1.25_19 gọi trực tiếp service |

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

**b) Phân tích mã nguồn và lựa chọn phương pháp**

| Đặc điểm trong mã nguồn | Vị trí | Phương pháp / độ đo áp dụng |
| :--- | :--- | :--- |
| 36 câu lệnh, có 10 lệnh `throw` (mỗi lệnh kết thúc hàm bằng một lỗi riêng) và một lệnh `return` | Câu 1–36; `throw` ở 2, 6, 8, 11, 15, 17, 21, 26, 30, 34; `return` ở 36 | **C1**: mỗi câu lệnh chạy ít nhất một lần; mỗi `throw` cần một ca riêng |
| 13 điểm quyết định `if`, mỗi điểm có nhánh Đúng và nhánh Sai; câu 27, 31 kiểm tra trường tùy chọn (`data.orgUnitId`, `data.contractNo`) | Câu 1, 5, 7, 10, 12, 14, 16, 20, 25, 27, 29, 31, 33 | **C2**: phủ cả hai nhánh của mỗi điểm (có gửi / không gửi trường tùy chọn); thêm **đường cơ sở** vì V(G) = 14 |
| Điều kiện phức hợp nối bằng `\|\|` / `&&` | Câu 7 (`A \|\| B`); câu 25 (`A \|\| !(B && C && D)`, với `B && C && D` là thân `isDurationWithin()` được viết thẳng vào) | **C3**: vẽ CFG riêng, tách 6 điều kiện con thành 6 đỉnh theo đánh giá tắt |
| Điều kiện `&&` trong callback của `others.some(...)` | Câu 24 | Nằm trong hàm duyệt mảng của thư viện, gộp vào câu lệnh tính `overlaps` (giá trị dùng ở 25a), không tách đỉnh; dữ liệu có trường hợp trùng (WB_UC1.27_12) và không có hợp đồng khác (WB_UC1.27_01) |
| Không có vòng lặp tường minh | – | Không cần kiểm thử vòng lặp |
| Câu 1 gom toàn bộ luật Zod của route vào một lời gọi | Câu 1 | Tính là **một** điều kiện (quy ước chung) |
| `getContractType()` ở câu 22 có `throw` nội bộ; `if (!updated) throw ...` trong giao dịch (gộp vào câu 35) | Câu 22, 35 | Không đưa vào CFG: loại hợp đồng hiện tại luôn tồn tại (khóa ngoại) và `update ... returning()` luôn trả về bản ghi vừa đọc ở câu 4, nên các nhánh lỗi này không thực thi được |

**c) Độ đo C1 – bao phủ câu lệnh**

*CFG cho C1:* mỗi đỉnh là một câu lệnh (hoặc khối câu lệnh tuần tự `3–4`, `18–19`, `23–24`, `35–36`); các điều kiện phức hợp 7, 25 giữ nguyên là **một** đỉnh. Thành phần cần phủ là **36 câu lệnh**.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|Đ| n2[2]
    n1 -->|S| n34["3–4"]
    n34 --> n5{5}
    n5 -->|Đ| n6[6]
    n5 -->|S| n7{7}
    n7 -->|Đ| n8[8]
    n7 -->|S| n9[9]
    n9 --> n10{10}
    n10 -->|Đ| n11[11]
    n10 -->|S| n12{12}
    n12 -->|Đ| n13[13]
    n12 -->|S| n22[22]
    n13 --> n14{14}
    n14 -->|Đ| n15[15]
    n14 -->|S| n16{16}
    n16 -->|Đ| n17[17]
    n16 -->|S| n1819["18–19"]
    n1819 --> n20{20}
    n20 -->|Đ| n21[21]
    n20 -->|S| n2324["23–24"]
    n22 --> n2324
    n2324 --> n25{25}
    n25 -->|Đ| n26[26]
    n25 -->|S| n27{27}
    n27 -->|Đ| n28[28]
    n27 -->|S| n31{31}
    n28 --> n29{29}
    n29 -->|Đ| n30[30]
    n29 -->|S| n31
    n31 -->|Đ| n32[32]
    n31 -->|S| n3536["35–36"]
    n32 --> n33{33}
    n33 -->|Đ| n34x[34]
    n33 -->|S| n3536
    n2 --> E(((end)))
    n6 --> E
    n8 --> E
    n11 --> E
    n15 --> E
    n17 --> E
    n21 --> E
    n26 --> E
    n30 --> E
    n34x --> E
    n3536 --> E
```

Danh sách cạnh (46 cạnh, tính cả `start→1`): `start→1, 1→2 (Đ), 1→3–4 (S), 2→end, 3–4→5, 5→6 (Đ), 5→7 (S), 6→end, 7→8 (Đ), 7→9 (S), 8→end, 9→10, 10→11 (Đ), 10→12 (S), 11→end, 12→13 (Đ), 12→22 (S), 13→14, 14→15 (Đ), 14→16 (S), 15→end, 16→17 (Đ), 16→18–19 (S), 17→end, 18–19→20, 20→21 (Đ), 20→23–24 (S), 21→end, 22→23–24, 23–24→25, 25→26 (Đ), 25→27 (S), 26→end, 27→28 (Đ), 27→31 (S), 28→29, 29→30 (Đ), 29→31 (S), 30→end, 31→32 (Đ), 31→35–36 (S), 32→33, 33→34 (Đ), 33→35–36 (S), 34→end, 35–36→end`.

*Chọn đường đi:* bắt đầu bằng đường thành công dài nhất (P1, đi qua nhánh đổi loại hợp đồng), sau đó chỉ thêm đường đi qua câu lệnh **chưa được phủ**. Mười lệnh `throw` nằm trên mười đường kết thúc khác nhau, cộng một đường thành công ⇒ cần ít nhất **11** ca; câu 22 (nhánh giữ loại hợp đồng) được phủ nhờ đường lỗi P12.

| Ca kiểm thử | Đường đi | Câu lệnh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.27_01 | P1: 1, 3–4, 5, 7, 9, 10, 12, 13, 14, 16, 18–19, 20, 23–24, 25, 27, 28, 29, 31, 32, 33, 35–36 | 1, 3, 4, 5, 7, 9, 10, 12, 13, 14, 16, 18, 19, 20, 23, 24, 25, 27, 28, 29, 31, 32, 33, 35, 36 | 25/36 |
| WB_UC1.27_05 | P5: 1, 2 | 2 | 26/36 |
| WB_UC1.27_06 | P6: 1, 3–4, 5, 6 | 6 | 27/36 |
| WB_UC1.27_07 | P7: 1, 3–4, 5, 7, 8 | 8 | 28/36 |
| WB_UC1.27_08 | P8: 1, 3–4, 5, 7, 9, 10, 11 | 11 | 29/36 |
| WB_UC1.27_09 | P9: 1, 3–4, 5, 7, 9, 10, 12, 13, 14, 15 | 15 | 30/36 |
| WB_UC1.27_10 | P10: 1, 3–4, 5, 7, 9, 10, 12, 13, 14, 16, 17 | 17 | 31/36 |
| WB_UC1.27_11 | P11: 1, 3–4, 5, 7, 9, 10, 12, 13, 14, 16, 18–19, 20, 21 | 21 | 32/36 |
| WB_UC1.27_12 | P12: 1, 3–4, 5, 7, 9, 10, 12, 22, 23–24, 25, 26 | 22, 26 | 34/36 |
| WB_UC1.27_13 | P13: 1, 3–4, 5, 7, 9, 10, 12, 13, 14, 16, 18–19, 20, 23–24, 25, 27, 28, 29, 30 | 30 | 35/36 |
| WB_UC1.27_14 | P14: 1, 3–4, 5, 7, 9, 10, 12, 13, 14, 16, 18–19, 20, 23–24, 25, 27, 28, 29, 31, 32, 33, 34 | 34 | 36/36 |

⇒ Bộ ca tối thiểu cho C1: **{WB_UC1.27_01, 05, 06, 07, 08, 09, 10, 11, 12, 13, 14}** (11 ca), **C1 = 36/36 = 100%**.

**d) Độ đo C2 – bao phủ điểm quyết định**

*CFG cho C2:* cùng cấu trúc với CFG cho C1 (điều kiện phức hợp vẫn là một đỉnh), nhưng thành phần cần phủ là **26 nhánh** Đ/S của 13 điểm quyết định, nên mọi cạnh ra từ đỉnh quyết định đều ghi điều kiện.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: Zod lỗi"| n2[2]
    n1 -->|"S: Zod hợp lệ"| n34["3–4"]
    n34 --> n5{5}
    n5 -->|"Đ: không tìm thấy HĐ"| n6[6]
    n5 -->|"S: tìm thấy HĐ"| n7{7}
    n7 -->|"Đ: không còn chưa có hiệu lực"| n8[8]
    n7 -->|"S: chưa có hiệu lực, ngày hiệu lực > today"| n9[9]
    n9 --> n10{10}
    n10 -->|"Đ: ngày hiệu lực mới ≤ today"| n11[11]
    n10 -->|"S: ngày hiệu lực mới > today"| n12{12}
    n12 -->|"Đ: đổi loại HĐ"| n13[13]
    n12 -->|"S: giữ loại HĐ"| n22[22]
    n13 --> n14{14}
    n14 -->|"Đ: không có loại HĐ"| n15[15]
    n14 -->|"S: có loại HĐ"| n16{16}
    n16 -->|"Đ: loại HĐ ngừng sử dụng"| n17[17]
    n16 -->|"S: đang sử dụng"| n1819["18–19"]
    n1819 --> n20{20}
    n20 -->|"Đ: đã ký đủ số lần"| n21[21]
    n20 -->|"S: còn lượt ký"| n2324["23–24"]
    n22 --> n2324
    n2324 --> n25{25}
    n25 -->|"Đ: trùng hoặc sai thời hạn"| n26[26]
    n25 -->|"S: thời gian hợp lệ"| n27{27}
    n27 -->|"Đ: có gửi orgUnitId"| n28[28]
    n27 -->|"S: không gửi orgUnitId"| n31{31}
    n28 --> n29{29}
    n29 -->|"Đ: không có đơn vị"| n30[30]
    n29 -->|"S: có đơn vị"| n31
    n31 -->|"Đ: có gửi contractNo"| n32[32]
    n31 -->|"S: không gửi contractNo"| n3536["35–36"]
    n32 --> n33{33}
    n33 -->|"Đ: số HĐ đã tồn tại"| n34x[34]
    n33 -->|"S: số HĐ mới"| n3536
    n2 -->|"400 Dữ liệu không hợp lệ"| E(((end)))
    n6 -->|"404 Không tìm thấy HĐ"| E
    n8 -->|"400 Chỉ được sửa HĐ chưa có hiệu lực"| E
    n11 -->|"400 Ngày hiệu lực phải sau hôm nay"| E
    n15 -->|"404 Không tìm thấy loại HĐ"| E
    n17 -->|"400 Loại HĐ đã ngừng sử dụng"| E
    n21 -->|"400 Vui lòng chọn loại HĐ khác"| E
    n26 -->|"400 Thời gian HĐ không hợp lệ"| E
    n30 -->|"404 Không tìm thấy đơn vị"| E
    n34x -->|"409 Số HĐ đã tồn tại"| E
    n3536 -->|"200 cập nhật HĐ"| E
```

*Bảng điểm quyết định:*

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

*Tập đường cơ sở* (V(G) = E − N + 2 = 46 − 34 + 2 = **14** = 13 điểm quyết định + 1; N gồm `start`, `end` và 32 đỉnh của mã). Baseline = sửa thành công có đổi loại hợp đồng, đổi đơn vị và đổi số hợp đồng:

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

*Đường không thực thi được:* cả 14 đường cơ sở đều thực thi được qua API. Ràng buộc cần lưu ý: nhánh 10 Đ chỉ đến được khi body gửi `effectiveFrom` mới ≤ hôm nay (vì 7 S đã bảo đảm ngày hiệu lực **hiện tại** > hôm nay); nhánh 12 S xảy ra khi body không gửi `contractTypeId` hoặc gửi đúng loại cũ.

*Chọn ca:* mười nhánh kết thúc bằng lỗi (1Đ, 5Đ, 7Đ, 10Đ, 14Đ, 16Đ, 20Đ, 25Đ, 29Đ, 33Đ) mỗi nhánh cần một ca; nhánh 33S (có gửi số hợp đồng mới) và nhánh 31S loại trừ nhau và chỉ có trên đường thành công ⇒ cần thêm hai ca thành công, tối thiểu **12** ca. Nhánh 12S được phủ nhờ đường lỗi P12.

| Ca kiểm thử | Đường đi | Nhánh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.27_03 | P3 | 1S, 5S, 7S, 10S, 12Đ, 14S, 16S, 20S, 25S, 27S, 31Đ, 33S | 12/26 |
| WB_UC1.27_04 | P4 | 27Đ, 29S, 31S | 15/26 |
| WB_UC1.27_05 | P5 | 1Đ | 16/26 |
| WB_UC1.27_06 | P6 | 5Đ | 17/26 |
| WB_UC1.27_07 | P7 | 7Đ | 18/26 |
| WB_UC1.27_08 | P8 | 10Đ | 19/26 |
| WB_UC1.27_09 | P9 | 14Đ | 20/26 |
| WB_UC1.27_10 | P10 | 16Đ | 21/26 |
| WB_UC1.27_11 | P11 | 20Đ | 22/26 |
| WB_UC1.27_12 | P12 | 12S, 25Đ | 24/26 |
| WB_UC1.27_13 | P13 | 29Đ | 25/26 |
| WB_UC1.27_14 | P14 | 33Đ | 26/26 |
| WB_UC1.27_01 | P1 | – (đường cơ sở baseline) | 26/26 |
| WB_UC1.27_02 | P2 | – (đường cơ sở, nhánh 12S trên đường thành công) | 26/26 |

⇒ Bộ ca tối thiểu cho C2: **{WB_UC1.27_03 – 14}** (12 ca), **C2 = 26/26 = 100%**; thêm WB_UC1.27_01, 02 để đủ 14 đường cơ sở.

**e) Độ đo C3 – bao phủ điều kiện con**

*CFG cho C3:* tách hai điều kiện phức hợp thành các đỉnh điều kiện con, nối theo đánh giá tắt. Các đỉnh khác giữ nguyên như CFG C2.

- Câu 7 → **7a** `current.status !== "not_effective"`, **7b** `current.effectiveFrom <= today` (dạng `A || B`: 7a Đúng ⇒ câu 8, không đánh giá 7b).
- Câu 25 → **25a** `overlaps`, **25b** `next.effectiveTo >= next.effectiveFrom`, **25c** `next.effectiveTo >= shortestEnd`, **25d** `next.effectiveTo <= longestEnd` (dạng `A || !(B && C && D)`: 25b, 25c hoặc 25d Sai ⇒ câu 26).

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|Đ| n2[2]
    n1 -->|S| n34["3–4"]
    n34 --> n5{5}
    n5 -->|Đ| n6[6]
    n5 -->|S| n7a{7a}
    n7a -->|Đ| n8[8]
    n7a -->|S| n7b{7b}
    n7b -->|Đ| n8
    n7b -->|S| n9[9]
    n9 --> n10{10}
    n10 -->|Đ| n11[11]
    n10 -->|S| n12{12}
    n12 -->|Đ| n13[13]
    n12 -->|S| n22[22]
    n13 --> n14{14}
    n14 -->|Đ| n15[15]
    n14 -->|S| n16{16}
    n16 -->|Đ| n17[17]
    n16 -->|S| n1819["18–19"]
    n1819 --> n20{20}
    n20 -->|Đ| n21[21]
    n20 -->|S| n2324["23–24"]
    n22 --> n2324
    n2324 --> n25a{25a}
    n25a -->|Đ| n26[26]
    n25a -->|S| n25b{25b}
    n25b -->|S| n26
    n25b -->|Đ| n25c{25c}
    n25c -->|S| n26
    n25c -->|Đ| n25d{25d}
    n25d -->|S| n26
    n25d -->|Đ| n27{27}
    n27 -->|Đ| n28[28]
    n27 -->|S| n31{31}
    n28 --> n29{29}
    n29 -->|Đ| n30[30]
    n29 -->|S| n31
    n31 -->|Đ| n32[32]
    n31 -->|S| n3536["35–36"]
    n32 --> n33{33}
    n33 -->|Đ| n34x[34]
    n33 -->|S| n3536
    n2 --> E(((end)))
    n6 --> E
    n8 --> E
    n11 --> E
    n15 --> E
    n17 --> E
    n21 --> E
    n26 --> E
    n30 --> E
    n34x --> E
    n3536 --> E
```

Danh sách cạnh (54 cạnh, tính cả `start→1`): `start→1, 1→2 (Đ), 1→3–4 (S), 2→end, 3–4→5, 5→6 (Đ), 5→7a (S), 6→end, 7a→8 (Đ), 7a→7b (S), 7b→8 (Đ), 7b→9 (S), 8→end, 9→10, 10→11 (Đ), 10→12 (S), 11→end, 12→13 (Đ), 12→22 (S), 13→14, 14→15 (Đ), 14→16 (S), 15→end, 16→17 (Đ), 16→18–19 (S), 17→end, 18–19→20, 20→21 (Đ), 20→23–24 (S), 21→end, 22→23–24, 23–24→25a, 25a→26 (Đ), 25a→25b (S), 25b→26 (S), 25b→25c (Đ), 25c→26 (S), 25c→25d (Đ), 25d→26 (S), 25d→27 (Đ), 26→end, 27→28 (Đ), 27→31 (S), 28→29, 29→30 (Đ), 29→31 (S), 30→end, 31→32 (Đ), 31→35–36 (S), 32→33, 33→34 (Đ), 33→35–36 (S), 34→end, 35–36→end`.
V(G) trên CFG C3 = E − N + 2 = 54 − 38 + 2 = **18** = 17 đỉnh điều kiện (11 điểm quyết định đơn + 6 điều kiện con) + 1.

*Bảng điều kiện con* (chỉ tính điều kiện con được đánh giá thật):

| Điểm quyết định | Điều kiện con | Đúng | Sai |
| :--- | :--- | :--- | :--- |
| 7 | 7a – `current.status !== "not_effective"` | WB_UC1.27_07 | WB_UC1.27_01 |
| 7 | 7b – `current.effectiveFrom <= today` | WB_UC1.27_15 | WB_UC1.27_01 |
| 25 | 25a – `overlaps` | WB_UC1.27_12 | WB_UC1.27_01 |
| 25 | 25b – `next.effectiveTo >= next.effectiveFrom` | WB_UC1.27_01 | WB_UC1.27_16 |
| 25 | 25c – `next.effectiveTo >= shortestEnd` | WB_UC1.27_01 | WB_UC1.27_17 |
| 25 | 25d – `next.effectiveTo <= longestEnd` | WB_UC1.27_01 | WB_UC1.27_18 |

*Chọn ca:* 7aĐ và 7bĐ cùng kết thúc ở câu 8 nên loại trừ nhau (2 đường); 25aĐ, 25bS, 25cS, 25dS, 25dĐ là năm kết cục loại trừ nhau của câu 25 (5 đường) ⇒ tối thiểu **7** ca.

| Ca kiểm thử | Đường đi trên CFG C3 | Giá trị điều kiện con | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.27_01 | 1, 3–4, 5, 7a, 7b, 9, 10, 12, 13, 14, 16, 18–19, 20, 23–24, 25a, 25b, 25c, 25d, 27, 28, 29, 31, 32, 33, 35–36 | 7a=S, 7b=S, 25a=S, 25b=Đ, 25c=Đ, 25d=Đ | 6/12 |
| WB_UC1.27_07 | 1, 3–4, 5, 7a, 8 | 7a=Đ | 7/12 |
| WB_UC1.27_15 | 1, 3–4, 5, 7a, 7b, 8 | 7a=S, 7b=Đ | 8/12 |
| WB_UC1.27_12 | 1, 3–4, 5, 7a, 7b, 9, 10, 12, 22, 23–24, 25a, 26 | 7a=S, 7b=S, 25a=Đ | 9/12 |
| WB_UC1.27_16 | 1, 3–4, 5, 7a, 7b, 9, 10, 12, 22, 23–24, 25a, 25b, 26 | 25a=S, 25b=S | 10/12 |
| WB_UC1.27_17 | 1, 3–4, 5, 7a, 7b, 9, 10, 12, 22, 23–24, 25a, 25b, 25c, 26 | 25a=S, 25b=Đ, 25c=S | 11/12 |
| WB_UC1.27_18 | 1, 3–4, 5, 7a, 7b, 9, 10, 12, 22, 23–24, 25a, 25b, 25c, 25d, 26 | 25a=S, 25b=Đ, 25c=Đ, 25d=S | 12/12 |

Khác với UC 1.25, giá trị 25b = Sai thực thi được qua API: Zod của `PUT` chỉ so sánh hai ngày khi body gửi **cả** `effectiveFrom` và `effectiveTo`, còn WB_UC1.27_16 chỉ gửi `effectiveTo` nên `next.effectiveFrom` lấy từ bản ghi hiện tại.

⇒ Bộ ca tối thiểu cho C3: **{WB_UC1.27_01, 07, 12, 15, 16, 17, 18}** (7 ca), **C3 = 12/12 = 100%**. WB_UC1.27_15 – 18 chỉ cần cho C3: C1 và C2 không đòi hỏi trường hợp hợp đồng còn `not_effective` nhưng đã đến ngày hiệu lực, hay tách từng lý do sai của câu 25.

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

| Độ đo | CFG sử dụng | Thành phần cần phủ | Bộ ca tối thiểu | Kết quả |
| :--- | :--- | :--- | :--- | :---: |
| C1 | CFG C1 (mục c) | 36 câu lệnh | WB_UC1.27_01, 05 – 14 | 36/36 = **100%** |
| C2 | CFG C2 (mục d) | 13 điểm quyết định × 2 = 26 nhánh | WB_UC1.27_03 – 14 (+01, 02 cho đủ 14 đường cơ sở) | 26/26 = **100%** |
| C3 | CFG C3 (mục e) | 6 điều kiện con × 2 = 12 giá trị | WB_UC1.27_01, 07, 12, 15, 16, 17, 18 | 12/12 = **100%** |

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

**b) Phân tích mã nguồn và lựa chọn phương pháp**

| Đặc điểm trong mã nguồn | Vị trí | Phương pháp / độ đo áp dụng |
| :--- | :--- | :--- |
| 15 câu lệnh, có 4 lệnh `throw` và một lệnh `return` | Câu 1–15; `throw` ở 2, 5, 7, 10; `return` ở 15 | **C1**: mỗi câu lệnh chạy ít nhất một lần |
| Bốn điểm quyết định `if`, mỗi điểm có nhánh Đúng và nhánh Sai | Câu 1, 4, 6, 8 | **C2**: phủ cả hai nhánh của mỗi điểm; thêm **đường cơ sở** vì V(G) = 5 |
| Điều kiện phức hợp nối bằng `\|\|` | Câu 8 (`A \|\| B`, 2 điều kiện con) | **C3**: vẽ CFG riêng, tách mỗi điều kiện con thành một đỉnh theo đánh giá tắt |
| `(remaining?.total ?? 0) === 0` là biểu thức tính giá trị trả về, không rẽ nhánh | Câu 15 | Không là điểm quyết định trên CFG; vẫn kiểm cả hai giá trị bằng dữ liệu WB_UC1.28_01 (`true`) và WB_UC1.28_07 (`false`) |
| Không có vòng lặp | – | Không cần kiểm thử vòng lặp |
| Câu 1 gom luật Zod (`terminatedOn` bắt buộc, đúng định dạng ngày; `reason` khác rỗng) vào một lời gọi | Câu 1 | Tính là **một** điều kiện (quy ước chung); hai luật được thử bằng hai dữ liệu của WB_UC1.28_02 |
| `if (!contract) throw ...` trong giao dịch (gộp vào câu 11) | Câu 11 | Không đưa vào CFG: `update ... returning()` theo `id` vừa đọc ở câu 3 luôn trả về bản ghi nên nhánh Đúng không thực thi được |

**c) Độ đo C1 – bao phủ câu lệnh**

*CFG cho C1:* mỗi đỉnh là một câu lệnh (hoặc khối câu lệnh tuần tự `9–10`, `11–15`); điều kiện phức hợp ở câu 8 giữ nguyên là **một** đỉnh. Thành phần cần phủ là **15 câu lệnh**.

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
    n8 -->|Đ| n910["9–10"]
    n8 -->|S| n1115["11–15"]
    n2 --> E(((end)))
    n5 --> E
    n7 --> E
    n910 --> E
    n1115 --> E
```

Danh sách cạnh (15 cạnh, tính cả `start→1`): `start→1, 1→2 (Đ), 1→3 (S), 2→end, 3→4, 4→5 (Đ), 4→6 (S), 5→end, 6→7 (Đ), 6→8 (S), 7→end, 8→9–10 (Đ), 8→11–15 (S), 9–10→end, 11–15→end`.

*Chọn đường đi:* bắt đầu bằng đường thành công (P1), sau đó chỉ thêm đường đi qua câu lệnh **chưa được phủ**. Bốn lệnh `throw` nằm trên bốn đường kết thúc khác nhau ⇒ cần ít nhất 4 + 1 = **5** ca.

| Ca kiểm thử | Đường đi | Câu lệnh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.28_01 | P1: 1, 3, 4, 6, 8, 11–15 | 1, 3, 4, 6, 8, 11, 12, 13, 14, 15 | 10/15 |
| WB_UC1.28_02 | P2: 1, 2 | 2 | 11/15 |
| WB_UC1.28_03 | P3: 1, 3, 4, 5 | 5 | 12/15 |
| WB_UC1.28_04 | P4: 1, 3, 4, 6, 7 | 7 | 13/15 |
| WB_UC1.28_05 | P5: 1, 3, 4, 6, 8, 9–10 | 9, 10 | 15/15 |

⇒ Bộ ca tối thiểu cho C1: **{WB_UC1.28_01, 02, 03, 04, 05}**, **C1 = 15/15 = 100%**.

**d) Độ đo C2 – bao phủ điểm quyết định**

*CFG cho C2:* cùng cấu trúc với CFG cho C1 (điều kiện phức hợp vẫn là một đỉnh), nhưng thành phần cần phủ là **8 nhánh** Đ/S của 4 điểm quyết định, nên mọi cạnh ra từ đỉnh quyết định đều ghi điều kiện.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: Zod lỗi"| n2[2]
    n1 -->|"S: Zod hợp lệ"| n3[3]
    n3 --> n4{4}
    n4 -->|"Đ: không tìm thấy HĐ"| n5[5]
    n4 -->|"S: tìm thấy HĐ"| n6{6}
    n6 -->|"Đ: status khác valid"| n7[7]
    n6 -->|"S: status = valid"| n8{8}
    n8 -->|"Đ: ngày chấm dứt ngoài thời hạn"| n910["9–10"]
    n8 -->|"S: trong thời hạn"| n1115["11–15"]
    n2 -->|"400 Dữ liệu không hợp lệ"| E(((end)))
    n5 -->|"404 Không tìm thấy HĐ"| E
    n7 -->|"400 Chỉ chấm dứt HĐ còn hiệu lực"| E
    n910 -->|"400 Ngày chấm dứt ngoài thời hạn"| E
    n1115 -->|"200 chấm dứt HĐ"| E
```

*Bảng điểm quyết định:*

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
| :--- | :--- | :--- | :--- |
| 1 | `!zodHopLe(params, body)` | WB_UC1.28_02 | WB_UC1.28_01 |
| 4 | `!current` | WB_UC1.28_03 | WB_UC1.28_01 |
| 6 | `current.status !== "valid"` | WB_UC1.28_04 | WB_UC1.28_01 |
| 8 | `data.terminatedOn < current.effectiveFrom \|\| data.terminatedOn >= current.effectiveTo` | WB_UC1.28_05 | WB_UC1.28_01 |

*Tập đường cơ sở* (V(G) = E − N + 2 = 15 − 12 + 2 = **5** = 4 điểm quyết định + 1):

| # | Đường đi | Lật quyết định |
| :--- | :--- | :--- |
| P1 | 1, 3, 4, 6, 8, 11–15, end | baseline (chấm dứt thành công) |
| P2 | 1, 2, end | 1 → Đ |
| P3 | 1, 3, 4, 5, end | 4 → Đ |
| P4 | 1, 3, 4, 6, 7, end | 6 → Đ |
| P5 | 1, 3, 4, 6, 8, 9–10, end | 8 → Đ |

*Đường không thực thi được:* không có — cả 5 đường cơ sở đều thực thi được qua API.

| Ca kiểm thử | Đường đi | Nhánh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.28_01 | P1 | 1S, 4S, 6S, 8S | 4/8 |
| WB_UC1.28_02 | P2 | 1Đ | 5/8 |
| WB_UC1.28_03 | P3 | 4Đ | 6/8 |
| WB_UC1.28_04 | P4 | 6Đ | 7/8 |
| WB_UC1.28_05 | P5 | 8Đ | 8/8 |

⇒ Bộ ca tối thiểu cho C2: **{WB_UC1.28_01, 02, 03, 04, 05}** (trùng với tập đường cơ sở), **C2 = 8/8 = 100%**.

**e) Độ đo C3 – bao phủ điều kiện con**

*CFG cho C3:* tách câu 8 (`A || B`) thành hai đỉnh nối theo đánh giá tắt: **8a** `data.terminatedOn < current.effectiveFrom` Đúng ⇒ câu 9–10 ngay, không đánh giá 8b; **8a** Sai mới đánh giá **8b** `data.terminatedOn >= current.effectiveTo`. Các đỉnh khác giữ nguyên.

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
    n6 -->|S| n8a{8a}
    n8a -->|Đ| n910["9–10"]
    n8a -->|S| n8b{8b}
    n8b -->|Đ| n910
    n8b -->|S| n1115["11–15"]
    n2 --> E(((end)))
    n5 --> E
    n7 --> E
    n910 --> E
    n1115 --> E
```

Danh sách cạnh (17 cạnh, tính cả `start→1`): `start→1, 1→2 (Đ), 1→3 (S), 2→end, 3→4, 4→5 (Đ), 4→6 (S), 5→end, 6→7 (Đ), 6→8a (S), 7→end, 8a→9–10 (Đ), 8a→8b (S), 8b→9–10 (Đ), 8b→11–15 (S), 9–10→end, 11–15→end`.
V(G) trên CFG C3 = E − N + 2 = 17 − 13 + 2 = **6** = 5 đỉnh điều kiện (3 điểm quyết định đơn + 2 điều kiện con) + 1.

*Bảng điều kiện con* (chỉ tính điều kiện con được đánh giá thật):

| Điểm quyết định | Điều kiện con | Đúng | Sai |
| :--- | :--- | :--- | :--- |
| 8 | 8a – `data.terminatedOn < current.effectiveFrom` | WB_UC1.28_06 | WB_UC1.28_01 |
| 8 | 8b – `data.terminatedOn >= current.effectiveTo` | WB_UC1.28_05, WB_UC1.28_08 | WB_UC1.28_01 |

| Ca kiểm thử | Đường đi trên CFG C3 | Giá trị điều kiện con | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.28_01 | 1, 3, 4, 6, 8a, 8b, 11–15 | 8a=S, 8b=S | 2/4 |
| WB_UC1.28_05 | 1, 3, 4, 6, 8a, 8b, 9–10 | 8a=S, 8b=Đ | 3/4 |
| WB_UC1.28_06 | 1, 3, 4, 6, 8a, 9–10 | 8a=Đ | 4/4 |

⇒ Bộ ca tối thiểu cho C3: **{WB_UC1.28_01, 05, 06}**, **C3 = 4/4 = 100%**. WB_UC1.28_06 chỉ cần cho C3: ở C2, nhánh 8 Đúng đã được WB_UC1.28_05 phủ qua 8b mà không cần 8a Đúng. WB_UC1.28_08 (ngày chấm dứt đúng bằng ngày hết hạn) là dữ liệu biên bổ sung cho 8b, WB_UC1.28_07 kiểm giá trị `noValidContractLeft = false` ở câu 15.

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

| Độ đo | CFG sử dụng | Thành phần cần phủ | Bộ ca tối thiểu | Kết quả |
| :--- | :--- | :--- | :--- | :---: |
| C1 | CFG C1 (mục c) | 15 câu lệnh | WB_UC1.28_01, 02, 03, 04, 05 | 15/15 = **100%** |
| C2 | CFG C2 (mục d) | 4 điểm quyết định × 2 = 8 nhánh | WB_UC1.28_01 – 05 (= 5 đường cơ sở) | 8/8 = **100%** |
| C3 | CFG C3 (mục e) | 2 điều kiện con × 2 = 4 giá trị | WB_UC1.28_01, 05, 06 | 4/4 = **100%** |

---

**Tổng hợp kiểm thử hộp trắng – Ngô Đức Nam Khánh**

| Use Case | Hàm | Số ca | C1 | C2 | C3 |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1.25 | `create()` (contracts) | 19 | 100% | 100% | 95% (100% khi gọi trực tiếp service) |
| 1.27 | `update()` (contracts) | 18 | 100% | 100% | 100% |
| 1.28 | `terminate()` | 8 | 100% | 100% | 100% |
| **Tổng** | | **45** | | | |

*Kết quả thực thi* (vitest, 09/10/2026): **45/45 ca đạt**. C3 ở UC 1.25 đạt 100% khi gọi trực tiếp service.
