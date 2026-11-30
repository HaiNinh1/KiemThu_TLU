**Nguyễn Hồng Phúc – 2351170611**

**Phân hệ: Quản lý Tài khoản & Biến động Nhân sự**

**Đặc tả chức năng và kiểm thử hộp đen**

---

**1.5. Use Case: Thêm mới tài khoản người dùng**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG

**a) Mục đích và phạm vi**

- *Mục đích:* cấp quyền truy cập hệ thống cho một cán bộ đã có hồ sơ nhân sự: tạo tài khoản gắn với đúng một hồ sơ, gán vai trò quyết định các chức năng được dùng, và gửi mật khẩu tạm thời qua email để người dùng tự đăng nhập.
- *Người dùng:* Quản trị viên (đã đăng nhập).
- *Phạm vi:* mỗi lần tạo **một** tài khoản cho **một** hồ sơ nhân sự đã tồn tại; không tạo hồ sơ nhân sự mới, không cho Quản trị viên tự đặt mật khẩu (mật khẩu tạm thời do hệ thống sinh). Tài khoản mới ở trạng thái "Đang hoạt động" *(giả định)*, tên đăng nhập là mã hồ sơ viết thường (ví dụ `cb010`) *(giả định)*; Email được lưu ở dạng chữ thường. Đổi mật khẩu và khóa / mở khóa thuộc các chức năng khác.
- *Cách dùng:* tại danh sách tài khoản nhấn "Thêm mới người dùng" → nhập biểu mẫu → nhấn "Lưu" (hoặc nhấn "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Email | Chuỗi ký tự | Có | Sau khi bỏ khoảng trắng đầu/cuối: đúng dạng `tên@tên-miền` – có đúng một `@`, phần tên trước `@` không rỗng, phần sau `@` có ít nhất một dấu `.` và đuôi tên miền gồm ít nhất 2 chữ cái | `độ dài ≤ 255` ký tự (giới hạn cột Email trong CSDL) | Duy nhất: chưa tài khoản nào dùng email này, so sánh **không phân biệt** chữ hoa / thường | Trống: "Vui lòng nhập Email"; sai định dạng: "Email không đúng định dạng"; quá dài: "Email không được vượt quá 255 ký tự" *(giả định nội dung)*; trùng: "Email đã tồn tại" |
| X2 | Hồ sơ nhân sự liên kết | Ô chọn có tìm kiếm theo mã hồ sơ (gõ mã hoặc chọn từ gợi ý) | Có | Mã của một hồ sơ đã có trong CSDL | – | Hồ sơ chưa liên kết với tài khoản nào (quan hệ 1–1) | Chưa chọn: "Vui lòng chọn hồ sơ nhân sự"; không tồn tại hoặc đã có tài khoản: "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" *(một thông báo chung như mã nguồn, thay cho hai thông báo riêng của BR5, BR6 cũ)* |
| X3 | Vai trò | Danh sách chọn | Có | Một trong 4 vai trò: Quản trị viên, Phòng TCCB, Phòng TCKT, Cán bộ nhân sự | – | – | Chưa chọn: "Vui lòng chọn vai trò"; mã vai trò không có trong hệ thống (chỉ xảy ra khi gọi API trực tiếp, danh sách chọn không có giá trị này): "Vai trò không hợp lệ" |
| – | Mật khẩu tạm thời | Hệ thống sinh | – | Người dùng không nhập; chỉ gửi tới Email đã nhập | – | – | – |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | Nút "Hủy" | Nhấn "Hủy" trước khi "Lưu" thì quay lại danh sách tài khoản, không kiểm tra, không lưu. |
| RB2 | X1, X2, X3 | Khi nhấn "Lưu", kiểm tra trước các trường **bắt buộc** theo thứ tự X1, X2, X3; sau đó kiểm tra định dạng, độ dài của X1. Gặp lỗi đầu tiên thì dừng, chỉ báo lỗi đó, giữ dữ liệu đã nhập *(giả định)*. |
| RB3 | X1 ↔ CSDL | Chỉ khi RB2 qua hết mới tra CSDL: Email (đã bỏ khoảng trắng, đổi về chữ thường) chưa được dùng – `Binh.TT@tlu.edu.vn` coi như trùng `binh.tt@tlu.edu.vn`. |
| RB4 | X2 ↔ CSDL | Sau RB3: hồ sơ tồn tại và chưa liên kết tài khoản (mỗi hồ sơ gắn tối đa một tài khoản). |
| RB5 | X3 ↔ CSDL | Sau RB4: mã vai trò có trong hệ thống. |
| RB6 | Lưu ↔ Gửi email | Tài khoản được lưu và liên kết hồ sơ trước, sau đó mới sinh mật khẩu tạm thời và gửi email; gửi email thất bại **không** hủy tài khoản đã lưu (E3). Việc gửi thư do dịch vụ gửi thư thực hiện sau khi hàm `createAccount` lưu xong *(giả định)*. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Mọi trường hợp lệ, Email chưa dùng, hồ sơ chưa có tài khoản, gửi email thành công | "Tạo tài khoản thành công"; tài khoản mới hiện trong danh sách | Thêm 1 tài khoản (Email lưu đủ độ dài, hồ sơ liên kết, vai trò, mật khẩu tạm thời); thêm 1 dòng lịch sử; hộp thư của Email nhận mật khẩu tạm thời |
| Như trên nhưng gửi email thất bại | "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau." | Tài khoản vẫn được lưu đầy đủ; không có email gửi đi |
| Bỏ trống X1 / chưa chọn X2 / chưa chọn X3 | Thông báo của trường bắt buộc đầu tiên bị thiếu (bảng b) | Không thay đổi |
| X1 sai định dạng hoặc quá 255 ký tự | "Email không đúng định dạng" / "Email không được vượt quá 255 ký tự" | Không thay đổi |
| X1 đã được tài khoản khác dùng | "Email đã tồn tại" | Không thay đổi |
| X2 không tồn tại hoặc đã có tài khoản | "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Không thay đổi |
| Nhấn "Hủy" | Quay lại danh sách tài khoản | Không thay đổi |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG

*Cách làm:* xét lần lượt từng biến X1–X3 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (đúng / sai định dạng, đã có / chưa có trong CSDL…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**.

**a) Xét biến X1 – Email**

*Ràng buộc:* bắt buộc; đúng dạng `tên@tên-miền`; `độ dài ≤ 255`; chưa được tài khoản nào dùng (không phân biệt hoa / thường).

*Phân vùng tương đương:* gộp ràng buộc về định dạng với ràng buộc "chưa có trong CSDL" để các vùng **rời nhau** và phủ hết mọi giá trị (xét sau khi bỏ khoảng trắng đầu/cuối):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X1-V1 | Đúng dạng `tên@tên-miền` (đuôi tên miền ≥ 2 chữ cái) và **chưa có** trong CSDL | Có | `long.dv@tlu.edu.vn`; `"  Long.DV@TLU.edu.vn "` (có khoảng trắng đầu/cuối, chữ hoa – sau chuẩn hóa vẫn là `long.dv@tlu.edu.vn`) |
| X1-N1 | Có dữ liệu nhưng không có ký tự `@` | Không | `long.dvtlu.edu.vn` |
| X1-N2 | Có `@` nhưng sai cấu trúc: phần tên hoặc phần tên miền rỗng, tên miền thiếu dấu `.`, đuôi dưới 2 chữ cái, hoặc có hơn một `@` | Không | `long.dv@` |
| X1-N3 | Không có dữ liệu: để trống hoặc chỉ gồm khoảng trắng | Không | *(trống)*; `"   "` (3 khoảng trắng) |
| X1-N4 | Đúng định dạng, **đã có** trong CSDL, viết giống hệt | Không | `binh.tt@tlu.edu.vn` (email của tài khoản `cb002`) |
| X1-N5 | Đúng định dạng, **đã có** trong CSDL, chỉ khác chữ hoa / thường | Không | `Binh.TT@tlu.edu.vn` |

→ Chốt: **6 vùng** (1 hợp lệ, 5 không hợp lệ).

*Giải thích:* X1-V1 và X1-N3 mỗi vùng lấy thêm một đại diện vì đặc tả nêu rõ bước chuẩn hóa (bỏ khoảng trắng đầu/cuối, lưu chữ thường): chuỗi chỉ gồm khoảng trắng phải bị coi là trống, còn Email có khoảng trắng và chữ hoa phải được nhận và lưu ở dạng chuẩn – đây là hai điểm dễ cài đặt sai (kiểm thử dựa trên kinh nghiệm).

*Giá trị biên* của độ dài (cận đóng một phía `≤ 255`, bước 1 ký tự). Phía dưới không có cận về số ký tự – chuỗi rỗng đã là X1-N3, chuỗi ngắn bị loại hay được nhận là do định dạng chứ không do độ dài – nên không có `min-`, `min`, `min+`; `nom` là một Email điển hình. Chuỗi biên ký hiệu `E(m)` = `long.dv` + 57 chữ `x` + `@` + 59 chữ `a` + `.` + 59 chữ `b` + `.` + m chữ `c` + `.tlu.edu.vn`, dài `64 + 1 + 59 + 1 + 59 + 1 + m + 11 = 196 + m` ký tự; mỗi nhãn tên miền ≤ 63 ký tự nên `E(m)` luôn đúng định dạng và chưa có trong CSDL (thuộc X1-V1), chỉ độ dài thay đổi.

| nom | max- | max | max+ |
| :---: | :---: | :---: | :---: |
| 18 (`long.dv@tlu.edu.vn`) | 254 (`E(58)`) | 255 (`E(59)`) | 256 (`E(60)`) |

*Bảng quyết định của biến X1* (kết hợp vùng và biên):

- **C1:** Email có dữ liệu (không thuộc X1-N3). **C2:** Đúng định dạng (không thuộc X1-N1, N2). **C3:** `độ dài ≤ 255`. **C4:** Chưa có trong CSDL (không thuộc X1-N4, N5).
- **A1:** "Vui lòng nhập Email". **A2:** "Email không đúng định dạng". **A3:** "Email không được vượt quá 255 ký tự". **A4:** "Email đã tồn tại". **A5:** Email hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 |
| Giá trị kiểm thử lấy từ | X1-N3 (trống, chỉ khoảng trắng) | X1-N1, X1-N2 | max+ = 256 | X1-N4, X1-N5 | nom = 18, max- = 254, max = 255, Email có khoảng trắng / chữ hoa (đều thuộc X1-V1) |
| Số giá trị | 2 | 2 | 1 | 2 | 4 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X1:* 6 vùng, 5 luật → **11 giá trị kiểm thử** (7 không hợp lệ ở R1–R4, 4 hợp lệ ở R5).

*Vì sao 11 giá trị:* theo bảng quyết định mỗi luật có ≥ 1 giá trị; R1, R2, R4 gộp 2 vùng / 2 đại diện nên 2 giá trị; R3 chỉ có `max+` vì độ dài chỉ có cận trên; R5 gồm `nom, max-, max` (BVA biên thường một phía: 4n+1 rút còn 3 giá trị hợp lệ vì không có cận dưới) cộng 1 đại diện chuẩn hóa.

**b) Xét biến X2 – Hồ sơ nhân sự liên kết**

