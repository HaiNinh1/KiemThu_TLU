
﻿**1. Quản lý người dùng, cơ cấu tổ chức (UC 1.1--.12)**

**1.1. Use Case: Đăng nhập**

+-------------------------------------------+----------------------------------------------------------------------------------------------------+
| Tên use case                              | Đăng nhập                                                                                          |
+===========================================+====================================================================================================+
| Tác nhân chính                            | Quản trị viên, Phòng TCCB, Phòng TCKT, Cán bộ nhân sự                                              |
+-------------------------------------------+----------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Cho phép người dùng xác thực và truy cập vào hệ thống dựa trên thông tin tài khoản được cấp.       |
+-------------------------------------------+----------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                           |
+-------------------------------------------+----------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Người dùng truy cập địa chỉ web của hệ thống.                                                      |
+-------------------------------------------+----------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đã được cấp tài khoản.                                                                  |
+-------------------------------------------+----------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Người dùng được chuyển đến trang chủ tương ứng với vai trò.                                        |
+-------------------------------------------+----------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Người dùng không đăng nhập được và vẫn ở màn hình Đăng nhập.                                       |
+-------------------------------------------+----------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Người dùng truy cập địa chỉ web của hệ thống.\                                                 |
|                                           | 2. Hệ thống hiển thị màn hình Đăng nhập.\                                                          |
|                                           | 3. Người dùng nhập Tên đăng nhập (Mã cán bộ) và Mật khẩu.\                                         |
|                                           | 4. Người dùng nhấn nút "Đăng nhập".\                                                               |
|                                           | 5. Hệ thống kiểm tra tính hợp lệ của dữ liệu nhập (không được để trống).\                          |
|                                           | 6. Hệ thống xác thực thông tin tài khoản với cơ sở dữ liệu.\                                       |
|                                           | 7. Hệ thống kiểm tra trạng thái tài khoản (Đang hoạt động / Bị khóa).\                             |
|                                           | 8. Hệ thống xác định vai trò của người dùng.\                                                      |
|                                           | 9. Hệ thống chuyển hướng người dùng đến trang chủ tương ứng.                                       |
+-------------------------------------------+----------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | **A1: Đăng nhập khi đã có phiên hợp lệ**\                                                          |
|                                           | A1.1. Tại bước 1, người dùng truy cập trang Đăng nhập khi đã có phiên đăng nhập hợp lệ.\           |
|                                           | A1.2. Hệ thống tự động chuyển hướng người dùng đến trang chủ tương ứng.\                           |
|                                           | A1.3. Use case kết thúc.                                                                           |
+-------------------------------------------+----------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Sai Tên đăng nhập hoặc Mật khẩu**\                                                           |
|                                           | E1.1. Tại bước 6, hệ thống xác thực thông tin không khớp.\                                         |
|                                           | E1.2. Hệ thống hiển thị thông báo "Tên đăng nhập hoặc mật khẩu không đúng".\                       |
|                                           | E1.3. Luồng quay lại bước 3.                                                                       |
|                                           |                                                                                                    |
|                                           | **E2: Tài khoản bị khóa**\                                                                         |
|                                           | E2.1. Tại bước 7, hệ thống phát hiện tài khoản ở trạng thái "Bị khóa".\                            |
|                                           | E2.2. Hệ thống hiển thị thông báo "Tài khoản của bạn đã bị khóa. Vui lòng liên hệ Quản trị viên".\ |
|                                           | E2.3. Use case kết thúc.                                                                           |
|                                           |                                                                                                    |
|                                           | **E3: Thiếu thông tin đăng nhập**\                                                                 |
|                                           | E3.1. Tại bước 5, hệ thống phát hiện Tên đăng nhập hoặc Mật khẩu bị để trống.\                     |
|                                           | E3.2. Hệ thống hiển thị thông báo "Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu".\               |
|                                           | E3.3. Luồng quay lại bước 3.                                                                       |
+-------------------------------------------+----------------------------------------------------------------------------------------------------+


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.1: ĐĂNG NHẬP

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Bảng quyết định, Phân vùng tương đương (EP)*

**a) Phân vùng tương đương và bảng quyết định**

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Tên đăng nhập (Mã cán bộ) | V1: Mã cán bộ đã được cấp tài khoản | N1: Để trống; N2: Không tồn tại |
| Mật khẩu | V2: Đúng mật khẩu của tài khoản | N3: Để trống; N4: Sai mật khẩu |
| Trạng thái tài khoản | V3: "Đang hoạt động" | N5: "Bị khóa" |

