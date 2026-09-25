**1.4. Quản lý điều chuyển, đánh giá, đào tạo và tác vụ cá nhân (UC 1.38--1.50)**

**1.38. Use Case: Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự**

+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự                                                                                                                                                               |
+===========================================+==========================================================================================================================================================================================================================+
| Tác nhân chính                            | Phòng TCCB                                                                                                                                                                                                               |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Cho phép Phòng TCCB bổ nhiệm nhân sự vào các đơn vị tổ chức                                                                                                                                                              |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                                                                                 |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Phòng TCCB chọn chức năng bổ nhiệm trongmenu "Cơ cấu tổ chức".                                                                                                                                                           |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Cán bộ TCCB đã đăng nhập hệ thống. Đơn vị tổ chức đã tồn tại trong cây cơ cấu tổ chức. Nhân sự phải có trạng thái hợp đồng 'Còn hiệu lực' hoặc 'Chờ gia hạn' và trạng thái làm việc 'Đang chờ xét' hoặc 'Đang công tác'. |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Nhân sự được bổ nhiệm nhân sự vào đơn vị. Thông tin nhân sự của đơn vị được cập nhật.                                                                                                                                    |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Việc bổ nhiệm không được thực hiện do vi phạm ràng buộc nghiệp vụ hoặc dữ liệu không hợp lệ.                                                                                                                             |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Phòng TCCB truy cập một đơn vị trong cơ cấu tổ chức.\                                                                                                                                                                |
|                                           | 2. Phòng TCCB chọn bổ nhiệm nhân sự chưa công tác\                                                                                                                                                                       |
|                                           | 3. Hệ thống hiển thị danh sách nhân sự ở trạng thái "Đang chờ xét" và trạng thái hợp đồng "Còn hiệu lực".\                                                                                                               |
|                                           | 4. Phòng TCCB chọn nhân sự và nhập thông tin như (Chức vụ, Ngày bắt đầu)\                                                                                                                                                |
|                                           | 5. Hệ thống kiểm tra hợp lệ (Ngày bắt đầu).\                                                                                                                                                                             |
|                                           | 6. Hệ thống thay đổi danh sách nhân sự, trạng thái công việc của nhân sự chuyển thành "Đang công tác" và thông báo thành công.                                                                                           |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | **A1: Bổ nhiệm nhân sự đang công tác ở đơn vị khác**\                                                                                                                                                                    |
|                                           | 1. Phòng TCCB truy cập một đơn vị trong cơ cấu tổ chức.\                                                                                                                                                                 |
|                                           | 2. Phòng TCCB chọn bổ nhiệm nhân sự đang công tác tại đơn vị khác.\                                                                                                                                                      |
|                                           | 3. Hệ thống yêu cầu chọn đơn vị, chọn nhân sự từ đơn vị được chọn.\                                                                                                                                                      |
|                                           | 4. Phòng TCCB chọn nhân sự và nhập thông tin như (Chức vụ, Ngày bắt đầu)\                                                                                                                                                |
|                                           | 5. Hệ thống kiểm tra hợp lệ (Ngày bắt đầu).\                                                                                                                                                                             |
|                                           | 6. Hệ thống gỡ nhân sự khỏi đơn vị cũ, thêm vào đơn vị mới, cập nhật danh sách nhân sự của cả hai đơn vị và thông báo thành công.                                                                                        |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Dữ liệu không hợp lệ**\                                                                                                                                                                                            |
|                                           | 1. Tại bước 5, Hệ thống kiểm tra phát hiện:\                                                                                                                                                                             |
|                                           | • Ngày bắt đầu \< ngày hiện tại\                                                                                                                                                                                         |
|                                           | 2. Hệ thống yêu cầu nhập lại và không lưu dữ liệu.                                                                                                                                                                       |
|                                           |                                                                                                                                                                                                                          |
|                                           | **E2: Không được phép tiếp tục**\                                                                                                                                                                                        |
|                                           | 1. Tại bước 1, nếu đơn vị đang ở trạng thái "Giải thể" hoặc "Sáp nhập".\                                                                                                                                                 |
|                                           | 2. Hệ thống hiển thị thông báo từ chối cho phép tiếp tục cập nhật bổ nhiệm.                                                                                                                                              |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.38: BỔ NHIỆM VÀ ĐIỀU CHUYỂN NHÂN SỰ CHO ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Phụ trách: Nguyễn Hải Ninh (2351170609)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP), Phân tích giá trị biên (BVA)*

**a) Phân vùng tương đương và giá trị biên**

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Trạng thái đơn vị | V1: "Đang hoạt động" | N1: "Giải thể"; N2: "Sáp nhập" |
| Trạng thái làm việc của nhân sự | V2: "Đang chờ xét" (luồng chính); V3: "Đang công tác" tại đơn vị khác (A1) | N3: "Đã thôi việc" |
| Trạng thái hợp đồng | V4: "Còn hiệu lực"; V5: "Chờ gia hạn" | N4: "Chưa hợp đồng"; N5: "Hết hiệu lực" |
| Ngày bắt đầu | V6: ≥ ngày hiện tại | N6: < ngày hiện tại |
| Chức vụ | V7: Chức vụ quản lý; V8: Không chức vụ | — |

Biên của Ngày bắt đầu (ngày hiện tại D = 25/09/2026, không có giới hạn trên):

