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


**Ràng buộc dữ liệu (Business Rules)**

| Mã | Trường dữ liệu | Ràng buộc | Thông báo khi vi phạm |
| :--- | :--- | :--- | :--- |
| BR1 | Mã nhân sự | Bắt buộc nhập; phải tồn tại trong hệ thống | "Không thể tạo hợp đồng mới" (E1) |
| BR2 | Trạng thái hợp đồng của nhân sự (bước 4) | Thuộc {"Chưa hợp đồng", "Chờ gia hạn"}; hoặc "Còn hiệu lực" với `0 ≤ số ngày còn lại ≤ thoiGianChoGiaHan`, trong đó số ngày còn lại = Ngày hết hạn HĐ hiện tại − Ngày hiện tại. Loại L1 (Hợp đồng xác định thời hạn): thoiGianChoGiaHan = 30 ngày (giả định) | "Không thể tạo hợp đồng mới" (E1) |
| BR3 | Số lần ký loại HĐ đã chọn | Tính cả lần ký đang tạo: `1 ≤ số lần ký ≤ 1 + số lần gia hạn tối đa`; L1 cho gia hạn tối đa 1 lần nên `số lần ký ≤ 2` | "Vui lòng chọn loại hợp đồng khác." (E2) |
| BR4 | Ngày hết hạn | Thời hạn N tháng có Ngày hết hạn = Ngày hiệu lực + N tháng − 1 ngày; `min ≤ N ≤ max` của loại HĐ, tức `Ngày hiệu lực + min tháng − 1 ngày ≤ Ngày hết hạn ≤ Ngày hiệu lực + max tháng − 1 ngày`; L1: `12 ≤ N ≤ 36 tháng` | "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3) |
| BR5 | Ngày hiệu lực | `Ngày hiệu lực HĐ mới > Ngày kết thúc HĐ cũ` (ngày chấm dứt nếu HĐ cũ đã chấm dứt trước hạn, ngược lại là Ngày hết hạn) | Như BR4 (E3) |
| BR6 | Số HĐ, Ngày ký, Ngày hiệu lực, Ngày hết hạn, Đơn vị công tác | Bắt buộc nhập; Số HĐ không trùng hợp đồng đã có | Thông báo theo trường, ví dụ "Số hợp đồng không được để trống" (E3) |
| BR7 | Ngày ký | `Ngày ký ≤ Ngày hiện tại` | "Ngày ký không được trong tương lai" (E3) |
| BR8 | Trạng thái HĐ mới (bước 10) | `Ngày hiệu lực > Ngày hiện tại` → "Chưa có hiệu lực"; `Ngày hiệu lực ≤ Ngày hiện tại` → "Còn hiệu lực" | – |
| BR9 | Thứ tự kiểm tra | BR1, BR2 (bước 4) → BR3 (bước 6) → BR4–BR7 (bước 8); chỉ báo lỗi đầu tiên gặp | – |


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.25: THÊM MỚI HỢP ĐỒNG LAO ĐỘNG

*Phụ trách: Ngô Đức Nam Khánh (2351060452)*

**a) Phân tích đặc tả và lựa chọn kỹ thuật**

| Chi tiết trong đặc tả | Đặc điểm của chi tiết | Kỹ thuật áp dụng |
| :--- | :--- | :--- |
| Bước 4, 6, 8, 10 và E1, E2, E3: các kiểm tra BR1, BR2, BR3, BR4–BR7 nối tiếp theo BR9, mỗi kiểm tra Đúng/Sai cho một thông báo khác nhau; bước 10 chọn trạng thái theo BR8 | Nhiều điều kiện logic cùng quyết định hành động | Bảng quyết định |
| BR2: `0 ≤ số ngày còn lại ≤ 30`; BR4: `12 ≤ N ≤ 36 tháng` | Miền giá trị có thứ tự (ngày, tháng), có cận dưới và cận trên cụ thể | Phân tích giá trị biên |
| BR3: `1 ≤ số lần ký ≤ 2` | Miền số nguyên có thứ tự nhưng chỉ có 2 phần tử | Phân tích giá trị biên (gộp giá trị trùng) |
| BR5: `Ngày hiệu lực > Ngày kết thúc HĐ cũ`; BR7: `Ngày ký ≤ Ngày hiện tại`; BR8: ranh giới "Chưa có hiệu lực" / "Còn hiệu lực" tại Ngày hiện tại | Miền ngày có thứ tự nhưng chỉ có một cận (BR5, BR7), hoặc chia thành hai khoảng liền nhau (BR8) | Phân tích giá trị biên một phía / biên giữa hai khoảng |
| Trạng thái hợp đồng của nhân sự ở bước 4 (Chưa hợp đồng / Chờ gia hạn / Còn hiệu lực), Loại hợp đồng, BR6 (có nhập / bỏ trống) | Tập giá trị không có thứ tự, chỉ chia được lớp chấp nhận / từ chối | Phân vùng tương đương, dùng làm giá trị của C2, C4 trong bảng quyết định ("Chưa hợp đồng" ở TC_01, "Còn hiệu lực" ở TC_02, "Chờ gia hạn" ở TC_05) |
| Trạng thái HĐ mới chỉ được gán một lần khi lưu (bước 10), UC không có sự kiện làm HĐ đổi trạng thái | Không có trạng thái và sự kiện chuyển trong phạm vi UC | Không dùng sơ đồ chuyển trạng thái (vòng đời HĐ được kiểm thử ở UC 1.27, 1.28) |

**b) Bảng quyết định**

- **C1:** Mã nhân sự tồn tại (BR1). **C2:** Nhân sự đủ điều kiện ở bước 4 (BR2). **C3:** Chưa vượt số lần ký tối đa của loại hợp đồng (BR3). **C4:** Dữ liệu thời gian hợp lệ (BR4–BR7). **C5:** Ngày hiệu lực > Ngày hiện tại (BR8).
- **A1:** "Không thể tạo hợp đồng mới" (E1). **A2:** "Vui lòng chọn loại hợp đồng khác." (E2). **A3:** "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3). **A4:** Lưu, trạng thái "Chưa có hiệu lực". **A5:** Lưu, trạng thái "Còn hiệu lực".

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T |
| C2 | – | F | T | T | T | T |
| C3 | – | – | F | T | T | T |
| C4 | – | – | – | F | T | T |
| C5 | – | – | – | – | T | F |
| Hành động | A1 | A1 | A2 | A3 | A4 | A5 |
| Ca kiểm thử | TC_04 | TC_04 | TC_05 | TC_03 | TC_02, TC_01 (Lần 2) | TC_01 |

*Kiểm tra đầy đủ:* R1 = 16, R2 = 8, R3 = 4, R4 = 2, R5 = 1, R6 = 1 → tổng 32 = 2⁵.

**c) Giá trị biên**

*Ràng buộc sinh ra biên:* Ngày hiện tại khi chạy kiểm thử là `25/09/2026`; ngày tính theo lịch với bước nhỏ nhất 1 ngày, thời hạn hợp đồng có bước 1 tháng. Có sáu ràng buộc có thứ tự: BR2, BR3, BR4 là khoảng **đóng** hai phía; BR5 và BR7 chỉ có một cận; BR8 là ranh giới giữa hai khoảng liền nhau. Mã nhân sự, Loại hợp đồng, Đơn vị công tác, File PDF (BR1, BR6) không có thứ tự nên không có biên.

*BR2 — số ngày còn lại r của HĐ hiện tại:* `0 ≤ r ≤ 30` là khoảng **đóng** (dấu `≤` ở cả hai phía) trên miền số nguyên ngày, nên `min` = 0, `max` = 30, `nom` = (0 + 30) / 2 = 15. Vì r = Ngày hết hạn HĐ hiện tại − 25/09/2026, mỗi giá trị được tạo bằng cách đặt Ngày hết hạn của HĐ hiện tại = 25/09/2026 + r ngày (tháng 9 có 30 ngày, nên r = 29 cho 24/10/2026). Cận dưới 0 đến từ chính trạng thái "Còn hiệu lực": r = −1 nghĩa là HĐ đã hết hạn hôm qua và hệ thống đã chuyển nó sang "Chờ gia hạn", nên `min-` không tạo được (không khả thi).

| Ký hiệu | Cách xác định từ BR2 | r (ngày) / Ngày hết hạn HĐ hiện tại | Thuộc miền BR2 | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :---: | :---: | :--- | :--- |
| min- | `min − 1` | −1 / `24/09/2026` | Không | Không khả thi (HĐ đã là "Chờ gia hạn") | – |
| min | Cận dưới của BR2 | 0 / `25/09/2026` | Có | Qua bước 4, chọn Loại hợp đồng | TC_UC1.25_04 (Lần 3) |
| min+ | `min + 1` | 1 / `26/09/2026` | Có | Qua bước 4 | TC_UC1.25_04 (Lần 4) |
| nom | `(min + max) / 2 = (0 + 30) / 2` | 15 / `10/10/2026` | Có | Tạo HĐ thành công | TC_UC1.25_02 |
| max- | `max − 1` | 29 / `24/10/2026` | Có | Qua bước 4 | TC_UC1.25_04 (Lần 5) |
| max | Cận trên của BR2 | 30 / `25/10/2026` | Có | Qua bước 4 | TC_UC1.25_04 (Lần 6) |
| max+ | `max + 1` | 31 / `26/10/2026` | Không | Lỗi E1 | TC_UC1.25_04 (Lần 7) |

*BR4 — thời hạn N của HĐ mới loại L1:* `12 ≤ N ≤ 36` là khoảng **đóng** trên miền số nguyên tháng, nên `min` = 12, `max` = 36, `nom` = (12 + 36) / 2 = 24. Ngày hiệu lực cố định `11/10/2026`, Ngày hết hạn = 11/10/2026 + N tháng − 1 ngày; ví dụ N = 35: 11/10/2026 + 35 tháng = 11/09/2029, trừ 1 ngày được 10/09/2029. Hệ thống so sánh Ngày hết hạn theo ngày trong đoạn [10/10/2027, 10/10/2029]; ở đây lấy bước 1 tháng vì min/max của loại hợp đồng được cấu hình theo tháng.

| Ký hiệu | Cách xác định từ BR4 | N (tháng) / Ngày hết hạn | Thuộc miền BR4 | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :---: | :---: | :--- | :--- |
| min- | `min − 1` | 11 / `10/09/2027` | Không | Lỗi E3 | TC_UC1.25_03 (Lần 1) |
| min | Cận dưới của BR4 | 12 / `10/10/2027` | Có | Tạo thành công | TC_UC1.25_02 (Lần 1) |
| min+ | `min + 1` | 13 / `10/11/2027` | Có | Tạo thành công | TC_UC1.25_02 (Lần 3) |
| nom | `(min + max) / 2 = (12 + 36) / 2` | 24 / `10/10/2028` | Có | Tạo thành công | TC_UC1.25_02 (Lần 4) |
| max- | `max − 1` | 35 / `10/09/2029` | Có | Tạo thành công | TC_UC1.25_02 (Lần 5) |
| max | Cận trên của BR4 | 36 / `10/10/2029` | Có | Tạo thành công | TC_UC1.25_02 (Lần 2) |
| max+ | `max + 1` | 37 / `10/11/2029` | Không | Lỗi E3 | TC_UC1.25_03 (Lần 2) |

