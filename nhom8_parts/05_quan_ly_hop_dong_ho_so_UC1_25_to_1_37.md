**1.3. Quản lý hợp đồng lao động và hồ sơ nhân sự (UC 1.25-- 1.37)**

**1.25. Use Case: Thêm mới Hợp đồng lao động**

+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Thêm mới Hợp đồng lao động                                                                                                                                                                                                                                                                                                                                              |
+===========================================+=========================================================================================================================================================================================================================================================================================================================================================================+
| Tác nhân chính                            | Phòng TCCB                                                                                                                                                                                                                                                                                                                                                              |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Cho phép Phòng TCCB tạo mới hợp đồng lao động cho nhân sự với quản lý trạng thái và ràng buộc nghiệp vụ.                                                                                                                                                                                                                                                                |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                                                                                                                                                                                                                                |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Phòng TCCB chọn chức năng "Thêm mới hợp đồng".                                                                                                                                                                                                                                                                                                                          |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Cán bộ TCCB đã đăng nhập hệ thống. Hồ sơ nhân sự đã được tạo                                                                                                                                                                                                                                                                                                            |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Hợp đồng lao động mới được tạo và gắn với hồ sơ nhân sự. Trạng thái hợp đồng của nhân sự được cập nhật theo hợp đồng mới nhất.                                                                                                                                                                                                                                          |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Hợp đồng không được tạo do vi phạm ràng buộc nghiệp vụ hoặc lỗi hệ thống.                                                                                                                                                                                                                                                                                               |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Phòng TCCB chọn mục "Thêm mới hợp đồng".\                                                                                                                                                                                                                                                                                                                           |
|                                           | 2. Hệ thống yêu cầu nhập mã nhân sự\                                                                                                                                                                                                                                                                                                                                    |
|                                           | 3. Phòng TCCB nhập Mã nhân sự.\                                                                                                                                                                                                                                                                                                                                         |
|                                           | 4. Hệ thống kiểm tra: Mã nhân sự có tồn tại không và nếu tồn tại chỉ cho phép tạo hợp đồng mới nếu nhân viên có trạng thái hợp đồng "Chưa hợp đồng" hoặc "Chờ gia hạn" hoặc "Còn hiệu lực"với thời gian còn lại nằm trong thời gian chờ gia hạn được cấu hình của loại hợp đồng tương ứng (tham chiếu thuộc tính thoiGianChoGiaHan tại UC 4.20). (nếu không thỏa → E1)\ |
|                                           | 5. Phòng TCCB chọn Loại hợp đồng.\                                                                                                                                                                                                                                                                                                                                      |
|                                           | 6. Hệ thống kiểm tra số lần ký tối đa cho loại hợp đồng. (nếu vượt quá → E2)\                                                                                                                                                                                                                                                                                           |
|                                           | 7. Phòng TCCB nhập thông tin hợp đồng:\                                                                                                                                                                                                                                                                                                                                 |
|                                           | • Số HĐ\                                                                                                                                                                                                                                                                                                                                                                |
|                                           | • Ngày ký\                                                                                                                                                                                                                                                                                                                                                              |
|                                           | • Ngày hiệu lực\                                                                                                                                                                                                                                                                                                                                                        |
|                                           | • Ngày hết hạn\                                                                                                                                                                                                                                                                                                                                                         |
|                                           | • Đơn vị công tác theo hợp đồng\                                                                                                                                                                                                                                                                                                                                        |
|                                           | • Nội dung hợp đồng (rich text editor - nhập điều khoản, mô tả công việc, quyền lợi...)\                                                                                                                                                                                                                                                                                |
|                                           | • Upload PDF bản hợp đồng giấy (tải lên bản scan/file gốc đã ký)\                                                                                                                                                                                                                                                                                                       |
|                                           | 8. Hệ thống validate thời hạn Thời gian tối thiểu/ Thời gian tối đa của loại hợp đồng. (nếu không hợp lệ → E3)\                                                                                                                                                                                                                                                         |
|                                           | 9. Phòng TCCB nhấn "Lưu".\                                                                                                                                                                                                                                                                                                                                              |
|                                           | 10. Hệ thống xác định trạng thái hợp đồng: nếu Ngày hiệu lực \> Ngày hiện tại → trạng thái hợp đồng = "Chưa có hiệu lực"; nếu Ngày hiệu lực ≤ Ngày hiện tại → trạng thái hợp đồng = "Còn hiệu lực". Đồng thời cập nhật trạng thái hợp đồng của nhân sự theo trạng thái hợp đồng mới nhất.\                                                                              |
|                                           | 11. Hệ thống lưu hợp đồng vào hồ sơ cá nhân và thông báo thành công.                                                                                                                                                                                                                                                                                                    |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có                                                                                                                                                                                                                                                                                                                                                                |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Không đủ điều kiện tạo hợp đồng mới do hợp đồng hiện tại còn hiệu lực**\                                                                                                                                                                                                                                                                                          |
|                                           | 1. Tại bước 4, hệ thống phát hiện nhân sự không tồn tại hoặc nhân sự đang có hợp đồng ở trạng thái "Còn hiệu lực" và thời gian còn lại \> thời gian chờ gia hạn được cấu hình của loại hợp đồng tương ứng (tham chiếu thuộc tính thoiGianChoGiaHan tại UC 4.20).\                                                                                                       |
|                                           | 2. Hệ thống từ chối tạo hợp đồng mới.\                                                                                                                                                                                                                                                                                                                                  |
|                                           | 3. Hệ thống hiển thị thông báo: "Không thể tạo hợp đồng mới". Use case kết thúc.                                                                                                                                                                                                                                                                                        |
|                                           |                                                                                                                                                                                                                                                                                                                                                                         |
|                                           | **E2: Vượt quá số lần ký hợp đồng cho phép**\                                                                                                                                                                                                                                                                                                                           |
|                                           | 1. Tại bước 6, hệ thống kiểm tra số lần ký hợp đồng theo loại hợp đồng đã chọn của nhân sự.\                                                                                                                                                                                                                                                                            |
|                                           | 2. Hệ thống không cho phép tiếp tục tạo hợp đồng.\                                                                                                                                                                                                                                                                                                                      |
|                                           | 3. Hiển thị thông báo: "Vui lòng chọn loại hợp đồng khác." Phòng TCCB quay lại bước 5.                                                                                                                                                                                                                                                                                  |
|                                           |                                                                                                                                                                                                                                                                                                                                                                         |
|                                           | **E3: Thời gian hợp đồng không hợp lệ hoặc trùng lặp**\                                                                                                                                                                                                                                                                                                                 |
|                                           | 1. Tại bước 8, hệ thống phát hiện: Thời hạn hợp đồng không nằm trong khoảng Min/Max theo quy định hoặc ngày hiệu lực của hợp đồng mới ≤ ngày hết hạn của hợp đồng cũ chưa chấm dứt. Các trường dữ liệu chưa đầy đủ\                                                                                                                                                     |
|                                           | 2. Hệ thống hiển thị thông báo: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"\                                                                                                                                                                                                                                                                     |
|                                           | 3. Phòng TCCB quay lại bước 5                                                                                                                                                                                                                                                                                                                                           |
|                                           |                                                                                                                                                                                                                                                                                                                                                                         |
|                                           | **E4: Hủy thao tác**\                                                                                                                                                                                                                                                                                                                                                   |
|                                           | 1. Tại bước 3, Phòng TCCB chọn "Hủy". 2.Quay lại màn hình danh sách nhân sự.                                                                                                                                                                                                                                                                                            |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.25: THÊM MỚI HỢP ĐỒNG LAO ĐỘNG

*Phụ trách: Ngô Đức Nam Khánh (2351060452)*  
*Kỹ thuật áp dụng: Bảng quyết định, Phân tích giá trị biên (BVA)*

**a) Bảng quyết định và giá trị biên**

- **C1:** Mã nhân sự tồn tại. **C2:** Nhân sự đủ điều kiện ở bước 4 ("Chưa hợp đồng", "Chờ gia hạn", hoặc "Còn hiệu lực" với thời gian còn lại ≤ thời gian chờ gia hạn). **C3:** Chưa vượt số lần ký tối đa của loại hợp đồng. **C4:** Dữ liệu thời gian hợp lệ (đủ trường, thời hạn trong [min, max], Ngày hiệu lực mới > Ngày hết hạn hợp đồng cũ). **C5:** Ngày hiệu lực > Ngày hiện tại.
- **A1:** "Không thể tạo hợp đồng mới" (E1). **A2:** "Vui lòng chọn loại hợp đồng khác." (E2). **A3:** "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3). **A4:** Lưu, trạng thái "Chưa có hiệu lực". **A5:** Lưu, trạng thái "Còn hiệu lực".

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T |
| C2 | – | F | T | T | T | T |
| C3 | – | – | F | T | T | T |
| C4 | – | – | – | F | T | T |
| C5 | – | – | – | – | T | F |
| Hành động | A1 | A1 | A2 | A3 | A4 | A5 |
| Ca kiểm thử | TC_04 | TC_04 | TC_05 | TC_03, TC_06, TC_07 | TC_02 | TC_01 |

*Kiểm tra đầy đủ:* R1 = 16, R2 = 8, R3 = 4, R4 = 2, R5 = 1, R6 = 1 → tổng 32 = 2⁵.

BVA cho thời hạn hợp đồng mới của loại L1 (min 12, max 36 tháng), Ngày hiệu lực `11/10/2026`:

| Giá trị | min- | min | min+ | nom | max- | max | max+ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Thời hạn (tháng) | 11 | 12 | 13 | 24 | 35 | 36 | 37 |
| Ngày hết hạn | 10/09/2027 | 10/10/2027 | 10/11/2027 | 10/10/2028 | 10/09/2029 | 10/10/2029 | 10/11/2029 |

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; ngày hiện tại 25/09/2026; loại L1 "Hợp đồng xác định thời hạn" (12 / 36 tháng, gia hạn tối đa 1 lần, chờ gia hạn 30 ngày), L2 "Hợp đồng ngắn hạn" (1 / 11 tháng) đang sử dụng.

*Giả định:* thời hạn N tháng có Ngày hết hạn = Ngày hiệu lực + N tháng − 1 ngày; số lần ký tối đa = 1 + số lần gia hạn tối đa (L1: 2 lần).

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.25_01** | Tạo hợp đồng đầu tiên, Ngày hiệu lực bằng ngày hiện tại | Bảng QĐ (R6) | Tiền đề: CB2026101 "Chưa hợp đồng".<br>1. Chọn "Thêm mới hợp đồng", nhập mã nhân sự.<br>2. Chọn L1, nhập thông tin, tải file PDF.<br>3. Nhấn "Lưu". | Mã: `CB2026101`<br>Số HĐ: `HĐ-2026-101`<br>Ngày ký, Ngày hiệu lực: `25/09/2026`<br>Ngày hết hạn: `24/09/2028`<br>Đơn vị: `Khoa Công nghệ thông tin`<br>File: `HD_2026_101.pdf` | Báo thành công; hợp đồng gắn vào hồ sơ với trạng thái "Còn hiệu lực"; trạng thái hợp đồng của nhân sự chuyển "Còn hiệu lực". |
| **TC_UC1.25_02** | Gia hạn khi hợp đồng cũ còn 15 ngày, thời hạn tại biên | Bảng QĐ (R5), BVA (min, max) | Tiền đề: CB2026102 "Còn hiệu lực", `HĐ-2025-102` (L1, ký 1 lần) hết hạn 10/10/2026; khôi phục dữ liệu trước Lần 2.<br>1. Như TC_UC1.25_01 với CB2026102, L1. | Số HĐ: `HĐ-2026-105`<br>Ngày hiệu lực: `11/10/2026`<br>Lần 1: hết hạn `10/10/2027` (12 tháng)<br>Lần 2: hết hạn `10/10/2029` (36 tháng) | Cả 2 lần tạo thành công, hợp đồng mới "Chưa có hiệu lực"; `HĐ-2025-102` giữ nguyên. |
| **TC_UC1.25_03** | Thời hạn hợp đồng ngay ngoài biên | Bảng QĐ (R4), BVA (min-, max+) | Như TC_UC1.25_02. | Ngày hiệu lực: `11/10/2026`<br>Lần 1: hết hạn `10/09/2027` (11 tháng)<br>Lần 2: hết hạn `10/11/2029` (37 tháng) | Mỗi lần báo "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3), quay lại bước 5, không tạo hợp đồng. |
| **TC_UC1.25_04** | Nhân sự không tồn tại hoặc hợp đồng còn dài hạn | Bảng QĐ (R1, R2) | Tiền đề: CB2026105 có `HĐ-2025-105` còn hiệu lực đến 31/12/2027.<br>1. Chọn "Thêm mới hợp đồng".<br>2. Nhập mã nhân sự. | Lần 1: `CB9999999` (không tồn tại)<br>Lần 2: `CB2026105` (còn 462 ngày) | Mỗi lần báo "Không thể tạo hợp đồng mới" (E1), use case kết thúc. |
| **TC_UC1.25_05** | Chọn loại hợp đồng đã đạt số lần ký tối đa | Bảng QĐ (R3) | Tiền đề: CB2026106 "Chờ gia hạn", đã ký L1 2 lần.<br>1. Nhập mã nhân sự.<br>2. Chọn L1. | Mã: `CB2026106`<br>Loại: `Hợp đồng xác định thời hạn` | Báo "Vui lòng chọn loại hợp đồng khác." (E2), quay lại bước chọn Loại hợp đồng. |
| **TC_UC1.25_06** | Ngày hiệu lực mới trùng ngày hết hạn hợp đồng cũ | Bảng QĐ (R4) | Như TC_UC1.25_02. | Ngày hiệu lực: `10/10/2026`<br>Ngày hết hạn: `09/10/2028` | Báo "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3), không tạo hợp đồng. |
| **TC_UC1.25_07** | Thiếu trường bắt buộc | Bảng QĐ (R4) | Như TC_UC1.25_01, lần lượt để trống từng trường. | Lần lượt trống: Số HĐ, Ngày ký, Ngày hiệu lực, Ngày hết hạn, Đơn vị công tác | Mỗi lần báo "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3), không tạo hợp đồng. |
| **TC_UC1.25_08** | Hủy thao tác tại bước nhập mã nhân sự | Luồng E4 | 1. Chọn "Thêm mới hợp đồng".<br>2. Nhập mã nhân sự.<br>3. Chọn "Hủy". | Mã: `CB2026101` | Quay lại danh sách nhân sự (E4); không có hợp đồng mới, CB2026101 vẫn "Chưa hợp đồng". |


