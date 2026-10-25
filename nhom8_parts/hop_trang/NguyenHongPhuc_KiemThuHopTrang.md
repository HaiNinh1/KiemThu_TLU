**Nguyễn Hồng Phúc – 2351170611**

**Phân hệ: Xác thực, Phân quyền & Cấu hình Lương**

**Kiểm thử hộp trắng (White-box testing)**

*Phương pháp:* kiểm thử dòng điều khiển trên hàm xử lý backend của từng use case: đánh số câu lệnh, vẽ CFG, chọn đường cơ sở, thiết kế ca kiểm thử đạt C1, C2 (C3 với điều kiện phức hợp).

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.3: ĐỔI MẬT KHẨU

*Đơn vị kiểm thử:* `apps/backend/src/modules/auth/auth.service.ts` – hàm `validateChangePassword()` (dòng 88–126); được gọi bởi `POST /auth/change-password` và `POST /auth/change-password/validate` (`auth.routes.ts`, dòng 90–111)

**a) Mã nguồn và đánh số câu lệnh**

```ts
export async function validateChangePassword(userId: string, body: unknown) {
  const currentPassword =
    typeof body === "object" && body !== null && "currentPassword" in body
      ? body.currentPassword : undefined;                                     // 1
  if (typeof currentPassword === "string" && currentPassword)                 // 2
    [credential] = await db.select({ password: accountTable.password }).from(accountTable)
      .where(and(eq(accountTable.userId, userId), eq(accountTable.providerId, "credential"))).limit(1); // 3
  else
    [credential] = [];                                                        // 4
  const currentOk = typeof currentPassword === "string" && !!credential?.password &&
    (await verifyPassword({ hash: credential.password, password: currentPassword })); // 5
  if (!currentOk)                                                             // 6
    throw new FieldValidationError({ currentPassword: CURRENT_PASSWORD_WRONG_MESSAGE },
                                   CURRENT_PASSWORD_WRONG_MESSAGE);           // 7
  const parsed = changePasswordSchema.safeParse(body);                        // 8
  if (!parsed.success) {                                                      // 9
    const issue = parsed.error.issues[0];                                     // 10
    const message = issue?.message ?? "Dữ liệu không hợp lệ";                 // 11
    const field = issue?.path.join(".") || "newPassword";                     // 12
    throw new FieldValidationError({ [field]: message }, message);            // 13
  }
  return parsed.data;                                                         // 14
}
```

*Luật của `changePasswordSchema` (điểm quyết định 9):* `newPassword` dài 8–20 ký tự, có ít nhất 1 ký tự đặc biệt; `confirmPassword` khớp `newPassword`; `newPassword` khác `currentPassword`. Câu 13 trả về lỗi đầu tiên.
*Thông báo câu 7:* `CURRENT_PASSWORD_WRONG_MESSAGE` = "Mật khẩu hiện tại không đúng". Mọi lỗi đều là HTTP 400.

**b) Phân tích mã nguồn và lựa chọn phương pháp**

| Đặc điểm trong mã nguồn | Vị trí | Phương pháp / độ đo áp dụng |
| :--- | :--- | :--- |
| 14 câu lệnh, có hai lệnh `throw` và một lệnh `return` | Câu 1–14 | **C1**: mỗi câu lệnh chạy ít nhất một lần |
| Ba điểm quyết định `if`, mỗi điểm có nhánh Đúng và nhánh Sai | Câu 2, 6, 9 | **C2**: phủ cả hai nhánh của mỗi điểm; thêm **đường cơ sở** vì V(G) = 4 |
| Điều kiện phức hợp nối bằng `&&` | Câu 2 (2 điều kiện con); câu 5 (3 điều kiện con, kết quả `currentOk` dùng ở câu 6) | **C3**: vẽ CFG riêng, tách mỗi điều kiện con thành một đỉnh theo đánh giá tắt |
| Không có vòng lặp | – | Không cần kiểm thử vòng lặp |
| Câu 9 gom nhiều luật Zod (độ dài, ký tự đặc biệt, xác nhận, trùng) vào một lời gọi | Câu 9 | Tính là **một** điều kiện (quy ước chung); các luật con được thử bằng dữ liệu bổ sung WB_UC1.3_05, 06 |

**c) Độ đo C1 – bao phủ câu lệnh**

*CFG cho C1:* mỗi đỉnh là một câu lệnh (hoặc khối câu lệnh tuần tự); điều kiện phức hợp ở câu 2 giữ nguyên là **một** đỉnh. Thành phần cần phủ là **14 câu lệnh**.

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
    n3 --> n5[5]
    n4 --> n5
    n5 --> n6{6}
    n6 -->|Đ| n7[7]
    n6 -->|S| n8[8]
    n8 --> n9{9}
    n9 -->|Đ| n1013["10-13"]
    n9 -->|S| n14[14]
    n7 --> E(((end)))
    n1013 --> E
    n14 --> E
```

Danh sách cạnh: `start→1, 1→2, 2→3 (Đ), 2→4 (S), 3→5, 4→5, 5→6, 6→7 (Đ), 6→8 (S), 7→end, 8→9, 9→10-13 (Đ), 9→14 (S), 10-13→end, 14→end`.

*Chọn đường đi:* bắt đầu bằng đường dài nhất (P1), sau đó chỉ thêm đường đi qua câu lệnh **chưa được phủ**.

| Ca kiểm thử | Đường đi | Câu lệnh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.3_01 | P1: 1, 2, 3, 5, 6, 8, 9, 14 | 1, 2, 3, 5, 6, 8, 9, 14 | 8/14 |
| WB_UC1.3_02 | P2: 1, 2, 4, 5, 6, 7 | 4, 7 | 10/14 |
| WB_UC1.3_04 | P4: 1, 2, 3, 5, 6, 8, 9, 10-13 | 10, 11, 12, 13 | 14/14 |

⇒ Bộ ca tối thiểu cho C1: **{WB_UC1.3_01, 02, 04}**, **C1 = 14/14 = 100%**.

**d) Độ đo C2 – bao phủ điểm quyết định**

*CFG cho C2:* cùng cấu trúc với CFG cho C1 (điều kiện phức hợp vẫn là một đỉnh), nhưng thành phần cần phủ là **6 nhánh** Đ/S của 3 điểm quyết định, nên mọi cạnh ra từ đỉnh quyết định đều ghi điều kiện.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: có currentPassword"| n3[3]
    n2 -->|"S: thiếu / rỗng"| n4[4]
    n3 --> n5[5]
    n4 --> n5
    n5 --> n6{6}
    n6 -->|"Đ: !currentOk"| n7[7]
    n6 -->|"S: currentOk"| n8[8]
    n8 --> n9{9}
    n9 -->|"Đ: schema lỗi"| n1013["10-13"]
    n9 -->|"S: schema hợp lệ"| n14[14]
    n7 -->|"400 MK hiện tại sai"| E(((end)))
    n1013 -->|"400 lỗi luật MK"| E
    n14 --> E
```

*Bảng điểm quyết định:*

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 2 | `typeof currentPassword === "string" && currentPassword` | WB_UC1.3_01 | WB_UC1.3_02 |
| 6 | `!currentOk` | WB_UC1.3_02 | WB_UC1.3_01 |
| 9 | `!parsed.success` | WB_UC1.3_04 | WB_UC1.3_01 |

