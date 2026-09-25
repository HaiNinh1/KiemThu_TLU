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
*Kỹ thuật áp dụng: Phân vùng tương đương (EP) yếu/mạnh, Phân tích giá trị biên (BVA) và giá trị đặc biệt, Kiểm thử dựa trên kinh nghiệm*

**a) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Trạng thái đơn vị | V1: "Đang hoạt động" | N1: "Giải thể"; N2: "Sáp nhập" |
| Trạng thái làm việc của nhân sự (luồng chính) | V2: "Đang chờ xét" | N3: "Đã thôi việc" |
| Trạng thái làm việc của nhân sự (luồng A1) | V3: "Đang công tác" tại đơn vị khác | — |
| Trạng thái hợp đồng của nhân sự | V4: "Còn hiệu lực"; V5: "Chờ gia hạn" (theo điều kiện tiên quyết) | N4: "Chưa hợp đồng"; N5: "Hết hiệu lực" |
| Ngày bắt đầu | V6: ≥ ngày hiện tại | N6: < ngày hiện tại; N7: Để trống / sai định dạng |
| Chức vụ | V7: Chức vụ quản lý (Trưởng khoa, Phó khoa…); V8: Không chức vụ | — |
| Vai trò người dùng | V9: Phòng TCCB | N8: Vai trò khác (Quản trị viên, Phòng TCKT) |

**b) Số ca kiểm thử theo lớp tương đương yếu / mạnh**

Xét luồng chính với 4 biến có lớp không hợp lệ: Trạng thái đơn vị 3 (V1, N1, N2); Trạng thái làm việc 3 (V2, V3, N3 — V3 "Đang công tác" chỉ hợp lệ ở luồng A1, không có trong danh sách của luồng chính); Trạng thái hợp đồng 4 (V4, V5, N4, N5); Ngày bắt đầu 3 (V6, N6, N7).

→ **Yếu** = max(3, 3, 4, 3) = **4 ca**; **Mạnh** = 3 × 3 × 4 × 3 = **108 ca**.

*Lớp tương đương yếu:*

| TT | Đơn vị | Làm việc | Hợp đồng | Ngày bắt đầu | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V2 | V4 | V6 | Bổ nhiệm thành công | TC_UC1.38_01 |
| 2 | N1 | V3 | V5 | N6 | E2 — từ chối (kiểm tra đơn vị ở bước 1) | TC_UC1.38_11 |
| 3 | N2 | N3 | N4 | N7 | E2 — từ chối | TC_UC1.38_12 |
| 4 | V1 | V2 | N5 | V6 | Nhân sự không có trong danh sách chọn | TC_UC1.38_06 |

*Lớp tương đương mạnh* (108 ca; Đơn vị đổi chậm nhất, Ngày bắt đầu đổi nhanh nhất):

| TT | Đơn vị | Làm việc | Hợp đồng | Ngày bắt đầu | Kết quả mong đợi |
| :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | V1 | V2 | V4 | V6 | Bổ nhiệm thành công |
| 2 | V1 | V2 | V4 | N6 | E1 — yêu cầu nhập lại |
| 3 | V1 | V2 | V4 | N7 | Yêu cầu nhập lại |
| 4 | V1 | V2 | V5 | V6 | Bổ nhiệm thành công (theo điều kiện tiên quyết — xem mục e) |
| 5 | V1 | V2 | V5 | N6 | E1 |
| 6 | V1 | V2 | V5 | N7 | Yêu cầu nhập lại |
| 7 | V1 | V2 | N4 | V6 | Không có trong danh sách chọn |
| 8 | V1 | V2 | N4 | N6 | Không có trong danh sách chọn |
| … | … | … | … | … | … |
| 108 | N2 | N3 | N5 | N7 | E2 |

72 ca có N1/N2 đều cho E2. Trong 36 ca có V1, ca nào có V3, N3, N4 hoặc N5 thì nhân sự không xuất hiện trong danh sách; các ca còn lại quyết định bởi Ngày bắt đầu. Các lớp bị che ở bảng yếu (V5, N6, N7) được phủ riêng bởi TC_UC1.38_04, 05, 07.

**c) Phân tích giá trị biên cho Ngày bắt đầu**

Ràng buộc: Ngày bắt đầu ≥ ngày hiện tại (D). Có n = 1 biến: biên thường cần 4n + 1 = 5 giá trị (min, min+, nom, max-, max), biên mạnh cần 6n = 6 giá trị (thêm min-, max+). Đặc tả không quy định giới hạn trên (biên mở). Nhóm chọn không giả định giới hạn trên để không thêm ràng buộc ngoài đặc tả, nên chỉ xét biên dưới và một giá trị giữa miền; nếu sau này bổ sung giới hạn trên (ví dụ tối đa 1 năm) thì thêm các giá trị max-, max, max+. Vì vậy biên thường còn 3 giá trị (min, min+, nom) và biên mạnh còn 4 giá trị (min-, min, min+, nom). Ví dụ với D = 25/09/2026:

| Giá trị biên | Ngày bắt đầu | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- |
| min- (D − 1) | `24/09/2026` | Từ chối, yêu cầu nhập lại (E1) | TC_UC1.38_04 |
| min (D) | `25/09/2026` | Chấp nhận | TC_UC1.38_01 |
| min+ (D + 1) | `26/09/2026` | Chấp nhận | TC_UC1.38_02 |
| nom (D + 30) | `25/10/2026` | Chấp nhận | TC_UC1.38_03 |

*Giá trị đặc biệt*:

| Giá trị | Ý nghĩa | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- |
| `31/12/2026` | Ngày cuối năm (sau D) | Chấp nhận | TC_UC1.38_14 |
| `29/02/2028` | 29/02 năm nhuận (sau D) | Chấp nhận | TC_UC1.38_14 |
| `29/02/2027` | 29/02 năm không nhuận | Yêu cầu nhập lại | TC_UC1.38_05 |
| `31/09/2026` | Ngày 31 của tháng chỉ có 30 ngày | Yêu cầu nhập lại | TC_UC1.38_05 |

*Không áp dụng:* bảng quyết định — các điều kiện (trạng thái đơn vị, trạng thái nhân sự, ngày) được kiểm tra tuần tự và đã thể hiện trong bảng EP mạnh. Chuyển trạng thái của nhân sự được trình bày ở UC 1.39, mục (a).

**Giả định:** ngày hiện tại D = 25/09/2026; không có giới hạn trên cho Ngày bắt đầu.

**d) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.38_01** | Bổ nhiệm nhân sự chưa công tác, Ngày bắt đầu = ngày hiện tại | BVA (min), EP (V1, V2, V4, V8, V9) | Đăng nhập vai trò Phòng TCCB. "Khoa CNTT" đang hoạt động. Nhân sự "Nguyễn Văn An" (CB2026001): "Đang chờ xét", HĐ "Còn hiệu lực". Ngày hiện tại 25/09/2026. | 1. Truy cập "Khoa CNTT" trong cơ cấu tổ chức.<br>2. Chọn bổ nhiệm nhân sự chưa công tác.<br>3. Chọn "Nguyễn Văn An", nhập Chức vụ, Ngày bắt đầu.<br>4. Xác nhận bổ nhiệm. | Nhân sự: `CB2026001`<br>Chức vụ: `Không chức vụ`<br>Ngày bắt đầu: `25/09/2026` | Thông báo thành công. "Nguyễn Văn An" xuất hiện trong danh sách nhân sự "Khoa CNTT" với đúng chức vụ và ngày bắt đầu; trạng thái làm việc chuyển "Đang công tác". | Positive |
| **TC_UC1.38_02** | Ngày bắt đầu = ngày hiện tại + 1 | BVA (min+) | Như TC_UC1.38_01 với nhân sự "Trần Thị Bình" (CB2026002). | Như TC_UC1.38_01. | Nhân sự: `CB2026002`<br>Ngày bắt đầu: `26/09/2026` | Bổ nhiệm thành công, trạng thái làm việc chuyển "Đang công tác". | Positive |
| **TC_UC1.38_03** | Ngày bắt đầu là một ngày trong tương lai (giá trị giữa miền) | BVA (nom) | Như TC_UC1.38_01 với nhân sự "Lê Văn Cường" (CB2026003). | Như TC_UC1.38_01. | Nhân sự: `CB2026003`<br>Ngày bắt đầu: `25/10/2026` | Bổ nhiệm thành công với ngày bắt đầu 25/10/2026. | Positive |
| **TC_UC1.38_04** | Ngày bắt đầu = ngày hiện tại − 1 | BVA (min-), EP (N6) | Như TC_UC1.38_01 với nhân sự "Phạm Thị Dung" (CB2026004). | Như TC_UC1.38_01. | Nhân sự: `CB2026004`<br>Ngày bắt đầu: `24/09/2026` | Hệ thống yêu cầu nhập lại Ngày bắt đầu, không lưu dữ liệu (E1). Nhân sự vẫn "Đang chờ xét", không có trong danh sách đơn vị. | Negative |
| **TC_UC1.38_05** | Ngày bắt đầu bỏ trống hoặc sai định dạng | EP (N7), đoán lỗi | Như TC_UC1.38_04. | 1. Lần lượt nhập Ngày bắt đầu không hợp lệ.<br>2. Xác nhận bổ nhiệm. | Lần 1: *(trống)*<br>Lần 2: `31/09/2026` (ngày không tồn tại)<br>Lần 3: `29/02/2027` (năm không nhuận)<br>Lần 4: `abc` | Mỗi lần đều yêu cầu nhập lại, không lưu dữ liệu. | Negative |
| **TC_UC1.38_06** | Danh sách chọn chỉ hiển thị nhân sự đủ điều kiện | EP (N3, N4, N5) | Tồn tại các nhân sự: A ("Đang chờ xét", "Còn hiệu lực"); B ("Đang chờ xét", "Chưa hợp đồng"); C ("Đang chờ xét", "Hết hiệu lực"); D ("Đã thôi việc"); E ("Đang công tác"). | 1. Truy cập "Khoa CNTT".<br>2. Chọn bổ nhiệm nhân sự chưa công tác.<br>3. Quan sát danh sách nhân sự. | Nhân sự A, B, C, D, E | Danh sách chỉ có nhân sự A; không có B, C, D, E. | Negative |
| **TC_UC1.38_07** | Bổ nhiệm nhân sự có HĐ "Chờ gia hạn" | EP (V5) | Nhân sự F: "Đang chờ xét", HĐ "Chờ gia hạn". | 1. Truy cập "Khoa CNTT", chọn bổ nhiệm nhân sự chưa công tác.<br>2. Tìm nhân sự F trong danh sách và bổ nhiệm. | Nhân sự: `F`<br>Ngày bắt đầu: `25/09/2026` | Theo điều kiện tiên quyết, nhân sự F được hiển thị và bổ nhiệm thành công. *(Lưu ý: bước 3 luồng chính chỉ nêu "Còn hiệu lực" — xem ghi chú mục e.)* | Positive |
| **TC_UC1.38_08** | Bổ nhiệm với chức vụ quản lý | EP (V7) | Như TC_UC1.38_01; "Khoa CNTT" chưa có Trưởng khoa. | 1. Bổ nhiệm nhân sự đủ điều kiện với chức vụ quản lý.<br>2. Mở chi tiết "Khoa CNTT" (UC 1.11), xem tab "Nhân sự" và "Lịch sử". | Chức vụ: `Trưởng khoa`<br>Ngày bắt đầu: `25/09/2026` | Bổ nhiệm thành công; tab Nhân sự hiển thị chức vụ "Trưởng khoa"; tab Lịch sử ghi nhận sự kiện bổ nhiệm. | Positive |
| **TC_UC1.38_09** | Điều chuyển nhân sự đang công tác từ đơn vị khác (A1) | EP (V3) | "Trần Văn Hùng" đang công tác tại "Khoa Kinh tế", HĐ "Còn hiệu lực". "Khoa CNTT" đang hoạt động. | 1. Truy cập "Khoa CNTT".<br>2. Chọn bổ nhiệm nhân sự đang công tác tại đơn vị khác.<br>3. Chọn đơn vị "Khoa Kinh tế", chọn "Trần Văn Hùng".<br>4. Nhập Chức vụ, Ngày bắt đầu, xác nhận. | Đơn vị nguồn: `Khoa Kinh tế`<br>Chức vụ: `Không chức vụ`<br>Ngày bắt đầu: `01/10/2026` | Thông báo thành công. "Trần Văn Hùng" bị gỡ khỏi danh sách "Khoa Kinh tế" và có trong danh sách "Khoa CNTT"; trạng thái làm việc vẫn "Đang công tác". | Positive |
| **TC_UC1.38_10** | Điều chuyển (A1) với Ngày bắt đầu trong quá khứ | BVA (min-), EP (N6) | Như TC_UC1.38_09. | Như TC_UC1.38_09 với ngày bắt đầu không hợp lệ. | Ngày bắt đầu: `24/09/2026` | Yêu cầu nhập lại, không lưu (E1). "Trần Văn Hùng" vẫn thuộc "Khoa Kinh tế". | Negative |
| **TC_UC1.38_11** | Bổ nhiệm vào đơn vị đã "Giải thể" | EP (N1), chuyển trạng thái không hợp lệ | "Trung tâm Tin học" ở trạng thái "Giải thể". | 1. Truy cập "Trung tâm Tin học".<br>2. Chọn chức năng bổ nhiệm. | Đơn vị: `Trung tâm Tin học` | Thông báo từ chối, không cho phép tiếp tục bổ nhiệm (E2). | Negative |
| **TC_UC1.38_12** | Bổ nhiệm vào đơn vị đã "Sáp nhập" | EP (N2), chuyển trạng thái không hợp lệ | "Phòng Quản trị" ở trạng thái "Sáp nhập". | 1. Truy cập "Phòng Quản trị".<br>2. Chọn chức năng bổ nhiệm. | Đơn vị: `Phòng Quản trị` | Thông báo từ chối, không cho phép tiếp tục bổ nhiệm (E2). | Negative |
| **TC_UC1.38_13** | Người dùng không thuộc Phòng TCCB | EP (N8) | Đăng nhập vai trò Phòng TCKT. | 1. Truy cập "Khoa CNTT" (hoặc URL chức năng bổ nhiệm). | Tài khoản: vai trò `Phòng TCKT` | Không hiển thị chức năng bổ nhiệm; truy cập URL trực tiếp bị từ chối. | Negative / Security |
| **TC_UC1.38_14** | Ngày bắt đầu là giá trị đặc biệt hợp lệ | Giá trị đặc biệt | Như TC_UC1.38_01 (hai nhân sự đủ điều kiện khác nhau cho hai lần). | 1. Truy cập "Khoa CNTT", chọn bổ nhiệm nhân sự chưa công tác.<br>2. Lần lượt nhập Ngày bắt đầu là các giá trị đặc biệt.<br>3. Xác nhận bổ nhiệm. | Lần 1: `31/12/2026`<br>Lần 2: `29/02/2028` (năm nhuận) | Cả hai lần đều bổ nhiệm thành công với đúng ngày bắt đầu đã nhập. | Positive |

