**1. Quản lý người dùng, cơ cấu tổ chức (UC 1.1--.12)**

**1.1. Use Case: Đăng nhập**

+-------------------------------------------+----------------------------------------------------------------------------------------------------+
| Tên use case                              | Đăng nhập                                                                                          |
+===========================================+====================================================================================================+
| Tác nhân chính                            | Quản trị viên, Phòng TCCB, Phòng TCKT, Cán bộ nhân sự                                              |
+-------------------------------------------+----------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Cho phép người dùng xác thực và truy cập vào hệ thống dựa trên thông tin tài khoản được cấp.       |
+-------------------------------------------+----------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                           |
+-------------------------------------------+----------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Người dùng truy cập địa chỉ web của hệ thống.                                                      |
+-------------------------------------------+----------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đã được cấp tài khoản.                                                                  |
+-------------------------------------------+----------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Người dùng được chuyển đến trang chủ tương ứng với vai trò.                                        |
+-------------------------------------------+----------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Người dùng không đăng nhập được và vẫn ở màn hình Đăng nhập.                                       |
+-------------------------------------------+----------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Người dùng truy cập địa chỉ web của hệ thống.\                                                 |
|                                           | 2. Hệ thống hiển thị màn hình Đăng nhập.\                                                          |
|                                           | 3. Người dùng nhập Tên đăng nhập (Mã cán bộ) và Mật khẩu.\                                         |
|                                           | 4. Người dùng nhấn nút "Đăng nhập".\                                                               |
|                                           | 5. Hệ thống kiểm tra tính hợp lệ của dữ liệu nhập (không được để trống).\                          |
|                                           | 6. Hệ thống xác thực thông tin tài khoản với cơ sở dữ liệu.\                                       |
|                                           | 7. Hệ thống kiểm tra trạng thái tài khoản (Đang hoạt động / Bị khóa).\                             |
|                                           | 8. Hệ thống xác định vai trò của người dùng.\                                                      |
|                                           | 9. Hệ thống chuyển hướng người dùng đến trang chủ tương ứng.                                       |
+-------------------------------------------+----------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | **A1: Đăng nhập khi đã có phiên hợp lệ**\                                                          |
|                                           | A1.1. Tại bước 1, người dùng truy cập trang Đăng nhập khi đã có phiên đăng nhập hợp lệ.\           |
|                                           | A1.2. Hệ thống tự động chuyển hướng người dùng đến trang chủ tương ứng.\                           |
|                                           | A1.3. Use case kết thúc.                                                                           |
+-------------------------------------------+----------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Sai Tên đăng nhập hoặc Mật khẩu**\                                                           |
|                                           | E1.1. Tại bước 6, hệ thống xác thực thông tin không khớp.\                                         |
|                                           | E1.2. Hệ thống hiển thị thông báo "Tên đăng nhập hoặc mật khẩu không đúng".\                       |
|                                           | E1.3. Luồng quay lại bước 3.                                                                       |
|                                           |                                                                                                    |
|                                           | **E2: Tài khoản bị khóa**\                                                                         |
|                                           | E2.1. Tại bước 7, hệ thống phát hiện tài khoản ở trạng thái "Bị khóa".\                            |
|                                           | E2.2. Hệ thống hiển thị thông báo "Tài khoản của bạn đã bị khóa. Vui lòng liên hệ Quản trị viên".\ |
|                                           | E2.3. Use case kết thúc.                                                                           |
|                                           |                                                                                                    |
|                                           | **E3: Thiếu thông tin đăng nhập**\                                                                 |
|                                           | E3.1. Tại bước 5, hệ thống phát hiện Tên đăng nhập hoặc Mật khẩu bị để trống.\                     |
|                                           | E3.2. Hệ thống hiển thị thông báo "Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu".\               |
|                                           | E3.3. Luồng quay lại bước 3.                                                                       |
+-------------------------------------------+----------------------------------------------------------------------------------------------------+

### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.1: ĐĂNG NHẬP

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP) yếu/mạnh, Bảng quyết định (Decision Table), Giá trị đặc biệt, Sơ đồ chuyển trạng thái (xem UC 1.2 mục c và UC 1.7 mục c), Kiểm thử dựa trên kinh nghiệm (SQL injection, dò mật khẩu, phiên đăng nhập)*

*Dữ liệu chuẩn bị dùng chung cho UC 1.1 – 1.7 (khôi phục CSDL kiểm thử trước mỗi ca, trừ các ca ghi rõ dùng kết quả của ca khác):*

| Mã cán bộ (Tên đăng nhập) | Họ tên | Email | Vai trò | Trạng thái tài khoản | Mật khẩu |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `CB001` | Nguyễn Văn An | `an.nv@tlu.edu.vn` | Quản trị viên | Đang hoạt động | `Admin@2026` |
| `CB002` | Trần Thị Bình | `binh.tt@tlu.edu.vn` | Phòng TCCB | Đang hoạt động | `Tccb@2026` |
| `CB003` | Lê Văn Cường | `cuong.lv@tlu.edu.vn` | Phòng TCKT | Đang hoạt động | `Tckt@2026` |
| `CB004` | Phạm Thị Dung | `dung.pt@tlu.edu.vn` | Cán bộ nhân sự | Đang hoạt động | `Canbo@2026` |
| `CB005` | Hoàng Văn Em | `em.hv@tlu.edu.vn` | Cán bộ nhân sự | Bị khóa | `Khoa@2026` |
| `CB006` | Nguyễn Thị Hoa | `hoa.nt@tlu.edu.vn` | Phòng TCCB | Bị khóa | `Hoa@2026` |
| `CB007` | Vũ Minh Khang | `khang.vm@tlu.edu.vn` | Quản trị viên | Đang hoạt động | `Khang@2026` |

*Ngoài ra: hồ sơ nhân sự `CB010` (Đỗ Văn Long) và `CB011` (Bùi Thị Mai) đã tồn tại nhưng chưa có tài khoản; mã `CB998`, `CB999` không tồn tại trong hệ thống.*

*Quy ước cột "Kỹ thuật": EP – phân vùng tương đương; BVA – phân tích giá trị biên; "Đoán lỗi" – kiểm thử dựa trên kinh nghiệm; "Ca sử dụng" – kiểm thử theo các luồng của use case, dùng để phủ các luồng thay thế/ngoại lệ trong đặc tả.*

**a) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Tên đăng nhập (Mã cán bộ, bắt buộc) | V1: Mã cán bộ đã được cấp tài khoản | N1: Để trống; N2: Chỉ gồm khoảng trắng; N3: Không tồn tại trong hệ thống |
| Mật khẩu (bắt buộc) | V2: Đúng mật khẩu của tài khoản | N4: Để trống; N5: Sai mật khẩu |
| Trạng thái tài khoản | V3: "Đang hoạt động" | N6: "Bị khóa" |
| Vai trò của tài khoản | V4: Quản trị viên; V5: Phòng TCCB; V6: Phòng TCKT; V7: Cán bộ nhân sự | — |
| Phiên đăng nhập khi truy cập trang Đăng nhập | V8: Chưa có phiên; V9: Đã có phiên hợp lệ (luồng A1) | — |

Số ca **yếu** = số lớp lớn nhất của các miền, số ca **mạnh** = tích số lớp của các miền. Xét 3 biến có lớp không hợp lệ:

| Biến | Các lớp | Số lớp |
| :--- | :--- | :---: |
| Tên đăng nhập | V1, N1, N2, N3 | 4 |
| Mật khẩu | V2, N4, N5 | 3 |
| Trạng thái tài khoản | V3, N6 | 2 |

→ **Yếu** = max(4, 3, 2) = **4 ca**; **Mạnh** = 4 × 3 × 2 = **24 ca**.

Vai trò và phiên đăng nhập chỉ có lớp hợp lệ, không làm đổi kết quả tính; chúng được phủ riêng bởi TC_UC1.1_01, TC_UC1.1_02 (4 vai trò) và TC_UC1.1_13 (luồng A1). Với lớp N3 (tài khoản không tồn tại), mật khẩu "đúng" và trạng thái tài khoản không xác định được, nên mọi tổ hợp chứa N3 đều cho kết quả E1.

*Lớp tương đương yếu* (ghép theo đường chéo, lớp nào hết thì quay vòng):

| TT | Tên đăng nhập | Mật khẩu | Trạng thái | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V2 | V3 | Đăng nhập thành công, vào trang chủ theo vai trò | TC_UC1.1_01 |
| 2 | N1 | N4 | N6 | E3 — thiếu thông tin (dừng ở bước 5) | TC_UC1.1_05 |
| 3 | N2 | N5 | V3 | E3 — Tên đăng nhập chỉ có khoảng trắng coi như trống | TC_UC1.1_06 |
| 4 | N3 | V2 | N6 | E1 — tài khoản không tồn tại | TC_UC1.1_07 |

*Lớp tương đương mạnh* (24 ca; Tên đăng nhập đổi chậm nhất, Trạng thái đổi nhanh nhất):

| TT | Tên đăng nhập | Mật khẩu | Trạng thái | Kết quả mong đợi |
| :---: | :---: | :---: | :---: | :--- |
| 1 | V1 | V2 | V3 | Đăng nhập thành công |
| 2 | V1 | V2 | N6 | E2 |
| 3 | V1 | N4 | V3 | E3 |
| 4 | V1 | N4 | N6 | E3 |
| 5 | V1 | N5 | V3 | E1 |
| 6 | V1 | N5 | N6 | E1 |
| 7 | N1 | V2 | V3 | E3 |
| 8 | N1 | V2 | N6 | E3 |
| … | … | … | … | … |
| 24 | N3 | N5 | N6 | E1 |

Phân bố kết quả: 1 ca thành công (ca 1); 1 ca E2 (ca 2); 16 ca E3 (12 ca có Tên đăng nhập thuộc N1, N2 và 4 ca có Mật khẩu thuộc N4); 6 ca E1 (4 ca có N3 và 2 ca V1 + N5). Tổng 1 + 1 + 16 + 6 = 24. Ca 6 (tài khoản bị khóa nhưng nhập sai mật khẩu) cho E1 chứ không phải E2 vì bước 6 (xác thực) diễn ra trước bước 7 (kiểm tra trạng thái) — được kiểm riêng ở TC_UC1.1_11.

*Nhận xét:* ở bảng yếu, lớp N4, N5, N6 bị **che** vì lỗi thiếu thông tin (bước 5) hoặc sai tài khoản (bước 6) được phát hiện trước. Bảng ca kiểm thử chi tiết bổ sung mỗi lớp không hợp lệ một ca riêng (TC_UC1.1_04, 08, 10).

**b) Bảng quyết định**

Điều kiện (theo thứ tự kiểm tra ở bước 5, 6, 7 của luồng chính):

- **C1:** Tên đăng nhập và Mật khẩu đều được nhập.
- **C2:** Thông tin tài khoản khớp với cơ sở dữ liệu.
- **C3:** Tài khoản ở trạng thái "Đang hoạt động".

Hành động:

- **A1:** Thông báo "Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu", quay lại bước 3 (E3).
- **A2:** Thông báo "Tên đăng nhập hoặc mật khẩu không đúng", quay lại bước 3 (E1).
- **A3:** Thông báo "Tài khoản của bạn đã bị khóa. Vui lòng liên hệ Quản trị viên", use case kết thúc (E2).
- **A4:** Xác định vai trò, chuyển hướng đến trang chủ tương ứng (bước 8, 9).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1: Nhập đủ Tên đăng nhập và Mật khẩu | F | T | T | T |
| C2: Thông tin khớp CSDL | – | F | T | T |
| C3: Tài khoản "Đang hoạt động" | – | – | F | T |
| A1: Thông báo thiếu thông tin (E3) | X | | | |
| A2: Thông báo sai Tên đăng nhập hoặc mật khẩu (E1) | | X | | |
| A3: Thông báo tài khoản bị khóa (E2) | | | X | |
| A4: Chuyển đến trang chủ theo vai trò | | | | X |
| Ca kiểm thử tương ứng | TC_UC1.1_03 → TC_UC1.1_06 | TC_UC1.1_07 → TC_UC1.1_09, TC_UC1.1_11 | TC_UC1.1_10 | TC_UC1.1_01, TC_UC1.1_02 |

*Kiểm tra đầy đủ* (mỗi `–` tính ×2): R1 = 2² = 4, R2 = 2¹ = 2, R3 = 1, R4 = 1. Tổng = 4 + 2 + 1 + 1 = 8 = 2³. *Nhất quán:* các cột khác nhau ở ít nhất một điều kiện có giá trị xác định (C1 tách R1 khỏi các cột còn lại, C2 tách R2, C3 tách R3 với R4), nên không có hai cột cùng khớp một tổ hợp.

**c) Giá trị đặc biệt và đoán lỗi**

| Giá trị / tình huống | Ý nghĩa | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- |
| Mật khẩu `admin@2026` cho `CB001` | Chỉ khác mật khẩu đúng ở chữ hoa/thường | E1 *(giả định: mật khẩu phân biệt hoa/thường)* | TC_UC1.1_09 |
| Tên đăng nhập `" CB001 "` | Có khoảng trắng đầu/cuối | Đăng nhập thành công *(giả định: hệ thống bỏ khoảng trắng đầu/cuối của Tên đăng nhập)* | TC_UC1.1_17 |
| `' OR '1'='1' --` | Chuỗi SQL injection | E1, không đăng nhập được | TC_UC1.1_14 |
| Sai mật khẩu nhiều lần liên tiếp | Dò mật khẩu (brute-force) | Mỗi lần E1; *(giả định)* có cơ chế hạn chế số lần thử | TC_UC1.1_15 |
| So sánh thông báo khi sai tên và khi sai mật khẩu | Dò tài khoản tồn tại | Cùng một thông báo E1 | TC_UC1.1_12 |

**d) Các kỹ thuật không áp dụng**

- *Giá trị biên:* đặc tả không quy định độ dài Tên đăng nhập, Mật khẩu hay miền giá trị số nào; quy tắc độ dài mật khẩu chỉ xuất hiện ở UC 1.3 và được phân tích biên tại đó.
- *Chuyển trạng thái:* sự kiện "Đăng nhập" nằm trong sơ đồ trạng thái phiên đăng nhập ở UC 1.2 mục (c) (T1, T2, T4) và sơ đồ trạng thái tài khoản ở UC 1.7 mục (c) (T4 và ô S2 × e6).

**e) Giả định**

- Mật khẩu phân biệt chữ hoa/thường; Tên đăng nhập được bỏ khoảng trắng đầu/cuối; Tên đăng nhập chỉ gồm khoảng trắng được coi là để trống (E3).
- Đặc tả chưa quy định cơ chế chống dò mật khẩu (giới hạn số lần sai, CAPTCHA, tạm khóa). Ngưỡng dùng trong TC_UC1.1_15 là 5 lần sai liên tiếp.
- Tài khoản không tồn tại, sai mật khẩu, hoặc tài khoản bị khóa nhưng sai mật khẩu đều trả về cùng thông báo E1 (bước 6 trước bước 7), không tiết lộ tài khoản có tồn tại hay đang bị khóa.
- Trang chủ của mỗi vai trò có tiêu đề/menu riêng để phân biệt; đặc tả không mô tả nội dung trang chủ.

**f) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.1_01** | Đăng nhập thành công với tài khoản Quản trị viên | EP (V1, V2, V3, V4), Bảng quyết định (R4) | Chưa có phiên đăng nhập. Tài khoản `CB001` đang hoạt động. | 1. Truy cập địa chỉ web của hệ thống.<br>2. Nhập Tên đăng nhập và Mật khẩu.<br>3. Nhấn "Đăng nhập". | Tên đăng nhập: `CB001`<br>Mật khẩu: `Admin@2026` | Hệ thống hiển thị màn hình Đăng nhập ở bước 1. Sau khi nhấn "Đăng nhập", người dùng được chuyển đến trang chủ tương ứng vai trò Quản trị viên. | Positive |
| **TC_UC1.1_02** | Đăng nhập thành công với từng vai trò còn lại | EP (V5, V6, V7), Bảng quyết định (R4) | Chưa có phiên đăng nhập. Các tài khoản `CB002`, `CB003`, `CB004` đang hoạt động. | 1. Lần lượt đăng nhập bằng từng tài khoản.<br>2. Quan sát trang được chuyển đến.<br>3. Đăng xuất trước lần tiếp theo. | Lần 1: `CB002` / `Tccb@2026`<br>Lần 2: `CB003` / `Tckt@2026`<br>Lần 3: `CB004` / `Canbo@2026` | Mỗi lần đều đăng nhập thành công và được chuyển đến đúng trang chủ của vai trò Phòng TCCB, Phòng TCKT, Cán bộ nhân sự (bước 8, 9). | Positive |
| **TC_UC1.1_03** | Bỏ trống Tên đăng nhập | EP (N1), Bảng quyết định (R1) | Đang ở màn hình Đăng nhập. | 1. Để trống Tên đăng nhập, nhập Mật khẩu.<br>2. Nhấn "Đăng nhập". | Tên đăng nhập: *(trống)*<br>Mật khẩu: `Admin@2026` | Thông báo "Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu" (E3). Vẫn ở màn hình Đăng nhập, quay lại bước nhập thông tin. | Negative |
| **TC_UC1.1_04** | Bỏ trống Mật khẩu | EP (N4), Bảng quyết định (R1) | Đang ở màn hình Đăng nhập. | 1. Nhập Tên đăng nhập, để trống Mật khẩu.<br>2. Nhấn "Đăng nhập". | Tên đăng nhập: `CB001`<br>Mật khẩu: *(trống)* | Thông báo "Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu" (E3). Vẫn ở màn hình Đăng nhập. | Negative |
| **TC_UC1.1_05** | Bỏ trống cả Tên đăng nhập và Mật khẩu | EP (N1, N4), Bảng quyết định (R1) | Đang ở màn hình Đăng nhập. | 1. Không nhập gì.<br>2. Nhấn "Đăng nhập". | Tên đăng nhập: *(trống)*<br>Mật khẩu: *(trống)* | Thông báo "Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu" (E3). Vẫn ở màn hình Đăng nhập. | Negative |
| **TC_UC1.1_06** | Tên đăng nhập chỉ gồm khoảng trắng | Đoán lỗi (N2), Bảng quyết định (R1) | Đang ở màn hình Đăng nhập. | 1. Nhập Tên đăng nhập chỉ gồm dấu cách và một mật khẩu bất kỳ.<br>2. Nhấn "Đăng nhập". | Tên đăng nhập: `"     "`<br>Mật khẩu: `Sai@123` | Hệ thống coi Tên đăng nhập là trống, thông báo "Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu" (E3) *(giả định)*. Không đăng nhập được. | Negative |
| **TC_UC1.1_07** | Tên đăng nhập không tồn tại | EP (N3), Bảng quyết định (R2) | Đang ở màn hình Đăng nhập. Mã `CB999` không tồn tại. | 1. Nhập Tên đăng nhập không tồn tại và một mật khẩu.<br>2. Nhấn "Đăng nhập". | Tên đăng nhập: `CB999`<br>Mật khẩu: `Khoa@2026` | Thông báo "Tên đăng nhập hoặc mật khẩu không đúng" (E1). Vẫn ở màn hình Đăng nhập, quay lại bước 3. | Negative |
| **TC_UC1.1_08** | Sai mật khẩu với tài khoản đang hoạt động | EP (N5), Bảng quyết định (R2) | Đang ở màn hình Đăng nhập. | 1. Nhập Tên đăng nhập đúng, Mật khẩu sai.<br>2. Nhấn "Đăng nhập". | Tên đăng nhập: `CB001`<br>Mật khẩu: `Admin@2025` | Thông báo "Tên đăng nhập hoặc mật khẩu không đúng" (E1). Vẫn ở màn hình Đăng nhập. | Negative |
| **TC_UC1.1_09** | Mật khẩu chỉ khác chữ hoa/thường | Giá trị đặc biệt, Bảng quyết định (R2) | Đang ở màn hình Đăng nhập. | 1. Nhập Tên đăng nhập đúng, Mật khẩu đổi chữ hoa thành chữ thường.<br>2. Nhấn "Đăng nhập". | Tên đăng nhập: `CB001`<br>Mật khẩu: `admin@2026` | *(Giả định: mật khẩu phân biệt hoa/thường.)* Thông báo "Tên đăng nhập hoặc mật khẩu không đúng" (E1). Không đăng nhập được. | Negative |
| **TC_UC1.1_10** | Đăng nhập bằng tài khoản bị khóa, mật khẩu đúng | EP (N6), Bảng quyết định (R3), Chuyển trạng thái (ô S2 × e6, UC 1.7) | Tài khoản `CB005` ở trạng thái "Bị khóa". | 1. Nhập Tên đăng nhập và Mật khẩu đúng của `CB005`.<br>2. Nhấn "Đăng nhập". | Tên đăng nhập: `CB005`<br>Mật khẩu: `Khoa@2026` | Thông báo "Tài khoản của bạn đã bị khóa. Vui lòng liên hệ Quản trị viên" (E2). Use case kết thúc, không tạo phiên đăng nhập, người dùng vẫn ở màn hình Đăng nhập. | Negative |
| **TC_UC1.1_11** | Tài khoản bị khóa nhưng nhập sai mật khẩu | EP (tổ hợp V1, N5, N6 của bảng mạnh), Bảng quyết định (R2) | Tài khoản `CB005` ở trạng thái "Bị khóa". | 1. Nhập Tên đăng nhập `CB005` và mật khẩu sai.<br>2. Nhấn "Đăng nhập". | Tên đăng nhập: `CB005`<br>Mật khẩu: `Sai@2026` | Thông báo "Tên đăng nhập hoặc mật khẩu không đúng" (E1), không hiển thị thông báo tài khoản bị khóa (bước 6 xác thực trước bước 7 kiểm tra trạng thái). | Negative / Security |
| **TC_UC1.1_12** | Thông báo lỗi không tiết lộ Tên đăng nhập có tồn tại hay không | Đoán lỗi (dò tài khoản) | Đang ở màn hình Đăng nhập. | 1. Đăng nhập với Tên đăng nhập không tồn tại, ghi lại thông báo.<br>2. Đăng nhập với Tên đăng nhập đúng, mật khẩu sai, ghi lại thông báo.<br>3. So sánh hai thông báo. | Lần 1: `CB999` / `Abc@2026`<br>Lần 2: `CB002` / `Abc@2026` | Cả hai lần đều hiển thị đúng một thông báo "Tên đăng nhập hoặc mật khẩu không đúng" (E1), giống hệt nhau về nội dung và vị trí hiển thị. | Negative / Security |
| **TC_UC1.1_13** | Truy cập trang Đăng nhập khi đã có phiên hợp lệ | Ca sử dụng – luồng A1, Chuyển trạng thái (T4, UC 1.2) | Đã đăng nhập bằng `CB002` (Phòng TCCB), phiên còn hiệu lực. | 1. Trên cùng trình duyệt, mở tab mới.<br>2. Nhập trực tiếp địa chỉ trang Đăng nhập. | Tài khoản đang đăng nhập: `CB002` | Hệ thống không hiển thị biểu mẫu Đăng nhập mà tự động chuyển hướng đến trang chủ của vai trò Phòng TCCB (A1.2). Use case kết thúc. | Positive |
| **TC_UC1.1_14** | Nhập chuỗi SQL injection vào Tên đăng nhập và Mật khẩu | Đoán lỗi (SQL injection) | Đang ở màn hình Đăng nhập. | 1. Lần lượt nhập các chuỗi tấn công.<br>2. Nhấn "Đăng nhập" sau mỗi lần. | Lần 1: Tên `' OR '1'='1' --`, Mật khẩu `abc`<br>Lần 2: Tên `CB001`, Mật khẩu `' OR '1'='1`<br>Lần 3: Tên `admin'--`, Mật khẩu `x` | Cả 3 lần đều hiển thị "Tên đăng nhập hoặc mật khẩu không đúng" (E1), không đăng nhập được vào bất kỳ tài khoản nào, không hiển thị lỗi CSDL hay thông tin kỹ thuật. | Negative / Security |
| **TC_UC1.1_15** | Nhập sai mật khẩu liên tiếp nhiều lần (dò mật khẩu) | Đoán lỗi (brute-force) | Tài khoản `CB004` đang hoạt động. | 1. Nhập sai mật khẩu của `CB004` 5 lần liên tiếp.<br>2. Lần thứ 6 nhập mật khẩu đúng. | Lần 1 → 5: `CB004` / `Sai@0001` … `Sai@0005`<br>Lần 6: `CB004` / `Canbo@2026` | Lần 1 → 5 đều hiển thị "Tên đăng nhập hoặc mật khẩu không đúng" (E1). *(Giả định, đặc tả chưa quy định:)* sau 5 lần sai hệ thống áp dụng biện pháp hạn chế (tạm dừng đăng nhập trong một khoảng thời gian hoặc yêu cầu CAPTCHA) để chống dò mật khẩu. Nếu lần 6 đăng nhập ngay được mà không có hạn chế nào thì ghi nhận là rủi ro bảo mật cần làm rõ với đặc tả. | Negative / Security |
| **TC_UC1.1_16** | Mật khẩu được che khi nhập và không lộ sau khi gửi | Đoán lỗi (bảo mật) | Đang ở màn hình Đăng nhập. | 1. Nhập Mật khẩu, quan sát ô nhập.<br>2. Nhấn "Đăng nhập" với mật khẩu sai.<br>3. Quan sát thanh địa chỉ và ô Mật khẩu sau khi hiển thị lỗi. | Tên đăng nhập: `CB001`<br>Mật khẩu: `Admin@2025` | Ô Mật khẩu hiển thị ký tự che (dấu chấm/sao). Thanh địa chỉ không chứa mật khẩu. Sau khi báo lỗi E1, mật khẩu đã nhập không hiển thị dạng rõ. | Negative / Security |
| **TC_UC1.1_17** | Tên đăng nhập có khoảng trắng đầu/cuối | Giá trị đặc biệt | Đang ở màn hình Đăng nhập. | 1. Nhập Tên đăng nhập có dấu cách ở hai đầu, Mật khẩu đúng.<br>2. Nhấn "Đăng nhập". | Tên đăng nhập: `" CB001 "`<br>Mật khẩu: `Admin@2026` | *(Giả định: hệ thống bỏ khoảng trắng đầu/cuối của Tên đăng nhập.)* Đăng nhập thành công, chuyển đến trang chủ vai trò Quản trị viên. | Positive |
| **TC_UC1.1_18** | Mã phiên được cấp mới sau khi đăng nhập | Đoán lỗi (phiên đăng nhập) | Chưa có phiên đăng nhập. Mở công cụ nhà phát triển của trình duyệt. | 1. Mở màn hình Đăng nhập, ghi lại giá trị cookie phiên (nếu có).<br>2. Đăng nhập thành công.<br>3. Ghi lại giá trị cookie phiên sau đăng nhập và so sánh. | Tên đăng nhập: `CB002`<br>Mật khẩu: `Tccb@2026` | *(Giả định theo yêu cầu an toàn phiên.)* Giá trị mã phiên sau đăng nhập khác giá trị trước đăng nhập; mã phiên cũ không dùng được để truy cập trang chủ. | Negative / Security |

**1.2. Use Case: Đăng xuất**

  ------------------------------------------------------------------------------------------------------------------------------
  Tên use case                                Đăng xuất
  ------------------------------------------- ----------------------------------------------------------------------------------
  Tác nhân chính                              Quản trị viên, Phòng TCCB, Phòng TCKT, Cán bộ nhân sự

  Mục đích (mô tả)                            Cho phép người dùng thoát khỏi phiên làm việc hiện tại một cách an toàn.

  Mức độ ưu tiên (Priority)                   Bắt buộc

  Điều kiện kích hoạt (Trigger)               Người dùng chọn "Đăng xuất".

  Điều kiện tiên quyết (Precondition)         Người dùng đang trong phiên đăng nhập hợp lệ.

  Điều kiện thành công (Post-condition)       Phiên đăng nhập hiện tại bị hủy và người dùng được chuyển về màn hình Đăng nhập.

  Điều kiện thất bại                          Phiên đăng nhập không được hủy do lỗi hệ thống.

  Luồng sự kiện chính (Basic Flow)            1\. Người dùng chọn "Đăng xuất".\
                                              2. Hệ thống hiển thị hộp thoại yêu cầu xác nhận đăng xuất.\
                                              3. Người dùng xác nhận đăng xuất.\
                                              4. Hệ thống hủy phiên đăng nhập hiện tại.\
                                              5. Hệ thống chuyển hướng về màn hình Đăng nhập.

  Luồng sự kiện thay thế (Alternative Flow)   **A1: Hủy đăng xuất**\
                                              A1.1. Tại bước 3, người dùng chọn "Hủy".\
                                              A1.2. Hệ thống đóng hộp thoại xác nhận.\
                                              A1.3. Use case kết thúc.

  Luồng sự kiện ngoại lệ (Exception Flow)     **E1: Lỗi hệ thống khi hủy phiên**\
                                              E1.1. Tại bước 4, hệ thống gặp lỗi khi hủy phiên đăng nhập.\
                                              E1.2. Hệ thống hiển thị thông báo "Không thể đăng xuất. Vui lòng thử lại sau."\
                                              E1.3. Use case kết thúc.
  ------------------------------------------------------------------------------------------------------------------------------

### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.2: ĐĂNG XUẤT

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Sơ đồ chuyển trạng thái (State Transition) cho phiên đăng nhập, Phân vùng tương đương (EP) yếu/mạnh, Kiểm thử dựa trên kinh nghiệm (phiên đăng nhập)*

*Dữ liệu dùng chung: xem bảng dữ liệu chuẩn bị ở đầu UC 1.1.*

**a) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Trạng thái phiên khi chọn "Đăng xuất" | V1: Phiên đăng nhập hợp lệ | N1: Phiên đã hết hạn *(giả định)* |
| Lựa chọn trên hộp thoại xác nhận | V2: Xác nhận; V3: "Hủy" (luồng A1) | — |
| Kết quả hủy phiên ở bước 4 | V4: Hủy phiên thành công | N2: Lỗi hệ thống khi hủy phiên (E1) |
| Vai trò người dùng | V5: Quản trị viên; V6: Phòng TCCB; V7: Phòng TCKT; V8: Cán bộ nhân sự | — |

Vai trò chỉ có lớp hợp lệ (mọi tác nhân đều được đăng xuất), được phủ riêng bởi TC_UC1.2_01, TC_UC1.2_02. Xét 3 biến còn lại:

| Biến | Các lớp | Số lớp |
| :--- | :--- | :---: |
| Trạng thái phiên | V1, N1 | 2 |
| Lựa chọn trên hộp thoại | V2, V3 | 2 |
| Kết quả hủy phiên | V4, N2 | 2 |

→ **Yếu** = max(2, 2, 2) = **2 ca**; **Mạnh** = 2 × 2 × 2 = **8 ca**.

*Lớp tương đương yếu:*

| TT | Phiên | Lựa chọn | Hủy phiên | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V2 | V4 | Đăng xuất thành công, về màn hình Đăng nhập | TC_UC1.2_01 |
| 2 | N1 | V3 | N2 | Chuyển về màn hình Đăng nhập do phiên đã hết hạn *(giả định)* | TC_UC1.2_07 |

*Lớp tương đương mạnh* (8 ca, liệt kê đủ):

| TT | Phiên | Lựa chọn | Hủy phiên | Kết quả mong đợi |
| :---: | :---: | :---: | :---: | :--- |
| 1 | V1 | V2 | V4 | Đăng xuất thành công |
| 2 | V1 | V2 | N2 | E1 — "Không thể đăng xuất. Vui lòng thử lại sau." |
| 3 | V1 | V3 | V4 | A1 — đóng hộp thoại, vẫn trong phiên |
| 4 | V1 | V3 | N2 | A1 — đóng hộp thoại (không thực hiện hủy phiên nên lỗi không phát sinh) |
| 5 | N1 | V2 | V4 | Về màn hình Đăng nhập *(giả định)* |
| 6 | N1 | V2 | N2 | Về màn hình Đăng nhập *(giả định)* |
| 7 | N1 | V3 | V4 | Về màn hình Đăng nhập *(giả định)* |
| 8 | N1 | V3 | N2 | Về màn hình Đăng nhập *(giả định)* |

Ca 5 → 8 cho cùng kết quả vì với phiên đã hết hạn, hệ thống chuyển về màn hình Đăng nhập ngay khi nhận yêu cầu, không hiển thị hộp thoại *(giả định)*. Lớp V3 (A1) và N2 (E1) bị che ở bảng yếu nên được kiểm riêng ở TC_UC1.2_03 và TC_UC1.2_04.

**b) Các kỹ thuật không áp dụng**

- *Giá trị biên:* chức năng không có dữ liệu nhập dạng số hay chuỗi có giới hạn độ dài. Thời gian hết hạn phiên không được đặc tả nên không lập được biên.
- *Bảng quyết định:* chỉ có 2 điều kiện độc lập (lựa chọn trên hộp thoại, kết quả hủy phiên), đã thể hiện đủ ở bảng mạnh.

**c) Sơ đồ chuyển trạng thái của phiên đăng nhập (dùng chung cho UC 1.1, 1.2)**

Trạng thái: **S0** Chưa đăng nhập (màn hình Đăng nhập) · **S1** Đã đăng nhập (phiên hợp lệ) · **S2** Đang chờ xác nhận đăng xuất (hộp thoại mở).
Sự kiện: **đ1** Gửi thông tin đăng nhập hợp lệ · **đ2** Gửi thông tin đăng nhập không hợp lệ (E1/E2/E3 của UC 1.1) · **đ3** Truy cập trang Đăng nhập · **đ4** Truy cập trang chức năng yêu cầu đăng nhập · **đ5** Chọn "Đăng xuất" · **đ6** Chọn "Hủy" trên hộp thoại · **đ7** Xác nhận đăng xuất, hủy phiên thành công · **đ8** Xác nhận đăng xuất, lỗi khi hủy phiên · **đ9** Phiên hết hạn *(giả định)*.

| Chuyển | Từ | Sự kiện | Đến | Nguồn trong đặc tả |
| :---: | :---: | :--- | :---: | :--- |
| T1 | S0 | đ1 Đăng nhập hợp lệ | S1 | UC 1.1 luồng chính |
| T2 | S0 | đ2 Đăng nhập không hợp lệ | S0 | UC 1.1 E1, E2, E3 |
| T3 | S0 | đ3 Truy cập trang Đăng nhập | S0 | UC 1.1 bước 1, 2 |
| T4 | S1 | đ3 Truy cập trang Đăng nhập | S1 | UC 1.1 A1 |
| T5 | S1 | đ4 Truy cập trang chức năng | S1 | Tiền điều kiện các UC khác |
| T6 | S1 | đ5 Chọn "Đăng xuất" | S2 | UC 1.2 bước 1, 2 |
| T7 | S1 | đ9 Phiên hết hạn | S0 | *(giả định)* |
| T8 | S2 | đ6 Chọn "Hủy" | S1 | UC 1.2 A1 |
| T9 | S2 | đ7 Xác nhận, hủy phiên thành công | S0 | UC 1.2 bước 3 → 5 |
| T10 | S2 | đ8 Xác nhận, lỗi hủy phiên | S1 | UC 1.2 E1 *(giả định: phiên chưa bị hủy nên người dùng vẫn đăng nhập)* |

*Bảng trạng thái* (3 trạng thái × 9 sự kiện = 27 ô; `–` là chuyển không hợp lệ):

| Trạng thái / Sự kiện | đ1 | đ2 | đ3 | đ4 | đ5 | đ6 | đ7 | đ8 | đ9 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| S0 Chưa đăng nhập | S1 | S0 | S0 | – | – | – | – | – | – |
| S1 Đã đăng nhập | – | – | S1 | S1 | S2 | – | – | – | S0 |
| S2 Chờ xác nhận đăng xuất | – | – | – | – | – | S1 | S0 | S1 | – |

10 ô hợp lệ (T1 → T10) và 17 ô `–` (S0: 6 ô, S1: 5 ô, S2: 6 ô).

*Ca kiểm thử theo mức bao phủ:*

- **Mọi trạng thái**: TC_UC1.2_01 đi qua S0 → S1 → S2 → S0, phủ 3/3 trạng thái bằng 1 ca.
- **Mọi chuyển hợp lệ**:

| Chuyển | Ca kiểm thử |
| :---: | :--- |
| T1 | TC_UC1.1_01 |
| T2 | TC_UC1.1_07 (và TC_UC1.1_03, TC_UC1.1_10) |
| T3 | TC_UC1.2_01 (bước 5) |
| T4 | TC_UC1.1_13 |
| T5 | TC_UC1.2_05 (bước 1) |
| T6 | TC_UC1.2_01 |
| T7 | TC_UC1.2_07 |
| T8 | TC_UC1.2_03 |
| T9 | TC_UC1.2_01 |
| T10 | TC_UC1.2_04 |

→ phủ 10/10 chuyển.

- **Chuyển không hợp lệ**: kiểm thử trực tiếp 2 ô — S0 × đ4 (TC_UC1.2_05, TC_UC1.2_06, TC_UC1.2_08) và S0 × đ5 (TC_UC1.2_07); kiểm gián tiếp 2 ô S1 × đ1, S1 × đ2 qua TC_UC1.1_13 (khi đã có phiên, biểu mẫu Đăng nhập không hiển thị nên không gửi được thông tin đăng nhập). 13 ô còn lại không kích hoạt được từ giao diện: S0 × đ6, đ7, đ8 và S1 × đ6, đ7, đ8 (chưa có hộp thoại xác nhận); S0 × đ9 (chưa có phiên để hết hạn); S2 × đ1 → đ5 (hộp thoại xác nhận chặn thao tác khác trên trang *(giả định)*); S2 × đ9 (hộp thoại không gửi yêu cầu lên máy chủ, hết hạn phiên chỉ được phát hiện khi người dùng xác nhận *(giả định)*). Tổng 2 + 2 + 13 = 17 ô.

**d) Giả định**

