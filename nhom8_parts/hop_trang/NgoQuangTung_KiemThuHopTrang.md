**Ngô Quang Tùng – 2351170631**

**Phân hệ: Hồ sơ Nhân sự & Thôi việc**

**Kiểm thử hộp trắng (White-box testing)**

*Phương pháp:* kiểm thử dòng điều khiển trên hàm xử lý backend của từng use case: đánh số câu lệnh, vẽ CFG, chọn đường cơ sở, thiết kế ca kiểm thử đạt C1, C2 (C3 với điều kiện phức hợp); hàm có vòng lặp được kiểm thử thêm 7 trường hợp số lần lặp.
*Quy ước:* mỗi truy vấn CSDL / `await` là 1 câu lệnh; bước Zod ở route (viết là `zodHopLe(...)`) và toán tử `?:` là 1 điểm quyết định; câu lệnh tuần tự gộp thành một đỉnh; mọi `throw`/`return` nối về một đỉnh kết thúc duy nhất.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.29: TÌM KIẾM HỒ SƠ NHÂN SỰ

*Đơn vị kiểm thử:* `employees/employee.service.ts` – hàm `list()` (dòng 115–225), `normalizeOptional()` (dòng 55–58) và `escapeLike()` (dòng 98–101); kèm bước kiểm tra Zod `listQuerySchema` của route `GET /api/employees` trong `employees/employees.routes.ts` (dòng 23–31, 93–113).

**a) Mã nguồn và đánh số câu lệnh**

```ts
if (!zodHopLe(req.query))                                                     // 1
  throw new ZodError(...);                                                    // 2

export async function list(page, pageSize, search?, orgUnitId?, workStatus?,
                           contractStatus?, gender?, academicRank?, positionTitle?) {
  const normalizedSearch = normalizeOptional(search);                         // 3
  const normalizedOrgUnitId = normalizeOptional(orgUnitId);                   // 4
  const normalizedWorkStatus = normalizeOptional(workStatus);                 // 5
  const normalizedContractStatus = normalizeOptional(contractStatus);         // 6
  const normalizedGender = normalizeOptional(gender);                         // 7
  const normalizedAcademicRank = normalizeOptional(academicRank);             // 8
  const normalizedPositionTitle = normalizeOptional(positionTitle);           // 9
  const conditions: SQL[] = [];                                               // 10
  if (normalizedSearch) {                                                     // 11
    const pattern = `%${escapeLike(normalizedSearch)}%`;                      // 12
    conditions.push(or(
      ilike(employees.fullName,   pattern),
      ilike(employees.staffCode,  pattern),
      ilike(employees.email,      pattern),
      ilike(employees.phone,      pattern),
      ilike(employees.nationalId, pattern),
    ) as SQL);                                                                // 13
  }
  if (normalizedOrgUnitId)                                                    // 14
    conditions.push(eq(employees.currentOrgUnitId, normalizedOrgUnitId));     // 15
  if (normalizedWorkStatus)                                                   // 16
    conditions.push(eq(employees.workStatus, normalizedWorkStatus));          // 17
  if (normalizedContractStatus)                                               // 18
    conditions.push(eq(employees.contractStatus, normalizedContractStatus));  // 19
  if (normalizedGender)                                                       // 20
    conditions.push(eq(employees.gender, normalizedGender));                  // 21
  if (normalizedAcademicRank)                                                 // 22
    conditions.push(eq(employees.academicRank, normalizedAcademicRank));      // 23
  if (normalizedPositionTitle)                                                // 24
    conditions.push(ilike(employees.currentPositionTitle,
                          `%${escapeLike(normalizedPositionTitle)}%`));       // 25
  const where = conditions.length > 0                                         // 26
    ? and(...conditions)                                                      // 27
    : undefined;                                                              // 28
  const itemsQuery = db.select({ ... }).from(employees)
    .leftJoin(orgUnits, eq(employees.currentOrgUnitId, orgUnits.id)).where(where); // 29
  const [items, total] = await Promise.all([
    itemsQuery.limit(pageSize).offset((page - 1) * pageSize).orderBy(employees.createdAt),
    countRows(employees, where),
  ]);                                                                         // 30
  return buildPaginatedResponse(items, total, page, pageSize);                // 31
}

function normalizeOptional(value?: string | null): string | undefined {
  const trimmed = value?.trim();                                              // N1
  return trimmed ? trimmed : undefined;                                       // N2
}

function escapeLike(value: string): string {
  return value.replace(/[\\%_]/g, "\\$&");
}
```

**b) Phân tích mã nguồn và lựa chọn phương pháp**

| Đặc điểm trong mã nguồn | Vị trí | Phương pháp / độ đo áp dụng |
| :--- | :--- | :--- |
| 31 câu lệnh, có một lệnh `throw` (câu 2) và một lệnh `return` (câu 31); các câu 3–10 tuần tự | Câu 1–31 | **C1**: mỗi câu lệnh chạy ít nhất một lần |
| Chín điểm quyết định nhị phân: bước Zod, bảy `if` lọc và toán tử `?:` | Câu 1, 11, 14, 16, 18, 20, 22, 24, 26 | **C2**: phủ cả hai nhánh của mỗi điểm; thêm **đường cơ sở** vì V(G) = 10 |
| Điểm 26 phụ thuộc các điểm 11–24: `conditions.length > 0` Đúng khi và chỉ khi có ít nhất một bộ lọc Đúng | Câu 26 | Ghi nhận **đường không thực thi được** khi chọn đường cơ sở |
| Không có điều kiện phức hợp `&&` / `\|\|`; mỗi `if` chỉ kiểm một biến. `or(ilike(...) ×5)` ở câu 13 là biểu thức SQL do CSDL đánh giá, không phải điều kiện rẽ nhánh trong mã TS | Câu 11–26; câu 13 | **C3** trùng **C2** (CFG C3 trùng CFG C2) |
| Hàm phụ `normalizeOptional()` có `?.` (N1) và `?:` (N2); `escapeLike()` chỉ có một lệnh `replace` | N1, N2 | Không gộp vào CFG chính; nhánh N2 Đ/S được thử bằng WB_UC1.29_03, _11; `escapeLike()` được thử bằng WB_UC1.29_12 |
| Không có vòng lặp (`and(...conditions)`, `Promise.all` là lời gọi thư viện) | – | Không cần kiểm thử vòng lặp |

**c) Độ đo C1 – bao phủ câu lệnh**

*CFG cho C1:* mỗi đỉnh là một câu lệnh hoặc khối câu lệnh tuần tự (3–10; 12, 13; 29–31). Thành phần cần phủ là **31 câu lệnh**.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|Đ| n2[2]
    n1 -->|S| n310["3–10"]
    n2 --> E(((end)))
    n310 --> n11{11}
    n11 -->|Đ| n1213["12,13"]
    n11 -->|S| n14{14}
    n1213 --> n14
    n14 -->|Đ| n15[15]
    n14 -->|S| n16{16}
    n15 --> n16
    n16 -->|Đ| n17[17]
    n16 -->|S| n18{18}
    n17 --> n18
    n18 -->|Đ| n19[19]
    n18 -->|S| n20{20}
    n19 --> n20
    n20 -->|Đ| n21[21]
    n20 -->|S| n22{22}
    n21 --> n22
    n22 -->|Đ| n23[23]
    n22 -->|S| n24{24}
    n23 --> n24
    n24 -->|Đ| n25[25]
    n24 -->|S| n26{26}
    n25 --> n26
    n26 -->|Đ| n27[27]
    n26 -->|S| n28[28]
    n27 --> n2931["29–31"]
    n28 --> n2931
    n2931 --> E
```

Danh sách cạnh (31 cạnh): `start→1, 1→2 (Đ), 1→(3–10) (S), 2→end, (3–10)→11, 11→(12,13) (Đ), 11→14 (S), (12,13)→14, 14→15 (Đ), 14→16 (S), 15→16, 16→17 (Đ), 16→18 (S), 17→18, 18→19 (Đ), 18→20 (S), 19→20, 20→21 (Đ), 20→22 (S), 21→22, 22→23 (Đ), 22→24 (S), 23→24, 24→25 (Đ), 24→26 (S), 25→26, 26→27 (Đ), 26→28 (S), 27→(29–31), 28→(29–31), (29–31)→end`.

*Chọn đường đi:* bắt đầu bằng đường dài nhất trong các ca đã có (P10), sau đó chỉ thêm đường đi qua câu lệnh **chưa được phủ**.

| Ca kiểm thử | Đường đi | Câu lệnh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.29_10 | P10: 1, (3–10), 11, (12,13), 14, 15, 16, 18, 20, 22, 24, 26, 27, (29–31) | 1, 3–10, 11, 12, 13, 14, 15, 16, 18, 20, 22, 24, 26, 27, 29, 30, 31 | 24/31 |
| WB_UC1.29_01 | P1: 1, (3–10), 11, 14, 16, 18, 20, 22, 24, 26, 28, (29–31) | 28 | 25/31 |
| WB_UC1.29_02 | P2: 1, 2 | 2 | 26/31 |
| WB_UC1.29_05 | P5: …, 16, 17, 18, …, 26, 27, (29–31) | 17 | 27/31 |
| WB_UC1.29_06 | P6: …, 18, 19, 20, …, 26, 27, (29–31) | 19 | 28/31 |
| WB_UC1.29_07 | P7: …, 20, 21, 22, …, 26, 27, (29–31) | 21 | 29/31 |
| WB_UC1.29_08 | P8: …, 22, 23, 24, 26, 27, (29–31) | 23 | 30/31 |
| WB_UC1.29_09 | P9: …, 24, 25, 26, 27, (29–31) | 25 | 31/31 |

⇒ Bộ ca tối thiểu cho C1: **{WB_UC1.29_01, 02, 05, 06, 07, 08, 09, 10}**, **C1 = 31/31 = 100%**. Mỗi câu 17, 19, 21, 23, 25 chỉ nằm trên nhánh Đúng của một bộ lọc riêng, còn câu 28 chỉ chạy khi không có bộ lọc nào, nên mỗi ca trong bộ đều phủ một câu lệnh mà ca khác không phủ.

**d) Độ đo C2 – bao phủ điểm quyết định**

*CFG cho C2:* cùng cấu trúc với CFG cho C1, nhưng thành phần cần phủ là **18 nhánh** Đ/S của 9 điểm quyết định, nên mọi cạnh ra từ đỉnh quyết định đều ghi điều kiện.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: query sai"| n2[2]
    n1 -->|"S: query hợp lệ"| n310["3–10"]
    n2 -->|"400 Dữ liệu không hợp lệ"| E(((end)))
    n310 --> n11{11}
    n11 -->|"Đ: có search"| n1213["12,13"]
    n11 -->|"S: không có search"| n14{14}
    n1213 --> n14
    n14 -->|"Đ: có orgUnitId"| n15[15]
    n14 -->|"S: không có orgUnitId"| n16{16}
    n15 --> n16
    n16 -->|"Đ: có workStatus"| n17[17]
    n16 -->|"S: không có workStatus"| n18{18}
    n17 --> n18
    n18 -->|"Đ: có contractStatus"| n19[19]
    n18 -->|"S: không có contractStatus"| n20{20}
    n19 --> n20
    n20 -->|"Đ: có gender"| n21[21]
    n20 -->|"S: không có gender"| n22{22}
    n21 --> n22
    n22 -->|"Đ: có academicRank"| n23[23]
    n22 -->|"S: không có academicRank"| n24{24}
    n23 --> n24
    n24 -->|"Đ: có positionTitle"| n25[25]
    n24 -->|"S: không có positionTitle"| n26{26}
    n25 --> n26
    n26 -->|"Đ: conditions.length > 0"| n27[27]
    n26 -->|"S: conditions rỗng"| n28[28]
    n27 --> n2931["29–31"]
    n28 --> n2931
    n2931 -->|"200 danh sách phân trang"| E
```

