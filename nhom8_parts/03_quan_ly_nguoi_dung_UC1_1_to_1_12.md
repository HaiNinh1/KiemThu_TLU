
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


**1.2. Use Case: Đăng xuất**

  ------------------------------------------------------------------------------------------------------------------------------
  Tên use case                                Đăng xuất
  ------------------------------------------- ----------------------------------------------------------------------------------
  Tác nhân chính                              Quản trị viên, Phòng TCCB, Phòng TCKT, Cán bộ nhân sự

  Mục đích (mô tả)                            Cho phép người dùng thoát khỏi phiên làm việc hiện tại một cách an toàn.

  Mức độ ưu tiên (Priority)                   Bắt buộc

  Điều kiện kích hoạt (Trigger)               Người dùng chọn "Đăng xuất".

  Điều kiện tiên quyết (Precondition)         Người dùng đang trong phiên đăng nhập hợp lệ.

  Điều kiện thành công (Post-condition)       Phiên đăng nhập hiện tại bị hủy và người dùng được chuyển về màn hình Đăng nhập.

  Điều kiện thất bại                          Phiên đăng nhập không được hủy do lỗi hệ thống.

  Luồng sự kiện chính (Basic Flow)            1\. Người dùng chọn "Đăng xuất".\
                                              2. Hệ thống hiển thị hộp thoại yêu cầu xác nhận đăng xuất.\
                                              3. Người dùng xác nhận đăng xuất.\
                                              4. Hệ thống hủy phiên đăng nhập hiện tại.\
                                              5. Hệ thống chuyển hướng về màn hình Đăng nhập.

  Luồng sự kiện thay thế (Alternative Flow)   **A1: Hủy đăng xuất**\
                                              A1.1. Tại bước 3, người dùng chọn "Hủy".\
                                              A1.2. Hệ thống đóng hộp thoại xác nhận.\
                                              A1.3. Use case kết thúc.

  Luồng sự kiện ngoại lệ (Exception Flow)     **E1: Lỗi hệ thống khi hủy phiên**\
                                              E1.1. Tại bước 4, hệ thống gặp lỗi khi hủy phiên đăng nhập.\
                                              E1.2. Hệ thống hiển thị thông báo "Không thể đăng xuất. Vui lòng thử lại sau."\
                                              E1.3. Use case kết thúc.
  ------------------------------------------------------------------------------------------------------------------------------


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.2: ĐĂNG XUẤT

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Sơ đồ chuyển trạng thái*

**a) Bảng chuyển trạng thái của phiên đăng nhập**

Trạng thái: **S0** Chưa đăng nhập (màn hình Đăng nhập), **S1** Đã đăng nhập, **S2** Đang chờ xác nhận đăng xuất.

| Mã | Trạng thái hiện tại | Sự kiện | Trạng thái kế tiếp |
| :---: | :--- | :--- | :--- |
| T1 | S1 Đã đăng nhập | Chọn "Đăng xuất" | S2 Chờ xác nhận |
| T2 | S2 Chờ xác nhận | Chọn "Hủy" (A1) | S1 Đã đăng nhập |
| T3 | S2 Chờ xác nhận | Xác nhận, hủy phiên thành công | S0 Chưa đăng nhập |
| T4 | S2 Chờ xác nhận | Xác nhận, lỗi khi hủy phiên (E1) | S1 Đã đăng nhập |
| T5 | S0 Chưa đăng nhập | Truy cập lại trang chức năng | S0 Chưa đăng nhập |

*Phủ:* T1, T3 – TC_01, TC_02; T2 – TC_03; T4 – TC_04; T5 (kiểm tra phiên đã bị hủy) – TC_05.

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đã đăng nhập, phiên còn hiệu lực; tài khoản kiểm thử `CB004` (Cán bộ nhân sự), `CB001` (Quản trị viên), `CB003` (Phòng TCKT).

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.2_01** | Đăng xuất thành công | Chuyển trạng thái (T1, T3) | 1. Chọn "Đăng xuất".<br>2. Xác nhận trên hộp thoại. | Tài khoản: `CB004` | Bước 1: hiển thị hộp thoại xác nhận. Bước 2: phiên bị hủy, chuyển về màn hình Đăng nhập. |
| **TC_UC1.2_02** | Đăng xuất thành công với các vai trò khác | Chuyển trạng thái (T1, T3) | Như TC_UC1.2_01 với từng tài khoản. | Lần 1: `CB001`<br>Lần 2: `CB003` | Mỗi lần đều hiện hộp thoại xác nhận, sau khi xác nhận về màn hình Đăng nhập. |
| **TC_UC1.2_03** | Hủy đăng xuất | Chuyển trạng thái (T2) | Tiền đề: đang ở trang "Đổi mật khẩu".<br>1. Chọn "Đăng xuất".<br>2. Chọn "Hủy". | Tài khoản: `CB004` | Đóng hộp thoại (A1); vẫn ở trang "Đổi mật khẩu", phiên vẫn hợp lệ. |
| **TC_UC1.2_04** | Lỗi hệ thống khi hủy phiên | Chuyển trạng thái (T4) | Tiền đề: giả lập lỗi dịch vụ lưu phiên.<br>1. Chọn "Đăng xuất".<br>2. Xác nhận. | Tài khoản: `CB004` | Báo "Không thể đăng xuất. Vui lòng thử lại sau." (E1); phiên không bị hủy. |
| **TC_UC1.2_05** | Truy cập lại trang chức năng sau khi đăng xuất | Chuyển trạng thái (T5) | 1. Mở trang "Quản lý tài khoản người dùng", ghi lại địa chỉ.<br>2. Đăng xuất thành công.<br>3. Nhấn "Quay lại" của trình duyệt, rồi dán lại địa chỉ đã ghi. | Tài khoản: `CB001` | Cả hai cách đều chuyển về màn hình Đăng nhập, không hiển thị danh sách tài khoản. |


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


