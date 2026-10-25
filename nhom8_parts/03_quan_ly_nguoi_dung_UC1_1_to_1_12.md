
﻿**1. Quản lý người dùng, cơ cấu tổ chức (UC 1.1--.12)**

**1.3. Use Case: Đổi mật khẩu**

+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Đổi mật khẩu                                                                                                                                                                                                          |
+===========================================+=======================================================================================================================================================================================================================+
| Tác nhân chính                            | Quản trị viên, Phòng TCCB, Phòng TCKT, Cán bộ nhân sự                                                                                                                                                                 |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Cho phép người dùng thay đổi mật khẩu hiện tại sang mật khẩu mới để tăng cường bảo mật tài khoản.                                                                                                                     |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                                                                              |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Người dùng chọn "Đổi mật khẩu".                                                                                                                                                                                       |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đang đăng nhập hệ thống.                                                                                                                                                                                   |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Mật khẩu mới được lưu thành công; lịch sử thay đổi mật khẩu được ghi nhận.                                                                                                                                            |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Mật khẩu không được thay đổi.                                                                                                                                                                                         |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Người dùng chọn "Đổi mật khẩu".\                                                                                                                                                                                  |
|                                           | 2. Hệ thống hiển thị biểu mẫu với các trường: Mật khẩu hiện tại, Mật khẩu mới, Xác nhận mật khẩu mới.\                                                                                                                |
|                                           | 3. Người dùng nhập dữ liệu.\                                                                                                                                                                                          |
|                                           | 4. Người dùng nhấn "Lưu".\                                                                                                                                                                                            |
|                                           | 5. Hệ thống kiểm tra dữ liệu: Mật khẩu hiện tại khớp với cơ sở dữ liệu; Mật khẩu mới đạt quy tắc bảo mật (độ dài, ký tự đặc biệt); Mật khẩu mới và Xác nhận mật khẩu khớp nhau; Mật khẩu mới khác Mật khẩu hiện tại.\ |
|                                           | 6. Hệ thống hiển thị yêu cầu xác nhận đổi mật khẩu.\                                                                                                                                                                  |
|                                           | 7. Người dùng xác nhận.\                                                                                                                                                                                              |
|                                           | 8. Hệ thống cập nhật mật khẩu, lưu lịch sử thay đổi và thông báo đổi mật khẩu thành công.                                                                                                                             |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có.                                                                                                                                                                                                             |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Dữ liệu nhập không hợp lệ**\                                                                                                                                                                                    |
|                                           | E1.1. Tại bước 5, hệ thống phát hiện lỗi: Mật khẩu hiện tại không đúng, Mật khẩu mới không đạt quy tắc bảo mật, Xác nhận mật khẩu không khớp, hoặc Mật khẩu mới trùng Mật khẩu hiện tại.\                             |
|                                           | E1.2. Hệ thống hiển thị thông báo lỗi tương ứng.\                                                                                                                                                                     |
|                                           | E1.3. Luồng quay lại bước 3.                                                                                                                                                                                          |
|                                           |                                                                                                                                                                                                                       |
|                                           | **E2: Hủy thao tác**\                                                                                                                                                                                                 |
|                                           | E2.1. Trước bước 4, người dùng nhấn "Hủy".\                                                                                                                                                                           |
|                                           | E2.2. Hệ thống quay lại màn hình trước đó mà không lưu thay đổi.\                                                                                                                                                     |
|                                           | E2.3. Use case kết thúc.                                                                                                                                                                                              |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+


**Ràng buộc dữ liệu (Business Rules)**

| Mã | Trường dữ liệu | Ràng buộc | Thông báo khi vi phạm |
| :--- | :--- | :--- | :--- |
| BR1 | Mật khẩu hiện tại | Bắt buộc nhập; phải khớp mật khẩu đang lưu | "Mật khẩu hiện tại không đúng" |
| BR2 | Mật khẩu mới | Độ dài từ 8 đến 20 ký tự, tính cả hai đầu: `8 ≤ độ dài ≤ 20` | "Mật khẩu mới phải dài 8–20 ký tự và chứa ít nhất 1 ký tự đặc biệt" |
| BR3 | Mật khẩu mới | Chứa ít nhất 1 ký tự đặc biệt (dấu câu/ký hiệu ASCII, ví dụ `@`, `#`, `!`) | Như BR2 |
| BR4 | Xác nhận mật khẩu mới | Trùng khớp Mật khẩu mới | "Mật khẩu xác nhận không khớp" |
| BR5 | Mật khẩu mới | Khác Mật khẩu hiện tại | "Mật khẩu mới không được trùng với mật khẩu hiện tại" |
| BR6 | Thứ tự kiểm tra | BR1 → BR2, BR3 → BR4 → BR5; chỉ báo lỗi đầu tiên gặp | – |


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.3: ĐỔI MẬT KHẨU

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*

**a) Phân tích đặc tả và lựa chọn kỹ thuật**

| Chi tiết trong đặc tả | Đặc điểm của chi tiết | Kỹ thuật áp dụng |
| :--- | :--- | :--- |
| Bước 5 và E1: bốn kiểm tra BR1, BR2–BR3, BR4, BR5; mỗi kiểm tra Đúng/Sai cho một thông báo khác nhau, theo thứ tự BR6 | Nhiều điều kiện logic cùng quyết định hành động | Bảng quyết định |
| BR2: `8 ≤ độ dài ≤ 20` | Miền giá trị có thứ tự (số ký tự), có cận dưới và cận trên cụ thể | Phân tích giá trị biên |
| BR3: có / không có ký tự đặc biệt | Tập giá trị không có thứ tự, chỉ chia được lớp chấp nhận / từ chối | Phân vùng tương đương (lớp "không có ký tự đặc biệt" ở TC_UC1.3_03) |
| Mật khẩu chỉ được thay bằng giá trị mới, không có vòng đời trạng thái | Không có trạng thái và sự kiện chuyển | Không dùng sơ đồ chuyển trạng thái |

**b) Bảng quyết định**

- **C1:** Mật khẩu hiện tại đúng. **C2:** Mật khẩu mới đạt quy tắc bảo mật. **C3:** Xác nhận khớp Mật khẩu mới. **C4:** Mật khẩu mới khác Mật khẩu hiện tại.
- **A1:** Lỗi Mật khẩu hiện tại không đúng. **A2:** Lỗi không đạt quy tắc bảo mật. **A3:** Lỗi Xác nhận không khớp. **A4:** Lỗi trùng Mật khẩu hiện tại. (A1–A4 thuộc E1.) **A5:** Xác nhận và đổi mật khẩu thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 |
| Ca kiểm thử | TC_02 | TC_03 | TC_04 | TC_05 | TC_01 |

*Kiểm tra đầy đủ:* R1 = 8, R2 = 4, R3 = 2, R4 = 1, R5 = 1 → tổng 16 = 2⁴.

**c) Giá trị biên độ dài Mật khẩu mới**

*Ràng buộc sinh ra biên:* BR2 `8 ≤ độ dài ≤ 20`. Đây là khoảng **đóng** (dấu `≤` nên 8 và 20 đều hợp lệ) trên miền **số nguyên** (đếm ký tự), bước nhỏ nhất là 1 ký tự. Do đó `min` = 8 và `max` = 20 lấy thẳng từ ràng buộc; nếu ràng buộc là khoảng mở `8 < độ dài < 20` thì `min` = 9, `max` = 19. Chỉ có một biến có biên (n = 1); BR3 không có thứ tự nên không có biên.

| Ký hiệu | Cách xác định từ BR2 | Độ dài | Thuộc miền BR2 | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :---: | :---: | :--- | :--- |
| min- | `min − 1` | 7 | Không | Lỗi BR2 | TC_UC1.3_03 (Lần 1) |
| min | Cận dưới của BR2 | 8 | Có | Đổi thành công | TC_UC1.3_01 (Lần 2) |
| min+ | `min + 1` | 9 | Có | Đổi thành công | TC_UC1.3_01 (Lần 4) |
| nom | `(min + max) / 2 = (8 + 20) / 2` | 14 | Có | Đổi thành công | TC_UC1.3_01 (Lần 1) |
| max- | `max − 1` | 19 | Có | Đổi thành công | TC_UC1.3_01 (Lần 5) |
| max | Cận trên của BR2 | 20 | Có | Đổi thành công | TC_UC1.3_01 (Lần 3) |
| max+ | `max + 1` | 21 | Không | Lỗi BR2 | TC_UC1.3_03 (Lần 2) |

- Biên thường: 4n + 1 = 5 giá trị (8, 9, 14, 19, 20). Biên mạnh: 6n = 6 giá trị, thêm 7 và 21 ở ngoài miền (7, 8, 9, 19, 20, 21). Với n = 1, biên tổ hợp 5ⁿ = 5 trùng biên thường.
- Các biến còn lại giữ giá trị hợp lệ khi thử biên: Mật khẩu hiện tại đúng, Xác nhận trùng Mật khẩu mới, Mật khẩu mới có ký tự `@`.

**d) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.3_01** | Đổi mật khẩu thành công (độ dài danh nghĩa và biên hợp lệ) | Bảng QĐ (R5), BVA (nom, min, min+, max-, max) | 1. Nhập đủ 3 trường, Xác nhận nhập trùng Mật khẩu mới.<br>2. Nhấn "Lưu".<br>3. Xác nhận trên hộp thoại; khôi phục mật khẩu cũ giữa các lần. | Mật khẩu hiện tại: `Canbo@2026`<br>Lần 1 (14 ký tự): `Abc@1234567890`<br>Lần 2 (8 ký tự): `Abc@1234`<br>Lần 3 (20 ký tự): `Abc@1234567890123456`<br>Lần 4 (9 ký tự): `Abc@12345`<br>Lần 5 (19 ký tự): `Abc@123456789012345` | Hiển thị yêu cầu xác nhận; sau khi xác nhận, cả năm lần báo đổi mật khẩu thành công, lịch sử thay đổi được ghi nhận. |
| **TC_UC1.3_02** | Mật khẩu hiện tại sai hoặc để trống | Bảng QĐ (R1) | Như TC_UC1.3_01, thay Mật khẩu hiện tại. | Lần 1: `Canbo@2025`<br>Lần 2: *(trống)*<br>Mật khẩu mới, Xác nhận: `Abc@1234567890` | Báo lỗi Mật khẩu hiện tại không đúng (E1); không hiện hộp thoại xác nhận, mật khẩu không đổi. |
| **TC_UC1.3_03** | Mật khẩu mới không đạt quy tắc bảo mật | BVA (min-, max+), Bảng QĐ (R2) | Như TC_UC1.3_01, Xác nhận nhập trùng Mật khẩu mới. | Lần 1 (7 ký tự): `Abc@123`<br>Lần 2 (21 ký tự): `Abc@12345678901234567`<br>Lần 3 (không có ký tự đặc biệt): `Abcd12345` | Cả ba lần báo lỗi Mật khẩu mới không đạt quy tắc bảo mật (E1). |
| **TC_UC1.3_04** | Xác nhận mật khẩu không khớp | Bảng QĐ (R3) | Như TC_UC1.3_01. | Mật khẩu mới: `Abc@1234567890`<br>Xác nhận: `Abc@1234567891` | Báo lỗi Xác nhận mật khẩu không khớp (E1), quay lại bước nhập. |
| **TC_UC1.3_05** | Mật khẩu mới trùng Mật khẩu hiện tại | Bảng QĐ (R4) | Như TC_UC1.3_01. | Mật khẩu mới: `Canbo@2026`<br>Xác nhận: `Canbo@2026` | Báo lỗi Mật khẩu mới trùng Mật khẩu hiện tại (E1); không ghi lịch sử. |


**1.5. Use Case: Thêm mới tài khoản người dùng**