- Thời gian hết hạn phiên dùng trong kiểm thử là 30 phút không thao tác (đặc tả không quy định).
- Khi phiên đã hết hạn, mọi yêu cầu (kể cả "Đăng xuất") đều được chuyển về màn hình Đăng nhập, không hiển thị thông báo lỗi hệ thống.
- Khi xảy ra E1 (lỗi hủy phiên), phiên hiện tại vẫn còn hiệu lực và người dùng ở lại trang đang làm việc.
- Trang cần đăng nhập không được trình duyệt lưu đệm, nên nút "Quay lại" sau khi đăng xuất không hiển thị lại dữ liệu cũ.
- Lỗi hủy phiên được giả lập trên môi trường kiểm thử bằng cách tạm dừng dịch vụ lưu trữ phiên.

**e) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.2_01** | Đăng xuất thành công | EP (V1, V2, V4, V8), Chuyển trạng thái (T6, T9, T3) | Đã đăng nhập bằng `CB004` (Cán bộ nhân sự), phiên còn hiệu lực. | 1. Chọn "Đăng xuất".<br>2. Quan sát hộp thoại.<br>3. Xác nhận đăng xuất.<br>4. Quan sát màn hình sau khi đăng xuất.<br>5. Nhập trực tiếp địa chỉ trang Đăng nhập. | Tài khoản: `CB004` | Bước 2: hiển thị hộp thoại yêu cầu xác nhận đăng xuất. Bước 4: phiên bị hủy, hệ thống chuyển về màn hình Đăng nhập. Bước 5: biểu mẫu Đăng nhập hiển thị bình thường, không tự chuyển vào trang chủ (phiên đã bị hủy). | Positive |
| **TC_UC1.2_02** | Đăng xuất thành công với các vai trò còn lại | EP (V5, V6, V7) | Lần lượt đăng nhập bằng `CB001`, `CB002`, `CB003`. | 1. Với mỗi tài khoản: chọn "Đăng xuất" và xác nhận.<br>2. Quan sát màn hình. | Lần 1: `CB001`<br>Lần 2: `CB002`<br>Lần 3: `CB003` | Mỗi lần đều hiển thị hộp thoại xác nhận, sau khi xác nhận được chuyển về màn hình Đăng nhập. | Positive |
| **TC_UC1.2_03** | Hủy đăng xuất | Ca sử dụng – luồng A1, Chuyển trạng thái (T8) | Đã đăng nhập bằng `CB004`, đang ở trang "Đổi mật khẩu". | 1. Chọn "Đăng xuất".<br>2. Tại hộp thoại, chọn "Hủy".<br>3. Tiếp tục thao tác trên trang hiện tại. | Tài khoản: `CB004` | Hệ thống đóng hộp thoại xác nhận (A1.2). Người dùng vẫn ở trang "Đổi mật khẩu", phiên vẫn hợp lệ, thao tác tiếp theo thực hiện bình thường. | Negative |
| **TC_UC1.2_04** | Lỗi hệ thống khi hủy phiên | Ca sử dụng – luồng E1, Chuyển trạng thái (T10) | Đã đăng nhập bằng `CB004`. Giả lập lỗi dịch vụ lưu trữ phiên trên môi trường kiểm thử. | 1. Chọn "Đăng xuất".<br>2. Xác nhận đăng xuất.<br>3. Quan sát thông báo. | Tài khoản: `CB004` | Thông báo "Không thể đăng xuất. Vui lòng thử lại sau." (E1). Use case kết thúc; người dùng vẫn ở trong phiên đăng nhập *(giả định)*. Sau khi khôi phục dịch vụ, thực hiện lại đăng xuất thành công. | Negative |
| **TC_UC1.2_05** | Truy cập lại trang chức năng bằng URL hoặc nút "Quay lại" sau khi đăng xuất | Chuyển trạng thái (T5, ô S0 × đ4), Đoán lỗi (phiên) | Đã đăng nhập bằng `CB001` (Quản trị viên). | 1. Mở trang "Quản lý tài khoản người dùng", ghi lại địa chỉ trang.<br>2. Đăng xuất thành công.<br>3. Nhấn nút "Quay lại" của trình duyệt.<br>4. Dán lại địa chỉ đã ghi ở bước 1. | Tài khoản: `CB001` | Bước 1: trang hiển thị bình thường (T5). Bước 3, 4: hệ thống chuyển về màn hình Đăng nhập, không hiển thị danh sách tài khoản *(giả định: trang không được lưu đệm)*. | Negative / Security |
| **TC_UC1.2_06** | Dùng lại mã phiên cũ sau khi đăng xuất | Đoán lỗi (phiên), Chuyển trạng thái (ô S0 × đ4) | Đã đăng nhập bằng `CB002`. Mở công cụ nhà phát triển của trình duyệt. | 1. Ghi lại giá trị cookie phiên hiện tại.<br>2. Đăng xuất thành công.<br>3. Gán lại cookie phiên đã ghi vào trình duyệt.<br>4. Truy cập trang chủ. | Cookie phiên của `CB002` trước khi đăng xuất | Hệ thống không chấp nhận mã phiên cũ (hậu điều kiện: phiên hiện tại bị hủy), chuyển về màn hình Đăng nhập. | Negative / Security |
| **TC_UC1.2_07** | Chọn "Đăng xuất" khi phiên đã hết hạn | Chuyển trạng thái (T7, ô S0 × đ5), EP (N1) | Đã đăng nhập bằng `CB003`. Thời gian hết hạn phiên trên môi trường kiểm thử là 30 phút *(giả định)*. | 1. Để trang chủ không thao tác trong 31 phút.<br>2. Chọn "Đăng xuất". | Tài khoản: `CB003`<br>Thời gian chờ: `31 phút` | *(Giả định.)* Hệ thống chuyển về màn hình Đăng nhập, không hiển thị thông báo lỗi "Không thể đăng xuất. Vui lòng thử lại sau."; không có lỗi trang. | Negative / Security |
| **TC_UC1.2_08** | Đăng xuất ở một tab, tab khác cùng trình duyệt tiếp tục thao tác | Đoán lỗi (phiên), Chuyển trạng thái (ô S0 × đ4) | Đã đăng nhập bằng `CB001`, mở 2 tab: tab A ở trang chủ, tab B ở trang "Quản lý tài khoản người dùng". | 1. Tại tab A: chọn "Đăng xuất" và xác nhận.<br>2. Chuyển sang tab B, nhấn nút tìm kiếm. | Tài khoản: `CB001` | Tab B không trả về kết quả tìm kiếm mà được chuyển về màn hình Đăng nhập, do phiên dùng chung đã bị hủy. | Negative / Security |

**1.3. Use Case: Đổi mật khẩu**

+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Đổi mật khẩu                                                                                                                                                                                                          |
+===========================================+=======================================================================================================================================================================================================================+
| Tác nhân chính                            | Quản trị viên, Phòng TCCB, Phòng TCKT, Cán bộ nhân sự                                                                                                                                                                 |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Cho phép người dùng thay đổi mật khẩu hiện tại sang mật khẩu mới để tăng cường bảo mật tài khoản.                                                                                                                     |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                                                                              |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Người dùng chọn "Đổi mật khẩu".                                                                                                                                                                                       |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đang đăng nhập hệ thống.                                                                                                                                                                                   |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Mật khẩu mới được lưu thành công; lịch sử thay đổi mật khẩu được ghi nhận.                                                                                                                                            |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Mật khẩu không được thay đổi.                                                                                                                                                                                         |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Người dùng chọn "Đổi mật khẩu".\                                                                                                                                                                                  |
|                                           | 2. Hệ thống hiển thị biểu mẫu với các trường: Mật khẩu hiện tại, Mật khẩu mới, Xác nhận mật khẩu mới.\                                                                                                                |
|                                           | 3. Người dùng nhập dữ liệu.\                                                                                                                                                                                          |
|                                           | 4. Người dùng nhấn "Lưu".\                                                                                                                                                                                            |
|                                           | 5. Hệ thống kiểm tra dữ liệu: Mật khẩu hiện tại khớp với cơ sở dữ liệu; Mật khẩu mới đạt quy tắc bảo mật (độ dài, ký tự đặc biệt); Mật khẩu mới và Xác nhận mật khẩu khớp nhau; Mật khẩu mới khác Mật khẩu hiện tại.\ |
|                                           | 6. Hệ thống hiển thị yêu cầu xác nhận đổi mật khẩu.\                                                                                                                                                                  |
|                                           | 7. Người dùng xác nhận.\                                                                                                                                                                                              |
|                                           | 8. Hệ thống cập nhật mật khẩu, lưu lịch sử thay đổi và thông báo đổi mật khẩu thành công.                                                                                                                             |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có.                                                                                                                                                                                                             |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Dữ liệu nhập không hợp lệ**\                                                                                                                                                                                    |
|                                           | E1.1. Tại bước 5, hệ thống phát hiện lỗi: Mật khẩu hiện tại không đúng, Mật khẩu mới không đạt quy tắc bảo mật, Xác nhận mật khẩu không khớp, hoặc Mật khẩu mới trùng Mật khẩu hiện tại.\                             |
|                                           | E1.2. Hệ thống hiển thị thông báo lỗi tương ứng.\                                                                                                                                                                     |
|                                           | E1.3. Luồng quay lại bước 3.                                                                                                                                                                                          |
|                                           |                                                                                                                                                                                                                       |
|                                           | **E2: Hủy thao tác**\                                                                                                                                                                                                 |
|                                           | E2.1. Trước bước 4, người dùng nhấn "Hủy".\                                                                                                                                                                           |
|                                           | E2.2. Hệ thống quay lại màn hình trước đó mà không lưu thay đổi.\                                                                                                                                                     |
|                                           | E2.3. Use case kết thúc.                                                                                                                                                                                              |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+

### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.3: ĐỔI MẬT KHẨU

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Bảng quyết định (Decision Table), Phân vùng tương đương (EP) yếu/mạnh, Phân tích giá trị biên (BVA), Giá trị đặc biệt, Kiểm thử dựa trên kinh nghiệm (chính sách mật khẩu, phiên đăng nhập, SQL injection)*

*Dữ liệu dùng chung: xem bảng dữ liệu chuẩn bị ở đầu UC 1.1. Người thực hiện mặc định là `CB004` (Cán bộ nhân sự), mật khẩu hiện tại `Canbo@2026`.*

**a) Bảng quyết định**

Điều kiện (4 kiểm tra ở bước 5 của luồng chính):

- **C1:** Mật khẩu hiện tại khớp với cơ sở dữ liệu.
- **C2:** Mật khẩu mới đạt quy tắc bảo mật (độ dài, ký tự đặc biệt).
- **C3:** Mật khẩu mới và Xác nhận mật khẩu mới khớp nhau.
- **C4:** Mật khẩu mới khác Mật khẩu hiện tại.

Hành động (A1 → A4 đều thuộc E1: hiển thị thông báo lỗi tương ứng, quay lại bước 3):

- **A1:** Báo lỗi Mật khẩu hiện tại không đúng.
- **A2:** Báo lỗi Mật khẩu mới không đạt quy tắc bảo mật.
- **A3:** Báo lỗi Xác nhận mật khẩu không khớp.
- **A4:** Báo lỗi Mật khẩu mới trùng Mật khẩu hiện tại.
- **A5:** Hiển thị yêu cầu xác nhận; sau khi người dùng xác nhận: cập nhật mật khẩu, lưu lịch sử thay đổi, thông báo đổi mật khẩu thành công (bước 6 → 8).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1: Mật khẩu hiện tại đúng | F | T | T | T | T |
| C2: Mật khẩu mới đạt quy tắc | – | F | T | T | T |
| C3: Xác nhận khớp Mật khẩu mới | – | – | F | T | T |
| C4: Mật khẩu mới khác Mật khẩu hiện tại | – | – | – | F | T |
| A1: Lỗi Mật khẩu hiện tại không đúng | X | | | | |
| A2: Lỗi không đạt quy tắc bảo mật | | X | | | |
| A3: Lỗi Xác nhận không khớp | | | X | | |
| A4: Lỗi trùng Mật khẩu hiện tại | | | | X | |
| A5: Xác nhận và đổi mật khẩu thành công | | | | | X |
| Ca kiểm thử tương ứng | TC_UC1.3_03, TC_UC1.3_04, TC_UC1.3_17 | TC_UC1.3_06 → TC_UC1.3_09 | TC_UC1.3_10, TC_UC1.3_11 | TC_UC1.3_12 | TC_UC1.3_01, TC_UC1.3_05 |

*Kiểm tra đầy đủ* (mỗi `–` tính ×2): R1 = 2³ = 8, R2 = 2² = 4, R3 = 2¹ = 2, R4 = 1, R5 = 1. Tổng = 8 + 4 + 2 + 1 + 1 = 16 = 2⁴. *Nhất quán:* mỗi cột Rk có điều kiện Ck = F và các điều kiện đứng trước = T, nên không có hai cột cùng khớp một tổ hợp.

*Giả định:* đặc tả chỉ ghi "thông báo lỗi tương ứng" mà không nêu thứ tự kiểm tra. Bảng trên giả định hệ thống kiểm tra theo đúng thứ tự liệt kê ở bước 5 và báo lỗi đầu tiên gặp phải. Nếu hệ thống báo đồng thời mọi lỗi, các ca vẫn dùng được vì mỗi ca chỉ vi phạm một điều kiện.

**b) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Mật khẩu hiện tại | V1: Đúng mật khẩu đang dùng | N1: Sai mật khẩu; N2: Để trống |
| Mật khẩu mới | V2: Độ dài 8 – 20 ký tự, có ít nhất 1 ký tự đặc biệt, khác mật khẩu hiện tại | N3: Ngắn hơn 8 ký tự; N4: Dài hơn 20 ký tự; N5: Để trống; N6: Không có ký tự đặc biệt; N7: Trùng mật khẩu hiện tại |
| Xác nhận mật khẩu mới | V3: Khớp Mật khẩu mới | N8: Không khớp; N9: Để trống |

Mật khẩu mới được xét như một biến với 6 lớp (thay vì tách độ dài, ký tự đặc biệt, quan hệ với mật khẩu hiện tại thành các biến riêng) vì lớp N7 kéo theo mật khẩu mới có cùng độ dài và ký tự với mật khẩu hiện tại — vốn đã đạt quy tắc — nên tổ hợp N7 với N3, N4, N6 là không khả thi.

| Biến | Các lớp | Số lớp |
| :--- | :--- | :---: |
| Mật khẩu hiện tại | V1, N1, N2 | 3 |
| Mật khẩu mới | V2, N3, N4, N5, N6, N7 | 6 |
| Xác nhận mật khẩu mới | V3, N8, N9 | 3 |

→ **Yếu** = max(3, 6, 3) = **6 ca**; **Mạnh** = 3 × 6 × 3 = **54 ca**.

*Lớp tương đương yếu* (ghép theo đường chéo, lớp nào hết thì quay vòng):

| TT | Mật khẩu hiện tại | Mật khẩu mới | Xác nhận | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V2 | V3 | Đổi mật khẩu thành công (sau khi xác nhận) | TC_UC1.3_01 |
| 2 | N1 | N3 | N8 | E1 — Mật khẩu hiện tại không đúng | TC_UC1.3_03 |
| 3 | N2 | N4 | N9 | E1 — thiếu Mật khẩu hiện tại | TC_UC1.3_04 |
| 4 | V1 | N5 | V3 | E1 — thiếu Mật khẩu mới (Xác nhận cũng trống nên vẫn "khớp") | TC_UC1.3_08 |
| 5 | N1 | N6 | N8 | E1 — Mật khẩu hiện tại không đúng | TC_UC1.3_03 |
| 6 | N2 | N7 | N9 | E1 — thiếu Mật khẩu hiện tại | TC_UC1.3_04 |

*Lớp tương đương mạnh* (54 ca; Mật khẩu hiện tại đổi chậm nhất, Xác nhận đổi nhanh nhất):

| TT | Mật khẩu hiện tại | Mật khẩu mới | Xác nhận | Kết quả mong đợi |
| :---: | :---: | :---: | :---: | :--- |
| 1 | V1 | V2 | V3 | Đổi mật khẩu thành công |
| 2 | V1 | V2 | N8 | E1 — Xác nhận không khớp |
| 3 | V1 | V2 | N9 | E1 — Xác nhận không khớp/trống |
| 4 | V1 | N3 | V3 | E1 — không đạt quy tắc |
| 5 | V1 | N3 | N8 | E1 — không đạt quy tắc |
| 6 | V1 | N3 | N9 | E1 — không đạt quy tắc |
| 7 | V1 | N4 | V3 | E1 — không đạt quy tắc |
| 8 | V1 | N4 | N8 | E1 — không đạt quy tắc |
| … | … | … | … | … |
| 54 | N2 | N7 | N9 | E1 — thiếu Mật khẩu hiện tại |

Chỉ ca 1 thành công; 53 ca còn lại đều E1 (36 ca có N1, N2 báo lỗi Mật khẩu hiện tại theo R1). Ở bảng yếu, các lớp N3, N4, N6, N7, N8, N9 bị che bởi lỗi Mật khẩu hiện tại, nên bảng chi tiết bổ sung mỗi lớp một ca riêng với Mật khẩu hiện tại đúng (TC_UC1.3_06 → TC_UC1.3_12).

**c) Giá trị biên cho độ dài Mật khẩu mới**

Đặc tả chỉ ghi quy tắc bảo mật gồm "độ dài, ký tự đặc biệt" mà không nêu con số. **Giả định:** Mật khẩu mới dài từ 8 đến 20 ký tự và có ít nhất 1 ký tự đặc biệt. Với n = 1 biến: biên thường cần 4n + 1 = **5 ca** (min, min+, nom, max-, max); biên mạnh cần 6n = **6 ca** (min-, min, min+, max-, max, max+), trong đó nom đã có ở bảng biên thường. Mọi giá trị đều có ký tự `@`, khác mật khẩu hiện tại và nhập Xác nhận trùng khớp, để chỉ độ dài thay đổi.

| Giá trị biên | Độ dài | Dữ liệu | Kết quả mong đợi | Ca kiểm thử |
| :--- | :---: | :--- | :--- | :--- |
| min- | 7 | `Abc@123` | E1 — không đạt quy tắc | TC_UC1.3_06 |
| min | 8 | `Abc@1234` | Chấp nhận | TC_UC1.3_05 |
| min+ | 9 | `Abc@12345` | Chấp nhận | TC_UC1.3_05 |
| nom | 14 | `Abc@1234567890` | Chấp nhận | TC_UC1.3_01 |
| max- | 19 | `Abc@123456789012345` | Chấp nhận | TC_UC1.3_05 |
| max | 20 | `Abc@1234567890123456` | Chấp nhận | TC_UC1.3_05 |
| max+ | 21 | `Abc@12345678901234567` | E1 — không đạt quy tắc | TC_UC1.3_07 |

*Giá trị đặc biệt*:

| Giá trị | Ý nghĩa | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- |
| `Abcd12345` | Đủ độ dài nhưng không có ký tự đặc biệt | E1 — không đạt quy tắc | TC_UC1.3_09 |
| `Canbo@2026` | Trùng đúng mật khẩu hiện tại | E1 — trùng mật khẩu hiện tại | TC_UC1.3_12 |
| `' OR '1'='1` ở ô Mật khẩu hiện tại | Chuỗi SQL injection | E1 — Mật khẩu hiện tại không đúng | TC_UC1.3_17 |

**d) Các kỹ thuật không áp dụng**

- *Chuyển trạng thái:* đổi mật khẩu không làm đổi trạng thái tài khoản (Đang hoạt động / Bị khóa) hay trạng thái phiên; UC 1.3 chỉ được thực hiện ở trạng thái S1 của sơ đồ phiên (UC 1.2 mục c), điều này được kiểm ở TC_UC1.3_16.

**e) Giả định**

- Quy tắc bảo mật: độ dài 8 – 20 ký tự, có ít nhất 1 ký tự đặc biệt (một trong `! @ # $ % ^ & *`).
- Các trường mật khẩu để trống được báo lỗi như trường bắt buộc; nội dung cụ thể của các thông báo lỗi E1 không được đặc tả nêu nên kết quả mong đợi chỉ mô tả ý nghĩa của thông báo.
- Hệ thống kiểm tra theo thứ tự C1 → C4 và báo lỗi đầu tiên gặp phải.
- Không đồng ý ở hộp thoại xác nhận (bước 6, 7) thì mật khẩu không thay đổi.
- Sau khi đổi mật khẩu thành công, phiên hiện tại vẫn tiếp tục (đặc tả không yêu cầu đăng nhập lại).

**f) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.3_01** | Đổi mật khẩu thành công | Bảng quyết định (R5), EP (V1, V2, V3), BVA (nom) | Đã đăng nhập bằng `CB004`, mật khẩu hiện tại `Canbo@2026`. | 1. Chọn "Đổi mật khẩu".<br>2. Nhập đủ 3 trường.<br>3. Nhấn "Lưu".<br>4. Tại hộp thoại, xác nhận. | Mật khẩu hiện tại: `Canbo@2026`<br>Mật khẩu mới: `Abc@1234567890`<br>Xác nhận: `Abc@1234567890` | Bước 1: hiển thị biểu mẫu gồm Mật khẩu hiện tại, Mật khẩu mới, Xác nhận mật khẩu mới. Bước 3: hiển thị yêu cầu xác nhận đổi mật khẩu. Bước 4: thông báo đổi mật khẩu thành công; lịch sử thay đổi mật khẩu được ghi nhận. | Positive |
| **TC_UC1.3_02** | Đăng nhập lại sau khi đổi mật khẩu | Ca sử dụng – hậu điều kiện | Dùng kết quả TC_UC1.3_01 (mật khẩu của `CB004` đã là `Abc@1234567890`). | 1. Đăng xuất.<br>2. Đăng nhập bằng mật khẩu cũ.<br>3. Đăng nhập bằng mật khẩu mới. | Lần 1: `CB004` / `Canbo@2026`<br>Lần 2: `CB004` / `Abc@1234567890` | Lần 1: thông báo "Tên đăng nhập hoặc mật khẩu không đúng" (E1 của UC 1.1). Lần 2: đăng nhập thành công, chuyển đến trang chủ vai trò Cán bộ nhân sự. | Positive |
| **TC_UC1.3_03** | Nhập sai Mật khẩu hiện tại | Bảng quyết định (R1), EP (N1) | Đã đăng nhập bằng `CB004`. | 1. Mở biểu mẫu "Đổi mật khẩu".<br>2. Nhập Mật khẩu hiện tại sai, hai trường còn lại hợp lệ.<br>3. Nhấn "Lưu". | Mật khẩu hiện tại: `Canbo@2025`<br>Mật khẩu mới: `Abc@1234567890`<br>Xác nhận: `Abc@1234567890` | Hiển thị thông báo lỗi cho biết Mật khẩu hiện tại không đúng (E1), quay lại bước nhập dữ liệu. Không hiển thị hộp thoại xác nhận; mật khẩu không thay đổi. | Negative |
| **TC_UC1.3_04** | Bỏ trống Mật khẩu hiện tại | Bảng quyết định (R1), EP (N2) | Đã đăng nhập bằng `CB004`. | 1. Để trống Mật khẩu hiện tại, hai trường còn lại hợp lệ.<br>2. Nhấn "Lưu". | Mật khẩu hiện tại: *(trống)*<br>Mật khẩu mới: `Abc@1234567890`<br>Xác nhận: `Abc@1234567890` | Báo lỗi thiếu Mật khẩu hiện tại (E1) *(giả định: trường bắt buộc)*. Mật khẩu không thay đổi. | Negative |
| **TC_UC1.3_05** | Mật khẩu mới ở các biên hợp lệ của độ dài | BVA (min, min+, max-, max), Bảng quyết định (R5) | Đã đăng nhập bằng `CB004`. Khôi phục mật khẩu `Canbo@2026` trước mỗi lần. | 1. Lần lượt đổi mật khẩu với từng giá trị (Xác nhận nhập trùng).<br>2. Nhấn "Lưu" và xác nhận. | Lần 1 (8 ký tự): `Abc@1234`<br>Lần 2 (9 ký tự): `Abc@12345`<br>Lần 3 (19 ký tự): `Abc@123456789012345`<br>Lần 4 (20 ký tự): `Abc@1234567890123456` | Cả 4 lần đều được chấp nhận, thông báo đổi mật khẩu thành công. | Positive |
| **TC_UC1.3_06** | Mật khẩu mới ngắn hơn độ dài tối thiểu 1 ký tự (biên min-) | BVA (min-), EP (N3), Bảng quyết định (R2) | Đã đăng nhập bằng `CB004`. | 1. Nhập Mật khẩu mới 7 ký tự, Xác nhận trùng.<br>2. Nhấn "Lưu". | Mật khẩu hiện tại: `Canbo@2026`<br>Mật khẩu mới: `Abc@123`<br>Xác nhận: `Abc@123` | Báo lỗi Mật khẩu mới không đạt quy tắc bảo mật (E1). Mật khẩu không thay đổi. | Negative |
| **TC_UC1.3_07** | Mật khẩu mới dài hơn độ dài tối đa 1 ký tự (biên max+) | BVA (max+), EP (N4), Bảng quyết định (R2) | Đã đăng nhập bằng `CB004`. | 1. Nhập Mật khẩu mới 21 ký tự, Xác nhận trùng.<br>2. Nhấn "Lưu". | Mật khẩu hiện tại: `Canbo@2026`<br>Mật khẩu mới: `Abc@12345678901234567`<br>Xác nhận: `Abc@12345678901234567` | Báo lỗi Mật khẩu mới không đạt quy tắc bảo mật (E1). Mật khẩu không bị cắt ngắn để lưu. | Negative |
| **TC_UC1.3_08** | Bỏ trống Mật khẩu mới | EP (N5), Bảng quyết định (R2) | Đã đăng nhập bằng `CB004`. | 1. Nhập Mật khẩu hiện tại, để trống Mật khẩu mới và Xác nhận.<br>2. Nhấn "Lưu". | Mật khẩu hiện tại: `Canbo@2026`<br>Mật khẩu mới: *(trống)*<br>Xác nhận: *(trống)* | Báo lỗi Mật khẩu mới không hợp lệ/bắt buộc nhập (E1). Mật khẩu không thay đổi. | Negative |
| **TC_UC1.3_09** | Mật khẩu mới không có ký tự đặc biệt | EP (N6), Giá trị đặc biệt, Bảng quyết định (R2) | Đã đăng nhập bằng `CB004`. | 1. Nhập Mật khẩu mới đủ độ dài nhưng chỉ gồm chữ và số.<br>2. Nhấn "Lưu". | Mật khẩu hiện tại: `Canbo@2026`<br>Mật khẩu mới: `Abcd12345`<br>Xác nhận: `Abcd12345` | Báo lỗi Mật khẩu mới không đạt quy tắc bảo mật (E1). | Negative |
| **TC_UC1.3_10** | Xác nhận mật khẩu không khớp | EP (N8), Bảng quyết định (R3) | Đã đăng nhập bằng `CB004`. | 1. Nhập Xác nhận khác Mật khẩu mới 1 ký tự cuối.<br>2. Nhấn "Lưu". | Mật khẩu hiện tại: `Canbo@2026`<br>Mật khẩu mới: `Abc@1234567890`<br>Xác nhận: `Abc@1234567891` | Báo lỗi Xác nhận mật khẩu không khớp (E1), quay lại bước nhập. Mật khẩu không thay đổi. | Negative |
| **TC_UC1.3_11** | Bỏ trống Xác nhận mật khẩu mới | EP (N9), Bảng quyết định (R3) | Đã đăng nhập bằng `CB004`. | 1. Nhập Mật khẩu hiện tại và Mật khẩu mới hợp lệ, để trống Xác nhận.<br>2. Nhấn "Lưu". | Mật khẩu hiện tại: `Canbo@2026`<br>Mật khẩu mới: `Abc@1234567890`<br>Xác nhận: *(trống)* | Báo lỗi Xác nhận mật khẩu không khớp/bắt buộc nhập (E1). | Negative |
| **TC_UC1.3_12** | Mật khẩu mới trùng Mật khẩu hiện tại | EP (N7), Giá trị đặc biệt, Bảng quyết định (R4) | Đã đăng nhập bằng `CB004`. | 1. Nhập Mật khẩu mới và Xác nhận giống Mật khẩu hiện tại.<br>2. Nhấn "Lưu". | Mật khẩu hiện tại: `Canbo@2026`<br>Mật khẩu mới: `Canbo@2026`<br>Xác nhận: `Canbo@2026` | Báo lỗi Mật khẩu mới trùng Mật khẩu hiện tại (E1). Không ghi lịch sử thay đổi mật khẩu. | Negative |
| **TC_UC1.3_13** | Hủy thao tác trước khi lưu | Ca sử dụng – luồng E2 | Đã đăng nhập bằng `CB004`, đang ở trang chủ. | 1. Chọn "Đổi mật khẩu", nhập đủ 3 trường hợp lệ.<br>2. Nhấn "Hủy".<br>3. Đăng xuất, đăng nhập lại bằng mật khẩu cũ. | Mật khẩu mới (chưa lưu): `Abc@1234567890`<br>Đăng nhập lại: `CB004` / `Canbo@2026` | Bước 2: hệ thống quay lại màn hình trước đó (trang chủ) mà không lưu thay đổi (E2). Bước 3: đăng nhập bằng `Canbo@2026` thành công. | Negative |
| **TC_UC1.3_14** | Không đồng ý ở hộp thoại xác nhận đổi mật khẩu | Ca sử dụng – luồng chính (bước 6, 7) | Đã đăng nhập bằng `CB004`, đã nhập dữ liệu hợp lệ và nhấn "Lưu". | 1. Tại hộp thoại xác nhận, chọn "Không" hoặc đóng hộp thoại. | Mật khẩu mới: `Abc@1234567890` | Mật khẩu không thay đổi *(giả định)*; không có thông báo thành công, không ghi lịch sử thay đổi. | Negative |
| **TC_UC1.3_15** | Các trường mật khẩu được che khi nhập | Đoán lỗi (bảo mật) | Đã đăng nhập bằng `CB004`, đang ở biểu mẫu "Đổi mật khẩu". | 1. Nhập giá trị vào cả 3 trường.<br>2. Quan sát cách hiển thị và thanh địa chỉ sau khi nhấn "Lưu". | Mật khẩu hiện tại: `Canbo@2026`<br>Mật khẩu mới: `Abc@1234567890` | Cả 3 trường hiển thị ký tự che; mật khẩu không xuất hiện trên thanh địa chỉ hay trong thông báo lỗi/thành công. | Negative / Security |
| **TC_UC1.3_16** | Lưu đổi mật khẩu khi phiên đã hết hạn | Đoán lỗi (phiên), Chuyển trạng thái (T7 của UC 1.2) | Đã đăng nhập bằng `CB004`, mở biểu mẫu "Đổi mật khẩu". Thời gian hết hạn phiên 30 phút *(giả định)*. | 1. Nhập đủ dữ liệu hợp lệ.<br>2. Chờ 31 phút không thao tác.<br>3. Nhấn "Lưu". | Mật khẩu hiện tại: `Canbo@2026`<br>Mật khẩu mới: `Abc@1234567890` | Hệ thống không đổi mật khẩu (vi phạm tiền điều kiện "đang đăng nhập"), chuyển về màn hình Đăng nhập *(giả định)*. Đăng nhập lại bằng `Canbo@2026` vẫn thành công. | Negative / Security |
| **TC_UC1.3_17** | Nhập chuỗi SQL injection vào Mật khẩu hiện tại | Đoán lỗi (SQL injection), Bảng quyết định (R1) | Đã đăng nhập bằng `CB004`. | 1. Nhập chuỗi tấn công vào Mật khẩu hiện tại, hai trường còn lại hợp lệ.<br>2. Nhấn "Lưu". | Mật khẩu hiện tại: `' OR '1'='1`<br>Mật khẩu mới: `Abc@1234567890`<br>Xác nhận: `Abc@1234567890` | Báo lỗi Mật khẩu hiện tại không đúng (E1), không đổi được mật khẩu, không hiển thị lỗi CSDL. | Negative / Security |

**1.4. Use Case: Tìm kiếm tài khoản người dùng**

  -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tên use case                                Tìm kiếm tài khoản người dùng
  ------------------------------------------- -----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tác nhân chính                              Quản trị viên

  Mục đích (mô tả)                            Cho phép Quản trị viên tra cứu tài khoản người dùng theo từ khóa và các bộ lọc vai trò, trạng thái.

  Mức độ ưu tiên (Priority)                   Bắt buộc

  Điều kiện kích hoạt (Trigger)               Quản trị viên chọn menu "Quản lý tài khoản người dùng".

  Điều kiện tiên quyết (Precondition)         Quản trị viên đã đăng nhập hệ thống.

  Điều kiện thành công (Post-condition)       Danh sách tài khoản người dùng thỏa điều kiện tìm kiếm được hiển thị.

  Điều kiện thất bại                          Hệ thống không xử lý được yêu cầu tìm kiếm.

  Luồng sự kiện chính (Basic Flow)            1\. Quản trị viên chọn menu "Quản lý tài khoản người dùng".\
                                              2. Hệ thống hiển thị danh sách tài khoản người dùng (phân trang).\
                                              3. Quản trị viên nhập từ khóa vào ô tìm kiếm (Mã cán bộ, Họ tên, Email); từ khóa là tùy chọn-nếu để trống, hệ thống lọc theo bộ lọc đã chọn.\
                                              4. Quản trị viên chọn bộ lọc: Vai trò (Tất cả - mặc định, Quản trị viên, Phòng TCCB, Phòng TCKT, Cán bộ nhân sự); Trạng thái (Tất cả, Đang hoạt động - mặc định, Bị khóa).\
                                              5. Quản trị viên nhấn nút tìm kiếm.\
                                              6. Hệ thống lọc và hiển thị danh sách kết quả bao gồm: STT, Mã cán bộ, Họ tên, Email, Vai trò, Trạng thái. Nếu không có bản ghi phù hợp, hệ thống hiển thị danh sách rỗng kèm thông báo "Không có tài khoản phù hợp".

  Luồng sự kiện thay thế (Alternative Flow)   Không có.

  Luồng sự kiện ngoại lệ (Exception Flow)     **E1: Lỗi hệ thống**\
                                              E1.1. Tại bước 6, hệ thống gặp lỗi khi xử lý yêu cầu tìm kiếm.\
                                              E1.2. Hệ thống hiển thị thông báo "Không thể xử lý yêu cầu tìm kiếm. Vui lòng thử lại sau."\
                                              E1.3. Use case kết thúc.
  -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.4: TÌM KIẾM TÀI KHOẢN NGƯỜI DÙNG

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP) yếu/mạnh, Giá trị đặc biệt, Kiểm thử dựa trên kinh nghiệm (SQL injection, ký tự đại diện, phân quyền)*

*Dữ liệu dùng chung: xem bảng dữ liệu chuẩn bị ở đầu UC 1.1 (7 tài khoản `CB001` → `CB007`, trong đó `CB005`, `CB006` đang "Bị khóa"). Người thực hiện mặc định là `CB001` (Quản trị viên).*

**a) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Từ khóa (tùy chọn) | V1: Để trống; V2: Khớp Mã cán bộ; V3: Khớp Họ tên; V4: Khớp Email; V5: Khớp một phần của Họ tên *(giả định tìm gần đúng)*; V6: Không khớp bản ghi nào (kết quả rỗng) | — |
| Bộ lọc Vai trò | V7: Tất cả (mặc định); V8: Quản trị viên; V9: Phòng TCCB; V10: Phòng TCKT; V11: Cán bộ nhân sự | — |
| Bộ lọc Trạng thái | V12: Đang hoạt động (mặc định); V13: Tất cả; V14: Bị khóa | — |
| Vai trò người thực hiện | V15: Quản trị viên | N1: Vai trò khác (Phòng TCCB, Phòng TCKT, Cán bộ nhân sự) |
| Xử lý của hệ thống | V16: Xử lý bình thường | N2: Lỗi hệ thống khi xử lý (E1) |

Các tham số tìm kiếm (Từ khóa, Vai trò, Trạng thái) đều chỉ có lớp hợp lệ vì từ khóa là tùy chọn và bộ lọc là danh sách chọn cố định; lớp V6 cho kết quả rỗng nhưng vẫn là đầu vào hợp lệ theo bước 6. Vai trò người thực hiện và lỗi hệ thống là điều kiện tiên quyết/môi trường, được phủ riêng bởi TC_UC1.4_11 và TC_UC1.4_10. Xét 3 tham số tìm kiếm:

| Biến | Các lớp | Số lớp |
| :--- | :--- | :---: |
| Từ khóa | V1, V2, V3, V4, V5, V6 | 6 |
| Vai trò | V7, V8, V9, V10, V11 | 5 |
| Trạng thái | V12, V13, V14 | 3 |

→ **Yếu** = max(6, 5, 3) = **6 ca**; **Mạnh** = 6 × 5 × 3 = **90 ca**.

*Lớp tương đương yếu* (ghép theo đường chéo, lớp nào hết thì quay vòng; kết quả tính trên dữ liệu chuẩn bị):

| TT | Từ khóa | Vai trò | Trạng thái | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 (trống) | V7 | V12 | 5 tài khoản: `CB001`, `CB002`, `CB003`, `CB004`, `CB007` | TC_UC1.4_01 |
| 2 | V2 (`CB007`) | V8 | V13 | 1 tài khoản: `CB007` | TC_UC1.4_02 |
| 3 | V3 (`Nguyễn Thị Hoa`) | V9 | V14 | 1 tài khoản: `CB006` | TC_UC1.4_03 |
| 4 | V4 (`cuong.lv@tlu.edu.vn`) | V10 | V12 | 1 tài khoản: `CB003` | TC_UC1.4_04 |
| 5 | V5 (`Văn`) | V11 | V13 | 1 tài khoản: `CB005` | TC_UC1.4_05 |
| 6 | V6 (`CB999`) | V7 | V14 | Danh sách rỗng, "Không có tài khoản phù hợp" | TC_UC1.4_06 |

*Lớp tương đương mạnh* (90 ca; Từ khóa đổi chậm nhất, Trạng thái đổi nhanh nhất; 8 dòng đầu với Từ khóa trống):