*BR3 — số lần ký k của L1 (tính cả lần đang tạo):* `1 ≤ k ≤ 2` là khoảng **đóng** trên miền số nguyên, nhưng miền chỉ có 2 phần tử nên `min+` trùng `max` (= 2), `max-` trùng `min` (= 1), không có `nom` riêng — gộp các giá trị trùng. `min-` = 0 không có ý nghĩa vì không tồn tại "lần ký thứ 0".

| Ký hiệu | Cách xác định từ BR3 | k (lần ký) | Thuộc miền BR3 | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :---: | :---: | :--- | :--- |
| min- | `min − 1` | 0 | Không | Không khả thi | – |
| min (= max-) | Cận dưới của BR3 | 1 | Có | Tạo thành công | TC_UC1.25_01 |
| max (= min+) | Cận trên của BR3 | 2 | Có | Tạo thành công | TC_UC1.25_02 |
| max+ | `max + 1` | 3 | Không | Lỗi E2 | TC_UC1.25_05 |

*BR5, BR7 — ràng buộc một phía:* BR5 `Ngày hiệu lực > 10/10/2026` (ngày hết hạn của `HĐ-2025-102`) là khoảng **mở** (dấu `>` nên 10/10/2026 không hợp lệ), do đó `min` = 10/10/2026 + 1 ngày = 11/10/2026. BR7 `Ngày ký ≤ 25/09/2026` là khoảng **đóng** phía trên, `max` = 25/09/2026. Đặc tả không giới hạn Ngày hiệu lực xa đến đâu và không giới hạn Ngày ký sớm đến đâu, nên phía còn lại là biên mở: không có `max-`/`max`/`max+` cho BR5, không có `min-`/`min`/`min+` cho BR7, và không tính được `nom`; không tự đặt giới hạn cho phía này.

| Ký hiệu | Cách xác định | Giá trị | Thuộc miền | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :---: | :---: | :--- | :--- |
| min- (BR5) | `min − 1 ngày` = ngày hết hạn HĐ cũ | Hiệu lực `10/10/2026` | Không | Lỗi E3 | TC_UC1.25_03 (Lần 3) |
| min (BR5) | Ngày hết hạn HĐ cũ + 1 ngày | Hiệu lực `11/10/2026` | Có | Tạo thành công | TC_UC1.25_02 (Lần 1–5) |
| min+ (BR5) | `min + 1 ngày` | Hiệu lực `12/10/2026` | Có | Tạo thành công | TC_UC1.25_02 (Lần 6) |
| max- (BR7) | `max − 1 ngày` | Ngày ký `24/09/2026` | Có | Tạo thành công | TC_UC1.25_02 |
| max (BR7) | Ngày hiện tại | Ngày ký `25/09/2026` | Có | Tạo thành công | TC_UC1.25_01 (Lần 1, 2) |
| max+ (BR7) | `max + 1 ngày` | Ngày ký `26/09/2026` | Không | Lỗi "Ngày ký không được trong tương lai" | TC_UC1.25_03 (Lần 4) |

*BR8 — biên giữa hai khoảng của Ngày hiệu lực:* Ngày hiệu lực chia thành hai khoảng liền nhau `≤ 25/09/2026` → "Còn hiệu lực" và `> 25/09/2026` → "Chưa có hiệu lực". Ranh giới là 25/09/2026 (thuộc khoảng thứ nhất vì dấu `≤`), lấy giá trị ở cả hai phía.

| Ký hiệu | Cách xác định từ BR8 | Ngày hiệu lực | Khoảng | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :---: | :---: | :--- | :--- |
| max- (khoảng `≤`) | Ngày hiện tại − 1 ngày | `24/09/2026` | `≤ 25/09/2026` | HĐ "Còn hiệu lực" | TC_UC1.25_01 (Lần 3) |
| max (khoảng `≤`) | Ngày hiện tại | `25/09/2026` | `≤ 25/09/2026` | HĐ "Còn hiệu lực" | TC_UC1.25_01 (Lần 1) |
| min (khoảng `>`) | Ngày hiện tại + 1 ngày | `26/09/2026` | `> 25/09/2026` | HĐ "Chưa có hiệu lực" | TC_UC1.25_01 (Lần 2) |

- Hai biến có biên hai phía là r (BR2) và N (BR4), n = 2. Biên thường: 4n + 1 = 9 giá trị (r ∈ {0, 1, 29, 30}, N ∈ {12, 13, 35, 36} và bộ nom r = 15, N = 24 ở TC_UC1.25_02 Lần 4). Biên mạnh: 6n = 12 giá trị, thêm r ∈ {−1, 31} và N ∈ {11, 37}; r = −1 không khả thi nên thực chạy 11. Ngoài ra BR3 có 3 giá trị chạy được (1, 2, 3), BR5 và BR7 mỗi ràng buộc 3 giá trị, BR8 có 3 giá trị.
- Các biến còn lại giữ giá trị hợp lệ khi thử biên: thử BR2 chỉ đi đến bước 4 với `CB2026107`; thử BR4, BR5, BR7 dùng `CB2026102` (r = 15, ký L1 lần thứ 2), các trường khác như TC_UC1.25_02; thử BR8 dùng `CB2026101` (ký L1 lần đầu), thời hạn 24 tháng.

**d) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.25_01** | Tạo hợp đồng đầu tiên, Ngày hiệu lực quanh ngày hiện tại | Bảng QĐ (R6, R5), BVA (BR3 min; BR7 max; BR8) | Tiền đề: CB2026101 "Chưa hợp đồng"; xóa hợp đồng vừa tạo trước mỗi lần tiếp theo.<br>1. Chọn "Thêm mới hợp đồng", nhập mã nhân sự.<br>2. Chọn L1, nhập thông tin, tải file PDF.<br>3. Nhấn "Lưu". | Mã: `CB2026101`<br>Số HĐ: `HĐ-2026-101`<br>Đơn vị: `Khoa Công nghệ thông tin`<br>File: `HD_2026_101.pdf`<br>Lần 1: Ngày ký, Ngày hiệu lực `25/09/2026`, Ngày hết hạn `24/09/2028`<br>Lần 2: Ngày ký `25/09/2026`, Ngày hiệu lực `26/09/2026`, Ngày hết hạn `25/09/2028`<br>Lần 3: Ngày ký, Ngày hiệu lực `24/09/2026`, Ngày hết hạn `23/09/2028` | Cả 3 lần báo thành công, hợp đồng (lần ký L1 thứ nhất) gắn vào hồ sơ.<br>Lần 1, 3: HĐ "Còn hiệu lực"; trạng thái hợp đồng của nhân sự chuyển "Còn hiệu lực".<br>Lần 2: HĐ "Chưa có hiệu lực"; trạng thái hợp đồng của nhân sự cập nhật theo HĐ mới nhất ("Chưa có hiệu lực"). |
| **TC_UC1.25_02** | Gia hạn khi hợp đồng cũ còn 15 ngày, thời hạn tại biên | Bảng QĐ (R5), BVA (BR2 nom; BR3 max; BR4 min, min+, nom, max-, max; BR5 min, min+; BR7 max-) | Tiền đề: CB2026102 "Còn hiệu lực", `HĐ-2025-102` (L1, ký 1 lần) hết hạn 10/10/2026; khôi phục dữ liệu trước mỗi lần.<br>1. Như TC_UC1.25_01 với CB2026102, L1. | Số HĐ: `HĐ-2026-105`<br>Ngày ký: `24/09/2026`<br>Lần 1: hiệu lực `11/10/2026`, hết hạn `10/10/2027` (12 tháng)<br>Lần 2: hiệu lực `11/10/2026`, hết hạn `10/10/2029` (36 tháng)<br>Lần 3: hiệu lực `11/10/2026`, hết hạn `10/11/2027` (13 tháng)<br>Lần 4: hiệu lực `11/10/2026`, hết hạn `10/10/2028` (24 tháng)<br>Lần 5: hiệu lực `11/10/2026`, hết hạn `10/09/2029` (35 tháng)<br>Lần 6: hiệu lực `12/10/2026`, hết hạn `11/10/2027` (12 tháng) | Cả 6 lần tạo thành công, hợp đồng mới "Chưa có hiệu lực"; `HĐ-2025-102` giữ nguyên. |
| **TC_UC1.25_03** | Thời hạn ngay ngoài biên, Ngày hiệu lực trùng ngày hết hạn hợp đồng cũ hoặc Ngày ký trong tương lai | Bảng QĐ (R4), BVA (BR4 min-, max+; BR5 min-; BR7 max+) | Như TC_UC1.25_02. | Lần 1: hiệu lực `11/10/2026`, hết hạn `10/09/2027` (11 tháng)<br>Lần 2: hiệu lực `11/10/2026`, hết hạn `10/11/2029` (37 tháng)<br>Lần 3: hiệu lực `10/10/2026`, hết hạn `09/10/2028`<br>Lần 4: Ngày ký `26/09/2026`, hiệu lực `11/10/2026`, hết hạn `10/10/2027` | Lần 1–3: báo "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3).<br>Lần 4: báo "Ngày ký không được trong tương lai".<br>Mỗi lần quay lại bước 5, không tạo hợp đồng. |
| **TC_UC1.25_04** | Nhân sự không tồn tại hoặc thời gian còn lại của hợp đồng hiện tại quanh thời gian chờ gia hạn | Bảng QĐ (R1, R2), BVA (BR2 min, min+, max-, max, max+) | Tiền đề: CB2026105 có `HĐ-2025-105` còn hiệu lực đến 31/12/2027; CB2026107 có `HĐ-2024-107` (L1) "Còn hiệu lực", trước mỗi lần từ Lần 3 đặt Ngày hết hạn của HĐ này theo dữ liệu.<br>1. Chọn "Thêm mới hợp đồng".<br>2. Nhập mã nhân sự. | Lần 1: `CB9999999` (không tồn tại)<br>Lần 2: `CB2026105` (còn 462 ngày)<br>Lần 3: `CB2026107`, HĐ hiện tại hết hạn `25/09/2026` (còn 0 ngày)<br>Lần 4: `CB2026107`, hết hạn `26/09/2026` (còn 1 ngày)<br>Lần 5: `CB2026107`, hết hạn `24/10/2026` (còn 29 ngày)<br>Lần 6: `CB2026107`, hết hạn `25/10/2026` (còn 30 ngày)<br>Lần 7: `CB2026107`, hết hạn `26/10/2026` (còn 31 ngày) | Lần 1, 2, 7: báo "Không thể tạo hợp đồng mới" (E1), use case kết thúc.<br>Lần 3–6: chấp nhận mã nhân sự, chuyển sang bước 5 chọn Loại hợp đồng. |
| **TC_UC1.25_05** | Chọn loại hợp đồng đã đạt số lần ký tối đa | Bảng QĐ (R3), BVA (BR3 max+) | Tiền đề: CB2026106 "Chờ gia hạn", đã ký L1 2 lần (lần này là lần thứ 3).<br>1. Nhập mã nhân sự.<br>2. Chọn L1. | Mã: `CB2026106`<br>Loại: `Hợp đồng xác định thời hạn` | Báo "Vui lòng chọn loại hợp đồng khác." (E2), quay lại bước chọn Loại hợp đồng. |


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


