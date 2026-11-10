**Nguyễn Hồng Phúc – 2351170611**

**Phân hệ: Xác thực, Phân quyền & Cấu hình Lương**

**Kiểm thử hộp trắng (White-box testing)**

*Phương pháp:* với mỗi use case, lấy hàm xử lý chính ở backend (đã rút gọn, chỉ giữ các bước kiểm tra quan trọng), đánh số câu lệnh, vẽ CFG, tính V(G), chọn đường đi và thiết kế ca kiểm thử đạt C1, C2, C3. Cả ba hàm đều không có vòng lặp.
*Quy ước:* `db.xxx()` là hàm truy vấn CSDL, mỗi lời gọi là 1 câu lệnh; các câu lệnh tuần tự liền nhau được gộp thành một đỉnh; mọi `throw` / `return` nối về đỉnh `end`.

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

**b) Phân tích mã nguồn và lựa chọn phương pháp**

| Đặc điểm trong mã nguồn | Vị trí | Phương pháp / độ đo áp dụng |
| :--- | :--- | :--- |
| 12 câu lệnh, có 4 lệnh `throw` (câu 3, 6, 8, 10) và 1 lệnh `return` | Câu 1–12 | **C1**: mỗi câu lệnh chạy ít nhất một lần |
| 4 điểm quyết định `if` | Câu 2, 5, 7, 9 | **C2**: phủ cả hai nhánh của mỗi điểm; V(G) = 5 |
| Câu 5 là điều kiện phức hợp `\|\|` | Câu 5 | **C3**: tách thành 2 điều kiện con |
| Không có vòng lặp | – | Không cần kiểm thử vòng lặp |

**c) Độ đo C1 – bao phủ câu lệnh**

*CFG cho C1:* câu 11, 12 tuần tự nên gộp một đỉnh. Cần phủ **12 câu lệnh**.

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
    n9 -->|S| n1112["11,12"]
    n3 --> E(((end)))
    n6 --> E
    n8 --> E
    n10 --> E
    n1112 --> E