**e) Ghi chú điểm đặc tả chưa thống nhất (phát hiện khi thiết kế ca kiểm thử)**

- Điều kiện tiên quyết cho phép nhân sự có HĐ "Còn hiệu lực" **hoặc "Chờ gia hạn"**, nhưng bước 3 của luồng chính chỉ hiển thị nhân sự có HĐ "Còn hiệu lực". TC_UC1.38_07 được thiết kế để làm rõ điểm này; kết quả mong đợi đang lấy theo điều kiện tiên quyết.
- Đặc tả chưa quy định trường hợp đơn vị đã có người giữ chức vụ quản lý (ví dụ đã có Trưởng khoa) mà tiếp tục bổ nhiệm người khác vào cùng chức vụ. Cần bổ sung quy tắc nghiệp vụ trước khi thiết kế ca kiểm thử cho trường hợp này.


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
*Kỹ thuật áp dụng: Sơ đồ chuyển trạng thái (State Transition), Phân vùng tương đương (EP) yếu/mạnh*

**a) Sơ đồ chuyển trạng thái làm việc của nhân sự (liên quan UC 1.38, 1.39, 1.10)**

Trạng thái: **N1** Đang chờ xét · **N2** Đang công tác. (Trạng thái "Đã thôi việc" thuộc UC 1.33, ngoài phạm vi phần này.)
Sự kiện: **E1** Bổ nhiệm nhân sự chưa công tác (UC 1.38) · **E2** Điều chuyển từ đơn vị khác (UC 1.38 – A1) · **E3** Bãi nhiệm (UC 1.39) · **E4** Đơn vị bị giải thể (UC 1.10).

| Chuyển | Từ | Sự kiện | Đến | Ca kiểm thử |
| :---: | :---: | :--- | :---: | :--- |
| T1 | N1 | E1 Bổ nhiệm | N2 | TC_UC1.38_01 |
| T2 | N2 | E2 Điều chuyển | N2 (đơn vị mới) | TC_UC1.38_09 |
| T3 | N2 | E3 Bãi nhiệm | N1 | TC_UC1.39_01, 02 |
| T4 | N2 | E4 Đơn vị bị giải thể | N1 | TC_UC1.10_01 |

*Bảng trạng thái* (2 trạng thái × 4 sự kiện = 8 ô):

| Trạng thái / Sự kiện | E1 Bổ nhiệm | E2 Điều chuyển | E3 Bãi nhiệm | E4 Giải thể đơn vị |
| :--- | :---: | :---: | :---: | :---: |
| N1 Đang chờ xét | N2 | – | – | – |
| N2 Đang công tác | – | N2 | N1 | N1 |

4 ô hợp lệ, 4 ô `–`:

| Ô `–` | Ý nghĩa | Cách kiểm thử |
| :--- | :--- | :--- |
| N1 × E2 | Điều chuyển người chưa thuộc đơn vị nào | Không kích hoạt được: danh sách ở A1 chỉ lấy nhân sự của đơn vị nguồn |
| N1 × E3 | Bãi nhiệm người không có trong đơn vị | TC_UC1.39_01 — sau khi bãi nhiệm, nhân sự không còn trong danh sách |
| N1 × E4 | Giải thể đơn vị không ảnh hưởng người chưa công tác | Không kích hoạt được: nhân sự không thuộc đơn vị |
| N2 × E1 | Bổ nhiệm "chưa công tác" cho người đang công tác | TC_UC1.38_06 — nhân sự E không có trong danh sách |

*Mức bao phủ:* **mọi trạng thái** — chuỗi TC_UC1.38_01 → TC_UC1.39_01 → TC_UC1.39_04 trên cùng nhân sự "Nguyễn Văn An" (CB2026001) đi qua N1 → N2 → N1 → N2, phủ 2/2 trạng thái. **Mọi chuyển (0-switch)** — 4 ca ở cột "Ca kiểm thử" phủ 4/4 chuyển.

**b) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Trạng thái đơn vị | V1: "Đang hoạt động" | N1: "Giải thể"; N2: "Sáp nhập" |
| Chức vụ của nhân sự bị bãi nhiệm | V2: Không chức vụ; V3: Chức vụ quản lý | — |
| Thao tác tại hộp thoại xác nhận | V4: Xác nhận | V5: Không xác nhận (hủy) |
| Vai trò người dùng | V6: Phòng TCCB | N3: Vai trò khác (Quản trị viên, Phòng TCKT) |

Số lớp: Trạng thái đơn vị 3 (V1, N1, N2); Chức vụ 2 (V2, V3); Xác nhận 2 (V4, V5). Vai trò là điều kiện tiên quyết, được kiểm thử riêng ở TC_UC1.39_08.

→ **Yếu** = max(3, 2, 2) = **3 ca**; **Mạnh** = 3 × 2 × 2 = **12 ca**.

*Lớp tương đương yếu:*

| TT | Trạng thái đơn vị | Chức vụ | Xác nhận | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V2 | V4 | Bãi nhiệm thành công, nhân sự "Đang chờ xét" | TC_UC1.39_01 |
| 2 | N1 | V3 | V5 | E1 — từ chối | TC_UC1.39_05 |
| 3 | N2 | V2 | V4 | E1 — từ chối | TC_UC1.39_06 |

*Lớp tương đương mạnh* (12 ca, liệt kê đủ):

| TT | Trạng thái đơn vị | Chức vụ | Xác nhận | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V2 | V4 | Bãi nhiệm thành công, nhân sự "Đang chờ xét" | TC_UC1.39_01 |
| 2 | V1 | V2 | V5 | Không thay đổi | TC_UC1.39_03 |
| 3 | V1 | V3 | V4 | Bãi nhiệm thành công, miễn nhiệm chức vụ | TC_UC1.39_02 |
| 4 | V1 | V3 | V5 | Không thay đổi | (tương tự TC_UC1.39_03) |
| 5 | N1 | V2 | V4 | E1 | TC_UC1.39_05 |
| 6 | N1 | V2 | V5 | E1 | TC_UC1.39_05 |
| 7 | N1 | V3 | V4 | E1 | TC_UC1.39_05 |
| 8 | N1 | V3 | V5 | E1 | TC_UC1.39_05 |
| 9 | N2 | V2 | V4 | E1 | TC_UC1.39_06 |
| 10 | N2 | V2 | V5 | E1 | TC_UC1.39_06 |
| 11 | N2 | V3 | V4 | E1 | TC_UC1.39_06 |
| 12 | N2 | V3 | V5 | E1 | TC_UC1.39_06 |

Ca 5 → 12 cho cùng kết quả vì E1 chặn ở bước 3, trước khi có hộp thoại xác nhận.

*Không áp dụng:* giá trị biên (không có đầu vào số/ngày), bảng quyết định (chỉ một điều kiện chặn E1).

**Giả định:** đơn vị ở trạng thái "Giải thể"/"Sáp nhập" bị chặn ngay khi chọn chức năng bãi nhiệm (bước 3), trước hộp thoại xác nhận; bãi nhiệm không làm thay đổi trạng thái hợp đồng của nhân sự (đặc tả không nêu); việc miễn nhiệm chức vụ được ghi vào tab "Lịch sử" của đơn vị (theo UC 1.11).

