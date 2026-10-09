**Ngô Quang Tùng – 2351170631**

**Phân hệ: Hồ sơ Nhân sự & Thôi việc**

**Kiểm thử hộp trắng (White-box testing)**

*Phương pháp:* Kiểm thử dòng điều khiển trên các hàm xử lý phía backend (Express + Drizzle, thư mục `ptdapm/apps/backend/src/modules`). Với mỗi use case: đánh số câu lệnh, vẽ CFG, đo bao phủ theo **C1** (câu lệnh), **C2** (nhánh), **C3** (điều kiện con, chỉ làm khi có điều kiện phức hợp thật sự), tính **V(G)** và chọn tập đường cơ sở (V(G), đường cơ sở là *nội dung ngoài slide*, lấy theo Graham ch.3 / Spillner ch.4 / Pezze ch.12).
*Quy ước đánh số:* mỗi lệnh truy vấn CSDL / mỗi `await` là 1 câu lệnh; bước kiểm tra Zod schema ở route (`validate(...)`) là 1 điểm quyết định (khi đơn vị kiểm thử có đi qua route); toán tử `?:` là 1 điểm quyết định; các câu lệnh tuần tự liền nhau được gộp thành một đỉnh (VD `"22–26"`); mọi `throw`/`return` nối về một đỉnh kết thúc ◉ duy nhất. Các kiểm tra phòng vệ sau `INSERT/UPDATE … returning()` không thể xảy ra (VD `if (row)`, `if (!created)`, `termination!`) được **lược bỏ, không đánh số** và có ghi chú tại chỗ.
*Quy ước khi đếm V(G):* N gồm các đỉnh đánh số và đỉnh `end`, **không** tính đỉnh `start` và cạnh `start → …`.

---

**1.29. Use Case: Tìm kiếm hồ sơ nhân sự**

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.29: TÌM KIẾM HỒ SƠ NHÂN SỰ

*Phụ trách: Ngô Quang Tùng (2351170631)*

*Đơn vị kiểm thử:* `employees/employee.service.ts` – hàm `list()` (dòng 115–225), `normalizeOptional()` (dòng 55–58) và `escapeLike()` (dòng 98–101); kèm bước kiểm tra Zod `listQuerySchema` của route `GET /api/employees` trong `employees/employees.routes.ts` (dòng 23–31, 93–113).

**a) Mã nguồn và đánh số câu lệnh**

```ts
// employees.routes.ts dòng 97 — GET /api/employees (requireAuth, requireRole(TCCB, TCKT) chạy trước)
validate({ query: listQuerySchema })                                          // 1  Zod: query hợp lệ?
/* không hợp lệ */ throw new ZodError(...)   // → 400 "Dữ liệu không hợp lệ"  // 2

// employee.service.ts dòng 115–225
export async function list(page, pageSize, search?, orgUnitId?, workStatus?,
                           contractStatus?, gender?, academicRank?, positionTitle?) {
  const normalizedSearch = normalizeOptional(search);
  /* … 6 lệnh normalizeOptional tương tự cho orgUnitId … positionTitle (dòng 127–136) */ // 3
  const conditions: SQL[] = [];                                               // 4
  if (normalizedSearch) {                                                     // 5
    const pattern = `%${escapeLike(normalizedSearch)}%`;                      // 6
    conditions.push(or(
      ilike(employees.fullName,   pattern),
      ilike(employees.staffCode,  pattern),
      ilike(employees.email,      pattern),
      ilike(employees.phone,      pattern),
      ilike(employees.nationalId, pattern),
    ) as SQL);                                                                // 7
  }
  if (normalizedOrgUnitId)                                                    // 8
    conditions.push(eq(employees.currentOrgUnitId, normalizedOrgUnitId));     // 9
  if (normalizedWorkStatus)                                                   // 10
    conditions.push(eq(employees.workStatus, normalizedWorkStatus));          // 11
  if (normalizedContractStatus)                                               // 12
    conditions.push(eq(employees.contractStatus, normalizedContractStatus));  // 13
  if (normalizedGender)                                                       // 14
    conditions.push(eq(employees.gender, normalizedGender));                  // 15
  if (normalizedAcademicRank)                                                 // 16
    conditions.push(eq(employees.academicRank, normalizedAcademicRank));      // 17
  if (normalizedPositionTitle)                                                // 18
    conditions.push(ilike(employees.currentPositionTitle,
                          `%${escapeLike(normalizedPositionTitle)}%`));       // 19
  const where = conditions.length > 0                                         // 20
    ? and(...conditions)                                                      // 21
    : undefined;                                                              // 22
  const itemsQuery = db.select({ /* 29 cột */ }).from(employees)
    .leftJoin(orgUnits, eq(employees.currentOrgUnitId, orgUnits.id)).where(where); // 23
  const [items, total] = await Promise.all([
    itemsQuery.limit(pageSize).offset((page - 1) * pageSize).orderBy(employees.createdAt),
    countRows(employees, where),
  ]);                                                                         // 24
  return buildPaginatedResponse(items, total, page, pageSize);                // 25
}

// employee.service.ts dòng 55–58 — hàm phụ, được gọi ở câu lệnh 3
function normalizeOptional(value?: string | null): string | undefined {
  const trimmed = value?.trim();            // N1
  return trimmed ? trimmed : undefined;     // N2 (điểm quyết định của hàm phụ)
}

// employee.service.ts dòng 98–101 — hàm phụ, được gọi ở câu lệnh 6 và 19 (không rẽ nhánh)
function escapeLike(value: string): string {
  return value.replace(/[\\%_]/g, "\\$&");  // thoát \, %, _ để so khớp nguyên văn
}
```

**b) Đồ thị dòng điều khiển (CFG)**

Cả 9 điểm quyết định đều là điều kiện đơn (lệnh `or(...)` ở câu 7 chỉ **dựng** biểu thức SQL, không rẽ nhánh trong TypeScript), nên CFG cho C1 và C2 là cùng một đồ thị và không cần CFG riêng cho C3.

```mermaid
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"S: query sai"| n2[2]
    n1 -->|"Đ"| n34["3,4"]
    n2 -->|"400 Dữ liệu không hợp lệ"| E(((end)))
    n34 --> n5{5}
    n5 -->|"Đ"| n67["6,7"]
    n5 -->|"S"| n8{8}
    n67 --> n8
    n8 -->|"Đ"| n9[9]
    n8 -->|"S"| n10{10}
    n9 --> n10
    n10 -->|"Đ"| n11[11]
    n10 -->|"S"| n12{12}
    n11 --> n12
    n12 -->|"Đ"| n13[13]
    n12 -->|"S"| n14{14}
    n13 --> n14
    n14 -->|"Đ"| n15[15]
    n14 -->|"S"| n16{16}
    n15 --> n16
    n16 -->|"Đ"| n17[17]
    n16 -->|"S"| n18{18}
    n17 --> n18
    n18 -->|"Đ"| n19[19]
    n18 -->|"S"| n20{20}
    n19 --> n20
    n20 -->|"Đ"| n21[21]
    n20 -->|"S"| n22[22]
    n21 --> n2325["23–25"]
    n22 --> n2325
    n2325 --> E
```

Danh sách cạnh (30 cạnh, không tính `start→1`): `1→2 (S), 1→(3,4) (Đ), 2→end, (3,4)→5, 5→(6,7) (Đ), 5→8 (S), (6,7)→8, 8→9 (Đ), 8→10 (S), 9→10, 10→11 (Đ), 10→12 (S), 11→12, 12→13 (Đ), 12→14 (S), 13→14, 14→15 (Đ), 14→16 (S), 15→16, 16→17 (Đ), 16→18 (S), 17→18, 18→19 (Đ), 18→20 (S), 19→20, 20→21 (Đ), 20→22 (S), 21→(23–25), 22→(23–25), (23–25)→end`.

**c) Độ phức tạp cyclomatic V(G)** *(nội dung ngoài slide)*

- N = 21 đỉnh đánh số/gộp (`1, 2, (3,4), 5, (6,7), 8 … 22, (23–25)`) + `end` = **22**; E = **30**.
- Cách 1: `V(G) = E − N + 2 = 30 − 22 + 2 = 10`.
- Cách 2: điểm quyết định = {1, 5, 8, 10, 12, 14, 16, 18, 20} = 9 ⇒ `V(G) = 9 + 1 = 10` ✓.
- Nhận xét: V(G) = 10, đúng ngưỡng McCabe. 7 lệnh `if` lọc độc lập có cấu trúc giống hệt nhau, nên chỉ cần tập trung vào bộ lọc từ khóa (đỉnh 5–7) – đúng nội dung UC 1.29; mỗi bộ lọc còn lại chỉ cần 1 đường lật nhánh Đ.

**d) Tập đường cơ sở**

Baseline P1 = không truyền tham số nào; mỗi đường sau lật một điểm quyết định.

| # | Đường đi | Lật quyết định |
|---|---|---|
| P1 | 1, (3,4), 5, 8, 10, 12, 14, 16, 18, 20, 22, (23–25), end | baseline: mọi điều kiện lọc Sai |
| P2 | 1, 2, end | 1 → Sai |
| P3 | 1, (3,4), 5, (6,7), 8, 10, 12, 14, 16, 18, 20, 21, (23–25), end | 5 → Đúng (kéo theo 20 → Đúng) |
| P4 | 1, (3,4), 5, 8, 9, 10, 12, 14, 16, 18, 20, 21, (23–25), end | 8 → Đúng |
| P5 | 1, (3,4), 5, 8, 10, 11, 12, 14, 16, 18, 20, 21, (23–25), end | 10 → Đúng |
| P6 | 1, (3,4), 5, 8, 10, 12, 13, 14, 16, 18, 20, 21, (23–25), end | 12 → Đúng |
| P7 | 1, (3,4), 5, 8, 10, 12, 14, 15, 16, 18, 20, 21, (23–25), end | 14 → Đúng |
| P8 | 1, (3,4), 5, 8, 10, 12, 14, 16, 17, 18, 20, 21, (23–25), end | 16 → Đúng |
| P9 | 1, (3,4), 5, 8, 10, 12, 14, 16, 18, 19, 20, 21, (23–25), end | 18 → Đúng |
| P10 | 1, (3,4), 5, (6,7), 8, 9, 10, 12, 14, 16, 18, 20, 21, (23–25), end | 5 và 8 cùng Đúng |

*Giải thích P10:* đỉnh 20 không độc lập mà phụ thuộc các lệnh `push` trước đó, nên các đường P3–P9 luôn lật 20 cùng với điều kiện lọc. P10 không thêm cạnh mới nhưng **độc lập tuyến tính** với P1–P9 (đường duy nhất có hai điều kiện lọc cùng Đúng), nên bộ có đủ 10 = V(G) đường, tất cả đều thực thi được.

**e) Bảng điểm quyết định (C2)**

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 1 | Zod `listQuerySchema.parse(req.query)` thành công | WB_UC1.29_01 | WB_UC1.29_02 |
| 5 | `normalizedSearch` (khác rỗng sau `trim`) | WB_UC1.29_03 | WB_UC1.29_01 |
| 8 | `normalizedOrgUnitId` | WB_UC1.29_04 | WB_UC1.29_01 |
| 10 | `normalizedWorkStatus` | WB_UC1.29_05 | WB_UC1.29_01 |
| 12 | `normalizedContractStatus` | WB_UC1.29_06 | WB_UC1.29_01 |
| 14 | `normalizedGender` | WB_UC1.29_07 | WB_UC1.29_01 |
| 16 | `normalizedAcademicRank` | WB_UC1.29_08 | WB_UC1.29_01 |
| 18 | `normalizedPositionTitle` | WB_UC1.29_09 | WB_UC1.29_01 |
| 20 | `conditions.length > 0` | WB_UC1.29_03 | WB_UC1.29_01 |
| N2 *(hàm phụ)* | `trimmed` khác rỗng | WB_UC1.29_03 | WB_UC1.29_11 |

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

