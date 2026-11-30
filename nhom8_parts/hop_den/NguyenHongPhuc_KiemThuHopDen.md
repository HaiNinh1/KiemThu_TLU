**Nguyễn Hồng Phúc – 2351170611**

**Phân hệ: Xác thực & Phân quyền**

**Đặc tả chức năng và kiểm thử hộp đen**

---

**1.3. Use Case: Đổi mật khẩu**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.3: ĐỔI MẬT KHẨU

**a) Mục đích và phạm vi**

- *Mục đích:* cho người dùng tự thay mật khẩu của chính mình (ví dụ thay mật khẩu tạm thời nhận được ở UC 1.5, hoặc định kỳ đổi mật khẩu) để chỉ người dùng biết mật khẩu đang dùng. Hệ thống yêu cầu nhập lại mật khẩu hiện tại để người khác cầm máy đang đăng nhập không đổi được mật khẩu.
- *Người dùng:* Quản trị viên, Phòng TCCB, Phòng TCKT, Cán bộ nhân sự (đã đăng nhập).
- *Phạm vi:* chỉ đổi mật khẩu của **tài khoản đang đăng nhập**; không đặt lại mật khẩu cho tài khoản khác, không xử lý trường hợp quên mật khẩu *(giả định: thuộc chức năng khác)*. Không thay đổi Email, vai trò hay trạng thái tài khoản.
- *Cách dùng:* chọn "Đổi mật khẩu" → nhập biểu mẫu → nhấn "Lưu" → chọn "Đồng ý" trên hộp thoại xác nhận (hoặc "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu. *Ký tự đặc biệt* là ký tự không phải chữ cái `A–Z`, `a–z` và không phải chữ số `0–9` (ví dụ `@`, `#`, `!`, `$`).

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Mật khẩu hiện tại | Ô mật khẩu (ký tự bị che) | Có | Trùng mật khẩu đang lưu trong CSDL của chính tài khoản đang đăng nhập | – | Để trống được coi là không trùng | "Mật khẩu hiện tại không đúng" |
| X2 | Mật khẩu mới | Ô mật khẩu | Có | Chứa ít nhất 1 ký tự đặc biệt | `8 ≤ độ dài ≤ 20` ký tự; để trống được coi là độ dài 0 | Khác Mật khẩu hiện tại (X1) | Trống hoặc sai độ dài: "Mật khẩu mới phải dài 8–20 ký tự"; không có ký tự đặc biệt: "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt" *(giả định: tách thông báo chung của BR2, BR3 cũ thành hai thông báo để biết ràng buộc nào bị vi phạm; thông báo độ dài trùng với mã nguồn)*; trùng X1: "Mật khẩu mới không được trùng với mật khẩu hiện tại" |
| X3 | Xác nhận mật khẩu mới | Ô mật khẩu | Có | Trùng từng ký tự với Mật khẩu mới (X2), phân biệt chữ hoa / chữ thường *(giả định)* | – (độ dài theo X2) | Để trống được coi là không khớp | "Mật khẩu xác nhận không khớp" |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 ↔ CSDL | Khi nhấn "Lưu", X1 được kiểm tra **đầu tiên**: so với mật khẩu đang lưu của tài khoản đăng nhập. Sai thì báo lỗi, dừng kiểm tra. |
| RB2 | X2 | Kiểm tra lần lượt: độ dài 8–20 (để trống là độ dài 0) → có ký tự đặc biệt *(giả định: độ dài trước; hàm `changePassword` hiện chưa kiểm tra ký tự đặc biệt – xem BUG_UC1.3_01)*. |
| RB3 | X3 ↔ X2 | Sau X2, kiểm tra X3 trùng X2. |
| RB4 | X2 ↔ X1 | Kiểm tra **cuối cùng**: Mật khẩu mới phải khác Mật khẩu hiện tại. |
| RB5 | Thứ tự báo lỗi | Gặp lỗi đầu tiên thì dừng và chỉ báo lỗi đó; dữ liệu đã nhập được giữ lại *(giả định)*. |
| RB6 | Hộp thoại xác nhận | Chỉ hiện khi qua đủ RB1–RB4; chỉ cập nhật mật khẩu sau khi người dùng chọn "Đồng ý"; chọn "Hủy" thì không thay đổi. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| X1 đúng, X2 hợp lệ và khác X1, X3 trùng X2, người dùng đồng ý | Hộp thoại xác nhận, sau đó "Đổi mật khẩu thành công" | Mật khẩu của tài khoản thay bằng X2; thêm 1 dòng lịch sử thay đổi mật khẩu |
| X1 sai hoặc để trống | "Mật khẩu hiện tại không đúng"; không hiện hộp thoại | Không thay đổi |
| X2 trống hoặc sai độ dài | "Mật khẩu mới phải dài 8–20 ký tự" | Không thay đổi |
| X2 không có ký tự đặc biệt | "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt" | Không thay đổi |
| X3 không trùng X2 | "Mật khẩu xác nhận không khớp" | Không thay đổi |
| X2 trùng X1 | "Mật khẩu mới không được trùng với mật khẩu hiện tại" | Không thay đổi, không ghi lịch sử |
| Dữ liệu hợp lệ nhưng người dùng chọn "Hủy" trên hộp thoại | Đóng hộp thoại, quay lại màn hình trước đó | Không thay đổi |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.3: ĐỔI MẬT KHẨU

*Cách làm:* xét lần lượt từng biến X1–X3 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (khớp / không khớp CSDL, có / không có ký tự đặc biệt…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**.

**a) Xét biến X1 – Mật khẩu hiện tại**

*Ràng buộc:* bắt buộc; trùng mật khẩu đang lưu trong CSDL của tài khoản đăng nhập.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | Trùng mật khẩu đang lưu của tài khoản | Có | `Canbo@2026` | Đi tiếp kiểm tra X2 |
| X1-N1 | Có dữ liệu nhưng khác mật khẩu đang lưu | Không | `Canbo@2025` | "Mật khẩu hiện tại không đúng" |
| X1-N2 | Để trống | Không | *(trống)* | "Mật khẩu hiện tại không đúng" |

*Giá trị biên:* không có – X1 không có ràng buộc độ dài hay khoảng giá trị, chỉ so khớp với CSDL.

*Bảng quyết định của biến X1:*

- **C1:** Mật khẩu hiện tại có dữ liệu (không thuộc X1-N2). **C2:** Trùng mật khẩu đang lưu (X1-V1).
- **A1:** "Mật khẩu hiện tại không đúng". **A2:** Mật khẩu hiện tại hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A1 | A2 |
| Giá trị kiểm thử lấy từ | X1-N2 | X1-N1 | X1-V1 |
| Số giá trị | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* R1 = 2, R2 = 1, R3 = 1 → 4 = 2².

*Kết luận biến X1:* 3 vùng, 3 luật → **3 giá trị kiểm thử** (1 hợp lệ, 2 không hợp lệ).

**b) Xét biến X2 – Mật khẩu mới**

