
﻿**1. Quản lý người dùng, cơ cấu tổ chức (UC 1.1--.12)**

**1.3. Use Case: Đổi mật khẩu**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.3: ĐỔI MẬT KHẨU

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*

**a) Mục đích và phạm vi**

- *Mục đích:* cho người dùng tự thay mật khẩu của chính mình (ví dụ thay mật khẩu tạm thời nhận được ở UC 1.5, hoặc định kỳ đổi mật khẩu) để chỉ người dùng biết mật khẩu đang dùng. Hệ thống yêu cầu nhập lại mật khẩu hiện tại để người khác cầm máy đang đăng nhập không đổi được mật khẩu.
- *Người dùng:* Quản trị viên, Phòng TCCB, Phòng TCKT, Cán bộ nhân sự (đã đăng nhập).
- *Phạm vi:* chỉ đổi mật khẩu của **tài khoản đang đăng nhập**; không đặt lại mật khẩu cho tài khoản khác, không xử lý trường hợp quên mật khẩu *(giả định: thuộc chức năng khác)*. Không thay đổi Email, vai trò hay trạng thái tài khoản.
- *Cách dùng:* chọn "Đổi mật khẩu" → nhập biểu mẫu → nhấn "Lưu" → chọn "Đồng ý" trên hộp thoại xác nhận (hoặc "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu. *Ký tự đặc biệt* là ký tự không phải chữ cái `A–Z`, `a–z` và không phải chữ số `0–9` (ví dụ `@`, `#`, `!`, `$`).

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Mật khẩu hiện tại | Ô mật khẩu (ký tự bị che) | Có | Trùng mật khẩu đang lưu trong CSDL của chính tài khoản đang đăng nhập | – | Để trống được coi là không trùng | "Mật khẩu hiện tại không đúng" |
| X2 | Mật khẩu mới | Ô mật khẩu | Có | Chứa ít nhất 1 ký tự đặc biệt | `8 ≤ độ dài ≤ 20` ký tự; để trống được coi là độ dài 0 | Khác Mật khẩu hiện tại (X1) | Trống hoặc sai độ dài: "Mật khẩu mới phải dài 8–20 ký tự"; không có ký tự đặc biệt: "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt" *(giả định: tách thông báo chung của BR2, BR3 cũ thành hai thông báo để biết ràng buộc nào bị vi phạm; thông báo độ dài trùng với mã nguồn)*; trùng X1: "Mật khẩu mới không được trùng với mật khẩu hiện tại" |
| X3 | Xác nhận mật khẩu mới | Ô mật khẩu | Có | Trùng từng ký tự với Mật khẩu mới (X2), phân biệt chữ hoa / chữ thường *(giả định)* | – (độ dài theo X2) | Để trống được coi là không khớp | "Mật khẩu xác nhận không khớp" |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 ↔ CSDL | Khi nhấn "Lưu", X1 được kiểm tra **đầu tiên**: so với mật khẩu đang lưu của tài khoản đăng nhập. Sai thì báo lỗi, dừng kiểm tra. |
| RB2 | X2 | Kiểm tra lần lượt: độ dài 8–20 (để trống là độ dài 0) → có ký tự đặc biệt *(giả định: độ dài trước; hàm `changePassword` hiện chưa kiểm tra ký tự đặc biệt – xem BUG_UC1.3_01)*. |
| RB3 | X3 ↔ X2 | Sau X2, kiểm tra X3 trùng X2. |
| RB4 | X2 ↔ X1 | Kiểm tra **cuối cùng**: Mật khẩu mới phải khác Mật khẩu hiện tại. |
| RB5 | Thứ tự báo lỗi | Gặp lỗi đầu tiên thì dừng và chỉ báo lỗi đó; dữ liệu đã nhập được giữ lại *(giả định)*. |
| RB6 | Hộp thoại xác nhận | Chỉ hiện khi qua đủ RB1–RB4; chỉ cập nhật mật khẩu sau khi người dùng chọn "Đồng ý"; chọn "Hủy" thì không thay đổi. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| X1 đúng, X2 hợp lệ và khác X1, X3 trùng X2, người dùng đồng ý | Hộp thoại xác nhận, sau đó "Đổi mật khẩu thành công" | Mật khẩu của tài khoản thay bằng X2; thêm 1 dòng lịch sử thay đổi mật khẩu |
| X1 sai hoặc để trống | "Mật khẩu hiện tại không đúng"; không hiện hộp thoại | Không thay đổi |
| X2 trống hoặc sai độ dài | "Mật khẩu mới phải dài 8–20 ký tự" | Không thay đổi |
| X2 không có ký tự đặc biệt | "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt" | Không thay đổi |
| X3 không trùng X2 | "Mật khẩu xác nhận không khớp" | Không thay đổi |
| X2 trùng X1 | "Mật khẩu mới không được trùng với mật khẩu hiện tại" | Không thay đổi, không ghi lịch sử |
| Dữ liệu hợp lệ nhưng người dùng chọn "Hủy" trên hộp thoại | Đóng hộp thoại, quay lại màn hình trước đó | Không thay đổi |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.3: ĐỔI MẬT KHẨU

*Cách làm:* xét lần lượt từng biến X1–X3 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (khớp / không khớp CSDL, có / không có ký tự đặc biệt…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**.

**a) Xét biến X1 – Mật khẩu hiện tại**

*Ràng buộc:* bắt buộc; trùng mật khẩu đang lưu trong CSDL của tài khoản đăng nhập.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | Trùng mật khẩu đang lưu của tài khoản | Có | `Canbo@2026` | Đi tiếp kiểm tra X2 |
| X1-N1 | Có dữ liệu nhưng khác mật khẩu đang lưu | Không | `Canbo@2025` | "Mật khẩu hiện tại không đúng" |
| X1-N2 | Để trống | Không | *(trống)* | "Mật khẩu hiện tại không đúng" |

*Giá trị biên:* không có – X1 không có ràng buộc độ dài hay khoảng giá trị, chỉ so khớp với CSDL.

*Bảng quyết định của biến X1:*

- **C1:** Mật khẩu hiện tại có dữ liệu (không thuộc X1-N2). **C2:** Trùng mật khẩu đang lưu (X1-V1).
- **A1:** "Mật khẩu hiện tại không đúng". **A2:** Mật khẩu hiện tại hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A1 | A2 |
| Giá trị kiểm thử lấy từ | X1-N2 | X1-N1 | X1-V1 |
| Số giá trị | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* R1 = 2, R2 = 1, R3 = 1 → 4 = 2².

*Kết luận biến X1:* 3 vùng, 3 luật → **3 giá trị kiểm thử** (1 hợp lệ, 2 không hợp lệ).

**b) Xét biến X2 – Mật khẩu mới**

*Ràng buộc:* bắt buộc; `8 ≤ độ dài ≤ 20`; có ít nhất 1 ký tự đặc biệt; khác Mật khẩu hiện tại.

*Phân vùng tương đương:* gộp ràng buộc về loại ký tự với ràng buộc "khác Mật khẩu hiện tại" để các vùng **rời nhau** và phủ hết mọi giá trị:

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X2-V1 | Có dữ liệu, chứa ít nhất 1 ký tự đặc biệt, khác Mật khẩu hiện tại | Có | `Abc@1234567890` |
| X2-N1 | Có dữ liệu, không chứa ký tự đặc biệt nào (chỉ chữ cái, chữ số) | Không | `Abcd12345` |
| X2-N2 | Để trống | Không | *(trống)* |
| X2-N3 | Có ký tự đặc biệt nhưng trùng Mật khẩu hiện tại | Không | `Canbo@2026` |

→ Chốt: **4 vùng** (1 hợp lệ, 3 không hợp lệ).

*Giá trị biên* của độ dài (khoảng đóng `8..20`, bước 1 ký tự). Các chuỗi biên đều chứa `@` và khác `Canbo@2026` nên thuộc X2-V1 – chỉ độ dài thay đổi:

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 7 | 8 | 9 | `(8 + 20) / 2` = 14 | 19 | 20 | 21 |
| `Abc@123` | `Abc@1234` | `Abc@12345` | `Abc@1234567890` | `Abc@123456789012345` | `Abc@1234567890123456` | `Abc@12345678901234567` |

Độ dài 0 (để trống) là vùng X2-N2, không phải giá trị biên.

*Bảng quyết định của biến X2* (kết hợp vùng và biên; thứ tự điều kiện theo RB2, RB4):

- **C1:** Mật khẩu mới có dữ liệu (không thuộc X2-N2). **C2:** `8 ≤ độ dài ≤ 20`. **C3:** Có ký tự đặc biệt (không thuộc X2-N1). **C4:** Khác Mật khẩu hiện tại (không thuộc X2-N3).
- **A1:** "Mật khẩu mới phải dài 8–20 ký tự" (trống được coi là độ dài 0 nên cùng thông báo với sai độ dài). **A2:** "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt". **A3:** "Mật khẩu mới không được trùng với mật khẩu hiện tại". **A4:** Mật khẩu mới hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X2-N2 (trống) | min- = 7, max+ = 21 | X2-N1 (`Abcd12345`, 9 ký tự) | X2-N3 | min = 8, min+ = 9, nom = 14, max- = 19, max = 20 (đều thuộc X2-V1) |
| Số giá trị | 1 | 2 | 1 | 1 | 5 |

*Kiểm tra đầy đủ:* R1 = 8, R2 = 4, R3 = 2, R4 = 1, R5 = 1 → 16 = 2⁴.

*Kết luận biến X2:* 4 vùng, 5 luật → **10 giá trị kiểm thử** (5 không hợp lệ ở R1–R4, 5 hợp lệ ở R5).

**c) Xét biến X3 – Xác nhận mật khẩu mới**

*Ràng buộc:* bắt buộc; trùng từng ký tự với Mật khẩu mới, phân biệt chữ hoa / chữ thường. Các giá trị đại diện dưới đây ứng với Mật khẩu mới `Abc@1234567890`.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X3-V1 | Trùng hoàn toàn Mật khẩu mới | Có | `Abc@1234567890` | Đi tiếp kiểm tra RB4 |
| X3-N1 | Có dữ liệu, khác Mật khẩu mới kể cả khi bỏ qua chữ hoa / thường | Không | `Abc@1234567891` | "Mật khẩu xác nhận không khớp" |
| X3-N2 | Có dữ liệu, chỉ khác Mật khẩu mới về chữ hoa / chữ thường | Không | `abc@1234567890` | "Mật khẩu xác nhận không khớp" |
| X3-N3 | Để trống | Không | *(trống)* | "Mật khẩu xác nhận không khớp" |

*Giá trị biên:* không có – X3 không có ràng buộc độ dài riêng (độ dài đã được xét ở X2).

*Bảng quyết định của biến X3:*

- **C1:** Xác nhận có dữ liệu (không thuộc X3-N3). **C2:** Trùng Mật khẩu mới khi bỏ qua chữ hoa / thường (không thuộc X3-N1). **C3:** Trùng Mật khẩu mới từng ký tự, phân biệt hoa / thường (X3-V1).
- **A1:** "Mật khẩu xác nhận không khớp". **A2:** Xác nhận hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A1 | A1 | A2 |
| Giá trị kiểm thử lấy từ | X3-N3 | X3-N1 | X3-N2 | X3-V1 |
| Số giá trị | 1 | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → 8 = 2³.

*Kết luận biến X3:* 4 vùng, 4 luật → **4 giá trị kiểm thử** (1 hợp lệ, 3 không hợp lệ).

**d) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của từng biến ở mục a–c); thứ tự điều kiện là thứ tự kiểm tra ở RB1–RB6.

- **C1:** Mật khẩu hiện tại đúng (X1-R3). **C2:** Mật khẩu mới đúng quy tắc – có dữ liệu, dài 8–20, có ký tự đặc biệt (X2-R1…R3 không xảy ra). **C3:** Xác nhận trùng Mật khẩu mới (X3-R4). **C4:** Mật khẩu mới khác Mật khẩu hiện tại (X2-C4, không thuộc X2-N3). **C5:** Người dùng chọn "Đồng ý" trên hộp thoại xác nhận.
- **A1:** "Mật khẩu hiện tại không đúng". **A2:** Báo lỗi Mật khẩu mới (A1, A2 của X2). **A3:** "Mật khẩu xác nhận không khớp". **A4:** "Mật khẩu mới không được trùng với mật khẩu hiện tại". **A5:** Đóng hộp thoại, không đổi mật khẩu. **A6:** "Đổi mật khẩu thành công", ghi lịch sử.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T |
| C2 | – | F | T | T | T | T |
| C3 | – | – | F | T | T | T |
| C4 | – | – | – | F | T | T |
| C5 | – | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 |
| Giá trị kiểm thử (từ mục a–c) | X1-R1, R2 | X2-R1, R2 (min-, max+), R3 | X3-R1, R2, R3 | X2-R4 | dữ liệu hợp lệ | các giá trị hợp lệ của X1–X3 |
| Số ca kiểm thử | 2 | 4 | 3 | 1 | 1 | 5 |

*Kiểm tra đầy đủ:* 16 + 8 + 4 + 2 + 1 + 1 = 32 = 2⁵.

*Số ca của luật R6 (thành công):* theo quy tắc giá trị biên, mỗi lần chỉ cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: X1-V1 (`Canbo@2026`), X2 nom (14 ký tự `Abc@1234567890`), X3-V1.
- X2 chạy qua min, min+, max-, max: **4** ca (X3 nhập trùng X2 trong mỗi ca). X1, X3 không có biên.
- R6 = 1 + 4 = **5** ca; mọi giá trị hợp lệ của X1–X3 đều xuất hiện ít nhất một lần.

*Kết luận:* bảng quyết định có 6 luật, suy ra **2 + 4 + 3 + 1 + 1 + 5 = 16 ca kiểm thử** (11 ca không hợp lệ / hủy, 5 ca thành công). Tổng này khớp với số giá trị kiểm thử của các biến: 2 giá trị không hợp lệ của X1 + 5 của X2 + 3 của X3 + 1 ca hủy + 5 ca thành công = 16.

**e) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* đăng nhập bằng tài khoản `cb004` (hồ sơ `CB004`), mật khẩu đang lưu `Canbo@2026`; trước mỗi ca mật khẩu được khôi phục về `Canbo@2026`. "Dữ liệu chuẩn" = Mật khẩu hiện tại `Canbo@2026`, Mật khẩu mới `Abc@1234567890` (14 ký tự), Xác nhận `Abc@1234567890`. Mỗi ca không hợp lệ chỉ thay **một** biến so với dữ liệu chuẩn; khi thay Mật khẩu mới thì Xác nhận được nhập trùng giá trị mới để X3 vẫn hợp lệ.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.3_01** | Mật khẩu hiện tại sai | R1 – X1-N1 | 1. Chọn "Đổi mật khẩu".<br>2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Lưu". | Mật khẩu hiện tại: `Canbo@2025` | Báo "Mật khẩu hiện tại không đúng"; không hiện hộp thoại xác nhận; mật khẩu không đổi. |
| **TC_UC1.3_02** | Mật khẩu hiện tại để trống | R1 – X1-N2 | Như TC_UC1.3_01. | Mật khẩu hiện tại: *(trống)* | Như TC_UC1.3_01. |
| **TC_UC1.3_03** | Mật khẩu mới để trống | R2 – X2-R1 | Như TC_UC1.3_01. | Mật khẩu mới: *(trống)*, Xác nhận: *(trống)* | Báo "Mật khẩu mới phải dài 8–20 ký tự"; mật khẩu không đổi. |
| **TC_UC1.3_04** | Mật khẩu mới 7 ký tự (min-) | R2 – X2-R2 min- | Như TC_UC1.3_01. | Mật khẩu mới: `Abc@123`, Xác nhận: `Abc@123` | Báo "Mật khẩu mới phải dài 8–20 ký tự"; mật khẩu không đổi. |
| **TC_UC1.3_05** | Mật khẩu mới 21 ký tự (max+) | R2 – X2-R2 max+ | Như TC_UC1.3_01. | Mật khẩu mới: `Abc@12345678901234567`, Xác nhận: `Abc@12345678901234567` | Báo "Mật khẩu mới phải dài 8–20 ký tự"; mật khẩu không đổi. |
| **TC_UC1.3_06** | Mật khẩu mới không có ký tự đặc biệt | R2 – X2-R3 | Như TC_UC1.3_01. | Mật khẩu mới: `Abcd12345` (9 ký tự), Xác nhận: `Abcd12345` | Báo "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt"; mật khẩu không đổi. |
| **TC_UC1.3_07** | Xác nhận khác Mật khẩu mới | R3 – X3-R2 (N1) | Như TC_UC1.3_01. | Xác nhận: `Abc@1234567891` | Báo "Mật khẩu xác nhận không khớp"; quay lại biểu mẫu, mật khẩu không đổi. |
| **TC_UC1.3_08** | Xác nhận chỉ khác chữ hoa / thường | R3 – X3-R3 (N2) | Như TC_UC1.3_01. | Xác nhận: `abc@1234567890` | Như TC_UC1.3_07. |
| **TC_UC1.3_09** | Xác nhận để trống | R3 – X3-R1 (N3) | Như TC_UC1.3_01. | Xác nhận: *(trống)* | Như TC_UC1.3_07. |
| **TC_UC1.3_10** | Mật khẩu mới trùng Mật khẩu hiện tại | R4 – X2-R4 | Như TC_UC1.3_01. | Mật khẩu mới: `Canbo@2026`, Xác nhận: `Canbo@2026` | Báo "Mật khẩu mới không được trùng với mật khẩu hiện tại"; không ghi lịch sử, mật khẩu không đổi. |
| **TC_UC1.3_11** | Hủy trên hộp thoại xác nhận | R5 | 1–3. Như TC_UC1.3_01 với dữ liệu chuẩn.<br>4. Chọn "Hủy" trên hộp thoại.<br>5. Đăng xuất, đăng nhập lại bằng `cb004` / `Canbo@2026`. | Dữ liệu chuẩn | Đóng hộp thoại, quay lại màn hình trước đó; bước 5 đăng nhập thành công (mật khẩu không đổi), không có dòng lịch sử mới. |
| **TC_UC1.3_12** | Đổi thành công – giá trị danh nghĩa | R6 – nom | 1–3. Như TC_UC1.3_01.<br>4. Chọn "Đồng ý" trên hộp thoại.<br>5. Đăng xuất, đăng nhập lại bằng mật khẩu mới. | Dữ liệu chuẩn: Mật khẩu mới `Abc@1234567890` (14 ký tự) | Hiện hộp thoại xác nhận; sau khi đồng ý báo "Đổi mật khẩu thành công", ghi 1 dòng lịch sử; bước 5 đăng nhập được bằng mật khẩu mới. |
| **TC_UC1.3_13** | Mật khẩu mới 8 ký tự (min) | R6 – X2 min | Như TC_UC1.3_12. | Mật khẩu mới: `Abc@1234`, Xác nhận: `Abc@1234` | Như TC_UC1.3_12. |
| **TC_UC1.3_14** | Mật khẩu mới 9 ký tự (min+) | R6 – X2 min+ | Như TC_UC1.3_12. | Mật khẩu mới: `Abc@12345`, Xác nhận: `Abc@12345` | Như TC_UC1.3_12. |
| **TC_UC1.3_15** | Mật khẩu mới 19 ký tự (max-) | R6 – X2 max- | Như TC_UC1.3_12. | Mật khẩu mới: `Abc@123456789012345`, Xác nhận: `Abc@123456789012345` | Như TC_UC1.3_12. |
| **TC_UC1.3_16** | Mật khẩu mới 20 ký tự (max) | R6 – X2 max | Như TC_UC1.3_12. | Mật khẩu mới: `Abc@1234567890123456`, Xác nhận: `Abc@1234567890123456` | Như TC_UC1.3_12. |


**1.5. Use Case: Thêm mới tài khoản người dùng**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*

**a) Mục đích và phạm vi**

