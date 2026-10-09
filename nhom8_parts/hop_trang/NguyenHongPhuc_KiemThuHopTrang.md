**Nguyễn Hồng Phúc – 2351170611**

**Phân hệ: Xác thực, Phân quyền & Cấu hình Lương**

**Kiểm thử hộp trắng (White-box testing)**

*Phương pháp:* Kiểm thử dòng điều khiển trên hàm xử lý phía backend (Express + Drizzle) của từng use case. Với mỗi hàm: đánh số câu lệnh, vẽ đồ thị dòng điều khiển (CFG), tính độ phức tạp cyclomatic V(G), chọn tập đường cơ sở, rồi thiết kế dữ liệu để đạt độ đo **C1** (bao phủ câu lệnh) và **C2** (bao phủ nhánh); **C3** (bao phủ điều kiện con) chỉ làm ở những điểm quyết định có điều kiện phức hợp thật sự.
*Quy ước đánh số:* mỗi lệnh truy vấn CSDL hoặc `await` là 1 câu lệnh; kiểm tra Zod schema (`safeParse` + `if (!parsed.success)`) là 1 điểm quyết định. Kiểm tra Zod do middleware `validate()` của route thực hiện nằm ngoài đơn vị kiểm thử (đã kiểm ở phần hộp đen). Toán tử `?:` chọn **thông báo trả về cho người dùng** được tách thành điểm quyết định; còn `?.`, `??` chỉ lấy giá trị mặc định thì gộp vào câu lệnh. Hàm phụ có quyết định ảnh hưởng đến kết quả (`resolveLoginUsername`, `isUserLocked`, `getById`) được viết thẳng vào hàm chính. Các kiểm tra phòng vệ ngay sau `INSERT/UPDATE … returning()` (và các lần đọc lại bản ghi vừa ghi) không thể xảy ra nên được lược bỏ khỏi CFG, có ghi chú ở từng chỗ.
*Đếm V(G):* không tính đỉnh start (cùng cạnh start→1), có tính một đỉnh kết thúc ◉ duy nhất; mọi `throw`/`return` đều nối về ◉. V(G) và đường cơ sở là *nội dung ngoài slide* (theo Spillner-ch04, Graham-ch03, Pezze-ch12).

---

**1.1. Use Case: Đăng nhập**

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.1: ĐĂNG NHẬP

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*

*Đơn vị kiểm thử:* `apps/backend/src/modules/auth/auth.routes.ts` – handler `authRouter.post("/login")` (dòng 42–73), kèm hai hàm phụ trong `auth/auth.service.ts`: `resolveLoginUsername()` (dòng 66–81) và `isUserLocked()` (dòng 50–59)

**a) Mã nguồn và đánh số câu lệnh**

```ts
authRouter.post("/login", async (req, res) => {
  const parsed = loginSchema.safeParse(req.body ?? {});                       // 1
  if (!parsed.success)                                                        // 2
    throw new BadRequestError(LOGIN_REQUIRED_MESSAGE);                        // 3

  // const username = await resolveLoginUsername(parsed.data.username);  — viết thẳng vào (service 66–81)
  const [byUsername] = await db.select({ id: authUsers.id }).from(authUsers)
    .where(eq(authUsers.username, input.toLowerCase())).limit(1);             // 4
  if (byUsername)                                                             // 5
    username = input;                         /* return input; */             // 6
  else {
    const [byStaffCode] = await db.select({ username: authUsers.username }).from(authUsers)
      .innerJoin(employees, ...).where(sql`lower(staff_code) = ${input.toLowerCase()}`).limit(1); // 7
    username = byStaffCode?.username ?? input;                                // 8
  }

  const signInRes = await signIn(username, parsed.data.password);             // 9
  if (!signInRes.ok)                                                          // 10
    throw new UnauthorizedError(LOGIN_INVALID_MESSAGE);                       // 11

  const cookieHeader = signInRes.headers.getSetCookie().map(...).join("; ");  // 12
  const sessionResult = await getSessionFromHeaders(new Headers({ cookie: cookieHeader })); // 13
  // if (!sessionResult) throw new AppError(500, "Không thể tạo phiên đăng nhập");  ← phòng vệ, lược bỏ

  // if (await isUserLocked(user.id, user.status)) — viết thẳng vào (service 50–59)
  if (sessionResult.user.status === "locked") {                               // 14
    await db.delete(sessionTable).where(eq(sessionTable.userId, userId));     // 15
    throw new ForbiddenError(LOGIN_LOCKED_MESSAGE);                           // 16
  }

  await updateLastLogin(sessionResult.user.username ?? username);             // 17
  const data: SessionInfo = { user: await buildAuthUser(sessionResult.user),
                              session: { expiresAt: sessionResult.session.expiresAt } }; // 18
  copySetCookies(signInRes, res);                                             // 19
  res.json({ data });                                                         // 20
});
```

*Thông báo:* `LOGIN_REQUIRED_MESSAGE` = "Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu"; `LOGIN_INVALID_MESSAGE` = "Tên đăng nhập hoặc mật khẩu không đúng"; `LOGIN_LOCKED_MESSAGE` = "Tài khoản của bạn đã bị khóa. Vui lòng liên hệ Quản trị viên" (`packages/shared/src/validators/auth.ts`, dòng 4–6). `input` là `parsed.data.username` đã được `trim()`.
*Lược bỏ dòng 57:* better-auth vừa INSERT phiên trong `signIn` (câu 9) và cookie đọc lại chính phiên đó, nên `getSession` luôn có kết quả; nhánh lỗi 500 không tạo được bằng dữ liệu vào.

**b) Đồ thị dòng điều khiển (CFG)**

```mermaid
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: thiếu trường"| n3[3]
    n2 -->|S| n4[4]
    n4 --> n5{5}
    n5 -->|"Đ: có username"| n6[6]
    n5 -->|S| n78["7,8"]
    n6 --> n9[9]
    n78 --> n9
    n9 --> n10{10}
    n10 -->|"Đ: sai thông tin"| n11[11]
    n10 -->|S| n1213["12,13"]
    n1213 --> n14{14}
    n14 -->|"Đ: bị khóa"| n1516["15,16"]
    n14 -->|S| n1720["17-20"]
    n3 -->|"400 LOGIN_REQUIRED"| E(((end)))
    n11 -->|"401 LOGIN_INVALID"| E
    n1516 -->|"403 LOGIN_LOCKED"| E
    n1720 --> E
```

Danh sách cạnh: `start→1, 1→2, 2→3 (Đ), 2→4 (S), 3→end, 4→5, 5→6 (Đ), 5→7,8 (S), 6→9, 7,8→9, 9→10, 10→11 (Đ), 10→12,13 (S), 11→end, 12,13→14, 14→15,16 (Đ), 14→17-20 (S), 15,16→end, 17-20→end`.

**c) Độ phức tạp cyclomatic V(G)** *(nội dung ngoài slide)*