*Bảng điểm quyết định:*

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 1 | `!zodHopLe(req.query)` (query không hợp lệ) | WB_UC1.29_02 | WB_UC1.29_01 |
| 11 | `normalizedSearch` (khác rỗng sau `trim`) | WB_UC1.29_03 | WB_UC1.29_01 |
| 14 | `normalizedOrgUnitId` | WB_UC1.29_04 | WB_UC1.29_01 |
| 16 | `normalizedWorkStatus` | WB_UC1.29_05 | WB_UC1.29_01 |
| 18 | `normalizedContractStatus` | WB_UC1.29_06 | WB_UC1.29_01 |
| 20 | `normalizedGender` | WB_UC1.29_07 | WB_UC1.29_01 |
| 22 | `normalizedAcademicRank` | WB_UC1.29_08 | WB_UC1.29_01 |
| 24 | `normalizedPositionTitle` | WB_UC1.29_09 | WB_UC1.29_01 |
| 26 | `conditions.length > 0` | WB_UC1.29_03 | WB_UC1.29_01 |
| N2 *(hàm phụ, không tính vào 18 nhánh)* | `trimmed` khác rỗng | WB_UC1.29_03 | WB_UC1.29_11 |

*Tập đường cơ sở* (V(G) = E − N + 2 = 31 − 23 + 2 = 10 = 9 điểm quyết định + 1). Đường gốc P1 = không truyền tham số nào; mỗi đường sau lật một điểm quyết định:

1. **P1:** 1, (3–10), 11, 14, 16, 18, 20, 22, 24, 26, 28, (29–31) *(gốc: mọi điều kiện lọc Sai)*
2. **P2:** 1, 2 *(lật 1)*
3. **P3:** 1, (3–10), 11, (12,13), 14, 16, 18, 20, 22, 24, 26, 27, (29–31) *(lật 11; kéo theo 26 Đúng)*
4. **P4:** 1, (3–10), 11, 14, 15, 16, 18, 20, 22, 24, 26, 27, (29–31) *(lật 14)*
5. **P5:** 1, (3–10), 11, 14, 16, 17, 18, 20, 22, 24, 26, 27, (29–31) *(lật 16)*
6. **P6:** 1, (3–10), 11, 14, 16, 18, 19, 20, 22, 24, 26, 27, (29–31) *(lật 18)*
7. **P7:** 1, (3–10), 11, 14, 16, 18, 20, 21, 22, 24, 26, 27, (29–31) *(lật 20)*
8. **P8:** 1, (3–10), 11, 14, 16, 18, 20, 22, 23, 24, 26, 27, (29–31) *(lật 22)*
9. **P9:** 1, (3–10), 11, 14, 16, 18, 20, 22, 24, 25, 26, 27, (29–31) *(lật 24)*
10. **P10:** 1, (3–10), 11, (12,13), 14, 15, 16, 18, 20, 22, 24, 26, 27, (29–31) *(11 và 14 cùng Đúng)*

P10 không thêm cạnh mới nhưng độc lập tuyến tính với P1–P9 (hai bộ lọc cùng Đúng); 10 đường có hạng 10 trên ma trận cạnh.

*Đường không thực thi được:* mọi đường có ít nhất một bộ lọc Đúng nhưng đi 26 → 28, và đường mọi bộ lọc Sai nhưng đi 26 → 27 (câu 26 chỉ kiểm số phần tử của `conditions`). Vì vậy P3–P9 lật một bộ lọc thì đồng thời đổi cả 26.

| Ca kiểm thử | Đường đi | Nhánh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.29_01 | P1 | 1S, 11S, 14S, 16S, 18S, 20S, 22S, 24S, 26S | 9/18 |
| WB_UC1.29_02 | P2 | 1Đ | 10/18 |
| WB_UC1.29_10 | P10 | 11Đ, 14Đ, 26Đ | 13/18 |
| WB_UC1.29_05 | P5 | 16Đ | 14/18 |
| WB_UC1.29_06 | P6 | 18Đ | 15/18 |
| WB_UC1.29_07 | P7 | 20Đ | 16/18 |
| WB_UC1.29_08 | P8 | 22Đ | 17/18 |
| WB_UC1.29_09 | P9 | 24Đ | 18/18 |
| WB_UC1.29_03 | P3 | – (đường cơ sở, lật riêng 11) | 18/18 |
| WB_UC1.29_04 | P4 | – (đường cơ sở, lật riêng 14) | 18/18 |

⇒ Bộ ca tối thiểu cho C2: **{WB_UC1.29_01, 02, 05, 06, 07, 08, 09, 10}**, **C2 = 18/18 = 100%**; thêm WB_UC1.29_03, 04 để đủ 10 đường cơ sở. Thêm WB_UC1.29_11 thì phủ đủ 2/2 nhánh của hàm phụ `normalizeOptional` (N2 Sai do chuỗi chỉ có dấu cách; tham số vắng mặt ở WB_UC1.29_01 cũng cho N2 Sai qua `value?.trim()` = `undefined`).

**e) Độ đo C3 – bao phủ điều kiện con**

*CFG cho C3:* hàm không có điều kiện phức hợp (`&&`, `||`): cả 9 điểm quyết định đều chỉ gồm **một** điều kiện, nên không có đỉnh nào cần tách và **CFG cho C3 trùng CFG cho C2** (mục d), V(G) = 31 − 23 + 2 = 10.

Mỗi điều kiện con chính là điều kiện của điểm quyết định, nên bảng điều kiện con trùng bảng điểm quyết định ở mục d: **9 điều kiện × 2 = 18 giá trị**. Câu 13 (`or(ilike(...) ×5)`) chỉ dựng biểu thức SQL, các phép `ilike` do CSDL đánh giá chứ không rẽ nhánh trong mã TS, nên không tính là điều kiện con.

⇒ C3 không phát sinh yêu cầu riêng: bộ ca tối thiểu cho C3 trùng C2, **{WB_UC1.29_01, 02, 05, 06, 07, 08, 09, 10}**, **C3 = C2 = 18/18 = 100%**.

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

*Tiền đề chung:* đăng nhập Phòng TCCB; CSDL có 17 hồ sơ, trong đó **A** "Nguyễn Văn An" (Nam, PGS, "Trưởng khoa", HĐ "Còn hiệu lực", Khoa CNTT), **B** "Phạm Thị Dung" (Nữ, "Đang chờ xét", Khoa CNTT), **C** "Nguyễn Thị Hoa" (Nữ, "Đã thôi việc", Khoa Kinh tế).

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.29_01** | P1 | `GET /api/employees` (không tham số) | 200; `data.total` = tổng số hồ sơ trong CSDL (17, kể cả hồ sơ đã thôi việc), `page = 1`, `pageSize = 20` | Đúng như mong đợi | Đạt |
| **WB_UC1.29_02** | P2 | `GET /api/employees?workStatus=nghi_viec` | 400; `type = "field"`, `error = "Dữ liệu không hợp lệ"`, `fields.workStatus` chứa thông báo mặc định của Zod cho enum | Đúng như mong đợi | Đạt |
| **WB_UC1.29_03** | P3 | `search=Nguyễn Văn An` | 200; `total = 1`, `items[0]` là hồ sơ A | Đúng như mong đợi | Đạt |
| **WB_UC1.29_04** | P4 | `orgUnitId=<id Khoa CNTT>&pageSize=100` | 200; chỉ các hồ sơ có `currentOrgUnitId` = Khoa CNTT (A, B) | Đúng như mong đợi | Đạt |
| **WB_UC1.29_05** | P5 | `workStatus=terminated&pageSize=100` | 200; chỉ hồ sơ "Đã thôi việc" (gồm C), `total` = số hồ sơ `terminated` trong CSDL | Đúng như mong đợi | Đạt |
| **WB_UC1.29_06** | P6 | `contractStatus=valid&pageSize=100` | 200; chỉ các hồ sơ có trạng thái HĐ "Còn hiệu lực" (gồm A) | Đúng như mong đợi | Đạt |
| **WB_UC1.29_07** | P7 | `gender=NU&pageSize=100` | 200; chỉ hồ sơ nữ (gồm B, C) | Đúng như mong đợi | Đạt |
| **WB_UC1.29_08** | P8 | `academicRank=PGS&pageSize=100` | 200; chỉ hồ sơ có học hàm PGS (gồm A) | Đúng như mong đợi | Đạt |
| **WB_UC1.29_09** | P9 | `positionTitle=Trưởng&pageSize=100` | 200; các hồ sơ có chức vụ chứa "Trưởng" (gồm A – Trưởng khoa) | Đúng như mong đợi | Đạt |
| **WB_UC1.29_10** | P10 | `search=Nguyễn` & `orgUnitId=<id Khoa CNTT>` | 200; giao của hai điều kiện: chỉ A (C chứa "Nguyễn" nhưng khác đơn vị; B cùng đơn vị nhưng không khớp từ khóa) | Đúng như mong đợi | Đạt |
| **WB_UC1.29_11** | P1 | `search=%20%20%20` (3 dấu cách) | 200; giống WB_UC1.29_01 (toàn bộ 17 hồ sơ) | Đúng như mong đợi | Đạt |
| **WB_UC1.29_12** | P3 | `search=%` (mã hóa `%25`), sau đó `search=_` | Theo đặc tả: không hồ sơ nào chứa ký tự `%` hay `_` ⇒ `total = 0`, giao diện báo "Không tìm thấy hồ sơ phù hợp." | Đúng như mong đợi | Đạt (lỗi đã sửa) |

