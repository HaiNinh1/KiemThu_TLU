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
*Kỹ thuật áp dụng: Bảng quyết định (Decision Table) cho quy tắc ký hợp đồng, Phân tích giá trị biên (BVA) 4n + 1 và 6n, Kiểm thử logic ngày giờ và giá trị đặc biệt, Phân vùng tương đương (EP) yếu/mạnh, Kiểm thử dựa trên kinh nghiệm*

**a) Dữ liệu chuẩn bị và quy ước tính thời gian**

Dùng các loại hợp đồng L1, L2, L3 như UC 1.20 (L1 "Hợp đồng xác định thời hạn": tối thiểu 12 tháng, tối đa 36 tháng, gia hạn tối đa 1 lần, chờ gia hạn 30 ngày; L2 "Hợp đồng ngắn hạn": 1 / 11 / 2 / 15; L3 "Hợp đồng thời vụ": "Ngừng sử dụng"). Ngày hiện tại D = 25/09/2026. Khôi phục CSDL kiểm thử trước mỗi ca và giữa các lần trong cùng một ca.

| Mã nhân sự | Họ tên | Trạng thái hợp đồng | Hợp đồng hiện tại | Số lần đã ký L1 |
| :--- | :--- | :--- | :--- | :---: |
| CB2026101 | Nguyễn Văn An | Chưa hợp đồng | Không có | 0 |
| CB2026102 | Trần Thị Bình | Còn hiệu lực | `HĐ-2025-102`, L1, 11/10/2025 – 10/10/2026 (còn 15 ngày) | 1 |
| CB2026103 | Lê Văn Cường | Còn hiệu lực | `HĐ-2024-103`, L1, hiệu lực 01/10/2024, ngày hết hạn chỉnh theo từng lần của ca BVA | 1 |
| CB2026104 | Phạm Thị Dung | Chờ gia hạn | `HĐ-2024-104`, L1, 21/09/2024 – 20/09/2026 | 1 |
| CB2026105 | Hoàng Văn Em | Còn hiệu lực | `HĐ-2025-105`, L1, 01/01/2025 – 31/12/2027 (còn 462 ngày) | 1 |
| CB2026106 | Vũ Thị Hoa | Chờ gia hạn | `HĐ-2023-106` (L1, 21/09/2023 – 20/09/2025) và `HĐ-2025-106` (L1, 21/09/2025 – 20/09/2026) | 2 |
| CB2026107 | Đỗ Văn Giang | Chưa có hiệu lực | `HĐ-2026-201`, L1, 01/11/2026 – 31/10/2027 | 1 |
| CB2026108 | Bùi Thị Hạnh | Hết hiệu lực (trạng thái làm việc "Đã thôi việc") | `HĐ-2023-108`, L2, 01/03/2023 – 31/01/2024 | 0 |

Quy ước tính thời gian *(giả định, đặc tả không định nghĩa)*:

- **Thời hạn hợp đồng N tháng**: Ngày hết hạn = Ngày hiệu lực + N tháng − 1 ngày. Ví dụ hợp đồng 12 tháng hiệu lực 11/10/2026 hết hạn 10/10/2027. Hợp đồng hợp lệ với loại L1 khi Ngày hết hạn nằm trong khoảng [Ngày hiệu lực + 12 tháng − 1 ngày, Ngày hiệu lực + 36 tháng − 1 ngày].
- **Thời gian còn lại r** (ngày) của hợp đồng hiện tại = Ngày hết hạn − Ngày hiện tại. Với L1, nhân sự "Còn hiệu lực" được tạo hợp đồng mới khi 0 ≤ r ≤ 30.
- **Số lần ký tối đa** của một loại = 1 (lần ký đầu) + Số lần gia hạn tối đa. Với L1: 1 + 1 = 2 lần.

**b) Bảng quyết định**

*Bảng 1 – Điều kiện được tạo hợp đồng mới tại bước 4* (nhân sự đã tồn tại):

- **K1:** Trạng thái hợp đồng của nhân sự là "Chưa hợp đồng".
- **K2:** Trạng thái hợp đồng của nhân sự là "Chờ gia hạn".
- **K3:** Trạng thái hợp đồng của nhân sự là "Còn hiệu lực".
- **K4:** Thời gian còn lại của hợp đồng hiện tại ≤ thời gian chờ gia hạn của loại hợp đồng tương ứng.

Hành động: **B1** cho phép tiếp tục sang bước 5; **B2** từ chối, hiển thị "Không thể tạo hợp đồng mới" (E1).

| Điều kiện / Hành động | Q1 | Q2 | Q3 | Q4 | Q5 | Q6 | Q7 | Q8 | Q9 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| K1: "Chưa hợp đồng" | T | T | T | F | F | F | F | F | F |
| K2: "Chờ gia hạn" | T | F | F | T | T | T | F | F | F |
| K3: "Còn hiệu lực" | – | T | F | T | F | F | T | T | F |
| K4: Thời gian còn lại ≤ thời gian chờ | – | – | – | – | T | F | T | F | – |
| B1: Cho phép tiếp tục | ? | ? | X | ? | X | ? | X | | |
| B2: Từ chối (E1) | ? | ? | | ? | | ? | | X | X |
| Ghi chú | Không khả thi | Không khả thi | | Không khả thi | | Không khả thi | | | *(giả định)* |
| Ca kiểm thử tương ứng | — | — | TC_UC1.25_01 | — | TC_UC1.25_04 | — | TC_UC1.25_05, TC_UC1.25_09 | TC_UC1.25_10, TC_UC1.25_11 | TC_UC1.25_14, TC_UC1.25_15 |

*Kiểm tra đầy đủ* (mỗi `–` tính ×2): Q1 có 2 dấu `–` → 2² = 4; Q2, Q3, Q4, Q9 mỗi cột có 1 dấu `–` → 2¹ = 2; Q5, Q6, Q7, Q8 không có `–` → 1. Tổng = 4 + 2 + 2 + 2 + 1 + 1 + 1 + 1 + 2 = 16 = 2⁴. Các cột Q1, Q2, Q4 không khả thi vì một nhân sự chỉ có một trạng thái hợp đồng tại một thời điểm (K1, K2, K3 loại trừ nhau); Q6 không khả thi vì hợp đồng chỉ chuyển sang "Chờ gia hạn" khi thời gian còn lại ≤ thời gian chờ (theo UC 1.34). Ở Q3 và Q9, K4 không ảnh hưởng kết quả. Q9 là các trạng thái còn lại ("Chưa có hiệu lực", "Hết hiệu lực"): bước 4 không cho phép nên nhóm giả định kết quả là E1. *Nhất quán:* các cột khác nhau ở ít nhất một điều kiện K1 → K4 có giá trị T/F cụ thể.

*Bảng 2 – Toàn bộ luồng thêm mới hợp đồng:*

- **C1:** Mã nhân sự tồn tại (bước 4).
- **C2:** Nhân sự đủ điều kiện tạo hợp đồng mới theo Bảng 1 (bước 4).
- **C3:** Số lần đã ký loại hợp đồng được chọn < số lần ký tối đa (bước 6).
- **C4:** Dữ liệu thời gian hợp lệ: đủ các trường bắt buộc, thời hạn nằm trong [min, max] của loại hợp đồng, ngày hiệu lực mới > ngày hết hạn hợp đồng cũ chưa chấm dứt (bước 8).
- **C5:** Ngày hiệu lực > Ngày hiện tại (bước 10).

Hành động:

- **A1:** Từ chối, hiển thị "Không thể tạo hợp đồng mới". Use case kết thúc (E1).
- **A2:** Không cho tiếp tục, hiển thị "Vui lòng chọn loại hợp đồng khác.", quay lại bước 5 (E2).
- **A3:** Hiển thị "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước", quay lại bước 5 (E3).
- **A4:** Lưu hợp đồng với trạng thái "Chưa có hiệu lực", cập nhật trạng thái hợp đồng của nhân sự theo hợp đồng mới nhất, thông báo thành công.
- **A5:** Lưu hợp đồng với trạng thái "Còn hiệu lực", cập nhật trạng thái hợp đồng của nhân sự theo hợp đồng mới nhất, thông báo thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| C1: Mã nhân sự tồn tại | F | T | T | T | T | T |
| C2: Đủ điều kiện theo Bảng 1 | – | F | T | T | T | T |
| C3: Chưa đạt số lần ký tối đa | – | – | F | T | T | T |
| C4: Dữ liệu thời gian hợp lệ | – | – | – | F | T | T |
| C5: Ngày hiệu lực > Ngày hiện tại | – | – | – | – | T | F |
| A1: "Không thể tạo hợp đồng mới" (E1) | X | X | | | | |
| A2: "Vui lòng chọn loại hợp đồng khác." (E2) | | | X | | | |
| A3: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3) | | | | X | | |
| A4: Lưu, trạng thái "Chưa có hiệu lực" | | | | | X | |
| A5: Lưu, trạng thái "Còn hiệu lực" | | | | | | X |
| Ca kiểm thử tương ứng | TC_UC1.25_12 | TC_UC1.25_10, 11, 14, 15 | TC_UC1.25_16 | TC_UC1.25_07, 08, 13, 18, 19, 20, 28 | TC_UC1.25_02, 05, 06, 09 | TC_UC1.25_01, 03, 04 |

*Kiểm tra đầy đủ* (mỗi `–` tính ×2): R1 = 2⁴ = 16, R2 = 2³ = 8, R3 = 2² = 4, R4 = 2¹ = 2, R5 = 1, R6 = 1. Tổng = 16 + 8 + 4 + 2 + 1 + 1 = 32 = 2⁵. *Nhất quán:* mỗi cột Rk có C1 → C(k−1) là T và Ck là F (riêng R5, R6 khác nhau ở C5), nên không có hai cột cùng khớp một tổ hợp.

**c) Phân vùng tương đương**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Nhân sự (mã và trạng thái hợp đồng) | V1: "Chưa hợp đồng"; V2: "Chờ gia hạn"; V3: "Còn hiệu lực", r ≤ thời gian chờ | N1: "Còn hiệu lực", r > thời gian chờ; N2: Trạng thái khác ("Chưa có hiệu lực", "Hết hiệu lực") *(giả định)*; N3: Mã không tồn tại; N4: Mã để trống *(giả định)* |
| Loại hợp đồng | V4: "Đang sử dụng", chưa đạt số lần ký tối đa | N5: Đã đạt số lần ký tối đa; N6: "Ngừng sử dụng" (không có trong danh sách chọn); N7: Không chọn *(giả định)* |
| Thời hạn hợp đồng | V5: min ≤ thời hạn ≤ max của loại hợp đồng | N8: Nhỏ hơn min; N9: Lớn hơn max; N10: Ngày hết hạn trước Ngày hiệu lực |
| Ngày hiệu lực so với hợp đồng cũ | V6: Lớn hơn ngày hết hạn hợp đồng cũ chưa chấm dứt, hoặc không có hợp đồng cũ | N11: Nhỏ hơn hoặc bằng ngày hết hạn hợp đồng cũ |
| Trường bắt buộc (Số HĐ, Ngày ký, Ngày hiệu lực, Ngày hết hạn, Đơn vị công tác) | V7: Nhập đủ | N12: Thiếu ít nhất một trường |
| File PDF bản hợp đồng giấy | V8: File PDF ≤ 10 MB; V9: Không tải file *(giả định không bắt buộc)* | N13: Không phải PDF; N14: Lớn hơn 10 MB *(giả định)* |
| Ngày hiệu lực so với ngày hiện tại (quyết định đầu ra) | V10: > D → "Chưa có hiệu lực"; V11: ≤ D → "Còn hiệu lực" | — |
| Vai trò người dùng | V12: Phòng TCCB | N15: Vai trò khác (Phòng TCKT) |

Xét 6 biến đầu: Nhân sự 7 lớp; Loại hợp đồng 4; Thời hạn 4; Ngày hiệu lực so với hợp đồng cũ 2; Trường bắt buộc 2; File PDF 4. Biến "Ngày hiệu lực so với ngày hiện tại" chỉ có lớp hợp lệ và quyết định trạng thái đầu ra, được phủ bằng BVA ở mục (d); vai trò phủ riêng ở TC_UC1.25_29.

→ **Yếu** = max(7, 4, 4, 2, 2, 4) = **7 ca**; **Mạnh** = 7 × 4 × 4 × 2 × 2 × 4 = **3584 ca**.

*Lớp tương đương yếu* (ghép theo đường chéo, lớp nào hết thì quay vòng):

| TT | Nhân sự | Loại HĐ | Thời hạn | So với HĐ cũ | Bắt buộc | File | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V4 | V5 | V6 | V7 | V8 | Tạo hợp đồng thành công | TC_UC1.25_01 |
| 2 | V2 | N5 | N8 | N11 | N12 | V9 | E2 — dừng ở bước 6 | TC_UC1.25_16 |
| 3 | V3 | N6 | N9 | V6 | V7 | N13 | Loại "Ngừng sử dụng" không có trong danh sách chọn | TC_UC1.25_17 |
| 4 | N1 | N7 | N10 | N11 | N12 | N14 | E1 — dừng ở bước 4 | TC_UC1.25_10 |
| 5 | N2 | V4 | V5 | V6 | V7 | V8 | E1 *(giả định)* | TC_UC1.25_14 |
| 6 | N3 | N5 | N8 | N11 | N12 | V9 | E1 | TC_UC1.25_12 |
| 7 | N4 | N6 | N9 | V6 | V7 | N13 | Yêu cầu nhập mã nhân sự *(giả định)* | TC_UC1.25_12 (lần 2) |

*Lớp tương đương mạnh* (3584 ca; Nhân sự đổi chậm nhất, File đổi nhanh nhất):

| TT | Nhân sự | Loại HĐ | Thời hạn | So với HĐ cũ | Bắt buộc | File | Kết quả mong đợi |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | V1 | V4 | V5 | V6 | V7 | V8 | Tạo thành công |
| 2 | V1 | V4 | V5 | V6 | V7 | V9 | Tạo thành công |
| 3 | V1 | V4 | V5 | V6 | V7 | N13 | Từ chối file *(giả định)* |
| 4 | V1 | V4 | V5 | V6 | V7 | N14 | Từ chối file *(giả định)* |
| 5 | V1 | V4 | V5 | V6 | N12 | V8 | E3 |
| 6 | V1 | V4 | V5 | V6 | N12 | V9 | E3 |
| 7 | V1 | V4 | V5 | V6 | N12 | N13 | E3 |
| 8 | V1 | V4 | V5 | V6 | N12 | N14 | E3 |
| … | … | … | … | … | … | … | … |
| 3584 | N4 | N7 | N10 | N11 | N12 | N14 | Yêu cầu nhập mã nhân sự *(giả định)* |

Mỗi lớp Nhân sự ứng với 4 × 4 × 2 × 2 × 4 = 256 ca. 4 lớp không hợp lệ N1 → N4 cho 1024 ca dừng ở bước 4. Trong 768 ca có V1, V2, V3: 128 ca "V1 và N11" là **không khả thi** (nhân sự "Chưa hợp đồng" không có hợp đồng cũ để trùng); chỉ **6 ca** tạo thành công (V1, V2, V3 kết hợp V4, V5, V6, V7 và V8 hoặc V9). Ở bảng yếu, các lớp N7 → N14 bị che vì dòng 2 dừng ở bước 6, dòng 3 không chọn được loại hợp đồng, dòng 4, 6, 7 dừng ở bước 4. Mỗi lớp này được phủ riêng: N7 — TC_UC1.25_13, N8 — TC_UC1.25_07, N9 — TC_UC1.25_08, N10 — TC_UC1.25_19, N11 — TC_UC1.25_18, N12 — TC_UC1.25_20, N13 — TC_UC1.25_22, N14 — TC_UC1.25_23.

**d) Phân tích giá trị biên và logic ngày giờ**

*d1) BVA hai biến: thời hạn hợp đồng mới và thời gian còn lại của hợp đồng hiện tại*

- **X1** = Thời hạn hợp đồng mới (tháng), loại L1: miền [12, 36] (Số tháng tối thiểu/tối đa của L1 ở UC 1.20).
- **X2** = Thời gian còn lại r (ngày) của hợp đồng L1 đang "Còn hiệu lực": miền [0, 30] (30 = thời gian chờ gia hạn của L1).

Với n = 2: biên thường 4n + 1 = **9** ca, biên mạnh 6n = **12** ca. Giá trị nom: X1 = 24, X2 = 15. Hợp đồng mới luôn có Ngày hiệu lực = Ngày hết hạn hợp đồng cũ + 1 ngày (không trùng).

X2(min-) = −1 nghĩa là hợp đồng đã qua ngày hết hạn nhưng vẫn ở trạng thái "Còn hiệu lực". Trạng thái này không tồn tại (khi thời gian còn lại ≤ 30 ngày, UC 1.34 đã chuyển hợp đồng sang "Chờ gia hạn"; lớp "Chờ gia hạn" được kiểm ở TC_UC1.25_04), nên điểm này **không khả thi**. Biên mạnh vì vậy còn 12 − 1 = **11** ca thực hiện được; tổng số điểm khác nhau cần chạy là 9 + 3 = **12**.

| TT | X1 (tháng) | X2 (ngày) | Loại giá trị | Thuộc bảng | Dữ liệu ngày (HĐ cũ hết hạn → HĐ mới) | Kết quả mong đợi | Ca kiểm thử |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | 24 | 15 | nom – nom | 4n + 1 | CB2026102: cũ `10/10/2026` → mới `11/10/2026` – `10/10/2028` | Tạo thành công, "Chưa có hiệu lực" | TC_UC1.25_05 |
| 2 | X1(min-) = 11 | 15 | dưới biên dưới X1 | 6n | CB2026102: mới `11/10/2026` – `10/09/2027` | E3 | TC_UC1.25_07 |
| 3 | X1(min) = 12 | 15 | biên dưới X1 | 4n + 1, 6n | CB2026102: mới `11/10/2026` – `10/10/2027` | Tạo thành công | TC_UC1.25_06 |
| 4 | X1(min+) = 13 | 15 | cạnh biên dưới X1 | 4n + 1, 6n | CB2026102: mới `11/10/2026` – `10/11/2027` | Tạo thành công | TC_UC1.25_06 |
| 5 | X1(max-) = 35 | 15 | cạnh biên trên X1 | 4n + 1, 6n | CB2026102: mới `11/10/2026` – `10/09/2029` | Tạo thành công | TC_UC1.25_06 |
| 6 | X1(max) = 36 | 15 | biên trên X1 | 4n + 1, 6n | CB2026102: mới `11/10/2026` – `10/10/2029` | Tạo thành công | TC_UC1.25_06 |
| 7 | X1(max+) = 37 | 15 | trên biên trên X1 | 6n | CB2026102: mới `11/10/2026` – `10/11/2029` | E3 | TC_UC1.25_08 |
| 8 | 24 | X2(min-) = −1 | dưới biên dưới X2 | 6n | — | Không khả thi | — |
| 9 | 24 | X2(min) = 0 | biên dưới X2 | 4n + 1, 6n | CB2026103: cũ `25/09/2026` → mới `26/09/2026` – `25/09/2028` | Tạo thành công | TC_UC1.25_09 |
| 10 | 24 | X2(min+) = 1 | cạnh biên dưới X2 | 4n + 1, 6n | CB2026103: cũ `26/09/2026` → mới `27/09/2026` – `26/09/2028` | Tạo thành công | TC_UC1.25_09 |
| 11 | 24 | X2(max-) = 29 | cạnh biên trên X2 | 4n + 1, 6n | CB2026103: cũ `24/10/2026` → mới `25/10/2026` – `24/10/2028` | Tạo thành công | TC_UC1.25_09 |
| 12 | 24 | X2(max) = 30 | biên trên X2 | 4n + 1, 6n | CB2026103: cũ `25/10/2026` → mới `26/10/2026` – `25/10/2028` | Tạo thành công | TC_UC1.25_09 |
| 13 | 24 | X2(max+) = 31 | trên biên trên X2 | 6n | CB2026103: cũ `26/10/2026` | E1 — dừng ở bước 4 | TC_UC1.25_10 |

Kiểm tra số lượng: dòng 1 và 8 dòng "4n + 1, 6n" cho 9 = 4 × 2 + 1 ca biên thường; 8 dòng đó cùng 4 dòng "6n" cho 12 = 6 × 2 ca biên mạnh, trong đó dòng 8 không khả thi.

*d2) Biên của Ngày hiệu lực so với ngày hiện tại (quyết định trạng thái hợp đồng ở bước 10)*

Ranh giới giữa hai lớp đầu ra là D = 25/09/2026 (Ngày hiệu lực ≤ D → "Còn hiệu lực"; > D → "Chưa có hiệu lực"). Lấy giá trị ở cả hai phía ranh giới (nhân sự CB2026101, thời hạn 24 tháng):

| Giá trị biên | Ngày hiệu lực | Ngày hết hạn | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- | :--- |
| D − 1 | `24/09/2026` | `23/09/2028` | "Còn hiệu lực" | TC_UC1.25_03 |
| D | `25/09/2026` | `24/09/2028` | "Còn hiệu lực" | TC_UC1.25_01 |
| D + 1 | `26/09/2026` | `25/09/2028` | "Chưa có hiệu lực" | TC_UC1.25_02 |

*d3) Biên của Ngày hiệu lực mới so với ngày hết hạn hợp đồng cũ (quy tắc không trùng của E3)*

Gọi k = Ngày hiệu lực mới − Ngày hết hạn hợp đồng cũ (nhân sự CB2026102, hợp đồng cũ hết hạn 10/10/2026). Miền hợp lệ k ≥ 1, không có giới hạn trên trong đặc tả (biên mở), nên chỉ xét biên dưới: k = 0 (`10/10/2026`) → E3 (TC_UC1.25_18); k = 1 (`11/10/2026`) → hợp lệ (TC_UC1.25_05); thêm một giá trị sâu trong vùng sai k = −9 (`01/10/2026`) → E3 (TC_UC1.25_18).

*d4) Biên số lần đã ký loại L1* (số lần ký tối đa = 2, nhân sự được ký thêm khi số lần đã ký ∈ [0, 1])

Miền hợp lệ chỉ có 2 giá trị nên min+ trùng max, max- trùng min; biên thường còn 2 giá trị, biên mạnh thêm max+ = 2 (min- = −1 không tồn tại):

| Giá trị biên | Số lần đã ký L1 | Nhân sự | Kết quả mong đợi | Ca kiểm thử |
| :--- | :---: | :--- | :--- | :--- |
| min (= max-) | 0 | CB2026101 | Cho chọn L1 | TC_UC1.25_01 |
| max (= min+) | 1 | CB2026104 | Cho chọn L1 | TC_UC1.25_04 |
| max+ | 2 | CB2026106 | E2 | TC_UC1.25_16 |

*d5) Giá trị đặc biệt về ngày* (nhân sự CB2026101, loại L1):

| Ngày hiệu lực | Ngày hết hạn | Ý nghĩa | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- | :--- |
| `01/03/2027` | `29/02/2028` | Đúng 12 tháng, ngày hết hạn là 29/02 năm nhuận | Tạo thành công | TC_UC1.25_27 |
| `01/03/2027` | `01/03/2028` | 12 tháng thêm 1 ngày, vẫn trong [12, 36] | Tạo thành công | TC_UC1.25_27 |
| `31/10/2026` | `30/10/2027` | Ngày hiệu lực cuối tháng, đúng 12 tháng | Tạo thành công | TC_UC1.25_27 |
| `01/03/2027` | `28/02/2028` | Thiếu 1 ngày so với 12 tháng (năm nhuận) | E3 | TC_UC1.25_28 |
| `01/03/2027` | `29/02/2027` | Ngày không tồn tại (năm không nhuận) | Báo ngày không hợp lệ, không lưu | TC_UC1.25_28 |
| `31/11/2026` | `30/11/2027` | Ngày hiệu lực không tồn tại | Báo ngày không hợp lệ, không lưu | TC_UC1.25_28 |

*d6) Kích thước file PDF* *(giả định giới hạn 10 MB)*: 10,0 MB → chấp nhận; 10,1 MB → từ chối; 0 KB (file rỗng) → từ chối (TC_UC1.25_23).

**e) Các kỹ thuật không áp dụng**

- *Chuyển trạng thái:* UC 1.25 chỉ sinh hợp đồng ở trạng thái đầu tiên ("Chưa có hiệu lực" hoặc "Còn hiệu lực"), đã phủ bởi A4, A5 của Bảng 2 và mục (d2). Các chuyển tiếp "Chưa có hiệu lực" → "Còn hiệu lực" → "Chờ gia hạn" → "Hết hiệu lực" do System Timer thực hiện ở UC 1.34.

**f) Giả định**

- Quy ước tính thời hạn, thời gian còn lại và số lần ký tối đa như mục (a).
- Các trường bắt buộc: Số HĐ, Ngày ký, Ngày hiệu lực, Ngày hết hạn, Đơn vị công tác. Nội dung hợp đồng và file PDF không bắt buộc; nếu tải file thì phải là PDF, dung lượng 0 < kích thước ≤ 10 MB.
- Số HĐ là duy nhất trong hệ thống.
- Nhân sự có trạng thái hợp đồng "Chưa có hiệu lực" hoặc "Hết hiệu lực" không thuộc các trạng thái được phép ở bước 4, nên bị từ chối theo E1.
- Mã nhân sự để trống hoặc không chọn Loại hợp đồng: hệ thống yêu cầu nhập đủ, không chuyển sang bước tiếp theo.
- Ngày sai định dạng hoặc không tồn tại bị chặn ngay tại ô nhập ngày.

**g) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.25_01** | Tạo hợp đồng đầu tiên cho nhân sự "Chưa hợp đồng", Ngày hiệu lực = ngày hiện tại | Bảng quyết định (Q3, R6), EP (V1, V4 → V8, V11, V12), BVA (D; số lần ký = 0) | Đăng nhập vai trò Phòng TCCB. Nhân sự CB2026101 "Chưa hợp đồng". Ngày hiện tại 25/09/2026. | 1. Chọn "Thêm mới hợp đồng".<br>2. Nhập mã nhân sự.<br>3. Chọn Loại hợp đồng.<br>4. Nhập thông tin hợp đồng, tải file PDF.<br>5. Nhấn "Lưu". | Mã: `CB2026101`<br>Loại: `Hợp đồng xác định thời hạn`<br>Số HĐ: `HĐ-2026-101`<br>Ngày ký: `25/09/2026`<br>Ngày hiệu lực: `25/09/2026`<br>Ngày hết hạn: `24/09/2028`<br>Đơn vị: `Khoa Công nghệ thông tin`<br>Nội dung: `Giảng dạy các học phần ngành CNTT`<br>File: `HD_2026_101.pdf` (1,2 MB) | Thông báo thành công. Hợp đồng `HĐ-2026-101` được lưu vào hồ sơ CB2026101 với trạng thái "Còn hiệu lực"; trạng thái hợp đồng của nhân sự chuyển "Còn hiệu lực"; file PDF mở được từ chi tiết hợp đồng. | Positive |
| **TC_UC1.25_02** | Ngày hiệu lực sau ngày hiện tại 1 ngày | Bảng quyết định (R5), BVA (D + 1), EP (V10) | Như TC_UC1.25_01. | Như TC_UC1.25_01. | Mã: `CB2026101`<br>Loại: `Hợp đồng xác định thời hạn`<br>Số HĐ: `HĐ-2026-102`<br>Ngày ký: `25/09/2026`<br>Ngày hiệu lực: `26/09/2026`<br>Ngày hết hạn: `25/09/2028`<br>Đơn vị: `Khoa Công nghệ thông tin` | Tạo thành công, hợp đồng có trạng thái "Chưa có hiệu lực". Trạng thái hợp đồng của nhân sự được cập nhật theo hợp đồng mới nhất (bước 10, xem ghi chú mục h). | Positive |
| **TC_UC1.25_03** | Ngày hiệu lực trước ngày hiện tại 1 ngày | Bảng quyết định (R6), BVA (D − 1), EP (V11) | Như TC_UC1.25_01. | Như TC_UC1.25_01. | Mã: `CB2026101`<br>Số HĐ: `HĐ-2026-103`<br>Ngày ký: `24/09/2026`<br>Ngày hiệu lực: `24/09/2026`<br>Ngày hết hạn: `23/09/2028`<br>Các trường khác như TC_UC1.25_02 | Tạo thành công, hợp đồng có trạng thái "Còn hiệu lực"; trạng thái hợp đồng của nhân sự chuyển "Còn hiệu lực". | Positive |
| **TC_UC1.25_04** | Ký hợp đồng mới cho nhân sự "Chờ gia hạn" (lần ký thứ 2 của L1) | Bảng quyết định (Q5, R6), EP (V2), BVA (số lần ký = 1) | Nhân sự CB2026104 "Chờ gia hạn", `HĐ-2024-104` (L1) hết hạn 20/09/2026, đã ký L1 1 lần. | 1. Chọn "Thêm mới hợp đồng", nhập mã.<br>2. Chọn L1.<br>3. Nhập thông tin hợp đồng.<br>4. Nhấn "Lưu". | Mã: `CB2026104`<br>Loại: `Hợp đồng xác định thời hạn`<br>Số HĐ: `HĐ-2026-104`<br>Ngày ký: `20/09/2026`<br>Ngày hiệu lực: `21/09/2026`<br>Ngày hết hạn: `20/09/2028`<br>Đơn vị: `Phòng Đào tạo` | Bước 4 và bước 6 cho qua. Tạo thành công, hợp đồng mới "Còn hiệu lực"; trạng thái hợp đồng của nhân sự chuyển "Còn hiệu lực". Số lần đã ký L1 của CB2026104 là 2. | Positive |
| **TC_UC1.25_05** | Ký hợp đồng mới khi hợp đồng hiện tại còn 15 ngày (nom – nom) | Bảng quyết định (Q7, R5), EP (V3), BVA (nom – nom; k = 1) | Nhân sự CB2026102 "Còn hiệu lực", `HĐ-2025-102` hết hạn 10/10/2026 (còn 15 ngày ≤ 30). | 1. Chọn "Thêm mới hợp đồng", nhập mã.<br>2. Chọn L1, nhập thông tin.<br>3. Nhấn "Lưu". | Mã: `CB2026102`<br>Loại: `Hợp đồng xác định thời hạn`<br>Số HĐ: `HĐ-2026-105`<br>Ngày ký: `25/09/2026`<br>Ngày hiệu lực: `11/10/2026`<br>Ngày hết hạn: `10/10/2028` (24 tháng)<br>Đơn vị: `Khoa Kinh tế` | Tạo thành công, hợp đồng mới "Chưa có hiệu lực". `HĐ-2025-102` giữ nguyên thông tin. | Positive |
| **TC_UC1.25_06** | Thời hạn hợp đồng tại các giá trị biên hợp lệ của L1 | BVA (X1: min, min+, max-, max) | Như TC_UC1.25_05. | 1. Như TC_UC1.25_05, nhập Ngày hết hạn theo từng lần.<br>2. Nhấn "Lưu" (khôi phục dữ liệu giữa các lần). | Ngày hiệu lực: `11/10/2026`<br>Lần 1: `10/10/2027` (12 tháng)<br>Lần 2: `10/11/2027` (13 tháng)<br>Lần 3: `10/09/2029` (35 tháng)<br>Lần 4: `10/10/2029` (36 tháng) | Cả 4 lần đều tạo thành công, trạng thái "Chưa có hiệu lực". | Positive |
| **TC_UC1.25_07** | Thời hạn hợp đồng ngắn hơn tối thiểu 1 tháng | BVA (X1: min-), EP (N8), Bảng quyết định (R4), Ca sử dụng – luồng E3 | Như TC_UC1.25_05. | 1. Như TC_UC1.25_05 với thời hạn 11 tháng.<br>2. Nhấn "Lưu". | Ngày hiệu lực: `11/10/2026`<br>Ngày hết hạn: `10/09/2027` (11 tháng) | Hiển thị "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3), quay lại bước 5. Hợp đồng không được tạo. | Negative |
| **TC_UC1.25_08** | Thời hạn hợp đồng dài hơn tối đa 1 tháng | BVA (X1: max+), EP (N9), Bảng quyết định (R4), Ca sử dụng – luồng E3 | Như TC_UC1.25_05. | 1. Như TC_UC1.25_05 với thời hạn 37 tháng.<br>2. Nhấn "Lưu". | Ngày hiệu lực: `11/10/2026`<br>Ngày hết hạn: `10/11/2029` (37 tháng) | Hiển thị "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3), quay lại bước 5. Hợp đồng không được tạo. | Negative |
| **TC_UC1.25_09** | Thời gian còn lại của hợp đồng hiện tại tại các giá trị biên hợp lệ | BVA (X2: min, min+, max-, max), Bảng quyết định (Q7, R5) | Nhân sự CB2026103 "Còn hiệu lực", đã ký L1 1 lần; ngày hết hạn `HĐ-2024-103` chỉnh theo từng lần. | 1. Chọn "Thêm mới hợp đồng", nhập `CB2026103`.<br>2. Chọn L1, nhập hợp đồng 24 tháng bắt đầu ngay sau hợp đồng cũ.<br>3. Nhấn "Lưu" (khôi phục dữ liệu giữa các lần). | Lần 1 (r = 0): cũ hết hạn `25/09/2026`; mới `26/09/2026` – `25/09/2028`<br>Lần 2 (r = 1): cũ `26/09/2026`; mới `27/09/2026` – `26/09/2028`<br>Lần 3 (r = 29): cũ `24/10/2026`; mới `25/10/2026` – `24/10/2028`<br>Lần 4 (r = 30): cũ `25/10/2026`; mới `26/10/2026` – `25/10/2028` | Cả 4 lần bước 4 đều cho qua; hợp đồng mới được tạo với trạng thái "Chưa có hiệu lực". | Positive |
| **TC_UC1.25_10** | Hợp đồng hiện tại còn 31 ngày (vượt thời gian chờ gia hạn 1 ngày) | BVA (X2: max+), EP (N1), Bảng quyết định (Q8, R2), Ca sử dụng – luồng E1 | Như TC_UC1.25_09, ngày hết hạn `HĐ-2024-103` là 26/10/2026. | 1. Chọn "Thêm mới hợp đồng".<br>2. Nhập mã nhân sự. | Mã: `CB2026103` (r = 31) | Hệ thống từ chối, hiển thị "Không thể tạo hợp đồng mới" (E1). Use case kết thúc, không hiển thị bước chọn Loại hợp đồng. | Negative |
| **TC_UC1.25_11** | Nhân sự có hợp đồng còn hiệu lực dài hạn | EP (N1), Bảng quyết định (Q8, R2), Ca sử dụng – luồng E1 | Nhân sự CB2026105, `HĐ-2025-105` hết hạn 31/12/2027 (còn 462 ngày). | 1. Chọn "Thêm mới hợp đồng".<br>2. Nhập mã nhân sự. | Mã: `CB2026105` | Hiển thị "Không thể tạo hợp đồng mới" (E1). Use case kết thúc. | Negative |
| **TC_UC1.25_12** | Mã nhân sự không tồn tại hoặc để trống | EP (N3, N4), Bảng quyết định (R1), Ca sử dụng – luồng E1 | Đăng nhập vai trò Phòng TCCB. Không có nhân sự mã CB9999999. | 1. Chọn "Thêm mới hợp đồng".<br>2. Nhập mã theo từng lần, tiếp tục. | Lần 1: `CB9999999`<br>Lần 2: *(trống)* | Lần 1: hiển thị "Không thể tạo hợp đồng mới" (E1), use case kết thúc. Lần 2: *(giả định)* hệ thống yêu cầu nhập mã nhân sự, không chuyển sang bước chọn Loại hợp đồng. | Negative |
| **TC_UC1.25_13** | Không chọn Loại hợp đồng | EP (N7), Bảng quyết định (R4) | Như TC_UC1.25_01. | 1. Nhập mã `CB2026101`.<br>2. Bỏ qua bước chọn Loại hợp đồng, nhập các thông tin khác.<br>3. Nhấn "Lưu". | Loại: *(chưa chọn)*<br>Ngày hiệu lực: `01/10/2026`<br>Ngày hết hạn: `30/09/2028` | *(Giả định.)* Hệ thống không lưu, yêu cầu chọn Loại hợp đồng; theo E3 (dữ liệu chưa đầy đủ) hiển thị "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" và quay lại bước 5. | Negative |
| **TC_UC1.25_14** | Nhân sự đang có hợp đồng "Chưa có hiệu lực" | EP (N2), Bảng quyết định (Q9, R2) | Nhân sự CB2026107 có `HĐ-2026-201` (L1) hiệu lực từ 01/11/2026. | 1. Chọn "Thêm mới hợp đồng".<br>2. Nhập mã nhân sự. | Mã: `CB2026107` | *(Giả định: trạng thái này không có trong danh sách được phép ở bước 4.)* Hiển thị "Không thể tạo hợp đồng mới" (E1). | Negative |
| **TC_UC1.25_15** | Nhân sự đã thôi việc, hợp đồng "Hết hiệu lực" | EP (N2), Bảng quyết định (Q9, R2) | Nhân sự CB2026108 "Đã thôi việc", `HĐ-2023-108` "Hết hiệu lực". | 1. Chọn "Thêm mới hợp đồng".<br>2. Nhập mã nhân sự. | Mã: `CB2026108` | *(Giả định.)* Hiển thị "Không thể tạo hợp đồng mới" (E1). | Negative |
| **TC_UC1.25_16** | Chọn loại hợp đồng đã đạt số lần ký tối đa, sau đó chọn loại khác | Bảng quyết định (R3), EP (N5), BVA (số lần ký = 2), Ca sử dụng – luồng E2 | Nhân sự CB2026106 "Chờ gia hạn", đã ký L1 2 lần (tối đa 2), hợp đồng gần nhất hết hạn 20/09/2026. | 1. Chọn "Thêm mới hợp đồng", nhập mã.<br>2. Chọn L1.<br>3. Sau thông báo, chọn L2 và nhập thông tin.<br>4. Nhấn "Lưu". | Mã: `CB2026106`<br>Lần chọn 1: `Hợp đồng xác định thời hạn`<br>Lần chọn 2: `Hợp đồng ngắn hạn`<br>Số HĐ: `HĐ-2026-106`<br>Ngày ký: `20/09/2026`<br>Ngày hiệu lực: `21/09/2026`<br>Ngày hết hạn: `20/03/2027` (6 tháng)<br>Đơn vị: `Phòng Hành chính` | Sau khi chọn L1: hiển thị "Vui lòng chọn loại hợp đồng khác." (E2), quay lại bước 5, không cho nhập thông tin hợp đồng. Sau khi chọn L2: tạo thành công, hợp đồng "Còn hiệu lực". | Negative |
| **TC_UC1.25_17** | Loại hợp đồng "Ngừng sử dụng" không có trong danh sách chọn | EP (N6) | Nhân sự CB2026102 (đủ điều kiện). L3 "Hợp đồng thời vụ" đang "Ngừng sử dụng". | 1. Chọn "Thêm mới hợp đồng", nhập mã.<br>2. Mở danh sách chọn Loại hợp đồng. | Mã: `CB2026102` | Danh sách chọn có L1, L2; không có L3 "Hợp đồng thời vụ" (theo điều kiện thành công của UC 1.22). | Negative |
| **TC_UC1.25_18** | Ngày hiệu lực mới trùng hoặc trước ngày hết hạn hợp đồng cũ | BVA (k = 0), EP (N11), Bảng quyết định (R4), Ca sử dụng – luồng E3 | Như TC_UC1.25_05 (hợp đồng cũ hết hạn 10/10/2026). | 1. Nhập mã `CB2026102`, chọn L1.<br>2. Nhập Ngày hiệu lực theo từng lần, thời hạn 24 tháng.<br>3. Nhấn "Lưu". | Lần 1 (k = 0): `10/10/2026` – `09/10/2028`<br>Lần 2 (k = −9): `01/10/2026` – `30/09/2028` | Mỗi lần hiển thị "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3), quay lại bước 5. Không tạo hợp đồng. | Negative |
| **TC_UC1.25_19** | Ngày hết hạn trước hoặc bằng Ngày hiệu lực | EP (N10), đoán lỗi, Bảng quyết định (R4) | Như TC_UC1.25_01. | 1. Nhập mã `CB2026101`, chọn L1.<br>2. Nhập ngày theo từng lần.<br>3. Nhấn "Lưu". | Ngày hiệu lực: `01/10/2026`<br>Lần 1: Ngày hết hạn `30/09/2026`<br>Lần 2: Ngày hết hạn `01/10/2026` | Mỗi lần hiển thị "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3). Không tạo hợp đồng, không phát sinh thời hạn âm trong dữ liệu. | Negative |
| **TC_UC1.25_20** | Thiếu trường bắt buộc | EP (N12), Bảng quyết định (R4), Ca sử dụng – luồng E3 | Như TC_UC1.25_01. | 1. Nhập mã `CB2026101`, chọn L1.<br>2. Mỗi lần để trống một trường, các trường khác như TC_UC1.25_01.<br>3. Nhấn "Lưu". | Lần 1: Số HĐ trống<br>Lần 2: Ngày ký trống<br>Lần 3: Ngày hiệu lực trống<br>Lần 4: Ngày hết hạn trống<br>Lần 5: Đơn vị công tác trống | Mỗi lần hiển thị "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3 gộp cả trường hợp dữ liệu chưa đầy đủ), quay lại bước 5. Không tạo hợp đồng. | Negative |
| **TC_UC1.25_21** | Số HĐ trùng với hợp đồng đã có | Đoán lỗi | Như TC_UC1.25_01. Đã có hợp đồng `HĐ-2025-102`. | 1. Nhập mã `CB2026101`, chọn L1.<br>2. Nhập Số HĐ trùng, các trường khác như TC_UC1.25_01.<br>3. Nhấn "Lưu". | Số HĐ: `HĐ-2025-102` | *(Giả định: Số HĐ là duy nhất.)* Hệ thống báo Số HĐ đã tồn tại, không tạo hợp đồng. | Negative |
| **TC_UC1.25_22** | Tải lên file không phải PDF | EP (N13), đoán lỗi | Như TC_UC1.25_01. | 1. Nhập đầy đủ thông tin hợp lệ như TC_UC1.25_01.<br>2. Tải lên file theo từng lần.<br>3. Nhấn "Lưu". | Lần 1: `HD_2026_101.docx`<br>Lần 2: `HD_2026_101.jpg` đổi tên thành `HD_2026_101.pdf`<br>Lần 3: `HD_2026_101.pdf.exe` | *(Giả định.)* Mỗi lần hệ thống từ chối file (kiểm tra cả phần mở rộng và nội dung file), báo chỉ chấp nhận PDF; hợp đồng không được lưu kèm file sai. | Negative |
| **TC_UC1.25_23** | Dung lượng file PDF tại biên | BVA (dung lượng file), EP (V8, N14), đoán lỗi | Như TC_UC1.25_01. | 1. Nhập đầy đủ thông tin hợp lệ.<br>2. Tải lên file theo từng lần.<br>3. Nhấn "Lưu" (khôi phục dữ liệu giữa các lần). | Lần 1: `HD_10MB.pdf` (10,0 MB)<br>Lần 2: `HD_10_1MB.pdf` (10,1 MB)<br>Lần 3: `HD_rong.pdf` (0 KB) | *(Giả định giới hạn 10 MB.)* Lần 1: tạo thành công, file mở được. Lần 2 và 3: từ chối file, báo lỗi dung lượng hoặc file rỗng; hợp đồng không được lưu kèm file đó. | Negative |
| **TC_UC1.25_24** | Tạo hợp đồng không tải file và không nhập nội dung | EP (V9) | Như TC_UC1.25_01. | 1. Nhập các trường bắt buộc như TC_UC1.25_01.<br>2. Để trống Nội dung, không tải file.<br>3. Nhấn "Lưu". | Số HĐ: `HĐ-2026-124`<br>Nội dung: *(trống)*<br>File: *(không có)* | *(Giả định: hai trường này không bắt buộc.)* Tạo thành công, trạng thái "Còn hiệu lực". | Positive |
| **TC_UC1.25_25** | Chèn mã script vào Nội dung hợp đồng (rich text) | Đoán lỗi (bảo mật đầu vào) | Như TC_UC1.25_01. | 1. Nhập đầy đủ thông tin hợp lệ.<br>2. Dán payload vào trình soạn thảo Nội dung.<br>3. Lưu, mở chi tiết hợp đồng. | Nội dung: `<img src=x onerror=alert('XSS')>Điều 1. Công việc` | Hợp đồng được tạo; khi xem chi tiết, script không được thực thi (thuộc tính nguy hiểm bị loại bỏ), phần văn bản "Điều 1. Công việc" hiển thị bình thường. | Negative / Security |
| **TC_UC1.25_26** | Hủy thao tác tại bước nhập mã nhân sự | Ca sử dụng – luồng E4 | Như TC_UC1.25_01. | 1. Chọn "Thêm mới hợp đồng".<br>2. Nhập mã nhân sự.<br>3. Chọn "Hủy". | Mã: `CB2026101` | Quay lại màn hình danh sách nhân sự. Không có hợp đồng mới; CB2026101 vẫn "Chưa hợp đồng". | Negative |
| **TC_UC1.25_27** | Giá trị đặc biệt hợp lệ của ngày (năm nhuận, cuối tháng) | Giá trị đặc biệt | Như TC_UC1.25_01. | 1. Nhập mã `CB2026101`, chọn L1.<br>2. Nhập cặp ngày theo từng lần.<br>3. Nhấn "Lưu" (khôi phục dữ liệu giữa các lần). | Lần 1: `01/03/2027` – `29/02/2028`<br>Lần 2: `01/03/2027` – `01/03/2028`<br>Lần 3: `31/10/2026` – `30/10/2027` | Cả 3 lần đều tạo thành công, hợp đồng "Chưa có hiệu lực"; hệ thống tính đúng thời hạn 12 tháng qua ngày 29/02/2028. | Positive |
| **TC_UC1.25_28** | Giá trị đặc biệt không hợp lệ của ngày | Giá trị đặc biệt, Bảng quyết định (R4) | Như TC_UC1.25_01. | 1. Nhập mã `CB2026101`, chọn L1.<br>2. Nhập cặp ngày theo từng lần.<br>3. Nhấn "Lưu". | Lần 1: `01/03/2027` – `28/02/2028` (thiếu 1 ngày)<br>Lần 2: `01/03/2027` – `29/02/2027`<br>Lần 3: `31/11/2026` – `30/11/2027` | Lần 1: hiển thị "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3). Lần 2 và 3: *(giả định)* báo ngày không hợp lệ tại ô nhập, không lưu. Không có hợp đồng nào được tạo. | Negative |
| **TC_UC1.25_29** | Người dùng không có vai trò Phòng TCCB | EP (N15) | Đăng nhập vai trò Phòng TCKT. | 1. Tìm chức năng "Thêm mới hợp đồng" (hoặc truy cập trực tiếp URL). | Tài khoản: vai trò `Phòng TCKT` | Không hiển thị chức năng "Thêm mới hợp đồng"; truy cập URL trực tiếp bị từ chối với thông báo không có quyền. | Negative / Security |
| **TC_UC1.25_30** | Nhấn "Lưu" hai lần liên tiếp | Đoán lỗi | Như TC_UC1.25_01. | 1. Nhập đầy đủ thông tin hợp lệ như TC_UC1.25_01.<br>2. Nhấn nhanh "Lưu" hai lần. | Như TC_UC1.25_01 | Chỉ một hợp đồng `HĐ-2026-101` được tạo; lần nhấn thứ hai không tạo bản ghi trùng và không tính thêm một lần ký L1 (số lần đã ký L1 của CB2026101 là 1). | Negative |