| Giá trị | min- | min | min+ | nom |
| :--- | :---: | :---: | :---: | :---: |
| Ngày bắt đầu | `24/09/2026` | `25/09/2026` | `26/09/2026` | `25/10/2026` |
| Kết quả | E1 | Chấp nhận | Chấp nhận | Chấp nhận |

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; ngày hiện tại 25/09/2026; "Khoa CNTT" và "Khoa Kinh tế" đang hoạt động, "Khoa CNTT" chưa có Trưởng khoa; "Trung tâm Tin học" đã "Giải thể", "Phòng Quản trị" đã "Sáp nhập".

*Giả định:* Nhân sự có HĐ "Chờ gia hạn" được hiển thị và bổ nhiệm như HĐ "Còn hiệu lực" (theo điều kiện tiên quyết).

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.38_01** | Bổ nhiệm nhân sự chưa công tác, ngày bắt đầu hôm nay | EP (V1, V2, V4, V8), BVA (min) | Tiền đề: "Nguyễn Văn An" (`CB2026001`) "Đang chờ xét", HĐ "Còn hiệu lực".<br>1. Truy cập "Khoa CNTT", chọn bổ nhiệm nhân sự chưa công tác.<br>2. Chọn nhân sự, nhập Chức vụ, Ngày bắt đầu.<br>3. Xác nhận. | Nhân sự: `CB2026001`<br>Chức vụ: `Không chức vụ`<br>Ngày bắt đầu: `25/09/2026` | Báo thành công; nhân sự có trong danh sách "Khoa CNTT", trạng thái làm việc chuyển "Đang công tác". |
| **TC_UC1.38_02** | Bổ nhiệm chức vụ quản lý, ngày trong tương lai | EP (V7), BVA (nom) | Tiền đề: "Lê Văn Cường" (`CB2026003`) "Đang chờ xét", HĐ "Còn hiệu lực".<br>1. Như TC_UC1.38_01, với chức vụ quản lý. | Nhân sự: `CB2026003`<br>Chức vụ: `Trưởng khoa`<br>Ngày bắt đầu: `25/10/2026` | Bổ nhiệm thành công; danh sách nhân sự "Khoa CNTT" hiển thị chức vụ "Trưởng khoa", ngày bắt đầu 25/10/2026. |
| **TC_UC1.38_03** | Ngày bắt đầu trước ngày hiện tại | EP (N6), BVA (min-) | Tiền đề: "Phạm Thị Dung" (`CB2026004`) "Đang chờ xét", HĐ "Còn hiệu lực".<br>1. Như TC_UC1.38_01, với ngày bắt đầu hôm qua. | Nhân sự: `CB2026004`<br>Ngày bắt đầu: `24/09/2026` | Yêu cầu nhập lại, không lưu dữ liệu (E1); nhân sự vẫn "Đang chờ xét". |
| **TC_UC1.38_04** | Danh sách chỉ hiển thị nhân sự đủ điều kiện | EP (N3, N4, N5) | Tiền đề: A ("Đang chờ xét", "Còn hiệu lực"); B ("Đang chờ xét", "Chưa hợp đồng"); C ("Đang chờ xét", "Hết hiệu lực"); D ("Đã thôi việc").<br>1. Truy cập "Khoa CNTT", chọn bổ nhiệm nhân sự chưa công tác.<br>2. Quan sát danh sách. | Nhân sự: `A`, `B`, `C`, `D` | Danh sách chỉ có A; không có B, C, D. |
| **TC_UC1.38_05** | Bổ nhiệm nhân sự có HĐ "Chờ gia hạn" | EP (V5) | Tiền đề: nhân sự F "Đang chờ xét", HĐ "Chờ gia hạn".<br>1. Như TC_UC1.38_01, chọn nhân sự F. | Nhân sự: `F`<br>Ngày bắt đầu: `25/09/2026` | F có trong danh sách chọn và được bổ nhiệm thành công. |
| **TC_UC1.38_06** | Điều chuyển nhân sự từ đơn vị khác (A1) | EP (V3), BVA (min+) | Tiền đề: "Trần Văn Hùng" đang công tác tại "Khoa Kinh tế", HĐ "Còn hiệu lực".<br>1. Truy cập "Khoa CNTT", chọn bổ nhiệm nhân sự đang công tác tại đơn vị khác.<br>2. Chọn "Khoa Kinh tế" → "Trần Văn Hùng", nhập Chức vụ, Ngày bắt đầu.<br>3. Xác nhận. | Đơn vị nguồn: `Khoa Kinh tế`<br>Chức vụ: `Không chức vụ`<br>Ngày bắt đầu: `26/09/2026` | Báo thành công; nhân sự bị gỡ khỏi "Khoa Kinh tế", có trong "Khoa CNTT", vẫn "Đang công tác". |
| **TC_UC1.38_07** | Điều chuyển (A1) với ngày bắt đầu trong quá khứ | EP (N6), BVA (min-) | 1. Như TC_UC1.38_06, với ngày bắt đầu hôm qua. | Ngày bắt đầu: `24/09/2026` | Yêu cầu nhập lại, không lưu (E1); "Trần Văn Hùng" vẫn thuộc "Khoa Kinh tế". |
| **TC_UC1.38_08** | Bổ nhiệm vào đơn vị không còn hoạt động | EP (N1, N2) | 1. Truy cập đơn vị trong cơ cấu tổ chức.<br>2. Chọn chức năng bổ nhiệm. | Lần 1: `Trung tâm Tin học` (Giải thể)<br>Lần 2: `Phòng Quản trị` (Sáp nhập) | Thông báo từ chối, không cho tiếp tục bổ nhiệm (E2). |


