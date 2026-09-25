
**1.16. Use Case: Thay đổi trạng thái danh mục hệ số lương**

  -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tên use case                                Thay đổi trạng thái danh mục hệ số lương
  ------------------------------------------- -----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tác nhân chính                              Phòng TCCB

  Mục đích (mô tả)                            Cho phép Phòng TCCB thay đổi trạng thái của danh mục hệ số lương giữa "Đang sử dụng" và "Ngừng sử dụng", nhằm kiểm soát việc áp dụng hệ số lương cho hồ sơ nhân sự mới, đồng thời bảo toàn dữ liệu và liên kết với các hồ sơ đã tồn tại.

  Mức độ ưu tiên (Priority)                   Bắt buộc

  Điều kiện kích hoạt (Trigger)               Tại màn hình danh sách danh mục hệ số lương, Phòng TCCB chọn chức năng "Thay đổi trạng thái".

  Điều kiện tiên quyết (Precondition)         Người dùng đăng nhập với vai trò Phòng TCCB. Danh mục hệ số lương cần thay đổi trạng thái đã tồn tại trong hệ thống.

  Điều kiện thành công (Post-condition)       Danh mục hệ số lương được cập nhật sang trạng thái mới ("Đang sử dụng" ↔ "Ngừng sử dụng"). Nếu chuyển sang "Ngừng sử dụng": hệ số lương không còn được chọn khi tạo hoặc chỉnh sửa hồ sơ nhân sự mới; các hồ sơ nhân sự đã sử dụng hệ số lương này không bị ảnh hưởng. Nếu chuyển sang "Đang sử dụng": hệ số lương được phép chọn lại khi tạo hoặc chỉnh sửa hồ sơ nhân sự.

  Điều kiện thất bại                          Không thể cập nhật trạng thái mới trong CSDL

  Luồng sự kiện chính (Basic Flow)            1\. Phòng TCCB chọn một danh mục hệ số lương đang ở trạng thái "Đang sử dụng" trong danh sách.\
                                              2. Phòng TCCB chọn chức năng "Thay đổi trạng thái".\
                                              3. Hệ thống hiển thị hộp thoại xác nhận chuyển trạng thái sang "Ngừng sử dụng".\
                                              4. Phòng TCCB xác nhận thao tác.\
                                              5. Hệ thống cập nhật trạng thái danh mục hệ số lương thành "Ngừng sử dụng".\
                                              6. Hệ thống lưu lịch sử thay đổi và thông báo cập nhật thành công.

  Luồng sự kiện thay thế (Alternative Flow)   **A1: Kích hoạt lại danh mục đang ở trạng thái "Ngừng sử dụng"**\
                                              1. Tại bước 1, Phòng TCCB chọn một danh mục hệ số lương đang ở trạng thái "Ngừng sử dụng".\
                                              2. Phòng TCCB chọn chức năng "Thay đổi trạng thái".\
                                              3. Hệ thống hiển thị hộp thoại xác nhận chuyển trạng thái sang "Đang sử dụng".\
                                              4. Phòng TCCB xác nhận thao tác.\
                                              5. Hệ thống cập nhật trạng thái danh mục hệ số lương thành "Đang sử dụng".\
                                              6. Hệ thống lưu lịch sử thay đổi và thông báo cập nhật thành công.

  Luồng sự kiện ngoại lệ (Exception Flow)     **E1: Hủy thao tác**\
                                              1. Tại bước 3, Phòng TCCB chọn "Hủy".\
                                              2. Hệ thống đóng hộp thoại xác nhận và quay lại màn hình danh sách.
  -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.16: THAY ĐỔI TRẠNG THÁI DANH MỤC HỆ SỐ LƯƠNG

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Sơ đồ chuyển trạng thái, Bảng quyết định*

**a) Chuyển trạng thái và bảng quyết định**

| Mã | Trạng thái hiện tại | Sự kiện | Trạng thái kế tiếp |
| :--- | :--- | :--- | :--- |
| T1 | Đang sử dụng | Thay đổi trạng thái → Xác nhận (luồng chính) | Ngừng sử dụng |
| T2 | Ngừng sử dụng | Thay đổi trạng thái → Xác nhận (A1) | Đang sử dụng |
| T3 | Đang sử dụng | Thay đổi trạng thái → Hủy (E1) | Đang sử dụng |
| T4 | Ngừng sử dụng | Thay đổi trạng thái → Hủy (E1) | Ngừng sử dụng |

*Ca phủ:* T1 – TC_01, TC_02, TC_03; T2 – TC_04; T3 – TC_05; T4 – TC_06; chuỗi T1 → T2 → T1 – TC_07.

- **C1:** Danh mục đang "Đang sử dụng". **C2:** Phòng TCCB xác nhận tại hộp thoại.
- **A1:** Chuyển sang "Ngừng sử dụng". **A2:** Chuyển sang "Đang sử dụng". **A3:** Đóng hộp thoại, giữ nguyên trạng thái.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | T | F | – |
| C2 | T | T | F |
| Hành động | A1 | A2 | A3 |
| Ca kiểm thử | TC_01, TC_02 | TC_04 | TC_05, TC_06 |