*Tiền đề chung:* đăng nhập vai trò Phòng TCCB (trừ khi ghi khác); CSDL gồm 14 hồ sơ seed và 3 hồ sơ do bộ test tạo trong `beforeAll` (tổng **17**): **A** "Nguyễn Văn An" (Nam, PGS, chức vụ "Trưởng khoa", HĐ "Còn hiệu lực", thuộc *Khoa CNTT* của bộ test), **B** "Phạm Thị Dung" (Nữ, "Đang chờ xét", *Khoa CNTT*), **C** "Nguyễn Thị Hoa" (Nữ, "Đã thôi việc", *Khoa Kinh tế* của bộ test). Hồ sơ seed ghi tên không dấu nên không khớp từ khóa có dấu.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.29_01** | P1 | `GET /api/employees` (không tham số) | 200; `data.total` = tổng số hồ sơ trong CSDL (17, kể cả hồ sơ đã thôi việc), `page = 1`, `pageSize = 20` | 200; `total = 17`, `page = 1`, `pageSize = 20` | `employees.test.ts – "empty search returns the full employee list"`; tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.29_02** | P2 | `GET /api/employees?workStatus=nghi_viec` | 400; `type = "field"`, `error = "Dữ liệu không hợp lệ"`, `fields.workStatus` chứa thông báo mặc định của Zod cho enum | 400; `type = "field"`, `error = "Dữ liệu không hợp lệ"`, `fields.workStatus = "Invalid option: expected one of "pending"\|"working"\|"terminated""` | Tự động: `tung.whitebox.test.ts`. Thông báo Zod mặc định là tiếng Anh. **Đạt** |
| **WB_UC1.29_03** | P3 | `search=Nguyễn Văn An` | 200; `total = 1`, `items[0]` là hồ sơ A | 200; `total = 1`, `items[0].id` = id hồ sơ A | `employees.test.ts – "search matches full name"`; các test `"search matches personnel code"`, `"search matches CCCD, email, and phone"` cũng đi P3; tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.29_04** | P4 | `orgUnitId=<id Khoa CNTT>&pageSize=100` | 200; chỉ các hồ sơ có `currentOrgUnitId` = Khoa CNTT (A, B) | 200; `total = 2`, đúng hai hồ sơ A, B | Tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.29_05** | P5 | `workStatus=terminated&pageSize=100` | 200; chỉ hồ sơ "Đã thôi việc" (gồm C), `total` = số hồ sơ `terminated` trong CSDL | 200; `total = 3` (2 seed + C), mọi `workStatus = "terminated"` | Tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.29_06** | P6 | `contractStatus=valid&pageSize=100` | 200; chỉ các hồ sơ có trạng thái HĐ "Còn hiệu lực" (gồm A) | 200; `total = 11`, mọi `contractStatus = "valid"`, có A | Tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.29_07** | P7 | `gender=NU&pageSize=100` | 200; chỉ hồ sơ nữ (gồm B, C) | 200; `total = 8`, mọi `gender = "NU"`, có B và C | Tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.29_08** | P8 | `academicRank=PGS&pageSize=100` | 200; chỉ hồ sơ có học hàm PGS (gồm A) | 200; `total = 3`, mọi `academicRank = "PGS"`, có A | Tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.29_09** | P9 | `positionTitle=Trưởng&pageSize=100` | 200; các hồ sơ có chức vụ chứa "Trưởng" (gồm A – Trưởng khoa) | 200; `total = 1` (A – "Trưởng khoa") | Tự động: `tung.whitebox.test.ts`. `ilike '%Trưởng%'` khớp cả "Phó trưởng …". **Đạt** |
| **WB_UC1.29_10** | P10 | `search=Nguyễn` & `orgUnitId=<id Khoa CNTT>` | 200; giao của hai điều kiện: chỉ A (C chứa "Nguyễn" nhưng khác đơn vị; B cùng đơn vị nhưng không khớp từ khóa) | 200; `total = 1`, `items[0]` = A | Tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.29_11** | P1 | `search=%20%20%20` (3 dấu cách) | 200; giống WB_UC1.29_01 (toàn bộ 17 hồ sơ) | 200; `total = 17` | Phủ nhánh Sai của N2 (`"   ".trim()` = `""`). Test `"empty search …"` gửi `search=` cũng đi nhánh này; tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.29_12** | P3 | `search=%` (mã hóa `%25`), sau đó `search=_` | Theo đặc tả: không hồ sơ nào chứa ký tự `%` hay `_` ⇒ `total = 0`, giao diện báo "Không tìm thấy hồ sơ phù hợp." | `search=%` → 200, `total = 0`, `items = []`; `search=_` → 200, `total = 0` | Tự động: `tung.whitebox.test.ts`. **Đã sửa:** trước đây từ khóa được ghép thẳng vào mẫu `ILIKE` nên mẫu `'%%%'` khớp **mọi** hồ sơ (`_` khớp mọi ký tự); nay `escapeLike()` thoát `\`, `%`, `_` trước khi ghép (câu 6, 19). **Đạt** |

*Ghi chú:* thông báo "Không tìm thấy hồ sơ phù hợp." của UC 1.29 do frontend hiển thị khi `items` rỗng; backend chỉ trả `200` với `items = []`, `total = 0`.

**g) Độ bao phủ**

- **C1** = 25/25 câu lệnh = **100%** (bộ WB_UC1.29_01 → _10).
- **C2** = 18/18 nhánh = **100%**. Thêm WB_UC1.29_11 thì phủ đủ 2/2 nhánh của hàm phụ `normalizeOptional`.
- *Nhận xét:* bộ test tự động có sẵn (`employees.test.ts`) chỉ phủ P1 và P3; `tung.whitebox.test.ts` phủ đủ 10 đường cơ sở. **Đã sửa:** (1) lệnh `if (searchCondition)` luôn Đúng (mã chết, trước đây làm nhánh 7 → Sai không thực thi được) đã được bỏ, `push` thẳng biểu thức `or(...)`; (2) lỗi ký tự đại diện ở WB_UC1.29_12 đã được sửa bằng `escapeLike()`.
- *Kết quả thực thi:* 12/12 ca đạt (vitest, ngày 09/10/2026).

---

**1.31. Use Case: Thêm mới Hồ sơ nhân sự**

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.31: THÊM MỚI HỒ SƠ NHÂN SỰ

*Phụ trách: Ngô Quang Tùng (2351170631)*

*Đơn vị kiểm thử:* `employees/employee.service.ts` – hàm `create()` (dòng 1031–1101), gộp hàm phụ `assertOrgUnitExists()` (dòng 103–113) và `assertSalaryGradeStepExists()` (dòng 1019–1029); kèm `generateStaffCodes()` (dòng 289–302), `mapUniqueViolation()` (dòng 84–96) và bước Zod `createEmployeeSchema` của route `POST /api/employees` (`employees/employees.routes.ts`, dòng 154–163).

**a) Mã nguồn và đánh số câu lệnh**

```ts
// employees.routes.ts dòng 158 — POST /api/employees (requireAuth, requireRole(TCCB) chạy trước)
validate({ body: createEmployeeSchema })                                       // 1  Zod: body hợp lệ?
/* không hợp lệ */ throw new ZodError(...)   // → 400 "Dữ liệu không hợp lệ" + fields // 2

// employee.service.ts dòng 1031–1101
export async function create(data: CreateEmployeeInput, actorUserId: string) {
  const nationalId = normalizeOptional(data.nationalId);                       // 3
  const email = normalizeOptional(data.email);                                 // 4
  if (!nationalId)                                                             // 5
    throw new FieldValidationError({ nationalId: "Số CCCD/CMND không hợp lệ" }); // 6
  if (!email)                                                                  // 7
    throw new FieldValidationError({ email: "Email không hợp lệ" });           // 8
  // —— assertOrgUnitExists(data.currentOrgUnitId), dòng 103–113, gộp vào ——
  if (!orgUnitId) return;                                                      // 9  (không chọn đơn vị → bỏ qua)
  const [unit] = await db.select({ id }).from(orgUnits)
    .where(eq(orgUnits.id, orgUnitId)).limit(1);                               // 10
  if (!unit)                                                                   // 11
    throw new FieldValidationError({ currentOrgUnitId: "Đơn vị không tồn tại" }); // 12
  // —— hết assertOrgUnitExists ——
  // —— assertSalaryGradeStepExists(data.salaryGradeStepId), dòng 1019–1029, gộp vào ——
  if (!salaryGradeStepId) return;                                              // 13 (không chọn bậc lương → bỏ qua)
  const [step] = await db.select({ id }).from(salaryGradeSteps)
    .where(eq(salaryGradeSteps.id, salaryGradeStepId)).limit(1);               // 14
  if (!step)                                                                   // 15
    throw new FieldValidationError({ salaryGradeStepId: "Bậc lương không tồn tại" }); // 16
  // —— hết assertSalaryGradeStepExists ——
  const payload = undefinedToNull({ ...data, workStatus: "pending", contractStatus: "none" }); // 17
  try {
    const [created] = await db.transaction(async (tx) => {                     // 18
      if (await txHasConflict(eq(employees.nationalId, nationalId)))           // 19
        throw new FieldValidationError({ nationalId: "Số CCCD/CMND đã tồn tại" }); // 20
      if (await txHasConflict(sql`lower(${employees.email}) = lower(${email})`)) // 21
        throw new FieldValidationError({ email: "Email đã tồn tại" });         // 22
      const [staffCode] = await generateStaffCodes(tx, 1);                     // 23
      const rows = await tx.insert(employees).values({ ...payload, staffCode }).returning(); // 24 (có thể ném lỗi CSDL)
      const row = rows[0];                                                     // 25
      /* if (row) — phòng vệ sau INSERT … returning(), luôn Đúng: lược bỏ */
      await tx.insert(auditLogs).values({ action: "CREATE", entityType: "employee", entityId: row.id, … }); // 26
      return rows;                                                             // 27
    });
    /* if (!created) throw new Error("Insert failed") — phòng vệ, không xảy ra: lược bỏ */
    return created;                                                            // 28
  } catch (error) {
    if (error instanceof FieldValidationError)                                 // 29
      throw error;                                                             // 30
    if (isUniqueViolation(error))   // pgErrorOf(error).code === "23505" (đọc cả error.cause) // 31
      throw mapUniqueViolation(error);                                         // 32
    throw error;                                                               // 33
  }
}
```

Hàm phụ (không gộp vào CFG chính, phân tích ở cuối mục g):

```ts
// dòng 289–302
async function generateStaffCodes(tx, count) {
  const prefix = `CB${new Date().getFullYear()}`;                                    // G1
  await tx.execute(sql`select pg_advisory_xact_lock(hashtext('employees.staff_code'))`); // G2
  const [row] = await tx.select({ maxNo: max(cast(substring(staff_code …) as integer)) })
    .from(employees).where(sql`staff_code ~ ^CB{YYYY}[0-9]{3,}$`);                   // G3
  const start = Number(row?.maxNo ?? 0) + 1;                                         // G4
  return Array.from({ length: count }, (_, i) => `${prefix}${String(start + i).padStart(3, "0")}`); // G5
}
// dòng 84–96
function mapUniqueViolation(error) {
  const detail = pgErrorOf(error).detail ?? "";                                       // M1
  if (detail.includes("national_id")) return new FieldValidationError({ nationalId: "Số CCCD/CMND đã tồn tại" }); // M2, M3
  if (detail.includes("email"))       return new FieldValidationError({ email: "Email đã tồn tại" });             // M4, M5
  if (detail.includes("staff_code"))  return new FieldValidationError({ staffCode: "Mã cán bộ đã tồn tại" });     // M6, M7
  return new FieldValidationError({}, "Dữ liệu đã tồn tại");                          // M8
}
```

**b) Đồ thị dòng điều khiển (CFG)**

Đỉnh 24 là **điểm quyết định ngầm**: lệnh `INSERT` có thể ném ngoại lệ (vi phạm ràng buộc CSDL) và chuyển điều khiển sang khối `catch` (đỉnh 29). Các `throw` ở 20, 22 nằm trong `try` nên cũng đi tới 29; các `throw` ở 2, 6, 8, 12, 16, 30, 32, 33 đi thẳng tới ◉. Lệnh `return` ở câu 9 chỉ thoát khỏi hàm phụ `assertOrgUnitExists`, nên nhánh Đ của 9 đi tiếp tới 13; tương tự, `return` ở câu 13 chỉ thoát khỏi `assertSalaryGradeStepExists`, nên nhánh Đ của 13 đi tiếp tới 17. Không có điều kiện phức hợp ⇒ không cần CFG cho C3.

```mermaid
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"S"| n2[2]
    n1 -->|"Đ"| n34["3,4"]
    n2 -->|"400 Zod"| E(((end)))
    n34 --> n5{5}
    n5 -->|"Đ"| n6[6]
    n5 -->|"S"| n7{7}
    n6 -->|"CCCD/CMND không hợp lệ"| E
    n7 -->|"Đ"| n8[8]
    n7 -->|"S"| n9{9}
    n8 -->|"Email không hợp lệ"| E
    n9 -->|"Đ: không chọn đơn vị"| n13{13}
    n9 -->|"S"| n10[10]
    n10 --> n11{11}
    n11 -->|"Đ"| n12[12]
    n11 -->|"S"| n13
    n12 -->|"400 Đơn vị không tồn tại"| E
    n13 -->|"Đ: không chọn bậc lương"| n1718["17,18"]
    n13 -->|"S"| n14[14]
    n14 --> n15{15}
    n15 -->|"Đ"| n16[16]
    n15 -->|"S"| n1718
    n16 -->|"400 Bậc lương không tồn tại"| E
    n1718 --> n19{19}
    n19 -->|"Đ"| n20[20]
    n19 -->|"S"| n21{21}
    n20 -->|"throw CCCD đã tồn tại"| n29{29}
    n21 -->|"Đ"| n22[22]
    n21 -->|"S"| n23[23]
    n22 -->|"throw Email đã tồn tại"| n29
    n23 --> n24{24}
    n24 -->|"Đ: lỗi CSDL"| n29
    n24 -->|"S"| n2528["25–28"]
    n2528 --> E
    n29 -->|"Đ"| n30[30]
    n29 -->|"S"| n31{31}
    n30 -->|"400 field"| E
    n31 -->|"Đ"| n32[32]
    n31 -->|"S"| n33[33]
    n32 -->|"400 mapUniqueViolation"| E
    n33 -->|"lỗi khác → errorHandler"| E