+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Thêm mới tài khoản người dùng                                                                                                                                                         |
+===========================================+=======================================================================================================================================================================================+
| Tác nhân chính                            | Quản trị viên                                                                                                                                                                         |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Cho phép Quản trị viên tạo mới tài khoản người dùng trong hệ thống.                                                                                                                   |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                                              |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Quản trị viên nhấn nút "Thêm mới người dùng".                                                                                                                                         |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Quản trị viên đã đăng nhập hệ thống.                                                                                                                                                  |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Tài khoản mới được tạo, gán vai trò hợp lệ và lưu trong cơ sở dữ liệu; thông tin mật khẩu tạm thời được gửi đến email người dùng.                                                     |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Tài khoản không được tạo do dữ liệu không hợp lệ hoặc trùng lặp.                                                                                                                      |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Tại màn hình danh sách, Quản trị viên nhấn nút "Thêm mới".\                                                                                                                       |
|                                           | 2. Hệ thống hiển thị biểu mẫu thêm tài khoản.\                                                                                                                                        |
|                                           | 3. Quản trị viên nhập thông tin: Email, Hồ sơ nhân sự liên kết, Vai trò.\                                                                                                             |
|                                           | 4. Quản trị viên nhấn "Lưu".\                                                                                                                                                         |
|                                           | 5. Hệ thống kiểm tra tính hợp lệ: các trường bắt buộc đã điền đầy đủ, Email đúng định dạng và duy nhất, Hồ sơ nhân sự tồn tại và chưa có tài khoản liên kết, Vai trò hợp lệ.\         |
|                                           | 6. Hệ thống lưu thông tin tài khoản.\                                                                                                                                                 |
|                                           | 7. Hệ thống tạo mật khẩu tạm thời và gửi đến email tương ứng.\                                                                                                                        |
|                                           | 8. Hệ thống lưu lịch sử thay đổi và thông báo thêm thành công.                                                                                                                        |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có.                                                                                                                                                                             |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Dữ liệu nhập không hợp lệ**\                                                                                                                                                    |
|                                           | E1.1. Tại bước 5, hệ thống phát hiện trường thông tin không hợp lệ (Email sai định dạng, Email trùng, Hồ sơ nhân sự không tồn tại hoặc đã liên kết tài khoản, Vai trò không hợp lệ).\ |
|                                           | E1.2. Hệ thống hiển thị thông báo lỗi tương ứng.\                                                                                                                                     |
|                                           | E1.3. Luồng quay lại bước 3.                                                                                                                                                          |
|                                           |                                                                                                                                                                                       |
|                                           | **E2: Hủy thao tác**\                                                                                                                                                                 |
|                                           | E2.1. Trước bước 4, Quản trị viên nhấn "Hủy".\                                                                                                                                        |
|                                           | E2.2. Hệ thống quay lại màn hình danh sách tài khoản.\                                                                                                                                |
|                                           | E2.3. Use case kết thúc.                                                                                                                                                              |
|                                           |                                                                                                                                                                                       |
|                                           | **E3: Gửi email thất bại**\                                                                                                                                                           |
|                                           | E3.1. Tại bước 7, hệ thống không thể gửi email chứa mật khẩu tạm thời đến người dùng.\                                                                                                |
|                                           | E3.2. Hệ thống vẫn lưu tài khoản đã tạo và hiển thị thông báo "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau."\                                  |
|                                           | E3.3. Use case kết thúc.                                                                                                                                                              |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+


**Ràng buộc dữ liệu (Business Rules)**

| Mã | Trường dữ liệu | Ràng buộc | Thông báo khi vi phạm |
| :--- | :--- | :--- | :--- |
| BR1 | Email | Bắt buộc nhập; sau khi bỏ khoảng trắng đầu/cuối: `độ dài ≥ 1` | "Vui lòng nhập Email" |
| BR2 | Email | Đúng định dạng `tên@tên miền`, phần đuôi tên miền gồm ít nhất 2 chữ cái | "Email không đúng định dạng" |
| BR3 | Email | `độ dài ≤ 255` ký tự (giới hạn cột lưu Email trong cơ sở dữ liệu) | "Email không được vượt quá 255 ký tự" (giả định nội dung thông báo) |
| BR4 | Email | Duy nhất trong hệ thống, so sánh không phân biệt chữ hoa/thường | "Email đã tồn tại" |
| BR5 | Hồ sơ nhân sự liên kết | Bắt buộc chọn; hồ sơ phải tồn tại | "Vui lòng chọn hồ sơ nhân sự" / "Hồ sơ nhân sự không tồn tại" |
| BR6 | Hồ sơ nhân sự liên kết | Chưa liên kết với tài khoản nào (mỗi hồ sơ chỉ gắn với một tài khoản) | "Hồ sơ nhân sự đã được liên kết với tài khoản khác" |
| BR7 | Vai trò | Bắt buộc chọn; thuộc tập 4 vai trò: Quản trị viên, Phòng TCCB, Phòng TCKT, Cán bộ nhân sự | "Vui lòng chọn vai trò" / "Vai trò không hợp lệ" |


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*

**a) Phân tích đặc tả và lựa chọn kỹ thuật**

| Chi tiết trong đặc tả | Đặc điểm của chi tiết | Kỹ thuật áp dụng |
| :--- | :--- | :--- |
| Bước 3, bước 5 và E1: Email trống / sai định dạng / trùng / hợp lệ (BR1, BR2, BR4) | Tập giá trị không có thứ tự, chỉ chia được lớp hợp lệ / không hợp lệ | Phân vùng tương đương (V1, N1–N3) |
| BR3: `độ dài Email ≤ 255` | Miền giá trị có thứ tự (số ký tự), chỉ có cận trên cụ thể | Phân tích giá trị biên (phía cận trên) |
| Bước 3, bước 5 và E1: Hồ sơ nhân sự (BR5, BR6), Vai trò (BR7) | Mã định danh và danh sách chọn, không có thứ tự | Phân vùng tương đương (V2, V3, N4–N7) |
| Bước 5–7, E1 và E3: dữ liệu hợp lệ hay không, gửi email thành công hay thất bại cho 3 hành động khác nhau | Nhiều điều kiện logic cùng quyết định hành động | Bảng quyết định |
| BR6: hồ sơ chưa có / đã có tài khoản | Chỉ hai lớp, không có miền số để lấy min+, max- | Phân vùng tương đương (N6), không lấy biên |
| Tài khoản chỉ được tạo một lần; khóa/mở khóa thuộc UC 1.7 | Không có trạng thái và sự kiện chuyển trong UC này | Không dùng sơ đồ chuyển trạng thái |

**b) Phân vùng tương đương và bảng quyết định**

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Email (bắt buộc, duy nhất) | V1: Đúng định dạng, `độ dài ≤ 255`, chưa được tài khoản nào dùng | N1: Để trống; N2: Sai định dạng; N3: Trùng Email đã có; N8: `độ dài > 255` |
| Hồ sơ nhân sự liên kết (bắt buộc) | V2: Tồn tại, chưa có tài khoản liên kết | N4: Không chọn; N5: Không tồn tại; N6: Đã có tài khoản liên kết |
| Vai trò (bắt buộc) | V3: Một trong 4 vai trò của hệ thống | N7: Không chọn |

- **C1:** Dữ liệu nhập hợp lệ (mọi trường thuộc lớp V). **C2:** Gửi email mật khẩu tạm thời thành công.
- **A1:** Báo lỗi tương ứng, không tạo tài khoản (E1). **A2:** Lưu tài khoản, gửi email, thông báo thêm thành công. **A3:** Lưu tài khoản, báo "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu..." (E3).

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A3 | A2 |
| Ca kiểm thử | TC_02 → TC_04 | TC_05 | TC_01 |

*Kiểm tra đầy đủ:* R1 = 2, R2 = 1, R3 = 1 → tổng 4 = 2².

**c) Giá trị biên độ dài Email**

*Ràng buộc sinh ra biên:* BR3 `độ dài ≤ 255`. Đây là cận **đóng** (dấu `≤` nên 255 hợp lệ) trên miền **số nguyên** (đếm ký tự), bước nhỏ nhất là 1 ký tự, do đó `max` = 255; nếu ràng buộc là `độ dài < 255` thì `max` = 254. Ràng buộc chỉ có **một phía**: đặc tả và hệ thống không đặt cận dưới về số ký tự — chuỗi rỗng (0 ký tự) đã là lớp N1 của BR1, còn chuỗi ngắn bị loại hay được nhận là do định dạng BR2 (tập không thứ tự) chứ không do độ dài, nên không có `min-`, `min`, `min+`; `nom` lấy một Email điển hình nằm trong miền. Chỉ có một biến có biên (n = 1); Hồ sơ nhân sự là mã định danh, Vai trò là danh sách chọn, không có thứ tự nên không có biên.

*Cách tạo chuỗi biên:* phần tên 64 ký tự (`long.dv` + 57 ký tự `x`) + `@` + 59 ký tự `a` + `.` + 59 ký tự `b` + `.` + m ký tự `c` + `.tlu.edu.vn` (11 ký tự), tổng độ dài = 64 + 1 + 59 + 1 + 59 + 1 + m + 11 = 196 + m. Mỗi nhãn tên miền không quá 63 ký tự nên chuỗi vẫn đúng định dạng BR2, chỉ độ dài thay đổi.

| Ký hiệu | Cách xác định từ BR3 | Độ dài | Thuộc miền BR3 | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :---: | :---: | :--- | :--- |
| nom | Email điển hình trong miền: `long.dv@tlu.edu.vn` | 18 | Có | Thêm thành công | TC_UC1.5_01 |
| max- | `max − 1` (m = 58) | 254 | Có | Tài khoản được lưu | TC_UC1.5_05 (Lần 2) |
| max | Cận trên của BR3 (m = 59) | 255 | Có | Tài khoản được lưu | TC_UC1.5_05 (Lần 3) |
| max+ | `max + 1` (m = 60) | 256 | Không | Lỗi BR3 | TC_UC1.5_03 (Lần 4) |

- Với n = 1, biên thường 4n + 1 = 5 và biên mạnh 6n = 6; do BR3 chỉ có cận trên nên biên thường còn 3 giá trị (18, 254, 255), biên mạnh thêm `max+` thành 4 giá trị (18, 254, 255, 256). Phía cận dưới được thay bằng lớp N1 (Email trống) ở TC_UC1.5_02.
- Các biến còn lại giữ giá trị hợp lệ khi thử biên: Hồ sơ nhân sự tồn tại và chưa có tài khoản (`CB010`, `CB011`, `CB012`), Vai trò `Cán bộ nhân sự`.

**d) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.5_01** | Thêm mới tài khoản với dữ liệu hợp lệ | EP (V1, V2, V3), BVA (nom), Bảng QĐ (R3) | 1. Nhập Email, chọn Hồ sơ nhân sự, chọn Vai trò.<br>2. Nhấn "Lưu".<br>3. Kiểm tra hộp thư của Email. | Email: `long.dv@tlu.edu.vn`<br>Hồ sơ: `CB010 - Đỗ Văn Long`<br>Vai trò: `Cán bộ nhân sự` | Báo thêm thành công; tài khoản `CB010` xuất hiện trong danh sách, lịch sử được ghi nhận; hộp thư nhận email chứa mật khẩu tạm thời. |
| **TC_UC1.5_02** | Bỏ trống lần lượt từng trường bắt buộc | EP (N1, N4, N7), Bảng QĐ (R1) | 1. Lần lượt để trống từng trường, hai trường còn lại nhập như TC_UC1.5_01.<br>2. Nhấn "Lưu" sau mỗi lần. | Lần 1: Email *(trống)*<br>Lần 2: Hồ sơ *(chưa chọn)*<br>Lần 3: Vai trò *(chưa chọn)* | Mỗi lần báo lỗi trường bị thiếu (E1), quay lại bước nhập; không tạo tài khoản. |
| **TC_UC1.5_03** | Email sai định dạng, trùng hoặc quá dài | EP (N2, N3, N8), BVA (max+), Bảng QĐ (R1) | Như TC_UC1.5_01, thay Email. | Lần 1: `long.dvtlu.edu.vn`<br>Lần 2: `long.dv@`<br>Lần 3: `binh.tt@tlu.edu.vn`<br>Lần 4 (256 ký tự): chuỗi tạo theo mục c) với m = 60 ký tự `c` | Lần 1, 2 báo lỗi Email sai định dạng; lần 3 báo lỗi Email đã tồn tại; lần 4 báo lỗi Email vượt quá 255 ký tự (E1); không tạo tài khoản, tài khoản `CB002` không đổi. |
| **TC_UC1.5_04** | Hồ sơ nhân sự không tồn tại hoặc đã có tài khoản | EP (N5, N6), Bảng QĐ (R1) | Như TC_UC1.5_01, thay Hồ sơ nhân sự. | Lần 1: Hồ sơ `CB998`<br>Lần 2: Email `dung2.pt@tlu.edu.vn`, Hồ sơ `CB004 - Phạm Thị Dung` | Lần 1 báo lỗi Hồ sơ nhân sự không tồn tại; lần 2 báo lỗi Hồ sơ đã liên kết tài khoản (E1); không tạo tài khoản. |
| **TC_UC1.5_05** | Gửi email mật khẩu tạm thời thất bại (kèm biên độ dài Email hợp lệ) | Bảng QĐ (R2), BVA (max-, max) | Tiền đề: tắt dịch vụ gửi thư trên môi trường kiểm thử; hồ sơ `CB011`, `CB012` tồn tại, chưa có tài khoản.<br>1. Nhập dữ liệu theo từng lần, Vai trò `Cán bộ nhân sự`.<br>2. Nhấn "Lưu". | Lần 1: như TC_UC1.5_01<br>Lần 2 (254 ký tự): Email tạo theo mục c) với m = 58, Hồ sơ `CB011`<br>Lần 3 (255 ký tự): Email tạo theo mục c) với m = 59, Hồ sơ `CB012` | Cả ba lần báo "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau." (E3); tài khoản `CB010`, `CB011`, `CB012` vẫn được lưu, Email của lần 2, 3 được lưu đủ 254 và 255 ký tự (không bị cắt). |