**1.26. Use Case: Xem danh sách và chi tiết hợp đồng lao động**

  ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tên use case                                Xem danh sách và chi tiết hợp đồng lao động
  ------------------------------------------- --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tác nhân chính                              Phòng TCCB

  Mục đích (mô tả)                            Cho phép Phòng TCCB xem danh sách toàn bộ hợp đồng lao động đã gắn với một hồ sơ nhân sự và xem chi tiết từng hợp đồng nhằm phục vụ tra cứu, đối chiếu và quản lý thông tin hợp đồng của nhân sự.

  Mức độ ưu tiên (Priority)                   Bắt buộc

  Điều kiện kích hoạt (Trigger)               Phòng TCCB chọn tab "Hợp đồng" trong màn hình chi tiết hồ sơ nhân sự.

  Điều kiện tiên quyết (Precondition)         Cán bộ Phòng TCCB đã đăng nhập hệ thống. Hồ sơ nhân sự đã tồn tại trong hệ thống.

  Điều kiện thành công (Post-condition)       Danh sách hợp đồng và thông tin chi tiết của hợp đồng được hiển thị đầy đủ, chính xác theo dữ liệu đã lưu. Không làm thay đổi dữ liệu trong hệ thống (chỉ đọc).

  Điều kiện thất bại                          Không hiển thị được thông tin hợp đồng do lỗi hệ thống hoặc hồ sơ nhân sự không tồn tại.

  Luồng sự kiện chính (Basic Flow)            1\. Phòng TCCB truy cập màn hình **chi tiết hồ sơ nhân sự** của một nhân sự (tham chiếu UC 4.35).\
                                              2. Hệ thống hiển thị màn hình chi tiết hồ sơ ở chế độ chỉ đọc.\
                                              3. Phòng TCCB chọn tab **"Hợp đồng"**. (nếu chưa có HĐ → A1)\
                                              4. Hệ thống hiển thị danh sách tất cả hợp đồng lao động của nhân sự, bao gồm các thông tin: Số hợp đồng, Loại hợp đồng, Ngày ký, Ngày hiệu lực, Ngày hết hạn, Trạng thái hợp đồng.\
                                              5. Phòng TCCB chọn một hợp đồng trong danh sách.\
                                              6. Hệ thống hiển thị chi tiết hợp đồng đã chọn, bao gồm: Loại hợp đồng, Số hợp đồng, Ngày ký, Ngày hiệu lực, Ngày hết hạn, Đơn vị công tác theo hợp đồng, Nội dung hợp đồng, Thông tin lương/quyền lợi theo hợp đồng (nếu có), File PDF đính kèm và Trạng thái hợp đồng.

  Luồng sự kiện thay thế (Alternative Flow)   **A1: Nhân sự chưa có hợp đồng lao động**\
                                              1. Tại bước 3, nếu hồ sơ nhân sự chưa có hợp đồng nào được lưu.\
                                              2. Hệ thống hiển thị tab **"Hợp đồng"** ở trạng thái trống và thông báo: "Nhân sự chưa có hợp đồng lao động." Use case kết thúc.

  Luồng sự kiện ngoại lệ (Exception Flow)     Không có
  ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.26: XEM DANH SÁCH VÀ CHI TIẾT HỢP ĐỒNG LAO ĐỘNG

*Phụ trách: Ngô Đức Nam Khánh (2351060452)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP)*

**a) Phân vùng tương đương**

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Hồ sơ nhân sự | V1: Tồn tại | N1: Không tồn tại |
| Số hợp đồng của nhân sự | V2: Đúng 1 hợp đồng; V3: Nhiều hợp đồng; V4: Chưa có hợp đồng (A1) | — |
| Trạng thái hợp đồng được xem | V5: "Chưa có hiệu lực"; V6: "Còn hiệu lực"; V7: "Chờ gia hạn"; V8: "Hết hiệu lực" | — |
| File PDF, thông tin lương/quyền lợi | V9: Có; V10: Không có | — |

*EP yếu* = max(2, 3, 4, 2) = 4 ca; do lớp V4 và N1 không đi tới bước xem chi tiết, các lớp trạng thái được phủ thêm để mỗi lớp có ít nhất một ca.

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; CB2026010 có `HD-2022-011` (Hết hiệu lực, không có thông tin lương) và `HD-2025-017` (Còn hiệu lực, 01/01/2025 – 31/12/2027, có file PDF và thông tin lương); CB2026020 chỉ có `HD-2026-050` (Chưa có hiệu lực); CB2026021 có `HD-2026-045` (Chưa có hiệu lực), `HD-2024-030` (Chờ gia hạn), `HD-2022-008` (Hết hiệu lực); CB2026022 chưa có hợp đồng.

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.26_01** | Xem danh sách của nhân sự có nhiều hợp đồng | EP (V1, V3) | 1. Mở chi tiết hồ sơ nhân sự.<br>2. Chọn tab "Hợp đồng". | Nhân sự: `CB2026021` | Hồ sơ ở chế độ chỉ đọc; danh sách có 3 hợp đồng, mỗi dòng đủ Số HĐ, Loại, Ngày ký, Ngày hiệu lực, Ngày hết hạn, Trạng thái. |
| **TC_UC1.26_02** | Xem chi tiết hợp đồng "Còn hiệu lực" có file PDF và lương | EP (V6, V9) | 1. Như TC_UC1.26_01 với CB2026010.<br>2. Chọn `HD-2025-017`.<br>3. Mở file PDF đính kèm. | Hợp đồng: `HD-2025-017` | Hiển thị đủ các trường ở bước 6 đúng dữ liệu đã lưu, trạng thái "Còn hiệu lực"; file PDF mở được. |
| **TC_UC1.26_03** | Xem chi tiết hợp đồng không có thông tin lương | EP (V8, V10) | Như TC_UC1.26_02, chọn `HD-2022-011`. | Hợp đồng: `HD-2022-011` | Các trường khác hiển thị đúng, trạng thái "Hết hiệu lực"; trường lương/quyền lợi để trống, không báo lỗi. |
| **TC_UC1.26_04** | Nhân sự có đúng một hợp đồng "Chưa có hiệu lực" | EP (V2, V5) | 1. Như TC_UC1.26_01 với CB2026020.<br>2. Chọn `HD-2026-050`. | Nhân sự: `CB2026020` | Danh sách có đúng 1 dòng; chi tiết hiển thị trạng thái "Chưa có hiệu lực". |
| **TC_UC1.26_05** | Xem chi tiết hợp đồng "Chờ gia hạn" không làm đổi dữ liệu | EP (V7) | 1. Như TC_UC1.26_01.<br>2. Chọn `HD-2024-030`, thử sửa trực tiếp các trường.<br>3. Mở lại chi tiết. | Hợp đồng: `HD-2024-030` | Trạng thái "Chờ gia hạn"; không trường nào cho nhập liệu, dữ liệu không thay đổi. |
| **TC_UC1.26_06** | Nhân sự chưa có hợp đồng lao động | EP (V4) | 1. Mở chi tiết hồ sơ.<br>2. Chọn tab "Hợp đồng". | Nhân sự: `CB2026022` | Tab "Hợp đồng" trống, báo "Nhân sự chưa có hợp đồng lao động." (A1). |
| **TC_UC1.26_07** | Hồ sơ nhân sự không tồn tại | EP (N1) | 1. Truy cập chi tiết hồ sơ theo mã không tồn tại.<br>2. Chọn tab "Hợp đồng". | Mã nhân sự: `CB9999999` | Không hiển thị thông tin hợp đồng, báo lỗi hồ sơ không tồn tại. |


**1.27. Use Case: Chỉnh sửa hợp đồng lao động chưa có hiệu lực**

  -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tên use case                                Chỉnh sửa hợp đồng lao động chưa có hiệu lực
  ------------------------------------------- -----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tác nhân chính                              Phòng TCCB

  Mục đích (mô tả)                            Cho phép Phòng TCCB chỉnh sửa thông tin hợp đồng lao động của nhân sự khi hợp đồng chưa có hiệu lực, nhằm sửa sai sót nhập liệu hoặc cập nhật nội dung trước thời điểm hợp đồng bắt đầu áp dụng, đồng thời bảo đảm toàn vẹn dữ liệu hợp đồng.

  Mức độ ưu tiên (Priority)                   Bắt buộc

  Điều kiện kích hoạt (Trigger)               Phòng TCCB chọn chức năng "Sửa hợp đồng" tại màn hình chi tiết hợp đồng của nhân sự.

  Điều kiện tiên quyết (Precondition)         Cán bộ Phòng TCCB đã đăng nhập hệ thống. Hợp đồng lao động của nhân sự đã tồn tại trong hệ thống.

  Điều kiện thành công (Post-condition)       Thông tin hợp đồng được cập nhật thành công. Lịch sử thay đổi hợp đồng được ghi nhận.

  Điều kiện thất bại                          Hợp đồng không được cập nhật do vi phạm ràng buộc nghiệp vụ, dữ liệu không hợp lệ hoặc hợp đồng không thuộc trạng thái cho phép chỉnh sửa.

  Luồng sự kiện chính (Basic Flow)            1\. Phòng TCCB truy cập chi tiết một hợp đồng lao động của nhân sự từ UC 4.26.\
                                              2. Hệ thống hiển thị chi tiết hợp đồng.\
                                              3. Nếu hợp đồng đang ở trạng thái **"Chưa có hiệu lực"**, hệ thống hiển thị nút **"Sửa hợp đồng"**. nếu không phải "Chưa có hiệu lực" → A1)\
                                              4. Phòng TCCB chọn **"Sửa hợp đồng"**.\
                                              5. Hệ thống hiển thị màn hình chỉnh sửa và cho phép cập nhật các thông tin của hợp đồng, bao gồm: Loại hợp đồng, Số hợp đồng, Ngày ký, Ngày hiệu lực, Ngày hết hạn, Đơn vị công tác theo hợp đồng, Nội dung hợp đồng, File PDF đính kèm.\
                                              6. Phòng TCCB chỉnh sửa thông tin và nhấn **"Lưu"**.\
                                              7. Hệ thống kiểm tra dữ liệu hợp lệ và kiểm tra ràng buộc nghiệp vụ: hợp đồng vẫn phải ở trạng thái **"Chưa có hiệu lực"**, thời gian hợp đồng hợp lệ, không trùng lặp với các hợp đồng khác của cùng nhân sự. (nếu không hợp lệ → E1)\
                                              8. Hệ thống cập nhật thông tin hợp đồng, lưu lịch sử thay đổi và thông báo thành công.

  Luồng sự kiện thay thế (Alternative Flow)   **A1: Hợp đồng đã có hiệu lực hoặc đã hết hiệu lực**\
                                              1. Tại bước 3, nếu hợp đồng không ở trạng thái **"Chưa có hiệu lực"**.\
                                              2. Hệ thống ẩn hoặc vô hiệu hóa nút **"Sửa hợp đồng"** và hiển thị thông báo: "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." Use case kết thúc.

  Luồng sự kiện ngoại lệ (Exception Flow)     **E1: Dữ liệu chỉnh sửa không hợp lệ**\
                                              1. Tại bước 7, hệ thống phát hiện thiếu thông tin bắt buộc, thời gian hợp đồng không hợp lệ hoặc dữ liệu bị trùng lặp.\
                                              2. Hệ thống hiển thị cảnh báo và yêu cầu Phòng TCCB chỉnh sửa lại thông tin. Quay lại bước 5.
  -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.27: CHỈNH SỬA HỢP ĐỒNG LAO ĐỘNG CHƯA CÓ HIỆU LỰC

*Phụ trách: Ngô Đức Nam Khánh (2351060452)*  
*Kỹ thuật áp dụng: Bảng quyết định, Phân tích giá trị biên (BVA)*

**a) Bảng quyết định và giá trị biên**

- **C1:** HĐ "Chưa có hiệu lực" khi mở chi tiết (bước 3). **C2:** HĐ vẫn "Chưa có hiệu lực" khi nhấn "Lưu" (bước 7). **C3:** Thông tin bắt buộc đầy đủ. **C4:** Thời gian hợp đồng hợp lệ. **C5:** Không trùng lặp với HĐ khác của cùng nhân sự.
- **A1:** Ẩn/vô hiệu hóa nút "Sửa hợp đồng", báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." (A1). **A2:** Cảnh báo, quay lại bước 5, không lưu (E1). **A3:** Cập nhật HĐ, lưu lịch sử thay đổi, báo thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T |
| C2 | – | F | T | T | T | T |
| C3 | – | – | F | T | T | T |
| C4 | – | – | – | F | T | T |
| C5 | – | – | – | – | F | T |
| Hành động | A1 | A2 | A2 | A2 | A2 | A3 |
| Ca kiểm thử | TC_08 | TC_07 | TC_05 | TC_03, TC_04 | TC_06 | TC_01, TC_02 |

*Kiểm tra đầy đủ:* R1 = 16, R2 = 8, R3 = 4, R4 = 2, R5 = 1, R6 = 1 → tổng 32 = 2⁵.

Ngày hiệu lực sau khi sửa phải lớn hơn ngày hiện tại (25/09/2026) để HĐ vẫn "Chưa có hiệu lực"; chỉ có biên dưới:

