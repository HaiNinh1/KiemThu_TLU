**Nguyễn Hồng Phúc – 2351170611**

**Phân hệ: Quản lý Tài khoản & Biến động Nhân sự**

**Kiểm thử hộp trắng**

*Quy ước:* `db.xxx()`, `mailer.xxx()`, `isValidXxx()`, `generateTempPassword()`, `isLeaderPosition()` là các hàm xử lý/truy vấn dùng trong mã nguồn, mỗi lời gọi là 1 câu lệnh (không ghép thân hàm được gọi vào đồ thị). Trong CFG, các câu lệnh tuần tự liền nhau được gộp thành một đỉnh và mọi `throw` / `return` nối về đỉnh `end`. Trong kiểm thử dòng dữ liệu (DFG), mỗi câu lệnh là một đỉnh riêng (không gộp), đỉnh `1` là `def` của các tham số đầu vào, các đỉnh `throw` / `return` là đỉnh kết thúc, và các biến đối tượng (`data`, `employee`, `unit`, `srcUnit`, `user`, `saved`, `created`) được xem như một biến đơn (tương tự tham số mảng trong lý thuyết). Trong phạm vi từng UC, mã ca kiểm thử dòng điều khiển ký hiệu `Tc1, Tc2…` và dòng dữ liệu ký hiệu `DF1, DF2…`. Cả 3 hàm đều không có vòng lặp nên không áp dụng kiểm thử vòng lặp.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG

*Hàm được phân tích (mã đầy đủ theo đặc tả UC 1.5):* `createAccount(data)` – kiểm tra dữ liệu đầu vào theo thứ tự `RB2`, đối chiếu CSDL email (`RB3`), hồ sơ nhân sự và tên đăng nhập (`RB4`), vai trò (`RB5`), sau đó lưu tài khoản/lịch sử và gửi mật khẩu tạm thời qua email (`RB6`). Điểm cuối API tham chiếu: `POST /api/accounts`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function createAccount(data) {
  const email = data.email.trim().toLowerCase();                       // 1
  if (!email)                                                          // 2
    throw new Error("Vui lòng nhập Email");                            // 3
  if (!data.employeeId)                                                // 4
    throw new Error("Vui lòng chọn hồ sơ nhân sự");                    // 5
  if (!data.roleCode)                                                  // 6
    throw new Error("Vui lòng chọn vai trò");                          // 7
  if (!isValidEmail(email))                                            // 8
    throw new Error("Email không đúng định dạng");                     // 9
  if (email.length > 255)                                              // 10
    throw new Error("Email không được vượt quá 255 ký tự");            // 11
  const existing = await db.findUserByEmail(email);                    // 12
  if (existing)                                                        // 13
    throw new Error("Email đã tồn tại");                               // 14
  const employee = await db.findEmployee(data.employeeId);             // 15
  if (!employee)                                                       // 16
    throw new Error("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"); // 17
  if (employee.workStatus === "terminated")                            // 18
    throw new Error("Không thể tạo tài khoản cho nhân sự đã thôi việc"); // 19
  if (employee.userId)                                                 // 20
    throw new Error("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"); // 21
  const username = employee.staffCode.toLowerCase();                   // 22
  const dupUser = await db.findUserByUsername(username);               // 23
  if (dupUser)                                                         // 24
    throw new Error("Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác"); // 25
  const role = await db.findRole(data.roleCode);                       // 26
  if (!role)                                                           // 27
    throw new Error("Vai trò không hợp lệ");                           // 28
  const tempPassword = generateTempPassword();                         // 29
  const user = await db.insertUser(email, username, employee.id, role, tempPassword, "active"); // 30
  await db.linkEmployee(employee.id, user.id);                         // 31
  await db.insertAuditLog(user.id, "CREATE");                          // 32
  const sent = await mailer.sendTempPassword(email, tempPassword);     // 33
  if (!sent)                                                           // 34
    return { username, message: "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau." }; // 35
  return { username, message: "Tạo tài khoản thành công" };            // 36
}
```

*Ghi chú:* Các trường văn bản bỏ trống từ biểu mẫu được truyền vào dưới dạng chuỗi `""` (thao tác nhấn "Hủy" ở `RB1` đóng biểu mẫu trên giao diện trước khi gọi hàm). Tiền đề dữ liệu mẫu (đồng bộ với Đặc tả): đăng nhập Quản trị viên; tài khoản `cb002` đã dùng email `binh.tt@tlu.edu.vn`; `CB010` chưa có tài khoản; `CB004` đã có tài khoản `cb004`; `CB2025108` ở trạng thái `"terminated"` (chưa có tài khoản); `CB016` chưa liên kết tài khoản nhưng đã tồn tại tài khoản `cb016`; không có `CB998`; hệ thống có 4 vai trò (`ADMIN`, `TCCB`, `TCKT`, `EMPLOYEE`), không có `KHACH`. Chuỗi `E(60)` là email hợp lệ dài `256` ký tự.

*Đối chiếu mã nguồn với đặc tả (`RB1–RB6` và `X1–X3`):*
- `RB1` *(Nút "Hủy")*: xử lý trên giao diện trước khi gọi `createAccount(data)`.
- `RB2` *(câu 1–11 – bắt buộc `X1, X2, X3` và định dạng, độ dài `X1`)*: chuẩn hóa `email` và kiểm tra rỗng `X1` (câu `1–3`), bắt buộc `X2` (`4–5`), bắt buộc `X3` (`6–7`), định dạng `X1(1), X1(3)` qua `isValidEmail` (`8–9`) và tổng độ dài `X1(4)` `<= 255` (`10–11`); gặp lỗi đầu tiên thì `throw` và dừng.
- `RB3` *(câu 12–14 – `X1(2)` ↔ CSDL)*: chỉ khi `RB2` đạt mới truy vấn trùng `email` đã chuẩn hóa chữ thường (`12–14`).
- `RB4` *(câu 15–25 – `X2(1)–(4)` ↔ CSDL)*: lấy hồ sơ (`15`) rồi kiểm tra đúng thứ tự của Đặc tả và bảng quyết định `X2` (`C2 → C3 → C4 → C5`): hồ sơ tồn tại `X2(1)` (`16–17`), chưa thôi việc `X2(2)` (`18–19`), chưa liên kết tài khoản `X2(3)` (`20–21`), và `staffCode.toLowerCase()` chưa trùng `username` tài khoản khác `X2(4)` (`22–25`). Hồ sơ không tồn tại và hồ sơ đã liên kết dùng chung một thông báo như Đặc tả (câu `17` và `21`).
- `RB5` *(câu 26–28 – `X3(1)` ↔ CSDL)*: kiểm tra mã vai trò tồn tại trong 4 vai trò hệ thống (`26–28`).
- `RB6` *(câu 29–36 – lưu tài khoản, lịch sử và gửi email)*: sinh mật khẩu tạm, chèn tài khoản, liên kết hồ sơ và ghi lịch sử `CREATE` trước (`29–32`), sau đó mới gửi email (`33`); gửi email thất bại vẫn giữ tài khoản đã tạo và trả cảnh báo (`34–35`), thành công trả thông báo hoàn tất (`36`).

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

Hàm gồm 36 câu lệnh, gộp các khối tuần tự (`22,23` và `29..33`) cùng 12 điểm quyết định (`2, 4, 6, 8, 10, 13, 16, 18, 20, 24, 27, 34`) ứng với 24 nhánh Đúng/Sai; 11 lệnh `throw` và 2 lệnh `return` đều nối về đỉnh `end`.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: trống email"| n3[3]
    n2 -->|"S: có email"| n4{4}
    n4 -->|"Đ: chưa chọn HS"| n5[5]
    n4 -->|"S: có employeeId"| n6{6}
    n6 -->|"Đ: chưa chọn vai trò"| n7[7]
    n6 -->|"S: có roleCode"| n8{8}
    n8 -->|"Đ: sai định dạng"| n9[9]
    n8 -->|"S: đúng định dạng"| n10{10}
    n10 -->|"Đ: > 255 ký tự"| n11[11]
    n10 -->|"S: <= 255 ký tự"| n12[12]
    n12 --> n13{13}
    n13 -->|"Đ: email đã có"| n14[14]
    n13 -->|"S: email mới"| n15[15]
    n15 --> n16{16}
    n16 -->|"Đ: không có hồ sơ"| n17[17]
    n16 -->|"S: hồ sơ tồn tại"| n18{18}
    n18 -->|"Đ: đã thôi việc"| n19[19]
    n18 -->|"S: đang công tác"| n20{20}
    n20 -->|"Đ: đã liên kết TK"| n21[21]
    n20 -->|"S: chưa liên kết"| n2223["22,23"]
    n2223 --> n24{24}
    n24 -->|"Đ: trùng username"| n25[25]
    n24 -->|"S: username mới"| n26[26]
    n26 --> n27{27}
    n27 -->|"Đ: không có vai trò"| n28[28]
    n27 -->|"S: vai trò hợp lệ"| n2933["29..33"]
    n2933 --> n34{34}
    n34 -->|"Đ: gửi mail lỗi"| n35[35]
    n34 -->|"S: gửi mail thành công"| n36[36]
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n11 --> E
    n14 --> E
    n17 --> E
    n19 --> E
    n21 --> E
    n25 --> E
    n28 --> E
    n35 --> E
    n36 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 11 lệnh `throw` (`3, 5, 7, 9, 11, 14, 17, 19, 21, 25, 28`) và 2 lệnh `return` (`35, 36`) nằm trên 13 nhánh thoát khác nhau, nên cần 13 đường đi riêng (`Tc1 … Tc13`) để thực thi hết toàn bộ 36 câu lệnh. Câu `17` và `21` cùng thông báo nhưng là hai câu lệnh khác nhau, nên cần cả `Tc8` (hồ sơ không tồn tại) và `Tc13` (hồ sơ đã liên kết tài khoản).

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 18 → 20 → 22,23 → 24 → 26 → 27 → 29..33 → 34 → 36 → end | `email` = `"  Long.DV@TLU.edu.vn "`, `employeeId` = `CB010`, `roleCode` = `"EMPLOYEE"`, gửi mail thành công | "Tạo tài khoản thành công", `username = "cb010"`, lưu email `long.dv@tlu.edu.vn`, ghi audit log `CREATE` | Đúng như mong đợi |
| Tc2 | start → 1 → 2 → 3 → end | `email` = `"   "`, `employeeId` = `CB010`, `roleCode` = `"EMPLOYEE"` | Lỗi "Vui lòng nhập Email" | Đúng như mong đợi |
| Tc3 | start → 1 → 2 → 4 → 5 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `""`, `roleCode` = `"EMPLOYEE"` | Lỗi "Vui lòng chọn hồ sơ nhân sự" | Đúng như mong đợi |
| Tc4 | start → 1 → 2 → 4 → 6 → 7 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB010`, `roleCode` = `""` | Lỗi "Vui lòng chọn vai trò" | Đúng như mong đợi |
| Tc5 | start → 1 → 2 → 4 → 6 → 8 → 9 → end | `email` = `"long.dvtlu.edu.vn"`, `employeeId` = `CB010`, `roleCode` = `"EMPLOYEE"` | Lỗi "Email không đúng định dạng" | Đúng như mong đợi |
| Tc6 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → end | `email` = `E(60)` (256 ký tự), `employeeId` = `CB010`, `roleCode` = `"EMPLOYEE"` | Lỗi "Email không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc7 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 14 → end | `email` = `"Binh.TT@tlu.edu.vn"` (trùng khác hoa/thường), `employeeId` = `CB010`, `roleCode` = `"EMPLOYEE"` | Lỗi "Email đã tồn tại" | Đúng như mong đợi |
| Tc8 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 17 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB998` (không có), `roleCode` = `"EMPLOYEE"` | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi |
| Tc9 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 18 → 19 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB2025108` (`terminated`), `roleCode` = `"EMPLOYEE"` | Lỗi "Không thể tạo tài khoản cho nhân sự đã thôi việc" | Đúng như mong đợi |
| Tc10 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 18 → 20 → 22,23 → 24 → 25 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB016` (đã có TK `cb016`), `roleCode` = `"EMPLOYEE"` | Lỗi "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác" | Đúng như mong đợi |
| Tc11 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 18 → 20 → 22,23 → 24 → 26 → 27 → 28 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB010`, `roleCode` = `"KHACH"` | Lỗi "Vai trò không hợp lệ" | Đúng như mong đợi |
| Tc12 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 18 → 20 → 22,23 → 24 → 26 → 27 → 29..33 → 34 → 35 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB010`, `roleCode` = `"EMPLOYEE"`, dịch vụ gửi mail lỗi | "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau.", vẫn lưu tài khoản & audit log | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 18 → 20 → 21 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB004` (đã có tài khoản `cb004`), `roleCode` = `"EMPLOYEE"` | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi |

*Kết luận C1:* bộ 13 ca **{Tc1 … Tc13}** phủ 36/36 câu lệnh, đạt **C1 = 100%**.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* mỗi điểm quyết định trong 12 điểm (`2, 4, 6, 8, 10, 13, 16, 18, 20, 24, 27, 34`) đều rẽ ra một nhánh thoát riêng ở nhánh Đúng và chỉ đi tiếp ở nhánh Sai (riêng điểm `34` rẽ ra 2 lệnh `return` ở hai nhánh). Do đó 13 đường đi ở C1 đã đi qua đủ cả 24 nhánh.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!email` | Tc2 | Tc1, Tc3..Tc13 |
| 4 | `!data.employeeId` | Tc3 | Tc1, Tc4..Tc13 |
| 6 | `!data.roleCode` | Tc4 | Tc1, Tc5..Tc13 |
| 8 | `!isValidEmail(email)` | Tc5 | Tc1, Tc6..Tc13 |
| 10 | `email.length > 255` | Tc6 | Tc1, Tc7..Tc13 |
| 13 | `existing` | Tc7 | Tc1, Tc8..Tc13 |
| 16 | `!employee` | Tc8 | Tc1, Tc9..Tc13 |
| 18 | `employee.workStatus === "terminated"` | Tc9 | Tc1, Tc10..Tc13 |
| 20 | `employee.userId` | Tc13 | Tc1, Tc10..Tc12 |
| 24 | `dupUser` | Tc10 | Tc1, Tc11, Tc12 |
| 27 | `!role` | Tc11 | Tc1, Tc12 |
| 34 | `!sent` | Tc12 | Tc1 |

*Bảng ca kiểm thử C2 (tách riêng cho độ đo phủ nhánh):*

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 18 → 20 → 22,23 → 24 → 26 → 27 → 29..33 → 34 → 36 → end | `email` = `"  Long.DV@TLU.edu.vn "`, `employeeId` = `CB010`, `roleCode` = `"EMPLOYEE"`, gửi mail thành công | "Tạo tài khoản thành công", `username = "cb010"`, lưu email `long.dv@tlu.edu.vn`, ghi audit log `CREATE` | Đúng như mong đợi |
| Tc2 | start → 1 → 2 → 3 → end | `email` = `"   "`, `employeeId` = `CB010`, `roleCode` = `"EMPLOYEE"` | Lỗi "Vui lòng nhập Email" | Đúng như mong đợi |
| Tc3 | start → 1 → 2 → 4 → 5 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `""`, `roleCode` = `"EMPLOYEE"` | Lỗi "Vui lòng chọn hồ sơ nhân sự" | Đúng như mong đợi |
| Tc4 | start → 1 → 2 → 4 → 6 → 7 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB010`, `roleCode` = `""` | Lỗi "Vui lòng chọn vai trò" | Đúng như mong đợi |
| Tc5 | start → 1 → 2 → 4 → 6 → 8 → 9 → end | `email` = `"long.dvtlu.edu.vn"`, `employeeId` = `CB010`, `roleCode` = `"EMPLOYEE"` | Lỗi "Email không đúng định dạng" | Đúng như mong đợi |
| Tc6 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → end | `email` = `E(60)` (256 ký tự), `employeeId` = `CB010`, `roleCode` = `"EMPLOYEE"` | Lỗi "Email không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc7 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 14 → end | `email` = `"Binh.TT@tlu.edu.vn"` (trùng khác hoa/thường), `employeeId` = `CB010`, `roleCode` = `"EMPLOYEE"` | Lỗi "Email đã tồn tại" | Đúng như mong đợi |
| Tc8 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 17 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB998` (không có), `roleCode` = `"EMPLOYEE"` | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi |
| Tc9 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 18 → 19 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB2025108` (`terminated`), `roleCode` = `"EMPLOYEE"` | Lỗi "Không thể tạo tài khoản cho nhân sự đã thôi việc" | Đúng như mong đợi |
| Tc10 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 18 → 20 → 22,23 → 24 → 25 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB016` (đã có TK `cb016`), `roleCode` = `"EMPLOYEE"` | Lỗi "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác" | Đúng như mong đợi |
| Tc11 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 18 → 20 → 22,23 → 24 → 26 → 27 → 28 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB010`, `roleCode` = `"KHACH"` | Lỗi "Vai trò không hợp lệ" | Đúng như mong đợi |
| Tc12 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 18 → 20 → 22,23 → 24 → 26 → 27 → 29..33 → 34 → 35 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB010`, `roleCode` = `"EMPLOYEE"`, dịch vụ gửi mail lỗi | "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau.", vẫn lưu tài khoản & audit log | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 18 → 20 → 21 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB004` (đã có tài khoản `cb004`), `roleCode` = `"EMPLOYEE"` | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi |

*Kết luận C2:* bộ 13 ca **{Tc1 … Tc13}** phủ 24/24 nhánh, đạt **C2 = 100%**.

**e) Độ đo C3 – bao phủ điều kiện con**

*Đồ thị dòng điều khiển ứng với C3:* hàm không có điều kiện phức hợp (`&&`, `||`). Ba ràng buộc `X2(1)`, `X2(2)`, `X2(3)` được kiểm tra bằng ba câu `if` riêng (`16`, `18`, `20`) theo đúng thứ tự của Đặc tả, nên mỗi điểm quyết định chỉ có một điều kiện con. Toàn hàm có **12 điều kiện con** (tương ứng 24 giá trị Đ/S cần phủ) và đồ thị ứng với C3 trùng với đồ thị ở mục b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|Đ| n3[3]
    n2 -->|S| n4{4}
    n4 -->|Đ| n5[5]
    n4 -->|S| n6{6}
    n6 -->|Đ| n7[7]
    n6 -->|S| n8{8}
    n8 -->|Đ| n9[9]
    n8 -->|S| n10{10}
    n10 -->|Đ| n11[11]
    n10 -->|S| n12[12]
    n12 --> n13{13}
    n13 -->|Đ| n14[14]
    n13 -->|S| n15[15]
    n15 --> n16{"16: !employee"}
    n16 -->|Đ| n17[17]
    n16 -->|S| n18{"18: terminated"}
    n18 -->|Đ| n19[19]
    n18 -->|S| n20{"20: employee.userId"}
    n20 -->|Đ| n21[21]
    n20 -->|S| n2223["22,23"]
    n2223 --> n24{24}
    n24 -->|Đ| n25[25]
    n24 -->|S| n26[26]
    n26 --> n27{27}
    n27 -->|Đ| n28[28]
    n27 -->|S| n2933["29..33"]
    n2933 --> n34{34}
    n34 -->|Đ| n35[35]
    n34 -->|S| n36[36]
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n11 --> E
    n14 --> E
    n17 --> E
    n19 --> E
    n21 --> E
    n25 --> E
    n28 --> E
    n35 --> E
    n36 --> E