**1.7. Use Case: Thay đổi trạng thái cho tài khoản người dùng**

  -----------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tên use case                                Thay đổi trạng thái cho tài khoản người dùng
  ------------------------------------------- ---------------------------------------------------------------------------------------------------------------------
  Tác nhân chính                              Quản trị viên

  Mục đích (mô tả)                            Cho phép Quản trị viên khóa hoặc mở khóa tài khoản người dùng.

  Mức độ ưu tiên (Priority)                   Bắt buộc

  Điều kiện kích hoạt (Trigger)               Quản trị viên chọn chức năng thay đổi trạng thái tài khoản.

  Điều kiện tiên quyết (Precondition)         Quản trị viên đã đăng nhập hệ thống.

  Điều kiện thành công (Post-condition)       Trạng thái tài khoản được cập nhật thành "Đang hoạt động" hoặc "Bị khóa".

  Điều kiện thất bại                          Trạng thái tài khoản không thay đổi.

  Luồng sự kiện chính (Basic Flow)            1\. Tại danh sách, Quản trị viên nhấn biểu tượng "Khóa" trên dòng tài khoản có trạng thái "Đang hoạt động".\
                                              2. Hệ thống hiển thị hộp thoại yêu cầu xác nhận.\
                                              3. Quản trị viên xác nhận.\
                                              4. Hệ thống cập nhật trạng thái tài khoản thành "Bị khóa".\
                                              5. Hệ thống lưu lịch sử thay đổi và thông báo cập nhật thành công.

  Luồng sự kiện thay thế (Alternative Flow)   **A1: Mở khóa tài khoản**\
                                              A1.1. Tại bước 1, Quản trị viên nhấn biểu tượng "Mở khóa" trên dòng tài khoản có trạng thái "Bị khóa".\
                                              A1.2. Hệ thống hiển thị hộp thoại yêu cầu xác nhận.\
                                              A1.3. Quản trị viên xác nhận.\
                                              A1.4. Hệ thống cập nhật trạng thái tài khoản thành "Đang hoạt động", lưu lịch sử thay đổi và thông báo thành công.\
                                              A1.5. Use case kết thúc.

  Luồng sự kiện ngoại lệ (Exception Flow)     **E1: Không thể khóa tài khoản đang đăng nhập**\
                                              E1.1. Tại bước 1, Quản trị viên chọn khóa tài khoản đang sử dụng.\
                                              E1.2. Hệ thống từ chối thao tác và hiển thị thông báo "Không thể khóa tài khoản đang sử dụng".\
                                              E1.3. Use case kết thúc.
  -----------------------------------------------------------------------------------------------------------------------------------------------------------------


**Ràng buộc dữ liệu (Business Rules)**

| Mã | Trường dữ liệu | Ràng buộc | Thông báo khi vi phạm |
| :--- | :--- | :--- | :--- |
| BR1 | Trạng thái tài khoản | Chỉ nhận một trong hai giá trị "Đang hoạt động", "Bị khóa"; "Khóa" chỉ áp dụng cho tài khoản "Đang hoạt động", "Mở khóa" chỉ áp dụng cho tài khoản "Bị khóa" | "Tài khoản đã bị khóa" / "Tài khoản đang hoạt động" |
| BR2 | Tài khoản được chọn | Không được khóa tài khoản đang sử dụng (tài khoản Quản trị viên đang đăng nhập) | "Không thể khóa tài khoản đang sử dụng" |
| BR3 | Xác nhận thao tác | Mỗi lần đổi trạng thái phải được xác nhận trên hộp thoại; khi khóa, phiên đăng nhập của tài khoản bị kết thúc ngay | – |


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.7: THAY ĐỔI TRẠNG THÁI CHO TÀI KHOẢN NGƯỜI DÙNG

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*

**a) Phân tích đặc tả và lựa chọn kỹ thuật**

| Chi tiết trong đặc tả | Đặc điểm của chi tiết | Kỹ thuật áp dụng |
| :--- | :--- | :--- |
| Bước 1–4 và A1: tài khoản chuyển giữa "Đang hoạt động" và "Bị khóa" bởi sự kiện "Khóa" / "Mở khóa" (BR1) | Đối tượng có trạng thái và sự kiện chuyển | Sơ đồ chuyển trạng thái |
| Bước 1 và E1: trạng thái hiện tại và việc "là tài khoản đang sử dụng" (BR2) cùng quyết định từ chối / khóa / mở khóa | Nhiều điều kiện logic cùng quyết định hành động | Bảng quyết định |
| Trạng thái tài khoản, thao tác "Khóa" / "Mở khóa" (BR1) | Tập giá trị không có thứ tự, mỗi giá trị đã là một trạng thái hoặc sự kiện | Phân vùng tương đương được phủ qua bảng chuyển trạng thái, không lập bảng riêng |
| UC không có trường nhập số, độ dài hay ngày | Không có miền giá trị có thứ tự | Không dùng phân tích giá trị biên (xem mục c) |

**b) Bảng chuyển trạng thái và bảng quyết định**

| Mã | Trạng thái hiện tại | Sự kiện | Trạng thái kế tiếp |
| :---: | :--- | :--- | :--- |
| T1 | S1 Đang hoạt động | Nhấn "Khóa", xác nhận | S2 Bị khóa |
| T2 | S2 Bị khóa | Nhấn "Mở khóa", xác nhận (A1) | S1 Đang hoạt động |
| T3 | S1 Đang hoạt động (tài khoản đang sử dụng) | Nhấn "Khóa" (E1) | S1 Đang hoạt động (từ chối) |

*Phủ:* T1 – TC_01, TC_04; T2 – TC_02, TC_04; T3 – TC_03; chuyển không hợp lệ S2 × "Khóa", S1 × "Mở khóa" – TC_05.

- **C1:** Tài khoản được chọn đang "Đang hoạt động". **C2:** Là tài khoản đang sử dụng.
- **A1:** Từ chối, báo "Không thể khóa tài khoản đang sử dụng" (E1). **A2:** Khóa thành công. **A3:** Mở khóa thành công (A1).

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | T | T | F |
| C2 | T | F | – |
| Hành động | A1 | A2 | A3 |
| Ca kiểm thử | TC_03 | TC_01 | TC_02 |

*Kiểm tra đầy đủ:* R1 = 1, R2 = 1, R3 = 2 → tổng 4 = 2² (tổ hợp C1 = F, C2 = T không xảy ra vì tài khoản bị khóa không đăng nhập được).

**c) Giá trị biên: không áp dụng**

*Lý do:* BR1–BR3 không có ràng buộc nào dạng bất đẳng thức. Đầu vào của UC chỉ gồm tài khoản được chọn (mã định danh), trạng thái hiện tại (2 giá trị "Đang hoạt động" / "Bị khóa"), thao tác ("Khóa" / "Mở khóa") và cờ "là tài khoản đang sử dụng" (Đúng/Sai). Đây đều là tập không có thứ tự hoặc kiểu Boolean nên không xác định được `min`, `max`, `min+`, `max-`; các giá trị này đã được phủ đủ bởi bảng chuyển trạng thái và bảng quyết định ở mục b).

**d) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.7_01** | Khóa tài khoản đang hoạt động | Chuyển trạng thái (T1), Bảng QĐ (R2) | 1. Nhấn "Khóa" trên dòng `CB004`.<br>2. Xác nhận trên hộp thoại.<br>3. Đăng nhập bằng `CB004` trên trình duyệt khác. | Tài khoản: `CB004`<br>Đăng nhập thử: `CB004` / `Canbo@2026` | `CB004` chuyển "Bị khóa", lịch sử được ghi, báo cập nhật thành công; bước 3 báo "Tài khoản của bạn đã bị khóa..." (UC 1.1). |
| **TC_UC1.7_02** | Mở khóa tài khoản đang bị khóa | Chuyển trạng thái (T2), Bảng QĐ (R3) | 1. Nhấn "Mở khóa" trên dòng `CB005`.<br>2. Xác nhận trên hộp thoại.<br>3. Đăng nhập bằng `CB005` trên trình duyệt khác. | Tài khoản: `CB005`<br>Đăng nhập thử: `CB005` / `Khoa@2026` | `CB005` chuyển "Đang hoạt động", lịch sử được ghi, báo thành công (A1); bước 3 đăng nhập thành công. |
| **TC_UC1.7_03** | Khóa chính tài khoản đang sử dụng | Chuyển trạng thái (T3), Bảng QĐ (R1) | 1. Nhấn "Khóa" trên dòng `CB001`. | Tài khoản: `CB001` | Từ chối, báo "Không thể khóa tài khoản đang sử dụng" (E1); `CB001` vẫn "Đang hoạt động". |
| **TC_UC1.7_04** | Chuỗi khóa rồi mở khóa cùng một tài khoản | Chuyển trạng thái (T1, T2) | 1. Khóa `CB004`, xác nhận.<br>2. Mở khóa `CB004`, xác nhận.<br>3. Đăng nhập bằng `CB004`. | `CB004` / `Canbo@2026` | Trạng thái lần lượt "Bị khóa" → "Đang hoạt động"; lịch sử có 2 bản ghi; bước 3 đăng nhập thành công. |
| **TC_UC1.7_05** | Biểu tượng thao tác đúng theo trạng thái | Chuyển trạng thái (không hợp lệ) | 1. Quan sát biểu tượng trên dòng `CB004` và `CB005`. | `CB004` (Đang hoạt động)<br>`CB005` (Bị khóa) | Dòng `CB004` chỉ có "Khóa", dòng `CB005` chỉ có "Mở khóa"; không thể khóa lại tài khoản đã bị khóa. |


**1.8. Use Case: Tạo mới đơn vị tổ chức nhân sự**