**g) Độ bao phủ**

| Độ đo | CFG sử dụng | Thành phần cần phủ | Bộ ca tối thiểu | Kết quả |
| :--- | :--- | :--- | :--- | :---: |
| C1 | CFG C1 (mục c) | 31 câu lệnh | WB_UC1.29_01, 02, 05, 06, 07, 08, 09, 10 | 31/31 = **100%** |
| C2 | CFG C2 (mục d) | 9 điểm quyết định × 2 = 18 nhánh | WB_UC1.29_01, 02, 05–10 (+03, 04 cho đủ 10 đường cơ sở) | 18/18 = **100%** |
| C3 | CFG C3 trùng CFG C2 (mục e) | Không có điều kiện phức hợp; 9 điều kiện đơn × 2 = 18 giá trị (trùng C2) | Như C2 | 18/18 = **100%** |

Hàm phụ `normalizeOptional`: N2 phủ 2/2 nhánh (WB_UC1.29_03, _11); `escapeLike` được thử bằng WB_UC1.29_12.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.31: THÊM MỚI HỒ SƠ NHÂN SỰ

*Đơn vị kiểm thử:* `employees/employee.service.ts` – hàm `create()` (dòng 1031–1101), gộp hàm phụ `assertOrgUnitExists()` (dòng 103–113) và `assertSalaryGradeStepExists()` (dòng 1019–1029); kèm `generateStaffCodes()` (dòng 289–302), `mapUniqueViolation()` (dòng 84–96) và bước Zod `createEmployeeSchema` của route `POST /api/employees` (`employees/employees.routes.ts`, dòng 154–163).

**a) Mã nguồn và đánh số câu lệnh**

```ts
if (!zodHopLe(req.body))                                                      // 1
  throw new ZodError(...);                                                    // 2

export async function create(data: CreateEmployeeInput, actorUserId: string) {
  const nationalId = normalizeOptional(data.nationalId);                       // 3
  const email = normalizeOptional(data.email);                                 // 4
  if (!nationalId)                                                             // 5
    throw new FieldValidationError({ nationalId: "Số CCCD/CMND không hợp lệ" }); // 6
  if (!email)                                                                  // 7
    throw new FieldValidationError({ email: "Email không hợp lệ" });           // 8
  if (!orgUnitId) return;                                                      // 9
  const [unit] = await db.select({ id }).from(orgUnits)
    .where(eq(orgUnits.id, orgUnitId)).limit(1);                               // 10
  if (!unit)                                                                   // 11
    throw new FieldValidationError({ currentOrgUnitId: "Đơn vị không tồn tại" }); // 12
  if (!salaryGradeStepId) return;                                              // 13
  const [step] = await db.select({ id }).from(salaryGradeSteps)
    .where(eq(salaryGradeSteps.id, salaryGradeStepId)).limit(1);               // 14
  if (!step)                                                                   // 15
    throw new FieldValidationError({ salaryGradeStepId: "Bậc lương không tồn tại" }); // 16
  const payload = undefinedToNull({ ...data, workStatus: "pending", contractStatus: "none" }); // 17
  try {
    const [created] = await db.transaction(async (tx) => {                     // 18
      if (await txHasConflict(eq(employees.nationalId, nationalId)))           // 19
        throw new FieldValidationError({ nationalId: "Số CCCD/CMND đã tồn tại" }); // 20
      if (await txHasConflict(sql`lower(${employees.email}) = lower(${email})`)) // 21
        throw new FieldValidationError({ email: "Email đã tồn tại" });         // 22
      const [staffCode] = await generateStaffCodes(tx, 1);                     // 23
      const rows = await tx.insert(employees).values({ ...payload, staffCode }).returning(); // 24
      const row = rows[0];                                                     // 25
      await tx.insert(auditLogs).values({ action: "CREATE", entityType: "employee", entityId: row.id, … }); // 26
      return rows;                                                             // 27
    });
    return created;                                                            // 28
  } catch (error) {
    if (error instanceof FieldValidationError)                                 // 29
      throw error;                                                             // 30
    if (isUniqueViolation(error))                                             // 31
      throw mapUniqueViolation(error);                                         // 32
    throw error;                                                               // 33
  }
}
```

Hàm phụ (không gộp vào CFG chính, phân tích ở cuối mục f):

```ts
async function generateStaffCodes(tx, count) {
  const prefix = `CB${new Date().getFullYear()}`;                                    // G1
  await tx.execute(sql`select pg_advisory_xact_lock(hashtext('employees.staff_code'))`); // G2
  const [row] = await tx.select({ maxNo: max(cast(substring(staff_code …) as integer)) })
    .from(employees).where(sql`staff_code ~ ^CB{YYYY}[0-9]{3,}$`);                   // G3
  const start = Number(row?.maxNo ?? 0) + 1;                                         // G4
  return Array.from({ length: count }, (_, i) => `${prefix}${String(start + i).padStart(3, "0")}`); // G5
}
function mapUniqueViolation(error) {
  const detail = pgErrorOf(error).detail ?? "";                                       // M1
  if (detail.includes("national_id")) return new FieldValidationError({ nationalId: "Số CCCD/CMND đã tồn tại" }); // M2, M3
  if (detail.includes("email"))       return new FieldValidationError({ email: "Email đã tồn tại" });             // M4, M5
  if (detail.includes("staff_code"))  return new FieldValidationError({ staffCode: "Mã cán bộ đã tồn tại" });     // M6, M7
  return new FieldValidationError({}, "Dữ liệu đã tồn tại");                          // M8
}
```

**b) Phân tích mã nguồn và lựa chọn phương pháp**

| Đặc điểm trong mã nguồn | Vị trí | Phương pháp / độ đo áp dụng |
| :--- | :--- | :--- |
| 33 câu lệnh, có tám lệnh `throw` (câu 2, 6, 8, 12, 16, 30, 32, 33) và lệnh `return` ở câu 28 | Câu 1–33 | **C1**: mỗi câu lệnh chạy ít nhất một lần |
| 11 điểm quyết định tường minh và 1 điểm quyết định ngầm ở câu 24 (`INSERT` ném lỗi CSDL thì chuyển sang khối `catch`) | Câu 1, 5, 7, 9, 11, 13, 15, 19, 21, 24, 29, 31 | **C2**: phủ cả hai nhánh của mỗi điểm; thêm **đường cơ sở** vì V(G) = 13 |
| Khối `try/catch`: các `throw` ở 20, 22 và lỗi ở 24 cùng đi tới 29; giá trị của 29 do nơi ném lỗi quyết định | Câu 20, 22, 24 → 29 | Ghi nhận **đường không thực thi được** (P11) |
| `return` ở câu 9, 13 chỉ thoát khỏi hàm phụ được viết thẳng vào (`assertOrgUnitExists`, `assertSalaryGradeStepExists`) | Câu 9, 13 | Nhánh Đ của 9 đi tiếp tới 13, nhánh Đ của 13 đi tiếp tới 17 |
| Câu 5, 7 chỉ đạt nhánh Đúng khi gọi trực tiếp `create()` (Zod ở câu 1 đã chặn CCCD/email rỗng) | Câu 5, 7 | Ca WB_UC1.31_03, 04 gọi trực tiếp hàm |
| Không có điều kiện phức hợp `&&` / `\|\|`; `txHasConflict(...)`, `instanceof`, `isUniqueViolation(...)` đều là một điều kiện | Câu 19, 21, 29, 31 | **C3** trùng **C2** (CFG C3 trùng CFG C2) |
| Hàm phụ `generateStaffCodes()` (có `??` ở G4) và `mapUniqueViolation()` (chuỗi `if` M2, M4, M6) | G1–G5, M1–M8 | Không gộp vào CFG chính; phân tích ở cuối mục f |
| Không có vòng lặp trong `create()`; `Array.from({ length: count })` ở G5 luôn chạy với `count = 1` do `create()` truyền cố định | G5 | Không áp dụng kiểm thử vòng lặp (số lần lặp không thay đổi được từ `create()`) |

**c) Độ đo C1 – bao phủ câu lệnh**

*CFG cho C1:* mỗi đỉnh là một câu lệnh hoặc khối câu lệnh tuần tự (3, 4; 17, 18; 25–28). Thành phần cần phủ là **33 câu lệnh**.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|Đ| n2[2]
    n1 -->|S| n34["3,4"]
    n2 --> E(((end)))
    n34 --> n5{5}
    n5 -->|Đ| n6[6]
    n5 -->|S| n7{7}
    n6 --> E
    n7 -->|Đ| n8[8]
    n7 -->|S| n9{9}
    n8 --> E
    n9 -->|Đ| n13{13}
    n9 -->|S| n10[10]
    n10 --> n11{11}
    n11 -->|Đ| n12[12]
    n11 -->|S| n13
    n12 --> E
    n13 -->|Đ| n1718["17,18"]
    n13 -->|S| n14[14]
    n14 --> n15{15}
    n15 -->|Đ| n16[16]
    n15 -->|S| n1718
    n16 --> E
    n1718 --> n19{19}
    n19 -->|Đ| n20[20]
    n19 -->|S| n21{21}
    n20 --> n29{29}
    n21 -->|Đ| n22[22]
    n21 -->|S| n23[23]
    n22 --> n29
    n23 --> n24{24}
    n24 -->|Đ| n29
    n24 -->|S| n2528["25–28"]
    n2528 --> E
    n29 -->|Đ| n30[30]
    n29 -->|S| n31{31}
    n30 --> E
    n31 -->|Đ| n32[32]
    n31 -->|S| n33[33]
    n32 --> E
    n33 --> E