*Tập đường cơ sở* (V(G) = E − N + 2 = 15 − 13 + 2 = 4 = 3 điểm quyết định + 1):

1. **P1:** 1, 2, 3, 5, 6, 8, 9, 14 *(gốc: đổi hợp lệ)*
2. **P2:** 1, 2, 4, 5, 6, 7 *(lật 2; khi đó 6 bắt buộc Đ)*
3. **P3:** 1, 2, 3, 5, 6, 7 *(lật 6)*
4. **P4:** 1, 2, 3, 5, 6, 8, 9, 10-13 *(lật 9)*

*Đường không thực thi được:* 1, 2, 4, 5, 6 (S)… vì khi 2 Sai thì `currentOk` luôn Sai.

| Ca kiểm thử | Đường đi | Nhánh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.3_01 | P1 | 2Đ, 6S, 9S | 3/6 |
| WB_UC1.3_02 | P2 | 2S, 6Đ | 5/6 |
| WB_UC1.3_04 | P4 | 9Đ | 6/6 |
| WB_UC1.3_03 | P3 | – (đường cơ sở thứ 4, nhánh 2Đ → 6Đ) | 6/6 |

⇒ Bộ ca tối thiểu cho C2: **{WB_UC1.3_01, 02, 04}**, **C2 = 6/6 = 100%**; thêm WB_UC1.3_03 để đủ 4 đường cơ sở.

**e) Độ đo C3 – bao phủ điều kiện con**

*CFG cho C3:* tách điều kiện phức hợp thành các đỉnh điều kiện con, nối theo đánh giá tắt của `&&` (điều kiện con Sai thì nhảy thẳng sang nhánh Sai, không đánh giá điều kiện con sau).

- Câu 2 → **2a** `X: typeof currentPassword === "string"`, **2b** `Y: currentPassword` khác rỗng.
- Câu 5–6 (`currentOk` chỉ dùng ở câu 6) → **5a** `A: typeof currentPassword === "string"`, **5b** `B: !!credential?.password`, **5c** `C: verifyPassword(...)`. Cả ba Đúng ⇒ `currentOk` Đúng ⇒ đi tới câu 8; một điều kiện con Sai ⇒ câu 7.
- Câu 9 là điều kiện đơn, giữ nguyên.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2a{"2a: X"}
    n2a -->|Đ| n2b{"2b: Y"}
    n2a -->|S| n4[4]
    n2b -->|Đ| n3[3]
    n2b -->|S| n4
    n3 --> n5a{"5a: A"}
    n4 --> n5a
    n5a -->|Đ| n5b{"5b: B"}
    n5a -->|S| n7[7]
    n5b -->|Đ| n5c{"5c: C"}
    n5b -->|S| n7
    n5c -->|Đ| n8[8]
    n5c -->|S| n7
    n8 --> n9{9}
    n9 -->|Đ| n1013["10-13"]
    n9 -->|S| n14[14]
    n7 --> E(((end)))
    n1013 --> E
    n14 --> E