- *Mục đích:* cấp quyền truy cập hệ thống cho một cán bộ đã có hồ sơ nhân sự: tạo tài khoản gắn với đúng một hồ sơ, gán vai trò quyết định các chức năng được dùng, và gửi mật khẩu tạm thời qua email để người dùng tự đăng nhập rồi đổi mật khẩu (UC 1.3).
- *Người dùng:* Quản trị viên (đã đăng nhập).
- *Phạm vi:* mỗi lần tạo **một** tài khoản cho **một** hồ sơ nhân sự đã tồn tại; không tạo hồ sơ nhân sự mới, không cho Quản trị viên tự đặt mật khẩu (mật khẩu tạm thời do hệ thống sinh). Tài khoản mới ở trạng thái "Đang hoạt động" *(giả định)*, tên đăng nhập là mã hồ sơ viết thường (ví dụ `cb010`) *(giả định)*; Email được lưu ở dạng chữ thường. Khóa / mở khóa thuộc UC 1.7.
- *Cách dùng:* tại danh sách tài khoản nhấn "Thêm mới người dùng" → nhập biểu mẫu → nhấn "Lưu" (hoặc nhấn "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Email | Chuỗi ký tự | Có | Sau khi bỏ khoảng trắng đầu/cuối: đúng dạng `tên@tên-miền` – có đúng một `@`, phần tên trước `@` không rỗng, phần sau `@` có ít nhất một dấu `.` và đuôi tên miền gồm ít nhất 2 chữ cái | `độ dài ≤ 255` ký tự (giới hạn cột Email trong CSDL) | Duy nhất: chưa tài khoản nào dùng email này, so sánh **không phân biệt** chữ hoa / thường | Trống: "Vui lòng nhập Email"; sai định dạng: "Email không đúng định dạng"; quá dài: "Email không được vượt quá 255 ký tự" *(giả định nội dung)*; trùng: "Email đã tồn tại" |
| X2 | Hồ sơ nhân sự liên kết | Ô chọn có tìm kiếm theo mã hồ sơ (gõ mã hoặc chọn từ gợi ý) | Có | Mã của một hồ sơ đã có trong CSDL | – | Hồ sơ chưa liên kết với tài khoản nào (quan hệ 1–1) | Chưa chọn: "Vui lòng chọn hồ sơ nhân sự"; không tồn tại hoặc đã có tài khoản: "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" *(một thông báo chung như mã nguồn, thay cho hai thông báo riêng của BR5, BR6 cũ)* |
| X3 | Vai trò | Danh sách chọn | Có | Một trong 4 vai trò: Quản trị viên, Phòng TCCB, Phòng TCKT, Cán bộ nhân sự | – | – | Chưa chọn: "Vui lòng chọn vai trò"; mã vai trò không có trong hệ thống (chỉ xảy ra khi gọi API trực tiếp, danh sách chọn không có giá trị này): "Vai trò không hợp lệ" |
| – | Mật khẩu tạm thời | Hệ thống sinh | – | Người dùng không nhập; chỉ gửi tới Email đã nhập | – | – | – |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | Nút "Hủy" | Nhấn "Hủy" trước khi "Lưu" thì quay lại danh sách tài khoản, không kiểm tra, không lưu. |
| RB2 | X1, X2, X3 | Khi nhấn "Lưu", kiểm tra trước các trường **bắt buộc** theo thứ tự X1, X2, X3; sau đó kiểm tra định dạng, độ dài của X1. Gặp lỗi đầu tiên thì dừng, chỉ báo lỗi đó, giữ dữ liệu đã nhập *(giả định)*. |
| RB3 | X1 ↔ CSDL | Chỉ khi RB2 qua hết mới tra CSDL: Email (đã bỏ khoảng trắng, đổi về chữ thường) chưa được dùng – `Binh.TT@tlu.edu.vn` coi như trùng `binh.tt@tlu.edu.vn`. |
| RB4 | X2 ↔ CSDL | Sau RB3: hồ sơ tồn tại và chưa liên kết tài khoản (mỗi hồ sơ gắn tối đa một tài khoản). |
| RB5 | X3 ↔ CSDL | Sau RB4: mã vai trò có trong hệ thống. |
| RB6 | Lưu ↔ Gửi email | Tài khoản được lưu và liên kết hồ sơ trước, sau đó mới sinh mật khẩu tạm thời và gửi email; gửi email thất bại **không** hủy tài khoản đã lưu (E3). Việc gửi thư do dịch vụ gửi thư thực hiện sau khi hàm `createAccount` lưu xong *(giả định)*. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Mọi trường hợp lệ, Email chưa dùng, hồ sơ chưa có tài khoản, gửi email thành công | "Tạo tài khoản thành công"; tài khoản mới hiện trong danh sách | Thêm 1 tài khoản (Email lưu đủ độ dài, hồ sơ liên kết, vai trò, mật khẩu tạm thời); thêm 1 dòng lịch sử; hộp thư của Email nhận mật khẩu tạm thời |
| Như trên nhưng gửi email thất bại | "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau." | Tài khoản vẫn được lưu đầy đủ; không có email gửi đi |
| Bỏ trống X1 / chưa chọn X2 / chưa chọn X3 | Thông báo của trường bắt buộc đầu tiên bị thiếu (bảng b) | Không thay đổi |
| X1 sai định dạng hoặc quá 255 ký tự | "Email không đúng định dạng" / "Email không được vượt quá 255 ký tự" | Không thay đổi |
| X1 đã được tài khoản khác dùng | "Email đã tồn tại" | Không thay đổi |
| X2 không tồn tại hoặc đã có tài khoản | "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Không thay đổi |
| Nhấn "Hủy" | Quay lại danh sách tài khoản | Không thay đổi |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG

*Cách làm:* xét lần lượt từng biến X1–X3 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (đúng / sai định dạng, đã có / chưa có trong CSDL…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**.

**a) Xét biến X1 – Email**

*Ràng buộc:* bắt buộc; đúng dạng `tên@tên-miền`; `độ dài ≤ 255`; chưa được tài khoản nào dùng (không phân biệt hoa / thường).

*Phân vùng tương đương:* gộp ràng buộc về định dạng với ràng buộc "chưa có trong CSDL" để các vùng **rời nhau** và phủ hết mọi giá trị (xét sau khi bỏ khoảng trắng đầu/cuối):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X1-V1 | Đúng dạng `tên@tên-miền` (đuôi tên miền ≥ 2 chữ cái) và **chưa có** trong CSDL | Có | `long.dv@tlu.edu.vn` |
| X1-N1 | Có dữ liệu nhưng không có ký tự `@` | Không | `long.dvtlu.edu.vn` |
| X1-N2 | Có `@` nhưng sai cấu trúc: phần tên hoặc phần tên miền rỗng, tên miền thiếu dấu `.`, đuôi dưới 2 chữ cái, hoặc có hơn một `@` | Không | `long.dv@` |
| X1-N3 | Không có dữ liệu: để trống hoặc chỉ gồm khoảng trắng | Không | *(trống)* |
| X1-N4 | Đúng định dạng, **đã có** trong CSDL, viết giống hệt | Không | `binh.tt@tlu.edu.vn` (email của tài khoản `cb002`) |
| X1-N5 | Đúng định dạng, **đã có** trong CSDL, chỉ khác chữ hoa / thường | Không | `Binh.TT@tlu.edu.vn` |

→ Chốt: **6 vùng** (1 hợp lệ, 5 không hợp lệ).

*Giá trị biên* của độ dài (cận đóng một phía `≤ 255`, bước 1 ký tự). Phía dưới không có cận về số ký tự – chuỗi rỗng đã là X1-N3, chuỗi ngắn bị loại hay được nhận là do định dạng chứ không do độ dài – nên không có `min-`, `min`, `min+`; `nom` là một Email điển hình. Chuỗi biên ký hiệu `E(m)` = `long.dv` + 57 chữ `x` + `@` + 59 chữ `a` + `.` + 59 chữ `b` + `.` + m chữ `c` + `.tlu.edu.vn`, dài `64 + 1 + 59 + 1 + 59 + 1 + m + 11 = 196 + m` ký tự; mỗi nhãn tên miền ≤ 63 ký tự nên `E(m)` luôn đúng định dạng và chưa có trong CSDL (thuộc X1-V1), chỉ độ dài thay đổi.

| nom | max- | max | max+ |
| :---: | :---: | :---: | :---: |
| 18 (`long.dv@tlu.edu.vn`) | 254 (`E(58)`) | 255 (`E(59)`) | 256 (`E(60)`) |

*Bảng quyết định của biến X1* (kết hợp vùng và biên):

- **C1:** Email có dữ liệu (không thuộc X1-N3). **C2:** Đúng định dạng (không thuộc X1-N1, N2). **C3:** `độ dài ≤ 255`. **C4:** Chưa có trong CSDL (không thuộc X1-N4, N5).
- **A1:** "Vui lòng nhập Email". **A2:** "Email không đúng định dạng". **A3:** "Email không được vượt quá 255 ký tự". **A4:** "Email đã tồn tại". **A5:** Email hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 |
| Giá trị kiểm thử lấy từ | X1-N3 | X1-N1, X1-N2 | max+ = 256 | X1-N4, X1-N5 | nom = 18, max- = 254, max = 255 (đều thuộc X1-V1) |
| Số giá trị | 1 | 2 | 1 | 2 | 3 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X1:* 6 vùng, 5 luật → **9 giá trị kiểm thử** (6 không hợp lệ ở R1–R4, 3 hợp lệ ở R5).

**b) Xét biến X2 – Hồ sơ nhân sự liên kết**

*Ràng buộc:* bắt buộc chọn; hồ sơ đã có trong CSDL; chưa liên kết tài khoản nào.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X2-V1 | Hồ sơ có trong CSDL, chưa liên kết tài khoản | Có | `CB010 - Đỗ Văn Long` | Đi tiếp |
| X2-N1 | Chưa chọn hồ sơ | Không | *(chưa chọn)* | "Vui lòng chọn hồ sơ nhân sự" |
| X2-N2 | Mã hồ sơ không có trong CSDL | Không | `CB998` | "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" |
| X2-N3 | Hồ sơ có trong CSDL nhưng đã liên kết tài khoản | Không | `CB004 - Phạm Thị Dung` (đã có tài khoản `cb004`) | "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" |

*Giá trị biên:* không có – mã hồ sơ là mã định danh, không có thứ tự.

*Bảng quyết định của biến X2:*

- **C1:** Đã chọn hồ sơ (không thuộc X2-N1). **C2:** Hồ sơ có trong CSDL (không thuộc X2-N2). **C3:** Hồ sơ chưa liên kết tài khoản (X2-V1).
- **A1:** "Vui lòng chọn hồ sơ nhân sự". **A2:** "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác". **A3:** Hồ sơ hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X2-N1 | X2-N2 | X2-N3 | X2-V1 |
| Số giá trị | 1 | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X2:* 4 vùng, 4 luật → **4 giá trị kiểm thử** (1 hợp lệ, 3 không hợp lệ).

**c) Xét biến X3 – Vai trò**

*Ràng buộc:* bắt buộc chọn một trong 4 vai trò; mã vai trò phải có trong hệ thống.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X3-V1 | Đã chọn một trong 4 vai trò | Có | `Cán bộ nhân sự` | Đi tiếp |
| X3-N1 | Chưa chọn vai trò | Không | *(chưa chọn)* | "Vui lòng chọn vai trò" |
| X3-N2 | Mã vai trò không có trong hệ thống | Không | – (không tạo được từ giao diện) | "Vai trò không hợp lệ" |

Vùng X3-N2 không tạo được từ giao diện (danh sách chọn chỉ có 4 vai trò) nên không có ca hộp đen; vùng này được phủ ở kiểm thử đơn vị (UT_UC1.5_05, bổ sung từ hộp trắng).

*Giá trị biên:* không có (danh sách không có thứ tự).

*Bảng quyết định của biến X3:*

- **C1:** Đã chọn vai trò (không thuộc X3-N1). **C2:** Mã vai trò có trong hệ thống (không thuộc X3-N2).
- **A1:** "Vui lòng chọn vai trò". **A2:** "Vai trò không hợp lệ". **A3:** Vai trò hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X3-N1 | X3-N2 (không tạo được từ giao diện) | X3-V1 |
| Số giá trị | 1 | 0 | 1 |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2².

*Kết luận biến X3:* 3 vùng, 3 luật; 2 vùng tạo được từ giao diện → **2 giá trị kiểm thử** hộp đen (1 hợp lệ, 1 không hợp lệ).

**d) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của từng biến ở mục a–c); thứ tự điều kiện là thứ tự kiểm tra ở RB1–RB6. Điều kiện X3-C2 (mã vai trò có trong hệ thống) luôn Đúng khi thao tác trên giao diện nên không đưa vào bảng. Điều kiện C8 không phải dữ liệu nhập mà là kết quả của dịch vụ gửi thư (luồng ngoại lệ E3 của Use Case).

- **C1:** Quản trị viên nhấn "Lưu" (không nhấn "Hủy"). **C2:** Email có dữ liệu (X1-C1). **C3:** Đã chọn hồ sơ (X2-C1). **C4:** Đã chọn vai trò (X3-C1). **C5:** Email đúng định dạng và độ dài (X1-C2, C3). **C6:** Email chưa có trong CSDL (X1-C4). **C7:** Hồ sơ tồn tại và chưa liên kết tài khoản (X2-C2, C3). **C8:** Gửi email mật khẩu tạm thời thành công.
- **A1:** Quay lại danh sách, không lưu. **A2:** "Vui lòng nhập Email". **A3:** "Vui lòng chọn hồ sơ nhân sự". **A4:** "Vui lòng chọn vai trò". **A5:** Báo lỗi định dạng / độ dài Email (A2, A3 của X1). **A6:** "Email đã tồn tại". **A7:** "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác". **A8:** Lưu tài khoản, báo "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau.". **A9:** Lưu tài khoản, gửi email, báo "Tạo tài khoản thành công".

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T | T | T | T |
| C2 | – | F | T | T | T | T | T | T | T |
| C3 | – | – | F | T | T | T | T | T | T |
| C4 | – | – | – | F | T | T | T | T | T |
| C5 | – | – | – | – | F | T | T | T | T |
| C6 | – | – | – | – | – | F | T | T | T |
| C7 | – | – | – | – | – | – | F | T | T |
| C8 | – | – | – | – | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 | A7 | A8 | A9 |
| Giá trị kiểm thử (từ mục a–c) | dữ liệu chuẩn | X1-R1 | X2-R1 | X3-R1 | X1-R2 (N1, N2), X1-R3 | X1-R4 (N4, N5) | X2-R2, X2-R3 | dữ liệu chuẩn | các giá trị hợp lệ của X1–X3 |
| Số ca kiểm thử | 1 | 1 | 1 | 1 | 3 | 2 | 2 | 1 | 3 |

*Kiểm tra đầy đủ:* 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 256 = 2⁸.

*Số ca của luật R9 (thành công):* theo quy tắc giá trị biên, mỗi lần chỉ cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: X1 nom (`long.dv@tlu.edu.vn`, 18 ký tự), X2-V1 (`CB010`), X3-V1 (`Cán bộ nhân sự`).
- X1 chạy qua max-, max: **2** ca. X2, X3 không có biên.
- R9 = 1 + 2 = **3** ca; mọi giá trị hợp lệ của X1–X3 đều xuất hiện ít nhất một lần.

*Kết luận:* bảng quyết định có 9 luật, suy ra **1 + 1 + 1 + 1 + 3 + 2 + 2 + 1 + 3 = 15 ca kiểm thử** (11 ca không hợp lệ / hủy, 1 ca lưu nhưng không gửi được email, 3 ca thành công). Tổng này khớp với số giá trị kiểm thử của các biến: 6 giá trị không hợp lệ của X1 + 3 của X2 + 1 của X3 + 1 ca hủy + 1 ca gửi email thất bại + 3 ca thành công = 15.

**e) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* đăng nhập bằng tài khoản Quản trị viên. "Dữ liệu chuẩn" = Email `long.dv@tlu.edu.vn`, Hồ sơ `CB010 - Đỗ Văn Long`, Vai trò `Cán bộ nhân sự`. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với dữ liệu chuẩn. CSDL có sẵn (khôi phục trước mỗi ca): tài khoản `cb002` dùng email `binh.tt@tlu.edu.vn`; hồ sơ `CB004 - Phạm Thị Dung` đã có tài khoản `cb004`; hồ sơ `CB010` chưa có tài khoản; không có hồ sơ `CB998`. Dịch vụ gửi thư hoạt động bình thường, trừ ca TC_UC1.5_12. `E(m)` là chuỗi Email biên ở mục a.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.5_01** | Nhấn "Hủy" trên biểu mẫu | R1 | 1. Tại danh sách tài khoản, nhấn "Thêm mới người dùng".<br>2. Nhập dữ liệu chuẩn.<br>3. Nhấn "Hủy". | Dữ liệu chuẩn | Quay lại danh sách tài khoản; không có tài khoản `cb010`. |
| **TC_UC1.5_02** | Email để trống | R2 – X1-R1 | 1. Nhấn "Thêm mới người dùng".<br>2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Lưu". | Email: *(trống)* | Báo "Vui lòng nhập Email"; quay lại biểu mẫu, không tạo tài khoản. |
| **TC_UC1.5_03** | Chưa chọn hồ sơ nhân sự | R3 – X2-R1 | Như TC_UC1.5_02. | Hồ sơ: *(chưa chọn)* | Báo "Vui lòng chọn hồ sơ nhân sự"; không tạo tài khoản. |
| **TC_UC1.5_04** | Chưa chọn vai trò | R4 – X3-R1 | Như TC_UC1.5_02. | Vai trò: *(chưa chọn)* | Báo "Vui lòng chọn vai trò"; không tạo tài khoản. |
| **TC_UC1.5_05** | Email thiếu ký tự `@` | R5 – X1-R2 (N1) | Như TC_UC1.5_02. | Email: `long.dvtlu.edu.vn` | Báo "Email không đúng định dạng"; không tạo tài khoản. |
| **TC_UC1.5_06** | Email thiếu tên miền sau `@` | R5 – X1-R2 (N2) | Như TC_UC1.5_02. | Email: `long.dv@` | Báo "Email không đúng định dạng"; không tạo tài khoản. |
| **TC_UC1.5_07** | Email dài 256 ký tự (max+) | R5 – X1-R3 | Như TC_UC1.5_02. | Email: `E(60)` (256 ký tự) | Báo "Email không được vượt quá 255 ký tự"; không tạo tài khoản. |
| **TC_UC1.5_08** | Email trùng email đã có | R6 – X1-R4 (N4) | Như TC_UC1.5_02. | Email: `binh.tt@tlu.edu.vn` | Báo "Email đã tồn tại"; không tạo tài khoản, tài khoản `cb002` không đổi. |
| **TC_UC1.5_09** | Email trùng nhưng khác chữ hoa / thường | R6 – X1-R4 (N5) | Như TC_UC1.5_02. | Email: `Binh.TT@tlu.edu.vn` | Như TC_UC1.5_08. |
| **TC_UC1.5_10** | Hồ sơ nhân sự không tồn tại | R7 – X2-R2 (N2) | Như TC_UC1.5_02 (gõ mã hồ sơ vào ô tìm kiếm). | Hồ sơ: `CB998` | Báo "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"; không tạo tài khoản. |
| **TC_UC1.5_11** | Hồ sơ đã có tài khoản | R7 – X2-R3 (N3) | Như TC_UC1.5_02. | Hồ sơ: `CB004 - Phạm Thị Dung` | Như TC_UC1.5_10; hồ sơ `CB004` vẫn chỉ liên kết tài khoản `cb004`. |
| **TC_UC1.5_12** | Gửi email mật khẩu tạm thời thất bại | R8 | Tiền đề: tắt dịch vụ gửi thư trên môi trường kiểm thử.<br>1–3. Như TC_UC1.5_02 với dữ liệu chuẩn. | Dữ liệu chuẩn | Báo "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau."; tài khoản `cb010` vẫn được lưu và liên kết hồ sơ `CB010`; không có email gửi đi. |
| **TC_UC1.5_13** | Thêm thành công – giá trị danh nghĩa | R9 – nom | 1–3. Như TC_UC1.5_02 với dữ liệu chuẩn.<br>4. Kiểm tra hộp thư của Email. | Email: `long.dv@tlu.edu.vn` (18 ký tự), Hồ sơ `CB010`, Vai trò `Cán bộ nhân sự` | Báo "Tạo tài khoản thành công"; tài khoản `cb010` hiện trong danh sách, vai trò Cán bộ nhân sự, liên kết hồ sơ `CB010`; ghi lịch sử; hộp thư nhận email chứa mật khẩu tạm thời. |
| **TC_UC1.5_14** | Email dài 254 ký tự (max-) | R9 – X1 max- | Như TC_UC1.5_13. | Email: `E(58)` (254 ký tự), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu đủ 254 ký tự (không bị cắt). |
| **TC_UC1.5_15** | Email dài 255 ký tự (max) | R9 – X1 max | Như TC_UC1.5_13. | Email: `E(59)` (255 ký tự), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu đủ 255 ký tự (không bị cắt). |


