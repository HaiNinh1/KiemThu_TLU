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


**Đặc tả chi tiết chức năng**

- *Mục đích nghiệp vụ:* ghi nhận một hợp đồng lao động mới (ký lần đầu hoặc ký tiếp khi hợp đồng cũ sắp hết hạn) cho nhân sự đã có hồ sơ; hợp đồng mới quyết định trạng thái hợp đồng của nhân sự và là đối tượng của các UC chỉnh sửa (UC 1.27), chấm dứt trước hạn (UC 1.28) và thôi việc (UC 1.33).
- *Phạm vi:* mỗi lần tạo **một** hợp đồng cho **một** nhân sự. Các tham số của loại hợp đồng (thời hạn tối thiểu / tối đa, số lần gia hạn tối đa, thoiGianChoGiaHan) đọc từ cấu hình loại hợp đồng (UC 4.20), người dùng không nhập. Trạng thái hợp đồng mới do hệ thống gán, người dùng không chọn.
- *Thứ tự xử lý:* (1) bước 4: kiểm tra Mã nhân sự và trạng thái hợp đồng của nhân sự (BR1, BR2) → (2) bước 6: kiểm tra số lần ký của loại hợp đồng đã chọn (BR3) → (3) bước 8: kiểm tra trường bắt buộc, Ngày ký và thời gian hợp đồng (BR4–BR7) → (4) bước 10: xác định trạng thái hợp đồng mới (BR8), lưu. Gặp lỗi ở bước nào thì dừng ở bước đó và chỉ báo lỗi đầu tiên (BR9).

*Các trường dữ liệu đầu vào (biểu mẫu "Thêm mới hợp đồng"):*

| STT | Trường | Kiểu / cách nhập | Bắt buộc | Miền giá trị, định dạng | Mặc định | Ví dụ hợp lệ | Quy tắc |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| 1 | Mã nhân sự | Chuỗi ký tự | Có | Mã của hồ sơ nhân sự đã tồn tại; trạng thái hợp đồng của nhân sự là "Chưa hợp đồng", "Chờ gia hạn", hoặc "Còn hiệu lực" với `0 ≤ số ngày còn lại ≤ thoiGianChoGiaHan` | Trống | `CB2026101` | BR1, BR2 |
| 2 | Loại hợp đồng | Danh sách chọn | Có | Các loại hợp đồng đã cấu hình ở UC 4.20; loại dùng trong kiểm thử: L1 `Hợp đồng xác định thời hạn` (thời hạn 12–36 tháng, gia hạn tối đa 1 lần, thoiGianChoGiaHan = 30 ngày – giả định) | Chưa chọn | `Hợp đồng xác định thời hạn` | BR3, BR4 |
| 3 | Số HĐ | Chuỗi ký tự | Có | Không trùng số của hợp đồng đã có | Trống | `HĐ-2026-101` | BR6 |
| 4 | Ngày ký | Ngày `dd/mm/yyyy` | Có | Ngày hợp lệ, `≤ hôm nay` | Trống | `25/09/2026` | BR6, BR7 |
| 5 | Ngày hiệu lực | Ngày `dd/mm/yyyy` | Có | Ngày hợp lệ, `> Ngày kết thúc HĐ cũ` (nếu nhân sự đã có HĐ) | Trống | `11/10/2026` | BR5, BR6, BR8 |
| 6 | Ngày hết hạn | Ngày `dd/mm/yyyy` | Có | `Ngày hiệu lực + min tháng − 1 ngày ≤ Ngày hết hạn ≤ Ngày hiệu lực + max tháng − 1 ngày` của loại đã chọn | Trống | `10/10/2028` (24 tháng) | BR4, BR6 |
| 7 | Đơn vị công tác theo hợp đồng | Chọn trên cây cơ cấu tổ chức | Có | Đơn vị đã tồn tại, "Đang hoạt động" (giả định) | Trống | `Khoa Công nghệ thông tin` | BR6 |
| 8 | Nội dung hợp đồng | Rich text editor | Không (giả định) | Tự do: điều khoản, mô tả công việc, quyền lợi | Trống | `Giảng dạy, nghiên cứu khoa học theo phân công của Khoa` | – |
| 9 | File PDF bản hợp đồng giấy | Tải tệp lên | Không (giả định) | Tệp `.pdf` bản scan / bản gốc đã ký (giả định) | Không có | `HD_2026_101.pdf` | – |

*Ràng buộc giữa các trường:*

| Mã | Các trường liên quan | Ràng buộc | Hệ quả khi vi phạm |
| :--- | :--- | :--- | :--- |
| RB1 | Mã nhân sự → toàn bộ biểu mẫu | Nhân sự phải tồn tại và đủ điều kiện (BR1, BR2) thì mới được chọn Loại hợp đồng; các trường còn lại không được kiểm tra nếu bước 4 sai | E1, use case kết thúc |
| RB2 | Trạng thái, Ngày hết hạn, Loại của HĐ hiện tại ↔ ngày hiện tại | Nếu HĐ hiện tại "Còn hiệu lực": `0 ≤ Ngày hết hạn HĐ hiện tại − hôm nay ≤ thoiGianChoGiaHan` của loại HĐ đó (L1: 30 ngày) | E1 |
| RB3 | Loại hợp đồng ↔ số lần nhân sự đã ký loại đó | Tính cả lần đang tạo: `số lần ký ≤ 1 + số lần gia hạn tối đa` của loại (L1: `≤ 2`); đổi loại thì kiểm tra lại | E2, quay lại bước 5 |
| RB4 | Loại hợp đồng → Ngày hiệu lực, Ngày hết hạn | Thời hạn N tháng: `Ngày hết hạn = Ngày hiệu lực + N tháng − 1 ngày`, `min ≤ N ≤ max` của loại đã chọn (L1: `12 ≤ N ≤ 36`). Hệ quả: Ngày hết hạn luôn sau Ngày hiệu lực | E3 |
| RB5 | Ngày hiệu lực HĐ mới ↔ Ngày kết thúc HĐ cũ | `Ngày hiệu lực > Ngày kết thúc HĐ cũ`; Ngày kết thúc là Ngày chấm dứt nếu HĐ cũ đã chấm dứt trước hạn (UC 1.28), ngược lại là Ngày hết hạn. Hai HĐ không được chồng thời gian | E3 |
| RB6 | Ngày ký ↔ ngày hiện tại | `Ngày ký ≤ hôm nay`; đặc tả không ràng buộc Ngày ký với Ngày hiệu lực | Báo lỗi BR7 |
| RB7 | Ngày hiệu lực ↔ ngày hiện tại → trạng thái HĐ mới | `Ngày hiệu lực > hôm nay` → "Chưa có hiệu lực"; `Ngày hiệu lực ≤ hôm nay` → "Còn hiệu lực". Trạng thái hợp đồng của nhân sự lấy theo HĐ mới nhất | Không phải lỗi, quyết định đầu ra |
| RB8 | Số HĐ ↔ số của mọi HĐ đã có | Không trùng | Báo lỗi BR6 |

*Đầu ra của chức năng:*

| Tình huống | Đầu ra trên giao diện | Thay đổi dữ liệu trong hệ thống |
| :--- | :--- | :--- |
| Dữ liệu hợp lệ, `Ngày hiệu lực ≤ hôm nay` | Thông báo thành công; HĐ hiện trong hồ sơ cá nhân với trạng thái "Còn hiệu lực" | Thêm 1 bản ghi HĐ gắn với hồ sơ (kèm file PDF nếu có); trạng thái hợp đồng của nhân sự = "Còn hiệu lực"; số lần ký loại HĐ của nhân sự tăng 1 |
| Dữ liệu hợp lệ, `Ngày hiệu lực > hôm nay` | Thông báo thành công; HĐ mới có trạng thái "Chưa có hiệu lực" | Thêm 1 bản ghi HĐ "Chưa có hiệu lực"; trạng thái hợp đồng của nhân sự cập nhật theo HĐ mới nhất; HĐ cũ (nếu có) giữ nguyên |
| Mã nhân sự không tồn tại hoặc không đủ điều kiện | "Không thể tạo hợp đồng mới" (E1), use case kết thúc | Không thay đổi |
| Vượt số lần ký của loại HĐ | "Vui lòng chọn loại hợp đồng khác." (E2), quay lại bước 5 | Không thay đổi |
| Thời hạn ngoài min/max hoặc trùng thời gian HĐ cũ | "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3), quay lại bước 5 | Không thay đổi |
| Thiếu trường bắt buộc, Số HĐ trùng, Ngày ký trong tương lai | Thông báo theo BR6, BR7; giữ dữ liệu đã nhập | Không thay đổi |
| Phòng TCCB nhấn "Hủy" | Quay lại màn hình danh sách nhân sự | Không thay đổi |

**Ràng buộc dữ liệu (Business Rules)**

| Mã | Trường dữ liệu | Ràng buộc | Thông báo khi vi phạm |
| :--- | :--- | :--- | :--- |
| BR1 | Mã nhân sự | Bắt buộc nhập; phải tồn tại trong hệ thống | "Không thể tạo hợp đồng mới" (E1) |
| BR2 | Trạng thái hợp đồng của nhân sự (bước 4) | Thuộc {"Chưa hợp đồng", "Chờ gia hạn"}; hoặc "Còn hiệu lực" với `0 ≤ số ngày còn lại ≤ thoiGianChoGiaHan`, trong đó số ngày còn lại = Ngày hết hạn HĐ hiện tại − Ngày hiện tại. Loại L1 (Hợp đồng xác định thời hạn): thoiGianChoGiaHan = 30 ngày (giả định) | "Không thể tạo hợp đồng mới" (E1) |
| BR3 | Số lần ký loại HĐ đã chọn | Tính cả lần ký đang tạo: `1 ≤ số lần ký ≤ 1 + số lần gia hạn tối đa`; L1 cho gia hạn tối đa 1 lần nên `số lần ký ≤ 2` | "Vui lòng chọn loại hợp đồng khác." (E2) |
| BR4 | Ngày hết hạn | Thời hạn N tháng có Ngày hết hạn = Ngày hiệu lực + N tháng − 1 ngày; `min ≤ N ≤ max` của loại HĐ, tức `Ngày hiệu lực + min tháng − 1 ngày ≤ Ngày hết hạn ≤ Ngày hiệu lực + max tháng − 1 ngày`; L1: `12 ≤ N ≤ 36 tháng` | "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3) |
| BR5 | Ngày hiệu lực | `Ngày hiệu lực HĐ mới > Ngày kết thúc HĐ cũ` (ngày chấm dứt nếu HĐ cũ đã chấm dứt trước hạn, ngược lại là Ngày hết hạn) | Như BR4 (E3) |
| BR6 | Số HĐ, Ngày ký, Ngày hiệu lực, Ngày hết hạn, Đơn vị công tác | Bắt buộc nhập; Số HĐ không trùng hợp đồng đã có | Thông báo theo trường, ví dụ "Số hợp đồng không được để trống"; Số HĐ trùng: "Số hợp đồng đã tồn tại" (giả định) (E3) |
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
| Trạng thái hợp đồng của nhân sự ở bước 4 (Chưa hợp đồng / Chờ gia hạn / Còn hiệu lực), Loại hợp đồng, BR6 (có nhập / bỏ trống / Số HĐ trùng) | Tập giá trị không có thứ tự, chỉ chia được lớp chấp nhận / từ chối | Phân vùng tương đương, dùng làm giá trị của C2, C4 trong bảng quyết định ("Chưa hợp đồng" ở TC_01, "Còn hiệu lực" ở TC_02, "Chờ gia hạn" ở TC_05; Số HĐ trống, trùng ở TC_03 Lần 5, 6) |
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

**d) Từ ràng buộc đến số ca kiểm thử**

*Bước 1 – mỗi ràng buộc sinh ra bao nhiêu lần thử (đầu vào → đầu ra):*