**Ràng buộc dữ liệu (Business Rules)**

| Mã | Trường dữ liệu | Ràng buộc | Thông báo khi vi phạm |
| :--- | :--- | :--- | :--- |
| BR1 | Trạng thái HĐ | Là "Chưa có hiệu lực" cả khi mở chi tiết (bước 3) và khi nhấn "Lưu" (bước 7) | "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." (A1, E1) |
| BR2 | Loại HĐ, Số HĐ, Ngày ký, Ngày hiệu lực, Ngày hết hạn, Đơn vị công tác | Bắt buộc nhập (không được xóa trắng khi sửa) | Thông báo theo trường, ví dụ "Số hợp đồng không được để trống" (E1) |
| BR3 | Ngày hiệu lực | `Ngày hiệu lực > Ngày hiện tại` (để HĐ vẫn "Chưa có hiệu lực" sau khi sửa) | "Ngày hiệu lực phải sau ngày hiện tại" (E1) |
| BR4 | Ngày hết hạn | Như BR4 của UC 1.25: `Ngày hiệu lực + min tháng − 1 ngày ≤ Ngày hết hạn ≤ Ngày hiệu lực + max tháng − 1 ngày`; L1: `12 ≤ N ≤ 36 tháng` | "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E1) |
| BR5 | Ngày hiệu lực, Ngày hết hạn | Không giao với HĐ khác của cùng nhân sự; với HĐ trước đó: `Ngày hiệu lực > Ngày kết thúc HĐ trước` | Như BR4 (E1) |
| BR6 | Ngày ký | `Ngày ký ≤ Ngày hiện tại` | "Ngày ký không được trong tương lai" (E1) |


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.27: CHỈNH SỬA HỢP ĐỒNG LAO ĐỘNG CHƯA CÓ HIỆU LỰC

*Phụ trách: Ngô Đức Nam Khánh (2351060452)*

**a) Phân tích đặc tả và lựa chọn kỹ thuật**

| Chi tiết trong đặc tả | Đặc điểm của chi tiết | Kỹ thuật áp dụng |
| :--- | :--- | :--- |
| Bước 3, 7, A1 và E1: kiểm tra trạng thái hai lần (BR1), rồi BR2, nhóm thời gian BR3, BR4, BR6, rồi BR5; mỗi kiểm tra sai dẫn tới A1 hoặc E1 | Nhiều điều kiện logic cùng quyết định hành động | Bảng quyết định |
| BR4: `12 ≤ N ≤ 36 tháng` | Miền giá trị có thứ tự (tháng), có cận dưới và cận trên cụ thể | Phân tích giá trị biên |
| BR3: `Ngày hiệu lực > Ngày hiện tại`; BR5: `Ngày hiệu lực > Ngày kết thúc HĐ trước`; BR6: `Ngày ký ≤ Ngày hiện tại` | Miền ngày có thứ tự nhưng chỉ có một cận | Phân tích giá trị biên một phía |
| BR2: trường bắt buộc có nhập / bị xóa trắng | Tập giá trị không có thứ tự, chỉ chia lớp chấp nhận / từ chối | Phân vùng tương đương (lớp "để trống" ở TC_UC1.27_02 Lần 1) |
| Trạng thái HĐ: UC chỉ cho sửa ở "Chưa có hiệu lực" và không tự gây chuyển trạng thái; việc HĐ tự sang "Còn hiệu lực" khi đến Ngày hiệu lực được đưa vào điều kiện C2 (TC_UC1.27_04) | Có trạng thái nhưng UC không có sự kiện chuyển trạng thái của riêng nó | Không dùng sơ đồ chuyển trạng thái (vòng đời HĐ được kiểm thử ở UC 1.28) |

**b) Bảng quyết định**

- **C1:** HĐ "Chưa có hiệu lực" khi mở chi tiết (bước 3). **C2:** HĐ vẫn "Chưa có hiệu lực" khi nhấn "Lưu" (bước 7). **C3:** Thông tin bắt buộc đầy đủ (BR2). **C4:** Thời gian hợp đồng hợp lệ (BR3, BR4, BR6). **C5:** Không trùng lặp với HĐ khác của cùng nhân sự (BR5).
- **A1:** Ẩn/vô hiệu hóa nút "Sửa hợp đồng", báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." (A1). **A2:** Cảnh báo, quay lại bước 5, không lưu (E1). **A3:** Cập nhật HĐ, lưu lịch sử thay đổi, báo thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T |
| C2 | – | F | T | T | T | T |
| C3 | – | – | F | T | T | T |
| C4 | – | – | – | F | T | T |
| C5 | – | – | – | – | F | T |
| Hành động | A1 | A2 | A2 | A2 | A2 | A3 |
| Ca kiểm thử | TC_05 | TC_04 | TC_02 | TC_02 | TC_03 | TC_01, TC_03 |

*Kiểm tra đầy đủ:* R1 = 16, R2 = 8, R3 = 4, R4 = 2, R5 = 1, R6 = 1 → tổng 32 = 2⁵.

**c) Giá trị biên**

*Ràng buộc sinh ra biên:* Ngày hiện tại khi chạy kiểm thử là `25/09/2026`, bước nhỏ nhất của ngày là 1 ngày, của thời hạn là 1 tháng. Có bốn ràng buộc có thứ tự: BR4 là khoảng **đóng** hai phía; BR3, BR5, BR6 chỉ có một cận. Loại HĐ, Số HĐ, Đơn vị, Nội dung, File PDF (BR2) không có thứ tự nên không có biên.

*BR4 — thời hạn N của HD-2026-050 (loại L1):* `12 ≤ N ≤ 36` là khoảng **đóng** trên miền số nguyên tháng, nên `min` = 12, `max` = 36, `nom` = (12 + 36) / 2 = 24. Giữ Ngày hiệu lực `01/10/2026`, Ngày hết hạn = 01/10/2026 + N tháng − 1 ngày; ví dụ N = 35: 01/10/2026 + 35 tháng = 01/09/2029, trừ 1 ngày được 31/08/2029.

| Ký hiệu | Cách xác định từ BR4 | N (tháng) / Ngày hết hạn | Thuộc miền BR4 | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :---: | :---: | :--- | :--- |
| min- | `min − 1` | 11 / `31/08/2027` | Không | Lỗi E1 | TC_UC1.27_02 (Lần 4) |
| min | Cận dưới của BR4 | 12 / `30/09/2027` | Có | Cập nhật thành công | TC_UC1.27_01 (Lần 4) |
| min+ | `min + 1` | 13 / `31/10/2027` | Có | Cập nhật thành công | TC_UC1.27_01 (Lần 5) |
| nom | `(min + max) / 2 = (12 + 36) / 2` | 24 / `30/09/2028` | Có | Cập nhật thành công | TC_UC1.27_01 (Lần 1) |
| max- | `max − 1` | 35 / `31/08/2029` | Có | Cập nhật thành công | TC_UC1.27_01 (Lần 6) |
| max | Cận trên của BR4 | 36 / `30/09/2029` | Có | Cập nhật thành công | TC_UC1.27_01 (Lần 7) |
| max+ | `max + 1` | 37 / `31/10/2029` | Không | Lỗi E1 | TC_UC1.27_02 (Lần 5) |

*BR3 — Ngày hiệu lực sau khi sửa:* `Ngày hiệu lực > 25/09/2026` là khoảng **mở** (dấu `>` nên chính ngày hiện tại không hợp lệ), nên `min` = 25/09/2026 + 1 ngày = 26/09/2026, `min-` = 25/09/2026, `min+` = 27/09/2026. Bảng chỉ có `min-` … `nom` vì BR3 chỉ có cận dưới: đặc tả không quy định HĐ chưa có hiệu lực được lùi Ngày hiệu lực xa đến đâu, nên cận trên là biên mở, không có `max-`, `max`, `max+`; cũng vì không có `max` nên `nom` không tính được bằng `(min + max) / 2` mà lấy giá trị đại diện bên trong miền là Ngày hiệu lực hiện có `01/10/2026` (giả định). Ngày hết hạn luôn đặt bằng Ngày hiệu lực + 24 tháng − 1 ngày để BR4 giữ ở `nom`.

| Ký hiệu | Cách xác định từ BR3 | Ngày hiệu lực – Ngày hết hạn | Thuộc miền BR3 | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :---: | :---: | :--- | :--- |
| min- | Ngày hiện tại | `25/09/2026` – `24/09/2028` | Không | Lỗi "Ngày hiệu lực phải sau ngày hiện tại" | TC_UC1.27_02 (Lần 2) |
| min | Ngày hiện tại + 1 ngày | `26/09/2026` – `25/09/2028` | Có | Cập nhật thành công | TC_UC1.27_01 (Lần 2) |
| min+ | `min + 1 ngày` | `27/09/2026` – `26/09/2028` | Có | Cập nhật thành công | TC_UC1.27_01 (Lần 3) |
| nom | Giá trị đại diện (giả định) | `01/10/2026` – `30/09/2028` | Có | Cập nhật thành công | TC_UC1.27_01 (Lần 1) |

*BR5, BR6 — ràng buộc một phía khác:* BR5 với HD-2024-030 kết thúc 30/09/2026: `Ngày hiệu lực > 30/09/2026` là khoảng **mở**, `min` = 01/10/2026; nhân sự không có HĐ nào sau HD-2026-045 nên phía trên không có biên. BR6 `Ngày ký ≤ 25/09/2026` là khoảng **đóng** phía trên, `max` = 25/09/2026; đặc tả không giới hạn Ngày ký sớm nhất nên phía dưới là biên mở.