**1.7. Use Case: Thay đổi trạng thái cho tài khoản người dùng**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.7: THAY ĐỔI TRẠNG THÁI CHO TÀI KHOẢN NGƯỜI DÙNG

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*

**a) Mục đích và phạm vi**

- *Mục đích:* cho phép Quản trị viên tạm ngừng quyền truy cập của một tài khoản (ví dụ cán bộ nghỉ việc, tài khoản có dấu hiệu bị lộ) mà không xóa tài khoản, và khôi phục lại khi cần; tài khoản "Bị khóa" không đăng nhập được (UC 1.1).
- *Người dùng:* Quản trị viên (đã đăng nhập).
- *Phạm vi:* mỗi lần đổi trạng thái của **một** tài khoản; tài khoản chỉ có hai trạng thái "Đang hoạt động" và "Bị khóa". Không thay đổi mật khẩu, vai trò hay hồ sơ liên kết của tài khoản.
- *Cách dùng:* tại danh sách tài khoản nhấn biểu tượng "Khóa" (dòng tài khoản "Đang hoạt động") hoặc "Mở khóa" (dòng tài khoản "Bị khóa") → chọn "Đồng ý" trên hộp thoại xác nhận (hoặc "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Tài khoản được chọn | Chọn dòng trên danh sách tài khoản | Có | Một tài khoản đã có trong CSDL | – | Không được **khóa** chính tài khoản đang đăng nhập (tài khoản đang sử dụng) | Khóa tài khoản đang sử dụng: "Không thể khóa tài khoản đang sử dụng"; tài khoản không có trong CSDL (chỉ xảy ra khi gọi API trực tiếp, danh sách chỉ hiện tài khoản đã có): "Không tìm thấy tài khoản" |
| X2 | Thao tác (theo trạng thái hiện tại) | Biểu tượng trên dòng tài khoản | Có | Trạng thái hiện tại ∈ {"Đang hoạt động", "Bị khóa"}; thao tác ∈ {"Khóa", "Mở khóa"} | – | "Khóa" chỉ áp dụng cho tài khoản "Đang hoạt động", "Mở khóa" chỉ áp dụng cho tài khoản "Bị khóa"; giao diện chỉ hiện biểu tượng hợp lệ | Thao tác không đúng trạng thái lúc lưu (ví dụ trang danh sách chưa tải lại sau khi tài khoản đã được đổi trạng thái ở nơi khác): "Tài khoản đã ở trạng thái này" *(giả định nội dung theo mã nguồn, thay cho "Tài khoản đã bị khóa" / "Tài khoản đang hoạt động" của BR1 cũ)* |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X2 ↔ giao diện | Mỗi dòng chỉ hiện đúng một thao tác theo trạng thái đang hiển thị: "Đang hoạt động" → "Khóa", "Bị khóa" → "Mở khóa". |
| RB2 | X1 × X2 | Khi nhấn "Khóa", kiểm tra **trước hết** tài khoản có phải tài khoản đang sử dụng không; nếu phải thì từ chối, **không** hiện hộp thoại. "Mở khóa" không gặp ràng buộc này vì tài khoản đang đăng nhập luôn "Đang hoạt động". |
| RB3 | Hộp thoại xác nhận | Mọi lần đổi trạng thái phải được xác nhận; chọn "Hủy" thì trạng thái giữ nguyên *(giả định)*. |
| RB4 | X1, X2 ↔ CSDL | Sau khi đồng ý, hệ thống tìm tài khoản trong CSDL (không thấy thì báo "Không tìm thấy tài khoản"), rồi đọc trạng thái **hiện tại trong CSDL**; nếu đã trùng trạng thái đích thì báo lỗi, không cập nhật. |
| RB5 | Trạng thái mới ↔ phiên đăng nhập | Khi chuyển sang "Bị khóa", mọi phiên đăng nhập của tài khoản bị kết thúc ngay; các lần đăng nhập sau bị từ chối (UC 1.1). |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| "Khóa" tài khoản "Đang hoạt động" (không phải tài khoản đang sử dụng), đồng ý | Thông báo cập nhật thành công; dòng hiển thị "Bị khóa" và biểu tượng "Mở khóa" | Trạng thái → "Bị khóa"; xóa mọi phiên đăng nhập của tài khoản; thêm 1 dòng lịch sử |
| "Mở khóa" tài khoản "Bị khóa", đồng ý | Thông báo cập nhật thành công; dòng hiển thị "Đang hoạt động" và biểu tượng "Khóa" | Trạng thái → "Đang hoạt động"; thêm 1 dòng lịch sử |
| "Khóa" tài khoản đang sử dụng | "Không thể khóa tài khoản đang sử dụng"; không hiện hộp thoại | Không thay đổi |
| Thao tác không đúng trạng thái hiện tại trong CSDL | "Tài khoản đã ở trạng thái này" | Không thay đổi |
| Chọn "Hủy" trên hộp thoại | Đóng hộp thoại, giữ nguyên danh sách | Không thay đổi |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.7: THAY ĐỔI TRẠNG THÁI CHO TÀI KHOẢN NGƯỜI DÙNG

*Cách làm:* xét lần lượt từng biến X1, X2 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu*; X2 có vòng đời trạng thái nên dùng **bảng / sơ đồ chuyển trạng thái** ngay trong mục của X2; (3) **giá trị biên**: UC này không có ràng buộc độ dài hay khoảng giá trị nên không có biên; (4) **bảng quyết định của biến**. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**.

**a) Xét biến X1 – Tài khoản được chọn**

*Ràng buộc:* tài khoản có trong CSDL; không được khóa chính tài khoản đang đăng nhập.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | Tài khoản có trong CSDL, khác tài khoản đang đăng nhập | Có | `CB004` | Đi tiếp (hiện hộp thoại xác nhận) |
| X1-N1 | Chính tài khoản đang đăng nhập (luôn "Đang hoạt động", dòng chỉ có thao tác "Khóa") | Không | `CB001` (Quản trị viên đang đăng nhập) | "Không thể khóa tài khoản đang sử dụng"; không hiện hộp thoại |
| X1-N2 | Tài khoản không có trong CSDL | Không | – (không tạo được từ giao diện) | "Không tìm thấy tài khoản" |

Vùng X1-N2 không tạo được từ giao diện (chỉ chọn được dòng có trên danh sách) nên không có ca hộp đen; vùng này được phủ ở kiểm thử đơn vị (UT_UC1.7_03, bổ sung từ hộp trắng).

*Giá trị biên:* không có – tài khoản là mã định danh, không có thứ tự.

*Bảng quyết định của biến X1* (thứ tự điều kiện theo RB2, RB4):

- **C1:** Không phải khóa chính tài khoản đang đăng nhập (không thuộc X1-N1). **C2:** Tài khoản có trong CSDL (không thuộc X1-N2).
- **A1:** "Không thể khóa tài khoản đang sử dụng". **A2:** "Không tìm thấy tài khoản". **A3:** Tài khoản hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X1-N1 | X1-N2 (không tạo được từ giao diện) | X1-V1 |
| Số giá trị | 1 | 0 | 1 |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2².

*Kết luận biến X1:* 3 vùng, 3 luật; 2 vùng tạo được từ giao diện → **2 giá trị kiểm thử** hộp đen (1 hợp lệ, 1 không hợp lệ).

**b) Xét biến X2 – Thao tác theo trạng thái hiện tại**

*Ràng buộc:* tài khoản có hai trạng thái; "Khóa" chỉ cho tài khoản "Đang hoạt động", "Mở khóa" chỉ cho tài khoản "Bị khóa". Đây là biến có **vòng đời trạng thái**.

*Sơ đồ chuyển trạng thái:* S1 = "Đang hoạt động", S2 = "Bị khóa"; sự kiện "Khóa" / "Mở khóa" kèm "Đồng ý" trên hộp thoại.

```mermaid
stateDiagram-v2
    [*] --> S1 : Tạo tài khoản (UC 1.5)
    S1 --> S2 : T1 Khóa, đồng ý / xóa phiên, ghi lịch sử
    S2 --> S1 : T2 Mở khóa, đồng ý / ghi lịch sử
```

*Bảng trạng thái* (2 trạng thái × 2 sự kiện = 4 ô; ô `–` là chuyển không hợp lệ):

| Trạng thái hiện tại \ Sự kiện | Khóa | Mở khóa |
| :--- | :---: | :---: |
| S1 Đang hoạt động | S2 (T1) | – (X2-N2) |
| S2 Bị khóa | – (X2-N1) | S1 (T2) |

*Phân vùng tương đương* (mỗi ô của bảng trạng thái là một vùng, 4 ô không chồng lên nhau):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X2-V1 | "Khóa" trên tài khoản "Đang hoạt động" (T1) | Có | `CB004` (Đang hoạt động) × Khóa | Trạng thái → "Bị khóa" |
| X2-V2 | "Mở khóa" trên tài khoản "Bị khóa" (T2) | Có | `CB005` (Bị khóa) × Mở khóa | Trạng thái → "Đang hoạt động" |
| X2-N1 | "Khóa" trên tài khoản đã "Bị khóa" | Không | `CB004` vừa bị khóa ở một tab khác × Khóa | "Tài khoản đã ở trạng thái này" |
| X2-N2 | "Mở khóa" trên tài khoản đang "Đang hoạt động" | Không | `CB005` vừa được mở khóa ở một tab khác × Mở khóa | "Tài khoản đã ở trạng thái này" |

Trên trang vừa tải, X2-N1 và X2-N2 không có biểu tượng để nhấn (RB1); hai vùng này chỉ gửi được từ một trang danh sách **chưa tải lại** sau khi tài khoản đã được đổi trạng thái ở nơi khác, nên ca kiểm thử dùng hai tab trình duyệt.

*Giá trị biên:* không có – trạng thái và thao tác là tập không có thứ tự.

*Bảng quyết định của biến X2:*

- **C1:** Trạng thái hiện tại trong CSDL là "Đang hoạt động". **C2:** Thao tác là "Khóa".
- **A1:** Chuyển T1 (→ "Bị khóa"). **A2:** "Tài khoản đã ở trạng thái này". **A3:** Chuyển T2 (→ "Đang hoạt động").

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | T | T | F | F |
| C2 | T | F | T | F |
| Hành động | A1 | A2 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X2-V1 | X2-N2 | X2-N1 | X2-V2 |
| Số giá trị | 1 | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* 1 + 1 + 1 + 1 = 4 = 2².

*Mức phủ:* 2 giá trị hợp lệ phủ **mọi trạng thái** và **mọi chuyển hợp lệ** (T1, T2); 2 giá trị không hợp lệ phủ **mọi ô `–`** của bảng trạng thái.

*Kết luận biến X2:* 4 vùng, 4 luật → **4 giá trị kiểm thử** (2 hợp lệ, 2 không hợp lệ).

**c) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (mục a, b); thứ tự điều kiện là thứ tự kiểm tra ở RB2–RB4. Điều kiện X1-C2 (tài khoản có trong CSDL) luôn Đúng khi thao tác trên giao diện nên không đưa vào bảng. C4 phân biệt hai chuyển hợp lệ vì hai chuyển cho đầu ra khác nhau.

- **C1:** Không phải khóa chính tài khoản đang sử dụng (X1-C1). **C2:** Quản trị viên chọn "Đồng ý" trên hộp thoại. **C3:** Thao tác đúng với trạng thái hiện tại trong CSDL (X2-R1 hoặc X2-R4). **C4:** Thao tác là "Khóa".
- **A1:** "Không thể khóa tài khoản đang sử dụng", không hiện hộp thoại. **A2:** Đóng hộp thoại, không thay đổi. **A3:** "Tài khoản đã ở trạng thái này". **A4:** Khóa thành công (T1): trạng thái "Bị khóa", xóa phiên, ghi lịch sử. **A5:** Mở khóa thành công (T2): trạng thái "Đang hoạt động", ghi lịch sử.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | T | F |
| Hành động | A1 | A2 | A3 | A4 | A5 |
| Giá trị kiểm thử (từ mục a, b) | X1-R1 (N1) | dữ liệu hợp lệ | X2-R2, X2-R3 (N2, N1) | X1-V1, X2-R1 (V1) | X2-R4 (V2) |
| Số ca kiểm thử | 1 | 1 | 2 | 1 | 1 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Số ca của R4, R5 (thành công):* UC không có biến có biên, nên mỗi chuyển hợp lệ chỉ cần 1 ca; hai ca này cùng phủ mọi giá trị hợp lệ của X1, X2.

*Kết luận:* bảng quyết định có 5 luật, suy ra **1 + 1 + 2 + 1 + 1 = 6 ca kiểm thử** (4 ca không hợp lệ / hủy, 2 ca thành công). Tổng này khớp với số giá trị kiểm thử của các biến: 1 giá trị không hợp lệ của X1 + 2 của X2 + 1 ca hủy + 2 ca thành công = 6.

**d) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* Quản trị viên đăng nhập bằng tài khoản `cb001` (hồ sơ `CB001`). CSDL có sẵn (khôi phục trước mỗi ca): `CB004` "Đang hoạt động" (mật khẩu `Canbo@2026`), `CB005` "Bị khóa" (mật khẩu `Khoa@2026`). "Tab A", "Tab B" là hai tab trình duyệt cùng mở danh sách tài khoản bằng tài khoản `CB001`.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.7_01** | Khóa chính tài khoản đang sử dụng | R1 – X1-N1 | 1. Vào danh sách tài khoản.<br>2. Nhấn "Khóa" trên dòng tài khoản như cột Dữ liệu. | Tài khoản: `CB001` (đang đăng nhập), thao tác Khóa | Báo "Không thể khóa tài khoản đang sử dụng"; không hiện hộp thoại; `CB001` vẫn "Đang hoạt động". |
| **TC_UC1.7_02** | Hủy trên hộp thoại xác nhận | R2 | 1. Nhấn "Khóa" trên dòng `CB004`.<br>2. Chọn "Hủy" trên hộp thoại. | Tài khoản: `CB004` (Đang hoạt động), thao tác Khóa | Đóng hộp thoại; `CB004` vẫn "Đang hoạt động", vẫn hiện biểu tượng "Khóa"; không thêm dòng lịch sử. |
| **TC_UC1.7_03** | Khóa tài khoản đã bị khóa (trang chưa tải lại) | R3 – X2-N1 | 1. Mở danh sách ở Tab A và Tab B.<br>2. Tab A: khóa `CB004`, đồng ý.<br>3. Tab B (chưa tải lại, `CB004` vẫn hiện "Khóa"): nhấn "Khóa" trên `CB004`, đồng ý. | Tài khoản: `CB004` (trong CSDL đã "Bị khóa"), thao tác Khóa | Bước 3 báo "Tài khoản đã ở trạng thái này"; `CB004` vẫn "Bị khóa"; lịch sử chỉ có 1 dòng của bước 2. |
| **TC_UC1.7_04** | Mở khóa tài khoản đang hoạt động (trang chưa tải lại) | R3 – X2-N2 | 1. Mở danh sách ở Tab A và Tab B.<br>2. Tab A: mở khóa `CB005`, đồng ý.<br>3. Tab B (chưa tải lại, `CB005` vẫn hiện "Mở khóa"): nhấn "Mở khóa" trên `CB005`, đồng ý. | Tài khoản: `CB005` (trong CSDL đã "Đang hoạt động"), thao tác Mở khóa | Bước 3 báo "Tài khoản đã ở trạng thái này"; `CB005` vẫn "Đang hoạt động"; lịch sử chỉ có 1 dòng của bước 2. |
| **TC_UC1.7_05** | Khóa tài khoản đang hoạt động | R4 – X1-V1, X2-V1 (T1) | 1. Nhấn "Khóa" trên dòng `CB004`.<br>2. Chọn "Đồng ý".<br>3. Trên trình duyệt khác, đăng nhập bằng `cb004` / `Canbo@2026`. | Tài khoản: `CB004` (Đang hoạt động), thao tác Khóa | Báo cập nhật thành công; `CB004` hiển thị "Bị khóa" và biểu tượng "Mở khóa"; phiên đăng nhập cũ của `CB004` bị kết thúc; ghi lịch sử; bước 3 bị từ chối với thông báo tài khoản đã bị khóa (UC 1.1). |
| **TC_UC1.7_06** | Mở khóa tài khoản bị khóa | R5 – X2-V2 (T2) | 1. Nhấn "Mở khóa" trên dòng `CB005`.<br>2. Chọn "Đồng ý".<br>3. Trên trình duyệt khác, đăng nhập bằng `cb005` / `Khoa@2026`. | Tài khoản: `CB005` (Bị khóa), thao tác Mở khóa | Báo cập nhật thành công; `CB005` hiển thị "Đang hoạt động" và biểu tượng "Khóa"; ghi lịch sử; bước 3 đăng nhập thành công. |


**1.8. Use Case: Tạo mới đơn vị tổ chức nhân sự**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.8: TẠO MỚI ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Phụ trách: Nguyễn Hải Ninh (2351170609)*

**a) Mục đích và phạm vi**

