**Ngô Quang Tùng – 2351170631**

**Phân hệ: Hồ sơ Nhân sự & Thôi việc**

**Đặc tả chức năng và kiểm thử hộp đen**

---

**1.29. Use Case: Tìm kiếm hồ sơ nhân sự**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.29: TÌM KIẾM HỒ SƠ NHÂN SỰ

**a) Mục đích và phạm vi**

- *Mục đích:* giúp Phòng TCCB, Phòng TCKT tra cứu nhanh một hoặc vài hồ sơ nhân sự bằng một từ khóa, làm điểm vào cho các thao tác khác trên hồ sơ (xem, sửa, ký hợp đồng – UC 1.25, đánh dấu thôi việc – UC 1.33).
- *Người dùng:* Phòng TCCB, Phòng TCKT (đã đăng nhập).
- *Phạm vi:* chỉ **đọc** dữ liệu, không thay đổi hồ sơ. Tìm trên mọi hồ sơ trong phạm vi đơn vị đã chọn, **kể cả hồ sơ "Đã thôi việc"**. Kết quả hiển thị trên danh sách có phân trang với các cột Mã, Họ tên, CCCD, Giới tính, Địa chỉ, SĐT liên hệ, Chức danh khoa học, Đơn vị công tác, Chức vụ đơn vị, Trạng thái công việc, Trạng thái hợp đồng.
- *Cách dùng:* chọn menu "Quản lý Hồ sơ" (hệ thống hiển thị toàn bộ danh sách hồ sơ) → chọn đơn vị ở bộ lọc (hoặc để "Tất cả đơn vị") → gõ từ khóa vào ô tìm kiếm; kết quả cập nhật ngay khi gõ, không cần nhấn Enter.

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử và khớp với hàm xử lý `searchEmployees(keyword, orgUnitId)`; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Từ khóa tìm kiếm | Chuỗi ký tự, gõ vào ô tìm kiếm | Có (để tìm kiếm) | Chuỗi bất kỳ. Hồ sơ khớp khi **Họ tên chứa từ khóa** (một phần hoặc toàn bộ, **không phân biệt chữ hoa / chữ thường**) hoặc **từ khóa trùng toàn bộ Mã cán bộ** *(giả định: phiên bản hiện tại chỉ so khớp Họ tên và Mã cán bộ, đúng như hàm `searchEmployees`)* | – (không giới hạn độ dài) | – | Để trống: "Vui lòng nhập từ khóa tìm kiếm" *(giả định)*; không có hồ sơ khớp: "Không tìm thấy hồ sơ phù hợp." |
| X2 | Đơn vị công tác (bộ lọc) | Danh sách chọn | Không | "Tất cả đơn vị" (mặc định) hoặc một đơn vị có trên cây tổ chức *(giả định, ứng với tham số `orgUnitId`)* | – | Chỉ hồ sơ thuộc đơn vị đã chọn mới được so khớp | – |
| X3 | Người thực hiện | Lấy từ phiên đăng nhập, không nhập | – | Phòng TCCB hoặc Phòng TCKT | – | Hai vai trò nhận cùng kết quả với cùng từ khóa *(giả định: đặc tả không phân quyền theo dữ liệu)* | – |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 | Mỗi khi nội dung ô tìm kiếm thay đổi, hệ thống kiểm tra X1 **trước**: rỗng thì báo "Vui lòng nhập từ khóa tìm kiếm", không thực hiện tìm kiếm, danh sách giữ nguyên toàn bộ hồ sơ như khi mới mở màn hình. |
| RB2 | X1 ↔ X2 ↔ CSDL | X1 có dữ liệu thì hệ thống lấy các hồ sơ thuộc đơn vị X2 (hoặc mọi hồ sơ nếu X2 = "Tất cả đơn vị") rồi giữ lại hồ sơ có Họ tên chứa X1 hoặc Mã cán bộ trùng X1. |
| RB3 | Kết quả ↔ thông báo | Danh sách kết quả rỗng khi và chỉ khi hiển thị "Không tìm thấy hồ sơ phù hợp.". |
| RB4 | Kết quả ↔ trang | Kết quả mới luôn hiển thị từ trang 1 *(giả định)*. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Từ khóa rỗng | "Vui lòng nhập từ khóa tìm kiếm"; danh sách vẫn hiển thị toàn bộ hồ sơ | Không thay đổi (chỉ đọc) |
| Từ khóa khớp ít nhất 1 hồ sơ trong đơn vị đã chọn | Danh sách có phân trang chỉ gồm các hồ sơ khớp, đủ 11 cột ở mục a | Không thay đổi |
| Từ khóa không khớp hồ sơ nào trong đơn vị đã chọn (kể cả khi đơn vị chưa có hồ sơ) | Danh sách rỗng, "Không tìm thấy hồ sơ phù hợp." | Không thay đổi |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.29: TÌM KIẾM HỒ SƠ NHÂN SỰ

*Cách làm:* xét lần lượt từng biến X1–X3 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (khớp Họ tên / khớp Mã / không khớp / để trống…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài / khoảng giá trị nếu có; (4) **bảng quyết định của biến**, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**.

*CSDL mẫu dùng cho mọi ca* (dùng chung với UC 1.33):

| Mã cán bộ | Họ tên | CCCD | Đơn vị công tác | Trạng thái công việc | Trạng thái hợp đồng | Chức vụ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| CB2025101 | Nguyễn Văn An | 001080034501 | Khoa CNTT | Đang công tác | Còn hiệu lực | Trưởng khoa |
| CB2025102 | Trần Minh Đức | 001082034502 | Khoa CNTT | Đang công tác | Chờ gia hạn | – |
| CB2025103 | Lê Văn Cường | 034088034567 | Khoa Kinh tế | Đang công tác | Còn hiệu lực | – |
| CB2025104 | Phạm Thị Dung | 001095034504 | Khoa Kinh tế | Đang chờ xét | Chưa hợp đồng | – |
| CB2025105 | Nguyễn Thị Hoa | 001079034505 | Khoa Kinh tế | Đã thôi việc | Hết hiệu lực | – |
| CB2025107 | Lê Hoàng Long | 001085034507 | Bộ môn Tin học | Đang công tác | Còn hiệu lực | – |
| CB2025108 | Vũ Thị Mai | 001090034508 | Bộ môn Tin học | Đang công tác | Hết hiệu lực | – |

Khoa Môi trường có trên cây tổ chức nhưng chưa có hồ sơ nào. Tổng cộng 7 hồ sơ.

**a) Xét biến X1 – Từ khóa tìm kiếm**

*Ràng buộc:* bắt buộc để tìm kiếm; khớp khi Họ tên chứa từ khóa (không phân biệt chữ hoa / chữ thường) hoặc từ khóa trùng toàn bộ Mã cán bộ; không giới hạn độ dài.

*Phân vùng tương đương* (theo nội dung, so với CSDL mẫu):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | Một phần hoặc toàn bộ Họ tên của ít nhất một hồ sơ, viết đúng chữ hoa / chữ thường | Có | `Nguyễn Văn An`; `Nguyễn` | Các hồ sơ có Họ tên chứa từ khóa |
| X1-V2 | Một phần Họ tên nhưng viết khác chữ hoa / chữ thường | Có | `nguyễn` | Như X1-V1 (không phân biệt hoa thường) |
| X1-V3 | Trùng toàn bộ Mã cán bộ của một hồ sơ (Họ tên không chứa chuỗi này) | Có | `CB2025103` | Đúng hồ sơ có mã đó |
| X1-V4 | Có dữ liệu nhưng không nằm trong Họ tên nào (không phân biệt hoa thường), không trùng Mã nào | Có (không có kết quả) | `Trịnh Xuân Quang` | "Không tìm thấy hồ sơ phù hợp." |
| X1-N1 | Để trống | Không | *(rỗng)* | "Vui lòng nhập từ khóa tìm kiếm" |

*Giá trị biên:* không có – đặc tả không giới hạn độ dài từ khóa (không có `min`, `max`), và "khớp / không khớp" là tập không có thứ tự. Ranh giới "độ dài 0" chính là vùng X1-N1.

*Bảng quyết định của biến X1:*

- **C1:** Từ khóa có dữ liệu. **C2:** Họ tên của ít nhất một hồ sơ chứa từ khóa (không phân biệt hoa thường) hoặc từ khóa trùng một Mã cán bộ.
- **A1:** Báo "Vui lòng nhập từ khóa tìm kiếm", giữ toàn bộ danh sách. **A2:** Danh sách rỗng, "Không tìm thấy hồ sơ phù hợp.". **A3:** Hiển thị các hồ sơ khớp.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X1-N1 | X1-V4 | X1-V1 (`Nguyễn Văn An`, `Nguyễn`), X1-V2, X1-V3 |
| Số giá trị | 1 | 1 | 4 |

*Kiểm tra đầy đủ:* R1 = 2, R2 = 1, R3 = 1 → 4 = 2².

*Kết luận biến X1:* Chốt: **5 vùng** (4 hợp lệ – trong đó X1-V4 hợp lệ nhưng không có kết quả – và 1 không hợp lệ); **0 giá trị biên** (độ dài 0 trùng vùng X1-N1); 3 luật → **6 giá trị kiểm thử** (1 không hợp lệ, 1 hợp lệ nhưng không có kết quả, 4 hợp lệ có kết quả).

**b) Xét biến X2 – Đơn vị công tác (bộ lọc)**

*Ràng buộc:* không bắt buộc; "Tất cả đơn vị" hoặc một đơn vị trên cây tổ chức; chỉ hồ sơ thuộc đơn vị đã chọn được so khớp.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X2-V1 | "Tất cả đơn vị" (mặc định) | Có | *(Tất cả đơn vị)* | So khớp trên cả 7 hồ sơ |
| X2-V2 | Một đơn vị đang có hồ sơ | Có | `Khoa CNTT` | Chỉ so khớp trên hồ sơ của Khoa CNTT (CB2025101, CB2025102) |
| X2-V3 | Một đơn vị chưa có hồ sơ nào | Có (không có kết quả) | `Khoa Môi trường` | "Không tìm thấy hồ sơ phù hợp." với mọi từ khóa có dữ liệu |

*Giá trị biên:* không có – danh sách đơn vị không có thứ tự.

*Kết luận biến X2:* Chốt: **3 vùng** (3 hợp lệ – X2-V3 không có kết quả – 0 không hợp lệ); **0 giá trị biên**; không cần bảng quyết định riêng (mỗi vùng một đầu ra) → **3 giá trị kiểm thử**.

**c) Xét biến X3 – Người thực hiện**

*Ràng buộc:* Phòng TCCB hoặc Phòng TCKT; hai vai trò nhận cùng kết quả. *Phân vùng:* X3-V1 Phòng TCCB; X3-V2 Phòng TCKT (đều hợp lệ). *Giá trị biên:* không có (tập không có thứ tự).

*Kết luận biến X3:* Chốt: **2 vùng** (2 hợp lệ, 0 không hợp lệ); **0 giá trị biên** → **2 giá trị kiểm thử**.

**d) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ / cho kết quả" theo thứ tự kiểm tra RB1–RB2.

- **C1:** Từ khóa có dữ liệu (X1 không thuộc X1-N1). **C2:** Có ít nhất một hồ sơ **thuộc đơn vị X2** khớp từ khóa X1 (X1-V1, V2, V3 kết hợp với X2-V1, V2).
- **A1:** Báo "Vui lòng nhập từ khóa tìm kiếm", danh sách giữ toàn bộ 7 hồ sơ. **A2:** Danh sách rỗng, "Không tìm thấy hồ sơ phù hợp.". **A3:** Hiển thị đúng các hồ sơ khớp, đủ 11 cột, có phân trang.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử (từ mục a–c) | X1-N1 | X1-V4 (với X2-V1); X2-V3 (với X1-V1) | các giá trị hợp lệ của X1, X2, X3 |
| Số ca kiểm thử | 1 | 2 | 4 |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2².