```

Danh sách cạnh (40 cạnh): `1→2 (S), 1→(3,4) (Đ), 2→end, (3,4)→5, 5→6 (Đ), 5→7 (S), 6→end, 7→8 (Đ), 7→9 (S), 8→end, 9→13 (Đ), 9→10 (S), 10→11, 11→12 (Đ), 11→13 (S), 12→end, 13→(17,18) (Đ), 13→14 (S), 14→15, 15→16 (Đ), 15→(17,18) (S), 16→end, (17,18)→19, 19→20 (Đ), 19→21 (S), 20→29, 21→22 (Đ), 21→23 (S), 22→29, 23→24, 24→29 (Đ), 24→(25–28) (S), (25–28)→end, 29→30 (Đ), 29→31 (S), 30→end, 31→32 (Đ), 31→33 (S), 32→end, 33→end`.

**c) Độ phức tạp cyclomatic V(G)** *(nội dung ngoài slide)*

- N = 28 đỉnh (`1, 2, (3,4), 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, (17,18), 19, 20, 21, 22, 23, 24, (25–28), 29, 30, 31, 32, 33`) + `end` = **29**; E = **40**.
- Cách 1: `V(G) = 40 − 29 + 2 = 13`.
- Cách 2: điểm quyết định = {1, 5, 7, 9, 11, 13, 15, 19, 21, 24, 29, 31} = 12 ⇒ `V(G) = 12 + 1 = 13` ✓.

**d) Tập đường cơ sở**

| # | Đường đi | Lật quyết định |
|---|---|---|
| P1 | 1, (3,4), 5, 7, 9, 13, (17,18), 19, 21, 23, 24, (25–28), end | baseline: tạo thành công, không chọn đơn vị, không chọn bậc lương |
| P2 | 1, 2, end | 1 → Sai |
| P3 | 1, (3,4), 5, 6, end | 5 → Đúng |
| P4 | 1, (3,4), 5, 7, 8, end | 7 → Đúng |
| P5 | 1, (3,4), 5, 7, 9, 10, 11, 13, (17,18), 19, 21, 23, 24, (25–28), end | 9 → Sai (có chọn đơn vị, đơn vị tồn tại) |
| P6 | 1, (3,4), 5, 7, 9, 10, 11, 12, end | 11 → Đúng (đơn vị không tồn tại) |
| P7 | 1, (3,4), 5, 7, 9, 13, (17,18), 19, 20, 29, 30, end | 19 → Đúng |
| P8 | 1, (3,4), 5, 7, 9, 13, (17,18), 19, 21, 22, 29, 30, end | 21 → Đúng |
| P9 | 1, (3,4), 5, 7, 9, 13, (17,18), 19, 21, 23, 24, 29, 31, 32, end | 24 → Đúng (lỗi 23505) |
| P10 | 1, (3,4), 5, 7, 9, 13, 14, 15, 16, end | 13 → Sai, 15 → Đúng (bậc lương không tồn tại) |
| P11 | 1, (3,4), 5, 7, 9, 13, (17,18), 19, 21, 23, 24, 29, 30, end | 24 Đúng và 29 Đúng – **không thực thi được** |
| P12 | 1, (3,4), 5, 7, 9, 13, (17,18), 19, 21, 23, 24, 29, 31, 33, end | 31 → Sai (lỗi CSDL khác 23505) |
| P13 | 1, (3,4), 5, 7, 9, 13, 14, 15, (17,18), 19, 21, 23, 24, (25–28), end | 13 → Sai (có chọn bậc lương, bậc lương tồn tại) |

*Giải thích P11:* đỉnh 29 có 3 cạnh vào (từ 20, 22, 24). Đi vào từ 20/22 thì 29 luôn Đúng, đi vào từ 24 thì 29 luôn Sai (lỗi CSDL không phải `FieldValidationError`). Đường độc lập P11 vì vậy là tổ hợp không thực thi được. Bộ có 12 đường thực thi được.

**e) Bảng điểm quyết định (C2)**

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 1 | Zod `createEmployeeSchema.parse(req.body)` thành công | WB_UC1.31_01 | WB_UC1.31_02 |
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

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

*Body hợp lệ gốc (gọi là `B`):* `fullName: "Lê Hoàng Long"`, `dob: "1985-05-15"`, `gender: "NAM"`, `nationalId: "001085012399"`, `hometown: "Hà Nội"`, `address: "175 Tây Sơn"`, `email: "long.lh@tlu.edu.vn"`, `phone: "0987650001"`, `educationLevel: "LOP_12_12"`, `academicRank: "THAC_SI"`. Đăng nhập vai trò Phòng TCCB. Năm hệ thống 2026. Các ca chạy theo thứ tự trong cùng một CSDL kiểm thử.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.31_01** | P1 | Tiền đề: mã lớn nhất năm 2026 là `CB2026nnn` (CSDL kiểm thử chưa có mã nào ⇒ `nnn = 000`), CSDL chưa có CCCD `001085012399` và email trên.<br>`POST /api/employees` với `B` (gửi kèm `staffCode: "HACKED"`, `workStatus: "working"`) | 200; `staffCode = CB2026{nnn+1}` (bỏ qua giá trị client gửi), `workStatus = "pending"`, `contractStatus = "none"`, `taxCode = null`; `audit_logs` có bản ghi `CREATE` | 200; `staffCode = "CB2026001"`, `workStatus = "pending"`, `contractStatus = "none"`, `taxCode = null`; có đúng 1 bản ghi audit `CREATE` | `employees.test.ts – TC_UC1.31_01`; tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.31_02** | P2 | `B` với `fullName: ""`, `nationalId: "00108501239"`, `email: "long.lh@"`, `dob: "1990-02-31"` | 400; `error = "Dữ liệu không hợp lệ"`; `fields`: `fullName` "Họ tên không được để trống", `nationalId` "Số CCCD phải gồm đúng 12 chữ số", `email` "Email không hợp lệ", `dob` "Ngày không hợp lệ"; không tạo hồ sơ | 400; `error = "Dữ liệu không hợp lệ"`; đủ 4 thông báo trường như mong đợi; không có hồ sơ CCCD `00108501239` | `employees.test.ts – TC_UC1.31_03`; tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.31_03** | P3 | Gọi trực tiếp `create({ ...B, nationalId: "   " }, actorId)` | Ném `FieldValidationError`, `fields.nationalId = "Số CCCD/CMND không hợp lệ"` (≈ 400) | Ném `FieldValidationError`, `fields = { nationalId: "Số CCCD/CMND không hợp lệ" }` | **Chỉ thực thi được khi gọi thẳng hàm**: qua HTTP, Zod (đỉnh 1) đã chặn CCCD rỗng/khác 12 số, nên đỉnh 5–6 là kiểm tra trùng lặp (phòng vệ); tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.31_04** | P4 | Gọi trực tiếp `create({ ...B, nationalId: "001085012401", email: "  " }, actorId)` | Ném `FieldValidationError`, `fields.email = "Email không hợp lệ"` | Ném `FieldValidationError`, `fields = { email: "Email không hợp lệ" }`; không tạo hồ sơ | Tương tự WB_UC1.31_03, qua HTTP không tới được; tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.31_05** | P5 | `B` với `nationalId: "001085012502"`, `email: "long.lh5@tlu.edu.vn"`, `currentOrgUnitId: <id Khoa CNTT>` (đơn vị tồn tại) | 200; hồ sơ lưu `currentOrgUnitId` = Khoa CNTT, `workStatus = "pending"` | 200; `currentOrgUnitId` = id Khoa CNTT, `workStatus = "pending"` (`staffCode = "CB2026002"`) | Ca mới cho nhánh 9 Sai, 11 Sai; tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.31_06** | P6 | `B` với `nationalId: "001085012501"`, `email: "long.lh6@tlu.edu.vn"`, `currentOrgUnitId: "00000000-0000-4000-8000-000000000000"` (UUID đúng định dạng nhưng không tồn tại) | Theo đặc tả (E1): 400, báo lỗi trường Đơn vị công tác, không tạo hồ sơ | 400; `type = "field"`, `fields = { currentOrgUnitId: "Đơn vị không tồn tại" }`; số hồ sơ không đổi | Tự động: `tung.whitebox.test.ts`. **Đã sửa:** trước đây không kiểm tra đơn vị ⇒ `INSERT` vi phạm khóa ngoại `23503`, Drizzle bọc lỗi trong `DrizzleQueryError` (không có `code`) nên `errorHandler` không nhận ra ⇒ trả **500 "Lỗi hệ thống"**. Nay `create()` gọi `assertOrgUnitExists()` (đỉnh 9–12) trước giao dịch; `errorHandler` cũng duyệt chuỗi `.cause` để nhận mã lỗi PG. **Đạt** |
| **WB_UC1.31_07** | P7 | Tiền đề: đã có hồ sơ `CB2026001` với CCCD `001085012399` (tạo ở WB_UC1.31_01).<br>`B` với `email: "long.lh2@tlu.edu.vn"` | 400; `fields.nationalId = "Số CCCD/CMND đã tồn tại"`; không tạo hồ sơ, không ghi audit, mã lớn nhất không đổi | 400; `fields = { nationalId: "Số CCCD/CMND đã tồn tại" }`; không có hồ sơ email `long.lh2@…`; mã lớn nhất giữ nguyên `CB2026002` | Tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.31_08** | P8 | Tiền đề: như WB_UC1.31_07.<br>`B` với `nationalId: "001085012400"`, `email: "LONG.LH@TLU.EDU.VN"` (trùng `long.lh@tlu.edu.vn`, khác hoa thường) | 400; `fields.email = "Email đã tồn tại"`; không tạo hồ sơ | 400; `fields = { email: "Email đã tồn tại" }`; không có hồ sơ CCCD `001085012400` | Tự động: `tung.whitebox.test.ts`. **Đã sửa:** trước đây so khớp `eq` phân biệt hoa thường nên `Long.LH@tlu.edu.vn` lưu được; nay so `lower(email) = lower(...)` (cả trong `update()`). *Còn lại:* cột `employees.email` vẫn **không có ràng buộc UNIQUE** ⇒ hai yêu cầu đồng thời cùng email vẫn có thể cùng lưu. **Đạt** |
| **WB_UC1.31_09** | P9 | Giao dịch T1 `INSERT` một hồ sơ CCCD `001085012500` nhưng **chưa commit**; trong lúc đó `POST` `B'` (`nationalId: "001085012500"`, `email: "long.lh3@tlu.edu.vn"`). T1 chỉ commit sau khi yêu cầu đã qua kiểm tra 19 và bị chặn ở lệnh `INSERT` (đợi khóa chỉ mục UNIQUE, kiểm qua `pg_stat_activity`) | `INSERT` vi phạm `employees_national_id_unique` (23505) → `mapUniqueViolation` → 400, `fields.nationalId = "Số CCCD/CMND đã tồn tại"`; CSDL chỉ có 1 hồ sơ CCCD này | 400; `fields = { nationalId: "Số CCCD/CMND đã tồn tại" }`; chỉ có 1 hồ sơ CCCD `001085012500` (của T1) | Tự động: `tung.whitebox.test.ts`. Advisory lock ở `generateStaffCodes` chỉ khóa **sau** bước 19 nên không ngăn được tình huống này; nhánh catch xử lý đúng. **Đạt** |
| **WB_UC1.31_10** | P10 | `B` với `nationalId: "001085012401"`, `email: "long.lh7@tlu.edu.vn"`, `salaryGradeStepId: "00000000-0000-4000-8000-000000000000"` (bậc lương không tồn tại) | 400; `type = "field"`, `fields = { salaryGradeStepId: "Bậc lương không tồn tại" }`; không tạo hồ sơ | 400; `type = "field"`, `fields = { salaryGradeStepId: "Bậc lương không tồn tại" }`; số hồ sơ không đổi | Tự động: `tung.whitebox.test.ts`. **Đã sửa:** trước đây `create()` chỉ kiểm tra đơn vị, không kiểm tra bậc lương ⇒ `INSERT` vi phạm khóa ngoại `23503` → `throw error` → `errorHandler` trả **409** dạng toast `"Không thể xoá vì dữ liệu đang được tham chiếu"` – thông báo về "xoá", sai ngữ cảnh thao tác thêm mới. Nay `create()` gọi `assertSalaryGradeStepExists()` (đỉnh 13–16) trước giao dịch và trả lỗi trường (cả `update()` cũng trả lỗi trường `salaryGradeStepId`); `errorHandler` cũng tách mã `23503`: khi `INSERT`/`UPDATE` (`detail` chứa `is not present in table`) trả **400** `"Dữ liệu tham chiếu không tồn tại"`, chỉ giữ 409 `"Không thể xoá…"` cho trường hợp xoá bản ghi còn được tham chiếu. **Đạt** |
| **WB_UC1.31_11** | P11 | – | – | — | **Không thực thi được** (xem giải thích ở d) |
| **WB_UC1.31_12** | P12 | `B` với `nationalId: "001085012402"`, `email: "long.lh8@tlu.edu.vn"`, `portraitFileId: "00000000-0000-4000-8000-000000000000"` (tệp ảnh chân dung không tồn tại) | `INSERT` vi phạm khóa ngoại `23503` (không phải 23505) → `throw error` (33) → `errorHandler` nhận mã PG qua `.cause`: 400 dạng toast `"Dữ liệu tham chiếu không tồn tại"` (không phải 500), không tạo hồ sơ | 400; `type = "toast"`, `error = "Dữ liệu tham chiếu không tồn tại"`; số hồ sơ không đổi | Ca mới thay ca 10 phủ nhánh 31 → Sai (bậc lương nay bị chặn ở đỉnh 15, không còn tới `INSERT`); `portraitFileId` chưa được kiểm tra ở service nên lỗi khóa ngoại vẫn đi đường 33. Tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.31_13** | P13 | `B` với `nationalId: "001085012403"`, `email: "long.lh9@tlu.edu.vn"`, `salaryGradeStepId: <id một bậc lương có trong CSDL>` | 200; hồ sơ lưu `salaryGradeStepId` đã chọn, `workStatus = "pending"` | 200; `salaryGradeStepId` = id bậc lương đã chọn | Ca mới cho nhánh 13 Sai, 15 Sai; tự động: `tung.whitebox.test.ts`. **Đạt** |

**g) Độ bao phủ**