**1.4. Use Case: Tìm kiếm tài khoản người dùng**

  -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tên use case                                Tìm kiếm tài khoản người dùng
  ------------------------------------------- -----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tác nhân chính                              Quản trị viên

  Mục đích (mô tả)                            Cho phép Quản trị viên tra cứu tài khoản người dùng theo từ khóa và các bộ lọc vai trò, trạng thái.

  Mức độ ưu tiên (Priority)                   Bắt buộc

  Điều kiện kích hoạt (Trigger)               Quản trị viên chọn menu "Quản lý tài khoản người dùng".

  Điều kiện tiên quyết (Precondition)         Quản trị viên đã đăng nhập hệ thống.

  Điều kiện thành công (Post-condition)       Danh sách tài khoản người dùng thỏa điều kiện tìm kiếm được hiển thị.

  Điều kiện thất bại                          Hệ thống không xử lý được yêu cầu tìm kiếm.

  Luồng sự kiện chính (Basic Flow)            1\. Quản trị viên chọn menu "Quản lý tài khoản người dùng".\
                                              2. Hệ thống hiển thị danh sách tài khoản người dùng (phân trang).\
                                              3. Quản trị viên nhập từ khóa vào ô tìm kiếm (Mã cán bộ, Họ tên, Email); từ khóa là tùy chọn-nếu để trống, hệ thống lọc theo bộ lọc đã chọn.\
                                              4. Quản trị viên chọn bộ lọc: Vai trò (Tất cả - mặc định, Quản trị viên, Phòng TCCB, Phòng TCKT, Cán bộ nhân sự); Trạng thái (Tất cả, Đang hoạt động - mặc định, Bị khóa).\
                                              5. Quản trị viên nhấn nút tìm kiếm.\
                                              6. Hệ thống lọc và hiển thị danh sách kết quả bao gồm: STT, Mã cán bộ, Họ tên, Email, Vai trò, Trạng thái. Nếu không có bản ghi phù hợp, hệ thống hiển thị danh sách rỗng kèm thông báo "Không có tài khoản phù hợp".

  Luồng sự kiện thay thế (Alternative Flow)   Không có.

  Luồng sự kiện ngoại lệ (Exception Flow)     **E1: Lỗi hệ thống**\
                                              E1.1. Tại bước 6, hệ thống gặp lỗi khi xử lý yêu cầu tìm kiếm.\
                                              E1.2. Hệ thống hiển thị thông báo "Không thể xử lý yêu cầu tìm kiếm. Vui lòng thử lại sau."\
                                              E1.3. Use case kết thúc.
  -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.4: TÌM KIẾM TÀI KHOẢN NGƯỜI DÙNG

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP)*

**a) Phân vùng tương đương**

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Từ khóa (tùy chọn) | V1: Để trống; V2: Khớp Mã cán bộ; V3: Khớp Họ tên; V4: Khớp Email; V5: Khớp một phần Họ tên; V6: Không khớp bản ghi nào (danh sách rỗng) | — |
| Bộ lọc Vai trò | V7: Tất cả (mặc định); V8: Quản trị viên; V9: Phòng TCCB; V10: Phòng TCKT; V11: Cán bộ nhân sự | — |
| Bộ lọc Trạng thái | V12: Đang hoạt động (mặc định); V13: Tất cả; V14: Bị khóa | — |
| Xử lý của hệ thống | V15: Bình thường | N1: Lỗi khi xử lý tìm kiếm (E1) |

*EP yếu* = max(6, 5, 3) = 6 ca cho ba tham số tìm kiếm (TC_01 → TC_06, ghép đường chéo); EP mạnh = 6 × 5 × 3 = 90 ca, không liệt kê vì kết quả luôn là giao của ba điều kiện lọc.

**b) Bảng ca kiểm thử**

*Giả định:* Từ khóa so khớp gần đúng (chứa chuỗi), không phân biệt hoa/thường.