*Ràng buộc:* bắt buộc chọn; hồ sơ đã có trong CSDL; chưa liên kết tài khoản nào.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X2-V1 | Hồ sơ có trong CSDL, chưa liên kết tài khoản | Có | `CB010 - Đỗ Văn Long` | Đi tiếp |
| X2-N1 | Chưa chọn hồ sơ | Không | *(chưa chọn)* | "Vui lòng chọn hồ sơ nhân sự" |
| X2-N2 | Mã hồ sơ không có trong CSDL | Không | `CB998` | "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" |
| X2-N3 | Hồ sơ có trong CSDL nhưng đã liên kết tài khoản | Không | `CB004 - Phạm Thị Dung` (đã có tài khoản `cb004`) | "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" |

*Giá trị biên:* không có – mã hồ sơ là mã định danh, không có thứ tự.

*Bảng quyết định của biến X2:*

- **C1:** Đã chọn hồ sơ (không thuộc X2-N1). **C2:** Hồ sơ có trong CSDL (không thuộc X2-N2). **C3:** Hồ sơ chưa liên kết tài khoản (X2-V1).
- **A1:** "Vui lòng chọn hồ sơ nhân sự". **A2:** "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác". **A3:** Hồ sơ hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X2-N1 | X2-N2 | X2-N3 | X2-V1 |
| Số giá trị | 1 | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X2:* 4 vùng, 4 luật → **4 giá trị kiểm thử** (1 hợp lệ, 3 không hợp lệ). *Giải thích:* mỗi luật đúng một vùng nên mỗi luật 1 giá trị; không có BVA vì mã hồ sơ là tập không có thứ tự.

**c) Xét biến X3 – Vai trò**

*Ràng buộc:* bắt buộc chọn một trong 4 vai trò; mã vai trò phải có trong hệ thống.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X3-V1 | Đã chọn một trong 4 vai trò | Có | `Cán bộ nhân sự` | Đi tiếp |
| X3-N1 | Chưa chọn vai trò | Không | *(chưa chọn)* | "Vui lòng chọn vai trò" |
| X3-N2 | Mã vai trò không có trong hệ thống | Không | – (không tạo được từ giao diện) | "Vai trò không hợp lệ" |

Vùng X3-N2 không tạo được từ giao diện (danh sách chọn chỉ có 4 vai trò) nên không có ca hộp đen; vùng này được phủ ở kiểm thử đơn vị (UT_UC1.5_05, bổ sung từ hộp trắng).

*Giá trị biên:* không có (danh sách không có thứ tự).

*Bảng quyết định của biến X3:*

- **C1:** Đã chọn vai trò (không thuộc X3-N1). **C2:** Mã vai trò có trong hệ thống (không thuộc X3-N2).
- **A1:** "Vui lòng chọn vai trò". **A2:** "Vai trò không hợp lệ". **A3:** Vai trò hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X3-N1 | X3-N2 (không tạo được từ giao diện) | X3-V1 |
| Số giá trị | 1 | 0 | 1 |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2².

*Kết luận biến X3:* 3 vùng, 3 luật; 2 vùng tạo được từ giao diện → **2 giá trị kiểm thử** hộp đen (1 hợp lệ, 1 không hợp lệ).

**d) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của từng biến ở mục a–c); thứ tự điều kiện là thứ tự kiểm tra ở RB1–RB6. Điều kiện X3-C2 (mã vai trò có trong hệ thống) luôn Đúng khi thao tác trên giao diện nên không đưa vào bảng. Điều kiện C8 không phải dữ liệu nhập mà là kết quả của dịch vụ gửi thư (luồng ngoại lệ E3 của Use Case).

- **C1:** Quản trị viên nhấn "Lưu" (không nhấn "Hủy"). **C2:** Email có dữ liệu (X1-C1). **C3:** Đã chọn hồ sơ (X2-C1). **C4:** Đã chọn vai trò (X3-C1). **C5:** Email đúng định dạng và độ dài (X1-C2, C3). **C6:** Email chưa có trong CSDL (X1-C4). **C7:** Hồ sơ tồn tại và chưa liên kết tài khoản (X2-C2, C3). **C8:** Gửi email mật khẩu tạm thời thành công.
- **A1:** Quay lại danh sách, không lưu. **A2:** "Vui lòng nhập Email". **A3:** "Vui lòng chọn hồ sơ nhân sự". **A4:** "Vui lòng chọn vai trò". **A5:** Báo lỗi định dạng / độ dài Email (A2, A3 của X1). **A6:** "Email đã tồn tại". **A7:** "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác". **A8:** Lưu tài khoản, báo "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau.". **A9:** Lưu tài khoản, gửi email, báo "Tạo tài khoản thành công".

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T | T | T | T |
| C2 | – | F | T | T | T | T | T | T | T |
| C3 | – | – | F | T | T | T | T | T | T |
| C4 | – | – | – | F | T | T | T | T | T |
| C5 | – | – | – | – | F | T | T | T | T |
| C6 | – | – | – | – | – | F | T | T | T |
| C7 | – | – | – | – | – | – | F | T | T |
| C8 | – | – | – | – | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 | A7 | A8 | A9 |
| Giá trị kiểm thử (từ mục a–c) | dữ liệu chuẩn | X1-R1 (trống, chỉ khoảng trắng), ca hai trường sai | X2-R1 | X3-R1 | X1-R2 (N1, N2), X1-R3 | X1-R4 (N4, N5) | X2-R2, X2-R3 | dữ liệu chuẩn | các giá trị hợp lệ của X1–X3 |
| Số ca kiểm thử | 1 | 3 | 1 | 1 | 3 | 2 | 2 | 1 | 4 |

*Kiểm tra đầy đủ:* 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 256 = 2⁸.

*Số ca của luật R9 (thành công):* theo quy tắc giá trị biên, mỗi lần chỉ cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: X1 nom (`long.dv@tlu.edu.vn`, 18 ký tự), X2-V1 (`CB010`), X3-V1 (`Cán bộ nhân sự`).
- X1 chạy qua max-, max: **2** ca. X2, X3 không có biên.
- 1 ca chuẩn hóa Email (`"  Long.DV@TLU.edu.vn "` → lưu `long.dv@tlu.edu.vn`), là đại diện thứ hai của X1-V1.
- R9 = 1 + 2 + 1 = **4** ca; mọi giá trị hợp lệ của X1–X3 đều xuất hiện ít nhất một lần.

*Số ca của luật R2:* 2 giá trị của X1-R1 (trống, chỉ khoảng trắng) + 1 ca cố ý sai **hai** trường (Email trống và chưa chọn Vai trò) để kiểm tra RB2 "gặp lỗi đầu tiên thì dừng, chỉ báo lỗi đó, giữ dữ liệu đã nhập" = **3** ca. Ca này là ngoại lệ có chủ đích của quy tắc "mỗi ca chỉ thay một giá trị", vì RB2 chỉ quan sát được khi có từ hai lỗi trở lên.

*Kết luận:* bảng quyết định có 9 luật, suy ra **1 + 3 + 1 + 1 + 3 + 2 + 2 + 1 + 4 = 18 ca kiểm thử** (13 ca không hợp lệ / hủy, 1 ca lưu nhưng không gửi được email, 4 ca thành công). Tổng này khớp với số giá trị kiểm thử của các biến: 7 giá trị không hợp lệ của X1 + 3 của X2 + 1 của X3 + 1 ca hai trường sai (RB2) + 1 ca hủy + 1 ca gửi email thất bại + 4 ca thành công = 18.

*Sơ đồ chuyển trạng thái:* không áp dụng cho chức năng này – Use Case chỉ tạo tài khoản ở một trạng thái khởi tạo duy nhất ("Đang hoạt động"); các sự kiện làm đổi trạng thái tài khoản (khóa / mở khóa, đổi mật khẩu) thuộc chức năng khác, ngoài phạm vi (mục a).

**e) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* đăng nhập bằng tài khoản Quản trị viên. "Dữ liệu chuẩn" = Email `long.dv@tlu.edu.vn`, Hồ sơ `CB010 - Đỗ Văn Long`, Vai trò `Cán bộ nhân sự`. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với dữ liệu chuẩn. CSDL có sẵn (khôi phục trước mỗi ca): tài khoản `cb002` dùng email `binh.tt@tlu.edu.vn`; hồ sơ `CB004 - Phạm Thị Dung` đã có tài khoản `cb004`; hồ sơ `CB010` chưa có tài khoản; không có hồ sơ `CB998`. Dịch vụ gửi thư hoạt động bình thường, trừ ca TC_UC1.5_12. `E(m)` là chuỗi Email biên ở mục a. Ngoại lệ có chủ đích: TC_UC1.5_18 thay hai giá trị để kiểm tra RB2.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.5_01** | Nhấn "Hủy" trên biểu mẫu | R1 | 1. Tại danh sách tài khoản, nhấn "Thêm mới người dùng".<br>2. Nhập dữ liệu chuẩn.<br>3. Nhấn "Hủy". | Dữ liệu chuẩn | Quay lại danh sách tài khoản; không có tài khoản `cb010`. |
| **TC_UC1.5_02** | Email để trống | R2 – X1-R1 | 1. Nhấn "Thêm mới người dùng".<br>2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Lưu". | Email: *(trống)* | Báo "Vui lòng nhập Email"; quay lại biểu mẫu, không tạo tài khoản. |
| **TC_UC1.5_03** | Chưa chọn hồ sơ nhân sự | R3 – X2-R1 | Như TC_UC1.5_02. | Hồ sơ: *(chưa chọn)* | Báo "Vui lòng chọn hồ sơ nhân sự"; không tạo tài khoản. |
| **TC_UC1.5_04** | Chưa chọn vai trò | R4 – X3-R1 | Như TC_UC1.5_02. | Vai trò: *(chưa chọn)* | Báo "Vui lòng chọn vai trò"; không tạo tài khoản. |
| **TC_UC1.5_05** | Email thiếu ký tự `@` | R5 – X1-R2 (N1) | Như TC_UC1.5_02. | Email: `long.dvtlu.edu.vn` | Báo "Email không đúng định dạng"; không tạo tài khoản. |
| **TC_UC1.5_06** | Email thiếu tên miền sau `@` | R5 – X1-R2 (N2) | Như TC_UC1.5_02. | Email: `long.dv@` | Báo "Email không đúng định dạng"; không tạo tài khoản. |
| **TC_UC1.5_07** | Email dài 256 ký tự (max+) | R5 – X1-R3 | Như TC_UC1.5_02. | Email: `E(60)` (256 ký tự) | Báo "Email không được vượt quá 255 ký tự"; không tạo tài khoản. |
| **TC_UC1.5_08** | Email trùng email đã có | R6 – X1-R4 (N4) | Như TC_UC1.5_02. | Email: `binh.tt@tlu.edu.vn` | Báo "Email đã tồn tại"; không tạo tài khoản, tài khoản `cb002` không đổi. |
| **TC_UC1.5_09** | Email trùng nhưng khác chữ hoa / thường | R6 – X1-R4 (N5) | Như TC_UC1.5_02. | Email: `Binh.TT@tlu.edu.vn` | Như TC_UC1.5_08. |
| **TC_UC1.5_10** | Hồ sơ nhân sự không tồn tại | R7 – X2-R2 (N2) | Như TC_UC1.5_02 (gõ mã hồ sơ vào ô tìm kiếm). | Hồ sơ: `CB998` | Báo "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"; không tạo tài khoản. |
| **TC_UC1.5_11** | Hồ sơ đã có tài khoản | R7 – X2-R3 (N3) | Như TC_UC1.5_02. | Hồ sơ: `CB004 - Phạm Thị Dung` | Như TC_UC1.5_10; hồ sơ `CB004` vẫn chỉ liên kết tài khoản `cb004`. |
| **TC_UC1.5_12** | Gửi email mật khẩu tạm thời thất bại | R8 | Tiền đề: tắt dịch vụ gửi thư trên môi trường kiểm thử.<br>1–3. Như TC_UC1.5_02 với dữ liệu chuẩn. | Dữ liệu chuẩn | Báo "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau."; tài khoản `cb010` vẫn được lưu và liên kết hồ sơ `CB010`; không có email gửi đi. |
| **TC_UC1.5_13** | Thêm thành công – giá trị danh nghĩa | R9 – nom | 1–3. Như TC_UC1.5_02 với dữ liệu chuẩn.<br>4. Kiểm tra hộp thư của Email. | Email: `long.dv@tlu.edu.vn` (18 ký tự), Hồ sơ `CB010`, Vai trò `Cán bộ nhân sự` | Báo "Tạo tài khoản thành công"; tài khoản `cb010` hiện trong danh sách, trạng thái khởi tạo "Đang hoạt động", vai trò Cán bộ nhân sự, liên kết hồ sơ `CB010`; ghi lịch sử; hộp thư nhận email chứa mật khẩu tạm thời. |
| **TC_UC1.5_14** | Email dài 254 ký tự (max-) | R9 – X1 max- | Như TC_UC1.5_13. | Email: `E(58)` (254 ký tự), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu đủ 254 ký tự (không bị cắt). |
| **TC_UC1.5_15** | Email dài 255 ký tự (max) | R9 – X1 max | Như TC_UC1.5_13. | Email: `E(59)` (255 ký tự), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu đủ 255 ký tự (không bị cắt). |
| **TC_UC1.5_16** | Email có khoảng trắng đầu/cuối và chữ hoa | R9 – X1-V1 (chuẩn hóa) | Như TC_UC1.5_13. | Email: `"  Long.DV@TLU.edu.vn "` (2 khoảng trắng đầu, 1 khoảng trắng cuối), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu là `long.dv@tlu.edu.vn` (đã bỏ khoảng trắng, chữ thường); email mật khẩu gửi tới `long.dv@tlu.edu.vn`. |
| **TC_UC1.5_17** | Email chỉ gồm khoảng trắng | R2 – X1-R1 (N3) | Như TC_UC1.5_02. | Email: `"   "` (3 khoảng trắng) | Báo "Vui lòng nhập Email"; không tạo tài khoản. |
| **TC_UC1.5_18** | Hai trường sai cùng lúc – chỉ báo lỗi đầu tiên | R2 – RB2 | 1. Nhấn "Thêm mới người dùng".<br>2. Để trống Email, chọn Hồ sơ `CB010`, không chọn Vai trò.<br>3. Nhấn "Lưu". | Email: *(trống)*, Hồ sơ: `CB010 - Đỗ Văn Long`, Vai trò: *(chưa chọn)* | Chỉ báo "Vui lòng nhập Email" (không báo "Vui lòng chọn vai trò"); biểu mẫu vẫn giữ Hồ sơ `CB010` đã chọn; không tạo tài khoản. |


