**Nguyễn Hồng Phúc – 2351170611**

**Phân hệ: Xác thực & Phân quyền**

**Kiểm thử hộp trắng (White-box testing)**

*Quy ước:* `db.xxx()` là hàm truy vấn CSDL, mỗi lời gọi là 1 câu lệnh; các câu lệnh tuần tự liền nhau được gộp thành một đỉnh; mọi `throw` / `return` nối về đỉnh `end`. Số đỉnh N tính cả `start` và `end`.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.3: ĐỔI MẬT KHẨU

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `changePassword(userId, body)` – đổi mật khẩu của người dùng đang đăng nhập. Điểm cuối API tham chiếu: `POST /auth/change-password`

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

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.3_01 | start → 1 → 2 → 4 → 5 → 7 → 9 → 11 → 12 → end | `currentPassword` = "Canbo@2026", `newPassword` = `confirmPassword` = "Abc@1234567890" (14 ký tự) | "Đổi mật khẩu thành công"; mật khẩu của `cb004` đổi thành `Abc@1234567890` | Đúng như mong đợi |
| WB_UC1.3_02 | start → 1 → 2 → 3 → end | `currentPassword` = "Canbo@2025" (sai), `newPassword` = `confirmPassword` = "Abc@1234567890" | Lỗi "Mật khẩu hiện tại không đúng" | Đúng như mong đợi |
| WB_UC1.3_03 | start → 1 → 2 → 4 → 5 → 6 → end | `currentPassword` = "Canbo@2026", `newPassword` = `confirmPassword` = "Abc@123" (7 ký tự) | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" | Đúng như mong đợi |
| WB_UC1.3_05 | start → 1 → 2 → 4 → 5 → 7 → 8 → end | `currentPassword` = "Canbo@2026", `newPassword` = "Abc@1234567890", `confirmPassword` = "Abc@1234567891" | Lỗi "Mật khẩu xác nhận không khớp" | Đúng như mong đợi |
| WB_UC1.3_06 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → end | `currentPassword` = "Canbo@2026", `newPassword` = `confirmPassword` = "Canbo@2026" | Lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại" | Đúng như mong đợi |