- **C1** = 33/33 câu lệnh = **100%** (cần WB_UC1.31_03, _04 gọi trực tiếp hàm; nếu chỉ kiểm thử qua HTTP thì C1 = 31/33 = 93,9%).
- **C2** = 24/24 nhánh = **100%** (12 ca WB_UC1.31_01 → _10, _12, _13).
- *Hàm phụ* `generateStaffCodes` không có rẽ nhánh tường minh (chỉ có `?? 0` ngầm): chưa có mã nào trong năm → `CB2026001` (WB_UC1.31_01); max `CB2026014` → `CB2026015`; max `CB2026999` → `CB20261000` (vẫn khớp regex `[0-9]{3,}`). `mapUniqueViolation` có V(G) = 4: nhánh `national_id` được phủ bởi WB_UC1.31_09; nhánh `email` **không thực thi được** (bảng `employees` không có ràng buộc UNIQUE cho email); nhánh `staff_code` và nhánh mặc định thực tế không xảy ra (advisory lock tuần tự hóa việc sinh mã; bảng chỉ có 2 ràng buộc UNIQUE) ⇒ 3/4 nhánh là mã chết.
- *Nhận xét:* test tự động có sẵn chỉ phủ P1, P2; `tung.whitebox.test.ts` phủ đủ 12 đường thực thi được. Đặc tả nói mã cán bộ sinh "theo mẫu mã đang được cấu hình", còn mã nguồn cố định mẫu `CB{YYYY}{NNN}`: **chênh lệch giữa tài liệu và mã**.
- *Kết quả thực thi:* 12/12 ca đạt (vitest, ngày 09/10/2026).

---

**1.33. Use Case: Đánh dấu thôi việc nhân sự**

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.33: ĐÁNH DẤU THÔI VIỆC NHÂN SỰ

*Phụ trách: Ngô Quang Tùng (2351170631)*

*Đơn vị kiểm thử:* `terminations/termination.service.ts` – hàm `terminate()` (dòng 57–182), gộp hàm phụ `hasActiveContract()` (dòng 43–55); kèm bước Zod của route `POST /api/employees/:employeeId/terminate` (`terminations/terminations.routes.ts`, dòng 29–38).

**a) Mã nguồn và đánh số câu lệnh**

```ts
// terminations.routes.ts dòng 33 (requireAuth, requireRole(TCCB) chạy trước)
validate({ params: employeeIdParamSchema, body: createTerminationSchema })    // 1  Zod hợp lệ?
/* không hợp lệ */ throw new ZodError(...)   // → 400 "Dữ liệu không hợp lệ" + fields // 2

// termination.service.ts dòng 57–182
export async function terminate(employeeId, data, userId) {
  const [emp] = await db.select({ id, workStatus, contractStatus, currentPositionTitle })
    .from(employees).where(eq(employees.id, employeeId)).limit(1);             // 3
  if (!emp)                                                                    // 4
    throw new NotFoundError(EMPLOYEE_NOT_FOUND_MESSAGE);                       // 5  404 "Không tìm thấy hồ sơ nhân sự"
  if (emp.workStatus === "terminated")                                         // 6  (E1)
    throw new BadRequestError(ALREADY_TERMINATED_MESSAGE);                     // 7
  const openAssignments = await db.select({ id, positionTitle }).from(employeeAssignments)
    .where(and(eq(employeeId), isNull(endedOn)));                              // 8
  if (isManagerPosition(emp.currentPositionTitle) ||
      openAssignments.some((a) => isManagerPosition(a.positionTitle)))         // 9  (E2) – C3: 9a || 9b
    throw new BadRequestError(MANAGER_POSITION_MESSAGE);                       // 10
  // —— hasActiveContract(employeeId, emp.contractStatus), dòng 43–55, gộp vào ——
  if (contractStatus === "valid")                                              // 11
    liquidatesContract = true;                                                 // 12
  else if (contractStatus === "renewal_wait")                                  // 13
    liquidatesContract = false;                                                // 14
  else {
    const [validContract] = await db.select({ id }).from(employmentContracts)
      .where(and(eq(employeeId), eq(status, "valid"))).limit(1);               // 15
    liquidatesContract = !!validContract;                                      // 16
  }
  // —— hết hasActiveContract ——
  if (liquidatesContract && !data.contractLiquidationReason)                   // 17 (A1) – C3: 17a && 17b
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
    await recomputeEmployeeContractStatus(tx, employeeId);  // "expired" nếu có HĐ, "none" nếu chưa từng có // 25
    await tx.update(employeeAssignments).set({ endedOn, eventType: "DISMISS" })
      .where(endedOn is null);                                                 // 26
    const [linkedUser] = await tx.select({ id }).from(authUsers)
      .where(eq(authUsers.employeeId, employeeId)).limit(1);                   // 27
    if (linkedUser) {                                                          // 28
      await tx.update(authUsers).set({ status: "locked" });                    // 29
      await tx.delete(sessionTable).where(eq(sessionTable.userId, linkedUser.id)); // 30
    }
    await tx.insert(auditLogs).values({ action: "TERMINATE", … });             // 31
    return termination!;   /* "!" – phòng vệ sau INSERT … returning(), không đánh số nhánh */ // 32
  });
}
```

Hằng thông báo (dòng 16–20): `ALREADY_TERMINATED_MESSAGE = "Nhân sự này đã được đánh dấu thôi việc trước đó."`, `MANAGER_POSITION_MESSAGE = "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."`, `ACTIVE_CONTRACT_WARNING = "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."`. Hàm `recomputeEmployeeContractStatus()` (`contracts/contract-status.ts`, dòng 79–101) được coi là một lệnh gọi (không gộp vào CFG).

**b) Đồ thị dòng điều khiển (CFG)**

*CFG cho C1, C2* (điều kiện phức hợp 9 và 17 là một đỉnh):

```mermaid
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"S"| n2[2]
    n1 -->|"Đ"| n3[3]
    n2 -->|"400 Zod"| E(((end)))
    n3 --> n4{4}
    n4 -->|"Đ"| n5[5]
    n4 -->|"S"| n6{6}
    n5 -->|"404"| E
    n6 -->|"Đ"| n7[7]
    n6 -->|"S"| n8[8]
    n7 -->|"400 E1"| E
    n8 --> n9{9}
    n9 -->|"Đ"| n10[10]
    n9 -->|"S"| n11{11}
    n10 -->|"400 E2"| E
    n11 -->|"Đ"| n12[12]
    n11 -->|"S"| n13{13}
    n12 --> n17{17}
    n13 -->|"Đ"| n14[14]
    n13 -->|"S"| n1516["15,16"]
    n14 --> n17
    n1516 --> n17
    n17 -->|"Đ"| n18[18]
    n17 -->|"S"| n19{19}
    n18 -->|"400 A1"| E
    n19 -->|"Đ"| n20[20]
    n19 -->|"S"| n21[21]
    n20 --> n2227["22–27"]
    n21 --> n2227
    n2227 --> n28{28}
    n28 -->|"Đ"| n2930["29,30"]
    n28 -->|"S"| n3132["31,32"]
    n2930 --> n3132
    n3132 --> E
```

Danh sách cạnh (33 cạnh): `1→2 (S), 1→3 (Đ), 2→end, 3→4, 4→5 (Đ), 4→6 (S), 5→end, 6→7 (Đ), 6→8 (S), 7→end, 8→9, 9→10 (Đ), 9→11 (S), 10→end, 11→12 (Đ), 11→13 (S), 12→17, 13→14 (Đ), 13→(15,16) (S), 14→17, (15,16)→17, 17→18 (Đ), 17→19 (S), 18→end, 19→20 (Đ), 19→21 (S), 20→(22–27), 21→(22–27), (22–27)→28, 28→(29,30) (Đ), 28→(31,32) (S), (29,30)→(31,32), (31,32)→end`.

*CFG cho C3* – tách điều kiện con theo đánh giá tắt; phần còn lại giữ nguyên như đồ thị trên. Đánh số mới: `9a` = `isManagerPosition(emp.currentPositionTitle)`, `9b` = `openAssignments.some(a => isManagerPosition(a.positionTitle))`, `17a` = `liquidatesContract`, `17b` = `!data.contractLiquidationReason`.

```mermaid
flowchart TD
    n8[8] --> n9a{9a}
    n9a -->|"Đ"| n10[10]
    n9a -->|"S"| n9b{9b}
    n9b -->|"Đ"| n10
    n9b -->|"S"| n11{11}
    n10 -->|"400 E2"| E(((end)))
    n12[12] --> n17a{17a}
    n14[14] --> n17a
    n1516["15,16"] --> n17a
    n17a -->|"Đ"| n17b{17b}
    n17a -->|"S"| n19{19}
    n17b -->|"Đ"| n18[18]
    n17b -->|"S"| n19
    n18 -->|"400 A1"| E
```

Cạnh thay đổi so với CFG C1/C2: `8→9a, 9a→10 (Đ), 9a→9b (S), 9b→10 (Đ), 9b→11 (S)`; `12→17a, 14→17a, (15,16)→17a, 17a→17b (Đ), 17a→19 (S), 17b→18 (Đ), 17b→19 (S)`.

**c) Độ phức tạp cyclomatic V(G)** *(nội dung ngoài slide)*

- CFG C1/C2: N = 24 đỉnh (`1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, (15,16), 17, 18, 19, 20, 21, (22–27), 28, (29,30), (31,32)`) + `end` = **25**; E = **33** ⇒ `V(G) = 33 − 25 + 2 = 10`. Điểm quyết định = {1, 4, 6, 9, 11, 13, 17, 19, 28} = 9 ⇒ `9 + 1 = 10` ✓.
- CFG C3: mỗi lần tách thêm 1 đỉnh và 2 cạnh ⇒ N = 27, E = 37 ⇒ `37 − 27 + 2 = 12` = 11 điều kiện con + 1 ✓.

**d) Tập đường cơ sở** (trên CFG C1/C2)

| # | Đường đi | Lật quyết định |
|---|---|---|
| P1 | 1, 3, 4, 6, 8, 9, 11, 12, 17, 19, 20, (22–27), 28, (29,30), (31,32), end | baseline: HĐ "Còn hiệu lực", có lý do thanh lý, có tài khoản liên kết |
| P2 | 1, 2, end | 1 → Sai |
| P3 | 1, 3, 4, 5, end | 4 → Đúng |
| P4 | 1, 3, 4, 6, 7, end | 6 → Đúng |
| P5 | 1, 3, 4, 6, 8, 9, 10, end | 9 → Đúng |
| P6 | 1, 3, 4, 6, 8, 9, 11, 13, 14, 17, 19, 21, (22–27), 28, (31,32), end | 11 → Sai, 13 → Đúng (kéo theo 19 → Sai); không có tài khoản |
| P7 | 1, 3, 4, 6, 8, 9, 11, 13, (15,16), 17, 19, 21, (22–27), 28, (29,30), (31,32), end | 13 → Sai, truy vấn không thấy HĐ "valid" |
| P8 | 1, 3, 4, 6, 8, 9, 11, 12, 17, 18, end | 17 → Đúng |
| P9 | 1, 3, 4, 6, 8, 9, 11, 12, 17, 19, 20, (22–27), 28, (31,32), end | 28 → Sai |
| P10 | 1, 3, 4, 6, 8, 9, 11, 13, (15,16), 17, 19, 20, (22–27), 28, (29,30), (31,32), end | 13 → Sai, truy vấn **thấy** HĐ "valid" |

*Thứ tự thêm cạnh mới:* xét theo thứ tự P1, P2, P3, P4, P5, P9, P6, P7, P8 thì mỗi đường đều thêm ít nhất một cạnh mới (P9 thêm `28→31,32`, P6 thêm `13→14`, `19→21`). *Giải thích P10:* 9 đường P1–P9 đã phủ đủ 33 cạnh. P10 không thêm cạnh mới nhưng độc lập tuyến tính (đường duy nhất có tổ hợp "đỉnh 15,16 cho `true`" và "19 Đúng"). Đây chính là lý do hàm `hasActiveContract` phải truy vấn: khi nhân sự có HĐ cũ "Còn hiệu lực" và HĐ mới "Chưa có hiệu lực" (ngày hiệu lực muộn hơn), `recomputeEmployeeContractStatus` đặt `contractStatus = "not_effective"` dù vẫn còn HĐ "Còn hiệu lực".

**e) Bảng điểm quyết định (C2) và điều kiện con (C3)**

*C2:*

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 1 | Zod (`employeeIdParamSchema`, `createTerminationSchema`) thành công | WB_UC1.33_01 | WB_UC1.33_02 |
| 4 | `!emp` | WB_UC1.33_03 | WB_UC1.33_01 |
| 6 | `emp.workStatus === "terminated"` | WB_UC1.33_04 | WB_UC1.33_01 |
| 9 | `isManagerPosition(title) \|\| openAssignments.some(...)` | WB_UC1.33_05 | WB_UC1.33_01 |
| 11 | `contractStatus === "valid"` | WB_UC1.33_01 | WB_UC1.33_06 |
| 13 | `contractStatus === "renewal_wait"` | WB_UC1.33_06 | WB_UC1.33_07 |
| 17 | `liquidatesContract && !data.contractLiquidationReason` | WB_UC1.33_08 | WB_UC1.33_01 |
| 19 | `liquidatesContract` (toán tử `?:`) | WB_UC1.33_01 | WB_UC1.33_06 |
| 28 | `linkedUser` | WB_UC1.33_01 | WB_UC1.33_06 |

*C3* (chỉ tính điều kiện con **thực sự được đánh giá**):

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 9a | `isManagerPosition(emp.currentPositionTitle)` | WB_UC1.33_05 | WB_UC1.33_01 |
| 9b | `openAssignments.some(a => isManagerPosition(a.positionTitle))` | WB_UC1.33_11 | WB_UC1.33_01 |
| 17a | `liquidatesContract` | WB_UC1.33_01 | WB_UC1.33_06 |
| 17b | `!data.contractLiquidationReason` | WB_UC1.33_08 | WB_UC1.33_01 |

Ở WB_UC1.33_05, `9a` Đúng nên `9b` **không được đánh giá** (đánh giá tắt) ⇒ phải có WB_UC1.33_11 riêng cho `9b` Đúng. Tương tự, ở WB_UC1.33_06/_07, `17a` Sai nên `17b` không được đánh giá.

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