**1.6. Use Case: Ghi nhận đánh giá cho nhân sự**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.6: GHI NHẬN ĐÁNH GIÁ CHO NHÂN SỰ

**a) Mục đích và phạm vi**

- *Mục đích:* ghi nhận các quyết định khen thưởng hoặc kỷ luật đối với nhân sự đang làm việc, lưu vào hồ sơ cá nhân để phục vụ tra cứu, xét chế độ đãi ngộ và theo dõi lịch sử thay đổi.
- *Người dùng:* Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần ghi nhận **một** bản đánh giá (Khen thưởng hoặc Kỷ luật) cho **một** nhân sự chưa thôi việc. Hình thức biểu mẫu rẽ nhánh theo loại đánh giá: Khen thưởng yêu cầu thông tin quyết định và tùy chọn số tiền thưởng; Kỷ luật yêu cầu lý do và hình thức xử lý (không có số quyết định hay tiền thưởng).
- *Cách dùng:* chọn chức năng "Thêm đánh giá khen thưởng hoặc kỷ luật" → nhập Mã nhân sự, chọn Loại đánh giá (Khen thưởng / Kỷ luật) → nhấn "Tiếp tục" (hoặc "Hủy") → nhập biểu mẫu tương ứng → nhấn "Lưu" (hoặc "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Mã nhân sự | Chuỗi ký tự (bỏ khoảng trắng đầu/cuối) | Có | Mã của một hồ sơ nhân sự đã có trong CSDL | – | Trạng thái làm việc khác `"Đã thôi việc"` | Trống: "Vui lòng nhập mã nhân sự"; không tồn tại: "Không tìm thấy nhân sự"; đã thôi việc: "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." |
| X2 | Loại đánh giá | Nút chọn (mặc định Khen thưởng) | Có | Một trong 2 giá trị: `Khen thưởng`, `Kỷ luật` | – | Quyết định nhóm trường hiển thị và kiểm tra trên biểu mẫu | – |
| X3 | Tên đánh giá (Tên khen thưởng / Tên kỷ luật) | Chuỗi ký tự (bỏ khoảng trắng đầu/cuối) | Có | Có ít nhất một ký tự khác khoảng trắng *(giả định)* | `1 ≤ độ dài ≤ 255` ký tự (sau khi bỏ khoảng trắng đầu/cuối) | – | Trống hoặc chỉ khoảng trắng: "Tên khen thưởng không được để trống" / "Tên kỷ luật không được để trống"; quá dài: "Tên đánh giá không được vượt quá 255 ký tự" *(giả định)* |
| X4 | Ngày quyết định | Ngày `dd/mm/yyyy` | Có | Ngày có thật trên lịch, đúng định dạng `dd/mm/yyyy` | `Ngày tuyển dụng nhân sự ≤ Ngày quyết định ≤ hôm nay` *(giả định semantic: không trước ngày nhân sự được tuyển dụng và không ở tương lai)* | – | Trống: "Ngày quyết định không được để trống"; không có thật / sai định dạng: "Ngày quyết định không hợp lệ"; trước ngày tuyển dụng: "Ngày quyết định không được trước ngày tuyển dụng của nhân sự"; sau hôm nay: "Ngày quyết định không được sau ngày hiện tại" |
| X5 | Số quyết định | Chuỗi ký tự (bỏ khoảng trắng đầu/cuối) | Có (chỉ khi X2 = `Khen thưởng`) | Có ít nhất một ký tự khác khoảng trắng | `1 ≤ độ dài ≤ 50` ký tự | Duy nhất trong **cùng năm của X4** đối với **cùng nhân sự X1** (nhân sự khác hoặc năm khác được phép trùng) | Trống: "Số quyết định không được để trống"; quá dài: "Số quyết định không được vượt quá 50 ký tự"; trùng cùng nhân sự trong cùng năm: `Số quyết định "<X5>" đã tồn tại trong năm <năm>. Vui lòng sử dụng số quyết định khác.` |
| X6 | Số tiền thưởng | Chuỗi số thực không âm | Không (chỉ khi X2 = `Khen thưởng`) | Số không âm, tối đa 2 chữ số thập phân | `Số tiền thưởng ≥ 0` | *(Giả định semantic)* Nếu `Loại khen thưởng` (X7) là `"Khen thưởng tinh thần"` thì phải để trống hoặc `= 0` | Sai định dạng / âm / quá 2 chữ số thập phân: "Số tiền thưởng phải là số không âm, tối đa 2 chữ số thập phân"; vi phạm loại tinh thần: "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0" |
| X7 | Loại & mô tả bắt buộc theo nhóm | Chuỗi ký tự (bỏ khoảng trắng đầu/cuối) | Có | Khen thưởng: `Loại khen thưởng` (ví dụ `"Khen thưởng vật chất"`, `"Khen thưởng tinh thần"`), `Nội dung`; Kỷ luật: `Loại kỷ luật`, `Lý do`, `Hình thức xử lý` | `1 ≤ độ dài ≤ 255` với Loại và Hình thức xử lý; Nội dung/Lý do không rỗng | – | Thiếu trường nào báo đúng thông báo `"<Tên trường> không được để trống"`; Loại / Hình thức xử lý quá 255 ký tự: `"<Tên trường> không được vượt quá 255 ký tự"` *(giả định)* |
| X8 | Cài đặt hiển thị | 2 hộp chọn (`Hiển thị với Cán bộ/Giảng viên`, `Hiển thị với Phòng TCKT`) | Không | Đúng / Sai (mặc định đều Đúng) | – | Quyết định quyền xem của nhân sự và Phòng TCKT | – |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 → biểu mẫu chi tiết | Khi nhấn "Tiếp tục" ở bước tra cứu, kiểm tra X1 (trống → tồn tại → chưa `"Đã thôi việc"`). X1 không hợp lệ thì chặn lại, không mở biểu mẫu chi tiết. |
| RB2 | Nút "Hủy" | Nhấn "Hủy" ở bước tra cứu hoặc trên biểu mẫu chi tiết thì đóng hộp thoại, không kiểm tra tiếp, không lưu. |
| RB3 | X2 → X3, X5, X6, X7 | Khi nhấn "Lưu", nếu `X2 = "Kỷ luật"` thì hệ thống chỉ kiểm tra X3, X4 và nhóm X7 (Loại, Lý do, Hình thức xử lý); nếu `X2 = "Khen thưởng"` thì kiểm tra X7 (Loại khen thưởng, Nội dung), X3, X4, X5 (độ dài), X6; báo lỗi ở **trường sai đầu tiên** *(giả định)*, giữ dữ liệu đã nhập. |
| RB4 | X4 ↔ X1 (semantic) | Ngày quyết định phải nằm trong `[Ngày tuyển dụng của nhân sự X1 .. hôm nay]` *(giả định)*; kiểm tra ngay ở bước xác thực biểu mẫu. |
| RB5 | X6 ↔ X7 (semantic) | Nếu `Loại khen thưởng = "Khen thưởng tinh thần"` thì `X6` không được lớn hơn 0 *(giả định)*. |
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

*Cách làm:* xét lần lượt từng biến X1–X8 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu*; (3) **giá trị biên** cho độ dài, khoảng ngày và số tiền; (4) **bảng quyết định của biến**. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng** và **bảng ca kiểm thử**. Ngày thực hiện kiểm thử (hôm nay) là `09/10/2026`.

*Lưu ý về ngày:* các giá trị biên ngày gắn với "hôm nay" (`max-` = hôm qua, `max` = hôm nay, `max+` = ngày mai) tính theo **ngày chạy thực tế**; các bảng dưới dùng `09/10/2026` làm ví dụ, khi chạy lại phải dịch các giá trị này theo ngày chạy. Các ngày không gắn với hôm nay (ngày tuyển dụng, ngày QĐ đã có trong CSDL, `29/02/2024`, `29/02/2026`) giữ nguyên.

**a) Xét biến X1 – Mã nhân sự**

*Ràng buộc:* bắt buộc; tồn tại trong CSDL; trạng thái làm việc khác `"Đã thôi việc"`.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | Tồn tại trong CSDL, chưa thôi việc | Có | `CB2026001` (tuyển dụng `01/09/2020`) | Mở biểu mẫu chi tiết |
| X1-N1 | Để trống hoặc chỉ khoảng trắng | Không | *(trống)* | "Vui lòng nhập mã nhân sự" |
| X1-N2 | Có dữ liệu nhưng không có trong CSDL | Không | `CB999999` | "Không tìm thấy nhân sự" |
| X1-N3 | Có trong CSDL nhưng `"Đã thôi việc"` | Không | `CB2025108` | "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc." |