*Điều kiện chung:* Đăng nhập bằng `CB001` (Quản trị viên); CSDL có 7 tài khoản `CB001` → `CB007`, trong đó `CB005` (Hoàng Văn Em, Cán bộ nhân sự) và `CB006` (Nguyễn Thị Hoa, Phòng TCCB) đang "Bị khóa".

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.4_01** | Tìm với từ khóa trống và bộ lọc mặc định | EP (V1, V7, V12) | 1. Chọn menu "Quản lý tài khoản người dùng".<br>2. Giữ bộ lọc mặc định, để trống từ khóa.<br>3. Nhấn nút tìm kiếm. | Từ khóa: *(trống)*<br>Vai trò: `Tất cả`<br>Trạng thái: `Đang hoạt động` | Hiển thị danh sách phân trang gồm 5 tài khoản `CB001`, `CB002`, `CB003`, `CB004`, `CB007` với các cột STT, Mã cán bộ, Họ tên, Email, Vai trò, Trạng thái. |
| **TC_UC1.4_02** | Tìm theo Mã cán bộ, lọc Quản trị viên, trạng thái Tất cả | EP (V2, V8, V13) | 1. Nhập từ khóa, chọn bộ lọc.<br>2. Nhấn nút tìm kiếm. | Từ khóa: `CB007`<br>Vai trò: `Quản trị viên`<br>Trạng thái: `Tất cả` | Hiển thị đúng 1 dòng `CB007` – Vũ Minh Khang – Quản trị viên – Đang hoạt động. |
| **TC_UC1.4_03** | Tìm theo Họ tên, lọc Phòng TCCB, trạng thái Bị khóa | EP (V3, V9, V14) | Như TC_UC1.4_02. | Từ khóa: `Nguyễn Thị Hoa`<br>Vai trò: `Phòng TCCB`<br>Trạng thái: `Bị khóa` | Hiển thị đúng 1 dòng `CB006` – Nguyễn Thị Hoa – Phòng TCCB – Bị khóa. |
| **TC_UC1.4_04** | Tìm theo Email, lọc Phòng TCKT, trạng thái Đang hoạt động | EP (V4, V10, V12) | Như TC_UC1.4_02. | Từ khóa: `cuong.lv@tlu.edu.vn`<br>Vai trò: `Phòng TCKT`<br>Trạng thái: `Đang hoạt động` | Hiển thị đúng 1 dòng `CB003` – Lê Văn Cường – Phòng TCKT – Đang hoạt động. |
| **TC_UC1.4_05** | Tìm theo một phần Họ tên, lọc Cán bộ nhân sự | EP (V5, V11, V13) | Như TC_UC1.4_02. | Từ khóa: `Văn`<br>Vai trò: `Cán bộ nhân sự`<br>Trạng thái: `Tất cả` | Hiển thị đúng 1 dòng `CB005` – Hoàng Văn Em – Bị khóa; `CB001`, `CB003` bị loại do khác vai trò. |
| **TC_UC1.4_06** | Từ khóa không khớp tài khoản nào | EP (V6, V7, V14) | Như TC_UC1.4_02. | Từ khóa: `CB999`<br>Vai trò: `Tất cả`<br>Trạng thái: `Bị khóa` | Hiển thị danh sách rỗng kèm thông báo "Không có tài khoản phù hợp". |
| **TC_UC1.4_07** | Từ khóa khớp tài khoản bị khóa, giữ trạng thái mặc định | EP (V3, V7, V12), Đoán lỗi | Như TC_UC1.4_02, không đổi bộ lọc. | Từ khóa: `Nguyễn Thị Hoa`<br>Vai trò: `Tất cả`<br>Trạng thái: `Đang hoạt động` | Danh sách rỗng kèm "Không có tài khoản phù hợp" do `CB006` đang "Bị khóa". |
| **TC_UC1.4_08** | Lỗi hệ thống khi xử lý tìm kiếm | EP (N1) – luồng E1 | Tiền đề: giả lập ngắt kết nối CSDL.<br>1. Nhập từ khóa.<br>2. Nhấn nút tìm kiếm. | Từ khóa: `CB002` | Báo "Không thể xử lý yêu cầu tìm kiếm. Vui lòng thử lại sau." (E1); use case kết thúc. |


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


**1.6. Use Case: Sửa thông tin tài khoản người dùng**

+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Sửa thông tin tài khoản người dùng                                                                                                  |
+===========================================+=====================================================================================================================================+
| Tác nhân chính                            | Quản trị viên                                                                                                                       |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Cho phép Quản trị viên cập nhật thông tin tài khoản người dùng.                                                                     |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                            |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Quản trị viên chọn một tài khoản và nhấn nút "Sửa".                                                                                 |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Quản trị viên đã đăng nhập hệ thống. Tài khoản cần chỉnh sửa tồn tại trong hệ thống (bất kể trạng thái Đang hoạt động hay Bị khóa). |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Thông tin tài khoản người dùng được cập nhật trong cơ sở dữ liệu.                                                                   |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Không có thay đổi nào được lưu vào hệ thống.                                                                                        |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Tại danh sách, Quản trị viên nhấn "Sửa" trên một dòng tài khoản người dùng.\                                                    |
|                                           | 2. Hệ thống hiển thị biểu mẫu cập nhật với thông tin hiện tại.\                                                                     |
|                                           | 3. Quản trị viên thay đổi Email, Vai trò.\                                                                                          |
|                                           | 4. Quản trị viên nhấn "Lưu".\                                                                                                       |
|                                           | 5. Hệ thống kiểm tra tính hợp lệ: các trường bắt buộc đã điền đầy đủ, Email đúng định dạng và duy nhất, Vai trò hợp lệ.\            |
|                                           | 6. Hệ thống lưu thay đổi.\                                                                                                          |
|                                           | 7. Hệ thống lưu lịch sử thay đổi và thông báo cập nhật thành công.                                                                  |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có.                                                                                                                           |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Dữ liệu nhập không hợp lệ**\                                                                                                  |
|                                           | E1.1. Tại bước 5, hệ thống phát hiện trường dữ liệu không hợp lệ (Email sai định dạng hoặc trùng, Vai trò không hợp lệ).\           |
|                                           | E1.2. Hệ thống hiển thị thông báo lỗi tương ứng.\                                                                                   |
|                                           | E1.3. Luồng quay lại bước 3.                                                                                                        |
|                                           |                                                                                                                                     |
|                                           | **E2: Hủy thao tác**\                                                                                                               |
|                                           | E2.1. Trước bước 4, Quản trị viên nhấn "Hủy".\                                                                                      |
|                                           | E2.2. Hệ thống quay lại màn hình danh sách tài khoản.\                                                                              |
|                                           | E2.3. Use case kết thúc.                                                                                                            |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------+


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.6: SỬA THÔNG TIN TÀI KHOẢN NGƯỜI DÙNG

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP)*

**a) Phân vùng tương đương**

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Email (bắt buộc, duy nhất) | V1: Email mới đúng định dạng, chưa được tài khoản khác dùng; V2: Giữ nguyên Email hiện tại | N1: Để trống; N2: Sai định dạng; N3: Trùng Email của tài khoản khác |
| Vai trò (bắt buộc) | V3: Đổi sang vai trò hợp lệ khác; V4: Giữ nguyên | N4: Bỏ chọn |
| Trạng thái tài khoản được sửa | V5: "Đang hoạt động"; V6: "Bị khóa" | — |