*Tiền đề chung:* đăng nhập Phòng TCCB; `POST /api/employees/{id}/terminate`; mỗi ca dùng một hồ sơ test riêng "Đang công tác" tại Khoa CNTT của bộ test, không chức vụ, không có phân công quản lý đang mở (trừ khi ghi khác). HĐ "Còn hiệu lực" mặc định từ 01/01/2025 đến 31/12/2027.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.33_01** | P1 | Tiền đề: hồ sơ `contractStatus = "valid"`, HĐ "Còn hiệu lực" đến 31/12/2027, có tài khoản liên kết đang đăng nhập.<br>Body: `terminatedOn: "2026-09-30"`, `reason: "Định cư nước ngoài"`, `contractLiquidationReason: "Thỏa thuận chấm dứt HĐ trước hạn"` | 200; bản ghi thôi việc có `contractLiquidationReason` như trên; nhân sự `workStatus = "terminated"`, `contractStatus = "expired"`, `currentOrgUnitId = null`; mọi HĐ "expired"; tài khoản `status = "locked"`, phiên đăng nhập bị xóa; audit `TERMINATE` | 200; `contractLiquidationReason` = "Thỏa thuận chấm dứt HĐ trước hạn"; `terminated`, `contractStatus = "expired"`, `currentOrgUnitId = null`; HĐ "expired"; tài khoản "locked", 0 phiên; 1 audit `TERMINATE` | `terminations.test.ts – TC_UC1.33_02` (lần gọi thứ 2); tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.33_02** | P2 | Hồ sơ `contractStatus = "expired"`; body `terminatedOn: "2026-09-31"`, `reason: "Nghỉ việc"`; sau đó `terminatedOn: "2026-09-30"`, `reason: "  "` | 400; `fields.terminatedOn = "Ngày thôi việc không hợp lệ"`; lần 2: `fields.reason = "Lý do thôi việc không được để trống"`; trạng thái không đổi | 400 `fields.terminatedOn = "Ngày thôi việc không hợp lệ"`; 400 `fields.reason = "Lý do thôi việc không được để trống"`; vẫn "working" | `terminations.test.ts – TC_UC1.33_05`; tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.33_03** | P3 | `id = 00000000-0000-4000-8000-000000000000`; body hợp lệ | 404; `error = "Không tìm thấy hồ sơ nhân sự"` | 404; `error = "Không tìm thấy hồ sơ nhân sự"` | `terminations.test.ts – "unknown employee → 404"`; tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.33_04** | P4 | Hồ sơ `workStatus = "terminated"`; body `terminatedOn: "2026-09-30"`, `reason: "Nghỉ việc"` | 400; `error = "Nhân sự này đã được đánh dấu thôi việc trước đó."` | 400; `error = "Nhân sự này đã được đánh dấu thôi việc trước đó."` | `terminations.test.ts – TC_UC1.33_04 (1)`; tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.33_05** | P5 | Hồ sơ `currentPositionTitle = "Trưởng khoa"`, phân công "Trưởng khoa" đang mở, có tài khoản; body `terminatedOn: "2026-09-30"`, `reason: "Nghỉ hưu"` | 400; `error = "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."`; vẫn "working", tài khoản vẫn "active" | 400; `error` đúng `MANAGER_POSITION_MESSAGE`; vẫn "working"; tài khoản "active" | `terminations.test.ts – TC_UC1.33_04 (2)` (9a Đúng, 9b không được đánh giá); tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.33_06** | P6 | Hồ sơ `contractStatus = "renewal_wait"` (HĐ "Chờ gia hạn" 01/10/2025–30/09/2026), không có tài khoản; body `terminatedOn: "2026-09-30"`, `reason: "Không có nhu cầu ký tiếp"` (không gửi lý do thanh lý) | 200; không đòi lý do thanh lý; `contractLiquidationReason = null`; nhân sự "terminated", `contractStatus = "expired"`, gỡ khỏi đơn vị; không khóa tài khoản nào | 200; `contractLiquidationReason = null`; "terminated", `contractStatus = "expired"`, `currentOrgUnitId = null`; audit `lockedUserId = null` | `terminations.test.ts – TC_UC1.33_03` (test đó tạo hàng HĐ trạng thái "valid" nhưng hàm không truy vấn vì đỉnh 13 Đúng); tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.33_07** | P7 | Hồ sơ `contractStatus = "expired"`, HĐ "Hết hiệu lực" (2024), 1 phân công không chức vụ đang mở, có tài khoản; body `terminatedOn: "2026-09-30"`, `reason: "Chuyển công tác theo nguyện vọng"` | 200; "terminated", `currentOrgUnitId = null`, `terminatedOn = "2026-09-30"`; phân công có `endedOn = "2026-09-30"`; tài khoản "locked", hết phiên; audit `TERMINATE` | 200; "terminated", `currentOrgUnitId = null`, `terminatedOn = "2026-09-30"`; phân công `endedOn = "2026-09-30"`; tài khoản "locked", 0 phiên; 1 audit `TERMINATE` | `terminations.test.ts – TC_UC1.33_01`; tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.33_08** | P8 | Như WB_UC1.33_01 nhưng **không** gửi `contractLiquidationReason` (và lần 2 gửi `"   "` – Zod đổi thành `undefined`) | 400; `error = "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."`, `fields.contractLiquidationReason = "Lý do thanh lý hợp đồng trước hạn không được để trống"`; vẫn "working" | Cả 2 lần: 400; `error = ACTIVE_CONTRACT_WARNING`, `fields.contractLiquidationReason` đúng như mong đợi; vẫn "working" | `terminations.test.ts – TC_UC1.33_02` (lần gọi thứ 1); tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.33_09** | P9 | Như WB_UC1.33_01, hồ sơ **không** có tài khoản liên kết | 200; giống WB_UC1.33_01 nhưng audit có `lockedUserId = null`, không tài khoản nào bị khóa | 200; "terminated", `contractStatus = "expired"`; audit `lockedUserId = null` | Tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.33_10** | P10 | Tiền đề: hồ sơ có HĐ "Còn hiệu lực" 01/01/2025–31/12/2026 và HĐ "Chưa có hiệu lực" từ 01/01/2027 ⇒ `contractStatus = "not_effective"`.<br>Lần 1: body không có lý do thanh lý; lần 2: body như WB_UC1.33_01 | Lần 1: đi 15,16 → 17 Đúng → 400 A1. Lần 2: 200; lưu lý do thanh lý; **cả hai** HĐ chuyển "expired" (kể cả HĐ chưa có hiệu lực); nhân sự "terminated" | Lần 1: 400, `error = ACTIVE_CONTRACT_WARNING`. Lần 2: 200; `contractLiquidationReason` được lưu; 2/2 HĐ "expired"; "terminated" | Tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.33_11** | P5 (C3: 9a S, 9b Đ) | Hồ sơ `currentPositionTitle = "Giảng viên"`, có phân công **đang mở** với `positionTitle = "Trưởng bộ môn"`; body hợp lệ | 400; `error = "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."` | 400; `error` đúng `MANAGER_POSITION_MESSAGE` | Phủ `9b` Đúng; cũng đi qua vòng lặp ẩn của `.some()`; tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.33_12** | P7 (28 → Sai) | Hồ sơ "Đang chờ xét", `contractStatus = "none"`, **chưa từng có HĐ**, không có tài khoản; body `terminatedOn: "2026-09-30"`, `reason: "Không nhận việc"` | 200; `contractLiquidationReason = null`; "terminated"; `contractStatus` giữ `"none"` (hậu điều kiện chỉ chuyển "Hết hiệu lực" khi có HĐ) | 200; `contractLiquidationReason = null`; "terminated"; `contractStatus = "none"`; 1 bản ghi thôi việc | Ca hồi quy cho lỗi đã sửa; tự động: `tung.whitebox.test.ts`. **Đã sửa:** trước đây lệnh `UPDATE employees` (câu 23) luôn đặt `contractStatus = "expired"`, kể cả nhân sự chưa từng có HĐ; nay câu 25 gọi `recomputeEmployeeContractStatus` ("expired" nếu có HĐ, "none" nếu không). **Đạt** |

**g) Độ bao phủ**

- **C1** = 32/32 câu lệnh = **100%**.
- **C2** = 18/18 nhánh = **100%** (bộ WB_UC1.33_01 → _10).
- **C3** = 8/8 giá trị điều kiện con = **100%** (cần thêm WB_UC1.33_11; chỉ dùng bộ test tự động có sẵn thì `9b` Đúng chưa phủ ⇒ 7/8 = 87,5%).
- *Nhận xét:* test tự động có sẵn phủ 8/10 đường cơ sở (thiếu P9, P10) và thiếu C3 của `9b`; `tung.whitebox.test.ts` phủ đủ. Phát hiện khi đọc mã: (1) **Đã sửa:** `UPDATE employees` không còn đặt cứng `contractStatus = "expired"` mà tính lại từ HĐ (WB_UC1.33_12); (2) lệnh 24 vẫn chuyển cả HĐ "Chưa có hiệu lực" sang "Hết hiệu lực" (UC không nêu; quan sát được ở WB_UC1.33_10); (3) danh sách `FINAL_CONTRACT_STATUSES` có `'terminated'` nhưng enum trạng thái HĐ không có giá trị này (vô hại). Vòng lặp ẩn trong `.some()` không lập bảng 7 trường hợp vì số phân công đang mở của một người trên thực tế chỉ 0–2.
- *Kết quả thực thi:* 12/12 ca đạt (vitest, ngày 09/10/2026).

---

**1.34. Use Case: Thôi việc nhân sự tự động**

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.34: THÔI VIỆC NHÂN SỰ TỰ ĐỘNG

*Phụ trách: Ngô Quang Tùng (2351170631)*

*Đơn vị kiểm thử:* `jobs/contract-status.job.ts` – hàm `runContractStatusJob()` (dòng 36–155) và hàm phụ `terminateEmployee()` (dòng 157–212). Hàm do bộ hẹn giờ gọi, không qua route nên không có bước Zod.

**a) Mã nguồn và đánh số câu lệnh**

```ts
// contract-status.job.ts dòng 36–155
export async function runContractStatusJob(today = new Date(), options = {}) {
  const todayStr = toDateString(today);                                         // 1
  const scope = options.employeeIds                                             // 2
    ? inArray(employmentContracts.employeeId, options.employeeIds)              // 3
    : undefined;                                                                // 4
  const result = { activated: 0, renewalWait: 0, expired: 0, terminatedEmployees: 0 }; // 5
  if (options.employeeIds?.length === 0)                                        // 6
    return result;                                                              // 7
  // Vòng 1: "Chưa có hiệu lực", ngày hiệu lực ≤ hôm nay → "Còn hiệu lực"
  const toActivate = await db.select(...).where(and(status = "not_effective", effectiveFrom <= todayStr, scope)); // 8
  for (const contract of toActivate) {                                          // 9
    await db.transaction(async (tx) => { /* update status "valid"; recomputeEmployeeContractStatus */ }); // 10
    result.activated++;                                                         // 11
  }
  // Vòng 2: "Còn hiệu lực", số ngày còn lại ≤ renewalGraceDays → "Chờ gia hạn"
  const validContracts = await db.select(...).innerJoin(contractTypes, …).where(and(status = "valid", scope)); // 12
  for (const contract of validContracts) {                                      // 13
    if (daysBetween(todayStr, contract.effectiveTo) > contract.renewalGraceDays) continue; // 14
    await db.transaction(async (tx) => { /* update "renewal_wait"; recompute */ }); // 15
    result.renewalWait++;                                                       // 16
  }
  // Vòng 3: "Chờ gia hạn" quá hạn (effectiveTo < hôm nay) → "Hết hiệu lực" (+ A1)
  const overdue = await db.select(...).where(and(status = "renewal_wait", effectiveTo < todayStr, scope)); // 17
  for (const contract of overdue) {                                             // 18
    const [newer] = await db.select({ id }).from(employmentContracts)
      .where(and(same employee, id <> contract.id, status <> "expired",
                 effectiveFrom > contract.effectiveFrom)).limit(1);             // 19
    const terminated = await db.transaction(async (tx) => {
      await tx.update(employmentContracts).set({ status: "expired" }).where(id = contract.id); // 20
      const [employee] = await tx.select({ workStatus }).from(employees)
        .where(eq(employees.id, contract.employeeId)).limit(1);                // 21
      if (newer || !employee || employee.workStatus === "terminated") {         // 22 – C3: 22a || 22b || 22c
        if (employee && employee.workStatus !== "terminated") {                 // 23 – C3: 23a && 23b
          await recomputeEmployeeContractStatus(tx, contract.employeeId);       // 24
        }
        return false;                                                           // 25
      }
      await terminateEmployee(tx, contract.employeeId, todayStr);               // 26
      return true;                                                              // 27
    });
    result.expired++;                                                           // 28
    if (terminated)                                                             // 29
      result.terminatedEmployees++;                                             // 30
  }
  return result;                                                                // 31
}

// dòng 157–212 — hàm phụ
async function terminateEmployee(tx, employeeId, terminatedOn) {
  await tx.insert(employeeTerminations).values({ reason: AUTO_TERMINATION_REASON, isAuto: true, … }); // T1
  await tx.update(employees).set({ workStatus: "terminated", contractStatus: "expired",
    currentOrgUnitId: null, currentPositionTitle: null, … });                  // T2
  await tx.update(employeeAssignments).set({ endedOn: terminatedOn, eventType: "DISMISS" }); // T3
  const [linkedUser] = await tx.select({ id }).from(authUsers).where(eq(authUsers.employeeId, employeeId)).limit(1); // T4
  if (linkedUser) {                                                             // T5
    await tx.update(authUsers).set({ status: "locked" });                       // T6
    await tx.delete(sessionTable).where(eq(sessionTable.userId, linkedUser.id)); // T7
    await tx.insert(auditLogs).values({ action: "AUTO_LOCK", … });             // T8
  }
  await tx.insert(auditLogs).values({ action: "AUTO_TERMINATE", … });          // T9
}
```