- **C1:** Nhập đủ Tên đăng nhập và Mật khẩu. **C2:** Thông tin khớp CSDL. **C3:** Tài khoản "Đang hoạt động".
- **A1:** Báo "Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu" (E3). **A2:** Báo "Tên đăng nhập hoặc mật khẩu không đúng" (E1). **A3:** Báo "Tài khoản của bạn đã bị khóa..." (E2). **A4:** Chuyển đến trang chủ theo vai trò.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Ca kiểm thử | TC_03 | TC_04, TC_05, TC_07 | TC_06 | TC_01, TC_02 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → tổng 8 = 2³.

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Chưa có phiên đăng nhập; CSDL có các tài khoản `CB001` (Quản trị viên, `Admin@2026`), `CB002` (Phòng TCCB, `Tccb@2026`), `CB004` (Cán bộ nhân sự, `Canbo@2026`) đang hoạt động và `CB005` (Cán bộ nhân sự, `Khoa@2026`) bị khóa.

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.1_01** | Đăng nhập thành công với tài khoản Quản trị viên | EP (V1, V2, V3), Bảng QĐ (R4) | 1. Truy cập địa chỉ web của hệ thống.<br>2. Nhập Tên đăng nhập, Mật khẩu.<br>3. Nhấn "Đăng nhập". | Tên đăng nhập: `CB001`<br>Mật khẩu: `Admin@2026` | Hiển thị màn hình Đăng nhập; sau khi nhấn "Đăng nhập", chuyển đến trang chủ của Quản trị viên. |
| **TC_UC1.1_02** | Đăng nhập thành công với các vai trò khác | EP (V1, V2, V3), Bảng QĐ (R4) | Như TC_UC1.1_01, đăng xuất giữa hai lần. | Lần 1: `CB002` / `Tccb@2026`<br>Lần 2: `CB004` / `Canbo@2026` | Mỗi lần chuyển đúng trang chủ của vai trò Phòng TCCB, Cán bộ nhân sự. |
| **TC_UC1.1_03** | Bỏ trống Tên đăng nhập hoặc Mật khẩu | EP (N1, N3), Bảng QĐ (R1) | 1. Lần lượt để trống từng trường, trường còn lại nhập đúng.<br>2. Nhấn "Đăng nhập". | Lần 1: *(trống)* / `Admin@2026`<br>Lần 2: `CB001` / *(trống)* | Cả hai lần báo "Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu" (E3), vẫn ở màn hình Đăng nhập. |
| **TC_UC1.1_04** | Tên đăng nhập không tồn tại | EP (N2), Bảng QĐ (R2) | Như TC_UC1.1_01, với Tên đăng nhập không tồn tại. | Tên đăng nhập: `CB999`<br>Mật khẩu: `Admin@2026` | Báo "Tên đăng nhập hoặc mật khẩu không đúng" (E1), quay lại bước nhập. |
| **TC_UC1.1_05** | Sai mật khẩu với tài khoản đang hoạt động | EP (N4), Bảng QĐ (R2) | Như TC_UC1.1_01, với mật khẩu sai. | Tên đăng nhập: `CB001`<br>Mật khẩu: `Admin@2025` | Báo "Tên đăng nhập hoặc mật khẩu không đúng" (E1), không đăng nhập được. |
| **TC_UC1.1_06** | Tài khoản bị khóa, mật khẩu đúng | EP (N5), Bảng QĐ (R3) | Như TC_UC1.1_01, với tài khoản bị khóa. | Tên đăng nhập: `CB005`<br>Mật khẩu: `Khoa@2026` | Báo "Tài khoản của bạn đã bị khóa. Vui lòng liên hệ Quản trị viên" (E2); không vào được hệ thống. |
| **TC_UC1.1_07** | Tài khoản bị khóa nhưng nhập sai mật khẩu | Bảng QĐ (R2) | Như TC_UC1.1_01, với tài khoản bị khóa và mật khẩu sai. | Tên đăng nhập: `CB005`<br>Mật khẩu: `Sai@2026` | Báo "Tên đăng nhập hoặc mật khẩu không đúng" (E1), không báo tài khoản bị khóa. |
| **TC_UC1.1_08** | Truy cập trang Đăng nhập khi đã có phiên hợp lệ | Luồng A1 | Tiền đề: đã đăng nhập bằng `CB002`, phiên còn hiệu lực.<br>1. Mở tab mới, nhập địa chỉ trang Đăng nhập. | Tài khoản đang đăng nhập: `CB002` | Không hiển thị biểu mẫu Đăng nhập, tự chuyển đến trang chủ Phòng TCCB (A1). |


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


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.3: ĐỔI MẬT KHẨU

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Bảng quyết định, Phân tích giá trị biên (BVA)*

**a) Bảng quyết định và giá trị biên độ dài Mật khẩu mới**

- **C1:** Mật khẩu hiện tại đúng. **C2:** Mật khẩu mới đạt quy tắc bảo mật. **C3:** Xác nhận khớp Mật khẩu mới. **C4:** Mật khẩu mới khác Mật khẩu hiện tại.
- **A1:** Lỗi Mật khẩu hiện tại không đúng. **A2:** Lỗi không đạt quy tắc bảo mật. **A3:** Lỗi Xác nhận không khớp. **A4:** Lỗi trùng Mật khẩu hiện tại. (A1–A4 thuộc E1.) **A5:** Xác nhận và đổi mật khẩu thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 |
| Ca kiểm thử | TC_02 | TC_04, TC_05 | TC_06 | TC_07 | TC_01, TC_03 |

*Kiểm tra đầy đủ:* R1 = 8, R2 = 4, R3 = 2, R4 = 1, R5 = 1 → tổng 16 = 2⁴.

| Giá trị | min- | min | min+ | nom | max- | max | max+ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Độ dài Mật khẩu mới | 7 | 8 | 9 | 14 | 19 | 20 | 21 |

**b) Bảng ca kiểm thử**

*Giả định:* Quy tắc bảo mật là dài 8–20 ký tự và có ít nhất 1 ký tự đặc biệt.

*Điều kiện chung:* Đăng nhập bằng `CB004` (Cán bộ nhân sự), mật khẩu hiện tại `Canbo@2026`; đang ở biểu mẫu "Đổi mật khẩu".

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.3_01** | Đổi mật khẩu thành công | Bảng QĐ (R5), BVA (nom) | 1. Nhập đủ 3 trường.<br>2. Nhấn "Lưu".<br>3. Xác nhận trên hộp thoại. | Mật khẩu hiện tại: `Canbo@2026`<br>Mật khẩu mới: `Abc@1234567890`<br>Xác nhận: `Abc@1234567890` | Hiển thị yêu cầu xác nhận; sau khi xác nhận báo đổi mật khẩu thành công, lịch sử thay đổi được ghi nhận. |
| **TC_UC1.3_02** | Mật khẩu hiện tại sai hoặc để trống | Bảng QĐ (R1) | Như TC_UC1.3_01, thay Mật khẩu hiện tại. | Lần 1: `Canbo@2025`<br>Lần 2: *(trống)*<br>Mật khẩu mới, Xác nhận: `Abc@1234567890` | Báo lỗi Mật khẩu hiện tại không đúng (E1); không hiện hộp thoại xác nhận, mật khẩu không đổi. |
| **TC_UC1.3_03** | Mật khẩu mới ở biên độ dài hợp lệ | BVA (min, max), Bảng QĐ (R5) | Như TC_UC1.3_01, Xác nhận nhập trùng Mật khẩu mới; khôi phục mật khẩu cũ giữa hai lần. | Lần 1 (8 ký tự): `Abc@1234`<br>Lần 2 (20 ký tự): `Abc@1234567890123456` | Cả hai lần đổi mật khẩu thành công. |
| **TC_UC1.3_04** | Mật khẩu mới ngoài biên độ dài | BVA (min-, max+), Bảng QĐ (R2) | Như TC_UC1.3_01, Xác nhận nhập trùng Mật khẩu mới. | Lần 1 (7 ký tự): `Abc@123`<br>Lần 2 (21 ký tự): `Abc@12345678901234567` | Cả hai lần báo lỗi Mật khẩu mới không đạt quy tắc bảo mật (E1). |
| **TC_UC1.3_05** | Mật khẩu mới không có ký tự đặc biệt | Bảng QĐ (R2) | Như TC_UC1.3_01. | Mật khẩu mới: `Abcd12345`<br>Xác nhận: `Abcd12345` | Báo lỗi Mật khẩu mới không đạt quy tắc bảo mật (E1). |
| **TC_UC1.3_06** | Xác nhận mật khẩu không khớp | Bảng QĐ (R3) | Như TC_UC1.3_01. | Mật khẩu mới: `Abc@1234567890`<br>Xác nhận: `Abc@1234567891` | Báo lỗi Xác nhận mật khẩu không khớp (E1), quay lại bước nhập. |
| **TC_UC1.3_07** | Mật khẩu mới trùng Mật khẩu hiện tại | Bảng QĐ (R4) | Như TC_UC1.3_01. | Mật khẩu mới: `Canbo@2026`<br>Xác nhận: `Canbo@2026` | Báo lỗi Mật khẩu mới trùng Mật khẩu hiện tại (E1); không ghi lịch sử. |
| **TC_UC1.3_08** | Hủy thao tác trước khi lưu | Luồng E2 | Tiền đề: mở biểu mẫu từ trang chủ.<br>1. Nhập đủ 3 trường hợp lệ.<br>2. Nhấn "Hủy". | Mật khẩu mới: `Abc@1234567890` | Quay lại trang chủ, không lưu thay đổi (E2); mật khẩu vẫn là `Canbo@2026`. |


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


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP), Bảng quyết định*