**c) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.39_01** | Bãi nhiệm nhân sự không giữ chức vụ | EP (V1, V2, V4, V6), chuyển trạng thái | Đăng nhập vai trò Phòng TCCB. "Nguyễn Văn An" đang công tác tại "Khoa CNTT", không chức vụ. | 1. Truy cập "Khoa CNTT".<br>2. Tại dòng "Nguyễn Văn An", chọn chức năng bãi nhiệm.<br>3. Xác nhận thao tác. | Nhân sự: `CB2026001` | "Nguyễn Văn An" bị xóa khỏi danh sách "Khoa CNTT"; trạng thái làm việc chuyển "Đang chờ xét"; không thể bãi nhiệm lại lần nữa vì nhân sự không còn trong danh sách. | Positive |
| **TC_UC1.39_02** | Bãi nhiệm nhân sự giữ chức vụ quản lý | EP (V3), chuyển trạng thái | "Khoa CNTT" có "Lê Thị Hoa" giữ chức vụ "Trưởng khoa". | 1. Truy cập "Khoa CNTT".<br>2. Chọn bãi nhiệm "Lê Thị Hoa", xác nhận.<br>3. Mở chi tiết "Khoa CNTT" (UC 1.11), xem tab "Lịch sử". | Nhân sự: `Lê Thị Hoa` (Trưởng khoa) | Nhân sự được miễn nhiệm chức vụ, bị xóa khỏi danh sách đơn vị, trạng thái "Đang chờ xét". Tab Lịch sử ghi nhận sự kiện miễn nhiệm chức vụ Trưởng khoa. | Positive |
| **TC_UC1.39_03** | Không đồng ý ở hộp thoại xác nhận bãi nhiệm | EP (V5) | Như TC_UC1.39_01. | 1. Chọn bãi nhiệm "Nguyễn Văn An".<br>2. Tại hộp thoại xác nhận, chọn "Hủy". | Nhân sự: `CB2026001` | Không có thay đổi: nhân sự vẫn trong danh sách đơn vị, trạng thái vẫn "Đang công tác". | Negative |
| **TC_UC1.39_04** | Chu trình Bổ nhiệm → Bãi nhiệm → Bổ nhiệm lại | Chuyển trạng thái (chuỗi sự kiện) | "Nguyễn Văn An" đã bị bãi nhiệm ở TC_UC1.39_01 (trạng thái "Đang chờ xét", HĐ "Còn hiệu lực"). | 1. Truy cập "Khoa Kinh tế", chọn bổ nhiệm nhân sự chưa công tác (UC 1.38).<br>2. Kiểm tra "Nguyễn Văn An" có trong danh sách chọn.<br>3. Bổ nhiệm với Ngày bắt đầu = ngày hiện tại. | Nhân sự: `CB2026001`<br>Ngày bắt đầu: `25/09/2026` | "Nguyễn Văn An" xuất hiện trong danh sách chọn và được bổ nhiệm vào "Khoa Kinh tế"; trạng thái trở lại "Đang công tác". | Positive |
| **TC_UC1.39_05** | Bãi nhiệm tại đơn vị đã "Giải thể" | EP (N1), chuyển trạng thái không hợp lệ | "Trung tâm Tin học" ở trạng thái "Giải thể". | 1. Truy cập "Trung tâm Tin học".<br>2. Chọn chức năng bãi nhiệm. | Đơn vị: `Trung tâm Tin học` | Thông báo từ chối, không cho phép thực hiện bãi nhiệm (E1). | Negative |
| **TC_UC1.39_06** | Bãi nhiệm tại đơn vị đã "Sáp nhập" | EP (N2), chuyển trạng thái không hợp lệ | "Phòng Quản trị" ở trạng thái "Sáp nhập". | 1. Truy cập "Phòng Quản trị".<br>2. Chọn chức năng bãi nhiệm. | Đơn vị: `Phòng Quản trị` | Thông báo từ chối, không cho phép thực hiện bãi nhiệm (E1). | Negative |
| **TC_UC1.39_07** | Bãi nhiệm hết chức vụ quản lý rồi giải thể đơn vị | Kiểm thử tích hợp UC 1.39 → UC 1.10 | "Khoa Kinh tế" có "Trưởng khoa" (TC_UC1.10_12 đã bị chặn vì lý do này). | 1. Bãi nhiệm Trưởng khoa của "Khoa Kinh tế" (UC 1.39).<br>2. Thực hiện lại giải thể "Khoa Kinh tế" với dữ liệu hợp lệ (UC 1.10). | Dữ liệu giải thể như TC_UC1.10_01 | Bãi nhiệm thành công; sau đó giải thể "Khoa Kinh tế" thành công, không còn thông báo E4. | Positive |
| **TC_UC1.39_08** | Người dùng không thuộc Phòng TCCB | EP (N3) | Đăng nhập vai trò Quản trị viên. | 1. Truy cập "Khoa CNTT", tìm chức năng bãi nhiệm (hoặc gọi URL trực tiếp). | Tài khoản: vai trò `Quản trị viên` | Không hiển thị chức năng bãi nhiệm; truy cập trực tiếp bị từ chối. | Negative / Security |

**d) Tổng hợp ca kiểm thử hộp đen — Nguyễn Hải Ninh**

| Use case | Kỹ thuật chính | Số ca |
| :--- | :--- | :---: |
| UC 1.8 Tạo mới đơn vị | EP yếu/mạnh, đoán lỗi | 17 |
| UC 1.9 Sửa thông tin đơn vị | EP yếu/mạnh, BVA (độ dài SĐT), giá trị đặc biệt | 12 |
| UC 1.10 Giải thể đơn vị | Bảng quyết định (5 quy tắc), EP, giá trị đặc biệt, chuyển trạng thái đơn vị | 15 |
| UC 1.11 Xem chi tiết đơn vị | EP yếu/mạnh | 10 |
| UC 1.12 Sáp nhập đơn vị | Bảng quyết định (4 quy tắc), EP | 13 |
| UC 1.38 Bổ nhiệm và điều chuyển | EP yếu/mạnh, BVA (ngày bắt đầu), giá trị đặc biệt | 14 |
| UC 1.39 Bãi nhiệm | Chuyển trạng thái nhân sự, EP yếu/mạnh | 8 |
| **Tổng** | | **89** |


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
*Kỹ thuật áp dụng: Phân vùng tương đương (EP) yếu/mạnh, Bảng quyết định (Decision Table), Giá trị đặc biệt cho ngày tháng, Kiểm thử dựa trên kinh nghiệm*

**a) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Nhân sự được nhập (mã và trạng thái làm việc) | M1: Mã tồn tại, "Đang công tác"; M2: Mã tồn tại, "Đang chờ xét" | M3: Mã tồn tại, "Đã thôi việc" (E4); M4: Mã không tồn tại (E1); M5: Để trống hoặc chỉ gồm khoảng trắng |
| Loại đánh giá | L1: Khen thưởng; L2: Kỷ luật | L3: Không chọn |
| Các trường bắt buộc theo loại | F1: Đầy đủ | F2: Thiếu ít nhất một trường (E2) |
| Số tiền thưởng (chỉ với Khen thưởng) | S1: Để trống (trường "nếu có"); S2: Số dương | S3: Số âm; S4: Không phải số |
| Vai trò người dùng | V1: Phòng TCCB | N1: Vai trò khác (Phòng TCKT, Giảng viên) |

Trường bắt buộc theo đặc tả (bước 4): Khen thưởng gồm Loại khen thưởng, Tên khen thưởng, Ngày quyết định, Số quyết định, Nội dung; Kỷ luật gồm Loại kỷ luật, Tên kỷ luật, Ngày quyết định, Lý do, Hình thức xử lý.

Xét ba biến chính: Nhân sự 5 lớp (M1 → M5); Loại đánh giá 3 lớp (L1, L2, L3); Trường bắt buộc 2 lớp (F1, F2). Số tiền thưởng chỉ có ở Khen thưởng nên xét riêng; vai trò kiểm thử riêng ở TC_UC1.40_19.

→ **Yếu** = max(5, 3, 2) = **5 ca**; **Mạnh** = 5 × 3 × 2 = **30 ca**.

*Lớp tương đương yếu:*

| TT | Nhân sự | Loại đánh giá | Trường bắt buộc | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | M1 | L1 | F1 | Ghi nhận thành công | TC_UC1.40_01 |
| 2 | M2 | L2 | F2 | E2 — từ chối lưu, thông báo lỗi | TC_UC1.40_06 |
| 3 | M3 | L3 | F1 | E4 — "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." | TC_UC1.40_09 |
| 4 | M4 | L1 | F2 | E1 — từ chối tiếp tục tạo bản đánh giá | TC_UC1.40_07 |
| 5 | M5 | L2 | F1 | Yêu cầu nhập mã nhân sự, không cho tiếp tục *(giả định)* | TC_UC1.40_08 |

*Lớp tương đương mạnh* (30 ca, liệt kê đủ; Nhân sự đổi chậm nhất, Trường bắt buộc đổi nhanh nhất):

| TT | Nhân sự | Loại đánh giá | Trường bắt buộc | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | M1 | L1 | F1 | Ghi nhận thành công | TC_UC1.40_01 |
| 2 | M1 | L1 | F2 | E2 | TC_UC1.40_05 |
| 3 | M1 | L2 | F1 | Ghi nhận thành công | (tương tự TC_UC1.40_03) |
| 4 | M1 | L2 | F2 | E2 | (tương tự TC_UC1.40_06) |
| 5 | M1 | L3 | F1 | Không hiển thị giao diện nhập liệu *(giả định)* | TC_UC1.40_12 |
| 6 | M1 | L3 | F2 | Không hiển thị giao diện nhập liệu *(giả định)* | TC_UC1.40_12 |
| 7 | M2 | L1 | F1 | Ghi nhận thành công | TC_UC1.40_02 |
| 8 | M2 | L1 | F2 | E2 | (tương tự TC_UC1.40_05) |
| 9 | M2 | L2 | F1 | Ghi nhận thành công | TC_UC1.40_03 |
| 10 | M2 | L2 | F2 | E2 | TC_UC1.40_06 |
| 11 | M2 | L3 | F1 | Không hiển thị giao diện nhập liệu *(giả định)* | (tương tự TC_UC1.40_12) |
| 12 | M2 | L3 | F2 | Không hiển thị giao diện nhập liệu *(giả định)* | (tương tự TC_UC1.40_12) |
| 13 | M3 | L1 | F1 | E4 | TC_UC1.40_09 |
| 14 | M3 | L1 | F2 | E4 | TC_UC1.40_09 |
| 15 | M3 | L2 | F1 | E4 | TC_UC1.40_10 |
| 16 | M3 | L2 | F2 | E4 | TC_UC1.40_10 |
| 17 | M3 | L3 | F1 | E4 | TC_UC1.40_09 |
| 18 | M3 | L3 | F2 | E4 | TC_UC1.40_09 |
| 19 | M4 | L1 | F1 | E1 | TC_UC1.40_07 |
| 20 | M4 | L1 | F2 | E1 | TC_UC1.40_07 |
| 21 | M4 | L2 | F1 | E1 | TC_UC1.40_07 |
| 22 | M4 | L2 | F2 | E1 | TC_UC1.40_07 |
| 23 | M4 | L3 | F1 | E1 | TC_UC1.40_07 |
| 24 | M4 | L3 | F2 | E1 | TC_UC1.40_07 |
| 25 | M5 | L1 | F1 | Yêu cầu nhập mã *(giả định)* | TC_UC1.40_08 |
| 26 | M5 | L1 | F2 | Yêu cầu nhập mã *(giả định)* | TC_UC1.40_08 |
| 27 | M5 | L2 | F1 | Yêu cầu nhập mã *(giả định)* | TC_UC1.40_08 |
| 28 | M5 | L2 | F2 | Yêu cầu nhập mã *(giả định)* | TC_UC1.40_08 |
| 29 | M5 | L3 | F1 | Yêu cầu nhập mã *(giả định)* | TC_UC1.40_08 |
| 30 | M5 | L3 | F2 | Yêu cầu nhập mã *(giả định)* | TC_UC1.40_08 |