*Kiểm tra đầy đủ:* R1 = 1, R2 = 1, R3 = 2 → tổng 4 = 2².

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; ngạch Giảng viên (V.07.01.03) có bậc 1 (2.34), bậc 2 (2.67) đang sử dụng, chưa hồ sơ nào dùng và bậc 3 (3.00) đang sử dụng, đã được hồ sơ CB001 "Nguyễn Văn An" dùng; ngạch Chuyên viên (01.003) có bậc 1 đang sử dụng và bậc 2 (2.67) "Ngừng sử dụng".

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.16_01** | Ngừng sử dụng hệ số chưa được hồ sơ dùng | Chuyển trạng thái (T1), Bảng QĐ (R1) | 1. Chọn bản ghi trong danh sách.<br>2. Chọn "Thay đổi trạng thái".<br>3. Xác nhận tại hộp thoại. | Bản ghi: `Giảng viên (V.07.01.03)` bậc `1` | Hộp thoại đề xuất "Ngừng sử dụng"; sau xác nhận bản ghi chuyển "Ngừng sử dụng", báo cập nhật thành công, lịch sử ghi nhận. |
| **TC_UC1.16_02** | Ngừng sử dụng hệ số đã được hồ sơ dùng | Chuyển trạng thái (T1), Bảng QĐ (R1) | Như TC_UC1.16_01, sau đó mở hồ sơ CB001. | Bản ghi: `Giảng viên (V.07.01.03)` bậc `3`<br>Hồ sơ: `CB001` | Bản ghi chuyển "Ngừng sử dụng"; hồ sơ CB001 vẫn giữ ngạch Giảng viên, bậc 3, hệ số 3.00. |
| **TC_UC1.16_03** | Hệ số ngừng sử dụng không được chọn cho hồ sơ mới | Chuyển trạng thái (T1) | Tiền đề: đã thực hiện TC_UC1.16_01.<br>1. Mở chức năng tạo hồ sơ nhân sự.<br>2. Mở danh sách chọn hệ số của ngạch Giảng viên. | Ngạch: `Giảng viên (V.07.01.03)` | Danh sách chọn không có bậc 1; bậc 2, bậc 3 vẫn có. |
| **TC_UC1.16_04** | Kích hoạt lại hệ số đang ngừng sử dụng | Chuyển trạng thái (T2), Bảng QĐ (R2) | Như TC_UC1.16_01, chọn bản ghi Chuyên viên bậc 2; sau đó mở danh sách chọn hệ số khi tạo hồ sơ. | Bản ghi: `Chuyên viên (01.003)` bậc `2` | Hộp thoại đề xuất "Đang sử dụng"; bản ghi chuyển "Đang sử dụng", báo cập nhật thành công (A1); bậc 2 xuất hiện lại trong danh sách chọn. |
| **TC_UC1.16_05** | Hủy khi chuyển sang ngừng sử dụng | Chuyển trạng thái (T3), Bảng QĐ (R3) | 1. Chọn bản ghi, chọn "Thay đổi trạng thái".<br>2. Tại hộp thoại chọn "Hủy". | Bản ghi: `Giảng viên (V.07.01.03)` bậc `1` | Đóng hộp thoại, quay lại danh sách (E1); bản ghi vẫn "Đang sử dụng", lịch sử không có dòng mới. |
| **TC_UC1.16_06** | Hủy khi kích hoạt lại | Chuyển trạng thái (T4), Bảng QĐ (R3) | Như TC_UC1.16_05. | Bản ghi: `Chuyên viên (01.003)` bậc `2` | Đóng hộp thoại, quay lại danh sách (E1); bản ghi vẫn "Ngừng sử dụng". |
| **TC_UC1.16_07** | Ngừng, kích hoạt lại rồi ngừng liên tiếp | Chuyển trạng thái (T1 → T2 → T1) | 1. Đổi sang "Ngừng sử dụng", xác nhận.<br>2. Đổi lại "Đang sử dụng", xác nhận.<br>3. Đổi tiếp "Ngừng sử dụng", xác nhận.<br>4. Xem lịch sử thay đổi. | Bản ghi: `Giảng viên (V.07.01.03)` bậc `2` | Trạng thái lần lượt đúng theo từng bước; lịch sử có đúng 3 dòng theo thứ tự; hệ số 2.67 không đổi. |


**1.17. Use Case: Thêm mới danh mục loại phụ cấp**

+-------------------------------------------+-------------------------------------------------------------------------------------------+
| Tên use case                              | Thêm mới danh mục loại phụ cấp                                                            |
+===========================================+===========================================================================================+
| Tác nhân chính                            | Phòng TCCB                                                                                |
+-------------------------------------------+-------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Phòng TCCB thêm mới loại phụ cấp phục vụ cho việc quản lý và nhập liệu thông tin nhân sự. |
+-------------------------------------------+-------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                  |
+-------------------------------------------+-------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Tại màn hình danh sách danh mục loại phụ cấp, Phòng TCCB chọn chức năng "Thêm".           |
+-------------------------------------------+-------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đăng nhập với vai trò Phòng TCCB.                                              |
+-------------------------------------------+-------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Danh mục loại phụ cấp được thêm thành công                                                |
+-------------------------------------------+-------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Loại phụ cấp không được cập nhật mới trong CSDL                                           |
+-------------------------------------------+-------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Phòng TCCB truy cập chức năng thêm mới danh mục loại phụ cấp.\                        |
|                                           | 2. Hệ thống hiển thị màn hình nhập danh mục loại phụ cấp.\                                |
|                                           | 3. Phòng TCCB thêm các các thông tin\                                                     |
|                                           | • Tên loại phụ cấp\                                                                       |
|                                           | • Mô tả\                                                                                  |
|                                           | • Cách tính\                                                                              |
|                                           | 4. Phòng TCCB bấm lưu\                                                                    |
|                                           | 5. Hệ thống kiểm tra dữ liệu hợp lệ\                                                      |
|                                           | 6. Hệ thống lưu thông tin thành công\                                                     |
|                                           | 7. Hệ thống lưu lịch sử thay đổi và thông báo thêm thành công.                            |
+-------------------------------------------+-------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | **Không có**                                                                              |
+-------------------------------------------+-------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Dữ liệu lưu không hợp lệ**\                                                         |
|                                           | 1. Tại bước 5, Hệ thống validate phát hiện lỗi:\                                          |
|                                           | • Tên loại phụ cấp dài quá 200 từ, có ký tự đặc biệt không hợp lệ.\                       |
|                                           | • Thông tin bắt buộc đầy đủ\                                                              |
|                                           | 2. Hệ thống báo lỗi\                                                                      |
|                                           | 3. Dữ liệu không được lưu                                                                 |
|                                           |                                                                                           |
|                                           | **E2: Hủy thao tác**\                                                                     |
|                                           | 1. Tại bước 2, Phòng TCCB chọn "Hủy". 2.Quay lại màn hình danh sách.                      |
+-------------------------------------------+-------------------------------------------------------------------------------------------+


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.17: THÊM MỚI DANH MỤC LOẠI PHỤ CẤP

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP), Phân tích giá trị biên (BVA)*

**a) Phân vùng tương đương và giá trị biên**

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Tên loại phụ cấp (bắt buộc) | V1: 1–200 ký tự, chỉ gồm chữ, số, khoảng trắng và dấu `-` `(` `)` `,` `.` `/` | N1: Để trống; N2: Dài hơn 200 ký tự; N3: Chứa ký tự đặc biệt không hợp lệ |
| Mô tả | V2: Có nhập; V3: Để trống | — |
| Cách tính (bắt buộc) | V4: Chọn một giá trị | N4: Không chọn |

| Giá trị | min- | min | min+ | nom | max- | max | max+ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Độ dài tên (ký tự) | 0 | 1 | 2 | 100 | 199 | 200 | 201 |

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; danh mục đã có "Phụ cấp chức vụ", "Phụ cấp thâm niên nhà giáo".