*Giá trị biên:* không có (mã định danh).

*Bảng quyết định của biến X1:* **C1** có dữ liệu; **C2** tồn tại trong CSDL; **C3** chưa thôi việc. **A1** "Vui lòng nhập mã nhân sự"; **A2** "Không tìm thấy nhân sự"; **A3** "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc."; **A4** hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X1-N1 | X1-N2 | X1-N3 | X1-V1 |
| Số giá trị | 1 | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³. *Kết luận X1:* 4 vùng, 4 luật → **4 giá trị kiểm thử**. *Giải thích:* mỗi luật ứng đúng một vùng nên 1 giá trị/luật; không có BVA vì mã nhân sự là tập không có thứ tự.

**b) Xét biến X2 – Loại đánh giá**

*Ràng buộc:* chọn `Khen thưởng` hoặc `Kỷ luật`. *Phân vùng:* `X2-V1` (`Khen thưởng`), `X2-V2` (`Kỷ luật`) – đều hợp lệ. *Giá trị biên:* không có.

*Bảng quyết định của biến X2:* **C1** Loại là `Khen thưởng` → R1 (`T`: `X2-V1`), R2 (`F`: `X2-V2`). Tổng 2 = 2¹ → **2 giá trị kiểm thử**. *Giải thích:* X2 là tập 2 giá trị rời rạc, không có thứ tự nên không có BVA; cả hai đều hợp lệ và mở hai nhánh kiểm tra khác nhau (RB3).

**c) Xét biến X3 – Tên đánh giá**

*Ràng buộc:* bắt buộc; có ký tự khác khoảng trắng; `1 ≤ độ dài ≤ 255`.

*Phân vùng tương đương:* `X3-V1` có ký tự khác khoảng trắng (`T×128`); `X3-N1` để trống; `X3-N2` chỉ gồm khoảng trắng (`"   "`).

*Giá trị biên* độ dài (`1..255`, áp dụng cho `X3-V1`): `min- = 0` (trùng `X3-N1`), `min = 1` (`"A"`), `min+ = 2` (`"AB"`), `nom = 128` (`T×128`), `max- = 254` (`T×254`), `max = 255` (`T×255`), `max+ = 256` (`T×256`).

*Bảng quyết định của biến X3:* **C1** có ký tự khác khoảng trắng; **C2** `độ dài ≤ 255`. **A1** báo tên đánh giá không được để trống; **A2** "Tên đánh giá không được vượt quá 255 ký tự"; **A3** hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X3-N1, X3-N2 | max+ = 256 | min = 1, min+ = 2, nom = 128, max- = 254, max = 255 |
| Số giá trị | 2 | 1 | 5 |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2². *Kết luận X3:* 3 vùng, 3 luật → **8 giá trị kiểm thử** (3 không hợp lệ, 5 hợp lệ).

*Vì sao 8 giá trị:* BVA biên thường 4n+1 với n = 1 cho 5 giá trị hợp lệ (`min, min+, nom, max-, max`), thêm `max+` không hợp lệ; `min-` = 0 trùng X3-N1 nên không tính riêng; X3-N2 là vùng nội dung riêng (chỉ khoảng trắng). Giá trị X3-N1 được thử thêm một lần ở nhánh Kỷ luật (TC_UC1.6_43) vì thông báo khác ("Tên kỷ luật không được để trống"), không phải giá trị mới.

**d) Xét biến X4 – Ngày quyết định**

*Ràng buộc:* bắt buộc; ngày có thật `dd/mm/yyyy`; `Ngày tuyển dụng (01/09/2020) ≤ Ngày quyết định ≤ hôm nay (09/10/2026)`.

*Phân vùng tương đương:* `X4-V1` đúng định dạng, là ngày có thật (`15/05/2026`; ngày đặc biệt năm nhuận `29/02/2024`); `X4-N1` để trống; `X4-N2` sai định dạng hoặc ngày không có thật (`31/02/2026`; `29/02/2026` – năm 2026 không nhuận).

*Giải thích:* cặp `29/02/2024` (hợp lệ) / `29/02/2026` (không hợp lệ) là giá trị đặc biệt của kiểu ngày, kiểm tra hệ thống xét đúng năm nhuận chứ không chỉ kiểm tra `ngày ≤ 29` cho tháng 2.

*Giá trị biên* khoảng ngày `[01/09/2020 .. 09/10/2026]` (bước 1 ngày):

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `31/08/2020` | `01/09/2020` | `02/09/2020` | `15/05/2026` | `08/10/2026` | `09/10/2026` | `10/10/2026` |

*Về `nom`:* điểm giữa thật của khoảng là `20/09/2023` (khoảng dài 2229 ngày). Nhóm chọn `15/05/2026` làm **giá trị danh nghĩa** (vẫn nằm trong khoảng, xa cả hai biên) vì bộ chuẩn cần Ngày QĐ thuộc năm `2026` để các ca trùng Số QĐ theo năm (X5-V2, X5-V3, X5-N2) và Số QĐ danh nghĩa có hậu tố `-2026` có nghĩa.

*Bảng quyết định của biến X4:* **C1** có nhập; **C2** ngày có thật; **C3** `≥ Ngày tuyển dụng`; **C4** `≤ hôm nay`. **A1** trống; **A2** không hợp lệ; **A3** trước ngày tuyển dụng; **A4** sau ngày hiện tại; **A5** hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 |
| Giá trị kiểm thử lấy từ | X4-N1 | X4-N2 (`31/02/2026`, `29/02/2026`) | min- | max+ | min, min+, nom, max-, max, `29/02/2024` |
| Số giá trị | 1 | 2 | 1 | 1 | 6 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴. *Kết luận X4:* 3 vùng, 5 luật → **11 giá trị kiểm thử** (5 không hợp lệ, 6 hợp lệ).

*Vì sao 11 giá trị:* BVA biên thường 4n+1 (n = 1) cho 5 giá trị hợp lệ, cộng `min-`, `max+` (biên mạnh) ở R3, R4; R1 có 1 giá trị; R2 và R5 thêm cặp ngày 29/02 đặc biệt. Ngày `max+` được thử thêm ở nhánh Kỷ luật (TC_UC1.6_44) để xác nhận nhánh này cũng kiểm tra X4 (RB3), không phải giá trị mới.

**e) Xét biến X5 – Số quyết định (khi X2 = Khen thưởng)**

*Ràng buộc:* bắt buộc; `1 ≤ độ dài ≤ 50`; chưa trùng cho cùng nhân sự `X1` trong cùng năm của `X4`.

*Phân vùng tương đương* (gộp nội dung với điều kiện trùng CSDL theo `(X1, năm(X4))`):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X5-V1 | Có dữ liệu, chưa từng tồn tại cho nhân sự nào | Có | `1020/QĐ-ĐHTL-TCCB-KT-2026` (25 ký tự) |
| X5-V2 | Trùng số QĐ của **cùng nhân sự `X1`** nhưng **khác năm** | Có | `010/QĐ-KT-2025` (đã dùng cho `CB2026001` năm 2025, nay `X4` năm 2026) |
| X5-V3 | Trùng số QĐ cùng năm `2026` nhưng của **nhân sự khác** | Có | `200/QĐ-KT-2026` (đã dùng cho `CB2026002` năm 2026) |
| X5-N1 | Để trống hoặc chỉ khoảng trắng | Không | *(trống)*; `"   "` (3 khoảng trắng) |
| X5-N2 | Trùng số QĐ của **cùng nhân sự `X1` trong cùng năm của `X4`** | Không | `099/QĐ-KT-2026` (đã dùng cho `CB2026001` năm 2026) |

*Giá trị biên* độ dài (`1..50`, áp dụng cho `X5-V1`): `min- = 0` (trùng `X5-N1`), `min = 1` (`"1"`), `min+ = 2` (`"12"`), `nom = 25` (`1020/QĐ-ĐHTL-TCCB-KT-2026`), `max- = 49` (`nom + X×24`), `max = 50` (`nom + X×25`), `max+ = 51` (`nom + X×26`). *Giải thích:* `nom = 25` là điểm giữa (làm tròn xuống) của `1..50`; chuỗi `max-`, `max`, `max+` nối thêm chữ `X` vào `nom` nên chỉ độ dài thay đổi, nội dung vẫn thuộc X5-V1 (độ dài đã kiểm bằng Python: 25 / 49 / 50 / 51).

*Bảng quyết định của biến X5:* **C1** có dữ liệu; **C2** `độ dài ≤ 50`; **C3** chưa trùng `(X1, X5, năm(X4))`.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | "Số quyết định không được để trống" | "Số quyết định không được vượt quá 50 ký tự" | Báo trùng số quyết định trong năm | Hợp lệ |
| Giá trị kiểm thử lấy từ | X5-N1 (trống, chỉ khoảng trắng) | max+ = 51 | X5-N2 | min, min+, nom, max-, max (X5-V1) và X5-V2, X5-V3 |
| Số giá trị | 2 | 1 | 1 | 7 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³. *Kết luận X5:* 5 vùng, 4 luật → **11 giá trị kiểm thử** (4 không hợp lệ, 7 hợp lệ).

*Vì sao 11 giá trị:* R4 gồm 5 giá trị BVA biên thường 4n+1 (n = 1) cộng 2 vùng hợp lệ theo CSDL (X5-V2, X5-V3) vì ràng buộc duy nhất có hai chiều (nhân sự, năm) cần thử riêng từng chiều; R1 có 2 đại diện (trống, chỉ khoảng trắng); R2 là `max+`; R3 là X5-N2.

**f) Xét biến X6 – Số tiền thưởng (khi X2 = Khen thưởng)**

*Ràng buộc:* không bắt buộc; số không âm tối đa 2 chữ số thập phân; nếu `Loại khen thưởng = "Khen thưởng tinh thần"` thì phải để trống hoặc `= 0`.

*Phân vùng tương đương:* `X6-V1` để trống; `X6-V2` số không âm tối đa 2 chữ số thập phân (`1500000.50`; `0` kèm Loại `"Khen thưởng tinh thần"`); `X6-N1` sai định dạng: quá 2 chữ số thập phân (`1000.123`) hoặc không phải số (`abc`); `X6-N2` số dương nhưng `Loại = "Khen thưởng tinh thần"` (`500000`; `0.01`).

*Giá trị biên* cận dưới một phía `≥ 0`, bước `0.01` (vì cho phép 2 chữ số thập phân): `min- = -0.01` (âm), `min = 0`, `min+ = 0.01`, `nom = 1500000.50`. Không có `max-`, `max`, `max+` vì đặc tả không đặt cận trên (cận một phía nên ít hơn 4n+1). Với `Loại = "Khen thưởng tinh thần"` (RB5) khoảng hợp lệ thu về `[0 .. 0]`: `max = 0` hợp lệ, `max+ = 0.01` vi phạm RB5.