*Ràng buộc:* bắt buộc; `8 ≤ độ dài ≤ 20`; có ít nhất 1 ký tự đặc biệt; khác Mật khẩu hiện tại.

*Phân vùng tương đương:* gộp ràng buộc về loại ký tự với ràng buộc "khác Mật khẩu hiện tại" để các vùng **rời nhau** và phủ hết mọi giá trị:

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X2-V1 | Có dữ liệu, chứa ít nhất 1 ký tự đặc biệt, khác Mật khẩu hiện tại | Có | `Abc@1234567890` |
| X2-N1 | Có dữ liệu, không chứa ký tự đặc biệt nào (chỉ chữ cái, chữ số) | Không | `Abcd12345` |
| X2-N2 | Để trống | Không | *(trống)* |
| X2-N3 | Có ký tự đặc biệt nhưng trùng Mật khẩu hiện tại | Không | `Canbo@2026` |

→ Chốt: **4 vùng** (1 hợp lệ, 3 không hợp lệ).

*Giá trị biên* của độ dài (khoảng đóng `8..20`, bước 1 ký tự). Các chuỗi biên đều chứa `@` và khác `Canbo@2026` nên thuộc X2-V1 – chỉ độ dài thay đổi:

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 7 | 8 | 9 | `(8 + 20) / 2` = 14 | 19 | 20 | 21 |
| `Abc@123` | `Abc@1234` | `Abc@12345` | `Abc@1234567890` | `Abc@123456789012345` | `Abc@1234567890123456` | `Abc@12345678901234567` |

Độ dài 0 (để trống) là vùng X2-N2, không phải giá trị biên.

*Bảng quyết định của biến X2* (kết hợp vùng và biên; thứ tự điều kiện theo RB2, RB4):

- **C1:** Mật khẩu mới có dữ liệu (không thuộc X2-N2). **C2:** `8 ≤ độ dài ≤ 20`. **C3:** Có ký tự đặc biệt (không thuộc X2-N1). **C4:** Khác Mật khẩu hiện tại (không thuộc X2-N3).
- **A1:** "Mật khẩu mới phải dài 8–20 ký tự" (trống được coi là độ dài 0 nên cùng thông báo với sai độ dài). **A2:** "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt". **A3:** "Mật khẩu mới không được trùng với mật khẩu hiện tại". **A4:** Mật khẩu mới hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X2-N2 (trống) | min- = 7, max+ = 21 | X2-N1 (`Abcd12345`, 9 ký tự) | X2-N3 | min = 8, min+ = 9, nom = 14, max- = 19, max = 20 (đều thuộc X2-V1) |
| Số giá trị | 1 | 2 | 1 | 1 | 5 |

*Kiểm tra đầy đủ:* R1 = 8, R2 = 4, R3 = 2, R4 = 1, R5 = 1 → 16 = 2⁴.

*Kết luận biến X2:* 4 vùng, 5 luật → **10 giá trị kiểm thử** (5 không hợp lệ ở R1–R4, 5 hợp lệ ở R5).

**c) Xét biến X3 – Xác nhận mật khẩu mới**

*Ràng buộc:* bắt buộc; trùng từng ký tự với Mật khẩu mới, phân biệt chữ hoa / chữ thường. Các giá trị đại diện dưới đây ứng với Mật khẩu mới `Abc@1234567890`.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X3-V1 | Trùng hoàn toàn Mật khẩu mới | Có | `Abc@1234567890` | Đi tiếp kiểm tra RB4 |
| X3-N1 | Có dữ liệu, khác Mật khẩu mới kể cả khi bỏ qua chữ hoa / thường | Không | `Abc@1234567891` | "Mật khẩu xác nhận không khớp" |
| X3-N2 | Có dữ liệu, chỉ khác Mật khẩu mới về chữ hoa / chữ thường | Không | `abc@1234567890` | "Mật khẩu xác nhận không khớp" |
| X3-N3 | Để trống | Không | *(trống)* | "Mật khẩu xác nhận không khớp" |