*Giả định:* "200 từ" hiểu là 200 ký tự; Tên và Cách tính bắt buộc, Mô tả không bắt buộc.

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.17_01** | Thêm mới loại phụ cấp đầy đủ thông tin hợp lệ | EP (V1, V2, V4), BVA (nom) | 1. Tại danh sách danh mục loại phụ cấp, nhấn "Thêm".<br>2. Nhập Tên, Mô tả, chọn Cách tính.<br>3. Bấm lưu. | Tên: `Phụ cấp trách nhiệm`<br>Mô tả: `Áp dụng cho cán bộ kiêm nhiệm công tác quản lý`<br>Cách tính: `Hệ số × lương cơ sở` | Báo thêm thành công; danh sách có "Phụ cấp trách nhiệm"; lịch sử thay đổi ghi nhận thao tác thêm. |
| **TC_UC1.17_02** | Thêm mới với Mô tả để trống | EP (V3) | Như TC_UC1.17_01, để trống Mô tả. | Tên: `Phụ cấp ưu đãi nghề`<br>Mô tả: *(trống)*<br>Cách tính: `Tỷ lệ % trên lương` | Thêm thành công. |
| **TC_UC1.17_03** | Tên tại biên độ dài hợp lệ | BVA (min, max) | Như TC_UC1.17_01, lần lượt nhập từng tên (khôi phục dữ liệu giữa hai lần). | Cách tính: `Số tiền cố định`<br>Lần 1: Tên `A` (1 ký tự)<br>Lần 2: Tên gồm chữ `a` lặp 200 lần | Cả 2 lần thêm thành công; tên được lưu đầy đủ, không bị cắt. |
| **TC_UC1.17_04** | Tên dài hơn giới hạn | BVA (max+), EP (N2) | Như TC_UC1.17_01. | Tên: chữ `a` lặp 201 lần<br>Cách tính: `Số tiền cố định` | Báo lỗi tên loại phụ cấp dài quá giới hạn (E1); dữ liệu không được lưu. |
| **TC_UC1.17_05** | Tên chứa ký tự đặc biệt không hợp lệ | EP (N3) | Như TC_UC1.17_01, lần lượt nhập từng tên. | Cách tính: `Số tiền cố định`<br>Lần 1: `Phụ cấp @#$%`<br>Lần 2: `Phụ cấp*độc hại!` | Cả 2 lần báo lỗi tên có ký tự đặc biệt không hợp lệ (E1); không lưu. |
| **TC_UC1.17_06** | Tên có dấu tiếng Việt, số và dấu cho phép | EP (V1) | Như TC_UC1.17_01. | Tên: `Phụ cấp trách nhiệm (cấp khoa) - loại 1`<br>Cách tính: `Tỷ lệ % trên lương` | Thêm thành công; tên hiển thị đúng dấu tiếng Việt. |
| **TC_UC1.17_07** | Thiếu thông tin bắt buộc | EP (N1, N4), BVA (min-) | Như TC_UC1.17_01, lần lượt để trống Tên, rồi bỏ chọn Cách tính. | Lần 1: Tên *(trống)*, Cách tính `Số tiền cố định`<br>Lần 2: Tên `Phụ cấp thu hút`, Cách tính *(chưa chọn)* | Mỗi lần báo lỗi thiếu thông tin bắt buộc tại đúng trường (E1); không lưu. |
| **TC_UC1.17_08** | Hủy thao tác trên màn hình nhập | Luồng ngoại lệ E2 | 1. Nhấn "Thêm", nhập dữ liệu.<br>2. Chọn "Hủy". | Tên: `Phụ cấp công vụ`<br>Cách tính: `Tỷ lệ % trên lương` | Quay lại màn hình danh sách (E2); không có "Phụ cấp công vụ". |


**1.18. Use Case: Sửa danh mục loại phụ cấp**

+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Sửa danh mục loại phụ cấp                                                                                                                                           |
+===========================================+=====================================================================================================================================================================+
| Tác nhân chính                            | Phòng TCCB                                                                                                                                                          |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Phòng TCCB sửa loại phụ cấp phục vụ cho việc quản lý và nhập liệu thông tin nhân sự nếu có nhập liệu danh mục sai sót                                               |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                            |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Tại màn hình danh sách danh mục loại phụ cấp, Phòng TCCB chọn chức năng "Sửa".                                                                                      |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đăng nhập với vai trò Phòng TCCB. Danh mục loại phụ cấp cần chỉnh sửa đã tồn tại trong hệ thống. Danh mục loại phụ cấp đang ở trạng thái "Đang sử dụng". |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Danh mục loại phụ cấp được sửa thành công                                                                                                                           |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Loại phụ cấp không được cập nhật trong CSDL                                                                                                                         |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Phòng TCCB truy cập chức năng sửa loại phụ cấp đã tồn tại.\                                                                                                     |
|                                           | 2. Hệ thống hiển thị màn hình sửa danh mục loại phụ cấp.\                                                                                                           |
|                                           | 3. Phòng TCCB sửa các các thông tin\                                                                                                                                |
|                                           | • Tên loại phụ cấp\                                                                                                                                                 |
|                                           | • Mô tả\                                                                                                                                                            |
|                                           | • Cách tính\                                                                                                                                                        |
|                                           | 4. Phòng TCCB bấm lưu\                                                                                                                                              |
|                                           | 5. Hệ thống kiểm tra dữ liệu hợp lệ\                                                                                                                                |
|                                           | 6. Hệ thống lưu thông tin thành công\                                                                                                                               |
|                                           | 7. Hệ thống lưu lịch sử thay đổi và thông báo cập nhật thành công.                                                                                                  |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có                                                                                                                                                            |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Dữ liệu lưu không hợp lệ**\                                                                                                                                   |
|                                           | 1. Tại bước 5, Hệ thống validate phát hiện lỗi:\                                                                                                                    |
|                                           | 2. Tên loại phụ cấp dài quá 200 từ, có ký tự đặc biệt không hợp lệ.\                                                                                                |
|                                           | 3. Thông tin bắt buộc đầy đủ\                                                                                                                                       |
|                                           | 4. Hệ thống báo lỗi\                                                                                                                                                |
|                                           | 5. Dữ liệu không được lưu                                                                                                                                           |
|                                           |                                                                                                                                                                     |
|                                           | **E2: Danh mục đang ở trạng thái "Ngừng sử dụng"**\                                                                                                                 |
|                                           | 1. Tại bước 1, hệ thống phát hiện danh mục loại phụ cấp đang ở trạng thái "Ngừng sử dụng".\                                                                         |
|                                           | 2. Hệ thống vô hiệu hóa nút "Sửa" hoặc hiển thị thông báo: "Không thể chỉnh sửa danh mục đã ngừng sử dụng."                                                         |
|                                           |                                                                                                                                                                     |
|                                           | **E3: Hủy thao tác**\                                                                                                                                               |
|                                           | 1. Tại bước 2, Phòng TCCB chọn "Hủy". 2.Quay lại màn hình danh sách.                                                                                                |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.18: SỬA DANH MỤC LOẠI PHỤ CẤP

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Bảng quyết định, Phân vùng tương đương (EP)*

**a) Bảng quyết định và phân vùng dữ liệu sửa**

- **C1:** Danh mục đang "Đang sử dụng". **C2:** Dữ liệu sửa hợp lệ.
- **A1:** Chặn sửa, báo "Không thể chỉnh sửa danh mục đã ngừng sử dụng." (E2). **A2:** Báo lỗi, không lưu (E1). **A3:** Cập nhật thành công.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Ca kiểm thử | TC_07 | TC_04, TC_05, TC_06 | TC_01, TC_02, TC_03 |

*Kiểm tra đầy đủ:* R1 = 2, R2 = 1, R3 = 1 → tổng 4 = 2².

| Điều kiện (C2) | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Tên loại phụ cấp (bắt buộc) | V1: 1–200 ký tự, không có ký tự đặc biệt không hợp lệ | N1: Để trống; N2: Dài hơn 200 ký tự; N3: Có ký tự đặc biệt không hợp lệ |
| Mô tả | V2: Có nhập; V3: Để trống | — |
| Cách tính (bắt buộc) | V4: Chọn một giá trị | N4: Bỏ chọn |

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; danh mục có "Phụ cấp thâm niên nhà giáo" (Đang sử dụng, chưa hồ sơ nào dùng), "Phụ cấp chức vụ" (Đang sử dụng, hồ sơ CB001 đang dùng), "Phụ cấp độc hại" (Ngừng sử dụng).

