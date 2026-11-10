**Nguyễn Hồng Phúc – 2351170611**

**Phân hệ: Xác thực, Phân quyền & Cấu hình Lương**

**Kiểm thử hộp trắng (White-box testing)**

*Quy ước:* `db.xxx()` là hàm truy vấn CSDL, mỗi lời gọi là 1 câu lệnh; các câu lệnh tuần tự liền nhau được gộp thành một đỉnh; mọi `throw` / `return` nối về đỉnh `end`. Số đỉnh N tính cả `start` và `end`.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.3: ĐỔI MẬT KHẨU

*Đơn vị kiểm thử:* hàm `changePassword(userId, body)` – đổi mật khẩu của người dùng đang đăng nhập, được gọi bởi `POST /auth/change-password`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function changePassword(userId, body) {
  const ok = await db.checkPassword(userId, body.currentPassword);   // 1
  if (!ok)                                                             // 2
    throw new Error("Mật khẩu hiện tại không đúng");                   // 3
  const pw = body.newPassword;                                         // 4
  if (pw.length < 8 || pw.length > 20)                                 // 5
    throw new Error("Mật khẩu mới phải dài 8–20 ký tự");               // 6
  if (body.confirmPassword !== pw)                                     // 7
    throw new Error("Mật khẩu xác nhận không khớp");                   // 8
  if (pw === body.currentPassword)                                     // 9
    throw new Error("Mật khẩu mới không được trùng với mật khẩu hiện tại"); // 10
  await db.updatePassword(userId, pw);                                 // 11
  return { message: "Đổi mật khẩu thành công" };                       // 12
}
```

Tiền đề chung: đăng nhập bằng tài khoản `cb004` (hồ sơ `CB004`), mật khẩu hiện tại `Canbo@2026`.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: MK hiện tại sai"| n3[3]
    n2 -->|"S: MK hiện tại đúng"| n4[4]
    n4 --> n5{5}
    n5 -->|"Đ: sai độ dài"| n6[6]
    n5 -->|"S: dài 8–20"| n7{7}
    n7 -->|"Đ: xác nhận không khớp"| n8[8]
    n7 -->|"S: khớp"| n9{9}
    n9 -->|"Đ: trùng MK cũ"| n10[10]
    n9 -->|"S: khác MK cũ"| n1112["11,12"]
    n3 --> E(((end)))
    n6 --> E
    n8 --> E
    n10 --> E
    n1112 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 4 lệnh `throw` (3, 6, 8, 10) và lệnh `return` (11, 12) nằm trên 5 nhánh khác nhau của đồ thị, mỗi lệnh kết thúc hàm, nên cần 5 đường đi riêng. Với mỗi đường, chọn đầu vào sao cho các điểm quyết định đứng trước nhận nhánh Sai, còn điểm quyết định ngay trước lệnh cần phủ nhận nhánh Đúng. Đầu ra mong đợi là thông báo của lệnh `throw` / `return` ở cuối đường.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.3_01 | 1, 2, 4, 5, 7, 9, 11, 12 | `currentPassword` = "Canbo@2026", `newPassword` = `confirmPassword` = "Abc@123456" (10 ký tự) | "Đổi mật khẩu thành công"; mật khẩu của `cb004` đổi thành `Abc@123456` | Đúng như mong đợi |
| WB_UC1.3_02 | 1, 2, 3 | `currentPassword` = "Canbo@2025" (sai), `newPassword` = `confirmPassword` = "Abc@123456" | Lỗi "Mật khẩu hiện tại không đúng" | Đúng như mong đợi |
| WB_UC1.3_03 | 1, 2, 4, 5, 6 | `currentPassword` = "Canbo@2026", `newPassword` = `confirmPassword` = "Abc@123" (7 ký tự) | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" | Đúng như mong đợi |
| WB_UC1.3_05 | 1, 2, 4, 5, 7, 8 | `currentPassword` = "Canbo@2026", `newPassword` = "Abc@123456", `confirmPassword` = "Abc@123457" | Lỗi "Mật khẩu xác nhận không khớp" | Đúng như mong đợi |
| WB_UC1.3_06 | 1, 2, 4, 5, 7, 9, 10 | `currentPassword` = "Canbo@2026", `newPassword` = `confirmPassword` = "Canbo@2026" | Lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại" | Đúng như mong đợi |

**Độ bao phủ C1 = 12/12 câu lệnh = 100%.**

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca gốc WB_UC1.3_01 đi nhánh Sai ở cả 4 điểm quyết định (đổi mật khẩu thành công); mỗi ca còn lại lật đúng một điểm quyết định sang nhánh Đúng, các điểm đứng trước giữ nhánh Sai.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!ok` | WB_UC1.3_02 | WB_UC1.3_01, 03, 05, 06 |
| 5 | `pw.length < 8 \|\| pw.length > 20` | WB_UC1.3_03 | WB_UC1.3_01, 05, 06 |
| 7 | `body.confirmPassword !== pw` | WB_UC1.3_05 | WB_UC1.3_01, 06 |
| 9 | `pw === body.currentPassword` | WB_UC1.3_06 | WB_UC1.3_01 |

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.3_01 | 1, 2, 4, 5, 7, 9, 11, 12 | `currentPassword` = "Canbo@2026", `newPassword` = `confirmPassword` = "Abc@123456" | "Đổi mật khẩu thành công" | Đúng như mong đợi |
| WB_UC1.3_02 | 1, 2, 3 | `currentPassword` = "Canbo@2025" (sai) | Lỗi "Mật khẩu hiện tại không đúng" | Đúng như mong đợi |
| WB_UC1.3_03 | 1, 2, 4, 5, 6 | `newPassword` = `confirmPassword` = "Abc@123" (7 ký tự) | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" | Đúng như mong đợi |
| WB_UC1.3_05 | 1, 2, 4, 5, 7, 8 | `newPassword` = "Abc@123456", `confirmPassword` = "Abc@123457" | Lỗi "Mật khẩu xác nhận không khớp" | Đúng như mong đợi |
| WB_UC1.3_06 | 1, 2, 4, 5, 7, 9, 10 | `newPassword` = `confirmPassword` = "Canbo@2026" (trùng MK hiện tại) | Lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại" | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 5 tách thành **5a** `pw.length < 8` và **5b** `pw.length > 20`; với `||`, 5a Đúng thì sang câu 6 luôn, không xét 5b.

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
    n4 --> n5a{"5a: length < 8"}
    n5a -->|Đ| n6[6]
    n5a -->|S| n5b{"5b: length > 20"}
    n5b -->|Đ| n6
    n5b -->|S| n7{7}
    n7 -->|Đ| n8[8]
    n7 -->|S| n9{9}
    n9 -->|Đ| n10[10]
    n9 -->|S| n1112["11,12"]
    n3 --> E(((end)))
    n6 --> E
    n8 --> E
    n10 --> E
    n1112 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* WB_UC1.3_03 (7 ký tự) cho 5a = Đ nên 5b không được xét; muốn 5b = Đ thì 5a phải Sai, nên thêm ca WB_UC1.3_04 với mật khẩu mới 21 ký tự.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2 | `!ok` | WB_UC1.3_02 | WB_UC1.3_01, 03, 04, 05, 06 |