`AUTO_TERMINATION_REASON = "Hết hạn hợp đồng, không gia hạn"` (dòng 14).

**b) Đồ thị dòng điều khiển (CFG)**

*CFG cho C1, C2* (vòng `for…of` biểu diễn bằng đỉnh quyết định "còn phần tử?"; `continue` ở 14 quay về 13):

```mermaid
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ"| n3[3]
    n2 -->|"S"| n4[4]
    n3 --> n5[5]
    n4 --> n5
    n5 --> n6{6}
    n6 -->|"Đ"| n7[7]
    n6 -->|"S"| n8[8]
    n7 -->|"return kết quả rỗng"| E(((end)))
    n8 --> n9{9}
    n9 -->|"Đ: còn HĐ"| n1011["10,11"]
    n9 -->|"S"| n12[12]
    n1011 --> n9
    n12 --> n13{13}
    n13 -->|"Đ: còn HĐ"| n14{14}
    n13 -->|"S"| n17[17]
    n14 -->|"Đ: continue"| n13
    n14 -->|"S"| n1516["15,16"]
    n1516 --> n13
    n17 --> n18{18}
    n18 -->|"Đ: còn HĐ"| n1921["19–21"]
    n18 -->|"S"| n31[31]
    n1921 --> n22{22}
    n22 -->|"Đ"| n23{23}
    n22 -->|"S"| n2627["26,27"]
    n23 -->|"Đ"| n24[24]
    n23 -->|"S"| n25[25]
    n24 --> n25
    n25 --> n28[28]
    n2627 --> n28
    n28 --> n29{29}
    n29 -->|"Đ"| n30[30]
    n29 -->|"S"| n18
    n30 --> n18
    n31 --> E
```

Danh sách cạnh (35 cạnh): `1→2, 2→3 (Đ), 2→4 (S), 3→5, 4→5, 5→6, 6→7 (Đ), 6→8 (S), 7→end, 8→9, 9→(10,11) (Đ), 9→12 (S), (10,11)→9, 12→13, 13→14 (Đ), 13→17 (S), 14→13 (Đ), 14→(15,16) (S), (15,16)→13, 17→18, 18→(19–21) (Đ), 18→31 (S), (19–21)→22, 22→23 (Đ), 22→(26,27) (S), 23→24 (Đ), 23→25 (S), 24→25, 25→28, (26,27)→28, 28→29, 29→30 (Đ), 29→18 (S), 30→18, 31→end`.

*CFG cho C3* – tách 22 thành `22a` = `newer`, `22b` = `!employee`, `22c` = `employee.workStatus === "terminated"` (nối theo `||`), và 23 thành `23a` = `employee`, `23b` = `employee.workStatus !== "terminated"` (nối theo `&&`); phần còn lại giữ nguyên:

```mermaid
flowchart TD
    n1921["19–21"] --> n22a{22a}
    n22a -->|"Đ"| n23a{23a}
    n22a -->|"S"| n22b{22b}
    n22b -->|"Đ"| n23a
    n22b -->|"S"| n22c{22c}
    n22c -->|"Đ"| n23a
    n22c -->|"S"| n2627["26,27"]
    n23a -->|"Đ"| n23b{23b}
    n23a -->|"S"| n25[25]
    n23b -->|"Đ"| n24[24]
    n23b -->|"S"| n25
    n24 --> n25
    n25 --> n28[28]
    n2627 --> n28
```

**c) Độ phức tạp cyclomatic V(G)** *(nội dung ngoài slide)*

- CFG C1/C2: N = 26 đỉnh + `end` = **27**; E = **35** ⇒ `V(G) = 35 − 27 + 2 = 10`. Điểm quyết định = {2, 6, 9, 13, 14, 18, 22, 23, 29} = 9 ⇒ `9 + 1 = 10` ✓.
- CFG C3: 22 tách thành 3 đỉnh (+2 đỉnh, +4 cạnh), 23 tách thành 2 đỉnh (+1 đỉnh, +2 cạnh) ⇒ N = 30, E = 41 ⇒ `41 − 30 + 2 = 13` = 12 điều kiện con + 1 ✓.
- Hàm phụ `terminateEmployee`: 1 điểm quyết định (T5) ⇒ V(G) = 2.

**d) Tập đường cơ sở**

Ký hiệu `…` = đoạn đầu chung `1, 2, 3, 5, 6, 8`.

| # | Đường đi | Lật quyết định |
|---|---|---|
| P1 | 1, 2, 3, 5, 6, 8, 9, 12, 13, 17, 18, 31, end | baseline: có `employeeIds`, cả 3 vòng lặp 0 lần |
| P2 | 1, 2, 4, 5, 6, 8, 9, 12, 13, 17, 18, 31, end | 2 → Sai (chạy toàn bộ CSDL) |
| P3 | 1, 2, 3, 5, 6, 7, end | 6 → Đúng |
| P4 | …, 9, (10,11), 9, 12, 13, 14, 13, 17, 18, 31, end | 9 → Đúng (HĐ vừa kích hoạt lại vào vòng 2 và `continue`) |
| P5 | …, 9, 12, 13, 14, 13, 17, 18, 31, end | 13 → Đúng, 14 → Đúng |
| P6 | …, 9, 12, 13, 14, (15,16), 13, 17, 18, 31, end | 14 → Sai |
| P7 | …, 9, 12, 13, 17, 18, (19–21), 22, (26,27), 28, 29, 30, 18, 31, end | 18 → Đúng, 22 → Sai, 29 → Đúng |
| P8 | …, 9, 12, 13, 17, 18, (19–21), 22, 23, 24, 25, 28, 29, 18, 31, end | 22 → Đúng, 23 → Đúng |
| P9 | …, 9, 12, 13, 17, 18, (19–21), 22, 23, 25, 28, 29, 18, 31, end | 23 → Sai |
| P10 | …, 18, (19–21), 22, (26,27), 28, 29, 18, 31, end | 22 Sai nhưng 29 Sai – **không thực thi được** |

*Ghi chú:* đường "9 Đúng rồi 13 Sai ngay" không thực thi được: HĐ vừa chuyển "valid" ở vòng 1 luôn có mặt trong truy vấn 12 nên vòng 2 lặp ít nhất 1 lần ⇒ P4 đi kèm `13, 14, 13`. `terminated` (đỉnh 29) chính là giá trị trả về ở 25/27 nên `29 ≡ ¬22`; đường độc lập thứ 10 (P10) vì vậy không thực thi được. P1–P9 phủ đủ 35 cạnh. Xét theo thứ tự P1, P2, P3, P5, P4, P6, P7, P8, P9 thì mỗi đường đều thêm ít nhất một cạnh mới (P5 thêm `13→14`, `14→13`; P4 thêm `9→10,11`).

**e) Bảng điểm quyết định (C2) và điều kiện con (C3)**

*C2:*

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 2 | `options.employeeIds` (toán tử `?:`) | WB_UC1.34_01 | WB_UC1.34_02 |
| 6 | `options.employeeIds?.length === 0` | WB_UC1.34_03 | WB_UC1.34_01 |
| 9 | Vòng 1 còn HĐ | WB_UC1.34_04 | WB_UC1.34_01 |
| 13 | Vòng 2 còn HĐ | WB_UC1.34_05 | WB_UC1.34_01 |
| 14 | `daysBetween(todayStr, effectiveTo) > renewalGraceDays` | WB_UC1.34_05 | WB_UC1.34_06 |
| 18 | Vòng 3 còn HĐ | WB_UC1.34_07 | WB_UC1.34_01 |
| 22 | `newer \|\| !employee \|\| employee.workStatus === "terminated"` | WB_UC1.34_08 | WB_UC1.34_07 |
| 23 | `employee && employee.workStatus !== "terminated"` | WB_UC1.34_08 | WB_UC1.34_09 |
| 29 | `terminated` | WB_UC1.34_07 | WB_UC1.34_08 |
| T5 *(hàm phụ)* | `linkedUser` | WB_UC1.34_07 | tcl1 (mục h) |

*C3:*

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 22a | `newer` | WB_UC1.34_08 | WB_UC1.34_07 |
| 22b | `!employee` | ? | WB_UC1.34_07 |
| 22c | `employee.workStatus === "terminated"` | WB_UC1.34_09 | WB_UC1.34_07 |
| 23a | `employee` | WB_UC1.34_08 | ? |
| 23b | `employee.workStatus !== "terminated"` | WB_UC1.34_08 | WB_UC1.34_09 |

Hai ô `?` **không thực thi được** trong điều kiện bình thường: `employment_contracts.employee_id` là `NOT NULL` + khóa ngoại `ON DELETE CASCADE`, nên HĐ đang xét luôn có nhân sự tương ứng (chỉ có thể xảy ra nếu nhân sự bị xóa đồng thời giữa câu 17 và câu 21).


**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

*Tiền đề chung:* `D = 25/09/2026`, gọi `runContractStatusJob(new Date(2026, 8, 25), { employeeIds: [...] })` với `employeeIds` là các hồ sơ do bộ test tạo (không đụng dữ liệu seed); loại HĐ "HĐ 12 tháng" của bộ test có `renewalGraceDays = 30`; nhân sự "Đang công tác" tại Khoa CNTT của bộ test (trừ khi ghi khác). Kết quả trả về viết tắt `{ activated, renewalWait, expired, terminatedEmployees }`.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.34_01** | P1 | `employeeIds = [X]`; hồ sơ X "Đã thôi việc" ngày 20/08/2026, chỉ có 1 HĐ "Hết hiệu lực" (hết hạn 15/08/2026) | `{ activated: 0, renewalWait: 0, expired: 0, terminatedEmployees: 0 }`; HĐ và hồ sơ không đổi (`updatedAt` giữ nguyên) | `{ 0, 0, 0, 0 }`; `updatedAt` của hồ sơ và HĐ không đổi, HĐ vẫn "expired" | `contract-status.job.test.ts – "TC05 + idempotency …"`; tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.34_02** | P2 | `runContractStatusJob(new Date(2000, 0, 1))` (không có `options`, như bộ hẹn giờ gọi). Chọn ngày quá khứ để không HĐ nào tới hạn kích hoạt, chờ gia hạn hay quá hạn ⇒ chạy trên toàn CSDL mà không thay đổi dữ liệu seed | `{ 0, 0, 0, 0 }`; trạng thái mọi HĐ trong CSDL không đổi | `{ 0, 0, 0, 0 }`; danh sách (id, status) của toàn bộ HĐ trước và sau giống hệt | Tự động: `tung.whitebox.test.ts` (mọi test có sẵn đều truyền `employeeIds`). Trên CSDL seed, vòng 2 vẫn duyệt các HĐ "Còn hiệu lực" và `continue` (14 Đúng) ⇒ đường thực tế là P2 kèm đoạn `13, 14, 13` lặp lại; nhánh 2 → Sai vẫn được phủ. **Đạt** |
| **WB_UC1.34_03** | P3 | `employeeIds = []` | Trả ngay `{ 0, 0, 0, 0 }`, không truy vấn CSDL | `{ 0, 0, 0, 0 }` | Tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.34_04** | P4 | Hồ sơ có HĐ "Chưa có hiệu lực", hiệu lực `25/09/2026` (h = 0), hết hạn `24/09/2027` | HĐ và `contractStatus` của hồ sơ → "valid"; `activated = 1`, `renewalWait = 0` (vòng 2 xét lại HĐ này: còn 364 ngày > 30 → `continue`) | `{ 1, 0, 0, 0 }`; HĐ "valid", `contractStatus = "valid"` | `contract-status.job.test.ts – TC01` (h = 0); tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.34_05** | P5 | Hồ sơ có HĐ "Còn hiệu lực" hết hạn `26/10/2026` (r = 31) | HĐ giữ "valid"; kết quả toàn 0 | `{ 0, 0, 0, 0 }`; HĐ vẫn "valid" | `contract-status.job.test.ts – TC02` (r = 31); tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.34_06** | P6 | Như WB_UC1.34_05, hết hạn `25/10/2026` (r = 30) | HĐ và `contractStatus` → "renewal_wait"; `workStatus` vẫn "working"; `renewalWait = 1` | `{ 0, 1, 0, 0 }`; HĐ và `contractStatus` "renewal_wait"; vẫn "working" | `contract-status.job.test.ts – TC02` (r = 30); tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.34_07** | P7 | Hồ sơ có HĐ "Chờ gia hạn" hết hạn `24/09/2026`, không có HĐ mới; có tài khoản liên kết đang đăng nhập, 1 phân công đang mở | HĐ → "expired"; hồ sơ "terminated", `contractStatus = "expired"`, `currentOrgUnitId = null`, `terminatedOn = "2026-09-25"`; bản ghi thôi việc `isAuto = true`, lý do "Hết hạn hợp đồng, không gia hạn"; phân công có `endedOn`; tài khoản "locked", hết phiên; audit `AUTO_LOCK`, `AUTO_TERMINATE`; kết quả `{ 0, 0, 1, 1 }` | `{ 0, 0, 1, 1 }`; HĐ "expired"; "terminated", `contractStatus = "expired"`, `currentOrgUnitId = null`, `terminatedOn = "2026-09-25"`; `isAuto = true`, đúng lý do; phân công `endedOn = "2026-09-25"`; tài khoản "locked", 0 phiên; có audit `AUTO_LOCK` và `AUTO_TERMINATE` | `contract-status.job.test.ts – TC03`; tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.34_08** | P8 | Như WB_UC1.34_07 (không tài khoản), thêm HĐ "Chưa có hiệu lực" từ `01/10/2026` | HĐ cũ → "expired"; HĐ mới giữ "not_effective"; hồ sơ vẫn "working", vẫn thuộc Khoa CNTT, `contractStatus = "not_effective"` (được tính lại); không có bản ghi thôi việc; `{ 0, 0, 1, 0 }` | `{ 0, 0, 1, 0 }`; HĐ cũ "expired", HĐ mới "not_effective"; "working", `currentOrgUnitId` giữ nguyên, `contractStatus = "not_effective"`; 0 bản ghi thôi việc | `contract-status.job.test.ts – "TC04 run 2 …"`; tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.34_09** | P9 | Hồ sơ đã "terminated" nhưng vẫn còn HĐ "Chờ gia hạn" hết hạn `24/09/2026` (dữ liệu cũ chưa đồng bộ, `contractStatus = "renewal_wait"`) | HĐ → "expired"; hồ sơ không đổi (không tính lại `contractStatus`, không tạo bản ghi thôi việc mới); `{ 0, 0, 1, 0 }` | `{ 0, 0, 1, 0 }`; HĐ "expired"; `updatedAt` hồ sơ không đổi, `contractStatus` vẫn "renewal_wait"; 0 bản ghi thôi việc | Tự động: `tung.whitebox.test.ts`. Test TC05 có sẵn dùng HĐ đã "expired" nên **không** vào vòng 3, không phủ nhánh này. **Đạt** |
| **WB_UC1.34_10** | P10 | – | – | — | **Không thực thi được** (`29 ≡ ¬22`) |