*Giả định:* "200 từ" hiểu là 200 ký tự; Tên và Cách tính bắt buộc, Mô tả không bắt buộc.

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.18_01** | Sửa Tên, Mô tả và Cách tính hợp lệ | Bảng QĐ (R3), EP (V1, V2, V4) | 1. Chọn "Phụ cấp thâm niên nhà giáo", nhấn "Sửa".<br>2. Sửa Tên, Mô tả, Cách tính.<br>3. Bấm lưu. | Tên: `Phụ cấp thâm niên giảng dạy`<br>Mô tả: `Tính theo số năm trực tiếp giảng dạy`<br>Cách tính: `Tỷ lệ % trên lương` → `Hệ số × lương cơ sở` | Báo cập nhật thành công; danh sách hiển thị tên mới; lịch sử ghi giá trị cũ/mới. |
| **TC_UC1.18_02** | Giữ nguyên Tên, xóa trống Mô tả | Bảng QĐ (R3), EP (V3) | Như TC_UC1.18_01, chỉ xóa trống Mô tả. | Tên: `Phụ cấp thâm niên nhà giáo` (giữ nguyên)<br>Mô tả: *(trống)* | Cập nhật thành công. |
| **TC_UC1.18_03** | Sửa loại phụ cấp đã được hồ sơ dùng | Bảng QĐ (R3) | Như TC_UC1.18_01 với "Phụ cấp chức vụ"; sau đó mở hồ sơ CB001. | Tên: `Phụ cấp chức vụ lãnh đạo`<br>Mô tả: `Áp dụng cho trưởng, phó đơn vị` | Cập nhật thành công; hồ sơ CB001 vẫn gắn loại phụ cấp này. |
| **TC_UC1.18_04** | Sửa Tên dài hơn 200 ký tự | Bảng QĐ (R2), EP (N2) | Như TC_UC1.18_01. | Tên: chữ `b` lặp 201 lần | Báo lỗi tên dài quá giới hạn (E1); tên vẫn là "Phụ cấp thâm niên nhà giáo". |
| **TC_UC1.18_05** | Sửa Tên có ký tự đặc biệt | Bảng QĐ (R2), EP (N3) | Như TC_UC1.18_01. | Tên: `Phụ cấp thâm niên #1 & 2` | Báo lỗi tên có ký tự đặc biệt không hợp lệ (E1); không lưu. |
| **TC_UC1.18_06** | Xóa trống trường bắt buộc | Bảng QĐ (R2), EP (N1, N4) | Như TC_UC1.18_01, lần lượt xóa trống Tên, rồi bỏ chọn Cách tính. | Lần 1: Tên *(trống)*<br>Lần 2: Cách tính *(bỏ chọn)* | Mỗi lần báo lỗi thiếu thông tin bắt buộc tại đúng trường (E1); không lưu. |
| **TC_UC1.18_07** | Sửa danh mục đang "Ngừng sử dụng" | Bảng QĐ (R1) | 1. Chọn "Phụ cấp độc hại".<br>2. Chọn "Sửa". | Bản ghi: `Phụ cấp độc hại` | Nút "Sửa" bị vô hiệu hóa hoặc báo "Không thể chỉnh sửa danh mục đã ngừng sử dụng." (E2). |
| **TC_UC1.18_08** | Hủy thao tác trên màn hình sửa | Luồng ngoại lệ E3 | Như TC_UC1.18_01, đổi Tên rồi chọn "Hủy". | Tên (chưa lưu): `Phụ cấp thâm niên ABC` | Quay lại màn hình danh sách (E3); tên vẫn là "Phụ cấp thâm niên nhà giáo". |


**1.19. Use Case: Thay đổi trạng thái danh mục loại phụ cấp**

  ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tên use case                                Thay đổi trạng thái danh mục loại phụ cấp
  ------------------------------------------- --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tác nhân chính                              Phòng TCCB

  Mục đích (mô tả)                            Cho phép Phòng TCCB thay đổi trạng thái của danh mục loại phụ cấp giữa "Đang sử dụng" và "Ngừng sử dụng", nhằm kiểm soát việc áp dụng loại phụ cấp cho hồ sơ nhân sự mới, đồng thời bảo toàn dữ liệu và liên kết với các hồ sơ đã tồn tại.

  Mức độ ưu tiên (Priority)                   Bắt buộc

  Điều kiện kích hoạt (Trigger)               Tại màn hình danh sách danh mục loại phụ cấp, Phòng TCCB chọn chức năng "Thay đổi trạng thái".

  Điều kiện tiên quyết (Precondition)         Người dùng đăng nhập với vai trò Phòng TCCB. Danh mục loại phụ cấp cần thay đổi trạng thái đã tồn tại trong hệ thống.

  Điều kiện thành công (Post-condition)       Danh mục loại phụ cấp được cập nhật sang trạng thái mới ("Đang sử dụng" ↔ "Ngừng sử dụng"). Nếu chuyển sang "Ngừng sử dụng": loại phụ cấp không còn được chọn khi tạo hoặc chỉnh sửa hồ sơ nhân sự mới; các loại phụ cấp được hồ sơ nhân sự đã sử dụng sẽ được hiển thị khác với các loại phụ cấp ở trạng thái "Đang sử dụng". Nếu chuyển sang "Đang sử dụng": loại phụ cấp được phép chọn lại khi tạo hoặc chỉnh sửa hồ sơ nhân sự.

  Điều kiện thất bại                          Không thể cập nhật trạng thái mới trong CSDL

  Luồng sự kiện chính (Basic Flow)            1\. Phòng TCCB chọn một danh mục loại phụ cấp đang ở trạng thái "Đang sử dụng" trong danh sách.\
                                              2. Phòng TCCB chọn chức năng "Thay đổi trạng thái".\
                                              3. Hệ thống hiển thị hộp thoại xác nhận chuyển trạng thái sang "Ngừng sử dụng".\
                                              4. Phòng TCCB xác nhận thao tác.\
                                              5. Hệ thống cập nhật trạng thái danh mục loại phụ cấp thành "Ngừng sử dụng".\
                                              6. Hệ thống lưu lịch sử thay đổi và thông báo cập nhật thành công.

  Luồng sự kiện thay thế (Alternative Flow)   **A1: Kích hoạt lại danh mục đang ở trạng thái "Ngừng sử dụng"**\
                                              1. Tại bước 1, Phòng TCCB chọn một danh mục loại phụ cấp đang ở trạng thái "Ngừng sử dụng".\
                                              2. Phòng TCCB chọn chức năng "Thay đổi trạng thái".\
                                              3. Hệ thống hiển thị hộp thoại xác nhận chuyển trạng thái sang "Đang sử dụng".\
                                              4. Phòng TCCB xác nhận thao tác.\
                                              5. Hệ thống cập nhật trạng thái danh mục loại phụ cấp thành "Đang sử dụng".\
                                              6. Hệ thống lưu lịch sử thay đổi và thông báo cập nhật thành công.

  Luồng sự kiện ngoại lệ (Exception Flow)     **E1: Hủy thao tác**\
                                              1. Tại bước 3, Phòng TCCB chọn "Hủy".\
                                              2. Hệ thống đóng hộp thoại xác nhận và quay lại màn hình danh sách.
  ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.19: THAY ĐỔI TRẠNG THÁI DANH MỤC LOẠI PHỤ CẤP

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Sơ đồ chuyển trạng thái, Bảng quyết định*