*Số ca của luật R2:* hai nguyên nhân khác nhau làm C2 Sai – từ khóa không khớp ai (X1-V4) và đơn vị không có hồ sơ (X2-V3) – nên mỗi nguyên nhân 1 ca: **2** ca.

*Số ca của luật R3 (có kết quả):* X1 không có giá trị biên nên không có ca "chạy biên"; mỗi giá trị hợp lệ có kết quả của X1, X2, X3 phải xuất hiện ít nhất một lần (mỗi giá trị hợp lệ xuất hiện ít nhất một lần; một ca có thể đổi hai biến so với ca danh nghĩa vì không có biến nào chạy biên):

- 1 ca danh nghĩa: X1-V1 `Nguyễn Văn An`, X2-V1 Tất cả đơn vị, X3-V1 Phòng TCCB.
- 1 ca dùng X1 một phần Họ tên `Nguyễn` và X2-V2 `Khoa CNTT` (để thấy bộ lọc loại hồ sơ CB2025105 ở Khoa Kinh tế).
- 1 ca dùng X1-V2 `nguyễn` (Tất cả đơn vị).
- 1 ca dùng X1-V3 `CB2025103` và X3-V2 Phòng TCKT.
- R3 = 1 + 1 + 1 + 1 = **4** ca.

*Kết luận:* bảng quyết định có 3 luật, suy ra **1 + 2 + 4 = 7 ca kiểm thử** (1 ca báo lỗi, 2 ca không tìm thấy, 4 ca có kết quả).

**e) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* CSDL mẫu ở đầu mục; mặc định đăng nhập Phòng TCCB, bộ lọc "Tất cả đơn vị". Mỗi ca chỉ đổi những giá trị ghi ở cột Dữ liệu.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.29_01** | Từ khóa để trống | R1 – X1-N1 | 1. Đăng nhập Phòng TCCB, chọn menu "Quản lý Hồ sơ".<br>2. Gõ một ký tự vào ô tìm kiếm rồi xóa hết.<br>3. Quan sát danh sách. | Từ khóa: *(rỗng)*; Đơn vị: Tất cả đơn vị | Báo "Vui lòng nhập từ khóa tìm kiếm"; danh sách vẫn hiển thị đủ 7 hồ sơ, kể cả CB2025105 "Đã thôi việc". |
| **TC_UC1.29_02** | Từ khóa không khớp hồ sơ nào | R2 – X1-V4 | 1. Như TC_UC1.29_01 bước 1.<br>2. Gõ từ khóa vào ô tìm kiếm (không nhấn Enter).<br>3. Quan sát danh sách. | Từ khóa: `Trịnh Xuân Quang`; Đơn vị: Tất cả đơn vị | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." |
| **TC_UC1.29_03** | Đơn vị chưa có hồ sơ nào | R2 – X2-V3 | 1. Như TC_UC1.29_01 bước 1.<br>2. Chọn đơn vị ở bộ lọc.<br>3. Gõ từ khóa, quan sát danh sách. | Đơn vị: `Khoa Môi trường`; Từ khóa: `Nguyễn` | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." (dù toàn trường có hồ sơ họ Nguyễn). |
| **TC_UC1.29_04** | Tìm theo họ tên đầy đủ – danh nghĩa | R3 – X1-V1, X2-V1, X3-V1 | Như TC_UC1.29_02. | Từ khóa: `Nguyễn Văn An`; Đơn vị: Tất cả đơn vị | Hiển thị đúng 1 hồ sơ CB2025101 Nguyễn Văn An, đủ 11 cột; danh sách cập nhật ngay khi gõ. |
| **TC_UC1.29_05** | Tìm một phần họ tên trong một đơn vị | R3 – X1-V1, X2-V2 | Như TC_UC1.29_03. | Đơn vị: `Khoa CNTT`; Từ khóa: `Nguyễn` | Hiển thị đúng 1 hồ sơ CB2025101; không hiện CB2025105 Nguyễn Thị Hoa (thuộc Khoa Kinh tế). |
| **TC_UC1.29_06** | Từ khóa viết thường, khác chữ hoa trong họ tên | R3 – X1-V2 | Như TC_UC1.29_02. | Từ khóa: `nguyễn`; Đơn vị: Tất cả đơn vị | Hiển thị 2 hồ sơ CB2025101 Nguyễn Văn An và CB2025105 Nguyễn Thị Hoa ("Đã thôi việc" vẫn được tìm thấy). |
| **TC_UC1.29_07** | Phòng TCKT tìm theo mã cán bộ | R3 – X1-V3, X3-V2 | 1. Đăng nhập Phòng TCKT, chọn menu "Quản lý Hồ sơ".<br>2. Gõ từ khóa, quan sát danh sách. | Từ khóa: `CB2025103`; Đơn vị: Tất cả đơn vị | Hiển thị đúng 1 hồ sơ CB2025103 Lê Văn Cường. |


**1.31. Use Case: Thêm mới Hồ sơ nhân sự**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.31: THÊM MỚI HỒ SƠ NHÂN SỰ

**a) Mục đích và phạm vi**

- *Mục đích:* tạo hồ sơ gốc cho một nhân sự mới về trường, chứa đủ thông tin cá nhân, gia đình, ngân hàng, quá trình công tác, học vấn, bằng cấp, chứng chỉ, lương. Hồ sơ này là điều kiện để ký hợp đồng (UC 1.25), tìm kiếm (UC 1.29) và đánh dấu thôi việc (UC 1.33).
- *Người dùng:* Phòng TCCB (đã đăng nhập).
- *Phạm vi:* luồng chính tạo **một** hồ sơ qua biểu mẫu nhiều tab; luồng A1 tạo **nhiều** hồ sơ từ một file Excel theo file mẫu. Mã cán bộ, Trạng thái hợp đồng, Trạng thái làm việc do hệ thống gán, người dùng không nhập.
- *Cách dùng:* tại màn hình danh sách nhấn "Thêm mới" → nhập các tab → nhấn "Lưu" (hoặc "Hủy"). Luồng A1: nhấn "Thêm mới từ Excel" → tải file mẫu, điền dữ liệu → tải file lên → nhấn "Lưu".

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử hoặc để khớp với hàm xử lý `createEmployee(data)`; đặc tả gốc của Use Case không nêu. Mã số thuế, Số BHXH, Số BHYT không bắt buộc, nhập tự do, không có ràng buộc nên không xét như một biến.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Họ tên | Chuỗi ký tự | Có | Chỉ gồm chữ cái (kể cả chữ có dấu) và khoảng trắng *(giả định)* | – | – | Trống: "Họ tên không được để trống"; ký tự khác: "Họ tên chỉ được chứa chữ cái và khoảng trắng" *(giả định)* |
| X2 | Ngày sinh | Ngày `dd/mm/yyyy` | Có | Ngày có thật trên lịch, đúng định dạng | – | – | Trống: "Ngày sinh không được để trống"; không có thật: "Ngày không hợp lệ" |
| X3 | Giới tính | Danh sách chọn | Có | Nam / Nữ | – | – | "Giới tính không được để trống" |
| X4 | Số CCCD | Chuỗi ký tự | Có | Chỉ gồm chữ số `0–9` | Đúng 12 chữ số: `12 ≤ độ dài ≤ 12` | Chưa có hồ sơ nào trong CSDL dùng số CCCD này *(giả định, theo hàm `createEmployee`)* | Trống, có ký tự khác chữ số hoặc sai độ dài: "Số CCCD/CMND không hợp lệ"; đã có: "Số CCCD/CMND đã tồn tại" |
| X5 | Email | Chuỗi ký tự | Có | Đúng dạng `tên@tên-miền` (có đúng một `@`, sau `@` có ít nhất một dấu `.`) | – | – | Trống: "Email không được để trống"; sai: "Email không hợp lệ" |
| X6 | SĐT liên hệ | Chuỗi ký tự | Có | Chỉ gồm chữ số, các ký tự `+ - ( )` và khoảng trắng | – | – | Trống: "SĐT liên hệ không được để trống"; ký tự khác: "Số điện thoại không hợp lệ (chỉ được nhập số)" |
| X7 | Các thông tin bắt buộc khác: Quê quán, Địa chỉ, Thông tin gia đình (ít nhất 1 dòng *(giả định)*), Ngân hàng (Tên ngân hàng, Số tài khoản), Đảng/Đoàn, Ảnh chân dung, Trình độ học vấn, Bằng cấp (kèm bản PDF), Lương & Phụ cấp | Nhập / chọn / tải tệp theo từng tab | Có | Ảnh chân dung là tệp `.jpg` hoặc `.png` *(giả định)*; bản bằng cấp là tệp `.pdf`; hệ số lương, phụ cấp, trình độ chọn từ danh mục đã cấu hình | – | – | Thiếu: "<Tên trường> không được để trống" (ví dụ "Ảnh chân dung không được để trống"); tệp sai loại: "Ảnh chân dung phải là tệp .jpg hoặc .png" *(giả định)*, "Bằng cấp phải là tệp PDF" *(giả định)* |
| X8 | Quá trình công tác trước khi về trường: Nơi công tác, Từ ngày, Đến ngày | Bảng nhiều dòng; ngày `dd/mm/yyyy` | Có | Hai ngày có thật trên lịch | `Đến ngày > Từ ngày` (bằng nhau không hợp lệ) | – | Trống: "Quá trình công tác không được để trống"; ngày không có thật: "Ngày không hợp lệ"; `Đến ngày ≤ Từ ngày`: "Ngày kết thúc phải sau ngày bắt đầu" |
| X9 | Chứng chỉ: Tên, Nơi cấp, Ngày cấp, Ngày hết hạn, Bản PDF | Bảng nhiều dòng; ngày `dd/mm/yyyy` | Có | Hai ngày có thật trên lịch | `Ngày hết hạn ≥ Ngày cấp` (bằng nhau hợp lệ) | – | Trống: "Thông tin chứng chỉ không được để trống"; ngày không có thật: "Ngày không hợp lệ"; `Ngày hết hạn < Ngày cấp`: "Ngày hết hạn không được trước ngày cấp" |
| X10 | Người nước ngoài và 7 trường mở rộng: Số Visa, Ngày hết hạn Visa, Số Hộ chiếu, Ngày hết hạn Hộ chiếu, Số GPLĐ, Ngày hết hạn GPLĐ, PDF GPLĐ | Hộp chọn (mặc định Không); tích Có thì hiện 7 trường | Không (7 trường bắt buộc khi tích Có) | Ba ngày hết hạn là ngày có thật; PDF GPLĐ là tệp `.pdf` | – | Không tích thì 7 trường ẩn, không kiểm tra | Thiếu: "<Tên trường> không được để trống" (ví dụ "Số Visa không được để trống"); ngày không có thật: "Ngày không hợp lệ"; tệp sai loại: "Giấy phép lao động phải là tệp PDF" *(giả định)* |
| X11 | Đơn vị công tác | Danh sách chọn các đơn vị đang hoạt động | Không *(giả định, ứng với `orgUnitId` của hàm)* | Một đơn vị có trên cây tổ chức | – | Để trống thì hồ sơ chưa gắn đơn vị | – (danh sách chỉ chứa đơn vị có thật) |
| X12 | File Excel (chỉ ở luồng A1) | Tải tệp lên | Có ở A1 | Tệp `.xlsx`, đúng cấu trúc cột của file mẫu; mỗi dòng thỏa ràng buộc X1–X10 như biểu mẫu và CCCD chưa có trong CSDL | – | Chỉ cần một dòng lỗi thì không tạo hồ sơ nào trong file | Sai loại tệp: "Định dạng file không hợp lệ"; sai cột: "File không đúng cấu trúc cột của file mẫu" *(giả định)*; dòng lỗi: liệt kê từng dòng / cột lỗi, ví dụ "Dòng 3: Email không được để trống" |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | Nút "Hủy" | Nhấn "Hủy" khi đang nhập (luồng chính hoặc A1) thì quay lại danh sách nhân sự, không kiểm tra, không lưu (E2). |
| RB2 | X1 → X10 | Khi nhấn "Lưu", hệ thống kiểm tra lần lượt X1, X2, X3, X4 (loại ký tự, độ dài), X5, X6, X7, X8, X9, X10 và báo lỗi ở **trường sai đầu tiên**, đánh dấu tab chứa trường đó *(giả định thứ tự)*; dữ liệu đã nhập được giữ lại (E1). |
| RB3 | X10 → 7 trường mở rộng | Chỉ khi tích "Người nước ngoài" thì 7 trường mở rộng mới hiện ra và mới được kiểm tra. |
| RB4 | X4 ↔ CSDL | Chỉ khi mọi trường hợp lệ, hệ thống mới tra CSDL xem số CCCD đã có chưa (giống thứ tự trong hàm `createEmployee`: kiểm tra định dạng CCCD trước, rồi mới tra trùng). |
| RB5 | Mã cán bộ, Trạng thái | Khi lưu thành công: Mã cán bộ sinh theo mẫu mã đang cấu hình tại thời điểm tạo; Trạng thái hợp đồng "Chưa hợp đồng"; Trạng thái làm việc "Đang chờ xét". Người dùng không nhập. |
| RB6 | X12 ↔ từng dòng | Ở A1: kiểm tra loại tệp → cấu trúc cột → dữ liệu từng dòng; gặp lỗi ở bước nào thì dừng ở bước đó, không tạo hồ sơ nào. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Biểu mẫu: mọi trường hợp lệ, CCCD chưa có, nhấn "Lưu" | "Thêm mới hồ sơ nhân sự thành công"; hồ sơ mới hiện trên danh sách với Mã cán bộ vừa sinh | Thêm 1 hồ sơ (Mã tự sinh, "Chưa hợp đồng", "Đang chờ xét") cùng dữ liệu các tab, tệp đính kèm; ghi lịch sử tạo hồ sơ |
| Một trường X1–X10 sai | Thông báo lỗi của trường sai đầu tiên (bảng b), đánh dấu tab chứa trường đó | Không thay đổi |
| CCCD đã có trong CSDL | "Số CCCD/CMND đã tồn tại" | Không thay đổi |
| Nhấn "Hủy" | Quay lại danh sách nhân sự | Không thay đổi |
| A1: file `.xlsx` đúng mẫu, mọi dòng hợp lệ | "Thêm mới hồ sơ nhân sự thành công" | Thêm k hồ sơ (k = số dòng dữ liệu), mã sinh liên tiếp, cùng trạng thái mặc định |
| A1: file sai loại / sai cấu trúc / có dòng lỗi | Thông báo của X12 | Không tạo hồ sơ nào |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.31: THÊM MỚI HỒ SƠ NHÂN SỰ

