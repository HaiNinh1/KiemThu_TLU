**Nguyễn Hồng Phúc – 2351170611**

**Phân hệ: Quản lý Tài khoản & Biến động Nhân sự**

**Đặc tả chức năng và kiểm thử hộp đen**

---

**1.5. Use Case: Thêm mới tài khoản người dùng**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG

**a) Mục đích và phạm vi**

- *Mục đích:* cấp quyền truy cập hệ thống cho một cán bộ đã có hồ sơ nhân sự: tạo tài khoản gắn với đúng một hồ sơ, gán vai trò quyết định các chức năng được dùng, và gửi mật khẩu tạm thời qua email để người dùng tự đăng nhập.
- *Người dùng:* Quản trị viên (đã đăng nhập).
- *Phạm vi:* mỗi lần tạo **một** tài khoản cho **một** hồ sơ nhân sự đã tồn tại, chưa thôi việc và chưa liên kết tài khoản; không tạo hồ sơ nhân sự mới, không cho Quản trị viên tự đặt mật khẩu (mật khẩu tạm thời do hệ thống sinh). Tài khoản mới ở trạng thái "Đang hoạt động" *(giả định)*, tên đăng nhập là mã hồ sơ viết thường (ví dụ `cb010`) *(giả định)*; Email được chuẩn hóa (bỏ khoảng trắng hai đầu, chuyển chữ thường) trước khi kiểm tra và lưu. Đổi mật khẩu và khóa / mở khóa thuộc các chức năng khác.
- *Cách dùng:* tại danh sách tài khoản nhấn "Thêm mới người dùng" → nhập biểu mẫu → nhấn "Lưu" (hoặc nhấn "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- |
| X1 | Email | Chuỗi ký tự (bỏ khoảng trắng đầu/cuối, chuyển chữ thường trước khi kiểm tra, lưu và gửi thư) | Có | (1) Đúng định dạng `tên@tên-miền`: đúng 1 `@`, không chứa khoảng trắng ở giữa, không bắt đầu/kết thúc bằng `.` và không có `..` liên tiếp; phần tên miền có ≥ 2 nhãn, đuôi ≥ 2 chữ cái.<br>(2) Duy nhất: chưa tài khoản nào dùng (so sánh không phân biệt hoa/thường).<br>(3) Phần tên `1..64` ký tự, mỗi nhãn tên miền `1..63` ký tự.<br>(4) Tổng `độ dài ≤ 255` ký tự sau khi bỏ khoảng trắng đầu/cuối (theo cột Email trong CSDL; không đặt cận dưới riêng). | Trống / chỉ khoảng trắng: "Vui lòng nhập Email"; sai định dạng: "Email không đúng định dạng"; quá dài: "Email không được vượt quá 255 ký tự" *(giả định nội dung)*; trùng: "Email đã tồn tại" |
| X2 | Hồ sơ nhân sự liên kết | Ô chọn có tìm kiếm (gõ mã hoặc tên để chọn; gửi lên mã định danh hồ sơ) | Có | (1) Hồ sơ tồn tại trong CSDL.<br>(2) Trạng thái làm việc khác `"Đã thôi việc"` *(giả định)*.<br>(3) Chưa liên kết với tài khoản nào (`userId` rỗng, quan hệ 1–1).<br>(4) Tên đăng nhập sinh ra (`staffCode` viết thường) chưa trùng `username` tài khoản khác; máy chủ kiểm tra lại khi nhấn "Lưu". | Chưa chọn (hoặc gõ mã không có trong gợi ý): "Vui lòng chọn hồ sơ nhân sự"; không tồn tại hoặc đã có tài khoản: "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" *(thông báo chung như mã rút gọn)*; đã thôi việc: "Không thể tạo tài khoản cho nhân sự đã thôi việc" *(giả định)*; trùng tên đăng nhập: "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác" |
| X3 | Vai trò | Danh sách chọn | Có | (1) Thuộc 4 vai trò hệ thống: Quản trị viên, Phòng TCCB, Phòng TCKT, Cán bộ nhân sự (và tồn tại trong CSDL). | Chưa chọn: "Vui lòng chọn vai trò"; mã vai trò không có trong hệ thống (chỉ xảy ra khi gọi API trực tiếp, danh sách chọn không có giá trị này): "Vai trò không hợp lệ" |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | Nút "Hủy" | Nhấn "Hủy" trước khi "Lưu" thì quay lại danh sách tài khoản, không kiểm tra, không lưu. |
| RB2 | X1, X2, X3 | Khi nhấn "Lưu", kiểm tra trước các trường **bắt buộc** theo thứ tự X1, X2, X3; sau đó kiểm tra định dạng, độ dài của X1. Gặp lỗi đầu tiên thì dừng, chỉ báo lỗi đó, giữ dữ liệu đã nhập *(giả định)*. |
| RB3 | X1 ↔ CSDL | Chỉ khi RB2 qua hết mới tra CSDL: Email (đã bỏ khoảng trắng, đổi về chữ thường) chưa được dùng – `Binh.TT@tlu.edu.vn` coi như trùng `binh.tt@tlu.edu.vn`. |
| RB4 | X2 ↔ CSDL | Sau RB3: kiểm tra hồ sơ tồn tại, trạng thái làm việc khác `"Đã thôi việc"` *(giả định)*, chưa liên kết tài khoản (`userId` rỗng, mỗi hồ sơ gắn tối đa một tài khoản), và `staffCode` viết thường chưa trùng `username` của tài khoản khác trong CSDL. |
| RB5 | X3 ↔ CSDL | Sau RB4: mã vai trò có trong hệ thống. |
| RB6 | Lưu ↔ Gửi email | Tài khoản được lưu và liên kết hồ sơ trước, sau đó mới sinh mật khẩu tạm thời và gửi email; gửi email thất bại **không** hủy tài khoản đã lưu (E3). Việc gửi thư do dịch vụ gửi thư thực hiện sau khi hàm `createAccount` lưu xong *(giả định)*. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Mọi trường hợp lệ, Email chưa dùng, hồ sơ hợp lệ chưa có tài khoản, gửi email thành công | "Tạo tài khoản thành công"; tài khoản mới hiện trong danh sách | Thêm 1 tài khoản (Email lưu đủ độ dài, `username = staffCode` viết thường, hồ sơ liên kết, vai trò, mật khẩu tạm thời); thêm 1 dòng lịch sử; hộp thư của Email nhận mật khẩu tạm thời |
| Như trên nhưng gửi email thất bại | "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau." | Tài khoản vẫn được lưu đầy đủ; không có email gửi đi |
| Bỏ trống X1 / chưa chọn X2 / chưa chọn X3 | Thông báo của trường bắt buộc đầu tiên bị thiếu (bảng b) | Không thay đổi |
| X1 sai định dạng hoặc quá 255 ký tự | "Email không đúng định dạng" / "Email không được vượt quá 255 ký tự" | Không thay đổi |
| X1 đã được tài khoản khác dùng | "Email đã tồn tại" | Không thay đổi |
| X2 không tồn tại / đã thôi việc / đã có tài khoản / trùng `username` | Thông báo tương ứng cho X2 (bảng b) | Không thay đổi |
| Nhấn "Hủy" | Quay lại danh sách tài khoản | Không thay đổi |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG

*Phương pháp:* thực hiện theo trình tự từng biến `X1..X3` của bảng đặc tả. Với mỗi biến: (1) ánh xạ từng ràng buộc sang kỹ thuật kiểm thử phù hợp và lý do lựa chọn; (2) gộp các ràng buộc nội dung/trạng thái thành **phân vùng tương đương** rời nhau; (3) **phân tích giá trị biên** (cho độ dài); (4) lập **bảng quyết định của biến** kết hợp vùng và biên để chốt số giá trị kiểm thử của biến. Sau khi xét hết các biến, đánh giá **sơ đồ chuyển trạng thái**, lập **bảng quyết định cho toàn bộ chức năng** (theo thứ tự RB1–RB6) và suy ra **bảng ca kiểm thử**.

**a) Xét biến X1 – Email**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc / cách nhập (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Cách nhập: bỏ khoảng trắng đầu/cuối, chuyển chữ thường | **Đoán lỗi theo kinh nghiệm** | Lỗi hay gặp khi quên chuẩn hóa trước lúc kiểm tra trùng, lưu hoặc gửi thư (bổ sung đại diện `X1-V1`). |
| Bắt buộc (`Có`) | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Tách lớp thiếu dữ liệu (`X1-N3`), bổ sung chuỗi chỉ khoảng trắng vì dễ sót trước khi bỏ khoảng trắng đầu/cuối. |
| (1) Định dạng `tên@tên-miền` | **Phân vùng tương đương** | Các dạng sai cú pháp là các lớp rời nhau (`X1-N1`, `X1-N2`, `X1-N6`, `X1-N7`), không có thứ tự để lấy biên. |
| (2) Duy nhất không phân biệt hoa/thường | **Phân vùng tương đương** | Chia thành lớp chưa có (`X1-V1`), trùng chính xác (`X1-N4`) và trùng khác hoa/thường (`X1-N5`). |
| (3)–(4) Độ dài `≤ 255` (tên `1..64`, miền `1..63`) | **Phân tích giá trị biên** (biên một phía trên) | Độ dài là miền số nguyên có thứ tự dễ lệch `≤`/`<` hoặc cắt chuỗi; chỉ có cận trên nên lấy `nom, max-, max, max+`. |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1), (2) | X1-V1 | Đúng cấu trúc `tên@tên-miền` (không khoảng trắng giữa, không `..`, đuôi ≥ 2 chữ cái), **chưa có** trong CSDL | Có | `long.dv@tlu.edu.vn`; `"  Long.DV@TLU.edu.vn "` *(kinh nghiệm: khoảng trắng + chữ hoa)* | Hợp lệ, lưu chữ thường |
| Bắt buộc (`Có`) | X1-N3 | Không có dữ liệu: để trống hoặc chỉ gồm khoảng trắng | Không | *(trống)*; `"   "` *(kinh nghiệm: chỉ khoảng trắng)* | "Vui lòng nhập Email" |
| (1) Định dạng | X1-N1 | Có dữ liệu nhưng không có ký tự `@` | Không | `long.dvtlu.edu.vn` | "Email không đúng định dạng" |
| (1) Định dạng | X1-N2 | Có `@` nhưng sai cấu trúc (thiếu tên/tên miền, thiếu `.`, đuôi `< 2` ký tự, > 1 `@`) | Không | `long.dv@` | "Email không đúng định dạng" |
| (1) Định dạng | X1-N6 | Có `@` nhưng chứa khoảng trắng ở giữa | Không | `"long dv@tlu.edu.vn"` | "Email không đúng định dạng" |
| (1) Định dạng | X1-N7 | Có `@` nhưng có dấu chấm liên tiếp `".."` hoặc chấm đầu/cuối | Không | `"long..dv@tlu.edu.vn"` | "Email không đúng định dạng" |
| (2) Duy nhất | X1-N4 | Đúng định dạng, **đã có** trong CSDL (khớp chính xác) | Không | `binh.tt@tlu.edu.vn` (của `cb002`) | "Email đã tồn tại" |
| (2) Duy nhất | X1-N5 | Đúng định dạng, **đã có** trong CSDL (chỉ khác chữ hoa/thường) | Không | `Binh.TT@tlu.edu.vn` | "Email đã tồn tại" |

*Giá trị biên:*
- *Ràng buộc (4) – Tổng độ dài Email `≤ 255`* (cận trên một phía, bước 1 ký tự; không có cận dưới độc lập vì chuỗi rỗng thuộc `X1-N3`). Chuỗi biên `E(m)` = `long.dv` + 57 chữ `x` + `@` + 59 chữ `a` + `.` + 59 chữ `b` + `.` + `m` chữ `c` + `.tlu.edu.vn`, dài `196 + m` ký tự:

| nom | max- | max | max+ |
| :---: | :---: | :---: | :---: |
| 18 (`long.dv@tlu.edu.vn`) | 254 (`E(58)`) | 255 (`E(59)`) | 256 (`E(60)`) |

- *Ràng buộc (3) – Độ dài phần tên `1..64` và từng nhãn tên miền `1..63`:* chuỗi `E(m)` ở trên đã giữ phần tên ở đúng cận trên `64` ký tự và các nhãn tên miền `≤ 63` ký tự; không tách thêm ca lỗi vượt `64`/`63` độc lập vì thông báo lỗi dùng chung `"Email không đúng định dạng"` với `X1-N2`.

*Bảng quyết định của biến X1 (kết hợp vùng và biên):* **C1** Có dữ liệu (không thuộc X1-N3); **C2** Đúng định dạng (không thuộc X1-N1, N2, N6, N7); **C3** `độ dài ≤ 255`; **C4** Chưa có trong CSDL (không thuộc X1-N4, N5).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **C1:** Có dữ liệu | F | T | T | T | T |
| **C2:** Đúng định dạng | – | F | T | T | T |
| **C3:** `độ dài ≤ 255` | – | – | F | T | T |
| **C4:** Chưa có trong CSDL | – | – | – | F | T |
| **A1:** "Vui lòng nhập Email" | X | | | | |
| **A2:** "Email không đúng định dạng" | | X | | | |
| **A3:** "Email không được vượt quá 255 ký tự" | | | X | | |
| **A4:** "Email đã tồn tại" | | | | X | |
| **A5:** Email hợp lệ | | | | | X |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴. *Chốt biến X1:* 8 vùng, 4 giá trị biên, 5 luật → **13 giá trị kiểm thử** (R1: 2 từ X1-N3; R2: 4 từ X1-N1, N2, N6, N7; R3: 1 là `max+ = 256`; R4: 2 từ X1-N4, N5; R5: 4 gồm `nom = 18`, `max- = 254`, `max = 255` và đại diện chuẩn hóa `"  Long.DV@TLU.edu.vn "`).

**b) Xét biến X2 – Hồ sơ nhân sự liên kết**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1)–(4) tồn tại, chưa thôi việc, chưa có TK, `staffCode` chưa trùng `username` | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Mã hồ sơ và trạng thái liên kết là tập rời rạc, không có thứ tự để xét biên; tách thành 1 vùng hợp lệ và 5 vùng lỗi. |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1)–(4) | X2-V1 | Hồ sơ có trong CSDL, chưa thôi việc, chưa liên kết tài khoản, `staffCode` chưa trùng `username` | Có | `CB010 - Đỗ Văn Long` | Đi tiếp |
| Bắt buộc (`Có`) | X2-N1 | Chưa chọn hồ sơ | Không | *(chưa chọn)* | "Vui lòng chọn hồ sơ nhân sự" |
| (1) Tồn tại CSDL | X2-N2 | Mã hồ sơ không có trong CSDL | Không | `CB998` | "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" |
| (2) Khác `"Đã thôi việc"` | X2-N4 | Hồ sơ có trong CSDL nhưng ở trạng thái `"Đã thôi việc"` | Không | `CB2025108 - Nguyễn Văn Nghỉ` | "Không thể tạo tài khoản cho nhân sự đã thôi việc" |
| (3) Chưa liên kết TK | X2-N3 | Hồ sơ có trong CSDL nhưng đã liên kết tài khoản | Không | `CB004 - Phạm Thị Dung` (đã có `cb004`) | "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" |
| (4) Chưa trùng `username` | X2-N5 | Hồ sơ chưa liên kết `userId`, nhưng `staffCode` viết thường trùng `username` tài khoản khác | Không | `CB016 - Trần Minh Hải` (đã có `cb016`) | "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác" |

*Giá trị biên:* không áp dụng (mã định danh, không có thứ tự).

*Bảng quyết định của biến X2:* **C1** Đã chọn hồ sơ; **C2** Tồn tại CSDL; **C3** Khác `"Đã thôi việc"`; **C4** Chưa liên kết TK; **C5** `staffCode` chưa trùng `username`.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **C1:** Đã chọn hồ sơ | F | T | T | T | T | T |
| **C2:** Tồn tại trong CSDL | – | F | T | T | T | T |
| **C3:** Khác `"Đã thôi việc"` | – | – | F | T | T | T |
| **C4:** Chưa liên kết TK | – | – | – | F | T | T |
| **C5:** Chưa trùng `username` | – | – | – | – | F | T |
| **A1:** "Vui lòng chọn hồ sơ nhân sự" | X | | | | | |
| **A2:** "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | | X | | X | | |
| **A3:** "Không thể tạo tài khoản cho nhân sự đã thôi việc" | | | X | | | |
| **A4:** "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác" | | | | | X | |
| **A5:** Hồ sơ hợp lệ | | | | | | X |

*Kiểm tra đầy đủ:* 16 + 8 + 4 + 2 + 1 + 1 = 32 = 2⁵. *Chốt biến X2:* 6 vùng, 6 luật → **6 giá trị kiểm thử** (1 hợp lệ ở R6, 5 không hợp lệ ở R1–R5).

**c) Xét biến X3 – Vai trò**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) thuộc 4 vai trò hệ thống | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Danh sách chọn gồm 4 giá trị rời rạc, không có thứ tự; `X3-N2` không tạo được từ giao diện nên phủ ở kiểm thử đơn vị. |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X3-V1 | Đã chọn một trong 4 vai trò | Có | `Cán bộ nhân sự` | Đi tiếp |
| Bắt buộc (`Có`) | X3-N1 | Chưa chọn vai trò | Không | *(chưa chọn)* | "Vui lòng chọn vai trò" |
| (1) Thuộc 4 vai trò | X3-N2 | Mã vai trò không có trong hệ thống | Không | – *(chỉ tạo được qua API; phủ ở kiểm thử đơn vị UT_UC1.5_05)* | "Vai trò không hợp lệ" |