*Giá trị biên:* không có – X3 không có ràng buộc độ dài riêng (độ dài đã được xét ở X2).

*Bảng quyết định của biến X3:*

- **C1:** Xác nhận có dữ liệu (không thuộc X3-N3). **C2:** Trùng Mật khẩu mới khi bỏ qua chữ hoa / thường (không thuộc X3-N1). **C3:** Trùng Mật khẩu mới từng ký tự, phân biệt hoa / thường (X3-V1).
- **A1:** "Mật khẩu xác nhận không khớp". **A2:** Xác nhận hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A1 | A1 | A2 |
| Giá trị kiểm thử lấy từ | X3-N3 | X3-N1 | X3-N2 | X3-V1 |
| Số giá trị | 1 | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → 8 = 2³.

*Kết luận biến X3:* 4 vùng, 4 luật → **4 giá trị kiểm thử** (1 hợp lệ, 3 không hợp lệ).

**d) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của từng biến ở mục a–c); thứ tự điều kiện là thứ tự kiểm tra ở RB1–RB6.

- **C1:** Mật khẩu hiện tại đúng (X1-R3). **C2:** Mật khẩu mới đúng quy tắc – có dữ liệu, dài 8–20, có ký tự đặc biệt (X2-R1…R3 không xảy ra). **C3:** Xác nhận trùng Mật khẩu mới (X3-R4). **C4:** Mật khẩu mới khác Mật khẩu hiện tại (X2-C4, không thuộc X2-N3). **C5:** Người dùng chọn "Đồng ý" trên hộp thoại xác nhận.
- **A1:** "Mật khẩu hiện tại không đúng". **A2:** Báo lỗi Mật khẩu mới (A1, A2 của X2). **A3:** "Mật khẩu xác nhận không khớp". **A4:** "Mật khẩu mới không được trùng với mật khẩu hiện tại". **A5:** Đóng hộp thoại, không đổi mật khẩu. **A6:** "Đổi mật khẩu thành công", ghi lịch sử.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T |
| C2 | – | F | T | T | T | T |
| C3 | – | – | F | T | T | T |
| C4 | – | – | – | F | T | T |
| C5 | – | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 |
| Giá trị kiểm thử (từ mục a–c) | X1-R1, R2 | X2-R1, R2 (min-, max+), R3 | X3-R1, R2, R3 | X2-R4 | dữ liệu hợp lệ | các giá trị hợp lệ của X1–X3 |
| Số ca kiểm thử | 2 | 4 | 3 | 1 | 1 | 5 |

*Kiểm tra đầy đủ:* 16 + 8 + 4 + 2 + 1 + 1 = 32 = 2⁵.

*Số ca của luật R6 (thành công):* theo quy tắc giá trị biên, mỗi lần chỉ cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: X1-V1 (`Canbo@2026`), X2 nom (14 ký tự `Abc@1234567890`), X3-V1.
- X2 chạy qua min, min+, max-, max: **4** ca (X3 nhập trùng X2 trong mỗi ca). X1, X3 không có biên.
- R6 = 1 + 4 = **5** ca; mọi giá trị hợp lệ của X1–X3 đều xuất hiện ít nhất một lần.

*Kết luận:* bảng quyết định có 6 luật, suy ra **2 + 4 + 3 + 1 + 1 + 5 = 16 ca kiểm thử** (11 ca không hợp lệ / hủy, 5 ca thành công). Tổng này khớp với số giá trị kiểm thử của các biến: 2 giá trị không hợp lệ của X1 + 5 của X2 + 3 của X3 + 1 ca hủy + 5 ca thành công = 16.