```

Danh sách cạnh: `start→1, 1→2, 2→3 (Đ), 2→4 (S), 3→end, 4→5, 5→6 (Đ), 5→7 (S), 6→end, 7→8 (Đ), 7→9 (S), 8→end, 9→10 (Đ), 9→11,12 (S), 10→end, 11,12→end`.

| Ca kiểm thử | Đường đi | Câu lệnh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.3_01 | 1, 2, 4, 5, 7, 9, 11, 12 | 1, 2, 4, 5, 7, 9, 11, 12 | 8/12 |
| WB_UC1.3_02 | 1, 2, 3 | 3 | 9/12 |
| WB_UC1.3_03 | 1, 2, 4, 5, 6 | 6 | 10/12 |
| WB_UC1.3_05 | 1, 2, 4, 5, 7, 8 | 8 | 11/12 |
| WB_UC1.3_06 | 1, 2, 4, 5, 7, 9, 10 | 10 | 12/12 |

*Cách sinh ca kiểm thử cho C1:* (1) chọn một đường đi qua nhiều câu lệnh **chưa phủ** nhất – đầu tiên là đường thành công đi qua cả 4 điểm quyết định; (2) viết **điều kiện đường đi** – giá trị mà mỗi điểm quyết định trên đường phải nhận; (3) giải điều kiện đó ra **đầu vào** (mật khẩu đang lưu của `cb004` và 3 trường `currentPassword`, `newPassword`, `confirmPassword`); (4) chạy tay theo mã để có **đầu ra mong đợi**. Mỗi lệnh `throw` (câu 3, 6, 8, 10) nằm ở một nhánh cụt nên cần một ca riêng; đầu vào của ca đó giữ nguyên dữ liệu hợp lệ của ca 01, chỉ sửa đúng trường làm điểm quyết định tương ứng nhận Đúng.

| Ca | Đường đi | Câu lệnh cần phủ | Điều kiện đường đi | Đầu vào chọn | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.3_01 | 1, 2, 4, 5, 7, 9, 11, 12 | 1, 2, 4, 5, 7, 9, 11, 12 | 2 S (MK hiện tại đúng); 5 S (8 ≤ độ dài ≤ 20); 7 S (xác nhận khớp); 9 S (MK mới khác MK hiện tại) | `currentPassword` = `Canbo@2026` (đúng), `newPassword` = `confirmPassword` = `Abc@123456` (10 ký tự) | Câu 12: "Đổi mật khẩu thành công"; câu 11 lưu MK mới `Abc@123456` |
| WB_UC1.3_02 | 1, 2, 3 | 3 (lệnh `throw` thứ nhất) | 2 Đ (`checkPassword` trả về `false`) | `currentPassword` = `Canbo@2025` (sai), các trường khác như ca 01 | Câu 3: lỗi "Mật khẩu hiện tại không đúng" |
| WB_UC1.3_03 | 1, 2, 4, 5, 6 | 6 (lệnh `throw` thứ hai) | 2 S; 5 Đ (độ dài < 8) | `newPassword` = `confirmPassword` = `Abc@123` (7 ký tự) | Câu 6: lỗi "Mật khẩu mới phải dài 8–20 ký tự" |
| WB_UC1.3_05 | 1, 2, 4, 5, 7, 8 | 8 (lệnh `throw` thứ ba) | 2 S; 5 S; 7 Đ (`confirmPassword` ≠ `newPassword`) | `newPassword` = `Abc@123456`, `confirmPassword` = `Abc@123457` | Câu 8: lỗi "Mật khẩu xác nhận không khớp" |
| WB_UC1.3_06 | 1, 2, 4, 5, 7, 9, 10 | 10 (lệnh `throw` thứ tư) | 2 S; 5 S; 7 S; 9 Đ (MK mới = MK hiện tại) | `newPassword` = `confirmPassword` = `Canbo@2026` (10 ký tự, trùng MK hiện tại) | Câu 10: lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại" |

⇒ Bộ ca tối thiểu cho C1: **{WB_UC1.3_01, 02, 03, 05, 06}**, **C1 = 12/12 = 100%** (4 lệnh `throw` cần 4 ca riêng, cộng 1 ca thành công).

**d) Độ đo C2 – bao phủ điểm quyết định**

*CFG cho C2:* giống CFG C1, cần phủ **8 nhánh** Đ/S của 4 điểm quyết định.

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

*Tập đường cơ sở:* V(G) = E − N + 2 = 16 − 13 + 2 = **5** (= 4 điểm quyết định + 1).

1. **P1:** 1, 2, 4, 5, 7, 9, 11, 12 *(gốc: đổi mật khẩu thành công)*
2. **P2:** 1, 2, 3 *(lật 2)*
3. **P3:** 1, 2, 4, 5, 6 *(lật 5)*
4. **P4:** 1, 2, 4, 5, 7, 8 *(lật 7)*
5. **P5:** 1, 2, 4, 5, 7, 9, 10 *(lật 9)*

| Ca kiểm thử | Đường đi | Nhánh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.3_01 | P1 | 2S, 5S, 7S, 9S | 4/8 |
| WB_UC1.3_02 | P2 | 2Đ | 5/8 |
| WB_UC1.3_03 | P3 | 5Đ | 6/8 |
| WB_UC1.3_05 | P4 | 7Đ | 7/8 |
| WB_UC1.3_06 | P5 | 9Đ | 8/8 |

*Cách sinh ca kiểm thử cho C2:* mỗi đường cơ sở cho một ca. P2–P5 được tạo từ P1 bằng cách **lật đúng một điểm quyết định** sang Đúng, nên đầu vào cũng chỉ đổi đúng một trường quyết định nhánh đó so với dữ liệu hợp lệ của P1; các điểm quyết định đứng trước vẫn giữ Sai như P1.

| Ca | Đường cơ sở | Nhánh cần phủ | Điều kiện đường đi | Đầu vào chọn (thay đổi so với P1) | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.3_01 | P1 | 2S, 5S, 7S, 9S | 2 S, 5 S, 7 S, 9 S | `currentPassword` = `Canbo@2026`, `newPassword` = `confirmPassword` = `Abc@123456` | "Đổi mật khẩu thành công" |
| WB_UC1.3_02 | P2 (lật 2) | 2Đ | 2 Đ | `currentPassword` = `Canbo@2025` | Lỗi "Mật khẩu hiện tại không đúng" |
| WB_UC1.3_03 | P3 (lật 5) | 5Đ | 2 S, 5 Đ | `newPassword` = `confirmPassword` = `Abc@123` (7 ký tự) | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" |
| WB_UC1.3_05 | P4 (lật 7) | 7Đ | 2 S, 5 S, 7 Đ | `confirmPassword` = `Abc@123457` | Lỗi "Mật khẩu xác nhận không khớp" |
| WB_UC1.3_06 | P5 (lật 9) | 9Đ | 2 S, 5 S, 7 S, 9 Đ | `newPassword` = `confirmPassword` = `Canbo@2026` | Lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại" |

⇒ Bộ ca tối thiểu cho C2: **{WB_UC1.3_01, 02, 03, 05, 06}**, **C2 = 8/8 = 100%**, cũng chính là 5 đường cơ sở.

**e) Độ đo C3 – bao phủ điều kiện con**

*CFG cho C3:* tách câu 5 thành **5a** `pw.length < 8` và **5b** `pw.length > 20`. Với `||`: 5a Đúng thì sang câu 6 luôn, không xét 5b.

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

V(G) trên CFG C3 = 18 − 14 + 2 = **6**. Cần phủ 5 điều kiện con (2, 5a, 5b, 7, 9) × 2 = **10 giá trị**.

| Ca kiểm thử | Giá trị điều kiện con | Lũy kế |
| :--- | :--- | :---: |
| WB_UC1.3_01 | 2=S, 5a=S, 5b=S, 7=S, 9=S | 5/10 |
| WB_UC1.3_02 | 2=Đ | 6/10 |
| WB_UC1.3_03 | 5a=Đ | 7/10 |
| WB_UC1.3_04 | 5a=S, 5b=Đ | 8/10 |
| WB_UC1.3_05 | 7=Đ | 9/10 |
| WB_UC1.3_06 | 9=Đ | 10/10 |

*Cách sinh ca kiểm thử cho C3:* liệt kê các giá trị Đ/S mà mỗi điều kiện con còn thiếu, rồi chọn đầu vào làm điều kiện con đó nhận giá trị cần thiếu. Vì `||` đánh giá tắt, muốn 5b được xét thì 5a phải Sai (độ dài ≥ 8); vì vậy WB_UC1.3_03 (7 ký tự) chỉ cho 5a = Đ, còn 5b = Đ phải thêm ca WB_UC1.3_04 với mật khẩu **21 ký tự** (5a Sai, 5b Đúng). Hai ca 03 và 04 cũng là hai giá trị ngay ngoài biên 8 và 20.

| Ca | Đường đi | Điều kiện con cần phủ | Điều kiện đường đi | Đầu vào chọn | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.3_01 | 1, 2, 4, 5a, 5b, 7, 9, 11, 12 | 2=S, 5a=S, 5b=S, 7=S, 9=S | MK hiện tại đúng; 8 ≤ độ dài ≤ 20; xác nhận khớp; MK mới khác MK hiện tại | Như C1 (`Abc@123456`, 10 ký tự) | "Đổi mật khẩu thành công" |
| WB_UC1.3_02 | 1, 2, 3 | 2=Đ | `checkPassword` trả về `false` | `currentPassword` = `Canbo@2025` | Lỗi "Mật khẩu hiện tại không đúng" |
| WB_UC1.3_03 | 1, 2, 4, 5a, 6 | 5a=Đ | MK hiện tại đúng; độ dài < 8 (5b không được xét) | `newPassword` = `Abc@123` (7 ký tự) | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" |
| WB_UC1.3_04 | 1, 2, 4, 5a, 5b, 6 | 5a=S, 5b=Đ | MK hiện tại đúng; độ dài ≥ 8 và > 20 | `newPassword` = `confirmPassword` = `Abc@12345678901234567` (21 ký tự) | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" |
| WB_UC1.3_05 | 1, 2, 4, 5a, 5b, 7, 8 | 7=Đ | Độ dài 8–20; `confirmPassword` ≠ `newPassword` | `confirmPassword` = `Abc@123457` | Lỗi "Mật khẩu xác nhận không khớp" |
| WB_UC1.3_06 | 1, 2, 4, 5a, 5b, 7, 9, 10 | 9=Đ | Độ dài 8–20; xác nhận khớp; MK mới = MK hiện tại | `newPassword` = `confirmPassword` = `Canbo@2026` | Lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại" |

⇒ Bộ ca tối thiểu cho C3: **{WB_UC1.3_01 … 06}**, **C3 = 10/10 = 100%**.

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

Tiền đề chung: đăng nhập bằng tài khoản `cb004` (hồ sơ `CB004`), mật khẩu hiện tại `Canbo@2026`.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.3_01** | P1 | `{ currentPassword: "Canbo@2026", newPassword: "Abc@123456", confirmPassword: "Abc@123456" }` | "Đổi mật khẩu thành công"; mật khẩu của `cb004` đổi thành `Abc@123456` | Đúng như mong đợi | Đạt |
| **WB_UC1.3_02** | P2 | `{ currentPassword: "Canbo@2025", newPassword: "Abc@123456", confirmPassword: "Abc@123456" }` (sai MK hiện tại) | Lỗi "Mật khẩu hiện tại không đúng" | Đúng như mong đợi | Đạt |
| **WB_UC1.3_03** | P3 (5a Đ) | `{ currentPassword: "Canbo@2026", newPassword: "Abc@123", confirmPassword: "Abc@123" }` (7 ký tự) | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" | Đúng như mong đợi | Đạt |
| **WB_UC1.3_04** | P3 (5b Đ) | `{ currentPassword: "Canbo@2026", newPassword: "Abc@12345678901234567", confirmPassword: "Abc@12345678901234567" }` (21 ký tự) | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" | Đúng như mong đợi | Đạt |
| **WB_UC1.3_05** | P4 | `{ currentPassword: "Canbo@2026", newPassword: "Abc@123456", confirmPassword: "Abc@123457" }` | Lỗi "Mật khẩu xác nhận không khớp" | Đúng như mong đợi | Đạt |
| **WB_UC1.3_06** | P5 | `{ currentPassword: "Canbo@2026", newPassword: "Canbo@2026", confirmPassword: "Canbo@2026" }` | Lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại" | Đúng như mong đợi | Đạt |

**g) Độ bao phủ**

| Độ đo | Thành phần cần phủ | Bộ ca tối thiểu | Kết quả |
| :--- | :--- | :--- | :---: |
| C1 | 12 câu lệnh | WB_UC1.3_01, 02, 03, 05, 06 | 12/12 = **100%** |
| C2 | 4 điểm quyết định × 2 = 8 nhánh | WB_UC1.3_01, 02, 03, 05, 06 | 8/8 = **100%** |
| C3 | 5 điều kiện con × 2 = 10 giá trị | WB_UC1.3_01 … 06 | 10/10 = **100%** |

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

*Ghi chú:* `db.insertUser` lấy mã cán bộ (viết thường) làm tên đăng nhập; `employee.userId` khác rỗng nghĩa là hồ sơ đã liên kết với một tài khoản.

**b) Phân tích mã nguồn và lựa chọn phương pháp**

| Đặc điểm trong mã nguồn | Vị trí | Phương pháp / độ đo áp dụng |
| :--- | :--- | :--- |
| 13 câu lệnh, có 3 lệnh `throw` (câu 4, 7, 10) và 1 lệnh `return` | Câu 1–13 | **C1**: mỗi câu lệnh chạy ít nhất một lần |
| 3 điểm quyết định `if` | Câu 3, 6, 9 | **C2**: phủ cả hai nhánh của mỗi điểm; V(G) = 4 |
| Câu 6 là điều kiện phức hợp `\|\|` | Câu 6 | **C3**: tách thành 2 điều kiện con |
| Câu 1 chuẩn hóa email về chữ thường trước khi so sánh | Câu 1–3 | Dữ liệu bổ sung WB_UC1.5_06 (email khác hoa/thường) |
| Không có vòng lặp | – | Không cần kiểm thử vòng lặp |

**c) Độ đo C1 – bao phủ câu lệnh**

*CFG cho C1:* câu 1, 2 tuần tự nên gộp một đỉnh; câu 11, 12, 13 cũng gộp một đỉnh. Cần phủ **13 câu lệnh**.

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
    n9 -->|S| n1113["11,12,13"]
    n4 --> E(((end)))
    n7 --> E
    n10 --> E
    n1113 --> E
```