**h) Ghi chú điểm đặc tả chưa thống nhất (phát hiện khi thiết kế ca kiểm thử)**

- Bước 4 và E1 tham chiếu thuộc tính thoiGianChoGiaHan "tại UC 4.20", nhưng cấu hình loại hợp đồng nằm ở UC 1.20.
- UC 1.20 cấu hình "Số lần gia hạn tối đa", còn bước 6 kiểm tra "số lần ký tối đa". Nhóm giả định số lần ký tối đa = 1 + số lần gia hạn tối đa (mục a); cần thống nhất công thức.
- E1 có tiêu đề "do hợp đồng hiện tại còn hiệu lực" nhưng nội dung gồm cả trường hợp nhân sự không tồn tại. Các trạng thái "Chưa có hiệu lực", "Hết hiệu lực" không có trong danh sách được phép ở bước 4 nhưng cũng không được E1 nêu (TC_UC1.25_14, 15 đang giả định E1).
- E3 dùng chung một thông báo cho ba lỗi khác nhau (thời hạn ngoài min/max, trùng hợp đồng cũ, thiếu dữ liệu) và quay lại bước 5 (chọn Loại hợp đồng) thay vì bước 7 (nhập thông tin); người dùng khó biết mình sai ở đâu.
- Bước 10 cập nhật trạng thái hợp đồng của nhân sự theo hợp đồng mới nhất; nếu hợp đồng mới "Chưa có hiệu lực" (TC_UC1.25_02, 05, 09) thì nhân sự sẽ nhận trạng thái "Chưa có hiệu lực", không có trong danh sách trạng thái hợp đồng của nhân sự ở UC 1.30, và nhân sự đang có hợp đồng cũ còn hiệu lực lại bị hiển thị như chưa có hiệu lực.
- Đặc tả không nêu trạng thái của hợp đồng cũ sau khi ký hợp đồng mới (TC_UC1.25_04, 05).
- Đặc tả không định nghĩa cách tính "thời hạn hợp đồng" theo tháng và "thời gian còn lại"; không quy định quan hệ Ngày ký với Ngày hiệu lực; không nêu File PDF và Nội dung có bắt buộc không, định dạng và dung lượng tối đa.
- E4 xảy ra tại bước 3 nhưng quay lại "màn hình danh sách nhân sự", trong khi điều kiện kích hoạt là chọn "Thêm mới hợp đồng" (không rõ màn hình xuất phát).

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
*Kỹ thuật áp dụng: Phân vùng tương đương (EP) yếu/mạnh, Phân tích giá trị biên (BVA) cho quy tắc xác định trạng thái theo ngày, Sơ đồ chuyển trạng thái (tham chiếu UC 1.28), Kiểm thử dựa trên kinh nghiệm*

**a) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Hồ sơ nhân sự | V1: Tồn tại trong hệ thống | N1: Không tồn tại (mã hoặc đường dẫn sai) |
| Số hợp đồng của nhân sự | V2: Đúng 1 HĐ; V3: Nhiều HĐ; V4: Chưa có HĐ nào (luồng A1) | — |
| Trạng thái HĐ được chọn xem chi tiết | V5: "Chưa có hiệu lực"; V6: "Còn hiệu lực"; V7: "Chờ gia hạn"; V8: "Hết hiệu lực" | — |
| File PDF, thông tin lương/quyền lợi | V9: Có; V10: Không có (trường "nếu có") | — |
| Vai trò người dùng | V11: Phòng TCCB | N2: Vai trò khác (Phòng TCKT, Giảng viên) |

Số lớp: Hồ sơ 2; Số HĐ 3; Trạng thái HĐ 4; File/lương 2; Vai trò 2.

→ **Yếu** = max(2, 3, 4, 2, 2) = **4 ca**; **Mạnh** = 2 × 3 × 4 × 2 × 2 = **96 ca**.

*Lớp tương đương yếu:*

| TT | Hồ sơ | Số HĐ | Trạng thái HĐ | File/lương | Vai trò | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V2 | V5 | V9 | V11 | Hiển thị danh sách 1 HĐ và chi tiết đầy đủ | TC_UC1.26_04 |
| 2 | N1 | V3 | V6 | V10 | N2 | Từ chối truy cập (kiểm tra vai trò trước, *giả định*) | TC_UC1.26_09 |
| 3 | V1 | V4 | V7 | V9 | V11 | A1 — tab trống (không có HĐ để chọn) | TC_UC1.26_05 |
| 4 | N1 | V2 | V8 | V10 | N2 | Từ chối truy cập | TC_UC1.26_09 |

Ở dòng 3, lớp Trạng thái HĐ và File/lương không có tác dụng vì nhân sự chưa có HĐ. Các lớp bị che (N1 với vai trò hợp lệ; V3, V6, V7, V8, V10 khi xem được chi tiết) được phủ riêng bởi TC_UC1.26_01, 02, 03, 07, 08.

*Lớp tương đương mạnh* (96 ca; Hồ sơ đổi chậm nhất, Vai trò đổi nhanh nhất):

| TT | Hồ sơ | Số HĐ | Trạng thái HĐ | File/lương | Vai trò | Kết quả mong đợi |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | V1 | V2 | V5 | V9 | V11 | Hiển thị đầy đủ |
| 2 | V1 | V2 | V5 | V9 | N2 | Từ chối truy cập |
| 3 | V1 | V2 | V5 | V10 | V11 | Hiển thị, trường "nếu có" để trống |
| 4 | V1 | V2 | V5 | V10 | N2 | Từ chối truy cập |
| 5 | V1 | V2 | V6 | V9 | V11 | Hiển thị đầy đủ |
| 6 | V1 | V2 | V6 | V9 | N2 | Từ chối truy cập |
| 7 | V1 | V2 | V6 | V10 | V11 | Hiển thị, trường "nếu có" để trống |
| 8 | V1 | V2 | V6 | V10 | N2 | Từ chối truy cập |
| … | … | … | … | … | … | … |
| 96 | N1 | V4 | V8 | V10 | N2 | Từ chối truy cập |

Tổng hợp 96 ca: 48 ca có N2 bị từ chối truy cập. Trong 48 ca có V11: 24 ca có N1 báo hồ sơ không tồn tại; 8 ca (V1, V4) cho A1; 16 ca (V1, V2 hoặc V3) hiển thị danh sách và chi tiết, trong đó 8 ca có V9 hiển thị đầy đủ, 8 ca có V10 để trống trường "nếu có". Kiểm tra: 48 + 24 + 8 + 16 = 96 ✓.

**b) Giá trị biên cho quy tắc xác định trạng thái theo Ngày hiệu lực**

Trạng thái hiển thị ở bước 4 và bước 6 phải khớp quy tắc bước 10 của UC 1.25: Ngày hiệu lực ≤ ngày hiện tại → "Còn hiệu lực"; Ngày hiệu lực > ngày hiện tại → "Chưa có hiệu lực". Miền Ngày hiệu lực chia thành hai khoảng liền nhau, mỗi khoảng mở ở phía ngoài, nên chỉ có một ranh giới giữa hai khoảng. Lấy giá trị ở cả hai phía ranh giới: max-, max của khoảng thứ nhất và min, min+ của khoảng thứ hai (4 giá trị); các giá trị nom của từng khoảng đã có ở TC_UC1.26_01, 02. Với D = 25/09/2026:

| Giá trị | Ngày hiệu lực | Trạng thái mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- |
| max- khoảng "Còn hiệu lực" (D − 1) | `24/09/2026` | "Còn hiệu lực" | TC_UC1.26_06 |
| max khoảng "Còn hiệu lực" (D) | `25/09/2026` | "Còn hiệu lực" | TC_UC1.26_06 |
| min khoảng "Chưa có hiệu lực" (D + 1) | `26/09/2026` | "Chưa có hiệu lực" | TC_UC1.26_06 |
| min+ khoảng "Chưa có hiệu lực" (D + 2) | `27/09/2026` | "Chưa có hiệu lực" | TC_UC1.26_06 |

**c) Chức năng hiển thị theo trạng thái hợp đồng**

Từ sơ đồ chuyển trạng thái của hợp đồng (UC 1.28, mục a), màn hình chi tiết chỉ được cung cấp thao tác ứng với chuyển hợp lệ của trạng thái hiện tại:

| Trạng thái HĐ | Nút "Sửa hợp đồng" (T3, UC 1.27) | Nút "Chấm dứt trước hạn" (T6, UC 1.28) | Ca kiểm thử |
| :--- | :---: | :---: | :--- |
| S1 "Chưa có hiệu lực" | Có | Không dùng được | TC_UC1.26_04 |
| S2 "Còn hiệu lực" | Không | Có | TC_UC1.26_02 |
| S3 "Chờ gia hạn" | Không | Không dùng được | TC_UC1.26_07 |
| S4 "Hết hiệu lực" | Không | Không dùng được | TC_UC1.26_07 |

*Không áp dụng:* bảng quyết định — use case chỉ đọc, chỉ có một nhánh rẽ (A1) phụ thuộc một điều kiện.

**Giả định:** ngày hiện tại D = 25/09/2026; danh sách HĐ sắp xếp theo Ngày hiệu lực giảm dần (đặc tả không nêu thứ tự); trường "Thông tin lương/quyền lợi" không có dữ liệu thì để trống hoặc ẩn, không báo lỗi; người dùng không thuộc Phòng TCCB không được xem tab "Hợp đồng"; khi hồ sơ không tồn tại hoặc lỗi hệ thống, hệ thống hiển thị thông báo lỗi và không hiển thị dữ liệu (theo "Điều kiện thất bại"; đặc tả không có nội dung thông báo).

Dữ liệu dùng chung (thống nhất với UC 1.27, UC 1.28):

| Nhân sự | Hợp đồng | Ngày ký | Ngày hiệu lực | Ngày hết hạn | Trạng thái |
| :--- | :--- | :--- | :--- | :--- | :--- |
| CB2026010 Hoàng Minh Tuấn | HD-2022-011 | 20/12/2021 | 01/01/2022 | 31/12/2024 | Hết hiệu lực |
| CB2026010 Hoàng Minh Tuấn | HD-2025-017 | 20/12/2024 | 01/01/2025 | 31/12/2027 | Còn hiệu lực |
| CB2026020 Đỗ Thu Hà | HD-2026-050 | 15/09/2026 | 01/10/2026 | 30/09/2028 | Chưa có hiệu lực |
| CB2026021 Vũ Quang Huy | HD-2022-008 | 20/09/2022 | 01/10/2022 | 30/09/2024 | Hết hiệu lực |
| CB2026021 Vũ Quang Huy | HD-2024-030 | 20/09/2024 | 01/10/2024 | 30/09/2026 | Chờ gia hạn |
| CB2026021 Vũ Quang Huy | HD-2026-045 | 20/09/2026 | 01/10/2026 | 30/09/2028 | Chưa có hiệu lực |
| CB2026022 Phan Thị Lan | *(chưa có HĐ)* | | | | |

**d) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.26_01** | Xem danh sách nhân sự có nhiều hợp đồng | EP (V1, V3, V11) | Đăng nhập vai trò Phòng TCCB. CB2026021 có 3 HĐ như bảng dữ liệu. | 1. Mở chi tiết hồ sơ CB2026021.<br>2. Chọn tab "Hợp đồng". | Nhân sự: `CB2026021` | Màn hình hồ sơ ở chế độ chỉ đọc. Tab "Hợp đồng" hiển thị 3 dòng HD-2026-045, HD-2024-030, HD-2022-008, mỗi dòng đủ 6 cột: Số hợp đồng, Loại hợp đồng, Ngày ký, Ngày hiệu lực, Ngày hết hạn, Trạng thái hợp đồng; trạng thái lần lượt "Chưa có hiệu lực", "Chờ gia hạn", "Hết hiệu lực". | Positive |
| **TC_UC1.26_02** | Xem chi tiết HĐ "Còn hiệu lực" có file PDF và thông tin lương | EP (V6, V9), chức năng theo trạng thái | CB2026010 có HD-2025-017 với file `HD-2025-017.pdf` và thông tin lương/quyền lợi. | 1. Mở hồ sơ CB2026010, tab "Hợp đồng".<br>2. Chọn HD-2025-017.<br>3. Mở file PDF đính kèm. | HĐ: `HD-2025-017` | Hiển thị đủ: Loại hợp đồng, Số hợp đồng, Ngày ký 20/12/2024, Ngày hiệu lực 01/01/2025, Ngày hết hạn 31/12/2027, Đơn vị công tác, Nội dung, Thông tin lương/quyền lợi, File PDF, Trạng thái "Còn hiệu lực". File PDF mở được đúng bản đã tải lên. Có nút "Chấm dứt trước hạn", không có nút "Sửa hợp đồng". | Positive |
| **TC_UC1.26_03** | Xem chi tiết HĐ không có thông tin lương | EP (V10) | CB2026010 có HD-2022-011 không có thông tin lương/quyền lợi. | 1. Mở hồ sơ CB2026010, tab "Hợp đồng".<br>2. Chọn HD-2022-011. | HĐ: `HD-2022-011` | Các trường khác hiển thị đúng dữ liệu đã lưu; trường Thông tin lương/quyền lợi để trống hoặc ẩn *(giả định)*, không báo lỗi. | Positive |
| **TC_UC1.26_04** | Nhân sự có đúng một HĐ "Chưa có hiệu lực" | EP (V2, V5, V9), chức năng theo trạng thái | CB2026020 chỉ có HD-2026-050. | 1. Mở hồ sơ CB2026020, tab "Hợp đồng".<br>2. Chọn HD-2026-050. | Nhân sự: `CB2026020` | Danh sách có đúng 1 dòng. Chi tiết hiển thị trạng thái "Chưa có hiệu lực" và nút "Sửa hợp đồng" (UC 1.27, bước 3); chức năng "Chấm dứt trước hạn" không dùng được. | Positive |
| **TC_UC1.26_05** | Nhân sự chưa có hợp đồng lao động (A1) | EP (V4) | CB2026022 chưa có HĐ nào. | 1. Mở hồ sơ CB2026022.<br>2. Chọn tab "Hợp đồng". | Nhân sự: `CB2026022` | Tab "Hợp đồng" ở trạng thái trống và hiển thị thông báo: "Nhân sự chưa có hợp đồng lao động." (A1). | Positive |
| **TC_UC1.26_06** | Trạng thái hiển thị đúng theo Ngày hiệu lực quanh ngày hiện tại | BVA (ranh giới "Còn hiệu lực" / "Chưa có hiệu lực") | Ngày hiện tại 25/09/2026. Bốn nhân sự CB2026030 → CB2026033 "Chưa hợp đồng". | 1. Tạo HĐ (UC 1.25) cho mỗi nhân sự với Ngày hiệu lực như dữ liệu, cùng thời hạn 24 tháng.<br>2. Mở tab "Hợp đồng" của từng nhân sự, xem danh sách và chi tiết. | CB2026030: `24/09/2026`<br>CB2026031: `25/09/2026`<br>CB2026032: `26/09/2026`<br>CB2026033: `27/09/2026` | CB2026030, CB2026031: "Còn hiệu lực". CB2026032, CB2026033: "Chưa có hiệu lực". Trạng thái ở danh sách và ở chi tiết giống nhau. | Positive |
| **TC_UC1.26_07** | HĐ "Chờ gia hạn" và "Hết hiệu lực" chỉ xem, không có thao tác thay đổi | EP (V7, V8), chức năng theo trạng thái | Như TC_UC1.26_01. | 1. Mở hồ sơ CB2026021, tab "Hợp đồng".<br>2. Lần lượt chọn HD-2024-030 và HD-2022-008.<br>3. Quan sát các nút thao tác và thử sửa trực tiếp các trường. | HĐ: `HD-2024-030`, `HD-2022-008` | Chi tiết hiển thị đúng trạng thái "Chờ gia hạn", "Hết hiệu lực". Không có nút "Sửa hợp đồng"; "Chấm dứt trước hạn" không dùng được. Không trường nào cho nhập liệu; dữ liệu không thay đổi (chỉ đọc). | Positive |
| **TC_UC1.26_08** | Hồ sơ nhân sự không tồn tại | EP (N1) | Đăng nhập vai trò Phòng TCCB. | 1. Truy cập trực tiếp đường dẫn chi tiết hồ sơ với mã không tồn tại, chọn tab "Hợp đồng". | Mã nhân sự: `CB9999999` | Không hiển thị thông tin hợp đồng; hiển thị thông báo hồ sơ không tồn tại *(giả định nội dung)* theo "Điều kiện thất bại". | Negative |
| **TC_UC1.26_09** | Người dùng không thuộc Phòng TCCB | EP (N2) | Đăng nhập vai trò Phòng TCKT. | 1. Mở hồ sơ CB2026010 (hoặc gọi trực tiếp đường dẫn tab "Hợp đồng"). | Tài khoản: vai trò `Phòng TCKT` | Không hiển thị tab "Hợp đồng"; truy cập trực tiếp bị từ chối *(giả định)*. | Negative / Security |
| **TC_UC1.26_10** | Nội dung hợp đồng chứa mã script | Đoán lỗi (XSS) | HD-2026-050 có Nội dung hợp đồng (rich text) chứa đoạn mã script, được nhập qua UC 1.27. | 1. Mở hồ sơ CB2026020, tab "Hợp đồng", chọn HD-2026-050. | Nội dung: `<script>alert('hd')</script>Điều 1. Thời hạn hợp đồng` | Nội dung hiển thị dưới dạng văn bản, script không được thực thi, không xuất hiện hộp thoại. | Negative / Security |
| **TC_UC1.26_11** | Lỗi hệ thống khi tải danh sách hợp đồng | Đoán lỗi | Giả lập mất kết nối cơ sở dữ liệu. | 1. Mở hồ sơ CB2026010, chọn tab "Hợp đồng". | Nhân sự: `CB2026010` | Hiển thị thông báo lỗi, không hiển thị danh sách sai hoặc thiếu (theo "Điều kiện thất bại"); không có dữ liệu nào bị thay đổi. | Negative |
| **TC_UC1.26_12** | Xem HĐ sau khi đã chấm dứt trước hạn | EP (V8), kiểm thử tích hợp UC 1.28 → UC 1.26 | Đã thực hiện TC_UC1.28_01 (HD-2025-017 chấm dứt ngày 25/09/2026). | 1. Mở hồ sơ CB2026010, tab "Hợp đồng".<br>2. Chọn HD-2025-017. | HĐ: `HD-2025-017` | Danh sách và chi tiết hiển thị trạng thái "Hết hiệu lực"; Ngày hết hạn gốc 31/12/2027 không bị ghi đè; ngày chấm dứt 25/09/2026 và lý do chấm dứt được hiển thị *(giả định, xem mục e)*. | Positive |

**e) Ghi chú điểm đặc tả chưa thống nhất (phát hiện khi thiết kế ca kiểm thử)**

- Danh sách trường chi tiết ở bước 6 không có Ngày chấm dứt và Lý do chấm dứt, trong khi UC 1.28 lưu hai thông tin này; TC_UC1.26_12 đang giả định có hiển thị.
- "Thông tin lương/quyền lợi theo hợp đồng" không có trong danh sách trường nhập của UC 1.25 nên chưa rõ nguồn dữ liệu.
- Đặc tả không nêu thứ tự sắp xếp danh sách hợp đồng và không giới hạn vai trò được xem.
- Đặc tả tham chiếu "UC 4.35" trong khi tài liệu đánh số UC 1.35.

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
*Kỹ thuật áp dụng: Bảng quyết định (Decision Table), Phân vùng tương đương (EP) yếu/mạnh, Phân tích giá trị biên (BVA) và giá trị đặc biệt cho ngày tháng, Sơ đồ chuyển trạng thái (tham chiếu UC 1.28), Kiểm thử dựa trên kinh nghiệm*

**a) Bảng quyết định**

Điều kiện:

- **C1:** Hợp đồng ở trạng thái "Chưa có hiệu lực" khi mở chi tiết (bước 3).
- **C2:** Hợp đồng vẫn ở trạng thái "Chưa có hiệu lực" tại thời điểm nhấn "Lưu" (bước 7).
- **C3:** Thông tin bắt buộc đầy đủ (Loại hợp đồng, Số hợp đồng, Ngày ký, Ngày hiệu lực, Ngày hết hạn, Đơn vị công tác theo hợp đồng).
- **C4:** Thời gian hợp đồng hợp lệ: Ngày hiệu lực > ngày hiện tại, Ngày hiệu lực < Ngày hết hạn, thời hạn nằm trong khoảng Thời gian tối thiểu/Thời gian tối đa của loại hợp đồng.
- **C5:** Không trùng lặp thời gian với các hợp đồng khác của cùng nhân sự.

Hành động:

- **H1:** Ẩn hoặc vô hiệu hóa nút "Sửa hợp đồng", thông báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." (luồng A1).
- **H2:** Hiển thị cảnh báo, yêu cầu chỉnh sửa lại thông tin, quay lại bước 5, không lưu (luồng E1).
- **H3:** Cập nhật thông tin hợp đồng, lưu lịch sử thay đổi, thông báo thành công (bước 8).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| C1: "Chưa có hiệu lực" khi mở | F | T | T | T | T | T |
| C2: Vẫn "Chưa có hiệu lực" khi lưu | – | F | T | T | T | T |
| C3: Thông tin bắt buộc đầy đủ | – | – | F | T | T | T |
| C4: Thời gian hợp đồng hợp lệ | – | – | – | F | T | T |
| C5: Không trùng lặp | – | – | – | – | F | T |
| H1: Chặn sửa, thông báo (A1) | X | | | | | |
| H2: Cảnh báo, quay lại bước 5 (E1) | | X | X | X | X | |
| H3: Cập nhật, lưu lịch sử | | | | | | X |
| Ca kiểm thử tương ứng | TC_UC1.27_16 → TC_UC1.27_18 | TC_UC1.27_15 | TC_UC1.27_13 | TC_UC1.27_04, TC_UC1.27_09 → TC_UC1.27_11 | TC_UC1.27_14 | TC_UC1.27_01 → TC_UC1.27_03, TC_UC1.27_05 → TC_UC1.27_08, TC_UC1.27_12 |

*Kiểm tra đầy đủ* (mỗi `–` tính ×2): R1 = 2⁴ = 16, R2 = 2³ = 8, R3 = 2² = 4, R4 = 2¹ = 2, R5 = 1, R6 = 1. Tổng = 16 + 8 + 4 + 2 + 1 + 1 = 32 = 2⁵ ✓. *Nhất quán:* các cột khác nhau ở điều kiện đầu tiên có giá trị khác nhau nên không có tổ hợp nào khớp hai cột. R2 → R5 cùng hành động H2 nhưng không gộp được vì mỗi cặp cột khác nhau ở nhiều hơn một điều kiện; giữ riêng để mỗi nguyên nhân của E1 có ca kiểm thử.

*Giả định:* thứ tự kiểm tra tại bước 7 là C2, C3, C4, C5.

**b) Liên hệ với sơ đồ chuyển trạng thái hợp đồng**

Sơ đồ và bảng trạng thái của hợp đồng được lập ở UC 1.28, mục a. UC 1.27 ứng với sự kiện E3 "Sửa hợp đồng": chuyển hợp lệ duy nhất là T3 (S1 "Chưa có hiệu lực" → S1), kiểm thử bằng TC_UC1.27_01. Ba ô `–` S2 × E3, S3 × E3, S4 × E3 được kiểm thử bằng TC_UC1.27_16, TC_UC1.27_17, TC_UC1.27_18. Trường hợp HĐ chuyển S1 → S2 (T4, bộ định thời UC 1.34) ngay trong lúc đang sửa ứng với cột R2, kiểm thử bằng TC_UC1.27_15.

**c) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Trạng thái hợp đồng | V1: "Chưa có hiệu lực" | N1: "Còn hiệu lực"; N2: "Chờ gia hạn"; N3: "Hết hiệu lực" |
| Thông tin bắt buộc | V2: Đầy đủ | N4: Thiếu ít nhất một trường |
| Ngày hiệu lực | V3: > ngày hiện tại | N5: ≤ ngày hiện tại; N6: Sai định dạng hoặc ngày không tồn tại |
| Thời hạn hợp đồng | V4: Trong [Thời gian tối thiểu; Thời gian tối đa] | N7: < Thời gian tối thiểu; N8: > Thời gian tối đa; N9: Ngày hiệu lực > Ngày hết hạn |
| Trùng lặp với HĐ khác của nhân sự | V5: Không trùng | N10: Trùng (Ngày hiệu lực ≤ Ngày hết hạn của HĐ trước chưa chấm dứt) |
| Vai trò người dùng | V6: Phòng TCCB | N11: Vai trò khác (Phòng TCKT, Giảng viên) |

Số lớp: Trạng thái 4; Thông tin bắt buộc 2; Ngày hiệu lực 3; Thời hạn 4; Trùng lặp 2. Vai trò kiểm thử riêng ở TC_UC1.27_19.

→ **Yếu** = max(4, 2, 3, 4, 2) = **4 ca**; **Mạnh** = 4 × 2 × 3 × 4 × 2 = **192 ca**.

*Lớp tương đương yếu:*

| TT | Trạng thái | Bắt buộc | Ngày hiệu lực | Thời hạn | Trùng lặp | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V2 | V3 | V4 | V5 | Cập nhật thành công (H3) | TC_UC1.27_01 |
| 2 | N1 | N4 | N5 | N7 | N10 | A1 — chặn tại bước 3 | TC_UC1.27_16 |
| 3 | N2 | V2 | N6 | N8 | V5 | A1 — chặn tại bước 3 | TC_UC1.27_17 |
| 4 | N3 | N4 | V3 | N9 | N10 | A1 — chặn tại bước 3 | TC_UC1.27_18 |

Các lớp N4 → N10 bị che ở bảng yếu vì A1 chặn trước khi nhập liệu; chúng được phủ riêng bởi TC_UC1.27_13 (N4), TC_UC1.27_04 (N5), TC_UC1.27_11 (N6, N9), TC_UC1.27_09 (N7), TC_UC1.27_10 (N8), TC_UC1.27_14 (N10).