- N = 14 đỉnh (`1, 2, 3, 4, 5, 6, 7-8, 9, 10, 11, 12-13, 14, 15-16, 17-20`) + end = **15**; E = **18** (danh sách cạnh trên, bỏ `start→1`).
- Cách 1: `V(G) = E − N + 2 = 18 − 15 + 2 = 5`.
- Cách 2: điểm quyết định {2, 5, 10, 14} = 4 ⇒ `V(G) = P + 1 = 4 + 1 = 5` ✓.

**d) Tập đường cơ sở**

Đường gốc là P1 (đăng nhập thành công bằng username), các đường sau lật lần lượt từng quyết định:

1. **P1:** 1, 2, 4, 5, 6, 9, 10, 12-13, 14, 17-20 *(gốc: 2 S, 5 Đ, 10 S, 14 S)*
2. **P2:** 1, 2, 3 *(lật 2)*
3. **P3:** 1, 2, 4, 5, 7-8, 9, 10, 12-13, 14, 17-20 *(lật 5)*
4. **P4:** 1, 2, 4, 5, 6, 9, 10, 11 *(lật 10)*
5. **P5:** 1, 2, 4, 5, 6, 9, 10, 12-13, 14, 15-16 *(lật 14)*

**e) Bảng điểm quyết định (C2)**

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 2 | `!parsed.success` (thiếu Tên đăng nhập hoặc Mật khẩu) | WB_UC1.1_02 | WB_UC1.1_01 |
| 5 | `byUsername` (đã có tài khoản với username = input) | WB_UC1.1_01 | WB_UC1.1_03 |
| 10 | `!signInRes.ok` (sai thông tin đăng nhập) | WB_UC1.1_04 | WB_UC1.1_01 |
| 14 | `user.status === "locked"` | WB_UC1.1_05 | WB_UC1.1_01 |

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.1_01** | P1 | `{ username: "tccb_user", password: "tccb1234" }`<br>Tiền đề: tài khoản seed `tccb_user` đang hoạt động | 200; `data.user.role = "TCCB"`; có cookie phiên; `lastLoginAt` được cập nhật | 200; `data.user.role = "TCCB"`; có Set-Cookie phiên; `lastLoginAt` được cập nhật | `auth.test.ts – TC_UC1.1_01` ("each role logs in…") và "POST /auth/login updates lastLoginAt". Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.1_02** | P2 | `{ username: "", password: "admin123" }` | 400 "Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu"; không có cookie | 400 "Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu"; không có Set-Cookie | `auth.test.ts – TC_UC1.1_02` (thêm `"   "` và `{}`). Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.1_03** | P3 | `{ username: "CB002", password: "tccb1234" }`<br>Tiền đề: `CB002` là Mã cán bộ của hồ sơ liên kết với `tccb_user`; không có tài khoản nào có username `cb002` | Câu 7–8 đổi `CB002` thành `tccb_user` ⇒ 200, `data.user.role = "TCCB"` | 200; `data.user.role = "TCCB"`, `data.user.username = "tccb_user"` | Không có trong `auth.test.ts`: test "username is the staff code" trong `TC_UC1.1_01` đi theo P1, vì tài khoản tạo qua UC 1.5 đã có username = Mã cán bộ (5 Đ). Test tự động `phuc.whitebox.test.ts` tạm liên kết `tccb_user` với hồ sơ `CB002` rồi khôi phục. **Đạt** |
| **WB_UC1.1_04** | P4 | `{ username: "admin", password: "wrongpassword" }` | 401 "Tên đăng nhập hoặc mật khẩu không đúng" | 401 "Tên đăng nhập hoặc mật khẩu không đúng" | `auth.test.ts – TC_UC1.1_03`. Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.1_05** | P5 | `{ username: "CB005", password: "Khoa@2026" }`<br>Tiền đề: tài khoản `cb005` có trạng thái `locked`, mật khẩu đúng | 403 "Tài khoản của bạn đã bị khóa. Vui lòng liên hệ Quản trị viên"; mọi phiên của `cb005` bị xóa; không có cookie phiên | 403 "Tài khoản của bạn đã bị khóa. Vui lòng liên hệ Quản trị viên"; số phiên của `cb005` = 0; không có Set-Cookie | `auth.test.ts – TC_UC1.1_04`. Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.1_06** | 1, 2, 4, 5, 7-8, 9, 10, 11 *(ca bổ sung)* | `{ username: "CB999", password: "Admin@2026" }`<br>Tiền đề: không có username/Mã cán bộ `CB999` | Câu 8 giữ nguyên `CB999` (`?? input`) ⇒ 401 "Tên đăng nhập hoặc mật khẩu không đúng" | 401 "Tên đăng nhập hoặc mật khẩu không đúng" | `auth.test.ts – TC_UC1.1_03` (`CB999_unknown`). Phủ nhánh `?? input` của câu 8. Đường 5 S → 10 S với Mã cán bộ không tồn tại **không thực thi được** (không có tài khoản thì không đăng nhập được). Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.1_07** | P4 *(ca bổ sung)* | `{ username: "CB005", password: "Sai@2026" }`<br>Tiền đề: `cb005` bị khóa | 401 "Tên đăng nhập hoặc mật khẩu không đúng" (không báo bị khóa) | 401 "Tên đăng nhập hoặc mật khẩu không đúng" | `auth.test.ts – TC_UC1.1_03` (locked + wrong password). Thứ tự kiểm tra: mật khẩu (10) trước trạng thái (14), đúng với đặc tả. Test tự động: `phuc.whitebox.test.ts`. **Đạt** |

**g) Độ bao phủ**

- C1: WB_UC1.1_01…05 đi qua 20/20 câu lệnh ⇒ **C1 = 20/20 = 100%**.
- C2: 4 điểm quyết định × 2 nhánh = 8 nhánh, cả 8 đều được phủ (bảng e) ⇒ **C2 = 8/8 = 100%**.
- *Nhận xét:* 5 ca cơ sở là đủ, ca 06–07 bổ sung theo kinh nghiệm. Bộ test tự động hiện có đã phủ đủ **C1 = 20/20** và **C2 = 8/8**: nhánh 5 S được đi qua nhờ `CB999_unknown` trong `TC_UC1.1_03` (WB_UC1.1_06). Tuy vậy câu 8 mới chỉ chạy với `byStaffCode` rỗng (lấy `?? input`); trường hợp ánh xạ Mã cán bộ sang username khác (WB_UC1.1_03) không có trong `auth.test.ts`; `phuc.whitebox.test.ts` tự động hóa cả 7 ca. Hàm không có vòng lặp do người viết; `.map()` ở câu 12 là lời gọi thư viện, không làm kiểm thử vòng lặp.
- *Kết quả thực thi:* 7/7 ca đạt (vitest, ngày 09/10/2026).

---

**1.3. Use Case: Đổi mật khẩu**

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.3: ĐỔI MẬT KHẨU

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*

*Đơn vị kiểm thử:* `apps/backend/src/modules/auth/auth.service.ts` – hàm `validateChangePassword()` (dòng 88–126); được gọi bởi `POST /auth/change-password` và `POST /auth/change-password/validate` (`auth.routes.ts`, dòng 90–111)