Danh sách cạnh: `start→1,2, 1,2→3, 3→4 (Đ), 3→5 (S), 4→end, 5→6, 6→7 (Đ), 6→8 (S), 7→end, 8→9, 9→10 (Đ), 9→11,12,13 (S), 10→end, 11,12,13→end`.

| Ca kiểm thử | Đường đi | Câu lệnh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.5_01 | 1, 2, 3, 5, 6, 8, 9, 11, 12, 13 | 1, 2, 3, 5, 6, 8, 9, 11, 12, 13 | 10/13 |
| WB_UC1.5_02 | 1, 2, 3, 4 | 4 | 11/13 |
| WB_UC1.5_03 | 1, 2, 3, 5, 6, 7 | 7 | 12/13 |
| WB_UC1.5_05 | 1, 2, 3, 5, 6, 8, 9, 10 | 10 | 13/13 |

*Cách sinh ca kiểm thử cho C1:* (1) chọn đường thành công đi qua cả 3 điểm quyết định, phủ nhiều câu lệnh **chưa phủ** nhất; (2) viết **điều kiện đường đi** cho từng điểm quyết định; (3) giải điều kiện ra **đầu vào** gồm tham số `data` (`email`, `employeeId`, `roleCode`) và dữ liệu có sẵn trong CSDL (email đã dùng, hồ sơ nhân sự, vai trò); (4) chạy tay theo mã để có **đầu ra mong đợi**. Mỗi lệnh `throw` (câu 4, 7, 10) cần một ca riêng: giữ dữ liệu hợp lệ của ca 01 và chỉ đổi trường làm điểm quyết định tương ứng nhận Đúng.