*Cách làm:* xét lần lượt từng biến X1–X12 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (loại ký tự, ngày có thật hay không, đã có / chưa có trong CSDL…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài / khoảng giá trị; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng** (luồng chính và luồng A1), từ đó suy ra **bảng ca kiểm thử**.

*CSDL có sẵn:* hồ sơ CB2025103 Lê Văn Cường đang dùng CCCD `034088034567`; đơn vị Khoa CNTT đang hoạt động; mẫu mã đang cấu hình là `CB` + năm + số thứ tự 3 chữ số, năm 2026 đã có 14 hồ sơ. CSDL được khôi phục trước mỗi ca nên mã sinh cho hồ sơ mới luôn là `CB2026015` *(giả định)*.

**a) Xét biến X1 – Họ tên**

*Ràng buộc:* bắt buộc; chỉ chữ cái (kể cả có dấu) và khoảng trắng; không giới hạn độ dài.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X1-V1 | Chỉ chữ cái và khoảng trắng | Có | `Lê Hoàng Long` (ca khác dùng `Anna Müller`) |
| X1-N1 | Có chữ số hoặc ký tự đặc biệt | Không | `Lê Hoàng Long 2` |
| X1-N2 | Để trống | Không | *(trống)* |

*Giá trị biên:* không có – đặc tả không giới hạn độ dài Họ tên.

*Bảng quyết định của biến X1:*

- **C1:** Có dữ liệu. **C2:** Chỉ chữ cái và khoảng trắng.
- **A1:** "Họ tên không được để trống". **A2:** "Họ tên chỉ được chứa chữ cái và khoảng trắng". **A3:** Họ tên hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X1-N2 | X1-N1 | X1-V1 |
| Số giá trị | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2².

*Kết luận biến X1:* Chốt: **3 vùng** (1 hợp lệ, 2 không hợp lệ); **0 giá trị biên**; 3 luật → **3 giá trị kiểm thử** (2 không hợp lệ, 1 hợp lệ; ca người nước ngoài dùng thêm giá trị `Anna Müller` cùng vùng X1-V1).

**b) Xét biến X2 – Ngày sinh**

*Ràng buộc:* bắt buộc; ngày có thật, đúng định dạng `dd/mm/yyyy`. *Phân vùng:* X2-V1 ngày có thật (`15/05/1985`; ca người nước ngoài dùng `20/08/1990`); X2-N1 ngày không có thật (`31/02/1985`); X2-N2 để trống. *Giá trị biên:* không có – đặc tả không so sánh Ngày sinh với ngày nào.

*Bảng quyết định của biến X2:* C1 có dữ liệu, C2 ngày có thật; R1 (F, –) "Ngày sinh không được để trống" ← X2-N2; R2 (T, F) "Ngày không hợp lệ" ← X2-N1; R3 (T, T) hợp lệ ← X2-V1. Kiểm tra đầy đủ: 2 + 1 + 1 = 4 = 2².

*Kết luận biến X2:* Chốt: **3 vùng** (1 hợp lệ, 2 không hợp lệ); **0 giá trị biên**; 3 luật → **3 giá trị kiểm thử** (2 không hợp lệ, 1 hợp lệ).

**c) Xét biến X3 – Giới tính**

*Ràng buộc:* bắt buộc chọn Nam hoặc Nữ. *Phân vùng:* X3-V1 `Nam`; X3-V2 `Nữ`; X3-N1 chưa chọn. *Giá trị biên:* không có (danh sách không có thứ tự).

*Kết luận biến X3:* Chốt: **3 vùng** (2 hợp lệ, 1 không hợp lệ); **0 giá trị biên**; không cần bảng quyết định riêng (mỗi vùng một đầu ra) → **3 giá trị kiểm thử** (2 hợp lệ, 1 không hợp lệ).

**d) Xét biến X4 – Số CCCD**

*Ràng buộc:* bắt buộc; chỉ chữ số; đúng 12 chữ số; chưa có trong CSDL.

*Phân vùng tương đương:* gộp ràng buộc về loại ký tự với ràng buộc "đã có / chưa có trong CSDL" để các vùng **không chồng nhau** (mỗi CCCD rơi vào đúng một vùng):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X4-V1 | Chỉ chữ số, **chưa có** trong CSDL | Có | `001085012399` (ca người nước ngoài dùng `276090012301`) |
| X4-N1 | Có chữ cái, khoảng trắng hoặc ký tự đặc biệt | Không | `00108501239A` (đủ 12 ký tự) |
| X4-N2 | Để trống | Không | *(trống)* |
| X4-N3 | Chỉ chữ số nhưng **đã có** trong CSDL | Không | `034088034567` (của CB2025103 Lê Văn Cường) |

*Giá trị biên* của độ dài (khoảng đóng `12 ≤ độ dài ≤ 12`, bước 1 chữ số, chỉ có nghĩa với dữ liệu chỉ gồm chữ số – vùng X4-V1, X4-N3): `min` = `max` = `nom` = 12; `min-` = 11; `max+` = 13. Vì miền chỉ có một phần tử nên `min+` (13) trùng `max+` và `max-` (11) trùng `min-`, không tính thêm.

| min- | min = nom = max | max+ |
| :---: | :---: | :---: |
| 11: `00108501239` | 12: `001085012399` | 13: `0010850123990` |

*Bảng quyết định của biến X4:*

- **C1:** Có dữ liệu. **C2:** Chỉ gồm chữ số. **C3:** Độ dài đúng 12. **C4:** Chưa có trong CSDL.
- **A1:** "Số CCCD/CMND không hợp lệ". **A2:** "Số CCCD/CMND đã tồn tại". **A3:** CCCD hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A1 | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X4-N2 | X4-N1 | min- = 11, max+ = 13 | X4-N3 | min = nom = max = 12 (thuộc X4-V1) |
| Số giá trị | 1 | 1 | 2 | 1 | 1 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X4:* Chốt: **4 vùng** (1 hợp lệ, 3 không hợp lệ); **3 giá trị biên** 11, 12, 13 (`min+` trùng `max+`, `max-` trùng `min-`; độ dài 0 trùng vùng X4-N2); 5 luật → **6 giá trị kiểm thử** (5 không hợp lệ, 1 hợp lệ).

**e) Xét biến X5 – Email**

*Ràng buộc:* bắt buộc; đúng dạng `tên@tên-miền`. *Phân vùng:* X5-V1 đúng định dạng (`long.lh@tlu.edu.vn`; ca người nước ngoài dùng `anna.m@tlu.edu.vn`); X5-N1 sai định dạng – sau `@` không có tên miền (`long.lh@`); X5-N2 để trống. *Giá trị biên:* không có (không có ràng buộc độ dài).

*Bảng quyết định của biến X5:* C1 có dữ liệu, C2 đúng định dạng; R1 "Email không được để trống" ← X5-N2; R2 "Email không hợp lệ" ← X5-N1; R3 hợp lệ ← X5-V1. Kiểm tra đầy đủ: 4 = 2².

*Kết luận biến X5:* Chốt: **3 vùng** (1 hợp lệ, 2 không hợp lệ); **0 giá trị biên**; 3 luật → **3 giá trị kiểm thử** (2 không hợp lệ, 1 hợp lệ).

**f) Xét biến X6 – SĐT liên hệ**

*Ràng buộc:* bắt buộc; chỉ chữ số, `+ - ( )` và khoảng trắng. *Phân vùng:* X6-V1 chỉ gồm ký tự cho phép (đại diện `0987650001`; ca khác dùng `+84 912 345 678` để phủ dấu `+` và khoảng trắng); X6-N1 có chữ cái (`09876abc01`); X6-N2 để trống. *Giá trị biên:* không có.

*Bảng quyết định của biến X6:* C1 có dữ liệu, C2 chỉ ký tự cho phép; R1 "SĐT liên hệ không được để trống" ← X6-N2; R2 "Số điện thoại không hợp lệ (chỉ được nhập số)" ← X6-N1; R3 hợp lệ ← `0987650001`, `+84 912 345 678`. Kiểm tra đầy đủ: 4 = 2².

*Kết luận biến X6:* Chốt: **3 vùng** (1 hợp lệ, 2 không hợp lệ); **0 giá trị biên**; 3 luật → **4 giá trị kiểm thử** (2 không hợp lệ, 2 hợp lệ – vùng X6-V1 lấy 2 giá trị).

**g) Xét biến X7 – Các thông tin bắt buộc khác**