| TT | Từ khóa | Vai trò | Trạng thái | Kết quả mong đợi |
| :---: | :---: | :---: | :---: | :--- |
| 1 | V1 | V7 | V12 | `CB001`, `CB002`, `CB003`, `CB004`, `CB007` |
| 2 | V1 | V7 | V13 | Cả 7 tài khoản |
| 3 | V1 | V7 | V14 | `CB005`, `CB006` |
| 4 | V1 | V8 | V12 | `CB001`, `CB007` |
| 5 | V1 | V8 | V13 | `CB001`, `CB007` |
| 6 | V1 | V8 | V14 | Rỗng, "Không có tài khoản phù hợp" |
| 7 | V1 | V9 | V12 | `CB002` |
| 8 | V1 | V9 | V13 | `CB002`, `CB006` |
| … | … | … | … | … |
| 90 | V6 | V11 | V14 | Rỗng, "Không có tài khoản phù hợp" |

Kết quả luôn là giao của ba điều kiện (từ khóa AND vai trò AND trạng thái). 15 ca có Từ khóa thuộc V6 đều cho danh sách rỗng. Các giá trị V13, V14 của Trạng thái và V8 → V11 của Vai trò được kiểm lần lượt ở TC_UC1.4_07, TC_UC1.4_08.

**b) Giá trị đặc biệt**

| Giá trị từ khóa | Ý nghĩa | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- |
| `Nguyễn Thị Hoa` với bộ lọc mặc định | Khớp tài khoản đang bị khóa nhưng bộ lọc Trạng thái mặc định là "Đang hoạt động" | Rỗng, "Không có tài khoản phù hợp" | TC_UC1.4_09 |
| `' OR '1'='1` | Chuỗi SQL injection | Rỗng, không trả về toàn bộ danh sách | TC_UC1.4_12 |
| `%` và `_` | Ký tự đại diện trong truy vấn | Rỗng *(giả định: xử lý như ký tự thường)* | TC_UC1.4_13 |
| `"  cb004 "` | Chữ thường, có khoảng trắng đầu/cuối | `CB004` *(giả định)* | TC_UC1.4_14 |

**c) Các kỹ thuật không áp dụng**

- *Giá trị biên:* đặc tả không giới hạn độ dài từ khóa, không có tham số số; Vai trò và Trạng thái là tập giá trị không có thứ tự nên chỉ phân vùng. Kích thước trang của danh sách phân trang không được đặc tả; TC_UC1.4_15 kiểm tra phân trang với kích thước trang giả định.
- *Bảng quyết định:* kết quả là phép lọc kết hợp các tham số độc lập, không có hành động khác nhau theo tổ hợp điều kiện ngoài "có/không có bản ghi" — đã thể hiện ở bảng mạnh.
- *Chuyển trạng thái:* chức năng chỉ đọc, không làm đổi trạng thái tài khoản.

**d) Giả định**

- Từ khóa được so khớp gần đúng (chứa chuỗi), không phân biệt hoa/thường, bỏ khoảng trắng đầu/cuối, trên cả 3 trường Mã cán bộ, Họ tên, Email.
- Ký tự `%`, `_` trong từ khóa được coi là ký tự thường.
- Người dùng không phải Quản trị viên không thấy menu "Quản lý tài khoản người dùng" và bị từ chối khi truy cập trực tiếp địa chỉ trang (đặc tả chỉ nêu tác nhân chính là Quản trị viên).
- Danh sách phân trang 10 bản ghi/trang.
- Lỗi hệ thống E1 được giả lập bằng cách ngắt kết nối CSDL trên môi trường kiểm thử.

**e) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.4_01** | Hiển thị danh sách ban đầu và tìm với từ khóa trống, bộ lọc mặc định | EP (V1, V7, V12, V15, V16) | Đăng nhập bằng `CB001` (Quản trị viên). | 1. Chọn menu "Quản lý tài khoản người dùng".<br>2. Kiểm tra giá trị mặc định của bộ lọc.<br>3. Để trống từ khóa, nhấn nút tìm kiếm. | Từ khóa: *(trống)*<br>Vai trò: `Tất cả`<br>Trạng thái: `Đang hoạt động` | Bước 1: hiển thị danh sách tài khoản có phân trang. Bước 2: Vai trò mặc định "Tất cả", Trạng thái mặc định "Đang hoạt động". Bước 3: hiển thị 5 tài khoản `CB001`, `CB002`, `CB003`, `CB004`, `CB007` với các cột STT, Mã cán bộ, Họ tên, Email, Vai trò, Trạng thái. | Positive |
| **TC_UC1.4_02** | Tìm theo Mã cán bộ kết hợp lọc Vai trò Quản trị viên, Trạng thái Tất cả | EP (V2, V8, V13) | Như TC_UC1.4_01. | 1. Nhập từ khóa là Mã cán bộ.<br>2. Chọn bộ lọc.<br>3. Nhấn tìm kiếm. | Từ khóa: `CB007`<br>Vai trò: `Quản trị viên`<br>Trạng thái: `Tất cả` | Hiển thị đúng 1 dòng: `CB007`, Vũ Minh Khang, `khang.vm@tlu.edu.vn`, Quản trị viên, Đang hoạt động. | Positive |
| **TC_UC1.4_03** | Tìm theo Họ tên kết hợp lọc Phòng TCCB, Bị khóa | EP (V3, V9, V14) | Như TC_UC1.4_01. | 1. Nhập Họ tên đầy đủ.<br>2. Chọn bộ lọc.<br>3. Nhấn tìm kiếm. | Từ khóa: `Nguyễn Thị Hoa`<br>Vai trò: `Phòng TCCB`<br>Trạng thái: `Bị khóa` | Hiển thị đúng 1 dòng: `CB006`, Nguyễn Thị Hoa, Phòng TCCB, Bị khóa. | Positive |
| **TC_UC1.4_04** | Tìm theo Email kết hợp lọc Phòng TCKT, Đang hoạt động | EP (V4, V10, V12) | Như TC_UC1.4_01. | 1. Nhập Email.<br>2. Chọn bộ lọc.<br>3. Nhấn tìm kiếm. | Từ khóa: `cuong.lv@tlu.edu.vn`<br>Vai trò: `Phòng TCKT`<br>Trạng thái: `Đang hoạt động` | Hiển thị đúng 1 dòng: `CB003`, Lê Văn Cường, Phòng TCKT, Đang hoạt động. | Positive |
| **TC_UC1.4_05** | Tìm theo một phần Họ tên kết hợp lọc Cán bộ nhân sự, Trạng thái Tất cả | EP (V5, V11, V13) | Như TC_UC1.4_01. | 1. Nhập một phần của Họ tên.<br>2. Chọn bộ lọc.<br>3. Nhấn tìm kiếm. | Từ khóa: `Văn`<br>Vai trò: `Cán bộ nhân sự`<br>Trạng thái: `Tất cả` | *(Giả định: tìm gần đúng.)* Hiển thị đúng 1 dòng `CB005` Hoàng Văn Em (Bị khóa). `CB001`, `CB003` cũng chứa "Văn" nhưng bị loại do Vai trò khác. | Positive |
| **TC_UC1.4_06** | Từ khóa không khớp tài khoản nào | EP (V6, V7, V14) | Như TC_UC1.4_01. | 1. Nhập từ khóa không tồn tại.<br>2. Chọn Trạng thái "Bị khóa".<br>3. Nhấn tìm kiếm. | Từ khóa: `CB999`<br>Vai trò: `Tất cả`<br>Trạng thái: `Bị khóa` | Hiển thị danh sách rỗng kèm thông báo "Không có tài khoản phù hợp" (bước 6). | Positive |
| **TC_UC1.4_07** | Lọc lần lượt theo từng giá trị Trạng thái | EP (V12, V13, V14) | Như TC_UC1.4_01. | 1. Để trống từ khóa, Vai trò "Tất cả".<br>2. Lần lượt chọn từng Trạng thái và nhấn tìm kiếm. | Lần 1: `Đang hoạt động`<br>Lần 2: `Tất cả`<br>Lần 3: `Bị khóa` | Lần 1: 5 tài khoản (`CB001`, `CB002`, `CB003`, `CB004`, `CB007`). Lần 2: đủ 7 tài khoản. Lần 3: 2 tài khoản `CB005`, `CB006`. Cột Trạng thái của mọi dòng khớp bộ lọc. | Positive |
| **TC_UC1.4_08** | Lọc lần lượt theo từng giá trị Vai trò | EP (V8, V9, V10, V11) | Như TC_UC1.4_01. | 1. Để trống từ khóa, Trạng thái "Tất cả".<br>2. Lần lượt chọn từng Vai trò và nhấn tìm kiếm. | Lần 1: `Quản trị viên`<br>Lần 2: `Phòng TCCB`<br>Lần 3: `Phòng TCKT`<br>Lần 4: `Cán bộ nhân sự` | Lần 1: `CB001`, `CB007`. Lần 2: `CB002`, `CB006`. Lần 3: `CB003`. Lần 4: `CB004`, `CB005`. Danh sách chọn Vai trò có đúng 5 giá trị: Tất cả, Quản trị viên, Phòng TCCB, Phòng TCKT, Cán bộ nhân sự. | Positive |
| **TC_UC1.4_09** | Từ khóa khớp tài khoản bị khóa nhưng giữ bộ lọc Trạng thái mặc định | Giá trị đặc biệt, Đoán lỗi | Như TC_UC1.4_01. | 1. Nhập Họ tên của tài khoản bị khóa.<br>2. Giữ nguyên bộ lọc mặc định.<br>3. Nhấn tìm kiếm. | Từ khóa: `Nguyễn Thị Hoa`<br>Vai trò: `Tất cả`<br>Trạng thái: `Đang hoạt động` | Danh sách rỗng kèm thông báo "Không có tài khoản phù hợp", vì `CB006` đang "Bị khóa". | Negative |
| **TC_UC1.4_10** | Lỗi hệ thống khi xử lý tìm kiếm | Ca sử dụng – luồng E1, EP (N2) | Như TC_UC1.4_01. Giả lập ngắt kết nối CSDL. | 1. Nhập từ khóa.<br>2. Nhấn tìm kiếm. | Từ khóa: `CB002` | Thông báo "Không thể xử lý yêu cầu tìm kiếm. Vui lòng thử lại sau." (E1). Use case kết thúc, không hiển thị lỗi kỹ thuật. | Negative |
| **TC_UC1.4_11** | Người dùng không phải Quản trị viên truy cập chức năng | EP (N1), Đoán lỗi (phân quyền) | Đăng nhập bằng `CB002` (Phòng TCCB). | 1. Tìm menu "Quản lý tài khoản người dùng".<br>2. Nhập trực tiếp địa chỉ trang quản lý tài khoản. | Tài khoản: `CB002` | *(Giả định.)* Không hiển thị menu "Quản lý tài khoản người dùng"; truy cập trực tiếp bị từ chối với thông báo không có quyền, không hiển thị danh sách tài khoản. | Negative / Security |
| **TC_UC1.4_12** | Nhập chuỗi SQL injection vào ô tìm kiếm | Đoán lỗi (SQL injection) | Như TC_UC1.4_01. | 1. Nhập chuỗi tấn công.<br>2. Chọn Trạng thái "Tất cả".<br>3. Nhấn tìm kiếm. | Từ khóa: `' OR '1'='1`<br>Trạng thái: `Tất cả` | Chuỗi được xử lý như văn bản thường: danh sách rỗng kèm "Không có tài khoản phù hợp"; không trả về toàn bộ 7 tài khoản, không hiển thị lỗi CSDL. | Negative / Security |
| **TC_UC1.4_13** | Nhập ký tự đại diện vào ô tìm kiếm | Đoán lỗi | Như TC_UC1.4_01. | 1. Lần lượt nhập từng ký tự đại diện.<br>2. Chọn Trạng thái "Tất cả", nhấn tìm kiếm. | Lần 1: `%`<br>Lần 2: `_` | *(Giả định: ký tự đại diện được coi là ký tự thường.)* Cả 2 lần đều trả về danh sách rỗng kèm "Không có tài khoản phù hợp", không trả về toàn bộ danh sách. | Negative |
| **TC_UC1.4_14** | Từ khóa chữ thường, có khoảng trắng đầu/cuối | Giá trị đặc biệt | Như TC_UC1.4_01. | 1. Nhập từ khóa chữ thường có dấu cách hai đầu.<br>2. Nhấn tìm kiếm. | Từ khóa: `"  cb004 "` | *(Giả định: bỏ khoảng trắng, không phân biệt hoa/thường.)* Hiển thị 1 dòng `CB004`. | Positive |
| **TC_UC1.4_15** | Phân trang khi kết quả nhiều hơn một trang | EP, Đoán lỗi | Như TC_UC1.4_01. Bổ sung 20 tài khoản `CB101` → `CB120` đang hoạt động (tổng 25 tài khoản đang hoạt động). Kích thước trang 10 *(giả định)*. | 1. Tìm với từ khóa trống, bộ lọc mặc định.<br>2. Lần lượt chuyển sang trang 2, trang 3. | Từ khóa: *(trống)*<br>Bộ lọc: mặc định | Có 3 trang: trang 1 và 2 mỗi trang 10 dòng, trang 3 có 5 dòng; STT liên tục từ 1 đến 25, không trùng hay thiếu tài khoản giữa các trang. | Positive |

**1.5. Use Case: Thêm mới tài khoản người dùng**

+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Thêm mới tài khoản người dùng                                                                                                                                                         |
+===========================================+=======================================================================================================================================================================================+
| Tác nhân chính                            | Quản trị viên                                                                                                                                                                         |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Cho phép Quản trị viên tạo mới tài khoản người dùng trong hệ thống.                                                                                                                   |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                                              |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Quản trị viên nhấn nút "Thêm mới người dùng".                                                                                                                                         |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Quản trị viên đã đăng nhập hệ thống.                                                                                                                                                  |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Tài khoản mới được tạo, gán vai trò hợp lệ và lưu trong cơ sở dữ liệu; thông tin mật khẩu tạm thời được gửi đến email người dùng.                                                     |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Tài khoản không được tạo do dữ liệu không hợp lệ hoặc trùng lặp.                                                                                                                      |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Tại màn hình danh sách, Quản trị viên nhấn nút "Thêm mới".\                                                                                                                       |
|                                           | 2. Hệ thống hiển thị biểu mẫu thêm tài khoản.\                                                                                                                                        |
|                                           | 3. Quản trị viên nhập thông tin: Email, Hồ sơ nhân sự liên kết, Vai trò.\                                                                                                             |
|                                           | 4. Quản trị viên nhấn "Lưu".\                                                                                                                                                         |
|                                           | 5. Hệ thống kiểm tra tính hợp lệ: các trường bắt buộc đã điền đầy đủ, Email đúng định dạng và duy nhất, Hồ sơ nhân sự tồn tại và chưa có tài khoản liên kết, Vai trò hợp lệ.\         |
|                                           | 6. Hệ thống lưu thông tin tài khoản.\                                                                                                                                                 |
|                                           | 7. Hệ thống tạo mật khẩu tạm thời và gửi đến email tương ứng.\                                                                                                                        |
|                                           | 8. Hệ thống lưu lịch sử thay đổi và thông báo thêm thành công.                                                                                                                        |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có.                                                                                                                                                                             |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Dữ liệu nhập không hợp lệ**\                                                                                                                                                    |
|                                           | E1.1. Tại bước 5, hệ thống phát hiện trường thông tin không hợp lệ (Email sai định dạng, Email trùng, Hồ sơ nhân sự không tồn tại hoặc đã liên kết tài khoản, Vai trò không hợp lệ).\ |
|                                           | E1.2. Hệ thống hiển thị thông báo lỗi tương ứng.\                                                                                                                                     |
|                                           | E1.3. Luồng quay lại bước 3.                                                                                                                                                          |
|                                           |                                                                                                                                                                                       |
|                                           | **E2: Hủy thao tác**\                                                                                                                                                                 |
|                                           | E2.1. Trước bước 4, Quản trị viên nhấn "Hủy".\                                                                                                                                        |
|                                           | E2.2. Hệ thống quay lại màn hình danh sách tài khoản.\                                                                                                                                |
|                                           | E2.3. Use case kết thúc.                                                                                                                                                              |
|                                           |                                                                                                                                                                                       |
|                                           | **E3: Gửi email thất bại**\                                                                                                                                                           |
|                                           | E3.1. Tại bước 7, hệ thống không thể gửi email chứa mật khẩu tạm thời đến người dùng.\                                                                                                |
|                                           | E3.2. Hệ thống vẫn lưu tài khoản đã tạo và hiển thị thông báo "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau."\                                  |
|                                           | E3.3. Use case kết thúc.                                                                                                                                                              |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+

### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP) yếu/mạnh, Bảng quyết định (Decision Table), Giá trị đặc biệt, Sơ đồ chuyển trạng thái tài khoản (xem UC 1.7 mục c), Kiểm thử dựa trên kinh nghiệm*

*Dữ liệu dùng chung: xem bảng dữ liệu chuẩn bị ở đầu UC 1.1. Hồ sơ nhân sự `CB010` (Đỗ Văn Long) và `CB011` (Bùi Thị Mai) chưa có tài khoản; `CB998` không tồn tại. Người thực hiện mặc định là `CB001` (Quản trị viên).*

**a) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Email (bắt buộc, duy nhất) | V1: Đúng định dạng `ten@tenmien`, chưa được tài khoản nào dùng | N1: Để trống; N2: Sai định dạng; N3: Trùng Email của tài khoản đã có |
| Hồ sơ nhân sự liên kết (bắt buộc) | V2: Tồn tại và chưa có tài khoản liên kết | N4: Không chọn; N5: Không tồn tại; N6: Đã có tài khoản liên kết |
| Vai trò (bắt buộc) | V3: Một trong 4 vai trò: Quản trị viên, Phòng TCCB, Phòng TCKT, Cán bộ nhân sự | N7: Không chọn; N8: Giá trị ngoài danh sách |
| Vai trò người thực hiện | V4: Quản trị viên | N9: Vai trò khác |
| Gửi email mật khẩu tạm thời | V5: Gửi thành công | N10: Gửi thất bại (E3) |

Số lớp của các trường trên biểu mẫu: Email 4 (V1, N1, N2, N3); Hồ sơ 4 (V2, N4, N5, N6); Vai trò 3 (V3, N7, N8). Vai trò người thực hiện là điều kiện tiên quyết (TC_UC1.5_15); kết quả gửi email chỉ xảy ra sau khi dữ liệu hợp lệ nên được phân tích ở bảng quyết định (mục b).

→ **Yếu** = max(4, 4, 3) = **4 ca**; **Mạnh** = 4 × 4 × 3 = **48 ca**.

*Lớp tương đương yếu* (ghép theo đường chéo, lớp nào hết thì quay vòng):

| TT | Email | Hồ sơ | Vai trò | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V2 | V3 | Tạo tài khoản thành công | TC_UC1.5_01 |
| 2 | N1 | N4 | N7 | E1 — thiếu các trường bắt buộc | TC_UC1.5_04, TC_UC1.5_08, TC_UC1.5_11 |
| 3 | N2 | N5 | N8 | E1 — Email sai định dạng, hồ sơ không tồn tại, vai trò không hợp lệ | TC_UC1.5_05, TC_UC1.5_09, TC_UC1.5_12 |
| 4 | N3 | N6 | V3 | E1 — Email trùng, hồ sơ đã có tài khoản | TC_UC1.5_06, TC_UC1.5_10 |

*Lớp tương đương mạnh* (48 ca; Email đổi chậm nhất, Vai trò đổi nhanh nhất):

| TT | Email | Hồ sơ | Vai trò | Kết quả mong đợi |
| :---: | :---: | :---: | :---: | :--- |
| 1 | V1 | V2 | V3 | Tạo thành công |
| 2 | V1 | V2 | N7 | E1 — thiếu Vai trò |
| 3 | V1 | V2 | N8 | E1 — Vai trò không hợp lệ |
| 4 | V1 | N4 | V3 | E1 — thiếu Hồ sơ nhân sự |
| 5 | V1 | N4 | N7 | E1 |
| 6 | V1 | N4 | N8 | E1 |
| 7 | V1 | N5 | V3 | E1 — Hồ sơ không tồn tại |
| 8 | V1 | N5 | N7 | E1 |
| … | … | … | … | … |
| 48 | N3 | N6 | N8 | E1 |

Chỉ ca 1 tạo thành công; 47 ca còn lại đều dừng ở bước 5 với E1. Vì bảng yếu ghép nhiều lớp không hợp lệ trong một ca (che lỗi lẫn nhau), bảng chi tiết bên dưới tách mỗi lớp không hợp lệ thành một ca riêng với các trường khác hợp lệ.

**b) Bảng quyết định**

Điều kiện:

- **C1:** Dữ liệu nhập hợp lệ (đủ trường bắt buộc; Email đúng định dạng và duy nhất; Hồ sơ tồn tại, chưa có tài khoản; Vai trò hợp lệ).
- **C2:** Gửi email mật khẩu tạm thời thành công.

Hành động:

- **A1:** Hiển thị thông báo lỗi tương ứng, quay lại bước 3, không tạo tài khoản (E1).
- **A2:** Lưu tài khoản, tạo mật khẩu tạm thời.
- **A3:** Gửi email mật khẩu tạm thời, lưu lịch sử, thông báo thêm thành công.
- **A4:** Thông báo "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau." (E3).

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1: Dữ liệu nhập hợp lệ | F | T | T |
| C2: Gửi email thành công | – | F | T |
| A1: Báo lỗi, không tạo tài khoản | X | | |
| A2: Lưu tài khoản, tạo mật khẩu tạm thời | | X | X |
| A3: Gửi email, thông báo thêm thành công | | | X |
| A4: Thông báo tạo được nhưng không gửi được email | | X | |
| Ca kiểm thử tương ứng | TC_UC1.5_04 → TC_UC1.5_12 | TC_UC1.5_13 | TC_UC1.5_01, TC_UC1.5_02 |

*Kiểm tra đầy đủ* (mỗi `–` tính ×2): R1 = 2¹ = 2, R2 = 1, R3 = 1. Tổng = 2 + 1 + 1 = 4 = 2². *Nhất quán:* R1 tách khỏi R2, R3 bởi C1; R2 tách khỏi R3 bởi C2.

**c) Giá trị đặc biệt của Email**

| Giá trị | Ý nghĩa | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- |
| `long.dvtlu.edu.vn` | Thiếu `@` | E1 — sai định dạng | TC_UC1.5_05 |
| `long.dv@` | Thiếu tên miền | E1 — sai định dạng | TC_UC1.5_05 |
| `@tlu.edu.vn` | Thiếu phần tên | E1 — sai định dạng | TC_UC1.5_05 |
| `long dv@tlu.edu.vn` | Có khoảng trắng | E1 — sai định dạng | TC_UC1.5_05 |
| `BINH.TT@TLU.EDU.VN` | Trùng Email đã có nhưng khác hoa/thường | E1 — Email trùng *(giả định)* | TC_UC1.5_07 |

*Giá trị biên:* không áp dụng vì đặc tả không giới hạn độ dài Email hay miền giá trị số; Vai trò là tập không có thứ tự.

**d) Liên hệ với sơ đồ trạng thái tài khoản**

Thêm mới tài khoản là chuyển **T1** (S0 Chưa có tài khoản → S1 Đang hoạt động) trong sơ đồ trạng thái tài khoản ở UC 1.7 mục (c), được kiểm ở TC_UC1.5_01, TC_UC1.5_03. Ô không hợp lệ S1 × e1 và S2 × e1 (tạo tài khoản cho hồ sơ đã có tài khoản đang hoạt động/bị khóa) được kiểm ở TC_UC1.5_10.

**e) Giả định**

- Tài khoản mới có trạng thái "Đang hoạt động" và Tên đăng nhập là Mã cán bộ của hồ sơ nhân sự liên kết (theo bước 3 của UC 1.1).
- Kiểm tra trùng Email không phân biệt hoa/thường.
- Nội dung các thông báo lỗi E1 không được đặc tả nêu, kết quả mong đợi chỉ mô tả ý nghĩa của thông báo.
- Lỗi gửi email (E3) được giả lập bằng cách tắt dịch vụ gửi thư trên môi trường kiểm thử; hộp thư của Email kiểm thử truy cập được để kiểm tra thư nhận.
- Vai trò không hợp lệ (N8) chỉ tạo được bằng cách sửa giá trị gửi lên máy chủ, vì trên giao diện Vai trò là danh sách chọn cố định.

**f) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.5_01** | Thêm mới tài khoản với dữ liệu hợp lệ | EP (V1, V2, V3, V4, V5), Bảng quyết định (R3), Chuyển trạng thái (T1, UC 1.7) | Đăng nhập bằng `CB001`. Hồ sơ `CB010` tồn tại, chưa có tài khoản. Email `long.dv@tlu.edu.vn` chưa được dùng. | 1. Tại màn hình danh sách tài khoản, nhấn "Thêm mới".<br>2. Nhập Email, chọn Hồ sơ nhân sự, chọn Vai trò.<br>3. Nhấn "Lưu".<br>4. Kiểm tra hộp thư của Email. | Email: `long.dv@tlu.edu.vn`<br>Hồ sơ: `CB010 - Đỗ Văn Long`<br>Vai trò: `Cán bộ nhân sự` | Bước 1: hiển thị biểu mẫu thêm tài khoản. Bước 3: thông báo thêm thành công; tài khoản `CB010` xuất hiện trong danh sách với Vai trò "Cán bộ nhân sự", trạng thái "Đang hoạt động" *(giả định)*; lịch sử thay đổi được ghi nhận. Bước 4: hộp thư nhận được email chứa mật khẩu tạm thời. | Positive |
| **TC_UC1.5_02** | Thêm mới tài khoản với từng vai trò còn lại | EP (V3) | Đăng nhập bằng `CB001`. Hồ sơ `CB011` chưa có tài khoản. Khôi phục CSDL giữa các lần. | 1. Lần lượt tạo tài khoản cho `CB011` với từng vai trò.<br>2. Nhấn "Lưu". | Email: `mai.bt@tlu.edu.vn`<br>Hồ sơ: `CB011 - Bùi Thị Mai`<br>Lần 1: `Quản trị viên`<br>Lần 2: `Phòng TCCB`<br>Lần 3: `Phòng TCKT` | Danh sách chọn Vai trò có đúng 4 giá trị. Cả 3 lần đều tạo thành công, tài khoản hiển thị đúng vai trò đã chọn. | Positive |
| **TC_UC1.5_03** | Đăng nhập bằng mật khẩu tạm thời của tài khoản mới | Ca sử dụng – hậu điều kiện, Chuyển trạng thái (T1 → T4, UC 1.7) | Dùng kết quả TC_UC1.5_01 (tài khoản `CB010` vừa tạo, đã nhận mật khẩu tạm thời qua email). | 1. Đăng xuất khỏi `CB001`.<br>2. Đăng nhập bằng `CB010` và mật khẩu tạm thời trong email. | Tên đăng nhập: `CB010`<br>Mật khẩu: *(mật khẩu tạm thời trong email)* | Đăng nhập thành công, chuyển đến trang chủ vai trò Cán bộ nhân sự (UC 1.1), chứng tỏ tài khoản đã được lưu và ở trạng thái hoạt động. | Positive |
| **TC_UC1.5_04** | Bỏ trống Email | EP (N1), Bảng quyết định (R1) | Đăng nhập bằng `CB001`, đang ở biểu mẫu thêm mới. | 1. Để trống Email, chọn Hồ sơ và Vai trò hợp lệ.<br>2. Nhấn "Lưu". | Email: *(trống)*<br>Hồ sơ: `CB010 - Đỗ Văn Long`<br>Vai trò: `Cán bộ nhân sự` | Hiển thị thông báo lỗi thiếu Email (E1), quay lại bước nhập thông tin. Không tạo tài khoản. | Negative |
| **TC_UC1.5_05** | Email sai định dạng | EP (N2), Giá trị đặc biệt, Bảng quyết định (R1) | Như TC_UC1.5_04. | 1. Lần lượt nhập các Email sai định dạng, Hồ sơ và Vai trò hợp lệ.<br>2. Nhấn "Lưu" sau mỗi lần. | Lần 1: `long.dvtlu.edu.vn`<br>Lần 2: `long.dv@`<br>Lần 3: `@tlu.edu.vn`<br>Lần 4: `long dv@tlu.edu.vn` | Mỗi lần đều hiển thị thông báo lỗi Email sai định dạng (E1). Không tạo tài khoản. | Negative |
| **TC_UC1.5_06** | Email trùng với tài khoản đã có | EP (N3), Bảng quyết định (R1) | Như TC_UC1.5_04. Email `binh.tt@tlu.edu.vn` đã thuộc `CB002`. | 1. Nhập Email đã tồn tại, Hồ sơ và Vai trò hợp lệ.<br>2. Nhấn "Lưu". | Email: `binh.tt@tlu.edu.vn`<br>Hồ sơ: `CB010 - Đỗ Văn Long`<br>Vai trò: `Cán bộ nhân sự` | Hiển thị thông báo lỗi Email trùng (E1). Không tạo tài khoản; tài khoản `CB002` không bị thay đổi. | Negative |
| **TC_UC1.5_07** | Email trùng nhưng khác chữ hoa/thường | Giá trị đặc biệt, Đoán lỗi | Như TC_UC1.5_06. | 1. Nhập Email trùng viết hoa.<br>2. Nhấn "Lưu". | Email: `BINH.TT@TLU.EDU.VN`<br>Hồ sơ: `CB010 - Đỗ Văn Long`<br>Vai trò: `Cán bộ nhân sự` | *(Giả định: so sánh không phân biệt hoa/thường.)* Hiển thị thông báo lỗi Email trùng (E1). Không tạo tài khoản. | Negative |
| **TC_UC1.5_08** | Không chọn Hồ sơ nhân sự | EP (N4), Bảng quyết định (R1) | Như TC_UC1.5_04. | 1. Nhập Email, chọn Vai trò, không chọn Hồ sơ.<br>2. Nhấn "Lưu". | Email: `long.dv@tlu.edu.vn`<br>Hồ sơ: *(chưa chọn)*<br>Vai trò: `Cán bộ nhân sự` | Hiển thị thông báo lỗi thiếu Hồ sơ nhân sự (E1). Không tạo tài khoản. | Negative |
| **TC_UC1.5_09** | Hồ sơ nhân sự không tồn tại | EP (N5), Bảng quyết định (R1) | Như TC_UC1.5_04. Mã `CB998` không tồn tại. | 1. Nhập mã hồ sơ không tồn tại vào ô chọn Hồ sơ.<br>2. Nhập Email, chọn Vai trò hợp lệ.<br>3. Nhấn "Lưu". | Email: `long.dv@tlu.edu.vn`<br>Hồ sơ: `CB998`<br>Vai trò: `Cán bộ nhân sự` | Ô chọn Hồ sơ không tìm thấy `CB998`; nếu vẫn gửi được, hệ thống hiển thị thông báo lỗi Hồ sơ nhân sự không tồn tại (E1). Không tạo tài khoản. | Negative |
| **TC_UC1.5_10** | Hồ sơ nhân sự đã có tài khoản liên kết | EP (N6), Bảng quyết định (R1), Chuyển trạng thái (ô S1 × e1, S2 × e1 của UC 1.7) | Như TC_UC1.5_04. `CB004` có tài khoản "Đang hoạt động", `CB005` có tài khoản "Bị khóa". | 1. Lần lượt chọn Hồ sơ đã có tài khoản, Email mới, Vai trò hợp lệ.<br>2. Nhấn "Lưu". | Lần 1: Hồ sơ `CB004`, Email `dung2.pt@tlu.edu.vn`<br>Lần 2: Hồ sơ `CB005`, Email `em2.hv@tlu.edu.vn`<br>Vai trò: `Cán bộ nhân sự` | Cả 2 lần đều hiển thị thông báo lỗi Hồ sơ nhân sự đã liên kết tài khoản (E1). Không tạo tài khoản thứ hai; tài khoản cũ giữ nguyên trạng thái. | Negative |
| **TC_UC1.5_11** | Không chọn Vai trò | EP (N7), Bảng quyết định (R1) | Như TC_UC1.5_04. | 1. Nhập Email, chọn Hồ sơ, không chọn Vai trò.<br>2. Nhấn "Lưu". | Email: `long.dv@tlu.edu.vn`<br>Hồ sơ: `CB010 - Đỗ Văn Long`<br>Vai trò: *(chưa chọn)* | Hiển thị thông báo lỗi thiếu/không hợp lệ Vai trò (E1). Không tạo tài khoản. | Negative |
| **TC_UC1.5_12** | Vai trò không hợp lệ do sửa giá trị gửi lên máy chủ | EP (N8), Bảng quyết định (R1), Đoán lỗi | Như TC_UC1.5_04. Mở công cụ nhà phát triển của trình duyệt. | 1. Nhập Email, chọn Hồ sơ, chọn Vai trò "Cán bộ nhân sự".<br>2. Sửa giá trị Vai trò trong yêu cầu gửi đi thành giá trị không có trong danh sách.<br>3. Gửi yêu cầu. | Email: `long.dv@tlu.edu.vn`<br>Hồ sơ: `CB010 - Đỗ Văn Long`<br>Vai trò gửi lên: `SuperAdmin` | Hệ thống kiểm tra phía máy chủ, hiển thị thông báo lỗi Vai trò không hợp lệ (E1). Không tạo tài khoản. | Negative / Security |
| **TC_UC1.5_13** | Gửi email mật khẩu tạm thời thất bại | Ca sử dụng – luồng E3, Bảng quyết định (R2) | Như TC_UC1.5_01. Tắt dịch vụ gửi thư trên môi trường kiểm thử. | 1. Nhập dữ liệu hợp lệ.<br>2. Nhấn "Lưu".<br>3. Tìm tài khoản `CB010` trong danh sách. | Email: `long.dv@tlu.edu.vn`<br>Hồ sơ: `CB010 - Đỗ Văn Long`<br>Vai trò: `Cán bộ nhân sự` | Thông báo "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau." (E3). Tài khoản `CB010` vẫn được lưu và xuất hiện trong danh sách. | Negative |
| **TC_UC1.5_14** | Hủy thao tác thêm mới | Ca sử dụng – luồng E2 | Như TC_UC1.5_04. | 1. Nhập Email, chọn Hồ sơ và Vai trò.<br>2. Nhấn "Hủy". | Email: `long.dv@tlu.edu.vn`<br>Hồ sơ: `CB010 - Đỗ Văn Long` | Hệ thống quay lại màn hình danh sách tài khoản (E2). Không có tài khoản `CB010`; hồ sơ `CB010` vẫn có thể được chọn ở lần thêm mới sau. | Negative |
| **TC_UC1.5_15** | Người dùng không phải Quản trị viên thêm tài khoản | EP (N9), Đoán lỗi (phân quyền) | Đăng nhập bằng `CB002` (Phòng TCCB). | 1. Tìm nút "Thêm mới người dùng".<br>2. Nhập trực tiếp địa chỉ trang thêm mới tài khoản. | Tài khoản: `CB002` | *(Giả định.)* Không hiển thị nút "Thêm mới người dùng"; truy cập trực tiếp bị từ chối với thông báo không có quyền. Không tạo tài khoản. | Negative / Security |
| **TC_UC1.5_16** | Nhấn "Lưu" hai lần liên tiếp | Đoán lỗi (gửi trùng) | Như TC_UC1.5_01. | 1. Nhập dữ liệu hợp lệ.<br>2. Nhấn nhanh "Lưu" hai lần liên tiếp. | Email: `long.dv@tlu.edu.vn`<br>Hồ sơ: `CB010 - Đỗ Văn Long`<br>Vai trò: `Cán bộ nhân sự` | Chỉ tạo đúng 1 tài khoản cho `CB010`, chỉ gửi 1 email mật khẩu tạm thời; lần gửi thứ hai bị chặn hoặc báo Hồ sơ đã liên kết tài khoản (E1). | Negative |

**1.6. Use Case: Sửa thông tin tài khoản người dùng**

+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Sửa thông tin tài khoản người dùng                                                                                                  |
+===========================================+=====================================================================================================================================+
| Tác nhân chính                            | Quản trị viên                                                                                                                       |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Cho phép Quản trị viên cập nhật thông tin tài khoản người dùng.                                                                     |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                            |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Quản trị viên chọn một tài khoản và nhấn nút "Sửa".                                                                                 |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Quản trị viên đã đăng nhập hệ thống. Tài khoản cần chỉnh sửa tồn tại trong hệ thống (bất kể trạng thái Đang hoạt động hay Bị khóa). |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Thông tin tài khoản người dùng được cập nhật trong cơ sở dữ liệu.                                                                   |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Không có thay đổi nào được lưu vào hệ thống.                                                                                        |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Tại danh sách, Quản trị viên nhấn "Sửa" trên một dòng tài khoản người dùng.\                                                    |
|                                           | 2. Hệ thống hiển thị biểu mẫu cập nhật với thông tin hiện tại.\                                                                     |
|                                           | 3. Quản trị viên thay đổi Email, Vai trò.\                                                                                          |
|                                           | 4. Quản trị viên nhấn "Lưu".\                                                                                                       |
|                                           | 5. Hệ thống kiểm tra tính hợp lệ: các trường bắt buộc đã điền đầy đủ, Email đúng định dạng và duy nhất, Vai trò hợp lệ.\            |
|                                           | 6. Hệ thống lưu thay đổi.\                                                                                                          |
|                                           | 7. Hệ thống lưu lịch sử thay đổi và thông báo cập nhật thành công.                                                                  |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có.                                                                                                                           |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Dữ liệu nhập không hợp lệ**\                                                                                                  |
|                                           | E1.1. Tại bước 5, hệ thống phát hiện trường dữ liệu không hợp lệ (Email sai định dạng hoặc trùng, Vai trò không hợp lệ).\           |
|                                           | E1.2. Hệ thống hiển thị thông báo lỗi tương ứng.\                                                                                   |
|                                           | E1.3. Luồng quay lại bước 3.                                                                                                        |
|                                           |                                                                                                                                     |
|                                           | **E2: Hủy thao tác**\                                                                                                               |
|                                           | E2.1. Trước bước 4, Quản trị viên nhấn "Hủy".\                                                                                      |
|                                           | E2.2. Hệ thống quay lại màn hình danh sách tài khoản.\                                                                              |
|                                           | E2.3. Use case kết thúc.                                                                                                            |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------------------------------+

### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.6: SỬA THÔNG TIN TÀI KHOẢN NGƯỜI DÙNG

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP) yếu/mạnh, Giá trị đặc biệt, Sơ đồ chuyển trạng thái tài khoản (xem UC 1.7 mục c), Kiểm thử dựa trên kinh nghiệm*

*Dữ liệu dùng chung: xem bảng dữ liệu chuẩn bị ở đầu UC 1.1. Người thực hiện mặc định là `CB001` (Quản trị viên).*

**a) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Email (bắt buộc, duy nhất) | V1: Email mới đúng định dạng, chưa được tài khoản khác dùng; V2: Giữ nguyên Email hiện tại | N1: Để trống; N2: Sai định dạng; N3: Trùng Email của tài khoản khác |
| Vai trò (bắt buộc) | V3: Đổi sang vai trò hợp lệ khác; V4: Giữ nguyên vai trò | N4: Bỏ chọn (trống); N5: Giá trị ngoài danh sách |
| Trạng thái tài khoản được sửa | V5: "Đang hoạt động"; V6: "Bị khóa" (tiền điều kiện cho phép cả hai) | — |
| Tài khoản được sửa | V7: Tồn tại | N6: Không tồn tại |
| Vai trò người thực hiện | V8: Quản trị viên | N7: Vai trò khác |

Tài khoản được sửa và vai trò người thực hiện là điều kiện tiên quyết, được phủ riêng bởi TC_UC1.6_13 và TC_UC1.6_12. Xét 3 biến của biểu mẫu:

| Biến | Các lớp | Số lớp |
| :--- | :--- | :---: |
| Email | V1, V2, N1, N2, N3 | 5 |
| Vai trò | V3, V4, N4, N5 | 4 |
| Trạng thái tài khoản | V5, V6 | 2 |

→ **Yếu** = max(5, 4, 2) = **5 ca**; **Mạnh** = 5 × 4 × 2 = **40 ca**.

*Lớp tương đương yếu* (ghép theo đường chéo, lớp nào hết thì quay vòng):

| TT | Email | Vai trò | Trạng thái | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V3 | V5 | Cập nhật thành công | TC_UC1.6_01 |
| 2 | V2 | V4 | V6 | Cập nhật thành công (không có thay đổi) | TC_UC1.6_03 |
| 3 | N1 | N4 | V5 | E1 — thiếu Email và Vai trò | TC_UC1.6_05, TC_UC1.6_08 |
| 4 | N2 | N5 | V6 | E1 — Email sai định dạng, Vai trò không hợp lệ | TC_UC1.6_06, TC_UC1.6_09 |
| 5 | N3 | V3 | V5 | E1 — Email trùng | TC_UC1.6_07 |

*Lớp tương đương mạnh* (40 ca; Email đổi chậm nhất, Trạng thái đổi nhanh nhất):

| TT | Email | Vai trò | Trạng thái | Kết quả mong đợi |
| :---: | :---: | :---: | :---: | :--- |
| 1 | V1 | V3 | V5 | Cập nhật thành công |
| 2 | V1 | V3 | V6 | Cập nhật thành công, vẫn "Bị khóa" |
| 3 | V1 | V4 | V5 | Cập nhật thành công |
| 4 | V1 | V4 | V6 | Cập nhật thành công, vẫn "Bị khóa" |
| 5 | V1 | N4 | V5 | E1 — thiếu Vai trò |
| 6 | V1 | N4 | V6 | E1 — thiếu Vai trò |
| 7 | V1 | N5 | V5 | E1 — Vai trò không hợp lệ |
| 8 | V1 | N5 | V6 | E1 — Vai trò không hợp lệ |
| … | … | … | … | … |
| 40 | N3 | N5 | V6 | E1 |

Cập nhật thành công khi Email thuộc {V1, V2} và Vai trò thuộc {V3, V4}: 2 × 2 × 2 = 8 ca; 32 ca còn lại cho E1. Tổng 8 + 32 = 40. Trạng thái tài khoản không ảnh hưởng kết quả nhưng phải được giữ nguyên sau khi sửa (TC_UC1.6_02).

**b) Giá trị đặc biệt**

| Giá trị / tình huống | Ý nghĩa | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- |
| Giữ nguyên Email `em.hv@tlu.edu.vn` của chính `CB005` | Kiểm tra trùng không được so với chính bản ghi đang sửa | Lưu thành công, không báo trùng | TC_UC1.6_03 |
| `cuong.lv@` | Thiếu tên miền | E1 — sai định dạng | TC_UC1.6_06 |
| `AN.NV@TLU.EDU.VN` | Trùng Email của `CB001` nhưng viết hoa | E1 — Email trùng *(giả định)* | TC_UC1.6_07 |
| Quản trị viên bỏ vai trò Quản trị viên của chính mình | Có thể làm mất quyền quản trị | Bị từ chối *(giả định)* | TC_UC1.6_14 |

*Giá trị biên:* không áp dụng vì đặc tả không giới hạn độ dài Email hay miền giá trị số; Vai trò là tập không có thứ tự. *Bảng quyết định:* không lập riêng vì mọi vi phạm đều dẫn tới cùng một hành động E1 (báo lỗi, quay lại bước 3) — bảng mạnh ở mục (a) đã phủ đủ các tổ hợp.

**c) Liên hệ với sơ đồ trạng thái tài khoản**

Sửa thông tin là sự kiện **e5** trong sơ đồ trạng thái tài khoản ở UC 1.7 mục (c): chuyển **T3** (S1 → S1, TC_UC1.6_01) và **T6** (S2 → S2, TC_UC1.6_02) — sửa thông tin không làm đổi trạng thái tài khoản. Ô không hợp lệ S0 × e5 (sửa tài khoản không tồn tại) được kiểm ở TC_UC1.6_13.

**d) Giả định**

- Chỉ Email và Vai trò được sửa (bước 3); Mã cán bộ và Hồ sơ nhân sự liên kết hiển thị ở chế độ chỉ đọc.
- Nhấn "Lưu" khi không thay đổi dữ liệu vẫn được coi là cập nhật thành công.
- Kiểm tra trùng Email không phân biệt hoa/thường và bỏ qua chính tài khoản đang sửa.
- Nội dung các thông báo lỗi E1 không được đặc tả nêu, kết quả mong đợi chỉ mô tả ý nghĩa của thông báo.
- Vai trò mới có hiệu lực từ lần đăng nhập kế tiếp của người dùng.
- Hệ thống không cho Quản trị viên tự bỏ vai trò Quản trị viên của tài khoản đang đăng nhập (tương tự quy tắc không tự khóa tài khoản đang sử dụng ở UC 1.7); đặc tả chưa quy định.

**e) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.6_01** | Sửa Email và Vai trò của tài khoản đang hoạt động | EP (V1, V3, V5), Chuyển trạng thái (T3, UC 1.7) | Đăng nhập bằng `CB001`. `CB003` đang hoạt động, Vai trò Phòng TCKT. | 1. Tại danh sách, nhấn "Sửa" trên dòng `CB003`.<br>2. Đổi Email và Vai trò.<br>3. Nhấn "Lưu". | Email mới: `cuong.le@tlu.edu.vn`<br>Vai trò mới: `Phòng TCCB` | Bước 1: biểu mẫu hiển thị thông tin hiện tại (`cuong.lv@tlu.edu.vn`, Phòng TCKT). Bước 3: thông báo cập nhật thành công; danh sách hiển thị Email và Vai trò mới; trạng thái vẫn "Đang hoạt động"; lịch sử thay đổi được ghi nhận. | Positive |
| **TC_UC1.6_02** | Sửa thông tin tài khoản đang bị khóa | EP (V1, V4, V6), Chuyển trạng thái (T6, UC 1.7) | Đăng nhập bằng `CB001`. `CB005` đang "Bị khóa". | 1. Nhấn "Sửa" trên dòng `CB005`.<br>2. Đổi Email, giữ nguyên Vai trò.<br>3. Nhấn "Lưu". | Email mới: `em.hoang@tlu.edu.vn`<br>Vai trò: `Cán bộ nhân sự` (giữ nguyên) | Cho phép sửa (tiền điều kiện chấp nhận cả tài khoản Bị khóa). Thông báo cập nhật thành công; Email mới được lưu; trạng thái vẫn là "Bị khóa". | Positive |
| **TC_UC1.6_03** | Lưu khi không thay đổi Email và Vai trò của tài khoản bị khóa | EP (V2, V4, V6), Giá trị đặc biệt | Đăng nhập bằng `CB001`. `CB005` đang "Bị khóa". | 1. Nhấn "Sửa" trên dòng `CB005`.<br>2. Không thay đổi gì, nhấn "Lưu". | Email: `em.hv@tlu.edu.vn` (giữ nguyên)<br>Vai trò: `Cán bộ nhân sự` (giữ nguyên) | Không báo lỗi "Email trùng" với chính tài khoản `CB005`; thông báo cập nhật thành công *(giả định)*. Dữ liệu không đổi, trạng thái vẫn "Bị khóa". | Positive |
| **TC_UC1.6_04** | Vai trò mới có hiệu lực khi đăng nhập lại | Ca sử dụng – hậu điều kiện | Dùng kết quả TC_UC1.6_01 (`CB003` đã đổi sang Phòng TCCB). | 1. Đăng xuất khỏi `CB001`.<br>2. Đăng nhập bằng `CB003`. | Tên đăng nhập: `CB003`<br>Mật khẩu: `Tckt@2026` | Đăng nhập thành công, được chuyển đến trang chủ của vai trò Phòng TCCB (UC 1.1 bước 8, 9). | Positive |
| **TC_UC1.6_05** | Xóa trống Email | EP (N1) | Đăng nhập bằng `CB001`, đang ở biểu mẫu sửa `CB004`. | 1. Xóa hết nội dung Email.<br>2. Nhấn "Lưu". | Email: *(trống)* | Hiển thị thông báo lỗi thiếu Email (E1), quay lại bước chỉnh sửa. Email cũ `dung.pt@tlu.edu.vn` không đổi. | Negative |
| **TC_UC1.6_06** | Email sai định dạng | EP (N2), Giá trị đặc biệt | Đăng nhập bằng `CB001`, đang ở biểu mẫu sửa `CB003`. | 1. Lần lượt nhập Email sai định dạng.<br>2. Nhấn "Lưu" sau mỗi lần. | Lần 1: `cuong.lvtlu.edu.vn`<br>Lần 2: `cuong.lv@`<br>Lần 3: `@tlu.edu.vn` | Mỗi lần đều hiển thị thông báo lỗi Email sai định dạng (E1). Dữ liệu không thay đổi. | Negative |
| **TC_UC1.6_07** | Email trùng với tài khoản khác | EP (N3), Giá trị đặc biệt | Đăng nhập bằng `CB001`, đang ở biểu mẫu sửa `CB004`. | 1. Lần lượt nhập Email của tài khoản khác.<br>2. Nhấn "Lưu" sau mỗi lần. | Lần 1: `an.nv@tlu.edu.vn`<br>Lần 2: `AN.NV@TLU.EDU.VN` | Lần 1: thông báo lỗi Email trùng (E1). Lần 2: cũng báo Email trùng *(giả định: không phân biệt hoa/thường)*. Email của `CB004` không đổi. | Negative |
| **TC_UC1.6_08** | Bỏ chọn Vai trò | EP (N4) | Đăng nhập bằng `CB001`, đang ở biểu mẫu sửa `CB004`. | 1. Bỏ chọn Vai trò (chọn giá trị trống nếu danh sách cho phép).<br>2. Nhấn "Lưu". | Vai trò: *(trống)* | Hiển thị thông báo lỗi thiếu Vai trò (E1). Vai trò vẫn là Cán bộ nhân sự. | Negative |
| **TC_UC1.6_09** | Vai trò không hợp lệ do sửa giá trị gửi lên máy chủ | EP (N5), Đoán lỗi | Đăng nhập bằng `CB001`, đang ở biểu mẫu sửa `CB004`. Mở công cụ nhà phát triển. | 1. Chọn Vai trò bất kỳ.<br>2. Sửa giá trị Vai trò trong yêu cầu gửi đi.<br>3. Gửi yêu cầu. | Vai trò gửi lên: `SuperAdmin` | Hệ thống kiểm tra phía máy chủ, báo lỗi Vai trò không hợp lệ (E1). Vai trò của `CB004` không đổi. | Negative / Security |
| **TC_UC1.6_10** | Mã cán bộ và Hồ sơ nhân sự liên kết không sửa được | Đoán lỗi | Đăng nhập bằng `CB001`. | 1. Nhấn "Sửa" trên dòng `CB004`.<br>2. Thử nhập vào trường Mã cán bộ và Hồ sơ nhân sự. | Mã cán bộ hiện tại: `CB004` | *(Giả định: chỉ Email và Vai trò được sửa theo bước 3.)* Hai trường ở chế độ chỉ đọc; sau khi lưu, Mã cán bộ vẫn là `CB004`. | Negative |
| **TC_UC1.6_11** | Hủy thao tác sửa | Ca sử dụng – luồng E2 | Đăng nhập bằng `CB001`. | 1. Nhấn "Sửa" trên dòng `CB004`, đổi Email.<br>2. Nhấn "Hủy". | Email mới (chưa lưu): `dung.moi@tlu.edu.vn` | Hệ thống quay lại màn hình danh sách tài khoản (E2). Email của `CB004` vẫn là `dung.pt@tlu.edu.vn`; không ghi lịch sử thay đổi. | Negative |
| **TC_UC1.6_12** | Người dùng không phải Quản trị viên sửa tài khoản | EP (N7), Đoán lỗi (phân quyền) | Đăng nhập bằng `CB002` (Phòng TCCB). | 1. Nhập trực tiếp địa chỉ trang sửa tài khoản `CB004`. | Tài khoản: `CB002` | *(Giả định.)* Truy cập bị từ chối với thông báo không có quyền; không hiển thị biểu mẫu sửa. | Negative / Security |
| **TC_UC1.6_13** | Sửa tài khoản không tồn tại | EP (N6), Chuyển trạng thái (ô S0 × e5, UC 1.7) | Đăng nhập bằng `CB001`. | 1. Nhập trực tiếp địa chỉ trang sửa tài khoản với mã không tồn tại. | Mã tài khoản: `CB999` | *(Giả định, vi phạm tiền điều kiện.)* Hệ thống báo tài khoản không tồn tại và quay lại danh sách; không hiển thị biểu mẫu, không lỗi trang. | Negative |
| **TC_UC1.6_14** | Quản trị viên bỏ vai trò Quản trị viên của chính mình | Đoán lỗi | Đăng nhập bằng `CB001`. | 1. Nhấn "Sửa" trên dòng `CB001`.<br>2. Đổi Vai trò sang "Cán bộ nhân sự".<br>3. Nhấn "Lưu". | Vai trò mới: `Cán bộ nhân sự` | *(Giả định, đặc tả chưa quy định.)* Hệ thống từ chối thay đổi vai trò của tài khoản đang đăng nhập; `CB001` vẫn là Quản trị viên. | Negative / Security |

**1.7. Use Case: Thay đổi trạng thái cho tài khoản người dùng**

  -----------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tên use case                                Thay đổi trạng thái cho tài khoản người dùng
  ------------------------------------------- ---------------------------------------------------------------------------------------------------------------------
  Tác nhân chính                              Quản trị viên

  Mục đích (mô tả)                            Cho phép Quản trị viên khóa hoặc mở khóa tài khoản người dùng.

  Mức độ ưu tiên (Priority)                   Bắt buộc

  Điều kiện kích hoạt (Trigger)               Quản trị viên chọn chức năng thay đổi trạng thái tài khoản.

  Điều kiện tiên quyết (Precondition)         Quản trị viên đã đăng nhập hệ thống.

  Điều kiện thành công (Post-condition)       Trạng thái tài khoản được cập nhật thành "Đang hoạt động" hoặc "Bị khóa".

  Điều kiện thất bại                          Trạng thái tài khoản không thay đổi.

  Luồng sự kiện chính (Basic Flow)            1\. Tại danh sách, Quản trị viên nhấn biểu tượng "Khóa" trên dòng tài khoản có trạng thái "Đang hoạt động".\
                                              2. Hệ thống hiển thị hộp thoại yêu cầu xác nhận.\
                                              3. Quản trị viên xác nhận.\
                                              4. Hệ thống cập nhật trạng thái tài khoản thành "Bị khóa".\
                                              5. Hệ thống lưu lịch sử thay đổi và thông báo cập nhật thành công.

  Luồng sự kiện thay thế (Alternative Flow)   **A1: Mở khóa tài khoản**\
                                              A1.1. Tại bước 1, Quản trị viên nhấn biểu tượng "Mở khóa" trên dòng tài khoản có trạng thái "Bị khóa".\
                                              A1.2. Hệ thống hiển thị hộp thoại yêu cầu xác nhận.\
                                              A1.3. Quản trị viên xác nhận.\
                                              A1.4. Hệ thống cập nhật trạng thái tài khoản thành "Đang hoạt động", lưu lịch sử thay đổi và thông báo thành công.\
                                              A1.5. Use case kết thúc.

  Luồng sự kiện ngoại lệ (Exception Flow)     **E1: Không thể khóa tài khoản đang đăng nhập**\
                                              E1.1. Tại bước 1, Quản trị viên chọn khóa tài khoản đang sử dụng.\
                                              E1.2. Hệ thống từ chối thao tác và hiển thị thông báo "Không thể khóa tài khoản đang sử dụng".\
                                              E1.3. Use case kết thúc.
  -----------------------------------------------------------------------------------------------------------------------------------------------------------------

### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.7: THAY ĐỔI TRẠNG THÁI CHO TÀI KHOẢN NGƯỜI DÙNG

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Sơ đồ chuyển trạng thái (State Transition) của tài khoản, Bảng quyết định (Decision Table), Phân vùng tương đương (EP) yếu/mạnh, Kiểm thử dựa trên kinh nghiệm (không tự khóa tài khoản đang dùng, phiên của tài khoản bị khóa, phân quyền)*

*Dữ liệu dùng chung: xem bảng dữ liệu chuẩn bị ở đầu UC 1.1. Người thực hiện mặc định là `CB001` (Quản trị viên, đang đăng nhập).*

**a) Bảng quyết định**

Điều kiện:

- **C1:** Tài khoản được chọn đang ở trạng thái "Đang hoạt động" (F: đang "Bị khóa").
- **C2:** Tài khoản được chọn là tài khoản đang sử dụng (tài khoản Quản trị viên đang đăng nhập).
- **C3:** Quản trị viên xác nhận trên hộp thoại.

Hành động:

- **A1:** Từ chối thao tác, thông báo "Không thể khóa tài khoản đang sử dụng" (E1).
- **A2:** Cập nhật trạng thái thành "Bị khóa", lưu lịch sử thay đổi, thông báo cập nhật thành công (luồng chính).
- **A3:** Cập nhật trạng thái thành "Đang hoạt động", lưu lịch sử thay đổi, thông báo thành công (A1).
- **A4:** Đóng hộp thoại, trạng thái không thay đổi *(giả định)*.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1: Tài khoản đang "Đang hoạt động" | T | T | – | F | F |
| C2: Là tài khoản đang sử dụng | T | F | F | T | F |
| C3: Quản trị viên xác nhận | – | T | F | – | T |
| A1: Từ chối, "Không thể khóa tài khoản đang sử dụng" | X | | | | |
| A2: Khóa thành công | | X | | | |
| A3: Mở khóa thành công | | | | | X |
| A4: Không thay đổi trạng thái | | | X | | |
| Kết quả | | | | Không khả thi | |
| Ca kiểm thử tương ứng | TC_UC1.7_03, TC_UC1.7_11 | TC_UC1.7_01, TC_UC1.7_04 | TC_UC1.7_05, TC_UC1.7_06 | ? | TC_UC1.7_02 |

*Kiểm tra đầy đủ* (mỗi `–` tính ×2): R1 = 2¹ = 2, R2 = 1, R3 = 2¹ = 2, R4 = 2¹ = 2, R5 = 1. Tổng = 2 + 1 + 2 + 2 + 1 = 8 = 2³. *Nhất quán:* R1 và R4 khác nhau ở C1; R2, R3, R5 cùng C2 = F và phân biệt nhau bởi (C1, C3) = (T, T), (–, F), (F, T), không trùng tổ hợp nào. R3 được gộp từ hai cột (T, F, F) và (F, F, F) vì cùng hành động A4.

R4 **không khả thi**: tài khoản đang "Bị khóa" không thể đăng nhập (E2 của UC 1.1) nên không thể là tài khoản đang sử dụng.

*Giả định:* đặc tả không có luồng "không xác nhận" ở bước 3; A4 giả định trạng thái giữ nguyên. Kiểm tra E1 diễn ra ngay tại bước 1, trước khi hiển thị hộp thoại, nên C3 không ảnh hưởng R1.

**b) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Tài khoản mục tiêu | V1: Tài khoản khác, "Đang hoạt động", vai trò thường (`CB004`); V2: Tài khoản Quản trị viên khác, "Đang hoạt động" (`CB007`); V3: Tài khoản "Bị khóa" (`CB005`) | N1: Tài khoản đang sử dụng (`CB001`) |
| Vai trò người thực hiện | V4: Quản trị viên | N2: Vai trò khác (`CB002` Phòng TCCB) |

| Biến | Các lớp | Số lớp |
| :--- | :--- | :---: |
| Tài khoản mục tiêu | V1, V2, V3, N1 | 4 |
| Vai trò người thực hiện | V4, N2 | 2 |

→ **Yếu** = max(4, 2) = **4 ca**; **Mạnh** = 4 × 2 = **8 ca**.

*Lớp tương đương yếu:*

| TT | Tài khoản mục tiêu | Người thực hiện | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V4 | Khóa thành công | TC_UC1.7_01 |
| 2 | V2 | N2 | Không có quyền thực hiện | TC_UC1.7_10 |
| 3 | V3 | V4 | Mở khóa thành công | TC_UC1.7_02 |
| 4 | N1 | N2 | Không có quyền thực hiện | TC_UC1.7_10 |

*Lớp tương đương mạnh* (8 ca, liệt kê đủ):

| TT | Tài khoản mục tiêu | Người thực hiện | Kết quả mong đợi |
| :---: | :---: | :---: | :--- |
| 1 | V1 | V4 | Khóa thành công |
| 2 | V1 | N2 | Không có quyền |
| 3 | V2 | V4 | Khóa thành công |
| 4 | V2 | N2 | Không có quyền |
| 5 | V3 | V4 | Mở khóa thành công |
| 6 | V3 | N2 | Không có quyền |
| 7 | N1 | V4 | E1 — "Không thể khóa tài khoản đang sử dụng" |
| 8 | N1 | N2 | Không có quyền |

Ở bảng yếu, lớp N1 bị che bởi N2 (người thực hiện không có quyền), nên được kiểm riêng với Quản trị viên ở TC_UC1.7_03.

**c) Sơ đồ chuyển trạng thái của tài khoản người dùng (dùng chung cho UC 1.1, 1.5, 1.6, 1.7)**

Trạng thái: **S0** Chưa có tài khoản · **S1** Đang hoạt động · **S2** Bị khóa.
Sự kiện: **e1** Thêm mới tài khoản (UC 1.5) · **e2** Khóa và xác nhận (UC 1.7 luồng chính) · **e3** Khóa tài khoản đang sử dụng (UC 1.7 E1) · **e4** Mở khóa và xác nhận (UC 1.7 A1) · **e5** Sửa thông tin (UC 1.6) · **e6** Đăng nhập với mật khẩu đúng (UC 1.1).

| Chuyển | Từ | Sự kiện | Đến | Nguồn trong đặc tả |
| :---: | :---: | :--- | :---: | :--- |
| T1 | S0 | e1 Thêm mới tài khoản | S1 | UC 1.5 hậu điều kiện *(giả định: tài khoản mới ở trạng thái "Đang hoạt động")* |
| T2 | S1 | e2 Khóa | S2 | UC 1.7 bước 1 → 5 |
| T3 | S1 | e5 Sửa thông tin | S1 | UC 1.6 |
| T4 | S1 | e6 Đăng nhập đúng mật khẩu | S1 | UC 1.1 bước 7 → 9 |
| T5 | S2 | e4 Mở khóa | S1 | UC 1.7 A1 |
| T6 | S2 | e5 Sửa thông tin | S2 | UC 1.6 tiền điều kiện (cho phép tài khoản Bị khóa) |

*Bảng trạng thái* (3 trạng thái × 6 sự kiện = 18 ô; `–` là chuyển không hợp lệ):

| Trạng thái / Sự kiện | e1 | e2 | e3 | e4 | e5 | e6 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| S0 Chưa có tài khoản | S1 | – | – | – | – | – |
| S1 Đang hoạt động | – | S2 | – | – | S1 | S1 |
| S2 Bị khóa | – | – | – | S1 | S2 | – |

6 ô hợp lệ (T1 → T6) và 12 ô `–`. Cột e3 toàn `–`: ở S1 hệ thống từ chối theo E1, ở S0 và S2 sự kiện không thể xảy ra.

Ngoài phạm vi UC 1.1 – 1.7, tài khoản còn chuyển S1 → S2 khi nhân sự bị đánh dấu thôi việc (UC 1.33 bước 5, UC 1.34) — đã được kiểm ở TC_UC1.33_01 và TC_UC1.34_09, nên không đưa vào bảng trên.

*Ca kiểm thử theo mức bao phủ:*

- **Mọi trạng thái**: TC_UC1.5_01 (S0 → S1) và TC_UC1.7_01 (S1 → S2) → 2 ca đi qua đủ 3/3 trạng thái.
- **Mọi chuyển hợp lệ**:

| Chuyển | Ca kiểm thử |
| :---: | :--- |
| T1 | TC_UC1.5_01 |
| T2 | TC_UC1.7_01 |
| T3 | TC_UC1.6_01 |
| T4 | TC_UC1.1_01 |
| T5 | TC_UC1.7_02 |
| T6 | TC_UC1.6_02 |

→ phủ 6/6 chuyển. Chuỗi T2 → (S2 × e6) → T5 → T4 được kiểm liên tục trong TC_UC1.7_08.

- **Chuyển không hợp lệ** (12 ô):

| Trạng thái | e1 Thêm mới | e2 Khóa | e3 Khóa TK đang dùng | e4 Mở khóa | e5 Sửa | e6 Đăng nhập |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| S0 Chưa có tài khoản | *(hợp lệ – T1)* | Không kích hoạt được | Không thể xảy ra | Không kích hoạt được | TC_UC1.6_13 | TC_UC1.1_07 |
| S1 Đang hoạt động | TC_UC1.5_10 | *(hợp lệ – T2)* | TC_UC1.7_03, TC_UC1.7_11 | TC_UC1.7_07 | *(hợp lệ – T3)* | *(hợp lệ – T4)* |
| S2 Bị khóa | TC_UC1.5_10 | TC_UC1.7_07 | Không thể xảy ra | *(hợp lệ – T5)* | *(hợp lệ – T6)* | TC_UC1.1_10 |

Kiểm thử được 8/12 ô `–`. 4 ô còn lại: S0 × e2, S0 × e4 (không có dòng tài khoản trên danh sách để nhấn "Khóa"/"Mở khóa"); S0 × e3, S2 × e3 (tài khoản chưa tồn tại hoặc đang bị khóa thì không thể đang được sử dụng). Kết quả mong đợi chung: hệ thống từ chối thao tác, tài khoản giữ nguyên trạng thái.

**d) Các kỹ thuật không áp dụng**

- *Giá trị biên:* không có dữ liệu nhập dạng số hay chuỗi; trạng thái là tập hai giá trị không có thứ tự.

**e) Giả định**

- "Tài khoản đang sử dụng" ở E1 được hiểu là tài khoản của chính Quản trị viên đang đăng nhập. Tài khoản của người khác đang có phiên đăng nhập vẫn khóa được (TC_UC1.7_09).
- Khi một tài khoản bị khóa trong lúc người đó đang đăng nhập, phiên của người đó bị chấm dứt ở yêu cầu kế tiếp (đặc tả chưa quy định).
- Biểu tượng "Khóa" chỉ hiển thị trên dòng "Đang hoạt động", biểu tượng "Mở khóa" chỉ hiển thị trên dòng "Bị khóa" (theo bước 1 và A1.1); yêu cầu khóa/mở khóa sai trạng thái gửi trực tiếp lên máy chủ bị từ chối.
- Không xác nhận ở hộp thoại thì trạng thái giữ nguyên.
- Người dùng không phải Quản trị viên không thấy biểu tượng "Khóa"/"Mở khóa" và bị từ chối khi gọi trực tiếp chức năng.

**f) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.7_01** | Khóa tài khoản đang hoạt động | Chuyển trạng thái (T2), Bảng quyết định (R2), EP (V1, V4) | Đăng nhập bằng `CB001`. `CB004` đang hoạt động. | 1. Tại danh sách, nhấn biểu tượng "Khóa" trên dòng `CB004`.<br>2. Xác nhận trên hộp thoại.<br>3. Dùng tài khoản `CB004` đăng nhập trên trình duyệt khác. | Tài khoản mục tiêu: `CB004`<br>Đăng nhập thử: `CB004` / `Canbo@2026` | Bước 1: hiển thị hộp thoại yêu cầu xác nhận. Bước 2: trạng thái `CB004` thành "Bị khóa", lịch sử thay đổi được ghi nhận, thông báo cập nhật thành công. Bước 3: thông báo "Tài khoản của bạn đã bị khóa. Vui lòng liên hệ Quản trị viên" (E2 của UC 1.1). | Positive |
| **TC_UC1.7_02** | Mở khóa tài khoản đang bị khóa | Ca sử dụng – luồng A1, Chuyển trạng thái (T5), Bảng quyết định (R5), EP (V3) | Đăng nhập bằng `CB001`. `CB005` đang "Bị khóa". | 1. Nhấn biểu tượng "Mở khóa" trên dòng `CB005`.<br>2. Xác nhận trên hộp thoại.<br>3. Dùng `CB005` đăng nhập trên trình duyệt khác. | Tài khoản mục tiêu: `CB005`<br>Đăng nhập thử: `CB005` / `Khoa@2026` | Bước 1: hiển thị hộp thoại yêu cầu xác nhận. Bước 2: trạng thái `CB005` thành "Đang hoạt động", lịch sử thay đổi được ghi nhận, thông báo thành công. Bước 3: đăng nhập thành công vào trang chủ vai trò Cán bộ nhân sự. | Positive |
| **TC_UC1.7_03** | Khóa tài khoản đang sử dụng | Ca sử dụng – luồng E1, Bảng quyết định (R1), EP (N1), Chuyển trạng thái (ô S1 × e3) | Đăng nhập bằng `CB001`. | 1. Tại danh sách, nhấn biểu tượng "Khóa" trên dòng `CB001` (chính tài khoản đang đăng nhập). | Tài khoản mục tiêu: `CB001` | Hệ thống từ chối thao tác, thông báo "Không thể khóa tài khoản đang sử dụng" (E1). Không hiển thị hộp thoại xác nhận; `CB001` vẫn "Đang hoạt động", phiên làm việc không bị ảnh hưởng. | Negative / Security |
| **TC_UC1.7_04** | Khóa tài khoản của một Quản trị viên khác | EP (V2), Bảng quyết định (R2) | Đăng nhập bằng `CB001`. `CB007` (Quản trị viên) đang hoạt động, không đăng nhập. | 1. Nhấn "Khóa" trên dòng `CB007`.<br>2. Xác nhận. | Tài khoản mục tiêu: `CB007` | *(Giả định: E1 chỉ chặn tài khoản đang sử dụng.)* Khóa thành công, `CB007` thành "Bị khóa", thông báo cập nhật thành công. | Positive |
| **TC_UC1.7_05** | Không xác nhận ở hộp thoại khóa | Bảng quyết định (R3) | Đăng nhập bằng `CB001`. `CB004` đang hoạt động. | 1. Nhấn "Khóa" trên dòng `CB004`.<br>2. Tại hộp thoại, chọn "Hủy" hoặc đóng hộp thoại. | Tài khoản mục tiêu: `CB004` | *(Giả định.)* Hộp thoại đóng, `CB004` vẫn "Đang hoạt động", không ghi lịch sử thay đổi. | Negative |
| **TC_UC1.7_06** | Không xác nhận ở hộp thoại mở khóa | Bảng quyết định (R3) | Đăng nhập bằng `CB001`. `CB006` đang "Bị khóa". | 1. Nhấn "Mở khóa" trên dòng `CB006`.<br>2. Tại hộp thoại, chọn "Hủy" hoặc đóng hộp thoại. | Tài khoản mục tiêu: `CB006` | *(Giả định.)* Hộp thoại đóng, `CB006` vẫn "Bị khóa". | Negative |
| **TC_UC1.7_07** | Khóa tài khoản đã bị khóa hoặc mở khóa tài khoản đang hoạt động | Chuyển trạng thái (ô S2 × e2, S1 × e4), Đoán lỗi | Đăng nhập bằng `CB001`. `CB005` "Bị khóa", `CB004` "Đang hoạt động". Mở công cụ nhà phát triển. | 1. Quan sát biểu tượng trên dòng `CB004` và `CB005`.<br>2. Gửi trực tiếp yêu cầu "Khóa" cho `CB005`.<br>3. Gửi trực tiếp yêu cầu "Mở khóa" cho `CB004`. | Lần 1: Khóa `CB005`<br>Lần 2: Mở khóa `CB004` | Bước 1: dòng `CB004` chỉ có "Khóa", dòng `CB005` chỉ có "Mở khóa". Bước 2, 3: *(giả định)* hệ thống từ chối, trạng thái hai tài khoản không đổi, không ghi lịch sử. | Negative |
| **TC_UC1.7_08** | Chuỗi khóa – đăng nhập – mở khóa – đăng nhập | Chuyển trạng thái (T2, S2 × e6, T5, T4) | Đăng nhập bằng `CB001`. `CB004` đang hoạt động. | 1. Khóa `CB004` và xác nhận.<br>2. Đăng nhập bằng `CB004` trên trình duyệt khác.<br>3. Mở khóa `CB004` và xác nhận.<br>4. Đăng nhập lại bằng `CB004`. | `CB004` / `Canbo@2026` | Bước 1: `CB004` "Bị khóa". Bước 2: thông báo "Tài khoản của bạn đã bị khóa. Vui lòng liên hệ Quản trị viên". Bước 3: `CB004` "Đang hoạt động". Bước 4: đăng nhập thành công. Lịch sử có 2 bản ghi thay đổi trạng thái. | Positive |
| **TC_UC1.7_09** | Khóa tài khoản đang có phiên đăng nhập ở máy khác | Đoán lỗi (phiên) | Đăng nhập bằng `CB001` ở trình duyệt A. `CB002` đang đăng nhập ở trình duyệt B. | 1. Tại trình duyệt A, khóa `CB002` và xác nhận.<br>2. Tại trình duyệt B, `CB002` mở một trang chức năng bất kỳ. | Tài khoản mục tiêu: `CB002` | Bước 1: khóa thành công (`CB002` không phải tài khoản đang sử dụng của Quản trị viên *(giả định)*). Bước 2: *(giả định, đặc tả chưa quy định)* phiên của `CB002` bị chấm dứt, chuyển về màn hình Đăng nhập; `CB002` không thể tiếp tục thao tác. | Negative / Security |
| **TC_UC1.7_10** | Người dùng không phải Quản trị viên khóa/mở khóa tài khoản | EP (N2), Đoán lỗi (phân quyền) | Đăng nhập bằng `CB002` (Phòng TCCB). | 1. Tìm biểu tượng "Khóa"/"Mở khóa".<br>2. Gửi trực tiếp yêu cầu khóa `CB007`, rồi yêu cầu khóa `CB001`. | Tài khoản thực hiện: `CB002`<br>Mục tiêu: `CB007`, `CB001` | *(Giả định.)* Không hiển thị chức năng; các yêu cầu gửi trực tiếp bị từ chối với thông báo không có quyền. `CB007`, `CB001` vẫn "Đang hoạt động". | Negative / Security |
| **TC_UC1.7_11** | Tự khóa tài khoản đang sử dụng bằng cách gửi trực tiếp yêu cầu | Đoán lỗi, Bảng quyết định (R1), Chuyển trạng thái (ô S1 × e3) | Đăng nhập bằng `CB001`. Mở công cụ nhà phát triển. | 1. Nhấn "Khóa" trên dòng `CB004`, ghi lại yêu cầu gửi đi nhưng không xác nhận.<br>2. Sửa mã tài khoản trong yêu cầu thành `CB001` và gửi lại có kèm xác nhận. | Mã tài khoản gửi lên: `CB001` | Máy chủ vẫn từ chối, thông báo "Không thể khóa tài khoản đang sử dụng" (E1). `CB001` vẫn "Đang hoạt động", phiên không bị gián đoạn. | Negative / Security |

**1.8. Use Case: Tạo mới đơn vị tổ chức nhân sự**