| Ca | Đường đi | Câu lệnh cần phủ | Điều kiện đường đi | Đầu vào chọn | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.5_01 | 1, 2, 3, 5, 6, 8, 9, 11, 12, 13 | 1, 2, 3, 5, 6, 8, 9, 11, 12, 13 | 3 S (email chưa có); 6 S (hồ sơ tồn tại, chưa liên kết); 9 S (vai trò có trong hệ thống) | `email` = `long.dv@tlu.edu.vn`, `employeeId` = hồ sơ `CB010` (chưa có tài khoản), `roleCode` = `EMPLOYEE` | Câu 13: `username = "cb010"`, "Tạo tài khoản thành công"; câu 12 liên kết hồ sơ `CB010` |
| WB_UC1.5_02 | 1, 2, 3, 4 | 4 (lệnh `throw` thứ nhất) | 3 Đ (email đã có) | `email` = `admin@test.local` (đã có), các trường khác như ca 01 | Câu 4: lỗi "Email đã tồn tại" |
| WB_UC1.5_03 | 1, 2, 3, 5, 6, 7 | 7 (lệnh `throw` thứ hai) | 3 S; 6 Đ (hồ sơ không tồn tại) | `email` = `moi@tlu.edu.vn`, `employeeId` = `3f2b8c1e-…` (không có trong CSDL) | Câu 7: lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" |
| WB_UC1.5_05 | 1, 2, 3, 5, 6, 8, 9, 10 | 10 (lệnh `throw` thứ ba) | 3 S; 6 S; 9 Đ (không có vai trò) | `email` = `moi@tlu.edu.vn`, `employeeId` = hồ sơ `CB010`, `roleCode` = `TCKT` (không có) | Câu 10: lỗi "Vai trò không hợp lệ" |

⇒ Bộ ca tối thiểu cho C1: **{WB_UC1.5_01, 02, 03, 05}**, **C1 = 13/13 = 100%**.

**d) Độ đo C2 – bao phủ điểm quyết định**

*CFG cho C2:* giống CFG C1, cần phủ **6 nhánh** Đ/S của 3 điểm quyết định.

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

*Tập đường cơ sở:* V(G) = E − N + 2 = 14 − 12 + 2 = **4** (= 3 điểm quyết định + 1).

1. **P1:** 1, 2, 3, 5, 6, 8, 9, 11, 12, 13 *(gốc: tạo tài khoản thành công)*
2. **P2:** 1, 2, 3, 4 *(lật 3)*
3. **P3:** 1, 2, 3, 5, 6, 7 *(lật 6)*
4. **P4:** 1, 2, 3, 5, 6, 8, 9, 10 *(lật 9)*

| Ca kiểm thử | Đường đi | Nhánh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.5_01 | P1 | 3S, 6S, 9S | 3/6 |
| WB_UC1.5_02 | P2 | 3Đ | 4/6 |
| WB_UC1.5_03 | P3 | 6Đ | 5/6 |
| WB_UC1.5_05 | P4 | 9Đ | 6/6 |