*Ràng buộc:* các tab Quê quán, Địa chỉ, Gia đình, Ngân hàng, Đảng/Đoàn, Ảnh chân dung, Trình độ, Bằng cấp, Lương & Phụ cấp đều phải có dữ liệu; ảnh chân dung là `.jpg` / `.png`; bản bằng cấp là `.pdf`. Các trường này cùng một loại ràng buộc ("có dữ liệu") nên gộp thành một biến, mỗi vùng chọn một trường đại diện.

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X7-V1 | Đủ mọi trường, ảnh `.jpg` / `.png`, bằng cấp `.pdf` | Có | Quê quán `Nam Định`; Địa chỉ `175 Tây Sơn, Đống Đa, Hà Nội`; Gia đình `Cha: Lê Văn Hùng, sinh 1955`; Ngân hàng `Vietcombank`, `0011004455667`; Đảng/Đoàn: vào Đoàn `26/03/2001`; Ảnh `chan_dung.jpg`; Trình độ `12/12`, `Thạc sĩ`, `Giảng viên`, `Không`; Bằng `Thạc sĩ Khoa học máy tính`, `bang_ths.pdf`; Lương `2,34`, `Phụ cấp ưu đãi nghề` |
| X7-N1 | Thiếu ít nhất một trường bắt buộc | Không | Không tải ảnh chân dung |
| X7-N2 | Đủ mọi trường nhưng ảnh chân dung không phải `.jpg` / `.png` | Không | `chan_dung.pdf` |
| X7-N3 | Đủ mọi trường, ảnh đúng loại nhưng bản bằng cấp không phải `.pdf` | Không | `bang_ths.docx` |

*Giá trị biên:* không có.

*Bảng quyết định của biến X7:* C1 đủ trường, C2 ảnh đúng loại tệp, C3 bằng cấp đúng loại tệp; R1 (F, –, –) "Ảnh chân dung không được để trống" ← X7-N1; R2 (T, F, –) "Ảnh chân dung phải là tệp .jpg hoặc .png" ← X7-N2; R3 (T, T, F) "Bằng cấp phải là tệp PDF" ← X7-N3; R4 (T, T, T) hợp lệ ← X7-V1. Kiểm tra đầy đủ: 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X7:* Chốt: **4 vùng** (1 hợp lệ, 3 không hợp lệ); **0 giá trị biên**; 4 luật → **4 giá trị kiểm thử** (3 không hợp lệ, 1 hợp lệ).

**h) Xét biến X8 – Quá trình công tác**

*Ràng buộc:* bắt buộc; Từ ngày, Đến ngày là ngày có thật; `Đến ngày > Từ ngày`.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X8-V1 | Có Nơi công tác, hai ngày có thật | Có | `Trường ĐH Bách khoa Hà Nội`, từ `01/09/2008` |
| X8-N1 | Có Nơi công tác nhưng có ngày không có thật | Không | Từ `01/09/2008` đến `31/09/2008` |
| X8-N2 | Để trống (không có dòng quá trình công tác) | Không | *(trống)* |

*Giá trị biên* của Đến ngày, chỉ có nghĩa với dữ liệu thuộc X8-V1. Ràng buộc `Đến ngày > Từ ngày` là khoảng **mở** một phía (dấu `>`), bước 1 ngày; với Từ ngày `01/09/2008`: `min` = `02/09/2008`, `min-` = `01/09/2008` (bằng Từ ngày), `min+` = `03/09/2008`. Đặc tả không giới hạn Đến ngày muộn nhất nên không có `max-`, `max`, `max+`; `nom` chọn một giá trị điển hình trong miền: `01/09/2012`.

| min- | min | min+ | nom |
| :---: | :---: | :---: | :---: |
| `01/09/2008` | `02/09/2008` | `03/09/2008` | `01/09/2012` |

*Bảng quyết định của biến X8:*

- **C1:** Có dữ liệu. **C2:** Hai ngày có thật. **C3:** `Đến ngày > Từ ngày`.
- **A1:** "Quá trình công tác không được để trống". **A2:** "Ngày không hợp lệ". **A3:** "Ngày kết thúc phải sau ngày bắt đầu". **A4:** Hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X8-N2 | X8-N1 | min- = `01/09/2008` | min = `02/09/2008`, min+ = `03/09/2008`, nom = `01/09/2012` |
| Số giá trị | 1 | 1 | 1 | 3 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X8:* Chốt: **3 vùng** (1 hợp lệ, 2 không hợp lệ); **4 giá trị biên** `min-`, `min`, `min+`, `nom` (không có `max-`, `max`, `max+`); 4 luật → **6 giá trị kiểm thử** (3 không hợp lệ, 3 hợp lệ).

**i) Xét biến X9 – Chứng chỉ**

*Ràng buộc:* bắt buộc; Ngày cấp, Ngày hết hạn là ngày có thật; `Ngày hết hạn ≥ Ngày cấp`.

*Phân vùng tương đương:* X9-V1 có đủ thông tin, hai ngày có thật (`Chứng chỉ tiếng Anh B2`, `British Council`, cấp `10/05/2024`, `cc_b2.pdf`); X9-N1 có đủ thông tin nhưng có ngày không có thật (hết hạn `31/04/2026`); X9-N2 để trống.

*Giá trị biên* của Ngày hết hạn (khoảng **đóng** một phía, dấu `≥`, bước 1 ngày); với Ngày cấp `10/05/2024`: `min` = `10/05/2024` (bằng Ngày cấp), `min-` = `09/05/2024`, `min+` = `11/05/2024`; không có cận trên nên không có `max-`, `max`, `max+`; `nom` = `10/05/2026`.

| min- | min | min+ | nom |
| :---: | :---: | :---: | :---: |
| `09/05/2024` | `10/05/2024` | `11/05/2024` | `10/05/2026` |

*Bảng quyết định của biến X9:*

- **C1:** Có dữ liệu. **C2:** Hai ngày có thật. **C3:** `Ngày hết hạn ≥ Ngày cấp`.
- **A1:** "Thông tin chứng chỉ không được để trống". **A2:** "Ngày không hợp lệ". **A3:** "Ngày hết hạn không được trước ngày cấp". **A4:** Hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X9-N2 | X9-N1 | min- = `09/05/2024` | min = `10/05/2024`, min+ = `11/05/2024`, nom = `10/05/2026` |
| Số giá trị | 1 | 1 | 1 | 3 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X9:* Chốt: **3 vùng** (1 hợp lệ, 2 không hợp lệ); **4 giá trị biên** `min-`, `min`, `min+`, `nom` (không có `max-`, `max`, `max+`); 4 luật → **6 giá trị kiểm thử** (3 không hợp lệ, 3 hợp lệ).

**j) Xét biến X10 – Người nước ngoài và 7 trường mở rộng**

*Ràng buộc:* không tích thì không kiểm tra; tích Có thì 7 trường bắt buộc, ba ngày hết hạn có thật, PDF GPLĐ là tệp `.pdf`.

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X10-V1 | Không tích "Người nước ngoài" | Có | *(không tích)* |
| X10-V2 | Tích Có, đủ 7 trường, ngày có thật, tệp `.pdf` | Có | Visa `VN2026777`, Hộ chiếu `C7654321`, GPLĐ `LD-2026-101`, ba ngày hết hạn `30/06/2028`, `gpld_anna.pdf` |
| X10-N1 | Tích Có, thiếu ít nhất một trường mở rộng | Không | Số Visa *(trống)* |
| X10-N2 | Tích Có, đủ 7 trường nhưng có ngày hết hạn không có thật | Không | Ngày hết hạn Visa `31/06/2028` |
| X10-N3 | Tích Có, đủ 7 trường, ngày có thật nhưng PDF GPLĐ không phải `.pdf` | Không | `gpld_anna.docx` |

*Giá trị biên:* không có – đặc tả không so sánh các ngày hết hạn với ngày nào.

*Bảng quyết định của biến X10:*

- **C1:** Tích "Người nước ngoài". **C2:** Đủ 7 trường. **C3:** Ba ngày hết hạn có thật. **C4:** PDF GPLĐ đúng loại tệp.
- **A1:** Hợp lệ (không kiểm tra trường mở rộng). **A2:** "Số Visa không được để trống". **A3:** "Ngày không hợp lệ". **A4:** "Giấy phép lao động phải là tệp PDF". **A5:** Hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 |
| Giá trị kiểm thử lấy từ | X10-V1 | X10-N1 | X10-N2 | X10-N3 | X10-V2 |
| Số giá trị | 1 | 1 | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X10:* Chốt: **5 vùng** (2 hợp lệ, 3 không hợp lệ); **0 giá trị biên**; 5 luật → **5 giá trị kiểm thử** (3 không hợp lệ, 2 hợp lệ).

**k) Xét biến X11 – Đơn vị công tác**

*Ràng buộc:* không bắt buộc; chọn từ danh sách đơn vị có thật. *Phân vùng:* X11-V1 để trống (hồ sơ chưa gắn đơn vị); X11-V2 chọn `Khoa CNTT`. Cả hai đều hợp lệ. Trường hợp "đơn vị không tồn tại" không tạo được từ giao diện vì danh sách chỉ chứa đơn vị có thật. *Giá trị biên:* không có.

*Kết luận biến X11:* Chốt: **2 vùng** (2 hợp lệ, 0 không hợp lệ); **0 giá trị biên** → **2 giá trị kiểm thử** (đều hợp lệ).

**l) Xét biến X12 – File Excel (luồng A1)**

*Ràng buộc:* tệp `.xlsx`, đúng cấu trúc cột file mẫu, mọi dòng hợp lệ.

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X12-V1 | `.xlsx` đúng cấu trúc, mọi dòng hợp lệ | Có | `ds_3_nhansu.xlsx` (3 dòng, CCCD `001086012301` → `001086012303`) |
| X12-N1 | Không phải tệp `.xlsx` | Không | `ds_nhansu.csv` |
| X12-N2 | `.xlsx` nhưng thiếu / sai tên cột | Không | `ds_sai_cot.xlsx` (thiếu cột "Số CCCD") |
| X12-N3 | `.xlsx` đúng cấu trúc, có dòng dữ liệu lỗi | Không | `ds_5_thieu.xlsx` (dòng 3 trống Email, dòng 5 Ngày sinh `31/02/1990`) |

*Giá trị biên:* không có.

*Bảng quyết định của biến X12:* C1 tệp `.xlsx`, C2 đúng cấu trúc cột, C3 mọi dòng hợp lệ; R1 (F, –, –) "Định dạng file không hợp lệ" ← X12-N1; R2 (T, F, –) "File không đúng cấu trúc cột của file mẫu" ← X12-N2; R3 (T, T, F) liệt kê dòng lỗi ← X12-N3; R4 (T, T, T) tạo hồ sơ ← X12-V1. Kiểm tra đầy đủ: 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X12:* Chốt: **4 vùng** (1 hợp lệ, 3 không hợp lệ); **0 giá trị biên**; 4 luật → **4 giá trị kiểm thử** (3 không hợp lệ, 1 hợp lệ).

**m) Bảng quyết định cho toàn bộ chức năng**

*Luồng chính (biểu mẫu).* Các điều kiện được tổng hợp từ kết quả phân tích ở mục a–k, theo thứ tự kiểm tra RB1–RB4. C8–C11 kiểm tra cả các nhóm trường có quan hệ với nhau, không chỉ tính hợp lệ của từng ô nhập riêng lẻ.