| Giá trị | min- | min | min+ | nom |
| :--- | :---: | :---: | :---: | :---: |
| Ngày hiệu lực | `25/09/2026` | `26/09/2026` | `27/09/2026` | `01/10/2026` |

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; ngày hiện tại 25/09/2026; nhân sự CB2026020 có HĐ `HD-2026-050` "Chưa có hiệu lực" (01/10/2026 – 30/09/2028), được khôi phục về dữ liệu gốc trước mỗi ca.

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.27_01** | Sửa nội dung HĐ chưa có hiệu lực thành công | Bảng QĐ (R6), BVA (nom) | 1. Mở chi tiết HD-2026-050, nhấn "Sửa hợp đồng".<br>2. Sửa Nội dung hợp đồng, nhấn "Lưu".<br>3. Mở lại chi tiết và lịch sử thay đổi. | Nội dung: `Bổ sung điều khoản làm việc tại cơ sở 2`<br>Ngày hiệu lực: `01/10/2026`<br>Ngày hết hạn: `30/09/2028` | Báo thành công; HĐ hiển thị nội dung mới, vẫn "Chưa có hiệu lực"; lịch sử thay đổi ghi nhận lần sửa. |
| **TC_UC1.27_02** | Ngày hiệu lực tại biên dưới hợp lệ | BVA (min, min+), Bảng QĐ (R6) | Như TC_UC1.27_01, sửa Ngày hiệu lực và Ngày hết hạn (khôi phục dữ liệu giữa hai lần). | Lần 1: `26/09/2026` – `25/09/2028`<br>Lần 2: `27/09/2026` – `26/09/2028` | Cả 2 lần cập nhật thành công; HĐ vẫn "Chưa có hiệu lực". |
| **TC_UC1.27_03** | Ngày hiệu lực bằng ngày hiện tại | BVA (min-), Bảng QĐ (R4) | Như TC_UC1.27_02. | Ngày hiệu lực: `25/09/2026`<br>Ngày hết hạn: `24/09/2028` | Cảnh báo thời gian hợp đồng không hợp lệ, quay lại màn hình chỉnh sửa (E1); HĐ không đổi. |
| **TC_UC1.27_04** | Ngày hiệu lực sau ngày hết hạn hoặc không tồn tại | Bảng QĐ (R4) | Như TC_UC1.27_02, nhấn "Lưu" sau mỗi lần nhập. | Lần 1: Ngày hiệu lực `01/10/2027`, Ngày hết hạn `01/10/2026`<br>Lần 2: Ngày hiệu lực `31/09/2026` | Cả 2 lần cảnh báo thời gian không hợp lệ (E1); không lưu. |
| **TC_UC1.27_05** | Xóa trống thông tin bắt buộc | Bảng QĐ (R3) | Như TC_UC1.27_01, lần lượt xóa trống từng trường rồi nhấn "Lưu". | Lần lượt: Số hợp đồng, Ngày ký, Đơn vị công tác theo hợp đồng để trống | Mỗi lần cảnh báo thiếu thông tin bắt buộc (E1); không lưu. |
| **TC_UC1.27_06** | Thời gian trùng với HĐ khác của cùng nhân sự | Bảng QĐ (R5, R6) | Tiền đề: CB2026021 có HD-2024-030 (01/10/2024 – 30/09/2026) và HD-2026-045 "Chưa có hiệu lực" (01/10/2026 – 30/09/2028).<br>1. Mở HD-2026-045, nhấn "Sửa hợp đồng".<br>2. Sửa Ngày hiệu lực, nhấn "Lưu". | Lần 1: `30/09/2026` (trùng ngày hết hạn HĐ cũ)<br>Lần 2: `01/10/2026` | Lần 1: cảnh báo dữ liệu trùng lặp (E1), không lưu. Lần 2: cập nhật thành công. |
| **TC_UC1.27_07** | HĐ chuyển sang "Còn hiệu lực" trong lúc đang sửa | Bảng QĐ (R2) | Tiền đề: HD-2026-050 có Ngày hiệu lực 26/09/2026.<br>1. Nhấn "Sửa hợp đồng", sửa Nội dung.<br>2. Trước khi lưu, giả lập ngày hệ thống 26/09/2026.<br>3. Nhấn "Lưu". | Nội dung: `Sửa đổi mô tả công việc` | Từ chối lưu vì HĐ không còn "Chưa có hiệu lực" (E1); nội dung HĐ không đổi. |
| **TC_UC1.27_08** | Mở HĐ đã có hiệu lực hoặc hết hiệu lực | Bảng QĐ (R1) | 1. Mở chi tiết HĐ.<br>2. Quan sát nút "Sửa hợp đồng". | Lần 1: `HD-2025-017` "Còn hiệu lực"<br>Lần 2: `HD-2022-011` "Hết hiệu lực" | Nút "Sửa hợp đồng" bị ẩn/vô hiệu hóa, báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." (A1). |


**1.28. Use Case: Chấm dứt hợp đồng lao động trước hạn**

+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Chấm dứt hợp đồng lao động trước hạn                                                                                                                                                                                |
+===========================================+=====================================================================================================================================================================================================================+
| Tác nhân chính                            | Phòng TCCB                                                                                                                                                                                                          |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Cho phép Phòng TCCB chấm dứt trước hạn một hợp đồng lao động đang còn hiệu lực của nhân sự, cập nhật lại trạng thái hợp đồng và hỗ trợ xem xét nghiệp vụ thôi việc khi nhân sự không còn hợp đồng còn hiệu lực nào. |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                                                                            |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Phòng TCCB chọn chức năng "Chấm dứt trước hạn" tại màn hình chi tiết hợp đồng.                                                                                                                                      |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Cán bộ Phòng TCCB đã đăng nhập hệ thống. Hợp đồng lao động cần chấm dứt đã tồn tại trong hệ thống.                                                                                                                  |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Hợp đồng được cập nhật trạng thái **"Hết hiệu lực"** kèm thông tin ngày chấm dứt và lý do chấm dứt trước hạn. Trạng thái hợp đồng hiện tại của nhân sự được cập nhật tương ứng.                                     |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Không thể chấm dứt hợp đồng trước hạn do hợp đồng không ở trạng thái cho phép, dữ liệu không hợp lệ hoặc người dùng không xác nhận thao tác.                                                                        |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Phòng TCCB truy cập chi tiết một hợp đồng lao động từ UC 4.26.\                                                                                                                                                 |
|                                           | 2. Hệ thống hiển thị chi tiết hợp đồng.\                                                                                                                                                                            |
|                                           | 3. Phòng TCCB chọn một hợp đồng đang ở trạng thái **"Còn hiệu lực"** và nhấn **"Chấm dứt trước hạn"**. (nếu không ở "Còn hiệu lực" → A2)\                                                                           |
|                                           | 4. Hệ thống hiển thị biểu mẫu yêu cầu nhập **Ngày chấm dứt trước hạn** và **Lý do chấm dứt**.\                                                                                                                      |
|                                           | 5. Phòng TCCB nhập thông tin và nhấn xác nhận.\                                                                                                                                                                     |
|                                           | 6. Hệ thống hiển thị hộp thoại xác nhận thao tác chấm dứt trước hạn. (nếu hủy → A1)\                                                                                                                                |
|                                           | 7. Phòng TCCB xác nhận thao tác.\                                                                                                                                                                                   |
|                                           | 8. Hệ thống cập nhật hợp đồng sang trạng thái **"Hết hiệu lực"**, lưu ngày chấm dứt và lý do chấm dứt trước hạn.\                                                                                                   |
|                                           | 9. Hệ thống cập nhật trạng thái hợp đồng hiện tại của nhân sự theo dữ liệu mới.\                                                                                                                                    |
|                                           | 10. Nếu đây là hợp đồng còn hiệu lực duy nhất của nhân sự, hệ thống hiển thị thông báo để Phòng TCCB xem xét tiếp tục thực hiện UC 4.33 **"Đánh dấu thôi việc nhân sự"** nếu phù hợp nghiệp vụ.                     |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | **A1: Hủy thao tác chấm dứt trước hạn**\                                                                                                                                                                            |
|                                           | 1. Tại bước 6, Phòng TCCB chọn **"Hủy"**.\                                                                                                                                                                          |
|                                           | 2. Hệ thống đóng hộp thoại xác nhận và không cập nhật dữ liệu hợp đồng. Use case kết thúc.                                                                                                                          |
|                                           |                                                                                                                                                                                                                     |
|                                           | **A2: Hợp đồng không ở trạng thái còn hiệu lực**\                                                                                                                                                                   |
|                                           | 1. Tại bước 3, nếu hợp đồng không ở trạng thái **"Còn hiệu lực"**.\                                                                                                                                                 |
|                                           | 2. Hệ thống không cho phép thực hiện chức năng **"Chấm dứt trước hạn"** và hiển thị thông báo phù hợp. Use case kết thúc.                                                                                           |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | Không có                                                                                                                                                                                                            |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.28: CHẤM DỨT HỢP ĐỒNG LAO ĐỘNG TRƯỚC HẠN

*Phụ trách: Ngô Đức Nam Khánh (2351060452)*  
*Kỹ thuật áp dụng: Bảng quyết định, Sơ đồ chuyển trạng thái*

**a) Bảng quyết định và bảng chuyển trạng thái**

- **C1:** HĐ đang "Còn hiệu lực" (bước 3). **C2:** Ngày chấm dứt và Lý do chấm dứt đã nhập hợp lệ (bước 5). **C3:** Phòng TCCB xác nhận tại hộp thoại (bước 7). **C4:** Đây là HĐ còn hiệu lực duy nhất của nhân sự (bước 10).
- **A1:** Không cho phép "Chấm dứt trước hạn", hiển thị thông báo (A2). **A2:** Báo lỗi dữ liệu, không cập nhật. **A3:** Đóng hộp thoại, không cập nhật (A1). **A4:** HĐ chuyển "Hết hiệu lực", lưu ngày và lý do chấm dứt, cập nhật trạng thái hợp đồng của nhân sự. **A5:** Hiển thị thông báo xem xét UC 1.33 "Đánh dấu thôi việc nhân sự".

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | T | F |
| Hành động | A1 | A2 | A3 | A4, A5 | A4 |
| Ca kiểm thử | TC_04 → TC_06 | TC_02 | TC_03 | TC_01 | TC_07 |

*Kiểm tra đầy đủ:* R1 = 8, R2 = 4, R3 = 2, R4 = 1, R5 = 1 → tổng 16 = 2⁴.

| Mã | Trạng thái hiện tại | Sự kiện | Trạng thái kế tiếp |
| :--- | :--- | :--- | :--- |
| T1 | Còn hiệu lực | Chấm dứt trước hạn, xác nhận | Hết hiệu lực |
| T2 | Còn hiệu lực | Chấm dứt trước hạn, chọn "Hủy" | Còn hiệu lực |
| T3 | Chưa có hiệu lực | Chấm dứt trước hạn | Không đổi (bị chặn, A2) |
| T4 | Chờ gia hạn | Chấm dứt trước hạn | Không đổi (bị chặn, A2) |
| T5 | Hết hiệu lực | Chấm dứt trước hạn | Không đổi (bị chặn, A2) |

Phủ đủ 2 chuyển hợp lệ (T1, T2) và 3 chuyển không hợp lệ (T3 → T5).

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; ngày hiện tại 25/09/2026; nhân sự CB2026010 có HĐ `HD-2025-017` "Còn hiệu lực" (01/01/2025 – 31/12/2027) và không có HĐ còn hiệu lực nào khác.

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.28_01** | Chấm dứt trước hạn HĐ còn hiệu lực duy nhất | Bảng QĐ (R4), Chuyển trạng thái (T1) | 1. Mở chi tiết HD-2025-017, nhấn "Chấm dứt trước hạn".<br>2. Nhập Ngày chấm dứt, Lý do, nhấn xác nhận.<br>3. Tại hộp thoại, chọn xác nhận. | Ngày chấm dứt: `25/09/2026`<br>Lý do: `Nhân sự xin nghỉ việc theo nguyện vọng` | HĐ chuyển "Hết hiệu lực", lưu ngày và lý do chấm dứt; trạng thái hợp đồng của nhân sự được cập nhật; hiển thị thông báo xem xét UC 1.33. |
| **TC_UC1.28_02** | Bỏ trống thông tin trên biểu mẫu chấm dứt | Bảng QĐ (R2) | Như TC_UC1.28_01, lần lượt để trống từng trường rồi nhấn xác nhận. | Lần 1: Ngày chấm dứt trống, Lý do `Chấm dứt theo thỏa thuận`<br>Lần 2: Ngày chấm dứt `25/09/2026`, Lý do trống | Mỗi lần báo lỗi thiếu thông tin, không hiển thị hộp thoại xác nhận; HĐ vẫn "Còn hiệu lực". |
| **TC_UC1.28_03** | Hủy tại hộp thoại xác nhận | Bảng QĐ (R3), Chuyển trạng thái (T2) | 1. Như TC_UC1.28_01 bước 1–2.<br>2. Tại hộp thoại, chọn "Hủy".<br>3. Mở lại chi tiết HD-2025-017. | Ngày chấm dứt: `25/09/2026`<br>Lý do: `Nhân sự xin nghỉ việc theo nguyện vọng` | Hộp thoại đóng, không cập nhật (A1); HĐ vẫn "Còn hiệu lực", không có ngày và lý do chấm dứt. |
| **TC_UC1.28_04** | Chấm dứt HĐ "Chưa có hiệu lực" | Bảng QĐ (R1), Chuyển trạng thái (T3) | Tiền đề: CB2026020 có HD-2026-050 "Chưa có hiệu lực" (từ 01/10/2026).<br>1. Mở chi tiết HD-2026-050, nhấn "Chấm dứt trước hạn". | HĐ: `HD-2026-050` | Không cho phép chấm dứt trước hạn, hiển thị thông báo (A2); HĐ vẫn "Chưa có hiệu lực". |
| **TC_UC1.28_05** | Chấm dứt HĐ "Chờ gia hạn" | Bảng QĐ (R1), Chuyển trạng thái (T4) | Tiền đề: CB2026021 có HD-2024-030 "Chờ gia hạn" (hết hạn 30/09/2026).<br>1. Như TC_UC1.28_04 với HD-2024-030. | HĐ: `HD-2024-030` | Không cho phép chấm dứt, hiển thị thông báo (A2); HĐ vẫn "Chờ gia hạn". |
| **TC_UC1.28_06** | Chấm dứt HĐ đã "Hết hiệu lực" | Bảng QĐ (R1), Chuyển trạng thái (T5) | Tiền đề: đã chạy TC_UC1.28_01; CB2026010 còn HD-2022-011 hết hạn 31/12/2024.<br>1. Như TC_UC1.28_04 với từng HĐ. | Lần 1: `HD-2025-017`<br>Lần 2: `HD-2022-011` | Cả 2 lần không cho phép chấm dứt, hiển thị thông báo (A2); ngày và lý do chấm dứt đã lưu không đổi. |
| **TC_UC1.28_07** | Chấm dứt một trong hai HĐ còn hiệu lực | Bảng QĐ (R5), Chuyển trạng thái (T1) | Tiền đề: CB2026030 có hai HĐ "Còn hiệu lực" `HD-2025-040` và `HD-2026-012`.<br>1. Như TC_UC1.28_01 với HD-2025-040. | Ngày chấm dứt: `25/09/2026`<br>Lý do: `Chấm dứt theo thỏa thuận` | HD-2025-040 chuyển "Hết hiệu lực", lưu ngày và lý do; HD-2026-012 vẫn "Còn hiệu lực"; không hiển thị thông báo xem xét UC 1.33. |


