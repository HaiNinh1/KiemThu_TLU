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