**a) Phân vùng tương đương và bảng quyết định**

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Email (bắt buộc, duy nhất) | V1: Đúng định dạng, chưa được tài khoản nào dùng | N1: Để trống; N2: Sai định dạng; N3: Trùng Email đã có |
| Hồ sơ nhân sự liên kết (bắt buộc) | V2: Tồn tại, chưa có tài khoản liên kết | N4: Không chọn; N5: Không tồn tại; N6: Đã có tài khoản liên kết |
| Vai trò (bắt buộc) | V3: Một trong 4 vai trò của hệ thống | N7: Không chọn |

- **C1:** Dữ liệu nhập hợp lệ (mọi trường thuộc lớp V). **C2:** Gửi email mật khẩu tạm thời thành công.
- **A1:** Báo lỗi tương ứng, không tạo tài khoản (E1). **A2:** Lưu tài khoản, gửi email, thông báo thêm thành công. **A3:** Lưu tài khoản, báo "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu..." (E3).

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A3 | A2 |
| Ca kiểm thử | TC_02 → TC_06 | TC_07 | TC_01 |

*Kiểm tra đầy đủ:* R1 = 2, R2 = 1, R3 = 1 → tổng 4 = 2².

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập bằng `CB001` (Quản trị viên), đang ở biểu mẫu "Thêm mới"; hồ sơ `CB010` (Đỗ Văn Long) chưa có tài khoản; Email `binh.tt@tlu.edu.vn` đã thuộc tài khoản `CB002`.

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.5_01** | Thêm mới tài khoản với dữ liệu hợp lệ | EP (V1, V2, V3), Bảng QĐ (R3) | 1. Nhập Email, chọn Hồ sơ nhân sự, chọn Vai trò.<br>2. Nhấn "Lưu".<br>3. Kiểm tra hộp thư của Email. | Email: `long.dv@tlu.edu.vn`<br>Hồ sơ: `CB010 - Đỗ Văn Long`<br>Vai trò: `Cán bộ nhân sự` | Báo thêm thành công; tài khoản `CB010` xuất hiện trong danh sách, lịch sử được ghi nhận; hộp thư nhận email chứa mật khẩu tạm thời. |
| **TC_UC1.5_02** | Bỏ trống lần lượt từng trường bắt buộc | EP (N1, N4, N7), Bảng QĐ (R1) | 1. Lần lượt để trống từng trường, hai trường còn lại nhập như TC_UC1.5_01.<br>2. Nhấn "Lưu" sau mỗi lần. | Lần 1: Email *(trống)*<br>Lần 2: Hồ sơ *(chưa chọn)*<br>Lần 3: Vai trò *(chưa chọn)* | Mỗi lần báo lỗi trường bị thiếu (E1), quay lại bước nhập; không tạo tài khoản. |
| **TC_UC1.5_03** | Email sai định dạng | EP (N2), Bảng QĐ (R1) | Như TC_UC1.5_01, thay Email. | Lần 1: `long.dvtlu.edu.vn`<br>Lần 2: `long.dv@` | Cả hai lần báo lỗi Email sai định dạng (E1); không tạo tài khoản. |
| **TC_UC1.5_04** | Email trùng với tài khoản đã có | EP (N3), Bảng QĐ (R1) | Như TC_UC1.5_01, thay Email. | Email: `binh.tt@tlu.edu.vn` | Báo lỗi Email đã tồn tại (E1); không tạo tài khoản, tài khoản `CB002` không đổi. |
| **TC_UC1.5_05** | Hồ sơ nhân sự không tồn tại | EP (N5), Bảng QĐ (R1) | Như TC_UC1.5_01, nhập mã hồ sơ không tồn tại. | Hồ sơ: `CB998` | Báo lỗi Hồ sơ nhân sự không tồn tại (E1); không tạo tài khoản. |
| **TC_UC1.5_06** | Hồ sơ nhân sự đã có tài khoản liên kết | EP (N6), Bảng QĐ (R1) | Như TC_UC1.5_01, chọn hồ sơ đã có tài khoản. | Email: `dung2.pt@tlu.edu.vn`<br>Hồ sơ: `CB004 - Phạm Thị Dung` | Báo lỗi Hồ sơ đã liên kết tài khoản (E1); không tạo tài khoản thứ hai. |
| **TC_UC1.5_07** | Gửi email mật khẩu tạm thời thất bại | Bảng QĐ (R2) | Tiền đề: tắt dịch vụ gửi thư trên môi trường kiểm thử.<br>1. Nhập dữ liệu như TC_UC1.5_01.<br>2. Nhấn "Lưu". | Như TC_UC1.5_01 | Báo "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau." (E3); tài khoản `CB010` vẫn được lưu. |
| **TC_UC1.5_08** | Hủy thao tác thêm mới | Luồng E2 | 1. Nhập dữ liệu như TC_UC1.5_01.<br>2. Nhấn "Hủy". | Như TC_UC1.5_01 | Quay lại màn hình danh sách tài khoản (E2); không có tài khoản `CB010`. |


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


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.7: THAY ĐỔI TRẠNG THÁI CHO TÀI KHOẢN NGƯỜI DÙNG

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Sơ đồ chuyển trạng thái, Bảng quyết định*