```

Danh sách cạnh: `start→1, 1→2a, 2a→2b (Đ), 2a→4 (S), 2b→3 (Đ), 2b→4 (S), 3→5a, 4→5a, 5a→5b (Đ), 5a→7 (S), 5b→5c (Đ), 5b→7 (S), 5c→8 (Đ), 5c→7 (S), 7→end, 8→9, 9→10-13 (Đ), 9→14 (S), 10-13→end, 14→end`.
V(G) trên CFG C3 = E − N + 2 = 20 − 15 + 2 = 7 = 6 đỉnh điều kiện + 1.

*Bảng điều kiện con* (chỉ tính điều kiện con được đánh giá thật):

| Điểm quyết định | Điều kiện con | Đúng | Sai |
|---|---|---|---|
| 2 | 2a – X: `typeof currentPassword === "string"` | WB_UC1.3_01 | WB_UC1.3_07 |
| 2 | 2b – Y: `currentPassword` khác rỗng | WB_UC1.3_01 | WB_UC1.3_02 |
| 6 (câu 5) | 5a – A: `typeof currentPassword === "string"` | WB_UC1.3_01 | WB_UC1.3_07 |
| 6 (câu 5) | 5b – B: `!!credential?.password` | WB_UC1.3_01 | WB_UC1.3_02 |
| 6 (câu 5) | 5c – C: `verifyPassword(...)` | WB_UC1.3_01 | WB_UC1.3_03 |

| Ca kiểm thử | Đường đi trên CFG C3 | Giá trị điều kiện con | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.3_01 | 1, 2a, 2b, 3, 5a, 5b, 5c, 8, 9, 14 | X=Đ, Y=Đ, A=Đ, B=Đ, C=Đ | 5/10 |
| WB_UC1.3_02 | 1, 2a, 2b, 4, 5a, 5b, 7 | X=Đ, Y=S, A=Đ, B=S | 7/10 |
| WB_UC1.3_03 | 1, 2a, 2b, 3, 5a, 5b, 5c, 7 | X=Đ, Y=Đ, A=Đ, B=Đ, C=S | 8/10 |
| WB_UC1.3_07 | 1, 2a, 4, 5a, 7 | X=S, A=S | 10/10 |

⇒ Bộ ca tối thiểu cho C3: **{WB_UC1.3_01, 02, 03, 07}**, **C3 = 10/10 = 100%**. WB_UC1.3_07 chỉ cần cho C3: C1 và C2 không đòi hỏi body thiếu hẳn trường `currentPassword`.

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

Tiền đề chung: đăng nhập bằng tài khoản `cb004` (hồ sơ `CB004`), mật khẩu hiện tại `Canbo@2026`.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.3_01** | P1 | `currentPassword: "Canbo@2026"`<br>`newPassword: "Abc@1234567890"`<br>`confirmPassword: "Abc@1234567890"` | Hàm trả về dữ liệu đã kiểm; `POST /auth/change-password` → 200 "Đổi mật khẩu thành công", ghi lịch sử `CHANGE_PASSWORD`; `/validate` → 200 `{ data: { valid: true } }` | Đúng như mong đợi | Đạt |
| **WB_UC1.3_02** | P2 | `currentPassword: ""`, new/confirm `"Abc@1234567890"` | 400, `fields.currentPassword` = "Mật khẩu hiện tại không đúng" | Đúng như mong đợi | Đạt |
| **WB_UC1.3_03** | P3 | `currentPassword: "Canbo@2025"` (sai), new/confirm `"Abc@1234567890"` | 400 "Mật khẩu hiện tại không đúng" | Đúng như mong đợi | Đạt |
| **WB_UC1.3_04** | P4 | `currentPassword: "Canbo@2026"`, `newPassword: "Abc@123"` (7 ký tự), `confirmPassword: "Abc@123"`<br>Dữ liệu 2: new/confirm `"Matkhau mới1"` | 400, `fields.newPassword` = "Mật khẩu mới phải dài 8–20 ký tự và chứa ít nhất 1 ký tự đặc biệt" | Đúng như mong đợi | Đạt (lỗi đã sửa) |
| **WB_UC1.3_05** | P4 (dữ liệu 2) | `currentPassword: "Canbo@2026"`, `newPassword: "Abc@1234567890"`, `confirmPassword: "Abc@1234567891"` | 400, `fields.confirmPassword` = "Mật khẩu xác nhận không khớp" | Đúng như mong đợi | Đạt |
| **WB_UC1.3_06** | P4 (dữ liệu 3) | `currentPassword`, `newPassword`, `confirmPassword` đều = `"Canbo@2026"` | 400, `fields.newPassword` = "Mật khẩu mới không được trùng với mật khẩu hiện tại"; không ghi lịch sử | Đúng như mong đợi | Đạt |
| **WB_UC1.3_07** | C3: 1, 2a, 4, 5a, 7 | Body không có trường `currentPassword`: `{ newPassword: "Abc@1234567890", confirmPassword: "Abc@1234567890" }` | 400 "Mật khẩu hiện tại không đúng" | Đúng như mong đợi | Đạt |

**g) Độ bao phủ**

| Độ đo | CFG sử dụng | Thành phần cần phủ | Bộ ca tối thiểu | Kết quả |
| :--- | :--- | :--- | :--- | :---: |
| C1 | CFG C1 (mục c) | 14 câu lệnh | WB_UC1.3_01, 02, 04 | 14/14 = **100%** |
| C2 | CFG C2 (mục d) | 3 điểm quyết định × 2 = 6 nhánh | WB_UC1.3_01, 02, 04 (+03 cho đủ 4 đường cơ sở) | 6/6 = **100%** |
| C3 | CFG C3 (mục e) | 5 điều kiện con × 2 = 10 giá trị | WB_UC1.3_01, 02, 03, 07 | 10/10 = **100%** |

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG

*Đơn vị kiểm thử:* `apps/backend/src/modules/accounts/accounts.service.ts` – hàm `create()` (dòng 141–268)

**a) Mã nguồn và đánh số câu lệnh**

```ts
export async function create(data: CreateAccountInput, actorUserId: string) {
  const email = data.email.trim().toLowerCase();                              // 1
  const [existingEmail] = await db.select(...).from(authUsers)
    .where(sql`lower(${authUsers.email}) = ${email}`);                        // 2
  if (existingEmail)                                                          // 3
    throw new FieldValidationError({ email: "Email đã tồn tại" }, "Email đã tồn tại"); // 4
  const [employee] = await db.select(...).from(employees).where(eq(employees.id, data.employeeId)); // 5
  if (!employee)                                                              // 6
    throw new FieldValidationError({ employeeId: "Hồ sơ nhân sự không tồn tại" }, ...); // 7
  const [existingLink] = await db.select(...).from(authUsers).where(eq(authUsers.employeeId, data.employeeId)); // 8
  if (existingLink)                                                           // 9
    throw new FieldValidationError({ employeeId: "Hồ sơ nhân sự đã được liên kết với tài khoản khác" }, ...); // 10
  const [roleRow] = await db.select(...).from(authRoles).where(eq(authRoles.roleCode, data.roleCode)); // 11
  if (!roleRow)                                                               // 12
    throw new FieldValidationError({ roleCode: "Vai trò không hợp lệ" }, ...); // 13
  const username = employee.staffCode;                                        // 14
  const [usernameTaken] = await db.select(...).from(authUsers).where(eq(authUsers.username, username.toLowerCase())); // 15
  if (usernameTaken)                                                          // 16
    throw new FieldValidationError({ employeeId: "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác" }, ...); // 17
  const name = employee.fullName;                                             // 18
  const password = generateRandomPassword(12);                                // 19
  const result = await auth.api.signUpEmail({ body: { email, password, name, username,
                                              roleId: roleRow.id } }).catch(() => null); // 20
  if (!result?.user?.id)                                                      // 21
    throw new BadRequestError("Không thể tạo tài khoản");                      // 22
  const [createdUser] = await db.select({ id: authUsers.id }).from(authUsers)
    .where(eq(authUsers.id, result.user.id));                                 // 23
  if (!createdUser)                                                           // 24
    throw new BadRequestError("Không thể tạo tài khoản");                      // 25
  await db.update(authUsers).set({ employeeId: data.employeeId }).where(eq(authUsers.id, result.user.id)); // 26
  await withAuditLog(db, actorUserId, "CREATE", "auth_user", result.user.id, undefined, {...}); // 27
  const emailSent = await sendNewAccountEmail(email, username, password)
                          .then(() => true, () => false);                     // 28
  const account = await getById(result.user.id);                              // 29
  if (emailSent)                                                              // 30
    message = ACCOUNT_CREATED_MESSAGE;                                        // 31
  else
    message = ACCOUNT_EMAIL_FAILED_MESSAGE;                                   // 32
  return { account, generatedPassword: password, emailSent, message };        // 33
}
```

*Ghi chú:* câu 31 = "Tạo tài khoản thành công. Mật khẩu tạm thời đã được gửi đến email."; câu 32 = "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau." Đỉnh 24 xảy ra khi better-auth trả về user giả (email đã tồn tại).

**b) Phân tích mã nguồn và lựa chọn phương pháp**

| Đặc điểm trong mã nguồn | Vị trí | Phương pháp / độ đo áp dụng |
| :--- | :--- | :--- |
| 33 câu lệnh, có bảy lệnh `throw` và một lệnh `return` | Câu 1–33 | **C1**: mỗi câu lệnh chạy ít nhất một lần |
| Tám điểm quyết định `if`, mỗi điểm có nhánh Đúng và nhánh Sai | Câu 3, 6, 9, 12, 16, 21, 24, 30 | **C2**: phủ cả hai nhánh của mỗi điểm; thêm **đường cơ sở** vì V(G) = 9 |
| Không có điều kiện phức hợp `&&` / `\|\|`; `!result?.user?.id` (câu 21) dùng toán tử `?.` nên tính là **một** điều kiện (như 5b ở UC 1.3); câu 30 trong mã gốc là toán tử `?:` một điều kiện | Câu 21, 30 | **C3** không phát sinh yêu cầu mới: CFG C3 trùng CFG C2 (mục e) |
| Không có vòng lặp | – | Không cần kiểm thử vòng lặp |
| `.catch(() => null)` và `.then(() => true, () => false)` đổi lỗi thành giá trị, không rẽ nhánh trong hàm | Câu 20, 28 | Không tạo đỉnh mới; tác động thể hiện ở đỉnh 21 và 30, thử bằng dữ liệu WB_UC1.5_07 (better-auth từ chối) và WB_UC1.5_08 (SMTP lỗi) |
| Câu 3 so sánh email không phân biệt hoa/thường | Câu 1–3 | Dữ liệu bổ sung WB_UC1.5_09 cho nhánh 3 Đúng (lỗi đã sửa) |
| Đỉnh 24 chỉ Đúng khi better-auth trả về user giả, không xảy ra trong điều kiện bình thường | Câu 24 | Vẫn giữ trong CFG vì xảy ra được khi tạo email xen giữa câu 2 và câu 20; dùng stub (WB_UC1.5_10) |

**c) Độ đo C1 – bao phủ câu lệnh**

*CFG cho C1:* mỗi đỉnh là một câu lệnh hoặc khối câu lệnh tuần tự (`1,2`, `14,15`, `18-20`, `26-29`). Thành phần cần phủ là **33 câu lệnh**.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n12["1,2"]
    n12 --> n3{3}
    n3 -->|Đ| n4[4]
    n3 -->|S| n5[5]
    n5 --> n6{6}
    n6 -->|Đ| n7[7]
    n6 -->|S| n8[8]
    n8 --> n9{9}
    n9 -->|Đ| n10[10]
    n9 -->|S| n11[11]
    n11 --> n12d{12}
    n12d -->|Đ| n13[13]
    n12d -->|S| n1415["14,15"]
    n1415 --> n16{16}
    n16 -->|Đ| n17[17]
    n16 -->|S| n1820["18-20"]
    n1820 --> n21{21}
    n21 -->|Đ| n22[22]
    n21 -->|S| n23[23]
    n23 --> n24{24}
    n24 -->|Đ| n25[25]
    n24 -->|S| n2629["26-29"]
    n2629 --> n30{30}
    n30 -->|Đ| n31[31]
    n30 -->|S| n32[32]
    n31 --> n33[33]
    n32 --> n33
    n4 --> E(((end)))
    n7 --> E
    n10 --> E
    n13 --> E
    n17 --> E
    n22 --> E
    n25 --> E
    n33 --> E
```