- *Mục đích:* bổ sung một đơn vị mới vào cây cơ cấu tổ chức (Trường → Khoa/Phòng/Ban → Bộ môn/Phòng thí nghiệm) khi có quyết định thành lập. Đơn vị mới là nơi gắn nhân sự, hợp đồng và chức vụ ở các phân hệ khác.
- *Người dùng:* Quản trị viên, Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần tạo **một** đơn vị, trực thuộc đơn vị cha được chọn trên cây tổ chức. Đơn vị mới luôn được lưu với trạng thái "Đang hoạt động".
- *Cách dùng:* chọn đơn vị cha trên cây → nhấn "Thêm mới đơn vị" → nhập biểu mẫu → nhấn "Lưu" → xác nhận (hoặc nhấn "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Đơn vị cha | Chọn trên cây tổ chức | Có | Một đơn vị đã có trên cây | – | Trạng thái "Đang hoạt động" (không "Giải thể", không "Sáp nhập"); không phải đơn vị nút | Đơn vị cha giải thể / sáp nhập: "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập."; đơn vị nút: "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." (nút "Thêm mới đơn vị" bị vô hiệu hóa) |
| X2 | Tên đơn vị | Chuỗi ký tự | Có | Chỉ gồm chữ cái (kể cả chữ tiếng Việt có dấu), chữ số và khoảng trắng *(giả định)*; khoảng trắng đầu/cuối bị bỏ | `1 ≤ độ dài ≤ 255` ký tự (sau khi bỏ khoảng trắng đầu/cuối) | – | Trống: "Tên đơn vị không được để trống"; ký tự khác: "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng" *(giả định)*; quá dài: "Tên đơn vị không được vượt quá 255 ký tự" |
| X3 | Mã đơn vị | Chuỗi ký tự | Có | Chỉ gồm chữ in hoa không dấu `A–Z`, chữ số `0–9` và dấu gạch ngang `-` *(giả định)* | `1 ≤ độ dài ≤ 50` ký tự | Duy nhất: chưa có đơn vị nào (kể cả đơn vị đã giải thể / sáp nhập) dùng mã này | Trống: "Mã đơn vị không được để trống"; ký tự khác: "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -" *(giả định)*; quá dài: "Mã đơn vị không được vượt quá 50 ký tự"; trùng: "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." |
| X4 | Loại đơn vị | Danh sách chọn | Có | Một trong 7 giá trị: Hội đồng, Ban, Khoa, Phòng, Bộ môn, Phòng thí nghiệm, Trung tâm | – | – | "Vui lòng chọn loại đơn vị" |
| X5 | Ngày thành lập | Ngày `dd/mm/yyyy` | Không | Ngày có thật trên lịch, đúng định dạng `dd/mm/yyyy` | `Ngày thành lập ≤ hôm nay` *(giả định)* | – | Sai định dạng / ngày không có thật: "Ngày thành lập không hợp lệ" *(giả định)*; sau hôm nay: "Ngày thành lập không được sau ngày hiện tại" *(giả định)* |
| X6 | Email | Chuỗi ký tự | Không | Đúng dạng `tên@tên-miền` (có đúng một `@`, sau `@` có ít nhất một dấu `.`) | – | – | "Email không hợp lệ" |
| X7 | Số điện thoại | Chuỗi ký tự | Không | Chỉ gồm chữ số `0–9` | – | – | "Số điện thoại chỉ được nhập số" |
| X8 | Đơn vị nút | Hộp chọn | Không | Có / Không (mặc định Không) | – | Nếu chọn Có thì về sau không thêm được đơn vị con dưới đơn vị này | – |
| – | Địa chỉ, Địa chỉ văn phòng, Website | Chuỗi ký tự | Không | Tự do, không ràng buộc | – | – | – |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 → toàn bộ biểu mẫu | Đơn vị cha được kiểm tra **ngay khi nhấn "Thêm mới đơn vị"**; đơn vị cha không hợp lệ thì biểu mẫu không mở, các trường còn lại không được kiểm tra. |
| RB2 | X2 → X7 | Khi nhấn "Lưu", hệ thống kiểm tra lần lượt X2, X3 (loại ký tự, độ dài), X4, X5, X6, X7 và báo lỗi ở **trường sai đầu tiên** *(giả định)*; dữ liệu đã nhập được giữ lại. |
| RB3 | X3 ↔ CSDL | Chỉ khi mọi trường hợp lệ, hệ thống mới tra CSDL để kiểm tra mã trùng. |
| RB4 | Xác nhận | Khi dữ liệu hợp lệ, hệ thống hỏi xác nhận; chọn "Hủy" thì quay về cây tổ chức, không lưu. |
| RB5 | Trạng thái | Đơn vị mới luôn có trạng thái "Đang hoạt động", người dùng không nhập. |
| RB6 | Xử lý phía máy chủ (hàm `createOrgUnit`) | Máy chủ kiểm tra lại theo cùng thứ tự RB1 → RB3: (1) nếu có đơn vị cha thì đơn vị cha phải tồn tại và "Đang hoạt động", nếu không báo "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" (thông báo của máy chủ; giao diện hiển thị thông báo X1 "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập."); (2) mã đã có trong CSDL → "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; thành công trả về bản ghi đơn vị mới. Máy chủ **không** kiểm tra đơn vị nút (X1-N3) và các ràng buộc X2–X7 – các ràng buộc này do biểu mẫu kiểm tra trước khi gửi. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Mọi trường hợp lệ, mã chưa tồn tại, người dùng xác nhận | "Thêm mới đơn vị thành công"; đơn vị mới hiện trên cây, dưới đơn vị cha | Thêm 1 bản ghi đơn vị (trạng thái "Đang hoạt động", lưu đủ độ dài Tên, Mã đã nhập); thêm 1 dòng lịch sử thay đổi |
| Đơn vị cha đã giải thể / sáp nhập | Thông báo về đơn vị cha giải thể / sáp nhập (X1); không mở biểu mẫu | Không thay đổi |
| Đơn vị cha là đơn vị nút | Nút "Thêm mới đơn vị" bị vô hiệu hóa, thông báo về đơn vị nút (X1) | Không thay đổi |
| Một trường X2–X7 sai | Thông báo lỗi của trường sai đầu tiên (bảng b), đánh dấu trường đó | Không thay đổi |
| Mã đã tồn tại | "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Không thay đổi |
| Dữ liệu hợp lệ nhưng người dùng nhấn "Hủy" ở hộp xác nhận | Quay lại cây cơ cấu tổ chức | Không thay đổi |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.8: TẠO MỚI ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Cách làm:* xét lần lượt từng biến X1–X8 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (loại ký tự, đã có / chưa có trong CSDL…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài / khoảng giá trị; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**. Ngày thực hiện kiểm thử (hôm nay) là `25/10/2026`.

**a) Xét biến X1 – Đơn vị cha**

*Ràng buộc:* đơn vị đã có trên cây; "Đang hoạt động"; không phải đơn vị nút.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | Đơn vị đang hoạt động, không phải đơn vị nút | Có | `Trường Đại học Thủy Lợi` | Mở biểu mẫu |
| X1-N1 | Đơn vị đã giải thể | Không | `Trung tâm Tin học` | Thông báo đơn vị cha giải thể / sáp nhập |
| X1-N2 | Đơn vị đã sáp nhập | Không | `Phòng Quản trị` | Thông báo đơn vị cha giải thể / sáp nhập |
| X1-N3 | Đơn vị nút | Không | `Phòng thí nghiệm Phần mềm` | Nút "Thêm mới đơn vị" bị vô hiệu hóa, thông báo đơn vị nút |

*Giá trị biên:* không có – đơn vị cha là tập không có thứ tự.

*Kết luận biến X1:* **4 vùng** (1 hợp lệ, 3 không hợp lệ), mỗi vùng 1 giá trị → **4 giá trị kiểm thử**.

**b) Xét biến X2 – Tên đơn vị**

*Ràng buộc:* bắt buộc; chỉ chữ cái, chữ số, khoảng trắng; `1 ≤ độ dài ≤ 255`.

*Phân vùng tương đương* (theo nội dung):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X2-V1 | Chỉ chữ cái, chữ số, khoảng trắng (có ít nhất một chữ cái hoặc chữ số) | Có | `Khoa Kinh tế` |
| X2-N1 | Có ký tự đặc biệt (`@ # $ % & * / …`) | Không | `Khoa Kinh tế @HN` |
| X2-N2 | Không có dữ liệu: để trống hoặc chỉ gồm khoảng trắng | Không | *(trống)* |

*Giá trị biên* của độ dài (khoảng đóng `1..255`, bước 1 ký tự), chỉ có nghĩa với dữ liệu thuộc X2-V1:

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 0 (trùng X2-N2) | 1 | 2 | 128 | 254 | 255 | 256 |

*Bảng quyết định của biến X2* (kết hợp vùng và biên):

- **C1:** Tên có dữ liệu (không thuộc X2-N2). **C2:** Tên chỉ gồm chữ cái, chữ số, khoảng trắng (X2-V1). **C3:** Độ dài ≤ 255.
- **A1:** Báo "Tên đơn vị không được để trống". **A2:** Báo "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng". **A3:** Báo "Tên đơn vị không được vượt quá 255 ký tự". **A4:** Tên hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X2-N2 (trống) | X2-N1 | max+ = 256 | min = 1, min+ = 2, nom = 128, max- = 254, max = 255 |
| Số giá trị | 1 | 1 | 1 | 5 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → 8 = 2³.

*Kết luận biến X2:* **3 vùng** (1 hợp lệ X2-V1; 2 không hợp lệ X2-N1, X2-N2); kết hợp với biên, bảng quyết định có 4 luật → **8 giá trị kiểm thử** (3 không hợp lệ ở R1–R3, 5 hợp lệ ở R4).

**c) Xét biến X3 – Mã đơn vị**

*Ràng buộc:* bắt buộc; chỉ chữ in hoa không dấu, chữ số, dấu `-`; `1 ≤ độ dài ≤ 50`; chưa tồn tại trong CSDL.

*Phân vùng tương đương:* gộp ràng buộc về loại ký tự với ràng buộc "chưa có trong CSDL" để các vùng rời nhau – mỗi mã thuộc đúng một vùng.

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X3-V1 | Chỉ chữ in hoa `A–Z`, chữ số, dấu `-` và **chưa có** trong CSDL | Có | `KT` |
| X3-N1 | Có chữ thường, chữ có dấu, khoảng trắng hoặc ký tự đặc biệt khác | Không | `kt 01` |
| X3-N2 | Để trống | Không | *(trống)* |
| X3-N3 | Chỉ chữ in hoa, chữ số, dấu `-` nhưng **đã có** trong CSDL | Không | `CNTT` (mã của Khoa CNTT) |

*Chốt:* biến X3 có **4 vùng** (1 hợp lệ X3-V1; 3 không hợp lệ X3-N1, X3-N2, X3-N3).

*Giá trị biên* của độ dài (khoảng đóng `1..50`): `min-` = 0 (trùng X3-N2), `min` = 1, `min+` = 2, `nom` = `(1 + 50) / 2` làm tròn xuống = 25, `max-` = 49, `max` = 50, `max+` = 51.

*Bảng quyết định của biến X3:*

- **C1:** Mã có dữ liệu. **C2:** Mã chỉ gồm chữ in hoa, chữ số, dấu `-`. **C3:** Độ dài ≤ 50. **C4:** Mã chưa có trong CSDL.
- **A1:** "Mã đơn vị không được để trống". **A2:** "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -". **A3:** "Mã đơn vị không được vượt quá 50 ký tự". **A4:** "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.". **A5:** Mã hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 |
| Giá trị kiểm thử lấy từ | X3-N2 | X3-N1 | max+ = 51 | X3-N3 | min = 1, min+ = 2, nom = 25, max- = 49, max = 50 (đều thuộc X3-V1) |
| Số giá trị | 1 | 1 | 1 | 1 | 5 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X3:* **4 vùng** (1 hợp lệ, 3 không hợp lệ); kết hợp với biên, bảng quyết định có 5 luật → **9 giá trị kiểm thử** (4 không hợp lệ, 5 hợp lệ).

**d) Xét biến X4 – Loại đơn vị**

*Ràng buộc:* bắt buộc chọn một trong 7 loại. *Phân vùng:* X4-V1 đã chọn một loại (đại diện `Khoa`; ca TC_UC1.8_28 dùng `Phòng thí nghiệm` để phủ thêm giá trị); X4-N1 chưa chọn. *Giá trị biên:* không có (danh sách không có thứ tự).

*Kết luận biến X4:* **2 vùng** (1 hợp lệ, 1 không hợp lệ) → **2 giá trị kiểm thử**.

**e) Xét biến X5 – Ngày thành lập**

*Ràng buộc:* không bắt buộc; nếu nhập thì đúng định dạng, là ngày có thật và `≤ hôm nay`.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X5-V1 | Để trống (trường không bắt buộc) | Có | *(trống)* |
| X5-V2 | Ngày có thật, đúng định dạng `dd/mm/yyyy` | Có | `01/09/2000` |
| X5-N1 | Sai định dạng hoặc ngày không có thật | Không | `31/02/2020` |

*Giá trị biên* (cận đóng một phía `≤ hôm nay`, bước 1 ngày; phía dưới không có cận nên không có `min-`, `min`, `min+`): `nom` = `01/09/2000`, `max-` = `24/10/2026`, `max` = `25/10/2026`, `max+` = `26/10/2026`.

*Bảng quyết định của biến X5:*

- **C1:** Có nhập ngày. **C2:** Đúng định dạng, ngày có thật. **C3:** Ngày ≤ hôm nay.
- **A1:** Ngày hợp lệ (bỏ trống). **A2:** "Ngày thành lập không hợp lệ". **A3:** "Ngày thành lập không được sau ngày hiện tại". **A4:** Ngày hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X5-V1 | X5-N1 | max+ = `26/10/2026` | nom = `01/09/2000`, max- = `24/10/2026`, max = `25/10/2026` |
| Số giá trị | 1 | 1 | 1 | 3 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X5:* **3 vùng** (2 hợp lệ X5-V1, X5-V2; 1 không hợp lệ X5-N1); kết hợp với biên, bảng quyết định có 4 luật → **6 giá trị kiểm thử** (2 không hợp lệ, 4 hợp lệ).

**f) Xét biến X6 – Email**

*Ràng buộc:* không bắt buộc; nếu nhập thì đúng dạng `tên@tên-miền`. *Phân vùng:* X6-V1 để trống; X6-V2 đúng định dạng (`kt@tlu.edu.vn`); X6-N1 sai định dạng – thiếu `@` (`luat.tlu.edu.vn`). *Giá trị biên:* không có (không có ràng buộc độ dài).

*Kết luận biến X6:* **3 vùng** (2 hợp lệ, 1 không hợp lệ) → **3 giá trị kiểm thử**.

**g) Xét biến X7 – Số điện thoại**

*Ràng buộc:* không bắt buộc; chỉ gồm chữ số. *Phân vùng:* X7-V1 để trống; X7-V2 chỉ chữ số (`0243852201`); X7-N1 có ký tự không phải chữ số (`0243-852202`). *Giá trị biên:* không có.

*Kết luận biến X7:* **3 vùng** (2 hợp lệ, 1 không hợp lệ) → **3 giá trị kiểm thử**.

**h) Xét biến X8 – Đơn vị nút**

*Ràng buộc:* Có / Không. *Phân vùng:* X8-V1 Không (mặc định); X8-V2 Có. Cả hai đều hợp lệ; kết quả khác nhau ở thuộc tính "đơn vị nút" của đơn vị được lưu. *Giá trị biên:* không có (kiểu Boolean).

*Kết luận biến X8:* **2 vùng** (2 hợp lệ, 0 không hợp lệ) → **2 giá trị kiểm thử**.

**i) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của bảng quyết định từng biến ở mục a–h); thứ tự điều kiện là thứ tự kiểm tra ở RB1–RB4.

- **C1:** Đơn vị cha không giải thể / sáp nhập (X1). **C2:** Đơn vị cha không phải đơn vị nút (X1). **C3:** Tên hợp lệ (X2-R4). **C4:** Mã đúng loại ký tự và độ dài (X3-R1…R3 không xảy ra). **C5:** Đã chọn loại (X4). **C6:** Ngày thành lập hợp lệ (X5-R1 hoặc R4). **C7:** Email hợp lệ (X6). **C8:** Số điện thoại hợp lệ (X7). **C9:** Mã chưa có trong CSDL (X3-C4). **C10:** Người dùng xác nhận lưu.
- **A1:** Thông báo đơn vị cha giải thể / sáp nhập, không mở biểu mẫu. **A2:** Vô hiệu hóa "Thêm mới đơn vị", thông báo đơn vị nút. **A3:** Báo lỗi Tên (A1–A3 của X2). **A4:** Báo lỗi Mã (A1–A3 của X3). **A5:** "Vui lòng chọn loại đơn vị". **A6:** Báo lỗi Ngày thành lập. **A7:** "Email không hợp lệ". **A8:** "Số điện thoại chỉ được nhập số". **A9:** "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.". **A10:** Quay lại cây tổ chức, không lưu. **A11:** Thêm đơn vị thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 | R11 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T | T | T | T | T | T |
| C2 | – | F | T | T | T | T | T | T | T | T | T |
| C3 | – | – | F | T | T | T | T | T | T | T | T |
| C4 | – | – | – | F | T | T | T | T | T | T | T |
| C5 | – | – | – | – | F | T | T | T | T | T | T |
| C6 | – | – | – | – | – | F | T | T | T | T | T |
| C7 | – | – | – | – | – | – | F | T | T | T | T |
| C8 | – | – | – | – | – | – | – | F | T | T | T |
| C9 | – | – | – | – | – | – | – | – | F | T | T |
| C10 | – | – | – | – | – | – | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 | A7 | A8 | A9 | A10 | A11 |
| Giá trị kiểm thử (từ mục a–h) | X1-N1, X1-N2 | X1-N3 | X2-R1, R2, R3 | X3-R1, R2, R3 | X4-N1 | X5-R2, R3 | X6-N1 | X7-N1 | X3-R4 | dữ liệu hợp lệ | các giá trị hợp lệ của X1–X8 |
| Số ca kiểm thử | 2 | 1 | 3 | 3 | 1 | 2 | 1 | 1 | 1 | 1 | 12 |

*Kiểm tra đầy đủ:* 512 + 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 1024 = 2¹⁰.

*Số ca của luật R11 (thành công):* theo quy tắc giá trị biên, mỗi lần chỉ cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: X1-V1, X2 nom (128 ký tự), X3 nom (25 ký tự), X4 `Khoa`, X5 nom, X6-V2, X7-V2, X8 Không.
- X2 chạy qua min, min+, max-, max: **4** ca. X3 chạy qua min, min+, max-, max: **4** ca. X5 chạy qua max-, max: **2** ca.
- 1 ca chỉ nhập trường bắt buộc: X5-V1, X6-V1, X7-V1 (để trống) và X8-V2 (tích "Đơn vị nút").
- R11 = 1 + 4 + 4 + 2 + 1 = **12** ca; mọi giá trị hợp lệ của X1–X8 đều xuất hiện ít nhất một lần.

*Kết luận:* bảng quyết định có 11 luật, suy ra **2 + 1 + 3 + 3 + 1 + 2 + 1 + 1 + 1 + 1 + 12 = 28 ca kiểm thử** (16 ca không hợp lệ / hủy, 12 ca thành công).