| Ký hiệu | Cách xác định | Giá trị | Thuộc miền | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :---: | :---: | :--- | :--- |
| min- (BR5) | Ngày kết thúc HĐ trước | Hiệu lực `30/09/2026` | Không | Lỗi trùng lặp (E1) | TC_UC1.27_03 (Lần 1) |
| min (BR5) | Ngày kết thúc HĐ trước + 1 ngày | Hiệu lực `01/10/2026` | Có | Cập nhật thành công | TC_UC1.27_03 (Lần 2) |
| min+ (BR5) | `min + 1 ngày` | Hiệu lực `02/10/2026` | Có | Cập nhật thành công | TC_UC1.27_03 (Lần 3) |
| max- (BR6) | `max − 1 ngày` | Ngày ký `24/09/2026` | Có | Cập nhật thành công | TC_UC1.27_01 (Lần 2) |
| max (BR6) | Ngày hiện tại | Ngày ký `25/09/2026` | Có | Cập nhật thành công | TC_UC1.27_01 (Lần 3) |
| max+ (BR6) | `max + 1 ngày` | Ngày ký `26/09/2026` | Không | Lỗi "Ngày ký không được trong tương lai" | TC_UC1.27_02 (Lần 6) |

- Chỉ BR4 có biên hai phía (n = 1). Biên thường: 4n + 1 = 5 giá trị (12, 13, 24, 35, 36 tháng). Biên mạnh: 6n = 6 giá trị (11, 12, 13, 35, 36, 37 tháng). Các ràng buộc một phía thêm BR3: 4 giá trị, BR5: 3 giá trị, BR6: 3 giá trị.
- Các biến còn lại giữ giá trị hợp lệ khi thử biên: HD-2026-050 loại L1, Ngày hiệu lực `01/10/2026` khi thử BR4; thời hạn 24 tháng khi thử BR3, BR5, BR6; các trường bắt buộc đủ.

**d) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.27_01** | Sửa HĐ chưa có hiệu lực thành công, Ngày hiệu lực, Ngày ký và thời hạn tại biên hợp lệ | Bảng QĐ (R6), BVA (BR3 nom, min, min+; BR4 nom, min, min+, max-, max; BR6 max-, max) | Tiền đề: HD-2026-050 (L1) của CB2026020 "Chưa có hiệu lực", 01/10/2026 – 30/09/2028, không có HĐ khác giao thời gian.<br>1. Mở chi tiết HD-2026-050, nhấn "Sửa hợp đồng".<br>2. Sửa các trường theo dữ liệu, nhấn "Lưu" (khôi phục dữ liệu giữa các lần).<br>3. Mở lại chi tiết và lịch sử thay đổi. | Lần 1: Nội dung `Bổ sung điều khoản làm việc tại cơ sở 2`, giữ `01/10/2026` – `30/09/2028`<br>Lần 2: Ngày ký `24/09/2026`, `26/09/2026` – `25/09/2028`<br>Lần 3: Ngày ký `25/09/2026`, `27/09/2026` – `26/09/2028`<br>Lần 4: `01/10/2026` – `30/09/2027` (12 tháng)<br>Lần 5: `01/10/2026` – `31/10/2027` (13 tháng)<br>Lần 6: `01/10/2026` – `31/08/2029` (35 tháng)<br>Lần 7: `01/10/2026` – `30/09/2029` (36 tháng) | Cả 7 lần báo thành công; HĐ hiển thị dữ liệu mới, vẫn "Chưa có hiệu lực"; lịch sử thay đổi ghi nhận lần sửa. |
| **TC_UC1.27_02** | Thiếu thông tin bắt buộc hoặc thời gian không hợp lệ | Bảng QĐ (R3, R4), EP (BR2 để trống), BVA (BR3 min-; BR4 min-, max+; BR6 max+) | Như TC_UC1.27_01, nhấn "Lưu" sau mỗi lần nhập. | Lần 1: Số hợp đồng để trống<br>Lần 2: Ngày hiệu lực `25/09/2026`, Ngày hết hạn `24/09/2028`<br>Lần 3: Ngày hiệu lực `01/10/2027`, Ngày hết hạn `01/10/2026`<br>Lần 4: `01/10/2026` – `31/08/2027` (11 tháng)<br>Lần 5: `01/10/2026` – `31/10/2029` (37 tháng)<br>Lần 6: Ngày ký `26/09/2026` | Lần 1: cảnh báo "Số hợp đồng không được để trống".<br>Lần 2: cảnh báo "Ngày hiệu lực phải sau ngày hiện tại".<br>Lần 3–5: cảnh báo "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước".<br>Lần 6: cảnh báo "Ngày ký không được trong tương lai".<br>Mỗi lần quay lại màn hình chỉnh sửa (E1), HĐ không đổi. |
| **TC_UC1.27_03** | Thời gian trùng với HĐ khác của cùng nhân sự | Bảng QĐ (R5, R6), BVA (BR5 min-, min, min+) | Tiền đề: CB2026021 có HD-2024-030 (01/10/2024 – 30/09/2026) và HD-2026-045 "Chưa có hiệu lực" (01/10/2026 – 30/09/2028); khôi phục dữ liệu trước Lần 3.<br>1. Mở HD-2026-045, nhấn "Sửa hợp đồng".<br>2. Sửa Ngày hiệu lực (và Ngày hết hạn ở Lần 3), nhấn "Lưu". | Lần 1: `30/09/2026` (trùng ngày hết hạn HĐ cũ), giữ hết hạn `30/09/2028`<br>Lần 2: `01/10/2026`, giữ hết hạn `30/09/2028`<br>Lần 3: `02/10/2026`, hết hạn `01/10/2028` | Lần 1: cảnh báo dữ liệu trùng lặp (E1), không lưu.<br>Lần 2, 3: cập nhật thành công. |
| **TC_UC1.27_04** | HĐ chuyển sang "Còn hiệu lực" trong lúc đang sửa | Bảng QĐ (R2) | Tiền đề: HD-2026-050 có Ngày hiệu lực 26/09/2026.<br>1. Nhấn "Sửa hợp đồng", sửa Nội dung.<br>2. Trước khi lưu, giả lập ngày hệ thống 26/09/2026.<br>3. Nhấn "Lưu". | Nội dung: `Sửa đổi mô tả công việc` | Từ chối lưu vì HĐ không còn "Chưa có hiệu lực" (E1); nội dung HĐ không đổi. |
| **TC_UC1.27_05** | Mở HĐ đã có hiệu lực hoặc hết hiệu lực | Bảng QĐ (R1) | 1. Mở chi tiết HĐ.<br>2. Quan sát nút "Sửa hợp đồng". | Lần 1: `HD-2025-017` "Còn hiệu lực"<br>Lần 2: `HD-2022-011` "Hết hiệu lực" | Nút "Sửa hợp đồng" bị ẩn/vô hiệu hóa, báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." (A1). |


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


**Ràng buộc dữ liệu (Business Rules)**

| Mã | Trường dữ liệu | Ràng buộc | Thông báo khi vi phạm |
| :--- | :--- | :--- | :--- |
| BR1 | Trạng thái HĐ | Chỉ HĐ "Còn hiệu lực" được chấm dứt trước hạn | "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" (A2) |
| BR2 | Ngày chấm dứt trước hạn | Bắt buộc nhập; là ngày tồn tại | "Ngày chấm dứt trước hạn không được để trống" |
| BR3 | Lý do chấm dứt | Bắt buộc nhập (không tính khoảng trắng hai đầu) | "Lý do chấm dứt không được để trống" |
| BR4 | Ngày chấm dứt trước hạn | Nằm trong thời hạn HĐ và trước ngày hết hạn: `Ngày hiệu lực HĐ ≤ Ngày chấm dứt < Ngày hết hạn HĐ` | "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" |
| BR5 | Thông báo bước 10 | Hiển thị khi sau chấm dứt nhân sự không còn HĐ nào "Còn hiệu lực" hoặc "Chờ gia hạn" | – |


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.28: CHẤM DỨT HỢP ĐỒNG LAO ĐỘNG TRƯỚC HẠN

*Phụ trách: Ngô Đức Nam Khánh (2351060452)*

**a) Phân tích đặc tả và lựa chọn kỹ thuật**

| Chi tiết trong đặc tả | Đặc điểm của chi tiết | Kỹ thuật áp dụng |
| :--- | :--- | :--- |
| Bước 3, 5, 6, 10 và A1, A2: trạng thái HĐ (BR1), dữ liệu biểu mẫu (BR2–BR4), xác nhận/hủy, còn HĐ khác hay không (BR5) cùng quyết định kết quả | Nhiều điều kiện logic cùng quyết định hành động | Bảng quyết định |
| Bước 3, 8 và A2: HĐ có các trạng thái Chưa có hiệu lực / Còn hiệu lực / Chờ gia hạn / Hết hiệu lực; sự kiện "Chấm dứt trước hạn" chỉ hợp lệ từ "Còn hiệu lực" | Đối tượng có trạng thái và sự kiện chuyển | Sơ đồ chuyển trạng thái |
| BR4: `Ngày hiệu lực HĐ ≤ Ngày chấm dứt < Ngày hết hạn HĐ` | Miền ngày có thứ tự, có cận dưới và cận trên | Phân tích giá trị biên |
| BR2, BR3: có nhập / để trống | Tập giá trị không có thứ tự, chỉ chia lớp chấp nhận / từ chối | Phân vùng tương đương (lớp "để trống" ở TC_UC1.28_02 Lần 1, 2) |

**b) Bảng quyết định**

- **C1:** HĐ đang "Còn hiệu lực" (bước 3, BR1). **C2:** Ngày chấm dứt và Lý do chấm dứt đã nhập hợp lệ (bước 5, BR2–BR4). **C3:** Phòng TCCB xác nhận tại hộp thoại (bước 7). **C4:** Đây là HĐ còn hiệu lực duy nhất của nhân sự (bước 10).
- **A1:** Không cho phép "Chấm dứt trước hạn", hiển thị thông báo (A2). **A2:** Báo lỗi dữ liệu, không cập nhật. **A3:** Đóng hộp thoại, không cập nhật (A1). **A4:** HĐ chuyển "Hết hiệu lực", lưu ngày và lý do chấm dứt, cập nhật trạng thái hợp đồng của nhân sự. **A5:** Hiển thị thông báo xem xét UC 1.33 "Đánh dấu thôi việc nhân sự".

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | T | F |
| Hành động | A1 | A2 | A3 | A4, A5 | A4 |
| Ca kiểm thử | TC_04 | TC_02 | TC_03 | TC_01 | TC_05 |

*Kiểm tra đầy đủ:* R1 = 8, R2 = 4, R3 = 2, R4 = 1, R5 = 1 → tổng 16 = 2⁴.

**c) Bảng chuyển trạng thái**