*Cách sinh ca kiểm thử cho C2:* mỗi đường cơ sở cho một ca. P2–P4 được tạo từ P1 bằng cách **lật đúng một điểm quyết định** sang Đúng, nên đầu vào chỉ đổi đúng một trường so với P1 (email, hồ sơ hoặc vai trò); các điểm quyết định đứng trước vẫn giữ Sai như P1. Ca WB_UC1.5_06 không sinh từ đường cơ sở mới mà là dữ liệu thứ hai của P2, dùng để kiểm tra câu 1 (chuẩn hóa chữ thường).

| Ca | Đường cơ sở | Nhánh cần phủ | Điều kiện đường đi | Đầu vào chọn (thay đổi so với P1) | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.5_01 | P1 | 3S, 6S, 9S | 3 S, 6 S, 9 S | `email` = `long.dv@tlu.edu.vn`, hồ sơ `CB010`, `roleCode` = `EMPLOYEE` | `username = "cb010"`, "Tạo tài khoản thành công" |
| WB_UC1.5_02 | P2 (lật 3) | 3Đ | 3 Đ | `email` = `admin@test.local` | Lỗi "Email đã tồn tại" |
| WB_UC1.5_03 | P3 (lật 6) | 6Đ | 3 S, 6 Đ | `employeeId` không có trong CSDL | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" |
| WB_UC1.5_05 | P4 (lật 9) | 9Đ | 3 S, 6 S, 9 Đ | `roleCode` = `TCKT` | Lỗi "Vai trò không hợp lệ" |

⇒ Bộ ca tối thiểu cho C2: **{WB_UC1.5_01, 02, 03, 05}**, **C2 = 6/6 = 100%**, cũng chính là 4 đường cơ sở.

**e) Độ đo C3 – bao phủ điều kiện con**

*CFG cho C3:* tách câu 6 thành **6a** `!employee` và **6b** `employee.userId` (hồ sơ đã liên kết). Với `||`: 6a Đúng thì sang câu 7 luôn, không xét 6b.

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

V(G) trên CFG C3 = 16 − 13 + 2 = **5**. Cần phủ 4 điều kiện con (3, 6a, 6b, 9) × 2 = **8 giá trị**.

| Ca kiểm thử | Giá trị điều kiện con | Lũy kế |
| :--- | :--- | :---: |
| WB_UC1.5_01 | 3=S, 6a=S, 6b=S, 9=S | 4/8 |
| WB_UC1.5_02 | 3=Đ | 5/8 |
| WB_UC1.5_03 | 6a=Đ | 6/8 |
| WB_UC1.5_04 | 6a=S, 6b=Đ | 7/8 |
| WB_UC1.5_05 | 9=Đ | 8/8 |

*Cách sinh ca kiểm thử cho C3:* liệt kê các giá trị Đ/S mà mỗi điều kiện con còn thiếu, rồi chọn đầu vào làm điều kiện con đó nhận giá trị cần thiếu. Vì `||` đánh giá tắt, muốn 6b được xét thì 6a phải Sai (hồ sơ **có tồn tại**); vì vậy không thể dùng lại WB_UC1.5_03 cho 6b = Đ mà phải thêm ca WB_UC1.5_04 với hồ sơ tồn tại nhưng đã liên kết tài khoản (`userId` khác rỗng).

| Ca | Đường đi | Điều kiện con cần phủ | Điều kiện đường đi | Đầu vào chọn | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.5_01 | 1, 2, 3, 5, 6a, 6b, 8, 9, 11, 12, 13 | 3=S, 6a=S, 6b=S, 9=S | Email chưa có; hồ sơ tồn tại; `userId` rỗng; vai trò có | Như C1 (hồ sơ `CB010`, `EMPLOYEE`) | `username = "cb010"`, "Tạo tài khoản thành công" |
| WB_UC1.5_02 | 1, 2, 3, 4 | 3=Đ | `findUserByEmail` trả về tài khoản | `email` = `admin@test.local` | Lỗi "Email đã tồn tại" |
| WB_UC1.5_03 | 1, 2, 3, 5, 6a, 7 | 6a=Đ | Email chưa có; `findEmployee` trả về rỗng (6b không được xét) | `employeeId` = `3f2b8c1e-…` (không có) | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" |
| WB_UC1.5_04 | 1, 2, 3, 5, 6a, 6b, 7 | 6a=S, 6b=Đ | Email chưa có; hồ sơ tồn tại nhưng `userId` khác rỗng | `employeeId` = hồ sơ của `tccb_user` (đã liên kết) | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" |
| WB_UC1.5_05 | 1, 2, 3, 5, 6a, 6b, 8, 9, 10 | 9=Đ | Email chưa có; hồ sơ hợp lệ; `findRole` trả về rỗng | `roleCode` = `TCKT` | Lỗi "Vai trò không hợp lệ" |

⇒ Bộ ca tối thiểu cho C3: **{WB_UC1.5_01 … 05}**, **C3 = 8/8 = 100%**.

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