*Bảng quyết định của biến X6:* **C1** có nhập; **C2** đúng định dạng (≤ 2 thập phân); **C3** `≥ 0`; **C4** `X7 ≠ "Khen thưởng tinh thần"` hoặc `X6 = 0`.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | Hợp lệ (trống) | Báo sai định dạng số tiền | Báo sai định dạng số tiền | "Khen thưởng tinh thần không được nhập số tiền thưởng lớn hơn 0" | Hợp lệ |
| Giá trị kiểm thử lấy từ | X6-V1 | X6-N1 (`1000.123`, `abc`) | min- = -0.01 | X6-N2 (`500000`, biên RB5 `0.01`) | min = 0, min+ = 0.01, nom = 1500000.50, biên RB5 `0` (tinh thần) |
| Số giá trị | 1 | 2 | 1 | 2 | 4 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴. *Kết luận X6:* 4 vùng, 5 luật → **10 giá trị kiểm thử** (5 không hợp lệ, 5 hợp lệ).

*Vì sao 10 giá trị:* R2 có 2 kiểu sai định dạng (quá 2 chữ số thập phân, không phải số – lớp "không phải là số" điển hình của phân vùng); R3 là `min-`; R4 có đại diện `500000` và biên `0.01` của RB5; R5 gồm `min, min+, nom` cộng biên `0` của RB5; R1 là ô trống (không bắt buộc).

**g) Xét biến X7 – Loại & mô tả bắt buộc theo nhóm và X8 – Cài đặt hiển thị**

*Phân vùng X7:* `X7-V1` Khen thưởng vật chất (đủ Loại, Nội dung); `X7-V2` Khen thưởng tinh thần (đủ Loại, Nội dung, X6 trống); `X7-V3` Kỷ luật (đủ Loại kỷ luật, Lý do, Hình thức xử lý, độ dài `1..255`); `X7-N1` Khen thưởng thiếu Loại; `X7-N2` Khen thưởng thiếu Nội dung; `X7-N3` Kỷ luật thiếu Lý do; `X7-N4` Kỷ luật thiếu Hình thức xử lý; `X7-N5` Kỷ luật thiếu Loại kỷ luật; `X7-N6` Hình thức xử lý quá 255 ký tự.

*Giá trị biên* độ dài `1..255` của Hình thức xử lý (đại diện cho các trường Loại / Hình thức có cùng ràng buộc; không lặp lại BVA cho từng trường để tránh nhân bản ca cùng một logic): `min- = 0` (trùng `X7-N4`), `min = 1` (`K`), `min+ = 2` (`KT`), `nom = 11` (`Khiển trách`), `max- = 254` (`H×254`), `max = 255` (`H×255`), `max+ = 256` (`H×256`, thuộc `X7-N6`).

*Bảng quyết định X7:* **C1** `X2 = Khen thưởng`; **C2** đủ các trường bắt buộc tương ứng và đúng độ dài → R1 (`T, T`: `X7-V1, X7-V2` → 2 HL), R2 (`T, F`: `X7-N1, X7-N2` → 2 KHL), R3 (`F, T`: `X7-V3` với `nom` cộng `min, min+, max-, max` → 5 HL), R4 (`F, F`: `X7-N3, X7-N4, X7-N5`, `max+` → 4 KHL). Tổng 4 = 2² → **13 giá trị kiểm thử** (6 không hợp lệ, 7 hợp lệ).

*Vì sao 13 giá trị:* mỗi trường bắt buộc khi thiếu cho một thông báo riêng (`"<Tên trường> không được để trống"`) nên mỗi trường là một vùng không hợp lệ (5 vùng); BVA biên thường 4n+1 của Hình thức xử lý cho 5 giá trị hợp lệ ở R3 (trong đó `nom` chính là X7-V3) và `max+` ở R4.

*X8 (Cài đặt hiển thị):* `X8-V1` Đúng/Đúng (mặc định), `X8-V2` Sai/Sai (bỏ tích cả hai) → **2 giá trị hợp lệ**. *Giải thích:* hai hộp chọn kiểu Boolean nên không có BVA và không có vùng không hợp lệ; chọn hai tổ hợp đối lập để thấy cả hai trạng thái của mỗi hộp được lưu đúng.

**h) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của từng biến ở mục a–g). Thứ tự kiểm tra **phụ thuộc nhánh** theo RB3: nhánh Kỷ luật kiểm tra X3 → X4 → X7; nhánh Khen thưởng kiểm tra X7 → X3 → X4 → X5 (độ dài) → X6, sau đó mới tra trùng Số QĐ (RB6). Vì vậy bảng tách theo C3 (`X2`) trước, rồi mỗi nhánh ghi `–` cho các điều kiện chưa được xét tới; C7, C8, C9 chỉ xét ở nhánh Khen thưởng.

- **C1:** X1 hợp lệ. **C2:** Nhấn "Lưu" (không "Hủy", ở bước tra cứu hoặc trên biểu mẫu). **C3:** `X2 = "Khen thưởng"`. **C4:** Đủ trường nhóm X7 tương ứng, đúng độ dài. **C5:** Tên X3 hợp lệ. **C6:** Ngày QĐ X4 hợp lệ. **C7:** Số QĐ X5 có dữ liệu và độ dài `1..50`. **C8:** Số tiền X6 hợp lệ định dạng & semantic (RB5). **C9:** Số QĐ X5 chưa trùng `(X1, X5, năm(X4))` trong CSDL.
- **A1:** Báo lỗi X1. **A2:** Đóng hộp thoại, không lưu. **A3:** Báo lỗi Tên X3. **A4:** Báo lỗi Ngày QĐ X4. **A5:** Báo lỗi thiếu / quá dài trường Kỷ luật (X7-N3..N6). **A6:** "Ghi nhận kỷ luật thành công". **A7:** Báo lỗi thiếu trường Khen thưởng (X7-N1, N2). **A8:** Báo lỗi Số QĐ X5 (trống / quá 50 ký tự). **A9:** Báo lỗi Số tiền X6. **A10:** Báo trùng Số QĐ trong năm. **A11:** "Ghi nhận khen thưởng thành công".

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 | R11 | R12 | R13 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T | T | T | T | T | T | T | T |
| C2 | – | F | T | T | T | T | T | T | T | T | T | T | T |
| C3 | – | – | F | F | F | F | T | T | T | T | T | T | T |
| C4 | – | – | – | – | F | T | F | T | T | T | T | T | T |
| C5 | – | – | F | T | T | T | – | F | T | T | T | T | T |
| C6 | – | – | – | F | T | T | – | – | F | T | T | T | T |
| C7 | – | – | – | – | – | – | – | – | – | F | T | T | T |
| C8 | – | – | – | – | – | – | – | – | – | – | F | T | T |
| C9 | – | – | – | – | – | – | – | – | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 | A7 | A3 | A4 | A8 | A9 | A10 | A11 |
| Giá trị kiểm thử | X1-N1..N3 | chuẩn (Hủy ở 2 bước) | X3-N1 (Kỷ luật) | X4 max+ (Kỷ luật) | X7-N3..N5, X7 max+ | X2-V2, X7-V3, X8-V2, biên X7 | X7-N1, N2 | X3-R1, R2 | X4-R1..R4 | X5-R1, R2 | X6-R2..R4 | X5-R3 | các giá trị HL của Khen thưởng |
| Số ca kiểm thử | 3 | 2 | 1 | 1 | 4 | 5 | 2 | 3 | 5 | 3 | 5 | 1 | 21 |

*Kiểm tra đầy đủ:* R1 = 2⁸ = 256, R2 = 2⁷ = 128; nhánh Kỷ luật (C3 = F, 64 tổ hợp): R3 = 32, R4 = 16, R5 = 8, R6 = 8; nhánh Khen thưởng (C3 = T, 64 tổ hợp): R7 = 32, R8 = 16, R9 = 8, R10 = 4, R11 = 2, R12 = 1, R13 = 1. Tổng 256 + 128 + (32 + 16 + 8 + 8) + (32 + 16 + 8 + 4 + 2 + 1 + 1) = 512 = 2⁹.

*Số ca từng luật:* theo bảng quyết định mỗi luật có ≥ 1 ca; luật có nhiều giá trị kiểm thử (từ mục a–g) thì mỗi giá trị một ca. R2 có 2 ca vì RB2 cho phép "Hủy" ở 2 bước (tra cứu, biểu mẫu). R3, R4 mỗi luật 1 ca vì chỉ cần xác nhận nhánh Kỷ luật cũng kiểm tra X3, X4 (các giá trị còn lại của X3, X4 đã thử đủ ở R8, R9). R5 có 4 ca: thiếu Lý do, thiếu Hình thức xử lý, thiếu Loại kỷ luật, Hình thức xử lý `max+`. R9 có 5 ca: trống, `31/02/2026`, `29/02/2026`, `min-`, `max+`. R11 có 5 ca: `1000.123`, `abc`, `min- = -0.01`, `500000` (tinh thần), `0.01` (tinh thần).

*Số ca của luật R6 (Kỷ luật thành công):* 1 ca danh nghĩa (`X7-V3`, Hình thức xử lý `nom` = `Khiển trách`, kèm `X8-V2`) + 4 ca biên độ dài Hình thức xử lý (`min, min+, max-, max`) = **5 ca** (BVA biên thường 4n+1 với n = 1).

*Số ca của luật R13 (Khen thưởng thành công):* 1 ca danh nghĩa (`nom` của X3, X4, X5, X6, X7-V1, X8-V1) + 4 ca biên X3 (`min, min+, max-, max`) + 4 ca biên X4 (`min, min+, max-, max`) + 4 ca biên X5 (`min, min+, max-, max`) + 2 ca cross-field HL của X5 (`X5-V2`, `X5-V3`) + 3 ca HL còn lại của X6 (`trống`, `min = 0`, `min+ = 0.01`) + 1 ca `X7-V2` (`Khen thưởng tinh thần` không tiền) + 1 ca ngày đặc biệt `29/02/2024` + 1 ca biên RB5 (`Khen thưởng tinh thần`, tiền `0`) = **21 ca**. *Vì sao:* theo BVA biên thường, mỗi lần chỉ một biến chạy qua các giá trị biên, các biến khác giữ `nom`, nên 3 biến có khoảng (X3, X4, X5) cho 1 + 4×3 = 13 ca; các ca còn lại phủ những giá trị hợp lệ chưa xuất hiện.

*Kết luận:* bảng quyết định có 13 luật, suy ra **3 + 2 + 1 + 1 + 4 + 5 + 2 + 3 + 5 + 3 + 5 + 1 + 21 = 56 ca kiểm thử** (30 ca lỗi / hủy, 26 ca thành công: 5 Kỷ luật, 21 Khen thưởng).