```

Danh sách cạnh (41 cạnh): `start→1, 1→2 (Đ), 1→(3,4) (S), 2→end, (3,4)→5, 5→6 (Đ), 5→7 (S), 6→end, 7→8 (Đ), 7→9 (S), 8→end, 9→13 (Đ), 9→10 (S), 10→11, 11→12 (Đ), 11→13 (S), 12→end, 13→(17,18) (Đ), 13→14 (S), 14→15, 15→16 (Đ), 15→(17,18) (S), 16→end, (17,18)→19, 19→20 (Đ), 19→21 (S), 20→29, 21→22 (Đ), 21→23 (S), 22→29, 23→24, 24→29 (Đ), 24→(25–28) (S), (25–28)→end, 29→30 (Đ), 29→31 (S), 30→end, 31→32 (Đ), 31→33 (S), 32→end, 33→end`.

*Chọn đường đi:* bắt đầu bằng đường tạo thành công P1 (đi qua nhiều câu lệnh nhất), sau đó chỉ thêm đường đi qua câu lệnh **chưa được phủ**.

| Ca kiểm thử | Đường đi | Câu lệnh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.31_01 | P1: 1, (3,4), 5, 7, 9, 13, (17,18), 19, 21, 23, 24, (25–28) | 1, 3, 4, 5, 7, 9, 13, 17, 18, 19, 21, 23, 24, 25, 26, 27, 28 | 17/33 |
| WB_UC1.31_02 | P2: 1, 2 | 2 | 18/33 |
| WB_UC1.31_03 | P3: 1, (3,4), 5, 6 | 6 | 19/33 |
| WB_UC1.31_04 | P4: 1, (3,4), 5, 7, 8 | 8 | 20/33 |
| WB_UC1.31_06 | P6: 1, (3,4), 5, 7, 9, 10, 11, 12 | 10, 11, 12 | 23/33 |
| WB_UC1.31_10 | P10: 1, (3,4), 5, 7, 9, 13, 14, 15, 16 | 14, 15, 16 | 26/33 |
| WB_UC1.31_07 | P7: 1, (3,4), 5, 7, 9, 13, (17,18), 19, 20, 29, 30 | 20, 29, 30 | 29/33 |
| WB_UC1.31_08 | P8: 1, (3,4), 5, 7, 9, 13, (17,18), 19, 21, 22, 29, 30 | 22 | 30/33 |
| WB_UC1.31_09 | P9: 1, (3,4), 5, 7, 9, 13, (17,18), 19, 21, 23, 24, 29, 31, 32 | 31, 32 | 32/33 |
| WB_UC1.31_12 | P12: 1, (3,4), 5, 7, 9, 13, (17,18), 19, 21, 23, 24, 29, 31, 33 | 33 | 33/33 |

⇒ Bộ ca tối thiểu cho C1: **{WB_UC1.31_01, 02, 03, 04, 06, 07, 08, 09, 10, 12}**, **C1 = 33/33 = 100%**. Mỗi ca phủ riêng ít nhất một câu lệnh mà ca khác không phủ (lần lượt 25–28; 2; 6; 8; 12; 16; 20; 22; 32; 33) nên không bỏ được ca nào; WB_UC1.31_01 có thể thay bằng WB_UC1.31_05 hoặc _13.

**d) Độ đo C2 – bao phủ điểm quyết định**

*CFG cho C2:* cùng cấu trúc với CFG cho C1, nhưng thành phần cần phủ là **24 nhánh** Đ/S của 12 điểm quyết định (kể cả điểm ngầm 24), nên mọi cạnh ra từ đỉnh quyết định đều ghi điều kiện.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: body sai"| n2[2]
    n1 -->|"S: body hợp lệ"| n34["3,4"]
    n2 -->|"400 Zod"| E(((end)))
    n34 --> n5{5}
    n5 -->|"Đ: !nationalId"| n6[6]
    n5 -->|"S: có nationalId"| n7{7}
    n6 -->|"CCCD/CMND không hợp lệ"| E
    n7 -->|"Đ: !email"| n8[8]
    n7 -->|"S: có email"| n9{9}
    n8 -->|"Email không hợp lệ"| E
    n9 -->|"Đ: không chọn đơn vị"| n13{13}
    n9 -->|"S: có chọn đơn vị"| n10[10]
    n10 --> n11{11}
    n11 -->|"Đ: !unit"| n12[12]
    n11 -->|"S: đơn vị tồn tại"| n13
    n12 -->|"400 Đơn vị không tồn tại"| E
    n13 -->|"Đ: không chọn bậc lương"| n1718["17,18"]
    n13 -->|"S: có chọn bậc lương"| n14[14]
    n14 --> n15{15}
    n15 -->|"Đ: !step"| n16[16]
    n15 -->|"S: bậc lương tồn tại"| n1718
    n16 -->|"400 Bậc lương không tồn tại"| E
    n1718 --> n19{19}
    n19 -->|"Đ: trùng CCCD"| n20[20]
    n19 -->|"S: CCCD chưa có"| n21{21}
    n20 -->|"throw CCCD đã tồn tại"| n29{29}
    n21 -->|"Đ: trùng email"| n22[22]
    n21 -->|"S: email chưa có"| n23[23]
    n22 -->|"throw Email đã tồn tại"| n29
    n23 --> n24{24}
    n24 -->|"Đ: INSERT lỗi CSDL"| n29
    n24 -->|"S: INSERT thành công"| n2528["25–28"]
    n2528 -->|"200 hồ sơ mới"| E
    n29 -->|"Đ: FieldValidationError"| n30[30]
    n29 -->|"S: lỗi khác"| n31{31}
    n30 -->|"400 field"| E
    n31 -->|"Đ: mã 23505"| n32[32]
    n31 -->|"S: mã khác 23505"| n33[33]
    n32 -->|"400 mapUniqueViolation"| E
    n33 -->|"lỗi khác → errorHandler"| E
```

*Bảng điểm quyết định:*

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 1 | `!zodHopLe(req.body)` (body không hợp lệ) | WB_UC1.31_02 | WB_UC1.31_01 |
| 5 | `!nationalId` | WB_UC1.31_03 | WB_UC1.31_01 |
| 7 | `!email` | WB_UC1.31_04 | WB_UC1.31_01 |
| 9 | `!orgUnitId` (không chọn đơn vị) | WB_UC1.31_01 | WB_UC1.31_05 |
| 11 | `!unit` (đơn vị không tồn tại) | WB_UC1.31_06 | WB_UC1.31_05 |
| 13 | `!salaryGradeStepId` (không chọn bậc lương) | WB_UC1.31_01 | WB_UC1.31_13 |
| 15 | `!step` (bậc lương không tồn tại) | WB_UC1.31_10 | WB_UC1.31_13 |
| 19 | CCCD đã tồn tại (`txHasConflict`) | WB_UC1.31_07 | WB_UC1.31_01 |
| 21 | Email đã tồn tại, không phân biệt hoa thường (`txHasConflict`) | WB_UC1.31_08 | WB_UC1.31_01 |
| 24 | Lệnh `INSERT` ném lỗi CSDL | WB_UC1.31_09 | WB_UC1.31_01 |
| 29 | `error instanceof FieldValidationError` | WB_UC1.31_07 | WB_UC1.31_09 |
| 31 | `isUniqueViolation(error)` (mã `23505`) | WB_UC1.31_09 | WB_UC1.31_12 |

*Tập đường cơ sở* (V(G) = E − N + 2 = 41 − 30 + 2 = 13 = 12 điểm quyết định + 1):

1. **P1:** 1, (3,4), 5, 7, 9, 13, (17,18), 19, 21, 23, 24, (25–28) *(gốc: tạo thành công, không chọn đơn vị, không chọn bậc lương)*
2. **P2:** 1, 2 *(lật 1)*
3. **P3:** 1, (3,4), 5, 6 *(lật 5)*
4. **P4:** 1, (3,4), 5, 7, 8 *(lật 7)*
5. **P5:** 1, (3,4), 5, 7, 9, 10, 11, 13, (17,18), 19, 21, 23, 24, (25–28) *(lật 9: có chọn đơn vị, đơn vị tồn tại)*
6. **P6:** 1, (3,4), 5, 7, 9, 10, 11, 12 *(lật 11: đơn vị không tồn tại)*
7. **P7:** 1, (3,4), 5, 7, 9, 13, (17,18), 19, 20, 29, 30 *(lật 19)*
8. **P8:** 1, (3,4), 5, 7, 9, 13, (17,18), 19, 21, 22, 29, 30 *(lật 21)*
9. **P9:** 1, (3,4), 5, 7, 9, 13, (17,18), 19, 21, 23, 24, 29, 31, 32 *(lật 24: lỗi 23505)*
10. **P10:** 1, (3,4), 5, 7, 9, 13, 14, 15, 16 *(lật 13 và 15: bậc lương không tồn tại)*
11. **P11:** 1, (3,4), 5, 7, 9, 13, (17,18), 19, 21, 23, 24, 29, 30 *(lật 29 trên P9)* – **không thực thi được**
12. **P12:** 1, (3,4), 5, 7, 9, 13, (17,18), 19, 21, 23, 24, 29, 31, 33 *(lật 31: lỗi CSDL khác 23505)*
13. **P13:** 1, (3,4), 5, 7, 9, 13, 14, 15, (17,18), 19, 21, 23, 24, (25–28) *(lật 13: có chọn bậc lương, bậc lương tồn tại)*

*Đường không thực thi được:* vào 29 từ 20 hoặc 22 thì lỗi luôn là `FieldValidationError` (29 Đúng); vào 29 từ 24 thì lỗi luôn là lỗi CSDL (29 Sai). Do đó mọi đường dạng …20, 29, 31… / …22, 29, 31… / …24, 29, 30… đều không thực thi được, trong đó có P11. Mọi đường thực thi được đều đi cạnh 24→29 đúng bằng số lần đi cạnh 29→31, nên chúng chỉ sinh được 12 đường độc lập tuyến tính: không có đường khả thi nào thay được P11, tập đường cơ sở thực thi được gồm **12/13 đường**.