**1.39. Use Case: Bãi nhiệm nhân sự khỏi đơn vị tổ chức nhân sự**

  ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tên use case                                Bãi nhiệm nhân sự khỏi đơn vị tổ chức nhân sự
  ------------------------------------------- ----------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tác nhân chính                              Phòng TCCB

  Mục đích (mô tả)                            Cho phép Phòng TCCB thực hiện bãi nhiệm nhân sự trong đơn vị tổ chức, nhằm cập nhật chính xác tình trạng nhân sự và phục vụ công tác quản lý nhân sự.

  Mức độ ưu tiên (Priority)                   Bắt buộc

  Điều kiện kích hoạt (Trigger)               Phòng TCCB chọn chức năng bãi nhiệm nhân sự của đơn vị trong menu "Cơ cấu tổ chức".

  Điều kiện tiên quyết (Precondition)         Cán bộ Phòng TCCB đã đăng nhập hệ thống. Đơn vị tổ chức đã tồn tại trong cây cơ cấu tổ chức.

  Điều kiện thành công (Post-condition)       Nhân sự được miễn nhiệm khỏi chức vụ. Trạng thái công việc của nhân sự được cập nhật thành "Đang chờ xét". Nhân sự được xóa khỏi danh sách của đơn vị tổ chức.

  Điều kiện thất bại                          Việc bãi nhiệm không được thực hiện do vi phạm ràng buộc nghiệp vụ.

  Luồng sự kiện chính (Basic Flow)            1\. Phòng TCCB truy cập một đơn vị trong cơ cấu tổ chức.\
                                              2. Hệ thống hiển thị danh sách nhân sự\
                                              3. Phòng TCCB chọn chức năng bãi nhiệm từ trong một nhân sự trong danh sách.\
                                              4. Hệ thống yêu cầu xác nhận thao tác.\
                                              5. Phòng TCCB xác nhận thao tác miễn nhiệm.\
                                              6. Hệ thống cập nhật trạng thái công việc của nhân sự là "Đang chờ xét" và xóa nhân sự khỏi danh sách của đơn vị tổ chức.

  Luồng sự kiện thay thế (Alternative Flow)   Không có

  Luồng sự kiện ngoại lệ (Exception Flow)     **E1: Không được phép tiếp tục**\
                                              1. Tại bước 3, nếu đơn vị đang ở trạng thái "Giải thể" hoặc "Sáp nhập".\
                                              2. Hệ thống hiển thị thông báo từ chối cho phép tiếp tục thực hiện bãi nhiệm.
  ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.39: BÃI NHIỆM NHÂN SỰ KHỎI ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Phụ trách: Nguyễn Hải Ninh (2351170609)*  
*Kỹ thuật áp dụng: Sơ đồ chuyển trạng thái, Phân vùng tương đương (EP)*

**a) Chuyển trạng thái làm việc của nhân sự và phân vùng tương đương**

| Mã | Trạng thái hiện tại | Sự kiện | Trạng thái kế tiếp |
| :---: | :--- | :--- | :--- |
| T1 | Đang chờ xét | Bổ nhiệm vào đơn vị (UC 1.38) | Đang công tác |
| T2 | Đang công tác | Bãi nhiệm khỏi đơn vị | Đang chờ xét |
| T3 | Đang công tác | Hủy tại hộp thoại xác nhận | Đang công tác |

*Ca phủ:* T2 — TC_01, TC_02; T3 — TC_03; chuỗi T2 → T1 — TC_04.

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Trạng thái đơn vị | V1: "Đang hoạt động" | N1: "Giải thể"; N2: "Sáp nhập" |
| Chức vụ của nhân sự | V2: Không chức vụ; V3: Chức vụ quản lý | — |
| Thao tác xác nhận | V4: Xác nhận; V5: Hủy | — |

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; "Khoa CNTT" đang hoạt động, có "Nguyễn Văn An" (`CB2026001`, không chức vụ, "Đang công tác") và "Lê Thị Hoa" (Trưởng khoa); "Trung tâm Tin học" đã "Giải thể", "Phòng Quản trị" đã "Sáp nhập".

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.39_01** | Bãi nhiệm nhân sự không giữ chức vụ | Chuyển trạng thái (T2), EP (V1, V2, V4) | 1. Truy cập "Khoa CNTT".<br>2. Tại dòng "Nguyễn Văn An", chọn bãi nhiệm.<br>3. Xác nhận thao tác. | Nhân sự: `CB2026001` | Nhân sự bị xóa khỏi danh sách "Khoa CNTT"; trạng thái làm việc chuyển "Đang chờ xét". |
| **TC_UC1.39_02** | Bãi nhiệm nhân sự giữ chức vụ quản lý | Chuyển trạng thái (T2), EP (V3) | 1. Truy cập "Khoa CNTT".<br>2. Chọn bãi nhiệm "Lê Thị Hoa", xác nhận.<br>3. Mở chi tiết "Khoa CNTT", xem tab "Lịch sử". | Nhân sự: `Lê Thị Hoa` (Trưởng khoa) | Nhân sự được miễn nhiệm chức vụ, bị xóa khỏi danh sách đơn vị, trạng thái "Đang chờ xét"; tab Lịch sử có sự kiện miễn nhiệm. |
| **TC_UC1.39_03** | Hủy tại hộp thoại xác nhận bãi nhiệm | Chuyển trạng thái (T3), EP (V5) | 1. Chọn bãi nhiệm "Nguyễn Văn An".<br>2. Tại hộp thoại xác nhận, chọn "Hủy". | Nhân sự: `CB2026001` | Không thay đổi: nhân sự vẫn trong danh sách, trạng thái "Đang công tác". |
| **TC_UC1.39_04** | Bổ nhiệm lại nhân sự vừa bị bãi nhiệm | Chuyển trạng thái (T2 → T1) | Tiền đề: đã chạy TC_UC1.39_01; "Nguyễn Văn An" có HĐ "Còn hiệu lực".<br>1. Truy cập "Khoa Kinh tế", chọn bổ nhiệm nhân sự chưa công tác (UC 1.38).<br>2. Chọn "Nguyễn Văn An", nhập Ngày bắt đầu, xác nhận. | Nhân sự: `CB2026001`<br>Ngày bắt đầu: `25/09/2026` | Nhân sự có trong danh sách chọn và được bổ nhiệm vào "Khoa Kinh tế"; trạng thái trở lại "Đang công tác". |
| **TC_UC1.39_05** | Bãi nhiệm tại đơn vị không còn hoạt động | EP (N1, N2) | 1. Truy cập đơn vị.<br>2. Chọn chức năng bãi nhiệm tại một nhân sự. | Lần 1: `Trung tâm Tin học` (Giải thể)<br>Lần 2: `Phòng Quản trị` (Sáp nhập) | Thông báo từ chối, không cho tiếp tục bãi nhiệm (E1). |
| **TC_UC1.39_06** | Bãi nhiệm Trưởng khoa rồi giải thể đơn vị | Chuyển trạng thái (T2), đoán lỗi | Tiền đề: "Khoa Kinh tế" có nhân sự giữ chức vụ "Trưởng khoa" nên chưa giải thể được (UC 1.10).<br>1. Bãi nhiệm Trưởng khoa của "Khoa Kinh tế".<br>2. Thực hiện lại giải thể "Khoa Kinh tế" với dữ liệu hợp lệ. | Số QĐ: `125/QĐ-ĐHTL`<br>Ngày hiệu lực: `01/10/2026`<br>File: `QD125.pdf` | Bãi nhiệm thành công; giải thể "Khoa Kinh tế" thành công, không còn báo ràng buộc chức vụ quản lý. |