**i) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* đăng nhập bằng Phòng TCCB (`tccb_user`). CSDL có sẵn: `CB2026001` (đang công tác, ngày tuyển dụng `01/09/2020`, đã có QĐ khen thưởng `099/QĐ-KT-2026` ngày `10/03/2026` và `010/QĐ-KT-2025` ngày `15/06/2025`); `CB2026002` (đang công tác, đã có QĐ `200/QĐ-KT-2026` ngày `20/04/2026`); `CB2025108` (`Đã thôi việc`). "Bộ chuẩn Khen thưởng": `X1 = CB2026001`, `X2 = Khen thưởng`, Loại `"Khen thưởng vật chất"`, Tên `T×128`, Ngày QĐ `15/05/2026`, Số QĐ `1020/QĐ-ĐHTL-TCCB-KT-2026` (25 ký tự), Nội dung `"Hoàn thành xuất sắc nhiệm vụ năm học"`, Tiền thưởng `1500000.50`, Hiển thị: Đúng/Đúng. "Bộ chuẩn Kỷ luật": `X1 = CB2026001`, `X2 = Kỷ luật`, Loại `Kỷ luật hành chính`, Tên `Vi phạm quy chế`, Ngày QĐ `15/05/2026`, Lý do `Đi muộn nhiều lần`, Hình thức xử lý `Khiển trách`, Hiển thị: Đúng/Đúng. Mỗi ca lỗi chỉ thay **một** giá trị so với bộ chuẩn tương ứng; CSDL được khôi phục trước mỗi ca. Ký hiệu `T×n` là chuỗi `n` chữ `T`, `X×n` là chuỗi `n` chữ `X`, `H×n` là chuỗi `n` chữ `H`. Ngày gắn với hôm nay (`08/10`, `09/10`, `10/10/2026`) phải dịch theo ngày chạy thực tế.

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
| **TC_UC1.6_46** | Hình thức xử lý 256 ký tự (max+) | R5 – X7-N6, X7 max+ | Như TC_UC1.6_43. | Hình thức xử lý: `H×256` | Báo "Hình thức xử lý không được vượt quá 255 ký tự"; không lưu. |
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

*Ghi chú:* TC_UC1.6_28, 29 đổi kèm Số QĐ (`102/QĐ-KT-2020`, `103/QĐ-KT-2020`) cho khớp năm ban hành `2020` theo thực tế nghiệp vụ (số QĐ mang hậu tố năm). Hai số này cũng chưa tồn tại trong CSDL, cùng vùng `X5-V1` với Số QĐ chuẩn, nên về mặt kỹ thuật ca vẫn chỉ đổi **một lớp** giá trị (biên của X4); kết quả mong đợi không phụ thuộc Số QĐ. TC_UC1.6_22, 36, 37 ghi lại Mã NS và Ngày QĐ của bộ chuẩn chỉ để làm rõ cặp `(nhân sự, năm)` được so khớp.


**1.7. Use Case: Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.7: BỔ NHIỆM VÀ ĐIỀU CHUYỂN NHÂN SỰ CHO ĐƠN VỊ TỔ CHỨC NHÂN SỰ

**a) Mục đích và phạm vi**

- *Mục đích:* bổ nhiệm nhân sự chưa có đơn vị công tác (trạng thái `"Đang chờ xét"`) hoặc điều chuyển nhân sự đang công tác từ đơn vị khác về đơn vị tổ chức đang chọn, gán chức vụ và ngày bắt đầu, đồng thời cập nhật đồng bộ đơn vị công tác, chức vụ và lịch sử bổ nhiệm.
- *Người dùng:* Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần bổ nhiệm / điều chuyển **một** nhân sự vào **một** đơn vị đang hoạt động; nhân sự phải có hợp đồng `"Còn hiệu lực"` hoặc `"Chờ gia hạn"`. Khi điều chuyển từ đơn vị khác, bổ nhiệm cũ tự động kết thúc vào ngày bắt đầu bổ nhiệm mới.
- *Cách dùng:* mở chi tiết đơn vị trên cây cơ cấu tổ chức → nhấn "Bổ nhiệm nhân sự" → chọn loại bổ nhiệm (`Nhân sự chờ xét` hoặc `Điều chuyển từ đơn vị khác`), chọn đơn vị nguồn (nếu điều chuyển), chọn nhân sự, chức vụ, ngày bắt đầu → nhấn "Bổ nhiệm" (hoặc "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Đơn vị đích | Chọn trên cây cơ cấu tổ chức | Có | Một đơn vị đã có trong CSDL | – | Trạng thái `"Đang hoạt động"` (không `"Giải thể"`, không `"Sáp nhập"`) | "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" |
| X2 | Loại bổ nhiệm | Hai nút chọn (mặc định `Nhân sự chờ xét`) | Có | `Nhân sự chờ xét` hoặc `Điều chuyển từ đơn vị khác` | – | – | – |
| X3 | Đơn vị nguồn | Danh sách tìm kiếm (chỉ hiện khi X2 = `Điều chuyển`) | Có khi X2 = `Điều chuyển` | Một đơn vị đang hoạt động có trong CSDL | – | Khác Đơn vị đích (`X3 ≠ X1`) | Chưa chọn: "Vui lòng chọn đơn vị nguồn để điều chuyển"; trùng X1: "Đơn vị nguồn không được trùng đơn vị đích" *(giả định)* |
| X4 | Nhân sự được chọn | Ô chọn có tìm kiếm | Có | Nhân sự có trong CSDL, không `"Đã thôi việc"` | Hợp đồng của nhân sự đang `"Còn hiệu lực"` hoặc `"Chờ gia hạn"` | Chưa bổ nhiệm ở X1; nếu X2 = `Nhân sự chờ xét` thì đang `"Đang chờ xét"`, chưa có bổ nhiệm mở; nếu X2 = `Điều chuyển` thì đang `"Đang công tác"` tại X3 | Chưa chọn: "Vui lòng nhập đầy đủ thông tin"; đã thôi việc: "Nhân sự đã thôi việc, không thể bổ nhiệm"; hợp đồng không hợp lệ: "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"; đã ở X1: "Nhân sự đã được bổ nhiệm tại đơn vị này"; không ở X3: "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; đang ở đơn vị khác mà chọn chờ xét: "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" |
| X5 | Chức vụ | Danh sách chọn (mặc định `Không chức vụ`) | Có | Một giá trị trong danh sách chức vụ (`Không chức vụ`, chức vụ quản lý, chức vụ chuyên môn) | – | *(Giả định semantic)* Chức vụ trưởng đơn vị duy nhất (`Trưởng khoa`, `Trưởng phòng`, `Trưởng bộ môn`…) không được trùng với người đang giữ chức vụ trưởng đó tại X1 | "Đơn vị đã có người giữ chức vụ trưởng, vui lòng bãi nhiệm chức vụ cũ trước khi bổ nhiệm mới" *(giả định)* |
| X6 | Ngày bắt đầu | Ngày `dd/mm/yyyy` | Có | Ngày có thật trên lịch, đúng định dạng `dd/mm/yyyy` | `Ngày bắt đầu ≥ hôm nay`; *(giả định semantic)* `Ngày bắt đầu ≥ Ngày thành lập X1` và `≤ Ngày hết hạn hợp đồng hiện tại của X4` | – | Trống: "Vui lòng nhập đầy đủ thông tin"; không có thật: "Ngày bắt đầu không hợp lệ"; `< hôm nay`: "Ngày bắt đầu không được ở trong quá khứ"; `< Ngày thành lập X1`: "Ngày bắt đầu không được trước ngày thành lập đơn vị"; `> Ngày hết hạn HĐ`: "Ngày bắt đầu không được sau ngày hết hạn hợp đồng hiện tại của nhân sự" |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 → hộp thoại | Trạng thái đơn vị đích được kiểm tra **ngay khi nhấn "Bổ nhiệm nhân sự"**: nếu đơn vị đã `"Giải thể"` / `"Sáp nhập"`, báo lỗi và không mở hộp thoại. |
| RB2 | Nút "Hủy" | Nhấn "Hủy" trên hộp thoại thì đóng hộp thoại, không kiểm tra, không lưu. |
| RB3 | X2, X3, X4, X6 | Khi nhấn "Bổ nhiệm", biểu mẫu kiểm tra: (1) khi `X2 = Điều chuyển` đã chọn `X3` và `X3 ≠ X1`; (2) đã chọn `X4` và nhập `X6`; (3) `X6` là ngày có thật và `≥ hôm nay`. |
| RB4 | X4 ↔ X1, X2, X3 | Trên máy chủ: kiểm tra lại `X1` hoạt động, `X6 ≥ hôm nay`, `X4` chưa thôi việc và hợp đồng `"Còn hiệu lực"` / `"Chờ gia hạn"`, `X4` chưa bổ nhiệm ở `X1`, rồi kiểm tra chéo theo `X2`: điều chuyển thì `X4` phải đang mở bổ nhiệm ở `X3`; bổ nhiệm mới thì `X4` phải `"Đang chờ xét"`. |
| RB5 | X1, X4, X5, X6 (semantic) | Kiểm tra `X6 ≥ Ngày thành lập X1`, `X6 ≤ Ngày hết hạn hợp đồng của X4`, và nếu `X5` là chức vụ trưởng thì `X1` chưa có người giữ chức vụ trưởng đó *(giả định)*. |
| RB6 | Transaction cập nhật | Nếu hợp lệ hết: (nếu điều chuyển) đóng bổ nhiệm cũ ở `X3` với `endedOn = X6`, tạo bổ nhiệm mới ở `X1` với `startedOn = X6`, cập nhật `currentOrgUnitId`, `currentPositionTitle`, `workStatus = "Đang công tác"`. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Đơn vị hoạt động, `X2 = Nhân sự chờ xét`, X3–X6 hợp lệ | "Bổ nhiệm thành công"; nhân sự hiện trong danh sách đơn vị X1 | Thêm bản ghi bổ nhiệm mới ở X1; nhân sự chuyển `"Đang công tác"` ở X1 với chức vụ X5 |
| Đơn vị hoạt động, `X2 = Điều chuyển`, X3–X6 hợp lệ | "Bổ nhiệm thành công"; nhân sự hiện ở X1, không còn ở X3 | Đóng bổ nhiệm cũ ở X3 (`endedOn = X6`), thêm bổ nhiệm mới ở X1; đơn vị công tác của nhân sự chuyển sang X1 |
| Đơn vị đích giải thể / sáp nhập | "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" | Không thay đổi |
| Nhấn "Hủy" | Đóng hộp thoại | Không thay đổi |
| Lỗi dữ liệu / điều kiện chéo (RB3–RB5) | Thông báo lỗi tương ứng (bảng b) | Không thay đổi |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.7: BỔ NHIỆM VÀ ĐIỀU CHUYỂN NHÂN SỰ CHO ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Cách làm:* xét từng biến X1–X6 (phân vùng theo nội dung dữ liệu, giá trị biên cho ngày bắt đầu X6, bảng quyết định của từng biến), rồi lập sơ đồ chuyển trạng thái của nhân sự, bảng quyết định toàn chức năng và bảng ca kiểm thử. Ngày thực hiện kiểm thử (hôm nay) là `09/10/2026`.

*Lưu ý về ngày:* các giá trị biên gắn với "hôm nay" (`min-` = hôm qua, `min` = hôm nay, `min+` = ngày mai của X6) tính theo **ngày chạy thực tế**; bảng dùng `09/10/2026` làm ví dụ, khi chạy lại phải dịch theo ngày chạy (kèm theo đó dịch ngày thành lập của `Đơn vị mới` và các ngày `15/10/2026`, `14/10/2026` để luôn ở sau hôm nay).

**a) Xét biến X1 – Đơn vị đích**

*Phân vùng:* `X1-V1` đang hoạt động (`Khoa CNTT` thành lập `01/09/2000`, chưa có Trưởng khoa; cùng vùng có `Khoa Cơ khí` đã có Trưởng khoa, dùng ở biến X5); `X1-N1` đã giải thể (`Trung tâm Tin học`); `X1-N2` đã sáp nhập (`Phòng Quản trị`). *Giá trị biên:* không có.

*Bảng quyết định X1:* **C1** Đơn vị đích `"Đang hoạt động"` → R1 (`T`: `X1-V1` → 1 HL), R2 (`F`: `X1-N1, X1-N2` → 2 KHL). Tổng 2 = 2¹ → **3 giá trị kiểm thử**. *Giải thích:* R2 có 2 giá trị vì "Giải thể" và "Sáp nhập" là hai trạng thái khác nhau cùng bị chặn; không có BVA vì đơn vị là tập không có thứ tự.