+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Tạo mới đơn vị tổ chức nhân sự                                                                                                                                                                |
+===========================================+===============================================================================================================================================================================================+
| Tác nhân chính                            | Quản trị viên, Phòng TCCB                                                                                                                                                                     |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Cho phép Quản trị viên hoặc Phòng TCCB tạo mới một đơn vị tổ chức trong cơ cấu tổ chức nhân sự.                                                                                               |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                                                      |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Người dùng chọn chức năng "Thêm mới đơn vị" trongmenu "Cơ cấu tổ chức".                                                                                                                       |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đã đăng nhập hệ thống với vai trò Quản trị viên hoặc Phòng TCCB. Hệ thống đã tồn tại đơn vị gốc "Trường Đại học Thủy Lợi".                                                         |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Đơn vị mới được lưu thành công, gắn đúng vào cây cơ cấu tổ chức và hiển thị trên sơ đồ.                                                                                                       |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Đơn vị không được tạo do vi phạm ràng buộc dữ liệu hoặc nghiệp vụ.                                                                                                                            |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Hệ thống hiển thị sơ đồ cây cơ cấu tổ chức hiện tại.\                                                                                                                                     |
|                                           | 2. Người dùng chọn một đơn vị làm đơn vị cha.\                                                                                                                                                |
|                                           | 3. Người dùng nhấn chức năng "Thêm mới đơn vị" dưới cấp của đơn vị đã chọn.\                                                                                                                  |
|                                           | 4. Hệ thống hiển thị biểu mẫu nhập thông tin đơn vị mới.\                                                                                                                                     |
|                                           | 5. Người dùng nhập thông tin cơ bản: Tên đơn vị, Mã đơn vị, Loại đơn vị (Hội đồng, Ban, Khoa, Phòng, Bộ môn, Phòng thí nghiệm, Trung tâm), Đơn vị cha (mặc định là đơn vị đã chọn ở bước 2).\ |
|                                           | 6. Người dùng nhập thông tin liên hệ: Ngày thành lập, Địa chỉ, Địa chỉ văn phòng, Email, Số điện thoại, Website (tùy chọn).\                                                                  |
|                                           | 7. Người dùng chọn thuộc tính "Đơn vị nút" nếu đơn vị không được phép có đơn vị con.\                                                                                                         |
|                                           | 8. Người dùng nhấn "Lưu".\                                                                                                                                                                    |
|                                           | 9. Hệ thống kiểm tra tính hợp lệ dữ liệu (các trường bắt buộc đã điền đầy đủ).\                                                                                                               |
|                                           | 10. Hệ thống hiển thị yêu cầu xác nhận lưu.\                                                                                                                                                  |
|                                           | 11. Người dùng xác nhận.\                                                                                                                                                                     |
|                                           | 12. Hệ thống lưu đơn vị mới với trạng thái mặc định "Đang hoạt động".\                                                                                                                        |
|                                           | 13. Hệ thống lưu lịch sử thay đổi và thông báo thêm thành công.                                                                                                                               |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có.                                                                                                                                                                                     |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Trùng mã đơn vị**\                                                                                                                                                                      |
|                                           | E1.1. Tại bước 9, hệ thống phát hiện mã đơn vị đã tồn tại.\                                                                                                                                   |
|                                           | E1.2. Hệ thống hiển thị thông báo "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."\                                                                                                             |
|                                           | E1.3. Luồng quay lại bước 5.                                                                                                                                                                  |
|                                           |                                                                                                                                                                                               |
|                                           | **E2: Thiếu thông tin bắt buộc**\                                                                                                                                                             |
|                                           | E2.1. Tại bước 9, hệ thống phát hiện thiếu các trường bắt buộc (Tên đơn vị, Mã đơn vị, Loại đơn vị).\                                                                                         |
|                                           | E2.2. Hệ thống hiển thị cảnh báo và yêu cầu bổ sung.\                                                                                                                                         |
|                                           | E2.3. Luồng quay lại bước 5.                                                                                                                                                                  |
|                                           |                                                                                                                                                                                               |
|                                           | **E3: Đơn vị cha không hợp lệ**\                                                                                                                                                              |
|                                           | E3.1. Tại bước 3, hệ thống phát hiện đơn vị cha đang ở trạng thái "Giải thể" hoặc "Sáp nhập".\                                                                                                |
|                                           | E3.2. Hệ thống hiển thị thông báo "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập."\                                                                                        |
|                                           | E3.3. Use case kết thúc.                                                                                                                                                                      |
|                                           |                                                                                                                                                                                               |
|                                           | **E4: Hủy thao tác**\                                                                                                                                                                         |
|                                           | E4.1. Trước bước 8, người dùng chọn "Hủy".\                                                                                                                                                   |
|                                           | E4.2. Hệ thống quay lại sơ đồ cơ cấu tổ chức.\                                                                                                                                                |
|                                           | E4.3. Use case kết thúc.                                                                                                                                                                      |
|                                           |                                                                                                                                                                                               |
|                                           | **E5: Đơn vị cha là đơn vị nút**\                                                                                                                                                             |
|                                           | E5.1. Tại bước 3, hệ thống phát hiện đơn vị cha đã được đánh dấu là đơn vị nút.\                                                                                                              |
|                                           | E5.2. Hệ thống vô hiệu hóa chức năng "Thêm mới đơn vị" và hiển thị thông báo "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con."\                                         |
|                                           | E5.3. Use case kết thúc.                                                                                                                                                                      |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+


**Ràng buộc dữ liệu (Business Rules)**

| Mã | Trường dữ liệu | Ràng buộc | Thông báo khi vi phạm |
| :--- | :--- | :--- | :--- |
| BR1 | Tên đơn vị | Bắt buộc; `1 ≤ độ dài ≤ 255` ký tự | "Tên đơn vị không được để trống" / "Tên đơn vị không được vượt quá 255 ký tự" |
| BR2 | Mã đơn vị | Bắt buộc; `1 ≤ độ dài ≤ 50` ký tự | "Mã đơn vị không được để trống" / "Mã đơn vị không được vượt quá 50 ký tự" |
| BR3 | Mã đơn vị | Duy nhất trong toàn hệ thống | "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." |
| BR4 | Loại đơn vị | Bắt buộc; một trong 7 loại: Hội đồng, Ban, Khoa, Phòng, Bộ môn, Phòng thí nghiệm, Trung tâm | "Vui lòng chọn loại đơn vị" |
| BR5 | Đơn vị cha | Đang ở trạng thái "Đang hoạt động" (không "Giải thể", không "Sáp nhập") | "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập." |
| BR6 | Đơn vị cha | Không phải đơn vị nút | "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." |
| BR7 | Ngày thành lập (tùy chọn) | Nếu nhập: là ngày hợp lệ và `Ngày thành lập ≤ hôm nay` (giả định) | "Ngày thành lập không được sau ngày hiện tại" (giả định) |
| BR8 | Email (tùy chọn) | Nếu nhập: đúng định dạng `tên@tên miền` | "Email không hợp lệ" |
| BR9 | Số điện thoại (tùy chọn) | Nếu nhập: chỉ gồm chữ số 0–9 | "Số điện thoại chỉ được nhập số" |


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.8: TẠO MỚI ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Phụ trách: Nguyễn Hải Ninh (2351170609)*

**a) Phân tích đặc tả và lựa chọn kỹ thuật**

| Chi tiết trong đặc tả | Đặc điểm của chi tiết | Kỹ thuật áp dụng |
| :--- | :--- | :--- |
| Bước 5, bước 9, E1, E2: Tên, Mã, Loại có nhập / để trống, Mã trùng (BR3, BR4) | Tập giá trị không có thứ tự, chỉ chia được lớp hợp lệ / không hợp lệ | Phân vùng tương đương (V1–V3, N1–N4) |
| BR1: `1 ≤ độ dài Tên ≤ 255`; BR2: `1 ≤ độ dài Mã ≤ 50` | Miền giá trị có thứ tự (số ký tự), có cận dưới và cận trên cụ thể | Phân tích giá trị biên |
| Bước 6, BR7: `Ngày thành lập ≤ hôm nay` | Miền có thứ tự (ngày), chỉ có cận trên | Phân tích giá trị biên (phía cận trên) |
| Bước 2–3, E3, E5: đơn vị cha "Giải thể" / "Sáp nhập" / đơn vị nút (BR5, BR6) | Tập trạng thái không có thứ tự | Phân vùng tương đương (V4, N5–N7) |
| Bước 6–7: thông tin liên hệ, Email, Số điện thoại, thuộc tính "Đơn vị nút" (BR8, BR9) | Tập không có thứ tự / Boolean | Phân vùng tương đương (V5–V8, N8, N9) |
| Mỗi kiểm tra ở bước 3 và bước 9 dẫn tới một thông báo riêng, kiểm tra đơn vị cha chặn trước biểu mẫu; không có tổ hợp điều kiện nào sinh hành động mới | Các điều kiện độc lập, mỗi điều kiện một hành động | Không lập bảng quyết định; kiểm tra từng lớp không hợp lệ bằng EP |
| Đơn vị mới luôn được lưu với trạng thái "Đang hoạt động"; chuyển sang "Giải thể" / "Sáp nhập" thuộc UC 1.10, UC 1.12 | Không có sự kiện chuyển trạng thái trong UC này | Không dùng sơ đồ chuyển trạng thái |

**b) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Tên đơn vị (bắt buộc) | V1: Có nhập, `1 ≤ độ dài ≤ 255` | N1: Để trống |
| Mã đơn vị (bắt buộc, duy nhất) | V2: Có nhập, `1 ≤ độ dài ≤ 50`, chưa tồn tại | N2: Để trống; N3: Trùng mã đã có |
| Loại đơn vị (bắt buộc) | V3: Một trong 7 loại (Hội đồng, Ban, Khoa, Phòng, Bộ môn, Phòng thí nghiệm, Trung tâm) | N4: Không chọn |
| Đơn vị cha | V4: "Đang hoạt động", không phải đơn vị nút | N5: "Giải thể"; N6: "Sáp nhập"; N7: Là đơn vị nút |
| Thông tin liên hệ (tùy chọn) | V5: Có nhập, đúng định dạng; V6: Để trống | N8: Email sai định dạng; N9: Số điện thoại có ký tự không phải số |
| Thuộc tính "Đơn vị nút" | V7: Có chọn; V8: Không chọn | — |

*EP yếu = max(2, 3, 2, 4, 4, 2) = 4 ca; do kiểm tra đơn vị cha (bước 3) chặn trước biểu mẫu nên các lớp không hợp lệ được kiểm tra riêng theo từng nhóm điều kiện bên dưới.*

**c) Giá trị biên độ dài Tên, Mã đơn vị và Ngày thành lập**

*Ràng buộc sinh ra biên:* BR1 `1 ≤ độ dài Tên ≤ 255` và BR2 `1 ≤ độ dài Mã ≤ 50` là khoảng **đóng** (dấu `≤` nên hai đầu đều hợp lệ) trên miền **số nguyên** (đếm ký tự), bước nhỏ nhất là 1 ký tự, do đó `min` = 1, `max` = 255 với Tên và `min` = 1, `max` = 50 với Mã; nếu là khoảng mở `1 < độ dài < 50` thì `min` = 2, `max` = 49. `nom` = `(min + max) / 2`: Tên `(1 + 255) / 2 = 128`; Mã `(1 + 50) / 2 = 25,5`, làm tròn xuống 25 vì độ dài là số nguyên. BR7 `Ngày thành lập ≤ hôm nay` là cận **đóng một phía** trên miền ngày, bước 1 ngày: `max` = hôm nay (ngày thực hiện kiểm thử, ví dụ `25/10/2026`), `max-` = hôm qua, `max+` = ngày mai; phía dưới không có cận (đơn vị có thể thành lập từ rất lâu) nên không có `min-`, `min`, `min+`, `nom` lấy một ngày điển hình trong quá khứ. Có ba biến có biên (n = 3); Loại đơn vị, trạng thái đơn vị cha, "Đơn vị nút" không có thứ tự nên không có biên.

*Biến X1 – độ dài Tên đơn vị (BR1):*

| Ký hiệu | Cách xác định từ BR1 | Độ dài | Thuộc miền BR1 | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :---: | :---: | :--- | :--- |
| min- | `min − 1` | 0 | Không | Lỗi BR1 (để trống) | TC_UC1.8_03 (Lần 1) |
| min | Cận dưới của BR1 | 1 | Có | Thêm thành công | TC_UC1.8_01 (Lần 3) |
| min+ | `min + 1` | 2 | Có | Thêm thành công | TC_UC1.8_01 (Lần 4) |
| nom | `(1 + 255) / 2` | 128 | Có | Thêm thành công | TC_UC1.8_01 (Lần 2) |
| max- | `max − 1` | 254 | Có | Thêm thành công | TC_UC1.8_01 (Lần 5) |
| max | Cận trên của BR1 | 255 | Có | Thêm thành công | TC_UC1.8_01 (Lần 6) |
| max+ | `max + 1` | 256 | Không | Lỗi BR1 (quá 255 ký tự) | TC_UC1.8_03 (Lần 4) |

*Biến X2 – độ dài Mã đơn vị (BR2):*

| Ký hiệu | Cách xác định từ BR2 | Độ dài | Thuộc miền BR2 | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :---: | :---: | :--- | :--- |
| min- | `min − 1` | 0 | Không | Lỗi BR2 (để trống) | TC_UC1.8_03 (Lần 2) |
| min | Cận dưới của BR2 | 1 | Có | Thêm thành công | TC_UC1.8_01 (Lần 3) |
| min+ | `min + 1` | 2 | Có | Thêm thành công | TC_UC1.8_01 (Lần 4) |
| nom | `(1 + 50) / 2`, làm tròn xuống | 25 | Có | Thêm thành công | TC_UC1.8_01 (Lần 2) |
| max- | `max − 1` | 49 | Có | Thêm thành công | TC_UC1.8_01 (Lần 5) |
| max | Cận trên của BR2 | 50 | Có | Thêm thành công | TC_UC1.8_01 (Lần 6) |
| max+ | `max + 1` | 51 | Không | Lỗi BR2 (quá 50 ký tự) | TC_UC1.8_03 (Lần 5) |

*Biến X3 – Ngày thành lập (BR7, hôm nay = `25/10/2026`):*

| Ký hiệu | Cách xác định từ BR7 | Ngày | Thuộc miền BR7 | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :---: | :---: | :--- | :--- |
| nom | Ngày điển hình trong quá khứ | `01/09/2000` | Có | Thêm thành công | TC_UC1.8_01 (Lần 1, 2) |
| max- | `max − 1 ngày` | `24/10/2026` | Có | Thêm thành công | TC_UC1.8_01 (Lần 4) |
| max | Cận trên của BR7 (hôm nay) | `25/10/2026` | Có | Thêm thành công | TC_UC1.8_01 (Lần 3) |
| max+ | `max + 1 ngày` | `26/10/2026` | Không | Lỗi BR7 | TC_UC1.8_03 (Lần 6) |