- **C1:** Người dùng nhấn "Lưu" (không nhấn "Hủy"). **C2:** Họ tên hợp lệ (X1). **C3:** Ngày sinh hợp lệ (X2). **C4:** Đã chọn giới tính (X3). **C5:** CCCD đúng loại ký tự và độ dài (X4-R1…R3 không xảy ra). **C6:** Email hợp lệ (X5). **C7:** SĐT hợp lệ (X6). **C8:** Thông tin bắt buộc khác hợp lệ (X7). **C9:** Quá trình công tác hợp lệ (X8). **C10:** Chứng chỉ hợp lệ (X9). **C11:** Người nước ngoài hợp lệ (X10). **C12:** CCCD chưa có trong CSDL (X4-C4).
- **A1:** Quay lại danh sách, không lưu. **A2:** Báo lỗi Họ tên. **A3:** Báo lỗi Ngày sinh. **A4:** "Giới tính không được để trống". **A5:** "Số CCCD/CMND không hợp lệ". **A6:** Báo lỗi Email. **A7:** Báo lỗi SĐT. **A8:** Báo lỗi thông tin bắt buộc khác. **A9:** Báo lỗi quá trình công tác. **A10:** Báo lỗi chứng chỉ. **A11:** Báo lỗi trường mở rộng. **A12:** "Số CCCD/CMND đã tồn tại". **A13:** Thêm hồ sơ thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 | R11 | R12 | R13 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T | T | T | T | T | T | T | T |
| C2 | – | F | T | T | T | T | T | T | T | T | T | T | T |
| C3 | – | – | F | T | T | T | T | T | T | T | T | T | T |
| C4 | – | – | – | F | T | T | T | T | T | T | T | T | T |
| C5 | – | – | – | – | F | T | T | T | T | T | T | T | T |
| C6 | – | – | – | – | – | F | T | T | T | T | T | T | T |
| C7 | – | – | – | – | – | – | F | T | T | T | T | T | T |
| C8 | – | – | – | – | – | – | – | F | T | T | T | T | T |
| C9 | – | – | – | – | – | – | – | – | F | T | T | T | T |
| C10 | – | – | – | – | – | – | – | – | – | F | T | T | T |
| C11 | – | – | – | – | – | – | – | – | – | – | F | T | T |
| C12 | – | – | – | – | – | – | – | – | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 | A7 | A8 | A9 | A10 | A11 | A12 | A13 |
| Giá trị kiểm thử (từ mục a–k) | dữ liệu chuẩn | X1-R1, R2 | X2-R1, R2 | X3-N1 | X4-R1, R2, R3 (11, 13) | X5-R1, R2 | X6-R1, R2 | X7-R1, R2, R3 | X8-R1, R2, R3 | X9-R1, R2, R3 | X10-R2, R3, R4 | X4-R4 | các giá trị hợp lệ của X1–X11 |
| Số ca kiểm thử | 1 | 2 | 2 | 1 | 4 | 2 | 2 | 3 | 3 | 3 | 3 | 1 | 6 |

*Kiểm tra đầy đủ:* 2048 + 1024 + 512 + 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 4096 = 2¹².

*Số ca của luật R13 (thành công):* theo quy tắc giá trị biên, mỗi lần chỉ cho **một** biến chạy qua giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: X1 `Lê Hoàng Long`, X2 `15/05/1985`, X3 `Nam`, X4 12 chữ số (`min = nom = max`), X5-V1, X6 `0987650001`, X7-V1, X8 nom, X9 nom, X10-V1 (không tích), X11 `Khoa CNTT`.
- X8 chạy qua min, min+: **2** ca. X9 chạy qua min, min+: **2** ca. (X4 chỉ có một giá trị hợp lệ là 12, đã có ở ca danh nghĩa.)
- 1 ca phủ các giá trị hợp lệ còn lại: X3 `Nữ`, X6 `+84 912 345 678`, X10-V2 (người nước ngoài đủ 7 trường), X11-V1 (để trống đơn vị). Vì là một người khác nên X1, X2, X4, X5 dùng giá trị khác của cùng vùng hợp lệ đã ghi ở mục a, b, d, e (`Anna Müller`, `20/08/1990`, `276090012301`, `anna.m@tlu.edu.vn`).
- R13 = 1 + 2 + 2 + 1 = **6** ca; mọi giá trị hợp lệ của X1–X11 đều xuất hiện ít nhất một lần.

*Luồng A1 (Excel).* **C1:** Tệp `.xlsx`. **C2:** Đúng cấu trúc cột. **C3:** Mọi dòng hợp lệ. **A1:** "Định dạng file không hợp lệ". **A2:** "File không đúng cấu trúc cột của file mẫu". **A3:** Liệt kê dòng / cột lỗi, không tạo hồ sơ. **A4:** Tạo k hồ sơ, báo thành công.

| Điều kiện / Hành động | R14 | R15 | R16 | R17 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử (mục l) | X12-N1 | X12-N2 | X12-N3 | X12-V1 |
| Số ca kiểm thử | 1 | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Truy vết các ràng buộc liên trường đã có:* các giá trị ngày được xét như một cặp; hai ngày đều có thể hợp lệ riêng lẻ nhưng cặp ngày vẫn có thể vi phạm thứ tự. Cờ Người nước ngoài quyết định có áp dụng kiểm tra các trường mở rộng hay không.

| Ràng buộc liên trường | Từ phân vùng / giá trị biên đến luật | Ca kiểm thử tương ứng |
| :--- | :--- | :--- |
| Đến ngày công tác phải **sau** Từ ngày | X8: hai ngày bằng nhau → R9; sau 1 hoặc 2 ngày → R13 | `TC_UC1.31_20` (không đạt điều kiện); `TC_UC1.31_29`, `TC_UC1.31_30` (thỏa điều kiện) |
| Ngày hết hạn chứng chỉ không được **trước** Ngày cấp | X9: trước 1 ngày → R10; bằng hoặc sau 1 ngày → R13 | `TC_UC1.31_23` (không đạt điều kiện); `TC_UC1.31_31`, `TC_UC1.31_32` (thỏa điều kiện) |
| Cờ Người nước ngoài chi phối 7 trường mở rộng (RB3) | X10: có tích nhưng thiếu hoặc sai dữ liệu → R11; có tích và đủ dữ liệu, hoặc không tích → R13 | `TC_UC1.31_24`–`TC_UC1.31_26` (có lỗi); `TC_UC1.31_33` (có tích, dữ liệu hợp lệ), `TC_UC1.31_28` (không tích) |

*Giới hạn đặc tả:* chưa có quy tắc liên trường giữa Ngày sinh và thông tin Đảng/Đoàn. Không dùng ví dụ tuổi Đảng làm tiêu chí Đạt/Không đạt cho UC này khi yêu cầu và đầu ra mong đợi chưa được xác nhận.

*Kết luận:* luồng chính có 13 luật, suy ra **1 + 2 + 2 + 1 + 4 + 2 + 2 + 3 + 3 + 3 + 3 + 1 + 6 = 33 ca**; luồng A1 có 4 luật, suy ra **4 ca**. Tổng **37 ca kiểm thử** (30 ca không hợp lệ / hủy, 7 ca thành công). Bảng truy vết trên làm rõ cơ sở của các ca đã có, không cộng thêm ca.