| 5a | `pw.length < 8` | WB_UC1.3_03 | WB_UC1.3_01, 04, 05, 06 |
| 5b | `pw.length > 20` | WB_UC1.3_04 | WB_UC1.3_01, 05, 06 |
| 7 | `body.confirmPassword !== pw` | WB_UC1.3_05 | WB_UC1.3_01, 06 |
| 9 | `pw === body.currentPassword` | WB_UC1.3_06 | WB_UC1.3_01 |

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.3_01 | 1, 2, 4, 5a, 5b, 7, 9, 11, 12 | `currentPassword` = "Canbo@2026", `newPassword` = `confirmPassword` = "Abc@123456" (10 ký tự) | "Đổi mật khẩu thành công" | Đúng như mong đợi |
| WB_UC1.3_02 | 1, 2, 3 | `currentPassword` = "Canbo@2025" (sai) | Lỗi "Mật khẩu hiện tại không đúng" | Đúng như mong đợi |
| WB_UC1.3_03 | 1, 2, 4, 5a, 6 | `newPassword` = `confirmPassword` = "Abc@123" (7 ký tự) | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" | Đúng như mong đợi |
| WB_UC1.3_04 | 1, 2, 4, 5a, 5b, 6 | `newPassword` = `confirmPassword` = "Abc@12345678901234567" (21 ký tự) | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" | Đúng như mong đợi |
| WB_UC1.3_05 | 1, 2, 4, 5a, 5b, 7, 8 | `newPassword` = "Abc@123456", `confirmPassword` = "Abc@123457" | Lỗi "Mật khẩu xác nhận không khớp" | Đúng như mong đợi |
| WB_UC1.3_06 | 1, 2, 4, 5a, 5b, 7, 9, 10 | `newPassword` = `confirmPassword` = "Canbo@2026" | Lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (2, 5a, 5b, 7, 9 đều nhận cả Đ và S).

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG

*Đơn vị kiểm thử:* hàm `createAccount(data)` – tạo tài khoản cho một hồ sơ nhân sự, được gọi bởi `POST /api/accounts`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function createAccount(data) {
  const email = data.email.trim().toLowerCase();                       // 1
  const existing = await db.findUserByEmail(email);                    // 2
  if (existing)                                                        // 3
    throw new Error("Email đã tồn tại");                               // 4
  const employee = await db.findEmployee(data.employeeId);             // 5
  if (!employee || employee.userId)                                    // 6
    throw new Error("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"); // 7
  const role = await db.findRole(data.roleCode);                       // 8
  if (!role)                                                           // 9
    throw new Error("Vai trò không hợp lệ");                           // 10
  const user = await db.insertUser(email, employee, role);             // 11
  await db.linkEmployee(employee.id, user.id);                         // 12
  return { username: user.username, message: "Tạo tài khoản thành công" }; // 13
}
```

*Ghi chú:* `db.insertUser` lấy mã cán bộ (viết thường) làm tên đăng nhập; `employee.userId` khác rỗng nghĩa là hồ sơ đã liên kết với một tài khoản. Tiền đề chung: đăng nhập `admin` (ADMIN); đã có tài khoản email `admin@test.local`.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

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
    n6 -->|"Đ: hồ sơ không hợp lệ"| n7[7]
    n6 -->|"S: hồ sơ chưa liên kết"| n8[8]
    n8 --> n9{9}
    n9 -->|"Đ: không có vai trò"| n10[10]
    n9 -->|"S: vai trò hợp lệ"| n1113["11,12,13"]
    n4 --> E(((end)))
    n7 --> E
    n10 --> E
    n1113 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 3 lệnh `throw` (4, 7, 10) và đoạn tạo tài khoản (11, 12, 13) nằm trên 4 nhánh khác nhau, mỗi nhánh kết thúc hàm, nên cần 4 đường đi riêng. Với mỗi đường, chọn email, hồ sơ và vai trò sao cho các điểm quyết định đứng trước nhận nhánh Sai, còn điểm ngay trước lệnh cần phủ nhận nhánh Đúng. Đầu ra mong đợi là thông báo của lệnh `throw` / `return` ở cuối đường.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.5_01 | 1, 2, 3, 5, 6, 8, 9, 11, 12, 13 | `email` = "long.dv@tlu.edu.vn", `employeeId` = hồ sơ `CB010` (chưa có tài khoản), `roleCode` = "EMPLOYEE" | "Tạo tài khoản thành công", `username = "cb010"`; hồ sơ `CB010` được liên kết tài khoản mới | Đúng như mong đợi |
| WB_UC1.5_02 | 1, 2, 3, 4 | `email` = "admin@test.local" (đã có), `employeeId` = hồ sơ `CB010`, `roleCode` = "EMPLOYEE" | Lỗi "Email đã tồn tại" | Đúng như mong đợi |
| WB_UC1.5_03 | 1, 2, 3, 5, 6, 7 | `email` = "moi@tlu.edu.vn", `employeeId` = "3f2b8c1e-9d4a-4c6b-8e7f-1a2b3c4d5e6f" (không có trong CSDL), `roleCode` = "EMPLOYEE" | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi |
| WB_UC1.5_05 | 1, 2, 3, 5, 6, 8, 9, 10 | `email` = "moi@tlu.edu.vn", `employeeId` = hồ sơ `CB010`, `roleCode` = "TCKT" (không có) | Lỗi "Vai trò không hợp lệ" | Đúng như mong đợi |

**Độ bao phủ C1 = 13/13 câu lệnh = 100%.**

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca gốc WB_UC1.5_01 đi nhánh Sai ở cả 3 điểm quyết định (tạo tài khoản thành công); WB_UC1.5_02, 03, 05 mỗi ca lật đúng một điểm quyết định sang nhánh Đúng. WB_UC1.5_06 đi lại nhánh 3 Đúng với email khác hoa/thường để kiểm tra câu 1 chuẩn hóa chữ thường.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 3 | `existing` | WB_UC1.5_02, 06 | WB_UC1.5_01, 03, 05 |
| 6 | `!employee \|\| employee.userId` | WB_UC1.5_03 | WB_UC1.5_01, 05 |
| 9 | `!role` | WB_UC1.5_05 | WB_UC1.5_01 |

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.5_01 | 1, 2, 3, 5, 6, 8, 9, 11, 12, 13 | `email` = "long.dv@tlu.edu.vn", hồ sơ `CB010`, `roleCode` = "EMPLOYEE" | "Tạo tài khoản thành công", `username = "cb010"` | Đúng như mong đợi |
| WB_UC1.5_02 | 1, 2, 3, 4 | `email` = "admin@test.local" (đã có) | Lỗi "Email đã tồn tại" | Đúng như mong đợi |
| WB_UC1.5_03 | 1, 2, 3, 5, 6, 7 | `email` = "moi@tlu.edu.vn", `employeeId` không có trong CSDL | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi |
| WB_UC1.5_05 | 1, 2, 3, 5, 6, 8, 9, 10 | `email` = "moi@tlu.edu.vn", hồ sơ `CB010`, `roleCode` = "TCKT" | Lỗi "Vai trò không hợp lệ" | Đúng như mong đợi |
| WB_UC1.5_06 | 1, 2, 3, 4 | `email` = "Admin@Test.local" (chỉ khác hoa/thường), `employeeId` = hồ sơ `CB013`, `roleCode` = "EMPLOYEE" | Lỗi "Email đã tồn tại"; `CB013` không được liên kết tài khoản nào | Đúng như mong đợi |

**Độ bao phủ C2 = 6/6 nhánh = 100%** (01, 02, 03, 05 ứng với 4 đường cơ sở; 06 là dữ liệu thứ hai của đường 1, 2, 3, 4 để kiểm tra câu 1 chuẩn hóa chữ thường).

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 6 tách thành **6a** `!employee` và **6b** `employee.userId` (hồ sơ đã liên kết); với `||`, 6a Đúng thì sang câu 7 luôn, không xét 6b.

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
    n5 --> n6a{"6a: !employee"}
    n6a -->|Đ| n7[7]
    n6a -->|S| n6b{"6b: đã liên kết"}
    n6b -->|Đ| n7
    n6b -->|S| n8[8]
    n8 --> n9{9}
    n9 -->|Đ| n10[10]
    n9 -->|S| n1113["11,12,13"]
    n4 --> E(((end)))
    n7 --> E
    n10 --> E
    n1113 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* WB_UC1.5_03 (hồ sơ không tồn tại) cho 6a = Đ nên 6b không được xét; muốn 6b = Đ thì hồ sơ phải tồn tại (6a Sai) nhưng đã liên kết tài khoản, nên thêm ca WB_UC1.5_04.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 3 | `existing` | WB_UC1.5_02 | WB_UC1.5_01, 03, 04, 05 |
| 6a | `!employee` | WB_UC1.5_03 | WB_UC1.5_01, 04, 05 |
| 6b | `employee.userId` | WB_UC1.5_04 | WB_UC1.5_01, 05 |
| 9 | `!role` | WB_UC1.5_05 | WB_UC1.5_01 |

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.5_01 | 1, 2, 3, 5, 6a, 6b, 8, 9, 11, 12, 13 | `email` = "long.dv@tlu.edu.vn", hồ sơ `CB010` (chưa liên kết), `roleCode` = "EMPLOYEE" | "Tạo tài khoản thành công", `username = "cb010"` | Đúng như mong đợi |
| WB_UC1.5_02 | 1, 2, 3, 4 | `email` = "admin@test.local" (đã có) | Lỗi "Email đã tồn tại" | Đúng như mong đợi |
| WB_UC1.5_03 | 1, 2, 3, 5, 6a, 7 | `email` = "moi@tlu.edu.vn", `employeeId` = "3f2b8c1e-…" (không có) | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi |
| WB_UC1.5_04 | 1, 2, 3, 5, 6a, 6b, 7 | `email` = "moi@tlu.edu.vn", `employeeId` = hồ sơ của `tccb_user` (đã liên kết tài khoản), `roleCode` = "EMPLOYEE" | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi |
| WB_UC1.5_05 | 1, 2, 3, 5, 6a, 6b, 8, 9, 10 | `email` = "moi@tlu.edu.vn", hồ sơ `CB010`, `roleCode` = "TCKT" | Lỗi "Vai trò không hợp lệ" | Đúng như mong đợi |

**Độ bao phủ C3 = 8/8 giá trị điều kiện con = 100%** (3, 6a, 6b, 9 đều nhận cả Đ và S).

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.7: THAY ĐỔI TRẠNG THÁI CHO TÀI KHOẢN NGƯỜI DÙNG

*Đơn vị kiểm thử:* hàm `setStatus(id, status, actorId)` – khóa / mở khóa tài khoản `id` do người dùng `actorId` thực hiện, được gọi bởi `PATCH /api/accounts/:id/status`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function setStatus(id, status, actorId) {
  if (id === actorId && status === "locked")                           // 1
    throw new Error("Không thể khóa tài khoản đang sử dụng");          // 2
  const user = await db.findUser(id);                                  // 3
  if (!user)                                                           // 4
    throw new Error("Không tìm thấy tài khoản");                       // 5
  if (user.status === status)                                          // 6
    throw new Error("Tài khoản đã ở trạng thái này");                  // 7
  await db.updateStatus(id, status);                                   // 8
  if (status === "locked")                                             // 9
    await db.deleteSessions(id);                                       // 10
  return { id, status };                                               // 11
}
```