| Mã | Trạng thái hiện tại | Sự kiện | Trạng thái kế tiếp |
| :--- | :--- | :--- | :--- |
| T1 | Còn hiệu lực | Chấm dứt trước hạn, xác nhận | Hết hiệu lực |
| T2 | Còn hiệu lực | Chấm dứt trước hạn, chọn "Hủy" | Còn hiệu lực |
| T3 | Chưa có hiệu lực | Chấm dứt trước hạn | Không đổi (bị chặn, A2) |
| T4 | Chờ gia hạn | Chấm dứt trước hạn | Không đổi (bị chặn, A2) |
| T5 | Hết hiệu lực | Chấm dứt trước hạn | Không đổi (bị chặn, A2) |

Phủ đủ 2 chuyển hợp lệ (T1, T2) và 3 chuyển không hợp lệ (T3 → T5).

**d) Giá trị biên Ngày chấm dứt trước hạn**

*Ràng buộc sinh ra biên:* BR4 `Ngày hiệu lực HĐ ≤ Ngày chấm dứt < Ngày hết hạn HĐ` là khoảng **nửa mở**: phía dưới dấu `≤` nên chính Ngày hiệu lực hợp lệ, `min` = Ngày hiệu lực; phía trên dấu `<` nên Ngày hết hạn không hợp lệ (chấm dứt đúng ngày hết hạn không còn là "trước hạn"), `max` = Ngày hết hạn − 1 ngày. Miền là ngày lịch, bước nhỏ nhất 1 ngày. Với HD-2025-017 hiệu lực `26/09/2025`, hết hạn `25/09/2027` (24 tháng): `min` = 26/09/2025, `max` = 24/09/2027; từ 26/09/2025 đến 24/09/2027 có 728 ngày nên `nom` = 26/09/2025 + 364 ngày = 25/09/2026. Chỉ có một biến có biên (n = 1); Lý do chấm dứt (BR3) chỉ có / không nên không có biên.

| Ký hiệu | Cách xác định từ BR4 | Ngày chấm dứt | Thuộc miền BR4 | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :---: | :---: | :--- | :--- |
| min- | `min − 1 ngày` | `25/09/2025` | Không | Lỗi BR4 | TC_UC1.28_02 (Lần 3) |
| min | Ngày hiệu lực HĐ | `26/09/2025` | Có | Chấm dứt thành công | TC_UC1.28_01 (Lần 2) |
| min+ | `min + 1 ngày` | `27/09/2025` | Có | Chấm dứt thành công | TC_UC1.28_01 (Lần 3) |
| nom | `min + 728 / 2 ngày` | `25/09/2026` | Có | Chấm dứt thành công | TC_UC1.28_01 (Lần 1) |
| max- | `max − 1 ngày` | `23/09/2027` | Có | Chấm dứt thành công | TC_UC1.28_01 (Lần 4) |
| max | Ngày hết hạn HĐ − 1 ngày | `24/09/2027` | Có | Chấm dứt thành công | TC_UC1.28_01 (Lần 5) |
| max+ | `max + 1 ngày` = Ngày hết hạn HĐ | `25/09/2027` | Không | Lỗi BR4 | TC_UC1.28_02 (Lần 4) |

- Biên thường: 4n + 1 = 5 giá trị (26/09/2025, 27/09/2025, 25/09/2026, 23/09/2027, 24/09/2027). Biên mạnh: 6n = 6 giá trị (25/09/2025, 26/09/2025, 27/09/2025, 23/09/2027, 24/09/2027, 25/09/2027).
- Các biến còn lại giữ giá trị hợp lệ khi thử biên: HD-2025-017 "Còn hiệu lực", Lý do có nhập, xác nhận tại hộp thoại.

**e) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.28_01** | Chấm dứt trước hạn HĐ còn hiệu lực duy nhất, Ngày chấm dứt tại biên hợp lệ | Bảng QĐ (R4), Chuyển trạng thái (T1), BVA (nom, min, min+, max-, max) | Tiền đề: HD-2025-017 "Còn hiệu lực" (26/09/2025 – 25/09/2027) là HĐ còn hiệu lực duy nhất của nhân sự; khôi phục HĐ về "Còn hiệu lực" giữa các lần.<br>1. Mở chi tiết HD-2025-017, nhấn "Chấm dứt trước hạn".<br>2. Nhập Ngày chấm dứt, Lý do, nhấn xác nhận.<br>3. Tại hộp thoại, chọn xác nhận. | Lý do: `Nhân sự xin nghỉ việc theo nguyện vọng`<br>Lần 1: Ngày chấm dứt `25/09/2026`<br>Lần 2: `26/09/2025`<br>Lần 3: `27/09/2025`<br>Lần 4: `23/09/2027`<br>Lần 5: `24/09/2027` | Cả 5 lần: HĐ chuyển "Hết hiệu lực", lưu ngày và lý do chấm dứt; trạng thái hợp đồng của nhân sự được cập nhật; hiển thị thông báo xem xét UC 1.33. |
| **TC_UC1.28_02** | Thông tin trên biểu mẫu chấm dứt bị trống hoặc Ngày chấm dứt ngoài thời hạn HĐ | Bảng QĐ (R2), EP (để trống), BVA (min-, max+) | Như TC_UC1.28_01, nhập theo từng lần rồi nhấn xác nhận. | Lần 1: Ngày chấm dứt trống, Lý do `Chấm dứt theo thỏa thuận`<br>Lần 2: Ngày chấm dứt `25/09/2026`, Lý do trống<br>Lần 3: Ngày chấm dứt `25/09/2025`, Lý do `Chấm dứt theo thỏa thuận`<br>Lần 4: Ngày chấm dứt `25/09/2027`, Lý do `Chấm dứt theo thỏa thuận` | Lần 1, 2: báo lỗi thiếu thông tin ("Ngày chấm dứt trước hạn không được để trống" / "Lý do chấm dứt không được để trống").<br>Lần 3, 4: báo "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn".<br>Mỗi lần không hiển thị hộp thoại xác nhận; HĐ vẫn "Còn hiệu lực". |
| **TC_UC1.28_03** | Hủy tại hộp thoại xác nhận | Bảng QĐ (R3), Chuyển trạng thái (T2) | 1. Như TC_UC1.28_01 bước 1–2.<br>2. Tại hộp thoại, chọn "Hủy".<br>3. Mở lại chi tiết HD-2025-017. | Ngày chấm dứt: `25/09/2026`<br>Lý do: `Nhân sự xin nghỉ việc theo nguyện vọng` | Hộp thoại đóng, không cập nhật (A1); HĐ vẫn "Còn hiệu lực", không có ngày và lý do chấm dứt. |
| **TC_UC1.28_04** | Chấm dứt HĐ không ở trạng thái "Còn hiệu lực" | Bảng QĐ (R1), Chuyển trạng thái (T3, T4, T5) | Tiền đề: CB2026020 có HD-2026-050 "Chưa có hiệu lực" (từ 01/10/2026); CB2026021 có HD-2024-030 "Chờ gia hạn" (hết hạn 30/09/2026); CB2026010 có HD-2022-011 "Hết hiệu lực" (hết hạn 31/12/2024).<br>1. Mở chi tiết từng HĐ, nhấn "Chấm dứt trước hạn". | Lần 1: `HD-2026-050` (Chưa có hiệu lực)<br>Lần 2: `HD-2024-030` (Chờ gia hạn)<br>Lần 3: `HD-2022-011` (Hết hiệu lực) | Mỗi lần không cho phép chấm dứt trước hạn, hiển thị thông báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" (A2, BR1); trạng thái HĐ không đổi. |
| **TC_UC1.28_05** | Chấm dứt một trong hai HĐ còn hiệu lực | Bảng QĐ (R5), Chuyển trạng thái (T1) | Tiền đề: CB2026030 có hai HĐ "Còn hiệu lực" `HD-2025-040` và `HD-2026-012`.<br>1. Như TC_UC1.28_01 với HD-2025-040. | Ngày chấm dứt: `25/09/2026`<br>Lý do: `Chấm dứt theo thỏa thuận` | HD-2025-040 chuyển "Hết hiệu lực", lưu ngày và lý do; HD-2026-012 vẫn "Còn hiệu lực"; không hiển thị thông báo xem xét UC 1.33. |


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


**Ràng buộc dữ liệu (Business Rules)**

| Mã | Trường dữ liệu | Ràng buộc | Thông báo khi vi phạm |
| :--- | :--- | :--- | :--- |
| BR1 | Từ khóa tìm kiếm | So khớp chứa (một phần), không phân biệt hoa thường, trên 5 trường: Họ tên, Mã, CCCD, Email, SĐT; ký tự `%`, `_` được hiểu là ký tự thường | – |
| BR2 | Từ khóa tìm kiếm | Rỗng (sau khi bỏ khoảng trắng hai đầu) → hiển thị toàn bộ danh sách hồ sơ, kể cả hồ sơ "Đã thôi việc" | – |
| BR3 | Kết quả tìm kiếm | Không có hồ sơ nào khớp → danh sách rỗng | "Không tìm thấy hồ sơ phù hợp." |
| BR4 | Danh sách kết quả | Cập nhật ngay khi gõ (real-time), có phân trang | – |


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.29: TÌM KIẾM HỒ SƠ NHÂN SỰ

*Phụ trách: Ngô Quang Tùng (2351170631)*

**a) Phân tích đặc tả và lựa chọn kỹ thuật**

| Chi tiết trong đặc tả | Đặc điểm của chi tiết | Kỹ thuật áp dụng |
| :--- | :--- | :--- |
| Bước 3 và BR1: từ khóa khớp một trong 5 trường Họ tên, Mã, CCCD, Email, SĐT | Tập giá trị không có thứ tự, chia lớp theo trường được khớp | Phân vùng tương đương (V1–V5) |
| Bước 4, BR2, BR3: từ khóa rỗng / không khớp hồ sơ nào | Lớp đầu ra khác nhau (toàn bộ danh sách / thông báo không tìm thấy) | Phân vùng tương đương theo đầu ra (V6, N1) |
| Tác nhân: Phòng TCCB, Phòng TCKT | Tập không thứ tự | Phân vùng tương đương (V7, V8) |
| Bước 4: một ô từ khóa duy nhất, kết quả chỉ phụ thuộc lớp của từ khóa | Không có nhiều điều kiện tổ hợp | Không dùng bảng quyết định |
| UC chỉ đọc dữ liệu, không làm hồ sơ đổi trạng thái | Không có trạng thái và sự kiện chuyển | Không dùng sơ đồ chuyển trạng thái |
| Không có ràng buộc dạng bất đẳng thức (xem mục c) | Không có miền giá trị có thứ tự | Không dùng phân tích giá trị biên |