| Ca kiểm thử | Đường đi | Nhánh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.31_05 | P5 | 1S, 5S, 7S, 9S, 11S, 13Đ, 19S, 21S, 24S | 9/24 |
| WB_UC1.31_02 | P2 | 1Đ | 10/24 |
| WB_UC1.31_03 | P3 | 5Đ | 11/24 |
| WB_UC1.31_04 | P4 | 7Đ | 12/24 |
| WB_UC1.31_06 | P6 | 11Đ | 13/24 |
| WB_UC1.31_13 | P13 | 9Đ, 13S, 15S | 16/24 |
| WB_UC1.31_10 | P10 | 15Đ | 17/24 |
| WB_UC1.31_07 | P7 | 19Đ, 29Đ | 19/24 |
| WB_UC1.31_08 | P8 | 21Đ | 20/24 |
| WB_UC1.31_09 | P9 | 24Đ, 29S, 31Đ | 23/24 |
| WB_UC1.31_12 | P12 | 31S | 24/24 |
| WB_UC1.31_01 | P1 | – (đường cơ sở gốc) | 24/24 |

⇒ Bộ ca tối thiểu cho C2: **{WB_UC1.31_02, 03, 04, 05, 06, 07, 08, 09, 10, 12, 13}** (11 ca), **C2 = 24/24 = 100%**; thêm WB_UC1.31_01 để đủ 12 đường cơ sở thực thi được (P11 không thực thi được).

**e) Độ đo C3 – bao phủ điều kiện con**

*CFG cho C3:* hàm `create()` không có điều kiện phức hợp (`&&`, `||`): mỗi điểm quyết định chỉ gồm **một** điều kiện (kể cả điểm ngầm 24), nên không có đỉnh nào cần tách và **CFG cho C3 trùng CFG cho C2** (mục d), V(G) = 41 − 30 + 2 = 13.

Mỗi điều kiện con chính là điều kiện của điểm quyết định, nên bảng điều kiện con trùng bảng điểm quyết định ở mục d: **12 điều kiện × 2 = 24 giá trị**. Toán tử `??` chỉ xuất hiện trong hàm phụ (G4, M1), được phân tích ở cuối mục f.

⇒ C3 không phát sinh yêu cầu riêng: bộ ca tối thiểu cho C3 trùng C2, **{WB_UC1.31_02–10, 12, 13}**, **C3 = C2 = 24/24 = 100%**.

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

*Body hợp lệ gốc `B`:* `fullName: "Lê Hoàng Long"`, `dob: "1985-05-15"`, `gender: "NAM"`, `nationalId: "001085012399"`, `hometown: "Hà Nội"`, `address: "175 Tây Sơn"`, `email: "long.lh@tlu.edu.vn"`, `phone: "0987650001"`, `educationLevel: "LOP_12_12"`, `academicRank: "THAC_SI"`.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.31_01** | P1 | Tiền đề: mã lớn nhất năm 2026 là `CB2026nnn` (CSDL kiểm thử chưa có mã nào ⇒ `nnn = 000`), CSDL chưa có CCCD `001085012399` và email trên.<br>`POST /api/employees` với `B` (gửi kèm `staffCode: "HACKED"`, `workStatus: "working"`) | 200; `staffCode = CB2026{nnn+1}` (bỏ qua giá trị client gửi), `workStatus = "pending"`, `contractStatus = "none"`, `taxCode = null`; `audit_logs` có bản ghi `CREATE` | Đúng như mong đợi | Đạt |
| **WB_UC1.31_02** | P2 | `B` với `fullName: ""`, `nationalId: "00108501239"`, `email: "long.lh@"`, `dob: "1990-02-31"` | 400; `error = "Dữ liệu không hợp lệ"`; `fields`: `fullName` "Họ tên không được để trống", `nationalId` "Số CCCD phải gồm đúng 12 chữ số", `email` "Email không hợp lệ", `dob` "Ngày không hợp lệ"; không tạo hồ sơ | Đúng như mong đợi | Đạt |
| **WB_UC1.31_03** | P3 | Gọi trực tiếp `create({ ...B, nationalId: "   " }, actorId)` | Ném `FieldValidationError`, `fields.nationalId = "Số CCCD/CMND không hợp lệ"` (≈ 400) | Đúng như mong đợi | Chỉ thực thi được khi gọi trực tiếp hàm (Zod chặn ở đỉnh 1). Đạt |
| **WB_UC1.31_04** | P4 | Gọi trực tiếp `create({ ...B, nationalId: "001085012401", email: "  " }, actorId)` | Ném `FieldValidationError`, `fields.email = "Email không hợp lệ"` | Đúng như mong đợi | Đạt |
| **WB_UC1.31_05** | P5 | `B` với `nationalId: "001085012502"`, `email: "long.lh5@tlu.edu.vn"`, `currentOrgUnitId: <id Khoa CNTT>` (đơn vị tồn tại) | 200; hồ sơ lưu `currentOrgUnitId` = Khoa CNTT, `workStatus = "pending"` | Đúng như mong đợi | Đạt |
| **WB_UC1.31_06** | P6 | `B` với `nationalId: "001085012501"`, `email: "long.lh6@tlu.edu.vn"`, `currentOrgUnitId: "00000000-0000-4000-8000-000000000000"` (UUID đúng định dạng nhưng không tồn tại) | Theo đặc tả (E1): 400, báo lỗi trường Đơn vị công tác, không tạo hồ sơ | Đúng như mong đợi | Đạt (lỗi đã sửa) |
| **WB_UC1.31_07** | P7 | Tiền đề: đã có hồ sơ `CB2026001` với CCCD `001085012399` (tạo ở WB_UC1.31_01).<br>`B` với `email: "long.lh2@tlu.edu.vn"` | 400; `fields.nationalId = "Số CCCD/CMND đã tồn tại"`; không tạo hồ sơ, không ghi audit, mã lớn nhất không đổi | Đúng như mong đợi | Đạt |
| **WB_UC1.31_08** | P8 | Tiền đề: như WB_UC1.31_07.<br>`B` với `nationalId: "001085012400"`, `email: "LONG.LH@TLU.EDU.VN"` (trùng `long.lh@tlu.edu.vn`, khác hoa thường) | 400; `fields.email = "Email đã tồn tại"`; không tạo hồ sơ | Đúng như mong đợi | Đạt (lỗi đã sửa) |
| **WB_UC1.31_09** | P9 | Giao dịch T1 `INSERT` một hồ sơ CCCD `001085012500` nhưng **chưa commit**; trong lúc đó `POST` `B'` (`nationalId: "001085012500"`, `email: "long.lh3@tlu.edu.vn"`). T1 chỉ commit sau khi yêu cầu đã qua kiểm tra 19 và bị chặn ở lệnh `INSERT` (đợi khóa chỉ mục UNIQUE, kiểm qua `pg_stat_activity`) | `INSERT` vi phạm `employees_national_id_unique` (23505) → `mapUniqueViolation` → 400, `fields.nationalId = "Số CCCD/CMND đã tồn tại"`; CSDL chỉ có 1 hồ sơ CCCD này | Đúng như mong đợi | Đạt |
| **WB_UC1.31_10** | P10 | `B` với `nationalId: "001085012401"`, `email: "long.lh7@tlu.edu.vn"`, `salaryGradeStepId: "00000000-0000-4000-8000-000000000000"` (bậc lương không tồn tại) | 400; `type = "field"`, `fields = { salaryGradeStepId: "Bậc lương không tồn tại" }`; không tạo hồ sơ | Đúng như mong đợi | Đạt (lỗi đã sửa) |
| **WB_UC1.31_11** | P11 | – | – | — | **Không thực thi được** (xem giải thích ở mục d) |
| **WB_UC1.31_12** | P12 | `B` với `nationalId: "001085012402"`, `email: "long.lh8@tlu.edu.vn"`, `portraitFileId: "00000000-0000-4000-8000-000000000000"` (tệp ảnh chân dung không tồn tại) | `INSERT` vi phạm khóa ngoại `23503` (không phải 23505) → `throw error` (33) → `errorHandler` nhận mã PG qua `.cause`: 400 dạng toast `"Dữ liệu tham chiếu không tồn tại"` (không phải 500), không tạo hồ sơ | Đúng như mong đợi | Đạt |
| **WB_UC1.31_13** | P13 | `B` với `nationalId: "001085012403"`, `email: "long.lh9@tlu.edu.vn"`, `salaryGradeStepId: <id một bậc lương có trong CSDL>` | 200; hồ sơ lưu `salaryGradeStepId` đã chọn, `workStatus = "pending"` | Đúng như mong đợi | Đạt |

*Phân tích hàm phụ (không gộp vào CFG chính):*

- `generateStaffCodes()` (G1–G5): năm câu lệnh tuần tự, được phủ bởi mọi ca đi qua câu 23 (WB_UC1.31_01, 05, 09, 12, 13). Toán tử `??` ở G4 (`row?.maxNo ?? 0`) nhận cả hai giá trị: `maxNo = null` (năm 2026 chưa có mã nào) ở WB_UC1.31_01 ⇒ `CB2026001`; `maxNo` khác `null` ở các ca tạo thành công chạy sau đó (WB_UC1.31_05, 13). `Array.from` ở G5 luôn lặp đúng 1 lần (`count = 1`).
- `mapUniqueViolation()` (M1–M8): chỉ nhánh M2 Đúng (`detail` chứa `national_id`) đạt được qua `create()`, phủ bởi WB_UC1.31_09. Các nhánh M2 Sai → M4, M6, M8 không xảy ra qua `create()`: cột `email` của bảng `employees` không có ràng buộc UNIQUE, còn `staff_code` được sinh dưới khóa `pg_advisory_xact_lock` nên không trùng.

**g) Độ bao phủ**