**1.29. Use Case: Tìm kiếm hồ sơ nhân sự**

  ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tên use case                                Tìm kiếm hồ sơ nhân sự
  ------------------------------------------- -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tác nhân chính                              Phòng TCCB, Phòng TCKT

  Mục đích (mô tả)                            Cho phép cán bộ Phòng TCCB, Phòng TCKT tìm kiếm hồ sơ nhân sự nhanh chóng dựa trên từ khóa như tên, mã nhân sự, số CCCD, email hoặc số điện thoại nhằm phục vụ công tác quản lý và tra cứu thông tin.

  Mức độ ưu tiên (Priority)                   Bắt buộc

  Điều kiện kích hoạt (Trigger)               Phòng TCCB hoặc Phòng TCKT nhập từ khóa tìm kiếm và thực hiện tìm kiếm trong menu "Quản lý hồ sơ nhân sự"

  Điều kiện tiên quyết (Precondition)         Cán bộ Phòng TCCB hoặc Phòng TCKT đã đăng nhập hệ thống.

  Điều kiện thành công (Post-condition)       Danh sách hồ sơ nhân sự phù hợp với từ khóa, hoặc toàn bộ danh sách khi không nhập từ khóa, được hiển thị đúng.

  Điều kiện thất bại                          Hệ thống không xử lý được yêu cầu tìm kiếm.

  Luồng sự kiện chính (Basic Flow)            1\. Phòng TCCB hoặc Phòng TCKT chọn menu "Quản lý Hồ sơ".\
                                              2. Hệ thống hiển thị danh sách hồ sơ nhân viên (Mã, Họ tên, CCCD, Giới tính, Địa chỉ, SĐT liên hệ, Chức danh khoa học, Đơn vị công tác, Chức vụ đơn vị, Trạng thái công việc, Trạng thái hợp đồng) có phân trang.\
                                              3. Phòng TCCB hoặc Phòng TCKT **nhập từ khóa** vào ô tìm kiếm (Tên, Mã, CCCD, Email, SĐT).\
                                              4. Hệ thống hiển thị kết quả tìm kiếm theo từ khóa (real-time); nếu từ khóa rỗng, hệ thống hiển thị toàn bộ danh sách hồ sơ nhân sự; nếu không có hồ sơ phù hợp, hệ thống hiển thị thông báo: "Không tìm thấy hồ sơ phù hợp."

  Luồng sự kiện thay thế (Alternative Flow)   Không có

  Luồng sự kiện ngoại lệ (Exception Flow)     Không có
  ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.29: TÌM KIẾM HỒ SƠ NHÂN SỰ

*Phụ trách: Ngô Quang Tùng (2351170631)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP)*

**a) Phân vùng tương đương**

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Từ khóa tìm kiếm | V1: Khớp Họ tên; V2: Khớp Mã; V3: Khớp CCCD; V4: Khớp Email; V5: Khớp SĐT; V6: Rỗng (hiển thị toàn bộ) | N1: Không khớp hồ sơ nào ("Không tìm thấy hồ sơ phù hợp.") |
| Tác nhân | V7: Phòng TCCB; V8: Phòng TCKT | – |

*Số ca EP yếu:* max(7, 2) = 7 ca, mỗi lớp của từ khóa một ca.

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB (trừ khi ghi khác); CSDL có 9 hồ sơ CB2025101 → CB2025109, trong đó CB2025101 Nguyễn Văn An (SĐT 0912345678), CB2025103 Lê Văn Cường (CCCD 034088034567), CB2025104 Phạm Thị Dung, CB2025105 Hoàng Văn Em (Đã thôi việc).

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.29_01** | Tìm kiếm theo họ tên đầy đủ | EP (V1, V7) | 1. Chọn menu "Quản lý Hồ sơ".<br>2. Nhập từ khóa vào ô tìm kiếm.<br>3. Quan sát danh sách. | Từ khóa: `Nguyễn Văn An` | Danh sách có phân trang hiển thị đúng 1 hồ sơ CB2025101 với đủ các cột theo bước 2 luồng chính. |
| **TC_UC1.29_02** | Phòng TCKT tìm kiếm theo Mã nhân sự | EP (V2, V8) | Tiền đề: đăng nhập vai trò Phòng TCKT.<br>Như TC_UC1.29_01, với từ khóa là mã. | Từ khóa: `CB2025103` | Hiển thị đúng 1 hồ sơ Lê Văn Cường. |
| **TC_UC1.29_03** | Tìm kiếm theo số CCCD | EP (V3) | Như TC_UC1.29_01, với từ khóa là CCCD. | Từ khóa: `034088034567` | Hiển thị đúng hồ sơ CB2025103 Lê Văn Cường. |
| **TC_UC1.29_04** | Tìm kiếm theo Email | EP (V4) | Như TC_UC1.29_01, với từ khóa là email. | Từ khóa: `dung.pt@tlu.edu.vn` | Hiển thị hồ sơ CB2025104 Phạm Thị Dung, dù cột Email không có trên danh sách. |
| **TC_UC1.29_05** | Tìm theo SĐT, kết quả cập nhật khi gõ | EP (V5) | 1. Chọn menu "Quản lý Hồ sơ".<br>2. Gõ dần từng ký tự SĐT, không nhấn Enter.<br>3. Quan sát danh sách sau mỗi ký tự. | Gõ dần: `0`, `09`, `091`, `0912` | Danh sách tự cập nhật sau mỗi ký tự (real-time); sau `0912` chỉ còn hồ sơ CB2025101. |
| **TC_UC1.29_06** | Xóa trắng ô tìm kiếm | EP (V6) | Tiền đề: ô tìm kiếm đang có `Nguyễn Văn An`.<br>1. Xóa hết nội dung ô tìm kiếm.<br>2. Quan sát danh sách. | Từ khóa: *(rỗng)* | Hiển thị toàn bộ 9 hồ sơ, kể cả hồ sơ "Đã thôi việc" CB2025105. |
| **TC_UC1.29_07** | Từ khóa không khớp hồ sơ nào | EP (N1) | Như TC_UC1.29_01, với từ khóa không tồn tại. | Từ khóa: `Trịnh Xuân Quang` | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." |


**1.30. Use Case: Lọc danh sách hồ sơ nhân sự**

  ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tên use case                                Lọc danh sách hồ sơ nhân sự
  ------------------------------------------- --------------------------------------------------------------------------------------------------------------------------------------------------------
  Tác nhân chính                              Phòng TCCB, Phòng TCKT

  Mục đích (mô tả)                            Cho phép Phòng TCCB, Phòng TCKT lọc danh sách hồ sơ nhân sự dựa trên nhiều tiêu chí nhằm thu hẹp phạm vi dữ liệu phục vụ công tác quản lý.

  Mức độ ưu tiên (Priority)                   Bắt buộc

  Điều kiện kích hoạt (Trigger)               Phòng TCCB hoặc Phòng TCKT chọn tiêu chí lọc trongmenu "Quản lý hồ sơ nhân sự"

  Điều kiện tiên quyết (Precondition)         Phòng TCCB hoặc Phòng TCKT đã đăng nhập hệ thống.

  Điều kiện thành công (Post-condition)       Danh sách hồ sơ nhân sự hoặc trạng thái không có kết quả được hiển thị đúng theo các tiêu chí lọc đã chọn.

  Điều kiện thất bại                          Hệ thống không xử lý được yêu cầu lọc do lỗi hệ thống.

  Luồng sự kiện chính (Basic Flow)            1\. Tại màn hình danh sách, Phòng TCCB hoặc Phòng TCKT nhấn "Bộ lọc nâng cao".\
                                              2. Hệ thống hiển thị panel lọc với nhiều tiêu chí:\
                                              • **Đơn vị công tác:** Chọn Khoa, Phòng, Ban, Bộ môn\
                                              • **Chức danh khoa học:** GS, PGS, Không có\
                                              • **Chức vụ đơn vị:** Trưởng khoa, Phó khoa, Không chức vụ\
                                              • **Trạng thái làm việc:** Đang chờ xét, Đang công tác, Đã thôi việc\
                                              • **Trạng thái hợp đồng:** Chưa hợp đồng, Còn hiệu lực, Hết hiệu lực, Chờ gia hạn.\
                                              • **Giới tính:** Nam, Nữ\
                                              3. Phòng TCCB hoặc Phòng TCKT chọn các tiêu chí lọc.\
                                              4. Nhấn "Áp dụng bộ lọc".\
                                              5. Hệ thống hiển thị kết quả lọc đa tiêu chí; nếu không có hồ sơ nào thỏa mãn, hệ thống hiển thị thông báo: "Không có hồ sơ phù hợp với tiêu chí lọc."

  Luồng sự kiện thay thế (Alternative Flow)   Không có

  Luồng sự kiện ngoại lệ (Exception Flow)     Không có
  ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.30: LỌC DANH SÁCH HỒ SƠ NHÂN SỰ

*Phụ trách: Ngô Quang Tùng (2351170631)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP)*

**a) Phân vùng tương đương các tiêu chí lọc**

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Đơn vị công tác | V1: Không chọn; V2: Khoa; V3: Bộ môn; V4: Ban chưa có nhân sự | – |
| Chức danh khoa học | V5: GS; V6: PGS; V7: Không có | – |
| Chức vụ đơn vị | V8: Trưởng khoa; V9: Phó khoa; V10: Không chức vụ | – |
| Trạng thái làm việc / hợp đồng | V11: Một giá trị trạng thái làm việc; V12: Một giá trị trạng thái hợp đồng | – |
| Giới tính | V13: Nam; V14: Nữ | – |
| Kết quả tổ hợp (AND) | V15: Có ít nhất 1 hồ sơ thỏa mãn | N1: Không hồ sơ nào thỏa mãn ("Không có hồ sơ phù hợp với tiêu chí lọc.") |

*EP mạnh* (tính cả lựa chọn "không chọn") = 5 × 4 × 4 × 4 × 5 × 3 = 4800 ca, không liệt kê vì các tiêu chí chọn từ danh sách cố định và kết quả chỉ phụ thuộc phép AND.

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB (trừ khi ghi khác); CSDL có 9 hồ sơ CB2025101 → CB2025109 (6 Nam, 3 Nữ); "Ban Thanh tra" đang hoạt động, chưa có nhân sự.

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.30_01** | Áp dụng bộ lọc khi không chọn tiêu chí nào | EP (V1) | 1. Tại màn hình danh sách, nhấn "Bộ lọc nâng cao".<br>2. Không chọn tiêu chí nào.<br>3. Nhấn "Áp dụng bộ lọc". | Tất cả tiêu chí: *(không chọn)* | Panel hiển thị đủ 6 tiêu chí; danh sách hiển thị đủ 9 hồ sơ. |
| **TC_UC1.30_02** | Lọc theo Đơn vị công tác | EP (V2, V3) | 1. Mở "Bộ lọc nâng cao".<br>2. Chọn Đơn vị công tác, nhấn "Áp dụng bộ lọc".<br>3. Lặp lại với đơn vị khác. | Lần 1: `Khoa CNTT`<br>Lần 2: `Bộ môn Tin học` | Lần 1: CB2025101, CB2025102. Lần 2: CB2025107, CB2025108. |
| **TC_UC1.30_03** | Lọc theo Chức danh khoa học | EP (V5, V6) | Như TC_UC1.30_02, với tiêu chí Chức danh khoa học. | Lần 1: `GS`<br>Lần 2: `PGS` | Lần 1: CB2025103. Lần 2: CB2025101, CB2025107. |
| **TC_UC1.30_04** | Lọc theo Trạng thái làm việc, Trạng thái hợp đồng | EP (V11, V12) | Như TC_UC1.30_02; lần 1 chỉ chọn Trạng thái làm việc, lần 2 chỉ chọn Trạng thái hợp đồng. | Lần 1: Làm việc `Đã thôi việc`<br>Lần 2: Hợp đồng `Chờ gia hạn` | Lần 1: CB2025105. Lần 2: CB2025102. |
| **TC_UC1.30_05** | Phòng TCKT lọc theo Chức vụ và Giới tính | EP (V9, V14) | Tiền đề: đăng nhập vai trò Phòng TCKT.<br>Như TC_UC1.30_02; lần 1 chọn Chức vụ, lần 2 chọn Giới tính. | Lần 1: Chức vụ `Phó khoa`<br>Lần 2: Giới tính `Nữ` | Lần 1: CB2025103. Lần 2: CB2025102, CB2025104, CB2025106. |
| **TC_UC1.30_06** | Lọc kết hợp 5 tiêu chí có kết quả | EP (V3, V7, V10, V12, V15) | 1. Mở "Bộ lọc nâng cao".<br>2. Chọn đồng thời các tiêu chí.<br>3. Nhấn "Áp dụng bộ lọc". | Đơn vị: `Bộ môn Tin học`<br>Chức danh: `Không có`<br>Chức vụ: `Không chức vụ`<br>Làm việc: `Đang công tác`<br>Hợp đồng: `Hết hiệu lực` | Chỉ hiển thị CB2025108 Bùi Quốc Long; CB2025107 (PGS, HĐ "Còn hiệu lực") không xuất hiện. |
| **TC_UC1.30_07** | Lọc kết hợp không có hồ sơ thỏa mãn | EP (V4, V8, V13, N1) | Như TC_UC1.30_06, với tổ hợp tiêu chí khác. | Lần 1: `Khoa CNTT`, `GS`, `Trưởng khoa`, `Đang chờ xét`, `Chưa hợp đồng`, `Nam`<br>Lần 2: `Ban Thanh tra`, `Nam` | Cả hai lần danh sách rỗng, hiển thị "Không có hồ sơ phù hợp với tiêu chí lọc." |


**1.31. Use Case: Thêm mới Hồ sơ nhân sự**