| Ràng buộc | Kỹ thuật | Giá trị / lớp phải thử (đầu vào) | Số lần thử | Đầu ra mong đợi | Thuộc ca |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bước 4, 6, 8, 10 (C1–C5, BR9) | Bảng quyết định | 6 luật R1–R6 | 6 | R1, R2: E1; R3: E2; R4: E3; R5: lưu, "Chưa có hiệu lực"; R6: lưu, "Còn hiệu lực" | TC_04 (Lần 1, 2), TC_05, TC_03 (Lần 1), TC_02 (Lần 1), TC_01 (Lần 1) |
| BR2 số ngày còn lại r `0..30` | BVA mạnh | r = 0, 1, 15, 29, 30, 31 (r = −1 không khả thi) | 6 | 0–30: qua bước 4 (r = 15: tạo thành công); 31: E1 | TC_04 (Lần 3–7), TC_02 |
| BR3 số lần ký k `1..2` | BVA (gộp giá trị trùng) | k = 1, 2, 3 (k = 0 không khả thi) | 3 | 1, 2: tạo thành công; 3: E2 | TC_01, TC_02, TC_05 |
| BR4 thời hạn N `12..36` tháng | BVA mạnh | N = 11, 12, 13, 24, 35, 36, 37 | 7 | 12–36: tạo thành công; 11, 37: E3 | TC_02 (Lần 1–5), TC_03 (Lần 1, 2) |
| BR5 `Ngày hiệu lực > 10/10/2026` | BVA một phía | `10/10/2026`, `11/10/2026`, `12/10/2026` | 3 | `10/10/2026`: E3; `11/10/2026`, `12/10/2026`: tạo thành công | TC_03 (Lần 3), TC_02 (Lần 1–5), TC_02 (Lần 6) |
| BR7 `Ngày ký ≤ 25/09/2026` | BVA một phía | `24/09/2026`, `25/09/2026`, `26/09/2026` | 3 | ≤ hôm nay: tạo thành công; `26/09/2026`: "Ngày ký không được trong tương lai" | TC_02, TC_01 (Lần 1, 2), TC_03 (Lần 4) |
| BR8 ranh giới Ngày hiệu lực = hôm nay | BVA hai khoảng | `24/09/2026`, `25/09/2026`, `26/09/2026` | 3 | `24/09`, `25/09`: HĐ "Còn hiệu lực"; `26/09`: HĐ "Chưa có hiệu lực" | TC_01 (Lần 3, 1, 2) |
| BR6 trường bắt buộc, Số HĐ duy nhất | EP | V: đủ trường, Số HĐ mới; N: Số HĐ để trống; N: Số HĐ trùng `HĐ-2025-102` | 3 | V: tạo thành công; trống: "Số hợp đồng không được để trống"; trùng: "Số hợp đồng đã tồn tại" | TC_01, TC_03 (Lần 5, 6) |
| Trạng thái hợp đồng của nhân sự (bước 4) | EP | V: "Chưa hợp đồng"; V: "Còn hiệu lực" trong thời gian chờ; V: "Chờ gia hạn"; N: mã không tồn tại; N: "Còn hiệu lực" quá thời gian chờ | 5 | V: qua bước 4; N: E1 | TC_01, TC_02, TC_05, TC_04 (Lần 1, 2) |

*Bước 2 – tính số lần thử sau khi gộp:*

- **Bảng quyết định:** 6 luật, mỗi luật cần ít nhất một lần thử → **6** lần làm khung (R6: TC_01 Lần 1; R5: TC_02 Lần 1; R4: TC_03 Lần 1; R1, R2: TC_04 Lần 1, 2; R3: TC_05). Các kỹ thuật sau chỉ cộng thêm lần thử chưa có trong khung.
- **Giá trị biên:** giá trị trong miền được ghép vào lần thành công đã có khi trùng dữ liệu, giá trị ngoài miền thử riêng. BR2: 6 giá trị, r = 15 đã có ở TC_02 Lần 1 → **+5** (TC_04 Lần 3–7). BR4: 7 giá trị, N = 12 (TC_02 Lần 1) và N = 11 (TC_03 Lần 1) đã có → **+5** (TC_02 Lần 2–5, TC_03 Lần 2). BR3: k = 1, 2, 3 trùng TC_01 Lần 1, TC_02 Lần 1, TC_05 → **+0**. BR5: `11/10/2026` đã có → **+2** (TC_02 Lần 6, TC_03 Lần 3). BR7: `24/09/2026`, `25/09/2026` đã có → **+1** (TC_03 Lần 4). BR8: `25/09/2026` đã có → **+2** (TC_01 Lần 2, 3). Cộng BVA = 5 + 5 + 0 + 2 + 1 + 2 = **15** lần.
- **Phân vùng tương đương:** các lớp hợp lệ (đủ trường, ba trạng thái được chấp nhận) đã nằm trong các lần của khung; hai lớp không hợp lệ của trạng thái nhân sự trùng R1, R2. Chỉ còn hai lớp không hợp lệ của BR6, mỗi lớp thử riêng → **+2** (TC_03 Lần 5, 6).
- Không dùng sơ đồ chuyển trạng thái (mục a).
- **Tổng số lần thử:** 6 + 15 + 2 = **23** lần.

*Bước 3 – gộp lần thử thành ca kiểm thử:* các lần thử có **cùng các bước thực hiện** và **cùng loại đầu ra** được gộp vào một ca, mỗi lần thử là một dòng "Lần" trong cột dữ liệu:

| Ca | Các bước | Loại đầu ra | Số lần thử |
| :--- | :--- | :--- | :---: |
| TC_UC1.25_01 | Nhân sự "Chưa hợp đồng", chọn L1, nhập, lưu | Tạo thành công, trạng thái theo Ngày hiệu lực | 3 |
| TC_UC1.25_02 | Ký tiếp cho nhân sự còn 15 ngày, nhập thời hạn tại biên, lưu | Tạo thành công, "Chưa có hiệu lực" | 6 |
| TC_UC1.25_03 | Như TC_02 nhưng thay một giá trị sai, lưu | Báo lỗi ở bước 8 (E3 hoặc lỗi trường) | 6 |
| TC_UC1.25_04 | Chỉ nhập Mã nhân sự | E1 hoặc chuyển sang chọn Loại hợp đồng | 7 |
| TC_UC1.25_05 | Nhập mã, chọn loại đã đạt số lần ký tối đa | E2 | 1 |
| **Tổng** | | | **5 ca, 23 lần thử** |

**e) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.25_01** | Tạo hợp đồng đầu tiên, Ngày hiệu lực quanh ngày hiện tại | Bảng QĐ (R6, R5), BVA (BR3 min; BR7 max; BR8) | Tiền đề: CB2026101 "Chưa hợp đồng"; xóa hợp đồng vừa tạo trước mỗi lần tiếp theo.<br>1. Chọn "Thêm mới hợp đồng", nhập mã nhân sự.<br>2. Chọn L1, nhập thông tin, tải file PDF.<br>3. Nhấn "Lưu". | Mã: `CB2026101`<br>Số HĐ: `HĐ-2026-101`<br>Đơn vị: `Khoa Công nghệ thông tin`<br>File: `HD_2026_101.pdf`<br>Lần 1: Ngày ký, Ngày hiệu lực `25/09/2026`, Ngày hết hạn `24/09/2028`<br>Lần 2: Ngày ký `25/09/2026`, Ngày hiệu lực `26/09/2026`, Ngày hết hạn `25/09/2028`<br>Lần 3: Ngày ký, Ngày hiệu lực `24/09/2026`, Ngày hết hạn `23/09/2028` | Cả 3 lần báo thành công, hợp đồng (lần ký L1 thứ nhất) gắn vào hồ sơ.<br>Lần 1, 3: HĐ "Còn hiệu lực"; trạng thái hợp đồng của nhân sự chuyển "Còn hiệu lực".<br>Lần 2: HĐ "Chưa có hiệu lực"; trạng thái hợp đồng của nhân sự cập nhật theo HĐ mới nhất ("Chưa có hiệu lực"). |
| **TC_UC1.25_02** | Gia hạn khi hợp đồng cũ còn 15 ngày, thời hạn tại biên | Bảng QĐ (R5), BVA (BR2 nom; BR3 max; BR4 min, min+, nom, max-, max; BR5 min, min+; BR7 max-) | Tiền đề: CB2026102 "Còn hiệu lực", `HĐ-2025-102` (L1, ký 1 lần) hết hạn 10/10/2026; khôi phục dữ liệu trước mỗi lần.<br>1. Như TC_UC1.25_01 với CB2026102, L1. | Số HĐ: `HĐ-2026-105`<br>Ngày ký: `24/09/2026`<br>Lần 1: hiệu lực `11/10/2026`, hết hạn `10/10/2027` (12 tháng)<br>Lần 2: hiệu lực `11/10/2026`, hết hạn `10/10/2029` (36 tháng)<br>Lần 3: hiệu lực `11/10/2026`, hết hạn `10/11/2027` (13 tháng)<br>Lần 4: hiệu lực `11/10/2026`, hết hạn `10/10/2028` (24 tháng)<br>Lần 5: hiệu lực `11/10/2026`, hết hạn `10/09/2029` (35 tháng)<br>Lần 6: hiệu lực `12/10/2026`, hết hạn `11/10/2027` (12 tháng) | Cả 6 lần tạo thành công, hợp đồng mới "Chưa có hiệu lực"; `HĐ-2025-102` giữ nguyên. |
| **TC_UC1.25_03** | Thời hạn ngay ngoài biên, Ngày hiệu lực trùng ngày hết hạn hợp đồng cũ, Ngày ký trong tương lai hoặc Số HĐ trống / trùng | Bảng QĐ (R4), BVA (BR4 min-, max+; BR5 min-; BR7 max+), EP (BR6 để trống, trùng) | Như TC_UC1.25_02. | Lần 1: hiệu lực `11/10/2026`, hết hạn `10/09/2027` (11 tháng)<br>Lần 2: hiệu lực `11/10/2026`, hết hạn `10/11/2029` (37 tháng)<br>Lần 3: hiệu lực `10/10/2026`, hết hạn `09/10/2028`<br>Lần 4: Ngày ký `26/09/2026`, hiệu lực `11/10/2026`, hết hạn `10/10/2027`<br>Lần 5: Số HĐ *(trống)*, hiệu lực `11/10/2026`, hết hạn `10/10/2027`<br>Lần 6: Số HĐ `HĐ-2025-102` (đã có), hiệu lực `11/10/2026`, hết hạn `10/10/2027` | Lần 1–3: báo "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3).<br>Lần 4: báo "Ngày ký không được trong tương lai".<br>Lần 5: báo "Số hợp đồng không được để trống".<br>Lần 6: báo "Số hợp đồng đã tồn tại".<br>Mỗi lần quay lại bước 5, không tạo hợp đồng. |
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


**Đặc tả chi tiết chức năng**

- *Mục đích nghiệp vụ:* sửa sai sót nhập liệu hoặc cập nhật nội dung của một hợp đồng đã tạo (UC 1.25) **trước** thời điểm hợp đồng bắt đầu áp dụng, thay vì phải tạo hợp đồng mới; bảo đảm toàn vẹn dữ liệu (không chồng thời gian với hợp đồng khác, có lịch sử thay đổi).
- *Phạm vi:* mỗi lần sửa **một** hợp đồng đang "Chưa có hiệu lực"; không đổi được nhân sự sở hữu hợp đồng (giả định). Hợp đồng "Còn hiệu lực", "Chờ gia hạn", "Hết hiệu lực" không sửa được (A1).
- *Thứ tự xử lý:* (1) bước 3: kiểm tra trạng thái khi mở chi tiết (BR1) → (2) bước 7, khi nhấn "Lưu": kiểm tra lại trạng thái (BR1) → trường bắt buộc (BR2) → thời gian (BR3, BR4, BR6) → không trùng lặp (BR5), đúng thứ tự C1–C5 của bảng quyết định → (3) cập nhật, ghi lịch sử. Gặp lỗi ở bước nào thì dừng ở bước đó.

*Các trường dữ liệu đầu vào (màn hình "Sửa hợp đồng", mọi trường điền sẵn giá trị hiện có):*