**n) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* "dữ liệu chuẩn" = X1 `Lê Hoàng Long`, X2 `15/05/1985`, X3 `Nam`, X4 `001085012399`, X5 `long.lh@tlu.edu.vn`, X6 `0987650001`, X7 như X7-V1, X8 `Trường ĐH Bách khoa Hà Nội` từ `01/09/2008` đến `01/09/2012`, X9 `Chứng chỉ tiếng Anh B2` cấp `10/05/2024` hết hạn `10/05/2026`, X10 không tích, X11 `Khoa CNTT`. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với dữ liệu chuẩn. Bước chung "như TC_UC1.31_02": 1. Tại danh sách nhân sự nhấn "Thêm mới". 2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu. 3. Nhấn "Lưu".

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.31_01** | Hủy khi đang nhập | R1 | 1. Nhấn "Thêm mới".<br>2. Nhập dữ liệu chuẩn.<br>3. Nhấn "Hủy". | Dữ liệu chuẩn | Quay lại danh sách nhân sự; không có hồ sơ CCCD `001085012399`. |
| **TC_UC1.31_02** | Họ tên để trống | R2 – X1-R1 | 1. Tại danh sách nhân sự nhấn "Thêm mới".<br>2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Lưu". | Họ tên: *(trống)* | Báo "Họ tên không được để trống"; đánh dấu tab Thông tin chung; không tạo hồ sơ. |
| **TC_UC1.31_03** | Họ tên có chữ số | R2 – X1-R2 | Như TC_UC1.31_02. | Họ tên: `Lê Hoàng Long 2` | Báo "Họ tên chỉ được chứa chữ cái và khoảng trắng"; không tạo hồ sơ. |
| **TC_UC1.31_04** | Ngày sinh để trống | R3 – X2-R1 | Như TC_UC1.31_02. | Ngày sinh: *(trống)* | Báo "Ngày sinh không được để trống"; không tạo hồ sơ. |
| **TC_UC1.31_05** | Ngày sinh không có thật | R3 – X2-R2 | Như TC_UC1.31_02. | Ngày sinh: `31/02/1985` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_06** | Chưa chọn giới tính | R4 – X3-N1 | Như TC_UC1.31_02. | Giới tính: *(chưa chọn)* | Báo "Giới tính không được để trống"; không tạo hồ sơ. |
| **TC_UC1.31_07** | CCCD để trống | R5 – X4-R1 | Như TC_UC1.31_02. | CCCD: *(trống)* | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_08** | CCCD có chữ cái | R5 – X4-R2 | Như TC_UC1.31_02. | CCCD: `00108501239A` (12 ký tự) | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_09** | CCCD 11 chữ số (min-) | R5 – X4-R3 | Như TC_UC1.31_02. | CCCD: `00108501239` | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_10** | CCCD 13 chữ số (max+) | R5 – X4-R3 | Như TC_UC1.31_02. | CCCD: `0010850123990` | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_11** | Email để trống | R6 – X5-R1 | Như TC_UC1.31_02. | Email: *(trống)* | Báo "Email không được để trống"; không tạo hồ sơ. |
| **TC_UC1.31_12** | Email sai định dạng | R6 – X5-R2 | Như TC_UC1.31_02. | Email: `long.lh@` | Báo "Email không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_13** | SĐT để trống | R7 – X6-R1 | Như TC_UC1.31_02. | SĐT: *(trống)* | Báo "SĐT liên hệ không được để trống"; không tạo hồ sơ. |
| **TC_UC1.31_14** | SĐT có chữ cái | R7 – X6-R2 | Như TC_UC1.31_02. | SĐT: `09876abc01` | Báo "Số điện thoại không hợp lệ (chỉ được nhập số)"; không tạo hồ sơ. |
| **TC_UC1.31_15** | Thiếu ảnh chân dung | R8 – X7-R1 | Như TC_UC1.31_02. | Ảnh chân dung: *(không tải)* | Báo "Ảnh chân dung không được để trống"; đánh dấu tab Ảnh chân dung; không tạo hồ sơ. |
| **TC_UC1.31_16** | Ảnh chân dung sai loại tệp | R8 – X7-R2 | Như TC_UC1.31_02. | Ảnh chân dung: `chan_dung.pdf` | Báo "Ảnh chân dung phải là tệp .jpg hoặc .png"; không tạo hồ sơ. |
| **TC_UC1.31_17** | Bằng cấp không phải tệp PDF | R8 – X7-R3 | Như TC_UC1.31_02. | Bản bằng cấp: `bang_ths.docx` | Báo "Bằng cấp phải là tệp PDF"; đánh dấu tab Bằng cấp; không tạo hồ sơ. |
| **TC_UC1.31_18** | Không có quá trình công tác | R9 – X8-R1 | Như TC_UC1.31_02. | Quá trình công tác: *(trống)* | Báo "Quá trình công tác không được để trống"; đánh dấu tab Quá trình công tác; không tạo hồ sơ. |
| **TC_UC1.31_19** | Ngày công tác không có thật | R9 – X8-R2 | Như TC_UC1.31_02. | Công tác từ `01/09/2008` đến `31/09/2008` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_20** | Đến ngày bằng Từ ngày (min-) | R9 – X8-R3 | Như TC_UC1.31_02. | Công tác từ `01/09/2008` đến `01/09/2008` | Báo "Ngày kết thúc phải sau ngày bắt đầu"; không tạo hồ sơ. |
| **TC_UC1.31_21** | Không có chứng chỉ | R10 – X9-R1 | Như TC_UC1.31_02. | Chứng chỉ: *(trống)* | Báo "Thông tin chứng chỉ không được để trống"; đánh dấu tab Chứng chỉ; không tạo hồ sơ. |
| **TC_UC1.31_22** | Ngày hết hạn chứng chỉ không có thật | R10 – X9-R2 | Như TC_UC1.31_02. | Chứng chỉ cấp `10/05/2024`, hết hạn `31/04/2026` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_23** | Ngày hết hạn trước Ngày cấp 1 ngày (min-) | R10 – X9-R3 | Như TC_UC1.31_02. | Chứng chỉ cấp `10/05/2024`, hết hạn `09/05/2024` | Báo "Ngày hết hạn không được trước ngày cấp"; không tạo hồ sơ. |
| **TC_UC1.31_24** | Người nước ngoài thiếu Số Visa | R11 – X10-R2 | 1–2. Như TC_UC1.31_02.<br>3. Tích "Người nước ngoài", nhập 7 trường mở rộng như X10-V2, thay trường như cột Dữ liệu.<br>4. Nhấn "Lưu". | Số Visa: *(trống)* | Sau khi tích, hiện thêm 7 trường mở rộng; báo "Số Visa không được để trống"; đánh dấu tab Người nước ngoài; không tạo hồ sơ. |
| **TC_UC1.31_25** | Người nước ngoài – ngày hết hạn Visa không có thật | R11 – X10-R3 | Như TC_UC1.31_24. | Ngày hết hạn Visa: `31/06/2028` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_26** | Người nước ngoài – GPLĐ không phải PDF | R11 – X10-R4 | Như TC_UC1.31_24. | PDF GPLĐ: `gpld_anna.docx` | Báo "Giấy phép lao động phải là tệp PDF"; không tạo hồ sơ. |
| **TC_UC1.31_27** | CCCD đã tồn tại | R12 – X4-R4 | Như TC_UC1.31_02. | CCCD: `034088034567` (của CB2025103) | Báo "Số CCCD/CMND đã tồn tại"; không tạo hồ sơ. |
| **TC_UC1.31_28** | Thêm thành công – giá trị danh nghĩa | R13 – nom | Như TC_UC1.31_02. | Dữ liệu chuẩn (CCCD `001085012399` – 12 chữ số, công tác đến `01/09/2012`, chứng chỉ hết hạn `10/05/2026`, Đơn vị `Khoa CNTT`) | Báo "Thêm mới hồ sơ nhân sự thành công"; sinh mã `CB2026015`; Trạng thái hợp đồng "Chưa hợp đồng", Trạng thái làm việc "Đang chờ xét"; hồ sơ thuộc Khoa CNTT; lịch sử ghi nhận việc tạo hồ sơ. |
| **TC_UC1.31_29** | Đến ngày công tác sau Từ ngày 1 ngày (min) | R13 – X8 min | Như TC_UC1.31_02. | Công tác đến `02/09/2008`; CCCD `001085012400` | Như TC_UC1.31_28. |
| **TC_UC1.31_30** | Đến ngày công tác sau Từ ngày 2 ngày (min+) | R13 – X8 min+ | Như TC_UC1.31_02. | Công tác đến `03/09/2008`; CCCD `001085012401` | Như TC_UC1.31_28. |
| **TC_UC1.31_31** | Ngày hết hạn chứng chỉ bằng Ngày cấp (min) | R13 – X9 min | Như TC_UC1.31_02. | Chứng chỉ hết hạn `10/05/2024`; CCCD `001085012402` | Như TC_UC1.31_28. |
| **TC_UC1.31_32** | Ngày hết hạn chứng chỉ sau Ngày cấp 1 ngày (min+) | R13 – X9 min+ | Như TC_UC1.31_02. | Chứng chỉ hết hạn `11/05/2024`; CCCD `001085012403` | Như TC_UC1.31_28. |
| **TC_UC1.31_33** | Người nước ngoài đủ trường mở rộng, chưa chọn đơn vị | R13 – X3-V2, X6 `+…`, X10-V2, X11-V1 | Như TC_UC1.31_24, để trống Đơn vị công tác. | Họ tên `Anna Müller`, Ngày sinh `20/08/1990`, Giới tính `Nữ`, CCCD `276090012301`, Email `anna.m@tlu.edu.vn`, SĐT `+84 912 345 678`; Visa `VN2026777`, Hộ chiếu `C7654321`, GPLĐ `LD-2026-101` (cùng hết hạn `30/06/2028`), `gpld_anna.pdf`; Đơn vị: *(trống)* | Báo thành công; sinh mã `CB2026015`; "Chưa hợp đồng", "Đang chờ xét"; hồ sơ chưa gắn đơn vị; lưu đủ 7 trường mở rộng. |
| **TC_UC1.31_34** | Excel – tệp không phải .xlsx | R14 – X12-N1 | 1. Nhấn "Thêm mới từ Excel".<br>2. Tải tệp lên, nhấn "Lưu". | Tệp: `ds_nhansu.csv` | Báo "Định dạng file không hợp lệ"; không tạo hồ sơ nào. |
| **TC_UC1.31_35** | Excel – sai cấu trúc cột | R15 – X12-N2 | Như TC_UC1.31_34. | Tệp: `ds_sai_cot.xlsx` (thiếu cột "Số CCCD") | Báo "File không đúng cấu trúc cột của file mẫu"; không tạo hồ sơ nào. |
| **TC_UC1.31_36** | Excel – có dòng dữ liệu lỗi | R16 – X12-N3 | Như TC_UC1.31_34. | Tệp: `ds_5_thieu.xlsx` (5 dòng; dòng 3 trống Email, dòng 5 Ngày sinh `31/02/1990`) | Báo "Dòng 3: Email không được để trống", "Dòng 5: Ngày không hợp lệ"; không tạo hồ sơ nào (kể cả 3 dòng đúng); quay lại bước tải tệp. |
| **TC_UC1.31_37** | Excel – file mẫu hợp lệ | R17 – X12-V1 | 1. Nhấn "Thêm mới từ Excel", tải file mẫu.<br>2. Điền 3 dòng hợp lệ, tải lên, nhấn "Lưu". | Tệp: `ds_3_nhansu.xlsx` (CCCD `001086012301` → `001086012303`) | Màn hình có liên kết tải file mẫu; tạo 3 hồ sơ mã `CB2026015` → `CB2026017`, đều "Chưa hợp đồng", "Đang chờ xét"; báo thành công. |


**1.33. Use Case: Đánh dấu thôi việc nhân sự**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.33: ĐÁNH DẤU THÔI VIỆC NHÂN SỰ

**a) Mục đích và phạm vi**

- *Mục đích:* ghi nhận việc một nhân sự rời trường: chuyển trạng thái làm việc sang "Đã thôi việc", kết thúc hợp đồng còn lại, gỡ khỏi đơn vị công tác và khóa tài khoản liên kết để nhân sự không còn truy cập hệ thống, không còn được tính vào đơn vị.
- *Người dùng:* Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần **một** nhân sự đã có hồ sơ; hồ sơ không bị xóa (vẫn tìm thấy ở UC 1.29). Nếu nhân sự còn hợp đồng "Còn hiệu lực", hợp đồng được thanh lý trước hạn ngay trong chức năng này (luồng A1), không phải thực hiện riêng UC 1.28.
- *Cách dùng:* tại danh sách nhân sự chọn "Đánh dấu thôi việc" ở một nhân sự → nhập Ngày thôi việc, Lý do thôi việc (và Lý do thanh lý hợp đồng nếu được yêu cầu) → nhấn "Xác nhận" (hoặc "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử hoặc để khớp với hàm xử lý `terminateEmployee(id, data)`; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Nhân sự được chọn | Chọn trên danh sách hồ sơ | Có | Hồ sơ đã có; trạng thái làm việc khác "Đã thôi việc" | – | Không giữ chức vụ quản lý (Trưởng khoa, Trưởng bộ môn…) | Đã thôi việc: "Nhân sự này đã được đánh dấu thôi việc trước đó." (không mở hộp thoại); giữ chức vụ: "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." |
| X2 | Trạng thái hợp đồng hiện tại của nhân sự | Không nhập, hệ thống đọc từ CSDL | – | Còn hiệu lực / Chờ gia hạn / trạng thái khác (Hết hiệu lực, Chưa hợp đồng) | – | "Còn hiệu lực": hiện cảnh báo thanh lý trước hạn, yêu cầu X5, HĐ → "Hết hiệu lực". "Chờ gia hạn": không yêu cầu X5 nhưng HĐ vẫn → "Hết hiệu lực". Khác: không yêu cầu X5, HĐ giữ nguyên | – (quyết định đầu ra) |
| X3 | Ngày thôi việc | Ngày `dd/mm/yyyy` | Có | Ngày có thật trên lịch, đúng định dạng | – (đặc tả không so sánh với ngày hiện tại hay ngày của HĐ) | – | Trống: "Ngày thôi việc không được để trống"; không có thật: "Ngày thôi việc không hợp lệ" |
| X4 | Lý do thôi việc | Chuỗi ký tự | Có | Chuỗi bất kỳ; khoảng trắng hai đầu bị bỏ, chỉ gồm khoảng trắng coi như để trống *(giả định)* | `1 ≤ độ dài ≤ 1000` ký tự (sau khi bỏ khoảng trắng hai đầu) | – | Trống: "Lý do thôi việc không được để trống"; quá dài: "Lý do thôi việc không được quá 1000 ký tự" |
| X5 | Lý do thanh lý hợp đồng trước hạn | Chuỗi ký tự; chỉ hiện khi X2 = "Còn hiệu lực" | Có khi X2 = "Còn hiệu lực" | Như X4: khoảng trắng hai đầu bị bỏ, chỉ gồm khoảng trắng coi như để trống *(giả định)* | `1 ≤ độ dài ≤ 1000` ký tự (sau khi bỏ khoảng trắng hai đầu) | – | Trống: hiện lại cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." và đánh dấu trường *(giả định, đúng thông báo của hàm `terminateEmployee`)*; quá dài: "Lý do thanh lý hợp đồng không được quá 1000 ký tự" |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 → chức năng | Nhân sự "Đã thôi việc" được phát hiện **ngay khi nhấn "Đánh dấu thôi việc"**: hệ thống báo "Nhân sự này đã được đánh dấu thôi việc trước đó." và không mở hộp thoại (E1) *(giả định: chọn cách hiển thị thông báo, không vô hiệu hóa nút, đúng thông báo của hàm `terminateEmployee`)*. |
| RB2 | X2 → X5 | Khi mở hộp thoại, nếu X2 = "Còn hiệu lực" thì hiện cảnh báo thanh lý trước hạn và trường X5 (A1); trạng thái khác thì X5 ẩn, không kiểm tra. |
| RB3 | Nút "Hủy" | Chọn "Hủy" trong hộp thoại thì quay lại danh sách, không kiểm tra, không thay đổi (E3). |
| RB4 | X3 → X4 → X1 → X5 | Khi nhấn "Xác nhận", hệ thống kiểm tra lần lượt X3, X4 (biểu mẫu), rồi chức vụ của nhân sự (E2), rồi X5 nếu X2 = "Còn hiệu lực" – đúng thứ tự trạng thái → chức vụ → hợp đồng trong hàm `terminateEmployee`; gặp lỗi ở bước nào thì dừng ở bước đó *(giả định thứ tự)*. |
| RB5 | "Đã thôi việc" ↔ HĐ, đơn vị, tài khoản | Bốn thay đổi (trạng thái làm việc, HĐ nếu "Còn hiệu lực" / "Chờ gia hạn", rời đơn vị, khóa tài khoản) xảy ra cùng nhau khi xác nhận hợp lệ; lỗi ở bất kỳ bước nào thì không thay đổi gì. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Hợp lệ, HĐ "Còn hiệu lực" (A1) | Cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." khi mở hộp thoại, rồi "Đánh dấu thôi việc thành công" | "Đã thôi việc", lưu Ngày và Lý do thôi việc; HĐ "Hết hiệu lực", lưu Lý do thanh lý; rời đơn vị; tài khoản liên kết "Bị khóa" |
| Hợp lệ, HĐ "Chờ gia hạn" | "Đánh dấu thôi việc thành công", không có cảnh báo thanh lý | Như trên nhưng không có Lý do thanh lý; HĐ "Hết hiệu lực" |
| Hợp lệ, HĐ trạng thái khác | "Đánh dấu thôi việc thành công", không có cảnh báo thanh lý | "Đã thôi việc", lưu Ngày và Lý do; rời đơn vị; tài khoản "Bị khóa"; HĐ giữ nguyên |
| Nhân sự đã thôi việc | "Nhân sự này đã được đánh dấu thôi việc trước đó.", không mở hộp thoại (E1) | Không thay đổi |
| Nhân sự đang giữ chức vụ quản lý | "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." (E2) | Không thay đổi |
| X3, X4 hoặc X5 sai | Thông báo của trường sai (bảng b), không cho xác nhận | Không thay đổi |
| Chọn "Hủy" | Quay lại danh sách nhân sự (E3) | Không thay đổi |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.33: ĐÁNH DẤU THÔI VIỆC NHÂN SỰ

*Cách làm:* xét lần lượt từng biến X1–X5 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (trạng thái của hồ sơ trong CSDL, ngày có thật hay không, có / không có dữ liệu…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**.

*CSDL mẫu* (dùng chung với UC 1.29; khôi phục trước mỗi ca):

| Mã cán bộ | Họ tên | Đơn vị công tác | Trạng thái công việc | Trạng thái hợp đồng | Chức vụ | Tài khoản |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| CB2025101 | Nguyễn Văn An | Khoa CNTT | Đang công tác | Còn hiệu lực | Trưởng khoa | Hoạt động |
| CB2025102 | Trần Minh Đức | Khoa CNTT | Đang công tác | Chờ gia hạn | – | Hoạt động |
| CB2025103 | Lê Văn Cường | Khoa Kinh tế | Đang công tác | Còn hiệu lực | – | Hoạt động |
| CB2025104 | Phạm Thị Dung | Khoa Kinh tế | Đang chờ xét | Chưa hợp đồng | – | Hoạt động |
| CB2025105 | Nguyễn Thị Hoa | Khoa Kinh tế | Đã thôi việc | Hết hiệu lực | – | Bị khóa |
| CB2025107 | Lê Hoàng Long | Bộ môn Tin học | Đang công tác | Còn hiệu lực (đến 31/12/2027) | – | Hoạt động |
| CB2025108 | Vũ Thị Mai | Bộ môn Tin học | Đang công tác | Hết hiệu lực | – | Hoạt động |

Ký hiệu `L×n`, `T×n` là chuỗi gồm n chữ `L`, n chữ `T`.

**a) Xét biến X1 – Nhân sự được chọn**

*Ràng buộc:* hồ sơ đã có; chưa "Đã thôi việc"; không giữ chức vụ quản lý.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | "Đang công tác", không giữ chức vụ | Có | `CB2025108` Vũ Thị Mai | Mở hộp thoại thôi việc |
| X1-V2 | "Đang chờ xét", không giữ chức vụ | Có | `CB2025104` Phạm Thị Dung | Mở hộp thoại thôi việc |
| X1-N1 | "Đã thôi việc" | Không | `CB2025105` Nguyễn Thị Hoa | E1: "Nhân sự này đã được đánh dấu thôi việc trước đó.", không mở hộp thoại |
| X1-N2 | Chưa thôi việc, đang giữ chức vụ quản lý | Không | `CB2025101` Nguyễn Văn An (Trưởng khoa) | E2: "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." |

*Giá trị biên:* không có – trạng thái làm việc, chức vụ là tập không có thứ tự.

*Bảng quyết định của biến X1:* C1 chưa "Đã thôi việc", C2 không giữ chức vụ; R1 (F, –) E1 ← X1-N1; R2 (T, F) E2 ← X1-N2; R3 (T, T) hợp lệ ← X1-V1, X1-V2. Kiểm tra đầy đủ: 2 + 1 + 1 = 4 = 2².

*Kết luận biến X1:* Chốt: **4 vùng** (2 hợp lệ, 2 không hợp lệ); **0 giá trị biên**; 3 luật → **4 giá trị kiểm thử** (2 hợp lệ, 2 không hợp lệ).

**b) Xét biến X2 – Trạng thái hợp đồng hiện tại**