**b) Phân vùng tương đương**

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Từ khóa tìm kiếm | V1: Khớp Họ tên; V2: Khớp Mã; V3: Khớp CCCD; V4: Khớp Email; V5: Khớp SĐT; V6: Rỗng (hiển thị toàn bộ) | N1: Không khớp hồ sơ nào ("Không tìm thấy hồ sơ phù hợp.") |
| Tác nhân | V7: Phòng TCCB; V8: Phòng TCKT | – |

*Số ca EP yếu:* max(7, 2) = 7 bộ dữ liệu, mỗi lớp của từ khóa một bộ; gộp thành 5 ca (TC_03 gồm V3, V4; TC_05 gồm N1, V6).

**c) Giá trị biên**

Không áp dụng phân tích giá trị biên cho UC này: BR1–BR4 không có ràng buộc nào viết được thành bất đẳng thức. Đặc tả và hệ thống không giới hạn độ dài từ khóa (không có `min`/`max` để lấy biên), các trường được khớp là tập không có thứ tự, và phân trang do hệ thống điều khiển chứ không phải dữ liệu tác nhân nhập trong UC. Ranh giới duy nhất là "độ dài từ khóa = 0" (BR2) so với "≥ 1 ký tự", đã được phủ như hai lớp tương đương V6 và V5 (từ khóa 1 ký tự `0` ở TC_UC1.29_04).

**d) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.29_01** | Tìm kiếm theo họ tên đầy đủ | EP (V1, V7) | 1. Chọn menu "Quản lý Hồ sơ".<br>2. Nhập từ khóa vào ô tìm kiếm.<br>3. Quan sát danh sách. | Từ khóa: `Nguyễn Văn An` | Danh sách có phân trang hiển thị đúng 1 hồ sơ CB2025101 với đủ các cột theo bước 2 luồng chính. |
| **TC_UC1.29_02** | Phòng TCKT tìm kiếm theo Mã nhân sự | EP (V2, V8) | Tiền đề: đăng nhập vai trò Phòng TCKT.<br>Như TC_UC1.29_01, với từ khóa là mã. | Từ khóa: `CB2025103` | Hiển thị đúng 1 hồ sơ Lê Văn Cường. |
| **TC_UC1.29_03** | Tìm kiếm theo số CCCD và theo Email | EP (V3, V4) | Như TC_UC1.29_01, lần lượt với từ khóa là CCCD, email. | Lần 1: `034088034567` (CCCD)<br>Lần 2: `dung.pt@tlu.edu.vn` (Email) | Lần 1: hiển thị đúng hồ sơ CB2025103 Lê Văn Cường.<br>Lần 2: hiển thị hồ sơ CB2025104 Phạm Thị Dung, dù cột Email không có trên danh sách. |
| **TC_UC1.29_04** | Tìm theo SĐT, kết quả cập nhật khi gõ | EP (V5) | 1. Chọn menu "Quản lý Hồ sơ".<br>2. Gõ dần từng ký tự SĐT, không nhấn Enter.<br>3. Quan sát danh sách sau mỗi ký tự. | Gõ dần: `0`, `09`, `091`, `0912` | Danh sách tự cập nhật sau mỗi ký tự (real-time); sau `0912` chỉ còn hồ sơ CB2025101. |
| **TC_UC1.29_05** | Từ khóa không khớp, sau đó xóa trắng ô tìm kiếm | EP (N1, V6) | 1. Như TC_UC1.29_01, với từ khóa không tồn tại.<br>2. Xóa hết nội dung ô tìm kiếm.<br>3. Quan sát danh sách sau mỗi bước. | Lần 1: `Trịnh Xuân Quang`<br>Lần 2: *(rỗng)* | Lần 1: danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp."<br>Lần 2: hiển thị toàn bộ 9 hồ sơ, kể cả hồ sơ "Đã thôi việc" CB2025105. |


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


**Ràng buộc dữ liệu (Business Rules)**

| Mã | Trường dữ liệu | Ràng buộc | Thông báo khi vi phạm |
| :--- | :--- | :--- | :--- |
| BR1 | Trường bắt buộc chung (Họ tên, Ngày sinh, Giới tính, CCCD, Quê quán, Địa chỉ, Email, SĐT, ảnh chân dung và các tab gia đình, ngân hàng, công tác, Đảng/Đoàn, học vấn, bằng cấp, chứng chỉ, lương) | Bắt buộc nhập; Mã số thuế, Số BHXH, Số BHYT không bắt buộc | Thông báo theo trường, ví dụ "Họ tên không được để trống"; đánh dấu tab chứa trường (E1) |
| BR2 | CCCD | Chỉ gồm chữ số, đúng 12 chữ số: `12 ≤ số chữ số ≤ 12` | "Số CCCD phải gồm đúng 12 chữ số" (E1) |
| BR3 | Email | Đúng định dạng `tên@tên-miền` | "Email không hợp lệ" (E1) |
| BR4 | SĐT liên hệ | Chỉ gồm chữ số và các ký tự `+ - ( )`, khoảng trắng | "Số điện thoại không hợp lệ (chỉ được nhập số)" (E1) |
| BR5 | Các trường ngày | Là ngày tồn tại trên lịch | "Ngày không hợp lệ" (E1) |
| BR6 | Quá trình công tác | `Ngày kết thúc > Ngày bắt đầu` | "Ngày kết thúc phải sau ngày bắt đầu" (E1) |
| BR7 | Chứng chỉ | `Ngày hết hạn ≥ Ngày cấp` | "Ngày hết hạn phải sau ngày cấp" (E1) |
| BR8 | Trường mở rộng khi chọn "Người nước ngoài" | Bắt buộc đủ 7 trường: Số Visa, Ngày hết hạn Visa, Số Hộ chiếu, Ngày hết hạn Hộ chiếu, Số GPLĐ, Ngày hết hạn GPLĐ, PDF GPLĐ | Thông báo theo trường, ví dụ "Số Visa không được để trống" (E1) |
| BR9 | File Excel (A1) | Định dạng `.xlsx`, đúng cấu trúc cột của file mẫu; mỗi dòng thỏa BR1–BR7 | Báo định dạng file không hợp lệ hoặc liệt kê dòng/cột lỗi (E1) |


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.31: THÊM MỚI HỒ SƠ NHÂN SỰ

*Phụ trách: Ngô Quang Tùng (2351170631)*

**a) Phân tích đặc tả và lựa chọn kỹ thuật**

| Chi tiết trong đặc tả | Đặc điểm của chi tiết | Kỹ thuật áp dụng |
| :--- | :--- | :--- |
| Bước 3 (mở rộng người nước ngoài), bước 4 và E1: chọn/không chọn "Người nước ngoài" (BR8) kết hợp với các trường chung (BR1–BR7) quyết định lưu hay báo lỗi | Nhiều điều kiện logic cùng quyết định hành động | Bảng quyết định |
| A1 bước 4, BR9: định dạng file, cấu trúc cột, dữ liệu từng dòng | Tập giá trị không có thứ tự, chia lớp chấp nhận / từ chối | Phân vùng tương đương |
| BR3, BR4, BR5: đúng / sai định dạng Email, SĐT, ngày tồn tại | Tập không thứ tự | Phân vùng tương đương (lớp sai ở TC_UC1.31_03 Lần 2, TC_UC1.31_05 Lần 2) |
| BR2: `12 ≤ số chữ số CCCD ≤ 12` | Miền có thứ tự (độ dài), cận dưới trùng cận trên | Phân tích giá trị biên |
| BR6: `Ngày kết thúc > Ngày bắt đầu`; BR7: `Ngày hết hạn ≥ Ngày cấp` | Miền ngày có thứ tự, chỉ có một cận | Phân tích giá trị biên một phía |
| Hồ sơ mới chỉ được gán trạng thái mặc định "Chưa hợp đồng", "Đang chờ xét" (bước 6), UC không có sự kiện chuyển | Không có trạng thái và sự kiện chuyển trong phạm vi UC | Không dùng sơ đồ chuyển trạng thái |

**b) Bảng quyết định (luồng chính, người nước ngoài)**

- **C1:** Có chọn "Người nước ngoài". **C2:** Các trường bắt buộc chung (mọi tab, kể cả ảnh chân dung) đầy đủ, hợp lệ (BR1–BR7). **C3:** Các trường mở rộng (Visa, Hộ chiếu, GPLĐ và PDF GPLĐ) đầy đủ, hợp lệ (BR8).
- **A1:** Cảnh báo, đánh dấu tab thiếu/sai, không cho lưu (E1). **A2:** Lưu hồ sơ, sinh Mã cán bộ, gán "Chưa hợp đồng", "Đang chờ xét", ghi lịch sử, thông báo thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | – | F | T | T |
| C2 | F | T | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A1 | A2 |
| Ca kiểm thử | TC_03 | TC_01 | TC_02 | TC_02 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → tổng 8 = 2³.

**c) Phân vùng tương đương cho luồng nhập từ Excel (A1)**

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Định dạng, cấu trúc file | V1: .xlsx, đủ và đúng tên cột như file mẫu | N1: File khác .xlsx (.csv, .docx) hoặc thiếu/sai tên cột |
| Dữ liệu từng dòng | V2: Đủ trường bắt buộc, hợp lệ logic | N2: Thiếu trường bắt buộc hoặc sai logic ở ít nhất 1 dòng |

**d) Giá trị biên**

*Ràng buộc sinh ra biên:* Có ba ràng buộc có thứ tự.

- **BR2** `12 ≤ số chữ số CCCD ≤ 12` là khoảng **đóng** trên miền số nguyên (đếm chữ số), bước 1 chữ số, với `min` = `max` = 12. Vì miền chỉ có một phần tử nên `min+` (13) và `max-` (11) rơi ra ngoài miền, trùng với `max+` và `min-`; `nom` cũng chính là 12. Còn lại ba giá trị: 11, 12, 13.
- **BR6** `Ngày kết thúc > Ngày bắt đầu` là khoảng **mở** (dấu `>` nên hai ngày bằng nhau không hợp lệ), bước 1 ngày. Với Ngày bắt đầu `01/09/2008`: `min` = 01/09/2008 + 1 ngày = 02/09/2008, `min-` = 01/09/2008, `min+` = 03/09/2008.
- **BR7** `Ngày hết hạn ≥ Ngày cấp` là khoảng **đóng** (dấu `≥` nên hai ngày bằng nhau hợp lệ), bước 1 ngày. Với Ngày cấp `10/05/2024`: `min` = 10/05/2024, `min-` = 09/05/2024, `min+` = 11/05/2024.
- BR6, BR7 chỉ có cận dưới: đặc tả không giới hạn Ngày kết thúc công tác hay Ngày hết hạn chứng chỉ muộn nhất là bao nhiêu, nên cận trên là biên mở, không có `max-`, `max`, `max+` và không tính được `nom`; không tự đặt giới hạn. Họ tên, Email, SĐT, Giới tính, file đính kèm (BR1, BR3, BR4, BR8) không có thứ tự nên không có biên.