| Độ đo | CFG sử dụng | Thành phần cần phủ | Bộ ca tối thiểu | Kết quả |
| :--- | :--- | :--- | :--- | :---: |
| C1 | CFG C1 (mục c) | 33 câu lệnh | WB_UC1.31_01, 02, 03, 04, 06, 07, 08, 09, 10, 12 | 33/33 = **100%** |
| C2 | CFG C2 (mục d) | 12 điểm quyết định × 2 = 24 nhánh | WB_UC1.31_02–10, 12, 13 (+01 cho đường cơ sở P1; P11 không thực thi được) | 24/24 = **100%** |
| C3 | CFG C3 trùng CFG C2 (mục e) | Không có điều kiện phức hợp; 12 điều kiện đơn × 2 = 24 giá trị (trùng C2) | Như C2 | 24/24 = **100%** |

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.33: ĐÁNH DẤU THÔI VIỆC NHÂN SỰ

*Đơn vị kiểm thử:* `terminations/termination.service.ts` – hàm `terminate()` (dòng 57–182), gộp hàm phụ `hasActiveContract()` (dòng 43–55); kèm bước Zod của route `POST /api/employees/:employeeId/terminate` (`terminations/terminations.routes.ts`, dòng 29–38).

**a) Mã nguồn và đánh số câu lệnh**

```ts
if (!zodHopLe(req.params, req.body))                                          // 1
  throw new ZodError(...);                                                    // 2

export async function terminate(employeeId, data, userId) {
  const [emp] = await db.select({ id, workStatus, contractStatus, currentPositionTitle })
    .from(employees).where(eq(employees.id, employeeId)).limit(1);             // 3
  if (!emp)                                                                    // 4
    throw new NotFoundError(EMPLOYEE_NOT_FOUND_MESSAGE);                       // 5
  if (emp.workStatus === "terminated")                                         // 6
    throw new BadRequestError(ALREADY_TERMINATED_MESSAGE);                     // 7
  const openAssignments = await db.select({ id, positionTitle }).from(employeeAssignments)
    .where(and(eq(employeeId), isNull(endedOn)));                              // 8
  if (isManagerPosition(emp.currentPositionTitle) ||
      openAssignments.some((a) => isManagerPosition(a.positionTitle)))         // 9
    throw new BadRequestError(MANAGER_POSITION_MESSAGE);                       // 10
  if (contractStatus === "valid")                                              // 11
    liquidatesContract = true;                                                 // 12
  else if (contractStatus === "renewal_wait")                                  // 13
    liquidatesContract = false;                                                // 14
  else {
    const [validContract] = await db.select({ id }).from(employmentContracts)
      .where(and(eq(employeeId), eq(status, "valid"))).limit(1);               // 15
    liquidatesContract = !!validContract;                                      // 16
  }
  if (liquidatesContract && !data.contractLiquidationReason)                   // 17
    throw new FieldValidationError(
      { contractLiquidationReason: "Lý do thanh lý hợp đồng trước hạn không được để trống" },
      ACTIVE_CONTRACT_WARNING);                                                // 18
  const contractLiquidationReason = liquidatesContract                         // 19
    ? (data.contractLiquidationReason ?? null)                                 // 20
    : null;                                                                    // 21
  return await db.transaction(async (tx) => {
    const [termination] = await tx.insert(employeeTerminations).values({ …, isAuto: false }).returning(); // 22
    await tx.update(employees).set({ workStatus: "terminated",
      currentOrgUnitId: null, currentPositionTitle: null, terminatedOn, terminationReason }); // 23
    await tx.update(employmentContracts).set({ status: "expired", … })
      .where(status not in ('expired','terminated'));                          // 24
    await recomputeEmployeeContractStatus(tx, employeeId);                    // 25
    await tx.update(employeeAssignments).set({ endedOn, eventType: "DISMISS" })
      .where(endedOn is null);                                                 // 26
    const [linkedUser] = await tx.select({ id }).from(authUsers)
      .where(eq(authUsers.employeeId, employeeId)).limit(1);                   // 27
    if (linkedUser) {                                                          // 28
      await tx.update(authUsers).set({ status: "locked" });                    // 29
      await tx.delete(sessionTable).where(eq(sessionTable.userId, linkedUser.id)); // 30
    }
    await tx.insert(auditLogs).values({ action: "TERMINATE", … });             // 31
    return termination!;                                                      // 32
  });
}
```

Hằng thông báo: `ALREADY_TERMINATED_MESSAGE = "Nhân sự này đã được đánh dấu thôi việc trước đó."`, `MANAGER_POSITION_MESSAGE = "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."`, `ACTIVE_CONTRACT_WARNING = "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."`.

**b) Phân tích mã nguồn và lựa chọn phương pháp**

| Đặc điểm trong mã nguồn | Vị trí | Phương pháp / độ đo áp dụng |
| :--- | :--- | :--- |
| 32 câu lệnh, có năm lệnh `throw` (câu 2, 5, 7, 10, 18) và lệnh `return` ở câu 32 | Câu 1–32 | **C1**: mỗi câu lệnh chạy ít nhất một lần |
| Chín điểm quyết định: bước Zod, bảy `if` và toán tử `?:` ở câu 19 | Câu 1, 4, 6, 9, 11, 13, 17, 19, 28 | **C2**: phủ cả hai nhánh của mỗi điểm; thêm **đường cơ sở** vì V(G) = 10 |
| Điều kiện phức hợp: câu 9 nối bằng `\|\|` (2 điều kiện con), câu 17 nối bằng `&&` (2 điều kiện con) | Câu 9, 17 | **C3**: vẽ CFG riêng, tách mỗi điều kiện con thành một đỉnh theo đánh giá tắt |
| `liquidatesContract` được gán ở 12, 14 hoặc 16 và dùng lại ở 17, 19 ⇒ nhánh của 17, 19 phụ thuộc nhánh của 11, 13 | Câu 11–19 | Ghi nhận **đường không thực thi được** khi chọn đường cơ sở |
| `??` trong biểu thức giá trị: câu 20 (`data.contractLiquidationReason ?? null`), câu 31 (`linkedUser?.id ?? null`) | Câu 20, 31 | Không tính là điểm quyết định (quy ước chỉ tính `if`, `?:`). Ở câu 20, vế phải `null` không bao giờ được chọn vì đi tới 20 thì 17 Sai và `liquidatesContract` Đúng, tức lý do thanh lý khác rỗng; câu 31 phụ thuộc hoàn toàn vào 28 |
| Hàm phụ `hasActiveContract()` được viết thẳng vào câu 11–16 | Câu 11–16 | Tính như câu lệnh của hàm chính |
| Không có vòng lặp do hàm tự viết; `openAssignments.some(...)` là duyệt ẩn trong thư viện (dừng ở phần tử Đúng đầu tiên), `isManagerPosition` là hàm dùng chung | Câu 9 | Không dựng CFG vòng lặp; dữ liệu thử có phân công đang mở không chức vụ (WB_UC1.33_07, `some` cho Sai) và có phân công quản lý đang mở (WB_UC1.33_11, `some` cho Đúng) |

**c) Độ đo C1 – bao phủ câu lệnh**

*CFG cho C1:* mỗi đỉnh là một câu lệnh hoặc khối câu lệnh tuần tự (15, 16; 22–27; 29, 30; 31, 32); điều kiện phức hợp ở câu 9 và 17 giữ nguyên là **một** đỉnh. Thành phần cần phủ là **32 câu lệnh**.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|Đ| n2[2]
    n1 -->|S| n3[3]
    n2 --> E(((end)))
    n3 --> n4{4}
    n4 -->|Đ| n5[5]
    n4 -->|S| n6{6}
    n5 --> E
    n6 -->|Đ| n7[7]
    n6 -->|S| n8[8]
    n7 --> E
    n8 --> n9{9}
    n9 -->|Đ| n10[10]
    n9 -->|S| n11{11}
    n10 --> E
    n11 -->|Đ| n12[12]
    n11 -->|S| n13{13}
    n12 --> n17{17}
    n13 -->|Đ| n14[14]
    n13 -->|S| n1516["15,16"]
    n14 --> n17
    n1516 --> n17
    n17 -->|Đ| n18[18]
    n17 -->|S| n19{19}
    n18 --> E
    n19 -->|Đ| n20[20]
    n19 -->|S| n21[21]
    n20 --> n2227["22–27"]
    n21 --> n2227
    n2227 --> n28{28}
    n28 -->|Đ| n2930["29,30"]
    n28 -->|S| n3132["31,32"]
    n2930 --> n3132
    n3132 --> E