| STT | Trường | Kiểu / cách nhập | Bắt buộc | Miền giá trị, định dạng | Mặc định | Ví dụ hợp lệ | Quy tắc |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| 1 | Hợp đồng được sửa | Chọn từ danh sách hợp đồng của nhân sự (UC 4.26) | Có | Hợp đồng đã tồn tại, trạng thái "Chưa có hiệu lực" | – | `HD-2026-050` | BR1 |
| 2 | Loại hợp đồng | Danh sách chọn | Có | Loại đã cấu hình ở UC 4.20; L1: thời hạn 12–36 tháng | Giá trị hiện có | `Hợp đồng xác định thời hạn` | BR2, BR4 |
| 3 | Số hợp đồng | Chuỗi ký tự | Có | Không để trống | Giá trị hiện có | `HD-2026-050` | BR2 |
| 4 | Ngày ký | Ngày `dd/mm/yyyy` | Có | Ngày hợp lệ, `≤ hôm nay` | Giá trị hiện có | `24/09/2026` | BR2, BR6 |
| 5 | Ngày hiệu lực | Ngày `dd/mm/yyyy` | Có | `> hôm nay`; `> Ngày kết thúc HĐ trước` của cùng nhân sự | Giá trị hiện có | `01/10/2026` | BR2, BR3, BR5 |
| 6 | Ngày hết hạn | Ngày `dd/mm/yyyy` | Có | `Ngày hiệu lực + min tháng − 1 ngày ≤ Ngày hết hạn ≤ Ngày hiệu lực + max tháng − 1 ngày` | Giá trị hiện có | `30/09/2028` (24 tháng) | BR2, BR4, BR5 |
| 7 | Đơn vị công tác theo hợp đồng | Chọn trên cây cơ cấu tổ chức | Có | Đơn vị đã tồn tại | Giá trị hiện có | `Khoa Công nghệ thông tin` | BR2 |
| 8 | Nội dung hợp đồng | Rich text editor | Không | Tự do | Giá trị hiện có | `Bổ sung điều khoản làm việc tại cơ sở 2` | – |
| 9 | File PDF đính kèm | Tải tệp lên (thay tệp cũ) | Không (giả định) | Tệp `.pdf` (giả định) | Tệp hiện có | `HD_2026_050.pdf` | – |

*Ràng buộc giữa các trường:*

| Mã | Các trường liên quan | Ràng buộc | Hệ quả khi vi phạm |
| :--- | :--- | :--- | :--- |
| RB1 | Trạng thái HĐ → nút "Sửa hợp đồng" và việc lưu | Chỉ HĐ "Chưa có hiệu lực" mới hiện nút và mới được lưu; kiểm tra lại khi lưu vì HĐ tự chuyển "Còn hiệu lực" khi đến Ngày hiệu lực | A1 (bước 3) hoặc E1 (bước 7) |
| RB2 | Ngày hiệu lực ↔ ngày hiện tại | `Ngày hiệu lực > hôm nay`, để sau khi sửa HĐ vẫn "Chưa có hiệu lực" | E1 |
| RB3 | Loại hợp đồng → Ngày hiệu lực, Ngày hết hạn | Như RB4 của UC 1.25: `Ngày hết hạn = Ngày hiệu lực + N tháng − 1 ngày`, `min ≤ N ≤ max` của loại **đang chọn**; đổi Loại hợp đồng thì thời hạn được kiểm tra lại theo min/max của loại mới; Ngày hết hạn trước Ngày hiệu lực luôn sai | E1 |
| RB4 | [Ngày hiệu lực, Ngày hết hạn] ↔ thời gian các HĐ khác của cùng nhân sự | Không giao nhau: với HĐ trước, `Ngày hiệu lực > Ngày kết thúc HĐ trước`; với HĐ sau (nếu có), `Ngày hết hạn < Ngày hiệu lực HĐ sau` | E1 |
| RB5 | Ngày ký ↔ ngày hiện tại | `Ngày ký ≤ hôm nay` | E1 |
| RB6 | Trạng thái HĐ sau khi sửa | Không đổi, vẫn "Chưa có hiệu lực" (hệ quả của RB2) | – |

*Đầu ra của chức năng:*

| Tình huống | Đầu ra trên giao diện | Thay đổi dữ liệu trong hệ thống |
| :--- | :--- | :--- |
| Dữ liệu hợp lệ, HĐ vẫn "Chưa có hiệu lực" khi lưu | Thông báo thành công; chi tiết HĐ hiện dữ liệu mới, trạng thái "Chưa có hiệu lực" | Cập nhật bản ghi HĐ; thêm 1 dòng lịch sử thay đổi (người sửa, thời điểm, nội dung thay đổi – giả định) |
| HĐ không ở "Chưa có hiệu lực" khi mở chi tiết | Nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa, "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." (A1) | Không thay đổi |
| HĐ chuyển sang "Còn hiệu lực" trong lúc đang sửa | Từ chối lưu (E1) | Không thay đổi |
| Thiếu trường bắt buộc, thời gian sai hoặc trùng HĐ khác | Cảnh báo theo BR2–BR6, quay lại màn hình chỉnh sửa (E1), giữ dữ liệu đã nhập | Không thay đổi |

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

**d) Từ ràng buộc đến số ca kiểm thử**

*Bước 1 – mỗi ràng buộc sinh ra bao nhiêu lần thử (đầu vào → đầu ra):*

| Ràng buộc | Kỹ thuật | Giá trị / lớp phải thử (đầu vào) | Số lần thử | Đầu ra mong đợi | Thuộc ca |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bước 3, 7 (C1–C5) | Bảng quyết định | 6 luật R1–R6 | 6 | R1: A1; R2–R5: E1, không lưu; R6: cập nhật thành công | TC_05 (Lần 1), TC_04, TC_02 (Lần 1), TC_02 (Lần 3), TC_03 (Lần 1), TC_01 (Lần 1) |
| BR4 thời hạn N `12..36` tháng | BVA mạnh | N = 11, 12, 13, 24, 35, 36, 37 | 7 | 12–36: cập nhật thành công; 11, 37: E1 | TC_01 (Lần 1, 4–7), TC_02 (Lần 4, 5) |
| BR3 `Ngày hiệu lực > 25/09/2026` | BVA một phía | `25/09/2026`, `26/09/2026`, `27/09/2026`, `01/10/2026` (nom) | 4 | `25/09/2026`: "Ngày hiệu lực phải sau ngày hiện tại"; còn lại: cập nhật thành công | TC_02 (Lần 2), TC_01 (Lần 2, 3, 1) |
| BR5 `Ngày hiệu lực > 30/09/2026` (HĐ trước) | BVA một phía | `30/09/2026`, `01/10/2026`, `02/10/2026` | 3 | `30/09/2026`: cảnh báo trùng lặp (E1); còn lại: cập nhật thành công | TC_03 (Lần 1–3) |
| BR6 `Ngày ký ≤ 25/09/2026` | BVA một phía | `24/09/2026`, `25/09/2026`, `26/09/2026` | 3 | ≤ hôm nay: cập nhật thành công; `26/09/2026`: "Ngày ký không được trong tương lai" | TC_01 (Lần 2, 3), TC_02 (Lần 6) |
| BR2 trường bắt buộc | EP | V: đủ trường; N: Số hợp đồng để trống | 2 | V: cập nhật thành công; N: "Số hợp đồng không được để trống" | TC_01, TC_02 (Lần 1) |
| BR4 thứ tự hai ngày | EP | N: Ngày hết hạn trước Ngày hiệu lực (`01/10/2027` – `01/10/2026`) | 1 | "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | TC_02 (Lần 3) |
| BR1 trạng thái HĐ khi mở | EP | V: "Chưa có hiệu lực"; N: "Còn hiệu lực"; N: "Hết hiệu lực"; N: "Chờ gia hạn" | 4 | V: hiện nút "Sửa hợp đồng"; N: A1 | TC_01, TC_05 (Lần 1–3) |

*Bước 2 – tính số lần thử sau khi gộp:*

- **Bảng quyết định:** 6 luật → **6** lần làm khung (R1: TC_05 Lần 1; R2: TC_04; R3: TC_02 Lần 1; R4: TC_02 Lần 3; R5: TC_03 Lần 1; R6: TC_01 Lần 1).
- **Giá trị biên:** BR4: 7 giá trị, N = 24 đã có ở TC_01 Lần 1 → **+6** (TC_01 Lần 4–7, TC_02 Lần 4, 5). BR3: 4 giá trị, nom đã có → **+3** (TC_02 Lần 2, TC_01 Lần 2, 3). BR5: 3 giá trị, `30/09/2026` chính là lần của R5 → **+2** (TC_03 Lần 2, 3). BR6: `24/09/2026` và `25/09/2026` được ghép vào TC_01 Lần 2, 3 (vừa thêm cho BR3, cùng kết quả thành công) → chỉ **+1** (TC_02 Lần 6). Cộng BVA = 6 + 3 + 2 + 1 = **12** lần.
- **Phân vùng tương đương:** lớp hợp lệ nằm trong khung; "Số hợp đồng để trống" trùng R3, "Ngày hết hạn trước Ngày hiệu lực" trùng R4, "Còn hiệu lực" trùng R1. Còn hai lớp không hợp lệ của trạng thái → **+2** (TC_05 Lần 2, 3).
- Không dùng sơ đồ chuyển trạng thái (mục a).
- **Tổng số lần thử:** 6 + 12 + 2 = **20** lần.

*Bước 3 – gộp lần thử thành ca kiểm thử:* các lần thử có **cùng các bước thực hiện** và **cùng loại đầu ra** được gộp vào một ca, mỗi lần thử là một dòng "Lần" trong cột dữ liệu:

| Ca | Các bước | Loại đầu ra | Số lần thử |
| :--- | :--- | :--- | :---: |
| TC_UC1.27_01 | Mở HĐ "Chưa có hiệu lực", sửa, lưu | Cập nhật thành công | 7 |
| TC_UC1.27_02 | Như TC_01 nhưng nhập một giá trị sai | Cảnh báo, không lưu (E1) | 6 |
| TC_UC1.27_03 | Sửa Ngày hiệu lực của HĐ có HĐ trước liền kề | Trùng lặp (E1) hoặc cập nhật thành công | 3 |
| TC_UC1.27_04 | Sửa, HĐ đổi trạng thái trước khi lưu | Từ chối lưu (E1) | 1 |
| TC_UC1.27_05 | Mở HĐ không ở "Chưa có hiệu lực" | Nút bị ẩn / vô hiệu hóa (A1) | 3 |
| **Tổng** | | | **5 ca, 20 lần thử** |