- Với n = 3, công thức cho biên thường 4n + 1 = 13 và biên mạnh 6n = 18. X1, X2 có đủ hai cận nên mỗi biến cho 4 giá trị biên thường (min, min+, max-, max) và 6 giá trị biên mạnh; X3 chỉ có cận trên nên chỉ có 2 giá trị biên thường (max-, max) và 3 giá trị biên mạnh (thêm max+). Do đó biên thường thực tế = 4 + 4 + 2 + 1 (ca nom chung, TC_UC1.8_01 Lần 2) = 11 giá trị; biên mạnh thực tế = 6 + 6 + 3 = 15 giá trị.
- Các giá trị **trong miền** của nhiều biến được ghép vào cùng một lần nhập vì cùng kết quả "thêm thành công"; các giá trị **ngoài miền** (min-, max+) được thử riêng từng biến để thông báo lỗi chỉ ra đúng trường vi phạm.
- Các biến còn lại giữ giá trị hợp lệ khi thử biên: đơn vị cha `Trường Đại học Thủy Lợi` ("Đang hoạt động", không phải đơn vị nút), Loại `Khoa`, Mã chưa tồn tại, Email và Số điện thoại để trống hoặc đúng định dạng.

**d) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.8_01** | Tạo mới đơn vị với thông tin hợp lệ (giá trị danh nghĩa và biên hợp lệ) | EP (V1, V2, V3, V4, V5, V8), BVA (nom, min, min+, max-, max) | 1. Vào "Cơ cấu tổ chức", chọn đơn vị cha "Trường Đại học Thủy Lợi".<br>2. Nhấn "Thêm mới đơn vị", nhập thông tin cơ bản và liên hệ theo từng lần; Loại `Khoa` cho mọi lần.<br>3. Nhấn "Lưu" và xác nhận. | Lần 1: Tên `Khoa Kinh tế`, Mã `KT`, Ngày thành lập `01/09/2000`, Email `kt@tlu.edu.vn`, SĐT `0243852201`<br>Lần 2 (nom): Tên 128 ký tự `B`, Mã `TT-DAO-TAO-QUOC-TE-HN-001` (25 ký tự), Ngày thành lập `01/09/2000`<br>Lần 3 (min, X3 max): Tên `Q` (1 ký tự), Mã `Q` (1 ký tự), Ngày thành lập `25/10/2026`<br>Lần 4 (min+, X3 max-): Tên `QT` (2 ký tự), Mã `QT` (2 ký tự), Ngày thành lập `24/10/2026`<br>Lần 5 (max-): Tên 254 ký tự `B`, Mã 49 ký tự `M`<br>Lần 6 (max): Tên 255 ký tự `B`, Mã 50 ký tự `M` | Cả sáu lần báo thêm thành công; đơn vị "Đang hoạt động", hiển thị trên cây dưới "Trường Đại học Thủy Lợi", Tên và Mã được lưu đủ độ dài đã nhập (không bị cắt); lịch sử thay đổi được ghi. |
| **TC_UC1.8_02** | Tạo đơn vị nút chỉ với trường bắt buộc | EP (V6, V7) | 1. Chọn đơn vị cha "Khoa CNTT" → "Thêm mới đơn vị".<br>2. Nhập Tên, Mã, Loại; để trống thông tin liên hệ; tích "Đơn vị nút".<br>3. Nhấn "Lưu" và xác nhận. | Tên: `Phòng thí nghiệm Phần mềm`<br>Mã: `PTN-PM`<br>Loại: `Phòng thí nghiệm`<br>Đơn vị nút: `Có` | Lưu thành công; đơn vị hiển thị dưới "Khoa CNTT" và được đánh dấu là đơn vị nút. |
| **TC_UC1.8_03** | Thiếu trường bắt buộc hoặc dữ liệu vượt biên, sai định dạng | EP (N1, N2, N4, N8, N9), BVA (min-, max+) | 1. Mở biểu mẫu thêm mới dưới "Trường Đại học Thủy Lợi".<br>2. Nhập dữ liệu gốc, mỗi lần chỉ thay một trường như cột Dữ liệu (các trường còn lại hợp lệ).<br>3. Nhấn "Lưu". | Dữ liệu gốc: Tên `Khoa Luật`, Mã `LUAT`, Loại `Khoa`<br>Lần 1: Tên *(trống)*<br>Lần 2: Mã *(trống)*<br>Lần 3: Loại *(chưa chọn)*<br>Lần 4: Tên 256 ký tự `B`<br>Lần 5: Mã 51 ký tự `M`<br>Lần 6: Ngày thành lập `26/10/2026` (hôm nay là `25/10/2026`)<br>Lần 7: Email `luat.tlu.edu.vn`<br>Lần 8: SĐT `0243-852202` | Lần 1–3: cảnh báo thiếu thông tin bắt buộc, yêu cầu bổ sung trường bị trống (E2). Lần 4: báo "Tên đơn vị không được vượt quá 255 ký tự". Lần 5: báo "Mã đơn vị không được vượt quá 50 ký tự". Lần 6: báo Ngày thành lập không được sau ngày hiện tại. Lần 7: báo "Email không hợp lệ". Lần 8: báo "Số điện thoại chỉ được nhập số". Mọi lần: đánh dấu đúng trường lỗi, không tạo đơn vị. |
| **TC_UC1.8_04** | Nhập mã đơn vị đã tồn tại | EP (N3) | 1. Như TC_UC1.8_01, nhưng nhập Mã trùng.<br>2. Nhấn "Lưu". | Tên: `Khoa CNTT 2`<br>Mã: `CNTT`<br>Loại: `Khoa` | Báo "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." (E1); quay lại biểu mẫu, không tạo đơn vị. |
| **TC_UC1.8_05** | Đơn vị cha không hợp lệ (giải thể, sáp nhập, đơn vị nút) | EP (N5, N6, N7) | Tiền đề: "Phòng thí nghiệm Phần mềm" là đơn vị nút (sau TC_UC1.8_02).<br>1. Chọn đơn vị cha trên sơ đồ.<br>2. Nhấn (hoặc quan sát) chức năng "Thêm mới đơn vị". | Lần 1: `Trung tâm Tin học` (Giải thể)<br>Lần 2: `Phòng Quản trị` (Sáp nhập)<br>Lần 3: `Phòng thí nghiệm Phần mềm` (Đơn vị nút) | Lần 1, 2: báo "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập." (E3), không hiển thị biểu mẫu. Lần 3: chức năng "Thêm mới đơn vị" bị vô hiệu hóa, báo "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." (E5). |


**1.10. Use Case: Giải thể đơn vị tổ chức nhân sự**

+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Giải thể đơn vị tổ chức nhân sự                                                                                                                                                                                                                                                                                                                                                       |
+===========================================+=======================================================================================================================================================================================================================================================================================================================================================================================+
| Tác nhân chính                            | Quản trị viên, Phòng TCCB                                                                                                                                                                                                                                                                                                                                                             |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Cho phép Quản trị viên hoặc Phòng TCCB giải thể một đơn vị tổ chức trong cơ cấu tổ chức nhân sự và xử lý phái sinh đối với nhân sự, hợp đồng và đơn vị con trực thuộc.                                                                                                                                                                                                                |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                                                                                                                                                                                                                                              |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Người dùng chọn chức năng "Giải thể" đối với một đơn vị tại menu "Cơ cấu tổ chức".                                                                                                                                                                                                                                                                                                    |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đã đăng nhập hệ thống với vai trò Quản trị viên hoặc Phòng TCCB. Đơn vị tổ chức cần giải thể đã tồn tại và đang ở trạng thái "Đang hoạt động".                                                                                                                                                                                                                             |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Trạng thái đơn vị là "Giải thể"; hợp đồng đang hiệu lực chuyển thành "Hết hiệu lực"; trạng thái hợp đồng nhân sự chuyển thành "Chưa hợp đồng"; trạng thái làm việc chuyển thành "Đang chờ xét"; liên kết đơn vị công tác bị xóa khỏi hồ sơ nhân sự; đơn vị con được xử lý theo phương án đã chọn;lịch sử thay đổi được ghi nhận.                                                      |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Việc giải thể không được thực hiện do vi phạm ràng buộc nghiệp vụ hoặc dữ liệu không hợp lệ.                                                                                                                                                                                                                                                                                          |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Hệ thống hiển thị sơ đồ cây cơ cấu tổ chức hiện tại.\                                                                                                                                                                                                                                                                                                                             |
|                                           | 2. Người dùng chọn một đơn vị đang ở trạng thái "Đang hoạt động".\                                                                                                                                                                                                                                                                                                                    |
|                                           | 3. Người dùng chọn chức năng "Giải thể đơn vị".\                                                                                                                                                                                                                                                                                                                                      |
|                                           | 4. Hệ thống hiển thị biểu mẫu giải thể, đồng thời hiển thị cảnh báo danh sách các đơn vị con trực thuộc (nếu có).\                                                                                                                                                                                                                                                                    |
|                                           | 5. Người dùng nhập thông tin bắt buộc: Ngày hiệu lực (ngày giải thể); Quyết định (Số quyết định, Ngày quyết định, File đính kèm); Lý do (Giải thể / Tái cơ cấu / Khác).\                                                                                                                                                                                                              |
|                                           | 6. Xử lý đơn vị con (nếu có): Người dùng chọn phương án - Tùy chọn A: Giải thể toàn bộ đơn vị con; Tùy chọn B: Điều chuyển đơn vị con sang đơn vị cha khác (chọn đơn vị cha mới từ danh sách).\                                                                                                                                                                                       |
|                                           | 7. Người dùng nhấn "Lưu xác nhận".\                                                                                                                                                                                                                                                                                                                                                   |
|                                           | 8. Hệ thống kiểm tra tính hợp lệ dữ liệu đầu vào.\                                                                                                                                                                                                                                                                                                                                    |
|                                           | 9. Hệ thống thực hiện giải thể: cập nhật trạng thái đơn vị thành "Giải thể"; xử lý đơn vị con theo phương án đã chọn ở bước 6; cập nhật nhân sự thuộc đơn vị: tất cả hợp đồng đang hiệu lực chuyển thành "Hết hiệu lực", trạng thái hợp đồng nhân sự chuyển thành "Chưa hợp đồng", trạng thái làm việc chuyển thành "Đang chờ xét", xóa liên kết đơn vị công tác khỏi hồ sơ nhân sự.\ |
|                                           | 10. Hệ thống lưu lịch sử thay đổi và hiển thị thông báo "Giải thể thành công".                                                                                                                                                                                                                                                                                                        |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có.                                                                                                                                                                                                                                                                                                                                                                             |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Đơn vị không hợp lệ để giải thể**\                                                                                                                                                                                                                                                                                                                                              |
|                                           | E1.1. Tại bước 2, nếu đơn vị đang ở trạng thái "Giải thể" hoặc "Sáp nhập".\                                                                                                                                                                                                                                                                                                           |
|                                           | E1.2. Hệ thống vô hiệu hóa chức năng và hiển thị thông báo "Đơn vị này không còn hoạt động".\                                                                                                                                                                                                                                                                                         |
|                                           | E1.3. Use case kết thúc.                                                                                                                                                                                                                                                                                                                                                              |
|                                           |                                                                                                                                                                                                                                                                                                                                                                                       |
|                                           | **E2: Dữ liệu không hợp lệ**\                                                                                                                                                                                                                                                                                                                                                         |
|                                           | E2.1. Tại bước 8, nếu thiếu thông tin bắt buộc, ngày hiệu lực sai định dạng hoặc chưa đính kèm file Quyết định.\                                                                                                                                                                                                                                                                      |
|                                           | E2.2. Hệ thống chặn thao tác lưu, đánh dấu các trường bị lỗi và yêu cầu nhập lại.\                                                                                                                                                                                                                                                                                                    |
|                                           | E2.3. Luồng quay lại bước 5.                                                                                                                                                                                                                                                                                                                                                          |
|                                           |                                                                                                                                                                                                                                                                                                                                                                                       |
|                                           | **E3: Chưa xử lý đơn vị con**\                                                                                                                                                                                                                                                                                                                                                        |
|                                           | E3.1. Tại bước 6, nếu đơn vị có đơn vị con nhưng người dùng chọn Tùy chọn B mà không chọn Đơn vị cha mới.\                                                                                                                                                                                                                                                                            |
|                                           | E3.2. Hệ thống hiển thị cảnh báo "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."\                                                                                                                                                                                                                                                                    |
|                                           | E3.3. Luồng quay lại bước 6.                                                                                                                                                                                                                                                                                                                                                          |
|                                           |                                                                                                                                                                                                                                                                                                                                                                                       |
|                                           | **E4: Ràng buộc chức vụ quản lý**\                                                                                                                                                                                                                                                                                                                                                    |
|                                           | E4.1. Tại bước 8, nếu đơn vị đang có nhân sự giữ chức vụ quản lý (ví dụ: Trưởng phòng, Trưởng khoa).\                                                                                                                                                                                                                                                                                 |
|                                           | E4.2. Hệ thống chặn thao tác và hiển thị thông báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể."\                                                                                                                                                                                                                                           |
|                                           | E4.3. Use case kết thúc.                                                                                                                                                                                                                                                                                                                                                              |
|                                           |                                                                                                                                                                                                                                                                                                                                                                                       |
|                                           | **E5: Hủy thao tác**\                                                                                                                                                                                                                                                                                                                                                                 |
|                                           | E5.1. Trước bước 7, người dùng chọn "Hủy".\                                                                                                                                                                                                                                                                                                                                           |
|                                           | E5.2. Hệ thống quay lại sơ đồ cơ cấu tổ chức.\                                                                                                                                                                                                                                                                                                                                        |
|                                           | E5.3. Use case kết thúc.                                                                                                                                                                                                                                                                                                                                                              |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+