**j) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* "dữ liệu chuẩn" = Đơn vị cha `Trường Đại học Thủy Lợi`, Tên `Khoa Kinh tế`, Mã `KT`, Loại `Khoa`, Ngày thành lập `01/09/2000`, Email `kt@tlu.edu.vn`, SĐT `0243852201`, Đơn vị nút: Không. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với dữ liệu chuẩn. CSDL có sẵn: Khoa CNTT (mã `CNTT`), Trung tâm Tin học (Giải thể), Phòng Quản trị (Sáp nhập), Phòng thí nghiệm Phần mềm (đơn vị nút). Ký hiệu `B×n` là chuỗi gồm n chữ `B`, `M×n` là chuỗi gồm n chữ `M`.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.8_01** | Đơn vị cha đã giải thể | R1 – X1-N1 | 1. Vào "Cơ cấu tổ chức", chọn đơn vị cha.<br>2. Nhấn "Thêm mới đơn vị". | Đơn vị cha: `Trung tâm Tin học` (Giải thể) | Báo "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập."; không mở biểu mẫu. |
| **TC_UC1.8_02** | Đơn vị cha đã sáp nhập | R1 – X1-N2 | Như TC_UC1.8_01. | Đơn vị cha: `Phòng Quản trị` (Sáp nhập) | Như TC_UC1.8_01. |
| **TC_UC1.8_03** | Đơn vị cha là đơn vị nút | R2 – X1-N3 | 1. Chọn đơn vị cha trên cây.<br>2. Quan sát / nhấn "Thêm mới đơn vị". | Đơn vị cha: `Phòng thí nghiệm Phần mềm` (đơn vị nút) | Nút "Thêm mới đơn vị" bị vô hiệu hóa; báo "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." |
| **TC_UC1.8_04** | Tên để trống | R3 – X2-R1 | 1. Chọn đơn vị cha `Trường Đại học Thủy Lợi`, nhấn "Thêm mới đơn vị".<br>2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Lưu". | Tên: *(trống)* | Báo "Tên đơn vị không được để trống"; đánh dấu trường Tên; không tạo đơn vị. |
| **TC_UC1.8_05** | Tên có ký tự đặc biệt | R3 – X2-R2 | Như TC_UC1.8_04. | Tên: `Khoa Kinh tế @HN` | Báo "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng"; không tạo đơn vị. |
| **TC_UC1.8_06** | Tên dài 256 ký tự (max+) | R3 – X2-R3 | Như TC_UC1.8_04. | Tên: `B×256` | Báo "Tên đơn vị không được vượt quá 255 ký tự"; không tạo đơn vị. |
| **TC_UC1.8_07** | Mã để trống | R4 – X3-R1 | Như TC_UC1.8_04. | Mã: *(trống)* | Báo "Mã đơn vị không được để trống"; không tạo đơn vị. |
| **TC_UC1.8_08** | Mã có chữ thường, khoảng trắng | R4 – X3-R2 | Như TC_UC1.8_04. | Mã: `kt 01` | Báo "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -"; không tạo đơn vị. |
| **TC_UC1.8_09** | Mã dài 51 ký tự (max+) | R4 – X3-R3 | Như TC_UC1.8_04. | Mã: `M×51` | Báo "Mã đơn vị không được vượt quá 50 ký tự"; không tạo đơn vị. |
| **TC_UC1.8_10** | Chưa chọn loại đơn vị | R5 – X4-N1 | Như TC_UC1.8_04. | Loại: *(chưa chọn)* | Báo "Vui lòng chọn loại đơn vị"; không tạo đơn vị. |
| **TC_UC1.8_11** | Ngày thành lập không có thật | R6 – X5-R2 | Như TC_UC1.8_04. | Ngày thành lập: `31/02/2020` | Báo "Ngày thành lập không hợp lệ"; không tạo đơn vị. |
| **TC_UC1.8_12** | Ngày thành lập sau hôm nay (max+) | R6 – X5-R3 | Như TC_UC1.8_04. | Ngày thành lập: `26/10/2026` (hôm nay `25/10/2026`) | Báo "Ngày thành lập không được sau ngày hiện tại"; không tạo đơn vị. |
| **TC_UC1.8_13** | Email sai định dạng | R7 – X6-N1 | Như TC_UC1.8_04. | Email: `luat.tlu.edu.vn` | Báo "Email không hợp lệ"; không tạo đơn vị. |
| **TC_UC1.8_14** | Số điện thoại có ký tự không phải số | R8 – X7-N1 | Như TC_UC1.8_04. | SĐT: `0243-852202` | Báo "Số điện thoại chỉ được nhập số"; không tạo đơn vị. |
| **TC_UC1.8_15** | Mã đã tồn tại | R9 – X3-R4 | Như TC_UC1.8_04. | Mã: `CNTT` (Tên giữ `Khoa Kinh tế` của dữ liệu chuẩn) | Báo "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; quay lại biểu mẫu, không tạo đơn vị. |
| **TC_UC1.8_16** | Hủy ở hộp xác nhận | R10 | 1–3. Như TC_UC1.8_04 với dữ liệu chuẩn.<br>4. Chọn "Hủy" ở hộp xác nhận. | Dữ liệu chuẩn | Quay lại cây tổ chức; không có đơn vị `KT`. |
| **TC_UC1.8_17** | Tạo thành công – giá trị danh nghĩa | R11 – nom | 1–3. Như TC_UC1.8_04.<br>4. Xác nhận lưu. | Tên: `B×128`, Mã: `TT-DAO-TAO-QUOC-TE-HN-001` (25 ký tự), các trường khác như dữ liệu chuẩn | Báo "Thêm mới đơn vị thành công"; đơn vị "Đang hoạt động" hiện dưới `Trường Đại học Thủy Lợi`; Tên, Mã lưu đủ độ dài; ghi lịch sử thay đổi. |
| **TC_UC1.8_18** | Tên 1 ký tự (min) | R11 – X2 min | Như TC_UC1.8_17. | Tên: `Q`, Mã: `TT-DAO-TAO-QUOC-TE-HN-002` | Như TC_UC1.8_17. |
| **TC_UC1.8_19** | Tên 2 ký tự (min+) | R11 – X2 min+ | Như TC_UC1.8_17. | Tên: `QT`, Mã: `TT-DAO-TAO-QUOC-TE-HN-003` | Như TC_UC1.8_17. |
| **TC_UC1.8_20** | Tên 254 ký tự (max-) | R11 – X2 max- | Như TC_UC1.8_17. | Tên: `B×254`, Mã: `TT-DAO-TAO-QUOC-TE-HN-004` | Như TC_UC1.8_17. |
| **TC_UC1.8_21** | Tên 255 ký tự (max) | R11 – X2 max | Như TC_UC1.8_17. | Tên: `B×255`, Mã: `TT-DAO-TAO-QUOC-TE-HN-005` | Như TC_UC1.8_17. |
| **TC_UC1.8_22** | Mã 1 ký tự (min) | R11 – X3 min | Như TC_UC1.8_17. | Tên: `B×128`, Mã: `Q` | Như TC_UC1.8_17. |
| **TC_UC1.8_23** | Mã 2 ký tự (min+) | R11 – X3 min+ | Như TC_UC1.8_17. | Tên: `B×128`, Mã: `QT` | Như TC_UC1.8_17. |
| **TC_UC1.8_24** | Mã 49 ký tự (max-) | R11 – X3 max- | Như TC_UC1.8_17. | Tên: `B×128`, Mã: `M×49` | Như TC_UC1.8_17. |
| **TC_UC1.8_25** | Mã 50 ký tự (max) | R11 – X3 max | Như TC_UC1.8_17. | Tên: `B×128`, Mã: `M×50` | Như TC_UC1.8_17. |
| **TC_UC1.8_26** | Ngày thành lập hôm qua (max-) | R11 – X5 max- | Như TC_UC1.8_17. | Tên: `B×128`, Mã: `TT-DAO-TAO-QUOC-TE-HN-006`, Ngày thành lập: `24/10/2026` (Loại `Khoa` và các trường khác như dữ liệu chuẩn) | Như TC_UC1.8_17. |
| **TC_UC1.8_27** | Ngày thành lập hôm nay (max) | R11 – X5 max | Như TC_UC1.8_17. | Tên: `B×128`, Mã: `TT-DAO-TAO-QUOC-TE-HN-007`, Ngày thành lập: `25/10/2026` (Loại `Khoa` và các trường khác như dữ liệu chuẩn) | Như TC_UC1.8_17. |
| **TC_UC1.8_28** | Chỉ nhập trường bắt buộc, đánh dấu đơn vị nút | R11 – X5-V1, X6-V1, X7-V1, X8-V2 | 1. Chọn đơn vị cha `Khoa CNTT`, nhấn "Thêm mới đơn vị".<br>2. Nhập Tên, Mã, Loại; để trống các trường khác; tích "Đơn vị nút".<br>3. Lưu, xác nhận. | Tên: `Phòng thí nghiệm Mạng`, Mã: `PTN-MANG`, Loại: `Phòng thí nghiệm`, Đơn vị nút: Có | Lưu thành công; đơn vị hiện dưới `Khoa CNTT`, được đánh dấu đơn vị nút (về sau nút "Thêm mới đơn vị" của đơn vị này bị vô hiệu hóa). |


**1.10. Use Case: Giải thể đơn vị tổ chức nhân sự**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.10: GIẢI THỂ ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Phụ trách: Nguyễn Hải Ninh (2351170609)*

**a) Mục đích và phạm vi**

- *Mục đích:* thực hiện quyết định giải thể một đơn vị trong cây cơ cấu tổ chức: đơn vị ngừng hoạt động vĩnh viễn (trạng thái "Giải thể"); nhân sự của đơn vị bị chấm dứt hợp đồng và chuyển sang chờ xét bố trí lại; đơn vị con trực thuộc được giải thể theo hoặc chuyển sang đơn vị cha khác để cây tổ chức không còn nhánh "mồ côi".
- *Người dùng:* Quản trị viên, Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần giải thể **một** đơn vị đang hoạt động; phương án xử lý đơn vị con áp dụng chung cho **tất cả** đơn vị con trực thuộc. Không xóa bản ghi đơn vị, chỉ đổi trạng thái.
- *Cách dùng:* chọn đơn vị trên cây → chọn "Giải thể đơn vị" → hệ thống hiện biểu mẫu kèm cảnh báo danh sách đơn vị con (nếu có) → nhập thông tin quyết định, chọn phương án xử lý đơn vị con → nhấn "Lưu xác nhận" (hoặc nhấn "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Đơn vị cần giải thể | Chọn trên cây tổ chức | Có | Một đơn vị đã có trên cây | – | Trạng thái "Đang hoạt động" (không "Giải thể", không "Sáp nhập"); không còn nhân sự giữ chức vụ quản lý tại đơn vị (với Tùy chọn A tính cả các đơn vị con bị giải thể theo) | Không hoạt động: chức năng "Giải thể đơn vị" bị vô hiệu hóa, "Đơn vị này không còn hoạt động"; còn chức vụ quản lý: "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." |
| X2 | Ngày hiệu lực (ngày giải thể) | Ngày `dd/mm/yyyy` | Có | Đúng định dạng `dd/mm/yyyy` (chỉ chữ số và dấu `/`) | Ngày có thật trên lịch: `1 ≤ ngày ≤ số ngày của tháng` (tháng 02/2026: `1 ≤ ngày ≤ 28`) | – | Trống: "Ngày hiệu lực không được để trống"; sai định dạng hoặc ngày không có thật: "Ngày hiệu lực không hợp lệ" |
| X3 | Số quyết định | Chuỗi ký tự | Có | Chỉ gồm chữ cái (kể cả chữ có dấu như `Đ`), chữ số, dấu `/` và dấu `-` *(giả định)*; khoảng trắng đầu/cuối bị bỏ | `1 ≤ độ dài ≤ 50` ký tự (sau khi bỏ khoảng trắng đầu/cuối) | – | Trống: "Số quyết định không được để trống"; ký tự khác: "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" *(giả định)*; quá dài: "Số quyết định không được vượt quá 50 ký tự" |
| X4 | Ngày quyết định | Ngày `dd/mm/yyyy` | Có | Như X2 | Như X2 (tháng 01/2026: `1 ≤ ngày ≤ 31`) | – | Trống: "Ngày quyết định không được để trống"; sai định dạng hoặc ngày không có thật: "Ngày quyết định không hợp lệ" |
| X5 | File quyết định | Tải tệp lên | Có | Đã đính kèm một tệp quyết định | – | – | "Vui lòng đính kèm file quyết định" |
| X6 | Lý do | Danh sách chọn | Có | Một trong 3 giá trị: Giải thể, Tái cơ cấu, Khác | – | – | "Vui lòng chọn lý do giải thể" |
| X7 | Phương án xử lý đơn vị con | Nút chọn một trong hai | Chỉ khi đơn vị có đơn vị con đang hoạt động | Tùy chọn A: giải thể toàn bộ đơn vị con; Tùy chọn B: điều chuyển đơn vị con sang đơn vị cha mới. Mặc định Tùy chọn B *(giả định)* | – | Đơn vị không có đơn vị con: không hiện trường này | – |
| X8 | Đơn vị cha mới | Danh sách chọn | Chỉ khi chọn Tùy chọn B | Một đơn vị "Đang hoạt động", không phải đơn vị nút, không phải chính đơn vị cần giải thể hoặc đơn vị trực thuộc của nó; danh sách chỉ liệt kê các đơn vị thỏa điều kiện này *(giả định)* | – | – | Trống: "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."; đơn vị không thỏa điều kiện: không có trong danh sách chọn |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 → toàn bộ biểu mẫu | Trạng thái đơn vị được kiểm tra **ngay khi chọn đơn vị**; đơn vị đã "Giải thể" / "Sáp nhập" thì chức năng bị vô hiệu hóa, biểu mẫu không mở, các trường còn lại không được kiểm tra. |
| RB2 | Nút "Hủy" | Trước khi nhấn "Lưu xác nhận", người dùng nhấn "Hủy" thì quay về sơ đồ cơ cấu tổ chức, không kiểm tra trường nào, không thay đổi dữ liệu. |
| RB3 | X2 → X8 | Khi nhấn "Lưu xác nhận", hệ thống kiểm tra lần lượt X2, X3, X4, X5, X6 rồi đến phương án đơn vị con (X7, X8) và báo lỗi ở **trường sai đầu tiên** *(giả định)*; dữ liệu đã nhập được giữ lại. |
| RB4 | X7 ↔ X8 | Chọn Tùy chọn B thì bắt buộc chọn X8. Chọn Tùy chọn A thì hệ thống giải thể lần lượt từng đơn vị con trước (mỗi đơn vị con đi qua cùng xử lý giải thể), nên khi giải thể đơn vị cha thì đơn vị cha không còn đơn vị con đang hoạt động *(giả định)*. |
| RB5 | X1 (chức vụ quản lý) ↔ CSDL | Chỉ khi mọi trường hợp lệ, hệ thống mới tra CSDL xem đơn vị (và với Tùy chọn A, các đơn vị con) còn nhân sự giữ chức vụ quản lý không. |
| RB6 | X4 ↔ X2 | Đặc tả không quy định thứ tự giữa hai ngày; dữ liệu kiểm thử luôn giữ `Ngày quyết định ≤ Ngày hiệu lực` (Ngày quyết định lấy trong tháng 01/2026, Ngày hiệu lực trong tháng 02/2026) để không phụ thuộc giả định này. |
| RB7 | Xử lý phía máy chủ (hàm `dissolveOrgUnit`) | Máy chủ kiểm tra lại theo cùng thứ tự RB1 → RB3 → RB4: đơn vị không tồn tại → "Không tìm thấy đơn vị tổ chức" (chỉ xảy ra khi gọi trực tiếp API với mã đơn vị sai, giao diện không tạo ra được); đơn vị không "Đang hoạt động" → "Đơn vị này không còn hoạt động"; thiếu Số quyết định hoặc Ngày hiệu lực → "Vui lòng nhập số và ngày hiệu lực của quyết định"; còn đơn vị con đang hoạt động mà không có đơn vị cha mới → "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc"; thành công trả về "Giải thể đơn vị thành công". Hàm `dissolveOrgUnit` chỉ chuyển đơn vị con và đổi trạng thái đơn vị; các cập nhật nhân sự ở bảng d (hợp đồng → "Hết hiệu lực", trạng thái hợp đồng → "Chưa hợp đồng", trạng thái làm việc → "Đang chờ xét", xóa liên kết đơn vị công tác) và kiểm tra chức vụ quản lý (RB5) do hàm khác của phân hệ Hồ sơ nhân sự đảm nhận trong cùng lần lưu (RB8), nằm ngoài đơn vị kiểm thử `dissolveOrgUnit` *(giả định)*. |
| RB8 | Đơn vị ↔ nhân sự, hợp đồng, đơn vị con | Khi giải thể thành công, đơn vị, đơn vị con, hợp đồng và hồ sơ nhân sự được cập nhật trong cùng một lần lưu; lỗi giữa chừng thì không thay đổi gì *(giả định)*. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Mọi trường hợp lệ, không còn chức vụ quản lý, nhấn "Lưu xác nhận" | "Giải thể thành công"; đơn vị hiển thị trạng thái "Giải thể" trên cây | Trạng thái đơn vị → "Giải thể"; đơn vị con: Tùy chọn A → "Giải thể", Tùy chọn B → chuyển sang dưới đơn vị cha mới; với nhân sự của đơn vị: hợp đồng đang hiệu lực → "Hết hiệu lực", trạng thái hợp đồng → "Chưa hợp đồng", trạng thái làm việc → "Đang chờ xét", xóa liên kết đơn vị công tác; thêm 1 dòng lịch sử lưu Số QĐ, Ngày QĐ, Ngày hiệu lực |
| Đơn vị đã "Giải thể" / "Sáp nhập" | Chức năng "Giải thể đơn vị" bị vô hiệu hóa, "Đơn vị này không còn hoạt động" | Không thay đổi |
| Nhấn "Hủy" | Quay lại sơ đồ cơ cấu tổ chức | Không thay đổi |
| Một trường X2–X6 sai | Chặn lưu, thông báo lỗi của trường sai đầu tiên (bảng b), đánh dấu trường đó | Không thay đổi |
| Tùy chọn B, chưa chọn đơn vị cha mới | "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể." | Không thay đổi |
| Tìm đơn vị không thỏa điều kiện X8 trong danh sách Đơn vị cha mới | Đơn vị đó không có trong danh sách, không chọn được | Không thay đổi |
| Còn nhân sự giữ chức vụ quản lý | "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." | Không thay đổi |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.10: GIẢI THỂ ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Cách làm:* xét lần lượt từng biến X1–X8 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (trạng thái, đã có / chưa có trong CSDL, loại ký tự, để trống…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài / khoảng giá trị; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**. Biên ngày được xét trong một tháng cố định: Ngày hiệu lực trong tháng `02/2026` (năm không nhuận, 28 ngày), Ngày quyết định trong tháng `01/2026` (31 ngày).

**a) Xét biến X1 – Đơn vị cần giải thể**

*Ràng buộc:* đơn vị đã có trên cây; "Đang hoạt động"; không còn nhân sự giữ chức vụ quản lý.

*Phân vùng tương đương:* gộp ràng buộc về trạng thái với ràng buộc "không còn nhân sự giữ chức vụ quản lý trong CSDL" để các vùng rời nhau – mỗi đơn vị thuộc đúng một vùng. (Đơn vị có hay không có đơn vị con được xét ở X7.)

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | Đơn vị "Đang hoạt động" và không còn nhân sự giữ chức vụ quản lý | Có | `Bộ môn Tin học ứng dụng` | Mở biểu mẫu, cho phép giải thể |
| X1-N1 | Đơn vị đã giải thể | Không | `Trung tâm Tin học` | Chức năng bị vô hiệu hóa, "Đơn vị này không còn hoạt động" |
| X1-N2 | Đơn vị đã sáp nhập | Không | `Phòng Quản trị` | Như X1-N1 |
| X1-N3 | Đơn vị "Đang hoạt động" nhưng còn nhân sự giữ chức vụ quản lý | Không | `Khoa Lý luận chính trị` (có "Trưởng khoa") | "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." |

*Giá trị biên:* không có – đơn vị là tập không có thứ tự.

*Bảng quyết định của biến X1:*

*Chốt:* biến X1 có **4 vùng** (1 hợp lệ X1-V1; 3 không hợp lệ X1-N1, X1-N2, X1-N3).

- **C1:** Đơn vị "Đang hoạt động" (không thuộc X1-N1, X1-N2). **C2:** Không còn nhân sự giữ chức vụ quản lý (không thuộc X1-N3).
- **A1:** Vô hiệu hóa chức năng, báo "Đơn vị này không còn hoạt động". **A2:** Báo yêu cầu bãi nhiệm chức vụ quản lý. **A3:** Đơn vị hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X1-N1, X1-N2 | X1-N3 | X1-V1 (`Bộ môn Tin học ứng dụng`) |
| Số giá trị | 2 | 1 | 1 |

*Kiểm tra đầy đủ:* R1 = 2, R2 = 1, R3 = 1 → 4 = 2².

*Kết luận biến X1:* **4 vùng** (1 hợp lệ, 3 không hợp lệ); bảng quyết định có 3 luật → **4 giá trị kiểm thử** (3 không hợp lệ, 1 hợp lệ).

**b) Xét biến X2 – Ngày hiệu lực**

*Ràng buộc:* bắt buộc; đúng định dạng `dd/mm/yyyy`; ngày có thật `1 ≤ ngày ≤ số ngày của tháng`.

*Phân vùng tương đương* (theo nội dung):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X2-V1 | Đúng định dạng `dd/mm/yyyy` (chỉ chữ số và dấu `/`) | Có | `14/02/2026` |
| X2-N1 | Để trống | Không | *(trống)* |
| X2-N2 | Sai định dạng (dùng dấu khác `/`, có chữ cái…) | Không | `14-02-2026` |

*Giá trị biên* của phần ngày (khoảng đóng `1..28` trong tháng 02/2026, bước 1 ngày; `nom` = `(1 + 28) / 2 = 14,5`, làm tròn xuống 14), chỉ có nghĩa với dữ liệu thuộc X2-V1:

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `00/02/2026` | `01/02/2026` | `02/02/2026` | `14/02/2026` | `27/02/2026` | `28/02/2026` | `29/02/2026` |