**e) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.27_01** | Sửa HĐ chưa có hiệu lực thành công, Ngày hiệu lực, Ngày ký và thời hạn tại biên hợp lệ | Bảng QĐ (R6), BVA (BR3 nom, min, min+; BR4 nom, min, min+, max-, max; BR6 max-, max) | Tiền đề: HD-2026-050 (L1) của CB2026020 "Chưa có hiệu lực", 01/10/2026 – 30/09/2028, không có HĐ khác giao thời gian.<br>1. Mở chi tiết HD-2026-050, nhấn "Sửa hợp đồng".<br>2. Sửa các trường theo dữ liệu, nhấn "Lưu" (khôi phục dữ liệu giữa các lần).<br>3. Mở lại chi tiết và lịch sử thay đổi. | Lần 1: Nội dung `Bổ sung điều khoản làm việc tại cơ sở 2`, giữ `01/10/2026` – `30/09/2028`<br>Lần 2: Ngày ký `24/09/2026`, `26/09/2026` – `25/09/2028`<br>Lần 3: Ngày ký `25/09/2026`, `27/09/2026` – `26/09/2028`<br>Lần 4: `01/10/2026` – `30/09/2027` (12 tháng)<br>Lần 5: `01/10/2026` – `31/10/2027` (13 tháng)<br>Lần 6: `01/10/2026` – `31/08/2029` (35 tháng)<br>Lần 7: `01/10/2026` – `30/09/2029` (36 tháng) | Cả 7 lần báo thành công; HĐ hiển thị dữ liệu mới, vẫn "Chưa có hiệu lực"; lịch sử thay đổi ghi nhận lần sửa. |
| **TC_UC1.27_02** | Thiếu thông tin bắt buộc hoặc thời gian không hợp lệ | Bảng QĐ (R3, R4), EP (BR2 để trống), BVA (BR3 min-; BR4 min-, max+; BR6 max+) | Như TC_UC1.27_01, nhấn "Lưu" sau mỗi lần nhập. | Lần 1: Số hợp đồng để trống<br>Lần 2: Ngày hiệu lực `25/09/2026`, Ngày hết hạn `24/09/2028`<br>Lần 3: Ngày hiệu lực `01/10/2027`, Ngày hết hạn `01/10/2026`<br>Lần 4: `01/10/2026` – `31/08/2027` (11 tháng)<br>Lần 5: `01/10/2026` – `31/10/2029` (37 tháng)<br>Lần 6: Ngày ký `26/09/2026` | Lần 1: cảnh báo "Số hợp đồng không được để trống".<br>Lần 2: cảnh báo "Ngày hiệu lực phải sau ngày hiện tại".<br>Lần 3–5: cảnh báo "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước".<br>Lần 6: cảnh báo "Ngày ký không được trong tương lai".<br>Mỗi lần quay lại màn hình chỉnh sửa (E1), HĐ không đổi. |
| **TC_UC1.27_03** | Thời gian trùng với HĐ khác của cùng nhân sự | Bảng QĐ (R5, R6), BVA (BR5 min-, min, min+) | Tiền đề: CB2026021 có HD-2024-030 (01/10/2024 – 30/09/2026) và HD-2026-045 "Chưa có hiệu lực" (01/10/2026 – 30/09/2028); khôi phục dữ liệu trước Lần 3.<br>1. Mở HD-2026-045, nhấn "Sửa hợp đồng".<br>2. Sửa Ngày hiệu lực (và Ngày hết hạn ở Lần 3), nhấn "Lưu". | Lần 1: `30/09/2026` (trùng ngày hết hạn HĐ cũ), giữ hết hạn `30/09/2028`<br>Lần 2: `01/10/2026`, giữ hết hạn `30/09/2028`<br>Lần 3: `02/10/2026`, hết hạn `01/10/2028` | Lần 1: cảnh báo dữ liệu trùng lặp (E1), không lưu.<br>Lần 2, 3: cập nhật thành công. |
| **TC_UC1.27_04** | HĐ chuyển sang "Còn hiệu lực" trong lúc đang sửa | Bảng QĐ (R2) | Tiền đề: HD-2026-050 có Ngày hiệu lực 26/09/2026.<br>1. Nhấn "Sửa hợp đồng", sửa Nội dung.<br>2. Trước khi lưu, giả lập ngày hệ thống 26/09/2026.<br>3. Nhấn "Lưu". | Nội dung: `Sửa đổi mô tả công việc` | Từ chối lưu vì HĐ không còn "Chưa có hiệu lực" (E1); nội dung HĐ không đổi. |
| **TC_UC1.27_05** | Mở HĐ đã có hiệu lực, chờ gia hạn hoặc hết hiệu lực | Bảng QĐ (R1), EP (trạng thái HĐ không hợp lệ) | 1. Mở chi tiết HĐ.<br>2. Quan sát nút "Sửa hợp đồng". | Lần 1: `HD-2025-017` "Còn hiệu lực"<br>Lần 2: `HD-2022-011` "Hết hiệu lực"<br>Lần 3: `HD-2024-030` "Chờ gia hạn" | Nút "Sửa hợp đồng" bị ẩn/vô hiệu hóa, báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." (A1). |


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


**Đặc tả chi tiết chức năng**

- *Mục đích nghiệp vụ:* kết thúc sớm một hợp đồng đang còn hiệu lực (nhân sự xin nghỉ, hai bên thỏa thuận...), lưu ngày và lý do chấm dứt làm căn cứ cho việc ký hợp đồng mới (Ngày chấm dứt trở thành "Ngày kết thúc HĐ cũ" ở BR5 của UC 1.25) và cho việc đánh dấu thôi việc (UC 1.33).
- *Phạm vi:* mỗi lần chấm dứt **một** hợp đồng "Còn hiệu lực"; hợp đồng không bị xóa mà chỉ chuyển sang "Hết hiệu lực". Các hợp đồng khác của nhân sự giữ nguyên.
- *Thứ tự xử lý:* (1) bước 3: kiểm tra trạng thái HĐ (BR1) → (2) bước 5: kiểm tra Ngày chấm dứt và Lý do (BR2 → BR3 → BR4) → (3) bước 6–7: hộp thoại xác nhận / hủy → (4) bước 8–9: cập nhật HĐ và trạng thái hợp đồng của nhân sự → (5) bước 10: kiểm tra BR5 để hiện thông báo xem xét UC 1.33. Gặp lỗi ở bước nào thì dừng ở bước đó.

*Các trường dữ liệu đầu vào (biểu mẫu "Chấm dứt trước hạn"):*

| STT | Trường | Kiểu / cách nhập | Bắt buộc | Miền giá trị, định dạng | Mặc định | Ví dụ hợp lệ | Quy tắc |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| 1 | Hợp đồng cần chấm dứt | Chọn trên màn hình chi tiết HĐ (UC 4.26) | Có | HĐ đã tồn tại, trạng thái "Còn hiệu lực" | – | `HD-2025-017` | BR1 |
| 2 | Ngày chấm dứt trước hạn | Ngày `dd/mm/yyyy` | Có | Ngày tồn tại trên lịch; `Ngày hiệu lực HĐ ≤ Ngày chấm dứt < Ngày hết hạn HĐ` | Trống | `25/09/2026` | BR2, BR4 |
| 3 | Lý do chấm dứt | Chuỗi ký tự | Có | Ít nhất 1 ký tự sau khi bỏ khoảng trắng hai đầu; đặc tả không giới hạn độ dài tối đa | Trống | `Nhân sự xin nghỉ việc theo nguyện vọng` | BR3 |
| 4 | Xác nhận thao tác | Hộp thoại "Xác nhận" / "Hủy" | Có | Xác nhận hoặc Hủy | – | Xác nhận | A1 |

*Ràng buộc giữa các trường:*

| Mã | Các trường liên quan | Ràng buộc | Hệ quả khi vi phạm |
| :--- | :--- | :--- | :--- |
| RB1 | Trạng thái HĐ → biểu mẫu | Chỉ HĐ "Còn hiệu lực" mới mở biểu mẫu; "Chưa có hiệu lực", "Chờ gia hạn", "Hết hiệu lực" bị chặn, các trường không được kiểm tra | A2, use case kết thúc |
| RB2 | Ngày chấm dứt ↔ Ngày hiệu lực, Ngày hết hạn của chính HĐ | `Ngày hiệu lực ≤ Ngày chấm dứt < Ngày hết hạn` (khoảng nửa mở: chấm dứt đúng Ngày hết hạn không còn là "trước hạn"). Đặc tả không ràng buộc Ngày chấm dứt với ngày hiện tại, nên có thể là ngày đã qua hoặc sắp tới trong thời hạn HĐ | Báo lỗi BR4, không hiện hộp thoại |
| RB3 | Ngày chấm dứt, Lý do → hộp thoại xác nhận | Hộp thoại chỉ hiện khi cả hai trường hợp lệ | Báo lỗi trường, không hiện hộp thoại |
| RB4 | HĐ bị chấm dứt ↔ các HĐ khác của nhân sự → thông báo bước 10 | Thông báo xem xét UC 1.33 chỉ hiện khi sau chấm dứt nhân sự không còn HĐ "Còn hiệu lực" hoặc "Chờ gia hạn" (BR5) | – |
| RB5 | Ngày chấm dứt → UC 1.25 | Sau khi lưu, Ngày chấm dứt thay Ngày hết hạn làm "Ngày kết thúc HĐ cũ" khi kiểm tra BR5 của UC 1.25 | – |

*Đầu ra của chức năng:*

| Tình huống | Đầu ra trên giao diện | Thay đổi dữ liệu trong hệ thống |
| :--- | :--- | :--- |
| Dữ liệu hợp lệ, xác nhận, là HĐ còn hiệu lực duy nhất | HĐ hiển thị "Hết hiệu lực"; thông báo xem xét UC 1.33 "Đánh dấu thôi việc nhân sự" | HĐ: trạng thái "Hết hiệu lực", lưu Ngày chấm dứt và Lý do; trạng thái hợp đồng của nhân sự cập nhật |
| Dữ liệu hợp lệ, xác nhận, nhân sự còn HĐ "Còn hiệu lực" khác | HĐ hiển thị "Hết hiệu lực"; không có thông báo xem xét UC 1.33 | Như trên; HĐ còn lại giữ nguyên |
| Chọn "Hủy" tại hộp thoại | Đóng hộp thoại (A1) | Không thay đổi |
| HĐ không ở "Còn hiệu lực" | "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" (A2) | Không thay đổi |
| Ngày chấm dứt trống / không tồn tại / ngoài thời hạn, Lý do trống | Thông báo theo BR2–BR4; không hiện hộp thoại | Không thay đổi |

**Ràng buộc dữ liệu (Business Rules)**

| Mã | Trường dữ liệu | Ràng buộc | Thông báo khi vi phạm |
| :--- | :--- | :--- | :--- |
| BR1 | Trạng thái HĐ | Chỉ HĐ "Còn hiệu lực" được chấm dứt trước hạn | "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" (A2) |
| BR2 | Ngày chấm dứt trước hạn | Bắt buộc nhập; là ngày tồn tại | "Ngày chấm dứt trước hạn không được để trống" / "Ngày chấm dứt trước hạn không hợp lệ" (giả định) |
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
| BR2, BR3: có nhập / để trống; BR2: ngày tồn tại / không tồn tại | Tập giá trị không có thứ tự, chỉ chia lớp chấp nhận / từ chối | Phân vùng tương đương (lớp "để trống" ở TC_UC1.28_02 Lần 1, 2; "ngày không tồn tại" ở Lần 5) |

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

**e) Từ ràng buộc đến số ca kiểm thử**

*Bước 1 – mỗi ràng buộc sinh ra bao nhiêu lần thử (đầu vào → đầu ra):*

| Ràng buộc | Kỹ thuật | Giá trị / lớp phải thử (đầu vào) | Số lần thử | Đầu ra mong đợi | Thuộc ca |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bước 3, 5, 6, 10 (C1–C4) | Bảng quyết định | 5 luật R1–R5 | 5 | R1: chặn (A2); R2: lỗi dữ liệu; R3: đóng hộp thoại (A1); R4: "Hết hiệu lực" + thông báo UC 1.33; R5: "Hết hiệu lực", không thông báo | TC_04 (Lần 1), TC_02 (Lần 1), TC_03, TC_01 (Lần 1), TC_05 |
| Vòng đời HĐ (BR1) | Chuyển trạng thái | 2 chuyển hợp lệ T1, T2; 3 chuyển không hợp lệ T3, T4, T5 | 5 | T1: "Hết hiệu lực"; T2: giữ "Còn hiệu lực"; T3–T5: bị chặn, không đổi | TC_01, TC_03, TC_04 (Lần 1–3) |
| BR4 `26/09/2025 ≤ Ngày chấm dứt < 25/09/2027` | BVA mạnh | `25/09/2025`, `26/09/2025`, `27/09/2025`, `25/09/2026`, `23/09/2027`, `24/09/2027`, `25/09/2027` | 7 | Trong miền: chấm dứt thành công; `25/09/2025`, `25/09/2027`: "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | TC_01 (Lần 1–5), TC_02 (Lần 3, 4) |
| BR2 Ngày chấm dứt | EP | V: ngày tồn tại; N: để trống; N: `31/09/2026` | 3 | V: tiếp tục; trống: "Ngày chấm dứt trước hạn không được để trống"; `31/09`: "Ngày chấm dứt trước hạn không hợp lệ" | TC_01, TC_02 (Lần 1, 5) |
| BR3 Lý do chấm dứt | EP | V: có nhập; N: để trống | 2 | V: tiếp tục; N: "Lý do chấm dứt không được để trống" | TC_01, TC_02 (Lần 2) |

*Bước 2 – tính số lần thử sau khi gộp:*