*Lớp tương đương mạnh* (192 ca; Trạng thái đổi chậm nhất, Trùng lặp đổi nhanh nhất):

| TT | Trạng thái | Bắt buộc | Ngày hiệu lực | Thời hạn | Trùng lặp | Kết quả mong đợi |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | V1 | V2 | V3 | V4 | V5 | H3 — cập nhật thành công |
| 2 | V1 | V2 | V3 | V4 | N10 | H2 — E1 (trùng lặp) |
| 3 | V1 | V2 | V3 | N7 | V5 | H2 — E1 |
| 4 | V1 | V2 | V3 | N7 | N10 | H2 — E1 |
| 5 | V1 | V2 | V3 | N8 | V5 | H2 — E1 |
| 6 | V1 | V2 | V3 | N8 | N10 | H2 — E1 |
| 7 | V1 | V2 | V3 | N9 | V5 | H2 — E1 |
| 8 | V1 | V2 | V3 | N9 | N10 | H2 — E1 |
| … | … | … | … | … | … | … |
| 192 | N3 | N4 | N6 | N9 | N10 | H1 — A1 |

Tổng hợp 192 ca: 144 ca có N1, N2 hoặc N3 cho H1 (A1). Trong 48 ca có V1, chỉ 1 ca (V1, V2, V3, V4, V5) cho H3; 47 ca còn lại có ít nhất một lớp không hợp lệ nên cho H2 (E1). Kiểm tra: 144 + 1 + 47 = 192 ✓.

**d) Phân tích giá trị biên**

Dữ liệu chuẩn: HĐ HD-2026-050 của nhân sự CB2026020, loại "HĐ lao động xác định thời hạn" với Thời gian tối thiểu 12 tháng, Thời gian tối đa 36 tháng *(giả định cấu hình)*; ngày hiện tại D = 25/09/2026. Thời hạn tính theo tháng: Ngày hết hạn = Ngày hiệu lực + k tháng − 1 ngày.

Hai biến: x1 = Ngày hiệu lực (ràng buộc > D, không có giới hạn trên), x2 = Thời hạn k (12 ≤ k ≤ 36).

- Biên thường 4n + 1 = 9 ca với n = 2. Vì x1 là biên mở phía trên (đặc tả không quy định Ngày hiệu lực muộn nhất), x1 không có max-, max nên còn 1 (nom, nom) + 2 (x1: min, min+) + 4 (x2: min, min+, max-, max) = **7 ca**.
- Biên mạnh 6n = 12 ca. Tương tự, x1 chỉ có min-, min, min+ nên còn 3 + 6 = **9 ca**; các ca min, min+ trùng với biên thường. Tổng số ca khác nhau của hai bảng là 7 + 3 = **10 ca** (thêm x1 min-, x2 min-, x2 max+).

| TT | x1 Ngày hiệu lực | x2 Thời hạn (Ngày hết hạn) | Loại giá trị | Kết quả mong đợi | Ca kiểm thử |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | nom `01/10/2026` | nom 24 tháng (`30/09/2028`) | nom–nom | Chấp nhận | TC_UC1.27_01 |
| 2 | min `26/09/2026` | nom 24 tháng (`25/09/2028`) | biên dưới x1 | Chấp nhận | TC_UC1.27_02 |
| 3 | min+ `27/09/2026` | nom 24 tháng (`26/09/2028`) | cạnh biên dưới x1 | Chấp nhận | TC_UC1.27_03 |
| 4 | min- `25/09/2026` (= D) | nom 24 tháng (`24/09/2028`) | ngoài biên x1 | E1 — HĐ sẽ có hiệu lực ngay, không còn "Chưa có hiệu lực" | TC_UC1.27_04 |
| 5 | nom `01/10/2026` | min 12 tháng (`30/09/2027`) | biên dưới x2 | Chấp nhận | TC_UC1.27_05 |
| 6 | nom `01/10/2026` | min+ 13 tháng (`31/10/2027`) | cạnh biên dưới x2 | Chấp nhận | TC_UC1.27_06 |
| 7 | nom `01/10/2026` | max- 35 tháng (`31/08/2029`) | cạnh biên trên x2 | Chấp nhận | TC_UC1.27_07 |
| 8 | nom `01/10/2026` | max 36 tháng (`30/09/2029`) | biên trên x2 | Chấp nhận | TC_UC1.27_08 |
| 9 | nom `01/10/2026` | min- 11 tháng (`31/08/2027`) | ngoài biên dưới x2 | E1 | TC_UC1.27_09 |
| 10 | nom `01/10/2026` | max+ 37 tháng (`31/10/2029`) | ngoài biên trên x2 | E1 | TC_UC1.27_10 |

*Biên trùng lặp:* nhân sự CB2026021 có HĐ cũ HD-2024-030 hết hạn `30/09/2026`. Khi sửa HĐ nối tiếp HD-2026-045, Ngày hiệu lực `30/09/2026` (= ngày hết hạn HĐ cũ) là trùng → E1; `01/10/2026` (ngày liền sau) là hợp lệ. Kiểm thử ở TC_UC1.27_14.

*Giá trị đặc biệt:*

| Giá trị | Ý nghĩa | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- |
| Ngày hiệu lực `01/03/2027`, Ngày hết hạn `29/02/2028` | Thời hạn 12 tháng, kết thúc đúng ngày 29/02 năm nhuận | Chấp nhận | TC_UC1.27_12 |
| Ngày hiệu lực `29/02/2027` | 29/02 năm không nhuận | E1 | TC_UC1.27_11 |
| Ngày hiệu lực `31/09/2026` | Ngày 31 của tháng chỉ có 30 ngày | E1 | TC_UC1.27_11 |
| Ngày hiệu lực `01/10/2027`, Ngày hết hạn `01/10/2026` | Ngày hiệu lực sau Ngày hết hạn | E1 | TC_UC1.27_11 |

**Giả định:** ngày hiện tại D = 25/09/2026; cấu hình loại "HĐ lao động xác định thời hạn": tối thiểu 12 tháng, tối đa 36 tháng, đơn vị tính theo tháng; "hợp đồng vẫn phải ở trạng thái Chưa có hiệu lực" (bước 7) được hiểu là Ngày hiệu lực sau khi sửa phải lớn hơn ngày hiện tại; "trùng lặp" được hiểu là trùng khoảng thời gian hiệu lực với HĐ khác của cùng nhân sự; trước mỗi ca, HD-2026-050 được khôi phục về dữ liệu gốc (Ngày ký 15/09/2026, Ngày hiệu lực 01/10/2026, Ngày hết hạn 30/09/2028, Số HĐ `HD-2026-050`).

**e) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.27_01** | Sửa nội dung HĐ "Chưa có hiệu lực", giữ nguyên thời gian | Bảng quyết định (R6), EP (V1 → V6), BVA (nom–nom), chuyển trạng thái (T3) | Đăng nhập vai trò Phòng TCCB. CB2026020 có HD-2026-050 "Chưa có hiệu lực" (01/10/2026 – 30/09/2028). Ngày hiện tại 25/09/2026. | 1. Mở hồ sơ CB2026020, tab "Hợp đồng", chọn HD-2026-050.<br>2. Kiểm tra nút "Sửa hợp đồng" hiển thị, nhấn nút.<br>3. Sửa Nội dung hợp đồng, nhấn "Lưu".<br>4. Mở lại chi tiết HĐ và lịch sử thay đổi. | Nội dung: `Bổ sung điều khoản làm việc tại cơ sở 2`<br>Ngày hiệu lực: `01/10/2026`<br>Ngày hết hạn: `30/09/2028` | Thông báo thành công. Chi tiết HĐ hiển thị nội dung mới; HĐ vẫn "Chưa có hiệu lực". Lịch sử thay đổi hợp đồng ghi nhận lần sửa (bước 8). | Positive |
| **TC_UC1.27_02** | Ngày hiệu lực = ngày hiện tại + 1 | BVA (x1 min) | Như TC_UC1.27_01. | 1. Mở HD-2026-050, nhấn "Sửa hợp đồng".<br>2. Sửa Ngày hiệu lực và Ngày hết hạn, nhấn "Lưu". | Ngày hiệu lực: `26/09/2026`<br>Ngày hết hạn: `25/09/2028` | Cập nhật thành công; HĐ vẫn "Chưa có hiệu lực". | Positive |
| **TC_UC1.27_03** | Ngày hiệu lực = ngày hiện tại + 2 | BVA (x1 min+) | Như TC_UC1.27_01. | Như TC_UC1.27_02. | Ngày hiệu lực: `27/09/2026`<br>Ngày hết hạn: `26/09/2028` | Cập nhật thành công; HĐ vẫn "Chưa có hiệu lực". | Positive |
| **TC_UC1.27_04** | Ngày hiệu lực = ngày hiện tại | BVA (x1 min-), EP (N5), bảng quyết định (R4) | Như TC_UC1.27_01. | Như TC_UC1.27_02. | Ngày hiệu lực: `25/09/2026`<br>Ngày hết hạn: `24/09/2028` | Hệ thống hiển thị cảnh báo, yêu cầu chỉnh sửa lại, quay lại màn hình chỉnh sửa (E1) *(giả định cách hiểu ở mục d)*. Dữ liệu HĐ không đổi. | Negative |
| **TC_UC1.27_05** | Thời hạn = Thời gian tối thiểu (12 tháng) | BVA (x2 min) | Như TC_UC1.27_01. | Như TC_UC1.27_02, chỉ sửa Ngày hết hạn. | Ngày hiệu lực: `01/10/2026`<br>Ngày hết hạn: `30/09/2027` | Cập nhật thành công. | Positive |
| **TC_UC1.27_06** | Thời hạn = 13 tháng | BVA (x2 min+) | Như TC_UC1.27_01. | Như TC_UC1.27_05. | Ngày hết hạn: `31/10/2027` | Cập nhật thành công. | Positive |
| **TC_UC1.27_07** | Thời hạn = 35 tháng | BVA (x2 max-) | Như TC_UC1.27_01. | Như TC_UC1.27_05. | Ngày hết hạn: `31/08/2029` | Cập nhật thành công. | Positive |
| **TC_UC1.27_08** | Thời hạn = Thời gian tối đa (36 tháng) | BVA (x2 max) | Như TC_UC1.27_01. | Như TC_UC1.27_05. | Ngày hết hạn: `30/09/2029` | Cập nhật thành công. | Positive |
| **TC_UC1.27_09** | Thời hạn = 11 tháng (dưới tối thiểu) | BVA (x2 min-), EP (N7), bảng quyết định (R4) | Như TC_UC1.27_01. | Như TC_UC1.27_05. | Ngày hết hạn: `31/08/2027` | Cảnh báo, yêu cầu chỉnh sửa lại, quay lại bước 5 (E1). Dữ liệu HĐ không đổi. | Negative |
| **TC_UC1.27_10** | Thời hạn = 37 tháng (vượt tối đa) | BVA (x2 max+), EP (N8), bảng quyết định (R4) | Như TC_UC1.27_01. | Như TC_UC1.27_05. | Ngày hết hạn: `31/10/2029` | Cảnh báo, yêu cầu chỉnh sửa lại (E1). Dữ liệu HĐ không đổi. | Negative |
| **TC_UC1.27_11** | Ngày không tồn tại hoặc Ngày hiệu lực sau Ngày hết hạn | EP (N6, N9), giá trị đặc biệt, bảng quyết định (R4) | Như TC_UC1.27_01. | 1. Mở HD-2026-050, nhấn "Sửa hợp đồng".<br>2. Lần lượt nhập từng cặp ngày, nhấn "Lưu" sau mỗi lần. | Lần 1: Ngày hiệu lực `29/02/2027`<br>Lần 2: Ngày hiệu lực `31/09/2026`<br>Lần 3: Ngày hiệu lực `01/10/2027`, Ngày hết hạn `01/10/2026` | Mỗi lần đều hiển thị cảnh báo, yêu cầu chỉnh sửa lại (E1); không lưu. | Negative |
| **TC_UC1.27_12** | Thời hạn kết thúc đúng 29/02 năm nhuận | Giá trị đặc biệt, bảng quyết định (R6) | Như TC_UC1.27_01. | Như TC_UC1.27_02. | Ngày hiệu lực: `01/03/2027`<br>Ngày hết hạn: `29/02/2028` | Cập nhật thành công; thời hạn được tính đúng 12 tháng (không bị báo dưới tối thiểu). | Positive |
| **TC_UC1.27_13** | Xóa trống thông tin bắt buộc | EP (N4), bảng quyết định (R3) | Như TC_UC1.27_01. | 1. Mở HD-2026-050, nhấn "Sửa hợp đồng".<br>2. Lần lượt xóa trống từng trường, nhấn "Lưu". | Lần 1: Số hợp đồng *(trống)*<br>Lần 2: Ngày ký *(trống)*<br>Lần 3: Đơn vị công tác theo hợp đồng *(bỏ chọn)* | Mỗi lần đều hiển thị cảnh báo thiếu thông tin bắt buộc, yêu cầu chỉnh sửa lại (E1); không lưu. | Negative |
| **TC_UC1.27_14** | Thời gian trùng với HĐ trước của cùng nhân sự | EP (N10), BVA (biên trùng lặp), bảng quyết định (R5, R6) | CB2026021 có HD-2024-030 "Chờ gia hạn" (01/10/2024 – 30/09/2026) và HD-2026-045 "Chưa có hiệu lực" (01/10/2026 – 30/09/2028). | 1. Mở HD-2026-045, nhấn "Sửa hợp đồng".<br>2. Lần 1: sửa Ngày hiệu lực thành `30/09/2026`, nhấn "Lưu".<br>3. Lần 2: sửa Ngày hiệu lực thành `01/10/2026`, nhấn "Lưu". | Lần 1: `30/09/2026` (= ngày hết hạn HĐ cũ)<br>Lần 2: `01/10/2026` (ngày liền sau)<br>Ngày hết hạn: `30/09/2028` | Lần 1: cảnh báo dữ liệu trùng lặp, yêu cầu chỉnh sửa lại (E1), không lưu. Lần 2: cập nhật thành công. | Negative / Positive |
| **TC_UC1.27_15** | HĐ chuyển sang "Còn hiệu lực" trong lúc đang sửa | Bảng quyết định (R2), chuyển trạng thái (T4 xen giữa) | Môi trường cho phép giả lập ngày hệ thống. HD-2026-050 đã được sửa Ngày hiệu lực thành 26/09/2026 (như TC_UC1.27_02). Ngày hệ thống 25/09/2026. | 1. Mở HD-2026-050, nhấn "Sửa hợp đồng", sửa Nội dung (chưa lưu).<br>2. Giả lập ngày hệ thống 26/09/2026, chạy bộ định thời (UC 1.34): HĐ chuyển "Còn hiệu lực".<br>3. Quay lại màn hình chỉnh sửa, nhấn "Lưu". | Nội dung: `Sửa đổi mô tả công việc` | Hệ thống từ chối lưu vì HĐ không còn "Chưa có hiệu lực" (bước 7, E1); hiển thị cảnh báo. Nội dung HĐ không bị thay đổi. | Negative |
| **TC_UC1.27_16** | Sửa HĐ "Còn hiệu lực" | EP (N1), bảng quyết định (R1), chuyển trạng thái không hợp lệ (S2 × E3), đoán lỗi | CB2026010 có HD-2025-017 "Còn hiệu lực". | 1. Mở chi tiết HD-2025-017, quan sát nút "Sửa hợp đồng".<br>2. Gọi trực tiếp URL màn hình sửa của HD-2025-017, sửa Nội dung, nhấn "Lưu". | HĐ: `HD-2025-017` | Bước 1: nút "Sửa hợp đồng" bị ẩn hoặc vô hiệu hóa, hiển thị thông báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." (A1). Bước 2: hệ thống từ chối lưu (kiểm tra trạng thái ở bước 7) *(giả định)*; dữ liệu không đổi. | Negative |
| **TC_UC1.27_17** | Sửa HĐ "Chờ gia hạn" | EP (N2), bảng quyết định (R1), chuyển trạng thái không hợp lệ (S3 × E3) | CB2026021 có HD-2024-030 "Chờ gia hạn". | 1. Mở chi tiết HD-2024-030. | HĐ: `HD-2024-030` | Nút "Sửa hợp đồng" bị ẩn hoặc vô hiệu hóa, thông báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." (A1). | Negative |
| **TC_UC1.27_18** | Sửa HĐ "Hết hiệu lực" | EP (N3), bảng quyết định (R1), chuyển trạng thái không hợp lệ (S4 × E3) | CB2026010 có HD-2022-011 "Hết hiệu lực" (hết hạn 31/12/2024). | 1. Mở chi tiết HD-2022-011. | HĐ: `HD-2022-011` | Nút "Sửa hợp đồng" bị ẩn hoặc vô hiệu hóa, thông báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." (A1). | Negative |
| **TC_UC1.27_19** | Người dùng không thuộc Phòng TCCB | EP (N11) | Đăng nhập vai trò Phòng TCKT. | 1. Mở chi tiết HD-2026-050 (hoặc gọi trực tiếp URL màn hình sửa). | Tài khoản: vai trò `Phòng TCKT` | Không hiển thị nút "Sửa hợp đồng"; truy cập trực tiếp bị từ chối *(giả định)*. HĐ không thay đổi. | Negative / Security |
| **TC_UC1.27_20** | Thay file đính kèm không phải PDF | Đoán lỗi | Như TC_UC1.27_01. | 1. Mở HD-2026-050, nhấn "Sửa hợp đồng".<br>2. Thay File PDF đính kèm bằng file khác định dạng, nhấn "Lưu". | File: `hopdong.docx`, `hopdong.exe` | Hệ thống không chấp nhận file, yêu cầu chỉnh sửa lại *(giả định: chỉ nhận PDF như UC 1.25)*; file cũ vẫn được giữ. | Negative |

**f) Ghi chú điểm đặc tả chưa thống nhất (phát hiện khi thiết kế ca kiểm thử)**

- Luồng A1 ghi "ẩn **hoặc** vô hiệu hóa nút" và đồng thời hiển thị thông báo; nếu nút bị ẩn thì người dùng không có thao tác nào kích hoạt thông báo. Cần chốt một cách hiển thị.
- Luồng E1 không nêu nội dung cảnh báo cụ thể; "dữ liệu bị trùng lặp" chưa rõ là trùng thời gian hiệu lực hay trùng Số hợp đồng.
- Đặc tả không nói rõ có được sửa Ngày hiệu lực về ngày ≤ ngày hiện tại hay không (khi đó HĐ lẽ ra "Còn hiệu lực" theo quy tắc bước 10 của UC 1.25). TC_UC1.27_04 đang theo cách hiểu từ chối.
- Đặc tả cho phép sửa "Loại hợp đồng" nhưng không nói có kiểm tra lại số lần ký tối đa (E2 của UC 1.25) khi đổi loại hay không.
- Đơn vị của Thời gian tối thiểu/tối đa (tháng hay ngày) chưa được nêu; bước 3 thiếu dấu mở ngoặc; đặc tả tham chiếu "UC 4.26" trong khi tài liệu đánh số UC 1.26.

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
*Kỹ thuật áp dụng: Sơ đồ chuyển trạng thái (State Transition), Bảng quyết định (Decision Table), Phân vùng tương đương (EP) yếu/mạnh, Phân tích giá trị biên (BVA) và giá trị đặc biệt cho ngày tháng, Kiểm thử dựa trên kinh nghiệm*

**a) Sơ đồ chuyển trạng thái của hợp đồng lao động (dùng chung cho UC 1.25, 1.26, 1.27, 1.28, 1.33, 1.34, 1.10)**

Trạng thái: **S0** chưa tồn tại · **S1** "Chưa có hiệu lực" · **S2** "Còn hiệu lực" · **S3** "Chờ gia hạn" · **S4** "Hết hiệu lực".  
Sự kiện: **E1** Lưu HĐ mới với Ngày hiệu lực > ngày hiện tại (UC 1.25, bước 10) · **E2** Lưu HĐ mới với Ngày hiệu lực ≤ ngày hiện tại (UC 1.25, bước 10) · **E3** Sửa hợp đồng (UC 1.27) · **E4** Đến ngày hiệu lực (UC 1.34, bước 2) · **E5** Thời gian còn lại ≤ thời gian chờ gia hạn (UC 1.34, bước 3–5) · **E6** Chấm dứt trước hạn (UC 1.28) · **E7** Quá hạn chờ gia hạn, không gia hạn (UC 1.34, A1) · **E8** Đánh dấu thôi việc nhân sự (UC 1.33) · **E9** Giải thể đơn vị công tác (UC 1.10).

| Chuyển | Từ | Sự kiện | Đến | Ca kiểm thử |
| :---: | :---: | :--- | :---: | :--- |
| T1 | S0 | E1 Lưu HĐ, Ngày hiệu lực > ngày hiện tại | S1 | TC_UC1.28_17, TC_UC1.28_18 |
| T2 | S0 | E2 Lưu HĐ, Ngày hiệu lực ≤ ngày hiện tại | S2 | TC_UC1.28_18 |
| T3 | S1 | E3 Sửa hợp đồng | S1 | TC_UC1.27_01, TC_UC1.28_17 |
| T4 | S1 | E4 Đến ngày hiệu lực | S2 | TC_UC1.34_01, TC_UC1.28_17 |
| T5 | S2 | E5 Đến thời gian chờ gia hạn | S3 | TC_UC1.34_04, TC_UC1.28_15 |
| T6 | S2 | E6 Chấm dứt trước hạn | S4 | TC_UC1.28_01, TC_UC1.28_17 |
| T7 | S3 | E7 Quá hạn chờ gia hạn | S4 | TC_UC1.34_09 |
| T8 | S2 | E8 Đánh dấu thôi việc | S4 | TC_UC1.33_02 |
| T9 | S3 | E8 Đánh dấu thôi việc | S4 | TC_UC1.33_03 |
| T10 | S2 | E9 Giải thể đơn vị | S4 | TC_UC1.10_01 |

*Bảng trạng thái* (5 trạng thái × 9 sự kiện = 45 ô; `–` là chuyển không hợp lệ):

| Trạng thái / Sự kiện | E1 | E2 | E3 | E4 | E5 | E6 | E7 | E8 | E9 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| S0 chưa tồn tại | S1 | S2 | – | – | – | – | – | – | – |
| S1 Chưa có hiệu lực | – | – | S1 | S2 | – | – | – | – | – |
| S2 Còn hiệu lực | – | – | – | – | S3 | S4 | – | S4 | S4 |
| S3 Chờ gia hạn | – | – | – | – | – | – | S4 | S4 | – |
| S4 Hết hiệu lực | – | – | – | – | – | – | – | – | – |

10 ô hợp lệ (T1 → T10) và 35 ô `–`, phân loại như sau:

| Nhóm ô `–` | Số ô | Cách xử lý |
| :--- | :---: | :--- |
| Hàng S0 × E3 → E9 | 7 | Không kích hoạt được: hợp đồng chưa tồn tại |
| Cột E1, E2 × S1 → S4 | 8 | Không áp dụng: lưu HĐ mới tạo bản ghi khác, không tác động HĐ đang có |
| Sự kiện của bộ định thời: E4 × (S2, S3, S4), E5 × (S1, S3, S4), E7 × (S1, S2, S4) | 9 | Không kích hoạt từ giao diện; bộ định thời chỉ quét đúng trạng thái nguồn (TC_UC1.34_03, TC_UC1.34_14) |
| E3 Sửa × S2, S3, S4 | 3 | **Kiểm thử:** TC_UC1.27_16, TC_UC1.27_17, TC_UC1.27_18 |
| E6 Chấm dứt trước hạn × S1, S3, S4 | 3 | **Kiểm thử:** TC_UC1.28_12, TC_UC1.28_13, TC_UC1.28_14 |
| E8 × S1, S4 và E9 × S1, S3, S4 | 5 | Đặc tả UC 1.33, UC 1.10 không nêu hành vi với HĐ "Chưa có hiệu lực"/"Chờ gia hạn" khi giải thể; ghi vào mục g, chưa thiết kế ca |

Tổng: 7 + 8 + 9 + 3 + 3 + 5 = 35 ô `–`.

*Mức bao phủ:*
- **Mọi trạng thái:** TC_UC1.28_17 đi qua S0 → S1 → S1 → S2 → S4 trên cùng một hợp đồng; S3 được đi qua ở TC_UC1.28_15 (và TC_UC1.34_04). Đạt 5/5 trạng thái.
- **Mọi chuyển (0-switch):** 10/10 chuyển có ca kiểm thử ở cột "Ca kiểm thử" của bảng trên.
- **Chuyển không hợp lệ:** 6 ô `–` kích hoạt được từ giao diện (E3 và E6 trên các trạng thái không cho phép) đều có ca kiểm thử.

UC 1.26 và UC 1.27 tham chiếu sơ đồ này: nút "Sửa hợp đồng" chỉ có ở S1 (chuyển T3), nút "Chấm dứt trước hạn" chỉ dùng được ở S2 (chuyển T6).

**b) Bảng quyết định**

Điều kiện:

- **C1:** Hợp đồng đang ở trạng thái "Còn hiệu lực" (bước 3).
- **C2:** Ngày chấm dứt trước hạn hợp lệ: đúng định dạng, là ngày có thật, Ngày hiệu lực ≤ Ngày chấm dứt < Ngày hết hạn *(giả định)*.
- **C3:** Lý do chấm dứt đã được nhập (không trống, không chỉ gồm khoảng trắng) *(giả định bắt buộc)*.
- **C4:** Phòng TCCB xác nhận tại hộp thoại xác nhận (bước 7).
- **C5:** Đây là hợp đồng còn hiệu lực duy nhất của nhân sự (bước 10).

Hành động (ký hiệu H để phân biệt với mã luồng A1, A2 của đặc tả):

- **H1:** Không cho phép thực hiện "Chấm dứt trước hạn", hiển thị thông báo (luồng A2).
- **H2:** Báo lỗi Ngày chấm dứt không hợp lệ, không cập nhật hợp đồng *(giả định)*.
- **H3:** Báo lỗi chưa nhập Lý do chấm dứt, không cập nhật hợp đồng *(giả định)*.
- **H4:** Đóng hộp thoại xác nhận, không cập nhật dữ liệu hợp đồng (luồng A1).
- **H5:** Cập nhật HĐ sang "Hết hiệu lực", lưu ngày chấm dứt và lý do; cập nhật trạng thái hợp đồng hiện tại của nhân sự (bước 8–9).
- **H6:** Hiển thị thông báo để Phòng TCCB xem xét thực hiện UC 1.33 "Đánh dấu thôi việc nhân sự" (bước 10).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| C1: HĐ "Còn hiệu lực" | F | T | T | T | T | T |
| C2: Ngày chấm dứt hợp lệ | – | F | T | T | T | T |
| C3: Có Lý do chấm dứt | – | – | F | T | T | T |
| C4: Xác nhận tại hộp thoại | – | – | – | F | T | T |
| C5: HĐ còn hiệu lực duy nhất | – | – | – | – | T | F |
| H1: Không cho phép chấm dứt (A2) | X | | | | | ? |
| H2: Báo lỗi Ngày chấm dứt | | X | | | | ? |
| H3: Báo lỗi Lý do | | | X | | | ? |
| H4: Đóng hộp thoại, không cập nhật (A1) | | | | X | | ? |
| H5: Cập nhật "Hết hiệu lực" | | | | | X | ? |
| H6: Thông báo xem xét UC 1.33 | | | | | X | ? |
| Ca kiểm thử tương ứng | TC_UC1.28_12 → TC_UC1.28_14 | TC_UC1.28_06 → TC_UC1.28_08 | TC_UC1.28_10 | TC_UC1.28_11 | TC_UC1.28_01 → TC_UC1.28_05, TC_UC1.28_09 | Không khả thi |

*Kiểm tra đầy đủ* (mỗi `–` tính ×2): R1 = 2⁴ = 16, R2 = 2³ = 8, R3 = 2² = 4, R4 = 2¹ = 2, R5 = 1, R6 = 1. Tổng = 16 + 8 + 4 + 2 + 1 + 1 = 32 = 2⁵ ✓. *Nhất quán:* các cột phân biệt nhau ở điều kiện đầu tiên khác nhau nên không có tổ hợp nào khớp hai cột.

*Cột R6 không khả thi:* C1 = T và C5 = F nghĩa là nhân sự có ít nhất hai hợp đồng "Còn hiệu lực" cùng lúc. Điều này trái với ràng buộc "không trùng lặp với các hợp đồng khác của cùng nhân sự" ở UC 1.25 (E3) và UC 1.27 (bước 7), nên không có dữ liệu thỏa mãn. Cột này vẫn được tính khi kiểm tra tổng 2⁵.

*Giả định:* thứ tự kiểm tra theo luồng là C1 (bước 3), rồi C2 và C3 khi nhấn xác nhận biểu mẫu (bước 5), rồi C4 (bước 6–7). Khi C2 và C3 cùng sai, hệ thống báo lỗi ngày (H2) trước.

**c) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Trạng thái hợp đồng được chọn | V1: "Còn hiệu lực" | N1: "Chưa có hiệu lực"; N2: "Chờ gia hạn"; N3: "Hết hiệu lực" |
| Ngày chấm dứt trước hạn | V2: Ngày hiệu lực ≤ ngày < Ngày hết hạn | N4: < Ngày hiệu lực; N5: ≥ Ngày hết hạn; N6: Để trống, sai định dạng, ngày không tồn tại |
| Lý do chấm dứt | V3: Có nội dung | N7: Để trống hoặc chỉ gồm khoảng trắng |
| Thao tác tại hộp thoại xác nhận | V4: Xác nhận; V5: Hủy | — |
| Vai trò người dùng | V6: Phòng TCCB | N8: Vai trò khác (Phòng TCKT, Giảng viên) |

Số lớp: Trạng thái HĐ 4 (V1, N1, N2, N3); Ngày chấm dứt 4 (V2, N4, N5, N6); Lý do 2 (V3, N7); Xác nhận 2 (V4, V5). Vai trò là điều kiện tiên quyết, kiểm thử riêng ở TC_UC1.28_16.

→ **Yếu** = max(4, 4, 2, 2) = **4 ca**; **Mạnh** = 4 × 4 × 2 × 2 = **64 ca**.

*Lớp tương đương yếu:*

| TT | Trạng thái HĐ | Ngày chấm dứt | Lý do | Xác nhận | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V2 | V3 | V4 | Chấm dứt thành công (H5, H6) | TC_UC1.28_01 |
| 2 | N1 | N4 | N7 | V5 | A2 — không cho phép (chặn ở bước 3) | TC_UC1.28_12 |
| 3 | N2 | N5 | V3 | V4 | A2 — không cho phép | TC_UC1.28_13 |
| 4 | N3 | N6 | N7 | V5 | A2 — không cho phép | TC_UC1.28_14 |

Các lớp N4, N5, N6, N7, V5 bị che ở bảng yếu vì A2 chặn ngay tại bước 3; chúng được phủ riêng bởi TC_UC1.28_06, 07, 08, 10, 11.

*Lớp tương đương mạnh* (64 ca; Trạng thái HĐ đổi chậm nhất, Xác nhận đổi nhanh nhất):

| TT | Trạng thái HĐ | Ngày chấm dứt | Lý do | Xác nhận | Kết quả mong đợi |
| :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | V1 | V2 | V3 | V4 | H5, H6 — chấm dứt thành công |
| 2 | V1 | V2 | V3 | V5 | H4 — hủy, không cập nhật (A1) |
| 3 | V1 | V2 | N7 | V4 | H3 — báo lỗi Lý do |
| 4 | V1 | V2 | N7 | V5 | H3 — báo lỗi Lý do (chưa tới hộp thoại) |
| 5 | V1 | N4 | V3 | V4 | H2 — báo lỗi Ngày chấm dứt |
| 6 | V1 | N4 | V3 | V5 | H2 |
| 7 | V1 | N4 | N7 | V4 | H2 |
| 8 | V1 | N4 | N7 | V5 | H2 |
| … | … | … | … | … | … |
| 64 | N3 | N6 | N7 | V5 | H1 — A2 |

Tổng hợp 64 ca: 48 ca có N1, N2 hoặc N3 đều cho H1 (A2). Trong 16 ca có V1: 12 ca có N4, N5 hoặc N6 cho H2; 2 ca (V2, N7) cho H3; 1 ca (V2, V3, V5) cho H4; 1 ca (V2, V3, V4) thành công. Kiểm tra: 48 + 12 + 2 + 1 + 1 = 64 ✓.

**d) Phân tích giá trị biên cho Ngày chấm dứt trước hạn**

Dữ liệu chuẩn: HĐ có Ngày hiệu lực `01/01/2025`, Ngày hết hạn `31/12/2027`, ngày hiện tại D = `25/09/2026`. Miền hợp lệ (giả định) là [01/01/2025; 30/12/2027]: chấm dứt "trước hạn" nên ngày chấm dứt phải nhỏ hơn Ngày hết hạn, và không thể trước ngày hợp đồng bắt đầu có hiệu lực.

Có n = 1 biến: biên thường 4n + 1 = **5 giá trị** (min, min+, nom, max-, max); biên mạnh 6n = **6 giá trị** (min-, min, min+, max-, max, max+), giá trị nom đã có ở bảng biên thường. Tổng số giá trị khác nhau là 7.

| Giá trị biên | Ngày chấm dứt | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- |
| min- (Ngày hiệu lực − 1) | `31/12/2024` | Từ chối (H2) | TC_UC1.28_06 |
| min (= Ngày hiệu lực) | `01/01/2025` | Chấp nhận | TC_UC1.28_02 |
| min+ | `02/01/2025` | Chấp nhận | TC_UC1.28_03 |
| nom (= ngày hiện tại) | `25/09/2026` | Chấp nhận | TC_UC1.28_01 |
| max- | `29/12/2027` | Chấp nhận | TC_UC1.28_04 |
| max (= Ngày hết hạn − 1) | `30/12/2027` | Chấp nhận | TC_UC1.28_05 |
| max+ (= Ngày hết hạn) | `31/12/2027` | Từ chối (H2): không còn là chấm dứt trước hạn | TC_UC1.28_07 |

*Giá trị đặc biệt:*

| Giá trị | Ý nghĩa | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- |
| `31/12/2026` | Ngày cuối năm, nằm trong miền | Chấp nhận | TC_UC1.28_09 |
| `28/02/2027` | Ngày cuối tháng 2 năm không nhuận | Chấp nhận | TC_UC1.28_09 |
| `29/02/2027` | 29/02 năm không nhuận | Từ chối (H2) | TC_UC1.28_08 |
| `31/09/2026` | Ngày 31 của tháng chỉ có 30 ngày | Từ chối (H2) | TC_UC1.28_08 |
| *(trống)*, `abc` | Thiếu dữ liệu, sai kiểu | Từ chối (H2) | TC_UC1.28_08 |

*Biên giữa "Còn hiệu lực" và "Chờ gia hạn":* trạng thái HĐ (điều kiện C1) phụ thuộc thời gian còn lại so với thời gian chờ gia hạn cấu hình (UC 1.34, bước 3). Với thời gian chờ gia hạn = 30 ngày *(giả định cấu hình)* và D = 25/09/2026: HĐ hết hạn `26/10/2026` (còn 31 ngày) vẫn "Còn hiệu lực" nên được chấm dứt; HĐ hết hạn `25/10/2026` (còn 30 ngày) đã "Chờ gia hạn" nên bị chặn (A2). Hai giá trị này được kiểm thử ở TC_UC1.28_15.

**Giả định:** ngày hiện tại D = 25/09/2026; thời gian chờ gia hạn của loại "HĐ lao động xác định thời hạn" = 30 ngày; miền hợp lệ của Ngày chấm dứt như trên (đặc tả không nêu); Lý do chấm dứt là trường bắt buộc; khi dữ liệu biểu mẫu không hợp lệ, hệ thống báo lỗi và không cập nhật (dựa trên "Điều kiện thất bại": "dữ liệu không hợp lệ"; đặc tả không có luồng ngoại lệ tương ứng nên nội dung thông báo chưa xác định); sau khi chấm dứt HĐ duy nhất, trạng thái hợp đồng hiện tại của nhân sự là "Hết hiệu lực"; mỗi ca thành công dùng một HĐ riêng có cùng Ngày hiệu lực và Ngày hết hạn chuẩn; trước mỗi ca (trừ ca ghi rõ phụ thuộc ca khác), dữ liệu được khôi phục về trạng thái ở mục e.

**e) Dữ liệu dùng chung**