**1.40. Use Case: Ghi nhận đánh giá cho nhân sự**

+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Ghi nhận đánh giá cho nhân sự                                                                                                                                       |
+===========================================+=====================================================================================================================================================================+
| Tác nhân chính                            | Phòng TCCB                                                                                                                                                          |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Ghi nhận các quyết định đánh giá đối với nhân sự.                                                                                                                   |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                            |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Phòng TCCB chọn chức năng "Thêm đánh giá khen thưởng hoặc kỷ luật"                                                                                                  |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Cán bộ TCCB đã đăng nhập hệ thống. Hồ sơ nhân sự đã được tạo Nhân sự không ở trạng thái làm việc 'Đã thôi việc'.                                                    |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Hồ sơ nhân sự được cập nhật. Lịch sử thay đổi được ghi lại.                                                                                                         |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Dữ liệu đánh giá không được ghi nhận vào hệ thống do thiếu các trường thông tin bắt buộc, hoặc do lỗi kết nối cơ sở dữ liệu/phiên đăng nhập hết hạn                 |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Phòng TCCB chọn tab " Thêm đánh giá khen thưởng hoặc kỷ luật".\                                                                                                 |
|                                           | 2. Hệ thống yêu cầu nhập mã nhân sự và chọn loại đánh giá\                                                                                                          |
|                                           | 3. Phòng TCCB nhập mã nhân sự và chọn loại đánh giá (Khen thưởng/ Kỷ luật)\                                                                                         |
|                                           | 4. Hệ thống hiển thị giao diện nhập liệu:\                                                                                                                          |
|                                           | • Nếu chọn loại đánh giá là khen thưởng: 'Loại khen thưởng', 'Tên khen thưởng', 'Ngày quyết định', 'Số quyết định', 'Nội dung', 'Số tiền thưởng (nếu có)'.\         |
|                                           | • Nếu chọn loại đánh giá là kỷ luật: Loại kỷ luật, 'Tên kỷ luật', Ngày quyết định, Lý do, Hình thức xử lý.\                                                         |
|                                           | 5. Nhấn "Lưu".\                                                                                                                                                     |
|                                           | 6. Hệ thống kiểm tra dữ liệu hợp lệ (Đầy đủ các trường thông tin)\                                                                                                  |
|                                           | 7. Hệ thống lưu dữ liệu và đẩy vào hồ sơ cá nhân và thông báo thành công.\                                                                                          |
|                                           | Lưu ý: Xem UC 4.41 (Xem lịch sử đánh giá khen thưởng/kỷ luật) và UC 4.42 (Tìm kiếm và lọc danh sách đánh giá khen thưởng/kỷ luật) cho các tác vụ tra cứu liên quan. |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có                                                                                                                                                            |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Mã nhân sự không hợp lệ**\                                                                                                                                    |
|                                           | 1. Tại bước 3, Hệ thống phát hiện mã nhân sự không tồn tại.\                                                                                                        |
|                                           | 2. Hệ thống từ chối tiếp tục tạo bản đánh giá.                                                                                                                      |
|                                           |                                                                                                                                                                     |
|                                           | **E2: Dữ liệu không hợp lệ**\                                                                                                                                       |
|                                           | 1. Tại bước 6, Hệ thống phát hiện dữ liệu không đầy đủ các trường thông tin.\                                                                                       |
|                                           | 2. Hệ thống từ chối lưu thông tin và thông báo lỗi.                                                                                                                 |
|                                           |                                                                                                                                                                     |
|                                           | **E3: Hủy thao tác**\                                                                                                                                               |
|                                           | 1. Tại bước 2, Phòng TCCB chọn "Hủy".\                                                                                                                              |
|                                           | 2. Quay lại màn hình danh sách nhân sự.                                                                                                                             |
|                                           |                                                                                                                                                                     |
|                                           | **E4: Nhân sự đã thôi việc**\                                                                                                                                       |
|                                           | 1. Tại bước 3, hệ thống phát hiện nhân sự đang ở trạng thái làm việc "Đã thôi việc".\                                                                               |
|                                           | 2. Hệ thống từ chối ghi nhận đánh giá và hiển thị thông báo: "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc."                                                |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.40: GHI NHẬN ĐÁNH GIÁ CHO NHÂN SỰ