Tiền đề chung: đăng nhập `admin` (ADMIN); đã có tài khoản email `admin@test.local`.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.5_01** | P1 | `{ email: "long.dv@tlu.edu.vn", employeeId: <id hồ sơ CB010>, roleCode: "EMPLOYEE" }`<br>Tiền đề: `CB010` chưa có tài khoản | "Tạo tài khoản thành công", `username = "cb010"`; hồ sơ `CB010` được liên kết với tài khoản mới | Đúng như mong đợi | Đạt |
| **WB_UC1.5_02** | P2 | `{ email: "admin@test.local", employeeId: <id hồ sơ CB010>, roleCode: "EMPLOYEE" }` | Lỗi "Email đã tồn tại" | Đúng như mong đợi | Đạt |
| **WB_UC1.5_03** | P3 (6a Đ) | `{ email: "moi@tlu.edu.vn", employeeId: "3f2b8c1e-9d4a-4c6b-8e7f-1a2b3c4d5e6f", roleCode: "EMPLOYEE" }` (hồ sơ không có trong CSDL) | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi | Đạt |
| **WB_UC1.5_04** | P3 (6b Đ) | `{ email: "moi@tlu.edu.vn", employeeId: <id hồ sơ của tccb_user>, roleCode: "EMPLOYEE" }`<br>Tiền đề: hồ sơ đã liên kết tài khoản `tccb_user` | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi | Đạt |
| **WB_UC1.5_05** | P4 | `{ email: "moi@tlu.edu.vn", employeeId: <id hồ sơ CB010>, roleCode: "TCKT" }`<br>Tiền đề: không có vai trò `TCKT` | Lỗi "Vai trò không hợp lệ" | Đúng như mong đợi | Đạt |
| **WB_UC1.5_06** | P2 (dữ liệu 2) | `{ email: "Admin@Test.local", employeeId: <id hồ sơ CB013>, roleCode: "EMPLOYEE" }` (chỉ khác hoa/thường) | Lỗi "Email đã tồn tại"; `CB013` không được liên kết tài khoản nào | Đúng như mong đợi | Đạt |

**g) Độ bao phủ**

| Độ đo | Thành phần cần phủ | Bộ ca tối thiểu | Kết quả |
| :--- | :--- | :--- | :---: |
| C1 | 13 câu lệnh | WB_UC1.5_01, 02, 03, 05 | 13/13 = **100%** |
| C2 | 3 điểm quyết định × 2 = 6 nhánh | WB_UC1.5_01, 02, 03, 05 | 6/6 = **100%** |
| C3 | 4 điều kiện con × 2 = 8 giá trị | WB_UC1.5_01 … 05 | 8/8 = **100%** |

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

*Ghi chú:* `status` ∈ {`"active"`, `"locked"`}; khi khóa, mọi phiên đăng nhập của tài khoản bị xóa (câu 10).

**b) Phân tích mã nguồn và lựa chọn phương pháp**

| Đặc điểm trong mã nguồn | Vị trí | Phương pháp / độ đo áp dụng |
| :--- | :--- | :--- |
| 11 câu lệnh, có 3 lệnh `throw` (câu 2, 5, 7) và 1 lệnh `return` | Câu 1–11 | **C1**: mỗi câu lệnh chạy ít nhất một lần |
| 4 điểm quyết định `if` | Câu 1, 4, 6, 9 | **C2**: phủ cả hai nhánh của mỗi điểm; V(G) = 5 |
| Câu 1 là điều kiện phức hợp `&&` | Câu 1 | **C3**: tách thành 2 điều kiện con |
| Không có vòng lặp | – | Không cần kiểm thử vòng lặp |

**c) Độ đo C1 – bao phủ câu lệnh**

*CFG cho C1:* đỉnh 9 Sai bỏ qua câu 10 và đi thẳng tới câu 11. Cần phủ **11 câu lệnh**.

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

Danh sách cạnh: `start→1, 1→2 (Đ), 1→3 (S), 2→end, 3→4, 4→5 (Đ), 4→6 (S), 5→end, 6→7 (Đ), 6→8 (S), 7→end, 8→9, 9→10 (Đ), 9→11 (S), 10→11, 11→end`.

| Ca kiểm thử | Đường đi | Câu lệnh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.7_01 | 1, 3, 4, 6, 8, 9, 10, 11 | 1, 3, 4, 6, 8, 9, 10, 11 | 8/11 |
| WB_UC1.7_02 | 1, 2 | 2 | 9/11 |
| WB_UC1.7_03 | 1, 3, 4, 5 | 5 | 10/11 |
| WB_UC1.7_04 | 1, 3, 4, 6, 7 | 7 | 11/11 |

*Cách sinh ca kiểm thử cho C1:* (1) chọn đường **khóa** thành công vì đi qua cả câu 10 (xóa phiên), phủ nhiều câu lệnh nhất; (2) viết **điều kiện đường đi** cho từng điểm quyết định; (3) giải ra **đầu vào** gồm tham số `id`, `status`, `actorId` (luôn là id `admin`) và trạng thái hiện có của tài khoản trong CSDL; (4) chạy tay theo mã để có **đầu ra mong đợi**. Ba lệnh `throw` (câu 2, 5, 7) mỗi lệnh cần một ca riêng.