| Nhân sự | Hợp đồng | Loại | Ngày hiệu lực | Ngày hết hạn | Trạng thái |
| :--- | :--- | :--- | :--- | :--- | :--- |
| CB2026010 Hoàng Minh Tuấn | HD-2022-011 | HĐ xác định thời hạn | 01/01/2022 | 31/12/2024 | Hết hiệu lực |
| CB2026010 Hoàng Minh Tuấn | HD-2025-017 | HĐ xác định thời hạn | 01/01/2025 | 31/12/2027 | Còn hiệu lực |
| CB2026011 → CB2026017 | HD-2025-018 → HD-2025-024 (mỗi người một HĐ) | HĐ xác định thời hạn | 01/01/2025 | 31/12/2027 | Còn hiệu lực |
| CB2026020 Đỗ Thu Hà | HD-2026-050 | HĐ xác định thời hạn | 01/10/2026 | 30/09/2028 | Chưa có hiệu lực |
| CB2026021 Vũ Quang Huy | HD-2024-030 | HĐ xác định thời hạn | 01/10/2024 | 30/09/2026 | Chờ gia hạn |

**f) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.28_01** | Chấm dứt trước hạn HĐ còn hiệu lực duy nhất, ngày chấm dứt = ngày hiện tại | Bảng quyết định (R5), BVA (nom), EP (V1, V2, V3, V4, V6), chuyển trạng thái (T6) | Đăng nhập vai trò Phòng TCCB. Nhân sự CB2026010 có HD-2025-017 "Còn hiệu lực" (01/01/2025 – 31/12/2027), không có HĐ còn hiệu lực nào khác. Ngày hiện tại 25/09/2026. | 1. Mở hồ sơ CB2026010, tab "Hợp đồng", chọn HD-2025-017.<br>2. Nhấn "Chấm dứt trước hạn".<br>3. Nhập Ngày chấm dứt, Lý do, nhấn xác nhận.<br>4. Tại hộp thoại xác nhận, chọn xác nhận. | HĐ: `HD-2025-017`<br>Ngày chấm dứt: `25/09/2026`<br>Lý do: `Nhân sự xin nghỉ việc theo nguyện vọng` | HD-2025-017 chuyển "Hết hiệu lực", lưu ngày chấm dứt 25/09/2026 và lý do. Trạng thái hợp đồng hiện tại của nhân sự được cập nhật *(giả định: "Hết hiệu lực")*. Hệ thống hiển thị thông báo để xem xét thực hiện UC 1.33 "Đánh dấu thôi việc nhân sự". | Positive |
| **TC_UC1.28_02** | Ngày chấm dứt = Ngày hiệu lực | BVA (min) | Như TC_UC1.28_01 với nhân sự CB2026011, HĐ HD-2025-018. | Như TC_UC1.28_01. | Ngày chấm dứt: `01/01/2025`<br>Lý do: `Chấm dứt theo thỏa thuận` | Chấm dứt thành công, HĐ "Hết hiệu lực" với ngày chấm dứt 01/01/2025; hiển thị thông báo xem xét UC 1.33. | Positive |
| **TC_UC1.28_03** | Ngày chấm dứt = Ngày hiệu lực + 1 | BVA (min+) | Như TC_UC1.28_01 với CB2026012, HD-2025-019. | Như TC_UC1.28_01. | Ngày chấm dứt: `02/01/2025`<br>Lý do: `Chấm dứt theo thỏa thuận` | Chấm dứt thành công, ngày chấm dứt 02/01/2025. | Positive |
| **TC_UC1.28_04** | Ngày chấm dứt = Ngày hết hạn − 2 | BVA (max-) | Như TC_UC1.28_01 với CB2026013, HD-2025-020. | Như TC_UC1.28_01. | Ngày chấm dứt: `29/12/2027`<br>Lý do: `Chấm dứt theo thỏa thuận` | Chấm dứt thành công, ngày chấm dứt 29/12/2027, HĐ "Hết hiệu lực". | Positive |
| **TC_UC1.28_05** | Ngày chấm dứt = Ngày hết hạn − 1 | BVA (max) | Như TC_UC1.28_01 với CB2026014, HD-2025-021. | Như TC_UC1.28_01. | Ngày chấm dứt: `30/12/2027`<br>Lý do: `Chấm dứt theo thỏa thuận` | Chấm dứt thành công, ngày chấm dứt 30/12/2027. | Positive |
| **TC_UC1.28_06** | Ngày chấm dứt trước Ngày hiệu lực một ngày | BVA (min-), EP (N4), bảng quyết định (R2) | Như TC_UC1.28_01 với CB2026015, HD-2025-022. | 1. Chọn HD-2025-022, nhấn "Chấm dứt trước hạn".<br>2. Nhập dữ liệu, nhấn xác nhận. | Ngày chấm dứt: `31/12/2024`<br>Lý do: `Chấm dứt theo thỏa thuận` | Hệ thống báo lỗi Ngày chấm dứt không hợp lệ, không hiển thị hộp thoại xác nhận *(giả định)*. HD-2025-022 vẫn "Còn hiệu lực". | Negative |
| **TC_UC1.28_07** | Ngày chấm dứt = Ngày hết hạn | BVA (max+), EP (N5), bảng quyết định (R2) | Như TC_UC1.28_06. | Như TC_UC1.28_06. | Ngày chấm dứt: `31/12/2027`<br>Lý do: `Chấm dứt theo thỏa thuận` | Báo lỗi Ngày chấm dứt không hợp lệ *(giả định)*, không cập nhật. HD-2025-022 vẫn "Còn hiệu lực". | Negative |
| **TC_UC1.28_08** | Ngày chấm dứt để trống, sai định dạng hoặc không tồn tại | EP (N6), giá trị đặc biệt, bảng quyết định (R2) | Như TC_UC1.28_06. | 1. Lần lượt nhập từng giá trị Ngày chấm dứt, Lý do hợp lệ.<br>2. Nhấn xác nhận sau mỗi lần. | Lần 1: *(trống)*<br>Lần 2: `29/02/2027`<br>Lần 3: `31/09/2026`<br>Lần 4: `abc`<br>Lý do: `Chấm dứt theo thỏa thuận` | Mỗi lần đều báo lỗi Ngày chấm dứt *(giả định)*, không hiển thị hộp thoại xác nhận, HĐ không đổi trạng thái. | Negative |
| **TC_UC1.28_09** | Ngày chấm dứt là giá trị đặc biệt hợp lệ | Giá trị đặc biệt, bảng quyết định (R5) | Như TC_UC1.28_01 với CB2026016 (HD-2025-023) cho lần 1 và CB2026015 (HD-2025-022) cho lần 2. | Như TC_UC1.28_01, lần lượt cho hai HĐ. | Lần 1: `31/12/2026` (HD-2025-023)<br>Lần 2: `28/02/2027` (HD-2025-022)<br>Lý do: `Chấm dứt theo thỏa thuận` | Cả hai lần chấm dứt thành công với đúng ngày đã nhập; HĐ "Hết hiệu lực". | Positive |
| **TC_UC1.28_10** | Không nhập Lý do chấm dứt | EP (N7), bảng quyết định (R3) | Như TC_UC1.28_01. | 1. Chọn HD-2025-017, nhấn "Chấm dứt trước hạn".<br>2. Nhập Ngày chấm dứt hợp lệ, Lý do lần lượt như dữ liệu.<br>3. Nhấn xác nhận. | Ngày chấm dứt: `25/09/2026`<br>Lần 1 Lý do: *(trống)*<br>Lần 2 Lý do: `␣␣␣` (3 khoảng trắng) | Mỗi lần đều báo lỗi thiếu Lý do chấm dứt *(giả định)*, không cập nhật; HĐ vẫn "Còn hiệu lực". | Negative |
| **TC_UC1.28_11** | Hủy tại hộp thoại xác nhận (A1) | EP (V5), bảng quyết định (R4) | Như TC_UC1.28_10. | 1. Chọn HD-2025-017, nhấn "Chấm dứt trước hạn".<br>2. Nhập dữ liệu hợp lệ, nhấn xác nhận.<br>3. Tại hộp thoại xác nhận, chọn "Hủy".<br>4. Mở lại chi tiết HD-2025-017. | Ngày chấm dứt: `25/09/2026`<br>Lý do: `Nhân sự xin nghỉ việc theo nguyện vọng` | Hộp thoại đóng, không cập nhật dữ liệu hợp đồng (A1). HD-2025-017 vẫn "Còn hiệu lực", không có ngày chấm dứt và lý do; không hiển thị thông báo xem xét UC 1.33. | Negative |
| **TC_UC1.28_12** | Chấm dứt HĐ "Chưa có hiệu lực" | EP (N1), bảng quyết định (R1), chuyển trạng thái không hợp lệ (S1 × E6) | CB2026020 có HD-2026-050 "Chưa có hiệu lực" (hiệu lực từ 01/10/2026). | 1. Mở chi tiết HD-2026-050.<br>2. Tìm và nhấn "Chấm dứt trước hạn". | HĐ: `HD-2026-050` | Hệ thống không cho phép thực hiện chức năng "Chấm dứt trước hạn" và hiển thị thông báo (A2). HĐ vẫn "Chưa có hiệu lực". | Negative |
| **TC_UC1.28_13** | Chấm dứt HĐ "Chờ gia hạn" | EP (N2), bảng quyết định (R1), chuyển trạng thái không hợp lệ (S3 × E6) | CB2026021 có HD-2024-030 "Chờ gia hạn" (hết hạn 30/09/2026). | Như TC_UC1.28_12 với HD-2024-030. | HĐ: `HD-2024-030` | Không cho phép chấm dứt trước hạn, hiển thị thông báo (A2). HĐ vẫn "Chờ gia hạn". | Negative |
| **TC_UC1.28_14** | Chấm dứt lại HĐ đã "Hết hiệu lực" | EP (N3), bảng quyết định (R1), chuyển trạng thái không hợp lệ (S4 × E6) | Đã thực hiện TC_UC1.28_01 (HD-2025-017 "Hết hiệu lực"). CB2026010 còn HD-2022-011 "Hết hiệu lực" do hết hạn. | 1. Mở chi tiết HD-2025-017, nhấn "Chấm dứt trước hạn".<br>2. Lặp lại với HD-2022-011. | HĐ: `HD-2025-017`, `HD-2022-011` | Cả hai lần đều không cho phép chấm dứt, hiển thị thông báo (A2). Ngày chấm dứt và lý do đã lưu của HD-2025-017 không bị thay đổi. | Negative |
| **TC_UC1.28_15** | Biên thời gian còn lại giữa "Còn hiệu lực" và "Chờ gia hạn" | BVA (thời gian còn lại), chuyển trạng thái (T5) | Thời gian chờ gia hạn cấu hình 30 ngày. Bộ định thời (UC 1.34) đã chạy ngày 25/09/2026. HĐ HD-2025-031 hết hạn 26/10/2026 và HĐ HD-2025-032 hết hạn 25/10/2026 (hai nhân sự khác nhau). | 1. Mở chi tiết HD-2025-031, kiểm tra trạng thái, thực hiện chấm dứt với dữ liệu hợp lệ.<br>2. Mở chi tiết HD-2025-032, kiểm tra trạng thái, nhấn "Chấm dứt trước hạn". | HD-2025-031: còn `31` ngày<br>HD-2025-032: còn `30` ngày<br>Ngày chấm dứt: `30/09/2026`<br>Lý do: `Chấm dứt theo thỏa thuận` | HD-2025-031 ở "Còn hiệu lực" và chấm dứt thành công. HD-2025-032 đã chuyển "Chờ gia hạn" nên bị từ chối chấm dứt, hiển thị thông báo (A2). | Positive / Negative |
| **TC_UC1.28_16** | Người dùng không thuộc Phòng TCCB | EP (N8) | Đăng nhập vai trò Phòng TCKT. | 1. Mở chi tiết HD-2025-018 (hoặc gọi trực tiếp URL chức năng chấm dứt trước hạn). | Tài khoản: vai trò `Phòng TCKT` | Không hiển thị nút "Chấm dứt trước hạn"; truy cập trực tiếp bị từ chối *(giả định)*. HĐ không thay đổi. | Negative / Security |
| **TC_UC1.28_17** | Vòng đời hợp đồng: tạo, sửa, có hiệu lực, chấm dứt | Chuyển trạng thái (T1, T3, T4, T6), mọi trạng thái | Môi trường kiểm thử cho phép giả lập ngày hệ thống. Nhân sự CB2026040 "Chưa hợp đồng". Ngày hệ thống 25/09/2026. | 1. Tạo HĐ HD-2026-070 (UC 1.25) với Ngày hiệu lực 01/10/2026, Ngày hết hạn 30/09/2028. Kiểm tra trạng thái.<br>2. Sửa Nội dung HĐ (UC 1.27), lưu. Kiểm tra trạng thái.<br>3. Giả lập ngày hệ thống 01/10/2026, chạy bộ định thời (UC 1.34). Kiểm tra trạng thái.<br>4. Chấm dứt trước hạn HD-2026-070 (UC 1.28). | Ngày hiệu lực: `01/10/2026`<br>Ngày chấm dứt: `15/10/2026`<br>Lý do: `Không đạt yêu cầu công việc` | Bước 1: "Chưa có hiệu lực" (T1). Bước 2: sửa thành công, vẫn "Chưa có hiệu lực" (T3). Bước 3: chuyển "Còn hiệu lực" (T4). Bước 4: chuyển "Hết hiệu lực", lưu ngày chấm dứt 15/10/2026 (T6); hiển thị thông báo xem xét UC 1.33. | Positive |
| **TC_UC1.28_18** | HĐ mới lưu với Ngày hiệu lực = ngày hiện tại và ngày hiện tại + 1 | Chuyển trạng thái (T1, T2), BVA (Ngày hiệu lực so với ngày hiện tại) | Nhân sự CB2026041 và CB2026042 "Chưa hợp đồng". Ngày hiện tại 25/09/2026. | 1. Tạo HĐ cho CB2026041 với Ngày hiệu lực = ngày hiện tại; mở chi tiết, nhấn "Chấm dứt trước hạn".<br>2. Tạo HĐ cho CB2026042 với Ngày hiệu lực = ngày hiện tại + 1; mở chi tiết, nhấn "Chấm dứt trước hạn". | CB2026041: Ngày hiệu lực `25/09/2026`<br>CB2026042: Ngày hiệu lực `26/09/2026` | HĐ của CB2026041 ở "Còn hiệu lực" (T2) và mở được biểu mẫu nhập Ngày chấm dứt, Lý do. HĐ của CB2026042 ở "Chưa có hiệu lực" (T1), bị từ chối chấm dứt (A2). | Positive / Negative |
| **TC_UC1.28_19** | Lý do chấm dứt chứa mã script | Đoán lỗi (XSS) | Như TC_UC1.28_01 với nhân sự CB2026017, HĐ HD-2025-024 "Còn hiệu lực". | 1. Chấm dứt trước hạn HD-2025-024 với lý do chứa mã script.<br>2. Mở lại chi tiết HĐ (UC 1.26). | Ngày chấm dứt: `25/09/2026`<br>Lý do: `<script>alert('x')</script>` | Chấm dứt thành công; lý do được lưu và hiển thị dưới dạng văn bản thuần, không thực thi script. | Negative / Security |

**g) Ghi chú điểm đặc tả chưa thống nhất (phát hiện khi thiết kế ca kiểm thử)**

- Đặc tả không quy định miền hợp lệ của Ngày chấm dứt trước hạn (có được trước ngày hiện tại, trước Ngày hiệu lực hay bằng Ngày hết hạn không) và không có luồng ngoại lệ cho dữ liệu nhập sai, dù "Điều kiện thất bại" có nêu "dữ liệu không hợp lệ". Các ca TC_UC1.28_06 → 08, 10 đang dùng giả định ở mục d.
- Khi Ngày chấm dứt nằm trong tương lai (ví dụ 30/12/2027), bước 8 vẫn chuyển HĐ sang "Hết hiệu lực" ngay lập tức; cần làm rõ có chuyển ngay hay chờ tới ngày chấm dứt.
- Luồng A2 chỉ ghi "hiển thị thông báo phù hợp", chưa có nội dung thông báo cụ thể.
- HĐ "Chờ gia hạn" vẫn đang có hiệu lực thực tế nhưng không được chấm dứt trước hạn (bước 3 chỉ cho phép "Còn hiệu lực"). Cần xác nhận đây là chủ ý nghiệp vụ.
- Bước 9 không nêu giá trị trạng thái hợp đồng của nhân sự sau khi chấm dứt; điều kiện C5 ở bước 10 luôn đúng nếu ràng buộc không trùng lặp được bảo đảm (cột R6 không khả thi).
- Bước 1 và bước 3 mô tả chọn hợp đồng hai lần; đặc tả tham chiếu "UC 4.26", "UC 4.33" trong khi tài liệu đánh số UC 1.26, UC 1.33.
- UC 1.33 và UC 1.10 không nêu cách xử lý HĐ "Chưa có hiệu lực" (và HĐ "Chờ gia hạn" khi giải thể đơn vị); 5 ô `–` tương ứng ở bảng trạng thái chưa có ca kiểm thử.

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
*Kỹ thuật áp dụng: Phân vùng tương đương (EP) yếu/mạnh, Giá trị biên theo số kết quả (phân trang), Kiểm thử dựa trên kinh nghiệm (đoán lỗi, an toàn đầu vào), Kiểm thử phi chức năng (thời gian phản hồi)*

*Dữ liệu chuẩn bị dùng chung cho UC 1.29 – 1.35 (ngày hiện tại D = 25/09/2026). Mỗi ca chạy trên bộ dữ liệu ban đầu (khôi phục CSDL kiểm thử trước mỗi ca), trừ khi ghi rõ dùng kết quả của ca khác. Mỗi nhân sự có một tài khoản liên kết ở trạng thái "Hoạt động", riêng CB2025105 ở trạng thái "Bị khóa".*

| Mã | Họ tên | Giới tính | CCCD | SĐT | Email | Đơn vị công tác | Chức danh KH | Chức vụ | Trạng thái làm việc | Trạng thái HĐ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| CB2025101 | Nguyễn Văn An | Nam | 001090012345 | 0912345678 | an.nv@tlu.edu.vn | Khoa CNTT | PGS | Trưởng khoa | Đang công tác | Còn hiệu lực |
| CB2025102 | Trần Thị Bình | Nữ | 001192023456 | 0987654321 | binh.tt@tlu.edu.vn | Khoa CNTT | Không có | Không chức vụ | Đang công tác | Chờ gia hạn |
| CB2025103 | Lê Văn Cường | Nam | 034088034567 | 0903111222 | cuong.lv@tlu.edu.vn | Khoa Kinh tế | GS | Phó khoa | Đang công tác | Còn hiệu lực |
| CB2025104 | Phạm Thị Dung | Nữ | 036195045678 | 0978222333 | dung.pt@tlu.edu.vn | (chưa có) | Không có | Không chức vụ | Đang chờ xét | Chưa hợp đồng |
| CB2025105 | Hoàng Văn Em | Nam | 001085056789 | 0934555666 | em.hv@tlu.edu.vn | (chưa có) | Không có | Không chức vụ | Đã thôi việc | Hết hiệu lực |
| CB2025106 | Vũ Thị Giang | Nữ | 001193067890 | 0945666777 | giang.vt@tlu.edu.vn | Phòng TCCB | Không có | Không chức vụ | Đang công tác | Còn hiệu lực |
| CB2025107 | Đỗ Minh Hải | Nam | 001087078901 | 0916777888 | hai.dm@tlu.edu.vn | Bộ môn Tin học (thuộc Khoa CNTT) | PGS | Không chức vụ | Đang công tác | Còn hiệu lực |
| CB2025108 | Bùi Quốc Long | Nam | 001089089012 | 0967888999 | long.bq@tlu.edu.vn | Bộ môn Tin học (thuộc Khoa CNTT) | Không có | Không chức vụ | Đang công tác | Hết hiệu lực (HĐ bị chấm dứt trước hạn theo UC 1.28) |
| CB2025109 | John Smith (người nước ngoài) | Nam | 840080090123 | 0968999000 | john.smith@tlu.edu.vn | Khoa Kinh tế | Không có | Không chức vụ | Đang công tác | Còn hiệu lực |

*Quy ước cột "Kỹ thuật": EP – phân vùng tương đương; BVA – phân tích giá trị biên; "Đoán lỗi" – kiểm thử dựa trên kinh nghiệm; "Ca sử dụng" – kiểm thử theo các luồng của use case; "Phi chức năng" – kiểm thử thời gian phản hồi, tải.*

**a) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Từ khóa (theo trường được tìm) | K1: Khớp Họ tên; K2: Khớp Mã cán bộ; K3: Khớp CCCD; K4: Khớp Email; K5: Khớp SĐT; K6: Rỗng (hiển thị toàn bộ danh sách) | K7: Không khớp hồ sơ nào (thông báo "Không tìm thấy hồ sơ phù hợp.") |
| Vai trò người dùng | R1: Phòng TCCB; R2: Phòng TCKT | R3: Vai trò khác (Quản trị viên, Giảng viên) |

K7 tuy là đầu vào hợp lệ về mặt cú pháp nhưng được xếp vào lớp "không hợp lệ" vì cho đầu ra khác (thông báo không có kết quả).

Số lớp: Từ khóa 7 (K1 → K7); Vai trò 3 (R1 → R3).

→ **Yếu** = max(7, 3) = **7 ca**; **Mạnh** = 7 × 3 = **21 ca**.

*Lớp tương đương yếu* (ghép theo đường chéo, lớp nào hết thì quay vòng):

| TT | Từ khóa | Vai trò | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :--- | :--- |
| 1 | K1 | R1 | Hiển thị hồ sơ có họ tên khớp | TC_UC1.29_01 |
| 2 | K2 | R2 | Hiển thị hồ sơ có mã khớp | TC_UC1.29_10 |
| 3 | K3 | R3 | Không truy cập được chức năng | TC_UC1.29_11 |
| 4 | K4 | R1 | Hiển thị hồ sơ có email khớp | TC_UC1.29_05 |
| 5 | K5 | R2 | Hiển thị hồ sơ có SĐT khớp | TC_UC1.29_10 |
| 6 | K6 | R3 | Không truy cập được chức năng | TC_UC1.29_11 |
| 7 | K7 | R1 | Thông báo "Không tìm thấy hồ sơ phù hợp." | TC_UC1.29_09 |

*Lớp tương đương mạnh* (21 ca; Từ khóa đổi chậm, Vai trò đổi nhanh):

| TT | Từ khóa | Vai trò | Kết quả mong đợi |
| :---: | :---: | :---: | :--- |
| 1 | K1 | R1 | Hiển thị hồ sơ khớp họ tên |
| 2 | K1 | R2 | Hiển thị hồ sơ khớp họ tên |
| 3 | K1 | R3 | Từ chối truy cập |
| 4 | K2 | R1 | Hiển thị hồ sơ khớp mã |
| 5 | K2 | R2 | Hiển thị hồ sơ khớp mã |
| 6 | K2 | R3 | Từ chối truy cập |
| 7 | K3 | R1 | Hiển thị hồ sơ khớp CCCD |
| 8 | K3 | R2 | Hiển thị hồ sơ khớp CCCD |
| … | … | … | … |
| 21 | K7 | R3 | Từ chối truy cập |

7 ca có R3 đều bị từ chối trước khi nhập từ khóa. 14 ca còn lại cho cùng kết quả với R1 và R2 vì đặc tả không phân biệt quyền tìm kiếm giữa hai phòng. *Nhận xét:* ở bảng yếu, K3 và K6 bị **che** bởi R3, nên được phủ riêng bởi TC_UC1.29_04 và TC_UC1.29_07.

**b) Giá trị biên theo số kết quả (phân trang)**

Đặc tả chỉ nêu danh sách "có phân trang", không có miền giá trị số cho từ khóa. Nhóm lấy biên theo **số kết quả** k trả về, với giả định mỗi trang 10 bản ghi. Đây là biến đầu ra, không có giới hạn trên, nên chỉ xét biên quanh 0 và quanh 10 thay cho công thức 4n + 1:

| Số kết quả k | Ý nghĩa | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- |
| 0 | Không có kết quả | Thông báo "Không tìm thấy hồ sơ phù hợp." | TC_UC1.29_09 |
| 1 | Một kết quả | 1 trang, 1 dòng | TC_UC1.29_03 |
| 10 | Vừa đủ 1 trang | 1 trang, không có trang 2 | TC_UC1.29_15 |
| 11 | Vượt 1 trang | 2 trang, trang 2 có 1 dòng | TC_UC1.29_15 |

**c) Các kỹ thuật không áp dụng**

- *Bảng quyết định:* chỉ có một đầu vào (từ khóa) và một điều kiện rẽ nhánh (có/không có kết quả), đã thể hiện đủ ở bảng EP.
- *Chuyển trạng thái:* tìm kiếm không làm thay đổi trạng thái hồ sơ. Kết quả tìm kiếm vẫn gồm hồ sơ ở mọi trạng thái làm việc (TC_UC1.29_06).

**d) Giả định**

- Tìm kiếm theo kiểu "chứa" (khớp một phần), không phân biệt chữ hoa/thường; hỗ trợ tìm tiếng Việt không dấu (TC_UC1.29_02, TC_UC1.29_12).
- Từ khóa chỉ gồm khoảng trắng được coi là rỗng (TC_UC1.29_08).
- Mỗi trang 10 bản ghi (TC_UC1.29_15).
- Thời gian hiển thị kết quả tìm kiếm không quá 5 giây: đặc tả UC 1.29 chỉ nêu "real-time"; nhóm áp dụng ngưỡng 5 giây theo yêu cầu đặc biệt của UC 1.35 (TC_UC1.29_16).
- Chức năng chỉ hiển thị với hai tác nhân chính là Phòng TCCB và Phòng TCKT (TC_UC1.29_11).

**e) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.29_01** | Tìm kiếm theo họ tên đầy đủ | EP (K1, R1) | Đăng nhập vai trò Phòng TCCB. Bộ dữ liệu chuẩn bị. | 1. Chọn menu "Quản lý Hồ sơ".<br>2. Nhập từ khóa vào ô tìm kiếm.<br>3. Quan sát danh sách. | Từ khóa: `Nguyễn Văn An` | Danh sách có phân trang hiển thị đúng 1 hồ sơ CB2025101 với đủ các cột: Mã, Họ tên, CCCD, Giới tính, Địa chỉ, SĐT liên hệ, Chức danh khoa học, Đơn vị công tác, Chức vụ đơn vị, Trạng thái công việc, Trạng thái hợp đồng. | Positive |
| **TC_UC1.29_02** | Tìm kiếm theo một phần họ tên | EP (K1), đoán lỗi | Như TC_UC1.29_01. | 1. Nhập một phần tên vào ô tìm kiếm.<br>2. Quan sát danh sách. | Lần 1: `Thị`<br>Lần 2: `bình` | *(Giả định: tìm theo kiểu "chứa", không phân biệt hoa/thường.)* Lần 1 hiển thị 3 hồ sơ: Trần Thị Bình, Phạm Thị Dung, Vũ Thị Giang. Lần 2 hiển thị Trần Thị Bình. | Positive |
| **TC_UC1.29_03** | Tìm kiếm theo Mã cán bộ | EP (K2), biên k = 1 | Như TC_UC1.29_01. | 1. Nhập mã cán bộ.<br>2. Quan sát danh sách. | Từ khóa: `CB2025103` | Hiển thị đúng 1 hồ sơ Lê Văn Cường trên 1 trang. | Positive |
| **TC_UC1.29_04** | Tìm kiếm theo số CCCD | EP (K3) | Như TC_UC1.29_01. | 1. Nhập số CCCD.<br>2. Quan sát danh sách. | Từ khóa: `034088034567` | Hiển thị đúng hồ sơ CB2025103 Lê Văn Cường. | Positive |
| **TC_UC1.29_05** | Tìm kiếm theo Email (trường không có trên danh sách) | EP (K4, R1) | Như TC_UC1.29_01. | 1. Nhập email.<br>2. Quan sát danh sách. | Từ khóa: `dung.pt@tlu.edu.vn` | Hiển thị hồ sơ CB2025104 Phạm Thị Dung, dù cột Email không có trong danh sách hiển thị. | Positive |
| **TC_UC1.29_06** | Tìm kiếm theo SĐT của nhân sự đã thôi việc | EP (K5) | Như TC_UC1.29_01. | 1. Nhập SĐT.<br>2. Quan sát danh sách. | Từ khóa: `0934555666` | Hiển thị hồ sơ CB2025105 Hoàng Văn Em với Trạng thái công việc "Đã thôi việc". Hồ sơ đã thôi việc vẫn được tìm thấy. | Positive |
| **TC_UC1.29_07** | Xóa trắng ô tìm kiếm | EP (K6) | Như TC_UC1.29_01; ô tìm kiếm đang có từ khóa `Nguyễn Văn An`. | 1. Xóa hết nội dung ô tìm kiếm.<br>2. Quan sát danh sách. | Từ khóa: *(rỗng)* | Hệ thống hiển thị toàn bộ danh sách hồ sơ nhân sự (9 hồ sơ). | Positive |
| **TC_UC1.29_08** | Từ khóa chỉ gồm khoảng trắng | Đoán lỗi (K6) | Như TC_UC1.29_01. | 1. Nhập vài dấu cách vào ô tìm kiếm.<br>2. Quan sát danh sách. | Từ khóa: `"   "` | *(Giả định: khoảng trắng được coi là rỗng.)* Hiển thị toàn bộ 9 hồ sơ, không báo "Không tìm thấy hồ sơ phù hợp.", không lỗi. | Positive |
| **TC_UC1.29_09** | Từ khóa không khớp hồ sơ nào | EP (K7, R1), biên k = 0 | Như TC_UC1.29_01. | 1. Nhập từ khóa không tồn tại.<br>2. Quan sát danh sách. | Từ khóa: `Trịnh Xuân Quang` | Danh sách rỗng, hiển thị thông báo "Không tìm thấy hồ sơ phù hợp." | Negative |
| **TC_UC1.29_10** | Phòng TCKT tìm kiếm theo Mã và SĐT | EP (K2, K5, R2) | Đăng nhập vai trò Phòng TCKT. Bộ dữ liệu chuẩn bị. | 1. Chọn menu "Quản lý Hồ sơ".<br>2. Lần lượt nhập các từ khóa.<br>3. Quan sát danh sách. | Lần 1: `CB2025106`<br>Lần 2: `0987654321` | Lần 1 hiển thị hồ sơ Vũ Thị Giang; lần 2 hiển thị hồ sơ Trần Thị Bình. Kết quả giống hệt khi tìm bằng tài khoản Phòng TCCB. | Positive |
| **TC_UC1.29_11** | Người dùng không phải Phòng TCCB/TCKT truy cập chức năng | EP (R3) | Đăng nhập vai trò Quản trị viên. | 1. Tìm menu "Quản lý Hồ sơ".<br>2. Truy cập trực tiếp URL danh sách hồ sơ nhân sự. | Tài khoản: vai trò `Quản trị viên` | *(Giả định theo tác nhân chính của UC.)* Không có menu "Quản lý Hồ sơ"; truy cập URL trực tiếp bị từ chối với thông báo không có quyền. | Negative / Security |
| **TC_UC1.29_12** | Từ khóa không dấu và chữ hoa | Đoán lỗi (K1) | Như TC_UC1.29_01. | 1. Lần lượt nhập các từ khóa.<br>2. Quan sát danh sách. | Lần 1: `nguyen van an`<br>Lần 2: `NGUYỄN VĂN AN` | *(Giả định: hỗ trợ không dấu, không phân biệt hoa/thường.)* Cả hai lần đều hiển thị hồ sơ CB2025101. | Positive |
| **TC_UC1.29_13** | Kết quả cập nhật theo từng ký tự khi gõ (real-time) | Ca sử dụng – luồng chính (bước 4) | Như TC_UC1.29_01. | 1. Gõ lần lượt từng ký tự `0`, `09`, `091`, `0912` vào ô tìm kiếm, không nhấn Enter.<br>2. Quan sát danh sách sau mỗi ký tự. | Từ khóa gõ dần: `0912` | Danh sách tự cập nhật sau mỗi lần gõ mà không cần nhấn nút hay Enter. Sau khi gõ `0912`: chỉ còn hồ sơ CB2025101 (SĐT 0912345678). | Positive |
| **TC_UC1.29_14** | Nhập chuỗi tấn công SQL, script và ký tự đại diện | Đoán lỗi (an toàn đầu vào) | Như TC_UC1.29_01. | 1. Lần lượt nhập từng chuỗi vào ô tìm kiếm.<br>2. Quan sát danh sách và thông báo. | Lần 1: `' OR 1=1 --`<br>Lần 2: `<script>alert('XSS')</script>`<br>Lần 3: `%` | Hệ thống xử lý chuỗi như văn bản thường: không lỗi CSDL, không hiện toàn bộ dữ liệu do chèn lệnh, không thực thi script. Cả 3 lần hiển thị "Không tìm thấy hồ sơ phù hợp." | Negative / Security |
| **TC_UC1.29_15** | Phân trang tại biên 10 và 11 kết quả | BVA (k = 10, k = 11) | Như TC_UC1.29_01; bổ sung 11 hồ sơ có họ "Đinh" (Đinh Văn Một … Đinh Văn Mười Một). | 1. Xóa hồ sơ thứ 11 khỏi dữ liệu, tìm `Đinh`, quan sát phân trang.<br>2. Khôi phục đủ 11 hồ sơ, tìm lại `Đinh`, quan sát phân trang. | Từ khóa: `Đinh` | *(Giả định: 10 bản ghi/trang.)* Lần 1 (10 kết quả): 1 trang, không có nút sang trang 2. Lần 2 (11 kết quả): 2 trang, trang 2 có đúng 1 dòng, không trùng hay thiếu hồ sơ. | Positive |
| **TC_UC1.29_16** | Thời gian hiển thị kết quả tìm kiếm với dữ liệu lớn | Phi chức năng (thời gian phản hồi) | CSDL kiểm thử có 5.000 hồ sơ nhân sự; 1 người dùng Phòng TCCB. | 1. Mở danh sách hồ sơ.<br>2. Nhập từ khóa, đo thời gian từ lúc gõ xong đến khi danh sách hiển thị xong (dùng công cụ Network của trình duyệt).<br>3. Lặp 5 lần với các từ khóa khác nhau. | Từ khóa: `Nguyễn`, `CB2025101`, `0912`, `tlu.edu.vn`, `Trần Thị` | *(Giả định ngưỡng 5 giây.)* Cả 5 lần kết quả hiển thị không quá 5 giây, đúng dữ liệu. | Positive |
| **TC_UC1.29_17** | Mất kết nối CSDL khi đang tìm kiếm | Đoán lỗi (điều kiện thất bại) | Như TC_UC1.29_01; tạm ngắt kết nối từ máy chủ ứng dụng tới CSDL. | 1. Nhập từ khóa.<br>2. Quan sát phản hồi. | Từ khóa: `Nguyễn` | Theo điều kiện thất bại, yêu cầu tìm kiếm không được xử lý. *(Giả định: hiển thị thông báo lỗi hệ thống thân thiện, không lộ thông tin kỹ thuật, không hiển thị "Không tìm thấy hồ sơ phù hợp." gây hiểu nhầm.)* | Negative |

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
*Kỹ thuật áp dụng: Phân vùng tương đương (EP) yếu/mạnh cho 6 tiêu chí lọc, Kiểm thử tổ hợp tiêu chí, Kiểm thử dựa trên kinh nghiệm*

*Dữ liệu: bộ dữ liệu chuẩn bị ở UC 1.29 (9 hồ sơ). Bổ sung đơn vị "Ban Thanh tra" (loại Ban) đang hoạt động, chưa có nhân sự.*

**a) Phân vùng tương đương các tiêu chí lọc**

Mọi tiêu chí đều chọn từ danh sách cố định nên không có giá trị sai kiểu. Các lớp được chia theo giá trị được chọn, thêm lớp "không chọn" (bỏ qua tiêu chí đó):

| Tiêu chí | Các lớp | Số lớp |
| :--- | :--- | :---: |
| Đơn vị công tác | DV1: Không chọn; DV2: Khoa (Khoa CNTT); DV3: Phòng (Phòng TCCB); DV4: Bộ môn (Bộ môn Tin học); DV5: Ban (Ban Thanh tra) | 5 |
| Chức danh khoa học | CD1: Không chọn; CD2: GS; CD3: PGS; CD4: Không có | 4 |
| Chức vụ đơn vị | CV1: Không chọn; CV2: Trưởng khoa; CV3: Phó khoa; CV4: Không chức vụ | 4 |
| Trạng thái làm việc | LV1: Không chọn; LV2: Đang chờ xét; LV3: Đã thôi việc; LV4: Đang công tác | 4 |
| Trạng thái hợp đồng | HD1: Không chọn; HD2: Chưa hợp đồng; HD3: Còn hiệu lực; HD4: Hết hiệu lực; HD5: Chờ gia hạn | 5 |
| Giới tính | GT1: Không chọn; GT2: Nam; GT3: Nữ | 3 |
| Vai trò người dùng | Hợp lệ: Phòng TCCB, Phòng TCKT | Không hợp lệ: vai trò khác |