*Giá trị biên:* không áp dụng (danh sách không có thứ tự).

*Bảng quyết định của biến X3:* **C1** Đã chọn vai trò; **C2** Mã vai trò có trong hệ thống.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Đã chọn vai trò | F | T | T |
| **C2:** Có trong hệ thống | – | F | T |
| **A1:** "Vui lòng chọn vai trò" | X | | |
| **A2:** "Vai trò không hợp lệ" | | X | |
| **A3:** Vai trò hợp lệ | | | X |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2². *Chốt biến X3:* 3 vùng (2 vùng thao tác được trên UI), 3 luật → **2 giá trị kiểm thử hộp đen** (R1: 1 là X3-N1; R2: 0 trên UI; R3: 1 là X3-V1).

**d) Sơ đồ chuyển trạng thái**

Không áp dụng cho chức năng này: Use Case chỉ tạo tài khoản ở một trạng thái khởi tạo duy nhất (`"Đang hoạt động"`); các sự kiện chuyển trạng thái tài khoản (khóa / mở khóa, đổi mật khẩu) thuộc chức năng khác ngoài phạm vi.

**e) Bảng quyết định cho toàn bộ chức năng**

*Ánh xạ ràng buộc toàn chức năng (Đặc tả c):* Các quy tắc liên trường `RB1–RB6` (nút Hủy, thứ tự ưu tiên báo lỗi đầu tiên, kiểm tra trùng CSDL sau biểu mẫu và lỗi gửi email E3) được mô hình hóa bằng **Bảng quyết định** để bao phủ mọi tổ hợp điều kiện hợp lệ / lỗi theo đúng thứ tự kiểm tra ($2^8$).

- **C1:** Nhấn "Lưu" (không nhấn "Hủy"). **C2:** Email có dữ liệu (không thuộc X1-N3). **C3:** Đã chọn hồ sơ (X2). **C4:** Đã chọn vai trò (X3). **C5:** Email đúng định dạng và độ dài `≤ 255`. **C6:** Email chưa có trong CSDL. **C7:** Hồ sơ tồn tại, chưa thôi việc, chưa có tài khoản và chưa trùng `username`. **C8:** Gửi email mật khẩu tạm thời thành công.
- **A1:** Quay lại danh sách, không lưu. **A2:** "Vui lòng nhập Email". **A3:** "Vui lòng chọn hồ sơ nhân sự". **A4:** "Vui lòng chọn vai trò". **A5:** Báo lỗi định dạng / độ dài Email. **A6:** "Email đã tồn tại". **A7:** Báo lỗi hồ sơ (không tồn tại / đã có TK / đã thôi việc / trùng `username`). **A8:** Lưu tài khoản, báo không gửi được email. **A9:** Lưu tài khoản, gửi email, báo "Tạo tài khoản thành công".

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **C1:** Nhấn "Lưu" | F | T | T | T | T | T | T | T | T |
| **C2:** Email có dữ liệu | – | F | T | T | T | T | T | T | T |
| **C3:** Đã chọn hồ sơ | – | – | F | T | T | T | T | T | T |
| **C4:** Đã chọn vai trò | – | – | – | F | T | T | T | T | T |
| **C5:** Email đúng định dạng & `≤ 255` | – | – | – | – | F | T | T | T | T |
| **C6:** Email chưa có trong CSDL | – | – | – | – | – | F | T | T | T |
| **C7:** Hồ sơ hợp lệ (tồn tại, chưa thôi việc, chưa có TK/username) | – | – | – | – | – | – | F | T | T |
| **C8:** Gửi email thành công | – | – | – | – | – | – | – | F | T |
| **A1:** Quay lại, không lưu | X | | | | | | | | |
| **A2:** "Vui lòng nhập Email" | | X | | | | | | | |
| **A3:** "Vui lòng chọn hồ sơ nhân sự" | | | X | | | | | | |
| **A4:** "Vui lòng chọn vai trò" | | | | X | | | | | |
| **A5:** Lỗi định dạng / độ dài Email | | | | | X | | | | |
| **A6:** "Email đã tồn tại" | | | | | | X | | | |
| **A7:** Lỗi hồ sơ / thôi việc / trùng `username` | | | | | | | X | | |
| **A8:** Lưu TK, báo gửi email thất bại | | | | | | | | X | |
| **A9:** Lưu TK, gửi email, báo thành công | | | | | | | | | X |

*Kiểm tra đầy đủ:* 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 256 = 2⁸ (đầy đủ và nhất quán).

*Phân bổ ca kiểm thử từ 9 luật (kết hợp các giá trị ở mục a–c):* mỗi luật có ít nhất 1 ca, mở rộng cho từng vùng/biên của X1–X3:
- **R1 (1 ca):** Dữ liệu chuẩn, nhấn "Hủy". **R3 (1 ca):** X2-N1. **R4 (1 ca):** X3-N1. **R8 (1 ca):** Tắt dịch vụ gửi thư.
- **R2 (3 ca):** X1-N3 (trống, `"   "`) + 1 ca sai đồng thời 2 trường (trống Email & chưa chọn Vai trò) để kiểm tra quy tắc dừng ở lỗi đầu tiên RB2 *(ngoại lệ có chủ đích của nguyên tắc mỗi ca lỗi chỉ thay 1 giá trị)*.
- **R5 (5 ca):** X1-N1, X1-N2, X1-N6, X1-N7, X1 `max+` (256). **R6 (2 ca):** X1-N4, X1-N5. **R7 (4 ca):** X2-N2, X2-N3, X2-N4, X2-N5.
- **R9 (4 ca):** 1 ca danh nghĩa (`nom = 18`) + 2 ca biên X1 (`max- = 254`, `max = 255`) + 1 ca chuẩn hóa (`"  Long.DV@TLU.edu.vn "`).
- **Tổng:** 1 + 3 + 1 + 1 + 5 + 2 + 4 + 1 + 4 = **22 ca kiểm thử**.

**f) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:*
- Đăng nhập bằng tài khoản Quản trị viên; khôi phục CSDL trước mỗi ca: tài khoản `cb002` dùng `binh.tt@tlu.edu.vn`; `CB004` đã có tài khoản `cb004`; `CB010` chưa có tài khoản; `CB2025108` ở trạng thái `"Đã thôi việc"` (chưa có tài khoản); `CB016` chưa liên kết tài khoản nhưng có tài khoản `cb016` đã tồn tại riêng (`employee_id` rỗng); không có `CB998`. Dịch vụ gửi thư hoạt động bình thường (trừ TC_UC1.5_12).
- **Dữ liệu chuẩn:** Email `long.dv@tlu.edu.vn`, Hồ sơ `CB010 - Đỗ Văn Long`, Vai trò `Cán bộ nhân sự`. Mỗi ca lỗi chỉ thay **một** giá trị (trừ TC_UC1.5_18 kiểm tra RB2).

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.5_01** | Nhấn "Hủy" trên biểu mẫu | R1 | 1. Tại danh sách tài khoản, nhấn "Thêm mới người dùng".<br>2. Nhập dữ liệu chuẩn.<br>3. Nhấn "Hủy". | Dữ liệu chuẩn | Quay lại danh sách tài khoản; không có tài khoản `cb010`. |
| **TC_UC1.5_02** | Email để trống | R2 – X1-N3 | 1. Nhấn "Thêm mới người dùng".<br>2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Lưu". | Email: *(trống)* | Báo "Vui lòng nhập Email"; quay lại biểu mẫu, không tạo tài khoản. |
| **TC_UC1.5_03** | Chưa chọn hồ sơ nhân sự | R3 – X2-N1 | Như TC_UC1.5_02. | Hồ sơ: *(chưa chọn)* | Báo "Vui lòng chọn hồ sơ nhân sự"; không tạo tài khoản. |
| **TC_UC1.5_04** | Chưa chọn vai trò | R4 – X3-N1 | Như TC_UC1.5_02. | Vai trò: *(chưa chọn)* | Báo "Vui lòng chọn vai trò"; không tạo tài khoản. |
| **TC_UC1.5_05** | Email thiếu ký tự `@` | R5 – X1-N1 | Như TC_UC1.5_02. | Email: `long.dvtlu.edu.vn` | Báo "Email không đúng định dạng"; không tạo tài khoản. |
| **TC_UC1.5_06** | Email thiếu tên miền sau `@` | R5 – X1-N2 | Như TC_UC1.5_02. | Email: `long.dv@` | Báo "Email không đúng định dạng"; không tạo tài khoản. |
| **TC_UC1.5_07** | Email dài 256 ký tự (max+) | R5 – X1 max+ | Như TC_UC1.5_02. | Email: `E(60)` (256 ký tự) | Báo "Email không được vượt quá 255 ký tự"; không tạo tài khoản. |
| **TC_UC1.5_08** | Email trùng email đã có | R6 – X1-N4 | Như TC_UC1.5_02. | Email: `binh.tt@tlu.edu.vn` | Báo "Email đã tồn tại"; không tạo tài khoản, tài khoản `cb002` không đổi. |
| **TC_UC1.5_09** | Email trùng nhưng khác chữ hoa / thường | R6 – X1-N5 | Như TC_UC1.5_02. | Email: `Binh.TT@tlu.edu.vn` | Như TC_UC1.5_08. |
| **TC_UC1.5_10** | Hồ sơ nhân sự không tồn tại | R7 – X2-N2 | Như TC_UC1.5_02 (gõ mã hồ sơ vào ô tìm kiếm). | Hồ sơ: `CB998` | Báo "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"; không tạo tài khoản. |
| **TC_UC1.5_11** | Hồ sơ đã có tài khoản | R7 – X2-N3 | Như TC_UC1.5_02. | Hồ sơ: `CB004 - Phạm Thị Dung` | Như TC_UC1.5_10; hồ sơ `CB004` vẫn chỉ liên kết tài khoản `cb004`. |
| **TC_UC1.5_12** | Gửi email mật khẩu tạm thời thất bại | R8 | Tiền đề: tắt dịch vụ gửi thư trên môi trường kiểm thử.<br>1–3. Như TC_UC1.5_02 với dữ liệu chuẩn. | Dữ liệu chuẩn | Báo "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau."; tài khoản `cb010` vẫn được lưu và liên kết hồ sơ `CB010`; không có email gửi đi. |
| **TC_UC1.5_13** | Thêm thành công – giá trị danh nghĩa | R9 – nom | 1–3. Như TC_UC1.5_02 với dữ liệu chuẩn.<br>4. Kiểm tra hộp thư của Email. | Email: `long.dv@tlu.edu.vn` (18 ký tự), Hồ sơ `CB010`, Vai trò `Cán bộ nhân sự` | Báo "Tạo tài khoản thành công"; tài khoản `cb010` hiện trong danh sách, trạng thái khởi tạo "Đang hoạt động", vai trò Cán bộ nhân sự, liên kết hồ sơ `CB010`; ghi lịch sử; hộp thư nhận email chứa mật khẩu tạm thời. |
| **TC_UC1.5_14** | Email dài 254 ký tự (max-) | R9 – X1 max- | Như TC_UC1.5_13. | Email: `E(58)` (254 ký tự), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu đủ 254 ký tự (không bị cắt). |
| **TC_UC1.5_15** | Email dài 255 ký tự (max) | R9 – X1 max | Như TC_UC1.5_13. | Email: `E(59)` (255 ký tự), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu đủ 255 ký tự (không bị cắt). |
| **TC_UC1.5_16** | Email có khoảng trắng đầu/cuối và chữ hoa | R9 – X1-V1 (chuẩn hóa) | Như TC_UC1.5_13. | Email: `"  Long.DV@TLU.edu.vn "` (2 khoảng trắng đầu, 1 khoảng trắng cuối), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu là `long.dv@tlu.edu.vn` (đã bỏ khoảng trắng, chữ thường); email mật khẩu gửi tới `long.dv@tlu.edu.vn`. |
| **TC_UC1.5_17** | Email chỉ gồm khoảng trắng | R2 – X1-N3 | Như TC_UC1.5_02. | Email: `"   "` (3 khoảng trắng) | Báo "Vui lòng nhập Email"; không tạo tài khoản. |
| **TC_UC1.5_18** | Hai trường sai cùng lúc – chỉ báo lỗi đầu tiên | R2 – RB2 | 1. Nhấn "Thêm mới người dùng".<br>2. Để trống Email, chọn Hồ sơ `CB010`, không chọn Vai trò.<br>3. Nhấn "Lưu". | Email: *(trống)*, Hồ sơ: `CB010 - Đỗ Văn Long`, Vai trò: *(chưa chọn)* | Chỉ báo "Vui lòng nhập Email" (không báo "Vui lòng chọn vai trò"); biểu mẫu vẫn giữ Hồ sơ `CB010` đã chọn; không tạo tài khoản. |
| **TC_UC1.5_19** | Email chứa khoảng trắng ở giữa | R5 – X1-N6 | Như TC_UC1.5_02. | Email: `"long dv@tlu.edu.vn"` | Báo "Email không đúng định dạng"; không tạo tài khoản. |
| **TC_UC1.5_20** | Email chứa hai dấu chấm liên tiếp | R5 – X1-N7 | Như TC_UC1.5_02. | Email: `"long..dv@tlu.edu.vn"` | Báo "Email không đúng định dạng"; không tạo tài khoản. |
| **TC_UC1.5_21** | Hồ sơ nhân sự đã thôi việc | R7 – X2-N4 | Như TC_UC1.5_02. | Hồ sơ: `CB2025108 - Nguyễn Văn Nghỉ` (`Đã thôi việc`) | Báo "Không thể tạo tài khoản cho nhân sự đã thôi việc"; không tạo tài khoản. |
| **TC_UC1.5_22** | Mã cán bộ trùng tên đăng nhập đã có | R7 – X2-N5 | Như TC_UC1.5_02. | Hồ sơ: `CB016 - Trần Minh Hải` (`userId` rỗng, đã có `username = "cb016"`) | Báo "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác"; không tạo tài khoản. |


**1.6. Use Case: Ghi nhận đánh giá cho nhân sự**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.6: GHI NHẬN ĐÁNH GIÁ CHO NHÂN SỰ

**a) Mục đích và phạm vi**