Tổng hợp: 4 ca thành công, 4 ca E2, 4 ca không hiển thị giao diện nhập, 6 ca E4, 6 ca E1, 6 ca yêu cầu nhập mã. Kiểm tra: 4 + 4 + 4 + 6 + 6 + 6 = 30 ✓. Ca 13 → 30 cho cùng kết quả trong mỗi nhóm vì E1, E4 được kiểm tra tại bước 3, trước khi nhập các trường chi tiết.

*Số tiền thưởng* là một biến riêng với 4 lớp nên yếu = mạnh = **4 ca**: S1 (TC_UC1.40_02), S2 (TC_UC1.40_01), S3 và S4 (TC_UC1.40_13).

**b) Bảng quyết định**

Điều kiện:

- **C1:** Mã nhân sự tồn tại (bước 3).
- **C2:** Nhân sự không ở trạng thái làm việc "Đã thôi việc" (bước 3).
- **C3:** Các trường thông tin bắt buộc theo loại đánh giá đầy đủ (bước 6).

Hành động:

- **H1:** Từ chối tiếp tục tạo bản đánh giá (E1).
- **H2:** Từ chối ghi nhận, hiển thị "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." (E4).
- **H3:** Từ chối lưu thông tin và thông báo lỗi (E2).
- **H4:** Lưu dữ liệu, đẩy vào hồ sơ cá nhân, ghi lịch sử thay đổi, thông báo thành công (bước 7).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1: Mã nhân sự tồn tại | F | T | T | T |
| C2: Nhân sự chưa thôi việc | – | F | T | T |
| C3: Trường bắt buộc đầy đủ | – | – | F | T |
| H1: Từ chối tạo bản đánh giá (E1) | X | | | |
| H2: Thông báo nhân sự đã thôi việc (E4) | | X | | |
| H3: Từ chối lưu, thông báo lỗi (E2) | | | X | |
| H4: Ghi nhận thành công | | | | X |
| Ca kiểm thử tương ứng | TC_UC1.40_07, TC_UC1.40_15 | TC_UC1.40_09, TC_UC1.40_10 | TC_UC1.40_05, TC_UC1.40_06 | TC_UC1.40_01 → TC_UC1.40_04 |

*Kiểm tra đầy đủ* (mỗi `–` tính ×2): R1 = 2² = 4, R2 = 2¹ = 2, R3 = 1, R4 = 1. Tổng = 4 + 2 + 1 + 1 = 8 = 2³ ✓. *Nhất quán:* không có hai cột cùng khớp một tổ hợp. C2 chỉ xét được khi C1 đúng (mã không tồn tại thì không có trạng thái làm việc), nên R1 đặt `–` cho C2.

**c) Trạng thái làm việc của nhân sự**

Điều kiện chặn E4 phụ thuộc trạng thái làm việc. Trong ba trạng thái "Đang chờ xét", "Đang công tác", "Đã thôi việc" (chuyển trạng thái giữa hai trạng thái đầu đã được trình bày ở UC 1.39, mục a), chỉ trạng thái "Đã thôi việc" bị chặn. Nhân sự có thể vào trạng thái này qua UC 1.33 (đánh dấu thôi việc) hoặc UC 1.34 (thôi việc tự động). TC_UC1.40_10 kiểm tra đúng thời điểm chuyển: ghi nhận được trước khi thôi việc và bị chặn ngay sau khi thôi việc.

*Giá trị đặc biệt cho Ngày quyết định* (đặc tả không giới hạn khoảng ngày nên không có biên để áp dụng giá trị biên):

| Giá trị | Ý nghĩa | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- |
| `29/02/2024` | 29/02 năm nhuận | Chấp nhận | TC_UC1.40_14 |
| `29/02/2027` | 29/02 năm không nhuận | Từ chối lưu *(giả định)* | TC_UC1.40_14 |
| `31/09/2026` | Ngày 31 của tháng chỉ có 30 ngày | Từ chối lưu *(giả định)* | TC_UC1.40_14 |
| `26/09/2026` | Ngày sau ngày hiện tại | Chấp nhận theo đặc tả (bước 6 chỉ kiểm tra đầy đủ); ghi vào mục e | TC_UC1.40_14 |

*Không áp dụng:* giá trị biên — Ngày quyết định và Số tiền thưởng không có khoảng giá trị trong đặc tả.

**Giả định:** ngày hiện tại D = 25/09/2026; mã nhân sự để trống thì hệ thống yêu cầu nhập, không cho tiếp tục; không chọn loại đánh giá thì không hiển thị giao diện nhập liệu; Ngày quyết định sai định dạng hoặc không tồn tại, Số tiền thưởng âm hoặc không phải số bị từ chối lưu như E2; người dùng không thuộc Phòng TCCB không truy cập được chức năng.

Dữ liệu nhân sự: CB2026001 Nguyễn Văn An ("Đang công tác"); CB2026002 Trần Thị Bình ("Đang chờ xét"); CB2026099 Nguyễn Văn Hậu ("Đã thôi việc"); CB2026005 Hoàng Văn Em ("Đang công tác", dùng cho TC_UC1.40_10).

