**Nguyễn Hồng Phúc – 2351170611**

**Phân hệ: Quản lý Tài khoản & Biến động Nhân sự**

**Kiểm thử hộp trắng (White-box testing)**

*Quy ước:* `db.xxx()` là hàm truy vấn CSDL, mỗi lời gọi là 1 câu lệnh; các câu lệnh tuần tự liền nhau được gộp thành một đỉnh; mọi `throw` / `return` nối về đỉnh `end`. Số đỉnh N tính cả `start` và `end`.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `createAccount(data)` – tạo tài khoản cho một hồ sơ nhân sự. Điểm cuối API tham chiếu: `POST /api/accounts`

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

*Ghi chú:* `db.insertUser` lấy mã cán bộ (viết thường) làm tên đăng nhập; `employee.userId` khác rỗng nghĩa là hồ sơ đã liên kết với một tài khoản. Tiền đề của hàm: đăng nhập Quản trị viên `cb001`; tài khoản `cb002` đã dùng email `binh.tt@tlu.edu.vn`; hồ sơ `CB010` chưa có tài khoản, hồ sơ `CB004` đã liên kết tài khoản `cb004`; không có hồ sơ `CB998`.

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

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.5_01 | start → 1 → 2 → 3 → 5 → 6 → 8 → 9 → 11 → 12 → 13 → end | `email` = "long.dv@tlu.edu.vn", `employeeId` = hồ sơ `CB010` (chưa có tài khoản), `roleCode` = "EMPLOYEE" | "Tạo tài khoản thành công", `username = "cb010"`; hồ sơ `CB010` được liên kết tài khoản mới | Đúng như mong đợi |
| WB_UC1.5_02 | start → 1 → 2 → 3 → 4 → end | `email` = "binh.tt@tlu.edu.vn" (đã có), `employeeId` = hồ sơ `CB010`, `roleCode` = "EMPLOYEE" | Lỗi "Email đã tồn tại" | Đúng như mong đợi |
| WB_UC1.5_03 | start → 1 → 2 → 3 → 5 → 6 → 7 → end | `email` = "long.dv@tlu.edu.vn", `employeeId` = hồ sơ `CB998` (không có trong CSDL), `roleCode` = "EMPLOYEE" | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi |
| WB_UC1.5_05 | start → 1 → 2 → 3 → 5 → 6 → 8 → 9 → 10 → end | `email` = "long.dv@tlu.edu.vn", `employeeId` = hồ sơ `CB010`, `roleCode` = "KHACH" (mã vai trò không có trong hệ thống) | Lỗi "Vai trò không hợp lệ" | Đúng như mong đợi |