+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Thêm mới Hồ sơ nhân sự                                                                                                                                                                                                                                                                     |
+===========================================+============================================================================================================================================================================================================================================================================================+
| Tác nhân chính                            | Phòng TCCB                                                                                                                                                                                                                                                                                 |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Cho phép Phòng TCCB tạo mới và lưu trữ đầy đủ thông tin hồ sơ nhân sự trên hệ thống.                                                                                                                                                                                                       |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                                                                                                                                                   |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Phòng TCCB chọn chức năng thêm trong menu "Quản lý hồ sơ nhân sự"                                                                                                                                                                                                                          |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Phòng TCCB đã đăng nhập hệ thống.                                                                                                                                                                                                                                                          |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Hồ sơ nhân sự được tạo mới với Mã cán bộ tự động sinh, Trạng thái hợp đồng = "Chưa hợp đồng", Trạng thái làm việc = "Đang chờ xét".                                                                                                                                                        |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Hệ thống không thể tạo mới hồ sơ do lỗi hệ thống hoặc dữ liệu không hợp lệ.                                                                                                                                                                                                                |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Tại màn hình danh sách, Phòng TCCB nhấn "Thêm mới". (nếu chọn "Thêm mới từ Excel"→A1)\                                                                                                                                                                                                 |
|                                           | 2. Hệ thống hiển thị form nhập liệu chia thành các tabs/bước.\                                                                                                                                                                                                                             |
|                                           | 3. Phòng TCCB nhập các trường thông tin:\                                                                                                                                                                                                                                                  |
|                                           | • **Thông tin chung bắt buộc**: Họ tên, Ngày sinh, Giới tính, CCCD, Quê quán, Địa chỉ, Mã số thuế (Không bắt buộc), Số Bảo hiểm xã hội (Không bắt buộc), Số bảo hiểm y tế (Không bắt buộc), Email, SĐT liên hệ.\                                                                           |
|                                           | • **\[MỞ RỘNG - Nếu là người nước ngoài\],** Cán bộ TCCB tick chọn "Người nước ngoài", hệ thống hiển thị thêm các trường bắt buộc: Số Visa, Ngày hết hạn Visa, Số Hộ chiếu, Ngày hết hạn Hộ chiếu, Số giấy phép lao động, Ngày hết hạn giấy phép lao động, Upload PDF giấy phép lao động.\ |
|                                           | • **Thông tin gia đình (bắt buộc)**: Cha/Mẹ, Vợ/chồng, con, người phụ thuộc, thông tin chi tiết về gia đình.\                                                                                                                                                                              |
|                                           | • **Thông tin ngân hàng (bắt buộc)**: Tên Ngân hàng, Số tài khoản.\                                                                                                                                                                                                                        |
|                                           | • **Quá trình công tác** trước khi về trường: Nơi công tác, thời gian công tác **(bắt buộc)**.\                                                                                                                                                                                            |
|                                           | • **Thông tin Đảng/Đoàn (bắt buộc):** Ngày vào Đoàn/Đảng, Thông tin chi tiết.\                                                                                                                                                                                                             |
|                                           | • **Upload ảnh chân dung (bắt buộc).**\                                                                                                                                                                                                                                                    |
|                                           | • **Trình độ học vấn (bắt buộc):** Trình độ văn hóa, Trình độ đào tạo, Chức danh nghề nghiệp, Chức danh khoa học.\                                                                                                                                                                         |
|                                           | • **Thông tin các bằng cấp (bắt buộc)**: Tên bằng, Trường, Ngành, Năm tốt nghiệp, Xếp loại, Bản pdf.\                                                                                                                                                                                      |
|                                           | • **Thông tin các chứng chỉ (bắt buộc):** Tên chứng chỉ, Nơi cấp, Ngày cấp, Ngày hết hạn, Bản pdf.\                                                                                                                                                                                        |
|                                           | • **Lương & Phụ cấp (bắt buộc):** Hệ số lương (đã được cấu hình), Phụ cấp (đã được cấu hình).\                                                                                                                                                                                             |
|                                           | 4. Hệ thống kiểm tra tính đầy đủ, hợp lệ và tính logic của các thông tin bắt buộc. (nếu không hợp lệ → E1)\                                                                                                                                                                                |
|                                           | 5. Phòng TCCB nhấn "Lưu".\                                                                                                                                                                                                                                                                 |
|                                           | 6. Hệ thống tự động sinh Mã cán bộ theo mẫu mã đang được cấu hình áp dụng tại thời điểm tạo hồ sơ và gán Trạng thái hợp đồng mặc định là "Chưa hợp đồng", Trạng thái làm việc là "Đang chờ xét".\                                                                                          |
|                                           | 7. Hệ thống lưu hồ sơ, lịch sử tạo hồ sơ và thông báo thành công.                                                                                                                                                                                                                          |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | **A1: Tạo mới hồ sơ nhân sự từ file Excel**\                                                                                                                                                                                                                                               |
|                                           | 1. Tại bước 1 của Luồng sự kiện chính, Phòng TCCB chọn chức năng **"Thêm mới từ Excel"**.\                                                                                                                                                                                                 |
|                                           | 2. Hệ thống hiển thị màn hình tải lên file Excel và cung cấp **file mẫu** theo định dạng quy định.\                                                                                                                                                                                        |
|                                           | 3. Phòng TCCB tải lên file Excel chứa danh sách hồ sơ nhân sự.\                                                                                                                                                                                                                            |
|                                           | 4. Hệ thống kiểm tra: Định dạng file, Cấu trúc cột dữ liệu, Các trường thông tin bắt buộc, và tính hợp lệ logic của dữ liệu từng dòng.\                                                                                                                                                    |
|                                           | 5. Nếu dữ liệu hợp lệ, tiếp tục bước 5 của luồng chính.                                                                                                                                                                                                                                    |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Dữ liệu không hợp lệ hoặc thiếu thông tin bắt buộc**\                                                                                                                                                                                                                                |
|                                           | 1. Tại bước 4 của luồng chính hoặc bước 4 của A1, hệ thống phát hiện thiếu thông tin bắt buộc, định dạng dữ liệu sai hoặc các trường thời gian không hợp lệ.\                                                                                                                              |
|                                           | 2. Hệ thống hiển thị cảnh báo và không cho phép tiếp tục lưu hồ sơ; nếu đang ở luồng chính, hệ thống đánh dấu các tab còn thiếu hoặc sai dữ liệu; nếu đang ở A1, hệ thống thông báo các dòng hoặc cột dữ liệu Excel không hợp lệ.\                                                         |
|                                           | 3. Nếu đang ở luồng chính, quay lại bước 3. Nếu đang ở A1, quay lại bước 3 của A1.                                                                                                                                                                                                         |
|                                           |                                                                                                                                                                                                                                                                                            |
|                                           | **E2: Hủy thao tác**\                                                                                                                                                                                                                                                                      |
|                                           | 1. Tại bước 3 của luồng chính hoặc bước 3 của A1, Phòng TCCB chọn "Hủy". 2.Quay lại màn hình danh sách nhân sự.                                                                                                                                                                            |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.31: THÊM MỚI HỒ SƠ NHÂN SỰ

*Phụ trách: Ngô Quang Tùng (2351170631)*  
*Kỹ thuật áp dụng: Bảng quyết định, Phân vùng tương đương (EP)*

**a) Bảng quyết định (luồng chính, người nước ngoài)**

- **C1:** Có chọn "Người nước ngoài". **C2:** Các trường bắt buộc chung (mọi tab, kể cả ảnh chân dung) đầy đủ, hợp lệ. **C3:** Các trường mở rộng (Visa, Hộ chiếu, GPLĐ và PDF GPLĐ) đầy đủ, hợp lệ.
- **A1:** Cảnh báo, đánh dấu tab thiếu/sai, không cho lưu (E1). **A2:** Lưu hồ sơ, sinh Mã cán bộ, gán "Chưa hợp đồng", "Đang chờ xét", ghi lịch sử, thông báo thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | – | F | T | T |
| C2 | F | T | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A1 | A2 |
| Ca kiểm thử | TC_04, TC_05 | TC_01 | TC_03 | TC_02 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → tổng 8 = 2³.

*Phân vùng tương đương cho luồng nhập từ Excel (A1):*

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Định dạng, cấu trúc file | V1: .xlsx, đủ và đúng tên cột như file mẫu | N1: File khác .xlsx (.csv, .docx) hoặc thiếu/sai tên cột |
| Dữ liệu từng dòng | V2: Đủ trường bắt buộc, hợp lệ logic | N2: Thiếu trường bắt buộc hoặc sai logic ở ít nhất 1 dòng |

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; mẫu mã đang áp dụng `CB` + năm + 3 chữ số, mã lớn nhất năm 2026 là CB2026014; chưa có hồ sơ CCCD `001085012399`.

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.31_01** | Thêm mới hồ sơ với đầy đủ thông tin hợp lệ | Bảng QĐ (R2) | 1. Tại màn hình danh sách, nhấn "Thêm mới".<br>2. Nhập đủ các tab, không chọn "Người nước ngoài".<br>3. Nhấn "Lưu". | Họ tên: `Lê Hoàng Long`<br>Ngày sinh: `15/05/1985`<br>CCCD: `001085012399`<br>Email: `long.lh@tlu.edu.vn`<br>SĐT: `0987650001`<br>Ảnh: `chan_dung.jpg`<br>Bằng: `bang_ths.pdf` | Báo thành công; sinh mã `CB2026015`; Trạng thái hợp đồng "Chưa hợp đồng", Trạng thái làm việc "Đang chờ xét"; lịch sử ghi nhận việc tạo hồ sơ. |
| **TC_UC1.31_02** | Thêm mới nhân sự người nước ngoài hợp lệ | Bảng QĐ (R4) | 1. Như TC_UC1.31_01, bước 1–2.<br>2. Chọn "Người nước ngoài", nhập đủ trường mở rộng, tải PDF GPLĐ.<br>3. Nhấn "Lưu". | Họ tên: `Anna Müller`, CCCD: `276090012301`<br>Visa: `VN2026777`, hết hạn `30/06/2028`<br>Hộ chiếu: `C7654321`, hết hạn `30/06/2028`<br>GPLĐ: `LD-2026-101`, hết hạn `30/06/2028`<br>File: `gpld_anna.pdf` | Sau khi chọn, hiển thị thêm 7 trường bắt buộc mở rộng; lưu thành công, hồ sơ "Đang chờ xét", "Chưa hợp đồng". |
| **TC_UC1.31_03** | Người nước ngoài thiếu trường mở rộng | Bảng QĐ (R3) | Như TC_UC1.31_02, nhưng để trống Số Visa và không tải PDF GPLĐ. | Số Visa: *(trống)*<br>PDF GPLĐ: *(không tải)* | Cảnh báo, đánh dấu tab chứa thông tin người nước ngoài, không lưu (E1). |
| **TC_UC1.31_04** | Thiếu thông tin bắt buộc chung | Bảng QĐ (R1), EP | Như TC_UC1.31_01, lần lượt để trống từng trường dưới đây rồi nhấn "Lưu". | Lần 1: Họ tên *(trống)*<br>Lần 2: Số tài khoản ngân hàng *(trống)* và không tải ảnh chân dung | Mỗi lần: cảnh báo, đánh dấu đúng tab còn thiếu, không lưu, quay lại bước nhập (E1). |
| **TC_UC1.31_05** | Dữ liệu sai định dạng hoặc thời gian mâu thuẫn | Bảng QĐ (R1), EP | Như TC_UC1.31_01, thay giá trị dưới đây rồi nhấn "Lưu". | Lần 1: CCCD `00108501239` (11 số), Email `long.lh@`<br>Lần 2: Công tác từ `01/09/2026` đến `01/07/2008` | Mỗi lần: cảnh báo trường sai, đánh dấu tab chứa trường sai, không lưu (E1). |
| **TC_UC1.31_06** | Nhập từ Excel theo file mẫu hợp lệ | EP (V1, V2) | 1. Chọn "Thêm mới từ Excel".<br>2. Tải file mẫu, điền 3 dòng hợp lệ.<br>3. Tải lên file, nhấn "Lưu". | File: `ds_3_nhansu.xlsx` (CCCD `001086012301` → `001086012303`) | Màn hình có liên kết tải file mẫu; tạo 3 hồ sơ mã CB2026015 → CB2026017, đều "Chưa hợp đồng", "Đang chờ xét"; báo thành công. |
| **TC_UC1.31_07** | Nhập từ Excel với file hoặc dữ liệu không hợp lệ | EP (N1, N2) | 1. Chọn "Thêm mới từ Excel".<br>2. Lần lượt tải lên từng file dưới đây. | Lần 1: `ds_nhansu.csv`<br>Lần 2: `ds_5_thieu.xlsx` (dòng 3 trống Email, dòng 5 Ngày sinh `31/02/1990`) | Lần 1: báo định dạng file không hợp lệ. Lần 2: báo lỗi dòng 3, dòng 5. Không tạo hồ sơ nào, quay lại bước 3 của A1 (E1). |
| **TC_UC1.31_08** | Hủy khi đang nhập biểu mẫu | Luồng E2 | Tiền đề: đang ở form "Thêm mới", đã nhập Họ tên `Lê Hoàng Long`.<br>1. Nhấn "Hủy". | — | Quay lại màn hình danh sách nhân sự; không có hồ sơ "Lê Hoàng Long" được tạo (E2). |


**1.32. Use Case: Chỉnh sửa trong chi tiết hồ sơ nhân sự**