**Ràng buộc dữ liệu (Business Rules)**

| Mã | Trường dữ liệu | Ràng buộc | Thông báo khi vi phạm |
| :--- | :--- | :--- | :--- |
| BR1 | Đơn vị cần giải thể | Đang ở trạng thái "Đang hoạt động" | "Đơn vị này không còn hoạt động" |
| BR2 | Phương án xử lý đơn vị con | Nếu đơn vị có đơn vị con đang hoạt động: bắt buộc chọn Tùy chọn A hoặc B; với Tùy chọn B phải chọn đơn vị cha mới đang hoạt động, không phải đơn vị nút, không phải chính đơn vị hoặc đơn vị trực thuộc của nó | "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể." |
| BR3 | Ngày hiệu lực, Ngày quyết định | Bắt buộc; là ngày tồn tại trên lịch (dd/mm/yyyy), với phần ngày: `1 ≤ ngày ≤ số ngày của tháng` (tháng 02/2026: `1 ≤ ngày ≤ 28`) | "Ngày hiệu lực không được để trống" / "Ngày hiệu lực không hợp lệ" (tương tự với Ngày quyết định) |
| BR4 | Số quyết định | Bắt buộc; sau khi bỏ khoảng trắng đầu/cuối: `1 ≤ độ dài ≤ 50` ký tự | "Số quyết định không được để trống" / "Số quyết định không được vượt quá 50 ký tự" |
| BR5 | File quyết định | Bắt buộc đính kèm | "Vui lòng đính kèm file quyết định" |
| BR6 | Lý do | Bắt buộc; một trong: Giải thể, Tái cơ cấu, Khác | "Vui lòng chọn lý do giải thể" |
| BR7 | Chức vụ quản lý | Không còn nhân sự giữ chức vụ quản lý tại đơn vị (kể cả các đơn vị con bị giải thể theo Tùy chọn A) | "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." |
| BR8 | Thứ tự kiểm tra | BR1 → BR2 → BR3–BR6 → BR7; chỉ báo nhóm lỗi đầu tiên gặp | – |


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.10: GIẢI THỂ ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Phụ trách: Nguyễn Hải Ninh (2351170609)*

**a) Phân tích đặc tả và lựa chọn kỹ thuật**

| Chi tiết trong đặc tả | Đặc điểm của chi tiết | Kỹ thuật áp dụng |
| :--- | :--- | :--- |
| Bước 2, 6, 8 và E1–E4: bốn kiểm tra BR1, BR2, BR3–BR6, BR7 theo thứ tự BR8, mỗi kiểm tra sai cho một thông báo khác nhau | Nhiều điều kiện logic cùng quyết định hành động | Bảng quyết định |
| Bước 6 và E3: không có đơn vị con / Tùy chọn A / Tùy chọn B có hoặc chưa có đơn vị cha mới (BR2) | Tập giá trị không có thứ tự, chia lớp hợp lệ / không hợp lệ | Phân vùng tương đương (P1–P4) |
| BR4: `1 ≤ độ dài Số quyết định ≤ 50` | Miền giá trị có thứ tự (số ký tự), có cận dưới và cận trên | Phân tích giá trị biên |
| Bước 5, E2 "ngày hiệu lực sai định dạng" và BR3: `1 ≤ ngày ≤ số ngày của tháng` | Miền giá trị có thứ tự (ngày trong tháng), có hai cận | Phân tích giá trị biên |
| BR5, BR6: File có / chưa đính kèm, Lý do thuộc 3 giá trị | Tập không có thứ tự | Phân vùng tương đương (lớp bỏ trống ở TC_UC1.10_03) |
| Đơn vị chỉ chuyển một chiều "Đang hoạt động" → "Giải thể"; trạng thái nguồn không hợp lệ đã là điều kiện C1 | Chỉ một sự kiện chuyển, không có chuỗi trạng thái | Không lập sơ đồ chuyển trạng thái riêng; chuyển này được phủ bởi R1 và R5 của bảng quyết định |

**b) Bảng quyết định**

- **C1:** Đơn vị đang "Đang hoạt động". **C2:** Phương án xử lý đơn vị con hợp lệ (không có con; hoặc Tùy chọn A; hoặc Tùy chọn B đã chọn đơn vị cha mới). **C3:** Thông tin bắt buộc đầy đủ, hợp lệ. **C4:** Đơn vị có nhân sự giữ chức vụ quản lý.
- **A1:** Vô hiệu hóa, báo "Đơn vị này không còn hoạt động" (E1). **A2:** Cảnh báo chọn đơn vị quản lý mới (E3). **A3:** Chặn lưu, đánh dấu trường lỗi (E2). **A4:** Yêu cầu bãi nhiệm chức vụ quản lý trước (E4). **A5:** Giải thể thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | T | F |
| Hành động | A1 | A2 | A3 | A4 | A5 |
| Ca kiểm thử | TC_05 | TC_02 | TC_03 | TC_04 | TC_01 |

*Kiểm tra đầy đủ:* R1 = 8, R2 = 4, R3 = 2, R4 = 1, R5 = 1 → tổng 16 = 2⁴.

*EP cho C2:* hợp lệ P1 không có con, P2 Tùy chọn A, P3 Tùy chọn B có đơn vị cha mới; không hợp lệ P4 Tùy chọn B chưa chọn đơn vị cha mới.

**c) Giá trị biên độ dài Số quyết định và ngày của Ngày hiệu lực**

*Ràng buộc sinh ra biên:* BR4 `1 ≤ độ dài Số quyết định ≤ 50` là khoảng **đóng** (dấu `≤` nên 1 và 50 đều hợp lệ) trên miền **số nguyên** (đếm ký tự), bước 1 ký tự, nên `min` = 1, `max` = 50; `nom` = `(1 + 50) / 2 = 25,5`, làm tròn xuống 25. BR3 với phần ngày của Ngày hiệu lực là khoảng **đóng** `1 ≤ ngày ≤ số ngày của tháng`, bước 1 ngày; cố định tháng/năm là `02/2026` (năm không nhuận, 28 ngày — cùng tháng với dữ liệu lỗi `31/02/2026` của đặc tả E2) nên `min` = 01, `max` = 28, `nom` = `(1 + 28) / 2 = 14,5`, làm tròn xuống 14. Có hai biến có biên (n = 2): X1 = độ dài Số quyết định, X2 = ngày của Ngày hiệu lực. Ngày quyết định chịu cùng BR3 nhưng được giữ hợp lệ; phương án đơn vị con, File, Lý do là tập không có thứ tự nên không có biên.

*Biến X1 – độ dài Số quyết định (BR4):*

| Ký hiệu | Cách xác định từ BR4 | Độ dài | Thuộc miền BR4 | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :---: | :---: | :--- | :--- |
| min- | `min − 1` | 0 | Không | Lỗi BR4 (để trống) | TC_UC1.10_03 (Lần 1) |
| min | Cận dưới của BR4: `7` | 1 | Có | Giải thể thành công | TC_UC1.10_01 (Lần 2) |
| min+ | `min + 1`: `75` | 2 | Có | Giải thể thành công | TC_UC1.10_01 (Lần 3) |
| nom | `(1 + 50) / 2`, làm tròn xuống: `1250/QĐ-ĐHTL-TCCB-GT-2026` | 25 | Có | Giải thể thành công | TC_UC1.10_01 (Lần 1) |
| max- | `max − 1`: nom + 24 ký tự `X` | 49 | Có | Giải thể thành công | TC_UC1.10_01 (Lần 4) |
| max | Cận trên của BR4: nom + 25 ký tự `X` | 50 | Có | Giải thể thành công | TC_UC1.10_01 (Lần 5) |
| max+ | `max + 1`: nom + 26 ký tự `X` | 51 | Không | Lỗi BR4 (quá 50 ký tự) | TC_UC1.10_03 (Lần 5) |

*Biến X2 – ngày của Ngày hiệu lực, tháng 02/2026 (BR3):*

| Ký hiệu | Cách xác định từ BR3 | Ngày hiệu lực | Thuộc miền BR3 | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :---: | :---: | :--- | :--- |
| min- | `min − 1` | `00/02/2026` | Không | Lỗi BR3 | TC_UC1.10_03 (Lần 3) |
| min | Cận dưới của BR3 | `01/02/2026` | Có | Giải thể thành công | TC_UC1.10_01 (Lần 2) |
| min+ | `min + 1` | `02/02/2026` | Có | Giải thể thành công | TC_UC1.10_01 (Lần 3) |
| nom | `(1 + 28) / 2`, làm tròn xuống | `14/02/2026` | Có | Giải thể thành công | TC_UC1.10_01 (Lần 1) |
| max- | `max − 1` | `27/02/2026` | Có | Giải thể thành công | TC_UC1.10_01 (Lần 4) |
| max | Cận trên của BR3 (số ngày của tháng 02/2026) | `28/02/2026` | Có | Giải thể thành công | TC_UC1.10_01 (Lần 5) |
| max+ | `max + 1` | `29/02/2026` | Không | Lỗi BR3 | TC_UC1.10_03 (Lần 4) |

- Biên thường: 4n + 1 = 9 giá trị (ca nom chung là Lần 1; X1 lấy 1, 2, 49, 50; X2 lấy 01, 02, 27, 28). Biên mạnh: 6n = 12 giá trị, thêm min- và max+ của mỗi biến (độ dài 0, 51; ngày `00/02/2026`, `29/02/2026`).
- Giá trị trong miền của X1 và X2 được ghép cùng một lần (cùng kết quả "giải thể thành công"); giá trị ngoài miền được thử riêng từng biến ở TC_UC1.10_03.
- Các biến còn lại giữ giá trị hợp lệ của bộ D khi thử biên: Ngày quyết định `01/02/2026`, File `QD_1250_GiaiThe.pdf`, Lý do `Giải thể`, đơn vị không có nhân sự giữ chức vụ quản lý.

**d) Bảng ca kiểm thử**