**a) Chuyển trạng thái và bảng quyết định**

| Mã | Trạng thái hiện tại | Sự kiện | Trạng thái kế tiếp |
| :--- | :--- | :--- | :--- |
| T1 | Đang sử dụng | Thay đổi trạng thái → Xác nhận (luồng chính) | Ngừng sử dụng |
| T2 | Ngừng sử dụng | Thay đổi trạng thái → Xác nhận (A1) | Đang sử dụng |
| T3 | Đang sử dụng | Thay đổi trạng thái → Hủy (E1) | Đang sử dụng |
| T4 | Ngừng sử dụng | Thay đổi trạng thái → Hủy (E1) | Ngừng sử dụng |

*Ca phủ:* T1 – TC_01, TC_02, TC_03; T2 – TC_04; T3 – TC_05; T4 – TC_06; chuỗi T1 → T2 → T1 – TC_07.

- **C1:** Danh mục đang "Đang sử dụng". **C2:** Phòng TCCB xác nhận tại hộp thoại.
- **A1:** Chuyển sang "Ngừng sử dụng". **A2:** Chuyển sang "Đang sử dụng". **A3:** Đóng hộp thoại, giữ nguyên trạng thái.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | T | F | – |
| C2 | T | T | F |
| Hành động | A1 | A2 | A3 |
| Ca kiểm thử | TC_01, TC_02 | TC_04 | TC_05, TC_06 |

*Kiểm tra đầy đủ:* R1 = 1, R2 = 1, R3 = 2 → tổng 4 = 2².

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; danh mục có "Phụ cấp thâm niên nhà giáo" (Đang sử dụng, chưa hồ sơ nào dùng), "Phụ cấp chức vụ" (Đang sử dụng, hồ sơ CB001 "Nguyễn Văn An" đang dùng), "Phụ cấp độc hại" (Ngừng sử dụng).

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.19_01** | Ngừng sử dụng loại phụ cấp chưa được hồ sơ dùng | Chuyển trạng thái (T1), Bảng QĐ (R1) | 1. Chọn danh mục trong danh sách.<br>2. Chọn "Thay đổi trạng thái".<br>3. Xác nhận tại hộp thoại. | Bản ghi: `Phụ cấp thâm niên nhà giáo` | Hộp thoại đề xuất "Ngừng sử dụng"; sau xác nhận danh mục chuyển "Ngừng sử dụng", báo cập nhật thành công, lịch sử ghi nhận. |
| **TC_UC1.19_02** | Ngừng sử dụng loại phụ cấp đã được hồ sơ dùng | Chuyển trạng thái (T1), Bảng QĐ (R1) | Như TC_UC1.19_01, sau đó mở hồ sơ CB001, xem mục phụ cấp. | Bản ghi: `Phụ cấp chức vụ`<br>Hồ sơ: `CB001` | Danh mục chuyển "Ngừng sử dụng"; hồ sơ CB001 vẫn có "Phụ cấp chức vụ" nhưng hiển thị khác loại phụ cấp đang sử dụng. |
| **TC_UC1.19_03** | Loại phụ cấp ngừng sử dụng không được chọn cho hồ sơ | Chuyển trạng thái (T1) | Tiền đề: đã thực hiện TC_UC1.19_01.<br>1. Mở chức năng tạo hồ sơ nhân sự.<br>2. Mở danh sách chọn loại phụ cấp. | Bản ghi: `Phụ cấp thâm niên nhà giáo`, `Phụ cấp độc hại` | Danh sách chọn không có hai loại phụ cấp trên; "Phụ cấp chức vụ" vẫn có. |
| **TC_UC1.19_04** | Kích hoạt lại loại phụ cấp đang ngừng sử dụng | Chuyển trạng thái (T2), Bảng QĐ (R2) | Như TC_UC1.19_01 với "Phụ cấp độc hại"; sau đó mở danh sách chọn loại phụ cấp khi tạo hồ sơ. | Bản ghi: `Phụ cấp độc hại` | Hộp thoại đề xuất "Đang sử dụng"; danh mục chuyển "Đang sử dụng", báo cập nhật thành công (A1); "Phụ cấp độc hại" có lại trong danh sách chọn. |
| **TC_UC1.19_05** | Hủy khi chuyển sang ngừng sử dụng | Chuyển trạng thái (T3), Bảng QĐ (R3) | 1. Chọn danh mục, chọn "Thay đổi trạng thái".<br>2. Tại hộp thoại chọn "Hủy". | Bản ghi: `Phụ cấp chức vụ` | Đóng hộp thoại, quay lại danh sách (E1); danh mục vẫn "Đang sử dụng", lịch sử không có dòng mới. |
| **TC_UC1.19_06** | Hủy khi kích hoạt lại | Chuyển trạng thái (T4), Bảng QĐ (R3) | Như TC_UC1.19_05. | Bản ghi: `Phụ cấp độc hại` | Đóng hộp thoại, quay lại danh sách (E1); danh mục vẫn "Ngừng sử dụng". |
| **TC_UC1.19_07** | Ngừng, kích hoạt lại rồi ngừng liên tiếp | Chuyển trạng thái (T1 → T2 → T1) | 1. Đổi sang "Ngừng sử dụng", xác nhận.<br>2. Đổi lại "Đang sử dụng", xác nhận.<br>3. Đổi tiếp "Ngừng sử dụng", xác nhận.<br>4. Xem lịch sử thay đổi. | Bản ghi: `Phụ cấp thâm niên nhà giáo` | Trạng thái lần lượt đúng theo từng bước; lịch sử có đúng 3 dòng theo thứ tự; Tên, Mô tả, Cách tính không đổi. |


**1.20. Use Case: Thêm mới danh mục loại hợp đồng**