*Ghi chú:* `contract-status.job.test.ts – "TC04 run 1: expiry = today is not overdue"` đi đường P1 (HĐ hết hạn đúng ngày D không thỏa `effectiveTo < todayStr` nên vòng 3 lặp 0 lần) – kiểm tra biên của truy vấn 17.

**g) Độ bao phủ**

- **C1** = 31/31 câu lệnh = **100%** (WB_UC1.34_01 → _09); hàm phụ `terminateEmployee` 9/9 với WB_UC1.34_07.
- **C2** = 18/18 nhánh = **100%**; thêm T5 Sai (tcl1 ở mục h) thì hàm phụ đạt 2/2.
- **C3** = 8/10 giá trị điều kiện con = **80%**; 2 giá trị còn thiếu không thực thi được ⇒ **8/8 = 100% số giá trị khả thi**.
- *Nhận xét:* bộ test tự động có sẵn chưa phủ P2, P3, P9; `tung.whitebox.test.ts` phủ đủ 9 đường thực thi được. Mỗi lượt lặp chạy giao dịch riêng nên khi lỗi giữa chừng, các lượt trước đã commit (chạy lại vẫn an toàn vì hàm idempotent – WB_UC1.34_02 chạy trên toàn CSDL không làm thay đổi dữ liệu). Khác với UC 1.33 (E2), tác vụ tự động **không** kiểm tra chức vụ quản lý trước khi cho thôi việc; UC 1.34 không yêu cầu điều này nhưng nên được nhóm xác nhận.
- *Kết quả thực thi:* 16/16 ca đạt (9 ca đường đi + 7 ca vòng lặp; vitest, ngày 09/10/2026).

**h) Kiểm thử vòng lặp** (vòng 3 – `for (const contract of overdue)`, câu 18)

Vòng lặp không có cận cố định: số lần lặp = số HĐ "Chờ gia hạn" quá hạn trong phạm vi `employeeIds`. *Giả thiết:* phạm vi gồm 5 hồ sơ test `N1`–`N5`, mỗi người 1 HĐ "Chờ gia hạn", không có HĐ mới, không có tài khoản liên kết ⇒ **n = 5**, k = 3 (2 < k < n − 1 = 4). Muốn lặp m lần thì cho m HĐ hết hạn `24/09/2026` (quá hạn), 5 − m HĐ còn lại hết hạn `25/09/2026` (đúng ngày D, chưa quá hạn).

| ID | Số lần lặp | Inputs | EO | RO | Note |
|---|---|---|---|---|---|
| tcl0 | 0 | 5 HĐ đều hết hạn `25/09/2026` | `{ 0, 0, 0, 0 }`; cả 5 HĐ giữ "renewal_wait" | `{ 0, 0, 0, 0 }`; 5 HĐ "renewal_wait", 5 hồ sơ "working" | Đường P1; tự động: `tung.whitebox.test.ts`. **Đạt** |
| tcl1 | 1 | `N1` hết hạn `24/09/2026`, 4 HĐ còn lại `25/09/2026` | `expired = 1`, `terminatedEmployees = 1`; chỉ N1 "terminated" | `{ 0, 0, 1, 1 }`; chỉ N1 "terminated" (HĐ "expired"), không có audit `AUTO_LOCK` | Phủ T5 Sai (không có tài khoản); tự động: `tung.whitebox.test.ts`. **Đạt** |
| tcl2 | 2 | `N1`, `N2` quá hạn | `expired = 2`, `terminatedEmployees = 2` | `{ 0, 0, 2, 2 }`; N1, N2 "terminated", N3–N5 "working" | Tự động: `tung.whitebox.test.ts`. **Đạt** |
| tclk (k = 3) | 3 | `N1`–`N3` quá hạn | `expired = 3`, `terminatedEmployees = 3`; `N4`, `N5` không đổi | `{ 0, 0, 3, 3 }`; N1–N3 "terminated"; N4, N5 "working", HĐ "renewal_wait" | Tự động: `tung.whitebox.test.ts`. **Đạt** |
| tcl(n−1) | 4 | `N1`–`N4` quá hạn | `expired = 4`, `terminatedEmployees = 4` | `{ 0, 0, 4, 4 }`; N1–N4 "terminated", N5 "working" | Tự động: `tung.whitebox.test.ts`. **Đạt** |
| tcln | 5 | Cả 5 HĐ quá hạn | `expired = 5`, `terminatedEmployees = 5`; cả 5 "terminated", gỡ khỏi đơn vị | `{ 0, 0, 5, 5 }`; cả 5 "terminated", `currentOrgUnitId = null` | Tự động: `tung.whitebox.test.ts`. **Đạt** |
| tcl(n+1) | 6 | Như tcln, thêm hồ sơ `N6` (ngoài `employeeIds`) có HĐ quá hạn | Vẫn `expired = 5`; N6 **không** bị xử lý | `{ 0, 0, 5, 5 }`; N6 vẫn "working", HĐ vẫn "renewal_wait" | **Không thực thi được 6 lần**: vòng `for…of` chỉ duyệt đúng các hàng mà truy vấn 17 trả về; ca này dùng để kiểm tra điều kiện `scope`; tự động: `tung.whitebox.test.ts`. **Đạt** |

Vòng 1 (câu 9) và vòng 2 (câu 13) cùng dạng lặp đơn giản trên kết quả truy vấn, có thể áp dụng cùng bảng trên với dữ liệu tương ứng (HĐ "Chưa có hiệu lực" có h ≤ 0; HĐ "Còn hiệu lực" có r ≤ 30). Ba vòng là **lặp liền kề phụ thuộc** (HĐ kích hoạt ở vòng 1 lại được vòng 2 xét, như ở WB_UC1.34_04).

---

**1.35. Use Case: Xem Chi tiết thông tin hồ sơ nhân sự**

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.35: XEM CHI TIẾT THÔNG TIN HỒ SƠ NHÂN SỰ

*Phụ trách: Ngô Quang Tùng (2351170631)*

*Đơn vị kiểm thử:* `employees/employee.service.ts` – hàm `getAggregateById()` (dòng 568–686), gộp `getById()` (dòng 277–281) và `filterEvaluationsByRole()` (dòng 388–401); và `employees/employee-access.ts` – middleware `requireEmployeeViewAccess()` (dòng 40–48). `getAggregateById` được gọi từ hai route: `GET /api/employees/:employeeId` (dòng 143–152, chỉ TCCB/TCKT, truyền `userRole = req.user.role`) và `GET /api/employees/me` (dòng 44–57, mọi người dùng đã đăng nhập, **luôn** truyền `userRole = "EMPLOYEE"`), nên đơn vị kiểm thử là chính hàm dịch vụ; bước Zod `employeeIdParamSchema` (UUID) của route `/:employeeId` được nêu ở phần nhận xét.

**a) Mã nguồn và đánh số câu lệnh**

```ts
// employee.service.ts dòng 568–686
export async function getAggregateById(id: string, userRole?: string) {
  // —— getById(id), dòng 277–281 ——
  const [employee] = await db.select().from(employees).where(eq(employees.id, id)); // 1
  if (!employee)                                                                    // 2
    throw new NotFoundError(EMPLOYEE_NOT_FOUND_MESSAGE);  // 404 "Không tìm thấy hồ sơ nhân sự" // 3
  // —— hết getById ——
  const salaryGradeStep = employee.salaryGradeStepId                                // 4
    ? await db.select({ … }).from(salaryGradeSteps).innerJoin(salaryGrades, …)
        .where(eq(salaryGradeSteps.id, employee.salaryGradeStepId))                // 5
        .then((rows) => {
          const row = rows[0];
          if (!row) {                                                               // 6
            return null;                                                            // 7
          }
          return { id, salaryGradeId, gradeId, gradeName,
                   stepName: `Bậc ${row.stepNo}`, coefficient };                   // 8
        })
    : null;                                                                         // 9
  const [familyMembers, bankAccounts, previousJobs, partyMemberships, allowancesRaw, degrees,
         certifications, foreignWorkPermits, contracts, evaluationsRaw, assignments, currentOrgUnit]
    = await Promise.all([ /* 11 truy vấn theo employeeId (dòng 615–657) */,
        employee.currentOrgUnitId                                                   // 10
          ? db.select({ unitName }).from(orgUnits).where(eq(orgUnits.id, employee.currentOrgUnitId))
              .then((rows) => rows[0] ?? null)                                      // 11
          : Promise.resolve(null),                                                  // 12
      ]);                                                                           // 13
  const allowances = allowancesRaw;                                                 // 14
  // —— filterEvaluationsByRole(evaluationsRaw, userRole), dòng 388–401 ——
  if (userRole === "EMPLOYEE")                                                      // 15
    evaluations = evaluationsRaw.filter((e) => e.visibleToEmployee);                // 16
  else if (userRole === "TCKT")                                                     // 17
    evaluations = evaluationsRaw.filter((e) => e.visibleToTckt);                    // 18
  else
    evaluations = evaluationsRaw;                                                   // 19
  // —— hết filterEvaluationsByRole ——
  return { employee, currentOrgUnitName: currentOrgUnit?.unitName ?? null, salaryGradeStep,
           familyMembers, …, allowances, contracts, evaluations, assignments };     // 20
}

// employee-access.ts dòng 40–48
export async function requireEmployeeViewAccess(req, _res, next) {
  const { user } = req;                                                             // A1
  if (!EMPLOYEE_PROFILE_VIEW_ROLES.includes(user.role)) {   // ["TCCB", "TCKT"]       // A2
    const employeeId = req.params.employeeId;                                       // A3
    const ownEmployeeId = await resolveOwnEmployeeId(user);  // employeeId liên kết, hoặc tìm theo email // A4
    if (!ownEmployeeId || ownEmployeeId !== employeeId)                             // A5 – C3: A5a || A5b
      throw new ForbiddenError();                           // 403 "Không có quyền truy cập" // A6
  }
  next();                                                                           // A7
}
```

**b) Đồ thị dòng điều khiển (CFG)**

*`getAggregateById` – CFG cho C1, C2* (không có điều kiện phức hợp; biểu thức `?:` ở đỉnh 10 được tính khi dựng mảng, **trước** khi chờ `Promise.all` ở 13):

```mermaid
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ"| n3[3]
    n2 -->|"S"| n4{4}
    n3 -->|"404"| E(((end)))
    n4 -->|"Đ"| n5[5]
    n4 -->|"S"| n9[9]
    n5 --> n6{6}
    n6 -->|"Đ"| n7[7]
    n6 -->|"S"| n8[8]
    n7 --> n10{10}
    n8 --> n10
    n9 --> n10
    n10 -->|"Đ"| n11[11]
    n10 -->|"S"| n12[12]
    n11 --> n1314["13,14"]
    n12 --> n1314
    n1314 --> n15{15}
    n15 -->|"Đ"| n16[16]
    n15 -->|"S"| n17{17}
    n16 --> n20[20]
    n17 -->|"Đ"| n18[18]
    n17 -->|"S"| n19[19]
    n18 --> n20
    n19 --> n20
    n20 --> E
```

Danh sách cạnh (25 cạnh): `1→2, 2→3 (Đ), 2→4 (S), 3→end, 4→5 (Đ), 4→9 (S), 5→6, 6→7 (Đ), 6→8 (S), 7→10, 8→10, 9→10, 10→11 (Đ), 10→12 (S), 11→(13,14), 12→(13,14), (13,14)→15, 15→16 (Đ), 15→17 (S), 16→20, 17→18 (Đ), 17→19 (S), 18→20, 19→20, 20→end`.

*`requireEmployeeViewAccess` – CFG cho C1, C2* và *CFG cho C3* (tách `A5a` = `!ownEmployeeId`, `A5b` = `ownEmployeeId !== employeeId`):

```mermaid
flowchart TD
    S((start)) --> a1[A1]
    a1 --> a2{A2}
    a2 -->|"Đ: không phải TCCB/TCKT"| a34["A3,A4"]
    a2 -->|"S"| a7[A7]
    a34 --> a5{A5}
    a5 -->|"Đ"| a6[A6]
    a5 -->|"S"| a7
    a6 -->|"403"| E(((end)))
    a7 --> E
```

```mermaid
flowchart TD
    a34["A3,A4"] --> a5a{A5a}
    a5a -->|"Đ"| a6[A6]
    a5a -->|"S"| a5b{A5b}
    a5b -->|"Đ"| a6
    a5b -->|"S"| a7[A7]
    a6 -->|"403"| E(((end)))
    a7 --> E
```