*EP yếu* = max(5, 3, 2) = 5 ca; EP mạnh = 5 × 3 × 2 = 30 ca, không liệt kê vì mọi lớp không hợp lệ đều cho cùng kết quả E1.

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập bằng `CB001` (Quản trị viên), đang ở danh sách tài khoản; `CB003` (`cuong.lv@tlu.edu.vn`, Phòng TCKT) và `CB004` (`dung.pt@tlu.edu.vn`, Cán bộ nhân sự) đang hoạt động, `CB005` (`em.hv@tlu.edu.vn`) bị khóa; Email `an.nv@tlu.edu.vn` thuộc `CB001`.

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.6_01** | Sửa Email và Vai trò của tài khoản đang hoạt động | EP (V1, V3, V5) | 1. Nhấn "Sửa" trên dòng `CB003`.<br>2. Đổi Email và Vai trò.<br>3. Nhấn "Lưu". | Email mới: `cuong.le@tlu.edu.vn`<br>Vai trò mới: `Phòng TCCB` | Biểu mẫu hiện thông tin cũ; sau khi lưu báo cập nhật thành công, danh sách hiện Email, Vai trò mới; lịch sử được ghi nhận. |
| **TC_UC1.6_02** | Sửa Email của tài khoản đang bị khóa | EP (V1, V4, V6) | Như TC_UC1.6_01 với `CB005`, giữ nguyên Vai trò. | Email mới: `em.hoang@tlu.edu.vn`<br>Vai trò: `Cán bộ nhân sự` | Báo cập nhật thành công; Email mới được lưu, trạng thái vẫn "Bị khóa". |
| **TC_UC1.6_03** | Lưu khi giữ nguyên Email hiện tại | EP (V2, V4, V6) | 1. Nhấn "Sửa" trên dòng `CB005`.<br>2. Không thay đổi, nhấn "Lưu". | Email: `em.hv@tlu.edu.vn` | Không báo Email trùng với chính tài khoản đang sửa; báo cập nhật thành công. |
| **TC_UC1.6_04** | Bỏ trống lần lượt Email, Vai trò | EP (N1, N4) | 1. Nhấn "Sửa" trên dòng `CB004`.<br>2. Lần lượt xóa trống từng trường.<br>3. Nhấn "Lưu" sau mỗi lần. | Lần 1: Email *(trống)*<br>Lần 2: Vai trò *(bỏ chọn)* | Mỗi lần báo lỗi trường bị thiếu (E1), quay lại bước chỉnh sửa; dữ liệu của `CB004` không đổi. |
| **TC_UC1.6_05** | Email sai định dạng | EP (N2) | Như TC_UC1.6_04, thay Email. | Lần 1: `cuong.lvtlu.edu.vn`<br>Lần 2: `cuong.lv@` | Cả hai lần báo lỗi Email sai định dạng (E1); dữ liệu không đổi. |
| **TC_UC1.6_06** | Email trùng với tài khoản khác | EP (N3) | Như TC_UC1.6_04, thay Email. | Email: `an.nv@tlu.edu.vn` | Báo lỗi Email đã tồn tại (E1); Email của `CB004` vẫn là `dung.pt@tlu.edu.vn`. |
| **TC_UC1.6_07** | Hủy thao tác sửa | Luồng E2 | 1. Nhấn "Sửa" trên dòng `CB004`, đổi Email.<br>2. Nhấn "Hủy". | Email mới (chưa lưu): `dung.moi@tlu.edu.vn` | Quay lại danh sách tài khoản (E2); Email của `CB004` không đổi. |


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


**1.9. Use Case: Sửa thông tin đơn vị tổ chức nhân sự**

+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Sửa thông tin đơn vị tổ chức nhân sự                                                                                                                                                                                      |
+===========================================+===========================================================================================================================================================================================================================+
| Tác nhân chính                            | Quản trị viên, Phòng TCCB                                                                                                                                                                                                 |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Cho phép Quản trị viên hoặc Phòng TCCB chỉnh sửa thông tin đơn vị tổ chức nhân sự trong cơ cấu tổ chức.                                                                                                                   |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                                                                                  |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Người dùng chọn chức năng "Sửa thông tin đơn vị" tại màn hình chi tiết đơn vị.                                                                                                                                            |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đã đăng nhập hệ thống với vai trò Quản trị viên hoặc Phòng TCCB. Đơn vị tổ chức cần chỉnh sửa đã tồn tại trong hệ thống.                                                                                       |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Thông tin đơn vị được cập nhật thành công. Sơ đồ cơ cấu tổ chức phản ánh dữ liệu mới.                                                                                                                                     |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Thông tin đơn vị không được cập nhật do vi phạm ràng buộc dữ liệu hoặc nghiệp vụ.                                                                                                                                         |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Hệ thống hiển thị sơ đồ đơn vị hiện tại.\                                                                                                                                                                             |
|                                           | 2. Người dùng chọn chức năng "Sửa thông tin đơn vị" của một đơn vị.\                                                                                                                                                      |
|                                           | 3. Hệ thống hiển thị biểu mẫu chỉnh sửa với thông tin hiện tại: Thông tin cơ bản (Tên đơn vị, Mã đơn vị --- không được sửa, Loại đơn vị); Thông tin liên hệ (Địa chỉ, Địa chỉ văn phòng, Email, Số điện thoại, Website).\ |
|                                           | 4. Người dùng chỉnh sửa các thông tin cần thiết.\                                                                                                                                                                         |
|                                           | 5. Người dùng nhấn "Lưu".\                                                                                                                                                                                                |
|                                           | 6. Hệ thống kiểm tra tính hợp lệ của dữ liệu.\                                                                                                                                                                            |
|                                           | 7. Hệ thống hiển thị yêu cầu xác nhận lưu thay đổi.\                                                                                                                                                                      |
|                                           | 8. Người dùng xác nhận.\                                                                                                                                                                                                  |
|                                           | 9. Hệ thống cập nhật thông tin đơn vị.\                                                                                                                                                                                   |
|                                           | 10. Hệ thống lưu lịch sử thay đổi và thông báo cập nhật thành công.                                                                                                                                                       |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có.                                                                                                                                                                                                                 |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Dữ liệu không hợp lệ**\                                                                                                                                                                                             |
|                                           | E1.1. Tại bước 6, hệ thống phát hiện thiếu dữ liệu bắt buộc hoặc định dạng không hợp lệ.\                                                                                                                                 |
|                                           | E1.2. Hệ thống hiển thị cảnh báo và không cho phép lưu.\                                                                                                                                                                  |
|                                           | E1.3. Luồng quay lại bước 4.                                                                                                                                                                                              |
|                                           |                                                                                                                                                                                                                           |
|                                           | **E2: Không được phép chỉnh sửa**\                                                                                                                                                                                        |
|                                           | E2.1. Tại bước 2, nếu đơn vị đang ở trạng thái "Giải thể" hoặc "Sáp nhập".\                                                                                                                                               |
|                                           | E2.2. Hệ thống hiển thị thông báo từ chối chỉnh sửa.\                                                                                                                                                                     |
|                                           | E2.3. Use case kết thúc.                                                                                                                                                                                                  |
|                                           |                                                                                                                                                                                                                           |
|                                           | **E3: Hủy thao tác**\                                                                                                                                                                                                     |
|                                           | E3.1. Trước bước 5, người dùng chọn "Hủy".\                                                                                                                                                                               |
|                                           | E3.2. Hệ thống quay lại sơ đồ cơ cấu tổ chức.                                                                                                                                                                             |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.9: SỬA THÔNG TIN ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Phụ trách: Nguyễn Hải Ninh (2351170609)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP)*