| Ca | Đường đi | Câu lệnh cần phủ | Điều kiện đường đi | Đầu vào chọn | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.7_01 | 1, 3, 4, 6, 8, 9, 10, 11 | 1, 3, 4, 6, 8, 9, 10, 11 | 1 S (`id` ≠ `actorId`); 4 S (có tài khoản); 6 S (trạng thái hiện tại ≠ `status`); 9 Đ (`status = "locked"`) | `id` = id `cb005` (đang `active`), `status` = `"locked"`, `actorId` = id `admin` | Câu 11: `{ id, status: "locked" }`; câu 10 xóa mọi phiên của `cb005` |
| WB_UC1.7_02 | 1, 2 | 2 (lệnh `throw` thứ nhất) | 1 Đ (`id` = `actorId` **và** `status = "locked"`) | `id` = id `admin`, `status` = `"locked"` | Câu 2: lỗi "Không thể khóa tài khoản đang sử dụng" |
| WB_UC1.7_03 | 1, 3, 4, 5 | 5 (lệnh `throw` thứ hai) | 1 S; 4 Đ (`findUser` trả về rỗng) | `id` = `00000000-0000-0000-0000-000000000000`, `status` = `"locked"` | Câu 5: lỗi "Không tìm thấy tài khoản" |
| WB_UC1.7_04 | 1, 3, 4, 6, 7 | 7 (lệnh `throw` thứ ba) | 1 S; 4 S; 6 Đ (đã ở trạng thái `status`) | `id` = id `cb005` (đã `locked`), `status` = `"locked"` | Câu 7: lỗi "Tài khoản đã ở trạng thái này" |

⇒ Bộ ca tối thiểu cho C1: **{WB_UC1.7_01, 02, 03, 04}**, **C1 = 11/11 = 100%**.

**d) Độ đo C2 – bao phủ điểm quyết định**

*CFG cho C2:* giống CFG C1, cần phủ **8 nhánh** Đ/S của 4 điểm quyết định.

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

*Tập đường cơ sở:* V(G) = E − N + 2 = 16 − 13 + 2 = **5** (= 4 điểm quyết định + 1).

1. **P1:** 1, 3, 4, 6, 8, 9, 10, 11 *(gốc: khóa tài khoản thành công)*
2. **P2:** 1, 2 *(lật 1)*
3. **P3:** 1, 3, 4, 5 *(lật 4)*
4. **P4:** 1, 3, 4, 6, 7 *(lật 6)*
5. **P5:** 1, 3, 4, 6, 8, 9, 11 *(lật 9: mở khóa thành công)*

| Ca kiểm thử | Đường đi | Nhánh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.7_01 | P1 | 1S, 4S, 6S, 9Đ | 4/8 |
| WB_UC1.7_02 | P2 | 1Đ | 5/8 |
| WB_UC1.7_03 | P3 | 4Đ | 6/8 |
| WB_UC1.7_04 | P4 | 6Đ | 7/8 |
| WB_UC1.7_05 | P5 | 9S | 8/8 |

*Cách sinh ca kiểm thử cho C2:* mỗi đường cơ sở cho một ca. P2–P5 được tạo từ P1 bằng cách **lật đúng một điểm quyết định**, nên đầu vào chỉ đổi đúng phần dữ liệu quyết định nhánh đó. Riêng nhánh 9S chỉ có ở đường thành công, nên P5 phải đổi đồng thời `status` = `"active"` và trạng thái hiện có của `cb005` = `locked` để câu 6 vẫn Sai.

| Ca | Đường cơ sở | Nhánh cần phủ | Điều kiện đường đi | Đầu vào chọn (thay đổi so với P1) | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.7_01 | P1 | 1S, 4S, 6S, 9Đ | 1 S, 4 S, 6 S, 9 Đ | `id` = id `cb005` (`active`), `status` = `"locked"` | `{ id, status: "locked" }`; xóa phiên |
| WB_UC1.7_02 | P2 (lật 1) | 1Đ | 1 Đ | `id` = id `admin` (= `actorId`) | Lỗi "Không thể khóa tài khoản đang sử dụng" |
| WB_UC1.7_03 | P3 (lật 4) | 4Đ | 1 S, 4 Đ | `id` = `00000000-…` (không có) | Lỗi "Không tìm thấy tài khoản" |
| WB_UC1.7_04 | P4 (lật 6) | 6Đ | 1 S, 4 S, 6 Đ | `cb005` đã `locked` | Lỗi "Tài khoản đã ở trạng thái này" |
| WB_UC1.7_05 | P5 (lật 9) | 9S | 1 S, 4 S, 6 S, 9 S | `status` = `"active"`, `cb005` đang `locked` | `{ id, status: "active" }`; không xóa phiên |

⇒ Bộ ca tối thiểu cho C2: **{WB_UC1.7_01, 02, 03, 04, 05}**, **C2 = 8/8 = 100%**, cũng chính là 5 đường cơ sở.

**e) Độ đo C3 – bao phủ điều kiện con**

*CFG cho C3:* tách câu 1 thành **1a** `id === actorId` và **1b** `status === "locked"`. Với `&&`: 1a Sai thì sang câu 3 luôn, không xét 1b.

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

V(G) trên CFG C3 = 18 − 14 + 2 = **6**. Cần phủ 5 điều kiện con (1a, 1b, 4, 6, 9) × 2 = **10 giá trị**.

| Ca kiểm thử | Giá trị điều kiện con | Lũy kế |
| :--- | :--- | :---: |
| WB_UC1.7_01 | 1a=S, 4=S, 6=S, 9=Đ | 4/10 |
| WB_UC1.7_02 | 1a=Đ, 1b=Đ | 6/10 |
| WB_UC1.7_03 | 4=Đ | 7/10 |
| WB_UC1.7_05 | 9=S | 8/10 |
| WB_UC1.7_06 | 1a=Đ, 1b=S, 6=Đ | 10/10 |