*Phụ trách: Ngô Đức Nam Khánh (2351060452)*  
*Kỹ thuật áp dụng: Bảng quyết định, Phân vùng tương đương (EP)*

**a) Bảng quyết định và phân vùng tương đương**

- **C1:** Mã nhân sự tồn tại (bước 3). **C2:** Nhân sự không ở trạng thái "Đã thôi việc" (bước 3). **C3:** Các trường bắt buộc theo loại đánh giá đầy đủ (bước 6).
- **A1:** Từ chối tiếp tục tạo bản đánh giá (E1). **A2:** Báo "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." (E4). **A3:** Từ chối lưu, thông báo lỗi (E2). **A4:** Lưu vào hồ sơ, ghi lịch sử thay đổi, báo thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Ca kiểm thử | TC_05 | TC_06 | TC_04 | TC_01 → TC_03 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → tổng 8 = 2³.

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Loại đánh giá | V1: Khen thưởng (Loại, Tên, Ngày QĐ, Số QĐ, Nội dung); V2: Kỷ luật (Loại, Tên, Ngày QĐ, Lý do, Hình thức xử lý) | N1: Thiếu một trường bắt buộc của loại đã chọn |
| Số tiền thưởng (chỉ Khen thưởng, "nếu có") | V3: Có nhập; V4: Để trống | — |

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; có nhân sự CB2026001 "Đang công tác", CB2026002 "Đang chờ xét", CB2026099 "Đã thôi việc".

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.40_01** | Ghi nhận khen thưởng đầy đủ, có số tiền thưởng | Bảng QĐ (R4), EP (V1, V3) | 1. Chọn "Thêm đánh giá khen thưởng hoặc kỷ luật".<br>2. Nhập mã nhân sự, chọn "Khen thưởng".<br>3. Nhập các trường, nhấn "Lưu". | Mã: `CB2026001`<br>Loại: `Giấy khen`<br>Tên: `Giấy khen hoàn thành xuất sắc nhiệm vụ năm học 2025-2026`<br>Ngày QĐ: `15/09/2026`, Số QĐ: `210/QĐ-ĐHTL`<br>Nội dung: `Hoàn thành xuất sắc nhiệm vụ giảng dạy`<br>Số tiền: `2000000` | Báo thành công; bản ghi có trong hồ sơ CB2026001 đúng dữ liệu đã nhập; lịch sử thay đổi được ghi lại. |
| **TC_UC1.40_02** | Ghi nhận khen thưởng không nhập số tiền thưởng | Bảng QĐ (R4), EP (V1, V4) | Như TC_UC1.40_01, để trống Số tiền thưởng. | Mã: `CB2026002`<br>Loại: `Giấy khen`, Tên: `Giấy khen phong trào thi đua`<br>Ngày QĐ: `10/09/2026`, Số QĐ: `205/QĐ-ĐHTL`<br>Nội dung: `Tích cực trong phong trào thi đua`<br>Số tiền: trống | Ghi nhận thành công. |
| **TC_UC1.40_03** | Ghi nhận kỷ luật đầy đủ | Bảng QĐ (R4), EP (V2) | Như TC_UC1.40_01, chọn "Kỷ luật". | Mã: `CB2026002`<br>Loại: `Kỷ luật lao động`, Tên: `Vi phạm nội quy giờ giấc`<br>Ngày QĐ: `20/09/2026`<br>Lý do: `Nghỉ không phép 3 ngày`<br>Hình thức xử lý: `Khiển trách` | Giao diện hiển thị đúng các trường của Kỷ luật; ghi nhận thành công, lịch sử thay đổi được ghi lại. |
| **TC_UC1.40_04** | Thiếu trường bắt buộc theo loại đánh giá | Bảng QĐ (R3), EP (N1) | Như TC_UC1.40_01, lần lượt để trống một trường rồi nhấn "Lưu". | Lần 1: Khen thưởng (như TC_UC1.40_01), Tên khen thưởng trống<br>Lần 2: Kỷ luật (như TC_UC1.40_03), Lý do trống | Mỗi lần từ chối lưu, thông báo lỗi (E2); không có bản ghi mới. |
| **TC_UC1.40_05** | Mã nhân sự không tồn tại | Bảng QĐ (R1) | 1. Chọn "Thêm đánh giá khen thưởng hoặc kỷ luật".<br>2. Nhập mã, chọn "Khen thưởng". | Mã: `CB9999999` | Từ chối tiếp tục tạo bản đánh giá (E1); không hiển thị giao diện nhập liệu. |
| **TC_UC1.40_06** | Nhân sự đã thôi việc | Bảng QĐ (R2) | Như TC_UC1.40_05. | Mã: `CB2026099` | Từ chối, báo "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." (E4). |
| **TC_UC1.40_07** | Hủy thao tác khi được yêu cầu nhập mã | EP (luồng E3) | 1. Chọn "Thêm đánh giá khen thưởng hoặc kỷ luật".<br>2. Gõ mã, chọn "Hủy". | Mã: `CB2026001` (chưa lưu) | Quay lại màn hình danh sách nhân sự (E3); không có bản ghi mới. |