**a) Mã nguồn và đánh số câu lệnh**

```ts
export async function validateChangePassword(userId: string, body: unknown) {
  const currentPassword =
    typeof body === "object" && body !== null && "currentPassword" in body
      ? body.currentPassword : undefined;                                     // 1
  // Dòng 97–104 là toán tử ?: có một nhánh chứa truy vấn CSDL ⇒ viết lại tương đương bằng if/else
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

*Luật trong `changePasswordSchema`* (`packages/shared/src/validators/auth.ts`, dòng 24–52): `newPassword` dài 8–20 ký tự và khớp `` /[!-/:-@[-`{-~]/ `` (ít nhất 1 dấu câu/ký hiệu ASCII in được) → nếu sai báo "Mật khẩu mới phải dài 8–20 ký tự và chứa ít nhất 1 ký tự đặc biệt"; sau đó `superRefine` kiểm `newPassword !== confirmPassword` → "Mật khẩu xác nhận không khớp" (trường `confirmPassword`), rồi `newPassword === currentPassword` → "Mật khẩu mới không được trùng với mật khẩu hiện tại" (trường `newPassword`). Theo quy ước, cả schema là **một** điểm quyết định (9); câu 13 trả về lỗi đầu tiên (`issues[0]`). Các luật bên trong được phủ thêm bằng dữ liệu ở bảng f.
*Thông báo câu 7:* `CURRENT_PASSWORD_WRONG_MESSAGE` = "Mật khẩu hiện tại không đúng". Mọi lỗi đều là HTTP 400 với thân `{ type: "field", error, fields }`.

**b) Đồ thị dòng điều khiển (CFG)**

```mermaid
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|Đ| n3[3]
    n2 -->|S| n4[4]
    n3 --> n5[5]
    n4 --> n5
    n5 --> n6{6}
    n6 -->|"Đ: !currentOk"| n7[7]
    n6 -->|S| n8[8]
    n8 --> n9{9}
    n9 -->|"Đ: schema lỗi"| n1013["10-13"]
    n9 -->|S| n14[14]
    n7 -->|"400 MK hiện tại sai"| E(((end)))
    n1013 -->|"400 lỗi luật MK"| E
    n14 --> E
```

Danh sách cạnh: `start→1, 1→2, 2→3 (Đ), 2→4 (S), 3→5, 4→5, 5→6, 6→7 (Đ), 6→8 (S), 7→end, 8→9, 9→10-13 (Đ), 9→14 (S), 10-13→end, 14→end`.

**c) Độ phức tạp cyclomatic V(G)** *(nội dung ngoài slide)*

- N = 11 đỉnh (`1, 2, 3, 4, 5, 6, 7, 8, 9, 10-13, 14`) + end = **12**; E = **14**.
- Cách 1: `V(G) = 14 − 12 + 2 = 4`.
- Cách 2: điểm quyết định {2, 6, 9} = 3 ⇒ `V(G) = 3 + 1 = 4` ✓.
- Nếu tính theo điều kiện con (đỉnh 2 có 2, câu 5/đỉnh 6 có 3) thì được `5 + 1 = 6`: đó là V(G) của CFG cho C3, không phải của đồ thị trên.

**d) Tập đường cơ sở**

1. **P1:** 1, 2, 3, 5, 6, 8, 9, 14 *(gốc: đổi hợp lệ)*
2. **P2:** 1, 2, 4, 5, 6, 7 *(lật 2; khi đó 6 bắt buộc Đ)*
3. **P3:** 1, 2, 3, 5, 6, 7 *(lật 6)*
4. **P4:** 1, 2, 3, 5, 6, 8, 9, 10-13 *(lật 9)*

*Đường không thực thi được:* 1, 2, 4, 5, 6 (S)… Khi 2 Sai thì `credential` là `undefined` nên `currentOk` luôn Sai, câu 6 bắt buộc đi nhánh Đúng.

**e) Bảng điểm quyết định (C2) và điều kiện con (C3)**

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 2 | `typeof currentPassword === "string" && currentPassword` | WB_UC1.3_01 | WB_UC1.3_02 |
| 6 | `!currentOk` | WB_UC1.3_02 | WB_UC1.3_01 |
| 9 | `!parsed.success` | WB_UC1.3_04 | WB_UC1.3_01 |

C3 (chỉ tính điều kiện con được đánh giá thật, theo đánh giá tắt):

| Điểm quyết định | Điều kiện con | Đúng | Sai |
|---|---|---|---|
| 2 | X: `typeof currentPassword === "string"` | WB_UC1.3_01 | WB_UC1.3_07 |
| 2 | Y: `currentPassword` khác rỗng | WB_UC1.3_01 | WB_UC1.3_02 |
| 6 (câu 5) | A: `typeof currentPassword === "string"` | WB_UC1.3_01 | WB_UC1.3_07 |
| 6 (câu 5) | B: `!!credential?.password` | WB_UC1.3_01 | WB_UC1.3_02 |
| 6 (câu 5) | C: `verifyPassword(...)` | WB_UC1.3_01 | WB_UC1.3_03 |

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