Danh sách cạnh C1/C2 (8 cạnh): `A1→A2, A2→(A3,A4) (Đ), A2→A7 (S), (A3,A4)→A5, A5→A6 (Đ), A5→A7 (S), A6→end, A7→end`. CFG C3 thay `A5` bằng `(A3,A4)→A5a, A5a→A6 (Đ), A5a→A5b (S), A5b→A6 (Đ), A5b→A7 (S)`.

**c) Độ phức tạp cyclomatic V(G)** *(nội dung ngoài slide)*

- `getAggregateById`: N = 19 đỉnh + `end` = **20**; E = **25** ⇒ `V(G) = 25 − 20 + 2 = 7`. Điểm quyết định = {2, 4, 6, 10, 15, 17} = 6 ⇒ `6 + 1 = 7` ✓.
- `requireEmployeeViewAccess`: N = 6 + `end` = **7**; E = **8** ⇒ `8 − 7 + 2 = 3` = {A2, A5} + 1 ✓. Trên CFG C3: N = 8, E = 10 ⇒ `10 − 8 + 2 = 4` = 3 điều kiện con + 1 ✓.

**d) Tập đường cơ sở**

| # | Đường đi | Lật quyết định |
|---|---|---|
| P1 | 1, 2, 4, 5, 6, 8, 10, 11, (13,14), 15, 17, 19, 20, end | baseline: TCCB, hồ sơ có bậc lương và đơn vị |
| P2 | 1, 2, 3, end | 2 → Đúng |
| P3 | 1, 2, 4, 9, 10, 11, (13,14), 15, 17, 19, 20, end | 4 → Sai |
| P4 | 1, 2, 4, 5, 6, 7, 10, 11, (13,14), 15, 17, 19, 20, end | 6 → Đúng – **không thực thi được** |
| P5 | 1, 2, 4, 5, 6, 8, 10, 12, (13,14), 15, 17, 19, 20, end | 10 → Sai |
| P6 | 1, 2, 4, 5, 6, 8, 10, 11, (13,14), 15, 16, 20, end | 15 → Đúng |
| P7 | 1, 2, 4, 5, 6, 8, 10, 11, (13,14), 15, 17, 18, 20, end | 17 → Đúng |
| Q1 | A1, A2, A7, end | `requireEmployeeViewAccess` baseline: TCCB/TCKT |
| Q2 | A1, A2, (A3,A4), A5, A7, end | A2 → Đúng, A5 Sai |
| Q3 | A1, A2, (A3,A4), A5, A6, end | A5 → Đúng |

*Giải thích P4:* `employees.salary_grade_step_id` tham chiếu `salary_grade_steps.id` với `ON DELETE SET NULL`, nên khi `salaryGradeStepId` khác null thì bậc lương luôn tồn tại ⇒ `rows[0]` luôn có, nhánh `if (!row) return null` là mã phòng vệ không thực thi được.

**e) Bảng điểm quyết định (C2) và điều kiện con (C3)**

*C2:*

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 2 | `!employee` | WB_UC1.35_02 | WB_UC1.35_01 |
| 4 | `employee.salaryGradeStepId` | WB_UC1.35_01 | WB_UC1.35_03 |
| 6 | `!row` | **không thực thi được** | WB_UC1.35_01 |
| 10 | `employee.currentOrgUnitId` | WB_UC1.35_01 | WB_UC1.35_05 |
| 15 | `userRole === "EMPLOYEE"` | WB_UC1.35_06 | WB_UC1.35_01 |
| 17 | `userRole === "TCKT"` | WB_UC1.35_07 | WB_UC1.35_01 |
| A2 | `!EMPLOYEE_PROFILE_VIEW_ROLES.includes(user.role)` | WB_UC1.35_10 | WB_UC1.35_09 |
| A5 | `!ownEmployeeId \|\| ownEmployeeId !== employeeId` | WB_UC1.35_11 | WB_UC1.35_10 |

*C3* (cho A5):

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| A5a | `!ownEmployeeId` | WB_UC1.35_12 | WB_UC1.35_10 |
| A5b | `ownEmployeeId !== employeeId` | WB_UC1.35_11 | WB_UC1.35_10 |

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

*Tiền đề chung:* hồ sơ test **S** "Nguyễn Văn An" thuộc Khoa CNTT của bộ test, có bậc lương (ngạch `Giảng viên`, `Bậc 3`, hệ số `3.000` – dữ liệu seed) và 4 bản ghi khen thưởng/kỷ luật: E1 hiện với nhân viên và TCKT; E2 ẩn với nhân viên, hiện với TCKT; E3 hiện với nhân viên, ẩn với TCKT; E4 ẩn với cả hai. Tài khoản nhân viên (vai trò EMPLOYEE) và tài khoản ADMIN được tạo qua better-auth trong `beforeAll`; vì `auth_users.employee_id` là UNIQUE, tài khoản ADMIN liên kết với hồ sơ riêng **S'** có cùng bộ E1–E4.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.35_01** | P1 | TCCB: `GET /api/employees/{id S}` (`userRole = "TCCB"`) | 200; đủ các khóa `employee`, `salaryGradeStep`, `familyMembers` … `assignments`; `salaryGradeStep.stepName = "Bậc 3"`, `coefficient = "3.000"`; `currentOrgUnitName` = tên Khoa CNTT; `evaluations` có đủ E1–E4 | 200; đủ 14 khóa; `stepName = "Bậc 3"`, `coefficient = "3.000"`, `gradeName = "Giảng viên"`; `currentOrgUnitName` = tên Khoa CNTT của bộ test; `evaluations` = E1, E2, E3, E4 | `employees.test.ts – "TCCB sees all evaluations (no filter)"` và `"returns salaryGradeStep summary when employee has assigned salary step"`; tự động: `tung.whitebox.test.ts`. Hệ số lưu kiểu `numeric` 3 chữ số thập phân nên là `"3.000"` (bản trước ghi `"3.00"` là nhầm). **Đạt** |
| **WB_UC1.35_02** | P2 | TCCB: `GET /api/employees/00000000-0000-4000-8000-000000000000` | 404; `error = "Không tìm thấy hồ sơ nhân sự"` | 404; `error = "Không tìm thấy hồ sơ nhân sự"` | `employees.test.ts – TC_UC1.35_04`; tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.35_03** | P3 | TCCB: xem hồ sơ test có đơn vị, `salaryGradeStepId = null` | 200; `salaryGradeStep = null`, các danh sách con là mảng (có thể rỗng), không báo lỗi | 200; `salaryGradeStep = null`; `currentOrgUnitName` = Khoa CNTT; `familyMembers = []` | Gần với `employees.test.ts – "returns object with all aggregate keys including salaryGradeStep"` / `"empty sub-entity arrays are valid (no error)"`; tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.35_04** | P4 | – | – | — | **Không thực thi được** (xem giải thích ở d) |
| **WB_UC1.35_05** | P5 | TCCB: xem hồ sơ test "Đã thôi việc" (`currentOrgUnitId = null`, vẫn có bậc lương, 1 HĐ "Hết hiệu lực") | 200; `currentOrgUnitName = null`; `employee.workStatus = "terminated"`; HĐ "expired" | 200; `currentOrgUnitName = null`; `workStatus = "terminated"`; `salaryGradeStep` khác null; `contracts` = 1 HĐ "expired" | Khớp TC_UC1.35_03 hộp đen; tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.35_06** | P6 | Tài khoản nhân viên (vai trò EMPLOYEE) liên kết S: `GET /api/employees/me` | 200; `evaluations` chỉ gồm E1, E3 (`visibleToEmployee = true`) | 200; `employee.id` = S; `evaluations` = E1, E3 | `employees.test.ts – "EMPLOYEE sees only visibleToEmployee evaluations"`; tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.35_07** | P7 | Phòng TCKT: `GET /api/employees/{id S}` | 200; `evaluations` chỉ gồm E1, E2 (`visibleToTckt = true`) | 200; `evaluations` = E1, E2 | `employees.test.ts – "TCKT sees only visibleToTckt evaluations via /:id"`; tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.35_08** | P6 | Tài khoản vai trò ADMIN có `employeeId` liên kết hồ sơ S' (cùng bộ E1–E4): `GET /api/employees/me` | Theo đặc tả: chỉ thấy các mục được phép hiển thị cho chính nhân sự (E1, E3) | 200; `employee.id` = S'; `evaluations` = E1, E3 | Tự động: `tung.whitebox.test.ts`. **Đã sửa:** trước đây `/me` truyền `req.user.role` nên mọi vai trò khác EMPLOYEE/TCKT rơi vào nhánh mặc định (19) ⇒ ADMIN xem `/me` thấy cả E2, E4 (ca đi P1); nay route `/me` luôn truyền `"EMPLOYEE"` nên ca đi P6. **Đạt** |
| **WB_UC1.35_09** | Q1 | TCCB: `GET /api/employees/{id S}/family-members` | `next()` → 200, danh sách thành viên gia đình | 200 | `family-members.test.ts – "TCCB can list family members (200)"`; tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.35_10** | Q2 | Tài khoản EMPLOYEE liên kết S: `GET /api/employees/{id S}/family-members` | `next()` → 200 (xem hồ sơ của chính mình) | 200 | Tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.35_11** | Q3 (A5a S, A5b Đ) | Tài khoản EMPLOYEE liên kết S: `GET /api/employees/{id hồ sơ khác}/family-members` | 403; `error = "Không có quyền truy cập"` | 403; `error = "Không có quyền truy cập"` | `family-members.test.ts – "EMPLOYEE cannot list family members (403)"` (xem hồ sơ người khác); tự động: `tung.whitebox.test.ts`. **Đạt** |
| **WB_UC1.35_12** | Q3 (A5a Đ) | Tài khoản ADMIN chưa liên kết, email `…@wb-nomatch.test` không trùng hồ sơ nào: `GET /api/employees/{id S}/family-members` | 403; `error = "Không có quyền truy cập"` | 403; `error = "Không có quyền truy cập"` | `resolveOwnEmployeeId` trả `null`; tự động: `tung.whitebox.test.ts`. Test `"ADMIN cannot list family members (403)"` **không** phủ ô này: tài khoản `admin` seed đã liên kết hồ sơ có email `admin@test.local`, nên `resolveOwnEmployeeId` trả id khác ⇒ A5a S, A5b Đ như WB_UC1.35_11. **Đạt** |

**g) Độ bao phủ**

- `getAggregateById`: **C1** = 19/20 câu lệnh = **95%** – câu 7 chỉ nằm trên đường không thực thi được ⇒ **19/19 = 100% số câu lệnh khả thi**. **C2** = 11/12 nhánh = **91,7%** ⇒ **11/11 = 100% số nhánh khả thi** (WB_UC1.35_01 → _07, bỏ _04).
- `requireEmployeeViewAccess`: **C1** = 7/7 = **100%**, **C2** = 4/4 = **100%**, **C3** = 4/4 = **100%** (WB_UC1.35_09 → _12).
- *Nhận xét – chênh lệch giữa tài liệu và mã:* (1) UC 1.35 / TC_UC1.35_01 hộp đen yêu cầu ẩn cả tab "Khen thưởng/Kỷ luật" theo cấu hình UC 4.37 khi Phòng TCCB xem, nhưng mã **không lọc với TCCB** (luôn trả đủ), chỉ lọc từng bản ghi theo cờ `visibleToEmployee`/`visibleToTckt`; (2) route `/:employeeId` dùng `requireRole(TCCB, TCKT)` nên nhân viên chỉ xem hồ sơ của mình qua `/me`. **Đã sửa:** `/me` trước đây báo `"Không tìm thấy hồ sơ nhân viên"`, khác thông điệp chung; nay dùng `EMPLOYEE_NOT_FOUND_MESSAGE` = `"Không tìm thấy hồ sơ nhân sự"` (dòng 54); (3) bước Zod `employeeIdParamSchema` của `/:employeeId` chặn id không phải UUID (VD `/api/employees/CB2099999` như TC_UC1.35_04 hộp đen) với 400 `"Dữ liệu không hợp lệ"`, chứ không trả 404.
- *Kết quả thực thi:* 11/11 ca đạt (vitest, ngày 09/10/2026).

---

**Tổng hợp kiểm thử hộp trắng – Ngô Quang Tùng (2351170631)**

| Use Case | Hàm | V(G) | Số ca | C1 | C2 |
|---|---|---|---|---|---|
| 1.29 | `list()` (+ Zod `listQuerySchema`, `normalizeOptional`, `escapeLike`) | 10 | 12 (12 thực thi được) | 25/25 = 100% | 18/18 = 100% |
| 1.31 | `create()` + `assertOrgUnitExists()` + `assertSalaryGradeStepExists()` (+ Zod `createEmployeeSchema`) | 13 | 13 (12 thực thi được) | 33/33 = 100% | 24/24 = 100% |
| 1.33 | `terminate()` + `hasActiveContract()` (+ Zod) | 10 (C3: 12) | 12 | 32/32 = 100% | 18/18 = 100%; C3 8/8 = 100% |
| 1.34 | `runContractStatusJob()` + `terminateEmployee()` | 10 (C3: 13) | 10 (9 thực thi được) + 7 ca vòng lặp | 31/31 = 100% | 18/18 = 100%; C3 8/10 = 80% (100% khả thi) |
| 1.35 | `getAggregateById()` | 7 | 8 (7 thực thi được) | 19/20 = 95% (100% khả thi) | 11/12 = 91,7% (100% khả thi) |
| 1.35 | `requireEmployeeViewAccess()` | 3 (C3: 4) | 4 | 7/7 = 100% | 4/4 = 100%; C3 4/4 = 100% |

*Kết quả thực thi tự động:* 63/63 ca đạt – `ptdapm/apps/backend/src/test/whitebox/tung.whitebox.test.ts` (vitest, CSDL kiểm thử riêng, ngày 09/10/2026).