*Bộ dữ liệu hợp lệ D (dùng chung):* Ngày hiệu lực `14/02/2026`; Số quyết định `1250/QĐ-ĐHTL-TCCB-GT-2026` (25 ký tự); Ngày quyết định `01/02/2026`; File đính kèm `QD_1250_GiaiThe.pdf`; Lý do `Giải thể`.

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.10_01** | Giải thể thành công theo từng phương án xử lý đơn vị con (giá trị danh nghĩa và biên hợp lệ) | Bảng QĐ (R5), EP (P1, P2, P3), BVA (nom, min, min+, max-, max) | Tiền đề: "Bộ môn Tin học ứng dụng" không có đơn vị con, có 2 nhân sự không giữ chức vụ quản lý, HĐ "Còn hiệu lực".<br>1. Chọn đơn vị → "Giải thể đơn vị"; với "Khoa Môi trường" kiểm tra cảnh báo danh sách đơn vị con.<br>2. Nhập D (thay Số QĐ, Ngày hiệu lực theo từng lần), chọn phương án (nếu có), nhấn "Lưu xác nhận"; khôi phục dữ liệu đơn vị và nhân sự về tiền đề trước mỗi lần từ lần 2. | Lần 1 (nom): `Bộ môn Tin học ứng dụng` (không có con), D<br>Lần 2 (min): `Khoa Môi trường`, `Tùy chọn A`; Số QĐ `7` (1 ký tự), Ngày hiệu lực `01/02/2026`<br>Lần 3 (min+): `Khoa Môi trường`, `Tùy chọn B`, đơn vị cha mới `Khoa Kỹ thuật tài nguyên nước`; Số QĐ `75` (2 ký tự), Ngày hiệu lực `02/02/2026`<br>Lần 4 (max-): `Bộ môn Tin học ứng dụng`; Số QĐ `1250/QĐ-ĐHTL-TCCB-GT-2026` + 24 ký tự `X` (49 ký tự), Ngày hiệu lực `27/02/2026`<br>Lần 5 (max): `Bộ môn Tin học ứng dụng`; Số QĐ `1250/QĐ-ĐHTL-TCCB-GT-2026` + 25 ký tự `X` (50 ký tự), Ngày hiệu lực `28/02/2026` | Lần 1, 4, 5: báo "Giải thể thành công"; đơn vị "Giải thể"; 2 nhân sự: HĐ "Hết hiệu lực", "Chưa hợp đồng", "Đang chờ xét", mất liên kết đơn vị; lịch sử lưu đúng Số QĐ (đủ 25/49/50 ký tự) và Ngày hiệu lực đã nhập.<br>Lần 2: biểu mẫu cảnh báo 2 đơn vị con; sau khi lưu, "Khoa Môi trường" và 2 bộ môn con đều "Giải thể".<br>Lần 3: "Khoa Môi trường" chuyển "Giải thể"; 2 bộ môn con vẫn "Đang hoạt động", hiển thị dưới "Khoa Kỹ thuật tài nguyên nước". |
| **TC_UC1.10_02** | Tùy chọn B nhưng không chọn đơn vị cha mới | Bảng QĐ (R2), EP (P4) | 1. Chọn "Khoa Môi trường" → "Giải thể đơn vị".<br>2. Nhập D, chọn Tùy chọn B, để trống đơn vị cha mới.<br>3. Nhấn "Lưu xác nhận". | Dữ liệu: D<br>Phương án: `Tùy chọn B`<br>Đơn vị cha mới: *(trống)* | Cảnh báo "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể." (E3); đơn vị chưa bị giải thể. |
| **TC_UC1.10_03** | Thiếu, sai hoặc vượt biên thông tin bắt buộc | Bảng QĐ (R3), BVA (min-, max+) | 1. Mở biểu mẫu giải thể "Bộ môn Tin học ứng dụng", nhập D, mỗi lần chỉ thay một trường như cột Dữ liệu.<br>2. Nhấn "Lưu xác nhận". | Lần 1: lần lượt bỏ trống Ngày hiệu lực, Số QĐ (0 ký tự), Ngày QĐ, File, Lý do<br>Lần 2: Ngày hiệu lực `31/02/2026`<br>Lần 3: Ngày hiệu lực `00/02/2026`<br>Lần 4: Ngày hiệu lực `29/02/2026`<br>Lần 5: Số QĐ `1250/QĐ-ĐHTL-TCCB-GT-2026` + 26 ký tự `X` (51 ký tự) | Mỗi lần: chặn lưu, đánh dấu đúng trường lỗi, yêu cầu nhập lại (E2) — lần 1 báo trường bị trống, lần 2–4 báo "Ngày hiệu lực không hợp lệ", lần 5 báo "Số quyết định không được vượt quá 50 ký tự"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_04** | Đơn vị có nhân sự giữ chức vụ quản lý | Bảng QĐ (R4) | Tiền đề: "Khoa Kinh tế" có nhân sự giữ chức vụ "Trưởng khoa".<br>1. Mở biểu mẫu giải thể "Khoa Kinh tế".<br>2. Nhập D, nhấn "Lưu xác nhận". | Đơn vị: `Khoa Kinh tế`<br>Dữ liệu: D | Chặn thao tác, báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." (E4); đơn vị, nhân sự không đổi. |
| **TC_UC1.10_05** | Giải thể đơn vị không còn hoạt động | Bảng QĐ (R1) | 1. Chọn đơn vị trên cây.<br>2. Quan sát chức năng "Giải thể đơn vị". | Lần 1: `Trung tâm Tin học` (Giải thể)<br>Lần 2: `Phòng Quản trị` (Sáp nhập) | Chức năng bị vô hiệu hóa, báo "Đơn vị này không còn hoạt động" (E1). |


**1.12. Use Case: Sáp nhập đơn vị tổ chức nhân sự**

+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Sáp nhập đơn vị tổ chức nhân sự                                                                                                                                                                                                                                                                                                 |
+===========================================+=================================================================================================================================================================================================================================================================================================================================+
| Tác nhân chính                            | Quản trị viên, Phòng TCCB                                                                                                                                                                                                                                                                                                       |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Cho phép Quản trị viên hoặc Phòng TCCB sáp nhập một đơn vị tổ chức vào đơn vị nhận sáp nhập, chuyển nhân sự và đơn vị con trực thuộc sang đơn vị nhận.                                                                                                                                                                          |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                                                                                                                                                                                        |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Người dùng chọn chức năng "Sáp nhập" đối với một đơn vị tại menu "Cơ cấu tổ chức".                                                                                                                                                                                                                                              |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đã đăng nhập hệ thống với vai trò Quản trị viên hoặc Phòng TCCB. Đơn vị tổ chức cần sáp nhập đã tồn tại và đang ở trạng thái "Đang hoạt động".                                                                                                                                                                       |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Trạng thái đơn vị là "Sáp nhập"; nhân sự được chuyển sang đơn vị nhận sáp nhập với trạng thái hợp đồng và trạng thái làm việc giữ nguyên; đơn vị con trực thuộc được chuyển sang làm đơn vị con của đơn vị nhận sáp nhập; lịch sử thay đổi được ghi nhận.                                                                       |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Việc sáp nhập không được thực hiện do vi phạm ràng buộc nghiệp vụ hoặc dữ liệu không hợp lệ.                                                                                                                                                                                                                                    |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Hệ thống hiển thị sơ đồ cây cơ cấu tổ chức hiện tại.\                                                                                                                                                                                                                                                                       |
|                                           | 2. Người dùng chọn một đơn vị đang ở trạng thái "Đang hoạt động".\                                                                                                                                                                                                                                                              |
|                                           | 3. Người dùng chọn chức năng "Sáp nhập đơn vị".\                                                                                                                                                                                                                                                                                |
|                                           | 4. Hệ thống hiển thị biểu mẫu sáp nhập, đồng thời hiển thị danh sách đơn vị con trực thuộc (nếu có).\                                                                                                                                                                                                                           |
|                                           | 5. Người dùng nhập thông tin bắt buộc: Ngày hiệu lực; Quyết định (Số quyết định, Ngày quyết định, File đính kèm); Lý do; Đơn vị nhận sáp nhập (chọn từ danh sách đơn vị đang hoạt động).\                                                                                                                                       |
|                                           | 6. Hệ thống tự động thiết lập chuyển toàn bộ đơn vị con trực thuộc sang làm đơn vị con của Đơn vị nhận sáp nhập.\                                                                                                                                                                                                               |
|                                           | 7. Người dùng nhấn "Lưu xác nhận".\                                                                                                                                                                                                                                                                                             |
|                                           | 8. Hệ thống kiểm tra tính hợp lệ dữ liệu đầu vào.\                                                                                                                                                                                                                                                                              |
|                                           | 9. Hệ thống thực hiện sáp nhập: cập nhật trạng thái đơn vị thành "Sáp nhập"; cập nhật đơn vị quản lý cấp trên của đơn vị con sang Đơn vị nhận sáp nhập; chuyển toàn bộ nhân sự sang Đơn vị nhận sáp nhập (trạng thái hợp đồng giữ nguyên, trạng thái làm việc giữ nguyên "Đang công tác", thông tin đơn vị mới được cập nhật).\ |
|                                           | 10. Hệ thống lưu lịch sử thay đổi và hiển thị thông báo "Sáp nhập thành công".                                                                                                                                                                                                                                                  |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có.                                                                                                                                                                                                                                                                                                                       |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Đơn vị không hợp lệ để sáp nhập**\                                                                                                                                                                                                                                                                                        |
|                                           | E1.1. Tại bước 2, nếu đơn vị đang ở trạng thái "Giải thể" hoặc "Sáp nhập".\                                                                                                                                                                                                                                                     |
|                                           | E1.2. Hệ thống vô hiệu hóa chức năng và hiển thị thông báo "Đơn vị này không còn hoạt động".\                                                                                                                                                                                                                                   |
|                                           | E1.3. Use case kết thúc.                                                                                                                                                                                                                                                                                                        |
|                                           |                                                                                                                                                                                                                                                                                                                                 |
|                                           | **E2: Dữ liệu không hợp lệ**\                                                                                                                                                                                                                                                                                                   |
|                                           | E2.1. Tại bước 8, nếu thiếu thông tin bắt buộc, ngày hiệu lực sai định dạng hoặc chưa đính kèm file Quyết định.\                                                                                                                                                                                                                |
|                                           | E2.2. Hệ thống chặn thao tác lưu, đánh dấu các trường bị lỗi và yêu cầu nhập lại.\                                                                                                                                                                                                                                              |
|                                           | E2.3. Luồng quay lại bước 5.                                                                                                                                                                                                                                                                                                    |
|                                           |                                                                                                                                                                                                                                                                                                                                 |
|                                           | **E3: Ràng buộc chức vụ quản lý**\                                                                                                                                                                                                                                                                                              |
|                                           | E3.1. Tại bước 8, nếu đơn vị đang có nhân sự giữ chức vụ quản lý (ví dụ: Trưởng phòng, Trưởng khoa).\                                                                                                                                                                                                                           |
|                                           | E3.2. Hệ thống chặn thao tác và hiển thị thông báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập."\                                                                                                                                                                                     |
|                                           | E3.3. Use case kết thúc.                                                                                                                                                                                                                                                                                                        |
|                                           |                                                                                                                                                                                                                                                                                                                                 |
|                                           | **E4: Hủy thao tác**\                                                                                                                                                                                                                                                                                                           |
|                                           | E4.1. Trước bước 7, người dùng chọn "Hủy".\                                                                                                                                                                                                                                                                                     |
|                                           | E4.2. Hệ thống quay lại sơ đồ cơ cấu tổ chức.\                                                                                                                                                                                                                                                                                  |
|                                           | E4.3. Use case kết thúc.                                                                                                                                                                                                                                                                                                        |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+


**Ràng buộc dữ liệu (Business Rules)**

| Mã | Trường dữ liệu | Ràng buộc | Thông báo khi vi phạm |
| :--- | :--- | :--- | :--- |
| BR1 | Đơn vị cần sáp nhập | Đang ở trạng thái "Đang hoạt động" | "Đơn vị này không còn hoạt động" |
| BR2 | Ngày hiệu lực, Ngày quyết định | Bắt buộc; là ngày tồn tại trên lịch (dd/mm/yyyy), với phần ngày: `1 ≤ ngày ≤ số ngày của tháng` (tháng 02/2026: `1 ≤ ngày ≤ 28`) | "Ngày hiệu lực không được để trống" / "Ngày hiệu lực không hợp lệ" (tương tự với Ngày quyết định) |
| BR3 | Số quyết định | Bắt buộc; sau khi bỏ khoảng trắng đầu/cuối: `1 ≤ độ dài ≤ 50` ký tự | "Số quyết định không được để trống" / "Số quyết định không được vượt quá 50 ký tự" |
| BR4 | File quyết định | Bắt buộc đính kèm | "Vui lòng đính kèm file quyết định" |
| BR5 | Lý do | Bắt buộc; một trong: Sáp nhập, Tái cơ cấu, Khác | "Vui lòng chọn lý do sáp nhập" |
| BR6 | Đơn vị nhận sáp nhập | Bắt buộc; đang hoạt động, không phải đơn vị nút, không phải chính đơn vị hoặc đơn vị trực thuộc của nó | "Đơn vị nhận sáp nhập không được để trống" / "Đơn vị nhận sáp nhập không còn hoạt động" / "Đơn vị nhận sáp nhập là đơn vị nút, không thể nhận đơn vị trực thuộc" / "Đơn vị nhận sáp nhập không được là chính đơn vị này hoặc đơn vị trực thuộc" |
| BR7 | Chức vụ quản lý | Không còn nhân sự giữ chức vụ quản lý tại đơn vị | "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." |
| BR8 | Thứ tự kiểm tra | BR1 → BR2–BR6 → BR7; chỉ báo nhóm lỗi đầu tiên gặp | – |


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.12: SÁP NHẬP ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Phụ trách: Nguyễn Hải Ninh (2351170609)*

**a) Phân tích đặc tả và lựa chọn kỹ thuật**