Tiền đề chung: đăng nhập bằng tài khoản `cb004` (hồ sơ `CB004`), mật khẩu hiện tại `Canbo@2026`. Test tự động tạo tài khoản này trong `beforeAll` và đặt lại mật khẩu sau ca 01.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.3_01** | P1 | `currentPassword: "Canbo@2026"`<br>`newPassword: "Abc@1234567890"`<br>`confirmPassword: "Abc@1234567890"` | Hàm trả về dữ liệu đã kiểm; `POST /auth/change-password` → 200 "Đổi mật khẩu thành công", ghi lịch sử `CHANGE_PASSWORD`; `/validate` → 200 `{ data: { valid: true } }` | `/validate` → 200 `{ data: { valid: true } }`; `/change-password` → 200 "Đổi mật khẩu thành công"; 1 lịch sử `CHANGE_PASSWORD` | `auth.test.ts – TC_UC1.3_01` (14, 8, 20 ký tự) và "validate endpoint checks without changing the password". Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.3_02** | P2 | `currentPassword: ""`, new/confirm `"Abc@1234567890"` | 400, `fields.currentPassword` = "Mật khẩu hiện tại không đúng" | 400, `fields.currentPassword` = "Mật khẩu hiện tại không đúng" | `auth.test.ts – TC_UC1.3_02` (giá trị `""`). Câu 4 chạy, B Sai. Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.3_03** | P3 | `currentPassword: "Canbo@2025"` (sai), new/confirm `"Abc@1234567890"` | 400 "Mật khẩu hiện tại không đúng" | 400 "Mật khẩu hiện tại không đúng" (`fields.currentPassword`) | `auth.test.ts – TC_UC1.3_02`. Sai mật khẩu hiện tại được báo trước mọi lỗi khác (kể cả khi new = `"short"`). Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.3_04** | P4 | `currentPassword: "Canbo@2026"`, `newPassword: "Abc@123"` (7 ký tự), `confirmPassword: "Abc@123"`<br>Dữ liệu 2: new/confirm `"Matkhau mới1"` | 400, `fields.newPassword` = "Mật khẩu mới phải dài 8–20 ký tự và chứa ít nhất 1 ký tự đặc biệt" | 400, `fields.newPassword` = "Mật khẩu mới phải dài 8–20 ký tự và chứa ít nhất 1 ký tự đặc biệt" (cả `"Abc@123"` và `"Matkhau mới1"`) | `auth.test.ts – TC_UC1.3_03` (thêm 21 ký tự và `Abcd12345`). **Đã sửa:** regex cũ `/[^A-Za-z0-9]/` coi dấu cách hoặc chữ có dấu (`"Matkhau mới1"`) là "ký tự đặc biệt", rộng hơn ý đặc tả; nay chỉ nhận dấu câu/ký hiệu ASCII (`` /[!-/:-@[-`{-~]/ ``), nên `"Matkhau mới1"` cũng bị từ chối với cùng thông báo. Ca này nay kiểm cả hai dữ liệu và mong đợi hành vi đúng. Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.3_05** | P4 (dữ liệu 2) | `currentPassword: "Canbo@2026"`, `newPassword: "Abc@1234567890"`, `confirmPassword: "Abc@1234567891"` | 400, `fields.confirmPassword` = "Mật khẩu xác nhận không khớp" | 400, `fields.confirmPassword` = "Mật khẩu xác nhận không khớp" | `auth.test.ts – TC_UC1.3_04`. Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.3_06** | P4 (dữ liệu 3) | `currentPassword`, `newPassword`, `confirmPassword` đều = `"Canbo@2026"` | 400, `fields.newPassword` = "Mật khẩu mới không được trùng với mật khẩu hiện tại"; không ghi lịch sử | 400, `fields.newPassword` = "Mật khẩu mới không được trùng với mật khẩu hiện tại"; số lịch sử `CHANGE_PASSWORD` không đổi | `auth.test.ts – TC_UC1.3_05`. Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.3_07** | P2 (dữ liệu C3) | Body không có trường `currentPassword`: `{ newPassword: "Abc@1234567890", confirmPassword: "Abc@1234567890" }` | 400 "Mật khẩu hiện tại không đúng" | 400 "Mật khẩu hiện tại không đúng" | Không có trong `auth.test.ts`. Cần để có X = Sai / A = Sai (C3). Test tự động: `phuc.whitebox.test.ts`. **Đạt** |

**g) Độ bao phủ**

- C1: WB_UC1.3_01…04 đi qua 14/14 câu lệnh ⇒ **C1 = 14/14 = 100%**.
- C2: 3 điểm quyết định × 2 = 6 nhánh, phủ đủ 6 ⇒ **C2 = 6/6 = 100%**.
- C3: 5 điều kiện con × 2 = 10 giá trị, phủ đủ 10 khi có thêm WB_UC1.3_07 ⇒ **C3 = 10/10 = 100%** (riêng `auth.test.ts`: 8/10 = 80%; `phuc.whitebox.test.ts`: 10/10).
- *Nhận xét:* trường hợp B = Sai khi Y = Đúng (tài khoản không có bản ghi `credential`) không xảy ra với tài khoản tạo qua UC 1.5. Ca 05, 06 cùng đường P4 với ca 04 nhưng cần có để kiểm từng luật bên trong schema. Hàm không có vòng lặp.
- *Kết quả thực thi:* 7/7 ca đạt (vitest, ngày 09/10/2026).

---

**1.5. Use Case: Thêm mới tài khoản người dùng**

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*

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
  if (emailSent)                                    /* toán tử ?: dòng 266 */ // 30
    message = ACCOUNT_CREATED_MESSAGE;                                        // 31
  else
    message = ACCOUNT_EMAIL_FAILED_MESSAGE;                                   // 32
  return { account, generatedPassword: password, emailSent, message };        // 33
}
```

*Thông báo câu 31–32* (dòng 131–134): `ACCOUNT_CREATED_MESSAGE` = "Tạo tài khoản thành công. Mật khẩu tạm thời đã được gửi đến email."; `ACCOUNT_EMAIL_FAILED_MESSAGE` = "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau." Các lỗi `FieldValidationError` và `BadRequestError` đều là HTTP 400.
*Câu 23–25:* đọc lại tài khoản ngay sau `signUpEmail`. Khác với các kiểm tra phòng vệ sau `INSERT … returning()`, nhánh này **có thể xảy ra**: khi email đã có, better-auth (vì `autoSignIn: false`) không báo lỗi mà trả về một user giả có `id` ngẫu nhiên. Vì vậy đỉnh 24 được vẽ thành điểm quyết định. Câu 29 `getById` đọc lại tài khoản đã được câu 23–24 xác nhận nên coi như không ném lỗi (không vẽ nhánh).
**Đã sửa:** bản trước so sánh email phân biệt hoa/thường (`eq(authUsers.email, data.email)`) và không có câu 23–25, nên ca WB_UC1.5_09 đi tiếp tới câu 29 rồi lỗi 404. Nay câu 1 chuẩn hóa email (`trim().toLowerCase()`), câu 2 so sánh `lower(email)`, và câu 23–25 chặn trường hợp user giả. Do có thêm câu 1 và đỉnh 24, toàn bộ đánh số, CFG, V(G) và đường cơ sở dưới đây đã được làm lại.

**b) Đồ thị dòng điều khiển (CFG)**

```mermaid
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
    n24 -->|"Đ: user giả"| n25[25]
    n24 -->|S| n2629["26-29"]
    n2629 --> n30{30}
    n30 -->|Đ| n31[31]
    n30 -->|S| n32[32]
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

Danh sách cạnh: `start→1,2, 1,2→3, 3→4 (Đ), 3→5 (S), 4→end, 5→6, 6→7 (Đ), 6→8 (S), 7→end, 8→9, 9→10 (Đ), 9→11 (S), 10→end, 11→12, 12→13 (Đ), 12→14,15 (S), 13→end, 14,15→16, 16→17 (Đ), 16→18-20 (S), 17→end, 18-20→21, 21→22 (Đ), 21→23 (S), 22→end, 23→24, 24→25 (Đ), 24→26-29 (S), 25→end, 26-29→30, 30→31 (Đ), 30→32 (S), 31→33, 32→33, 33→end`.

**c) Độ phức tạp cyclomatic V(G)** *(nội dung ngoài slide)*

- N = 26 đỉnh (`1-2, 3…13, 14-15, 16, 17, 18-20, 21, 22, 23, 24, 25, 26-29, 30, 31, 32, 33`) + end = **27**; E = **34** (bỏ `start→1,2`).
- Cách 1: `V(G) = 34 − 27 + 2 = 9`.
- Cách 2: điểm quyết định {3, 6, 9, 12, 16, 21, 24, 30} = 8 ⇒ `V(G) = 8 + 1 = 9` ✓.

**d) Tập đường cơ sở**

1. **P1:** 1-2, 3, 5, 6, 8, 9, 11, 12, 14-15, 16, 18-20, 21, 23, 24, 26-29, 30, 31, 33 *(gốc: tạo thành công, gửi được email)*
2. **P2:** 1-2, 3, 4 *(lật 3)*
3. **P3:** 1-2, 3, 5, 6, 7 *(lật 6)*
4. **P4:** 1-2, 3, 5, 6, 8, 9, 10 *(lật 9)*
5. **P5:** 1-2, 3, 5, 6, 8, 9, 11, 12, 13 *(lật 12)*
6. **P6:** 1-2, 3, 5, 6, 8, 9, 11, 12, 14-15, 16, 17 *(lật 16)*
7. **P7:** 1-2, 3, 5, 6, 8, 9, 11, 12, 14-15, 16, 18-20, 21, 22 *(lật 21)*
8. **P8:** 1-2, 3, 5, 6, 8, 9, 11, 12, 14-15, 16, 18-20, 21, 23, 24, 26-29, 30, 32, 33 *(lật 30)*
9. **P9:** 1-2, 3, 5, 6, 8, 9, 11, 12, 14-15, 16, 18-20, 21, 23, 24, 25 *(lật 24)*

**e) Bảng điểm quyết định (C2)**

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

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

Tiền đề chung: đăng nhập `admin` (ADMIN); gọi `POST /api/accounts`; dữ liệu đã qua `createAccountSchema`. Trong test tự động, các hồ sơ `CB010`…`CB014` (và tài khoản cũ `cb011`) được tạo ngay trong test, email thêm hậu tố thời gian để không trùng, rồi xóa ở `afterAll`; SMTP được thay bằng mock (thành công / lỗi theo từng ca).

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.5_01** | P1 | `email: "long.dv@tlu.edu.vn"`, `employeeId`: id hồ sơ `CB010`, `roleCode: "EMPLOYEE"`<br>Tiền đề: `CB010` chưa có tài khoản; chưa có username `cb010`; SMTP hoạt động | 200; `account.username = "cb010"`, `emailSent = true`, `message` = "Tạo tài khoản thành công. Mật khẩu tạm thời đã được gửi đến email."; ghi 1 lịch sử `CREATE` | 200; `account.username = "cb010"`, liên kết `CB010`, `emailSent = true`, đúng `message`; 1 lịch sử `CREATE` | `accounts.test.ts – TC_UC1.5_01`. Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.5_02** | P2 | `email: "admin@test.local"` (đã có), hồ sơ chưa liên kết, `EMPLOYEE` | 400, `fields.email` = "Email đã tồn tại" | 400, `fields.email` = "Email đã tồn tại" | `accounts.test.ts – TC_UC1.5_03` (lần cuối). Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.5_03** | P3 | `employeeId: "3f2b8c1e-9d4a-4c6b-8e7f-1a2b3c4d5e6f"` (UUID hợp lệ, không có trong CSDL), email mới | 400, `fields.employeeId` = "Hồ sơ nhân sự không tồn tại" | 400, `fields.employeeId` = "Hồ sơ nhân sự không tồn tại" | `accounts.test.ts – TC_UC1.5_04`. Test dùng UUID `00000000-…`; schema Zod cũng dùng đúng thông báo này nên test không phân biệt được lỗi do tầng nào trả về. Test tự động: `phuc.whitebox.test.ts` (UUID v4 hợp lệ nên qua được Zod). **Đạt** |
| **WB_UC1.5_04** | P4 | `employeeId`: id hồ sơ đã liên kết `tccb_user`, email mới | 400, `fields.employeeId` = "Hồ sơ nhân sự đã được liên kết với tài khoản khác" | 400, `fields.employeeId` = "Hồ sơ nhân sự đã được liên kết với tài khoản khác" | `accounts.test.ts – TC_UC1.5_04`. Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.5_05** | P5 | `roleCode: "TCKT"`, hồ sơ chưa liên kết, email mới<br>Tiền đề: bảng `auth_roles` tạm thời không có dòng `TCKT` | 400, `fields.roleCode` = "Vai trò không hợp lệ" | 400, `fields.roleCode` = "Vai trò không hợp lệ" | Không có trong `accounts.test.ts`: test "invalid roleCode" (`INVALID_ROLE`) bị Zod chặn ở route, không vào nhánh 12 Đ. Qua API chỉ đi được nhánh này khi `ROLE_CODES` lệch với bảng `auth_roles`; test tự động `phuc.whitebox.test.ts` tạm đổi `role_code` của `TCKT` rồi khôi phục. **Đạt** |
| **WB_UC1.5_06** | P6 | Hồ sơ `CB011`, email mới<br>Tiền đề: `CB011` chưa liên kết, nhưng đã có tài khoản cũ username `cb011` không liên kết hồ sơ nào | 400, `fields.employeeId` = "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác" | 400, `fields.employeeId` = "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác" | Không có trong `accounts.test.ts`. Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.5_07** | P7 | Hồ sơ có Mã cán bộ `CB-07`, email mới<br>Tiền đề: hồ sơ `CB-07` chưa có tài khoản | better-auth từ chối username (`/^[a-zA-Z0-9_.]+$/` không nhận dấu `-`), `.catch` trả `null` ⇒ 400 "Không thể tạo tài khoản" | 400 "Không thể tạo tài khoản"; không có tài khoản nào với email đó | Không có trong `accounts.test.ts`. Thông báo chung chung, không cho người dùng biết lý do (Mã cán bộ chứa ký tự không hợp lệ). Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.5_08** | P8 | `email: "mailfail@tlu.edu.vn"`, hồ sơ `CB012`, `roleCode: "TCCB"`<br>Tiền đề: SMTP lỗi | 200; tài khoản vẫn được tạo và liên kết `CB012`; `emailSent = false`; `message` = "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau." | 200; tài khoản vai trò `TCCB` liên kết `CB012`; `emailSent = false`; đúng `message` | `accounts.test.ts – TC_UC1.5_05`. Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.5_09** | P2 (dữ liệu 2): 1-2, 3 (Đ), 4 *(ca bổ sung)* | `email: "Admin@Test.local"` (chỉ khác hoa/thường so với `admin@test.local`), hồ sơ `CB013` hợp lệ, `EMPLOYEE` | 400, `fields.email` = "Email đã tồn tại"; `CB013` không được liên kết tài khoản nào | 400, `fields.email` = "Email đã tồn tại"; `CB013` không có tài khoản liên kết | **Đã sửa:** trước đây câu so sánh email phân biệt hoa/thường nên bỏ qua; better-auth đổi email về chữ thường, thấy trùng và (vì `autoSignIn: false`) trả về một user giả có `id` ngẫu nhiên ⇒ UPDATE 0 dòng, ghi lịch sử cho id không tồn tại, gửi email chứa mật khẩu không dùng được, rồi `getById` ném 404 "Không tìm thấy tài khoản". Nay câu 1–2 chuẩn hóa và so sánh `lower(email)` nên ca này đi P2 và mong đợi đúng 400 "Email đã tồn tại". Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.5_10** | P9 | `email: "race@tlu.edu.vn"`, hồ sơ `CB014`, `EMPLOYEE`<br>Tiền đề: stub `auth.api.signUpEmail` (`vi.spyOn`) trả về `{ token: null, user: { id: <UUID ngẫu nhiên> } }`, mô phỏng user giả của better-auth khi email bị tạo xen vào giữa câu 2 và câu 20 | 400 "Không thể tạo tài khoản"; không ghi lịch sử `CREATE` cho id giả | 400 "Không thể tạo tài khoản"; 0 lịch sử `CREATE` cho id giả | **Ca mới** sau khi sửa (phủ đỉnh 24). Với dữ liệu thường thì câu 2–3 đã chặn email trùng, nên nhánh 24 Đ chỉ tạo được bằng stub (hoặc hai yêu cầu đồng thời). Test tự động: `phuc.whitebox.test.ts` (gọi qua HTTP, thay `signUpEmail` bằng stub). **Đạt** |

**g) Độ bao phủ**

- C1: WB_UC1.5_01…08 và WB_UC1.5_10 đi qua 33/33 câu lệnh ⇒ **C1 = 33/33 = 100%**.
- C2: 8 điểm quyết định × 2 = 16 nhánh, phủ đủ 16 ⇒ **C2 = 16/16 = 100%**.
- *Nhận xét:* riêng `accounts.test.ts` phủ 12/16 nhánh (C2 = 75%), thiếu 12 Đ, 16 Đ, 21 Đ, 24 Đ; C1 tương ứng 29/33 ≈ 87,9% (thiếu câu 13, 17, 22, 25). `phuc.whitebox.test.ts` phủ đủ 16/16 nhánh và 33/33 câu lệnh. Ca 09 nay là ca hồi quy cho lỗi email hoa/thường đã sửa; ca 10 kiểm lớp chặn thứ hai (câu 23–25). Hàm không có vòng lặp.
- *Kết quả thực thi:* 10/10 ca đạt (vitest, ngày 09/10/2026).

---

**1.7. Use Case: Thay đổi trạng thái cho tài khoản người dùng**

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.7: THAY ĐỔI TRẠNG THÁI CHO TÀI KHOẢN NGƯỜI DÙNG

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*

*Đơn vị kiểm thử:* `apps/backend/src/modules/accounts/accounts.service.ts` – hàm `setStatus()` (dòng 325–361), kèm `getById()` (dòng 107–129)

**a) Mã nguồn và đánh số câu lệnh**

```ts
export async function setStatus(id: string, status: string, actorUserId: string) {
  if (id === actorUserId && status === "locked")                              // 1
    throw new BadRequestError("Không thể khóa tài khoản đang sử dụng");        // 2
  // const existing = await getById(id);  — viết thẳng vào (dòng 107–129)
  const [existing] = await db.select({...}).from(authUsers).innerJoin(authRoles, ...)
    .leftJoin(employees, ...).where(eq(authUsers.id, id));                    // 3
  if (!existing)                                                              // 4
    throw new NotFoundError("Không tìm thấy tài khoản");                      // 5
  if (existing.status === status) {                                           // 6
    if (status === "locked")                          /* toán tử ?: dòng 338 */ // 7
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

*Ghi chú:* `status` chỉ nhận `"active"` hoặc `"locked"` (Zod `setAccountStatusSchema` ở route). Toán tử `?:` ở câu 14 dùng **cùng điều kiện** với đỉnh 12 nên không tách: nhánh 12 Đ ghi `LOCK`, nhánh 12 S ghi `UNLOCK`. Câu 15 đọc lại bản ghi vừa UPDATE nên nhánh 404 bên trong là phòng vệ, lược bỏ.

**b) Đồ thị dòng điều khiển (CFG)**

```mermaid
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: tự khóa mình"| n2[2]
    n1 -->|S| n3[3]
    n3 --> n4{4}
    n4 -->|"Đ: không có TK"| n5[5]
    n4 -->|S| n6{6}
    n6 -->|"Đ: trùng trạng thái"| n7{7}
    n6 -->|S| n1011["10,11"]
    n7 -->|Đ| n8[8]
    n7 -->|S| n9[9]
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

Danh sách cạnh: `start→1, 1→2 (Đ), 1→3 (S), 2→end, 3→4, 4→5 (Đ), 4→6 (S), 5→end, 6→7 (Đ), 6→10,11 (S), 7→8 (Đ), 7→9 (S), 8→end, 9→end, 10,11→12, 12→13 (Đ), 12→14,15 (S), 13→14,15, 14,15→end`.

**c) Độ phức tạp cyclomatic V(G)** *(nội dung ngoài slide)*

- N = 13 đỉnh (`1…9, 10-11, 12, 13, 14-15`) + end = **14**; E = **18** (bỏ `start→1`).
- Cách 1: `V(G) = 18 − 14 + 2 = 6`.
- Cách 2: điểm quyết định {1, 4, 6, 7, 12} = 5 ⇒ `V(G) = 5 + 1 = 6` ✓.
- Tính theo điều kiện con (đỉnh 1 có 2) được 7, đó là V(G) của CFG cho C3.

**d) Tập đường cơ sở**

1. **P1:** 1, 3, 4, 6, 10-11, 12, 13, 14-15 *(gốc: khóa tài khoản đang hoạt động)*
2. **P2:** 1, 2 *(lật 1)*
3. **P3:** 1, 3, 4, 5 *(lật 4)*
4. **P4:** 1, 3, 4, 6, 7, 8 *(lật 6, 7 Đ)*
5. **P5:** 1, 3, 4, 6, 7, 9 *(lật 7)*
6. **P6:** 1, 3, 4, 6, 10-11, 12, 14-15 *(lật 12)*

**e) Bảng điểm quyết định (C2) và điều kiện con (C3)**

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 1 | `id === actorUserId && status === "locked"` | WB_UC1.7_02 | WB_UC1.7_01 |
| 4 | `!existing` | WB_UC1.7_03 | WB_UC1.7_01 |
| 6 | `existing.status === status` | WB_UC1.7_04 | WB_UC1.7_01 |
| 7 | `status === "locked"` | WB_UC1.7_04 | WB_UC1.7_05 |
| 12 | `status === "locked"` | WB_UC1.7_01 | WB_UC1.7_06 |

C3 cho đỉnh 1:

| Điểm quyết định | Điều kiện con | Đúng | Sai |
|---|---|---|---|
| 1 | A: `id === actorUserId` | WB_UC1.7_02 | WB_UC1.7_01 |
| 1 | B: `status === "locked"` | WB_UC1.7_02 | WB_UC1.7_07 |

(Ở WB_UC1.7_01, A Sai nên B không được đánh giá; vì vậy cần thêm WB_UC1.7_07 để có B Sai.)

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

Tiền đề chung: đăng nhập `admin` (ADMIN); gọi `PATCH /api/accounts/:id/status`. Tài khoản thử: `cb005` (hồ sơ `CB005`, mật khẩu `Khoa@2026`), do test tự động tạo trong `beforeAll`; trạng thái tiền đề của từng ca được đặt trực tiếp trong CSDL.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.7_01** | P1 | `id` = id `cb005`, `status: "locked"`<br>Tiền đề: `cb005` đang `active` và có 1 phiên đăng nhập | 200, `data.status = "locked"`; mọi phiên của `cb005` bị xóa; ghi lịch sử `LOCK`; đăng nhập lại báo "Tài khoản của bạn đã bị khóa. Vui lòng liên hệ Quản trị viên" | 200, `data.status = "locked"`; số phiên của `cb005` = 0; thêm 1 lịch sử `LOCK`; đăng nhập lại → 403 "Tài khoản của bạn đã bị khóa. Vui lòng liên hệ Quản trị viên" | `accounts.test.ts – TC_UC1.7_01`. Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.7_02** | P2 | `id` = id của chính `admin`, `status: "locked"` | 400 "Không thể khóa tài khoản đang sử dụng"; trạng thái vẫn `active` | 400 "Không thể khóa tài khoản đang sử dụng"; `admin` vẫn `active` | `accounts.test.ts – TC_UC1.7_03`. Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.7_03** | P3 | `id: "00000000-0000-0000-0000-000000000000"`, `status: "locked"` | 404 "Không tìm thấy tài khoản" | 404 "Không tìm thấy tài khoản" | `accounts.test.ts` – "non-existent account → 404" (chỉ kiểm mã 404). Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.7_04** | P4 | `id` = id `cb005`, `status: "locked"`<br>Tiền đề: `cb005` đã `locked` | 400 "Tài khoản đã bị khóa" | 400 "Tài khoản đã bị khóa" | `accounts.test.ts – TC_UC1.7_05` (lần 1). Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.7_05** | P5 | `id` = id `cb005`, `status: "active"`<br>Tiền đề: `cb005` đang `active` | 400 "Tài khoản đang hoạt động" | 400 "Tài khoản đang hoạt động" | `accounts.test.ts – TC_UC1.7_05` (lần 2). Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.7_06** | P6 | `id` = id `cb005`, `status: "active"`<br>Tiền đề: `cb005` đang `locked` | 200, `data.status = "active"`; không xóa phiên; ghi lịch sử `UNLOCK`; đăng nhập lại được | 200, `data.status = "active"`; số phiên giữ nguyên; thêm 1 lịch sử `UNLOCK`; đăng nhập lại → 200 | `accounts.test.ts – TC_UC1.7_02` (và `TC_UC1.7_04` khóa rồi mở). Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.7_07** | P5 (dữ liệu C3) | `id` = id của chính `admin`, `status: "active"` | Đỉnh 1 Sai (B Sai) ⇒ 400 "Tài khoản đang hoạt động" | 400 "Tài khoản đang hoạt động" | Không có trong `accounts.test.ts`. Cần để có B = Sai ở đỉnh 1. Test tự động: `phuc.whitebox.test.ts`. **Đạt** |

**g) Độ bao phủ**

- C1: WB_UC1.7_01…06 đi qua 15/15 câu lệnh ⇒ **C1 = 15/15 = 100%**.
- C2: 5 điểm quyết định × 2 = 10 nhánh, phủ đủ 10 ⇒ **C2 = 10/10 = 100%**.
- C3 (đỉnh 1): 2 điều kiện con × 2 = 4 giá trị, phủ đủ 4 khi có WB_UC1.7_07 ⇒ **C3 = 4/4 = 100%** (riêng `accounts.test.ts`: 3/4 = 75%; `phuc.whitebox.test.ts`: 4/4).
- *Nhận xét:* các test tự động hiện có đã phủ đủ C1/C2. Mã nguồn đúng với luồng chính, A1 và E1 của đặc tả. Hai ngoại lệ "Tài khoản đã bị khóa" / "Tài khoản đang hoạt động" có trong mã nhưng **chưa có trong mô tả use case**, nên bổ sung vào tài liệu. Hàm không có vòng lặp.
- *Kết quả thực thi:* 7/7 ca đạt (vitest, ngày 09/10/2026).

---

**1.13. Use Case: Thêm mới danh mục hệ số lương**

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.13: THÊM MỚI DANH MỤC HỆ SỐ LƯƠNG

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*

*Đơn vị kiểm thử:* `apps/backend/src/modules/config/salary-grades/salary-grade.service.ts` – hàm `createStep()` (dòng 187–226), kèm `getById()` (dòng 66–70)

**a) Mã nguồn và đánh số câu lệnh**

```ts
export async function createStep(gradeId: string, data: CreateSalaryGradeStepInput, actorUserId: string) {
  // const grade = await getById(gradeId);  — viết thẳng vào (dòng 66–70)
  const [grade] = await db.select().from(salaryGrades).where(eq(salaryGrades.id, gradeId)); // 1
  if (!grade)                                                                 // 2
    throw new NotFoundError("Không tìm thấy ngạch lương");                    // 3
  if (grade.status !== "active")                                              // 4
    throw new BadRequestError("Không thể thêm bậc lương cho ngạch đã ngừng sử dụng"); // 5
  const existing = await db.select({ id: salaryGradeSteps.id }).from(salaryGradeSteps)
    .where(and(eq(salaryGradeSteps.salaryGradeId, gradeId), eq(salaryGradeSteps.stepNo, data.stepNo))).limit(1); // 6
  if (existing.length > 0)                                                    // 7
    throw new FieldValidationError({ stepNo: STEP_DUPLICATE_MESSAGE }, STEP_DUPLICATE_MESSAGE); // 8
  return db.transaction(async (tx) => {                                       // 9
    const [created] = await tx.insert(salaryGradeSteps)
      .values({ ...data, salaryGradeId: gradeId }).returning();               // 10
    // if (!created) throw new BadRequestError("Không thể tạo bậc lương");  ← phòng vệ sau INSERT…returning, lược bỏ
    await tx.insert(auditLogs).values({ actorUserId, action: "CREATE",
      entityType: "salary_grade_step", entityId: created.id, newValues: created }); // 11
    return created;                                                           // 12
  });
}
```

*Thông báo câu 8:* `STEP_DUPLICATE_MESSAGE` = "Bậc lương trong cùng ngạch đã tồn tại" (dòng 28). Các ràng buộc "Bậc lương phải là số nguyên", "Hệ số lương phải là số thực, không được nhỏ hơn 0" và kiểm tra để trống nằm trong `createSalaryGradeStepSchema` do middleware `validate()` thực hiện, ngoài đơn vị này (đã kiểm ở hộp đen).

**b) Đồ thị dòng điều khiển (CFG)**

```mermaid
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: không có ngạch"| n3[3]
    n2 -->|S| n4{4}
    n4 -->|"Đ: ngạch ngừng SD"| n5[5]
    n4 -->|S| n6[6]
    n6 --> n7{7}
    n7 -->|"Đ: trùng bậc"| n8[8]
    n7 -->|S| n912["9-12"]
    n3 -->|"404"| E(((end)))
    n5 -->|"400 ngạch ngừng SD"| E
    n8 -->|"400 bậc trùng"| E
    n912 --> E
```

Danh sách cạnh: `start→1, 1→2, 2→3 (Đ), 2→4 (S), 3→end, 4→5 (Đ), 4→6 (S), 5→end, 6→7, 7→8 (Đ), 7→9-12 (S), 8→end, 9-12→end`.

**c) Độ phức tạp cyclomatic V(G)** *(nội dung ngoài slide)*

- N = 9 đỉnh (`1, 2, 3, 4, 5, 6, 7, 8, 9-12`) + end = **10**; E = **12**.
- Cách 1: `V(G) = 12 − 10 + 2 = 4`.
- Cách 2: điểm quyết định {2, 4, 7} = 3 ⇒ `V(G) = 3 + 1 = 4` ✓.

**d) Tập đường cơ sở**

1. **P1:** 1, 2, 4, 6, 7, 9-12 *(gốc: thêm thành công)*
2. **P2:** 1, 2, 3 *(lật 2)*
3. **P3:** 1, 2, 4, 5 *(lật 4)*
4. **P4:** 1, 2, 4, 6, 7, 8 *(lật 7)*

**e) Bảng điểm quyết định (C2)**

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 2 | `!grade` | WB_UC1.13_02 | WB_UC1.13_01 |
| 4 | `grade.status !== "active"` | WB_UC1.13_03 | WB_UC1.13_01 |
| 7 | `existing.length > 0` | WB_UC1.13_04 | WB_UC1.13_01 |

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

Tiền đề chung: đăng nhập `tccb_user` (TCCB); gọi `POST /api/config/salary-grades/:id/steps`. Ngạch `GV` (Giảng viên, `active`) đã có bậc 1 (`2.34`) và bậc 2 (`2.67`); ngạch `GVC` (Giảng viên chính, `active`) có bậc 1–8, chưa có bậc 9 (dữ liệu seed; bản trước ghi "chưa có bậc 6" là sai so với seed, đã sửa ca 01 thành bậc 9). Test tự động tạm chuyển `NCV` sang `inactive` ở ca 03 rồi khôi phục, và xóa bậc vừa tạo ở ca 01.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.13_01** | P1 | `gradeId` = id `GVC`, `{ stepNo: 9, coefficient: "7.12" }` | 200; `data.stepNo = 9`, `data.salaryGradeId` = id `GVC`; ghi 1 lịch sử `CREATE` (`salary_grade_step`) trong cùng giao dịch | 200; `data.stepNo = 9`, `data.salaryGradeId` = id `GVC`; 1 lịch sử `CREATE` (`salary_grade_step`) | `salary-grades.test.ts – UC 1.13 TC01` và "POST step — valid data creates step". Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.13_02** | P2 | `gradeId: "7c1e2a90-4b3d-4f6a-9e21-5d8c0b7a1f34"` (UUID hợp lệ, không có trong CSDL), `{ stepNo: 1, coefficient: "2.34" }` | 404 "Không tìm thấy ngạch lương" | 404 "Không tìm thấy ngạch lương" | Không có trong `salary-grades.test.ts`: `UC 1.13 TC05` dùng `not-a-uuid`, bị Zod params chặn (400), không vào hàm. Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.13_03** | P3 | `gradeId` = id ngạch `NCV`, `{ stepNo: 1, coefficient: "2.55" }`<br>Tiền đề: `NCV` đã chuyển sang `inactive` | 400 "Không thể thêm bậc lương cho ngạch đã ngừng sử dụng" | 400 "Không thể thêm bậc lương cho ngạch đã ngừng sử dụng" | `salary-grades.test.ts` – "cannot create step under inactive grade" (chỉ kiểm mã 400, chưa kiểm thông báo). Ngoại lệ này **chưa có trong mô tả UC 1.13**. Test tự động: `phuc.whitebox.test.ts`. **Đạt** |
| **WB_UC1.13_04** | P4 | `gradeId` = id `GV`, `{ stepNo: 2, coefficient: "2.70" }` | 400, `fields.stepNo` = "Bậc lương trong cùng ngạch đã tồn tại"; bậc 2 của `GV` vẫn là `2.670` | 400, `fields.stepNo` = "Bậc lương trong cùng ngạch đã tồn tại"; bậc 2 của `GV` vẫn là `2.670` | `salary-grades.test.ts – UC 1.13 TC04` và "POST step — duplicate stepNo in the same grade". Test tự động: `phuc.whitebox.test.ts`. **Đạt** |

**g) Độ bao phủ**

- C1: 4 ca đi qua 12/12 câu lệnh ⇒ **C1 = 12/12 = 100%**.
- C2: 3 điểm quyết định × 2 = 6 nhánh, phủ đủ 6 ⇒ **C2 = 6/6 = 100%**.
- *Nhận xét:* riêng `salary-grades.test.ts` phủ 5/6 nhánh (C2 ≈ 83,3%), thiếu 2 Đ; C1 tương ứng 11/12 ≈ 91,7% (thiếu câu 3). `phuc.whitebox.test.ts` phủ đủ 6/6 nhánh. Câu 6–10 là "kiểm tra rồi mới ghi": nếu hai yêu cầu thêm cùng bậc đến đồng thời, ràng buộc `salary_grade_steps_grade_step_unique` sẽ chặn yêu cầu thứ hai, nhưng lỗi trả về là lỗi CSDL chứ không phải thông báo trường `stepNo` (nằm ngoài phạm vi C1/C2). Hàm không có vòng lặp.
- *Kết quả thực thi:* 4/4 ca đạt (vitest, ngày 09/10/2026).

---

**Tổng hợp kiểm thử hộp trắng – Nguyễn Hồng Phúc (2351170611)**

| Use Case | Hàm | V(G) | Số ca | C1 | C2 |
|---|---|---|---|---|---|
| 1.1 Đăng nhập | `authRouter.post("/login")` (+ `resolveLoginUsername`, `isUserLocked`) | 5 | 7 | 20/20 = 100% | 8/8 = 100% |
| 1.3 Đổi mật khẩu | `validateChangePassword()` | 4 | 7 | 14/14 = 100% | 6/6 = 100% (C3 10/10) |
| 1.5 Thêm mới tài khoản người dùng | `create()` | 9 | 10 | 33/33 = 100% | 16/16 = 100% |
| 1.7 Thay đổi trạng thái cho tài khoản người dùng | `setStatus()` (+ `getById`) | 6 | 7 | 15/15 = 100% | 10/10 = 100% (C3 4/4) |
| 1.13 Thêm mới danh mục hệ số lương | `createStep()` (+ `getById`) | 4 | 4 | 12/12 = 100% | 6/6 = 100% |
| **Tổng** | | **28** | **35** | | |

*Kết quả thực thi tự động* (`apps/backend/src/test/whitebox/phuc.whitebox.test.ts`, vitest, ngày 09/10/2026): **35/35 ca đạt**.