*Bảng quyết định của biến X2:*

- **C1:** Có nhập ngày. **C2:** Đúng định dạng `dd/mm/yyyy`. **C3:** Ngày có thật (`1 ≤ ngày ≤ 28`).
- **A1:** "Ngày hiệu lực không được để trống". **A2:** "Ngày hiệu lực không hợp lệ". **A3:** Ngày hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X2-N1 | X2-N2 | min- = `00/02/2026`, max+ = `29/02/2026` | min, min+, nom, max-, max |
| Số giá trị | 1 | 1 | 2 | 5 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → 8 = 2³.

*Kết luận biến X2:* **3 vùng** (1 hợp lệ X2-V1; 2 không hợp lệ X2-N1, X2-N2); kết hợp với biên, bảng quyết định có 4 luật → **9 giá trị kiểm thử** (4 không hợp lệ, 5 hợp lệ).

**c) Xét biến X3 – Số quyết định**

*Ràng buộc:* bắt buộc; chỉ chữ cái, chữ số, dấu `/`, dấu `-` *(giả định)*; `1 ≤ độ dài ≤ 50` sau khi bỏ khoảng trắng đầu/cuối.

*Phân vùng tương đương* (theo nội dung):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X3-V1 | Chỉ chữ cái, chữ số, `/`, `-` | Có | `1250/QĐ-ĐHTL-TCCB-GT-2026` |
| X3-N1 | Có ký tự khác (`# @ $ %`, khoảng trắng ở giữa…) | Không | `1250/QĐ-ĐHTL#2026` |
| X3-N2 | Không có dữ liệu: để trống hoặc chỉ gồm khoảng trắng | Không | *(trống)* |

*Giá trị biên* của độ dài (khoảng đóng `1..50`, bước 1 ký tự; `nom` = `(1 + 50) / 2 = 25,5`, làm tròn xuống 25), chỉ có nghĩa với dữ liệu thuộc X3-V1. Ký hiệu `X×n` là chuỗi gồm n chữ `X`:

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 0 (trùng X3-N2) | 1: `7` | 2: `75` | 25: `1250/QĐ-ĐHTL-TCCB-GT-2026` | 49: nom + `X×24` | 50: nom + `X×25` | 51: nom + `X×26` |

*Bảng quyết định của biến X3:*

- **C1:** Có dữ liệu (không thuộc X3-N2). **C2:** Chỉ gồm chữ cái, chữ số, `/`, `-` (X3-V1). **C3:** Độ dài ≤ 50.
- **A1:** "Số quyết định không được để trống". **A2:** "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". **A3:** "Số quyết định không được vượt quá 50 ký tự". **A4:** Số quyết định hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X3-N2 (trống) | X3-N1 | max+ = 51 | min = 1, min+ = 2, nom = 25, max- = 49, max = 50 |
| Số giá trị | 1 | 1 | 1 | 5 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X3:* **3 vùng** (1 hợp lệ X3-V1; 2 không hợp lệ X3-N1, X3-N2); kết hợp với biên, bảng quyết định có 4 luật → **8 giá trị kiểm thử** (3 không hợp lệ, 5 hợp lệ).

**d) Xét biến X4 – Ngày quyết định**

*Ràng buộc:* như X2; giá trị kiểm thử lấy trong tháng 01/2026 (31 ngày) để luôn ≤ Ngày hiệu lực (RB6).

*Phân vùng tương đương:* X4-V1 đúng định dạng (`16/01/2026`); X4-N1 để trống; X4-N2 sai định dạng (`16-01-2026`).

*Giá trị biên* của phần ngày (khoảng đóng `1..31`; `nom` = `(1 + 31) / 2` = 16):

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `00/01/2026` | `01/01/2026` | `02/01/2026` | `16/01/2026` | `30/01/2026` | `31/01/2026` | `32/01/2026` |

*Bảng quyết định của biến X4:* giống X2 – **C1** có nhập, **C2** đúng định dạng, **C3** ngày có thật (`1 ≤ ngày ≤ 31`); **A1** "Ngày quyết định không được để trống", **A2** "Ngày quyết định không hợp lệ", **A3** hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X4-N1 | X4-N2 | min- = `00/01/2026`, max+ = `32/01/2026` | min, min+, nom, max-, max |
| Số giá trị | 1 | 1 | 2 | 5 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X4:* **3 vùng** (1 hợp lệ X4-V1; 2 không hợp lệ X4-N1, X4-N2); kết hợp với biên, bảng quyết định có 4 luật → **9 giá trị kiểm thử** (4 không hợp lệ, 5 hợp lệ).

**e) Xét biến X5 – File quyết định**

*Ràng buộc:* bắt buộc đính kèm. *Phân vùng:* X5-V1 đã đính kèm (`QD_1250_GiaiThe.pdf`); X5-N1 chưa đính kèm. *Giá trị biên:* không có.

*Kết luận biến X5:* **2 vùng** (1 hợp lệ, 1 không hợp lệ) → **2 giá trị kiểm thử**.

**f) Xét biến X6 – Lý do**

*Ràng buộc:* bắt buộc chọn một trong 3 giá trị. *Phân vùng:* X6-V1 đã chọn (đại diện `Giải thể`; các ca hợp lệ khác dùng `Tái cơ cấu`, `Khác` để phủ thêm giá trị); X6-N1 chưa chọn. *Giá trị biên:* không có (danh sách không có thứ tự).

*Kết luận biến X6:* **2 vùng** (1 hợp lệ, 1 không hợp lệ) → **2 giá trị kiểm thử**.

**g) Xét biến X7 – Phương án xử lý đơn vị con**

*Ràng buộc:* chỉ có khi đơn vị có đơn vị con đang hoạt động; chọn Tùy chọn A hoặc B (mặc định B).

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi khi giải thể thành công |
| :--- | :--- | :---: | :--- | :--- |
| X7-V1 | Đơn vị không có đơn vị con (trường không hiện) | Có | `Bộ môn Tin học ứng dụng` | Chỉ đơn vị bị giải thể |
| X7-V2 | Có đơn vị con, chọn Tùy chọn A | Có | `Khoa Môi trường` (2 bộ môn trực thuộc), `Tùy chọn A` | Đơn vị và 2 bộ môn đều "Giải thể" |
| X7-V3 | Có đơn vị con, chọn Tùy chọn B (kèm X8 hợp lệ) | Có | `Khoa Môi trường`, `Tùy chọn B` | 2 bộ môn chuyển sang dưới đơn vị cha mới |

Không có vùng không hợp lệ: trường luôn có giá trị mặc định; trường hợp "Tùy chọn B mà không chọn đơn vị cha mới" thuộc biến X8. *Giá trị biên:* không có.

*Kết luận biến X7:* **3 vùng** (3 hợp lệ, 0 không hợp lệ) → **3 giá trị kiểm thử**.

**h) Xét biến X8 – Đơn vị cha mới**

*Ràng buộc:* bắt buộc khi chọn Tùy chọn B; đơn vị đang hoạt động, không phải đơn vị nút, không phải chính đơn vị hoặc đơn vị trực thuộc; danh sách chỉ liệt kê đơn vị thỏa điều kiện.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X8-V1 | Đơn vị đang hoạt động, không phải đơn vị nút, nằm ngoài cây con của đơn vị cần giải thể | Có | `Khoa Kỹ thuật tài nguyên nước` |
| X8-N1 | Để trống | Không | *(trống)* |
| X8-N2 | Đơn vị đã giải thể / sáp nhập | Không | `Trung tâm Tin học` |
| X8-N3 | Đơn vị nút | Không | `Phòng thí nghiệm Phần mềm` |
| X8-N4 | Chính đơn vị cần giải thể hoặc đơn vị trực thuộc của nó | Không | `Khoa Môi trường` (khi giải thể `Khoa Môi trường`) |

*Giá trị biên:* không có (danh sách không có thứ tự).

*Bảng quyết định của biến X8* (chỉ xét khi X7 = Tùy chọn B):

- **C1:** Có chọn đơn vị cha mới. **C2:** Đơn vị định chọn thỏa điều kiện (đang hoạt động, không nút, ngoài cây con).
- **A1:** "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể.". **A2:** Đơn vị không có trong danh sách, không chọn được. **A3:** Đơn vị cha mới hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X8-N1 | X8-N2, X8-N3, X8-N4 | X8-V1 |
| Số giá trị | 1 | 3 | 1 |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2².

*Kết luận biến X8:* **5 vùng** (1 hợp lệ X8-V1; 4 không hợp lệ X8-N1…N4); bảng quyết định có 3 luật → **5 giá trị kiểm thử** (4 không hợp lệ, 1 hợp lệ).

**i) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của bảng quyết định từng biến ở mục a–h); thứ tự điều kiện là thứ tự kiểm tra ở RB1–RB5.

- **C1:** Đơn vị "Đang hoạt động" (X1-C1). **C2:** Người dùng nhấn "Lưu xác nhận", không nhấn "Hủy". **C3:** Ngày hiệu lực hợp lệ (X2-R4). **C4:** Số quyết định hợp lệ (X3-R4). **C5:** Ngày quyết định hợp lệ (X4-R4). **C6:** Đã đính kèm file (X5-V1). **C7:** Đã chọn lý do (X6-V1). **C8:** Phương án đơn vị con hợp lệ (X7-V1, X7-V2, hoặc X7-V3 với X8-R3). **C9:** Không còn nhân sự giữ chức vụ quản lý (X1-C2).
- **A1:** Vô hiệu hóa chức năng, "Đơn vị này không còn hoạt động". **A2:** Quay lại sơ đồ cơ cấu tổ chức, không lưu. **A3:** Báo lỗi Ngày hiệu lực (A1–A2 của X2). **A4:** Báo lỗi Số quyết định (A1–A3 của X3). **A5:** Báo lỗi Ngày quyết định (A1–A2 của X4). **A6:** "Vui lòng đính kèm file quyết định". **A7:** "Vui lòng chọn lý do giải thể". **A8:** Lỗi đơn vị cha mới (A1–A2 của X8). **A9:** "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể.". **A10:** Giải thể thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T | T | T | T | T |
| C2 | – | F | T | T | T | T | T | T | T | T |
| C3 | – | – | F | T | T | T | T | T | T | T |
| C4 | – | – | – | F | T | T | T | T | T | T |
| C5 | – | – | – | – | F | T | T | T | T | T |
| C6 | – | – | – | – | – | F | T | T | T | T |
| C7 | – | – | – | – | – | – | F | T | T | T |
| C8 | – | – | – | – | – | – | – | F | T | T |
| C9 | – | – | – | – | – | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 | A7 | A8 | A9 | A10 |
| Giá trị kiểm thử (từ mục a–h) | X1-N1, X1-N2 | dữ liệu hợp lệ | X2-R1, R2, R3 | X3-R1, R2, R3 | X4-R1, R2, R3 | X5-N1 | X6-N1 | X8-R1, R2 | X1-N3 | các giá trị hợp lệ của X1–X8 |
| Số ca kiểm thử | 2 | 1 | 4 | 3 | 4 | 1 | 1 | 4 | 1 | 15 |

*Kiểm tra đầy đủ:* 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 512 = 2⁹.

*Số ca của luật R10 (thành công):* theo quy tắc giá trị biên, mỗi lần chỉ cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: X1 `Bộ môn Tin học ứng dụng` (X1-V1, X7-V1), X2 nom, X3 nom, X4 nom, X5-V1, X6 `Giải thể`.
- X2 chạy qua min, min+, max-, max: **4** ca. X3 chạy qua min, min+, max-, max: **4** ca. X4 chạy qua min, min+, max-, max: **4** ca.
- X7 nhận 2 vùng hợp lệ còn lại: X7-V2 (Tùy chọn A, Lý do `Tái cơ cấu`) và X7-V3 (Tùy chọn B, X8-V1, Lý do `Khác`): **2** ca.
- R10 = 1 + 4 + 4 + 4 + 2 = **15** ca; mọi giá trị hợp lệ của X1–X8 đều xuất hiện ít nhất một lần.

*Kết luận:* bảng quyết định có 10 luật, suy ra **2 + 1 + 4 + 3 + 4 + 1 + 1 + 4 + 1 + 15 = 36 ca kiểm thử** (21 ca không hợp lệ / hủy, 15 ca thành công).

**j) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* "bộ D" = Đơn vị `Bộ môn Tin học ứng dụng`, Ngày hiệu lực `14/02/2026`, Số quyết định `1250/QĐ-ĐHTL-TCCB-GT-2026` (25 ký tự), Ngày quyết định `16/01/2026`, File `QD_1250_GiaiThe.pdf`, Lý do `Giải thể`. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với bộ D. CSDL có sẵn: `Bộ môn Tin học ứng dụng` (đang hoạt động, không có đơn vị con, 2 nhân sự không giữ chức vụ quản lý, hợp đồng "Còn hiệu lực"); `Khoa Môi trường` (đang hoạt động, 2 bộ môn trực thuộc đang hoạt động, không ai giữ chức vụ quản lý); `Khoa Kỹ thuật tài nguyên nước` (đang hoạt động); `Khoa Lý luận chính trị` (có nhân sự giữ chức vụ "Trưởng khoa"); `Trung tâm Tin học` (Giải thể); `Phòng Quản trị` (Sáp nhập); `Phòng thí nghiệm Phần mềm` (đơn vị nút). Trước mỗi ca thành công, CSDL được khôi phục về trạng thái trên. Ký hiệu `X×n` là chuỗi gồm n chữ `X`.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.10_01** | Đơn vị đã giải thể | R1 – X1-N1 | 1. Vào "Cơ cấu tổ chức", chọn đơn vị trên cây.<br>2. Quan sát / nhấn "Giải thể đơn vị". | Đơn vị: `Trung tâm Tin học` (Giải thể) | Chức năng "Giải thể đơn vị" bị vô hiệu hóa; báo "Đơn vị này không còn hoạt động"; không mở biểu mẫu. |
| **TC_UC1.10_02** | Đơn vị đã sáp nhập | R1 – X1-N2 | Như TC_UC1.10_01. | Đơn vị: `Phòng Quản trị` (Sáp nhập) | Như TC_UC1.10_01. |
| **TC_UC1.10_03** | Nhấn "Hủy" trên biểu mẫu | R2 | 1. Chọn `Bộ môn Tin học ứng dụng` → "Giải thể đơn vị".<br>2. Nhập bộ D.<br>3. Nhấn "Hủy". | Bộ D | Quay lại sơ đồ cơ cấu tổ chức; `Bộ môn Tin học ứng dụng` vẫn "Đang hoạt động", nhân sự không đổi. |
| **TC_UC1.10_04** | Ngày hiệu lực để trống | R3 – X2-R1 | 1. Chọn `Bộ môn Tin học ứng dụng` → "Giải thể đơn vị".<br>2. Nhập bộ D, thay trường như cột Dữ liệu.<br>3. Nhấn "Lưu xác nhận". | Ngày hiệu lực: *(trống)* | Báo "Ngày hiệu lực không được để trống"; đánh dấu trường; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_05** | Ngày hiệu lực sai định dạng | R3 – X2-R2 | Như TC_UC1.10_04. | Ngày hiệu lực: `14-02-2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_06** | Ngày hiệu lực ngày 00 (min-) | R3 – X2-R3 | Như TC_UC1.10_04. | Ngày hiệu lực: `00/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_07** | Ngày hiệu lực 29/02/2026 (max+) | R3 – X2-R3 | Như TC_UC1.10_04. | Ngày hiệu lực: `29/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_08** | Số quyết định để trống | R4 – X3-R1 | Như TC_UC1.10_04. | Số quyết định: *(trống)* | Báo "Số quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_09** | Số quyết định có ký tự đặc biệt | R4 – X3-R2 | Như TC_UC1.10_04. | Số quyết định: `1250/QĐ-ĐHTL#2026` | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_10** | Số quyết định 51 ký tự (max+) | R4 – X3-R3 | Như TC_UC1.10_04. | Số quyết định: `1250/QĐ-ĐHTL-TCCB-GT-2026` + `X×26` | Báo "Số quyết định không được vượt quá 50 ký tự"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_11** | Ngày quyết định để trống | R5 – X4-R1 | Như TC_UC1.10_04. | Ngày quyết định: *(trống)* | Báo "Ngày quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_12** | Ngày quyết định sai định dạng | R5 – X4-R2 | Như TC_UC1.10_04. | Ngày quyết định: `16-01-2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_13** | Ngày quyết định ngày 00 (min-) | R5 – X4-R3 | Như TC_UC1.10_04. | Ngày quyết định: `00/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_14** | Ngày quyết định 32/01/2026 (max+) | R5 – X4-R3 | Như TC_UC1.10_04. | Ngày quyết định: `32/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_15** | Chưa đính kèm file quyết định | R6 – X5-N1 | Như TC_UC1.10_04. | File: *(không đính kèm)* | Báo "Vui lòng đính kèm file quyết định"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_16** | Chưa chọn lý do | R7 – X6-N1 | Như TC_UC1.10_04. | Lý do: *(chưa chọn)* | Báo "Vui lòng chọn lý do giải thể"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_17** | Tùy chọn B nhưng chưa chọn đơn vị cha mới | R8 – X8-R1 | 1. Chọn `Khoa Môi trường` → "Giải thể đơn vị"; kiểm tra cảnh báo danh sách 2 bộ môn trực thuộc.<br>2. Nhập bộ D (trừ đơn vị), chọn Tùy chọn B, để trống Đơn vị cha mới.<br>3. Nhấn "Lưu xác nhận". | Đơn vị: `Khoa Môi trường`; Phương án: `Tùy chọn B`; Đơn vị cha mới: *(trống)* | Báo "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."; `Khoa Môi trường` và 2 bộ môn vẫn "Đang hoạt động". |
| **TC_UC1.10_18** | Tìm đơn vị đã giải thể trong danh sách đơn vị cha mới | R8 – X8-R2 (X8-N2) | 1–2. Như TC_UC1.10_17.<br>3. Mở danh sách Đơn vị cha mới, tìm đơn vị như cột Dữ liệu. | Đơn vị: `Khoa Môi trường`, `Tùy chọn B`; tìm: `Trung tâm Tin học` | `Trung tâm Tin học` không có trong danh sách, không chọn được. |
| **TC_UC1.10_19** | Tìm đơn vị nút trong danh sách đơn vị cha mới | R8 – X8-R2 (X8-N3) | Như TC_UC1.10_18. | Tìm: `Phòng thí nghiệm Phần mềm` | `Phòng thí nghiệm Phần mềm` không có trong danh sách, không chọn được. |
| **TC_UC1.10_20** | Tìm chính đơn vị cần giải thể trong danh sách đơn vị cha mới | R8 – X8-R2 (X8-N4) | Như TC_UC1.10_18. | Tìm: `Khoa Môi trường` | `Khoa Môi trường` (và 2 bộ môn trực thuộc) không có trong danh sách, không chọn được. |
| **TC_UC1.10_21** | Đơn vị còn nhân sự giữ chức vụ quản lý | R9 – X1-N3 | 1. Chọn `Khoa Lý luận chính trị` → "Giải thể đơn vị".<br>2. Nhập bộ D (trừ đơn vị), nhấn "Lưu xác nhận". | Đơn vị: `Khoa Lý luận chính trị` (có "Trưởng khoa") | Báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể."; đơn vị và nhân sự không đổi. |
| **TC_UC1.10_22** | Giải thể thành công – giá trị danh nghĩa | R10 – nom | 1. Chọn `Bộ môn Tin học ứng dụng` → "Giải thể đơn vị".<br>2. Nhập bộ D.<br>3. Nhấn "Lưu xác nhận". | Bộ D | Báo "Giải thể thành công"; `Bộ môn Tin học ứng dụng` "Giải thể"; 2 nhân sự: hợp đồng "Hết hiệu lực", "Chưa hợp đồng", "Đang chờ xét", mất liên kết đơn vị công tác; lịch sử lưu đúng Số QĐ, Ngày QĐ, Ngày hiệu lực đã nhập. |
| **TC_UC1.10_23** | Ngày hiệu lực 01/02/2026 (min) | R10 – X2 min | Như TC_UC1.10_22. | Ngày hiệu lực: `01/02/2026` | Như TC_UC1.10_22. |
| **TC_UC1.10_24** | Ngày hiệu lực 02/02/2026 (min+) | R10 – X2 min+ | Như TC_UC1.10_22. | Ngày hiệu lực: `02/02/2026` | Như TC_UC1.10_22. |
| **TC_UC1.10_25** | Ngày hiệu lực 27/02/2026 (max-) | R10 – X2 max- | Như TC_UC1.10_22. | Ngày hiệu lực: `27/02/2026` | Như TC_UC1.10_22. |
| **TC_UC1.10_26** | Ngày hiệu lực 28/02/2026 (max) | R10 – X2 max | Như TC_UC1.10_22. | Ngày hiệu lực: `28/02/2026` | Như TC_UC1.10_22. |
| **TC_UC1.10_27** | Số quyết định 1 ký tự (min) | R10 – X3 min | Như TC_UC1.10_22. | Số quyết định: `7` | Như TC_UC1.10_22; lịch sử lưu Số QĐ `7`. |
| **TC_UC1.10_28** | Số quyết định 2 ký tự (min+) | R10 – X3 min+ | Như TC_UC1.10_22. | Số quyết định: `75` | Như TC_UC1.10_22; lịch sử lưu Số QĐ `75`. |
| **TC_UC1.10_29** | Số quyết định 49 ký tự (max-) | R10 – X3 max- | Như TC_UC1.10_22. | Số quyết định: `1250/QĐ-ĐHTL-TCCB-GT-2026` + `X×24` | Như TC_UC1.10_22; lịch sử lưu đủ 49 ký tự. |
| **TC_UC1.10_30** | Số quyết định 50 ký tự (max) | R10 – X3 max | Như TC_UC1.10_22. | Số quyết định: `1250/QĐ-ĐHTL-TCCB-GT-2026` + `X×25` | Như TC_UC1.10_22; lịch sử lưu đủ 50 ký tự. |
| **TC_UC1.10_31** | Ngày quyết định 01/01/2026 (min) | R10 – X4 min | Như TC_UC1.10_22. | Ngày quyết định: `01/01/2026` | Như TC_UC1.10_22. |
| **TC_UC1.10_32** | Ngày quyết định 02/01/2026 (min+) | R10 – X4 min+ | Như TC_UC1.10_22. | Ngày quyết định: `02/01/2026` | Như TC_UC1.10_22. |
| **TC_UC1.10_33** | Ngày quyết định 30/01/2026 (max-) | R10 – X4 max- | Như TC_UC1.10_22. | Ngày quyết định: `30/01/2026` | Như TC_UC1.10_22. |
| **TC_UC1.10_34** | Ngày quyết định 31/01/2026 (max) | R10 – X4 max | Như TC_UC1.10_22. | Ngày quyết định: `31/01/2026` | Như TC_UC1.10_22. |
| **TC_UC1.10_35** | Giải thể đơn vị có đơn vị con – Tùy chọn A | R10 – X7-V2 | 1. Chọn `Khoa Môi trường` → "Giải thể đơn vị"; kiểm tra cảnh báo danh sách 2 bộ môn trực thuộc.<br>2. Nhập bộ D (trừ đơn vị), chọn Tùy chọn A, Lý do `Tái cơ cấu`.<br>3. Nhấn "Lưu xác nhận". | Đơn vị: `Khoa Môi trường`; Phương án: `Tùy chọn A`; Lý do: `Tái cơ cấu` | Báo "Giải thể thành công"; `Khoa Môi trường` và 2 bộ môn trực thuộc đều "Giải thể"; nhân sự của khoa và 2 bộ môn được cập nhật như TC_UC1.10_22. |
| **TC_UC1.10_36** | Giải thể đơn vị có đơn vị con – Tùy chọn B | R10 – X7-V3, X8-V1 | 1. Như TC_UC1.10_35.<br>2. Nhập bộ D (trừ đơn vị), chọn Tùy chọn B, Đơn vị cha mới `Khoa Kỹ thuật tài nguyên nước`, Lý do `Khác`.<br>3. Nhấn "Lưu xác nhận". | Đơn vị: `Khoa Môi trường`; Phương án: `Tùy chọn B`; Đơn vị cha mới: `Khoa Kỹ thuật tài nguyên nước`; Lý do: `Khác` | Báo "Giải thể thành công"; `Khoa Môi trường` "Giải thể"; 2 bộ môn vẫn "Đang hoạt động", hiển thị dưới `Khoa Kỹ thuật tài nguyên nước` trên cây. |