- **Bảng quyết định:** 5 luật → **5** lần làm khung (R1: TC_04 Lần 1; R2: TC_02 Lần 1; R3: TC_03; R4: TC_01 Lần 1; R5: TC_05).
- **Chuyển trạng thái:** 2 chuyển hợp lệ + 3 chuyển không hợp lệ = 5 chuyển; T1 (TC_01 Lần 1), T2 (TC_03), T3 (TC_04 Lần 1) đã có trong khung → **+2** (TC_04 Lần 2, 3).
- **Giá trị biên:** một biến (n = 1), biên mạnh 6n = 6 giá trị cộng `nom` = 7 giá trị. `nom` đã có ở TC_01 Lần 1; 4 giá trị trong miền còn lại cùng kết quả thành công nhưng mỗi lần chỉ nhập được một Ngày chấm dứt nên không ghép được → **+4** (TC_01 Lần 2–5); 2 giá trị ngoài miền thử riêng → **+2** (TC_02 Lần 3, 4). Cộng BVA = **6** lần.
- **Phân vùng tương đương:** lớp hợp lệ nằm trong khung; "Ngày chấm dứt để trống" trùng R2; còn "Lý do để trống" và "ngày không tồn tại" → **+2** (TC_02 Lần 2, 5).
- **Tổng số lần thử:** 5 + 2 + 6 + 2 = **15** lần.

*Bước 3 – gộp lần thử thành ca kiểm thử:* các lần thử có **cùng các bước thực hiện** và **cùng loại đầu ra** được gộp vào một ca, mỗi lần thử là một dòng "Lần" trong cột dữ liệu:

| Ca | Các bước | Loại đầu ra | Số lần thử |
| :--- | :--- | :--- | :---: |
| TC_UC1.28_01 | Mở HĐ còn hiệu lực duy nhất, nhập, xác nhận | "Hết hiệu lực" + thông báo xem xét UC 1.33 | 5 |
| TC_UC1.28_02 | Như TC_01, nhập dữ liệu sai, nhấn xác nhận | Báo lỗi, không hiện hộp thoại | 5 |
| TC_UC1.28_03 | Nhập đúng, chọn "Hủy" tại hộp thoại | Không cập nhật (A1) | 1 |
| TC_UC1.28_04 | Mở HĐ khác "Còn hiệu lực", nhấn "Chấm dứt trước hạn" | Bị chặn (A2) | 3 |
| TC_UC1.28_05 | Chấm dứt một trong hai HĐ còn hiệu lực | "Hết hiệu lực", không thông báo | 1 |
| **Tổng** | | | **5 ca, 15 lần thử** |

**f) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.28_01** | Chấm dứt trước hạn HĐ còn hiệu lực duy nhất, Ngày chấm dứt tại biên hợp lệ | Bảng QĐ (R4), Chuyển trạng thái (T1), BVA (nom, min, min+, max-, max) | Tiền đề: HD-2025-017 "Còn hiệu lực" (26/09/2025 – 25/09/2027) là HĐ còn hiệu lực duy nhất của nhân sự; khôi phục HĐ về "Còn hiệu lực" giữa các lần.<br>1. Mở chi tiết HD-2025-017, nhấn "Chấm dứt trước hạn".<br>2. Nhập Ngày chấm dứt, Lý do, nhấn xác nhận.<br>3. Tại hộp thoại, chọn xác nhận. | Lý do: `Nhân sự xin nghỉ việc theo nguyện vọng`<br>Lần 1: Ngày chấm dứt `25/09/2026`<br>Lần 2: `26/09/2025`<br>Lần 3: `27/09/2025`<br>Lần 4: `23/09/2027`<br>Lần 5: `24/09/2027` | Cả 5 lần: HĐ chuyển "Hết hiệu lực", lưu ngày và lý do chấm dứt; trạng thái hợp đồng của nhân sự được cập nhật; hiển thị thông báo xem xét UC 1.33. |
| **TC_UC1.28_02** | Thông tin trên biểu mẫu chấm dứt bị trống, Ngày chấm dứt không tồn tại hoặc ngoài thời hạn HĐ | Bảng QĐ (R2), EP (để trống, ngày không tồn tại), BVA (min-, max+) | Như TC_UC1.28_01, nhập theo từng lần rồi nhấn xác nhận. | Lần 1: Ngày chấm dứt trống, Lý do `Chấm dứt theo thỏa thuận`<br>Lần 2: Ngày chấm dứt `25/09/2026`, Lý do trống<br>Lần 3: Ngày chấm dứt `25/09/2025`, Lý do `Chấm dứt theo thỏa thuận`<br>Lần 4: Ngày chấm dứt `25/09/2027`, Lý do `Chấm dứt theo thỏa thuận`<br>Lần 5: Ngày chấm dứt `31/09/2026`, Lý do `Chấm dứt theo thỏa thuận` | Lần 1, 2: báo lỗi thiếu thông tin ("Ngày chấm dứt trước hạn không được để trống" / "Lý do chấm dứt không được để trống").<br>Lần 3, 4: báo "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn".<br>Lần 5: báo "Ngày chấm dứt trước hạn không hợp lệ".<br>Mỗi lần không hiển thị hộp thoại xác nhận; HĐ vẫn "Còn hiệu lực". |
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


**Đặc tả chi tiết chức năng**

- *Mục đích nghiệp vụ:* giúp Phòng TCCB, Phòng TCKT tra cứu nhanh một hoặc vài hồ sơ nhân sự trong toàn trường bằng một từ khóa duy nhất, làm điểm vào cho các thao tác khác trên hồ sơ (xem, sửa, ký hợp đồng, thôi việc).
- *Phạm vi:* chỉ **đọc** dữ liệu, không thay đổi hồ sơ. Một ô từ khóa, tìm trên toàn bộ hồ sơ kể cả hồ sơ "Đã thôi việc"; UC không có bộ lọc nào khác (giả định).
- *Thứ tự xử lý (lặp lại mỗi khi nội dung ô thay đổi):* (1) bỏ khoảng trắng hai đầu từ khóa → (2) nếu rỗng: hiển thị toàn bộ danh sách (BR2) → (3) nếu không rỗng: so khớp chứa, không phân biệt hoa thường trên 5 trường (BR1) → (4) nếu không có kết quả: hiển thị thông báo (BR3) → (5) hiển thị trang đầu của kết quả có phân trang (BR4).

*Các trường dữ liệu đầu vào (màn hình "Quản lý Hồ sơ"):*

| STT | Trường | Kiểu / cách nhập | Bắt buộc | Miền giá trị, định dạng | Mặc định | Ví dụ hợp lệ | Quy tắc |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| 1 | Từ khóa tìm kiếm | Chuỗi ký tự, gõ vào ô tìm kiếm (không cần nhấn Enter) | Không | Chuỗi bất kỳ, kể cả rỗng; không giới hạn độ dài; khoảng trắng hai đầu bị bỏ; `%`, `_` là ký tự thường | Rỗng | `Nguyễn Văn An`, `CB2025103`, `034088034567`, `dung.pt@tlu.edu.vn`, `0912` | BR1, BR2, BR4 |
| 2 | Trang kết quả | Chọn trên thanh phân trang | Không | Từ 1 đến số trang của kết quả; số dòng mỗi trang do hệ thống cấu hình (giả định) | Trang 1 | `2` | BR4 |
| 3 | Vai trò người dùng | Không nhập, lấy từ phiên đăng nhập | – | Phòng TCCB hoặc Phòng TCKT | – | `Phòng TCKT` | Tiền điều kiện |

*Ràng buộc giữa các trường:*

| Mã | Các trường liên quan | Ràng buộc | Hệ quả khi vi phạm |
| :--- | :--- | :--- | :--- |
| RB1 | Từ khóa ↔ 5 trường của hồ sơ (Họ tên, Mã, CCCD, Email, SĐT) | Hồ sơ được hiển thị nếu **ít nhất một** trong 5 trường chứa từ khóa (không phân biệt hoa thường); Email không có cột trên danh sách vẫn được dùng để so khớp | Không phải lỗi, quyết định đầu ra |
| RB2 | Độ dài từ khóa sau khi bỏ khoảng trắng | `= 0` → toàn bộ danh sách (BR2); `≥ 1` → lọc theo RB1 | – |
| RB3 | Kết quả ↔ thông báo | Danh sách rỗng khi và chỉ khi hiển thị "Không tìm thấy hồ sơ phù hợp." | – |
| RB4 | Từ khóa ↔ trang kết quả | Mỗi lần từ khóa thay đổi, kết quả được tính lại và quay về trang 1 (giả định) | – |
| RB5 | Vai trò ↔ kết quả | Phòng TCCB và Phòng TCKT nhận cùng tập kết quả với cùng từ khóa (giả định, đặc tả không phân quyền theo dữ liệu) | – |

*Đầu ra của chức năng:*

| Tình huống | Đầu ra trên giao diện | Thay đổi dữ liệu trong hệ thống |
| :--- | :--- | :--- |
| Từ khóa khớp ít nhất 1 hồ sơ | Danh sách có phân trang chỉ gồm hồ sơ khớp, đủ 11 cột theo bước 2 (Mã, Họ tên, CCCD, Giới tính, Địa chỉ, SĐT, Chức danh khoa học, Đơn vị, Chức vụ, Trạng thái công việc, Trạng thái hợp đồng) | Không thay đổi (chỉ đọc) |
| Từ khóa rỗng hoặc chỉ có khoảng trắng | Toàn bộ danh sách hồ sơ, kể cả "Đã thôi việc" | Không thay đổi |
| Từ khóa không khớp hồ sơ nào | Danh sách rỗng, "Không tìm thấy hồ sơ phù hợp." | Không thay đổi |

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

**d) Từ ràng buộc đến số ca kiểm thử**

*Bước 1 – mỗi ràng buộc sinh ra bao nhiêu lần thử (đầu vào → đầu ra):*

| Ràng buộc | Kỹ thuật | Giá trị / lớp phải thử (đầu vào) | Số lần thử | Đầu ra mong đợi | Thuộc ca |
| :--- | :--- | :--- | :---: | :--- | :--- |
| BR1 khớp Họ tên | EP | V1: `Nguyễn Văn An` | 1 | Đúng 1 hồ sơ CB2025101 | TC_01 |
| BR1 khớp Mã | EP | V2: `CB2025103` | 1 | Đúng 1 hồ sơ Lê Văn Cường | TC_02 |
| BR1 khớp CCCD | EP | V3: `034088034567` | 1 | Hồ sơ CB2025103 | TC_03 (Lần 1) |
| BR1 khớp Email | EP | V4: `dung.pt@tlu.edu.vn` | 1 | Hồ sơ CB2025104 (dù cột Email không hiển thị) | TC_03 (Lần 2) |
| BR1 khớp SĐT, BR4 real-time | EP | V5: gõ dần `0` → `0912` | 1 | Danh sách cập nhật sau mỗi ký tự; cuối cùng chỉ còn CB2025101 | TC_04 |
| BR2 từ khóa rỗng | EP | V6: *(rỗng)* | 1 | Toàn bộ 9 hồ sơ, kể cả "Đã thôi việc" | TC_05 (Lần 2) |
| BR3 không khớp | EP | N1: `Trịnh Xuân Quang` | 1 | Danh sách rỗng, "Không tìm thấy hồ sơ phù hợp." | TC_05 (Lần 1) |
| Tác nhân | EP | V7: Phòng TCCB; V8: Phòng TCKT | 2 | Hai vai trò đều tìm được | TC_01, TC_02 |
| Ràng buộc bất đẳng thức | BVA | Không có (mục c) | 0 | – | – |

*Bước 2 – tính số lần thử sau khi gộp:*

- **Phân vùng tương đương:** 8 lớp hợp lệ (V1–V8) và 1 lớp không hợp lệ (N1). Khác với các biểu mẫu nhiều trường, sáu lớp hợp lệ của từ khóa V1–V6 thuộc **cùng một biến** và **loại trừ nhau** (một từ khóa chỉ rơi vào một lớp) nên không ghép được: cần **6** lần. V7, V8 thuộc biến khác (vai trò) nên ghép vào lần của V1 (TC_01) và V2 (TC_02) → **+0**. Lớp không hợp lệ N1 thử riêng → **+1**. Tổng EP = 6 + 0 + 1 = **7** lần, khớp với số ca EP yếu max(7, 2) = 7 ở mục b.
- **Giá trị biên, bảng quyết định, chuyển trạng thái:** không áp dụng (mục a, c) → **+0**.
- TC_04 gõ dần 4 ký tự là **một** lần thử của lớp V5 với 4 điểm quan sát (kiểm tra BR4 real-time), không tính là 4 lần.
- **Tổng số lần thử:** **7** lần.