**e) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* đăng nhập bằng tài khoản `cb004` (hồ sơ `CB004`), mật khẩu đang lưu `Canbo@2026`; trước mỗi ca mật khẩu được khôi phục về `Canbo@2026`. "Dữ liệu chuẩn" = Mật khẩu hiện tại `Canbo@2026`, Mật khẩu mới `Abc@1234567890` (14 ký tự), Xác nhận `Abc@1234567890`. Mỗi ca không hợp lệ chỉ thay **một** biến so với dữ liệu chuẩn; khi thay Mật khẩu mới thì Xác nhận được nhập trùng giá trị mới để X3 vẫn hợp lệ.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.3_01** | Mật khẩu hiện tại sai | R1 – X1-N1 | 1. Chọn "Đổi mật khẩu".<br>2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Lưu". | Mật khẩu hiện tại: `Canbo@2025` | Báo "Mật khẩu hiện tại không đúng"; không hiện hộp thoại xác nhận; mật khẩu không đổi. |
| **TC_UC1.3_02** | Mật khẩu hiện tại để trống | R1 – X1-N2 | Như TC_UC1.3_01. | Mật khẩu hiện tại: *(trống)* | Như TC_UC1.3_01. |
| **TC_UC1.3_03** | Mật khẩu mới để trống | R2 – X2-R1 | Như TC_UC1.3_01. | Mật khẩu mới: *(trống)*, Xác nhận: *(trống)* | Báo "Mật khẩu mới phải dài 8–20 ký tự"; mật khẩu không đổi. |
| **TC_UC1.3_04** | Mật khẩu mới 7 ký tự (min-) | R2 – X2-R2 min- | Như TC_UC1.3_01. | Mật khẩu mới: `Abc@123`, Xác nhận: `Abc@123` | Báo "Mật khẩu mới phải dài 8–20 ký tự"; mật khẩu không đổi. |
| **TC_UC1.3_05** | Mật khẩu mới 21 ký tự (max+) | R2 – X2-R2 max+ | Như TC_UC1.3_01. | Mật khẩu mới: `Abc@12345678901234567`, Xác nhận: `Abc@12345678901234567` | Báo "Mật khẩu mới phải dài 8–20 ký tự"; mật khẩu không đổi. |
| **TC_UC1.3_06** | Mật khẩu mới không có ký tự đặc biệt | R2 – X2-R3 | Như TC_UC1.3_01. | Mật khẩu mới: `Abcd12345` (9 ký tự), Xác nhận: `Abcd12345` | Báo "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt"; mật khẩu không đổi. |
| **TC_UC1.3_07** | Xác nhận khác Mật khẩu mới | R3 – X3-R2 (N1) | Như TC_UC1.3_01. | Xác nhận: `Abc@1234567891` | Báo "Mật khẩu xác nhận không khớp"; quay lại biểu mẫu, mật khẩu không đổi. |
| **TC_UC1.3_08** | Xác nhận chỉ khác chữ hoa / thường | R3 – X3-R3 (N2) | Như TC_UC1.3_01. | Xác nhận: `abc@1234567890` | Như TC_UC1.3_07. |
| **TC_UC1.3_09** | Xác nhận để trống | R3 – X3-R1 (N3) | Như TC_UC1.3_01. | Xác nhận: *(trống)* | Như TC_UC1.3_07. |
| **TC_UC1.3_10** | Mật khẩu mới trùng Mật khẩu hiện tại | R4 – X2-R4 | Như TC_UC1.3_01. | Mật khẩu mới: `Canbo@2026`, Xác nhận: `Canbo@2026` | Báo "Mật khẩu mới không được trùng với mật khẩu hiện tại"; không ghi lịch sử, mật khẩu không đổi. |
| **TC_UC1.3_11** | Hủy trên hộp thoại xác nhận | R5 | 1–3. Như TC_UC1.3_01 với dữ liệu chuẩn.<br>4. Chọn "Hủy" trên hộp thoại.<br>5. Đăng xuất, đăng nhập lại bằng `cb004` / `Canbo@2026`. | Dữ liệu chuẩn | Đóng hộp thoại, quay lại màn hình trước đó; bước 5 đăng nhập thành công (mật khẩu không đổi), không có dòng lịch sử mới. |
| **TC_UC1.3_12** | Đổi thành công – giá trị danh nghĩa | R6 – nom | 1–3. Như TC_UC1.3_01.<br>4. Chọn "Đồng ý" trên hộp thoại.<br>5. Đăng xuất, đăng nhập lại bằng mật khẩu mới. | Dữ liệu chuẩn: Mật khẩu mới `Abc@1234567890` (14 ký tự) | Hiện hộp thoại xác nhận; sau khi đồng ý báo "Đổi mật khẩu thành công", ghi 1 dòng lịch sử; bước 5 đăng nhập được bằng mật khẩu mới. |
| **TC_UC1.3_13** | Mật khẩu mới 8 ký tự (min) | R6 – X2 min | Như TC_UC1.3_12. | Mật khẩu mới: `Abc@1234`, Xác nhận: `Abc@1234` | Như TC_UC1.3_12. |
| **TC_UC1.3_14** | Mật khẩu mới 9 ký tự (min+) | R6 – X2 min+ | Như TC_UC1.3_12. | Mật khẩu mới: `Abc@12345`, Xác nhận: `Abc@12345` | Như TC_UC1.3_12. |
| **TC_UC1.3_15** | Mật khẩu mới 19 ký tự (max-) | R6 – X2 max- | Như TC_UC1.3_12. | Mật khẩu mới: `Abc@123456789012345`, Xác nhận: `Abc@123456789012345` | Như TC_UC1.3_12. |
| **TC_UC1.3_16** | Mật khẩu mới 20 ký tự (max) | R6 – X2 max | Như TC_UC1.3_12. | Mật khẩu mới: `Abc@1234567890123456`, Xác nhận: `Abc@1234567890123456` | Như TC_UC1.3_12. |


**1.5. Use Case: Thêm mới tài khoản người dùng**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG

**a) Mục đích và phạm vi**

- *Mục đích:* cấp quyền truy cập hệ thống cho một cán bộ đã có hồ sơ nhân sự: tạo tài khoản gắn với đúng một hồ sơ, gán vai trò quyết định các chức năng được dùng, và gửi mật khẩu tạm thời qua email để người dùng tự đăng nhập rồi đổi mật khẩu (UC 1.3).
- *Người dùng:* Quản trị viên (đã đăng nhập).
- *Phạm vi:* mỗi lần tạo **một** tài khoản cho **một** hồ sơ nhân sự đã tồn tại; không tạo hồ sơ nhân sự mới, không cho Quản trị viên tự đặt mật khẩu (mật khẩu tạm thời do hệ thống sinh). Tài khoản mới ở trạng thái "Đang hoạt động" *(giả định)*, tên đăng nhập là mã hồ sơ viết thường (ví dụ `cb010`) *(giả định)*; Email được lưu ở dạng chữ thường. Khóa / mở khóa thuộc UC 1.7.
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
| X1-V1 | Đúng dạng `tên@tên-miền` (đuôi tên miền ≥ 2 chữ cái) và **chưa có** trong CSDL | Có | `long.dv@tlu.edu.vn` |
| X1-N1 | Có dữ liệu nhưng không có ký tự `@` | Không | `long.dvtlu.edu.vn` |
| X1-N2 | Có `@` nhưng sai cấu trúc: phần tên hoặc phần tên miền rỗng, tên miền thiếu dấu `.`, đuôi dưới 2 chữ cái, hoặc có hơn một `@` | Không | `long.dv@` |
| X1-N3 | Không có dữ liệu: để trống hoặc chỉ gồm khoảng trắng | Không | *(trống)* |
| X1-N4 | Đúng định dạng, **đã có** trong CSDL, viết giống hệt | Không | `binh.tt@tlu.edu.vn` (email của tài khoản `cb002`) |
| X1-N5 | Đúng định dạng, **đã có** trong CSDL, chỉ khác chữ hoa / thường | Không | `Binh.TT@tlu.edu.vn` |