*Cách sinh ca kiểm thử cho C3:* liệt kê các giá trị Đ/S mà mỗi điều kiện con còn thiếu, rồi chọn đầu vào làm điều kiện con đó nhận giá trị cần thiếu. Vì `&&` đánh giá tắt, 1b chỉ được xét khi 1a Đúng (`id` = `actorId`). Các ca 01, 03, 05 đều có 1a Sai nên không xét 1b; WB_UC1.7_02 cho 1b = Đ; muốn 1b = S phải thêm ca WB_UC1.7_06: `admin` đặt `status = "active"` cho chính mình. Khi đó câu 1 Sai, hàm đi tiếp và vì `admin` đang `active` nên câu 6 Đúng.

| Ca | Đường đi | Điều kiện con cần phủ | Điều kiện đường đi | Đầu vào chọn | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| WB_UC1.7_01 | 1a, 3, 4, 6, 8, 9, 10, 11 | 1a=S, 4=S, 6=S, 9=Đ | `id` ≠ `actorId` (1b không được xét); có tài khoản; đang `active`; `status = "locked"` | Như C1 (`cb005` đang `active`, khóa) | `{ id, status: "locked" }`; xóa phiên |
| WB_UC1.7_02 | 1a, 1b, 2 | 1a=Đ, 1b=Đ | `id` = `actorId`; `status = "locked"` | `id` = id `admin`, `status` = `"locked"` | Lỗi "Không thể khóa tài khoản đang sử dụng" |
| WB_UC1.7_03 | 1a, 3, 4, 5 | 4=Đ | `id` ≠ `actorId`; `findUser` trả về rỗng | `id` = `00000000-…` | Lỗi "Không tìm thấy tài khoản" |
| WB_UC1.7_05 | 1a, 3, 4, 6, 8, 9, 11 | 9=S | `id` ≠ `actorId`; `cb005` đang `locked`; `status = "active"` | `id` = id `cb005`, `status` = `"active"` | `{ id, status: "active" }`; không xóa phiên |
| WB_UC1.7_06 | 1a, 1b, 3, 4, 6, 7 | 1a=Đ, 1b=S, 6=Đ | `id` = `actorId`; `status = "active"`; `admin` đang `active` | `id` = id `admin`, `status` = `"active"` | Lỗi "Tài khoản đã ở trạng thái này" |

⇒ Bộ ca tối thiểu cho C3: **{WB_UC1.7_01, 02, 03, 05, 06}**, **C3 = 10/10 = 100%**. WB_UC1.7_04 không cần cho C3 vì WB_UC1.7_06 cũng cho 6=Đ.

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

Tiền đề chung: đăng nhập `admin` (ADMIN, đang `active`), tức `actorId` = id `admin`; tài khoản thử `cb005`.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.7_01** | P1 | `id` = id `cb005`, `status: "locked"`<br>Tiền đề: `cb005` đang `active`, có 1 phiên đăng nhập | `{ id, status: "locked" }`; mọi phiên của `cb005` bị xóa | Đúng như mong đợi | Đạt |
| **WB_UC1.7_02** | P2 | `id` = id `admin`, `status: "locked"` | Lỗi "Không thể khóa tài khoản đang sử dụng" | Đúng như mong đợi | Đạt |
| **WB_UC1.7_03** | P3 | `id: "00000000-0000-0000-0000-000000000000"`, `status: "locked"` | Lỗi "Không tìm thấy tài khoản" | Đúng như mong đợi | Đạt |
| **WB_UC1.7_04** | P4 | `id` = id `cb005`, `status: "locked"`<br>Tiền đề: `cb005` đã `locked` | Lỗi "Tài khoản đã ở trạng thái này" | Đúng như mong đợi | Đạt |
| **WB_UC1.7_05** | P5 | `id` = id `cb005`, `status: "active"`<br>Tiền đề: `cb005` đang `locked`, có 1 phiên cũ | `{ id, status: "active" }`; không xóa phiên | Đúng như mong đợi | Đạt |
| **WB_UC1.7_06** | P4 (1b S) | `id` = id `admin`, `status: "active"` | Đỉnh 1 Sai (1b Sai) ⇒ lỗi "Tài khoản đã ở trạng thái này" | Đúng như mong đợi | Đạt |

**g) Độ bao phủ**

| Độ đo | Thành phần cần phủ | Bộ ca tối thiểu | Kết quả |
| :--- | :--- | :--- | :---: |
| C1 | 11 câu lệnh | WB_UC1.7_01, 02, 03, 04 | 11/11 = **100%** |
| C2 | 4 điểm quyết định × 2 = 8 nhánh | WB_UC1.7_01, 02, 03, 04, 05 | 8/8 = **100%** |
| C3 | 5 điều kiện con × 2 = 10 giá trị | WB_UC1.7_01, 02, 03, 05, 06 | 10/10 = **100%** |

---

**Tổng hợp kiểm thử hộp trắng – Nguyễn Hồng Phúc (2351170611)**

| Use Case | Hàm | Số ca | C1 | C2 | C3 |
|---|---|---|---|---|---|
| 1.3 Đổi mật khẩu | `changePassword()` | 6 | 12/12 = 100% | 8/8 = 100% | 10/10 = 100% |
| 1.5 Thêm mới tài khoản người dùng | `createAccount()` | 6 | 13/13 = 100% | 6/6 = 100% | 8/8 = 100% |
| 1.7 Thay đổi trạng thái cho tài khoản người dùng | `setStatus()` | 6 | 11/11 = 100% | 8/8 = 100% | 10/10 = 100% |
| **Tổng** | | **18** | | | |