- *Mục đích:* ghi nhận các quyết định khen thưởng hoặc kỷ luật đối với nhân sự đang làm việc, lưu vào hồ sơ cá nhân để phục vụ tra cứu, xét chế độ đãi ngộ và theo dõi lịch sử thay đổi.
- *Người dùng:* Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần ghi nhận **một** bản đánh giá (Khen thưởng hoặc Kỷ luật) cho **một** nhân sự chưa thôi việc. Hình thức biểu mẫu rẽ nhánh theo loại đánh giá: Khen thưởng yêu cầu thông tin quyết định và tùy chọn số tiền thưởng; Kỷ luật yêu cầu lý do và hình thức xử lý (không có số quyết định hay tiền thưởng).
- *Cách dùng:* chọn chức năng "Thêm đánh giá khen thưởng hoặc kỷ luật" → nhập Mã nhân sự, chọn Loại đánh giá (Khen thưởng / Kỷ luật) → nhấn "Tiếp tục" (hoặc "Hủy") → nhập biểu mẫu tương ứng → nhấn "Lưu" (hoặc "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- |
| X1 | Mã nhân sự | Chuỗi ký tự (bỏ khoảng trắng đầu/cuối) | Có | (1) Mã của một hồ sơ nhân sự đã có trong CSDL.<br>(2) Trạng thái làm việc khác `"Đã thôi việc"`. | Trống: "Vui lòng nhập mã nhân sự"; không tồn tại: "Không tìm thấy nhân sự"; đã thôi việc: "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." |
| X2 | Loại đánh giá | Nút chọn (mặc định Khen thưởng) | Có | (1) Một trong 2 giá trị: `Khen thưởng`, `Kỷ luật`.<br>(2) Quyết định nhóm trường hiển thị và luồng kiểm tra trên biểu mẫu (RB3). | – |
| X3 | Tên đánh giá (Tên khen thưởng / Tên kỷ luật) | Chuỗi ký tự (bỏ khoảng trắng đầu/cuối) | Có | (1) Chuỗi có ít nhất một ký tự khác khoảng trắng *(giả định)*.<br>(2) `1 ≤ độ dài ≤ 255` ký tự (sau khi bỏ khoảng trắng đầu/cuối). | Trống hoặc chỉ khoảng trắng: "Tên khen thưởng không được để trống" / "Tên kỷ luật không được để trống"; quá dài: "Tên đánh giá không được vượt quá 255 ký tự" *(giả định)* |
| X4 | Ngày quyết định | Ngày `dd/mm/yyyy` | Có | (1) Đúng định dạng `dd/mm/yyyy` và là ngày có thật trên lịch (gồm quy tắc năm nhuận).<br>(2) `Ngày tuyển dụng nhân sự X1 ≤ Ngày quyết định ≤ hôm nay` *(giả định nghiệp vụ: không trước ngày tuyển dụng và không ở tương lai)*. | Trống: "Ngày quyết định không được để trống"; không có thật / sai định dạng: "Ngày quyết định không hợp lệ"; trước ngày tuyển dụng: "Ngày quyết định không được trước ngày tuyển dụng của nhân sự"; sau hôm nay: "Ngày quyết định không được sau ngày hiện tại" |
| X5 | Số quyết định | Chuỗi ký tự (bỏ khoảng trắng đầu/cuối) | Có (chỉ khi X2 = `Khen thưởng`) | (1) Chuỗi có ít nhất một ký tự khác khoảng trắng.<br>(2) Duy nhất trong **cùng năm của X4** đối với **cùng nhân sự X1** (nhân sự khác hoặc năm khác được phép trùng).<br>(3) `1 ≤ độ dài ≤ 50` ký tự. | Trống: "Số quyết định không được để trống"; quá dài: "Số quyết định không được vượt quá 50 ký tự"; trùng cùng nhân sự trong cùng năm: `Số quyết định "<X5>" đã tồn tại trong năm <năm>. Vui lòng sử dụng số quyết định khác.` |
| X6 | Số tiền thưởng | Chuỗi số thực không âm | Không (chỉ khi X2 = `Khen thưởng`) | (1) Để trống hoặc chuỗi số thực hợp lệ, tối đa 2 chữ số thập phân.<br>(2) Nếu `Loại khen thưởng` (X7) = `"Khen thưởng tinh thần"` thì phải để trống hoặc `= 0` *(giả định nghiệp vụ)*.<br>(3) `Số tiền thưởng ≥ 0` (cận trên mở). | Sai định dạng / âm / quá 2 chữ số thập phân: "Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân"; vi phạm loại tinh thần: "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0" |
| X7 | Loại & mô tả bắt buộc theo nhóm | Chuỗi ký tự (bỏ khoảng trắng đầu/cuối) | Có | (1) Khen thưởng: đủ `Loại khen thưởng` (ví dụ `"Khen thưởng vật chất"`, `"Khen thưởng tinh thần"`) và `Nội dung`.<br>(2) Kỷ luật: đủ `Loại kỷ luật`, `Lý do` và `Hình thức xử lý`.<br>(3) `1 ≤ độ dài ≤ 255` ký tự với Loại và Hình thức xử lý; Nội dung/Lý do không rỗng. | Thiếu trường nào báo đúng thông báo `"<Tên trường> không được để trống"`; Loại / Hình thức xử lý quá 255 ký tự: `"<Tên trường> không được vượt quá 255 ký tự"` *(giả định)* |
| X8 | Cài đặt hiển thị | 2 hộp chọn (`Hiển thị với Cán bộ/Giảng viên`, `Hiển thị với Phòng TCKT`) | Không | (1) Hai hộp chọn Đúng / Sai (mặc định đều Đúng), quyết định quyền xem của nhân sự và Phòng TCKT. | – |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 → biểu mẫu chi tiết | Khi nhấn "Tiếp tục" ở bước tra cứu, kiểm tra X1 (trống → tồn tại → chưa `"Đã thôi việc"`). X1 không hợp lệ thì chặn lại, không mở biểu mẫu chi tiết. |
| RB2 | Nút "Hủy" | Nhấn "Hủy" ở bước tra cứu hoặc trên biểu mẫu chi tiết thì đóng hộp thoại, không kiểm tra tiếp, không lưu. |
| RB3 | X2 → X3, X5, X6, X7 | Khi nhấn "Lưu", nếu `X2 = "Kỷ luật"` thì hệ thống chỉ kiểm tra X3, X4 và nhóm X7 (Loại, Lý do, Hình thức xử lý); nếu `X2 = "Khen thưởng"` thì kiểm tra X7 (Loại khen thưởng, Nội dung), X3, X4, X5 (độ dài), X6; báo lỗi ở **trường sai đầu tiên** *(giả định)*, giữ dữ liệu đã nhập. |
| RB4 | X4 ↔ X1 (nghiệp vụ) | Ngày quyết định phải nằm trong `[Ngày tuyển dụng của nhân sự X1 .. hôm nay]` *(giả định)*; kiểm tra ngay ở bước xác thực biểu mẫu. |
| RB5 | X6 ↔ X7 (nghiệp vụ) | Nếu `Loại khen thưởng = "Khen thưởng tinh thần"` thì `X6` không được lớn hơn 0 *(giả định)*. |
| RB6 | X1, X4, X5 ↔ CSDL | Chỉ khi biểu mẫu Khen thưởng hợp lệ hết, hệ thống mới tra CSDL xem `X5` đã tồn tại cho nhân sự `X1` trong cùng năm của `X4` chưa (khen thưởng tập thể cho nhân sự khác hoặc quyết định ở năm khác vẫn hợp lệ). |
| RB7 | Lưu ↔ lịch sử | Lưu thành công ghi đồng thời bản ghi đánh giá và 1 dòng `CREATE` vào bảng lịch sử thay đổi. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| X1 hợp lệ, `X2 = Khen thưởng`, mọi trường hợp lệ, chưa trùng QĐ cùng năm | "Ghi nhận khen thưởng thành công"; bản đánh giá hiện trên hồ sơ | Thêm 1 bản ghi khen thưởng (đủ tên, số QĐ, ngày QĐ, tiền thưởng, cài đặt hiển thị) và 1 dòng lịch sử |
| X1 hợp lệ, `X2 = Kỷ luật`, mọi trường hợp lệ | "Ghi nhận kỷ luật thành công"; bản đánh giá hiện trên hồ sơ | Thêm 1 bản ghi kỷ luật (chỉ lưu các trường kỷ luật, các cột khen thưởng để trống) và 1 dòng lịch sử |
| X1 trống / không tồn tại / đã thôi việc | Thông báo tương ứng (bảng b); không mở biểu mẫu chi tiết | Không thay đổi |
| Nhấn "Hủy" | Đóng hộp thoại | Không thay đổi |
| Thiếu / sai định dạng / quá độ dài trường ở X3, X4, X5, X6, X7 | Thông báo của trường sai đầu tiên; quay lại biểu mẫu | Không thay đổi |
| Trùng Số QĐ cùng nhân sự cùng năm | `Số quyết định "<X5>" đã tồn tại trong năm <năm>. Vui lòng sử dụng số quyết định khác.` | Không thay đổi |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.6: GHI NHẬN ĐÁNH GIÁ CHO NHÂN SỰ

*Phương pháp:* thực hiện theo trình tự từng biến `X1..X8` của bảng đặc tả. Với mỗi biến: (1) ánh xạ từng ràng buộc sang kỹ thuật kiểm thử phù hợp và lý do lựa chọn; (2) gộp các ràng buộc nội dung/trạng thái thành **phân vùng tương đương** rời nhau; (3) **phân tích giá trị biên** (cho độ dài, ngày tháng, tiền tệ); (4) lập **bảng quyết định của biến** kết hợp vùng và biên để chốt số giá trị kiểm thử của biến. Sau khi xét hết các biến, đánh giá **sơ đồ chuyển trạng thái**, lập **bảng quyết định cho toàn bộ chức năng** (theo thứ tự RB1–RB6) và suy ra **bảng ca kiểm thử**.

*Quy ước ngày:* ngày chạy mẫu là `09/10/2026`. Các mốc gắn với "hôm nay" (`08/10`, `09/10`, `10/10/2026`) dịch theo ngày chạy thực tế; các mốc cố định (ngày tuyển dụng `01/09/2020`, `29/02/2024`, `29/02/2026`) giữ nguyên.

**a) Xét biến X1 – Mã nhân sự**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1)–(2) tồn tại trong CSDL, khác `"Đã thôi việc"` | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Mã nhân sự và trạng thái làm việc là tập rời rạc, không có thứ tự để lấy biên; tách thành 1 vùng hợp lệ (`X1-V1`) và 3 vùng lỗi (`X1-N1..N3`). |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1), (2) | X1-V1 | Tồn tại trong CSDL, chưa thôi việc | Có | `CB2026001` (tuyển dụng `01/09/2020`) | Mở biểu mẫu chi tiết |
| Bắt buộc (`Có`) | X1-N1 | Để trống hoặc chỉ khoảng trắng | Không | *(trống)* | "Vui lòng nhập mã nhân sự" |
| (1) Tồn tại CSDL | X1-N2 | Có dữ liệu nhưng không có trong CSDL | Không | `CB999999` | "Không tìm thấy nhân sự" |
| (2) Khác `"Đã thôi việc"` | X1-N3 | Có trong CSDL nhưng `"Đã thôi việc"` | Không | `CB2025108` | "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." |

*Giá trị biên:* không áp dụng (mã định danh, không có thứ tự).

*Bảng quyết định của biến X1:* **C1** Có dữ liệu (không thuộc X1-N1); **C2** Tồn tại trong CSDL; **C3** Khác `"Đã thôi việc"`.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| **C1:** Có dữ liệu | F | T | T | T |
| **C2:** Tồn tại trong CSDL | – | F | T | T |
| **C3:** Khác `"Đã thôi việc"` | – | – | F | T |
| **A1:** "Vui lòng nhập mã nhân sự" | X | | | |
| **A2:** "Không tìm thấy nhân sự" | | X | | |
| **A3:** "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." | | | X | |
| **A4:** Nhân sự hợp lệ, mở biểu mẫu | | | | X |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³. *Chốt biến X1:* 4 vùng, 4 luật → **4 giá trị kiểm thử** (1 hợp lệ ở R4, 3 không hợp lệ ở R1–R3).

**b) Xét biến X2 – Loại đánh giá**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1)–(2) chọn `Khen thưởng` / `Kỷ luật`, quyết định nhóm trường | **Phân vùng tương đương** + **Bảng quyết định** | Chỉ có 2 giá trị rời rạc (`X2-V1`, `X2-V2`), đồng thời là điều kiện rẽ nhánh `C3` trong bảng quyết định toàn chức năng. |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1), (2) | X2-V1 | Loại `Khen thưởng` | Có | `Khen thưởng` | Mở nhánh biểu mẫu Khen thưởng (RB3) |
| Bắt buộc, (1), (2) | X2-V2 | Loại `Kỷ luật` | Có | `Kỷ luật` | Mở nhánh biểu mẫu Kỷ luật (RB3) |

*Giá trị biên:* không áp dụng (tập 2 giá trị rời rạc).

*Bảng quyết định của biến X2:* **C1** `X2 = "Khen thưởng"`.

| Điều kiện / Hành động | R1 | R2 |
| :--- | :---: | :---: |
| **C1:** `X2 = "Khen thưởng"` | T | F |
| **A1:** Mở nhánh Khen thưởng | X | |
| **A2:** Mở nhánh Kỷ luật | | X |

*Kiểm tra đầy đủ:* 1 + 1 = 2 = 2¹. *Chốt biến X2:* 2 vùng, 2 luật → **2 giá trị hợp lệ**.

**c) Xét biến X3 – Tên đánh giá**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) có ký tự khác khoảng trắng | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Chia vùng hợp lệ/trống (`X3-V1`, `X3-N1`), bổ sung chuỗi chỉ khoảng trắng (`X3-N2`) vì dễ sót sau khi bỏ khoảng trắng đầu/cuối. |
| (2) Độ dài `1..255` ký tự | **Phân tích giá trị biên** (biên hai phía) | Khoảng đóng có thứ tự, dễ nhầm `≤`/`<` hoặc cắt chuỗi (`min, min+, nom, max-, max, max+`; `min- = 0` trùng `X3-N1`). |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X3-V1 | Có ít nhất một ký tự khác khoảng trắng | Có | `T×128` (128 ký tự) | Hợp lệ |
| Bắt buộc (`Có`) | X3-N1 | Để trống | Không | *(trống)* | "Tên khen thưởng không được để trống" / "Tên kỷ luật không được để trống" |
| (1) Khác khoảng trắng | X3-N2 | Chỉ gồm khoảng trắng | Không | `"   "` | "Tên khen thưởng không được để trống" |

*Giá trị biên – Ràng buộc (2) Độ dài `1..255` ký tự* (áp dụng cho X3-V1; `min- = 0` trùng X3-N1):

| min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 1 (`"A"`) | 2 (`"AB"`) | 128 (`T×128`) | 254 (`T×254`) | 255 (`T×255`) | 256 (`T×256`) |

*Bảng quyết định của biến X3 (kết hợp vùng và biên):* **C1** Có ký tự khác khoảng trắng (không thuộc X3-N1, N2); **C2** `độ dài ≤ 255`.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Có ký tự khác khoảng trắng | F | T | T |
| **C2:** `độ dài ≤ 255` | – | F | T |
| **A1:** Báo lỗi để trống Tên đánh giá | X | | |
| **A2:** Báo lỗi vượt quá 255 ký tự | | X | |
| **A3:** Tên đánh giá hợp lệ | | | X |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2². *Chốt biến X3:* 3 vùng, 6 giá trị biên (`min-` trùng X3-N1), 3 luật → **8 giá trị kiểm thử** (R1: 2 là X3-N1, N2; R2: 1 là `max+ = 256`; R3: 5 là `min, min+, nom, max-, max`; ngoài ra X3-N1 được thử thêm ở nhánh Kỷ luật để kiểm tra thông báo riêng).

**d) Xét biến X4 – Ngày quyết định**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) định dạng `dd/mm/yyyy`, ngày có thật (gồm năm nhuận) | **Phân vùng tương đương** + **Giá trị đặc biệt** | Tách trống (`X4-N1`), sai/không có thật (`X4-N2`); chọn cặp `29/02/2024` và `29/02/2026` để kiểm tra logic năm nhuận. |
| (2) Khoảng `[Ngày tuyển dụng X1 .. hôm nay]` (RB4) | **Phân tích giá trị biên** (biên hai phía) | Miền ngày liên tục, dễ lệch `±1` ngày tại hai đầu (`min-` trước tuyển dụng, `min..max`, `max+` sau hôm nay). |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X4-V1 | Đúng định dạng `dd/mm/yyyy`, ngày có thật | Có | `15/05/2026`; `29/02/2024` *(giá trị đặc biệt năm nhuận)* | Hợp lệ (nếu trong khoảng ngày) |
| Bắt buộc (`Có`) | X4-N1 | Để trống | Không | *(trống)* | "Ngày quyết định không được để trống" |
| (1) Định dạng & ngày có thật | X4-N2 | Sai định dạng hoặc ngày không có thật | Không | `31/02/2026`; `29/02/2026` *(năm không nhuận)* | "Ngày quyết định không hợp lệ" |

*Giá trị biên – Ràng buộc (2) Khoảng `[Ngày tuyển dụng X1 .. hôm nay]`* (`[01/09/2020 .. 09/10/2026]`, bước 1 ngày; chọn `nom = 15/05/2026` thay cho điểm giữa `20/09/2023` để khớp năm `2026` của bộ chuẩn Số QĐ):

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `31/08/2020` | `01/09/2020` | `02/09/2020` | `15/05/2026` | `08/10/2026` | `09/10/2026` | `10/10/2026` |

*Bảng quyết định của biến X4 (kết hợp vùng, đặc biệt và biên):* **C1** Có nhập (không thuộc X4-N1); **C2** Đúng định dạng & ngày có thật (không thuộc X4-N2); **C3** `≥ Ngày tuyển dụng X1`; **C4** `≤ hôm nay`.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **C1:** Có nhập | F | T | T | T | T |
| **C2:** Đúng định dạng & ngày có thật | – | F | T | T | T |
| **C3:** `≥ Ngày tuyển dụng X1` | – | – | F | T | T |
| **C4:** `≤ hôm nay` | – | – | – | F | T |
| **A1:** "Ngày quyết định không được để trống" | X | | | | |
| **A2:** "Ngày quyết định không hợp lệ" | | X | | | |
| **A3:** Báo lỗi trước ngày tuyển dụng | | | X | | |
| **A4:** Báo lỗi lớn hơn ngày hiện tại | | | | X | |
| **A5:** Ngày quyết định hợp lệ | | | | | X |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴. *Chốt biến X4:* 3 vùng, 7 giá trị biên + cặp đặc biệt `29/02`, 5 luật → **11 giá trị kiểm thử** (R1: 1 là X4-N1; R2: 2 là `31/02/2026`, `29/02/2026`; R3: 1 là `min-`; R4: 1 là `max+`; R5: 6 là `min, min+, nom, max-, max, 29/02/2024`).

**e) Xét biến X5 – Số quyết định (khi X2 = Khen thưởng)**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (khi Khen thưởng), (1) không rỗng, (2) duy nhất theo `(X1, năm(X4))` (RB6) | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Chia riêng 2 chiều của điều kiện duy nhất: cùng người khác năm (`X5-V2`), khác người cùng năm (`X5-V3`), trùng cả hai (`X5-N2`), cùng trống / `"   "` (`X5-N1`). |
| (3) Độ dài `1..50` ký tự | **Phân tích giá trị biên** (biên hai phía) | Kiểm tra hai đầu khoảng độ dài (`min..max`, `max+`; `min- = 0` trùng `X5-N1`). |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1), (2) | X5-V1 | Có dữ liệu, chưa tồn tại trong CSDL | Có | `1020/QĐ-ĐHTL-TCCB-KT-2026` (25 ký tự) | Hợp lệ |
| (2) Duy nhất `(X1, năm)` | X5-V2 | Trùng số QĐ của **cùng nhân sự `X1`** nhưng **khác năm** | Có | `010/QĐ-KT-2025` (đã dùng năm 2025 cho `CB2026001`) | Hợp lệ |
| (2) Duy nhất `(X1, năm)` | X5-V3 | Trùng số QĐ cùng năm `2026` nhưng của **nhân sự khác** | Có | `200/QĐ-KT-2026` (đã dùng cho `CB2026002`) | Hợp lệ |
| Bắt buộc, (1) | X5-N1 | Để trống hoặc chỉ khoảng trắng | Không | *(trống)*; `"   "` *(bổ sung theo kinh nghiệm)* | "Số quyết định không được để trống" |
| (2) Duy nhất `(X1, năm)` | X5-N2 | Trùng số QĐ của **cùng nhân sự `X1` trong cùng năm của `X4`** | Không | `099/QĐ-KT-2026` (đã dùng năm 2026 cho `CB2026001`) | `Số quyết định "<X5>" đã tồn tại trong năm 2026...` |