+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Chỉnh sửa trong chi tiết hồ sơ nhân sự                                                                                                                                                                                                                                                     |
+===========================================+============================================================================================================================================================================================================================================================================================+
| Tác nhân chính                            | Phòng TCCB                                                                                                                                                                                                                                                                                 |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Cho phép Phòng TCCB sửa và lưu lại các thông tin hồ sơ nhân sự được cập nhật trực tiếp trong màn hình chi tiết hồ sơ, đồng thời truy cập các tác vụ cập nhật liên quan về hợp đồng và đánh giá khen thưởng/kỷ luật khi cần.                                                                |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                                                                                                                                                   |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Phòng TCCB chọn chức năng sửa trong một nhân sự trong menu "Quản lý hồ sơ nhân sự"                                                                                                                                                                                                         |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Phòng TCCB đã đăng nhập hệ thống. Hồ sơ nhân sự đã tồn tại trong hệ thống.                                                                                                                                                                                                                 |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Hồ sơ nhân sự được cập nhật. Lịch sử thay đổi được ghi lại.                                                                                                                                                                                                                                |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Hồ sơ nhân sự không được cập nhật và thay đổi                                                                                                                                                                                                                                              |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Tại màn hình danh sách, Phòng TCCB nhấn "Sửa" một nhân sự tại danh sách. (nếu nhân sự đã thôi việc→E3)\                                                                                                                                                                                |
|                                           | 2. Hệ thống hiển thị form nhập liệu chia thành các tabs/bước.\                                                                                                                                                                                                                             |
|                                           | 3. Phòng TCCB có thể sửa các trường thông tin:\                                                                                                                                                                                                                                            |
|                                           | • **Thông tin chung bắt buộc**: Mã cán bộ (không thể sửa), Họ tên, Ngày sinh, Giới tính, CCCD, Quê quán, Địa chỉ, Mã số thuế (Không bắt buộc), Số Bảo hiểm xã hội (Không bắt buộc), Số bảo hiểm y tế (Không bắt buộc), Email, SĐT liên hệ.\                                                |
|                                           | • **\[MỞ RỘNG - Nếu là người nước ngoài\],** Cán bộ TCCB tick chọn "Người nước ngoài", hệ thống hiển thị thêm các trường bắt buộc: Số Visa, Ngày hết hạn Visa, Số Hộ chiếu, Ngày hết hạn Hộ chiếu, Số giấy phép lao động, Ngày hết hạn giấy phép lao động, Upload PDF giấy phép lao động.\ |
|                                           | • **Thông tin gia đình (bắt buộc)**: Cha/Mẹ, Vợ/chồng, con, người phụ thuộc, thông tin chi tiết về gia đình.\                                                                                                                                                                              |
|                                           | • **Thông tin ngân hàng (bắt buộc)**: Tên Ngân hàng, Số tài khoản.\                                                                                                                                                                                                                        |
|                                           | • **Quá trình công tác** trước khi về trường: Nơi công tác, thời gian công tác **(bắt buộc)**.\                                                                                                                                                                                            |
|                                           | • **Thông tin Đảng/Đoàn (bắt buộc):** Ngày vào Đoàn/Đảng, Thông tin chi tiết.\                                                                                                                                                                                                             |
|                                           | • **Upload ảnh chân dung (bắt buộc).**\                                                                                                                                                                                                                                                    |
|                                           | • **Trình độ học vấn (bắt buộc):** Trình độ văn hóa, Trình độ đào tạo, Chức danh nghề nghiệp, Chức danh khoa học.\                                                                                                                                                                         |
|                                           | • **Thông tin các bằng cấp (bắt buộc)**: Tên bằng, Trường, Ngành, Năm tốt nghiệp, Xếp loại, Bản pdf.\                                                                                                                                                                                      |
|                                           | • **Thông tin các chứng chỉ (bắt buộc):** Tên chứng chỉ, Nơi cấp, Ngày cấp, Ngày hết hạn, Bản pdf.\                                                                                                                                                                                        |
|                                           | • **Lương & Phụ cấp (bắt buộc):** Hệ số lương (đã được cấu hình), Phụ cấp (đã được cấu hình).\                                                                                                                                                                                             |
|                                           | • **Thông tin hợp đồng:** Hệ thống hiển thị danh sách hợp đồng hiện có và cho phép Phòng TCCB truy cập các chức năng liên quan theo UC 4.25--4.28.\                                                                                                                                        |
|                                           | • **Thông tin đánh giá khen thưởng/kỷ luật:** Hệ thống hiển thị thông tin liên quan cho Phòng TCCB và cho phép truy cập các chức năng tương ứng theo UC 4.40--4.42 trong bộ UCS tổng hợp.\                                                                                                 |
|                                           | 4. Hệ thống kiểm tra tính đầy đủ, hợp lệ và tính logic của các thông tin được cập nhật trực tiếp trong hồ sơ. (nếu không hợp lệ → E1)\                                                                                                                                                     |
|                                           | 5. Phòng TCCB nhấn "Lưu".\                                                                                                                                                                                                                                                                 |
|                                           | 6. Hệ thống lưu và thông báo cập nhật thành công.                                                                                                                                                                                                                                          |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | **A1: Chuyển sang cập nhật thông tin hợp đồng**\                                                                                                                                                                                                                                           |
|                                           | 1. Tại bước 3, nếu Phòng TCCB chọn thao tác liên quan đến hợp đồng của nhân sự.\                                                                                                                                                                                                           |
|                                           | 2. Hệ thống mở chức năng tương ứng theo UC 4.25--4.28.\                                                                                                                                                                                                                                    |
|                                           | 3. Use case kết thúc.                                                                                                                                                                                                                                                                      |
|                                           |                                                                                                                                                                                                                                                                                            |
|                                           | **A2: Chuyển sang quản lý thông tin đánh giá khen thưởng/kỷ luật**\                                                                                                                                                                                                                        |
|                                           | 1. Tại bước 3, nếu Phòng TCCB chọn thao tác liên quan đến đánh giá khen thưởng/kỷ luật.\                                                                                                                                                                                                   |
|                                           | 2. Hệ thống mở chức năng tương ứng theo UC 4.40--4.42 trong bộ UCS tổng hợp.\                                                                                                                                                                                                              |
|                                           | 3. Use case kết thúc.                                                                                                                                                                                                                                                                      |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Dữ liệu không hợp lệ hoặc thiếu thông tin bắt buộc**\                                                                                                                                                                                                                                |
|                                           | 1. Tại bước 4, hệ thống phát hiện thiếu thông tin bắt buộc, định dạng dữ liệu sai hoặc các trường thời gian không hợp lệ.\                                                                                                                                                                 |
|                                           | 2. Hệ thống hiển thị cảnh báo, đánh dấu các tab còn thiếu hoặc sai dữ liệu và không cho phép lưu hồ sơ. Quay lại bước 3.                                                                                                                                                                   |
|                                           |                                                                                                                                                                                                                                                                                            |
|                                           | **E2: Hủy thao tác**\                                                                                                                                                                                                                                                                      |
|                                           | 1. Tại bước 3, Phòng TCCB chọn "Hủy".\                                                                                                                                                                                                                                                     |
|                                           | 2. Quay lại màn hình danh sách nhân sự.                                                                                                                                                                                                                                                    |
|                                           |                                                                                                                                                                                                                                                                                            |
|                                           | **E3: Hồ sơ ở trạng thái "Đã thôi việc"**\                                                                                                                                                                                                                                                 |
|                                           | 1. Tại bước 1, hệ thống phát hiện hồ sơ nhân sự đang ở trạng thái làm việc "Đã thôi việc".\                                                                                                                                                                                                |
|                                           | 2. Hệ thống hiển thị thông báo: "Không thể chỉnh sửa hồ sơ nhân sự đã thôi việc." và vô hiệu hóa nút "Sửa". Use case kết thúc.                                                                                                                                                             |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.32: CHỈNH SỬA TRONG CHI TIẾT HỒ SƠ NHÂN SỰ

*Phụ trách: Ngô Quang Tùng (2351170631)*  
*Kỹ thuật áp dụng: Bảng quyết định, Phân vùng tương đương (EP)*

**a) Bảng quyết định**

- **C1:** Trạng thái làm việc khác "Đã thôi việc". **C2:** Phòng TCCB nhấn "Lưu" (không chọn "Hủy"). **C3:** Dữ liệu sau khi sửa đầy đủ, hợp lệ, đúng logic.
- **A1:** Báo "Không thể chỉnh sửa hồ sơ nhân sự đã thôi việc.", vô hiệu hóa nút "Sửa" (E3). **A2:** Quay lại danh sách, hồ sơ không đổi (E2). **A3:** Cảnh báo, đánh dấu tab thiếu/sai, không cho lưu (E1). **A4:** Lưu, báo cập nhật thành công, ghi lịch sử thay đổi.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Ca kiểm thử | TC_06 | TC_05 | TC_03, TC_04 | TC_01, TC_02 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → tổng 8 = 2³.

*Phân vùng tương đương:*

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Trạng thái làm việc | V1: "Đang chờ xét"; V2: "Đang công tác" | N1: "Đã thôi việc" |
| Dữ liệu sau khi sửa | V3: Đầy đủ, hợp lệ (CCCD giữ nguyên hoặc CCCD mới 12 số) | N2: Thiếu trường bắt buộc / sai định dạng; N3: Chọn "Người nước ngoài" nhưng thiếu trường mở rộng |
| Thao tác chuyển tiếp tại bước 3 | V4: Thao tác hợp đồng (A1); V5: Thao tác khen thưởng/kỷ luật (A2) | – |

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; có CB2025102 Trần Thị Bình "Đang công tác" (SĐT 0987654321), CB2025104 Phạm Thị Dung "Đang chờ xét", CB2025105 Hoàng Văn Em "Đã thôi việc".

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.32_01** | Sửa thông tin liên hệ của nhân sự đang công tác | Bảng QĐ (R4), EP (V2, V3) | 1. Tại danh sách, nhấn "Sửa" tại CB2025102.<br>2. Sửa SĐT, Địa chỉ.<br>3. Nhấn "Lưu".<br>4. Mở lại hồ sơ, xem lịch sử. | SĐT: `0977112233`<br>Địa chỉ: `175 Tây Sơn, Đống Đa, Hà Nội` | Form chia tab có sẵn dữ liệu cũ, trường Mã cán bộ chỉ đọc. Báo cập nhật thành công; hồ sơ có SĐT, Địa chỉ mới; lịch sử thay đổi được ghi lại. |
| **TC_UC1.32_02** | Sửa hồ sơ "Đang chờ xét", giữ nguyên CCCD | Bảng QĐ (R4), EP (V1, V3) | Như TC_UC1.32_01, với CB2025104, chỉ sửa Quê quán. | Quê quán: `Thái Bình`<br>CCCD: `036195045678` (không đổi) | Lưu thành công, không báo trùng CCCD; trạng thái vẫn "Đang chờ xét". |
| **TC_UC1.32_03** | Xóa trường bắt buộc hoặc nhập sai định dạng | Bảng QĐ (R3), EP (N2) | Như TC_UC1.32_01, lần lượt thay các giá trị dưới đây rồi nhấn "Lưu". | Lần 1: Họ tên *(trống)*, Email `binh.tt@`<br>Lần 2: CCCD `00119202345` (11 số) | Mỗi lần: cảnh báo, đánh dấu tab "Thông tin chung" và trường sai, không lưu, quay lại bước 3 (E1); dữ liệu cũ giữ nguyên. |
| **TC_UC1.32_04** | Chọn "Người nước ngoài" nhưng thiếu trường mở rộng | Bảng QĐ (R3), EP (N3) | 1. Nhấn "Sửa" tại CB2025102.<br>2. Chọn "Người nước ngoài", chỉ nhập Số Visa.<br>3. Nhấn "Lưu". | Số Visa: `VN2026555`<br>Các trường mở rộng khác: *(trống)* | Hiển thị thêm 7 trường mở rộng bắt buộc; cảnh báo thiếu trường, không lưu (E1). |
| **TC_UC1.32_05** | Hủy chỉnh sửa | Bảng QĐ (R2) | 1. Nhấn "Sửa" tại CB2025102.<br>2. Sửa SĐT.<br>3. Nhấn "Hủy", mở lại hồ sơ. | SĐT: `0977112233` | Quay lại danh sách nhân sự (E2); SĐT vẫn `0987654321`, không có lịch sử thay đổi mới. |
| **TC_UC1.32_06** | Sửa hồ sơ nhân sự "Đã thôi việc" | Bảng QĐ (R1), EP (N1) | 1. Tại danh sách, nhấn "Sửa" tại CB2025105. | Nhân sự: `CB2025105` | Báo "Không thể chỉnh sửa hồ sơ nhân sự đã thôi việc.", nút "Sửa" bị vô hiệu hóa, không mở form (E3). |
| **TC_UC1.32_07** | Chuyển sang cập nhật thông tin hợp đồng | EP (V4) | Tiền đề: CB2025101 có 1 hợp đồng "Còn hiệu lực".<br>1. Nhấn "Sửa" tại CB2025101.<br>2. Tại "Thông tin hợp đồng", chọn một thao tác hợp đồng. | Thao tác: `Chấm dứt trước hạn` | Hiển thị danh sách hợp đồng hiện có; mở chức năng hợp đồng tương ứng cho CB2025101; use case kết thúc (A1). |
| **TC_UC1.32_08** | Chuyển sang quản lý khen thưởng/kỷ luật | EP (V5) | Như TC_UC1.32_07, chọn thao tác tại "Thông tin đánh giá khen thưởng/kỷ luật". | Thao tác: `Ghi nhận đánh giá` | Mở chức năng khen thưởng/kỷ luật tương ứng cho CB2025101; use case kết thúc (A2). |


**1.33. Use Case: Đánh dấu thôi việc nhân sự**