→ Chốt: **6 vùng** (1 hợp lệ, 5 không hợp lệ).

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
| Giá trị kiểm thử lấy từ | X1-N3 | X1-N1, X1-N2 | max+ = 256 | X1-N4, X1-N5 | nom = 18, max- = 254, max = 255 (đều thuộc X1-V1) |
| Số giá trị | 1 | 2 | 1 | 2 | 3 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X1:* 6 vùng, 5 luật → **9 giá trị kiểm thử** (6 không hợp lệ ở R1–R4, 3 hợp lệ ở R5).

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

*Kết luận biến X2:* 4 vùng, 4 luật → **4 giá trị kiểm thử** (1 hợp lệ, 3 không hợp lệ).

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
| Giá trị kiểm thử (từ mục a–c) | dữ liệu chuẩn | X1-R1 | X2-R1 | X3-R1 | X1-R2 (N1, N2), X1-R3 | X1-R4 (N4, N5) | X2-R2, X2-R3 | dữ liệu chuẩn | các giá trị hợp lệ của X1–X3 |
| Số ca kiểm thử | 1 | 1 | 1 | 1 | 3 | 2 | 2 | 1 | 3 |

*Kiểm tra đầy đủ:* 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 256 = 2⁸.

*Số ca của luật R9 (thành công):* theo quy tắc giá trị biên, mỗi lần chỉ cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: X1 nom (`long.dv@tlu.edu.vn`, 18 ký tự), X2-V1 (`CB010`), X3-V1 (`Cán bộ nhân sự`).
- X1 chạy qua max-, max: **2** ca. X2, X3 không có biên.
- R9 = 1 + 2 = **3** ca; mọi giá trị hợp lệ của X1–X3 đều xuất hiện ít nhất một lần.

*Kết luận:* bảng quyết định có 9 luật, suy ra **1 + 1 + 1 + 1 + 3 + 2 + 2 + 1 + 3 = 15 ca kiểm thử** (11 ca không hợp lệ / hủy, 1 ca lưu nhưng không gửi được email, 3 ca thành công). Tổng này khớp với số giá trị kiểm thử của các biến: 6 giá trị không hợp lệ của X1 + 3 của X2 + 1 của X3 + 1 ca hủy + 1 ca gửi email thất bại + 3 ca thành công = 15.

**e) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* đăng nhập bằng tài khoản Quản trị viên. "Dữ liệu chuẩn" = Email `long.dv@tlu.edu.vn`, Hồ sơ `CB010 - Đỗ Văn Long`, Vai trò `Cán bộ nhân sự`. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với dữ liệu chuẩn. CSDL có sẵn (khôi phục trước mỗi ca): tài khoản `cb002` dùng email `binh.tt@tlu.edu.vn`; hồ sơ `CB004 - Phạm Thị Dung` đã có tài khoản `cb004`; hồ sơ `CB010` chưa có tài khoản; không có hồ sơ `CB998`. Dịch vụ gửi thư hoạt động bình thường, trừ ca TC_UC1.5_12. `E(m)` là chuỗi Email biên ở mục a.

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
| **TC_UC1.5_13** | Thêm thành công – giá trị danh nghĩa | R9 – nom | 1–3. Như TC_UC1.5_02 với dữ liệu chuẩn.<br>4. Kiểm tra hộp thư của Email. | Email: `long.dv@tlu.edu.vn` (18 ký tự), Hồ sơ `CB010`, Vai trò `Cán bộ nhân sự` | Báo "Tạo tài khoản thành công"; tài khoản `cb010` hiện trong danh sách, vai trò Cán bộ nhân sự, liên kết hồ sơ `CB010`; ghi lịch sử; hộp thư nhận email chứa mật khẩu tạm thời. |
| **TC_UC1.5_14** | Email dài 254 ký tự (max-) | R9 – X1 max- | Như TC_UC1.5_13. | Email: `E(58)` (254 ký tự), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu đủ 254 ký tự (không bị cắt). |
| **TC_UC1.5_15** | Email dài 255 ký tự (max) | R9 – X1 max | Như TC_UC1.5_13. | Email: `E(59)` (255 ký tự), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu đủ 255 ký tự (không bị cắt). |


**1.7. Use Case: Thay đổi trạng thái cho tài khoản người dùng**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.7: THAY ĐỔI TRẠNG THÁI CHO TÀI KHOẢN NGƯỜI DÙNG

**a) Mục đích và phạm vi**