Danh sách cạnh: `start→1,2, 1,2→3, 3→4 (Đ), 3→5 (S), 4→end, 5→6, 6→7 (Đ), 6→8 (S), 7→end, 8→9, 9→10 (Đ), 9→11 (S), 10→end, 11→12, 12→13 (Đ), 12→14,15 (S), 13→end, 14,15→16, 16→17 (Đ), 16→18-20 (S), 17→end, 18-20→21, 21→22 (Đ), 21→23 (S), 22→end, 23→24, 24→25 (Đ), 24→26-29 (S), 25→end, 26-29→30, 30→31 (Đ), 30→32 (S), 31→33, 32→33, 33→end`.

*Chọn đường đi:* bắt đầu bằng đường dài nhất (P1), sau đó chỉ thêm đường đi qua câu lệnh **chưa được phủ**. Bảy câu `throw` (4, 7, 10, 13, 17, 22, 25) đều kết thúc hàm, còn 31 và 32 loại trừ nhau, nên mỗi câu này cần một đường riêng: không thể dùng ít hơn 9 ca.

| Ca kiểm thử | Đường đi | Câu lệnh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.5_01 | P1: 1-2, 3, 5, 6, 8, 9, 11, 12, 14-15, 16, 18-20, 21, 23, 24, 26-29, 30, 31, 33 | 1, 2, 3, 5, 6, 8, 9, 11, 12, 14, 15, 16, 18, 19, 20, 21, 23, 24, 26, 27, 28, 29, 30, 31, 33 | 25/33 |
| WB_UC1.5_02 | P2: 1-2, 3, 4 | 4 | 26/33 |
| WB_UC1.5_03 | P3: 1-2, 3, 5, 6, 7 | 7 | 27/33 |
| WB_UC1.5_04 | P4: 1-2, 3, 5, 6, 8, 9, 10 | 10 | 28/33 |
| WB_UC1.5_05 | P5: 1-2, 3, 5, 6, 8, 9, 11, 12, 13 | 13 | 29/33 |
| WB_UC1.5_06 | P6: 1-2, 3, 5, 6, 8, 9, 11, 12, 14-15, 16, 17 | 17 | 30/33 |
| WB_UC1.5_07 | P7: 1-2, 3, 5, 6, 8, 9, 11, 12, 14-15, 16, 18-20, 21, 22 | 22 | 31/33 |
| WB_UC1.5_10 | P9: 1-2, 3, 5, 6, 8, 9, 11, 12, 14-15, 16, 18-20, 21, 23, 24, 25 | 25 | 32/33 |
| WB_UC1.5_08 | P8: 1-2, 3, 5, 6, 8, 9, 11, 12, 14-15, 16, 18-20, 21, 23, 24, 26-29, 30, 32, 33 | 32 | 33/33 |

⇒ Bộ ca tối thiểu cho C1: **{WB_UC1.5_01, 02, 03, 04, 05, 06, 07, 08, 10}**, **C1 = 33/33 = 100%**.

**d) Độ đo C2 – bao phủ điểm quyết định**

*CFG cho C2:* cùng cấu trúc với CFG cho C1, nhưng thành phần cần phủ là **16 nhánh** Đ/S của 8 điểm quyết định, nên mọi cạnh ra từ đỉnh quyết định đều ghi điều kiện.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n12["1,2"]
    n12 --> n3{3}
    n3 -->|"Đ: email đã có"| n4[4]
    n3 -->|"S: email mới"| n5[5]
    n5 --> n6{6}
    n6 -->|"Đ: không có hồ sơ"| n7[7]
    n6 -->|"S: có hồ sơ"| n8[8]
    n8 --> n9{9}
    n9 -->|"Đ: hồ sơ đã liên kết"| n10[10]
    n9 -->|"S: chưa liên kết"| n11[11]
    n11 --> n12d{12}
    n12d -->|"Đ: không có vai trò"| n13[13]
    n12d -->|"S: vai trò hợp lệ"| n1415["14,15"]
    n1415 --> n16{16}
    n16 -->|"Đ: username đã dùng"| n17[17]
    n16 -->|"S: username trống"| n1820["18-20"]
    n1820 --> n21{21}
    n21 -->|"Đ: không có user.id"| n22[22]
    n21 -->|"S: có user.id"| n23[23]
    n23 --> n24{24}
    n24 -->|"Đ: user giả"| n25[25]
    n24 -->|"S: user có trong CSDL"| n2629["26-29"]
    n2629 --> n30{30}
    n30 -->|"Đ: gửi được email"| n31[31]
    n30 -->|"S: gửi email lỗi"| n32[32]
    n31 --> n33[33]
    n32 --> n33
    n4 -->|"Email đã tồn tại"| E(((end)))
    n7 -->|"HS không tồn tại"| E
    n10 -->|"HS đã liên kết"| E
    n13 -->|"Vai trò không hợp lệ"| E
    n17 -->|"Mã CB đã dùng"| E
    n22 -->|"Không thể tạo TK"| E
    n25 -->|"Không thể tạo TK"| E
    n33 --> E