**a) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Trạng thái đơn vị | V1: "Đang hoạt động" | N1: "Giải thể"; N2: "Sáp nhập" |
| Tên đơn vị (bắt buộc) | V2: Có nhập | N3: Để trống |
| Mã đơn vị | V3: Chỉ đọc, không sửa được | — |
| Loại đơn vị | V4: Một trong 7 loại hợp lệ | — |
| Email | V5: Đúng dạng `ten@tenmien` | N4: Sai định dạng |
| Số điện thoại | V6: Đúng 10 chữ số | N5: Chứa ký tự không phải số; N6: Khác 10 chữ số |

*EP yếu = max(3, 2, 2, 3) = 3 ca; các lớp không hợp lệ được tách thành ca riêng để tránh che lỗi.*

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; "Bộ môn CNPM" (mã `CNPM`) đang hoạt động; "Trung tâm Tin học" đã "Giải thể", "Phòng Quản trị" đã "Sáp nhập".

*Giả định:* Số điện thoại hợp lệ gồm đúng 10 chữ số, bắt đầu bằng 0.

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.9_01** | Sửa Tên và Loại đơn vị hợp lệ | EP (V1, V2, V3, V4) | 1. Mở chi tiết "Bộ môn CNPM" → "Sửa thông tin đơn vị".<br>2. Thử nhập vào trường Mã; sửa Tên và Loại.<br>3. Nhấn "Lưu" và xác nhận. | Tên mới: `Bộ môn Kỹ thuật phần mềm`<br>Loại mới: `Trung tâm` | Trường Mã chỉ đọc, giữ `CNPM`; báo cập nhật thành công, sơ đồ hiển thị tên mới, lịch sử thay đổi được ghi. |
| **TC_UC1.9_02** | Sửa thông tin liên hệ hợp lệ | EP (V5, V6) | 1. Như TC_UC1.9_01, sửa Địa chỉ, Email, SĐT, Website.<br>2. Nhấn "Lưu" và xác nhận. | Địa chỉ: `175 Tây Sơn, Đống Đa, Hà Nội`<br>Email: `ktpm@tlu.edu.vn`<br>SĐT: `0912345678`<br>Website: `ktpm.tlu.edu.vn` | Cập nhật thành công; màn hình chi tiết hiển thị đúng thông tin liên hệ mới. |
| **TC_UC1.9_03** | Xóa trống Tên đơn vị | EP (N3) | 1. Mở biểu mẫu sửa, xóa hết Tên đơn vị.<br>2. Nhấn "Lưu". | Tên: *(trống)* | Cảnh báo thiếu dữ liệu bắt buộc, không cho lưu (E1); tên cũ giữ nguyên. |
| **TC_UC1.9_04** | Email sai định dạng | EP (N4) | 1. Mở biểu mẫu sửa, nhập Email sai.<br>2. Nhấn "Lưu". | Lần 1: `ktpm.tlu.edu.vn`<br>Lần 2: `ktpm@` | Mỗi lần: cảnh báo Email không đúng định dạng, không cho lưu (E1). |
| **TC_UC1.9_05** | Số điện thoại sai định dạng | EP (N5, N6) | 1. Mở biểu mẫu sửa, nhập SĐT sai.<br>2. Nhấn "Lưu". | Lần 1: `09123abcde`<br>Lần 2: `091234567` (9 chữ số) | Mỗi lần: cảnh báo SĐT không hợp lệ, không cho lưu (E1). |
| **TC_UC1.9_06** | Sửa đơn vị đã giải thể hoặc sáp nhập | EP (N1, N2) | 1. Mở chi tiết đơn vị.<br>2. Chọn "Sửa thông tin đơn vị". | Lần 1: `Trung tâm Tin học` (Giải thể)<br>Lần 2: `Phòng Quản trị` (Sáp nhập) | Báo từ chối chỉnh sửa (E2); không hiển thị biểu mẫu sửa. |
| **TC_UC1.9_07** | Hủy thao tác sau khi đã sửa dữ liệu | Luồng ngoại lệ E3 | 1. Mở biểu mẫu sửa, đổi Tên đơn vị.<br>2. Nhấn "Hủy". | Tên mới (chưa lưu): `Bộ môn ABC` | Quay lại sơ đồ cơ cấu tổ chức (E3); tên đơn vị giữ giá trị cũ. |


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


**1.11. Use Case: Xem chi tiết thông tin đơn vị tổ chức nhân sự**