Theo đầu ra có 2 lớp: **O1** có ít nhất một hồ sơ thỏa mãn (hiển thị danh sách); **O2** không có hồ sơ nào (thông báo "Không có hồ sơ phù hợp với tiêu chí lọc.").

→ **Yếu** = max(5, 4, 4, 4, 5, 3) = **5 ca**; **Mạnh** = 5 × 4 × 4 × 4 × 5 × 3 = **4800 ca**.

Vai trò là điều kiện tiên quyết, kiểm thử riêng ở TC_UC1.30_12 và TC_UC1.30_13, không đưa vào tổ hợp.

*Lớp tương đương yếu* (ghép theo đường chéo, lớp nào hết thì quay vòng):

| TT | Đơn vị | Chức danh | Chức vụ | Làm việc | Hợp đồng | Giới tính | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | DV1 | CD1 | CV1 | LV1 | HD1 | GT1 | O1 — toàn bộ 9 hồ sơ | TC_UC1.30_01 |
| 2 | DV2 | CD2 | CV2 | LV2 | HD2 | GT2 | O2 — không có hồ sơ | TC_UC1.30_09 |
| 3 | DV3 | CD3 | CV3 | LV3 | HD3 | GT3 | O2 — không có hồ sơ | TC_UC1.30_09 |
| 4 | DV4 | CD4 | CV4 | LV4 | HD4 | GT1 | O1 — chỉ CB2025108 Bùi Quốc Long | TC_UC1.30_08 |
| 5 | DV5 | CD1 | CV1 | LV1 | HD5 | GT2 | O2 — không có hồ sơ | TC_UC1.30_10 |

*Lớp tương đương mạnh* (4800 ca; Đơn vị đổi chậm nhất, Giới tính đổi nhanh nhất):

| TT | Đơn vị | Chức danh | Chức vụ | Làm việc | Hợp đồng | Giới tính | Kết quả mong đợi |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | DV1 | CD1 | CV1 | LV1 | HD1 | GT1 | O1 — 9 hồ sơ |
| 2 | DV1 | CD1 | CV1 | LV1 | HD1 | GT2 | O1 — 6 hồ sơ nam |
| 3 | DV1 | CD1 | CV1 | LV1 | HD1 | GT3 | O1 — 3 hồ sơ nữ |
| 4 | DV1 | CD1 | CV1 | LV1 | HD2 | GT1 | O1 — CB2025104 |
| 5 | DV1 | CD1 | CV1 | LV1 | HD2 | GT2 | O2 |
| 6 | DV1 | CD1 | CV1 | LV1 | HD2 | GT3 | O1 — CB2025104 |
| 7 | DV1 | CD1 | CV1 | LV1 | HD3 | GT1 | O1 — 5 hồ sơ |
| 8 | DV1 | CD1 | CV1 | LV1 | HD3 | GT2 | O1 — 4 hồ sơ |
| … | … | … | … | … | … | … | … |
| 4800 | DV5 | CD4 | CV4 | LV4 | HD5 | GT3 | O2 |

Toàn bộ 960 ca có DV5 (Ban Thanh tra chưa có nhân sự) cho O2. Không thực hiện đủ 4800 ca; nhóm chọn các ca đại diện: mỗi lớp của từng tiêu chí có ít nhất một ca riêng (TC_UC1.30_02 → 07) và hai ca tổ hợp nhiều tiêu chí (TC_UC1.30_08, TC_UC1.30_11).

*Nhận xét:* vì các tiêu chí kết hợp theo phép AND, ghép chéo 6 tiêu chí ở bảng yếu cho 3/5 ca rỗng (O2). Các lớp CD2, CV2, LV2, HD2 … chỉ xuất hiện trong ca có kết quả rỗng nên không kiểm tra được hệ thống lọc đúng hay sai, vì vậy bảng ca kiểm thử bổ sung một ca đơn tiêu chí cho từng lớp.

**b) Các kỹ thuật không áp dụng**

- *Giá trị biên:* các tiêu chí là tập giá trị không có thứ tự (danh mục chọn), chỉ phân vùng, không có biên.
- *Bảng quyết định:* đầu ra chỉ phụ thuộc phép AND giữa các tiêu chí, không có hành động khác nhau theo tổ hợp điều kiện ngoài O1/O2.
- *Chuyển trạng thái:* lọc không làm thay đổi trạng thái. Các giá trị Trạng thái làm việc/Trạng thái hợp đồng được sinh ra bởi sơ đồ ở UC 1.33 mục (a) và UC 1.34 mục (a).

**c) Giả định**

- Các tiêu chí khác nhau kết hợp theo phép AND; mỗi tiêu chí chọn một giá trị.
- Nhấn "Áp dụng bộ lọc" khi không chọn tiêu chí nào thì hiển thị toàn bộ danh sách (TC_UC1.30_01).
- Lọc theo đơn vị chỉ lấy nhân sự có "Đơn vị công tác" đúng bằng đơn vị đã chọn, không gồm nhân sự của đơn vị con (TC_UC1.30_02).
- Bộ lọc kết hợp với từ khóa tìm kiếm (UC 1.29) theo phép AND và được giữ khi chuyển trang (TC_UC1.30_14, TC_UC1.30_16).

**d) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.30_01** | Áp dụng bộ lọc khi không chọn tiêu chí nào | EP (DV1, CD1, CV1, LV1, HD1, GT1) | Đăng nhập vai trò Phòng TCCB. Bộ dữ liệu chuẩn bị. | 1. Tại màn hình danh sách, nhấn "Bộ lọc nâng cao".<br>2. Không chọn tiêu chí nào.<br>3. Nhấn "Áp dụng bộ lọc". | Tất cả tiêu chí: *(không chọn)* | Panel lọc hiển thị đủ 6 tiêu chí: Đơn vị công tác, Chức danh khoa học, Chức vụ đơn vị, Trạng thái làm việc, Trạng thái hợp đồng, Giới tính. *(Giả định)* Sau khi áp dụng, danh sách hiển thị đủ 9 hồ sơ. | Positive |
| **TC_UC1.30_02** | Lọc theo Đơn vị công tác | EP (DV2, DV3, DV4) | Như TC_UC1.30_01. | 1. Mở "Bộ lọc nâng cao".<br>2. Chọn Đơn vị công tác.<br>3. Nhấn "Áp dụng bộ lọc".<br>4. Lặp lại với đơn vị khác. | Lần 1: `Khoa CNTT`<br>Lần 2: `Phòng TCCB`<br>Lần 3: `Bộ môn Tin học` | Lần 1: CB2025101, CB2025102 *(giả định: không gồm nhân sự Bộ môn Tin học trực thuộc)*. Lần 2: CB2025106. Lần 3: CB2025107, CB2025108. | Positive |
| **TC_UC1.30_03** | Lọc theo Chức danh khoa học | EP (CD2, CD3, CD4) | Như TC_UC1.30_01. | 1. Mở "Bộ lọc nâng cao".<br>2. Chọn Chức danh khoa học, áp dụng.<br>3. Lặp lại với giá trị khác. | Lần 1: `GS`<br>Lần 2: `PGS`<br>Lần 3: `Không có` | Lần 1: CB2025103. Lần 2: CB2025101, CB2025107. Lần 3: 6 hồ sơ CB2025102, CB2025104, CB2025105, CB2025106, CB2025108, CB2025109. | Positive |
| **TC_UC1.30_04** | Lọc theo Chức vụ đơn vị | EP (CV2, CV3, CV4) | Như TC_UC1.30_01. | 1. Mở "Bộ lọc nâng cao".<br>2. Chọn Chức vụ đơn vị, áp dụng.<br>3. Lặp lại với giá trị khác. | Lần 1: `Trưởng khoa`<br>Lần 2: `Phó khoa`<br>Lần 3: `Không chức vụ` | Lần 1: CB2025101. Lần 2: CB2025103. Lần 3: 7 hồ sơ còn lại. | Positive |
| **TC_UC1.30_05** | Lọc theo Trạng thái làm việc | EP (LV2, LV3, LV4) | Như TC_UC1.30_01. | 1. Mở "Bộ lọc nâng cao".<br>2. Chọn Trạng thái làm việc, áp dụng.<br>3. Lặp lại với giá trị khác. | Lần 1: `Đang chờ xét`<br>Lần 2: `Đã thôi việc`<br>Lần 3: `Đang công tác` | Lần 1: CB2025104. Lần 2: CB2025105. Lần 3: 7 hồ sơ CB2025101, CB2025102, CB2025103, CB2025106, CB2025107, CB2025108, CB2025109. | Positive |
| **TC_UC1.30_06** | Lọc theo Trạng thái hợp đồng | EP (HD2, HD3, HD4, HD5) | Như TC_UC1.30_01. | 1. Mở "Bộ lọc nâng cao".<br>2. Chọn Trạng thái hợp đồng, áp dụng.<br>3. Lặp lại với giá trị khác. | Lần 1: `Chưa hợp đồng`<br>Lần 2: `Còn hiệu lực`<br>Lần 3: `Hết hiệu lực`<br>Lần 4: `Chờ gia hạn` | Lần 1: CB2025104. Lần 2: CB2025101, CB2025103, CB2025106, CB2025107, CB2025109. Lần 3: CB2025105, CB2025108. Lần 4: CB2025102. | Positive |
| **TC_UC1.30_07** | Lọc theo Giới tính | EP (GT2, GT3) | Như TC_UC1.30_01. | 1. Mở "Bộ lọc nâng cao".<br>2. Chọn Giới tính, áp dụng.<br>3. Lặp lại với giá trị khác. | Lần 1: `Nam`<br>Lần 2: `Nữ` | Lần 1: 6 hồ sơ CB2025101, CB2025103, CB2025105, CB2025107, CB2025108, CB2025109. Lần 2: 3 hồ sơ CB2025102, CB2025104, CB2025106. | Positive |
| **TC_UC1.30_08** | Lọc kết hợp 5 tiêu chí có kết quả | EP yếu (dòng 4) | Như TC_UC1.30_01. | 1. Mở "Bộ lọc nâng cao".<br>2. Chọn đồng thời các tiêu chí.<br>3. Nhấn "Áp dụng bộ lọc". | Đơn vị: `Bộ môn Tin học`<br>Chức danh: `Không có`<br>Chức vụ: `Không chức vụ`<br>Làm việc: `Đang công tác`<br>Hợp đồng: `Hết hiệu lực` | Chỉ hiển thị CB2025108 Bùi Quốc Long. CB2025107 (cùng bộ môn nhưng PGS, HĐ "Còn hiệu lực") không xuất hiện. | Positive |
| **TC_UC1.30_09** | Lọc kết hợp không có hồ sơ thỏa mãn | EP yếu (dòng 2, 3), O2 | Như TC_UC1.30_01. | 1. Mở "Bộ lọc nâng cao", chọn các tiêu chí lần 1, áp dụng.<br>2. Chọn các tiêu chí lần 2, áp dụng. | Lần 1: `Khoa CNTT`, `GS`, `Trưởng khoa`, `Đang chờ xét`, `Chưa hợp đồng`, `Nam`<br>Lần 2: `Phòng TCCB`, `PGS`, `Phó khoa`, `Đã thôi việc`, `Còn hiệu lực`, `Nữ` | Cả hai lần danh sách rỗng và hiển thị thông báo "Không có hồ sơ phù hợp với tiêu chí lọc." | Negative |
| **TC_UC1.30_10** | Lọc theo đơn vị chưa có nhân sự | EP yếu (dòng 5), EP (DV5) | Như TC_UC1.30_01; "Ban Thanh tra" chưa có nhân sự. | 1. Mở "Bộ lọc nâng cao".<br>2. Chọn các tiêu chí, áp dụng. | Đơn vị: `Ban Thanh tra`<br>Hợp đồng: `Chờ gia hạn`<br>Giới tính: `Nam` | Danh sách rỗng, thông báo "Không có hồ sơ phù hợp với tiêu chí lọc." | Negative |
| **TC_UC1.30_11** | Lọc kết hợp Đơn vị, Trạng thái làm việc, Giới tính | EP mạnh (tổ hợp) | Như TC_UC1.30_01. | 1. Mở "Bộ lọc nâng cao".<br>2. Chọn các tiêu chí, áp dụng. | Đơn vị: `Khoa CNTT`<br>Làm việc: `Đang công tác`<br>Giới tính: `Nữ` | Chỉ hiển thị CB2025102 Trần Thị Bình (thỏa cả 3 tiêu chí). CB2025101 (Nam) không xuất hiện. | Positive |
| **TC_UC1.30_12** | Phòng TCKT sử dụng bộ lọc | EP (vai trò hợp lệ) | Đăng nhập vai trò Phòng TCKT. | 1. Mở "Bộ lọc nâng cao".<br>2. Chọn tiêu chí, áp dụng. | Hợp đồng: `Chờ gia hạn` | Hiển thị CB2025102, giống kết quả khi dùng tài khoản Phòng TCCB. | Positive |
| **TC_UC1.30_13** | Vai trò khác truy cập bộ lọc | EP (vai trò không hợp lệ) | Đăng nhập vai trò Quản trị viên. | 1. Truy cập trực tiếp URL danh sách hồ sơ kèm tham số lọc. | URL: `/ho-so?trangThaiLamViec=DangCongTac` | *(Giả định theo tác nhân chính của UC.)* Bị từ chối truy cập, không trả về dữ liệu hồ sơ. | Negative / Security |
| **TC_UC1.30_14** | Kết hợp bộ lọc với từ khóa tìm kiếm | Đoán lỗi | Như TC_UC1.30_01. | 1. Nhập từ khóa `Văn` vào ô tìm kiếm.<br>2. Mở "Bộ lọc nâng cao", chọn tiêu chí, áp dụng. | Từ khóa: `Văn`<br>Đơn vị: `Khoa Kinh tế` | *(Giả định: AND giữa từ khóa và bộ lọc.)* Chỉ hiển thị CB2025103 Lê Văn Cường; không hiển thị CB2025109 (cùng đơn vị nhưng tên không chứa "Văn") và các hồ sơ có "Văn" ở đơn vị khác. | Positive |
| **TC_UC1.30_15** | Đổi tiêu chí nhưng chưa nhấn "Áp dụng bộ lọc" | Đoán lỗi, Ca sử dụng (bước 4) | Như TC_UC1.30_01; đang hiển thị kết quả lọc Giới tính `Nữ` (3 hồ sơ). | 1. Mở lại panel lọc.<br>2. Đổi Giới tính sang `Nam`, không nhấn "Áp dụng bộ lọc".<br>3. Quan sát danh sách. | Giới tính: `Nữ` → `Nam` (chưa áp dụng) | Danh sách vẫn là 3 hồ sơ nữ; kết quả chỉ thay đổi sau khi nhấn "Áp dụng bộ lọc" (bước 4 → 5). | Negative |
| **TC_UC1.30_16** | Giữ bộ lọc khi chuyển trang | Đoán lỗi | Bổ sung 12 nhân sự "Đang công tác" tại Khoa CNTT (tổng 14 hồ sơ thỏa mãn). | 1. Lọc Đơn vị `Khoa CNTT`.<br>2. Chuyển sang trang 2.<br>3. Quan sát các hồ sơ ở trang 2. | Đơn vị: `Khoa CNTT` | *(Giả định: 10 bản ghi/trang.)* Trang 1 có 10 hồ sơ, trang 2 có 4 hồ sơ, tất cả đều thuộc Khoa CNTT; bộ lọc không bị mất khi chuyển trang. | Positive |

**e) Ghi chú điểm đặc tả chưa thống nhất**

- Danh sách "Trạng thái hợp đồng" trong bộ lọc không có giá trị "Chưa có hiệu lực", trong khi UC 1.25 (bước 10) cập nhật trạng thái hợp đồng của nhân sự theo hợp đồng mới nhất, có thể là "Chưa có hiệu lực". Nhân sự ở trạng thái này không lọc được.
- "Chức vụ đơn vị" chỉ có Trưởng khoa, Phó khoa, Không chức vụ; chưa có chức vụ của Phòng/Bộ môn (Trưởng phòng, Trưởng bộ môn) dù UC 1.33 nhắc tới "Trưởng bộ môn".
- Đặc tả chưa nói lọc theo đơn vị có gồm các đơn vị con hay không.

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
*Kỹ thuật áp dụng: Phân vùng tương đương (EP) yếu/mạnh cho biểu mẫu nhiều tab, Phân tích giá trị biên (BVA) và giá trị đặc biệt (Ngày sinh, độ dài CCCD/SĐT, ngày hết hạn Visa/Hộ chiếu/Giấy phép lao động, dung lượng file), Bảng quyết định (người nước ngoài), Kiểm thử tải file và nhập từ Excel, Sơ đồ chuyển trạng thái (khởi tạo vòng đời nhân sự), Kiểm thử dựa trên kinh nghiệm*

*Dữ liệu: bộ dữ liệu chuẩn bị ở UC 1.29; D = 25/09/2026. Mẫu mã cán bộ đang áp dụng: `CB` + năm tạo + số thứ tự 3 chữ số (mã lớn nhất hiện có của năm 2026 là CB2026014). "Dữ liệu hợp lệ chuẩn" gồm: Họ tên `Lê Hoàng Long`, Ngày sinh `15/05/1985`, Giới tính `Nam`, CCCD `001085012399`, Quê quán `Nam Định`, Địa chỉ `175 Tây Sơn, Đống Đa, Hà Nội`, Email `long.lh@tlu.edu.vn`, SĐT `0987650001`, Cha `Lê Văn Hòa`, Mẹ `Nguyễn Thị Mai`, Ngân hàng `Vietcombank`, Số TK `0011004455667`, Quá trình công tác `FPT Software, 01/07/2008 – 31/08/2026`, Ngày vào Đoàn `26/03/2001`, ảnh `chan_dung.jpg` (800 KB), Trình độ `12/12, Thạc sĩ, Giảng viên, Không có`, Bằng `Thạc sĩ CNTT, ĐH Thủy lợi, CNTT, 2012, Giỏi, bang_ths.pdf` (1 MB), Chứng chỉ `IELTS 7.0, British Council, 10/01/2025, 10/01/2027, ielts.pdf`, Hệ số lương `3,00`, Phụ cấp `Phụ cấp giảng dạy`.*

**a) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Họ tên (bắt buộc) | V1: Có nhập | N1: Để trống; N2: Chỉ gồm khoảng trắng |
| Ngày sinh (bắt buộc) | V2: Tuổi từ đủ 18 đến 65 *(giả định)* | N3: Để trống / ngày không tồn tại / sai định dạng; N4: Chưa đủ 18 tuổi; N5: Quá 65 tuổi |
| CCCD (bắt buộc) | V3: Đúng 12 chữ số, chưa có trong hệ thống | N6: Để trống; N7: Khác 12 chữ số; N8: Có ký tự không phải chữ số; N9: Trùng CCCD đã có *(giả định CCCD là duy nhất)* |
| SĐT liên hệ (bắt buộc) | V4: 10 chữ số, bắt đầu bằng 0 *(giả định)* | N10: Để trống; N11: Khác 10 chữ số; N12: Có chữ cái |
| Email (bắt buộc) | V5: Đúng định dạng `ten@mien` | N13: Để trống; N14: Sai định dạng |
| Mã số thuế, Số BHXH, Số BHYT | V6: Để trống; V7: Có nhập | — |
| Người nước ngoài | V8: Không chọn; V9: Chọn và nhập đủ, hợp lệ các trường mở rộng | N15: Chọn nhưng thiếu trường mở rộng; N16: Ngày hết hạn Visa/Hộ chiếu/GPLĐ không sau ngày hiện tại *(giả định)* |
| Các tab bắt buộc còn lại (gia đình, ngân hàng, công tác, Đảng/Đoàn, học vấn, bằng cấp, chứng chỉ, lương & phụ cấp) | V10: Đủ và hợp lệ | N17: Thiếu dữ liệu ở ít nhất một tab; N18: Thời gian mâu thuẫn (Từ ngày sau Đến ngày, Ngày cấp sau Ngày hết hạn, Ngày vào Đoàn trước Ngày sinh) |
| Ảnh chân dung (bắt buộc) | V11: File .jpg/.jpeg/.png, không quá 5 MB *(giả định)* | N19: Không tải; N20: Sai định dạng; N21: Quá 5 MB |
| File bản PDF (bằng cấp, chứng chỉ, GPLĐ) | V12: File .pdf, không quá 10 MB *(giả định giới hạn dung lượng)* | N22: Không phải PDF; N23: Quá 10 MB |
| Vai trò người dùng | V13: Phòng TCCB | N24: Phòng TCKT, vai trò khác |

**b) Số ca kiểm thử theo lớp tương đương yếu / mạnh**

Xét 5 trường của tab "Thông tin chung" có lớp không hợp lệ: Họ tên 3 (V1, N1, N2); Ngày sinh 4 (V2, N3, N4, N5); CCCD 5 (V3, N6, N7, N8, N9); SĐT 4 (V4, N10, N11, N12); Email 3 (V5, N13, N14).

→ **Yếu** = max(3, 4, 5, 4, 3) = **5 ca**; **Mạnh** = 3 × 4 × 5 × 4 × 3 = **720 ca**.

*Lớp tương đương yếu:*

| TT | Họ tên | Ngày sinh | CCCD | SĐT | Email | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V2 | V3 | V4 | V5 | Lưu thành công | TC_UC1.31_01 |
| 2 | N1 | N3 | N6 | N10 | N13 | E1 — đánh dấu tab "Thông tin chung" | TC_UC1.31_04 |
| 3 | N2 | N4 | N7 | N11 | N14 | E1 | TC_UC1.31_04 |
| 4 | V1 | N5 | N8 | N12 | V5 | E1 | TC_UC1.31_04 |
| 5 | N1 | V2 | N9 | V4 | N13 | E1 | TC_UC1.31_04 |

*Lớp tương đương mạnh* (720 ca; Họ tên đổi chậm nhất, Email đổi nhanh nhất):

| TT | Họ tên | Ngày sinh | CCCD | SĐT | Email | Kết quả mong đợi |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | V1 | V2 | V3 | V4 | V5 | Lưu thành công |
| 2 | V1 | V2 | V3 | V4 | N13 | E1 |
| 3 | V1 | V2 | V3 | V4 | N14 | E1 |
| 4 | V1 | V2 | V3 | N10 | V5 | E1 |
| 5 | V1 | V2 | V3 | N10 | N13 | E1 |
| 6 | V1 | V2 | V3 | N10 | N14 | E1 |
| 7 | V1 | V2 | V3 | N11 | V5 | E1 |
| 8 | V1 | V2 | V3 | N11 | N13 | E1 |
| … | … | … | … | … | … | … |
| 720 | N2 | N5 | N9 | N12 | N14 | E1 |

Chỉ ca 1 lưu thành công; 719 ca còn lại đều rơi vào E1. *Nhận xét:* ở bảng yếu, mỗi ca sai ghép nhiều lớp không hợp lệ nên không biết hệ thống có bắt được từng lỗi riêng hay không. Vì vậy bảng ca kiểm thử có ca riêng cho từng lớp không hợp lệ (TC_UC1.31_03, 06 → 13).

**c) Phân tích giá trị biên**

*Ngày sinh.* Giả định tuổi hợp lệ từ đủ 18 đến 65 tại ngày tạo hồ sơ D = 25/09/2026, tức Ngày sinh thuộc [26/09/1960, 25/09/2008]. Có n = 1 biến: biên thường 4n + 1 = 5 giá trị, biên mạnh 6n = 6 giá trị (thêm min-, max+; nom đã có ở biên thường), tổng cộng 7 giá trị khác nhau:

| Giá trị biên | Ngày sinh | Tuổi tại D | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- | :--- |
| min- | `25/09/1960` | tròn 66 | Từ chối (E1) | TC_UC1.31_08 |
| min | `26/09/1960` | 65 tuổi 364 ngày | Chấp nhận | TC_UC1.31_07 |
| min+ | `27/09/1960` | 65 tuổi 363 ngày | Chấp nhận | TC_UC1.31_07 |
| nom | `15/05/1985` | 41 | Chấp nhận | TC_UC1.31_01 |
| max- | `24/09/2008` | 18 tuổi 1 ngày | Chấp nhận | TC_UC1.31_05 |
| max | `25/09/2008` | tròn 18 | Chấp nhận | TC_UC1.31_05 |
| max+ | `26/09/2008` | 17 tuổi 364 ngày | Từ chối (E1) | TC_UC1.31_06 |

*CCCD và SĐT (biên theo độ dài).* CCCD có độ dài cố định 12 nên min = max = 12, các giá trị min+, nom, max- trùng với 12; chỉ còn 3 giá trị: 11 (min-), 12, 13 (max+). Tương tự SĐT (giả định 10 chữ số): 9, 10, 11.

| Trường | min- | min = max | max+ | Ca kiểm thử |
| :--- | :--- | :--- | :--- | :--- |
| CCCD | `00108501239` (11 số) — từ chối | `001085012399` (12 số) — chấp nhận | `0010850123990` (13 số) — từ chối | TC_UC1.31_09, TC_UC1.31_01 |
| SĐT | `098765000` (9 số) — từ chối | `0987650001` (10 số) — chấp nhận | `09876500011` (11 số) — từ chối | TC_UC1.31_12, TC_UC1.31_01 |

*Ngày hết hạn Visa, Hộ chiếu, Giấy phép lao động.* Giả định phải sau ngày hiện tại: miền hợp lệ [26/09/2026, +∞). Đặc tả không có giới hạn trên (biên mở), nhóm không tự đặt thêm, nên biên thường còn 3 giá trị (min, min+, nom) và biên mạnh còn 4 giá trị (min-, min, min+, nom). Ba trường dùng chung bảng giá trị:

| Giá trị biên | Ngày hết hạn | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- |
| min- (D) | `25/09/2026` | Từ chối (E1) | TC_UC1.31_17 |
| min (D + 1) | `26/09/2026` | Chấp nhận | TC_UC1.31_15 |
| min+ (D + 2) | `27/09/2026` | Chấp nhận | TC_UC1.31_18 |
| nom | `30/06/2028` | Chấp nhận | TC_UC1.31_15 |

*Dung lượng ảnh chân dung* (giả định tối đa 5 MB): min- = 0 byte (file rỗng) — từ chối; min = 1 KB — chấp nhận; nom = 800 KB — chấp nhận; max- = 4,99 MB — chấp nhận; max = 5,00 MB — chấp nhận; max+ = 5,01 MB — từ chối (TC_UC1.31_24).

*Giá trị đặc biệt:*

| Giá trị | Trường | Ý nghĩa | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- | :--- |
| `29/02/1988` | Ngày sinh | 29/02 năm nhuận | Chấp nhận | TC_UC1.31_10 |
| `29/02/1990` | Ngày sinh | 29/02 năm không nhuận | Từ chối (E1) | TC_UC1.31_10 |
| `31/04/1990` | Ngày sinh | Ngày 31 của tháng chỉ có 30 ngày | Từ chối (E1) | TC_UC1.31_10 |
| `29/02/2028` | Ngày hết hạn Visa | 29/02 năm nhuận trong tương lai | Chấp nhận | TC_UC1.31_18 |
| `29/02/2027` | Ngày hết hạn Hộ chiếu | 29/02 năm không nhuận | Từ chối (E1) | TC_UC1.31_18 |

**d) Bảng quyết định cho nhân sự người nước ngoài**

Điều kiện:

- **C1:** Có chọn "Người nước ngoài".
- **C2:** Các trường bắt buộc chung (mọi tab, kể cả ảnh chân dung) đầy đủ, hợp lệ.
- **C3:** Các trường mở rộng (Số Visa, Ngày hết hạn Visa, Số Hộ chiếu, Ngày hết hạn Hộ chiếu, Số GPLĐ, Ngày hết hạn GPLĐ, PDF GPLĐ) đầy đủ, hợp lệ.

Hành động:

- **A1:** Hiển thị cảnh báo, đánh dấu các tab thiếu/sai, không cho lưu (E1).
- **A2:** Lưu hồ sơ, sinh Mã cán bộ, gán "Chưa hợp đồng" và "Đang chờ xét", ghi lịch sử tạo, thông báo thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1: Chọn "Người nước ngoài" | – | F | T | T |
| C2: Trường bắt buộc chung hợp lệ | F | T | T | T |
| C3: Trường mở rộng hợp lệ | – | – | F | T |
| A1: Cảnh báo, không cho lưu (E1) | X | | X | |
| A2: Lưu thành công | | X | | X |
| Ca kiểm thử tương ứng | TC_UC1.31_03, TC_UC1.31_20 | TC_UC1.31_01, TC_UC1.31_19 | TC_UC1.31_16, TC_UC1.31_17 | TC_UC1.31_15 |

*Kiểm tra đầy đủ* (mỗi `–` tính ×2): R1 = 2² = 4, R2 = 2¹ = 2, R3 = 1, R4 = 1. Tổng = 4 + 2 + 1 + 1 = 8 = 2³. *Nhất quán:* R1 chỉ khớp C2 = F; R2, R3, R4 đều có C2 = T và khác nhau ở C1/C3, nên không có tổ hợp nào khớp hai cột.

**e) Kiểm thử tải file và nhập từ Excel (luồng A1)**

| Điều kiện kiểm tra ở bước 4 của A1 | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Định dạng file | X1: .xlsx theo file mẫu | X2: File khác (.csv, .docx, .pdf); X3: File .xlsx hỏng hoặc đổi đuôi |
| Cấu trúc cột | X4: Đúng tên, đủ cột như file mẫu | X5: Thiếu cột; X6: Sai tên cột |
| Trường bắt buộc từng dòng | X7: Đủ | X8: Thiếu ở ít nhất một dòng |
| Logic dữ liệu từng dòng | X9: Hợp lệ (theo các lớp của mục a) | X10: Sai (CCCD 11 số, ngày không tồn tại, trùng CCCD giữa hai dòng) |
| Số dòng dữ liệu | X11: Từ 1 dòng trở lên | X12: Chỉ có dòng tiêu đề |

Yếu = max(3, 3, 2, 2, 2) = 3 ca: (X1, X4, X7, X9, X11) → TC_UC1.31_26; (X2, X5, X8, X10, X12) → TC_UC1.31_27; (X3, X6, X7, X9, X11) → TC_UC1.31_27. Mạnh = 3 × 3 × 2 × 2 × 2 = 72 ca, trong đó chỉ 1 ca nhập thành công. Do lớp định dạng file bị kiểm tra trước che các lớp còn lại, nhóm bổ sung ca riêng cho X5/X6 (TC_UC1.31_28), X8/X10 (TC_UC1.31_29, 30) và X12 (TC_UC1.31_31).

**f) Chuyển trạng thái**

Tạo hồ sơ là chuyển **T1** (S0 chưa có hồ sơ → S1 "Đang chờ xét") trong sơ đồ vòng đời nhân sự ở UC 1.33 mục (a); trạng thái hợp đồng của nhân sự khởi tạo là "Chưa hợp đồng". Ca phủ T1: TC_UC1.31_01 (luồng chính) và TC_UC1.31_26 (luồng A1).

**g) Giả định**

- Tuổi hợp lệ 18 – 65; ngày hết hạn Visa/Hộ chiếu/GPLĐ phải sau ngày hiện tại; SĐT 10 chữ số bắt đầu bằng 0; CCCD là duy nhất. Đặc tả chỉ yêu cầu "tính đầy đủ, hợp lệ và tính logic".
- Ảnh chân dung nhận .jpg/.jpeg/.png, tối đa 5 MB; file PDF tối đa 10 MB.
- Nhập từ Excel theo kiểu "tất cả hoặc không": có một dòng lỗi thì không lưu dòng nào (theo E1: "không cho phép tiếp tục lưu hồ sơ").
- File Excel chỉ chứa các trường dạng văn bản; ảnh chân dung và file PDF được bổ sung sau qua UC 1.32.
- Khi bỏ chọn "Người nước ngoài", dữ liệu đã nhập ở các trường mở rộng không được lưu.
- Đặc tả chỉ nêu "thông báo thành công" và "hiển thị cảnh báo", không quy định nội dung thông báo; các ca dưới đây không trích nội dung cụ thể.