**b) Xét biến X2 – Loại bổ nhiệm và biến X3 – Đơn vị nguồn**

*Phân vùng X2:* `X2-V1` (`Nhân sự chờ xét`), `X2-V2` (`Điều chuyển từ đơn vị khác`). Không biên. Bảng QĐ X2: **C1** `X2 = Nhân sự chờ xét` → R1 (`T`: `X2-V1`), R2 (`F`: `X2-V2`). Tổng 2 = 2¹ → **2 giá trị kiểm thử**.

*Phân vùng X3 (khi X2 = Điều chuyển):* `X3-V1` đơn vị đang hoạt động khác X1 (`Phòng Thiết bị`); `X3-N1` chưa chọn; `X3-N2` trùng đơn vị đích (`Khoa CNTT`); `X3-N3` đơn vị không còn hoạt động (`Trung tâm Tin học` – Giải thể). Theo bảng b, X3 phải là "một đơn vị đang hoạt động" nên X3-N3 không được có trong danh sách chọn; nếu thiếu lọc, người dùng chọn được nó – ca TC_UC1.7_25 kiểm tra điều này.

*Bảng quyết định X3:* **C1** đã chọn X3 (từ danh sách đơn vị đang hoạt động); **C2** `X3 ≠ X1`. R1 (`F, –`: `X3-N1`, `X3-N3` → 2 KHL), R2 (`T, F`: `X3-N2` → 1 KHL), R3 (`T, T`: `X3-V1` → 1 HL). Tổng 2 + 1 + 1 = 4 = 2² → **4 giá trị kiểm thử**. *Giải thích:* X3-N3 xếp vào R1 vì đơn vị không hoạt động không chọn được, kết quả là ô Đơn vị nguồn vẫn trống; không có BVA (tập không có thứ tự).

**c) Xét biến X4 – Nhân sự được chọn**

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X4-V1 | `"Đang chờ xét"`, HĐ `"Còn hiệu lực"` (`01/01/2026..31/12/2027`) | Có | `CB2026010` |
| X4-V2 | `"Đang chờ xét"`, HĐ `"Chờ gia hạn"` (`01/11/2024..31/10/2026`) | Có | `CB2026012` |
| X4-V3 | `"Đang công tác"` tại `Phòng Thiết bị`, HĐ `"Còn hiệu lực"` (`01/01/2026..31/12/2027`) | Có (khi X2=V2, X3=`Phòng Thiết bị`) | `CB2026011` |
| X4-N1 | Chưa chọn nhân sự | Không | *(chưa chọn)* |
| X4-N2 | `"Đã thôi việc"` | Không | `CB2025108` |
| X4-N3 | `"Chưa hợp đồng"` hoặc `"Hết hiệu lực"` | Không | `CB2026015` |
| X4-N4 | Đã được bổ nhiệm tại chính đơn vị đích `Khoa CNTT` | Không | `CB2026001` |
| X4-N5 | Đang công tác ở đơn vị khác (`Phòng Thiết bị`) nhưng chọn mode `Nhân sự chờ xét` | Không | `CB2026011` (với mode `Nhân sự chờ xét`) |
| X4-N6 | Mode `Điều chuyển` nhưng nhân sự không đang công tác tại đơn vị nguồn X3 đã chọn | Không | `CB2026011` với X3 = `Khoa Cơ khí` (sai đơn vị nguồn); `CB2026010` (`Đang chờ xét`, chưa có đơn vị) với X3 = `Phòng Thiết bị` |
| X4-N7 | `"Đang chờ xét"` nhưng vẫn còn bổ nhiệm mở (chưa có ngày kết thúc) ở đơn vị khác | Không | `CB2026013` (còn bổ nhiệm mở ở `Phòng Thiết bị`) với mode `Nhân sự chờ xét` |

*Bảng quyết định X4:* **C1** đã chọn; **C2** chưa thôi việc; **C3** HĐ Còn hiệu lực / Chờ gia hạn; **C4** chưa ở X1; **C5** khớp trạng thái / đơn vị nguồn theo X2 → R1 (`X4-N1`), R2 (`X4-N2` ở cả hai mode X2), R3 (`X4-N3`), R4 (`X4-N4`), R5 (`X4-N5`, `X4-N6` ×2, `X4-N7`), R6 (`X4-V1, X4-V2, X4-V3`). Tổng 16 + 8 + 4 + 2 + 1 + 1 = 32 = 2⁵ → **12 giá trị kiểm thử** (9 KHL, 3 HL).

*Vì sao 12 giá trị:* mỗi vùng một đại diện (10 vùng); thêm 1 giá trị X4-N2 ở mode `Điều chuyển` và 1 giá trị X4-N6 với nhân sự `Đang chờ xét` – đây là các chuyển trạng thái không hợp lệ cần phủ ở mục f. *Ghi chú:* đặc tả không có thông báo riêng cho X4-N7; nhóm dùng chung thông báo của X4-N5 *(giả định)* vì cùng điều kiện "chưa có bổ nhiệm mở" (bảng b).

**d) Xét biến X5 – Chức vụ**

*Phân vùng:* `X5-V1` `Không chức vụ`; `X5-V2` chức vụ chuyên môn hoặc trưởng ở đơn vị chưa có trưởng (`Giảng viên`, `Trưởng khoa` tại `Khoa CNTT`); `X5-N1` chức vụ trưởng khi đơn vị đích đã có người giữ chức vụ trưởng đó (`Trưởng khoa` tại `Khoa Cơ khí`). *Giá trị biên:* không có.

*Bảng quyết định X5:* **C1** Không trùng chức vụ trưởng đang có ở X1 → R1 (`T`: `X5-V1, X5-V2` → 2 HL), R2 (`F`: `X5-N1` → 1 KHL). Tổng 2 = 2¹ → **3 giá trị kiểm thử**. *Giải thích:* R1 có 2 giá trị vì chức vụ không quản lý và chức vụ trưởng ở đơn vị chưa có trưởng đi qua hai nhánh khác nhau của ràng buộc semantic; không có BVA (danh sách không có thứ tự).

**e) Xét biến X6 – Ngày bắt đầu**

*Ràng buộc:* bắt buộc; ngày có thật; `max(hôm nay, Ngày thành lập X1) ≤ X6 ≤ Ngày hết hạn HĐ hiện tại của X4`. Với `Khoa CNTT` (thành lập `01/09/2000`), hôm nay `09/10/2026` và `CB2026010` (hết hạn HĐ `31/12/2027`), khoảng đóng hợp lệ là `[09/10/2026 .. 31/12/2027]`.

*Phân vùng:* `X6-V1` đúng định dạng, là ngày có thật (`20/05/2027`); `X6-N1` để trống; `X6-N2` ngày không có thật (`31/11/2026`); `X6-N3` ngày `≥ hôm nay` nhưng `< Ngày thành lập X1` (`10/10/2026` khi thử với `Đơn vị mới` thành lập `15/10/2026`).

*Giá trị biên* khoảng `[09/10/2026 .. 31/12/2027]` (bước 1 ngày):

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `08/10/2026` | `09/10/2026` | `10/10/2026` | `20/05/2027` | `30/12/2027` | `31/12/2027` | `01/01/2028` |

*Về `nom`:* điểm giữa thật của khoảng là `21/05/2027`; nhóm dùng `20/05/2027` (lệch 1 ngày, vẫn xa cả hai biên) làm giá trị danh nghĩa.

*Biên theo ngày thành lập:* khi ngày thành lập X1 ở sau hôm nay thì cận dưới của khoảng là ngày thành lập (`max(hôm nay, Ngày thành lập X1)`). Với `Đơn vị mới` (thành lập `15/10/2026`) xét thêm cặp biên dưới: `min- = 14/10/2026` (không hợp lệ, thuộc X6-N3) và `min = 15/10/2026` (hợp lệ). Không xét lại `min+`, `max-`, `max` cho đơn vị này vì đã phủ ở khoảng của `Khoa CNTT`.

*Bảng quyết định X6:* **C1** có nhập; **C2** ngày có thật; **C3** `≥ hôm nay`; **C4** `≥ Ngày thành lập X1`; **C5** `≤ Ngày hết hạn HĐ`.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T |
| C2 | – | F | T | T | T | T |
| C3 | – | – | F | T | T | T |
| C4 | – | – | – | F | T | T |
| C5 | – | – | – | – | F | T |
| Hành động | Trống | Không hợp lệ | Quá khứ | Trước thành lập | Sau hết hạn HĐ | Hợp lệ |
| Giá trị kiểm thử lấy từ | X6-N1 | X6-N2 | min- | X6-N3 (`10/10/2026`, biên `14/10/2026`) | max+ | min, min+, nom, max-, max, biên ngày thành lập `15/10/2026` |
| Số giá trị | 1 | 1 | 1 | 2 | 1 | 6 |

*Kiểm tra đầy đủ:* 16 + 8 + 4 + 2 + 1 + 1 = 32 = 2⁵. *Kết luận X6:* 4 vùng, 6 luật → **12 giá trị kiểm thử** (6 KHL, 6 HL).

*Vì sao 12 giá trị:* BVA biên thường 4n+1 (n = 1) cho 5 giá trị hợp lệ của khoảng `[hôm nay .. hết hạn HĐ]`, cộng `min-`, `max+` (biên mạnh); cận dưới thứ hai (ngày thành lập) thêm cặp `min-`/`min`; R1, R2 mỗi luật 1 vùng.

**f) Sơ đồ chuyển trạng thái của nhân sự**

Chức năng làm thay đổi trạng thái công tác của nhân sự nên áp dụng thêm kỹ thuật chuyển trạng thái (trạng thái xét theo đơn vị đích X1 đang mở hộp thoại).

- *Trạng thái:* **S1** `Đang chờ xét` (chưa có đơn vị); **S2** `Đang công tác` tại đơn vị A ≠ X1; **S3** `Đang công tác` tại X1; **S4** `Đã thôi việc` (trạng thái kết thúc – chuyển vào S4 do chức năng thôi việc, ngoài Use Case này).
- *Sự kiện:* **E1** Bổ nhiệm với loại `Nhân sự chờ xét` vào X1; **E2** Điều chuyển về X1 với Đơn vị nguồn = đơn vị đang công tác của nhân sự (điều kiện canh: nguồn đúng).

*Bảng trạng thái* (`–` là chuyển không hợp lệ: hệ thống báo lỗi, trạng thái giữ nguyên):

| Trạng thái hiện tại | E1 – Bổ nhiệm (chờ xét) | E2 – Điều chuyển từ đơn vị nguồn |
| :--- | :---: | :---: |
| S1 `Đang chờ xét` | S3 | – |
| S2 `Đang công tác` tại A ≠ X1 | – | S3 (đóng bổ nhiệm ở A) |
| S3 `Đang công tác` tại X1 | – | – |
| S4 `Đã thôi việc` | – | – |

*Các chuyển hợp lệ:*

| Mã | Trạng thái hiện tại | Sự kiện | Trạng thái kế tiếp | Ca kiểm thử |
| :--- | :--- | :--- | :--- | :--- |
| T1 | S1 (`CB2026010`, `CB2026012`) | E1 | S3 | TC_UC1.7_17 (và 18–22, 28) |
| T2 | S2 (`CB2026011` tại `Phòng Thiết bị`) | E2 | S3 (bổ nhiệm ở `Phòng Thiết bị` có `endedOn = X6`) | TC_UC1.7_23 |