```

Danh sách cạnh (34 cạnh): `start→1, 1→2 (Đ), 1→3 (S), 2→end, 3→4, 4→5 (Đ), 4→6 (S), 5→end, 6→7 (Đ), 6→8 (S), 7→end, 8→9, 9→10 (Đ), 9→11 (S), 10→end, 11→12 (Đ), 11→13 (S), 12→17, 13→14 (Đ), 13→(15,16) (S), 14→17, (15,16)→17, 17→18 (Đ), 17→19 (S), 18→end, 19→20 (Đ), 19→21 (S), 20→(22–27), 21→(22–27), (22–27)→28, 28→(29,30) (Đ), 28→(31,32) (S), (29,30)→(31,32), (31,32)→end`.

*Chọn đường đi:* bắt đầu bằng đường dài nhất (P1), sau đó chỉ thêm đường đi qua câu lệnh **chưa được phủ**.

| Ca kiểm thử | Đường đi | Câu lệnh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.33_01 | P1: 1, 3, 4, 6, 8, 9, 11, 12, 17, 19, 20, (22–27), 28, (29,30), (31,32) | 1, 3, 4, 6, 8, 9, 11, 12, 17, 19, 20, 22–27, 28, 29, 30, 31, 32 | 22/32 |
| WB_UC1.33_02 | P2: 1, 2 | 2 | 23/32 |
| WB_UC1.33_03 | P3: 1, 3, 4, 5 | 5 | 24/32 |
| WB_UC1.33_04 | P4: 1, 3, 4, 6, 7 | 7 | 25/32 |
| WB_UC1.33_05 | P5: 1, 3, 4, 6, 8, 9, 10 | 10 | 26/32 |
| WB_UC1.33_06 | P6: 1, 3, 4, 6, 8, 9, 11, 13, 14, 17, 19, 21, (22–27), 28, (31,32) | 13, 14, 21 | 29/32 |
| WB_UC1.33_07 | P7: 1, 3, 4, 6, 8, 9, 11, 13, (15,16), 17, 19, 21, (22–27), 28, (29,30), (31,32) | 15, 16 | 31/32 |
| WB_UC1.33_08 | P8: 1, 3, 4, 6, 8, 9, 11, 12, 17, 18 | 18 | 32/32 |

⇒ Bộ ca tối thiểu cho C1: **{WB_UC1.33_01, 02, 03, 04, 05, 06, 07, 08}**, **C1 = 32/32 = 100%**.

**d) Độ đo C2 – bao phủ điểm quyết định**

*CFG cho C2:* cùng cấu trúc với CFG cho C1 (điều kiện phức hợp 9 và 17 vẫn là một đỉnh), nhưng thành phần cần phủ là **18 nhánh** Đ/S của 9 điểm quyết định, nên mọi cạnh ra từ đỉnh quyết định đều ghi điều kiện.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: dữ liệu sai"| n2[2]
    n1 -->|"S: dữ liệu hợp lệ"| n3[3]
    n2 -->|"400 Zod"| E(((end)))
    n3 --> n4{4}
    n4 -->|"Đ: !emp"| n5[5]
    n4 -->|"S: có hồ sơ"| n6{6}
    n5 -->|"404"| E
    n6 -->|"Đ: đã thôi việc"| n7[7]
    n6 -->|"S: chưa thôi việc"| n8[8]
    n7 -->|"400 E1"| E
    n8 --> n9{9}
    n9 -->|"Đ: giữ chức vụ quản lý"| n10[10]
    n9 -->|"S: không giữ chức vụ quản lý"| n11{11}
    n10 -->|"400 E2"| E
    n11 -->|"Đ: contractStatus = valid"| n12[12]
    n11 -->|"S: khác valid"| n13{13}
    n12 --> n17{17}
    n13 -->|"Đ: contractStatus = renewal_wait"| n14[14]
    n13 -->|"S: trạng thái khác"| n1516["15,16"]
    n14 --> n17
    n1516 --> n17
    n17 -->|"Đ: thanh lý HĐ, thiếu lý do"| n18[18]
    n17 -->|"S: không thanh lý hoặc có lý do"| n19{19}
    n18 -->|"400 A1"| E
    n19 -->|"Đ: liquidatesContract"| n20[20]
    n19 -->|"S: không thanh lý"| n21[21]
    n20 --> n2227["22–27"]
    n21 --> n2227
    n2227 --> n28{28}
    n28 -->|"Đ: có tài khoản liên kết"| n2930["29,30"]
    n28 -->|"S: không có tài khoản"| n3132["31,32"]
    n2930 --> n3132
    n3132 -->|"200 bản ghi thôi việc"| E
```

*Bảng điểm quyết định:*

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 1 | `!zodHopLe(req.params, req.body)` (dữ liệu không hợp lệ) | WB_UC1.33_02 | WB_UC1.33_01 |
| 4 | `!emp` | WB_UC1.33_03 | WB_UC1.33_01 |
| 6 | `emp.workStatus === "terminated"` | WB_UC1.33_04 | WB_UC1.33_01 |
| 9 | `isManagerPosition(title) \|\| openAssignments.some(...)` | WB_UC1.33_05 | WB_UC1.33_01 |
| 11 | `contractStatus === "valid"` | WB_UC1.33_01 | WB_UC1.33_06 |
| 13 | `contractStatus === "renewal_wait"` | WB_UC1.33_06 | WB_UC1.33_07 |
| 17 | `liquidatesContract && !data.contractLiquidationReason` | WB_UC1.33_08 | WB_UC1.33_01 |
| 19 | `liquidatesContract` (toán tử `?:`) | WB_UC1.33_01 | WB_UC1.33_06 |
| 28 | `linkedUser` | WB_UC1.33_01 | WB_UC1.33_06 |

*Tập đường cơ sở* (V(G) = E − N + 2 = 34 − 26 + 2 = 10 = 9 điểm quyết định + 1):

1. **P1:** 1, 3, 4, 6, 8, 9, 11, 12, 17, 19, 20, (22–27), 28, (29,30), (31,32) *(gốc: HĐ "Còn hiệu lực", có lý do thanh lý, có tài khoản liên kết)*
2. **P2:** 1, 2 *(lật 1)*
3. **P3:** 1, 3, 4, 5 *(lật 4)*
4. **P4:** 1, 3, 4, 6, 7 *(lật 6)*
5. **P5:** 1, 3, 4, 6, 8, 9, 10 *(lật 9)*
6. **P6:** 1, 3, 4, 6, 8, 9, 11, 13, 14, 17, 19, 21, (22–27), 28, (31,32) *(lật 11, 13 Đúng; kéo theo 19 Sai; không có tài khoản)*
7. **P7:** 1, 3, 4, 6, 8, 9, 11, 13, (15,16), 17, 19, 21, (22–27), 28, (29,30), (31,32) *(lật 13: truy vấn không thấy HĐ "valid")*
8. **P8:** 1, 3, 4, 6, 8, 9, 11, 12, 17, 18 *(lật 17)*
9. **P9:** 1, 3, 4, 6, 8, 9, 11, 12, 17, 19, 20, (22–27), 28, (31,32) *(lật 28)*
10. **P10:** 1, 3, 4, 6, 8, 9, 11, 13, (15,16), 17, 19, 20, (22–27), 28, (29,30), (31,32) *(lật 13: truy vấn **thấy** HĐ "valid")*

P10 không thêm cạnh mới nhưng độc lập tuyến tính với P1–P9 (đỉnh 15,16 cho `true` và 19 Đúng); 10 đường có hạng 10 trên ma trận cạnh.

*Đường không thực thi được:* đi qua 12 (`liquidatesContract = true`) thì 19 bắt buộc Đúng, nên mọi đường …12, 17, 19, 21… không thực thi được; đi qua 14 (`liquidatesContract = false`) thì 17 và 19 bắt buộc Sai, nên mọi đường …14, 17, 18… và …14, 17, 19, 20… không thực thi được.

| Ca kiểm thử | Đường đi | Nhánh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.33_01 | P1 | 1S, 4S, 6S, 9S, 11Đ, 17S, 19Đ, 28Đ | 8/18 |
| WB_UC1.33_02 | P2 | 1Đ | 9/18 |
| WB_UC1.33_03 | P3 | 4Đ | 10/18 |
| WB_UC1.33_04 | P4 | 6Đ | 11/18 |
| WB_UC1.33_05 | P5 | 9Đ | 12/18 |
| WB_UC1.33_06 | P6 | 11S, 13Đ, 19S, 28S | 16/18 |
| WB_UC1.33_07 | P7 | 13S | 17/18 |
| WB_UC1.33_08 | P8 | 17Đ | 18/18 |
| WB_UC1.33_09 | P9 | – (đường cơ sở, lật riêng 28) | 18/18 |
| WB_UC1.33_10 | P10 | – (đường cơ sở, 15,16 cho `true`) | 18/18 |

⇒ Bộ ca tối thiểu cho C2: **{WB_UC1.33_01, 02, 03, 04, 05, 06, 07, 08}**, **C2 = 18/18 = 100%**; thêm WB_UC1.33_09, 10 để đủ 10 đường cơ sở.

**e) Độ đo C3 – bao phủ điều kiện con**

*CFG cho C3:* tách điều kiện phức hợp thành các đỉnh điều kiện con, nối theo đánh giá tắt (với `||`, điều kiện con Đúng thì nhảy thẳng sang nhánh Đúng; với `&&`, điều kiện con Sai thì nhảy thẳng sang nhánh Sai, không đánh giá điều kiện con sau).

- Câu 9 → **9a** `isManagerPosition(emp.currentPositionTitle)`, **9b** `openAssignments.some(a => isManagerPosition(a.positionTitle))`. 9a Đúng ⇒ đi thẳng tới 10.
- Câu 17 → **17a** `liquidatesContract`, **17b** `!data.contractLiquidationReason`. 17a Sai ⇒ đi thẳng tới 19.
- Các điểm quyết định còn lại là điều kiện đơn, giữ nguyên.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|Đ| n2[2]
    n1 -->|S| n3[3]
    n2 --> E(((end)))
    n3 --> n4{4}
    n4 -->|Đ| n5[5]
    n4 -->|S| n6{6}
    n5 --> E
    n6 -->|Đ| n7[7]
    n6 -->|S| n8[8]
    n7 --> E
    n8 --> n9a{"9a"}
    n9a -->|Đ| n10[10]
    n9a -->|S| n9b{"9b"}
    n9b -->|Đ| n10
    n9b -->|S| n11{11}
    n10 --> E
    n11 -->|Đ| n12[12]
    n11 -->|S| n13{13}
    n12 --> n17a{"17a"}
    n13 -->|Đ| n14[14]
    n13 -->|S| n1516["15,16"]
    n14 --> n17a
    n1516 --> n17a
    n17a -->|Đ| n17b{"17b"}
    n17a -->|S| n19{19}
    n17b -->|Đ| n18[18]
    n17b -->|S| n19
    n18 --> E
    n19 -->|Đ| n20[20]
    n19 -->|S| n21[21]
    n20 --> n2227["22–27"]
    n21 --> n2227
    n2227 --> n28{28}
    n28 -->|Đ| n2930["29,30"]
    n28 -->|S| n3132["31,32"]
    n2930 --> n3132
    n3132 --> E