**h) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.31_01** | Thêm mới hồ sơ với đầy đủ thông tin hợp lệ | EP (V1 → V5, V7, V8, V10 → V13), BVA (nom), Bảng quyết định (R2), Chuyển trạng thái (T1) | Đăng nhập vai trò Phòng TCCB. Chưa có hồ sơ CCCD `001085012399`. | 1. Tại màn hình danh sách, nhấn "Thêm mới".<br>2. Nhập dữ liệu hợp lệ chuẩn ở tất cả các tab, nhập thêm Mã số thuế, Số BHXH, Số BHYT.<br>3. Nhấn "Lưu".<br>4. Mở lại hồ sơ vừa tạo. | Dữ liệu hợp lệ chuẩn<br>MST: `8012345678`<br>BHXH: `0112233445`<br>BHYT: `DN4010112233445` | Hệ thống hiển thị form chia theo tab; sau khi lưu: thông báo thành công; sinh Mã cán bộ `CB2026015` theo mẫu mã đang áp dụng; Trạng thái hợp đồng "Chưa hợp đồng"; Trạng thái làm việc "Đang chờ xét"; lịch sử ghi nhận việc tạo hồ sơ. Hồ sơ mới xuất hiện trong danh sách. | Positive |
| **TC_UC1.31_02** | Bỏ trống các trường không bắt buộc | EP (V6) | Như TC_UC1.31_01. | 1. Nhấn "Thêm mới".<br>2. Nhập dữ liệu hợp lệ chuẩn, để trống MST, BHXH, BHYT.<br>3. Nhấn "Lưu". | MST, BHXH, BHYT: *(trống)* | Lưu thành công như TC_UC1.31_01; không có cảnh báo cho 3 trường không bắt buộc. | Positive |
| **TC_UC1.31_03** | Họ tên để trống hoặc chỉ có khoảng trắng | EP (N1, N2), Bảng quyết định (R1) | Như TC_UC1.31_01. | 1. Nhập dữ liệu hợp lệ chuẩn, thay Họ tên.<br>2. Nhấn "Lưu".<br>3. Lặp lại với giá trị thứ hai. | Lần 1: *(trống)*<br>Lần 2: `"    "` | Cả hai lần: hiển thị cảnh báo, đánh dấu tab "Thông tin chung" và trường Họ tên, không lưu hồ sơ (E1), quay lại bước nhập. *(Lần 2: giả định khoảng trắng được coi là rỗng.)* | Negative |
| **TC_UC1.31_04** | Nhiều trường của tab "Thông tin chung" cùng sai | EP yếu (dòng 2 → 5) | Như TC_UC1.31_01; đã có hồ sơ CCCD `001090012345` (CB2025101). | 1. Nhập các tab khác hợp lệ.<br>2. Nhập tab "Thông tin chung" theo từng bộ dữ liệu.<br>3. Nhấn "Lưu". | Bộ 1: Họ tên, Ngày sinh, CCCD, SĐT, Email đều trống<br>Bộ 2: Họ tên `"  "`, Ngày sinh `26/09/2008`, CCCD `00108501239`, SĐT `098765000`, Email `long.lh@`<br>Bộ 3: Ngày sinh `25/09/1960`, CCCD `00108501239A`, SĐT `09876abcde`<br>Bộ 4: Họ tên trống, CCCD `001090012345`, Email trống | Mỗi bộ: không lưu; tab "Thông tin chung" được đánh dấu; mọi trường sai trong bộ đều được đánh dấu cùng lúc (không chỉ trường đầu tiên) (E1). | Negative |
| **TC_UC1.31_05** | Ngày sinh tại biên trên (tròn 18 tuổi và 18 tuổi 1 ngày) | BVA (max, max-) | Như TC_UC1.31_01. | 1. Nhập dữ liệu hợp lệ chuẩn, thay Ngày sinh và CCCD.<br>2. Nhấn "Lưu".<br>3. Lặp lại với giá trị thứ hai. | Lần 1: Ngày sinh `25/09/2008`, CCCD `001208012301`<br>Lần 2: Ngày sinh `24/09/2008`, CCCD `001208012302` | *(Giả định tuổi tối thiểu 18.)* Cả hai lần lưu thành công. | Positive |
| **TC_UC1.31_06** | Ngày sinh chưa đủ 18 tuổi 1 ngày | BVA (max+), EP (N4) | Như TC_UC1.31_01. | 1. Nhập dữ liệu hợp lệ chuẩn, thay Ngày sinh.<br>2. Nhấn "Lưu". | Ngày sinh: `26/09/2008` | *(Giả định tuổi tối thiểu 18.)* Cảnh báo tại trường Ngày sinh, đánh dấu tab "Thông tin chung", không lưu (E1). | Negative |
| **TC_UC1.31_07** | Ngày sinh tại biên dưới (65 tuổi) | BVA (min, min+) | Như TC_UC1.31_01. | 1. Nhập dữ liệu hợp lệ chuẩn, thay Ngày sinh và CCCD.<br>2. Nhấn "Lưu".<br>3. Lặp lại với giá trị thứ hai. | Lần 1: `26/09/1960`, CCCD `001060012301`<br>Lần 2: `27/09/1960`, CCCD `001060012302` | *(Giả định tuổi tối đa 65.)* Cả hai lần lưu thành công. | Positive |
| **TC_UC1.31_08** | Ngày sinh vượt 65 tuổi | BVA (min-), EP (N5) | Như TC_UC1.31_01. | 1. Nhập dữ liệu hợp lệ chuẩn, thay Ngày sinh.<br>2. Nhấn "Lưu". | Ngày sinh: `25/09/1960` | *(Giả định tuổi tối đa 65.)* Cảnh báo tại trường Ngày sinh, không lưu (E1). | Negative |
| **TC_UC1.31_09** | CCCD sai độ dài | BVA (min-, max+), EP (N7) | Như TC_UC1.31_01. | 1. Nhập dữ liệu hợp lệ chuẩn, thay CCCD.<br>2. Nhấn "Lưu".<br>3. Lặp lại với giá trị thứ hai. | Lần 1: `00108501239` (11 số)<br>Lần 2: `0010850123990` (13 số) | Cả hai lần: cảnh báo định dạng CCCD, đánh dấu tab "Thông tin chung", không lưu (E1). | Negative |
| **TC_UC1.31_10** | Ngày sinh là giá trị đặc biệt | Giá trị đặc biệt, EP (N3) | Như TC_UC1.31_01. | 1. Nhập dữ liệu hợp lệ chuẩn, thay Ngày sinh (mỗi lần một CCCD mới).<br>2. Nhấn "Lưu". | Lần 1: `29/02/1988`<br>Lần 2: `29/02/1990`<br>Lần 3: `31/04/1990`<br>Lần 4: *(trống)*<br>Lần 5: `1990-15-40` | Lần 1 lưu thành công. Lần 2 → 5: cảnh báo trường Ngày sinh không hợp lệ, không lưu (E1). | Negative |
| **TC_UC1.31_11** | CCCD để trống, có ký tự không phải số, hoặc trùng | EP (N6, N8, N9) | Như TC_UC1.31_01; đã có hồ sơ CB2025101 với CCCD `001090012345`. | 1. Nhập dữ liệu hợp lệ chuẩn, thay CCCD.<br>2. Nhấn "Lưu". | Lần 1: *(trống)*<br>Lần 2: `00108501239A`<br>Lần 3: `001 085 012 3`<br>Lần 4: `001090012345` | Lần 1 → 3: cảnh báo trường CCCD, không lưu (E1). Lần 4: *(giả định CCCD duy nhất)* cảnh báo CCCD đã tồn tại, không tạo hồ sơ trùng. | Negative |
| **TC_UC1.31_12** | SĐT sai | BVA (min-, max+), EP (N10, N11, N12) | Như TC_UC1.31_01. | 1. Nhập dữ liệu hợp lệ chuẩn, thay SĐT.<br>2. Nhấn "Lưu". | Lần 1: `098765000` (9 số)<br>Lần 2: `09876500011` (11 số)<br>Lần 3: `09876abcde`<br>Lần 4: *(trống)* | Mỗi lần: cảnh báo trường SĐT liên hệ, không lưu (E1). | Negative |
| **TC_UC1.31_13** | Email sai định dạng hoặc để trống | EP (N13, N14) | Như TC_UC1.31_01. | 1. Nhập dữ liệu hợp lệ chuẩn, thay Email.<br>2. Nhấn "Lưu". | Lần 1: `long.lh.tlu.edu.vn`<br>Lần 2: `long.lh@`<br>Lần 3: `@tlu.edu.vn`<br>Lần 4: `long lh@tlu.edu.vn`<br>Lần 5: *(trống)* | Mỗi lần: cảnh báo trường Email, không lưu (E1). | Negative |
| **TC_UC1.31_14** | Thiếu dữ liệu ở nhiều tab khác nhau | EP (N17), Ca sử dụng – luồng E1 | Như TC_UC1.31_01. | 1. Nhập dữ liệu hợp lệ chuẩn nhưng xóa Số tài khoản (tab Ngân hàng) và không thêm bằng cấp nào (tab Bằng cấp).<br>2. Nhấn "Lưu". | Số TK: *(trống)*<br>Bằng cấp: *(không có dòng nào)* | Hiển thị cảnh báo; đánh dấu đồng thời tab "Thông tin ngân hàng" và tab "Thông tin các bằng cấp"; các tab đầy đủ không bị đánh dấu; không lưu (E1). Dữ liệu đã nhập ở các tab khác được giữ nguyên để sửa tiếp. | Negative |
| **TC_UC1.31_15** | Thêm mới nhân sự người nước ngoài hợp lệ | Bảng quyết định (R4), EP (V9), BVA (min, nom) | Như TC_UC1.31_01. | 1. Nhấn "Thêm mới", nhập dữ liệu hợp lệ chuẩn (Họ tên `Anna Müller`, CCCD `276090012301`).<br>2. Chọn "Người nước ngoài".<br>3. Nhập đủ các trường mở rộng, tải PDF GPLĐ.<br>4. Nhấn "Lưu". | Visa: `VN2026777`, hết hạn `26/09/2026`<br>Hộ chiếu: `C7654321`, hết hạn `30/06/2028`<br>GPLĐ: `LD-2026-101`, hết hạn `30/06/2028`<br>File: `gpld_anna.pdf` (2 MB) | Sau bước 2, hệ thống hiển thị thêm 7 trường bắt buộc: Số Visa, Ngày hết hạn Visa, Số Hộ chiếu, Ngày hết hạn Hộ chiếu, Số giấy phép lao động, Ngày hết hạn giấy phép lao động, Upload PDF giấy phép lao động. Lưu thành công, hồ sơ "Đang chờ xét", "Chưa hợp đồng", lưu đủ thông tin mở rộng và file. | Positive |
| **TC_UC1.31_16** | Chọn "Người nước ngoài" nhưng thiếu trường mở rộng | Bảng quyết định (R3), EP (N15) | Như TC_UC1.31_15. | 1. Chọn "Người nước ngoài".<br>2. Để trống Số Visa, không tải PDF GPLĐ; các trường khác hợp lệ.<br>3. Nhấn "Lưu". | Số Visa: *(trống)*<br>PDF GPLĐ: *(không tải)* | Hiển thị cảnh báo, đánh dấu tab chứa thông tin người nước ngoài và 2 trường thiếu, không lưu (E1). | Negative |
| **TC_UC1.31_17** | Ngày hết hạn Visa, Hộ chiếu, GPLĐ bằng ngày hiện tại hoặc đã qua | BVA (min-), EP (N16), Bảng quyết định (R3) | Như TC_UC1.31_15. | 1. Nhập như TC_UC1.31_15, thay lần lượt một ngày hết hạn (hai ngày còn lại giữ hợp lệ).<br>2. Nhấn "Lưu". | Lần 1: Hết hạn Visa `25/09/2026`<br>Lần 2: Hết hạn Hộ chiếu `25/09/2026`<br>Lần 3: Hết hạn GPLĐ `24/09/2026` | *(Giả định ngày hết hạn phải sau ngày hiện tại.)* Mỗi lần: cảnh báo trường thời gian không hợp lệ, không lưu (E1). | Negative |
| **TC_UC1.31_18** | Ngày hết hạn là min+ và giá trị đặc biệt | BVA (min+), Giá trị đặc biệt | Như TC_UC1.31_15. | 1. Nhập như TC_UC1.31_15 với các ngày hết hạn dưới đây (mỗi lần một CCCD mới).<br>2. Nhấn "Lưu". | Lần 1: Hết hạn Visa `27/09/2026`<br>Lần 2: Hết hạn Visa `29/02/2028`<br>Lần 3: Hết hạn Hộ chiếu `29/02/2027` | Lần 1, 2 lưu thành công. Lần 3: cảnh báo ngày không tồn tại, không lưu (E1). | Negative |
| **TC_UC1.31_19** | Chọn rồi bỏ chọn "Người nước ngoài" | Bảng quyết định (R2, C3 = –), Đoán lỗi | Như TC_UC1.31_01. | 1. Chọn "Người nước ngoài", nhập Số Visa `VN2026999`.<br>2. Bỏ chọn "Người nước ngoài".<br>3. Nhập đủ dữ liệu hợp lệ chuẩn, nhấn "Lưu".<br>4. Mở lại hồ sơ. | Số Visa đã nhập: `VN2026999` | Sau bước 2, các trường mở rộng bị ẩn. Lưu thành công, không bị yêu cầu các trường mở rộng; *(giả định)* hồ sơ không lưu Số Visa `VN2026999`. | Positive |
| **TC_UC1.31_20** | Các trường thời gian mâu thuẫn nhau | EP (N18), Bảng quyết định (R1) | Như TC_UC1.31_01. | 1. Nhập dữ liệu hợp lệ chuẩn, thay các trường thời gian (mỗi lần sai một trường).<br>2. Nhấn "Lưu". | Lần 1: Công tác từ `01/09/2026` đến `01/07/2008`<br>Lần 2: Chứng chỉ cấp `10/01/2027`, hết hạn `10/01/2025`<br>Lần 3: Ngày vào Đoàn `26/03/1980` (trước Ngày sinh `15/05/1985`)<br>Lần 4: Năm tốt nghiệp `2027` | Mỗi lần: cảnh báo trường thời gian không hợp lệ, đánh dấu đúng tab chứa trường sai (Quá trình công tác / Chứng chỉ / Đảng-Đoàn / Bằng cấp), không lưu (E1). | Negative |
| **TC_UC1.31_21** | Không tải ảnh chân dung | EP (N19) | Như TC_UC1.31_01. | 1. Nhập dữ liệu hợp lệ chuẩn nhưng không tải ảnh.<br>2. Nhấn "Lưu". | Ảnh: *(không có)* | Cảnh báo thiếu ảnh chân dung (bắt buộc), không lưu (E1). | Negative |
| **TC_UC1.31_22** | Ảnh chân dung sai định dạng hoặc giả mạo đuôi | EP (N20), Đoán lỗi | Như TC_UC1.31_01. | 1. Tại mục tải ảnh chân dung, chọn file.<br>2. Quan sát phản hồi. | Lần 1: `chan_dung.pdf`<br>Lần 2: `chan_dung.gif`<br>Lần 3: `virus.exe` đổi tên thành `anh.png` | *(Giả định định dạng .jpg/.jpeg/.png.)* Mỗi lần: từ chối file, báo định dạng không hợp lệ; lần 3 bị phát hiện do nội dung không phải ảnh. Không lưu file lên máy chủ. | Negative / Security |
| **TC_UC1.31_23** | File bằng cấp / chứng chỉ / GPLĐ không phải PDF hoặc quá lớn | EP (N22, N23) | Như TC_UC1.31_01. | 1. Tại tab Bằng cấp, đính kèm file.<br>2. Nhấn "Lưu". | Lần 1: `bang_ths.docx`<br>Lần 2: `bang_ths.jpg`<br>Lần 3: `bang_scan.pdf` (10,01 MB) | Lần 1, 2: từ chối vì đặc tả yêu cầu "Bản pdf". Lần 3: *(giả định tối đa 10 MB)* từ chối vì quá dung lượng. Không lưu hồ sơ (E1). | Negative |
| **TC_UC1.31_24** | Dung lượng ảnh chân dung tại biên | BVA (min-, min, max-, max, max+), EP (N21) | Như TC_UC1.31_01. | 1. Lần lượt tải các file ảnh .jpg có dung lượng dưới đây.<br>2. Nhấn "Lưu" khi file được chấp nhận. | Lần 1: 0 byte<br>Lần 2: 1 KB<br>Lần 3: 4,99 MB<br>Lần 4: 5,00 MB<br>Lần 5: 5,01 MB | *(Giả định tối đa 5 MB.)* Lần 2, 3, 4: chấp nhận, lưu thành công. Lần 1, 5: từ chối file, báo lỗi, không lưu (E1). | Negative |
| **TC_UC1.31_25** | Mã cán bộ theo mẫu mã đang áp dụng tại thời điểm tạo | Ca sử dụng – luồng chính (bước 6) | Như TC_UC1.31_01. | 1. Tạo hồ sơ A với dữ liệu hợp lệ chuẩn.<br>2. Đổi cấu hình mẫu mã sang `NV` + năm + số thứ tự 4 chữ số.<br>3. Tạo hồ sơ B (CCCD `001085012398`).<br>4. Xem Mã cán bộ của A và B. | Mẫu 1: `CB` + năm + 3 số<br>Mẫu 2: `NV` + năm + 4 số | Hồ sơ A có mã theo mẫu 1 (`CB2026015`); hồ sơ B có mã theo mẫu 2 (dạng `NV2026xxxx`); mã của A không bị đổi sau khi đổi cấu hình; hai mã không trùng. | Positive |
| **TC_UC1.31_26** | Nhập từ Excel theo file mẫu, 3 dòng hợp lệ | Ca sử dụng – luồng A1, EP (X1, X4, X7, X9, X11), Chuyển trạng thái (T1) | Như TC_UC1.31_01. | 1. Tại màn hình danh sách, chọn "Thêm mới từ Excel".<br>2. Tải file mẫu, điền 3 dòng hợp lệ.<br>3. Tải lên file.<br>4. Nhấn "Lưu". | File: `ds_3_nhansu.xlsx` (3 dòng, CCCD `001086012301`, `001086012302`, `001086012303`) | Màn hình tải lên có liên kết tải file mẫu. Hệ thống tạo 3 hồ sơ, mỗi hồ sơ có Mã cán bộ riêng theo mẫu mã (CB2026015 → CB2026017), "Chưa hợp đồng", "Đang chờ xét", lịch sử tạo hồ sơ, thông báo thành công. | Positive |
| **TC_UC1.31_27** | Tải lên file không đúng định dạng | EP (X2, X3), Ca sử dụng – luồng E1 | Đang ở màn hình "Thêm mới từ Excel". | 1. Tải lên file.<br>2. Quan sát phản hồi. | Lần 1: `ds_nhansu.csv`<br>Lần 2: `ds_nhansu.docx`<br>Lần 3: `hong.xlsx` (file văn bản đổi đuôi) | Mỗi lần: cảnh báo định dạng file không hợp lệ, không tạo hồ sơ nào, quay lại bước tải lên (bước 3 của A1). | Negative |
| **TC_UC1.31_28** | File Excel sai cấu trúc cột | EP (X5, X6), Ca sử dụng – luồng E1 | Đang ở màn hình "Thêm mới từ Excel". | 1. Tải lên file.<br>2. Quan sát phản hồi. | Lần 1: `thieu_cot_cccd.xlsx` (xóa cột CCCD)<br>Lần 2: `sai_ten_cot.xlsx` (đổi "Ngày sinh" thành "NS") | Mỗi lần: thông báo cột dữ liệu không hợp lệ (nêu tên cột thiếu/sai), không tạo hồ sơ nào, quay lại bước 3 của A1. | Negative |
| **TC_UC1.31_29** | File Excel có dòng thiếu trường bắt buộc | EP (X8), Ca sử dụng – luồng E1 | Đang ở màn hình "Thêm mới từ Excel". | 1. Tải lên file có 5 dòng, dòng 3 bỏ trống Email, dòng 5 bỏ trống Ngày sinh.<br>2. Quan sát phản hồi. | File: `ds_5_thieu.xlsx` | Thông báo các dòng không hợp lệ: dòng 3 (Email), dòng 5 (Ngày sinh). *(Giả định "tất cả hoặc không")* không tạo hồ sơ nào, kể cả 3 dòng đúng. | Negative |
| **TC_UC1.31_30** | File Excel có dữ liệu sai logic, CCCD mất số 0 đầu hoặc trùng giữa hai dòng | EP (X10), Đoán lỗi | Đang ở màn hình "Thêm mới từ Excel"; đã có CB2025101 (CCCD `001090012345`). | 1. Tải lên file.<br>2. Quan sát phản hồi. | Dòng 2: CCCD `1086012304` (ô kiểu số làm mất `00`)<br>Dòng 3: Ngày sinh `31/02/1990`<br>Dòng 4 và 5: cùng CCCD `001086012305`<br>Dòng 6: CCCD `001090012345` | Thông báo đúng các dòng lỗi 2, 3, 4/5, 6 và lý do; không tạo hồ sơ nào. | Negative |
| **TC_UC1.31_31** | File Excel chỉ có dòng tiêu đề | EP (X12), Đoán lỗi | Đang ở màn hình "Thêm mới từ Excel". | 1. Tải lên file mẫu chưa điền dữ liệu.<br>2. Quan sát phản hồi. | File: `mau_trong.xlsx` | *(Giả định)* Thông báo file không có dữ liệu; không tạo hồ sơ; không báo thành công "0 hồ sơ". | Negative |
| **TC_UC1.31_32** | Hủy khi đang nhập biểu mẫu | Ca sử dụng – luồng E2 | Đang ở form "Thêm mới", đã nhập Họ tên `Lê Hoàng Long`, CCCD `001085012399`. | 1. Nhấn "Hủy". | — | Quay lại màn hình danh sách nhân sự; không có hồ sơ "Lê Hoàng Long"; tạo lại với CCCD `001085012399` vẫn được chấp nhận. | Negative |
| **TC_UC1.31_33** | Hủy ở màn hình nhập từ Excel | Ca sử dụng – luồng E2 | Đang ở màn hình "Thêm mới từ Excel", đã chọn file `ds_3_nhansu.xlsx`. | 1. Nhấn "Hủy". | — | Quay lại màn hình danh sách nhân sự; không có hồ sơ nào được tạo từ file. | Negative |
| **TC_UC1.31_34** | Phòng TCKT không được thêm hồ sơ | EP (N24) | Đăng nhập vai trò Phòng TCKT. | 1. Mở danh sách hồ sơ.<br>2. Tìm nút "Thêm mới", "Thêm mới từ Excel".<br>3. Gửi trực tiếp yêu cầu tạo hồ sơ tới URL/API thêm mới. | Tài khoản: vai trò `Phòng TCKT` | Không hiển thị "Thêm mới" và "Thêm mới từ Excel" (tác nhân chính chỉ có Phòng TCCB); yêu cầu gửi trực tiếp bị từ chối, không tạo hồ sơ. | Negative / Security |
| **TC_UC1.31_35** | Nhấn "Lưu" hai lần liên tiếp | Đoán lỗi | Như TC_UC1.31_01. | 1. Nhập dữ liệu hợp lệ chuẩn.<br>2. Nhấn "Lưu" hai lần thật nhanh. | Dữ liệu hợp lệ chuẩn | Chỉ tạo 1 hồ sơ, 1 Mã cán bộ; không có hồ sơ trùng CCCD. | Negative |
| **TC_UC1.31_36** | Nhập mã script vào Họ tên | Đoán lỗi (an toàn đầu vào) | Như TC_UC1.31_01. | 1. Nhập dữ liệu hợp lệ chuẩn, thay Họ tên.<br>2. Lưu, sau đó xem hồ sơ trong danh sách và chi tiết. | Họ tên: `<script>alert('XSS')</script>` | Nếu được lưu, chuỗi hiển thị nguyên văn như văn bản, không thực thi script ở danh sách và màn hình chi tiết. | Negative / Security |

**i) Ghi chú điểm đặc tả chưa thống nhất**

- Đặc tả không quy định giới hạn tuổi, định dạng SĐT, tính duy nhất của CCCD, định dạng/dung lượng ảnh chân dung và dung lượng file PDF; các ca liên quan dựa trên giả định ở mục (g).
- Người nước ngoài vẫn bắt buộc nhập CCCD dù thường không có CCCD Việt Nam; cần làm rõ có thay CCCD bằng Số Hộ chiếu không.
- Ảnh chân dung và các bản PDF là bắt buộc nhưng luồng A1 (Excel) không nêu cách cung cấp các file này.
- "Thông tin các chứng chỉ" bắt buộc gồm cả Ngày hết hạn, trong khi nhiều chứng chỉ không có thời hạn.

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
*Kỹ thuật áp dụng: Bảng quyết định (Decision Table), Phân vùng tương đương (EP), Phân tích giá trị biên (BVA, dùng lại từ UC 1.31), Sơ đồ chuyển trạng thái (ràng buộc trạng thái "Đã thôi việc"), Kiểm thử dựa trên kinh nghiệm*

*Dữ liệu: bộ dữ liệu chuẩn bị ở UC 1.29; D = 25/09/2026. Các quy tắc kiểm tra trường (lớp tương đương, giá trị biên, giả định) giống UC 1.31 mục (a), (c), (g) vì biểu mẫu sửa dùng chung các trường với biểu mẫu thêm mới; phần này chỉ chọn lại một số giá trị đại diện để xác nhận việc kiểm tra cũng được áp dụng khi sửa.*

**a) Bảng quyết định**

Điều kiện:

- **C1:** Trạng thái làm việc của nhân sự khác "Đã thôi việc".
- **C2:** Phòng TCCB nhấn "Lưu" (không chọn "Hủy").
- **C3:** Dữ liệu sau khi sửa đầy đủ, hợp lệ, đúng logic.

Hành động:

- **A1:** Thông báo "Không thể chỉnh sửa hồ sơ nhân sự đã thôi việc." và vô hiệu hóa nút "Sửa" (E3).
- **A2:** Quay lại màn hình danh sách nhân sự, hồ sơ không đổi (E2).
- **A3:** Hiển thị cảnh báo, đánh dấu các tab thiếu/sai, không cho lưu, quay lại bước 3 (E1).
- **A4:** Lưu, thông báo cập nhật thành công, ghi lịch sử thay đổi.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1: Không ở trạng thái "Đã thôi việc" | F | T | T | T |
| C2: Nhấn "Lưu" | – | F | T | T |
| C3: Dữ liệu hợp lệ | – | – | F | T |
| A1: Chặn sửa hồ sơ đã thôi việc (E3) | X | | | |
| A2: Quay lại danh sách (E2) | | X | | |
| A3: Cảnh báo, đánh dấu tab lỗi (E1) | | | X | |
| A4: Lưu thành công, ghi lịch sử | | | | X |
| Ca kiểm thử tương ứng | TC_UC1.32_14, TC_UC1.32_15 | TC_UC1.32_13 | TC_UC1.32_04 → TC_UC1.32_06, TC_UC1.32_08, TC_UC1.32_09 | TC_UC1.32_01, TC_UC1.32_02, TC_UC1.32_07, TC_UC1.32_10 |

*Kiểm tra đầy đủ* (mỗi `–` tính ×2): R1 = 2² = 4, R2 = 2¹ = 2, R3 = 1, R4 = 1. Tổng = 4 + 2 + 1 + 1 = 8 = 2³. *Nhất quán:* R1 là cột duy nhất có C1 = F; R2 là cột duy nhất có C1 = T, C2 = F; R3, R4 khác nhau ở C3, nên không có hai cột cùng khớp một tổ hợp.

Các ca TC_UC1.32_03 (Mã cán bộ chỉ đọc), TC_UC1.32_11, 12 (luồng A1, A2), TC_UC1.32_16 (phân quyền), TC_UC1.32_17, 18 (đoán lỗi) nằm ngoài bảng quyết định.

**b) Phân vùng tương đương**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Trạng thái làm việc của hồ sơ được sửa | S1: "Đang chờ xét"; S2: "Đang công tác" | S3: "Đã thôi việc" |
| Mã cán bộ | M1: Giữ nguyên (không sửa được) | M2: Cố gắng thay đổi |
| CCCD sau khi sửa | V1: Giữ nguyên CCCD của chính hồ sơ; V2: CCCD mới 12 số chưa có | N1: Khác 12 số; N2: Trùng CCCD của hồ sơ khác *(giả định CCCD duy nhất)* |
| Các trường bắt buộc khác | V3: Đầy đủ, hợp lệ | N3: Bị xóa trống / sai định dạng / sai logic thời gian |
| Người nước ngoài | V4: Không đổi; V5: Chọn mới và nhập đủ trường mở rộng | N4: Chọn mới nhưng thiếu trường mở rộng |
| Vai trò | V6: Phòng TCCB | N5: Phòng TCKT, vai trò khác |

Số lớp của 4 biến dữ liệu: Trạng thái 3 (S1, S2, S3); CCCD 4 (V1, V2, N1, N2); Trường bắt buộc khác 2 (V3, N3); Người nước ngoài 3 (V4, V5, N4).

→ **Yếu** = max(3, 4, 2, 3) = **4 ca**; **Mạnh** = 3 × 4 × 2 × 3 = **72 ca**.

*Lớp tương đương yếu:*

| TT | Trạng thái | CCCD | Trường khác | Người nước ngoài | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | S1 | V1 | V3 | V4 | Lưu thành công | TC_UC1.32_02 |
| 2 | S2 | V2 | N3 | V5 | E1 — trường khác sai | TC_UC1.32_04 |
| 3 | S3 | N1 | V3 | N4 | E3 — chặn ngay ở bước 1 | TC_UC1.32_14 |
| 4 | S1 | N2 | N3 | V4 | E1 | TC_UC1.32_08 |

*Lớp tương đương mạnh* (72 ca): 24 ca có S3 đều cho E3 (không mở được form). Trong 48 ca còn lại, chỉ các ca có CCCD ∈ {V1, V2}, Trường khác = V3 và Người nước ngoài ∈ {V4, V5} lưu thành công: 2 (S1, S2) × 2 × 1 × 2 = 8 ca; 40 ca còn lại cho E1. *Nhận xét:* ở bảng yếu, V2, V5, N1, N4 bị che (dòng 2 sai ở trường khác, dòng 3 chặn bởi S3), nên được phủ riêng bởi TC_UC1.32_06, TC_UC1.32_07, TC_UC1.32_09.

**c) Giá trị biên (chọn lại từ UC 1.31)**

| Trường | Giá trị | Loại | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- | :--- |
| Ngày sinh | `25/09/2008` | max (tròn 18 tuổi) | Chấp nhận | TC_UC1.32_05 |
| Ngày sinh | `26/09/2008` | max+ | Từ chối (E1) | TC_UC1.32_05 |
| CCCD | `00119202345` (11 số) | min- | Từ chối (E1) | TC_UC1.32_06 |
| CCCD | `0011920234567` (13 số) | max+ | Từ chối (E1) | TC_UC1.32_06 |

**d) Chuyển trạng thái**

Sửa hồ sơ là sự kiện **SK8** trong sơ đồ vòng đời nhân sự ở UC 1.33 mục (a): chuyển T10 (S1 → S1) và T11 (S2 → S2) không đổi trạng thái; ô S3 × SK8 là chuyển không hợp lệ (E3). Ca phủ: T10 — TC_UC1.32_02; T11 — TC_UC1.32_01; S3 × SK8 — TC_UC1.32_14, TC_UC1.32_15, TC_UC1.32_17.

**e) Giả định**

- Đặc tả chỉ ghi "thông báo cập nhật thành công", không nêu nội dung; các ca không trích thông báo cụ thể.
- Khi sửa, hệ thống kiểm tra trùng CCCD với hồ sơ khác nhưng không tính chính hồ sơ đang sửa (TC_UC1.32_07, 08).
- Hệ thống kiểm tra lại trạng thái "Đã thôi việc" khi nhấn "Lưu" (TC_UC1.32_17).

**f) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.32_01** | Sửa thông tin liên hệ của nhân sự đang công tác | Bảng quyết định (R4), EP (S2, V1, V3, V4), Chuyển trạng thái (T11) | Đăng nhập vai trò Phòng TCCB. Hồ sơ CB2025102 Trần Thị Bình "Đang công tác". | 1. Tại danh sách, nhấn "Sửa" tại CB2025102.<br>2. Sửa SĐT, Địa chỉ; thêm 1 chứng chỉ.<br>3. Nhấn "Lưu".<br>4. Mở lại hồ sơ và xem lịch sử thay đổi. | SĐT: `0977112233`<br>Địa chỉ: `Số 175 Tây Sơn, Đống Đa, Hà Nội`<br>Chứng chỉ: `TOEIC 850, IIG Việt Nam, 15/08/2026, 15/08/2028, toeic.pdf` | Form hiển thị chia theo tab, có sẵn dữ liệu cũ. Sau khi lưu: thông báo cập nhật thành công; hồ sơ có SĐT, Địa chỉ mới và chứng chỉ mới; trạng thái làm việc vẫn "Đang công tác"; lịch sử thay đổi được ghi lại. | Positive |
| **TC_UC1.32_02** | Sửa hồ sơ nhân sự "Đang chờ xét" | Bảng quyết định (R4), EP yếu (dòng 1), Chuyển trạng thái (T10) | Như TC_UC1.32_01 với hồ sơ CB2025104 Phạm Thị Dung. | 1. Nhấn "Sửa" tại CB2025104.<br>2. Sửa Quê quán, giữ nguyên CCCD.<br>3. Nhấn "Lưu". | Quê quán: `Thái Bình`<br>CCCD: `036195045678` (không đổi) | Lưu thành công, không báo trùng CCCD; trạng thái vẫn "Đang chờ xét"; lịch sử ghi nhận thay đổi Quê quán. | Positive |
| **TC_UC1.32_03** | Mã cán bộ không sửa được | EP (M1, M2) | Đang ở form sửa hồ sơ CB2025102. | 1. Nhấp vào trường Mã cán bộ, thử nhập ký tự.<br>2. Dùng công cụ trình duyệt bỏ thuộc tính chỉ đọc, sửa thành `CB2025999`, nhấn "Lưu". | Mã mới: `CB2025999` | Trường Mã cán bộ không cho nhập (đặc tả: "không thể sửa"). Ở bước 2, mã vẫn là `CB2025102` sau khi lưu *(giả định: máy chủ bỏ qua giá trị mã gửi lên)*. | Negative / Security |
| **TC_UC1.32_04** | Xóa trống trường bắt buộc và nhập Email sai | Bảng quyết định (R3), EP yếu (dòng 2), EP (N3) | Như TC_UC1.32_01. | 1. Nhấn "Sửa" tại CB2025102.<br>2. Xóa Họ tên, sửa Email, sửa CCCD thành số mới; chọn "Người nước ngoài" và nhập đủ trường mở rộng.<br>3. Nhấn "Lưu". | Họ tên: *(trống)*<br>Email: `binh.tt@`<br>CCCD: `001192023499` | Hiển thị cảnh báo, đánh dấu tab "Thông tin chung" và 2 trường Họ tên, Email; không lưu (E1); quay lại bước 3, dữ liệu cũ của hồ sơ không bị thay đổi. | Negative |
| **TC_UC1.32_05** | Sửa Ngày sinh tại biên 18 tuổi | BVA (max, max+) | Như TC_UC1.32_01. | 1. Nhấn "Sửa" tại CB2025102.<br>2. Sửa Ngày sinh, nhấn "Lưu".<br>3. Lặp lại với giá trị thứ hai. | Lần 1: `26/09/2008`<br>Lần 2: `25/09/2008` | *(Giả định tuổi tối thiểu 18, như UC 1.31.)* Lần 1: cảnh báo trường Ngày sinh, không lưu (E1). Lần 2: lưu thành công. | Negative |
| **TC_UC1.32_06** | Sửa CCCD sai độ dài | BVA (min-, max+), EP (N1) | Như TC_UC1.32_01. | 1. Nhấn "Sửa" tại CB2025102.<br>2. Sửa CCCD, nhấn "Lưu". | Lần 1: `00119202345`<br>Lần 2: `0011920234567` | Mỗi lần: cảnh báo trường CCCD, không lưu (E1); CCCD vẫn là `001192023456`. | Negative |
| **TC_UC1.32_07** | Sửa CCCD sang số mới hợp lệ | EP (V2), Bảng quyết định (R4) | Như TC_UC1.32_01; chưa có hồ sơ nào mang CCCD `001192023499`. | 1. Nhấn "Sửa" tại CB2025102.<br>2. Sửa CCCD, nhấn "Lưu". | CCCD: `001192023499` | Lưu thành công; tìm kiếm theo `001192023499` (UC 1.29) trả về CB2025102; lịch sử ghi CCCD cũ và mới. | Positive |
| **TC_UC1.32_08** | Sửa CCCD trùng với hồ sơ khác | EP (N2), EP yếu (dòng 4), Bảng quyết định (R3) | Như TC_UC1.32_01. | 1. Nhấn "Sửa" tại CB2025104.<br>2. Sửa CCCD thành CCCD của CB2025101, xóa trống Địa chỉ.<br>3. Nhấn "Lưu". | CCCD: `001090012345`<br>Địa chỉ: *(trống)* | *(Giả định CCCD duy nhất.)* Cảnh báo CCCD đã tồn tại và thiếu Địa chỉ; không lưu (E1). | Negative |
| **TC_UC1.32_09** | Chọn "Người nước ngoài" cho hồ sơ hiện có nhưng thiếu trường mở rộng | EP (N4, V5), Bảng quyết định (R3, R4) | Như TC_UC1.32_01. | 1. Nhấn "Sửa" tại CB2025106.<br>2. Chọn "Người nước ngoài", chỉ nhập Số Visa.<br>3. Nhấn "Lưu".<br>4. Nhập đủ các trường mở rộng, nhấn "Lưu". | Bước 2: Visa `VN2026555`<br>Bước 4: Hết hạn Visa `30/06/2027`, Hộ chiếu `D1234567` hết hạn `30/06/2030`, GPLĐ `LD-2026-120` hết hạn `30/06/2027`, `gpld.pdf` | Bước 2 hiển thị thêm 7 trường bắt buộc. Bước 3: cảnh báo thiếu các trường mở rộng, không lưu (E1). Bước 4: lưu thành công. | Negative |
| **TC_UC1.32_10** | Thay ảnh chân dung | Bảng quyết định (R3, R4), EP | Như TC_UC1.32_01. | 1. Nhấn "Sửa" tại CB2025102.<br>2. Tải ảnh mới, nhấn "Lưu".<br>3. Lặp lại với file thứ hai. | Lần 1: `anh_moi.png` (1 MB)<br>Lần 2: `anh_moi.exe` | Lần 1: lưu thành công, ảnh mới hiển thị trong chi tiết. Lần 2: *(giả định định dạng như UC 1.31)* từ chối file, không lưu, ảnh cũ giữ nguyên. | Positive |
| **TC_UC1.32_11** | Chuyển sang cập nhật thông tin hợp đồng | Ca sử dụng – luồng A1 | Như TC_UC1.32_01 (CB2025101 có 1 HĐ "Còn hiệu lực"). | 1. Nhấn "Sửa" tại CB2025101.<br>2. Tại phần "Thông tin hợp đồng", chọn một thao tác liên quan đến hợp đồng. | Thao tác: `Chấm dứt trước hạn` | Phần "Thông tin hợp đồng" hiển thị danh sách hợp đồng hiện có. Hệ thống mở chức năng hợp đồng tương ứng (UC 1.25 – 1.28, trong đặc tả ghi là UC 4.25 – 4.28) với đúng nhân sự CB2025101; use case kết thúc. | Positive |
| **TC_UC1.32_12** | Chuyển sang quản lý khen thưởng/kỷ luật | Ca sử dụng – luồng A2 | Như TC_UC1.32_11. | 1. Nhấn "Sửa" tại CB2025101.<br>2. Tại phần "Thông tin đánh giá khen thưởng/kỷ luật", chọn một thao tác. | Thao tác: `Ghi nhận đánh giá` | Hệ thống mở chức năng tương ứng (UC 1.40 – 1.42, trong đặc tả ghi là UC 4.40 – 4.42) với đúng nhân sự CB2025101; use case kết thúc. | Positive |
| **TC_UC1.32_13** | Hủy chỉnh sửa | Bảng quyết định (R2), Ca sử dụng – luồng E2 | Như TC_UC1.32_01. | 1. Nhấn "Sửa" tại CB2025102.<br>2. Sửa SĐT thành `0977112233`.<br>3. Nhấn "Hủy".<br>4. Mở lại hồ sơ. | SĐT: `0977112233` | Quay lại màn hình danh sách nhân sự; SĐT vẫn `0987654321`; không có dòng lịch sử thay đổi mới. | Negative |
| **TC_UC1.32_14** | Sửa hồ sơ nhân sự "Đã thôi việc" | Bảng quyết định (R1), EP (S3), EP yếu (dòng 3), Chuyển trạng thái không hợp lệ (S3 × SK8) | Như TC_UC1.32_01; CB2025105 Hoàng Văn Em "Đã thôi việc". | 1. Tại danh sách, quan sát và nhấn nút "Sửa" tại CB2025105. | Nhân sự: `CB2025105` | Hệ thống hiển thị "Không thể chỉnh sửa hồ sơ nhân sự đã thôi việc." và vô hiệu hóa nút "Sửa" (E3); không mở form; use case kết thúc. | Negative |
| **TC_UC1.32_15** | Truy cập trực tiếp URL sửa hồ sơ đã thôi việc | Bảng quyết định (R1), Đoán lỗi | Như TC_UC1.32_14. | 1. Nhập trực tiếp URL form sửa của CB2025105 trên trình duyệt. | URL: `/ho-so/CB2025105/sua` | Hệ thống vẫn chặn, hiển thị "Không thể chỉnh sửa hồ sơ nhân sự đã thôi việc."; không mở form sửa. | Negative / Security |
| **TC_UC1.32_16** | Phòng TCKT không được sửa hồ sơ | EP (N5) | Đăng nhập vai trò Phòng TCKT. | 1. Mở danh sách hồ sơ, tìm nút "Sửa".<br>2. Truy cập trực tiếp URL `/ho-so/CB2025102/sua`. | Tài khoản: vai trò `Phòng TCKT` | Không có nút "Sửa" (tác nhân chính chỉ có Phòng TCCB); truy cập URL bị từ chối, hồ sơ không đổi. | Negative / Security |
| **TC_UC1.32_17** | Hồ sơ bị chuyển sang "Đã thôi việc" trong khi đang mở form sửa | Đoán lỗi, Chuyển trạng thái (S3 × SK8) | Người dùng A (Phòng TCCB) đang mở form sửa CB2025102 và đã sửa SĐT. | 1. Người dùng B (Phòng TCCB) đánh dấu thôi việc CB2025102 (UC 1.33).<br>2. Người dùng A nhấn "Lưu". | SĐT: `0977112233` | *(Giả định: kiểm tra lại trạng thái khi lưu.)* Thao tác lưu bị chặn, hiển thị "Không thể chỉnh sửa hồ sơ nhân sự đã thôi việc."; SĐT không đổi. | Negative |
| **TC_UC1.32_18** | Hai người cùng sửa một hồ sơ | Đoán lỗi | Người dùng A và B (Phòng TCCB) cùng mở form sửa CB2025106. | 1. A sửa SĐT thành `0945000111`, nhấn "Lưu".<br>2. B (form mở trước khi A lưu) sửa Địa chỉ thành `Hà Đông, Hà Nội`, nhấn "Lưu". | Như các bước | *(Giả định)* Thay đổi của A không bị mất một cách âm thầm: hoặc B được cảnh báo dữ liệu đã thay đổi và phải tải lại, hoặc hồ sơ giữ cả SĐT mới và Địa chỉ mới. Lịch sử ghi 2 lần thay đổi đúng người sửa. | Negative |