*Giá trị biên – Ràng buộc (3) Độ dài `1..50` ký tự* (áp dụng cho X5-V1; `min- = 0` trùng X5-N1; `max-..max+` nối `X` vào `nom`):

| min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 1 (`"1"`) | 2 (`"12"`) | 25 (`1020/QĐ-ĐHTL-TCCB-KT-2026`) | 49 (`nom + X×24`) | 50 (`nom + X×25`) | 51 (`nom + X×26`) |

*Bảng quyết định của biến X5 (kết hợp vùng và biên):* **C1** Có dữ liệu khác khoảng trắng (không thuộc X5-N1); **C2** `độ dài ≤ 50`; **C3** Chưa trùng `(X1, X5, năm(X4))` trong CSDL.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| **C1:** Có dữ liệu | F | T | T | T |
| **C2:** `độ dài ≤ 50` | – | F | T | T |
| **C3:** Chưa trùng CSDL theo `(X1, năm)` | – | – | F | T |
| **A1:** "Số quyết định không được để trống" | X | | | |
| **A2:** "Số quyết định không được vượt quá 50 ký tự" | | X | | |
| **A3:** Báo trùng Số QĐ trong năm | | | X | |
| **A4:** Số quyết định hợp lệ | | | | X |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³. *Chốt biến X5:* 5 vùng, 6 giá trị biên (`min-` trùng X5-N1), 4 luật → **11 giá trị kiểm thử** (R1: 2 là trống và `"   "`; R2: 1 là `max+ = 51`; R3: 1 là `X5-N2`; R4: 7 gồm `min, min+, nom, max-, max`, `X5-V2`, `X5-V3`).

**f) Xét biến X6 – Số tiền thưởng (khi X2 = Khen thưởng)**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Không bắt buộc, (1) số thực ≤ 2 chữ số thập phân | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Tách bỏ trống (`X6-V1`), hợp lệ (`X6-V2`), sai định dạng quá 2 thập phân và không phải số (`X6-N1`). |
| (2) `Khen thưởng tinh thần` thì `= 0` hoặc trống (RB5) và (3) `≥ 0` | **Phân tích giá trị biên** (một phía dưới + biên RB5) | Cận dưới `≥ 0` bước `0.01` lấy `min-, min, min+, nom` (cận trên là biên mở); riêng RB5 thu khoảng về `[0..0]` nên lấy biên `0` và `0.01`. |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Không bắt buộc, (1) | X6-V1 | Để trống | Có | *(trống)* | Hợp lệ |
| (1), (2), (3) | X6-V2 | Số không âm, tối đa 2 chữ số thập phân | Có | `1500000.50`; `0` kèm `"Khen thưởng tinh thần"` *(biên RB5)* | Hợp lệ |
| (1) Định dạng `≤ 2` thập phân | X6-N1 | Sai định dạng: quá 2 chữ số thập phân hoặc không phải số | Không | `1000.123`; `abc` *(tách 2 dạng lỗi theo kinh nghiệm)* | "Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân" |
| (2) Khen thưởng tinh thần | X6-N2 | Số dương nhưng `Loại = "Khen thưởng tinh thần"` (vi phạm RB5) | Không | `500000`; `0.01` *(biên RB5)* | "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0" |

*Giá trị biên:*
- *Ràng buộc (3) – Số tiền thưởng `≥ 0`* (cận dưới một phía, bước `0.01`; cận trên là **biên mở** vì đặc tả không giới hạn giá trị tối đa):

| min- | min | min+ | nom |
| :---: | :---: | :---: | :---: |
| `-0.01` | `0` | `0.01` | `1500000.50` |

- *Ràng buộc (2) – `Loại = "Khen thưởng tinh thần"` thì `= 0` hoặc trống* (khoảng hợp lệ thu về `[0 .. 0]`):

| max (hợp lệ) | max+ (vi phạm RB5) |
| :---: | :---: |
| `0` | `0.01` |

*Bảng quyết định của biến X6 (kết hợp vùng và biên):* **C1** Có nhập (không thuộc X6-V1); **C2** Đúng định dạng số tối đa 2 thập phân; **C3** `≥ 0`; **C4** `Loại ≠ "Khen thưởng tinh thần"` hoặc `X6 = 0`.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **C1:** Có nhập | F | T | T | T | T |
| **C2:** Đúng định dạng `≤ 2` thập phân | – | F | T | T | T |
| **C3:** `≥ 0` | – | – | F | T | T |
| **C4:** Hợp lệ với Loại khen thưởng (RB5) | – | – | – | F | T |
| **A1:** Số tiền thưởng hợp lệ | X | | | | X |
| **A2:** Lỗi định dạng / số âm | | X | X | | |
| **A3:** Lỗi nhập tiền cho Khen thưởng tinh thần | | | | X | |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴. *Chốt biến X6:* 4 vùng, 4 giá trị biên + cặp biên RB5 (`0`, `0.01`), 5 luật → **10 giá trị kiểm thử** (R1: 1 là `X6-V1`; R2: 2 là `1000.123`, `abc`; R3: 1 là `min- = -0.01`; R4: 2 là `500000`, `0.01` với tinh thần; R5: 4 gồm `min = 0`, `min+ = 0.01`, `nom = 1500000.50`, biên RB5 `0`).

**g) Xét biến X7 – Loại & mô tả bắt buộc theo nhóm**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc theo X2, (1)–(2) đủ trường nhánh Khen thưởng / Kỷ luật | **Phân vùng tương đương** | Mỗi trường bắt buộc khi thiếu báo một thông báo riêng nên tách thành từng phân vùng lỗi độc lập (`X7-N1..N5`). |
| (3) Độ dài `1..255` của Loại và Hình thức xử lý | **Phân tích giá trị biên** (biên hai phía) | Áp dụng cho trường đại diện *Hình thức xử lý* (`min..max`, `max+`; `min- = 0` trùng `X7-N4`). |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X7-V1 | Khen thưởng vật chất (đủ Loại, Nội dung) | Có | Loại `"Khen thưởng vật chất"`, Nội dung `"Hoàn thành xuất sắc..."` | Hợp lệ |
| Bắt buộc, (1) | X7-V2 | Khen thưởng tinh thần (đủ Loại, Nội dung, X6 trống) | Có | Loại `"Khen thưởng tinh thần"`, Nội dung chuẩn | Hợp lệ |
| Bắt buộc, (2) | X7-V3 | Kỷ luật (đủ Loại, Lý do, Hình thức xử lý) | Có | Loại `"Kỷ luật hành chính"`, Lý do `"Đi muộn nhiều lần"`, Hình thức `"Khiển trách"` | Hợp lệ |
| (1) Đủ trường KT | X7-N1 | Khen thưởng thiếu Loại khen thưởng | Không | Loại: *(trống)* | "Loại khen thưởng không được để trống" |
| (1) Đủ trường KT | X7-N2 | Khen thưởng thiếu Nội dung | Không | Nội dung: *(trống)* | "Nội dung không được để trống" |
| (2) Đủ trường KL | X7-N3 | Kỷ luật thiếu Lý do | Không | Lý do: *(trống)* | "Lý do không được để trống" |
| (2) Đủ trường KL | X7-N4 | Kỷ luật thiếu Hình thức xử lý | Không | Hình thức: *(trống)* | "Hình thức xử lý không được để trống" |
| (2) Đủ trường KL | X7-N5 | Kỷ luật thiếu Loại kỷ luật | Không | Loại kỷ luật: *(trống)* | "Loại kỷ luật không được để trống" |

*Giá trị biên – Ràng buộc (3) Độ dài `1..255` của Loại và Hình thức xử lý* (lấy *Hình thức xử lý* làm đại diện từ vùng `X7-V3`; riêng `min- = 0` trùng X7-N4):

| min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 1 (`"K"`) | 2 (`"KT"`) | 11 (`"Khiển trách"`) | 254 (`H×254`) | 255 (`H×255`) | 256 (`H×256`) |

*Bảng quyết định của biến X7 (kết hợp nhánh X2, vùng và biên):* **C1** `X2 = "Khen thưởng"`; **C2** Đủ trường bắt buộc nhóm tương ứng & độ dài `≤ 255`.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| **C1:** `X2 = "Khen thưởng"` | T | T | F | F |
| **C2:** Đủ trường & `độ dài ≤ 255` | T | F | T | F |
| **A1:** Nhóm trường Khen thưởng hợp lệ | X | | | |
| **A2:** Báo lỗi thiếu trường Khen thưởng | | X | | |
| **A3:** Nhóm trường Kỷ luật hợp lệ | | | X | |
| **A4:** Báo lỗi thiếu / quá 255 ký tự trường Kỷ luật | | | | X |

*Kiểm tra đầy đủ:* 1 + 1 + 1 + 1 = 4 = 2². *Chốt biến X7:* 8 vùng, 6 giá trị biên (`min-` trùng X7-N4), 4 luật → **13 giá trị kiểm thử** (R1: 2 là X7-V1, V2; R2: 2 là X7-N1, N2; R3: 5 gồm `min, min+, nom, max-, max` của Hình thức xử lý; R4: 4 gồm X7-N3, N4, N5 và `max+ = 256`).

**h) Xét biến X8 – Cài đặt hiển thị**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Không bắt buộc, (1) 2 hộp chọn Boolean | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Kiểu Boolean chỉ có Đúng/Sai, không có miền liên tục; lấy hai tổ hợp đối lập (`X8-V1`, `X8-V2`). |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1) 2 hộp chọn | X8-V1 | 2 hộp chọn đều Đúng (mặc định) | Có | Đúng / Đúng | Lưu `visibleToEmployee = true`, `visibleToTckt = true` |
| (1) 2 hộp chọn | X8-V2 | 2 hộp chọn đều Sai (bỏ tích cả hai) | Có | Sai / Sai | Lưu `visibleToEmployee = false`, `visibleToTckt = false` |

*Giá trị biên:* không áp dụng (kiểu Boolean).

*Bảng quyết định của biến X8:* **C1** Cả hai hộp chọn đều được chọn (Đúng).

| Điều kiện / Hành động | R1 | R2 |
| :--- | :---: | :---: |
| **C1:** Cả 2 hộp chọn Đúng | T | F |
| **A1:** Lưu hiển thị `true / true` | X | |
| **A2:** Lưu ẩn `false / false` | | X |

*Kiểm tra đầy đủ:* 1 + 1 = 2 = 2¹. *Chốt biến X8:* 2 vùng Boolean, 2 luật → **2 giá trị hợp lệ**.

**i) Sơ đồ chuyển trạng thái**

Không áp dụng cho chức năng này: Use Case chỉ tạo mới một bản đánh giá cho nhân sự, không thực hiện chuỗi chuyển trạng thái của bản đánh giá hay làm đổi trạng thái công tác của nhân sự.

**j) Bảng quyết định cho toàn bộ chức năng**

*Ánh xạ ràng buộc toàn chức năng (Đặc tả c):* Các quy tắc liên trường `RB1–RB7` (kiểm tra X1 trước khi mở biểu mẫu, nút Hủy, rẽ nhánh và thứ tự kiểm tra theo `X2`, giới hạn Ngày QĐ theo ngày tuyển dụng X1, ràng buộc Tiền thưởng tinh thần, duy nhất Số QĐ theo `(X1, năm)` và ẩn/hiện trường trên giao diện) được mô hình hóa bằng **Bảng quyết định** ($2^9$). Thứ tự điều kiện tách theo `C3` (`X2`) đúng với RB3: nhánh Kỷ luật (`C3 = F`) kiểm tra `C5 (X3) → C6 (X4) → C4 (X7)`; nhánh Khen thưởng (`C3 = T`) kiểm tra `C4 (X7) → C5 (X3) → C6 (X4) → C7 (X5 độ dài) → C8 (X6) → C9 (X5 trùng CSDL)`.

- **C1:** X1 hợp lệ. **C2:** Nhấn "Lưu" (không "Hủy" ở tra cứu hoặc biểu mẫu). **C3:** `X2 = "Khen thưởng"`. **C4:** Đủ trường nhóm X7 và đúng độ dài. **C5:** Tên X3 hợp lệ. **C6:** Ngày QĐ X4 hợp lệ. **C7:** Số QĐ X5 có dữ liệu và độ dài `1..50`. **C8:** Số tiền X6 hợp lệ (định dạng & RB5). **C9:** Số QĐ X5 chưa trùng `(X1, X5, năm(X4))` trong CSDL.
- **A1:** Báo lỗi X1. **A2:** Đóng hộp thoại, không lưu. **A3:** Báo lỗi Tên X3. **A4:** Báo lỗi Ngày QĐ X4. **A5:** Báo lỗi thiếu / quá dài trường Kỷ luật (X7). **A6:** "Ghi nhận kỷ luật thành công". **A7:** Báo lỗi thiếu trường Khen thưởng (X7). **A8:** Báo lỗi Số QĐ X5 (trống / quá 50 ký tự). **A9:** Báo lỗi Số tiền X6. **A10:** Báo trùng Số QĐ trong năm. **A11:** "Ghi nhận khen thưởng thành công".

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 | R11 | R12 | R13 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **C1:** X1 hợp lệ | F | T | T | T | T | T | T | T | T | T | T | T | T |
| **C2:** Nhấn "Lưu" (không "Hủy") | – | F | T | T | T | T | T | T | T | T | T | T | T |
| **C3:** `X2 = "Khen thưởng"` | – | – | F | F | F | F | T | T | T | T | T | T | T |
| **C4:** Đủ & đúng độ dài X7 | – | – | – | – | F | T | F | T | T | T | T | T | T |
| **C5:** Tên X3 hợp lệ | – | – | F | T | T | T | – | F | T | T | T | T | T |
| **C6:** Ngày QĐ X4 hợp lệ | – | – | – | F | T | T | – | – | F | T | T | T | T |
| **C7:** Số QĐ X5 `1..50` ký tự | – | – | – | – | – | – | – | – | – | F | T | T | T |
| **C8:** Số tiền X6 hợp lệ | – | – | – | – | – | – | – | – | – | – | F | T | T |
| **C9:** Số QĐ X5 chưa trùng CSDL | – | – | – | – | – | – | – | – | – | – | – | F | T |
| **A1:** Báo lỗi X1 | X | | | | | | | | | | | | |
| **A2:** Đóng hộp thoại, không lưu | | X | | | | | | | | | | | |
| **A3:** Báo lỗi Tên X3 | | | X | | | | | X | | | | | |
| **A4:** Báo lỗi Ngày QĐ X4 | | | | X | | | | | X | | | | |
| **A5:** Báo lỗi X7 (Kỷ luật) | | | | | X | | | | | | | | |
| **A6:** "Ghi nhận kỷ luật thành công" | | | | | | X | | | | | | | |
| **A7:** Báo lỗi X7 (Khen thưởng) | | | | | | | X | | | | | | |
| **A8:** Báo lỗi Số QĐ X5 (độ dài/trống) | | | | | | | | | | X | | | |
| **A9:** Báo lỗi Số tiền X6 | | | | | | | | | | | X | | |
| **A10:** Báo trùng Số QĐ trong năm | | | | | | | | | | | | X | |
| **A11:** "Ghi nhận khen thưởng thành công" | | | | | | | | | | | | | X |

*Kiểm tra đầy đủ:* 256 + 128 + (32 + 16 + 8 + 8) + (32 + 16 + 8 + 4 + 2 + 1 + 1) = 512 = 2⁹ (đầy đủ và nhất quán).

*Phân bổ ca kiểm thử từ 13 luật (kết hợp các giá trị ở mục a–h):*
- **R1 (3 ca):** X1-N1, X1-N2, X1-N3. **R2 (2 ca):** Hủy ở tra cứu và trên biểu mẫu (RB2).
- **R3 (1 ca):** X3-N1 ở Kỷ luật. **R4 (1 ca):** X4 `max+` ở Kỷ luật (xác nhận nhánh Kỷ luật cũng kiểm tra X3, X4).
- **R5 (4 ca):** X7-N3, N4, N5 và `max+` (256). **R6 (5 ca):** Kỷ luật danh nghĩa (`X7-V3`, `X8-V2`) + 4 biên độ dài Hình thức xử lý (`min, min+, max-, max`).
- **R7 (2 ca):** X7-N1, N2. **R8 (3 ca):** X3-N1, X3-N2, X3 `max+`. **R9 (5 ca):** X4-N1, X4-N2 (`31/02/2026`, `29/02/2026`), `min-`, `max+`.
- **R10 (3 ca):** X5-N1 (trống, `"   "`), X5 `max+`. **R11 (5 ca):** X6-N1 (`1000.123`, `abc`), `min- = -0.01`, X6-N2 (`500000`, `0.01`). **R12 (1 ca):** X5-N2.
- **R13 (21 ca):** 1 ca danh nghĩa (`nom`) + 12 ca biên của 3 biến X3, X4, X5 (`4×3`, mỗi lần chỉ 1 biến chạy qua `min, min+, max-, max`) + `X5-V2`, `X5-V3` (2 ca) + `X6-V1`, `min = 0`, `min+ = 0.01` (3 ca) + `X7-V2` (1 ca) + `29/02/2024` (1 ca) + biên RB5 `0` (1 ca).
- **Tổng:** 3 + 2 + 1 + 1 + 4 + 5 + 2 + 3 + 5 + 3 + 5 + 1 + 21 = **56 ca kiểm thử**.