**a) Bảng chuyển trạng thái và bảng quyết định**

| Mã | Trạng thái hiện tại | Sự kiện | Trạng thái kế tiếp |
| :---: | :--- | :--- | :--- |
| T1 | S1 Đang hoạt động | Nhấn "Khóa", xác nhận | S2 Bị khóa |
| T2 | S2 Bị khóa | Nhấn "Mở khóa", xác nhận (A1) | S1 Đang hoạt động |
| T3 | S1 Đang hoạt động (tài khoản đang sử dụng) | Nhấn "Khóa" (E1) | S1 Đang hoạt động (từ chối) |

*Phủ:* T1 – TC_01, TC_05; T2 – TC_02, TC_05; T3 – TC_03; chuyển không hợp lệ S2 × "Khóa", S1 × "Mở khóa" – TC_06.

- **C1:** Tài khoản được chọn đang "Đang hoạt động". **C2:** Là tài khoản đang sử dụng.
- **A1:** Từ chối, báo "Không thể khóa tài khoản đang sử dụng" (E1). **A2:** Khóa thành công. **A3:** Mở khóa thành công (A1).

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | T | T | F |
| C2 | T | F | – |
| Hành động | A1 | A2 | A3 |
| Ca kiểm thử | TC_03 | TC_01, TC_04 | TC_02 |

*Kiểm tra đầy đủ:* R1 = 1, R2 = 1, R3 = 2 → tổng 4 = 2² (tổ hợp C1 = F, C2 = T không xảy ra vì tài khoản bị khóa không đăng nhập được).

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập bằng `CB001` (Quản trị viên), đang ở danh sách tài khoản; `CB004` (`Canbo@2026`) và `CB007` (Quản trị viên) đang hoạt động, `CB005` (`Khoa@2026`) bị khóa.

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.7_01** | Khóa tài khoản đang hoạt động | Chuyển trạng thái (T1), Bảng QĐ (R2) | 1. Nhấn "Khóa" trên dòng `CB004`.<br>2. Xác nhận trên hộp thoại.<br>3. Đăng nhập bằng `CB004` trên trình duyệt khác. | Tài khoản: `CB004`<br>Đăng nhập thử: `CB004` / `Canbo@2026` | `CB004` chuyển "Bị khóa", lịch sử được ghi, báo cập nhật thành công; bước 3 báo "Tài khoản của bạn đã bị khóa..." (UC 1.1). |
| **TC_UC1.7_02** | Mở khóa tài khoản đang bị khóa | Chuyển trạng thái (T2), Bảng QĐ (R3) | 1. Nhấn "Mở khóa" trên dòng `CB005`.<br>2. Xác nhận trên hộp thoại.<br>3. Đăng nhập bằng `CB005` trên trình duyệt khác. | Tài khoản: `CB005`<br>Đăng nhập thử: `CB005` / `Khoa@2026` | `CB005` chuyển "Đang hoạt động", lịch sử được ghi, báo thành công (A1); bước 3 đăng nhập thành công. |
| **TC_UC1.7_03** | Khóa chính tài khoản đang sử dụng | Chuyển trạng thái (T3), Bảng QĐ (R1) | 1. Nhấn "Khóa" trên dòng `CB001`. | Tài khoản: `CB001` | Từ chối, báo "Không thể khóa tài khoản đang sử dụng" (E1); `CB001` vẫn "Đang hoạt động". |
| **TC_UC1.7_04** | Khóa tài khoản của Quản trị viên khác | Bảng QĐ (R2) | Như TC_UC1.7_01 với `CB007` (bỏ bước 3). | Tài khoản: `CB007` | Khóa thành công, `CB007` chuyển "Bị khóa". |
| **TC_UC1.7_05** | Chuỗi khóa rồi mở khóa cùng một tài khoản | Chuyển trạng thái (T1, T2) | 1. Khóa `CB004`, xác nhận.<br>2. Mở khóa `CB004`, xác nhận.<br>3. Đăng nhập bằng `CB004`. | `CB004` / `Canbo@2026` | Trạng thái lần lượt "Bị khóa" → "Đang hoạt động"; lịch sử có 2 bản ghi; bước 3 đăng nhập thành công. |
| **TC_UC1.7_06** | Biểu tượng thao tác đúng theo trạng thái | Chuyển trạng thái (không hợp lệ) | 1. Quan sát biểu tượng trên dòng `CB004` và `CB005`. | `CB004` (Đang hoạt động)<br>`CB005` (Bị khóa) | Dòng `CB004` chỉ có "Khóa", dòng `CB005` chỉ có "Mở khóa"; không thể khóa lại tài khoản đã bị khóa. |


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


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.8: TẠO MỚI ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Phụ trách: Nguyễn Hải Ninh (2351170609)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP)*

**a) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Tên đơn vị (bắt buộc) | V1: Có nhập | N1: Để trống |
| Mã đơn vị (bắt buộc, duy nhất) | V2: Có nhập, chưa tồn tại | N2: Để trống; N3: Trùng mã đã có |
| Loại đơn vị (bắt buộc) | V3: Một trong 7 loại (Hội đồng, Ban, Khoa, Phòng, Bộ môn, Phòng thí nghiệm, Trung tâm) | N4: Không chọn |
| Đơn vị cha | V4: "Đang hoạt động", không phải đơn vị nút | N5: "Giải thể"; N6: "Sáp nhập"; N7: Là đơn vị nút |
| Thông tin liên hệ (tùy chọn) | V5: Có nhập; V6: Để trống | — |
| Thuộc tính "Đơn vị nút" | V7: Có chọn; V8: Không chọn | — |