*Các chuyển không hợp lệ (ca âm):*

| Ô | Trạng thái hiện tại | Sự kiện | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- | :--- |
| S1 × E2 | S1 (`CB2026010`) | Điều chuyển từ `Phòng Thiết bị` | "Nhân sự không đang công tác tại đơn vị nguồn đã chọn" | TC_UC1.7_29 |
| S2 × E1 | S2 (`CB2026011`) | Bổ nhiệm chờ xét | "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" | TC_UC1.7_13 |
| S2 × E2 (canh sai) | S2 (`CB2026011`) | Điều chuyển với nguồn `Khoa Cơ khí` | "Nhân sự không đang công tác tại đơn vị nguồn đã chọn" | TC_UC1.7_24 |
| S3 × E1 | S3 (`CB2026001` tại `Khoa CNTT`) | Bổ nhiệm chờ xét | "Nhân sự đã được bổ nhiệm tại đơn vị này" | TC_UC1.7_12 |
| S3 × E2 | S3 (`CB2026001`) | Điều chuyển với nguồn = `Khoa CNTT` | "Đơn vị nguồn không được trùng đơn vị đích" | TC_UC1.7_05 |
| S4 × E1 | S4 (`CB2025108`) | Bổ nhiệm chờ xét | "Nhân sự đã thôi việc, không thể bổ nhiệm" | TC_UC1.7_10 |
| S4 × E2 | S4 (`CB2025108`) | Điều chuyển từ `Phòng Thiết bị` | "Nhân sự đã thôi việc, không thể bổ nhiệm" | TC_UC1.7_30 |

*Độ phủ:* **mọi trạng thái** (yêu cầu của slide) – S1, S2 là trạng thái đầu của TC_UC1.7_17, 23; S3 là trạng thái sau của hai ca này và trạng thái đầu của TC_UC1.7_12; S4 ở TC_UC1.7_10 → 4/4 trạng thái. **Mọi chuyển hợp lệ** (0-switch, *mở rộng ngoài slide*): T1, T2 → 2/2. Cả 6/6 ô `–` của bảng trạng thái đều có ca âm. Không có chuỗi 2 chuyển liên tiếp trong một lần thao tác (S3 là đích của Use Case) nên không xét 1-switch.

**g) Bảng quyết định cho toàn bộ chức năng**

- **C1:** X1 `"Đang hoạt động"`. **C2:** Nhấn "Bổ nhiệm" (không "Hủy"). **C3:** Nếu điều chuyển, X3 đã chọn (đơn vị đang hoạt động) và `X3 ≠ X1`. **C4:** X4 đã chọn và X6 có dữ liệu. **C5:** X6 ngày có thật và `≥ hôm nay`. **C6:** X4 chưa thôi việc và HĐ `"Còn hiệu lực"` / `"Chờ gia hạn"`. **C7:** X4 chưa ở X1 và đúng trạng thái/đơn vị nguồn theo X2. **C8:** X6 nằm trong `[Ngày thành lập X1 .. Ngày hết hạn HĐ X4]`. **C9:** X5 không trùng chức vụ trưởng đang có ở X1.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T | T | T | T | T |
| C2 | – | F | T | T | T | T | T | T | T | T |
| C3 | – | – | F | T | T | T | T | T | T | T |
| C4 | – | – | – | F | T | T | T | T | T | T |
| C5 | – | – | – | – | F | T | T | T | T | T |
| C6 | – | – | – | – | – | F | T | T | T | T |
| C7 | – | – | – | – | – | – | F | T | T | T |
| C8 | – | – | – | – | – | – | – | F | T | T |
| C9 | – | – | – | – | – | – | – | – | F | T |
| Hành động | Lỗi X1 | Đóng hộp thoại | Lỗi X3 | Thiếu X4/X6 | Lỗi X6 | Lỗi X4 (HĐ/thôi việc) | Lỗi X4 (trùng/nguồn) | Lỗi X6 (semantic) | Lỗi X5 (semantic) | Thành công |
| Giá trị kiểm thử | X1-N1, N2 | chuẩn | X3-N1, N2, N3 | X4-N1, X6-N1 | X6-N2, min- | X4-N2 (×2), N3 | X4-N4, N5, N6 (×2), N7 | X6-N3 (×2), max+ | X5-N1 | các giá trị HL |
| Số ca kiểm thử | 2 | 1 | 3 | 2 | 2 | 3 | 5 | 3 | 1 | 8 |

*Kiểm tra đầy đủ:* 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 512 = 2⁹.

*Số ca R10 (thành công):* 1 ca danh nghĩa (`Khoa CNTT`, `X2-V1`, `CB2026010`, `Không chức vụ`, `X6 nom`) + 4 ca biên X6 (`min, min+, max-, max`) + 1 ca `CB2026012` (`Chờ gia hạn`) với `"Trưởng khoa"` + 1 ca điều chuyển `CB2026011` từ `Phòng Thiết bị` với `"Giảng viên"` + 1 ca biên ngày thành lập (`Đơn vị mới`, `15/10/2026`) = **8 ca**. *Vì sao:* theo BVA biên thường chỉ X6 có khoảng nên 1 + 4 ca; các ca còn lại phủ những vùng hợp lệ chưa xuất hiện (X4-V2, X5-V2, X2-V2, X4-V3) và cận dưới thứ hai của X6.

*Số ca các luật lỗi:* mỗi luật ≥ 1 ca, mỗi giá trị kiểm thử của luật một ca: R3 có 3 vùng của X3; R6 gồm X4-N2 ở hai mode và X4-N3; R7 gồm X4-N4, N5, N7 và 2 giá trị của X4-N6 (các ô `–` S1 × E2, S2 × E2 canh sai ở mục f); R8 gồm 2 giá trị X6-N3 và `max+`.

*Kết luận:* 10 luật → **2 + 1 + 3 + 2 + 2 + 3 + 5 + 3 + 1 + 8 = 30 ca kiểm thử** (22 ca lỗi / hủy, 8 ca thành công).

**h) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* đăng nhập Phòng TCCB (`tccb_user`), hôm nay `09/10/2026`. CSDL có sẵn: `Khoa CNTT` (đang hoạt động, thành lập `01/09/2000`, chưa có Trưởng khoa); `Khoa Cơ khí` (đang hoạt động, thành lập `01/09/2005`, đã có `Trưởng khoa`); `Phòng Thiết bị` (đang hoạt động, thành lập `01/01/2010`); `Đơn vị mới` (đang hoạt động, thành lập `15/10/2026`); `Trung tâm Tin học` (`Giải thể`); `Phòng Quản trị` (`Sáp nhập`); `CB2026010` (`Đang chờ xét`, HĐ `01/01/2026..31/12/2027`); `CB2026012` (`Đang chờ xét`, HĐ `"Chờ gia hạn"` `01/11/2024..31/10/2026`); `CB2026011` (`Đang công tác` tại `Phòng Thiết bị`, HĐ `01/01/2026..31/12/2027`); `CB2026013` (`Đang chờ xét`, HĐ `"Còn hiệu lực"` `01/01/2026..31/12/2027`, nhưng còn một bổ nhiệm mở ở `Phòng Thiết bị` chưa có ngày kết thúc); `CB2026001` (`Đang công tác` tại `Khoa CNTT`, HĐ `"Còn hiệu lực"` `01/09/2025..31/08/2028`); `CB2026015` (`Chưa hợp đồng`); `CB2025108` (`Đã thôi việc`). CSDL được khôi phục trước mỗi ca. "Bộ chuẩn": `X1 = Khoa CNTT`, `X2 = Nhân sự chờ xét`, `X4 = CB2026010`, `X5 = Không chức vụ`, `X6 = 20/05/2027`. "Bộ chuẩn Điều chuyển" (dữ liệu của TC_UC1.7_23): `X1 = Khoa CNTT`, `X2 = Điều chuyển từ đơn vị khác`, `X3 = Phòng Thiết bị`, `X4 = CB2026011`, `X5 = Giảng viên`, `X6 = 15/10/2026`. Mỗi ca lỗi chỉ thay **một** giá trị so với bộ chuẩn tương ứng (ngoại lệ có giải thích ở ghi chú cuối bảng).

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
| **TC_UC1.7_14** | Ngày bắt đầu trước ngày thành lập đơn vị | R8 – X6-N3 | 1. Mở `Đơn vị mới` (thành lập `15/10/2026`) → "Bổ nhiệm nhân sự".<br>2. Chọn `CB2026010`, Ngày bắt đầu `10/10/2026`.<br>3. Nhấn "Bổ nhiệm". | Đơn vị đích: `Đơn vị mới`, Nhân sự: `CB2026010`, Ngày bắt đầu: `10/10/2026` | Báo "Ngày bắt đầu không được trước ngày thành lập đơn vị"; không lưu. |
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
| **TC_UC1.7_27** | Ngày bắt đầu trước ngày thành lập 1 ngày (min- của ngày thành lập) | R8 – X6-N3 (biên) | Như TC_UC1.7_14. | Đơn vị đích: `Đơn vị mới` (thành lập `15/10/2026`), Nhân sự: `CB2026010`, Ngày bắt đầu: `14/10/2026` | Báo "Ngày bắt đầu không được trước ngày thành lập đơn vị"; không lưu. |
| **TC_UC1.7_28** | Ngày bắt đầu đúng ngày thành lập (min của ngày thành lập) | R10 – X6 biên ngày thành lập | Như TC_UC1.7_14. | Đơn vị đích: `Đơn vị mới`, Nhân sự: `CB2026010`, Ngày bắt đầu: `15/10/2026` | Báo "Bổ nhiệm thành công"; `CB2026010` hiện trong danh sách `Đơn vị mới`, trạng thái `"Đang công tác"`, ngày bổ nhiệm `15/10/2026`. |
| **TC_UC1.7_29** | Điều chuyển nhân sự đang chờ xét | R7 – X4-N6 (S1 × E2) | Như TC_UC1.7_24. | Nhân sự: `CB2026010` (`Đang chờ xét`) | Báo "Nhân sự không đang công tác tại đơn vị nguồn đã chọn"; không lưu; `CB2026010` vẫn `"Đang chờ xét"`. |
| **TC_UC1.7_30** | Điều chuyển nhân sự đã thôi việc | R6 – X4-N2 (S4 × E2) | Như TC_UC1.7_24. | Nhân sự: `CB2025108` (`Đã thôi việc`) | Báo "Nhân sự đã thôi việc, không thể bổ nhiệm"; không lưu. |

*Ghi chú:* TC_UC1.7_04 có hai trường trống (Đơn vị nguồn và Nhân sự) là có chủ đích: theo trình tự ở mục Cách dùng, Nhân sự được chọn **sau** Đơn vị nguồn nên khi chưa chọn nguồn thì ô Nhân sự cũng còn trống. RB3 kiểm tra bước (1) – Đơn vị nguồn – trước bước (2) – Nhân sự, nên chỉ thông báo của X3 được hiện; ca này đồng thời kiểm tra thứ tự kiểm tra của RB3. TC_UC1.7_14, 16, 27, 28 đổi Đơn vị đích là điều kiện cần (ngày thành lập / chức vụ trưởng là thuộc tính của X1), các trường khác giữ bộ chuẩn.