**Độ bao phủ C1 = 13/13 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.5_01, WB_UC1.5_02, WB_UC1.5_03, WB_UC1.5_05}** (4 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca gốc WB_UC1.5_01 đi nhánh Sai ở cả 3 điểm quyết định (tạo tài khoản thành công); WB_UC1.5_02, 03, 05 mỗi ca lật đúng một điểm quyết định sang nhánh Đúng. WB_UC1.5_06 đi lại nhánh 3 Đúng với email khác hoa/thường để kiểm tra câu 1 chuẩn hóa chữ thường.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 3 | `existing` | WB_UC1.5_02, 06 | WB_UC1.5_01, 03, 05 |
| 6 | `!employee \|\| employee.userId` | WB_UC1.5_03 | WB_UC1.5_01, 05 |
| 9 | `!role` | WB_UC1.5_05 | WB_UC1.5_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.5_01 | start → 1 → 2 → 3 → 5 → 6 → 8 → 9 → 11 → 12 → 13 → end | `email` = "long.dv@tlu.edu.vn", hồ sơ `CB010`, `roleCode` = "EMPLOYEE" | "Tạo tài khoản thành công", `username = "cb010"` | Đúng như mong đợi |
| WB_UC1.5_02 | start → 1 → 2 → 3 → 4 → end | `email` = "binh.tt@tlu.edu.vn" (đã có) | Lỗi "Email đã tồn tại" | Đúng như mong đợi |
| WB_UC1.5_03 | start → 1 → 2 → 3 → 5 → 6 → 7 → end | `email` = "long.dv@tlu.edu.vn", `employeeId` không có trong CSDL | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi |
| WB_UC1.5_05 | start → 1 → 2 → 3 → 5 → 6 → 8 → 9 → 10 → end | `email` = "long.dv@tlu.edu.vn", hồ sơ `CB010`, `roleCode` = "KHACH" | Lỗi "Vai trò không hợp lệ" | Đúng như mong đợi |
| WB_UC1.5_06 | start → 1 → 2 → 3 → 4 → end | `email` = "Binh.TT@tlu.edu.vn" (chỉ khác hoa/thường), `employeeId` = hồ sơ `CB010`, `roleCode` = "EMPLOYEE" | Lỗi "Email đã tồn tại"; `CB010` không được liên kết tài khoản nào | Đúng như mong đợi |

**Độ bao phủ C2 = 6/6 nhánh = 100%** (01, 02, 03, 05 ứng với 4 đường cơ sở; 06 là dữ liệu thứ hai của đường 1, 2, 3, 4 để kiểm tra câu 1 chuẩn hóa chữ thường).

*Độ phức tạp cyclomatic:* đồ thị ở mục b có N = 12 đỉnh (kể cả `start`, `end`), E = 14 cạnh, P = 3 điểm quyết định (3, 6, 9) ⇒ V(G) = E − N + 2 = 14 − 12 + 2 = 4 = P + 1, đúng bằng 4 đường cơ sở WB_UC1.5_01, 02, 03, 05.

*Kết luận C2:* bộ ca **{WB_UC1.5_01, WB_UC1.5_02, WB_UC1.5_03, WB_UC1.5_05}** (4 ca) đạt C2 = 100%; WB_UC1.5_06 là ca bổ sung, không cần cho C2.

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

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.5_01 | start → 1 → 2 → 3 → 5 → 6a → 6b → 8 → 9 → 11 → 12 → 13 → end | `email` = "long.dv@tlu.edu.vn", hồ sơ `CB010` (chưa liên kết), `roleCode` = "EMPLOYEE" | "Tạo tài khoản thành công", `username = "cb010"` | Đúng như mong đợi |
| WB_UC1.5_02 | start → 1 → 2 → 3 → 4 → end | `email` = "binh.tt@tlu.edu.vn" (đã có) | Lỗi "Email đã tồn tại" | Đúng như mong đợi |
| WB_UC1.5_03 | start → 1 → 2 → 3 → 5 → 6a → 7 → end | `email` = "long.dv@tlu.edu.vn", `employeeId` = hồ sơ `CB998` (không có) | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi |
| WB_UC1.5_04 | start → 1 → 2 → 3 → 5 → 6a → 6b → 7 → end | `email` = "long.dv@tlu.edu.vn", `employeeId` = hồ sơ `CB004` (đã liên kết tài khoản `cb004`), `roleCode` = "EMPLOYEE" | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi |
| WB_UC1.5_05 | start → 1 → 2 → 3 → 5 → 6a → 6b → 8 → 9 → 10 → end | `email` = "long.dv@tlu.edu.vn", hồ sơ `CB010`, `roleCode` = "KHACH" | Lỗi "Vai trò không hợp lệ" | Đúng như mong đợi |

**Độ bao phủ C3 = 8/8 giá trị điều kiện con = 100%** (3, 6a, 6b, 9 đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.5_01, WB_UC1.5_02, WB_UC1.5_03, WB_UC1.5_04, WB_UC1.5_05}** (5 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của tham số `data`; đỉnh `if` không def, không c-use, biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 5, 8, 11 (`throw`) và 14 (`return`). Hàm không có vòng lặp nên không có kiểm thử vòng lặp.

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `data` – def tham số |
| 2 | `const email = data.email.trim().toLowerCase()` (câu 1) |
| 3 | `const existing = await db.findUserByEmail(email)` (câu 2) |
| 4 | `if (existing)` (câu 3) |
| 5 | `throw new Error("Email đã tồn tại")` (câu 4) |
| 6 | `const employee = await db.findEmployee(data.employeeId)` (câu 5) |
| 7 | `if (!employee \|\| employee.userId)` (câu 6) |
| 8 | `throw new Error("Hồ sơ nhân sự không tồn tại …")` (câu 7) |
| 9 | `const role = await db.findRole(data.roleCode)` (câu 8) |
| 10 | `if (!role)` (câu 9) |
| 11 | `throw new Error("Vai trò không hợp lệ")` (câu 10) |
| 12 | `const user = await db.insertUser(email, employee, role)` (câu 11) |
| 13 | `await db.linkEmployee(employee.id, user.id)` (câu 12) |
| 14 | `return { username: user.username, message: … }` (câu 13) |

```mermaid
flowchart TD
    n1["1: data"] --> n2["2: email = data.email.trim().toLowerCase()"]
    n2 --> n3["3: existing = findUserByEmail(email)"]
    n3 --> n4{"4: Null"}
    n4 -->|"existing"| n5(["5: throw"])
    n4 -->|"~existing"| n6["6: employee = findEmployee(data.employeeId)"]
    n6 --> n7{"7: Null"}
    n7 -->|"!employee OR employee.userId"| n8(["8: throw"])
    n7 -->|"~(!employee OR employee.userId)"| n9["9: role = findRole(data.roleCode)"]
    n9 --> n10{"10: Null"}
    n10 -->|"!role"| n11(["11: throw"])
    n10 -->|"~(!role)"| n12["12: user = insertUser(email, employee, role)"]
    n12 --> n13["13: linkEmployee(employee.id, user.id)"]
    n13 --> n14(["14: return user.username"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {data} | {} |
| 2 | {email} | {data} |
| 3 | {existing} | {email} |
| 4 | {} | {} |
| 5 | {} | {} |
| 6 | {employee} | {data} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {role} | {data} |
| 10 | {} | {} |
| 11 | {} | {} |
| 12 | {user} | {email, employee, role} |
| 13 | {} | {employee, user} |
| 14 | {} | {user} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `2→3`, `3→4`, `6→7`, `9→10`, `12→13`, `13→14` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (4, 5) | `existing` | {existing} |
| (4, 6) | `~existing` | {existing} |
| (7, 8) | `!employee \|\| employee.userId` | {employee} |
| (7, 9) | `~(!employee \|\| employee.userId)` | {employee} |
| (10, 11) | `!role` | {role} |
| (10, 12) | `~(!role)` | {role} |

*Các biến:* hàm có **6 biến** – `data` (tham số, def tại đỉnh 1), `email` (đỉnh 2), `existing` (đỉnh 3), `employee` (đỉnh 6), `role` (đỉnh 9), `user` (đỉnh 12).

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | data | 1 | c-use đỉnh 2 | 1-2 |
| 2 | data | 1 | c-use đỉnh 6 | 1-2-3-4-6 |
| 3 | data | 1 | c-use đỉnh 9 | 1-2-3-4-6-7-9 |
| 4 | email | 2 | c-use đỉnh 3 | 2-3 |
| 5 | email | 2 | c-use đỉnh 12 | 2-3-4-6-7-9-10-12 |
| 6 | existing | 3 | p-use cạnh (4, 5) | 3-4-5 |
| 7 | existing | 3 | p-use cạnh (4, 6) | 3-4-6 |
| 8 | employee | 6 | p-use cạnh (7, 8) | 6-7-8 |
| 9 | employee | 6 | p-use cạnh (7, 9) | 6-7-9 |
| 10 | employee | 6 | c-use đỉnh 12 | 6-7-9-10-12 |
| 11 | employee | 6 | c-use đỉnh 13 | 6-7-9-10-12-13 |
| 12 | role | 9 | p-use cạnh (10, 11) | 9-10-11 |
| 13 | role | 9 | p-use cạnh (10, 12) | 9-10-12 |
| 14 | role | 9 | c-use đỉnh 12 | 9-10-12 |
| 15 | user | 12 | c-use đỉnh 13 | 12-13 |
| 16 | user | 12 | c-use đỉnh 14 | 12-13-14 |

Không biến nào bị gán lại sau khi gán lần đầu, nên mọi đường trong bảng đều là def-clear; không có bất thường dòng dữ liệu (biến nào cũng được gán trước khi dùng và được dùng sau khi gán).

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-4-6-7-9-10-12-13-14 (tạo tài khoản thành công)
- **P2** = 1-2-3-4-5 (email đã tồn tại)
- **P3** = 1-2-3-4-6-7-8 (hồ sơ không tồn tại hoặc đã liên kết)
- **P4** = 1-2-3-4-6-7-9-10-11 (vai trò không hợp lệ)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `data` | {P1}: P1 chứa 1-2 (def tại 1 → c-use tại 2) | {P1}: P1 chứa 1-2, 1-2-3-4-6, 1-2-3-4-6-7-9 → tới cả 3 c-use | không áp dụng – `data` không có p-use | {P1} |
| `email` | {P1} (2-3) | {P1}: P1 chứa 2-3 và 2-3-4-6-7-9-10-12 | không áp dụng – không có p-use | {P1} |
| `existing` | {P1} (3-4-6) | không áp dụng – không có c-use | {P1, P2}: 3-4-6 ở P1, 3-4-5 ở P2 | {P1, P2} |
| `employee` | {P1} (6-7-9) | {P1}: P1 chứa 6-7-9-10-12 và 6-7-9-10-12-13 | {P1, P3}: 6-7-9 ở P1, 6-7-8 ở P3 | {P1, P3} |
| `role` | {P1} (9-10-12) | {P1} | {P1, P4}: 9-10-12 ở P1, 9-10-11 ở P4 | {P1, P4} |
| `user` | {P1} (12-13) | {P1}: P1 chứa 12-13 và 12-13-14 | không áp dụng – không có p-use | {P1} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `~existing` ∧ `~(!employee ∨ employee.userId)` ∧ `~(!role)` | Email chưa có (`long.dv@tlu.edu.vn`), hồ sơ `CB010` chưa liên kết, `roleCode` = `EMPLOYEE` |
| P2 | `existing` | Email đã có (`binh.tt@tlu.edu.vn`) |
| P3 | `~existing` ∧ `(!employee ∨ employee.userId)` | Email chưa có (`long.dv@tlu.edu.vn`), `employeeId` không có trong CSDL |
| P4 | `~existing` ∧ `~(!employee ∨ employee.userId)` ∧ `!role` | Email chưa có, hồ sơ `CB010`, `roleCode` = `KHACH` |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.5_01 | P1 | `email` = "long.dv@tlu.edu.vn", hồ sơ `CB010`, `roleCode` = "EMPLOYEE" | "Tạo tài khoản thành công", `username = "cb010"` | Đúng như mong đợi | All-defs của cả 6 biến; All-c-uses của `data`, `email`, `employee`, `role`, `user`; p-use (4, 6), (7, 9), (10, 12) |
| DF_UC1.5_02 | P2 | `email` = "binh.tt@tlu.edu.vn" (đã có) | Lỗi "Email đã tồn tại" | Đúng như mong đợi | All-p-uses của `existing` (cạnh (4, 5)) |
| DF_UC1.5_03 | P3 | `email` = "long.dv@tlu.edu.vn", `employeeId` không có trong CSDL | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi | All-p-uses của `employee` (cạnh (7, 8)) |
| DF_UC1.5_04 | P4 | `email` = "long.dv@tlu.edu.vn", hồ sơ `CB010`, `roleCode` = "KHACH" | Lỗi "Vai trò không hợp lệ" | Đúng như mong đợi | All-p-uses của `role` (cạnh (10, 11)) |

*Kết luận dòng dữ liệu:* bộ 4 ca **{DF_UC1.5_01 … DF_UC1.5_04}** (trùng WB_UC1.5_01, 02, 03, 05) đạt **All-du-paths** cho cả 6 biến `data`, `email`, `existing`, `employee`, `role`, `user`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

*Ghi chú đối chiếu đặc tả:* hàm `createAccount` rút gọn chưa có nhánh kiểm tra định dạng Email (`X1`), trạng thái `"Đã thôi việc"` và trùng `username` theo `staffCode` (`X2`); các điều kiện này được bổ sung từ đặc tả trong phần kiểm thử đơn vị (`UT_UC1.5_07…09`, phát hiện `BUG_UC1.5_01…03`).

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.6: GHI NHẬN ĐÁNH GIÁ CHO NHÂN SỰ

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `createEvaluation(employeeId, data, actorUserId)` – ghi nhận khen thưởng hoặc kỷ luật cho một nhân sự. Điểm cuối API tham chiếu: `POST /api/employees/:employeeId/evaluations`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function createEvaluation(employeeId, data, actorUserId) {
  const employee = await db.findEmployeeById(employeeId);                  // 1
  if (!employee)                                                           // 2
    throw new Error("Không tìm thấy nhân sự");                             // 3
  if (employee.workStatus === "terminated")                                // 4
    throw new Error("Không thể ghi nhận đánh giá cho nhân sự đã thôi việc."); // 5
  if (data.evalType === "REWARD" && (!data.rewardName || !data.decisionNo)) // 6
    throw new Error("Thiếu thông tin khen thưởng bắt buộc");               // 7
  if (data.evalType === "DISCIPLINE" && (!data.disciplineName || !data.reason)) // 8
    throw new Error("Thiếu thông tin kỷ luật bắt buộc");                 // 9
  if (data.decisionOn > db.today())                                        // 10
    throw new Error("Ngày quyết định không được sau ngày hiện tại");       // 11
  if (data.evalType === "REWARD") {                                        // 12
    const year = data.decisionOn.slice(0, 4);                              // 13
    const dup = await db.findEvaluationByDecision(employeeId, data.decisionNo, year); // 14
    if (dup)                                                               // 15
      throw new Error(`Số quyết định "${data.decisionNo}" đã tồn tại trong năm ${year}. Vui lòng sử dụng số quyết định khác.`); // 16
  }
  const saved = await db.insertEvaluation(employeeId, data);               // 17
  await db.insertAuditLog(actorUserId, "CREATE", saved.id);                // 18
  return {
    id: saved.id,
    evalType: data.evalType,
    message: data.evalType === "REWARD" ? "Ghi nhận khen thưởng thành công" : "Ghi nhận kỷ luật thành công",
  };                                                                       // 19
}
```

*Ghi chú:* `db.today()` trả về ngày hiện tại (`2026-10-20`). Tiền đề dữ liệu mẫu: hồ sơ `CB001` (`workStatus = "working"`), `CB005` (`workStatus = "terminated"`), không tồn tại `CB999`; trong năm `2026`, `CB001` đã có khen thưởng số quyết định `QĐ-KT-01/2026`.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: không có nhân sự"| n3[3]
    n2 -->|"S: có nhân sự"| n4{4}
    n4 -->|"Đ: đã thôi việc"| n5[5]
    n4 -->|"S: còn công tác"| n6{6}
    n6 -->|"Đ: REWARD thiếu"| n7[7]
    n6 -->|"S: đủ hoặc KL"| n8{8}
    n8 -->|"Đ: KL thiếu"| n9[9]
    n8 -->|"S: đủ hoặc KT"| n10{10}
    n10 -->|"Đ: ngày QĐ > hôm nay"| n11[11]
    n10 -->|"S: ngày QĐ <= hôm nay"| n12{12}
    n12 -->|"Đ: REWARD"| n1314["13,14"]
    n12 -->|"S: DISCIPLINE"| n1719["17,18,19"]
    n1314 --> n15{15}
    n15 -->|"Đ: trùng số QĐ"| n16[16]
    n15 -->|"S: không trùng"| n1719
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n11 --> E
    n16 --> E
    n1719 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 6 lệnh `throw` (3, 5, 7, 9, 11, 16) nằm trên 6 nhánh thoát riêng; nhánh Khen thưởng đi qua `13, 14, 15` rồi tới `17, 18, 19`, còn nhánh Kỷ luật đi thẳng từ `12` xuống `17, 18, 19`. Vì vậy cần ít nhất 7 đường đi riêng để phủ hết 19 câu lệnh; khi kết hợp thêm 1 ca hợp lệ cho Kỷ luật để đủ cả 2 nhánh của điểm 12 ta có 8 ca.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.6_01 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 14 → 15 → 17 → 18 → 19 → end | `employeeId` = `CB001`, `evalType` = "REWARD", `rewardName` = "Lao động tiên tiến", `decisionNo` = "QĐ-KT-02/2026", `decisionOn` = "2026-10-15" | "Ghi nhận khen thưởng thành công", ghi audit log `CREATE` | Đúng như mong đợi |
| WB_UC1.6_02 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 17 → 18 → 19 → end | `employeeId` = `CB001`, `evalType` = "DISCIPLINE", `disciplineName` = "Khiển trách", `reason` = "Đi muộn nhiều lần", `decisionOn` = "2026-10-15" | "Ghi nhận kỷ luật thành công", ghi audit log `CREATE` | Đúng như mong đợi |
| WB_UC1.6_03 | start → 1 → 2 → 3 → end | `employeeId` = `CB999` (không tồn tại) | Lỗi "Không tìm thấy nhân sự" | Đúng như mong đợi |
| WB_UC1.6_04 | start → 1 → 2 → 4 → 5 → end | `employeeId` = `CB005` (`terminated`), `evalType` = "REWARD" | Lỗi "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." | Đúng như mong đợi |
| WB_UC1.6_05 | start → 1 → 2 → 4 → 6 → 7 → end | `employeeId` = `CB001`, `evalType` = "REWARD", `rewardName` = "Giấy khen", `decisionNo` = "" | Lỗi "Thiếu thông tin khen thưởng bắt buộc" | Đúng như mong đợi |
| WB_UC1.6_06 | start → 1 → 2 → 4 → 6 → 8 → 9 → end | `employeeId` = `CB001`, `evalType` = "DISCIPLINE", `disciplineName` = "Cảnh cáo", `reason` = "" | Lỗi "Thiếu thông tin kỷ luật bắt buộc" | Đúng như mong đợi |
| WB_UC1.6_07 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → end | `employeeId` = `CB001`, `evalType` = "REWARD", `rewardName` = "Giấy khen", `decisionNo` = "QĐ-KT-02/2026", `decisionOn` = "2026-10-21" | Lỗi "Ngày quyết định không được sau ngày hiện tại" | Đúng như mong đợi |
| WB_UC1.6_08 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 14 → 15 → 16 → end | `employeeId` = `CB001`, `evalType` = "REWARD", `rewardName` = "Giấy khen", `decisionNo` = "QĐ-KT-01/2026", `decisionOn` = "2026-10-10" | Lỗi `Số quyết định "QĐ-KT-01/2026" đã tồn tại trong năm 2026. Vui lòng sử dụng số quyết định khác.` | Đúng như mong đợi |

**Độ bao phủ C1 = 19/19 câu lệnh = 100%.**

*Kết luận C1:* bộ 7 ca **{WB_UC1.6_01, WB_UC1.6_03, WB_UC1.6_04, WB_UC1.6_05, WB_UC1.6_06, WB_UC1.6_07, WB_UC1.6_08}** đã phủ 19/19 câu lệnh (C1 = 100%); bổ sung WB_UC1.6_02 để phủ đủ cả nhánh Kỷ luật cho C2.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* 7 điểm quyết định (2, 4, 6, 8, 10, 12, 15) tương ứng 14 nhánh. Bộ 8 ca `WB_UC1.6_01 … 08` cho mỗi điểm quyết định đi qua cả nhánh Đúng và Sai.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!employee` | WB_UC1.6_03 | WB_UC1.6_01, 02, 04..08 |
| 4 | `employee.workStatus === "terminated"` | WB_UC1.6_04 | WB_UC1.6_01, 02, 05..08 |
| 6 | `evalType === "REWARD" && (!rewardName \|\| !decisionNo)` | WB_UC1.6_05 | WB_UC1.6_01, 02, 06, 07, 08 |
| 8 | `evalType === "DISCIPLINE" && (!disciplineName \|\| !reason)` | WB_UC1.6_06 | WB_UC1.6_01, 02, 07, 08 |
| 10 | `data.decisionOn > db.today()` | WB_UC1.6_07 | WB_UC1.6_01, 02, 08 |
| 12 | `data.evalType === "REWARD"` | WB_UC1.6_01, 08 | WB_UC1.6_02 |
| 15 | `dup` | WB_UC1.6_08 | WB_UC1.6_01 |

Bảng ca kiểm thử C2 trùng với 8 ca `WB_UC1.6_01 … WB_UC1.6_08` ở mục c.

**Độ bao phủ C2 = 14/14 nhánh = 100%.**

*Độ phức tạp cyclomatic:* đồ thị ở mục b có N = 18 đỉnh (kể cả `start`, `end`), E = 24 cạnh, P = 7 điểm quyết định (2, 4, 6, 8, 10, 12, 15) ⇒ V(G) = E − N + 2 = 24 − 18 + 2 = 8 = P + 1, đúng bằng 8 đường cơ sở WB_UC1.6_01 … WB_UC1.6_08.

*Kết luận C2:* bộ 8 ca **{WB_UC1.6_01 … WB_UC1.6_08}** đạt C2 = 100% và phủ trọn vẹn V(G) = 8 đường cơ sở.

**e) Đồ thị dòng điều khiển ứng với C3**

Điều kiện phức hợp ở câu 6 tách thành **6a** `evalType === "REWARD"`, **6b** `!rewardName`, **6c** `!decisionNo`; câu 8 tách thành **8a** `evalType === "DISCIPLINE"`, **8b** `!disciplineName`, **8c** `!reason` theo quy tắc đánh giá tắt (`&&`, `||`).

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
    n4 -->|S| n6a{"6a: REWARD?"}
    n6a -->|Đ| n6b{"6b: !rewardName"}
    n6a -->|S| n8a{"8a: DISCIPLINE?"}
    n6b -->|Đ| n7[7]
    n6b -->|S| n6c{"6c: !decisionNo"}
    n6c -->|Đ| n7
    n6c -->|S| n8a
    n8a -->|Đ| n8b{"8b: !disciplineName"}
    n8a -->|S| n10{10}
    n8b -->|Đ| n9[9]
    n8b -->|S| n8c{"8c: !reason"}
    n8c -->|Đ| n9
    n8c -->|S| n10
    n10 -->|Đ| n11[11]
    n10 -->|S| n12{12}
    n12 -->|Đ| n1314["13,14"]
    n12 -->|S| n1719["17,18,19"]
    n1314 --> n15{15}
    n15 -->|Đ| n16[16]
    n15 -->|S| n1719
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n11 --> E
    n16 --> E
    n1719 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* WB_UC1.6_05 đã cho 6b = Sai, 6c = Đúng (thiếu số quyết định); cần thêm **WB_UC1.6_09** (thiếu `rewardName`) để phủ 6b = Đúng. Tương tự, WB_UC1.6_06 đã cho 8b = Sai, 8c = Đúng (thiếu lý do); cần thêm **WB_UC1.6_10** (thiếu `disciplineName`) để phủ 8b = Đúng.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2 | `!employee` | WB_UC1.6_03 | WB_UC1.6_01, 02, 04..10 |
| 4 | `employee.workStatus === "terminated"` | WB_UC1.6_04 | WB_UC1.6_01, 02, 05..10 |
| 6a | `data.evalType === "REWARD"` | WB_UC1.6_01, 05, 07, 08, 09 | WB_UC1.6_02, 06, 10 |
| 6b | `!data.rewardName` | WB_UC1.6_09 | WB_UC1.6_01, 05, 07, 08 |
| 6c | `!data.decisionNo` | WB_UC1.6_05 | WB_UC1.6_01, 07, 08 |
| 8a | `data.evalType === "DISCIPLINE"` | WB_UC1.6_02, 06, 10 | WB_UC1.6_01, 07, 08 |
| 8b | `!data.disciplineName` | WB_UC1.6_10 | WB_UC1.6_02, 06 |
| 8c | `!data.reason` | WB_UC1.6_06 | WB_UC1.6_02 |
| 10 | `data.decisionOn > db.today()` | WB_UC1.6_07 | WB_UC1.6_01, 02, 08 |
| 12 | `data.evalType === "REWARD"` | WB_UC1.6_01, 08 | WB_UC1.6_02 |
| 15 | `dup` | WB_UC1.6_08 | WB_UC1.6_01 |

| Mã ca (bổ sung cho C3) | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.6_09 | start → 1 → 2 → 4 → 6a → 6b → 7 → end | `employeeId` = `CB001`, `evalType` = "REWARD", `rewardName` = "", `decisionNo` = "QĐ-KT-03/2026" | Lỗi "Thiếu thông tin khen thưởng bắt buộc" | Đúng như mong đợi |
| WB_UC1.6_10 | start → 1 → 2 → 4 → 6a → 8a → 8b → 9 → end | `employeeId` = `CB001`, `evalType` = "DISCIPLINE", `disciplineName` = "", `reason` = "Vi phạm nội quy" | Lỗi "Thiếu thông tin kỷ luật bắt buộc" | Đúng như mong đợi |

*(Kết hợp với 8 ca `WB_UC1.6_01 … WB_UC1.6_08` ở mục c.)*

**Độ bao phủ C3 = 22/22 giá trị điều kiện con = 100%.**

*Kết luận C3:* bộ 10 ca **{WB_UC1.6_01 … WB_UC1.6_10}** đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh một đỉnh (không gộp); đỉnh 1 là def của 3 tham số `employeeId`, `data`, `actorUserId`; các đỉnh `if` là đỉnh `Null`. Đỉnh kết thúc là 4, 6, 8, 10, 12, 17 (`throw`) và 20 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `employeeId, data, actorUserId` – def tham số |
| 2 | `const employee = await db.findEmployeeById(employeeId)` (câu 1) |
| 3 | `if (!employee)` (câu 2) |
| 4 | `throw new Error("Không tìm thấy nhân sự")` (câu 3) |
| 5 | `if (employee.workStatus === "terminated")` (câu 4) |
| 6 | `throw new Error("Không thể ghi nhận đánh giá cho nhân sự đã thôi việc.")` (câu 5) |
| 7 | `if (data.evalType === "REWARD" && (!data.rewardName \|\| !data.decisionNo))` (câu 6) |
| 8 | `throw new Error("Thiếu thông tin khen thưởng bắt buộc")` (câu 7) |
| 9 | `if (data.evalType === "DISCIPLINE" && (!data.disciplineName \|\| !data.reason))` (câu 8) |
| 10 | `throw new Error("Thiếu thông tin kỷ luật bắt buộc")` (câu 9) |
| 11 | `if (data.decisionOn > db.today())` (câu 10) |
| 12 | `throw new Error("Ngày quyết định không được sau ngày hiện tại")` (câu 11) |
| 13 | `if (data.evalType === "REWARD")` (câu 12) |
| 14 | `const year = data.decisionOn.slice(0, 4)` (câu 13) |
| 15 | `const dup = await db.findEvaluationByDecision(employeeId, data.decisionNo, year)` (câu 14) |
| 16 | `if (dup)` (câu 15) |
| 17 | `throw new Error(...)` (câu 16) |
| 18 | `const saved = await db.insertEvaluation(employeeId, data)` (câu 17) |
| 19 | `await db.insertAuditLog(actorUserId, "CREATE", saved.id)` (câu 18) |
| 20 | `return { id: saved.id, evalType: data.evalType, message: ... }` (câu 19) |

```mermaid
flowchart TD
    n1["1: employeeId, data, actorUserId"] --> n2["2: employee = findEmployeeById(employeeId)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!employee"| n4(["4: throw"])
    n3 -->|"employee"| n5{"5: Null"}
    n5 -->|"terminated"| n6(["6: throw"])
    n5 -->|"~terminated"| n7{"7: Null"}
    n7 -->|"REWARD thiếu"| n8(["8: throw"])
    n7 -->|"~REWARD thiếu"| n9{"9: Null"}
    n9 -->|"DISCIPLINE thiếu"| n10(["10: throw"])
    n9 -->|"~DISCIPLINE thiếu"| n11{"11: Null"}
    n11 -->|"decisionOn > today"| n12(["12: throw"])
    n11 -->|"decisionOn <= today"| n13{"13: Null"}
    n13 -->|"REWARD"| n14["14: year = slice(0,4)"]
    n14 --> n15["15: dup = findEvaluationByDecision(employeeId, decisionNo, year)"]
    n15 --> n16{"16: Null"}
    n16 -->|"dup"| n17(["17: throw"])
    n16 -->|"~dup"| n18["18: saved = insertEvaluation(employeeId, data)"]
    n13 -->|"~REWARD"| n18
    n18 --> n19["19: insertAuditLog(actorUserId, saved.id)"]
    n19 --> n20(["20: return"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {employeeId, data, actorUserId} | {} |
| 2 | {employee} | {employeeId} |
| 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13 | {} | {} |
| 14 | {year} | {data} |
| 15 | {dup} | {employeeId, data, year} |
| 16, 17 | {} | {} |
| 18 | {saved} | {employeeId, data} |
| 19 | {} | {actorUserId, saved} |
| 20 | {} | {saved, data} |

*Bảng 2 – điều kiện và p-use của các cạnh* (các cạnh tuần tự còn lại là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (3, 4) | `!employee` | {employee} |
| (3, 5) | `~(!employee)` | {employee} |
| (5, 6) | `employee.workStatus === "terminated"` | {employee} |
| (5, 7) | `~(employee.workStatus === "terminated")` | {employee} |
| (7, 8) | `data.evalType === "REWARD" && (!data.rewardName \|\| !data.decisionNo)` | {data} |
| (7, 9) | `~(...)` | {data} |
| (9, 10) | `data.evalType === "DISCIPLINE" && (!data.disciplineName \|\| !data.reason)` | {data} |
| (9, 11) | `~(...)` | {data} |
| (11, 12) | `data.decisionOn > db.today()` | {data} |
| (11, 13) | `~(data.decisionOn > db.today())` | {data} |
| (13, 14) | `data.evalType === "REWARD"` | {data} |
| (13, 18) | `~(data.evalType === "REWARD")` | {data} |
| (16, 17) | `dup` | {dup} |
| (16, 18) | `~dup` | {dup} |

*Các biến:* hàm có **7 biến** – `employeeId`, `data`, `actorUserId` (đỉnh 1), `employee` (đỉnh 2), `year` (đỉnh 14), `dup` (đỉnh 15), `saved` (đỉnh 18).

*Complete-path* (từ đỉnh 1 tới đỉnh kết thúc):
- **P1** = 1-2-3-5-7-9-11-13-14-15-16-18-19-20 (Khen thưởng hợp lệ)
- **P2** = 1-2-3-5-7-9-11-13-18-19-20 (Kỷ luật hợp lệ)
- **P3** = 1-2-3-4 (`!employee`)
- **P4** = 1-2-3-5-6 (`terminated`)
- **P5** = 1-2-3-5-7-8 (Khen thưởng thiếu thông tin)
- **P6** = 1-2-3-5-7-9-10 (Kỷ luật thiếu thông tin)
- **P7** = 1-2-3-5-7-9-11-12 (Ngày quyết định sau hôm nay)
- **P8** = 1-2-3-5-7-9-11-13-14-15-16-17 (Trùng số quyết định)

*Các cặp def – use, du-path và bộ đường đạt độ đo theo từng biến:* (mỗi biến chỉ def 1 lần nên mọi đường đều def-clear)

| Biến | Def tại | Các Use và Du-path | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| `employeeId` | 1 | c-use 2 (`1-2`), c-use 15 (`1-..-13-14-15`), c-use 18 (qua nhánh 13→14→15→16→18 và 13→18) | {P1} | {P1, P2} | không có p-use | {P1, P2} |
| `data` | 1 | p-use (7,8), (7,9), (9,10), (9,11), (11,12), (11,13), (13,14), (13,18); c-use 14, 15, 18 (qua P1 & P2), 20 (qua P1 & P2) | {P1} | {P1, P2} | {P1, P2, P5, P6, P7} | {P1, P2, P5, P6, P7} |
| `actorUserId` | 1 | c-use 19 (qua nhánh 13→14→15→16→18→19 và nhánh 13→18→19) | {P1} | {P1, P2} | không có p-use | {P1, P2} |
| `employee` | 2 | p-use (3,4), (3,5), (5,6), (5,7) | {P1} | không có c-use | {P1, P3, P4} | {P1, P3, P4} |
| `year` | 14 | c-use 15 (`14-15`) | {P1} | {P1} | không có p-use | {P1} |
| `dup` | 15 | p-use (16,17), (16,18) | {P1} | không có c-use | {P1, P8} | {P1, P8} |
| `saved` | 18 | c-use 19 (`18-19`), c-use 20 (`18-19-20`) | {P1} | {P1} | không có p-use | {P1} |

*Bảng ca kiểm thử dòng dữ liệu:* (mỗi đường P1 … P8 ứng với hệ điều kiện nhánh tương ứng như ở mục c)

| Mã ca | Đường đi | Đầu vào chính | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.6_01 | P1 | `CB001`, `REWARD`, `QĐ-KT-02/2026`, `2026-10-15` | "Ghi nhận khen thưởng thành công" | Đúng như mong đợi | All-defs cả 7 biến; c-use `year`, `saved`; p-use (16,18) |
| DF_UC1.6_02 | P2 | `CB001`, `DISCIPLINE`, "Khiển trách", `2026-10-15` | "Ghi nhận kỷ luật thành công" | Đúng như mong đợi | Du-path nhánh 13→18 của `employeeId`, `data`, `actorUserId`; p-use (13,18) |
| DF_UC1.6_03 | P3 | `CB999` (không tồn tại) | Lỗi "Không tìm thấy nhân sự" | Đúng như mong đợi | p-use (3,4) của `employee` |
| DF_UC1.6_04 | P4 | `CB005` (`terminated`) | Lỗi "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." | Đúng như mong đợi | All-p-uses còn lại của `employee` (5,6) |
| DF_UC1.6_05 | P5 | `CB001`, `REWARD`, thiếu `decisionNo` | Lỗi "Thiếu thông tin khen thưởng bắt buộc" | Đúng như mong đợi | p-use (7,8) của `data` |
| DF_UC1.6_06 | P6 | `CB001`, `DISCIPLINE`, thiếu `reason` | Lỗi "Thiếu thông tin kỷ luật bắt buộc" | Đúng như mong đợi | p-use (9,10) của `data` |
| DF_UC1.6_07 | P7 | `CB001`, `REWARD`, `decisionOn = 2026-10-21` | Lỗi "Ngày quyết định không được sau ngày hiện tại" | Đúng như mong đợi | p-use (11,12) của `data` |
| DF_UC1.6_08 | P8 | `CB001`, `REWARD`, `QĐ-KT-01/2026` (trùng năm 2026) | Lỗi trùng số quyết định | Đúng như mong đợi | All-p-uses của `dup` (16,17) |

*Kết luận dòng dữ liệu:* bộ 8 ca **{DF_UC1.6_01 … DF_UC1.6_08}** (trùng WB_UC1.6_01 … 08) đạt **All-du-paths** cho cả 7 biến, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.7: BỔ NHIỆM VÀ ĐIỀU CHUYỂN NHÂN SỰ CHO ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `appointEmployee(orgUnitId, data, userId)` – bổ nhiệm hoặc điều chuyển một nhân sự vào đơn vị `orgUnitId`. Điểm cuối API tham chiếu: `POST /api/org-units/:orgUnitId/assignments`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function appointEmployee(orgUnitId, data, userId) {
  const unit = await db.findOrgUnit(orgUnitId);                                // 1
  if (!unit || unit.status !== "active")                                       // 2
    throw new Error("Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm"); // 3
  if (data.startedOn < db.today())                                             // 4
    throw new Error("Ngày bắt đầu không được ở trong quá khứ");                // 5
  const employee = await db.findEmployeeById(data.employeeId);                 // 6
  if (!employee || employee.workStatus === "terminated")                       // 7
    throw new Error("Nhân sự đã thôi việc, không thể bổ nhiệm");               // 8
  if (employee.contractStatus !== "valid" && employee.contractStatus !== "renewal_wait") // 9
    throw new Error("Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"); // 10
  const active = await db.findActiveAssignments(data.employeeId);              // 11
  if (active.some((a) => a.orgUnitId === orgUnitId))                           // 12
    throw new Error("Nhân sự đã được bổ nhiệm tại đơn vị này");                // 13
  if (data.sourceOrgUnitId) {                                                  // 14
    if (data.sourceOrgUnitId === orgUnitId || !active.some((a) => a.orgUnitId === data.sourceOrgUnitId)) // 15
      throw new Error("Nhân sự không đang công tác tại đơn vị nguồn đã chọn"); // 16
    await db.endAssignment(data.employeeId, data.sourceOrgUnitId, data.startedOn); // 17
  } else if (employee.workStatus !== "pending" || active.length > 0) {         // 18
    throw new Error("Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"); // 19
  }
  const created = await db.insertAssignment(orgUnitId, data, userId);          // 20
  await db.updateEmployeeUnit(data.employeeId, orgUnitId, data.positionTitle); // 21
  return { id: created.id, message: "Bổ nhiệm thành công" };                   // 22
}
```

*Ghi chú:* `db.today()` trả về `2026-10-20`. Nếu `data.sourceOrgUnitId` rỗng nghĩa là bổ nhiệm nhân sự ở chế độ "Nhân sự chờ xét"; nếu có `sourceOrgUnitId` nghĩa là "Điều chuyển từ đơn vị khác". Tiền đề dữ liệu mẫu: `KHOA_CNTT` (`active`), `KHOA_CO_KHI` (`active`), `P_THIET_BI` (`dissolved`); `CB010` (`pending`, HĐ `valid`, chưa phân công); `CB001` (`working`, HĐ `valid`, đang phân công ở `KHOA_CNTT`); `CB011` (`pending`, HĐ `renewal_wait`); `CB005` (`terminated`); `CB004` (`working`, HĐ `no_contract`).

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: đơn vị không hoạt động"| n3[3]
    n2 -->|"S: đang hoạt động"| n4{4}
    n4 -->|"Đ: ngày bắt đầu < hôm nay"| n5[5]
    n4 -->|"S: >= hôm nay"| n6[6]
    n6 --> n7{7}
    n7 -->|"Đ: thôi việc / không có"| n8[8]
    n7 -->|"S: hợp lệ"| n9{9}
    n9 -->|"Đ: thiếu HĐ hiệu lực"| n10[10]
    n9 -->|"S: có HĐ hợp lệ"| n11[11]
    n11 --> n12{12}
    n12 -->|"Đ: đã ở đơn vị đích"| n13[13]
    n12 -->|"S: chưa ở đơn vị đích"| n14{14}
    n14 -->|"Đ: có đơn vị nguồn"| n15{15}
    n14 -->|"S: chờ xét"| n18{18}
    n15 -->|"Đ: sai đơn vị nguồn"| n16[16]
    n15 -->|"S: đúng nguồn"| n17[17]
    n18 -->|"Đ: không phải chờ xét"| n19[19]
    n18 -->|"S: đúng chờ xét"| n2022["20,21,22"]
    n17 --> n2022
    n3 --> E(((end)))
    n5 --> E
    n8 --> E
    n10 --> E
    n13 --> E
    n16 --> E
    n19 --> E
    n2022 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* hàm có 7 lệnh `throw` (3, 5, 8, 10, 13, 16, 19) và 2 nhánh thực thi ghi dữ liệu (nhánh Điều chuyển qua câu `17` và nhánh Chờ xét đi thẳng qua `18` Sai xuống `20, 21, 22`). Với 9 đường đi tương ứng V(G) = 9, mọi câu lệnh `1 … 22` đều được thực thi.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.7_01 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 18 → 20 → 21 → 22 → end | `orgUnitId` = `KHOA_CNTT`, `employeeId` = `CB010` (chờ xét, HĐ `valid`), `positionTitle` = "Giảng viên", `startedOn` = "2026-10-20" | "Bổ nhiệm thành công", lưu phân công và cập nhật đơn vị cho `CB010` | Đúng như mong đợi |
| WB_UC1.7_02 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 15 → 17 → 20 → 21 → 22 → end | `orgUnitId` = `KHOA_CO_KHI`, `employeeId` = `CB001` (đang ở `KHOA_CNTT`), `sourceOrgUnitId` = `KHOA_CNTT`, `startedOn` = "2026-10-25" | "Bổ nhiệm thành công", đóng phân công cũ ở `KHOA_CNTT` và tạo phân công mới ở `KHOA_CO_KHI` | Đúng như mong đợi |
| WB_UC1.7_03 | start → 1 → 2 → 3 → end | `orgUnitId` = `P_THIET_BI` (đã giải thể), `employeeId` = `CB010`, `startedOn` = "2026-10-20" | Lỗi "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" | Đúng như mong đợi |
| WB_UC1.7_04 | start → 1 → 2 → 4 → 5 → end | `orgUnitId` = `KHOA_CNTT`, `employeeId` = `CB010`, `startedOn` = "2026-10-19" | Lỗi "Ngày bắt đầu không được ở trong quá khứ" | Đúng như mong đợi |
| WB_UC1.7_05 | start → 1 → 2 → 4 → 6 → 7 → 8 → end | `orgUnitId` = `KHOA_CNTT`, `employeeId` = `CB005` (`terminated`), `startedOn` = "2026-10-20" | Lỗi "Nhân sự đã thôi việc, không thể bổ nhiệm" | Đúng như mong đợi |
| WB_UC1.7_06 | start → 1 → 2 → 4 → 6 → 7 → 9 → 10 → end | `orgUnitId` = `KHOA_CNTT`, `employeeId` = `CB004` (`no_contract`), `startedOn` = "2026-10-20" | Lỗi "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm" | Đúng như mong đợi |
| WB_UC1.7_07 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 13 → end | `orgUnitId` = `KHOA_CNTT`, `employeeId` = `CB001` (đang ở `KHOA_CNTT`), `startedOn` = "2026-10-20" | Lỗi "Nhân sự đã được bổ nhiệm tại đơn vị này" | Đúng như mong đợi |
| WB_UC1.7_08 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 15 → 16 → end | `orgUnitId` = `KHOA_CO_KHI`, `employeeId` = `CB001` (đang ở `KHOA_CNTT`), `sourceOrgUnitId` = `P_HANH_CHINH`, `startedOn` = "2026-10-20" | Lỗi "Nhân sự không đang công tác tại đơn vị nguồn đã chọn" | Đúng như mong đợi |
| WB_UC1.7_09 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 18 → 19 → end | `orgUnitId` = `KHOA_CO_KHI`, `employeeId` = `CB001` (đang công tác tại `KHOA_CNTT`), không truyền `sourceOrgUnitId`, `startedOn` = "2026-10-20" | Lỗi "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" | Đúng như mong đợi |

**Độ bao phủ C1 = 22/22 câu lệnh = 100%.**

*Kết luận C1:* bộ 9 ca **{WB_UC1.7_01 … WB_UC1.7_09}** đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* hàm có 8 điểm quyết định (2, 4, 7, 9, 12, 14, 15, 18) tương ứng 16 nhánh. Bộ 9 ca `WB_UC1.7_01 … 09` ở mục c đã đi qua đủ cả hai nhánh Đúng và Sai của mọi điểm quyết định.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!unit \|\| unit.status !== "active"` | WB_UC1.7_03 | WB_UC1.7_01, 02, 04..09 |
| 4 | `data.startedOn < db.today()` | WB_UC1.7_04 | WB_UC1.7_01, 02, 05..09 |
| 7 | `!employee \|\| employee.workStatus === "terminated"` | WB_UC1.7_05 | WB_UC1.7_01, 02, 06..09 |
| 9 | `contractStatus !== "valid" && contractStatus !== "renewal_wait"` | WB_UC1.7_06 | WB_UC1.7_01, 02, 07..09 |
| 12 | `active.some(a => a.orgUnitId === orgUnitId)` | WB_UC1.7_07 | WB_UC1.7_01, 02, 08, 09 |
| 14 | `data.sourceOrgUnitId` | WB_UC1.7_02, 08 | WB_UC1.7_01, 09 |
| 15 | `source === orgUnitId \|\| !active.some(source)` | WB_UC1.7_08 | WB_UC1.7_02 |
| 18 | `workStatus !== "pending" \|\| active.length > 0` | WB_UC1.7_09 | WB_UC1.7_01 |

Bảng ca kiểm thử C2 trùng với 9 ca `WB_UC1.7_01 … WB_UC1.7_09` ở mục c.

**Độ bao phủ C2 = 16/16 nhánh = 100%.**

*Độ phức tạp cyclomatic:* đồ thị ở mục b có N = 22 đỉnh (kể cả `start`, `end`), E = 29 cạnh, P = 8 điểm quyết định ⇒ V(G) = E − N + 2 = 29 − 22 + 2 = 9 = P + 1, khớp đúng 9 đường cơ sở `WB_UC1.7_01 … WB_UC1.7_09`.

*Kết luận C2:* bộ 9 ca **{WB_UC1.7_01 … WB_UC1.7_09}** đạt C2 = 100%.

**e) Đồ thị dòng điều khiển ứng với C3**

5 điểm quyết định phức hợp được tách theo đánh giá tắt:
- Câu 2: **2a** `!unit`, **2b** `unit.status !== "active"` (`||`).
- Câu 7: **7a** `!employee`, **7b** `employee.workStatus === "terminated"` (`||`).
- Câu 9: **9a** `contractStatus !== "valid"`, **9b** `contractStatus !== "renewal_wait"` (`&&`).
- Câu 15: **15a** `sourceOrgUnitId === orgUnitId`, **15b** `!active.some(sourceOrgUnitId)` (`||`).
- Câu 18: **18a** `workStatus !== "pending"`, **18b** `active.length > 0` (`||`).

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
    n4 -->|Đ| n5[5]
    n4 -->|S| n6[6]
    n6 --> n7a{"7a: !employee"}
    n7a -->|Đ| n8[8]
    n7a -->|S| n7b{"7b: terminated"}
    n7b -->|Đ| n8
    n7b -->|S| n9a{"9a: != valid"}
    n9a -->|Đ| n9b{"9b: != renewal_wait"}
    n9a -->|S| n11[11]
    n9b -->|Đ| n10[10]
    n9b -->|S| n11
    n11 --> n12{12}
    n12 -->|Đ| n13[13]
    n12 -->|S| n14{14}
    n14 -->|Đ| n15a{"15a: source==target"}
    n15a -->|Đ| n16[16]
    n15a -->|S| n15b{"15b: !active source"}
    n15b -->|Đ| n16
    n15b -->|S| n17[17]
    n14 -->|S| n18a{"18a: != pending"}
    n18a -->|Đ| n19[19]
    n18a -->|S| n18b{"18b: active>0"}
    n18b -->|Đ| n19
    n18b -->|S| n2022["20,21,22"]
    n17 --> n2022
    n3 --> E(((end)))
    n5 --> E
    n8 --> E
    n10 --> E
    n13 --> E
    n16 --> E
    n19 --> E
    n2022 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* bổ sung 5 ca để mỗi điều kiện con bên trái/phải của các biểu thức ngắn mạch đều nhận đủ Đúng và Sai: **WB_UC1.7_10** (`2a = Đ`: đơn vị không tồn tại), **WB_UC1.7_11** (`7a = Đ`: nhân sự không tồn tại), **WB_UC1.7_12** (`9a = Đ, 9b = S`: nhân sự có hợp đồng `"Chờ gia hạn"` vẫn hợp lệ), **WB_UC1.7_13** (`15a = Đ`: đơn vị nguồn trùng đơn vị đích dù chưa ở đơn vị đích), **WB_UC1.7_14** (`18a = S, 18b = Đ`: dữ liệu lệch trạng thái `pending` nhưng đã có phân công hoạt động).

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2a | `!unit` | WB_UC1.7_10 | WB_UC1.7_01..09, 11..14 |
| 2b | `unit.status !== "active"` | WB_UC1.7_03 | WB_UC1.7_01, 02, 04..09, 11..14 |
| 4 | `data.startedOn < db.today()` | WB_UC1.7_04 | WB_UC1.7_01, 02, 05..09, 11..14 |
| 7a | `!employee` | WB_UC1.7_11 | WB_UC1.7_01, 02, 05..09, 12..14 |
| 7b | `employee.workStatus === "terminated"` | WB_UC1.7_05 | WB_UC1.7_01, 02, 06..09, 12..14 |
| 9a | `contractStatus !== "valid"` | WB_UC1.7_06, 12 | WB_UC1.7_01 |
| 9b | `contractStatus !== "renewal_wait"` | WB_UC1.7_06 | WB_UC1.7_12 |
| 12 | `active.some(a => a.orgUnitId === orgUnitId)` | WB_UC1.7_07 | WB_UC1.7_01, 02, 08, 09, 12, 13, 14 |
| 14 | `data.sourceOrgUnitId` | WB_UC1.7_02, 08, 13 | WB_UC1.7_01, 09, 14 |
| 15a | `data.sourceOrgUnitId === orgUnitId` | WB_UC1.7_13 | WB_UC1.7_02, 08 |
| 15b | `!active.some(a => a.orgUnitId === source)` | WB_UC1.7_08 | WB_UC1.7_02 |
| 18a | `employee.workStatus !== "pending"` | WB_UC1.7_09 | WB_UC1.7_01, 14 |
| 18b | `active.length > 0` | WB_UC1.7_14 | WB_UC1.7_01 |

| Mã ca (bổ sung cho C3) | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.7_10 | start → 1 → 2a → 3 → end | `orgUnitId` = `u-404` (không tồn tại) | Lỗi "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" | Đúng như mong đợi |
| WB_UC1.7_11 | start → 1 → 2a → 2b → 4 → 6 → 7a → 8 → end | `orgUnitId` = `KHOA_CNTT`, `employeeId` = `CB999` (không tồn tại) | Lỗi "Nhân sự đã thôi việc, không thể bổ nhiệm" | Đúng như mong đợi |
| WB_UC1.7_12 | start → 1 → 2a → 2b → 4 → 6 → 7a → 7b → 9a → 9b → 11 → 12 → 14 → 18a → 18b → 20 → 21 → 22 → end | `orgUnitId` = `KHOA_CNTT`, `employeeId` = `CB011` (`pending`, HĐ `renewal_wait`), `startedOn` = "2026-10-20" | "Bổ nhiệm thành công" | Đúng như mong đợi |
| WB_UC1.7_13 | start → 1 → 2a → 2b → 4 → 6 → 7a → 7b → 9a → 11 → 12 → 14 → 15a → 16 → end | `orgUnitId` = `KHOA_CO_KHI`, `employeeId` = `CB001` (đang ở `KHOA_CNTT`), `sourceOrgUnitId` = `KHOA_CO_KHI` | Lỗi "Nhân sự không đang công tác tại đơn vị nguồn đã chọn" | Đúng như mong đợi |
| WB_UC1.7_14 | start → 1 → 2a → 2b → 4 → 6 → 7a → 7b → 9a → 11 → 12 → 14 → 18a → 18b → 19 → end | `orgUnitId` = `KHOA_CO_KHI`, `employee` có `workStatus = "pending"` nhưng `active` có phân công ở `KHOA_CNTT`, không truyền `sourceOrgUnitId` | Lỗi "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" | Đúng như mong đợi |

*(Kết hợp với 9 ca `WB_UC1.7_01 … WB_UC1.7_09` ở mục c.)*

**Độ bao phủ C3 = 26/26 giá trị điều kiện con = 100%.**

*Kết luận C3:* bộ 14 ca **{WB_UC1.7_01 … WB_UC1.7_14}** đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (23 đỉnh); đỉnh 1 là def 3 tham số `orgUnitId, data, userId`; các đỉnh `if` là đỉnh `Null`.

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `orgUnitId, data, userId` – def tham số |
| 2 | `const unit = await db.findOrgUnit(orgUnitId)` (câu 1) |
| 3 | `if (!unit \|\| unit.status !== "active")` (câu 2) |
| 4 | `throw ...` (câu 3) |
| 5 | `if (data.startedOn < db.today())` (câu 4) |
| 6 | `throw ...` (câu 5) |
| 7 | `const employee = await db.findEmployeeById(data.employeeId)` (câu 6) |
| 8 | `if (!employee \|\| employee.workStatus === "terminated")` (câu 7) |
| 9 | `throw ...` (câu 8) |
| 10 | `if (employee.contractStatus !== "valid" && employee.contractStatus !== "renewal_wait")` (câu 9) |
| 11 | `throw ...` (câu 10) |
| 12 | `const active = await db.findActiveAssignments(data.employeeId)` (câu 11) |
| 13 | `if (active.some((a) => a.orgUnitId === orgUnitId))` (câu 12) |
| 14 | `throw ...` (câu 13) |
| 15 | `if (data.sourceOrgUnitId)` (câu 14) |
| 16 | `if (data.sourceOrgUnitId === orgUnitId \|\| !active.some(...))` (câu 15) |
| 17 | `throw ...` (câu 16) |
| 18 | `await db.endAssignment(data.employeeId, data.sourceOrgUnitId, data.startedOn)` (câu 17) |
| 19 | `else if (employee.workStatus !== "pending" \|\| active.length > 0)` (câu 18) |
| 20 | `throw ...` (câu 19) |
| 21 | `const created = await db.insertAssignment(orgUnitId, data, userId)` (câu 20) |
| 22 | `await db.updateEmployeeUnit(data.employeeId, orgUnitId, data.positionTitle)` (câu 21) |
| 23 | `return { id: created.id, message: "Bổ nhiệm thành công" }` (câu 22) |

```mermaid
flowchart TD
    n1["1: orgUnitId, data, userId"] --> n2["2: unit = findOrgUnit(orgUnitId)"]
    n2 --> n3{"3: Null"}
    n3 -->|"không hoạt động"| n4(["4: throw"])
    n3 -->|"active"| n5{"5: Null"}
    n5 -->|"startedOn < today"| n6(["6: throw"])
    n5 -->|"startedOn >= today"| n7["7: employee = findEmployeeById(data.employeeId)"]
    n7 --> n8{"8: Null"}
    n8 -->|"thôi việc/null"| n9(["9: throw"])
    n8 -->|"hợp lệ"| n10{"10: Null"}
    n10 -->|"thiếu HĐ"| n11(["11: throw"])
    n10 -->|"có HĐ"| n12["12: active = findActiveAssignments(data.employeeId)"]
    n12 --> n13{"13: Null"}
    n13 -->|"đã ở đơn vị đích"| n14(["14: throw"])
    n13 -->|"chưa ở đích"| n15{"15: Null"}
    n15 -->|"có nguồn"| n16{"16: Null"}
    n16 -->|"sai nguồn"| n17(["17: throw"])
    n16 -->|"đúng nguồn"| n18["18: endAssignment(employeeId, sourceOrgUnitId, startedOn)"]
    n18 --> n21["21: created = insertAssignment(orgUnitId, data, userId)"]
    n15 -->|"chờ xét"| n19{"19: Null"}
    n19 -->|"không chờ xét"| n20(["20: throw"])
    n19 -->|"đúng chờ xét"| n21
    n21 --> n22["22: updateEmployeeUnit(employeeId, orgUnitId, positionTitle)"]
    n22 --> n23(["23: return"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {orgUnitId, data, userId} | {} |
| 2 | {unit} | {orgUnitId} |
| 3..6, 8..11, 13..17, 19..20 | {} | {} |
| 7 | {employee} | {data} |
| 12 | {active} | {data} |
| 18 | {} | {data} |
| 21 | {created} | {orgUnitId, data, userId} |
| 22 | {} | {data, orgUnitId} |
| 23 | {} | {created} |

*Bảng 2 – điều kiện và p-use của các cạnh* (các cạnh tuần tự còn lại là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (3, 4) | `!unit \|\| unit.status !== "active"` | {unit} |
| (3, 5) | `~(...)` | {unit} |
| (5, 6) | `data.startedOn < db.today()` | {data} |
| (5, 7) | `~(data.startedOn < db.today())` | {data} |
| (8, 9) | `!employee \|\| employee.workStatus === "terminated"` | {employee} |
| (8, 10) | `~(...)` | {employee} |
| (10, 11) | `contractStatus !== "valid" && contractStatus !== "renewal_wait"` | {employee} |
| (10, 12) | `~(...)` | {employee} |
| (13, 14) | `active.some(a => a.orgUnitId === orgUnitId)` | {active, orgUnitId} |
| (13, 15) | `~(...)` | {active, orgUnitId} |
| (15, 16) | `data.sourceOrgUnitId` | {data} |
| (15, 19) | `!data.sourceOrgUnitId` | {data} |
| (16, 17) | `source === orgUnitId \|\| !active.some(...)` | {data, orgUnitId, active} |
| (16, 18) | `~(...)` | {data, orgUnitId, active} |
| (19, 20) | `employee.workStatus !== "pending" \|\| active.length > 0` | {employee, active} |
| (19, 21) | `~(...)` | {employee, active} |

*Các biến:* hàm có **7 biến** – `orgUnitId`, `data`, `userId` (đỉnh 1), `unit` (đỉnh 2), `employee` (đỉnh 7), `active` (đỉnh 12), `created` (đỉnh 21).

*Complete-path* (từ đỉnh 1 tới đỉnh kết thúc):
- **P1** = 1-2-3-5-7-8-10-12-13-15-19-21-22-23 (Bổ nhiệm chờ xét hợp lệ)
- **P2** = 1-2-3-5-7-8-10-12-13-15-16-18-21-22-23 (Điều chuyển hợp lệ)
- **P3** = 1-2-3-4 (`!unit || !active`)
- **P4** = 1-2-3-5-6 (`startedOn < today`)
- **P5** = 1-2-3-5-7-8-9 (`!employee || terminated`)
- **P6** = 1-2-3-5-7-8-10-11 (thiếu HĐ)
- **P7** = 1-2-3-5-7-8-10-12-13-14 (đã ở đơn vị đích)
- **P8** = 1-2-3-5-7-8-10-12-13-15-16-17 (sai đơn vị nguồn)
- **P9** = 1-2-3-5-7-8-10-12-13-15-19-20 (không phải chờ xét)

*Các cặp def – use, du-path và bộ đường đạt độ đo theo từng biến:* (mỗi biến chỉ def 1 lần nên mọi đường đều def-clear)

| Biến | Def tại | Use chính | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| `orgUnitId` | 1 | c-use 2, 21, 22 (qua P1 & P2); p-use (13,14), (13,15), (16,17), (16,18) | {P1} | {P1, P2} | {P1, P2, P7, P8} | {P1, P2, P7, P8} |
| `data` | 1 | c-use 7, 12, 18, 21, 22 (qua P1 & P2); p-use (5,6), (5,7), (15,16), (15,19), (16,17), (16,18) | {P1} | {P1, P2} | {P1, P2, P4, P8} | {P1, P2, P4, P8} |
| `userId` | 1 | c-use 21 (qua 15→19→21 ở P1 và 15→16→18→21 ở P2) | {P1} | {P1, P2} | không có p-use | {P1, P2} |
| `unit` | 2 | p-use (3,4), (3,5) | {P1} | không có c-use | {P1, P3} | {P1, P3} |
| `employee` | 7 | p-use (8,9), (8,10), (10,11), (10,12), (19,20), (19,21) | {P1} | không có c-use | {P1, P5, P6, P9} | {P1, P5, P6, P9} |
| `active` | 12 | p-use (13,14), (13,15), (16,17), (16,18), (19,20), (19,21) | {P1} | không có c-use | {P1, P2, P7, P8, P9} | {P1, P2, P7, P8, P9} |
| `created` | 21 | c-use 23 (`21-22-23`) | {P1} | {P1} | không có p-use | {P1} |

*Bảng ca kiểm thử dòng dữ liệu:*

| Mã ca | Đường đi | Đầu vào chính | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.7_01 | P1 | `KHOA_CNTT`, `CB010` (chờ xét, `valid`), `2026-10-20` | "Bổ nhiệm thành công" | Đúng như mong đợi | All-defs cả 7 biến; c-use `created`; p-use (19,21) |
| DF_UC1.7_02 | P2 | `KHOA_CO_KHI`, `CB001`, nguồn `KHOA_CNTT`, `2026-10-25` | "Bổ nhiệm thành công" | Đúng như mong đợi | Du-path nhánh 15→16→18→21 của `orgUnitId`, `data`, `userId`; p-use (16,18) |
| DF_UC1.7_03 | P3 | `P_THIET_BI` (`dissolved`), `CB010` | Lỗi đơn vị không hoạt động | Đúng như mong đợi | All-p-uses của `unit` (3,4) |
| DF_UC1.7_04 | P4 | `KHOA_CNTT`, `CB010`, `startedOn = 2026-10-19` | Lỗi ngày bắt đầu quá khứ | Đúng như mong đợi | p-use (5,6) của `data` |
| DF_UC1.7_05 | P5 | `KHOA_CNTT`, `CB005` (`terminated`) | Lỗi nhân sự đã thôi việc | Đúng như mong đợi | p-use (8,9) của `employee` |
| DF_UC1.7_06 | P6 | `KHOA_CNTT`, `CB004` (`no_contract`) | Lỗi thiếu hợp đồng hiệu lực | Đúng như mong đợi | p-use (10,11) của `employee` |
| DF_UC1.7_07 | P7 | `KHOA_CNTT`, `CB001` (đang ở `KHOA_CNTT`) | Lỗi đã bổ nhiệm tại đơn vị này | Đúng như mong đợi | p-use (13,14) của `active`, `orgUnitId` |
| DF_UC1.7_08 | P8 | `KHOA_CO_KHI`, `CB001`, nguồn `P_HANH_CHINH` | Lỗi sai đơn vị nguồn | Đúng như mong đợi | p-use (16,17) của `data`, `orgUnitId`, `active` |
| DF_UC1.7_09 | P9 | `KHOA_CO_KHI`, `CB001`, không có nguồn | Lỗi phải chọn điều chuyển | Đúng như mong đợi | All-p-uses còn lại của `employee`, `active` (19,20) |

*Kết luận dòng dữ liệu:* bộ 9 ca **{DF_UC1.7_01 … DF_UC1.7_09}** (trùng WB_UC1.7_01 … 09) đạt **All-du-paths** cho cả 7 biến, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.