**d) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.40_01** | Ghi nhận Khen thưởng đầy đủ, có số tiền thưởng | EP (M1, L1, F1, S2, V1), bảng quyết định (R4) | Đăng nhập vai trò Phòng TCCB. CB2026001 "Đang công tác". | 1. Chọn "Thêm đánh giá khen thưởng hoặc kỷ luật".<br>2. Nhập mã nhân sự, chọn loại "Khen thưởng".<br>3. Nhập các trường, nhấn "Lưu".<br>4. Mở tab "Khen thưởng/Kỷ luật" của CB2026001 (UC 1.41). | Mã: `CB2026001`<br>Loại khen thưởng: `Giấy khen`<br>Tên: `Giấy khen hoàn thành xuất sắc nhiệm vụ năm học 2025-2026`<br>Ngày QĐ: `15/09/2026`<br>Số QĐ: `210/QĐ-ĐHTL`<br>Nội dung: `Hoàn thành xuất sắc nhiệm vụ giảng dạy`<br>Số tiền: `2000000` | Thông báo thành công. Bản ghi xuất hiện trong hồ sơ CB2026001 với đúng dữ liệu đã nhập; lịch sử thay đổi được ghi lại. | Positive |
| **TC_UC1.40_02** | Ghi nhận Khen thưởng không nhập số tiền thưởng | EP (M2, L1, S1) | CB2026002 "Đang chờ xét". | Như TC_UC1.40_01, để trống Số tiền thưởng. | Mã: `CB2026002`<br>Loại khen thưởng: `Giấy khen`<br>Tên: `Giấy khen phong trào thi đua`<br>Ngày QĐ: `10/09/2026`<br>Số QĐ: `205/QĐ-ĐHTL`<br>Nội dung: `Tích cực trong phong trào thi đua`<br>Số tiền: *(trống)* | Ghi nhận thành công vì Số tiền thưởng là trường "nếu có". | Positive |
| **TC_UC1.40_03** | Ghi nhận Kỷ luật đầy đủ | EP (M2, L2, F1), bảng quyết định (R4) | CB2026002 "Đang chờ xét". | 1. Chọn "Thêm đánh giá khen thưởng hoặc kỷ luật".<br>2. Nhập mã, chọn loại "Kỷ luật".<br>3. Nhập các trường, nhấn "Lưu". | Mã: `CB2026002`<br>Loại kỷ luật: `Kỷ luật lao động`<br>Tên: `Vi phạm nội quy giờ giấc`<br>Ngày QĐ: `20/09/2026`<br>Lý do: `Nghỉ không phép 3 ngày`<br>Hình thức xử lý: `Khiển trách` | Thông báo thành công; bản ghi Kỷ luật được lưu vào hồ sơ CB2026002, lịch sử thay đổi được ghi lại. | Positive |
| **TC_UC1.40_04** | Giao diện nhập liệu thay đổi theo loại đánh giá | EP (L1, L2) | Như TC_UC1.40_01. | 1. Nhập mã CB2026001, chọn "Khen thưởng", quan sát các trường.<br>2. Đổi sang "Kỷ luật", quan sát các trường. | Mã: `CB2026001` | Khen thưởng: hiển thị Loại khen thưởng, Tên khen thưởng, Ngày quyết định, Số quyết định, Nội dung, Số tiền thưởng. Kỷ luật: hiển thị Loại kỷ luật, Tên kỷ luật, Ngày quyết định, Lý do, Hình thức xử lý; không còn Số tiền thưởng (bước 4). | Positive |
| **TC_UC1.40_05** | Khen thưởng thiếu trường bắt buộc | EP (F2), bảng quyết định (R3) | Như TC_UC1.40_01. | 1. Nhập mã CB2026001, chọn "Khen thưởng".<br>2. Lần lượt để trống từng trường, các trường khác như TC_UC1.40_01, nhấn "Lưu". | Lần 1: Tên khen thưởng *(trống)*<br>Lần 2: Số quyết định *(trống)*<br>Lần 3: Ngày quyết định *(trống)*<br>Lần 4: Nội dung *(trống)* | Mỗi lần hệ thống đều từ chối lưu thông tin và thông báo lỗi (E2); không có bản ghi mới. | Negative |
| **TC_UC1.40_06** | Kỷ luật thiếu trường bắt buộc | EP (M2, L2, F2), bảng quyết định (R3) | CB2026002 "Đang chờ xét". | 1. Nhập mã CB2026002, chọn "Kỷ luật".<br>2. Lần lượt để trống từng trường, các trường khác như TC_UC1.40_03, nhấn "Lưu". | Lần 1: Lý do *(trống)*<br>Lần 2: Hình thức xử lý *(trống)*<br>Lần 3: Tên kỷ luật *(trống)* | Mỗi lần đều từ chối lưu và thông báo lỗi (E2); không có bản ghi mới. | Negative |
| **TC_UC1.40_07** | Mã nhân sự không tồn tại | EP (M4), bảng quyết định (R1) | Đăng nhập vai trò Phòng TCCB. | 1. Chọn "Thêm đánh giá khen thưởng hoặc kỷ luật".<br>2. Nhập mã không tồn tại, chọn "Khen thưởng". | Mã: `CB9999999` | Hệ thống phát hiện mã không tồn tại và từ chối tiếp tục tạo bản đánh giá (E1); không hiển thị giao diện nhập liệu. | Negative |
| **TC_UC1.40_08** | Mã nhân sự để trống | EP (M5) | Như TC_UC1.40_07. | 1. Để trống mã (lần 2 nhập toàn khoảng trắng), chọn "Kỷ luật". | Lần 1: *(trống)*<br>Lần 2: `␣␣␣` | Hệ thống yêu cầu nhập mã nhân sự, không cho tiếp tục *(giả định)*. | Negative |
| **TC_UC1.40_09** | Nhân sự đã thôi việc | EP (M3), bảng quyết định (R2) | CB2026099 "Đã thôi việc". | 1. Chọn "Thêm đánh giá khen thưởng hoặc kỷ luật".<br>2. Nhập mã CB2026099, chọn "Khen thưởng". | Mã: `CB2026099` | Hệ thống từ chối ghi nhận và hiển thị: "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." (E4). | Negative |
| **TC_UC1.40_10** | Ghi nhận trước và sau khi nhân sự chuyển sang "Đã thôi việc" | Chuyển trạng thái làm việc, bảng quyết định (R4 rồi R2) | CB2026005 "Đang công tác", không giữ chức vụ quản lý, không còn HĐ hiệu lực. | 1. Ghi nhận Kỷ luật cho CB2026005 với dữ liệu hợp lệ.<br>2. Đánh dấu thôi việc CB2026005 (UC 1.33).<br>3. Ghi nhận thêm một Kỷ luật cho CB2026005. | Mã: `CB2026005`<br>Loại kỷ luật: `Kỷ luật lao động`<br>Tên: `Vi phạm quy trình`<br>Ngày QĐ: `18/09/2026`<br>Lý do: `Không tuân thủ quy trình`<br>Hình thức xử lý: `Khiển trách` | Bước 1: ghi nhận thành công. Bước 3: bị từ chối, hiển thị "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." (E4). Bản ghi ở bước 1 vẫn còn trong hồ sơ. | Negative |
| **TC_UC1.40_11** | Hủy thao tác tại bước nhập mã (E3) | Luồng E3 | Như TC_UC1.40_01. | 1. Chọn "Thêm đánh giá khen thưởng hoặc kỷ luật".<br>2. Tại màn hình yêu cầu nhập mã, chọn "Hủy". | Mã: `CB2026001` (đã gõ, chưa lưu) | Quay lại màn hình danh sách nhân sự (E3); không có bản ghi đánh giá mới. | Negative |
| **TC_UC1.40_12** | Không chọn loại đánh giá | EP (L3) | Như TC_UC1.40_01. | 1. Nhập mã CB2026001, không chọn loại đánh giá.<br>2. Thử tiếp tục hoặc nhấn "Lưu". | Mã: `CB2026001`<br>Loại: *(không chọn)* | Không hiển thị giao diện nhập liệu, yêu cầu chọn loại đánh giá; không lưu *(giả định)*. | Negative |
| **TC_UC1.40_13** | Số tiền thưởng không hợp lệ | EP (S3, S4) | Như TC_UC1.40_01. | 1. Nhập đủ các trường Khen thưởng như TC_UC1.40_01.<br>2. Lần lượt nhập Số tiền thưởng như dữ liệu, nhấn "Lưu". | Lần 1: `-500000`<br>Lần 2: `hai triệu`<br>Lần 3: `1e9` | Mỗi lần đều từ chối lưu và thông báo lỗi *(giả định)*; không có bản ghi mới. | Negative |
| **TC_UC1.40_14** | Ngày quyết định là giá trị đặc biệt | Giá trị đặc biệt | Như TC_UC1.40_01. | 1. Nhập đủ các trường Khen thưởng như TC_UC1.40_01.<br>2. Lần lượt nhập Ngày quyết định như dữ liệu, nhấn "Lưu". | Lần 1: `29/02/2024`<br>Lần 2: `29/02/2027`<br>Lần 3: `31/09/2026`<br>Lần 4: `26/09/2026` | Lần 1: lưu thành công. Lần 2, 3: từ chối lưu *(giả định)*. Lần 4: lưu thành công theo đặc tả hiện tại (bước 6 chỉ kiểm tra đầy đủ). | Positive / Negative |
| **TC_UC1.40_15** | Chèn câu lệnh SQL vào ô mã nhân sự | Đoán lỗi (SQL injection), bảng quyết định (R1) | Như TC_UC1.40_07. | 1. Nhập chuỗi vào ô mã nhân sự, chọn "Khen thưởng". | Mã: `CB2026001' OR '1'='1` | Hệ thống coi chuỗi là mã không tồn tại, từ chối tiếp tục (E1); không lỗi hệ thống, không lộ dữ liệu nhân sự khác. | Negative / Security |
| **TC_UC1.40_16** | Nội dung chứa mã script | Đoán lỗi (XSS) | Như TC_UC1.40_01. | 1. Ghi nhận Khen thưởng với Nội dung chứa script.<br>2. Mở bản ghi trong tab "Khen thưởng/Kỷ luật" (UC 1.41). | Nội dung: `<script>alert('kt')</script>` | Lưu thành công; khi xem, nội dung hiển thị dạng văn bản, script không được thực thi. | Negative / Security |
| **TC_UC1.40_17** | Nhấn "Lưu" hai lần liên tiếp | Đoán lỗi | Như TC_UC1.40_01. | 1. Nhập đủ dữ liệu Khen thưởng.<br>2. Nhấn "Lưu" hai lần liên tiếp thật nhanh.<br>3. Mở tab "Khen thưởng/Kỷ luật" của CB2026001. | Dữ liệu như TC_UC1.40_01, Số QĐ: `211/QĐ-ĐHTL` | Chỉ một bản ghi được tạo *(giả định)*. | Negative |
| **TC_UC1.40_18** | Phiên đăng nhập hết hạn khi nhấn "Lưu" | Đoán lỗi (Điều kiện thất bại) | Như TC_UC1.40_01; phiên đăng nhập bị hết hạn trong lúc đang nhập liệu. | 1. Nhập đủ dữ liệu Khen thưởng.<br>2. Để phiên hết hạn, nhấn "Lưu". | Dữ liệu như TC_UC1.40_01 | Dữ liệu đánh giá không được ghi nhận (theo "Điều kiện thất bại"); hệ thống yêu cầu đăng nhập lại. | Negative |
| **TC_UC1.40_19** | Người dùng không thuộc Phòng TCCB | EP (N1) | Đăng nhập vai trò Phòng TCKT. | 1. Tìm chức năng "Thêm đánh giá khen thưởng hoặc kỷ luật" (hoặc gọi trực tiếp URL). | Tài khoản: vai trò `Phòng TCKT` | Không hiển thị chức năng; truy cập trực tiếp bị từ chối *(giả định)*. | Negative / Security |

**e) Ghi chú điểm đặc tả chưa thống nhất (phát hiện khi thiết kế ca kiểm thử)**

- Loại Kỷ luật không có trường "Số quyết định" ở bước 4, nhưng UC 1.41 và UC 1.42 đều hiển thị cột Số quyết định cho mọi bản ghi.
- E1 và E2 không nêu nội dung thông báo cụ thể; E1 và E4 cùng xảy ra "tại bước 3" nhưng chưa nêu thứ tự kiểm tra.
- Đặc tả không ràng buộc Ngày quyết định (có được sau ngày hiện tại không) và miền giá trị Số tiền thưởng; bước 6 chỉ kiểm tra "đầy đủ các trường thông tin".
- "Loại kỷ luật" và "Hình thức xử lý" có thể trùng nghĩa; danh sách giá trị của Loại khen thưởng/Loại kỷ luật chưa được định nghĩa.
- E3 xảy ra "tại bước 2" (hệ thống yêu cầu nhập), trong khi người dùng thao tác ở bước 3; bước 1 gọi là "tab" còn Trigger gọi là "chức năng". Đặc tả tham chiếu "UC 4.41", "UC 4.42" trong khi tài liệu đánh số UC 1.41, UC 1.42.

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
*Kỹ thuật áp dụng: Phân vùng tương đương (EP) yếu/mạnh, Giá trị đặc biệt cho ngày tháng (thứ tự thời gian), Kiểm thử dựa trên kinh nghiệm*

**a) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Hồ sơ nhân sự | V1: Tồn tại trong hệ thống | N1: Không tồn tại (mã hoặc đường dẫn sai) |
| Số bản ghi đánh giá của nhân sự | V2: Nhiều bản ghi; V3: Chưa có bản ghi (luồng A1); V4: Đúng 1 bản ghi | — |
| Loại bản ghi được chọn xem chi tiết | V5: Khen thưởng; V6: Kỷ luật | — |
| Trạng thái làm việc của nhân sự | V7: "Đang công tác"; V8: "Đang chờ xét"; V9: "Đã thôi việc" | — |
| Vai trò người dùng | V10: Phòng TCCB | N2: Vai trò khác (Phòng TCKT, Giảng viên) |

Trạng thái làm việc "Đã thôi việc" vẫn là lớp hợp lệ vì điều kiện tiên quyết chỉ yêu cầu hồ sơ tồn tại; E4 của UC 1.40 chỉ chặn ghi nhận mới, không chặn xem.

Số lớp: Hồ sơ 2; Số bản ghi 3; Loại bản ghi 2; Trạng thái làm việc 3; Vai trò 2.

→ **Yếu** = max(2, 3, 2, 3, 2) = **3 ca**; **Mạnh** = 2 × 3 × 2 × 3 × 2 = **72 ca**.

*Lớp tương đương yếu:*

| TT | Hồ sơ | Số bản ghi | Loại bản ghi | Trạng thái làm việc | Vai trò | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V2 | V5 | V7 | V10 | Hiển thị danh sách theo thứ tự thời gian và chi tiết Khen thưởng | TC_UC1.41_01, TC_UC1.41_03 |
| 2 | N1 | V3 | V6 | V8 | N2 | Từ chối truy cập (kiểm tra vai trò trước, *giả định*) | TC_UC1.41_11 |
| 3 | V1 | V4 | V5 | V9 | V10 | Hiển thị 1 bản ghi của nhân sự đã thôi việc | TC_UC1.41_07 |

Các lớp bị che (N1 với vai trò hợp lệ, V3, V6, V8) được phủ riêng bởi TC_UC1.41_10, TC_UC1.41_05, TC_UC1.41_04 và TC_UC1.41_06.

*Lớp tương đương mạnh* (72 ca; Hồ sơ đổi chậm nhất, Vai trò đổi nhanh nhất):

| TT | Hồ sơ | Số bản ghi | Loại bản ghi | Trạng thái làm việc | Vai trò | Kết quả mong đợi |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | V1 | V2 | V5 | V7 | V10 | Hiển thị danh sách, chi tiết Khen thưởng |
| 2 | V1 | V2 | V5 | V7 | N2 | Từ chối truy cập |
| 3 | V1 | V2 | V5 | V8 | V10 | Hiển thị danh sách, chi tiết Khen thưởng |
| 4 | V1 | V2 | V5 | V8 | N2 | Từ chối truy cập |
| 5 | V1 | V2 | V5 | V9 | V10 | Hiển thị danh sách, chi tiết Khen thưởng |
| 6 | V1 | V2 | V5 | V9 | N2 | Từ chối truy cập |
| 7 | V1 | V2 | V6 | V7 | V10 | Hiển thị danh sách, chi tiết Kỷ luật |
| 8 | V1 | V2 | V6 | V7 | N2 | Từ chối truy cập |
| … | … | … | … | … | … | … |
| 72 | N1 | V4 | V6 | V9 | N2 | Từ chối truy cập |