**1.12. Use Case: Sáp nhập đơn vị tổ chức nhân sự**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.12: SÁP NHẬP ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Phụ trách: Nguyễn Hải Ninh (2351170609)*

**a) Mục đích và phạm vi**

- *Mục đích:* thực hiện quyết định sáp nhập một đơn vị vào đơn vị khác: đơn vị bị sáp nhập ngừng hoạt động (trạng thái "Sáp nhập") nhưng **không** làm gián đoạn nhân sự – toàn bộ nhân sự và đơn vị con được chuyển nguyên trạng sang đơn vị nhận sáp nhập (khác với giải thể ở UC 1.10 là chấm dứt hợp đồng của nhân sự).
- *Người dùng:* Quản trị viên, Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần sáp nhập **một** đơn vị đang hoạt động vào **một** đơn vị nhận; đơn vị con và nhân sự do hệ thống tự chuyển, người dùng không chọn từng đối tượng. Không tạo đơn vị mới, không đổi tên đơn vị nhận, không xóa bản ghi đơn vị bị sáp nhập.
- *Cách dùng:* chọn đơn vị trên cây → chọn "Sáp nhập đơn vị" → hệ thống hiện biểu mẫu kèm danh sách đơn vị con trực thuộc (nếu có) → nhập thông tin quyết định, chọn Đơn vị nhận sáp nhập → nhấn "Lưu xác nhận" (hoặc nhấn "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Đơn vị cần sáp nhập | Chọn trên cây tổ chức | Có | Một đơn vị đã có trên cây | – | Trạng thái "Đang hoạt động" (không "Giải thể", không "Sáp nhập"); không còn nhân sự giữ chức vụ quản lý tại đơn vị | Không hoạt động: chức năng "Sáp nhập đơn vị" bị vô hiệu hóa, "Đơn vị này không còn hoạt động"; còn chức vụ quản lý: "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." |
| X2 | Ngày hiệu lực | Ngày `dd/mm/yyyy` | Có | Đúng định dạng `dd/mm/yyyy` (chỉ chữ số và dấu `/`) | Ngày có thật trên lịch: `1 ≤ ngày ≤ số ngày của tháng` (tháng 02/2026: `1 ≤ ngày ≤ 28`) | – | Trống: "Ngày hiệu lực không được để trống"; sai định dạng hoặc ngày không có thật: "Ngày hiệu lực không hợp lệ" |
| X3 | Số quyết định | Chuỗi ký tự | Có | Chỉ gồm chữ cái (kể cả chữ có dấu như `Đ`), chữ số, dấu `/` và dấu `-` *(giả định)*; khoảng trắng đầu/cuối bị bỏ | `1 ≤ độ dài ≤ 50` ký tự (sau khi bỏ khoảng trắng đầu/cuối) | – | Trống: "Số quyết định không được để trống"; ký tự khác: "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" *(giả định)*; quá dài: "Số quyết định không được vượt quá 50 ký tự" |
| X4 | Ngày quyết định | Ngày `dd/mm/yyyy` | Có | Như X2 | Như X2 (tháng 01/2026: `1 ≤ ngày ≤ 31`) | – | Trống: "Ngày quyết định không được để trống"; sai định dạng hoặc ngày không có thật: "Ngày quyết định không hợp lệ" |
| X5 | File quyết định | Tải tệp lên | Có | Đã đính kèm một tệp quyết định | – | – | "Vui lòng đính kèm file quyết định" |
| X6 | Lý do | Danh sách chọn | Có | Một trong 3 giá trị: Sáp nhập, Tái cơ cấu, Khác | – | – | "Vui lòng chọn lý do sáp nhập" |
| X7 | Đơn vị nhận sáp nhập | Danh sách chọn | Có | Một đơn vị "Đang hoạt động", không phải đơn vị nút (vì sẽ nhận đơn vị con), không phải chính đơn vị cần sáp nhập hoặc đơn vị trực thuộc của nó; danh sách chỉ liệt kê các đơn vị thỏa điều kiện này *(giả định)*, máy chủ vẫn kiểm tra lại khi lưu | – | – | Trống: "Đơn vị nhận sáp nhập không được để trống"; đơn vị không thỏa điều kiện: không có trong danh sách chọn (máy chủ: "Đơn vị nhận sáp nhập không hợp lệ") |
| – | Danh sách đơn vị con trực thuộc | Chỉ hiển thị, không nhập | – | Các đơn vị con đang hoạt động của đơn vị cần sáp nhập | – | Hệ thống tự gán sang Đơn vị nhận | – |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 → toàn bộ biểu mẫu | Trạng thái đơn vị được kiểm tra **ngay khi chọn đơn vị**; đơn vị đã "Giải thể" / "Sáp nhập" thì chức năng bị vô hiệu hóa, biểu mẫu không mở, các trường còn lại không được kiểm tra. |
| RB2 | Nút "Hủy" | Trước khi nhấn "Lưu xác nhận", người dùng nhấn "Hủy" thì quay về sơ đồ cơ cấu tổ chức, không kiểm tra trường nào, không thay đổi dữ liệu. |
| RB3 | X2 → X7 | Khi nhấn "Lưu xác nhận", hệ thống kiểm tra lần lượt X2, X3, X4, X5, X6, X7 và báo lỗi ở **trường sai đầu tiên** *(giả định)*; dữ liệu đã nhập được giữ lại. |
| RB4 | X1 (chức vụ quản lý) ↔ CSDL | Chỉ khi mọi trường hợp lệ, hệ thống mới tra CSDL xem đơn vị còn nhân sự giữ chức vụ quản lý không. |
| RB5 | Đơn vị con, nhân sự ↔ X7 | Mọi đơn vị con trực thuộc tự chuyển thành đơn vị con của Đơn vị nhận; toàn bộ nhân sự của đơn vị chuyển sang Đơn vị nhận, trạng thái hợp đồng giữ nguyên, trạng thái làm việc giữ "Đang công tác". Nhân sự của các đơn vị con vẫn thuộc đơn vị con đó. |
| RB6 | X4 ↔ X2 | Đặc tả không quy định thứ tự giữa hai ngày; dữ liệu kiểm thử luôn giữ `Ngày quyết định ≤ Ngày hiệu lực` (Ngày quyết định lấy trong tháng 01/2026, Ngày hiệu lực trong tháng 02/2026). |
| RB7 | Xử lý phía máy chủ (hàm `mergeOrgUnit`) | Máy chủ kiểm tra lại theo cùng thứ tự RB1 → RB3: đơn vị không tồn tại hoặc không "Đang hoạt động" → "Đơn vị này không còn hoạt động"; Đơn vị nhận không tồn tại, trùng chính đơn vị, hoặc không "Đang hoạt động" → "Đơn vị nhận sáp nhập không hợp lệ". Sau đó chuyển từng nhân sự sang Đơn vị nhận, chuyển đơn vị con sang Đơn vị nhận, đổi trạng thái đơn vị thành "Sáp nhập" và trả về số nhân sự đã chuyển. |
| RB8 | Đơn vị ↔ nhân sự, đơn vị con | Đơn vị, đơn vị con và nhân sự được cập nhật trong cùng một lần lưu; lỗi giữa chừng thì không thay đổi gì *(giả định)*. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Mọi trường hợp lệ, không còn chức vụ quản lý, nhấn "Lưu xác nhận" | "Sáp nhập thành công"; đơn vị hiển thị trạng thái "Sáp nhập", đơn vị con hiện dưới Đơn vị nhận trên cây | Trạng thái đơn vị → "Sáp nhập"; đơn vị cha của các đơn vị con → Đơn vị nhận; đơn vị công tác của nhân sự → Đơn vị nhận (trạng thái hợp đồng, "Đang công tác" giữ nguyên); thêm 1 dòng lịch sử lưu Số QĐ, Ngày QĐ, Ngày hiệu lực |
| Đơn vị đã "Giải thể" / "Sáp nhập" | Chức năng "Sáp nhập đơn vị" bị vô hiệu hóa, "Đơn vị này không còn hoạt động" | Không thay đổi |
| Nhấn "Hủy" | Quay lại sơ đồ cơ cấu tổ chức | Không thay đổi |
| Một trường X2–X7 sai / trống | Chặn lưu, thông báo lỗi của trường sai đầu tiên (bảng b), đánh dấu trường đó | Không thay đổi |
| Tìm đơn vị không thỏa điều kiện X7 trong danh sách Đơn vị nhận | Đơn vị đó không có trong danh sách, không chọn được | Không thay đổi |
| Còn nhân sự giữ chức vụ quản lý | "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." | Không thay đổi |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.12: SÁP NHẬP ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Cách làm:* xét lần lượt từng biến X1–X7 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (trạng thái, đã có / chưa có trong CSDL, loại ký tự, để trống…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài / khoảng giá trị; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**. Biên ngày được xét trong một tháng cố định: Ngày hiệu lực trong tháng `02/2026` (năm không nhuận, 28 ngày), Ngày quyết định trong tháng `01/2026` (31 ngày).

**a) Xét biến X1 – Đơn vị cần sáp nhập**

*Ràng buộc:* đơn vị đã có trên cây; "Đang hoạt động"; không còn nhân sự giữ chức vụ quản lý.

*Phân vùng tương đương:* gộp ràng buộc về trạng thái, ràng buộc "không còn nhân sự giữ chức vụ quản lý trong CSDL" và việc có / không có đơn vị con (cho đầu ra khác nhau) để các vùng rời nhau – mỗi đơn vị thuộc đúng một vùng.

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | "Đang hoạt động", không còn nhân sự giữ chức vụ quản lý, **không có** đơn vị con | Có | `Phòng Thiết bị` (2 nhân sự) | Sáp nhập; chỉ nhân sự được chuyển sang đơn vị nhận |
| X1-V2 | "Đang hoạt động", không còn nhân sự giữ chức vụ quản lý, **có** đơn vị con | Có | `Khoa Cơ khí` (2 đơn vị con `Bộ môn Kỹ thuật cơ khí`, `Bộ môn Ô tô`) | Sáp nhập; đơn vị con chuyển sang dưới đơn vị nhận |
| X1-N1 | Đơn vị đã giải thể | Không | `Trung tâm Tin học` | Chức năng bị vô hiệu hóa, "Đơn vị này không còn hoạt động" |
| X1-N2 | Đơn vị đã sáp nhập | Không | `Phòng Quản trị` | Như X1-N1 |
| X1-N3 | "Đang hoạt động" nhưng còn nhân sự giữ chức vụ quản lý | Không | `Phòng Đào tạo` (có "Trưởng phòng") | "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." |

*Giá trị biên:* không có – đơn vị là tập không có thứ tự.

*Bảng quyết định của biến X1:*

*Chốt:* biến X1 có **5 vùng** (2 hợp lệ X1-V1, X1-V2; 3 không hợp lệ X1-N1, X1-N2, X1-N3).

- **C1:** Đơn vị "Đang hoạt động" (không thuộc X1-N1, X1-N2). **C2:** Không còn nhân sự giữ chức vụ quản lý (không thuộc X1-N3).
- **A1:** Vô hiệu hóa chức năng, báo "Đơn vị này không còn hoạt động". **A2:** Báo yêu cầu bãi nhiệm chức vụ quản lý. **A3:** Đơn vị hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X1-N1, X1-N2 | X1-N3 | X1-V1 (`Phòng Thiết bị`), X1-V2 (`Khoa Cơ khí`) |
| Số giá trị | 2 | 1 | 2 |

*Kiểm tra đầy đủ:* R1 = 2, R2 = 1, R3 = 1 → 4 = 2².

*Kết luận biến X1:* **5 vùng** (2 hợp lệ, 3 không hợp lệ); bảng quyết định có 3 luật → **5 giá trị kiểm thử** (3 không hợp lệ, 2 hợp lệ).

**b) Xét biến X2 – Ngày hiệu lực**

*Ràng buộc:* bắt buộc; đúng định dạng `dd/mm/yyyy`; ngày có thật `1 ≤ ngày ≤ số ngày của tháng`.

*Phân vùng tương đương* (theo nội dung):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X2-V1 | Đúng định dạng `dd/mm/yyyy` (chỉ chữ số và dấu `/`) | Có | `14/02/2026` |
| X2-N1 | Để trống | Không | *(trống)* |
| X2-N2 | Sai định dạng (dùng dấu khác `/`, có chữ cái…) | Không | `14-02-2026` |

*Giá trị biên* của phần ngày (khoảng đóng `1..28` trong tháng 02/2026, bước 1 ngày; `nom` = `(1 + 28) / 2 = 14,5`, làm tròn xuống 14), chỉ có nghĩa với dữ liệu thuộc X2-V1:

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `00/02/2026` | `01/02/2026` | `02/02/2026` | `14/02/2026` | `27/02/2026` | `28/02/2026` | `29/02/2026` |

*Bảng quyết định của biến X2:*

- **C1:** Có nhập ngày. **C2:** Đúng định dạng `dd/mm/yyyy`. **C3:** Ngày có thật (`1 ≤ ngày ≤ 28`).
- **A1:** "Ngày hiệu lực không được để trống". **A2:** "Ngày hiệu lực không hợp lệ". **A3:** Ngày hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X2-N1 | X2-N2 | min- = `00/02/2026`, max+ = `29/02/2026` | min, min+, nom, max-, max |
| Số giá trị | 1 | 1 | 2 | 5 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → 8 = 2³.

*Kết luận biến X2:* **3 vùng** (1 hợp lệ X2-V1; 2 không hợp lệ X2-N1, X2-N2); kết hợp với biên, bảng quyết định có 4 luật → **9 giá trị kiểm thử** (4 không hợp lệ, 5 hợp lệ).

**c) Xét biến X3 – Số quyết định**

*Ràng buộc:* bắt buộc; chỉ chữ cái, chữ số, dấu `/`, dấu `-` *(giả định)*; `1 ≤ độ dài ≤ 50` sau khi bỏ khoảng trắng đầu/cuối.

*Phân vùng tương đương* (theo nội dung):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X3-V1 | Chỉ chữ cái, chữ số, `/`, `-` | Có | `2150/QĐ-ĐHTL-TCCB-SN-2026` |
| X3-N1 | Có ký tự khác (`# @ $ %`, khoảng trắng ở giữa…) | Không | `2150/QĐ-ĐHTL@2026` |
| X3-N2 | Không có dữ liệu: để trống hoặc chỉ gồm khoảng trắng | Không | *(trống)* |

*Giá trị biên* của độ dài (khoảng đóng `1..50`, bước 1 ký tự; `nom` = `(1 + 50) / 2 = 25,5`, làm tròn xuống 25), chỉ có nghĩa với dữ liệu thuộc X3-V1. Ký hiệu `X×n` là chuỗi gồm n chữ `X`:

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 0 (trùng X3-N2) | 1: `8` | 2: `85` | 25: `2150/QĐ-ĐHTL-TCCB-SN-2026` | 49: nom + `X×24` | 50: nom + `X×25` | 51: nom + `X×26` |

*Bảng quyết định của biến X3:*