**g) Ghi chú điểm đặc tả chưa thống nhất**

- Luồng A1, A2 tham chiếu "UC 4.25 – 4.28" và "UC 4.40 – 4.42 trong bộ UCS tổng hợp", trong khi báo cáo này đánh số tương ứng là UC 1.25 – 1.28 và UC 1.40 – 1.42.
- E3 vừa hiển thị thông báo vừa vô hiệu hóa nút "Sửa": nếu nút đã bị vô hiệu thì người dùng không bấm được để thấy thông báo; cần làm rõ thông báo hiện ở đâu (ví dụ chú thích khi rê chuột).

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
*Kỹ thuật áp dụng: Sơ đồ chuyển trạng thái (vòng đời nhân sự), Bảng quyết định (Decision Table), Phân vùng tương đương (EP), Kiểm thử dựa trên kinh nghiệm*

*Dữ liệu: bộ dữ liệu chuẩn bị ở UC 1.29; D = 25/09/2026. HĐ của CB2025107 Đỗ Minh Hải "Còn hiệu lực" đến 31/12/2027; HĐ của CB2025102 Trần Thị Bình "Chờ gia hạn", hết hạn 15/10/2026; HĐ của CB2025108 Bùi Quốc Long đã "Hết hiệu lực" do chấm dứt trước hạn (UC 1.28).*

**a) Sơ đồ chuyển trạng thái làm việc của nhân sự (dùng chung cho UC 1.31 – 1.35, 1.38, 1.39, 1.10)**

Phần này mở rộng sơ đồ ở UC 1.39 mục (a) (chỉ có "Đang chờ xét" và "Đang công tác") bằng cách thêm trạng thái khởi đầu và trạng thái "Đã thôi việc".

Trạng thái: **S0** chưa có hồ sơ · **S1** Đang chờ xét · **S2** Đang công tác · **S3** Đã thôi việc.
Sự kiện: **SK1** Tạo hồ sơ (UC 1.31, gồm cả nhập Excel) · **SK2** Bổ nhiệm nhân sự chưa công tác (UC 1.38) · **SK3** Điều chuyển từ đơn vị khác (UC 1.38 – A1) · **SK4** Bãi nhiệm (UC 1.39) · **SK5** Đơn vị bị giải thể (UC 1.10) · **SK6** Đánh dấu thôi việc (UC 1.33) · **SK7** Thôi việc tự động khi HĐ quá hạn gia hạn (UC 1.34 – A1) · **SK8** Chỉnh sửa hồ sơ (UC 1.32).

| Chuyển | Từ | Sự kiện | Đến | Ca kiểm thử |
| :---: | :---: | :--- | :---: | :--- |
| T1 | S0 | SK1 Tạo hồ sơ | S1 | TC_UC1.31_01, TC_UC1.31_26 |
| T2 | S1 | SK2 Bổ nhiệm | S2 | TC_UC1.38_01 |
| T3 | S2 | SK3 Điều chuyển | S2 (đơn vị mới) | TC_UC1.38_09 |
| T4 | S2 | SK4 Bãi nhiệm | S1 | TC_UC1.39_01 |
| T5 | S2 | SK5 Đơn vị bị giải thể | S1 | TC_UC1.10_01 |
| T6 | S1 | SK6 Đánh dấu thôi việc | S3 | TC_UC1.33_04 |
| T7 | S2 | SK6 Đánh dấu thôi việc | S3 | TC_UC1.33_01, TC_UC1.33_02, TC_UC1.33_03 |
| T8 | S2 | SK7 Thôi việc tự động | S3 | TC_UC1.34_09 |
| T9 | S1 | SK7 Thôi việc tự động | S3 | TC_UC1.34_12 |
| T10 | S1 | SK8 Chỉnh sửa | S1 | TC_UC1.32_02 |
| T11 | S2 | SK8 Chỉnh sửa | S2 | TC_UC1.32_01 |

*Bảng trạng thái* (4 trạng thái × 8 sự kiện = 32 ô; `–` là chuyển không hợp lệ):

| Trạng thái / Sự kiện | SK1 | SK2 | SK3 | SK4 | SK5 | SK6 | SK7 | SK8 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| S0 chưa có hồ sơ | S1 | – | – | – | – | – | – | – |
| S1 Đang chờ xét | – | S2 | – | – | – | S3 | S3 | S1 |
| S2 Đang công tác | – | – | S2 | S1 | S1 | S3 | S3 | S2 |
| S3 Đã thôi việc | – | – | – | – | – | – | – | – |

11 ô hợp lệ (T1 → T11) và 21 ô `–` (7 ô hàng S0 + 4 ô hàng S1 + 2 ô hàng S2 + 8 ô hàng S3 = 21; 11 + 21 = 32). S3 là trạng thái kết thúc: đặc tả không có chức năng đưa nhân sự đã thôi việc trở lại.

Cách xử lý 21 ô `–`:

| Ô `–` | Cách kiểm thử |
| :--- | :--- |
| S0 × SK2 → SK8 (7 ô) | Không kích hoạt được: hồ sơ chưa tồn tại |
| S1, S2, S3 × SK1 (3 ô) | Không áp dụng: "Tạo hồ sơ" luôn sinh hồ sơ mới, không tác động hồ sơ đã có |
| S1 × SK3, S1 × SK5 (2 ô) | Không kích hoạt được: nhân sự chưa thuộc đơn vị nào (xem UC 1.39 mục a) |
| S1 × SK4 | TC_UC1.39_01 (sau khi bãi nhiệm, nhân sự không còn trong danh sách đơn vị) |
| S2 × SK2 | TC_UC1.38_06 (nhân sự đang công tác không có trong danh sách bổ nhiệm) |
| S3 × SK2 | TC_UC1.38_06 (nhân sự đã thôi việc không có trong danh sách bổ nhiệm) |
| S3 × SK3, SK4, SK5 (3 ô) | Không kích hoạt được: nhân sự đã thôi việc bị gỡ khỏi đơn vị |
| S3 × SK6 | TC_UC1.33_05, TC_UC1.33_13 |
| S3 × SK7 | TC_UC1.34_14 |
| S3 × SK8 | TC_UC1.32_14 |

*Mức bao phủ:*

- **Mọi trạng thái:** TC_UC1.31_01 (S0 → S1) → TC_UC1.38_01 (S1 → S2) → TC_UC1.33_01 (S2 → S3): 3 ca đi qua đủ 4/4 trạng thái.
- **Mọi chuyển hợp lệ (0-switch):** các ca ở cột "Ca kiểm thử" phủ 11/11 chuyển.
- **Chuyển không hợp lệ:** 6 ô `–` có thể kích hoạt từ giao diện (S1 × SK4, S2 × SK2, S3 × SK2, S3 × SK6, S3 × SK7, S3 × SK8) đều có ca kiểm thử; 15 ô còn lại không kích hoạt được.

Kết quả mong đợi chung cho chuyển không hợp lệ: hệ thống không cho thực hiện thao tác, nhân sự giữ nguyên trạng thái.

Trạng thái hợp đồng của nhân sự và vòng đời hợp đồng được trình bày ở UC 1.34 mục (a).

**b) Bảng quyết định cho thao tác đánh dấu thôi việc**

Điều kiện (C3 có 3 giá trị nên đây là bảng tổng quát):

- **C1:** Trạng thái làm việc khác "Đã thôi việc" (T/F).
- **C2:** Nhân sự không giữ chức vụ quản lý (T/F).
- **C3:** Trạng thái hợp đồng: CL "Còn hiệu lực" / CG "Chờ gia hạn" / K khác (Chưa hợp đồng, Hết hiệu lực).
- **C4:** Phòng TCCB xác nhận, không chọn "Hủy" (T/F).

Hành động:

- **A1:** Vô hiệu hóa nút "Đánh dấu thôi việc" hoặc cảnh báo "Nhân sự này đã được đánh dấu thôi việc trước đó." (E1).
- **A2:** Chặn thao tác, thông báo "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." (E2).
- **A3:** Quay lại màn hình danh sách nhân sự, không thay đổi dữ liệu (E3).
- **A4:** Cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." và yêu cầu nhập thêm lý do thanh lý (A1).
- **A5:** Cập nhật trạng thái hợp đồng thành "Hết hiệu lực".
- **A6:** Cập nhật trạng thái làm việc "Đã thôi việc", gỡ nhân sự khỏi đơn vị công tác.
- **A7:** Khóa tài khoản liên kết (trạng thái 'Bị khóa').

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| C1: Chưa thôi việc | F | T | T | T | T | T |
| C2: Không giữ chức vụ quản lý | – | F | T | T | T | T |
| C3: Trạng thái hợp đồng | – | – | – | CL | CG | K |
| C4: Xác nhận | – | – | F | T | T | T |
| A1: Báo đã thôi việc (E1) | X | | | | | |
| A2: Yêu cầu bãi nhiệm chức vụ (E2) | | X | | | | |
| A3: Quay lại danh sách (E3) | | | X | | | |
| A4: Cảnh báo thanh lý HĐ trước hạn (A1) | | | | X | | |
| A5: HĐ → "Hết hiệu lực" | | | | X | X | |
| A6: "Đã thôi việc", gỡ khỏi đơn vị | | | | X | X | X |
| A7: Khóa tài khoản liên kết | | | | X | X | X |
| Ca kiểm thử tương ứng | TC_UC1.33_05, TC_UC1.33_13 | TC_UC1.33_06, TC_UC1.33_07 | TC_UC1.33_08 | TC_UC1.33_02, TC_UC1.33_10 | TC_UC1.33_03 | TC_UC1.33_01, TC_UC1.33_04 |

*Kiểm tra đầy đủ* (mỗi `–` ở C1, C2, C4 tính ×2, ở C3 tính ×3; tổng phải bằng 2 × 2 × 3 × 2 = 24): R1 = 2 × 3 × 2 = 12, R2 = 3 × 2 = 6, R3 = 3, R4 = R5 = R6 = 1. Tổng = 12 + 6 + 3 + 1 + 1 + 1 = 24. *Nhất quán:* R1 là cột duy nhất có C1 = F; R2 là cột duy nhất có C1 = T, C2 = F; R3 là cột duy nhất có C4 = F trong phần còn lại; R4, R5, R6 khác nhau ở C3 — không có tổ hợp nào khớp hai cột.

Ở R3, nếu C3 = CL thì cảnh báo A4 vẫn hiện trước khi người dùng chọn "Hủy" (TC_UC1.33_08 lần 2).

**c) Phân vùng tương đương cho dữ liệu nhập**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Ngày thôi việc | V1: Ngày đúng định dạng | N1: Để trống; N2: Ngày không tồn tại / sai định dạng |
| Lý do thôi việc | V2: Có nhập | N3: Để trống |
| Lý do thanh lý HĐ trước hạn (chỉ ở A1) | V3: Có nhập | N4: Để trống |
| Chức vụ | V4: Không chức vụ | N5: Trưởng khoa; N6: Phó khoa *(giả định là chức vụ quản lý)* |
| Vai trò | V5: Phòng TCCB | N7: Phòng TCKT, vai trò khác |

*Không áp dụng giá trị biên:* đặc tả không giới hạn Ngày thôi việc (trước/sau ngày hiện tại), nên không có biên; chỉ dùng giá trị đặc biệt `29/02/2027`, `31/09/2026` trong TC_UC1.33_09.

**d) Giả định**

- Khi nhân sự vừa giữ chức vụ quản lý vừa có HĐ "Còn hiệu lực", điều kiện chức vụ (E2) được kiểm tra trước và chặn luôn.
- "Phó khoa" được coi là chức vụ quản lý.
- Ngày thôi việc, Lý do thôi việc và Lý do thanh lý (ở A1) là bắt buộc.
- Nhân sự chưa có tài khoản liên kết thì bỏ qua bước khóa tài khoản.
- Đặc tả không nêu nội dung thông báo thành công; các ca không trích thông báo cụ thể.

**e) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.33_01** | Thôi việc nhân sự đang công tác, HĐ đã hết hiệu lực | Bảng quyết định (R6), Chuyển trạng thái (T7), EP (V1, V2, V4, V5) | Đăng nhập vai trò Phòng TCCB. CB2025108 Bùi Quốc Long "Đang công tác" tại Bộ môn Tin học, không chức vụ, HĐ "Hết hiệu lực", tài khoản "Hoạt động". | 1. Tại danh sách, chọn "Đánh dấu thôi việc" tại CB2025108.<br>2. Nhập ngày và lý do thôi việc.<br>3. Xác nhận.<br>4. Đăng nhập bằng tài khoản liên kết của CB2025108. | Ngày thôi việc: `30/09/2026`<br>Lý do: `Chuyển công tác theo nguyện vọng` | Không hiện cảnh báo thanh lý HĐ. Sau khi xác nhận: trạng thái làm việc "Đã thôi việc"; nhân sự bị gỡ khỏi Bộ môn Tin học; HĐ vẫn "Hết hiệu lực"; tài khoản liên kết 'Bị khóa'. Bước 4: không đăng nhập được. | Positive |
| **TC_UC1.33_02** | Thôi việc khi HĐ còn hiệu lực (thanh lý trước hạn) | Bảng quyết định (R4), Ca sử dụng – luồng A1, Chuyển trạng thái (T7) | Như TC_UC1.33_01 với CB2025107 Đỗ Minh Hải, HĐ "Còn hiệu lực" đến 31/12/2027. | 1. Chọn "Đánh dấu thôi việc" tại CB2025107.<br>2. Đọc cảnh báo.<br>3. Nhập lý do thanh lý, ngày và lý do thôi việc.<br>4. Xác nhận. | Ngày thôi việc: `30/09/2026`<br>Lý do thôi việc: `Định cư nước ngoài`<br>Lý do thanh lý: `Thỏa thuận chấm dứt HĐ trước hạn` | Hiển thị cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." và yêu cầu nhập lý do thanh lý. Sau khi xác nhận: HĐ "Hết hiệu lực"; trạng thái làm việc "Đã thôi việc"; gỡ khỏi Bộ môn Tin học; tài khoản 'Bị khóa'. | Positive |
| **TC_UC1.33_03** | Thôi việc khi HĐ đang "Chờ gia hạn" | Bảng quyết định (R5), Chuyển trạng thái (T7) | Như TC_UC1.33_01 với CB2025102 Trần Thị Bình, HĐ "Chờ gia hạn". | 1. Chọn "Đánh dấu thôi việc" tại CB2025102.<br>2. Nhập ngày và lý do thôi việc.<br>3. Xác nhận. | Ngày thôi việc: `30/09/2026`<br>Lý do: `Không có nhu cầu ký tiếp` | Không hiện cảnh báo của A1 (A1 chỉ áp dụng cho HĐ "Còn hiệu lực"). HĐ chuyển "Hết hiệu lực"; "Đã thôi việc"; gỡ khỏi Khoa CNTT; tài khoản 'Bị khóa'. | Positive |
| **TC_UC1.33_04** | Thôi việc nhân sự "Đang chờ xét", chưa có hợp đồng | Bảng quyết định (R6), Chuyển trạng thái (T6) | Như TC_UC1.33_01 với CB2025104 Phạm Thị Dung ("Đang chờ xét", "Chưa hợp đồng", chưa thuộc đơn vị). | 1. Chọn "Đánh dấu thôi việc" tại CB2025104.<br>2. Nhập ngày và lý do.<br>3. Xác nhận. | Ngày thôi việc: `25/09/2026`<br>Lý do: `Không nhận việc` | Trạng thái làm việc "Đã thôi việc"; trạng thái hợp đồng vẫn "Chưa hợp đồng"; không lỗi ở bước gỡ đơn vị; tài khoản 'Bị khóa'. | Positive |
| **TC_UC1.33_05** | Đánh dấu thôi việc nhân sự đã thôi việc | Bảng quyết định (R1), Ca sử dụng – luồng E1, Chuyển trạng thái không hợp lệ (S3 × SK6) | Như TC_UC1.33_01; CB2025105 Hoàng Văn Em "Đã thôi việc". | 1. Tại danh sách, quan sát và chọn "Đánh dấu thôi việc" tại CB2025105. | Nhân sự: `CB2025105` | Nút "Đánh dấu thôi việc" bị vô hiệu hóa hoặc hiển thị cảnh báo "Nhân sự này đã được đánh dấu thôi việc trước đó."; use case kết thúc, dữ liệu không đổi. | Negative |
| **TC_UC1.33_06** | Nhân sự đang giữ chức vụ Trưởng khoa | Bảng quyết định (R2), EP (N5), Ca sử dụng – luồng E2 | Như TC_UC1.33_01; CB2025101 Nguyễn Văn An là Trưởng khoa Khoa CNTT, HĐ "Còn hiệu lực". | 1. Chọn "Đánh dấu thôi việc" tại CB2025101.<br>2. Nhập ngày, lý do.<br>3. Xác nhận. | Ngày thôi việc: `30/09/2026`<br>Lý do: `Nghỉ hưu` | Hệ thống chặn và thông báo "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."; *(giả định E2 kiểm tra trước A1)* không hiện cảnh báo thanh lý HĐ; nhân sự vẫn "Đang công tác", HĐ vẫn "Còn hiệu lực", tài khoản vẫn "Hoạt động". | Negative |
| **TC_UC1.33_07** | Nhân sự đang giữ chức vụ Phó khoa | Bảng quyết định (R2), EP (N6) | Như TC_UC1.33_01; CB2025103 Lê Văn Cường là Phó khoa Khoa Kinh tế. | Như TC_UC1.33_06 với CB2025103. | Ngày thôi việc: `30/09/2026`<br>Lý do: `Chuyển công tác` | *(Giả định Phó khoa là chức vụ quản lý.)* Thông báo "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."; dữ liệu không đổi. | Negative |
| **TC_UC1.33_08** | Hủy thao tác tại bước xác nhận | Bảng quyết định (R3), Ca sử dụng – luồng E3 | Như TC_UC1.33_01. | 1. Chọn "Đánh dấu thôi việc" tại nhân sự, nhập ngày và lý do.<br>2. Chọn "Hủy".<br>3. Kiểm tra lại hồ sơ. | Lần 1: CB2025108 (HĐ "Hết hiệu lực")<br>Lần 2: CB2025107 (HĐ "Còn hiệu lực", chọn "Hủy" sau khi thấy cảnh báo thanh lý) | Cả hai lần quay lại màn hình danh sách nhân sự; trạng thái làm việc, đơn vị, hợp đồng và tài khoản không thay đổi. | Negative |
| **TC_UC1.33_09** | Ngày thôi việc, lý do thôi việc không hợp lệ | EP (N1, N2, N3), Giá trị đặc biệt | Như TC_UC1.33_01. | 1. Chọn "Đánh dấu thôi việc" tại CB2025108.<br>2. Nhập dữ liệu theo từng lần.<br>3. Xác nhận. | Lần 1: Ngày *(trống)*, Lý do `Nghỉ việc`<br>Lần 2: Ngày `31/09/2026`<br>Lần 3: Ngày `29/02/2027`<br>Lần 4: Ngày `30/09/2026`, Lý do *(trống)* | *(Giả định các trường là bắt buộc.)* Mỗi lần: báo lỗi tại trường sai, không cập nhật trạng thái. | Negative |
| **TC_UC1.33_10** | Luồng A1 nhưng bỏ trống lý do thanh lý | EP (N4), Bảng quyết định (R4) | Như TC_UC1.33_02. | 1. Chọn "Đánh dấu thôi việc" tại CB2025107.<br>2. Nhập ngày, lý do thôi việc, để trống lý do thanh lý.<br>3. Xác nhận. | Lý do thanh lý: *(trống)* | Đặc tả yêu cầu nhập thêm lý do thanh lý (A1 bước 3). *(Giả định)* Hệ thống không cho xác nhận, báo thiếu lý do thanh lý; HĐ vẫn "Còn hiệu lực". | Negative |
| **TC_UC1.33_11** | Nhân sự chưa có tài khoản liên kết | Đoán lỗi | Như TC_UC1.33_01; CB2025104 chưa được cấp tài khoản. | 1. Chọn "Đánh dấu thôi việc" tại CB2025104.<br>2. Nhập ngày, lý do, xác nhận. | Ngày thôi việc: `25/09/2026`<br>Lý do: `Không nhận việc` | *(Giả định)* Thôi việc thành công, "Đã thôi việc"; hệ thống không báo lỗi vì không tìm thấy tài khoản để khóa. | Positive |
| **TC_UC1.33_12** | Phòng TCKT không được đánh dấu thôi việc | EP (N7) | Đăng nhập vai trò Phòng TCKT. | 1. Mở danh sách hồ sơ, tìm chức năng "Đánh dấu thôi việc".<br>2. Gửi trực tiếp yêu cầu tới URL/API đánh dấu thôi việc cho CB2025108. | Tài khoản: vai trò `Phòng TCKT` | Không có chức năng "Đánh dấu thôi việc" (tác nhân chính chỉ có Phòng TCCB); yêu cầu gửi trực tiếp bị từ chối; CB2025108 vẫn "Đang công tác". | Negative / Security |
| **TC_UC1.33_13** | Đánh dấu thôi việc lần hai ngay sau khi thành công | Chuyển trạng thái (T7 rồi S3 × SK6), Bảng quyết định (R1) | Tiếp nối TC_UC1.33_01 (CB2025108 vừa "Đã thôi việc"), trình duyệt thứ hai vẫn mở hộp thoại thôi việc cũ của CB2025108. | 1. Ở trình duyệt thứ hai, xác nhận lại hộp thoại thôi việc cũ.<br>2. Tải lại danh sách, quan sát nút tại CB2025108. | Nhân sự: `CB2025108` | Bước 1: hệ thống từ chối với "Nhân sự này đã được đánh dấu thôi việc trước đó."; không ghi thêm lịch sử, ngày thôi việc không bị ghi đè. Bước 2: nút bị vô hiệu hóa. | Negative |
| **TC_UC1.33_14** | Thôi việc nhân sự có HĐ "Chưa có hiệu lực" | Đoán lỗi | Như TC_UC1.33_01; CB2025106 Vũ Thị Giang có thêm HĐ mới "Chưa có hiệu lực" (ngày hiệu lực 01/11/2026) và trạng thái HĐ của nhân sự là "Chưa có hiệu lực". | 1. Chọn "Đánh dấu thôi việc" tại CB2025106.<br>2. Nhập ngày, lý do, xác nhận. | Ngày thôi việc: `30/09/2026`<br>Lý do: `Không tiếp tục làm việc` | Nhân sự "Đã thôi việc", gỡ khỏi Phòng TCCB, tài khoản 'Bị khóa'. *(Giả định: HĐ "Chưa có hiệu lực" cũng chuyển "Hết hiệu lực" để System Timer ở UC 1.34 không kích hoạt HĐ này vào 01/11/2026.)* | Positive |

**f) Ghi chú điểm đặc tả chưa thống nhất**

- Đặc tả chưa nêu cách xử lý HĐ "Chưa có hiệu lực" khi nhân sự thôi việc (TC_UC1.33_14); nếu giữ nguyên, System Timer (UC 1.34 bước 2) sẽ chuyển HĐ của người đã thôi việc sang "Còn hiệu lực".
- Luồng chính bước 2 đưa cả A1 (HĐ còn hiệu lực) và E2 (chưa bãi nhiệm) vào cùng một bước nhưng không nói điều kiện nào được xét trước.
- E1 vừa "vô hiệu hóa nút" vừa "hiển thị cảnh báo" theo kiểu "hoặc"; hai cách cho trải nghiệm khác nhau, nên chốt một cách.
- Ngược lại với UC 1.33 (bắt buộc bãi nhiệm chức vụ trước), thôi việc tự động ở UC 1.34 – A1 không kiểm tra chức vụ (xem UC 1.34 mục e).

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
*Kỹ thuật áp dụng: Sơ đồ chuyển trạng thái (vòng đời hợp đồng), Phân tích giá trị biên (BVA) theo số ngày, Bảng quyết định (luồng A1), Phân vùng tương đương (EP) theo loại hợp đồng, Kiểm thử tác vụ định kỳ (System Timer / Batch Job), Kiểm thử dựa trên kinh nghiệm*

*Dữ liệu: bộ dữ liệu chuẩn bị ở UC 1.29. Ngày hệ thống D = 25/09/2026. Loại hợp đồng: "HĐ 12 tháng" có thời gian chờ gia hạn (thoiGianChoGiaHan) = 30 ngày; "HĐ 36 tháng" có thoiGianChoGiaHan = 60 ngày. Mỗi ca thiết lập riêng hợp đồng cần kiểm tra (ghi ở cột Điều kiện tiên quyết), sau đó kích hoạt tác vụ định kỳ bằng lệnh chạy thủ công trên môi trường kiểm thử (tương đương đến giờ chạy theo lịch).*

**a) Sơ đồ chuyển trạng thái của hợp đồng lao động (dùng chung cho UC 1.33, 1.34)**

Trạng thái: **H0** chưa có hợp đồng · **H1** Chưa có hiệu lực · **H2** Còn hiệu lực · **H3** Chờ gia hạn · **H4** Hết hiệu lực.
Sự kiện: **K1** Tạo HĐ với Ngày hiệu lực > D (UC 1.25) · **K2** Tạo HĐ với Ngày hiệu lực ≤ D (UC 1.25) · **K3** Timer: Ngày hiệu lực ≤ D (bước 2) · **K4** Timer: thời gian còn lại ≤ thoiGianChoGiaHan (bước 3 – 5) · **K5** Timer: HĐ "Chờ gia hạn" quá hạn, không được gia hạn (A1) · **K6** Đánh dấu thôi việc (UC 1.33) · **K7** Chấm dứt trước hạn (UC 1.28) · **K8** Sửa HĐ chưa có hiệu lực (UC 1.27).

| Chuyển | Từ | Sự kiện | Đến | Ca kiểm thử |
| :---: | :---: | :--- | :---: | :--- |
| C1 | H0 | K1 | H1 | UC 1.25 (phần của thành viên khác) |
| C2 | H0 | K2 | H2 | UC 1.25 (phần của thành viên khác) |
| C3 | H1 | K3 | H2 | TC_UC1.34_01, TC_UC1.34_02 |
| C4 | H2 | K4 | H3 | TC_UC1.34_04 → TC_UC1.34_08 |
| C5 | H3 | K5 | H4 | TC_UC1.34_09, TC_UC1.34_12, TC_UC1.34_13 |
| C6 | H2 | K6 | H4 | TC_UC1.33_02 |
| C7 | H3 | K6 | H4 | TC_UC1.33_03 |
| C8 | H2 | K7 | H4 | UC 1.28 (phần của thành viên khác) |
| C9 | H1 | K8 | H1 | UC 1.27 (phần của thành viên khác) |

*Bảng trạng thái* (5 trạng thái × 8 sự kiện = 40 ô; `–` là chuyển không hợp lệ hoặc không có tác dụng; `?` là chưa được đặc tả):

| Trạng thái / Sự kiện | K1 | K2 | K3 | K4 | K5 | K6 | K7 | K8 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| H0 chưa có HĐ | H1 | H2 | – | – | – | – | – | – |
| H1 Chưa có hiệu lực | – | – | H2 | – | – | ? | – | H1 |
| H2 Còn hiệu lực | – | – | – | H3 | – | H4 | H4 | – |
| H3 Chờ gia hạn | – | – | – | – | H4 | H4 | – | – |
| H4 Hết hiệu lực | – | – | – | – | – | – | – | – |

9 ô hợp lệ (C1 → C9), 1 ô `?` (H1 × K6, xem TC_UC1.33_14) và 30 ô `–` (9 + 1 + 30 = 40). Các cột K1, K2 ghi `–` ở hàng H1 → H4 vì tạo HĐ mới sinh ra một hợp đồng khác, không đổi trạng thái hợp đồng đang xét.

Ô `–` liên quan đến tác vụ định kỳ được kiểm thử:

| Ô `–` | Ý nghĩa | Ca kiểm thử |
| :--- | :--- | :--- |
| H2 × K5 | HĐ "Còn hiệu lực" đã qua ngày hết hạn không bị chuyển thẳng "Hết hiệu lực" và nhân sự không bị thôi việc | TC_UC1.34_08 |
| H3 × K4 | HĐ đã "Chờ gia hạn" (còn lại ≤ t) không bị xử lý lại ở bước 3 – 5 | TC_UC1.34_10 |
| H4 × K3, K4, K5 (3 ô) | Timer chỉ quét H1, H2, H3 nên bỏ qua HĐ "Hết hiệu lực" | TC_UC1.34_14 |

Các ô `–` còn lại thuộc sự kiện của UC 1.25, 1.27, 1.28, 1.33 hoặc không thể xảy ra (ví dụ H0 × K3: chưa có HĐ để quét). Ngoài ra, các trường hợp sự kiện **chưa xảy ra** (điều kiện kích hoạt chưa thỏa) được kiểm thử bằng giá trị biên ở mục (b): chưa đến ngày hiệu lực (TC_UC1.34_03), còn lại nhiều hơn t (TC_UC1.34_06), chưa quá hạn gia hạn (TC_UC1.34_10).

*Mức bao phủ:* **mọi trạng thái** — TC_UC1.34_01 (H1 → H2), TC_UC1.34_04 (H2 → H3), TC_UC1.34_09 (H3 → H4), cộng H0 là trạng thái trước khi tạo HĐ: đủ 5/5 trạng thái. **Mọi chuyển (0-switch)** — 3/3 chuyển do System Timer gây ra (C3, C4, C5) được phủ trong UC này; C6, C7 được phủ ở UC 1.33; C1, C2, C8, C9 thuộc UC 1.25, 1.27, 1.28. **Cặp chuyển** C3 → C4 trong cùng một lần chạy: TC_UC1.34_15.

Tác động lên trạng thái làm việc của nhân sự (chuyển T8, T9 ở UC 1.33 mục a): T8 (S2 → S3) — TC_UC1.34_09; T9 (S1 → S3) — TC_UC1.34_12; ô không hợp lệ S3 × SK7 — TC_UC1.34_14.

**b) Phân tích giá trị biên**

*Biến 1 — Ngày hiệu lực của HĐ "Chưa có hiệu lực" (bước 2).* Điều kiện chuyển: Ngày hiệu lực ≤ D. Miền "chuyển" là (−∞, D], chỉ có biên trên, nên dùng 3 giá trị max-, max, max+ thay cho 4n + 1:

| Giá trị | Ngày hiệu lực | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- |
| max- (D − 1) | `24/09/2026` | Chuyển "Còn hiệu lực" | TC_UC1.34_02 |
| max (D) | `25/09/2026` | Chuyển "Còn hiệu lực" | TC_UC1.34_01 |
| max+ (D + 1) | `26/09/2026` | Giữ "Chưa có hiệu lực" | TC_UC1.34_03 |

*Biến 2 — Số ngày còn lại r = Ngày hết hạn − D của HĐ "Còn hiệu lực" (bước 3 – 5)*, với thoiGianChoGiaHan t = 30. Miền "chuyển Chờ gia hạn" là 0 ≤ r ≤ 30. Có n = 1 biến: biên thường 4n + 1 = 5 giá trị, biên mạnh 6n = 6 giá trị (thêm min-, max+):

| Giá trị | r (ngày) | Ngày hết hạn | Kết quả mong đợi | Ca kiểm thử |
| :--- | :---: | :--- | :--- | :--- |
| min- | −1 | `24/09/2026` | Theo đặc tả vẫn thỏa "≤ 30" → "Chờ gia hạn" | TC_UC1.34_08 |
| min | 0 | `25/09/2026` | "Chờ gia hạn" | TC_UC1.34_07 |
| min+ | 1 | `26/09/2026` | "Chờ gia hạn" | TC_UC1.34_07 |
| nom | 15 | `10/10/2026` | "Chờ gia hạn" | TC_UC1.34_05 |
| max- | 29 | `24/10/2026` | "Chờ gia hạn" | TC_UC1.34_05 |
| max | 30 | `25/10/2026` | "Chờ gia hạn" | TC_UC1.34_04 |
| max+ | 31 | `26/10/2026` | Giữ "Còn hiệu lực" | TC_UC1.34_06 |

min- (r = −1) chỉ xảy ra khi tác vụ bị gián đoạn nhiều ngày; nó không phải giá trị "ngoài miền" theo đặc tả (vẫn thỏa ≤) nên được xếp vào đoán lỗi.

*Biến 3 — Số ngày quá hạn p = D − Ngày hết hạn của HĐ "Chờ gia hạn" (A1).* Giả định "quá thời gian gia hạn" nghĩa là đã qua Ngày hết hạn mà chưa có HĐ gia hạn, tức A1 xảy ra khi p ≥ 1. Miền A1 là [1, +∞), không có biên trên, nên biên thường còn 3 giá trị (min, min+, nom), biên mạnh còn 4 giá trị (thêm min-):

| Giá trị | p (ngày) | Ngày hết hạn | Kết quả mong đợi | Ca kiểm thử |
| :--- | :---: | :--- | :--- | :--- |
| min- | 0 | `25/09/2026` | Giữ "Chờ gia hạn" | TC_UC1.34_10 |
| min | 1 | `24/09/2026` | A1: "Hết hiệu lực", "Đã thôi việc" | TC_UC1.34_09 |
| min+ | 2 | `23/09/2026` | A1 | TC_UC1.34_12 |
| nom | 10 | `15/09/2026` | A1 | TC_UC1.34_13 |

Thêm giá trị p = −1 (Ngày hết hạn `26/09/2026`, còn 1 ngày) — giữ "Chờ gia hạn" (TC_UC1.34_10).

*Giá trị đặc biệt:* chuyển tháng/năm và năm nhuận khi tính r — HĐ hết hạn `29/02/2028` với D = `30/01/2028` (r = 30, tháng 2 năm nhuận) phải chuyển "Chờ gia hạn"; HĐ hết hạn `01/03/2027` với D = `30/01/2027` (r = 30, năm không nhuận) cũng phải chuyển (TC_UC1.34_16 lần 3, 4).

**c) Bảng quyết định cho luồng A1**

Điều kiện:

- **C1:** HĐ đang ở "Chờ gia hạn".
- **C2:** Đã quá thời gian gia hạn (p ≥ 1, giả định).
- **C3:** Nhân sự đã có HĐ gia hạn (HĐ mới) trong thời gian cho phép.