```

*Cách sinh ca kiểm thử:* vì mỗi điều kiện con cũng là một điểm quyết định, bộ 13 ca ở mục d đã cho mỗi điều kiện con nhận cả giá trị Đúng và Sai; không cần bổ sung ca.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2 | `!email` | Tc2 | Tc1, Tc3..Tc13 |
| 4 | `!data.employeeId` | Tc3 | Tc1, Tc4..Tc13 |
| 6 | `!data.roleCode` | Tc4 | Tc1, Tc5..Tc13 |
| 8 | `!isValidEmail(email)` | Tc5 | Tc1, Tc6..Tc13 |
| 10 | `email.length > 255` | Tc6 | Tc1, Tc7..Tc13 |
| 13 | `existing` | Tc7 | Tc1, Tc8..Tc13 |
| 16 | `!employee` | Tc8 | Tc1, Tc9..Tc13 |
| 18 | `employee.workStatus === "terminated"` | Tc9 | Tc1, Tc10..Tc13 |
| 20 | `employee.userId` | Tc13 | Tc1, Tc10..Tc12 |
| 24 | `dupUser` | Tc10 | Tc1, Tc11, Tc12 |
| 27 | `!role` | Tc11 | Tc1, Tc12 |
| 34 | `!sent` | Tc12 | Tc1 |

*Kết luận C3:* bộ 13 ca **{Tc1 … Tc13}** (trùng bộ ca ở mục c, d) phủ 24/24 giá trị điều kiện con, đạt **C3 = 100%**.

**f) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* tách từng câu lệnh thành 1 đỉnh (không gộp như CFG) và thêm đỉnh `1` làm `def` của tham số `data`, nên đỉnh `2 … 37` tương ứng với câu `1 … 36` ở mục a. Các đỉnh `if` là đỉnh `Null` (`def = {}`, `c-use = {}`), biến điều kiện đặt ở `p-use` của hai cạnh ra. Đỉnh kết thúc là 4, 6, 8, 10, 12, 15, 18, 20, 22, 26, 29 (`throw`) và 36, 37 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `data` – def tham số |
| 2 | `const email = data.email.trim().toLowerCase()` (câu 1) |
| 3 | `if (!email)` (câu 2) |
| 4 | `throw new Error("Vui lòng nhập Email")` (câu 3) |
| 5 | `if (!data.employeeId)` (câu 4) |
| 6 | `throw new Error("Vui lòng chọn hồ sơ nhân sự")` (câu 5) |
| 7 | `if (!data.roleCode)` (câu 6) |
| 8 | `throw new Error("Vui lòng chọn vai trò")` (câu 7) |
| 9 | `if (!isValidEmail(email))` (câu 8) |
| 10 | `throw new Error("Email không đúng định dạng")` (câu 9) |
| 11 | `if (email.length > 255)` (câu 10) |
| 12 | `throw new Error("Email không được vượt quá 255 ký tự")` (câu 11) |
| 13 | `const existing = await db.findUserByEmail(email)` (câu 12) |
| 14 | `if (existing)` (câu 13) |
| 15 | `throw new Error("Email đã tồn tại")` (câu 14) |
| 16 | `const employee = await db.findEmployee(data.employeeId)` (câu 15) |
| 17 | `if (!employee)` (câu 16) |
| 18 | `throw ...` (câu 17) |
| 19 | `if (employee.workStatus === "terminated")` (câu 18) |
| 20 | `throw ...` (câu 19) |
| 21 | `if (employee.userId)` (câu 20) |
| 22 | `throw ...` (câu 21) |
| 23 | `const username = employee.staffCode.toLowerCase()` (câu 22) |
| 24 | `const dupUser = await db.findUserByUsername(username)` (câu 23) |
| 25 | `if (dupUser)` (câu 24) |
| 26 | `throw ...` (câu 25) |
| 27 | `const role = await db.findRole(data.roleCode)` (câu 26) |
| 28 | `if (!role)` (câu 27) |
| 29 | `throw new Error("Vai trò không hợp lệ")` (câu 28) |
| 30 | `const tempPassword = generateTempPassword()` (câu 29) |
| 31 | `const user = await db.insertUser(email, username, employee.id, role, tempPassword, "active")` (câu 30) |
| 32 | `await db.linkEmployee(employee.id, user.id)` (câu 31) |
| 33 | `await db.insertAuditLog(user.id, "CREATE")` (câu 32) |
| 34 | `const sent = await mailer.sendTempPassword(email, tempPassword)` (câu 33) |
| 35 | `if (!sent)` (câu 34) |
| 36 | `return { username, message: "Tài khoản đã được tạo nhưng không thể gửi email..." }` (câu 35) |
| 37 | `return { username, message: "Tạo tài khoản thành công" }` (câu 36) |

```mermaid
flowchart TD
    n1["1: data"] --> n2["2: email = data.email.trim().toLowerCase()"]
    n2 --> n3{"3: Null"}
    n3 -->|"!email"| n4(["4: throw"])
    n3 -->|"email"| n5{"5: Null"}
    n5 -->|"!data.employeeId"| n6(["6: throw"])
    n5 -->|"data.employeeId"| n7{"7: Null"}
    n7 -->|"!data.roleCode"| n8(["8: throw"])
    n7 -->|"data.roleCode"| n9{"9: Null"}
    n9 -->|"!isValidEmail(email)"| n10(["10: throw"])
    n9 -->|"isValidEmail(email)"| n11{"11: Null"}
    n11 -->|"email.length > 255"| n12(["12: throw"])
    n11 -->|"email.length <= 255"| n13["13: existing = findUserByEmail(email)"]
    n13 --> n14{"14: Null"}
    n14 -->|"existing"| n15(["15: throw"])
    n14 -->|"!existing"| n16["16: employee = findEmployee(data.employeeId)"]
    n16 --> n17{"17: Null"}
    n17 -->|"!employee"| n18(["18: throw"])
    n17 -->|"employee"| n19{"19: Null"}
    n19 -->|"terminated"| n20(["20: throw"])
    n19 -->|"!terminated"| n21{"21: Null"}
    n21 -->|"employee.userId"| n22(["22: throw"])
    n21 -->|"!employee.userId"| n23["23: username = staffCode.toLowerCase()"]
    n23 --> n24["24: dupUser = findUserByUsername(username)"]
    n24 --> n25{"25: Null"}
    n25 -->|"dupUser"| n26(["26: throw"])
    n25 -->|"!dupUser"| n27["27: role = findRole(data.roleCode)"]
    n27 --> n28{"28: Null"}
    n28 -->|"!role"| n29(["29: throw"])
    n28 -->|"role"| n30["30: tempPassword = generateTempPassword()"]
    n30 --> n31["31: user = insertUser(...)"]
    n31 --> n32["32: linkEmployee(employee.id, user.id)"]
    n32 --> n33["33: insertAuditLog(user.id, 'CREATE')"]
    n33 --> n34["34: sent = sendTempPassword(email, tempPassword)"]
    n34 --> n35{"35: Null"}
    n35 -->|"!sent"| n36(["36: return fail-mail"])
    n35 -->|"sent"| n37(["37: return ok"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {data} | {} |
| 2 | {email} | {data} |
| 3..12, 14..15, 17..22, 25..26, 28..29, 35 | {} | {} |
| 13 | {existing} | {email} |
| 16 | {employee} | {data} |
| 23 | {username} | {employee} |
| 24 | {dupUser} | {username} |
| 27 | {role} | {data} |
| 30 | {tempPassword} | {} |
| 31 | {user} | {email, username, employee, role, tempPassword} |
| 32 | {} | {employee, user} |
| 33 | {} | {user} |
| 34 | {sent} | {email, tempPassword} |
| 36, 37 | {} | {username} |

*Bảng 2 – điều kiện và p-use của các cạnh:*

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (1, 2), (2, 3), (13, 14), (16, 17), (23, 24), (24, 25), (27, 28), (30, 31), (31, 32), (32, 33), (33, 34), (34, 35) | `True` | {} |
| (3, 4) / (3, 5) | `!email` / `~(!email)` | {email} |
| (5, 6) / (5, 7) | `!data.employeeId` / `~(!data.employeeId)` | {data} |
| (7, 8) / (7, 9) | `!data.roleCode` / `~(!data.roleCode)` | {data} |
| (9, 10) / (9, 11) | `!isValidEmail(email)` / `~(!isValidEmail(email))` | {email} |
| (11, 12) / (11, 13) | `email.length > 255` / `~(email.length > 255)` | {email} |
| (14, 15) / (14, 16) | `existing` / `~existing` | {existing} |
| (17, 18) / (17, 19) | `!employee` / `~(!employee)` | {employee} |
| (19, 20) / (19, 21) | `employee.workStatus === "terminated"` / `~(employee.workStatus === "terminated")` | {employee} |
| (21, 22) / (21, 23) | `employee.userId` / `~employee.userId` | {employee} |
| (25, 26) / (25, 27) | `dupUser` / `~dupUser` | {dupUser} |
| (28, 29) / (28, 30) | `!role` / `~(!role)` | {role} |
| (35, 36) / (35, 37) | `!sent` / `~(!sent)` | {sent} |

*Các biến:* hàm có **10 biến** – `data` (1), `email` (2), `existing` (13), `employee` (16), `username` (23), `dupUser` (24), `role` (27), `tempPassword` (30), `user` (31), `sent` (34).

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | data | 1 | c-use đỉnh 2 | 1-2 |
| 2 | data | 1 | p-use (5,6) / (5,7) | 1-2-3-5-6 / 1-2-3-5-7 |
| 3 | data | 1 | p-use (7,8) / (7,9) | 1-2-3-5-7-8 / 1-2-3-5-7-9 |
| 4 | data | 1 | c-use đỉnh 16 | 1-2-3-5-7-9-11-13-14-16 |
| 5 | data | 1 | c-use đỉnh 27 | 1-2-3-5-7-9-11-13-14-16-17-19-21-23-24-25-27 |
| 6 | email | 2 | p-use (3,4) / (3,5) | 2-3-4 / 2-3-5 |
| 7 | email | 2 | p-use (9,10) / (9,11) | 2-3-5-7-9-10 / 2-3-5-7-9-11 |
| 8 | email | 2 | p-use (11,12) / (11,13) | 2-3-5-7-9-11-12 / 2-3-5-7-9-11-13 |
| 9 | email | 2 | c-use đỉnh 13 | 2-3-5-7-9-11-13 |
| 10 | email | 2 | c-use đỉnh 31 | 2-3-5-7-9-11-13-14-16-17-19-21-23-24-25-27-28-30-31 |
| 11 | email | 2 | c-use đỉnh 34 | 2-3-5-7-9-11-13-14-16-17-19-21-23-24-25-27-28-30-31-32-33-34 |
| 12 | existing | 13 | p-use (14,15) / (14,16) | 13-14-15 / 13-14-16 |
| 13 | employee | 16 | p-use (17,18) / (17,19) | 16-17-18 / 16-17-19 |
| 14 | employee | 16 | p-use (19,20) / (19,21) | 16-17-19-20 / 16-17-19-21 |
| 15 | employee | 16 | p-use (21,22) / (21,23) | 16-17-19-21-22 / 16-17-19-21-23 |
| 16 | employee | 16 | c-use đỉnh 23 | 16-17-19-21-23 |
| 17 | employee | 16 | c-use đỉnh 31 | 16-17-19-21-23-24-25-27-28-30-31 |
| 18 | employee | 16 | c-use đỉnh 32 | 16-17-19-21-23-24-25-27-28-30-31-32 |
| 19 | username | 23 | c-use đỉnh 24 | 23-24 |
| 20 | username | 23 | c-use đỉnh 31 | 23-24-25-27-28-30-31 |
| 21 | username | 23 | c-use đỉnh 36 | 23-24-25-27-28-30-31-32-33-34-35-36 |
| 22 | username | 23 | c-use đỉnh 37 | 23-24-25-27-28-30-31-32-33-34-35-37 |
| 23 | dupUser | 24 | p-use (25,26) / (25,27) | 24-25-26 / 24-25-27 |
| 24 | role | 27 | p-use (28,29) / (28,30) | 27-28-29 / 27-28-30 |
| 25 | role | 27 | c-use đỉnh 31 | 27-28-30-31 |
| 26 | tempPassword | 30 | c-use đỉnh 31 | 30-31 |
| 27 | tempPassword | 30 | c-use đỉnh 34 | 30-31-32-33-34 |
| 28 | user | 31 | c-use đỉnh 32 | 31-32 |
| 29 | user | 31 | c-use đỉnh 33 | 31-32-33 |
| 30 | sent | 34 | p-use (35,36) / (35,37) | 34-35-36 / 34-35-37 |

Không biến nào bị gán lại sau lần gán đầu nên mọi đường đều def-clear; không có bất thường dòng dữ liệu; hàm không có vòng lặp nên mọi đường từ đỉnh 1 tới đỉnh kết thúc đều khả thi.

*Complete-path* (từ đỉnh 1 tới đỉnh kết thúc):
- **P1** = 1-2-3-5-7-9-11-13-14-16-17-19-21-23-24-25-27-28-30-31-32-33-34-35-37 (Tạo tài khoản & gửi mail thành công)
- **P2** = 1-2-3-4 (Trống email)
- **P3** = 1-2-3-5-6 (Chưa chọn hồ sơ)
- **P4** = 1-2-3-5-7-8 (Chưa chọn vai trò)
- **P5** = 1-2-3-5-7-9-10 (Email sai định dạng)
- **P6** = 1-2-3-5-7-9-11-12 (Email > 255 ký tự)
- **P7** = 1-2-3-5-7-9-11-13-14-15 (Email đã tồn tại)
- **P8** = 1-2-3-5-7-9-11-13-14-16-17-18 (Hồ sơ không tồn tại)
- **P9** = 1-2-3-5-7-9-11-13-14-16-17-19-20 (Nhân sự đã thôi việc)
- **P10** = 1-2-3-5-7-9-11-13-14-16-17-19-21-23-24-25-26 (Trùng username)
- **P11** = 1-2-3-5-7-9-11-13-14-16-17-19-21-23-24-25-27-28-29 (Vai trò không hợp lệ)
- **P12** = 1-2-3-5-7-9-11-13-14-16-17-19-21-23-24-25-27-28-30-31-32-33-34-35-36 (Tạo tài khoản thành công nhưng gửi mail thất bại)
- **P13** = 1-2-3-5-7-9-11-13-14-16-17-19-21-22 (Hồ sơ đã liên kết tài khoản)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `data` | {P1}: `P1` đi qua đường `1-2` (def tại 1 tới sử dụng đầu tiên tại đỉnh 2). | {P1}: `P1` đi thẳng tới cuối hàm nên phủ đủ cả 3 `c-use` tại 2, 16, 27. | {P1, P3, P4}: `P3` phủ `(5,6)`, `P4` phủ `(7,8)`, `P1` phủ `(5,7)` và `(7,9)`. | {P1, P3, P4}: không có nhánh song song ở giữa nên mỗi cặp `def–use` chỉ có 1 `du-path` duy nhất, trùng tập All-p-uses. |
| `email` | {P1}: `P1` qua `2-3-5-..-13` tới sử dụng của `email`. | {P1}: `P1` đi qua đủ 3 đỉnh `c-use` tại 13, 31, 34. | {P1, P2, P5, P6}: `P2` phủ `(3,4)`, `P5` phủ `(9,10)`, `P6` phủ `(11,12)`, `P1` phủ `(3,5)`, `(9,11)`, `(11,13)`. | {P1, P2, P5, P6}: mỗi cặp `def–use` chỉ có 1 `du-path` duy nhất nên tập All-p-uses đã phủ đủ All-du-paths. |
| `existing` | {P1}: `P1` đi qua đường `13-14-16`. | không áp dụng – chỉ kiểm tra ở `if` (không có `c-use`). | {P1, P7}: `P1` phủ `(14,16)` (`~existing`), `P7` phủ `(14,15)` (`existing`). | {P1, P7}: có đúng 2 `du-path` đơn `13-14-15` và `13-14-16`. |
| `employee` | {P1}: `P1` đi qua `16-17-19-21-23` tới `c-use` đầu tiên tại 23. | {P1}: `P1` đi qua đủ cả 3 đỉnh `c-use` tại 23, 31, 32. | {P1, P8, P9, P13}: `P8` phủ `(17,18)`, `P9` phủ `(19,20)`, `P13` phủ `(21,22)`, `P1` phủ `(17,19)`, `(19,21)` và `(21,23)`. | {P1, P8, P9, P13}: mỗi cặp `def–use` của `employee` chỉ có 1 `du-path` duy nhất. |
| `username` | {P1}: `P1` đi qua đường `23-24`. | {P1, P12}: `P1` tới đỉnh 24, 31, 37 (gửi mail thành công); phải thêm `P12` để tới đỉnh 36 (gửi mail thất bại). | không áp dụng – `username` không xuất hiện trong điều kiện rẽ nhánh (`p-use`). | {P1, P12}: hai nhánh thoát cuối tại 36 và 37 tạo ra 2 `du-path` riêng từ đỉnh 23. |
| `dupUser` | {P1}: `P1` đi qua đường `24-25-27`. | không áp dụng – chỉ kiểm tra điều kiện ở `if` (không có `c-use`). | {P1, P10}: `P1` phủ `(25,27)` (`~dupUser`), `P10` phủ `(25,26)` (`dupUser`). | {P1, P10}: có đúng 2 `du-path` đơn `24-25-26` và `24-25-27`. |
| `role` | {P1}: `P1` đi qua `27-28-30-31`. | {P1}: `P1` tới đỉnh `c-use` duy nhất là 31. | {P1, P11}: `P1` phủ `(28,30)` (`role`), `P11` phủ `(28,29)` (`!role`). | {P1, P11}: phủ cả 2 nhánh rẽ tại 28 và đường tới 31. |
| `tempPassword` | {P1}: `P1` đi qua đường `30-31`. | {P1}: `P1` đi qua đủ cả 2 đỉnh `c-use` tại 31 và 34. | không áp dụng – không xuất hiện trong điều kiện rẽ nhánh (`p-use`). | {P1}: chỉ có 2 `du-path` đơn đều nằm trọn trên `P1`. |
| `user` | {P1}: `P1` đi qua đường `31-32`. | {P1}: `P1` đi qua đủ cả 2 đỉnh `c-use` tại 32 và 33. | không áp dụng – không xuất hiện trong điều kiện rẽ nhánh (`p-use`). | {P1}: cả 2 `du-path` tới 32 và 33 đều nằm trên `P1`. |
| `sent` | {P1}: `P1` đi qua đường `34-35-37`. | không áp dụng – chỉ kiểm tra điều kiện ở `if` (không có `c-use`). | {P1, P12}: `P1` phủ `(35,37)` (`sent`), `P12` phủ `(35,36)` (`!sent`). | {P1, P12}: có đúng 2 `du-path` đơn `34-35-36` và `34-35-37`. |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:* lấy hội điều kiện các cạnh dọc theo từng đường `P1 … P13`, rút gọn tương đương sang dạng khẳng định rồi đối chiếu dữ liệu mẫu để chọn nghiệm.

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `email && data.employeeId && data.roleCode && isValidEmail(email) && email.length <= 255 && !existing && employee && workStatus !== "terminated" && !employee.userId && !dupUser && role && sent` | `"  Long.DV@TLU.edu.vn "`, `CB010`, `"EMPLOYEE"`, mail OK |
| P2 | `!email` | `"   "`, `CB010`, `"EMPLOYEE"` |
| P3 | `email && !data.employeeId` | `"long.dv@tlu.edu.vn"`, `""`, `"EMPLOYEE"` |
| P4 | `email && data.employeeId && !data.roleCode` | `"long.dv@tlu.edu.vn"`, `CB010`, `""` |
| P5 | `email && data.employeeId && data.roleCode && !isValidEmail(email)` | `"long.dvtlu.edu.vn"`, `CB010`, `"EMPLOYEE"` |
| P6 | `email && data.employeeId && data.roleCode && isValidEmail(email) && email.length > 255` | `E(60)` (256 ký tự), `CB010`, `"EMPLOYEE"` |
| P7 | `email && data.employeeId && data.roleCode && isValidEmail(email) && email.length <= 255 && existing` | `"Binh.TT@tlu.edu.vn"`, `CB010`, `"EMPLOYEE"` |
| P8 | `... && !existing && !employee` | `"long.dv@tlu.edu.vn"`, `CB998`, `"EMPLOYEE"` |
| P9 | `... && !existing && employee && workStatus === "terminated"` | `"long.dv@tlu.edu.vn"`, `CB2025108`, `"EMPLOYEE"` |
| P10 | `... && !terminated && !employee.userId && dupUser` | `"long.dv@tlu.edu.vn"`, `CB016`, `"EMPLOYEE"` |
| P11 | `... && !dupUser && !role` | `"long.dv@tlu.edu.vn"`, `CB010`, `"KHACH"` |
| P12 | `... && role && !sent` | `"long.dv@tlu.edu.vn"`, `CB010`, `"EMPLOYEE"`, mail lỗi |
| P13 | `... && !existing && employee && workStatus !== "terminated" && employee.userId` | `"long.dv@tlu.edu.vn"`, `CB004`, `"EMPLOYEE"` |

| Mã ca | Đường đi | Đầu vào chính | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
|---|---|---|---|---|---|
| DF1 | P1 | `"  Long.DV@TLU.edu.vn "`, `CB010`, `"EMPLOYEE"` | "Tạo tài khoản thành công" | Đúng như mong đợi | All-defs cả 10 biến; All-c-uses `data, email, employee, role, tempPassword, user`; p-use (35,37) |
| DF2 | P2 | `"   "`, `CB010`, `"EMPLOYEE"` | Lỗi "Vui lòng nhập Email" | Đúng như mong đợi | p-use (3,4) của `email` |
| DF3 | P3 | `"long.dv@tlu.edu.vn"`, `""`, `"EMPLOYEE"` | Lỗi "Vui lòng chọn hồ sơ nhân sự" | Đúng như mong đợi | p-use (5,6) của `data` |
| DF4 | P4 | `"long.dv@tlu.edu.vn"`, `CB010`, `""` | Lỗi "Vui lòng chọn vai trò" | Đúng như mong đợi | All-p-uses còn lại của `data` (7,8) |
| DF5 | P5 | `"long.dvtlu.edu.vn"`, `CB010`, `"EMPLOYEE"` | Lỗi "Email không đúng định dạng" | Đúng như mong đợi | p-use (9,10) của `email` |
| DF6 | P6 | `E(60)` (256 ký tự), `CB010`, `"EMPLOYEE"` | Lỗi "Email không được vượt quá 255 ký tự" | Đúng như mong đợi | All-p-uses còn lại của `email` (11,12) |
| DF7 | P7 | `"Binh.TT@tlu.edu.vn"`, `CB010`, `"EMPLOYEE"` | Lỗi "Email đã tồn tại" | Đúng như mong đợi | All-p-uses còn lại của `existing` (14,15) |
| DF8 | P8 | `"long.dv@tlu.edu.vn"`, `CB998`, `"EMPLOYEE"` | Lỗi hồ sơ không tồn tại (thông báo chung) | Đúng như mong đợi | p-use (17,18) của `employee` |
| DF9 | P9 | `"long.dv@tlu.edu.vn"`, `CB2025108`, `"EMPLOYEE"` | Lỗi nhân sự đã thôi việc | Đúng như mong đợi | p-use (19,20) của `employee` |
| DF10 | P10 | `"long.dv@tlu.edu.vn"`, `CB016`, `"EMPLOYEE"` | Lỗi trùng tên đăng nhập | Đúng như mong đợi | All-p-uses còn lại của `dupUser` (25,26) |
| DF11 | P11 | `"long.dv@tlu.edu.vn"`, `CB010`, `"KHACH"` | Lỗi "Vai trò không hợp lệ" | Đúng như mong đợi | All-p-uses còn lại của `role` (28,29) |
| DF12 | P12 | `"long.dv@tlu.edu.vn"`, `CB010`, `"EMPLOYEE"`, mail lỗi | Tạo thành công nhưng báo gửi mail thất bại | Đúng như mong đợi | All-c-uses còn lại của `username` (đỉnh 36); All-p-uses còn lại của `sent` (35,36) |
| DF13 | P13 | `"long.dv@tlu.edu.vn"`, `CB004`, `"EMPLOYEE"` | Lỗi hồ sơ đã liên kết tài khoản (thông báo chung) | Đúng như mong đợi | All-p-uses còn lại của `employee` (21,22) |

*Kết luận dòng dữ liệu:* bộ 13 ca **{DF1 … DF13}** (trùng `Tc1 … Tc13`) đạt **All-du-paths** cho cả 10 biến, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.6: GHI NHẬN ĐÁNH GIÁ CHO NHÂN SỰ

*Hàm được phân tích (mã đầy đủ theo đặc tả UC 1.6):* `createEvaluation(employeeId, data, actorUserId)` – kiểm tra nhân sự, rẽ nhánh kiểm tra thông tin Khen thưởng / Kỷ luật theo đúng thứ tự `RB3` với thông báo lỗi riêng cho từng trường, kiểm tra ngày quyết định (`RB4`), số tiền thưởng (`RB5`), trùng số quyết định (`RB6`), lưu cài đặt hiển thị (`X8`) và lịch sử (`RB7`). Điểm cuối API tham chiếu: `POST /api/employees/:employeeId/evaluations`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function createEvaluation(employeeId, data, actorUserId) {
  const empId = employeeId.trim();                                          // 1
  if (!empId)                                                               // 2
    throw new Error("Vui lòng nhập mã nhân sự");                            // 3
  const employee = await db.findEmployeeById(empId);                        // 4
  if (!employee)                                                            // 5
    throw new Error("Không tìm thấy nhân sự");                              // 6
  if (employee.workStatus === "terminated")                                 // 7
    throw new Error("Không thể ghi nhận đánh giá cho nhân sự đã thôi việc."); // 8
  if (data.evalType === "REWARD") {                                         // 9
    const rewardType = data.rewardType.trim();                              // 10
    if (!rewardType)                                                        // 11
      throw new Error("Loại khen thưởng không được để trống");              // 12
    if (rewardType.length > 255)                                            // 13
      throw new Error("Loại khen thưởng không được vượt quá 255 ký tự");    // 14
    const content = data.content.trim();                                    // 15
    if (!content)                                                           // 16
      throw new Error("Nội dung không được để trống");                      // 17
    const rewardName = data.rewardName.trim();                              // 18
    if (!rewardName)                                                        // 19
      throw new Error("Tên khen thưởng không được để trống");               // 20
    if (rewardName.length > 255)                                            // 21
      throw new Error("Tên đánh giá không được vượt quá 255 ký tự");        // 22
  } else {
    const disciplineName = data.disciplineName.trim();                      // 23
    if (!disciplineName)                                                    // 24
      throw new Error("Tên kỷ luật không được để trống");                   // 25
    if (disciplineName.length > 255)                                        // 26
      throw new Error("Tên đánh giá không được vượt quá 255 ký tự");        // 27
  }
  const decisionOn = data.decisionOn.trim();                                // 28
  if (!decisionOn)                                                          // 29
    throw new Error("Ngày quyết định không được để trống");                 // 30
  if (!isValidDate(decisionOn))                                             // 31
    throw new Error("Ngày quyết định không hợp lệ");                        // 32
  if (decisionOn < employee.hiredOn)                                        // 33
    throw new Error("Ngày quyết định không được trước ngày tuyển dụng của nhân sự"); // 34
  if (decisionOn > db.today())                                              // 35
    throw new Error("Ngày quyết định không được sau ngày hiện tại");        // 36
  if (data.evalType === "REWARD") {                                         // 37
    const decisionNo = data.decisionNo.trim();                              // 38
    if (!decisionNo)                                                        // 39
      throw new Error("Số quyết định không được để trống");                 // 40
    if (decisionNo.length > 50)                                             // 41
      throw new Error("Số quyết định không được vượt quá 50 ký tự");        // 42
    const rawAmount = data.rewardAmount.trim();                             // 43
    if (rawAmount !== "") {                                                 // 44
      if (!isValidAmount(rawAmount))                                        // 45
        throw new Error("Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân"); // 46
      if (data.rewardType.trim() === "Khen thưởng tinh thần" && Number(rawAmount) > 0) // 47
        throw new Error("Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"); // 48
    }
    const year = decisionOn.slice(0, 4);                                    // 49
    const dup = await db.findEvaluationByDecision(empId, decisionNo, year); // 50
    if (dup)                                                                // 51
      throw new Error(`Số quyết định "${decisionNo}" đã tồn tại trong năm ${year}. Vui lòng sử dụng số quyết định khác.`); // 52
  } else {
    const disciplineType = data.disciplineType.trim();                      // 53
    if (!disciplineType)                                                    // 54
      throw new Error("Loại kỷ luật không được để trống");                  // 55
    if (disciplineType.length > 255)                                        // 56
      throw new Error("Loại kỷ luật không được vượt quá 255 ký tự");        // 57
    const reason = data.reason.trim();                                      // 58
    if (!reason)                                                            // 59
      throw new Error("Lý do không được để trống");                         // 60
    const actionForm = data.actionForm.trim();                              // 61
    if (!actionForm)                                                        // 62
      throw new Error("Hình thức xử lý không được để trống");               // 63
    if (actionForm.length > 255)                                            // 64
      throw new Error("Hình thức xử lý không được vượt quá 255 ký tự");     // 65
  }
  const saved = await db.insertEvaluation(empId, data, data.showToEmployee, data.showToFinance); // 66
  await db.insertAuditLog(actorUserId, "CREATE", saved.id);                 // 67
  return {
    id: saved.id,
    evalType: data.evalType,
    message: data.evalType === "REWARD" ? "Ghi nhận khen thưởng thành công" : "Ghi nhận kỷ luật thành công",
  };                                                                        // 68
}
```

*Ghi chú:* Ngày biểu mẫu nhập dạng `dd/mm/yyyy` được chuẩn hóa sang ISO `yyyy-mm-dd` khi truyền vào hàm (`09/10/2026` → `"2026-10-09"`, `db.today()` = `"2026-10-09"`). Nút "Hủy" (`RB2`) đóng hộp thoại trên UI trước khi gọi hàm. Tiền đề dữ liệu mẫu (đồng bộ Đặc tả): `CB2026001` (`working`, `hiredOn = "2020-09-01"`, trong năm `2026` đã có QĐ `099/QĐ-KT-2026`); `CB2025108` (`terminated`); không tồn tại `CB999999`. Ký hiệu `T×256`, `H×256` là chuỗi 256 ký tự, `X×51` là 51 ký tự.

*Đối chiếu mã nguồn với đặc tả (`RB1–RB7` và `X1–X8`):*
- `RB1` *(câu 1–8 – kiểm tra `X1(1)–(2)`)*: chuẩn hóa và kiểm tra `employeeId` rỗng (`1–3`), hồ sơ tồn tại `X1(1)` (`4–6`) và chưa thôi việc `X1(2)` (`7–8`).
- `RB2` *(Nút "Hủy")*: đóng hộp thoại trên giao diện ở bước tra cứu hoặc biểu mẫu chi tiết trước khi gọi `createEvaluation`.
- `RB3` *(câu 9–27 và 37–65 – rẽ nhánh theo `X2(1)–(2)`)*: nếu `X2 = "REWARD"` (`9, 37`) kiểm tra theo thứ tự `X7(1), X7(3)` (`rewardType` `10–14`, `content` `15–17`) → `X3(1), X3(2)` (`rewardName` `18–22`) → `X4` (`28–36`) → `X5(1), X5(3)` (`decisionNo` `38–42`) → `X6` (`43–48`); nếu `X2 = "DISCIPLINE"` kiểm tra `X3(1), X3(2)` (`disciplineName` `23–27`) → `X4` (`28–36`) → `X7(2), X7(3)` (`disciplineType` `53–57`, `reason` `58–60`, `actionForm` `61–65`).
- `RB4` *(câu 28–36 – `X4(1)–(2)` ↔ `X1`)*: kiểm tra ngày quyết định không rỗng và hợp lệ trên lịch `X4(1)` (`28–32`), không trước `employee.hiredOn` và không sau `db.today()` theo `X4(2)` (`33–36`).
- `RB5` *(câu 43–48 – `X6(1)–(3)` ↔ `X7`)*: khi `X6` không rỗng (`44`), kiểm tra số không âm tối đa 2 chữ số thập phân `X6(1), X6(3)` (`45–46`) và cấm `> 0` nếu `Loại khen thưởng = "Khen thưởng tinh thần"` theo `X6(2)` (`47–48`).
- `RB6` *(câu 49–52 – `X5(2)` ↔ CSDL)*: chỉ sau khi các trường Khen thưởng hợp lệ hết mới tra trùng Số quyết định theo `(empId, decisionNo, year)` (`49–52`).
- `RB7` *(câu 66–68 – lưu cùng `X8(1)` & lịch sử)*: lưu đánh giá kèm 2 cờ hiển thị `X8(1)` (`showToEmployee`, `showToFinance`) (`66`), ghi lịch sử `CREATE` (`67`) và trả kết quả (`68`).

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

Hàm gồm 68 câu lệnh, gộp các khối tuần tự (`49,50` và `66,67,68`) cùng 27 điểm quyết định (`2, 5, 7, 9, 11, 13, 16, 19, 21, 24, 26, 29, 31, 33, 35, 37, 39, 41, 44, 45, 47, 51, 54, 56, 59, 62, 64`) ứng với 54 nhánh Đúng/Sai; 24 lệnh `throw` và đoạn `return` (`66,67,68`) nối về `end`.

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
    n7 -->|S| n9{9}
    n9 -->|Đ: REWARD| n10[10]
    n10 --> n11{11}
    n11 -->|Đ| n12[12]
    n11 -->|S| n13{13}
    n13 -->|Đ| n14[14]
    n13 -->|S| n15[15]
    n15 --> n16{16}
    n16 -->|Đ| n17[17]
    n16 -->|S| n18[18]
    n18 --> n19{19}
    n19 -->|Đ| n20[20]
    n19 -->|S| n21{21}
    n21 -->|Đ| n22[22]
    n21 -->|S| n28[28]
    n9 -->|S: DISCIPLINE| n23[23]
    n23 --> n24{24}
    n24 -->|Đ| n25[25]
    n24 -->|S| n26{26}
    n26 -->|Đ| n27[27]
    n26 -->|S| n28
    n28 --> n29{29}
    n29 -->|Đ| n30[30]
    n29 -->|S| n31{31}
    n31 -->|Đ| n32[32]
    n31 -->|S| n33{33}
    n33 -->|Đ| n34[34]
    n33 -->|S| n35{35}
    n35 -->|Đ| n36[36]
    n35 -->|S| n37{37}
    n37 -->|Đ: REWARD| n38[38]
    n38 --> n39{39}
    n39 -->|Đ| n40[40]
    n39 -->|S| n41{41}
    n41 -->|Đ| n42[42]
    n41 -->|S| n43[43]
    n43 --> n44{44}
    n44 -->|Đ: có tiền| n45{45}
    n44 -->|S: trống| n4950["49,50"]
    n45 -->|Đ| n46[46]
    n45 -->|S| n47{47}
    n47 -->|Đ| n48[48]
    n47 -->|S| n4950
    n4950 --> n51{51}
    n51 -->|Đ| n52[52]
    n51 -->|S| n6668["66,67,68"]
    n37 -->|S: DISCIPLINE| n53[53]
    n53 --> n54{54}
    n54 -->|Đ| n55[55]
    n54 -->|S| n56{56}
    n56 -->|Đ| n57[57]
    n56 -->|S| n58[58]
    n58 --> n59{59}
    n59 -->|Đ| n60[60]
    n59 -->|S| n61[61]
    n61 --> n62{62}
    n62 -->|Đ| n63[63]
    n62 -->|S| n64{64}
    n64 -->|Đ| n65[65]
    n64 -->|S| n6668
    n3 --> E(((end)))
    n6 --> E
    n8 --> E
    n12 --> E
    n14 --> E
    n17 --> E
    n20 --> E
    n22 --> E
    n25 --> E
    n27 --> E
    n30 --> E
    n32 --> E
    n34 --> E
    n36 --> E
    n40 --> E
    n42 --> E
    n46 --> E
    n48 --> E
    n52 --> E
    n55 --> E
    n57 --> E
    n60 --> E
    n63 --> E
    n65 --> E
    n6668 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* hàm có 24 lệnh `throw` nằm trên 24 nhánh thoát riêng (`3, 6, 8, 12, 14, 17, 20, 22, 25, 27, 30, 32, 34, 36, 40, 42, 46, 48, 52, 55, 57, 60, 63, 65`); khi đi qua nhánh Khen thưởng có nhập tiền thưởng (`Tc1`: `44` Đúng → `45` Sai → `47` Sai → `49,50` → `51` Sai → `66,67,68`), khối `66, 67, 68` đã được thực thi. Vì vậy cần **25 đường đi riêng** (`Tc1, Tc3 … Tc26`) để phủ hết 68/68 câu lệnh (các nhánh `64` Sai và `44` Sai không phát sinh câu lệnh mới nên được bổ sung ở độ đo C2).

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 41 → 43 → 44 → 45 → 47 → 49,50 → 51 → 66,67,68 → end | `CB2026001`, `REWARD`, Loại `"Khen thưởng vật chất"`, Tên `T×128`, Nội dung `"Hoàn thành xuất sắc"`, Ngày `"2026-05-15"`, QĐ `"1020/QĐ-KT-2026"`, Tiền `"1500000.50"`, Hiển thị `true/true` | "Ghi nhận khen thưởng thành công", ghi audit log `CREATE` | Đúng như mong đợi |
| Tc3 | start → 1 → 2 → 3 → end | `employeeId` = `""` | Lỗi "Vui lòng nhập mã nhân sự" | Đúng như mong đợi |
| Tc4 | start → 1 → 2 → 4 → 5 → 6 → end | `employeeId` = `"CB999999"` | Lỗi "Không tìm thấy nhân sự" | Đúng như mong đợi |
| Tc5 | start → 1 → 2 → 4 → 5 → 7 → 8 → end | `employeeId` = `"CB2025108"` (`terminated`) | Lỗi "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." | Đúng như mong đợi |
| Tc6 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 12 → end | `CB2026001`, `REWARD`, `rewardType` = `""` | Lỗi "Loại khen thưởng không được để trống" | Đúng như mong đợi |
| Tc7 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 14 → end | `CB2026001`, `REWARD`, `rewardType` = `T×256` | Lỗi "Loại khen thưởng không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc8 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 17 → end | `CB2026001`, `REWARD`, `rewardType` hợp lệ, `content` = `""` | Lỗi "Nội dung không được để trống" | Đúng như mong đợi |
| Tc9 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 20 → end | `CB2026001`, `REWARD`, `rewardType`, `content` hợp lệ, `rewardName` = `""` | Lỗi "Tên khen thưởng không được để trống" | Đúng như mong đợi |
| Tc10 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 22 → end | `CB2026001`, `REWARD`, `rewardName` = `T×256` | Lỗi "Tên đánh giá không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc11 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 25 → end | `CB2026001`, `DISCIPLINE`, `disciplineName` = `""` | Lỗi "Tên kỷ luật không được để trống" | Đúng như mong đợi |
| Tc12 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 27 → end | `CB2026001`, `DISCIPLINE`, `disciplineName` = `T×256` | Lỗi "Tên đánh giá không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 30 → end | `CB2026001`, `REWARD`, `decisionOn` = `"   "` | Lỗi "Ngày quyết định không được để trống" | Đúng như mong đợi |
| Tc14 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 32 → end | `CB2026001`, `REWARD`, `decisionOn` = `"2026-02-31"` | Lỗi "Ngày quyết định không hợp lệ" | Đúng như mong đợi |
| Tc15 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 34 → end | `CB2026001`, `REWARD`, `decisionOn` = `"2020-08-31"` (`< hiredOn`) | Lỗi "Ngày quyết định không được trước ngày tuyển dụng của nhân sự" | Đúng như mong đợi |
| Tc16 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 36 → end | `CB2026001`, `REWARD`, `decisionOn` = `"2026-10-10"` (`> today`) | Lỗi "Ngày quyết định không được sau ngày hiện tại" | Đúng như mong đợi |
| Tc17 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 40 → end | `CB2026001`, `REWARD`, `decisionNo` = `"   "` | Lỗi "Số quyết định không được để trống" | Đúng như mong đợi |
| Tc18 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 41 → 42 → end | `CB2026001`, `REWARD`, `decisionNo` = `X×51` | Lỗi "Số quyết định không được vượt quá 50 ký tự" | Đúng như mong đợi |
| Tc19 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 41 → 43 → 44 → 45 → 46 → end | `CB2026001`, `REWARD`, `rewardAmount` = `"1000.123"` | Lỗi "Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân" | Đúng như mong đợi |
| Tc20 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 41 → 43 → 44 → 45 → 47 → 48 → end | `CB2026001`, `REWARD`, Loại `"Khen thưởng tinh thần"`, `rewardAmount` = `"500000"` | Lỗi "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0" | Đúng như mong đợi |
| Tc21 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 41 → 43 → 44 → 45 → 47 → 49,50 → 51 → 52 → end | `CB2026001`, `REWARD`, `decisionNo` = `"099/QĐ-KT-2026"`, `decisionOn` = `"2026-05-15"` | Lỗi `Số quyết định "099/QĐ-KT-2026" đã tồn tại trong năm 2026...` | Đúng như mong đợi |
| Tc22 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 35 → 37 → 53 → 54 → 55 → end | `CB2026001`, `DISCIPLINE`, `disciplineName` hợp lệ, `disciplineType` = `""` | Lỗi "Loại kỷ luật không được để trống" | Đúng như mong đợi |
| Tc23 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 35 → 37 → 53 → 54 → 56 → 57 → end | `CB2026001`, `DISCIPLINE`, `disciplineType` = `T×256` | Lỗi "Loại kỷ luật không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc24 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 35 → 37 → 53 → 54 → 56 → 58 → 59 → 60 → end | `CB2026001`, `DISCIPLINE`, `disciplineType` hợp lệ, `reason` = `""` | Lỗi "Lý do không được để trống" | Đúng như mong đợi |
| Tc25 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 35 → 37 → 53 → 54 → 56 → 58 → 59 → 61 → 62 → 63 → end | `CB2026001`, `DISCIPLINE`, `disciplineType`, `reason` hợp lệ, `actionForm` = `""` | Lỗi "Hình thức xử lý không được để trống" | Đúng như mong đợi |
| Tc26 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 35 → 37 → 53 → 54 → 56 → 58 → 59 → 61 → 62 → 64 → 65 → end | `CB2026001`, `DISCIPLINE`, `actionForm` = `H×256` | Lỗi "Hình thức xử lý không được vượt quá 255 ký tự" | Đúng như mong đợi |

*Kết luận C1:* bộ 25 ca **{Tc1, Tc3 … Tc26}** phủ 68/68 câu lệnh, đạt **C1 = 100%**.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* 27 điểm quyết định tương ứng 54 nhánh. 25 ca ở C1 còn thiếu nhánh Sai của điểm `64` (`64` Sai → `66,67,68`, tức Kỷ luật hợp lệ) và nhánh Sai của điểm `44` (`rawAmount !== ""` là Sai, tức Khen thưởng để trống tiền thưởng). Bổ sung **Tc2** (Kỷ luật hợp lệ, đồng thời kiểm tra tắt hiển thị `false/false` của `X8`) và **Tc27** (Khen thưởng không nhập tiền thưởng) để đạt 100% nhánh.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!empId` | Tc3 | Tc1, Tc2, Tc4..Tc27 |
| 5 | `!employee` | Tc4 | Tc1, Tc2, Tc5..Tc27 |
| 7 | `employee.workStatus === "terminated"` | Tc5 | Tc1, Tc2, Tc6..Tc27 |
| 9 | `data.evalType === "REWARD"` | Tc1, Tc6..Tc10, Tc13..Tc21, Tc27 | Tc2, Tc11, Tc12, Tc22..Tc26 |
| 11 | `!rewardType` | Tc6 | Tc1, Tc7..Tc10, Tc13..Tc21, Tc27 |
| 13 | `rewardType.length > 255` | Tc7 | Tc1, Tc8..Tc10, Tc13..Tc21, Tc27 |
| 16 | `!content` | Tc8 | Tc1, Tc9, Tc10, Tc13..Tc21, Tc27 |
| 19 | `!rewardName` | Tc9 | Tc1, Tc10, Tc13..Tc21, Tc27 |
| 21 | `rewardName.length > 255` | Tc10 | Tc1, Tc13..Tc21, Tc27 |
| 24 | `!disciplineName` | Tc11 | Tc2, Tc12, Tc22..Tc26 |
| 26 | `disciplineName.length > 255` | Tc12 | Tc2, Tc22..Tc26 |
| 29 | `!decisionOn` | Tc13 | Tc1, Tc2, Tc14..Tc27 |
| 31 | `!isValidDate(decisionOn)` | Tc14 | Tc1, Tc2, Tc15..Tc27 |
| 33 | `decisionOn < employee.hiredOn` | Tc15 | Tc1, Tc2, Tc16..Tc27 |
| 35 | `decisionOn > db.today()` | Tc16 | Tc1, Tc2, Tc17..Tc27 |
| 37 | `data.evalType === "REWARD"` | Tc1, Tc17..Tc21, Tc27 | Tc2, Tc22..Tc26 |
| 39 | `!decisionNo` | Tc17 | Tc1, Tc18..Tc21, Tc27 |
| 41 | `decisionNo.length > 50` | Tc18 | Tc1, Tc19..Tc21, Tc27 |
| 44 | `rawAmount !== ""` | Tc1, Tc19, Tc20, Tc21 | Tc27 |
| 45 | `!isValidAmount(rawAmount)` | Tc19 | Tc1, Tc20, Tc21 |
| 47 | `data.rewardType.trim() === "Khen thưởng tinh thần" && Number(rawAmount) > 0` | Tc20 | Tc1, Tc21 |
| 51 | `dup` | Tc21 | Tc1, Tc27 |
| 54 | `!disciplineType` | Tc22 | Tc2, Tc23..Tc26 |
| 56 | `disciplineType.length > 255` | Tc23 | Tc2, Tc24..Tc26 |
| 59 | `!reason` | Tc24 | Tc2, Tc25, Tc26 |
| 62 | `!actionForm` | Tc25 | Tc2, Tc26 |
| 64 | `actionForm.length > 255` | Tc26 | Tc2 |

*Bảng ca kiểm thử C2 (tách riêng, gồm toàn bộ 27 ca phủ 54 nhánh):*

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 41 → 43 → 44 → 45 → 47 → 49,50 → 51 → 66,67,68 → end | `CB2026001`, `REWARD`, Loại `"Khen thưởng vật chất"`, Tên `T×128`, Nội dung `"Hoàn thành xuất sắc"`, Ngày `"2026-05-15"`, QĐ `"1020/QĐ-KT-2026"`, Tiền `"1500000.50"`, Hiển thị `true/true` | "Ghi nhận khen thưởng thành công", ghi audit log `CREATE` | Đúng như mong đợi |
| Tc2 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 35 → 37 → 53 → 54 → 56 → 58 → 59 → 61 → 62 → 64 → 66,67,68 → end | `CB2026001`, `DISCIPLINE`, Loại `"Kỷ luật hành chính"`, Tên `"Vi phạm quy chế"`, Ngày `"2026-05-15"`, Lý do `"Đi muộn nhiều lần"`, Hình thức `"Khiển trách"`, Hiển thị `false/false` | "Ghi nhận kỷ luật thành công", ghi audit log `CREATE` | Đúng như mong đợi |
| Tc3 | start → 1 → 2 → 3 → end | `employeeId` = `""` | Lỗi "Vui lòng nhập mã nhân sự" | Đúng như mong đợi |
| Tc4 | start → 1 → 2 → 4 → 5 → 6 → end | `employeeId` = `"CB999999"` | Lỗi "Không tìm thấy nhân sự" | Đúng như mong đợi |
| Tc5 | start → 1 → 2 → 4 → 5 → 7 → 8 → end | `employeeId` = `"CB2025108"` (`terminated`) | Lỗi "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." | Đúng như mong đợi |
| Tc6 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 12 → end | `CB2026001`, `REWARD`, `rewardType` = `""` | Lỗi "Loại khen thưởng không được để trống" | Đúng như mong đợi |
| Tc7 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 14 → end | `CB2026001`, `REWARD`, `rewardType` = `T×256` | Lỗi "Loại khen thưởng không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc8 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 17 → end | `CB2026001`, `REWARD`, `rewardType` hợp lệ, `content` = `""` | Lỗi "Nội dung không được để trống" | Đúng như mong đợi |
| Tc9 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 20 → end | `CB2026001`, `REWARD`, `rewardType`, `content` hợp lệ, `rewardName` = `""` | Lỗi "Tên khen thưởng không được để trống" | Đúng như mong đợi |
| Tc10 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 22 → end | `CB2026001`, `REWARD`, `rewardName` = `T×256` | Lỗi "Tên đánh giá không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc11 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 25 → end | `CB2026001`, `DISCIPLINE`, `disciplineName` = `""` | Lỗi "Tên kỷ luật không được để trống" | Đúng như mong đợi |
| Tc12 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 27 → end | `CB2026001`, `DISCIPLINE`, `disciplineName` = `T×256` | Lỗi "Tên đánh giá không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 30 → end | `CB2026001`, `REWARD`, `decisionOn` = `"   "` | Lỗi "Ngày quyết định không được để trống" | Đúng như mong đợi |
| Tc14 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 32 → end | `CB2026001`, `REWARD`, `decisionOn` = `"2026-02-31"` | Lỗi "Ngày quyết định không hợp lệ" | Đúng như mong đợi |
| Tc15 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 34 → end | `CB2026001`, `REWARD`, `decisionOn` = `"2020-08-31"` (`< hiredOn`) | Lỗi "Ngày quyết định không được trước ngày tuyển dụng của nhân sự" | Đúng như mong đợi |
| Tc16 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 36 → end | `CB2026001`, `REWARD`, `decisionOn` = `"2026-10-10"` (`> today`) | Lỗi "Ngày quyết định không được sau ngày hiện tại" | Đúng như mong đợi |
| Tc17 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 40 → end | `CB2026001`, `REWARD`, `decisionNo` = `"   "` | Lỗi "Số quyết định không được để trống" | Đúng như mong đợi |
| Tc18 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 41 → 42 → end | `CB2026001`, `REWARD`, `decisionNo` = `X×51` | Lỗi "Số quyết định không được vượt quá 50 ký tự" | Đúng như mong đợi |
| Tc19 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 41 → 43 → 44 → 45 → 46 → end | `CB2026001`, `REWARD`, `rewardAmount` = `"1000.123"` | Lỗi "Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân" | Đúng như mong đợi |
| Tc20 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 41 → 43 → 44 → 45 → 47 → 48 → end | `CB2026001`, `REWARD`, Loại `"Khen thưởng tinh thần"`, `rewardAmount` = `"500000"` | Lỗi "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0" | Đúng như mong đợi |
| Tc21 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 41 → 43 → 44 → 45 → 47 → 49,50 → 51 → 52 → end | `CB2026001`, `REWARD`, `decisionNo` = `"099/QĐ-KT-2026"`, `decisionOn` = `"2026-05-15"` | Lỗi `Số quyết định "099/QĐ-KT-2026" đã tồn tại trong năm 2026...` | Đúng như mong đợi |
| Tc22 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 35 → 37 → 53 → 54 → 55 → end | `CB2026001`, `DISCIPLINE`, `disciplineName` hợp lệ, `disciplineType` = `""` | Lỗi "Loại kỷ luật không được để trống" | Đúng như mong đợi |
| Tc23 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 35 → 37 → 53 → 54 → 56 → 57 → end | `CB2026001`, `DISCIPLINE`, `disciplineType` = `T×256` | Lỗi "Loại kỷ luật không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc24 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 35 → 37 → 53 → 54 → 56 → 58 → 59 → 60 → end | `CB2026001`, `DISCIPLINE`, `disciplineType` hợp lệ, `reason` = `""` | Lỗi "Lý do không được để trống" | Đúng như mong đợi |
| Tc25 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 35 → 37 → 53 → 54 → 56 → 58 → 59 → 61 → 62 → 63 → end | `CB2026001`, `DISCIPLINE`, `disciplineType`, `reason` hợp lệ, `actionForm` = `""` | Lỗi "Hình thức xử lý không được để trống" | Đúng như mong đợi |
| Tc26 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 35 → 37 → 53 → 54 → 56 → 58 → 59 → 61 → 62 → 64 → 65 → end | `CB2026001`, `DISCIPLINE`, `actionForm` = `H×256` | Lỗi "Hình thức xử lý không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc27 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 41 → 43 → 44 → 49,50 → 51 → 66,67,68 → end | `CB2026001`, `REWARD`, như `Tc1` nhưng `rewardAmount` = `""` | "Ghi nhận khen thưởng thành công", tiền thưởng lưu rỗng | Đúng như mong đợi |

*Kết luận C2:* bộ 27 ca **{Tc1 … Tc27}** phủ 54/54 nhánh, đạt **C2 = 100%**.

**e) Độ đo C3 – bao phủ điều kiện con**

*Đồ thị dòng điều khiển ứng với C3:* hàm có 1 điểm quyết định phức hợp tại câu 47 được tách theo quy tắc đánh giá tắt (`&&`):
- Câu 47: **47a** `data.rewardType.trim() === "Khen thưởng tinh thần"`, **47b** `Number(rawAmount) > 0` (`&&`).

Kết hợp với 26 điều kiện đơn, toàn hàm có **28 điều kiện con** (tương ứng 56 giá trị Đ/S cần phủ).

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
    n7 -->|S| n9{9}
    n9 -->|Đ| n10[10]
    n10 --> n11{11}
    n11 -->|Đ| n12[12]
    n11 -->|S| n13{13}
    n13 -->|Đ| n14[14]
    n13 -->|S| n15[15]
    n15 --> n16{16}
    n16 -->|Đ| n17[17]
    n16 -->|S| n18[18]
    n18 --> n19{19}
    n19 -->|Đ| n20[20]
    n19 -->|S| n21{21}
    n21 -->|Đ| n22[22]
    n21 -->|S| n28[28]
    n9 -->|S| n23[23]
    n23 --> n24{24}
    n24 -->|Đ| n25[25]
    n24 -->|S| n26{26}
    n26 -->|Đ| n27[27]
    n26 -->|S| n28
    n28 --> n29{29}
    n29 -->|Đ| n30[30]
    n29 -->|S| n31{31}
    n31 -->|Đ| n32[32]
    n31 -->|S| n33{33}
    n33 -->|Đ| n34[34]
    n33 -->|S| n35{35}
    n35 -->|Đ| n36[36]
    n35 -->|S| n37{37}
    n37 -->|Đ| n38[38]
    n38 --> n39{39}
    n39 -->|Đ| n40[40]
    n39 -->|S| n41{41}
    n41 -->|Đ| n42[42]
    n41 -->|S| n43[43]
    n43 --> n44{44}
    n44 -->|Đ| n45{45}
    n44 -->|S| n4950["49,50"]
    n45 -->|Đ| n46[46]
    n45 -->|S| n47a{"47a: tinh thần?"}
    n47a -->|Đ| n47b{"47b: amount>0"}
    n47a -->|S| n4950
    n47b -->|Đ| n48[48]
    n47b -->|S| n4950
    n4950 --> n51{51}
    n51 -->|Đ| n52[52]
    n51 -->|S| n6668["66,67,68"]
    n37 -->|S| n53[53]
    n53 --> n54{54}
    n54 -->|Đ| n55[55]
    n54 -->|S| n56{56}
    n56 -->|Đ| n57[57]
    n56 -->|S| n58[58]
    n58 --> n59{59}
    n59 -->|Đ| n60[60]
    n59 -->|S| n61[61]
    n61 --> n62{62}
    n62 -->|Đ| n63[63]
    n62 -->|S| n64{64}
    n64 -->|Đ| n65[65]
    n64 -->|S| n6668
    n3 --> E(((end)))
    n6 --> E
    n8 --> E
    n12 --> E
    n14 --> E
    n17 --> E
    n20 --> E
    n22 --> E
    n25 --> E
    n27 --> E
    n30 --> E
    n32 --> E
    n34 --> E
    n36 --> E
    n40 --> E
    n42 --> E
    n46 --> E
    n48 --> E
    n52 --> E
    n55 --> E
    n57 --> E
    n60 --> E
    n63 --> E
    n65 --> E
    n6668 --> E
```

*Cách sinh ca kiểm thử:* bổ sung 1 ca (**Tc28**, loại `"Khen thưởng tinh thần"` với `rewardAmount = "0"`) để phủ trường hợp `47a = Đ` và `47b = S`.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2 | `!empId` | Tc3 | Tc1, Tc2, Tc4..Tc28 |
| 5 | `!employee` | Tc4 | Tc1, Tc2, Tc5..Tc28 |
| 7 | `employee.workStatus === "terminated"` | Tc5 | Tc1, Tc2, Tc6..Tc28 |
| 9 | `data.evalType === "REWARD"` | Tc1, Tc6..Tc10, Tc13..Tc21, Tc27, Tc28 | Tc2, Tc11, Tc12, Tc22..Tc26 |
| 11 | `!rewardType` | Tc6 | Tc1, Tc7..Tc10, Tc13..Tc21, Tc27, Tc28 |
| 13 | `rewardType.length > 255` | Tc7 | Tc1, Tc8..Tc10, Tc13..Tc21, Tc27, Tc28 |
| 16 | `!content` | Tc8 | Tc1, Tc9, Tc10, Tc13..Tc21, Tc27, Tc28 |
| 19 | `!rewardName` | Tc9 | Tc1, Tc10, Tc13..Tc21, Tc27, Tc28 |
| 21 | `rewardName.length > 255` | Tc10 | Tc1, Tc13..Tc21, Tc27, Tc28 |
| 24 | `!disciplineName` | Tc11 | Tc2, Tc12, Tc22..Tc26 |
| 26 | `disciplineName.length > 255` | Tc12 | Tc2, Tc22..Tc26 |
| 29 | `!decisionOn` | Tc13 | Tc1, Tc2, Tc14..Tc28 |
| 31 | `!isValidDate(decisionOn)` | Tc14 | Tc1, Tc2, Tc15..Tc28 |
| 33 | `decisionOn < employee.hiredOn` | Tc15 | Tc1, Tc2, Tc16..Tc28 |
| 35 | `decisionOn > db.today()` | Tc16 | Tc1, Tc2, Tc17..Tc28 |
| 37 | `data.evalType === "REWARD"` | Tc1, Tc17..Tc21, Tc27, Tc28 | Tc2, Tc22..Tc26 |
| 39 | `!decisionNo` | Tc17 | Tc1, Tc18..Tc21, Tc27, Tc28 |
| 41 | `decisionNo.length > 50` | Tc18 | Tc1, Tc19..Tc21, Tc27, Tc28 |
| 44 | `rawAmount !== ""` | Tc1, Tc19, Tc20, Tc21, Tc28 | Tc27 |
| 45 | `!isValidAmount(rawAmount)` | Tc19 | Tc1, Tc20, Tc21, Tc28 |
| 47a | `data.rewardType.trim() === "Khen thưởng tinh thần"` | Tc20, Tc28 | Tc1, Tc21 |
| 47b | `Number(rawAmount) > 0` | Tc20 | Tc28 |
| 51 | `dup` | Tc21 | Tc1, Tc27, Tc28 |
| 54 | `!disciplineType` | Tc22 | Tc2, Tc23..Tc26 |
| 56 | `disciplineType.length > 255` | Tc23 | Tc2, Tc24..Tc26 |
| 59 | `!reason` | Tc24 | Tc2, Tc25, Tc26 |
| 62 | `!actionForm` | Tc25 | Tc2, Tc26 |
| 64 | `actionForm.length > 255` | Tc26 | Tc2 |

| Mã ca (bổ sung C3) | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc28 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 41 → 43 → 44 → 45 → 47a → 47b → 49,50 → 51 → 66,67,68 → end | `CB2026001`, `REWARD`, Loại `"Khen thưởng tinh thần"`, `rewardAmount` = `"0"`, QĐ `"1021/QĐ-KT-2026"` | "Ghi nhận khen thưởng thành công", tiền thưởng `0` | Đúng như mong đợi |

*(Kết hợp với 27 ca `Tc1 … Tc27` ở mục c và d.)*

*Kết luận C3:* bộ 28 ca **{Tc1 … Tc28}** phủ 56/56 giá trị điều kiện con, đạt **C3 = 100%**.

**f) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* tách mỗi câu lệnh thành 1 đỉnh (không gộp) và thêm đỉnh `1` làm `def` của 3 tham số `employeeId`, `data`, `actorUserId`, nên đỉnh `2 … 69` tương ứng với câu `1 … 68` ở mục a. Các đỉnh `if` là đỉnh `Null` (`def = {}`, `c-use = {}`), biến điều kiện đặt ở `p-use` trên cạnh ra; đỉnh kết thúc là 24 đỉnh `throw` (`4, 7, 9, 13, 15, 18, 21, 23, 26, 28, 31, 33, 35, 37, 41, 43, 47, 49, 53, 56, 58, 61, 64, 66`) và đỉnh `69` (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `employeeId`, `data`, `actorUserId` – def tham số |
| 2 | `const empId = employeeId.trim()` (câu 1) |
| 3 | `if (!empId)` (câu 2) |
| 4 | `throw new Error("Vui lòng nhập mã nhân sự")` (câu 3) |
| 5 | `const employee = await db.findEmployeeById(empId)` (câu 4) |
| 6 | `if (!employee)` (câu 5) |
| 7 | `throw new Error("Không tìm thấy nhân sự")` (câu 6) |
| 8 | `if (employee.workStatus === "terminated")` (câu 7) |
| 9 | `throw new Error("Không thể ghi nhận đánh giá cho nhân sự đã thôi việc.")` (câu 8) |
| 10 | `if (data.evalType === "REWARD")` (câu 9) |
| 11 | `const rewardType = data.rewardType.trim()` (câu 10) |
| 12 | `if (!rewardType)` (câu 11) |
| 13 | `throw new Error("Loại khen thưởng không được để trống")` (câu 12) |
| 14 | `if (rewardType.length > 255)` (câu 13) |
| 15 | `throw new Error("Loại khen thưởng không được vượt quá 255 ký tự")` (câu 14) |
| 16 | `const content = data.content.trim()` (câu 15) |
| 17 | `if (!content)` (câu 16) |
| 18 | `throw new Error("Nội dung không được để trống")` (câu 17) |
| 19 | `const rewardName = data.rewardName.trim()` (câu 18) |
| 20 | `if (!rewardName)` (câu 19) |
| 21 | `throw new Error("Tên khen thưởng không được để trống")` (câu 20) |
| 22 | `if (rewardName.length > 255)` (câu 21) |
| 23 | `throw new Error("Tên đánh giá không được vượt quá 255 ký tự")` (câu 22) |
| 24 | `const disciplineName = data.disciplineName.trim()` (câu 23) |
| 25 | `if (!disciplineName)` (câu 24) |
| 26 | `throw new Error("Tên kỷ luật không được để trống")` (câu 25) |
| 27 | `if (disciplineName.length > 255)` (câu 26) |
| 28 | `throw new Error("Tên đánh giá không được vượt quá 255 ký tự")` (câu 27) |
| 29 | `const decisionOn = data.decisionOn.trim()` (câu 28) |
| 30 | `if (!decisionOn)` (câu 29) |
| 31 | `throw new Error("Ngày quyết định không được để trống")` (câu 30) |
| 32 | `if (!isValidDate(decisionOn))` (câu 31) |
| 33 | `throw new Error("Ngày quyết định không hợp lệ")` (câu 32) |
| 34 | `if (decisionOn < employee.hiredOn)` (câu 33) |
| 35 | `throw new Error("Ngày quyết định không được trước ngày tuyển dụng của nhân sự")` (câu 34) |
| 36 | `if (decisionOn > db.today())` (câu 35) |
| 37 | `throw new Error("Ngày quyết định không được sau ngày hiện tại")` (câu 36) |
| 38 | `if (data.evalType === "REWARD")` (câu 37) |
| 39 | `const decisionNo = data.decisionNo.trim()` (câu 38) |
| 40 | `if (!decisionNo)` (câu 39) |
| 41 | `throw new Error("Số quyết định không được để trống")` (câu 40) |
| 42 | `if (decisionNo.length > 50)` (câu 41) |
| 43 | `throw new Error("Số quyết định không được vượt quá 50 ký tự")` (câu 42) |
| 44 | `const rawAmount = data.rewardAmount.trim()` (câu 43) |
| 45 | `if (rawAmount !== "")` (câu 44) |
| 46 | `if (!isValidAmount(rawAmount))` (câu 45) |
| 47 | `throw new Error("Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân")` (câu 46) |
| 48 | `if (data.rewardType.trim() === "Khen thưởng tinh thần" && Number(rawAmount) > 0)` (câu 47) |
| 49 | `throw new Error("Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0")` (câu 48) |
| 50 | `const year = decisionOn.slice(0, 4)` (câu 49) |
| 51 | `const dup = await db.findEvaluationByDecision(empId, decisionNo, year)` (câu 50) |
| 52 | `if (dup)` (câu 51) |
| 53 | `throw new Error(\`Số quyết định "${decisionNo}" đã tồn tại trong năm ${year}...\`)` (câu 52) |
| 54 | `const disciplineType = data.disciplineType.trim()` (câu 53) |
| 55 | `if (!disciplineType)` (câu 54) |
| 56 | `throw new Error("Loại kỷ luật không được để trống")` (câu 55) |
| 57 | `if (disciplineType.length > 255)` (câu 56) |
| 58 | `throw new Error("Loại kỷ luật không được vượt quá 255 ký tự")` (câu 57) |
| 59 | `const reason = data.reason.trim()` (câu 58) |
| 60 | `if (!reason)` (câu 59) |
| 61 | `throw new Error("Lý do không được để trống")` (câu 60) |
| 62 | `const actionForm = data.actionForm.trim()` (câu 61) |
| 63 | `if (!actionForm)` (câu 62) |
| 64 | `throw new Error("Hình thức xử lý không được để trống")` (câu 63) |
| 65 | `if (actionForm.length > 255)` (câu 64) |
| 66 | `throw new Error("Hình thức xử lý không được vượt quá 255 ký tự")` (câu 65) |
| 67 | `const saved = await db.insertEvaluation(empId, data, data.showToEmployee, data.showToFinance)` (câu 66) |
| 68 | `await db.insertAuditLog(actorUserId, "CREATE", saved.id)` (câu 67) |
| 69 | `return { id: saved.id, evalType: data.evalType, message: ... }` (câu 68) |

```mermaid
flowchart TD
    n1["1: employeeId, data, actorUserId"] --> n2["2: empId = employeeId.trim()"]
    n2 --> n3{"3: Null"}
    n3 -->|"!empId"| n4(["4: throw"])
    n3 -->|"empId"| n5["5: employee = findEmployeeById(empId)"]
    n5 --> n6{"6: Null"}
    n6 -->|"!employee"| n7(["7: throw"])
    n6 -->|"employee"| n8{"8: Null"}
    n8 -->|"terminated"| n9(["9: throw"])
    n8 -->|"!terminated"| n10{"10: Null"}
    n10 -->|"REWARD"| n11["11: rewardType = trim()"]
    n11 --> n12{"12: Null"}
    n12 -->|"!rewardType"| n13(["13: throw"])
    n12 -->|"rewardType"| n14{"14: Null"}
    n14 -->|"rewardType>255"| n15(["15: throw"])
    n14 -->|"rewardType<=255"| n16["16: content = trim()"]
    n16 --> n17{"17: Null"}
    n17 -->|"!content"| n18(["18: throw"])
    n17 -->|"content"| n19["19: rewardName = trim()"]
    n19 --> n20{"20: Null"}
    n20 -->|"!rewardName"| n21(["21: throw"])
    n20 -->|"rewardName"| n22{"22: Null"}
    n22 -->|"rewardName>255"| n23(["23: throw"])
    n22 -->|"rewardName<=255"| n29["29: decisionOn = trim()"]
    n10 -->|"!REWARD"| n24["24: disciplineName = trim()"]
    n24 --> n25{"25: Null"}
    n25 -->|"!disciplineName"| n26(["26: throw"])
    n25 -->|"disciplineName"| n27{"27: Null"}
    n27 -->|"disciplineName>255"| n28(["28: throw"])
    n27 -->|"disciplineName<=255"| n29
    n29 --> n30{"30: Null"}
    n30 -->|"!decisionOn"| n31(["31: throw"])
    n30 -->|"decisionOn"| n32{"32: Null"}
    n32 -->|"!isValidDate"| n33(["33: throw"])
    n32 -->|"isValidDate"| n34{"34: Null"}
    n34 -->|"decisionOn < hiredOn"| n35(["35: throw"])
    n34 -->|"decisionOn >= hiredOn"| n36{"36: Null"}
    n36 -->|"decisionOn > today"| n37(["37: throw"])
    n36 -->|"decisionOn <= today"| n38{"38: Null"}
    n38 -->|"REWARD"| n39["39: decisionNo = trim()"]
    n39 --> n40{"40: Null"}
    n40 -->|"!decisionNo"| n41(["41: throw"])
    n40 -->|"decisionNo"| n42{"42: Null"}
    n42 -->|"decisionNo>50"| n43(["43: throw"])
    n42 -->|"decisionNo<=50"| n44["44: rawAmount = trim()"]
    n44 --> n45{"45: Null"}
    n45 -->|"rawAmount !== ''"| n46{"46: Null"}
    n45 -->|"rawAmount === ''"| n50["50: year = decisionOn.slice(0,4)"]
    n46 -->|"!isValidAmount"| n47(["47: throw"])
    n46 -->|"isValidAmount"| n48{"48: Null"}
    n48 -->|"tinh thần && > 0"| n49(["49: throw"])
    n48 -->|"hợp lệ tiền"| n50
    n50 --> n51["51: dup = findEvaluationByDecision(...)"]
    n51 --> n52{"52: Null"}
    n52 -->|"dup"| n53(["53: throw"])
    n52 -->|"!dup"| n67["67: saved = insertEvaluation(...)"]
    n38 -->|"!REWARD"| n54["54: disciplineType = trim()"]
    n54 --> n55{"55: Null"}
    n55 -->|"!disciplineType"| n56(["56: throw"])
    n55 -->|"disciplineType"| n57{"57: Null"}
    n57 -->|"disciplineType>255"| n58(["58: throw"])
    n57 -->|"disciplineType<=255"| n59["59: reason = trim()"]
    n59 --> n60{"60: Null"}
    n60 -->|"!reason"| n61(["61: throw"])
    n60 -->|"reason"| n62{"62: Null"}
    n62 -->|"!actionForm"| n63(["63: throw"])
    n62 -->|"actionForm"| n64{"64: Null"}
    n64 -->|"actionForm>255"| n65(["65: throw"])
    n64 -->|"actionForm<=255"| n67
    n67 --> n68["68: insertAuditLog(actorUserId, saved.id)"]
    n68 --> n69(["69: return"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {employeeId, data, actorUserId} | {} |
| 2 | {empId} | {employeeId} |
| 5 | {employee} | {empId} |
| 11 / 16 / 19 | {rewardType} / {content} / {rewardName} | {data} |
| 24 | {disciplineName} | {data} |
| 29 | {decisionOn} | {data} |
| 39 / 44 | {decisionNo} / {rawAmount} | {data} |
| 50 | {year} | {decisionOn} |
| 51 | {dup} | {empId, decisionNo, year} |
| 53 | {} | {decisionNo, year} |
| 54 / 59 / 62 | {disciplineType} / {reason} / {actionForm} | {data} |
| 67 | {saved} | {empId, data} |
| 68 | {} | {actorUserId, saved} |
| 69 | {} | {saved, data} |
| Các đỉnh còn lại (Null / throw) | {} | {} |

*Bảng 2 – điều kiện và p-use của các cạnh:*

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (1, 2), (2, 3), (5, 6), (11, 12), (16, 17), (19, 20), (24, 25), (29, 30), (39, 40), (44, 45), (50, 51), (51, 52), (54, 55), (59, 60), (62, 63), (67, 68), (68, 69) | `True` | {} |
| (3, 4) / (3, 5) | `!empId` / `~(!empId)` | {empId} |
| (6, 7) / (6, 8) | `!employee` / `~(!employee)` | {employee} |
| (8, 9) / (8, 10) | `employee.workStatus === "terminated"` / `~(employee.workStatus === "terminated")` | {employee} |
| (10, 11) / (10, 24) | `data.evalType === "REWARD"` / `~(data.evalType === "REWARD")` | {data} |
| (12, 13) / (12, 14) | `!rewardType` / `~(!rewardType)` | {rewardType} |
| (14, 15) / (14, 16) | `rewardType.length > 255` / `~(rewardType.length > 255)` | {rewardType} |
| (17, 18) / (17, 19) | `!content` / `~(!content)` | {content} |
| (20, 21) / (20, 22) | `!rewardName` / `~(!rewardName)` | {rewardName} |
| (22, 23) / (22, 29) | `rewardName.length > 255` / `~(rewardName.length > 255)` | {rewardName} |
| (25, 26) / (25, 27) | `!disciplineName` / `~(!disciplineName)` | {disciplineName} |
| (27, 28) / (27, 29) | `disciplineName.length > 255` / `~(disciplineName.length > 255)` | {disciplineName} |
| (30, 31) / (30, 32) | `!decisionOn` / `~(!decisionOn)` | {decisionOn} |
| (32, 33) / (32, 34) | `!isValidDate(decisionOn)` / `~(!isValidDate(decisionOn))` | {decisionOn} |
| (34, 35) / (34, 36) | `decisionOn < employee.hiredOn` / `~(decisionOn < employee.hiredOn)` | {decisionOn, employee} |
| (36, 37) / (36, 38) | `decisionOn > db.today()` / `~(decisionOn > db.today())` | {decisionOn} |
| (38, 39) / (38, 54) | `data.evalType === "REWARD"` / `~(data.evalType === "REWARD")` | {data} |
| (40, 41) / (40, 42) | `!decisionNo` / `~(!decisionNo)` | {decisionNo} |
| (42, 43) / (42, 44) | `decisionNo.length > 50` / `~(decisionNo.length > 50)` | {decisionNo} |
| (45, 46) / (45, 50) | `rawAmount !== ""` / `~(rawAmount !== "")` | {rawAmount} |
| (46, 47) / (46, 48) | `!isValidAmount(rawAmount)` / `~(!isValidAmount(rawAmount))` | {rawAmount} |
| (48, 49) / (48, 50) | `data.rewardType.trim() === "Khen thưởng tinh thần" && Number(rawAmount) > 0` / `~(...)` | {data, rawAmount} |
| (52, 53) / (52, 67) | `dup` / `~dup` | {dup} |
| (55, 56) / (55, 57) | `!disciplineType` / `~(!disciplineType)` | {disciplineType} |
| (57, 58) / (57, 59) | `disciplineType.length > 255` / `~(disciplineType.length > 255)` | {disciplineType} |
| (60, 61) / (60, 62) | `!reason` / `~(!reason)` | {reason} |
| (63, 64) / (63, 65) | `!actionForm` / `~(!actionForm)` | {actionForm} |
| (65, 66) / (65, 67) | `actionForm.length > 255` / `~(actionForm.length > 255)` | {actionForm} |

*Các biến:* hàm có **18 biến** – `employeeId`, `data`, `actorUserId` (1), `empId` (2), `employee` (5), `rewardType` (11), `content` (16), `rewardName` (19), `disciplineName` (24), `decisionOn` (29), `decisionNo` (39), `rawAmount` (44), `year` (50), `dup` (51), `disciplineType` (54), `reason` (59), `actionForm` (62), `saved` (67).

*Các cặp def – use và du-path khả thi theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | actorUserId | 1 | c-use đỉnh 68 | 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-46-48-50-51-52-67-68<br>1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-50-51-52-67-68<br>1-2-3-5-6-8-10-24-25-27-29-30-32-34-36-38-54-55-57-59-60-62-63-65-67-68 |
| 2 | data | 1 | c-use đỉnh 11 | 1-2-3-5-6-8-10-11 |
| 3 | data | 1 | c-use đỉnh 16 | 1-2-3-5-6-8-10-11-12-14-16 |
| 4 | data | 1 | c-use đỉnh 19 | 1-2-3-5-6-8-10-11-12-14-16-17-19 |
| 5 | data | 1 | c-use đỉnh 24 | 1-2-3-5-6-8-10-24 |
| 6 | data | 1 | c-use đỉnh 29 | 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29<br>1-2-3-5-6-8-10-24-25-27-29 |
| 7 | data | 1 | c-use đỉnh 39 | 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39 |
| 8 | data | 1 | c-use đỉnh 44 | 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44 |
| 9 | data | 1 | c-use đỉnh 54 | 1-2-3-5-6-8-10-24-25-27-29-30-32-34-36-38-54 |
| 10 | data | 1 | c-use đỉnh 59 | 1-2-3-5-6-8-10-24-25-27-29-30-32-34-36-38-54-55-57-59 |
| 11 | data | 1 | c-use đỉnh 62 | 1-2-3-5-6-8-10-24-25-27-29-30-32-34-36-38-54-55-57-59-60-62 |
| 12 | data | 1 | c-use đỉnh 67 | 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-46-48-50-51-52-67<br>1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-50-51-52-67<br>1-2-3-5-6-8-10-24-25-27-29-30-32-34-36-38-54-55-57-59-60-62-63-65-67 |
| 13 | data | 1 | c-use đỉnh 69 | 1-..-45-46-48-50-51-52-67-68-69<br>1-..-45-50-51-52-67-68-69<br>1-..-54-55-57-59-60-62-63-65-67-68-69 |
| 14 | data | 1 | p-use (10,11) / (10,24) | 1-2-3-5-6-8-10-11<br>1-2-3-5-6-8-10-24 |
| 15 | data | 1 | p-use (38,39) / (38,54) | 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39<br>1-2-3-5-6-8-10-24-25-27-29-30-32-34-36-38-54 |
| 16 | data | 1 | p-use (48,49) / (48,50) | 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-46-48-49<br>1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-46-48-50 |
| 17 | employeeId | 1 | c-use đỉnh 2 | 1-2 |
| 18 | empId | 2 | c-use đỉnh 5 | 2-3-5 |
| 19 | empId | 2 | c-use đỉnh 51 | 2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-46-48-50-51<br>2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-50-51 |
| 20 | empId | 2 | c-use đỉnh 67 | 2-..-45-46-48-50-51-52-67<br>2-..-45-50-51-52-67<br>2-..-54-55-57-59-60-62-63-65-67 |
| 21 | empId | 2 | p-use (3,4) / (3,5) | 2-3-4<br>2-3-5 |
| 22 | employee | 5 | p-use (6,7) / (6,8) | 5-6-7<br>5-6-8 |
| 23 | employee | 5 | p-use (8,9) / (8,10) | 5-6-8-9<br>5-6-8-10 |
| 24 | employee | 5 | p-use (34,35) / (34,36) | 5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-35<br>5-6-8-10-24-25-27-29-30-32-34-35<br>5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36<br>5-6-8-10-24-25-27-29-30-32-34-36 |
| 25 | rewardType | 11 | p-use (12,13) / (12,14) | 11-12-13<br>11-12-14 |
| 26 | rewardType | 11 | p-use (14,15) / (14,16) | 11-12-14-15<br>11-12-14-16 |
| 27 | content | 16 | p-use (17,18) / (17,19) | 16-17-18<br>16-17-19 |
| 28 | rewardName | 19 | p-use (20,21) / (20,22) | 19-20-21<br>19-20-22 |
| 29 | rewardName | 19 | p-use (22,23) / (22,29) | 19-20-22-23<br>19-20-22-29 |
| 30 | disciplineName | 24 | p-use (25,26) / (25,27) | 24-25-26<br>24-25-27 |
| 31 | disciplineName | 24 | p-use (27,28) / (27,29) | 24-25-27-28<br>24-25-27-29 |
| 32 | decisionOn | 29 | p-use (30,31) / (30,32) | 29-30-31<br>29-30-32 |
| 33 | decisionOn | 29 | p-use (32,33) / (32,34) | 29-30-32-33<br>29-30-32-34 |
| 34 | decisionOn | 29 | p-use (34,35) / (34,36) | 29-30-32-34-35<br>29-30-32-34-36 |
| 35 | decisionOn | 29 | p-use (36,37) / (36,38) | 29-30-32-34-36-37<br>29-30-32-34-36-38 |
| 36 | decisionOn | 29 | c-use đỉnh 50 | 29-30-32-34-36-38-39-40-42-44-45-46-48-50<br>29-30-32-34-36-38-39-40-42-44-45-50 |
| 37 | decisionNo | 39 | c-use đỉnh 51 | 39-40-42-44-45-46-48-50-51<br>39-40-42-44-45-50-51 |
| 38 | decisionNo | 39 | c-use đỉnh 53 | 39-40-42-44-45-46-48-50-51-52-53<br>39-40-42-44-45-50-51-52-53 |
| 39 | decisionNo | 39 | p-use (40,41) / (40,42) | 39-40-41<br>39-40-42 |
| 40 | decisionNo | 39 | p-use (42,43) / (42,44) | 39-40-42-43<br>39-40-42-44 |
| 41 | rawAmount | 44 | p-use (45,46) / (45,50) | 44-45-46<br>44-45-50 |
| 42 | rawAmount | 44 | p-use (46,47) / (46,48) | 44-45-46-47<br>44-45-46-48 |
| 43 | rawAmount | 44 | p-use (48,49) / (48,50) | 44-45-46-48-49<br>44-45-46-48-50 |
| 44 | year | 50 | c-use đỉnh 51 | 50-51 |
| 45 | year | 50 | c-use đỉnh 53 | 50-51-52-53 |
| 46 | dup | 51 | p-use (52,53) / (52,67) | 51-52-53<br>51-52-67 |
| 47 | disciplineType | 54 | p-use (55,56) / (55,57) | 54-55-56<br>54-55-57 |
| 48 | disciplineType | 54 | p-use (57,58) / (57,59) | 54-55-57-58<br>54-55-57-59 |
| 49 | reason | 59 | p-use (60,61) / (60,62) | 59-60-61<br>59-60-62 |
| 50 | actionForm | 62 | p-use (63,64) / (63,65) | 62-63-64<br>62-63-65 |
| 51 | actionForm | 62 | p-use (65,66) / (65,67) | 62-63-65-66<br>62-63-65-67 |
| 52 | saved | 67 | c-use đỉnh 68 | 67-68 |
| 53 | saved | 67 | c-use đỉnh 69 | 67-68-69 |

*Complete-path thực thi được* (29 đường từ đỉnh `1` tới các đỉnh kết thúc: `P1 … P27` ứng với `Tc1 … Tc27`, cộng thêm `P28` cho nhánh trùng QĐ khi bỏ trống tiền thưởng và `P29` cho nhánh Kỷ luật lỗi trước ngày tuyển dụng):
- **P1** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-46-48-50-51-52-67-68-69 (Khen thưởng hợp lệ có tiền)
- **P2** = 1-2-3-5-6-8-10-24-25-27-29-30-32-34-36-38-54-55-57-59-60-62-63-65-67-68-69 (Kỷ luật hợp lệ)
- **P3** = 1-2-3-4 (Trống mã nhân sự)
- **P4** = 1-2-3-5-6-7 (Không tìm thấy nhân sự)
- **P5** = 1-2-3-5-6-8-9 (Nhân sự đã thôi việc)
- **P6** = 1-2-3-5-6-8-10-11-12-13 (Trống loại khen thưởng)
- **P7** = 1-2-3-5-6-8-10-11-12-14-15 (Loại khen thưởng > 255 ký tự)
- **P8** = 1-2-3-5-6-8-10-11-12-14-16-17-18 (Trống nội dung khen thưởng)
- **P9** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-21 (Trống tên khen thưởng)
- **P10** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-23 (Tên khen thưởng > 255 ký tự)
- **P11** = 1-2-3-5-6-8-10-24-25-26 (Trống tên kỷ luật)
- **P12** = 1-2-3-5-6-8-10-24-25-27-28 (Tên kỷ luật > 255 ký tự)
- **P13** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-31 (Trống ngày quyết định)
- **P14** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-33 (Ngày quyết định sai định dạng)
- **P15** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-35 (Khen thưởng: ngày quyết định trước ngày tuyển dụng)
- **P16** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-37 (Ngày quyết định sau ngày hiện tại)
- **P17** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-41 (Trống số quyết định)
- **P18** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-43 (Số quyết định > 50 ký tự)
- **P19** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-46-47 (Số tiền thưởng sai định dạng)
- **P20** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-46-48-49 (Khen thưởng tinh thần nhập tiền > 0)
- **P21** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-46-48-50-51-52-53 (Trùng số quyết định khi có tiền thưởng)
- **P22** = 1-2-3-5-6-8-10-24-25-27-29-30-32-34-36-38-54-55-56 (Trống loại kỷ luật)
- **P23** = 1-2-3-5-6-8-10-24-25-27-29-30-32-34-36-38-54-55-57-58 (Loại kỷ luật > 255 ký tự)
- **P24** = 1-2-3-5-6-8-10-24-25-27-29-30-32-34-36-38-54-55-57-59-60-61 (Trống lý do kỷ luật)
- **P25** = 1-2-3-5-6-8-10-24-25-27-29-30-32-34-36-38-54-55-57-59-60-62-63-64 (Trống hình thức xử lý)
- **P26** = 1-2-3-5-6-8-10-24-25-27-29-30-32-34-36-38-54-55-57-59-60-62-63-65-66 (Hình thức xử lý > 255 ký tự)
- **P27** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-50-51-52-67-68-69 (Khen thưởng hợp lệ trống tiền thưởng)
- **P28** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-50-51-52-53 (Trùng số quyết định khi trống tiền thưởng)
- **P29** = 1-2-3-5-6-8-10-24-25-27-29-30-32-34-35 (Kỷ luật: ngày quyết định trước ngày tuyển dụng)

*(Mọi biến đều chỉ `def` một lần nên tất cả `du-path` đều `def-clear`; không có bất thường dòng dữ liệu.)*

*Xét từng biến – đạt độ đo nào, vì sao:* theo lý thuyết, **All-c-uses** chỉ cần 1 `def-clear path` tới mỗi đỉnh `c-use`, còn **All-du-paths** yêu cầu đủ mọi `du-path` khả thi phân biệt qua các nhánh song song (`REWARD` có tiền `P1/P21`, `REWARD` trống tiền `P27/P28`, `DISCIPLINE` `P2/P29`).

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `employeeId` | {P1}: đi qua `1-2` tới `c-use` tại đỉnh 2. | {P1}: chỉ có 1 đỉnh `c-use` duy nhất tại 2. | không áp dụng – không xuất hiện trong `p-use`. | {P1}: chỉ có 1 `du-path` đơn `1-2`. |
| `empId` | {P1}: qua `2-3-5` tới `c-use` tại đỉnh 5. | {P1}: `P1` đi qua đủ cả 3 đỉnh `c-use` (5, 51, 67). | {P1, P3}: `P3` phủ `(3,4)`, `P1` phủ `(3,5)`. | {P1, P2, P3, P27}: từ `2` tới 51 phân nhánh có/trống tiền (`P1`, `P27`); tới 67 còn đi thêm qua nhánh `DISCIPLINE` (`P2`); `P3` phủ `(3,4)`. |
| `data` | {P1}: đi qua `1-..-11` tới sử dụng đầu tiên tại 11. | {P1, P2}: `P1` đi hết nhóm `c-use` của `REWARD` (`11, 16, 19, 29, 39, 44, 67, 69`); `P2` đi hết nhóm `DISCIPLINE` (`24, 54, 59, 62`). | {P1, P2, P20}: `P1` phủ `(10,11)`, `(38,39)`, `(48,50)`; `P2` phủ `(10,24)`, `(38,54)`; `P20` phủ `(48,49)`. | {P1, P2, P20, P27}: cần thêm `P27` để phủ `du-path` từ 1 tới `67, 69` đi qua cạnh trống tiền `(45,50)`. |
| `actorUserId` | {P1}: đi thẳng tới đỉnh `c-use` duy nhất là 68. | {P1}: chỉ có 1 đỉnh `c-use` tại 68 nên 1 đường tới 68 là đủ. | không áp dụng – không xuất hiện trong `p-use`. | {P1, P2, P27}: có 3 `du-path` khả thi tới đỉnh 68 qua `REWARD` có tiền (`P1`), `REWARD` trống tiền (`P27`) và `DISCIPLINE` (`P2`). |
| `employee` | {P1}: đi qua cạnh `(6,8)` tới nhánh đi tiếp. | không áp dụng – chỉ dùng trong điều kiện `p-use` tại 6, 8, 34. | {P1, P4, P5, P15}: `P4` phủ `(6,7)`, `P5` phủ `(8,9)`, `P15` phủ `(34,35)`, `P1` phủ `(6,8)`, `(8,10)`, `(34,36)`. | {P1, P2, P4, P5, P15, P29}: cặp từ 5 tới `(34,35)/(34,36)` rẽ qua cả `REWARD` (`P15/P1`) và `DISCIPLINE` nên cần thêm `P2` cho `(34,36)` và `P29` cho `(34,35)` nhánh `DISCIPLINE`. |
| `rewardType` | {P1}: qua `11-12-14-16`. | không áp dụng – chỉ kiểm tra ở `p-use` tại 12, 14. | {P1, P6, P7}: `P6` phủ `(12,13)`, `P7` phủ `(14,15)`, `P1` phủ `(12,14)` và `(14,16)`. | {P1, P6, P7}: mỗi cặp chỉ có 1 `du-path` đơn trong nhánh `REWARD`. |
| `content` | {P1}: qua `16-17-19`. | không áp dụng – chỉ kiểm tra ở `p-use` tại 17. | {P1, P8}: `P8` phủ `(17,18)`, `P1` phủ `(17,19)`. | {P1, P8}: có đúng 2 `du-path` đơn `16-17-18` và `16-17-19`. |
| `rewardName` | {P1}: qua `19-20-22-29`. | không áp dụng – chỉ kiểm tra ở `p-use` tại 20, 22. | {P1, P9, P10}: `P9` phủ `(20,21)`, `P10` phủ `(22,23)`, `P1` phủ `(20,22)` và `(22,29)`. | {P1, P9, P10}: mỗi cặp chỉ có 1 `du-path` đơn. |
| `disciplineName` | {P2}: qua `24-25-27-29`. | không áp dụng – chỉ kiểm tra ở `p-use` tại 25, 27. | {P2, P11, P12}: `P11` phủ `(25,26)`, `P12` phủ `(27,28)`, `P2` phủ `(25,27)` và `(27,29)`. | {P2, P11, P12}: mỗi cặp chỉ có 1 `du-path` đơn trong nhánh `DISCIPLINE`. |
| `decisionOn` | {P1}: qua chuỗi kiểm tra tới `c-use` 50. | {P1}: `P1` đi tới đỉnh `c-use` duy nhất là 50. | {P1, P13, P14, P15, P16}: `P13..P16` lần lượt phủ cạnh thoát tại 30, 32, 34, 36; `P1` phủ các cạnh đi tiếp. | {P1, P13, P14, P15, P16, P27}: từ 29 tới 50 có 2 `du-path` qua `(45,46)` (`P1`) và qua `(45,50)` trống tiền (`P27`). |
| `decisionNo` | {P1}: qua `39-..-51`. | {P21}: `P21` đi qua cả 2 đỉnh `c-use` tại 51 và 53. | {P1, P17, P18}: `P17` phủ `(40,41)`, `P18` phủ `(42,43)`, `P1` phủ `(40,42)` và `(42,44)`. | {P1, P17, P18, P21, P27, P28}: thêm `P27` và `P28` để phủ cặp `du-path` đi qua nhánh trống tiền `(45,50)` tới 51 và 53. |
| `rawAmount` | {P1}: qua `44-45-46-48-50`. | không áp dụng – chỉ dùng trong `p-use` tại 45, 46, 48. | {P1, P19, P20, P27}: `P27` phủ `(45,50)`, `P19` phủ `(46,47)`, `P20` phủ `(48,49)`, `P1` phủ `(45,46)`, `(46,48)`, `(48,50)`. | {P1, P19, P20, P27}: mỗi cặp chỉ có 1 `du-path` đơn. |
| `year` | {P1}: qua `50-51`. | {P21}: `P21` đi qua đủ cả 2 đỉnh `c-use` là 51 và 53. | không áp dụng – không xuất hiện trong `p-use`. | {P21}: cả `50-51` và `50-51-52-53` đều nằm trọn trên `P21`. |
| `dup` | {P1}: qua `51-52-67`. | không áp dụng – chỉ kiểm tra ở `p-use` tại 52. | {P1, P21}: `P21` phủ `(52,53)` (`dup`), `P1` phủ `(52,67)` (`~dup`). | {P1, P21}: có đúng 2 `du-path` đơn `51-52-53` và `51-52-67`. |
| `disciplineType` | {P2}: qua `54-55-57-59`. | không áp dụng – chỉ kiểm tra ở `p-use` tại 55, 57. | {P2, P22, P23}: `P22` phủ `(55,56)`, `P23` phủ `(57,58)`, `P2` phủ `(55,57)` và `(57,59)`. | {P2, P22, P23}: mỗi cặp chỉ có 1 `du-path` đơn. |
| `reason` | {P2}: qua `59-60-62`. | không áp dụng – chỉ kiểm tra ở `p-use` tại 60. | {P2, P24}: `P24` phủ `(60,61)`, `P2` phủ `(60,62)`. | {P2, P24}: có đúng 2 `du-path` đơn `59-60-61` và `59-60-62`. |
| `actionForm` | {P2}: qua `62-63-65-67`. | không áp dụng – chỉ kiểm tra ở `p-use` tại 63, 65. | {P2, P25, P26}: `P25` phủ `(63,64)`, `P26` phủ `(65,66)`, `P2` phủ `(63,65)` và `(65,67)`. | {P2, P25, P26}: mỗi cặp chỉ có 1 `du-path` đơn. |
| `saved` | {P1}: qua `67-68`. | {P1}: `P1` đi qua đủ cả 2 đỉnh `c-use` là 68 và 69. | không áp dụng – không xuất hiện trong `p-use`. | {P1}: cả 2 `du-path` `67-68` và `67-68-69` đều nằm trên `P1`. |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:* lấy hội điều kiện các cạnh dọc theo `P1 … P29`, rút gọn theo quy tắc De Morgan sang dạng khẳng định và giải chọn đầu vào mẫu tương ứng.

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `empId && employee && workStatus !== "terminated" && evalType === "REWARD" && rewardType && rewardType.length <= 255 && content && rewardName && rewardName.length <= 255 && decisionOn && isValidDate(decisionOn) && decisionOn >= hiredOn && decisionOn <= today && decisionNo && decisionNo.length <= 50 && rawAmount !== "" && isValidAmount(rawAmount) && (rewardType !== "Khen thưởng tinh thần" \|\| Number(rawAmount) <= 0) && !dup` | `CB2026001`, `REWARD`, `"Khen thưởng vật chất"`, `T×128`, `"Hoàn thành xuất sắc"`, `"2026-05-15"`, `"1020/QĐ-KT-2026"`, `"1500000.50"`, `true/true` |
| P2 | `empId && employee && workStatus !== "terminated" && evalType !== "REWARD" && disciplineName && disciplineName.length <= 255 && decisionOn && isValidDate(decisionOn) && decisionOn >= hiredOn && decisionOn <= today && disciplineType && disciplineType.length <= 255 && reason && actionForm && actionForm.length <= 255` | `CB2026001`, `DISCIPLINE`, `"Kỷ luật hành chính"`, `"Vi phạm quy chế"`, `"2026-05-15"`, `"Đi muộn nhiều lần"`, `"Khiển trách"`, `false/false` |
| P3 | `!empId` | `employeeId = ""` |
| P4 | `empId && !employee` | `employeeId = "CB999999"` |
| P5 | `empId && employee && workStatus === "terminated"` | `employeeId = "CB2025108"` |
| P6 | `empId && employee && workStatus !== "terminated" && evalType === "REWARD" && !rewardType` | `CB2026001`, `REWARD`, `rewardType = ""` |
| P7 | `... && rewardType && rewardType.length > 255` | `CB2026001`, `REWARD`, `rewardType = T×256` |
| P8 | `... && rewardType.length <= 255 && !content` | `CB2026001`, `REWARD`, `content = ""` |
| P9 | `... && content && !rewardName` | `CB2026001`, `REWARD`, `rewardName = ""` |
| P10 | `... && rewardName && rewardName.length > 255` | `CB2026001`, `REWARD`, `rewardName = T×256` |
| P11 | `empId && employee && workStatus !== "terminated" && evalType !== "REWARD" && !disciplineName` | `CB2026001`, `DISCIPLINE`, `disciplineName = ""` |
| P12 | `... && evalType !== "REWARD" && disciplineName && disciplineName.length > 255` | `CB2026001`, `DISCIPLINE`, `disciplineName = T×256` |
| P13 | `... (qua nhánh REWARD hợp lệ tên) && !decisionOn` | `CB2026001`, `REWARD`, `decisionOn = "   "` |
| P14 | `... && decisionOn && !isValidDate(decisionOn)` | `CB2026001`, `REWARD`, `decisionOn = "2026-02-31"` |
| P15 | `... && isValidDate(decisionOn) && decisionOn < hiredOn` | `CB2026001`, `REWARD`, `decisionOn = "2020-08-31"` |
| P16 | `... && decisionOn >= hiredOn && decisionOn > today` | `CB2026001`, `REWARD`, `decisionOn = "2026-10-10"` |
| P17 | `... && decisionOn <= today && evalType === "REWARD" && !decisionNo` | `CB2026001`, `REWARD`, `decisionNo = "   "` |
| P18 | `... && decisionNo && decisionNo.length > 50` | `CB2026001`, `REWARD`, `decisionNo = X×51` |
| P19 | `... && decisionNo.length <= 50 && rawAmount !== "" && !isValidAmount(rawAmount)` | `CB2026001`, `REWARD`, `rewardAmount = "1000.123"` |
| P20 | `... && isValidAmount(rawAmount) && rewardType === "Khen thưởng tinh thần" && Number(rawAmount) > 0` | `CB2026001`, `REWARD`, `"Khen thưởng tinh thần"`, `rewardAmount = "500000"` |
| P21 | `... && rawAmount !== "" && (tiền hợp lệ) && dup` | `CB2026001`, `REWARD`, `decisionNo = "099/QĐ-KT-2026"`, `"2026-05-15"`, `"1500000.50"` |
| P22 | `... && decisionOn <= today && evalType !== "REWARD" && !disciplineType` | `CB2026001`, `DISCIPLINE`, `disciplineType = ""` |
| P23 | `... && disciplineType && disciplineType.length > 255` | `CB2026001`, `DISCIPLINE`, `disciplineType = T×256` |
| P24 | `... && disciplineType.length <= 255 && !reason` | `CB2026001`, `DISCIPLINE`, `reason = ""` |
| P25 | `... && reason && !actionForm` | `CB2026001`, `DISCIPLINE`, `actionForm = ""` |
| P26 | `... && actionForm && actionForm.length > 255` | `CB2026001`, `DISCIPLINE`, `actionForm = H×256` |
| P27 | `... && decisionNo.length <= 50 && rawAmount === "" && !dup` | `CB2026001`, `REWARD`, như `P1` nhưng `rewardAmount = ""` |
| P28 | `... && decisionNo.length <= 50 && rawAmount === "" && dup` | `CB2026001`, `REWARD`, `decisionNo = "099/QĐ-KT-2026"`, `"2026-05-15"`, `rewardAmount = ""` |
| P29 | `... (nhánh DISCIPLINE hợp lệ tên) && isValidDate(decisionOn) && decisionOn < hiredOn` | `CB2026001`, `DISCIPLINE`, `decisionOn = "2020-08-31"` |

| Mã ca | Đường đi | Đầu vào chính | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
|---|---|---|---|---|---|
| DF1 | P1 | `CB2026001`, `REWARD`, vật chất, QĐ `"1020/QĐ-KT-2026"`, tiền `"1500000.50"` | "Ghi nhận khen thưởng thành công" | Đúng như mong đợi | All-defs & All-c-uses nhóm REWARD; du-path nhánh có tiền; p-use (52,67) |
| DF2 | P2 | `CB2026001`, `DISCIPLINE`, `"Kỷ luật hành chính"`, `false/false` | "Ghi nhận kỷ luật thành công" | Đúng như mong đợi | All-defs & All-c-uses nhóm DISCIPLINE; du-path nhánh Kỷ luật của `data, empId, employee, actorUserId` |
| DF3 | P3 | `employeeId = ""` | Lỗi "Vui lòng nhập mã nhân sự" | Đúng như mong đợi | All-p-uses còn lại của `empId` (3,4) |
| DF4 | P4 | `employeeId = "CB999999"` | Lỗi "Không tìm thấy nhân sự" | Đúng như mong đợi | p-use (6,7) của `employee` |
| DF5 | P5 | `employeeId = "CB2025108"` | Lỗi "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." | Đúng như mong đợi | p-use (8,9) của `employee` |
| DF6 | P6 | `CB2026001`, `REWARD`, `rewardType = ""` | Lỗi "Loại khen thưởng không được để trống" | Đúng như mong đợi | p-use (12,13) của `rewardType` |
| DF7 | P7 | `CB2026001`, `REWARD`, `rewardType = T×256` | Lỗi "Loại khen thưởng không được vượt quá 255 ký tự" | Đúng như mong đợi | All-p-uses còn lại của `rewardType` (14,15) |
| DF8 | P8 | `CB2026001`, `REWARD`, `content = ""` | Lỗi "Nội dung không được để trống" | Đúng như mong đợi | All-p-uses còn lại của `content` (17,18) |
| DF9 | P9 | `CB2026001`, `REWARD`, `rewardName = ""` | Lỗi "Tên khen thưởng không được để trống" | Đúng như mong đợi | p-use (20,21) của `rewardName` |
| DF10 | P10 | `CB2026001`, `REWARD`, `rewardName = T×256` | Lỗi "Tên đánh giá không được vượt quá 255 ký tự" | Đúng như mong đợi | All-p-uses còn lại của `rewardName` (22,23) |
| DF11 | P11 | `CB2026001`, `DISCIPLINE`, `disciplineName = ""` | Lỗi "Tên kỷ luật không được để trống" | Đúng như mong đợi | p-use (25,26) của `disciplineName` |
| DF12 | P12 | `CB2026001`, `DISCIPLINE`, `disciplineName = T×256` | Lỗi "Tên đánh giá không được vượt quá 255 ký tự" | Đúng như mong đợi | All-p-uses còn lại của `disciplineName` (27,28) |
| DF13 | P13 | `CB2026001`, `REWARD`, `decisionOn = "   "` | Lỗi "Ngày quyết định không được để trống" | Đúng như mong đợi | p-use (30,31) của `decisionOn` |
| DF14 | P14 | `CB2026001`, `REWARD`, `decisionOn = "2026-02-31"` | Lỗi "Ngày quyết định không hợp lệ" | Đúng như mong đợi | p-use (32,33) của `decisionOn` |
| DF15 | P15 | `CB2026001`, `REWARD`, `decisionOn = "2020-08-31"` | Lỗi "Ngày quyết định không được trước ngày tuyển dụng của nhân sự" | Đúng như mong đợi | p-use (34,35) của `decisionOn` và nhánh REWARD của `employee` |
| DF16 | P16 | `CB2026001`, `REWARD`, `decisionOn = "2026-10-10"` | Lỗi "Ngày quyết định không được sau ngày hiện tại" | Đúng như mong đợi | All-p-uses còn lại của `decisionOn` (36,37) |
| DF17 | P17 | `CB2026001`, `REWARD`, `decisionNo = "   "` | Lỗi "Số quyết định không được để trống" | Đúng như mong đợi | p-use (40,41) của `decisionNo` |
| DF18 | P18 | `CB2026001`, `REWARD`, `decisionNo = X×51` | Lỗi "Số quyết định không được vượt quá 50 ký tự" | Đúng như mong đợi | All-p-uses còn lại của `decisionNo` (42,43) |
| DF19 | P19 | `CB2026001`, `REWARD`, `rewardAmount = "1000.123"` | Lỗi "Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân" | Đúng như mong đợi | p-use (46,47) của `rawAmount` |
| DF20 | P20 | `CB2026001`, `REWARD`, tinh thần, `rewardAmount = "500000"` | Lỗi "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0" | Đúng như mong đợi | p-use (48,49) của `rawAmount, data` |
| DF21 | P21 | `CB2026001`, `REWARD`, `decisionNo = "099/QĐ-KT-2026"`, tiền `"1500000.50"` | Lỗi trùng số quyết định năm `2026` | Đúng như mong đợi | c-use `decisionNo, year` (đỉnh 53 qua `(45,46)`); All-p-uses `dup` (52,53) |
| DF22 | P22 | `CB2026001`, `DISCIPLINE`, `disciplineType = ""` | Lỗi "Loại kỷ luật không được để trống" | Đúng như mong đợi | p-use (55,56) của `disciplineType` |
| DF23 | P23 | `CB2026001`, `DISCIPLINE`, `disciplineType = T×256` | Lỗi "Loại kỷ luật không được vượt quá 255 ký tự" | Đúng như mong đợi | All-p-uses còn lại của `disciplineType` (57,58) |
| DF24 | P24 | `CB2026001`, `DISCIPLINE`, `reason = ""` | Lỗi "Lý do không được để trống" | Đúng như mong đợi | All-p-uses còn lại của `reason` (60,61) |
| DF25 | P25 | `CB2026001`, `DISCIPLINE`, `actionForm = ""` | Lỗi "Hình thức xử lý không được để trống" | Đúng như mong đợi | p-use (63,64) của `actionForm` |
| DF26 | P26 | `CB2026001`, `DISCIPLINE`, `actionForm = H×256` | Lỗi "Hình thức xử lý không được vượt quá 255 ký tự" | Đúng như mong đợi | All-p-uses còn lại của `actionForm` (65,66) |
| DF27 | P27 | `CB2026001`, `REWARD`, như `P1` nhưng `rewardAmount = ""` | "Ghi nhận khen thưởng thành công", tiền rỗng | Đúng như mong đợi | All-p-uses còn lại của `rawAmount` (45,50); du-path trống tiền của `empId, data, actorUserId, decisionOn, decisionNo` |
| DF28 | P28 | `CB2026001`, `REWARD`, `decisionNo = "099/QĐ-KT-2026"`, `rewardAmount = ""` | Lỗi trùng số quyết định năm `2026` | Đúng như mong đợi | du-path qua `(45,50)` tới c-use đỉnh 53 của `decisionNo` |
| DF29 | P29 | `CB2026001`, `DISCIPLINE`, `decisionOn = "2020-08-31"` | Lỗi "Ngày quyết định không được trước ngày tuyển dụng của nhân sự" | Đúng như mong đợi | du-path nhánh DISCIPLINE của `employee` tại p-use (34,35) |

*Kết luận dòng dữ liệu:* bộ 29 ca **{DF1 … DF29}** (`DF1 … DF27` trùng `Tc1 … Tc27`, cộng `DF28`, `DF29`) đạt **All-du-paths** cho cả 18 biến, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.7: BỔ NHIỆM VÀ ĐIỀU CHUYỂN NHÂN SỰ CHO ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Hàm được phân tích (mã đầy đủ theo đặc tả UC 1.7):* `appointEmployee(orgUnitId, data, userId)` – kiểm tra đơn vị đích (`RB1`), chế độ và đơn vị nguồn (`RB3`), ngày bắt đầu (`RB3`, `RB5`), nhân sự, hợp đồng, trạng thái/đơn vị công tác (`RB4`), chức vụ trưởng duy nhất (`RB5`), và giao dịch đóng bổ nhiệm cũ / cập nhật trạng thái `"working"` (`RB6`). Điểm cuối API tham chiếu: `POST /api/org-units/:orgUnitId/assignments`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function appointEmployee(orgUnitId, data, userId) {
  const unit = await db.findOrgUnit(orgUnitId);                                // 1
  if (!unit || unit.status !== "active")                                       // 2
    throw new Error("Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm"); // 3
  if (data.mode === "TRANSFER") {                                              // 4
    if (!data.sourceOrgUnitId)                                                 // 5
      throw new Error("Vui lòng chọn đơn vị nguồn để điều chuyển");            // 6
    const srcUnit = await db.findOrgUnit(data.sourceOrgUnitId);                // 7
    if (!srcUnit || srcUnit.status !== "active")                               // 8
      throw new Error("Vui lòng chọn đơn vị nguồn để điều chuyển");            // 9
    if (data.sourceOrgUnitId === orgUnitId)                                    // 10
      throw new Error("Đơn vị nguồn không được trùng đơn vị đích");            // 11
  }
  if (!data.employeeId || !data.startedOn)                                     // 12
    throw new Error("Vui lòng nhập đầy đủ thông tin");                         // 13
  if (!isValidDate(data.startedOn))                                            // 14
    throw new Error("Ngày bắt đầu không hợp lệ");                              // 15
  if (data.startedOn < db.today())                                             // 16
    throw new Error("Ngày bắt đầu không được ở trong quá khứ");                // 17
  const employee = await db.findEmployeeById(data.employeeId);                 // 18
  if (!employee || employee.workStatus === "terminated")                       // 19
    throw new Error("Nhân sự đã thôi việc, không thể bổ nhiệm");               // 20
  if (employee.contractStatus !== "valid" && employee.contractStatus !== "renewal_wait") // 21
    throw new Error("Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"); // 22
  const active = await db.findActiveAssignments(data.employeeId);              // 23
  if (active.some((a) => a.orgUnitId === orgUnitId))                           // 24
    throw new Error("Nhân sự đã được bổ nhiệm tại đơn vị này");                // 25
  if (data.mode === "TRANSFER") {                                              // 26
    if (!active.some((a) => a.orgUnitId === data.sourceOrgUnitId))             // 27
      throw new Error("Nhân sự không đang công tác tại đơn vị nguồn đã chọn"); // 28
  } else if (employee.workStatus !== "pending" || active.length > 0) {         // 29
    throw new Error("Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"); // 30
  }
  if (data.startedOn < unit.establishedOn)                                     // 31
    throw new Error("Ngày bắt đầu không được trước ngày thành lập đơn vị");    // 32
  if (data.startedOn > employee.contractExpiredOn)                             // 33
    throw new Error("Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự"); // 34
  if (isLeaderPosition(data.positionTitle)) {                                  // 35
    const hasLeader = await db.hasActiveLeader(orgUnitId, data.positionTitle); // 36
    if (hasLeader)                                                             // 37
      throw new Error("Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới"); // 38
  }
  if (data.mode === "TRANSFER")                                                // 39
    await db.endAssignment(data.employeeId, data.sourceOrgUnitId, data.startedOn); // 40
  const created = await db.insertAssignment(orgUnitId, data, userId);          // 41
  await db.updateEmployeeUnit(data.employeeId, orgUnitId, data.positionTitle, "working"); // 42
  return { id: created.id, message: "Bổ nhiệm thành công" };                   // 43
}
```

*Ghi chú:* `db.today()` trả về `"2026-10-09"` (khớp `09/10/2026` ở Đặc tả). `data.mode` là `"PENDING"` (Nhân sự chờ xét) hoặc `"TRANSFER"` (Điều chuyển từ đơn vị khác); `RB2` (nút Hủy) đóng hộp thoại trên UI trước khi gọi hàm. Tiền đề dữ liệu mẫu (đồng bộ Đặc tả):
- Đơn vị: `Khoa CNTT` (`active`, thành lập `"2000-09-01"`, chưa có Trưởng khoa), `Khoa Cơ khí` (`active`, thành lập `"2005-09-01"`, đã có `Trưởng khoa`), `Phòng Thiết bị` (`active`, thành lập `"2010-01-01"`), `Đơn vị mới` (`active`, thành lập `"2026-10-15"`), `Trung tâm Tin học` (`dissolved`), không có `u-404`.
- Nhân sự: `CB2026010` (`pending`, HĐ `valid` hết hạn `"2027-12-31"`, chưa phân công), `CB2026012` (`pending`, HĐ `renewal_wait` hết hạn `"2026-10-31"`, chưa phân công), `CB2026011` (`working` tại `Phòng Thiết bị`, HĐ `valid` hết hạn `"2027-12-31"`), `CB2026013` (`pending`, HĐ `valid` nhưng còn bổ nhiệm mở ở `Phòng Thiết bị`), `CB2026001` (`working` tại `Khoa CNTT`, HĐ `valid`), `CB2026015` (`no_contract`), `CB2025108` (`terminated`), không có `CB999999`.

*Đối chiếu mã nguồn với đặc tả (`RB1–RB6` và `X1–X6`):*
- `RB1` *(câu 1–3 – đơn vị đích `X1(1)–(2)`)*: truy vấn `orgUnitId` và chặn ngay nếu đơn vị không tồn tại `X1(1)` hoặc không `"active"` `X1(2)` (`1–3`).
- `RB2` *(Nút "Hủy")*: đóng hộp thoại trên giao diện trước khi gọi `appointEmployee`.
- `RB3` *(câu 4–17 – kiểm tra biểu mẫu `X2(1), X3(1)–(2), X4, X6(1)–(2)`)*: nếu `X2 = "TRANSFER"` (`4`), kiểm tra đã chọn `X3` đang hoạt động `X3(1)` (`5–9`) và `X3 ≠ X1` theo `X3(2)` (`10–11`); tiếp theo kiểm tra bắt buộc `X4, X6` (`12–13`), ngày có thật `X6(1)` (`14–15`) và `X6 >= today` theo `X6(2)` (`16–17`).
- `RB4` *(câu 18–30 – kiểm tra nhân sự `X4(1)–(5)` ↔ `X1, X2, X3`)*: kiểm tra `X4` tồn tại `X4(1)` và chưa `"terminated"` `X4(2)` (`18–20`), hợp đồng `"valid"` hoặc `"renewal_wait"` theo `X4(3)` (`21–22`), chưa bổ nhiệm tại `X1` theo `X4(4)` (`23–25`); rồi kiểm tra chéo theo `X4(5)`: điều chuyển phải đang mở bổ nhiệm ở `X3` (`26–28`), chờ xét phải đang `"pending"` và chưa có bổ nhiệm mở (`29–30`).
- `RB5` *(câu 31–38 – ràng buộc nghiệp vụ `X6(3)–(4), X5(2)`)*: kiểm tra `X6 >= unit.establishedOn` theo `X6(3)` (`31–32`), `X6 <= employee.contractExpiredOn` theo `X6(4)` (`33–34`), và nếu `X5` là chức vụ trưởng (`isLeaderPosition`) thì `X1` chưa có trưởng đương nhiệm theo `X5(2)` (`35–38`).
- `RB6` *(câu 39–43 – giao dịch cập nhật kèm `X5(1)`)*: khi mọi điều kiện đều đạt, nếu `X2 = "TRANSFER"` thì đóng phân công cũ tại `X3` với ngày kết thúc `= X6` (`39–40`); sau đó tạo phân công mới ở `X1` (`41`), cập nhật đơn vị, chức vụ `X5(1)` và trạng thái `"working"` (`42`), rồi trả kết quả (`43`).

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

Hàm gồm 43 câu lệnh, gộp đoạn cuối (`41,42,43`) cùng 19 điểm quyết định (`2, 4, 5, 8, 10, 12, 14, 16, 19, 21, 24, 26, 27, 29, 31, 33, 35, 37, 39`) ứng với 38 nhánh Đúng/Sai; 15 lệnh `throw` và đoạn `return` (`41,42,43`) nối về `end`.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|Đ| n3[3]
    n2 -->|S| n4{4}
    n4 -->|Đ: TRANSFER| n5{5}
    n5 -->|Đ| n6[6]
    n5 -->|S| n7[7]
    n7 --> n8{8}
    n8 -->|Đ| n9[9]
    n8 -->|S| n10{10}
    n10 -->|Đ| n11[11]
    n10 -->|S| n12{12}
    n4 -->|S: PENDING| n12
    n12 -->|Đ| n13[13]
    n12 -->|S| n14{14}
    n14 -->|Đ| n15[15]
    n14 -->|S| n16{16}
    n16 -->|Đ| n17[17]
    n16 -->|S| n18[18]
    n18 --> n19{19}
    n19 -->|Đ| n20[20]
    n19 -->|S| n21{21}
    n21 -->|Đ| n22[22]
    n21 -->|S| n23[23]
    n23 --> n24{24}
    n24 -->|Đ| n25[25]
    n24 -->|S| n26{26}
    n26 -->|Đ: TRANSFER| n27{27}
    n27 -->|Đ| n28[28]
    n27 -->|S| n31{31}
    n26 -->|S: PENDING| n29{29}
    n29 -->|Đ| n30[30]
    n29 -->|S| n31
    n31 -->|Đ| n32[32]
    n31 -->|S| n33{33}
    n33 -->|Đ| n34[34]
    n33 -->|S| n35{35}
    n35 -->|Đ: trưởng| n36[36]
    n36 --> n37{37}
    n37 -->|Đ| n38[38]
    n37 -->|S| n39{39}
    n35 -->|S| n39
    n39 -->|Đ: TRANSFER| n40[40]
    n40 --> n4143["41,42,43"]
    n39 -->|S: PENDING| n4143
    n3 --> E(((end)))
    n6 --> E
    n9 --> E
    n11 --> E
    n13 --> E
    n15 --> E
    n17 --> E
    n20 --> E
    n22 --> E
    n25 --> E
    n28 --> E
    n30 --> E
    n32 --> E
    n34 --> E
    n38 --> E
    n4143 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* hàm có 15 lệnh `throw` (`3, 6, 9, 11, 13, 15, 17, 20, 22, 25, 28, 30, 32, 34, 38`) cùng 2 luồng ghi dữ liệu (`Tc1` Chờ xét và `Tc2` Điều chuyển qua câu `40`). Tổng cộng **17 đường đi** (`Tc1 … Tc17`) đã thực thi đủ 43/43 câu lệnh (`Tc17` đã chạy qua câu `36, 37` trước khi vào `38`; nhánh `37` Sai sẽ được bổ sung ở độ đo C2).

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 29 → 31 → 33 → 35 → 39 → 41,42,43 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026010`, `"Không chức vụ"`, `"2027-05-20"` | "Bổ nhiệm thành công", cập nhật đơn vị & `working` | Đúng như mong đợi |
| Tc2 | start → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 27 → 31 → 33 → 35 → 39 → 40 → 41,42,43 → end | `Khoa CNTT`, `mode="TRANSFER"`, `source="Phòng Thiết bị"`, `CB2026011`, `"Giảng viên"`, `"2026-10-15"` | "Bổ nhiệm thành công", đóng phân công ở `Phòng Thiết bị`, mở ở `Khoa CNTT` | Đúng như mong đợi |
| Tc3 | start → 1 → 2 → 3 → end | `Trung tâm Tin học` (`dissolved`), `mode="PENDING"`, `CB2026010`, `"2027-05-20"` | Lỗi "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" | Đúng như mong đợi |
| Tc4 | start → 1 → 2 → 4 → 5 → 6 → end | `Khoa CNTT`, `mode="TRANSFER"`, `source=""` | Lỗi "Vui lòng chọn đơn vị nguồn để điều chuyển" | Đúng như mong đợi |
| Tc5 | start → 1 → 2 → 4 → 5 → 7 → 8 → 9 → end | `Khoa CNTT`, `mode="TRANSFER"`, `source="Trung tâm Tin học"` (`dissolved`) | Lỗi "Vui lòng chọn đơn vị nguồn để điều chuyển" | Đúng như mong đợi |
| Tc6 | start → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → end | `Khoa CNTT`, `mode="TRANSFER"`, `source="Khoa CNTT"` | Lỗi "Đơn vị nguồn không được trùng đơn vị đích" | Đúng như mong đợi |
| Tc7 | start → 1 → 2 → 4 → 12 → 13 → end | `Khoa CNTT`, `mode="PENDING"`, `employeeId=""`, `"2027-05-20"` | Lỗi "Vui lòng nhập đầy đủ thông tin" | Đúng như mong đợi |
| Tc8 | start → 1 → 2 → 4 → 12 → 14 → 15 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026010`, `startedOn="2026-11-31"` | Lỗi "Ngày bắt đầu không hợp lệ" | Đúng như mong đợi |
| Tc9 | start → 1 → 2 → 4 → 12 → 14 → 16 → 17 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026010`, `startedOn="2026-10-08"` | Lỗi "Ngày bắt đầu không được ở trong quá khứ" | Đúng như mong đợi |
| Tc10 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 20 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2025108` (`terminated`), `"2027-05-20"` | Lỗi "Nhân sự đã thôi việc, không thể bổ nhiệm" | Đúng như mong đợi |
| Tc11 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 22 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026015` (`no_contract`), `"2027-05-20"` | Lỗi "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm" | Đúng như mong đợi |
| Tc12 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 25 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026001` (đang ở `Khoa CNTT`), `"2027-05-20"` | Lỗi "Nhân sự đã được bổ nhiệm tại đơn vị này" | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 27 → 28 → end | `Khoa CNTT`, `mode="TRANSFER"`, `source="Khoa Cơ khí"`, `CB2026011` (ở `Phòng Thiết bị`), `"2026-10-15"` | Lỗi "Nhân sự không đang công tác tại đơn vị nguồn đã chọn" | Đúng như mong đợi |
| Tc14 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 29 → 30 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026011` (đang ở `Phòng Thiết bị`), `"2027-05-20"` | Lỗi "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" | Đúng như mong đợi |
| Tc15 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 29 → 31 → 32 → end | `Đơn vị mới` (lập `"2026-10-15"`), `mode="PENDING"`, `CB2026010`, `"2026-10-14"` | Lỗi "Ngày bắt đầu không được trước ngày thành lập đơn vị" | Đúng như mong đợi |
| Tc16 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 29 → 31 → 33 → 34 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026010` (HĐ hết `"2027-12-31"`), `"2028-01-01"` | Lỗi "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự" | Đúng như mong đợi |
| Tc17 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 29 → 31 → 33 → 35 → 36 → 37 → 38 → end | `Khoa Cơ khí` (đã có Trưởng khoa), `mode="PENDING"`, `CB2026010`, `"Trưởng khoa"`, `"2027-05-20"` | Lỗi "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới" | Đúng như mong đợi |

*Kết luận C1:* bộ 17 ca **{Tc1 … Tc17}** phủ 43/43 câu lệnh, đạt **C1 = 100%**.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* 19 điểm quyết định tương ứng 38 nhánh. 17 ca ở C1 còn thiếu đúng 1 nhánh: nhánh Sai của điểm `37` (`!hasLeader`, tức bổ nhiệm chức vụ trưởng tại đơn vị chưa có trưởng). Bổ sung **Tc18** (`Khoa CNTT` chưa có `Trưởng khoa`) để phủ trọn vẹn 38/38 nhánh.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!unit \|\| unit.status !== "active"` | Tc3 | Tc1, Tc2, Tc4..Tc18 |
| 4 | `data.mode === "TRANSFER"` | Tc2, Tc4..Tc6, Tc13 | Tc1, Tc7..Tc12, Tc14..Tc18 |
| 5 | `!data.sourceOrgUnitId` | Tc4 | Tc2, Tc5, Tc6, Tc13 |
| 8 | `!srcUnit \|\| srcUnit.status !== "active"` | Tc5 | Tc2, Tc6, Tc13 |
| 10 | `data.sourceOrgUnitId === orgUnitId` | Tc6 | Tc2, Tc13 |
| 12 | `!data.employeeId \|\| !data.startedOn` | Tc7 | Tc1, Tc2, Tc8..Tc18 |
| 14 | `!isValidDate(data.startedOn)` | Tc8 | Tc1, Tc2, Tc9..Tc18 |
| 16 | `data.startedOn < db.today()` | Tc9 | Tc1, Tc2, Tc10..Tc18 |
| 19 | `!employee \|\| employee.workStatus === "terminated"` | Tc10 | Tc1, Tc2, Tc11..Tc18 |
| 21 | `contractStatus !== "valid" && contractStatus !== "renewal_wait"` | Tc11 | Tc1, Tc2, Tc12..Tc18 |
| 24 | `active.some(a => a.orgUnitId === orgUnitId)` | Tc12 | Tc1, Tc2, Tc13..Tc18 |
| 26 | `data.mode === "TRANSFER"` | Tc2, Tc13 | Tc1, Tc14..Tc18 |
| 27 | `!active.some(a => a.orgUnitId === data.sourceOrgUnitId)` | Tc13 | Tc2 |
| 29 | `employee.workStatus !== "pending" \|\| active.length > 0` | Tc14 | Tc1, Tc15..Tc18 |
| 31 | `data.startedOn < unit.establishedOn` | Tc15 | Tc1, Tc2, Tc16..Tc18 |
| 33 | `data.startedOn > employee.contractExpiredOn` | Tc16 | Tc1, Tc2, Tc17, Tc18 |
| 35 | `isLeaderPosition(data.positionTitle)` | Tc17, Tc18 | Tc1, Tc2 |
| 37 | `hasLeader` | Tc17 | Tc18 |
| 39 | `data.mode === "TRANSFER"` | Tc2 | Tc1, Tc18 |

*Bảng ca kiểm thử C2 (tách riêng, gồm toàn bộ 18 ca phủ 38 nhánh):*

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 29 → 31 → 33 → 35 → 39 → 41,42,43 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026010`, `"Không chức vụ"`, `"2027-05-20"` | "Bổ nhiệm thành công", cập nhật đơn vị & `working` | Đúng như mong đợi |
| Tc2 | start → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 27 → 31 → 33 → 35 → 39 → 40 → 41,42,43 → end | `Khoa CNTT`, `mode="TRANSFER"`, `source="Phòng Thiết bị"`, `CB2026011`, `"Giảng viên"`, `"2026-10-15"` | "Bổ nhiệm thành công", đóng phân công ở `Phòng Thiết bị`, mở ở `Khoa CNTT` | Đúng như mong đợi |
| Tc3 | start → 1 → 2 → 3 → end | `Trung tâm Tin học` (`dissolved`), `mode="PENDING"`, `CB2026010`, `"2027-05-20"` | Lỗi "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" | Đúng như mong đợi |
| Tc4 | start → 1 → 2 → 4 → 5 → 6 → end | `Khoa CNTT`, `mode="TRANSFER"`, `source=""` | Lỗi "Vui lòng chọn đơn vị nguồn để điều chuyển" | Đúng như mong đợi |
| Tc5 | start → 1 → 2 → 4 → 5 → 7 → 8 → 9 → end | `Khoa CNTT`, `mode="TRANSFER"`, `source="Trung tâm Tin học"` (`dissolved`) | Lỗi "Vui lòng chọn đơn vị nguồn để điều chuyển" | Đúng như mong đợi |
| Tc6 | start → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → end | `Khoa CNTT`, `mode="TRANSFER"`, `source="Khoa CNTT"` | Lỗi "Đơn vị nguồn không được trùng đơn vị đích" | Đúng như mong đợi |
| Tc7 | start → 1 → 2 → 4 → 12 → 13 → end | `Khoa CNTT`, `mode="PENDING"`, `employeeId=""`, `"2027-05-20"` | Lỗi "Vui lòng nhập đầy đủ thông tin" | Đúng như mong đợi |
| Tc8 | start → 1 → 2 → 4 → 12 → 14 → 15 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026010`, `startedOn="2026-11-31"` | Lỗi "Ngày bắt đầu không hợp lệ" | Đúng như mong đợi |
| Tc9 | start → 1 → 2 → 4 → 12 → 14 → 16 → 17 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026010`, `startedOn="2026-10-08"` | Lỗi "Ngày bắt đầu không được ở trong quá khứ" | Đúng như mong đợi |
| Tc10 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 20 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2025108` (`terminated`), `"2027-05-20"` | Lỗi "Nhân sự đã thôi việc, không thể bổ nhiệm" | Đúng như mong đợi |
| Tc11 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 22 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026015` (`no_contract`), `"2027-05-20"` | Lỗi "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm" | Đúng như mong đợi |
| Tc12 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 25 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026001` (đang ở `Khoa CNTT`), `"2027-05-20"` | Lỗi "Nhân sự đã được bổ nhiệm tại đơn vị này" | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 27 → 28 → end | `Khoa CNTT`, `mode="TRANSFER"`, `source="Khoa Cơ khí"`, `CB2026011` (ở `Phòng Thiết bị`), `"2026-10-15"` | Lỗi "Nhân sự không đang công tác tại đơn vị nguồn đã chọn" | Đúng như mong đợi |
| Tc14 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 29 → 30 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026011` (đang ở `Phòng Thiết bị`), `"2027-05-20"` | Lỗi "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" | Đúng như mong đợi |
| Tc15 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 29 → 31 → 32 → end | `Đơn vị mới` (lập `"2026-10-15"`), `mode="PENDING"`, `CB2026010`, `"2026-10-14"` | Lỗi "Ngày bắt đầu không được trước ngày thành lập đơn vị" | Đúng như mong đợi |
| Tc16 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 29 → 31 → 33 → 34 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026010` (HĐ hết `"2027-12-31"`), `"2028-01-01"` | Lỗi "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự" | Đúng như mong đợi |
| Tc17 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 29 → 31 → 33 → 35 → 36 → 37 → 38 → end | `Khoa Cơ khí` (đã có Trưởng khoa), `mode="PENDING"`, `CB2026010`, `"Trưởng khoa"`, `"2027-05-20"` | Lỗi "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới" | Đúng như mong đợi |
| Tc18 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 29 → 31 → 33 → 35 → 36 → 37 → 39 → 41,42,43 → end | `Khoa CNTT` (chưa có Trưởng khoa), `mode="PENDING"`, `CB2026010`, `"Trưởng khoa"`, `"2027-05-20"` | "Bổ nhiệm thành công", bổ nhiệm `Trưởng khoa` tại `Khoa CNTT` | Đúng như mong đợi |

*Kết luận C2:* bộ 18 ca **{Tc1 … Tc18}** phủ 38/38 nhánh, đạt **C2 = 100%**.

**e) Độ đo C3 – bao phủ điều kiện con**

*Đồ thị dòng điều khiển ứng với C3:* 6 điểm quyết định phức hợp được tách theo đánh giá tắt:
- Câu 2: **2a** `!unit`, **2b** `unit.status !== "active"` (`||`).
- Câu 8: **8a** `!srcUnit`, **8b** `srcUnit.status !== "active"` (`||`).
- Câu 12: **12a** `!data.employeeId`, **12b** `!data.startedOn` (`||`).
- Câu 19: **19a** `!employee`, **19b** `employee.workStatus === "terminated"` (`||`).
- Câu 21: **21a** `contractStatus !== "valid"`, **21b** `contractStatus !== "renewal_wait"` (`&&`).
- Câu 29: **29a** `employee.workStatus !== "pending"`, **29b** `active.length > 0` (`||`).

Kết hợp với 13 điều kiện đơn, toàn hàm có **25 điều kiện con** (tương ứng 50 giá trị Đ/S cần phủ).

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2a{"2a: !unit"}
    n2a -->|Đ| n3[3]
    n2a -->|S| n2b{"2b: !active"}
    n2b -->|Đ| n3
    n2b -->|S| n4{4}
    n4 -->|Đ| n5{5}
    n5 -->|Đ| n6[6]
    n5 -->|S| n7[7]
    n7 --> n8a{"8a: !srcUnit"}
    n8a -->|Đ| n9[9]
    n8a -->|S| n8b{"8b: !srcActive"}
    n8b -->|Đ| n9
    n8b -->|S| n10{10}
    n10 -->|Đ| n11[11]
    n10 -->|S| n12a{"12a: !employeeId"}
    n4 -->|S| n12a
    n12a -->|Đ| n13[13]
    n12a -->|S| n12b{"12b: !startedOn"}
    n12b -->|Đ| n13
    n12b -->|S| n14{14}
    n14 -->|Đ| n15[15]
    n14 -->|S| n16{16}
    n16 -->|Đ| n17[17]
    n16 -->|S| n18[18]
    n18 --> n19a{"19a: !employee"}
    n19a -->|Đ| n20[20]
    n19a -->|S| n19b{"19b: terminated"}
    n19b -->|Đ| n20
    n19b -->|S| n21a{"21a: != valid"}
    n21a -->|Đ| n21b{"21b: != renewal_wait"}
    n21a -->|S| n23[23]
    n21b -->|Đ| n22[22]
    n21b -->|S| n23
    n23 --> n24{24}
    n24 -->|Đ| n25[25]
    n24 -->|S| n26{26}
    n26 -->|Đ| n27{27}
    n27 -->|Đ| n28[28]
    n27 -->|S| n31{31}
    n26 -->|S| n29a{"29a: != pending"}
    n29a -->|Đ| n30[30]
    n29a -->|S| n29b{"29b: active>0"}
    n29b -->|Đ| n30
    n29b -->|S| n31
    n31 -->|Đ| n32[32]
    n31 -->|S| n33{33}
    n33 -->|Đ| n34[34]
    n33 -->|S| n35{35}
    n35 -->|Đ| n36[36]
    n36 --> n37{37}
    n37 -->|Đ| n38[38]
    n37 -->|S| n39{39}
    n35 -->|S| n39
    n39 -->|Đ| n40[40]
    n40 --> n4143["41,42,43"]
    n39 -->|S| n4143
    n3 --> E(((end)))
    n6 --> E
    n9 --> E
    n11 --> E
    n13 --> E
    n15 --> E
    n17 --> E
    n20 --> E
    n22 --> E
    n25 --> E
    n28 --> E
    n30 --> E
    n32 --> E
    n34 --> E
    n38 --> E
    n4143 --> E
```

*Cách sinh ca kiểm thử:* bổ sung 6 ca (`Tc19 … Tc24`) để phủ vế trái/phải còn thiếu của 6 biểu thức phức hợp.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2a | `!unit` | Tc19 | Tc1..Tc18, Tc20..Tc24 |
| 2b | `unit.status !== "active"` | Tc3 | Tc1, Tc2, Tc4..Tc18, Tc20..Tc24 |
| 4 | `data.mode === "TRANSFER"` | Tc2, Tc4..Tc6, Tc13, Tc20 | Tc1, Tc7..Tc12, Tc14..Tc18, Tc21..Tc24 |
| 5 | `!data.sourceOrgUnitId` | Tc4 | Tc2, Tc5, Tc6, Tc13, Tc20 |
| 8a | `!srcUnit` | Tc20 | Tc2, Tc5, Tc6, Tc13 |
| 8b | `srcUnit.status !== "active"` | Tc5 | Tc2, Tc6, Tc13 |
| 10 | `data.sourceOrgUnitId === orgUnitId` | Tc6 | Tc2, Tc13 |
| 12a | `!data.employeeId` | Tc7 | Tc1, Tc2, Tc8..Tc18, Tc21..Tc24 |
| 12b | `!data.startedOn` | Tc21 | Tc1, Tc2, Tc8..Tc18, Tc22..Tc24 |
| 14 | `!isValidDate(data.startedOn)` | Tc8 | Tc1, Tc2, Tc9..Tc18, Tc22..Tc24 |
| 16 | `data.startedOn < db.today()` | Tc9 | Tc1, Tc2, Tc10..Tc18, Tc22..Tc24 |
| 19a | `!employee` | Tc22 | Tc1, Tc2, Tc10..Tc18, Tc23, Tc24 |
| 19b | `employee.workStatus === "terminated"` | Tc10 | Tc1, Tc2, Tc11..Tc18, Tc23, Tc24 |
| 21a | `contractStatus !== "valid"` | Tc11, Tc23 | Tc1, Tc2, Tc12..Tc18, Tc24 |
| 21b | `contractStatus !== "renewal_wait"` | Tc11 | Tc23 |
| 24 | `active.some(a => a.orgUnitId === orgUnitId)` | Tc12 | Tc1, Tc2, Tc13..Tc18, Tc23, Tc24 |
| 26 | `data.mode === "TRANSFER"` | Tc2, Tc13 | Tc1, Tc14..Tc18, Tc23, Tc24 |
| 27 | `!active.some(a => a.orgUnitId === data.sourceOrgUnitId)` | Tc13 | Tc2 |
| 29a | `employee.workStatus !== "pending"` | Tc14 | Tc1, Tc15..Tc18, Tc23, Tc24 |
| 29b | `active.length > 0` | Tc24 | Tc1, Tc15..Tc18, Tc23 |
| 31 | `data.startedOn < unit.establishedOn` | Tc15 | Tc1, Tc2, Tc16..Tc18, Tc23 |
| 33 | `data.startedOn > employee.contractExpiredOn` | Tc16 | Tc1, Tc2, Tc17, Tc18, Tc23 |
| 35 | `isLeaderPosition(data.positionTitle)` | Tc17, Tc18 | Tc1, Tc2, Tc23 |
| 37 | `hasLeader` | Tc17 | Tc18 |
| 39 | `data.mode === "TRANSFER"` | Tc2 | Tc1, Tc18, Tc23 |

| Mã ca (bổ sung C3) | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc19 | start → 1 → 2a → 3 → end | `orgUnitId = "u-404"` (không tồn tại) | Lỗi "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" | Đúng như mong đợi |
| Tc20 | start → 1 → 2a → 2b → 4 → 5 → 7 → 8a → 9 → end | `Khoa CNTT`, `mode="TRANSFER"`, `source="u-404"` (không tồn tại) | Lỗi "Vui lòng chọn đơn vị nguồn để điều chuyển" | Đúng như mong đợi |
| Tc21 | start → 1 → 2a → 2b → 4 → 12a → 12b → 13 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026010`, `startedOn=""` | Lỗi "Vui lòng nhập đầy đủ thông tin" | Đúng như mong đợi |
| Tc22 | start → 1 → 2a → 2b → 4 → 12a → 12b → 14 → 16 → 18 → 19a → 20 → end | `Khoa CNTT`, `mode="PENDING"`, `CB999999` (không tồn tại), `"2027-05-20"` | Lỗi "Nhân sự đã thôi việc, không thể bổ nhiệm" | Đúng như mong đợi |
| Tc23 | start → 1 → 2a → 2b → 4 → 12a → 12b → 14 → 16 → 18 → 19a → 19b → 21a → 21b → 23 → 24 → 26 → 29a → 29b → 31 → 33 → 35 → 39 → 41,42,43 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026012` (HĐ `renewal_wait`), `"2026-10-20"` | "Bổ nhiệm thành công" | Đúng như mong đợi |
| Tc24 | start → 1 → 2a → 2b → 4 → 12a → 12b → 14 → 16 → 18 → 19a → 19b → 21a → 23 → 24 → 26 → 29a → 29b → 30 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026013` (`pending` nhưng còn phân công mở ở `Phòng Thiết bị`), `"2027-05-20"` | Lỗi "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" | Đúng như mong đợi |

*(Kết hợp với 18 ca `Tc1 … Tc18` ở mục c và d.)*

*Kết luận C3:* bộ 24 ca **{Tc1 … Tc24}** phủ 50/50 giá trị điều kiện con, đạt **C3 = 100%**.

**f) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* tách mỗi câu lệnh thành 1 đỉnh (44 đỉnh) và thêm đỉnh `1` làm `def` của 3 tham số `orgUnitId`, `data`, `userId`, nên đỉnh `2 … 44` tương ứng câu `1 … 43` ở mục a. Các đỉnh `if` là đỉnh `Null` (`def = {}`, `c-use = {}`), biến điều kiện đặt ở `p-use` trên cạnh ra; đỉnh kết thúc là 15 đỉnh `throw` (`4, 7, 10, 12, 14, 16, 18, 21, 23, 26, 29, 31, 33, 35, 39`) và đỉnh `44` (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `orgUnitId`, `data`, `userId` – def tham số |
| 2 | `const unit = await db.findOrgUnit(orgUnitId)` (câu 1) |
| 3 | `if (!unit \|\| unit.status !== "active")` (câu 2) |
| 4 | `throw new Error("Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm")` (câu 3) |
| 5 | `if (data.mode === "TRANSFER")` (câu 4) |
| 6 | `if (!data.sourceOrgUnitId)` (câu 5) |
| 7 | `throw new Error("Vui lòng chọn đơn vị nguồn để điều chuyển")` (câu 6) |
| 8 | `const srcUnit = await db.findOrgUnit(data.sourceOrgUnitId)` (câu 7) |
| 9 | `if (!srcUnit \|\| srcUnit.status !== "active")` (câu 8) |
| 10 | `throw new Error("Vui lòng chọn đơn vị nguồn để điều chuyển")` (câu 9) |
| 11 | `if (data.sourceOrgUnitId === orgUnitId)` (câu 10) |
| 12 | `throw new Error("Đơn vị nguồn không được trùng đơn vị đích")` (câu 11) |
| 13 | `if (!data.employeeId \|\| !data.startedOn)` (câu 12) |
| 14 | `throw new Error("Vui lòng nhập đầy đủ thông tin")` (câu 13) |
| 15 | `if (!isValidDate(data.startedOn))` (câu 14) |
| 16 | `throw new Error("Ngày bắt đầu không hợp lệ")` (câu 15) |
| 17 | `if (data.startedOn < db.today())` (câu 16) |
| 18 | `throw new Error("Ngày bắt đầu không được ở trong quá khứ")` (câu 17) |
| 19 | `const employee = await db.findEmployeeById(data.employeeId)` (câu 18) |
| 20 | `if (!employee \|\| employee.workStatus === "terminated")` (câu 19) |
| 21 | `throw new Error("Nhân sự đã thôi việc, không thể bổ nhiệm")` (câu 20) |
| 22 | `if (employee.contractStatus !== "valid" && employee.contractStatus !== "renewal_wait")` (câu 21) |
| 23 | `throw new Error("Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm")` (câu 22) |
| 24 | `const active = await db.findActiveAssignments(data.employeeId)` (câu 23) |
| 25 | `if (active.some((a) => a.orgUnitId === orgUnitId))` (câu 24) |
| 26 | `throw new Error("Nhân sự đã được bổ nhiệm tại đơn vị này")` (câu 25) |
| 27 | `if (data.mode === "TRANSFER")` (câu 26) |
| 28 | `if (!active.some((a) => a.orgUnitId === data.sourceOrgUnitId))` (câu 27) |
| 29 | `throw new Error("Nhân sự không đang công tác tại đơn vị nguồn đã chọn")` (câu 28) |
| 30 | `else if (employee.workStatus !== "pending" \|\| active.length > 0)` (câu 29) |
| 31 | `throw new Error("Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển")` (câu 30) |
| 32 | `if (data.startedOn < unit.establishedOn)` (câu 31) |
| 33 | `throw new Error("Ngày bắt đầu không được trước ngày thành lập đơn vị")` (câu 32) |
| 34 | `if (data.startedOn > employee.contractExpiredOn)` (câu 33) |
| 35 | `throw new Error("Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự")` (câu 34) |
| 36 | `if (isLeaderPosition(data.positionTitle))` (câu 35) |
| 37 | `const hasLeader = await db.hasActiveLeader(orgUnitId, data.positionTitle)` (câu 36) |
| 38 | `if (hasLeader)` (câu 37) |
| 39 | `throw new Error("Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới")` (câu 38) |
| 40 | `if (data.mode === "TRANSFER")` (câu 39) |
| 41 | `await db.endAssignment(data.employeeId, data.sourceOrgUnitId, data.startedOn)` (câu 40) |
| 42 | `const created = await db.insertAssignment(orgUnitId, data, userId)` (câu 41) |
| 43 | `await db.updateEmployeeUnit(data.employeeId, orgUnitId, data.positionTitle, "working")` (câu 42) |
| 44 | `return { id: created.id, message: "Bổ nhiệm thành công" }` (câu 43) |

```mermaid
flowchart TD
    n1["1: orgUnitId, data, userId"] --> n2["2: unit = findOrgUnit(orgUnitId)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!unit || !active"| n4(["4: throw"])
    n3 -->|"unit && active"| n5{"5: Null"}
    n5 -->|"TRANSFER"| n6{"6: Null"}
    n6 -->|"!sourceOrgUnitId"| n7(["7: throw"])
    n6 -->|"sourceOrgUnitId"| n8["8: srcUnit = findOrgUnit(source)"]
    n8 --> n9{"9: Null"}
    n9 -->|"!srcUnit || !active"| n10(["10: throw"])
    n9 -->|"srcUnit && active"| n11{"11: Null"}
    n11 -->|"source === orgUnitId"| n12(["12: throw"])
    n11 -->|"source !== orgUnitId"| n13{"13: Null"}
    n5 -->|"PENDING"| n13
    n13 -->|"!employeeId || !startedOn"| n14(["14: throw"])
    n13 -->|"employeeId && startedOn"| n15{"15: Null"}
    n15 -->|"!isValidDate"| n16(["16: throw"])
    n15 -->|"isValidDate"| n17{"17: Null"}
    n17 -->|"startedOn < today"| n18(["18: throw"])
    n17 -->|"startedOn >= today"| n19["19: employee = findEmployeeById(employeeId)"]
    n19 --> n20{"20: Null"}
    n20 -->|"!employee || terminated"| n21(["21: throw"])
    n20 -->|"employee && !terminated"| n22{"22: Null"}
    n22 -->|"!= valid && != renewal_wait"| n23(["23: throw"])
    n22 -->|"valid || renewal_wait"| n24["24: active = findActiveAssignments(employeeId)"]
    n24 --> n25{"25: Null"}
    n25 -->|"active.some(orgUnitId)"| n26(["26: throw"])
    n25 -->|"!active.some(orgUnitId)"| n27{"27: Null"}
    n27 -->|"TRANSFER"| n28{"28: Null"}
    n28 -->|"!active.some(source)"| n29(["29: throw"])
    n28 -->|"active.some(source)"| n32{"32: Null"}
    n27 -->|"PENDING"| n30{"30: Null"}
    n30 -->|"!pending || active>0"| n31(["31: throw"])
    n30 -->|"pending && active==0"| n32
    n32 -->|"startedOn < establishedOn"| n33(["33: throw"])
    n32 -->|"startedOn >= establishedOn"| n34{"34: Null"}
    n34 -->|"startedOn > contractExpiredOn"| n35(["35: throw"])
    n34 -->|"startedOn <= contractExpiredOn"| n36{"36: Null"}
    n36 -->|"isLeaderPosition"| n37["37: hasLeader = hasActiveLeader(...)"]
    n37 --> n38{"38: Null"}
    n38 -->|"hasLeader"| n39(["39: throw"])
    n38 -->|"!hasLeader"| n40{"40: Null"}
    n36 -->|"!isLeaderPosition"| n40
    n40 -->|"TRANSFER"| n41["41: endAssignment(...)"]
    n41 --> n42["42: created = insertAssignment(...)"]
    n40 -->|"PENDING"| n42
    n42 --> n43["43: updateEmployeeUnit(...)"]
    n43 --> n44(["44: return"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {orgUnitId, data, userId} | {} |
| 2 | {unit} | {orgUnitId} |
| 8 | {srcUnit} | {data} |
| 19 / 24 | {employee} / {active} | {data} |
| 37 | {hasLeader} | {orgUnitId, data} |
| 41 | {} | {data} |
| 42 | {created} | {orgUnitId, data, userId} |
| 43 | {} | {data, orgUnitId} |
| 44 | {} | {created} |
| Các đỉnh còn lại (Null / throw) | {} | {} |

*Bảng 2 – điều kiện và p-use của các cạnh:*

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (1, 2), (2, 3), (8, 9), (19, 20), (24, 25), (37, 38), (41, 42), (42, 43), (43, 44) | `True` | {} |
| (3, 4) / (3, 5) | `!unit \|\| unit.status !== "active"` / `~(!unit \|\| unit.status !== "active")` | {unit} |
| (5, 6) / (5, 13) | `data.mode === "TRANSFER"` / `~(data.mode === "TRANSFER")` | {data} |
| (6, 7) / (6, 8) | `!data.sourceOrgUnitId` / `~(!data.sourceOrgUnitId)` | {data} |
| (9, 10) / (9, 11) | `!srcUnit \|\| srcUnit.status !== "active"` / `~(!srcUnit \|\| srcUnit.status !== "active")` | {srcUnit} |
| (11, 12) / (11, 13) | `data.sourceOrgUnitId === orgUnitId` / `~(data.sourceOrgUnitId === orgUnitId)` | {data, orgUnitId} |
| (13, 14) / (13, 15) | `!data.employeeId \|\| !data.startedOn` / `~(!data.employeeId \|\| !data.startedOn)` | {data} |
| (15, 16) / (15, 17) | `!isValidDate(data.startedOn)` / `~(!isValidDate(data.startedOn))` | {data} |
| (17, 18) / (17, 19) | `data.startedOn < db.today()` / `~(data.startedOn < db.today())` | {data} |
| (20, 21) / (20, 22) | `!employee \|\| employee.workStatus === "terminated"` / `~(!employee \|\| employee.workStatus === "terminated")` | {employee} |
| (22, 23) / (22, 24) | `contractStatus !== "valid" && contractStatus !== "renewal_wait"` / `~(...)` | {employee} |
| (25, 26) / (25, 27) | `active.some(a => a.orgUnitId === orgUnitId)` / `~(active.some(a => a.orgUnitId === orgUnitId))` | {active, orgUnitId} |
| (27, 28) / (27, 30) | `data.mode === "TRANSFER"` / `~(data.mode === "TRANSFER")` | {data} |
| (28, 29) / (28, 32) | `!active.some(a => a.orgUnitId === data.sourceOrgUnitId)` / `~(...)` | {active, data} |
| (30, 31) / (30, 32) | `employee.workStatus !== "pending" \|\| active.length > 0` / `~(...)` | {employee, active} |
| (32, 33) / (32, 34) | `data.startedOn < unit.establishedOn` / `~(data.startedOn < unit.establishedOn)` | {data, unit} |
| (34, 35) / (34, 36) | `data.startedOn > employee.contractExpiredOn` / `~(data.startedOn > employee.contractExpiredOn)` | {data, employee} |
| (36, 37) / (36, 40) | `isLeaderPosition(data.positionTitle)` / `~(isLeaderPosition(data.positionTitle))` | {data} |
| (38, 39) / (38, 40) | `hasLeader` / `~hasLeader` | {hasLeader} |
| (40, 41) / (40, 42) | `data.mode === "TRANSFER"` / `~(data.mode === "TRANSFER")` | {data} |

*Các biến:* hàm có **9 biến** – `orgUnitId`, `data`, `userId` (1), `unit` (2), `srcUnit` (8), `employee` (19), `active` (24), `hasLeader` (37), `created` (42).

*Các cặp def – use và du-path khả thi theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | data | 1 | c-use đỉnh 8 | 1-2-3-5-6-8 |
| 2 | data | 1 | c-use đỉnh 19 | 1-2-3-5-6-8-9-11-13-15-17-19<br>1-2-3-5-13-15-17-19 |
| 3 | data | 1 | c-use đỉnh 24 | 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24<br>1-2-3-5-13-15-17-19-20-22-24 |
| 4 | data | 1 | c-use đỉnh 37 | 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34-36-37<br>1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-34-36-37 |
| 5 | data | 1 | c-use đỉnh 41 | 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34-36-37-38-40-41<br>1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34-36-40-41 |
| 6 | data | 1 | c-use đỉnh 42 | 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34-36-37-38-40-41-42<br>1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34-36-40-41-42<br>1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-34-36-37-38-40-42<br>1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-34-36-40-42 |
| 7 | data | 1 | c-use đỉnh 43 | 1-..-28-32-34-36-37-38-40-41-42-43<br>1-..-28-32-34-36-40-41-42-43<br>1-..-30-32-34-36-37-38-40-42-43<br>1-..-30-32-34-36-40-42-43 |
| 8 | data | 1 | p-use (5,6) / (5,13) | 1-2-3-5-6<br>1-2-3-5-13 |
| 9 | data | 1 | p-use (6,7) / (6,8) | 1-2-3-5-6-7<br>1-2-3-5-6-8 |
| 10 | data | 1 | p-use (11,12) / (11,13) | 1-2-3-5-6-8-9-11-12<br>1-2-3-5-6-8-9-11-13 |
| 11 | data | 1 | p-use (13,14) / (13,15) | 1-2-3-5-6-8-9-11-13-14<br>1-2-3-5-13-14<br>1-2-3-5-6-8-9-11-13-15<br>1-2-3-5-13-15 |
| 12 | data | 1 | p-use (15,16) / (15,17) | 1-2-3-5-6-8-9-11-13-15-16<br>1-2-3-5-13-15-16<br>1-2-3-5-6-8-9-11-13-15-17<br>1-2-3-5-13-15-17 |
| 13 | data | 1 | p-use (17,18) / (17,19) | 1-2-3-5-6-8-9-11-13-15-17-18<br>1-2-3-5-13-15-17-18<br>1-2-3-5-6-8-9-11-13-15-17-19<br>1-2-3-5-13-15-17-19 |
| 14 | data | 1 | p-use (27,28) / (27,30) | 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28<br>1-2-3-5-13-15-17-19-20-22-24-25-27-30 |
| 15 | data | 1 | p-use (28,29) / (28,32) | 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-29<br>1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32 |
| 16 | data | 1 | p-use (32,33) / (32,34) | 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-33<br>1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-33<br>1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34<br>1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-34 |
| 17 | data | 1 | p-use (34,35) / (34,36) | 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34-35<br>1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-34-35<br>1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34-36<br>1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-34-36 |
| 18 | data | 1 | p-use (36,37) / (36,40) | 1-..-28-32-34-36-37<br>1-..-30-32-34-36-37<br>1-..-28-32-34-36-40<br>1-..-30-32-34-36-40 |
| 19 | data | 1 | p-use (40,41) / (40,42) | 1-..-28-32-34-36-37-38-40-41<br>1-..-28-32-34-36-40-41<br>1-..-30-32-34-36-37-38-40-42<br>1-..-30-32-34-36-40-42 |
| 20 | orgUnitId | 1 | c-use đỉnh 2 | 1-2 |
| 21 | orgUnitId | 1 | c-use đỉnh 37 | 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34-36-37<br>1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-34-36-37 |
| 22 | orgUnitId | 1 | c-use đỉnh 42 | 1-..-28-32-34-36-37-38-40-41-42<br>1-..-28-32-34-36-40-41-42<br>1-..-30-32-34-36-37-38-40-42<br>1-..-30-32-34-36-40-42 |
| 23 | orgUnitId | 1 | c-use đỉnh 43 | 1-..-28-32-34-36-37-38-40-41-42-43<br>1-..-28-32-34-36-40-41-42-43<br>1-..-30-32-34-36-37-38-40-42-43<br>1-..-30-32-34-36-40-42-43 |
| 24 | orgUnitId | 1 | p-use (11,12) / (11,13) | 1-2-3-5-6-8-9-11-12<br>1-2-3-5-6-8-9-11-13 |
| 25 | orgUnitId | 1 | p-use (25,26) / (25,27) | 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-26<br>1-2-3-5-13-15-17-19-20-22-24-25-26<br>1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27<br>1-2-3-5-13-15-17-19-20-22-24-25-27 |
| 26 | userId | 1 | c-use đỉnh 42 | 1-..-28-32-34-36-37-38-40-41-42<br>1-..-28-32-34-36-40-41-42<br>1-..-30-32-34-36-37-38-40-42<br>1-..-30-32-34-36-40-42 |
| 27 | unit | 2 | p-use (3,4) / (3,5) | 2-3-4<br>2-3-5 |
| 28 | unit | 2 | p-use (32,33) / (32,34) | 2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-33<br>2-3-5-13-15-17-19-20-22-24-25-27-30-32-33<br>2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34<br>2-3-5-13-15-17-19-20-22-24-25-27-30-32-34 |
| 29 | srcUnit | 8 | p-use (9,10) / (9,11) | 8-9-10<br>8-9-11 |
| 30 | employee | 19 | p-use (20,21) / (20,22) | 19-20-21<br>19-20-22 |
| 31 | employee | 19 | p-use (22,23) / (22,24) | 19-20-22-23<br>19-20-22-24 |
| 32 | employee | 19 | p-use (30,31) / (30,32) | 19-20-22-24-25-27-30-31<br>19-20-22-24-25-27-30-32 |
| 33 | employee | 19 | p-use (34,35) / (34,36) | 19-20-22-24-25-27-28-32-34-35<br>19-20-22-24-25-27-30-32-34-35<br>19-20-22-24-25-27-28-32-34-36<br>19-20-22-24-25-27-30-32-34-36 |
| 34 | active | 24 | p-use (25,26) / (25,27) | 24-25-26<br>24-25-27 |
| 35 | active | 24 | p-use (28,29) / (28,32) | 24-25-27-28-29<br>24-25-27-28-32 |
| 36 | active | 24 | p-use (30,31) / (30,32) | 24-25-27-30-31<br>24-25-27-30-32 |
| 37 | hasLeader | 37 | p-use (38,39) / (38,40) | 37-38-39<br>37-38-40 |
| 38 | created | 42 | c-use đỉnh 44 | 42-43-44 |

*Complete-path thực thi được* (25 đường từ đỉnh `1` tới các đỉnh kết thúc: `P1 … P18` ứng với `Tc1 … Tc18`, cộng thêm `P19 … P25` phủ các `du-path` nhánh `TRANSFER`):
- **P1** = 1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-34-36-40-42-43-44 (Bổ nhiệm chờ xét không chức vụ trưởng)
- **P2** = 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34-36-40-41-42-43-44 (Điều chuyển hợp lệ không chức vụ trưởng)
- **P3** = 1-2-3-4 (Đơn vị đích ngừng hoạt động / không tồn tại)
- **P4** = 1-2-3-5-6-7 (Chưa chọn đơn vị nguồn)
- **P5** = 1-2-3-5-6-8-9-10 (Đơn vị nguồn ngừng hoạt động / không tồn tại)
- **P6** = 1-2-3-5-6-8-9-11-12 (Đơn vị nguồn trùng đơn vị đích)
- **P7** = 1-2-3-5-13-14 (Chờ xét: thiếu mã nhân sự hoặc ngày bắt đầu)
- **P8** = 1-2-3-5-13-15-16 (Chờ xét: ngày bắt đầu sai định dạng)
- **P9** = 1-2-3-5-13-15-17-18 (Chờ xét: ngày bắt đầu ở quá khứ)
- **P10** = 1-2-3-5-13-15-17-19-20-21 (Nhân sự không tồn tại / đã thôi việc)
- **P11** = 1-2-3-5-13-15-17-19-20-22-23 (Hợp đồng không hợp lệ)
- **P12** = 1-2-3-5-13-15-17-19-20-22-24-25-26 (Chờ xét: đã bổ nhiệm tại đơn vị này)
- **P13** = 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-29 (Không công tác tại đơn vị nguồn)
- **P14** = 1-2-3-5-13-15-17-19-20-22-24-25-27-30-31 (Đang công tác đơn vị khác khi chọn chế độ chờ xét)
- **P15** = 1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-33 (Chờ xét: ngày bắt đầu trước ngày thành lập đơn vị)
- **P16** = 1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-34-35 (Chờ xét: ngày bắt đầu sau ngày hết hạn hợp đồng)
- **P17** = 1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-34-36-37-38-39 (Đơn vị đã có người giữ chức vụ trưởng)
- **P18** = 1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-34-36-37-38-40-42-43-44 (Bổ nhiệm chờ xét chức vụ trưởng hợp lệ)
- **P19** = 1-2-3-5-6-8-9-11-13-14 (Điều chuyển: thiếu mã nhân sự hoặc ngày bắt đầu)
- **P20** = 1-2-3-5-6-8-9-11-13-15-16 (Điều chuyển: ngày bắt đầu sai định dạng)
- **P21** = 1-2-3-5-6-8-9-11-13-15-17-18 (Điều chuyển: ngày bắt đầu ở quá khứ)
- **P22** = 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-26 (Điều chuyển: nhân sự đã bổ nhiệm tại đơn vị đích)
- **P23** = 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-33 (Điều chuyển: ngày bắt đầu trước ngày thành lập đơn vị)
- **P24** = 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34-35 (Điều chuyển: ngày bắt đầu sau ngày hết hạn hợp đồng)
- **P25** = 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34-36-37-38-40-41-42-43-44 (Điều chuyển chức vụ trưởng hợp lệ)

*(Mọi biến đều chỉ `def` một lần nên tất cả `du-path` đều `def-clear`; không có bất thường dòng dữ liệu.)*

*Xét từng biến – đạt độ đo nào, vì sao:* các đường nhánh `TRANSFER` (`P19 … P25`) là phần bắt buộc bổ sung cho **All-du-paths** vì `PENDING` và `TRANSFER` tạo hai nhánh song song đi từ đầu hàm tới các `use` ở cuối hàm.

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `orgUnitId` | {P1}: đi qua `1-2` tới `c-use` đầu tiên tại 2. | {P18}: `P18` đi qua đủ cả 4 đỉnh `c-use` (2, 37, 42, 43). | {P2, P6, P12}: `P6` phủ `(11,12)`, `P2` phủ `(11,13)` và `(25,27)`, `P12` phủ `(25,26)`. | {P1, P2, P6, P12, P18, P22, P25}: cần thêm `P1`, `P22`, `P25` để phủ đủ cặp `du-path` đi qua hai nhánh `PENDING`/`TRANSFER` và có/không chức vụ trưởng tới `25, 37, 42, 43`. |
| `data` | {P1}: đi qua `1-..-19` tới `c-use` của `data`. | {P2, P17}: `P2` qua 8, 19, 24, 41, 42, 43 (nhánh `TRANSFER`); `P17` qua đỉnh `c-use` còn lại là 37. | {P2, P4, P6, P7, P8, P9, P13, P15, P16, P18}: `P4..P16` phủ các cạnh thoát tại 6, 11, 13, 15, 17, 28, 32, 34; `P2` và `P18` phủ các cạnh đi tiếp (`(5,6)`, `(27,28)`, `(36,37)`, `(40,41)` và `(36,40)`, `(40,42)`). | {P1, P2, P4, P6, P7, P8, P9, P13, P15, P16, P18..P21, P23..P25}: `P1` phủ nhánh `PENDING` thường tới 42/43; `P19..P21, P23..P25` bổ sung các `du-path` nhánh `TRANSFER` qua 13, 15, 17, 32, 34 và `TRANSFER + trưởng` tới 37, 41, 42, 43. |
| `userId` | {P1}: đi thẳng tới đỉnh `c-use` duy nhất là 42. | {P1}: chỉ có 1 đỉnh `c-use` tại 42 nên 1 đường tới 42 là đủ. | không áp dụng – không xuất hiện trong `p-use`. | {P1, P2, P18, P25}: từ 1 tới đỉnh 42 có 4 `du-path` khả thi phân biệt theo 2×2 tổ hợp (`PENDING`/`TRANSFER` × không/có trưởng). |
| `unit` | {P1}: qua `2-3-5` tới nhánh đi tiếp. | không áp dụng – chỉ dùng trong điều kiện `p-use` tại 3, 32. | {P1, P3, P15}: `P3` phủ `(3,4)`, `P15` phủ `(32,33)`, `P1` phủ `(3,5)` và `(32,34)`. | {P1, P2, P3, P15, P23}: từ 2 tới `(32,33)/(32,34)` tách qua nhánh `PENDING` (`P15/P1`) và nhánh `TRANSFER` (`P23/P2`). |
| `srcUnit` | {P2}: qua `8-9-11` trong nhánh `TRANSFER`. | không áp dụng – chỉ kiểm tra ở `p-use` tại 9. | {P2, P5}: `P5` phủ `(9,10)` (`!srcUnit`), `P2` phủ `(9,11)` (`srcUnit && active`). | {P2, P5}: có đúng 2 `du-path` đơn `8-9-10` và `8-9-11`. |
| `employee` | {P1}: qua `19-20-22` tới nhánh hợp đồng. | không áp dụng – chỉ dùng trong `p-use` tại 20, 22, 30, 34. | {P1, P10, P11, P14, P16}: `P10, P11, P14, P16` lần lượt phủ cạnh thoát tại 20, 22, 30, 34; `P1` phủ các cạnh đi tiếp. | {P1, P2, P10, P11, P14, P16, P24}: thêm `P2` và `P24` để phủ `du-path` từ 19 tới `(34,36)` và `(34,35)` đi qua nhánh `TRANSFER`. |
| `active` | {P1}: qua `24-25-27` tới rẽ nhánh chế độ. | không áp dụng – chỉ kiểm tra ở `p-use` tại 25, 28, 30. | {P1, P2, P12, P13, P14}: `P12` phủ `(25,26)`, `P13` phủ `(28,29)`, `P14` phủ `(30,31)`, `P1` phủ `(25,27)` và `(30,32)`, `P2` phủ `(28,32)`. | {P1, P2, P12, P13, P14}: mỗi cặp `def–use` của `active` chỉ có 1 `du-path` đơn. |
| `hasLeader` | {P18}: qua `37-38-40` khi bổ nhiệm chức vụ trưởng. | không áp dụng – chỉ kiểm tra ở `p-use` tại 38. | {P17, P18}: `P17` phủ `(38,39)` (`hasLeader`), `P18` phủ `(38,40)` (`!hasLeader`). | {P17, P18}: có đúng 2 `du-path` đơn `37-38-39` và `37-38-40`. |
| `created` | {P1}: qua `42-43-44`. | {P1}: `P1` đi tới đỉnh `c-use` duy nhất là 44. | không áp dụng – không xuất hiện trong `p-use`. | {P1}: chỉ có 1 `du-path` đơn `42-43-44`. |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:* lấy hội điều kiện các cạnh dọc theo `P1 … P25`, rút gọn theo quy tắc De Morgan sang dạng khẳng định và giải chọn đầu vào mẫu tương ứng.

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `unit && unit.status === "active" && data.mode !== "TRANSFER" && data.employeeId && data.startedOn && isValidDate(data.startedOn) && data.startedOn >= today && employee && workStatus !== "terminated" && (contractStatus === "valid" \|\| contractStatus === "renewal_wait") && !active.some(orgUnitId) && workStatus === "pending" && active.length === 0 && startedOn >= establishedOn && startedOn <= contractExpiredOn && !isLeaderPosition(positionTitle)` | `Khoa CNTT`, `PENDING`, `CB2026010`, `"Không chức vụ"`, `"2027-05-20"` |
| P2 | `unit && unit.status === "active" && data.mode === "TRANSFER" && sourceOrgUnitId && srcUnit && srcUnit.status === "active" && sourceOrgUnitId !== orgUnitId && employeeId && startedOn && isValidDate(startedOn) && startedOn >= today && employee && workStatus !== "terminated" && (valid \|\| renewal_wait) && !active.some(orgUnitId) && active.some(sourceOrgUnitId) && startedOn >= establishedOn && startedOn <= contractExpiredOn && !isLeaderPosition(positionTitle)` | `Khoa CNTT`, `TRANSFER`, `source="Phòng Thiết bị"`, `CB2026011`, `"Giảng viên"`, `"2026-10-15"` |
| P3 | `!unit \|\| unit.status !== "active"` | `Trung tâm Tin học` (`dissolved`) |
| P4 | `unit && unit.status === "active" && data.mode === "TRANSFER" && !sourceOrgUnitId` | `Khoa CNTT`, `TRANSFER`, `source=""` |
| P5 | `... && data.mode === "TRANSFER" && sourceOrgUnitId && (!srcUnit \|\| srcUnit.status !== "active")` | `Khoa CNTT`, `TRANSFER`, `source="Trung tâm Tin học"` |
| P6 | `... && srcUnit && srcUnit.status === "active" && sourceOrgUnitId === orgUnitId` | `Khoa CNTT`, `TRANSFER`, `source="Khoa CNTT"` |
| P7 | `unit && active && mode !== "TRANSFER" && (!data.employeeId \|\| !data.startedOn)` | `Khoa CNTT`, `PENDING`, `employeeId=""` |
| P8 | `... && employeeId && startedOn && !isValidDate(startedOn)` | `Khoa CNTT`, `PENDING`, `CB2026010`, `"2026-11-31"` |
| P9 | `... && isValidDate(startedOn) && startedOn < today` | `Khoa CNTT`, `PENDING`, `CB2026010`, `"2026-10-08"` |
| P10 | `... && startedOn >= today && (!employee \|\| workStatus === "terminated")` | `Khoa CNTT`, `PENDING`, `CB2025108` (`terminated`) |
| P11 | `... && employee && workStatus !== "terminated" && contractStatus !== "valid" && contractStatus !== "renewal_wait"` | `Khoa CNTT`, `PENDING`, `CB2026015` (`no_contract`) |
| P12 | `... && (valid \|\| renewal_wait) && active.some(orgUnitId)` | `Khoa CNTT`, `PENDING`, `CB2026001` |
| P13 | `... (nhánh TRANSFER) && !active.some(orgUnitId) && !active.some(sourceOrgUnitId)` | `Khoa CNTT`, `TRANSFER`, `source="Khoa Cơ khí"`, `CB2026011` |
| P14 | `... (nhánh PENDING) && !active.some(orgUnitId) && (workStatus !== "pending" \|\| active.length > 0)` | `Khoa CNTT`, `PENDING`, `CB2026011` |
| P15 | `... && workStatus === "pending" && active.length === 0 && startedOn < establishedOn` | `Đơn vị mới`, `PENDING`, `CB2026010`, `"2026-10-14"` |
| P16 | `... && startedOn >= establishedOn && startedOn > contractExpiredOn` | `Khoa CNTT`, `PENDING`, `CB2026010`, `"2028-01-01"` |
| P17 | `... && startedOn <= contractExpiredOn && isLeaderPosition(positionTitle) && hasLeader` | `Khoa Cơ khí`, `PENDING`, `CB2026010`, `"Trưởng khoa"` |
| P18 | `... && startedOn <= contractExpiredOn && isLeaderPosition(positionTitle) && !hasLeader` | `Khoa CNTT`, `PENDING`, `CB2026010`, `"Trưởng khoa"` |
| P19 | `unit && active && mode === "TRANSFER" && srcActive && sourceOrgUnitId !== orgUnitId && (!data.employeeId \|\| !data.startedOn)` | `Khoa CNTT`, `TRANSFER`, `source="Phòng Thiết bị"`, `employeeId=""` |
| P20 | `... (nhánh TRANSFER hợp lệ nguồn) && employeeId && startedOn && !isValidDate(startedOn)` | `Khoa CNTT`, `TRANSFER`, `source="Phòng Thiết bị"`, `CB2026011`, `"2026-11-31"` |
| P21 | `... (nhánh TRANSFER hợp lệ nguồn) && isValidDate(startedOn) && startedOn < today` | `Khoa CNTT`, `TRANSFER`, `source="Phòng Thiết bị"`, `CB2026011`, `"2026-10-08"` |
| P22 | `... (nhánh TRANSFER) && (valid \|\| renewal_wait) && active.some(orgUnitId)` | `Khoa CNTT`, `TRANSFER`, `source="Phòng Thiết bị"`, `CB2026001`, `"2026-10-15"` |
| P23 | `... (nhánh TRANSFER) && active.some(sourceOrgUnitId) && startedOn < establishedOn` | `Đơn vị mới`, `TRANSFER`, `source="Phòng Thiết bị"`, `CB2026011`, `"2026-10-14"` |
| P24 | `... (nhánh TRANSFER) && startedOn >= establishedOn && startedOn > contractExpiredOn` | `Khoa CNTT`, `TRANSFER`, `source="Phòng Thiết bị"`, `CB2026011`, `"2028-01-01"` |
| P25 | `... (nhánh TRANSFER) && startedOn <= contractExpiredOn && isLeaderPosition(positionTitle) && !hasLeader` | `Khoa CNTT`, `TRANSFER`, `source="Phòng Thiết bị"`, `CB2026011`, `"Trưởng khoa"`, `"2026-10-15"` |

| Mã ca | Đường đi | Đầu vào chính | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
|---|---|---|---|---|---|
| DF1 | P1 | `Khoa CNTT`, `PENDING`, `CB2026010`, `"Không chức vụ"`, `"2027-05-20"` | "Bổ nhiệm thành công" | Đúng như mong đợi | All-defs `orgUnitId, data, userId, unit, employee, active, created`; All-c-uses `userId, created`; p-use (30,32), (36,40), (40,42) |
| DF2 | P2 | `Khoa CNTT`, `TRANSFER`, `Phòng Thiết bị`, `CB2026011`, `"Giảng viên"` | "Bổ nhiệm thành công", đóng phân công cũ | Đúng như mong đợi | All-defs `srcUnit`; c-use 41; p-use (5,6), (6,8), (9,11), (11,13), (27,28), (28,32), (40,41); du-path TRANSFER |
| DF3 | P3 | `Trung tâm Tin học` (`dissolved`) | Lỗi đơn vị ngừng hoạt động | Đúng như mong đợi | All-p-uses còn lại của `unit` (3,4) |
| DF4 | P4 | `Khoa CNTT`, `TRANSFER`, `source=""` | Lỗi "Vui lòng chọn đơn vị nguồn để điều chuyển" | Đúng như mong đợi | p-use (6,7) của `data` |
| DF5 | P5 | `Khoa CNTT`, `TRANSFER`, `source="Trung tâm Tin học"` | Lỗi "Vui lòng chọn đơn vị nguồn để điều chuyển" | Đúng như mong đợi | All-p-uses còn lại của `srcUnit` (9,10) |
| DF6 | P6 | `Khoa CNTT`, `TRANSFER`, `source="Khoa CNTT"` | Lỗi "Đơn vị nguồn không được trùng đơn vị đích" | Đúng như mong đợi | p-use (11,12) của `data, orgUnitId` |
| DF7 | P7 | `Khoa CNTT`, `PENDING`, `employeeId=""` | Lỗi "Vui lòng nhập đầy đủ thông tin" | Đúng như mong đợi | p-use (13,14) nhánh PENDING của `data` |
| DF8 | P8 | `Khoa CNTT`, `PENDING`, `CB2026010`, `"2026-11-31"` | Lỗi "Ngày bắt đầu không hợp lệ" | Đúng như mong đợi | p-use (15,16) nhánh PENDING của `data` |
| DF9 | P9 | `Khoa CNTT`, `PENDING`, `CB2026010`, `"2026-10-08"` | Lỗi "Ngày bắt đầu không được ở trong quá khứ" | Đúng như mong đợi | p-use (17,18) nhánh PENDING của `data` |
| DF10 | P10 | `Khoa CNTT`, `PENDING`, `CB2025108` (`terminated`) | Lỗi "Nhân sự đã thôi việc, không thể bổ nhiệm" | Đúng như mong đợi | p-use (20,21) của `employee` |
| DF11 | P11 | `Khoa CNTT`, `PENDING`, `CB2026015` (`no_contract`) | Lỗi trạng thái hợp đồng không hợp lệ | Đúng như mong đợi | p-use (22,23) của `employee` |
| DF12 | P12 | `Khoa CNTT`, `PENDING`, `CB2026001` | Lỗi "Nhân sự đã được bổ nhiệm tại đơn vị này" | Đúng như mong đợi | p-use (25,26) nhánh PENDING của `orgUnitId, active` |
| DF13 | P13 | `Khoa CNTT`, `TRANSFER`, `Khoa Cơ khí`, `CB2026011` | Lỗi không đang công tác tại đơn vị nguồn | Đúng như mong đợi | p-use (28,29) của `active, data` |
| DF14 | P14 | `Khoa CNTT`, `PENDING`, `CB2026011` | Lỗi phải chọn hình thức điều chuyển | Đúng như mong đợi | p-use (30,31) của `employee, active` |
| DF15 | P15 | `Đơn vị mới`, `PENDING`, `CB2026010`, `"2026-10-14"` | Lỗi trước ngày thành lập đơn vị | Đúng như mong đợi | p-use (32,33) nhánh PENDING của `unit, data` |
| DF16 | P16 | `Khoa CNTT`, `PENDING`, `CB2026010`, `"2028-01-01"` | Lỗi sau ngày hết hạn hợp đồng | Đúng như mong đợi | p-use (34,35) nhánh PENDING của `employee, data` |
| DF17 | P17 | `Khoa Cơ khí`, `PENDING`, `CB2026010`, `"Trưởng khoa"` | Lỗi đơn vị đã có người giữ chức vụ trưởng | Đúng như mong đợi | c-use 37 (`orgUnitId, data`); p-use (36,37), (38,39) của `hasLeader` |
| DF18 | P18 | `Khoa CNTT`, `PENDING`, `CB2026010`, `"Trưởng khoa"` | "Bổ nhiệm thành công", bổ nhiệm `Trưởng khoa` | Đúng như mong đợi | All-c-uses `orgUnitId` (đủ 2, 37, 42, 43); All-p-uses `hasLeader` (38,40); du-path PENDING+leader của `userId, data` |
| DF19 | P19 | `Khoa CNTT`, `TRANSFER`, `Phòng Thiết bị`, `employeeId=""` | Lỗi "Vui lòng nhập đầy đủ thông tin" | Đúng như mong đợi | du-path TRANSFER tại p-use (13,14) của `data` |
| DF20 | P20 | `Khoa CNTT`, `TRANSFER`, `Phòng Thiết bị`, `CB2026011`, `"2026-11-31"` | Lỗi "Ngày bắt đầu không hợp lệ" | Đúng như mong đợi | du-path TRANSFER tại p-use (15,16) của `data` |
| DF21 | P21 | `Khoa CNTT`, `TRANSFER`, `Phòng Thiết bị`, `CB2026011`, `"2026-10-08"` | Lỗi "Ngày bắt đầu không được ở trong quá khứ" | Đúng như mong đợi | du-path TRANSFER tại p-use (17,18) của `data` |
| DF22 | P22 | `Khoa CNTT`, `TRANSFER`, `Phòng Thiết bị`, `CB2026001` | Lỗi "Nhân sự đã được bổ nhiệm tại đơn vị này" | Đúng như mong đợi | du-path TRANSFER tại p-use (25,26) của `orgUnitId` |
| DF23 | P23 | `Đơn vị mới`, `TRANSFER`, `Phòng Thiết bị`, `CB2026011`, `"2026-10-14"` | Lỗi trước ngày thành lập đơn vị | Đúng như mong đợi | du-path TRANSFER tại p-use (32,33) của `unit, data` |
| DF24 | P24 | `Khoa CNTT`, `TRANSFER`, `Phòng Thiết bị`, `CB2026011`, `"2028-01-01"` | Lỗi sau ngày hết hạn hợp đồng | Đúng như mong đợi | du-path TRANSFER tại p-use (34,35) của `employee, data` |
| DF25 | P25 | `Khoa CNTT`, `TRANSFER`, `Phòng Thiết bị`, `CB2026011`, `"Trưởng khoa"`, `"2026-10-15"` | "Bổ nhiệm thành công", bổ nhiệm `Trưởng khoa` | Đúng như mong đợi | du-path TRANSFER+leader tới c-use 37, 41, 42, 43 của `data, orgUnitId, userId` |

*Kết luận dòng dữ liệu:* bộ 25 ca **{DF1 … DF25}** (`DF1 … DF18` trùng `Tc1 … Tc18`, cộng `DF19 … DF25`) đạt **All-du-paths** cho cả 9 biến, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.