+-------------------------------------------+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Xem chi tiết thông tin đơn vị tổ chức nhân sự                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
+===========================================+======================================================================================================================================================================================================================================================================================================================================================================================================================================================================================================+
| Tác nhân chính                            | Quản trị viên, Phòng TCCB                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
+-------------------------------------------+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Cho phép Quản trị viên hoặc Phòng TCCB xem đầy đủ thông tin của một đơn vị tổ chức trong cơ cấu tổ chức.                                                                                                                                                                                                                                                                                                                                                                                             |
+-------------------------------------------+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
+-------------------------------------------+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Người dùng chọn chức năng xem chi tiết một đơn vị trong menu "Cơ cấu tổ chức".                                                                                                                                                                                                                                                                                                                                                                                                                       |
+-------------------------------------------+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đã đăng nhập hệ thống với vai trò Quản trị viên hoặc Phòng TCCB. Đơn vị tổ chức đã tồn tại trong hệ thống.                                                                                                                                                                                                                                                                                                                                                                                |
+-------------------------------------------+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Thông tin chi tiết của đơn vị được hiển thị từ dữ liệu hiện có trong hệ thống; không có dữ liệu nào bị thay đổi.                                                                                                                                                                                                                                                                                                                                                                                     |
+-------------------------------------------+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Không hiển thị được dữ liệu do lỗi hệ thống hoặc đơn vị không tồn tại.                                                                                                                                                                                                                                                                                                                                                                                                                               |
+-------------------------------------------+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Hệ thống hiển thị sơ đồ cây cơ cấu tổ chức.\                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|                                           | 2. Người dùng chọn một đơn vị trong cây.\                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|                                           | 3. Hệ thống hiển thị thông tin chi tiết đơn vị gồm các tab: Tab "Tổng quan" (Tên đơn vị, Mã đơn vị, Loại đơn vị, Đơn vị cha, Ngày thành lập, Thông tin liên hệ, Trạng thái hiện tại: Đang hoạt động / Sáp nhập / Giải thể); Tab "Nhân sự" (Danh sách nhân sự thuộc đơn vị: Họ tên, Mã cán bộ, Chức vụ, Ngày bắt đầu); Tab "Đơn vị trực thuộc" (Danh sách các đơn vị con trực thuộc); Tab "Lịch sử" (Lịch sử bổ nhiệm/miễn nhiệm chức vụ và lịch sử thay đổi tổ chức: thành lập, sáp nhập, giải thể). |
+-------------------------------------------+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
+-------------------------------------------+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Đơn vị không tồn tại hoặc không có quyền truy cập**\                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|                                           | E1.1. Tại bước 2, nếu đơn vị không tồn tại hoặc người dùng không có quyền truy cập.\                                                                                                                                                                                                                                                                                                                                                                                                                 |
|                                           | E1.2. Hệ thống hiển thị thông báo phù hợp.\                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|                                           | E1.3. Use case kết thúc.                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|                                           |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|                                           | **E2: Lỗi tải dữ liệu**\                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|                                           | E2.1. Tại bước 3, nếu xảy ra lỗi khi tải dữ liệu đơn vị.\                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|                                           | E2.2. Hệ thống hiển thị thông báo "Không thể tải thông tin đơn vị. Vui lòng thử lại sau."\                                                                                                                                                                                                                                                                                                                                                                                                           |
|                                           | E2.3. Use case kết thúc.                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
+-------------------------------------------+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.11: XEM CHI TIẾT THÔNG TIN ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Phụ trách: Nguyễn Hải Ninh (2351170609)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP)*

**a) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Đơn vị được chọn | V1: Tồn tại trong hệ thống | N1: Không tồn tại |
| Trạng thái đơn vị | V2: "Đang hoạt động"; V3: "Giải thể"; V4: "Sáp nhập" | — |
| Quyền truy cập | V5: Quản trị viên / Phòng TCCB | N2: Không có quyền |
| Dữ liệu tab Nhân sự / Đơn vị trực thuộc | V6: Có dữ liệu; V7: Danh sách rỗng | — |
| Tải dữ liệu | V8: Thành công | N3: Lỗi khi tải |

*EP yếu = max(2, 3, 2, 2, 2) = 3 ca; các lớp bị che (V3, V4, V7, N3) được phủ bằng ca riêng.*

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; "Khoa CNTT" đang hoạt động, đơn vị cha "Trường Đại học Thủy Lợi", có 3 nhân sự, 2 đơn vị con ("Bộ môn CNPM", "Bộ môn Mạng máy tính") và lịch sử thành lập, bổ nhiệm, miễn nhiệm; "Trung tâm Tin học" đã "Giải thể", "Phòng Quản trị" đã "Sáp nhập".

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.11_01** | Xem tab "Tổng quan" của đơn vị đang hoạt động | EP (V1, V2, V5, V8) | 1. Vào "Cơ cấu tổ chức", chọn "Khoa CNTT" trên cây.<br>2. Mở tab "Tổng quan". | Đơn vị: `Khoa CNTT` | Hiển thị đúng Tên, Mã, Loại, Đơn vị cha, Ngày thành lập, Thông tin liên hệ, Trạng thái "Đang hoạt động"; không dữ liệu nào bị thay đổi. |
| **TC_UC1.11_02** | Xem các tab Nhân sự, Đơn vị trực thuộc, Lịch sử | EP (V6) | 1. Chọn "Khoa CNTT".<br>2. Lần lượt mở tab "Nhân sự", "Đơn vị trực thuộc", "Lịch sử". | Đơn vị: `Khoa CNTT` | Tab Nhân sự: đủ 3 người (Họ tên, Mã cán bộ, Chức vụ, Ngày bắt đầu); tab Đơn vị trực thuộc: đúng 2 đơn vị con; tab Lịch sử: đủ sự kiện thành lập, bổ nhiệm, miễn nhiệm. |
| **TC_UC1.11_03** | Xem đơn vị không có nhân sự và đơn vị con | EP (V7) | Tiền đề: "PTN Phần mềm" chưa có nhân sự, không có đơn vị con.<br>1. Chọn "PTN Phần mềm".<br>2. Mở tab "Nhân sự" và "Đơn vị trực thuộc". | Đơn vị: `PTN Phần mềm` | Hai tab hiển thị danh sách rỗng, không báo lỗi. |
| **TC_UC1.11_04** | Xem chi tiết đơn vị đã giải thể hoặc sáp nhập | EP (V3, V4) | 1. Chọn đơn vị trên cây.<br>2. Mở tab "Tổng quan" và "Lịch sử". | Lần 1: `Trung tâm Tin học`<br>Lần 2: `Phòng Quản trị` | Vẫn xem được chi tiết; Trạng thái lần lượt là "Giải thể" / "Sáp nhập"; tab Lịch sử có sự kiện tương ứng. |
| **TC_UC1.11_05** | Truy cập đơn vị không tồn tại | EP (N1) | 1. Truy cập trực tiếp đường dẫn chi tiết đơn vị với mã không tồn tại. | Mã đơn vị: `KHONGTONTAI999` | Hiển thị thông báo đơn vị không tồn tại (E1); use case kết thúc. |
| **TC_UC1.11_06** | Người dùng không có quyền xem đơn vị | EP (N2) | Tiền đề: Đăng nhập vai trò Giảng viên.<br>1. Truy cập trực tiếp đường dẫn chi tiết "Khoa CNTT". | Tài khoản: vai trò `Giảng viên` | Từ chối truy cập, thông báo không có quyền (E1). |
| **TC_UC1.11_07** | Lỗi khi tải dữ liệu đơn vị | EP (N3) | Tiền đề: Giả lập mất kết nối tới CSDL trên môi trường kiểm thử.<br>1. Chọn "Khoa CNTT" trên cây. | Đơn vị: `Khoa CNTT` | Báo "Không thể tải thông tin đơn vị. Vui lòng thử lại sau." (E2). |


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