+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Tạo mới đơn vị tổ chức nhân sự                                                                                                                                                                |
+===========================================+===============================================================================================================================================================================================+
| Tác nhân chính                            | Quản trị viên, Phòng TCCB                                                                                                                                                                     |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Cho phép Quản trị viên hoặc Phòng TCCB tạo mới một đơn vị tổ chức trong cơ cấu tổ chức nhân sự.                                                                                               |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                                                      |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Người dùng chọn chức năng "Thêm mới đơn vị" trongmenu "Cơ cấu tổ chức".                                                                                                                       |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đã đăng nhập hệ thống với vai trò Quản trị viên hoặc Phòng TCCB. Hệ thống đã tồn tại đơn vị gốc "Trường Đại học Thủy Lợi".                                                         |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Đơn vị mới được lưu thành công, gắn đúng vào cây cơ cấu tổ chức và hiển thị trên sơ đồ.                                                                                                       |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Đơn vị không được tạo do vi phạm ràng buộc dữ liệu hoặc nghiệp vụ.                                                                                                                            |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Hệ thống hiển thị sơ đồ cây cơ cấu tổ chức hiện tại.\                                                                                                                                     |
|                                           | 2. Người dùng chọn một đơn vị làm đơn vị cha.\                                                                                                                                                |
|                                           | 3. Người dùng nhấn chức năng "Thêm mới đơn vị" dưới cấp của đơn vị đã chọn.\                                                                                                                  |
|                                           | 4. Hệ thống hiển thị biểu mẫu nhập thông tin đơn vị mới.\                                                                                                                                     |
|                                           | 5. Người dùng nhập thông tin cơ bản: Tên đơn vị, Mã đơn vị, Loại đơn vị (Hội đồng, Ban, Khoa, Phòng, Bộ môn, Phòng thí nghiệm, Trung tâm), Đơn vị cha (mặc định là đơn vị đã chọn ở bước 2).\ |
|                                           | 6. Người dùng nhập thông tin liên hệ: Ngày thành lập, Địa chỉ, Địa chỉ văn phòng, Email, Số điện thoại, Website (tùy chọn).\                                                                  |
|                                           | 7. Người dùng chọn thuộc tính "Đơn vị nút" nếu đơn vị không được phép có đơn vị con.\                                                                                                         |
|                                           | 8. Người dùng nhấn "Lưu".\                                                                                                                                                                    |
|                                           | 9. Hệ thống kiểm tra tính hợp lệ dữ liệu (các trường bắt buộc đã điền đầy đủ).\                                                                                                               |
|                                           | 10. Hệ thống hiển thị yêu cầu xác nhận lưu.\                                                                                                                                                  |
|                                           | 11. Người dùng xác nhận.\                                                                                                                                                                     |
|                                           | 12. Hệ thống lưu đơn vị mới với trạng thái mặc định "Đang hoạt động".\                                                                                                                        |
|                                           | 13. Hệ thống lưu lịch sử thay đổi và thông báo thêm thành công.                                                                                                                               |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có.                                                                                                                                                                                     |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Trùng mã đơn vị**\                                                                                                                                                                      |
|                                           | E1.1. Tại bước 9, hệ thống phát hiện mã đơn vị đã tồn tại.\                                                                                                                                   |
|                                           | E1.2. Hệ thống hiển thị thông báo "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."\                                                                                                             |
|                                           | E1.3. Luồng quay lại bước 5.                                                                                                                                                                  |
|                                           |                                                                                                                                                                                               |
|                                           | **E2: Thiếu thông tin bắt buộc**\                                                                                                                                                             |
|                                           | E2.1. Tại bước 9, hệ thống phát hiện thiếu các trường bắt buộc (Tên đơn vị, Mã đơn vị, Loại đơn vị).\                                                                                         |
|                                           | E2.2. Hệ thống hiển thị cảnh báo và yêu cầu bổ sung.\                                                                                                                                         |
|                                           | E2.3. Luồng quay lại bước 5.                                                                                                                                                                  |
|                                           |                                                                                                                                                                                               |
|                                           | **E3: Đơn vị cha không hợp lệ**\                                                                                                                                                              |
|                                           | E3.1. Tại bước 3, hệ thống phát hiện đơn vị cha đang ở trạng thái "Giải thể" hoặc "Sáp nhập".\                                                                                                |
|                                           | E3.2. Hệ thống hiển thị thông báo "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập."\                                                                                        |
|                                           | E3.3. Use case kết thúc.                                                                                                                                                                      |
|                                           |                                                                                                                                                                                               |
|                                           | **E4: Hủy thao tác**\                                                                                                                                                                         |
|                                           | E4.1. Trước bước 8, người dùng chọn "Hủy".\                                                                                                                                                   |
|                                           | E4.2. Hệ thống quay lại sơ đồ cơ cấu tổ chức.\                                                                                                                                                |
|                                           | E4.3. Use case kết thúc.                                                                                                                                                                      |
|                                           |                                                                                                                                                                                               |
|                                           | **E5: Đơn vị cha là đơn vị nút**\                                                                                                                                                             |
|                                           | E5.1. Tại bước 3, hệ thống phát hiện đơn vị cha đã được đánh dấu là đơn vị nút.\                                                                                                              |
|                                           | E5.2. Hệ thống vô hiệu hóa chức năng "Thêm mới đơn vị" và hiển thị thông báo "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con."\                                         |
|                                           | E5.3. Use case kết thúc.                                                                                                                                                                      |
+-------------------------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.8: TẠO MỚI ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Phụ trách: Nguyễn Hải Ninh (2351170609)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP) yếu/mạnh, Kiểm thử dựa trên kinh nghiệm (đoán lỗi)*

*Dữ liệu chuẩn bị dùng chung cho UC 1.8 – 1.12, 1.38, 1.39: đơn vị "Trung tâm Tin học" đã ở trạng thái "Giải thể" và "Phòng Quản trị" đã ở trạng thái "Sáp nhập" trước khi chạy kiểm thử; các đơn vị còn lại đang hoạt động. Mỗi ca kiểm thử chạy trên bộ dữ liệu chuẩn bị ban đầu (khôi phục CSDL kiểm thử trước mỗi ca), trừ các ca ghi rõ dùng kết quả của ca khác, để các ca giải thể/sáp nhập không ảnh hưởng lẫn nhau.*

*Quy ước cột "Kỹ thuật": EP – phân vùng tương đương; BVA – phân tích giá trị biên; "Đoán lỗi" – kiểm thử dựa trên kinh nghiệm; "Ca sử dụng" – kiểm thử theo các luồng của use case, dùng để phủ các luồng ngoại lệ trong đặc tả.*

**a) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Tên đơn vị (bắt buộc) | V1: Có nhập giá trị | N1: Để trống; N2: Chỉ gồm khoảng trắng |
| Mã đơn vị (bắt buộc, duy nhất) | V2: Có nhập, chưa tồn tại trong hệ thống | N3: Để trống; N4: Trùng mã đơn vị đã có |
| Loại đơn vị (bắt buộc) | V3: Một trong 7 giá trị: Hội đồng, Ban, Khoa, Phòng, Bộ môn, Phòng thí nghiệm, Trung tâm | N5: Không chọn |
| Đơn vị cha | V4: Trạng thái "Đang hoạt động" và không phải đơn vị nút | N6: Trạng thái "Giải thể"; N7: Trạng thái "Sáp nhập"; N8: Là đơn vị nút |
| Thông tin liên hệ (Ngày thành lập, Địa chỉ, Email, SĐT, Website) | V5: Có nhập; V6: Để trống (không bắt buộc) | — |
| Thuộc tính "Đơn vị nút" | V7: Có chọn; V8: Không chọn | — |
| Vai trò người dùng | V9: Quản trị viên; V10: Phòng TCCB | N9: Vai trò khác (Phòng TCKT, Giảng viên) |

Số ca **yếu** = số lớp lớn nhất của các miền, số ca **mạnh** = tích số lớp của các miền. Xét 4 biến có lớp không hợp lệ:

| Biến | Các lớp | Số lớp |
| :--- | :--- | :---: |
| Tên đơn vị | V1, N1, N2 | 3 |
| Mã đơn vị | V2, N3, N4 | 3 |
| Loại đơn vị | V3, N5 | 2 |
| Đơn vị cha | V4, N6, N7, N8 | 4 |

→ **Yếu** = max(3, 3, 2, 4) = **4 ca**; **Mạnh** = 3 × 3 × 2 × 4 = **72 ca**.

Thông tin liên hệ, thuộc tính "Đơn vị nút" chỉ có lớp hợp lệ nên không làm đổi kết quả; vai trò người dùng là điều kiện tiên quyết. Để bảng gọn, các biến này không đưa vào tổ hợp (nếu đưa vào, số ca yếu vẫn là 4) và được phủ riêng bởi TC_UC1.8_01 → 04 và TC_UC1.8_16.

*Lớp tương đương yếu* (ghép theo đường chéo, lớp nào hết thì quay vòng):

| TT | Tên | Mã | Loại | Đơn vị cha | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V2 | V3 | V4 | Tạo đơn vị thành công | TC_UC1.8_01 |
| 2 | N1 | N3 | N5 | N6 | E3 — không thể tạo dưới đơn vị đã giải thể (dừng ở bước 3) | TC_UC1.8_12 |
| 3 | N2 | N4 | V3 | N7 | E3 — không thể tạo dưới đơn vị đã sáp nhập | TC_UC1.8_13 |
| 4 | V1 | V2 | N5 | N8 | E5 — đơn vị cha là đơn vị nút | TC_UC1.8_11 |

*Lớp tương đương mạnh* (72 ca; Tên đổi chậm nhất, Đơn vị cha đổi nhanh nhất):

| TT | Tên | Mã | Loại | Đơn vị cha | Kết quả mong đợi |
| :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | V1 | V2 | V3 | V4 | Tạo thành công |
| 2 | V1 | V2 | V3 | N6 | E3 |
| 3 | V1 | V2 | V3 | N7 | E3 |
| 4 | V1 | V2 | V3 | N8 | E5 |
| 5 | V1 | V2 | N5 | V4 | E2 — thiếu Loại đơn vị |
| 6 | V1 | V2 | N5 | N6 | E3 |
| 7 | V1 | V2 | N5 | N7 | E3 |
| 8 | V1 | V2 | N5 | N8 | E5 |
| … | … | … | … | … | … |
| 72 | N2 | N4 | N5 | N8 | E5 |

Chỉ ca 1 tạo thành công. 54 ca có Đơn vị cha thuộc N6, N7, N8 dừng ngay ở bước 3 (E3 hoặc E5). 17 ca còn lại (Đơn vị cha = V4) báo E2 nếu thiếu trường bắt buộc, hoặc E1 nếu chỉ trùng mã.

*Nhận xét:* ở bảng yếu, các lớp N1 → N5 bị **che** vì kiểm tra đơn vị cha (bước 3) chặn trước khi nhập biểu mẫu. Vì vậy bảng ca kiểm thử chi tiết bên dưới bổ sung mỗi lớp không hợp lệ một ca riêng (TC_UC1.8_05 → 10).

**b) Các kỹ thuật không áp dụng**

- *Giá trị biên:* đặc tả không quy định độ dài Tên/Mã hay miền giá trị số; Loại đơn vị là tập không có thứ tự nên chỉ phân vùng, không có biên.
- *Bảng quyết định:* các điều kiện được kiểm tra tuần tự theo bước, mỗi vi phạm cho một thông báo riêng — đã thể hiện đủ ở bảng mạnh.
- *Chuyển trạng thái:* sự kiện "Tạo mới" và "Thêm đơn vị con" nằm trong sơ đồ trạng thái đơn vị ở UC 1.10, mục (c).

**c) Giả định**

- Nếu vừa thiếu trường bắt buộc vừa trùng mã, hệ thống báo thiếu trường (E2) trước.
- Mã đơn vị được chuẩn hóa (bỏ khoảng trắng đầu/cuối, không phân biệt hoa/thường) khi kiểm tra trùng (TC_UC1.8_10).
- Tên đơn vị chỉ gồm khoảng trắng được coi là rỗng (TC_UC1.8_06).

**d) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.8_01** | Tạo mới đơn vị với đầy đủ thông tin hợp lệ | EP (V1, V2, V3, V4, V5, V8, V9) | Đăng nhập vai trò Quản trị viên. Tồn tại đơn vị gốc "Trường Đại học Thủy Lợi" (Đang hoạt động). Mã "CNTT" chưa tồn tại. | 1. Vào menu "Cơ cấu tổ chức".<br>2. Chọn đơn vị cha "Trường Đại học Thủy Lợi".<br>3. Nhấn "Thêm mới đơn vị".<br>4. Nhập đầy đủ thông tin cơ bản và liên hệ.<br>5. Nhấn "Lưu" và xác nhận. | Tên: `Khoa Công nghệ thông tin`<br>Mã: `CNTT`<br>Loại: `Khoa`<br>Ngày thành lập: `01/09/2000`<br>Email: `cntt@tlu.edu.vn`<br>SĐT: `0243852201`<br>Website: `cse.tlu.edu.vn` | Thông báo thêm thành công. Đơn vị "Khoa Công nghệ thông tin" có trạng thái "Đang hoạt động", hiển thị trên sơ đồ cây ngay dưới "Trường Đại học Thủy Lợi". Lịch sử thay đổi ghi nhận việc thành lập. | Positive |
| **TC_UC1.8_02** | Tạo mới đơn vị chỉ nhập các trường bắt buộc | EP (V1, V2, V3, V4, V6, V10) | Đăng nhập vai trò Phòng TCCB. Đơn vị "Khoa CNTT" đang hoạt động, không phải đơn vị nút. | 1. Chọn đơn vị cha "Khoa CNTT".<br>2. Nhấn "Thêm mới đơn vị".<br>3. Chỉ nhập Tên, Mã, Loại; để trống toàn bộ thông tin liên hệ.<br>4. Nhấn "Lưu" và xác nhận. | Tên: `Bộ môn Công nghệ phần mềm`<br>Mã: `CNPM`<br>Loại: `Bộ môn`<br>Thông tin liên hệ: *(trống)* | Lưu thành công. "Bộ môn Công nghệ phần mềm" hiển thị trên cây dưới "Khoa CNTT", trạng thái "Đang hoạt động". | Positive |
| **TC_UC1.8_03** | Tạo mới đơn vị có đánh dấu "Đơn vị nút" | EP (V7) | Đăng nhập vai trò Phòng TCCB. "Bộ môn CNPM" đang hoạt động. | 1. Chọn đơn vị cha "Bộ môn CNPM".<br>2. Nhấn "Thêm mới đơn vị", nhập thông tin bắt buộc.<br>3. Tích chọn "Đơn vị nút".<br>4. Nhấn "Lưu" và xác nhận. | Tên: `Phòng thí nghiệm Phần mềm`<br>Mã: `PTN-PM`<br>Loại: `Phòng thí nghiệm`<br>Đơn vị nút: `Có` | Lưu thành công. Đơn vị mới được đánh dấu là đơn vị nút (được dùng làm điều kiện tiên quyết cho TC_UC1.8_11). | Positive |
| **TC_UC1.8_04** | Kiểm tra lần lượt các giá trị của Loại đơn vị | EP (V3) | Đăng nhập vai trò Phòng TCCB. Đơn vị cha "Trường Đại học Thủy Lợi" đang hoạt động. | 1. Mở biểu mẫu "Thêm mới đơn vị".<br>2. Mở danh sách chọn "Loại đơn vị".<br>3. Lần lượt tạo đơn vị với từng loại. | Loại: `Hội đồng`, `Ban`, `Khoa`, `Phòng`, `Bộ môn`, `Phòng thí nghiệm`, `Trung tâm` (mỗi lần một mã khác nhau) | Danh sách chọn có đúng 7 giá trị trên. Tạo thành công với mỗi loại. | Positive |
| **TC_UC1.8_05** | Bỏ trống Tên đơn vị | EP (N1) | Đăng nhập vai trò Phòng TCCB, đang ở biểu mẫu thêm mới dưới "Trường Đại học Thủy Lợi". | 1. Để trống Tên đơn vị, nhập Mã và Loại hợp lệ.<br>2. Nhấn "Lưu". | Tên: *(trống)*<br>Mã: `KT`<br>Loại: `Khoa` | Hệ thống cảnh báo thiếu thông tin bắt buộc, đánh dấu trường Tên đơn vị và yêu cầu bổ sung (E2). Không tạo đơn vị. | Negative |
| **TC_UC1.8_06** | Tên đơn vị chỉ gồm khoảng trắng | Đoán lỗi (N2) | Như TC_UC1.8_05. | 1. Nhập Tên đơn vị chỉ gồm dấu cách, Mã và Loại hợp lệ.<br>2. Nhấn "Lưu". | Tên: `"     "`<br>Mã: `KT`<br>Loại: `Khoa` | Hệ thống coi Tên đơn vị là rỗng, hiển thị cảnh báo thiếu thông tin bắt buộc (E2). Không tạo đơn vị. | Negative |
| **TC_UC1.8_07** | Bỏ trống Mã đơn vị | EP (N3) | Như TC_UC1.8_05. | 1. Nhập Tên và Loại hợp lệ, để trống Mã đơn vị.<br>2. Nhấn "Lưu". | Tên: `Khoa Kinh tế`<br>Mã: *(trống)*<br>Loại: `Khoa` | Hệ thống cảnh báo thiếu Mã đơn vị (E2). Không tạo đơn vị. | Negative |
| **TC_UC1.8_08** | Không chọn Loại đơn vị | EP (N5) | Như TC_UC1.8_05. | 1. Nhập Tên và Mã hợp lệ, không chọn Loại đơn vị.<br>2. Nhấn "Lưu". | Tên: `Khoa Kinh tế`<br>Mã: `KT`<br>Loại: *(chưa chọn)* | Hệ thống cảnh báo thiếu Loại đơn vị (E2). Không tạo đơn vị. | Negative |
| **TC_UC1.8_09** | Nhập Mã đơn vị đã tồn tại | EP (N4) | Đã tồn tại đơn vị có mã "CNTT". | 1. Mở biểu mẫu thêm mới.<br>2. Nhập Mã trùng với đơn vị đã có, các trường khác hợp lệ.<br>3. Nhấn "Lưu". | Tên: `Khoa CNTT 2`<br>Mã: `CNTT`<br>Loại: `Khoa` | Thông báo "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." (E1). Quay lại bước nhập thông tin (bước 5). Không tạo đơn vị. | Negative |
| **TC_UC1.8_10** | Mã trùng nhưng khác chữ hoa/thường hoặc có khoảng trắng đầu/cuối | Đoán lỗi (N4) | Đã tồn tại đơn vị có mã "CNTT". | 1. Lần lượt nhập các biến thể của mã "CNTT".<br>2. Nhấn "Lưu". | Lần 1: `cntt`<br>Lần 2: `" CNTT "` | *(Giả định: mã đơn vị được chuẩn hóa — bỏ khoảng trắng đầu/cuối, không phân biệt hoa/thường.)* Hệ thống báo "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." Không tạo đơn vị trùng mã. | Negative |
| **TC_UC1.8_11** | Thêm đơn vị con dưới đơn vị đã đánh dấu "Đơn vị nút" | EP (N8) | Đơn vị "Phòng thí nghiệm Phần mềm" là đơn vị nút (kết quả TC_UC1.8_03). | 1. Trên sơ đồ cây, chọn "Phòng thí nghiệm Phần mềm".<br>2. Quan sát chức năng "Thêm mới đơn vị". | Đơn vị cha: `Phòng thí nghiệm Phần mềm` | Chức năng "Thêm mới đơn vị" bị vô hiệu hóa, hiển thị "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." (E5). | Negative |
| **TC_UC1.8_12** | Chọn đơn vị cha đang ở trạng thái "Giải thể" | EP (N6) | Tồn tại đơn vị "Trung tâm Tin học" ở trạng thái "Giải thể". | 1. Chọn "Trung tâm Tin học" làm đơn vị cha.<br>2. Nhấn "Thêm mới đơn vị". | Đơn vị cha: `Trung tâm Tin học` (Giải thể) | Thông báo "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập." (E3). Use case kết thúc, không hiển thị biểu mẫu. | Negative |
| **TC_UC1.8_13** | Chọn đơn vị cha đang ở trạng thái "Sáp nhập" | EP (N7) | Tồn tại đơn vị "Phòng Quản trị" ở trạng thái "Sáp nhập". | 1. Chọn "Phòng Quản trị" làm đơn vị cha.<br>2. Nhấn "Thêm mới đơn vị". | Đơn vị cha: `Phòng Quản trị` (Sáp nhập) | Thông báo "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập." (E3). Use case kết thúc. | Negative |
| **TC_UC1.8_14** | Hủy thao tác trước khi lưu | Ca sử dụng – luồng E4 | Đang ở biểu mẫu thêm mới, đã nhập một phần dữ liệu. | 1. Nhập Tên, Mã hợp lệ.<br>2. Nhấn "Hủy". | Tên: `Khoa Luật`<br>Mã: `LUAT` | Hệ thống quay lại sơ đồ cơ cấu tổ chức. Không có đơn vị "Khoa Luật" trên cây. Mã `LUAT` vẫn có thể dùng để tạo mới sau đó. | Negative |
| **TC_UC1.8_15** | Không đồng ý ở hộp thoại xác nhận lưu | Ca sử dụng – luồng chính (bước 10–11) | Đã nhập dữ liệu hợp lệ, nhấn "Lưu". | 1. Tại hộp thoại xác nhận, chọn "Không" / đóng hộp thoại. | Dữ liệu như TC_UC1.8_02 với Mã: `CNPM2` | Đơn vị không được lưu, không xuất hiện trên sơ đồ cây. | Negative |
| **TC_UC1.8_16** | Người dùng không có quyền truy cập chức năng | EP (N9) | Đăng nhập vai trò Phòng TCKT. | 1. Vào menu "Cơ cấu tổ chức" (hoặc truy cập trực tiếp URL chức năng thêm mới đơn vị). | Tài khoản: vai trò `Phòng TCKT` | Không hiển thị chức năng "Thêm mới đơn vị"; truy cập URL trực tiếp bị từ chối với thông báo không có quyền. | Negative / Security |
| **TC_UC1.8_17** | Nhập ký tự đặc biệt / mã script vào Tên đơn vị | Đoán lỗi (bảo mật đầu vào) | Đăng nhập vai trò Phòng TCCB. | 1. Nhập payload vào trường Tên đơn vị, các trường khác hợp lệ.<br>2. Lưu, sau đó xem đơn vị trên sơ đồ cây. | Tên: `<script>alert('XSS')</script>`<br>Mã: `XSS01`<br>Loại: `Ban` | Hệ thống lưu tên dưới dạng văn bản thuần (đã mã hóa ký tự đặc biệt); khi hiển thị trên cây, chuỗi hiện nguyên văn, không thực thi script, không lỗi giao diện. | Negative / Security |


**1.9. Use Case: Sửa thông tin đơn vị tổ chức nhân sự**

+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Sửa thông tin đơn vị tổ chức nhân sự                                                                                                                                                                                      |
+===========================================+===========================================================================================================================================================================================================================+
| Tác nhân chính                            | Quản trị viên, Phòng TCCB                                                                                                                                                                                                 |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Cho phép Quản trị viên hoặc Phòng TCCB chỉnh sửa thông tin đơn vị tổ chức nhân sự trong cơ cấu tổ chức.                                                                                                                   |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                                                                                  |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Người dùng chọn chức năng "Sửa thông tin đơn vị" tại màn hình chi tiết đơn vị.                                                                                                                                            |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đã đăng nhập hệ thống với vai trò Quản trị viên hoặc Phòng TCCB. Đơn vị tổ chức cần chỉnh sửa đã tồn tại trong hệ thống.                                                                                       |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Thông tin đơn vị được cập nhật thành công. Sơ đồ cơ cấu tổ chức phản ánh dữ liệu mới.                                                                                                                                     |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Thông tin đơn vị không được cập nhật do vi phạm ràng buộc dữ liệu hoặc nghiệp vụ.                                                                                                                                         |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Hệ thống hiển thị sơ đồ đơn vị hiện tại.\                                                                                                                                                                             |
|                                           | 2. Người dùng chọn chức năng "Sửa thông tin đơn vị" của một đơn vị.\                                                                                                                                                      |
|                                           | 3. Hệ thống hiển thị biểu mẫu chỉnh sửa với thông tin hiện tại: Thông tin cơ bản (Tên đơn vị, Mã đơn vị --- không được sửa, Loại đơn vị); Thông tin liên hệ (Địa chỉ, Địa chỉ văn phòng, Email, Số điện thoại, Website).\ |
|                                           | 4. Người dùng chỉnh sửa các thông tin cần thiết.\                                                                                                                                                                         |
|                                           | 5. Người dùng nhấn "Lưu".\                                                                                                                                                                                                |
|                                           | 6. Hệ thống kiểm tra tính hợp lệ của dữ liệu.\                                                                                                                                                                            |
|                                           | 7. Hệ thống hiển thị yêu cầu xác nhận lưu thay đổi.\                                                                                                                                                                      |
|                                           | 8. Người dùng xác nhận.\                                                                                                                                                                                                  |
|                                           | 9. Hệ thống cập nhật thông tin đơn vị.\                                                                                                                                                                                   |
|                                           | 10. Hệ thống lưu lịch sử thay đổi và thông báo cập nhật thành công.                                                                                                                                                       |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có.                                                                                                                                                                                                                 |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Dữ liệu không hợp lệ**\                                                                                                                                                                                             |
|                                           | E1.1. Tại bước 6, hệ thống phát hiện thiếu dữ liệu bắt buộc hoặc định dạng không hợp lệ.\                                                                                                                                 |
|                                           | E1.2. Hệ thống hiển thị cảnh báo và không cho phép lưu.\                                                                                                                                                                  |
|                                           | E1.3. Luồng quay lại bước 4.                                                                                                                                                                                              |
|                                           |                                                                                                                                                                                                                           |
|                                           | **E2: Không được phép chỉnh sửa**\                                                                                                                                                                                        |
|                                           | E2.1. Tại bước 2, nếu đơn vị đang ở trạng thái "Giải thể" hoặc "Sáp nhập".\                                                                                                                                               |
|                                           | E2.2. Hệ thống hiển thị thông báo từ chối chỉnh sửa.\                                                                                                                                                                     |
|                                           | E2.3. Use case kết thúc.                                                                                                                                                                                                  |
|                                           |                                                                                                                                                                                                                           |
|                                           | **E3: Hủy thao tác**\                                                                                                                                                                                                     |
|                                           | E3.1. Trước bước 5, người dùng chọn "Hủy".\                                                                                                                                                                               |
|                                           | E3.2. Hệ thống quay lại sơ đồ cơ cấu tổ chức.                                                                                                                                                                             |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.9: SỬA THÔNG TIN ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Phụ trách: Nguyễn Hải Ninh (2351170609)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP), Phân tích giá trị biên (BVA), Kiểm thử dựa trên kinh nghiệm*

**a) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Trạng thái đơn vị | V1: "Đang hoạt động" | N1: "Giải thể"; N2: "Sáp nhập" |
| Tên đơn vị (bắt buộc) | V2: Có nhập giá trị | N3: Để trống |
| Mã đơn vị | V3: Không cho phép sửa (chỉ đọc) | — |
| Loại đơn vị | V4: Một trong 7 loại hợp lệ | — |
| Email | V5: Đúng định dạng `ten@tenmien` | N4: Sai định dạng (thiếu `@`, thiếu tên miền) |
| Số điện thoại | V6: Gồm đúng 10 chữ số | N5: Không phải dãy số (chứa chữ cái/ký tự đặc biệt); N6: Ít hơn 10 chữ số; N7: Nhiều hơn 10 chữ số |

Số lớp của các biến có lớp không hợp lệ: Trạng thái đơn vị 3 (V1, N1, N2); Tên đơn vị 2 (V2, N3); Email 2 (V5, N4); Số điện thoại 4 (V6, N5, N6, N7). Mã và Loại đơn vị chỉ có 1 lớp nên không đổi kết quả tính.

→ **Yếu** = max(3, 2, 2, 4) = **4 ca**; **Mạnh** = 3 × 2 × 2 × 4 = **48 ca**.

*Lớp tương đương yếu:*

| TT | Trạng thái | Tên | Email | SĐT | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V2 | V5 | V6 | Cập nhật thành công | TC_UC1.9_01, TC_UC1.9_02 |
| 2 | N1 | N3 | N4 | N5 | E2 — từ chối chỉnh sửa (dừng ở bước 2) | TC_UC1.9_09 |
| 3 | N2 | V2 | V5 | N6 | E2 — từ chối chỉnh sửa | TC_UC1.9_10 |
| 4 | V1 | N3 | N4 | N7 | E1 — cảnh báo Tên, Email, SĐT không hợp lệ | TC_UC1.9_04, 05, 08 |

*Lớp tương đương mạnh* (48 ca; Trạng thái đổi chậm nhất, SĐT đổi nhanh nhất):

| TT | Trạng thái | Tên | Email | SĐT | Kết quả mong đợi |
| :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | V1 | V2 | V5 | V6 | Cập nhật thành công |
| 2 | V1 | V2 | V5 | N5 | E1 |
| 3 | V1 | V2 | V5 | N6 | E1 |
| 4 | V1 | V2 | V5 | N7 | E1 |
| 5 | V1 | V2 | N4 | V6 | E1 |
| 6 | V1 | V2 | N4 | N5 | E1 |
| 7 | V1 | V2 | N4 | N6 | E1 |
| 8 | V1 | V2 | N4 | N7 | E1 |
| … | … | … | … | … | … |
| 48 | N2 | N3 | N4 | N7 | E2 |

Ca 1 → 16 (V1): 1 ca thành công, 15 ca E1. Ca 17 → 48 (N1, N2): đều E2. Bảng chi tiết bên dưới tách riêng từng lớp không hợp lệ để tránh che lỗi.

**b) Giá trị biên cho độ dài Số điện thoại**

Đặc tả chỉ ghi "định dạng không hợp lệ", chưa quy định độ dài. **Giả định:** số điện thoại hợp lệ gồm đúng 10 chữ số, bắt đầu bằng số 0 (theo chuẩn số điện thoại Việt Nam). Miền hợp lệ chỉ có một giá trị (min = max = 10), nên áp dụng biên mạnh cho một biến: min- = 9, min = max = 10, max+ = 11. Với n = 1 biến, biên thường cần 4n + 1 = 5 ca (min, min+, nom, max-, max) và biên mạnh cần 6n = 6 ca (thêm min-, max+). Do min = max = 10 nên min+, nom, max- trùng hoặc nằm ngoài miền và được gộp: biên thường còn **1** giá trị (10), biên mạnh còn **3** giá trị (9, 10, 11).

| Giá trị biên | Độ dài | Dữ liệu | Kết quả mong đợi |
| :--- | :--- | :--- | :--- |
| min- | 9 | `091234567` | Báo lỗi định dạng |
| min = max | 10 | `0912345678` | Chấp nhận |
| max+ | 11 | `09123456789` | Báo lỗi định dạng |

*Giá trị đặc biệt*:

| Giá trị | Ý nghĩa | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- |
| `0912-345-678` | Đúng 10 chữ số nhưng có dấu gạch | Báo lỗi định dạng | TC_UC1.9_06 |
| `+84912345678` | Định dạng quốc tế | Báo lỗi định dạng *(giả định)* | TC_UC1.9_06 |

**Giả định:** số điện thoại hợp lệ gồm đúng 10 chữ số, bắt đầu bằng 0; Email hợp lệ có dạng `ten@tenmien`; Mã đơn vị ở chế độ chỉ đọc (theo bước 3 của đặc tả).

**c) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.9_01** | Sửa Tên và Loại đơn vị hợp lệ | EP (V1, V2, V4) | Đăng nhập vai trò Phòng TCCB. Đơn vị "Bộ môn CNPM" đang hoạt động. | 1. Mở chi tiết đơn vị "Bộ môn CNPM".<br>2. Chọn "Sửa thông tin đơn vị".<br>3. Sửa Tên và Loại.<br>4. Nhấn "Lưu" và xác nhận. | Tên mới: `Bộ môn Kỹ thuật phần mềm`<br>Loại mới: `Trung tâm` | Thông báo cập nhật thành công. Sơ đồ cây hiển thị tên mới. Lịch sử thay đổi ghi nhận giá trị cũ/mới. | Positive |
| **TC_UC1.9_02** | Sửa thông tin liên hệ hợp lệ | EP (V5, V6), BVA (SĐT = 10) | Như TC_UC1.9_01. | 1. Mở biểu mẫu sửa.<br>2. Sửa Địa chỉ, Email, SĐT, Website.<br>3. Nhấn "Lưu" và xác nhận. | Địa chỉ: `175 Tây Sơn, Đống Đa, Hà Nội`<br>Email: `ktpm@tlu.edu.vn`<br>SĐT: `0912345678`<br>Website: `ktpm.tlu.edu.vn` | Cập nhật thành công, màn hình chi tiết hiển thị đúng thông tin liên hệ mới. | Positive |
| **TC_UC1.9_03** | Mã đơn vị không cho phép chỉnh sửa | EP (V3) | Như TC_UC1.9_01. | 1. Mở biểu mẫu sửa.<br>2. Thử nhấp và nhập vào trường Mã đơn vị. | Mã hiện tại: `CNPM` | Trường Mã đơn vị ở chế độ chỉ đọc, không nhập được. Sau khi lưu, mã vẫn là `CNPM`. | Positive |
| **TC_UC1.9_04** | Xóa trống Tên đơn vị | EP (N3) | Như TC_UC1.9_01. | 1. Mở biểu mẫu sửa.<br>2. Xóa hết nội dung Tên đơn vị.<br>3. Nhấn "Lưu". | Tên: *(trống)* | Cảnh báo thiếu dữ liệu bắt buộc, không cho lưu, quay lại bước chỉnh sửa (E1). Tên cũ trong hệ thống không đổi. | Negative |
| **TC_UC1.9_05** | Email sai định dạng | EP (N4) | Như TC_UC1.9_01. | 1. Mở biểu mẫu sửa.<br>2. Lần lượt nhập các email sai định dạng.<br>3. Nhấn "Lưu". | Lần 1: `ktpm.tlu.edu.vn`<br>Lần 2: `ktpm@`<br>Lần 3: `@tlu.edu.vn` | Mỗi lần đều cảnh báo Email không đúng định dạng, không cho lưu (E1). | Negative |
| **TC_UC1.9_06** | SĐT chứa chữ cái hoặc ký tự đặc biệt | EP (N5) | Như TC_UC1.9_01. | 1. Mở biểu mẫu sửa.<br>2. Nhập SĐT chứa ký tự không phải số.<br>3. Nhấn "Lưu". | Lần 1: `09123abcde`<br>Lần 2: `0912-345-678`<br>Lần 3: `+84912345678` | Cảnh báo SĐT không đúng định dạng, không cho lưu (E1). | Negative |
| **TC_UC1.9_07** | SĐT ngắn hơn 1 chữ số so với quy định (biên min-) | BVA (N6) | Như TC_UC1.9_01. | 1. Nhập SĐT 9 chữ số.<br>2. Nhấn "Lưu". | SĐT: `091234567` | Cảnh báo SĐT không hợp lệ, không cho lưu (E1). | Negative |
| **TC_UC1.9_08** | SĐT dài hơn 1 chữ số so với quy định (biên max+) | BVA (N7) | Như TC_UC1.9_01. | 1. Nhập SĐT 11 chữ số.<br>2. Nhấn "Lưu". | SĐT: `09123456789` | Cảnh báo SĐT không hợp lệ, không cho lưu (E1). | Negative |
| **TC_UC1.9_09** | Sửa đơn vị đang ở trạng thái "Giải thể" | EP (N1) | Đơn vị "Trung tâm Tin học" ở trạng thái "Giải thể". | 1. Mở chi tiết "Trung tâm Tin học".<br>2. Chọn "Sửa thông tin đơn vị". | Đơn vị: `Trung tâm Tin học` (Giải thể) | Thông báo từ chối chỉnh sửa (E2); không hiển thị biểu mẫu sửa. | Negative |
| **TC_UC1.9_10** | Sửa đơn vị đang ở trạng thái "Sáp nhập" | EP (N2) | Đơn vị "Phòng Quản trị" ở trạng thái "Sáp nhập". | 1. Mở chi tiết "Phòng Quản trị".<br>2. Chọn "Sửa thông tin đơn vị". | Đơn vị: `Phòng Quản trị` (Sáp nhập) | Thông báo từ chối chỉnh sửa (E2). | Negative |
| **TC_UC1.9_11** | Hủy thao tác sau khi đã sửa dữ liệu | Ca sử dụng – luồng E3 | Như TC_UC1.9_01. | 1. Mở biểu mẫu sửa, đổi Tên đơn vị.<br>2. Nhấn "Hủy". | Tên mới (chưa lưu): `Bộ môn ABC` | Quay lại sơ đồ cơ cấu tổ chức. Tên đơn vị vẫn là giá trị cũ, không ghi lịch sử thay đổi. | Negative |
| **TC_UC1.9_12** | Không đồng ý ở hộp thoại xác nhận lưu | Ca sử dụng – luồng chính (bước 7–8) | Đã sửa dữ liệu hợp lệ và nhấn "Lưu". | 1. Tại hộp thoại xác nhận, chọn "Không". | Tên mới: `Bộ môn XYZ` | Dữ liệu không được cập nhật; thông tin đơn vị giữ nguyên giá trị cũ. | Negative |


**1.10. Use Case: Giải thể đơn vị tổ chức nhân sự**