+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Đánh dấu thôi việc nhân sự                                                                                                                                                                                                                                                                             |
+===========================================+========================================================================================================================================================================================================================================================================================================+
| Tác nhân chính                            | Phòng TCCB                                                                                                                                                                                                                                                                                             |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Cho phép Phòng TCCB cập nhật trạng thái làm việc "Đã thôi việc" cho hồ sơ nhân sự khi đáp ứng các điều kiện nghiệp vụ.                                                                                                                                                                                 |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                                                                                                                                                               |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Phòng TCCB chọn chức năng đánh dấu thôi việc trong một nhân sự trong menu "Quản lý hồ sơ nhân sự"                                                                                                                                                                                                      |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Phòng TCCB đã đăng nhập hệ thống. Nhân sự cần đánh dấu thôi việc đã tồn tại trong hệ thống.                                                                                                                                                                                                            |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Trạng thái của nhân sự được cập nhật thành "Đã thôi việc" trong hồ sơ nhân sự thành công. Trạng thái hợp đồng được cập nhật thành "Hết hiệu lực" (nếu nhân sự có hợp đồng ở trạng thái "Còn hiệu lực" hoặc "Chờ gia hạn"). Nhân sự được gỡ khỏi đơn vị công tác. Tài khoản liên kết được tự động khóa. |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Trạng thái làm việc "Đã thôi việc" không được cập nhật                                                                                                                                                                                                                                                 |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Tại màn hình danh sách, Phòng TCCB chọn chức năng "Đánh dấu thôi việc" một nhân sự. (nếu đã thôi việc→E1)\                                                                                                                                                                                         |
|                                           | 2. Hệ thống yêu cầu xác nhận, nhập ngày thôi việc, lý do thôi việc và kiểm tra các điều kiện nghiệp vụ liên quan. (nếu có HĐ còn hiệu lực → A1; nếu chưa bãi nhiệm chức vụ → E2)\                                                                                                                      |
|                                           | 3. Phòng TCCB xác nhận.\                                                                                                                                                                                                                                                                               |
|                                           | 4. Hệ thống cập nhật trạng thái làm việc thành "Đã thôi việc", trạng thái hợp đồng thành "Hết hiệu lực" (nếu có hợp đồng đang hiệu lực hoặc chờ gia hạn), nhân sự được cập nhật rời khỏi đơn vị công tác.\                                                                                             |
|                                           | 5. Hệ thống tự động khóa tài khoản liên kết của nhân sự (cập nhật trạng thái tài khoản thành 'Bị khóa').                                                                                                                                                                                               |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | **A1: Thôi việc khi hợp đồng còn hiệu lực (thanh lý trước hạn)**\                                                                                                                                                                                                                                      |
|                                           | 1. Tại bước 2, hệ thống phát hiện nhân sự có hợp đồng ở trạng thái "Còn hiệu lực".\                                                                                                                                                                                                                    |
|                                           | 2. Hệ thống hiển thị cảnh báo: "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."\                                                                                                                                                                              |
|                                           | 3. Hệ thống yêu cầu nhập thêm lý do thanh lý hợp đồng trước hạn cùng với ngày và lý do thôi việc.\                                                                                                                                                                                                     |
|                                           | 4. Phòng TCCB xác nhận.\                                                                                                                                                                                                                                                                               |
|                                           | 5. Tiếp tục bước 4 của Basic Flow.                                                                                                                                                                                                                                                                     |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Nhân sự đã ở trạng thái "Đã thôi việc"**\                                                                                                                                                                                                                                                        |
|                                           | 1. Tại bước 1, hệ thống phát hiện nhân sự đã có trạng thái làm việc "Đã thôi việc".\                                                                                                                                                                                                                   |
|                                           | 2. Hệ thống vô hiệu hóa nút "Đánh dấu thôi việc" hoặc hiển thị cảnh báo: "Nhân sự này đã được đánh dấu thôi việc trước đó." Use case kết thúc.                                                                                                                                                         |
|                                           |                                                                                                                                                                                                                                                                                                        |
|                                           | **E2: Nhân sự chưa bãi nhiệm chức vụ**\                                                                                                                                                                                                                                                                |
|                                           | 1. Tại bước 2, hệ thống phát hiện nhân sự đang giữ chức vụ quản lý (Trưởng khoa, Trưởng bộ môn...).\                                                                                                                                                                                                   |
|                                           | 2. Hệ thống chặn thao tác và thông báo: "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." Use case kết thúc.                                                                                                                                                                      |
|                                           |                                                                                                                                                                                                                                                                                                        |
|                                           | **E3: Hủy thao tác**\                                                                                                                                                                                                                                                                                  |
|                                           | 1. Tại bước 2, Phòng TCCB chọn "Hủy".\                                                                                                                                                                                                                                                                 |
|                                           | 2. Hệ thống quay lại màn hình danh sách nhân sự.                                                                                                                                                                                                                                                       |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.33: ĐÁNH DẤU THÔI VIỆC NHÂN SỰ

*Phụ trách: Ngô Quang Tùng (2351170631)*  
*Kỹ thuật áp dụng: Bảng quyết định, Phân vùng tương đương (EP)*

**a) Bảng quyết định**

- **C1:** Trạng thái làm việc khác "Đã thôi việc". **C2:** Nhân sự không giữ chức vụ quản lý. **C3:** Trạng thái hợp đồng: CL "Còn hiệu lực" / CG "Chờ gia hạn" / K khác. **C4:** Phòng TCCB xác nhận (không chọn "Hủy").
- **A1:** Vô hiệu hóa nút hoặc cảnh báo "Nhân sự này đã được đánh dấu thôi việc trước đó." (E1). **A2:** Chặn, báo "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." (E2). **A3:** Quay lại danh sách, không đổi dữ liệu (E3). **A4:** Cảnh báo thanh lý hợp đồng trước hạn, yêu cầu lý do thanh lý (A1). **A5:** Hợp đồng → "Hết hiệu lực". **A6:** "Đã thôi việc", gỡ khỏi đơn vị, khóa tài khoản liên kết.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T |
| C2 | – | F | T | T | T | T |
| C3 | – | – | – | CL | CG | K |
| C4 | – | – | F | T | T | T |
| Hành động | A1 | A2 | A3 | A4, A5, A6 | A5, A6 | A6 |
| Ca kiểm thử | TC_04 | TC_05 | TC_06 | TC_02, TC_08 | TC_03 | TC_01, TC_07 |

*Kiểm tra đầy đủ* (`–` ở C3 tính ×3): R1 = 12, R2 = 6, R3 = 3, R4 = R5 = R6 = 1 → tổng 24 = 2 × 2 × 3 × 2.

*Phân vùng tương đương cho dữ liệu nhập:*

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Ngày thôi việc | V1: Ngày tồn tại, đúng định dạng | N1: Để trống hoặc ngày không tồn tại |
| Lý do thôi việc | V2: Có nhập | N2: Để trống |
| Lý do thanh lý hợp đồng (chỉ ở A1) | V3: Có nhập | N3: Để trống |

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB; tài khoản liên kết của các nhân sự đang "Hoạt động" (trừ CB2025105); ngày hiện tại 25/09/2026.

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.33_01** | Thôi việc nhân sự có hợp đồng đã hết hiệu lực | Bảng QĐ (R6), EP (V1, V2) | Tiền đề: CB2025108 "Đang công tác" tại Bộ môn Tin học, không chức vụ, HĐ "Hết hiệu lực".<br>1. Chọn "Đánh dấu thôi việc" tại CB2025108.<br>2. Nhập ngày, lý do thôi việc.<br>3. Xác nhận. | Ngày thôi việc: `30/09/2026`<br>Lý do: `Chuyển công tác theo nguyện vọng` | Không hiện cảnh báo thanh lý. "Đã thôi việc", gỡ khỏi Bộ môn Tin học, HĐ vẫn "Hết hiệu lực", tài khoản liên kết "Bị khóa". |
| **TC_UC1.33_02** | Thôi việc khi hợp đồng còn hiệu lực | Bảng QĐ (R4) | Tiền đề: CB2025107 có HĐ "Còn hiệu lực" đến 31/12/2027.<br>1. Chọn "Đánh dấu thôi việc" tại CB2025107.<br>2. Nhập lý do thanh lý, ngày, lý do thôi việc.<br>3. Xác nhận. | Ngày thôi việc: `30/09/2026`<br>Lý do thôi việc: `Định cư nước ngoài`<br>Lý do thanh lý: `Thỏa thuận chấm dứt HĐ trước hạn` | Hiện cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." (A1). Sau xác nhận: HĐ "Hết hiệu lực", "Đã thôi việc", tài khoản "Bị khóa". |
| **TC_UC1.33_03** | Thôi việc khi hợp đồng "Chờ gia hạn" | Bảng QĐ (R5) | Tiền đề: CB2025102 có HĐ "Chờ gia hạn".<br>Như TC_UC1.33_01, với CB2025102. | Ngày thôi việc: `30/09/2026`<br>Lý do: `Không có nhu cầu ký tiếp` | Không hiện cảnh báo thanh lý; HĐ "Hết hiệu lực", "Đã thôi việc", gỡ khỏi Khoa CNTT, tài khoản "Bị khóa". |
| **TC_UC1.33_04** | Đánh dấu thôi việc nhân sự đã thôi việc | Bảng QĐ (R1) | 1. Tại danh sách, chọn "Đánh dấu thôi việc" tại CB2025105. | Nhân sự: `CB2025105` ("Đã thôi việc") | Nút bị vô hiệu hóa hoặc báo "Nhân sự này đã được đánh dấu thôi việc trước đó." (E1); dữ liệu không đổi. |
| **TC_UC1.33_05** | Nhân sự đang giữ chức vụ Trưởng khoa | Bảng QĐ (R2) | Tiền đề: CB2025101 là Trưởng khoa Khoa CNTT.<br>Như TC_UC1.33_01, với CB2025101. | Ngày thôi việc: `30/09/2026`<br>Lý do: `Nghỉ hưu` | Chặn, báo "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." (E2); vẫn "Đang công tác", tài khoản "Hoạt động". |
| **TC_UC1.33_06** | Hủy thao tác tại bước xác nhận | Bảng QĐ (R3) | 1. Chọn "Đánh dấu thôi việc" tại CB2025108, nhập ngày và lý do.<br>2. Chọn "Hủy".<br>3. Mở lại hồ sơ. | Ngày thôi việc: `30/09/2026`<br>Lý do: `Nghỉ việc` | Quay lại danh sách nhân sự (E3); trạng thái, đơn vị, hợp đồng, tài khoản không đổi. |
| **TC_UC1.33_07** | Ngày hoặc lý do thôi việc không hợp lệ | EP (N1, N2) | Như TC_UC1.33_01, lần lượt nhập dữ liệu dưới đây rồi xác nhận. | Lần 1: Ngày `31/09/2026`, Lý do `Nghỉ việc`<br>Lần 2: Ngày `30/09/2026`, Lý do *(trống)* | Mỗi lần: báo lỗi tại trường sai, không cập nhật trạng thái. |
| **TC_UC1.33_08** | Luồng A1 nhưng bỏ trống lý do thanh lý | Bảng QĐ (R4), EP (N3) | Như TC_UC1.33_02, để trống lý do thanh lý. | Lý do thanh lý: *(trống)* | Không cho xác nhận, báo thiếu lý do thanh lý; HĐ vẫn "Còn hiệu lực", vẫn "Đang công tác". |


**1.34. Use Case: Thôi việc nhân sự tự động**

  -----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tên use case                                Thôi việc nhân sự tự động
  ------------------------------------------- ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tác nhân chính                              System Timer

  Mục đích (mô tả)                            Hệ thống tự động chuyển trạng thái hợp đồng sang "Chờ gia hạn" khi sắp hết hạn, và tự động đánh dấu thôi việc nhân sự khi hợp đồng hết hạn mà không được gia hạn trong thời gian cho phép theo cấu hình loại hợp đồng.

  Mức độ ưu tiên (Priority)                   Bắt buộc

  Điều kiện kích hoạt (Trigger)               Hệ thống (System Timer) định kỳ kiểm tra trạng thái hợp đồng của nhân sự.

  Điều kiện tiên quyết (Precondition)         Hệ thống đang hoạt động bình thường. Tồn tại hợp đồng lao động ở trạng thái "Chưa có hiệu lực", "Còn hiệu lực" hoặc "Chờ gia hạn".

  Điều kiện thành công (Post-condition)       Hợp đồng ở trạng thái "Chưa có hiệu lực" được chuyển sang "Còn hiệu lực" khi đến ngày hiệu lực. Hợp đồng sắp hết hạn được chuyển sang trạng thái "Chờ gia hạn". Hoặc: Hợp đồng đã quá hạn gia hạn được chuyển sang "Hết hiệu lực", nhân sự được đánh dấu "Đã thôi việc", gỡ khỏi đơn vị công tác và tài khoản liên kết bị khóa.

  Điều kiện thất bại                          Hệ thống không thể cập nhật trạng thái do lỗi hệ thống.

  Luồng sự kiện chính (Basic Flow)            1\. Hệ thống (System Timer) định kỳ kiểm tra các hợp đồng đang ở trạng thái "Chưa có hiệu lực", "Còn hiệu lực" và "Chờ gia hạn". (nếu HĐ "Chờ gia hạn" quá hạn→A1)\
                                              2. Với các hợp đồng ở trạng thái "Chưa có hiệu lực": nếu Ngày hiệu lực ≤ Ngày hiện tại, hệ thống tự động chuyển trạng thái hợp đồng sang "Còn hiệu lực" và cập nhật trạng thái hợp đồng của nhân sự thành "Còn hiệu lực".\
                                              3. Với các hợp đồng ở trạng thái "Còn hiệu lực": nếu thời gian còn lại của hợp đồng ≤ thời gian chờ gia hạn được cấu hình của loại hợp đồng tương ứng (tham chiếu thuộc tính thoiGianChoGiaHan tại UC 4.20):\
                                              4. Hệ thống tự động cập nhật trạng thái hợp đồng từ "Còn hiệu lực" sang "Chờ gia hạn".\
                                              5. Hệ thống tự động cập nhật trạng thái hợp đồng của nhân sự thành "Chờ gia hạn".

  Luồng sự kiện thay thế (Alternative Flow)   **A1: Tự động thôi việc khi hết hạn gia hạn**\
                                              1. Tại bước 1, khi hệ thống kiểm tra hợp đồng ở trạng thái "Chờ gia hạn" đã quá thời gian gia hạn được cấu hình và không có gia hạn trong thời gian cho phép theo cấu hình loại hợp đồng, hệ thống tự động cập nhật trạng thái hợp đồng thành "Hết hiệu lực".\
                                              2. Hệ thống tự động cập nhật trạng thái làm việc cho nhân sự vừa bị cập nhật trạng thái hợp đồng "Hết hiệu lực" thành "Đã thôi việc".\
                                              3. Hệ thống tự động gỡ nhân sự khỏi đơn vị công tác hiện tại.\
                                              4. Hệ thống tự động cập nhật trạng thái tài khoản liên kết thành "Bị khóa".

  Luồng sự kiện ngoại lệ (Exception Flow)     Không có
  -----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.34: THÔI VIỆC NHÂN SỰ TỰ ĐỘNG

*Phụ trách: Ngô Quang Tùng (2351170631)*  
*Kỹ thuật áp dụng: Phân tích giá trị biên (BVA), Bảng quyết định*

**a) Phân tích giá trị biên và bảng quyết định**