**1.41. Use Case: Xem lịch sử đánh giá khen thưởng/kỷ luật**

  ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tên use case                                Xem lịch sử đánh giá khen thưởng/kỷ luật
  ------------------------------------------- ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tác nhân chính                              Phòng TCCB

  Mục đích (mô tả)                            Cho phép Phòng TCCB xem lịch sử toàn bộ các bản ghi đánh giá khen thưởng và kỷ luật của một nhân sự theo trình tự thời gian, phục vụ tra cứu, đối chiếu và theo dõi hồ sơ đánh giá của nhân sự.

  Mức độ ưu tiên (Priority)                   Bắt buộc

  Điều kiện kích hoạt (Trigger)               Phòng TCCB chọn tab "Khen thưởng/Kỷ luật" trong màn hình chi tiết hồ sơ nhân sự.

  Điều kiện tiên quyết (Precondition)         Cán bộ Phòng TCCB đã đăng nhập hệ thống. Hồ sơ nhân sự đã tồn tại trong hệ thống.

  Điều kiện thành công (Post-condition)       Lịch sử đánh giá khen thưởng/kỷ luật của nhân sự được hiển thị đầy đủ, chính xác. Không làm thay đổi dữ liệu trong hệ thống (chỉ đọc).

  Điều kiện thất bại                          Không thể hiển thị lịch sử đánh giá do lỗi hệ thống hoặc hồ sơ nhân sự không tồn tại.

  Luồng sự kiện chính (Basic Flow)            1\. Phòng TCCB truy cập màn hình **chi tiết hồ sơ nhân sự** của một nhân sự (tham chiếu UC 4.35).\
                                              2. Hệ thống hiển thị màn hình chi tiết hồ sơ ở chế độ chỉ đọc.\
                                              3. Phòng TCCB chọn tab **"Khen thưởng/Kỷ luật"**.\
                                              4. Hệ thống hiển thị danh sách toàn bộ bản ghi đánh giá của nhân sự theo thứ tự thời gian, bao gồm các thông tin: Ngày quyết định, Loại đánh giá (Khen thưởng/Kỷ luật), Tên đánh giá, Số quyết định, Mô tả ngắn/Nội dung.\
                                              5. Phòng TCCB chọn một bản ghi đánh giá trong danh sách.\
                                              6. Hệ thống hiển thị chi tiết bản ghi đã chọn, bao gồm đầy đủ thông tin đã được ghi nhận từ UC 4.40.

  Luồng sự kiện thay thế (Alternative Flow)   **A1: Nhân sự chưa có lịch sử đánh giá**\
                                              1. Tại bước 3, nếu hồ sơ nhân sự chưa có bản ghi khen thưởng hoặc kỷ luật nào.\
                                              2. Hệ thống hiển thị tab **"Khen thưởng/Kỷ luật"** ở trạng thái trống và thông báo: "Nhân sự chưa có lịch sử đánh giá khen thưởng/kỷ luật."

  Luồng sự kiện ngoại lệ (Exception Flow)     Không có
  ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.41: XEM LỊCH SỬ ĐÁNH GIÁ KHEN THƯỞNG/KỶ LUẬT

*Phụ trách: Ngô Đức Nam Khánh (2351060452)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP)*

**a) Phân vùng tương đương**

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Hồ sơ nhân sự | V1: Tồn tại | N1: Không tồn tại |
| Số bản ghi đánh giá | V2: Nhiều bản ghi; V3: Chưa có bản ghi (A1); V4: Đúng 1 bản ghi | — |
| Loại bản ghi xem chi tiết | V5: Khen thưởng; V6: Kỷ luật | — |
| Trạng thái làm việc | V7: "Đang công tác"; V8: "Đã thôi việc" (vẫn được xem) | — |