```

*Bảng điểm quyết định:*

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 3 | `existingEmail` (so sánh `lower(email)`) | WB_UC1.5_02, WB_UC1.5_09 | WB_UC1.5_01 |
| 6 | `!employee` | WB_UC1.5_03 | WB_UC1.5_01 |
| 9 | `existingLink` | WB_UC1.5_04 | WB_UC1.5_01 |
| 12 | `!roleRow` | WB_UC1.5_05 | WB_UC1.5_01 |
| 16 | `usernameTaken` | WB_UC1.5_06 | WB_UC1.5_01 |
| 21 | `!result?.user?.id` | WB_UC1.5_07 | WB_UC1.5_01 |
| 24 | `!createdUser` | WB_UC1.5_10 | WB_UC1.5_01 |
| 30 | `emailSent` | WB_UC1.5_01 | WB_UC1.5_08 |

*Tập đường cơ sở* (V(G) = E − N + 2 = 35 − 28 + 2 = 9 = 8 điểm quyết định + 1; N tính cả đỉnh start và end):

1. **P1:** 1-2, 3, 5, 6, 8, 9, 11, 12, 14-15, 16, 18-20, 21, 23, 24, 26-29, 30, 31, 33 *(gốc: tạo thành công, gửi được email)*
2. **P2:** 1-2, 3, 4 *(lật 3)*
3. **P3:** 1-2, 3, 5, 6, 7 *(lật 6)*
4. **P4:** 1-2, 3, 5, 6, 8, 9, 10 *(lật 9)*
5. **P5:** 1-2, 3, 5, 6, 8, 9, 11, 12, 13 *(lật 12)*
6. **P6:** 1-2, 3, 5, 6, 8, 9, 11, 12, 14-15, 16, 17 *(lật 16)*
7. **P7:** 1-2, 3, 5, 6, 8, 9, 11, 12, 14-15, 16, 18-20, 21, 22 *(lật 21)*
8. **P8:** 1-2, 3, 5, 6, 8, 9, 11, 12, 14-15, 16, 18-20, 21, 23, 24, 26-29, 30, 32, 33 *(lật 30)*
9. **P9:** 1-2, 3, 5, 6, 8, 9, 11, 12, 14-15, 16, 18-20, 21, 23, 24, 25 *(lật 24)*

*Đường không thực thi được:* không có. Nhánh Đúng của 7 điểm quyết định đầu đều kết thúc bằng `throw`, nên CFG chỉ có đúng 9 đường đi hoàn chỉnh, trùng với 9 đường cơ sở, và đường nào cũng có dữ liệu đi qua.

| Ca kiểm thử | Đường đi | Nhánh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.5_01 | P1 | 3S, 6S, 9S, 12S, 16S, 21S, 24S, 30Đ | 8/16 |
| WB_UC1.5_02 | P2 | 3Đ | 9/16 |
| WB_UC1.5_03 | P3 | 6Đ | 10/16 |
| WB_UC1.5_04 | P4 | 9Đ | 11/16 |
| WB_UC1.5_05 | P5 | 12Đ | 12/16 |
| WB_UC1.5_06 | P6 | 16Đ | 13/16 |
| WB_UC1.5_07 | P7 | 21Đ | 14/16 |
| WB_UC1.5_10 | P9 | 24Đ | 15/16 |
| WB_UC1.5_08 | P8 | 30S | 16/16 |
| WB_UC1.5_09 | P2 (dữ liệu 2) | – (thử lại 3Đ với email khác hoa/thường) | 16/16 |

⇒ Bộ ca tối thiểu cho C2: **{WB_UC1.5_01, 02, 03, 04, 05, 06, 07, 08, 10}**, **C2 = 16/16 = 100%**. Bộ này cũng là đủ 9 đường cơ sở; WB_UC1.5_09 là dữ liệu bổ sung cho nhánh 3 Đúng.

**e) Độ đo C3 – bao phủ điều kiện con**

*CFG cho C3:* hàm không có điều kiện phức hợp nối bằng `&&` / `||`. Cả 8 điểm quyết định đều là điều kiện đơn (`!result?.user?.id` ở câu 21 là một biểu thức truy cập thuộc tính với `?.`, không phải phép logic, nên được tính là một điều kiện, giống `!!credential?.password` ở UC 1.3). Không có đỉnh nào cần tách, nên **CFG C3 trùng với CFG C2** ở mục d:

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n12["1,2"]
    n12 --> n3{3}
    n3 -->|Đ| n4[4]
    n3 -->|S| n5[5]
    n5 --> n6{6}
    n6 -->|Đ| n7[7]
    n6 -->|S| n8[8]
    n8 --> n9{9}
    n9 -->|Đ| n10[10]
    n9 -->|S| n11[11]
    n11 --> n12d{12}
    n12d -->|Đ| n13[13]
    n12d -->|S| n1415["14,15"]
    n1415 --> n16{16}
    n16 -->|Đ| n17[17]
    n16 -->|S| n1820["18-20"]
    n1820 --> n21{21}
    n21 -->|Đ| n22[22]
    n21 -->|S| n23[23]
    n23 --> n24{24}
    n24 -->|Đ| n25[25]
    n24 -->|S| n2629["26-29"]
    n2629 --> n30{30}
    n30 -->|Đ| n31[31]
    n30 -->|S| n32[32]
    n31 --> n33[33]
    n32 --> n33
    n4 --> E(((end)))
    n7 --> E
    n10 --> E
    n13 --> E
    n17 --> E
    n22 --> E
    n25 --> E
    n33 --> E
```

Danh sách cạnh: giống mục c (35 cạnh). V(G) trên CFG C3 = E − N + 2 = 35 − 28 + 2 = 9 = 8 đỉnh điều kiện + 1, bằng V(G) của CFG C2.

*Bảng điều kiện con:* mỗi điểm quyết định chỉ có một điều kiện, nên bảng điều kiện con trùng bảng điểm quyết định ở mục d (8 điều kiện × 2 = 16 giá trị).

| Ca kiểm thử | Đường đi trên CFG C3 | Giá trị điều kiện con | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.5_01 | P1 | 3=S, 6=S, 9=S, 12=S, 16=S, 21=S, 24=S, 30=Đ | 8/16 |
| WB_UC1.5_02 | P2 | 3=Đ | 9/16 |
| WB_UC1.5_03 | P3 | 3=S, 6=Đ | 10/16 |
| WB_UC1.5_04 | P4 | 3=S, 6=S, 9=Đ | 11/16 |
| WB_UC1.5_05 | P5 | 3=S, 6=S, 9=S, 12=Đ | 12/16 |
| WB_UC1.5_06 | P6 | 3=S, 6=S, 9=S, 12=S, 16=Đ | 13/16 |
| WB_UC1.5_07 | P7 | 3=S, 6=S, 9=S, 12=S, 16=S, 21=Đ | 14/16 |
| WB_UC1.5_10 | P9 | 3=S, 6=S, 9=S, 12=S, 16=S, 21=S, 24=Đ | 15/16 |
| WB_UC1.5_08 | P8 | 3=S, 6=S, 9=S, 12=S, 16=S, 21=S, 24=S, 30=S | 16/16 |

⇒ **C3 không áp dụng riêng** cho hàm này: không có điều kiện phức hợp nên yêu cầu C3 trùng hoàn toàn yêu cầu C2. Bộ ca tối thiểu giống C2: **{WB_UC1.5_01, 02, 03, 04, 05, 06, 07, 08, 10}**, **C3 = C2 = 16/16 = 100%**. Không cần thêm ca riêng cho C3.

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

