## Nguyễn Hồng Phúc (2351170611)

### Thêm mới tài khoản người dùng (UC 1.5)

#### Đặc tả chức năng

**a) Mục đích và phạm vi**

- *Mục đích:* cấp quyền truy cập hệ thống cho một cán bộ đã có hồ sơ nhân sự: tạo tài khoản gắn với đúng một hồ sơ, gán vai trò quyết định các chức năng được dùng, và gửi mật khẩu tạm thời qua email để người dùng tự đăng nhập.
- *Người dùng:* Quản trị viên (đã đăng nhập).
- *Phạm vi:* mỗi lần tạo **một** tài khoản cho **một** hồ sơ nhân sự đã tồn tại, chưa thôi việc và chưa liên kết tài khoản; không tạo hồ sơ nhân sự mới, không cho Quản trị viên tự đặt mật khẩu (mật khẩu tạm thời do hệ thống sinh). Tài khoản mới ở trạng thái "Đang hoạt động" *(giả định)*, tên đăng nhập là mã hồ sơ viết thường (ví dụ `cb010`) *(giả định)*; Email được chuẩn hóa (bỏ khoảng trắng hai đầu, chuyển chữ thường) trước khi kiểm tra và lưu. Đổi mật khẩu và khóa / mở khóa thuộc các chức năng khác.
- *Cách dùng:* tại danh sách tài khoản nhấn "Thêm mới người dùng" → nhập biểu mẫu → nhấn "Lưu" (hoặc nhấn "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- |
| X1 | Email | Chuỗi ký tự (bỏ khoảng trắng đầu/cuối, chuyển chữ thường trước khi kiểm tra, lưu và gửi thư) | Có | (1) Đúng định dạng `tên@tên-miền`: đúng 1 `@`, không chứa khoảng trắng ở giữa, không bắt đầu/kết thúc bằng `.` và không có `..` liên tiếp; phần tên miền có ≥ 2 nhãn, đuôi ≥ 2 chữ cái.<br>(2) Duy nhất: chưa tài khoản nào dùng (so sánh không phân biệt hoa/thường).<br>(3) Phần tên `1..64` ký tự, mỗi nhãn tên miền `1..63` ký tự.<br>(4) Tổng `độ dài ≤ 255` ký tự sau khi bỏ khoảng trắng đầu/cuối (theo cột Email trong CSDL; không đặt cận dưới riêng). | Trống / chỉ khoảng trắng: "Vui lòng nhập Email"; sai định dạng: "Email không đúng định dạng"; quá dài: "Email không được vượt quá 255 ký tự" *(giả định nội dung)*; trùng: "Email đã tồn tại" |
| X2 | Hồ sơ nhân sự liên kết | Ô chọn có tìm kiếm (gõ mã hoặc tên để chọn; gửi lên mã định danh hồ sơ) | Có | (1) Hồ sơ tồn tại trong CSDL.<br>(2) Trạng thái làm việc khác `"Đã thôi việc"` *(giả định)*.<br>(3) Chưa liên kết với tài khoản nào (mỗi hồ sơ gắn tối đa 1 tài khoản).<br>(4) Tên đăng nhập sinh ra (mã nhân sự viết thường) chưa trùng tên đăng nhập của tài khoản khác; máy chủ kiểm tra lại khi nhấn "Lưu". | Chưa chọn (hoặc gõ mã không có trong gợi ý): "Vui lòng chọn hồ sơ nhân sự"; không tồn tại hoặc đã có tài khoản: "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" *(thông báo chung như mã rút gọn)*; đã thôi việc: "Không thể tạo tài khoản cho nhân sự đã thôi việc" *(giả định)*; trùng tên đăng nhập: "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác" |
| X3 | Vai trò | Danh sách chọn | Có | (1) Thuộc 4 vai trò hệ thống: Quản trị viên, Phòng TCCB, Phòng TCKT, Cán bộ nhân sự (và tồn tại trong CSDL). | Chưa chọn: "Vui lòng chọn vai trò"; mã vai trò không có trong hệ thống (chỉ xảy ra khi gọi API trực tiếp, danh sách chọn không có giá trị này): "Vai trò không hợp lệ" |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | Nút "Hủy" | Nhấn "Hủy" trước khi "Lưu" thì quay lại danh sách tài khoản, không kiểm tra, không lưu. |
| RB2 | X1, X2, X3 | Khi nhấn "Lưu", kiểm tra trước các trường **bắt buộc** theo thứ tự X1, X2, X3; sau đó kiểm tra định dạng, độ dài của X1. Gặp lỗi đầu tiên thì dừng, chỉ báo lỗi đó, giữ dữ liệu đã nhập *(giả định)*. |
| RB3 | X1 ↔ CSDL | Chỉ khi RB2 qua hết mới tra CSDL: Email (đã bỏ khoảng trắng, đổi về chữ thường) chưa được dùng – `Binh.TT@tlu.edu.vn` coi như trùng `binh.tt@tlu.edu.vn`. |
| RB4 | X2 ↔ CSDL | Sau RB3: kiểm tra hồ sơ tồn tại, trạng thái làm việc khác `"Đã thôi việc"` *(giả định)*, chưa liên kết tài khoản (quan hệ 1–1), và mã nhân sự viết thường chưa trùng tên đăng nhập của tài khoản khác trong CSDL. |
| RB5 | X3 ↔ CSDL | Sau RB4: mã vai trò có trong hệ thống. |
| RB6 | Lưu ↔ Gửi email & lịch sử | Tài khoản được lưu, liên kết hồ sơ và ghi 1 dòng lịch sử trước, sau đó mới sinh mật khẩu tạm thời và gửi email; gửi email thất bại **không** hủy tài khoản đã lưu (E3). Việc gửi thư do dịch vụ gửi thư thực hiện sau khi hệ thống lưu tài khoản xong *(giả định)*. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Mọi trường hợp lệ, Email chưa dùng, hồ sơ hợp lệ chưa có tài khoản, gửi email thành công | "Tạo tài khoản thành công"; tài khoản mới hiện trong danh sách | Thêm 1 tài khoản (Email lưu đủ độ dài đã chuẩn hóa, tên đăng nhập là mã nhân sự viết thường, hồ sơ liên kết, vai trò, mật khẩu tạm thời); thêm 1 dòng lịch sử; hộp thư của Email nhận mật khẩu tạm thời |
| Như trên nhưng gửi email thất bại | "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau." | Tài khoản và lịch sử vẫn được lưu đầy đủ; không có email gửi đi |
| Bỏ trống X1 / chưa chọn X2 / chưa chọn X3 | Thông báo của trường bắt buộc đầu tiên bị thiếu: "Vui lòng nhập Email" / "Vui lòng chọn hồ sơ nhân sự" / "Vui lòng chọn vai trò"; giữ dữ liệu đã nhập | Không thay đổi |
| X1 sai định dạng hoặc quá 255 ký tự | "Email không đúng định dạng" / "Email không được vượt quá 255 ký tự" | Không thay đổi |
| X1 đã được tài khoản khác dùng | "Email đã tồn tại" | Không thay đổi |
| X2 không tồn tại / đã thôi việc / đã có tài khoản / trùng `username` | "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" / "Không thể tạo tài khoản cho nhân sự đã thôi việc" / "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác" | Không thay đổi |
| X3 không hợp lệ (mã vai trò không có trong hệ thống khi gọi API trực tiếp) | "Vai trò không hợp lệ" | Không thay đổi |
| Nhấn "Hủy" | Quay lại danh sách tài khoản | Không thay đổi |

#### Kiểm thử hộp đen

**a) Xét biến X1 – Email**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc / cách nhập (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Cách nhập: bỏ khoảng trắng đầu/cuối, chuyển chữ thường | **Đoán lỗi theo kinh nghiệm** | Lỗi hay gặp khi quên chuẩn hóa trước lúc kiểm tra trùng, lưu hoặc gửi thư (bổ sung đại diện `X1-V1`). |
| Bắt buộc (`Có`) | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Tách lớp thiếu dữ liệu (`X1-N1`), bổ sung chuỗi chỉ khoảng trắng vì dễ sót trước khi bỏ khoảng trắng đầu/cuối. |
| (1) Định dạng `tên@tên-miền` | **Phân vùng tương đương** | Các dạng sai cú pháp là các lớp rời nhau (`X1-N2`..`X1-N5`), không có thứ tự để lấy biên. |
| (2) Duy nhất không phân biệt hoa/thường | **Phân vùng tương đương** | Chia thành lớp chưa có (`X1-V1`), trùng chính xác (`X1-N6`) và trùng khác hoa/thường (`X1-N7`). |
| (3)–(4) Độ dài `≤ 255` (tên `1..64`, miền `1..63`) | **Phân tích giá trị biên** | Độ dài là miền số nguyên có thứ tự dễ lệch `≤`/`<` hoặc cắt chuỗi; chỉ có cận trên nên lấy `nom, max-, max, max+`. |

*Phân vùng tương đương:* Nhặt 3 ràng buộc về sự hiện diện và tính hợp lệ nội dung của Email (bỏ qua độ dài `(3)–(4)` để xét ở *Giá trị biên*): **Bắt buộc (`Có`)**, **(1) Định dạng `tên@tên-miền`** và **(2) Duy nhất trong CSDL**:
- Từ *Bắt buộc (`Có`)* kết hợp đoán lỗi khi bỏ khoảng trắng đầu/cuối → tách vùng lỗi thiếu dữ liệu `X1-N1`.
- Từ *(1) Định dạng* có 4 dạng sai cú pháp rời nhau (thiếu `@`, sai cấu trúc quanh `@`, khoảng trắng ở giữa, `..` hoặc chấm đầu/cuối) → tách thành 4 vùng lỗi `X1-N2`, `X1-N3`, `X1-N4`, `X1-N5`.
- Từ *(2) Duy nhất không phân biệt hoa/thường* → tách 2 vùng lỗi đã tồn tại trong CSDL (khớp chính xác `X1-N6` và khác hoa/thường `X1-N7`).
- Những giá trị thỏa **đồng thời cả 3 ràng buộc** được gộp thành **1 vùng hợp lệ duy nhất `X1-V1`** (kèm đại diện chuẩn hóa theo *Cách nhập*). Tổng cộng có **8 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1), (2) | X1-V1 | Đúng cấu trúc `tên@tên-miền` (không khoảng trắng giữa, không `..`, đuôi ≥ 2 chữ cái), **chưa có** trong CSDL | Có | `long.dv@tlu.edu.vn`; `"  Long.DV@TLU.edu.vn "` *(kinh nghiệm: khoảng trắng + chữ hoa)* | Hợp lệ, lưu chữ thường |
| Bắt buộc (`Có`) | X1-N1 | Không có dữ liệu: để trống hoặc chỉ gồm khoảng trắng | Không | *(trống)*; `"   "` *(kinh nghiệm: chỉ khoảng trắng)* | "Vui lòng nhập Email" |
| (1) Định dạng | X1-N2 | Có dữ liệu nhưng không có ký tự `@` | Không | `long.dvtlu.edu.vn` | "Email không đúng định dạng" |
| (1) Định dạng | X1-N3 | Có `@` nhưng sai cấu trúc (thiếu tên/tên miền, thiếu `.`, đuôi `< 2` ký tự, > 1 `@`) | Không | `long.dv@` | "Email không đúng định dạng" |
| (1) Định dạng | X1-N4 | Có `@` nhưng chứa khoảng trắng ở giữa | Không | `"long dv@tlu.edu.vn"` | "Email không đúng định dạng" |
| (1) Định dạng | X1-N5 | Có `@` nhưng có dấu chấm liên tiếp `".."` hoặc chấm đầu/cuối | Không | `"long..dv@tlu.edu.vn"` | "Email không đúng định dạng" |
| (2) Duy nhất | X1-N6 | Đúng định dạng, **đã có** trong CSDL (khớp chính xác) | Không | `binh.tt@tlu.edu.vn` (của `cb002`) | "Email đã tồn tại" |
| (2) Duy nhất | X1-N7 | Đúng định dạng, **đã có** trong CSDL (chỉ khác chữ hoa/thường) | Không | `Binh.TT@tlu.edu.vn` | "Email đã tồn tại" |

*Giá trị biên:*
- *Ràng buộc (4) – Tổng độ dài Email `≤ 255`* (cận trên một phía, bước 1 ký tự; không có cận dưới độc lập vì chuỗi rỗng thuộc `X1-N1`). Chuỗi biên `E(m)` = `long.dv` + 57 chữ `x` + `@` + 59 chữ `a` + `.` + 59 chữ `b` + `.` + `m` chữ `c` + `.tlu.edu.vn`, dài `196 + m` ký tự:

| nom | max- | max | max+ |
| :---: | :---: | :---: | :---: |
| 18 (`long.dv@tlu.edu.vn`) | 254 (`E(58)`) | 255 (`E(59)`) | 256 (`E(60)`) |

- *Ràng buộc (3) – Độ dài phần tên `1..64` và từng nhãn tên miền `1..63`:* chuỗi `E(m)` ở trên đã giữ phần tên ở đúng cận trên `64` ký tự và các nhãn tên miền `≤ 63` ký tự; không tách thêm ca lỗi vượt `64`/`63` độc lập vì thông báo lỗi dùng chung `"Email không đúng định dạng"` với `X1-N3`.

*Bảng quyết định của biến X1 (kết hợp vùng và biên):* Từ **8 vùng tương đương** (`X1-V1`, `X1-N1..N7`) và **4 giá trị biên** độ dài ở trên, nhóm theo thứ tự kiểm tra và 5 đầu ra khác nhau để lập **4 điều kiện**:
- **C1 (Có dữ liệu):** từ ràng buộc *Bắt buộc* và vùng thiếu dữ liệu `X1-N1` (trống, `"   "`) → quyết định `A1`.
- **C2 (Đúng định dạng):** gộp 4 vùng sai cú pháp của ràng buộc *(1)* (`X1-N2..N5`) vì cùng bước kiểm tra cú pháp và chung thông báo `A2`.
- **C3 (`độ dài ≤ 255`):** từ miền giá trị biên của ràng buộc *(4)* (`max+ = 256` vi phạm; `nom = 18`, `max- = 254`, `max = 255` thỏa) → quyết định `A3`.
- **C4 (Chưa có trong CSDL):** gộp 2 vùng trùng của ràng buộc *(2)* (`X1-N6`, `X1-N7`) vì cùng bước kiểm tra trùng không phân biệt hoa/thường và chung thông báo `A4` (thỏa cả `C1..C4` là vùng `X1-V1` → `A5`).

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

*Kiểm tra đầy đủ bảng quyết định:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X1:* từ 8 vùng, 4 giá trị biên và 5 luật → **13 giá trị kiểm thử** (R1: 2 từ X1-N1; R2: 4 từ X1-N2..N5; R3: 1 là `max+ = 256`; R4: 2 từ X1-N6, N7; R5: 4 gồm `nom = 18`, `max- = 254`, `max = 255` và đại diện chuẩn hóa `"  Long.DV@TLU.edu.vn "`).

**b) Xét biến X2 – Hồ sơ nhân sự liên kết**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1)–(4) tồn tại, chưa thôi việc, chưa có TK, mã nhân sự chưa trùng tên đăng nhập | **Phân vùng tương đương** | Mã hồ sơ và trạng thái liên kết là tập rời rạc, không có thứ tự để xét biên; tách thành 1 vùng hợp lệ và 5 vùng lỗi. |

*Phân vùng tương đương:* Nhặt toàn bộ **Bắt buộc (`Có`)** và các ràng buộc trạng thái **(1)–(4)** (biến định danh rời rạc, không có giá trị biên):
- Từ *Bắt buộc* → tách vùng chưa chọn `X2-N1`; từ *(1)* → không tồn tại CSDL `X2-N2`; từ *(2)* → `"Đã thôi việc"` `X2-N3`; từ *(3)* → đã liên kết tài khoản `X2-N4`; từ *(4)* → mã nhân sự viết thường trùng tên đăng nhập tài khoản khác `X2-N5`.
- Phần thỏa **đồng thời cả 5 điều kiện** gộp thành **1 vùng hợp lệ `X2-V1`**. Tổng cộng có **6 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1)–(4) | X2-V1 | Hồ sơ có trong CSDL, chưa thôi việc, chưa liên kết tài khoản, mã nhân sự chưa trùng tên đăng nhập | Có | `CB010 - Đỗ Văn Long` | Đi tiếp |
| Bắt buộc (`Có`) | X2-N1 | Chưa chọn hồ sơ | Không | *(chưa chọn)* | "Vui lòng chọn hồ sơ nhân sự" |
| (1) Tồn tại CSDL | X2-N2 | Mã hồ sơ không có trong CSDL | Không | `CB998` | "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" |
| (2) Khác `"Đã thôi việc"` | X2-N3 | Hồ sơ có trong CSDL nhưng ở trạng thái `"Đã thôi việc"` | Không | `CB2025108 - Nguyễn Văn Nghỉ` | "Không thể tạo tài khoản cho nhân sự đã thôi việc" |
| (3) Chưa liên kết TK | X2-N4 | Hồ sơ có trong CSDL nhưng đã liên kết tài khoản | Không | `CB004 - Phạm Thị Dung` (đã có `cb004`) | "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" |
| (4) Chưa trùng tên đăng nhập | X2-N5 | Hồ sơ chưa liên kết tài khoản, nhưng mã nhân sự viết thường trùng tên đăng nhập tài khoản khác | Không | `CB016 - Trần Minh Hải` (đã có tài khoản `cb016`) | "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác" |

*Bảng quyết định của biến X2:* Từ **6 vùng tương đương** (`X2-V1`, `X2-N1..N5`) và thứ tự kiểm tra hồ sơ nhân sự, tách mỗi điều kiện tương ứng 1 ràng buộc trong *Đặc tả b* (tổ hợp thỏa hết là `X2-V1` → `A5`):
- **C1 (Đã chọn hồ sơ):** từ ràng buộc *Bắt buộc* và vùng `X2-N1` → quyết định `A1`.
- **C2 (Tồn tại trong CSDL):** từ ràng buộc *(1)* và vùng `X2-N2` → gộp chung thông báo `A2` với `C4`.
- **C3 (Khác `"Đã thôi việc"`):** từ ràng buộc *(2)* và vùng `X2-N3` → quyết định `A3`.
- **C4 (Chưa liên kết TK):** từ ràng buộc *(3)* và vùng `X2-N4` → quyết định `A2`.
- **C5 (Chưa trùng tên đăng nhập):** từ ràng buộc *(4)* và vùng `X2-N5` → quyết định `A4`.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **C1:** Đã chọn hồ sơ | F | T | T | T | T | T |
| **C2:** Tồn tại trong CSDL | – | F | T | T | T | T |
| **C3:** Khác `"Đã thôi việc"` | – | – | F | T | T | T |
| **C4:** Chưa liên kết TK | – | – | – | F | T | T |
| **C5:** Chưa trùng tên đăng nhập | – | – | – | – | F | T |
| **A1:** "Vui lòng chọn hồ sơ nhân sự" | X | | | | | |
| **A2:** "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | | X | | X | | |
| **A3:** "Không thể tạo tài khoản cho nhân sự đã thôi việc" | | | X | | | |
| **A4:** "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác" | | | | | X | |
| **A5:** Hồ sơ hợp lệ | | | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 16 + 8 + 4 + 2 + 1 + 1 = 32 = 2⁵ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X2:* từ 6 vùng và 6 luật → **6 giá trị kiểm thử** (1 hợp lệ ở R6, 5 không hợp lệ ở R1–R5).

**c) Xét biến X3 – Vai trò**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) thuộc 4 vai trò hệ thống | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Danh sách chọn gồm 4 giá trị rời rạc, không có thứ tự; `X3-N2` không tạo được từ giao diện nên phủ ở kiểm thử đơn vị. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và **(1) Thuộc 4 vai trò hệ thống** (tập chọn rời rạc, không có giá trị biên):
- Từ *Bắt buộc* → tách vùng chưa chọn `X3-N1`; từ *(1)* → tách vùng mã vai trò không tồn tại `X3-N2` (chỉ phát sinh qua API, không chọn được trên giao diện).
- Đã chọn một trong 4 vai trò hợp lệ đều có cùng xử lý đi tiếp nên gộp thành **1 vùng hợp lệ `X3-V1`**. Tổng cộng có **3 vùng**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X3-V1 | Đã chọn một trong 4 vai trò | Có | `Cán bộ nhân sự` | Đi tiếp |
| Bắt buộc (`Có`) | X3-N1 | Chưa chọn vai trò | Không | *(chưa chọn)* | "Vui lòng chọn vai trò" |
| (1) Thuộc 4 vai trò | X3-N2 | Mã vai trò không có trong hệ thống | Không | – *(chỉ tạo được qua API; phủ ở kiểm thử đơn vị UT_UC1.5_05)* | "Vai trò không hợp lệ" |

*Giá trị biên:* không áp dụng (danh sách không có thứ tự).

*Bảng quyết định của biến X3:* Từ **3 vùng tương đương** (`X3-V1`, `X3-N1`, `X3-N2`) ứng với 2 ràng buộc và 3 đầu ra khác nhau để lập **2 điều kiện**:
- **C1 (Đã chọn vai trò):** từ ràng buộc *Bắt buộc* và vùng `X3-N1` → quyết định `A1`.
- **C2 (Mã vai trò có trong hệ thống):** từ ràng buộc *(1)* và vùng `X3-N2` → quyết định `A2` (thỏa cả hai là `X3-V1` → `A3`).

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Đã chọn vai trò | F | T | T |
| **C2:** Có trong hệ thống | – | F | T |
| **A1:** "Vui lòng chọn vai trò" | X | | |
| **A2:** "Vai trò không hợp lệ" | | X | |
| **A3:** Vai trò hợp lệ | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 2 + 1 + 1 = 4 = 2² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X3:* từ 3 vùng (2 vùng thao tác được trên UI) và 3 luật → **2 giá trị kiểm thử hộp đen** (R1: 1 là X3-N1; R2: 0 trên UI; R3: 1 là X3-V1).

**d) Sơ đồ chuyển trạng thái**

Không áp dụng cho chức năng này: Use Case chỉ tạo tài khoản ở một trạng thái khởi tạo duy nhất (`"Đang hoạt động"`); các sự kiện chuyển trạng thái tài khoản (khóa / mở khóa, đổi mật khẩu) thuộc chức năng khác ngoài phạm vi.

**e) Bảng quyết định cho toàn bộ chức năng**

*Ánh xạ ràng buộc toàn chức năng (Đặc tả c):* Tổng hợp kết quả phân tích 3 biến **X1** (13 giá trị), **X2** (6 giá trị), **X3** (2 giá trị trên giao diện) cùng quy tắc liên trường `RB1–RB6` theo đúng thứ tự kiểm tra để lập **8 điều kiện** của bảng quyết định ($2^8$):
- **C1 (Nhấn "Lưu"):** từ `RB1`, phân biệt thao tác nhấn `Lưu` với `Hủy` (`A1`).
- **C2, C3, C4 (Kiểm tra bắt buộc X1, X2, X3):** từ thứ tự kiểm tra bắt buộc của `RB2` và 3 vùng thiếu dữ liệu `X1-N1`, `X2-N1`, `X3-N1` → quyết định `A2, A3, A4`.
- **C5 (Email đúng định dạng & `≤ 255`):** từ `RB2`, gộp nhánh định dạng (`X1-N2..N5`) và biên độ dài (`X1 max+`) của `X1` sau khi qua kiểm tra bắt buộc → quyết định `A5`.
- **C6 (Email chưa có trong CSDL):** từ `RB3`, gộp `X1-N6, N7` vào chốt kiểm tra trùng Email → quyết định `A6`.
- **C7 (Hồ sơ hợp lệ):** từ `RB4`, gộp 4 lỗi CSDL của `X2` (`X2-N2..N5`) thành 1 chốt kiểm tra hồ sơ ở cấp chức năng (và bung lại thành 4 ca ở luật `R7`) → quyết định `A7`.
- **C8 (Gửi email thành công):** từ `RB6`, xét kết quả dịch vụ gửi thư sau khi đã lưu tài khoản → quyết định `A8` (thất bại) hoặc `A9` (thành công).

- **A1:** Quay lại danh sách, không lưu. **A2:** "Vui lòng nhập Email". **A3:** "Vui lòng chọn hồ sơ nhân sự". **A4:** "Vui lòng chọn vai trò". **A5:** Báo lỗi định dạng / độ dài Email. **A6:** "Email đã tồn tại". **A7:** Báo lỗi hồ sơ (không tồn tại / đã có TK / đã thôi việc / trùng tên đăng nhập). **A8:** Lưu tài khoản, báo không gửi được email. **A9:** Lưu tài khoản, gửi email, báo "Tạo tài khoản thành công".

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **C1:** Nhấn "Lưu" | F | T | T | T | T | T | T | T | T |
| **C2:** Email có dữ liệu | – | F | T | T | T | T | T | T | T |
| **C3:** Đã chọn hồ sơ | – | – | F | T | T | T | T | T | T |
| **C4:** Đã chọn vai trò | – | – | – | F | T | T | T | T | T |
| **C5:** Email đúng định dạng & `≤ 255` | – | – | – | – | F | T | T | T | T |
| **C6:** Email chưa có trong CSDL | – | – | – | – | – | F | T | T | T |
| **C7:** Hồ sơ hợp lệ (tồn tại, chưa thôi việc, chưa liên kết TK/tên đăng nhập) | – | – | – | – | – | – | F | T | T |
| **C8:** Gửi email thành công | – | – | – | – | – | – | – | F | T |
| **A1:** Quay lại, không lưu | X | | | | | | | | |
| **A2:** "Vui lòng nhập Email" | | X | | | | | | | |
| **A3:** "Vui lòng chọn hồ sơ nhân sự" | | | X | | | | | | |
| **A4:** "Vui lòng chọn vai trò" | | | | X | | | | | |
| **A5:** Lỗi định dạng / độ dài Email | | | | | X | | | | |
| **A6:** "Email đã tồn tại" | | | | | | X | | | |
| **A7:** Lỗi hồ sơ / thôi việc / trùng tên đăng nhập | | | | | | | X | | |
| **A8:** Lưu TK, báo gửi email thất bại | | | | | | | | X | |
| **A9:** Lưu TK, gửi email, báo thành công | | | | | | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 256 = 2⁸ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Phân bổ ca kiểm thử từ 9 luật (kết hợp các giá trị ở mục a–c):* mỗi luật có ít nhất 1 ca, mở rộng cho từng vùng/biên của X1–X3:
- **R1 (1 ca):** Dữ liệu chuẩn, nhấn "Hủy". **R3 (1 ca):** Chưa chọn hồ sơ (`X2-N1`). **R4 (1 ca):** Chưa chọn vai trò (`X3-N1`). **R8 (1 ca):** Tắt dịch vụ gửi thư.
- **R2 (3 ca):** Email trống / chỉ khoảng trắng (`X1-N1`) + 1 ca sai đồng thời 2 trường (trống Email & chưa chọn Vai trò) để kiểm tra quy tắc dừng ở lỗi đầu tiên `RB2` *(ngoại lệ có chủ đích của nguyên tắc mỗi ca lỗi chỉ thay 1 giá trị)*.
- **R5 (5 ca):** 4 lỗi định dạng Email (`X1-N2`..`X1-N5`) + vượt độ dài (`X1 max+ = 256`).
- **R6 (2 ca):** Email trùng khớp chính xác (`X1-N6`) và trùng khác hoa/thường (`X1-N7`).
- **R7 (4 ca):** Hồ sơ không tồn tại (`X2-N2`), đã thôi việc (`X2-N3`), đã có tài khoản (`X2-N4`), trùng tên đăng nhập (`X2-N5`).
- **R9 (4 ca):** 1 ca danh nghĩa (`nom = 18`) + 2 ca biên độ dài X1 (`max- = 254`, `max = 255`) + 1 ca chuẩn hóa khoảng trắng/chữ hoa (`"  Long.DV@TLU.edu.vn "`).
- **Tổng:** 1 + 3 + 1 + 1 + 5 + 2 + 4 + 1 + 4 = **22 ca kiểm thử**.

**f) Bảng ca kiểm thử của chức năng**

*Nguồn xây dựng ca kiểm thử:* **22 ca kiểm thử** dưới đây được suy ra theo nguyên tắc **bao phủ tối đa với số ca tối thiểu**: lấy **9 luật (`R1–R9`) của Bảng quyết định toàn chức năng (mục e)** làm khung (`9` ca gốc), rồi tách thêm **13 ca mở rộng** (tách riêng từng vùng không hợp lệ của `X1, X2` để tránh che lỗi, 1 ca thử dừng lỗi đầu `RB2`, và các biên `max-, max, max+` + chuẩn hóa của `X1` ở mục a–c; chi tiết ánh xạ xem cột *Luật – giá trị*).

*Dữ liệu chung:*
- Đăng nhập bằng tài khoản Quản trị viên; khôi phục CSDL trước mỗi ca: tài khoản `cb002` dùng `binh.tt@tlu.edu.vn`; `CB004` đã có tài khoản `cb004`; `CB010` chưa có tài khoản; `CB2025108` ở trạng thái `"Đã thôi việc"` (chưa có tài khoản); `CB016` chưa liên kết tài khoản nhưng đã có tài khoản `cb016` tồn tại độc lập; không có `CB998`. Dịch vụ gửi thư hoạt động bình thường (trừ TC_UC1.5_12).
- **Dữ liệu chuẩn:** Email `long.dv@tlu.edu.vn`, Hồ sơ `CB010 - Đỗ Văn Long`, Vai trò `Cán bộ nhân sự`. Mỗi ca lỗi chỉ thay **một** giá trị (trừ TC_UC1.5_18 kiểm tra RB2).

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.5_01** | Nhấn "Hủy" trên biểu mẫu | R1 | 1. Tại danh sách tài khoản, nhấn "Thêm mới người dùng".<br>2. Nhập dữ liệu chuẩn.<br>3. Nhấn "Hủy". | Dữ liệu chuẩn | Quay lại danh sách tài khoản; không có tài khoản `cb010`. |
| **TC_UC1.5_02** | Email để trống | R2 – X1-N1 (trống) | 1. Nhấn "Thêm mới người dùng".<br>2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Lưu". | Email: *(trống)* | Báo "Vui lòng nhập Email"; quay lại biểu mẫu, không tạo tài khoản. |
| **TC_UC1.5_03** | Chưa chọn hồ sơ nhân sự | R3 – X2-N1 | Như TC_UC1.5_02. | Hồ sơ: *(chưa chọn)* | Báo "Vui lòng chọn hồ sơ nhân sự"; không tạo tài khoản. |
| **TC_UC1.5_04** | Chưa chọn vai trò | R4 – X3-N1 | Như TC_UC1.5_02. | Vai trò: *(chưa chọn)* | Báo "Vui lòng chọn vai trò"; không tạo tài khoản. |
| **TC_UC1.5_05** | Email thiếu ký tự `@` | R5 – X1-N2 | Như TC_UC1.5_02. | Email: `long.dvtlu.edu.vn` | Báo "Email không đúng định dạng"; không tạo tài khoản. |
| **TC_UC1.5_06** | Email thiếu tên miền sau `@` | R5 – X1-N3 | Như TC_UC1.5_02. | Email: `long.dv@` | Báo "Email không đúng định dạng"; không tạo tài khoản. |
| **TC_UC1.5_07** | Email dài 256 ký tự (max+) | R5 – X1 max+ | Như TC_UC1.5_02. | Email: `E(60)` (chuỗi biên dài 256 ký tự) | Báo "Email không được vượt quá 255 ký tự"; không tạo tài khoản. |
| **TC_UC1.5_08** | Email trùng email đã có | R6 – X1-N6 | Như TC_UC1.5_02. | Email: `binh.tt@tlu.edu.vn` | Báo "Email đã tồn tại"; không tạo tài khoản, tài khoản `cb002` không đổi. |
| **TC_UC1.5_09** | Email trùng nhưng khác chữ hoa / thường | R6 – X1-N7 | Như TC_UC1.5_02. | Email: `Binh.TT@tlu.edu.vn` | Như TC_UC1.5_08. |
| **TC_UC1.5_10** | Hồ sơ nhân sự không tồn tại | R7 – X2-N2 | Như TC_UC1.5_02 (gõ mã hồ sơ vào ô tìm kiếm). | Hồ sơ: `CB998` | Báo "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"; không tạo tài khoản. |
| **TC_UC1.5_11** | Hồ sơ đã có tài khoản | R7 – X2-N4 | Như TC_UC1.5_02. | Hồ sơ: `CB004 - Phạm Thị Dung` | Như TC_UC1.5_10; hồ sơ `CB004` vẫn chỉ liên kết tài khoản `cb004`. |
| **TC_UC1.5_12** | Gửi email mật khẩu tạm thời thất bại | R8 | Tiền đề: tắt dịch vụ gửi thư trên môi trường kiểm thử.<br>1–3. Như TC_UC1.5_02 với dữ liệu chuẩn. | Dữ liệu chuẩn | Báo "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau."; tài khoản `cb010` vẫn được lưu và liên kết hồ sơ `CB010`; không có email gửi đi. |
| **TC_UC1.5_13** | Thêm thành công – giá trị danh nghĩa | R9 – nom | 1–3. Như TC_UC1.5_02 với dữ liệu chuẩn.<br>4. Kiểm tra hộp thư của Email. | Email: `long.dv@tlu.edu.vn` (18 ký tự), Hồ sơ `CB010`, Vai trò `Cán bộ nhân sự` | Báo "Tạo tài khoản thành công"; tài khoản `cb010` hiện trong danh sách, trạng thái khởi tạo "Đang hoạt động", vai trò Cán bộ nhân sự, liên kết hồ sơ `CB010`; ghi lịch sử; hộp thư nhận email chứa mật khẩu tạm thời. |
| **TC_UC1.5_14** | Email dài 254 ký tự (max-) | R9 – X1 max- | Như TC_UC1.5_13. | Email: `E(58)` (chuỗi biên dài 254 ký tự), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu đủ 254 ký tự (không bị cắt). |
| **TC_UC1.5_15** | Email dài 255 ký tự (max) | R9 – X1 max | Như TC_UC1.5_13. | Email: `E(59)` (chuỗi biên dài 255 ký tự), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu đủ 255 ký tự (không bị cắt). |
| **TC_UC1.5_16** | Email có khoảng trắng đầu/cuối và chữ hoa | R9 – X1-V1 (chuẩn hóa) | Như TC_UC1.5_13. | Email: `"  Long.DV@TLU.edu.vn "` (2 khoảng trắng đầu, 1 khoảng trắng cuối), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu là `long.dv@tlu.edu.vn` (đã bỏ khoảng trắng, chữ thường); email mật khẩu gửi tới `long.dv@tlu.edu.vn`. |
| **TC_UC1.5_17** | Email chỉ gồm khoảng trắng | R2 – X1-N1 (khoảng trắng) | Như TC_UC1.5_02. | Email: `"   "` (3 khoảng trắng) | Báo "Vui lòng nhập Email"; không tạo tài khoản. |
| **TC_UC1.5_18** | Hai trường sai cùng lúc – chỉ báo lỗi đầu tiên | R2 – RB2 | 1. Nhấn "Thêm mới người dùng".<br>2. Để trống Email, chọn Hồ sơ `CB010`, không chọn Vai trò.<br>3. Nhấn "Lưu". | Email: *(trống)*, Hồ sơ: `CB010 - Đỗ Văn Long`, Vai trò: *(chưa chọn)* | Chỉ báo "Vui lòng nhập Email" (không báo "Vui lòng chọn vai trò"); biểu mẫu vẫn giữ Hồ sơ `CB010` đã chọn; không tạo tài khoản. |
| **TC_UC1.5_19** | Email chứa khoảng trắng ở giữa | R5 – X1-N4 | Như TC_UC1.5_02. | Email: `"long dv@tlu.edu.vn"` | Báo "Email không đúng định dạng"; không tạo tài khoản. |
| **TC_UC1.5_20** | Email chứa hai dấu chấm liên tiếp | R5 – X1-N5 | Như TC_UC1.5_02. | Email: `"long..dv@tlu.edu.vn"` | Báo "Email không đúng định dạng"; không tạo tài khoản. |
| **TC_UC1.5_21** | Hồ sơ nhân sự đã thôi việc | R7 – X2-N3 | Như TC_UC1.5_02. | Hồ sơ: `CB2025108 - Nguyễn Văn Nghỉ` (`Đã thôi việc`) | Báo "Không thể tạo tài khoản cho nhân sự đã thôi việc"; không tạo tài khoản. |
| **TC_UC1.5_22** | Mã cán bộ trùng tên đăng nhập đã có | R7 – X2-N5 | Như TC_UC1.5_02. | Hồ sơ: `CB016 - Trần Minh Hải` (chưa liên kết tài khoản, đã có tên đăng nhập `"cb016"`) | Báo "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác"; không tạo tài khoản. |

#### Kiểm thử hộp trắng

*Quy ước:* `db.xxx()` là hàm truy vấn CSDL, mỗi lời gọi là 1 câu lệnh; các câu lệnh tuần tự liền nhau được gộp thành một đỉnh; mọi `throw` / `return` nối về đỉnh `end`. Số đỉnh N tính cả `start` và `end`.

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `createAccount(data)` – tạo tài khoản cho một hồ sơ nhân sự. Điểm cuối API tham chiếu: `POST /api/accounts`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function createAccount(data) {
  const email = data.email.trim().toLowerCase();                       // 1
  const existing = await db.findUserByEmail(email);                    // 2
  if (existing)                                                        // 3
    throw new Error("Email đã tồn tại");                               // 4
  const employee = await db.findEmployee(data.employeeId);             // 5
  if (!employee || employee.userId)                                    // 6
    throw new Error("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"); // 7
  const role = await db.findRole(data.roleCode);                       // 8
  if (!role)                                                           // 9
    throw new Error("Vai trò không hợp lệ");                           // 10
  const user = await db.insertUser(email, employee, role);             // 11
  await db.linkEmployee(employee.id, user.id);                         // 12
  return { username: user.username, message: "Tạo tài khoản thành công" }; // 13
}
```

*Ghi chú:* `db.insertUser` lấy mã cán bộ (viết thường) làm tên đăng nhập; `employee.userId` khác rỗng nghĩa là hồ sơ đã liên kết với một tài khoản. Tiền đề của hàm: đăng nhập Quản trị viên `cb001`; tài khoản `cb002` đã dùng email `binh.tt@tlu.edu.vn`; hồ sơ `CB010` chưa có tài khoản, hồ sơ `CB004` đã liên kết tài khoản `cb004`; không có hồ sơ `CB998`.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n12["1,2"]
    n12 --> n3{3}
    n3 -->|"Đ: email đã có"| n4[4]
    n3 -->|"S: email mới"| n5[5]
    n5 --> n6{6}
    n6 -->|"Đ: hồ sơ không hợp lệ"| n7[7]
    n6 -->|"S: hồ sơ chưa liên kết"| n8[8]
    n8 --> n9{9}
    n9 -->|"Đ: không có vai trò"| n10[10]
    n9 -->|"S: vai trò hợp lệ"| n1113["11,12,13"]
    n4 --> E(((end)))
    n7 --> E
    n10 --> E
    n1113 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 3 lệnh `throw` (4, 7, 10) và đoạn tạo tài khoản (11, 12, 13) nằm trên 4 nhánh khác nhau, mỗi nhánh kết thúc hàm, nên cần 4 đường đi riêng. Với mỗi đường, chọn email, hồ sơ và vai trò sao cho các điểm quyết định đứng trước nhận nhánh Sai, còn điểm ngay trước lệnh cần phủ nhận nhánh Đúng. Đầu ra mong đợi là thông báo của lệnh `throw` / `return` ở cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.5_01 | start → 1 → 2 → 3 → 5 → 6 → 8 → 9 → 11 → 12 → 13 → end | `email` = "long.dv@tlu.edu.vn", `employeeId` = hồ sơ `CB010` (chưa có tài khoản), `roleCode` = "EMPLOYEE" | "Tạo tài khoản thành công", `username = "cb010"`; hồ sơ `CB010` được liên kết tài khoản mới | Đúng như mong đợi |
| WB_UC1.5_02 | start → 1 → 2 → 3 → 4 → end | `email` = "binh.tt@tlu.edu.vn" (đã có), `employeeId` = hồ sơ `CB010`, `roleCode` = "EMPLOYEE" | Lỗi "Email đã tồn tại" | Đúng như mong đợi |
| WB_UC1.5_03 | start → 1 → 2 → 3 → 5 → 6 → 7 → end | `email` = "long.dv@tlu.edu.vn", `employeeId` = hồ sơ `CB998` (không có trong CSDL), `roleCode` = "EMPLOYEE" | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi |
| WB_UC1.5_05 | start → 1 → 2 → 3 → 5 → 6 → 8 → 9 → 10 → end | `email` = "long.dv@tlu.edu.vn", `employeeId` = hồ sơ `CB010`, `roleCode` = "KHACH" (mã vai trò không có trong hệ thống) | Lỗi "Vai trò không hợp lệ" | Đúng như mong đợi |

**Độ bao phủ C1 = 13/13 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.5_01, WB_UC1.5_02, WB_UC1.5_03, WB_UC1.5_05}** (4 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca gốc WB_UC1.5_01 đi nhánh Sai ở cả 3 điểm quyết định (tạo tài khoản thành công); WB_UC1.5_02, 03, 05 mỗi ca lật đúng một điểm quyết định sang nhánh Đúng. WB_UC1.5_06 đi lại nhánh 3 Đúng với email khác hoa/thường để kiểm tra câu 1 chuẩn hóa chữ thường.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 3 | `existing` | WB_UC1.5_02, 06 | WB_UC1.5_01, 03, 05 |
| 6 | `!employee \|\| employee.userId` | WB_UC1.5_03 | WB_UC1.5_01, 05 |
| 9 | `!role` | WB_UC1.5_05 | WB_UC1.5_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.5_01 | start → 1 → 2 → 3 → 5 → 6 → 8 → 9 → 11 → 12 → 13 → end | `email` = "long.dv@tlu.edu.vn", hồ sơ `CB010`, `roleCode` = "EMPLOYEE" | "Tạo tài khoản thành công", `username = "cb010"` | Đúng như mong đợi |
| WB_UC1.5_02 | start → 1 → 2 → 3 → 4 → end | `email` = "binh.tt@tlu.edu.vn" (đã có) | Lỗi "Email đã tồn tại" | Đúng như mong đợi |
| WB_UC1.5_03 | start → 1 → 2 → 3 → 5 → 6 → 7 → end | `email` = "long.dv@tlu.edu.vn", `employeeId` không có trong CSDL | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi |
| WB_UC1.5_05 | start → 1 → 2 → 3 → 5 → 6 → 8 → 9 → 10 → end | `email` = "long.dv@tlu.edu.vn", hồ sơ `CB010`, `roleCode` = "KHACH" | Lỗi "Vai trò không hợp lệ" | Đúng như mong đợi |
| WB_UC1.5_06 | start → 1 → 2 → 3 → 4 → end | `email` = "Binh.TT@tlu.edu.vn" (chỉ khác hoa/thường), `employeeId` = hồ sơ `CB010`, `roleCode` = "EMPLOYEE" | Lỗi "Email đã tồn tại"; `CB010` không được liên kết tài khoản nào | Đúng như mong đợi |

**Độ bao phủ C2 = 6/6 nhánh = 100%** (01, 02, 03, 05 ứng với 4 đường cơ sở; 06 là dữ liệu thứ hai của đường 1, 2, 3, 4 để kiểm tra câu 1 chuẩn hóa chữ thường).

*Độ phức tạp cyclomatic:* đồ thị ở mục b có N = 12 đỉnh (kể cả `start`, `end`), E = 14 cạnh, P = 3 điểm quyết định (3, 6, 9) ⇒ V(G) = E − N + 2 = 14 − 12 + 2 = 4 = P + 1, đúng bằng 4 đường cơ sở WB_UC1.5_01, 02, 03, 05.

*Kết luận C2:* bộ ca **{WB_UC1.5_01, WB_UC1.5_02, WB_UC1.5_03, WB_UC1.5_05}** (4 ca) đạt C2 = 100%; WB_UC1.5_06 là ca bổ sung, không cần cho C2.

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 6 tách thành **6a** `!employee` và **6b** `employee.userId` (hồ sơ đã liên kết); với `||`, 6a Đúng thì sang câu 7 luôn, không xét 6b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n12["1,2"]
    n12 --> n3{3}
    n3 -->|Đ| n4[4]
    n3 -->|S| n5[5]
    n5 --> n6a{"6a: !employee"}
    n6a -->|Đ| n7[7]
    n6a -->|S| n6b{"6b: đã liên kết"}
    n6b -->|Đ| n7
    n6b -->|S| n8[8]
    n8 --> n9{9}
    n9 -->|Đ| n10[10]
    n9 -->|S| n1113["11,12,13"]
    n4 --> E(((end)))
    n7 --> E
    n10 --> E
    n1113 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* WB_UC1.5_03 (hồ sơ không tồn tại) cho 6a = Đ nên 6b không được xét; muốn 6b = Đ thì hồ sơ phải tồn tại (6a Sai) nhưng đã liên kết tài khoản, nên thêm ca WB_UC1.5_04.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 3 | `existing` | WB_UC1.5_02 | WB_UC1.5_01, 03, 04, 05 |
| 6a | `!employee` | WB_UC1.5_03 | WB_UC1.5_01, 04, 05 |
| 6b | `employee.userId` | WB_UC1.5_04 | WB_UC1.5_01, 05 |
| 9 | `!role` | WB_UC1.5_05 | WB_UC1.5_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.5_01 | start → 1 → 2 → 3 → 5 → 6a → 6b → 8 → 9 → 11 → 12 → 13 → end | `email` = "long.dv@tlu.edu.vn", hồ sơ `CB010` (chưa liên kết), `roleCode` = "EMPLOYEE" | "Tạo tài khoản thành công", `username = "cb010"` | Đúng như mong đợi |
| WB_UC1.5_02 | start → 1 → 2 → 3 → 4 → end | `email` = "binh.tt@tlu.edu.vn" (đã có) | Lỗi "Email đã tồn tại" | Đúng như mong đợi |
| WB_UC1.5_03 | start → 1 → 2 → 3 → 5 → 6a → 7 → end | `email` = "long.dv@tlu.edu.vn", `employeeId` = hồ sơ `CB998` (không có) | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi |
| WB_UC1.5_04 | start → 1 → 2 → 3 → 5 → 6a → 6b → 7 → end | `email` = "long.dv@tlu.edu.vn", `employeeId` = hồ sơ `CB004` (đã liên kết tài khoản `cb004`), `roleCode` = "EMPLOYEE" | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi |
| WB_UC1.5_05 | start → 1 → 2 → 3 → 5 → 6a → 6b → 8 → 9 → 10 → end | `email` = "long.dv@tlu.edu.vn", hồ sơ `CB010`, `roleCode` = "KHACH" | Lỗi "Vai trò không hợp lệ" | Đúng như mong đợi |

**Độ bao phủ C3 = 8/8 giá trị điều kiện con = 100%** (3, 6a, 6b, 9 đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.5_01, WB_UC1.5_02, WB_UC1.5_03, WB_UC1.5_04, WB_UC1.5_05}** (5 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của tham số `data`; đỉnh `if` không def, không c-use, biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 5, 8, 11 (`throw`) và 14 (`return`). Hàm không có vòng lặp nên không có kiểm thử vòng lặp.

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `data` – def tham số |
| 2 | `const email = data.email.trim().toLowerCase()` (câu 1) |
| 3 | `const existing = await db.findUserByEmail(email)` (câu 2) |
| 4 | `if (existing)` (câu 3) |
| 5 | `throw new Error("Email đã tồn tại")` (câu 4) |
| 6 | `const employee = await db.findEmployee(data.employeeId)` (câu 5) |
| 7 | `if (!employee \|\| employee.userId)` (câu 6) |
| 8 | `throw new Error("Hồ sơ nhân sự không tồn tại …")` (câu 7) |
| 9 | `const role = await db.findRole(data.roleCode)` (câu 8) |
| 10 | `if (!role)` (câu 9) |
| 11 | `throw new Error("Vai trò không hợp lệ")` (câu 10) |
| 12 | `const user = await db.insertUser(email, employee, role)` (câu 11) |
| 13 | `await db.linkEmployee(employee.id, user.id)` (câu 12) |
| 14 | `return { username: user.username, message: … }` (câu 13) |

```mermaid
flowchart TD
    n1["1: data"] --> n2["2: email = data.email.trim().toLowerCase()"]
    n2 --> n3["3: existing = findUserByEmail(email)"]
    n3 --> n4{"4: Null"}
    n4 -->|"existing"| n5(["5: throw"])
    n4 -->|"~existing"| n6["6: employee = findEmployee(data.employeeId)"]
    n6 --> n7{"7: Null"}
    n7 -->|"!employee OR employee.userId"| n8(["8: throw"])
    n7 -->|"~(!employee OR employee.userId)"| n9["9: role = findRole(data.roleCode)"]
    n9 --> n10{"10: Null"}
    n10 -->|"!role"| n11(["11: throw"])
    n10 -->|"~(!role)"| n12["12: user = insertUser(email, employee, role)"]
    n12 --> n13["13: linkEmployee(employee.id, user.id)"]
    n13 --> n14(["14: return user.username"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {data} | {} |
| 2 | {email} | {data} |
| 3 | {existing} | {email} |
| 4 | {} | {} |
| 5 | {} | {} |
| 6 | {employee} | {data} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {role} | {data} |
| 10 | {} | {} |
| 11 | {} | {} |
| 12 | {user} | {email, employee, role} |
| 13 | {} | {employee, user} |
| 14 | {} | {user} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `2→3`, `3→4`, `6→7`, `9→10`, `12→13`, `13→14` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (4, 5) | `existing` | {existing} |
| (4, 6) | `~existing` | {existing} |
| (7, 8) | `!employee \|\| employee.userId` | {employee} |
| (7, 9) | `~(!employee \|\| employee.userId)` | {employee} |
| (10, 11) | `!role` | {role} |
| (10, 12) | `~(!role)` | {role} |

*Các biến:* hàm có **6 biến** – `data` (tham số, def tại đỉnh 1), `email` (đỉnh 2), `existing` (đỉnh 3), `employee` (đỉnh 6), `role` (đỉnh 9), `user` (đỉnh 12).

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | data | 1 | c-use đỉnh 2 | 1-2 |
| 2 | data | 1 | c-use đỉnh 6 | 1-2-3-4-6 |
| 3 | data | 1 | c-use đỉnh 9 | 1-2-3-4-6-7-9 |
| 4 | email | 2 | c-use đỉnh 3 | 2-3 |
| 5 | email | 2 | c-use đỉnh 12 | 2-3-4-6-7-9-10-12 |
| 6 | existing | 3 | p-use cạnh (4, 5) | 3-4-5 |
| 7 | existing | 3 | p-use cạnh (4, 6) | 3-4-6 |
| 8 | employee | 6 | p-use cạnh (7, 8) | 6-7-8 |
| 9 | employee | 6 | p-use cạnh (7, 9) | 6-7-9 |
| 10 | employee | 6 | c-use đỉnh 12 | 6-7-9-10-12 |
| 11 | employee | 6 | c-use đỉnh 13 | 6-7-9-10-12-13 |
| 12 | role | 9 | p-use cạnh (10, 11) | 9-10-11 |
| 13 | role | 9 | p-use cạnh (10, 12) | 9-10-12 |
| 14 | role | 9 | c-use đỉnh 12 | 9-10-12 |
| 15 | user | 12 | c-use đỉnh 13 | 12-13 |
| 16 | user | 12 | c-use đỉnh 14 | 12-13-14 |

Không biến nào bị gán lại sau khi gán lần đầu, nên mọi đường trong bảng đều là def-clear; không có bất thường dòng dữ liệu (biến nào cũng được gán trước khi dùng và được dùng sau khi gán).

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-4-6-7-9-10-12-13-14 (tạo tài khoản thành công)
- **P2** = 1-2-3-4-5 (email đã tồn tại)
- **P3** = 1-2-3-4-6-7-8 (hồ sơ không tồn tại hoặc đã liên kết)
- **P4** = 1-2-3-4-6-7-9-10-11 (vai trò không hợp lệ)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `data` | {P1}: P1 chứa 1-2 (def tại 1 → c-use tại 2) | {P1}: P1 chứa 1-2, 1-2-3-4-6, 1-2-3-4-6-7-9 → tới cả 3 c-use | không áp dụng – `data` không có p-use | {P1} |
| `email` | {P1} (2-3) | {P1}: P1 chứa 2-3 và 2-3-4-6-7-9-10-12 | không áp dụng – không có p-use | {P1} |
| `existing` | {P1} (3-4-6) | không áp dụng – không có c-use | {P1, P2}: 3-4-6 ở P1, 3-4-5 ở P2 | {P1, P2} |
| `employee` | {P1} (6-7-9) | {P1}: P1 chứa 6-7-9-10-12 và 6-7-9-10-12-13 | {P1, P3}: 6-7-9 ở P1, 6-7-8 ở P3 | {P1, P3} |
| `role` | {P1} (9-10-12) | {P1} | {P1, P4}: 9-10-12 ở P1, 9-10-11 ở P4 | {P1, P4} |
| `user` | {P1} (12-13) | {P1}: P1 chứa 12-13 và 12-13-14 | không áp dụng – không có p-use | {P1} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `~existing` ∧ `~(!employee ∨ employee.userId)` ∧ `~(!role)` | Email chưa có (`long.dv@tlu.edu.vn`), hồ sơ `CB010` chưa liên kết, `roleCode` = `EMPLOYEE` |
| P2 | `existing` | Email đã có (`binh.tt@tlu.edu.vn`) |
| P3 | `~existing` ∧ `(!employee ∨ employee.userId)` | Email chưa có (`long.dv@tlu.edu.vn`), `employeeId` không có trong CSDL |
| P4 | `~existing` ∧ `~(!employee ∨ employee.userId)` ∧ `!role` | Email chưa có, hồ sơ `CB010`, `roleCode` = `KHACH` |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.5_01 | P1 | `email` = "long.dv@tlu.edu.vn", hồ sơ `CB010`, `roleCode` = "EMPLOYEE" | "Tạo tài khoản thành công", `username = "cb010"` | Đúng như mong đợi | All-defs của cả 6 biến; All-c-uses của `data`, `email`, `employee`, `role`, `user`; p-use (4, 6), (7, 9), (10, 12) |
| DF_UC1.5_02 | P2 | `email` = "binh.tt@tlu.edu.vn" (đã có) | Lỗi "Email đã tồn tại" | Đúng như mong đợi | All-p-uses của `existing` (cạnh (4, 5)) |
| DF_UC1.5_03 | P3 | `email` = "long.dv@tlu.edu.vn", `employeeId` không có trong CSDL | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi | All-p-uses của `employee` (cạnh (7, 8)) |
| DF_UC1.5_04 | P4 | `email` = "long.dv@tlu.edu.vn", hồ sơ `CB010`, `roleCode` = "KHACH" | Lỗi "Vai trò không hợp lệ" | Đúng như mong đợi | All-p-uses của `role` (cạnh (10, 11)) |

*Kết luận dòng dữ liệu:* bộ 4 ca **{DF_UC1.5_01 … DF_UC1.5_04}** (trùng WB_UC1.5_01, 02, 03, 05) đạt **All-du-paths** cho cả 6 biến `data`, `email`, `existing`, `employee`, `role`, `user`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

*Ghi chú đối chiếu đặc tả:* hàm `createAccount` rút gọn chưa có nhánh kiểm tra định dạng Email (`X1`), trạng thái `"Đã thôi việc"` và trùng `username` theo `staffCode` (`X2`); các điều kiện này được bổ sung từ đặc tả trong phần kiểm thử đơn vị (`UT_UC1.5_07…09`, phát hiện `BUG_UC1.5_01…03`).

---

#### Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* `createAccount()` (UC 1.5), `createEvaluation()` (UC 1.6), `appointEmployee()` (UC 1.7). Lớp truy cập CSDL được thay bằng stub.

*Phần dùng chung của tệp kiểm thử:*

```ts
import { beforeEach, describe, expect, test, vi } from "vitest";
import { appointEmployee, createAccount, createEvaluation } from "../src/auth/auth.service";
import { db } from "../src/auth/db";

vi.mock("../src/auth/db");

// Dữ liệu mẫu lấy từ "Dữ liệu chung" của bảng ca kiểm thử hộp đen UC 1.5, 1.6, 1.7.
const TODAY = "2026-10-09";
const ACTOR = "u-tccb";
const TK_CB002 = { id: "u-cb002", email: "binh.tt@tlu.edu.vn", status: "active" };
const HS_CB010 = { id: "e-cb010", staffCode: "CB010", userId: null, workStatus: "pending", contractStatus: "valid", hiredOn: "2026-01-01" };
const HS_CB004 = { id: "e-cb004", staffCode: "CB004", userId: "u-cb004", workStatus: "working", contractStatus: "valid", hiredOn: "2020-09-01" };
const HS_CB016 = { id: "e-cb016", staffCode: "CB016", userId: null, workStatus: "working", contractStatus: "valid", hiredOn: "2024-01-01" };
const HS_CB001 = { id: "e-cb001", staffCode: "CB2026001", workStatus: "working", contractStatus: "valid", hiredOn: "2020-09-01" };
const HS_CB011 = { id: "e-cb011", staffCode: "CB2026011", workStatus: "working", contractStatus: "valid", hiredOn: "2021-01-01" };
const HS_CB012 = { id: "e-cb012", staffCode: "CB2026012", workStatus: "pending", contractStatus: "renewal_wait", hiredOn: "2024-11-01" };
const HS_CB015 = { id: "e-cb015", staffCode: "CB2026015", workStatus: "pending", contractStatus: "none", hiredOn: "2026-01-01" };
const HS_NGHI = { id: "e-cb108", staffCode: "CB2025108", userId: null, workStatus: "terminated", contractStatus: "expired", hiredOn: "2019-09-01" };
const ROLES = ["ADMIN", "TCCB", "TCKT", "EMPLOYEE"];

const KHOA_CNTT = { id: "org-cntt", status: "active", foundedOn: "2000-09-01" };
const KHOA_CO_KHI = { id: "org-ck", status: "active", foundedOn: "2000-09-01" };
const PHONG_TB = { id: "org-ptb", status: "active", foundedOn: "2005-01-01" };
const DON_VI_MOI = { id: "org-moi", status: "active", foundedOn: "2026-10-15" };
const TT_GIAI_THE = { id: "org-gt", status: "dissolved", foundedOn: "2000-09-01" };

const STD_REWARD = {
  evalType: "REWARD",
  rewardType: "Khen thưởng vật chất",
  rewardName: "Chiến sĩ thi đua",
  decisionOn: "2026-05-15",
  decisionNo: "1020/QĐ-ĐHTL-TCCB-KT-2026",
  content: "Hoàn thành xuất sắc nhiệm vụ năm học",
  rewardAmount: "1500000.50",
};

function givenAccountData() {
  vi.mocked(db.findUserByEmail).mockImplementation(async (email) => (email === TK_CB002.email ? TK_CB002 : undefined));
  vi.mocked(db.findEmployee).mockImplementation(async (id) => [HS_CB010, HS_CB004, HS_NGHI, HS_CB016].find((e) => e.id === id));
  vi.mocked(db.findRole).mockImplementation(async (code) => (ROLES.includes(code) ? { code } : undefined));
  vi.mocked(db.insertUser).mockImplementation(async (_, emp) => ({ id: "u-new", username: emp.staffCode.toLowerCase() }));
}

function givenEvaluationData() {
  vi.mocked(db.today).mockReturnValue(TODAY);
  vi.mocked(db.findEmployeeById).mockImplementation(async (id) => [HS_CB001, HS_NGHI].find((e) => e.id === id));
  vi.mocked(db.findEvaluationByDecision).mockImplementation(async (empId, decNo, year) =>
    empId === HS_CB001.id && decNo === "099/QĐ-KT-2026" && year === "2026" ? { id: "ev-old" } : undefined,
  );
  vi.mocked(db.insertEvaluation).mockResolvedValue({ id: "ev-new" });
}

function givenAssignmentData() {
  vi.mocked(db.today).mockReturnValue(TODAY);
  vi.mocked(db.findOrgUnit).mockImplementation(async (id) =>
    [KHOA_CNTT, KHOA_CO_KHI, PHONG_TB, DON_VI_MOI, TT_GIAI_THE].find((u) => u.id === id),
  );
  vi.mocked(db.findEmployeeById).mockImplementation(async (id) =>
    [HS_CB010, HS_CB011, HS_CB012, HS_CB015, HS_CB001, HS_NGHI].find((e) => e.id === id),
  );
  vi.mocked(db.findActiveAssignments).mockImplementation(async (empId) => {
    if (empId === HS_CB001.id) return [{ orgUnitId: KHOA_CNTT.id }];
    if (empId === HS_CB011.id) return [{ orgUnitId: PHONG_TB.id }];
    return [];
  });
  vi.mocked(db.hasHeadPosition).mockImplementation(async (orgId, title) =>
    orgId === KHOA_CO_KHI.id && title === "Trưởng khoa",
  );
  vi.mocked(db.insertAssignment).mockResolvedValue({ id: "as-new" });
}

beforeEach(() => {
  vi.resetAllMocks();
});
```

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `createAccount(data)`; mã kiểm thử nằm trong khối `describe("createAccount …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function createAccount(data) {
  const email = data.email.trim().toLowerCase();                       // 1
  const existing = await db.findUserByEmail(email);                    // 2
  if (existing)                                                        // 3
    throw new Error("Email đã tồn tại");                               // 4
  const employee = await db.findEmployee(data.employeeId);             // 5
  if (!employee || employee.userId)                                    // 6
    throw new Error("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"); // 7
  const role = await db.findRole(data.roleCode);                       // 8
  if (!role)                                                           // 9
    throw new Error("Vai trò không hợp lệ");                           // 10
  const user = await db.insertUser(email, employee, role);             // 11
  await db.linkEmployee(employee.id, user.id);                         // 12
  return { username: user.username, message: "Tạo tài khoản thành công" }; // 13
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `data` (`email`, `employeeId`, `roleCode`) và **giá trị do CSDL trả về** ở câu 2 (`db.findUserByEmail`), câu 5 (`db.findEmployee`), câu 8 (`db.findRole`) và câu 11 (`db.insertUser`). Các lời gọi này được thay bằng **stub**: `givenAccountData()` dựng một "CSDL giả" (email `binh.tt@tlu.edu.vn` của `cb002` đã dùng; hồ sơ `CB010` chưa liên kết, hồ sơ `CB004` đã liên kết tài khoản `cb004`; có 4 vai trò `ADMIN`, `TCCB`, `TCKT`, `EMPLOYEE`), nên giá trị stub trả về được quyết định bởi tham số mà ca truyền vào. *Đầu ra của đơn vị* là giá trị `return` ở câu 13 hoặc lỗi `throw` ở câu 4, 7, 10; ngoài ra còn kiểm tra **tác dụng phụ** – câu 11 `db.insertUser` và câu 12 `db.linkEmployee` có được gọi hay không (có gọi nghĩa là đã ghi CSDL), và tham số mà câu 2 nhận được (để kiểm tra câu 1 đã chuẩn hóa email).

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 1 `email.trim().toLowerCase()` | (không rẽ nhánh) | `email` = `Binh.TT@tlu.edu.vn` (khác hoa/thường với email đã có) | `findUserByEmail` nhận `"binh.tt@tlu.edu.vn"` | UT_06 |
| Câu 3 `if (existing)` | Đ | `email` (sau chuẩn hóa) = `binh.tt@tlu.edu.vn` ⇒ stub `findUserByEmail` → tài khoản `cb002` | Câu 4: lỗi "Email đã tồn tại"; `insertUser` / `linkEmployee` không được gọi | UT_02, 06 |
| | S | Email mới `long.dv@tlu.edu.vn` ⇒ stub → `undefined` | (đi tiếp câu 5) | UT_01, 03, 04, 05 |
| Câu 6 `!employee` (6a) | Đ | `employeeId` = `e-cb998` ⇒ stub `findEmployee` → `undefined` | Câu 7: lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"; `insertUser` không được gọi | UT_03 |
| Câu 6 `employee.userId` (6b) | Đ | `employeeId` = `e-cb004` ⇒ stub → hồ sơ có `userId: "u-cb004"` | Như câu 7 ở trên | UT_04 |
| | S | `employeeId` = `e-cb010` ⇒ stub → hồ sơ có `userId: null` | (đi tiếp câu 8) | UT_01, 05 |
| Câu 9 `if (!role)` | Đ | `roleCode` = `KHACH` ⇒ stub `findRole` → `undefined` | Câu 10: lỗi "Vai trò không hợp lệ"; `insertUser` không được gọi | UT_05 |
| | S | `roleCode` = `EMPLOYEE` (Cán bộ nhân sự) ⇒ stub → vai trò `EMPLOYEE` | Câu 11–13: stub `insertUser` → `{ id: "u-new", username: "cb010" }`; `linkEmployee(e-cb010, u-new)` được gọi; trả về `{ username: "cb010", message: "Tạo tài khoản thành công" }` | UT_01 |

Sáu ca trên đi đúng các đường của ca hộp trắng WB_UC1.5_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Mã nguồn **chưa có câu lệnh** kiểm tra định dạng Email (`X1`), trạng thái `"Đã thôi việc"` và trùng `username` theo `staffCode` (`X2`), nên phân tích mã không sinh ra ca cho các ràng buộc này; vì vậy bổ sung các ca **UT_UC1.5_07, UT_UC1.5_08, UT_UC1.5_09** thiết kế theo đặc tả.

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.5 (cột *Dữ liệu kiểm thử*, kèm "dữ liệu chuẩn": Email `long.dv@tlu.edu.vn`, Hồ sơ `CB010 - Đỗ Văn Long`, Vai trò `Cán bộ nhân sự`); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.5_01–06). Mỗi ca hộp đen được chuyển thành tham số `data` và giá trị stub tương ứng: hồ sơ → `employeeId` + giá trị `findEmployee` trả về; "Email đã có trong CSDL" → giá trị `findUserByEmail` trả về; vai trò "Cán bộ nhân sự" → `roleCode` = `EMPLOYEE`. Nhánh "mã vai trò không có trong hệ thống" (câu 9 Đúng) không xảy ra được từ giao diện (danh sách chỉ có 4 vai trò, vùng X3-N2 của hộp đen) nên không có ca hộp đen; dữ liệu của UT_UC1.5_05 **bổ sung từ hộp trắng**. Các ràng buộc mới/chi tiết của X1, X2 được phân loại như sau:

- **Định dạng Email – máy chủ phải kiểm tra lại.** API `POST /api/accounts` gọi được trực tiếp, bỏ qua biểu mẫu (giống nhánh vai trò không hợp lệ ở trên). Nếu hàm nhận Email sai định dạng (thiếu `@`, thiếu tên miền, có khoảng trắng ở giữa, hoặc có `..`) thì tài khoản được lưu với Email không dùng được. Vì vậy hàm `createAccount` thiếu kiểm tra này là một lỗi: ca UT_UC1.5_07 (dữ liệu TC_UC1.5_05) phát hiện **BUG_UC1.5_01**; các ca TC_UC1.5_06, 19, 20 thuộc cùng luật (R5) nên không viết thêm ca đơn vị.
- **Độ dài Email ≤ 255 – chỉ biểu mẫu kiểm tra** *(giả định)*. Giới hạn này trùng độ dài cột Email trong CSDL, nên khi bị vượt qua thì chính CSDL từ chối lưu, không có dữ liệu sai được ghi. Do đó không đòi hàm kiểm tra lại, và các ca biên TC_UC1.5_07, 14, 15 không có ca đơn vị.
- **Nhân sự đã thôi việc & trùng `username` theo `staffCode` (X2/RB4):** hàm `createAccount` chưa kiểm tra `employee.workStatus === "terminated"` (UT_UC1.5_08, dữ liệu TC_UC1.5_21 → **BUG_UC1.5_02**) và chưa đối chiếu `staffCode` viết thường với `username` tài khoản đã có (UT_UC1.5_09, dữ liệu TC_UC1.5_22 → **BUG_UC1.5_03**).

Các ca hộp đen về trường bắt buộc, Hủy và gửi email (TC_UC1.5_01–04, 12) không có ca đơn vị riêng vì các kiểm tra đó do biểu mẫu và dịch vụ gửi thư đảm nhận, không nằm trong hàm `createAccount`.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số `data`) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.5_01 | WB_UC1.5_01 (P1) | TC_UC1.5_13 | `email` = `long.dv@tlu.edu.vn`, `employeeId` = `e-cb010`, `roleCode` = `EMPLOYEE` | `findUserByEmail` → `undefined`; `findEmployee` → hồ sơ `CB010` (`userId: null`); `findRole` → `EMPLOYEE`; `insertUser` → `{ id: "u-new", username: "cb010" }` | Trả về `{ username: "cb010", message: "Tạo tài khoản thành công" }`; `linkEmployee(e-cb010, u-new)` được gọi | Đạt |
| UT_UC1.5_02 | WB_UC1.5_02 (P2) | TC_UC1.5_08 | `email` = `binh.tt@tlu.edu.vn`, `employeeId` = `e-cb010`, `roleCode` = `EMPLOYEE` | `findUserByEmail` → tài khoản `cb002` | Lỗi "Email đã tồn tại"; `insertUser` không được gọi | Đạt |
| UT_UC1.5_03 | WB_UC1.5_03 (P3, 6a Đ) | TC_UC1.5_10 | `email` = `long.dv@tlu.edu.vn`, `employeeId` = `e-cb998`, `roleCode` = `EMPLOYEE` | `findUserByEmail` → `undefined`; `findEmployee` → `undefined` | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"; `insertUser` không được gọi | Đạt |
| UT_UC1.5_04 | WB_UC1.5_04 (P3, 6b Đ) | TC_UC1.5_11 | `email` = `long.dv@tlu.edu.vn`, `employeeId` = `e-cb004`, `roleCode` = `EMPLOYEE` | `findUserByEmail` → `undefined`; `findEmployee` → hồ sơ `CB004` (`userId: "u-cb004"`) | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"; `insertUser` không được gọi | Đạt |
| UT_UC1.5_05 | WB_UC1.5_05 (P4) | – (bổ sung từ hộp trắng: vai trò ngoài danh sách không chọn được trên giao diện) | `email` = `long.dv@tlu.edu.vn`, `employeeId` = `e-cb010`, `roleCode` = `KHACH` | `findUserByEmail` → `undefined`; `findEmployee` → hồ sơ `CB010`; `findRole` → `undefined` | Lỗi "Vai trò không hợp lệ"; `insertUser` không được gọi | Đạt |
| UT_UC1.5_06 | WB_UC1.5_06 (P2, dữ liệu 2) | TC_UC1.5_09 | `email` = `Binh.TT@tlu.edu.vn`, `employeeId` = `e-cb010`, `roleCode` = `EMPLOYEE` | `findUserByEmail("binh.tt@tlu.edu.vn")` → tài khoản `cb002` | Lỗi "Email đã tồn tại"; `findUserByEmail` nhận `binh.tt@tlu.edu.vn`; `linkEmployee` không được gọi | Đạt |
| UT_UC1.5_07 | – (đặc tả X1: định dạng Email) | TC_UC1.5_05 | `email` = `long.dvtlu.edu.vn` (thiếu `@`), `employeeId` = `e-cb010`, `roleCode` = `EMPLOYEE` | Như UT_UC1.5_01 | Lỗi "Email không đúng định dạng" | **Không đạt** – `promise resolved "{ username: 'cb010', …(1) }" instead of rejecting` |
| UT_UC1.5_08 | – (đặc tả X2/RB4: đã thôi việc) | TC_UC1.5_21 | `email` = `long.dv@tlu.edu.vn`, `employeeId` = `e-cb108`, `roleCode` = `EMPLOYEE` | `findUserByEmail` → `undefined`; `findEmployee` → `HS_NGHI` (`workStatus: "terminated"`, `userId: null`) | Lỗi "Không thể tạo tài khoản cho nhân sự đã thôi việc" | **Không đạt** – `promise resolved "{ username: 'cb2025108', …(1) }" instead of rejecting` |
| UT_UC1.5_09 | – (đặc tả X2/RB4: trùng `username`) | TC_UC1.5_22 | `email` = `long.dv@tlu.edu.vn`, `employeeId` = `e-cb016`, `roleCode` = `EMPLOYEE` | `findUserByEmail` → `undefined`; `findEmployee` → `HS_CB016` (`staffCode: "CB016"`, `userId: null`); thiếu bước tra trùng `username = "cb016"` | Lỗi "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác" | **Không đạt** – `promise resolved "{ username: 'cb016', …(1) }" instead of rejecting` |

**d) Mã kiểm thử**

```ts
describe("createAccount – UC 1.5 Thêm mới tài khoản người dùng", () => {
  test("UT_UC1.5_01 Test_CreateAccount_DuLieuHopLe_TaoVaLienKetHoSo", async () => {
    // Dữ liệu: TC_UC1.5_13
    givenAccountData();

    const res = await createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" });

    expect(res).toEqual({ username: "cb010", message: "Tạo tài khoản thành công" });
    expect(db.linkEmployee).toHaveBeenCalledWith(HS_CB010.id, "u-new");
  });

  test("UT_UC1.5_02 Test_CreateAccount_EmailDaTonTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.5_08
    givenAccountData();

    await expect(createAccount({ email: "binh.tt@tlu.edu.vn", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" }))
      .rejects.toThrow("Email đã tồn tại");
    expect(db.insertUser).not.toHaveBeenCalled();
  });

  test("UT_UC1.5_03 Test_CreateAccount_HoSoKhongTonTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.5_10
    givenAccountData();

    await expect(createAccount({ email: "long.dv@tlu.edu.vn", employeeId: "e-cb998", roleCode: "EMPLOYEE" }))
      .rejects.toThrow("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác");
    expect(db.insertUser).not.toHaveBeenCalled();
  });

  test("UT_UC1.5_04 Test_CreateAccount_HoSoDaCoTaiKhoan_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.5_11
    givenAccountData();

    await expect(createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_CB004.id, roleCode: "EMPLOYEE" }))
      .rejects.toThrow("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác");
    expect(db.insertUser).not.toHaveBeenCalled();
  });

  test("UT_UC1.5_05 Test_CreateAccount_VaiTroKhongHopLe_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.5_05): giao diện chỉ cho chọn 4 vai trò có sẵn
    givenAccountData();

    await expect(createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_CB010.id, roleCode: "KHACH" }))
      .rejects.toThrow("Vai trò không hợp lệ");
    expect(db.insertUser).not.toHaveBeenCalled();
  });

  test("UT_UC1.5_06 Test_CreateAccount_EmailKhacHoaThuong_VanBaoTrung", async () => {
    // Dữ liệu: TC_UC1.5_09
    givenAccountData();

    await expect(createAccount({ email: "Binh.TT@tlu.edu.vn", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" }))
      .rejects.toThrow("Email đã tồn tại");
    expect(db.findUserByEmail, "email phải được chuẩn hóa về chữ thường").toHaveBeenCalledWith("binh.tt@tlu.edu.vn");
    expect(db.linkEmployee).not.toHaveBeenCalled();
  });

  // Các ca dưới thiết kế theo đặc tả UC 1.5 (không có trong bộ ca hộp trắng).
  test("UT_UC1.5_07 Test_CreateAccount_EmailSaiDinhDang_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.5_05
    givenAccountData();

    await expect(createAccount({ email: "long.dvtlu.edu.vn", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" }),
      "đặc tả X1: email phải có dạng tên@tên-miền").rejects.toThrow("Email không đúng định dạng");
  });

  test("UT_UC1.5_08 Test_CreateAccount_HoSoDaThoiViec_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.5_21
    givenAccountData();

    await expect(createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_NGHI.id, roleCode: "EMPLOYEE" }),
      "đặc tả X2/RB4: không cấp tài khoản cho nhân sự đã thôi việc")
      .rejects.toThrow("Không thể tạo tài khoản cho nhân sự đã thôi việc");
  });

  test("UT_UC1.5_09 Test_CreateAccount_TrungTenDangNhap_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.5_22
    givenAccountData();

    await expect(createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_CB016.id, roleCode: "EMPLOYEE" }),
      "đặc tả X2/RB4: tên đăng nhập (staffCode) không được trùng tài khoản khác")
      .rejects.toThrow("Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác");
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenAccountData()` cài cả 4 stub `findUserByEmail`, `findEmployee`, `findRole`, `insertUser` theo "CSDL giả" ở trên. Mọi test dùng chung lệnh này; giá trị mỗi stub trả về trong từng ca được quyết định bởi cột *Đầu vào* (email nào, hồ sơ nào, vai trò nào).
- **Act** (thực hiện) ← cột *Đầu vào* (lấy từ ca hộp đen ghi trong chú thích `// Dữ liệu: …`): gọi `createAccount({ email, employeeId, roleCode })` với đúng bộ giá trị của ca; hồ sơ được tham chiếu qua hằng `HS_CB010.id`, `HS_CB004.id`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: giá trị trả về kiểm tra bằng `expect(res).toEqual(...)`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc có / không ghi CSDL kiểm tra bằng `toHaveBeenCalledWith(...)` / `not.toHaveBeenCalled()` trên `insertUser`, `linkEmployee`; tham số câu 2 nhận được kiểm tra bằng `expect(db.findUserByEmail).toHaveBeenCalledWith("binh.tt@tlu.edu.vn")`.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.5_01 | Dữ liệu TC_UC1.5_13: `givenAccountData()`; email mới → câu 3 Sai; `HS_CB010` (`userId: null`) → câu 6 Sai; `EMPLOYEE` → câu 9 Sai | `createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" })` | `res` bằng `{ username: "cb010", message: "Tạo tài khoản thành công" }`; `linkEmployee` được gọi với `(HS_CB010.id, "u-new")` (câu 11, 12 đã chạy) |
| UT_UC1.5_02 | Dữ liệu TC_UC1.5_08: `binh.tt@tlu.edu.vn` đã có → câu 3 Đúng | `createAccount({ email: "binh.tt@tlu.edu.vn", … })` | `rejects.toThrow` đúng thông báo câu 4; `insertUser` không được gọi |
| UT_UC1.5_03 | Dữ liệu TC_UC1.5_10: `employeeId` = `"e-cb998"` → `findEmployee` trả `undefined` → 6a Đúng | `createAccount({ …, employeeId: "e-cb998", … })` | `rejects.toThrow` đúng thông báo câu 7; `insertUser` không được gọi |
| UT_UC1.5_04 | Dữ liệu TC_UC1.5_11: `HS_CB004` (`userId: "u-cb004"`) → 6a Sai, 6b Đúng | `createAccount({ …, employeeId: HS_CB004.id, … })` | Như UT_UC1.5_03 |
| UT_UC1.5_05 | Bổ sung từ hộp trắng: `roleCode` = `"KHACH"` → `findRole` trả `undefined` → câu 9 Đúng | `createAccount({ …, employeeId: HS_CB010.id, roleCode: "KHACH" })` | `rejects.toThrow` đúng thông báo câu 10; `insertUser` không được gọi |
| UT_UC1.5_06 | Dữ liệu TC_UC1.5_09: `"Binh.TT@tlu.edu.vn"` → sau câu 1 thành `binh.tt@tlu.edu.vn` → câu 3 Đúng | `createAccount({ email: "Binh.TT@tlu.edu.vn", employeeId: HS_CB010.id, … })` | `rejects.toThrow("Email đã tồn tại")`; `findUserByEmail` được gọi với `"binh.tt@tlu.edu.vn"`; `linkEmployee` không được gọi |
| UT_UC1.5_07 | Dữ liệu TC_UC1.5_05: Email `"long.dvtlu.edu.vn"` (hợp lệ theo mã, sai định dạng theo đặc tả X1) | `createAccount({ email: "long.dvtlu.edu.vn", … })` | `rejects.toThrow("Email không đúng định dạng")` |
| UT_UC1.5_08 | Dữ liệu TC_UC1.5_21: `HS_NGHI` (`workStatus: "terminated"`, `userId: null`) | `createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_NGHI.id, … })` | `rejects.toThrow("Không thể tạo tài khoản cho nhân sự đã thôi việc")` |
| UT_UC1.5_09 | Dữ liệu TC_UC1.5_22: `HS_CB016` (`staffCode: "CB016"`, `userId: null`) | `createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_CB016.id, … })` | `rejects.toThrow("Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác")` |

Các ca UT_UC1.5_07, UT_UC1.5_08, UT_UC1.5_09 được thiết kế theo đặc tả UC 1.5 (ràng buộc định dạng của X1 và trạng thái / tên đăng nhập của X2), không có trong bộ ca hộp trắng.

---

#### Kiểm thử tự động

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.5-them-tai-khoan.spec.ts`. Trong 22 ca hộp đen đã thiết kế: **12 đạt / 6 không đạt / 4 chưa có kết quả** trong báo cáo chạy (tỷ lệ đạt 54,5%).

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.5_01 | Nhấn "Hủy" trên biểu mẫu | Dữ liệu chuẩn | Quay lại danh sách tài khoản; không có tài khoản `cb010`. | `TC_UC1.5_01` (mục b) |
| TC_UC1.5_02 | Email để trống | Email: *(trống)* | Báo "Vui lòng nhập Email"; quay lại biểu mẫu, không tạo tài khoản. | `TC_UC1.5_02` (mục b) |
| TC_UC1.5_03 | Chưa chọn hồ sơ nhân sự | Hồ sơ: *(chưa chọn)* | Báo "Vui lòng chọn hồ sơ nhân sự"; không tạo tài khoản. | `TC_UC1.5_03` (mục b) |
| TC_UC1.5_04 | Chưa chọn vai trò | Vai trò: *(chưa chọn)* | Báo "Vui lòng chọn vai trò"; không tạo tài khoản. | `TC_UC1.5_04` (mục b) |
| TC_UC1.5_05 | Email thiếu ký tự `@` | Email: `long.dvtlu.edu.vn` | Báo "Email không đúng định dạng"; không tạo tài khoản. | `TC_UC1.5_05` (mục b) |
| TC_UC1.5_06 | Email thiếu tên miền sau `@` | Email: `long.dv@` | Báo "Email không đúng định dạng"; không tạo tài khoản. | `TC_UC1.5_06` (mục b) |
| TC_UC1.5_07 | Email dài 256 ký tự (max+) | Email: `E(60)` (256 ký tự) | Báo "Email không được vượt quá 255 ký tự"; không tạo tài khoản. | `TC_UC1.5_07` (mục b) |
| TC_UC1.5_08 | Email trùng email đã có | Email: `binh.tt@tlu.edu.vn` | Báo "Email đã tồn tại"; không tạo tài khoản, tài khoản `cb002` không đổi. | `TC_UC1.5_08` (mục b) |
| TC_UC1.5_09 | Email trùng nhưng khác chữ hoa / thường | Email: `Binh.TT@tlu.edu.vn` | Như TC_UC1.5_08. | `TC_UC1.5_09` (mục b) |
| TC_UC1.5_10 | Hồ sơ nhân sự không tồn tại | Hồ sơ: `CB998` | Báo "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"; không tạo tài khoản. | `TC_UC1.5_10` (mục b) |
| TC_UC1.5_11 | Hồ sơ đã có tài khoản | Hồ sơ: `CB004 - Phạm Thị Dung` | Như TC_UC1.5_10; hồ sơ `CB004` vẫn chỉ liên kết tài khoản `cb004`. | `TC_UC1.5_11` (mục b) |
| TC_UC1.5_12 | Gửi email mật khẩu tạm thời thất bại | Dữ liệu chuẩn | Báo "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau."; tài khoản `cb010` vẫn được lưu và liên kết hồ sơ `CB010`; không có email gửi đi. | `TC_UC1.5_12` (mục b) |
| TC_UC1.5_13 | Thêm thành công – giá trị danh nghĩa | Email: `long.dv@tlu.edu.vn` (18 ký tự), Hồ sơ `CB010`, Vai trò `Cán bộ nhân sự` | Báo "Tạo tài khoản thành công"; tài khoản `cb010` hiện trong danh sách, trạng thái khởi tạo "Đang hoạt động", vai trò Cán bộ nhân sự, liên kết hồ sơ `CB010`; ghi lịch sử; hộp thư nhận email chứa mật khẩu tạm thời. | `TC_UC1.5_13` (mục b) |
| TC_UC1.5_14 | Email dài 254 ký tự (max-) | Email: `E(58)` (254 ký tự), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu đủ 254 ký tự (không bị cắt). | `TC_UC1.5_14` (mục b) |
| TC_UC1.5_15 | Email dài 255 ký tự (max) | Email: `E(59)` (255 ký tự), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu đủ 255 ký tự (không bị cắt). | `TC_UC1.5_15` (mục b) |
| TC_UC1.5_16 | Email có khoảng trắng đầu/cuối và chữ hoa | Email: `"  Long.DV@TLU.edu.vn "` (2 khoảng trắng đầu, 1 khoảng trắng cuối), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu là `long.dv@tlu.edu.vn` (đã bỏ khoảng trắng, chữ thường); email mật khẩu gửi tới `long.dv@tlu.edu.vn`. | `TC_UC1.5_16` (mục b) |
| TC_UC1.5_17 | Email chỉ gồm khoảng trắng | Email: `"   "` (3 khoảng trắng) | Báo "Vui lòng nhập Email"; không tạo tài khoản. | `TC_UC1.5_17` (mục b) |
| TC_UC1.5_18 | Hai trường sai cùng lúc – chỉ báo lỗi đầu tiên | Email: *(trống)*, Hồ sơ: `CB010 - Đỗ Văn Long`, Vai trò: *(chưa chọn)* | Chỉ báo "Vui lòng nhập Email" (không báo "Vui lòng chọn vai trò"); biểu mẫu vẫn giữ Hồ sơ `CB010` đã chọn; không tạo tài khoản. | `TC_UC1.5_18` (mục b) |
| TC_UC1.5_19 | Email chứa khoảng trắng ở giữa | Email: `"long dv@tlu.edu.vn"` | Báo "Email không đúng định dạng"; không tạo tài khoản. | `tests/uc-1.5-them-tai-khoan.spec.ts:219` *(chưa chạy thực tế)* |
| TC_UC1.5_20 | Email chứa hai dấu chấm liên tiếp | Email: `"long..dv@tlu.edu.vn"` | Báo "Email không đúng định dạng"; không tạo tài khoản. | `tests/uc-1.5-them-tai-khoan.spec.ts:223` *(chưa chạy thực tế)* |
| TC_UC1.5_21 | Hồ sơ nhân sự đã thôi việc | Hồ sơ: `CB2025108 - Nguyễn Văn Nghỉ` (`Đã thôi việc`) | Báo "Không thể tạo tài khoản cho nhân sự đã thôi việc"; không tạo tài khoản. | `tests/uc-1.5-them-tai-khoan.spec.ts:227` *(chưa chạy thực tế)* |
| TC_UC1.5_22 | Mã cán bộ trùng tên đăng nhập đã có | Hồ sơ: `CB016 - Trần Minh Hải` (`userId` rỗng, đã có `username = "cb016"`) | Báo "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác"; không tạo tài khoản. | `tests/uc-1.5-them-tai-khoan.spec.ts:246` *(chưa chạy thực tế)* |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG (Nguyễn Hồng Phúc)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.5_01 … TC_UC1.5_22.
import type { Locator, Page } from "@playwright/test";
import { sql } from "./support/db";
import { expect, expectMessage, loginOk, test } from "./support/fixtures";
import { SmtpSink, decodeMail } from "./support/smtp-sink";
import { auditCount, ensureEmployee, resetAccountsOfCB010, userRow } from "./support/test-data";

/** Chuỗi Email biên E(m) của mục a: dài 196 + m ký tự, mọi nhãn tên miền ≤ 63 ký tự. */
const E = (m: number) =>
  `long.dv${"x".repeat(57)}@${"a".repeat(59)}.${"b".repeat(59)}.${"c".repeat(m)}.tlu.edu.vn`;

type Data = { email: string; employee: string | null; role: string | null };
// Dữ liệu chuẩn. Vai trò "Cán bộ nhân sự" của đặc tả là vai trò EMPLOYEE, nhãn trên giao diện: "Cán bộ".
const STD: Data = { email: "long.dv@tlu.edu.vn", employee: "CB010", role: "Cán bộ" };

const MSG = {
  emailEmpty: "Vui lòng nhập Email",
  employeeEmpty: "Vui lòng chọn hồ sơ nhân sự",
  roleEmpty: "Vui lòng chọn vai trò",
  emailFormat: "Email không đúng định dạng",
  emailLength: "Email không được vượt quá 255 ký tự",
  emailExists: "Email đã tồn tại",
  employeeInvalid: "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác",
  employeeTerminated: "Không thể tạo tài khoản cho nhân sự đã thôi việc",
  usernameTaken: "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác",
  mailFailed: "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau.",
  success: "Tạo tài khoản thành công",
};

const sink = new SmtpSink();

async function accountsCountOfEmployee(staffCode: string) {
  const [r] = await sql(
    `select count(*)::int n from auth_users u join employees e on e.id = u.employee_id where e.staff_code = $1`,
    [staffCode],
  );
  return r.n as number;
}

test.describe("UC 1.5 – Thêm mới tài khoản người dùng", () => {
  test.beforeAll(async () => {
    await sink.start(); // dịch vụ gửi thư hoạt động bình thường
  });
  test.afterAll(async () => {
    await sink.stop();
  });

  test.beforeEach(async ({ page }) => {
    await resetAccountsOfCB010(); // CSDL có sẵn được khôi phục trước mỗi ca
    await loginOk(page, "CB001"); // tài khoản Quản trị viên
    await page.goto("/accounts");
    await page.getByRole("button", { name: "Thêm tài khoản" }).click(); // "Thêm mới người dùng"
  });

  const dialog = (page: Page) => page.getByRole("dialog", { name: "Tạo tài khoản" });

  async function pickEmployee(page: Page, d: Locator, staffCode: string) {
    const input = d.getByPlaceholder("Chọn hồ sơ nhân sự");
    await input.click();
    await input.fill(staffCode); // gõ mã hồ sơ vào ô tìm kiếm
    const option = page.getByRole("option", { name: new RegExp(staffCode) });
    const empty = page.getByText("Không tìm thấy nhân sự.");
    await expect(option.or(empty).first()).toBeVisible();
    if (await option.count()) await option.first().click();
    else await d.getByRole("heading", { name: "Tạo tài khoản" }).click(); // không có gợi ý nào để chọn
  }

  /** Bước 2: nhập biểu mẫu theo dữ liệu kiểm thử. */
  async function fill(page: Page, data: Data) {
    const d = dialog(page);
    await d.locator('input[name="email"]').fill(data.email);
    if (data.employee) await pickEmployee(page, d, data.employee);
    if (data.role) {
      await d.locator('button[role="combobox"]').click();
      await page.getByRole("option", { name: data.role, exact: true }).click();
    }
  }

  /** Bước 3: nhấn "Lưu" (nút "Tạo tài khoản"). */
  const save = (page: Page) => dialog(page).getByRole("button", { name: "Tạo tài khoản" }).click();

  async function expectRejected(page: Page, data: Data, message: string) {
    await fill(page, data);
    await save(page);
    await expectMessage(page, message);
    await expect(dialog(page)).toBeVisible(); // quay lại biểu mẫu
    expect(await userRow("CB010"), "không tạo tài khoản").toBeNull();
    expect(await accountsCountOfEmployee("CB010")).toBe(0);
  }

  test("TC_UC1.5_01 – Nhấn \"Hủy\" trên biểu mẫu", async ({ page }) => {
    await fill(page, STD);
    await dialog(page).getByRole("button", { name: "Hủy" }).click();
    await expect(dialog(page)).toBeHidden();
    await expect(page).toHaveURL(/\/accounts/);
    expect(await userRow("CB010")).toBeNull();
  });

  test("TC_UC1.5_02 – Email để trống", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "" }, MSG.emailEmpty);
  });

  test("TC_UC1.5_03 – Chưa chọn hồ sơ nhân sự", async ({ page }) => {
    await expectRejected(page, { ...STD, employee: null }, MSG.employeeEmpty);
  });

  test("TC_UC1.5_04 – Chưa chọn vai trò", async ({ page }) => {
    await expectRejected(page, { ...STD, role: null }, MSG.roleEmpty);
  });

  test("TC_UC1.5_05 – Email thiếu ký tự @", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "long.dvtlu.edu.vn" }, MSG.emailFormat);
  });

  test("TC_UC1.5_06 – Email thiếu tên miền sau @", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "long.dv@" }, MSG.emailFormat);
  });

  test("TC_UC1.5_07 – Email dài 256 ký tự (max+)", async ({ page }) => {
    expect(E(60)).toHaveLength(256);
    await expectRejected(page, { ...STD, email: E(60) }, MSG.emailLength);
  });

  test("TC_UC1.5_08 – Email trùng email đã có", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "binh.tt@tlu.edu.vn" }, MSG.emailExists);
    expect((await userRow("CB002")).email, "tài khoản cb002 không đổi").toBe("binh.tt@tlu.edu.vn");
  });

  test("TC_UC1.5_09 – Email trùng nhưng khác chữ hoa / thường", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "Binh.TT@tlu.edu.vn" }, MSG.emailExists);
    expect((await userRow("CB002")).email).toBe("binh.tt@tlu.edu.vn");
  });

  test("TC_UC1.5_10 – Hồ sơ nhân sự không tồn tại", async ({ page }) => {
    await expectRejected(page, { ...STD, employee: "CB998" }, MSG.employeeInvalid);
  });

  test("TC_UC1.5_11 – Hồ sơ đã có tài khoản", async ({ page }) => {
    await fill(page, { ...STD, employee: "CB004" });
    await save(page);
    await expectMessage(page, MSG.employeeInvalid);
    await expect(dialog(page)).toBeVisible();
    expect(await accountsCountOfEmployee("CB004"), "CB004 vẫn chỉ liên kết cb004").toBe(1);
    expect((await userRow("CB004")).staff_code).toBe("CB004");
  });

  test("TC_UC1.5_12 – Gửi email mật khẩu tạm thời thất bại", async ({ page }) => {
    await sink.stop(); // tiền đề: tắt dịch vụ gửi thư
    try {
      const mailsBefore = sink.mails.length;
      await fill(page, STD);
      await save(page);
      await expectMessage(page, MSG.mailFailed);
      const row = await userRow("CB010");
      expect(row, "tài khoản cb010 vẫn được lưu").not.toBeNull();
      expect(row.staff_code, "liên kết hồ sơ CB010").toBe("CB010");
      expect(sink.mails.length, "không có email gửi đi").toBe(mailsBefore);
    } finally {
      await sink.start();
    }
  });

  const success: Array<[string, string, string]> = [
    ["TC_UC1.5_13", "Thêm thành công – giá trị danh nghĩa", STD.email],
    ["TC_UC1.5_14", "Email dài 254 ký tự (max-)", E(58)],
    ["TC_UC1.5_15", "Email dài 255 ký tự (max)", E(59)],
  ];
  for (const [id, title, email] of success) {
    test(`${id} – ${title}`, async ({ page }) => {
      await fill(page, { ...STD, email });
      await save(page);
      await expectMessage(page, MSG.success);
      // Hệ thống hiện mật khẩu tạm thời một lần trong hộp "Thông tin đăng nhập"
      const info = page.getByRole("dialog", { name: "Thông tin đăng nhập" });
      await expect(info).toBeVisible();
      const password = (await info.locator("dd").nth(1).innerText()).trim();
      await info.getByRole("button", { name: "Đã lưu" }).click();

      // Tài khoản cb010 hiện trong danh sách, vai trò Cán bộ nhân sự
      const listRow = page.getByRole("row").filter({ hasText: "CB010" });
      await expect(listRow).toBeVisible();
      await expect(listRow).toContainText("Cán bộ");

      const row = await userRow("CB010");
      expect(row.staff_code, "liên kết hồ sơ CB010").toBe("CB010");
      expect(row.role_code).toBe("EMPLOYEE");
      expect(row.email, "Email được lưu đủ, không bị cắt").toBe(email.toLowerCase());
      expect(row.email).toHaveLength(email.length);
      expect(await auditCount(row.id, "CREATE"), "ghi lịch sử").toBe(1);

      // Hộp thư nhận email chứa mật khẩu tạm thời
      await expect.poll(() => sink.mailsTo(email).length).toBe(1);
      expect(decodeMail(sink.mailsTo(email)[0]!.data)).toContain(password);
    });
  }

  test("TC_UC1.5_16 – Email có khoảng trắng đầu/cuối và chữ hoa", async ({ page }) => {
    const mailsBefore = sink.mailsTo(STD.email).length;
    await fill(page, { ...STD, email: "  Long.DV@TLU.edu.vn " });
    await save(page);
    await expectMessage(page, MSG.success);
    const row = await userRow("CB010");
    expect(row, "tạo tài khoản cb010").not.toBeNull();
    expect(row.email, "Email đã bỏ khoảng trắng, chữ thường").toBe(STD.email);
    await expect.poll(() => sink.mailsTo(STD.email).length, "email mật khẩu gửi tới long.dv@tlu.edu.vn").toBe(mailsBefore + 1);
  });

  test("TC_UC1.5_17 – Email chỉ gồm khoảng trắng", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "   " }, MSG.emailEmpty);
  });

  test("TC_UC1.5_18 – Hai trường sai cùng lúc – chỉ báo lỗi đầu tiên", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "", role: null }, MSG.emailEmpty);
    await expect(page.getByText(MSG.roleEmpty), "không báo lỗi Vai trò").toHaveCount(0);
    await expect(dialog(page).getByText(/CB010/).first(), "vẫn giữ Hồ sơ CB010").toBeVisible();
  });

  test("TC_UC1.5_19 – Email chứa khoảng trắng ở giữa", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "long dv@tlu.edu.vn" }, MSG.emailFormat);
  });

  test("TC_UC1.5_20 – Email chứa hai dấu chấm liên tiếp", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "long..dv@tlu.edu.vn" }, MSG.emailFormat);
  });

  test("TC_UC1.5_21 – Hồ sơ nhân sự đã thôi việc", async ({ page }) => {
    const empId = await ensureEmployee({
      code: "CB2025108",
      name: "Nguyễn Văn Nghỉ",
      workStatus: "terminated",
      contractStatus: "expired",
      terminatedOn: "2025-12-31",
    });
    await sql(`delete from auth_users where employee_id = $1 or username = 'cb2025108'`, [empId]);
    try {
      await fill(page, { ...STD, employee: "CB2025108" });
      await save(page);
      await expectMessage(page, MSG.employeeTerminated);
      expect(await userRow("CB2025108"), "không tạo tài khoản cho nhân sự đã thôi việc").toBeNull();
    } finally {
      await sql(`delete from auth_users where employee_id = $1 or username = 'cb2025108'`, [empId]);
    }
  });

  test("TC_UC1.5_22 – Mã cán bộ trùng tên đăng nhập đã có", async ({ page }) => {
    const empId = await ensureEmployee({
      code: "CB016",
      name: "Trần Minh Hải",
      workStatus: "working",
      contractStatus: "valid",
    });
    await sql(`delete from auth_users where employee_id = $1 or username = 'cb016'`, [empId]);
    await sql(
      `insert into auth_users (username, "displayUsername", full_name, email, employee_id, role_id, status)
       values ('cb016', 'CB016', 'Tài khoản CB016 cũ', 'cb016.cu@tlu.edu.vn', null,
               (select id from auth_roles where role_code = 'EMPLOYEE' limit 1), 'active')`,
    );
    try {
      await fill(page, { ...STD, employee: "CB016" });
      await save(page);
      await expectMessage(page, MSG.usernameTaken);
      expect(await accountsCountOfEmployee("CB016"), "không liên kết hồ sơ CB016").toBe(0);
    } finally {
      await sql(`delete from auth_users where employee_id = $1 or username = 'cb016'`, [empId]);
    }
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.5_01 | Đạt | 4.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.5_02 | Đạt | 4.1 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.5_03 | Đạt | 3.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.5_04 | Đạt | 3.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.5_05 | Không đạt | 11.8 | Không thấy thông báo "Email không đúng định dạng". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please include an '@' in the email address. 'long.dvtlu.edu.vn' is missing an '@'." |
| TC_UC1.5_06 | Không đạt | 13.7 | Không thấy thông báo "Email không đúng định dạng". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a part following '@'. 'long.dv@' is incomplete." |
| TC_UC1.5_07 | Không đạt | 13.3 | Không thấy thông báo "Email không được vượt quá 255 ký tự". Hệ thống hiển thị: "Không thể tạo tài khoản" |
| TC_UC1.5_08 | Đạt | 5.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.5_09 | Đạt | 5.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.5_10 | Không đạt | 14.4 | Không thấy thông báo "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác". Hệ thống hiển thị: "Vui lòng chọn hồ sơ nhân sự" |
| TC_UC1.5_11 | Không đạt | 12.4 | Không thấy thông báo "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác". Hệ thống hiển thị: "Hồ sơ nhân sự đã được liên kết với tài khoản khác" |
| TC_UC1.5_12 | Đạt | 6.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.5_13 | Đạt | 7.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.5_14 | Đạt | 6.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.5_15 | Đạt | 5.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.5_16 | Đạt | 4.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.5_17 | Đạt | 4.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.5_18 | Không đạt | 11.3 | không báo lỗi Vai trò (Expected: 0; Received: 1) |
| TC_UC1.5_19 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy (ca mới bổ sung từ đặc tả X1). |
| TC_UC1.5_20 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy (ca mới bổ sung từ đặc tả X1). |
| TC_UC1.5_21 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy (ca mới bổ sung từ đặc tả X2/RB4). |
| TC_UC1.5_22 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy (ca mới bổ sung từ đặc tả X2/RB4). |

**d) Các ca không đạt – đối chiếu mong đợi và thực tế** (6 ca)

| Mã ca | Kết quả mong đợi (bảng hộp đen) | Kết quả thực tế (hệ thống) |
| :--- | :--- | :--- |
| TC_UC1.5_05 | Báo "Email không đúng định dạng"; không tạo tài khoản. | Không thấy thông báo "Email không đúng định dạng". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please include an '@' in the email address. 'long.dvtlu.edu.vn' is missing an '@'." |
| TC_UC1.5_06 | Báo "Email không đúng định dạng"; không tạo tài khoản. | Không thấy thông báo "Email không đúng định dạng". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a part following '@'. 'long.dv@' is incomplete." |
| TC_UC1.5_07 | Báo "Email không được vượt quá 255 ký tự"; không tạo tài khoản. | Không thấy thông báo "Email không được vượt quá 255 ký tự". Hệ thống hiển thị: "Không thể tạo tài khoản" |
| TC_UC1.5_10 | Báo "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"; không tạo tài khoản. | Không thấy thông báo "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác". Hệ thống hiển thị: "Vui lòng chọn hồ sơ nhân sự" |
| TC_UC1.5_11 | Như TC_UC1.5_10; hồ sơ `CB004` vẫn chỉ liên kết tài khoản `cb004`. | Không thấy thông báo "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác". Hệ thống hiển thị: "Hồ sơ nhân sự đã được liên kết với tài khoản khác" |
| TC_UC1.5_18 | Chỉ báo "Vui lòng nhập Email" (không báo "Vui lòng chọn vai trò"); biểu mẫu vẫn giữ Hồ sơ `CB010` đã chọn; không tạo tài khoản. | không báo lỗi Vai trò (Expected: 0; Received: 1) |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✓  306 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_01 – Nhấn "Hủy" trên biểu mẫu (4.0s)
  ✓  307 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_02 – Email để trống (4.1s)
  ✓  308 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_03 – Chưa chọn hồ sơ nhân sự (3.5s)
  ✓  309 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_04 – Chưa chọn vai trò (3.8s)
  ✘  310 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_05 – Email thiếu ký tự @ (11.8s)
  ✘  311 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_06 – Email thiếu tên miền sau @ (13.7s)
  ✘  312 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_07 – Email dài 256 ký tự (max+) (13.3s)
  ✓  313 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_08 – Email trùng email đã có (5.6s)
  ✓  314 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_09 – Email trùng nhưng khác chữ hoa / thường (5.7s)
  ✘  315 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_10 – Hồ sơ nhân sự không tồn tại (14.4s)
  ✘  316 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_11 – Hồ sơ đã có tài khoản (12.4s)
  ✓  317 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_12 – Gửi email mật khẩu tạm thời thất bại (6.3s)
  ✓  318 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_13 – Thêm thành công – giá trị danh nghĩa (7.4s)
  ✓  319 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_14 – Email dài 254 ký tự (max-) (6.8s)
  ✓  320 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_15 – Email dài 255 ký tự (max) (5.9s)
  ✓  321 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_16 – Email có khoảng trắng đầu/cuối và chữ hoa (4.9s)
  ✓  322 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_17 – Email chỉ gồm khoảng trắng (4.2s)
  ✘  323 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_18 – Hai trường sai cùng lúc – chỉ báo lỗi đầu tiên (11.3s)
```

**Nhận xét – lỗi phát hiện**

- **TC_UC1.5_05, 06:** ô Email là `<input type="email">`, trình duyệt tự chặn gửi biểu mẫu và hiện bong bóng tiếng Anh ("Please include an '@'…"), câu "Email không đúng định dạng" của hệ thống không bao giờ hiện ra.
- **TC_UC1.5_07:** Email 256 ký tự lọt qua kiểm tra phía máy khách, máy chủ báo chung "Không thể tạo tài khoản" (lỗi do cột Email chỉ có 255 ký tự) thay vì "Email không được vượt quá 255 ký tự".
- **TC_UC1.5_10:** ô chọn hồ sơ chỉ gợi ý hồ sơ có thật; gõ `CB998` không có gì để chọn nên hệ thống báo "Vui lòng chọn hồ sơ nhân sự" thay cho thông báo của đặc tả.
- **TC_UC1.5_11:** danh sách gợi ý vẫn có hồ sơ đã liên kết tài khoản; máy chủ báo "Hồ sơ nhân sự đã được liên kết với tài khoản khác" – khác câu chung của đặc tả.
- **Điều kiện môi trường của TC_UC1.5_12–15:** cấu hình mẫu ghi `SMTP_SECURE=false`, nhưng ứng dụng hiểu chuỗi `"false"` là `true` và bật TLS, không kết nối được tới máy chủ thư kiểm thử. Nhóm để trống biến này để tắt TLS, rồi kiểm thử cả hai trường hợp gửi thư thành công và thất bại.
- **Ca bổ sung (TC_UC1.5_16–18):** Email có khoảng trắng hai đầu và chữ hoa được chuẩn hóa về `long.dv@tlu.edu.vn` (đạt); Email chỉ gồm khoảng trắng bị chặn đúng (đạt). TC_18 không đạt: Email trống và chưa chọn Vai trò thì hệ thống báo **cả hai** lỗi cùng lúc, không theo RB2 "chỉ báo lỗi đầu tiên".
- **Ca mới mở rộng đặc tả (TC_UC1.5_19–22):** Đã viết kịch bản Playwright cho email có khoảng trắng ở giữa / `..`, hồ sơ `"Đã thôi việc"` (`CB2025108`) và trùng `username` theo `staffCode` (`CB016`); các ca này đang ở trạng thái *Chưa có kết quả* (chờ chạy bổ sung trên môi trường `ptdapm` + PostgreSQL).

### Ghi nhận đánh giá cho nhân sự (UC 1.6)

#### Đặc tả chức năng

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
| RB3 | X2 → X3, X5, X6, X7 | Khi nhấn "Lưu", nếu `X2 = "Kỷ luật"` thì hệ thống chỉ kiểm tra theo thứ tự `X3 → X4 → nhóm X7` (Loại, Lý do, Hình thức xử lý); nếu `X2 = "Khen thưởng"` thì kiểm tra theo thứ tự `X7 (Loại khen thưởng, Nội dung) → X3 → X4 → X5 (độ dài) → X6`; báo lỗi ở **trường sai đầu tiên** *(giả định)*, giữ nguyên biểu mẫu và dữ liệu đã nhập. |
| RB4 | X4 ↔ X1 (nghiệp vụ) | Ngày quyết định phải nằm trong `[Ngày tuyển dụng của nhân sự X1 .. hôm nay]` *(giả định)*; kiểm tra ngay ở bước xác thực biểu mẫu. |
| RB5 | X6 ↔ X7 (nghiệp vụ) | Nếu `Loại khen thưởng = "Khen thưởng tinh thần"` thì `X6` không được lớn hơn 0 *(giả định)*. |
| RB6 | X1, X4, X5 ↔ CSDL | Chỉ khi biểu mẫu Khen thưởng hợp lệ hết, hệ thống mới tra CSDL xem `X5` đã tồn tại cho nhân sự `X1` trong cùng năm của `X4` chưa (khen thưởng tập thể cho nhân sự khác hoặc quyết định ở năm khác vẫn hợp lệ). |
| RB7 | Lưu ↔ X8 & lịch sử | Lưu thành công áp dụng cài đặt hiển thị `X8` cho cả hai loại đánh giá, đồng thời ghi 1 dòng `CREATE` vào bảng lịch sử thay đổi. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| X1 hợp lệ, `X2 = Khen thưởng`, mọi trường hợp lệ, chưa trùng QĐ cùng năm | "Ghi nhận khen thưởng thành công"; bản đánh giá hiện trên hồ sơ | Thêm 1 bản ghi khen thưởng (đủ tên, số QĐ, ngày QĐ, tiền thưởng, cài đặt hiển thị X8) và 1 dòng lịch sử |
| X1 hợp lệ, `X2 = Kỷ luật`, mọi trường hợp lệ | "Ghi nhận kỷ luật thành công"; bản đánh giá hiện trên hồ sơ | Thêm 1 bản ghi kỷ luật (chỉ lưu các trường kỷ luật và cài đặt hiển thị X8, các cột khen thưởng để trống) và 1 dòng lịch sử |
| X1 trống / không tồn tại / đã thôi việc | "Vui lòng nhập mã nhân sự" / "Không tìm thấy nhân sự" / "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc."; không mở biểu mẫu chi tiết | Không thay đổi |
| Nhấn "Hủy" | Đóng hộp thoại | Không thay đổi |
| Thiếu / sai định dạng / quá độ dài trường ở X3, X4, X5, X6, X7 | Thông báo của trường sai đầu tiên theo thứ tự RB3 (bảng b); giữ nguyên biểu mẫu và dữ liệu đã nhập | Không thay đổi |
| X4 trước ngày tuyển dụng nhân sự X1 hoặc sau hôm nay | "Ngày quyết định không được trước ngày tuyển dụng của nhân sự" / "Ngày quyết định không được sau ngày hiện tại"; giữ biểu mẫu | Không thay đổi |
| `Loại khen thưởng = "Khen thưởng tinh thần"` nhưng `X6 > 0` | "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; giữ biểu mẫu | Không thay đổi |
| Trùng Số QĐ cùng nhân sự cùng năm | `Số quyết định "<X5>" đã tồn tại trong năm <năm>. Vui lòng sử dụng số quyết định khác.` | Không thay đổi |

#### Kiểm thử hộp đen

*Quy ước ngày:* ngày chạy mẫu là `09/10/2026`. Các mốc gắn với "hôm nay" (`08/10`, `09/10`, `10/10/2026`) dịch theo ngày chạy thực tế; các mốc cố định (ngày tuyển dụng `01/09/2020`, `29/02/2024`, `29/02/2026`) giữ nguyên.

**a) Xét biến X1 – Mã nhân sự**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1)–(2) tồn tại trong CSDL, khác `"Đã thôi việc"` | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Mã nhân sự và trạng thái làm việc là tập rời rạc, không có thứ tự để lấy biên; tách thành 1 vùng hợp lệ (`X1-V1`) và 3 vùng lỗi (`X1-N1..N3`). |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và 2 ràng buộc **(1) Tồn tại trong CSDL**, **(2) Khác `"Đã thôi việc"`** (tập rời rạc, không có giá trị biên):
- Tách 3 vùng lỗi tương ứng từng ràng buộc: trống/khoảng trắng `X1-N1`, không tồn tại CSDL `X1-N2`, và `"Đã thôi việc"` `X1-N3`.
- Phần thỏa **đồng thời cả 3 điều kiện** gộp thành **1 vùng hợp lệ `X1-V1`**. Tổng cộng có **4 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1), (2) | X1-V1 | Tồn tại trong CSDL, chưa thôi việc | Có | `CB2026001` (tuyển dụng `01/09/2020`) | Mở biểu mẫu chi tiết |
| Bắt buộc (`Có`) | X1-N1 | Để trống hoặc chỉ khoảng trắng | Không | *(trống)* | "Vui lòng nhập mã nhân sự" |
| (1) Tồn tại CSDL | X1-N2 | Có dữ liệu nhưng không có trong CSDL | Không | `CB999999` | "Không tìm thấy nhân sự" |
| (2) Khác `"Đã thôi việc"` | X1-N3 | Có trong CSDL nhưng `"Đã thôi việc"` | Không | `CB2025108` | "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." |

*Giá trị biên:* không áp dụng (mã định danh, không có thứ tự).

*Bảng quyết định của biến X1:* Từ **4 vùng tương đương** (`X1-V1`, `X1-N1..N3`) ứng với 3 ràng buộc và 4 đầu ra khác nhau (theo thứ tự kiểm tra `RB1`), rút ra **3 điều kiện**:
- **C1 (Có dữ liệu):** từ ràng buộc *Bắt buộc* và vùng `X1-N1` → `A1`.
- **C2 (Tồn tại trong CSDL):** từ ràng buộc *(1)* và vùng `X1-N2` → `A2`.
- **C3 (Khác `"Đã thôi việc"`):** từ ràng buộc *(2)* và vùng `X1-N3` → `A3` (thỏa cả ba là `X1-V1` → `A4`).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| **C1:** Có dữ liệu | F | T | T | T |
| **C2:** Tồn tại trong CSDL | – | F | T | T |
| **C3:** Khác `"Đã thôi việc"` | – | – | F | T |
| **A1:** "Vui lòng nhập mã nhân sự" | X | | | |
| **A2:** "Không tìm thấy nhân sự" | | X | | |
| **A3:** "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." | | | X | |
| **A4:** Nhân sự hợp lệ, mở biểu mẫu | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 4 + 2 + 1 + 1 = 8 = 2³ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X1:* từ 4 vùng và 4 luật → **4 giá trị kiểm thử** (1 hợp lệ ở R4, 3 không hợp lệ ở R1–R3).

**b) Xét biến X2 – Loại đánh giá**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1)–(2) chọn `Khen thưởng` / `Kỷ luật`, quyết định nhóm trường | **Phân vùng tương đương** + **Bảng quyết định** | Chỉ có 2 giá trị rời rạc (`X2-V1`, `X2-V2`), đồng thời là điều kiện rẽ nhánh `C3` trong bảng quyết định toàn chức năng. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và **(1)–(2) Chọn `Khen thưởng` / `Kỷ luật`, quyết định nhóm trường** (nút chọn có giá trị mặc định nên không có trường hợp bỏ trống):
- Vì 2 lựa chọn dẫn tới 2 nhánh biểu mẫu và thứ tự kiểm tra khác nhau (`RB3`), tách phần hợp lệ thành **2 vùng hợp lệ** `X2-V1` (`Khen thưởng`) và `X2-V2` (`Kỷ luật`). Tổng cộng có **2 vùng**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1), (2) | X2-V1 | Loại `Khen thưởng` | Có | `Khen thưởng` | Mở nhánh biểu mẫu Khen thưởng (RB3) |
| Bắt buộc, (1), (2) | X2-V2 | Loại `Kỷ luật` | Có | `Kỷ luật` | Mở nhánh biểu mẫu Kỷ luật (RB3) |

*Giá trị biên:* không áp dụng (tập 2 giá trị rời rạc).

*Bảng quyết định của biến X2:* Từ **2 vùng hợp lệ** (`X2-V1`, `X2-V2`) ứng với quy tắc rẽ nhánh biểu mẫu `RB3`, rút ra **1 điều kiện** nhị phân **C1:** `X2 = "Khen thưởng"` (`T` → nhánh Khen thưởng `A1`; `F` → nhánh Kỷ luật `A2`).

| Điều kiện / Hành động | R1 | R2 |
| :--- | :---: | :---: |
| **C1:** `X2 = "Khen thưởng"` | T | F |
| **A1:** Mở nhánh Khen thưởng | X | |
| **A2:** Mở nhánh Kỷ luật | | X |

*Kiểm tra đầy đủ bảng quyết định:* 1 + 1 = 2 = 2¹ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X2:* từ 2 vùng và 2 luật → **2 giá trị hợp lệ**.

**c) Xét biến X3 – Tên đánh giá**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) có ký tự khác khoảng trắng | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Chia vùng hợp lệ/trống (`X3-V1`, `X3-N1`), bổ sung chuỗi chỉ khoảng trắng (`X3-N2`) vì dễ sót sau khi bỏ khoảng trắng đầu/cuối. |
| (2) Độ dài `1..255` ký tự | **Phân tích giá trị biên** | Khoảng đóng có thứ tự, dễ nhầm `≤`/`<` hoặc cắt chuỗi (`min, min+, nom, max-, max, max+`; `min- = 0` trùng `X3-N1`). |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và **(1) Có ký tự khác khoảng trắng** (bỏ qua độ dài `(2)` để xét ở *Giá trị biên*):
- Từ *Bắt buộc* → vùng để trống `X3-N1`; từ *(1)* kết hợp đoán lỗi sau khi bỏ khoảng trắng đầu/cuối → vùng chỉ gồm khoảng trắng `X3-N2`.
- Phần thỏa **đồng thời cả hai** gộp thành **1 vùng hợp lệ `X3-V1`**. Tổng cộng có **3 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X3-V1 | Có ít nhất một ký tự khác khoảng trắng | Có | `T×128` (128 ký tự) | Hợp lệ |
| Bắt buộc (`Có`) | X3-N1 | Để trống | Không | *(trống)* | "Tên khen thưởng không được để trống" / "Tên kỷ luật không được để trống" |
| (1) Khác khoảng trắng | X3-N2 | Chỉ gồm khoảng trắng | Không | `"   "` | "Tên khen thưởng không được để trống" |

*Giá trị biên – Ràng buộc (2) Độ dài `1..255` ký tự* (áp dụng cho X3-V1; `min- = 0` trùng X3-N1):

| min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 1 (`"A"`) | 2 (`"AB"`) | 128 (`T×128`) | 254 (`T×254`) | 255 (`T×255`) | 256 (`T×256`) |

*Bảng quyết định của biến X3 (kết hợp vùng và biên):* Từ **3 vùng tương đương** (`X3-V1`, `X3-N1`, `X3-N2`) và **6 giá trị biên** độ dài ở trên, nhóm theo 3 đầu ra khác nhau để lập **2 điều kiện**:
- **C1 (Có ký tự khác khoảng trắng):** gộp *Bắt buộc* (`X3-N1` trống) và ràng buộc *(1)* (`X3-N2` chỉ khoảng trắng) vì cùng kiểm tra rỗng sau chuẩn hóa và chung thông báo `A1`.
- **C2 (`độ dài ≤ 255`):** từ miền giá trị biên của ràng buộc *(2)* (`max+ = 256` vi phạm → `A2`; `min..max` thỏa → `A3`).

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Có ký tự khác khoảng trắng | F | T | T |
| **C2:** `độ dài ≤ 255` | – | F | T |
| **A1:** Báo lỗi để trống Tên đánh giá | X | | |
| **A2:** Báo lỗi vượt quá 255 ký tự | | X | |
| **A3:** Tên đánh giá hợp lệ | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 2 + 1 + 1 = 4 = 2² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X3:* từ 3 vùng, 6 giá trị biên (`min-` trùng X3-N1) và 3 luật → **8 giá trị kiểm thử** (R1: 2 là X3-N1, N2; R2: 1 là `max+ = 256`; R3: 5 là `min, min+, nom, max-, max`; ngoài ra X3-N1 được thử thêm ở nhánh Kỷ luật để kiểm tra thông báo riêng).

**d) Xét biến X4 – Ngày quyết định**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) định dạng `dd/mm/yyyy`, ngày có thật (gồm năm nhuận) | **Phân vùng tương đương** + **Giá trị đặc biệt** | Tách trống (`X4-N1`), sai/không có thật (`X4-N2`); chọn cặp `29/02/2024` và `29/02/2026` để kiểm tra logic năm nhuận. |
| (2) Khoảng `[Ngày tuyển dụng X1 .. hôm nay]` (RB4) | **Phân tích giá trị biên** | Miền ngày liên tục, dễ lệch `±1` ngày tại hai đầu (`min-` trước tuyển dụng, `min..max`, `max+` sau hôm nay). |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và **(1) Đúng định dạng `dd/mm/yyyy`, ngày có thật** (bỏ qua khoảng ngày `(2)` để xét ở *Giá trị biên*):
- Từ *Bắt buộc* → vùng để trống `X4-N1`; từ *(1)* → vùng sai định dạng / ngày không có thật `X4-N2` (gồm cả `29/02` năm không nhuận).
- Phần thỏa **đồng thời cả hai** gộp thành **1 vùng hợp lệ `X4-V1`** (kèm giá trị đặc biệt năm nhuận `29/02/2024`). Tổng cộng có **3 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X4-V1 | Đúng định dạng `dd/mm/yyyy`, ngày có thật | Có | `15/05/2026`; `29/02/2024` *(giá trị đặc biệt năm nhuận)* | Hợp lệ (nếu trong khoảng ngày) |
| Bắt buộc (`Có`) | X4-N1 | Để trống | Không | *(trống)* | "Ngày quyết định không được để trống" |
| (1) Định dạng & ngày có thật | X4-N2 | Sai định dạng hoặc ngày không có thật | Không | `31/02/2026`; `29/02/2026` *(năm không nhuận)* | "Ngày quyết định không hợp lệ" |

*Giá trị biên – Ràng buộc (2) Khoảng `[Ngày tuyển dụng X1 .. hôm nay]`* (`[01/09/2020 .. 09/10/2026]`, bước 1 ngày; chọn `nom = 15/05/2026` thay cho điểm giữa `20/09/2023` để khớp năm `2026` của bộ chuẩn Số QĐ):

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `31/08/2020` | `01/09/2020` | `02/09/2020` | `15/05/2026` | `08/10/2026` | `09/10/2026` | `10/10/2026` |

*Bảng quyết định của biến X4 (kết hợp vùng, đặc biệt và biên):* Từ **3 vùng tương đương** (`X4-V1`, `X4-N1`, `X4-N2`), cặp năm nhuận `29/02` và **7 giá trị biên** của khoảng ngày ở trên, tách theo 5 đầu ra khác nhau để lập **4 điều kiện** (ràng buộc *(2)* tách làm 2 điều kiện vì hai đầu khoảng cho 2 thông báo lỗi riêng):
- **C1 (Có nhập):** từ *Bắt buộc* và vùng `X4-N1` → `A1`.
- **C2 (Đúng định dạng & ngày có thật):** từ ràng buộc *(1)* và vùng `X4-N2` (gồm `31/02/2026`, `29/02/2026`) → `A2`.
- **C3 (`≥ Ngày tuyển dụng X1`):** từ đầu cận dưới biên của ràng buộc *(2)* (`min- = 31/08/2020` vi phạm → `A3`).
- **C4 (`≤ hôm nay`):** từ đầu cận trên biên của ràng buộc *(2)* (`max+ = 10/10/2026` vi phạm → `A4`; thỏa cả 4 là `min..max` và `29/02/2024` → `A5`).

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

*Kiểm tra đầy đủ bảng quyết định:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X4:* từ 3 vùng, 7 giá trị biên + cặp đặc biệt `29/02` và 5 luật → **11 giá trị kiểm thử** (R1: 1 là X4-N1; R2: 2 là `31/02/2026`, `29/02/2026`; R3: 1 là `min-`; R4: 1 là `max+`; R5: 6 là `min, min+, nom, max-, max, 29/02/2024`).

**e) Xét biến X5 – Số quyết định (khi X2 = Khen thưởng)**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (khi Khen thưởng), (1) không rỗng, (2) duy nhất theo `(X1, năm(X4))` (RB6) | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Chia riêng 2 chiều của điều kiện duy nhất: cùng người khác năm (`X5-V2`), khác người cùng năm (`X5-V3`), trùng cả hai (`X5-N2`), cùng trống / `"   "` (`X5-N1`). |
| (3) Độ dài `1..50` ký tự | **Phân tích giá trị biên** | Kiểm tra hai đầu khoảng độ dài (`min..max`, `max+`; `min- = 0` trùng `X5-N1`). |

*Phân vùng tương đương:* Nhặt **Bắt buộc (khi Khen thưởng)**, **(1) Không rỗng** và **(2) Duy nhất theo `(X1, năm(X4))`** (bỏ qua độ dài `(3)` để xét ở *Giá trị biên*):
- Gộp *Bắt buộc* và *(1)* (cùng thông báo lỗi khi thiếu/chỉ khoảng trắng) → tách vùng lỗi `X5-N1`.
- Từ điều kiện hai chiều *(2) Duy nhất theo `(X1, năm)`*, tách 1 vùng lỗi trùng đồng thời cả người và năm `X5-N2`, đồng thời tách riêng phần hợp lệ thành **3 vùng** để kiểm tra đủ truy vấn 2 khóa: số QĐ mới hoàn toàn `X5-V1`, trùng số QĐ nhưng *khác năm* `X5-V2`, và trùng số QĐ cùng năm nhưng *khác nhân sự* `X5-V3`. Tổng cộng có **5 vùng không chồng chéo**:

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

*Bảng quyết định của biến X5 (kết hợp vùng và biên):* Từ **5 vùng tương đương** (`X5-V1..V3`, `X5-N1`, `X5-N2`) và **6 giá trị biên** độ dài ở trên, nhóm theo 4 đầu ra khác nhau để lập **3 điều kiện** (3 vùng hợp lệ `X5-V1..V3` cùng thỏa `C1..C3` → `A4`):
- **C1 (Có dữ liệu khác khoảng trắng):** gộp *Bắt buộc* và ràng buộc *(1)* từ vùng `X5-N1` (trống, `"   "`) → `A1`.
- **C2 (`độ dài ≤ 50`):** từ miền giá trị biên của ràng buộc *(3)* (`max+ = 51` vi phạm → `A2`; `min..max` thỏa).
- **C3 (Chưa trùng CSDL theo `(X1, năm)`):** từ ràng buộc *(2)* (`RB6`) và vùng `X5-N2` → `A3` (`X5-V1`, `X5-V2` khác năm, `X5-V3` khác nhân sự đều thỏa `C3`).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| **C1:** Có dữ liệu | F | T | T | T |
| **C2:** `độ dài ≤ 50` | – | F | T | T |
| **C3:** Chưa trùng CSDL theo `(X1, năm)` | – | – | F | T |
| **A1:** "Số quyết định không được để trống" | X | | | |
| **A2:** "Số quyết định không được vượt quá 50 ký tự" | | X | | |
| **A3:** Báo trùng Số QĐ trong năm | | | X | |
| **A4:** Số quyết định hợp lệ | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 4 + 2 + 1 + 1 = 8 = 2³ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X5:* từ 5 vùng, 6 giá trị biên (`min-` trùng X5-N1) và 4 luật → **11 giá trị kiểm thử** (R1: 2 là trống và `"   "`; R2: 1 là `max+ = 51`; R3: 1 là `X5-N2`; R4: 7 gồm `min, min+, nom, max-, max`, `X5-V2`, `X5-V3`).

**f) Xét biến X6 – Số tiền thưởng (khi X2 = Khen thưởng)**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Không bắt buộc, (1) số thực ≤ 2 chữ số thập phân | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Tách bỏ trống (`X6-V1`), hợp lệ (`X6-V2`), sai định dạng quá 2 thập phân và không phải số (`X6-N1`). |
| (2) `Khen thưởng tinh thần` thì `= 0` hoặc trống (RB5) và (3) `≥ 0` | **Phân tích giá trị biên** | Cận dưới `≥ 0` bước `0.01` lấy `min-, min, min+, nom` (cận trên là biên mở); riêng RB5 thu khoảng về `[0..0]` nên lấy biên `0` và `0.01`. |

*Phân vùng tương đương:* Nhặt **Không bắt buộc**, **(1) Số thực tối đa 2 thập phân** và điều kiện chéo **(2) `Khen thưởng tinh thần` thì `= 0` hoặc trống** (giá trị biên `≥ 0` và `[0..0]` tách riêng ở *Giá trị biên*):
- Phần hợp lệ tách thành **2 vùng** khác trạng thái nhập: bỏ trống `X6-V1` và nhập số hợp lệ `X6-V2`.
- Từ *(1)* → vùng sai định dạng/quá 2 thập phân `X6-N1`; từ *(2)* → vùng nhập số dương kèm `"Khen thưởng tinh thần"` `X6-N2`. Tổng cộng có **4 vùng không chồng chéo**:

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

*Bảng quyết định của biến X6 (kết hợp vùng và biên):* Từ **4 vùng tương đương** (`X6-V1`, `X6-V2`, `X6-N1`, `X6-N2`), **4 giá trị biên** của `(3)` và cặp biên `0 / 0.01` của `RB5` ở trên, nhóm theo thứ tự kiểm tra và 3 đầu ra để lập **4 điều kiện**:
- **C1 (Có nhập):** từ trạng thái *Không bắt buộc* và vùng bỏ trống `X6-V1` (bỏ trống thì hợp lệ ngay → `A1`, bỏ qua `C2..C4`).
- **C2 (Đúng định dạng `≤ 2` thập phân):** từ ràng buộc *(1)* và vùng `X6-N1` (`1000.123`, `abc`) → `A2`.
- **C3 (`≥ 0`):** từ đầu cận dưới biên của ràng buộc *(3)* (`min- = -0.01` vi phạm → gộp chung thông báo `A2`; `0, 0.01, nom` thỏa).
- **C4 (Hợp lệ với Loại khen thưởng):** từ ràng buộc *(2)* (`RB5`), vùng `X6-N2` và cặp biên `0 / 0.01` (`Loại ≠ "Khen thưởng tinh thần"` hoặc `X6 = 0` → `A1`; nhập `> 0` cho tinh thần → `A3`).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **C1:** Có nhập | F | T | T | T | T |
| **C2:** Đúng định dạng `≤ 2` thập phân | – | F | T | T | T |
| **C3:** `≥ 0` | – | – | F | T | T |
| **C4:** Hợp lệ với Loại khen thưởng (RB5) | – | – | – | F | T |
| **A1:** Số tiền thưởng hợp lệ | X | | | | X |
| **A2:** Lỗi định dạng / số âm | | X | X | | |
| **A3:** Lỗi nhập tiền cho Khen thưởng tinh thần | | | | X | |

*Kiểm tra đầy đủ bảng quyết định:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X6:* từ 4 vùng, 4 giá trị biên + cặp biên RB5 (`0`, `0.01`) và 5 luật → **10 giá trị kiểm thử** (R1: 1 là `X6-V1`; R2: 2 là `1000.123`, `abc`; R3: 1 là `min- = -0.01`; R4: 2 là `500000`, `0.01` với tinh thần; R5: 4 gồm `min = 0`, `min+ = 0.01`, `nom = 1500000.50`, biên RB5 `0`).

**g) Xét biến X7 – Loại & mô tả bắt buộc theo nhóm**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc theo X2, (1)–(2) đủ trường nhánh Khen thưởng / Kỷ luật | **Phân vùng tương đương** | Mỗi trường bắt buộc khi thiếu báo một thông báo riêng nên tách thành từng phân vùng lỗi độc lập (`X7-N1..N5`). |
| (3) Độ dài `1..255` của Loại và Hình thức xử lý | **Phân tích giá trị biên** | Áp dụng cho trường đại diện *Hình thức xử lý* (`min..max`, `max+`; `min- = 0` trùng `X7-N4`). |

*Phân vùng tương đương:* Nhặt **Bắt buộc theo X2**, **(1) Đủ trường nhánh Khen thưởng** và **(2) Đủ trường nhánh Kỷ luật** (bỏ qua độ dài `(3)` để xét ở *Giá trị biên*):
- Phần hợp lệ tách thành **3 vùng** theo 3 kịch bản nghiệp vụ: Khen thưởng vật chất `X7-V1`, Khen thưởng tinh thần `X7-V2`, và Kỷ luật `X7-V3`.
- Phần lỗi: vì thiếu mỗi trường bắt buộc trả về một thông báo riêng nên từ *(1)* tách `X7-N1`, `X7-N2` và từ *(2)* tách `X7-N3`, `X7-N4`, `X7-N5`. Tổng cộng có **8 vùng không chồng chéo**:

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

*Bảng quyết định của biến X7 (kết hợp nhánh X2, vùng và biên):* Từ **8 vùng tương đương** (`X7-V1..V3`, `X7-N1..N5`) và **6 giá trị biên** độ dài ở trên, nhóm theo nhánh loại đánh giá và 4 kết quả xử lý để lập **2 điều kiện**:
- **C1 (`X2 = "Khen thưởng"`):** phân biệt nhánh Khen thưởng (`X7-V1, V2, N1, N2`) với nhánh Kỷ luật (`X7-V3, N3..N5`).
- **C2 (Đủ trường & `độ dài ≤ 255`):** gộp điều kiện đủ các trường bắt buộc `(1)/(2)` với biên độ dài `(3)` của nhóm tương ứng (`T` là các vùng `X7-V*` và `min..max` → `A1/A3`; `F` là các vùng `X7-N*` và `max+ = 256` → `A2/A4`).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| **C1:** `X2 = "Khen thưởng"` | T | T | F | F |
| **C2:** Đủ trường & `độ dài ≤ 255` | T | F | T | F |
| **A1:** Nhóm trường Khen thưởng hợp lệ | X | | | |
| **A2:** Báo lỗi thiếu trường Khen thưởng | | X | | |
| **A3:** Nhóm trường Kỷ luật hợp lệ | | | X | |
| **A4:** Báo lỗi thiếu / quá 255 ký tự trường Kỷ luật | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 1 + 1 + 1 + 1 = 4 = 2² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X7:* từ 8 vùng, 6 giá trị biên (`min-` trùng X7-N4) và 4 luật → **13 giá trị kiểm thử** (R1: 2 là X7-V1, V2; R2: 2 là X7-N1, N2; R3: 5 gồm `min, min+, nom, max-, max` của Hình thức xử lý; R4: 4 gồm X7-N3, N4, N5 và `max+ = 256`).

**h) Xét biến X8 – Cài đặt hiển thị**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Không bắt buộc, (1) 2 hộp chọn Boolean | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Kiểu Boolean chỉ có Đúng/Sai, không có miền liên tục; lấy hai tổ hợp đối lập (`X8-V1`, `X8-V2`). |

*Phân vùng tương đương:* Nhặt **(1) 2 hộp chọn Đúng / Sai** (không bắt buộc, không có điều kiện lỗi và không có giá trị biên):
- Chọn 2 tổ hợp đối lập làm **2 vùng hợp lệ**: cùng bật Đúng/Đúng `X8-V1` và cùng tắt Sai/Sai `X8-V2`. Tổng cộng có **2 vùng**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1) 2 hộp chọn | X8-V1 | 2 hộp chọn đều Đúng (mặc định) | Có | Đúng / Đúng | Lưu quyền hiển thị với Cán bộ/Giảng viên = Bật, Phòng TCKT = Bật |
| (1) 2 hộp chọn | X8-V2 | 2 hộp chọn đều Sai (bỏ tích cả hai) | Có | Sai / Sai | Lưu quyền hiển thị với Cán bộ/Giảng viên = Tắt, Phòng TCKT = Tắt |

*Giá trị biên:* không áp dụng (kiểu Boolean).

*Bảng quyết định của biến X8:* Từ **2 vùng Boolean** (`X8-V1`, `X8-V2`) ứng với ràng buộc *(1)*, rút ra **1 điều kiện** **C1:** Cả hai hộp chọn đều được chọn Đúng (`T` là `X8-V1` → `A1`; `F` là `X8-V2` → `A2`).

| Điều kiện / Hành động | R1 | R2 |
| :--- | :---: | :---: |
| **C1:** Cả 2 hộp chọn Đúng | T | F |
| **A1:** Lưu hiển thị `true / true` | X | |
| **A2:** Lưu ẩn `false / false` | | X |

*Kiểm tra đầy đủ bảng quyết định:* 1 + 1 = 2 = 2¹ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X8:* từ 2 vùng Boolean và 2 luật → **2 giá trị hợp lệ**.

**i) Sơ đồ chuyển trạng thái**

Không áp dụng cho chức năng này: Use Case chỉ tạo mới một bản đánh giá cho nhân sự, không thực hiện chuỗi chuyển trạng thái của bản đánh giá hay làm đổi trạng thái công tác của nhân sự.

**j) Bảng quyết định cho toàn bộ chức năng**

*Ánh xạ ràng buộc toàn chức năng (Đặc tả c):* Tổng hợp kết quả phân tích 8 biến **X1** (4 giá trị), **X2** (2), **X3** (8), **X4** (11), **X5** (11), **X6** (10), **X7** (13), **X8** (2) cùng quy tắc liên trường `RB1–RB7` để lập **9 điều kiện** của bảng quyết định ($2^9$). Thứ tự kiểm tra tách theo `C3` (`X2`, đúng với `RB3`): nhánh Kỷ luật (`C3 = F`) kiểm tra `C5 (X3) → C6 (X4) → C4 (X7)`; nhánh Khen thưởng (`C3 = T`) kiểm tra `C4 (X7) → C5 (X3) → C6 (X4) → C7 (X5 độ dài) → C8 (X6) → C9 (X5 trùng CSDL)`:
- **C1 (X1 hợp lệ):** từ `RB1`, gộp `X1-N1..N3` vào chốt tra cứu nhân sự trước khi mở biểu mẫu (`A1`).
- **C2 (Nhấn "Lưu"):** từ `RB2`, phân biệt thao tác `Lưu` với `Hủy` (`A2`).
- **C3 (`X2 = "Khen thưởng"`):** từ `RB3` và hai vùng `X2-V1, V2`, rẽ nhánh kiểm tra Khen thưởng / Kỷ luật.
- **C4 (Đủ & đúng độ dài X7):** từ `X7`, gộp vùng thiếu trường và biên `max+` theo nhánh tương ứng → `A5` hoặc `A7`.
- **C5 (Tên X3 hợp lệ):** từ `X3`, gộp `X3-N1, N2` và `X3 max+` → `A3`.
- **C6 (Ngày QĐ X4 hợp lệ):** từ `X4` và `RB4`, gộp `X4-N1, N2` cùng 2 biên ngoài khoảng (`min-`, `max+`) → `A4`.
- **C7 (Số QĐ X5 `1..50` ký tự):** từ phần định dạng/độ dài của `X5` (`X5-N1`, `X5 max+`) theo `RB3` → `A8`.
- **C8 (Số tiền X6 hợp lệ):** từ `X6` và `RB5`, gộp lỗi định dạng, số âm `min-` và vi phạm tinh thần `X6-N2` → `A9`.
- **C9 (Số QĐ X5 chưa trùng CSDL):** từ `RB6` và `X5-N2` ở bước tra trùng cuối cùng → `A10` (thỏa hết là `A6` hoặc `A11`).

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

*Kiểm tra đầy đủ bảng quyết định:* 256 + 128 + (32 + 16 + 8 + 8) + (32 + 16 + 8 + 4 + 2 + 1 + 1) = 512 = 2⁹ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Phân bổ ca kiểm thử từ 13 luật (kết hợp các giá trị ở mục a–h):*
- **R1 (3 ca):** Mã nhân sự trống, không tồn tại, đã thôi việc (`X1-N1`, `X1-N2`, `X1-N3`). **R2 (2 ca):** Nhấn "Hủy" ở bước tra cứu và trên biểu mẫu chi tiết (`RB2`).
- **R3 (1 ca):** Tên kỷ luật để trống (`X3-N1`). **R4 (1 ca):** Ngày quyết định sau hôm nay ở nhánh Kỷ luật (`X4 max+`) để xác nhận nhánh Kỷ luật cũng kiểm tra X3, X4.
- **R5 (4 ca):** Thiếu / quá 255 ký tự ở các trường Kỷ luật (`X7-N3`, `X7-N4`, `X7-N5` và Hình thức xử lý 256 ký tự `max+`).
- **R6 (5 ca):** Ghi nhận Kỷ luật thành công: 1 ca danh nghĩa (`X7-V3`, tắt hiển thị `X8-V2`) + 4 ca biên độ dài Hình thức xử lý (`min, min+, max-, max`).
- **R7 (2 ca):** Thiếu trường Khen thưởng (`X7-N1`, `X7-N2`). **R8 (3 ca):** Tên khen thưởng trống / chỉ khoảng trắng / quá 255 ký tự (`X3-N1`, `X3-N2`, `X3 max+`).
- **R9 (5 ca):** Ngày quyết định trống (`X4-N1`), không có thật (`31/02/2026`, `29/02/2026`), trước ngày tuyển dụng (`min-`), sau hôm nay (`max+`).
- **R10 (3 ca):** Số QĐ trống / chỉ khoảng trắng (`X5-N1`), quá 50 ký tự (`X5 max+`).
- **R11 (5 ca):** Số tiền thưởng sai định dạng (`1000.123`, `abc`), số âm (`min- = -0.01`), và nhập `> 0` cho Khen thưởng tinh thần (`500000`, `0.01`).
- **R12 (1 ca):** Trùng Số QĐ của cùng nhân sự trong cùng năm (`X5-N2`).
- **R13 (21 ca – Ghi nhận Khen thưởng thành công):**
  - 1 ca bộ chuẩn danh nghĩa (`nom`) + 12 ca biên của 3 biến `X3`, `X4`, `X5` (mỗi lần chỉ 1 biến chạy qua 4 mốc `min, min+, max-, max`; `4×3 = 12` ca).
  - 2 ca trùng Số QĐ hợp lệ (`X5-V2` khác năm, `X5-V3` khác nhân sự) + 3 ca Số tiền thưởng (`X6-V1` để trống, `min = 0`, `min+ = 0.01`).
  - 3 ca đặc biệt còn lại: `Loại khen thưởng = "Khen thưởng tinh thần"` với ô tiền thưởng trống (`X7-V2`), tiền thưởng `= 0` cho Khen thưởng tinh thần (biên `RB5`), và ngày `29/02/2024` (năm nhuận).
- **Tổng:** 3 + 2 + 1 + 1 + 4 + 5 + 2 + 3 + 5 + 3 + 5 + 1 + 21 = **56 ca kiểm thử**.

**k) Bảng ca kiểm thử của chức năng**

*Nguồn xây dựng ca kiểm thử:* **56 ca kiểm thử** dưới đây được suy ra theo nguyên tắc **bao phủ tối đa với số ca tối thiểu**: lấy **13 luật (`R1–R13`) của Bảng quyết định toàn chức năng (mục j)** làm khung (`13` ca gốc), rồi tách thêm **43 ca mở rộng** (tách riêng từng vùng/biên lỗi đơn lẻ ở `R1, R2, R5, R7–R11` để tránh che lỗi, bộ biên `4n + 1 = 4×3 + 1 = 13` ca của `X3–X5` cùng các vùng hợp lệ/biên còn lại của `X5–X8` và năm nhuận ở `R6, R13` theo mục a–h; chi tiết ánh xạ xem cột *Luật – giá trị*).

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
| **TC_UC1.6_14** | Ghi nhận kỷ luật thành công | R6 – X2-V2, X7-V3, X8-V2 | Như TC_UC1.6_12, nhập đủ trường, bỏ tích cả 2 ô hiển thị; nhấn "Lưu". | Loại: `Kỷ luật hành chính`, Tên: `Vi phạm quy chế`, Ngày: `15/05/2026`, Lý do: `Đi muộn nhiều lần`, Hình thức: `Khiển trách`, Hiển thị: Sai/Sai | Báo "Ghi nhận kỷ luật thành công"; lưu bản ghi kỷ luật (các cột khen thưởng trống, tắt hiển thị với Cán bộ/Giảng viên và Phòng TCKT), ghi lịch sử. |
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

#### Kiểm thử hộp trắng

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `createEvaluation(employeeId, data, actorUserId)` – ghi nhận khen thưởng hoặc kỷ luật cho một nhân sự. Điểm cuối API tham chiếu: `POST /api/employees/:employeeId/evaluations`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function createEvaluation(employeeId, data, actorUserId) {
  const employee = await db.findEmployeeById(employeeId);                  // 1
  if (!employee)                                                           // 2
    throw new Error("Không tìm thấy nhân sự");                             // 3
  if (employee.workStatus === "terminated")                                // 4
    throw new Error("Không thể ghi nhận đánh giá cho nhân sự đã thôi việc."); // 5
  if (data.evalType === "REWARD" && (!data.rewardName || !data.decisionNo)) // 6
    throw new Error("Thiếu thông tin khen thưởng bắt buộc");               // 7
  if (data.evalType === "DISCIPLINE" && (!data.disciplineName || !data.reason)) // 8
    throw new Error("Thiếu thông tin kỷ luật bắt buộc");                 // 9
  if (data.decisionOn > db.today())                                        // 10
    throw new Error("Ngày quyết định không được sau ngày hiện tại");       // 11
  if (data.evalType === "REWARD") {                                        // 12
    const year = data.decisionOn.slice(0, 4);                              // 13
    const dup = await db.findEvaluationByDecision(employeeId, data.decisionNo, year); // 14
    if (dup)                                                               // 15
      throw new Error(`Số quyết định "${data.decisionNo}" đã tồn tại trong năm ${year}. Vui lòng sử dụng số quyết định khác.`); // 16
  }
  const saved = await db.insertEvaluation(employeeId, data);               // 17
  await db.insertAuditLog(actorUserId, "CREATE", saved.id);                // 18
  return {
    id: saved.id,
    evalType: data.evalType,
    message: data.evalType === "REWARD" ? "Ghi nhận khen thưởng thành công" : "Ghi nhận kỷ luật thành công",
  };                                                                       // 19
}
```

*Ghi chú:* `db.today()` trả về ngày hiện tại (`2026-10-20`). Tiền đề dữ liệu mẫu: hồ sơ `CB001` (`workStatus = "working"`), `CB005` (`workStatus = "terminated"`), không tồn tại `CB999`; trong năm `2026`, `CB001` đã có khen thưởng số quyết định `QĐ-KT-01/2026`.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: không có nhân sự"| n3[3]
    n2 -->|"S: có nhân sự"| n4{4}
    n4 -->|"Đ: đã thôi việc"| n5[5]
    n4 -->|"S: còn công tác"| n6{6}
    n6 -->|"Đ: REWARD thiếu"| n7[7]
    n6 -->|"S: đủ hoặc KL"| n8{8}
    n8 -->|"Đ: KL thiếu"| n9[9]
    n8 -->|"S: đủ hoặc KT"| n10{10}
    n10 -->|"Đ: ngày QĐ > hôm nay"| n11[11]
    n10 -->|"S: ngày QĐ <= hôm nay"| n12{12}
    n12 -->|"Đ: REWARD"| n1314["13,14"]
    n12 -->|"S: DISCIPLINE"| n1719["17,18,19"]
    n1314 --> n15{15}
    n15 -->|"Đ: trùng số QĐ"| n16[16]
    n15 -->|"S: không trùng"| n1719
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n11 --> E
    n16 --> E
    n1719 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 6 lệnh `throw` (3, 5, 7, 9, 11, 16) nằm trên 6 nhánh thoát riêng; nhánh Khen thưởng đi qua `13, 14, 15` rồi tới `17, 18, 19`, còn nhánh Kỷ luật đi thẳng từ `12` xuống `17, 18, 19`. Vì vậy cần ít nhất 7 đường đi riêng để phủ hết 19 câu lệnh; khi kết hợp thêm 1 ca hợp lệ cho Kỷ luật để đủ cả 2 nhánh của điểm 12 ta có 8 ca.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.6_01 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 14 → 15 → 17 → 18 → 19 → end | `employeeId` = `CB001`, `evalType` = "REWARD", `rewardName` = "Lao động tiên tiến", `decisionNo` = "QĐ-KT-02/2026", `decisionOn` = "2026-10-15" | "Ghi nhận khen thưởng thành công", ghi audit log `CREATE` | Đúng như mong đợi |
| WB_UC1.6_02 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 17 → 18 → 19 → end | `employeeId` = `CB001`, `evalType` = "DISCIPLINE", `disciplineName` = "Khiển trách", `reason` = "Đi muộn nhiều lần", `decisionOn` = "2026-10-15" | "Ghi nhận kỷ luật thành công", ghi audit log `CREATE` | Đúng như mong đợi |
| WB_UC1.6_03 | start → 1 → 2 → 3 → end | `employeeId` = `CB999` (không tồn tại) | Lỗi "Không tìm thấy nhân sự" | Đúng như mong đợi |
| WB_UC1.6_04 | start → 1 → 2 → 4 → 5 → end | `employeeId` = `CB005` (`terminated`), `evalType` = "REWARD" | Lỗi "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." | Đúng như mong đợi |
| WB_UC1.6_05 | start → 1 → 2 → 4 → 6 → 7 → end | `employeeId` = `CB001`, `evalType` = "REWARD", `rewardName` = "Giấy khen", `decisionNo` = "" | Lỗi "Thiếu thông tin khen thưởng bắt buộc" | Đúng như mong đợi |
| WB_UC1.6_06 | start → 1 → 2 → 4 → 6 → 8 → 9 → end | `employeeId` = `CB001`, `evalType` = "DISCIPLINE", `disciplineName` = "Cảnh cáo", `reason` = "" | Lỗi "Thiếu thông tin kỷ luật bắt buộc" | Đúng như mong đợi |
| WB_UC1.6_07 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → end | `employeeId` = `CB001`, `evalType` = "REWARD", `rewardName` = "Giấy khen", `decisionNo` = "QĐ-KT-02/2026", `decisionOn` = "2026-10-21" | Lỗi "Ngày quyết định không được sau ngày hiện tại" | Đúng như mong đợi |
| WB_UC1.6_08 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 14 → 15 → 16 → end | `employeeId` = `CB001`, `evalType` = "REWARD", `rewardName` = "Giấy khen", `decisionNo` = "QĐ-KT-01/2026", `decisionOn` = "2026-10-10" | Lỗi `Số quyết định "QĐ-KT-01/2026" đã tồn tại trong năm 2026. Vui lòng sử dụng số quyết định khác.` | Đúng như mong đợi |

**Độ bao phủ C1 = 19/19 câu lệnh = 100%.**

*Kết luận C1:* bộ 7 ca **{WB_UC1.6_01, WB_UC1.6_03, WB_UC1.6_04, WB_UC1.6_05, WB_UC1.6_06, WB_UC1.6_07, WB_UC1.6_08}** đã phủ 19/19 câu lệnh (C1 = 100%); bổ sung WB_UC1.6_02 để phủ đủ cả nhánh Kỷ luật cho C2.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* 7 điểm quyết định (2, 4, 6, 8, 10, 12, 15) tương ứng 14 nhánh. Bộ 8 ca `WB_UC1.6_01 … 08` cho mỗi điểm quyết định đi qua cả nhánh Đúng và Sai.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!employee` | WB_UC1.6_03 | WB_UC1.6_01, 02, 04..08 |
| 4 | `employee.workStatus === "terminated"` | WB_UC1.6_04 | WB_UC1.6_01, 02, 05..08 |
| 6 | `evalType === "REWARD" && (!rewardName \|\| !decisionNo)` | WB_UC1.6_05 | WB_UC1.6_01, 02, 06, 07, 08 |
| 8 | `evalType === "DISCIPLINE" && (!disciplineName \|\| !reason)` | WB_UC1.6_06 | WB_UC1.6_01, 02, 07, 08 |
| 10 | `data.decisionOn > db.today()` | WB_UC1.6_07 | WB_UC1.6_01, 02, 08 |
| 12 | `data.evalType === "REWARD"` | WB_UC1.6_01, 08 | WB_UC1.6_02 |
| 15 | `dup` | WB_UC1.6_08 | WB_UC1.6_01 |

Bảng ca kiểm thử C2 trùng với 8 ca `WB_UC1.6_01 … WB_UC1.6_08` ở mục c.

**Độ bao phủ C2 = 14/14 nhánh = 100%.**

*Độ phức tạp cyclomatic:* đồ thị ở mục b có N = 18 đỉnh (kể cả `start`, `end`), E = 24 cạnh, P = 7 điểm quyết định (2, 4, 6, 8, 10, 12, 15) ⇒ V(G) = E − N + 2 = 24 − 18 + 2 = 8 = P + 1, đúng bằng 8 đường cơ sở WB_UC1.6_01 … WB_UC1.6_08.

*Kết luận C2:* bộ 8 ca **{WB_UC1.6_01 … WB_UC1.6_08}** đạt C2 = 100% và phủ trọn vẹn V(G) = 8 đường cơ sở.

**e) Đồ thị dòng điều khiển ứng với C3**

Điều kiện phức hợp ở câu 6 tách thành **6a** `evalType === "REWARD"`, **6b** `!rewardName`, **6c** `!decisionNo`; câu 8 tách thành **8a** `evalType === "DISCIPLINE"`, **8b** `!disciplineName`, **8c** `!reason` theo quy tắc đánh giá tắt (`&&`, `||`).

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|Đ| n3[3]
    n2 -->|S| n4{4}
    n4 -->|Đ| n5[5]
    n4 -->|S| n6a{"6a: REWARD?"}
    n6a -->|Đ| n6b{"6b: !rewardName"}
    n6a -->|S| n8a{"8a: DISCIPLINE?"}
    n6b -->|Đ| n7[7]
    n6b -->|S| n6c{"6c: !decisionNo"}
    n6c -->|Đ| n7
    n6c -->|S| n8a
    n8a -->|Đ| n8b{"8b: !disciplineName"}
    n8a -->|S| n10{10}
    n8b -->|Đ| n9[9]
    n8b -->|S| n8c{"8c: !reason"}
    n8c -->|Đ| n9
    n8c -->|S| n10
    n10 -->|Đ| n11[11]
    n10 -->|S| n12{12}
    n12 -->|Đ| n1314["13,14"]
    n12 -->|S| n1719["17,18,19"]
    n1314 --> n15{15}
    n15 -->|Đ| n16[16]
    n15 -->|S| n1719
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n11 --> E
    n16 --> E
    n1719 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* WB_UC1.6_05 đã cho 6b = Sai, 6c = Đúng (thiếu số quyết định); cần thêm **WB_UC1.6_09** (thiếu `rewardName`) để phủ 6b = Đúng. Tương tự, WB_UC1.6_06 đã cho 8b = Sai, 8c = Đúng (thiếu lý do); cần thêm **WB_UC1.6_10** (thiếu `disciplineName`) để phủ 8b = Đúng.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2 | `!employee` | WB_UC1.6_03 | WB_UC1.6_01, 02, 04..10 |
| 4 | `employee.workStatus === "terminated"` | WB_UC1.6_04 | WB_UC1.6_01, 02, 05..10 |
| 6a | `data.evalType === "REWARD"` | WB_UC1.6_01, 05, 07, 08, 09 | WB_UC1.6_02, 06, 10 |
| 6b | `!data.rewardName` | WB_UC1.6_09 | WB_UC1.6_01, 05, 07, 08 |
| 6c | `!data.decisionNo` | WB_UC1.6_05 | WB_UC1.6_01, 07, 08 |
| 8a | `data.evalType === "DISCIPLINE"` | WB_UC1.6_02, 06, 10 | WB_UC1.6_01, 07, 08 |
| 8b | `!data.disciplineName` | WB_UC1.6_10 | WB_UC1.6_02, 06 |
| 8c | `!data.reason` | WB_UC1.6_06 | WB_UC1.6_02 |
| 10 | `data.decisionOn > db.today()` | WB_UC1.6_07 | WB_UC1.6_01, 02, 08 |
| 12 | `data.evalType === "REWARD"` | WB_UC1.6_01, 08 | WB_UC1.6_02 |
| 15 | `dup` | WB_UC1.6_08 | WB_UC1.6_01 |

| Mã ca (bổ sung cho C3) | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.6_09 | start → 1 → 2 → 4 → 6a → 6b → 7 → end | `employeeId` = `CB001`, `evalType` = "REWARD", `rewardName` = "", `decisionNo` = "QĐ-KT-03/2026" | Lỗi "Thiếu thông tin khen thưởng bắt buộc" | Đúng như mong đợi |
| WB_UC1.6_10 | start → 1 → 2 → 4 → 6a → 8a → 8b → 9 → end | `employeeId` = `CB001`, `evalType` = "DISCIPLINE", `disciplineName` = "", `reason` = "Vi phạm nội quy" | Lỗi "Thiếu thông tin kỷ luật bắt buộc" | Đúng như mong đợi |

*(Kết hợp với 8 ca `WB_UC1.6_01 … WB_UC1.6_08` ở mục c.)*

**Độ bao phủ C3 = 22/22 giá trị điều kiện con = 100%.**

*Kết luận C3:* bộ 10 ca **{WB_UC1.6_01 … WB_UC1.6_10}** đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh một đỉnh (không gộp); đỉnh 1 là def của 3 tham số `employeeId`, `data`, `actorUserId`; các đỉnh `if` là đỉnh `Null`. Đỉnh kết thúc là 4, 6, 8, 10, 12, 17 (`throw`) và 20 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `employeeId, data, actorUserId` – def tham số |
| 2 | `const employee = await db.findEmployeeById(employeeId)` (câu 1) |
| 3 | `if (!employee)` (câu 2) |
| 4 | `throw new Error("Không tìm thấy nhân sự")` (câu 3) |
| 5 | `if (employee.workStatus === "terminated")` (câu 4) |
| 6 | `throw new Error("Không thể ghi nhận đánh giá cho nhân sự đã thôi việc.")` (câu 5) |
| 7 | `if (data.evalType === "REWARD" && (!data.rewardName \|\| !data.decisionNo))` (câu 6) |
| 8 | `throw new Error("Thiếu thông tin khen thưởng bắt buộc")` (câu 7) |
| 9 | `if (data.evalType === "DISCIPLINE" && (!data.disciplineName \|\| !data.reason))` (câu 8) |
| 10 | `throw new Error("Thiếu thông tin kỷ luật bắt buộc")` (câu 9) |
| 11 | `if (data.decisionOn > db.today())` (câu 10) |
| 12 | `throw new Error("Ngày quyết định không được sau ngày hiện tại")` (câu 11) |
| 13 | `if (data.evalType === "REWARD")` (câu 12) |
| 14 | `const year = data.decisionOn.slice(0, 4)` (câu 13) |
| 15 | `const dup = await db.findEvaluationByDecision(employeeId, data.decisionNo, year)` (câu 14) |
| 16 | `if (dup)` (câu 15) |
| 17 | `throw new Error(...)` (câu 16) |
| 18 | `const saved = await db.insertEvaluation(employeeId, data)` (câu 17) |
| 19 | `await db.insertAuditLog(actorUserId, "CREATE", saved.id)` (câu 18) |
| 20 | `return { id: saved.id, evalType: data.evalType, message: ... }` (câu 19) |

```mermaid
flowchart TD
    n1["1: employeeId, data, actorUserId"] --> n2["2: employee = findEmployeeById(employeeId)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!employee"| n4(["4: throw"])
    n3 -->|"employee"| n5{"5: Null"}
    n5 -->|"terminated"| n6(["6: throw"])
    n5 -->|"~terminated"| n7{"7: Null"}
    n7 -->|"REWARD thiếu"| n8(["8: throw"])
    n7 -->|"~REWARD thiếu"| n9{"9: Null"}
    n9 -->|"DISCIPLINE thiếu"| n10(["10: throw"])
    n9 -->|"~DISCIPLINE thiếu"| n11{"11: Null"}
    n11 -->|"decisionOn > today"| n12(["12: throw"])
    n11 -->|"decisionOn <= today"| n13{"13: Null"}
    n13 -->|"REWARD"| n14["14: year = slice(0,4)"]
    n14 --> n15["15: dup = findEvaluationByDecision(employeeId, decisionNo, year)"]
    n15 --> n16{"16: Null"}
    n16 -->|"dup"| n17(["17: throw"])
    n16 -->|"~dup"| n18["18: saved = insertEvaluation(employeeId, data)"]
    n13 -->|"~REWARD"| n18
    n18 --> n19["19: insertAuditLog(actorUserId, saved.id)"]
    n19 --> n20(["20: return"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {employeeId, data, actorUserId} | {} |
| 2 | {employee} | {employeeId} |
| 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13 | {} | {} |
| 14 | {year} | {data} |
| 15 | {dup} | {employeeId, data, year} |
| 16, 17 | {} | {} |
| 18 | {saved} | {employeeId, data} |
| 19 | {} | {actorUserId, saved} |
| 20 | {} | {saved, data} |

*Bảng 2 – điều kiện và p-use của các cạnh* (các cạnh tuần tự còn lại là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (3, 4) | `!employee` | {employee} |
| (3, 5) | `~(!employee)` | {employee} |
| (5, 6) | `employee.workStatus === "terminated"` | {employee} |
| (5, 7) | `~(employee.workStatus === "terminated")` | {employee} |
| (7, 8) | `data.evalType === "REWARD" && (!data.rewardName \|\| !data.decisionNo)` | {data} |
| (7, 9) | `~(...)` | {data} |
| (9, 10) | `data.evalType === "DISCIPLINE" && (!data.disciplineName \|\| !data.reason)` | {data} |
| (9, 11) | `~(...)` | {data} |
| (11, 12) | `data.decisionOn > db.today()` | {data} |
| (11, 13) | `~(data.decisionOn > db.today())` | {data} |
| (13, 14) | `data.evalType === "REWARD"` | {data} |
| (13, 18) | `~(data.evalType === "REWARD")` | {data} |
| (16, 17) | `dup` | {dup} |
| (16, 18) | `~dup` | {dup} |

*Các biến:* hàm có **7 biến** – `employeeId`, `data`, `actorUserId` (đỉnh 1), `employee` (đỉnh 2), `year` (đỉnh 14), `dup` (đỉnh 15), `saved` (đỉnh 18).

*Complete-path* (từ đỉnh 1 tới đỉnh kết thúc):
- **P1** = 1-2-3-5-7-9-11-13-14-15-16-18-19-20 (Khen thưởng hợp lệ)
- **P2** = 1-2-3-5-7-9-11-13-18-19-20 (Kỷ luật hợp lệ)
- **P3** = 1-2-3-4 (`!employee`)
- **P4** = 1-2-3-5-6 (`terminated`)
- **P5** = 1-2-3-5-7-8 (Khen thưởng thiếu thông tin)
- **P6** = 1-2-3-5-7-9-10 (Kỷ luật thiếu thông tin)
- **P7** = 1-2-3-5-7-9-11-12 (Ngày quyết định sau hôm nay)
- **P8** = 1-2-3-5-7-9-11-13-14-15-16-17 (Trùng số quyết định)

*Các cặp def – use, du-path và bộ đường đạt độ đo theo từng biến:* (mỗi biến chỉ def 1 lần nên mọi đường đều def-clear)

| Biến | Def tại | Các Use và Du-path | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| `employeeId` | 1 | c-use 2 (`1-2`), c-use 15 (`1-..-13-14-15`), c-use 18 (qua nhánh 13→14→15→16→18 và 13→18) | {P1} | {P1, P2} | không có p-use | {P1, P2} |
| `data` | 1 | p-use (7,8), (7,9), (9,10), (9,11), (11,12), (11,13), (13,14), (13,18); c-use 14, 15, 18 (qua P1 & P2), 20 (qua P1 & P2) | {P1} | {P1, P2} | {P1, P2, P5, P6, P7} | {P1, P2, P5, P6, P7} |
| `actorUserId` | 1 | c-use 19 (qua nhánh 13→14→15→16→18→19 và nhánh 13→18→19) | {P1} | {P1, P2} | không có p-use | {P1, P2} |
| `employee` | 2 | p-use (3,4), (3,5), (5,6), (5,7) | {P1} | không có c-use | {P1, P3, P4} | {P1, P3, P4} |
| `year` | 14 | c-use 15 (`14-15`) | {P1} | {P1} | không có p-use | {P1} |
| `dup` | 15 | p-use (16,17), (16,18) | {P1} | không có c-use | {P1, P8} | {P1, P8} |
| `saved` | 18 | c-use 19 (`18-19`), c-use 20 (`18-19-20`) | {P1} | {P1} | không có p-use | {P1} |

*Bảng ca kiểm thử dòng dữ liệu:* (mỗi đường P1 … P8 ứng với hệ điều kiện nhánh tương ứng như ở mục c)

| Mã ca | Đường đi | Đầu vào chính | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.6_01 | P1 | `CB001`, `REWARD`, `QĐ-KT-02/2026`, `2026-10-15` | "Ghi nhận khen thưởng thành công" | Đúng như mong đợi | All-defs cả 7 biến; c-use `year`, `saved`; p-use (16,18) |
| DF_UC1.6_02 | P2 | `CB001`, `DISCIPLINE`, "Khiển trách", `2026-10-15` | "Ghi nhận kỷ luật thành công" | Đúng như mong đợi | Du-path nhánh 13→18 của `employeeId`, `data`, `actorUserId`; p-use (13,18) |
| DF_UC1.6_03 | P3 | `CB999` (không tồn tại) | Lỗi "Không tìm thấy nhân sự" | Đúng như mong đợi | p-use (3,4) của `employee` |
| DF_UC1.6_04 | P4 | `CB005` (`terminated`) | Lỗi "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." | Đúng như mong đợi | All-p-uses còn lại của `employee` (5,6) |
| DF_UC1.6_05 | P5 | `CB001`, `REWARD`, thiếu `decisionNo` | Lỗi "Thiếu thông tin khen thưởng bắt buộc" | Đúng như mong đợi | p-use (7,8) của `data` |
| DF_UC1.6_06 | P6 | `CB001`, `DISCIPLINE`, thiếu `reason` | Lỗi "Thiếu thông tin kỷ luật bắt buộc" | Đúng như mong đợi | p-use (9,10) của `data` |
| DF_UC1.6_07 | P7 | `CB001`, `REWARD`, `decisionOn = 2026-10-21` | Lỗi "Ngày quyết định không được sau ngày hiện tại" | Đúng như mong đợi | p-use (11,12) của `data` |
| DF_UC1.6_08 | P8 | `CB001`, `REWARD`, `QĐ-KT-01/2026` (trùng năm 2026) | Lỗi trùng số quyết định | Đúng như mong đợi | All-p-uses của `dup` (16,17) |

*Kết luận dòng dữ liệu:* bộ 8 ca **{DF_UC1.6_01 … DF_UC1.6_08}** (trùng WB_UC1.6_01 … 08) đạt **All-du-paths** cho cả 7 biến, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

#### Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `createEvaluation(employeeId, data, actorUserId)`; mã kiểm thử nằm trong khối `describe("createEvaluation …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function createEvaluation(employeeId, data, actorUserId) {
  const employee = await db.findEmployeeById(employeeId);                  // 1
  if (!employee)                                                           // 2
    throw new Error("Không tìm thấy nhân sự");                             // 3
  if (employee.workStatus === "terminated")                                // 4
    throw new Error("Không thể ghi nhận đánh giá cho nhân sự đã thôi việc."); // 5
  if (data.evalType === "REWARD" && (!data.rewardName || !data.decisionNo)) // 6
    throw new Error("Thiếu thông tin khen thưởng bắt buộc");               // 7
  if (data.evalType === "DISCIPLINE" && (!data.disciplineName || !data.reason)) // 8
    throw new Error("Thiếu thông tin kỷ luật bắt buộc");                 // 9
  if (data.decisionOn > db.today())                                        // 10
    throw new Error("Ngày quyết định không được sau ngày hiện tại");       // 11
  if (data.evalType === "REWARD") {                                        // 12
    const year = data.decisionOn.slice(0, 4);                              // 13
    const dup = await db.findEvaluationByDecision(employeeId, data.decisionNo, year); // 14
    if (dup)                                                               // 15
      throw new Error(`Số quyết định "${data.decisionNo}" đã tồn tại trong năm ${year}. Vui lòng sử dụng số quyết định khác.`); // 16
  }
  const saved = await db.insertEvaluation(employeeId, data);               // 17
  await db.insertAuditLog(actorUserId, "CREATE", saved.id);                // 18
  return {
    id: saved.id,
    evalType: data.evalType,
    message: data.evalType === "REWARD" ? "Ghi nhận khen thưởng thành công" : "Ghi nhận kỷ luật thành công",
  };                                                                       // 19
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm 3 tham số (`employeeId`, `data`, `actorUserId`) và giá trị stub trả về từ `db.today()` (`"2026-10-09"`), `db.findEmployeeById` (`HS_CB001` đang công tác, `HS_NGHI` đã thôi việc), `db.findEvaluationByDecision` (trùng số `"099/QĐ-KT-2026"` của `CB2026001` trong năm `"2026"`) và `db.insertEvaluation`. *Đầu ra của đơn vị* là kết quả `return` ở câu 19 hoặc lỗi `throw` ở câu 3, 5, 7, 9, 11, 16 cùng tác dụng phụ gọi `db.insertAuditLog`.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 2 `if (!employee)` | Đ / S | `e-999` (`undefined`) vs `HS_CB001` | Lỗi "Không tìm thấy nhân sự"; `insertEvaluation` không gọi | UT_03 / UT_01 |
| Câu 4 `terminated` | Đ / S | `HS_NGHI` (`terminated`) vs `HS_CB001` | Lỗi "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." | UT_04 / UT_01 |
| Câu 6 `REWARD` thiếu | Đ / S | `REWARD` thiếu `decisionNo` vs đủ trường | Lỗi "Thiếu thông tin khen thưởng bắt buộc" | UT_05 / UT_01 |
| Câu 8 `DISCIPLINE` thiếu | Đ / S | `DISCIPLINE` thiếu `reason` vs đủ trường | Lỗi "Thiếu thông tin kỷ luật bắt buộc" | UT_06 / UT_02 |
| Câu 10 `decisionOn > today` | Đ / S | `2026-10-10` vs `2026-05-15` | Lỗi "Ngày quyết định không được sau ngày hiện tại" | UT_07 / UT_01 |
| Câu 12 `REWARD` / `DISCIPLINE` | Đ / S | `REWARD` vs `DISCIPLINE` | `DISCIPLINE` không gọi `findEvaluationByDecision` | UT_01, 08, 09 / UT_02 |
| Câu 15 `if (dup)` | Đ / S | `099/QĐ-KT-2026` (năm `2026`) vs số mới hoặc `010/QĐ-KT-2025` | Lỗi trùng số QĐ trong năm `2026` / khác năm vẫn hợp lệ | UT_08 / UT_01, 09 |

*Ca bổ sung theo đặc tả kiểm tra chéo ngữ nghĩa (RB4, RB5):*
- Mã nguồn chưa đối chiếu `decisionOn` với `employee.hiredOn` (**UT_UC1.6_10** từ `TC_UC1.6_10` phát hiện **BUG_UC1.6_01**).
- Mã nguồn chưa kiểm tra rule *Khen thưởng tinh thần không được nhập số tiền thưởng > 0* (**UT_UC1.6_11** từ `TC_UC1.6_21` phát hiện **BUG_UC1.6_02**).

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.6_01 | WB_UC1.6_01 | TC_UC1.6_23 | `HS_CB001`, `STD_REWARD` (`2026-05-15`) | `"Ghi nhận khen thưởng thành công"`, gọi `insertAuditLog` | Đạt |
| UT_UC1.6_02 | WB_UC1.6_02 | TC_UC1.6_14 | `HS_CB001`, `DISCIPLINE` hợp lệ | `"Ghi nhận kỷ luật thành công"`, không gọi `findEvaluationByDecision` | Đạt |
| UT_UC1.6_03 | WB_UC1.6_03 | TC_UC1.6_02 | `"e-999"`, `STD_REWARD` | Lỗi "Không tìm thấy nhân sự" | Đạt |
| UT_UC1.6_04 | WB_UC1.6_04 | TC_UC1.6_03 | `HS_NGHI` (`terminated`), `STD_REWARD` | Lỗi "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." | Đạt |
| UT_UC1.6_05 | WB_UC1.6_05 | TC_UC1.6_17 | `HS_CB001`, `decisionNo = ""` | Lỗi "Thiếu thông tin khen thưởng bắt buộc" | Đạt |
| UT_UC1.6_06 | WB_UC1.6_06 | TC_UC1.6_12 | `HS_CB001`, `DISCIPLINE`, `reason = ""` | Lỗi "Thiếu thông tin kỷ luật bắt buộc" | Đạt |
| UT_UC1.6_07 | WB_UC1.6_07 | TC_UC1.6_11 | `HS_CB001`, `decisionOn = "2026-10-10"` | Lỗi "Ngày quyết định không được sau ngày hiện tại" | Đạt |
| UT_UC1.6_08 | WB_UC1.6_08 | TC_UC1.6_22 | `HS_CB001`, `decisionNo = "099/QĐ-KT-2026"` | Lỗi `Số quyết định "099/QĐ-KT-2026" đã tồn tại trong năm 2026.` | Đạt |
| UT_UC1.6_09 | – (biên năm) | TC_UC1.6_36 | `HS_CB001`, `decisionNo = "010/QĐ-KT-2025"`, `decisionOn = "2026-05-15"` | `"Ghi nhận khen thưởng thành công"` | Đạt |
| UT_UC1.6_10 | – (RB4 cross-field) | TC_UC1.6_10 | `HS_CB001` (`hiredOn = 2020-09-01`), `decisionOn = "2020-08-31"` | Lỗi "Ngày quyết định không được trước ngày tuyển dụng của nhân sự" | **Không đạt** – `promise resolved ...` |
| UT_UC1.6_11 | – (RB5 cross-field) | TC_UC1.6_21 | `HS_CB001`, `rewardType = "Khen thưởng tinh thần"`, `rewardAmount = "500000"` | Lỗi "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0" | **Không đạt** – `promise resolved ...` |

**d) Mã kiểm thử**

```ts
describe("createEvaluation – UC 1.6 Ghi nhận đánh giá cho nhân sự", () => {
  test("UT_UC1.6_01 Test_CreateEvaluation_KhenThuongHopLe_LuuVaGhiLog", async () => {
    // Dữ liệu: TC_UC1.6_23
    givenEvaluationData();
    const res = await createEvaluation(HS_CB001.id, STD_REWARD, ACTOR);
    expect(res).toEqual({ id: "ev-new", evalType: "REWARD", message: "Ghi nhận khen thưởng thành công" });
    expect(db.insertAuditLog).toHaveBeenCalledWith(ACTOR, "CREATE", "ev-new");
  });

  test("UT_UC1.6_02 Test_CreateEvaluation_KyLuatHopLe_KhongTraTrungSoQD", async () => {
    // Dữ liệu: TC_UC1.6_14
    givenEvaluationData();
    const res = await createEvaluation(HS_CB001.id, {
      evalType: "DISCIPLINE", disciplineName: "Vi phạm quy chế", reason: "Đi muộn nhiều lần", decisionOn: "2026-05-15",
    }, ACTOR);
    expect(res).toEqual({ id: "ev-new", evalType: "DISCIPLINE", message: "Ghi nhận kỷ luật thành công" });
    expect(db.findEvaluationByDecision).not.toHaveBeenCalled();
  });

  test("UT_UC1.6_03 Test_CreateEvaluation_NhanSuKhongTonTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.6_02
    givenEvaluationData();
    await expect(createEvaluation("e-999", STD_REWARD, ACTOR)).rejects.toThrow("Không tìm thấy nhân sự");
    expect(db.insertEvaluation).not.toHaveBeenCalled();
  });

  test("UT_UC1.6_04 Test_CreateEvaluation_NhanSuDaThoiViec_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.6_03
    givenEvaluationData();
    await expect(createEvaluation(HS_NGHI.id, STD_REWARD, ACTOR))
      .rejects.toThrow("Không thể ghi nhận đánh giá cho nhân sự đã thôi việc.");
  });

  test("UT_UC1.6_05 Test_CreateEvaluation_KhenThuongThieuSoQD_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.6_17
    givenEvaluationData();
    await expect(createEvaluation(HS_CB001.id, { ...STD_REWARD, decisionNo: "" }, ACTOR))
      .rejects.toThrow("Thiếu thông tin khen thưởng bắt buộc");
  });

  test("UT_UC1.6_06 Test_CreateEvaluation_KyLuatThieuLyDo_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.6_12
    givenEvaluationData();
    await expect(createEvaluation(HS_CB001.id, {
      evalType: "DISCIPLINE", disciplineName: "Vi phạm quy chế", reason: "", decisionOn: "2026-05-15",
    }, ACTOR)).rejects.toThrow("Thiếu thông tin kỷ luật bắt buộc");
  });

  test("UT_UC1.6_07 Test_CreateEvaluation_NgayQDSauHomNay_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.6_11
    givenEvaluationData();
    await expect(createEvaluation(HS_CB001.id, { ...STD_REWARD, decisionOn: "2026-10-10" }, ACTOR))
      .rejects.toThrow("Ngày quyết định không được sau ngày hiện tại");
  });

  test("UT_UC1.6_08 Test_CreateEvaluation_TrungSoQDCungNam_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.6_22
    givenEvaluationData();
    await expect(createEvaluation(HS_CB001.id, { ...STD_REWARD, decisionNo: "099/QĐ-KT-2026" }, ACTOR))
      .rejects.toThrow('Số quyết định "099/QĐ-KT-2026" đã tồn tại trong năm 2026.');
  });

  test("UT_UC1.6_09 Test_CreateEvaluation_TrungSoQDKhacNam_VanHopLe", async () => {
    // Dữ liệu: TC_UC1.6_36
    givenEvaluationData();
    const res = await createEvaluation(HS_CB001.id, { ...STD_REWARD, decisionNo: "010/QĐ-KT-2025", decisionOn: "2026-05-15" }, ACTOR);
    expect(res.message).toBe("Ghi nhận khen thưởng thành công");
  });

  // 2 ca dưới thiết kế theo đặc tả semantic cross-field UC 1.6 (phát hiện BUG_UC1.6_01, BUG_UC1.6_02)
  test("UT_UC1.6_10 Test_CreateEvaluation_NgayQDTruocNgayTuyenDung_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.6_10
    givenEvaluationData();
    await expect(createEvaluation(HS_CB001.id, { ...STD_REWARD, decisionOn: "2020-08-31" }, ACTOR),
      "đặc tả RB4: ngày quyết định không được trước ngày tuyển dụng của nhân sự")
      .rejects.toThrow("Ngày quyết định không được trước ngày tuyển dụng của nhân sự");
  });

  test("UT_UC1.6_11 Test_CreateEvaluation_KhenThuongTinhThanCoTien_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.6_21
    givenEvaluationData();
    await expect(createEvaluation(HS_CB001.id, { ...STD_REWARD, rewardType: "Khen thưởng tinh thần", rewardAmount: "500000" }, ACTOR),
      "đặc tả RB5: khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0")
      .rejects.toThrow("Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0");
  });
});
```

**e) Giải thích mã kiểm thử**

- **Arrange:** `givenEvaluationData()` cấu hình `db.today()` trả `"2026-10-09"`, `db.findEmployeeById` trả `HS_CB001` hoặc `HS_NGHI`, `db.findEvaluationByDecision` trả bản ghi trùng khi gặp số quyết định `"099/QĐ-KT-2026"` trong năm `"2026"`.
- **Act:** gọi `createEvaluation(employeeId, data, ACTOR)` ứng với dữ liệu hộp đen từng ca.
- **Assert:** ca hợp lệ kiểm tra kết quả trả về và lời gọi `db.insertAuditLog(ACTOR, "CREATE", "ev-new")` (hoặc `not.toHaveBeenCalled()` với `findEvaluationByDecision` ở kỷ luật); ca lỗi kiểm tra `rejects.toThrow(...)` đúng thông báo đặc tả; `UT_UC1.6_10` và `UT_UC1.6_11` kiểm tra 2 ràng buộc chéo ngữ nghĩa RB4, RB5 nên phát hiện lỗi thiếu kiểm tra trong mã.

#### Kiểm thử tự động

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.6-ghi-nhan-danh-gia.spec.ts`. Trong 56 ca hộp đen đã thiết kế: **42 đạt / 14 không đạt / 0 chưa có kết quả** trong báo cáo chạy (tỷ lệ đạt 75,0%).

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.6_01 | Mã nhân sự để trống | Mã nhân sự: *(trống)* | Báo "Vui lòng nhập mã nhân sự"; không mở biểu mẫu chi tiết. | `TC_UC1.6_01` (mục b) |
| TC_UC1.6_02 | Mã nhân sự không tồn tại | Mã nhân sự: `CB999999` | Báo "Không tìm thấy nhân sự"; không mở biểu mẫu chi tiết. | `TC_UC1.6_02` (mục b) |
| TC_UC1.6_03 | Nhân sự đã thôi việc | Mã nhân sự: `CB2025108` | Báo "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc."; không mở biểu mẫu chi tiết. | `TC_UC1.6_03` (mục b) |
| TC_UC1.6_04 | Nhấn "Hủy" trên biểu mẫu | Bộ chuẩn Khen thưởng | Đóng hộp thoại; không thêm bản đánh giá nào cho `CB2026001`. | `TC_UC1.6_04` (mục b) |
| TC_UC1.6_05 | Tên khen thưởng để trống | Tên khen thưởng: *(trống)* | Báo "Tên khen thưởng không được để trống"; không lưu. | `TC_UC1.6_05` (mục b) |
| TC_UC1.6_06 | Tên khen thưởng chỉ gồm khoảng trắng | Tên khen thưởng: `"   "` | Báo "Tên khen thưởng không được để trống"; không lưu. | `TC_UC1.6_06` (mục b) |
| TC_UC1.6_07 | Tên khen thưởng 256 ký tự (max+) | Tên khen thưởng: `T×256` | Báo "Tên đánh giá không được vượt quá 255 ký tự"; không lưu. | `TC_UC1.6_07` (mục b) |
| TC_UC1.6_08 | Ngày quyết định để trống | Ngày quyết định: *(trống)* | Báo "Ngày quyết định không được để trống"; không lưu. | `TC_UC1.6_08` (mục b) |
| TC_UC1.6_09 | Ngày quyết định không có thật | Ngày quyết định: `31/02/2026` | Báo "Ngày quyết định không hợp lệ"; không lưu. | `TC_UC1.6_09` (mục b) |
| TC_UC1.6_10 | Ngày QĐ trước ngày tuyển dụng (min-) | Ngày quyết định: `31/08/2020` (tuyển dụng `01/09/2020`) | Báo "Ngày quyết định không được trước ngày tuyển dụng của nhân sự"; không lưu. | `TC_UC1.6_10` (mục b) |
| TC_UC1.6_11 | Ngày QĐ sau hôm nay (max+) | Ngày quyết định: `10/10/2026` (hôm nay `09/10/2026`) | Báo "Ngày quyết định không được sau ngày hiện tại"; không lưu. | `TC_UC1.6_11` (mục b) |
| TC_UC1.6_12 | Kỷ luật thiếu Lý do | Loại: `Kỷ luật hành chính`, Tên: `Vi phạm quy chế`, Ngày: `15/05/2026`, Lý do: *(trống)*, Hình thức: `Khiển trách` | Báo "Lý do không được để trống"; không lưu. | `TC_UC1.6_12` (mục b) |
| TC_UC1.6_13 | Kỷ luật thiếu Hình thức xử lý | Lý do: `Đi muộn nhiều lần`, Hình thức xử lý: *(trống)* | Báo "Hình thức xử lý không được để trống"; không lưu. | `TC_UC1.6_13` (mục b) |
| TC_UC1.6_14 | Ghi nhận kỷ luật thành công | Loại: `Kỷ luật hành chính`, Tên: `Vi phạm quy chế`, Ngày: `15/05/2026`, Lý do: `Đi muộn nhiều lần`, Hình thức: `Khiển trách`, Hiển thị: Sai/Sai | Báo "Ghi nhận kỷ luật thành công"; lưu bản ghi kỷ luật (các cột khen thưởng trống, `visibleToEmployee = false`, `visibleToTckt = false`), ghi lịch sử. | `TC_UC1.6_14` (mục b) |
| TC_UC1.6_15 | Khen thưởng thiếu Loại khen thưởng | Loại khen thưởng: *(trống)* | Báo "Loại khen thưởng không được để trống"; không lưu. | `TC_UC1.6_15` (mục b) |
| TC_UC1.6_16 | Khen thưởng thiếu Nội dung | Nội dung: *(trống)* | Báo "Nội dung không được để trống"; không lưu. | `TC_UC1.6_16` (mục b) |
| TC_UC1.6_17 | Số quyết định để trống | Số quyết định: *(trống)* | Báo "Số quyết định không được để trống"; không lưu. | `TC_UC1.6_17` (mục b) |
| TC_UC1.6_18 | Số quyết định 51 ký tự (max+) | Số quyết định: `1020/QĐ-ĐHTL-TCCB-KT-2026` + `X×26` | Báo "Số quyết định không được vượt quá 50 ký tự"; không lưu. | `TC_UC1.6_18` (mục b) |
| TC_UC1.6_19 | Số tiền thưởng quá 2 chữ số thập phân | Số tiền thưởng: `1000.123` | Báo "Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân"; không lưu. | `TC_UC1.6_19` (mục b) |
| TC_UC1.6_20 | Số tiền thưởng âm (min-) | Số tiền thưởng: `-0.01` | Báo "Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân"; không lưu. | `TC_UC1.6_20` (mục b) |
| TC_UC1.6_21 | Khen thưởng tinh thần nhưng nhập tiền > 0 | Loại: `Khen thưởng tinh thần`, Số tiền thưởng: `500000` | Báo "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; không lưu. | `TC_UC1.6_21` (mục b) |
| TC_UC1.6_22 | Trùng Số QĐ cùng nhân sự cùng năm | Mã NS: `CB2026001`, Ngày QĐ: `15/05/2026`, Số QĐ: `099/QĐ-KT-2026` | Báo `Số quyết định "099/QĐ-KT-2026" đã tồn tại trong năm 2026. Vui lòng sử dụng số quyết định khác.`; không lưu. | `TC_UC1.6_22` (mục b) |
| TC_UC1.6_23 | Khen thưởng thành công – danh nghĩa | Bộ chuẩn Khen thưởng | Báo "Ghi nhận khen thưởng thành công"; bản ghi hiện trên hồ sơ `CB2026001` (đủ Tên 128, Số QĐ `1020/QĐ-ĐHTL-TCCB-KT-2026` 25 ký tự, Tiền `1500000.50`), ghi lịch sử `CREATE`. | `TC_UC1.6_23` (mục b) |
| TC_UC1.6_24 | Tên khen thưởng 1 ký tự (min) | Tên khen thưởng: `A` | Như TC_UC1.6_23 (lưu Tên `A`). | `TC_UC1.6_24` (mục b) |
| TC_UC1.6_25 | Tên khen thưởng 2 ký tự (min+) | Tên khen thưởng: `AB` | Như TC_UC1.6_23 (lưu Tên `AB`). | `TC_UC1.6_25` (mục b) |
| TC_UC1.6_26 | Tên khen thưởng 254 ký tự (max-) | Tên khen thưởng: `T×254` | Như TC_UC1.6_23 (lưu đủ 254 ký tự). | `TC_UC1.6_26` (mục b) |
| TC_UC1.6_27 | Tên khen thưởng 255 ký tự (max) | Tên khen thưởng: `T×255` | Như TC_UC1.6_23 (lưu đủ 255 ký tự). | `TC_UC1.6_27` (mục b) |
| TC_UC1.6_28 | Ngày QĐ đúng ngày tuyển dụng (min) | Ngày quyết định: `01/09/2020`, Số QĐ: `102/QĐ-KT-2020` | Như TC_UC1.6_23 (lưu ngày `01/09/2020`). | `TC_UC1.6_28` (mục b) |
| TC_UC1.6_29 | Ngày QĐ sau ngày tuyển dụng 1 ngày (min+) | Ngày quyết định: `02/09/2020`, Số QĐ: `103/QĐ-KT-2020` | Như TC_UC1.6_23 (lưu ngày `02/09/2020`). | `TC_UC1.6_29` (mục b) |
| TC_UC1.6_30 | Ngày QĐ hôm qua (max-) | Ngày quyết định: `08/10/2026` | Như TC_UC1.6_23 (lưu ngày `08/10/2026`). | `TC_UC1.6_30` (mục b) |
| TC_UC1.6_31 | Ngày QĐ hôm nay (max) | Ngày quyết định: `09/10/2026` | Như TC_UC1.6_23 (lưu ngày `09/10/2026`). | `TC_UC1.6_31` (mục b) |
| TC_UC1.6_32 | Số QĐ 1 ký tự (min) | Số quyết định: `1` | Như TC_UC1.6_23 (lưu Số QĐ `1`). | `TC_UC1.6_32` (mục b) |
| TC_UC1.6_33 | Số QĐ 2 ký tự (min+) | Số quyết định: `12` | Như TC_UC1.6_23 (lưu Số QĐ `12`). | `TC_UC1.6_33` (mục b) |
| TC_UC1.6_34 | Số QĐ 49 ký tự (max-) | Số quyết định: `1020/QĐ-ĐHTL-TCCB-KT-2026` + `X×24` | Như TC_UC1.6_23 (lưu đủ 49 ký tự). | `TC_UC1.6_34` (mục b) |
| TC_UC1.6_35 | Số QĐ 50 ký tự (max) | Số quyết định: `1020/QĐ-ĐHTL-TCCB-KT-2026` + `X×25` | Như TC_UC1.6_23 (lưu đủ 50 ký tự). | `TC_UC1.6_35` (mục b) |
| TC_UC1.6_36 | Trùng Số QĐ cũ cùng nhân sự nhưng khác năm | Mã NS: `CB2026001`, Ngày QĐ: `15/05/2026`, Số QĐ: `010/QĐ-KT-2025` | Lưu thành công vì khác năm (`2026 ≠ 2025`). | `TC_UC1.6_36` (mục b) |
| TC_UC1.6_37 | Trùng Số QĐ cùng năm nhưng khác nhân sự | Mã NS: `CB2026001`, Ngày QĐ: `15/05/2026`, Số QĐ: `200/QĐ-KT-2026` | Lưu thành công vì khác nhân sự (`CB2026001 ≠ CB2026002`). | `TC_UC1.6_37` (mục b) |
| TC_UC1.6_38 | Số tiền thưởng để trống | Số tiền thưởng: *(trống)* | Như TC_UC1.6_23 (cột Số tiền thưởng lưu rỗng). | `TC_UC1.6_38` (mục b) |
| TC_UC1.6_39 | Số tiền thưởng bằng 0 (min) | Số tiền thưởng: `0` | Như TC_UC1.6_23 (lưu `0`). | `TC_UC1.6_39` (mục b) |
| TC_UC1.6_40 | Số tiền thưởng bằng 0.01 (min+) | Số tiền thưởng: `0.01` | Như TC_UC1.6_23 (lưu `0.01`). | `TC_UC1.6_40` (mục b) |
| TC_UC1.6_41 | Khen thưởng tinh thần không nhập tiền | Loại: `Khen thưởng tinh thần`, Số tiền thưởng: *(trống)* | Lưu thành công bản ghi khen thưởng tinh thần. | `TC_UC1.6_41` (mục b) |
| TC_UC1.6_42 | Nhấn "Hủy" ở bước tra cứu | Mã nhân sự: `CB2026001`, Loại: `Khen thưởng` | Đóng hộp thoại; không mở biểu mẫu chi tiết; không thêm bản đánh giá nào cho `CB2026001`. | `TC_UC1.6_42` (mục b) |
| TC_UC1.6_43 | Kỷ luật – Tên kỷ luật để trống | Tên kỷ luật: *(trống)* | Báo "Tên kỷ luật không được để trống"; không lưu. | `TC_UC1.6_43` (mục b) |
| TC_UC1.6_44 | Kỷ luật – Ngày QĐ sau hôm nay (max+) | Ngày quyết định: `10/10/2026` (hôm nay `09/10/2026`) | Báo "Ngày quyết định không được sau ngày hiện tại"; không lưu. | `TC_UC1.6_44` (mục b) |
| TC_UC1.6_45 | Kỷ luật thiếu Loại kỷ luật | Loại kỷ luật: *(trống)* | Báo "Loại kỷ luật không được để trống"; không lưu. | `TC_UC1.6_45` (mục b) |
| TC_UC1.6_46 | Hình thức xử lý 256 ký tự (max+) | Hình thức xử lý: `H×256` | Báo "Hình thức xử lý không được vượt quá 255 ký tự"; không lưu. | `TC_UC1.6_46` (mục b) |
| TC_UC1.6_47 | Hình thức xử lý 1 ký tự (min) | Hình thức xử lý: `K` | Báo "Ghi nhận kỷ luật thành công"; lưu Hình thức xử lý `K`, ghi lịch sử. | `TC_UC1.6_47` (mục b) |
| TC_UC1.6_48 | Hình thức xử lý 2 ký tự (min+) | Hình thức xử lý: `KT` | Như TC_UC1.6_47 (lưu `KT`). | `TC_UC1.6_48` (mục b) |
| TC_UC1.6_49 | Hình thức xử lý 254 ký tự (max-) | Hình thức xử lý: `H×254` | Như TC_UC1.6_47 (lưu đủ 254 ký tự). | `TC_UC1.6_49` (mục b) |
| TC_UC1.6_50 | Hình thức xử lý 255 ký tự (max) | Hình thức xử lý: `H×255` | Như TC_UC1.6_47 (lưu đủ 255 ký tự, không bị cắt). | `TC_UC1.6_50` (mục b) |
| TC_UC1.6_51 | Số quyết định chỉ gồm khoảng trắng | Số quyết định: `"   "` (3 khoảng trắng) | Báo "Số quyết định không được để trống"; không lưu. | `TC_UC1.6_51` (mục b) |
| TC_UC1.6_52 | Số tiền thưởng không phải là số | Số tiền thưởng: `abc` | Báo "Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân"; không lưu. | `TC_UC1.6_52` (mục b) |
| TC_UC1.6_53 | Khen thưởng tinh thần, tiền 0.01 (biên RB5) | Loại: `Khen thưởng tinh thần`, Số tiền thưởng: `0.01` | Báo "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; không lưu. | `TC_UC1.6_53` (mục b) |
| TC_UC1.6_54 | Ngày QĐ 29/02 năm không nhuận | Ngày quyết định: `29/02/2026` | Báo "Ngày quyết định không hợp lệ"; không lưu. | `TC_UC1.6_54` (mục b) |
| TC_UC1.6_55 | Ngày QĐ 29/02 năm nhuận | Ngày quyết định: `29/02/2024` | Như TC_UC1.6_23 (lưu ngày `29/02/2024`; Số QĐ `1020/QĐ-ĐHTL-TCCB-KT-2026` chưa có trong năm 2024 nên không trùng). | `TC_UC1.6_55` (mục b) |
| TC_UC1.6_56 | Khen thưởng tinh thần, tiền 0 (biên RB5) | Loại: `Khen thưởng tinh thần`, Số tiền thưởng: `0` | Lưu thành công bản ghi khen thưởng tinh thần với tiền thưởng `0`. | `TC_UC1.6_56` (mục b) |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.6: GHI NHẬN ĐÁNH GIÁ CHO NHÂN SỰ (Nguyễn Hồng Phúc)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.6_01 … TC_UC1.6_56.
import type { Page } from "@playwright/test";
import { sql } from "./support/db";
import { expect, expectMessage, expectMessageSoft, isoDate, loginTccb, test, typeDate } from "./support/fixtures";

type RewardData = {
  staffCode?: string;
  rewardType: string;
  rewardName: string;
  decisionOn: string;
  decisionNo: string;
  content: string;
  rewardAmount: string;
  visibleToEmployee?: boolean;
  visibleToTckt?: boolean;
};

const STD_REWARD: RewardData = {
  staffCode: "CB2026001",
  rewardType: "Khen thưởng vật chất",
  rewardName: "T".repeat(128),
  decisionOn: "15/05/2026",
  decisionNo: "1020/QĐ-ĐHTL-TCCB-KT-2026",
  content: "Hoàn thành xuất sắc nhiệm vụ năm học",
  rewardAmount: "1500000.50",
  visibleToEmployee: true,
  visibleToTckt: true,
};

const MSG = {
  staffEmpty: "Vui lòng nhập mã nhân sự",
  staffNotFound: "Không tìm thấy nhân sự",
  staffTerminated: "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc.",
  rewardNameEmpty: "Tên khen thưởng không được để trống",
  evalNameMax: "Tên đánh giá không được vượt quá 255 ký tự",
  decisionOnEmpty: "Ngày quyết định không được để trống",
  decisionOnInvalid: "Ngày quyết định không hợp lệ",
  decisionOnBeforeHired: "Ngày quyết định không được trước ngày tuyển dụng của nhân sự",
  decisionOnFuture: "Ngày quyết định không được sau ngày hiện tại",
  reasonEmpty: "Lý do không được để trống",
  actionFormEmpty: "Hình thức xử lý không được để trống",
  disciplineSuccess: "Ghi nhận kỷ luật thành công",
  rewardTypeEmpty: "Loại khen thưởng không được để trống",
  contentEmpty: "Nội dung không được để trống",
  decisionNoEmpty: "Số quyết định không được để trống",
  decisionNoMax: "Số quyết định không được vượt quá 50 ký tự",
  amountInvalid: "Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân",
  spiritualHasAmount: "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0",
  rewardSuccess: "Ghi nhận khen thưởng thành công",
};

async function evalCount(staffCode: string) {
  const [r] = await sql(
    `select count(*)::int n from employee_evaluations ev join employees e on e.id = ev.employee_id where e.staff_code = $1`,
    [staffCode],
  );
  return r.n as number;
}

async function latestEval(staffCode: string) {
  const [r] = await sql(
    `select ev.id, ev.eval_type, ev.reward_type, ev.reward_name, ev.decision_on::text decision_on,
            ev.decision_no, ev.content, ev.reward_amount::text reward_amount,
            ev.discipline_name, ev.reason, ev.action_form, ev.visible_to_employee, ev.visible_to_tckt
       from employee_evaluations ev join employees e on e.id = ev.employee_id
      where e.staff_code = $1 order by ev.created_at desc limit 1`,
    [staffCode],
  );
  return r ?? null;
}

async function seedEvaluationFixtures() {
  await sql(`delete from employee_evaluations where decision_no like '102/QĐ%' or decision_no like '1020/QĐ%' or decision_no like '010/QĐ%' or decision_no in ('1', '12') or reward_name in ('A', 'AB')`);
  // Bảo đảm CB2026001 có sẵn bản ghi QĐ 099/QĐ-KT-2026 (năm 2026) và 010/QĐ-KT-2025 (năm 2025) để kiểm tra trùng số QĐ
  await sql(
    `insert into employee_evaluations (employee_id, eval_type, reward_type, reward_name, decision_on, decision_no, content)
     select e.id, 'REWARD', 'Khen thưởng vật chất', 'Mẫu trùng năm 2026', '2026-02-01', '099/QĐ-KT-2026', 'Dữ liệu kiểm thử'
       from employees e where e.staff_code = 'CB2026001'
        and not exists (select 1 from employee_evaluations x where x.employee_id = e.id and x.decision_no = '099/QĐ-KT-2026')`,
  );
}

test.describe("UC 1.6 – Ghi nhận đánh giá cho nhân sự", () => {
  test.beforeEach(async ({ page }) => {
    await seedEvaluationFixtures();
    await loginTccb(page);
    await page.goto("/employees");
    await page.getByRole("button", { name: "Thêm đánh giá" }).click();
  });

  async function lookupStaff(page: Page, staffCode: string, evalType: "REWARD" | "DISCIPLINE" = "REWARD") {
    const dlg = page.getByRole("dialog", { name: "Thêm đánh giá khen thưởng / kỷ luật" });
    await dlg.locator("#evaluation-staff-code").fill(staffCode);
    await dlg.getByRole("radio", { name: evalType === "REWARD" ? "Khen thưởng" : "Kỷ luật" }).click();
    await dlg.getByRole("button", { name: "Tiếp tục" }).click();
  }

  async function fillReward(page: Page, d: RewardData) {
    const dlg = page.getByRole("dialog", { name: "Thêm khen thưởng" });
    await dlg.getByPlaceholder("Nhập loại khen thưởng").fill(d.rewardType);
    await dlg.getByPlaceholder("Nhập tên khen thưởng").fill(d.rewardName);
    await typeDate(dlg.locator('input[type="date"]'), d.decisionOn);
    await dlg.getByPlaceholder("Nhập số quyết định").fill(d.decisionNo);
    await dlg.getByPlaceholder("Nhập nội dung khen thưởng").fill(d.content);
    await dlg.getByPlaceholder("VD: 1000000 hoặc 1000000.00").fill(d.rewardAmount);
    return dlg;
  }

  async function submitRewardAndExpectError(page: Page, patch: Partial<RewardData>, msg: string) {
    const d = { ...STD_REWARD, ...patch };
    const before = await evalCount(d.staffCode ?? "CB2026001");
    await lookupStaff(page, d.staffCode ?? "CB2026001", "REWARD");
    const dlg = await fillReward(page, d);
    await dlg.getByRole("button", { name: "Lưu" }).click();
    await expectMessageSoft(page, msg);
    expect(await evalCount(d.staffCode ?? "CB2026001")).toBe(before);
  }

  test("TC_UC1.6_01 – Mã nhân sự để trống", async ({ page }) => {
    await lookupStaff(page, "");
    await expectMessage(page, MSG.staffEmpty);
    await expect(page.getByRole("dialog", { name: "Thêm khen thưởng" })).toHaveCount(0);
  });

  test("TC_UC1.6_02 – Mã nhân sự không tồn tại", async ({ page }) => {
    await lookupStaff(page, "CB999999");
    await expectMessage(page, MSG.staffNotFound);
    await expect(page.getByRole("dialog", { name: "Thêm khen thưởng" })).toHaveCount(0);
  });

  test("TC_UC1.6_03 – Nhân sự đã thôi việc", async ({ page }) => {
    await lookupStaff(page, "CB2025108");
    await expectMessage(page, MSG.staffTerminated);
    await expect(page.getByRole("dialog", { name: "Thêm khen thưởng" })).toHaveCount(0);
  });

  test("TC_UC1.6_04 – Nhấn Hủy trên biểu mẫu", async ({ page }) => {
    const before = await evalCount("CB2026001");
    await lookupStaff(page, "CB2026001", "REWARD");
    const dlg = await fillReward(page, STD_REWARD);
    await dlg.getByRole("button", { name: "Hủy" }).click();
    await expect(dlg).toHaveCount(0);
    expect(await evalCount("CB2026001")).toBe(before);
  });

  test("TC_UC1.6_05 – Tên khen thưởng để trống", async ({ page }) => submitRewardAndExpectError(page, { rewardName: "" }, MSG.rewardNameEmpty));
  test("TC_UC1.6_06 – Tên khen thưởng chỉ gồm khoảng trắng", async ({ page }) => submitRewardAndExpectError(page, { rewardName: "   " }, MSG.rewardNameEmpty));
  test("TC_UC1.6_07 – Tên khen thưởng 256 ký tự (max+)", async ({ page }) => submitRewardAndExpectError(page, { rewardName: "T".repeat(256) }, MSG.evalNameMax));
  test("TC_UC1.6_08 – Ngày quyết định để trống", async ({ page }) => submitRewardAndExpectError(page, { decisionOn: "" }, MSG.decisionOnEmpty));
  test("TC_UC1.6_09 – Ngày quyết định không có thật (31/02/2026)", async ({ page }) => submitRewardAndExpectError(page, { decisionOn: "31/02/2026" }, MSG.decisionOnInvalid));
  test("TC_UC1.6_10 – Ngày QĐ trước ngày tuyển dụng (min-)", async ({ page }) => submitRewardAndExpectError(page, { decisionOn: "31/08/2020" }, MSG.decisionOnBeforeHired));
  test("TC_UC1.6_11 – Ngày QĐ sau hôm nay (max+)", async ({ page }) => submitRewardAndExpectError(page, { decisionOn: "10/10/2026" }, MSG.decisionOnFuture));

  test("TC_UC1.6_12 – Kỷ luật thiếu Lý do", async ({ page }) => {
    const before = await evalCount("CB2026001");
    await lookupStaff(page, "CB2026001", "DISCIPLINE");
    const dlg = page.getByRole("dialog", { name: "Thêm kỷ luật" });
    await dlg.getByPlaceholder("Nhập loại kỷ luật").fill("Kỷ luật hành chính");
    await dlg.getByPlaceholder("Nhập tên kỷ luật").fill("Vi phạm quy chế");
    await typeDate(dlg.locator('input[type="date"]'), "15/05/2026");
    await dlg.getByPlaceholder("Nhập hình thức xử lý").fill("Khiển trách");
    await dlg.getByRole("button", { name: "Lưu" }).click();
    await expectMessageSoft(page, MSG.reasonEmpty);
    expect(await evalCount("CB2026001")).toBe(before);
  });

  test("TC_UC1.6_13 – Kỷ luật thiếu Hình thức xử lý", async ({ page }) => {
    const before = await evalCount("CB2026001");
    await lookupStaff(page, "CB2026001", "DISCIPLINE");
    const dlg = page.getByRole("dialog", { name: "Thêm kỷ luật" });
    await dlg.getByPlaceholder("Nhập loại kỷ luật").fill("Kỷ luật hành chính");
    await dlg.getByPlaceholder("Nhập tên kỷ luật").fill("Vi phạm quy chế");
    await typeDate(dlg.locator('input[type="date"]'), "15/05/2026");
    await dlg.getByPlaceholder("Nhập lý do kỷ luật").fill("Đi muộn nhiều lần");
    await dlg.getByRole("button", { name: "Lưu" }).click();
    await expectMessageSoft(page, MSG.actionFormEmpty);
    expect(await evalCount("CB2026001")).toBe(before);
  });

  test("TC_UC1.6_14 – Ghi nhận kỷ luật thành công", async ({ page }) => {
    await lookupStaff(page, "CB2026001", "DISCIPLINE");
    const dlg = page.getByRole("dialog", { name: "Thêm kỷ luật" });
    await dlg.getByPlaceholder("Nhập loại kỷ luật").fill("Kỷ luật hành chính");
    await dlg.getByPlaceholder("Nhập tên kỷ luật").fill("Vi phạm quy chế");
    await typeDate(dlg.locator('input[type="date"]'), "15/05/2026");
    await dlg.getByPlaceholder("Nhập lý do kỷ luật").fill("Đi muộn nhiều lần");
    await dlg.getByPlaceholder("Nhập hình thức xử lý").fill("Khiển trách");
    await dlg.getByLabel("Hiển thị với Cán bộ/Giảng viên").uncheck();
    await dlg.getByLabel("Hiển thị với Phòng TCKT").uncheck();
    await dlg.getByRole("button", { name: "Lưu" }).click();
    await expectMessageSoft(page, MSG.disciplineSuccess);
    const row = await latestEval("CB2026001");
    expect(row?.eval_type).toBe("DISCIPLINE");
    expect(row?.visible_to_employee).toBe(false);
    expect(row?.visible_to_tckt).toBe(false);
  });

  test("TC_UC1.6_15 – Khen thưởng thiếu Loại khen thưởng", async ({ page }) => submitRewardAndExpectError(page, { rewardType: "" }, MSG.rewardTypeEmpty));
  test("TC_UC1.6_16 – Khen thưởng thiếu Nội dung", async ({ page }) => submitRewardAndExpectError(page, { content: "" }, MSG.contentEmpty));
  test("TC_UC1.6_17 – Số quyết định để trống", async ({ page }) => submitRewardAndExpectError(page, { decisionNo: "" }, MSG.decisionNoEmpty));
  test("TC_UC1.6_18 – Số quyết định 51 ký tự (max+)", async ({ page }) => submitRewardAndExpectError(page, { decisionNo: "1020/QĐ-ĐHTL-TCCB-KT-2026" + "X".repeat(26) }, MSG.decisionNoMax));
  test("TC_UC1.6_19 – Số tiền thưởng quá 2 chữ số thập phân", async ({ page }) => submitRewardAndExpectError(page, { rewardAmount: "1000.123" }, MSG.amountInvalid));
  test("TC_UC1.6_20 – Số tiền thưởng âm (min-)", async ({ page }) => submitRewardAndExpectError(page, { rewardAmount: "-0.01" }, MSG.amountInvalid));
  test("TC_UC1.6_21 – Khen thưởng tinh thần nhưng nhập tiền > 0", async ({ page }) => submitRewardAndExpectError(page, { rewardType: "Khen thưởng tinh thần", rewardAmount: "500000" }, MSG.spiritualHasAmount));

  test("TC_UC1.6_22 – Trùng Số QĐ cùng nhân sự cùng năm", async ({ page }) =>
    submitRewardAndExpectError(
      page,
      { decisionNo: "099/QĐ-KT-2026" },
      'Số quyết định "099/QĐ-KT-2026" đã tồn tại trong năm 2026. Vui lòng sử dụng số quyết định khác.',
    ));

  const successRewards: Array<[string, string, Partial<RewardData>]> = [
    ["TC_UC1.6_23", "Khen thưởng thành công – danh nghĩa", {}],
    ["TC_UC1.6_24", "Tên khen thưởng 1 ký tự (min)", { rewardName: "A" }],
    ["TC_UC1.6_25", "Tên khen thưởng 2 ký tự (min+)", { rewardName: "AB" }],
    ["TC_UC1.6_26", "Tên khen thưởng 254 ký tự (max-)", { rewardName: "T".repeat(254) }],
    ["TC_UC1.6_27", "Tên khen thưởng 255 ký tự (max)", { rewardName: "T".repeat(255) }],
    ["TC_UC1.6_28", "Ngày QĐ đúng ngày tuyển dụng (min)", { decisionOn: "01/09/2020", decisionNo: "102/QĐ-KT-2020" }],
    ["TC_UC1.6_29", "Ngày QĐ sau ngày tuyển dụng 1 ngày (min+)", { decisionOn: "02/09/2020", decisionNo: "103/QĐ-KT-2020" }],
    ["TC_UC1.6_30", "Ngày QĐ hôm qua (max-)", { decisionOn: "08/10/2026" }],
    ["TC_UC1.6_31", "Ngày QĐ hôm nay (max)", { decisionOn: "09/10/2026" }],
    ["TC_UC1.6_32", "Số QĐ 1 ký tự (min)", { decisionNo: "1" }],
    ["TC_UC1.6_33", "Số QĐ 2 ký tự (min+)", { decisionNo: "12" }],
    ["TC_UC1.6_34", "Số QĐ 49 ký tự (max-)", { decisionNo: "1020/QĐ-ĐHTL-TCCB-KT-2026" + "X".repeat(24) }],
    ["TC_UC1.6_35", "Số QĐ 50 ký tự (max)", { decisionNo: "1020/QĐ-ĐHTL-TCCB-KT-2026" + "X".repeat(25) }],
    ["TC_UC1.6_36", "Trùng Số QĐ cũ cùng nhân sự nhưng khác năm", { decisionNo: "010/QĐ-KT-2025", decisionOn: "15/05/2026" }],
    ["TC_UC1.6_37", "Trùng Số QĐ cùng năm nhưng khác nhân sự", { decisionNo: "200/QĐ-KT-2026" }],
    ["TC_UC1.6_38", "Số tiền thưởng để trống", { rewardAmount: "" }],
    ["TC_UC1.6_39", "Số tiền thưởng bằng 0 (min)", { rewardAmount: "0" }],
    ["TC_UC1.6_40", "Số tiền thưởng bằng 0.01 (min+)", { rewardAmount: "0.01" }],
    ["TC_UC1.6_41", "Khen thưởng tinh thần không nhập tiền", { rewardType: "Khen thưởng tinh thần", rewardAmount: "" }],
  ];

  for (const [id, title, patch] of successRewards) {
    test(`${id} – ${title}`, async ({ page }) => {
      const d = { ...STD_REWARD, ...patch };
      await lookupStaff(page, d.staffCode ?? "CB2026001", "REWARD");
      const dlg = await fillReward(page, d);
      await dlg.getByRole("button", { name: "Lưu" }).click();
      await expectMessageSoft(page, MSG.rewardSuccess);
      const row = await latestEval("CB2026001");
      expect(row?.reward_name).toBe(d.rewardName);
      expect(row?.decision_no).toBe(d.decisionNo);
      expect(row?.decision_on).toBe(isoDate(d.decisionOn));
    });
  }

  test("TC_UC1.6_42 – Nhấn \"Hủy\" ở bước tra cứu", async ({ page }) => {
    const before = await evalCount("CB2026001");
    const dlg = page.getByRole("dialog", { name: "Thêm đánh giá khen thưởng / kỷ luật" });
    await dlg.locator("#evaluation-staff-code").fill("CB2026001");
    await dlg.getByRole("radio", { name: "Khen thưởng" }).click();
    await dlg.getByRole("button", { name: "Hủy" }).click();
    await expect(dlg).toHaveCount(0);
    await expect(page.getByRole("dialog", { name: "Thêm khen thưởng" })).toHaveCount(0);
    expect(await evalCount("CB2026001")).toBe(before);
  });

  // Bộ chuẩn Kỷ luật (như TC_UC1.6_14)
  const STD_DISCIPLINE = {
    type: "Kỷ luật hành chính",
    name: "Vi phạm quy chế",
    decisionOn: "15/05/2026",
    reason: "Đi muộn nhiều lần",
    actionForm: "Khiển trách",
  };
  type DisciplineData = typeof STD_DISCIPLINE;

  async function submitDiscipline(page: Page, patch: Partial<DisciplineData>) {
    const d = { ...STD_DISCIPLINE, ...patch };
    await lookupStaff(page, "CB2026001", "DISCIPLINE");
    const dlg = page.getByRole("dialog", { name: "Thêm kỷ luật" });
    await dlg.getByPlaceholder("Nhập loại kỷ luật").fill(d.type);
    await dlg.getByPlaceholder("Nhập tên kỷ luật").fill(d.name);
    await typeDate(dlg.locator('input[type="date"]'), d.decisionOn);
    await dlg.getByPlaceholder("Nhập lý do kỷ luật").fill(d.reason);
    await dlg.getByPlaceholder("Nhập hình thức xử lý").fill(d.actionForm);
    await dlg.getByRole("button", { name: "Lưu" }).click();
  }

  async function disciplineRejected(page: Page, patch: Partial<DisciplineData>, msg: string) {
    const before = await evalCount("CB2026001");
    await submitDiscipline(page, patch);
    await expectMessageSoft(page, msg);
    expect(await evalCount("CB2026001")).toBe(before);
  }

  /** Ngày mai (dd/mm/yyyy) – biên max+ của "không sau hôm nay" tính theo ngày chạy. */
  const tomorrow = () => {
    const t = new Date(Date.now() + 86_400_000);
    return `${String(t.getDate()).padStart(2, "0")}/${String(t.getMonth() + 1).padStart(2, "0")}/${t.getFullYear()}`;
  };

  test("TC_UC1.6_43 – Kỷ luật – Tên kỷ luật để trống", async ({ page }) =>
    disciplineRejected(page, { name: "" }, "Tên kỷ luật không được để trống"));
  test("TC_UC1.6_44 – Kỷ luật – Ngày QĐ sau hôm nay (max+)", async ({ page }) =>
    disciplineRejected(page, { decisionOn: tomorrow() }, MSG.decisionOnFuture));
  test("TC_UC1.6_45 – Kỷ luật thiếu Loại kỷ luật", async ({ page }) =>
    disciplineRejected(page, { type: "" }, "Loại kỷ luật không được để trống"));
  test("TC_UC1.6_46 – Hình thức xử lý 256 ký tự (max+)", async ({ page }) =>
    disciplineRejected(page, { actionForm: "H".repeat(256) }, "Hình thức xử lý không được vượt quá 255 ký tự"));

  const successDisciplines: Array<[string, string, string]> = [
    ["TC_UC1.6_47", "Hình thức xử lý 1 ký tự (min)", "K"],
    ["TC_UC1.6_48", "Hình thức xử lý 2 ký tự (min+)", "KT"],
    ["TC_UC1.6_49", "Hình thức xử lý 254 ký tự (max-)", "H".repeat(254)],
    ["TC_UC1.6_50", "Hình thức xử lý 255 ký tự (max)", "H".repeat(255)],
  ];
  for (const [id, title, actionForm] of successDisciplines) {
    test(`${id} – ${title}`, async ({ page }) => {
      const before = await evalCount("CB2026001");
      await submitDiscipline(page, { actionForm });
      await expectMessageSoft(page, MSG.disciplineSuccess);
      expect(await evalCount("CB2026001")).toBe(before + 1);
      const row = await latestEval("CB2026001");
      expect(row?.eval_type).toBe("DISCIPLINE");
      expect(row?.action_form, "lưu đủ, không bị cắt").toBe(actionForm);
    });
  }

  test("TC_UC1.6_51 – Số quyết định chỉ gồm khoảng trắng", async ({ page }) => submitRewardAndExpectError(page, { decisionNo: "   " }, MSG.decisionNoEmpty));
  test("TC_UC1.6_52 – Số tiền thưởng không phải là số", async ({ page }) => submitRewardAndExpectError(page, { rewardAmount: "abc" }, MSG.amountInvalid));
  test("TC_UC1.6_53 – Khen thưởng tinh thần, tiền 0.01 (biên RB5)", async ({ page }) =>
    submitRewardAndExpectError(page, { rewardType: "Khen thưởng tinh thần", rewardAmount: "0.01" }, MSG.spiritualHasAmount));
  test("TC_UC1.6_54 – Ngày QĐ 29/02 năm không nhuận", async ({ page }) => submitRewardAndExpectError(page, { decisionOn: "29/02/2026" }, MSG.decisionOnInvalid));

  const successRewards2: Array<[string, string, Partial<RewardData>]> = [
    ["TC_UC1.6_55", "Ngày QĐ 29/02 năm nhuận", { decisionOn: "29/02/2024" }],
    ["TC_UC1.6_56", "Khen thưởng tinh thần, tiền 0 (biên RB5)", { rewardType: "Khen thưởng tinh thần", rewardAmount: "0" }],
  ];
  for (const [id, title, patch] of successRewards2) {
    test(`${id} – ${title}`, async ({ page }) => {
      const d = { ...STD_REWARD, ...patch };
      await lookupStaff(page, "CB2026001", "REWARD");
      const dlg = await fillReward(page, d);
      await dlg.getByRole("button", { name: "Lưu" }).click();
      await expectMessageSoft(page, MSG.rewardSuccess);
      const row = await latestEval("CB2026001");
      expect(row?.decision_on).toBe(isoDate(d.decisionOn));
      expect(row?.reward_type).toBe(d.rewardType);
      expect(Number(row?.reward_amount)).toBe(Number(d.rewardAmount));
    });
  }
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.6_01 | Đạt | 3.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_02 | Đạt | 3.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_03 | Không đạt | 11.2 | Không thấy thông báo "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc.". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.6_04 | Đạt | 5.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_05 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_06 | Không đạt | 12.8 | Không thấy thông báo "Tên khen thưởng không được để trống"; hệ thống hiển thị (Expected value: "Tên khen thưởng không được để trống"; Received array: []) |
| TC_UC1.6_07 | Không đạt | 12.7 | Không thấy thông báo "Tên đánh giá không được vượt quá 255 ký tự"; hệ thống hiển thị (Expected value: "Tên đánh giá không được vượt quá 255 ký tự"; Received array: ["Too big: expected string to have <=255 characters"]) |
| TC_UC1.6_08 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_09 | Không đạt | 12.6 | Không thấy thông báo "Ngày quyết định không hợp lệ"; hệ thống hiển thị (Expected value: "Ngày quyết định không hợp lệ"; Received array: ["[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date."]) |
| TC_UC1.6_10 | Không đạt | 13.9 | Không thấy thông báo "Ngày quyết định không được trước ngày tuyển dụng của nhân sự"; hệ thống hiển thị (Expected value: "Ngày quyết định không được trước ngày tuyển dụng của nhân sự"; Received array: ["Ghi nhận khen thưởng thành công"]) • expect(received).toBe(expected) // Object.is equality (Expected: 6; Received: 7) |
| TC_UC1.6_11 | Không đạt | 13.9 | Không thấy thông báo "Ngày quyết định không được sau ngày hiện tại"; hệ thống hiển thị (Expected value: "Ngày quyết định không được sau ngày hiện tại"; Received array: ["Ghi nhận khen thưởng thành công"]) • expect(received).toBe(expected) // Object.is equality (Expected: 6; Received: 7) |
| TC_UC1.6_12 | Đạt | 5.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_13 | Đạt | 5.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_14 | Đạt | 5.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_15 | Đạt | 6.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_16 | Không đạt | 13.0 | Không thấy thông báo "Nội dung không được để trống"; hệ thống hiển thị (Expected value: "Nội dung không được để trống"; Received array: ["Nội dung khen thưởng không được để trống"]) |
| TC_UC1.6_17 | Đạt | 6.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_18 | Không đạt | 12.1 | Không thấy thông báo "Số quyết định không được vượt quá 50 ký tự"; hệ thống hiển thị (Expected value: "Số quyết định không được vượt quá 50 ký tự"; Received array: ["Too big: expected string to have <=50 characters"]) |
| TC_UC1.6_19 | Đạt | 5.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_20 | Đạt | 4.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_21 | Không đạt | 11.8 | Không thấy thông báo "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; hệ thống hiển thị (Expected value: "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; Received array: ["Ghi nhận khen thưởng thành công"]) • expect(received).toBe(expected) // Object.is equality (Expected: 7; Received: 8) |
| TC_UC1.6_22 | Đạt | 5.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_23 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_24 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_25 | Đạt | 5.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_26 | Đạt | 4.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_27 | Đạt | 4.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_28 | Đạt | 4.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_29 | Đạt | 4.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_30 | Đạt | 4.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_31 | Đạt | 4.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_32 | Đạt | 5.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_33 | Đạt | 4.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_34 | Đạt | 5.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_35 | Đạt | 4.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_36 | Đạt | 5.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_37 | Đạt | 5.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_38 | Đạt | 4.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_39 | Đạt | 4.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_40 | Đạt | 5.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_41 | Đạt | 5.1 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_42 | Đạt | 3.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_43 | Đạt | 6.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_44 | Không đạt | 12.5 | Không thấy thông báo "Ngày quyết định không được sau ngày hiện tại"; hệ thống hiển thị (Expected value: "Ngày quyết định không được sau ngày hiện tại"; Received array: ["Ghi nhận kỷ luật thành công"]) • expect(received).toBe(expected) // Object.is equality (Expected: 9; Received: 10) |
| TC_UC1.6_45 | Đạt | 6.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_46 | Không đạt | 14.0 | Không thấy thông báo "Hình thức xử lý không được vượt quá 255 ký tự"; hệ thống hiển thị (Expected value: "Hình thức xử lý không được vượt quá 255 ký tự"; Received array: ["Too big: expected string to have <=255 characters"]) |
| TC_UC1.6_47 | Đạt | 6.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_48 | Đạt | 6.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_49 | Đạt | 6.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_50 | Đạt | 5.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_51 | Không đạt | 12.8 | Không thấy thông báo "Số quyết định không được để trống"; hệ thống hiển thị (Expected value: "Số quyết định không được để trống"; Received array: []) |
| TC_UC1.6_52 | Đạt | 5.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_53 | Không đạt | 14.5 | Không thấy thông báo "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; hệ thống hiển thị (Expected value: "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; Received array: ["Ghi nhận khen thưởng thành công"]) • expect(received).toBe(expected) // Object.is equality (Expected: 14; Received: 15) |
| TC_UC1.6_54 | Không đạt | 15.1 | Không thấy thông báo "Ngày quyết định không hợp lệ"; hệ thống hiển thị (Expected value: "Ngày quyết định không hợp lệ"; Received array: ["[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date."]) |
| TC_UC1.6_55 | Đạt | 6.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.6_56 | Đạt | 7.2 | Đạt các kiểm tra trong kịch bản. |

**d) Các ca không đạt – đối chiếu mong đợi và thực tế** (14 ca)

| Mã ca | Kết quả mong đợi (bảng hộp đen) | Kết quả thực tế (hệ thống) |
| :--- | :--- | :--- |
| TC_UC1.6_03 | Báo "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc."; không mở biểu mẫu chi tiết. | Không thấy thông báo "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc.". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.6_06 | Báo "Tên khen thưởng không được để trống"; không lưu. | Không thấy thông báo "Tên khen thưởng không được để trống"; hệ thống hiển thị (Expected value: "Tên khen thưởng không được để trống"; Received array: []) |
| TC_UC1.6_07 | Báo "Tên đánh giá không được vượt quá 255 ký tự"; không lưu. | Không thấy thông báo "Tên đánh giá không được vượt quá 255 ký tự"; hệ thống hiển thị (Expected value: "Tên đánh giá không được vượt quá 255 ký tự"; Received array: ["Too big: expected string to have <=255 characters"]) |
| TC_UC1.6_09 | Báo "Ngày quyết định không hợp lệ"; không lưu. | Không thấy thông báo "Ngày quyết định không hợp lệ"; hệ thống hiển thị (Expected value: "Ngày quyết định không hợp lệ"; Received array: ["[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date."]) |
| TC_UC1.6_10 | Báo "Ngày quyết định không được trước ngày tuyển dụng của nhân sự"; không lưu. | Không thấy thông báo "Ngày quyết định không được trước ngày tuyển dụng của nhân sự"; hệ thống hiển thị (Expected value: "Ngày quyết định không được trước ngày tuyển dụng của nhân sự"; Received array: ["Ghi nhận khen thưởng thành công"]) • expect(received).toBe(expected) // Object.is equality (Expected: 6; Received: 7) |
| TC_UC1.6_11 | Báo "Ngày quyết định không được sau ngày hiện tại"; không lưu. | Không thấy thông báo "Ngày quyết định không được sau ngày hiện tại"; hệ thống hiển thị (Expected value: "Ngày quyết định không được sau ngày hiện tại"; Received array: ["Ghi nhận khen thưởng thành công"]) • expect(received).toBe(expected) // Object.is equality (Expected: 6; Received: 7) |
| TC_UC1.6_16 | Báo "Nội dung không được để trống"; không lưu. | Không thấy thông báo "Nội dung không được để trống"; hệ thống hiển thị (Expected value: "Nội dung không được để trống"; Received array: ["Nội dung khen thưởng không được để trống"]) |
| TC_UC1.6_18 | Báo "Số quyết định không được vượt quá 50 ký tự"; không lưu. | Không thấy thông báo "Số quyết định không được vượt quá 50 ký tự"; hệ thống hiển thị (Expected value: "Số quyết định không được vượt quá 50 ký tự"; Received array: ["Too big: expected string to have <=50 characters"]) |
| TC_UC1.6_21 | Báo "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; không lưu. | Không thấy thông báo "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; hệ thống hiển thị (Expected value: "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; Received array: ["Ghi nhận khen thưởng thành công"]) • expect(received).toBe(expected) // Object.is equality (Expected: 7; Received: 8) |
| TC_UC1.6_44 | Báo "Ngày quyết định không được sau ngày hiện tại"; không lưu. | Không thấy thông báo "Ngày quyết định không được sau ngày hiện tại"; hệ thống hiển thị (Expected value: "Ngày quyết định không được sau ngày hiện tại"; Received array: ["Ghi nhận kỷ luật thành công"]) • expect(received).toBe(expected) // Object.is equality (Expected: 9; Received: 10) |
| TC_UC1.6_46 | Báo "Hình thức xử lý không được vượt quá 255 ký tự"; không lưu. | Không thấy thông báo "Hình thức xử lý không được vượt quá 255 ký tự"; hệ thống hiển thị (Expected value: "Hình thức xử lý không được vượt quá 255 ký tự"; Received array: ["Too big: expected string to have <=255 characters"]) |
| TC_UC1.6_51 | Báo "Số quyết định không được để trống"; không lưu. | Không thấy thông báo "Số quyết định không được để trống"; hệ thống hiển thị (Expected value: "Số quyết định không được để trống"; Received array: []) |
| TC_UC1.6_53 | Báo "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; không lưu. | Không thấy thông báo "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; hệ thống hiển thị (Expected value: "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"; Received array: ["Ghi nhận khen thưởng thành công"]) • expect(received).toBe(expected) // Object.is equality (Expected: 14; Received: 15) |
| TC_UC1.6_54 | Báo "Ngày quyết định không hợp lệ"; không lưu. | Không thấy thông báo "Ngày quyết định không hợp lệ"; hệ thống hiển thị (Expected value: "Ngày quyết định không hợp lệ"; Received array: ["[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date."]) |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✓  324 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_01 – Mã nhân sự để trống (3.4s)
  ✓  325 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_02 – Mã nhân sự không tồn tại (3.3s)
  ✘  326 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_03 – Nhân sự đã thôi việc (11.2s)
  ✓  327 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_04 – Nhấn Hủy trên biểu mẫu (5.2s)
  ✓  328 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_05 – Tên khen thưởng để trống (4.7s)
  ✘  329 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_06 – Tên khen thưởng chỉ gồm khoảng trắng (12.8s)
  ✘  330 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_07 – Tên khen thưởng 256 ký tự (max+) (12.7s)
  ✓  331 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_08 – Ngày quyết định để trống (4.7s)
  ✘  332 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_09 – Ngày quyết định không có thật (31/02/2026) (12.6s)
  ✘  333 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_10 – Ngày QĐ trước ngày tuyển dụng (min-) (13.9s)
  ✘  334 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_11 – Ngày QĐ sau hôm nay (max+) (13.9s)
  ✓  335 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_12 – Kỷ luật thiếu Lý do (5.0s)
  ✓  336 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_13 – Kỷ luật thiếu Hình thức xử lý (5.9s)
  ✓  337 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_14 – Ghi nhận kỷ luật thành công (5.9s)
  ✓  338 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_15 – Khen thưởng thiếu Loại khen thưởng (6.2s)
  ✘  339 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_16 – Khen thưởng thiếu Nội dung (13.0s)
  ✓  340 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_17 – Số quyết định để trống (6.6s)
  ✘  341 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_18 – Số quyết định 51 ký tự (max+) (12.1s)
  ✓  342 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_19 – Số tiền thưởng quá 2 chữ số thập phân (5.4s)
  ✓  343 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_20 – Số tiền thưởng âm (min-) (4.6s)
  ✘  344 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_21 – Khen thưởng tinh thần nhưng nhập tiền > 0 (11.8s)
  ✓  345 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_22 – Trùng Số QĐ cùng nhân sự cùng năm (5.7s)
  ✓  346 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_23 – Khen thưởng thành công – danh nghĩa (4.8s)
  ✓  347 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_24 – Tên khen thưởng 1 ký tự (min) (4.8s)
  ✓  348 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_25 – Tên khen thưởng 2 ký tự (min+) (5.2s)
  ✓  349 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_26 – Tên khen thưởng 254 ký tự (max-) (4.4s)
  ✓  350 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_27 – Tên khen thưởng 255 ký tự (max) (4.6s)
  ✓  351 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_28 – Ngày QĐ đúng ngày tuyển dụng (min) (4.3s)
  ✓  352 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_29 – Ngày QĐ sau ngày tuyển dụng 1 ngày (min+) (4.5s)
  ✓  353 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_30 – Ngày QĐ hôm qua (max-) (4.4s)
  ✓  354 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_31 – Ngày QĐ hôm nay (max) (4.9s)
  ✓  355 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_32 – Số QĐ 1 ký tự (min) (5.3s)
  ✓  356 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_33 – Số QĐ 2 ký tự (min+) (4.9s)
  ✓  357 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_34 – Số QĐ 49 ký tự (max-) (5.2s)
  ✓  358 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_35 – Số QĐ 50 ký tự (max) (4.5s)
  ✓  359 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_36 – Trùng Số QĐ cũ cùng nhân sự nhưng khác năm (5.9s)
  ✓  360 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_37 – Trùng Số QĐ cùng năm nhưng khác nhân sự (5.2s)
  ✓  361 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_38 – Số tiền thưởng để trống (4.6s)
  ✓  362 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_39 – Số tiền thưởng bằng 0 (min) (4.4s)
  ✓  363 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_40 – Số tiền thưởng bằng 0.01 (min+) (5.0s)
  ✓  364 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_41 – Khen thưởng tinh thần không nhập tiền (5.1s)
  ✓  365 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_42 – Nhấn "Hủy" ở bước tra cứu (3.6s)
  ✓  366 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_43 – Kỷ luật – Tên kỷ luật để trống (6.0s)
  ✘  367 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_44 – Kỷ luật – Ngày QĐ sau hôm nay (max+) (12.5s)
  ✓  368 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_45 – Kỷ luật thiếu Loại kỷ luật (6.2s)
  ✘  369 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_46 – Hình thức xử lý 256 ký tự (max+) (14.0s)
  ✓  370 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_47 – Hình thức xử lý 1 ký tự (min) (6.2s)
  ✓  371 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_48 – Hình thức xử lý 2 ký tự (min+) (6.6s)
  ✓  372 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_49 – Hình thức xử lý 254 ký tự (max-) (6.4s)
  ✓  373 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_50 – Hình thức xử lý 255 ký tự (max) (5.7s)
  ✘  374 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_51 – Số quyết định chỉ gồm khoảng trắng (12.8s)
  ✓  375 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_52 – Số tiền thưởng không phải là số (5.4s)
  ✘  376 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_53 – Khen thưởng tinh thần, tiền 0.01 (biên RB5) (14.5s)
  ✘  377 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_54 – Ngày QĐ 29/02 năm không nhuận (15.1s)
  ✓  378 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_55 – Ngày QĐ 29/02 năm nhuận (6.6s)
  ✓  379 UC 1.6 – Ghi nhận đánh giá cho nhân sự › TC_UC1.6_56 – Khen thưởng tinh thần, tiền 0 (biên RB5) (7.2s)
```

**Nhận xét – lỗi phát hiện**

- **Môi trường:** trước đây UC 1.6 chưa từng chạy; lần này chạy đủ 56 ca. Dữ liệu `CB2026001` dùng chung với UC 1.10 (được dựng lại trước mỗi ca).
- **TC_UC1.6_44:** ngày quyết định kỷ luật là **ngày mai** (tính theo ngày chạy) vẫn được lưu – không kiểm tra "không sau ngày hiện tại".
- **TC_UC1.6_46:** Hình thức xử lý 256 ký tự bị chặn nhưng hiện thông báo kỹ thuật tiếng Anh "Too big: expected string to have <=255 characters".
- **TC_UC1.6_51:** Số quyết định chỉ gồm khoảng trắng không có thông báo nào; **TC_53:** khen thưởng tinh thần với tiền thưởng `0.01` vẫn được lưu; **TC_54:** ngày 29/02/2026 bị chính ô ngày của trình duyệt chặn (thông báo tiếng Anh).
- Đạt: Hủy ở bước tra cứu, Tên / Loại kỷ luật trống, biên độ dài Hình thức xử lý 1 / 2 / 254 / 255 ký tự, tiền thưởng `abc`, ngày 29/02/2024, khen thưởng tinh thần tiền 0.

### Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự (UC 1.7)

#### Đặc tả chức năng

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
| RB3 | X2, X3, X4, X6 | Khi nhấn "Bổ nhiệm", biểu mẫu kiểm tra theo thứ tự: (1) khi `X2 = Điều chuyển` đã chọn `X3` (đơn vị đang hoạt động, vì ô tìm kiếm không gợi ý đơn vị ngừng hoạt động) và `X3 ≠ X1`; (2) đã chọn `X4` và nhập `X6`; (3) `X6` là ngày có thật và `≥ hôm nay`. Gặp lỗi đầu tiên thì dừng, chỉ báo lỗi đó và giữ dữ liệu đã nhập *(giả định)*. |
| RB4 | X4 ↔ X1, X2, X3 | Trên máy chủ: kiểm tra lại `X1` (và `X3` nếu điều chuyển) đang hoạt động, `X6 ≥ hôm nay`, `X4` chưa thôi việc và hợp đồng `"Còn hiệu lực"` / `"Chờ gia hạn"`, `X4` chưa bổ nhiệm ở `X1`, rồi kiểm tra chéo theo `X2`: điều chuyển thì `X4` phải đang mở bổ nhiệm ở `X3`; bổ nhiệm mới thì `X4` phải `"Đang chờ xét"` và chưa có bổ nhiệm mở *(giả định)*. |
| RB5 | X1, X4, X5, X6 (nghiệp vụ) | Kiểm tra `X6 ≥ Ngày thành lập X1`, `X6 ≤ Ngày hết hạn hợp đồng của X4`, và nếu `X5` là chức vụ trưởng thì `X1` chưa có người giữ chức vụ trưởng đó *(giả định)*. |
| RB6 | Giao dịch cập nhật | Nếu hợp lệ hết: (nếu `X2 = Điều chuyển`) đóng bản ghi lịch sử bổ nhiệm cũ ở `X3` với ngày kết thúc `= X6`; tạo bản ghi lịch sử bổ nhiệm mới ở `X1` với ngày bắt đầu `= X6`, cập nhật đơn vị công tác hiện tại, chức vụ hiện tại và trạng thái làm việc `= "Đang công tác"`. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Đơn vị hoạt động, `X2 = Nhân sự chờ xét`, X4–X6 hợp lệ (X3 ẩn) | "Bổ nhiệm thành công"; nhân sự hiện trong danh sách đơn vị X1 | Thêm bản ghi bổ nhiệm mới ở X1; nhân sự chuyển `"Đang công tác"` ở X1 với chức vụ X5 |
| Đơn vị hoạt động, `X2 = Điều chuyển`, X3–X6 hợp lệ | "Bổ nhiệm thành công"; nhân sự hiện ở X1, không còn ở X3 | Đóng bổ nhiệm cũ ở X3 (ngày kết thúc `= X6`), thêm bổ nhiệm mới ở X1; đơn vị công tác của nhân sự chuyển sang X1 với chức vụ X5 |
| Đơn vị đích giải thể / sáp nhập | "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm"; không mở hộp thoại | Không thay đổi |
| Nhấn "Hủy" | Đóng hộp thoại | Không thay đổi |
| `X2 = Điều chuyển` nhưng chưa chọn X3 (hoặc gõ đơn vị ngừng hoạt động) / `X3 = X1` | "Vui lòng chọn đơn vị nguồn để điều chuyển" / "Đơn vị nguồn không được trùng đơn vị đích" | Không thay đổi |
| Chưa chọn X4 hoặc để trống X6 | "Vui lòng nhập đầy đủ thông tin" | Không thay đổi |
| X6 không có thật / `< hôm nay` | "Ngày bắt đầu không hợp lệ" / "Ngày bắt đầu không được ở trong quá khứ" | Không thay đổi |
| X4 đã thôi việc / hợp đồng không hợp lệ / đã ở X1 / sai trạng thái hoặc nguồn theo X2 | Thông báo tương ứng của X4 (bảng b): đã thôi việc / hợp đồng phải Còn hiệu lực hoặc Chờ gia hạn / đã bổ nhiệm tại đơn vị này / không công tác tại đơn vị nguồn / đang công tác ở đơn vị khác | Không thay đổi |
| `X6 < Ngày thành lập X1` hoặc `> Ngày hết hạn HĐ` của X4 | "Ngày bắt đầu không được trước ngày thành lập đơn vị" / "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự" | Không thay đổi |
| X5 là chức vụ trưởng nhưng X1 đã có người giữ chức vụ trưởng đó | "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới" | Không thay đổi |

#### Kiểm thử hộp đen

*Quy ước ngày:* ngày chạy mẫu là `09/10/2026`. Các giá trị biên gắn với "hôm nay" (`08/10`, `09/10`, `10/10/2026`) dịch theo ngày chạy thực tế (kèm ngày thành lập `Đơn vị mới` `15/10/2026` và các ngày bắt đầu `14/10`, `15/10/2026` để luôn sau hôm nay).

**a) Xét biến X1 – Đơn vị đích**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1)–(2) tồn tại, `"Đang hoạt động"` (không Giải thể/Sáp nhập) | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Đơn vị và trạng thái đơn vị là tập rời rạc (`X1-V1`, `X1-N1`, `X1-N2`), không có thứ tự liên tục để lấy biên. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và **(1)–(2) Đơn vị tồn tại CSDL, trạng thái `"Đang hoạt động"`** (tập rời rạc, không có giá trị biên):
- Từ *(2)* tách riêng 2 trạng thái ngừng hoạt động để kiểm tra đủ cả hai nhánh dữ liệu: `"Giải thể"` (`X1-N1`) và `"Sáp nhập"` (`X1-N2`).
- Đơn vị `"Đang hoạt động"` gộp thành **1 vùng hợp lệ `X1-V1`**. Tổng cộng có **3 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1), (2) | X1-V1 | Đơn vị `"Đang hoạt động"` | Có | `Khoa CNTT` (thành lập `01/09/2000`, chưa có Trưởng khoa); `Khoa Cơ khí` (đã có Trưởng khoa, dùng ở X5) | Mở hộp thoại bổ nhiệm |
| (2) `"Đang hoạt động"` | X1-N1 | Đơn vị đã `"Giải thể"` | Không | `Trung tâm Tin học` | "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" |
| (2) `"Đang hoạt động"` | X1-N2 | Đơn vị đã `"Sáp nhập"` | Không | `Phòng Quản trị` | "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" |

*Giá trị biên:* không áp dụng (tập trạng thái rời rạc).

*Bảng quyết định của biến X1:* Từ **3 vùng tương đương** (`X1-V1`, `X1-N1`, `X1-N2`), gộp 2 trạng thái ngừng hoạt động (`"Giải thể"` `X1-N1` và `"Sáp nhập"` `X1-N2`) vì dùng chung thông báo lỗi `A1`, rút ra **1 điều kiện** **C1:** Đơn vị đích `"Đang hoạt động"` (`T` là `X1-V1` → `A2`; `F` là `X1-N1, N2` → `A1`).

| Điều kiện / Hành động | R1 | R2 |
| :--- | :---: | :---: |
| **C1:** `"Đang hoạt động"` | F | T |
| **A1:** "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" | X | |
| **A2:** Mở hộp thoại bổ nhiệm | | X |

*Kiểm tra đầy đủ bảng quyết định:* 1 + 1 = 2 = 2¹ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X1:* từ 3 vùng và 2 luật → **3 giá trị kiểm thử** (R1: 2 gồm X1-N1, X1-N2; R2: 1 là X1-V1).

**b) Xét biến X2 – Loại bổ nhiệm**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) `Nhân sự chờ xét` / `Điều chuyển` | **Phân vùng tương đương** + **Bảng quyết định** + **Chuyển trạng thái** | Chỉ có 2 giá trị rời rạc (`X2-V1`, `X2-V2`), đóng vai trò 2 sự kiện `E1`, `E2` và điều kiện rẽ nhánh `C3`, `C7`. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và **(1) Chọn loại bổ nhiệm** (2 nút chọn có mặc định nên không có vùng lỗi, không có giá trị biên):
- Tách phần hợp lệ thành **2 vùng** vì hai lựa chọn điều khiển việc ẩn/hiện `X3` và rẽ nhánh kiểm tra `X4`: `X2-V1` (`Nhân sự chờ xét`) và `X2-V2` (`Điều chuyển từ đơn vị khác`). Tổng cộng có **2 vùng**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X2-V1 | `Nhân sự chờ xét` | Có | `Nhân sự chờ xét` | Ẩn ô Đơn vị nguồn |
| Bắt buộc, (1) | X2-V2 | `Điều chuyển từ đơn vị khác` | Có | `Điều chuyển từ đơn vị khác` | Hiện ô Đơn vị nguồn |

*Giá trị biên:* không áp dụng (tập 2 giá trị rời rạc).

*Bảng quyết định của biến X2:* Từ **2 vùng hợp lệ** (`X2-V1`, `X2-V2`) điều khiển hiển thị ô `X3`, rút ra **1 điều kiện** **C1:** `X2 = "Nhân sự chờ xét"` (`T` là `X2-V1` → ẩn `X3`, `A1`; `F` là `X2-V2` → hiện `X3`, `A2`).

| Điều kiện / Hành động | R1 | R2 |
| :--- | :---: | :---: |
| **C1:** `X2 = "Nhân sự chờ xét"` | T | F |
| **A1:** Ẩn ô Đơn vị nguồn (chế độ chờ xét `E1`) | X | |
| **A2:** Hiện ô Đơn vị nguồn (chế độ điều chuyển `E2`) | | X |

*Kiểm tra đầy đủ bảng quyết định:* 1 + 1 = 2 = 2¹ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X2:* từ 2 vùng và 2 luật → **2 giá trị hợp lệ**.

**c) Xét biến X3 – Đơn vị nguồn (khi X2 = Điều chuyển)**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (khi Điều chuyển), (1) đang hoạt động, (2) `X3 ≠ X1` | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Tập đơn vị rời rạc; tách chưa chọn (`X3-N1`), không hoạt động (`X3-N2`), trùng đích (`X3-N3`) và hợp lệ (`X3-V1`). |

*Phân vùng tương đương:* Nhặt **Bắt buộc (khi Điều chuyển)**, **(1) Đơn vị đang hoạt động trong CSDL** và **(2) `X3 ≠ X1`** (tập rời rạc, không có giá trị biên):
- Tách 3 vùng lỗi tương ứng từng ràng buộc: chưa chọn `X3-N1`, gõ đơn vị không còn hoạt động `X3-N2`, và trùng đơn vị đích `X3-N3`.
- Phần thỏa **đồng thời cả 3 điều kiện** gộp thành **1 vùng hợp lệ `X3-V1`**. Tổng cộng có **4 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1), (2) | X3-V1 | Đơn vị đang hoạt động khác X1 | Có | `Phòng Thiết bị` | Đi tiếp |
| Bắt buộc | X3-N1 | Chưa chọn đơn vị nguồn | Không | *(chưa chọn)* | "Vui lòng chọn đơn vị nguồn để điều chuyển" |
| (1) Đang hoạt động | X3-N2 | Đơn vị không còn hoạt động | Không | Gõ `Trung tâm Tin học` (Giải thể) | Không gợi ý trong danh sách, ô vẫn trống → "Vui lòng chọn đơn vị nguồn để điều chuyển" |
| (2) `X3 ≠ X1` | X3-N3 | Trùng đơn vị đích (`X3 = X1`) | Không | `Khoa CNTT` | "Đơn vị nguồn không được trùng đơn vị đích" |

*Giá trị biên:* không áp dụng (tập đơn vị rời rạc).

*Bảng quyết định của biến X3:* Từ **4 vùng tương đương** (`X3-V1`, `X3-N1..N3`) và 3 đầu ra khác nhau khi `X2 = Điều chuyển`, lập **2 điều kiện**:
- **C1 (Đã chọn X3 đang hoạt động):** gộp *Bắt buộc* (`X3-N1`) và ràng buộc *(1)* (`X3-N2`) vì ô tìm kiếm không gợi ý đơn vị ngừng hoạt động nên đều cho ra thông báo `A1`.
- **C2 (`X3 ≠ X1`):** từ ràng buộc *(2)* và vùng `X3-N3` → `A2` (thỏa cả hai là `X3-V1` → `A3`).

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Đã chọn X3 đang hoạt động | F | T | T |
| **C2:** `X3 ≠ X1` | – | F | T |
| **A1:** "Vui lòng chọn đơn vị nguồn để điều chuyển" | X | | |
| **A2:** "Đơn vị nguồn không được trùng đơn vị đích" | | X | |
| **A3:** Đơn vị nguồn hợp lệ | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 2 + 1 + 1 = 4 = 2² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X3:* từ 4 vùng và 3 luật → **4 giá trị kiểm thử** (R1: 2 gồm X3-N1, X3-N2; R2: 1 là X3-N3; R3: 1 là X3-V1).

**d) Xét biến X4 – Nhân sự được chọn**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`), (1)–(5) tồn tại, chưa thôi việc, hợp đồng hợp lệ, chưa ở X1, khớp X2/X3 | **Phân vùng tương đương** + **Chuyển trạng thái** *(không áp dụng giá trị biên)* | Trạng thái nhân sự/hợp đồng là tập rời rạc (`X4-V1..V3`, `X4-N1..N7`); đồng thời phản ánh trạng thái đầu `S1..S4` của sơ đồ chuyển trạng thái. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và toàn bộ các ràng buộc trạng thái **(1)–(5)** (tập rời rạc, không có giá trị biên):
- Phần lỗi tách theo từng điều kiện và thông báo vi phạm: chưa chọn `X4-N1` (*Bắt buộc*), `"Đã thôi việc"` `X4-N2` (*(2)*), hợp đồng không hợp lệ `X4-N3` (*(3)*), đã bổ nhiệm tại `X1` `X4-N4` (*(4)*), và 3 tình huống sai khớp theo `X2`/`X3` (*(5)*: đang ở đơn vị khác mà chọn Chờ xét `X4-N5`, Điều chuyển nhưng không ở `X3` `X4-N6`, chờ xét nhưng còn bổ nhiệm mở `X4-N7`).
- Phần hợp lệ tách thành **3 vùng** theo 2 loại hợp đồng hợp lệ ở chế độ Chờ xét (`X4-V1`, `X4-V2`) và trạng thái điều chuyển (`X4-V3`). Tổng cộng có **10 vùng không chồng chéo**:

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

*Bảng quyết định của biến X4:* Từ **10 vùng tương đương** (`X4-V1..V3`, `X4-N1..N7`) ứng với 5 ràng buộc trong *Đặc tả b* và 6 kết quả xử lý khác nhau, lập **5 điều kiện** theo đúng thứ tự kiểm tra (`X4-V1..V3` cùng thỏa `C1..C5` → `A6`):
- **C1 (Đã chọn nhân sự):** từ *Bắt buộc* và `X4-N1` → `A1`.
- **C2 (Chưa thôi việc):** từ *(2)* và `X4-N2` → `A2`.
- **C3 (HĐ `"Còn hiệu lực"` / `"Chờ gia hạn"`):** từ *(3)* và `X4-N3` → `A3`.
- **C4 (Chưa bổ nhiệm tại `X1`):** từ *(4)* và `X4-N4` → `A4`.
- **C5 (Khớp trạng thái / nguồn theo `X2`):** gộp 3 vùng lệch hình thức của ràng buộc *(5)* (`X4-N5`, `X4-N6`, `X4-N7`) thành chốt kiểm tra chéo theo `X2` → `A5`.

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

*Kiểm tra đầy đủ bảng quyết định:* 16 + 8 + 4 + 2 + 1 + 1 = 32 = 2⁵ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X4:* từ 10 vùng và 6 luật → **12 giá trị kiểm thử** (R1: 1 là X4-N1; R2: 2 là `CB2025108` ở cả 2 chế độ X2; R3: 1 là X4-N3; R4: 1 là X4-N4; R5: 4 gồm X4-N5, 2 đại diện X4-N6 và X4-N7; R6: 3 gồm X4-V1, V2, V3).

**e) Xét biến X5 – Chức vụ**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`), (1) danh sách chức vụ, (2) không trùng trưởng duy nhất tại X1 | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Danh sách chức vụ không có thứ tự; tách không chức vụ (`X5-V1`), chuyên môn/trưởng hợp lệ (`X5-V2`) và trùng trưởng (`X5-N1`). |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)**, **(1) Thuộc danh sách chức vụ** và **(2) Không trùng chức vụ trưởng duy nhất tại `X1`** (danh sách chọn rời rạc, không có giá trị biên):
- Từ *(2)* → tách 1 vùng lỗi chọn chức vụ trưởng khi `X1` đã có người giữ chức vụ đó (`X5-N1`).
- Phần hợp lệ tách thành **2 vùng** để kiểm tra cả trường hợp không gán chức vụ (`X5-V1`) và gán chức vụ chuyên môn / trưởng hợp lệ (`X5-V2`). Tổng cộng có **3 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1), (2) | X5-V1 | `Không chức vụ` | Có | `Không chức vụ` | Lưu không chức vụ |
| Bắt buộc, (1), (2) | X5-V2 | Chức vụ chuyên môn hoặc trưởng ở đơn vị chưa có trưởng | Có | `Giảng viên`; `Trưởng khoa` tại `Khoa CNTT` | Lưu chức vụ tương ứng |
| (2) Không trùng trưởng | X5-N1 | Chức vụ trưởng khi đơn vị đích đã có người giữ chức vụ trưởng đó | Không | `Trưởng khoa` tại `Khoa Cơ khí` | "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới" |

*Giá trị biên:* không áp dụng (danh sách chọn rời rạc).

*Bảng quyết định của biến X5:* Từ **3 vùng tương đương** (`X5-V1`, `X5-V2`, `X5-N1`), gộp 2 vùng hợp lệ (`X5-V1` và `X5-V2` đều lưu thành công `A2`) với vùng lỗi ràng buộc *(2)* (`X5-N1` → `A1`), rút ra **1 điều kiện** **C1:** Không trùng chức vụ trưởng đang có người giữ tại `X1`.

| Điều kiện / Hành động | R1 | R2 |
| :--- | :---: | :---: |
| **C1:** Không trùng chức vụ trưởng tại `X1` | F | T |
| **A1:** Báo lỗi đơn vị đã có người giữ chức vụ trưởng | X | |
| **A2:** Chức vụ hợp lệ, lưu chức vụ tương ứng | | X |

*Kiểm tra đầy đủ bảng quyết định:* 1 + 1 = 2 = 2¹ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X5:* từ 3 vùng và 2 luật → **3 giá trị kiểm thử** (R1: 1 là X5-N1; R2: 2 gồm X5-V1, X5-V2).

**f) Xét biến X6 – Ngày bắt đầu**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) định dạng `dd/mm/yyyy`, ngày có thật | **Phân vùng tương đương** | Tách để trống (`X6-N1`), ngày không có thật (`X6-N2`) và ngày hợp lệ (`X6-V1`). |
| (2)–(4) Khoảng `[max(hôm nay, thành lập X1) .. hết hạn HĐ X4]` | **Phân tích giá trị biên** | Miền ngày liên tục dễ sai `±1` ngày tại biên; lấy 7 mốc của khoảng chính cộng cặp `min-`/`min` cho ngày thành lập khi thành lập > hôm nay. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và **(1) Đúng định dạng `dd/mm/yyyy`, ngày có thật** (các điều kiện khoảng ngày `(2)–(4)` tách xuống *Giá trị biên*):
- Từ *Bắt buộc* → vùng để trống `X6-N1`; từ *(1)* → vùng ngày không có thật `X6-N2`.
- Phần thỏa **đồng thời cả hai** gộp thành **1 vùng hợp lệ `X6-V1`**. Tổng cộng có **3 vùng không chồng chéo**:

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

*Bảng quyết định của biến X6 (kết hợp vùng và biên):* Từ **3 vùng tương đương** (`X6-V1`, `X6-N1`, `X6-N2`), **7 giá trị biên** của khoảng chính `(2),(4)` và các mốc biên ngày thành lập `(3)` ở trên, tách theo thứ tự kiểm tra và 6 kết quả đầu ra để lập **5 điều kiện** (các điều kiện khoảng ngày `(2)–(4)` tách riêng vì mỗi biên lỗi có 1 thông báo khác nhau):
- **C1 (Có nhập):** từ *Bắt buộc* và vùng trống `X6-N1` → `A1`.
- **C2 (Đúng định dạng & ngày có thật):** từ *(1)* và vùng `X6-N2` (`31/11/2026`) → `A2`.
- **C3 (`≥ hôm nay`):** từ biên dưới `min- = 08/10/2026` của *(2)* → `A3`.
- **C4 (`≥ Ngày thành lập X1`):** từ biên ngày thành lập của *(3)* (`10/10/2026`, `14/10/2026` vi phạm → `A4`; `15/10/2026` thỏa).
- **C5 (`≤ Ngày hết hạn HĐ X4`):** từ biên trên `max+ = 01/01/2028` của *(4)* → `A5` (thỏa cả 5 là `min..max` và `15/10/2026` → `A6`).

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

*Kiểm tra đầy đủ bảng quyết định:* 16 + 8 + 4 + 2 + 1 + 1 = 32 = 2⁵ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X6:* từ 3 vùng, 9 giá trị biên (7 của khoảng chính + 2 biên ngày thành lập), 1 mốc trước ngày thành lập và 6 luật → **12 giá trị kiểm thử** (R1: 1 là X6-N1; R2: 1 là X6-N2; R3: 1 là `min- = 08/10/2026`; R4: 2 là `10/10/2026` và `14/10/2026`; R5: 1 là `max+ = 01/01/2028`; R6: 6 gồm `min, min+, nom, max-, max` và `15/10/2026`).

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
| Hợp lệ | **T2** | S2 (`CB2026011` ở `Phòng Thiết bị`) × E2 (Điều chuyển) | Sang **S3** (đóng bổ nhiệm cũ với ngày kết thúc `= X6`) | TC_UC1.7_23 |
| Âm | **S1 × E2** | S1 (`CB2026010` đang chờ xét) × Điều chuyển từ `Phòng Thiết bị` | "Nhân sự không đang công tác tại đơn vị nguồn đã chọn" | TC_UC1.7_29 |
| Âm | **S2 × E1** | S2 (`CB2026011` đang công tác) × Bổ nhiệm chờ xét | "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" | TC_UC1.7_13 |
| Âm | **S2 × E2 (sai đơn vị nguồn)** | S2 (`CB2026011` đang ở `Phòng Thiết bị`) × Điều chuyển từ `Khoa Cơ khí` | "Nhân sự không đang công tác tại đơn vị nguồn đã chọn" | TC_UC1.7_24 |
| Âm | **S3 × E1** | S3 (`CB2026001` ở `Khoa CNTT`) × Bổ nhiệm chờ xét | "Nhân sự đã được bổ nhiệm tại đơn vị này" | TC_UC1.7_12 |
| Âm | **S3 × E2** | S3 (`CB2026001`) × Điều chuyển nguồn `Khoa CNTT` | "Đơn vị nguồn không được trùng đơn vị đích" | TC_UC1.7_05 |
| Âm | **S4 × E1** | S4 (`CB2025108`) × Bổ nhiệm chờ xét | "Nhân sự đã thôi việc, không thể bổ nhiệm" | TC_UC1.7_10 |
| Âm | **S4 × E2** | S4 (`CB2025108`) × Điều chuyển từ `Phòng Thiết bị` | "Nhân sự đã thôi việc, không thể bổ nhiệm" | TC_UC1.7_30 |

*Độ phủ:* **4/4 trạng thái** (yêu cầu của slide), **2/2 chuyển hợp lệ** (0-switch), và **6/6 ô chuyển không hợp lệ** (`–`).

**h) Bảng quyết định cho toàn bộ chức năng**

*Ánh xạ ràng buộc toàn chức năng (Đặc tả c):* Tổng hợp kết quả phân tích 6 biến **X1** (3 giá trị), **X2** (2), **X3** (4), **X4** (12), **X5** (3), **X6** (12) cùng quy tắc liên trường `RB1–RB6` để lập **9 điều kiện** của bảng quyết định ($2^9$) theo đúng thứ tự kiểm tra từ lúc nhấn "Bổ nhiệm nhân sự" tới khi cập nhật CSDL:
- **C1 (X1 `"Đang hoạt động"`):** từ `RB1` và `X1` (`X1-N1, N2` chặn ngay khi mở hộp thoại → `A1`).
- **C2 (Nhấn "Bổ nhiệm"):** từ `RB2`, phân biệt nhấn `Bổ nhiệm` với `Hủy` (`A2`).
- **C3 (Điều chuyển hợp lệ `X3`):** từ `RB3` bước (1) và `X3` (`X3-N1..N3` khi `X2 = Điều chuyển` → `A3`; ẩn `X3` khi `Nhân sự chờ xét` thì mặc định đạt).
- **C4 (Đã chọn `X4` & nhập `X6`):** từ `RB3` bước (2), gộp `X4-N1` và `X6-N1` vì dùng chung thông báo thiếu thông tin `A4`.
- **C5 (`X6` có thật & `≥ hôm nay`):** từ `RB3` bước (3) và phần hợp lệ sơ bộ của `X6` (`X6-N2`, `min-`) → `A5`.
- **C6 (`X4` chưa thôi việc & HĐ hợp lệ):** từ phần điều kiện chung trong `RB4` (`X4-N2, N3`) → `A6`.
- **C7 (`X4` đúng trạng thái / nguồn):** từ phần kiểm tra chéo theo `X2` trong `RB4` (`X4-N4..N7`) → `A7`.
- **C8 (`X6` trong `[thành lập .. hết hạn HĐ]`):** từ `RB5` và 2 biên nghiệp vụ của `X6` (`< thành lập X1`, `max+`) → `A8`.
- **C9 (`X5` không trùng trưởng ở `X1`):** từ `RB5` và `X5-N1` → `A9` (thỏa hết thực hiện `RB6` → `A10`).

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

*Kiểm tra đầy đủ bảng quyết định:* 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 512 = 2⁹ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Phân bổ ca kiểm thử từ 10 luật (kết hợp các giá trị ở mục a–g):*
- **R1 (2 ca):** Đơn vị đích giải thể / sáp nhập (`X1-N1`, `X1-N2`). **R2 (1 ca):** Nhấn "Hủy" với bộ chuẩn. **R3 (3 ca):** Đơn vị nguồn trống, giải thể, trùng đích (`X3-N1`, `X3-N2`, `X3-N3`).
- **R4 (2 ca):** Chưa chọn nhân sự (`X4-N1`), trống ngày bắt đầu (`X6-N1`). **R5 (2 ca):** Ngày không có thật (`X6-N2`), quá khứ (`min-`). **R6 (3 ca):** Đã thôi việc ở cả 2 chế độ (`X4-N2`), chưa có hợp đồng hợp lệ (`X4-N3`).
- **R7 (5 ca):** Đã ở đơn vị đích (`X4-N4`), đang công tác nhưng chọn Chờ xét (`X4-N5`), Điều chuyển sai nguồn / đang chờ xét (`X4-N6`, 2 ca), chờ xét nhưng còn bổ nhiệm mở (`X4-N7`).
- **R8 (3 ca):** 2 ngày trước ngày thành lập `Đơn vị mới` (`10/10/2026`, `14/10/2026`) và sau ngày hết hạn HĐ (`max+`). **R9 (1 ca):** Trùng chức vụ trưởng ở đơn vị đích (`X5-N1`).
- **R10 (8 ca – Bổ nhiệm / điều chuyển thành công):**
  - 1 ca bộ chuẩn danh nghĩa (`Khoa CNTT`, `Nhân sự chờ xét`, `CB2026010`, `Không chức vụ`, ngày bắt đầu `nom`) + 4 ca biên ngày bắt đầu `X6` (`min, min+, max-, max`).
  - 3 ca nghiệp vụ bổ sung: nhân sự HĐ `"Chờ gia hạn"` làm `Trưởng khoa` (`X4-V2`, `X5-V2`), điều chuyển từ `Phòng Thiết bị` sang `Khoa CNTT` (`X2-V2`, `X4-V3`), và biên ngày bắt đầu đúng ngày thành lập `Đơn vị mới` (`15/10/2026`).
- **Tổng:** 2 + 1 + 3 + 2 + 2 + 3 + 5 + 3 + 1 + 8 = **30 ca kiểm thử**.

**i) Bảng ca kiểm thử của chức năng**

*Nguồn xây dựng ca kiểm thử:* **30 ca kiểm thử** dưới đây được suy ra theo nguyên tắc **bao phủ tối đa với số ca tối thiểu**: lấy **10 luật (`R1–R10`) của Bảng quyết định toàn chức năng (mục h)** làm khung (`10` ca gốc), rồi tách thêm **20 ca mở rộng** (tách riêng từng vùng/biên lỗi đơn lẻ và **6 chuyển trạng thái không hợp lệ** ở `R1, R3–R8` để tránh che lỗi, bộ biên `4n + 1 = 4×1 + 1 = 5` ca ngày `X6` cùng **2 chuyển trạng thái hợp lệ** ở `R10` theo mục a–g; chi tiết ánh xạ xem cột *Luật – giá trị*).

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
| **TC_UC1.7_05** | Đơn vị nguồn trùng Đơn vị đích | R3 – X3-N3 | Như TC_UC1.7_04. | Loại: `Điều chuyển`, Đơn vị nguồn: `Khoa CNTT`, Nhân sự: `CB2026001` | Báo "Đơn vị nguồn không được trùng đơn vị đích"; không lưu. |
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
| **TC_UC1.7_23** | Điều chuyển nhân sự từ đơn vị khác | R10 – X2-V2, X4-V3 | 1. Mở `Khoa CNTT` → "Bổ nhiệm nhân sự".<br>2. Chọn `Điều chuyển từ đơn vị khác`, Đơn vị nguồn `Phòng Thiết bị`, Nhân sự `CB2026011`, Chức vụ `Giảng viên`, Ngày `15/10/2026`.<br>3. Nhấn "Bổ nhiệm". | Loại: `Điều chuyển`, Nguồn: `Phòng Thiết bị`, Nhân sự: `CB2026011`, Chức vụ: `Giảng viên`, Ngày: `15/10/2026` | Báo "Bổ nhiệm thành công"; bổ nhiệm cũ của `CB2026011` ở `Phòng Thiết bị` kết thúc (ngày kết thúc `15/10/2026`); `CB2026011` hiện ở `Khoa CNTT` với chức vụ `Giảng viên`. |
| **TC_UC1.7_24** | Điều chuyển sai đơn vị nguồn | R7 – X4-N6 (Đang công tác × Điều chuyển sai đơn vị nguồn) | 1. Mở `Khoa CNTT` → "Bổ nhiệm nhân sự".<br>2. Nhập bộ chuẩn Điều chuyển, thay trường như cột Dữ liệu.<br>3. Nhấn "Bổ nhiệm". | Đơn vị nguồn: `Khoa Cơ khí` (`CB2026011` đang ở `Phòng Thiết bị`) | Báo "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; không lưu; `CB2026011` vẫn ở `Phòng Thiết bị`. |
| **TC_UC1.7_25** | Đơn vị nguồn đã giải thể | R3 – X3-N2 | 1. Mở `Khoa CNTT` → "Bổ nhiệm nhân sự".<br>2. Chọn `Điều chuyển từ đơn vị khác`, gõ `Trung tâm Tin học` vào ô Đơn vị nguồn.<br>3. Nhấn "Bổ nhiệm". | Đơn vị nguồn: `Trung tâm Tin học` (Giải thể) | Ô Đơn vị nguồn không gợi ý `Trung tâm Tin học` (chỉ có đơn vị đang hoạt động), ô vẫn trống; nhấn "Bổ nhiệm" báo "Vui lòng chọn đơn vị nguồn để điều chuyển"; không lưu. |
| **TC_UC1.7_26** | Nhân sự chờ xét nhưng còn bổ nhiệm mở | R7 – X4-N7 | Như TC_UC1.7_06. | Nhân sự: `CB2026013` (`Đang chờ xét`, còn bổ nhiệm mở ở `Phòng Thiết bị`) | Báo "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" *(giả định, bảng b)*; không lưu; không tạo bổ nhiệm thứ hai đang mở. |
| **TC_UC1.7_27** | Ngày bắt đầu trước ngày thành lập 1 ngày (min- của ngày thành lập) | R8 – X6 (min- ngày thành lập) | Như TC_UC1.7_14. | Đơn vị đích: `Đơn vị mới` (thành lập `15/10/2026`), Nhân sự: `CB2026010`, Ngày bắt đầu: `14/10/2026` | Báo "Ngày bắt đầu không được trước ngày thành lập đơn vị"; không lưu. |
| **TC_UC1.7_28** | Ngày bắt đầu đúng ngày thành lập (min của ngày thành lập) | R10 – X6 biên ngày thành lập | Như TC_UC1.7_14. | Đơn vị đích: `Đơn vị mới`, Nhân sự: `CB2026010`, Ngày bắt đầu: `15/10/2026` | Báo "Bổ nhiệm thành công"; `CB2026010` hiện trong danh sách `Đơn vị mới`, trạng thái `"Đang công tác"`, ngày bổ nhiệm `15/10/2026`. |
| **TC_UC1.7_29** | Điều chuyển nhân sự đang chờ xét | R7 – X4-N6 (Đang chờ xét × Điều chuyển) | Như TC_UC1.7_24. | Nhân sự: `CB2026010` (`Đang chờ xét`) | Báo "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; không lưu; `CB2026010` vẫn `"Đang chờ xét"`. |
| **TC_UC1.7_30** | Điều chuyển nhân sự đã thôi việc | R6 – X4-N2 (Đã thôi việc × Điều chuyển) | Như TC_UC1.7_24. | Nhân sự: `CB2025108` (`Đã thôi việc`) | Báo "Nhân sự đã thôi việc, không thể bổ nhiệm"; không lưu. |

*Ghi chú:* TC_UC1.7_04 để trống cả Đơn vị nguồn và Nhân sự là có chủ đích: theo trình tự sử dụng, Nhân sự được chọn sau Đơn vị nguồn; RB3 kiểm tra (1) Đơn vị nguồn trước (2) Nhân sự nên chỉ báo lỗi X3. TC_UC1.7_14, 16, 27, 28 đổi Đơn vị đích để lấy ngày thành lập / chức vụ trưởng tương ứng của X1.

#### Kiểm thử hộp trắng

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `appointEmployee(orgUnitId, data, userId)` – bổ nhiệm hoặc điều chuyển một nhân sự vào đơn vị `orgUnitId`. Điểm cuối API tham chiếu: `POST /api/org-units/:orgUnitId/assignments`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function appointEmployee(orgUnitId, data, userId) {
  const unit = await db.findOrgUnit(orgUnitId);                                // 1
  if (!unit || unit.status !== "active")                                       // 2
    throw new Error("Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm"); // 3
  if (data.startedOn < db.today())                                             // 4
    throw new Error("Ngày bắt đầu không được ở trong quá khứ");                // 5
  const employee = await db.findEmployeeById(data.employeeId);                 // 6
  if (!employee || employee.workStatus === "terminated")                       // 7
    throw new Error("Nhân sự đã thôi việc, không thể bổ nhiệm");               // 8
  if (employee.contractStatus !== "valid" && employee.contractStatus !== "renewal_wait") // 9
    throw new Error("Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"); // 10
  const active = await db.findActiveAssignments(data.employeeId);              // 11
  if (active.some((a) => a.orgUnitId === orgUnitId))                           // 12
    throw new Error("Nhân sự đã được bổ nhiệm tại đơn vị này");                // 13
  if (data.sourceOrgUnitId) {                                                  // 14
    if (data.sourceOrgUnitId === orgUnitId || !active.some((a) => a.orgUnitId === data.sourceOrgUnitId)) // 15
      throw new Error("Nhân sự không đang công tác tại đơn vị nguồn đã chọn"); // 16
    await db.endAssignment(data.employeeId, data.sourceOrgUnitId, data.startedOn); // 17
  } else if (employee.workStatus !== "pending" || active.length > 0) {         // 18
    throw new Error("Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"); // 19
  }
  const created = await db.insertAssignment(orgUnitId, data, userId);          // 20
  await db.updateEmployeeUnit(data.employeeId, orgUnitId, data.positionTitle); // 21
  return { id: created.id, message: "Bổ nhiệm thành công" };                   // 22
}
```

*Ghi chú:* `db.today()` trả về `2026-10-20`. Nếu `data.sourceOrgUnitId` rỗng nghĩa là bổ nhiệm nhân sự ở chế độ "Nhân sự chờ xét"; nếu có `sourceOrgUnitId` nghĩa là "Điều chuyển từ đơn vị khác". Tiền đề dữ liệu mẫu: `KHOA_CNTT` (`active`), `KHOA_CO_KHI` (`active`), `P_THIET_BI` (`dissolved`); `CB010` (`pending`, HĐ `valid`, chưa phân công); `CB001` (`working`, HĐ `valid`, đang phân công ở `KHOA_CNTT`); `CB011` (`pending`, HĐ `renewal_wait`); `CB005` (`terminated`); `CB004` (`working`, HĐ `no_contract`).

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: đơn vị không hoạt động"| n3[3]
    n2 -->|"S: đang hoạt động"| n4{4}
    n4 -->|"Đ: ngày bắt đầu < hôm nay"| n5[5]
    n4 -->|"S: >= hôm nay"| n6[6]
    n6 --> n7{7}
    n7 -->|"Đ: thôi việc / không có"| n8[8]
    n7 -->|"S: hợp lệ"| n9{9}
    n9 -->|"Đ: thiếu HĐ hiệu lực"| n10[10]
    n9 -->|"S: có HĐ hợp lệ"| n11[11]
    n11 --> n12{12}
    n12 -->|"Đ: đã ở đơn vị đích"| n13[13]
    n12 -->|"S: chưa ở đơn vị đích"| n14{14}
    n14 -->|"Đ: có đơn vị nguồn"| n15{15}
    n14 -->|"S: chờ xét"| n18{18}
    n15 -->|"Đ: sai đơn vị nguồn"| n16[16]
    n15 -->|"S: đúng nguồn"| n17[17]
    n18 -->|"Đ: không phải chờ xét"| n19[19]
    n18 -->|"S: đúng chờ xét"| n2022["20,21,22"]
    n17 --> n2022
    n3 --> E(((end)))
    n5 --> E
    n8 --> E
    n10 --> E
    n13 --> E
    n16 --> E
    n19 --> E
    n2022 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* hàm có 7 lệnh `throw` (3, 5, 8, 10, 13, 16, 19) và 2 nhánh thực thi ghi dữ liệu (nhánh Điều chuyển qua câu `17` và nhánh Chờ xét đi thẳng qua `18` Sai xuống `20, 21, 22`). Với 9 đường đi tương ứng V(G) = 9, mọi câu lệnh `1 … 22` đều được thực thi.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.7_01 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 18 → 20 → 21 → 22 → end | `orgUnitId` = `KHOA_CNTT`, `employeeId` = `CB010` (chờ xét, HĐ `valid`), `positionTitle` = "Giảng viên", `startedOn` = "2026-10-20" | "Bổ nhiệm thành công", lưu phân công và cập nhật đơn vị cho `CB010` | Đúng như mong đợi |
| WB_UC1.7_02 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 15 → 17 → 20 → 21 → 22 → end | `orgUnitId` = `KHOA_CO_KHI`, `employeeId` = `CB001` (đang ở `KHOA_CNTT`), `sourceOrgUnitId` = `KHOA_CNTT`, `startedOn` = "2026-10-25" | "Bổ nhiệm thành công", đóng phân công cũ ở `KHOA_CNTT` và tạo phân công mới ở `KHOA_CO_KHI` | Đúng như mong đợi |
| WB_UC1.7_03 | start → 1 → 2 → 3 → end | `orgUnitId` = `P_THIET_BI` (đã giải thể), `employeeId` = `CB010`, `startedOn` = "2026-10-20" | Lỗi "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" | Đúng như mong đợi |
| WB_UC1.7_04 | start → 1 → 2 → 4 → 5 → end | `orgUnitId` = `KHOA_CNTT`, `employeeId` = `CB010`, `startedOn` = "2026-10-19" | Lỗi "Ngày bắt đầu không được ở trong quá khứ" | Đúng như mong đợi |
| WB_UC1.7_05 | start → 1 → 2 → 4 → 6 → 7 → 8 → end | `orgUnitId` = `KHOA_CNTT`, `employeeId` = `CB005` (`terminated`), `startedOn` = "2026-10-20" | Lỗi "Nhân sự đã thôi việc, không thể bổ nhiệm" | Đúng như mong đợi |
| WB_UC1.7_06 | start → 1 → 2 → 4 → 6 → 7 → 9 → 10 → end | `orgUnitId` = `KHOA_CNTT`, `employeeId` = `CB004` (`no_contract`), `startedOn` = "2026-10-20" | Lỗi "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm" | Đúng như mong đợi |
| WB_UC1.7_07 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 13 → end | `orgUnitId` = `KHOA_CNTT`, `employeeId` = `CB001` (đang ở `KHOA_CNTT`), `startedOn` = "2026-10-20" | Lỗi "Nhân sự đã được bổ nhiệm tại đơn vị này" | Đúng như mong đợi |
| WB_UC1.7_08 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 15 → 16 → end | `orgUnitId` = `KHOA_CO_KHI`, `employeeId` = `CB001` (đang ở `KHOA_CNTT`), `sourceOrgUnitId` = `P_HANH_CHINH`, `startedOn` = "2026-10-20" | Lỗi "Nhân sự không đang công tác tại đơn vị nguồn đã chọn" | Đúng như mong đợi |
| WB_UC1.7_09 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 18 → 19 → end | `orgUnitId` = `KHOA_CO_KHI`, `employeeId` = `CB001` (đang công tác tại `KHOA_CNTT`), không truyền `sourceOrgUnitId`, `startedOn` = "2026-10-20" | Lỗi "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" | Đúng như mong đợi |

**Độ bao phủ C1 = 22/22 câu lệnh = 100%.**

*Kết luận C1:* bộ 9 ca **{WB_UC1.7_01 … WB_UC1.7_09}** đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* hàm có 8 điểm quyết định (2, 4, 7, 9, 12, 14, 15, 18) tương ứng 16 nhánh. Bộ 9 ca `WB_UC1.7_01 … 09` ở mục c đã đi qua đủ cả hai nhánh Đúng và Sai của mọi điểm quyết định.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!unit \|\| unit.status !== "active"` | WB_UC1.7_03 | WB_UC1.7_01, 02, 04..09 |
| 4 | `data.startedOn < db.today()` | WB_UC1.7_04 | WB_UC1.7_01, 02, 05..09 |
| 7 | `!employee \|\| employee.workStatus === "terminated"` | WB_UC1.7_05 | WB_UC1.7_01, 02, 06..09 |
| 9 | `contractStatus !== "valid" && contractStatus !== "renewal_wait"` | WB_UC1.7_06 | WB_UC1.7_01, 02, 07..09 |
| 12 | `active.some(a => a.orgUnitId === orgUnitId)` | WB_UC1.7_07 | WB_UC1.7_01, 02, 08, 09 |
| 14 | `data.sourceOrgUnitId` | WB_UC1.7_02, 08 | WB_UC1.7_01, 09 |
| 15 | `source === orgUnitId \|\| !active.some(source)` | WB_UC1.7_08 | WB_UC1.7_02 |
| 18 | `workStatus !== "pending" \|\| active.length > 0` | WB_UC1.7_09 | WB_UC1.7_01 |

Bảng ca kiểm thử C2 trùng với 9 ca `WB_UC1.7_01 … WB_UC1.7_09` ở mục c.

**Độ bao phủ C2 = 16/16 nhánh = 100%.**

*Độ phức tạp cyclomatic:* đồ thị ở mục b có N = 22 đỉnh (kể cả `start`, `end`), E = 29 cạnh, P = 8 điểm quyết định ⇒ V(G) = E − N + 2 = 29 − 22 + 2 = 9 = P + 1, khớp đúng 9 đường cơ sở `WB_UC1.7_01 … WB_UC1.7_09`.

*Kết luận C2:* bộ 9 ca **{WB_UC1.7_01 … WB_UC1.7_09}** đạt C2 = 100%.

**e) Đồ thị dòng điều khiển ứng với C3**

5 điểm quyết định phức hợp được tách theo đánh giá tắt:
- Câu 2: **2a** `!unit`, **2b** `unit.status !== "active"` (`||`).
- Câu 7: **7a** `!employee`, **7b** `employee.workStatus === "terminated"` (`||`).
- Câu 9: **9a** `contractStatus !== "valid"`, **9b** `contractStatus !== "renewal_wait"` (`&&`).
- Câu 15: **15a** `sourceOrgUnitId === orgUnitId`, **15b** `!active.some(sourceOrgUnitId)` (`||`).
- Câu 18: **18a** `workStatus !== "pending"`, **18b** `active.length > 0` (`||`).

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2a{"2a: !unit"}
    n2a -->|Đ| n3[3]
    n2a -->|S| n2b{"2b: !active"}
    n2b -->|Đ| n3
    n2b -->|S| n4{4}
    n4 -->|Đ| n5[5]
    n4 -->|S| n6[6]
    n6 --> n7a{"7a: !employee"}
    n7a -->|Đ| n8[8]
    n7a -->|S| n7b{"7b: terminated"}
    n7b -->|Đ| n8
    n7b -->|S| n9a{"9a: != valid"}
    n9a -->|Đ| n9b{"9b: != renewal_wait"}
    n9a -->|S| n11[11]
    n9b -->|Đ| n10[10]
    n9b -->|S| n11
    n11 --> n12{12}
    n12 -->|Đ| n13[13]
    n12 -->|S| n14{14}
    n14 -->|Đ| n15a{"15a: source==target"}
    n15a -->|Đ| n16[16]
    n15a -->|S| n15b{"15b: !active source"}
    n15b -->|Đ| n16
    n15b -->|S| n17[17]
    n14 -->|S| n18a{"18a: != pending"}
    n18a -->|Đ| n19[19]
    n18a -->|S| n18b{"18b: active>0"}
    n18b -->|Đ| n19
    n18b -->|S| n2022["20,21,22"]
    n17 --> n2022
    n3 --> E(((end)))
    n5 --> E
    n8 --> E
    n10 --> E
    n13 --> E
    n16 --> E
    n19 --> E
    n2022 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* bổ sung 5 ca để mỗi điều kiện con bên trái/phải của các biểu thức ngắn mạch đều nhận đủ Đúng và Sai: **WB_UC1.7_10** (`2a = Đ`: đơn vị không tồn tại), **WB_UC1.7_11** (`7a = Đ`: nhân sự không tồn tại), **WB_UC1.7_12** (`9a = Đ, 9b = S`: nhân sự có hợp đồng `"Chờ gia hạn"` vẫn hợp lệ), **WB_UC1.7_13** (`15a = Đ`: đơn vị nguồn trùng đơn vị đích dù chưa ở đơn vị đích), **WB_UC1.7_14** (`18a = S, 18b = Đ`: dữ liệu lệch trạng thái `pending` nhưng đã có phân công hoạt động).

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2a | `!unit` | WB_UC1.7_10 | WB_UC1.7_01..09, 11..14 |
| 2b | `unit.status !== "active"` | WB_UC1.7_03 | WB_UC1.7_01, 02, 04..09, 11..14 |
| 4 | `data.startedOn < db.today()` | WB_UC1.7_04 | WB_UC1.7_01, 02, 05..09, 11..14 |
| 7a | `!employee` | WB_UC1.7_11 | WB_UC1.7_01, 02, 05..09, 12..14 |
| 7b | `employee.workStatus === "terminated"` | WB_UC1.7_05 | WB_UC1.7_01, 02, 06..09, 12..14 |
| 9a | `contractStatus !== "valid"` | WB_UC1.7_06, 12 | WB_UC1.7_01 |
| 9b | `contractStatus !== "renewal_wait"` | WB_UC1.7_06 | WB_UC1.7_12 |
| 12 | `active.some(a => a.orgUnitId === orgUnitId)` | WB_UC1.7_07 | WB_UC1.7_01, 02, 08, 09, 12, 13, 14 |
| 14 | `data.sourceOrgUnitId` | WB_UC1.7_02, 08, 13 | WB_UC1.7_01, 09, 14 |
| 15a | `data.sourceOrgUnitId === orgUnitId` | WB_UC1.7_13 | WB_UC1.7_02, 08 |
| 15b | `!active.some(a => a.orgUnitId === source)` | WB_UC1.7_08 | WB_UC1.7_02 |
| 18a | `employee.workStatus !== "pending"` | WB_UC1.7_09 | WB_UC1.7_01, 14 |
| 18b | `active.length > 0` | WB_UC1.7_14 | WB_UC1.7_01 |

| Mã ca (bổ sung cho C3) | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.7_10 | start → 1 → 2a → 3 → end | `orgUnitId` = `u-404` (không tồn tại) | Lỗi "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" | Đúng như mong đợi |
| WB_UC1.7_11 | start → 1 → 2a → 2b → 4 → 6 → 7a → 8 → end | `orgUnitId` = `KHOA_CNTT`, `employeeId` = `CB999` (không tồn tại) | Lỗi "Nhân sự đã thôi việc, không thể bổ nhiệm" | Đúng như mong đợi |
| WB_UC1.7_12 | start → 1 → 2a → 2b → 4 → 6 → 7a → 7b → 9a → 9b → 11 → 12 → 14 → 18a → 18b → 20 → 21 → 22 → end | `orgUnitId` = `KHOA_CNTT`, `employeeId` = `CB011` (`pending`, HĐ `renewal_wait`), `startedOn` = "2026-10-20" | "Bổ nhiệm thành công" | Đúng như mong đợi |
| WB_UC1.7_13 | start → 1 → 2a → 2b → 4 → 6 → 7a → 7b → 9a → 11 → 12 → 14 → 15a → 16 → end | `orgUnitId` = `KHOA_CO_KHI`, `employeeId` = `CB001` (đang ở `KHOA_CNTT`), `sourceOrgUnitId` = `KHOA_CO_KHI` | Lỗi "Nhân sự không đang công tác tại đơn vị nguồn đã chọn" | Đúng như mong đợi |
| WB_UC1.7_14 | start → 1 → 2a → 2b → 4 → 6 → 7a → 7b → 9a → 11 → 12 → 14 → 18a → 18b → 19 → end | `orgUnitId` = `KHOA_CO_KHI`, `employee` có `workStatus = "pending"` nhưng `active` có phân công ở `KHOA_CNTT`, không truyền `sourceOrgUnitId` | Lỗi "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" | Đúng như mong đợi |

*(Kết hợp với 9 ca `WB_UC1.7_01 … WB_UC1.7_09` ở mục c.)*

**Độ bao phủ C3 = 26/26 giá trị điều kiện con = 100%.**

*Kết luận C3:* bộ 14 ca **{WB_UC1.7_01 … WB_UC1.7_14}** đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (23 đỉnh); đỉnh 1 là def 3 tham số `orgUnitId, data, userId`; các đỉnh `if` là đỉnh `Null`.

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `orgUnitId, data, userId` – def tham số |
| 2 | `const unit = await db.findOrgUnit(orgUnitId)` (câu 1) |
| 3 | `if (!unit \|\| unit.status !== "active")` (câu 2) |
| 4 | `throw ...` (câu 3) |
| 5 | `if (data.startedOn < db.today())` (câu 4) |
| 6 | `throw ...` (câu 5) |
| 7 | `const employee = await db.findEmployeeById(data.employeeId)` (câu 6) |
| 8 | `if (!employee \|\| employee.workStatus === "terminated")` (câu 7) |
| 9 | `throw ...` (câu 8) |
| 10 | `if (employee.contractStatus !== "valid" && employee.contractStatus !== "renewal_wait")` (câu 9) |
| 11 | `throw ...` (câu 10) |
| 12 | `const active = await db.findActiveAssignments(data.employeeId)` (câu 11) |
| 13 | `if (active.some((a) => a.orgUnitId === orgUnitId))` (câu 12) |
| 14 | `throw ...` (câu 13) |
| 15 | `if (data.sourceOrgUnitId)` (câu 14) |
| 16 | `if (data.sourceOrgUnitId === orgUnitId \|\| !active.some(...))` (câu 15) |
| 17 | `throw ...` (câu 16) |
| 18 | `await db.endAssignment(data.employeeId, data.sourceOrgUnitId, data.startedOn)` (câu 17) |
| 19 | `else if (employee.workStatus !== "pending" \|\| active.length > 0)` (câu 18) |
| 20 | `throw ...` (câu 19) |
| 21 | `const created = await db.insertAssignment(orgUnitId, data, userId)` (câu 20) |
| 22 | `await db.updateEmployeeUnit(data.employeeId, orgUnitId, data.positionTitle)` (câu 21) |
| 23 | `return { id: created.id, message: "Bổ nhiệm thành công" }` (câu 22) |

```mermaid
flowchart TD
    n1["1: orgUnitId, data, userId"] --> n2["2: unit = findOrgUnit(orgUnitId)"]
    n2 --> n3{"3: Null"}
    n3 -->|"không hoạt động"| n4(["4: throw"])
    n3 -->|"active"| n5{"5: Null"}
    n5 -->|"startedOn < today"| n6(["6: throw"])
    n5 -->|"startedOn >= today"| n7["7: employee = findEmployeeById(data.employeeId)"]
    n7 --> n8{"8: Null"}
    n8 -->|"thôi việc/null"| n9(["9: throw"])
    n8 -->|"hợp lệ"| n10{"10: Null"}
    n10 -->|"thiếu HĐ"| n11(["11: throw"])
    n10 -->|"có HĐ"| n12["12: active = findActiveAssignments(data.employeeId)"]
    n12 --> n13{"13: Null"}
    n13 -->|"đã ở đơn vị đích"| n14(["14: throw"])
    n13 -->|"chưa ở đích"| n15{"15: Null"}
    n15 -->|"có nguồn"| n16{"16: Null"}
    n16 -->|"sai nguồn"| n17(["17: throw"])
    n16 -->|"đúng nguồn"| n18["18: endAssignment(employeeId, sourceOrgUnitId, startedOn)"]
    n18 --> n21["21: created = insertAssignment(orgUnitId, data, userId)"]
    n15 -->|"chờ xét"| n19{"19: Null"}
    n19 -->|"không chờ xét"| n20(["20: throw"])
    n19 -->|"đúng chờ xét"| n21
    n21 --> n22["22: updateEmployeeUnit(employeeId, orgUnitId, positionTitle)"]
    n22 --> n23(["23: return"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {orgUnitId, data, userId} | {} |
| 2 | {unit} | {orgUnitId} |
| 3..6, 8..11, 13..17, 19..20 | {} | {} |
| 7 | {employee} | {data} |
| 12 | {active} | {data} |
| 18 | {} | {data} |
| 21 | {created} | {orgUnitId, data, userId} |
| 22 | {} | {data, orgUnitId} |
| 23 | {} | {created} |

*Bảng 2 – điều kiện và p-use của các cạnh* (các cạnh tuần tự còn lại là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (3, 4) | `!unit \|\| unit.status !== "active"` | {unit} |
| (3, 5) | `~(...)` | {unit} |
| (5, 6) | `data.startedOn < db.today()` | {data} |
| (5, 7) | `~(data.startedOn < db.today())` | {data} |
| (8, 9) | `!employee \|\| employee.workStatus === "terminated"` | {employee} |
| (8, 10) | `~(...)` | {employee} |
| (10, 11) | `contractStatus !== "valid" && contractStatus !== "renewal_wait"` | {employee} |
| (10, 12) | `~(...)` | {employee} |
| (13, 14) | `active.some(a => a.orgUnitId === orgUnitId)` | {active, orgUnitId} |
| (13, 15) | `~(...)` | {active, orgUnitId} |
| (15, 16) | `data.sourceOrgUnitId` | {data} |
| (15, 19) | `!data.sourceOrgUnitId` | {data} |
| (16, 17) | `source === orgUnitId \|\| !active.some(...)` | {data, orgUnitId, active} |
| (16, 18) | `~(...)` | {data, orgUnitId, active} |
| (19, 20) | `employee.workStatus !== "pending" \|\| active.length > 0` | {employee, active} |
| (19, 21) | `~(...)` | {employee, active} |

*Các biến:* hàm có **7 biến** – `orgUnitId`, `data`, `userId` (đỉnh 1), `unit` (đỉnh 2), `employee` (đỉnh 7), `active` (đỉnh 12), `created` (đỉnh 21).

*Complete-path* (từ đỉnh 1 tới đỉnh kết thúc):
- **P1** = 1-2-3-5-7-8-10-12-13-15-19-21-22-23 (Bổ nhiệm chờ xét hợp lệ)
- **P2** = 1-2-3-5-7-8-10-12-13-15-16-18-21-22-23 (Điều chuyển hợp lệ)
- **P3** = 1-2-3-4 (`!unit || !active`)
- **P4** = 1-2-3-5-6 (`startedOn < today`)
- **P5** = 1-2-3-5-7-8-9 (`!employee || terminated`)
- **P6** = 1-2-3-5-7-8-10-11 (thiếu HĐ)
- **P7** = 1-2-3-5-7-8-10-12-13-14 (đã ở đơn vị đích)
- **P8** = 1-2-3-5-7-8-10-12-13-15-16-17 (sai đơn vị nguồn)
- **P9** = 1-2-3-5-7-8-10-12-13-15-19-20 (không phải chờ xét)

*Các cặp def – use, du-path và bộ đường đạt độ đo theo từng biến:* (mỗi biến chỉ def 1 lần nên mọi đường đều def-clear)

| Biến | Def tại | Use chính | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| `orgUnitId` | 1 | c-use 2, 21, 22 (qua P1 & P2); p-use (13,14), (13,15), (16,17), (16,18) | {P1} | {P1, P2} | {P1, P2, P7, P8} | {P1, P2, P7, P8} |
| `data` | 1 | c-use 7, 12, 18, 21, 22 (qua P1 & P2); p-use (5,6), (5,7), (15,16), (15,19), (16,17), (16,18) | {P1} | {P1, P2} | {P1, P2, P4, P8} | {P1, P2, P4, P8} |
| `userId` | 1 | c-use 21 (qua 15→19→21 ở P1 và 15→16→18→21 ở P2) | {P1} | {P1, P2} | không có p-use | {P1, P2} |
| `unit` | 2 | p-use (3,4), (3,5) | {P1} | không có c-use | {P1, P3} | {P1, P3} |
| `employee` | 7 | p-use (8,9), (8,10), (10,11), (10,12), (19,20), (19,21) | {P1} | không có c-use | {P1, P5, P6, P9} | {P1, P5, P6, P9} |
| `active` | 12 | p-use (13,14), (13,15), (16,17), (16,18), (19,20), (19,21) | {P1} | không có c-use | {P1, P2, P7, P8, P9} | {P1, P2, P7, P8, P9} |
| `created` | 21 | c-use 23 (`21-22-23`) | {P1} | {P1} | không có p-use | {P1} |

*Bảng ca kiểm thử dòng dữ liệu:*

| Mã ca | Đường đi | Đầu vào chính | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.7_01 | P1 | `KHOA_CNTT`, `CB010` (chờ xét, `valid`), `2026-10-20` | "Bổ nhiệm thành công" | Đúng như mong đợi | All-defs cả 7 biến; c-use `created`; p-use (19,21) |
| DF_UC1.7_02 | P2 | `KHOA_CO_KHI`, `CB001`, nguồn `KHOA_CNTT`, `2026-10-25` | "Bổ nhiệm thành công" | Đúng như mong đợi | Du-path nhánh 15→16→18→21 của `orgUnitId`, `data`, `userId`; p-use (16,18) |
| DF_UC1.7_03 | P3 | `P_THIET_BI` (`dissolved`), `CB010` | Lỗi đơn vị không hoạt động | Đúng như mong đợi | All-p-uses của `unit` (3,4) |
| DF_UC1.7_04 | P4 | `KHOA_CNTT`, `CB010`, `startedOn = 2026-10-19` | Lỗi ngày bắt đầu quá khứ | Đúng như mong đợi | p-use (5,6) của `data` |
| DF_UC1.7_05 | P5 | `KHOA_CNTT`, `CB005` (`terminated`) | Lỗi nhân sự đã thôi việc | Đúng như mong đợi | p-use (8,9) của `employee` |
| DF_UC1.7_06 | P6 | `KHOA_CNTT`, `CB004` (`no_contract`) | Lỗi thiếu hợp đồng hiệu lực | Đúng như mong đợi | p-use (10,11) của `employee` |
| DF_UC1.7_07 | P7 | `KHOA_CNTT`, `CB001` (đang ở `KHOA_CNTT`) | Lỗi đã bổ nhiệm tại đơn vị này | Đúng như mong đợi | p-use (13,14) của `active`, `orgUnitId` |
| DF_UC1.7_08 | P8 | `KHOA_CO_KHI`, `CB001`, nguồn `P_HANH_CHINH` | Lỗi sai đơn vị nguồn | Đúng như mong đợi | p-use (16,17) của `data`, `orgUnitId`, `active` |
| DF_UC1.7_09 | P9 | `KHOA_CO_KHI`, `CB001`, không có nguồn | Lỗi phải chọn điều chuyển | Đúng như mong đợi | All-p-uses còn lại của `employee`, `active` (19,20) |

*Kết luận dòng dữ liệu:* bộ 9 ca **{DF_UC1.7_01 … DF_UC1.7_09}** (trùng WB_UC1.7_01 … 09) đạt **All-du-paths** cho cả 7 biến, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

#### Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `appointEmployee(orgUnitId, data, userId)`; mã kiểm thử nằm trong khối `describe("appointEmployee …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function appointEmployee(orgUnitId, data, userId) {
  const unit = await db.findOrgUnit(orgUnitId);                                // 1
  if (!unit || unit.status !== "active")                                       // 2
    throw new Error("Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm"); // 3
  if (data.startedOn < db.today())                                             // 4
    throw new Error("Ngày bắt đầu không được ở trong quá khứ");                // 5
  const employee = await db.findEmployeeById(data.employeeId);                 // 6
  if (!employee || employee.workStatus === "terminated")                       // 7
    throw new Error("Nhân sự đã thôi việc, không thể bổ nhiệm");               // 8
  if (employee.contractStatus !== "valid" && employee.contractStatus !== "renewal_wait") // 9
    throw new Error("Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"); // 10
  const active = await db.findActiveAssignments(data.employeeId);              // 11
  if (active.some((a) => a.orgUnitId === orgUnitId))                           // 12
    throw new Error("Nhân sự đã được bổ nhiệm tại đơn vị này");                // 13
  if (data.sourceOrgUnitId) {                                                  // 14
    if (data.sourceOrgUnitId === orgUnitId || !active.some((a) => a.orgUnitId === data.sourceOrgUnitId)) // 15
      throw new Error("Nhân sự không đang công tác tại đơn vị nguồn đã chọn"); // 16
    await db.endAssignment(data.employeeId, data.sourceOrgUnitId, data.startedOn); // 17
  } else if (employee.workStatus !== "pending" || active.length > 0) {         // 18
    throw new Error("Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"); // 19
  }
  const created = await db.insertAssignment(orgUnitId, data, userId);          // 20
  await db.updateEmployeeUnit(data.employeeId, orgUnitId, data.positionTitle); // 21
  return { id: created.id, message: "Bổ nhiệm thành công" };                   // 22
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào:* `orgUnitId`, `data` (`employeeId`, `sourceOrgUnitId`, `positionTitle`, `startedOn`), `userId` và stub `db.findOrgUnit`, `db.today` (`"2026-10-09"`), `db.findEmployeeById`, `db.findActiveAssignments`. *Đầu ra:* trả về `{ id, message: "Bổ nhiệm thành công" }` kèm đóng phân công cũ (`db.endAssignment` khi điều chuyển) và cập nhật đơn vị (`db.updateEmployeeUnit`), hoặc ném 7 thông báo lỗi theo câu 3, 5, 8, 10, 13, 16, 19.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào chính | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 2 `unit.status !== "active"` | Đ / S | `TT_GIAI_THE` vs `KHOA_CNTT` | Lỗi đơn vị không còn hoạt động | UT_03 / UT_01 |
| Câu 4 `startedOn < today` | Đ / S | `2026-10-08` vs `2027-05-20` | Lỗi ngày bắt đầu ở quá khứ | UT_04 / UT_01 |
| Câu 7 `terminated` | Đ / S | `HS_NGHI` vs `HS_CB010` | Lỗi nhân sự đã thôi việc | UT_05 / UT_01 |
| Câu 9 `contractStatus` (`&&`) | `valid` / `renewal_wait` / `none` | `HS_CB010` / `HS_CB012` / `HS_CB015` | `valid` và `renewal_wait` thành công; `none` báo lỗi | UT_01, 07, 06 |
| Câu 12 trùng đơn vị đích | Đ / S | `HS_CB001` vào `KHOA_CNTT` | Lỗi đã bổ nhiệm tại đơn vị này | UT_08 / UT_01 |
| Câu 14 + 15 Điều chuyển | Đ / S | `HS_CB011` từ `PHONG_TB` vs `KHOA_CNTT` | Thành công gọi `endAssignment` / Lỗi sai nguồn | UT_02 / UT_09 |
| Câu 14 + 18 Chờ xét | Đ / S | `HS_CB011` (`working`) vs `HS_CB010` (`pending`) | Lỗi chọn sai mode / Thành công không gọi `endAssignment` | UT_10 / UT_01 |

*Ca bổ sung theo đặc tả kiểm tra chéo ngữ nghĩa (RB5):*
- Chưa kiểm tra `startedOn >= unit.foundedOn` (**UT_UC1.7_11** từ `TC_UC1.7_14` phát hiện **BUG_UC1.7_01**).
- Chưa kiểm tra đơn vị đã có người giữ chức vụ trưởng duy nhất (**UT_UC1.7_12** từ `TC_UC1.7_16` phát hiện **BUG_UC1.7_02**).

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.7_01 | WB_UC1.7_01 | TC_UC1.7_17 | `KHOA_CNTT`, `HS_CB010` (chờ xét, `valid`), `2027-05-20` | `"Bổ nhiệm thành công"`, không gọi `endAssignment` | Đạt |
| UT_UC1.7_02 | WB_UC1.7_02 | TC_UC1.7_23 | `KHOA_CNTT`, `HS_CB011`, nguồn `PHONG_TB`, `2026-10-15` | `"Bổ nhiệm thành công"`, gọi `endAssignment` | Đạt |
| UT_UC1.7_03 | WB_UC1.7_03 | TC_UC1.7_01 | `TT_GIAI_THE`, `HS_CB010` | Lỗi đơn vị không còn hoạt động | Đạt |
| UT_UC1.7_04 | WB_UC1.7_04 | TC_UC1.7_09 | `KHOA_CNTT`, `HS_CB010`, `startedOn = 2026-10-08` | Lỗi ngày bắt đầu ở quá khứ | Đạt |
| UT_UC1.7_05 | WB_UC1.7_05 | TC_UC1.7_10 | `KHOA_CNTT`, `HS_NGHI` (`terminated`) | Lỗi nhân sự đã thôi việc | Đạt |
| UT_UC1.7_06 | WB_UC1.7_06 | TC_UC1.7_11 | `KHOA_CNTT`, `HS_CB015` (`none`) | Lỗi chưa có hợp đồng hiệu lực | Đạt |
| UT_UC1.7_07 | WB_UC1.7_12 | TC_UC1.7_22 | `KHOA_CNTT`, `HS_CB012` (`renewal_wait`), `Trưởng khoa` | `"Bổ nhiệm thành công"` | Đạt |
| UT_UC1.7_08 | WB_UC1.7_07 | TC_UC1.7_12 | `KHOA_CNTT`, `HS_CB001` (đang ở `KHOA_CNTT`) | Lỗi đã bổ nhiệm tại đơn vị này | Đạt |
| UT_UC1.7_09 | WB_UC1.7_08, 13 | TC_UC1.7_05 | `KHOA_CNTT`, `HS_CB011`, nguồn `KHOA_CNTT` | Lỗi không đang công tác tại đơn vị nguồn | Đạt |
| UT_UC1.7_10 | WB_UC1.7_09 | TC_UC1.7_13 | `KHOA_CNTT`, `HS_CB011` (`working`), mode Chờ xét | Lỗi vui lòng chọn hình thức điều chuyển | Đạt |
| UT_UC1.7_11 | – (RB5 cross-field) | TC_UC1.7_14 | `DON_VI_MOI` (`foundedOn = 2026-10-15`), `startedOn = 2026-10-10` | Lỗi ngày bắt đầu trước ngày thành lập đơn vị | **Không đạt** – `promise resolved ...` |
| UT_UC1.7_12 | – (RB5 cross-field) | TC_UC1.7_16 | `KHOA_CO_KHI` (đã có `Trưởng khoa`), bổ nhiệm `Trưởng khoa` | Lỗi đơn vị đã có người giữ chức vụ trưởng | **Không đạt** – `promise resolved ...` |

**d) Mã kiểm thử**

```ts
describe("appointEmployee – UC 1.7 Bổ nhiệm và điều chuyển nhân sự", () => {
  test("UT_UC1.7_01 Test_AppointEmployee_BoNhiemMoiHopLe_ThanhCong", async () => {
    // Dữ liệu: TC_UC1.7_17
    givenAssignmentData();
    const res = await appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_CB010.id, positionTitle: "Không chức vụ", startedOn: "2027-05-20",
    }, ACTOR);
    expect(res).toEqual({ id: "as-new", message: "Bổ nhiệm thành công" });
    expect(db.endAssignment).not.toHaveBeenCalled();
    expect(db.updateEmployeeUnit).toHaveBeenCalledWith(HS_CB010.id, KHOA_CNTT.id, "Không chức vụ");
  });

  test("UT_UC1.7_02 Test_AppointEmployee_DieuChuyenHopLe_DongBoNhiemCu", async () => {
    // Dữ liệu: TC_UC1.7_23
    givenAssignmentData();
    const res = await appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_CB011.id, sourceOrgUnitId: PHONG_TB.id, positionTitle: "Giảng viên", startedOn: "2026-10-15",
    }, ACTOR);
    expect(res).toEqual({ id: "as-new", message: "Bổ nhiệm thành công" });
    expect(db.endAssignment).toHaveBeenCalledWith(HS_CB011.id, PHONG_TB.id, "2026-10-15");
  });

  test("UT_UC1.7_03 Test_AppointEmployee_DonViDaGiaiThe_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_01
    givenAssignmentData();
    await expect(appointEmployee(TT_GIAI_THE.id, {
      employeeId: HS_CB010.id, positionTitle: "Không chức vụ", startedOn: "2027-05-20",
    }, ACTOR)).rejects.toThrow("Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm");
  });

  test("UT_UC1.7_04 Test_AppointEmployee_NgayBatDauQuaKhu_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_09
    givenAssignmentData();
    await expect(appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_CB010.id, positionTitle: "Không chức vụ", startedOn: "2026-10-08",
    }, ACTOR)).rejects.toThrow("Ngày bắt đầu không được ở trong quá khứ");
  });

  test("UT_UC1.7_05 Test_AppointEmployee_NhanSuDaThoiViec_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_10
    givenAssignmentData();
    await expect(appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_NGHI.id, positionTitle: "Không chức vụ", startedOn: "2027-05-20",
    }, ACTOR)).rejects.toThrow("Nhân sự đã thôi việc, không thể bổ nhiệm");
  });

  test("UT_UC1.7_06 Test_AppointEmployee_NhanSuChuaHopDong_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_11
    givenAssignmentData();
    await expect(appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_CB015.id, positionTitle: "Không chức vụ", startedOn: "2027-05-20",
    }, ACTOR)).rejects.toThrow("Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm");
  });

  test("UT_UC1.7_07 Test_AppointEmployee_HopDongChoGiaHan_VanHopLe", async () => {
    // Dữ liệu: TC_UC1.7_22
    givenAssignmentData();
    const res = await appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_CB012.id, positionTitle: "Trưởng khoa", startedOn: "2026-10-15",
    }, ACTOR);
    expect(res.message).toBe("Bổ nhiệm thành công");
  });

  test("UT_UC1.7_08 Test_AppointEmployee_DaBoNhiemTaiDonViDich_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_12
    givenAssignmentData();
    await expect(appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_CB001.id, positionTitle: "Không chức vụ", startedOn: "2027-05-20",
    }, ACTOR)).rejects.toThrow("Nhân sự đã được bổ nhiệm tại đơn vị này");
  });

  test("UT_UC1.7_09 Test_AppointEmployee_DieuChuyenSaiDonViNguon_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_05
    givenAssignmentData();
    await expect(appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_CB011.id, sourceOrgUnitId: KHOA_CNTT.id, positionTitle: "Giảng viên", startedOn: "2026-10-15",
    }, ACTOR)).rejects.toThrow("Nhân sự không đang công tác tại đơn vị nguồn đã chọn");
  });

  test("UT_UC1.7_10 Test_AppointEmployee_NhanSuDangCongTacChonModeChoXet_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_13
    givenAssignmentData();
    await expect(appointEmployee(KHOA_CNTT.id, {
      employeeId: HS_CB011.id, positionTitle: "Không chức vụ", startedOn: "2026-10-15",
    }, ACTOR)).rejects.toThrow("Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển");
  });

  // 2 ca dưới thiết kế theo đặc tả semantic cross-field UC 1.7 (phát hiện BUG_UC1.7_01, BUG_UC1.7_02)
  test("UT_UC1.7_11 Test_AppointEmployee_NgayBatDauTruocNgayThanhLapDonVi_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_14
    givenAssignmentData();
    await expect(appointEmployee(DON_VI_MOI.id, {
      employeeId: HS_CB010.id, positionTitle: "Không chức vụ", startedOn: "2026-10-10",
    }, ACTOR), "đặc tả RB5: ngày bắt đầu không được trước ngày thành lập đơn vị")
      .rejects.toThrow("Ngày bắt đầu không được trước ngày thành lập đơn vị");
  });

  test("UT_UC1.7_12 Test_AppointEmployee_DonViDaCoTruongKhoa_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_16
    givenAssignmentData();
    await expect(appointEmployee(KHOA_CO_KHI.id, {
      employeeId: HS_CB010.id, positionTitle: "Trưởng khoa", startedOn: "2027-05-20",
    }, ACTOR), "đặc tả RB5: đơn vị đã có người giữ chức vụ trưởng")
      .rejects.toThrow("Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới");
  });
});
```

**e) Giải thích mã kiểm thử**

- **Arrange:** `givenAssignmentData()` thiết lập 5 đơn vị (`KHOA_CNTT`, `KHOA_CO_KHI`, `PHONG_TB`, `DON_VI_MOI`, `TT_GIAI_THE`), 6 nhân sự với các trạng thái công tác/hợp đồng khác nhau và lịch sử phân công đang hoạt động (`HS_CB001` tại `KHOA_CNTT`, `HS_CB011` tại `PHONG_TB`).
- **Act:** gọi `appointEmployee(orgUnitId, data, ACTOR)`.
- **Assert:** kiểm tra `"Bổ nhiệm thành công"` cùng `db.updateEmployeeUnit` / `db.endAssignment` ở các ca thành công; kiểm tra `rejects.toThrow(...)` ở các ca lỗi; `UT_UC1.7_11` và `UT_UC1.7_12` phát hiện 2 lỗi kiểm tra chéo ngữ nghĩa RB5 trong mã rút gọn.

##### Tổng hợp kiểm thử đơn vị của thành viên

**a) Kết quả chạy Vitest**

```text
 ✓ createAccount – UC 1.5 Thêm mới tài khoản người dùng (9)
   ✓ UT_UC1.5_01 Test_CreateAccount_DuLieuHopLe_TaoVaLienKetHoSo 4ms
   ✓ UT_UC1.5_02 Test_CreateAccount_EmailDaTonTai_BaoLoi 2ms
   ✓ UT_UC1.5_03 Test_CreateAccount_HoSoKhongTonTai_BaoLoi 0ms
   ✓ UT_UC1.5_04 Test_CreateAccount_HoSoDaCoTaiKhoan_BaoLoi 0ms
   ✓ UT_UC1.5_05 Test_CreateAccount_VaiTroKhongHopLe_BaoLoi 0ms
   ✓ UT_UC1.5_06 Test_CreateAccount_EmailKhacHoaThuong_VanBaoTrung 0ms
   × UT_UC1.5_07 Test_CreateAccount_EmailSaiDinhDang_BaoLoi 11ms
     → promise resolved "{ username: 'cb010', …(1) }" instead of rejecting
   × UT_UC1.5_08 Test_CreateAccount_HoSoDaThoiViec_BaoLoi 1ms
     → promise resolved "{ username: 'cb2025108', …(1) }" instead of rejecting
   × UT_UC1.5_09 Test_CreateAccount_TrungTenDangNhap_BaoLoi 1ms
     → promise resolved "{ username: 'cb016', …(1) }" instead of rejecting
 ✓ createEvaluation – UC 1.6 Ghi nhận đánh giá cho nhân sự (11)
   ✓ UT_UC1.6_01 Test_CreateEvaluation_KhenThuongHopLe_LuuVaGhiLog 1ms
   ✓ UT_UC1.6_02 Test_CreateEvaluation_KyLuatHopLe_KhongTraTrungSoQD 0ms
   ✓ UT_UC1.6_03 Test_CreateEvaluation_NhanSuKhongTonTai_BaoLoi 0ms
   ✓ UT_UC1.6_04 Test_CreateEvaluation_NhanSuDaThoiViec_BaoLoi 0ms
   ✓ UT_UC1.6_05 Test_CreateEvaluation_KhenThuongThieuSoQD_BaoLoi 0ms
   ✓ UT_UC1.6_06 Test_CreateEvaluation_KyLuatThieuLyDo_BaoLoi 0ms
   ✓ UT_UC1.6_07 Test_CreateEvaluation_NgayQDSauHomNay_BaoLoi 0ms
   ✓ UT_UC1.6_08 Test_CreateEvaluation_TrungSoQDCungNam_BaoLoi 0ms
   ✓ UT_UC1.6_09 Test_CreateEvaluation_TrungSoQDKhacNam_VanHopLe 0ms
   × UT_UC1.6_10 Test_CreateEvaluation_NgayQDTruocNgayTuyenDung_BaoLoi 1ms
     → promise resolved "{ id: 'ev-new', …(2) }" instead of rejecting
   × UT_UC1.6_11 Test_CreateEvaluation_KhenThuongTinhThanCoTien_BaoLoi 1ms
     → promise resolved "{ id: 'ev-new', …(2) }" instead of rejecting
 ✓ appointEmployee – UC 1.7 Bổ nhiệm và điều chuyển nhân sự (12)
   ✓ UT_UC1.7_01 Test_AppointEmployee_BoNhiemMoiHopLe_ThanhCong 1ms
   ✓ UT_UC1.7_02 Test_AppointEmployee_DieuChuyenHopLe_DongBoNhiemCu 0ms
   ✓ UT_UC1.7_03 Test_AppointEmployee_DonViDaGiaiThe_BaoLoi 0ms
   ✓ UT_UC1.7_04 Test_AppointEmployee_NgayBatDauQuaKhu_BaoLoi 0ms
   ✓ UT_UC1.7_05 Test_AppointEmployee_NhanSuDaThoiViec_BaoLoi 0ms
   ✓ UT_UC1.7_06 Test_AppointEmployee_NhanSuChuaHopDong_BaoLoi 0ms
   ✓ UT_UC1.7_07 Test_AppointEmployee_HopDongChoGiaHan_VanHopLe 0ms
   ✓ UT_UC1.7_08 Test_AppointEmployee_DaBoNhiemTaiDonViDich_BaoLoi 0ms
   ✓ UT_UC1.7_09 Test_AppointEmployee_DieuChuyenSaiDonViNguon_BaoLoi 0ms
   ✓ UT_UC1.7_10 Test_AppointEmployee_NhanSuDangCongTacChonModeChoXet_BaoLoi 0ms
   × UT_UC1.7_11 Test_AppointEmployee_NgayBatDauTruocNgayThanhLapDonVi_BaoLoi 1ms
     → promise resolved "{ id: 'as-new', …(1) }" instead of rejecting
   × UT_UC1.7_12 Test_AppointEmployee_DonViDaCoTruongKhoa_BaoLoi 1ms
     → promise resolved "{ id: 'as-new', …(1) }" instead of rejecting
 Test Files  1 failed (1)
      Tests  7 failed | 25 passed (32)
   Duration  803ms
```

**b) Độ bao phủ trên mã rút gọn**

```text
-------------------|---------|----------|---------|-------------------
File               | % Stmts | % Branch | % Funcs | % Lines
-------------------|---------|----------|---------|-------------------
  auth.service.ts  |     100 |      100 |     100 |     100
-------------------|---------|----------|---------|-------------------
```

Công cụ xác nhận bộ test đạt **100% câu lệnh (C1)** và **100% nhánh (C2)** trên cả 3 hàm trong `auth.service.ts`.

**c) Sai khác giữa mã rút gọn và đặc tả**

Các mã lỗi dưới đây ghi nhận hành vi của hàm rút gọn khi chạy với stub; chưa xác nhận lỗi trên HRMS.

| Mã lỗi (ca phát hiện) | Mô tả và nguyên nhân | Đề xuất sửa |
| :--- | :--- | :--- |
| BUG_UC1.5_01<br>(UT_UC1.5_07, dữ liệu TC_UC1.5_05) | Tạo được tài khoản với email **sai định dạng** (`long.dvtlu.edu.vn`, hoặc có khoảng trắng giữa / dấu `..` liên tiếp). *Nguyên nhân:* `createAccount` chưa kiểm tra định dạng email. | Sau câu 1 thêm kiểm tra cấu trúc email (không khoảng trắng, không `..`, không chấm đầu/cuối phần tên hoặc nhãn miền, đúng dạng `tên@tên-miền` đuôi `≥ 2` chữ cái) |
| BUG_UC1.5_02<br>(UT_UC1.5_08, dữ liệu TC_UC1.5_21) | Tạo được tài khoản cho nhân sự **đã thôi việc** (`CB2025108`). *Nguyên nhân:* câu 6 chỉ kiểm tra `!employee \|\| employee.userId`, không kiểm tra `employee.workStatus === "terminated"`. | Sau câu 6 thêm `if (employee.workStatus === "terminated") throw new Error("Không thể tạo tài khoản cho nhân sự đã thôi việc")` |
| BUG_UC1.5_03<br>(UT_UC1.5_09, dữ liệu TC_UC1.5_22) | Tạo được tài khoản ngay cả khi `staffCode` viết thường trùng `username` của tài khoản khác (`CB016`). *Nguyên nhân:* `createAccount` thiếu bước truy vấn `findUserByUsername(employee.staffCode.toLowerCase())` như `accounts.service.ts` của HRMS. | Trước câu 11 thêm kiểm tra trùng `username` theo `staffCode.toLowerCase()`, trùng thì ném lỗi `"Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác"` |
| BUG_UC1.6_01<br>(UT_UC1.6_10, dữ liệu TC_UC1.6_10) | Cho phép ghi nhận quyết định có `decisionOn` (`2020-08-31`) **trước ngày tuyển dụng** `hiredOn` (`2020-09-01`) của nhân sự. *Nguyên nhân:* câu 10 chỉ kiểm tra chặn trên `decisionOn <= today`, bỏ sót chặn dưới `decisionOn >= employee.hiredOn`. | Sau câu 10 thêm `if (data.decisionOn < employee.hiredOn) throw new Error(...)` |
| BUG_UC1.6_02<br>(UT_UC1.6_11, dữ liệu TC_UC1.6_21) | Cho phép lưu **Khen thưởng tinh thần** kèm `rewardAmount = 500000 > 0`. *Nguyên nhân:* `createEvaluation` không kiểm tra chéo giữa `rewardType` và `rewardAmount`. | Kiểm tra nếu `rewardType === "Khen thưởng tinh thần"` và `Number(rewardAmount) > 0` thì báo lỗi |
| BUG_UC1.7_01<br>(UT_UC1.7_11, dữ liệu TC_UC1.7_14) | Cho phép bổ nhiệm ngày bắt đầu (`2026-10-10`) **trước ngày thành lập đơn vị** (`2026-10-15`). *Nguyên nhân:* câu 4 chỉ so `startedOn < today`, không đối chiếu với `unit.foundedOn`. | Sau câu 4 kiểm tra thêm `if (data.startedOn < unit.foundedOn) throw new Error(...)` |
| BUG_UC1.7_02<br>(UT_UC1.7_12, dữ liệu TC_UC1.7_16) | Cho phép bổ nhiệm thêm **Trưởng khoa** vào `Khoa Cơ khí` dù đơn vị đã có Trưởng khoa đương nhiệm. *Nguyên nhân:* `appointEmployee` không truy vấn `db.hasHeadPosition(orgUnitId, data.positionTitle)`. | Kiểm tra chức vụ trưởng duy nhất bằng `db.hasHeadPosition` trước khi chèn phân công |

**Tổng hợp kiểm thử đơn vị – Nguyễn Hồng Phúc (2351170611)**

| Use Case | Đơn vị (hàm) | Số test | Đạt | Không đạt | Bao phủ câu lệnh / nhánh |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1.5 Thêm mới tài khoản người dùng | `createAccount()` | 9 | 6 | 3 | 100% / 100% |
| 1.6 Ghi nhận đánh giá cho nhân sự | `createEvaluation()` | 11 | 9 | 2 | 100% / 100% |
| 1.7 Bổ nhiệm và điều chuyển nhân sự | `appointEmployee()` | 12 | 10 | 2 | 100% / 100% |
| **Tổng** | | **32** | **25** | **7** | |

#### Kiểm thử tự động

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.7-bo-nhiem-dieu-chuyen.spec.ts`. Trong 30 ca hộp đen đã thiết kế: **16 đạt / 14 không đạt / 0 chưa có kết quả** trong báo cáo chạy (tỷ lệ đạt 53,3%).

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.7_01 | Đơn vị đích đã giải thể | Đơn vị đích: `Trung tâm Tin học` (Giải thể) | Báo "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm"; không mở hộp thoại. | `TC_UC1.7_01` (mục b) |
| TC_UC1.7_02 | Đơn vị đích đã sáp nhập | Đơn vị đích: `Phòng Quản trị` (Sáp nhập) | Như TC_UC1.7_01. | `TC_UC1.7_02` (mục b) |
| TC_UC1.7_03 | Nhấn "Hủy" trên hộp thoại | Bộ chuẩn | Đóng hộp thoại; `CB2026010` vẫn `"Đang chờ xét"`, không có bổ nhiệm mới. | `TC_UC1.7_03` (mục b) |
| TC_UC1.7_04 | Điều chuyển nhưng chưa chọn Đơn vị nguồn | Loại: `Điều chuyển`, Đơn vị nguồn: *(trống)*, Ngày bắt đầu: `20/05/2027` | Báo "Vui lòng chọn đơn vị nguồn để điều chuyển"; không lưu. | `TC_UC1.7_04` (mục b) |
| TC_UC1.7_05 | Đơn vị nguồn trùng Đơn vị đích | Loại: `Điều chuyển`, Đơn vị nguồn: `Khoa CNTT`, Nhân sự: `CB2026001` | Báo "Đơn vị nguồn không được trùng đơn vị đích"; không lưu. | `TC_UC1.7_05` (mục b) |
| TC_UC1.7_06 | Chưa chọn nhân sự | Nhân sự: *(chưa chọn)* | Báo "Vui lòng nhập đầy đủ thông tin"; không lưu. | `TC_UC1.7_06` (mục b) |
| TC_UC1.7_07 | Ngày bắt đầu để trống | Ngày bắt đầu: *(trống)* | Báo "Vui lòng nhập đầy đủ thông tin"; không lưu. | `TC_UC1.7_07` (mục b) |
| TC_UC1.7_08 | Ngày bắt đầu không có thật | Ngày bắt đầu: `31/11/2026` | Báo "Ngày bắt đầu không hợp lệ"; không lưu. | `TC_UC1.7_08` (mục b) |
| TC_UC1.7_09 | Ngày bắt đầu ở quá khứ (min-) | Ngày bắt đầu: `08/10/2026` (hôm nay `09/10/2026`) | Báo "Ngày bắt đầu không được ở trong quá khứ"; không lưu. | `TC_UC1.7_09` (mục b) |
| TC_UC1.7_10 | Nhân sự đã thôi việc | Nhân sự: `CB2025108` (`Đã thôi việc`) | Báo "Nhân sự đã thôi việc, không thể bổ nhiệm"; không lưu. | `TC_UC1.7_10` (mục b) |
| TC_UC1.7_11 | Nhân sự chưa có hợp đồng hợp lệ | Nhân sự: `CB2026015` (`Chưa hợp đồng`) | Báo "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"; không lưu. | `TC_UC1.7_11` (mục b) |
| TC_UC1.7_12 | Nhân sự đã bổ nhiệm tại đơn vị đích | Nhân sự: `CB2026001` (đang ở `Khoa CNTT`) | Báo "Nhân sự đã được bổ nhiệm tại đơn vị này"; không lưu. | `TC_UC1.7_12` (mục b) |
| TC_UC1.7_13 | Nhân sự đang ở đơn vị khác nhưng chọn Chờ xét | Loại: `Nhân sự chờ xét`, Nhân sự: `CB2026011` (đang ở `Phòng Thiết bị`) | Báo "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"; không lưu. | `TC_UC1.7_13` (mục b) |
| TC_UC1.7_14 | Ngày bắt đầu trước ngày thành lập đơn vị | Đơn vị đích: `Đơn vị mới`, Nhân sự: `CB2026010`, Ngày bắt đầu: `10/10/2026` | Báo "Ngày bắt đầu không được trước ngày thành lập đơn vị"; không lưu. | `TC_UC1.7_14` (mục b) |
| TC_UC1.7_15 | Ngày bắt đầu sau ngày hết hạn HĐ (max+) | Ngày bắt đầu: `01/01/2028` (HĐ `CB2026010` hết hạn `31/12/2027`) | Báo "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự"; không lưu. | `TC_UC1.7_15` (mục b) |
| TC_UC1.7_16 | Đơn vị đã có người giữ chức vụ trưởng | Đơn vị đích: `Khoa Cơ khí`, Nhân sự: `CB2026010`, Chức vụ: `Trưởng khoa` | Báo "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới"; không lưu. | `TC_UC1.7_16` (mục b) |
| TC_UC1.7_17 | Bổ nhiệm thành công – danh nghĩa | Bộ chuẩn (`CB2026010`, `Không chức vụ`, `20/05/2027`) | Báo "Bổ nhiệm thành công"; `CB2026010` hiện trong danh sách `Khoa CNTT`, trạng thái `"Đang công tác"`. | `TC_UC1.7_17` (mục b) |
| TC_UC1.7_18 | Ngày bắt đầu là hôm nay (min) | Ngày bắt đầu: `09/10/2026` | Như TC_UC1.7_17 (ngày bổ nhiệm `09/10/2026`). | `TC_UC1.7_18` (mục b) |
| TC_UC1.7_19 | Ngày bắt đầu là ngày mai (min+) | Ngày bắt đầu: `10/10/2026` | Như TC_UC1.7_17 (ngày bổ nhiệm `10/10/2026`). | `TC_UC1.7_19` (mục b) |
| TC_UC1.7_20 | Ngày bắt đầu trước hết hạn HĐ 1 ngày (max-) | Ngày bắt đầu: `30/12/2027` | Như TC_UC1.7_17 (ngày bổ nhiệm `30/12/2027`). | `TC_UC1.7_20` (mục b) |
| TC_UC1.7_21 | Ngày bắt đầu đúng ngày hết hạn HĐ (max) | Ngày bắt đầu: `31/12/2027` | Như TC_UC1.7_17 (ngày bổ nhiệm `31/12/2027`). | `TC_UC1.7_21` (mục b) |
| TC_UC1.7_22 | Bổ nhiệm nhân sự HĐ Chờ gia hạn làm Trưởng khoa | Nhân sự: `CB2026012` (HĐ `"Chờ gia hạn"` đến `31/10/2026`), Chức vụ: `Trưởng khoa`, Ngày bắt đầu: `15/10/2026` | Báo "Bổ nhiệm thành công"; `CB2026012` làm `Trưởng khoa` tại `Khoa CNTT`, trạng thái `"Đang công tác"`. | `TC_UC1.7_22` (mục b) |
| TC_UC1.7_23 | Điều chuyển nhân sự từ đơn vị khác | Loại: `Điều chuyển`, Nguồn: `Phòng Thiết bị`, Nhân sự: `CB2026011`, Chức vụ: `Giảng viên`, Ngày: `15/10/2026` | Báo "Bổ nhiệm thành công"; bổ nhiệm cũ của `CB2026011` ở `Phòng Thiết bị` kết thúc (`endedOn = 15/10/2026`); `CB2026011` hiện ở `Khoa CNTT` với chức vụ `Giảng viên`. | `TC_UC1.7_23` (mục b) |
| TC_UC1.7_24 | Điều chuyển sai đơn vị nguồn | Đơn vị nguồn: `Khoa Cơ khí` (`CB2026011` đang ở `Phòng Thiết bị`) | Báo "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; không lưu; `CB2026011` vẫn ở `Phòng Thiết bị`. | `TC_UC1.7_24` (mục b) |
| TC_UC1.7_25 | Đơn vị nguồn đã giải thể | Đơn vị nguồn: `Trung tâm Tin học` (Giải thể) | Ô Đơn vị nguồn không gợi ý `Trung tâm Tin học` (chỉ có đơn vị đang hoạt động), ô vẫn trống; nhấn "Bổ nhiệm" báo "Vui lòng chọn đơn vị nguồn để điều chuyển"; không lưu. | `TC_UC1.7_25` (mục b) |
| TC_UC1.7_26 | Nhân sự chờ xét nhưng còn bổ nhiệm mở | Nhân sự: `CB2026013` (`Đang chờ xét`, còn bổ nhiệm mở ở `Phòng Thiết bị`) | Báo "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" *(giả định, bảng b)*; không lưu; không tạo bổ nhiệm thứ hai đang mở. | `TC_UC1.7_26` (mục b) |
| TC_UC1.7_27 | Ngày bắt đầu trước ngày thành lập 1 ngày (min- của ngày thành lập) | Đơn vị đích: `Đơn vị mới` (thành lập `15/10/2026`), Nhân sự: `CB2026010`, Ngày bắt đầu: `14/10/2026` | Báo "Ngày bắt đầu không được trước ngày thành lập đơn vị"; không lưu. | `TC_UC1.7_27` (mục b) |
| TC_UC1.7_28 | Ngày bắt đầu đúng ngày thành lập (min của ngày thành lập) | Đơn vị đích: `Đơn vị mới`, Nhân sự: `CB2026010`, Ngày bắt đầu: `15/10/2026` | Báo "Bổ nhiệm thành công"; `CB2026010` hiện trong danh sách `Đơn vị mới`, trạng thái `"Đang công tác"`, ngày bổ nhiệm `15/10/2026`. | `TC_UC1.7_28` (mục b) |
| TC_UC1.7_29 | Điều chuyển nhân sự đang chờ xét | Nhân sự: `CB2026010` (`Đang chờ xét`) | Báo "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; không lưu; `CB2026010` vẫn `"Đang chờ xét"`. | `TC_UC1.7_29` (mục b) |
| TC_UC1.7_30 | Điều chuyển nhân sự đã thôi việc | Nhân sự: `CB2025108` (`Đã thôi việc`) | Báo "Nhân sự đã thôi việc, không thể bổ nhiệm"; không lưu. | `TC_UC1.7_30` (mục b) |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.7: BỔ NHIỆM VÀ ĐIỀU CHUYỂN NHÂN SỰ CHO ĐƠN VỊ TỔ CHỨC NHÂN SỰ (Nguyễn Hồng Phúc)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.7_01 … TC_UC1.7_30.
// sd() dời các ngày hợp lệ cùng số ngày chênh giữa ngày chạy và ngày mốc 09/10/2026.
import type { Page } from "@playwright/test";
import { sql } from "./support/db";
import { expect, expectMessage, expectMessageSoft, loginTccb, test, typeDate } from "./support/fixtures";
import { ensureContractTypes, sd, sdIso, setupStaff } from "./support/contracts";
import { ensureUnit, unitId } from "./support/test-data";

const MSG = {
  inactiveUnit: "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm",
  missingSource: "Vui lòng chọn đơn vị nguồn để điều chuyển",
  sameUnit: "Đơn vị nguồn không được trùng đơn vị đích",
  missingRequired: "Vui lòng nhập đầy đủ thông tin",
  invalidDate: "Ngày bắt đầu không hợp lệ",
  pastDate: "Ngày bắt đầu không được ở trong quá khứ",
  terminated: "Nhân sự đã thôi việc, không thể bổ nhiệm",
  noValidContract: "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm",
  alreadyHere: "Nhân sự đã được bổ nhiệm tại đơn vị này",
  mustTransfer: "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển",
  beforeFounded: "Ngày bắt đầu không được trước ngày thành lập đơn vị",
  afterContract: "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự",
  headExists: "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới",
  success: "Bổ nhiệm thành công",
};

async function activeAssignmentRow(staffCode: string) {
  const [r] = await sql(
    `select a.id, a.org_unit_id, o.unit_name, a.position_title, a.started_on::text started_on,
            a.ended_on::text ended_on, e.work_status
       from employee_assignments a
       join employees e on e.id = a.employee_id
       join org_units o on o.id = a.org_unit_id
      where e.staff_code = $1 and a.ended_on is null order by a.created_at desc limit 1`,
    [staffCode],
  );
  return r ?? null;
}

/** Mở một bổ nhiệm đang hiệu lực (chưa có ngày kết thúc) cho nhân sự tại đơn vị. */
async function openAssignment(code: string, unitCode: string, position: string, startedOn: string) {
  await sql(
    `insert into employee_assignments (employee_id, org_unit_id, position_title, event_type, started_on)
     select e.id, u.id, $3, 'APPOINT', $4 from employees e, org_units u where e.staff_code = $1 and u.unit_code = $2`,
    [code, unitCode, position, sdIso(startedOn)],
  );
}

/** Đặt trạng thái công tác / đơn vị / chức vụ hiện tại của nhân sự (không qua giao diện). */
async function setWork(code: string, workStatus: string, unitCode: string | null, position: string | null) {
  await sql(
    `update employees set work_status = $2, current_org_unit_id = (select id from org_units where unit_code = $3),
            current_position_title = $4 where staff_code = $1`,
    [code, workStatus, unitCode, position],
  );
}

/** CSDL có sẵn của UC 1.7 (khôi phục trước mỗi ca), ngày đã dời theo "hôm nay" (sd). */
async function resetAssignments() {
  await ensureContractTypes();
  await ensureUnit({ code: "CNTT", name: "Khoa CNTT", type: "KHOA", parent: "TRUONG" });
  await ensureUnit({ code: "K_CK", name: "Khoa Cơ khí", type: "KHOA", parent: null });
  await ensureUnit({ code: "PTB", name: "Phòng Thiết bị", type: "PHONG", parent: "TRUONG" });
  await ensureUnit({ code: "DVM", name: "Đơn vị mới", type: "PHONG", parent: "TRUONG" });
  for (const [code, founded] of [["CNTT", "01/09/2000"], ["K_CK", "01/09/2005"], ["PTB", "01/01/2010"], ["DVM", "15/10/2026"]]) {
    await sql("update org_units set founded_on = $2 where unit_code = $1", [code, sdIso(founded!)]);
  }
  const valid = { from: "01/01/2026", to: "31/12/2027", status: "valid" };
  await setupStaff("CB2026010", "Tạ Thị Uyên", "valid", [{ no: "HĐ-2026-010", ...valid }]);
  await setupStaff("CB2026012", "Lâm Văn Bảo", "renewal_wait", [{ no: "HĐ-2024-012", from: "01/11/2024", to: "31/10/2026", status: "renewal_wait" }]);
  await setupStaff("CB2026011", "Đặng Văn Tú", "valid", [{ no: "HĐ-2026-011", ...valid }]);
  await setupStaff("CB2026013", "Hồ Thị Mai", "valid", [{ no: "HĐ-2026-013", ...valid }]);
  await setupStaff("CB2026001", "Lê Thị Hoa", "valid", [{ no: "HĐ-2025-001", from: "01/09/2025", to: "31/08/2028", status: "valid" }]);
  await setupStaff("CB2026015", "Phan Văn Long", "none", []);
  await setupStaff("CB2026016", "Kha Văn Cường", "valid", [{ no: "HĐ-2025-016", from: "01/09/2025", to: "31/08/2028", status: "valid" }]);
  const codes = ["CB2026010", "CB2026011", "CB2026012", "CB2026013", "CB2026001", "CB2026015", "CB2026016", "CB2025108"];
  await sql("delete from employee_assignments where employee_id in (select id from employees where staff_code = any($1))", [codes]);
  await setWork("CB2026010", "pending", null, null);
  await setWork("CB2026012", "pending", null, null);
  await setWork("CB2026015", "pending", null, null);
  await setWork("CB2026011", "working", "PTB", "Chuyên viên");
  await openAssignment("CB2026011", "PTB", "Chuyên viên", "01/01/2026");
  await setWork("CB2026013", "pending", null, null); // "Đang chờ xét" nhưng còn bổ nhiệm mở ở Phòng Thiết bị
  await openAssignment("CB2026013", "PTB", "Chuyên viên", "01/01/2026");
  await setWork("CB2026001", "working", "CNTT", "Giảng viên");
  await openAssignment("CB2026001", "CNTT", "Giảng viên", "01/09/2025");
  await setWork("CB2026016", "working", "K_CK", "Trưởng khoa"); // Khoa Cơ khí đã có Trưởng khoa
  await openAssignment("CB2026016", "K_CK", "Trưởng khoa", "01/09/2025");
  await setWork("CB2025108", "terminated", null, null);
}

test.describe("UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự", () => {
  test.beforeEach(async ({ page }) => {
    await resetAssignments();
    await loginTccb(page);
  });

  async function gotoUnitStaff(page: Page, unitCode: string) {
    const id = await unitId(unitCode);
    await page.goto(`/org-units/${id}/staff`);
  }

  /** Gõ từ khóa vào ô chọn (Combobox có ô nhập) và chọn gợi ý. Không có gợi ý → ghi chú, ô vẫn trống. */
  async function pickComboboxOption(page: Page, placeholder: string, keyword: string) {
    const picked = await tryPick(page, placeholder, keyword);
    if (!picked) {
      test.info().annotations.push({ type: "Ghi chú", description: `Ô "${placeholder}" không gợi ý "${keyword}" – không chọn được` });
    }
    return picked;
  }

  /** Gõ từ khóa vào ô chọn; chọn gợi ý nếu có. Trả về false khi hệ thống không gợi ý (ô vẫn trống). */
  async function tryPick(page: Page, placeholder: string, keyword: string) {
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    const box = dlg.getByPlaceholder(placeholder);
    await box.click();
    await box.fill(keyword);
    // Chờ danh sách gợi ý tải xong (Combobox gọi API theo từ khóa)
    await page.waitForTimeout(500);
    await expect(page.locator("[cmdk-list] svg.animate-spin")).toHaveCount(0, { timeout: 10_000 });
    const option = page.getByRole("option", { name: new RegExp(keyword) });
    if (!(await option.first().isVisible({ timeout: 5_000 }).catch(() => false))) {
      await dlg.getByRole("heading", { name: "Bổ nhiệm nhân sự" }).click(); // đóng danh sách, giữ hộp thoại
      return false;
    }
    await option.first().click();
    return true;
  }

  async function pickPosition(page: Page, title: string) {
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await dlg.getByRole("combobox").last().click();
    await page.getByRole("option", { name: title, exact: true }).click();
  }

  test("TC_UC1.7_01 – Đơn vị đích đã giải thể", async ({ page }) => {
    await gotoUnitStaff(page, "TTTH");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    await expectMessage(page, MSG.inactiveUnit);
    await expect(page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" })).toHaveCount(0);
  });

  test("TC_UC1.7_02 – Đơn vị đích đã sáp nhập", async ({ page }) => {
    await gotoUnitStaff(page, "PQT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    await expectMessage(page, MSG.inactiveUnit);
    await expect(page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" })).toHaveCount(0);
  });

  test("TC_UC1.7_03 – Nhấn Hủy trên hộp thoại", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await typeDate(dlg.locator('input[type="date"]'), sd("20/05/2027"));
    await dlg.getByRole("button", { name: "Hủy" }).click();
    await expect(dlg).toHaveCount(0);
    expect(await activeAssignmentRow("CB2026010")).toBeNull();
  });

  test("TC_UC1.7_04 – Điều chuyển nhưng chưa chọn Đơn vị nguồn", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await dlg.getByRole("button", { name: "Điều chuyển từ đơn vị khác" }).click();
    await typeDate(dlg.locator('input[type="date"]'), sd("20/05/2027"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.missingRequired);
  });

  test("TC_UC1.7_05 – Đơn vị nguồn trùng Đơn vị đích", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await dlg.getByRole("button", { name: "Điều chuyển từ đơn vị khác" }).click();
    await expect(dlg.getByPlaceholder("Chọn đơn vị nguồn...")).toBeVisible();
    // Giao diện lọc bỏ đơn vị đích khỏi danh sách đơn vị nguồn; kiểm tra bảo vệ nghiệp vụ ở máy chủ
    await expectMessageSoft(page, MSG.sameUnit);
  });

  test("TC_UC1.7_06 – Chưa chọn nhân sự", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await typeDate(dlg.locator('input[type="date"]'), sd("20/05/2027"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.missingRequired);
  });

  test("TC_UC1.7_07 – Ngày bắt đầu để trống", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
    await typeDate(dlg.locator('input[type="date"]'), sd(""));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.missingRequired);
  });

  test("TC_UC1.7_08 – Ngày bắt đầu không có thật (31/11/2026)", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
    await typeDate(dlg.locator('input[type="date"]'), sd("31/11/2026"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.invalidDate);
  });

  test("TC_UC1.7_09 – Ngày bắt đầu ở quá khứ (min-)", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
    await typeDate(dlg.locator('input[type="date"]'), sd("08/10/2026"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.pastDate);
  });

  test("TC_UC1.7_10 – Nhân sự đã thôi việc (CB2025108)", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2025108");
    await expectMessageSoft(page, MSG.terminated);
  });

  test("TC_UC1.7_11 – Nhân sự chưa có hợp đồng hợp lệ (CB2026015)", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026015");
    await expectMessageSoft(page, MSG.noValidContract);
  });

  test("TC_UC1.7_12 – Nhân sự đã bổ nhiệm tại đơn vị đích (CB2026001)", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await dlg.getByRole("button", { name: "Điều chuyển từ đơn vị khác" }).click();
    await expectMessageSoft(page, MSG.alreadyHere);
  });

  test("TC_UC1.7_13 – Nhân sự đang ở đơn vị khác nhưng chọn Chờ xét", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026011");
    await expectMessageSoft(page, MSG.mustTransfer);
  });

  test("TC_UC1.7_14 – Ngày bắt đầu trước ngày thành lập đơn vị", async ({ page }) => {
    await gotoUnitStaff(page, "DVM");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
    await typeDate(dlg.locator('input[type="date"]'), sd("10/10/2026"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.beforeFounded);
  });

  test("TC_UC1.7_15 – Ngày bắt đầu sau ngày hết hạn HĐ (max+)", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
    await typeDate(dlg.locator('input[type="date"]'), sd("01/01/2028"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.afterContract);
  });

  test("TC_UC1.7_16 – Đơn vị đã có người giữ chức vụ trưởng", async ({ page }) => {
    await gotoUnitStaff(page, "K_CK");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
    await pickPosition(page, "Trưởng khoa");
    await typeDate(dlg.locator('input[type="date"]'), sd("20/05/2027"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.headExists);
  });

  const dateBoundaries: Array<[string, string, string]> = [
    ["TC_UC1.7_17", "Bổ nhiệm thành công – danh nghĩa", "20/05/2027"],
    ["TC_UC1.7_18", "Ngày bắt đầu là hôm nay (min)", "09/10/2026"],
    ["TC_UC1.7_19", "Ngày bắt đầu là ngày mai (min+)", "10/10/2026"],
    ["TC_UC1.7_20", "Ngày bắt đầu trước hết hạn HĐ 1 ngày (max-)", "30/12/2027"],
    ["TC_UC1.7_21", "Ngày bắt đầu đúng ngày hết hạn HĐ (max)", "31/12/2027"],
  ];

  for (const [id, title, startedOn] of dateBoundaries) {
    test(`${id} – ${title}`, async ({ page }) => {
      await gotoUnitStaff(page, "CNTT");
      await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
      const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
      await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
      await typeDate(dlg.locator('input[type="date"]'), sd(startedOn));
      await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
      await expectMessageSoft(page, MSG.success);
      const row = await activeAssignmentRow("CB2026010");
      expect(row?.started_on).toBe(sdIso(startedOn));
      expect(row?.work_status).toBe("working");
    });
  }

  test("TC_UC1.7_22 – Bổ nhiệm nhân sự HĐ Chờ gia hạn làm Trưởng khoa", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026012");
    await pickPosition(page, "Trưởng khoa");
    await typeDate(dlg.locator('input[type="date"]'), sd("15/10/2026"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.success);
    const row = await activeAssignmentRow("CB2026012");
    expect(row?.position_title).toBe("Trưởng khoa");
    expect(row?.work_status).toBe("working");
  });

  test("TC_UC1.7_23 – Điều chuyển nhân sự từ đơn vị khác", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await dlg.getByRole("button", { name: "Điều chuyển từ đơn vị khác" }).click();
    await pickComboboxOption(page, "Chọn đơn vị nguồn...", "Phòng Thiết bị");
    await pickComboboxOption(page, "Tìm kiếm nhân sự đang công tác...", "CB2026011");
    await pickPosition(page, "Giảng viên");
    await typeDate(dlg.locator('input[type="date"]'), sd("15/10/2026"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.success);
    const row = await activeAssignmentRow("CB2026011");
    expect(row?.position_title).toBe("Giảng viên");
    expect(row?.started_on).toBe(sdIso("15/10/2026"));
  });

  /** Bộ chuẩn Điều chuyển (như TC_UC1.7_23) với đơn vị nguồn / nhân sự thay theo cột Dữ liệu. */
  async function transfer(page: Page, source: string, staffCode: string) {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await dlg.getByRole("button", { name: "Điều chuyển từ đơn vị khác" }).click();
    await tryPick(page, "Chọn đơn vị nguồn...", source);
    const picked = await tryPick(page, "Tìm kiếm nhân sự đang công tác...", staffCode);
    if (picked) await pickPosition(page, "Giảng viên");
    await typeDate(dlg.locator('input[type="date"]'), sd("15/10/2026"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    return picked;
  }

  test("TC_UC1.7_24 – Điều chuyển sai đơn vị nguồn", async ({ page }) => {
    const before = await activeAssignmentRow("CB2026011");
    await transfer(page, "Khoa Cơ khí", "CB2026011");
    await expectMessageSoft(page, "Nhân sự không đang công tác tại đơn vị nguồn đã chọn");
    expect((await activeAssignmentRow("CB2026011"))?.unit_name, "vẫn ở Phòng Thiết bị").toBe(before?.unit_name ?? "Phòng Thiết bị");
  });

  test("TC_UC1.7_25 – Đơn vị nguồn đã giải thể", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await dlg.getByRole("button", { name: "Điều chuyển từ đơn vị khác" }).click();
    expect(await tryPick(page, "Chọn đơn vị nguồn...", "Trung tâm Tin học"), "không gợi ý đơn vị đã giải thể").toBe(false);
    await expect(dlg.getByPlaceholder("Chọn đơn vị nguồn..."), "ô vẫn trống").toHaveValue("");
    await typeDate(dlg.locator('input[type="date"]'), sd("15/10/2026"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.missingSource);
  });

  test("TC_UC1.7_26 – Nhân sự chờ xét nhưng còn bổ nhiệm mở", async ({ page }) => {
    await gotoUnitStaff(page, "CNTT");
    await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
    const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
    await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026013");
    await typeDate(dlg.locator('input[type="date"]'), sd("20/05/2027"));
    await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
    await expectMessageSoft(page, MSG.mustTransfer);
    const [{ n }] = await sql(
      `select count(*)::int n from employee_assignments a join employees e on e.id = a.employee_id
        where e.staff_code = 'CB2026013' and a.ended_on is null`,
    );
    expect(n, "không tạo bổ nhiệm thứ hai đang mở").toBe(1);
  });

  for (const [id, title, startedOn, ok] of [
    ["TC_UC1.7_27", "Ngày bắt đầu trước ngày thành lập 1 ngày (min-)", "14/10/2026", false],
    ["TC_UC1.7_28", "Ngày bắt đầu đúng ngày thành lập (min)", "15/10/2026", true],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await gotoUnitStaff(page, "DVM");
      await page.getByRole("button", { name: "Bổ nhiệm nhân sự" }).click();
      const dlg = page.getByRole("dialog", { name: "Bổ nhiệm nhân sự" });
      await pickComboboxOption(page, "Tìm nhân sự đang chờ xét", "CB2026010");
      await typeDate(dlg.locator('input[type="date"]'), sd(startedOn));
      await dlg.getByRole("button", { name: "Bổ nhiệm", exact: true }).click();
      if (!ok) {
        await expectMessageSoft(page, MSG.beforeFounded);
        expect(await activeAssignmentRow("CB2026010")).toBeNull();
        return;
      }
      await expectMessageSoft(page, MSG.success);
      const row = await activeAssignmentRow("CB2026010");
      expect(row?.unit_name).toBe("Đơn vị mới");
      expect(row?.started_on).toBe(sdIso(startedOn));
      expect(row?.work_status).toBe("working");
    });
  }

  test("TC_UC1.7_29 – Điều chuyển nhân sự đang chờ xét", async ({ page }) => {
    await transfer(page, "Phòng Thiết bị", "CB2026010");
    await expectMessageSoft(page, "Nhân sự không đang công tác tại đơn vị nguồn đã chọn");
    expect(await activeAssignmentRow("CB2026010")).toBeNull();
    const [e] = await sql(`select work_status from employees where staff_code = 'CB2026010'`);
    expect(e?.work_status, "vẫn Đang chờ xét").toBe("pending");
  });

  test("TC_UC1.7_30 – Điều chuyển nhân sự đã thôi việc", async ({ page }) => {
    await transfer(page, "Phòng Thiết bị", "CB2025108");
    await expectMessageSoft(page, MSG.terminated);
    expect(await activeAssignmentRow("CB2025108")).toBeNull();
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.7_01 | Đạt | 3.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_02 | Đạt | 3.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_03 | Đạt | 4.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_04 | Đạt | 7.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_05 | Không đạt | 12.2 | Không thấy thông báo "Đơn vị nguồn không được trùng đơn vị đích"; hệ thống hiển thị (Expected value: "Đơn vị nguồn không được trùng đơn vị đích"; Received array: []) |
| TC_UC1.7_06 | Đạt | 5.1 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_07 | Đạt | 4.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_08 | Không đạt | 12.4 | Không thấy thông báo "Ngày bắt đầu không hợp lệ"; hệ thống hiển thị (Expected value: "Ngày bắt đầu không hợp lệ"; Received array: ["Vui lòng nhập đầy đủ thông tin", "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date."]) |
| TC_UC1.7_09 | Đạt | 6.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_10 | Không đạt | 12.3 | Không thấy thông báo "Nhân sự đã thôi việc, không thể bổ nhiệm"; hệ thống hiển thị (Expected value: "Nhân sự đã thôi việc, không thể bổ nhiệm"; Received array: []) *Ghi chú:* Ô "Tìm nhân sự đang chờ xét" không gợi ý "CB2025108" – không chọn được |
| TC_UC1.7_11 | Không đạt | 11.8 | Không thấy thông báo "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"; hệ thống hiển thị (Expected value: "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"; Received array: []) *Ghi chú:* Ô "Tìm nhân sự đang chờ xét" không gợi ý "CB2026015" – không chọn được |
| TC_UC1.7_12 | Không đạt | 11.7 | Không thấy thông báo "Nhân sự đã được bổ nhiệm tại đơn vị này"; hệ thống hiển thị (Expected value: "Nhân sự đã được bổ nhiệm tại đơn vị này"; Received array: []) |
| TC_UC1.7_13 | Không đạt | 11.3 | Không thấy thông báo "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"; hệ thống hiển thị (Expected value: "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"; Received array: []) *Ghi chú:* Ô "Tìm nhân sự đang chờ xét" không gợi ý "CB2026011" – không chọn được |
| TC_UC1.7_14 | Không đạt | 12.3 | Không thấy thông báo "Ngày bắt đầu không được trước ngày thành lập đơn vị"; hệ thống hiển thị (Expected value: "Ngày bắt đầu không được trước ngày thành lập đơn vị"; Received array: ["Bổ nhiệm thành công"]) |
| TC_UC1.7_15 | Không đạt | 12.3 | Không thấy thông báo "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự"; hệ thống hiển thị (Expected value: "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự"; Received array: ["Bổ nhiệm thành công"]) |
| TC_UC1.7_16 | Không đạt | 12.1 | Không thấy thông báo "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới"; hệ thống hiển thị (Expected value: "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới"; Received array: ["Bổ nhiệm thành công"]) |
| TC_UC1.7_17 | Đạt | 5.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_18 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_19 | Đạt | 4.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_20 | Đạt | 5.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_21 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_22 | Đạt | 5.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_23 | Đạt | 5.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_24 | Không đạt | 12.8 | Không thấy thông báo "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; hệ thống hiển thị (Expected value: "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; Received array: ["Vui lòng nhập đầy đủ thông tin"]) |
| TC_UC1.7_25 | Không đạt | 12.1 | Không thấy thông báo "Vui lòng chọn đơn vị nguồn để điều chuyển"; hệ thống hiển thị (Expected value: "Vui lòng chọn đơn vị nguồn để điều chuyển"; Received array: ["Vui lòng nhập đầy đủ thông tin"]) |
| TC_UC1.7_26 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_27 | Không đạt | 11.6 | Không thấy thông báo "Ngày bắt đầu không được trước ngày thành lập đơn vị"; hệ thống hiển thị (Expected value: "Ngày bắt đầu không được trước ngày thành lập đơn vị"; Received array: ["Bổ nhiệm thành công"]) • expect(received).toBeNull() (Received: {"ended_on": null, "id": "2d98d281-4f39-4b58-adfe-15048996916c", "org_unit_id": "ec63a211-8c22-4fe8-abd5-749492272821", "position_title": null, "started_on": "2026-12-05", "unit_name": "Đơn vị mới", "work_status": "working"}) |
| TC_UC1.7_28 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.7_29 | Không đạt | 13.3 | Không thấy thông báo "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; hệ thống hiển thị (Expected value: "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; Received array: ["Vui lòng nhập đầy đủ thông tin"]) |
| TC_UC1.7_30 | Không đạt | 13.2 | Không thấy thông báo "Nhân sự đã thôi việc, không thể bổ nhiệm"; hệ thống hiển thị (Expected value: "Nhân sự đã thôi việc, không thể bổ nhiệm"; Received array: ["Vui lòng nhập đầy đủ thông tin"]) |

**d) Các ca không đạt – đối chiếu mong đợi và thực tế** (14 ca)

| Mã ca | Kết quả mong đợi (bảng hộp đen) | Kết quả thực tế (hệ thống) |
| :--- | :--- | :--- |
| TC_UC1.7_05 | Báo "Đơn vị nguồn không được trùng đơn vị đích"; không lưu. | Không thấy thông báo "Đơn vị nguồn không được trùng đơn vị đích"; hệ thống hiển thị (Expected value: "Đơn vị nguồn không được trùng đơn vị đích"; Received array: []) |
| TC_UC1.7_08 | Báo "Ngày bắt đầu không hợp lệ"; không lưu. | Không thấy thông báo "Ngày bắt đầu không hợp lệ"; hệ thống hiển thị (Expected value: "Ngày bắt đầu không hợp lệ"; Received array: ["Vui lòng nhập đầy đủ thông tin", "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date."]) |
| TC_UC1.7_10 | Báo "Nhân sự đã thôi việc, không thể bổ nhiệm"; không lưu. | Không thấy thông báo "Nhân sự đã thôi việc, không thể bổ nhiệm"; hệ thống hiển thị (Expected value: "Nhân sự đã thôi việc, không thể bổ nhiệm"; Received array: []) |
| TC_UC1.7_11 | Báo "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"; không lưu. | Không thấy thông báo "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"; hệ thống hiển thị (Expected value: "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"; Received array: []) |
| TC_UC1.7_12 | Báo "Nhân sự đã được bổ nhiệm tại đơn vị này"; không lưu. | Không thấy thông báo "Nhân sự đã được bổ nhiệm tại đơn vị này"; hệ thống hiển thị (Expected value: "Nhân sự đã được bổ nhiệm tại đơn vị này"; Received array: []) |
| TC_UC1.7_13 | Báo "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"; không lưu. | Không thấy thông báo "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"; hệ thống hiển thị (Expected value: "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"; Received array: []) |
| TC_UC1.7_14 | Báo "Ngày bắt đầu không được trước ngày thành lập đơn vị"; không lưu. | Không thấy thông báo "Ngày bắt đầu không được trước ngày thành lập đơn vị"; hệ thống hiển thị (Expected value: "Ngày bắt đầu không được trước ngày thành lập đơn vị"; Received array: ["Bổ nhiệm thành công"]) |
| TC_UC1.7_15 | Báo "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự"; không lưu. | Không thấy thông báo "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự"; hệ thống hiển thị (Expected value: "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự"; Received array: ["Bổ nhiệm thành công"]) |
| TC_UC1.7_16 | Báo "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới"; không lưu. | Không thấy thông báo "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới"; hệ thống hiển thị (Expected value: "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới"; Received array: ["Bổ nhiệm thành công"]) |
| TC_UC1.7_24 | Báo "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; không lưu; `CB2026011` vẫn ở `Phòng Thiết bị`. | Không thấy thông báo "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; hệ thống hiển thị (Expected value: "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; Received array: ["Vui lòng nhập đầy đủ thông tin"]) |
| TC_UC1.7_25 | Ô Đơn vị nguồn không gợi ý `Trung tâm Tin học` (chỉ có đơn vị đang hoạt động), ô vẫn trống; nhấn "Bổ nhiệm" báo "Vui lòng chọn đơn vị nguồn để điều chuyển"; không lưu. | Không thấy thông báo "Vui lòng chọn đơn vị nguồn để điều chuyển"; hệ thống hiển thị (Expected value: "Vui lòng chọn đơn vị nguồn để điều chuyển"; Received array: ["Vui lòng nhập đầy đủ thông tin"]) |
| TC_UC1.7_27 | Báo "Ngày bắt đầu không được trước ngày thành lập đơn vị"; không lưu. | Không thấy thông báo "Ngày bắt đầu không được trước ngày thành lập đơn vị"; hệ thống hiển thị (Expected value: "Ngày bắt đầu không được trước ngày thành lập đơn vị"; Received array: ["Bổ nhiệm thành công"]) • expect(received).toBeNull() (Received: {"ended_on": null, "id": "2d98d281-4f39-4b58-adfe-15048996916c", "org_unit_id": "ec63a211-8c22-4fe8-abd5-749492272821", "position_title": null, "started_on": "2026-12-05", "unit_name": "Đơn vị mới", "work_status": "working"}) |
| TC_UC1.7_29 | Báo "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; không lưu; `CB2026010` vẫn `"Đang chờ xét"`. | Không thấy thông báo "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; hệ thống hiển thị (Expected value: "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; Received array: ["Vui lòng nhập đầy đủ thông tin"]) |
| TC_UC1.7_30 | Báo "Nhân sự đã thôi việc, không thể bổ nhiệm"; không lưu. | Không thấy thông báo "Nhân sự đã thôi việc, không thể bổ nhiệm"; hệ thống hiển thị (Expected value: "Nhân sự đã thôi việc, không thể bổ nhiệm"; Received array: ["Vui lòng nhập đầy đủ thông tin"]) |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✓  380 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_01 – Đơn vị đích đã giải thể (3.6s)
  ✓  381 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_02 – Đơn vị đích đã sáp nhập (3.3s)
  ✓  382 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_03 – Nhấn Hủy trên hộp thoại (4.9s)
  ✓  383 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_04 – Điều chuyển nhưng chưa chọn Đơn vị nguồn (7.4s)
  ✘  384 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_05 – Đơn vị nguồn trùng Đơn vị đích (12.2s)
  ✓  385 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_06 – Chưa chọn nhân sự (5.1s)
  ✓  386 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_07 – Ngày bắt đầu để trống (4.4s)
  ✘  387 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_08 – Ngày bắt đầu không có thật (31/11/2026) (12.4s)
  ✓  388 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_09 – Ngày bắt đầu ở quá khứ (min-) (6.3s)
  ✘  389 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_10 – Nhân sự đã thôi việc (CB2025108) (12.3s)
  ✘  390 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_11 – Nhân sự chưa có hợp đồng hợp lệ (CB2026015) (11.8s)
  ✘  391 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_12 – Nhân sự đã bổ nhiệm tại đơn vị đích (CB2026001) (11.7s)
  ✘  392 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_13 – Nhân sự đang ở đơn vị khác nhưng chọn Chờ xét (11.3s)
  ✘  393 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_14 – Ngày bắt đầu trước ngày thành lập đơn vị (12.3s)
  ✘  394 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_15 – Ngày bắt đầu sau ngày hết hạn HĐ (max+) (12.3s)
  ✘  395 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_16 – Đơn vị đã có người giữ chức vụ trưởng (12.1s)
  ✓  396 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_17 – Bổ nhiệm thành công – danh nghĩa (5.9s)
  ✓  397 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_18 – Ngày bắt đầu là hôm nay (min) (4.7s)
  ✓  398 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_19 – Ngày bắt đầu là ngày mai (min+) (4.6s)
  ✓  399 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_20 – Ngày bắt đầu trước hết hạn HĐ 1 ngày (max-) (5.2s)
  ✓  400 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_21 – Ngày bắt đầu đúng ngày hết hạn HĐ (max) (4.8s)
  ✓  401 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_22 – Bổ nhiệm nhân sự HĐ Chờ gia hạn làm Trưởng khoa (5.0s)
  ✓  402 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_23 – Điều chuyển nhân sự từ đơn vị khác (5.8s)
  ✘  403 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_24 – Điều chuyển sai đơn vị nguồn (12.8s)
  ✘  404 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_25 – Đơn vị nguồn đã giải thể (12.1s)
  ✓  405 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_26 – Nhân sự chờ xét nhưng còn bổ nhiệm mở (4.8s)
  ✘  406 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_27 – Ngày bắt đầu trước ngày thành lập 1 ngày (min-) (11.6s)
  ✓  407 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_28 – Ngày bắt đầu đúng ngày thành lập (min) (4.7s)
  ✘  408 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_29 – Điều chuyển nhân sự đang chờ xét (13.3s)
  ✘  409 UC 1.7 – Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự › TC_UC1.7_30 – Điều chuyển nhân sự đã thôi việc (13.2s)
```

**Nhận xét – lỗi phát hiện**

- **Sửa kịch bản trước khi chạy:** các ô chọn Đơn vị nguồn / Nhân sự là ô nhập có gợi ý (placeholder), không phải nút; kịch bản chọn theo placeholder và mã cán bộ (nhãn gợi ý `CB… - Họ tên`). CSDL có sẵn (CB2026010, CB2026012, CB2026013, CB2026015, `Đơn vị mới` thành lập 15/10/2026, Khoa Cơ khí đã có Trưởng khoa…) được dựng lại trước mỗi ca; mọi ngày có thật được dời Δ ngày như UC 1.25–1.28.
- **Danh sách gợi ý ẩn nhân sự không đủ điều kiện:** ô Nhân sự (chờ xét) chỉ gợi ý người "Đang chờ xét" có HĐ "Còn hiệu lực"/"Chờ gia hạn"; ô Nhân sự (điều chuyển) chỉ gợi ý người đang công tác tại đơn vị nguồn. Vì vậy với CB2025108 (đã thôi việc), CB2026015 (chưa hợp đồng), CB2026011 khi chọn "Chờ xét"… người dùng không chọn được, hệ thống chỉ báo chung "Vui lòng nhập đầy đủ thông tin" thay cho thông báo của đặc tả (TC_10, 11, 13, 24, 29, 30).
- **Thiếu kiểm tra nghiệp vụ:** ngày bắt đầu trước ngày thành lập đơn vị (TC_14, 27), sau ngày hết hạn HĐ (TC_15), đơn vị đã có Trưởng khoa (TC_16) đều được "Bổ nhiệm thành công".
- **TC_25:** đơn vị đã giải thể không có trong gợi ý Đơn vị nguồn (đúng) nhưng báo "Vui lòng nhập đầy đủ thông tin" thay cho "Vui lòng chọn đơn vị nguồn để điều chuyển".
- Đạt: Hủy, các biên ngày bắt đầu (hôm nay, ngày mai, max-, max, đúng ngày thành lập), bổ nhiệm nhân sự HĐ "Chờ gia hạn" làm Trưởng khoa, điều chuyển từ Phòng Thiết bị, chặn nhân sự còn bổ nhiệm mở (TC_26).