- *Mục đích:* cho phép Quản trị viên tạm ngừng quyền truy cập của một tài khoản (ví dụ cán bộ nghỉ việc, tài khoản có dấu hiệu bị lộ) mà không xóa tài khoản, và khôi phục lại khi cần; tài khoản "Bị khóa" không đăng nhập được (UC 1.1).
- *Người dùng:* Quản trị viên (đã đăng nhập).
- *Phạm vi:* mỗi lần đổi trạng thái của **một** tài khoản; tài khoản chỉ có hai trạng thái "Đang hoạt động" và "Bị khóa". Không thay đổi mật khẩu, vai trò hay hồ sơ liên kết của tài khoản.
- *Cách dùng:* tại danh sách tài khoản nhấn biểu tượng "Khóa" (dòng tài khoản "Đang hoạt động") hoặc "Mở khóa" (dòng tài khoản "Bị khóa") → chọn "Đồng ý" trên hộp thoại xác nhận (hoặc "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Tài khoản được chọn | Chọn dòng trên danh sách tài khoản | Có | Một tài khoản đã có trong CSDL | – | Không được **khóa** chính tài khoản đang đăng nhập (tài khoản đang sử dụng) | Khóa tài khoản đang sử dụng: "Không thể khóa tài khoản đang sử dụng"; tài khoản không có trong CSDL (chỉ xảy ra khi gọi API trực tiếp, danh sách chỉ hiện tài khoản đã có): "Không tìm thấy tài khoản" |
| X2 | Thao tác (theo trạng thái hiện tại) | Biểu tượng trên dòng tài khoản | Có | Trạng thái hiện tại ∈ {"Đang hoạt động", "Bị khóa"}; thao tác ∈ {"Khóa", "Mở khóa"} | – | "Khóa" chỉ áp dụng cho tài khoản "Đang hoạt động", "Mở khóa" chỉ áp dụng cho tài khoản "Bị khóa"; giao diện chỉ hiện biểu tượng hợp lệ | Thao tác không đúng trạng thái lúc lưu (ví dụ trang danh sách chưa tải lại sau khi tài khoản đã được đổi trạng thái ở nơi khác): "Tài khoản đã ở trạng thái này" *(giả định nội dung theo mã nguồn, thay cho "Tài khoản đã bị khóa" / "Tài khoản đang hoạt động" của BR1 cũ)* |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X2 ↔ giao diện | Mỗi dòng chỉ hiện đúng một thao tác theo trạng thái đang hiển thị: "Đang hoạt động" → "Khóa", "Bị khóa" → "Mở khóa". |
| RB2 | X1 × X2 | Khi nhấn "Khóa", kiểm tra **trước hết** tài khoản có phải tài khoản đang sử dụng không; nếu phải thì từ chối, **không** hiện hộp thoại. "Mở khóa" không gặp ràng buộc này vì tài khoản đang đăng nhập luôn "Đang hoạt động". |
| RB3 | Hộp thoại xác nhận | Mọi lần đổi trạng thái phải được xác nhận; chọn "Hủy" thì trạng thái giữ nguyên *(giả định)*. |
| RB4 | X1, X2 ↔ CSDL | Sau khi đồng ý, hệ thống tìm tài khoản trong CSDL (không thấy thì báo "Không tìm thấy tài khoản"), rồi đọc trạng thái **hiện tại trong CSDL**; nếu đã trùng trạng thái đích thì báo lỗi, không cập nhật. |
| RB5 | Trạng thái mới ↔ phiên đăng nhập | Khi chuyển sang "Bị khóa", mọi phiên đăng nhập của tài khoản bị kết thúc ngay; các lần đăng nhập sau bị từ chối (UC 1.1). |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| "Khóa" tài khoản "Đang hoạt động" (không phải tài khoản đang sử dụng), đồng ý | Thông báo cập nhật thành công; dòng hiển thị "Bị khóa" và biểu tượng "Mở khóa" | Trạng thái → "Bị khóa"; xóa mọi phiên đăng nhập của tài khoản; thêm 1 dòng lịch sử |
| "Mở khóa" tài khoản "Bị khóa", đồng ý | Thông báo cập nhật thành công; dòng hiển thị "Đang hoạt động" và biểu tượng "Khóa" | Trạng thái → "Đang hoạt động"; thêm 1 dòng lịch sử |
| "Khóa" tài khoản đang sử dụng | "Không thể khóa tài khoản đang sử dụng"; không hiện hộp thoại | Không thay đổi |
| Thao tác không đúng trạng thái hiện tại trong CSDL | "Tài khoản đã ở trạng thái này" | Không thay đổi |
| Chọn "Hủy" trên hộp thoại | Đóng hộp thoại, giữ nguyên danh sách | Không thay đổi |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.7: THAY ĐỔI TRẠNG THÁI CHO TÀI KHOẢN NGƯỜI DÙNG

*Cách làm:* xét lần lượt từng biến X1, X2 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu*; X2 có vòng đời trạng thái nên dùng **bảng / sơ đồ chuyển trạng thái** ngay trong mục của X2; (3) **giá trị biên**: UC này không có ràng buộc độ dài hay khoảng giá trị nên không có biên; (4) **bảng quyết định của biến**. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**.

**a) Xét biến X1 – Tài khoản được chọn**

*Ràng buộc:* tài khoản có trong CSDL; không được khóa chính tài khoản đang đăng nhập.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | Tài khoản có trong CSDL, khác tài khoản đang đăng nhập | Có | `CB004` | Đi tiếp (hiện hộp thoại xác nhận) |
| X1-N1 | Chính tài khoản đang đăng nhập (luôn "Đang hoạt động", dòng chỉ có thao tác "Khóa") | Không | `CB001` (Quản trị viên đang đăng nhập) | "Không thể khóa tài khoản đang sử dụng"; không hiện hộp thoại |
| X1-N2 | Tài khoản không có trong CSDL | Không | – (không tạo được từ giao diện) | "Không tìm thấy tài khoản" |