Tổng hợp 72 ca: 36 ca có N2 bị từ chối truy cập. Trong 36 ca có V10: 18 ca có N1 báo hồ sơ không tồn tại; 6 ca (V1, V3) cho A1, lớp Loại bản ghi không có tác dụng; 12 ca (V1, V2 hoặc V4) hiển thị danh sách và chi tiết. Kiểm tra: 36 + 18 + 6 + 12 = 72 ✓.

**b) Giá trị đặc biệt cho thứ tự thời gian**

Bước 4 yêu cầu hiển thị "theo thứ tự thời gian". Lỗi thường gặp là sắp xếp Ngày quyết định theo chuỗi `dd/mm/yyyy` thay vì theo ngày. Chọn các ngày mà thứ tự chuỗi khác thứ tự thời gian:

| Ngày quyết định | Ý nghĩa | Vị trí mong đợi (mới nhất trước, *giả định*) |
| :--- | :--- | :--- |
| `05/01/2026` | Đầu năm mới, chuỗi bắt đầu bằng "05" | 1 |
| `20/12/2025` | Cuối năm trước, chuỗi bắt đầu bằng "20" | 2 |
| `15/06/2025` | Giữa năm trước | 3 |
| `29/02/2024` | 29/02 năm nhuận, chuỗi bắt đầu bằng "29" | 4 |

Nếu sắp xếp sai theo chuỗi, `29/02/2024` sẽ đứng đầu và `05/01/2026` đứng cuối. Kiểm thử ở TC_UC1.41_02. Hai bản ghi cùng Ngày quyết định được kiểm thử ở TC_UC1.41_13.

*Không áp dụng:* giá trị biên (không có đầu vào số hoặc khoảng ngày), bảng quyết định (chỉ một nhánh rẽ A1), chuyển trạng thái (use case chỉ đọc, không làm thay đổi trạng thái).

**Giả định:** ngày hiện tại D = 25/09/2026; "theo thứ tự thời gian" là Ngày quyết định giảm dần (mới nhất trước); hai bản ghi cùng ngày xếp theo thời điểm ghi nhận, bản ghi ghi nhận sau đứng trước; người dùng không thuộc Phòng TCCB không xem được tab (thống nhất với TC_UC1.35_03); khi hồ sơ không tồn tại, hệ thống báo lỗi và không hiển thị dữ liệu (theo "Điều kiện thất bại").

Dữ liệu bản ghi của CB2026006 Đặng Văn Phúc ("Đang công tác"):

| Bản ghi | Ngày quyết định | Loại | Tên đánh giá | Số quyết định |
| :--- | :--- | :--- | :--- | :--- |
| DG01 | 29/02/2024 | Khen thưởng | Giấy khen năm học 2023-2024 | 015/QĐ-ĐHTL |
| DG02 | 15/06/2025 | Khen thưởng | Chiến sĩ thi đua cơ sở | 101/QĐ-ĐHTL |
| DG03 | 20/12/2025 | Khen thưởng | Bằng khen của Bộ | 402/QĐ-BGDĐT |
| DG04 | 05/01/2026 | Kỷ luật | Khiển trách | 003/QĐ-ĐHTL |

**c) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.41_01** | Xem danh sách lịch sử đánh giá có nhiều bản ghi | EP (V1, V2, V7, V10) | Đăng nhập vai trò Phòng TCCB. CB2026006 có 4 bản ghi DG01 → DG04. | 1. Mở chi tiết hồ sơ CB2026006.<br>2. Chọn tab "Khen thưởng/Kỷ luật". | Nhân sự: `CB2026006` | Hồ sơ ở chế độ chỉ đọc. Tab hiển thị 4 bản ghi, mỗi dòng có: Ngày quyết định, Loại đánh giá, Tên đánh giá, Số quyết định, Mô tả ngắn/Nội dung. | Positive |
| **TC_UC1.41_02** | Thứ tự thời gian đúng khi ngày khác năm | Giá trị đặc biệt, đoán lỗi (sắp xếp theo chuỗi) | Như TC_UC1.41_01. | 1. Mở tab "Khen thưởng/Kỷ luật" của CB2026006.<br>2. Quan sát thứ tự các dòng. | Ngày: `05/01/2026`, `20/12/2025`, `15/06/2025`, `29/02/2024` | Thứ tự: DG04 (05/01/2026), DG03 (20/12/2025), DG02 (15/06/2025), DG01 (29/02/2024) *(giả định mới nhất trước)*. Không xuất hiện thứ tự theo chuỗi. | Positive |
| **TC_UC1.41_03** | Xem chi tiết bản ghi Khen thưởng | EP (V5) | Như TC_UC1.41_01; DG03 có Số tiền thưởng 5.000.000 đồng. | 1. Mở tab "Khen thưởng/Kỷ luật" của CB2026006.<br>2. Chọn DG03. | Bản ghi: `DG03` | Hiển thị đầy đủ thông tin đã ghi nhận ở UC 1.40: Loại khen thưởng, Tên khen thưởng, Ngày quyết định 20/12/2025, Số quyết định 402/QĐ-BGDĐT, Nội dung, Số tiền thưởng 5.000.000. | Positive |
| **TC_UC1.41_04** | Xem chi tiết bản ghi Kỷ luật | EP (V6) | Như TC_UC1.41_01. | 1. Mở tab "Khen thưởng/Kỷ luật" của CB2026006.<br>2. Chọn DG04. | Bản ghi: `DG04` | Hiển thị đầy đủ: Loại kỷ luật, Tên kỷ luật "Khiển trách", Ngày quyết định 05/01/2026, Lý do, Hình thức xử lý. | Positive |
| **TC_UC1.41_05** | Nhân sự chưa có lịch sử đánh giá (A1) | EP (V3) | CB2026022 chưa có bản ghi khen thưởng/kỷ luật nào. | 1. Mở hồ sơ CB2026022.<br>2. Chọn tab "Khen thưởng/Kỷ luật". | Nhân sự: `CB2026022` | Tab ở trạng thái trống và hiển thị: "Nhân sự chưa có lịch sử đánh giá khen thưởng/kỷ luật." (A1). | Positive |
| **TC_UC1.41_06** | Nhân sự "Đang chờ xét" có đúng một bản ghi | EP (V4, V8) | CB2026002 ("Đang chờ xét") chỉ có bản ghi Kỷ luật đã ghi nhận ở TC_UC1.40_03. | 1. Mở hồ sơ CB2026002, tab "Khen thưởng/Kỷ luật".<br>2. Chọn bản ghi. | Nhân sự: `CB2026002` | Danh sách có đúng 1 dòng "Vi phạm nội quy giờ giấc", Ngày quyết định 20/09/2026; chi tiết khớp dữ liệu đã nhập. | Positive |
| **TC_UC1.41_07** | Nhân sự đã thôi việc vẫn xem được lịch sử | EP (V9) | CB2026099 "Đã thôi việc", có 1 bản ghi Khen thưởng ghi nhận trước khi thôi việc. | 1. Mở hồ sơ CB2026099, tab "Khen thưởng/Kỷ luật". | Nhân sự: `CB2026099` | Lịch sử hiển thị bình thường, không bị chặn như E4 của UC 1.40. | Positive |
| **TC_UC1.41_08** | Bản ghi vừa ghi nhận xuất hiện ngay trong lịch sử | Kiểm thử tích hợp UC 1.40 → UC 1.41 | Đã thực hiện TC_UC1.40_01 cho CB2026001. | 1. Mở hồ sơ CB2026001, tab "Khen thưởng/Kỷ luật". | Số QĐ: `210/QĐ-ĐHTL` | Bản ghi "Giấy khen hoàn thành xuất sắc nhiệm vụ năm học 2025-2026", ngày 15/09/2026 có trong danh sách, đúng vị trí theo thứ tự thời gian. | Positive |
| **TC_UC1.41_09** | Tab chỉ đọc, không có thao tác thay đổi | Đoán lỗi | Như TC_UC1.41_01. | 1. Mở tab "Khen thưởng/Kỷ luật" của CB2026006, chọn DG02.<br>2. Tìm nút sửa, xóa; thử sửa trực tiếp các trường. | Bản ghi: `DG02` | Không có nút sửa hoặc xóa, không trường nào cho nhập liệu; dữ liệu không thay đổi (chỉ đọc). | Negative |
| **TC_UC1.41_10** | Hồ sơ nhân sự không tồn tại | EP (N1) | Đăng nhập vai trò Phòng TCCB. | 1. Truy cập trực tiếp đường dẫn chi tiết hồ sơ với mã không tồn tại, chọn tab "Khen thưởng/Kỷ luật". | Mã nhân sự: `CB9999999` | Không hiển thị lịch sử đánh giá; hiển thị thông báo lỗi *(giả định nội dung)* theo "Điều kiện thất bại". | Negative |
| **TC_UC1.41_11** | Người dùng không thuộc Phòng TCCB | EP (N2) | Đăng nhập vai trò Phòng TCKT. | 1. Mở hồ sơ CB2026006 (hoặc gọi trực tiếp đường dẫn tab "Khen thưởng/Kỷ luật"). | Tài khoản: vai trò `Phòng TCKT` | Không hiển thị tab "Khen thưởng/Kỷ luật"; truy cập trực tiếp bị từ chối *(giả định, thống nhất với TC_UC1.35_03)*. | Negative / Security |
| **TC_UC1.41_12** | Bản ghi có nội dung chứa mã script | Đoán lỗi (XSS) | Đã thực hiện TC_UC1.40_16 cho CB2026001. | 1. Mở hồ sơ CB2026001, tab "Khen thưởng/Kỷ luật".<br>2. Chọn bản ghi có nội dung chứa script. | Nội dung: `<script>alert('kt')</script>` | Nội dung hiển thị dạng văn bản ở cả danh sách và chi tiết, script không được thực thi. | Negative / Security |
| **TC_UC1.41_13** | Hai bản ghi cùng Ngày quyết định | Giá trị đặc biệt | CB2026007 có hai bản ghi cùng Ngày quyết định 01/09/2026: Khen thưởng ghi nhận trước, Kỷ luật ghi nhận sau. | 1. Mở hồ sơ CB2026007, tab "Khen thưởng/Kỷ luật". | Ngày QĐ: `01/09/2026` (hai bản ghi) | Cả hai bản ghi đều hiển thị, không bị gộp hay mất; bản ghi Kỷ luật (ghi nhận sau) đứng trước *(giả định)*. | Positive |

**d) Ghi chú điểm đặc tả chưa thống nhất (phát hiện khi thiết kế ca kiểm thử)**