*Ràng buộc:* không phải lỗi; quyết định có yêu cầu X5 và kết quả của hợp đồng.

| Vùng | Dữ liệu trong vùng | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- |
| X2-V1 | "Còn hiệu lực" | `CB2025107` Lê Hoàng Long | Cảnh báo thanh lý, yêu cầu X5; HĐ → "Hết hiệu lực" |
| X2-V2 | "Chờ gia hạn" | `CB2025102` Trần Minh Đức | Không yêu cầu X5; HĐ → "Hết hiệu lực" |
| X2-V3 | Trạng thái khác | `CB2025108` (Hết hiệu lực); `CB2025104` (Chưa hợp đồng) | Không yêu cầu X5; HĐ giữ nguyên |

*Giá trị biên:* không có (tập không có thứ tự).

*Kết luận biến X2:* Chốt: **3 vùng** (3 hợp lệ, 0 không hợp lệ); **0 giá trị biên**; không cần bảng quyết định riêng (mỗi vùng một đầu ra) → **4 giá trị kiểm thử** (vùng X2-V3 lấy 2 giá trị để phủ cả "Hết hiệu lực" lẫn "Chưa hợp đồng").

**c) Xét biến X3 – Ngày thôi việc**

*Ràng buộc:* bắt buộc; ngày có thật, đúng định dạng; không so sánh với ngày nào khác. *Phân vùng:* X3-V1 ngày có thật (`30/09/2026`); X3-N1 ngày không có thật (`31/09/2026`); X3-N2 để trống. *Giá trị biên:* không có – không có ràng buộc so sánh nên không có miền có thứ tự để lấy biên.

*Bảng quyết định của biến X3:* C1 có dữ liệu, C2 ngày có thật; R1 "Ngày thôi việc không được để trống" ← X3-N2; R2 "Ngày thôi việc không hợp lệ" ← X3-N1; R3 hợp lệ ← X3-V1. Kiểm tra đầy đủ: 4 = 2².

*Kết luận biến X3:* Chốt: **3 vùng** (1 hợp lệ, 2 không hợp lệ); **0 giá trị biên**; 3 luật → **3 giá trị kiểm thử** (2 không hợp lệ, 1 hợp lệ).

**d) Xét biến X4 – Lý do thôi việc**

*Ràng buộc:* bắt buộc; `1 ≤ độ dài ≤ 1000` ký tự.

*Phân vùng tương đương:* X4-V1 có ít nhất một ký tự khác khoảng trắng (đại diện `Chuyển công tác theo nguyện vọng`); X4-N1 không có dữ liệu – để trống hoặc chỉ gồm khoảng trắng (hai giá trị: *(trống)* và `"   "` 3 dấu cách). Lý do là văn bản tự do nên không chia thêm vùng theo loại ký tự.

*Giá trị biên* của độ dài (khoảng đóng `1..1000`, bước 1 ký tự), chỉ có nghĩa với dữ liệu thuộc X4-V1: `nom` = ⌊(1 + 1000) / 2⌋ = 500.

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 0 (trùng X4-N1, không tính thêm) | 1: `N` | 2: `NV` | 500: `L×500` | 999: `L×999` | 1000: `L×1000` | 1001: `L×1001` |

*Bảng quyết định của biến X4:*

- **C1:** Có dữ liệu. **C2:** Độ dài ≤ 1000.
- **A1:** "Lý do thôi việc không được để trống". **A2:** "Lý do thôi việc không được quá 1000 ký tự". **A3:** Hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X4-N1: *(trống)*, `"   "` | max+ = 1001 | min = 1, min+ = 2, nom = 500, max- = 999, max = 1000 |
| Số giá trị | 2 | 1 | 5 |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2².

*Kết luận biến X4:* Chốt: **2 vùng** (1 hợp lệ, 1 không hợp lệ); **6 giá trị biên** min, min+, nom, max-, max, max+ (`min-` = 0 trùng X4-N1); 3 luật → **8 giá trị kiểm thử** (3 không hợp lệ, 5 hợp lệ).

**e) Xét biến X5 – Lý do thanh lý hợp đồng trước hạn**

*Ràng buộc:* chỉ yêu cầu khi X2 = "Còn hiệu lực"; khi đó bắt buộc, `1 ≤ độ dài ≤ 1000` ký tự.

*Phân vùng tương đương:* X5-V0 trường ẩn (X2 khác "Còn hiệu lực", không kiểm tra); X5-V1 có ít nhất một ký tự khác khoảng trắng (đại diện `Thỏa thuận chấm dứt HĐ trước hạn`); X5-N1 không có dữ liệu – để trống hoặc chỉ gồm khoảng trắng (*(trống)*, `"   "`).

*Giá trị biên* (khoảng đóng `1..1000`, như X4): `min-` = 0 (trùng X5-N1), `min` = 1: `T`, `min+` = 2: `TT`, `nom` = 500: `T×500`, `max-` = 999: `T×999`, `max` = 1000: `T×1000`, `max+` = 1001: `T×1001`.

*Bảng quyết định của biến X5:*

- **C1:** X2 = "Còn hiệu lực" (trường hiện ra). **C2:** Có dữ liệu. **C3:** Độ dài ≤ 1000.
- **A1:** Không kiểm tra X5. **A2:** Hiện lại cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn.", đánh dấu trường. **A3:** "Lý do thanh lý hợp đồng không được quá 1000 ký tự". **A4:** Hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X5-V0 (đã có ở X2-V2, X2-V3) | X5-N1: *(trống)*, `"   "` | max+ = 1001 | min = 1, min+ = 2, nom = 500, max- = 999, max = 1000 |
| Số giá trị | 0 (không thêm) | 2 | 1 | 5 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X5:* Chốt: **3 vùng** (2 hợp lệ – X5-V0, X5-V1 – và 1 không hợp lệ); **6 giá trị biên** min, min+, nom, max-, max, max+ (`min-` = 0 trùng X5-N1); 4 luật → **8 giá trị kiểm thử** (3 không hợp lệ, 5 hợp lệ); luật R1 không sinh giá trị mới vì đã được phủ bởi các giá trị X2-V2, X2-V3.

**f) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (mục a–e); thứ tự điều kiện là thứ tự kiểm tra ở RB1–RB4. C6 nhận 3 giá trị: **CL** "Còn hiệu lực", **CG** "Chờ gia hạn", **K** trạng thái khác.