Vùng X1-N2 không tạo được từ giao diện (chỉ chọn được dòng có trên danh sách) nên không có ca hộp đen; vùng này được phủ ở kiểm thử đơn vị (UT_UC1.7_03, bổ sung từ hộp trắng).

*Giá trị biên:* không có – tài khoản là mã định danh, không có thứ tự.

*Bảng quyết định của biến X1* (thứ tự điều kiện theo RB2, RB4):

- **C1:** Không phải khóa chính tài khoản đang đăng nhập (không thuộc X1-N1). **C2:** Tài khoản có trong CSDL (không thuộc X1-N2).
- **A1:** "Không thể khóa tài khoản đang sử dụng". **A2:** "Không tìm thấy tài khoản". **A3:** Tài khoản hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X1-N1 | X1-N2 (không tạo được từ giao diện) | X1-V1 |
| Số giá trị | 1 | 0 | 1 |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2².

*Kết luận biến X1:* 3 vùng, 3 luật; 2 vùng tạo được từ giao diện → **2 giá trị kiểm thử** hộp đen (1 hợp lệ, 1 không hợp lệ).

**b) Xét biến X2 – Thao tác theo trạng thái hiện tại**

*Ràng buộc:* tài khoản có hai trạng thái; "Khóa" chỉ cho tài khoản "Đang hoạt động", "Mở khóa" chỉ cho tài khoản "Bị khóa". Đây là biến có **vòng đời trạng thái**.

*Sơ đồ chuyển trạng thái:* S1 = "Đang hoạt động", S2 = "Bị khóa"; sự kiện "Khóa" / "Mở khóa" kèm "Đồng ý" trên hộp thoại.

```mermaid
stateDiagram-v2
    [*] --> S1 : Tạo tài khoản (UC 1.5)
    S1 --> S2 : T1 Khóa, đồng ý / xóa phiên, ghi lịch sử
    S2 --> S1 : T2 Mở khóa, đồng ý / ghi lịch sử
```

*Bảng trạng thái* (2 trạng thái × 2 sự kiện = 4 ô; ô `–` là chuyển không hợp lệ):

| Trạng thái hiện tại \ Sự kiện | Khóa | Mở khóa |
| :--- | :---: | :---: |
| S1 Đang hoạt động | S2 (T1) | – (X2-N2) |
| S2 Bị khóa | – (X2-N1) | S1 (T2) |

*Phân vùng tương đương* (mỗi ô của bảng trạng thái là một vùng, 4 ô không chồng lên nhau):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X2-V1 | "Khóa" trên tài khoản "Đang hoạt động" (T1) | Có | `CB004` (Đang hoạt động) × Khóa | Trạng thái → "Bị khóa" |
| X2-V2 | "Mở khóa" trên tài khoản "Bị khóa" (T2) | Có | `CB005` (Bị khóa) × Mở khóa | Trạng thái → "Đang hoạt động" |
| X2-N1 | "Khóa" trên tài khoản đã "Bị khóa" | Không | `CB004` vừa bị khóa ở một tab khác × Khóa | "Tài khoản đã ở trạng thái này" |
| X2-N2 | "Mở khóa" trên tài khoản đang "Đang hoạt động" | Không | `CB005` vừa được mở khóa ở một tab khác × Mở khóa | "Tài khoản đã ở trạng thái này" |

Trên trang vừa tải, X2-N1 và X2-N2 không có biểu tượng để nhấn (RB1); hai vùng này chỉ gửi được từ một trang danh sách **chưa tải lại** sau khi tài khoản đã được đổi trạng thái ở nơi khác, nên ca kiểm thử dùng hai tab trình duyệt.

*Giá trị biên:* không có – trạng thái và thao tác là tập không có thứ tự.

*Bảng quyết định của biến X2:*

- **C1:** Trạng thái hiện tại trong CSDL là "Đang hoạt động". **C2:** Thao tác là "Khóa".
- **A1:** Chuyển T1 (→ "Bị khóa"). **A2:** "Tài khoản đã ở trạng thái này". **A3:** Chuyển T2 (→ "Đang hoạt động").

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | T | T | F | F |
| C2 | T | F | T | F |
| Hành động | A1 | A2 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X2-V1 | X2-N2 | X2-N1 | X2-V2 |
| Số giá trị | 1 | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* 1 + 1 + 1 + 1 = 4 = 2².

*Mức phủ:* 2 giá trị hợp lệ phủ **mọi trạng thái** và **mọi chuyển hợp lệ** (T1, T2); 2 giá trị không hợp lệ phủ **mọi ô `–`** của bảng trạng thái.

*Kết luận biến X2:* 4 vùng, 4 luật → **4 giá trị kiểm thử** (2 hợp lệ, 2 không hợp lệ).

**c) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (mục a, b); thứ tự điều kiện là thứ tự kiểm tra ở RB2–RB4. Điều kiện X1-C2 (tài khoản có trong CSDL) luôn Đúng khi thao tác trên giao diện nên không đưa vào bảng. C4 phân biệt hai chuyển hợp lệ vì hai chuyển cho đầu ra khác nhau.