| Ký hiệu | Cách xác định | Giá trị | Thuộc miền | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :---: | :---: | :--- | :--- |
| min- (BR2) | `min − 1` | CCCD 11 số `00108501239` | Không | Lỗi BR2 | TC_UC1.31_03 (Lần 2) |
| min = nom = max (BR2) | Cận dưới = cận trên của BR2 | CCCD 12 số `001085012399` | Có | Lưu thành công | TC_UC1.31_01 |
| max+ (BR2) | `max + 1` | CCCD 13 số `0010850123990` | Không | Lỗi BR2 | TC_UC1.31_03 (Lần 4) |
| min- (BR6) | Bằng Ngày bắt đầu | `01/09/2008` – `01/09/2008` | Không | Lỗi BR6 | TC_UC1.31_03 (Lần 5) |
| min (BR6) | Ngày bắt đầu + 1 ngày | `01/09/2008` – `02/09/2008` | Có | Lưu thành công | TC_UC1.31_01 |
| min+ (BR6) | `min + 1 ngày` | `01/09/2008` – `03/09/2008` | Có | Lưu thành công | TC_UC1.31_02 (Lần 2) |
| min- (BR7) | Ngày cấp − 1 ngày | Cấp `10/05/2024`, hết hạn `09/05/2024` | Không | Lỗi BR7 | TC_UC1.31_03 (Lần 6) |
| min (BR7) | Bằng Ngày cấp | Cấp `10/05/2024`, hết hạn `10/05/2024` | Có | Lưu thành công | TC_UC1.31_01 |
| min+ (BR7) | `min + 1 ngày` | Cấp `10/05/2024`, hết hạn `11/05/2024` | Có | Lưu thành công | TC_UC1.31_02 (Lần 2) |

- Không biến nào có đủ năm giá trị `min, min+, nom, max-, max` nên công thức 4n + 1 / 6n không áp dụng nguyên dạng: BR2 suy biến còn 3 giá trị (1 hợp lệ, 2 không hợp lệ), BR6 và BR7 mỗi ràng buộc 3 giá trị một phía; tổng 9 giá trị.
- Các biến còn lại giữ giá trị hợp lệ khi thử biên: dữ liệu như TC_UC1.31_01, chỉ thay đúng trường đang thử.

**e) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.31_01** | Thêm mới hồ sơ với đầy đủ thông tin hợp lệ | Bảng QĐ (R2), BVA (BR2 min = max; BR6 min; BR7 min) | 1. Tại màn hình danh sách, nhấn "Thêm mới".<br>2. Nhập đủ các tab, không chọn "Người nước ngoài".<br>3. Nhấn "Lưu". | Họ tên: `Lê Hoàng Long`<br>Ngày sinh: `15/05/1985`<br>CCCD: `001085012399`<br>Email: `long.lh@tlu.edu.vn`<br>SĐT: `0987650001`<br>Công tác: `Trường ĐH Bách khoa Hà Nội`, từ `01/09/2008` đến `02/09/2008`<br>Chứng chỉ: cấp `10/05/2024`, hết hạn `10/05/2024`<br>Ảnh: `chan_dung.jpg`<br>Bằng: `bang_ths.pdf` | Báo thành công; sinh mã `CB2026015`; Trạng thái hợp đồng "Chưa hợp đồng", Trạng thái làm việc "Đang chờ xét"; lịch sử ghi nhận việc tạo hồ sơ. |
| **TC_UC1.31_02** | Thêm mới nhân sự người nước ngoài: thiếu rồi đủ trường mở rộng | Bảng QĐ (R3, R4), BVA (BR6 min+; BR7 min+) | 1. Như TC_UC1.31_01, bước 1–2.<br>2. Chọn "Người nước ngoài", nhập trường mở rộng theo Lần 1, nhấn "Lưu".<br>3. Bổ sung theo Lần 2, nhấn "Lưu". | Họ tên: `Anna Müller`, CCCD: `276090012301`<br>Công tác: từ `01/09/2008` đến `03/09/2008`<br>Chứng chỉ: cấp `10/05/2024`, hết hạn `11/05/2024`<br>Lần 1: Số Visa *(trống)*, PDF GPLĐ *(không tải)*<br>Lần 2: Visa `VN2026777`, Hộ chiếu `C7654321`, GPLĐ `LD-2026-101` (cùng hết hạn `30/06/2028`), File `gpld_anna.pdf` | Sau khi chọn, hiển thị thêm 7 trường bắt buộc mở rộng.<br>Lần 1: cảnh báo, đánh dấu tab chứa thông tin người nước ngoài, không lưu (E1).<br>Lần 2: lưu thành công, hồ sơ "Đang chờ xét", "Chưa hợp đồng". |
| **TC_UC1.31_03** | Thiếu thông tin bắt buộc chung, sai định dạng hoặc thời gian mâu thuẫn | Bảng QĐ (R1), EP, BVA (BR2 min-, max+; BR6 min-; BR7 min-) | Như TC_UC1.31_01, thay giá trị dưới đây rồi nhấn "Lưu". | Lần 1: Họ tên *(trống)*, không tải ảnh chân dung<br>Lần 2: CCCD `00108501239` (11 số), Email `long.lh@`<br>Lần 3: Công tác từ `01/09/2026` đến `01/07/2008`<br>Lần 4: CCCD `0010850123990` (13 số)<br>Lần 5: Công tác từ `01/09/2008` đến `01/09/2008`<br>Lần 6: Chứng chỉ cấp `10/05/2024`, hết hạn `09/05/2024` | Mỗi lần: cảnh báo trường thiếu/sai, đánh dấu đúng tab chứa trường đó, không lưu, quay lại bước nhập (E1).<br>Lần 2, 4: "Số CCCD phải gồm đúng 12 chữ số"; Lần 3, 5: "Ngày kết thúc phải sau ngày bắt đầu"; Lần 6: "Ngày hết hạn phải sau ngày cấp". |
| **TC_UC1.31_04** | Nhập từ Excel theo file mẫu hợp lệ | EP (V1, V2) | 1. Chọn "Thêm mới từ Excel".<br>2. Tải file mẫu, điền 3 dòng hợp lệ.<br>3. Tải lên file, nhấn "Lưu". | File: `ds_3_nhansu.xlsx` (CCCD `001086012301` → `001086012303`) | Màn hình có liên kết tải file mẫu; tạo 3 hồ sơ mã CB2026015 → CB2026017, đều "Chưa hợp đồng", "Đang chờ xét"; báo thành công. |
| **TC_UC1.31_05** | Nhập từ Excel với file hoặc dữ liệu không hợp lệ | EP (N1, N2) | 1. Chọn "Thêm mới từ Excel".<br>2. Lần lượt tải lên từng file dưới đây. | Lần 1: `ds_nhansu.csv`<br>Lần 2: `ds_5_thieu.xlsx` (dòng 3 trống Email, dòng 5 Ngày sinh `31/02/1990`) | Lần 1: báo định dạng file không hợp lệ. Lần 2: báo lỗi dòng 3, dòng 5. Không tạo hồ sơ nào, quay lại bước 3 của A1 (E1). |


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


**Ràng buộc dữ liệu (Business Rules)**

| Mã | Trường dữ liệu | Ràng buộc | Thông báo khi vi phạm |
| :--- | :--- | :--- | :--- |
| BR1 | Trạng thái làm việc | Khác "Đã thôi việc" | "Nhân sự này đã được đánh dấu thôi việc trước đó." (E1) |
| BR2 | Chức vụ | Nhân sự không giữ chức vụ quản lý (Trưởng khoa, Trưởng bộ môn...) | "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." (E2) |
| BR3 | Ngày thôi việc | Bắt buộc nhập; là ngày tồn tại trên lịch | "Ngày thôi việc không được để trống" / "Ngày thôi việc không hợp lệ" |
| BR4 | Lý do thôi việc | Độ dài (không tính khoảng trắng hai đầu) từ 1 đến 1000 ký tự: `1 ≤ độ dài ≤ 1000` | "Lý do thôi việc không được để trống" / "Lý do thôi việc không được quá 1000 ký tự" |
| BR5 | Lý do thanh lý hợp đồng trước hạn | Chỉ yêu cầu khi nhân sự có HĐ "Còn hiệu lực" (A1); khi đó `1 ≤ độ dài ≤ 1000` | "Lý do thanh lý hợp đồng trước hạn không được để trống" / "Lý do thanh lý hợp đồng không được quá 1000 ký tự" |
| BR6 | Hợp đồng "Chờ gia hạn" | Không tính là còn hiệu lực (không hỏi lý do thanh lý) nhưng vẫn chuyển "Hết hiệu lực" khi thôi việc | – |


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.33: ĐÁNH DẤU THÔI VIỆC NHÂN SỰ

*Phụ trách: Ngô Quang Tùng (2351170631)*

**a) Phân tích đặc tả và lựa chọn kỹ thuật**

| Chi tiết trong đặc tả | Đặc điểm của chi tiết | Kỹ thuật áp dụng |
| :--- | :--- | :--- |
| Bước 1, 2, 4 và A1, E1, E2, E3: BR1, BR2, trạng thái hợp đồng (Còn hiệu lực / Chờ gia hạn / khác, BR6) và xác nhận/hủy cùng quyết định hành động | Nhiều điều kiện logic cùng quyết định hành động, một điều kiện có 3 giá trị | Bảng quyết định (bảng tổng quát) |
| BR4, BR5: `1 ≤ độ dài ≤ 1000` ký tự | Miền có thứ tự (số ký tự), có cận dưới và cận trên cụ thể | Phân tích giá trị biên |
| BR3: Ngày thôi việc trống / không tồn tại / tồn tại; đặc tả không ràng buộc thứ tự với ngày nào khác | Tập giá trị không có thứ tự, chỉ chia lớp chấp nhận / từ chối | Phân vùng tương đương (không có biên) |
| Bước 4–5: nhân sự "Đang công tác" → "Đã thôi việc", HĐ → "Hết hiệu lực", tài khoản → "Bị khóa" | Có thay đổi trạng thái nhưng chỉ do một sự kiện duy nhất, các nhánh đã nằm trong bảng quyết định; chuyển ngược bị chặn ở E1 | Không lập sơ đồ chuyển trạng thái riêng |

**b) Bảng quyết định**