+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Giải thể đơn vị tổ chức nhân sự                                                                                                                                                                                                                                                                                                                                                       |
+===========================================+=======================================================================================================================================================================================================================================================================================================================================================================================+
| Tác nhân chính                            | Quản trị viên, Phòng TCCB                                                                                                                                                                                                                                                                                                                                                             |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Cho phép Quản trị viên hoặc Phòng TCCB giải thể một đơn vị tổ chức trong cơ cấu tổ chức nhân sự và xử lý phái sinh đối với nhân sự, hợp đồng và đơn vị con trực thuộc.                                                                                                                                                                                                                |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                                                                                                                                                                                                                                              |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Người dùng chọn chức năng "Giải thể" đối với một đơn vị tại menu "Cơ cấu tổ chức".                                                                                                                                                                                                                                                                                                    |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đã đăng nhập hệ thống với vai trò Quản trị viên hoặc Phòng TCCB. Đơn vị tổ chức cần giải thể đã tồn tại và đang ở trạng thái "Đang hoạt động".                                                                                                                                                                                                                             |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Trạng thái đơn vị là "Giải thể"; hợp đồng đang hiệu lực chuyển thành "Hết hiệu lực"; trạng thái hợp đồng nhân sự chuyển thành "Chưa hợp đồng"; trạng thái làm việc chuyển thành "Đang chờ xét"; liên kết đơn vị công tác bị xóa khỏi hồ sơ nhân sự; đơn vị con được xử lý theo phương án đã chọn;lịch sử thay đổi được ghi nhận.                                                      |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Việc giải thể không được thực hiện do vi phạm ràng buộc nghiệp vụ hoặc dữ liệu không hợp lệ.                                                                                                                                                                                                                                                                                          |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Hệ thống hiển thị sơ đồ cây cơ cấu tổ chức hiện tại.\                                                                                                                                                                                                                                                                                                                             |
|                                           | 2. Người dùng chọn một đơn vị đang ở trạng thái "Đang hoạt động".\                                                                                                                                                                                                                                                                                                                    |
|                                           | 3. Người dùng chọn chức năng "Giải thể đơn vị".\                                                                                                                                                                                                                                                                                                                                      |
|                                           | 4. Hệ thống hiển thị biểu mẫu giải thể, đồng thời hiển thị cảnh báo danh sách các đơn vị con trực thuộc (nếu có).\                                                                                                                                                                                                                                                                    |
|                                           | 5. Người dùng nhập thông tin bắt buộc: Ngày hiệu lực (ngày giải thể); Quyết định (Số quyết định, Ngày quyết định, File đính kèm); Lý do (Giải thể / Tái cơ cấu / Khác).\                                                                                                                                                                                                              |
|                                           | 6. Xử lý đơn vị con (nếu có): Người dùng chọn phương án - Tùy chọn A: Giải thể toàn bộ đơn vị con; Tùy chọn B: Điều chuyển đơn vị con sang đơn vị cha khác (chọn đơn vị cha mới từ danh sách).\                                                                                                                                                                                       |
|                                           | 7. Người dùng nhấn "Lưu xác nhận".\                                                                                                                                                                                                                                                                                                                                                   |
|                                           | 8. Hệ thống kiểm tra tính hợp lệ dữ liệu đầu vào.\                                                                                                                                                                                                                                                                                                                                    |
|                                           | 9. Hệ thống thực hiện giải thể: cập nhật trạng thái đơn vị thành "Giải thể"; xử lý đơn vị con theo phương án đã chọn ở bước 6; cập nhật nhân sự thuộc đơn vị: tất cả hợp đồng đang hiệu lực chuyển thành "Hết hiệu lực", trạng thái hợp đồng nhân sự chuyển thành "Chưa hợp đồng", trạng thái làm việc chuyển thành "Đang chờ xét", xóa liên kết đơn vị công tác khỏi hồ sơ nhân sự.\ |
|                                           | 10. Hệ thống lưu lịch sử thay đổi và hiển thị thông báo "Giải thể thành công".                                                                                                                                                                                                                                                                                                        |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có.                                                                                                                                                                                                                                                                                                                                                                             |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Đơn vị không hợp lệ để giải thể**\                                                                                                                                                                                                                                                                                                                                              |
|                                           | E1.1. Tại bước 2, nếu đơn vị đang ở trạng thái "Giải thể" hoặc "Sáp nhập".\                                                                                                                                                                                                                                                                                                           |
|                                           | E1.2. Hệ thống vô hiệu hóa chức năng và hiển thị thông báo "Đơn vị này không còn hoạt động".\                                                                                                                                                                                                                                                                                         |
|                                           | E1.3. Use case kết thúc.                                                                                                                                                                                                                                                                                                                                                              |
|                                           |                                                                                                                                                                                                                                                                                                                                                                                       |
|                                           | **E2: Dữ liệu không hợp lệ**\                                                                                                                                                                                                                                                                                                                                                         |
|                                           | E2.1. Tại bước 8, nếu thiếu thông tin bắt buộc, ngày hiệu lực sai định dạng hoặc chưa đính kèm file Quyết định.\                                                                                                                                                                                                                                                                      |
|                                           | E2.2. Hệ thống chặn thao tác lưu, đánh dấu các trường bị lỗi và yêu cầu nhập lại.\                                                                                                                                                                                                                                                                                                    |
|                                           | E2.3. Luồng quay lại bước 5.                                                                                                                                                                                                                                                                                                                                                          |
|                                           |                                                                                                                                                                                                                                                                                                                                                                                       |
|                                           | **E3: Chưa xử lý đơn vị con**\                                                                                                                                                                                                                                                                                                                                                        |
|                                           | E3.1. Tại bước 6, nếu đơn vị có đơn vị con nhưng người dùng chọn Tùy chọn B mà không chọn Đơn vị cha mới.\                                                                                                                                                                                                                                                                            |
|                                           | E3.2. Hệ thống hiển thị cảnh báo "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."\                                                                                                                                                                                                                                                                    |
|                                           | E3.3. Luồng quay lại bước 6.                                                                                                                                                                                                                                                                                                                                                          |
|                                           |                                                                                                                                                                                                                                                                                                                                                                                       |
|                                           | **E4: Ràng buộc chức vụ quản lý**\                                                                                                                                                                                                                                                                                                                                                    |
|                                           | E4.1. Tại bước 8, nếu đơn vị đang có nhân sự giữ chức vụ quản lý (ví dụ: Trưởng phòng, Trưởng khoa).\                                                                                                                                                                                                                                                                                 |
|                                           | E4.2. Hệ thống chặn thao tác và hiển thị thông báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể."\                                                                                                                                                                                                                                           |
|                                           | E4.3. Use case kết thúc.                                                                                                                                                                                                                                                                                                                                                              |
|                                           |                                                                                                                                                                                                                                                                                                                                                                                       |
|                                           | **E5: Hủy thao tác**\                                                                                                                                                                                                                                                                                                                                                                 |
|                                           | E5.1. Trước bước 7, người dùng chọn "Hủy".\                                                                                                                                                                                                                                                                                                                                           |
|                                           | E5.2. Hệ thống quay lại sơ đồ cơ cấu tổ chức.\                                                                                                                                                                                                                                                                                                                                        |
|                                           | E5.3. Use case kết thúc.                                                                                                                                                                                                                                                                                                                                                              |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.10: GIẢI THỂ ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Phụ trách: Nguyễn Hải Ninh (2351170609)*  
*Kỹ thuật áp dụng: Bảng quyết định (Decision Table), Phân vùng tương đương (EP), Giá trị đặc biệt, Sơ đồ chuyển trạng thái (State Transition), Kiểm thử dựa trên kinh nghiệm*

**a) Bảng quyết định**

Điều kiện:

- **C1:** Đơn vị đang ở trạng thái "Đang hoạt động".
- **C2:** Phương án xử lý đơn vị con hợp lệ: đơn vị không có đơn vị con; hoặc chọn Tùy chọn A; hoặc chọn Tùy chọn B và đã chọn đơn vị cha mới.
- **C3:** Thông tin bắt buộc đầy đủ, hợp lệ: Ngày hiệu lực đúng định dạng, Số quyết định, Ngày quyết định, File đính kèm, Lý do.
- **C4:** Đơn vị đang có nhân sự giữ chức vụ quản lý (Trưởng phòng, Trưởng khoa…).

Hành động:

- **A1:** Vô hiệu hóa chức năng, thông báo "Đơn vị này không còn hoạt động" (E1).
- **A2:** Cảnh báo "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể." (E3).
- **A3:** Chặn lưu, đánh dấu các trường lỗi, yêu cầu nhập lại (E2).
- **A4:** Chặn thao tác, thông báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." (E4).
- **A5:** Giải thể thành công, xử lý đơn vị con và nhân sự, ghi lịch sử, thông báo "Giải thể thành công".

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1: Đơn vị đang hoạt động | F | T | T | T | T |
| C2: Phương án xử lý đơn vị con hợp lệ | – | F | T | T | T |
| C3: Thông tin bắt buộc đầy đủ, hợp lệ | – | – | F | T | T |
| C4: Có nhân sự giữ chức vụ quản lý | – | – | – | T | F |
| A1: Thông báo "Đơn vị này không còn hoạt động" | X | | | | |
| A2: Cảnh báo chọn đơn vị quản lý mới | | X | | | |
| A3: Chặn lưu, đánh dấu trường lỗi | | | X | | |
| A4: Yêu cầu bãi nhiệm chức vụ quản lý trước | | | | X | |
| A5: Giải thể thành công | | | | | X |
| Ca kiểm thử tương ứng | TC_UC1.10_10, TC_UC1.10_11 | TC_UC1.10_05 | TC_UC1.10_06 → TC_UC1.10_09 | TC_UC1.10_12 | TC_UC1.10_01 → TC_UC1.10_03 |

*Kiểm tra đầy đủ* (mỗi `–` tính ×2): R1 = 2³ = 8, R2 = 2² = 4, R3 = 2¹ = 2, R4 = 1, R5 = 1. Tổng = 8 + 4 + 2 + 1 + 1 = 16 = 2⁴. *Nhất quán:* không có hai cột cùng khớp một tổ hợp. Bảng có 5 quy tắc; R5 được tách thành 3 ca theo các lớp tương đương của phương án xử lý đơn vị con (mục b).

Các ca TC_UC1.10_04 (đoán lỗi), TC_UC1.10_13 (hủy), TC_UC1.10_14 (phân quyền) và TC_UC1.10_15 (giá trị đặc biệt hợp lệ) nằm ngoài bảng quyết định.

*Giả định:* thứ tự kiểm tra theo luồng sự kiện là C1 (bước 2), rồi C2 (bước 6), rồi C3 và C4 (bước 8). Khi C3 và C4 cùng vi phạm, hệ thống báo lỗi dữ liệu nhập (A3) trước.

**b) Phân vùng tương đương và giá trị đặc biệt**

*Phương án xử lý đơn vị con* (điều kiện C2) có 4 lớp: P1 — đơn vị không có con; P2 — Tùy chọn A; P3 — Tùy chọn B, đã chọn đơn vị cha mới; P4 — Tùy chọn B, chưa chọn đơn vị cha mới. P1, P2, P3 ứng với C2 = T (TC_UC1.10_01, 02, 03); P4 ứng với C2 = F (TC_UC1.10_05). Chỉ có 1 biến nên yếu = mạnh = **4 ca**.

*Ngày hiệu lực:* đặc tả chỉ yêu cầu đúng định dạng, không giới hạn khoảng ngày, nên **không có biên** để áp dụng giá trị biên. Bổ sung giá trị đặc biệt:

| Giá trị | Ý nghĩa | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- |
| `29/02/2028` | 29/02 năm nhuận | Chấp nhận | TC_UC1.10_15 |
| `31/12/2026` | Ngày cuối năm | Chấp nhận | TC_UC1.10_15 |
| `29/02/2027` | 29/02 năm không nhuận | Báo lỗi (E2) | TC_UC1.10_07 |
| `31/04/2026` | Ngày 31 của tháng chỉ có 30 ngày | Báo lỗi (E2) | TC_UC1.10_07 |
| `31/02/2026` | Ngày không tồn tại | Báo lỗi (E2) | TC_UC1.10_07 |

Các giá trị đặc biệt này dùng chung cho Ngày hiệu lực của UC 1.12.

**c) Sơ đồ chuyển trạng thái của đơn vị tổ chức (dùng chung cho UC 1.8, 1.9, 1.10, 1.12, 1.38, 1.39)**

Trạng thái: **S0** chưa tồn tại · **S1** Đang hoạt động · **S2** Giải thể · **S3** Sáp nhập.
Sự kiện: **E1** Tạo mới (UC 1.8) · **E2** Sửa thông tin (UC 1.9) · **E3** Thêm đơn vị con (UC 1.8) · **E4** Bổ nhiệm (UC 1.38) · **E5** Bãi nhiệm (UC 1.39) · **E6** Giải thể (UC 1.10) · **E7** Sáp nhập (UC 1.12).

| Chuyển | Từ | Sự kiện | Đến |
| :---: | :---: | :--- | :---: |
| T1 | S0 | E1 Tạo mới | S1 |
| T2 | S1 | E2 Sửa thông tin | S1 |
| T3 | S1 | E3 Thêm đơn vị con | S1 |
| T4 | S1 | E4 Bổ nhiệm | S1 |
| T5 | S1 | E5 Bãi nhiệm | S1 |
| T6 | S1 | E6 Giải thể | S2 |
| T7 | S1 | E7 Sáp nhập | S3 |

*Bảng trạng thái* (4 trạng thái × 7 sự kiện = 28 ô; `–` là chuyển không hợp lệ):

| Trạng thái / Sự kiện | E1 | E2 | E3 | E4 | E5 | E6 | E7 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| S0 chưa tồn tại | S1 | – | – | – | – | – | – |
| S1 Đang hoạt động | – | S1 | S1 | S1 | S1 | S2 | S3 |
| S2 Giải thể | – | – | – | – | – | – | – |
| S3 Sáp nhập | – | – | – | – | – | – | – |

7 ô hợp lệ (T1 → T7) và 21 ô `–`. Trong 21 ô `–`, 9 ô không thể kích hoạt từ giao diện (6 ô của S0 vì đơn vị chưa tồn tại; 3 ô cột E1 vì "Tạo mới" không tác động lên đơn vị đã có), 12 ô còn lại (S2, S3 × E2 → E7) được kiểm thử.

*Ca kiểm thử theo mức bao phủ:*

- **Mọi trạng thái**: TC_UC1.8_01 (S0 → S1), TC_UC1.10_01 (S1 → S2), TC_UC1.12_01 (S1 → S3) → 3 ca đi qua đủ 4/4 trạng thái.
- **Mọi chuyển hợp lệ (0-switch)**: thêm T2 — TC_UC1.9_01, T3 — TC_UC1.8_02, T4 — TC_UC1.38_01, T5 — TC_UC1.39_01 → phủ 7/7 chuyển.
- **Chuyển không hợp lệ** (12 ô):

| Trạng thái | E2 Sửa | E3 Thêm con | E4 Bổ nhiệm | E5 Bãi nhiệm | E6 Giải thể | E7 Sáp nhập |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| S2 Giải thể | TC_UC1.9_09 | TC_UC1.8_12 | TC_UC1.38_11 | TC_UC1.39_05 | TC_UC1.10_10 | TC_UC1.12_10 |
| S3 Sáp nhập | TC_UC1.9_10 | TC_UC1.8_13 | TC_UC1.38_12 | TC_UC1.39_06 | TC_UC1.10_11 | TC_UC1.12_11 |

Kết quả mong đợi chung cho chuyển không hợp lệ: hệ thống từ chối thao tác, đơn vị giữ nguyên trạng thái.

*Giả định:* Giải thể theo Tùy chọn A làm các đơn vị con cũng chuyển S1 → S2; đơn vị nhận sáp nhập vẫn ở S1.

**d) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.10_01** | Giải thể đơn vị không có đơn vị con, không có chức vụ quản lý | Bảng quyết định (R5) | Đăng nhập vai trò Phòng TCCB. "Bộ môn Tin học ứng dụng" đang hoạt động, không có đơn vị con, có 2 nhân sự (không giữ chức vụ quản lý), HĐ "Còn hiệu lực", trạng thái làm việc "Đang công tác". | 1. Chọn "Bộ môn Tin học ứng dụng" trên cây.<br>2. Chọn "Giải thể đơn vị".<br>3. Nhập đầy đủ thông tin bắt buộc.<br>4. Nhấn "Lưu xác nhận". | Ngày hiệu lực: `01/10/2026`<br>Số QĐ: `125/QĐ-ĐHTL`<br>Ngày QĐ: `25/09/2026`<br>File: `QD125.pdf`<br>Lý do: `Tái cơ cấu` | Thông báo "Giải thể thành công". Đơn vị có trạng thái "Giải thể". Với 2 nhân sự: HĐ đang hiệu lực chuyển "Hết hiệu lực", trạng thái HĐ nhân sự "Chưa hợp đồng", trạng thái làm việc "Đang chờ xét", hồ sơ không còn liên kết đơn vị công tác. Lịch sử ghi nhận việc giải thể. | Positive |
| **TC_UC1.10_02** | Giải thể đơn vị có đơn vị con, chọn Tùy chọn A (giải thể toàn bộ đơn vị con) | Bảng quyết định (R5), EP phương án xử lý | "Khoa Môi trường" đang hoạt động, có 2 đơn vị con "Bộ môn Kỹ thuật môi trường" và "Bộ môn Quản lý môi trường", không ai giữ chức vụ quản lý. | 1. Chọn "Khoa Môi trường", chọn "Giải thể đơn vị".<br>2. Kiểm tra cảnh báo danh sách đơn vị con.<br>3. Nhập thông tin bắt buộc hợp lệ.<br>4. Chọn Tùy chọn A.<br>5. Nhấn "Lưu xác nhận". | Như TC_UC1.10_01<br>Phương án: `Tùy chọn A` | Biểu mẫu hiển thị cảnh báo danh sách 2 đơn vị con. Sau khi lưu: "Khoa Môi trường" và 2 bộ môn con đều ở trạng thái "Giải thể"; nhân sự của cả ba đơn vị được cập nhật như TC_UC1.10_01 *(giả định: phần mô tả phân hệ ghi "cascade đơn vị con và nhân sự")*. | Positive |
| **TC_UC1.10_03** | Giải thể đơn vị có đơn vị con, chọn Tùy chọn B và chọn đơn vị cha mới | Bảng quyết định (R5), EP phương án xử lý | Như TC_UC1.10_02. "Khoa Kỹ thuật tài nguyên nước" đang hoạt động. | 1. Chọn "Khoa Môi trường", chọn "Giải thể đơn vị".<br>2. Nhập thông tin bắt buộc hợp lệ.<br>3. Chọn Tùy chọn B, chọn đơn vị cha mới.<br>4. Nhấn "Lưu xác nhận". | Phương án: `Tùy chọn B`<br>Đơn vị cha mới: `Khoa Kỹ thuật tài nguyên nước` | "Khoa Môi trường" chuyển "Giải thể". 2 bộ môn con vẫn "Đang hoạt động" và hiển thị trên cây dưới "Khoa Kỹ thuật tài nguyên nước"; nhân sự của 2 bộ môn con giữ nguyên trạng thái *(giả định: đặc tả chỉ cập nhật nhân sự của đơn vị bị giải thể)*. | Positive |
| **TC_UC1.10_04** | Danh sách đơn vị cha mới ở Tùy chọn B chỉ chứa đơn vị hợp lệ | Đoán lỗi | Như TC_UC1.10_03. Có đơn vị "Trung tâm Tin học" (Giải thể) và "PTN Phần mềm" (đơn vị nút). | 1. Mở biểu mẫu giải thể "Khoa Môi trường".<br>2. Chọn Tùy chọn B, mở danh sách đơn vị cha mới. | Đơn vị cần kiểm tra trong danh sách: `Khoa Môi trường`, `Bộ môn Kỹ thuật môi trường`, `Trung tâm Tin học`, `PTN Phần mềm` | *(Giả định theo quy tắc cây tổ chức và E3, E5 của UC 1.8.)* Danh sách không chứa chính đơn vị đang giải thể, đơn vị con của nó (tránh tạo vòng trên cây), đơn vị đã giải thể/sáp nhập và đơn vị nút. | Negative |
| **TC_UC1.10_05** | Chọn Tùy chọn B nhưng không chọn đơn vị cha mới | Bảng quyết định (R2) | Như TC_UC1.10_02. | 1. Mở biểu mẫu giải thể "Khoa Môi trường".<br>2. Nhập thông tin bắt buộc hợp lệ.<br>3. Chọn Tùy chọn B, để trống đơn vị cha mới.<br>4. Nhấn "Lưu xác nhận". | Phương án: `Tùy chọn B`<br>Đơn vị cha mới: *(trống)* | Cảnh báo "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể." (E3). Quay lại bước chọn phương án; đơn vị chưa bị giải thể. | Negative |
| **TC_UC1.10_06** | Bỏ trống Ngày hiệu lực | Bảng quyết định (R3), EP | Như TC_UC1.10_01. | 1. Mở biểu mẫu giải thể.<br>2. Để trống Ngày hiệu lực, các trường khác hợp lệ.<br>3. Nhấn "Lưu xác nhận". | Ngày hiệu lực: *(trống)* | Chặn lưu, đánh dấu lỗi trường Ngày hiệu lực, yêu cầu nhập lại (E2). Đơn vị vẫn "Đang hoạt động". | Negative |
| **TC_UC1.10_07** | Ngày hiệu lực sai định dạng | Bảng quyết định (R3), đoán lỗi | Như TC_UC1.10_01. | 1. Lần lượt nhập Ngày hiệu lực sai định dạng.<br>2. Nhấn "Lưu xác nhận". | Lần 1: `31/02/2026` (ngày không tồn tại)<br>Lần 2: `29/02/2027` (năm không nhuận)<br>Lần 3: `31/04/2026`<br>Lần 4: `2026-13-01`<br>Lần 5: `abc` | Mỗi lần đều chặn lưu, đánh dấu lỗi trường Ngày hiệu lực (E2). | Negative |
| **TC_UC1.10_08** | Chưa đính kèm file Quyết định | Bảng quyết định (R3), EP | Như TC_UC1.10_01. | 1. Nhập đầy đủ các trường, không đính kèm file.<br>2. Nhấn "Lưu xác nhận". | File đính kèm: *(không có)* | Chặn lưu, đánh dấu lỗi trường File đính kèm (E2). | Negative |
| **TC_UC1.10_09** | Thiếu Số quyết định, Ngày quyết định hoặc Lý do | Bảng quyết định (R3), EP | Như TC_UC1.10_01. | 1. Lần lượt để trống từng trường, các trường khác hợp lệ.<br>2. Nhấn "Lưu xác nhận". | Lần 1: Số QĐ trống<br>Lần 2: Ngày QĐ trống<br>Lần 3: Lý do chưa chọn | Mỗi lần đều chặn lưu, đánh dấu đúng trường bị thiếu (E2). | Negative |
| **TC_UC1.10_10** | Giải thể đơn vị đã ở trạng thái "Giải thể" | Bảng quyết định (R1), chuyển trạng thái không hợp lệ | "Trung tâm Tin học" ở trạng thái "Giải thể". | 1. Chọn "Trung tâm Tin học" trên cây.<br>2. Quan sát chức năng "Giải thể đơn vị". | Đơn vị: `Trung tâm Tin học` (Giải thể) | Chức năng bị vô hiệu hóa, thông báo "Đơn vị này không còn hoạt động" (E1). | Negative |
| **TC_UC1.10_11** | Giải thể đơn vị đã ở trạng thái "Sáp nhập" | Bảng quyết định (R1), chuyển trạng thái không hợp lệ | "Phòng Quản trị" ở trạng thái "Sáp nhập". | 1. Chọn "Phòng Quản trị" trên cây.<br>2. Quan sát chức năng "Giải thể đơn vị". | Đơn vị: `Phòng Quản trị` (Sáp nhập) | Chức năng bị vô hiệu hóa, thông báo "Đơn vị này không còn hoạt động" (E1). | Negative |
| **TC_UC1.10_12** | Giải thể đơn vị đang có nhân sự giữ chức vụ quản lý | Bảng quyết định (R4) | "Khoa Kinh tế" đang hoạt động, có nhân sự giữ chức vụ "Trưởng khoa". | 1. Mở biểu mẫu giải thể "Khoa Kinh tế".<br>2. Nhập thông tin bắt buộc hợp lệ.<br>3. Nhấn "Lưu xác nhận". | Như TC_UC1.10_01 | Chặn thao tác, thông báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." (E4). Đơn vị và nhân sự không thay đổi. | Negative |
| **TC_UC1.10_13** | Hủy thao tác giải thể | Ca sử dụng – luồng E5 | Như TC_UC1.10_01 (đơn vị "Bộ môn Thủy văn" đang hoạt động). | 1. Mở biểu mẫu giải thể, nhập một phần dữ liệu.<br>2. Nhấn "Hủy". | Số QĐ: `125/QĐ-ĐHTL` | Quay lại sơ đồ cơ cấu tổ chức. Đơn vị vẫn "Đang hoạt động", nhân sự và hợp đồng không thay đổi. | Negative |
| **TC_UC1.10_14** | Người dùng không có quyền giải thể đơn vị | EP (vai trò không hợp lệ) | Đăng nhập vai trò Phòng TCKT. | 1. Chọn một đơn vị đang hoạt động trên cây.<br>2. Tìm chức năng "Giải thể đơn vị" (hoặc truy cập URL trực tiếp). | Tài khoản: vai trò `Phòng TCKT` | Không hiển thị chức năng "Giải thể đơn vị"; truy cập URL trực tiếp bị từ chối. | Negative / Security |
| **TC_UC1.10_15** | Ngày hiệu lực là giá trị đặc biệt hợp lệ | Giá trị đặc biệt | Như TC_UC1.10_01 (đơn vị "Bộ môn Thủy văn" đang hoạt động). | 1. Mở biểu mẫu giải thể.<br>2. Lần lượt nhập Ngày hiệu lực là các giá trị đặc biệt, các trường khác hợp lệ.<br>3. Nhấn "Lưu xác nhận" (khôi phục dữ liệu giữa hai lần). | Lần 1: `29/02/2028` (năm nhuận)<br>Lần 2: `31/12/2026` | Cả hai lần hệ thống chấp nhận Ngày hiệu lực, giải thể thành công. | Positive |


**1.11. Use Case: Xem chi tiết thông tin đơn vị tổ chức nhân sự**

+-------------------------------------------+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Xem chi tiết thông tin đơn vị tổ chức nhân sự                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
+===========================================+======================================================================================================================================================================================================================================================================================================================================================================================================================================================================================================+
| Tác nhân chính                            | Quản trị viên, Phòng TCCB                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
+-------------------------------------------+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Cho phép Quản trị viên hoặc Phòng TCCB xem đầy đủ thông tin của một đơn vị tổ chức trong cơ cấu tổ chức.                                                                                                                                                                                                                                                                                                                                                                                             |
+-------------------------------------------+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
+-------------------------------------------+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Người dùng chọn chức năng xem chi tiết một đơn vị trong menu "Cơ cấu tổ chức".                                                                                                                                                                                                                                                                                                                                                                                                                       |
+-------------------------------------------+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đã đăng nhập hệ thống với vai trò Quản trị viên hoặc Phòng TCCB. Đơn vị tổ chức đã tồn tại trong hệ thống.                                                                                                                                                                                                                                                                                                                                                                                |
+-------------------------------------------+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Thông tin chi tiết của đơn vị được hiển thị từ dữ liệu hiện có trong hệ thống; không có dữ liệu nào bị thay đổi.                                                                                                                                                                                                                                                                                                                                                                                     |
+-------------------------------------------+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Không hiển thị được dữ liệu do lỗi hệ thống hoặc đơn vị không tồn tại.                                                                                                                                                                                                                                                                                                                                                                                                                               |
+-------------------------------------------+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Hệ thống hiển thị sơ đồ cây cơ cấu tổ chức.\                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|                                           | 2. Người dùng chọn một đơn vị trong cây.\                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|                                           | 3. Hệ thống hiển thị thông tin chi tiết đơn vị gồm các tab: Tab "Tổng quan" (Tên đơn vị, Mã đơn vị, Loại đơn vị, Đơn vị cha, Ngày thành lập, Thông tin liên hệ, Trạng thái hiện tại: Đang hoạt động / Sáp nhập / Giải thể); Tab "Nhân sự" (Danh sách nhân sự thuộc đơn vị: Họ tên, Mã cán bộ, Chức vụ, Ngày bắt đầu); Tab "Đơn vị trực thuộc" (Danh sách các đơn vị con trực thuộc); Tab "Lịch sử" (Lịch sử bổ nhiệm/miễn nhiệm chức vụ và lịch sử thay đổi tổ chức: thành lập, sáp nhập, giải thể). |
+-------------------------------------------+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
+-------------------------------------------+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Đơn vị không tồn tại hoặc không có quyền truy cập**\                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|                                           | E1.1. Tại bước 2, nếu đơn vị không tồn tại hoặc người dùng không có quyền truy cập.\                                                                                                                                                                                                                                                                                                                                                                                                                 |
|                                           | E1.2. Hệ thống hiển thị thông báo phù hợp.\                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|                                           | E1.3. Use case kết thúc.                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|                                           |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|                                           | **E2: Lỗi tải dữ liệu**\                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|                                           | E2.1. Tại bước 3, nếu xảy ra lỗi khi tải dữ liệu đơn vị.\                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|                                           | E2.2. Hệ thống hiển thị thông báo "Không thể tải thông tin đơn vị. Vui lòng thử lại sau."\                                                                                                                                                                                                                                                                                                                                                                                                           |
|                                           | E2.3. Use case kết thúc.                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
+-------------------------------------------+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.11: XEM CHI TIẾT THÔNG TIN ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Phụ trách: Nguyễn Hải Ninh (2351170609)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP) yếu/mạnh, Kiểm thử dựa trên kinh nghiệm*

**a) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Đơn vị được chọn | V1: Tồn tại trong hệ thống | N1: Không tồn tại (mã/đường dẫn sai hoặc đã bị xóa) |
| Trạng thái đơn vị | V2: "Đang hoạt động"; V3: "Giải thể"; V4: "Sáp nhập" | — |
| Vai trò người dùng | V5: Quản trị viên; V6: Phòng TCCB | N2: Vai trò không có quyền (Phòng TCKT, Giảng viên) |
| Dữ liệu tab Nhân sự / Đơn vị trực thuộc | V7: Có dữ liệu; V8: Danh sách rỗng | — |
| Kết nối, tải dữ liệu | V9: Tải thành công | N3: Lỗi khi tải dữ liệu |

Số lớp: Đơn vị 2 (V1, N1); Trạng thái 3 (V2, V3, V4); Vai trò 3 (V5, V6, N2); Dữ liệu tab 2 (V7, V8); Tải dữ liệu 2 (V9, N3).

→ **Yếu** = max(2, 3, 3, 2, 2) = **3 ca**; **Mạnh** = 2 × 3 × 3 × 2 × 2 = **72 ca**.

*Lớp tương đương yếu:*

| TT | Đơn vị | Trạng thái | Vai trò | Dữ liệu tab | Tải | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V2 | V5 | V7 | V9 | Hiển thị đầy đủ 4 tab | TC_UC1.11_01, 02 |
| 2 | N1 | V3 | V6 | V8 | N3 | E1 — đơn vị không tồn tại (kiểm tra ở bước 2, trước khi tải) | TC_UC1.11_08 |
| 3 | V1 | V4 | N2 | V7 | V9 | E1 — không có quyền truy cập | TC_UC1.11_09 |

*Lớp tương đương mạnh* (72 ca; Đơn vị đổi chậm nhất, Tải đổi nhanh nhất):

| TT | Đơn vị | Trạng thái | Vai trò | Dữ liệu tab | Tải | Kết quả mong đợi |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | V1 | V2 | V5 | V7 | V9 | Hiển thị đầy đủ |
| 2 | V1 | V2 | V5 | V7 | N3 | E2 |
| 3 | V1 | V2 | V5 | V8 | V9 | Hiển thị, tab rỗng |
| 4 | V1 | V2 | V5 | V8 | N3 | E2 |
| 5 | V1 | V2 | V6 | V7 | V9 | Hiển thị đầy đủ |
| 6 | V1 | V2 | V6 | V7 | N3 | E2 |
| 7 | V1 | V2 | V6 | V8 | V9 | Hiển thị, tab rỗng |
| 8 | V1 | V2 | V6 | V8 | N3 | E2 |
| … | … | … | … | … | … | … |
| 72 | N1 | V4 | N2 | V8 | N3 | E1 |

Mọi ca có N1 hoặc N2 cho E1; các ca còn lại cho E2 nếu có N3, ngược lại hiển thị thành công. Các lớp V3, V4, V8, N3 bị che ở bảng yếu nên được phủ riêng bởi TC_UC1.11_03, 06, 07, 10.

*Không áp dụng:* giá trị biên (không có đầu vào số/khoảng), bảng quyết định (chỉ có 2 luồng lỗi độc lập), chuyển trạng thái (chức năng chỉ đọc, không đổi trạng thái).

*Giả định:* tab rỗng hiển thị danh sách trống, không báo lỗi; lỗi tải dữ liệu được giả lập bằng cách ngắt kết nối CSDL trên môi trường kiểm thử.

**b) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.11_01** | Xem tab "Tổng quan" của đơn vị đang hoạt động | EP (V1, V2, V5) | Đăng nhập vai trò Quản trị viên. "Khoa CNTT" đang hoạt động, đơn vị cha là "Trường Đại học Thủy Lợi". | 1. Vào menu "Cơ cấu tổ chức".<br>2. Chọn "Khoa CNTT" trên cây.<br>3. Mở tab "Tổng quan". | Đơn vị: `Khoa CNTT` | Hiển thị đúng Tên, Mã, Loại đơn vị, Đơn vị cha, Ngày thành lập, Thông tin liên hệ, Trạng thái "Đang hoạt động", khớp với dữ liệu lúc tạo/sửa. Không có dữ liệu nào bị thay đổi. | Positive |
| **TC_UC1.11_02** | Xem tab "Nhân sự" có dữ liệu | EP (V7, V6) | Đăng nhập vai trò Phòng TCCB. "Khoa CNTT" có 3 nhân sự đang công tác. | 1. Chọn "Khoa CNTT".<br>2. Mở tab "Nhân sự". | Đơn vị: `Khoa CNTT` | Hiển thị đủ 3 nhân sự với Họ tên, Mã cán bộ, Chức vụ, Ngày bắt đầu đúng như lúc bổ nhiệm (UC 1.38). | Positive |
| **TC_UC1.11_03** | Xem tab "Nhân sự" và "Đơn vị trực thuộc" khi rỗng | EP (V8) | "PTN Phần mềm" là đơn vị nút, chưa có nhân sự. | 1. Chọn "PTN Phần mềm".<br>2. Lần lượt mở tab "Nhân sự" và "Đơn vị trực thuộc". | Đơn vị: `PTN Phần mềm` | Hai tab hiển thị danh sách rỗng, không báo lỗi, không hiển thị dữ liệu của đơn vị khác. | Positive |
| **TC_UC1.11_04** | Xem tab "Đơn vị trực thuộc" có dữ liệu | EP (V7) | "Khoa CNTT" có 2 đơn vị con: "Bộ môn CNPM", "Bộ môn Mạng máy tính". | 1. Chọn "Khoa CNTT".<br>2. Mở tab "Đơn vị trực thuộc". | Đơn vị: `Khoa CNTT` | Hiển thị đúng 2 đơn vị con trực tiếp; không hiển thị đơn vị cấp cháu. | Positive |
| **TC_UC1.11_05** | Xem tab "Lịch sử" | EP (V7) | "Khoa CNTT" đã có các sự kiện: thành lập, 1 lần bổ nhiệm Trưởng khoa, 1 lần bãi nhiệm. | 1. Chọn "Khoa CNTT".<br>2. Mở tab "Lịch sử". | Đơn vị: `Khoa CNTT` | Hiển thị đủ lịch sử thành lập, bổ nhiệm, miễn nhiệm với đúng thời điểm. | Positive |
| **TC_UC1.11_06** | Xem chi tiết đơn vị đã giải thể | EP (V3) | "Trung tâm Tin học" ở trạng thái "Giải thể" (dữ liệu chuẩn bị). | 1. Chọn "Trung tâm Tin học".<br>2. Mở tab "Tổng quan" và "Lịch sử". | Đơn vị: `Trung tâm Tin học` | Vẫn xem được chi tiết; Trạng thái hiển thị "Giải thể"; tab Lịch sử có sự kiện giải thể. | Positive |
| **TC_UC1.11_07** | Xem chi tiết đơn vị đã sáp nhập | EP (V4) | "Phòng Quản trị" ở trạng thái "Sáp nhập" (dữ liệu chuẩn bị). | 1. Chọn "Phòng Quản trị".<br>2. Mở tab "Tổng quan" và "Lịch sử". | Đơn vị: `Phòng Quản trị` | Trạng thái hiển thị "Sáp nhập"; tab Lịch sử có sự kiện sáp nhập. | Positive |
| **TC_UC1.11_08** | Truy cập đơn vị không tồn tại | EP (N1) | Đăng nhập vai trò Phòng TCCB. | 1. Truy cập trực tiếp đường dẫn chi tiết đơn vị với mã không tồn tại. | Mã đơn vị: `KHONGTONTAI999` | Hệ thống hiển thị thông báo đơn vị không tồn tại (E1), không lỗi trang. | Negative |
| **TC_UC1.11_09** | Người dùng không có quyền xem chi tiết đơn vị | EP (N2) | Đăng nhập vai trò Giảng viên. | 1. Truy cập trực tiếp đường dẫn chi tiết "Khoa CNTT". | Tài khoản: vai trò `Giảng viên` | Hệ thống từ chối truy cập, thông báo không có quyền (E1). | Negative / Security |
| **TC_UC1.11_10** | Lỗi khi tải dữ liệu đơn vị | EP (N3) | Đăng nhập vai trò Phòng TCCB. Giả lập mất kết nối tới máy chủ/CSDL. | 1. Ngắt kết nối mạng (hoặc tắt dịch vụ CSDL trên môi trường test).<br>2. Chọn "Khoa CNTT" trên cây. | Đơn vị: `Khoa CNTT` | Thông báo "Không thể tải thông tin đơn vị. Vui lòng thử lại sau." (E2). | Negative |


**1.12. Use Case: Sáp nhập đơn vị tổ chức nhân sự**