| Chi tiết trong đặc tả | Đặc điểm của chi tiết | Kỹ thuật áp dụng |
| :--- | :--- | :--- |
| Bước 2, 8 và E1–E3: ba kiểm tra BR1, BR2–BR6, BR7 theo thứ tự BR8, mỗi kiểm tra sai cho một thông báo khác nhau | Nhiều điều kiện logic cùng quyết định hành động | Bảng quyết định |
| Bước 5 và E2: mỗi trường bắt buộc có nhập / để trống, File có / chưa đính kèm, Lý do thuộc 3 giá trị (BR4, BR5) | Tập giá trị không có thứ tự, chia lớp hợp lệ / không hợp lệ | Phân vùng tương đương |
| BR6: Đơn vị nhận chọn từ danh sách đơn vị đang hoạt động | Tập không có thứ tự; danh sách chọn đã loại đơn vị không hoạt động nên lớp không hợp lệ còn lại là để trống | Phân vùng tương đương (lớp trống ở TC_UC1.12_04) |
| BR3: `1 ≤ độ dài Số quyết định ≤ 50` | Miền giá trị có thứ tự (số ký tự), có cận dưới và cận trên | Phân tích giá trị biên |
| Bước 5, E2 "ngày hiệu lực sai định dạng" và BR2: `1 ≤ ngày ≤ số ngày của tháng` | Miền giá trị có thứ tự (ngày trong tháng), có hai cận | Phân tích giá trị biên |
| Đơn vị chỉ chuyển một chiều "Đang hoạt động" → "Sáp nhập"; trạng thái nguồn không hợp lệ đã là điều kiện C1 | Chỉ một sự kiện chuyển, không có chuỗi trạng thái | Không lập sơ đồ chuyển trạng thái riêng; chuyển này được phủ bởi R1 và R4 của bảng quyết định |

**b) Bảng quyết định**

- **C1:** Đơn vị đang "Đang hoạt động". **C2:** Thông tin bắt buộc đầy đủ, hợp lệ. **C3:** Đơn vị có nhân sự giữ chức vụ quản lý.
- **A1:** Báo "Đơn vị này không còn hoạt động" (E1). **A2:** Chặn lưu, đánh dấu trường lỗi (E2). **A3:** Yêu cầu bãi nhiệm chức vụ quản lý trước (E3). **A4:** Sáp nhập thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | T | F |
| Hành động | A1 | A2 | A3 | A4 |
| Ca kiểm thử | TC_05 | TC_04 | TC_03 | TC_01, TC_02 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → tổng 8 = 2³.

*EP cho C2:* mỗi trường bắt buộc có lớp hợp lệ (có nhập, đúng định dạng) và lớp không hợp lệ (để trống; riêng Ngày hiệu lực thêm lớp sai định dạng, File thêm lớp chưa đính kèm).

**c) Giá trị biên độ dài Số quyết định và ngày của Ngày hiệu lực**

*Ràng buộc sinh ra biên:* BR3 `1 ≤ độ dài Số quyết định ≤ 50` là khoảng **đóng** (dấu `≤` nên 1 và 50 đều hợp lệ) trên miền **số nguyên** (đếm ký tự), bước 1 ký tự, nên `min` = 1, `max` = 50; `nom` = `(1 + 50) / 2 = 25,5`, làm tròn xuống 25. BR2 với phần ngày của Ngày hiệu lực là khoảng **đóng** `1 ≤ ngày ≤ số ngày của tháng`, bước 1 ngày; cố định tháng/năm là `02/2026` (năm không nhuận, 28 ngày — cùng tháng với dữ liệu lỗi `30/02/2026` ở TC_UC1.12_04) nên `min` = 01, `max` = 28, `nom` = `(1 + 28) / 2 = 14,5`, làm tròn xuống 14. Có hai biến có biên (n = 2): X1 = độ dài Số quyết định, X2 = ngày của Ngày hiệu lực. Ngày quyết định chịu cùng BR2 nhưng được giữ hợp lệ; File, Lý do, Đơn vị nhận là tập không có thứ tự nên không có biên.

*Biến X1 – độ dài Số quyết định (BR3):*

| Ký hiệu | Cách xác định từ BR3 | Độ dài | Thuộc miền BR3 | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :---: | :---: | :--- | :--- |
| min- | `min − 1` | 0 | Không | Lỗi BR3 (để trống) | TC_UC1.12_04 (Lần 1) |
| min | Cận dưới của BR3: `8` | 1 | Có | Sáp nhập thành công | TC_UC1.12_01 (Lần 2) |
| min+ | `min + 1`: `85` | 2 | Có | Sáp nhập thành công | TC_UC1.12_01 (Lần 3) |
| nom | `(1 + 50) / 2`, làm tròn xuống: `2150/QĐ-ĐHTL-TCCB-SN-2026` | 25 | Có | Sáp nhập thành công | TC_UC1.12_01 (Lần 1) |
| max- | `max − 1`: nom + 24 ký tự `X` | 49 | Có | Sáp nhập thành công | TC_UC1.12_02 (Lần 1) |
| max | Cận trên của BR3: nom + 25 ký tự `X` | 50 | Có | Sáp nhập thành công | TC_UC1.12_02 (Lần 2) |
| max+ | `max + 1`: nom + 26 ký tự `X` | 51 | Không | Lỗi BR3 (quá 50 ký tự) | TC_UC1.12_04 (Lần 6) |

*Biến X2 – ngày của Ngày hiệu lực, tháng 02/2026 (BR2):*

| Ký hiệu | Cách xác định từ BR2 | Ngày hiệu lực | Thuộc miền BR2 | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :---: | :---: | :--- | :--- |
| min- | `min − 1` | `00/02/2026` | Không | Lỗi BR2 | TC_UC1.12_04 (Lần 4) |
| min | Cận dưới của BR2 | `01/02/2026` | Có | Sáp nhập thành công | TC_UC1.12_01 (Lần 2) |
| min+ | `min + 1` | `02/02/2026` | Có | Sáp nhập thành công | TC_UC1.12_01 (Lần 3) |
| nom | `(1 + 28) / 2`, làm tròn xuống | `14/02/2026` | Có | Sáp nhập thành công | TC_UC1.12_01 (Lần 1) |
| max- | `max − 1` | `27/02/2026` | Có | Sáp nhập thành công | TC_UC1.12_02 (Lần 1) |
| max | Cận trên của BR2 (số ngày của tháng 02/2026) | `28/02/2026` | Có | Sáp nhập thành công | TC_UC1.12_02 (Lần 2) |
| max+ | `max + 1` | `29/02/2026` | Không | Lỗi BR2 | TC_UC1.12_04 (Lần 5) |

- Biên thường: 4n + 1 = 9 giá trị (ca nom chung là TC_UC1.12_01 Lần 1; X1 lấy 1, 2, 49, 50; X2 lấy 01, 02, 27, 28). Biên mạnh: 6n = 12 giá trị, thêm min- và max+ của mỗi biến (độ dài 0, 51; ngày `00/02/2026`, `29/02/2026`).
- Giá trị trong miền của X1 và X2 được ghép cùng một lần (cùng kết quả "sáp nhập thành công"); giá trị ngoài miền được thử riêng từng biến ở TC_UC1.12_04.
- Các biến còn lại giữ giá trị hợp lệ của bộ D khi thử biên: Ngày quyết định `01/02/2026`, File `QD_2150_SapNhap.pdf`, Lý do `Sáp nhập`, Đơn vị nhận đang hoạt động, đơn vị không có nhân sự giữ chức vụ quản lý.

**d) Bảng ca kiểm thử**

*Bộ dữ liệu hợp lệ D (dùng chung):* Ngày hiệu lực `14/02/2026`; Số quyết định `2150/QĐ-ĐHTL-TCCB-SN-2026` (25 ký tự); Ngày quyết định `01/02/2026`; File đính kèm `QD_2150_SapNhap.pdf`; Lý do `Sáp nhập`; Đơn vị nhận sáp nhập `Phòng Hành chính`.

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.12_01** | Sáp nhập đơn vị hợp lệ, không có đơn vị con (giá trị danh nghĩa và biên dưới hợp lệ) | Bảng QĐ (R4), BVA (nom, min, min+) | Tiền đề: "Phòng Thiết bị" có 2 nhân sự HĐ "Còn hiệu lực", "Đang công tác", không ai giữ chức vụ quản lý.<br>1. Chọn "Phòng Thiết bị" → "Sáp nhập đơn vị".<br>2. Nhập D (thay Số QĐ, Ngày hiệu lực theo từng lần), nhấn "Lưu xác nhận"; khôi phục dữ liệu về tiền đề trước lần 2 và lần 3. | Đơn vị: `Phòng Thiết bị`<br>Lần 1 (nom): D<br>Lần 2 (min): Số QĐ `8` (1 ký tự), Ngày hiệu lực `01/02/2026`<br>Lần 3 (min+): Số QĐ `85` (2 ký tự), Ngày hiệu lực `02/02/2026` | Cả ba lần báo "Sáp nhập thành công"; đơn vị chuyển "Sáp nhập"; 2 nhân sự chuyển sang "Phòng Hành chính", giữ nguyên trạng thái HĐ và "Đang công tác"; lịch sử được ghi đúng Số QĐ và Ngày hiệu lực đã nhập. |
| **TC_UC1.12_02** | Sáp nhập đơn vị có đơn vị con (biên trên hợp lệ) | Bảng QĐ (R4), BVA (max-, max) | Tiền đề: "Khoa Cơ khí" có 2 đơn vị con "Bộ môn Kỹ thuật cơ khí", "Bộ môn Ô tô"; không ai giữ chức vụ quản lý.<br>1. Chọn "Khoa Cơ khí" → "Sáp nhập đơn vị", kiểm tra danh sách đơn vị con.<br>2. Nhập D với đơn vị nhận khác (thay Số QĐ, Ngày hiệu lực theo từng lần), nhấn "Lưu xác nhận"; khôi phục dữ liệu về tiền đề trước lần 2. | Đơn vị nhận: `Khoa Điện - Điện tử`<br>Lần 1 (max-): Số QĐ `2150/QĐ-ĐHTL-TCCB-SN-2026` + 24 ký tự `X` (49 ký tự), Ngày hiệu lực `27/02/2026`<br>Lần 2 (max): Số QĐ `2150/QĐ-ĐHTL-TCCB-SN-2026` + 25 ký tự `X` (50 ký tự), Ngày hiệu lực `28/02/2026` | Cả hai lần: biểu mẫu hiển thị 2 đơn vị con; sau khi lưu, "Khoa Cơ khí" chuyển "Sáp nhập", 2 bộ môn nằm dưới "Khoa Điện - Điện tử" trên cây; lịch sử lưu đủ 49/50 ký tự Số QĐ. |
| **TC_UC1.12_03** | Đơn vị có nhân sự giữ chức vụ quản lý | Bảng QĐ (R3) | Tiền đề: "Phòng Đào tạo" có nhân sự giữ chức vụ "Trưởng phòng".<br>1. Mở biểu mẫu sáp nhập "Phòng Đào tạo".<br>2. Nhập D, nhấn "Lưu xác nhận". | Đơn vị: `Phòng Đào tạo`<br>Dữ liệu: D | Chặn thao tác, báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." (E3); dữ liệu không đổi. |
| **TC_UC1.12_04** | Thiếu, sai hoặc vượt biên thông tin bắt buộc | Bảng QĐ (R2), EP, BVA (min-, max+) | 1. Mở biểu mẫu sáp nhập "Phòng Thiết bị".<br>2. Nhập D, mỗi lần chỉ thay một trường như cột Dữ liệu.<br>3. Nhấn "Lưu xác nhận". | Lần 1: lần lượt bỏ trống Ngày hiệu lực, Số QĐ (0 ký tự), Ngày QĐ, Lý do, Đơn vị nhận<br>Lần 2: Ngày hiệu lực `30/02/2026`<br>Lần 3: File *(không đính kèm)*<br>Lần 4: Ngày hiệu lực `00/02/2026`<br>Lần 5: Ngày hiệu lực `29/02/2026`<br>Lần 6: Số QĐ `2150/QĐ-ĐHTL-TCCB-SN-2026` + 26 ký tự `X` (51 ký tự) | Mỗi lần: chặn lưu, đánh dấu đúng trường bị thiếu hoặc lỗi (E2) — lần 2, 4, 5 báo "Ngày hiệu lực không hợp lệ", lần 6 báo "Số quyết định không được vượt quá 50 ký tự"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_05** | Sáp nhập đơn vị không còn hoạt động | Bảng QĐ (R1) | 1. Chọn đơn vị trên cây.<br>2. Quan sát chức năng "Sáp nhập đơn vị". | Lần 1: `Trung tâm Tin học` (Giải thể)<br>Lần 2: `Phòng Quản trị` (Sáp nhập) | Chức năng bị vô hiệu hóa, báo "Đơn vị này không còn hoạt động" (E1). |