**Độ bao phủ C1 = 12/12 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.3_01, WB_UC1.3_02, WB_UC1.3_03, WB_UC1.3_05, WB_UC1.3_06}** (5 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca gốc WB_UC1.3_01 đi nhánh Sai ở cả 4 điểm quyết định (đổi mật khẩu thành công); mỗi ca còn lại lật đúng một điểm quyết định sang nhánh Đúng, các điểm đứng trước giữ nhánh Sai.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!ok` | WB_UC1.3_02 | WB_UC1.3_01, 03, 05, 06 |
| 5 | `pw.length < 8 \|\| pw.length > 20` | WB_UC1.3_03 | WB_UC1.3_01, 05, 06 |
| 7 | `body.confirmPassword !== pw` | WB_UC1.3_05 | WB_UC1.3_01, 06 |
| 9 | `pw === body.currentPassword` | WB_UC1.3_06 | WB_UC1.3_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.3_01 | start → 1 → 2 → 4 → 5 → 7 → 9 → 11 → 12 → end | `currentPassword` = "Canbo@2026", `newPassword` = `confirmPassword` = "Abc@1234567890" | "Đổi mật khẩu thành công" | Đúng như mong đợi |
| WB_UC1.3_02 | start → 1 → 2 → 3 → end | `currentPassword` = "Canbo@2025" (sai) | Lỗi "Mật khẩu hiện tại không đúng" | Đúng như mong đợi |
| WB_UC1.3_03 | start → 1 → 2 → 4 → 5 → 6 → end | `newPassword` = `confirmPassword` = "Abc@123" (7 ký tự) | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" | Đúng như mong đợi |
| WB_UC1.3_05 | start → 1 → 2 → 4 → 5 → 7 → 8 → end | `newPassword` = "Abc@1234567890", `confirmPassword` = "Abc@1234567891" | Lỗi "Mật khẩu xác nhận không khớp" | Đúng như mong đợi |
| WB_UC1.3_06 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → end | `newPassword` = `confirmPassword` = "Canbo@2026" (trùng MK hiện tại) | Lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại" | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

*Độ phức tạp cyclomatic:* đồ thị ở mục b có N = 13 đỉnh (kể cả `start`, `end`), E = 16 cạnh, P = 4 điểm quyết định (2, 5, 7, 9) ⇒ V(G) = E − N + 2 = 16 − 13 + 2 = 5 = P + 1, đúng bằng số đường cơ sở ở bảng trên.

*Kết luận C2:* bộ ca **{WB_UC1.3_01, WB_UC1.3_02, WB_UC1.3_03, WB_UC1.3_05, WB_UC1.3_06}** (5 ca) đạt C2 = 100%.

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

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.3_01 | start → 1 → 2 → 4 → 5a → 5b → 7 → 9 → 11 → 12 → end | `currentPassword` = "Canbo@2026", `newPassword` = `confirmPassword` = "Abc@1234567890" (14 ký tự) | "Đổi mật khẩu thành công" | Đúng như mong đợi |
| WB_UC1.3_02 | start → 1 → 2 → 3 → end | `currentPassword` = "Canbo@2025" (sai) | Lỗi "Mật khẩu hiện tại không đúng" | Đúng như mong đợi |
| WB_UC1.3_03 | start → 1 → 2 → 4 → 5a → 6 → end | `newPassword` = `confirmPassword` = "Abc@123" (7 ký tự) | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" | Đúng như mong đợi |
| WB_UC1.3_04 | start → 1 → 2 → 4 → 5a → 5b → 6 → end | `newPassword` = `confirmPassword` = "Abc@12345678901234567" (21 ký tự) | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" | Đúng như mong đợi |
| WB_UC1.3_05 | start → 1 → 2 → 4 → 5a → 5b → 7 → 8 → end | `newPassword` = "Abc@1234567890", `confirmPassword` = "Abc@1234567891" | Lỗi "Mật khẩu xác nhận không khớp" | Đúng như mong đợi |
| WB_UC1.3_06 | start → 1 → 2 → 4 → 5a → 5b → 7 → 9 → 10 → end | `newPassword` = `confirmPassword` = "Canbo@2026" | Lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (2, 5a, 5b, 7, 9 đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.3_01, WB_UC1.3_02, WB_UC1.3_03, WB_UC1.3_04, WB_UC1.3_05, WB_UC1.3_06}** (6 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `userId`, `body`; đỉnh `if` không def, không c-use, biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 4, 7, 9, 11 (`throw`) và 13 (`return`). Hàm không có vòng lặp nên không có kiểm thử vòng lặp.

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `userId`, `body` – def tham số |
| 2 | `const ok = await db.checkPassword(userId, body.currentPassword)` (câu 1) |
| 3 | `if (!ok)` (câu 2) |
| 4 | `throw new Error("Mật khẩu hiện tại không đúng")` (câu 3) |
| 5 | `const pw = body.newPassword` (câu 4) |
| 6 | `if (pw.length < 8 \|\| pw.length > 20)` (câu 5) |
| 7 | `throw new Error("Mật khẩu mới phải dài 8–20 ký tự")` (câu 6) |
| 8 | `if (body.confirmPassword !== pw)` (câu 7) |
| 9 | `throw new Error("Mật khẩu xác nhận không khớp")` (câu 8) |
| 10 | `if (pw === body.currentPassword)` (câu 9) |
| 11 | `throw new Error("Mật khẩu mới không được trùng …")` (câu 10) |
| 12 | `await db.updatePassword(userId, pw)` (câu 11) |
| 13 | `return { message: "Đổi mật khẩu thành công" }` (câu 12) |

```mermaid
flowchart TD
    n1["1: userId, body"] --> n2["2: ok = checkPassword(userId, body.currentPassword)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!ok"| n4(["4: throw"])
    n3 -->|"~(!ok)"| n5["5: pw = body.newPassword"]
    n5 --> n6{"6: Null"}
    n6 -->|"độ dài pw ngoài 8..20"| n7(["7: throw"])
    n6 -->|"~(độ dài pw ngoài 8..20)"| n8{"8: Null"}
    n8 -->|"body.confirmPassword ≠ pw"| n9(["9: throw"])
    n8 -->|"~(body.confirmPassword ≠ pw)"| n10{"10: Null"}
    n10 -->|"pw = body.currentPassword"| n11(["11: throw"])
    n10 -->|"~(pw = body.currentPassword)"| n12["12: updatePassword(userId, pw)"]
    n12 --> n13(["13: return"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {userId, body} | {} |
| 2 | {ok} | {userId, body} |
| 3 | {} | {} |
| 4 | {} | {} |
| 5 | {pw} | {body} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {} | {} |
| 10 | {} | {} |
| 11 | {} | {} |
| 12 | {} | {userId, pw} |
| 13 | {} | {} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `2→3`, `5→6`, `12→13` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (3, 4) | `!ok` | {ok} |
| (3, 5) | `~(!ok)` | {ok} |
| (6, 7) | `pw.length < 8 \|\| pw.length > 20` | {pw} |
| (6, 8) | `~(pw.length < 8 \|\| pw.length > 20)` | {pw} |
| (8, 9) | `body.confirmPassword !== pw` | {body, pw} |
| (8, 10) | `~(body.confirmPassword !== pw)` | {body, pw} |
| (10, 11) | `pw === body.currentPassword` | {pw, body} |
| (10, 12) | `~(pw === body.currentPassword)` | {pw, body} |

*Các biến:* hàm có **4 biến** – `userId`, `body` (tham số, def tại đỉnh 1), `ok` (def tại đỉnh 2), `pw` (def tại đỉnh 5).

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | userId | 1 | c-use đỉnh 2 | 1-2 |
| 2 | userId | 1 | c-use đỉnh 12 | 1-2-3-5-6-8-10-12 |
| 3 | body | 1 | c-use đỉnh 2 | 1-2 |
| 4 | body | 1 | c-use đỉnh 5 | 1-2-3-5 |
| 5 | body | 1 | p-use cạnh (8, 9) | 1-2-3-5-6-8-9 |
| 6 | body | 1 | p-use cạnh (8, 10) | 1-2-3-5-6-8-10 |
| 7 | body | 1 | p-use cạnh (10, 11) | 1-2-3-5-6-8-10-11 |
| 8 | body | 1 | p-use cạnh (10, 12) | 1-2-3-5-6-8-10-12 |
| 9 | ok | 2 | p-use cạnh (3, 4) | 2-3-4 |
| 10 | ok | 2 | p-use cạnh (3, 5) | 2-3-5 |
| 11 | pw | 5 | p-use cạnh (6, 7) | 5-6-7 |
| 12 | pw | 5 | p-use cạnh (6, 8) | 5-6-8 |
| 13 | pw | 5 | p-use cạnh (8, 9) | 5-6-8-9 |
| 14 | pw | 5 | p-use cạnh (8, 10) | 5-6-8-10 |
| 15 | pw | 5 | p-use cạnh (10, 11) | 5-6-8-10-11 |
| 16 | pw | 5 | p-use cạnh (10, 12) | 5-6-8-10-12 |
| 17 | pw | 5 | c-use đỉnh 12 | 5-6-8-10-12 |

Không biến nào bị gán lại sau khi gán lần đầu, nên mọi đường trong bảng đều là def-clear; không có bất thường dòng dữ liệu (biến nào cũng được gán trước khi dùng và được dùng sau khi gán).

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-5-6-8-10-12-13 (đổi mật khẩu thành công)
- **P2** = 1-2-3-4 (mật khẩu hiện tại sai)
- **P3** = 1-2-3-5-6-7 (mật khẩu mới sai độ dài)
- **P4** = 1-2-3-5-6-8-9 (xác nhận không khớp)
- **P5** = 1-2-3-5-6-8-10-11 (mật khẩu mới trùng mật khẩu hiện tại)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `userId` | {P1}: P1 chứa 1-2 (def tại 1 → c-use tại 2) | {P1}: P1 chứa 1-2 và 1-2-3-5-6-8-10-12 → tới cả 2 c-use | không áp dụng – `userId` không có p-use | {P1} |
| `body` | {P1}: P1 chứa 1-2 | {P1}: P1 chứa 1-2 và 1-2-3-5 → tới cả 2 c-use | {P1, P4, P5}: cạnh (8, 10), (10, 12) ở P1; (8, 9) chỉ có ở P4; (10, 11) chỉ có ở P5 | {P1, P4, P5}: mỗi cặp chỉ có 1 du-path, nằm trong P1, P4 hoặc P5 |
| `ok` | {P1} (2-3-5) | không áp dụng – `ok` không có c-use | {P1, P2}: 2-3-5 ở P1, 2-3-4 ở P2 | {P1, P2} |
| `pw` | {P1} (5-6-8) | {P1}: P1 chứa 5-6-8-10-12 | {P1, P3, P4, P5}: (6, 8), (8, 10), (10, 12) ở P1; (6, 7) ở P3; (8, 9) ở P4; (10, 11) ở P5 | {P1, P3, P4, P5} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `ok` ∧ `8 ≤ pw.length ≤ 20` ∧ `confirmPassword = pw` ∧ `pw ≠ currentPassword` | `currentPassword` = `Canbo@2026` (đúng), `newPassword` = `confirmPassword` = `Abc@1234567890` |
| P2 | `!ok` | `currentPassword` = `Canbo@2025` (sai) |
| P3 | `ok` ∧ `(pw.length < 8 ∨ pw.length > 20)` | `newPassword` = `confirmPassword` = `Abc@123` (7 ký tự) |
| P4 | `ok` ∧ `8 ≤ pw.length ≤ 20` ∧ `confirmPassword ≠ pw` | `newPassword` = `Abc@1234567890`, `confirmPassword` = `Abc@1234567891` |
| P5 | `ok` ∧ `8 ≤ pw.length ≤ 20` ∧ `confirmPassword = pw` ∧ `pw = currentPassword` | `newPassword` = `confirmPassword` = `Canbo@2026` |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.3_01 | P1 | `currentPassword` = "Canbo@2026", `newPassword` = `confirmPassword` = "Abc@1234567890" | "Đổi mật khẩu thành công" | Đúng như mong đợi | All-defs của cả 4 biến; All-c-uses của `userId`, `body`, `pw`; p-use (3, 5), (6, 8), (8, 10), (10, 12) |
| DF_UC1.3_02 | P2 | `currentPassword` = "Canbo@2025" | Lỗi "Mật khẩu hiện tại không đúng" | Đúng như mong đợi | All-p-uses của `ok` (cạnh (3, 4)) |
| DF_UC1.3_03 | P3 | `newPassword` = `confirmPassword` = "Abc@123" | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" | Đúng như mong đợi | All-p-uses của `pw` (cạnh (6, 7)) |
| DF_UC1.3_04 | P4 | `newPassword` = "Abc@1234567890", `confirmPassword` = "Abc@1234567891" | Lỗi "Mật khẩu xác nhận không khớp" | Đúng như mong đợi | All-p-uses của `body`, `pw` (cạnh (8, 9)) |
| DF_UC1.3_05 | P5 | `newPassword` = `confirmPassword` = "Canbo@2026" | Lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại" | Đúng như mong đợi | All-p-uses của `body`, `pw` (cạnh (10, 11)) |

*Kết luận dòng dữ liệu:* bộ 5 ca **{DF_UC1.3_01 … DF_UC1.3_05}** (trùng WB_UC1.3_01, 02, 03, 05, 06) đạt **All-du-paths** cho cả 4 biến `userId`, `body`, `ok`, `pw`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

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

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.7: THAY ĐỔI TRẠNG THÁI CHO TÀI KHOẢN NGƯỜI DÙNG

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `setStatus(id, status, actorId)` – khóa / mở khóa tài khoản `id` do người dùng `actorId` thực hiện. Điểm cuối API tham chiếu: `PATCH /api/accounts/:id/status`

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

*Ghi chú:* `status` ∈ {`"active"`, `"locked"`}; khi khóa, mọi phiên đăng nhập của tài khoản bị xóa (câu 10). Tiền đề của hàm: đăng nhập Quản trị viên `cb001` (đang `active`), tức `actorId` = id `cb001`; tài khoản thử `cb004` ("Đang hoạt động") và `cb005` ("Bị khóa").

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

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.7_01 | start → 1 → 3 → 4 → 6 → 8 → 9 → 10 → 11 → end | `id` = id `cb004` (đang `active`, có 1 phiên đăng nhập), `status` = "locked" | `{ id, status: "locked" }`; mọi phiên của `cb004` bị xóa | Đúng như mong đợi |
| WB_UC1.7_02 | start → 1 → 2 → end | `id` = id `cb001` (= `actorId`), `status` = "locked" | Lỗi "Không thể khóa tài khoản đang sử dụng" | Đúng như mong đợi |
| WB_UC1.7_03 | start → 1 → 3 → 4 → 5 → end | `id` = "00000000-0000-0000-0000-000000000000", `status` = "locked" | Lỗi "Không tìm thấy tài khoản" | Đúng như mong đợi |
| WB_UC1.7_04 | start → 1 → 3 → 4 → 6 → 7 → end | `id` = id `cb004` (đã `locked`), `status` = "locked" | Lỗi "Tài khoản đã ở trạng thái này" | Đúng như mong đợi |

**Độ bao phủ C1 = 11/11 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.7_01, WB_UC1.7_02, WB_UC1.7_03, WB_UC1.7_04}** (4 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca gốc WB_UC1.7_01 khóa tài khoản thành công (1, 4, 6 Sai; 9 Đúng); WB_UC1.7_02, 03, 04 mỗi ca lật một trong các điểm 1, 4, 6 sang Đúng; WB_UC1.7_05 lật câu 9 sang Sai (mở khóa), nên 4 ca của C1 cộng ca này đủ 8 nhánh.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 1 | `id === actorId && status === "locked"` | WB_UC1.7_02 | WB_UC1.7_01, 03, 04, 05 |
| 4 | `!user` | WB_UC1.7_03 | WB_UC1.7_01, 04, 05 |
| 6 | `user.status === status` | WB_UC1.7_04 | WB_UC1.7_01, 05 |
| 9 | `status === "locked"` | WB_UC1.7_01 | WB_UC1.7_05 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.7_01 | start → 1 → 3 → 4 → 6 → 8 → 9 → 10 → 11 → end | `id` = id `cb004` (đang `active`), `status` = "locked" | `{ id, status: "locked" }`; xóa phiên | Đúng như mong đợi |
| WB_UC1.7_02 | start → 1 → 2 → end | `id` = id `cb001`, `status` = "locked" | Lỗi "Không thể khóa tài khoản đang sử dụng" | Đúng như mong đợi |
| WB_UC1.7_03 | start → 1 → 3 → 4 → 5 → end | `id` = "00000000-…" (không có), `status` = "locked" | Lỗi "Không tìm thấy tài khoản" | Đúng như mong đợi |
| WB_UC1.7_04 | start → 1 → 3 → 4 → 6 → 7 → end | `id` = id `cb004` (đã `locked`), `status` = "locked" | Lỗi "Tài khoản đã ở trạng thái này" | Đúng như mong đợi |
| WB_UC1.7_05 | start → 1 → 3 → 4 → 6 → 8 → 9 → 11 → end | `id` = id `cb005` (đang `locked`, có 1 phiên cũ), `status` = "active" | `{ id, status: "active" }`; không xóa phiên | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

*Độ phức tạp cyclomatic:* đồ thị ở mục b có N = 13 đỉnh (kể cả `start`, `end`), E = 16 cạnh, P = 4 điểm quyết định (1, 4, 6, 9) ⇒ V(G) = E − N + 2 = 16 − 13 + 2 = 5 = P + 1, đúng bằng số đường cơ sở ở bảng trên.

*Kết luận C2:* bộ ca **{WB_UC1.7_01, WB_UC1.7_02, WB_UC1.7_03, WB_UC1.7_04, WB_UC1.7_05}** (5 ca) đạt C2 = 100%.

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

*Cách sinh ca kiểm thử:* với `&&`, 1b chỉ được xét khi 1a Đúng (`id` = `actorId`); WB_UC1.7_02 cho 1b = Đ, còn 1b = S cần thêm ca WB_UC1.7_06 (Quản trị viên `cb001` đổi chính mình sang "active", vượt qua câu 1 và dừng ở câu 7 vì đã `active`).

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 1a | `id === actorId` | WB_UC1.7_02, 06 | WB_UC1.7_01, 03, 05 |
| 1b | `status === "locked"` | WB_UC1.7_02 | WB_UC1.7_06 |
| 4 | `!user` | WB_UC1.7_03 | WB_UC1.7_01, 05, 06 |
| 6 | `user.status === status` | WB_UC1.7_06 | WB_UC1.7_01, 05 |
| 9 | `status === "locked"` | WB_UC1.7_01 | WB_UC1.7_05 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.7_01 | start → 1a → 3 → 4 → 6 → 8 → 9 → 10 → 11 → end | `id` = id `cb004` (đang `active`), `status` = "locked" | `{ id, status: "locked" }`; xóa phiên | Đúng như mong đợi |
| WB_UC1.7_02 | start → 1a → 1b → 2 → end | `id` = id `cb001`, `status` = "locked" | Lỗi "Không thể khóa tài khoản đang sử dụng" | Đúng như mong đợi |
| WB_UC1.7_03 | start → 1a → 3 → 4 → 5 → end | `id` = "00000000-…" (không có), `status` = "locked" | Lỗi "Không tìm thấy tài khoản" | Đúng như mong đợi |
| WB_UC1.7_05 | start → 1a → 3 → 4 → 6 → 8 → 9 → 11 → end | `id` = id `cb005` (đang `locked`), `status` = "active" | `{ id, status: "active" }`; không xóa phiên | Đúng như mong đợi |
| WB_UC1.7_06 | start → 1a → 1b → 3 → 4 → 6 → 7 → end | `id` = id `cb001` (đang `active`), `status` = "active" | Lỗi "Tài khoản đã ở trạng thái này" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (1a, 1b, 4, 6, 9 đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.7_01, WB_UC1.7_02, WB_UC1.7_03, WB_UC1.7_05, WB_UC1.7_06}** (5 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của ba tham số `id`, `status`, `actorId`; đỉnh `if` không def, không c-use, biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 3, 6, 8 (`throw`) và 12 (`return`). Hàm không có vòng lặp nên không có kiểm thử vòng lặp.

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `id`, `status`, `actorId` – def tham số |
| 2 | `if (id === actorId && status === "locked")` (câu 1) |
| 3 | `throw new Error("Không thể khóa tài khoản đang sử dụng")` (câu 2) |
| 4 | `const user = await db.findUser(id)` (câu 3) |
| 5 | `if (!user)` (câu 4) |
| 6 | `throw new Error("Không tìm thấy tài khoản")` (câu 5) |
| 7 | `if (user.status === status)` (câu 6) |
| 8 | `throw new Error("Tài khoản đã ở trạng thái này")` (câu 7) |
| 9 | `await db.updateStatus(id, status)` (câu 8) |
| 10 | `if (status === "locked")` (câu 9) |
| 11 | `await db.deleteSessions(id)` (câu 10) |
| 12 | `return { id, status }` (câu 11) |

```mermaid
flowchart TD
    n1["1: id, status, actorId"] --> n2{"2: Null"}
    n2 -->|"id = actorId AND status = locked"| n3(["3: throw"])
    n2 -->|"~(id = actorId AND status = locked)"| n4["4: user = findUser(id)"]
    n4 --> n5{"5: Null"}
    n5 -->|"!user"| n6(["6: throw"])
    n5 -->|"~(!user)"| n7{"7: Null"}
    n7 -->|"user.status = status"| n8(["8: throw"])
    n7 -->|"~(user.status = status)"| n9["9: updateStatus(id, status)"]
    n9 --> n10{"10: Null"}
    n10 -->|"status = locked"| n11["11: deleteSessions(id)"]
    n10 -->|"~(status = locked)"| n12(["12: return id, status"])
    n11 --> n12
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {id, status, actorId} | {} |
| 2 | {} | {} |
| 3 | {} | {} |
| 4 | {user} | {id} |
| 5 | {} | {} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {} | {id, status} |
| 10 | {} | {} |
| 11 | {} | {id} |
| 12 | {} | {id, status} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `4→5`, `9→10`, `11→12` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (2, 3) | `id === actorId && status === "locked"` | {id, actorId, status} |
| (2, 4) | `~(id === actorId && status === "locked")` | {id, actorId, status} |
| (5, 6) | `!user` | {user} |
| (5, 7) | `~(!user)` | {user} |
| (7, 8) | `user.status === status` | {user, status} |
| (7, 9) | `~(user.status === status)` | {user, status} |
| (10, 11) | `status === "locked"` | {status} |
| (10, 12) | `~(status === "locked")` | {status} |

*Các biến:* hàm có **4 biến** – `id`, `status`, `actorId` (tham số, def tại đỉnh 1) và `user` (def tại đỉnh 4).

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | id | 1 | p-use cạnh (2, 3) | 1-2-3 |
| 2 | id | 1 | p-use cạnh (2, 4) | 1-2-4 |
| 3 | id | 1 | c-use đỉnh 4 | 1-2-4 |
| 4 | id | 1 | c-use đỉnh 9 | 1-2-4-5-7-9 |
| 5 | id | 1 | c-use đỉnh 11 | 1-2-4-5-7-9-10-11 |
| 6 | id | 1 | c-use đỉnh 12 | 1-2-4-5-7-9-10-11-12; 1-2-4-5-7-9-10-12 |
| 7 | status | 1 | p-use cạnh (2, 3) | 1-2-3 |
| 8 | status | 1 | p-use cạnh (2, 4) | 1-2-4 |
| 9 | status | 1 | p-use cạnh (7, 8) | 1-2-4-5-7-8 |
| 10 | status | 1 | p-use cạnh (7, 9) | 1-2-4-5-7-9 |
| 11 | status | 1 | c-use đỉnh 9 | 1-2-4-5-7-9 |
| 12 | status | 1 | p-use cạnh (10, 11) | 1-2-4-5-7-9-10-11 |
| 13 | status | 1 | p-use cạnh (10, 12) | 1-2-4-5-7-9-10-12 |
| 14 | status | 1 | c-use đỉnh 12 | 1-2-4-5-7-9-10-11-12; 1-2-4-5-7-9-10-12 |
| 15 | actorId | 1 | p-use cạnh (2, 3) | 1-2-3 |
| 16 | actorId | 1 | p-use cạnh (2, 4) | 1-2-4 |
| 17 | user | 4 | p-use cạnh (5, 6) | 4-5-6 |
| 18 | user | 4 | p-use cạnh (5, 7) | 4-5-7 |
| 19 | user | 4 | p-use cạnh (7, 8) | 4-5-7-8 |
| 20 | user | 4 | p-use cạnh (7, 9) | 4-5-7-9 |

Không biến nào bị gán lại sau khi gán lần đầu, nên mọi đường trong bảng đều là def-clear; không có bất thường dòng dữ liệu (biến nào cũng được gán trước khi dùng và được dùng sau khi gán).

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-4-5-7-9-10-11-12 (khóa thành công, xóa phiên)
- **P2** = 1-2-3 (khóa chính tài khoản đang sử dụng)
- **P3** = 1-2-4-5-6 (không tìm thấy tài khoản)
- **P4** = 1-2-4-5-7-8 (tài khoản đã ở trạng thái này)
- **P5** = 1-2-4-5-7-9-10-12 (mở khóa thành công)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `id` | {P1}: P1 chứa 1-2-4 (def tại 1 → c-use tại 4) | {P1}: P1 tới cả 4 c-use (đỉnh 4, 9, 11, 12) | {P1, P2}: cạnh (2, 4) ở P1, (2, 3) ở P2 | {P1, P2, P5}: c-use đỉnh 12 có 2 du-path, đường qua 10-12 chỉ có ở P5 |
| `status` | {P1} (1-2-4-5-7-9) | {P1}: P1 tới c-use đỉnh 9, 12 | {P1, P2, P4, P5}: (2, 4), (7, 9), (10, 11) ở P1; (2, 3) ở P2; (7, 8) ở P4; (10, 12) ở P5 | {P1, P2, P4, P5} |
| `actorId` | {P1} (1-2-4) | không áp dụng – không có c-use | {P1, P2}: (2, 4) ở P1, (2, 3) ở P2 | {P1, P2} |
| `user` | {P1} (4-5-7-9) | không áp dụng – `user.status` nằm trong điều kiện nên là p-use | {P1, P3, P4}: (5, 7), (7, 9) ở P1; (5, 6) ở P3; (7, 8) ở P4 | {P1, P3, P4} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `~(id = actorId ∧ status = locked)` ∧ `user` ∧ `user.status ≠ status` ∧ `status = locked` | `id` = `cb004` (đang `active`), `status` = `locked` |
| P2 | `id = actorId` ∧ `status = locked` | `id` = `cb001` (= `actorId`), `status` = `locked` |
| P3 | `~(id = actorId ∧ status = locked)` ∧ `!user` | `id` không có trong CSDL, `status` = `locked` |
| P4 | `~(id = actorId ∧ status = locked)` ∧ `user` ∧ `user.status = status` | `id` = `cb004` (đã `locked`), `status` = `locked` |
| P5 | `~(id = actorId ∧ status = locked)` ∧ `user` ∧ `user.status ≠ status` ∧ `status ≠ locked` | `id` = `cb005` (đang `locked`), `status` = `active` |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.7_01 | P1 | `id` = id `cb004` (đang `active`), `status` = "locked" | `{ id, status: "locked" }`; xóa phiên | Đúng như mong đợi | All-defs của cả 4 biến; All-c-uses của `id`, `status`; p-use (2, 4), (5, 7), (7, 9), (10, 11) |
| DF_UC1.7_02 | P2 | `id` = id `cb001` (= `actorId`), `status` = "locked" | Lỗi "Không thể khóa tài khoản đang sử dụng" | Đúng như mong đợi | All-p-uses của `id`, `status`, `actorId` (cạnh (2, 3)) |
| DF_UC1.7_03 | P3 | `id` = "00000000-…" (không có), `status` = "locked" | Lỗi "Không tìm thấy tài khoản" | Đúng như mong đợi | All-p-uses của `user` (cạnh (5, 6)) |
| DF_UC1.7_04 | P4 | `id` = id `cb004` (đã `locked`), `status` = "locked" | Lỗi "Tài khoản đã ở trạng thái này" | Đúng như mong đợi | All-p-uses của `user`, `status` (cạnh (7, 8)) |
| DF_UC1.7_05 | P5 | `id` = id `cb005` (đang `locked`), `status` = "active" | `{ id, status: "active" }`; không xóa phiên | Đúng như mong đợi | All-p-uses của `status` (cạnh (10, 12)); du-path thứ hai 1-…-10-12 của `id`, `status` |

*Kết luận dòng dữ liệu:* bộ 5 ca **{DF_UC1.7_01 … DF_UC1.7_05}** (trùng WB_UC1.7_01 … 05) đạt **All-du-paths** cho cả 4 biến `id`, `status`, `actorId`, `user`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

**Tổng hợp kiểm thử hộp trắng – Nguyễn Hồng Phúc (2351170611)**

| Use Case | Hàm | Số ca | C1 | C2 | C3 |
|---|---|---|---|---|---|
| 1.3 Đổi mật khẩu | `changePassword()` | 6 | 12/12 = 100% | 8/8 = 100% | 10/10 = 100% |
| 1.5 Thêm mới tài khoản người dùng | `createAccount()` | 6 | 13/13 = 100% | 6/6 = 100% | 8/8 = 100% |
| 1.7 Thay đổi trạng thái cho tài khoản người dùng | `setStatus()` | 6 | 11/11 = 100% | 8/8 = 100% | 10/10 = 100% |
| **Tổng** | | **18** | | | |