Tiền đề chung: đăng nhập `admin` (ADMIN); gọi `POST /api/accounts`.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.5_01** | P1 | `email: "long.dv@tlu.edu.vn"`, `employeeId`: id hồ sơ `CB010`, `roleCode: "EMPLOYEE"`<br>Tiền đề: `CB010` chưa có tài khoản; chưa có username `cb010`; SMTP hoạt động | 200; `account.username = "cb010"`, `emailSent = true`, `message` = "Tạo tài khoản thành công. Mật khẩu tạm thời đã được gửi đến email."; ghi 1 lịch sử `CREATE` | Đúng như mong đợi | Đạt |
| **WB_UC1.5_02** | P2 | `email: "admin@test.local"` (đã có), hồ sơ chưa liên kết, `EMPLOYEE` | 400, `fields.email` = "Email đã tồn tại" | Đúng như mong đợi | Đạt |
| **WB_UC1.5_03** | P3 | `employeeId: "3f2b8c1e-9d4a-4c6b-8e7f-1a2b3c4d5e6f"` (UUID hợp lệ, không có trong CSDL), email mới | 400, `fields.employeeId` = "Hồ sơ nhân sự không tồn tại" | Đúng như mong đợi | Đạt |
| **WB_UC1.5_04** | P4 | `employeeId`: id hồ sơ đã liên kết `tccb_user`, email mới | 400, `fields.employeeId` = "Hồ sơ nhân sự đã được liên kết với tài khoản khác" | Đúng như mong đợi | Đạt |
| **WB_UC1.5_05** | P5 | `roleCode: "TCKT"`, hồ sơ chưa liên kết, email mới<br>Tiền đề: bảng `auth_roles` tạm thời không có dòng `TCKT` | 400, `fields.roleCode` = "Vai trò không hợp lệ" | Đúng như mong đợi | Đạt |
| **WB_UC1.5_06** | P6 | Hồ sơ `CB011`, email mới<br>Tiền đề: `CB011` chưa liên kết, nhưng đã có tài khoản cũ username `cb011` không liên kết hồ sơ nào | 400, `fields.employeeId` = "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác" | Đúng như mong đợi | Đạt |
| **WB_UC1.5_07** | P7 | Hồ sơ có Mã cán bộ `CB-07`, email mới<br>Tiền đề: hồ sơ `CB-07` chưa có tài khoản | better-auth từ chối username (`/^[a-zA-Z0-9_.]+$/` không nhận dấu `-`), `.catch` trả `null` ⇒ 400 "Không thể tạo tài khoản" | Đúng như mong đợi | Đạt |
| **WB_UC1.5_08** | P8 | `email: "mailfail@tlu.edu.vn"`, hồ sơ `CB012`, `roleCode: "TCCB"`<br>Tiền đề: SMTP lỗi | 200; tài khoản vẫn được tạo và liên kết `CB012`; `emailSent = false`; `message` = "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau." | Đúng như mong đợi | Đạt |
| **WB_UC1.5_09** | P2 (dữ liệu 2): 1-2, 3 (Đ), 4 *(ca bổ sung)* | `email: "Admin@Test.local"` (chỉ khác hoa/thường so với `admin@test.local`), hồ sơ `CB013` hợp lệ, `EMPLOYEE` | 400, `fields.email` = "Email đã tồn tại"; `CB013` không được liên kết tài khoản nào | Đúng như mong đợi | Đạt (lỗi đã sửa) |
| **WB_UC1.5_10** | P9 | `email: "race@tlu.edu.vn"`, hồ sơ `CB014`, `EMPLOYEE`<br>Tiền đề: stub `auth.api.signUpEmail` (`vi.spyOn`) trả về `{ token: null, user: { id: <UUID ngẫu nhiên> } }`, mô phỏng user giả của better-auth khi email bị tạo xen vào giữa câu 2 và câu 20 | 400 "Không thể tạo tài khoản"; không ghi lịch sử `CREATE` cho id giả | Đúng như mong đợi | Đạt |

**g) Độ bao phủ**

| Độ đo | CFG sử dụng | Thành phần cần phủ | Bộ ca tối thiểu | Kết quả |
| :--- | :--- | :--- | :--- | :---: |
| C1 | CFG C1 (mục c) | 33 câu lệnh | WB_UC1.5_01–08, 10 | 33/33 = **100%** |
| C2 | CFG C2 (mục d) | 8 điểm quyết định × 2 = 16 nhánh | WB_UC1.5_01–08, 10 (đủ 9 đường cơ sở) | 16/16 = **100%** |
| C3 | CFG C3 = CFG C2 (mục e) | Không có điều kiện phức hợp; 8 điều kiện đơn × 2 = 16 giá trị (trùng C2) | WB_UC1.5_01–08, 10 | 16/16 = **100%** (trùng C2) |

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.7: THAY ĐỔI TRẠNG THÁI CHO TÀI KHOẢN NGƯỜI DÙNG

*Đơn vị kiểm thử:* `apps/backend/src/modules/accounts/accounts.service.ts` – hàm `setStatus()` (dòng 325–361), kèm `getById()` (dòng 107–129)

**a) Mã nguồn và đánh số câu lệnh**

```ts
export async function setStatus(id: string, status: string, actorUserId: string) {
  if (id === actorUserId && status === "locked")                              // 1
    throw new BadRequestError("Không thể khóa tài khoản đang sử dụng");        // 2
  const [existing] = await db.select({...}).from(authUsers).innerJoin(authRoles, ...)
    .leftJoin(employees, ...).where(eq(authUsers.id, id));                    // 3
  if (!existing)                                                              // 4
    throw new NotFoundError("Không tìm thấy tài khoản");                      // 5
  if (existing.status === status) {                                           // 6
    if (status === "locked")                                                  // 7
      throw new BadRequestError("Tài khoản đã bị khóa");                      // 8
    else
      throw new BadRequestError("Tài khoản đang hoạt động");                  // 9
  }
  const oldStatus = existing.status;                                          // 10
  await db.update(authUsers).set({ status, updatedAt: new Date() }).where(eq(authUsers.id, id)); // 11
  if (status === "locked")                                                    // 12
    await db.delete(session).where(eq(session.userId, id));                   // 13
  await withAuditLog(db, actorUserId, status === "locked" ? "LOCK" : "UNLOCK",
                     "auth_user", id, { status: oldStatus }, { status });     // 14
  return getById(id);                                                         // 15
}
```

*Ghi chú:* `status` ∈ {`"active"`, `"locked"`}. Toán tử `?:` ở câu 14 dùng cùng điều kiện với đỉnh 12 nên không tách.

**b) Phân tích mã nguồn và lựa chọn phương pháp**

| Đặc điểm trong mã nguồn | Vị trí | Phương pháp / độ đo áp dụng |
| :--- | :--- | :--- |
| 15 câu lệnh, có bốn lệnh `throw` và một lệnh `return` | Câu 1–15 | **C1**: mỗi câu lệnh chạy ít nhất một lần |
| Năm điểm quyết định `if`, mỗi điểm có nhánh Đúng và nhánh Sai | Câu 1, 4, 6, 7, 12 | **C2**: phủ cả hai nhánh của mỗi điểm; thêm **đường cơ sở** vì V(G) = 6 |
| Điều kiện phức hợp nối bằng `&&` | Câu 1 (2 điều kiện con) | **C3**: vẽ CFG riêng, tách mỗi điều kiện con thành một đỉnh theo đánh giá tắt |
| Toán tử `?:` ở câu 14 dùng lại điều kiện `status === "locked"` của đỉnh 12; câu 7–9 trong mã gốc là `?:` trong `throw`, viết lại thành `if/else` | Câu 7, 14 | Câu 7 là một điểm quyết định; câu 14 không tách thêm (giá trị `LOCK`/`UNLOCK` được kiểm qua lịch sử ở WB_UC1.7_01, 06) |
| Câu 15 gọi lại `getById(id)`; nhánh 404 bên trong không thể xảy ra ngay sau khi vừa cập nhật chính bản ghi đó | Câu 15 | Lược bỏ theo quy ước kiểm tra phòng vệ; câu 15 tính là một câu lệnh |
| Không có vòng lặp | – | Không cần kiểm thử vòng lặp |

