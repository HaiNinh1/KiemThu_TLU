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
| (3) Phần tên `1..64`, mỗi nhãn tên miền `1..63` | **Phân tích giá trị biên** | Miền số nguyên có thứ tự, dễ lệch `≤`/`<` hoặc sót giới hạn từng phần; cố định tổng độ dài `< 255` để cô lập lỗi vượt `64`/`63`, lấy `min = 1`, `max`, `max+` (`min- = 0` trùng `X1-N3`). |
| (4) Tổng độ dài `≤ 255` | **Phân tích giá trị biên** | Chỉ có cận trên độc lập (`min- = 0` thuộc `X1-N1`); giữ phần tên `64` và các nhãn miền `≤ 63` để không bị ràng buộc (3) che lỗi, lấy `nom, max-, max, max+`. |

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
- *Ràng buộc (4) – Tổng độ dài Email `≤ 255`* (cận trên một phía, bước 1 ký tự; không có cận dưới độc lập vì chuỗi rỗng thuộc `X1-N1`). Chuỗi biên `E(m)` = `long.dv` + 57 chữ `x` + `@` + 59 chữ `a` + `.` + 59 chữ `b` + `.` + `m` chữ `c` + `.tlu.edu.vn`, dài `196 + m` ký tự. Sở dĩ `E(m)` giữ phần tên đúng `64` ký tự và từng nhãn tên miền `≤ 63` ký tự là để mọi giá trị `254..256` đều hợp lệ về mặt cấu trúc của Ràng buộc (3), tránh bị lỗi `"Email không đúng định dạng"` chặn trước làm che mất lỗi kiểm tra tổng độ dài `> 255` của Ràng buộc (4):

| nom | max- | max | max+ |
| :---: | :---: | :---: | :---: |
| 18 (`long.dv@tlu.edu.vn`) | 254 (`E(58)`) | 255 (`E(59)`) | 256 (`E(60)`) |

- *Ràng buộc (3) – Độ dài phần tên `1..64` và từng nhãn tên miền `1..63`* (cố định tổng độ dài `< 255` để cô lập kiểm tra Ràng buộc (3), không chạm ngưỡng `255` của Ràng buộc (4); `min- = 0` trùng `X1-N3` thiếu tên hoặc thiếu tên miền):
  - Phần tên `1..64` ký tự (tên miền ngắn `@t.vn` / `@tlu.edu.vn`):

| min | max (đã giữ ở `E(58)`, `E(59)`) | max+ |
| :---: | :---: | :---: |
| 1 (`a@t.vn`, tổng `6`) | 64 (`long.dv` + `57` chữ `x`, ở `E(58)`, `E(59)`) | 65 (`long.dv` + `58` chữ `x` + `@tlu.edu.vn`, tổng `77`) |

  - Từng nhãn tên miền `1..63` ký tự (phần tên cố định `≤ 7` ký tự, tổng `≤ 83`):

| min | max | max+ |
| :---: | :---: | :---: |
| 1 (`a@t.vn`, nhãn `t`) | 63 (`long.dv@` + `63` chữ `a` + `.tlu.edu.vn`, tổng `82`) | 64 (`long.dv@` + `64` chữ `a` + `.tlu.edu.vn`, tổng `83`) |

*Bảng quyết định của biến X1 (kết hợp vùng và biên):* Từ **8 vùng tương đương** (`X1-V1`, `X1-N1..N7`) và các **giá trị biên** độ dài của ràng buộc *(3), (4)* ở trên, nhóm theo thứ tự kiểm tra và 5 đầu ra khác nhau để lập **4 điều kiện**:
- **C1 (Có dữ liệu):** từ ràng buộc *Bắt buộc* và vùng thiếu dữ liệu `X1-N1` (trống, `"   "`) → quyết định `A1`.
- **C2 (Đúng định dạng):** gộp 4 vùng sai cú pháp của ràng buộc *(1)* (`X1-N2..N5`) và 2 biên vượt giới hạn của ràng buộc *(3)* (`tên max+ = 65`, `nhãn miền max+ = 64`) vì cùng bước kiểm tra định dạng và chung thông báo `A2`.
- **C3 (`độ dài ≤ 255`):** từ miền giá trị biên của ràng buộc *(4)* (`max+ = 256` vi phạm; `nom = 18`, `max- = 254`, `max = 255` cùng các biên hợp lệ của ràng buộc *(3)* là `a@t.vn`, nhãn `63` thỏa) → quyết định `A3`.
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

*Chốt biến X1:* từ 8 vùng, 4 giá trị biên của *(4)*, 4 giá trị biên bổ sung của *(3)* (`a@t.vn`, phần tên `65`, nhãn miền `63`, nhãn miền `64`) và 5 luật → **17 giá trị kiểm thử** (R1: 2 từ X1-N1; R2: 6 gồm 4 từ X1-N2..N5 và 2 biên vượt `(3)` là phần tên `65`, nhãn miền `64`; R3: 1 là `max+ = 256`; R4: 2 từ X1-N6, N7; R5: 6 gồm `nom = 18`, `max- = 254`, `max = 255`, đại diện chuẩn hóa `"  Long.DV@TLU.edu.vn "`, `min = 1` với `a@t.vn`, và nhãn miền `max = 63`).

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

*Ánh xạ ràng buộc toàn chức năng (Đặc tả c):* Tổng hợp kết quả phân tích 3 biến **X1** (17 giá trị), **X2** (6 giá trị), **X3** (2 giá trị trên giao diện) cùng quy tắc liên trường `RB1–RB6` theo đúng thứ tự kiểm tra để lập **8 điều kiện** của bảng quyết định ($2^8$):
- **C1 (Nhấn "Lưu"):** từ `RB1`, phân biệt thao tác nhấn `Lưu` với `Hủy` (`A1`).
- **C2, C3, C4 (Kiểm tra bắt buộc X1, X2, X3):** từ thứ tự kiểm tra bắt buộc của `RB2` và 3 vùng thiếu dữ liệu `X1-N1`, `X2-N1`, `X3-N1` → quyết định `A2, A3, A4`.
- **C5 (Email đúng định dạng & `≤ 255`):** từ `RB2`, gộp nhánh định dạng (`X1-N2..N5`, 2 biên vượt `(3)` là tên `65` và nhãn miền `64`) và biên tổng độ dài (`X1 max+ = 256`) của `X1` sau khi qua kiểm tra bắt buộc → quyết định `A5`.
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
- **R5 (7 ca):** 4 lỗi định dạng Email (`X1-N2`..`X1-N5`) + 2 biên vượt ràng buộc (3) (phần tên `65` ký tự, nhãn tên miền `64` ký tự) + vượt tổng độ dài (`X1 max+ = 256`).
- **R6 (2 ca):** Email trùng khớp chính xác (`X1-N6`) và trùng khác hoa/thường (`X1-N7`).
- **R7 (4 ca):** Hồ sơ không tồn tại (`X2-N2`), đã thôi việc (`X2-N3`), đã có tài khoản (`X2-N4`), trùng tên đăng nhập (`X2-N5`).
- **R9 (6 ca):** 1 ca danh nghĩa (`nom = 18`) + 2 ca biên tổng độ dài X1 (`max- = 254`, `max = 255`) + 2 ca biên hợp lệ ràng buộc (3) (`min = 1` với `a@t.vn`, nhãn tên miền `max = 63`) + 1 ca chuẩn hóa khoảng trắng/chữ hoa (`"  Long.DV@TLU.edu.vn "`).
- **Tổng:** 1 + 3 + 1 + 1 + 7 + 2 + 4 + 1 + 6 = **26 ca kiểm thử**.

**f) Bảng ca kiểm thử của chức năng**

*Nguồn xây dựng ca kiểm thử:* **26 ca kiểm thử** dưới đây được suy ra theo nguyên tắc **bao phủ tối đa với số ca tối thiểu**: lấy **9 luật (`R1–R9`) của Bảng quyết định toàn chức năng (mục e)** làm khung (`9` ca gốc), rồi tách thêm **17 ca mở rộng** (tách riêng từng vùng không hợp lệ của `X1, X2` để tránh che lỗi, 1 ca thử dừng lỗi đầu `RB2`, các biên `max-, max, max+` + chuẩn hóa của `X1`, và các biên `1, 63, 64, 65` của phần tên/nhãn tên miền ở mục a–c; chi tiết ánh xạ xem cột *Luật – giá trị*).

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
| **TC_UC1.5_23** | Phần tên Email dài 65 ký tự (max+ tên) | R5 – X1(3) tên max+ | Như TC_UC1.5_02. | Email: `long.dv` + `58` chữ `x` + `@tlu.edu.vn` (tên 65 ký tự, tổng 77 ≤ 255) | Báo "Email không đúng định dạng"; không tạo tài khoản. |
| **TC_UC1.5_24** | Nhãn tên miền dài 63 ký tự (max nhãn) | R9 – X1(3) nhãn max | Như TC_UC1.5_13. | Email: `long.dv@` + `63` chữ `a` + `.tlu.edu.vn` (nhãn 63 ký tự, tổng 82 ≤ 255) | Như TC_UC1.5_13; Email được lưu đủ 82 ký tự. |
| **TC_UC1.5_25** | Nhãn tên miền dài 64 ký tự (max+ nhãn) | R5 – X1(3) nhãn max+ | Như TC_UC1.5_02. | Email: `long.dv@` + `64` chữ `a` + `.tlu.edu.vn` (nhãn 64 ký tự, tổng 83 ≤ 255) | Báo "Email không đúng định dạng"; không tạo tài khoản. |
| **TC_UC1.5_26** | Phần tên và nhãn tên miền dài 1 ký tự (min) | R9 – X1(3) min | Như TC_UC1.5_13. | Email: `a@t.vn` (phần tên 1 ký tự, nhãn `t` 1 ký tự, tổng 6 ký tự) | Như TC_UC1.5_13; Email được lưu là `a@t.vn`. |

#### Kiểm thử hộp trắng

*Quy ước:* `db.xxx()`, `mailer.xxx()`, `isValidXxx()`, `generateTempPassword()`, `isLeaderPosition()` là các hàm xử lý/truy vấn dùng trong mã nguồn, mỗi lời gọi là 1 câu lệnh (không ghép thân hàm được gọi vào đồ thị). Trong CFG, các câu lệnh tuần tự liền nhau được gộp thành một đỉnh và mọi `throw` / `return` nối về đỉnh `end`. Trong kiểm thử dòng dữ liệu (DFG), mỗi câu lệnh là một đỉnh riêng (không gộp), đỉnh `1` là `def` của các tham số đầu vào, các đỉnh `throw` / `return` là đỉnh kết thúc, và các biến đối tượng (`data`, `employee`, `unit`, `srcUnit`, `user`, `saved`, `created`) được xem như một biến đơn (tương tự tham số mảng trong lý thuyết). Trong phạm vi từng UC, mã ca kiểm thử dòng điều khiển ký hiệu `Tc1, Tc2…` và dòng dữ liệu ký hiệu `DF1, DF2…`. Cả 3 hàm đều không có vòng lặp nên không áp dụng kiểm thử vòng lặp.

*Hàm được phân tích (mã đầy đủ theo đặc tả UC 1.5):* `createAccount(data)` – kiểm tra dữ liệu đầu vào theo thứ tự `RB2`, đối chiếu CSDL email (`RB3`), hồ sơ nhân sự và tên đăng nhập (`RB4`), vai trò (`RB5`), sau đó lưu tài khoản/lịch sử và gửi mật khẩu tạm thời qua email (`RB6`). Điểm cuối API tham chiếu: `POST /api/accounts`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function createAccount(data) {
  const email = data.email.trim().toLowerCase();                       // 1
  if (!email)                                                          // 2
    throw new Error("Vui lòng nhập Email");                            // 3
  if (!data.employeeId)                                                // 4
    throw new Error("Vui lòng chọn hồ sơ nhân sự");                    // 5
  if (!data.roleCode)                                                  // 6
    throw new Error("Vui lòng chọn vai trò");                          // 7
  if (!isValidEmail(email))                                            // 8
    throw new Error("Email không đúng định dạng");                     // 9
  if (email.length > 255)                                              // 10
    throw new Error("Email không được vượt quá 255 ký tự");            // 11
  const existing = await db.findUserByEmail(email);                    // 12
  if (existing)                                                        // 13
    throw new Error("Email đã tồn tại");                               // 14
  const employee = await db.findEmployee(data.employeeId);             // 15
  if (!employee)                                                       // 16
    throw new Error("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"); // 17
  if (employee.workStatus === "terminated")                            // 18
    throw new Error("Không thể tạo tài khoản cho nhân sự đã thôi việc"); // 19
  if (employee.userId)                                                 // 20
    throw new Error("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"); // 21
  const username = employee.staffCode.toLowerCase();                   // 22
  const dupUser = await db.findUserByUsername(username);               // 23
  if (dupUser)                                                         // 24
    throw new Error("Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác"); // 25
  const role = await db.findRole(data.roleCode);                       // 26
  if (!role)                                                           // 27
    throw new Error("Vai trò không hợp lệ");                           // 28
  const tempPassword = generateTempPassword();                         // 29
  const user = await db.insertUser(email, username, employee.id, role, tempPassword, "active"); // 30
  await db.linkEmployee(employee.id, user.id);                         // 31
  await db.insertAuditLog(user.id, "CREATE");                          // 32
  const sent = await mailer.sendTempPassword(email, tempPassword);     // 33
  if (!sent)                                                           // 34
    return { username, message: "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau." }; // 35
  return { username, message: "Tạo tài khoản thành công" };            // 36
}
```

*Ghi chú:* Các trường văn bản bỏ trống từ biểu mẫu được truyền vào dưới dạng chuỗi `""` (thao tác nhấn "Hủy" ở `RB1` đóng biểu mẫu trên giao diện trước khi gọi hàm). Tiền đề dữ liệu mẫu (đồng bộ với Đặc tả): đăng nhập Quản trị viên; tài khoản `cb002` đã dùng email `binh.tt@tlu.edu.vn`; `CB010` chưa có tài khoản; `CB004` đã có tài khoản `cb004`; `CB2025108` ở trạng thái `"terminated"` (chưa có tài khoản); `CB016` chưa liên kết tài khoản nhưng đã tồn tại tài khoản `cb016`; không có `CB998`; hệ thống có 4 vai trò (`ADMIN`, `TCCB`, `TCKT`, `EMPLOYEE`), không có `KHACH`. Chuỗi `E(60)` là email hợp lệ dài `256` ký tự.

*Đối chiếu mã nguồn với đặc tả (`RB1–RB6` và `X1–X3`):*
- `RB1` *(Nút "Hủy")*: xử lý trên giao diện trước khi gọi `createAccount(data)`.
- `RB2` *(câu 1–11 – bắt buộc `X1, X2, X3` và định dạng, độ dài `X1`)*: chuẩn hóa `email` và kiểm tra rỗng `X1` (câu `1–3`), bắt buộc `X2` (`4–5`), bắt buộc `X3` (`6–7`), định dạng `X1(1), X1(3)` qua `isValidEmail` (`8–9`) và tổng độ dài `X1(4)` `<= 255` (`10–11`); gặp lỗi đầu tiên thì `throw` và dừng.
- `RB3` *(câu 12–14 – `X1(2)` ↔ CSDL)*: chỉ khi `RB2` đạt mới truy vấn trùng `email` đã chuẩn hóa chữ thường (`12–14`).
- `RB4` *(câu 15–25 – `X2(1)–(4)` ↔ CSDL)*: lấy hồ sơ (`15`) rồi kiểm tra đúng thứ tự của Đặc tả và bảng quyết định `X2` (`C2 → C3 → C4 → C5`): hồ sơ tồn tại `X2(1)` (`16–17`), chưa thôi việc `X2(2)` (`18–19`), chưa liên kết tài khoản `X2(3)` (`20–21`), và `staffCode.toLowerCase()` chưa trùng `username` tài khoản khác `X2(4)` (`22–25`). Hồ sơ không tồn tại và hồ sơ đã liên kết dùng chung một thông báo như Đặc tả (câu `17` và `21`).
- `RB5` *(câu 26–28 – `X3(1)` ↔ CSDL)*: kiểm tra mã vai trò tồn tại trong 4 vai trò hệ thống (`26–28`).
- `RB6` *(câu 29–36 – lưu tài khoản, lịch sử và gửi email)*: sinh mật khẩu tạm, chèn tài khoản, liên kết hồ sơ và ghi lịch sử `CREATE` trước (`29–32`), sau đó mới gửi email (`33`); gửi email thất bại vẫn giữ tài khoản đã tạo và trả cảnh báo (`34–35`), thành công trả thông báo hoàn tất (`36`).

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

Hàm gồm 36 câu lệnh, gộp các khối tuần tự (`22,23` và `29..33`) cùng 12 điểm quyết định (`2, 4, 6, 8, 10, 13, 16, 18, 20, 24, 27, 34`) ứng với 24 nhánh Đúng/Sai; 11 lệnh `throw` và 2 lệnh `return` đều nối về đỉnh `end`.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: trống email"| n3[3]
    n2 -->|"S: có email"| n4{4}
    n4 -->|"Đ: chưa chọn HS"| n5[5]
    n4 -->|"S: có employeeId"| n6{6}
    n6 -->|"Đ: chưa chọn vai trò"| n7[7]
    n6 -->|"S: có roleCode"| n8{8}
    n8 -->|"Đ: sai định dạng"| n9[9]
    n8 -->|"S: đúng định dạng"| n10{10}
    n10 -->|"Đ: > 255 ký tự"| n11[11]
    n10 -->|"S: <= 255 ký tự"| n12[12]
    n12 --> n13{13}
    n13 -->|"Đ: email đã có"| n14[14]
    n13 -->|"S: email mới"| n15[15]
    n15 --> n16{16}
    n16 -->|"Đ: không có hồ sơ"| n17[17]
    n16 -->|"S: hồ sơ tồn tại"| n18{18}
    n18 -->|"Đ: đã thôi việc"| n19[19]
    n18 -->|"S: đang công tác"| n20{20}
    n20 -->|"Đ: đã liên kết TK"| n21[21]
    n20 -->|"S: chưa liên kết"| n2223["22,23"]
    n2223 --> n24{24}
    n24 -->|"Đ: trùng username"| n25[25]
    n24 -->|"S: username mới"| n26[26]
    n26 --> n27{27}
    n27 -->|"Đ: không có vai trò"| n28[28]
    n27 -->|"S: vai trò hợp lệ"| n2933["29..33"]
    n2933 --> n34{34}
    n34 -->|"Đ: gửi mail lỗi"| n35[35]
    n34 -->|"S: gửi mail thành công"| n36[36]
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n11 --> E
    n14 --> E
    n17 --> E
    n19 --> E
    n21 --> E
    n25 --> E
    n28 --> E
    n35 --> E
    n36 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 11 lệnh `throw` (`3, 5, 7, 9, 11, 14, 17, 19, 21, 25, 28`) và 2 lệnh `return` (`35, 36`) nằm trên 13 nhánh thoát khác nhau, nên cần 13 đường đi riêng (`Tc1 … Tc13`) để thực thi hết toàn bộ 36 câu lệnh. Câu `17` và `21` cùng thông báo nhưng là hai câu lệnh khác nhau, nên cần cả `Tc8` (hồ sơ không tồn tại) và `Tc13` (hồ sơ đã liên kết tài khoản).

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 18 → 20 → 22,23 → 24 → 26 → 27 → 29..33 → 34 → 36 → end | `email` = `"  Long.DV@TLU.edu.vn "`, `employeeId` = `CB010`, `roleCode` = `"EMPLOYEE"`, gửi mail thành công | "Tạo tài khoản thành công", `username = "cb010"`, lưu email `long.dv@tlu.edu.vn`, ghi audit log `CREATE` | Đúng như mong đợi |
| Tc2 | start → 1 → 2 → 3 → end | `email` = `"   "`, `employeeId` = `CB010`, `roleCode` = `"EMPLOYEE"` | Lỗi "Vui lòng nhập Email" | Đúng như mong đợi |
| Tc3 | start → 1 → 2 → 4 → 5 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `""`, `roleCode` = `"EMPLOYEE"` | Lỗi "Vui lòng chọn hồ sơ nhân sự" | Đúng như mong đợi |
| Tc4 | start → 1 → 2 → 4 → 6 → 7 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB010`, `roleCode` = `""` | Lỗi "Vui lòng chọn vai trò" | Đúng như mong đợi |
| Tc5 | start → 1 → 2 → 4 → 6 → 8 → 9 → end | `email` = `"long.dvtlu.edu.vn"`, `employeeId` = `CB010`, `roleCode` = `"EMPLOYEE"` | Lỗi "Email không đúng định dạng" | Đúng như mong đợi |
| Tc6 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → end | `email` = `E(60)` (256 ký tự), `employeeId` = `CB010`, `roleCode` = `"EMPLOYEE"` | Lỗi "Email không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc7 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 14 → end | `email` = `"Binh.TT@tlu.edu.vn"` (trùng khác hoa/thường), `employeeId` = `CB010`, `roleCode` = `"EMPLOYEE"` | Lỗi "Email đã tồn tại" | Đúng như mong đợi |
| Tc8 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 17 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB998` (không có), `roleCode` = `"EMPLOYEE"` | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi |
| Tc9 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 18 → 19 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB2025108` (`terminated`), `roleCode` = `"EMPLOYEE"` | Lỗi "Không thể tạo tài khoản cho nhân sự đã thôi việc" | Đúng như mong đợi |
| Tc10 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 18 → 20 → 22,23 → 24 → 25 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB016` (đã có TK `cb016`), `roleCode` = `"EMPLOYEE"` | Lỗi "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác" | Đúng như mong đợi |
| Tc11 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 18 → 20 → 22,23 → 24 → 26 → 27 → 28 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB010`, `roleCode` = `"KHACH"` | Lỗi "Vai trò không hợp lệ" | Đúng như mong đợi |
| Tc12 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 18 → 20 → 22,23 → 24 → 26 → 27 → 29..33 → 34 → 35 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB010`, `roleCode` = `"EMPLOYEE"`, dịch vụ gửi mail lỗi | "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau.", vẫn lưu tài khoản & audit log | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 18 → 20 → 21 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB004` (đã có tài khoản `cb004`), `roleCode` = `"EMPLOYEE"` | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi |

*Kết luận C1:* bộ 13 ca **{Tc1 … Tc13}** phủ 36/36 câu lệnh, đạt **C1 = 100%**.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* mỗi điểm quyết định trong 12 điểm (`2, 4, 6, 8, 10, 13, 16, 18, 20, 24, 27, 34`) đều rẽ ra một nhánh thoát riêng ở nhánh Đúng và chỉ đi tiếp ở nhánh Sai (riêng điểm `34` rẽ ra 2 lệnh `return` ở hai nhánh). Do đó 13 đường đi ở C1 đã đi qua đủ cả 24 nhánh.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!email` | Tc2 | Tc1, Tc3..Tc13 |
| 4 | `!data.employeeId` | Tc3 | Tc1, Tc4..Tc13 |
| 6 | `!data.roleCode` | Tc4 | Tc1, Tc5..Tc13 |
| 8 | `!isValidEmail(email)` | Tc5 | Tc1, Tc6..Tc13 |
| 10 | `email.length > 255` | Tc6 | Tc1, Tc7..Tc13 |
| 13 | `existing` | Tc7 | Tc1, Tc8..Tc13 |
| 16 | `!employee` | Tc8 | Tc1, Tc9..Tc13 |
| 18 | `employee.workStatus === "terminated"` | Tc9 | Tc1, Tc10..Tc13 |
| 20 | `employee.userId` | Tc13 | Tc1, Tc10..Tc12 |
| 24 | `dupUser` | Tc10 | Tc1, Tc11, Tc12 |
| 27 | `!role` | Tc11 | Tc1, Tc12 |
| 34 | `!sent` | Tc12 | Tc1 |

*Bảng ca kiểm thử C2 (tách riêng cho độ đo phủ nhánh):*

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 18 → 20 → 22,23 → 24 → 26 → 27 → 29..33 → 34 → 36 → end | `email` = `"  Long.DV@TLU.edu.vn "`, `employeeId` = `CB010`, `roleCode` = `"EMPLOYEE"`, gửi mail thành công | "Tạo tài khoản thành công", `username = "cb010"`, lưu email `long.dv@tlu.edu.vn`, ghi audit log `CREATE` | Đúng như mong đợi |
| Tc2 | start → 1 → 2 → 3 → end | `email` = `"   "`, `employeeId` = `CB010`, `roleCode` = `"EMPLOYEE"` | Lỗi "Vui lòng nhập Email" | Đúng như mong đợi |
| Tc3 | start → 1 → 2 → 4 → 5 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `""`, `roleCode` = `"EMPLOYEE"` | Lỗi "Vui lòng chọn hồ sơ nhân sự" | Đúng như mong đợi |
| Tc4 | start → 1 → 2 → 4 → 6 → 7 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB010`, `roleCode` = `""` | Lỗi "Vui lòng chọn vai trò" | Đúng như mong đợi |
| Tc5 | start → 1 → 2 → 4 → 6 → 8 → 9 → end | `email` = `"long.dvtlu.edu.vn"`, `employeeId` = `CB010`, `roleCode` = `"EMPLOYEE"` | Lỗi "Email không đúng định dạng" | Đúng như mong đợi |
| Tc6 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → end | `email` = `E(60)` (256 ký tự), `employeeId` = `CB010`, `roleCode` = `"EMPLOYEE"` | Lỗi "Email không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc7 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 14 → end | `email` = `"Binh.TT@tlu.edu.vn"` (trùng khác hoa/thường), `employeeId` = `CB010`, `roleCode` = `"EMPLOYEE"` | Lỗi "Email đã tồn tại" | Đúng như mong đợi |
| Tc8 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 17 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB998` (không có), `roleCode` = `"EMPLOYEE"` | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi |
| Tc9 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 18 → 19 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB2025108` (`terminated`), `roleCode` = `"EMPLOYEE"` | Lỗi "Không thể tạo tài khoản cho nhân sự đã thôi việc" | Đúng như mong đợi |
| Tc10 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 18 → 20 → 22,23 → 24 → 25 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB016` (đã có TK `cb016`), `roleCode` = `"EMPLOYEE"` | Lỗi "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác" | Đúng như mong đợi |
| Tc11 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 18 → 20 → 22,23 → 24 → 26 → 27 → 28 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB010`, `roleCode` = `"KHACH"` | Lỗi "Vai trò không hợp lệ" | Đúng như mong đợi |
| Tc12 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 18 → 20 → 22,23 → 24 → 26 → 27 → 29..33 → 34 → 35 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB010`, `roleCode` = `"EMPLOYEE"`, dịch vụ gửi mail lỗi | "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau.", vẫn lưu tài khoản & audit log | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 6 → 8 → 10 → 12 → 13 → 15 → 16 → 18 → 20 → 21 → end | `email` = `"long.dv@tlu.edu.vn"`, `employeeId` = `CB004` (đã có tài khoản `cb004`), `roleCode` = `"EMPLOYEE"` | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi |

*Kết luận C2:* bộ 13 ca **{Tc1 … Tc13}** phủ 24/24 nhánh, đạt **C2 = 100%**.

**e) Độ đo C3 – bao phủ điều kiện con**

*Đồ thị dòng điều khiển ứng với C3:* hàm không có điều kiện phức hợp (`&&`, `||`). Ba ràng buộc `X2(1)`, `X2(2)`, `X2(3)` được kiểm tra bằng ba câu `if` riêng (`16`, `18`, `20`) theo đúng thứ tự của Đặc tả, nên mỗi điểm quyết định chỉ có một điều kiện con. Toàn hàm có **12 điều kiện con** (tương ứng 24 giá trị Đ/S cần phủ) và đồ thị ứng với C3 trùng với đồ thị ở mục b.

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
    n4 -->|S| n6{6}
    n6 -->|Đ| n7[7]
    n6 -->|S| n8{8}
    n8 -->|Đ| n9[9]
    n8 -->|S| n10{10}
    n10 -->|Đ| n11[11]
    n10 -->|S| n12[12]
    n12 --> n13{13}
    n13 -->|Đ| n14[14]
    n13 -->|S| n15[15]
    n15 --> n16{"16: !employee"}
    n16 -->|Đ| n17[17]
    n16 -->|S| n18{"18: terminated"}
    n18 -->|Đ| n19[19]
    n18 -->|S| n20{"20: employee.userId"}
    n20 -->|Đ| n21[21]
    n20 -->|S| n2223["22,23"]
    n2223 --> n24{24}
    n24 -->|Đ| n25[25]
    n24 -->|S| n26[26]
    n26 --> n27{27}
    n27 -->|Đ| n28[28]
    n27 -->|S| n2933["29..33"]
    n2933 --> n34{34}
    n34 -->|Đ| n35[35]
    n34 -->|S| n36[36]
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n11 --> E
    n14 --> E
    n17 --> E
    n19 --> E
    n21 --> E
    n25 --> E
    n28 --> E
    n35 --> E
    n36 --> E
```

*Cách sinh ca kiểm thử:* vì mỗi điều kiện con cũng là một điểm quyết định, bộ 13 ca ở mục d đã cho mỗi điều kiện con nhận cả giá trị Đúng và Sai; không cần bổ sung ca.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2 | `!email` | Tc2 | Tc1, Tc3..Tc13 |
| 4 | `!data.employeeId` | Tc3 | Tc1, Tc4..Tc13 |
| 6 | `!data.roleCode` | Tc4 | Tc1, Tc5..Tc13 |
| 8 | `!isValidEmail(email)` | Tc5 | Tc1, Tc6..Tc13 |
| 10 | `email.length > 255` | Tc6 | Tc1, Tc7..Tc13 |
| 13 | `existing` | Tc7 | Tc1, Tc8..Tc13 |
| 16 | `!employee` | Tc8 | Tc1, Tc9..Tc13 |
| 18 | `employee.workStatus === "terminated"` | Tc9 | Tc1, Tc10..Tc13 |
| 20 | `employee.userId` | Tc13 | Tc1, Tc10..Tc12 |
| 24 | `dupUser` | Tc10 | Tc1, Tc11, Tc12 |
| 27 | `!role` | Tc11 | Tc1, Tc12 |
| 34 | `!sent` | Tc12 | Tc1 |

*Kết luận C3:* bộ 13 ca **{Tc1 … Tc13}** (trùng bộ ca ở mục c, d) phủ 24/24 giá trị điều kiện con, đạt **C3 = 100%**.

**f) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* tách từng câu lệnh thành 1 đỉnh (không gộp như CFG) và thêm đỉnh `1` làm `def` của tham số `data`, nên đỉnh `2 … 37` tương ứng với câu `1 … 36` ở mục a. Các đỉnh `if` là đỉnh `Null` (`def = {}`, `c-use = {}`), biến điều kiện đặt ở `p-use` của hai cạnh ra. Đỉnh kết thúc là 4, 6, 8, 10, 12, 15, 18, 20, 22, 26, 29 (`throw`) và 36, 37 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `data` – def tham số |
| 2 | `const email = data.email.trim().toLowerCase()` (câu 1) |
| 3 | `if (!email)` (câu 2) |
| 4 | `throw new Error("Vui lòng nhập Email")` (câu 3) |
| 5 | `if (!data.employeeId)` (câu 4) |
| 6 | `throw new Error("Vui lòng chọn hồ sơ nhân sự")` (câu 5) |
| 7 | `if (!data.roleCode)` (câu 6) |
| 8 | `throw new Error("Vui lòng chọn vai trò")` (câu 7) |
| 9 | `if (!isValidEmail(email))` (câu 8) |
| 10 | `throw new Error("Email không đúng định dạng")` (câu 9) |
| 11 | `if (email.length > 255)` (câu 10) |
| 12 | `throw new Error("Email không được vượt quá 255 ký tự")` (câu 11) |
| 13 | `const existing = await db.findUserByEmail(email)` (câu 12) |
| 14 | `if (existing)` (câu 13) |
| 15 | `throw new Error("Email đã tồn tại")` (câu 14) |
| 16 | `const employee = await db.findEmployee(data.employeeId)` (câu 15) |
| 17 | `if (!employee)` (câu 16) |
| 18 | `throw ...` (câu 17) |
| 19 | `if (employee.workStatus === "terminated")` (câu 18) |
| 20 | `throw ...` (câu 19) |
| 21 | `if (employee.userId)` (câu 20) |
| 22 | `throw ...` (câu 21) |
| 23 | `const username = employee.staffCode.toLowerCase()` (câu 22) |
| 24 | `const dupUser = await db.findUserByUsername(username)` (câu 23) |
| 25 | `if (dupUser)` (câu 24) |
| 26 | `throw ...` (câu 25) |
| 27 | `const role = await db.findRole(data.roleCode)` (câu 26) |
| 28 | `if (!role)` (câu 27) |
| 29 | `throw new Error("Vai trò không hợp lệ")` (câu 28) |
| 30 | `const tempPassword = generateTempPassword()` (câu 29) |
| 31 | `const user = await db.insertUser(email, username, employee.id, role, tempPassword, "active")` (câu 30) |
| 32 | `await db.linkEmployee(employee.id, user.id)` (câu 31) |
| 33 | `await db.insertAuditLog(user.id, "CREATE")` (câu 32) |
| 34 | `const sent = await mailer.sendTempPassword(email, tempPassword)` (câu 33) |
| 35 | `if (!sent)` (câu 34) |
| 36 | `return { username, message: "Tài khoản đã được tạo nhưng không thể gửi email..." }` (câu 35) |
| 37 | `return { username, message: "Tạo tài khoản thành công" }` (câu 36) |

```mermaid
flowchart TD
    n1["1: data"] --> n2["2: email = data.email.trim().toLowerCase()"]
    n2 --> n3{"3: Null"}
    n3 -->|"!email"| n4(["4: throw"])
    n3 -->|"email"| n5{"5: Null"}
    n5 -->|"!data.employeeId"| n6(["6: throw"])
    n5 -->|"data.employeeId"| n7{"7: Null"}
    n7 -->|"!data.roleCode"| n8(["8: throw"])
    n7 -->|"data.roleCode"| n9{"9: Null"}
    n9 -->|"!isValidEmail(email)"| n10(["10: throw"])
    n9 -->|"isValidEmail(email)"| n11{"11: Null"}
    n11 -->|"email.length > 255"| n12(["12: throw"])
    n11 -->|"email.length <= 255"| n13["13: existing = findUserByEmail(email)"]
    n13 --> n14{"14: Null"}
    n14 -->|"existing"| n15(["15: throw"])
    n14 -->|"!existing"| n16["16: employee = findEmployee(data.employeeId)"]
    n16 --> n17{"17: Null"}
    n17 -->|"!employee"| n18(["18: throw"])
    n17 -->|"employee"| n19{"19: Null"}
    n19 -->|"terminated"| n20(["20: throw"])
    n19 -->|"!terminated"| n21{"21: Null"}
    n21 -->|"employee.userId"| n22(["22: throw"])
    n21 -->|"!employee.userId"| n23["23: username = staffCode.toLowerCase()"]
    n23 --> n24["24: dupUser = findUserByUsername(username)"]
    n24 --> n25{"25: Null"}
    n25 -->|"dupUser"| n26(["26: throw"])
    n25 -->|"!dupUser"| n27["27: role = findRole(data.roleCode)"]
    n27 --> n28{"28: Null"}
    n28 -->|"!role"| n29(["29: throw"])
    n28 -->|"role"| n30["30: tempPassword = generateTempPassword()"]
    n30 --> n31["31: user = insertUser(...)"]
    n31 --> n32["32: linkEmployee(employee.id, user.id)"]
    n32 --> n33["33: insertAuditLog(user.id, 'CREATE')"]
    n33 --> n34["34: sent = sendTempPassword(email, tempPassword)"]
    n34 --> n35{"35: Null"}
    n35 -->|"!sent"| n36(["36: return fail-mail"])
    n35 -->|"sent"| n37(["37: return ok"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {data} | {} |
| 2 | {email} | {data} |
| 3..12, 14..15, 17..22, 25..26, 28..29, 35 | {} | {} |
| 13 | {existing} | {email} |
| 16 | {employee} | {data} |
| 23 | {username} | {employee} |
| 24 | {dupUser} | {username} |
| 27 | {role} | {data} |
| 30 | {tempPassword} | {} |
| 31 | {user} | {email, username, employee, role, tempPassword} |
| 32 | {} | {employee, user} |
| 33 | {} | {user} |
| 34 | {sent} | {email, tempPassword} |
| 36, 37 | {} | {username} |

*Bảng 2 – điều kiện và p-use của các cạnh:*

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (1, 2), (2, 3), (13, 14), (16, 17), (23, 24), (24, 25), (27, 28), (30, 31), (31, 32), (32, 33), (33, 34), (34, 35) | `True` | {} |
| (3, 4) / (3, 5) | `!email` / `~(!email)` | {email} |
| (5, 6) / (5, 7) | `!data.employeeId` / `~(!data.employeeId)` | {data} |
| (7, 8) / (7, 9) | `!data.roleCode` / `~(!data.roleCode)` | {data} |
| (9, 10) / (9, 11) | `!isValidEmail(email)` / `~(!isValidEmail(email))` | {email} |
| (11, 12) / (11, 13) | `email.length > 255` / `~(email.length > 255)` | {email} |
| (14, 15) / (14, 16) | `existing` / `~existing` | {existing} |
| (17, 18) / (17, 19) | `!employee` / `~(!employee)` | {employee} |
| (19, 20) / (19, 21) | `employee.workStatus === "terminated"` / `~(employee.workStatus === "terminated")` | {employee} |
| (21, 22) / (21, 23) | `employee.userId` / `~employee.userId` | {employee} |
| (25, 26) / (25, 27) | `dupUser` / `~dupUser` | {dupUser} |
| (28, 29) / (28, 30) | `!role` / `~(!role)` | {role} |
| (35, 36) / (35, 37) | `!sent` / `~(!sent)` | {sent} |

*Các biến:* hàm có **10 biến** – `data` (1), `email` (2), `existing` (13), `employee` (16), `username` (23), `dupUser` (24), `role` (27), `tempPassword` (30), `user` (31), `sent` (34).

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | data | 1 | c-use đỉnh 2 | 1-2 |
| 2 | data | 1 | p-use (5,6) / (5,7) | 1-2-3-5-6 / 1-2-3-5-7 |
| 3 | data | 1 | p-use (7,8) / (7,9) | 1-2-3-5-7-8 / 1-2-3-5-7-9 |
| 4 | data | 1 | c-use đỉnh 16 | 1-2-3-5-7-9-11-13-14-16 |
| 5 | data | 1 | c-use đỉnh 27 | 1-2-3-5-7-9-11-13-14-16-17-19-21-23-24-25-27 |
| 6 | email | 2 | p-use (3,4) / (3,5) | 2-3-4 / 2-3-5 |
| 7 | email | 2 | p-use (9,10) / (9,11) | 2-3-5-7-9-10 / 2-3-5-7-9-11 |
| 8 | email | 2 | p-use (11,12) / (11,13) | 2-3-5-7-9-11-12 / 2-3-5-7-9-11-13 |
| 9 | email | 2 | c-use đỉnh 13 | 2-3-5-7-9-11-13 |
| 10 | email | 2 | c-use đỉnh 31 | 2-3-5-7-9-11-13-14-16-17-19-21-23-24-25-27-28-30-31 |
| 11 | email | 2 | c-use đỉnh 34 | 2-3-5-7-9-11-13-14-16-17-19-21-23-24-25-27-28-30-31-32-33-34 |
| 12 | existing | 13 | p-use (14,15) / (14,16) | 13-14-15 / 13-14-16 |
| 13 | employee | 16 | p-use (17,18) / (17,19) | 16-17-18 / 16-17-19 |
| 14 | employee | 16 | p-use (19,20) / (19,21) | 16-17-19-20 / 16-17-19-21 |
| 15 | employee | 16 | p-use (21,22) / (21,23) | 16-17-19-21-22 / 16-17-19-21-23 |
| 16 | employee | 16 | c-use đỉnh 23 | 16-17-19-21-23 |
| 17 | employee | 16 | c-use đỉnh 31 | 16-17-19-21-23-24-25-27-28-30-31 |
| 18 | employee | 16 | c-use đỉnh 32 | 16-17-19-21-23-24-25-27-28-30-31-32 |
| 19 | username | 23 | c-use đỉnh 24 | 23-24 |
| 20 | username | 23 | c-use đỉnh 31 | 23-24-25-27-28-30-31 |
| 21 | username | 23 | c-use đỉnh 36 | 23-24-25-27-28-30-31-32-33-34-35-36 |
| 22 | username | 23 | c-use đỉnh 37 | 23-24-25-27-28-30-31-32-33-34-35-37 |
| 23 | dupUser | 24 | p-use (25,26) / (25,27) | 24-25-26 / 24-25-27 |
| 24 | role | 27 | p-use (28,29) / (28,30) | 27-28-29 / 27-28-30 |
| 25 | role | 27 | c-use đỉnh 31 | 27-28-30-31 |
| 26 | tempPassword | 30 | c-use đỉnh 31 | 30-31 |
| 27 | tempPassword | 30 | c-use đỉnh 34 | 30-31-32-33-34 |
| 28 | user | 31 | c-use đỉnh 32 | 31-32 |
| 29 | user | 31 | c-use đỉnh 33 | 31-32-33 |
| 30 | sent | 34 | p-use (35,36) / (35,37) | 34-35-36 / 34-35-37 |

Không biến nào bị gán lại sau lần gán đầu nên mọi đường đều def-clear; không có bất thường dòng dữ liệu; hàm không có vòng lặp nên mọi đường từ đỉnh 1 tới đỉnh kết thúc đều khả thi.

*Complete-path* (từ đỉnh 1 tới đỉnh kết thúc):
- **P1** = 1-2-3-5-7-9-11-13-14-16-17-19-21-23-24-25-27-28-30-31-32-33-34-35-37 (Tạo tài khoản & gửi mail thành công)
- **P2** = 1-2-3-4 (Trống email)
- **P3** = 1-2-3-5-6 (Chưa chọn hồ sơ)
- **P4** = 1-2-3-5-7-8 (Chưa chọn vai trò)
- **P5** = 1-2-3-5-7-9-10 (Email sai định dạng)
- **P6** = 1-2-3-5-7-9-11-12 (Email > 255 ký tự)
- **P7** = 1-2-3-5-7-9-11-13-14-15 (Email đã tồn tại)
- **P8** = 1-2-3-5-7-9-11-13-14-16-17-18 (Hồ sơ không tồn tại)
- **P9** = 1-2-3-5-7-9-11-13-14-16-17-19-20 (Nhân sự đã thôi việc)
- **P10** = 1-2-3-5-7-9-11-13-14-16-17-19-21-23-24-25-26 (Trùng username)
- **P11** = 1-2-3-5-7-9-11-13-14-16-17-19-21-23-24-25-27-28-29 (Vai trò không hợp lệ)
- **P12** = 1-2-3-5-7-9-11-13-14-16-17-19-21-23-24-25-27-28-30-31-32-33-34-35-36 (Tạo tài khoản thành công nhưng gửi mail thất bại)
- **P13** = 1-2-3-5-7-9-11-13-14-16-17-19-21-22 (Hồ sơ đã liên kết tài khoản)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `data` | {P1}: `P1` đi qua đường `1-2` (def tại 1 tới sử dụng đầu tiên tại đỉnh 2). | {P1}: `P1` đi thẳng tới cuối hàm nên phủ đủ cả 3 `c-use` tại 2, 16, 27. | {P1, P3, P4}: `P3` phủ `(5,6)`, `P4` phủ `(7,8)`, `P1` phủ `(5,7)` và `(7,9)`. | {P1, P3, P4}: không có nhánh song song ở giữa nên mỗi cặp `def–use` chỉ có 1 `du-path` duy nhất, trùng tập All-p-uses. |
| `email` | {P1}: `P1` qua `2-3-5-..-13` tới sử dụng của `email`. | {P1}: `P1` đi qua đủ 3 đỉnh `c-use` tại 13, 31, 34. | {P1, P2, P5, P6}: `P2` phủ `(3,4)`, `P5` phủ `(9,10)`, `P6` phủ `(11,12)`, `P1` phủ `(3,5)`, `(9,11)`, `(11,13)`. | {P1, P2, P5, P6}: mỗi cặp `def–use` chỉ có 1 `du-path` duy nhất nên tập All-p-uses đã phủ đủ All-du-paths. |
| `existing` | {P1}: `P1` đi qua đường `13-14-16`. | không áp dụng – chỉ kiểm tra ở `if` (không có `c-use`). | {P1, P7}: `P1` phủ `(14,16)` (`~existing`), `P7` phủ `(14,15)` (`existing`). | {P1, P7}: có đúng 2 `du-path` đơn `13-14-15` và `13-14-16`. |
| `employee` | {P1}: `P1` đi qua `16-17-19-21-23` tới `c-use` đầu tiên tại 23. | {P1}: `P1` đi qua đủ cả 3 đỉnh `c-use` tại 23, 31, 32. | {P1, P8, P9, P13}: `P8` phủ `(17,18)`, `P9` phủ `(19,20)`, `P13` phủ `(21,22)`, `P1` phủ `(17,19)`, `(19,21)` và `(21,23)`. | {P1, P8, P9, P13}: mỗi cặp `def–use` của `employee` chỉ có 1 `du-path` duy nhất. |
| `username` | {P1}: `P1` đi qua đường `23-24`. | {P1, P12}: `P1` tới đỉnh 24, 31, 37 (gửi mail thành công); phải thêm `P12` để tới đỉnh 36 (gửi mail thất bại). | không áp dụng – `username` không xuất hiện trong điều kiện rẽ nhánh (`p-use`). | {P1, P12}: hai nhánh thoát cuối tại 36 và 37 tạo ra 2 `du-path` riêng từ đỉnh 23. |
| `dupUser` | {P1}: `P1` đi qua đường `24-25-27`. | không áp dụng – chỉ kiểm tra điều kiện ở `if` (không có `c-use`). | {P1, P10}: `P1` phủ `(25,27)` (`~dupUser`), `P10` phủ `(25,26)` (`dupUser`). | {P1, P10}: có đúng 2 `du-path` đơn `24-25-26` và `24-25-27`. |
| `role` | {P1}: `P1` đi qua `27-28-30-31`. | {P1}: `P1` tới đỉnh `c-use` duy nhất là 31. | {P1, P11}: `P1` phủ `(28,30)` (`role`), `P11` phủ `(28,29)` (`!role`). | {P1, P11}: phủ cả 2 nhánh rẽ tại 28 và đường tới 31. |
| `tempPassword` | {P1}: `P1` đi qua đường `30-31`. | {P1}: `P1` đi qua đủ cả 2 đỉnh `c-use` tại 31 và 34. | không áp dụng – không xuất hiện trong điều kiện rẽ nhánh (`p-use`). | {P1}: chỉ có 2 `du-path` đơn đều nằm trọn trên `P1`. |
| `user` | {P1}: `P1` đi qua đường `31-32`. | {P1}: `P1` đi qua đủ cả 2 đỉnh `c-use` tại 32 và 33. | không áp dụng – không xuất hiện trong điều kiện rẽ nhánh (`p-use`). | {P1}: cả 2 `du-path` tới 32 và 33 đều nằm trên `P1`. |
| `sent` | {P1}: `P1` đi qua đường `34-35-37`. | không áp dụng – chỉ kiểm tra điều kiện ở `if` (không có `c-use`). | {P1, P12}: `P1` phủ `(35,37)` (`sent`), `P12` phủ `(35,36)` (`!sent`). | {P1, P12}: có đúng 2 `du-path` đơn `34-35-36` và `34-35-37`. |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:* lấy hội điều kiện các cạnh dọc theo từng đường `P1 … P13`, rút gọn tương đương sang dạng khẳng định rồi đối chiếu dữ liệu mẫu để chọn nghiệm.

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `email && data.employeeId && data.roleCode && isValidEmail(email) && email.length <= 255 && !existing && employee && workStatus !== "terminated" && !employee.userId && !dupUser && role && sent` | `"  Long.DV@TLU.edu.vn "`, `CB010`, `"EMPLOYEE"`, mail OK |
| P2 | `!email` | `"   "`, `CB010`, `"EMPLOYEE"` |
| P3 | `email && !data.employeeId` | `"long.dv@tlu.edu.vn"`, `""`, `"EMPLOYEE"` |
| P4 | `email && data.employeeId && !data.roleCode` | `"long.dv@tlu.edu.vn"`, `CB010`, `""` |
| P5 | `email && data.employeeId && data.roleCode && !isValidEmail(email)` | `"long.dvtlu.edu.vn"`, `CB010`, `"EMPLOYEE"` |
| P6 | `email && data.employeeId && data.roleCode && isValidEmail(email) && email.length > 255` | `E(60)` (256 ký tự), `CB010`, `"EMPLOYEE"` |
| P7 | `email && data.employeeId && data.roleCode && isValidEmail(email) && email.length <= 255 && existing` | `"Binh.TT@tlu.edu.vn"`, `CB010`, `"EMPLOYEE"` |
| P8 | `... && !existing && !employee` | `"long.dv@tlu.edu.vn"`, `CB998`, `"EMPLOYEE"` |
| P9 | `... && !existing && employee && workStatus === "terminated"` | `"long.dv@tlu.edu.vn"`, `CB2025108`, `"EMPLOYEE"` |
| P10 | `... && !terminated && !employee.userId && dupUser` | `"long.dv@tlu.edu.vn"`, `CB016`, `"EMPLOYEE"` |
| P11 | `... && !dupUser && !role` | `"long.dv@tlu.edu.vn"`, `CB010`, `"KHACH"` |
| P12 | `... && role && !sent` | `"long.dv@tlu.edu.vn"`, `CB010`, `"EMPLOYEE"`, mail lỗi |
| P13 | `... && !existing && employee && workStatus !== "terminated" && employee.userId` | `"long.dv@tlu.edu.vn"`, `CB004`, `"EMPLOYEE"` |

| Mã ca | Đường đi | Đầu vào chính | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
|---|---|---|---|---|---|
| DF1 | P1 | `"  Long.DV@TLU.edu.vn "`, `CB010`, `"EMPLOYEE"` | "Tạo tài khoản thành công" | Đúng như mong đợi | All-defs cả 10 biến; All-c-uses `data, email, employee, role, tempPassword, user`; p-use (35,37) |
| DF2 | P2 | `"   "`, `CB010`, `"EMPLOYEE"` | Lỗi "Vui lòng nhập Email" | Đúng như mong đợi | p-use (3,4) của `email` |
| DF3 | P3 | `"long.dv@tlu.edu.vn"`, `""`, `"EMPLOYEE"` | Lỗi "Vui lòng chọn hồ sơ nhân sự" | Đúng như mong đợi | p-use (5,6) của `data` |
| DF4 | P4 | `"long.dv@tlu.edu.vn"`, `CB010`, `""` | Lỗi "Vui lòng chọn vai trò" | Đúng như mong đợi | All-p-uses còn lại của `data` (7,8) |
| DF5 | P5 | `"long.dvtlu.edu.vn"`, `CB010`, `"EMPLOYEE"` | Lỗi "Email không đúng định dạng" | Đúng như mong đợi | p-use (9,10) của `email` |
| DF6 | P6 | `E(60)` (256 ký tự), `CB010`, `"EMPLOYEE"` | Lỗi "Email không được vượt quá 255 ký tự" | Đúng như mong đợi | All-p-uses còn lại của `email` (11,12) |
| DF7 | P7 | `"Binh.TT@tlu.edu.vn"`, `CB010`, `"EMPLOYEE"` | Lỗi "Email đã tồn tại" | Đúng như mong đợi | All-p-uses còn lại của `existing` (14,15) |
| DF8 | P8 | `"long.dv@tlu.edu.vn"`, `CB998`, `"EMPLOYEE"` | Lỗi hồ sơ không tồn tại (thông báo chung) | Đúng như mong đợi | p-use (17,18) của `employee` |
| DF9 | P9 | `"long.dv@tlu.edu.vn"`, `CB2025108`, `"EMPLOYEE"` | Lỗi nhân sự đã thôi việc | Đúng như mong đợi | p-use (19,20) của `employee` |
| DF10 | P10 | `"long.dv@tlu.edu.vn"`, `CB016`, `"EMPLOYEE"` | Lỗi trùng tên đăng nhập | Đúng như mong đợi | All-p-uses còn lại của `dupUser` (25,26) |
| DF11 | P11 | `"long.dv@tlu.edu.vn"`, `CB010`, `"KHACH"` | Lỗi "Vai trò không hợp lệ" | Đúng như mong đợi | All-p-uses còn lại của `role` (28,29) |
| DF12 | P12 | `"long.dv@tlu.edu.vn"`, `CB010`, `"EMPLOYEE"`, mail lỗi | Tạo thành công nhưng báo gửi mail thất bại | Đúng như mong đợi | All-c-uses còn lại của `username` (đỉnh 36); All-p-uses còn lại của `sent` (35,36) |
| DF13 | P13 | `"long.dv@tlu.edu.vn"`, `CB004`, `"EMPLOYEE"` | Lỗi hồ sơ đã liên kết tài khoản (thông báo chung) | Đúng như mong đợi | All-p-uses còn lại của `employee` (21,22) |

*Kết luận dòng dữ liệu:* bộ 13 ca **{DF1 … DF13}** (trùng `Tc1 … Tc13`) đạt **All-du-paths** cho cả 10 biến, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

#### Kiểm thử đơn vị

*Đơn vị kiểm thử (mã đầy đủ theo đặc tả, không phải backend HRMS):* `createAccount()` (UC 1.5), `createEvaluation()` (UC 1.6), `appointEmployee()` (UC 1.7). Lớp truy cập CSDL được thay bằng stub.

Mã của 3 hàm được **chép nguyên văn từ mục a) của phần kiểm thử hộp trắng** (cùng đánh số câu lệnh). Ngoài lớp CSDL `db`, dịch vụ gửi thư `mailer` cũng được thay bằng stub. Các hàm xử lý thuần `isValidEmail`, `isValidDate`, `isValidAmount`, `generateTempPassword`, `isLeaderPosition` dùng bản cài đặt thật theo đặc tả; theo quy ước hộp trắng, mỗi lời gọi chỉ là một câu lệnh và thân các hàm này nằm ngoài đơn vị.

Cách dẫn ra bộ test: **mỗi đường đi `Tc` / `DF` ở phần hộp trắng ứng với đúng một test** (cho biết test phải đi nhánh nào), còn **dữ liệu đầu vào và kết quả mong đợi lấy từ bảng ca kiểm thử hộp đen** (cột *Dữ liệu kiểm thử* và *Kết quả mong đợi*). Mỗi test ghi chú `// Tc… – Dữ liệu: TC_…` để đối chiếu.

*Phần dùng chung của tệp kiểm thử:*

```ts
import { beforeEach, describe, expect, test, vi } from "vitest";
import { appointEmployee, createAccount, createEvaluation } from "../src/auth/auth.service";
import { db } from "../src/auth/db";
import { mailer } from "../src/auth/mailer";

vi.mock("../src/auth/db");
vi.mock("../src/auth/mailer");

const TODAY = "2026-10-09"; // ngày chạy mẫu 09/10/2026 của hộp đen, dạng ISO như ghi chú hộp trắng
const ACTOR = "tccb_user"; // tài khoản thao tác (Phòng TCCB)

beforeEach(() => {
  vi.resetAllMocks();
});
```

*Đơn vị kiểm thử:* hàm `createAccount(data)`; mã kiểm thử nằm trong khối `describe("createAccount …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (chép từ mục a) phần hộp trắng UC 1.5, cùng 36 câu lệnh và đánh số; chỉ thêm `export` và khai báo kiểu)

```ts
export async function createAccount(data: any) {
  const email = data.email.trim().toLowerCase();                       // 1
  if (!email)                                                          // 2
    throw new Error("Vui lòng nhập Email");                            // 3
  if (!data.employeeId)                                                // 4
    throw new Error("Vui lòng chọn hồ sơ nhân sự");                    // 5
  if (!data.roleCode)                                                  // 6
    throw new Error("Vui lòng chọn vai trò");                          // 7
  if (!isValidEmail(email))                                            // 8
    throw new Error("Email không đúng định dạng");                     // 9
  if (email.length > 255)                                              // 10
    throw new Error("Email không được vượt quá 255 ký tự");            // 11
  const existing = await db.findUserByEmail(email);                    // 12
  if (existing)                                                        // 13
    throw new Error("Email đã tồn tại");                               // 14
  const employee = await db.findEmployee(data.employeeId);             // 15
  if (!employee)                                                       // 16
    throw new Error("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"); // 17
  if (employee.workStatus === "terminated")                            // 18
    throw new Error("Không thể tạo tài khoản cho nhân sự đã thôi việc"); // 19
  if (employee.userId)                                                 // 20
    throw new Error("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"); // 21
  const username = employee.staffCode.toLowerCase();                   // 22
  const dupUser = await db.findUserByUsername(username);               // 23
  if (dupUser)                                                         // 24
    throw new Error("Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác"); // 25
  const role = await db.findRole(data.roleCode);                       // 26
  if (!role)                                                           // 27
    throw new Error("Vai trò không hợp lệ");                           // 28
  const tempPassword = generateTempPassword();                         // 29
  const user = await db.insertUser(email, username, employee.id, role, tempPassword, "active"); // 30
  await db.linkEmployee(employee.id, user.id);                         // 31
  await db.insertAuditLog(user.id, "CREATE");                          // 32
  const sent = await mailer.sendTempPassword(email, tempPassword);     // 33
  if (!sent)                                                           // 34
    return { username, message: "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau." }; // 35
  return { username, message: "Tạo tài khoản thành công" };            // 36
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm tham số `data` (`email`, `employeeId`, `roleCode`) và **giá trị do stub trả về** ở câu 12 (`db.findUserByEmail`), 15 (`db.findEmployee`), 23 (`db.findUserByUsername`), 26 (`db.findRole`), 30 (`db.insertUser`) và 33 (`mailer.sendTempPassword`). Hàm `givenAccountData()` dựng "CSDL giả" theo *Dữ liệu chung* của hộp đen UC 1.5: tài khoản `cb002` dùng `binh.tt@tlu.edu.vn`; hồ sơ `CB010` chưa có tài khoản, `CB004` đã liên kết tài khoản `cb004`, `CB2025108` đã thôi việc, `CB016` chưa liên kết nhưng tên đăng nhập `cb016` đã có; không có `CB998`; có 4 vai trò `ADMIN`, `TCCB`, `TCKT`, `EMPLOYEE` (không có `KHACH`). Tham số `mailSent` quyết định dịch vụ gửi thư thành công hay lỗi.

*Đầu ra của đơn vị* là giá trị `return` ở câu 35, 36 hoặc lỗi `throw` ở 11 câu `3, 5, 7, 9, 11, 14, 17, 19, 21, 25, 28`. Ngoài ra còn kiểm tra **tác dụng phụ**: các lời gọi ghi ở câu 30–33 (`insertUser`, `linkEmployee`, `insertAuditLog`, `sendTempPassword`) có xảy ra hay không và nhận tham số gì.

| Điểm quyết định | Đầu vào làm điều kiện Đúng (tham số + stub) | Đầu ra khi Đúng | Ca Đúng | Ca Sai |
| :--- | :--- | :--- | :--- | :--- |
| 2 `!email` | `email` = `"   "` (sau `trim()` thành rỗng) | Câu 3: "Vui lòng nhập Email" | UT_02 | UT_01 |
| 4 `!data.employeeId` | `employeeId` = `""` | Câu 5: "Vui lòng chọn hồ sơ nhân sự" | UT_03 | UT_01 |
| 6 `!data.roleCode` | `roleCode` = `""` | Câu 7: "Vui lòng chọn vai trò" | UT_04 | UT_01 |
| 8 `!isValidEmail(email)` | `email` = `long.dvtlu.edu.vn` (thiếu `@`) | Câu 9: "Email không đúng định dạng" | UT_05 | UT_01 |
| 10 `email.length > 255` | `email` = `E(60)` (đúng định dạng, 256 ký tự) | Câu 11: "Email không được vượt quá 255 ký tự" | UT_06 | UT_01 |
| 13 `existing` | `email` = `Binh.TT@tlu.edu.vn` ⇒ stub `findUserByEmail("binh.tt@tlu.edu.vn")` → tài khoản `cb002` | Câu 14: "Email đã tồn tại" | UT_07 | UT_01 |
| 16 `!employee` | `employeeId` = `CB998` ⇒ stub `findEmployee` → `undefined` | Câu 17: "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | UT_08 | UT_01 |
| 18 `workStatus === "terminated"` | `employeeId` = `CB2025108` ⇒ hồ sơ `terminated` | Câu 19: "Không thể tạo tài khoản cho nhân sự đã thôi việc" | UT_09 | UT_01 |
| 20 `employee.userId` | `employeeId` = `CB004` ⇒ hồ sơ có `userId: "u-cb004"` | Câu 21 (cùng thông báo với câu 17) | UT_13 | UT_01 |
| 24 `dupUser` | `employeeId` = `CB016` ⇒ stub `findUserByUsername("cb016")` → tài khoản `cb016` | Câu 25: "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác" | UT_10 | UT_01 |
| 27 `!role` | `roleCode` = `KHACH` ⇒ stub `findRole` → `undefined` | Câu 28: "Vai trò không hợp lệ" | UT_11 | UT_01 |
| 34 `!sent` | stub `sendTempPassword` → `false` | Câu 35: cảnh báo gửi mail thất bại, tài khoản vẫn được lưu | UT_12 | UT_01 |

Ba điểm 16, 18, 20 kiểm tra hồ sơ theo đúng thứ tự `X2(1) → X2(2) → X2(3)` của Đặc tả (tồn tại → chưa thôi việc → chưa liên kết tài khoản).

Bộ 13 test đi đúng 13 đường đi của hộp trắng: **UT_UC1.5_k đi đường Tck** (k = 1…13), cũng là DF1–DF13 của kiểm thử dòng dữ liệu. Vì vậy bộ test giữ được **C1 = C2 = C3 = 100%** và **All-du-paths** đã chứng minh ở phần hộp trắng.

*Dữ liệu kiểm thử lấy từ đâu:*
- **Từ hộp đen (12/13 ca):** mỗi ca lỗi lấy đúng giá trị bị thay ở cột *Dữ liệu kiểm thử* của một ca hộp đen đi đúng đường Tc tương ứng; các trường còn lại giữ *Dữ liệu chuẩn* (`long.dv@tlu.edu.vn`, `CB010`, `Cán bộ nhân sự` = `EMPLOYEE`). Thông báo lỗi mong đợi chép nguyên văn cột *Kết quả mong đợi* của ca đó.
- **Bổ sung từ hộp trắng (1 ca):** UT_UC1.5_11 (`roleCode` = `KHACH`) thuộc vùng `X3-N2`, chỉ tạo được khi gọi API trực tiếp. Bảng ca hộp đen đã ghi vùng này được phủ ở kiểm thử đơn vị.
- Các ca hộp đen khác chỉ đi lại nhánh đã có test nên không viết thêm. Ví dụ: TC_UC1.5_06, 19, 20 (các dạng sai định dạng khác) cùng nhánh với UT_05; TC_UC1.5_08 (trùng email chính xác) cùng nhánh với UT_07; TC_UC1.5_13–15 (độ dài danh nghĩa, biên 254 và 255) cùng nhánh với UT_01. Riêng TC_UC1.5_01 (nhấn "Hủy", `RB1`) xử lý trên giao diện trước khi gọi hàm.

**c) Bảng ca kiểm thử**

Ngoài đầu ra ghi trong bảng, mọi ca lỗi còn khẳng định **không ghi CSDL và không gửi mail** (`expectNoAccountSaved()`).

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (khác dữ liệu chuẩn) | Giá trị stub quyết định nhánh | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.5_01 | Tc1 | TC_UC1.5_16 | `email` = `"  Long.DV@TLU.edu.vn "` | `findUserByEmail` → `undefined`; `findEmployee` → `CB010`; `findUserByUsername("cb010")` → `undefined`; `findRole` → `EMPLOYEE`; `insertUser` → `{ id: "u-new" }`; `sendTempPassword` → `true` | Trả về `{ username: "cb010", message: "Tạo tài khoản thành công" }`; `insertUser` nhận email `long.dv@tlu.edu.vn`, tên đăng nhập `cb010`, trạng thái `active`; gọi `linkEmployee("CB010", "u-new")`, `insertAuditLog("u-new", "CREATE")`; gửi mail tới `long.dv@tlu.edu.vn` đúng mật khẩu tạm đã lưu | Đạt |
| UT_UC1.5_02 | Tc2 | TC_UC1.5_17 | `email` = `"   "` | – (dừng trước khi tra CSDL) | Lỗi "Vui lòng nhập Email" | Đạt |
| UT_UC1.5_03 | Tc3 | TC_UC1.5_03 | `employeeId` = `""` | – | Lỗi "Vui lòng chọn hồ sơ nhân sự" | Đạt |
| UT_UC1.5_04 | Tc4 | TC_UC1.5_04 | `roleCode` = `""` | – | Lỗi "Vui lòng chọn vai trò" | Đạt |
| UT_UC1.5_05 | Tc5 | TC_UC1.5_05 | `email` = `long.dvtlu.edu.vn` | – | Lỗi "Email không đúng định dạng" | Đạt |
| UT_UC1.5_06 | Tc6 | TC_UC1.5_07 | `email` = `E(60)` (256 ký tự) | – | Lỗi "Email không được vượt quá 255 ký tự" | Đạt |
| UT_UC1.5_07 | Tc7 | TC_UC1.5_09 | `email` = `Binh.TT@tlu.edu.vn` | `findUserByEmail("binh.tt@tlu.edu.vn")` → tài khoản `cb002` | Lỗi "Email đã tồn tại"; `findUserByEmail` nhận email đã chuyển chữ thường | Đạt |
| UT_UC1.5_08 | Tc8 | TC_UC1.5_10 | `employeeId` = `CB998` | `findEmployee` → `undefined` | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đạt |
| UT_UC1.5_09 | Tc9 | TC_UC1.5_21 | `employeeId` = `CB2025108` | `findEmployee` → hồ sơ `terminated`, `userId: null` | Lỗi "Không thể tạo tài khoản cho nhân sự đã thôi việc" | Đạt |
| UT_UC1.5_10 | Tc10 | TC_UC1.5_22 | `employeeId` = `CB016` | `findUserByUsername("cb016")` → tài khoản `cb016` | Lỗi "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác" | Đạt |
| UT_UC1.5_11 | Tc11 | – (bổ sung từ hộp trắng, vùng `X3-N2`) | `roleCode` = `KHACH` | `findRole` → `undefined` | Lỗi "Vai trò không hợp lệ" | Đạt |
| UT_UC1.5_12 | Tc12 | TC_UC1.5_12 | Dữ liệu chuẩn, dịch vụ gửi thư lỗi | `sendTempPassword` → `false` | Trả về `{ username: "cb010", message: "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau." }`; vẫn gọi `linkEmployee`, `insertAuditLog` | Đạt |
| UT_UC1.5_13 | Tc13 | TC_UC1.5_11 | `employeeId` = `CB004` | `findEmployee` → hồ sơ có `userId: "u-cb004"` | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đạt |

**d) Mã kiểm thử**

```ts
describe("createAccount – UC 1.5 Thêm mới tài khoản người dùng", () => {
  // "Dữ liệu chung" của bảng ca kiểm thử hộp đen UC 1.5
  const ACCOUNTS = [
    { id: "u-cb002", username: "cb002", email: "binh.tt@tlu.edu.vn" },
    { id: "u-cb004", username: "cb004", email: "dung.pt@tlu.edu.vn" }, // đã liên kết hồ sơ CB004
    { id: "u-cb016", username: "cb016", email: "hai.tm@tlu.edu.vn" }, // tồn tại độc lập, chưa liên kết CB016
  ];
  const PROFILES = [
    { id: "CB010", staffCode: "CB010", userId: null, workStatus: "working" }, // Đỗ Văn Long
    { id: "CB004", staffCode: "CB004", userId: "u-cb004", workStatus: "working" }, // Phạm Thị Dung
    { id: "CB2025108", staffCode: "CB2025108", userId: null, workStatus: "terminated" }, // Nguyễn Văn Nghỉ
    { id: "CB016", staffCode: "CB016", userId: null, workStatus: "working" }, // Trần Minh Hải
  ]; // không có CB998
  const ROLES = ["ADMIN", "TCCB", "TCKT", "EMPLOYEE"]; // "Cán bộ nhân sự" = EMPLOYEE; không có KHACH
  const STD = { email: "long.dv@tlu.edu.vn", employeeId: "CB010", roleCode: "EMPLOYEE" }; // Dữ liệu chuẩn
  // Chuỗi biên E(m) của hộp đen: dài 196 + m ký tự, phần tên 64 ký tự, mỗi nhãn tên miền <= 63 ký tự
  const E = (m: number) =>
    "long.dv" + "x".repeat(57) + "@" + "a".repeat(59) + "." + "b".repeat(59) + "." + "c".repeat(m) + ".tlu.edu.vn";

  function givenAccountData(mailSent = true) {
    vi.mocked(db.findUserByEmail).mockImplementation(async (email) => ACCOUNTS.find((a) => a.email === email));
    vi.mocked(db.findEmployee).mockImplementation(async (id) => PROFILES.find((p) => p.id === id));
    vi.mocked(db.findUserByUsername).mockImplementation(async (u) => ACCOUNTS.find((a) => a.username === u));
    vi.mocked(db.findRole).mockImplementation(async (code) => (ROLES.includes(code) ? { code } : undefined));
    vi.mocked(db.insertUser).mockResolvedValue({ id: "u-new" });
    vi.mocked(mailer.sendTempPassword).mockResolvedValue(mailSent);
  }

  function expectNoAccountSaved() {
    expect(db.insertUser).not.toHaveBeenCalled();
    expect(db.linkEmployee).not.toHaveBeenCalled();
    expect(db.insertAuditLog).not.toHaveBeenCalled();
    expect(mailer.sendTempPassword).not.toHaveBeenCalled();
  }

  test("UT_UC1.5_01 Test_CreateAccount_DuLieuHopLeCanChuanHoa_TaoTaiKhoanVaGuiMail", async () => {
    // Tc1 – Dữ liệu: TC_UC1.5_16
    givenAccountData();
    const res = await createAccount({ ...STD, email: "  Long.DV@TLU.edu.vn " });
    expect(res).toEqual({ username: "cb010", message: "Tạo tài khoản thành công" });
    expect(db.insertUser).toHaveBeenCalledWith("long.dv@tlu.edu.vn", "cb010", "CB010", { code: "EMPLOYEE" }, expect.any(String), "active");
    expect(db.linkEmployee).toHaveBeenCalledWith("CB010", "u-new");
    expect(db.insertAuditLog).toHaveBeenCalledWith("u-new", "CREATE");
    const tempPassword = vi.mocked(db.insertUser).mock.calls[0][4];
    expect(mailer.sendTempPassword).toHaveBeenCalledWith("long.dv@tlu.edu.vn", tempPassword);
  });

  test("UT_UC1.5_02 Test_CreateAccount_EmailChiKhoangTrang_BaoLoi", async () => {
    // Tc2 – Dữ liệu: TC_UC1.5_17
    givenAccountData();
    await expect(createAccount({ ...STD, email: "   " })).rejects.toThrow("Vui lòng nhập Email");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_03 Test_CreateAccount_ChuaChonHoSo_BaoLoi", async () => {
    // Tc3 – Dữ liệu: TC_UC1.5_03
    givenAccountData();
    await expect(createAccount({ ...STD, employeeId: "" })).rejects.toThrow("Vui lòng chọn hồ sơ nhân sự");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_04 Test_CreateAccount_ChuaChonVaiTro_BaoLoi", async () => {
    // Tc4 – Dữ liệu: TC_UC1.5_04
    givenAccountData();
    await expect(createAccount({ ...STD, roleCode: "" })).rejects.toThrow("Vui lòng chọn vai trò");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_05 Test_CreateAccount_EmailThieuAcong_BaoLoi", async () => {
    // Tc5 – Dữ liệu: TC_UC1.5_05
    givenAccountData();
    await expect(createAccount({ ...STD, email: "long.dvtlu.edu.vn" })).rejects.toThrow("Email không đúng định dạng");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_06 Test_CreateAccount_EmailDai256KyTu_BaoLoi", async () => {
    // Tc6 – Dữ liệu: TC_UC1.5_07
    givenAccountData();
    expect(E(60)).toHaveLength(256);
    await expect(createAccount({ ...STD, email: E(60) })).rejects.toThrow("Email không được vượt quá 255 ký tự");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_07 Test_CreateAccount_EmailTrungKhacHoaThuong_BaoLoi", async () => {
    // Tc7 – Dữ liệu: TC_UC1.5_09
    givenAccountData();
    await expect(createAccount({ ...STD, email: "Binh.TT@tlu.edu.vn" })).rejects.toThrow("Email đã tồn tại");
    expect(db.findUserByEmail).toHaveBeenCalledWith("binh.tt@tlu.edu.vn");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_08 Test_CreateAccount_HoSoKhongTonTai_BaoLoi", async () => {
    // Tc8 – Dữ liệu: TC_UC1.5_10
    givenAccountData();
    await expect(createAccount({ ...STD, employeeId: "CB998" }))
      .rejects.toThrow("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_09 Test_CreateAccount_HoSoDaThoiViec_BaoLoi", async () => {
    // Tc9 – Dữ liệu: TC_UC1.5_21
    givenAccountData();
    await expect(createAccount({ ...STD, employeeId: "CB2025108" }))
      .rejects.toThrow("Không thể tạo tài khoản cho nhân sự đã thôi việc");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_10 Test_CreateAccount_MaCanBoTrungTenDangNhap_BaoLoi", async () => {
    // Tc10 – Dữ liệu: TC_UC1.5_22
    givenAccountData();
    await expect(createAccount({ ...STD, employeeId: "CB016" }))
      .rejects.toThrow("Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác");
    expect(db.findUserByUsername).toHaveBeenCalledWith("cb016");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_11 Test_CreateAccount_VaiTroKhongCoTrongHeThong_BaoLoi", async () => {
    // Tc11 – Dữ liệu bổ sung từ hộp trắng (vùng X3-N2 chỉ tạo được khi gọi API trực tiếp)
    givenAccountData();
    await expect(createAccount({ ...STD, roleCode: "KHACH" })).rejects.toThrow("Vai trò không hợp lệ");
    expectNoAccountSaved();
  });

  test("UT_UC1.5_12 Test_CreateAccount_GuiMailThatBai_VanTaoTaiKhoan", async () => {
    // Tc12 – Dữ liệu: TC_UC1.5_12 (dịch vụ gửi thư lỗi)
    givenAccountData(false);
    const res = await createAccount(STD);
    expect(res).toEqual({
      username: "cb010",
      message: "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau.",
    });
    expect(db.linkEmployee).toHaveBeenCalledWith("CB010", "u-new");
    expect(db.insertAuditLog).toHaveBeenCalledWith("u-new", "CREATE");
  });

  test("UT_UC1.5_13 Test_CreateAccount_HoSoDaCoTaiKhoan_BaoLoi", async () => {
    // Tc13 – Dữ liệu: TC_UC1.5_11
    givenAccountData();
    await expect(createAccount({ ...STD, employeeId: "CB004" }))
      .rejects.toThrow("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác");
    expectNoAccountSaved();
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenAccountData()` cài 5 stub CSDL và stub gửi thư theo "CSDL giả" ở mục b; UT_12 gọi `givenAccountData(false)` để dịch vụ gửi thư trả về lỗi. `STD` là *Dữ liệu chuẩn* của hộp đen; mỗi ca chỉ ghi đè trường ở cột *Đầu vào*, ví dụ `{ ...STD, employeeId: "CB016" }`.
- **Act** (thực hiện) ← cột *Đầu vào*: gọi `createAccount(...)` một lần với bộ dữ liệu của ca.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*:
  - Giá trị trả về kiểm tra bằng `expect(res).toEqual(...)`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`, thông báo chép đúng cột *Kết quả mong đợi* của ca hộp đen.
  - `expectNoAccountSaved()` khẳng định 4 lời gọi ghi (`insertUser`, `linkEmployee`, `insertAuditLog`, `sendTempPassword`) không xảy ra.
  - Ở ca thành công, `toHaveBeenCalledWith(...)` kiểm tra tham số của các lời gọi ghi. UT_01 lấy mật khẩu tạm từ lời gọi `insertUser` (`mock.calls[0][4]`) để khẳng định email gửi đi chứa đúng mật khẩu đã lưu (`RB6`).
  - UT_06 khẳng định chuỗi `E(60)` dài đúng 256 ký tự trước khi gọi hàm. UT_07 và UT_10 kiểm tra thêm tham số stub nhận được để xác nhận câu 1 đã chuyển email về chữ thường và câu 22 đã chuyển mã cán bộ về chữ thường.

#### Kiểm thử tự động

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.5-them-tai-khoan.spec.ts`. Trong 26 ca hộp đen đã thiết kế: **12 đạt / 6 không đạt / 8 chưa có kết quả** trong báo cáo chạy (tỷ lệ đạt 46,2%).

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
| TC_UC1.5_23 | Phần tên Email dài 65 ký tự (max+ tên) | Email: `long.dv` + `58` chữ `x` + `@tlu.edu.vn` (tên 65 ký tự, tổng 77 ≤ 255) | Báo "Email không đúng định dạng"; không tạo tài khoản. | `tests/uc-1.5-them-tai-khoan.spec.ts:287` *(chưa chạy thực tế)* |
| TC_UC1.5_24 | Nhãn tên miền dài 63 ký tự (max nhãn) | Email: `long.dv@` + `63` chữ `a` + `.tlu.edu.vn` (nhãn 63 ký tự, tổng 82 ≤ 255) | Như TC_UC1.5_13; Email được lưu đủ 82 ký tự. | `tests/uc-1.5-them-tai-khoan.spec.ts:294` *(chưa chạy thực tế)* |
| TC_UC1.5_25 | Nhãn tên miền dài 64 ký tự (max+ nhãn) | Email: `long.dv@` + `64` chữ `a` + `.tlu.edu.vn` (nhãn 64 ký tự, tổng 83 ≤ 255) | Báo "Email không đúng định dạng"; không tạo tài khoản. | `tests/uc-1.5-them-tai-khoan.spec.ts:300` *(chưa chạy thực tế)* |
| TC_UC1.5_26 | Phần tên và nhãn tên miền dài 1 ký tự (min) | Email: `a@t.vn` (phần tên 1 ký tự, nhãn `t` 1 ký tự, tổng 6 ký tự) | Như TC_UC1.5_13; Email được lưu là `a@t.vn`. | `tests/uc-1.5-them-tai-khoan.spec.ts:306` *(chưa chạy thực tế)* |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG (Nguyễn Hồng Phúc)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.5_01 … TC_UC1.5_26.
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

  async function expectCreatedWithEmail(page: Page, email: string) {
    await fill(page, { ...STD, email });
    await save(page);
    await expectMessage(page, MSG.success);
    const info = page.getByRole("dialog", { name: "Thông tin đăng nhập" });
    await expect(info).toBeVisible();
    const password = (await info.locator("dd").nth(1).innerText()).trim();
    await info.getByRole("button", { name: "Đã lưu" }).click();

    const row = await userRow("CB010");
    expect(row.staff_code, "liên kết hồ sơ CB010").toBe("CB010");
    expect(row.email, "Email được lưu đủ, không bị cắt").toBe(email.toLowerCase());
    expect(row.email).toHaveLength(email.length);
    expect(await auditCount(row.id, "CREATE"), "ghi lịch sử").toBe(1);
    await expect.poll(() => sink.mailsTo(email).length).toBe(1);
    expect(decodeMail(sink.mailsTo(email)[0]!.data)).toContain(password);
  }

  test("TC_UC1.5_23 – Phần tên Email dài 65 ký tự (max+ tên)", async ({ page }) => {
    const email = `long.dv${"x".repeat(58)}@tlu.edu.vn`;
    expect(email.split("@")[0]).toHaveLength(65);
    expect(email).toHaveLength(77);
    await expectRejected(page, { ...STD, email }, MSG.emailFormat);
  });

  test("TC_UC1.5_24 – Nhãn tên miền dài 63 ký tự (max nhãn)", async ({ page }) => {
    const email = `long.dv@${"a".repeat(63)}.tlu.edu.vn`;
    expect(email).toHaveLength(82);
    await expectCreatedWithEmail(page, email);
  });

  test("TC_UC1.5_25 – Nhãn tên miền dài 64 ký tự (max+ nhãn)", async ({ page }) => {
    const email = `long.dv@${"a".repeat(64)}.tlu.edu.vn`;
    expect(email).toHaveLength(83);
    await expectRejected(page, { ...STD, email }, MSG.emailFormat);
  });

  test("TC_UC1.5_26 – Phần tên và nhãn tên miền dài 1 ký tự (min)", async ({ page }) => {
    await expectCreatedWithEmail(page, "a@t.vn");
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
| TC_UC1.5_23 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy (ca mới bổ sung cho biên độ dài Ràng buộc (3) của X1). |
| TC_UC1.5_24 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy (ca mới bổ sung cho biên độ dài Ràng buộc (3) của X1). |
| TC_UC1.5_25 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy (ca mới bổ sung cho biên độ dài Ràng buộc (3) của X1). |
| TC_UC1.5_26 | Chưa có kết quả | – | Không có kết quả trong báo cáo chạy (ca mới bổ sung cho biên độ dài Ràng buộc (3) của X1). |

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
- **Ca mới mở rộng đặc tả (TC_UC1.5_19–26):** Đã viết kịch bản Playwright cho email có khoảng trắng ở giữa / `..`, các biên độ dài phần tên (`1, 65`) và nhãn tên miền (`1, 63, 64`) của Ràng buộc (3), hồ sơ `"Đã thôi việc"` (`CB2025108`) và trùng `username` theo `staffCode` (`CB016`); các ca này đang ở trạng thái *Chưa có kết quả* (chờ chạy bổ sung trên môi trường `ptdapm` + PostgreSQL).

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

*Hàm được phân tích (mã đầy đủ theo đặc tả UC 1.6):* `createEvaluation(employeeId, data, actorUserId)` – kiểm tra nhân sự, rẽ nhánh kiểm tra thông tin Khen thưởng / Kỷ luật theo đúng thứ tự `RB3` với thông báo lỗi riêng cho từng trường, kiểm tra ngày quyết định (`RB4`), số tiền thưởng (`RB5`), trùng số quyết định (`RB6`), lưu cài đặt hiển thị (`X8`) và lịch sử (`RB7`). Điểm cuối API tham chiếu: `POST /api/employees/:employeeId/evaluations`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function createEvaluation(employeeId, data, actorUserId) {
  const empId = employeeId.trim();                                          // 1
  if (!empId)                                                               // 2
    throw new Error("Vui lòng nhập mã nhân sự");                            // 3
  const employee = await db.findEmployeeById(empId);                        // 4
  if (!employee)                                                            // 5
    throw new Error("Không tìm thấy nhân sự");                              // 6
  if (employee.workStatus === "terminated")                                 // 7
    throw new Error("Không thể ghi nhận đánh giá cho nhân sự đã thôi việc."); // 8
  if (data.evalType === "REWARD") {                                         // 9
    const rewardType = data.rewardType.trim();                              // 10
    if (!rewardType)                                                        // 11
      throw new Error("Loại khen thưởng không được để trống");              // 12
    if (rewardType.length > 255)                                            // 13
      throw new Error("Loại khen thưởng không được vượt quá 255 ký tự");    // 14
    const content = data.content.trim();                                    // 15
    if (!content)                                                           // 16
      throw new Error("Nội dung không được để trống");                      // 17
    const rewardName = data.rewardName.trim();                              // 18
    if (!rewardName)                                                        // 19
      throw new Error("Tên khen thưởng không được để trống");               // 20
    if (rewardName.length > 255)                                            // 21
      throw new Error("Tên đánh giá không được vượt quá 255 ký tự");        // 22
  } else {
    const disciplineName = data.disciplineName.trim();                      // 23
    if (!disciplineName)                                                    // 24
      throw new Error("Tên kỷ luật không được để trống");                   // 25
    if (disciplineName.length > 255)                                        // 26
      throw new Error("Tên đánh giá không được vượt quá 255 ký tự");        // 27
  }
  const decisionOn = data.decisionOn.trim();                                // 28
  if (!decisionOn)                                                          // 29
    throw new Error("Ngày quyết định không được để trống");                 // 30
  if (!isValidDate(decisionOn))                                             // 31
    throw new Error("Ngày quyết định không hợp lệ");                        // 32
  if (decisionOn < employee.hiredOn)                                        // 33
    throw new Error("Ngày quyết định không được trước ngày tuyển dụng của nhân sự"); // 34
  if (decisionOn > db.today())                                              // 35
    throw new Error("Ngày quyết định không được sau ngày hiện tại");        // 36
  if (data.evalType === "REWARD") {                                         // 37
    const decisionNo = data.decisionNo.trim();                              // 38
    if (!decisionNo)                                                        // 39
      throw new Error("Số quyết định không được để trống");                 // 40
    if (decisionNo.length > 50)                                             // 41
      throw new Error("Số quyết định không được vượt quá 50 ký tự");        // 42
    const rawAmount = data.rewardAmount.trim();                             // 43
    if (rawAmount !== "") {                                                 // 44
      if (!isValidAmount(rawAmount))                                        // 45
        throw new Error("Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân"); // 46
      if (data.rewardType.trim() === "Khen thưởng tinh thần" && Number(rawAmount) > 0) // 47
        throw new Error("Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"); // 48
    }
    const year = decisionOn.slice(0, 4);                                    // 49
    const dup = await db.findEvaluationByDecision(empId, decisionNo, year); // 50
    if (dup)                                                                // 51
      throw new Error(`Số quyết định "${decisionNo}" đã tồn tại trong năm ${year}. Vui lòng sử dụng số quyết định khác.`); // 52
  } else {
    const disciplineType = data.disciplineType.trim();                      // 53
    if (!disciplineType)                                                    // 54
      throw new Error("Loại kỷ luật không được để trống");                  // 55
    if (disciplineType.length > 255)                                        // 56
      throw new Error("Loại kỷ luật không được vượt quá 255 ký tự");        // 57
    const reason = data.reason.trim();                                      // 58
    if (!reason)                                                            // 59
      throw new Error("Lý do không được để trống");                         // 60
    const actionForm = data.actionForm.trim();                              // 61
    if (!actionForm)                                                        // 62
      throw new Error("Hình thức xử lý không được để trống");               // 63
    if (actionForm.length > 255)                                            // 64
      throw new Error("Hình thức xử lý không được vượt quá 255 ký tự");     // 65
  }
  const saved = await db.insertEvaluation(empId, data, data.showToEmployee, data.showToFinance); // 66
  await db.insertAuditLog(actorUserId, "CREATE", saved.id);                 // 67
  return {
    id: saved.id,
    evalType: data.evalType,
    message: data.evalType === "REWARD" ? "Ghi nhận khen thưởng thành công" : "Ghi nhận kỷ luật thành công",
  };                                                                        // 68
}
```

*Ghi chú:* Ngày biểu mẫu nhập dạng `dd/mm/yyyy` được chuẩn hóa sang ISO `yyyy-mm-dd` khi truyền vào hàm (`09/10/2026` → `"2026-10-09"`, `db.today()` = `"2026-10-09"`). Nút "Hủy" (`RB2`) đóng hộp thoại trên UI trước khi gọi hàm. Tiền đề dữ liệu mẫu (đồng bộ Đặc tả): `CB2026001` (`working`, `hiredOn = "2020-09-01"`, trong năm `2026` đã có QĐ `099/QĐ-KT-2026`); `CB2025108` (`terminated`); không tồn tại `CB999999`. Ký hiệu `T×256`, `H×256` là chuỗi 256 ký tự, `X×51` là 51 ký tự.

*Đối chiếu mã nguồn với đặc tả (`RB1–RB7` và `X1–X8`):*
- `RB1` *(câu 1–8 – kiểm tra `X1(1)–(2)`)*: chuẩn hóa và kiểm tra `employeeId` rỗng (`1–3`), hồ sơ tồn tại `X1(1)` (`4–6`) và chưa thôi việc `X1(2)` (`7–8`).
- `RB2` *(Nút "Hủy")*: đóng hộp thoại trên giao diện ở bước tra cứu hoặc biểu mẫu chi tiết trước khi gọi `createEvaluation`.
- `RB3` *(câu 9–27 và 37–65 – rẽ nhánh theo `X2(1)–(2)`)*: nếu `X2 = "REWARD"` (`9, 37`) kiểm tra theo thứ tự `X7(1), X7(3)` (`rewardType` `10–14`, `content` `15–17`) → `X3(1), X3(2)` (`rewardName` `18–22`) → `X4` (`28–36`) → `X5(1), X5(3)` (`decisionNo` `38–42`) → `X6` (`43–48`); nếu `X2 = "DISCIPLINE"` kiểm tra `X3(1), X3(2)` (`disciplineName` `23–27`) → `X4` (`28–36`) → `X7(2), X7(3)` (`disciplineType` `53–57`, `reason` `58–60`, `actionForm` `61–65`).
- `RB4` *(câu 28–36 – `X4(1)–(2)` ↔ `X1`)*: kiểm tra ngày quyết định không rỗng và hợp lệ trên lịch `X4(1)` (`28–32`), không trước `employee.hiredOn` và không sau `db.today()` theo `X4(2)` (`33–36`).
- `RB5` *(câu 43–48 – `X6(1)–(3)` ↔ `X7`)*: khi `X6` không rỗng (`44`), kiểm tra số không âm tối đa 2 chữ số thập phân `X6(1), X6(3)` (`45–46`) và cấm `> 0` nếu `Loại khen thưởng = "Khen thưởng tinh thần"` theo `X6(2)` (`47–48`).
- `RB6` *(câu 49–52 – `X5(2)` ↔ CSDL)*: chỉ sau khi các trường Khen thưởng hợp lệ hết mới tra trùng Số quyết định theo `(empId, decisionNo, year)` (`49–52`).
- `RB7` *(câu 66–68 – lưu cùng `X8(1)` & lịch sử)*: lưu đánh giá kèm 2 cờ hiển thị `X8(1)` (`showToEmployee`, `showToFinance`) (`66`), ghi lịch sử `CREATE` (`67`) và trả kết quả (`68`).

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

Hàm gồm 68 câu lệnh, gộp các khối tuần tự (`49,50` và `66,67,68`) cùng 27 điểm quyết định (`2, 5, 7, 9, 11, 13, 16, 19, 21, 24, 26, 29, 31, 33, 35, 37, 39, 41, 44, 45, 47, 51, 54, 56, 59, 62, 64`) ứng với 54 nhánh Đúng/Sai; 24 lệnh `throw` và đoạn `return` (`66,67,68`) nối về `end`.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|Đ| n3[3]
    n2 -->|S| n4[4]
    n4 --> n5{5}
    n5 -->|Đ| n6[6]
    n5 -->|S| n7{7}
    n7 -->|Đ| n8[8]
    n7 -->|S| n9{9}
    n9 -->|Đ: REWARD| n10[10]
    n10 --> n11{11}
    n11 -->|Đ| n12[12]
    n11 -->|S| n13{13}
    n13 -->|Đ| n14[14]
    n13 -->|S| n15[15]
    n15 --> n16{16}
    n16 -->|Đ| n17[17]
    n16 -->|S| n18[18]
    n18 --> n19{19}
    n19 -->|Đ| n20[20]
    n19 -->|S| n21{21}
    n21 -->|Đ| n22[22]
    n21 -->|S| n28[28]
    n9 -->|S: DISCIPLINE| n23[23]
    n23 --> n24{24}
    n24 -->|Đ| n25[25]
    n24 -->|S| n26{26}
    n26 -->|Đ| n27[27]
    n26 -->|S| n28
    n28 --> n29{29}
    n29 -->|Đ| n30[30]
    n29 -->|S| n31{31}
    n31 -->|Đ| n32[32]
    n31 -->|S| n33{33}
    n33 -->|Đ| n34[34]
    n33 -->|S| n35{35}
    n35 -->|Đ| n36[36]
    n35 -->|S| n37{37}
    n37 -->|Đ: REWARD| n38[38]
    n38 --> n39{39}
    n39 -->|Đ| n40[40]
    n39 -->|S| n41{41}
    n41 -->|Đ| n42[42]
    n41 -->|S| n43[43]
    n43 --> n44{44}
    n44 -->|Đ: có tiền| n45{45}
    n44 -->|S: trống| n4950["49,50"]
    n45 -->|Đ| n46[46]
    n45 -->|S| n47{47}
    n47 -->|Đ| n48[48]
    n47 -->|S| n4950
    n4950 --> n51{51}
    n51 -->|Đ| n52[52]
    n51 -->|S| n6668["66,67,68"]
    n37 -->|S: DISCIPLINE| n53[53]
    n53 --> n54{54}
    n54 -->|Đ| n55[55]
    n54 -->|S| n56{56}
    n56 -->|Đ| n57[57]
    n56 -->|S| n58[58]
    n58 --> n59{59}
    n59 -->|Đ| n60[60]
    n59 -->|S| n61[61]
    n61 --> n62{62}
    n62 -->|Đ| n63[63]
    n62 -->|S| n64{64}
    n64 -->|Đ| n65[65]
    n64 -->|S| n6668
    n3 --> E(((end)))
    n6 --> E
    n8 --> E
    n12 --> E
    n14 --> E
    n17 --> E
    n20 --> E
    n22 --> E
    n25 --> E
    n27 --> E
    n30 --> E
    n32 --> E
    n34 --> E
    n36 --> E
    n40 --> E
    n42 --> E
    n46 --> E
    n48 --> E
    n52 --> E
    n55 --> E
    n57 --> E
    n60 --> E
    n63 --> E
    n65 --> E
    n6668 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* hàm có 24 lệnh `throw` nằm trên 24 nhánh thoát riêng (`3, 6, 8, 12, 14, 17, 20, 22, 25, 27, 30, 32, 34, 36, 40, 42, 46, 48, 52, 55, 57, 60, 63, 65`); khi đi qua nhánh Khen thưởng có nhập tiền thưởng (`Tc1`: `44` Đúng → `45` Sai → `47` Sai → `49,50` → `51` Sai → `66,67,68`), khối `66, 67, 68` đã được thực thi. Vì vậy cần **25 đường đi riêng** (`Tc1, Tc3 … Tc26`) để phủ hết 68/68 câu lệnh (các nhánh `64` Sai và `44` Sai không phát sinh câu lệnh mới nên được bổ sung ở độ đo C2).

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 41 → 43 → 44 → 45 → 47 → 49,50 → 51 → 66,67,68 → end | `CB2026001`, `REWARD`, Loại `"Khen thưởng vật chất"`, Tên `T×128`, Nội dung `"Hoàn thành xuất sắc"`, Ngày `"2026-05-15"`, QĐ `"1020/QĐ-KT-2026"`, Tiền `"1500000.50"`, Hiển thị `true/true` | "Ghi nhận khen thưởng thành công", ghi audit log `CREATE` | Đúng như mong đợi |
| Tc3 | start → 1 → 2 → 3 → end | `employeeId` = `""` | Lỗi "Vui lòng nhập mã nhân sự" | Đúng như mong đợi |
| Tc4 | start → 1 → 2 → 4 → 5 → 6 → end | `employeeId` = `"CB999999"` | Lỗi "Không tìm thấy nhân sự" | Đúng như mong đợi |
| Tc5 | start → 1 → 2 → 4 → 5 → 7 → 8 → end | `employeeId` = `"CB2025108"` (`terminated`) | Lỗi "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." | Đúng như mong đợi |
| Tc6 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 12 → end | `CB2026001`, `REWARD`, `rewardType` = `""` | Lỗi "Loại khen thưởng không được để trống" | Đúng như mong đợi |
| Tc7 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 14 → end | `CB2026001`, `REWARD`, `rewardType` = `T×256` | Lỗi "Loại khen thưởng không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc8 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 17 → end | `CB2026001`, `REWARD`, `rewardType` hợp lệ, `content` = `""` | Lỗi "Nội dung không được để trống" | Đúng như mong đợi |
| Tc9 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 20 → end | `CB2026001`, `REWARD`, `rewardType`, `content` hợp lệ, `rewardName` = `""` | Lỗi "Tên khen thưởng không được để trống" | Đúng như mong đợi |
| Tc10 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 22 → end | `CB2026001`, `REWARD`, `rewardName` = `T×256` | Lỗi "Tên đánh giá không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc11 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 25 → end | `CB2026001`, `DISCIPLINE`, `disciplineName` = `""` | Lỗi "Tên kỷ luật không được để trống" | Đúng như mong đợi |
| Tc12 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 27 → end | `CB2026001`, `DISCIPLINE`, `disciplineName` = `T×256` | Lỗi "Tên đánh giá không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 30 → end | `CB2026001`, `REWARD`, `decisionOn` = `"   "` | Lỗi "Ngày quyết định không được để trống" | Đúng như mong đợi |
| Tc14 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 32 → end | `CB2026001`, `REWARD`, `decisionOn` = `"2026-02-31"` | Lỗi "Ngày quyết định không hợp lệ" | Đúng như mong đợi |
| Tc15 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 34 → end | `CB2026001`, `REWARD`, `decisionOn` = `"2020-08-31"` (`< hiredOn`) | Lỗi "Ngày quyết định không được trước ngày tuyển dụng của nhân sự" | Đúng như mong đợi |
| Tc16 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 36 → end | `CB2026001`, `REWARD`, `decisionOn` = `"2026-10-10"` (`> today`) | Lỗi "Ngày quyết định không được sau ngày hiện tại" | Đúng như mong đợi |
| Tc17 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 40 → end | `CB2026001`, `REWARD`, `decisionNo` = `"   "` | Lỗi "Số quyết định không được để trống" | Đúng như mong đợi |
| Tc18 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 41 → 42 → end | `CB2026001`, `REWARD`, `decisionNo` = `X×51` | Lỗi "Số quyết định không được vượt quá 50 ký tự" | Đúng như mong đợi |
| Tc19 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 41 → 43 → 44 → 45 → 46 → end | `CB2026001`, `REWARD`, `rewardAmount` = `"1000.123"` | Lỗi "Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân" | Đúng như mong đợi |
| Tc20 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 41 → 43 → 44 → 45 → 47 → 48 → end | `CB2026001`, `REWARD`, Loại `"Khen thưởng tinh thần"`, `rewardAmount` = `"500000"` | Lỗi "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0" | Đúng như mong đợi |
| Tc21 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 41 → 43 → 44 → 45 → 47 → 49,50 → 51 → 52 → end | `CB2026001`, `REWARD`, `decisionNo` = `"099/QĐ-KT-2026"`, `decisionOn` = `"2026-05-15"` | Lỗi `Số quyết định "099/QĐ-KT-2026" đã tồn tại trong năm 2026...` | Đúng như mong đợi |
| Tc22 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 35 → 37 → 53 → 54 → 55 → end | `CB2026001`, `DISCIPLINE`, `disciplineName` hợp lệ, `disciplineType` = `""` | Lỗi "Loại kỷ luật không được để trống" | Đúng như mong đợi |
| Tc23 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 35 → 37 → 53 → 54 → 56 → 57 → end | `CB2026001`, `DISCIPLINE`, `disciplineType` = `T×256` | Lỗi "Loại kỷ luật không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc24 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 35 → 37 → 53 → 54 → 56 → 58 → 59 → 60 → end | `CB2026001`, `DISCIPLINE`, `disciplineType` hợp lệ, `reason` = `""` | Lỗi "Lý do không được để trống" | Đúng như mong đợi |
| Tc25 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 35 → 37 → 53 → 54 → 56 → 58 → 59 → 61 → 62 → 63 → end | `CB2026001`, `DISCIPLINE`, `disciplineType`, `reason` hợp lệ, `actionForm` = `""` | Lỗi "Hình thức xử lý không được để trống" | Đúng như mong đợi |
| Tc26 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 35 → 37 → 53 → 54 → 56 → 58 → 59 → 61 → 62 → 64 → 65 → end | `CB2026001`, `DISCIPLINE`, `actionForm` = `H×256` | Lỗi "Hình thức xử lý không được vượt quá 255 ký tự" | Đúng như mong đợi |

*Kết luận C1:* bộ 25 ca **{Tc1, Tc3 … Tc26}** phủ 68/68 câu lệnh, đạt **C1 = 100%**.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* 27 điểm quyết định tương ứng 54 nhánh. 25 ca ở C1 còn thiếu nhánh Sai của điểm `64` (`64` Sai → `66,67,68`, tức Kỷ luật hợp lệ) và nhánh Sai của điểm `44` (`rawAmount !== ""` là Sai, tức Khen thưởng để trống tiền thưởng). Bổ sung **Tc2** (Kỷ luật hợp lệ, đồng thời kiểm tra tắt hiển thị `false/false` của `X8`) và **Tc27** (Khen thưởng không nhập tiền thưởng) để đạt 100% nhánh.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!empId` | Tc3 | Tc1, Tc2, Tc4..Tc27 |
| 5 | `!employee` | Tc4 | Tc1, Tc2, Tc5..Tc27 |
| 7 | `employee.workStatus === "terminated"` | Tc5 | Tc1, Tc2, Tc6..Tc27 |
| 9 | `data.evalType === "REWARD"` | Tc1, Tc6..Tc10, Tc13..Tc21, Tc27 | Tc2, Tc11, Tc12, Tc22..Tc26 |
| 11 | `!rewardType` | Tc6 | Tc1, Tc7..Tc10, Tc13..Tc21, Tc27 |
| 13 | `rewardType.length > 255` | Tc7 | Tc1, Tc8..Tc10, Tc13..Tc21, Tc27 |
| 16 | `!content` | Tc8 | Tc1, Tc9, Tc10, Tc13..Tc21, Tc27 |
| 19 | `!rewardName` | Tc9 | Tc1, Tc10, Tc13..Tc21, Tc27 |
| 21 | `rewardName.length > 255` | Tc10 | Tc1, Tc13..Tc21, Tc27 |
| 24 | `!disciplineName` | Tc11 | Tc2, Tc12, Tc22..Tc26 |
| 26 | `disciplineName.length > 255` | Tc12 | Tc2, Tc22..Tc26 |
| 29 | `!decisionOn` | Tc13 | Tc1, Tc2, Tc14..Tc27 |
| 31 | `!isValidDate(decisionOn)` | Tc14 | Tc1, Tc2, Tc15..Tc27 |
| 33 | `decisionOn < employee.hiredOn` | Tc15 | Tc1, Tc2, Tc16..Tc27 |
| 35 | `decisionOn > db.today()` | Tc16 | Tc1, Tc2, Tc17..Tc27 |
| 37 | `data.evalType === "REWARD"` | Tc1, Tc17..Tc21, Tc27 | Tc2, Tc22..Tc26 |
| 39 | `!decisionNo` | Tc17 | Tc1, Tc18..Tc21, Tc27 |
| 41 | `decisionNo.length > 50` | Tc18 | Tc1, Tc19..Tc21, Tc27 |
| 44 | `rawAmount !== ""` | Tc1, Tc19, Tc20, Tc21 | Tc27 |
| 45 | `!isValidAmount(rawAmount)` | Tc19 | Tc1, Tc20, Tc21 |
| 47 | `data.rewardType.trim() === "Khen thưởng tinh thần" && Number(rawAmount) > 0` | Tc20 | Tc1, Tc21 |
| 51 | `dup` | Tc21 | Tc1, Tc27 |
| 54 | `!disciplineType` | Tc22 | Tc2, Tc23..Tc26 |
| 56 | `disciplineType.length > 255` | Tc23 | Tc2, Tc24..Tc26 |
| 59 | `!reason` | Tc24 | Tc2, Tc25, Tc26 |
| 62 | `!actionForm` | Tc25 | Tc2, Tc26 |
| 64 | `actionForm.length > 255` | Tc26 | Tc2 |

*Bảng ca kiểm thử C2 (tách riêng, gồm toàn bộ 27 ca phủ 54 nhánh):*

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 41 → 43 → 44 → 45 → 47 → 49,50 → 51 → 66,67,68 → end | `CB2026001`, `REWARD`, Loại `"Khen thưởng vật chất"`, Tên `T×128`, Nội dung `"Hoàn thành xuất sắc"`, Ngày `"2026-05-15"`, QĐ `"1020/QĐ-KT-2026"`, Tiền `"1500000.50"`, Hiển thị `true/true` | "Ghi nhận khen thưởng thành công", ghi audit log `CREATE` | Đúng như mong đợi |
| Tc2 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 35 → 37 → 53 → 54 → 56 → 58 → 59 → 61 → 62 → 64 → 66,67,68 → end | `CB2026001`, `DISCIPLINE`, Loại `"Kỷ luật hành chính"`, Tên `"Vi phạm quy chế"`, Ngày `"2026-05-15"`, Lý do `"Đi muộn nhiều lần"`, Hình thức `"Khiển trách"`, Hiển thị `false/false` | "Ghi nhận kỷ luật thành công", ghi audit log `CREATE` | Đúng như mong đợi |
| Tc3 | start → 1 → 2 → 3 → end | `employeeId` = `""` | Lỗi "Vui lòng nhập mã nhân sự" | Đúng như mong đợi |
| Tc4 | start → 1 → 2 → 4 → 5 → 6 → end | `employeeId` = `"CB999999"` | Lỗi "Không tìm thấy nhân sự" | Đúng như mong đợi |
| Tc5 | start → 1 → 2 → 4 → 5 → 7 → 8 → end | `employeeId` = `"CB2025108"` (`terminated`) | Lỗi "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." | Đúng như mong đợi |
| Tc6 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 12 → end | `CB2026001`, `REWARD`, `rewardType` = `""` | Lỗi "Loại khen thưởng không được để trống" | Đúng như mong đợi |
| Tc7 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 14 → end | `CB2026001`, `REWARD`, `rewardType` = `T×256` | Lỗi "Loại khen thưởng không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc8 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 17 → end | `CB2026001`, `REWARD`, `rewardType` hợp lệ, `content` = `""` | Lỗi "Nội dung không được để trống" | Đúng như mong đợi |
| Tc9 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 20 → end | `CB2026001`, `REWARD`, `rewardType`, `content` hợp lệ, `rewardName` = `""` | Lỗi "Tên khen thưởng không được để trống" | Đúng như mong đợi |
| Tc10 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 22 → end | `CB2026001`, `REWARD`, `rewardName` = `T×256` | Lỗi "Tên đánh giá không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc11 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 25 → end | `CB2026001`, `DISCIPLINE`, `disciplineName` = `""` | Lỗi "Tên kỷ luật không được để trống" | Đúng như mong đợi |
| Tc12 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 27 → end | `CB2026001`, `DISCIPLINE`, `disciplineName` = `T×256` | Lỗi "Tên đánh giá không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 30 → end | `CB2026001`, `REWARD`, `decisionOn` = `"   "` | Lỗi "Ngày quyết định không được để trống" | Đúng như mong đợi |
| Tc14 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 32 → end | `CB2026001`, `REWARD`, `decisionOn` = `"2026-02-31"` | Lỗi "Ngày quyết định không hợp lệ" | Đúng như mong đợi |
| Tc15 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 34 → end | `CB2026001`, `REWARD`, `decisionOn` = `"2020-08-31"` (`< hiredOn`) | Lỗi "Ngày quyết định không được trước ngày tuyển dụng của nhân sự" | Đúng như mong đợi |
| Tc16 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 36 → end | `CB2026001`, `REWARD`, `decisionOn` = `"2026-10-10"` (`> today`) | Lỗi "Ngày quyết định không được sau ngày hiện tại" | Đúng như mong đợi |
| Tc17 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 40 → end | `CB2026001`, `REWARD`, `decisionNo` = `"   "` | Lỗi "Số quyết định không được để trống" | Đúng như mong đợi |
| Tc18 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 41 → 42 → end | `CB2026001`, `REWARD`, `decisionNo` = `X×51` | Lỗi "Số quyết định không được vượt quá 50 ký tự" | Đúng như mong đợi |
| Tc19 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 41 → 43 → 44 → 45 → 46 → end | `CB2026001`, `REWARD`, `rewardAmount` = `"1000.123"` | Lỗi "Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân" | Đúng như mong đợi |
| Tc20 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 41 → 43 → 44 → 45 → 47 → 48 → end | `CB2026001`, `REWARD`, Loại `"Khen thưởng tinh thần"`, `rewardAmount` = `"500000"` | Lỗi "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0" | Đúng như mong đợi |
| Tc21 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 41 → 43 → 44 → 45 → 47 → 49,50 → 51 → 52 → end | `CB2026001`, `REWARD`, `decisionNo` = `"099/QĐ-KT-2026"`, `decisionOn` = `"2026-05-15"` | Lỗi `Số quyết định "099/QĐ-KT-2026" đã tồn tại trong năm 2026...` | Đúng như mong đợi |
| Tc22 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 35 → 37 → 53 → 54 → 55 → end | `CB2026001`, `DISCIPLINE`, `disciplineName` hợp lệ, `disciplineType` = `""` | Lỗi "Loại kỷ luật không được để trống" | Đúng như mong đợi |
| Tc23 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 35 → 37 → 53 → 54 → 56 → 57 → end | `CB2026001`, `DISCIPLINE`, `disciplineType` = `T×256` | Lỗi "Loại kỷ luật không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc24 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 35 → 37 → 53 → 54 → 56 → 58 → 59 → 60 → end | `CB2026001`, `DISCIPLINE`, `disciplineType` hợp lệ, `reason` = `""` | Lỗi "Lý do không được để trống" | Đúng như mong đợi |
| Tc25 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 35 → 37 → 53 → 54 → 56 → 58 → 59 → 61 → 62 → 63 → end | `CB2026001`, `DISCIPLINE`, `disciplineType`, `reason` hợp lệ, `actionForm` = `""` | Lỗi "Hình thức xử lý không được để trống" | Đúng như mong đợi |
| Tc26 | start → 1 → 2 → 4 → 5 → 7 → 9 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 35 → 37 → 53 → 54 → 56 → 58 → 59 → 61 → 62 → 64 → 65 → end | `CB2026001`, `DISCIPLINE`, `actionForm` = `H×256` | Lỗi "Hình thức xử lý không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc27 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 41 → 43 → 44 → 49,50 → 51 → 66,67,68 → end | `CB2026001`, `REWARD`, như `Tc1` nhưng `rewardAmount` = `""` | "Ghi nhận khen thưởng thành công", tiền thưởng lưu rỗng | Đúng như mong đợi |

*Kết luận C2:* bộ 27 ca **{Tc1 … Tc27}** phủ 54/54 nhánh, đạt **C2 = 100%**.

**e) Độ đo C3 – bao phủ điều kiện con**

*Đồ thị dòng điều khiển ứng với C3:* hàm có 1 điểm quyết định phức hợp tại câu 47 được tách theo quy tắc đánh giá tắt (`&&`):
- Câu 47: **47a** `data.rewardType.trim() === "Khen thưởng tinh thần"`, **47b** `Number(rawAmount) > 0` (`&&`).

Kết hợp với 26 điều kiện đơn, toàn hàm có **28 điều kiện con** (tương ứng 56 giá trị Đ/S cần phủ).

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|Đ| n3[3]
    n2 -->|S| n4[4]
    n4 --> n5{5}
    n5 -->|Đ| n6[6]
    n5 -->|S| n7{7}
    n7 -->|Đ| n8[8]
    n7 -->|S| n9{9}
    n9 -->|Đ| n10[10]
    n10 --> n11{11}
    n11 -->|Đ| n12[12]
    n11 -->|S| n13{13}
    n13 -->|Đ| n14[14]
    n13 -->|S| n15[15]
    n15 --> n16{16}
    n16 -->|Đ| n17[17]
    n16 -->|S| n18[18]
    n18 --> n19{19}
    n19 -->|Đ| n20[20]
    n19 -->|S| n21{21}
    n21 -->|Đ| n22[22]
    n21 -->|S| n28[28]
    n9 -->|S| n23[23]
    n23 --> n24{24}
    n24 -->|Đ| n25[25]
    n24 -->|S| n26{26}
    n26 -->|Đ| n27[27]
    n26 -->|S| n28
    n28 --> n29{29}
    n29 -->|Đ| n30[30]
    n29 -->|S| n31{31}
    n31 -->|Đ| n32[32]
    n31 -->|S| n33{33}
    n33 -->|Đ| n34[34]
    n33 -->|S| n35{35}
    n35 -->|Đ| n36[36]
    n35 -->|S| n37{37}
    n37 -->|Đ| n38[38]
    n38 --> n39{39}
    n39 -->|Đ| n40[40]
    n39 -->|S| n41{41}
    n41 -->|Đ| n42[42]
    n41 -->|S| n43[43]
    n43 --> n44{44}
    n44 -->|Đ| n45{45}
    n44 -->|S| n4950["49,50"]
    n45 -->|Đ| n46[46]
    n45 -->|S| n47a{"47a: tinh thần?"}
    n47a -->|Đ| n47b{"47b: amount>0"}
    n47a -->|S| n4950
    n47b -->|Đ| n48[48]
    n47b -->|S| n4950
    n4950 --> n51{51}
    n51 -->|Đ| n52[52]
    n51 -->|S| n6668["66,67,68"]
    n37 -->|S| n53[53]
    n53 --> n54{54}
    n54 -->|Đ| n55[55]
    n54 -->|S| n56{56}
    n56 -->|Đ| n57[57]
    n56 -->|S| n58[58]
    n58 --> n59{59}
    n59 -->|Đ| n60[60]
    n59 -->|S| n61[61]
    n61 --> n62{62}
    n62 -->|Đ| n63[63]
    n62 -->|S| n64{64}
    n64 -->|Đ| n65[65]
    n64 -->|S| n6668
    n3 --> E(((end)))
    n6 --> E
    n8 --> E
    n12 --> E
    n14 --> E
    n17 --> E
    n20 --> E
    n22 --> E
    n25 --> E
    n27 --> E
    n30 --> E
    n32 --> E
    n34 --> E
    n36 --> E
    n40 --> E
    n42 --> E
    n46 --> E
    n48 --> E
    n52 --> E
    n55 --> E
    n57 --> E
    n60 --> E
    n63 --> E
    n65 --> E
    n6668 --> E
```

*Cách sinh ca kiểm thử:* bổ sung 1 ca (**Tc28**, loại `"Khen thưởng tinh thần"` với `rewardAmount = "0"`) để phủ trường hợp `47a = Đ` và `47b = S`.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2 | `!empId` | Tc3 | Tc1, Tc2, Tc4..Tc28 |
| 5 | `!employee` | Tc4 | Tc1, Tc2, Tc5..Tc28 |
| 7 | `employee.workStatus === "terminated"` | Tc5 | Tc1, Tc2, Tc6..Tc28 |
| 9 | `data.evalType === "REWARD"` | Tc1, Tc6..Tc10, Tc13..Tc21, Tc27, Tc28 | Tc2, Tc11, Tc12, Tc22..Tc26 |
| 11 | `!rewardType` | Tc6 | Tc1, Tc7..Tc10, Tc13..Tc21, Tc27, Tc28 |
| 13 | `rewardType.length > 255` | Tc7 | Tc1, Tc8..Tc10, Tc13..Tc21, Tc27, Tc28 |
| 16 | `!content` | Tc8 | Tc1, Tc9, Tc10, Tc13..Tc21, Tc27, Tc28 |
| 19 | `!rewardName` | Tc9 | Tc1, Tc10, Tc13..Tc21, Tc27, Tc28 |
| 21 | `rewardName.length > 255` | Tc10 | Tc1, Tc13..Tc21, Tc27, Tc28 |
| 24 | `!disciplineName` | Tc11 | Tc2, Tc12, Tc22..Tc26 |
| 26 | `disciplineName.length > 255` | Tc12 | Tc2, Tc22..Tc26 |
| 29 | `!decisionOn` | Tc13 | Tc1, Tc2, Tc14..Tc28 |
| 31 | `!isValidDate(decisionOn)` | Tc14 | Tc1, Tc2, Tc15..Tc28 |
| 33 | `decisionOn < employee.hiredOn` | Tc15 | Tc1, Tc2, Tc16..Tc28 |
| 35 | `decisionOn > db.today()` | Tc16 | Tc1, Tc2, Tc17..Tc28 |
| 37 | `data.evalType === "REWARD"` | Tc1, Tc17..Tc21, Tc27, Tc28 | Tc2, Tc22..Tc26 |
| 39 | `!decisionNo` | Tc17 | Tc1, Tc18..Tc21, Tc27, Tc28 |
| 41 | `decisionNo.length > 50` | Tc18 | Tc1, Tc19..Tc21, Tc27, Tc28 |
| 44 | `rawAmount !== ""` | Tc1, Tc19, Tc20, Tc21, Tc28 | Tc27 |
| 45 | `!isValidAmount(rawAmount)` | Tc19 | Tc1, Tc20, Tc21, Tc28 |
| 47a | `data.rewardType.trim() === "Khen thưởng tinh thần"` | Tc20, Tc28 | Tc1, Tc21 |
| 47b | `Number(rawAmount) > 0` | Tc20 | Tc28 |
| 51 | `dup` | Tc21 | Tc1, Tc27, Tc28 |
| 54 | `!disciplineType` | Tc22 | Tc2, Tc23..Tc26 |
| 56 | `disciplineType.length > 255` | Tc23 | Tc2, Tc24..Tc26 |
| 59 | `!reason` | Tc24 | Tc2, Tc25, Tc26 |
| 62 | `!actionForm` | Tc25 | Tc2, Tc26 |
| 64 | `actionForm.length > 255` | Tc26 | Tc2 |

| Mã ca (bổ sung C3) | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc28 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → 13 → 15 → 16 → 18 → 19 → 21 → 28 → 29 → 31 → 33 → 35 → 37 → 38 → 39 → 41 → 43 → 44 → 45 → 47a → 47b → 49,50 → 51 → 66,67,68 → end | `CB2026001`, `REWARD`, Loại `"Khen thưởng tinh thần"`, `rewardAmount` = `"0"`, QĐ `"1021/QĐ-KT-2026"` | "Ghi nhận khen thưởng thành công", tiền thưởng `0` | Đúng như mong đợi |

*(Kết hợp với 27 ca `Tc1 … Tc27` ở mục c và d.)*

*Kết luận C3:* bộ 28 ca **{Tc1 … Tc28}** phủ 56/56 giá trị điều kiện con, đạt **C3 = 100%**.

**f) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* tách mỗi câu lệnh thành 1 đỉnh (không gộp) và thêm đỉnh `1` làm `def` của 3 tham số `employeeId`, `data`, `actorUserId`, nên đỉnh `2 … 69` tương ứng với câu `1 … 68` ở mục a. Các đỉnh `if` là đỉnh `Null` (`def = {}`, `c-use = {}`), biến điều kiện đặt ở `p-use` trên cạnh ra; đỉnh kết thúc là 24 đỉnh `throw` (`4, 7, 9, 13, 15, 18, 21, 23, 26, 28, 31, 33, 35, 37, 41, 43, 47, 49, 53, 56, 58, 61, 64, 66`) và đỉnh `69` (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `employeeId`, `data`, `actorUserId` – def tham số |
| 2 | `const empId = employeeId.trim()` (câu 1) |
| 3 | `if (!empId)` (câu 2) |
| 4 | `throw new Error("Vui lòng nhập mã nhân sự")` (câu 3) |
| 5 | `const employee = await db.findEmployeeById(empId)` (câu 4) |
| 6 | `if (!employee)` (câu 5) |
| 7 | `throw new Error("Không tìm thấy nhân sự")` (câu 6) |
| 8 | `if (employee.workStatus === "terminated")` (câu 7) |
| 9 | `throw new Error("Không thể ghi nhận đánh giá cho nhân sự đã thôi việc.")` (câu 8) |
| 10 | `if (data.evalType === "REWARD")` (câu 9) |
| 11 | `const rewardType = data.rewardType.trim()` (câu 10) |
| 12 | `if (!rewardType)` (câu 11) |
| 13 | `throw new Error("Loại khen thưởng không được để trống")` (câu 12) |
| 14 | `if (rewardType.length > 255)` (câu 13) |
| 15 | `throw new Error("Loại khen thưởng không được vượt quá 255 ký tự")` (câu 14) |
| 16 | `const content = data.content.trim()` (câu 15) |
| 17 | `if (!content)` (câu 16) |
| 18 | `throw new Error("Nội dung không được để trống")` (câu 17) |
| 19 | `const rewardName = data.rewardName.trim()` (câu 18) |
| 20 | `if (!rewardName)` (câu 19) |
| 21 | `throw new Error("Tên khen thưởng không được để trống")` (câu 20) |
| 22 | `if (rewardName.length > 255)` (câu 21) |
| 23 | `throw new Error("Tên đánh giá không được vượt quá 255 ký tự")` (câu 22) |
| 24 | `const disciplineName = data.disciplineName.trim()` (câu 23) |
| 25 | `if (!disciplineName)` (câu 24) |
| 26 | `throw new Error("Tên kỷ luật không được để trống")` (câu 25) |
| 27 | `if (disciplineName.length > 255)` (câu 26) |
| 28 | `throw new Error("Tên đánh giá không được vượt quá 255 ký tự")` (câu 27) |
| 29 | `const decisionOn = data.decisionOn.trim()` (câu 28) |
| 30 | `if (!decisionOn)` (câu 29) |
| 31 | `throw new Error("Ngày quyết định không được để trống")` (câu 30) |
| 32 | `if (!isValidDate(decisionOn))` (câu 31) |
| 33 | `throw new Error("Ngày quyết định không hợp lệ")` (câu 32) |
| 34 | `if (decisionOn < employee.hiredOn)` (câu 33) |
| 35 | `throw new Error("Ngày quyết định không được trước ngày tuyển dụng của nhân sự")` (câu 34) |
| 36 | `if (decisionOn > db.today())` (câu 35) |
| 37 | `throw new Error("Ngày quyết định không được sau ngày hiện tại")` (câu 36) |
| 38 | `if (data.evalType === "REWARD")` (câu 37) |
| 39 | `const decisionNo = data.decisionNo.trim()` (câu 38) |
| 40 | `if (!decisionNo)` (câu 39) |
| 41 | `throw new Error("Số quyết định không được để trống")` (câu 40) |
| 42 | `if (decisionNo.length > 50)` (câu 41) |
| 43 | `throw new Error("Số quyết định không được vượt quá 50 ký tự")` (câu 42) |
| 44 | `const rawAmount = data.rewardAmount.trim()` (câu 43) |
| 45 | `if (rawAmount !== "")` (câu 44) |
| 46 | `if (!isValidAmount(rawAmount))` (câu 45) |
| 47 | `throw new Error("Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân")` (câu 46) |
| 48 | `if (data.rewardType.trim() === "Khen thưởng tinh thần" && Number(rawAmount) > 0)` (câu 47) |
| 49 | `throw new Error("Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0")` (câu 48) |
| 50 | `const year = decisionOn.slice(0, 4)` (câu 49) |
| 51 | `const dup = await db.findEvaluationByDecision(empId, decisionNo, year)` (câu 50) |
| 52 | `if (dup)` (câu 51) |
| 53 | `throw new Error(\`Số quyết định "${decisionNo}" đã tồn tại trong năm ${year}...\`)` (câu 52) |
| 54 | `const disciplineType = data.disciplineType.trim()` (câu 53) |
| 55 | `if (!disciplineType)` (câu 54) |
| 56 | `throw new Error("Loại kỷ luật không được để trống")` (câu 55) |
| 57 | `if (disciplineType.length > 255)` (câu 56) |
| 58 | `throw new Error("Loại kỷ luật không được vượt quá 255 ký tự")` (câu 57) |
| 59 | `const reason = data.reason.trim()` (câu 58) |
| 60 | `if (!reason)` (câu 59) |
| 61 | `throw new Error("Lý do không được để trống")` (câu 60) |
| 62 | `const actionForm = data.actionForm.trim()` (câu 61) |
| 63 | `if (!actionForm)` (câu 62) |
| 64 | `throw new Error("Hình thức xử lý không được để trống")` (câu 63) |
| 65 | `if (actionForm.length > 255)` (câu 64) |
| 66 | `throw new Error("Hình thức xử lý không được vượt quá 255 ký tự")` (câu 65) |
| 67 | `const saved = await db.insertEvaluation(empId, data, data.showToEmployee, data.showToFinance)` (câu 66) |
| 68 | `await db.insertAuditLog(actorUserId, "CREATE", saved.id)` (câu 67) |
| 69 | `return { id: saved.id, evalType: data.evalType, message: ... }` (câu 68) |

```mermaid
flowchart TD
    n1["1: employeeId, data, actorUserId"] --> n2["2: empId = employeeId.trim()"]
    n2 --> n3{"3: Null"}
    n3 -->|"!empId"| n4(["4: throw"])
    n3 -->|"empId"| n5["5: employee = findEmployeeById(empId)"]
    n5 --> n6{"6: Null"}
    n6 -->|"!employee"| n7(["7: throw"])
    n6 -->|"employee"| n8{"8: Null"}
    n8 -->|"terminated"| n9(["9: throw"])
    n8 -->|"!terminated"| n10{"10: Null"}
    n10 -->|"REWARD"| n11["11: rewardType = trim()"]
    n11 --> n12{"12: Null"}
    n12 -->|"!rewardType"| n13(["13: throw"])
    n12 -->|"rewardType"| n14{"14: Null"}
    n14 -->|"rewardType>255"| n15(["15: throw"])
    n14 -->|"rewardType<=255"| n16["16: content = trim()"]
    n16 --> n17{"17: Null"}
    n17 -->|"!content"| n18(["18: throw"])
    n17 -->|"content"| n19["19: rewardName = trim()"]
    n19 --> n20{"20: Null"}
    n20 -->|"!rewardName"| n21(["21: throw"])
    n20 -->|"rewardName"| n22{"22: Null"}
    n22 -->|"rewardName>255"| n23(["23: throw"])
    n22 -->|"rewardName<=255"| n29["29: decisionOn = trim()"]
    n10 -->|"!REWARD"| n24["24: disciplineName = trim()"]
    n24 --> n25{"25: Null"}
    n25 -->|"!disciplineName"| n26(["26: throw"])
    n25 -->|"disciplineName"| n27{"27: Null"}
    n27 -->|"disciplineName>255"| n28(["28: throw"])
    n27 -->|"disciplineName<=255"| n29
    n29 --> n30{"30: Null"}
    n30 -->|"!decisionOn"| n31(["31: throw"])
    n30 -->|"decisionOn"| n32{"32: Null"}
    n32 -->|"!isValidDate"| n33(["33: throw"])
    n32 -->|"isValidDate"| n34{"34: Null"}
    n34 -->|"decisionOn < hiredOn"| n35(["35: throw"])
    n34 -->|"decisionOn >= hiredOn"| n36{"36: Null"}
    n36 -->|"decisionOn > today"| n37(["37: throw"])
    n36 -->|"decisionOn <= today"| n38{"38: Null"}
    n38 -->|"REWARD"| n39["39: decisionNo = trim()"]
    n39 --> n40{"40: Null"}
    n40 -->|"!decisionNo"| n41(["41: throw"])
    n40 -->|"decisionNo"| n42{"42: Null"}
    n42 -->|"decisionNo>50"| n43(["43: throw"])
    n42 -->|"decisionNo<=50"| n44["44: rawAmount = trim()"]
    n44 --> n45{"45: Null"}
    n45 -->|"rawAmount !== ''"| n46{"46: Null"}
    n45 -->|"rawAmount === ''"| n50["50: year = decisionOn.slice(0,4)"]
    n46 -->|"!isValidAmount"| n47(["47: throw"])
    n46 -->|"isValidAmount"| n48{"48: Null"}
    n48 -->|"tinh thần && > 0"| n49(["49: throw"])
    n48 -->|"hợp lệ tiền"| n50
    n50 --> n51["51: dup = findEvaluationByDecision(...)"]
    n51 --> n52{"52: Null"}
    n52 -->|"dup"| n53(["53: throw"])
    n52 -->|"!dup"| n67["67: saved = insertEvaluation(...)"]
    n38 -->|"!REWARD"| n54["54: disciplineType = trim()"]
    n54 --> n55{"55: Null"}
    n55 -->|"!disciplineType"| n56(["56: throw"])
    n55 -->|"disciplineType"| n57{"57: Null"}
    n57 -->|"disciplineType>255"| n58(["58: throw"])
    n57 -->|"disciplineType<=255"| n59["59: reason = trim()"]
    n59 --> n60{"60: Null"}
    n60 -->|"!reason"| n61(["61: throw"])
    n60 -->|"reason"| n62{"62: Null"}
    n62 -->|"!actionForm"| n63(["63: throw"])
    n62 -->|"actionForm"| n64{"64: Null"}
    n64 -->|"actionForm>255"| n65(["65: throw"])
    n64 -->|"actionForm<=255"| n67
    n67 --> n68["68: insertAuditLog(actorUserId, saved.id)"]
    n68 --> n69(["69: return"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {employeeId, data, actorUserId} | {} |
| 2 | {empId} | {employeeId} |
| 5 | {employee} | {empId} |
| 11 / 16 / 19 | {rewardType} / {content} / {rewardName} | {data} |
| 24 | {disciplineName} | {data} |
| 29 | {decisionOn} | {data} |
| 39 / 44 | {decisionNo} / {rawAmount} | {data} |
| 50 | {year} | {decisionOn} |
| 51 | {dup} | {empId, decisionNo, year} |
| 53 | {} | {decisionNo, year} |
| 54 / 59 / 62 | {disciplineType} / {reason} / {actionForm} | {data} |
| 67 | {saved} | {empId, data} |
| 68 | {} | {actorUserId, saved} |
| 69 | {} | {saved, data} |
| Các đỉnh còn lại (Null / throw) | {} | {} |

*Bảng 2 – điều kiện và p-use của các cạnh:*

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (1, 2), (2, 3), (5, 6), (11, 12), (16, 17), (19, 20), (24, 25), (29, 30), (39, 40), (44, 45), (50, 51), (51, 52), (54, 55), (59, 60), (62, 63), (67, 68), (68, 69) | `True` | {} |
| (3, 4) / (3, 5) | `!empId` / `~(!empId)` | {empId} |
| (6, 7) / (6, 8) | `!employee` / `~(!employee)` | {employee} |
| (8, 9) / (8, 10) | `employee.workStatus === "terminated"` / `~(employee.workStatus === "terminated")` | {employee} |
| (10, 11) / (10, 24) | `data.evalType === "REWARD"` / `~(data.evalType === "REWARD")` | {data} |
| (12, 13) / (12, 14) | `!rewardType` / `~(!rewardType)` | {rewardType} |
| (14, 15) / (14, 16) | `rewardType.length > 255` / `~(rewardType.length > 255)` | {rewardType} |
| (17, 18) / (17, 19) | `!content` / `~(!content)` | {content} |
| (20, 21) / (20, 22) | `!rewardName` / `~(!rewardName)` | {rewardName} |
| (22, 23) / (22, 29) | `rewardName.length > 255` / `~(rewardName.length > 255)` | {rewardName} |
| (25, 26) / (25, 27) | `!disciplineName` / `~(!disciplineName)` | {disciplineName} |
| (27, 28) / (27, 29) | `disciplineName.length > 255` / `~(disciplineName.length > 255)` | {disciplineName} |
| (30, 31) / (30, 32) | `!decisionOn` / `~(!decisionOn)` | {decisionOn} |
| (32, 33) / (32, 34) | `!isValidDate(decisionOn)` / `~(!isValidDate(decisionOn))` | {decisionOn} |
| (34, 35) / (34, 36) | `decisionOn < employee.hiredOn` / `~(decisionOn < employee.hiredOn)` | {decisionOn, employee} |
| (36, 37) / (36, 38) | `decisionOn > db.today()` / `~(decisionOn > db.today())` | {decisionOn} |
| (38, 39) / (38, 54) | `data.evalType === "REWARD"` / `~(data.evalType === "REWARD")` | {data} |
| (40, 41) / (40, 42) | `!decisionNo` / `~(!decisionNo)` | {decisionNo} |
| (42, 43) / (42, 44) | `decisionNo.length > 50` / `~(decisionNo.length > 50)` | {decisionNo} |
| (45, 46) / (45, 50) | `rawAmount !== ""` / `~(rawAmount !== "")` | {rawAmount} |
| (46, 47) / (46, 48) | `!isValidAmount(rawAmount)` / `~(!isValidAmount(rawAmount))` | {rawAmount} |
| (48, 49) / (48, 50) | `data.rewardType.trim() === "Khen thưởng tinh thần" && Number(rawAmount) > 0` / `~(...)` | {data, rawAmount} |
| (52, 53) / (52, 67) | `dup` / `~dup` | {dup} |
| (55, 56) / (55, 57) | `!disciplineType` / `~(!disciplineType)` | {disciplineType} |
| (57, 58) / (57, 59) | `disciplineType.length > 255` / `~(disciplineType.length > 255)` | {disciplineType} |
| (60, 61) / (60, 62) | `!reason` / `~(!reason)` | {reason} |
| (63, 64) / (63, 65) | `!actionForm` / `~(!actionForm)` | {actionForm} |
| (65, 66) / (65, 67) | `actionForm.length > 255` / `~(actionForm.length > 255)` | {actionForm} |

*Các biến:* hàm có **18 biến** – `employeeId`, `data`, `actorUserId` (1), `empId` (2), `employee` (5), `rewardType` (11), `content` (16), `rewardName` (19), `disciplineName` (24), `decisionOn` (29), `decisionNo` (39), `rawAmount` (44), `year` (50), `dup` (51), `disciplineType` (54), `reason` (59), `actionForm` (62), `saved` (67).

*Các cặp def – use và du-path khả thi theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | actorUserId | 1 | c-use đỉnh 68 | 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-46-48-50-51-52-67-68<br>1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-50-51-52-67-68<br>1-2-3-5-6-8-10-24-25-27-29-30-32-34-36-38-54-55-57-59-60-62-63-65-67-68 |
| 2 | data | 1 | c-use đỉnh 11 | 1-2-3-5-6-8-10-11 |
| 3 | data | 1 | c-use đỉnh 16 | 1-2-3-5-6-8-10-11-12-14-16 |
| 4 | data | 1 | c-use đỉnh 19 | 1-2-3-5-6-8-10-11-12-14-16-17-19 |
| 5 | data | 1 | c-use đỉnh 24 | 1-2-3-5-6-8-10-24 |
| 6 | data | 1 | c-use đỉnh 29 | 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29<br>1-2-3-5-6-8-10-24-25-27-29 |
| 7 | data | 1 | c-use đỉnh 39 | 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39 |
| 8 | data | 1 | c-use đỉnh 44 | 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44 |
| 9 | data | 1 | c-use đỉnh 54 | 1-2-3-5-6-8-10-24-25-27-29-30-32-34-36-38-54 |
| 10 | data | 1 | c-use đỉnh 59 | 1-2-3-5-6-8-10-24-25-27-29-30-32-34-36-38-54-55-57-59 |
| 11 | data | 1 | c-use đỉnh 62 | 1-2-3-5-6-8-10-24-25-27-29-30-32-34-36-38-54-55-57-59-60-62 |
| 12 | data | 1 | c-use đỉnh 67 | 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-46-48-50-51-52-67<br>1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-50-51-52-67<br>1-2-3-5-6-8-10-24-25-27-29-30-32-34-36-38-54-55-57-59-60-62-63-65-67 |
| 13 | data | 1 | c-use đỉnh 69 | 1-..-45-46-48-50-51-52-67-68-69<br>1-..-45-50-51-52-67-68-69<br>1-..-54-55-57-59-60-62-63-65-67-68-69 |
| 14 | data | 1 | p-use (10,11) / (10,24) | 1-2-3-5-6-8-10-11<br>1-2-3-5-6-8-10-24 |
| 15 | data | 1 | p-use (38,39) / (38,54) | 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39<br>1-2-3-5-6-8-10-24-25-27-29-30-32-34-36-38-54 |
| 16 | data | 1 | p-use (48,49) / (48,50) | 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-46-48-49<br>1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-46-48-50 |
| 17 | employeeId | 1 | c-use đỉnh 2 | 1-2 |
| 18 | empId | 2 | c-use đỉnh 5 | 2-3-5 |
| 19 | empId | 2 | c-use đỉnh 51 | 2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-46-48-50-51<br>2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-50-51 |
| 20 | empId | 2 | c-use đỉnh 67 | 2-..-45-46-48-50-51-52-67<br>2-..-45-50-51-52-67<br>2-..-54-55-57-59-60-62-63-65-67 |
| 21 | empId | 2 | p-use (3,4) / (3,5) | 2-3-4<br>2-3-5 |
| 22 | employee | 5 | p-use (6,7) / (6,8) | 5-6-7<br>5-6-8 |
| 23 | employee | 5 | p-use (8,9) / (8,10) | 5-6-8-9<br>5-6-8-10 |
| 24 | employee | 5 | p-use (34,35) / (34,36) | 5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-35<br>5-6-8-10-24-25-27-29-30-32-34-35<br>5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36<br>5-6-8-10-24-25-27-29-30-32-34-36 |
| 25 | rewardType | 11 | p-use (12,13) / (12,14) | 11-12-13<br>11-12-14 |
| 26 | rewardType | 11 | p-use (14,15) / (14,16) | 11-12-14-15<br>11-12-14-16 |
| 27 | content | 16 | p-use (17,18) / (17,19) | 16-17-18<br>16-17-19 |
| 28 | rewardName | 19 | p-use (20,21) / (20,22) | 19-20-21<br>19-20-22 |
| 29 | rewardName | 19 | p-use (22,23) / (22,29) | 19-20-22-23<br>19-20-22-29 |
| 30 | disciplineName | 24 | p-use (25,26) / (25,27) | 24-25-26<br>24-25-27 |
| 31 | disciplineName | 24 | p-use (27,28) / (27,29) | 24-25-27-28<br>24-25-27-29 |
| 32 | decisionOn | 29 | p-use (30,31) / (30,32) | 29-30-31<br>29-30-32 |
| 33 | decisionOn | 29 | p-use (32,33) / (32,34) | 29-30-32-33<br>29-30-32-34 |
| 34 | decisionOn | 29 | p-use (34,35) / (34,36) | 29-30-32-34-35<br>29-30-32-34-36 |
| 35 | decisionOn | 29 | p-use (36,37) / (36,38) | 29-30-32-34-36-37<br>29-30-32-34-36-38 |
| 36 | decisionOn | 29 | c-use đỉnh 50 | 29-30-32-34-36-38-39-40-42-44-45-46-48-50<br>29-30-32-34-36-38-39-40-42-44-45-50 |
| 37 | decisionNo | 39 | c-use đỉnh 51 | 39-40-42-44-45-46-48-50-51<br>39-40-42-44-45-50-51 |
| 38 | decisionNo | 39 | c-use đỉnh 53 | 39-40-42-44-45-46-48-50-51-52-53<br>39-40-42-44-45-50-51-52-53 |
| 39 | decisionNo | 39 | p-use (40,41) / (40,42) | 39-40-41<br>39-40-42 |
| 40 | decisionNo | 39 | p-use (42,43) / (42,44) | 39-40-42-43<br>39-40-42-44 |
| 41 | rawAmount | 44 | p-use (45,46) / (45,50) | 44-45-46<br>44-45-50 |
| 42 | rawAmount | 44 | p-use (46,47) / (46,48) | 44-45-46-47<br>44-45-46-48 |
| 43 | rawAmount | 44 | p-use (48,49) / (48,50) | 44-45-46-48-49<br>44-45-46-48-50 |
| 44 | year | 50 | c-use đỉnh 51 | 50-51 |
| 45 | year | 50 | c-use đỉnh 53 | 50-51-52-53 |
| 46 | dup | 51 | p-use (52,53) / (52,67) | 51-52-53<br>51-52-67 |
| 47 | disciplineType | 54 | p-use (55,56) / (55,57) | 54-55-56<br>54-55-57 |
| 48 | disciplineType | 54 | p-use (57,58) / (57,59) | 54-55-57-58<br>54-55-57-59 |
| 49 | reason | 59 | p-use (60,61) / (60,62) | 59-60-61<br>59-60-62 |
| 50 | actionForm | 62 | p-use (63,64) / (63,65) | 62-63-64<br>62-63-65 |
| 51 | actionForm | 62 | p-use (65,66) / (65,67) | 62-63-65-66<br>62-63-65-67 |
| 52 | saved | 67 | c-use đỉnh 68 | 67-68 |
| 53 | saved | 67 | c-use đỉnh 69 | 67-68-69 |

*Complete-path thực thi được* (29 đường từ đỉnh `1` tới các đỉnh kết thúc: `P1 … P27` ứng với `Tc1 … Tc27`, cộng thêm `P28` cho nhánh trùng QĐ khi bỏ trống tiền thưởng và `P29` cho nhánh Kỷ luật lỗi trước ngày tuyển dụng):
- **P1** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-46-48-50-51-52-67-68-69 (Khen thưởng hợp lệ có tiền)
- **P2** = 1-2-3-5-6-8-10-24-25-27-29-30-32-34-36-38-54-55-57-59-60-62-63-65-67-68-69 (Kỷ luật hợp lệ)
- **P3** = 1-2-3-4 (Trống mã nhân sự)
- **P4** = 1-2-3-5-6-7 (Không tìm thấy nhân sự)
- **P5** = 1-2-3-5-6-8-9 (Nhân sự đã thôi việc)
- **P6** = 1-2-3-5-6-8-10-11-12-13 (Trống loại khen thưởng)
- **P7** = 1-2-3-5-6-8-10-11-12-14-15 (Loại khen thưởng > 255 ký tự)
- **P8** = 1-2-3-5-6-8-10-11-12-14-16-17-18 (Trống nội dung khen thưởng)
- **P9** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-21 (Trống tên khen thưởng)
- **P10** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-23 (Tên khen thưởng > 255 ký tự)
- **P11** = 1-2-3-5-6-8-10-24-25-26 (Trống tên kỷ luật)
- **P12** = 1-2-3-5-6-8-10-24-25-27-28 (Tên kỷ luật > 255 ký tự)
- **P13** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-31 (Trống ngày quyết định)
- **P14** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-33 (Ngày quyết định sai định dạng)
- **P15** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-35 (Khen thưởng: ngày quyết định trước ngày tuyển dụng)
- **P16** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-37 (Ngày quyết định sau ngày hiện tại)
- **P17** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-41 (Trống số quyết định)
- **P18** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-43 (Số quyết định > 50 ký tự)
- **P19** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-46-47 (Số tiền thưởng sai định dạng)
- **P20** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-46-48-49 (Khen thưởng tinh thần nhập tiền > 0)
- **P21** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-46-48-50-51-52-53 (Trùng số quyết định khi có tiền thưởng)
- **P22** = 1-2-3-5-6-8-10-24-25-27-29-30-32-34-36-38-54-55-56 (Trống loại kỷ luật)
- **P23** = 1-2-3-5-6-8-10-24-25-27-29-30-32-34-36-38-54-55-57-58 (Loại kỷ luật > 255 ký tự)
- **P24** = 1-2-3-5-6-8-10-24-25-27-29-30-32-34-36-38-54-55-57-59-60-61 (Trống lý do kỷ luật)
- **P25** = 1-2-3-5-6-8-10-24-25-27-29-30-32-34-36-38-54-55-57-59-60-62-63-64 (Trống hình thức xử lý)
- **P26** = 1-2-3-5-6-8-10-24-25-27-29-30-32-34-36-38-54-55-57-59-60-62-63-65-66 (Hình thức xử lý > 255 ký tự)
- **P27** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-50-51-52-67-68-69 (Khen thưởng hợp lệ trống tiền thưởng)
- **P28** = 1-2-3-5-6-8-10-11-12-14-16-17-19-20-22-29-30-32-34-36-38-39-40-42-44-45-50-51-52-53 (Trùng số quyết định khi trống tiền thưởng)
- **P29** = 1-2-3-5-6-8-10-24-25-27-29-30-32-34-35 (Kỷ luật: ngày quyết định trước ngày tuyển dụng)

*(Mọi biến đều chỉ `def` một lần nên tất cả `du-path` đều `def-clear`; không có bất thường dòng dữ liệu.)*

*Xét từng biến – đạt độ đo nào, vì sao:* theo lý thuyết, **All-c-uses** chỉ cần 1 `def-clear path` tới mỗi đỉnh `c-use`, còn **All-du-paths** yêu cầu đủ mọi `du-path` khả thi phân biệt qua các nhánh song song (`REWARD` có tiền `P1/P21`, `REWARD` trống tiền `P27/P28`, `DISCIPLINE` `P2/P29`).

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `employeeId` | {P1}: đi qua `1-2` tới `c-use` tại đỉnh 2. | {P1}: chỉ có 1 đỉnh `c-use` duy nhất tại 2. | không áp dụng – không xuất hiện trong `p-use`. | {P1}: chỉ có 1 `du-path` đơn `1-2`. |
| `empId` | {P1}: qua `2-3-5` tới `c-use` tại đỉnh 5. | {P1}: `P1` đi qua đủ cả 3 đỉnh `c-use` (5, 51, 67). | {P1, P3}: `P3` phủ `(3,4)`, `P1` phủ `(3,5)`. | {P1, P2, P3, P27}: từ `2` tới 51 phân nhánh có/trống tiền (`P1`, `P27`); tới 67 còn đi thêm qua nhánh `DISCIPLINE` (`P2`); `P3` phủ `(3,4)`. |
| `data` | {P1}: đi qua `1-..-11` tới sử dụng đầu tiên tại 11. | {P1, P2}: `P1` đi hết nhóm `c-use` của `REWARD` (`11, 16, 19, 29, 39, 44, 67, 69`); `P2` đi hết nhóm `DISCIPLINE` (`24, 54, 59, 62`). | {P1, P2, P20}: `P1` phủ `(10,11)`, `(38,39)`, `(48,50)`; `P2` phủ `(10,24)`, `(38,54)`; `P20` phủ `(48,49)`. | {P1, P2, P20, P27}: cần thêm `P27` để phủ `du-path` từ 1 tới `67, 69` đi qua cạnh trống tiền `(45,50)`. |
| `actorUserId` | {P1}: đi thẳng tới đỉnh `c-use` duy nhất là 68. | {P1}: chỉ có 1 đỉnh `c-use` tại 68 nên 1 đường tới 68 là đủ. | không áp dụng – không xuất hiện trong `p-use`. | {P1, P2, P27}: có 3 `du-path` khả thi tới đỉnh 68 qua `REWARD` có tiền (`P1`), `REWARD` trống tiền (`P27`) và `DISCIPLINE` (`P2`). |
| `employee` | {P1}: đi qua cạnh `(6,8)` tới nhánh đi tiếp. | không áp dụng – chỉ dùng trong điều kiện `p-use` tại 6, 8, 34. | {P1, P4, P5, P15}: `P4` phủ `(6,7)`, `P5` phủ `(8,9)`, `P15` phủ `(34,35)`, `P1` phủ `(6,8)`, `(8,10)`, `(34,36)`. | {P1, P2, P4, P5, P15, P29}: cặp từ 5 tới `(34,35)/(34,36)` rẽ qua cả `REWARD` (`P15/P1`) và `DISCIPLINE` nên cần thêm `P2` cho `(34,36)` và `P29` cho `(34,35)` nhánh `DISCIPLINE`. |
| `rewardType` | {P1}: qua `11-12-14-16`. | không áp dụng – chỉ kiểm tra ở `p-use` tại 12, 14. | {P1, P6, P7}: `P6` phủ `(12,13)`, `P7` phủ `(14,15)`, `P1` phủ `(12,14)` và `(14,16)`. | {P1, P6, P7}: mỗi cặp chỉ có 1 `du-path` đơn trong nhánh `REWARD`. |
| `content` | {P1}: qua `16-17-19`. | không áp dụng – chỉ kiểm tra ở `p-use` tại 17. | {P1, P8}: `P8` phủ `(17,18)`, `P1` phủ `(17,19)`. | {P1, P8}: có đúng 2 `du-path` đơn `16-17-18` và `16-17-19`. |
| `rewardName` | {P1}: qua `19-20-22-29`. | không áp dụng – chỉ kiểm tra ở `p-use` tại 20, 22. | {P1, P9, P10}: `P9` phủ `(20,21)`, `P10` phủ `(22,23)`, `P1` phủ `(20,22)` và `(22,29)`. | {P1, P9, P10}: mỗi cặp chỉ có 1 `du-path` đơn. |
| `disciplineName` | {P2}: qua `24-25-27-29`. | không áp dụng – chỉ kiểm tra ở `p-use` tại 25, 27. | {P2, P11, P12}: `P11` phủ `(25,26)`, `P12` phủ `(27,28)`, `P2` phủ `(25,27)` và `(27,29)`. | {P2, P11, P12}: mỗi cặp chỉ có 1 `du-path` đơn trong nhánh `DISCIPLINE`. |
| `decisionOn` | {P1}: qua chuỗi kiểm tra tới `c-use` 50. | {P1}: `P1` đi tới đỉnh `c-use` duy nhất là 50. | {P1, P13, P14, P15, P16}: `P13..P16` lần lượt phủ cạnh thoát tại 30, 32, 34, 36; `P1` phủ các cạnh đi tiếp. | {P1, P13, P14, P15, P16, P27}: từ 29 tới 50 có 2 `du-path` qua `(45,46)` (`P1`) và qua `(45,50)` trống tiền (`P27`). |
| `decisionNo` | {P1}: qua `39-..-51`. | {P21}: `P21` đi qua cả 2 đỉnh `c-use` tại 51 và 53. | {P1, P17, P18}: `P17` phủ `(40,41)`, `P18` phủ `(42,43)`, `P1` phủ `(40,42)` và `(42,44)`. | {P1, P17, P18, P21, P27, P28}: thêm `P27` và `P28` để phủ cặp `du-path` đi qua nhánh trống tiền `(45,50)` tới 51 và 53. |
| `rawAmount` | {P1}: qua `44-45-46-48-50`. | không áp dụng – chỉ dùng trong `p-use` tại 45, 46, 48. | {P1, P19, P20, P27}: `P27` phủ `(45,50)`, `P19` phủ `(46,47)`, `P20` phủ `(48,49)`, `P1` phủ `(45,46)`, `(46,48)`, `(48,50)`. | {P1, P19, P20, P27}: mỗi cặp chỉ có 1 `du-path` đơn. |
| `year` | {P1}: qua `50-51`. | {P21}: `P21` đi qua đủ cả 2 đỉnh `c-use` là 51 và 53. | không áp dụng – không xuất hiện trong `p-use`. | {P21}: cả `50-51` và `50-51-52-53` đều nằm trọn trên `P21`. |
| `dup` | {P1}: qua `51-52-67`. | không áp dụng – chỉ kiểm tra ở `p-use` tại 52. | {P1, P21}: `P21` phủ `(52,53)` (`dup`), `P1` phủ `(52,67)` (`~dup`). | {P1, P21}: có đúng 2 `du-path` đơn `51-52-53` và `51-52-67`. |
| `disciplineType` | {P2}: qua `54-55-57-59`. | không áp dụng – chỉ kiểm tra ở `p-use` tại 55, 57. | {P2, P22, P23}: `P22` phủ `(55,56)`, `P23` phủ `(57,58)`, `P2` phủ `(55,57)` và `(57,59)`. | {P2, P22, P23}: mỗi cặp chỉ có 1 `du-path` đơn. |
| `reason` | {P2}: qua `59-60-62`. | không áp dụng – chỉ kiểm tra ở `p-use` tại 60. | {P2, P24}: `P24` phủ `(60,61)`, `P2` phủ `(60,62)`. | {P2, P24}: có đúng 2 `du-path` đơn `59-60-61` và `59-60-62`. |
| `actionForm` | {P2}: qua `62-63-65-67`. | không áp dụng – chỉ kiểm tra ở `p-use` tại 63, 65. | {P2, P25, P26}: `P25` phủ `(63,64)`, `P26` phủ `(65,66)`, `P2` phủ `(63,65)` và `(65,67)`. | {P2, P25, P26}: mỗi cặp chỉ có 1 `du-path` đơn. |
| `saved` | {P1}: qua `67-68`. | {P1}: `P1` đi qua đủ cả 2 đỉnh `c-use` là 68 và 69. | không áp dụng – không xuất hiện trong `p-use`. | {P1}: cả 2 `du-path` `67-68` và `67-68-69` đều nằm trên `P1`. |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:* lấy hội điều kiện các cạnh dọc theo `P1 … P29`, rút gọn theo quy tắc De Morgan sang dạng khẳng định và giải chọn đầu vào mẫu tương ứng.

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `empId && employee && workStatus !== "terminated" && evalType === "REWARD" && rewardType && rewardType.length <= 255 && content && rewardName && rewardName.length <= 255 && decisionOn && isValidDate(decisionOn) && decisionOn >= hiredOn && decisionOn <= today && decisionNo && decisionNo.length <= 50 && rawAmount !== "" && isValidAmount(rawAmount) && (rewardType !== "Khen thưởng tinh thần" \|\| Number(rawAmount) <= 0) && !dup` | `CB2026001`, `REWARD`, `"Khen thưởng vật chất"`, `T×128`, `"Hoàn thành xuất sắc"`, `"2026-05-15"`, `"1020/QĐ-KT-2026"`, `"1500000.50"`, `true/true` |
| P2 | `empId && employee && workStatus !== "terminated" && evalType !== "REWARD" && disciplineName && disciplineName.length <= 255 && decisionOn && isValidDate(decisionOn) && decisionOn >= hiredOn && decisionOn <= today && disciplineType && disciplineType.length <= 255 && reason && actionForm && actionForm.length <= 255` | `CB2026001`, `DISCIPLINE`, `"Kỷ luật hành chính"`, `"Vi phạm quy chế"`, `"2026-05-15"`, `"Đi muộn nhiều lần"`, `"Khiển trách"`, `false/false` |
| P3 | `!empId` | `employeeId = ""` |
| P4 | `empId && !employee` | `employeeId = "CB999999"` |
| P5 | `empId && employee && workStatus === "terminated"` | `employeeId = "CB2025108"` |
| P6 | `empId && employee && workStatus !== "terminated" && evalType === "REWARD" && !rewardType` | `CB2026001`, `REWARD`, `rewardType = ""` |
| P7 | `... && rewardType && rewardType.length > 255` | `CB2026001`, `REWARD`, `rewardType = T×256` |
| P8 | `... && rewardType.length <= 255 && !content` | `CB2026001`, `REWARD`, `content = ""` |
| P9 | `... && content && !rewardName` | `CB2026001`, `REWARD`, `rewardName = ""` |
| P10 | `... && rewardName && rewardName.length > 255` | `CB2026001`, `REWARD`, `rewardName = T×256` |
| P11 | `empId && employee && workStatus !== "terminated" && evalType !== "REWARD" && !disciplineName` | `CB2026001`, `DISCIPLINE`, `disciplineName = ""` |
| P12 | `... && evalType !== "REWARD" && disciplineName && disciplineName.length > 255` | `CB2026001`, `DISCIPLINE`, `disciplineName = T×256` |
| P13 | `... (qua nhánh REWARD hợp lệ tên) && !decisionOn` | `CB2026001`, `REWARD`, `decisionOn = "   "` |
| P14 | `... && decisionOn && !isValidDate(decisionOn)` | `CB2026001`, `REWARD`, `decisionOn = "2026-02-31"` |
| P15 | `... && isValidDate(decisionOn) && decisionOn < hiredOn` | `CB2026001`, `REWARD`, `decisionOn = "2020-08-31"` |
| P16 | `... && decisionOn >= hiredOn && decisionOn > today` | `CB2026001`, `REWARD`, `decisionOn = "2026-10-10"` |
| P17 | `... && decisionOn <= today && evalType === "REWARD" && !decisionNo` | `CB2026001`, `REWARD`, `decisionNo = "   "` |
| P18 | `... && decisionNo && decisionNo.length > 50` | `CB2026001`, `REWARD`, `decisionNo = X×51` |
| P19 | `... && decisionNo.length <= 50 && rawAmount !== "" && !isValidAmount(rawAmount)` | `CB2026001`, `REWARD`, `rewardAmount = "1000.123"` |
| P20 | `... && isValidAmount(rawAmount) && rewardType === "Khen thưởng tinh thần" && Number(rawAmount) > 0` | `CB2026001`, `REWARD`, `"Khen thưởng tinh thần"`, `rewardAmount = "500000"` |
| P21 | `... && rawAmount !== "" && (tiền hợp lệ) && dup` | `CB2026001`, `REWARD`, `decisionNo = "099/QĐ-KT-2026"`, `"2026-05-15"`, `"1500000.50"` |
| P22 | `... && decisionOn <= today && evalType !== "REWARD" && !disciplineType` | `CB2026001`, `DISCIPLINE`, `disciplineType = ""` |
| P23 | `... && disciplineType && disciplineType.length > 255` | `CB2026001`, `DISCIPLINE`, `disciplineType = T×256` |
| P24 | `... && disciplineType.length <= 255 && !reason` | `CB2026001`, `DISCIPLINE`, `reason = ""` |
| P25 | `... && reason && !actionForm` | `CB2026001`, `DISCIPLINE`, `actionForm = ""` |
| P26 | `... && actionForm && actionForm.length > 255` | `CB2026001`, `DISCIPLINE`, `actionForm = H×256` |
| P27 | `... && decisionNo.length <= 50 && rawAmount === "" && !dup` | `CB2026001`, `REWARD`, như `P1` nhưng `rewardAmount = ""` |
| P28 | `... && decisionNo.length <= 50 && rawAmount === "" && dup` | `CB2026001`, `REWARD`, `decisionNo = "099/QĐ-KT-2026"`, `"2026-05-15"`, `rewardAmount = ""` |
| P29 | `... (nhánh DISCIPLINE hợp lệ tên) && isValidDate(decisionOn) && decisionOn < hiredOn` | `CB2026001`, `DISCIPLINE`, `decisionOn = "2020-08-31"` |

| Mã ca | Đường đi | Đầu vào chính | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
|---|---|---|---|---|---|
| DF1 | P1 | `CB2026001`, `REWARD`, vật chất, QĐ `"1020/QĐ-KT-2026"`, tiền `"1500000.50"` | "Ghi nhận khen thưởng thành công" | Đúng như mong đợi | All-defs & All-c-uses nhóm REWARD; du-path nhánh có tiền; p-use (52,67) |
| DF2 | P2 | `CB2026001`, `DISCIPLINE`, `"Kỷ luật hành chính"`, `false/false` | "Ghi nhận kỷ luật thành công" | Đúng như mong đợi | All-defs & All-c-uses nhóm DISCIPLINE; du-path nhánh Kỷ luật của `data, empId, employee, actorUserId` |
| DF3 | P3 | `employeeId = ""` | Lỗi "Vui lòng nhập mã nhân sự" | Đúng như mong đợi | All-p-uses còn lại của `empId` (3,4) |
| DF4 | P4 | `employeeId = "CB999999"` | Lỗi "Không tìm thấy nhân sự" | Đúng như mong đợi | p-use (6,7) của `employee` |
| DF5 | P5 | `employeeId = "CB2025108"` | Lỗi "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." | Đúng như mong đợi | p-use (8,9) của `employee` |
| DF6 | P6 | `CB2026001`, `REWARD`, `rewardType = ""` | Lỗi "Loại khen thưởng không được để trống" | Đúng như mong đợi | p-use (12,13) của `rewardType` |
| DF7 | P7 | `CB2026001`, `REWARD`, `rewardType = T×256` | Lỗi "Loại khen thưởng không được vượt quá 255 ký tự" | Đúng như mong đợi | All-p-uses còn lại của `rewardType` (14,15) |
| DF8 | P8 | `CB2026001`, `REWARD`, `content = ""` | Lỗi "Nội dung không được để trống" | Đúng như mong đợi | All-p-uses còn lại của `content` (17,18) |
| DF9 | P9 | `CB2026001`, `REWARD`, `rewardName = ""` | Lỗi "Tên khen thưởng không được để trống" | Đúng như mong đợi | p-use (20,21) của `rewardName` |
| DF10 | P10 | `CB2026001`, `REWARD`, `rewardName = T×256` | Lỗi "Tên đánh giá không được vượt quá 255 ký tự" | Đúng như mong đợi | All-p-uses còn lại của `rewardName` (22,23) |
| DF11 | P11 | `CB2026001`, `DISCIPLINE`, `disciplineName = ""` | Lỗi "Tên kỷ luật không được để trống" | Đúng như mong đợi | p-use (25,26) của `disciplineName` |
| DF12 | P12 | `CB2026001`, `DISCIPLINE`, `disciplineName = T×256` | Lỗi "Tên đánh giá không được vượt quá 255 ký tự" | Đúng như mong đợi | All-p-uses còn lại của `disciplineName` (27,28) |
| DF13 | P13 | `CB2026001`, `REWARD`, `decisionOn = "   "` | Lỗi "Ngày quyết định không được để trống" | Đúng như mong đợi | p-use (30,31) của `decisionOn` |
| DF14 | P14 | `CB2026001`, `REWARD`, `decisionOn = "2026-02-31"` | Lỗi "Ngày quyết định không hợp lệ" | Đúng như mong đợi | p-use (32,33) của `decisionOn` |
| DF15 | P15 | `CB2026001`, `REWARD`, `decisionOn = "2020-08-31"` | Lỗi "Ngày quyết định không được trước ngày tuyển dụng của nhân sự" | Đúng như mong đợi | p-use (34,35) của `decisionOn` và nhánh REWARD của `employee` |
| DF16 | P16 | `CB2026001`, `REWARD`, `decisionOn = "2026-10-10"` | Lỗi "Ngày quyết định không được sau ngày hiện tại" | Đúng như mong đợi | All-p-uses còn lại của `decisionOn` (36,37) |
| DF17 | P17 | `CB2026001`, `REWARD`, `decisionNo = "   "` | Lỗi "Số quyết định không được để trống" | Đúng như mong đợi | p-use (40,41) của `decisionNo` |
| DF18 | P18 | `CB2026001`, `REWARD`, `decisionNo = X×51` | Lỗi "Số quyết định không được vượt quá 50 ký tự" | Đúng như mong đợi | All-p-uses còn lại của `decisionNo` (42,43) |
| DF19 | P19 | `CB2026001`, `REWARD`, `rewardAmount = "1000.123"` | Lỗi "Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân" | Đúng như mong đợi | p-use (46,47) của `rawAmount` |
| DF20 | P20 | `CB2026001`, `REWARD`, tinh thần, `rewardAmount = "500000"` | Lỗi "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0" | Đúng như mong đợi | p-use (48,49) của `rawAmount, data` |
| DF21 | P21 | `CB2026001`, `REWARD`, `decisionNo = "099/QĐ-KT-2026"`, tiền `"1500000.50"` | Lỗi trùng số quyết định năm `2026` | Đúng như mong đợi | c-use `decisionNo, year` (đỉnh 53 qua `(45,46)`); All-p-uses `dup` (52,53) |
| DF22 | P22 | `CB2026001`, `DISCIPLINE`, `disciplineType = ""` | Lỗi "Loại kỷ luật không được để trống" | Đúng như mong đợi | p-use (55,56) của `disciplineType` |
| DF23 | P23 | `CB2026001`, `DISCIPLINE`, `disciplineType = T×256` | Lỗi "Loại kỷ luật không được vượt quá 255 ký tự" | Đúng như mong đợi | All-p-uses còn lại của `disciplineType` (57,58) |
| DF24 | P24 | `CB2026001`, `DISCIPLINE`, `reason = ""` | Lỗi "Lý do không được để trống" | Đúng như mong đợi | All-p-uses còn lại của `reason` (60,61) |
| DF25 | P25 | `CB2026001`, `DISCIPLINE`, `actionForm = ""` | Lỗi "Hình thức xử lý không được để trống" | Đúng như mong đợi | p-use (63,64) của `actionForm` |
| DF26 | P26 | `CB2026001`, `DISCIPLINE`, `actionForm = H×256` | Lỗi "Hình thức xử lý không được vượt quá 255 ký tự" | Đúng như mong đợi | All-p-uses còn lại của `actionForm` (65,66) |
| DF27 | P27 | `CB2026001`, `REWARD`, như `P1` nhưng `rewardAmount = ""` | "Ghi nhận khen thưởng thành công", tiền rỗng | Đúng như mong đợi | All-p-uses còn lại của `rawAmount` (45,50); du-path trống tiền của `empId, data, actorUserId, decisionOn, decisionNo` |
| DF28 | P28 | `CB2026001`, `REWARD`, `decisionNo = "099/QĐ-KT-2026"`, `rewardAmount = ""` | Lỗi trùng số quyết định năm `2026` | Đúng như mong đợi | du-path qua `(45,50)` tới c-use đỉnh 53 của `decisionNo` |
| DF29 | P29 | `CB2026001`, `DISCIPLINE`, `decisionOn = "2020-08-31"` | Lỗi "Ngày quyết định không được trước ngày tuyển dụng của nhân sự" | Đúng như mong đợi | du-path nhánh DISCIPLINE của `employee` tại p-use (34,35) |

*Kết luận dòng dữ liệu:* bộ 29 ca **{DF1 … DF29}** (`DF1 … DF27` trùng `Tc1 … Tc27`, cộng `DF28`, `DF29`) đạt **All-du-paths** cho cả 18 biến, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

#### Kiểm thử đơn vị

*Đơn vị kiểm thử:* hàm `createEvaluation(employeeId, data, actorUserId)`; mã kiểm thử nằm trong khối `describe("createEvaluation …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (chép từ mục a) phần hộp trắng UC 1.6, cùng 68 câu lệnh và đánh số; chỉ thêm `export` và khai báo kiểu)

```ts
export async function createEvaluation(employeeId: string, data: any, actorUserId: string) {
  const empId = employeeId.trim();                                          // 1
  if (!empId)                                                               // 2
    throw new Error("Vui lòng nhập mã nhân sự");                            // 3
  const employee = await db.findEmployeeById(empId);                        // 4
  if (!employee)                                                            // 5
    throw new Error("Không tìm thấy nhân sự");                              // 6
  if (employee.workStatus === "terminated")                                 // 7
    throw new Error("Không thể ghi nhận đánh giá cho nhân sự đã thôi việc."); // 8
  if (data.evalType === "REWARD") {                                         // 9
    const rewardType = data.rewardType.trim();                              // 10
    if (!rewardType)                                                        // 11
      throw new Error("Loại khen thưởng không được để trống");              // 12
    if (rewardType.length > 255)                                            // 13
      throw new Error("Loại khen thưởng không được vượt quá 255 ký tự");    // 14
    const content = data.content.trim();                                    // 15
    if (!content)                                                           // 16
      throw new Error("Nội dung không được để trống");                      // 17
    const rewardName = data.rewardName.trim();                              // 18
    if (!rewardName)                                                        // 19
      throw new Error("Tên khen thưởng không được để trống");               // 20
    if (rewardName.length > 255)                                            // 21
      throw new Error("Tên đánh giá không được vượt quá 255 ký tự");        // 22
  } else {
    const disciplineName = data.disciplineName.trim();                      // 23
    if (!disciplineName)                                                    // 24
      throw new Error("Tên kỷ luật không được để trống");                   // 25
    if (disciplineName.length > 255)                                        // 26
      throw new Error("Tên đánh giá không được vượt quá 255 ký tự");        // 27
  }
  const decisionOn = data.decisionOn.trim();                                // 28
  if (!decisionOn)                                                          // 29
    throw new Error("Ngày quyết định không được để trống");                 // 30
  if (!isValidDate(decisionOn))                                             // 31
    throw new Error("Ngày quyết định không hợp lệ");                        // 32
  if (decisionOn < employee.hiredOn)                                        // 33
    throw new Error("Ngày quyết định không được trước ngày tuyển dụng của nhân sự"); // 34
  if (decisionOn > db.today())                                              // 35
    throw new Error("Ngày quyết định không được sau ngày hiện tại");        // 36
  if (data.evalType === "REWARD") {                                         // 37
    const decisionNo = data.decisionNo.trim();                              // 38
    if (!decisionNo)                                                        // 39
      throw new Error("Số quyết định không được để trống");                 // 40
    if (decisionNo.length > 50)                                             // 41
      throw new Error("Số quyết định không được vượt quá 50 ký tự");        // 42
    const rawAmount = data.rewardAmount.trim();                             // 43
    if (rawAmount !== "") {                                                 // 44
      if (!isValidAmount(rawAmount))                                        // 45
        throw new Error("Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân"); // 46
      if (data.rewardType.trim() === "Khen thưởng tinh thần" && Number(rawAmount) > 0) // 47
        throw new Error("Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0"); // 48
    }
    const year = decisionOn.slice(0, 4);                                    // 49
    const dup = await db.findEvaluationByDecision(empId, decisionNo, year); // 50
    if (dup)                                                                // 51
      throw new Error(`Số quyết định "${decisionNo}" đã tồn tại trong năm ${year}. Vui lòng sử dụng số quyết định khác.`); // 52
  } else {
    const disciplineType = data.disciplineType.trim();                      // 53
    if (!disciplineType)                                                    // 54
      throw new Error("Loại kỷ luật không được để trống");                  // 55
    if (disciplineType.length > 255)                                        // 56
      throw new Error("Loại kỷ luật không được vượt quá 255 ký tự");        // 57
    const reason = data.reason.trim();                                      // 58
    if (!reason)                                                            // 59
      throw new Error("Lý do không được để trống");                         // 60
    const actionForm = data.actionForm.trim();                              // 61
    if (!actionForm)                                                        // 62
      throw new Error("Hình thức xử lý không được để trống");               // 63
    if (actionForm.length > 255)                                            // 64
      throw new Error("Hình thức xử lý không được vượt quá 255 ký tự");     // 65
  }
  const saved = await db.insertEvaluation(empId, data, data.showToEmployee, data.showToFinance); // 66
  await db.insertAuditLog(actorUserId, "CREATE", saved.id);                 // 67
  return {
    id: saved.id,
    evalType: data.evalType,
    message: data.evalType === "REWARD" ? "Ghi nhận khen thưởng thành công" : "Ghi nhận kỷ luật thành công",
  };                                                                        // 68
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm 3 tham số (`employeeId`, `data`, `actorUserId`) và giá trị stub ở câu 4 (`db.findEmployeeById`), 35 (`db.today()`, cố định `"2026-10-09"`), 50 (`db.findEvaluationByDecision`) và 66 (`db.insertEvaluation`). Hàm `givenEvaluationData()` dựng dữ liệu theo *Dữ liệu chung* của hộp đen UC 1.6:
- `CB2026001` đang công tác, tuyển dụng `2020-09-01`, đã có QĐ `099/QĐ-KT-2026` (năm 2026) và `010/QĐ-KT-2025` (năm 2025).
- `CB2026002` đã có QĐ `200/QĐ-KT-2026`; `CB2025108` đã thôi việc; không có `CB999999`.

Ngày `dd/mm/yyyy` ở hộp đen được truyền vào hàm dạng ISO `yyyy-mm-dd` như ghi chú của hộp trắng (`31/02/2026` → `"2026-02-31"`).

*Đầu ra của đơn vị* là kết quả `return` ở câu 68 hoặc lỗi `throw` ở 24 câu (`3, 6, 8, 12, 14, 17, 20, 22, 25, 27, 30, 32, 34, 36, 40, 42, 46, 48, 52, 55, 57, 60, 63, 65`). Tác dụng phụ cần kiểm tra là `db.insertEvaluation` (kèm 2 cờ hiển thị `X8`) và `db.insertAuditLog`.

| Điểm quyết định | Đầu vào làm điều kiện Đúng | Đầu ra khi Đúng | Ca Đúng | Ca Sai |
| :--- | :--- | :--- | :--- | :--- |
| 2 `!empId` | `employeeId` = `""` | Câu 3: "Vui lòng nhập mã nhân sự" | UT_03 | UT_01 |
| 5 `!employee` | `CB999999` ⇒ stub → `undefined` | Câu 6: "Không tìm thấy nhân sự" | UT_04 | UT_01 |
| 7 `terminated` | `CB2025108` | Câu 8: "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." | UT_05 | UT_01 |
| 9, 37 `evalType === "REWARD"` | `REWARD` (Sai: `DISCIPLINE`) | Kiểm tra nhóm Khen thưởng (câu 10–22, 38–52) | UT_01 | UT_02 |
| 11 `!rewardType` | Loại khen thưởng `""` | Câu 12 | UT_06 | UT_01 |
| 13 `rewardType.length > 255` | Loại khen thưởng `T×256` | Câu 14 | UT_07 | UT_01 |
| 16 `!content` | Nội dung `""` | Câu 17 | UT_08 | UT_01 |
| 19 `!rewardName` | Tên khen thưởng `""` | Câu 20 | UT_09 | UT_01 |
| 21 `rewardName.length > 255` | Tên khen thưởng `T×256` | Câu 22 | UT_10 | UT_01 |
| 24 `!disciplineName` | Tên kỷ luật `""` | Câu 25 | UT_11 | UT_02 |
| 26 `disciplineName.length > 255` | Tên kỷ luật `T×256` | Câu 27 | UT_12 | UT_02 |
| 29 `!decisionOn` | Ngày QĐ `""` | Câu 30 | UT_13 | UT_01, 02 |
| 31 `!isValidDate(decisionOn)` | `2026-02-31` | Câu 32 | UT_14 | UT_01, 02 |
| 33 `decisionOn < employee.hiredOn` | `2020-08-31` (`hiredOn` = `2020-09-01`) | Câu 34 | UT_15 (Khen thưởng), UT_30 (Kỷ luật) | UT_01, 02 |
| 35 `decisionOn > db.today()` | `2026-10-10` (stub `today` = `2026-10-09`) | Câu 36 | UT_16 | UT_01, 02 |
| 39 `!decisionNo` | Số QĐ `"   "` | Câu 40 | UT_17 | UT_01 |
| 41 `decisionNo.length > 50` | Số QĐ 51 ký tự | Câu 42 | UT_18 | UT_01 |
| 44 `rawAmount !== ""` | Tiền `1500000.50` (Sai: `""`) | Kiểm tra tiền thưởng (câu 45–48) | UT_01 | UT_27, 29 |
| 45 `!isValidAmount(rawAmount)` | Tiền `1000.123` | Câu 46 | UT_19 | UT_01 |
| 47a loại `"Khen thưởng tinh thần"` | Loại `Khen thưởng tinh thần` | Xét tiếp 47b | UT_20, 28 | UT_01 |
| 47b `Number(rawAmount) > 0` | Tiền `500000` (Sai: `0`) | Câu 48 | UT_20 | UT_28 |
| 51 `dup` | Số QĐ `099/QĐ-KT-2026`, năm `2026` ⇒ stub trả bản ghi | Câu 52: trùng Số QĐ trong năm | UT_21, 29 | UT_01, 27, 28 |
| 54 `!disciplineType` | Loại kỷ luật `""` | Câu 55 | UT_22 | UT_02 |
| 56 `disciplineType.length > 255` | Loại kỷ luật `T×256` | Câu 57 | UT_23 | UT_02 |
| 59 `!reason` | Lý do `""` | Câu 60 | UT_24 | UT_02 |
| 62 `!actionForm` | Hình thức xử lý `""` | Câu 63 | UT_25 | UT_02 |
| 64 `actionForm.length > 255` | Hình thức xử lý `H×256` | Câu 65 | UT_26 | UT_02 |

**UT_UC1.6_k đi đường Tck** (k = 1…28; Tc1–Tc27 cũng là DF1–DF27). UT_UC1.6_29 và UT_UC1.6_30 đi đường DF28, DF29, là hai du-path bổ sung của kiểm thử dòng dữ liệu. Vì vậy bộ 30 test giữ được **C1 = C2 = C3 = 100%** và **All-du-paths** như phần hộp trắng.

*Dữ liệu kiểm thử lấy từ đâu:*
- **Từ hộp đen (25/30 ca):** dùng *Bộ chuẩn Khen thưởng* (`CB2026001`, Loại `Khen thưởng vật chất`, Tên `T×128`, Ngày `15/05/2026`, Số QĐ `1020/QĐ-ĐHTL-TCCB-KT-2026`, Nội dung `Hoàn thành xuất sắc nhiệm vụ năm học`, Tiền `1500000.50`, Hiển thị Đúng/Đúng) và *Bộ chuẩn Kỷ luật* của hộp đen. Mỗi ca lỗi chỉ thay một giá trị theo ca hộp đen ghi ở cột *Dữ liệu lấy từ ca hộp đen*.
- **Bổ sung từ hộp trắng (3 ca):** UT_07, UT_12, UT_23 thử độ dài 256 ký tự của Loại khen thưởng, Tên kỷ luật và Loại kỷ luật. Đặc tả có ràng buộc `≤ 255` cho các trường này (`X3(2)`, `X7(3)`), nhưng bảng ca hộp đen chỉ có ca `max+` ở Tên khen thưởng và Hình thức xử lý.
- **Ghép 2 ca hộp đen (2 ca):** UT_29 (DF28) ghép Số QĐ trùng của TC_UC1.6_22 với tiền thưởng trống của TC_UC1.6_38. UT_30 (DF29) ghép Bộ chuẩn Kỷ luật với ngày `31/08/2020` của TC_UC1.6_10.
- Các ca hộp đen khác chỉ đi lại nhánh đã có test, ví dụ biên độ dài TC_UC1.6_24–27, 32–35 và ca trùng Số QĐ hợp lệ TC_UC1.6_36, 37 cùng nhánh với UT_01. TC_UC1.6_04, 42 (nhấn "Hủy", `RB2`) xử lý trên giao diện.

**c) Bảng ca kiểm thử**

Ngoài đầu ra ghi trong bảng, mọi ca lỗi còn khẳng định **không lưu đánh giá và không ghi lịch sử** (`expectNoEvaluationSaved()`).

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (khác bộ chuẩn) | Giá trị stub quyết định nhánh | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.6_01 | Tc1 | TC_UC1.6_23 | Bộ chuẩn Khen thưởng | `findEvaluationByDecision("CB2026001", "1020/QĐ-ĐHTL-TCCB-KT-2026", "2026")` → `undefined`; `insertEvaluation` → `{ id: "ev-new" }` | Trả về `{ id: "ev-new", evalType: "REWARD", message: "Ghi nhận khen thưởng thành công" }`; lưu kèm hiển thị `true/true`; ghi lịch sử `CREATE` | Đạt |
| UT_UC1.6_02 | Tc2 | TC_UC1.6_14 | Bộ chuẩn Kỷ luật, Hiển thị `false/false` | `insertEvaluation` → `{ id: "ev-new" }` | "Ghi nhận kỷ luật thành công"; không tra trùng Số QĐ; lưu kèm hiển thị `false/false`; ghi lịch sử `CREATE` | Đạt |
| UT_UC1.6_03 | Tc3 | TC_UC1.6_01 | Mã nhân sự `""` | – | Lỗi "Vui lòng nhập mã nhân sự" | Đạt |
| UT_UC1.6_04 | Tc4 | TC_UC1.6_02 | Mã nhân sự `CB999999` | `findEmployeeById` → `undefined` | Lỗi "Không tìm thấy nhân sự" | Đạt |
| UT_UC1.6_05 | Tc5 | TC_UC1.6_03 | Mã nhân sự `CB2025108` | `findEmployeeById` → nhân sự `terminated` | Lỗi "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." | Đạt |
| UT_UC1.6_06 | Tc6 | TC_UC1.6_15 | Loại khen thưởng `""` | – | Lỗi "Loại khen thưởng không được để trống" | Đạt |
| UT_UC1.6_07 | Tc7 | – (bổ sung từ hộp trắng) | Loại khen thưởng `T×256` | – | Lỗi "Loại khen thưởng không được vượt quá 255 ký tự" | Đạt |
| UT_UC1.6_08 | Tc8 | TC_UC1.6_16 | Nội dung `""` | – | Lỗi "Nội dung không được để trống" | Đạt |
| UT_UC1.6_09 | Tc9 | TC_UC1.6_05 | Tên khen thưởng `""` | – | Lỗi "Tên khen thưởng không được để trống" | Đạt |
| UT_UC1.6_10 | Tc10 | TC_UC1.6_07 | Tên khen thưởng `T×256` | – | Lỗi "Tên đánh giá không được vượt quá 255 ký tự" | Đạt |
| UT_UC1.6_11 | Tc11 | TC_UC1.6_43 | Kỷ luật, Tên kỷ luật `""` | – | Lỗi "Tên kỷ luật không được để trống" | Đạt |
| UT_UC1.6_12 | Tc12 | – (bổ sung từ hộp trắng) | Kỷ luật, Tên kỷ luật `T×256` | – | Lỗi "Tên đánh giá không được vượt quá 255 ký tự" | Đạt |
| UT_UC1.6_13 | Tc13 | TC_UC1.6_08 | Ngày QĐ `""` | – | Lỗi "Ngày quyết định không được để trống" | Đạt |
| UT_UC1.6_14 | Tc14 | TC_UC1.6_09 | Ngày QĐ `2026-02-31` (31/02/2026) | – | Lỗi "Ngày quyết định không hợp lệ" | Đạt |
| UT_UC1.6_15 | Tc15 | TC_UC1.6_10 | Ngày QĐ `2020-08-31` | `hiredOn` của `CB2026001` = `2020-09-01` | Lỗi "Ngày quyết định không được trước ngày tuyển dụng của nhân sự" | Đạt |
| UT_UC1.6_16 | Tc16 | TC_UC1.6_11 | Ngày QĐ `2026-10-10` | `today()` → `2026-10-09` | Lỗi "Ngày quyết định không được sau ngày hiện tại" | Đạt |
| UT_UC1.6_17 | Tc17 | TC_UC1.6_51 | Số QĐ `"   "` | – | Lỗi "Số quyết định không được để trống" | Đạt |
| UT_UC1.6_18 | Tc18 | TC_UC1.6_18 | Số QĐ `1020/QĐ-ĐHTL-TCCB-KT-2026` + `X×26` (51 ký tự) | – | Lỗi "Số quyết định không được vượt quá 50 ký tự" | Đạt |
| UT_UC1.6_19 | Tc19 | TC_UC1.6_19 | Tiền thưởng `1000.123` | – | Lỗi "Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân" | Đạt |
| UT_UC1.6_20 | Tc20 | TC_UC1.6_21 | Loại `Khen thưởng tinh thần`, Tiền `500000` | – | Lỗi "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0" | Đạt |
| UT_UC1.6_21 | Tc21 | TC_UC1.6_22 | Số QĐ `099/QĐ-KT-2026` (Ngày QĐ `15/05/2026`) | `findEvaluationByDecision("CB2026001", "099/QĐ-KT-2026", "2026")` → bản ghi cũ | Lỗi `Số quyết định "099/QĐ-KT-2026" đã tồn tại trong năm 2026. Vui lòng sử dụng số quyết định khác.` | Đạt |
| UT_UC1.6_22 | Tc22 | TC_UC1.6_45 | Kỷ luật, Loại kỷ luật `""` | – | Lỗi "Loại kỷ luật không được để trống" | Đạt |
| UT_UC1.6_23 | Tc23 | – (bổ sung từ hộp trắng) | Kỷ luật, Loại kỷ luật `T×256` | – | Lỗi "Loại kỷ luật không được vượt quá 255 ký tự" | Đạt |
| UT_UC1.6_24 | Tc24 | TC_UC1.6_12 | Kỷ luật, Lý do `""` | – | Lỗi "Lý do không được để trống" | Đạt |
| UT_UC1.6_25 | Tc25 | TC_UC1.6_13 | Kỷ luật, Hình thức xử lý `""` | – | Lỗi "Hình thức xử lý không được để trống" | Đạt |
| UT_UC1.6_26 | Tc26 | TC_UC1.6_46 | Kỷ luật, Hình thức xử lý `H×256` | – | Lỗi "Hình thức xử lý không được vượt quá 255 ký tự" | Đạt |
| UT_UC1.6_27 | Tc27 | TC_UC1.6_38 | Tiền thưởng `""` | `findEvaluationByDecision` → `undefined` | "Ghi nhận khen thưởng thành công"; lưu tiền thưởng rỗng | Đạt |
| UT_UC1.6_28 | Tc28 (C3) | TC_UC1.6_56 | Loại `Khen thưởng tinh thần`, Tiền `0` | `findEvaluationByDecision` → `undefined` | "Ghi nhận khen thưởng thành công"; lưu tiền thưởng `0` | Đạt |
| UT_UC1.6_29 | DF28 | TC_UC1.6_22 + TC_UC1.6_38 | Số QĐ `099/QĐ-KT-2026`, Tiền `""` | `findEvaluationByDecision` → bản ghi cũ | Lỗi `Số quyết định "099/QĐ-KT-2026" đã tồn tại trong năm 2026. Vui lòng sử dụng số quyết định khác.` | Đạt |
| UT_UC1.6_30 | DF29 | Bộ chuẩn Kỷ luật + TC_UC1.6_10 | Kỷ luật, Ngày QĐ `2020-08-31` | `hiredOn` = `2020-09-01` | Lỗi "Ngày quyết định không được trước ngày tuyển dụng của nhân sự" | Đạt |

**d) Mã kiểm thử**

```ts
describe("createEvaluation – UC 1.6 Ghi nhận đánh giá cho nhân sự", () => {
  // "Dữ liệu chung" của bảng ca kiểm thử hộp đen UC 1.6
  const EMPLOYEES = [
    { id: "CB2026001", workStatus: "working", hiredOn: "2020-09-01" },
    { id: "CB2026002", workStatus: "working", hiredOn: "2018-09-01" },
    { id: "CB2025108", workStatus: "terminated", hiredOn: "2015-09-01" },
  ]; // không có CB999999
  const EVALUATIONS = [
    { empId: "CB2026001", decisionNo: "099/QĐ-KT-2026", year: "2026" },
    { empId: "CB2026001", decisionNo: "010/QĐ-KT-2025", year: "2025" },
    { empId: "CB2026002", decisionNo: "200/QĐ-KT-2026", year: "2026" },
  ];
  const STD_REWARD = { // Bộ chuẩn Khen thưởng
    evalType: "REWARD",
    rewardType: "Khen thưởng vật chất",
    rewardName: "T".repeat(128),
    decisionOn: "2026-05-15",
    decisionNo: "1020/QĐ-ĐHTL-TCCB-KT-2026",
    content: "Hoàn thành xuất sắc nhiệm vụ năm học",
    rewardAmount: "1500000.50",
    showToEmployee: true,
    showToFinance: true,
  };
  const STD_DISCIPLINE = { // Bộ chuẩn Kỷ luật
    evalType: "DISCIPLINE",
    disciplineType: "Kỷ luật hành chính",
    disciplineName: "Vi phạm quy chế",
    decisionOn: "2026-05-15",
    reason: "Đi muộn nhiều lần",
    actionForm: "Khiển trách",
    showToEmployee: true,
    showToFinance: true,
  };

  function givenEvaluationData() {
    vi.mocked(db.today).mockReturnValue(TODAY);
    vi.mocked(db.findEmployeeById).mockImplementation(async (id) => EMPLOYEES.find((e) => e.id === id));
    vi.mocked(db.findEvaluationByDecision).mockImplementation(async (empId, no, year) =>
      EVALUATIONS.find((e) => e.empId === empId && e.decisionNo === no && e.year === year),
    );
    vi.mocked(db.insertEvaluation).mockResolvedValue({ id: "ev-new" });
  }

  function expectNoEvaluationSaved() {
    expect(db.insertEvaluation).not.toHaveBeenCalled();
    expect(db.insertAuditLog).not.toHaveBeenCalled();
  }

  test("UT_UC1.6_01 Test_CreateEvaluation_KhenThuongHopLe_LuuVaGhiLichSu", async () => {
    // Tc1 – Dữ liệu: TC_UC1.6_23
    givenEvaluationData();
    const res = await createEvaluation("CB2026001", STD_REWARD, ACTOR);
    expect(res).toEqual({ id: "ev-new", evalType: "REWARD", message: "Ghi nhận khen thưởng thành công" });
    expect(db.findEvaluationByDecision).toHaveBeenCalledWith("CB2026001", "1020/QĐ-ĐHTL-TCCB-KT-2026", "2026");
    expect(db.insertEvaluation).toHaveBeenCalledWith("CB2026001", STD_REWARD, true, true);
    expect(db.insertAuditLog).toHaveBeenCalledWith(ACTOR, "CREATE", "ev-new");
  });

  test("UT_UC1.6_02 Test_CreateEvaluation_KyLuatHopLeTatHienThi_LuuVaGhiLichSu", async () => {
    // Tc2 – Dữ liệu: TC_UC1.6_14
    givenEvaluationData();
    const data = { ...STD_DISCIPLINE, showToEmployee: false, showToFinance: false };
    const res = await createEvaluation("CB2026001", data, ACTOR);
    expect(res).toEqual({ id: "ev-new", evalType: "DISCIPLINE", message: "Ghi nhận kỷ luật thành công" });
    expect(db.findEvaluationByDecision).not.toHaveBeenCalled();
    expect(db.insertEvaluation).toHaveBeenCalledWith("CB2026001", data, false, false);
    expect(db.insertAuditLog).toHaveBeenCalledWith(ACTOR, "CREATE", "ev-new");
  });

  test("UT_UC1.6_03 Test_CreateEvaluation_MaNhanSuTrong_BaoLoi", async () => {
    // Tc3 – Dữ liệu: TC_UC1.6_01
    givenEvaluationData();
    await expect(createEvaluation("", STD_REWARD, ACTOR)).rejects.toThrow("Vui lòng nhập mã nhân sự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_04 Test_CreateEvaluation_NhanSuKhongTonTai_BaoLoi", async () => {
    // Tc4 – Dữ liệu: TC_UC1.6_02
    givenEvaluationData();
    await expect(createEvaluation("CB999999", STD_REWARD, ACTOR)).rejects.toThrow("Không tìm thấy nhân sự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_05 Test_CreateEvaluation_NhanSuDaThoiViec_BaoLoi", async () => {
    // Tc5 – Dữ liệu: TC_UC1.6_03
    givenEvaluationData();
    await expect(createEvaluation("CB2025108", STD_REWARD, ACTOR))
      .rejects.toThrow("Không thể ghi nhận đánh giá cho nhân sự đã thôi việc.");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_06 Test_CreateEvaluation_LoaiKhenThuongTrong_BaoLoi", async () => {
    // Tc6 – Dữ liệu: TC_UC1.6_15
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, rewardType: "" }, ACTOR))
      .rejects.toThrow("Loại khen thưởng không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_07 Test_CreateEvaluation_LoaiKhenThuong256KyTu_BaoLoi", async () => {
    // Tc7 – Dữ liệu bổ sung từ hộp trắng (đặc tả X7(3), hộp đen chưa có ca)
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, rewardType: "T".repeat(256) }, ACTOR))
      .rejects.toThrow("Loại khen thưởng không được vượt quá 255 ký tự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_08 Test_CreateEvaluation_NoiDungTrong_BaoLoi", async () => {
    // Tc8 – Dữ liệu: TC_UC1.6_16
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, content: "" }, ACTOR))
      .rejects.toThrow("Nội dung không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_09 Test_CreateEvaluation_TenKhenThuongTrong_BaoLoi", async () => {
    // Tc9 – Dữ liệu: TC_UC1.6_05
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, rewardName: "" }, ACTOR))
      .rejects.toThrow("Tên khen thưởng không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_10 Test_CreateEvaluation_TenKhenThuong256KyTu_BaoLoi", async () => {
    // Tc10 – Dữ liệu: TC_UC1.6_07
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, rewardName: "T".repeat(256) }, ACTOR))
      .rejects.toThrow("Tên đánh giá không được vượt quá 255 ký tự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_11 Test_CreateEvaluation_TenKyLuatTrong_BaoLoi", async () => {
    // Tc11 – Dữ liệu: TC_UC1.6_43
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_DISCIPLINE, disciplineName: "" }, ACTOR))
      .rejects.toThrow("Tên kỷ luật không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_12 Test_CreateEvaluation_TenKyLuat256KyTu_BaoLoi", async () => {
    // Tc12 – Dữ liệu bổ sung từ hộp trắng (đặc tả X3(2), hộp đen chỉ có ca max+ ở nhánh Khen thưởng)
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_DISCIPLINE, disciplineName: "T".repeat(256) }, ACTOR))
      .rejects.toThrow("Tên đánh giá không được vượt quá 255 ký tự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_13 Test_CreateEvaluation_NgayQuyetDinhTrong_BaoLoi", async () => {
    // Tc13 – Dữ liệu: TC_UC1.6_08
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, decisionOn: "" }, ACTOR))
      .rejects.toThrow("Ngày quyết định không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_14 Test_CreateEvaluation_NgayQuyetDinhKhongCoThat_BaoLoi", async () => {
    // Tc14 – Dữ liệu: TC_UC1.6_09 (31/02/2026)
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, decisionOn: "2026-02-31" }, ACTOR))
      .rejects.toThrow("Ngày quyết định không hợp lệ");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_15 Test_CreateEvaluation_NgayQDTruocNgayTuyenDung_BaoLoi", async () => {
    // Tc15 – Dữ liệu: TC_UC1.6_10 (31/08/2020, tuyển dụng 01/09/2020)
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, decisionOn: "2020-08-31" }, ACTOR))
      .rejects.toThrow("Ngày quyết định không được trước ngày tuyển dụng của nhân sự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_16 Test_CreateEvaluation_NgayQDSauHomNay_BaoLoi", async () => {
    // Tc16 – Dữ liệu: TC_UC1.6_11 (10/10/2026, hôm nay 09/10/2026)
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, decisionOn: "2026-10-10" }, ACTOR))
      .rejects.toThrow("Ngày quyết định không được sau ngày hiện tại");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_17 Test_CreateEvaluation_SoQDChiKhoangTrang_BaoLoi", async () => {
    // Tc17 – Dữ liệu: TC_UC1.6_51
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, decisionNo: "   " }, ACTOR))
      .rejects.toThrow("Số quyết định không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_18 Test_CreateEvaluation_SoQD51KyTu_BaoLoi", async () => {
    // Tc18 – Dữ liệu: TC_UC1.6_18
    givenEvaluationData();
    const decisionNo = "1020/QĐ-ĐHTL-TCCB-KT-2026" + "X".repeat(26);
    expect(decisionNo).toHaveLength(51);
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, decisionNo }, ACTOR))
      .rejects.toThrow("Số quyết định không được vượt quá 50 ký tự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_19 Test_CreateEvaluation_TienThuong3ChuSoThapPhan_BaoLoi", async () => {
    // Tc19 – Dữ liệu: TC_UC1.6_19
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, rewardAmount: "1000.123" }, ACTOR))
      .rejects.toThrow("Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_20 Test_CreateEvaluation_TinhThanCoTienLonHon0_BaoLoi", async () => {
    // Tc20 – Dữ liệu: TC_UC1.6_21
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, rewardType: "Khen thưởng tinh thần", rewardAmount: "500000" }, ACTOR))
      .rejects.toThrow("Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_21 Test_CreateEvaluation_TrungSoQDCungNam_BaoLoi", async () => {
    // Tc21 – Dữ liệu: TC_UC1.6_22
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, decisionNo: "099/QĐ-KT-2026" }, ACTOR))
      .rejects.toThrow('Số quyết định "099/QĐ-KT-2026" đã tồn tại trong năm 2026. Vui lòng sử dụng số quyết định khác.');
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_22 Test_CreateEvaluation_LoaiKyLuatTrong_BaoLoi", async () => {
    // Tc22 – Dữ liệu: TC_UC1.6_45
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_DISCIPLINE, disciplineType: "" }, ACTOR))
      .rejects.toThrow("Loại kỷ luật không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_23 Test_CreateEvaluation_LoaiKyLuat256KyTu_BaoLoi", async () => {
    // Tc23 – Dữ liệu bổ sung từ hộp trắng (đặc tả X7(3), hộp đen chưa có ca)
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_DISCIPLINE, disciplineType: "T".repeat(256) }, ACTOR))
      .rejects.toThrow("Loại kỷ luật không được vượt quá 255 ký tự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_24 Test_CreateEvaluation_LyDoTrong_BaoLoi", async () => {
    // Tc24 – Dữ liệu: TC_UC1.6_12
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_DISCIPLINE, reason: "" }, ACTOR))
      .rejects.toThrow("Lý do không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_25 Test_CreateEvaluation_HinhThucXuLyTrong_BaoLoi", async () => {
    // Tc25 – Dữ liệu: TC_UC1.6_13
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_DISCIPLINE, actionForm: "" }, ACTOR))
      .rejects.toThrow("Hình thức xử lý không được để trống");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_26 Test_CreateEvaluation_HinhThucXuLy256KyTu_BaoLoi", async () => {
    // Tc26 – Dữ liệu: TC_UC1.6_46
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_DISCIPLINE, actionForm: "H".repeat(256) }, ACTOR))
      .rejects.toThrow("Hình thức xử lý không được vượt quá 255 ký tự");
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_27 Test_CreateEvaluation_KhongNhapTienThuong_LuuThanhCong", async () => {
    // Tc27 – Dữ liệu: TC_UC1.6_38
    givenEvaluationData();
    const data = { ...STD_REWARD, rewardAmount: "" };
    const res = await createEvaluation("CB2026001", data, ACTOR);
    expect(res.message).toBe("Ghi nhận khen thưởng thành công");
    expect(db.insertEvaluation).toHaveBeenCalledWith("CB2026001", data, true, true);
  });

  test("UT_UC1.6_28 Test_CreateEvaluation_TinhThanTienBang0_LuuThanhCong", async () => {
    // Tc28 – Dữ liệu: TC_UC1.6_56
    givenEvaluationData();
    const data = { ...STD_REWARD, rewardType: "Khen thưởng tinh thần", rewardAmount: "0" };
    const res = await createEvaluation("CB2026001", data, ACTOR);
    expect(res.message).toBe("Ghi nhận khen thưởng thành công");
    expect(db.insertEvaluation).toHaveBeenCalledWith("CB2026001", data, true, true);
  });

  test("UT_UC1.6_29 Test_CreateEvaluation_TrungSoQDKhongNhapTien_BaoLoi", async () => {
    // DF28 – Dữ liệu: Số QĐ của TC_UC1.6_22 + tiền thưởng trống của TC_UC1.6_38
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_REWARD, decisionNo: "099/QĐ-KT-2026", rewardAmount: "" }, ACTOR))
      .rejects.toThrow('Số quyết định "099/QĐ-KT-2026" đã tồn tại trong năm 2026. Vui lòng sử dụng số quyết định khác.');
    expectNoEvaluationSaved();
  });

  test("UT_UC1.6_30 Test_CreateEvaluation_KyLuatNgayTruocTuyenDung_BaoLoi", async () => {
    // DF29 – Dữ liệu: bộ chuẩn Kỷ luật + Ngày QĐ của TC_UC1.6_10
    givenEvaluationData();
    await expect(createEvaluation("CB2026001", { ...STD_DISCIPLINE, decisionOn: "2020-08-31" }, ACTOR))
      .rejects.toThrow("Ngày quyết định không được trước ngày tuyển dụng của nhân sự");
    expectNoEvaluationSaved();
  });
});
```

**e) Giải thích mã kiểm thử**

- **Arrange** ← cột *Giá trị stub*: `givenEvaluationData()` cố định `db.today()` = `"2026-10-09"`, cài `findEmployeeById` và `findEvaluationByDecision` theo *Dữ liệu chung*, và cho `insertEvaluation` trả `{ id: "ev-new" }`. `STD_REWARD`, `STD_DISCIPLINE` là hai bộ chuẩn của hộp đen; mỗi ca chỉ ghi đè trường ở cột *Đầu vào*.
- **Act** ← cột *Đầu vào*: gọi `createEvaluation(employeeId, data, ACTOR)`.
- **Assert** ← cột *Đầu ra mong đợi*:
  - Ca thành công kiểm tra kết quả trả về. Ca thành công cũng kiểm tra tham số của `insertEvaluation`, gồm 2 cờ hiển thị `X8` (`true/true` ở UT_01, `false/false` ở UT_02), và của `insertAuditLog(ACTOR, "CREATE", "ev-new")`.
  - UT_02 còn khẳng định nhánh Kỷ luật **không** tra trùng Số QĐ (`findEvaluationByDecision` không được gọi).
  - Ca lỗi kiểm tra `rejects.toThrow(...)` đúng thông báo của đặc tả và `expectNoEvaluationSaved()`. UT_18 khẳng định Số QĐ dài đúng 51 ký tự trước khi gọi hàm.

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

*Hàm được phân tích (mã đầy đủ theo đặc tả UC 1.7):* `appointEmployee(orgUnitId, data, userId)` – kiểm tra đơn vị đích (`RB1`), chế độ và đơn vị nguồn (`RB3`), ngày bắt đầu (`RB3`, `RB5`), nhân sự, hợp đồng, trạng thái/đơn vị công tác (`RB4`), chức vụ trưởng duy nhất (`RB5`), và giao dịch đóng bổ nhiệm cũ / cập nhật trạng thái `"working"` (`RB6`). Điểm cuối API tham chiếu: `POST /api/org-units/:orgUnitId/assignments`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function appointEmployee(orgUnitId, data, userId) {
  const unit = await db.findOrgUnit(orgUnitId);                                // 1
  if (!unit || unit.status !== "active")                                       // 2
    throw new Error("Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm"); // 3
  if (data.mode === "TRANSFER") {                                              // 4
    if (!data.sourceOrgUnitId)                                                 // 5
      throw new Error("Vui lòng chọn đơn vị nguồn để điều chuyển");            // 6
    const srcUnit = await db.findOrgUnit(data.sourceOrgUnitId);                // 7
    if (!srcUnit || srcUnit.status !== "active")                               // 8
      throw new Error("Vui lòng chọn đơn vị nguồn để điều chuyển");            // 9
    if (data.sourceOrgUnitId === orgUnitId)                                    // 10
      throw new Error("Đơn vị nguồn không được trùng đơn vị đích");            // 11
  }
  if (!data.employeeId || !data.startedOn)                                     // 12
    throw new Error("Vui lòng nhập đầy đủ thông tin");                         // 13
  if (!isValidDate(data.startedOn))                                            // 14
    throw new Error("Ngày bắt đầu không hợp lệ");                              // 15
  if (data.startedOn < db.today())                                             // 16
    throw new Error("Ngày bắt đầu không được ở trong quá khứ");                // 17
  const employee = await db.findEmployeeById(data.employeeId);                 // 18
  if (!employee || employee.workStatus === "terminated")                       // 19
    throw new Error("Nhân sự đã thôi việc, không thể bổ nhiệm");               // 20
  if (employee.contractStatus !== "valid" && employee.contractStatus !== "renewal_wait") // 21
    throw new Error("Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"); // 22
  const active = await db.findActiveAssignments(data.employeeId);              // 23
  if (active.some((a) => a.orgUnitId === orgUnitId))                           // 24
    throw new Error("Nhân sự đã được bổ nhiệm tại đơn vị này");                // 25
  if (data.mode === "TRANSFER") {                                              // 26
    if (!active.some((a) => a.orgUnitId === data.sourceOrgUnitId))             // 27
      throw new Error("Nhân sự không đang công tác tại đơn vị nguồn đã chọn"); // 28
  } else if (employee.workStatus !== "pending" || active.length > 0) {         // 29
    throw new Error("Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"); // 30
  }
  if (data.startedOn < unit.establishedOn)                                     // 31
    throw new Error("Ngày bắt đầu không được trước ngày thành lập đơn vị");    // 32
  if (data.startedOn > employee.contractExpiredOn)                             // 33
    throw new Error("Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự"); // 34
  if (isLeaderPosition(data.positionTitle)) {                                  // 35
    const hasLeader = await db.hasActiveLeader(orgUnitId, data.positionTitle); // 36
    if (hasLeader)                                                             // 37
      throw new Error("Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới"); // 38
  }
  if (data.mode === "TRANSFER")                                                // 39
    await db.endAssignment(data.employeeId, data.sourceOrgUnitId, data.startedOn); // 40
  const created = await db.insertAssignment(orgUnitId, data, userId);          // 41
  await db.updateEmployeeUnit(data.employeeId, orgUnitId, data.positionTitle, "working"); // 42
  return { id: created.id, message: "Bổ nhiệm thành công" };                   // 43
}
```

*Ghi chú:* `db.today()` trả về `"2026-10-09"` (khớp `09/10/2026` ở Đặc tả). `data.mode` là `"PENDING"` (Nhân sự chờ xét) hoặc `"TRANSFER"` (Điều chuyển từ đơn vị khác); `RB2` (nút Hủy) đóng hộp thoại trên UI trước khi gọi hàm. Tiền đề dữ liệu mẫu (đồng bộ Đặc tả):
- Đơn vị: `Khoa CNTT` (`active`, thành lập `"2000-09-01"`, chưa có Trưởng khoa), `Khoa Cơ khí` (`active`, thành lập `"2005-09-01"`, đã có `Trưởng khoa`), `Phòng Thiết bị` (`active`, thành lập `"2010-01-01"`), `Đơn vị mới` (`active`, thành lập `"2026-10-15"`), `Trung tâm Tin học` (`dissolved`), không có `u-404`.
- Nhân sự: `CB2026010` (`pending`, HĐ `valid` hết hạn `"2027-12-31"`, chưa phân công), `CB2026012` (`pending`, HĐ `renewal_wait` hết hạn `"2026-10-31"`, chưa phân công), `CB2026011` (`working` tại `Phòng Thiết bị`, HĐ `valid` hết hạn `"2027-12-31"`), `CB2026013` (`pending`, HĐ `valid` nhưng còn bổ nhiệm mở ở `Phòng Thiết bị`), `CB2026001` (`working` tại `Khoa CNTT`, HĐ `valid`), `CB2026015` (`no_contract`), `CB2025108` (`terminated`), không có `CB999999`.

*Đối chiếu mã nguồn với đặc tả (`RB1–RB6` và `X1–X6`):*
- `RB1` *(câu 1–3 – đơn vị đích `X1(1)–(2)`)*: truy vấn `orgUnitId` và chặn ngay nếu đơn vị không tồn tại `X1(1)` hoặc không `"active"` `X1(2)` (`1–3`).
- `RB2` *(Nút "Hủy")*: đóng hộp thoại trên giao diện trước khi gọi `appointEmployee`.
- `RB3` *(câu 4–17 – kiểm tra biểu mẫu `X2(1), X3(1)–(2), X4, X6(1)–(2)`)*: nếu `X2 = "TRANSFER"` (`4`), kiểm tra đã chọn `X3` đang hoạt động `X3(1)` (`5–9`) và `X3 ≠ X1` theo `X3(2)` (`10–11`); tiếp theo kiểm tra bắt buộc `X4, X6` (`12–13`), ngày có thật `X6(1)` (`14–15`) và `X6 >= today` theo `X6(2)` (`16–17`).
- `RB4` *(câu 18–30 – kiểm tra nhân sự `X4(1)–(5)` ↔ `X1, X2, X3`)*: kiểm tra `X4` tồn tại `X4(1)` và chưa `"terminated"` `X4(2)` (`18–20`), hợp đồng `"valid"` hoặc `"renewal_wait"` theo `X4(3)` (`21–22`), chưa bổ nhiệm tại `X1` theo `X4(4)` (`23–25`); rồi kiểm tra chéo theo `X4(5)`: điều chuyển phải đang mở bổ nhiệm ở `X3` (`26–28`), chờ xét phải đang `"pending"` và chưa có bổ nhiệm mở (`29–30`).
- `RB5` *(câu 31–38 – ràng buộc nghiệp vụ `X6(3)–(4), X5(2)`)*: kiểm tra `X6 >= unit.establishedOn` theo `X6(3)` (`31–32`), `X6 <= employee.contractExpiredOn` theo `X6(4)` (`33–34`), và nếu `X5` là chức vụ trưởng (`isLeaderPosition`) thì `X1` chưa có trưởng đương nhiệm theo `X5(2)` (`35–38`).
- `RB6` *(câu 39–43 – giao dịch cập nhật kèm `X5(1)`)*: khi mọi điều kiện đều đạt, nếu `X2 = "TRANSFER"` thì đóng phân công cũ tại `X3` với ngày kết thúc `= X6` (`39–40`); sau đó tạo phân công mới ở `X1` (`41`), cập nhật đơn vị, chức vụ `X5(1)` và trạng thái `"working"` (`42`), rồi trả kết quả (`43`).

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

Hàm gồm 43 câu lệnh, gộp đoạn cuối (`41,42,43`) cùng 19 điểm quyết định (`2, 4, 5, 8, 10, 12, 14, 16, 19, 21, 24, 26, 27, 29, 31, 33, 35, 37, 39`) ứng với 38 nhánh Đúng/Sai; 15 lệnh `throw` và đoạn `return` (`41,42,43`) nối về `end`.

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
    n4 -->|Đ: TRANSFER| n5{5}
    n5 -->|Đ| n6[6]
    n5 -->|S| n7[7]
    n7 --> n8{8}
    n8 -->|Đ| n9[9]
    n8 -->|S| n10{10}
    n10 -->|Đ| n11[11]
    n10 -->|S| n12{12}
    n4 -->|S: PENDING| n12
    n12 -->|Đ| n13[13]
    n12 -->|S| n14{14}
    n14 -->|Đ| n15[15]
    n14 -->|S| n16{16}
    n16 -->|Đ| n17[17]
    n16 -->|S| n18[18]
    n18 --> n19{19}
    n19 -->|Đ| n20[20]
    n19 -->|S| n21{21}
    n21 -->|Đ| n22[22]
    n21 -->|S| n23[23]
    n23 --> n24{24}
    n24 -->|Đ| n25[25]
    n24 -->|S| n26{26}
    n26 -->|Đ: TRANSFER| n27{27}
    n27 -->|Đ| n28[28]
    n27 -->|S| n31{31}
    n26 -->|S: PENDING| n29{29}
    n29 -->|Đ| n30[30]
    n29 -->|S| n31
    n31 -->|Đ| n32[32]
    n31 -->|S| n33{33}
    n33 -->|Đ| n34[34]
    n33 -->|S| n35{35}
    n35 -->|Đ: trưởng| n36[36]
    n36 --> n37{37}
    n37 -->|Đ| n38[38]
    n37 -->|S| n39{39}
    n35 -->|S| n39
    n39 -->|Đ: TRANSFER| n40[40]
    n40 --> n4143["41,42,43"]
    n39 -->|S: PENDING| n4143
    n3 --> E(((end)))
    n6 --> E
    n9 --> E
    n11 --> E
    n13 --> E
    n15 --> E
    n17 --> E
    n20 --> E
    n22 --> E
    n25 --> E
    n28 --> E
    n30 --> E
    n32 --> E
    n34 --> E
    n38 --> E
    n4143 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* hàm có 15 lệnh `throw` (`3, 6, 9, 11, 13, 15, 17, 20, 22, 25, 28, 30, 32, 34, 38`) cùng 2 luồng ghi dữ liệu (`Tc1` Chờ xét và `Tc2` Điều chuyển qua câu `40`). Tổng cộng **17 đường đi** (`Tc1 … Tc17`) đã thực thi đủ 43/43 câu lệnh (`Tc17` đã chạy qua câu `36, 37` trước khi vào `38`; nhánh `37` Sai sẽ được bổ sung ở độ đo C2).

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 29 → 31 → 33 → 35 → 39 → 41,42,43 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026010`, `"Không chức vụ"`, `"2027-05-20"` | "Bổ nhiệm thành công", cập nhật đơn vị & `working` | Đúng như mong đợi |
| Tc2 | start → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 27 → 31 → 33 → 35 → 39 → 40 → 41,42,43 → end | `Khoa CNTT`, `mode="TRANSFER"`, `source="Phòng Thiết bị"`, `CB2026011`, `"Giảng viên"`, `"2026-10-15"` | "Bổ nhiệm thành công", đóng phân công ở `Phòng Thiết bị`, mở ở `Khoa CNTT` | Đúng như mong đợi |
| Tc3 | start → 1 → 2 → 3 → end | `Trung tâm Tin học` (`dissolved`), `mode="PENDING"`, `CB2026010`, `"2027-05-20"` | Lỗi "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" | Đúng như mong đợi |
| Tc4 | start → 1 → 2 → 4 → 5 → 6 → end | `Khoa CNTT`, `mode="TRANSFER"`, `source=""` | Lỗi "Vui lòng chọn đơn vị nguồn để điều chuyển" | Đúng như mong đợi |
| Tc5 | start → 1 → 2 → 4 → 5 → 7 → 8 → 9 → end | `Khoa CNTT`, `mode="TRANSFER"`, `source="Trung tâm Tin học"` (`dissolved`) | Lỗi "Vui lòng chọn đơn vị nguồn để điều chuyển" | Đúng như mong đợi |
| Tc6 | start → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → end | `Khoa CNTT`, `mode="TRANSFER"`, `source="Khoa CNTT"` | Lỗi "Đơn vị nguồn không được trùng đơn vị đích" | Đúng như mong đợi |
| Tc7 | start → 1 → 2 → 4 → 12 → 13 → end | `Khoa CNTT`, `mode="PENDING"`, `employeeId=""`, `"2027-05-20"` | Lỗi "Vui lòng nhập đầy đủ thông tin" | Đúng như mong đợi |
| Tc8 | start → 1 → 2 → 4 → 12 → 14 → 15 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026010`, `startedOn="2026-11-31"` | Lỗi "Ngày bắt đầu không hợp lệ" | Đúng như mong đợi |
| Tc9 | start → 1 → 2 → 4 → 12 → 14 → 16 → 17 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026010`, `startedOn="2026-10-08"` | Lỗi "Ngày bắt đầu không được ở trong quá khứ" | Đúng như mong đợi |
| Tc10 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 20 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2025108` (`terminated`), `"2027-05-20"` | Lỗi "Nhân sự đã thôi việc, không thể bổ nhiệm" | Đúng như mong đợi |
| Tc11 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 22 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026015` (`no_contract`), `"2027-05-20"` | Lỗi "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm" | Đúng như mong đợi |
| Tc12 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 25 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026001` (đang ở `Khoa CNTT`), `"2027-05-20"` | Lỗi "Nhân sự đã được bổ nhiệm tại đơn vị này" | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 27 → 28 → end | `Khoa CNTT`, `mode="TRANSFER"`, `source="Khoa Cơ khí"`, `CB2026011` (ở `Phòng Thiết bị`), `"2026-10-15"` | Lỗi "Nhân sự không đang công tác tại đơn vị nguồn đã chọn" | Đúng như mong đợi |
| Tc14 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 29 → 30 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026011` (đang ở `Phòng Thiết bị`), `"2027-05-20"` | Lỗi "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" | Đúng như mong đợi |
| Tc15 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 29 → 31 → 32 → end | `Đơn vị mới` (lập `"2026-10-15"`), `mode="PENDING"`, `CB2026010`, `"2026-10-14"` | Lỗi "Ngày bắt đầu không được trước ngày thành lập đơn vị" | Đúng như mong đợi |
| Tc16 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 29 → 31 → 33 → 34 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026010` (HĐ hết `"2027-12-31"`), `"2028-01-01"` | Lỗi "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự" | Đúng như mong đợi |
| Tc17 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 29 → 31 → 33 → 35 → 36 → 37 → 38 → end | `Khoa Cơ khí` (đã có Trưởng khoa), `mode="PENDING"`, `CB2026010`, `"Trưởng khoa"`, `"2027-05-20"` | Lỗi "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới" | Đúng như mong đợi |

*Kết luận C1:* bộ 17 ca **{Tc1 … Tc17}** phủ 43/43 câu lệnh, đạt **C1 = 100%**.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* 19 điểm quyết định tương ứng 38 nhánh. 17 ca ở C1 còn thiếu đúng 1 nhánh: nhánh Sai của điểm `37` (`!hasLeader`, tức bổ nhiệm chức vụ trưởng tại đơn vị chưa có trưởng). Bổ sung **Tc18** (`Khoa CNTT` chưa có `Trưởng khoa`) để phủ trọn vẹn 38/38 nhánh.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!unit \|\| unit.status !== "active"` | Tc3 | Tc1, Tc2, Tc4..Tc18 |
| 4 | `data.mode === "TRANSFER"` | Tc2, Tc4..Tc6, Tc13 | Tc1, Tc7..Tc12, Tc14..Tc18 |
| 5 | `!data.sourceOrgUnitId` | Tc4 | Tc2, Tc5, Tc6, Tc13 |
| 8 | `!srcUnit \|\| srcUnit.status !== "active"` | Tc5 | Tc2, Tc6, Tc13 |
| 10 | `data.sourceOrgUnitId === orgUnitId` | Tc6 | Tc2, Tc13 |
| 12 | `!data.employeeId \|\| !data.startedOn` | Tc7 | Tc1, Tc2, Tc8..Tc18 |
| 14 | `!isValidDate(data.startedOn)` | Tc8 | Tc1, Tc2, Tc9..Tc18 |
| 16 | `data.startedOn < db.today()` | Tc9 | Tc1, Tc2, Tc10..Tc18 |
| 19 | `!employee \|\| employee.workStatus === "terminated"` | Tc10 | Tc1, Tc2, Tc11..Tc18 |
| 21 | `contractStatus !== "valid" && contractStatus !== "renewal_wait"` | Tc11 | Tc1, Tc2, Tc12..Tc18 |
| 24 | `active.some(a => a.orgUnitId === orgUnitId)` | Tc12 | Tc1, Tc2, Tc13..Tc18 |
| 26 | `data.mode === "TRANSFER"` | Tc2, Tc13 | Tc1, Tc14..Tc18 |
| 27 | `!active.some(a => a.orgUnitId === data.sourceOrgUnitId)` | Tc13 | Tc2 |
| 29 | `employee.workStatus !== "pending" \|\| active.length > 0` | Tc14 | Tc1, Tc15..Tc18 |
| 31 | `data.startedOn < unit.establishedOn` | Tc15 | Tc1, Tc2, Tc16..Tc18 |
| 33 | `data.startedOn > employee.contractExpiredOn` | Tc16 | Tc1, Tc2, Tc17, Tc18 |
| 35 | `isLeaderPosition(data.positionTitle)` | Tc17, Tc18 | Tc1, Tc2 |
| 37 | `hasLeader` | Tc17 | Tc18 |
| 39 | `data.mode === "TRANSFER"` | Tc2 | Tc1, Tc18 |

*Bảng ca kiểm thử C2 (tách riêng, gồm toàn bộ 18 ca phủ 38 nhánh):*

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 29 → 31 → 33 → 35 → 39 → 41,42,43 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026010`, `"Không chức vụ"`, `"2027-05-20"` | "Bổ nhiệm thành công", cập nhật đơn vị & `working` | Đúng như mong đợi |
| Tc2 | start → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 27 → 31 → 33 → 35 → 39 → 40 → 41,42,43 → end | `Khoa CNTT`, `mode="TRANSFER"`, `source="Phòng Thiết bị"`, `CB2026011`, `"Giảng viên"`, `"2026-10-15"` | "Bổ nhiệm thành công", đóng phân công ở `Phòng Thiết bị`, mở ở `Khoa CNTT` | Đúng như mong đợi |
| Tc3 | start → 1 → 2 → 3 → end | `Trung tâm Tin học` (`dissolved`), `mode="PENDING"`, `CB2026010`, `"2027-05-20"` | Lỗi "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" | Đúng như mong đợi |
| Tc4 | start → 1 → 2 → 4 → 5 → 6 → end | `Khoa CNTT`, `mode="TRANSFER"`, `source=""` | Lỗi "Vui lòng chọn đơn vị nguồn để điều chuyển" | Đúng như mong đợi |
| Tc5 | start → 1 → 2 → 4 → 5 → 7 → 8 → 9 → end | `Khoa CNTT`, `mode="TRANSFER"`, `source="Trung tâm Tin học"` (`dissolved`) | Lỗi "Vui lòng chọn đơn vị nguồn để điều chuyển" | Đúng như mong đợi |
| Tc6 | start → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → end | `Khoa CNTT`, `mode="TRANSFER"`, `source="Khoa CNTT"` | Lỗi "Đơn vị nguồn không được trùng đơn vị đích" | Đúng như mong đợi |
| Tc7 | start → 1 → 2 → 4 → 12 → 13 → end | `Khoa CNTT`, `mode="PENDING"`, `employeeId=""`, `"2027-05-20"` | Lỗi "Vui lòng nhập đầy đủ thông tin" | Đúng như mong đợi |
| Tc8 | start → 1 → 2 → 4 → 12 → 14 → 15 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026010`, `startedOn="2026-11-31"` | Lỗi "Ngày bắt đầu không hợp lệ" | Đúng như mong đợi |
| Tc9 | start → 1 → 2 → 4 → 12 → 14 → 16 → 17 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026010`, `startedOn="2026-10-08"` | Lỗi "Ngày bắt đầu không được ở trong quá khứ" | Đúng như mong đợi |
| Tc10 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 20 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2025108` (`terminated`), `"2027-05-20"` | Lỗi "Nhân sự đã thôi việc, không thể bổ nhiệm" | Đúng như mong đợi |
| Tc11 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 22 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026015` (`no_contract`), `"2027-05-20"` | Lỗi "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm" | Đúng như mong đợi |
| Tc12 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 25 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026001` (đang ở `Khoa CNTT`), `"2027-05-20"` | Lỗi "Nhân sự đã được bổ nhiệm tại đơn vị này" | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 27 → 28 → end | `Khoa CNTT`, `mode="TRANSFER"`, `source="Khoa Cơ khí"`, `CB2026011` (ở `Phòng Thiết bị`), `"2026-10-15"` | Lỗi "Nhân sự không đang công tác tại đơn vị nguồn đã chọn" | Đúng như mong đợi |
| Tc14 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 29 → 30 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026011` (đang ở `Phòng Thiết bị`), `"2027-05-20"` | Lỗi "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" | Đúng như mong đợi |
| Tc15 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 29 → 31 → 32 → end | `Đơn vị mới` (lập `"2026-10-15"`), `mode="PENDING"`, `CB2026010`, `"2026-10-14"` | Lỗi "Ngày bắt đầu không được trước ngày thành lập đơn vị" | Đúng như mong đợi |
| Tc16 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 29 → 31 → 33 → 34 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026010` (HĐ hết `"2027-12-31"`), `"2028-01-01"` | Lỗi "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự" | Đúng như mong đợi |
| Tc17 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 29 → 31 → 33 → 35 → 36 → 37 → 38 → end | `Khoa Cơ khí` (đã có Trưởng khoa), `mode="PENDING"`, `CB2026010`, `"Trưởng khoa"`, `"2027-05-20"` | Lỗi "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới" | Đúng như mong đợi |
| Tc18 | start → 1 → 2 → 4 → 12 → 14 → 16 → 18 → 19 → 21 → 23 → 24 → 26 → 29 → 31 → 33 → 35 → 36 → 37 → 39 → 41,42,43 → end | `Khoa CNTT` (chưa có Trưởng khoa), `mode="PENDING"`, `CB2026010`, `"Trưởng khoa"`, `"2027-05-20"` | "Bổ nhiệm thành công", bổ nhiệm `Trưởng khoa` tại `Khoa CNTT` | Đúng như mong đợi |

*Kết luận C2:* bộ 18 ca **{Tc1 … Tc18}** phủ 38/38 nhánh, đạt **C2 = 100%**.

**e) Độ đo C3 – bao phủ điều kiện con**

*Đồ thị dòng điều khiển ứng với C3:* 6 điểm quyết định phức hợp được tách theo đánh giá tắt:
- Câu 2: **2a** `!unit`, **2b** `unit.status !== "active"` (`||`).
- Câu 8: **8a** `!srcUnit`, **8b** `srcUnit.status !== "active"` (`||`).
- Câu 12: **12a** `!data.employeeId`, **12b** `!data.startedOn` (`||`).
- Câu 19: **19a** `!employee`, **19b** `employee.workStatus === "terminated"` (`||`).
- Câu 21: **21a** `contractStatus !== "valid"`, **21b** `contractStatus !== "renewal_wait"` (`&&`).
- Câu 29: **29a** `employee.workStatus !== "pending"`, **29b** `active.length > 0` (`||`).

Kết hợp với 13 điều kiện đơn, toàn hàm có **25 điều kiện con** (tương ứng 50 giá trị Đ/S cần phủ).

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
    n4 -->|Đ| n5{5}
    n5 -->|Đ| n6[6]
    n5 -->|S| n7[7]
    n7 --> n8a{"8a: !srcUnit"}
    n8a -->|Đ| n9[9]
    n8a -->|S| n8b{"8b: !srcActive"}
    n8b -->|Đ| n9
    n8b -->|S| n10{10}
    n10 -->|Đ| n11[11]
    n10 -->|S| n12a{"12a: !employeeId"}
    n4 -->|S| n12a
    n12a -->|Đ| n13[13]
    n12a -->|S| n12b{"12b: !startedOn"}
    n12b -->|Đ| n13
    n12b -->|S| n14{14}
    n14 -->|Đ| n15[15]
    n14 -->|S| n16{16}
    n16 -->|Đ| n17[17]
    n16 -->|S| n18[18]
    n18 --> n19a{"19a: !employee"}
    n19a -->|Đ| n20[20]
    n19a -->|S| n19b{"19b: terminated"}
    n19b -->|Đ| n20
    n19b -->|S| n21a{"21a: != valid"}
    n21a -->|Đ| n21b{"21b: != renewal_wait"}
    n21a -->|S| n23[23]
    n21b -->|Đ| n22[22]
    n21b -->|S| n23
    n23 --> n24{24}
    n24 -->|Đ| n25[25]
    n24 -->|S| n26{26}
    n26 -->|Đ| n27{27}
    n27 -->|Đ| n28[28]
    n27 -->|S| n31{31}
    n26 -->|S| n29a{"29a: != pending"}
    n29a -->|Đ| n30[30]
    n29a -->|S| n29b{"29b: active>0"}
    n29b -->|Đ| n30
    n29b -->|S| n31
    n31 -->|Đ| n32[32]
    n31 -->|S| n33{33}
    n33 -->|Đ| n34[34]
    n33 -->|S| n35{35}
    n35 -->|Đ| n36[36]
    n36 --> n37{37}
    n37 -->|Đ| n38[38]
    n37 -->|S| n39{39}
    n35 -->|S| n39
    n39 -->|Đ| n40[40]
    n40 --> n4143["41,42,43"]
    n39 -->|S| n4143
    n3 --> E(((end)))
    n6 --> E
    n9 --> E
    n11 --> E
    n13 --> E
    n15 --> E
    n17 --> E
    n20 --> E
    n22 --> E
    n25 --> E
    n28 --> E
    n30 --> E
    n32 --> E
    n34 --> E
    n38 --> E
    n4143 --> E
```

*Cách sinh ca kiểm thử:* bổ sung 6 ca (`Tc19 … Tc24`) để phủ vế trái/phải còn thiếu của 6 biểu thức phức hợp.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2a | `!unit` | Tc19 | Tc1..Tc18, Tc20..Tc24 |
| 2b | `unit.status !== "active"` | Tc3 | Tc1, Tc2, Tc4..Tc18, Tc20..Tc24 |
| 4 | `data.mode === "TRANSFER"` | Tc2, Tc4..Tc6, Tc13, Tc20 | Tc1, Tc7..Tc12, Tc14..Tc18, Tc21..Tc24 |
| 5 | `!data.sourceOrgUnitId` | Tc4 | Tc2, Tc5, Tc6, Tc13, Tc20 |
| 8a | `!srcUnit` | Tc20 | Tc2, Tc5, Tc6, Tc13 |
| 8b | `srcUnit.status !== "active"` | Tc5 | Tc2, Tc6, Tc13 |
| 10 | `data.sourceOrgUnitId === orgUnitId` | Tc6 | Tc2, Tc13 |
| 12a | `!data.employeeId` | Tc7 | Tc1, Tc2, Tc8..Tc18, Tc21..Tc24 |
| 12b | `!data.startedOn` | Tc21 | Tc1, Tc2, Tc8..Tc18, Tc22..Tc24 |
| 14 | `!isValidDate(data.startedOn)` | Tc8 | Tc1, Tc2, Tc9..Tc18, Tc22..Tc24 |
| 16 | `data.startedOn < db.today()` | Tc9 | Tc1, Tc2, Tc10..Tc18, Tc22..Tc24 |
| 19a | `!employee` | Tc22 | Tc1, Tc2, Tc10..Tc18, Tc23, Tc24 |
| 19b | `employee.workStatus === "terminated"` | Tc10 | Tc1, Tc2, Tc11..Tc18, Tc23, Tc24 |
| 21a | `contractStatus !== "valid"` | Tc11, Tc23 | Tc1, Tc2, Tc12..Tc18, Tc24 |
| 21b | `contractStatus !== "renewal_wait"` | Tc11 | Tc23 |
| 24 | `active.some(a => a.orgUnitId === orgUnitId)` | Tc12 | Tc1, Tc2, Tc13..Tc18, Tc23, Tc24 |
| 26 | `data.mode === "TRANSFER"` | Tc2, Tc13 | Tc1, Tc14..Tc18, Tc23, Tc24 |
| 27 | `!active.some(a => a.orgUnitId === data.sourceOrgUnitId)` | Tc13 | Tc2 |
| 29a | `employee.workStatus !== "pending"` | Tc14 | Tc1, Tc15..Tc18, Tc23, Tc24 |
| 29b | `active.length > 0` | Tc24 | Tc1, Tc15..Tc18, Tc23 |
| 31 | `data.startedOn < unit.establishedOn` | Tc15 | Tc1, Tc2, Tc16..Tc18, Tc23 |
| 33 | `data.startedOn > employee.contractExpiredOn` | Tc16 | Tc1, Tc2, Tc17, Tc18, Tc23 |
| 35 | `isLeaderPosition(data.positionTitle)` | Tc17, Tc18 | Tc1, Tc2, Tc23 |
| 37 | `hasLeader` | Tc17 | Tc18 |
| 39 | `data.mode === "TRANSFER"` | Tc2 | Tc1, Tc18, Tc23 |

| Mã ca (bổ sung C3) | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc19 | start → 1 → 2a → 3 → end | `orgUnitId = "u-404"` (không tồn tại) | Lỗi "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" | Đúng như mong đợi |
| Tc20 | start → 1 → 2a → 2b → 4 → 5 → 7 → 8a → 9 → end | `Khoa CNTT`, `mode="TRANSFER"`, `source="u-404"` (không tồn tại) | Lỗi "Vui lòng chọn đơn vị nguồn để điều chuyển" | Đúng như mong đợi |
| Tc21 | start → 1 → 2a → 2b → 4 → 12a → 12b → 13 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026010`, `startedOn=""` | Lỗi "Vui lòng nhập đầy đủ thông tin" | Đúng như mong đợi |
| Tc22 | start → 1 → 2a → 2b → 4 → 12a → 12b → 14 → 16 → 18 → 19a → 20 → end | `Khoa CNTT`, `mode="PENDING"`, `CB999999` (không tồn tại), `"2027-05-20"` | Lỗi "Nhân sự đã thôi việc, không thể bổ nhiệm" | Đúng như mong đợi |
| Tc23 | start → 1 → 2a → 2b → 4 → 12a → 12b → 14 → 16 → 18 → 19a → 19b → 21a → 21b → 23 → 24 → 26 → 29a → 29b → 31 → 33 → 35 → 39 → 41,42,43 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026012` (HĐ `renewal_wait`), `"2026-10-20"` | "Bổ nhiệm thành công" | Đúng như mong đợi |
| Tc24 | start → 1 → 2a → 2b → 4 → 12a → 12b → 14 → 16 → 18 → 19a → 19b → 21a → 23 → 24 → 26 → 29a → 29b → 30 → end | `Khoa CNTT`, `mode="PENDING"`, `CB2026013` (`pending` nhưng còn phân công mở ở `Phòng Thiết bị`), `"2027-05-20"` | Lỗi "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" | Đúng như mong đợi |

*(Kết hợp với 18 ca `Tc1 … Tc18` ở mục c và d.)*

*Kết luận C3:* bộ 24 ca **{Tc1 … Tc24}** phủ 50/50 giá trị điều kiện con, đạt **C3 = 100%**.

**f) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* tách mỗi câu lệnh thành 1 đỉnh (44 đỉnh) và thêm đỉnh `1` làm `def` của 3 tham số `orgUnitId`, `data`, `userId`, nên đỉnh `2 … 44` tương ứng câu `1 … 43` ở mục a. Các đỉnh `if` là đỉnh `Null` (`def = {}`, `c-use = {}`), biến điều kiện đặt ở `p-use` trên cạnh ra; đỉnh kết thúc là 15 đỉnh `throw` (`4, 7, 10, 12, 14, 16, 18, 21, 23, 26, 29, 31, 33, 35, 39`) và đỉnh `44` (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `orgUnitId`, `data`, `userId` – def tham số |
| 2 | `const unit = await db.findOrgUnit(orgUnitId)` (câu 1) |
| 3 | `if (!unit \|\| unit.status !== "active")` (câu 2) |
| 4 | `throw new Error("Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm")` (câu 3) |
| 5 | `if (data.mode === "TRANSFER")` (câu 4) |
| 6 | `if (!data.sourceOrgUnitId)` (câu 5) |
| 7 | `throw new Error("Vui lòng chọn đơn vị nguồn để điều chuyển")` (câu 6) |
| 8 | `const srcUnit = await db.findOrgUnit(data.sourceOrgUnitId)` (câu 7) |
| 9 | `if (!srcUnit \|\| srcUnit.status !== "active")` (câu 8) |
| 10 | `throw new Error("Vui lòng chọn đơn vị nguồn để điều chuyển")` (câu 9) |
| 11 | `if (data.sourceOrgUnitId === orgUnitId)` (câu 10) |
| 12 | `throw new Error("Đơn vị nguồn không được trùng đơn vị đích")` (câu 11) |
| 13 | `if (!data.employeeId \|\| !data.startedOn)` (câu 12) |
| 14 | `throw new Error("Vui lòng nhập đầy đủ thông tin")` (câu 13) |
| 15 | `if (!isValidDate(data.startedOn))` (câu 14) |
| 16 | `throw new Error("Ngày bắt đầu không hợp lệ")` (câu 15) |
| 17 | `if (data.startedOn < db.today())` (câu 16) |
| 18 | `throw new Error("Ngày bắt đầu không được ở trong quá khứ")` (câu 17) |
| 19 | `const employee = await db.findEmployeeById(data.employeeId)` (câu 18) |
| 20 | `if (!employee \|\| employee.workStatus === "terminated")` (câu 19) |
| 21 | `throw new Error("Nhân sự đã thôi việc, không thể bổ nhiệm")` (câu 20) |
| 22 | `if (employee.contractStatus !== "valid" && employee.contractStatus !== "renewal_wait")` (câu 21) |
| 23 | `throw new Error("Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm")` (câu 22) |
| 24 | `const active = await db.findActiveAssignments(data.employeeId)` (câu 23) |
| 25 | `if (active.some((a) => a.orgUnitId === orgUnitId))` (câu 24) |
| 26 | `throw new Error("Nhân sự đã được bổ nhiệm tại đơn vị này")` (câu 25) |
| 27 | `if (data.mode === "TRANSFER")` (câu 26) |
| 28 | `if (!active.some((a) => a.orgUnitId === data.sourceOrgUnitId))` (câu 27) |
| 29 | `throw new Error("Nhân sự không đang công tác tại đơn vị nguồn đã chọn")` (câu 28) |
| 30 | `else if (employee.workStatus !== "pending" \|\| active.length > 0)` (câu 29) |
| 31 | `throw new Error("Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển")` (câu 30) |
| 32 | `if (data.startedOn < unit.establishedOn)` (câu 31) |
| 33 | `throw new Error("Ngày bắt đầu không được trước ngày thành lập đơn vị")` (câu 32) |
| 34 | `if (data.startedOn > employee.contractExpiredOn)` (câu 33) |
| 35 | `throw new Error("Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự")` (câu 34) |
| 36 | `if (isLeaderPosition(data.positionTitle))` (câu 35) |
| 37 | `const hasLeader = await db.hasActiveLeader(orgUnitId, data.positionTitle)` (câu 36) |
| 38 | `if (hasLeader)` (câu 37) |
| 39 | `throw new Error("Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới")` (câu 38) |
| 40 | `if (data.mode === "TRANSFER")` (câu 39) |
| 41 | `await db.endAssignment(data.employeeId, data.sourceOrgUnitId, data.startedOn)` (câu 40) |
| 42 | `const created = await db.insertAssignment(orgUnitId, data, userId)` (câu 41) |
| 43 | `await db.updateEmployeeUnit(data.employeeId, orgUnitId, data.positionTitle, "working")` (câu 42) |
| 44 | `return { id: created.id, message: "Bổ nhiệm thành công" }` (câu 43) |

```mermaid
flowchart TD
    n1["1: orgUnitId, data, userId"] --> n2["2: unit = findOrgUnit(orgUnitId)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!unit || !active"| n4(["4: throw"])
    n3 -->|"unit && active"| n5{"5: Null"}
    n5 -->|"TRANSFER"| n6{"6: Null"}
    n6 -->|"!sourceOrgUnitId"| n7(["7: throw"])
    n6 -->|"sourceOrgUnitId"| n8["8: srcUnit = findOrgUnit(source)"]
    n8 --> n9{"9: Null"}
    n9 -->|"!srcUnit || !active"| n10(["10: throw"])
    n9 -->|"srcUnit && active"| n11{"11: Null"}
    n11 -->|"source === orgUnitId"| n12(["12: throw"])
    n11 -->|"source !== orgUnitId"| n13{"13: Null"}
    n5 -->|"PENDING"| n13
    n13 -->|"!employeeId || !startedOn"| n14(["14: throw"])
    n13 -->|"employeeId && startedOn"| n15{"15: Null"}
    n15 -->|"!isValidDate"| n16(["16: throw"])
    n15 -->|"isValidDate"| n17{"17: Null"}
    n17 -->|"startedOn < today"| n18(["18: throw"])
    n17 -->|"startedOn >= today"| n19["19: employee = findEmployeeById(employeeId)"]
    n19 --> n20{"20: Null"}
    n20 -->|"!employee || terminated"| n21(["21: throw"])
    n20 -->|"employee && !terminated"| n22{"22: Null"}
    n22 -->|"!= valid && != renewal_wait"| n23(["23: throw"])
    n22 -->|"valid || renewal_wait"| n24["24: active = findActiveAssignments(employeeId)"]
    n24 --> n25{"25: Null"}
    n25 -->|"active.some(orgUnitId)"| n26(["26: throw"])
    n25 -->|"!active.some(orgUnitId)"| n27{"27: Null"}
    n27 -->|"TRANSFER"| n28{"28: Null"}
    n28 -->|"!active.some(source)"| n29(["29: throw"])
    n28 -->|"active.some(source)"| n32{"32: Null"}
    n27 -->|"PENDING"| n30{"30: Null"}
    n30 -->|"!pending || active>0"| n31(["31: throw"])
    n30 -->|"pending && active==0"| n32
    n32 -->|"startedOn < establishedOn"| n33(["33: throw"])
    n32 -->|"startedOn >= establishedOn"| n34{"34: Null"}
    n34 -->|"startedOn > contractExpiredOn"| n35(["35: throw"])
    n34 -->|"startedOn <= contractExpiredOn"| n36{"36: Null"}
    n36 -->|"isLeaderPosition"| n37["37: hasLeader = hasActiveLeader(...)"]
    n37 --> n38{"38: Null"}
    n38 -->|"hasLeader"| n39(["39: throw"])
    n38 -->|"!hasLeader"| n40{"40: Null"}
    n36 -->|"!isLeaderPosition"| n40
    n40 -->|"TRANSFER"| n41["41: endAssignment(...)"]
    n41 --> n42["42: created = insertAssignment(...)"]
    n40 -->|"PENDING"| n42
    n42 --> n43["43: updateEmployeeUnit(...)"]
    n43 --> n44(["44: return"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {orgUnitId, data, userId} | {} |
| 2 | {unit} | {orgUnitId} |
| 8 | {srcUnit} | {data} |
| 19 / 24 | {employee} / {active} | {data} |
| 37 | {hasLeader} | {orgUnitId, data} |
| 41 | {} | {data} |
| 42 | {created} | {orgUnitId, data, userId} |
| 43 | {} | {data, orgUnitId} |
| 44 | {} | {created} |
| Các đỉnh còn lại (Null / throw) | {} | {} |

*Bảng 2 – điều kiện và p-use của các cạnh:*

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (1, 2), (2, 3), (8, 9), (19, 20), (24, 25), (37, 38), (41, 42), (42, 43), (43, 44) | `True` | {} |
| (3, 4) / (3, 5) | `!unit \|\| unit.status !== "active"` / `~(!unit \|\| unit.status !== "active")` | {unit} |
| (5, 6) / (5, 13) | `data.mode === "TRANSFER"` / `~(data.mode === "TRANSFER")` | {data} |
| (6, 7) / (6, 8) | `!data.sourceOrgUnitId` / `~(!data.sourceOrgUnitId)` | {data} |
| (9, 10) / (9, 11) | `!srcUnit \|\| srcUnit.status !== "active"` / `~(!srcUnit \|\| srcUnit.status !== "active")` | {srcUnit} |
| (11, 12) / (11, 13) | `data.sourceOrgUnitId === orgUnitId` / `~(data.sourceOrgUnitId === orgUnitId)` | {data, orgUnitId} |
| (13, 14) / (13, 15) | `!data.employeeId \|\| !data.startedOn` / `~(!data.employeeId \|\| !data.startedOn)` | {data} |
| (15, 16) / (15, 17) | `!isValidDate(data.startedOn)` / `~(!isValidDate(data.startedOn))` | {data} |
| (17, 18) / (17, 19) | `data.startedOn < db.today()` / `~(data.startedOn < db.today())` | {data} |
| (20, 21) / (20, 22) | `!employee \|\| employee.workStatus === "terminated"` / `~(!employee \|\| employee.workStatus === "terminated")` | {employee} |
| (22, 23) / (22, 24) | `contractStatus !== "valid" && contractStatus !== "renewal_wait"` / `~(...)` | {employee} |
| (25, 26) / (25, 27) | `active.some(a => a.orgUnitId === orgUnitId)` / `~(active.some(a => a.orgUnitId === orgUnitId))` | {active, orgUnitId} |
| (27, 28) / (27, 30) | `data.mode === "TRANSFER"` / `~(data.mode === "TRANSFER")` | {data} |
| (28, 29) / (28, 32) | `!active.some(a => a.orgUnitId === data.sourceOrgUnitId)` / `~(...)` | {active, data} |
| (30, 31) / (30, 32) | `employee.workStatus !== "pending" \|\| active.length > 0` / `~(...)` | {employee, active} |
| (32, 33) / (32, 34) | `data.startedOn < unit.establishedOn` / `~(data.startedOn < unit.establishedOn)` | {data, unit} |
| (34, 35) / (34, 36) | `data.startedOn > employee.contractExpiredOn` / `~(data.startedOn > employee.contractExpiredOn)` | {data, employee} |
| (36, 37) / (36, 40) | `isLeaderPosition(data.positionTitle)` / `~(isLeaderPosition(data.positionTitle))` | {data} |
| (38, 39) / (38, 40) | `hasLeader` / `~hasLeader` | {hasLeader} |
| (40, 41) / (40, 42) | `data.mode === "TRANSFER"` / `~(data.mode === "TRANSFER")` | {data} |

*Các biến:* hàm có **9 biến** – `orgUnitId`, `data`, `userId` (1), `unit` (2), `srcUnit` (8), `employee` (19), `active` (24), `hasLeader` (37), `created` (42).

*Các cặp def – use và du-path khả thi theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | data | 1 | c-use đỉnh 8 | 1-2-3-5-6-8 |
| 2 | data | 1 | c-use đỉnh 19 | 1-2-3-5-6-8-9-11-13-15-17-19<br>1-2-3-5-13-15-17-19 |
| 3 | data | 1 | c-use đỉnh 24 | 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24<br>1-2-3-5-13-15-17-19-20-22-24 |
| 4 | data | 1 | c-use đỉnh 37 | 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34-36-37<br>1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-34-36-37 |
| 5 | data | 1 | c-use đỉnh 41 | 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34-36-37-38-40-41<br>1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34-36-40-41 |
| 6 | data | 1 | c-use đỉnh 42 | 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34-36-37-38-40-41-42<br>1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34-36-40-41-42<br>1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-34-36-37-38-40-42<br>1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-34-36-40-42 |
| 7 | data | 1 | c-use đỉnh 43 | 1-..-28-32-34-36-37-38-40-41-42-43<br>1-..-28-32-34-36-40-41-42-43<br>1-..-30-32-34-36-37-38-40-42-43<br>1-..-30-32-34-36-40-42-43 |
| 8 | data | 1 | p-use (5,6) / (5,13) | 1-2-3-5-6<br>1-2-3-5-13 |
| 9 | data | 1 | p-use (6,7) / (6,8) | 1-2-3-5-6-7<br>1-2-3-5-6-8 |
| 10 | data | 1 | p-use (11,12) / (11,13) | 1-2-3-5-6-8-9-11-12<br>1-2-3-5-6-8-9-11-13 |
| 11 | data | 1 | p-use (13,14) / (13,15) | 1-2-3-5-6-8-9-11-13-14<br>1-2-3-5-13-14<br>1-2-3-5-6-8-9-11-13-15<br>1-2-3-5-13-15 |
| 12 | data | 1 | p-use (15,16) / (15,17) | 1-2-3-5-6-8-9-11-13-15-16<br>1-2-3-5-13-15-16<br>1-2-3-5-6-8-9-11-13-15-17<br>1-2-3-5-13-15-17 |
| 13 | data | 1 | p-use (17,18) / (17,19) | 1-2-3-5-6-8-9-11-13-15-17-18<br>1-2-3-5-13-15-17-18<br>1-2-3-5-6-8-9-11-13-15-17-19<br>1-2-3-5-13-15-17-19 |
| 14 | data | 1 | p-use (27,28) / (27,30) | 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28<br>1-2-3-5-13-15-17-19-20-22-24-25-27-30 |
| 15 | data | 1 | p-use (28,29) / (28,32) | 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-29<br>1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32 |
| 16 | data | 1 | p-use (32,33) / (32,34) | 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-33<br>1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-33<br>1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34<br>1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-34 |
| 17 | data | 1 | p-use (34,35) / (34,36) | 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34-35<br>1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-34-35<br>1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34-36<br>1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-34-36 |
| 18 | data | 1 | p-use (36,37) / (36,40) | 1-..-28-32-34-36-37<br>1-..-30-32-34-36-37<br>1-..-28-32-34-36-40<br>1-..-30-32-34-36-40 |
| 19 | data | 1 | p-use (40,41) / (40,42) | 1-..-28-32-34-36-37-38-40-41<br>1-..-28-32-34-36-40-41<br>1-..-30-32-34-36-37-38-40-42<br>1-..-30-32-34-36-40-42 |
| 20 | orgUnitId | 1 | c-use đỉnh 2 | 1-2 |
| 21 | orgUnitId | 1 | c-use đỉnh 37 | 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34-36-37<br>1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-34-36-37 |
| 22 | orgUnitId | 1 | c-use đỉnh 42 | 1-..-28-32-34-36-37-38-40-41-42<br>1-..-28-32-34-36-40-41-42<br>1-..-30-32-34-36-37-38-40-42<br>1-..-30-32-34-36-40-42 |
| 23 | orgUnitId | 1 | c-use đỉnh 43 | 1-..-28-32-34-36-37-38-40-41-42-43<br>1-..-28-32-34-36-40-41-42-43<br>1-..-30-32-34-36-37-38-40-42-43<br>1-..-30-32-34-36-40-42-43 |
| 24 | orgUnitId | 1 | p-use (11,12) / (11,13) | 1-2-3-5-6-8-9-11-12<br>1-2-3-5-6-8-9-11-13 |
| 25 | orgUnitId | 1 | p-use (25,26) / (25,27) | 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-26<br>1-2-3-5-13-15-17-19-20-22-24-25-26<br>1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27<br>1-2-3-5-13-15-17-19-20-22-24-25-27 |
| 26 | userId | 1 | c-use đỉnh 42 | 1-..-28-32-34-36-37-38-40-41-42<br>1-..-28-32-34-36-40-41-42<br>1-..-30-32-34-36-37-38-40-42<br>1-..-30-32-34-36-40-42 |
| 27 | unit | 2 | p-use (3,4) / (3,5) | 2-3-4<br>2-3-5 |
| 28 | unit | 2 | p-use (32,33) / (32,34) | 2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-33<br>2-3-5-13-15-17-19-20-22-24-25-27-30-32-33<br>2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34<br>2-3-5-13-15-17-19-20-22-24-25-27-30-32-34 |
| 29 | srcUnit | 8 | p-use (9,10) / (9,11) | 8-9-10<br>8-9-11 |
| 30 | employee | 19 | p-use (20,21) / (20,22) | 19-20-21<br>19-20-22 |
| 31 | employee | 19 | p-use (22,23) / (22,24) | 19-20-22-23<br>19-20-22-24 |
| 32 | employee | 19 | p-use (30,31) / (30,32) | 19-20-22-24-25-27-30-31<br>19-20-22-24-25-27-30-32 |
| 33 | employee | 19 | p-use (34,35) / (34,36) | 19-20-22-24-25-27-28-32-34-35<br>19-20-22-24-25-27-30-32-34-35<br>19-20-22-24-25-27-28-32-34-36<br>19-20-22-24-25-27-30-32-34-36 |
| 34 | active | 24 | p-use (25,26) / (25,27) | 24-25-26<br>24-25-27 |
| 35 | active | 24 | p-use (28,29) / (28,32) | 24-25-27-28-29<br>24-25-27-28-32 |
| 36 | active | 24 | p-use (30,31) / (30,32) | 24-25-27-30-31<br>24-25-27-30-32 |
| 37 | hasLeader | 37 | p-use (38,39) / (38,40) | 37-38-39<br>37-38-40 |
| 38 | created | 42 | c-use đỉnh 44 | 42-43-44 |

*Complete-path thực thi được* (25 đường từ đỉnh `1` tới các đỉnh kết thúc: `P1 … P18` ứng với `Tc1 … Tc18`, cộng thêm `P19 … P25` phủ các `du-path` nhánh `TRANSFER`):
- **P1** = 1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-34-36-40-42-43-44 (Bổ nhiệm chờ xét không chức vụ trưởng)
- **P2** = 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34-36-40-41-42-43-44 (Điều chuyển hợp lệ không chức vụ trưởng)
- **P3** = 1-2-3-4 (Đơn vị đích ngừng hoạt động / không tồn tại)
- **P4** = 1-2-3-5-6-7 (Chưa chọn đơn vị nguồn)
- **P5** = 1-2-3-5-6-8-9-10 (Đơn vị nguồn ngừng hoạt động / không tồn tại)
- **P6** = 1-2-3-5-6-8-9-11-12 (Đơn vị nguồn trùng đơn vị đích)
- **P7** = 1-2-3-5-13-14 (Chờ xét: thiếu mã nhân sự hoặc ngày bắt đầu)
- **P8** = 1-2-3-5-13-15-16 (Chờ xét: ngày bắt đầu sai định dạng)
- **P9** = 1-2-3-5-13-15-17-18 (Chờ xét: ngày bắt đầu ở quá khứ)
- **P10** = 1-2-3-5-13-15-17-19-20-21 (Nhân sự không tồn tại / đã thôi việc)
- **P11** = 1-2-3-5-13-15-17-19-20-22-23 (Hợp đồng không hợp lệ)
- **P12** = 1-2-3-5-13-15-17-19-20-22-24-25-26 (Chờ xét: đã bổ nhiệm tại đơn vị này)
- **P13** = 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-29 (Không công tác tại đơn vị nguồn)
- **P14** = 1-2-3-5-13-15-17-19-20-22-24-25-27-30-31 (Đang công tác đơn vị khác khi chọn chế độ chờ xét)
- **P15** = 1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-33 (Chờ xét: ngày bắt đầu trước ngày thành lập đơn vị)
- **P16** = 1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-34-35 (Chờ xét: ngày bắt đầu sau ngày hết hạn hợp đồng)
- **P17** = 1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-34-36-37-38-39 (Đơn vị đã có người giữ chức vụ trưởng)
- **P18** = 1-2-3-5-13-15-17-19-20-22-24-25-27-30-32-34-36-37-38-40-42-43-44 (Bổ nhiệm chờ xét chức vụ trưởng hợp lệ)
- **P19** = 1-2-3-5-6-8-9-11-13-14 (Điều chuyển: thiếu mã nhân sự hoặc ngày bắt đầu)
- **P20** = 1-2-3-5-6-8-9-11-13-15-16 (Điều chuyển: ngày bắt đầu sai định dạng)
- **P21** = 1-2-3-5-6-8-9-11-13-15-17-18 (Điều chuyển: ngày bắt đầu ở quá khứ)
- **P22** = 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-26 (Điều chuyển: nhân sự đã bổ nhiệm tại đơn vị đích)
- **P23** = 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-33 (Điều chuyển: ngày bắt đầu trước ngày thành lập đơn vị)
- **P24** = 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34-35 (Điều chuyển: ngày bắt đầu sau ngày hết hạn hợp đồng)
- **P25** = 1-2-3-5-6-8-9-11-13-15-17-19-20-22-24-25-27-28-32-34-36-37-38-40-41-42-43-44 (Điều chuyển chức vụ trưởng hợp lệ)

*(Mọi biến đều chỉ `def` một lần nên tất cả `du-path` đều `def-clear`; không có bất thường dòng dữ liệu.)*

*Xét từng biến – đạt độ đo nào, vì sao:* các đường nhánh `TRANSFER` (`P19 … P25`) là phần bắt buộc bổ sung cho **All-du-paths** vì `PENDING` và `TRANSFER` tạo hai nhánh song song đi từ đầu hàm tới các `use` ở cuối hàm.

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `orgUnitId` | {P1}: đi qua `1-2` tới `c-use` đầu tiên tại 2. | {P18}: `P18` đi qua đủ cả 4 đỉnh `c-use` (2, 37, 42, 43). | {P2, P6, P12}: `P6` phủ `(11,12)`, `P2` phủ `(11,13)` và `(25,27)`, `P12` phủ `(25,26)`. | {P1, P2, P6, P12, P18, P22, P25}: cần thêm `P1`, `P22`, `P25` để phủ đủ cặp `du-path` đi qua hai nhánh `PENDING`/`TRANSFER` và có/không chức vụ trưởng tới `25, 37, 42, 43`. |
| `data` | {P1}: đi qua `1-..-19` tới `c-use` của `data`. | {P2, P17}: `P2` qua 8, 19, 24, 41, 42, 43 (nhánh `TRANSFER`); `P17` qua đỉnh `c-use` còn lại là 37. | {P2, P4, P6, P7, P8, P9, P13, P15, P16, P18}: `P4..P16` phủ các cạnh thoát tại 6, 11, 13, 15, 17, 28, 32, 34; `P2` và `P18` phủ các cạnh đi tiếp (`(5,6)`, `(27,28)`, `(36,37)`, `(40,41)` và `(36,40)`, `(40,42)`). | {P1, P2, P4, P6, P7, P8, P9, P13, P15, P16, P18..P21, P23..P25}: `P1` phủ nhánh `PENDING` thường tới 42/43; `P19..P21, P23..P25` bổ sung các `du-path` nhánh `TRANSFER` qua 13, 15, 17, 32, 34 và `TRANSFER + trưởng` tới 37, 41, 42, 43. |
| `userId` | {P1}: đi thẳng tới đỉnh `c-use` duy nhất là 42. | {P1}: chỉ có 1 đỉnh `c-use` tại 42 nên 1 đường tới 42 là đủ. | không áp dụng – không xuất hiện trong `p-use`. | {P1, P2, P18, P25}: từ 1 tới đỉnh 42 có 4 `du-path` khả thi phân biệt theo 2×2 tổ hợp (`PENDING`/`TRANSFER` × không/có trưởng). |
| `unit` | {P1}: qua `2-3-5` tới nhánh đi tiếp. | không áp dụng – chỉ dùng trong điều kiện `p-use` tại 3, 32. | {P1, P3, P15}: `P3` phủ `(3,4)`, `P15` phủ `(32,33)`, `P1` phủ `(3,5)` và `(32,34)`. | {P1, P2, P3, P15, P23}: từ 2 tới `(32,33)/(32,34)` tách qua nhánh `PENDING` (`P15/P1`) và nhánh `TRANSFER` (`P23/P2`). |
| `srcUnit` | {P2}: qua `8-9-11` trong nhánh `TRANSFER`. | không áp dụng – chỉ kiểm tra ở `p-use` tại 9. | {P2, P5}: `P5` phủ `(9,10)` (`!srcUnit`), `P2` phủ `(9,11)` (`srcUnit && active`). | {P2, P5}: có đúng 2 `du-path` đơn `8-9-10` và `8-9-11`. |
| `employee` | {P1}: qua `19-20-22` tới nhánh hợp đồng. | không áp dụng – chỉ dùng trong `p-use` tại 20, 22, 30, 34. | {P1, P10, P11, P14, P16}: `P10, P11, P14, P16` lần lượt phủ cạnh thoát tại 20, 22, 30, 34; `P1` phủ các cạnh đi tiếp. | {P1, P2, P10, P11, P14, P16, P24}: thêm `P2` và `P24` để phủ `du-path` từ 19 tới `(34,36)` và `(34,35)` đi qua nhánh `TRANSFER`. |
| `active` | {P1}: qua `24-25-27` tới rẽ nhánh chế độ. | không áp dụng – chỉ kiểm tra ở `p-use` tại 25, 28, 30. | {P1, P2, P12, P13, P14}: `P12` phủ `(25,26)`, `P13` phủ `(28,29)`, `P14` phủ `(30,31)`, `P1` phủ `(25,27)` và `(30,32)`, `P2` phủ `(28,32)`. | {P1, P2, P12, P13, P14}: mỗi cặp `def–use` của `active` chỉ có 1 `du-path` đơn. |
| `hasLeader` | {P18}: qua `37-38-40` khi bổ nhiệm chức vụ trưởng. | không áp dụng – chỉ kiểm tra ở `p-use` tại 38. | {P17, P18}: `P17` phủ `(38,39)` (`hasLeader`), `P18` phủ `(38,40)` (`!hasLeader`). | {P17, P18}: có đúng 2 `du-path` đơn `37-38-39` và `37-38-40`. |
| `created` | {P1}: qua `42-43-44`. | {P1}: `P1` đi tới đỉnh `c-use` duy nhất là 44. | không áp dụng – không xuất hiện trong `p-use`. | {P1}: chỉ có 1 `du-path` đơn `42-43-44`. |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:* lấy hội điều kiện các cạnh dọc theo `P1 … P25`, rút gọn theo quy tắc De Morgan sang dạng khẳng định và giải chọn đầu vào mẫu tương ứng.

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `unit && unit.status === "active" && data.mode !== "TRANSFER" && data.employeeId && data.startedOn && isValidDate(data.startedOn) && data.startedOn >= today && employee && workStatus !== "terminated" && (contractStatus === "valid" \|\| contractStatus === "renewal_wait") && !active.some(orgUnitId) && workStatus === "pending" && active.length === 0 && startedOn >= establishedOn && startedOn <= contractExpiredOn && !isLeaderPosition(positionTitle)` | `Khoa CNTT`, `PENDING`, `CB2026010`, `"Không chức vụ"`, `"2027-05-20"` |
| P2 | `unit && unit.status === "active" && data.mode === "TRANSFER" && sourceOrgUnitId && srcUnit && srcUnit.status === "active" && sourceOrgUnitId !== orgUnitId && employeeId && startedOn && isValidDate(startedOn) && startedOn >= today && employee && workStatus !== "terminated" && (valid \|\| renewal_wait) && !active.some(orgUnitId) && active.some(sourceOrgUnitId) && startedOn >= establishedOn && startedOn <= contractExpiredOn && !isLeaderPosition(positionTitle)` | `Khoa CNTT`, `TRANSFER`, `source="Phòng Thiết bị"`, `CB2026011`, `"Giảng viên"`, `"2026-10-15"` |
| P3 | `!unit \|\| unit.status !== "active"` | `Trung tâm Tin học` (`dissolved`) |
| P4 | `unit && unit.status === "active" && data.mode === "TRANSFER" && !sourceOrgUnitId` | `Khoa CNTT`, `TRANSFER`, `source=""` |
| P5 | `... && data.mode === "TRANSFER" && sourceOrgUnitId && (!srcUnit \|\| srcUnit.status !== "active")` | `Khoa CNTT`, `TRANSFER`, `source="Trung tâm Tin học"` |
| P6 | `... && srcUnit && srcUnit.status === "active" && sourceOrgUnitId === orgUnitId` | `Khoa CNTT`, `TRANSFER`, `source="Khoa CNTT"` |
| P7 | `unit && active && mode !== "TRANSFER" && (!data.employeeId \|\| !data.startedOn)` | `Khoa CNTT`, `PENDING`, `employeeId=""` |
| P8 | `... && employeeId && startedOn && !isValidDate(startedOn)` | `Khoa CNTT`, `PENDING`, `CB2026010`, `"2026-11-31"` |
| P9 | `... && isValidDate(startedOn) && startedOn < today` | `Khoa CNTT`, `PENDING`, `CB2026010`, `"2026-10-08"` |
| P10 | `... && startedOn >= today && (!employee \|\| workStatus === "terminated")` | `Khoa CNTT`, `PENDING`, `CB2025108` (`terminated`) |
| P11 | `... && employee && workStatus !== "terminated" && contractStatus !== "valid" && contractStatus !== "renewal_wait"` | `Khoa CNTT`, `PENDING`, `CB2026015` (`no_contract`) |
| P12 | `... && (valid \|\| renewal_wait) && active.some(orgUnitId)` | `Khoa CNTT`, `PENDING`, `CB2026001` |
| P13 | `... (nhánh TRANSFER) && !active.some(orgUnitId) && !active.some(sourceOrgUnitId)` | `Khoa CNTT`, `TRANSFER`, `source="Khoa Cơ khí"`, `CB2026011` |
| P14 | `... (nhánh PENDING) && !active.some(orgUnitId) && (workStatus !== "pending" \|\| active.length > 0)` | `Khoa CNTT`, `PENDING`, `CB2026011` |
| P15 | `... && workStatus === "pending" && active.length === 0 && startedOn < establishedOn` | `Đơn vị mới`, `PENDING`, `CB2026010`, `"2026-10-14"` |
| P16 | `... && startedOn >= establishedOn && startedOn > contractExpiredOn` | `Khoa CNTT`, `PENDING`, `CB2026010`, `"2028-01-01"` |
| P17 | `... && startedOn <= contractExpiredOn && isLeaderPosition(positionTitle) && hasLeader` | `Khoa Cơ khí`, `PENDING`, `CB2026010`, `"Trưởng khoa"` |
| P18 | `... && startedOn <= contractExpiredOn && isLeaderPosition(positionTitle) && !hasLeader` | `Khoa CNTT`, `PENDING`, `CB2026010`, `"Trưởng khoa"` |
| P19 | `unit && active && mode === "TRANSFER" && srcActive && sourceOrgUnitId !== orgUnitId && (!data.employeeId \|\| !data.startedOn)` | `Khoa CNTT`, `TRANSFER`, `source="Phòng Thiết bị"`, `employeeId=""` |
| P20 | `... (nhánh TRANSFER hợp lệ nguồn) && employeeId && startedOn && !isValidDate(startedOn)` | `Khoa CNTT`, `TRANSFER`, `source="Phòng Thiết bị"`, `CB2026011`, `"2026-11-31"` |
| P21 | `... (nhánh TRANSFER hợp lệ nguồn) && isValidDate(startedOn) && startedOn < today` | `Khoa CNTT`, `TRANSFER`, `source="Phòng Thiết bị"`, `CB2026011`, `"2026-10-08"` |
| P22 | `... (nhánh TRANSFER) && (valid \|\| renewal_wait) && active.some(orgUnitId)` | `Khoa CNTT`, `TRANSFER`, `source="Phòng Thiết bị"`, `CB2026001`, `"2026-10-15"` |
| P23 | `... (nhánh TRANSFER) && active.some(sourceOrgUnitId) && startedOn < establishedOn` | `Đơn vị mới`, `TRANSFER`, `source="Phòng Thiết bị"`, `CB2026011`, `"2026-10-14"` |
| P24 | `... (nhánh TRANSFER) && startedOn >= establishedOn && startedOn > contractExpiredOn` | `Khoa CNTT`, `TRANSFER`, `source="Phòng Thiết bị"`, `CB2026011`, `"2028-01-01"` |
| P25 | `... (nhánh TRANSFER) && startedOn <= contractExpiredOn && isLeaderPosition(positionTitle) && !hasLeader` | `Khoa CNTT`, `TRANSFER`, `source="Phòng Thiết bị"`, `CB2026011`, `"Trưởng khoa"`, `"2026-10-15"` |

| Mã ca | Đường đi | Đầu vào chính | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
|---|---|---|---|---|---|
| DF1 | P1 | `Khoa CNTT`, `PENDING`, `CB2026010`, `"Không chức vụ"`, `"2027-05-20"` | "Bổ nhiệm thành công" | Đúng như mong đợi | All-defs `orgUnitId, data, userId, unit, employee, active, created`; All-c-uses `userId, created`; p-use (30,32), (36,40), (40,42) |
| DF2 | P2 | `Khoa CNTT`, `TRANSFER`, `Phòng Thiết bị`, `CB2026011`, `"Giảng viên"` | "Bổ nhiệm thành công", đóng phân công cũ | Đúng như mong đợi | All-defs `srcUnit`; c-use 41; p-use (5,6), (6,8), (9,11), (11,13), (27,28), (28,32), (40,41); du-path TRANSFER |
| DF3 | P3 | `Trung tâm Tin học` (`dissolved`) | Lỗi đơn vị ngừng hoạt động | Đúng như mong đợi | All-p-uses còn lại của `unit` (3,4) |
| DF4 | P4 | `Khoa CNTT`, `TRANSFER`, `source=""` | Lỗi "Vui lòng chọn đơn vị nguồn để điều chuyển" | Đúng như mong đợi | p-use (6,7) của `data` |
| DF5 | P5 | `Khoa CNTT`, `TRANSFER`, `source="Trung tâm Tin học"` | Lỗi "Vui lòng chọn đơn vị nguồn để điều chuyển" | Đúng như mong đợi | All-p-uses còn lại của `srcUnit` (9,10) |
| DF6 | P6 | `Khoa CNTT`, `TRANSFER`, `source="Khoa CNTT"` | Lỗi "Đơn vị nguồn không được trùng đơn vị đích" | Đúng như mong đợi | p-use (11,12) của `data, orgUnitId` |
| DF7 | P7 | `Khoa CNTT`, `PENDING`, `employeeId=""` | Lỗi "Vui lòng nhập đầy đủ thông tin" | Đúng như mong đợi | p-use (13,14) nhánh PENDING của `data` |
| DF8 | P8 | `Khoa CNTT`, `PENDING`, `CB2026010`, `"2026-11-31"` | Lỗi "Ngày bắt đầu không hợp lệ" | Đúng như mong đợi | p-use (15,16) nhánh PENDING của `data` |
| DF9 | P9 | `Khoa CNTT`, `PENDING`, `CB2026010`, `"2026-10-08"` | Lỗi "Ngày bắt đầu không được ở trong quá khứ" | Đúng như mong đợi | p-use (17,18) nhánh PENDING của `data` |
| DF10 | P10 | `Khoa CNTT`, `PENDING`, `CB2025108` (`terminated`) | Lỗi "Nhân sự đã thôi việc, không thể bổ nhiệm" | Đúng như mong đợi | p-use (20,21) của `employee` |
| DF11 | P11 | `Khoa CNTT`, `PENDING`, `CB2026015` (`no_contract`) | Lỗi trạng thái hợp đồng không hợp lệ | Đúng như mong đợi | p-use (22,23) của `employee` |
| DF12 | P12 | `Khoa CNTT`, `PENDING`, `CB2026001` | Lỗi "Nhân sự đã được bổ nhiệm tại đơn vị này" | Đúng như mong đợi | p-use (25,26) nhánh PENDING của `orgUnitId, active` |
| DF13 | P13 | `Khoa CNTT`, `TRANSFER`, `Khoa Cơ khí`, `CB2026011` | Lỗi không đang công tác tại đơn vị nguồn | Đúng như mong đợi | p-use (28,29) của `active, data` |
| DF14 | P14 | `Khoa CNTT`, `PENDING`, `CB2026011` | Lỗi phải chọn hình thức điều chuyển | Đúng như mong đợi | p-use (30,31) của `employee, active` |
| DF15 | P15 | `Đơn vị mới`, `PENDING`, `CB2026010`, `"2026-10-14"` | Lỗi trước ngày thành lập đơn vị | Đúng như mong đợi | p-use (32,33) nhánh PENDING của `unit, data` |
| DF16 | P16 | `Khoa CNTT`, `PENDING`, `CB2026010`, `"2028-01-01"` | Lỗi sau ngày hết hạn hợp đồng | Đúng như mong đợi | p-use (34,35) nhánh PENDING của `employee, data` |
| DF17 | P17 | `Khoa Cơ khí`, `PENDING`, `CB2026010`, `"Trưởng khoa"` | Lỗi đơn vị đã có người giữ chức vụ trưởng | Đúng như mong đợi | c-use 37 (`orgUnitId, data`); p-use (36,37), (38,39) của `hasLeader` |
| DF18 | P18 | `Khoa CNTT`, `PENDING`, `CB2026010`, `"Trưởng khoa"` | "Bổ nhiệm thành công", bổ nhiệm `Trưởng khoa` | Đúng như mong đợi | All-c-uses `orgUnitId` (đủ 2, 37, 42, 43); All-p-uses `hasLeader` (38,40); du-path PENDING+leader của `userId, data` |
| DF19 | P19 | `Khoa CNTT`, `TRANSFER`, `Phòng Thiết bị`, `employeeId=""` | Lỗi "Vui lòng nhập đầy đủ thông tin" | Đúng như mong đợi | du-path TRANSFER tại p-use (13,14) của `data` |
| DF20 | P20 | `Khoa CNTT`, `TRANSFER`, `Phòng Thiết bị`, `CB2026011`, `"2026-11-31"` | Lỗi "Ngày bắt đầu không hợp lệ" | Đúng như mong đợi | du-path TRANSFER tại p-use (15,16) của `data` |
| DF21 | P21 | `Khoa CNTT`, `TRANSFER`, `Phòng Thiết bị`, `CB2026011`, `"2026-10-08"` | Lỗi "Ngày bắt đầu không được ở trong quá khứ" | Đúng như mong đợi | du-path TRANSFER tại p-use (17,18) của `data` |
| DF22 | P22 | `Khoa CNTT`, `TRANSFER`, `Phòng Thiết bị`, `CB2026001` | Lỗi "Nhân sự đã được bổ nhiệm tại đơn vị này" | Đúng như mong đợi | du-path TRANSFER tại p-use (25,26) của `orgUnitId` |
| DF23 | P23 | `Đơn vị mới`, `TRANSFER`, `Phòng Thiết bị`, `CB2026011`, `"2026-10-14"` | Lỗi trước ngày thành lập đơn vị | Đúng như mong đợi | du-path TRANSFER tại p-use (32,33) của `unit, data` |
| DF24 | P24 | `Khoa CNTT`, `TRANSFER`, `Phòng Thiết bị`, `CB2026011`, `"2028-01-01"` | Lỗi sau ngày hết hạn hợp đồng | Đúng như mong đợi | du-path TRANSFER tại p-use (34,35) của `employee, data` |
| DF25 | P25 | `Khoa CNTT`, `TRANSFER`, `Phòng Thiết bị`, `CB2026011`, `"Trưởng khoa"`, `"2026-10-15"` | "Bổ nhiệm thành công", bổ nhiệm `Trưởng khoa` | Đúng như mong đợi | du-path TRANSFER+leader tới c-use 37, 41, 42, 43 của `data, orgUnitId, userId` |

*Kết luận dòng dữ liệu:* bộ 25 ca **{DF1 … DF25}** (`DF1 … DF18` trùng `Tc1 … Tc18`, cộng `DF19 … DF25`) đạt **All-du-paths** cho cả 9 biến, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

#### Kiểm thử đơn vị

*Đơn vị kiểm thử:* hàm `appointEmployee(orgUnitId, data, userId)`; mã kiểm thử nằm trong khối `describe("appointEmployee …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (chép từ mục a) phần hộp trắng UC 1.7, cùng 43 câu lệnh và đánh số; chỉ thêm `export` và khai báo kiểu)

```ts
export async function appointEmployee(orgUnitId: string, data: any, userId: string) {
  const unit = await db.findOrgUnit(orgUnitId);                                // 1
  if (!unit || unit.status !== "active")                                       // 2
    throw new Error("Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm"); // 3
  if (data.mode === "TRANSFER") {                                              // 4
    if (!data.sourceOrgUnitId)                                                 // 5
      throw new Error("Vui lòng chọn đơn vị nguồn để điều chuyển");            // 6
    const srcUnit = await db.findOrgUnit(data.sourceOrgUnitId);                // 7
    if (!srcUnit || srcUnit.status !== "active")                               // 8
      throw new Error("Vui lòng chọn đơn vị nguồn để điều chuyển");            // 9
    if (data.sourceOrgUnitId === orgUnitId)                                    // 10
      throw new Error("Đơn vị nguồn không được trùng đơn vị đích");            // 11
  }
  if (!data.employeeId || !data.startedOn)                                     // 12
    throw new Error("Vui lòng nhập đầy đủ thông tin");                         // 13
  if (!isValidDate(data.startedOn))                                            // 14
    throw new Error("Ngày bắt đầu không hợp lệ");                              // 15
  if (data.startedOn < db.today())                                             // 16
    throw new Error("Ngày bắt đầu không được ở trong quá khứ");                // 17
  const employee = await db.findEmployeeById(data.employeeId);                 // 18
  if (!employee || employee.workStatus === "terminated")                       // 19
    throw new Error("Nhân sự đã thôi việc, không thể bổ nhiệm");               // 20
  if (employee.contractStatus !== "valid" && employee.contractStatus !== "renewal_wait") // 21
    throw new Error("Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"); // 22
  const active = await db.findActiveAssignments(data.employeeId);              // 23
  if (active.some((a: any) => a.orgUnitId === orgUnitId))                           // 24
    throw new Error("Nhân sự đã được bổ nhiệm tại đơn vị này");                // 25
  if (data.mode === "TRANSFER") {                                              // 26
    if (!active.some((a: any) => a.orgUnitId === data.sourceOrgUnitId))             // 27
      throw new Error("Nhân sự không đang công tác tại đơn vị nguồn đã chọn"); // 28
  } else if (employee.workStatus !== "pending" || active.length > 0) {         // 29
    throw new Error("Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"); // 30
  }
  if (data.startedOn < unit.establishedOn)                                     // 31
    throw new Error("Ngày bắt đầu không được trước ngày thành lập đơn vị");    // 32
  if (data.startedOn > employee.contractExpiredOn)                             // 33
    throw new Error("Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự"); // 34
  if (isLeaderPosition(data.positionTitle)) {                                  // 35
    const hasLeader = await db.hasActiveLeader(orgUnitId, data.positionTitle); // 36
    if (hasLeader)                                                             // 37
      throw new Error("Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới"); // 38
  }
  if (data.mode === "TRANSFER")                                                // 39
    await db.endAssignment(data.employeeId, data.sourceOrgUnitId, data.startedOn); // 40
  const created = await db.insertAssignment(orgUnitId, data, userId);          // 41
  await db.updateEmployeeUnit(data.employeeId, orgUnitId, data.positionTitle, "working"); // 42
  return { id: created.id, message: "Bổ nhiệm thành công" };                   // 43
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm `orgUnitId`, `data` (`mode`, `sourceOrgUnitId`, `employeeId`, `positionTitle`, `startedOn`), `userId` và giá trị stub ở các câu:
- câu 1, 7 (`db.findOrgUnit`), 16 (`db.today()`, cố định `"2026-10-09"`), 18 (`db.findEmployeeById`);
- câu 23 (`db.findActiveAssignments`), 36 (`db.hasActiveLeader`), 41 (`db.insertAssignment`).

Hàm `givenAssignmentData()` dựng dữ liệu theo *Dữ liệu chung* của hộp đen UC 1.7:
- **Đơn vị:**
  - `KHOA_CNTT` (thành lập `2000-09-01`, chưa có Trưởng khoa), `KHOA_CO_KHI` (`2005-09-01`, đã có Trưởng khoa);
  - `PHONG_TB` – Phòng Thiết bị (`2010-01-01`), `DON_VI_MOI` (`2026-10-15`), `TT_TIN_HOC` – Trung tâm Tin học (giải thể); không có `u-404`.
- **Nhân sự:**
  - `CB2026010` (chờ xét, HĐ còn hiệu lực đến `2027-12-31`), `CB2026012` (chờ xét, HĐ chờ gia hạn đến `2026-10-31`);
  - `CB2026011` (đang công tác tại `PHONG_TB`), `CB2026013` (chờ xét nhưng còn bổ nhiệm mở ở `PHONG_TB`), `CB2026001` (đang công tác tại `KHOA_CNTT`);
  - `CB2026015` (chưa có hợp đồng), `CB2025108` (đã thôi việc); không có `CB999999`.

*Đầu ra của đơn vị* là `{ id, message: "Bổ nhiệm thành công" }` ở câu 43 hoặc lỗi `throw` ở 15 câu (`3, 6, 9, 11, 13, 15, 17, 20, 22, 25, 28, 30, 32, 34, 38`). Tác dụng phụ cần kiểm tra:
- `db.endAssignment` (câu 40, chỉ khi điều chuyển);
- `db.insertAssignment` (câu 41);
- `db.updateEmployeeUnit` (câu 42, cập nhật đơn vị, chức vụ và trạng thái `"working"`).

| Điểm quyết định | Đầu vào làm điều kiện Đúng | Đầu ra khi Đúng | Ca Đúng | Ca Sai |
| :--- | :--- | :--- | :--- | :--- |
| 2a `!unit` | Đơn vị đích `u-404` ⇒ stub → `undefined` | Câu 3: "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" | UT_19 | UT_01 |
| 2b `unit.status !== "active"` | Đơn vị đích `TT_TIN_HOC` (`dissolved`) | Câu 3 (như trên) | UT_03 | UT_01 |
| 4, 26, 39 `mode === "TRANSFER"` | Điều chuyển (Sai: Chờ xét) | Kiểm tra đơn vị nguồn (5–11), nguồn hiện tại (27), đóng bổ nhiệm cũ (40) | UT_02 | UT_01 |
| 5 `!data.sourceOrgUnitId` | Đơn vị nguồn `""` | Câu 6: "Vui lòng chọn đơn vị nguồn để điều chuyển" | UT_04 | UT_02 |
| 8a `!srcUnit` | Đơn vị nguồn `u-404` | Câu 9 (như câu 6) | UT_20 | UT_02 |
| 8b `srcUnit.status !== "active"` | Đơn vị nguồn `TT_TIN_HOC` | Câu 9 | UT_05 | UT_02 |
| 10 `sourceOrgUnitId === orgUnitId` | Nguồn = đích = `KHOA_CNTT` | Câu 11: "Đơn vị nguồn không được trùng đơn vị đích" | UT_06 | UT_02 |
| 12a `!data.employeeId` | Nhân sự `""` | Câu 13: "Vui lòng nhập đầy đủ thông tin" | UT_07 (Chờ xét), UT_25 (Điều chuyển) | UT_01, 02 |
| 12b `!data.startedOn` | Ngày bắt đầu `""` | Câu 13 | UT_21 | UT_01 |
| 14 `!isValidDate(startedOn)` | `2026-11-31` | Câu 15: "Ngày bắt đầu không hợp lệ" | UT_08, 26 | UT_01, 02 |
| 16 `startedOn < db.today()` | `2026-10-08` (stub `today` = `2026-10-09`) | Câu 17: "Ngày bắt đầu không được ở trong quá khứ" | UT_09, 27 | UT_01, 02 |
| 19a `!employee` | `CB999999` ⇒ stub → `undefined` | Câu 20: "Nhân sự đã thôi việc, không thể bổ nhiệm" | UT_22 | UT_01 |
| 19b `workStatus === "terminated"` | `CB2025108` | Câu 20 | UT_10 | UT_01 |
| 21a `contractStatus !== "valid"` | `CB2026015` (`no_contract`), `CB2026012` (`renewal_wait`) | Xét tiếp 21b | UT_11, 18, 23 | UT_01 |
| 21b `contractStatus !== "renewal_wait"` | `CB2026015` | Câu 22: "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm" | UT_11 | UT_18, 23 |
| 24 đã có bổ nhiệm mở ở đơn vị đích | `CB2026001` (đang ở `KHOA_CNTT`) | Câu 25: "Nhân sự đã được bổ nhiệm tại đơn vị này" | UT_12, 28 | UT_01, 02 |
| 27 không có bổ nhiệm mở ở nguồn | Nguồn `KHOA_CO_KHI`, `CB2026011` đang ở `PHONG_TB` | Câu 28: "Nhân sự không đang công tác tại đơn vị nguồn đã chọn" | UT_13 | UT_02 |
| 29a `workStatus !== "pending"` | Chờ xét với `CB2026011` (`working`) | Câu 30: "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" | UT_14 | UT_01 |
| 29b `active.length > 0` | `CB2026013` (chờ xét, còn bổ nhiệm mở) | Câu 30 | UT_24 | UT_01 |
| 31 `startedOn < unit.establishedOn` | Đích `DON_VI_MOI` (`2026-10-15`), ngày `2026-10-14` | Câu 32: "Ngày bắt đầu không được trước ngày thành lập đơn vị" | UT_15, 29 | UT_01, 02 |
| 33 `startedOn > contractExpiredOn` | `2028-01-01` (HĐ hết hạn `2027-12-31`) | Câu 34: "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự" | UT_16, 30 | UT_01, 02 |
| 35 `isLeaderPosition(positionTitle)` | Chức vụ `Trưởng khoa` | Tra trưởng đương nhiệm (câu 36, 37) | UT_17, 18, 31 | UT_01, 02 |
| 37 `hasLeader` | Đích `KHOA_CO_KHI` ⇒ stub → `true` | Câu 38: "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới" | UT_17 | UT_18, 31 |

**UT_UC1.7_k đi đường Tck** (k = 1…24; Tc1–Tc18 cũng là DF1–DF18). UT_UC1.7_25–31 đi đường DF19–DF25, là các du-path qua nhánh Điều chuyển. Vì vậy bộ 31 test giữ được **C1 = C2 = C3 = 100%** và **All-du-paths** như phần hộp trắng. UT_18 dùng dữ liệu TC_UC1.7_22 (nhân sự HĐ chờ gia hạn làm Trưởng khoa). Ở mức nhánh, ca này đi cùng đường với Tc18 (21 Sai, 35 Đúng, 37 Sai).

*Dữ liệu kiểm thử lấy từ đâu:*
- **Từ hộp đen (24/31 ca):** dùng *Bộ chuẩn* (`Khoa CNTT`, `Nhân sự chờ xét`, `CB2026010`, `Không chức vụ`, `20/05/2027`) và *Bộ chuẩn Điều chuyển* (`Phòng Thiết bị` → `Khoa CNTT`, `CB2026011`, `Giảng viên`, `15/10/2026`) của hộp đen. Mỗi ca lỗi thay giá trị theo đúng ca hộp đen ghi ở cột *Dữ liệu lấy từ ca hộp đen*.
- **Bổ sung từ hộp trắng (4 ca):**
  - UT_19, UT_20, UT_22 dùng mã đơn vị đích, mã đơn vị nguồn và mã nhân sự không có trong CSDL. Giao diện chỉ cho chọn từ danh sách, nên trường hợp này chỉ xảy ra khi gọi API trực tiếp.
  - UT_23 lấy nhân sự `CB2026012` của TC_UC1.7_22 nhưng giữ chức vụ `Không chức vụ` và ngày `20/10/2026` theo Tc23 của hộp trắng.
- **Ghép 2 ca hộp đen (6 ca):** UT_25–30 (DF19–DF24) lấy Bộ chuẩn Điều chuyển (TC_UC1.7_23) rồi thay một giá trị lỗi của ca Chờ xét tương ứng (TC_UC1.7_06, 08, 09, 12, 27, 15). UT_31 (DF25) thay chức vụ `Trưởng khoa` của TC_UC1.7_22.
- Các ca hộp đen khác chỉ đi lại nhánh đã có test:
  - TC_UC1.7_02 (đơn vị sáp nhập) cùng nhánh với UT_03; TC_UC1.7_14 cùng nhánh với UT_15.
  - Biên ngày TC_UC1.7_18–21, 28 cùng nhánh với UT_01; TC_UC1.7_29, 30 cùng nhánh với UT_13, UT_10.
  - TC_UC1.7_03 (nhấn "Hủy", `RB2`) xử lý trên giao diện.

**c) Bảng ca kiểm thử**

Ngoài đầu ra ghi trong bảng, mọi ca lỗi còn khẳng định **không ghi phân công** (`endAssignment`, `insertAssignment`, `updateEmployeeUnit` không được gọi – `expectNoAssignmentSaved()`).

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (đơn vị đích; khác bộ chuẩn) | Giá trị stub quyết định nhánh | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.7_01 | Tc1 | TC_UC1.7_17 | `KHOA_CNTT`; Bộ chuẩn | `findActiveAssignments("CB2026010")` → `[]`; `insertAssignment` → `{ id: "as-new" }` | Trả về `{ id: "as-new", message: "Bổ nhiệm thành công" }`; không gọi `endAssignment`; gọi `updateEmployeeUnit("CB2026010", "KHOA_CNTT", "Không chức vụ", "working")` | Đạt |
| UT_UC1.7_02 | Tc2 | TC_UC1.7_23 | `KHOA_CNTT`; Bộ chuẩn Điều chuyển | `findActiveAssignments("CB2026011")` → `[PHONG_TB]` | "Bổ nhiệm thành công"; gọi `endAssignment("CB2026011", "PHONG_TB", "2026-10-15")` và `updateEmployeeUnit(…, "Giảng viên", "working")` | Đạt |
| UT_UC1.7_03 | Tc3 | TC_UC1.7_01 | `TT_TIN_HOC` | `findOrgUnit` → đơn vị `dissolved` | Lỗi "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" | Đạt |
| UT_UC1.7_04 | Tc4 | TC_UC1.7_04 | `KHOA_CNTT`; Điều chuyển, nguồn `""`, nhân sự `""` | – | Lỗi "Vui lòng chọn đơn vị nguồn để điều chuyển" | Đạt |
| UT_UC1.7_05 | Tc5 | TC_UC1.7_25 | `KHOA_CNTT`; Bộ chuẩn Điều chuyển, nguồn `TT_TIN_HOC` | `findOrgUnit("TT_TIN_HOC")` → đơn vị `dissolved` | Lỗi "Vui lòng chọn đơn vị nguồn để điều chuyển" | Đạt |
| UT_UC1.7_06 | Tc6 | TC_UC1.7_05 | `KHOA_CNTT`; Điều chuyển, nguồn `KHOA_CNTT`, nhân sự `CB2026001` | – | Lỗi "Đơn vị nguồn không được trùng đơn vị đích" | Đạt |
| UT_UC1.7_07 | Tc7 | TC_UC1.7_06 | `KHOA_CNTT`; nhân sự `""` | – | Lỗi "Vui lòng nhập đầy đủ thông tin" | Đạt |
| UT_UC1.7_08 | Tc8 | TC_UC1.7_08 | `KHOA_CNTT`; ngày `2026-11-31` (31/11/2026) | – | Lỗi "Ngày bắt đầu không hợp lệ" | Đạt |
| UT_UC1.7_09 | Tc9 | TC_UC1.7_09 | `KHOA_CNTT`; ngày `2026-10-08` | `today()` → `2026-10-09` | Lỗi "Ngày bắt đầu không được ở trong quá khứ" | Đạt |
| UT_UC1.7_10 | Tc10 | TC_UC1.7_10 | `KHOA_CNTT`; nhân sự `CB2025108` | `findEmployeeById` → nhân sự `terminated` | Lỗi "Nhân sự đã thôi việc, không thể bổ nhiệm" | Đạt |
| UT_UC1.7_11 | Tc11 | TC_UC1.7_11 | `KHOA_CNTT`; nhân sự `CB2026015` | `findEmployeeById` → HĐ `no_contract` | Lỗi "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm" | Đạt |
| UT_UC1.7_12 | Tc12 | TC_UC1.7_12 | `KHOA_CNTT`; nhân sự `CB2026001` | `findActiveAssignments` → `[KHOA_CNTT]` | Lỗi "Nhân sự đã được bổ nhiệm tại đơn vị này" | Đạt |
| UT_UC1.7_13 | Tc13 | TC_UC1.7_24 | `KHOA_CNTT`; Bộ chuẩn Điều chuyển, nguồn `KHOA_CO_KHI` | `findActiveAssignments("CB2026011")` → `[PHONG_TB]` | Lỗi "Nhân sự không đang công tác tại đơn vị nguồn đã chọn" | Đạt |
| UT_UC1.7_14 | Tc14 | TC_UC1.7_13 | `KHOA_CNTT`; Chờ xét, nhân sự `CB2026011` | `findEmployeeById` → `working` | Lỗi "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" | Đạt |
| UT_UC1.7_15 | Tc15 | TC_UC1.7_27 | `DON_VI_MOI`; ngày `2026-10-14` | `establishedOn` = `2026-10-15` | Lỗi "Ngày bắt đầu không được trước ngày thành lập đơn vị" | Đạt |
| UT_UC1.7_16 | Tc16 | TC_UC1.7_15 | `KHOA_CNTT`; ngày `2028-01-01` | `contractExpiredOn` = `2027-12-31` | Lỗi "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự" | Đạt |
| UT_UC1.7_17 | Tc17 | TC_UC1.7_16 | `KHOA_CO_KHI`; chức vụ `Trưởng khoa` | `hasActiveLeader("KHOA_CO_KHI", "Trưởng khoa")` → `true` | Lỗi "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới" | Đạt |
| UT_UC1.7_18 | Tc18 | TC_UC1.7_22 | `KHOA_CNTT`; nhân sự `CB2026012`, `Trưởng khoa`, ngày `2026-10-15` | HĐ `renewal_wait`; `hasActiveLeader("KHOA_CNTT", "Trưởng khoa")` → `false` | "Bổ nhiệm thành công"; `updateEmployeeUnit("CB2026012", "KHOA_CNTT", "Trưởng khoa", "working")` | Đạt |
| UT_UC1.7_19 | Tc19 (C3) | – (bổ sung từ hộp trắng) | `u-404` | `findOrgUnit` → `undefined` | Lỗi "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" | Đạt |
| UT_UC1.7_20 | Tc20 (C3) | – (bổ sung từ hộp trắng) | `KHOA_CNTT`; Bộ chuẩn Điều chuyển, nguồn `u-404` | `findOrgUnit("u-404")` → `undefined` | Lỗi "Vui lòng chọn đơn vị nguồn để điều chuyển" | Đạt |
| UT_UC1.7_21 | Tc21 (C3) | TC_UC1.7_07 | `KHOA_CNTT`; ngày `""` | – | Lỗi "Vui lòng nhập đầy đủ thông tin" | Đạt |
| UT_UC1.7_22 | Tc22 (C3) | – (bổ sung từ hộp trắng) | `KHOA_CNTT`; nhân sự `CB999999` | `findEmployeeById` → `undefined` | Lỗi "Nhân sự đã thôi việc, không thể bổ nhiệm" | Đạt |
| UT_UC1.7_23 | Tc23 (C3) | Nhân sự của TC_UC1.7_22 (chức vụ, ngày theo hộp trắng) | `KHOA_CNTT`; nhân sự `CB2026012`, ngày `2026-10-20` | HĐ `renewal_wait` | "Bổ nhiệm thành công"; không tra trưởng, không gọi `endAssignment` | Đạt |
| UT_UC1.7_24 | Tc24 (C3) | TC_UC1.7_26 | `KHOA_CNTT`; nhân sự `CB2026013` | `findActiveAssignments` → `[PHONG_TB]` | Lỗi "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" | Đạt |
| UT_UC1.7_25 | DF19 | TC_UC1.7_23 + TC_UC1.7_06 | `KHOA_CNTT`; Bộ chuẩn Điều chuyển, nhân sự `""` | – | Lỗi "Vui lòng nhập đầy đủ thông tin" | Đạt |
| UT_UC1.7_26 | DF20 | TC_UC1.7_23 + TC_UC1.7_08 | `KHOA_CNTT`; Bộ chuẩn Điều chuyển, ngày `2026-11-31` | – | Lỗi "Ngày bắt đầu không hợp lệ" | Đạt |
| UT_UC1.7_27 | DF21 | TC_UC1.7_23 + TC_UC1.7_09 | `KHOA_CNTT`; Bộ chuẩn Điều chuyển, ngày `2026-10-08` | `today()` → `2026-10-09` | Lỗi "Ngày bắt đầu không được ở trong quá khứ" | Đạt |
| UT_UC1.7_28 | DF22 | TC_UC1.7_23 + TC_UC1.7_12 | `KHOA_CNTT`; Bộ chuẩn Điều chuyển, nhân sự `CB2026001` | `findActiveAssignments` → `[KHOA_CNTT]` | Lỗi "Nhân sự đã được bổ nhiệm tại đơn vị này" | Đạt |
| UT_UC1.7_29 | DF23 | TC_UC1.7_23 + TC_UC1.7_27 | `DON_VI_MOI`; Bộ chuẩn Điều chuyển, ngày `2026-10-14` | `establishedOn` = `2026-10-15` | Lỗi "Ngày bắt đầu không được trước ngày thành lập đơn vị" | Đạt |
| UT_UC1.7_30 | DF24 | TC_UC1.7_23 + TC_UC1.7_15 | `KHOA_CNTT`; Bộ chuẩn Điều chuyển, ngày `2028-01-01` | `contractExpiredOn` = `2027-12-31` | Lỗi "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự" | Đạt |
| UT_UC1.7_31 | DF25 | TC_UC1.7_23 + TC_UC1.7_22 | `KHOA_CNTT`; Bộ chuẩn Điều chuyển, chức vụ `Trưởng khoa` | `hasActiveLeader("KHOA_CNTT", "Trưởng khoa")` → `false` | "Bổ nhiệm thành công"; gọi `endAssignment("CB2026011", "PHONG_TB", "2026-10-15")`, `updateEmployeeUnit(…, "Trưởng khoa", "working")` | Đạt |

**d) Mã kiểm thử**

```ts
describe("appointEmployee – UC 1.7 Bổ nhiệm và điều chuyển nhân sự", () => {
  // "Dữ liệu chung" của bảng ca kiểm thử hộp đen UC 1.7
  const UNITS = [
    { id: "KHOA_CNTT", status: "active", establishedOn: "2000-09-01" }, // chưa có Trưởng khoa
    { id: "KHOA_CO_KHI", status: "active", establishedOn: "2005-09-01" }, // đã có Trưởng khoa
    { id: "PHONG_TB", status: "active", establishedOn: "2010-01-01" }, // Phòng Thiết bị
    { id: "DON_VI_MOI", status: "active", establishedOn: "2026-10-15" },
    { id: "TT_TIN_HOC", status: "dissolved", establishedOn: "2002-09-01" }, // Trung tâm Tin học – giải thể
  ]; // không có u-404
  const STAFF = [
    { id: "CB2026010", workStatus: "pending", contractStatus: "valid", contractExpiredOn: "2027-12-31" },
    { id: "CB2026012", workStatus: "pending", contractStatus: "renewal_wait", contractExpiredOn: "2026-10-31" },
    { id: "CB2026011", workStatus: "working", contractStatus: "valid", contractExpiredOn: "2027-12-31" },
    { id: "CB2026013", workStatus: "pending", contractStatus: "valid", contractExpiredOn: "2027-12-31" },
    { id: "CB2026001", workStatus: "working", contractStatus: "valid", contractExpiredOn: "2028-08-31" },
    { id: "CB2026015", workStatus: "pending", contractStatus: "no_contract", contractExpiredOn: null },
    { id: "CB2025108", workStatus: "terminated", contractStatus: "expired", contractExpiredOn: "2025-08-31" },
  ]; // không có CB999999
  const OPEN_ASSIGNMENTS: Record<string, string[]> = {
    CB2026011: ["PHONG_TB"],
    CB2026013: ["PHONG_TB"],
    CB2026001: ["KHOA_CNTT"],
  };
  const STD = { mode: "PENDING", sourceOrgUnitId: "", employeeId: "CB2026010", positionTitle: "Không chức vụ", startedOn: "2027-05-20" }; // Bộ chuẩn (đơn vị đích Khoa CNTT)
  const STD_TRANSFER = { mode: "TRANSFER", sourceOrgUnitId: "PHONG_TB", employeeId: "CB2026011", positionTitle: "Giảng viên", startedOn: "2026-10-15" }; // Bộ chuẩn Điều chuyển

  function givenAssignmentData() {
    vi.mocked(db.today).mockReturnValue(TODAY);
    vi.mocked(db.findOrgUnit).mockImplementation(async (id) => UNITS.find((u) => u.id === id));
    vi.mocked(db.findEmployeeById).mockImplementation(async (id) => STAFF.find((s) => s.id === id));
    vi.mocked(db.findActiveAssignments).mockImplementation(async (empId) =>
      (OPEN_ASSIGNMENTS[empId] ?? []).map((orgUnitId) => ({ orgUnitId })),
    );
    vi.mocked(db.hasActiveLeader).mockImplementation(async (orgId, title) => orgId === "KHOA_CO_KHI" && title === "Trưởng khoa");
    vi.mocked(db.insertAssignment).mockResolvedValue({ id: "as-new" });
  }

  function expectNoAssignmentSaved() {
    expect(db.endAssignment).not.toHaveBeenCalled();
    expect(db.insertAssignment).not.toHaveBeenCalled();
    expect(db.updateEmployeeUnit).not.toHaveBeenCalled();
  }

  test("UT_UC1.7_01 Test_AppointEmployee_BoNhiemChoXetHopLe_ThanhCong", async () => {
    // Tc1 – Dữ liệu: TC_UC1.7_17
    givenAssignmentData();
    const res = await appointEmployee("KHOA_CNTT", STD, ACTOR);
    expect(res).toEqual({ id: "as-new", message: "Bổ nhiệm thành công" });
    expect(db.endAssignment).not.toHaveBeenCalled();
    expect(db.insertAssignment).toHaveBeenCalledWith("KHOA_CNTT", STD, ACTOR);
    expect(db.updateEmployeeUnit).toHaveBeenCalledWith("CB2026010", "KHOA_CNTT", "Không chức vụ", "working");
  });

  test("UT_UC1.7_02 Test_AppointEmployee_DieuChuyenHopLe_DongBoNhiemCu", async () => {
    // Tc2 – Dữ liệu: TC_UC1.7_23
    givenAssignmentData();
    const res = await appointEmployee("KHOA_CNTT", STD_TRANSFER, ACTOR);
    expect(res).toEqual({ id: "as-new", message: "Bổ nhiệm thành công" });
    expect(db.endAssignment).toHaveBeenCalledWith("CB2026011", "PHONG_TB", "2026-10-15");
    expect(db.updateEmployeeUnit).toHaveBeenCalledWith("CB2026011", "KHOA_CNTT", "Giảng viên", "working");
  });

  test("UT_UC1.7_03 Test_AppointEmployee_DonViDichDaGiaiThe_BaoLoi", async () => {
    // Tc3 – Dữ liệu: TC_UC1.7_01
    givenAssignmentData();
    await expect(appointEmployee("TT_TIN_HOC", STD, ACTOR))
      .rejects.toThrow("Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_04 Test_AppointEmployee_DieuChuyenChuaChonNguon_BaoLoi", async () => {
    // Tc4 – Dữ liệu: TC_UC1.7_04
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, mode: "TRANSFER", sourceOrgUnitId: "", employeeId: "" }, ACTOR))
      .rejects.toThrow("Vui lòng chọn đơn vị nguồn để điều chuyển");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_05 Test_AppointEmployee_DonViNguonDaGiaiThe_BaoLoi", async () => {
    // Tc5 – Dữ liệu: TC_UC1.7_25
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, sourceOrgUnitId: "TT_TIN_HOC" }, ACTOR))
      .rejects.toThrow("Vui lòng chọn đơn vị nguồn để điều chuyển");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_06 Test_AppointEmployee_NguonTrungDich_BaoLoi", async () => {
    // Tc6 – Dữ liệu: TC_UC1.7_05
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, sourceOrgUnitId: "KHOA_CNTT", employeeId: "CB2026001" }, ACTOR))
      .rejects.toThrow("Đơn vị nguồn không được trùng đơn vị đích");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_07 Test_AppointEmployee_ChuaChonNhanSu_BaoLoi", async () => {
    // Tc7 – Dữ liệu: TC_UC1.7_06
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, employeeId: "" }, ACTOR))
      .rejects.toThrow("Vui lòng nhập đầy đủ thông tin");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_08 Test_AppointEmployee_NgayBatDauKhongCoThat_BaoLoi", async () => {
    // Tc8 – Dữ liệu: TC_UC1.7_08 (31/11/2026)
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, startedOn: "2026-11-31" }, ACTOR))
      .rejects.toThrow("Ngày bắt đầu không hợp lệ");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_09 Test_AppointEmployee_NgayBatDauQuaKhu_BaoLoi", async () => {
    // Tc9 – Dữ liệu: TC_UC1.7_09 (08/10/2026, hôm nay 09/10/2026)
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, startedOn: "2026-10-08" }, ACTOR))
      .rejects.toThrow("Ngày bắt đầu không được ở trong quá khứ");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_10 Test_AppointEmployee_NhanSuDaThoiViec_BaoLoi", async () => {
    // Tc10 – Dữ liệu: TC_UC1.7_10
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, employeeId: "CB2025108" }, ACTOR))
      .rejects.toThrow("Nhân sự đã thôi việc, không thể bổ nhiệm");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_11 Test_AppointEmployee_ChuaCoHopDongHopLe_BaoLoi", async () => {
    // Tc11 – Dữ liệu: TC_UC1.7_11
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, employeeId: "CB2026015" }, ACTOR))
      .rejects.toThrow("Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_12 Test_AppointEmployee_DaBoNhiemTaiDonViDich_BaoLoi", async () => {
    // Tc12 – Dữ liệu: TC_UC1.7_12
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, employeeId: "CB2026001" }, ACTOR))
      .rejects.toThrow("Nhân sự đã được bổ nhiệm tại đơn vị này");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_13 Test_AppointEmployee_DieuChuyenSaiDonViNguon_BaoLoi", async () => {
    // Tc13 – Dữ liệu: TC_UC1.7_24
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, sourceOrgUnitId: "KHOA_CO_KHI" }, ACTOR))
      .rejects.toThrow("Nhân sự không đang công tác tại đơn vị nguồn đã chọn");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_14 Test_AppointEmployee_DangCongTacChonChoXet_BaoLoi", async () => {
    // Tc14 – Dữ liệu: TC_UC1.7_13
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, employeeId: "CB2026011" }, ACTOR))
      .rejects.toThrow("Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_15 Test_AppointEmployee_TruocNgayThanhLapDonVi_BaoLoi", async () => {
    // Tc15 – Dữ liệu: TC_UC1.7_27 (14/10/2026, Đơn vị mới thành lập 15/10/2026)
    givenAssignmentData();
    await expect(appointEmployee("DON_VI_MOI", { ...STD, startedOn: "2026-10-14" }, ACTOR))
      .rejects.toThrow("Ngày bắt đầu không được trước ngày thành lập đơn vị");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_16 Test_AppointEmployee_SauNgayHetHanHopDong_BaoLoi", async () => {
    // Tc16 – Dữ liệu: TC_UC1.7_15 (01/01/2028, HĐ hết hạn 31/12/2027)
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, startedOn: "2028-01-01" }, ACTOR))
      .rejects.toThrow("Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_17 Test_AppointEmployee_DonViDaCoTruongKhoa_BaoLoi", async () => {
    // Tc17 – Dữ liệu: TC_UC1.7_16
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CO_KHI", { ...STD, positionTitle: "Trưởng khoa" }, ACTOR))
      .rejects.toThrow("Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_18 Test_AppointEmployee_HDChoGiaHanLamTruongKhoa_ThanhCong", async () => {
    // Tc18 – Dữ liệu: TC_UC1.7_22
    givenAssignmentData();
    const data = { ...STD, employeeId: "CB2026012", positionTitle: "Trưởng khoa", startedOn: "2026-10-15" };
    const res = await appointEmployee("KHOA_CNTT", data, ACTOR);
    expect(res).toEqual({ id: "as-new", message: "Bổ nhiệm thành công" });
    expect(db.hasActiveLeader).toHaveBeenCalledWith("KHOA_CNTT", "Trưởng khoa");
    expect(db.updateEmployeeUnit).toHaveBeenCalledWith("CB2026012", "KHOA_CNTT", "Trưởng khoa", "working");
  });

  test("UT_UC1.7_19 Test_AppointEmployee_DonViDichKhongTonTai_BaoLoi", async () => {
    // Tc19 – Dữ liệu bổ sung từ hộp trắng (mã đơn vị không có trong CSDL, chỉ tạo được khi gọi API)
    givenAssignmentData();
    await expect(appointEmployee("u-404", STD, ACTOR))
      .rejects.toThrow("Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_20 Test_AppointEmployee_DonViNguonKhongTonTai_BaoLoi", async () => {
    // Tc20 – Dữ liệu bổ sung từ hộp trắng (mã đơn vị nguồn không có trong CSDL)
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, sourceOrgUnitId: "u-404" }, ACTOR))
      .rejects.toThrow("Vui lòng chọn đơn vị nguồn để điều chuyển");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_21 Test_AppointEmployee_NgayBatDauTrong_BaoLoi", async () => {
    // Tc21 – Dữ liệu: TC_UC1.7_07
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, startedOn: "" }, ACTOR))
      .rejects.toThrow("Vui lòng nhập đầy đủ thông tin");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_22 Test_AppointEmployee_NhanSuKhongTonTai_BaoLoi", async () => {
    // Tc22 – Dữ liệu bổ sung từ hộp trắng (mã nhân sự không có trong CSDL, chỉ tạo được khi gọi API)
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, employeeId: "CB999999" }, ACTOR))
      .rejects.toThrow("Nhân sự đã thôi việc, không thể bổ nhiệm");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_23 Test_AppointEmployee_HDChoGiaHanKhongChucVu_ThanhCong", async () => {
    // Tc23 – Dữ liệu: nhân sự CB2026012 của TC_UC1.7_22, chức vụ và ngày theo hộp trắng
    givenAssignmentData();
    const res = await appointEmployee("KHOA_CNTT", { ...STD, employeeId: "CB2026012", startedOn: "2026-10-20" }, ACTOR);
    expect(res).toEqual({ id: "as-new", message: "Bổ nhiệm thành công" });
    expect(db.hasActiveLeader).not.toHaveBeenCalled();
    expect(db.endAssignment).not.toHaveBeenCalled();
  });

  test("UT_UC1.7_24 Test_AppointEmployee_ChoXetConBoNhiemMo_BaoLoi", async () => {
    // Tc24 – Dữ liệu: TC_UC1.7_26
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD, employeeId: "CB2026013" }, ACTOR))
      .rejects.toThrow("Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_25 Test_AppointEmployee_DieuChuyenChuaChonNhanSu_BaoLoi", async () => {
    // DF19 – Dữ liệu: bộ chuẩn Điều chuyển (TC_UC1.7_23) + Nhân sự trống (TC_UC1.7_06)
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, employeeId: "" }, ACTOR))
      .rejects.toThrow("Vui lòng nhập đầy đủ thông tin");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_26 Test_AppointEmployee_DieuChuyenNgayKhongCoThat_BaoLoi", async () => {
    // DF20 – Dữ liệu: bộ chuẩn Điều chuyển + Ngày bắt đầu của TC_UC1.7_08
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, startedOn: "2026-11-31" }, ACTOR))
      .rejects.toThrow("Ngày bắt đầu không hợp lệ");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_27 Test_AppointEmployee_DieuChuyenNgayQuaKhu_BaoLoi", async () => {
    // DF21 – Dữ liệu: bộ chuẩn Điều chuyển + Ngày bắt đầu của TC_UC1.7_09
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, startedOn: "2026-10-08" }, ACTOR))
      .rejects.toThrow("Ngày bắt đầu không được ở trong quá khứ");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_28 Test_AppointEmployee_DieuChuyenDaODonViDich_BaoLoi", async () => {
    // DF22 – Dữ liệu: bộ chuẩn Điều chuyển + Nhân sự của TC_UC1.7_12
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, employeeId: "CB2026001" }, ACTOR))
      .rejects.toThrow("Nhân sự đã được bổ nhiệm tại đơn vị này");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_29 Test_AppointEmployee_DieuChuyenTruocNgayThanhLap_BaoLoi", async () => {
    // DF23 – Dữ liệu: bộ chuẩn Điều chuyển + Đơn vị đích, Ngày bắt đầu của TC_UC1.7_27
    givenAssignmentData();
    await expect(appointEmployee("DON_VI_MOI", { ...STD_TRANSFER, startedOn: "2026-10-14" }, ACTOR))
      .rejects.toThrow("Ngày bắt đầu không được trước ngày thành lập đơn vị");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_30 Test_AppointEmployee_DieuChuyenSauHetHanHopDong_BaoLoi", async () => {
    // DF24 – Dữ liệu: bộ chuẩn Điều chuyển + Ngày bắt đầu của TC_UC1.7_15
    givenAssignmentData();
    await expect(appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, startedOn: "2028-01-01" }, ACTOR))
      .rejects.toThrow("Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự");
    expectNoAssignmentSaved();
  });

  test("UT_UC1.7_31 Test_AppointEmployee_DieuChuyenLamTruongKhoa_ThanhCong", async () => {
    // DF25 – Dữ liệu: bộ chuẩn Điều chuyển + Chức vụ "Trưởng khoa" của TC_UC1.7_22
    givenAssignmentData();
    const res = await appointEmployee("KHOA_CNTT", { ...STD_TRANSFER, positionTitle: "Trưởng khoa" }, ACTOR);
    expect(res).toEqual({ id: "as-new", message: "Bổ nhiệm thành công" });
    expect(db.hasActiveLeader).toHaveBeenCalledWith("KHOA_CNTT", "Trưởng khoa");
    expect(db.endAssignment).toHaveBeenCalledWith("CB2026011", "PHONG_TB", "2026-10-15");
    expect(db.updateEmployeeUnit).toHaveBeenCalledWith("CB2026011", "KHOA_CNTT", "Trưởng khoa", "working");
  });
});
```

**e) Giải thích mã kiểm thử**

- **Arrange** ← cột *Giá trị stub*: `givenAssignmentData()` cố định `db.today()` = `"2026-10-09"` và cài các stub sau theo *Dữ liệu chung*:
  - `findOrgUnit`, `findEmployeeById` trả đơn vị, nhân sự tương ứng;
  - `findActiveAssignments` trả các bổ nhiệm đang mở của nhân sự;
  - `hasActiveLeader` trả `true` chỉ với `Trưởng khoa` của `KHOA_CO_KHI`.

  `STD`, `STD_TRANSFER` là *Bộ chuẩn* và *Bộ chuẩn Điều chuyển* của hộp đen.
- **Act** ← cột *Đầu vào*: gọi `appointEmployee(orgUnitId, data, ACTOR)`.
- **Assert** ← cột *Đầu ra mong đợi*:
  - Ca thành công kiểm tra kết quả trả về và tham số của `insertAssignment`, `updateEmployeeUnit`.
  - Ca Điều chuyển kiểm tra thêm `endAssignment` (đóng bổ nhiệm cũ với ngày kết thúc bằng ngày bắt đầu mới, `RB6`). Ca Chờ xét khẳng định `endAssignment` **không** được gọi.
  - Ca có chức vụ trưởng kiểm tra lời gọi `hasActiveLeader(orgUnitId, "Trưởng khoa")`.
  - Ca lỗi kiểm tra `rejects.toThrow(...)` đúng thông báo của đặc tả và `expectNoAssignmentSaved()`.

##### Tổng hợp kiểm thử đơn vị của thành viên

**a) Kết quả chạy Vitest**

```text
 ✓ createAccount – UC 1.5 Thêm mới tài khoản người dùng (13)
   ✓ UT_UC1.5_01 Test_CreateAccount_DuLieuHopLeCanChuanHoa_TaoTaiKhoanVaGuiMail 3ms
   ✓ UT_UC1.5_02 Test_CreateAccount_EmailChiKhoangTrang_BaoLoi 1ms
   ✓ UT_UC1.5_03 Test_CreateAccount_ChuaChonHoSo_BaoLoi 0ms
   ✓ UT_UC1.5_04 Test_CreateAccount_ChuaChonVaiTro_BaoLoi 0ms
   ✓ UT_UC1.5_05 Test_CreateAccount_EmailThieuAcong_BaoLoi 0ms
   ✓ UT_UC1.5_06 Test_CreateAccount_EmailDai256KyTu_BaoLoi 1ms
   ✓ UT_UC1.5_07 Test_CreateAccount_EmailTrungKhacHoaThuong_BaoLoi 0ms
   ✓ UT_UC1.5_08 Test_CreateAccount_HoSoKhongTonTai_BaoLoi 0ms
   ✓ UT_UC1.5_09 Test_CreateAccount_HoSoDaThoiViec_BaoLoi 0ms
   ✓ UT_UC1.5_10 Test_CreateAccount_MaCanBoTrungTenDangNhap_BaoLoi 0ms
   ✓ UT_UC1.5_11 Test_CreateAccount_VaiTroKhongCoTrongHeThong_BaoLoi 0ms
   ✓ UT_UC1.5_12 Test_CreateAccount_GuiMailThatBai_VanTaoTaiKhoan 0ms
   ✓ UT_UC1.5_13 Test_CreateAccount_HoSoDaCoTaiKhoan_BaoLoi 0ms
 ✓ createEvaluation – UC 1.6 Ghi nhận đánh giá cho nhân sự (30)
   ✓ UT_UC1.6_01 Test_CreateEvaluation_KhenThuongHopLe_LuuVaGhiLichSu 1ms
   ✓ UT_UC1.6_02 Test_CreateEvaluation_KyLuatHopLeTatHienThi_LuuVaGhiLichSu 0ms
   ✓ UT_UC1.6_03 Test_CreateEvaluation_MaNhanSuTrong_BaoLoi 0ms
   ✓ UT_UC1.6_04 Test_CreateEvaluation_NhanSuKhongTonTai_BaoLoi 0ms
   ✓ UT_UC1.6_05 Test_CreateEvaluation_NhanSuDaThoiViec_BaoLoi 0ms
   ✓ UT_UC1.6_06 Test_CreateEvaluation_LoaiKhenThuongTrong_BaoLoi 0ms
   ✓ UT_UC1.6_07 Test_CreateEvaluation_LoaiKhenThuong256KyTu_BaoLoi 0ms
   ✓ UT_UC1.6_08 Test_CreateEvaluation_NoiDungTrong_BaoLoi 0ms
   ✓ UT_UC1.6_09 Test_CreateEvaluation_TenKhenThuongTrong_BaoLoi 0ms
   ✓ UT_UC1.6_10 Test_CreateEvaluation_TenKhenThuong256KyTu_BaoLoi 0ms
   ✓ UT_UC1.6_11 Test_CreateEvaluation_TenKyLuatTrong_BaoLoi 0ms
   ✓ UT_UC1.6_12 Test_CreateEvaluation_TenKyLuat256KyTu_BaoLoi 0ms
   ✓ UT_UC1.6_13 Test_CreateEvaluation_NgayQuyetDinhTrong_BaoLoi 0ms
   ✓ UT_UC1.6_14 Test_CreateEvaluation_NgayQuyetDinhKhongCoThat_BaoLoi 0ms
   ✓ UT_UC1.6_15 Test_CreateEvaluation_NgayQDTruocNgayTuyenDung_BaoLoi 0ms
   ✓ UT_UC1.6_16 Test_CreateEvaluation_NgayQDSauHomNay_BaoLoi 0ms
   ✓ UT_UC1.6_17 Test_CreateEvaluation_SoQDChiKhoangTrang_BaoLoi 0ms
   ✓ UT_UC1.6_18 Test_CreateEvaluation_SoQD51KyTu_BaoLoi 0ms
   ✓ UT_UC1.6_19 Test_CreateEvaluation_TienThuong3ChuSoThapPhan_BaoLoi 0ms
   ✓ UT_UC1.6_20 Test_CreateEvaluation_TinhThanCoTienLonHon0_BaoLoi 0ms
   ✓ UT_UC1.6_21 Test_CreateEvaluation_TrungSoQDCungNam_BaoLoi 0ms
   ✓ UT_UC1.6_22 Test_CreateEvaluation_LoaiKyLuatTrong_BaoLoi 0ms
   ✓ UT_UC1.6_23 Test_CreateEvaluation_LoaiKyLuat256KyTu_BaoLoi 0ms
   ✓ UT_UC1.6_24 Test_CreateEvaluation_LyDoTrong_BaoLoi 0ms
   ✓ UT_UC1.6_25 Test_CreateEvaluation_HinhThucXuLyTrong_BaoLoi 0ms
   ✓ UT_UC1.6_26 Test_CreateEvaluation_HinhThucXuLy256KyTu_BaoLoi 0ms
   ✓ UT_UC1.6_27 Test_CreateEvaluation_KhongNhapTienThuong_LuuThanhCong 0ms
   ✓ UT_UC1.6_28 Test_CreateEvaluation_TinhThanTienBang0_LuuThanhCong 0ms
   ✓ UT_UC1.6_29 Test_CreateEvaluation_TrungSoQDKhongNhapTien_BaoLoi 0ms
   ✓ UT_UC1.6_30 Test_CreateEvaluation_KyLuatNgayTruocTuyenDung_BaoLoi 0ms
 ✓ appointEmployee – UC 1.7 Bổ nhiệm và điều chuyển nhân sự (31)
   ✓ UT_UC1.7_01 Test_AppointEmployee_BoNhiemChoXetHopLe_ThanhCong 0ms
   ✓ UT_UC1.7_02 Test_AppointEmployee_DieuChuyenHopLe_DongBoNhiemCu 0ms
   ✓ UT_UC1.7_03 Test_AppointEmployee_DonViDichDaGiaiThe_BaoLoi 0ms
   ✓ UT_UC1.7_04 Test_AppointEmployee_DieuChuyenChuaChonNguon_BaoLoi 0ms
   ✓ UT_UC1.7_05 Test_AppointEmployee_DonViNguonDaGiaiThe_BaoLoi 0ms
   ✓ UT_UC1.7_06 Test_AppointEmployee_NguonTrungDich_BaoLoi 0ms
   ✓ UT_UC1.7_07 Test_AppointEmployee_ChuaChonNhanSu_BaoLoi 0ms
   ✓ UT_UC1.7_08 Test_AppointEmployee_NgayBatDauKhongCoThat_BaoLoi 0ms
   ✓ UT_UC1.7_09 Test_AppointEmployee_NgayBatDauQuaKhu_BaoLoi 0ms
   ✓ UT_UC1.7_10 Test_AppointEmployee_NhanSuDaThoiViec_BaoLoi 0ms
   ✓ UT_UC1.7_11 Test_AppointEmployee_ChuaCoHopDongHopLe_BaoLoi 0ms
   ✓ UT_UC1.7_12 Test_AppointEmployee_DaBoNhiemTaiDonViDich_BaoLoi 0ms
   ✓ UT_UC1.7_13 Test_AppointEmployee_DieuChuyenSaiDonViNguon_BaoLoi 0ms
   ✓ UT_UC1.7_14 Test_AppointEmployee_DangCongTacChonChoXet_BaoLoi 0ms
   ✓ UT_UC1.7_15 Test_AppointEmployee_TruocNgayThanhLapDonVi_BaoLoi 0ms
   ✓ UT_UC1.7_16 Test_AppointEmployee_SauNgayHetHanHopDong_BaoLoi 0ms
   ✓ UT_UC1.7_17 Test_AppointEmployee_DonViDaCoTruongKhoa_BaoLoi 0ms
   ✓ UT_UC1.7_18 Test_AppointEmployee_HDChoGiaHanLamTruongKhoa_ThanhCong 0ms
   ✓ UT_UC1.7_19 Test_AppointEmployee_DonViDichKhongTonTai_BaoLoi 0ms
   ✓ UT_UC1.7_20 Test_AppointEmployee_DonViNguonKhongTonTai_BaoLoi 0ms
   ✓ UT_UC1.7_21 Test_AppointEmployee_NgayBatDauTrong_BaoLoi 0ms
   ✓ UT_UC1.7_22 Test_AppointEmployee_NhanSuKhongTonTai_BaoLoi 0ms
   ✓ UT_UC1.7_23 Test_AppointEmployee_HDChoGiaHanKhongChucVu_ThanhCong 0ms
   ✓ UT_UC1.7_24 Test_AppointEmployee_ChoXetConBoNhiemMo_BaoLoi 0ms
   ✓ UT_UC1.7_25 Test_AppointEmployee_DieuChuyenChuaChonNhanSu_BaoLoi 0ms
   ✓ UT_UC1.7_26 Test_AppointEmployee_DieuChuyenNgayKhongCoThat_BaoLoi 0ms
   ✓ UT_UC1.7_27 Test_AppointEmployee_DieuChuyenNgayQuaKhu_BaoLoi 0ms
   ✓ UT_UC1.7_28 Test_AppointEmployee_DieuChuyenDaODonViDich_BaoLoi 0ms
   ✓ UT_UC1.7_29 Test_AppointEmployee_DieuChuyenTruocNgayThanhLap_BaoLoi 0ms
   ✓ UT_UC1.7_30 Test_AppointEmployee_DieuChuyenSauHetHanHopDong_BaoLoi 0ms
   ✓ UT_UC1.7_31 Test_AppointEmployee_DieuChuyenLamTruongKhoa_ThanhCong 0ms
 Test Files  1 passed (1)
      Tests  74 passed (74)
   Duration  578ms
```

**b) Độ bao phủ trên mã theo đặc tả** (bộ đo v8 của Vitest)

```text
-------------------|---------|----------|---------|---------
File               | % Stmts | % Branch | % Funcs | % Lines
-------------------|---------|----------|---------|---------
auth.service.ts    |     100 |      100 |     100 |     100
-------------------|---------|----------|---------|---------
```

Công cụ xác nhận bộ test đạt **100% câu lệnh (C1)** và **100% nhánh (C2)** trên cả 3 hàm. Bộ đo v8 không tách điều kiện con của `||` / `&&`. UC 1.5 không có điều kiện phức hợp nên C3 trùng C2. Với UC 1.6 và UC 1.7, kết luận **C3 = 100%** dựa vào việc bộ test có đủ các ca C3 của hộp trắng: Tc28 của UC 1.6 và Tc19–Tc24 của UC 1.7.

**c) Đối chiếu kết quả với đặc tả**

Cả 74 test đều đạt. Với dữ liệu lấy từ hộp đen, hàm cho đúng kết quả mong đợi của đặc tả ở mọi nhánh: thông báo lỗi, thứ tự kiểm tra (`RB2`–`RB6` của UC 1.5, `RB1`, `RB3`–`RB7` của UC 1.6, `RB1`, `RB3`–`RB6` của UC 1.7; riêng nút "Hủy" (`RB1` của UC 1.5, `RB2` của UC 1.6, 1.7) xử lý trên giao diện) và các lời gọi ghi CSDL. Phần này **không ghi nhận sai khác** giữa mã đơn vị và đặc tả.

Kết luận trên chỉ áp dụng cho mã đầy đủ theo đặc tả được trình bày ở phần hộp trắng. Đây không phải backend HRMS; hành vi trên hệ thống thật được đánh giá ở phần kiểm thử tự động.

**Tổng hợp kiểm thử đơn vị – Nguyễn Hồng Phúc (2351170611)**

| Use Case | Đơn vị (hàm) | Số test (Tc + DF bổ sung) | Đạt | Không đạt | Bao phủ câu lệnh / nhánh |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1.5 Thêm mới tài khoản người dùng | `createAccount()` | 13 (13 + 0) | 13 | 0 | 100% / 100% |
| 1.6 Ghi nhận đánh giá cho nhân sự | `createEvaluation()` | 30 (28 + 2) | 30 | 0 | 100% / 100% |
| 1.7 Bổ nhiệm và điều chuyển nhân sự | `appointEmployee()` | 31 (24 + 7) | 31 | 0 | 100% / 100% |
| **Tổng** | | **74** | **74** | **0** | |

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