- **C1:** Trạng thái làm việc khác "Đã thôi việc" (BR1). **C2:** Nhân sự không giữ chức vụ quản lý (BR2). **C3:** Trạng thái hợp đồng: CL "Còn hiệu lực" / CG "Chờ gia hạn" / K khác. **C4:** Phòng TCCB xác nhận (không chọn "Hủy").
- **A1:** Vô hiệu hóa nút hoặc cảnh báo "Nhân sự này đã được đánh dấu thôi việc trước đó." (E1). **A2:** Chặn, báo "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." (E2). **A3:** Quay lại danh sách, không đổi dữ liệu (E3). **A4:** Cảnh báo thanh lý hợp đồng trước hạn, yêu cầu lý do thanh lý (A1). **A5:** Hợp đồng → "Hết hiệu lực". **A6:** "Đã thôi việc", gỡ khỏi đơn vị, khóa tài khoản liên kết.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T |
| C2 | – | F | T | T | T | T |
| C3 | – | – | – | CL | CG | K |
| C4 | – | – | F | T | T | T |
| Hành động | A1 | A2 | A3 | A4, A5, A6 | A5, A6 | A6 |
| Ca kiểm thử | TC_04 | TC_04 | TC_05 | TC_02 | TC_03 | TC_01 |

*Kiểm tra đầy đủ* (`–` ở C3 tính ×3): R1 = 12, R2 = 6, R3 = 3, R4 = R5 = R6 = 1 → tổng 24 = 2 × 2 × 3 × 2.

**c) Phân vùng tương đương cho dữ liệu nhập**

| Điều kiện | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Ngày thôi việc (BR3) | V1: Ngày tồn tại, đúng định dạng | N1: Để trống hoặc ngày không tồn tại |
| Lý do thôi việc (BR4) | V2: 1–1000 ký tự | N2: Để trống; N4: Dài hơn 1000 ký tự |
| Lý do thanh lý hợp đồng, chỉ ở A1 (BR5) | V3: 1–1000 ký tự | N3: Để trống; N5: Dài hơn 1000 ký tự |

**d) Giá trị biên độ dài Lý do thôi việc và Lý do thanh lý**

*Ràng buộc sinh ra biên:* BR4 và BR5 cùng dạng `1 ≤ độ dài ≤ 1000`. Đây là khoảng **đóng** (dấu `≤` nên 1 và 1000 đều hợp lệ) trên miền **số nguyên** (đếm ký tự sau khi bỏ khoảng trắng hai đầu), bước nhỏ nhất là 1 ký tự. Do đó `min` = 1 (cận dưới đến từ "bắt buộc nhập": 0 ký tự là để trống), `max` = 1000, `nom` = ⌊(1 + 1000) / 2⌋ = 500. Có hai biến có biên (n = 2): Lý do thôi việc (BR4) và Lý do thanh lý (BR5, chỉ xuất hiện ở A1). Ngày thôi việc (BR3) chỉ có lớp tồn tại / không tồn tại, đặc tả không so sánh nó với ngày nào khác nên không có biên. Chuỗi dài trong bảng là chữ `a` lặp đúng số ký tự ghi kèm.

| Ký hiệu | Cách xác định từ BR4 / BR5 | Độ dài | Thuộc miền | Kết quả mong đợi | Ca kiểm thử (BR4 – Lý do thôi việc) | Ca kiểm thử (BR5 – Lý do thanh lý) |
| :--- | :--- | :---: | :---: | :--- | :--- | :--- |
| min- | `min − 1` | 0 | Không | Lỗi "không được để trống" | TC_UC1.33_05 (Lần 2) | TC_UC1.33_02 (Lần 1) |
| min | Cận dưới | 1 | Có | Thôi việc thành công | TC_UC1.33_01 (Lần 2) | TC_UC1.33_02 (Lần 4) |
| min+ | `min + 1` | 2 | Có | Thôi việc thành công | TC_UC1.33_01 (Lần 3) | TC_UC1.33_02 (Lần 5) |
| nom | `⌊(min + max) / 2⌋ = ⌊(1 + 1000) / 2⌋` | 500 | Có | Thôi việc thành công | TC_UC1.33_02 (Lần 6) | TC_UC1.33_02 (Lần 6) |
| max- | `max − 1` | 999 | Có | Thôi việc thành công | TC_UC1.33_01 (Lần 4) | TC_UC1.33_02 (Lần 7) |
| max | Cận trên | 1000 | Có | Thôi việc thành công | TC_UC1.33_01 (Lần 5) | TC_UC1.33_02 (Lần 8) |
| max+ | `max + 1` | 1001 | Không | Lỗi "không được quá 1000 ký tự" | TC_UC1.33_05 (Lần 3) | TC_UC1.33_02 (Lần 3) |

- Biên thường: 4n + 1 = 9 giá trị (BR4: 1, 2, 999, 1000; BR5: 1, 2, 999, 1000; bộ nom 500–500 ở TC_UC1.33_02 Lần 6). Biên mạnh: 6n = 12 giá trị, thêm 0 và 1001 cho mỗi biến.
- Các biến còn lại giữ giá trị hợp lệ khi thử biên: Ngày thôi việc `30/09/2026`; khi thử BR5, Lý do thôi việc giữ `Định cư nước ngoài`; khi thử BR4 ở TC_UC1.33_01, nhân sự không có HĐ "Còn hiệu lực" nên BR5 không áp dụng.

**e) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.33_01** | Thôi việc nhân sự có hợp đồng đã hết hiệu lực, Lý do tại biên hợp lệ | Bảng QĐ (R6), EP (V1, V2), BVA (BR4 min, min+, max-, max) | Tiền đề: CB2025108 "Đang công tác" tại Bộ môn Tin học, không chức vụ, HĐ "Hết hiệu lực"; khôi phục hồ sơ, tài khoản giữa các lần.<br>1. Chọn "Đánh dấu thôi việc" tại CB2025108.<br>2. Nhập ngày, lý do thôi việc.<br>3. Xác nhận. | Ngày thôi việc: `30/09/2026`<br>Lần 1: Lý do `Chuyển công tác theo nguyện vọng`<br>Lần 2 (1 ký tự): `N`<br>Lần 3 (2 ký tự): `NV`<br>Lần 4: chuỗi 999 ký tự<br>Lần 5: chuỗi 1000 ký tự | Cả 5 lần: không hiện cảnh báo thanh lý. "Đã thôi việc", gỡ khỏi Bộ môn Tin học, HĐ vẫn "Hết hiệu lực", tài khoản liên kết "Bị khóa"; lý do lưu đúng, đủ độ dài. |
| **TC_UC1.33_02** | Thôi việc khi hợp đồng còn hiệu lực, Lý do thanh lý trống, quá dài và tại biên hợp lệ | Bảng QĐ (R4), EP (V3, N3, N5), BVA (BR5 min-, min, min+, nom, max-, max, max+; BR4 nom) | Tiền đề: CB2025107 có HĐ "Còn hiệu lực" đến 31/12/2027; khôi phục hồ sơ, HĐ, tài khoản sau mỗi lần thành công.<br>1. Chọn "Đánh dấu thôi việc" tại CB2025107.<br>2. Nhập ngày, lý do thôi việc, lý do thanh lý theo Lần 1, xác nhận.<br>3. Lặp lại bước 1–2 với từng lần tiếp theo. | Ngày thôi việc: `30/09/2026`<br>Lý do thôi việc: `Định cư nước ngoài` (trừ Lần 6)<br>Lần 1: Lý do thanh lý *(trống)*<br>Lần 2: Lý do thanh lý `Thỏa thuận chấm dứt HĐ trước hạn`<br>Lần 3: Lý do thanh lý chuỗi 1001 ký tự<br>Lần 4 (1 ký tự): `T`<br>Lần 5 (2 ký tự): `TT`<br>Lần 6: Lý do thôi việc và Lý do thanh lý đều là chuỗi 500 ký tự<br>Lần 7: Lý do thanh lý chuỗi 999 ký tự<br>Lần 8: Lý do thanh lý chuỗi 1000 ký tự | Mỗi lần hiện cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." (A1).<br>Lần 1: không cho xác nhận, báo "Lý do thanh lý hợp đồng trước hạn không được để trống"; Lần 3: báo "Lý do thanh lý hợp đồng không được quá 1000 ký tự"; ở hai lần này HĐ vẫn "Còn hiệu lực", vẫn "Đang công tác".<br>Lần 2, 4–8: HĐ "Hết hiệu lực", "Đã thôi việc", tài khoản "Bị khóa". |
| **TC_UC1.33_03** | Thôi việc khi hợp đồng "Chờ gia hạn" | Bảng QĐ (R5) | Tiền đề: CB2025102 có HĐ "Chờ gia hạn".<br>Như TC_UC1.33_01, với CB2025102. | Ngày thôi việc: `30/09/2026`<br>Lý do: `Không có nhu cầu ký tiếp` | Không hiện cảnh báo thanh lý; HĐ "Hết hiệu lực", "Đã thôi việc", gỡ khỏi Khoa CNTT, tài khoản "Bị khóa". |
| **TC_UC1.33_04** | Nhân sự đã thôi việc hoặc đang giữ chức vụ Trưởng khoa | Bảng QĐ (R1, R2) | Tiền đề: CB2025101 là Trưởng khoa Khoa CNTT.<br>1. Tại danh sách, chọn "Đánh dấu thôi việc" tại nhân sự.<br>2. Với Lần 2: nhập ngày, lý do thôi việc, xác nhận. | Lần 1: `CB2025105` ("Đã thôi việc")<br>Lần 2: `CB2025101`, Ngày `30/09/2026`, Lý do `Nghỉ hưu` | Lần 1: nút bị vô hiệu hóa hoặc báo "Nhân sự này đã được đánh dấu thôi việc trước đó." (E1).<br>Lần 2: chặn, báo "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." (E2); vẫn "Đang công tác", tài khoản "Hoạt động". |
| **TC_UC1.33_05** | Ngày/lý do thôi việc không hợp lệ hoặc hủy tại bước xác nhận | Bảng QĐ (R3), EP (N1, N2, N4), BVA (BR4 min-, max+) | 1. Chọn "Đánh dấu thôi việc" tại CB2025108, nhập dữ liệu dưới đây.<br>2. Lần 1–3: xác nhận; Lần 4: chọn "Hủy".<br>3. Mở lại hồ sơ. | Lần 1: Ngày `31/09/2026`, Lý do `Nghỉ việc`<br>Lần 2: Ngày `30/09/2026`, Lý do *(trống)*<br>Lần 3: Ngày `30/09/2026`, Lý do chuỗi 1001 ký tự<br>Lần 4: Ngày `30/09/2026`, Lý do `Nghỉ việc` | Lần 1: báo "Ngày thôi việc không hợp lệ"; Lần 2: báo "Lý do thôi việc không được để trống"; Lần 3: báo "Lý do thôi việc không được quá 1000 ký tự"; ba lần này không cập nhật trạng thái.<br>Lần 4: quay lại danh sách nhân sự (E3).<br>Trạng thái, đơn vị, hợp đồng, tài khoản không đổi. |