+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Thêm mới danh mục loại hợp đồng                                                                                                                              |
+===========================================+==============================================================================================================================================================+
| Tác nhân chính                            | Phòng TCCB                                                                                                                                                   |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Phòng TCCB cấu hình loại hợp đồng theo quy định nhà nước phục vụ cho việc quản lý và nhập liệu hợp đồng nhân sự.                                             |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                     |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Tại màn hình danh sách danh mục loại hợp đồng, Phòng TCCB chọn chức năng "Thêm".                                                                             |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đăng nhập với vai trò Phòng TCCB.                                                                                                                 |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Thiết lập loại hợp đồng thành công                                                                                                                           |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Loại hợp đồng không được cập nhật mới trong CSDL                                                                                                             |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Phòng TCCB truy cập chức năng thêm loại hợp đồng.\                                                                                                       |
|                                           | 2. Hệ thống hiển thị các trường thông tin (Tên loại hợp đồng, Số tháng tối thiểu, Số tháng tối đa, Số lần gia hạn tối đa, thời gian theo ngày chờ gia hạn).\ |
|                                           | 3. Phòng TCCB nhập đầy đủ thông tin\                                                                                                                         |
|                                           | 4. Phòng TCCB xác nhận lưu thông tin\                                                                                                                        |
|                                           | 5. Hệ thống kiểm tra dữ liệu hợp lệ\                                                                                                                         |
|                                           | 6. Hệ thống lưu thông tin thành công\                                                                                                                        |
|                                           | 7. Hệ thống lưu lịch sử thay đổi và thông báo thêm thành công.                                                                                               |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có                                                                                                                                                     |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Dữ liệu lưu không hợp lệ**\                                                                                                                            |
|                                           | 1. Tại bước 5, Hệ thống validate phát hiện lỗi:\                                                                                                             |
|                                           | • Số tháng, số lần gia hạn, thời gian chờ gia hạn phải là số nguyên\                                                                                         |
|                                           | • Thông tin bắt buộc đầy đủ\                                                                                                                                 |
|                                           | • Hệ thống báo lỗi\                                                                                                                                          |
|                                           | • Dữ liệu không được lưu                                                                                                                                     |
|                                           |                                                                                                                                                              |
|                                           | **E2: Phòng TCCB hủy thao tác**\                                                                                                                             |
|                                           | 1. Tại bước 2, Phòng TCCB nhấn "Hủy"\                                                                                                                        |
|                                           | 2. Hệ thống quay lại màn hình danh sách loại hợp đồng                                                                                                        |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------+


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.20: THÊM MỚI DANH MỤC LOẠI HỢP ĐỒNG

*Phụ trách: Ngô Đức Nam Khánh (2351060452)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP)*

**a) Phân vùng tương đương**

Ký hiệu: X1 = Số tháng tối thiểu, X2 = Số tháng tối đa, X3 = Số lần gia hạn tối đa, X4 = Thời gian chờ gia hạn (ngày).

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Tên loại hợp đồng (bắt buộc) | V1: Có nhập | N1: Để trống |
| X1, X2, X3, X4 (bắt buộc) | V2: Số nguyên | N2: Để trống; N3: Không phải số nguyên (số thập phân, chữ) |
| Thao tác trên biểu mẫu | V3: Nhấn "Lưu"; V4: Nhấn "Hủy" (E2, không lưu) | — |

*EP yếu* = max(2, 3, 2) = 3 ca; các lớp không hợp lệ được tách thành ca riêng để lỗi trường này không che lỗi trường khác.

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; danh mục đã có "Hợp đồng xác định thời hạn" (12 / 36 / 1 / 30), chưa có loại "Hợp đồng làm việc có thời hạn".

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.20_01** | Thêm mới loại hợp đồng với dữ liệu hợp lệ | EP (V1, V2, V3) | 1. Tại danh sách loại hợp đồng, chọn "Thêm".<br>2. Nhập đủ 5 trường.<br>3. Nhấn "Lưu". | Tên: `Hợp đồng làm việc có thời hạn`<br>X1: `12`, X2: `24`, X3: `2`, X4: `45` | Báo thêm thành công; danh sách có loại mới với đúng 5 giá trị; lịch sử thay đổi ghi nhận thao tác thêm. |
| **TC_UC1.20_02** | Thêm loại hợp đồng không cho gia hạn | EP (V2) | Như TC_UC1.20_01. | Tên: `Hợp đồng lao động bán thời gian`<br>X1: `6`, X2: `12`, X3: `0`, X4: `15` | Lưu thành công, X3 hiển thị `0`. |
| **TC_UC1.20_03** | Bỏ trống trường bắt buộc | EP (N1, N2) | 1. Chọn "Thêm".<br>2. Lần lượt để trống từng trường, các trường khác như TC_UC1.20_01.<br>3. Nhấn "Lưu". | Lần lượt trống: Tên, X1, X2, X3, X4 | Mỗi lần báo lỗi thiếu thông tin tại đúng trường, dữ liệu không được lưu (E1). |
| **TC_UC1.20_04** | Trường số nhập giá trị không phải số nguyên | EP (N3) | 1. Chọn "Thêm".<br>2. Lần lượt nhập sai kiểu vào từng trường số, các trường khác như TC_UC1.20_01.<br>3. Nhấn "Lưu". | X1: `12.5`<br>X2: `mười hai`<br>X3: `1,5`<br>X4: `30a` | Mỗi lần báo lỗi trường phải là số nguyên, dữ liệu không được lưu (E1). |
| **TC_UC1.20_05** | Số tháng tối thiểu lớn hơn số tháng tối đa | Đoán lỗi | Như TC_UC1.20_01. | Tên: `Loại HĐ kiểm tra`<br>X1: `25`, X2: `24`, X3: `2`, X4: `45` | Chặn lưu, báo lỗi tại trường Số tháng tối thiểu/tối đa (E1). |
| **TC_UC1.20_06** | Hủy thao tác thêm mới | EP (V4) | 1. Chọn "Thêm".<br>2. Nhập một phần dữ liệu.<br>3. Nhấn "Hủy". | Tên: `Hợp đồng cộng tác viên`<br>X1: `3` | Quay lại danh sách loại hợp đồng (E2); không có loại "Hợp đồng cộng tác viên", không ghi lịch sử. |


**1.21. Use Case: Sửa danh mục loại hợp đồng**

+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Sửa danh mục loại hợp đồng                                                                                                                                                                 |
+===========================================+============================================================================================================================================================================================+
| Tác nhân chính                            | Phòng TCCB                                                                                                                                                                                 |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Phòng TCCB sửa cấu hình loại hợp đồng theo quy định nhà nước phục vụ cho việc quản lý và nhập liệu hợp đồng nhân sự nếu như nhập liệu sai sót.                                             |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                                                   |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Tại màn hình danh sách danh mục loại hợp đồng, Phòng TCCB chọn chức năng "Sửa".                                                                                                            |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đăng nhập với vai trò Phòng TCCB. Danh mục loại hợp đồng cần chỉnh sửa đã tồn tại trong hệ thống. Danh mục loại hợp đồng đang ở trạng thái "Đang sử dụng".                      |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Sửa loại hợp đồng thành công                                                                                                                                                               |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Loại hợp đồng không được cập nhật trong CSDL                                                                                                                                               |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Phòng TCCB truy cập chức năng sửa loại hợp đồng của một loại hợp đồng đã được cấu hình.\                                                                                               |
|                                           | 2. Hệ thống hiển thị màn hình sửa loại hợp đồng và các trường thông tin (Tên loại hợp đồng, Số tháng tối thiểu, Số tháng tối đa, Số lần gia hạn tối đa, thời gian theo ngày chờ gia hạn).\ |
|                                           | 3. Phòng TCCB sửa các các thông tin\                                                                                                                                                       |
|                                           | 4. Phòng TCCB bấm lưu\                                                                                                                                                                     |
|                                           | 5. Hệ thống kiểm tra dữ liệu hợp lệ\                                                                                                                                                       |
|                                           | 6. Hệ thống lưu thông tin thành công\                                                                                                                                                      |
|                                           | 7. Hệ thống lưu lịch sử thay đổi và thông báo cập nhật thành công.                                                                                                                         |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có                                                                                                                                                                                   |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Dữ liệu lưu không hợp lệ**\                                                                                                                                                          |
|                                           | 1. Tại bước 5, Hệ thống validate phát hiện lỗi:\                                                                                                                                           |
|                                           | • Số tháng, số lần gia hạn, thời gian chờ gia hạn phải là số nguyên\                                                                                                                       |
|                                           | • Thông tin bắt buộc đầy đủ\                                                                                                                                                               |
|                                           | • Hệ thống báo lỗi\                                                                                                                                                                        |
|                                           | • Dữ liệu không được lưu                                                                                                                                                                   |
|                                           |                                                                                                                                                                                            |
|                                           | **E2: Danh mục đang ở trạng thái "Ngừng sử dụng"**\                                                                                                                                        |
|                                           | 1. Tại bước 1, hệ thống phát hiện danh mục loại hợp đồng đang ở trạng thái "Ngừng sử dụng".\                                                                                               |
|                                           | 2. Hệ thống vô hiệu hóa nút "Sửa" hoặc hiển thị thông báo: "Không thể chỉnh sửa danh mục đã ngừng sử dụng."                                                                                |
|                                           |                                                                                                                                                                                            |
|                                           | **E3: Phòng TCCB hủy thao tác**\                                                                                                                                                           |
|                                           | 1. Tại bước 2, Phòng TCCB nhấn "Hủy"\                                                                                                                                                      |
|                                           | 2. Hệ thống quay lại màn hình danh sách loại hợp đồng                                                                                                                                      |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.21: SỬA DANH MỤC LOẠI HỢP ĐỒNG