*Ghi chú:* `status` ∈ {`"active"`, `"locked"`}; khi khóa, mọi phiên đăng nhập của tài khoản bị xóa (câu 10). Tiền đề chung: đăng nhập `admin` (ADMIN, đang `active`), tức `actorId` = id `admin`; tài khoản thử `cb005`.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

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
    n6 -->|"Đ: trùng trạng thái"| n7[7]
    n6 -->|"S: khác trạng thái"| n8[8]
    n8 --> n9{9}
    n9 -->|"Đ: khóa"| n10[10]
    n9 -->|"S: mở khóa"| n11[11]
    n10 --> n11
    n2 --> E(((end)))
    n5 --> E
    n7 --> E
    n11 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 3 lệnh `throw` (2, 5, 7) nằm trên 3 nhánh riêng, mỗi lệnh kết thúc hàm; các câu 8, 9, 10, 11 cùng nằm trên một đường nếu chọn `status` = "locked" (câu 9 Đúng để đi qua câu 10). Vì vậy cần 4 đường đi. Đầu vào chọn sao cho các điểm quyết định trên đường nhận đúng nhánh cần đi; đầu ra mong đợi là thông báo của lệnh `throw` / `return` ở cuối đường.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.7_01 | 1, 3, 4, 6, 8, 9, 10, 11 | `id` = id `cb005` (đang `active`, có 1 phiên đăng nhập), `status` = "locked" | `{ id, status: "locked" }`; mọi phiên của `cb005` bị xóa | Đúng như mong đợi |