EP yếu cần max(2, 3, 2, 2) = 3 ca; bảng dưới bổ sung thêm ca để mỗi lớp và luồng A1 có ít nhất một ca.

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; nhân sự CB2026006 "Đang công tác" có 4 bản ghi: DG01 Khen thưởng `29/02/2024`, DG02 Khen thưởng `15/06/2025`, DG03 Khen thưởng "Bằng khen của Bộ" `20/12/2025` (402/QĐ-BGDĐT, 5.000.000 đồng), DG04 Kỷ luật "Khiển trách" `05/01/2026`.

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.41_01** | Xem danh sách lịch sử có nhiều bản ghi | EP (V1, V2, V7) | 1. Mở chi tiết hồ sơ nhân sự.<br>2. Chọn tab "Khen thưởng/Kỷ luật". | Nhân sự: `CB2026006` | Hồ sơ ở chế độ chỉ đọc; tab hiển thị 4 bản ghi, mỗi dòng có Ngày quyết định, Loại đánh giá, Tên đánh giá, Số quyết định, Mô tả ngắn/Nội dung. |
| **TC_UC1.41_02** | Danh sách sắp đúng thứ tự thời gian qua các năm | Đoán lỗi | Như TC_UC1.41_01, quan sát thứ tự các dòng. | Ngày QĐ: `05/01/2026`, `20/12/2025`, `15/06/2025`, `29/02/2024` | Các bản ghi xếp theo Ngày quyết định (mới nhất trước): DG04, DG03, DG02, DG01; không sắp theo chuỗi ký tự. |
| **TC_UC1.41_03** | Xem chi tiết bản ghi khen thưởng | EP (V5) | 1. Như TC_UC1.41_01.<br>2. Chọn bản ghi DG03. | Bản ghi: `DG03` | Hiển thị đầy đủ thông tin đã ghi nhận ở UC 1.40: Loại, Tên, Ngày QĐ 20/12/2025, Số QĐ 402/QĐ-BGDĐT, Nội dung, Số tiền thưởng 5.000.000. |
| **TC_UC1.41_04** | Xem chi tiết bản ghi kỷ luật | EP (V6) | 1. Như TC_UC1.41_01.<br>2. Chọn bản ghi DG04. | Bản ghi: `DG04` | Hiển thị đầy đủ: Loại kỷ luật, Tên "Khiển trách", Ngày QĐ 05/01/2026, Lý do, Hình thức xử lý. |
| **TC_UC1.41_05** | Nhân sự chưa có lịch sử đánh giá | EP (V3) | Tiền đề: CB2026022 chưa có bản ghi nào.<br>1. Mở hồ sơ, chọn tab "Khen thưởng/Kỷ luật". | Nhân sự: `CB2026022` | Tab trống, báo "Nhân sự chưa có lịch sử đánh giá khen thưởng/kỷ luật." (A1). |
| **TC_UC1.41_06** | Nhân sự đã thôi việc có đúng một bản ghi | EP (V4, V8) | Tiền đề: CB2026099 "Đã thôi việc", có 1 bản ghi khen thưởng ghi nhận trước khi thôi việc.<br>1. Mở hồ sơ, chọn tab "Khen thưởng/Kỷ luật", chọn bản ghi. | Nhân sự: `CB2026099` | Danh sách hiển thị đúng 1 dòng, xem được chi tiết; không bị chặn. |
| **TC_UC1.41_07** | Hồ sơ nhân sự không tồn tại | EP (N1) | 1. Truy cập đường dẫn chi tiết hồ sơ với mã không tồn tại.<br>2. Chọn tab "Khen thưởng/Kỷ luật". | Mã nhân sự: `CB9999999` | Không hiển thị lịch sử đánh giá, báo lỗi hồ sơ không tồn tại. |


**1.42. Use Case: Tìm kiếm và lọc danh sách đánh giá**

  ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tên use case                                Tìm kiếm và lọc danh sách đánh giá
  ------------------------------------------- --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tác nhân chính                              Phòng TCCB

  Mục đích (mô tả)                            Cho phép Phòng TCCB tìm kiếm và lọc danh sách các bản ghi khen thưởng/kỷ luật theo nhân sự, loại đánh giá hoặc khoảng thời gian nhằm phục vụ công tác tra cứu, thống kê và đối chiếu dữ liệu đánh giá.

  Mức độ ưu tiên (Priority)                   Bắt buộc

  Điều kiện kích hoạt (Trigger)               Phòng TCCB truy cập chức năng quản lý đánh giá khen thưởng/kỷ luật.

  Điều kiện tiên quyết (Precondition)         Cán bộ Phòng TCCB đã đăng nhập hệ thống.

  Điều kiện thành công (Post-condition)       Danh sách các bản ghi đánh giá phù hợp với điều kiện tìm kiếm/lọc được hiển thị đầy đủ, chính xác. Phòng TCCB có thể tiếp tục xem chi tiết từng bản ghi.

  Điều kiện thất bại                          Hệ thống không thể xử lý yêu cầu tìm kiếm/lọc do lỗi hệ thống.

  Luồng sự kiện chính (Basic Flow)            1\. Phòng TCCB truy cập chức năng **quản lý đánh giá khen thưởng/kỷ luật**.\
                                              2. Hệ thống hiển thị danh sách các bản ghi đánh giá và vùng bộ lọc tìm kiếm.\
                                              3. Phòng TCCB nhập từ khóa tìm kiếm và/hoặc chọn các tiêu chí lọc, bao gồm: Nhân sự (Mã cán bộ/Họ tên), Loại đánh giá (Khen thưởng/Kỷ luật), Khoảng thời gian (Từ ngày -- Đến ngày).\
                                              4. Phòng TCCB nhấn **"Tìm kiếm"** hoặc **"Áp dụng bộ lọc"**.\
                                              5. Hệ thống hiển thị danh sách kết quả phù hợp với tiêu chí đã chọn, bao gồm các thông tin: Mã cán bộ, Họ tên, Loại đánh giá, Tên đánh giá, Ngày quyết định, Số quyết định.\
                                              6. Phòng TCCB có thể chọn một bản ghi bất kỳ trong danh sách kết quả.\
                                              7. Hệ thống hiển thị chi tiết bản ghi đánh giá đã chọn (tham chiếu UC 4.41).

  Luồng sự kiện thay thế (Alternative Flow)   **A1: Không có kết quả phù hợp**\
                                              1. Tại bước 5, nếu không có bản ghi nào phù hợp với tiêu chí tìm kiếm/lọc.\
                                              2. Hệ thống hiển thị thông báo: "Không tìm thấy đánh giá phù hợp với tiêu chí tìm kiếm."

  Luồng sự kiện ngoại lệ (Exception Flow)     Không có
  ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.42: TÌM KIẾM VÀ LỌC DANH SÁCH ĐÁNH GIÁ

*Phụ trách: Ngô Đức Nam Khánh (2351060452)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP), Phân tích giá trị biên (BVA)*