*Phụ trách: Ngô Đức Nam Khánh (2351060452)*  
*Kỹ thuật áp dụng: Bảng quyết định, Phân vùng tương đương (EP)*

**a) Bảng quyết định**

- **C1:** Danh mục đang "Đang sử dụng". **C2:** Phòng TCCB nhấn "Lưu" (không "Hủy"). **C3:** Dữ liệu hợp lệ (đủ thông tin bắt buộc, các trường số là số nguyên).
- **A1:** Vô hiệu hóa nút "Sửa" hoặc báo "Không thể chỉnh sửa danh mục đã ngừng sử dụng." (E2). **A2:** Quay lại danh sách, không lưu (E3). **A3:** Báo lỗi, không lưu (E1). **A4:** Lưu, ghi lịch sử, báo cập nhật thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Ca kiểm thử | TC_05 | TC_06 | TC_03, TC_04 | TC_01, TC_02 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → tổng 8 = 2³.

Lớp EP của C3 (dùng cho R3): N1 – để trống Tên hoặc trường số; N2 – trường số không phải số nguyên.

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; danh mục có L1 "Hợp đồng xác định thời hạn" (12 / 36 / 1 / 30) và L2 "Hợp đồng ngắn hạn" (1 / 11 / 2 / 15) đang "Đang sử dụng", L3 "Hợp đồng thời vụ" đang "Ngừng sử dụng".

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.21_01** | Sửa số tháng tối đa và thời gian chờ gia hạn hợp lệ | Bảng QĐ (R4) | 1. Tại danh sách, chọn "Sửa" ở L1.<br>2. Sửa Số tháng tối đa và Thời gian chờ gia hạn.<br>3. Nhấn "Lưu". | Số tháng tối đa: `36` → `24`<br>Thời gian chờ gia hạn: `30` → `45` | Báo cập nhật thành công; L1 hiển thị 12 / 24 / 1 / 45; lịch sử ghi giá trị cũ và mới. |
| **TC_UC1.21_02** | Chỉ sửa Tên loại hợp đồng | Bảng QĐ (R4) | Như TC_UC1.21_01, sửa L2. | Tên: `Hợp đồng ngắn hạn` → `Hợp đồng lao động ngắn hạn` | Cập nhật thành công; danh sách hiển thị tên mới, các trường số giữ 1 / 11 / 2 / 15. |
| **TC_UC1.21_03** | Xóa trống trường bắt buộc | Bảng QĐ (R3), EP (N1) | 1. Chọn "Sửa" ở L1.<br>2. Lần lượt xóa trống từng trường.<br>3. Nhấn "Lưu". | Lần lượt trống: Tên, Số tháng tối thiểu, Số tháng tối đa, Số lần gia hạn, Thời gian chờ gia hạn | Mỗi lần báo lỗi thiếu thông tin tại đúng trường, không lưu (E1); L1 giữ 12 / 36 / 1 / 30. |
| **TC_UC1.21_04** | Nhập giá trị không phải số nguyên | Bảng QĐ (R3), EP (N2) | 1. Chọn "Sửa" ở L1.<br>2. Lần lượt nhập sai kiểu vào từng trường số.<br>3. Nhấn "Lưu". | Số tháng tối thiểu: `12.5`<br>Số tháng tối đa: `ba mươi sáu`<br>Số lần gia hạn: `1,5`<br>Thời gian chờ: `30 ngày` | Mỗi lần báo lỗi trường phải là số nguyên, không lưu (E1). |
| **TC_UC1.21_05** | Sửa danh mục đang "Ngừng sử dụng" | Bảng QĐ (R1) | 1. Tại danh sách, chọn "Sửa" ở L3. | Danh mục: `Hợp đồng thời vụ` | Nút "Sửa" bị vô hiệu hóa hoặc báo "Không thể chỉnh sửa danh mục đã ngừng sử dụng." (E2); biểu mẫu sửa không mở. |
| **TC_UC1.21_06** | Hủy thao tác sửa | Bảng QĐ (R2) | 1. Chọn "Sửa" ở L1.<br>2. Đổi Số tháng tối đa.<br>3. Nhấn "Hủy". | Số tháng tối đa (chưa lưu): `24` | Quay lại danh sách loại hợp đồng (E3); L1 vẫn 12 / 36 / 1 / 30, không ghi lịch sử. |