| WB_UC1.7_02 | 1, 2 | `id` = id `admin` (= `actorId`), `status` = "locked" | Lỗi "Không thể khóa tài khoản đang sử dụng" | Đúng như mong đợi |
| WB_UC1.7_03 | 1, 3, 4, 5 | `id` = "00000000-0000-0000-0000-000000000000", `status` = "locked" | Lỗi "Không tìm thấy tài khoản" | Đúng như mong đợi |
| WB_UC1.7_04 | 1, 3, 4, 6, 7 | `id` = id `cb005` (đã `locked`), `status` = "locked" | Lỗi "Tài khoản đã ở trạng thái này" | Đúng như mong đợi |

**Độ bao phủ C1 = 11/11 câu lệnh = 100%.**

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca gốc WB_UC1.7_01 khóa tài khoản thành công (1, 4, 6 Sai; 9 Đúng); WB_UC1.7_02, 03, 04 mỗi ca lật một trong các điểm 1, 4, 6 sang Đúng; WB_UC1.7_05 lật câu 9 sang Sai (mở khóa), nên 4 ca của C1 cộng ca này đủ 8 nhánh.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 1 | `id === actorId && status === "locked"` | WB_UC1.7_02 | WB_UC1.7_01, 03, 04, 05 |
| 4 | `!user` | WB_UC1.7_03 | WB_UC1.7_01, 04, 05 |
| 6 | `user.status === status` | WB_UC1.7_04 | WB_UC1.7_01, 05 |
| 9 | `status === "locked"` | WB_UC1.7_01 | WB_UC1.7_05 |

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.7_01 | 1, 3, 4, 6, 8, 9, 10, 11 | `id` = id `cb005` (đang `active`), `status` = "locked" | `{ id, status: "locked" }`; xóa phiên | Đúng như mong đợi |
| WB_UC1.7_02 | 1, 2 | `id` = id `admin`, `status` = "locked" | Lỗi "Không thể khóa tài khoản đang sử dụng" | Đúng như mong đợi |
| WB_UC1.7_03 | 1, 3, 4, 5 | `id` = "00000000-…" (không có), `status` = "locked" | Lỗi "Không tìm thấy tài khoản" | Đúng như mong đợi |
| WB_UC1.7_04 | 1, 3, 4, 6, 7 | `id` = id `cb005` (đã `locked`), `status` = "locked" | Lỗi "Tài khoản đã ở trạng thái này" | Đúng như mong đợi |
| WB_UC1.7_05 | 1, 3, 4, 6, 8, 9, 11 | `id` = id `cb005` (đang `locked`, có 1 phiên cũ), `status` = "active" | `{ id, status: "active" }`; không xóa phiên | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 1 tách thành **1a** `id === actorId` và **1b** `status === "locked"`; với `&&`, 1a Sai thì sang câu 3 luôn, không xét 1b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1a{"1a: id = actorId"}
    n1a -->|Đ| n1b{"1b: status = locked"}
    n1a -->|S| n3[3]
    n1b -->|Đ| n2[2]
    n1b -->|S| n3
    n3 --> n4{4}
    n4 -->|Đ| n5[5]
    n4 -->|S| n6{6}
    n6 -->|Đ| n7[7]
    n6 -->|S| n8[8]
    n8 --> n9{9}
    n9 -->|Đ| n10[10]
    n9 -->|S| n11[11]
    n10 --> n11
    n2 --> E(((end)))
    n5 --> E
    n7 --> E
    n11 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* với `&&`, 1b chỉ được xét khi 1a Đúng (`id` = `actorId`); WB_UC1.7_02 cho 1b = Đ, còn 1b = S cần thêm ca WB_UC1.7_06 (admin đổi chính mình sang "active", vượt qua câu 1 và dừng ở câu 7 vì đã `active`).

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 1a | `id === actorId` | WB_UC1.7_02, 06 | WB_UC1.7_01, 03, 05 |
| 1b | `status === "locked"` | WB_UC1.7_02 | WB_UC1.7_06 |
| 4 | `!user` | WB_UC1.7_03 | WB_UC1.7_01, 05, 06 |
| 6 | `user.status === status` | WB_UC1.7_06 | WB_UC1.7_01, 05 |
| 9 | `status === "locked"` | WB_UC1.7_01 | WB_UC1.7_05 |

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.7_01 | 1a, 3, 4, 6, 8, 9, 10, 11 | `id` = id `cb005` (đang `active`), `status` = "locked" | `{ id, status: "locked" }`; xóa phiên | Đúng như mong đợi |
| WB_UC1.7_02 | 1a, 1b, 2 | `id` = id `admin`, `status` = "locked" | Lỗi "Không thể khóa tài khoản đang sử dụng" | Đúng như mong đợi |
| WB_UC1.7_03 | 1a, 3, 4, 5 | `id` = "00000000-…" (không có), `status` = "locked" | Lỗi "Không tìm thấy tài khoản" | Đúng như mong đợi |
| WB_UC1.7_05 | 1a, 3, 4, 6, 8, 9, 11 | `id` = id `cb005` (đang `locked`), `status` = "active" | `{ id, status: "active" }`; không xóa phiên | Đúng như mong đợi |
| WB_UC1.7_06 | 1a, 1b, 3, 4, 6, 7 | `id` = id `admin` (đang `active`), `status` = "active" | Lỗi "Tài khoản đã ở trạng thái này" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (1a, 1b, 4, 6, 9 đều nhận cả Đ và S).

---

**Tổng hợp kiểm thử hộp trắng – Nguyễn Hồng Phúc (2351170611)**

| Use Case | Hàm | Số ca | C1 | C2 | C3 |
|---|---|---|---|---|---|
| 1.3 Đổi mật khẩu | `changePassword()` | 6 | 12/12 = 100% | 8/8 = 100% | 10/10 = 100% |
| 1.5 Thêm mới tài khoản người dùng | `createAccount()` | 6 | 13/13 = 100% | 6/6 = 100% | 8/8 = 100% |
| 1.7 Thay đổi trạng thái cho tài khoản người dùng | `setStatus()` | 6 | 11/11 = 100% | 8/8 = 100% | 10/10 = 100% |
| **Tổng** | | **18** | | | |