*Giá trị biên* (D = ngày hệ thống 25/09/2026; loại "HĐ 12 tháng" có thoiGianChoGiaHan t = 30). r = Ngày hết hạn − D của HĐ "Còn hiệu lực", miền chuyển "Chờ gia hạn" là r ≤ 30 (bước 3–5); h = Ngày hiệu lực − D của HĐ "Chưa có hiệu lực", miền chuyển "Còn hiệu lực" là h ≤ 0 (bước 2), cả hai chỉ có biên trên.

| Giá trị | min- | min | min+ | nom | max- | max | max+ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| r (ngày) | – | – | – | – | 29 | 30 | 31 |
| h (ngày) | – | – | – | – | −1 | 0 | 1 |

*Bảng quyết định cho luồng A1:*

- **C1:** HĐ đang "Chờ gia hạn". **C2:** Đã quá thời gian gia hạn (Ngày hết hạn < D). **C3:** Nhân sự đã có HĐ gia hạn trong thời gian cho phép.
- **A1:** Không xử lý theo A1, nhân sự giữ nguyên. **A2:** HĐ → "Hết hiệu lực", nhân sự → "Đã thôi việc", gỡ khỏi đơn vị, tài khoản liên kết → "Bị khóa".

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | T | F |
| Hành động | A1 | A1 | A1 | A2 |
| Ca kiểm thử | TC_08 | TC_06 | TC_07 | TC_05 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → tổng 8 = 2³.

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Ngày hệ thống D = 25/09/2026; mỗi ca thiết lập hợp đồng cần kiểm tra rồi kích hoạt thủ công tác vụ định kỳ trên môi trường kiểm thử.

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.34_01** | HĐ "Chưa có hiệu lực" tại biên ngày hiệu lực | BVA (h: max, max+) | Tiền đề: CB2025104 có HĐ `HD-3401` "Chưa có hiệu lực".<br>1. Kích hoạt tác vụ định kỳ.<br>2. Xem `HD-3401` và hồ sơ CB2025104. | Lần 1: Ngày hiệu lực `25/09/2026` (h = 0)<br>Lần 2: Ngày hiệu lực `26/09/2026` (h = 1) | Lần 1: HĐ và trạng thái HĐ của nhân sự chuyển "Còn hiệu lực". Lần 2: giữ "Chưa có hiệu lực". |
| **TC_UC1.34_02** | HĐ "Chưa có hiệu lực" đã qua ngày hiệu lực 1 ngày | BVA (h: max-) | Như TC_UC1.34_01. | Ngày hiệu lực: `24/09/2026` (h = −1) | `HD-3401` và trạng thái HĐ của nhân sự chuyển "Còn hiệu lực". |
| **TC_UC1.34_03** | HĐ còn 30 và 29 ngày thì chuyển chờ gia hạn | BVA (r: max, max-) | Tiền đề: CB2025106 có HĐ `HD-3404` (HĐ 12 tháng) "Còn hiệu lực".<br>1. Kích hoạt tác vụ định kỳ.<br>2. Xem `HD-3404` và hồ sơ CB2025106. | Lần 1: hết hạn `25/10/2026` (r = 30)<br>Lần 2: hết hạn `24/10/2026` (r = 29) | Cả hai lần: HĐ và trạng thái HĐ của nhân sự chuyển "Chờ gia hạn"; trạng thái làm việc vẫn "Đang công tác". |
| **TC_UC1.34_04** | HĐ còn 31 ngày giữ nguyên | BVA (r: max+) | Như TC_UC1.34_03. | Hết hạn: `26/10/2026` (r = 31) | `HD-3404` giữ "Còn hiệu lực"; hồ sơ không đổi. |
| **TC_UC1.34_05** | Tự động thôi việc khi "Chờ gia hạn" quá hạn | Bảng QĐ (R4) | Tiền đề: CB2025102 "Đang công tác" tại Khoa CNTT; HĐ `HD-3409` "Chờ gia hạn", chưa có HĐ mới.<br>1. Kích hoạt tác vụ định kỳ.<br>2. Xem HĐ, hồ sơ, danh sách Khoa CNTT, tài khoản. | Hết hạn: `24/09/2026` (quá hạn 1 ngày) | `HD-3409` "Hết hiệu lực"; CB2025102 "Đã thôi việc", không còn trong Khoa CNTT; tài khoản liên kết "Bị khóa". |
| **TC_UC1.34_06** | HĐ "Chờ gia hạn" chưa quá hạn | Bảng QĐ (R2) | Như TC_UC1.34_05, với ngày hết hạn khác. | Hết hạn: `25/09/2026` (đúng ngày D) | HĐ giữ "Chờ gia hạn"; CB2025102 vẫn "Đang công tác", tài khoản "Hoạt động". |
| **TC_UC1.34_07** | Quá hạn nhưng đã có HĐ gia hạn | Bảng QĐ (R3) | Tiền đề: như TC_UC1.34_05, thêm HĐ mới `HD-3411N` "Chưa có hiệu lực" từ `01/10/2026`.<br>1. Kích hoạt tác vụ định kỳ.<br>2. Xem hồ sơ CB2025102 và `HD-3411N`. | Hết hạn HĐ cũ: `24/09/2026`<br>HĐ mới: `HD-3411N` | CB2025102 không bị thôi việc, vẫn thuộc Khoa CNTT, tài khoản "Hoạt động"; `HD-3411N` vẫn "Chưa có hiệu lực". |
| **TC_UC1.34_08** | Không xử lý lại HĐ "Hết hiệu lực" | Bảng QĐ (R1) | Tiền đề: CB2025105 "Đã thôi việc" ngày 20/08/2026, HĐ `HD-3414` "Hết hiệu lực".<br>1. Kích hoạt tác vụ định kỳ.<br>2. Xem HĐ, hồ sơ và lịch sử CB2025105. | Hết hạn: `15/08/2026` | Không thay đổi: HĐ vẫn "Hết hiệu lực", ngày thôi việc vẫn 20/08/2026, không phát sinh lịch sử mới. |


**1.35. Use Case: Xem Chi tiết thông tin hồ sơ nhân sự**

  ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tên use case                                Xem Chi tiết thông tin hồ sơ nhân sự
  ------------------------------------------- ----------------------------------------------------------------------------------------------------------------------------------------------------
  Tác nhân chính                              Phòng TCCB, Phòng TCKT

  Mục đích (mô tả)                            Cho phép phòng TCCB, phòng TCKT xem chi tiết toàn bộ thông tin hồ sơ nhân sự theo từng chế độ xem.

  Mức độ ưu tiên (Priority)                   Bắt buộc

  Điều kiện kích hoạt (Trigger)               Phòng TCCB, phòng TCKT chọn chức năng xem chi tiết trong một nhân sự trong menu "Quản lý hồ sơ nhân sự"

  Điều kiện tiên quyết (Precondition)         Phòng TCCB, phòng TCKT đã đăng nhập hệ thống.

  Điều kiện thành công (Post-condition)       Thông tin chi tiết hồ sơ nhân sự được hiển thị đầy đủ, chính xác ở chế độ chỉ đọc.

  Điều kiện thất bại                          Hệ thống không hiển thị được thông tin hồ sơ do lỗi hệ thống hoặc dữ liệu không tồn tại.

  Yêu cầu đặc biệt (Special Requirements)     Màn hình chi tiết hồ sơ nhân sự phải được hiển thị hoàn chỉnh trong tối đa 5 giây tại mức không quá 10 người dùng đồng thời.

  Luồng sự kiện chính (Basic Flow)            1\. Tại danh sách, Phòng TCCB, phòng TCKT nhấn vào nhấn "Xem chi tiết" tại một nhân sự.\
                                              2. Hệ thống hiển thị màn hình Chi tiết hồ sơ ở chế độ chỉ đọc.\
                                              3. Hệ thống hiển thị đầy đủ thông tin theo các tab:\
                                              • **Tab "Thông tin chung":** Mã cán bộ, Lý lịch, liên hệ, gia đình, ảnh chân dung\
                                              • **Tab "Trình độ & Chức danh":** Bằng cấp, chứng chỉ, chức danh khoa học, chức vụ, đơn vị công tác.\
                                              • **Tab "Thông tin Đảng/ Đoàn":** Thông tin Đảng/ Đoàn đã được lưu.\
                                              • **Tab "Lương & Phụ cấp":** Thông tin về ngạch, bậc, hệ số lương, thông tin ngân hàng\
                                              • **Tab "Hợp đồng":** Thông tin về các loại hợp đồng đồng đã ký\
                                              • **Tab "Khen thưởng/Kỷ luật":** Hệ thống hiển thị mục khen thưởng/kỷ luật tùy theo cấu hình ẩn/hiện (xem UC 4.37) và vai trò người dùng hiện tại\
                                              • **Tab "Công tác":** Quá trình công tác trước khi về trường đã được ghi

  Luồng sự kiện thay thế (Alternative Flow)   Không có

  Luồng sự kiện ngoại lệ (Exception Flow)     Không có
  ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.35: XEM CHI TIẾT THÔNG TIN HỒ SƠ NHÂN SỰ

*Phụ trách: Ngô Quang Tùng (2351170631)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP), Phân tích giá trị biên (BVA)*

**a) Phân vùng tương đương và giá trị biên**

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Tác nhân | V1: Phòng TCCB; V2: Phòng TCKT | – |
| Hồ sơ được xem | V3: Đầy đủ, đang công tác; V4: Người nước ngoài; V5: Đã thôi việc; V6: Đang chờ xét, chưa có hợp đồng | N1: Hồ sơ không tồn tại |
| Cấu hình ẩn/hiện mục Khen thưởng/Kỷ luật | V7: Hiện; V8: Ẩn | – |

*Giá trị biên* cho số người dùng đồng thời N (yêu cầu đặc biệt: hiển thị hoàn chỉnh ≤ 5 giây khi N ≤ 10, miền [1, 10]; ràng buộc chính là biên trên, nên xét min và các giá trị quanh max):

| Giá trị | min | max- | max | max+ |
| :--- | :---: | :---: | :---: | :---: |
| N | 1 | 9 | 10 | 11 |

**b) Bảng ca kiểm thử**

*Điều kiện chung:* Đăng nhập vai trò Phòng TCCB (trừ khi ghi khác); CB2025101 có đủ dữ liệu ở mọi tab (2 bằng cấp, 1 chứng chỉ, 1 HĐ "Còn hiệu lực", 1 khen thưởng, 1 kỷ luật); CB2025109 là người nước ngoài.

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.35_01** | Phòng TCCB xem chi tiết hồ sơ đầy đủ | EP (V1, V3, V7) | Tiền đề: cấu hình Khen thưởng/Kỷ luật "Hiện".<br>1. Tại danh sách, nhấn "Xem chi tiết" tại CB2025101.<br>2. Lần lượt mở 7 tab, thử sửa một giá trị. | Nhân sự: `CB2025101` | Màn hình chỉ đọc, không sửa được; đủ 7 tab, dữ liệu khớp đã lưu (2 bằng cấp, 1 chứng chỉ, PGS, Trưởng khoa, 1 HĐ "Còn hiệu lực", 1 khen thưởng, 1 kỷ luật). |
| **TC_UC1.35_02** | Phòng TCKT xem hồ sơ người nước ngoài | EP (V2, V4) | Tiền đề: đăng nhập vai trò Phòng TCKT.<br>1. Nhấn "Xem chi tiết" tại CB2025109.<br>2. Xem tab "Thông tin chung", mở file GPLĐ. | Nhân sự: `CB2025109`<br>Visa: `VN2026888`<br>File: `gpld_smith.pdf` | Hiển thị Visa, Hộ chiếu, GPLĐ cùng ngày hết hạn; file `gpld_smith.pdf` mở được; chế độ chỉ đọc. |
| **TC_UC1.35_03** | Xem hồ sơ nhân sự đã thôi việc | EP (V5) | 1. Nhấn "Xem chi tiết" tại CB2025105.<br>2. Xem trạng thái, tab "Trình độ & Chức danh", tab "Hợp đồng". | Nhân sự: `CB2025105` | Vẫn xem được; trạng thái "Đã thôi việc", không có đơn vị công tác, HĐ "Hết hiệu lực". |
| **TC_UC1.35_04** | Xem hồ sơ "Đang chờ xét", chưa có hợp đồng | EP (V6) | 1. Nhấn "Xem chi tiết" tại CB2025104.<br>2. Xem tab "Hợp đồng". | Nhân sự: `CB2025104` | Hiển thị "Đang chờ xét", chưa có đơn vị; tab "Hợp đồng" trống, không báo lỗi. |
| **TC_UC1.35_05** | Xem hồ sơ không tồn tại | EP (N1) | 1. Truy cập trực tiếp URL chi tiết với mã không tồn tại. | URL: `/ho-so/CB2099999` | Không hiển thị được thông tin hồ sơ (điều kiện thất bại); báo không tìm thấy hồ sơ. |
| **TC_UC1.35_06** | Tab Khen thưởng/Kỷ luật theo cấu hình ẩn/hiện | EP (V7, V8) | Tiền đề: đăng nhập vai trò Phòng TCKT.<br>1. Đặt cấu hình, mở chi tiết CB2025101.<br>2. Tìm tab "Khen thưởng/Kỷ luật". | Lần 1: cấu hình `Hiện`<br>Lần 2: cấu hình `Ẩn` | Lần 1: tab hiển thị 1 khen thưởng, 1 kỷ luật. Lần 2: tab bị ẩn. |
| **TC_UC1.35_07** | Thời gian hiển thị với 1 và 10 người dùng | BVA (min, max) | 1. Dùng công cụ tải (JMeter) mô phỏng N người cùng mở chi tiết CB2025101.<br>2. Ghi thời gian lớn nhất đến khi hiển thị hoàn chỉnh. | Lần 1: N = `1`<br>Lần 2: N = `10` | Cả hai lần: mọi yêu cầu hiển thị hoàn chỉnh ≤ 5 giây, đúng dữ liệu. |
| **TC_UC1.35_08** | Thời gian hiển thị với 9 và 11 người dùng | BVA (max-, max+) | Như TC_UC1.35_07. | Lần 1: N = `9`<br>Lần 2: N = `11` | Lần 1: ≤ 5 giây. Lần 2: ngoài phạm vi yêu cầu, chỉ ghi nhận thời gian; hệ thống không lỗi, trả đúng dữ liệu. |