- "Theo thứ tự thời gian" chưa nêu chiều sắp xếp (tăng hay giảm) và tiêu chí phụ khi trùng ngày.
- Cột "Số quyết định" được hiển thị cho mọi bản ghi, nhưng UC 1.40 không có trường Số quyết định cho loại Kỷ luật; cột "Mô tả ngắn/Nội dung" với bản ghi Kỷ luật chưa rõ lấy từ trường nào (Lý do hay Hình thức xử lý).
- Đặc tả không nêu vai trò nào khác Phòng TCCB được xem; đặc tả tham chiếu "UC 4.35", "UC 4.40" trong khi tài liệu đánh số UC 1.35, UC 1.40.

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
*Kỹ thuật áp dụng: Phân vùng tương đương (EP) yếu/mạnh, Phân tích giá trị biên (BVA) và giá trị đặc biệt cho khoảng thời gian, Kiểm thử dựa trên kinh nghiệm*

**a) Dữ liệu kiểm thử dùng chung**

Hệ thống kiểm thử chỉ có 5 bản ghi đánh giá sau:

| Bản ghi | Mã cán bộ | Họ tên | Loại đánh giá | Tên đánh giá | Ngày quyết định | Số quyết định |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| R1 | CB2026001 | Nguyễn Văn An | Khen thưởng | Chiến sĩ thi đua cơ sở | 15/06/2025 | 101/QĐ-ĐHTL |
| R2 | CB2026001 | Nguyễn Văn An | Kỷ luật | Khiển trách | 10/03/2026 | 045/QĐ-ĐHTL |
| R3 | CB2026002 | Trần Thị Bình | Khen thưởng | Giấy khen năm học 2025-2026 | 01/09/2026 | 210/QĐ-ĐHTL |
| R4 | CB2026003 | Lê Văn Cường | Kỷ luật | Cảnh cáo | 31/12/2025 | 330/QĐ-ĐHTL |
| R5 | CB2026004 | Phạm Thị Dung | Khen thưởng | Bằng khen của Bộ | 29/02/2024 | 015/QĐ-BGDĐT |

**b) Phân vùng tương đương các tiêu chí lọc**

| Tiêu chí | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Nhân sự (Mã cán bộ/Họ tên) | K1: Để trống (không lọc); K2: Mã cán bộ có trong dữ liệu `CB2026001`; K3: Một phần họ tên `Cường` | K4: Không khớp bản ghi nào `CB9999999` (A1) |
| Loại đánh giá | L1: Tất cả (không chọn); L2: Khen thưởng; L3: Kỷ luật | — |
| Khoảng thời gian | T1: Không nhập; T2: Đủ hai đầu, Từ ngày ≤ Đến ngày (`01/01/2025` – `25/09/2026`); T3: Chỉ nhập Đến ngày (`31/12/2025`) | T4: Từ ngày > Đến ngày (`25/09/2026` – `01/01/2026`) |
| Vai trò người dùng | V1: Phòng TCCB | N1: Vai trò khác (Phòng TCKT, Giảng viên) |

Số lớp: Nhân sự 4; Loại đánh giá 3; Khoảng thời gian 4. Vai trò kiểm thử riêng ở TC_UC1.42_16.

→ **Yếu** = max(4, 3, 4) = **4 ca**; **Mạnh** = 4 × 3 × 4 = **48 ca**.

*Lớp tương đương yếu* (ghép đường chéo, Loại đánh giá quay vòng về L1 ở dòng 4):

| TT | Nhân sự | Loại | Thời gian | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | K1 | L1 | T1 | R1, R2, R3, R4, R5 | TC_UC1.42_01 |
| 2 | K2 | L2 | T2 | R1 | TC_UC1.42_06 |
| 3 | K3 | L3 | T3 | R4 (Ngày quyết định 31/12/2025 = Đến ngày, được tính) | TC_UC1.42_07 |
| 4 | K4 | L1 | T4 | Không có kết quả — A1 | TC_UC1.42_11 |

*Lớp tương đương mạnh* (48 ca, liệt kê đủ; Nhân sự đổi chậm nhất, Thời gian đổi nhanh nhất). Kết quả mong đợi là tập bản ghi hiển thị, tính trên dữ liệu mục a với giả định các tiêu chí kết hợp theo điều kiện "và", khoảng thời gian tính cả hai đầu mút:

| TT | Nhân sự | Loại | Thời gian | Kết quả mong đợi |
| :---: | :---: | :---: | :---: | :--- |
| 1 | K1 | L1 | T1 | R1, R2, R3, R4, R5 |
| 2 | K1 | L1 | T2 | R1, R2, R3, R4 |
| 3 | K1 | L1 | T3 | R1, R4, R5 |
| 4 | K1 | L1 | T4 | Không có kết quả — A1 |
| 5 | K1 | L2 | T1 | R1, R3, R5 |
| 6 | K1 | L2 | T2 | R1, R3 |
| 7 | K1 | L2 | T3 | R1, R5 |
| 8 | K1 | L2 | T4 | Không có kết quả — A1 |
| 9 | K1 | L3 | T1 | R2, R4 |
| 10 | K1 | L3 | T2 | R2, R4 |
| 11 | K1 | L3 | T3 | R4 |
| 12 | K1 | L3 | T4 | Không có kết quả — A1 |
| 13 | K2 | L1 | T1 | R1, R2 |
| 14 | K2 | L1 | T2 | R1, R2 |
| 15 | K2 | L1 | T3 | R1 |
| 16 | K2 | L1 | T4 | Không có kết quả — A1 |
| 17 | K2 | L2 | T1 | R1 |
| 18 | K2 | L2 | T2 | R1 |
| 19 | K2 | L2 | T3 | R1 |
| 20 | K2 | L2 | T4 | Không có kết quả — A1 |
| 21 | K2 | L3 | T1 | R2 |
| 22 | K2 | L3 | T2 | R2 |
| 23 | K2 | L3 | T3 | Không có kết quả — A1 |
| 24 | K2 | L3 | T4 | Không có kết quả — A1 |
| 25 | K3 | L1 | T1 | R4 |
| 26 | K3 | L1 | T2 | R4 |
| 27 | K3 | L1 | T3 | R4 |
| 28 | K3 | L1 | T4 | Không có kết quả — A1 |
| 29 | K3 | L2 | T1 | Không có kết quả — A1 |
| 30 | K3 | L2 | T2 | Không có kết quả — A1 |
| 31 | K3 | L2 | T3 | Không có kết quả — A1 |
| 32 | K3 | L2 | T4 | Không có kết quả — A1 |
| 33 | K3 | L3 | T1 | R4 |
| 34 | K3 | L3 | T2 | R4 |
| 35 | K3 | L3 | T3 | R4 |
| 36 | K3 | L3 | T4 | Không có kết quả — A1 |
| 37 | K4 | L1 | T1 | Không có kết quả — A1 |
| 38 | K4 | L1 | T2 | Không có kết quả — A1 |
| 39 | K4 | L1 | T3 | Không có kết quả — A1 |
| 40 | K4 | L1 | T4 | Không có kết quả — A1 |
| 41 | K4 | L2 | T1 | Không có kết quả — A1 |
| 42 | K4 | L2 | T2 | Không có kết quả — A1 |
| 43 | K4 | L2 | T3 | Không có kết quả — A1 |
| 44 | K4 | L2 | T4 | Không có kết quả — A1 |
| 45 | K4 | L3 | T1 | Không có kết quả — A1 |
| 46 | K4 | L3 | T2 | Không có kết quả — A1 |
| 47 | K4 | L3 | T3 | Không có kết quả — A1 |
| 48 | K4 | L3 | T4 | Không có kết quả — A1 |

Tổng hợp 48 ca: 25 ca không có kết quả (A1), gồm 12 ca có T4, 9 ca còn lại có K4, 3 ca (K3, L2) vì Lê Văn Cường không có bản ghi Khen thưởng, 1 ca (K2, L3, T3) vì bản ghi Kỷ luật của Nguyễn Văn An có ngày 10/03/2026 sau 31/12/2025; 23 ca còn lại có ít nhất một bản ghi. Kiểm tra: 12 + 9 + 3 + 1 + 23 = 48 ✓.

Các ca đại diện của bảng mạnh được chọn vào bảng ca kiểm thử: dòng 1 (TC_UC1.42_01), 13 (TC_UC1.42_02), 25 (TC_UC1.42_03), 5 và 9 (TC_UC1.42_04), 2 (TC_UC1.42_05), 18 (TC_UC1.42_06), 35 (TC_UC1.42_07), 37 (TC_UC1.42_10), 40 (TC_UC1.42_11).

**c) Phân tích giá trị biên cho khoảng thời gian**

Một bản ghi có Ngày quyết định d được đưa vào kết quả khi Từ ngày ≤ d ≤ Đến ngày *(giả định tính cả hai đầu mút)*. Chọn d = `01/09/2026` (bản ghi R3). Hai biến: x1 = Từ ngày, miền để R3 được hiển thị là x1 ≤ d (không có giới hạn dưới); x2 = Đến ngày, miền để R3 được hiển thị là x2 ≥ d (không có giới hạn trên). Giá trị nom: Từ ngày `01/01/2026`, Đến ngày `25/09/2026`.

- Biên thường 4n + 1 = 9 ca với n = 2. Mỗi biến chỉ có một biên (x1 chỉ có max- và max, x2 chỉ có min và min+) nên còn 1 (nom, nom) + 2 + 2 = **5 ca**.
- Biên mạnh 6n = 12 ca, cũng giảm vì mỗi biến chỉ có một biên: mỗi biến thêm một giá trị ngoài miền (x1 max+, x2 min-), còn 2 × 3 = **6 ca**. Tổng số ca khác nhau là 5 + 2 = **7 ca**.

| TT | x1 Từ ngày | x2 Đến ngày | Loại giá trị | Kết quả mong đợi | Ca kiểm thử |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | nom `01/01/2026` | nom `25/09/2026` | nom–nom | R2, R3 | TC_UC1.42_08 |
| 2 | max- `31/08/2026` | nom `25/09/2026` | cạnh biên x1 | R3 | TC_UC1.42_08 |
| 3 | max `01/09/2026` | nom `25/09/2026` | biên x1 (= d) | R3 | TC_UC1.42_08 |
| 4 | max+ `02/09/2026` | nom `25/09/2026` | ngoài biên x1 | Không có kết quả — A1 | TC_UC1.42_08 |
| 5 | nom `01/01/2026` | min- `31/08/2026` | ngoài biên x2 | R2 (không có R3) | TC_UC1.42_09 |
| 6 | nom `01/01/2026` | min `01/09/2026` | biên x2 (= d) | R2, R3 | TC_UC1.42_09 |
| 7 | nom `01/01/2026` | min+ `02/09/2026` | cạnh biên x2 | R2, R3 | TC_UC1.42_09 |

*Giá trị đặc biệt:*

| Giá trị | Ý nghĩa | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- |
| Từ ngày = Đến ngày = `29/02/2024` | 29/02 năm nhuận, khoảng một ngày | R5 | TC_UC1.42_12 |
| Từ ngày = `31/12/2025`, Đến ngày = `01/01/2026` | Khoảng vắt qua năm | R4 | TC_UC1.42_12 |
| Từ ngày = `29/02/2027` | 29/02 năm không nhuận | Báo ngày không hợp lệ *(giả định)* | TC_UC1.42_12 |
| Đến ngày = `31/09/2026` | Ngày 31 của tháng chỉ có 30 ngày | Báo ngày không hợp lệ *(giả định)* | TC_UC1.42_12 |