**k) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:*
- Đăng nhập Phòng TCCB (`tccb_user`), hôm nay `09/10/2026` (dịch `08/10`, `09/10`, `10/10/2026` theo ngày chạy thực tế). Khôi phục CSDL trước mỗi ca: `CB2026001` (đang công tác, tuyển dụng `01/09/2020`, đã có QĐ `099/QĐ-KT-2026` ngày `10/03/2026` và `010/QĐ-KT-2025` ngày `15/06/2025`); `CB2026002` (đã có QĐ `200/QĐ-KT-2026` ngày `20/04/2026`); `CB2025108` (`Đã thôi việc`).
- **Bộ chuẩn Khen thưởng:** `X1 = CB2026001`, `X2 = Khen thưởng`, Loại `"Khen thưởng vật chất"`, Tên `T×128`, Ngày QĐ `15/05/2026`, Số QĐ `1020/QĐ-ĐHTL-TCCB-KT-2026` (25 ký tự), Nội dung `"Hoàn thành xuất sắc nhiệm vụ năm học"`, Tiền thưởng `1500000.50`, Hiển thị Đúng/Đúng.
- **Bộ chuẩn Kỷ luật:** `X1 = CB2026001`, `X2 = Kỷ luật`, Loại `Kỷ luật hành chính`, Tên `Vi phạm quy chế`, Ngày QĐ `15/05/2026`, Lý do `Đi muộn nhiều lần`, Hình thức xử lý `Khiển trách`, Hiển thị Đúng/Đúng.
- Mỗi ca lỗi chỉ thay **một** giá trị so với bộ chuẩn tương ứng (`T×n`, `X×n`, `H×n` là chuỗi `n` ký tự lặp).

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.6_01** | Mã nhân sự để trống | R1 – X1-N1 | 1. Mở "Thêm đánh giá khen thưởng / kỷ luật".<br>2. Nhập Mã nhân sự như cột Dữ liệu, nhấn "Tiếp tục". | Mã nhân sự: *(trống)* | Báo "Vui lòng nhập mã nhân sự"; không mở biểu mẫu chi tiết. |
| **TC_UC1.6_02** | Mã nhân sự không tồn tại | R1 – X1-N2 | Như TC_UC1.6_01. | Mã nhân sự: `CB999999` | Báo "Không tìm thấy nhân sự"; không mở biểu mẫu chi tiết. |
| **TC_UC1.6_03** | Nhân sự đã thôi việc | R1 – X1-N3 | Như TC_UC1.6_01. | Mã nhân sự: `CB2025108` | Báo "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc."; không mở biểu mẫu chi tiết. |
| **TC_UC1.6_04** | Nhấn "Hủy" trên biểu mẫu | R2 – RB2 (biểu mẫu) | 1. Tra cứu `CB2026001`, nhấn "Tiếp tục".<br>2. Nhập bộ chuẩn.<br>3. Nhấn "Hủy". | Bộ chuẩn Khen thưởng | Đóng hộp thoại; không thêm bản đánh giá nào cho `CB2026001`. |
| **TC_UC1.6_05** | Tên khen thưởng để trống | R8 – X3-N1 | 1. Tra cứu `CB2026001` (`Khen thưởng`).<br>2. Nhập bộ chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Lưu". | Tên khen thưởng: *(trống)* | Báo "Tên khen thưởng không được để trống"; không lưu. |
| **TC_UC1.6_06** | Tên khen thưởng chỉ gồm khoảng trắng | R8 – X3-N2 | Như TC_UC1.6_05. | Tên khen thưởng: `"   "` | Báo "Tên khen thưởng không được để trống"; không lưu. |
| **TC_UC1.6_07** | Tên khen thưởng 256 ký tự (max+) | R8 – X3 max+ | Như TC_UC1.6_05. | Tên khen thưởng: `T×256` | Báo "Tên đánh giá không được vượt quá 255 ký tự"; không lưu. |
| **TC_UC1.6_08** | Ngày quyết định để trống | R9 – X4-N1 | Như TC_UC1.6_05. | Ngày quyết định: *(trống)* | Báo "Ngày quyết định không được để trống"; không lưu. |
| **TC_UC1.6_09** | Ngày quyết định không có thật | R9 – X4-N2 | Như TC_UC1.6_05. | Ngày quyết định: `31/02/2026` | Báo "Ngày quyết định không hợp lệ"; không lưu. |
| **TC_UC1.6_10** | Ngày QĐ trước ngày tuyển dụng (min-) | R9 – X4 min- | Như TC_UC1.6_05. | Ngày quyết định: `31/08/2020` (tuyển dụng `01/09/2020`) | Báo "Ngày quyết định không được trước ngày tuyển dụng của nhân sự"; không lưu. |
| **TC_UC1.6_11** | Ngày QĐ sau hôm nay (max+) | R9 – X4 max+ | Như TC_UC1.6_05. | Ngày quyết định: `10/10/2026` (hôm nay `09/10/2026`) | Báo "Ngày quyết định không được sau ngày hiện tại"; không lưu. |
| **TC_UC1.6_12** | Kỷ luật thiếu Lý do | R5 – X7-N3 | 1. Tra cứu `CB2026001`, chọn `Kỷ luật`, "Tiếp tục".<br>2. Nhập đủ Loại, Tên, Ngày QĐ, Hình thức xử lý; để trống Lý do; nhấn "Lưu". | Loại: `Kỷ luật hành chính`, Tên: `Vi phạm quy chế`, Ngày: `15/05/2026`, Lý do: *(trống)*, Hình thức: `Khiển trách` | Báo "Lý do không được để trống"; không lưu. |
| **TC_UC1.6_13** | Kỷ luật thiếu Hình thức xử lý | R5 – X7-N4 | Như TC_UC1.6_12, đủ Lý do, trống Hình thức xử lý. | Lý do: `Đi muộn nhiều lần`, Hình thức xử lý: *(trống)* | Báo "Hình thức xử lý không được để trống"; không lưu. |
| **TC_UC1.6_14** | Ghi nhận kỷ luật thành công | R6 – X2-V2, X7-V3, X8-V2 | Như TC_UC1.6_12, nhập đủ trường, bỏ tích cả 2 ô hiển thị; nhấn "Lưu". | Loại: `Kỷ luật hành chính`, Tên: `Vi phạm quy chế`, Ngày: `15/05/2026`, Lý do: `Đi muộn nhiều lần`, Hình thức: `Khiển trách`, Hiển thị: Sai/Sai | Báo "Ghi nhận kỷ luật thành công"; lưu bản ghi kỷ luật (các cột khen thưởng trống, `visibleToEmployee = false`, `visibleToTckt = false`), ghi lịch sử. |
| **TC_UC1.6_15** | Khen thưởng thiếu Loại khen thưởng | R7 – X7-N1 | Như TC_UC1.6_05. | Loại khen thưởng: *(trống)* | Báo "Loại khen thưởng không được để trống"; không lưu. |
| **TC_UC1.6_16** | Khen thưởng thiếu Nội dung | R7 – X7-N2 | Như TC_UC1.6_05. | Nội dung: *(trống)* | Báo "Nội dung không được để trống"; không lưu. |
| **TC_UC1.6_17** | Số quyết định để trống | R10 – X5-N1 | Như TC_UC1.6_05. | Số quyết định: *(trống)* | Báo "Số quyết định không được để trống"; không lưu. |
| **TC_UC1.6_18** | Số quyết định 51 ký tự (max+) | R10 – X5 max+ | Như TC_UC1.6_05. | Số quyết định: `1020/QĐ-ĐHTL-TCCB-KT-2026` + `X×26` | Báo "Số quyết định không được vượt quá 50 ký tự"; không lưu. |
| **TC_UC1.6_19** | Số tiền thưởng quá 2 chữ số thập phân | R11 – X6-N1 | Như TC_UC1.6_05. | Số tiền thưởng: `1000.123` | Báo "Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân"; không lưu. |
| **TC_UC1.6_20** | Số tiền thưởng âm (min-) | R11 – X6 min- | Như TC_UC1.6_05. | Số tiền thưởng: `-0.01` | Báo "Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân"; không lưu. |
| **TC_UC1.6_21** | Khen thưởng tinh thần nhưng nhập tiền > 0 | R11 – X6-N2 | Như TC_UC1.6_05. | Loại: `Khen thưởng tinh thần`, Số tiền thưởng: `500000` | Báo "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; không lưu. |
| **TC_UC1.6_22** | Trùng Số QĐ cùng nhân sự cùng năm | R12 – X5-N2 | Như TC_UC1.6_05. | Mã NS: `CB2026001`, Ngày QĐ: `15/05/2026`, Số QĐ: `099/QĐ-KT-2026` | Báo `Số quyết định "099/QĐ-KT-2026" đã tồn tại trong năm 2026. Vui lòng sử dụng số quyết định khác.`; không lưu. |
| **TC_UC1.6_23** | Khen thưởng thành công – danh nghĩa | R13 – nom | 1. Tra cứu `CB2026001`, nhấn "Tiếp tục".<br>2. Nhập bộ chuẩn Khen thưởng.<br>3. Nhấn "Lưu". | Bộ chuẩn Khen thưởng | Báo "Ghi nhận khen thưởng thành công"; bản ghi hiện trên hồ sơ `CB2026001` (đủ Tên 128, Số QĐ `1020/QĐ-ĐHTL-TCCB-KT-2026` 25 ký tự, Tiền `1500000.50`), ghi lịch sử `CREATE`. |
| **TC_UC1.6_24** | Tên khen thưởng 1 ký tự (min) | R13 – X3 min | Như TC_UC1.6_23. | Tên khen thưởng: `A` | Như TC_UC1.6_23 (lưu Tên `A`). |
| **TC_UC1.6_25** | Tên khen thưởng 2 ký tự (min+) | R13 – X3 min+ | Như TC_UC1.6_23. | Tên khen thưởng: `AB` | Như TC_UC1.6_23 (lưu Tên `AB`). |
| **TC_UC1.6_26** | Tên khen thưởng 254 ký tự (max-) | R13 – X3 max- | Như TC_UC1.6_23. | Tên khen thưởng: `T×254` | Như TC_UC1.6_23 (lưu đủ 254 ký tự). |
| **TC_UC1.6_27** | Tên khen thưởng 255 ký tự (max) | R13 – X3 max | Như TC_UC1.6_23. | Tên khen thưởng: `T×255` | Như TC_UC1.6_23 (lưu đủ 255 ký tự). |
| **TC_UC1.6_28** | Ngày QĐ đúng ngày tuyển dụng (min) | R13 – X4 min | Như TC_UC1.6_23. | Ngày quyết định: `01/09/2020`, Số QĐ: `102/QĐ-KT-2020` | Như TC_UC1.6_23 (lưu ngày `01/09/2020`). |
| **TC_UC1.6_29** | Ngày QĐ sau ngày tuyển dụng 1 ngày (min+) | R13 – X4 min+ | Như TC_UC1.6_23. | Ngày quyết định: `02/09/2020`, Số QĐ: `103/QĐ-KT-2020` | Như TC_UC1.6_23 (lưu ngày `02/09/2020`). |
| **TC_UC1.6_30** | Ngày QĐ hôm qua (max-) | R13 – X4 max- | Như TC_UC1.6_23. | Ngày quyết định: `08/10/2026` | Như TC_UC1.6_23 (lưu ngày `08/10/2026`). |
| **TC_UC1.6_31** | Ngày QĐ hôm nay (max) | R13 – X4 max | Như TC_UC1.6_23. | Ngày quyết định: `09/10/2026` | Như TC_UC1.6_23 (lưu ngày `09/10/2026`). |
| **TC_UC1.6_32** | Số QĐ 1 ký tự (min) | R13 – X5 min | Như TC_UC1.6_23. | Số quyết định: `1` | Như TC_UC1.6_23 (lưu Số QĐ `1`). |
| **TC_UC1.6_33** | Số QĐ 2 ký tự (min+) | R13 – X5 min+ | Như TC_UC1.6_23. | Số quyết định: `12` | Như TC_UC1.6_23 (lưu Số QĐ `12`). |
| **TC_UC1.6_34** | Số QĐ 49 ký tự (max-) | R13 – X5 max- | Như TC_UC1.6_23. | Số quyết định: `1020/QĐ-ĐHTL-TCCB-KT-2026` + `X×24` | Như TC_UC1.6_23 (lưu đủ 49 ký tự). |
| **TC_UC1.6_35** | Số QĐ 50 ký tự (max) | R13 – X5 max | Như TC_UC1.6_23. | Số quyết định: `1020/QĐ-ĐHTL-TCCB-KT-2026` + `X×25` | Như TC_UC1.6_23 (lưu đủ 50 ký tự). |
| **TC_UC1.6_36** | Trùng Số QĐ cũ cùng nhân sự nhưng khác năm | R13 – X5-V2 | Như TC_UC1.6_23. | Mã NS: `CB2026001`, Ngày QĐ: `15/05/2026`, Số QĐ: `010/QĐ-KT-2025` | Lưu thành công vì khác năm (`2026 ≠ 2025`). |
| **TC_UC1.6_37** | Trùng Số QĐ cùng năm nhưng khác nhân sự | R13 – X5-V3 | Như TC_UC1.6_23. | Mã NS: `CB2026001`, Ngày QĐ: `15/05/2026`, Số QĐ: `200/QĐ-KT-2026` | Lưu thành công vì khác nhân sự (`CB2026001 ≠ CB2026002`). |
| **TC_UC1.6_38** | Số tiền thưởng để trống | R13 – X6-V1 | Như TC_UC1.6_23. | Số tiền thưởng: *(trống)* | Như TC_UC1.6_23 (cột Số tiền thưởng lưu rỗng). |
| **TC_UC1.6_39** | Số tiền thưởng bằng 0 (min) | R13 – X6 min | Như TC_UC1.6_23. | Số tiền thưởng: `0` | Như TC_UC1.6_23 (lưu `0`). |
| **TC_UC1.6_40** | Số tiền thưởng bằng 0.01 (min+) | R13 – X6 min+ | Như TC_UC1.6_23. | Số tiền thưởng: `0.01` | Như TC_UC1.6_23 (lưu `0.01`). |
| **TC_UC1.6_41** | Khen thưởng tinh thần không nhập tiền | R13 – X7-V2 | Như TC_UC1.6_23. | Loại: `Khen thưởng tinh thần`, Số tiền thưởng: *(trống)* | Lưu thành công bản ghi khen thưởng tinh thần. |
| **TC_UC1.6_42** | Nhấn "Hủy" ở bước tra cứu | R2 – RB2 (tra cứu) | 1. Mở "Thêm đánh giá khen thưởng / kỷ luật".<br>2. Nhập Mã nhân sự, chọn Loại `Khen thưởng`.<br>3. Nhấn "Hủy" (không nhấn "Tiếp tục"). | Mã nhân sự: `CB2026001`, Loại: `Khen thưởng` | Đóng hộp thoại; không mở biểu mẫu chi tiết; không thêm bản đánh giá nào cho `CB2026001`. |
| **TC_UC1.6_43** | Kỷ luật – Tên kỷ luật để trống | R3 – X3-N1 | 1. Tra cứu `CB2026001`, chọn `Kỷ luật`, "Tiếp tục".<br>2. Nhập bộ chuẩn Kỷ luật, thay trường như cột Dữ liệu.<br>3. Nhấn "Lưu". | Tên kỷ luật: *(trống)* | Báo "Tên kỷ luật không được để trống"; không lưu. |
| **TC_UC1.6_44** | Kỷ luật – Ngày QĐ sau hôm nay (max+) | R4 – X4 max+ | Như TC_UC1.6_43. | Ngày quyết định: `10/10/2026` (hôm nay `09/10/2026`) | Báo "Ngày quyết định không được sau ngày hiện tại"; không lưu. |
| **TC_UC1.6_45** | Kỷ luật thiếu Loại kỷ luật | R5 – X7-N5 | Như TC_UC1.6_43. | Loại kỷ luật: *(trống)* | Báo "Loại kỷ luật không được để trống"; không lưu. |
| **TC_UC1.6_46** | Hình thức xử lý 256 ký tự (max+) | R5 – X7 max+ | Như TC_UC1.6_43. | Hình thức xử lý: `H×256` | Báo "Hình thức xử lý không được vượt quá 255 ký tự"; không lưu. |
| **TC_UC1.6_47** | Hình thức xử lý 1 ký tự (min) | R6 – X7 min | Như TC_UC1.6_43. | Hình thức xử lý: `K` | Báo "Ghi nhận kỷ luật thành công"; lưu Hình thức xử lý `K`, ghi lịch sử. |
| **TC_UC1.6_48** | Hình thức xử lý 2 ký tự (min+) | R6 – X7 min+ | Như TC_UC1.6_43. | Hình thức xử lý: `KT` | Như TC_UC1.6_47 (lưu `KT`). |
| **TC_UC1.6_49** | Hình thức xử lý 254 ký tự (max-) | R6 – X7 max- | Như TC_UC1.6_43. | Hình thức xử lý: `H×254` | Như TC_UC1.6_47 (lưu đủ 254 ký tự). |
| **TC_UC1.6_50** | Hình thức xử lý 255 ký tự (max) | R6 – X7 max | Như TC_UC1.6_43. | Hình thức xử lý: `H×255` | Như TC_UC1.6_47 (lưu đủ 255 ký tự, không bị cắt). |
| **TC_UC1.6_51** | Số quyết định chỉ gồm khoảng trắng | R10 – X5-N1 | Như TC_UC1.6_05. | Số quyết định: `"   "` (3 khoảng trắng) | Báo "Số quyết định không được để trống"; không lưu. |
| **TC_UC1.6_52** | Số tiền thưởng không phải là số | R11 – X6-N1 | Như TC_UC1.6_05. | Số tiền thưởng: `abc` | Báo "Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân"; không lưu. |
| **TC_UC1.6_53** | Khen thưởng tinh thần, tiền 0.01 (biên RB5) | R11 – X6-N2 (max+ của RB5) | Như TC_UC1.6_05. | Loại: `Khen thưởng tinh thần`, Số tiền thưởng: `0.01` | Báo "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; không lưu. |
| **TC_UC1.6_54** | Ngày QĐ 29/02 năm không nhuận | R9 – X4-N2 | Như TC_UC1.6_05. | Ngày quyết định: `29/02/2026` | Báo "Ngày quyết định không hợp lệ"; không lưu. |
| **TC_UC1.6_55** | Ngày QĐ 29/02 năm nhuận | R13 – X4-V1 (ngày đặc biệt) | Như TC_UC1.6_23. | Ngày quyết định: `29/02/2024` | Như TC_UC1.6_23 (lưu ngày `29/02/2024`; Số QĐ `1020/QĐ-ĐHTL-TCCB-KT-2026` chưa có trong năm 2024 nên không trùng). |
| **TC_UC1.6_56** | Khen thưởng tinh thần, tiền 0 (biên RB5) | R13 – X6-V2 (max của RB5) | Như TC_UC1.6_23. | Loại: `Khen thưởng tinh thần`, Số tiền thưởng: `0` | Lưu thành công bản ghi khen thưởng tinh thần với tiền thưởng `0`. |