```

Danh sách cạnh (38 cạnh): `start→1, 1→2 (Đ), 1→3 (S), 2→end, 3→4, 4→5 (Đ), 4→6 (S), 5→end, 6→7 (Đ), 6→8 (S), 7→end, 8→9a, 9a→10 (Đ), 9a→9b (S), 9b→10 (Đ), 9b→11 (S), 10→end, 11→12 (Đ), 11→13 (S), 12→17a, 13→14 (Đ), 13→(15,16) (S), 14→17a, (15,16)→17a, 17a→17b (Đ), 17a→19 (S), 17b→18 (Đ), 17b→19 (S), 18→end, 19→20 (Đ), 19→21 (S), 20→(22–27), 21→(22–27), (22–27)→28, 28→(29,30) (Đ), 28→(31,32) (S), (29,30)→(31,32), (31,32)→end`.
V(G) trên CFG C3 = E − N + 2 = 38 − 28 + 2 = 12 = 11 đỉnh điều kiện + 1.

*Bảng điều kiện con* (chỉ tính điều kiện con **thực sự được đánh giá**):

| Điểm quyết định | Điều kiện con | Đúng | Sai |
|---|---|---|---|
| 9 | 9a – `isManagerPosition(emp.currentPositionTitle)` | WB_UC1.33_05 | WB_UC1.33_01 |
| 9 | 9b – `openAssignments.some(a => isManagerPosition(a.positionTitle))` | WB_UC1.33_11 | WB_UC1.33_01 |
| 17 | 17a – `liquidatesContract` | WB_UC1.33_01 | WB_UC1.33_06 |
| 17 | 17b – `!data.contractLiquidationReason` | WB_UC1.33_08 | WB_UC1.33_01 |

Ở WB_UC1.33_05, 9a Đúng nên 9b không được đánh giá ⇒ cần WB_UC1.33_11 cho 9b Đúng. Ở WB_UC1.33_06, 17a Sai nên 17b không được đánh giá.

| Ca kiểm thử | Đường đi trên CFG C3 | Giá trị điều kiện con | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.33_01 | 1, 3, 4, 6, 8, 9a, 9b, 11, 12, 17a, 17b, 19, 20, (22–27), 28, (29,30), (31,32) | 9a=S, 9b=S, 17a=Đ, 17b=S | 4/8 |
| WB_UC1.33_05 | 1, 3, 4, 6, 8, 9a, 10 | 9a=Đ | 5/8 |
| WB_UC1.33_11 | 1, 3, 4, 6, 8, 9a, 9b, 10 | 9a=S, 9b=Đ | 6/8 |
| WB_UC1.33_06 | 1, 3, 4, 6, 8, 9a, 9b, 11, 13, 14, 17a, 19, 21, (22–27), 28, (31,32) | 9a=S, 9b=S, 17a=S | 7/8 |
| WB_UC1.33_08 | 1, 3, 4, 6, 8, 9a, 9b, 11, 12, 17a, 17b, 18 | 9a=S, 9b=S, 17a=Đ, 17b=Đ | 8/8 |

⇒ Bộ ca tối thiểu cho C3: **{WB_UC1.33_01, 05, 06, 08, 11}**, **C3 = 8/8 = 100%**. WB_UC1.33_11 chỉ cần cho C3: C1 và C2 không đòi hỏi 9b Đúng vì nhánh 9 Đúng đã được WB_UC1.33_05 phủ qua 9a.

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

*Tiền đề chung:* đăng nhập Phòng TCCB; `POST /api/employees/{id}/terminate`; hồ sơ "Đang công tác" tại Khoa CNTT, không chức vụ; HĐ "Còn hiệu lực" từ 01/01/2025 đến 31/12/2027 (trừ khi ghi khác).

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.33_01** | P1 | Tiền đề: hồ sơ `contractStatus = "valid"`, HĐ "Còn hiệu lực" đến 31/12/2027, có tài khoản liên kết đang đăng nhập.<br>Body: `terminatedOn: "2026-09-30"`, `reason: "Định cư nước ngoài"`, `contractLiquidationReason: "Thỏa thuận chấm dứt HĐ trước hạn"` | 200; bản ghi thôi việc có `contractLiquidationReason` như trên; nhân sự `workStatus = "terminated"`, `contractStatus = "expired"`, `currentOrgUnitId = null`; mọi HĐ "expired"; tài khoản `status = "locked"`, phiên đăng nhập bị xóa; audit `TERMINATE` | Đúng như mong đợi | Đạt |
| **WB_UC1.33_02** | P2 | Hồ sơ `contractStatus = "expired"`; body `terminatedOn: "2026-09-31"`, `reason: "Nghỉ việc"`; sau đó `terminatedOn: "2026-09-30"`, `reason: "  "` | 400; `fields.terminatedOn = "Ngày thôi việc không hợp lệ"`; lần 2: `fields.reason = "Lý do thôi việc không được để trống"`; trạng thái không đổi | Đúng như mong đợi | Đạt |
| **WB_UC1.33_03** | P3 | `id = 00000000-0000-4000-8000-000000000000`; body hợp lệ | 404; `error = "Không tìm thấy hồ sơ nhân sự"` | Đúng như mong đợi | Đạt |
| **WB_UC1.33_04** | P4 | Hồ sơ `workStatus = "terminated"`; body `terminatedOn: "2026-09-30"`, `reason: "Nghỉ việc"` | 400; `error = "Nhân sự này đã được đánh dấu thôi việc trước đó."` | Đúng như mong đợi | Đạt |
| **WB_UC1.33_05** | P5 | Hồ sơ `currentPositionTitle = "Trưởng khoa"`, phân công "Trưởng khoa" đang mở, có tài khoản; body `terminatedOn: "2026-09-30"`, `reason: "Nghỉ hưu"` | 400; `error = "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."`; vẫn "working", tài khoản vẫn "active" | Đúng như mong đợi | Đạt |
| **WB_UC1.33_06** | P6 | Hồ sơ `contractStatus = "renewal_wait"` (HĐ "Chờ gia hạn" 01/10/2025–30/09/2026), không có tài khoản; body `terminatedOn: "2026-09-30"`, `reason: "Không có nhu cầu ký tiếp"` (không gửi lý do thanh lý) | 200; không đòi lý do thanh lý; `contractLiquidationReason = null`; nhân sự "terminated", `contractStatus = "expired"`, gỡ khỏi đơn vị; không khóa tài khoản nào | Đúng như mong đợi | Đạt |
| **WB_UC1.33_07** | P7 | Hồ sơ `contractStatus = "expired"`, HĐ "Hết hiệu lực" (2024), 1 phân công không chức vụ đang mở, có tài khoản; body `terminatedOn: "2026-09-30"`, `reason: "Chuyển công tác theo nguyện vọng"` | 200; "terminated", `currentOrgUnitId = null`, `terminatedOn = "2026-09-30"`; phân công có `endedOn = "2026-09-30"`; tài khoản "locked", hết phiên; audit `TERMINATE` | Đúng như mong đợi | Đạt |
| **WB_UC1.33_08** | P8 | Như WB_UC1.33_01 nhưng **không** gửi `contractLiquidationReason` (và lần 2 gửi `"   "` – Zod đổi thành `undefined`) | 400; `error = "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."`, `fields.contractLiquidationReason = "Lý do thanh lý hợp đồng trước hạn không được để trống"`; vẫn "working" | Đúng như mong đợi | Đạt |
| **WB_UC1.33_09** | P9 | Như WB_UC1.33_01, hồ sơ **không** có tài khoản liên kết | 200; giống WB_UC1.33_01 nhưng audit có `lockedUserId = null`, không tài khoản nào bị khóa | Đúng như mong đợi | Đạt |
| **WB_UC1.33_10** | P10 | Tiền đề: hồ sơ có HĐ "Còn hiệu lực" 01/01/2025–31/12/2026 và HĐ "Chưa có hiệu lực" từ 01/01/2027 ⇒ `contractStatus = "not_effective"`.<br>Lần 1: body không có lý do thanh lý; lần 2: body như WB_UC1.33_01 | Lần 1: đi 15,16 → 17 Đúng → 400 A1. Lần 2: 200; lưu lý do thanh lý; **cả hai** HĐ chuyển "expired" (kể cả HĐ chưa có hiệu lực); nhân sự "terminated" | Đúng như mong đợi | Đạt |
| **WB_UC1.33_11** | P5 (C3: 9a S, 9b Đ) | Hồ sơ `currentPositionTitle = "Giảng viên"`, có phân công **đang mở** với `positionTitle = "Trưởng bộ môn"`; body hợp lệ | 400; `error = "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."` | Đúng như mong đợi | Đạt |
| **WB_UC1.33_12** | P7 (28 → Sai) | Hồ sơ "Đang chờ xét", `contractStatus = "none"`, **chưa từng có HĐ**, không có tài khoản; body `terminatedOn: "2026-09-30"`, `reason: "Không nhận việc"` | 200; `contractLiquidationReason = null`; "terminated"; `contractStatus` giữ `"none"` (hậu điều kiện chỉ chuyển "Hết hiệu lực" khi có HĐ) | Đúng như mong đợi | Đạt (lỗi đã sửa) |

**g) Độ bao phủ**

| Độ đo | CFG sử dụng | Thành phần cần phủ | Bộ ca tối thiểu | Kết quả |
| :--- | :--- | :--- | :--- | :---: |
| C1 | CFG C1 (mục c) | 32 câu lệnh | WB_UC1.33_01–08 | 32/32 = **100%** |
| C2 | CFG C2 (mục d) | 9 điểm quyết định × 2 = 18 nhánh | WB_UC1.33_01–08 (+09, 10 cho đủ 10 đường cơ sở) | 18/18 = **100%** |
| C3 | CFG C3 (mục e) | 4 điều kiện con × 2 = 8 giá trị | WB_UC1.33_01, 05, 06, 08, 11 | 8/8 = **100%** |

---

**Tổng hợp kiểm thử hộp trắng – Ngô Quang Tùng (2351170631)**

| Use Case | Hàm | Số ca | C1 | C2 | C3 |
|---|---|---|---|---|---|
| 1.29 | `list()` (+ Zod `listQuerySchema`, `normalizeOptional`, `escapeLike`) | 12 (12 thực thi được) | 31/31 = 100% | 18/18 = 100% | trùng C2 (không có điều kiện phức hợp) |
| 1.31 | `create()` + `assertOrgUnitExists()` + `assertSalaryGradeStepExists()` (+ Zod `createEmployeeSchema`) | 13 (12 thực thi được) | 33/33 = 100% | 24/24 = 100% | trùng C2 (không có điều kiện phức hợp) |
| 1.33 | `terminate()` + `hasActiveContract()` (+ Zod) | 12 | 32/32 = 100% | 18/18 = 100% | 8/8 = 100% |

*Kết quả thực thi* (vitest, 09/10/2026): **36/36 ca đạt**.
