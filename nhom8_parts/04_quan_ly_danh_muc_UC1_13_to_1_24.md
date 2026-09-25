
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