*EP yếu = max(2, 3, 2, 4, 2, 2) = 4 ca; do kiểm tra đơn vị cha (bước 3) chặn trước biểu mẫu nên mỗi lớp không hợp lệ được tách thành ca riêng bên dưới.*

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; "Trường Đại học Thủy Lợi" và "Khoa CNTT" đang hoạt động; "Trung tâm Tin học" đã "Giải thể", "Phòng Quản trị" đã "Sáp nhập"; mã `CNTT` đã tồn tại.

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.8_01** | Tạo mới đơn vị với đầy đủ thông tin hợp lệ | EP (V1, V2, V3, V4, V5, V8) | 1. Vào "Cơ cấu tổ chức", chọn đơn vị cha "Trường Đại học Thủy Lợi".<br>2. Nhấn "Thêm mới đơn vị", nhập thông tin cơ bản và liên hệ.<br>3. Nhấn "Lưu" và xác nhận. | Tên: `Khoa Kinh tế`<br>Mã: `KT`<br>Loại: `Khoa`<br>Ngày thành lập: `01/09/2000`<br>Email: `kt@tlu.edu.vn`<br>SĐT: `0243852201` | Báo thêm thành công; đơn vị "Đang hoạt động", hiển thị trên cây dưới "Trường Đại học Thủy Lợi"; lịch sử thay đổi được ghi. |
| **TC_UC1.8_02** | Tạo đơn vị nút chỉ với trường bắt buộc | EP (V6, V7) | 1. Chọn đơn vị cha "Khoa CNTT" → "Thêm mới đơn vị".<br>2. Nhập Tên, Mã, Loại; để trống thông tin liên hệ; tích "Đơn vị nút".<br>3. Nhấn "Lưu" và xác nhận. | Tên: `Phòng thí nghiệm Phần mềm`<br>Mã: `PTN-PM`<br>Loại: `Phòng thí nghiệm`<br>Đơn vị nút: `Có` | Lưu thành công; đơn vị hiển thị dưới "Khoa CNTT" và được đánh dấu là đơn vị nút. |
| **TC_UC1.8_03** | Thiếu trường bắt buộc | EP (N1, N2, N4) | 1. Mở biểu mẫu thêm mới dưới "Trường Đại học Thủy Lợi".<br>2. Lần lượt để trống từng trường Tên, Mã, Loại (các trường còn lại hợp lệ).<br>3. Nhấn "Lưu". | Tên: `Khoa Luật`<br>Mã: `LUAT`<br>Loại: `Khoa`<br>(lần lượt bỏ trống 1 trường) | Mỗi lần: cảnh báo thiếu thông tin bắt buộc, yêu cầu bổ sung trường bị trống (E2); không tạo đơn vị. |
| **TC_UC1.8_04** | Nhập mã đơn vị đã tồn tại | EP (N3) | 1. Như TC_UC1.8_01, nhưng nhập Mã trùng.<br>2. Nhấn "Lưu". | Tên: `Khoa CNTT 2`<br>Mã: `CNTT`<br>Loại: `Khoa` | Báo "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." (E1); quay lại biểu mẫu, không tạo đơn vị. |
| **TC_UC1.8_05** | Đơn vị cha đã giải thể hoặc sáp nhập | EP (N5, N6) | 1. Chọn đơn vị cha trên sơ đồ.<br>2. Nhấn "Thêm mới đơn vị". | Lần 1: `Trung tâm Tin học` (Giải thể)<br>Lần 2: `Phòng Quản trị` (Sáp nhập) | Báo "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập." (E3); không hiển thị biểu mẫu. |
| **TC_UC1.8_06** | Thêm đơn vị con dưới đơn vị nút | EP (N7) | Tiền đề: "Phòng thí nghiệm Phần mềm" là đơn vị nút (sau TC_UC1.8_02).<br>1. Chọn "Phòng thí nghiệm Phần mềm" trên sơ đồ.<br>2. Quan sát chức năng "Thêm mới đơn vị". | Đơn vị cha: `Phòng thí nghiệm Phần mềm` | Chức năng "Thêm mới đơn vị" bị vô hiệu hóa, báo "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." (E5). |
| **TC_UC1.8_07** | Hủy thao tác trước khi lưu | Luồng ngoại lệ E4 | 1. Mở biểu mẫu thêm mới, nhập một phần dữ liệu.<br>2. Nhấn "Hủy". | Tên: `Khoa Luật`<br>Mã: `LUAT` | Quay lại sơ đồ cơ cấu tổ chức (E4); không có đơn vị "Khoa Luật" trên cây. |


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


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.10: GIẢI THỂ ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Phụ trách: Nguyễn Hải Ninh (2351170609)*  
*Kỹ thuật áp dụng: Bảng quyết định, Phân vùng tương đương (EP)*

**a) Bảng quyết định**

- **C1:** Đơn vị đang "Đang hoạt động". **C2:** Phương án xử lý đơn vị con hợp lệ (không có con; hoặc Tùy chọn A; hoặc Tùy chọn B đã chọn đơn vị cha mới). **C3:** Thông tin bắt buộc đầy đủ, hợp lệ. **C4:** Đơn vị có nhân sự giữ chức vụ quản lý.
- **A1:** Vô hiệu hóa, báo "Đơn vị này không còn hoạt động" (E1). **A2:** Cảnh báo chọn đơn vị quản lý mới (E3). **A3:** Chặn lưu, đánh dấu trường lỗi (E2). **A4:** Yêu cầu bãi nhiệm chức vụ quản lý trước (E4). **A5:** Giải thể thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | T | F |
| Hành động | A1 | A2 | A3 | A4 | A5 |
| Ca kiểm thử | TC_07 | TC_04 | TC_05 | TC_06 | TC_01 → TC_03 |

*Kiểm tra đầy đủ:* R1 = 8, R2 = 4, R3 = 2, R4 = 1, R5 = 1 → tổng 16 = 2⁴.