*Ghi chú:* TC_UC1.6_28, 29 đổi kèm Số QĐ (`102/QĐ-KT-2020`, `103/QĐ-KT-2020`) cho khớp năm ban hành `2020` (cùng vùng `X5-V1`, không làm đổi kết quả mong đợi). TC_UC1.6_22, 36, 37 ghi lại Mã NS và Ngày QĐ của bộ chuẩn để làm rõ cặp `(nhân sự, năm)` được so khớp.


**1.7. Use Case: Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.7: BỔ NHIỆM VÀ ĐIỀU CHUYỂN NHÂN SỰ CHO ĐƠN VỊ TỔ CHỨC NHÂN SỰ

**a) Mục đích và phạm vi**

- *Mục đích:* bổ nhiệm nhân sự chưa có đơn vị công tác (trạng thái `"Đang chờ xét"`) hoặc điều chuyển nhân sự đang công tác từ đơn vị khác về đơn vị tổ chức đang chọn, gán chức vụ và ngày bắt đầu, đồng thời cập nhật đồng bộ đơn vị công tác, chức vụ và lịch sử bổ nhiệm.
- *Người dùng:* Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần bổ nhiệm / điều chuyển **một** nhân sự vào **một** đơn vị đang hoạt động; nhân sự phải có hợp đồng `"Còn hiệu lực"` hoặc `"Chờ gia hạn"`. Khi điều chuyển từ đơn vị khác, bổ nhiệm cũ tự động kết thúc vào ngày bắt đầu bổ nhiệm mới.
- *Cách dùng:* mở chi tiết đơn vị trên cây cơ cấu tổ chức → nhấn "Bổ nhiệm nhân sự" → chọn loại bổ nhiệm (`Nhân sự chờ xét` hoặc `Điều chuyển từ đơn vị khác`), chọn đơn vị nguồn (nếu điều chuyển), chọn nhân sự, chức vụ, ngày bắt đầu → nhấn "Bổ nhiệm" (hoặc "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- |
| X1 | Đơn vị đích | Chọn trên cây cơ cấu tổ chức | Có | (1) Đơn vị tồn tại trong CSDL.<br>(2) Trạng thái `"Đang hoạt động"` (không `"Giải thể"`, không `"Sáp nhập"`). | "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" |
| X2 | Loại bổ nhiệm | Hai nút chọn (mặc định `Nhân sự chờ xét`) | Có | (1) Một trong 2 giá trị: `Nhân sự chờ xét` hoặc `Điều chuyển từ đơn vị khác` (quyết định hiển thị X3 và điều kiện kiểm tra chéo X4). | – |
| X3 | Đơn vị nguồn | Danh sách tìm kiếm (chỉ hiện khi X2 = `Điều chuyển`) | Có khi X2 = `Điều chuyển` | (1) Đơn vị đang hoạt động có trong CSDL.<br>(2) Khác Đơn vị đích (`X3 ≠ X1`). | Chưa chọn: "Vui lòng chọn đơn vị nguồn để điều chuyển"; trùng X1: "Đơn vị nguồn không được trùng đơn vị đích" *(giả định)* |
| X4 | Nhân sự được chọn | Ô chọn có tìm kiếm | Có | (1) Nhân sự có trong CSDL.<br>(2) Trạng thái làm việc khác `"Đã thôi việc"`.<br>(3) Hợp đồng đang ở trạng thái `"Còn hiệu lực"` hoặc `"Chờ gia hạn"`.<br>(4) Chưa được bổ nhiệm tại đơn vị đích X1.<br>(5) Khớp trạng thái theo X2: `Nhân sự chờ xét` → đang `"Đang chờ xét"` và chưa có bổ nhiệm mở; `Điều chuyển` → đang `"Đang công tác"` tại X3. | Chưa chọn: "Vui lòng nhập đầy đủ thông tin"; đã thôi việc: "Nhân sự đã thôi việc, không thể bổ nhiệm"; hợp đồng không hợp lệ: "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"; đã ở X1: "Nhân sự đã được bổ nhiệm tại đơn vị này"; không ở X3: "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; đang ở đơn vị khác mà chọn chờ xét: "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" |
| X5 | Chức vụ | Danh sách chọn (mặc định `Không chức vụ`) | Có | (1) Một giá trị trong danh sách chức vụ (`Không chức vụ`, chức vụ quản lý, chức vụ chuyên môn).<br>(2) Chức vụ trưởng đơn vị duy nhất (`Trưởng khoa`, `Trưởng phòng`, `Trưởng bộ môn`…) không được trùng với người đang giữ chức vụ trưởng đó tại X1 *(giả định nghiệp vụ)*. | "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới" *(giả định)* |
| X6 | Ngày bắt đầu | Ngày `dd/mm/yyyy` | Có | (1) Đúng định dạng `dd/mm/yyyy` và là ngày có thật trên lịch.<br>(2) `Ngày bắt đầu ≥ hôm nay`.<br>(3) `Ngày bắt đầu ≥ Ngày thành lập X1` *(giả định nghiệp vụ)*.<br>(4) `Ngày bắt đầu ≤ Ngày hết hạn hợp đồng hiện tại của X4` *(giả định nghiệp vụ)*. | Trống: "Vui lòng nhập đầy đủ thông tin"; không có thật: "Ngày bắt đầu không hợp lệ"; `< hôm nay`: "Ngày bắt đầu không được ở trong quá khứ"; `< Ngày thành lập X1`: "Ngày bắt đầu không được trước ngày thành lập đơn vị"; `> Ngày hết hạn HĐ`: "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự" |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 → hộp thoại | Trạng thái đơn vị đích được kiểm tra **ngay khi nhấn "Bổ nhiệm nhân sự"**: nếu đơn vị đã `"Giải thể"` / `"Sáp nhập"`, báo lỗi và không mở hộp thoại. |
| RB2 | Nút "Hủy" | Nhấn "Hủy" trên hộp thoại thì đóng hộp thoại, không kiểm tra, không lưu. |
| RB3 | X2, X3, X4, X6 | Khi nhấn "Bổ nhiệm", biểu mẫu kiểm tra: (1) khi `X2 = Điều chuyển` đã chọn `X3` và `X3 ≠ X1`; (2) đã chọn `X4` và nhập `X6`; (3) `X6` là ngày có thật và `≥ hôm nay`. |
| RB4 | X4 ↔ X1, X2, X3 | Trên máy chủ: kiểm tra lại `X1` hoạt động, `X6 ≥ hôm nay`, `X4` chưa thôi việc và hợp đồng `"Còn hiệu lực"` / `"Chờ gia hạn"`, `X4` chưa bổ nhiệm ở `X1`, rồi kiểm tra chéo theo `X2`: điều chuyển thì `X4` phải đang mở bổ nhiệm ở `X3`; bổ nhiệm mới thì `X4` phải `"Đang chờ xét"`. |
| RB5 | X1, X4, X5, X6 (nghiệp vụ) | Kiểm tra `X6 ≥ Ngày thành lập X1`, `X6 ≤ Ngày hết hạn hợp đồng của X4`, và nếu `X5` là chức vụ trưởng thì `X1` chưa có người giữ chức vụ trưởng đó *(giả định)*. |
| RB6 | Giao dịch cập nhật | Nếu hợp lệ hết: (nếu điều chuyển) đóng bổ nhiệm cũ ở `X3` với `endedOn = X6`, tạo bổ nhiệm mới ở `X1` với `startedOn = X6`, cập nhật `currentOrgUnitId`, `currentPositionTitle`, `workStatus = "Đang công tác"`. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Đơn vị hoạt động, `X2 = Nhân sự chờ xét`, X3–X6 hợp lệ | "Bổ nhiệm thành công"; nhân sự hiện trong danh sách đơn vị X1 | Thêm bản ghi bổ nhiệm mới ở X1; nhân sự chuyển `"Đang công tác"` ở X1 với chức vụ X5 |
| Đơn vị hoạt động, `X2 = Điều chuyển`, X3–X6 hợp lệ | "Bổ nhiệm thành công"; nhân sự hiện ở X1, không còn ở X3 | Đóng bổ nhiệm cũ ở X3 (`endedOn = X6`), thêm bổ nhiệm mới ở X1; đơn vị công tác của nhân sự chuyển sang X1 |
| Đơn vị đích giải thể / sáp nhập | "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" | Không thay đổi |
| Nhấn "Hủy" | Đóng hộp thoại | Không thay đổi |
| Lỗi dữ liệu / điều kiện chéo (RB3–RB5) | Thông báo lỗi tương ứng (bảng b) | Không thay đổi |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.7: BỔ NHIỆM VÀ ĐIỀU CHUYỂN NHÂN SỰ CHO ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Phương pháp:* thực hiện theo trình tự từng biến `X1..X6` của bảng đặc tả. Với mỗi biến: (1) ánh xạ từng ràng buộc sang kỹ thuật kiểm thử phù hợp và lý do lựa chọn; (2) gộp các ràng buộc nội dung/trạng thái thành **phân vùng tương đương** rời nhau; (3) **phân tích giá trị biên** (cho biến ngày `X6`); (4) lập **bảng quyết định của biến** kết hợp vùng và biên để chốt số giá trị kiểm thử của biến. Sau khi xét hết các biến, dựng **sơ đồ và bảng chuyển trạng thái** của nhân sự, lập **bảng quyết định cho toàn bộ chức năng** (theo RB1–RB5) và suy ra **bảng ca kiểm thử**.

*Quy ước ngày:* ngày chạy mẫu là `09/10/2026`. Các giá trị biên gắn với "hôm nay" (`08/10`, `09/10`, `10/10/2026`) dịch theo ngày chạy thực tế (kèm ngày thành lập `Đơn vị mới` `15/10/2026` và các ngày bắt đầu `14/10`, `15/10/2026` để luôn sau hôm nay).

**a) Xét biến X1 – Đơn vị đích**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1)–(2) tồn tại, `"Đang hoạt động"` (không Giải thể/Sáp nhập) | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Đơn vị và trạng thái đơn vị là tập rời rạc (`X1-V1`, `X1-N1`, `X1-N2`), không có thứ tự liên tục để lấy biên. |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1), (2) | X1-V1 | Đơn vị `"Đang hoạt động"` | Có | `Khoa CNTT` (thành lập `01/09/2000`, chưa có Trưởng khoa); `Khoa Cơ khí` (đã có Trưởng khoa, dùng ở X5) | Mở hộp thoại bổ nhiệm |
| (2) `"Đang hoạt động"` | X1-N1 | Đơn vị đã `"Giải thể"` | Không | `Trung tâm Tin học` | "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" |
| (2) `"Đang hoạt động"` | X1-N2 | Đơn vị đã `"Sáp nhập"` | Không | `Phòng Quản trị` | "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" |

*Giá trị biên:* không áp dụng (tập trạng thái rời rạc).

*Bảng quyết định của biến X1:* **C1** Đơn vị đích đang ở trạng thái `"Đang hoạt động"` (không `"Giải thể"` / `"Sáp nhập"`).

| Điều kiện / Hành động | R1 | R2 |
| :--- | :---: | :---: |
| **C1:** `"Đang hoạt động"` | F | T |
| **A1:** "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" | X | |
| **A2:** Mở hộp thoại bổ nhiệm | | X |

*Kiểm tra đầy đủ:* 1 + 1 = 2 = 2¹. *Chốt biến X1:* 3 vùng, 2 luật → **3 giá trị kiểm thử** (R1: 2 gồm X1-N1, X1-N2; R2: 1 là X1-V1).

**b) Xét biến X2 – Loại bổ nhiệm**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) `Nhân sự chờ xét` / `Điều chuyển` | **Phân vùng tương đương** + **Bảng quyết định** + **Chuyển trạng thái** | Chỉ có 2 giá trị rời rạc (`X2-V1`, `X2-V2`), đóng vai trò 2 sự kiện `E1`, `E2` và điều kiện rẽ nhánh `C3`, `C7`. |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X2-V1 | `Nhân sự chờ xét` | Có | `Nhân sự chờ xét` | Ẩn ô Đơn vị nguồn |
| Bắt buộc, (1) | X2-V2 | `Điều chuyển từ đơn vị khác` | Có | `Điều chuyển từ đơn vị khác` | Hiện ô Đơn vị nguồn |

*Giá trị biên:* không áp dụng (tập 2 giá trị rời rạc).

*Bảng quyết định của biến X2:* **C1** `X2 = "Nhân sự chờ xét"`.

| Điều kiện / Hành động | R1 | R2 |
| :--- | :---: | :---: |
| **C1:** `X2 = "Nhân sự chờ xét"` | T | F |
| **A1:** Ẩn ô Đơn vị nguồn (chế độ chờ xét `E1`) | X | |
| **A2:** Hiện ô Đơn vị nguồn (chế độ điều chuyển `E2`) | | X |

*Kiểm tra đầy đủ:* 1 + 1 = 2 = 2¹. *Chốt biến X2:* 2 vùng, 2 luật → **2 giá trị hợp lệ**.

**c) Xét biến X3 – Đơn vị nguồn (khi X2 = Điều chuyển)**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (khi Điều chuyển), (1) đang hoạt động, (2) `X3 ≠ X1` | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Tập đơn vị rời rạc; tách chưa chọn (`X3-N1`), không hoạt động (`X3-N3`), trùng đích (`X3-N2`) và hợp lệ (`X3-V1`). |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1), (2) | X3-V1 | Đơn vị đang hoạt động khác X1 | Có | `Phòng Thiết bị` | Đi tiếp |
| Bắt buộc | X3-N1 | Chưa chọn đơn vị nguồn | Không | *(chưa chọn)* | "Vui lòng chọn đơn vị nguồn để điều chuyển" |
| (1) Đang hoạt động | X3-N3 | Đơn vị không còn hoạt động | Không | Gõ `Trung tâm Tin học` (Giải thể) | Không gợi ý trong danh sách, ô vẫn trống → "Vui lòng chọn đơn vị nguồn để điều chuyển" |
| (2) `X3 ≠ X1` | X3-N2 | Trùng đơn vị đích (`X3 = X1`) | Không | `Khoa CNTT` | "Đơn vị nguồn không được trùng đơn vị đích" |

*Giá trị biên:* không áp dụng (tập đơn vị rời rạc).

*Bảng quyết định của biến X3:* **C1** Đã chọn đơn vị nguồn đang hoạt động (không thuộc X3-N1, N3); **C2** `X3 ≠ X1` (không thuộc X3-N2).

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Đã chọn X3 đang hoạt động | F | T | T |
| **C2:** `X3 ≠ X1` | – | F | T |
| **A1:** "Vui lòng chọn đơn vị nguồn để điều chuyển" | X | | |
| **A2:** "Đơn vị nguồn không được trùng đơn vị đích" | | X | |
| **A3:** Đơn vị nguồn hợp lệ | | | X |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2². *Chốt biến X3:* 4 vùng, 3 luật → **4 giá trị kiểm thử** (R1: 2 gồm X3-N1, X3-N3; R2: 1 là X3-N2; R3: 1 là X3-V1).