**a) Phân vùng tương đương và giá trị biên**

| Tiêu chí | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Nhân sự (Mã cán bộ/Họ tên) | V1: Để trống; V2: Mã cán bộ có trong dữ liệu; V3: Một phần họ tên | N1: Không khớp bản ghi nào (A1) |
| Loại đánh giá | V4: Tất cả; V5: Khen thưởng; V6: Kỷ luật | — |
| Khoảng thời gian | V7: Không nhập; V8: Đủ hai đầu, Từ ngày ≤ Đến ngày; V9: Chỉ nhập Đến ngày | N2: Từ ngày > Đến ngày |

EP yếu = max(4, 3, 4) = 4 ca (TC_01, TC_02, TC_03, TC_06/TC_07). Biên xét quanh Ngày quyết định d = `01/09/2026` của bản ghi R3 (bản ghi được hiển thị khi Từ ngày ≤ d ≤ Đến ngày); giá trị nom: Từ ngày `01/01/2026`, Đến ngày `25/09/2026`:

| Giá trị | Trong miền | Tại biên | Ngoài miền |
| :--- | :---: | :---: | :---: |
| Từ ngày (≤ d) | `31/08/2026` | `01/09/2026` | `02/09/2026` |
| Đến ngày (≥ d) | `02/09/2026` | `01/09/2026` | `31/08/2026` |

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; hệ thống có đúng 5 bản ghi: R1 CB2026001 Nguyễn Văn An, Khen thưởng, `15/06/2025`; R2 CB2026001, Kỷ luật "Khiển trách", `10/03/2026`; R3 CB2026002 Trần Thị Bình, Khen thưởng, `01/09/2026`; R4 CB2026003 Lê Văn Cường, Kỷ luật, `31/12/2025`; R5 CB2026004 Phạm Thị Dung, Khen thưởng, `29/02/2024`.

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.42_01** | Tìm kiếm không nhập tiêu chí | EP (V1, V4, V7) | 1. Truy cập chức năng quản lý đánh giá khen thưởng/kỷ luật.<br>2. Không nhập tiêu chí, nhấn "Tìm kiếm". | Tất cả tiêu chí: trống | Hiển thị đủ R1 → R5, mỗi dòng có Mã cán bộ, Họ tên, Loại đánh giá, Tên đánh giá, Ngày quyết định, Số quyết định. |
| **TC_UC1.42_02** | Kết hợp mã cán bộ, khen thưởng và khoảng thời gian | EP (V2, V5, V8) | 1. Như TC_UC1.42_01 bước 1.<br>2. Nhập các tiêu chí, nhấn "Áp dụng bộ lọc". | Nhân sự: `CB2026001`<br>Loại: `Khen thưởng`<br>Từ ngày: `01/01/2025`, Đến ngày: `25/09/2026` | Hiển thị đúng 1 bản ghi R1. |
| **TC_UC1.42_03** | Kết hợp họ tên, kỷ luật và chỉ nhập Đến ngày | EP (V3, V6, V9) | Như TC_UC1.42_02. | Nhân sự: `Cường`<br>Loại: `Kỷ luật`<br>Từ ngày: trống, Đến ngày: `31/12/2025` | Hiển thị R4 (Ngày quyết định bằng Đến ngày vẫn được tính). |
| **TC_UC1.42_04** | Từ ngày tại và vượt ngày quyết định | BVA (Từ ngày: tại biên, ngoài miền) | Như TC_UC1.42_02 nhưng chỉ nhập khoảng thời gian: giữ Đến ngày `25/09/2026`, lần lượt nhập Từ ngày. | Lần 1: `01/09/2026`<br>Lần 2: `02/09/2026` | Lần 1: hiển thị R3. Lần 2: không có kết quả, báo "Không tìm thấy đánh giá phù hợp với tiêu chí tìm kiếm." (A1). |
| **TC_UC1.42_05** | Đến ngày trước và tại ngày quyết định | BVA (Đến ngày: ngoài miền, tại biên) | Như TC_UC1.42_02 nhưng chỉ nhập khoảng thời gian: giữ Từ ngày `01/01/2026`, lần lượt nhập Đến ngày. | Lần 1: `31/08/2026`<br>Lần 2: `01/09/2026` | Lần 1: chỉ R2. Lần 2: R2, R3. |
| **TC_UC1.42_06** | Không có kết quả phù hợp | EP (N1) | Như TC_UC1.42_01, nhập Nhân sự rồi nhấn "Tìm kiếm". | Nhân sự: `CB9999999` | Báo "Không tìm thấy đánh giá phù hợp với tiêu chí tìm kiếm." (A1). |
| **TC_UC1.42_07** | Từ ngày lớn hơn Đến ngày | EP (N2) | Như TC_UC1.42_02, chỉ nhập khoảng thời gian. | Từ ngày: `25/09/2026`<br>Đến ngày: `01/01/2026` | Không trả về bản ghi nào, báo "Không tìm thấy đánh giá phù hợp với tiêu chí tìm kiếm." (A1). |
| **TC_UC1.42_08** | Xem chi tiết bản ghi trong kết quả | EP (V2) | 1. Như TC_UC1.42_06 với Nhân sự `CB2026001`.<br>2. Chọn bản ghi R2 trong kết quả. | Nhân sự: `CB2026001`<br>Bản ghi: `R2` | Kết quả gồm R1, R2; hiển thị chi tiết bản ghi Kỷ luật "Khiển trách" ngày 10/03/2026 (như UC 1.41). |