*Bước 3 – gộp lần thử thành ca kiểm thử:* các lần thử có **cùng các bước thực hiện** và **cùng loại đầu ra** được gộp vào một ca, mỗi lần thử là một dòng "Lần" trong cột dữ liệu:

| Ca | Các bước | Loại đầu ra | Số lần thử |
| :--- | :--- | :--- | :---: |
| TC_UC1.29_01 | Phòng TCCB nhập họ tên | Đúng 1 hồ sơ | 1 |
| TC_UC1.29_02 | Phòng TCKT nhập mã | Đúng 1 hồ sơ | 1 |
| TC_UC1.29_03 | Nhập CCCD, rồi Email | Đúng hồ sơ có trường khớp | 2 |
| TC_UC1.29_04 | Gõ dần SĐT, quan sát sau mỗi ký tự | Danh sách cập nhật real-time | 1 |
| TC_UC1.29_05 | Nhập từ khóa không khớp, rồi xóa trắng | Thông báo không tìm thấy / toàn bộ danh sách | 2 |
| **Tổng** | | | **5 ca, 7 lần thử** |

**e) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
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


**Đặc tả chi tiết chức năng**

- *Mục đích nghiệp vụ:* tạo hồ sơ gốc cho một nhân sự mới về trường, chứa đủ thông tin cá nhân, gia đình, ngân hàng, học vấn, lương; hồ sơ này là điều kiện để ký hợp đồng (UC 1.25), tìm kiếm (UC 1.29) và thôi việc (UC 1.33).
- *Phạm vi:* luồng chính tạo **một** hồ sơ qua biểu mẫu nhiều tab; A1 tạo **nhiều** hồ sơ từ một file Excel theo file mẫu. Mã cán bộ, Trạng thái hợp đồng, Trạng thái làm việc do hệ thống gán, người dùng không nhập.
- *Thứ tự xử lý:* (1) nhập các tab (bước 3) → (2) bước 4: kiểm tra bắt buộc (BR1, BR8) → định dạng (BR2–BR5) → logic thời gian (BR6, BR7) → (3) nhấn "Lưu": sinh Mã cán bộ, gán trạng thái mặc định, lưu và ghi lịch sử. Ở A1: định dạng file → cấu trúc cột → dữ liệu từng dòng (BR9); có lỗi thì dừng, không tạo hồ sơ nào.

*Các trường dữ liệu đầu vào (biểu mẫu "Thêm mới" nhiều tab):*

| STT | Trường | Kiểu / cách nhập | Bắt buộc | Miền giá trị, định dạng | Mặc định | Ví dụ hợp lệ | Quy tắc |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| 1 | Họ tên | Chuỗi ký tự | Có | Không để trống | Trống | `Lê Hoàng Long` | BR1 |
| 2 | Ngày sinh | Ngày `dd/mm/yyyy` | Có | Ngày tồn tại trên lịch | Trống | `15/05/1985` | BR1, BR5 |
| 3 | Giới tính | Danh sách chọn | Có | Nam / Nữ (giả định) | Chưa chọn | `Nam` | BR1 |
| 4 | CCCD | Chuỗi chữ số | Có | Chỉ gồm chữ số, đúng 12 chữ số | Trống | `001085012399` | BR1, BR2 |
| 5 | Quê quán, Địa chỉ | Chuỗi ký tự | Có | Tự do, không để trống | Trống | `Nam Định`; `175 Tây Sơn, Đống Đa, Hà Nội` | BR1 |
| 6 | Mã số thuế, Số BHXH, Số BHYT | Chuỗi ký tự | Không | Đặc tả không quy định định dạng | Trống | `8012345678` | – |
| 7 | Email | Chuỗi ký tự | Có | Định dạng `tên@tên-miền` | Trống | `long.lh@tlu.edu.vn` | BR1, BR3 |
| 8 | SĐT liên hệ | Chuỗi ký tự | Có | Chỉ chữ số, `+ - ( )` và khoảng trắng | Trống | `0987650001` | BR1, BR4 |
| 9 | Người nước ngoài | Hộp chọn | Không | Có / Không | Không | `Có` | BR8 |
| 10 | Số Visa, Số Hộ chiếu, Số giấy phép lao động | Chuỗi ký tự | Có khi mục 9 = Có | Không để trống | Trống | `VN2026777`, `C7654321`, `LD-2026-101` | BR8 |
| 11 | Ngày hết hạn Visa, Hộ chiếu, giấy phép lao động | Ngày `dd/mm/yyyy` | Có khi mục 9 = Có | Ngày tồn tại trên lịch | Trống | `30/06/2028` | BR5, BR8 |
| 12 | PDF giấy phép lao động | Tải tệp lên | Có khi mục 9 = Có | Tệp `.pdf` | Không có | `gpld_anna.pdf` | BR8 |
| 13 | Thông tin gia đình | Bảng nhiều dòng: quan hệ (Cha/Mẹ, Vợ/chồng, Con, Người phụ thuộc), thông tin chi tiết | Có | Ít nhất 1 dòng (giả định) | Trống | `Cha: Lê Văn Hùng, sinh 1955` | BR1 |
| 14 | Thông tin ngân hàng | Tên ngân hàng (chọn), Số tài khoản (chuỗi) | Có | Không để trống | Trống | `Vietcombank`, `0011004455667` | BR1 |
| 15 | Quá trình công tác trước khi về trường | Nơi công tác, Từ ngày, Đến ngày | Có | Ngày tồn tại; `Đến ngày > Từ ngày` | Trống | `Trường ĐH Bách khoa Hà Nội`, `01/09/2008` – `02/09/2008` | BR1, BR5, BR6 |
| 16 | Thông tin Đảng/Đoàn | Ngày vào Đoàn/Đảng, thông tin chi tiết | Có | Ngày tồn tại | Trống | `26/03/2001` | BR1, BR5 |
| 17 | Ảnh chân dung | Tải tệp ảnh | Có | Tệp ảnh `.jpg`, `.png` (giả định) | Không có | `chan_dung.jpg` | BR1 |
| 18 | Trình độ học vấn | Trình độ văn hóa, Trình độ đào tạo, Chức danh nghề nghiệp, Chức danh khoa học (danh sách chọn) | Có | Giá trị trong danh mục | Chưa chọn | `12/12`, `Thạc sĩ`, `Giảng viên`, `Không` | BR1 |
| 19 | Bằng cấp | Tên bằng, Trường, Ngành, Năm tốt nghiệp, Xếp loại, Bản PDF | Có | Bản PDF là tệp `.pdf` | Trống | `Thạc sĩ Khoa học máy tính`, `bang_ths.pdf` | BR1 |
| 20 | Chứng chỉ | Tên chứng chỉ, Nơi cấp, Ngày cấp, Ngày hết hạn, Bản PDF | Có | Ngày tồn tại; `Ngày hết hạn ≥ Ngày cấp` | Trống | cấp `10/05/2024`, hết hạn `10/05/2024` | BR1, BR5, BR7 |
| 21 | Lương & Phụ cấp | Hệ số lương, Phụ cấp chọn từ danh mục đã cấu hình | Có | Giá trị đã cấu hình | Chưa chọn | `2,34`; `Phụ cấp ưu đãi nghề` | BR1 |
| 22 | File Excel (chỉ ở A1) | Tải tệp lên | Có ở A1 | `.xlsx`, đúng cấu trúc cột file mẫu, mỗi dòng thỏa BR1–BR7 | Không có | `ds_3_nhansu.xlsx` | BR9 |

*Ràng buộc giữa các trường:*

| Mã | Các trường liên quan | Ràng buộc | Hệ quả khi vi phạm |
| :--- | :--- | :--- | :--- |
| RB1 | Người nước ngoài → 7 trường mở rộng (mục 10–12) | Tích "Người nước ngoài" thì 7 trường hiện ra và đều bắt buộc; không tích thì 7 trường ẩn, không kiểm tra | E1, đánh dấu tab thông tin người nước ngoài |
| RB2 | Quá trình công tác: Từ ngày ↔ Đến ngày | `Đến ngày > Từ ngày` (bằng nhau không hợp lệ) | "Ngày kết thúc phải sau ngày bắt đầu" |
| RB3 | Chứng chỉ: Ngày cấp ↔ Ngày hết hạn | `Ngày hết hạn ≥ Ngày cấp` (bằng nhau hợp lệ) | "Ngày hết hạn phải sau ngày cấp" |
| RB4 | Trường lỗi ↔ tab chứa trường | Mỗi trường thiếu / sai làm tab chứa nó bị đánh dấu; chỉ lưu được khi mọi tab hợp lệ | E1 |
| RB5 | Mã cán bộ, Trạng thái hợp đồng, Trạng thái làm việc | Hệ thống gán khi lưu: Mã theo mẫu mã đang cấu hình tại thời điểm tạo; "Chưa hợp đồng"; "Đang chờ xét" | – |
| RB6 | File Excel ↔ từng dòng dữ liệu | Mỗi dòng phải thỏa BR1–BR7 như biểu mẫu; chỉ cần một dòng lỗi thì không tạo hồ sơ nào trong file và liệt kê dòng / cột lỗi | E1 (A1) |

*Đầu ra của chức năng:*

| Tình huống | Đầu ra trên giao diện | Thay đổi dữ liệu trong hệ thống |
| :--- | :--- | :--- |
| Biểu mẫu hợp lệ, nhấn "Lưu" | Thông báo thành công; hồ sơ mới hiện trên danh sách với Mã cán bộ vừa sinh | Thêm 1 hồ sơ (Mã tự sinh, "Chưa hợp đồng", "Đang chờ xét") cùng dữ liệu các tab và tệp đính kèm; ghi lịch sử tạo hồ sơ |
| File Excel hợp lệ | Thông báo thành công | Thêm k hồ sơ (k = số dòng dữ liệu), mã sinh liên tiếp, cùng trạng thái mặc định |
| Thiếu trường bắt buộc, sai định dạng, ngày mâu thuẫn | Cảnh báo theo BR1–BR8, đánh dấu tab thiếu / sai, giữ dữ liệu đã nhập | Không thay đổi |
| File sai định dạng / cấu trúc hoặc có dòng lỗi | Báo định dạng file không hợp lệ hoặc liệt kê dòng / cột lỗi | Không tạo hồ sơ nào |
| Phòng TCCB nhấn "Hủy" | Quay lại màn hình danh sách nhân sự | Không thay đổi |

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
| BR3, BR4, BR5: đúng / sai định dạng Email, SĐT, ngày tồn tại | Tập không thứ tự | Phân vùng tương đương (lớp sai ở TC_UC1.31_03 Lần 7–9, TC_UC1.31_05 Lần 2) |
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

**e) Từ ràng buộc đến số ca kiểm thử**

*Bước 1 – mỗi ràng buộc sinh ra bao nhiêu lần thử (đầu vào → đầu ra):*

| Ràng buộc | Kỹ thuật | Giá trị / lớp phải thử (đầu vào) | Số lần thử | Đầu ra mong đợi | Thuộc ca |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bước 3–4, người nước ngoài (C1–C3) | Bảng quyết định | 4 luật R1–R4 | 4 | R1, R3: cảnh báo, không lưu (E1); R2, R4: lưu thành công | TC_03 (Lần 1), TC_01, TC_02 (Lần 1, 2) |
| BR2 `12 ≤ số chữ số CCCD ≤ 12` | BVA (suy biến) | 11, 12, 13 chữ số | 3 | 12: lưu thành công; 11, 13: "Số CCCD phải gồm đúng 12 chữ số" | TC_03 (Lần 2), TC_01, TC_03 (Lần 4) |
| BR6 `Ngày kết thúc > 01/09/2008` | BVA một phía | `01/09/2008`, `02/09/2008`, `03/09/2008` | 3 | `01/09/2008`: "Ngày kết thúc phải sau ngày bắt đầu"; còn lại: lưu thành công | TC_03 (Lần 5), TC_01, TC_02 (Lần 2) |
| BR7 `Ngày hết hạn ≥ 10/05/2024` | BVA một phía | `09/05/2024`, `10/05/2024`, `11/05/2024` | 3 | `09/05/2024`: "Ngày hết hạn phải sau ngày cấp"; còn lại: lưu thành công | TC_03 (Lần 6), TC_01, TC_02 (Lần 2) |
| BR6 thứ tự hai ngày | EP | N: Đến ngày trước Từ ngày nhiều năm (`01/09/2026` → `01/07/2008`) | 1 | "Ngày kết thúc phải sau ngày bắt đầu" | TC_03 (Lần 3) |
| BR3 Email | EP | V: `long.lh@tlu.edu.vn`; N: `long.lh@` | 2 | N: "Email không hợp lệ" | TC_01, TC_03 (Lần 7) |
| BR4 SĐT | EP | V: `0987650001`; N: `09876abc01` | 2 | N: "Số điện thoại không hợp lệ (chỉ được nhập số)" | TC_01, TC_03 (Lần 8) |
| BR5 ngày tồn tại | EP | V: `15/05/1985`; N: Ngày sinh `31/02/1985` | 2 | N: "Ngày không hợp lệ" | TC_01, TC_03 (Lần 9) |
| BR9 file Excel (A1) | EP | V1 + V2: file mẫu 3 dòng hợp lệ; N1: `ds_nhansu.csv`; N2: dòng thiếu / sai | 3 | V: tạo 3 hồ sơ; N1: định dạng file không hợp lệ; N2: liệt kê dòng lỗi, không tạo hồ sơ | TC_04, TC_05 (Lần 1, 2) |