**d) Xét biến X4 – Nhân sự được chọn**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`), (1)–(5) tồn tại, chưa thôi việc, hợp đồng hợp lệ, chưa ở X1, khớp X2/X3 | **Phân vùng tương đương** + **Chuyển trạng thái** *(không áp dụng giá trị biên)* | Trạng thái nhân sự/hợp đồng là tập rời rạc (`X4-V1..V3`, `X4-N1..N7`); đồng thời phản ánh trạng thái đầu `S1..S4` của sơ đồ chuyển trạng thái. |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1)–(5) | X4-V1 | `"Đang chờ xét"`, HĐ `"Còn hiệu lực"` (`01/01/2026..31/12/2027`) | Có | `CB2026010` | Bổ nhiệm thành công |
| Bắt buộc, (1)–(5) | X4-V2 | `"Đang chờ xét"`, HĐ `"Chờ gia hạn"` (`01/11/2024..31/10/2026`) | Có | `CB2026012` | Bổ nhiệm thành công |
| Bắt buộc, (1)–(5) | X4-V3 | `"Đang công tác"` tại `Phòng Thiết bị`, HĐ `"Còn hiệu lực"` | Có *(khi X2=V2, X3=Phòng Thiết bị)* | `CB2026011` | Điều chuyển thành công |
| Bắt buộc (`Có`) | X4-N1 | Chưa chọn nhân sự | Không | *(chưa chọn)* | "Vui lòng nhập đầy đủ thông tin" |
| (2) Khác `"Đã thôi việc"` | X4-N2 | `"Đã thôi việc"` | Không | `CB2025108` *(thử ở cả 2 chế độ X2 cho bảng trạng thái)* | "Nhân sự đã thôi việc, không thể bổ nhiệm" |
| (3) Hợp đồng hợp lệ | X4-N3 | `"Chưa hợp đồng"` hoặc `"Hết hiệu lực"` | Không | `CB2026015` | "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn..." |
| (4) Chưa ở `X1` | X4-N4 | Đã bổ nhiệm tại chính đơn vị đích `Khoa CNTT` | Không | `CB2026001` | "Nhân sự đã được bổ nhiệm tại đơn vị này" |
| (5) Khớp theo `X2` | X4-N5 | Đang ở đơn vị khác (`Phòng Thiết bị`) nhưng chọn `Nhân sự chờ xét` | Không | `CB2026011` (chế độ Chờ xét) | "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" |
| (5) Khớp theo `X2`/`X3` | X4-N6 | Chế độ `Điều chuyển` nhưng không đang công tác tại X3 | Không | `CB2026011` với X3=`Khoa Cơ khí`; `CB2026010` (`Đang chờ xét`) với X3=`Phòng Thiết bị` | "Nhân sự không đang công tác tại đơn vị nguồn đã chọn" |
| (5) Chưa mở bổ nhiệm | X4-N7 | `"Đang chờ xét"` nhưng còn bổ nhiệm mở ở đơn vị khác | Không | `CB2026013` (còn mở ở `Phòng Thiết bị`) | Dùng chung thông báo của X4-N5 *(giả định)* |

*Giá trị biên:* không áp dụng (mã định danh và tập trạng thái rời rạc).

*Bảng quyết định của biến X4:* **C1** Đã chọn nhân sự; **C2** Chưa thôi việc; **C3** Hợp đồng `"Còn hiệu lực"` hoặc `"Chờ gia hạn"`; **C4** Chưa bổ nhiệm tại đơn vị đích `X1`; **C5** Khớp trạng thái / đơn vị nguồn theo `X2`.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **C1:** Đã chọn nhân sự | F | T | T | T | T | T |
| **C2:** Chưa thôi việc | – | F | T | T | T | T |
| **C3:** HĐ `"Còn hiệu lực"` / `"Chờ gia hạn"` | – | – | F | T | T | T |
| **C4:** Chưa bổ nhiệm tại `X1` | – | – | – | F | T | T |
| **C5:** Khớp trạng thái / nguồn theo `X2` | – | – | – | – | F | T |
| **A1:** "Vui lòng nhập đầy đủ thông tin" | X | | | | | |
| **A2:** "Nhân sự đã thôi việc, không thể bổ nhiệm" | | X | | | | |
| **A3:** Báo lỗi trạng thái hợp đồng | | | X | | | |
| **A4:** "Nhân sự đã được bổ nhiệm tại đơn vị này" | | | | X | | |
| **A5:** Báo sai hình thức bổ nhiệm / sai nguồn `X3` | | | | | X | |
| **A6:** Nhân sự hợp lệ | | | | | | X |

*Kiểm tra đầy đủ:* 16 + 8 + 4 + 2 + 1 + 1 = 32 = 2⁵. *Chốt biến X4:* 10 vùng, 6 luật → **12 giá trị kiểm thử** (R1: 1 là X4-N1; R2: 2 là `CB2025108` ở cả 2 chế độ X2; R3: 1 là X4-N3; R4: 1 là X4-N4; R5: 4 gồm X4-N5, 2 đại diện X4-N6 và X4-N7; R6: 3 gồm X4-V1, V2, V3).

**e) Xét biến X5 – Chức vụ**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`), (1) danh sách chức vụ, (2) không trùng trưởng duy nhất tại X1 | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Danh sách chức vụ không có thứ tự; tách không chức vụ (`X5-V1`), chuyên môn/trưởng hợp lệ (`X5-V2`) và trùng trưởng (`X5-N1`). |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1), (2) | X5-V1 | `Không chức vụ` | Có | `Không chức vụ` | Lưu không chức vụ |
| Bắt buộc, (1), (2) | X5-V2 | Chức vụ chuyên môn hoặc trưởng ở đơn vị chưa có trưởng | Có | `Giảng viên`; `Trưởng khoa` tại `Khoa CNTT` | Lưu chức vụ tương ứng |
| (2) Không trùng trưởng | X5-N1 | Chức vụ trưởng khi đơn vị đích đã có người giữ chức vụ trưởng đó | Không | `Trưởng khoa` tại `Khoa Cơ khí` | "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới" |

*Giá trị biên:* không áp dụng (danh sách chọn rời rạc).

*Bảng quyết định của biến X5:* **C1** Không trùng chức vụ trưởng đang có người giữ tại `X1`.

| Điều kiện / Hành động | R1 | R2 |
| :--- | :---: | :---: |
| **C1:** Không trùng chức vụ trưởng tại `X1` | F | T |
| **A1:** Báo lỗi đơn vị đã có người giữ chức vụ trưởng | X | |
| **A2:** Chức vụ hợp lệ, lưu chức vụ tương ứng | | X |

*Kiểm tra đầy đủ:* 1 + 1 = 2 = 2¹. *Chốt biến X5:* 3 vùng, 2 luật → **3 giá trị kiểm thử** (R1: 1 là X5-N1; R2: 2 gồm X5-V1, X5-V2).

**f) Xét biến X6 – Ngày bắt đầu**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) định dạng `dd/mm/yyyy`, ngày có thật | **Phân vùng tương đương** | Tách để trống (`X6-N1`), ngày không có thật (`X6-N2`) và ngày hợp lệ (`X6-V1`). |
| (2)–(4) Khoảng `[max(hôm nay, thành lập X1) .. hết hạn HĐ X4]` | **Phân tích giá trị biên** (biên hai phía + cận dưới thứ hai) | Miền ngày liên tục dễ sai `±1` ngày tại biên; lấy 7 mốc của khoảng chính cộng cặp `min-`/`min` cho ngày thành lập khi thành lập > hôm nay. |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X6-V1 | Đúng định dạng `dd/mm/yyyy`, ngày có thật | Có | `20/05/2027` | Hợp lệ (nếu trong khoảng cho phép) |
| Bắt buộc (`Có`) | X6-N1 | Để trống | Không | *(trống)* | "Vui lòng nhập đầy đủ thông tin" |
| (1) Định dạng & ngày có thật | X6-N2 | Ngày không có thật | Không | `31/11/2026` | "Ngày bắt đầu không hợp lệ" |

*Giá trị biên:*
- *Ràng buộc (2) và (4) – Khoảng `[hôm nay .. Ngày hết hạn HĐ X4]`* (`[09/10/2026 .. 31/12/2027]` với `Khoa CNTT` thành lập `01/09/2000` và `CB2026010` hết hạn `31/12/2027`; chọn `nom = 20/05/2027`, sát điểm giữa `21/05/2027`):

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `08/10/2026` | `09/10/2026` | `10/10/2026` | `20/05/2027` | `30/12/2027` | `31/12/2027` | `01/01/2028` |

- *Ràng buộc (3) – `Ngày bắt đầu ≥ Ngày thành lập X1`* (khi `Ngày thành lập X1 > hôm nay`, dùng `Đơn vị mới` thành lập `15/10/2026`):

| Mốc trước thành lập (`< min`) | min- (trước thành lập 1 ngày) | min (đúng ngày thành lập) |
| :---: | :---: | :---: |
| `10/10/2026` | `14/10/2026` | `15/10/2026` |

*Bảng quyết định của biến X6 (kết hợp vùng và biên):* **C1** Có nhập (không thuộc X6-N1); **C2** Đúng định dạng & ngày có thật (không thuộc X6-N2); **C3** `≥ hôm nay`; **C4** `≥ Ngày thành lập X1`; **C5** `≤ Ngày hết hạn HĐ X4`.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **C1:** Có nhập | F | T | T | T | T | T |
| **C2:** Đúng định dạng & ngày có thật | – | F | T | T | T | T |
| **C3:** `≥ hôm nay` | – | – | F | T | T | T |
| **C4:** `≥ Ngày thành lập X1` | – | – | – | F | T | T |
| **C5:** `≤ Ngày hết hạn HĐ X4` | – | – | – | – | F | T |
| **A1:** "Vui lòng nhập đầy đủ thông tin" | X | | | | | |
| **A2:** "Ngày bắt đầu không hợp lệ" | | X | | | | |
| **A3:** Báo lỗi ngày trong quá khứ | | | X | | | |
| **A4:** "Ngày bắt đầu không được trước ngày thành lập đơn vị" | | | | X | | |
| **A5:** Báo lỗi vượt quá ngày hết hạn hợp đồng | | | | | X | |
| **A6:** Ngày bắt đầu hợp lệ | | | | | | X |

*Kiểm tra đầy đủ:* 16 + 8 + 4 + 2 + 1 + 1 = 32 = 2⁵. *Chốt biến X6:* 3 vùng, 9 giá trị biên (7 của khoảng chính + 2 biên ngày thành lập) và 1 mốc trước ngày thành lập, 6 luật → **12 giá trị kiểm thử** (R1: 1 là X6-N1; R2: 1 là X6-N2; R3: 1 là `min- = 08/10/2026`; R4: 2 là `10/10/2026` và `14/10/2026`; R5: 1 là `max+ = 01/01/2028`; R6: 6 gồm `min, min+, nom, max-, max` và `15/10/2026`).

**g) Sơ đồ chuyển trạng thái của nhân sự**

Xét trạng thái công tác của nhân sự đối với đơn vị đích `X1` đang mở hộp thoại:
- **Trạng thái:** **S1** `Đang chờ xét` (chưa có đơn vị); **S2** `Đang công tác` tại đơn vị `A ≠ X1`; **S3** `Đang công tác` tại `X1`; **S4** `Đã thôi việc` (trạng thái kết thúc, ngoài Use Case này).
- **Sự kiện:** **E1** Bổ nhiệm (`Nhân sự chờ xét`) vào `X1`; **E2** Điều chuyển về `X1` với điều kiện canh `Đơn vị nguồn = đơn vị đang công tác của nhân sự`.

*Sơ đồ chuyển trạng thái (các chuyển hợp lệ):*

```
(Khởi đầu) --> [ S1: Đang chờ xét ] ── E1: Bổ nhiệm (chờ xét) ──────────────────▶ [ S3: Đang công tác tại X1 ]
                                                                                    ▲
               [ S2: Đang công tác tại A≠X1 ] ── E2: Điều chuyển [Nguồn = A] ───────┘
                                                 (đóng bổ nhiệm ở A)
               [ S4: Đã thôi việc ]  (trạng thái kết thúc, không có chuyển hợp lệ)
```

*Bảng trạng thái* (`–` là chuyển không hợp lệ: hệ thống báo lỗi, trạng thái giữ nguyên):

| Trạng thái hiện tại | E1 – Bổ nhiệm (chờ xét) | E2 – Điều chuyển từ đơn vị nguồn |
| :--- | :---: | :---: |
| **S1** `Đang chờ xét` | **S3** (`T1`) | – |
| **S2** `Đang công tác` tại `A ≠ X1` | – | **S3** (`T2`, đóng bổ nhiệm ở `A`) |
| **S3** `Đang công tác` tại `X1` | – | – |
| **S4** `Đã thôi việc` | – | – |

*Các chuyển hợp lệ và không hợp lệ:*

| Loại | Mã / Ô | Trạng thái → Sự kiện | Kết quả / Trạng thái kế tiếp | Ca kiểm thử |
| :--- | :--- | :--- | :--- | :--- |
| Hợp lệ | **T1** | S1 (`CB2026010`, `CB2026012`) × E1 | Sang **S3** | TC_UC1.7_17 (và 18–22, 28) |
| Hợp lệ | **T2** | S2 (`CB2026011` ở `Phòng Thiết bị`) × E2 | Sang **S3** (đóng bổ nhiệm cũ `endedOn = X6`) | TC_UC1.7_23 |
| Âm | **S1 × E2** | S1 (`CB2026010`) × Điều chuyển từ `Phòng Thiết bị` | "Nhân sự không đang công tác tại đơn vị nguồn đã chọn" | TC_UC1.7_29 |
| Âm | **S2 × E1** | S2 (`CB2026011`) × Bổ nhiệm chờ xét | "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" | TC_UC1.7_13 |
| Âm | **S2 × E2 (canh sai)** | S2 (`CB2026011`) × Điều chuyển từ `Khoa Cơ khí` | "Nhân sự không đang công tác tại đơn vị nguồn đã chọn" | TC_UC1.7_24 |
| Âm | **S3 × E1** | S3 (`CB2026001` ở `Khoa CNTT`) × Bổ nhiệm chờ xét | "Nhân sự đã được bổ nhiệm tại đơn vị này" | TC_UC1.7_12 |
| Âm | **S3 × E2** | S3 (`CB2026001`) × Điều chuyển nguồn `Khoa CNTT` | "Đơn vị nguồn không được trùng đơn vị đích" | TC_UC1.7_05 |
| Âm | **S4 × E1** | S4 (`CB2025108`) × Bổ nhiệm chờ xét | "Nhân sự đã thôi việc, không thể bổ nhiệm" | TC_UC1.7_10 |
| Âm | **S4 × E2** | S4 (`CB2025108`) × Điều chuyển từ `Phòng Thiết bị` | "Nhân sự đã thôi việc, không thể bổ nhiệm" | TC_UC1.7_30 |

*Độ phủ:* **4/4 trạng thái** (yêu cầu của slide), **2/2 chuyển hợp lệ** (0-switch), và **6/6 ô chuyển không hợp lệ** (`–`).

**h) Bảng quyết định cho toàn bộ chức năng**

*Ánh xạ ràng buộc toàn chức năng (Đặc tả c):* Các quy tắc liên trường `RB1–RB6` (trạng thái đơn vị đích trước khi mở hộp thoại, nút Hủy, thứ tự kiểm tra biểu mẫu và máy chủ, kiểm tra ngữ nghĩa ngày/chức vụ, giao dịch đóng bổ nhiệm cũ khi điều chuyển và ẩn/hiện ô Đơn vị nguồn) được mô hình hóa bằng **Bảng quyết định** ($2^9$). Thứ tự điều kiện `C1..C9` tuân theo đúng RB1–RB5:

- **C1:** X1 `"Đang hoạt động"`. **C2:** Nhấn "Bổ nhiệm" (không "Hủy"). **C3:** Nếu điều chuyển, X3 đã chọn (đơn vị đang hoạt động) và `X3 ≠ X1`. **C4:** X4 đã chọn và X6 có dữ liệu. **C5:** X6 là ngày có thật và `≥ hôm nay`. **C6:** X4 chưa thôi việc và HĐ `"Còn hiệu lực"` / `"Chờ gia hạn"`. **C7:** X4 chưa ở X1 và khớp trạng thái / đơn vị nguồn theo X2. **C8:** `Ngày thành lập X1 ≤ X6 ≤ Ngày hết hạn HĐ X4`. **C9:** X5 không trùng chức vụ trưởng đang có ở X1.
- **A1:** Báo lỗi X1. **A2:** Đóng hộp thoại, không lưu. **A3:** Báo lỗi X3. **A4:** Báo thiếu X4 / X6. **A5:** Báo lỗi X6 (không hợp lệ / quá khứ). **A6:** Báo lỗi X4 (thôi việc / hợp đồng). **A7:** Báo lỗi X4 (đã ở X1 / sai trạng thái hoặc nguồn). **A8:** Báo lỗi X6 (nghiệp vụ). **A9:** Báo lỗi X5 (nghiệp vụ). **A10:** Lưu bổ nhiệm (và đóng bổ nhiệm cũ nếu điều chuyển), báo "Bổ nhiệm thành công".

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **C1:** X1 `"Đang hoạt động"` | F | T | T | T | T | T | T | T | T | T |
| **C2:** Nhấn "Bổ nhiệm" (không "Hủy") | – | F | T | T | T | T | T | T | T | T |
| **C3:** Điều chuyển hợp lệ X3 (`≠ X1`) | – | – | F | T | T | T | T | T | T | T |
| **C4:** X4 đã chọn & X6 có dữ liệu | – | – | – | F | T | T | T | T | T | T |
| **C5:** X6 ngày có thật & `≥ hôm nay` | – | – | – | – | F | T | T | T | T | T |
| **C6:** X4 chưa thôi việc & HĐ hợp lệ | – | – | – | – | – | F | T | T | T | T |
| **C7:** X4 đúng trạng thái / nguồn | – | – | – | – | – | – | F | T | T | T |
| **C8:** X6 trong `[thành lập .. hết hạn HĐ]` | – | – | – | – | – | – | – | F | T | T |
| **C9:** X5 không trùng trưởng ở X1 | – | – | – | – | – | – | – | – | F | T |
| **A1:** Báo lỗi X1 | X | | | | | | | | | |
| **A2:** Đóng hộp thoại, không lưu | | X | | | | | | | | |
| **A3:** Báo lỗi X3 | | | X | | | | | | | |
| **A4:** Báo thiếu X4 / X6 | | | | X | | | | | | |
| **A5:** Báo lỗi X6 (ngày sai / quá khứ) | | | | | X | | | | | |
| **A6:** Báo lỗi X4 (thôi việc / HĐ) | | | | | | X | | | | |
| **A7:** Báo lỗi X4 (trùng / sai nguồn) | | | | | | | X | | | |
| **A8:** Báo lỗi X6 (nghiệp vụ) | | | | | | | | X | | |
| **A9:** Báo lỗi X5 (nghiệp vụ) | | | | | | | | | X | |
| **A10:** Lưu, báo "Bổ nhiệm thành công" | | | | | | | | | | X |