*EP cho C2:* hợp lệ P1 không có con, P2 Tùy chọn A, P3 Tùy chọn B có đơn vị cha mới; không hợp lệ P4 Tùy chọn B chưa chọn đơn vị cha mới.

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; "Khoa Môi trường" đang hoạt động, có 2 đơn vị con "Bộ môn Kỹ thuật môi trường", "Bộ môn Quản lý môi trường"; "Trung tâm Tin học" đã "Giải thể", "Phòng Quản trị" đã "Sáp nhập". Dữ liệu giải thể hợp lệ (D): Ngày hiệu lực `01/10/2026`, Số QĐ `125/QĐ-ĐHTL`, Ngày QĐ `25/09/2026`, File `QD125.pdf`, Lý do `Tái cơ cấu`.

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.10_01** | Giải thể đơn vị không có đơn vị con | Bảng QĐ (R5), EP (P1) | Tiền đề: "Bộ môn Tin học ứng dụng" không có đơn vị con, có 2 nhân sự không giữ chức vụ quản lý, HĐ "Còn hiệu lực".<br>1. Chọn đơn vị → "Giải thể đơn vị".<br>2. Nhập dữ liệu D, nhấn "Lưu xác nhận". | Đơn vị: `Bộ môn Tin học ứng dụng`<br>Dữ liệu: D | Báo "Giải thể thành công"; đơn vị "Giải thể"; 2 nhân sự: HĐ "Hết hiệu lực", "Chưa hợp đồng", "Đang chờ xét", mất liên kết đơn vị. |
| **TC_UC1.10_02** | Giải thể có đơn vị con, chọn Tùy chọn A | Bảng QĐ (R5), EP (P2) | 1. Chọn "Khoa Môi trường" → "Giải thể đơn vị".<br>2. Kiểm tra cảnh báo danh sách đơn vị con.<br>3. Nhập D, chọn Tùy chọn A, nhấn "Lưu xác nhận". | Dữ liệu: D<br>Phương án: `Tùy chọn A` | Biểu mẫu cảnh báo 2 đơn vị con; sau khi lưu, "Khoa Môi trường" và 2 bộ môn con đều "Giải thể". |
| **TC_UC1.10_03** | Giải thể có đơn vị con, Tùy chọn B có đơn vị cha mới | Bảng QĐ (R5), EP (P3) | 1. Như TC_UC1.10_02, chọn Tùy chọn B.<br>2. Chọn đơn vị cha mới, nhấn "Lưu xác nhận". | Dữ liệu: D<br>Phương án: `Tùy chọn B`<br>Đơn vị cha mới: `Khoa Kỹ thuật tài nguyên nước` | "Khoa Môi trường" chuyển "Giải thể"; 2 bộ môn con vẫn "Đang hoạt động", hiển thị dưới "Khoa Kỹ thuật tài nguyên nước". |
| **TC_UC1.10_04** | Tùy chọn B nhưng không chọn đơn vị cha mới | Bảng QĐ (R2), EP (P4) | 1. Như TC_UC1.10_02, chọn Tùy chọn B, để trống đơn vị cha mới.<br>2. Nhấn "Lưu xác nhận". | Dữ liệu: D<br>Phương án: `Tùy chọn B`<br>Đơn vị cha mới: *(trống)* | Cảnh báo "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể." (E3); đơn vị chưa bị giải thể. |
| **TC_UC1.10_05** | Thiếu hoặc sai thông tin bắt buộc | Bảng QĐ (R3) | 1. Mở biểu mẫu giải thể "Bộ môn Tin học ứng dụng", nhập D có lỗi.<br>2. Nhấn "Lưu xác nhận". | Lần 1: lần lượt bỏ trống Ngày hiệu lực, Số QĐ, Ngày QĐ, File, Lý do<br>Lần 2: Ngày hiệu lực `31/02/2026` | Mỗi lần: chặn lưu, đánh dấu trường lỗi, yêu cầu nhập lại (E2); đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_06** | Đơn vị có nhân sự giữ chức vụ quản lý | Bảng QĐ (R4) | Tiền đề: "Khoa Kinh tế" có nhân sự giữ chức vụ "Trưởng khoa".<br>1. Mở biểu mẫu giải thể "Khoa Kinh tế".<br>2. Nhập D, nhấn "Lưu xác nhận". | Đơn vị: `Khoa Kinh tế`<br>Dữ liệu: D | Chặn thao tác, báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." (E4); đơn vị, nhân sự không đổi. |
| **TC_UC1.10_07** | Giải thể đơn vị không còn hoạt động | Bảng QĐ (R1) | 1. Chọn đơn vị trên cây.<br>2. Quan sát chức năng "Giải thể đơn vị". | Lần 1: `Trung tâm Tin học` (Giải thể)<br>Lần 2: `Phòng Quản trị` (Sáp nhập) | Chức năng bị vô hiệu hóa, báo "Đơn vị này không còn hoạt động" (E1). |
| **TC_UC1.10_08** | Hủy thao tác giải thể | Luồng ngoại lệ E5 | 1. Mở biểu mẫu giải thể, nhập một phần dữ liệu.<br>2. Nhấn "Hủy". | Số QĐ: `125/QĐ-ĐHTL` | Quay lại sơ đồ cơ cấu tổ chức (E5); đơn vị vẫn "Đang hoạt động", nhân sự và hợp đồng không đổi. |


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


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.12: SÁP NHẬP ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Phụ trách: Nguyễn Hải Ninh (2351170609)*  
*Kỹ thuật áp dụng: Bảng quyết định, Phân vùng tương đương (EP)*

**a) Bảng quyết định**

- **C1:** Đơn vị đang "Đang hoạt động". **C2:** Thông tin bắt buộc đầy đủ, hợp lệ. **C3:** Đơn vị có nhân sự giữ chức vụ quản lý.
- **A1:** Báo "Đơn vị này không còn hoạt động" (E1). **A2:** Chặn lưu, đánh dấu trường lỗi (E2). **A3:** Yêu cầu bãi nhiệm chức vụ quản lý trước (E3). **A4:** Sáp nhập thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | T | F |
| Hành động | A1 | A2 | A3 | A4 |
| Ca kiểm thử | TC_06 | TC_04, TC_05 | TC_03 | TC_01, TC_02 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → tổng 8 = 2³.