**c) Độ đo C1 – bao phủ câu lệnh**

*CFG cho C1:* mỗi đỉnh là một câu lệnh hoặc khối câu lệnh tuần tự (`10,11`, `14,15`); điều kiện phức hợp ở câu 1 giữ nguyên là **một** đỉnh. Thành phần cần phủ là **15 câu lệnh**.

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
    n6 -->|Đ| n7{7}
    n6 -->|S| n1011["10,11"]
    n7 -->|Đ| n8[8]
    n7 -->|S| n9[9]
    n1011 --> n12{12}
    n12 -->|Đ| n13[13]
    n12 -->|S| n1415["14,15"]
    n13 --> n1415
    n2 --> E(((end)))
    n5 --> E
    n8 --> E
    n9 --> E
    n1415 --> E
```

Danh sách cạnh: `start→1, 1→2 (Đ), 1→3 (S), 2→end, 3→4, 4→5 (Đ), 4→6 (S), 5→end, 6→7 (Đ), 6→10,11 (S), 7→8 (Đ), 7→9 (S), 8→end, 9→end, 10,11→12, 12→13 (Đ), 12→14,15 (S), 13→14,15, 14,15→end`.

*Chọn đường đi:* bắt đầu bằng đường dài nhất (P1, có đi qua câu 13), sau đó chỉ thêm đường đi qua câu lệnh **chưa được phủ**. Hàm có 5 câu kết thúc khác nhau (2, 5, 8, 9, 15), mỗi đường chỉ đi tới một câu, nên không thể dùng ít hơn 5 ca.

| Ca kiểm thử | Đường đi | Câu lệnh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.7_01 | P1: 1, 3, 4, 6, 10-11, 12, 13, 14-15 | 1, 3, 4, 6, 10, 11, 12, 13, 14, 15 | 10/15 |
| WB_UC1.7_02 | P2: 1, 2 | 2 | 11/15 |
| WB_UC1.7_03 | P3: 1, 3, 4, 5 | 5 | 12/15 |
| WB_UC1.7_04 | P4: 1, 3, 4, 6, 7, 8 | 7, 8 | 14/15 |
| WB_UC1.7_05 | P5: 1, 3, 4, 6, 7, 9 | 9 | 15/15 |

⇒ Bộ ca tối thiểu cho C1: **{WB_UC1.7_01, 02, 03, 04, 05}**, **C1 = 15/15 = 100%**. WB_UC1.7_06 (mở khóa) không thêm câu lệnh nào vì đỉnh 12 Sai chỉ bỏ qua câu 13.

**d) Độ đo C2 – bao phủ điểm quyết định**

*CFG cho C2:* cùng cấu trúc với CFG cho C1 (điều kiện phức hợp ở câu 1 vẫn là một đỉnh), nhưng thành phần cần phủ là **10 nhánh** Đ/S của 5 điểm quyết định, nên mọi cạnh ra từ đỉnh quyết định đều ghi điều kiện.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: tự khóa mình"| n2[2]
    n1 -->|"S: không tự khóa"| n3[3]
    n3 --> n4{4}
    n4 -->|"Đ: không có TK"| n5[5]
    n4 -->|"S: có TK"| n6{6}
    n6 -->|"Đ: trùng trạng thái"| n7{7}
    n6 -->|"S: khác trạng thái"| n1011["10,11"]
    n7 -->|"Đ: locked"| n8[8]
    n7 -->|"S: active"| n9[9]
    n1011 --> n12{12}
    n12 -->|"Đ: khóa"| n13[13]
    n12 -->|"S: mở khóa"| n1415["14,15"]
    n13 --> n1415
    n2 -->|"400 TK đang sử dụng"| E(((end)))
    n5 -->|"404"| E
    n8 -->|"400 Đã bị khóa"| E
    n9 -->|"400 Đang hoạt động"| E
    n1415 --> E
```

*Bảng điểm quyết định:*

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 1 | `id === actorUserId && status === "locked"` | WB_UC1.7_02 | WB_UC1.7_01 |
| 4 | `!existing` | WB_UC1.7_03 | WB_UC1.7_01 |
| 6 | `existing.status === status` | WB_UC1.7_04 | WB_UC1.7_01 |
| 7 | `status === "locked"` | WB_UC1.7_04 | WB_UC1.7_05 |
| 12 | `status === "locked"` | WB_UC1.7_01 | WB_UC1.7_06 |

*Tập đường cơ sở* (V(G) = E − N + 2 = 19 − 15 + 2 = 6 = 5 điểm quyết định + 1; N tính cả đỉnh start và end):

1. **P1:** 1, 3, 4, 6, 10-11, 12, 13, 14-15 *(gốc: khóa tài khoản đang hoạt động)*
2. **P2:** 1, 2 *(lật 1)*
3. **P3:** 1, 3, 4, 5 *(lật 4)*
4. **P4:** 1, 3, 4, 6, 7, 8 *(lật 6, 7 Đ)*
5. **P5:** 1, 3, 4, 6, 7, 9 *(lật 7)*
6. **P6:** 1, 3, 4, 6, 10-11, 12, 14-15 *(lật 12)*

*Đường không thực thi được:* không có. CFG không có vòng lặp và chỉ có đúng 6 đường đi hoàn chỉnh, trùng với 6 đường cơ sở. Đỉnh 7 và đỉnh 12 cùng điều kiện `status === "locked"` nhưng nằm trên hai nhánh khác nhau của đỉnh 6, nên không có đường nào bị mâu thuẫn.

| Ca kiểm thử | Đường đi | Nhánh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.7_01 | P1 | 1S, 4S, 6S, 12Đ | 4/10 |
| WB_UC1.7_02 | P2 | 1Đ | 5/10 |
| WB_UC1.7_03 | P3 | 4Đ | 6/10 |
| WB_UC1.7_04 | P4 | 6Đ, 7Đ | 8/10 |
| WB_UC1.7_05 | P5 | 7S | 9/10 |
| WB_UC1.7_06 | P6 | 12S | 10/10 |

⇒ Bộ ca tối thiểu cho C2: **{WB_UC1.7_01, 02, 03, 04, 05, 06}**, **C2 = 10/10 = 100%**; bộ này cũng đủ 6 đường cơ sở. Mỗi nhánh 1Đ, 4Đ, 7Đ, 7S, 12Đ, 12S chỉ có trên một đường hoàn chỉnh riêng, nên không thể dùng ít hơn 6 ca.