*Kiểm tra đầy đủ:* 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 512 = 2⁹ (đầy đủ và nhất quán).

*Phân bổ ca kiểm thử từ 10 luật (kết hợp các giá trị ở mục a–g):*
- **R1 (2 ca):** X1-N1, X1-N2. **R2 (1 ca):** Hủy với bộ chuẩn. **R3 (3 ca):** X3-N1, N2, N3.
- **R4 (2 ca):** X4-N1, X6-N1. **R5 (2 ca):** X6-N2, `min-`. **R6 (3 ca):** X4-N2 (ở 2 chế độ X2), X4-N3.
- **R7 (5 ca):** X4-N4, N5, N6 (2 đại diện), N7. **R8 (3 ca):** 2 giá trị trước ngày thành lập X1 (`10/10/2026`, `14/10/2026`), `max+`. **R9 (1 ca):** X5-N1.
- **R10 (8 ca):** 1 ca danh nghĩa (`Khoa CNTT`, `X2-V1`, `CB2026010`, `Không chức vụ`, `X6 nom`) + 4 ca biên X6 (`min, min+, max-, max`) + `X4-V2`/`X5-V2` (`CB2026012` làm `Trưởng khoa`) + `X2-V2`/`X4-V3` (điều chuyển `CB2026011` từ `Phòng Thiết bị` làm `Giảng viên`) + biên ngày thành lập (`Đơn vị mới`, `15/10/2026`).
- **Tổng:** 2 + 1 + 3 + 2 + 2 + 3 + 5 + 3 + 1 + 8 = **30 ca kiểm thử**.

**i) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:*
- Đăng nhập Phòng TCCB (`tccb_user`), hôm nay `09/10/2026`. Khôi phục CSDL trước mỗi ca:
  - Đơn vị: `Khoa CNTT` (đang hoạt động, thành lập `01/09/2000`, chưa có Trưởng khoa), `Khoa Cơ khí` (hoạt động, `01/09/2005`, đã có `Trưởng khoa`), `Phòng Thiết bị` (hoạt động, `01/01/2010`), `Đơn vị mới` (hoạt động, `15/10/2026`), `Trung tâm Tin học` (`Giải thể`), `Phòng Quản trị` (`Sáp nhập`).
  - Nhân sự: `CB2026010` (`Đang chờ xét`, HĐ `01/01/2026..31/12/2027`), `CB2026012` (`Đang chờ xét`, HĐ `"Chờ gia hạn"` `01/11/2024..31/10/2026`), `CB2026011` (`Đang công tác` tại `Phòng Thiết bị`, HĐ `01/01/2026..31/12/2027`), `CB2026013` (`Đang chờ xét`, HĐ `"Còn hiệu lực"` nhưng còn bổ nhiệm mở ở `Phòng Thiết bị`), `CB2026001` (`Đang công tác` tại `Khoa CNTT`, HĐ `01/09/2025..31/08/2028`), `CB2026015` (`Chưa hợp đồng`), `CB2025108` (`Đã thôi việc`).
- **Bộ chuẩn:** `X1 = Khoa CNTT`, `X2 = Nhân sự chờ xét`, `X4 = CB2026010`, `X5 = Không chức vụ`, `X6 = 20/05/2027`.
- **Bộ chuẩn Điều chuyển** (TC_UC1.7_23): `X1 = Khoa CNTT`, `X2 = Điều chuyển từ đơn vị khác`, `X3 = Phòng Thiết bị`, `X4 = CB2026011`, `X5 = Giảng viên`, `X6 = 15/10/2026`.
- Mỗi ca lỗi chỉ thay **một** giá trị so với bộ chuẩn tương ứng (ngoại lệ nêu ở ghi chú cuối bảng).

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.7_01** | Đơn vị đích đã giải thể | R1 – X1-N1 | 1. Mở chi tiết đơn vị trên cây.<br>2. Nhấn "Bổ nhiệm nhân sự". | Đơn vị đích: `Trung tâm Tin học` (Giải thể) | Báo "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm"; không mở hộp thoại. |
| **TC_UC1.7_02** | Đơn vị đích đã sáp nhập | R1 – X1-N2 | Như TC_UC1.7_01. | Đơn vị đích: `Phòng Quản trị` (Sáp nhập) | Như TC_UC1.7_01. |
| **TC_UC1.7_03** | Nhấn "Hủy" trên hộp thoại | R2 | 1. Mở `Khoa CNTT` → "Bổ nhiệm nhân sự".<br>2. Nhập bộ chuẩn.<br>3. Nhấn "Hủy". | Bộ chuẩn | Đóng hộp thoại; `CB2026010` vẫn `"Đang chờ xét"`, không có bổ nhiệm mới. |
| **TC_UC1.7_04** | Điều chuyển nhưng chưa chọn Đơn vị nguồn | R3 – X3-N1 | 1. Mở `Khoa CNTT` → "Bổ nhiệm nhân sự".<br>2. Chọn `Điều chuyển từ đơn vị khác`, để trống Đơn vị nguồn, nhập Ngày bắt đầu `20/05/2027`.<br>3. Nhấn "Bổ nhiệm". | Loại: `Điều chuyển`, Đơn vị nguồn: *(trống)*, Ngày bắt đầu: `20/05/2027` | Báo "Vui lòng chọn đơn vị nguồn để điều chuyển"; không lưu. |
| **TC_UC1.7_05** | Đơn vị nguồn trùng Đơn vị đích | R3 – X3-N2 | Như TC_UC1.7_04. | Loại: `Điều chuyển`, Đơn vị nguồn: `Khoa CNTT`, Nhân sự: `CB2026001` | Báo "Đơn vị nguồn không được trùng đơn vị đích"; không lưu. |
| **TC_UC1.7_06** | Chưa chọn nhân sự | R4 – X4-N1 | 1. Mở `Khoa CNTT` → "Bổ nhiệm nhân sự".<br>2. Nhập bộ chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Bổ nhiệm". | Nhân sự: *(chưa chọn)* | Báo "Vui lòng nhập đầy đủ thông tin"; không lưu. |
| **TC_UC1.7_07** | Ngày bắt đầu để trống | R4 – X6-N1 | Như TC_UC1.7_06. | Ngày bắt đầu: *(trống)* | Báo "Vui lòng nhập đầy đủ thông tin"; không lưu. |
| **TC_UC1.7_08** | Ngày bắt đầu không có thật | R5 – X6-N2 | Như TC_UC1.7_06. | Ngày bắt đầu: `31/11/2026` | Báo "Ngày bắt đầu không hợp lệ"; không lưu. |
| **TC_UC1.7_09** | Ngày bắt đầu ở quá khứ (min-) | R5 – X6 min- | Như TC_UC1.7_06. | Ngày bắt đầu: `08/10/2026` (hôm nay `09/10/2026`) | Báo "Ngày bắt đầu không được ở trong quá khứ"; không lưu. |
| **TC_UC1.7_10** | Nhân sự đã thôi việc | R6 – X4-N2 | Như TC_UC1.7_06. | Nhân sự: `CB2025108` (`Đã thôi việc`) | Báo "Nhân sự đã thôi việc, không thể bổ nhiệm"; không lưu. |
| **TC_UC1.7_11** | Nhân sự chưa có hợp đồng hợp lệ | R6 – X4-N3 | Như TC_UC1.7_06. | Nhân sự: `CB2026015` (`Chưa hợp đồng`) | Báo "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"; không lưu. |
| **TC_UC1.7_12** | Nhân sự đã bổ nhiệm tại đơn vị đích | R7 – X4-N4 | Như TC_UC1.7_06. | Nhân sự: `CB2026001` (đang ở `Khoa CNTT`) | Báo "Nhân sự đã được bổ nhiệm tại đơn vị này"; không lưu. |
| **TC_UC1.7_13** | Nhân sự đang ở đơn vị khác nhưng chọn Chờ xét | R7 – X4-N5 | Như TC_UC1.7_06. | Loại: `Nhân sự chờ xét`, Nhân sự: `CB2026011` (đang ở `Phòng Thiết bị`) | Báo "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"; không lưu. |
| **TC_UC1.7_14** | Ngày bắt đầu trước ngày thành lập đơn vị | R8 – X6 (< ngày thành lập) | 1. Mở `Đơn vị mới` (thành lập `15/10/2026`) → "Bổ nhiệm nhân sự".<br>2. Chọn `CB2026010`, Ngày bắt đầu `10/10/2026`.<br>3. Nhấn "Bổ nhiệm". | Đơn vị đích: `Đơn vị mới`, Nhân sự: `CB2026010`, Ngày bắt đầu: `10/10/2026` | Báo "Ngày bắt đầu không được trước ngày thành lập đơn vị"; không lưu. |
| **TC_UC1.7_15** | Ngày bắt đầu sau ngày hết hạn HĐ (max+) | R8 – X6 max+ | Như TC_UC1.7_06. | Ngày bắt đầu: `01/01/2028` (HĐ `CB2026010` hết hạn `31/12/2027`) | Báo "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự"; không lưu. |
| **TC_UC1.7_16** | Đơn vị đã có người giữ chức vụ trưởng | R9 – X5-N1 | 1. Mở `Khoa Cơ khí` (đã có Trưởng khoa) → "Bổ nhiệm nhân sự".<br>2. Chọn `CB2026010`, Chức vụ `Trưởng khoa`, Ngày `20/05/2027`.<br>3. Nhấn "Bổ nhiệm". | Đơn vị đích: `Khoa Cơ khí`, Nhân sự: `CB2026010`, Chức vụ: `Trưởng khoa` | Báo "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới"; không lưu. |
| **TC_UC1.7_17** | Bổ nhiệm thành công – danh nghĩa | R10 – nom | 1. Mở `Khoa CNTT` → "Bổ nhiệm nhân sự".<br>2. Nhập bộ chuẩn.<br>3. Nhấn "Bổ nhiệm". | Bộ chuẩn (`CB2026010`, `Không chức vụ`, `20/05/2027`) | Báo "Bổ nhiệm thành công"; `CB2026010` hiện trong danh sách `Khoa CNTT`, trạng thái `"Đang công tác"`. |
| **TC_UC1.7_18** | Ngày bắt đầu là hôm nay (min) | R10 – X6 min | Như TC_UC1.7_17. | Ngày bắt đầu: `09/10/2026` | Như TC_UC1.7_17 (ngày bổ nhiệm `09/10/2026`). |
| **TC_UC1.7_19** | Ngày bắt đầu là ngày mai (min+) | R10 – X6 min+ | Như TC_UC1.7_17. | Ngày bắt đầu: `10/10/2026` | Như TC_UC1.7_17 (ngày bổ nhiệm `10/10/2026`). |
| **TC_UC1.7_20** | Ngày bắt đầu trước hết hạn HĐ 1 ngày (max-) | R10 – X6 max- | Như TC_UC1.7_17. | Ngày bắt đầu: `30/12/2027` | Như TC_UC1.7_17 (ngày bổ nhiệm `30/12/2027`). |
| **TC_UC1.7_21** | Ngày bắt đầu đúng ngày hết hạn HĐ (max) | R10 – X6 max | Như TC_UC1.7_17. | Ngày bắt đầu: `31/12/2027` | Như TC_UC1.7_17 (ngày bổ nhiệm `31/12/2027`). |
| **TC_UC1.7_22** | Bổ nhiệm nhân sự HĐ Chờ gia hạn làm Trưởng khoa | R10 – X4-V2, X5-V2 | Như TC_UC1.7_17. | Nhân sự: `CB2026012` (HĐ `"Chờ gia hạn"` đến `31/10/2026`), Chức vụ: `Trưởng khoa`, Ngày bắt đầu: `15/10/2026` | Báo "Bổ nhiệm thành công"; `CB2026012` làm `Trưởng khoa` tại `Khoa CNTT`, trạng thái `"Đang công tác"`. |
| **TC_UC1.7_23** | Điều chuyển nhân sự từ đơn vị khác | R10 – X2-V2, X4-V3 | 1. Mở `Khoa CNTT` → "Bổ nhiệm nhân sự".<br>2. Chọn `Điều chuyển từ đơn vị khác`, Đơn vị nguồn `Phòng Thiết bị`, Nhân sự `CB2026011`, Chức vụ `Giảng viên`, Ngày `15/10/2026`.<br>3. Nhấn "Bổ nhiệm". | Loại: `Điều chuyển`, Nguồn: `Phòng Thiết bị`, Nhân sự: `CB2026011`, Chức vụ: `Giảng viên`, Ngày: `15/10/2026` | Báo "Bổ nhiệm thành công"; bổ nhiệm cũ của `CB2026011` ở `Phòng Thiết bị` kết thúc (`endedOn = 15/10/2026`); `CB2026011` hiện ở `Khoa CNTT` với chức vụ `Giảng viên`. |
| **TC_UC1.7_24** | Điều chuyển sai đơn vị nguồn | R7 – X4-N6 (S2 × E2, canh sai) | 1. Mở `Khoa CNTT` → "Bổ nhiệm nhân sự".<br>2. Nhập bộ chuẩn Điều chuyển, thay trường như cột Dữ liệu.<br>3. Nhấn "Bổ nhiệm". | Đơn vị nguồn: `Khoa Cơ khí` (`CB2026011` đang ở `Phòng Thiết bị`) | Báo "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; không lưu; `CB2026011` vẫn ở `Phòng Thiết bị`. |
| **TC_UC1.7_25** | Đơn vị nguồn đã giải thể | R3 – X3-N3 | 1. Mở `Khoa CNTT` → "Bổ nhiệm nhân sự".<br>2. Chọn `Điều chuyển từ đơn vị khác`, gõ `Trung tâm Tin học` vào ô Đơn vị nguồn.<br>3. Nhấn "Bổ nhiệm". | Đơn vị nguồn: `Trung tâm Tin học` (Giải thể) | Ô Đơn vị nguồn không gợi ý `Trung tâm Tin học` (chỉ có đơn vị đang hoạt động), ô vẫn trống; nhấn "Bổ nhiệm" báo "Vui lòng chọn đơn vị nguồn để điều chuyển"; không lưu. |
| **TC_UC1.7_26** | Nhân sự chờ xét nhưng còn bổ nhiệm mở | R7 – X4-N7 | Như TC_UC1.7_06. | Nhân sự: `CB2026013` (`Đang chờ xét`, còn bổ nhiệm mở ở `Phòng Thiết bị`) | Báo "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" *(giả định, bảng b)*; không lưu; không tạo bổ nhiệm thứ hai đang mở. |
| **TC_UC1.7_27** | Ngày bắt đầu trước ngày thành lập 1 ngày (min- của ngày thành lập) | R8 – X6 (min- ngày thành lập) | Như TC_UC1.7_14. | Đơn vị đích: `Đơn vị mới` (thành lập `15/10/2026`), Nhân sự: `CB2026010`, Ngày bắt đầu: `14/10/2026` | Báo "Ngày bắt đầu không được trước ngày thành lập đơn vị"; không lưu. |
| **TC_UC1.7_28** | Ngày bắt đầu đúng ngày thành lập (min của ngày thành lập) | R10 – X6 biên ngày thành lập | Như TC_UC1.7_14. | Đơn vị đích: `Đơn vị mới`, Nhân sự: `CB2026010`, Ngày bắt đầu: `15/10/2026` | Báo "Bổ nhiệm thành công"; `CB2026010` hiện trong danh sách `Đơn vị mới`, trạng thái `"Đang công tác"`, ngày bổ nhiệm `15/10/2026`. |
| **TC_UC1.7_29** | Điều chuyển nhân sự đang chờ xét | R7 – X4-N6 (S1 × E2) | Như TC_UC1.7_24. | Nhân sự: `CB2026010` (`Đang chờ xét`) | Báo "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; không lưu; `CB2026010` vẫn `"Đang chờ xét"`. |
| **TC_UC1.7_30** | Điều chuyển nhân sự đã thôi việc | R6 – X4-N2 (S4 × E2) | Như TC_UC1.7_24. | Nhân sự: `CB2025108` (`Đã thôi việc`) | Báo "Nhân sự đã thôi việc, không thể bổ nhiệm"; không lưu. |

*Ghi chú:* TC_UC1.7_04 để trống cả Đơn vị nguồn và Nhân sự là có chủ đích: theo trình tự sử dụng, Nhân sự được chọn sau Đơn vị nguồn; RB3 kiểm tra (1) Đơn vị nguồn trước (2) Nhân sự nên chỉ báo lỗi X3. TC_UC1.7_14, 16, 27, 28 đổi Đơn vị đích để lấy ngày thành lập / chức vụ trưởng tương ứng của X1.