- **C1:** Nhân sự chưa "Đã thôi việc" (X1). **C2:** Người dùng nhấn "Xác nhận" (không "Hủy"). **C3:** Ngày thôi việc hợp lệ (X3). **C4:** Lý do thôi việc hợp lệ (X4). **C5:** Nhân sự không giữ chức vụ quản lý (X1). **C6:** Trạng thái hợp đồng (X2). **C7:** Lý do thanh lý hợp lệ (X5, chỉ xét khi C6 = CL).
- **A1:** E1 – "Nhân sự này đã được đánh dấu thôi việc trước đó.", không mở hộp thoại. **A2:** E3 – quay lại danh sách, không thay đổi. **A3:** Báo lỗi Ngày thôi việc. **A4:** Báo lỗi Lý do thôi việc. **A5:** E2 – "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc.". **A6:** Báo lỗi Lý do thanh lý (A2, A3 của X5). **A7:** "Đánh dấu thôi việc thành công": "Đã thôi việc", rời đơn vị, tài khoản "Bị khóa". **A8:** HĐ → "Hết hiệu lực". **A9:** Lưu Lý do thanh lý.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T | T | T | T |
| C2 | – | F | T | T | T | T | T | T | T |
| C3 | – | – | F | T | T | T | T | T | T |
| C4 | – | – | – | F | T | T | T | T | T |
| C5 | – | – | – | – | F | T | T | T | T |
| C6 | – | – | – | – | – | CL | CL | CG | K |
| C7 | – | – | – | – | – | F | T | – | – |
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 | A7, A8, A9 | A7, A8 | A7 |
| Giá trị kiểm thử (từ mục a–e) | X1-N1 | dữ liệu chuẩn | X3-R1, R2 | X4-R1, R2 | X1-N2 | X5-R2, R3 | X5-R4 | X2-V2 | X4-R3, X1-V2, X2-V3 |
| Số ca kiểm thử | 1 | 1 | 2 | 3 | 1 | 3 | 5 | 1 | 6 |

*Kiểm tra đầy đủ* (C6 có 3 giá trị, `–` ở C6 tính ×3, các điều kiện khác ×2; tổng số tổ hợp 2⁶ × 3 = 192): R1 = 96, R2 = 48, R3 = 24, R4 = 12, R5 = 6, R6 = 1, R7 = 1, R8 = 2, R9 = 2 → 96 + 48 + 24 + 12 + 6 + 1 + 1 + 2 + 2 = 192.

*Số ca của các luật thành công:* mỗi lần chỉ cho **một** biến chạy qua giá trị biên, các biến còn lại giữ giá trị danh nghĩa (Ngày thôi việc `30/09/2026`):

- **R7** (HĐ "Còn hiệu lực", nhân sự CB2025107, Lý do thôi việc `Định cư nước ngoài`): X5 chạy qua nom, min, min+, max-, max → **5** ca.
- **R8** (HĐ "Chờ gia hạn", CB2025102): X2-V2 → **1** ca.
- **R9** (HĐ trạng thái khác): 1 ca danh nghĩa CB2025108 với X4 nom = 500; X4 chạy qua min, min+, max-, max → 4 ca; 1 ca X1-V2 "Đang chờ xét" với X2 "Chưa hợp đồng" (CB2025104) → R9 = 1 + 4 + 1 = **6** ca.

*Kết luận:* bảng quyết định có 9 luật, suy ra **1 + 1 + 2 + 3 + 1 + 3 + 5 + 1 + 6 = 23 ca kiểm thử** (11 ca không hợp lệ / hủy, 12 ca thành công).

**g) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* "dữ liệu chuẩn" = Nhân sự `CB2025108` Vũ Thị Mai, Ngày thôi việc `30/09/2026`, Lý do thôi việc `Chuyển công tác theo nguyện vọng`. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với dữ liệu chuẩn. CSDL mẫu ở đầu mục, khôi phục trước mỗi ca. Bước chung "như TC_UC1.33_03": 1. Tại danh sách nhân sự, chọn "Đánh dấu thôi việc" ở nhân sự. 2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu. 3. Nhấn "Xác nhận".

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.33_01** | Nhân sự đã thôi việc | R1 – X1-N1 | 1. Tại danh sách nhân sự, tìm nhân sự.<br>2. Nhấn "Đánh dấu thôi việc". | Nhân sự: `CB2025105` Nguyễn Thị Hoa ("Đã thôi việc") | Báo "Nhân sự này đã được đánh dấu thôi việc trước đó."; không mở hộp thoại; dữ liệu không đổi. |
| **TC_UC1.33_02** | Hủy trong hộp thoại | R2 | 1. Chọn "Đánh dấu thôi việc" ở nhân sự.<br>2. Nhập dữ liệu chuẩn.<br>3. Nhấn "Hủy".<br>4. Mở lại hồ sơ. | Dữ liệu chuẩn | Quay lại danh sách nhân sự; CB2025108 vẫn "Đang công tác" tại Bộ môn Tin học, tài khoản "Hoạt động". |
| **TC_UC1.33_03** | Ngày thôi việc để trống | R3 – X3-R1 | 1. Tại danh sách nhân sự, chọn "Đánh dấu thôi việc" ở nhân sự.<br>2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Xác nhận". | Ngày thôi việc: *(trống)* | Báo "Ngày thôi việc không được để trống"; không cho xác nhận; trạng thái, đơn vị, tài khoản không đổi. |
| **TC_UC1.33_04** | Ngày thôi việc không có thật | R3 – X3-R2 | Như TC_UC1.33_03. | Ngày thôi việc: `31/09/2026` | Báo "Ngày thôi việc không hợp lệ"; không thay đổi dữ liệu. |
| **TC_UC1.33_05** | Lý do thôi việc để trống (min-) | R4 – X4-R1 | Như TC_UC1.33_03. | Lý do thôi việc: *(trống)* | Báo "Lý do thôi việc không được để trống"; không thay đổi dữ liệu. |
| **TC_UC1.33_06** | Lý do thôi việc chỉ gồm khoảng trắng | R4 – X4-R1 | Như TC_UC1.33_03. | Lý do thôi việc: `"   "` (3 dấu cách) | Báo "Lý do thôi việc không được để trống"; không thay đổi dữ liệu. |
| **TC_UC1.33_07** | Lý do thôi việc 1001 ký tự (max+) | R4 – X4-R2 | Như TC_UC1.33_03. | Lý do thôi việc: `L×1001` | Báo "Lý do thôi việc không được quá 1000 ký tự"; không thay đổi dữ liệu. |
| **TC_UC1.33_08** | Nhân sự đang giữ chức vụ Trưởng khoa | R5 – X1-N2 | Như TC_UC1.33_03. | Nhân sự: `CB2025101` Nguyễn Văn An; Lý do: `Nghỉ hưu` | Báo "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."; vẫn "Đang công tác", HĐ vẫn "Còn hiệu lực", tài khoản "Hoạt động". |
| **TC_UC1.33_09** | HĐ còn hiệu lực, Lý do thanh lý để trống (min-) | R6 – X5-R2 | 1. Chọn "Đánh dấu thôi việc" ở nhân sự.<br>2. Nhập Ngày, Lý do thôi việc, Lý do thanh lý như cột Dữ liệu.<br>3. Nhấn "Xác nhận". | Nhân sự: `CB2025107` Lê Hoàng Long; Lý do thôi việc: `Định cư nước ngoài`; Lý do thanh lý: *(trống)* | Khi mở hộp thoại hiện cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." và trường Lý do thanh lý; khi xác nhận hiện lại cảnh báo, đánh dấu trường; HĐ vẫn "Còn hiệu lực", vẫn "Đang công tác". |
| **TC_UC1.33_10** | HĐ còn hiệu lực, Lý do thanh lý chỉ gồm khoảng trắng | R6 – X5-R2 | Như TC_UC1.33_09. | Như TC_UC1.33_09, Lý do thanh lý: `"   "` (3 dấu cách) | Như TC_UC1.33_09: hiện lại cảnh báo thanh lý, đánh dấu trường; không thay đổi dữ liệu. |
| **TC_UC1.33_11** | HĐ còn hiệu lực, Lý do thanh lý 1001 ký tự (max+) | R6 – X5-R3 | Như TC_UC1.33_09. | Như TC_UC1.33_09, Lý do thanh lý: `T×1001` | Báo "Lý do thanh lý hợp đồng không được quá 1000 ký tự"; không thay đổi dữ liệu. |
| **TC_UC1.33_12** | HĐ còn hiệu lực – thanh lý thành công, giá trị danh nghĩa | R7 – X5 nom | Như TC_UC1.33_09. | Như TC_UC1.33_09, Lý do thanh lý: `T×500` | Có cảnh báo thanh lý khi mở hộp thoại; báo "Đánh dấu thôi việc thành công"; "Đã thôi việc", lưu Ngày `30/09/2026` và Lý do; HĐ "Hết hiệu lực", lưu Lý do thanh lý đủ 500 ký tự; gỡ khỏi Bộ môn Tin học; tài khoản "Bị khóa". |
| **TC_UC1.33_13** | Lý do thanh lý 1 ký tự (min) | R7 – X5 min | Như TC_UC1.33_09. | Như TC_UC1.33_09, Lý do thanh lý: `T` | Như TC_UC1.33_12 (Lý do thanh lý `T`). |
| **TC_UC1.33_14** | Lý do thanh lý 2 ký tự (min+) | R7 – X5 min+ | Như TC_UC1.33_09. | Như TC_UC1.33_09, Lý do thanh lý: `TT` | Như TC_UC1.33_12. |
| **TC_UC1.33_15** | Lý do thanh lý 999 ký tự (max-) | R7 – X5 max- | Như TC_UC1.33_09. | Như TC_UC1.33_09, Lý do thanh lý: `T×999` | Như TC_UC1.33_12. |
| **TC_UC1.33_16** | Lý do thanh lý 1000 ký tự (max) | R7 – X5 max | Như TC_UC1.33_09. | Như TC_UC1.33_09, Lý do thanh lý: `T×1000` | Như TC_UC1.33_12 (lưu đủ 1000 ký tự). |
| **TC_UC1.33_17** | HĐ "Chờ gia hạn" | R8 – X2-V2 | Như TC_UC1.33_03. | Nhân sự: `CB2025102` Trần Minh Đức; Lý do: `Không có nhu cầu ký tiếp` | Không hiện cảnh báo thanh lý, không có trường Lý do thanh lý; báo thành công; HĐ "Hết hiệu lực"; "Đã thôi việc", gỡ khỏi Khoa CNTT, tài khoản "Bị khóa". |
| **TC_UC1.33_18** | HĐ đã hết hiệu lực – giá trị danh nghĩa | R9 – X1-V1, X2-V3, X4 nom | Như TC_UC1.33_03. | Nhân sự: `CB2025108` Vũ Thị Mai; Lý do: `L×500` | Không hiện cảnh báo thanh lý; báo thành công; "Đã thôi việc", lưu Lý do đủ 500 ký tự; gỡ khỏi Bộ môn Tin học; HĐ vẫn "Hết hiệu lực"; tài khoản "Bị khóa". |
| **TC_UC1.33_19** | Lý do thôi việc 1 ký tự (min) | R9 – X4 min | Như TC_UC1.33_03. | Lý do: `N` | Như TC_UC1.33_18 (Lý do `N`). |
| **TC_UC1.33_20** | Lý do thôi việc 2 ký tự (min+) | R9 – X4 min+ | Như TC_UC1.33_03. | Lý do: `NV` | Như TC_UC1.33_18. |
| **TC_UC1.33_21** | Lý do thôi việc 999 ký tự (max-) | R9 – X4 max- | Như TC_UC1.33_03. | Lý do: `L×999` | Như TC_UC1.33_18. |
| **TC_UC1.33_22** | Lý do thôi việc 1000 ký tự (max) | R9 – X4 max | Như TC_UC1.33_03. | Lý do: `L×1000` | Như TC_UC1.33_18 (lưu đủ 1000 ký tự). |
| **TC_UC1.33_23** | Nhân sự đang chờ xét, chưa có hợp đồng | R9 – X1-V2, X2-V3 | Như TC_UC1.33_03. | Nhân sự: `CB2025104` Phạm Thị Dung; Lý do: `Không nhận việc` | Không hiện cảnh báo thanh lý; báo thành công; "Đã thôi việc", gỡ khỏi Khoa Kinh tế; trạng thái hợp đồng vẫn "Chưa hợp đồng"; tài khoản "Bị khóa". |