**e) Độ đo C3 – bao phủ điều kiện con**

*CFG cho C3:* tách điều kiện phức hợp ở câu 1 thành các đỉnh điều kiện con, nối theo đánh giá tắt của `&&` (điều kiện con Sai thì nhảy thẳng sang nhánh Sai là câu 3, không đánh giá điều kiện con sau).

- Câu 1 → **1a** `A: id === actorUserId`, **1b** `B: status === "locked"`. Cả hai Đúng ⇒ câu 2; một điều kiện con Sai ⇒ câu 3.
- Các câu 4, 6, 7, 12 là điều kiện đơn, giữ nguyên.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1a{"1a: A"}
    n1a -->|Đ| n1b{"1b: B"}
    n1a -->|S| n3[3]
    n1b -->|Đ| n2[2]
    n1b -->|S| n3
    n3 --> n4{4}
    n4 -->|Đ| n5[5]
    n4 -->|S| n6{6}
    n6 -->|Đ| n7{7}
    n6 -->|S| n1011["10,11"]
    n7 -->|Đ| n8[8]
    n7 -->|S| n9[9]
    n1011 --> n12{12}
    n12 -->|Đ| n13[13]
    n12 -->|S| n1415["14,15"]
    n13 --> n1415
    n2 --> E(((end)))
    n5 --> E
    n8 --> E
    n9 --> E
    n1415 --> E
```

Danh sách cạnh: `start→1a, 1a→1b (Đ), 1a→3 (S), 1b→2 (Đ), 1b→3 (S), 2→end, 3→4, 4→5 (Đ), 4→6 (S), 5→end, 6→7 (Đ), 6→10,11 (S), 7→8 (Đ), 7→9 (S), 8→end, 9→end, 10,11→12, 12→13 (Đ), 12→14,15 (S), 13→14,15, 14,15→end`.
V(G) trên CFG C3 = E − N + 2 = 21 − 16 + 2 = 7 = 6 đỉnh điều kiện + 1.

*Bảng điều kiện con* (chỉ tính điều kiện con được đánh giá thật):

| Điểm quyết định | Điều kiện con | Đúng | Sai |
|---|---|---|---|
| 1 | 1a – A: `id === actorUserId` | WB_UC1.7_02 | WB_UC1.7_01 |
| 1 | 1b – B: `status === "locked"` | WB_UC1.7_02 | WB_UC1.7_07 |

| Ca kiểm thử | Đường đi trên CFG C3 | Giá trị điều kiện con | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.7_01 | 1a, 3, 4, 6, 10-11, 12, 13, 14-15 | A=S (B không được đánh giá) | 1/4 |
| WB_UC1.7_02 | 1a, 1b, 2 | A=Đ, B=Đ | 3/4 |
| WB_UC1.7_07 | 1a, 1b, 3, 4, 6, 7, 9 | A=Đ, B=S | 4/4 |

⇒ Bộ ca tối thiểu cho C3: **{WB_UC1.7_01, 02, 07}**, **C3 = 4/4 = 100%**. WB_UC1.7_07 chỉ cần cho C3: mọi ca C1/C2 khác đều thao tác trên tài khoản khác `admin` (A Sai) nên B chưa từng được đánh giá là Sai. Không thể dùng ít hơn 3 ca vì A=S, (A=Đ, B=Đ) và (A=Đ, B=S) không cùng xảy ra trong một lần chạy.

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

Tiền đề chung: đăng nhập `admin` (ADMIN); gọi `PATCH /api/accounts/:id/status`; tài khoản thử `cb005` (mật khẩu `Khoa@2026`).

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.7_01** | P1 | `id` = id `cb005`, `status: "locked"`<br>Tiền đề: `cb005` đang `active` và có 1 phiên đăng nhập | 200, `data.status = "locked"`; mọi phiên của `cb005` bị xóa; ghi lịch sử `LOCK`; đăng nhập lại báo "Tài khoản của bạn đã bị khóa. Vui lòng liên hệ Quản trị viên" | Đúng như mong đợi | Đạt |
| **WB_UC1.7_02** | P2 | `id` = id của chính `admin`, `status: "locked"` | 400 "Không thể khóa tài khoản đang sử dụng"; trạng thái vẫn `active` | Đúng như mong đợi | Đạt |
| **WB_UC1.7_03** | P3 | `id: "00000000-0000-0000-0000-000000000000"`, `status: "locked"` | 404 "Không tìm thấy tài khoản" | Đúng như mong đợi | Đạt |
| **WB_UC1.7_04** | P4 | `id` = id `cb005`, `status: "locked"`<br>Tiền đề: `cb005` đã `locked` | 400 "Tài khoản đã bị khóa" | Đúng như mong đợi | Đạt |
| **WB_UC1.7_05** | P5 | `id` = id `cb005`, `status: "active"`<br>Tiền đề: `cb005` đang `active` | 400 "Tài khoản đang hoạt động" | Đúng như mong đợi | Đạt |
| **WB_UC1.7_06** | P6 | `id` = id `cb005`, `status: "active"`<br>Tiền đề: `cb005` đang `locked` | 200, `data.status = "active"`; không xóa phiên; ghi lịch sử `UNLOCK`; đăng nhập lại được | Đúng như mong đợi | Đạt |
| **WB_UC1.7_07** | C3: 1a, 1b, 3, 4, 6, 7, 9 | `id` = id của chính `admin`, `status: "active"` | Đỉnh 1 Sai (B Sai) ⇒ 400 "Tài khoản đang hoạt động" | Đúng như mong đợi | Đạt |

**g) Độ bao phủ**

| Độ đo | CFG sử dụng | Thành phần cần phủ | Bộ ca tối thiểu | Kết quả |
| :--- | :--- | :--- | :--- | :---: |
| C1 | CFG C1 (mục c) | 15 câu lệnh | WB_UC1.7_01, 02, 03, 04, 05 | 15/15 = **100%** |
| C2 | CFG C2 (mục d) | 5 điểm quyết định × 2 = 10 nhánh | WB_UC1.7_01, 02, 03, 04, 05, 06 (đủ 6 đường cơ sở) | 10/10 = **100%** |
| C3 | CFG C3 (mục e) | 2 điều kiện con × 2 = 4 giá trị | WB_UC1.7_01, 02, 07 | 4/4 = **100%** |

---

**Tổng hợp kiểm thử hộp trắng – Nguyễn Hồng Phúc (2351170611)**

| Use Case | Hàm | Số ca | C1 | C2 |
|---|---|---|---|---|
| 1.3 Đổi mật khẩu | `validateChangePassword()` | 7 | 14/14 = 100% | 6/6 = 100% (C3 10/10) |
| 1.5 Thêm mới tài khoản người dùng | `create()` | 10 | 33/33 = 100% | 16/16 = 100% (C3 trùng C2) |
| 1.7 Thay đổi trạng thái cho tài khoản người dùng | `setStatus()` (+ `getById`) | 7 | 15/15 = 100% | 10/10 = 100% (C3 4/4) |
| **Tổng** | | **24** | | |

*Kết quả thực thi* (vitest, 09/10/2026): **24/24 ca đạt**.