**1.22. Use Case: Thay đổi trạng thái danh mục loại hợp đồng**

  ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tên use case                                Thay đổi trạng thái danh mục loại hợp đồng
  ------------------------------------------- -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tác nhân chính                              Phòng TCCB

  Mục đích (mô tả)                            Cho phép Phòng TCCB thay đổi trạng thái của danh mục loại hợp đồng giữa "Đang sử dụng" và "Ngừng sử dụng", nhằm kiểm soát việc áp dụng loại hợp đồng cho hồ sơ nhân sự mới, đồng thời bảo toàn dữ liệu và liên kết với các hồ sơ đã tồn tại.

  Mức độ ưu tiên (Priority)                   Bắt buộc

  Điều kiện kích hoạt (Trigger)               Tại màn hình danh sách danh mục loại hợp đồng, Phòng TCCB chọn chức năng "Thay đổi trạng thái".

  Điều kiện tiên quyết (Precondition)         Người dùng đăng nhập với vai trò Phòng TCCB. Danh mục loại hợp đồng cần thay đổi trạng thái đã tồn tại trong hệ thống.

  Điều kiện thành công (Post-condition)       Danh mục loại hợp đồng được cập nhật sang trạng thái mới ("Đang sử dụng" ↔ "Ngừng sử dụng"). Nếu chuyển sang "Ngừng sử dụng": loại hợp đồng không còn được chọn khi tạo hoặc chỉnh sửa hợp đồng lao động mới; các loại hợp đồng đã được sử dụng trong hợp đồng lao động sẽ được hiển thị khác với các loại hợp đồng ở trạng thái "Đang sử dụng". Nếu chuyển sang "Đang sử dụng": loại hợp đồng được phép chọn lại khi tạo hoặc chỉnh sửa hợp đồng lao động.

  Điều kiện thất bại                          Không thể cập nhật trạng thái mới trong CSDL

  Luồng sự kiện chính (Basic Flow)            1\. Phòng TCCB chọn một danh mục loại hợp đồng đang ở trạng thái "Đang sử dụng" trong danh sách.\
                                              2. Phòng TCCB chọn chức năng "Thay đổi trạng thái".\
                                              3. Hệ thống hiển thị hộp thoại xác nhận chuyển trạng thái sang "Ngừng sử dụng".\
                                              4. Phòng TCCB xác nhận thao tác.\
                                              5. Hệ thống cập nhật trạng thái danh mục loại hợp đồng thành "Ngừng sử dụng".\
                                              6. Hệ thống lưu lịch sử thay đổi và thông báo cập nhật thành công.

  Luồng sự kiện thay thế (Alternative Flow)   **A1: Kích hoạt lại danh mục đang ở trạng thái "Ngừng sử dụng"**\
                                              1. Tại bước 1, Phòng TCCB chọn một danh mục loại hợp đồng đang ở trạng thái "Ngừng sử dụng".\
                                              2. Phòng TCCB chọn chức năng "Thay đổi trạng thái".\
                                              3. Hệ thống hiển thị hộp thoại xác nhận chuyển trạng thái sang "Đang sử dụng".\
                                              4. Phòng TCCB xác nhận thao tác.\
                                              5. Hệ thống cập nhật trạng thái danh mục loại hợp đồng thành "Đang sử dụng".\
                                              6. Hệ thống lưu lịch sử thay đổi và thông báo cập nhật thành công.

  Luồng sự kiện ngoại lệ (Exception Flow)     **E1: Hủy thao tác**\
                                              1. Tại bước 3, Phòng TCCB chọn "Hủy".\
                                              2. Hệ thống đóng hộp thoại xác nhận và quay lại màn hình danh sách.
  ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.22: THAY ĐỔI TRẠNG THÁI DANH MỤC LOẠI HỢP ĐỒNG

*Phụ trách: Ngô Đức Nam Khánh (2351060452)*  
*Kỹ thuật áp dụng: Sơ đồ chuyển trạng thái, Phân vùng tương đương (EP)*

**a) Bảng chuyển trạng thái và phân vùng**

| Mã | Trạng thái hiện tại | Sự kiện | Trạng thái kế tiếp |
| :--- | :--- | :--- | :--- |
| T1 | Đang sử dụng | "Thay đổi trạng thái" → Xác nhận (luồng chính) | Ngừng sử dụng |
| T2 | Ngừng sử dụng | "Thay đổi trạng thái" → Xác nhận (A1) | Đang sử dụng |
| T3 | Đang sử dụng | "Thay đổi trạng thái" → Hủy (E1) | Đang sử dụng |
| T4 | Ngừng sử dụng | "Thay đổi trạng thái" → Hủy (E1) | Ngừng sử dụng |

Phủ mọi chuyển hợp lệ: T1 – TC_01, TC_02; T2 – TC_04; T3 – TC_05; T4 – TC_06.

| Điều kiện | Lớp hợp lệ |
| :--- | :--- |
| Loại hợp đồng đã được dùng trong hợp đồng lao động | V1: Chưa được dùng; V2: Đã được dùng (hợp đồng cũ phải giữ nguyên, loại hợp đồng hiển thị khác) |

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; L1 "Hợp đồng xác định thời hạn" (Đang sử dụng, đã dùng trong `HĐ-2025-102` còn hiệu lực đến 10/10/2026), L2 "Hợp đồng ngắn hạn" (Đang sử dụng, chưa dùng), L3 "Hợp đồng thời vụ" (Ngừng sử dụng, chưa dùng).

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.22_01** | Ngừng sử dụng loại hợp đồng chưa được dùng | Chuyển trạng thái (T1), EP (V1) | 1. Tại danh sách, chọn L2.<br>2. Chọn "Thay đổi trạng thái".<br>3. Xác nhận tại hộp thoại. | Danh mục: `Hợp đồng ngắn hạn` | Hộp thoại hỏi chuyển sang "Ngừng sử dụng"; sau xác nhận L2 "Ngừng sử dụng", báo cập nhật thành công, lịch sử được ghi. |
| **TC_UC1.22_02** | Ngừng sử dụng loại hợp đồng đang được dùng | Chuyển trạng thái (T1), EP (V2) | 1. Như TC_UC1.22_01 với L1.<br>2. Mở chi tiết `HĐ-2025-102`. | Danh mục: `Hợp đồng xác định thời hạn`<br>Hợp đồng: `HĐ-2025-102` | L1 "Ngừng sử dụng", hiển thị khác loại đang sử dụng; `HĐ-2025-102` giữ nguyên loại L1 và trạng thái "Còn hiệu lực". |
| **TC_UC1.22_03** | Loại "Ngừng sử dụng" không được chọn khi tạo hợp đồng | Chuyển trạng thái (hậu điều kiện T1) | Tiền đề: đã thực hiện TC_UC1.22_01.<br>1. Vào chức năng thêm mới hợp đồng (UC 1.25).<br>2. Mở danh sách chọn Loại hợp đồng. | Mã nhân sự: `CB2026101` ("Chưa hợp đồng") | Danh sách chọn có L1, không có L2 "Hợp đồng ngắn hạn" và L3 "Hợp đồng thời vụ". |
| **TC_UC1.22_04** | Kích hoạt lại loại hợp đồng đang "Ngừng sử dụng" | Chuyển trạng thái (T2) | 1. Chọn L3, chọn "Thay đổi trạng thái".<br>2. Xác nhận.<br>3. Mở danh sách chọn Loại hợp đồng ở UC 1.25. | Danh mục: `Hợp đồng thời vụ` | Hộp thoại hỏi chuyển sang "Đang sử dụng"; L3 "Đang sử dụng", báo cập nhật thành công; L3 có lại trong danh sách chọn. |
| **TC_UC1.22_05** | Hủy khi danh mục đang "Đang sử dụng" | Chuyển trạng thái (T3) | 1. Chọn L1, chọn "Thay đổi trạng thái".<br>2. Chọn "Hủy" tại hộp thoại. | Danh mục: `Hợp đồng xác định thời hạn` | Đóng hộp thoại, quay lại danh sách (E1); L1 vẫn "Đang sử dụng", không ghi lịch sử. |
| **TC_UC1.22_06** | Hủy khi danh mục đang "Ngừng sử dụng" | Chuyển trạng thái (T4) | Như TC_UC1.22_05 với L3. | Danh mục: `Hợp đồng thời vụ` | Đóng hộp thoại, quay lại danh sách (E1); L3 vẫn "Ngừng sử dụng", không ghi lịch sử. |