### 1.14. Use Case: Sửa danh mục hệ số lương

+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Sửa danh mục hệ số lương                                                                                                                                                                                           |
+===========================================+====================================================================================================================================================================================================================+
| Tác nhân chính                            | Phòng TCCB                                                                                                                                                                                                         |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Phòng TCCB sửa hệ số lương theo bậc và ngạch phục vụ cho việc quản lý và nhập liệu thông tin nhân sự nếu như nhập liệu sai sót.                                                                                    |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                                                                           |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Tại màn hình danh sách danh mục hệ số lương, Phòng TCCB chọn chức năng "Sửa".                                                                                                                                      |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đăng nhập với vai trò Phòng TCCB. Danh mục hệ số lương cần chỉnh sửa đã tồn tại trong hệ thống. Danh mục hệ số lương đang ở trạng thái "Đang sử dụng". Hệ số lương chưa được hồ sơ nhân sự nào sử dụng. |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Sửa hệ số lương theo ngạch/bậc thành công                                                                                                                                                                          |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Hệ số lương không được cập nhật trong CSDL                                                                                                                                                                         |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Phòng TCCB truy cập chức năng sửa hệ số lương của một bản ghi hệ số lương đã được cấu hình.\                                                                                                                   |
|                                           | 2. Hệ thống hiển thị màn hình nhập hệ số lương.\                                                                                                                                                                   |
|                                           | 3. Phòng TCCB sửa các các thông tin\                                                                                                                                                                               |
|                                           | • Ngạch viên chức\                                                                                                                                                                                                 |
|                                           | • Bậc lương\                                                                                                                                                                                                       |
|                                           | • Hệ số lương mỗi bậc\                                                                                                                                                                                             |
|                                           | 4. Phòng TCCB bấm lưu\                                                                                                                                                                                             |
|                                           | 5. Hệ thống kiểm tra dữ liệu hợp lệ\                                                                                                                                                                               |
|                                           | 6. Hệ thống cập nhật thông tin.\                                                                                                                                                                                   |
|                                           | 7. Hệ thống lưu lịch sử thay đổi và thông báo cập nhật thành công.                                                                                                                                                 |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có                                                                                                                                                                                                           |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Dữ liệu lưu không hợp lệ**\                                                                                                                                                                                  |
|                                           | 1. Tại bước 5, Hệ thống validate phát hiện lỗi:\                                                                                                                                                                   |
|                                           | • Bậc lương trong cùng ngạch đã tồn tại\                                                                                                                                                                           |
|                                           | • Hệ số lương phải là số thực, không được nhỏ hơn 0\                                                                                                                                                               |
|                                           | • Bậc lương phải là số nguyên\                                                                                                                                                                                     |
|                                           | • Thông tin bắt buộc đầy đủ\                                                                                                                                                                                       |
|                                           | 2. Hệ thống báo lỗi\                                                                                                                                                                                               |
|                                           | 3. Dữ liệu không được lưu                                                                                                                                                                                          |
|                                           |                                                                                                                                                                                                                    |
|                                           | **E2: Danh mục đang ở trạng thái "Ngừng sử dụng"**\                                                                                                                                                                |
|                                           | 1. Tại bước 1, hệ thống phát hiện danh mục hệ số lương đang ở trạng thái "Ngừng sử dụng".\                                                                                                                         |
|                                           | 2. Hệ thống vô hiệu hóa nút "Sửa" hoặc hiển thị thông báo: "Không thể chỉnh sửa danh mục đã ngừng sử dụng."                                                                                                        |
|                                           |                                                                                                                                                                                                                    |
|                                           | **E3: Phòng TCCB hủy thao tác**\                                                                                                                                                                                   |
|                                           | 1. Tại bước 2, Phòng TCCB nhấn "Hủy"\                                                                                                                                                                              |
|                                           | 2. Hệ thống quay lại màn hình danh sách bậc lương                                                                                                                                                                  |
|                                           |                                                                                                                                                                                                                    |
|                                           | **E4: Hệ số lương đã được hồ sơ nhân sự sử dụng**\                                                                                                                                                                 |
|                                           | 1. Tại bước 1, hệ thống phát hiện hệ số lương đã được ít nhất một hồ sơ nhân sự sử dụng.\                                                                                                                          |
|                                           | 2. Hệ thống hiển thị thông báo: "Không thể chỉnh sửa hệ số lương đã được sử dụng trong hồ sơ nhân sự."\                                                                                                            |
|                                           | 3. Hệ thống vô hiệu hóa nút "Sửa".                                                                                                                                                                                 |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.14: SỬA DANH MỤC HỆ SỐ LƯƠNG

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Bảng quyết định, Phân vùng tương đương (EP)*