+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Sáp nhập đơn vị tổ chức nhân sự                                                                                                                                                                                                                                                                                                 |
+===========================================+=================================================================================================================================================================================================================================================================================================================================+
| Tác nhân chính                            | Quản trị viên, Phòng TCCB                                                                                                                                                                                                                                                                                                       |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Cho phép Quản trị viên hoặc Phòng TCCB sáp nhập một đơn vị tổ chức vào đơn vị nhận sáp nhập, chuyển nhân sự và đơn vị con trực thuộc sang đơn vị nhận.                                                                                                                                                                          |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                                                                                                                                                                                        |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Người dùng chọn chức năng "Sáp nhập" đối với một đơn vị tại menu "Cơ cấu tổ chức".                                                                                                                                                                                                                                              |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đã đăng nhập hệ thống với vai trò Quản trị viên hoặc Phòng TCCB. Đơn vị tổ chức cần sáp nhập đã tồn tại và đang ở trạng thái "Đang hoạt động".                                                                                                                                                                       |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Trạng thái đơn vị là "Sáp nhập"; nhân sự được chuyển sang đơn vị nhận sáp nhập với trạng thái hợp đồng và trạng thái làm việc giữ nguyên; đơn vị con trực thuộc được chuyển sang làm đơn vị con của đơn vị nhận sáp nhập; lịch sử thay đổi được ghi nhận.                                                                       |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Việc sáp nhập không được thực hiện do vi phạm ràng buộc nghiệp vụ hoặc dữ liệu không hợp lệ.                                                                                                                                                                                                                                    |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Hệ thống hiển thị sơ đồ cây cơ cấu tổ chức hiện tại.\                                                                                                                                                                                                                                                                       |
|                                           | 2. Người dùng chọn một đơn vị đang ở trạng thái "Đang hoạt động".\                                                                                                                                                                                                                                                              |
|                                           | 3. Người dùng chọn chức năng "Sáp nhập đơn vị".\                                                                                                                                                                                                                                                                                |
|                                           | 4. Hệ thống hiển thị biểu mẫu sáp nhập, đồng thời hiển thị danh sách đơn vị con trực thuộc (nếu có).\                                                                                                                                                                                                                           |
|                                           | 5. Người dùng nhập thông tin bắt buộc: Ngày hiệu lực; Quyết định (Số quyết định, Ngày quyết định, File đính kèm); Lý do; Đơn vị nhận sáp nhập (chọn từ danh sách đơn vị đang hoạt động).\                                                                                                                                       |
|                                           | 6. Hệ thống tự động thiết lập chuyển toàn bộ đơn vị con trực thuộc sang làm đơn vị con của Đơn vị nhận sáp nhập.\                                                                                                                                                                                                               |
|                                           | 7. Người dùng nhấn "Lưu xác nhận".\                                                                                                                                                                                                                                                                                             |
|                                           | 8. Hệ thống kiểm tra tính hợp lệ dữ liệu đầu vào.\                                                                                                                                                                                                                                                                              |
|                                           | 9. Hệ thống thực hiện sáp nhập: cập nhật trạng thái đơn vị thành "Sáp nhập"; cập nhật đơn vị quản lý cấp trên của đơn vị con sang Đơn vị nhận sáp nhập; chuyển toàn bộ nhân sự sang Đơn vị nhận sáp nhập (trạng thái hợp đồng giữ nguyên, trạng thái làm việc giữ nguyên "Đang công tác", thông tin đơn vị mới được cập nhật).\ |
|                                           | 10. Hệ thống lưu lịch sử thay đổi và hiển thị thông báo "Sáp nhập thành công".                                                                                                                                                                                                                                                  |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có.                                                                                                                                                                                                                                                                                                                       |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Đơn vị không hợp lệ để sáp nhập**\                                                                                                                                                                                                                                                                                        |
|                                           | E1.1. Tại bước 2, nếu đơn vị đang ở trạng thái "Giải thể" hoặc "Sáp nhập".\                                                                                                                                                                                                                                                     |
|                                           | E1.2. Hệ thống vô hiệu hóa chức năng và hiển thị thông báo "Đơn vị này không còn hoạt động".\                                                                                                                                                                                                                                   |
|                                           | E1.3. Use case kết thúc.                                                                                                                                                                                                                                                                                                        |
|                                           |                                                                                                                                                                                                                                                                                                                                 |
|                                           | **E2: Dữ liệu không hợp lệ**\                                                                                                                                                                                                                                                                                                   |
|                                           | E2.1. Tại bước 8, nếu thiếu thông tin bắt buộc, ngày hiệu lực sai định dạng hoặc chưa đính kèm file Quyết định.\                                                                                                                                                                                                                |
|                                           | E2.2. Hệ thống chặn thao tác lưu, đánh dấu các trường bị lỗi và yêu cầu nhập lại.\                                                                                                                                                                                                                                              |
|                                           | E2.3. Luồng quay lại bước 5.                                                                                                                                                                                                                                                                                                    |
|                                           |                                                                                                                                                                                                                                                                                                                                 |
|                                           | **E3: Ràng buộc chức vụ quản lý**\                                                                                                                                                                                                                                                                                              |
|                                           | E3.1. Tại bước 8, nếu đơn vị đang có nhân sự giữ chức vụ quản lý (ví dụ: Trưởng phòng, Trưởng khoa).\                                                                                                                                                                                                                           |
|                                           | E3.2. Hệ thống chặn thao tác và hiển thị thông báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập."\                                                                                                                                                                                     |
|                                           | E3.3. Use case kết thúc.                                                                                                                                                                                                                                                                                                        |
|                                           |                                                                                                                                                                                                                                                                                                                                 |
|                                           | **E4: Hủy thao tác**\                                                                                                                                                                                                                                                                                                           |
|                                           | E4.1. Trước bước 7, người dùng chọn "Hủy".\                                                                                                                                                                                                                                                                                     |
|                                           | E4.2. Hệ thống quay lại sơ đồ cơ cấu tổ chức.\                                                                                                                                                                                                                                                                                  |
|                                           | E4.3. Use case kết thúc.                                                                                                                                                                                                                                                                                                        |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+


### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.12: SÁP NHẬP ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Phụ trách: Nguyễn Hải Ninh (2351170609)*  
*Kỹ thuật áp dụng: Bảng quyết định (Decision Table), Phân vùng tương đương (EP), Giá trị đặc biệt, Sơ đồ chuyển trạng thái (xem UC 1.10 mục c), Kiểm thử dựa trên kinh nghiệm*

**a) Bảng quyết định**

Điều kiện:

- **C1:** Đơn vị đang ở trạng thái "Đang hoạt động".
- **C2:** Thông tin bắt buộc đầy đủ, hợp lệ: Ngày hiệu lực đúng định dạng, Số quyết định, Ngày quyết định, File đính kèm, Lý do, Đơn vị nhận sáp nhập.
- **C3:** Đơn vị đang có nhân sự giữ chức vụ quản lý.

Hành động:

- **A1:** Vô hiệu hóa chức năng, thông báo "Đơn vị này không còn hoạt động" (E1).
- **A2:** Chặn lưu, đánh dấu các trường lỗi, yêu cầu nhập lại (E2).
- **A3:** Chặn thao tác, thông báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." (E3).
- **A4:** Sáp nhập thành công, chuyển nhân sự và đơn vị con sang đơn vị nhận, ghi lịch sử, thông báo "Sáp nhập thành công".

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1: Đơn vị đang hoạt động | F | T | T | T |
| C2: Thông tin bắt buộc đầy đủ, hợp lệ | – | F | T | T |
| C3: Có nhân sự giữ chức vụ quản lý | – | – | T | F |
| A1: Thông báo "Đơn vị này không còn hoạt động" | X | | | |
| A2: Chặn lưu, đánh dấu trường lỗi | | X | | |
| A3: Yêu cầu bãi nhiệm chức vụ quản lý trước | | | X | |
| A4: Sáp nhập thành công | | | | X |
| Ca kiểm thử tương ứng | TC_UC1.12_10, TC_UC1.12_11 | TC_UC1.12_05 → TC_UC1.12_08 | TC_UC1.12_09 | TC_UC1.12_01, TC_UC1.12_02 |

*Kiểm tra đầy đủ* (mỗi `–` tính ×2): R1 = 2² = 4, R2 = 2¹ = 2, R3 = 1, R4 = 1. Tổng = 8 = 2³. *Nhất quán:* không có hai cột cùng khớp một tổ hợp. R4 được tách thành 2 ca theo việc đơn vị có hay không có đơn vị con.

Các ca TC_UC1.12_03, TC_UC1.12_04 (kiểm tra danh sách đơn vị nhận), TC_UC1.12_12 (hủy) và TC_UC1.12_13 (phân quyền) nằm ngoài bảng quyết định.

**b) Phân vùng tương đương cho Đơn vị nhận sáp nhập**

| Lớp | Mô tả | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- |
| R-V1 | Đơn vị đang hoạt động, khác chính nó và đơn vị con của nó | Chấp nhận | TC_UC1.12_01, 02, 03 |
| R-N1 | Đơn vị đã giải thể | Không có trong danh sách | TC_UC1.12_03 |
| R-N2 | Đơn vị đã sáp nhập | Không có trong danh sách | TC_UC1.12_03 |
| R-N3 | Chính đơn vị đang sáp nhập hoặc đơn vị con của nó | Không có trong danh sách *(giả định)* | TC_UC1.12_04 |
| R-N4 | Không chọn | Chặn lưu (E2) | TC_UC1.12_05 |

Ngày hiệu lực dùng lại bảng giá trị đặc biệt của UC 1.10 mục (b); các giá trị không hợp lệ được thử ở TC_UC1.12_06.

*Không áp dụng:* giá trị biên — Ngày hiệu lực không có khoảng giá trị trong đặc tả.

**Giả định:** khi vừa thiếu dữ liệu vừa có nhân sự giữ chức vụ quản lý, hệ thống báo lỗi dữ liệu (E2) trước; danh sách đơn vị nhận không chứa chính đơn vị đang sáp nhập và đơn vị con của nó; đơn vị con được chuyển sang đơn vị nhận vẫn giữ trạng thái "Đang hoạt động".

**c) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.12_01** | Sáp nhập đơn vị không có đơn vị con | Bảng quyết định (R4) | Đăng nhập vai trò Phòng TCCB. "Phòng Thiết bị" đang hoạt động, không có đơn vị con, có 2 nhân sự (không giữ chức vụ quản lý) với HĐ "Còn hiệu lực", trạng thái "Đang công tác". "Phòng Hành chính" đang hoạt động. | 1. Chọn "Phòng Thiết bị", chọn "Sáp nhập đơn vị".<br>2. Nhập thông tin bắt buộc, chọn đơn vị nhận.<br>3. Nhấn "Lưu xác nhận". | Ngày hiệu lực: `01/10/2026`<br>Số QĐ: `130/QĐ-ĐHTL`<br>Ngày QĐ: `25/09/2026`<br>File: `QD130.pdf`<br>Lý do: `Tinh gọn bộ máy`<br>Đơn vị nhận: `Phòng Hành chính` | Thông báo "Sáp nhập thành công". "Phòng Thiết bị" có trạng thái "Sáp nhập". 2 nhân sự chuyển sang "Phòng Hành chính", HĐ vẫn "Còn hiệu lực", trạng thái làm việc vẫn "Đang công tác". Lịch sử ghi nhận việc sáp nhập. | Positive |
| **TC_UC1.12_02** | Sáp nhập đơn vị có đơn vị con | Bảng quyết định (R4) | "Khoa Cơ khí" đang hoạt động, có 2 đơn vị con "Bộ môn Kỹ thuật cơ khí", "Bộ môn Ô tô". "Khoa Điện - Điện tử" đang hoạt động. Không ai giữ chức vụ quản lý. | 1. Chọn "Khoa Cơ khí", chọn "Sáp nhập đơn vị".<br>2. Kiểm tra danh sách đơn vị con trên biểu mẫu.<br>3. Nhập thông tin bắt buộc, chọn đơn vị nhận.<br>4. Nhấn "Lưu xác nhận". | Như TC_UC1.12_01<br>Đơn vị nhận: `Khoa Điện - Điện tử` | Biểu mẫu hiển thị 2 đơn vị con. Sau khi lưu: "Khoa Cơ khí" ở trạng thái "Sáp nhập"; 2 bộ môn vẫn "Đang hoạt động" và nằm dưới "Khoa Điện - Điện tử" trên cây; nhân sự của "Khoa Cơ khí" chuyển sang đơn vị nhận, giữ nguyên trạng thái HĐ và trạng thái làm việc. | Positive |
| **TC_UC1.12_03** | Danh sách Đơn vị nhận sáp nhập chỉ gồm đơn vị đang hoạt động | EP (trạng thái đơn vị nhận) | Có "Trung tâm Tin học" (Giải thể), "Phòng Quản trị" (Sáp nhập), "Phòng Hành chính" (Đang hoạt động). | 1. Mở biểu mẫu sáp nhập của "Phòng Đào tạo".<br>2. Mở danh sách "Đơn vị nhận sáp nhập". | — | Danh sách có "Phòng Hành chính"; không có "Trung tâm Tin học", "Phòng Quản trị". | Positive |
| **TC_UC1.12_04** | Chọn chính đơn vị đó hoặc đơn vị con của nó làm đơn vị nhận | Đoán lỗi | "Khoa Cơ khí" có đơn vị con "Bộ môn Ô tô". | 1. Mở biểu mẫu sáp nhập "Khoa Cơ khí".<br>2. Tìm "Khoa Cơ khí" và "Bộ môn Ô tô" trong danh sách đơn vị nhận. | Đơn vị nhận: `Khoa Cơ khí`, `Bộ môn Ô tô` | *(Giả định theo quy tắc cây tổ chức.)* Hai đơn vị này không có trong danh sách, tránh tạo vòng lặp trên cây tổ chức. | Negative |
| **TC_UC1.12_05** | Không chọn Đơn vị nhận sáp nhập | Bảng quyết định (R2), EP | Như TC_UC1.12_01. | 1. Nhập đầy đủ các trường, để trống Đơn vị nhận.<br>2. Nhấn "Lưu xác nhận". | Đơn vị nhận: *(trống)* | Chặn lưu, đánh dấu lỗi trường Đơn vị nhận sáp nhập (E2). Đơn vị vẫn "Đang hoạt động". | Negative |
| **TC_UC1.12_06** | Ngày hiệu lực bỏ trống hoặc sai định dạng | Bảng quyết định (R2), đoán lỗi | Như TC_UC1.12_01. | 1. Lần lượt nhập Ngày hiệu lực không hợp lệ, các trường khác hợp lệ.<br>2. Nhấn "Lưu xác nhận". | Lần 1: *(trống)*<br>Lần 2: `30/02/2026`<br>Lần 3: `29/02/2027` (năm không nhuận)<br>Lần 4: `01-10-26x` | Mỗi lần đều chặn lưu, đánh dấu lỗi trường Ngày hiệu lực (E2). | Negative |
| **TC_UC1.12_07** | Chưa đính kèm file Quyết định | Bảng quyết định (R2), EP | Như TC_UC1.12_01. | 1. Nhập đầy đủ, không đính kèm file.<br>2. Nhấn "Lưu xác nhận". | File đính kèm: *(không có)* | Chặn lưu, đánh dấu lỗi trường File đính kèm (E2). | Negative |
| **TC_UC1.12_08** | Thiếu Số quyết định, Ngày quyết định hoặc Lý do | Bảng quyết định (R2), EP | Như TC_UC1.12_01. | 1. Lần lượt để trống từng trường.<br>2. Nhấn "Lưu xác nhận". | Lần 1: Số QĐ trống<br>Lần 2: Ngày QĐ trống<br>Lần 3: Lý do trống | Mỗi lần đều chặn lưu, đánh dấu đúng trường bị thiếu (E2). | Negative |
| **TC_UC1.12_09** | Sáp nhập đơn vị đang có nhân sự giữ chức vụ quản lý | Bảng quyết định (R3) | "Phòng Đào tạo" đang hoạt động, có nhân sự giữ chức vụ "Trưởng phòng". | 1. Mở biểu mẫu sáp nhập "Phòng Đào tạo".<br>2. Nhập thông tin bắt buộc hợp lệ.<br>3. Nhấn "Lưu xác nhận". | Như TC_UC1.12_01 | Chặn thao tác, thông báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." (E3). Không có thay đổi dữ liệu. | Negative |
| **TC_UC1.12_10** | Sáp nhập đơn vị đã ở trạng thái "Giải thể" | Bảng quyết định (R1), chuyển trạng thái không hợp lệ | "Trung tâm Tin học" ở trạng thái "Giải thể". | 1. Chọn "Trung tâm Tin học".<br>2. Quan sát chức năng "Sáp nhập đơn vị". | Đơn vị: `Trung tâm Tin học` | Chức năng bị vô hiệu hóa, thông báo "Đơn vị này không còn hoạt động" (E1). | Negative |
| **TC_UC1.12_11** | Sáp nhập đơn vị đã ở trạng thái "Sáp nhập" | Bảng quyết định (R1), chuyển trạng thái không hợp lệ | "Phòng Quản trị" ở trạng thái "Sáp nhập" (dữ liệu chuẩn bị). | 1. Chọn "Phòng Quản trị".<br>2. Quan sát chức năng "Sáp nhập đơn vị". | Đơn vị: `Phòng Quản trị` | Chức năng bị vô hiệu hóa, thông báo "Đơn vị này không còn hoạt động" (E1). | Negative |
| **TC_UC1.12_12** | Hủy thao tác sáp nhập | Ca sử dụng – luồng E4 | "Phòng Đời sống" đang hoạt động. | 1. Mở biểu mẫu sáp nhập, nhập một phần dữ liệu.<br>2. Nhấn "Hủy". | Đơn vị nhận: `Phòng Hành chính` | Quay lại sơ đồ cơ cấu tổ chức. Đơn vị vẫn "Đang hoạt động", nhân sự và đơn vị con không thay đổi. | Negative |
| **TC_UC1.12_13** | Người dùng không có quyền sáp nhập đơn vị | EP (vai trò không hợp lệ) | Đăng nhập vai trò Giảng viên. | 1. Chọn một đơn vị đang hoạt động.<br>2. Tìm chức năng "Sáp nhập đơn vị" (hoặc truy cập URL trực tiếp). | Tài khoản: vai trò `Giảng viên` | Không hiển thị chức năng "Sáp nhập đơn vị"; truy cập URL trực tiếp bị từ chối. | Negative / Security |


### 1.13. Use Case: Thêm mới danh mục hệ số lương

+-------------------------------------------+-------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Thêm mới danh mục hệ số lương                                                                               |
+===========================================+=============================================================================================================+
| Tác nhân chính                            | Phòng TCCB                                                                                                  |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Phòng TCCB thiết lập hệ số lương theo bậc và ngạch phục vụ cho việc quản lý và nhập liệu thông tin nhân sự. |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                    |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Tại màn hình danh sách danh mục hệ số lương, Phòng TCCB chọn chức năng "Thêm".                              |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đăng nhập với vai trò Phòng TCCB.                                                                |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Thiết lập hệ số lương theo ngạch/bậc thành công                                                             |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Hệ số lương không được cập nhật mới trong CSDL                                                              |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Phòng TCCB truy cập chức năng thêm hệ số lương.\                                                        |
|                                           | 2. Hệ thống hiển thị màn hình nhập hệ số lương.\                                                            |
|                                           | 3. Phòng TCCB nhập các các thông tin\                                                                       |
|                                           | • Ngạch viên chức\                                                                                          |
|                                           | • Bậc lương\                                                                                                |
|                                           | • Hệ số lương\                                                                                              |
|                                           | 4. Phòng TCCB xác nhận lưu thông tin\                                                                       |
|                                           | 5. Hệ thống kiểm tra dữ liệu hợp lệ\                                                                        |
|                                           | 6. Hệ thống thêm thông tin.\                                                                                |
|                                           | 7. Hệ thống lưu lịch sử thay đổi và thông báo thêm thành công.                                              |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có                                                                                                    |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Dữ liệu lưu không hợp lệ**\                                                                           |
|                                           | 1. Tại bước 5, Hệ thống validate phát hiện lỗi:\                                                            |
|                                           | • Bậc lương trong cùng ngạch đã tồn tại\                                                                    |
|                                           | • Hệ số lương phải là số thực, không được nhỏ hơn 0\                                                        |
|                                           | • Bậc lương phải là số nguyên\                                                                              |
|                                           | • Thông tin bắt buộc đầy đủ\                                                                                |
|                                           | 2. Hệ thống báo lỗi\                                                                                        |
|                                           | 3. Dữ liệu không được lưu                                                                                   |
|                                           |                                                                                                             |
|                                           | **E2: Phòng TCCB hủy thao tác**\                                                                            |
|                                           | 1. Tại bước 2, Phòng TCCB nhấn "Hủy"\                                                                       |
|                                           | 2. Hệ thống quay lại màn hình danh sách bậc lương.                                                          |
+-------------------------------------------+-------------------------------------------------------------------------------------------------------------+

### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.13: THÊM MỚI DANH MỤC HỆ SỐ LƯƠNG

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP) yếu/mạnh, Phân tích giá trị biên (BVA), Giá trị đặc biệt, Chuyển trạng thái (dùng sơ đồ ở UC 1.16), Kiểm thử dựa trên kinh nghiệm (đoán lỗi)*

*Dữ liệu chuẩn bị dùng chung cho UC 1.13, 1.14, 1.16 (khôi phục CSDL kiểm thử trước mỗi ca, trừ các ca ghi rõ dùng kết quả của ca khác). Ba ngạch viên chức: "Giảng viên (V.07.01.03)" (viết tắt GV), "Chuyên viên (01.003)" (CV), "Giảng viên chính (V.07.01.02)" (GVC). Các bản ghi hệ số lương có sẵn:*

| Ngạch | Bậc | Hệ số | Trạng thái | Được hồ sơ nhân sự sử dụng |
| :--- | :---: | :---: | :--- | :--- |
| GV | 1 | 2.34 | Đang sử dụng | Chưa |
| GV | 2 | 2.67 | Đang sử dụng | Chưa |
| GV | 3 | 3.00 | Đang sử dụng | Có — hồ sơ CB001 "Nguyễn Văn An" |
| CV | 1 | 2.34 | Đang sử dụng | Chưa |
| CV | 2 | 2.67 | Ngừng sử dụng | Chưa |
| CV | 3 | 3.00 | Ngừng sử dụng | Có — hồ sơ CB002 "Trần Thị Bình" |
| GVC | 5 | 5.76 | Đang sử dụng | Chưa |

*Quy ước cột "Kỹ thuật": EP – phân vùng tương đương; BVA – phân tích giá trị biên; "Đoán lỗi" – kiểm thử dựa trên kinh nghiệm; "Ca sử dụng" – kiểm thử theo các luồng của use case, dùng để phủ các luồng ngoại lệ trong đặc tả.*

**a) Phân vùng tương đương các điều kiện đầu vào**

Đặc tả chỉ nêu "Hệ số lương phải là số thực, không được nhỏ hơn 0" và "Bậc lương phải là số nguyên", không cho cận trên cũng như cận dưới của bậc. Để phân vùng và làm giá trị biên, nhóm **giả định** miền giá trị như sau (dựa trên thang bậc lương viên chức hiện hành, ngạch nhiều bậc nhất có 12 bậc, hệ số cao nhất dưới 10):

- Bậc lương: số nguyên từ 1 đến 12.
- Hệ số lương: số thực từ 0.00 đến 10.00, lấy tối đa 2 chữ số thập phân (bước nhảy 0.01), dấu chấm là dấu thập phân. Cận dưới 0.00 lấy đúng theo câu chữ của đặc tả ("không được nhỏ hơn 0" nên 0 vẫn hợp lệ).

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Ngạch viên chức (bắt buộc, chọn từ danh sách) | V1: Chọn một ngạch có trong danh sách | N1: Không chọn |
| Bậc lương (bắt buộc, số nguyên) | V2: Số nguyên trong [1, 12], chưa tồn tại trong ngạch đã chọn (kể cả khi đã tồn tại ở ngạch khác) | N2: Để trống; N3: Số thực không nguyên (`2.5`); N4: Không phải số (`abc`); N5: Số nguyên < 1 *(giả định)*; N6: Số nguyên > 12 *(giả định)*; N7: Bậc đã tồn tại trong cùng ngạch |
| Hệ số lương (bắt buộc, số thực) | V3: Số thực trong [0.00, 10.00] | N8: Để trống; N9: Không phải số (`abc`); N10: Nhỏ hơn 0; N11: Lớn hơn 10.00 *(giả định)* |
| Vai trò người dùng | V4: Phòng TCCB | N12: Vai trò khác (Phòng TCKT, Giảng viên) |

Số ca **yếu** = số lớp lớn nhất của các miền, số ca **mạnh** = tích số lớp của các miền. Xét 3 biến của biểu mẫu:

| Biến | Các lớp | Số lớp |
| :--- | :--- | :---: |
| Ngạch viên chức | V1, N1 | 2 |
| Bậc lương | V2, N2, N3, N4, N5, N6, N7 | 7 |
| Hệ số lương | V3, N8, N9, N10, N11 | 5 |

→ **Yếu** = max(2, 7, 5) = **7 ca**; **Mạnh** = 2 × 7 × 5 = **70 ca**.

Vai trò người dùng là điều kiện tiên quyết (kiểm tra trước khi mở biểu mẫu) nên không đưa vào tổ hợp; lớp N12 được phủ riêng bởi TC_UC1.13_16.

*Lớp tương đương yếu* (ghép theo đường chéo, lớp nào hết thì quay vòng):

| TT | Ngạch | Bậc | Hệ số | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V2 | V3 | Thêm thành công | TC_UC1.13_01 |
| 2 | N1 | N2 | N8 | E1 — thiếu thông tin bắt buộc | TC_UC1.13_12, TC_UC1.13_13, TC_UC1.13_14 |
| 3 | V1 | N3 | N9 | E1 — bậc không phải số nguyên, hệ số không phải số thực | TC_UC1.13_10, TC_UC1.13_11 |
| 4 | N1 | N4 | N10 | E1 — thiếu ngạch, bậc không phải số, hệ số nhỏ hơn 0 | TC_UC1.13_12, TC_UC1.13_10, TC_UC1.13_07 |
| 5 | V1 | N5 | N11 | E1 — bậc và hệ số ngoài miền *(giả định)* | TC_UC1.13_05, TC_UC1.13_08 |
| 6 | N1 | N6 | V3 | E1 — thiếu ngạch, bậc ngoài miền | TC_UC1.13_12, TC_UC1.13_06 |
| 7 | V1 | N7 | N8 | E1 — bậc trùng trong ngạch, thiếu hệ số | TC_UC1.13_09, TC_UC1.13_14 |

*Lớp tương đương mạnh* (70 ca; Ngạch đổi chậm nhất, Hệ số đổi nhanh nhất):

| TT | Ngạch | Bậc | Hệ số | Kết quả mong đợi |
| :---: | :---: | :---: | :---: | :--- |
| 1 | V1 | V2 | V3 | Thêm thành công |
| 2 | V1 | V2 | N8 | E1 |
| 3 | V1 | V2 | N9 | E1 |
| 4 | V1 | V2 | N10 | E1 |
| 5 | V1 | V2 | N11 | E1 |
| 6 | V1 | N2 | V3 | E1 |
| 7 | V1 | N2 | N8 | E1 |
| 8 | V1 | N2 | N9 | E1 |
| … | … | … | … | … |
| 70 | N1 | N7 | N11 | E1 |

Chỉ ca 1 thêm thành công, 69 ca còn lại đều rơi vào E1 (báo lỗi, dữ liệu không được lưu).

*Nhận xét:* bảng yếu ghép nhiều lớp không hợp lệ vào cùng một ca nên một lỗi có thể che lỗi khác (ví dụ ở dòng 4, nếu hệ thống chỉ báo thiếu ngạch thì không biết kiểm tra "hệ số nhỏ hơn 0" có hoạt động hay không). Vì vậy bảng ca kiểm thử chi tiết bên dưới tách mỗi lớp không hợp lệ thành một ca riêng, các trường còn lại đều hợp lệ.

**b) Phân tích giá trị biên cho Bậc lương và Hệ số lương**

Hai biến số có miền (theo giả định ở mục a): Bậc lương x1 ∈ [1, 12], bước 1; Hệ số lương x2 ∈ [0.00, 10.00], bước 0.01. Ngạch cố định là GVC (chỉ có sẵn bậc 5), để các giá trị bậc được thử không bị trùng.

| Ký hiệu | Bậc lương (x1) | Hệ số lương (x2) |
| :--- | :---: | :---: |
| min- | 0 | -0.01 |
| min | 1 | 0.00 |
| min+ | 2 | 0.01 |
| nom | 6 | 5.00 |
| max- | 11 | 9.99 |
| max | 12 | 10.00 |
| max+ | 13 | 10.01 |

Với n = 2 biến: biên thường cần 4n + 1 = **9 ca** (giữ biến kia ở nom, cho một biến chạy qua min, min+, max-, max, cộng 1 ca nom–nom); biên mạnh cần 6n = **12 ca** (mỗi biến chạy qua min-, min, min+, max-, max, max+, biến kia ở nom; ca nom–nom đã có ở biên thường). Tổng số ca khác nhau là 9 + 4 = 13 (biên mạnh chỉ thêm 4 ca min-, max+ của hai biến).

| TT | Bậc | Hệ số | Loại giá trị | Thuộc | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :--- | :--- | :--- | :--- |
| 1 | 6 (nom) | 5.00 (nom) | nom–nom | 4n+1 | Thêm thành công | TC_UC1.13_01 |
| 2 | 1 (min) | 5.00 | biên dưới x1 | 4n+1, 6n | Thêm thành công | TC_UC1.13_03 |
| 3 | 2 (min+) | 5.00 | cạnh biên dưới x1 | 4n+1, 6n | Thêm thành công | TC_UC1.13_03 |
| 4 | 11 (max-) | 5.00 | cạnh biên trên x1 | 4n+1, 6n | Thêm thành công | TC_UC1.13_03 |
| 5 | 12 (max) | 5.00 | biên trên x1 | 4n+1, 6n | Thêm thành công | TC_UC1.13_03 |
| 6 | 6 | 0.00 (min) | biên dưới x2 | 4n+1, 6n | Thêm thành công | TC_UC1.13_04 |
| 7 | 6 | 0.01 (min+) | cạnh biên dưới x2 | 4n+1, 6n | Thêm thành công | TC_UC1.13_04 |
| 8 | 6 | 9.99 (max-) | cạnh biên trên x2 | 4n+1, 6n | Thêm thành công | TC_UC1.13_04 |
| 9 | 6 | 10.00 (max) | biên trên x2 | 4n+1, 6n | Thêm thành công | TC_UC1.13_04 |
| 10 | 0 (min-) | 5.00 | ngoài biên dưới x1 | 6n | E1 — bậc ngoài miền *(giả định)* | TC_UC1.13_05 |
| 11 | 13 (max+) | 5.00 | ngoài biên trên x1 | 6n | E1 — bậc ngoài miền *(giả định)* | TC_UC1.13_06 |
| 12 | 6 | -0.01 (min-) | ngoài biên dưới x2 | 6n | E1 — "Hệ số lương phải là số thực, không được nhỏ hơn 0" | TC_UC1.13_07 |
| 13 | 6 | 10.01 (max+) | ngoài biên trên x2 | 6n | E1 — hệ số ngoài miền *(giả định)* | TC_UC1.13_08 |

Chỉ ca 12 có kết quả lấy trực tiếp từ đặc tả; các ca 10, 11, 13 phụ thuộc giả định về miền giá trị và cần xác nhận lại với bên đặt yêu cầu.

*Giá trị đặc biệt*:

| Giá trị | Ý nghĩa | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- |
| Hệ số `3` | Số nguyên cũng là số thực | Chấp nhận, lưu thành 3.00 *(giả định về cách hiển thị)* | TC_UC1.13_21 |
| Hệ số `4,40` | Dấu phẩy thập phân kiểu Việt Nam | Báo lỗi "Hệ số lương phải là số thực" *(giả định: chỉ nhận dấu chấm)* | TC_UC1.13_17 |
| Hệ số `4.405` | 3 chữ số thập phân | Báo lỗi *(giả định: tối đa 2 chữ số thập phân)* | TC_UC1.13_17 |
| Bậc `02` | Số 0 đứng đầu, giá trị bằng bậc 2 đã có | Báo trùng bậc trong cùng ngạch | TC_UC1.13_18 |
| Bậc `-1` | Số nguyên âm | Báo lỗi bậc ngoài miền *(giả định)*, cùng lớp N5 | TC_UC1.13_05 |

**c) Các kỹ thuật không áp dụng**

- *Bảng quyết định:* các quy tắc kiểm tra ở E1 độc lập với nhau, mỗi quy tắc cho một lỗi riêng và cùng một hành động "báo lỗi, không lưu"; tổ hợp các điều kiện đã thể hiện đủ ở bảng lớp mạnh.
- *Chuyển trạng thái* (không lập sơ đồ riêng): thêm mới tạo bản ghi ở trạng thái "Đang sử dụng" (chuyển T1 trong sơ đồ trạng thái danh mục hệ số lương ở UC 1.16, mục c). TC_UC1.13_01 phủ chuyển T1; TC_UC1.13_09 và TC_UC1.13_22 phủ các ô không hợp lệ "thêm trùng" trên bản ghi đã có ở S1 → S4.
- *Giá trị biên cho Ngạch viên chức:* ngạch là tập không có thứ tự (chọn từ danh sách) nên chỉ phân vùng, không có biên.

**d) Giả định**

- Miền giá trị Bậc lương [1, 12] và Hệ số lương [0.00, 10.00], tối đa 2 chữ số thập phân, dấu chấm thập phân (mục a).
- Đặc tả không cho nội dung thông báo lỗi cụ thể của E1; kết quả mong đợi ghi nội dung thông báo theo đúng câu chữ của quy tắc bị vi phạm trong E1 (ví dụ "Bậc lương trong cùng ngạch đã tồn tại"). Với lỗi ngoài miền (không có trong đặc tả) thông báo là *(giả định)*.
- Khi có nhiều trường sai cùng lúc, hệ thống báo lỗi cho tất cả trường sai trong một lần.
- Bản ghi mới được tạo ở trạng thái "Đang sử dụng" (đặc tả UC 1.13 không nói rõ; suy ra từ UC 1.16).
- Giá trị nhập được bỏ khoảng trắng đầu/cuối trước khi kiểm tra.
- Kiểm tra trùng bậc xét mọi bản ghi của ngạch, kể cả bản ghi "Ngừng sử dụng" (TC_UC1.13_22).
- "Màn hình danh sách bậc lương" trong E2 được hiểu là màn hình danh sách danh mục hệ số lương.