*EP cho C2:* mỗi trường bắt buộc có lớp hợp lệ (có nhập, đúng định dạng) và lớp không hợp lệ (để trống; riêng Ngày hiệu lực thêm lớp sai định dạng, File thêm lớp chưa đính kèm).

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; "Phòng Hành chính" đang hoạt động. Dữ liệu sáp nhập hợp lệ (D): Ngày hiệu lực `01/10/2026`, Số QĐ `130/QĐ-ĐHTL`, Ngày QĐ `25/09/2026`, File `QD130.pdf`, Lý do `Tinh gọn bộ máy`, Đơn vị nhận `Phòng Hành chính`.

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.12_01** | Sáp nhập đơn vị hợp lệ, không có đơn vị con | Bảng QĐ (R4) | Tiền đề: "Phòng Thiết bị" có 2 nhân sự HĐ "Còn hiệu lực", "Đang công tác", không ai giữ chức vụ quản lý.<br>1. Chọn "Phòng Thiết bị" → "Sáp nhập đơn vị".<br>2. Nhập D, nhấn "Lưu xác nhận". | Đơn vị: `Phòng Thiết bị`<br>Dữ liệu: D | Báo "Sáp nhập thành công"; đơn vị chuyển "Sáp nhập"; 2 nhân sự chuyển sang "Phòng Hành chính", giữ nguyên trạng thái HĐ và "Đang công tác"; lịch sử được ghi. |
| **TC_UC1.12_02** | Sáp nhập đơn vị có đơn vị con | Bảng QĐ (R4) | Tiền đề: "Khoa Cơ khí" có 2 đơn vị con "Bộ môn Kỹ thuật cơ khí", "Bộ môn Ô tô"; không ai giữ chức vụ quản lý.<br>1. Chọn "Khoa Cơ khí" → "Sáp nhập đơn vị", kiểm tra danh sách đơn vị con.<br>2. Nhập D với đơn vị nhận khác, nhấn "Lưu xác nhận". | Dữ liệu: D<br>Đơn vị nhận: `Khoa Điện - Điện tử` | Biểu mẫu hiển thị 2 đơn vị con; sau khi lưu, "Khoa Cơ khí" chuyển "Sáp nhập", 2 bộ môn nằm dưới "Khoa Điện - Điện tử" trên cây. |
| **TC_UC1.12_03** | Đơn vị có nhân sự giữ chức vụ quản lý | Bảng QĐ (R3) | Tiền đề: "Phòng Đào tạo" có nhân sự giữ chức vụ "Trưởng phòng".<br>1. Mở biểu mẫu sáp nhập "Phòng Đào tạo".<br>2. Nhập D, nhấn "Lưu xác nhận". | Đơn vị: `Phòng Đào tạo`<br>Dữ liệu: D | Chặn thao tác, báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." (E3); dữ liệu không đổi. |
| **TC_UC1.12_04** | Thiếu thông tin bắt buộc | Bảng QĐ (R2), EP | 1. Mở biểu mẫu sáp nhập "Phòng Thiết bị".<br>2. Lần lượt để trống từng trường Ngày hiệu lực, Số QĐ, Ngày QĐ, Lý do, Đơn vị nhận.<br>3. Nhấn "Lưu xác nhận". | D, bỏ trống 1 trường mỗi lượt | Mỗi lần: chặn lưu, đánh dấu đúng trường bị thiếu (E2); đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_05** | Ngày hiệu lực sai định dạng hoặc thiếu file | Bảng QĐ (R2), EP | 1. Như TC_UC1.12_04.<br>2. Nhập dữ liệu lỗi, nhấn "Lưu xác nhận". | Lần 1: Ngày hiệu lực `30/02/2026`<br>Lần 2: File *(không đính kèm)* | Mỗi lần: chặn lưu, đánh dấu lỗi trường Ngày hiệu lực / File đính kèm (E2). |
| **TC_UC1.12_06** | Sáp nhập đơn vị không còn hoạt động | Bảng QĐ (R1) | 1. Chọn đơn vị trên cây.<br>2. Quan sát chức năng "Sáp nhập đơn vị". | Lần 1: `Trung tâm Tin học` (Giải thể)<br>Lần 2: `Phòng Quản trị` (Sáp nhập) | Chức năng bị vô hiệu hóa, báo "Đơn vị này không còn hoạt động" (E1). |
| **TC_UC1.12_07** | Hủy thao tác sáp nhập | Luồng ngoại lệ E4 | 1. Mở biểu mẫu sáp nhập "Phòng Đời sống", nhập một phần dữ liệu.<br>2. Nhấn "Hủy". | Đơn vị nhận: `Phòng Hành chính` | Quay lại sơ đồ cơ cấu tổ chức (E4); đơn vị vẫn "Đang hoạt động", nhân sự không đổi. |


### 1.13. Use Case: Thêm mới danh mục hệ số lương

+-------------------------------------------+-------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Thêm mới danh mục hệ số lương                                                                               |
+===========================================+=============================================================================================================+
| Tác nhân chính                            | Phòng TCCB                                                                                                  |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Phòng TCCB thiết lập hệ số lương theo bậc và ngạch phục vụ cho việc quản lý và nhập liệu thông tin nhân sự. |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                    |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Tại màn hình danh sách danh mục hệ số lương, Phòng TCCB chọn chức năng "Thêm".                              |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đăng nhập với vai trò Phòng TCCB.                                                                |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Thiết lập hệ số lương theo ngạch/bậc thành công                                                             |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Hệ số lương không được cập nhật mới trong CSDL                                                              |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Phòng TCCB truy cập chức năng thêm hệ số lương.\                                                        |
|                                           | 2. Hệ thống hiển thị màn hình nhập hệ số lương.\                                                            |
|                                           | 3. Phòng TCCB nhập các các thông tin\                                                                       |
|                                           | • Ngạch viên chức\                                                                                          |
|                                           | • Bậc lương\                                                                                                |
|                                           | • Hệ số lương\                                                                                              |
|                                           | 4. Phòng TCCB xác nhận lưu thông tin\                                                                       |
|                                           | 5. Hệ thống kiểm tra dữ liệu hợp lệ\                                                                        |
|                                           | 6. Hệ thống thêm thông tin.\                                                                                |
|                                           | 7. Hệ thống lưu lịch sử thay đổi và thông báo thêm thành công.                                              |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có                                                                                                    |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Dữ liệu lưu không hợp lệ**\                                                                           |
|                                           | 1. Tại bước 5, Hệ thống validate phát hiện lỗi:\                                                            |
|                                           | • Bậc lương trong cùng ngạch đã tồn tại\                                                                    |
|                                           | • Hệ số lương phải là số thực, không được nhỏ hơn 0\                                                        |
|                                           | • Bậc lương phải là số nguyên\                                                                              |
|                                           | • Thông tin bắt buộc đầy đủ\                                                                                |
|                                           | 2. Hệ thống báo lỗi\                                                                                        |
|                                           | 3. Dữ liệu không được lưu                                                                                   |
|                                           |                                                                                                             |
|                                           | **E2: Phòng TCCB hủy thao tác**\                                                                            |
|                                           | 1. Tại bước 2, Phòng TCCB nhấn "Hủy"\                                                                       |
|                                           | 2. Hệ thống quay lại màn hình danh sách bậc lương.                                                          |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------+


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.13: THÊM MỚI DANH MỤC HỆ SỐ LƯƠNG

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP), Phân tích giá trị biên (BVA)*