Hành động:

- **A1:** Không xử lý theo A1 (giữ trạng thái; HĐ ở trạng thái khác do bước 2, 3 xử lý).
- **A2:** Cập nhật HĐ thành "Hết hiệu lực".
- **A3:** Cập nhật trạng thái làm việc "Đã thôi việc".
- **A4:** Gỡ nhân sự khỏi đơn vị công tác.
- **A5:** Cập nhật tài khoản liên kết thành "Bị khóa".

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1: HĐ "Chờ gia hạn" | F | T | T | T |
| C2: Đã quá hạn gia hạn | – | F | T | T |
| C3: Đã có HĐ gia hạn | – | – | T | F |
| A1: Không xử lý theo A1 | X | X | X | |
| A2: HĐ → "Hết hiệu lực" | | | | X |
| A3: Nhân sự → "Đã thôi việc" | | | | X |
| A4: Gỡ khỏi đơn vị công tác | | | | X |
| A5: Tài khoản → "Bị khóa" | | | | X |
| Ca kiểm thử tương ứng | TC_UC1.34_14 | TC_UC1.34_10 | TC_UC1.34_11 | TC_UC1.34_09, TC_UC1.34_12, TC_UC1.34_13 |

*Kiểm tra đầy đủ* (mỗi `–` tính ×2): R1 = 2² = 4, R2 = 2¹ = 2, R3 = 1, R4 = 1. Tổng = 4 + 2 + 1 + 1 = 8 = 2³. *Nhất quán:* R1 duy nhất có C1 = F; R2 duy nhất có C1 = T, C2 = F; R3, R4 khác nhau ở C3. R1, R2, R3 cùng hành động nhưng không gộp được vì khác nhau ở hơn một điều kiện.

**d) Phân vùng tương đương theo loại hợp đồng**

Thời gian chờ gia hạn lấy theo loại HĐ tương ứng: L1 — loại có t = 30; L2 — loại có t = 60. Với cùng r = 45: L1 giữ "Còn hiệu lực", L2 chuyển "Chờ gia hạn" (TC_UC1.34_16).

**e) Giả định**

- Tác vụ chạy mỗi ngày một lần; thời gian còn lại/quá hạn tính theo số ngày lịch.
- "Quá thời gian gia hạn" = Ngày hết hạn < D mà chưa có HĐ gia hạn (đặc tả không nêu rõ mốc).
- Các bước 2 và 3 xử lý tuần tự trong cùng một lần chạy, nên một HĐ vừa chuyển "Còn hiệu lực" ở bước 2 được xét tiếp ở bước 3 (TC_UC1.34_15).
- Ở A1, trạng thái hợp đồng của nhân sự cũng được cập nhật "Hết hiệu lực" (đặc tả chỉ nêu cập nhật HĐ).
- Mỗi hợp đồng được xử lý trong một giao dịch riêng: lỗi ở một bản ghi không làm hỏng các bản ghi khác (TC_UC1.34_20).
- Tác vụ xử lý 250 hợp đồng đến hạn trong không quá 5 phút (ngưỡng do nhóm đặt, đặc tả không nêu).

**f) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.34_01** | HĐ đến đúng ngày hiệu lực | BVA biến 1 (max), Chuyển trạng thái (C3) | CB2025104 có HĐ `HD-3401` (HĐ 12 tháng) "Chưa có hiệu lực", Ngày hiệu lực 25/09/2026; trạng thái HĐ của nhân sự "Chưa có hiệu lực". | 1. Kích hoạt tác vụ định kỳ.<br>2. Xem trạng thái `HD-3401`.<br>3. Xem trạng thái HĐ trong hồ sơ CB2025104. | Ngày hiệu lực: `25/09/2026` | `HD-3401` chuyển "Còn hiệu lực"; trạng thái HĐ của nhân sự CB2025104 thành "Còn hiệu lực". Trạng thái làm việc không đổi ("Đang chờ xét"). | Positive |
| **TC_UC1.34_02** | HĐ đã qua ngày hiệu lực 1 ngày nhưng vẫn "Chưa có hiệu lực" | BVA biến 1 (max-), Chuyển trạng thái (C3) | Như TC_UC1.34_01, Ngày hiệu lực 24/09/2026 (tác vụ ngày 24/09 không chạy). | Như TC_UC1.34_01. | Ngày hiệu lực: `24/09/2026` | `HD-3401` và trạng thái HĐ của nhân sự chuyển "Còn hiệu lực". | Positive |
| **TC_UC1.34_03** | HĐ còn 1 ngày mới đến ngày hiệu lực | BVA biến 1 (max+) | Như TC_UC1.34_01, Ngày hiệu lực 26/09/2026. | Như TC_UC1.34_01. | Ngày hiệu lực: `26/09/2026` | `HD-3401` giữ "Chưa có hiệu lực"; hồ sơ nhân sự không đổi. | Negative |
| **TC_UC1.34_04** | Còn đúng 30 ngày (bằng thoiGianChoGiaHan) | BVA biến 2 (max), Chuyển trạng thái (C4) | CB2025106 có HĐ `HD-3404` (HĐ 12 tháng, t = 30) "Còn hiệu lực", Ngày hết hạn 25/10/2026. | 1. Kích hoạt tác vụ định kỳ.<br>2. Xem trạng thái `HD-3404` và trạng thái HĐ trong hồ sơ CB2025106. | r = 30 | `HD-3404` chuyển từ "Còn hiệu lực" sang "Chờ gia hạn"; trạng thái HĐ của nhân sự CB2025106 thành "Chờ gia hạn". Trạng thái làm việc vẫn "Đang công tác". | Positive |
| **TC_UC1.34_05** | Còn 29 ngày và 15 ngày | BVA biến 2 (max-, nom), Chuyển trạng thái (C4) | Hai HĐ HĐ 12 tháng "Còn hiệu lực": `HD-3405A` của CB2025107 hết hạn 24/10/2026; `HD-3405B` của CB2025109 hết hạn 10/10/2026. | 1. Kích hoạt tác vụ định kỳ.<br>2. Xem trạng thái hai HĐ và hai hồ sơ. | r = 29; r = 15 | Cả hai HĐ và trạng thái HĐ của hai nhân sự chuyển "Chờ gia hạn". | Positive |
| **TC_UC1.34_06** | Còn 31 ngày | BVA biến 2 (max+) | CB2025106 có HĐ `HD-3406` (HĐ 12 tháng) "Còn hiệu lực", hết hạn 26/10/2026. | Như TC_UC1.34_04. | r = 31 | `HD-3406` giữ "Còn hiệu lực"; hồ sơ không đổi. | Negative |
| **TC_UC1.34_07** | Còn 1 ngày và 0 ngày | BVA biến 2 (min+, min), Chuyển trạng thái (C4) | Hai HĐ HĐ 12 tháng "Còn hiệu lực": `HD-3407A` của CB2025107 hết hạn 26/09/2026; `HD-3407B` của CB2025109 hết hạn 25/09/2026. | Như TC_UC1.34_05. | r = 1; r = 0 | Cả hai HĐ chuyển "Chờ gia hạn"; không HĐ nào chuyển thẳng "Hết hiệu lực", không nhân sự nào bị thôi việc. | Positive |
| **TC_UC1.34_08** | HĐ "Còn hiệu lực" đã qua ngày hết hạn (tác vụ bị gián đoạn) | BVA biến 2 (min-), Đoán lỗi, Chuyển trạng thái không hợp lệ (H2 × K5) | CB2025107 có HĐ `HD-3408` (HĐ 12 tháng) "Còn hiệu lực", hết hạn 24/09/2026 (tác vụ các ngày trước không chạy). | 1. Kích hoạt tác vụ định kỳ một lần.<br>2. Xem trạng thái HĐ và nhân sự. | r = −1 | Theo bước 3 (r ≤ 30), `HD-3408` chuyển "Chờ gia hạn"; nhân sự chưa bị thôi việc ở lần chạy này (A1 chỉ xét HĐ đang "Chờ gia hạn" ở bước 1). | Negative |
| **TC_UC1.34_09** | Tự động thôi việc khi HĐ "Chờ gia hạn" quá hạn 1 ngày | BVA biến 3 (min), Bảng quyết định (R4), Chuyển trạng thái (C5, T8) | CB2025102 Trần Thị Bình "Đang công tác" tại Khoa CNTT, không chức vụ; HĐ `HD-3409` "Chờ gia hạn", hết hạn 24/09/2026; chưa có HĐ mới; tài khoản "Hoạt động". | 1. Kích hoạt tác vụ định kỳ.<br>2. Xem trạng thái `HD-3409`.<br>3. Xem hồ sơ CB2025102 và danh sách nhân sự Khoa CNTT.<br>4. Xem trạng thái tài khoản liên kết. | p = 1 | `HD-3409` "Hết hiệu lực"; CB2025102 "Đã thôi việc"; không còn trong danh sách Khoa CNTT; tài khoản liên kết "Bị khóa". | Positive |
| **TC_UC1.34_10** | HĐ "Chờ gia hạn" chưa quá hạn | BVA biến 3 (min-, p = −1), Bảng quyết định (R2), Chuyển trạng thái không hợp lệ (H3 × K4) | Hai HĐ "Chờ gia hạn" chưa có HĐ mới: `HD-3410A` của CB2025102 hết hạn 25/09/2026; `HD-3410B` của CB2025106 hết hạn 26/09/2026. | 1. Kích hoạt tác vụ định kỳ.<br>2. Xem hai HĐ và hai hồ sơ. | p = 0; p = −1 | Cả hai HĐ giữ "Chờ gia hạn"; hai nhân sự vẫn "Đang công tác", tài khoản "Hoạt động". | Negative |
| **TC_UC1.34_11** | HĐ "Chờ gia hạn" quá hạn nhưng đã có HĐ gia hạn | Bảng quyết định (R3) | CB2025102 có HĐ `HD-3411` "Chờ gia hạn" hết hạn 24/09/2026 và HĐ mới `HD-3411N` "Chưa có hiệu lực" từ 01/10/2026 (tạo theo UC 1.25). | 1. Kích hoạt tác vụ định kỳ.<br>2. Xem hồ sơ CB2025102 và `HD-3411N`. | p = 1, đã có HĐ gia hạn | CB2025102 không bị đánh dấu thôi việc, vẫn thuộc Khoa CNTT, tài khoản "Hoạt động"; `HD-3411N` vẫn "Chưa có hiệu lực". *(Trạng thái của `HD-3411` chưa được đặc tả, xem mục g.)* | Negative |
| **TC_UC1.34_12** | Tự động thôi việc nhân sự "Đang chờ xét" | BVA biến 3 (min+), Bảng quyết định (R4), Chuyển trạng thái (C5, T9) | CB2025104 "Đang chờ xét" (đã bị bãi nhiệm), HĐ `HD-3412` "Chờ gia hạn", hết hạn 23/09/2026, chưa có HĐ mới. | Như TC_UC1.34_09 với CB2025104. | p = 2 | `HD-3412` "Hết hiệu lực"; CB2025104 chuyển "Đã thôi việc"; tài khoản "Bị khóa"; bước gỡ đơn vị không gây lỗi (nhân sự không thuộc đơn vị nào). | Positive |
| **TC_UC1.34_13** | Tự động thôi việc nhân sự đang giữ chức vụ Trưởng khoa | BVA biến 3 (nom), Bảng quyết định (R4), Đoán lỗi | CB2025101 Trưởng khoa Khoa CNTT, HĐ `HD-3413` "Chờ gia hạn", hết hạn 15/09/2026, chưa có HĐ mới. | Như TC_UC1.34_09 với CB2025101. | p = 10 | Theo A1 (không có điều kiện về chức vụ): `HD-3413` "Hết hiệu lực"; CB2025101 "Đã thôi việc"; gỡ khỏi Khoa CNTT; tài khoản "Bị khóa". Khoa CNTT không còn Trưởng khoa *(xem mục g)*. | Positive |
| **TC_UC1.34_14** | Không xử lý lại HĐ "Hết hiệu lực" và nhân sự đã thôi việc | Bảng quyết định (R1), Chuyển trạng thái không hợp lệ (H4 × K3 → K5, S3 × SK7) | CB2025105 "Đã thôi việc", tài khoản "Bị khóa", HĐ `HD-3414` "Hết hiệu lực" hết hạn 15/08/2026, ngày thôi việc 20/08/2026. | 1. Kích hoạt tác vụ định kỳ.<br>2. Xem `HD-3414`, hồ sơ CB2025105 và lịch sử. | HĐ "Hết hiệu lực", p = 41 | Không có thay đổi: HĐ vẫn "Hết hiệu lực"; ngày thôi việc vẫn 20/08/2026; không phát sinh dòng lịch sử mới cho CB2025105. | Negative |
| **TC_UC1.34_15** | HĐ vừa có hiệu lực đã nằm trong thời gian chờ gia hạn | Chuyển trạng thái (cặp C3 → C4), Đoán lỗi | CB2025104 có HĐ `HD-3415` "Chưa có hiệu lực", hiệu lực 25/09/2026, hết hạn 20/10/2026 (HĐ ngắn, t = 30). | 1. Kích hoạt tác vụ định kỳ một lần.<br>2. Xem trạng thái `HD-3415`. | Ngày hiệu lực = D, r = 25 | *(Giả định bước 2, 3 xử lý tuần tự trong một lần chạy.)* `HD-3415` qua "Còn hiệu lực" rồi thành "Chờ gia hạn"; trạng thái HĐ của nhân sự là "Chờ gia hạn". | Positive |
| **TC_UC1.34_16** | Thời gian chờ gia hạn lấy theo loại HĐ; chuyển tháng và năm nhuận | EP (L1, L2), Giá trị đặc biệt | Lần 1, 2: D = 25/09/2026; `HD-3416A` (HĐ 12 tháng, t = 30) và `HD-3416B` (HĐ 36 tháng, t = 60), cùng "Còn hiệu lực", hết hạn 09/11/2026. Lần 3: D = 30/01/2028, HĐ 12 tháng hết hạn 29/02/2028. Lần 4: D = 30/01/2027, HĐ 12 tháng hết hạn 01/03/2027. | 1. Đặt ngày hệ thống, kích hoạt tác vụ định kỳ.<br>2. Xem trạng thái từng HĐ. | Lần 1, 2: r = 45<br>Lần 3: r = 30 (tháng 2 năm nhuận)<br>Lần 4: r = 30 (năm không nhuận) | Lần 1: `HD-3416A` giữ "Còn hiệu lực" (45 > 30). Lần 2: `HD-3416B` chuyển "Chờ gia hạn" (45 ≤ 60). Lần 3, 4: HĐ chuyển "Chờ gia hạn" (tính đúng số ngày qua tháng 2). | Positive |
| **TC_UC1.34_17** | Chạy tác vụ hai lần trong cùng ngày | Đoán lỗi | Dữ liệu như TC_UC1.34_09. | 1. Kích hoạt tác vụ định kỳ.<br>2. Kích hoạt lần thứ hai ngay sau đó.<br>3. Xem lịch sử của CB2025102. | Hai lần chạy, D = 25/09/2026 | Kết quả giống TC_UC1.34_09; lần chạy thứ hai không thay đổi gì, không tạo thêm dòng lịch sử thôi việc hay khóa tài khoản trùng lặp. | Negative |
| **TC_UC1.34_18** | Không có hợp đồng nào đến hạn | EP (không có bản ghi thỏa điều kiện) | Mọi HĐ "Còn hiệu lực" đều còn hơn 60 ngày; không có HĐ "Chưa có hiệu lực" đến ngày; không có HĐ "Chờ gia hạn". | 1. Kích hoạt tác vụ định kỳ.<br>2. So sánh dữ liệu HĐ và hồ sơ trước và sau khi chạy. | — | Tác vụ kết thúc bình thường; không có HĐ hay hồ sơ nào thay đổi. | Negative |
| **TC_UC1.34_19** | Xử lý nhiều hợp đồng đến hạn cùng lúc | Phi chức năng (khối lượng) | CSDL kiểm thử có 200 HĐ "Còn hiệu lực" với r = 30 và 50 HĐ "Chờ gia hạn" với p = 1 (không có HĐ mới). | 1. Kích hoạt tác vụ định kỳ, đo thời gian chạy.<br>2. Đếm số HĐ theo từng trạng thái sau khi chạy. | 250 HĐ cần cập nhật | 200 HĐ thành "Chờ gia hạn"; 50 HĐ thành "Hết hiệu lực" và 50 nhân sự tương ứng "Đã thôi việc", bị gỡ khỏi đơn vị, tài khoản "Bị khóa"; không sót, không trùng. *(Giả định: hoàn tất trong không quá 5 phút.)* | Positive |
| **TC_UC1.34_20** | Lỗi hệ thống khi đang cập nhật | Đoán lỗi (điều kiện thất bại) | Dữ liệu như TC_UC1.34_09; cấu hình môi trường kiểm thử để thao tác khóa tài khoản của CB2025102 gây lỗi. | 1. Kích hoạt tác vụ định kỳ.<br>2. Xem trạng thái `HD-3409`, hồ sơ và tài khoản CB2025102.<br>3. Gỡ lỗi, chạy lại tác vụ. | — | Theo điều kiện thất bại, trạng thái không được cập nhật. *(Giả định xử lý theo giao dịch:)* bước 2 thấy HĐ, trạng thái làm việc, đơn vị và tài khoản đều giữ như cũ, không bị cập nhật dở dang; bước 3 cập nhật đầy đủ như TC_UC1.34_09. | Negative |

**g) Ghi chú điểm đặc tả chưa thống nhất**

- Mốc "quá thời gian gia hạn" và "thời gian cho phép" ở A1 chưa được định nghĩa (loại HĐ ở UC 1.20 chỉ có "thời gian theo ngày chờ gia hạn"). Nhóm giả định mốc là Ngày hết hạn.
- Khi nhân sự đã có HĐ gia hạn, đặc tả không nói HĐ cũ ("Chờ gia hạn") sẽ chuyển sang trạng thái nào khi hết hạn (TC_UC1.34_11).
- A1 không kiểm tra chức vụ quản lý, trong khi UC 1.33 bắt buộc bãi nhiệm trước khi thôi việc (TC_UC1.34_13).
- Bước 3 dùng điều kiện "≤" nên HĐ "Còn hiệu lực" đã quá ngày hết hạn vẫn chỉ chuyển "Chờ gia hạn" (TC_UC1.34_08).
- Tên UC là "Thôi việc nhân sự tự động" nhưng phần lớn nội dung là chuyển trạng thái hợp đồng; "UC 4.20" trong đặc tả tương ứng UC 1.20 của báo cáo này.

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
*Kỹ thuật áp dụng: Phân vùng tương đương (EP) yếu/mạnh, Bảng quyết định (hiển thị tab Khen thưởng/Kỷ luật), Phân tích giá trị biên (BVA) cho số người dùng đồng thời, Kiểm thử phi chức năng (thời gian hiển thị ≤ 5 giây), Kiểm thử dựa trên kinh nghiệm*

*Dữ liệu: bộ dữ liệu chuẩn bị ở UC 1.29. CB2025101 có đủ dữ liệu ở mọi tab (2 bằng cấp, 1 chứng chỉ, 1 HĐ "Còn hiệu lực", 1 quyết định khen thưởng năm 2025, 1 quyết định kỷ luật khiển trách năm 2024). CB2025109 là người nước ngoài: Visa `VN2026888` hết hạn 30/06/2027, Hộ chiếu `B1234567` hết hạn 15/03/2030, GPLĐ `LD-2026-099` hết hạn 30/06/2027, file `gpld_smith.pdf`.*

**a) Phân vùng tương đương**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Vai trò người xem | R1: Phòng TCCB; R2: Phòng TCKT | R3: Vai trò khác (Quản trị viên, Giảng viên) |
| Loại hồ sơ được xem | H1: Hồ sơ đầy đủ đang công tác; H2: Người nước ngoài; H3: Đã thôi việc; H4: Đang chờ xét, chưa có hợp đồng | H5: Hồ sơ không tồn tại |
| Cấu hình ẩn/hiện mục Khen thưởng/Kỷ luật (UC 4.37) | G1: Hiện; G2: Ẩn | — |

Số lớp: Vai trò 3; Loại hồ sơ 5; Cấu hình 2.

→ **Yếu** = max(3, 5, 2) = **5 ca**; **Mạnh** = 3 × 5 × 2 = **30 ca**.

*Lớp tương đương yếu:*

| TT | Vai trò | Hồ sơ | Cấu hình | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | R1 | H1 | G1 | Hiển thị đủ 7 tab, chỉ đọc | TC_UC1.35_01 |
| 2 | R2 | H2 | G2 | Hiển thị hồ sơ người nước ngoài; tab Khen thưởng/Kỷ luật bị ẩn với TCKT | TC_UC1.35_07 |
| 3 | R3 | H3 | G1 | Từ chối truy cập | TC_UC1.35_03 |
| 4 | R1 | H4 | G2 | Hiển thị hồ sơ; TCCB vẫn thấy tab Khen thưởng/Kỷ luật | TC_UC1.35_10 |
| 5 | R2 | H5 | G1 | Thông báo không tìm thấy hồ sơ | TC_UC1.35_11 |

*Lớp tương đương mạnh* (30 ca; Vai trò đổi chậm nhất, Cấu hình đổi nhanh nhất):

| TT | Vai trò | Hồ sơ | Cấu hình | Kết quả mong đợi |
| :---: | :---: | :---: | :---: | :--- |
| 1 | R1 | H1 | G1 | Hiển thị đủ, có tab Khen thưởng/Kỷ luật |
| 2 | R1 | H1 | G2 | Hiển thị đủ, có tab Khen thưởng/Kỷ luật |
| 3 | R1 | H2 | G1 | Hiển thị, có thông tin người nước ngoài |
| 4 | R1 | H2 | G2 | Như dòng 3 |
| 5 | R1 | H3 | G1 | Hiển thị trạng thái "Đã thôi việc" |
| 6 | R1 | H3 | G2 | Như dòng 5 |
| 7 | R1 | H4 | G1 | Hiển thị, tab Hợp đồng trống |
| 8 | R1 | H4 | G2 | Như dòng 7 |
| … | … | … | … | … |
| 30 | R3 | H5 | G2 | Từ chối truy cập |

10 ca có R3 bị từ chối; 4 ca có H5 (với R1, R2) báo không tìm thấy hồ sơ; 16 ca còn lại hiển thị chi tiết, trong đó tab Khen thưởng/Kỷ luật phụ thuộc vai trò và cấu hình theo bảng quyết định ở mục (b).

**b) Bảng quyết định cho tab "Khen thưởng/Kỷ luật"**

Điều kiện:

- **C1:** Người xem thuộc Phòng TCCB (F: Phòng TCKT).
- **C2:** Cấu hình ẩn/hiện của mục Khen thưởng/Kỷ luật đang là "Hiện".

Hành động:

- **A1:** Hiển thị tab "Khen thưởng/Kỷ luật".
- **A2:** Ẩn tab "Khen thưởng/Kỷ luật".

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1: Người xem là Phòng TCCB | T | F | F |
| C2: Cấu hình "Hiện" | – | T | F |
| A1: Hiển thị tab | X | X | |
| A2: Ẩn tab | | | X |
| Ca kiểm thử tương ứng | TC_UC1.35_05, TC_UC1.35_10 | TC_UC1.35_06 | TC_UC1.35_07 |

*Kiểm tra đầy đủ* (mỗi `–` tính ×2): R1 = 2, R2 = 1, R3 = 1. Tổng = 2 + 1 + 1 = 4 = 2². *Nhất quán:* R1 duy nhất có C1 = T; R2, R3 khác nhau ở C2.

*Giả định:* đặc tả chỉ nói hiển thị "tùy theo cấu hình ẩn/hiện (xem UC 4.37) và vai trò người dùng hiện tại"; nhóm giả định cấu hình ẩn/hiện áp dụng cho người xem không phải Phòng TCCB, còn Phòng TCCB (đơn vị quản lý khen thưởng/kỷ luật) luôn thấy.

**c) Giá trị biên cho số người dùng đồng thời (yêu cầu đặc biệt)**

Yêu cầu: màn hình chi tiết hiển thị hoàn chỉnh trong tối đa 5 giây khi có không quá 10 người dùng đồng thời. Biến N = số người dùng đồng thời, miền [1, 10]; n = 1 biến nên biên thường 4n + 1 = 5 giá trị, biên mạnh 6n = 6 giá trị. Giá trị min- (N = 0) không có ý nghĩa (không có yêu cầu nào để đo) nên bỏ, còn max+ (N = 11):

| Giá trị | N | Kết quả mong đợi | Ca kiểm thử |
| :--- | :---: | :--- | :--- |
| min | 1 | Mọi yêu cầu hiển thị hoàn chỉnh ≤ 5 giây | TC_UC1.35_12 |
| min+ | 2 | ≤ 5 giây | TC_UC1.35_13 |
| nom | 5 | ≤ 5 giây | TC_UC1.35_13 |
| max- | 9 | ≤ 5 giây | TC_UC1.35_14 |
| max | 10 | ≤ 5 giây | TC_UC1.35_14 |
| max+ | 11 | Ngoài phạm vi yêu cầu: chỉ ghi nhận thời gian, không đánh giá đạt/không đạt theo mốc 5 giây; hệ thống vẫn hiển thị đúng dữ liệu | TC_UC1.35_15 |

Ngưỡng thời gian 5 giây cũng là một biên: kết quả đo 5,0 giây là đạt, trên 5,0 giây là không đạt.

**d) Các kỹ thuật không áp dụng**

- *Chuyển trạng thái:* xem chi tiết không làm đổi trạng thái; các trạng thái hiển thị (S1, S2, S3 ở UC 1.33 mục a; H0 → H4 ở UC 1.34 mục a) được kiểm tra hiển thị đúng ở TC_UC1.35_09, TC_UC1.35_10.

**e) Giả định**

- Vai trò khác Phòng TCCB/TCKT không xem được chi tiết hồ sơ.
- Thông tin người nước ngoài hiển thị trong tab "Thông tin chung" (đặc tả không liệt kê).
- Hồ sơ không tồn tại: hiển thị thông báo không tìm thấy hồ sơ (điều kiện thất bại chỉ nói "không hiển thị được").
- Tab "Hợp đồng" của nhân sự chưa có hợp đồng hiển thị trống, không báo lỗi.

**f) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.35_01** | Phòng TCCB xem chi tiết hồ sơ đầy đủ | EP yếu (dòng 1), EP (R1, H1, G1) | Đăng nhập vai trò Phòng TCCB. Cấu hình Khen thưởng/Kỷ luật: Hiện. | 1. Tại danh sách, nhấn "Xem chi tiết" tại CB2025101.<br>2. Lần lượt mở 7 tab. | Nhân sự: `CB2025101` | Màn hình chi tiết ở chế độ chỉ đọc. Đủ 7 tab với nội dung: "Thông tin chung" (Mã cán bộ, lý lịch, liên hệ, gia đình, ảnh chân dung); "Trình độ & Chức danh" (2 bằng cấp, 1 chứng chỉ, PGS, Trưởng khoa, Khoa CNTT); "Thông tin Đảng/ Đoàn"; "Lương & Phụ cấp" (ngạch, bậc, hệ số lương, ngân hàng); "Hợp đồng" (1 HĐ "Còn hiệu lực"); "Khen thưởng/Kỷ luật" (1 khen thưởng, 1 kỷ luật); "Công tác". Dữ liệu khớp với dữ liệu đã lưu. | Positive |
| **TC_UC1.35_02** | Kiểm tra chế độ chỉ đọc | Ca sử dụng – luồng chính (bước 2) | Như TC_UC1.35_01. | 1. Mở chi tiết CB2025101.<br>2. Thử nhấp và gõ vào các giá trị ở từng tab.<br>3. Tìm nút "Lưu" trên màn hình chi tiết. | — | Không có ô nào nhập được; không có nút "Lưu" trên màn hình xem chi tiết. | Positive |
| **TC_UC1.35_03** | Vai trò khác xem chi tiết hồ sơ | EP (R3), EP yếu (dòng 3) | Đăng nhập vai trò Quản trị viên. | 1. Truy cập trực tiếp URL chi tiết của CB2025105. | URL: `/ho-so/CB2025105` | *(Giả định theo tác nhân chính.)* Bị từ chối truy cập, không trả về dữ liệu hồ sơ. | Negative / Security |
| **TC_UC1.35_04** | Phòng TCKT chỉ được xem, không có chức năng thay đổi | EP (R2), Phân quyền | Đăng nhập vai trò Phòng TCKT. | 1. Mở chi tiết CB2025102.<br>2. Tìm các nút "Sửa", "Đánh dấu thôi việc", thao tác hợp đồng.<br>3. Gửi trực tiếp yêu cầu cập nhật SĐT của CB2025102 tới API sửa hồ sơ. | SĐT gửi lên: `0900000000` | Xem được chi tiết ở chế độ chỉ đọc; không có nút thay đổi dữ liệu (Phòng TCKT không phải tác nhân của UC 1.31 – 1.33); yêu cầu ở bước 3 bị từ chối, SĐT vẫn `0987654321`. | Negative / Security |
| **TC_UC1.35_05** | Phòng TCCB xem tab Khen thưởng/Kỷ luật khi cấu hình "Ẩn" | Bảng quyết định (R1) | Đăng nhập vai trò Phòng TCCB. Cấu hình Khen thưởng/Kỷ luật: Ẩn. | 1. Mở chi tiết CB2025101.<br>2. Tìm tab "Khen thưởng/Kỷ luật". | Cấu hình: `Ẩn` | *(Giả định mục b.)* Tab "Khen thưởng/Kỷ luật" hiển thị với 1 khen thưởng và 1 kỷ luật. | Positive |
| **TC_UC1.35_06** | Phòng TCKT xem tab Khen thưởng/Kỷ luật khi cấu hình "Hiện" | Bảng quyết định (R2) | Đăng nhập vai trò Phòng TCKT. Cấu hình: Hiện. | Như TC_UC1.35_05. | Cấu hình: `Hiện` | Tab "Khen thưởng/Kỷ luật" hiển thị. | Positive |
| **TC_UC1.35_07** | Phòng TCKT xem hồ sơ người nước ngoài khi cấu hình "Ẩn" | Bảng quyết định (R3), EP yếu (dòng 2) | Đăng nhập vai trò Phòng TCKT. Cấu hình: Ẩn. | 1. Mở chi tiết CB2025109.<br>2. Xem tab "Thông tin chung", mở file GPLĐ.<br>3. Tìm tab "Khen thưởng/Kỷ luật". | Nhân sự: `CB2025109` | Hiển thị Số Visa, Ngày hết hạn Visa 30/06/2027, Số Hộ chiếu, Ngày hết hạn Hộ chiếu 15/03/2030, Số GPLĐ, Ngày hết hạn GPLĐ 30/06/2027 *(giả định trong tab "Thông tin chung")*; file `gpld_smith.pdf` mở được. Tab "Khen thưởng/Kỷ luật" bị ẩn; truy cập URL của tab này cũng không trả về dữ liệu. | Negative / Security |
| **TC_UC1.35_08** | Phòng TCCB xem hồ sơ người nước ngoài | EP (R1, H2) | Đăng nhập vai trò Phòng TCCB. | 1. Mở chi tiết CB2025109.<br>2. Xem tab "Thông tin chung", mở file GPLĐ. | Nhân sự: `CB2025109` | Hiển thị đủ 6 trường thông tin người nước ngoài và file PDF GPLĐ như TC_UC1.35_07; các tab khác hiển thị bình thường. | Positive |
| **TC_UC1.35_09** | Xem hồ sơ nhân sự đã thôi việc | EP (H3) | Đăng nhập vai trò Phòng TCCB. | 1. Mở chi tiết CB2025105.<br>2. Xem trạng thái làm việc, tab "Trình độ & Chức danh" (đơn vị công tác), tab "Hợp đồng". | Nhân sự: `CB2025105` | Vẫn xem được chi tiết ở chế độ chỉ đọc; trạng thái làm việc "Đã thôi việc"; không có đơn vị công tác; HĐ "Hết hiệu lực". | Positive |
| **TC_UC1.35_10** | Xem hồ sơ "Đang chờ xét", chưa có hợp đồng | EP (H4), EP yếu (dòng 4), Bảng quyết định (R1) | Đăng nhập vai trò Phòng TCCB. Cấu hình: Ẩn. | 1. Mở chi tiết CB2025104.<br>2. Xem tab "Hợp đồng", "Trình độ & Chức danh", "Khen thưởng/Kỷ luật". | Nhân sự: `CB2025104` | Hiển thị "Đang chờ xét", chưa có đơn vị công tác; tab "Hợp đồng" trống, không lỗi *(giả định)*; tab "Khen thưởng/Kỷ luật" vẫn hiển thị (trống) với Phòng TCCB. | Positive |
| **TC_UC1.35_11** | Xem hồ sơ không tồn tại | EP (H5), EP yếu (dòng 5) | Đăng nhập vai trò Phòng TCKT. | 1. Truy cập trực tiếp URL chi tiết với mã không tồn tại. | URL: `/ho-so/CB2099999` | Điều kiện thất bại: không hiển thị được thông tin hồ sơ. *(Giả định)* Thông báo không tìm thấy hồ sơ, không lộ lỗi kỹ thuật, có đường quay lại danh sách. | Negative |
| **TC_UC1.35_12** | Thời gian hiển thị với 1 người dùng | BVA (N = 1, min), Phi chức năng | Đăng nhập vai trò Phòng TCCB; mạng LAN của trường; CB2025101 có ảnh chân dung 800 KB. | 1. Mở công cụ đo thời gian của trình duyệt.<br>2. Nhấn "Xem chi tiết" tại CB2025101.<br>3. Ghi thời gian từ lúc nhấn đến khi màn hình hiển thị hoàn chỉnh; lặp 5 lần. | N = 1 | Cả 5 lần đều không quá 5 giây, hiển thị đủ dữ liệu và ảnh. | Positive |
| **TC_UC1.35_13** | Thời gian hiển thị với 2 và 5 người dùng đồng thời | BVA (min+, nom), Phi chức năng | Công cụ kiểm thử tải (JMeter) với kịch bản đăng nhập Phòng TCCB/TCKT rồi mở chi tiết CB2025101. | 1. Chạy kịch bản với 2 người dùng đồng thời.<br>2. Chạy lại với 5 người dùng đồng thời.<br>3. Ghi thời gian lớn nhất và tỷ lệ lỗi. | N = 2; N = 5 | Mọi yêu cầu đều hiển thị hoàn chỉnh trong không quá 5 giây; tỷ lệ lỗi 0%. | Positive |
| **TC_UC1.35_14** | Thời gian hiển thị với 9 và 10 người dùng đồng thời | BVA (max-, max), Phi chức năng | Như TC_UC1.35_13. | Như TC_UC1.35_13 với 9 rồi 10 người dùng. | N = 9; N = 10 | Mọi yêu cầu (kể cả chậm nhất) không quá 5 giây; tỷ lệ lỗi 0%; dữ liệu mỗi người nhận được đúng hồ sơ đã mở. | Positive |
| **TC_UC1.35_15** | 11 người dùng đồng thời (vượt mức yêu cầu) | BVA (max+), Phi chức năng | Như TC_UC1.35_13. | Như TC_UC1.35_13 với 11 người dùng. | N = 11 | Ghi nhận thời gian để tham khảo (yêu cầu đặc biệt chỉ áp dụng khi không quá 10 người). *(Giả định)* Hệ thống không lỗi, mọi người dùng vẫn nhận đúng dữ liệu. | Negative |
| **TC_UC1.35_16** | Dữ liệu có ký tự đặc biệt và mã script | Đoán lỗi (an toàn hiển thị) | Đăng nhập vai trò Phòng TCKT. Hồ sơ CB2025106 có Địa chỉ `<img src=x onerror=alert(1)>` và Quá trình công tác `Công ty "A&B" <Hà Nội>`. | 1. Mở chi tiết CB2025106.<br>2. Xem tab "Thông tin chung" và "Công tác". | Như điều kiện tiên quyết | Chuỗi hiển thị nguyên văn như văn bản; không thực thi script; bố cục không bị vỡ. | Negative / Security |

**g) Ghi chú điểm đặc tả chưa thống nhất**

- Tab "Thông tin chung" không liệt kê thông tin người nước ngoài (Visa, Hộ chiếu, GPLĐ) và các số MST, BHXH, BHYT dù UC 1.31 có nhập các trường này.
- Quy tắc kết hợp "cấu hình ẩn/hiện" và "vai trò" cho tab Khen thưởng/Kỷ luật chưa rõ; "UC 4.37" không có trong báo cáo này.
- Yêu cầu 5 giây chưa nêu điều kiện đo (mạng, dung lượng ảnh/file, cách tính "hiển thị hoàn chỉnh").