*Bước 2 – tính số lần thử sau khi gộp:*

- **Bảng quyết định:** 4 luật → **4** lần làm khung (R1: TC_03 Lần 1; R2: TC_01; R3: TC_02 Lần 1; R4: TC_02 Lần 2).
- **Giá trị biên:** 9 giá trị (bảng d). 5 giá trị trong miền ghép vào lần thành công đã có trong khung: CCCD 12 số, BR6 `min`, BR7 `min` ở TC_01; BR6 `min+`, BR7 `min+` ở TC_02 Lần 2 → **+0**. 4 giá trị ngoài miền thử riêng từng biến → **+4** (TC_03 Lần 2, 4, 5, 6).
- **Phân vùng tương đương (biểu mẫu):** lớp hợp lệ nằm trong TC_01; lớp "thiếu trường bắt buộc" trùng R1. Còn 4 lớp không hợp lệ (đảo thứ tự ngày công tác, Email sai, SĐT sai, ngày không tồn tại), mỗi lớp thử riêng → **+4** (TC_03 Lần 3, 7, 8, 9).
- **Phân vùng tương đương (Excel, A1):** V1, V2 không loại trừ nhau nên ghép 1 lần; N1, N2 mỗi lớp một lần → **+3** (TC_04, TC_05 Lần 1, 2).
- **Tổng số lần thử:** 4 + 4 + 4 + 3 = **15** lần.

*Bước 3 – gộp lần thử thành ca kiểm thử:* các lần thử có **cùng các bước thực hiện** và **cùng loại đầu ra** được gộp vào một ca, mỗi lần thử là một dòng "Lần" trong cột dữ liệu:

| Ca | Các bước | Loại đầu ra | Số lần thử |
| :--- | :--- | :--- | :---: |
| TC_UC1.31_01 | Nhập đủ các tab, không chọn "Người nước ngoài", lưu | Lưu thành công | 1 |
| TC_UC1.31_02 | Chọn "Người nước ngoài", thiếu rồi đủ trường mở rộng | E1, rồi lưu thành công | 2 |
| TC_UC1.31_03 | Như TC_01, thay một trường sai, lưu | Cảnh báo, đánh dấu tab (E1) | 9 |
| TC_UC1.31_04 | Nhập từ Excel theo file mẫu hợp lệ | Tạo 3 hồ sơ | 1 |
| TC_UC1.31_05 | Nhập từ Excel với file / dữ liệu sai | Báo lỗi, không tạo hồ sơ | 2 |
| **Tổng** | | | **5 ca, 15 lần thử** |

**f) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.31_01** | Thêm mới hồ sơ với đầy đủ thông tin hợp lệ | Bảng QĐ (R2), BVA (BR2 min = max; BR6 min; BR7 min) | 1. Tại màn hình danh sách, nhấn "Thêm mới".<br>2. Nhập đủ các tab, không chọn "Người nước ngoài".<br>3. Nhấn "Lưu". | Họ tên: `Lê Hoàng Long`<br>Ngày sinh: `15/05/1985`<br>CCCD: `001085012399`<br>Email: `long.lh@tlu.edu.vn`<br>SĐT: `0987650001`<br>Công tác: `Trường ĐH Bách khoa Hà Nội`, từ `01/09/2008` đến `02/09/2008`<br>Chứng chỉ: cấp `10/05/2024`, hết hạn `10/05/2024`<br>Ảnh: `chan_dung.jpg`<br>Bằng: `bang_ths.pdf` | Báo thành công; sinh mã `CB2026015`; Trạng thái hợp đồng "Chưa hợp đồng", Trạng thái làm việc "Đang chờ xét"; lịch sử ghi nhận việc tạo hồ sơ. |
| **TC_UC1.31_02** | Thêm mới nhân sự người nước ngoài: thiếu rồi đủ trường mở rộng | Bảng QĐ (R3, R4), BVA (BR6 min+; BR7 min+) | 1. Như TC_UC1.31_01, bước 1–2.<br>2. Chọn "Người nước ngoài", nhập trường mở rộng theo Lần 1, nhấn "Lưu".<br>3. Bổ sung theo Lần 2, nhấn "Lưu". | Họ tên: `Anna Müller`, CCCD: `276090012301`<br>Công tác: từ `01/09/2008` đến `03/09/2008`<br>Chứng chỉ: cấp `10/05/2024`, hết hạn `11/05/2024`<br>Lần 1: Số Visa *(trống)*, PDF GPLĐ *(không tải)*<br>Lần 2: Visa `VN2026777`, Hộ chiếu `C7654321`, GPLĐ `LD-2026-101` (cùng hết hạn `30/06/2028`), File `gpld_anna.pdf` | Sau khi chọn, hiển thị thêm 7 trường bắt buộc mở rộng.<br>Lần 1: cảnh báo, đánh dấu tab chứa thông tin người nước ngoài, không lưu (E1).<br>Lần 2: lưu thành công, hồ sơ "Đang chờ xét", "Chưa hợp đồng". |
| **TC_UC1.31_03** | Thiếu thông tin bắt buộc chung, sai định dạng hoặc thời gian mâu thuẫn | Bảng QĐ (R1), EP (BR3–BR6 sai), BVA (BR2 min-, max+; BR6 min-; BR7 min-) | Như TC_UC1.31_01, thay giá trị dưới đây rồi nhấn "Lưu". | Lần 1: Họ tên *(trống)*, không tải ảnh chân dung<br>Lần 2: CCCD `00108501239` (11 số)<br>Lần 3: Công tác từ `01/09/2026` đến `01/07/2008`<br>Lần 4: CCCD `0010850123990` (13 số)<br>Lần 5: Công tác từ `01/09/2008` đến `01/09/2008`<br>Lần 6: Chứng chỉ cấp `10/05/2024`, hết hạn `09/05/2024`<br>Lần 7: Email `long.lh@`<br>Lần 8: SĐT `09876abc01`<br>Lần 9: Ngày sinh `31/02/1985` | Mỗi lần: cảnh báo trường thiếu/sai, đánh dấu đúng tab chứa trường đó, không lưu, quay lại bước nhập (E1).<br>Lần 2, 4: "Số CCCD phải gồm đúng 12 chữ số"; Lần 3, 5: "Ngày kết thúc phải sau ngày bắt đầu"; Lần 6: "Ngày hết hạn phải sau ngày cấp"; Lần 7: "Email không hợp lệ"; Lần 8: "Số điện thoại không hợp lệ (chỉ được nhập số)"; Lần 9: "Ngày không hợp lệ". |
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


**Đặc tả chi tiết chức năng**

- *Mục đích nghiệp vụ:* ghi nhận việc một nhân sự rời trường: chuyển trạng thái làm việc sang "Đã thôi việc", kết thúc hợp đồng còn lại, gỡ khỏi đơn vị công tác và khóa tài khoản để nhân sự không còn truy cập hệ thống, không còn được tính vào đơn vị.
- *Phạm vi:* mỗi lần **một** nhân sự; hồ sơ không bị xóa (vẫn tìm thấy ở UC 1.29). Nếu nhân sự còn HĐ "Còn hiệu lực", hợp đồng được thanh lý trước hạn ngay trong UC này (A1), không phải thực hiện riêng UC 1.28.
- *Thứ tự xử lý:* (1) bước 1: kiểm tra trạng thái làm việc (BR1) → (2) bước 2: kiểm tra chức vụ (BR2), xác định trạng thái hợp đồng để quyết định có yêu cầu Lý do thanh lý không (A1, BR6) → (3) khi xác nhận: kiểm tra Ngày thôi việc (BR3), Lý do thôi việc (BR4), Lý do thanh lý (BR5) → (4) bước 4–5: cập nhật đồng thời trạng thái làm việc, hợp đồng, đơn vị, tài khoản. Gặp lỗi ở bước nào thì dừng ở bước đó.

*Các trường dữ liệu đầu vào (hộp thoại "Đánh dấu thôi việc"):*

| STT | Trường | Kiểu / cách nhập | Bắt buộc | Miền giá trị, định dạng | Mặc định | Ví dụ hợp lệ | Quy tắc |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| 1 | Nhân sự | Chọn trên danh sách hồ sơ | Có | Hồ sơ đã tồn tại, trạng thái làm việc khác "Đã thôi việc", không giữ chức vụ quản lý | – | `CB2025108` | BR1, BR2 |
| 2 | Ngày thôi việc | Ngày `dd/mm/yyyy` | Có | Ngày tồn tại trên lịch; đặc tả không so sánh với ngày nào khác | Trống | `30/09/2026` | BR3 |
| 3 | Lý do thôi việc | Chuỗi ký tự | Có | `1 ≤ độ dài ≤ 1000` ký tự, không tính khoảng trắng hai đầu | Trống | `Chuyển công tác theo nguyện vọng` | BR4 |
| 4 | Lý do thanh lý hợp đồng trước hạn | Chuỗi ký tự | Có khi nhân sự có HĐ "Còn hiệu lực"; không hiện trong trường hợp khác | `1 ≤ độ dài ≤ 1000` ký tự, không tính khoảng trắng hai đầu | Trống | `Thỏa thuận chấm dứt HĐ trước hạn` | BR5, BR6 |
| 5 | Xác nhận thao tác | Nút "Xác nhận" / "Hủy" | Có | Xác nhận hoặc Hủy | – | Xác nhận | E3 |

*Ràng buộc giữa các trường:*

| Mã | Các trường liên quan | Ràng buộc | Hệ quả khi vi phạm |
| :--- | :--- | :--- | :--- |
| RB1 | Trạng thái làm việc → chức năng | "Đã thôi việc" thì nút bị vô hiệu hóa / cảnh báo, không mở hộp thoại | E1, use case kết thúc |
| RB2 | Chức vụ → thao tác | Đang giữ chức vụ quản lý (Trưởng khoa, Trưởng bộ môn...) thì chặn, phải bãi nhiệm trước; dữ liệu đã nhập không được lưu | E2, use case kết thúc |
| RB3 | Trạng thái HĐ → Lý do thanh lý và kết quả HĐ | "Còn hiệu lực": hiện cảnh báo A1, Lý do thanh lý bắt buộc (BR5), HĐ → "Hết hiệu lực"; "Chờ gia hạn": không hỏi Lý do thanh lý nhưng HĐ vẫn → "Hết hiệu lực" (BR6); trạng thái khác: không hỏi, HĐ giữ nguyên | Lỗi BR5 nếu Lý do thanh lý sai |
| RB4 | "Đã thôi việc" ↔ HĐ, đơn vị, tài khoản | Bốn thay đổi (trạng thái làm việc, HĐ nếu "Còn hiệu lực" / "Chờ gia hạn", rời đơn vị, khóa tài khoản) xảy ra cùng nhau khi xác nhận hợp lệ; lỗi ở bất kỳ trường nào thì không thay đổi gì | – |
| RB5 | Ngày thôi việc ↔ các ngày khác | Đặc tả không ràng buộc Ngày thôi việc với ngày hiện tại hay ngày của HĐ; chỉ cần là ngày tồn tại | – |

*Đầu ra của chức năng:*