**e) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.13_01** | Thêm mới hệ số lương hợp lệ (giá trị nom) | EP (V1, V2, V3, V4), BVA (nom–nom) | Đăng nhập vai trò Phòng TCCB. Ngạch GVC chưa có bậc 6. | 1. Vào màn hình danh sách danh mục hệ số lương.<br>2. Nhấn "Thêm".<br>3. Chọn ngạch, nhập bậc và hệ số.<br>4. Nhấn lưu. | Ngạch: `Giảng viên chính (V.07.01.02)`<br>Bậc: `6`<br>Hệ số: `5.00` | Hệ thống thêm thông tin, thông báo thêm thành công (bước 6–7). Danh sách hiển thị bản ghi GVC bậc 6, hệ số 5.00, trạng thái "Đang sử dụng" *(giả định)*. Lịch sử thay đổi ghi nhận thao tác thêm mới. | Positive |
| **TC_UC1.13_02** | Thêm bậc đã tồn tại ở ngạch khác nhưng chưa có trong ngạch đang chọn | EP (V2) | Đăng nhập vai trò Phòng TCCB. Bậc 1 đã có ở ngạch GV, chưa có ở ngạch GVC. | 1. Nhấn "Thêm".<br>2. Chọn ngạch GVC, nhập bậc 1 và hệ số.<br>3. Nhấn lưu. | Ngạch: `Giảng viên chính (V.07.01.02)`<br>Bậc: `1`<br>Hệ số: `4.40` | Thêm thành công. Quy tắc trùng chỉ xét "trong cùng ngạch" nên bậc 1 của GV không làm chặn bậc 1 của GVC. | Positive |
| **TC_UC1.13_03** | Bậc lương tại các giá trị biên hợp lệ | BVA (x1 = min, min+, max-, max) | Đăng nhập vai trò Phòng TCCB. Ngạch GVC chỉ có bậc 5. Khôi phục CSDL giữa các lần. | 1. Nhấn "Thêm", chọn ngạch GVC.<br>2. Lần lượt nhập từng giá trị bậc, hệ số giữ ở nom.<br>3. Nhấn lưu. | Hệ số: `5.00`<br>Lần 1: Bậc `1`<br>Lần 2: Bậc `2`<br>Lần 3: Bậc `11`<br>Lần 4: Bậc `12` | Cả 4 lần đều thêm thành công, thông báo thêm thành công, bản ghi xuất hiện đúng trong danh sách. | Positive |
| **TC_UC1.13_04** | Hệ số lương tại các giá trị biên hợp lệ | BVA (x2 = min, min+, max-, max) | Như TC_UC1.13_03. | 1. Nhấn "Thêm", chọn ngạch GVC, nhập bậc 6.<br>2. Lần lượt nhập từng giá trị hệ số.<br>3. Nhấn lưu. | Bậc: `6`<br>Lần 1: Hệ số `0.00`<br>Lần 2: Hệ số `0.01`<br>Lần 3: Hệ số `9.99`<br>Lần 4: Hệ số `10.00` | Cả 4 lần đều thêm thành công. Riêng `0.00` được chấp nhận vì đặc tả chỉ cấm giá trị "nhỏ hơn 0". | Positive |
| **TC_UC1.13_05** | Bậc lương nhỏ hơn cận dưới (min-) | BVA (x1 = min-), EP (N5) | Như TC_UC1.13_03. | 1. Nhấn "Thêm", chọn ngạch GVC.<br>2. Nhập bậc ngoài miền, hệ số hợp lệ.<br>3. Nhấn lưu. | Lần 1: Bậc `0`<br>Lần 2: Bậc `-1`<br>Hệ số: `5.00` | *(Giả định miền bậc 1–12.)* Hệ thống báo lỗi bậc lương không hợp lệ (E1), dữ liệu không được lưu. | Negative |
| **TC_UC1.13_06** | Bậc lương lớn hơn cận trên (max+) | BVA (x1 = max+), EP (N6) | Như TC_UC1.13_03. | 1. Nhấn "Thêm", chọn ngạch GVC.<br>2. Nhập bậc 13, hệ số hợp lệ.<br>3. Nhấn lưu. | Bậc: `13`<br>Hệ số: `5.00` | *(Giả định miền bậc 1–12.)* Hệ thống báo lỗi bậc lương không hợp lệ (E1), dữ liệu không được lưu. | Negative |
| **TC_UC1.13_07** | Hệ số lương nhỏ hơn 0 (min-) | BVA (x2 = min-), EP (N10) | Như TC_UC1.13_03. | 1. Nhấn "Thêm", chọn ngạch GVC, nhập bậc 6.<br>2. Nhập hệ số âm.<br>3. Nhấn lưu. | Bậc: `6`<br>Hệ số: `-0.01` | Hệ thống báo lỗi "Hệ số lương phải là số thực, không được nhỏ hơn 0" (E1). Dữ liệu không được lưu. | Negative |
| **TC_UC1.13_08** | Hệ số lương lớn hơn cận trên (max+) | BVA (x2 = max+), EP (N11) | Như TC_UC1.13_03. | 1. Nhấn "Thêm", chọn ngạch GVC, nhập bậc 6.<br>2. Nhập hệ số 10.01.<br>3. Nhấn lưu. | Bậc: `6`<br>Hệ số: `10.01` | *(Giả định cận trên 10.00.)* Hệ thống báo lỗi hệ số lương không hợp lệ (E1), dữ liệu không được lưu. | Negative |
| **TC_UC1.13_09** | Bậc lương đã tồn tại trong cùng ngạch | EP (N7) | Đăng nhập vai trò Phòng TCCB. Ngạch GV đã có bậc 2 (hệ số 2.67). | 1. Nhấn "Thêm".<br>2. Chọn ngạch GV, nhập bậc 2 với hệ số khác.<br>3. Nhấn lưu. | Ngạch: `Giảng viên (V.07.01.03)`<br>Bậc: `2`<br>Hệ số: `2.70` | Hệ thống báo lỗi "Bậc lương trong cùng ngạch đã tồn tại" (E1). Dữ liệu không được lưu; bản ghi GV bậc 2 vẫn giữ hệ số 2.67. | Negative |
| **TC_UC1.13_10** | Bậc lương không phải số nguyên | EP (N3, N4) | Như TC_UC1.13_03. | 1. Nhấn "Thêm", chọn ngạch GVC.<br>2. Lần lượt nhập bậc là số thực và là chữ.<br>3. Nhấn lưu. | Hệ số: `5.00`<br>Lần 1: Bậc `2.5`<br>Lần 2: Bậc `abc` | Cả 2 lần hệ thống báo lỗi "Bậc lương phải là số nguyên" (E1). Dữ liệu không được lưu. | Negative |
| **TC_UC1.13_11** | Hệ số lương không phải số | EP (N9) | Như TC_UC1.13_03. | 1. Nhấn "Thêm", chọn ngạch GVC, nhập bậc 6.<br>2. Nhập hệ số là chữ.<br>3. Nhấn lưu. | Bậc: `6`<br>Hệ số: `abc` | Hệ thống báo lỗi "Hệ số lương phải là số thực, không được nhỏ hơn 0" (E1). Dữ liệu không được lưu. | Negative |
| **TC_UC1.13_12** | Không chọn Ngạch viên chức | EP (N1) | Đăng nhập vai trò Phòng TCCB. | 1. Nhấn "Thêm".<br>2. Không chọn ngạch, nhập bậc và hệ số hợp lệ.<br>3. Nhấn lưu. | Ngạch: *(chưa chọn)*<br>Bậc: `6`<br>Hệ số: `5.00` | Hệ thống báo lỗi thiếu thông tin bắt buộc (quy tắc "Thông tin bắt buộc đầy đủ" của E1), đánh dấu trường Ngạch. Dữ liệu không được lưu. | Negative |
| **TC_UC1.13_13** | Bỏ trống Bậc lương | EP (N2) | Đăng nhập vai trò Phòng TCCB. | 1. Nhấn "Thêm", chọn ngạch GVC.<br>2. Để trống bậc, nhập hệ số hợp lệ.<br>3. Nhấn lưu. | Bậc: *(trống)*<br>Hệ số: `5.00` | Hệ thống báo lỗi thiếu thông tin bắt buộc (E1), đánh dấu trường Bậc lương. Dữ liệu không được lưu. | Negative |
| **TC_UC1.13_14** | Bỏ trống Hệ số lương | EP (N8) | Đăng nhập vai trò Phòng TCCB. | 1. Nhấn "Thêm", chọn ngạch GVC, nhập bậc 6.<br>2. Để trống hệ số.<br>3. Nhấn lưu. | Bậc: `6`<br>Hệ số: *(trống)* | Hệ thống báo lỗi thiếu thông tin bắt buộc (E1), đánh dấu trường Hệ số lương. Dữ liệu không được lưu. | Negative |
| **TC_UC1.13_15** | Hủy thao tác trên màn hình nhập | Ca sử dụng – luồng E2 | Đăng nhập vai trò Phòng TCCB, đang ở màn hình nhập hệ số lương. | 1. Chọn ngạch GVC, nhập bậc 7, hệ số 6.10.<br>2. Nhấn "Hủy". | Ngạch: `Giảng viên chính (V.07.01.02)`<br>Bậc: `7`<br>Hệ số: `6.10` | Hệ thống quay lại màn hình danh sách (E2). Không có bản ghi GVC bậc 7; lịch sử thay đổi không ghi nhận thao tác nào. | Negative |
| **TC_UC1.13_16** | Người dùng không có quyền thêm hệ số lương | EP (N12) | Đăng nhập vai trò Phòng TCKT (lần 1) và Giảng viên (lần 2). | 1. Mở màn hình danh sách danh mục hệ số lương (hoặc truy cập trực tiếp URL chức năng thêm).<br>2. Tìm nút "Thêm". | Tài khoản: vai trò `Phòng TCKT`, `Giảng viên` | Không hiển thị nút "Thêm"; truy cập URL trực tiếp bị từ chối với thông báo không có quyền *(giả định nội dung thông báo)*. Không có bản ghi nào được tạo. | Negative / Security |
| **TC_UC1.13_17** | Hệ số nhập sai quy cách thập phân hoặc có khoảng trắng | Đoán lỗi, giá trị đặc biệt | Như TC_UC1.13_03. | 1. Nhấn "Thêm", chọn ngạch GVC, nhập bậc 6.<br>2. Lần lượt nhập các biến thể của hệ số.<br>3. Nhấn lưu. | Lần 1: `4,40`<br>Lần 2: `4.405`<br>Lần 3: `" 4.40 "` | *(Giả định mục d.)* Lần 1 và lần 2: báo lỗi hệ số không hợp lệ (E1), không lưu. Lần 3: khoảng trắng đầu/cuối được bỏ, thêm thành công với hệ số 4.40. | Negative |
| **TC_UC1.13_18** | Bậc có số 0 đứng đầu trùng với bậc đã có | Đoán lỗi, giá trị đặc biệt | Ngạch GV đã có bậc 2. | 1. Nhấn "Thêm", chọn ngạch GV.<br>2. Nhập bậc `02`, hệ số hợp lệ.<br>3. Nhấn lưu. | Ngạch: `Giảng viên (V.07.01.03)`<br>Bậc: `02`<br>Hệ số: `2.70` | Hệ thống hiểu `02` là bậc 2 và báo lỗi "Bậc lương trong cùng ngạch đã tồn tại" (E1). Không phát sinh bản ghi "bậc 02" song song với bậc 2. | Negative |
| **TC_UC1.13_19** | Nhập chuỗi tấn công SQL vào trường số | Đoán lỗi (bảo mật đầu vào) | Đăng nhập vai trò Phòng TCCB. | 1. Nhấn "Thêm", chọn ngạch GVC.<br>2. Nhập chuỗi tấn công vào Bậc (lần 1) và Hệ số (lần 2), trường còn lại hợp lệ.<br>3. Nhấn lưu. | Lần 1: Bậc `6 OR 1=1`, Hệ số `5.00`<br>Lần 2: Bậc `6`, Hệ số `5; DROP TABLE HeSoLuong;--` | Lần 1 báo lỗi "Bậc lương phải là số nguyên", lần 2 báo lỗi "Hệ số lương phải là số thực, không được nhỏ hơn 0" (E1). Không lưu dữ liệu; bảng hệ số lương còn nguyên 7 bản ghi chuẩn bị, không có lỗi CSDL hiển thị ra giao diện. | Negative / Security |
| **TC_UC1.13_20** | Nhấn lưu hai lần liên tiếp | Đoán lỗi | Đăng nhập vai trò Phòng TCCB. Ngạch GVC chưa có bậc 8. | 1. Nhấn "Thêm", nhập dữ liệu hợp lệ.<br>2. Nhấn nút lưu hai lần rất nhanh. | Ngạch: `Giảng viên chính (V.07.01.02)`<br>Bậc: `8`<br>Hệ số: `6.78` | Chỉ tạo đúng 1 bản ghi GVC bậc 8; lần lưu thứ hai bị bỏ qua hoặc bị chặn bởi quy tắc trùng bậc. Lịch sử thay đổi có đúng 1 dòng thêm mới. | Negative |
| **TC_UC1.13_21** | Hệ số lương nhập dưới dạng số nguyên | Giá trị đặc biệt, EP (V3) | Như TC_UC1.13_03. | 1. Nhấn "Thêm", chọn ngạch GVC, nhập bậc 6.<br>2. Nhập hệ số không có phần thập phân.<br>3. Nhấn lưu. | Bậc: `6`<br>Hệ số: `3` | Số nguyên thuộc tập số thực nên được chấp nhận; thêm thành công, hệ số hiển thị 3.00 *(giả định cách hiển thị)*. | Positive |
| **TC_UC1.13_22** | Thêm lại đúng ngạch và bậc của bản ghi đang ngừng sử dụng hoặc đã được hồ sơ dùng | Chuyển trạng thái (S2, S3, S4 × Thêm mới), Đoán lỗi | Dữ liệu chuẩn bị ban đầu: GV bậc 3 (Đang sử dụng, đã dùng), CV bậc 2 (Ngừng sử dụng), CV bậc 3 (Ngừng sử dụng, đã dùng). | 1. Nhấn "Thêm".<br>2. Lần lượt nhập ngạch và bậc trùng với từng bản ghi trên.<br>3. Nhấn lưu. | Lần 1: Ngạch `Giảng viên (V.07.01.03)`, Bậc `3`, Hệ số `3.10`<br>Lần 2: Ngạch `Chuyên viên (01.003)`, Bậc `2`, Hệ số `2.70`<br>Lần 3: Ngạch `Chuyên viên (01.003)`, Bậc `3`, Hệ số `3.10` | Cả 3 lần báo lỗi "Bậc lương trong cùng ngạch đã tồn tại" (E1), dữ liệu không được lưu. Bản ghi đang "Ngừng sử dụng" vẫn được tính là đã tồn tại *(giả định)*, tránh tạo bản ghi thứ hai cho cùng ngạch/bậc thay vì kích hoạt lại. | Negative |

### 1.14. Use Case: Sửa danh mục hệ số lương

+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Sửa danh mục hệ số lương                                                                                                                                                                                           |
+===========================================+====================================================================================================================================================================================================================+
| Tác nhân chính                            | Phòng TCCB                                                                                                                                                                                                         |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Phòng TCCB sửa hệ số lương theo bậc và ngạch phục vụ cho việc quản lý và nhập liệu thông tin nhân sự nếu như nhập liệu sai sót.                                                                                    |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                                                                           |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Tại màn hình danh sách danh mục hệ số lương, Phòng TCCB chọn chức năng "Sửa".                                                                                                                                      |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đăng nhập với vai trò Phòng TCCB. Danh mục hệ số lương cần chỉnh sửa đã tồn tại trong hệ thống. Danh mục hệ số lương đang ở trạng thái "Đang sử dụng". Hệ số lương chưa được hồ sơ nhân sự nào sử dụng. |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Sửa hệ số lương theo ngạch/bậc thành công                                                                                                                                                                          |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Hệ số lương không được cập nhật trong CSDL                                                                                                                                                                         |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Phòng TCCB truy cập chức năng sửa hệ số lương của một bản ghi hệ số lương đã được cấu hình.\                                                                                                                   |
|                                           | 2. Hệ thống hiển thị màn hình nhập hệ số lương.\                                                                                                                                                                   |
|                                           | 3. Phòng TCCB sửa các các thông tin\                                                                                                                                                                               |
|                                           | • Ngạch viên chức\                                                                                                                                                                                                 |
|                                           | • Bậc lương\                                                                                                                                                                                                       |
|                                           | • Hệ số lương mỗi bậc\                                                                                                                                                                                             |
|                                           | 4. Phòng TCCB bấm lưu\                                                                                                                                                                                             |
|                                           | 5. Hệ thống kiểm tra dữ liệu hợp lệ\                                                                                                                                                                               |
|                                           | 6. Hệ thống cập nhật thông tin.\                                                                                                                                                                                   |
|                                           | 7. Hệ thống lưu lịch sử thay đổi và thông báo cập nhật thành công.                                                                                                                                                 |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có                                                                                                                                                                                                           |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Dữ liệu lưu không hợp lệ**\                                                                                                                                                                                  |
|                                           | 1. Tại bước 5, Hệ thống validate phát hiện lỗi:\                                                                                                                                                                   |
|                                           | • Bậc lương trong cùng ngạch đã tồn tại\                                                                                                                                                                           |
|                                           | • Hệ số lương phải là số thực, không được nhỏ hơn 0\                                                                                                                                                               |
|                                           | • Bậc lương phải là số nguyên\                                                                                                                                                                                     |
|                                           | • Thông tin bắt buộc đầy đủ\                                                                                                                                                                                       |
|                                           | 2. Hệ thống báo lỗi\                                                                                                                                                                                               |
|                                           | 3. Dữ liệu không được lưu                                                                                                                                                                                          |
|                                           |                                                                                                                                                                                                                    |
|                                           | **E2: Danh mục đang ở trạng thái "Ngừng sử dụng"**\                                                                                                                                                                |
|                                           | 1. Tại bước 1, hệ thống phát hiện danh mục hệ số lương đang ở trạng thái "Ngừng sử dụng".\                                                                                                                         |
|                                           | 2. Hệ thống vô hiệu hóa nút "Sửa" hoặc hiển thị thông báo: "Không thể chỉnh sửa danh mục đã ngừng sử dụng."                                                                                                        |
|                                           |                                                                                                                                                                                                                    |
|                                           | **E3: Phòng TCCB hủy thao tác**\                                                                                                                                                                                   |
|                                           | 1. Tại bước 2, Phòng TCCB nhấn "Hủy"\                                                                                                                                                                              |
|                                           | 2. Hệ thống quay lại màn hình danh sách bậc lương                                                                                                                                                                  |
|                                           |                                                                                                                                                                                                                    |
|                                           | **E4: Hệ số lương đã được hồ sơ nhân sự sử dụng**\                                                                                                                                                                 |
|                                           | 1. Tại bước 1, hệ thống phát hiện hệ số lương đã được ít nhất một hồ sơ nhân sự sử dụng.\                                                                                                                          |
|                                           | 2. Hệ thống hiển thị thông báo: "Không thể chỉnh sửa hệ số lương đã được sử dụng trong hồ sơ nhân sự."\                                                                                                            |
|                                           | 3. Hệ thống vô hiệu hóa nút "Sửa".                                                                                                                                                                                 |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+

### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.14: SỬA DANH MỤC HỆ SỐ LƯƠNG

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Bảng quyết định (Decision Table), Phân vùng tương đương (EP) yếu/mạnh, Phân tích giá trị biên (BVA), Kiểm thử dựa trên kinh nghiệm (đoán lỗi)*

*Dữ liệu chuẩn bị: dùng bảng dữ liệu chuẩn bị chung ở UC 1.13 (ngạch GV, CV, GVC và 7 bản ghi hệ số lương). Khôi phục CSDL kiểm thử trước mỗi ca.*

**a) Bảng quyết định**

Điều kiện:

- **C1:** Danh mục hệ số lương đang ở trạng thái "Đang sử dụng".
- **C2:** Hệ số lương chưa được hồ sơ nhân sự nào sử dụng.
- **C3:** Dữ liệu sửa hợp lệ: đủ thông tin bắt buộc, bậc lương là số nguyên và chưa tồn tại trong cùng ngạch, hệ số lương là số thực không nhỏ hơn 0.

Hành động:

- **A1:** Vô hiệu hóa nút "Sửa" hoặc thông báo "Không thể chỉnh sửa danh mục đã ngừng sử dụng." (E2).
- **A2:** Thông báo "Không thể chỉnh sửa hệ số lương đã được sử dụng trong hồ sơ nhân sự." và vô hiệu hóa nút "Sửa" (E4).
- **A3:** Báo lỗi, dữ liệu không được lưu (E1).
- **A4:** Cập nhật thông tin, lưu lịch sử thay đổi, thông báo cập nhật thành công (bước 6–7).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1: Đang sử dụng | F | T | T | T |
| C2: Chưa được hồ sơ sử dụng | – | F | T | T |
| C3: Dữ liệu sửa hợp lệ | – | – | F | T |
| A1: Chặn sửa danh mục đã ngừng sử dụng | X | | | |
| A2: Chặn sửa hệ số đã được hồ sơ sử dụng | | X | | |
| A3: Báo lỗi, không lưu | | | X | |
| A4: Cập nhật thành công | | | | X |
| Ca kiểm thử tương ứng | TC_UC1.14_13, TC_UC1.14_15 | TC_UC1.14_14, TC_UC1.14_18, TC_UC1.14_19 | TC_UC1.14_05 → TC_UC1.14_12, TC_UC1.14_20 | TC_UC1.14_01 → TC_UC1.14_04 |

*Kiểm tra đầy đủ* (mỗi `–` tính ×2): R1 = 2² = 4, R2 = 2¹ = 2, R3 = 1, R4 = 1. Tổng = 4 + 2 + 1 + 1 = 8 = 2³. *Nhất quán:* không có hai cột cùng khớp một tổ hợp.

Các ca TC_UC1.14_16 (hủy) và TC_UC1.14_17 (phân quyền) nằm ngoài bảng quyết định.

*Giả định:* E2 và E4 đều xảy ra "tại bước 1" nhưng đặc tả không nói điều kiện nào được kiểm tra trước. Nhóm giả định kiểm tra trạng thái (C1) trước, nên danh mục vừa "Ngừng sử dụng" vừa đã được hồ sơ dùng sẽ nhận thông báo của E2 (R1 với C2 = F, kiểm bằng TC_UC1.14_15).

**b) Phân vùng tương đương các điều kiện đầu vào**

Miền giá trị Bậc lương [1, 12] và Hệ số lương [0.00, 10.00] lấy theo giả định đã nêu ở UC 1.13.

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Trạng thái danh mục | V1: "Đang sử dụng" | N1: "Ngừng sử dụng" |
| Tình trạng sử dụng trong hồ sơ nhân sự | V2: Chưa có hồ sơ nào sử dụng | N2: Đã có ít nhất một hồ sơ sử dụng |
| Ngạch viên chức (bắt buộc) | V3: Chọn một ngạch trong danh sách | N3: Bỏ chọn (để trống) |
| Bậc lương (bắt buộc, số nguyên) | V4: Số nguyên trong [1, 12], không trùng bậc của bản ghi khác trong cùng ngạch (giữ nguyên bậc của chính bản ghi đang sửa cũng hợp lệ) | N4: Để trống; N5: Số thực không nguyên; N6: Không phải số; N7: < 1 *(giả định)*; N8: > 12 *(giả định)*; N9: Trùng bậc của bản ghi khác trong cùng ngạch |
| Hệ số lương (bắt buộc, số thực) | V5: Số thực trong [0.00, 10.00] | N10: Để trống; N11: Không phải số; N12: Nhỏ hơn 0; N13: Lớn hơn 10.00 *(giả định)* |

| Biến | Các lớp | Số lớp |
| :--- | :--- | :---: |
| Trạng thái danh mục | V1, N1 | 2 |
| Tình trạng sử dụng | V2, N2 | 2 |
| Ngạch viên chức | V3, N3 | 2 |
| Bậc lương | V4, N4, N5, N6, N7, N8, N9 | 7 |
| Hệ số lương | V5, N10, N11, N12, N13 | 5 |

→ **Yếu** = max(2, 2, 2, 7, 5) = **7 ca**; **Mạnh** = 2 × 2 × 2 × 7 × 5 = **280 ca**.

*Lớp tương đương yếu* (ghép theo đường chéo, lớp nào hết thì quay vòng):

| TT | Trạng thái | Sử dụng | Ngạch | Bậc | Hệ số | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V2 | V3 | V4 | V5 | Cập nhật thành công | TC_UC1.14_01 |
| 2 | N1 | N2 | N3 | N4 | N10 | E2 — dừng ở bước 1 | TC_UC1.14_15 |
| 3 | V1 | V2 | V3 | N5 | N11 | E1 | TC_UC1.14_10, TC_UC1.14_11 |
| 4 | N1 | N2 | N3 | N6 | N12 | E2 — dừng ở bước 1 | TC_UC1.14_15 |
| 5 | V1 | V2 | V3 | N7 | N13 | E1 | TC_UC1.14_05, TC_UC1.14_08 |
| 6 | N1 | N2 | N3 | N8 | V5 | E2 — dừng ở bước 1 | TC_UC1.14_15 |
| 7 | V1 | V2 | V3 | N9 | N10 | E1 | TC_UC1.14_09, TC_UC1.14_12 |

*Lớp tương đương mạnh* (280 ca; Trạng thái đổi chậm nhất, Hệ số đổi nhanh nhất):

| TT | Trạng thái | Sử dụng | Ngạch | Bậc | Hệ số | Kết quả mong đợi |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | V1 | V2 | V3 | V4 | V5 | Cập nhật thành công |
| 2 | V1 | V2 | V3 | V4 | N10 | E1 |
| 3 | V1 | V2 | V3 | V4 | N11 | E1 |
| 4 | V1 | V2 | V3 | V4 | N12 | E1 |
| 5 | V1 | V2 | V3 | V4 | N13 | E1 |
| 6 | V1 | V2 | V3 | N4 | V5 | E1 |
| 7 | V1 | V2 | V3 | N4 | N10 | E1 |
| 8 | V1 | V2 | V3 | N4 | N11 | E1 |
| … | … | … | … | … | … | … |
| 280 | N1 | N2 | N3 | N9 | N13 | E2 |

Ca 1 → 70 (V1, V2): 1 ca thành công, 69 ca E1. Ca 71 → 140 (V1, N2): đều E4. Ca 141 → 280 (N1): đều E2 (theo giả định ở mục a).

*Nhận xét:* trong bảng yếu, Trạng thái và Tình trạng sử dụng luôn đổi cùng nhịp nên tổ hợp (V1, N2) — tức luồng E4, trọng tâm bảo vệ dữ liệu của use case — không xuất hiện; các lớp lỗi của Bậc/Hệ số ở dòng 2, 4, 6 cũng bị che vì hệ thống dừng ở bước 1. Bảng ca kiểm thử chi tiết bổ sung TC_UC1.14_14 cho E4 và tách riêng từng lớp không hợp lệ.

**c) Phân tích giá trị biên**

Dùng lại bảng giá trị biên của UC 1.13 (cùng miền, n = 2 biến: Bậc lương x1, Hệ số lương x2): biên thường 4n + 1 = **9 ca**, biên mạnh 6n = **12 ca** (tổng 13 ca khác nhau). Bản ghi được sửa là GVC bậc 5 (ngạch GVC không có bậc nào khác), ca nom–nom là sửa thành bậc `6`, hệ số `5.00`.

| TT | Bậc | Hệ số | Loại giá trị | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :--- | :--- | :--- |
| 1 | 6 (nom) | 5.00 (nom) | nom–nom | Cập nhật thành công | TC_UC1.14_03 |
| 2 → 5 | 1, 2, 11, 12 | 5.00 | min, min+, max-, max của x1 | Cập nhật thành công | TC_UC1.14_03 |
| 6 → 9 | 6 | 0.00, 0.01, 9.99, 10.00 | min, min+, max-, max của x2 | Cập nhật thành công | TC_UC1.14_04 |
| 10 | 0 (min-) | 5.00 | ngoài biên dưới x1 | E1 *(giả định miền)* | TC_UC1.14_05 |
| 11 | 13 (max+) | 5.00 | ngoài biên trên x1 | E1 *(giả định miền)* | TC_UC1.14_06 |
| 12 | 6 | -0.01 (min-) | ngoài biên dưới x2 | E1 — "Hệ số lương phải là số thực, không được nhỏ hơn 0" | TC_UC1.14_07 |
| 13 | 6 | 10.01 (max+) | ngoài biên trên x2 | E1 *(giả định miền)* | TC_UC1.14_08 |

**d) Chuyển trạng thái**

Sửa là chuyển T2 (S1 → S1) trong sơ đồ trạng thái danh mục hệ số lương ở UC 1.16, mục c. Ba ô không hợp lệ của sự kiện "Sửa" (S2, S3, S4 × Sửa) được kiểm bằng TC_UC1.14_14, TC_UC1.14_13 và TC_UC1.14_15.

**e) Giả định**

- Miền giá trị, quy cách thập phân và cách ghi nội dung thông báo lỗi E1 như UC 1.13.
- Khi kiểm tra trùng bậc, hệ thống bỏ qua chính bản ghi đang sửa (sửa hệ số mà giữ nguyên bậc không bị báo trùng).
- Thứ tự kiểm tra ở bước 1: trạng thái (E2) trước, tình trạng sử dụng (E4) sau.
- E2 cho phép một trong hai cách xử lý (vô hiệu hóa nút hoặc hiển thị thông báo); ca kiểm thử chấp nhận cả hai, miễn là không mở được màn hình sửa.
- Nếu bản ghi bị một hồ sơ nhân sự sử dụng trong lúc đang mở màn hình sửa, hệ thống kiểm tra lại khi lưu và từ chối theo E4.

**f) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.14_01** | Sửa hệ số lương hợp lệ, giữ nguyên ngạch và bậc | Bảng quyết định (R4), EP (V1 → V5) | Đăng nhập vai trò Phòng TCCB. Bản ghi GV bậc 2 (2.67) đang sử dụng, chưa hồ sơ nào dùng. | 1. Vào danh sách danh mục hệ số lương.<br>2. Chọn bản ghi GV bậc 2, nhấn "Sửa".<br>3. Đổi hệ số, giữ nguyên ngạch và bậc.<br>4. Bấm lưu. | Ngạch: `Giảng viên (V.07.01.03)`<br>Bậc: `2`<br>Hệ số: `2.67` → `2.70` | Cập nhật thành công, thông báo cập nhật thành công. Danh sách hiển thị GV bậc 2 hệ số 2.70. Lịch sử thay đổi ghi giá trị cũ 2.67 và mới 2.70. Không bị báo "Bậc lương trong cùng ngạch đã tồn tại" dù bậc 2 giữ nguyên. | Positive |
| **TC_UC1.14_02** | Đổi ngạch sang ngạch chưa có bậc đó | EP (V3, V4) | Như TC_UC1.14_01. Ngạch GVC chưa có bậc 2. | 1. Chọn bản ghi GV bậc 2, nhấn "Sửa".<br>2. Đổi ngạch sang GVC, giữ bậc 2, đổi hệ số.<br>3. Bấm lưu. | Ngạch: `Giảng viên (V.07.01.03)` → `Giảng viên chính (V.07.01.02)`<br>Bậc: `2`<br>Hệ số: `4.74` | Cập nhật thành công. Bản ghi xuất hiện dưới ngạch GVC với bậc 2, hệ số 4.74; ngạch GV không còn bậc 2. Lịch sử ghi nhận thay đổi ngạch và hệ số. | Positive |
| **TC_UC1.14_03** | Sửa bậc lương tại các giá trị biên hợp lệ | BVA (nom–nom; x1 = min, min+, max-, max) | Đăng nhập vai trò Phòng TCCB. Bản ghi GVC bậc 5 đang sử dụng, chưa hồ sơ nào dùng. Khôi phục CSDL giữa các lần. | 1. Chọn bản ghi GVC bậc 5, nhấn "Sửa".<br>2. Nhập lần lượt các giá trị bậc, hệ số giữ `5.00`.<br>3. Bấm lưu. | Hệ số: `5.00`<br>Lần 1: Bậc `6`<br>Lần 2: Bậc `1`<br>Lần 3: Bậc `2`<br>Lần 4: Bậc `11`<br>Lần 5: Bậc `12` | Cả 5 lần đều cập nhật thành công, danh sách hiển thị đúng bậc mới. | Positive |
| **TC_UC1.14_04** | Sửa hệ số lương tại các giá trị biên hợp lệ | BVA (x2 = min, min+, max-, max) | Như TC_UC1.14_03. | 1. Chọn bản ghi GVC bậc 5, nhấn "Sửa".<br>2. Sửa bậc thành 6, nhập lần lượt các giá trị hệ số.<br>3. Bấm lưu. | Bậc: `6`<br>Lần 1: `0.00`<br>Lần 2: `0.01`<br>Lần 3: `9.99`<br>Lần 4: `10.00` | Cả 4 lần đều cập nhật thành công (đặc tả chỉ cấm hệ số nhỏ hơn 0). | Positive |
| **TC_UC1.14_05** | Sửa bậc lương thành giá trị nhỏ hơn cận dưới | BVA (x1 = min-), EP (N7) | Như TC_UC1.14_03. | 1. Chọn bản ghi GVC bậc 5, nhấn "Sửa".<br>2. Nhập bậc 0.<br>3. Bấm lưu. | Bậc: `0`<br>Hệ số: `5.00` | *(Giả định miền 1–12.)* Báo lỗi bậc lương không hợp lệ (E1), dữ liệu không được lưu; bản ghi vẫn là GVC bậc 5, hệ số 5.76. | Negative |
| **TC_UC1.14_06** | Sửa bậc lương thành giá trị lớn hơn cận trên | BVA (x1 = max+), EP (N8) | Như TC_UC1.14_03. | 1. Chọn bản ghi GVC bậc 5, nhấn "Sửa".<br>2. Nhập bậc 13.<br>3. Bấm lưu. | Bậc: `13`<br>Hệ số: `5.00` | *(Giả định miền 1–12.)* Báo lỗi bậc lương không hợp lệ (E1), dữ liệu không được lưu. | Negative |
| **TC_UC1.14_07** | Sửa hệ số lương thành số âm | BVA (x2 = min-), EP (N12) | Như TC_UC1.14_03. | 1. Chọn bản ghi GVC bậc 5, nhấn "Sửa".<br>2. Nhập hệ số -0.01.<br>3. Bấm lưu. | Bậc: `6`<br>Hệ số: `-0.01` | Báo lỗi "Hệ số lương phải là số thực, không được nhỏ hơn 0" (E1). Dữ liệu không được lưu; hệ số vẫn là 5.76. | Negative |
| **TC_UC1.14_08** | Sửa hệ số lương vượt cận trên | BVA (x2 = max+), EP (N13) | Như TC_UC1.14_03. | 1. Chọn bản ghi GVC bậc 5, nhấn "Sửa".<br>2. Nhập hệ số 10.01.<br>3. Bấm lưu. | Bậc: `6`<br>Hệ số: `10.01` | *(Giả định cận trên 10.00.)* Báo lỗi hệ số lương không hợp lệ (E1), dữ liệu không được lưu. | Negative |
| **TC_UC1.14_09** | Sửa bậc trùng với bậc của bản ghi khác trong cùng ngạch | EP (N9) | Như TC_UC1.14_01. Ngạch GV đã có bậc 1. | 1. Chọn bản ghi GV bậc 2, nhấn "Sửa".<br>2. Đổi bậc thành 1.<br>3. Bấm lưu. | Ngạch: `Giảng viên (V.07.01.03)`<br>Bậc: `2` → `1`<br>Hệ số: `2.67` | Báo lỗi "Bậc lương trong cùng ngạch đã tồn tại" (E1). Dữ liệu không được lưu; ngạch GV vẫn có đúng bậc 1 và bậc 2 như ban đầu. | Negative |
| **TC_UC1.14_10** | Sửa bậc lương thành giá trị không phải số nguyên | EP (N5, N6) | Như TC_UC1.14_01. | 1. Chọn bản ghi GV bậc 2, nhấn "Sửa".<br>2. Lần lượt nhập bậc là số thực và là chữ.<br>3. Bấm lưu. | Lần 1: Bậc `2.5`<br>Lần 2: Bậc `hai` | Cả 2 lần báo lỗi "Bậc lương phải là số nguyên" (E1). Dữ liệu không được lưu. | Negative |
| **TC_UC1.14_11** | Sửa hệ số lương thành giá trị không phải số | EP (N11) | Như TC_UC1.14_01. | 1. Chọn bản ghi GV bậc 2, nhấn "Sửa".<br>2. Nhập hệ số là chữ.<br>3. Bấm lưu. | Hệ số: `hai phẩy bảy` | Báo lỗi "Hệ số lương phải là số thực, không được nhỏ hơn 0" (E1). Dữ liệu không được lưu. | Negative |
| **TC_UC1.14_12** | Xóa trống các trường bắt buộc | EP (N3, N4, N10) | Như TC_UC1.14_01. | 1. Chọn bản ghi GV bậc 2, nhấn "Sửa".<br>2. Lần lượt xóa trống một trường, hai trường kia giữ nguyên.<br>3. Bấm lưu. | Lần 1: Ngạch *(bỏ chọn)*<br>Lần 2: Bậc *(trống)*<br>Lần 3: Hệ số *(trống)* | Mỗi lần báo lỗi thiếu thông tin bắt buộc (quy tắc "Thông tin bắt buộc đầy đủ" của E1), đánh dấu đúng trường bị trống. Dữ liệu không được lưu. | Negative |
| **TC_UC1.14_13** | Sửa danh mục đang ở trạng thái "Ngừng sử dụng" | Bảng quyết định (R1), EP (N1) | Đăng nhập vai trò Phòng TCCB. Bản ghi CV bậc 2 ở trạng thái "Ngừng sử dụng", chưa hồ sơ nào dùng. | 1. Chọn bản ghi CV bậc 2 trong danh sách.<br>2. Chọn "Sửa". | Bản ghi: `Chuyên viên (01.003)` bậc `2` (Ngừng sử dụng) | Nút "Sửa" bị vô hiệu hóa hoặc hiển thị thông báo "Không thể chỉnh sửa danh mục đã ngừng sử dụng." (E2). Không mở được màn hình sửa. | Negative |
| **TC_UC1.14_14** | Sửa hệ số lương đã được hồ sơ nhân sự sử dụng | Bảng quyết định (R2), EP (N2) | Đăng nhập vai trò Phòng TCCB. Bản ghi GV bậc 3 đang sử dụng và đã được hồ sơ CB001 dùng. | 1. Chọn bản ghi GV bậc 3 trong danh sách.<br>2. Chọn "Sửa". | Bản ghi: `Giảng viên (V.07.01.03)` bậc `3`, hồ sơ `CB001` | Hiển thị thông báo "Không thể chỉnh sửa hệ số lương đã được sử dụng trong hồ sơ nhân sự." và nút "Sửa" bị vô hiệu hóa (E4). Hệ số 3.00 và hồ sơ CB001 không thay đổi. | Negative |
| **TC_UC1.14_15** | Sửa danh mục vừa "Ngừng sử dụng" vừa đã được hồ sơ sử dụng | Bảng quyết định (R1, C2 = F) | Đăng nhập vai trò Phòng TCCB. Bản ghi CV bậc 3 "Ngừng sử dụng", đã được hồ sơ CB002 dùng. | 1. Chọn bản ghi CV bậc 3.<br>2. Chọn "Sửa". | Bản ghi: `Chuyên viên (01.003)` bậc `3`, hồ sơ `CB002` | *(Giả định thứ tự kiểm tra ở mục a.)* Nút "Sửa" bị vô hiệu hóa hoặc hiển thị "Không thể chỉnh sửa danh mục đã ngừng sử dụng." (E2). Không mở được màn hình sửa. | Negative |
| **TC_UC1.14_16** | Hủy thao tác trên màn hình sửa | Ca sử dụng – luồng E3 | Như TC_UC1.14_01. | 1. Chọn bản ghi GV bậc 2, nhấn "Sửa".<br>2. Đổi hệ số thành 2.80.<br>3. Nhấn "Hủy". | Hệ số (chưa lưu): `2.80` | Hệ thống quay lại màn hình danh sách (E3). Bản ghi GV bậc 2 vẫn có hệ số 2.67; lịch sử thay đổi không có dòng mới. | Negative |
| **TC_UC1.14_17** | Người dùng không có quyền sửa hệ số lương | Đoán lỗi (phân quyền) | Đăng nhập vai trò Phòng TCKT (lần 1) và Giảng viên (lần 2). | 1. Mở danh sách danh mục hệ số lương (hoặc truy cập trực tiếp URL sửa bản ghi GV bậc 2). | Tài khoản: vai trò `Phòng TCKT`, `Giảng viên` | Không hiển thị nút "Sửa"; truy cập URL trực tiếp bị từ chối với thông báo không có quyền *(giả định nội dung)*. Bản ghi không đổi. | Negative / Security |
| **TC_UC1.14_18** | Vượt qua nút "Sửa" bị khóa bằng cách gửi yêu cầu trực tiếp | Đoán lỗi (bảo mật), Bảng quyết định (R2) | Đăng nhập vai trò Phòng TCCB. Bản ghi GV bậc 3 đã được hồ sơ CB001 dùng. | 1. Mở URL sửa của bản ghi GV bậc 3 trực tiếp trên trình duyệt (hoặc gửi yêu cầu cập nhật qua công cụ gửi HTTP).<br>2. Gửi hệ số mới. | Bản ghi: GV bậc `3`<br>Hệ số gửi lên: `3.33` | Máy chủ vẫn kiểm tra ràng buộc E4: từ chối cập nhật, trả về thông báo "Không thể chỉnh sửa hệ số lương đã được sử dụng trong hồ sơ nhân sự." Hệ số vẫn là 3.00, hồ sơ CB001 không bị ảnh hưởng. | Negative / Security |
| **TC_UC1.14_19** | Bản ghi bị hồ sơ nhân sự sử dụng trong lúc đang sửa | Đoán lỗi (đồng thời) | Hai phiên Phòng TCCB. Bản ghi GV bậc 2 chưa được hồ sơ nào dùng. | 1. Phiên A mở màn hình sửa GV bậc 2, đổi hệ số thành 2.80, chưa lưu.<br>2. Phiên B gán hệ số GV bậc 2 cho hồ sơ CB003 và lưu hồ sơ.<br>3. Phiên A bấm lưu. | Hệ số (phiên A): `2.80`<br>Hồ sơ (phiên B): `CB003` | *(Giả định mục e.)* Phiên A bị từ chối với thông báo "Không thể chỉnh sửa hệ số lương đã được sử dụng trong hồ sơ nhân sự." (E4). Hệ số vẫn là 2.67. | Negative |
| **TC_UC1.14_20** | Hệ số sửa sai quy cách thập phân | Đoán lỗi, giá trị đặc biệt | Như TC_UC1.14_01. | 1. Chọn bản ghi GV bậc 2, nhấn "Sửa".<br>2. Lần lượt nhập các biến thể hệ số.<br>3. Bấm lưu. | Lần 1: `2,70`<br>Lần 2: `2.705` | *(Giả định như UC 1.13.)* Cả 2 lần báo lỗi hệ số không hợp lệ (E1), dữ liệu không được lưu. | Negative |