*Không áp dụng:* bảng quyết định — các tiêu chí độc lập, kết hợp theo điều kiện "và", đã thể hiện đầy đủ ở bảng EP mạnh; chuyển trạng thái — use case chỉ tra cứu, không làm thay đổi dữ liệu.

**Giả định:** ngày hiện tại D = 25/09/2026; ô Nhân sự tìm theo chuỗi con của Mã cán bộ hoặc Họ tên, không phân biệt hoa thường, tự bỏ khoảng trắng hai đầu; các tiêu chí kết hợp theo điều kiện "và"; khoảng thời gian tính cả hai đầu mút; khi Từ ngày > Đến ngày, hệ thống không trả về bản ghi nào và hiển thị thông báo A1 (đặc tả không có luồng kiểm tra riêng); ngày không tồn tại bị báo không hợp lệ; chỉ Phòng TCCB truy cập được chức năng.

**d) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.42_01** | Mở chức năng, không nhập tiêu chí | EP (K1, L1, T1, V1) | Đăng nhập vai trò Phòng TCCB. Dữ liệu 5 bản ghi như mục a. | 1. Truy cập chức năng quản lý đánh giá khen thưởng/kỷ luật.<br>2. Không nhập tiêu chí, nhấn "Tìm kiếm". | Tất cả tiêu chí: *(trống)* | Bước 1: hiển thị danh sách bản ghi và vùng bộ lọc. Bước 2: hiển thị đủ 5 bản ghi R1 → R5, mỗi dòng có Mã cán bộ, Họ tên, Loại đánh giá, Tên đánh giá, Ngày quyết định, Số quyết định. | Positive |
| **TC_UC1.42_02** | Tìm theo Mã cán bộ | EP (K2) | Như TC_UC1.42_01. | 1. Nhập Mã cán bộ vào ô Nhân sự.<br>2. Nhấn "Tìm kiếm". | Nhân sự: `CB2026001` | Hiển thị đúng 2 bản ghi R1, R2 của Nguyễn Văn An. | Positive |
| **TC_UC1.42_03** | Tìm theo một phần họ tên, khác hoa thường | EP (K3) | Như TC_UC1.42_01. | 1. Lần lượt nhập từ khóa, nhấn "Tìm kiếm" sau mỗi lần. | Lần 1: `Cường`<br>Lần 2: `cường` | Cả hai lần đều hiển thị đúng bản ghi R4 của Lê Văn Cường *(lần 2: giả định không phân biệt hoa thường)*. | Positive |
| **TC_UC1.42_04** | Lọc theo Loại đánh giá | EP (L2, L3) | Như TC_UC1.42_01. | 1. Chọn Loại "Khen thưởng", nhấn "Áp dụng bộ lọc".<br>2. Chọn Loại "Kỷ luật", nhấn "Áp dụng bộ lọc". | Lần 1: `Khen thưởng`<br>Lần 2: `Kỷ luật` | Lần 1: R1, R3, R5. Lần 2: R2, R4. Không có bản ghi sai loại. | Positive |
| **TC_UC1.42_05** | Lọc theo khoảng thời gian đủ hai đầu | EP (T2) | Như TC_UC1.42_01. | 1. Nhập Từ ngày, Đến ngày.<br>2. Nhấn "Áp dụng bộ lọc". | Từ ngày: `01/01/2025`<br>Đến ngày: `25/09/2026` | Hiển thị R1, R2, R3, R4; không có R5 (29/02/2024). | Positive |
| **TC_UC1.42_06** | Kết hợp Mã cán bộ, Khen thưởng và khoảng thời gian | EP yếu dòng 2 (K2, L2, T2) | Như TC_UC1.42_01. | 1. Nhập Nhân sự, chọn Loại, nhập khoảng thời gian.<br>2. Nhấn "Áp dụng bộ lọc". | Nhân sự: `CB2026001`<br>Loại: `Khen thưởng`<br>Từ ngày: `01/01/2025`<br>Đến ngày: `25/09/2026` | Hiển thị đúng 1 bản ghi R1. | Positive |
| **TC_UC1.42_07** | Kết hợp họ tên, Kỷ luật và chỉ nhập Đến ngày | EP yếu dòng 3 (K3, L3, T3), BVA (Đến ngày = ngày quyết định) | Như TC_UC1.42_01. | Như TC_UC1.42_06. | Nhân sự: `Cường`<br>Loại: `Kỷ luật`<br>Từ ngày: *(trống)*<br>Đến ngày: `31/12/2025` | Hiển thị R4 (Ngày quyết định 31/12/2025 bằng Đến ngày vẫn được tính). | Positive |
| **TC_UC1.42_08** | Biên của Từ ngày quanh ngày quyết định 01/09/2026 | BVA (x1 max-, max, max+; nom–nom) | Như TC_UC1.42_01. | 1. Giữ Đến ngày `25/09/2026`, lần lượt nhập Từ ngày.<br>2. Nhấn "Áp dụng bộ lọc" sau mỗi lần. | Lần 1: `01/01/2026`<br>Lần 2: `31/08/2026`<br>Lần 3: `01/09/2026`<br>Lần 4: `02/09/2026` | Lần 1: R2, R3. Lần 2: R3. Lần 3: R3. Lần 4: không có kết quả, hiển thị "Không tìm thấy đánh giá phù hợp với tiêu chí tìm kiếm." (A1). | Positive / Negative |
| **TC_UC1.42_09** | Biên của Đến ngày quanh ngày quyết định 01/09/2026 | BVA (x2 min-, min, min+) | Như TC_UC1.42_01. | 1. Giữ Từ ngày `01/01/2026`, lần lượt nhập Đến ngày.<br>2. Nhấn "Áp dụng bộ lọc" sau mỗi lần. | Lần 1: `31/08/2026`<br>Lần 2: `01/09/2026`<br>Lần 3: `02/09/2026` | Lần 1: chỉ R2. Lần 2: R2, R3. Lần 3: R2, R3. | Positive |
| **TC_UC1.42_10** | Không có kết quả phù hợp (A1) | EP (K4) | Như TC_UC1.42_01. | 1. Nhập Nhân sự không khớp bản ghi nào.<br>2. Nhấn "Tìm kiếm". | Nhân sự: `CB9999999` | Hiển thị thông báo: "Không tìm thấy đánh giá phù hợp với tiêu chí tìm kiếm." (A1). | Negative |
| **TC_UC1.42_11** | Từ ngày lớn hơn Đến ngày | EP yếu dòng 4 (K4, L1, T4) và EP (T4) | Như TC_UC1.42_01. | 1. Lần 1: nhập Nhân sự `CB9999999` và khoảng thời gian đảo, nhấn "Áp dụng bộ lọc".<br>2. Lần 2: để trống Nhân sự, giữ khoảng thời gian đảo, nhấn "Áp dụng bộ lọc". | Từ ngày: `25/09/2026`<br>Đến ngày: `01/01/2026` | Cả hai lần đều không trả về bản ghi nào, hiển thị thông báo A1 *(giả định; nếu hệ thống bổ sung thông báo lỗi khoảng ngày thì cập nhật lại)*. | Negative |
| **TC_UC1.42_12** | Khoảng thời gian dùng giá trị đặc biệt | Giá trị đặc biệt | Như TC_UC1.42_01. | 1. Lần lượt nhập các khoảng thời gian, nhấn "Áp dụng bộ lọc" sau mỗi lần. | Lần 1: `29/02/2024` – `29/02/2024`<br>Lần 2: `31/12/2025` – `01/01/2026`<br>Lần 3: Từ ngày `29/02/2027`<br>Lần 4: Đến ngày `31/09/2026` | Lần 1: R5. Lần 2: R4. Lần 3, 4: báo ngày không hợp lệ, không thực hiện lọc *(giả định)*. | Positive / Negative |
| **TC_UC1.42_13** | Chèn câu lệnh SQL vào ô tìm kiếm | Đoán lỗi (SQL injection) | Như TC_UC1.42_01. | 1. Nhập chuỗi vào ô Nhân sự.<br>2. Nhấn "Tìm kiếm". | Nhân sự: `' OR '1'='1' --` | Chuỗi được xử lý như từ khóa thường: không có kết quả, hiển thị thông báo A1. Không hiển thị toàn bộ 5 bản ghi, không có lỗi cơ sở dữ liệu. | Negative / Security |
| **TC_UC1.42_14** | Chèn mã script vào ô tìm kiếm | Đoán lỗi (XSS) | Như TC_UC1.42_01. | 1. Nhập chuỗi vào ô Nhân sự.<br>2. Nhấn "Tìm kiếm". | Nhân sự: `<script>alert('x')</script>` | Script không được thực thi; từ khóa (nếu được hiển thị lại) ở dạng văn bản; hiển thị thông báo A1. | Negative / Security |
| **TC_UC1.42_15** | Chọn bản ghi trong kết quả để xem chi tiết | Luồng chính bước 6–7 | Đã thực hiện TC_UC1.42_02 (kết quả R1, R2). | 1. Chọn bản ghi R2 trong kết quả. | Bản ghi: `R2` | Hiển thị chi tiết bản ghi Kỷ luật "Khiển trách" của Nguyễn Văn An, ngày 10/03/2026 (như UC 1.41). | Positive |
| **TC_UC1.42_16** | Người dùng không thuộc Phòng TCCB | EP (N1) | Đăng nhập vai trò Giảng viên. | 1. Tìm chức năng quản lý đánh giá khen thưởng/kỷ luật (hoặc gọi trực tiếp URL). | Tài khoản: vai trò `Giảng viên` | Không hiển thị chức năng; truy cập trực tiếp bị từ chối *(giả định)*. | Negative / Security |
| **TC_UC1.42_17** | Từ khóa có khoảng trắng hai đầu hoặc chỉ gồm khoảng trắng | Đoán lỗi | Như TC_UC1.42_01. | 1. Lần lượt nhập từ khóa, nhấn "Tìm kiếm" sau mỗi lần. | Lần 1: `␣␣CB2026001␣␣`<br>Lần 2: `␣␣␣` | Lần 1: R1, R2 *(giả định tự bỏ khoảng trắng)*. Lần 2: xử lý như để trống, hiển thị đủ 5 bản ghi *(giả định)*. | Positive |

**e) Ghi chú điểm đặc tả chưa thống nhất (phát hiện khi thiết kế ca kiểm thử)**

- Đặc tả chưa nêu cách so khớp từ khóa (chính xác hay chuỗi con, có phân biệt hoa thường và dấu tiếng Việt không), cách kết hợp các tiêu chí ("và" hay "hoặc"), khoảng thời gian có tính đầu mút hay không.
- Không có luồng xử lý khi Từ ngày > Đến ngày hoặc ngày sai định dạng; luồng ngoại lệ ghi "Không có".
- Bước 4 có hai nút "Tìm kiếm" và "Áp dụng bộ lọc" nhưng chưa phân biệt phạm vi của từng nút.
- Cột "Số quyết định" hiển thị cho mọi bản ghi, trong khi UC 1.40 không có trường này cho loại Kỷ luật.
- Điều kiện tiên quyết không giới hạn vai trò; đặc tả tham chiếu "UC 4.41" trong khi tài liệu đánh số UC 1.41.