**a) Bảng quyết định và phân vùng dữ liệu sửa**

- **C1:** Danh mục đang "Đang sử dụng". **C2:** Hệ số lương chưa được hồ sơ nhân sự nào sử dụng. **C3:** Dữ liệu sửa hợp lệ.
- **A1:** Chặn sửa, báo "Không thể chỉnh sửa danh mục đã ngừng sử dụng." (E2). **A2:** Chặn sửa, báo "Không thể chỉnh sửa hệ số lương đã được sử dụng trong hồ sơ nhân sự." (E4). **A3:** Báo lỗi, không lưu (E1). **A4:** Cập nhật thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Ca kiểm thử | TC_06 | TC_07 | TC_03, TC_04, TC_05 | TC_01, TC_02 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → tổng 8 = 2³.

| Điều kiện (C3) | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Ngạch viên chức | V1: Chọn một ngạch | N1: Bỏ chọn |
| Bậc lương | V2: Số nguyên, không trùng bản ghi khác cùng ngạch (giữ nguyên bậc của chính nó vẫn hợp lệ) | N2: Để trống; N3: Không phải số nguyên; N4: Trùng bậc bản ghi khác cùng ngạch |
| Hệ số lương | V3: Số thực ≥ 0 | N5: Để trống; N6: Nhỏ hơn 0 |

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; ngạch Giảng viên (V.07.01.03) có bậc 1 (2.34), bậc 2 (2.67) đang sử dụng, chưa hồ sơ nào dùng và bậc 3 (3.00) đang sử dụng, đã được hồ sơ CB001 dùng; ngạch Chuyên viên (01.003) bậc 2 ở trạng thái "Ngừng sử dụng"; ngạch Giảng viên chính (V.07.01.02) chỉ có bậc 5.

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.14_01** | Sửa hệ số, giữ nguyên ngạch và bậc | Bảng QĐ (R4), EP (V1, V2, V3) | 1. Chọn bản ghi Giảng viên bậc 2, nhấn "Sửa".<br>2. Đổi hệ số, giữ ngạch và bậc.<br>3. Bấm lưu. | Ngạch: `Giảng viên (V.07.01.03)`<br>Bậc: `2`<br>Hệ số: `2.67` → `2.70` | Báo cập nhật thành công; bậc 2 có hệ số 2.70, không bị báo trùng với chính nó; lịch sử ghi giá trị cũ/mới. |
| **TC_UC1.14_02** | Đổi sang ngạch chưa có bậc đó | Bảng QĐ (R4), EP (V1, V2) | Như TC_UC1.14_01, đổi ngạch sang Giảng viên chính, giữ bậc 2. | Ngạch: `Giảng viên (V.07.01.03)` → `Giảng viên chính (V.07.01.02)`<br>Bậc: `2`<br>Hệ số: `4.74` | Cập nhật thành công; bản ghi thuộc ngạch GVC bậc 2, hệ số 4.74. |
| **TC_UC1.14_03** | Sửa bậc trùng bản ghi khác cùng ngạch | Bảng QĐ (R3), EP (N4) | Như TC_UC1.14_01, đổi bậc 2 thành 1. | Bậc: `2` → `1`<br>Hệ số: `2.67` | Báo "Bậc lương trong cùng ngạch đã tồn tại" (E1); không lưu. |
| **TC_UC1.14_04** | Bậc không nguyên hoặc hệ số âm | Bảng QĐ (R3), EP (N3, N6) | Như TC_UC1.14_01, lần lượt nhập từng giá trị sai. | Lần 1: Bậc `2.5`<br>Lần 2: Hệ số `-0.01` | Lần 1 báo "Bậc lương phải là số nguyên", lần 2 báo "Hệ số lương phải là số thực, không được nhỏ hơn 0" (E1); không lưu. |
| **TC_UC1.14_05** | Xóa trống trường bắt buộc | Bảng QĐ (R3), EP (N1, N2, N5) | Như TC_UC1.14_01, lần lượt xóa trống từng trường Ngạch, Bậc, Hệ số. | Bản ghi: `Giảng viên (V.07.01.03)` bậc `2` | Mỗi lần báo lỗi thiếu thông tin bắt buộc tại đúng trường trống (E1); không lưu. |
| **TC_UC1.14_06** | Sửa danh mục đang "Ngừng sử dụng" | Bảng QĐ (R1) | 1. Chọn bản ghi Chuyên viên bậc 2.<br>2. Chọn "Sửa". | Bản ghi: `Chuyên viên (01.003)` bậc `2` | Nút "Sửa" bị vô hiệu hóa hoặc báo "Không thể chỉnh sửa danh mục đã ngừng sử dụng." (E2). |
| **TC_UC1.14_07** | Sửa hệ số đã được hồ sơ nhân sự dùng | Bảng QĐ (R2) | 1. Chọn bản ghi Giảng viên bậc 3.<br>2. Chọn "Sửa". | Bản ghi: `Giảng viên (V.07.01.03)` bậc `3`<br>Hồ sơ: `CB001` | Báo "Không thể chỉnh sửa hệ số lương đã được sử dụng trong hồ sơ nhân sự.", nút "Sửa" bị vô hiệu hóa (E4). |
| **TC_UC1.14_08** | Hủy thao tác trên màn hình sửa | Luồng ngoại lệ E3 | Như TC_UC1.14_01, đổi hệ số rồi nhấn "Hủy". | Hệ số (chưa lưu): `2.80` | Quay lại màn hình danh sách (E3); bậc 2 vẫn có hệ số 2.67. |