- **C1:** Không phải khóa chính tài khoản đang sử dụng (X1-C1). **C2:** Quản trị viên chọn "Đồng ý" trên hộp thoại. **C3:** Thao tác đúng với trạng thái hiện tại trong CSDL (X2-R1 hoặc X2-R4). **C4:** Thao tác là "Khóa".
- **A1:** "Không thể khóa tài khoản đang sử dụng", không hiện hộp thoại. **A2:** Đóng hộp thoại, không thay đổi. **A3:** "Tài khoản đã ở trạng thái này". **A4:** Khóa thành công (T1): trạng thái "Bị khóa", xóa phiên, ghi lịch sử. **A5:** Mở khóa thành công (T2): trạng thái "Đang hoạt động", ghi lịch sử.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | T | F |
| Hành động | A1 | A2 | A3 | A4 | A5 |
| Giá trị kiểm thử (từ mục a, b) | X1-R1 (N1) | dữ liệu hợp lệ | X2-R2, X2-R3 (N2, N1) | X1-V1, X2-R1 (V1) | X2-R4 (V2) |
| Số ca kiểm thử | 1 | 1 | 2 | 1 | 1 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Số ca của R4, R5 (thành công):* UC không có biến có biên, nên mỗi chuyển hợp lệ chỉ cần 1 ca; hai ca này cùng phủ mọi giá trị hợp lệ của X1, X2.

*Kết luận:* bảng quyết định có 5 luật, suy ra **1 + 1 + 2 + 1 + 1 = 6 ca kiểm thử** (4 ca không hợp lệ / hủy, 2 ca thành công). Tổng này khớp với số giá trị kiểm thử của các biến: 1 giá trị không hợp lệ của X1 + 2 của X2 + 1 ca hủy + 2 ca thành công = 6.

**d) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* Quản trị viên đăng nhập bằng tài khoản `cb001` (hồ sơ `CB001`). CSDL có sẵn (khôi phục trước mỗi ca): `CB004` "Đang hoạt động" (mật khẩu `Canbo@2026`), `CB005` "Bị khóa" (mật khẩu `Khoa@2026`). "Tab A", "Tab B" là hai tab trình duyệt cùng mở danh sách tài khoản bằng tài khoản `CB001`.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.7_01** | Khóa chính tài khoản đang sử dụng | R1 – X1-N1 | 1. Vào danh sách tài khoản.<br>2. Nhấn "Khóa" trên dòng tài khoản như cột Dữ liệu. | Tài khoản: `CB001` (đang đăng nhập), thao tác Khóa | Báo "Không thể khóa tài khoản đang sử dụng"; không hiện hộp thoại; `CB001` vẫn "Đang hoạt động". |
| **TC_UC1.7_02** | Hủy trên hộp thoại xác nhận | R2 | 1. Nhấn "Khóa" trên dòng `CB004`.<br>2. Chọn "Hủy" trên hộp thoại. | Tài khoản: `CB004` (Đang hoạt động), thao tác Khóa | Đóng hộp thoại; `CB004` vẫn "Đang hoạt động", vẫn hiện biểu tượng "Khóa"; không thêm dòng lịch sử. |
| **TC_UC1.7_03** | Khóa tài khoản đã bị khóa (trang chưa tải lại) | R3 – X2-N1 | 1. Mở danh sách ở Tab A và Tab B.<br>2. Tab A: khóa `CB004`, đồng ý.<br>3. Tab B (chưa tải lại, `CB004` vẫn hiện "Khóa"): nhấn "Khóa" trên `CB004`, đồng ý. | Tài khoản: `CB004` (trong CSDL đã "Bị khóa"), thao tác Khóa | Bước 3 báo "Tài khoản đã ở trạng thái này"; `CB004` vẫn "Bị khóa"; lịch sử chỉ có 1 dòng của bước 2. |
| **TC_UC1.7_04** | Mở khóa tài khoản đang hoạt động (trang chưa tải lại) | R3 – X2-N2 | 1. Mở danh sách ở Tab A và Tab B.<br>2. Tab A: mở khóa `CB005`, đồng ý.<br>3. Tab B (chưa tải lại, `CB005` vẫn hiện "Mở khóa"): nhấn "Mở khóa" trên `CB005`, đồng ý. | Tài khoản: `CB005` (trong CSDL đã "Đang hoạt động"), thao tác Mở khóa | Bước 3 báo "Tài khoản đã ở trạng thái này"; `CB005` vẫn "Đang hoạt động"; lịch sử chỉ có 1 dòng của bước 2. |
| **TC_UC1.7_05** | Khóa tài khoản đang hoạt động | R4 – X1-V1, X2-V1 (T1) | 1. Nhấn "Khóa" trên dòng `CB004`.<br>2. Chọn "Đồng ý".<br>3. Trên trình duyệt khác, đăng nhập bằng `cb004` / `Canbo@2026`. | Tài khoản: `CB004` (Đang hoạt động), thao tác Khóa | Báo cập nhật thành công; `CB004` hiển thị "Bị khóa" và biểu tượng "Mở khóa"; phiên đăng nhập cũ của `CB004` bị kết thúc; ghi lịch sử; bước 3 bị từ chối với thông báo tài khoản đã bị khóa (UC 1.1). |
| **TC_UC1.7_06** | Mở khóa tài khoản bị khóa | R5 – X2-V2 (T2) | 1. Nhấn "Mở khóa" trên dòng `CB005`.<br>2. Chọn "Đồng ý".<br>3. Trên trình duyệt khác, đăng nhập bằng `cb005` / `Khoa@2026`. | Tài khoản: `CB005` (Bị khóa), thao tác Mở khóa | Báo cập nhật thành công; `CB005` hiển thị "Đang hoạt động" và biểu tượng "Khóa"; ghi lịch sử; bước 3 đăng nhập thành công. |