- **C1:** Có dữ liệu (không thuộc X3-N2). **C2:** Chỉ gồm chữ cái, chữ số, `/`, `-` (X3-V1). **C3:** Độ dài ≤ 50.
- **A1:** "Số quyết định không được để trống". **A2:** "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". **A3:** "Số quyết định không được vượt quá 50 ký tự". **A4:** Số quyết định hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X3-N2 (trống) | X3-N1 | max+ = 51 | min = 1, min+ = 2, nom = 25, max- = 49, max = 50 |
| Số giá trị | 1 | 1 | 1 | 5 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X3:* **3 vùng** (1 hợp lệ X3-V1; 2 không hợp lệ X3-N1, X3-N2); kết hợp với biên, bảng quyết định có 4 luật → **8 giá trị kiểm thử** (3 không hợp lệ, 5 hợp lệ).

**d) Xét biến X4 – Ngày quyết định**

*Ràng buộc:* như X2; giá trị kiểm thử lấy trong tháng 01/2026 (31 ngày) để luôn ≤ Ngày hiệu lực (RB6).

*Phân vùng tương đương:* X4-V1 đúng định dạng (`16/01/2026`); X4-N1 để trống; X4-N2 sai định dạng (`16-01-2026`).

*Giá trị biên* của phần ngày (khoảng đóng `1..31`; `nom` = `(1 + 31) / 2` = 16):

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `00/01/2026` | `01/01/2026` | `02/01/2026` | `16/01/2026` | `30/01/2026` | `31/01/2026` | `32/01/2026` |

*Bảng quyết định của biến X4:* giống X2 – **C1** có nhập, **C2** đúng định dạng, **C3** ngày có thật (`1 ≤ ngày ≤ 31`); **A1** "Ngày quyết định không được để trống", **A2** "Ngày quyết định không hợp lệ", **A3** hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X4-N1 | X4-N2 | min- = `00/01/2026`, max+ = `32/01/2026` | min, min+, nom, max-, max |
| Số giá trị | 1 | 1 | 2 | 5 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X4:* **3 vùng** (1 hợp lệ X4-V1; 2 không hợp lệ X4-N1, X4-N2); kết hợp với biên, bảng quyết định có 4 luật → **9 giá trị kiểm thử** (4 không hợp lệ, 5 hợp lệ).

**e) Xét biến X5 – File quyết định**

*Ràng buộc:* bắt buộc đính kèm. *Phân vùng:* X5-V1 đã đính kèm (`QD_2150_SapNhap.pdf`); X5-N1 chưa đính kèm. *Giá trị biên:* không có.

*Kết luận biến X5:* **2 vùng** (1 hợp lệ, 1 không hợp lệ) → **2 giá trị kiểm thử**.

**f) Xét biến X6 – Lý do**

*Ràng buộc:* bắt buộc chọn một trong 3 giá trị. *Phân vùng:* X6-V1 đã chọn (đại diện `Sáp nhập`; ca TC_UC1.12_35 dùng `Khác` để phủ thêm giá trị; `Tái cơ cấu` cùng vùng X6-V1 nên không cần ca riêng); X6-N1 chưa chọn. *Giá trị biên:* không có (danh sách không có thứ tự).

*Kết luận biến X6:* **2 vùng** (1 hợp lệ, 1 không hợp lệ) → **2 giá trị kiểm thử**.

**g) Xét biến X7 – Đơn vị nhận sáp nhập**

*Ràng buộc:* bắt buộc; đơn vị đang hoạt động, không phải đơn vị nút, không phải chính đơn vị cần sáp nhập hoặc đơn vị trực thuộc; danh sách chỉ liệt kê đơn vị thỏa điều kiện.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X7-V1 | Đơn vị đang hoạt động, không phải đơn vị nút, nằm ngoài cây con của đơn vị cần sáp nhập | Có | `Phòng Hành chính` (ca có đơn vị con dùng `Khoa Điện - Điện tử`) |
| X7-N1 | Để trống | Không | *(trống)* |
| X7-N2 | Đơn vị đã giải thể / sáp nhập | Không | `Trung tâm Tin học` |
| X7-N3 | Đơn vị nút | Không | `Phòng thí nghiệm Phần mềm` |
| X7-N4 | Chính đơn vị cần sáp nhập hoặc đơn vị trực thuộc của nó | Không | `Phòng Thiết bị` (khi sáp nhập `Phòng Thiết bị`) |

*Giá trị biên:* không có (danh sách không có thứ tự).

*Bảng quyết định của biến X7:*

- **C1:** Có chọn Đơn vị nhận. **C2:** Đơn vị định chọn thỏa điều kiện (đang hoạt động, không nút, ngoài cây con).
- **A1:** "Đơn vị nhận sáp nhập không được để trống". **A2:** Đơn vị không có trong danh sách, không chọn được. **A3:** Đơn vị nhận hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X7-N1 | X7-N2, X7-N3, X7-N4 | X7-V1 |
| Số giá trị | 1 | 3 | 1 |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2².

*Kết luận biến X7:* **5 vùng** (1 hợp lệ X7-V1; 4 không hợp lệ X7-N1…N4); bảng quyết định có 3 luật → **5 giá trị kiểm thử** (4 không hợp lệ, 1 hợp lệ).

**h) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của bảng quyết định từng biến ở mục a–g); thứ tự điều kiện là thứ tự kiểm tra ở RB1–RB4.

- **C1:** Đơn vị "Đang hoạt động" (X1-C1). **C2:** Người dùng nhấn "Lưu xác nhận", không nhấn "Hủy". **C3:** Ngày hiệu lực hợp lệ (X2-R4). **C4:** Số quyết định hợp lệ (X3-R4). **C5:** Ngày quyết định hợp lệ (X4-R4). **C6:** Đã đính kèm file (X5-V1). **C7:** Đã chọn lý do (X6-V1). **C8:** Đơn vị nhận hợp lệ (X7-R3). **C9:** Không còn nhân sự giữ chức vụ quản lý (X1-C2).
- **A1:** Vô hiệu hóa chức năng, "Đơn vị này không còn hoạt động". **A2:** Quay lại sơ đồ cơ cấu tổ chức, không lưu. **A3:** Báo lỗi Ngày hiệu lực (A1–A2 của X2). **A4:** Báo lỗi Số quyết định (A1–A3 của X3). **A5:** Báo lỗi Ngày quyết định (A1–A2 của X4). **A6:** "Vui lòng đính kèm file quyết định". **A7:** "Vui lòng chọn lý do sáp nhập". **A8:** Lỗi Đơn vị nhận (A1–A2 của X7). **A9:** "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập.". **A10:** Sáp nhập thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T | T | T | T | T |
| C2 | – | F | T | T | T | T | T | T | T | T |
| C3 | – | – | F | T | T | T | T | T | T | T |
| C4 | – | – | – | F | T | T | T | T | T | T |
| C5 | – | – | – | – | F | T | T | T | T | T |
| C6 | – | – | – | – | – | F | T | T | T | T |
| C7 | – | – | – | – | – | – | F | T | T | T |
| C8 | – | – | – | – | – | – | – | F | T | T |
| C9 | – | – | – | – | – | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 | A7 | A8 | A9 | A10 |
| Giá trị kiểm thử (từ mục a–g) | X1-N1, X1-N2 | dữ liệu hợp lệ | X2-R1, R2, R3 | X3-R1, R2, R3 | X4-R1, R2, R3 | X5-N1 | X6-N1 | X7-R1, R2 | X1-N3 | các giá trị hợp lệ của X1–X7 |
| Số ca kiểm thử | 2 | 1 | 4 | 3 | 4 | 1 | 1 | 4 | 1 | 14 |

*Kiểm tra đầy đủ:* 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 512 = 2⁹.

*Số ca của luật R10 (thành công):* theo quy tắc giá trị biên, mỗi lần chỉ cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: X1 `Phòng Thiết bị` (X1-V1), X2 nom, X3 nom, X4 nom, X5-V1, X6 `Sáp nhập`, X7 `Phòng Hành chính`.
- X2 chạy qua min, min+, max-, max: **4** ca. X3 chạy qua min, min+, max-, max: **4** ca. X4 chạy qua min, min+, max-, max: **4** ca.
- X1 nhận vùng hợp lệ còn lại X1-V2 (`Khoa Cơ khí` có 2 đơn vị con, Đơn vị nhận `Khoa Điện - Điện tử`, Lý do `Khác`): **1** ca.
- R10 = 1 + 4 + 4 + 4 + 1 = **14** ca; mọi giá trị hợp lệ của X1–X7 đều xuất hiện ít nhất một lần.

*Kết luận:* bảng quyết định có 10 luật, suy ra **2 + 1 + 4 + 3 + 4 + 1 + 1 + 4 + 1 + 14 = 35 ca kiểm thử** (21 ca không hợp lệ / hủy, 14 ca thành công).

**i) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* "bộ D" = Đơn vị `Phòng Thiết bị`, Ngày hiệu lực `14/02/2026`, Số quyết định `2150/QĐ-ĐHTL-TCCB-SN-2026` (25 ký tự), Ngày quyết định `16/01/2026`, File `QD_2150_SapNhap.pdf`, Lý do `Sáp nhập`, Đơn vị nhận `Phòng Hành chính`. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với bộ D. CSDL có sẵn: `Phòng Thiết bị` (đang hoạt động, không có đơn vị con, 2 nhân sự `CB2026011`, `CB2026013` hợp đồng "Còn hiệu lực", "Đang công tác", không ai giữ chức vụ quản lý); `Khoa Cơ khí` (đang hoạt động, 2 đơn vị con `Bộ môn Kỹ thuật cơ khí`, `Bộ môn Ô tô`, không có nhân sự trực tiếp – nhân sự thuộc các bộ môn); `Phòng Hành chính`, `Khoa Điện - Điện tử` (đang hoạt động); `Phòng Đào tạo` (có nhân sự giữ chức vụ "Trưởng phòng"); `Trung tâm Tin học` (Giải thể); `Phòng Quản trị` (Sáp nhập); `Phòng thí nghiệm Phần mềm` (đơn vị nút). Trước mỗi ca thành công, CSDL được khôi phục về trạng thái trên. Ký hiệu `X×n` là chuỗi gồm n chữ `X`.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.12_01** | Đơn vị đã giải thể | R1 – X1-N1 | 1. Vào "Cơ cấu tổ chức", chọn đơn vị trên cây.<br>2. Quan sát / nhấn "Sáp nhập đơn vị". | Đơn vị: `Trung tâm Tin học` (Giải thể) | Chức năng "Sáp nhập đơn vị" bị vô hiệu hóa; báo "Đơn vị này không còn hoạt động"; không mở biểu mẫu. |
| **TC_UC1.12_02** | Đơn vị đã sáp nhập | R1 – X1-N2 | Như TC_UC1.12_01. | Đơn vị: `Phòng Quản trị` (Sáp nhập) | Như TC_UC1.12_01. |
| **TC_UC1.12_03** | Nhấn "Hủy" trên biểu mẫu | R2 | 1. Chọn `Phòng Thiết bị` → "Sáp nhập đơn vị".<br>2. Nhập bộ D.<br>3. Nhấn "Hủy". | Bộ D | Quay lại sơ đồ cơ cấu tổ chức; `Phòng Thiết bị` vẫn "Đang hoạt động", 2 nhân sự vẫn thuộc `Phòng Thiết bị`. |
| **TC_UC1.12_04** | Ngày hiệu lực để trống | R3 – X2-R1 | 1. Chọn `Phòng Thiết bị` → "Sáp nhập đơn vị".<br>2. Nhập bộ D, thay trường như cột Dữ liệu.<br>3. Nhấn "Lưu xác nhận". | Ngày hiệu lực: *(trống)* | Báo "Ngày hiệu lực không được để trống"; đánh dấu trường; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_05** | Ngày hiệu lực sai định dạng | R3 – X2-R2 | Như TC_UC1.12_04. | Ngày hiệu lực: `14-02-2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_06** | Ngày hiệu lực ngày 00 (min-) | R3 – X2-R3 | Như TC_UC1.12_04. | Ngày hiệu lực: `00/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_07** | Ngày hiệu lực 29/02/2026 (max+) | R3 – X2-R3 | Như TC_UC1.12_04. | Ngày hiệu lực: `29/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_08** | Số quyết định để trống | R4 – X3-R1 | Như TC_UC1.12_04. | Số quyết định: *(trống)* | Báo "Số quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_09** | Số quyết định có ký tự đặc biệt | R4 – X3-R2 | Như TC_UC1.12_04. | Số quyết định: `2150/QĐ-ĐHTL@2026` | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_10** | Số quyết định 51 ký tự (max+) | R4 – X3-R3 | Như TC_UC1.12_04. | Số quyết định: `2150/QĐ-ĐHTL-TCCB-SN-2026` + `X×26` | Báo "Số quyết định không được vượt quá 50 ký tự"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_11** | Ngày quyết định để trống | R5 – X4-R1 | Như TC_UC1.12_04. | Ngày quyết định: *(trống)* | Báo "Ngày quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_12** | Ngày quyết định sai định dạng | R5 – X4-R2 | Như TC_UC1.12_04. | Ngày quyết định: `16-01-2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_13** | Ngày quyết định ngày 00 (min-) | R5 – X4-R3 | Như TC_UC1.12_04. | Ngày quyết định: `00/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_14** | Ngày quyết định 32/01/2026 (max+) | R5 – X4-R3 | Như TC_UC1.12_04. | Ngày quyết định: `32/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_15** | Chưa đính kèm file quyết định | R6 – X5-N1 | Như TC_UC1.12_04. | File: *(không đính kèm)* | Báo "Vui lòng đính kèm file quyết định"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_16** | Chưa chọn lý do | R7 – X6-N1 | Như TC_UC1.12_04. | Lý do: *(chưa chọn)* | Báo "Vui lòng chọn lý do sáp nhập"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_17** | Đơn vị nhận để trống | R8 – X7-R1 | Như TC_UC1.12_04. | Đơn vị nhận: *(trống)* | Báo "Đơn vị nhận sáp nhập không được để trống"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_18** | Tìm đơn vị đã giải thể trong danh sách Đơn vị nhận | R8 – X7-R2 (X7-N2) | 1. Chọn `Phòng Thiết bị` → "Sáp nhập đơn vị".<br>2. Nhập bộ D (trừ Đơn vị nhận).<br>3. Mở danh sách Đơn vị nhận, tìm đơn vị như cột Dữ liệu. | Tìm: `Trung tâm Tin học` | `Trung tâm Tin học` không có trong danh sách, không chọn được. |
| **TC_UC1.12_19** | Tìm đơn vị nút trong danh sách Đơn vị nhận | R8 – X7-R2 (X7-N3) | Như TC_UC1.12_18. | Tìm: `Phòng thí nghiệm Phần mềm` | `Phòng thí nghiệm Phần mềm` không có trong danh sách, không chọn được. |
| **TC_UC1.12_20** | Tìm chính đơn vị cần sáp nhập trong danh sách Đơn vị nhận | R8 – X7-R2 (X7-N4) | Như TC_UC1.12_18. | Tìm: `Phòng Thiết bị` | `Phòng Thiết bị` không có trong danh sách, không chọn được. |
| **TC_UC1.12_21** | Đơn vị còn nhân sự giữ chức vụ quản lý | R9 – X1-N3 | 1. Chọn `Phòng Đào tạo` → "Sáp nhập đơn vị".<br>2. Nhập bộ D (trừ đơn vị), nhấn "Lưu xác nhận". | Đơn vị: `Phòng Đào tạo` (có "Trưởng phòng") | Báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập."; dữ liệu không đổi. |
| **TC_UC1.12_22** | Sáp nhập thành công – giá trị danh nghĩa | R10 – nom | 1. Chọn `Phòng Thiết bị` → "Sáp nhập đơn vị".<br>2. Nhập bộ D.<br>3. Nhấn "Lưu xác nhận". | Bộ D | Báo "Sáp nhập thành công"; `Phòng Thiết bị` "Sáp nhập"; 2 nhân sự `CB2026011`, `CB2026013` chuyển sang `Phòng Hành chính`, giữ nguyên trạng thái hợp đồng và "Đang công tác"; lịch sử lưu đúng Số QĐ, Ngày QĐ, Ngày hiệu lực đã nhập. |
| **TC_UC1.12_23** | Ngày hiệu lực 01/02/2026 (min) | R10 – X2 min | Như TC_UC1.12_22. | Ngày hiệu lực: `01/02/2026` | Như TC_UC1.12_22. |
| **TC_UC1.12_24** | Ngày hiệu lực 02/02/2026 (min+) | R10 – X2 min+ | Như TC_UC1.12_22. | Ngày hiệu lực: `02/02/2026` | Như TC_UC1.12_22. |
| **TC_UC1.12_25** | Ngày hiệu lực 27/02/2026 (max-) | R10 – X2 max- | Như TC_UC1.12_22. | Ngày hiệu lực: `27/02/2026` | Như TC_UC1.12_22. |
| **TC_UC1.12_26** | Ngày hiệu lực 28/02/2026 (max) | R10 – X2 max | Như TC_UC1.12_22. | Ngày hiệu lực: `28/02/2026` | Như TC_UC1.12_22. |
| **TC_UC1.12_27** | Số quyết định 1 ký tự (min) | R10 – X3 min | Như TC_UC1.12_22. | Số quyết định: `8` | Như TC_UC1.12_22; lịch sử lưu Số QĐ `8`. |
| **TC_UC1.12_28** | Số quyết định 2 ký tự (min+) | R10 – X3 min+ | Như TC_UC1.12_22. | Số quyết định: `85` | Như TC_UC1.12_22; lịch sử lưu Số QĐ `85`. |
| **TC_UC1.12_29** | Số quyết định 49 ký tự (max-) | R10 – X3 max- | Như TC_UC1.12_22. | Số quyết định: `2150/QĐ-ĐHTL-TCCB-SN-2026` + `X×24` | Như TC_UC1.12_22; lịch sử lưu đủ 49 ký tự. |
| **TC_UC1.12_30** | Số quyết định 50 ký tự (max) | R10 – X3 max | Như TC_UC1.12_22. | Số quyết định: `2150/QĐ-ĐHTL-TCCB-SN-2026` + `X×25` | Như TC_UC1.12_22; lịch sử lưu đủ 50 ký tự. |
| **TC_UC1.12_31** | Ngày quyết định 01/01/2026 (min) | R10 – X4 min | Như TC_UC1.12_22. | Ngày quyết định: `01/01/2026` | Như TC_UC1.12_22. |
| **TC_UC1.12_32** | Ngày quyết định 02/01/2026 (min+) | R10 – X4 min+ | Như TC_UC1.12_22. | Ngày quyết định: `02/01/2026` | Như TC_UC1.12_22. |
| **TC_UC1.12_33** | Ngày quyết định 30/01/2026 (max-) | R10 – X4 max- | Như TC_UC1.12_22. | Ngày quyết định: `30/01/2026` | Như TC_UC1.12_22. |
| **TC_UC1.12_34** | Ngày quyết định 31/01/2026 (max) | R10 – X4 max | Như TC_UC1.12_22. | Ngày quyết định: `31/01/2026` | Như TC_UC1.12_22. |
| **TC_UC1.12_35** | Sáp nhập đơn vị có đơn vị con | R10 – X1-V2 | 1. Chọn `Khoa Cơ khí` → "Sáp nhập đơn vị"; kiểm tra danh sách 2 đơn vị con.<br>2. Nhập bộ D, thay Đơn vị nhận và Lý do như cột Dữ liệu.<br>3. Nhấn "Lưu xác nhận". | Đơn vị: `Khoa Cơ khí`; Đơn vị nhận: `Khoa Điện - Điện tử`; Lý do: `Khác` | Báo "Sáp nhập thành công"; `Khoa Cơ khí` "Sáp nhập"; `Bộ môn Kỹ thuật cơ khí`, `Bộ môn Ô tô` vẫn "Đang hoạt động", hiển thị dưới `Khoa Điện - Điện tử` trên cây; nhân sự của 2 bộ môn vẫn thuộc bộ môn đó (khoa không có nhân sự trực tiếp nên không có nhân sự nào được chuyển). |