**a) Phân vùng tương đương và giá trị biên**

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Ngạch viên chức (bắt buộc) | V1: Chọn một ngạch trong danh sách | N1: Không chọn |
| Bậc lương (bắt buộc) | V2: Số nguyên, chưa tồn tại trong ngạch đã chọn (có thể đã có ở ngạch khác) | N2: Để trống; N3: Không phải số nguyên (`2.5`, `abc`); N4: Đã tồn tại trong cùng ngạch |
| Hệ số lương (bắt buộc) | V3: Số thực ≥ 0 | N5: Để trống; N6: Không phải số (`abc`); N7: Nhỏ hơn 0 |

Hệ số lương chỉ có biên dưới 0 ("không được nhỏ hơn 0"), đặc tả không cho cận trên nên chỉ xét biên dưới:

| Giá trị | min- | min | min+ | nom |
| :--- | :---: | :---: | :---: | :---: |
| Hệ số lương | `-0.01` | `0.00` | `0.01` | `5.00` |

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; danh mục có sẵn ngạch Giảng viên (V.07.01.03) bậc 1 (2.34), bậc 2 (2.67) và ngạch Giảng viên chính (V.07.01.02) chỉ có bậc 5 (5.76).

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.13_01** | Thêm mới hệ số lương hợp lệ | EP (V1, V2, V3), BVA (nom) | 1. Tại danh sách danh mục hệ số lương, nhấn "Thêm".<br>2. Chọn ngạch, nhập bậc và hệ số.<br>3. Nhấn lưu. | Ngạch: `Giảng viên chính (V.07.01.02)`<br>Bậc: `6`<br>Hệ số: `5.00` | Báo thêm thành công; danh sách có bản ghi GVC bậc 6, hệ số 5.00; lịch sử thay đổi ghi nhận thao tác thêm. |
| **TC_UC1.13_02** | Thêm bậc đã có ở ngạch khác | EP (V2) | Như TC_UC1.13_01, với bậc 1 (đã có ở ngạch Giảng viên). | Ngạch: `Giảng viên chính (V.07.01.02)`<br>Bậc: `1`<br>Hệ số: `4.40` | Thêm thành công; bậc 1 của ngạch khác không bị tính là trùng. |
| **TC_UC1.13_03** | Hệ số lương tại biên dưới hợp lệ | BVA (min, min+) | Như TC_UC1.13_01, lần lượt nhập từng giá trị hệ số (khôi phục dữ liệu giữa hai lần). | Ngạch: `Giảng viên chính (V.07.01.02)`, Bậc: `6`<br>Lần 1: Hệ số `0.00`<br>Lần 2: Hệ số `0.01` | Cả 2 lần thêm thành công. |
| **TC_UC1.13_04** | Hệ số lương âm hoặc không phải số | BVA (min-), EP (N7, N6) | Như TC_UC1.13_01, lần lượt nhập từng giá trị hệ số. | Ngạch: `Giảng viên chính (V.07.01.02)`, Bậc: `6`<br>Lần 1: Hệ số `-0.01`<br>Lần 2: Hệ số `abc` | Cả 2 lần báo "Hệ số lương phải là số thực, không được nhỏ hơn 0" (E1); dữ liệu không được lưu. |
| **TC_UC1.13_05** | Bậc lương đã tồn tại trong cùng ngạch | EP (N4) | Như TC_UC1.13_01, chọn ngạch Giảng viên, nhập bậc 2. | Ngạch: `Giảng viên (V.07.01.03)`<br>Bậc: `2`<br>Hệ số: `2.70` | Báo "Bậc lương trong cùng ngạch đã tồn tại" (E1); không lưu, bậc 2 vẫn giữ hệ số 2.67. |
| **TC_UC1.13_06** | Bậc lương không phải số nguyên | EP (N3) | Như TC_UC1.13_01, lần lượt nhập từng giá trị bậc. | Ngạch: `Giảng viên chính (V.07.01.02)`, Hệ số: `5.00`<br>Lần 1: Bậc `2.5`<br>Lần 2: Bậc `abc` | Cả 2 lần báo "Bậc lương phải là số nguyên" (E1); dữ liệu không được lưu. |
| **TC_UC1.13_07** | Thiếu thông tin bắt buộc | EP (N1, N2, N5) | Như TC_UC1.13_01, lần lượt để trống từng trường Ngạch, Bậc, Hệ số (hai trường còn lại hợp lệ). | Ngạch: `Giảng viên chính (V.07.01.02)`<br>Bậc: `6`<br>Hệ số: `5.00` | Mỗi lần báo lỗi thiếu thông tin bắt buộc tại đúng trường trống (E1); dữ liệu không được lưu. |
| **TC_UC1.13_08** | Hủy thao tác trên màn hình nhập | Luồng ngoại lệ E2 | 1. Nhấn "Thêm".<br>2. Nhập dữ liệu.<br>3. Nhấn "Hủy". | Ngạch: `Giảng viên chính (V.07.01.02)`<br>Bậc: `7`<br>Hệ số: `6.10` | Quay lại màn hình danh sách (E2); không có bản ghi GVC bậc 7. |