| Tình huống | Đầu ra trên giao diện | Thay đổi dữ liệu trong hệ thống |
| :--- | :--- | :--- |
| Hợp lệ, HĐ không "Còn hiệu lực" / "Chờ gia hạn" | Thông báo thành công, không có cảnh báo thanh lý | Trạng thái làm việc "Đã thôi việc", lưu Ngày và Lý do thôi việc; nhân sự rời đơn vị; tài khoản liên kết "Bị khóa"; HĐ giữ nguyên |
| Hợp lệ, HĐ "Còn hiệu lực" (A1) | Cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn.", rồi thành công | Như trên, thêm: HĐ "Hết hiệu lực", lưu Lý do thanh lý |
| Hợp lệ, HĐ "Chờ gia hạn" | Thành công, không có cảnh báo thanh lý | Như dòng đầu, thêm: HĐ "Hết hiệu lực" |
| Nhân sự đã thôi việc | Nút vô hiệu hóa hoặc "Nhân sự này đã được đánh dấu thôi việc trước đó." (E1) | Không thay đổi |
| Nhân sự đang giữ chức vụ quản lý | "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." (E2) | Không thay đổi |
| Ngày / Lý do không hợp lệ | Thông báo theo BR3–BR5, không cho xác nhận | Không thay đổi |
| Phòng TCCB chọn "Hủy" | Quay lại danh sách nhân sự (E3) | Không thay đổi |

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

**e) Từ ràng buộc đến số ca kiểm thử**

*Bước 1 – mỗi ràng buộc sinh ra bao nhiêu lần thử (đầu vào → đầu ra):*

| Ràng buộc | Kỹ thuật | Giá trị / lớp phải thử (đầu vào) | Số lần thử | Đầu ra mong đợi | Thuộc ca |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bước 1, 2, A1, E1–E3 (C1–C4) | Bảng quyết định (tổng quát) | 6 luật R1–R6 | 6 | R1: E1; R2: E2; R3: quay lại danh sách (E3); R4: cảnh báo thanh lý, HĐ "Hết hiệu lực", "Đã thôi việc"; R5: HĐ "Hết hiệu lực", "Đã thôi việc"; R6: "Đã thôi việc" | TC_04 (Lần 1, 2), TC_05 (Lần 4), TC_02 (Lần 2), TC_03, TC_01 (Lần 1) |
| BR4 Lý do thôi việc `1..1000` | BVA mạnh | 0, 1, 2, 500, 999, 1000, 1001 ký tự | 7 | 1–1000: thôi việc thành công; 0: "Lý do thôi việc không được để trống"; 1001: "Lý do thôi việc không được quá 1000 ký tự" | TC_05 (Lần 2), TC_01 (Lần 2, 3), TC_02 (Lần 6), TC_01 (Lần 4, 5), TC_05 (Lần 3) |
| BR5 Lý do thanh lý `1..1000` | BVA mạnh | 0, 1, 2, 500, 999, 1000, 1001 ký tự | 7 | 1–1000: thành công; 0: "Lý do thanh lý hợp đồng trước hạn không được để trống"; 1001: "Lý do thanh lý hợp đồng không được quá 1000 ký tự" | TC_02 (Lần 1, 4, 5, 6, 7, 8, 3) |
| BR3 Ngày thôi việc | EP | V1: `30/09/2026`; N1: `31/09/2026` | 2 | V1: tiếp tục; N1: "Ngày thôi việc không hợp lệ" | TC_01, TC_05 (Lần 1) |
| BR4, BR5 theo lớp | EP | V2, V3 (1–1000 ký tự); N2, N3 (trống); N4, N5 (> 1000 ký tự) | 0 (trùng giá trị biên) | Như hai dòng BVA | TC_01, TC_02, TC_05 |

*Bước 2 – tính số lần thử sau khi gộp:*

- **Bảng quyết định:** bảng tổng quát, kiểm tra đầy đủ 24 = 2 × 2 × 3 × 2; 6 luật → **6** lần làm khung (R1, R2: TC_04 Lần 1, 2; R3: TC_05 Lần 4; R4: TC_02 Lần 2; R5: TC_03; R6: TC_01 Lần 1).
- **Giá trị biên:** n = 2, biên mạnh 6n = 12 giá trị cộng 1 bộ `nom` chung (500 – 500) = **13** điểm. Mỗi lần chỉ thay một biến, biến kia giữ giá trị danh nghĩa; BR5 chỉ xuất hiện với nhân sự có HĐ "Còn hiệu lực" nên giá trị của BR4 thử ở nhân sự không có HĐ còn hiệu lực (TC_01, TC_05), chỉ bộ `nom` ghép chung ở TC_02 Lần 6. Không điểm nào trùng lần của khung → **+13** (BR4: TC_01 Lần 2–5, TC_02 Lần 6, TC_05 Lần 2, 3; BR5: TC_02 Lần 1, 3, 4, 5, 7, 8).
- **Phân vùng tương đương:** V1, V2, V3 nằm trong khung; N2–N5 trùng giá trị 0 và 1001 của BVA → **+0**; N1 thử riêng → **+1** (TC_05 Lần 1).
- **Tổng số lần thử:** 6 + 13 + 1 = **20** lần.

*Bước 3 – gộp lần thử thành ca kiểm thử:* các lần thử có **cùng các bước thực hiện** và **cùng loại đầu ra** được gộp vào một ca, mỗi lần thử là một dòng "Lần" trong cột dữ liệu:

| Ca | Các bước | Loại đầu ra | Số lần thử |
| :--- | :--- | :--- | :---: |
| TC_UC1.33_01 | Thôi việc nhân sự có HĐ "Hết hiệu lực", nhập ngày, lý do, xác nhận | Thôi việc thành công, HĐ giữ nguyên | 5 |
| TC_UC1.33_02 | Thôi việc nhân sự có HĐ "Còn hiệu lực", nhập thêm Lý do thanh lý | Cảnh báo A1, rồi lỗi BR5 hoặc thôi việc thành công | 8 |
| TC_UC1.33_03 | Thôi việc nhân sự có HĐ "Chờ gia hạn" | Thôi việc thành công, HĐ "Hết hiệu lực" | 1 |
| TC_UC1.33_04 | Chọn nhân sự đã thôi việc / đang giữ chức vụ | Bị chặn (E1, E2) | 2 |
| TC_UC1.33_05 | Nhập ngày / lý do sai hoặc chọn "Hủy" | Báo lỗi hoặc quay lại danh sách, không đổi dữ liệu | 4 |
| **Tổng** | | | **5 ca, 20 lần thử** |

**f) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.33_01** | Thôi việc nhân sự có hợp đồng đã hết hiệu lực, Lý do tại biên hợp lệ | Bảng QĐ (R6), EP (V1, V2), BVA (BR4 min, min+, max-, max) | Tiền đề: CB2025108 "Đang công tác" tại Bộ môn Tin học, không chức vụ, HĐ "Hết hiệu lực"; khôi phục hồ sơ, tài khoản giữa các lần.<br>1. Chọn "Đánh dấu thôi việc" tại CB2025108.<br>2. Nhập ngày, lý do thôi việc.<br>3. Xác nhận. | Ngày thôi việc: `30/09/2026`<br>Lần 1: Lý do `Chuyển công tác theo nguyện vọng`<br>Lần 2 (1 ký tự): `N`<br>Lần 3 (2 ký tự): `NV`<br>Lần 4: chuỗi 999 ký tự<br>Lần 5: chuỗi 1000 ký tự | Cả 5 lần: không hiện cảnh báo thanh lý. "Đã thôi việc", gỡ khỏi Bộ môn Tin học, HĐ vẫn "Hết hiệu lực", tài khoản liên kết "Bị khóa"; lý do lưu đúng, đủ độ dài. |
| **TC_UC1.33_02** | Thôi việc khi hợp đồng còn hiệu lực, Lý do thanh lý trống, quá dài và tại biên hợp lệ | Bảng QĐ (R4), EP (V3, N3, N5), BVA (BR5 min-, min, min+, nom, max-, max, max+; BR4 nom) | Tiền đề: CB2025107 có HĐ "Còn hiệu lực" đến 31/12/2027; khôi phục hồ sơ, HĐ, tài khoản sau mỗi lần thành công.<br>1. Chọn "Đánh dấu thôi việc" tại CB2025107.<br>2. Nhập ngày, lý do thôi việc, lý do thanh lý theo Lần 1, xác nhận.<br>3. Lặp lại bước 1–2 với từng lần tiếp theo. | Ngày thôi việc: `30/09/2026`<br>Lý do thôi việc: `Định cư nước ngoài` (trừ Lần 6)<br>Lần 1: Lý do thanh lý *(trống)*<br>Lần 2: Lý do thanh lý `Thỏa thuận chấm dứt HĐ trước hạn`<br>Lần 3: Lý do thanh lý chuỗi 1001 ký tự<br>Lần 4 (1 ký tự): `T`<br>Lần 5 (2 ký tự): `TT`<br>Lần 6: Lý do thôi việc và Lý do thanh lý đều là chuỗi 500 ký tự<br>Lần 7: Lý do thanh lý chuỗi 999 ký tự<br>Lần 8: Lý do thanh lý chuỗi 1000 ký tự | Mỗi lần hiện cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." (A1).<br>Lần 1: không cho xác nhận, báo "Lý do thanh lý hợp đồng trước hạn không được để trống"; Lần 3: báo "Lý do thanh lý hợp đồng không được quá 1000 ký tự"; ở hai lần này HĐ vẫn "Còn hiệu lực", vẫn "Đang công tác".<br>Lần 2, 4–8: HĐ "Hết hiệu lực", "Đã thôi việc", tài khoản "Bị khóa". |
| **TC_UC1.33_03** | Thôi việc khi hợp đồng "Chờ gia hạn" | Bảng QĐ (R5) | Tiền đề: CB2025102 có HĐ "Chờ gia hạn".<br>Như TC_UC1.33_01, với CB2025102. | Ngày thôi việc: `30/09/2026`<br>Lý do: `Không có nhu cầu ký tiếp` | Không hiện cảnh báo thanh lý; HĐ "Hết hiệu lực", "Đã thôi việc", gỡ khỏi Khoa CNTT, tài khoản "Bị khóa". |
| **TC_UC1.33_04** | Nhân sự đã thôi việc hoặc đang giữ chức vụ Trưởng khoa | Bảng QĐ (R1, R2) | Tiền đề: CB2025101 là Trưởng khoa Khoa CNTT.<br>1. Tại danh sách, chọn "Đánh dấu thôi việc" tại nhân sự.<br>2. Với Lần 2: nhập ngày, lý do thôi việc, xác nhận. | Lần 1: `CB2025105` ("Đã thôi việc")<br>Lần 2: `CB2025101`, Ngày `30/09/2026`, Lý do `Nghỉ hưu` | Lần 1: nút bị vô hiệu hóa hoặc báo "Nhân sự này đã được đánh dấu thôi việc trước đó." (E1).<br>Lần 2: chặn, báo "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." (E2); vẫn "Đang công tác", tài khoản "Hoạt động". |
| **TC_UC1.33_05** | Ngày/lý do thôi việc không hợp lệ hoặc hủy tại bước xác nhận | Bảng QĐ (R3), EP (N1, N2, N4), BVA (BR4 min-, max+) | 1. Chọn "Đánh dấu thôi việc" tại CB2025108, nhập dữ liệu dưới đây.<br>2. Lần 1–3: xác nhận; Lần 4: chọn "Hủy".<br>3. Mở lại hồ sơ. | Lần 1: Ngày `31/09/2026`, Lý do `Nghỉ việc`<br>Lần 2: Ngày `30/09/2026`, Lý do *(trống)*<br>Lần 3: Ngày `30/09/2026`, Lý do chuỗi 1001 ký tự<br>Lần 4: Ngày `30/09/2026`, Lý do `Nghỉ việc` | Lần 1: báo "Ngày thôi việc không hợp lệ"; Lần 2: báo "Lý do thôi việc không được để trống"; Lần 3: báo "Lý do thôi việc không được quá 1000 ký tự"; ba lần này không cập nhật trạng thái.<br>Lần 4: quay lại danh sách nhân sự (E3).<br>Trạng thái, đơn vị, hợp đồng, tài khoản không đổi. |

