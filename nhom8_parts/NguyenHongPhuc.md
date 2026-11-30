## Nguyễn Hồng Phúc (2351170611)

### Đổi mật khẩu (UC 1.3)

#### Đặc tả chức năng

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

#### Kiểm thử hộp đen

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

#### Kiểm thử hộp trắng

*Quy ước:* `db.xxx()` là hàm truy vấn CSDL, mỗi lời gọi là 1 câu lệnh; các câu lệnh tuần tự liền nhau được gộp thành một đỉnh; mọi `throw` / `return` nối về đỉnh `end`. Số đỉnh N tính cả `start` và `end`.

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `changePassword(userId, body)` – đổi mật khẩu của người dùng đang đăng nhập. Điểm cuối API tham chiếu: `POST /auth/change-password`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function changePassword(userId, body) {
  const ok = await db.checkPassword(userId, body.currentPassword);   // 1
  if (!ok)                                                             // 2
    throw new Error("Mật khẩu hiện tại không đúng");                   // 3
  const pw = body.newPassword;                                         // 4
  if (pw.length < 8 || pw.length > 20)                                 // 5
    throw new Error("Mật khẩu mới phải dài 8–20 ký tự");               // 6
  if (body.confirmPassword !== pw)                                     // 7
    throw new Error("Mật khẩu xác nhận không khớp");                   // 8
  if (pw === body.currentPassword)                                     // 9
    throw new Error("Mật khẩu mới không được trùng với mật khẩu hiện tại"); // 10
  await db.updatePassword(userId, pw);                                 // 11
  return { message: "Đổi mật khẩu thành công" };                       // 12
}
```

Tiền đề chung: đăng nhập bằng tài khoản `cb004` (hồ sơ `CB004`), mật khẩu hiện tại `Canbo@2026`.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: MK hiện tại sai"| n3[3]
    n2 -->|"S: MK hiện tại đúng"| n4[4]
    n4 --> n5{5}
    n5 -->|"Đ: sai độ dài"| n6[6]
    n5 -->|"S: dài 8–20"| n7{7}
    n7 -->|"Đ: xác nhận không khớp"| n8[8]
    n7 -->|"S: khớp"| n9{9}
    n9 -->|"Đ: trùng MK cũ"| n10[10]
    n9 -->|"S: khác MK cũ"| n1112["11,12"]
    n3 --> E(((end)))
    n6 --> E
    n8 --> E
    n10 --> E
    n1112 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 4 lệnh `throw` (3, 6, 8, 10) và lệnh `return` (11, 12) nằm trên 5 nhánh khác nhau của đồ thị, mỗi lệnh kết thúc hàm, nên cần 5 đường đi riêng. Với mỗi đường, chọn đầu vào sao cho các điểm quyết định đứng trước nhận nhánh Sai, còn điểm quyết định ngay trước lệnh cần phủ nhận nhánh Đúng. Đầu ra mong đợi là thông báo của lệnh `throw` / `return` ở cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.3_01 | start → 1 → 2 → 4 → 5 → 7 → 9 → 11 → 12 → end | `currentPassword` = "Canbo@2026", `newPassword` = `confirmPassword` = "Abc@1234567890" (14 ký tự) | "Đổi mật khẩu thành công"; mật khẩu của `cb004` đổi thành `Abc@1234567890` | Đúng như mong đợi |
| WB_UC1.3_02 | start → 1 → 2 → 3 → end | `currentPassword` = "Canbo@2025" (sai), `newPassword` = `confirmPassword` = "Abc@1234567890" | Lỗi "Mật khẩu hiện tại không đúng" | Đúng như mong đợi |
| WB_UC1.3_03 | start → 1 → 2 → 4 → 5 → 6 → end | `currentPassword` = "Canbo@2026", `newPassword` = `confirmPassword` = "Abc@123" (7 ký tự) | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" | Đúng như mong đợi |
| WB_UC1.3_05 | start → 1 → 2 → 4 → 5 → 7 → 8 → end | `currentPassword` = "Canbo@2026", `newPassword` = "Abc@1234567890", `confirmPassword` = "Abc@1234567891" | Lỗi "Mật khẩu xác nhận không khớp" | Đúng như mong đợi |
| WB_UC1.3_06 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → end | `currentPassword` = "Canbo@2026", `newPassword` = `confirmPassword` = "Canbo@2026" | Lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại" | Đúng như mong đợi |

**Độ bao phủ C1 = 12/12 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.3_01, WB_UC1.3_02, WB_UC1.3_03, WB_UC1.3_05, WB_UC1.3_06}** (5 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca gốc WB_UC1.3_01 đi nhánh Sai ở cả 4 điểm quyết định (đổi mật khẩu thành công); mỗi ca còn lại lật đúng một điểm quyết định sang nhánh Đúng, các điểm đứng trước giữ nhánh Sai.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!ok` | WB_UC1.3_02 | WB_UC1.3_01, 03, 05, 06 |
| 5 | `pw.length < 8 \|\| pw.length > 20` | WB_UC1.3_03 | WB_UC1.3_01, 05, 06 |
| 7 | `body.confirmPassword !== pw` | WB_UC1.3_05 | WB_UC1.3_01, 06 |
| 9 | `pw === body.currentPassword` | WB_UC1.3_06 | WB_UC1.3_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.3_01 | start → 1 → 2 → 4 → 5 → 7 → 9 → 11 → 12 → end | `currentPassword` = "Canbo@2026", `newPassword` = `confirmPassword` = "Abc@1234567890" | "Đổi mật khẩu thành công" | Đúng như mong đợi |
| WB_UC1.3_02 | start → 1 → 2 → 3 → end | `currentPassword` = "Canbo@2025" (sai) | Lỗi "Mật khẩu hiện tại không đúng" | Đúng như mong đợi |
| WB_UC1.3_03 | start → 1 → 2 → 4 → 5 → 6 → end | `newPassword` = `confirmPassword` = "Abc@123" (7 ký tự) | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" | Đúng như mong đợi |
| WB_UC1.3_05 | start → 1 → 2 → 4 → 5 → 7 → 8 → end | `newPassword` = "Abc@1234567890", `confirmPassword` = "Abc@1234567891" | Lỗi "Mật khẩu xác nhận không khớp" | Đúng như mong đợi |
| WB_UC1.3_06 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → end | `newPassword` = `confirmPassword` = "Canbo@2026" (trùng MK hiện tại) | Lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại" | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

*Độ phức tạp cyclomatic:* đồ thị ở mục b có N = 13 đỉnh (kể cả `start`, `end`), E = 16 cạnh, P = 4 điểm quyết định (2, 5, 7, 9) ⇒ V(G) = E − N + 2 = 16 − 13 + 2 = 5 = P + 1, đúng bằng số đường cơ sở ở bảng trên.

*Kết luận C2:* bộ ca **{WB_UC1.3_01, WB_UC1.3_02, WB_UC1.3_03, WB_UC1.3_05, WB_UC1.3_06}** (5 ca) đạt C2 = 100%.

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 5 tách thành **5a** `pw.length < 8` và **5b** `pw.length > 20`; với `||`, 5a Đúng thì sang câu 6 luôn, không xét 5b.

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
    n4 --> n5a{"5a: length < 8"}
    n5a -->|Đ| n6[6]
    n5a -->|S| n5b{"5b: length > 20"}
    n5b -->|Đ| n6
    n5b -->|S| n7{7}
    n7 -->|Đ| n8[8]
    n7 -->|S| n9{9}
    n9 -->|Đ| n10[10]
    n9 -->|S| n1112["11,12"]
    n3 --> E(((end)))
    n6 --> E
    n8 --> E
    n10 --> E
    n1112 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* WB_UC1.3_03 (7 ký tự) cho 5a = Đ nên 5b không được xét; muốn 5b = Đ thì 5a phải Sai, nên thêm ca WB_UC1.3_04 với mật khẩu mới 21 ký tự.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2 | `!ok` | WB_UC1.3_02 | WB_UC1.3_01, 03, 04, 05, 06 |
| 5a | `pw.length < 8` | WB_UC1.3_03 | WB_UC1.3_01, 04, 05, 06 |
| 5b | `pw.length > 20` | WB_UC1.3_04 | WB_UC1.3_01, 05, 06 |
| 7 | `body.confirmPassword !== pw` | WB_UC1.3_05 | WB_UC1.3_01, 06 |
| 9 | `pw === body.currentPassword` | WB_UC1.3_06 | WB_UC1.3_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.3_01 | start → 1 → 2 → 4 → 5a → 5b → 7 → 9 → 11 → 12 → end | `currentPassword` = "Canbo@2026", `newPassword` = `confirmPassword` = "Abc@1234567890" (14 ký tự) | "Đổi mật khẩu thành công" | Đúng như mong đợi |
| WB_UC1.3_02 | start → 1 → 2 → 3 → end | `currentPassword` = "Canbo@2025" (sai) | Lỗi "Mật khẩu hiện tại không đúng" | Đúng như mong đợi |
| WB_UC1.3_03 | start → 1 → 2 → 4 → 5a → 6 → end | `newPassword` = `confirmPassword` = "Abc@123" (7 ký tự) | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" | Đúng như mong đợi |
| WB_UC1.3_04 | start → 1 → 2 → 4 → 5a → 5b → 6 → end | `newPassword` = `confirmPassword` = "Abc@12345678901234567" (21 ký tự) | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" | Đúng như mong đợi |
| WB_UC1.3_05 | start → 1 → 2 → 4 → 5a → 5b → 7 → 8 → end | `newPassword` = "Abc@1234567890", `confirmPassword` = "Abc@1234567891" | Lỗi "Mật khẩu xác nhận không khớp" | Đúng như mong đợi |
| WB_UC1.3_06 | start → 1 → 2 → 4 → 5a → 5b → 7 → 9 → 10 → end | `newPassword` = `confirmPassword` = "Canbo@2026" | Lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (2, 5a, 5b, 7, 9 đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.3_01, WB_UC1.3_02, WB_UC1.3_03, WB_UC1.3_04, WB_UC1.3_05, WB_UC1.3_06}** (6 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `userId`, `body`; đỉnh `if` không def, không c-use, biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 4, 7, 9, 11 (`throw`) và 13 (`return`). Hàm không có vòng lặp nên không có kiểm thử vòng lặp.

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `userId`, `body` – def tham số |
| 2 | `const ok = await db.checkPassword(userId, body.currentPassword)` (câu 1) |
| 3 | `if (!ok)` (câu 2) |
| 4 | `throw new Error("Mật khẩu hiện tại không đúng")` (câu 3) |
| 5 | `const pw = body.newPassword` (câu 4) |
| 6 | `if (pw.length < 8 \|\| pw.length > 20)` (câu 5) |
| 7 | `throw new Error("Mật khẩu mới phải dài 8–20 ký tự")` (câu 6) |
| 8 | `if (body.confirmPassword !== pw)` (câu 7) |
| 9 | `throw new Error("Mật khẩu xác nhận không khớp")` (câu 8) |
| 10 | `if (pw === body.currentPassword)` (câu 9) |
| 11 | `throw new Error("Mật khẩu mới không được trùng …")` (câu 10) |
| 12 | `await db.updatePassword(userId, pw)` (câu 11) |
| 13 | `return { message: "Đổi mật khẩu thành công" }` (câu 12) |

```mermaid
flowchart TD
    n1["1: userId, body"] --> n2["2: ok = checkPassword(userId, body.currentPassword)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!ok"| n4(["4: throw"])
    n3 -->|"~(!ok)"| n5["5: pw = body.newPassword"]
    n5 --> n6{"6: Null"}
    n6 -->|"độ dài pw ngoài 8..20"| n7(["7: throw"])
    n6 -->|"~(độ dài pw ngoài 8..20)"| n8{"8: Null"}
    n8 -->|"body.confirmPassword ≠ pw"| n9(["9: throw"])
    n8 -->|"~(body.confirmPassword ≠ pw)"| n10{"10: Null"}
    n10 -->|"pw = body.currentPassword"| n11(["11: throw"])
    n10 -->|"~(pw = body.currentPassword)"| n12["12: updatePassword(userId, pw)"]
    n12 --> n13(["13: return"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {userId, body} | {} |
| 2 | {ok} | {userId, body} |
| 3 | {} | {} |
| 4 | {} | {} |
| 5 | {pw} | {body} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {} | {} |
| 10 | {} | {} |
| 11 | {} | {} |
| 12 | {} | {userId, pw} |
| 13 | {} | {} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `2→3`, `5→6`, `12→13` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (3, 4) | `!ok` | {ok} |
| (3, 5) | `~(!ok)` | {ok} |
| (6, 7) | `pw.length < 8 \|\| pw.length > 20` | {pw} |
| (6, 8) | `~(pw.length < 8 \|\| pw.length > 20)` | {pw} |
| (8, 9) | `body.confirmPassword !== pw` | {body, pw} |
| (8, 10) | `~(body.confirmPassword !== pw)` | {body, pw} |
| (10, 11) | `pw === body.currentPassword` | {pw, body} |
| (10, 12) | `~(pw === body.currentPassword)` | {pw, body} |

*Các biến:* hàm có **4 biến** – `userId`, `body` (tham số, def tại đỉnh 1), `ok` (def tại đỉnh 2), `pw` (def tại đỉnh 5).

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | userId | 1 | c-use đỉnh 2 | 1-2 |
| 2 | userId | 1 | c-use đỉnh 12 | 1-2-3-5-6-8-10-12 |
| 3 | body | 1 | c-use đỉnh 2 | 1-2 |
| 4 | body | 1 | c-use đỉnh 5 | 1-2-3-5 |
| 5 | body | 1 | p-use cạnh (8, 9) | 1-2-3-5-6-8-9 |
| 6 | body | 1 | p-use cạnh (8, 10) | 1-2-3-5-6-8-10 |
| 7 | body | 1 | p-use cạnh (10, 11) | 1-2-3-5-6-8-10-11 |
| 8 | body | 1 | p-use cạnh (10, 12) | 1-2-3-5-6-8-10-12 |
| 9 | ok | 2 | p-use cạnh (3, 4) | 2-3-4 |
| 10 | ok | 2 | p-use cạnh (3, 5) | 2-3-5 |
| 11 | pw | 5 | p-use cạnh (6, 7) | 5-6-7 |
| 12 | pw | 5 | p-use cạnh (6, 8) | 5-6-8 |
| 13 | pw | 5 | p-use cạnh (8, 9) | 5-6-8-9 |
| 14 | pw | 5 | p-use cạnh (8, 10) | 5-6-8-10 |
| 15 | pw | 5 | p-use cạnh (10, 11) | 5-6-8-10-11 |
| 16 | pw | 5 | p-use cạnh (10, 12) | 5-6-8-10-12 |
| 17 | pw | 5 | c-use đỉnh 12 | 5-6-8-10-12 |

Không biến nào bị gán lại sau khi gán lần đầu, nên mọi đường trong bảng đều là def-clear; không có bất thường dòng dữ liệu (biến nào cũng được gán trước khi dùng và được dùng sau khi gán).

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-5-6-8-10-12-13 (đổi mật khẩu thành công)
- **P2** = 1-2-3-4 (mật khẩu hiện tại sai)
- **P3** = 1-2-3-5-6-7 (mật khẩu mới sai độ dài)
- **P4** = 1-2-3-5-6-8-9 (xác nhận không khớp)
- **P5** = 1-2-3-5-6-8-10-11 (mật khẩu mới trùng mật khẩu hiện tại)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `userId` | {P1}: P1 chứa 1-2 (def tại 1 → c-use tại 2) | {P1}: P1 chứa 1-2 và 1-2-3-5-6-8-10-12 → tới cả 2 c-use | không áp dụng – `userId` không có p-use | {P1} |
| `body` | {P1}: P1 chứa 1-2 | {P1}: P1 chứa 1-2 và 1-2-3-5 → tới cả 2 c-use | {P1, P4, P5}: cạnh (8, 10), (10, 12) ở P1; (8, 9) chỉ có ở P4; (10, 11) chỉ có ở P5 | {P1, P4, P5}: mỗi cặp chỉ có 1 du-path, nằm trong P1, P4 hoặc P5 |
| `ok` | {P1} (2-3-5) | không áp dụng – `ok` không có c-use | {P1, P2}: 2-3-5 ở P1, 2-3-4 ở P2 | {P1, P2} |
| `pw` | {P1} (5-6-8) | {P1}: P1 chứa 5-6-8-10-12 | {P1, P3, P4, P5}: (6, 8), (8, 10), (10, 12) ở P1; (6, 7) ở P3; (8, 9) ở P4; (10, 11) ở P5 | {P1, P3, P4, P5} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `ok` ∧ `8 ≤ pw.length ≤ 20` ∧ `confirmPassword = pw` ∧ `pw ≠ currentPassword` | `currentPassword` = `Canbo@2026` (đúng), `newPassword` = `confirmPassword` = `Abc@1234567890` |
| P2 | `!ok` | `currentPassword` = `Canbo@2025` (sai) |
| P3 | `ok` ∧ `(pw.length < 8 ∨ pw.length > 20)` | `newPassword` = `confirmPassword` = `Abc@123` (7 ký tự) |
| P4 | `ok` ∧ `8 ≤ pw.length ≤ 20` ∧ `confirmPassword ≠ pw` | `newPassword` = `Abc@1234567890`, `confirmPassword` = `Abc@1234567891` |
| P5 | `ok` ∧ `8 ≤ pw.length ≤ 20` ∧ `confirmPassword = pw` ∧ `pw = currentPassword` | `newPassword` = `confirmPassword` = `Canbo@2026` |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.3_01 | P1 | `currentPassword` = "Canbo@2026", `newPassword` = `confirmPassword` = "Abc@1234567890" | "Đổi mật khẩu thành công" | Đúng như mong đợi | All-defs của cả 4 biến; All-c-uses của `userId`, `body`, `pw`; p-use (3, 5), (6, 8), (8, 10), (10, 12) |
| DF_UC1.3_02 | P2 | `currentPassword` = "Canbo@2025" | Lỗi "Mật khẩu hiện tại không đúng" | Đúng như mong đợi | All-p-uses của `ok` (cạnh (3, 4)) |
| DF_UC1.3_03 | P3 | `newPassword` = `confirmPassword` = "Abc@123" | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" | Đúng như mong đợi | All-p-uses của `pw` (cạnh (6, 7)) |
| DF_UC1.3_04 | P4 | `newPassword` = "Abc@1234567890", `confirmPassword` = "Abc@1234567891" | Lỗi "Mật khẩu xác nhận không khớp" | Đúng như mong đợi | All-p-uses của `body`, `pw` (cạnh (8, 9)) |
| DF_UC1.3_05 | P5 | `newPassword` = `confirmPassword` = "Canbo@2026" | Lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại" | Đúng như mong đợi | All-p-uses của `body`, `pw` (cạnh (10, 11)) |

*Kết luận dòng dữ liệu:* bộ 5 ca **{DF_UC1.3_01 … DF_UC1.3_05}** (trùng WB_UC1.3_01, 02, 03, 05, 06) đạt **All-du-paths** cho cả 4 biến `userId`, `body`, `ok`, `pw`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

#### Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* `changePassword()` (UC 1.3), `createAccount()` (UC 1.5), `setStatus()` (UC 1.7). Lớp truy cập CSDL được thay bằng stub.

*Phần dùng chung của tệp kiểm thử:*

```ts
import { beforeEach, describe, expect, test, vi } from "vitest";
import { changePassword, createAccount, setStatus } from "../src/auth/auth.service";
import { db } from "../src/auth/db";

vi.mock("../src/auth/db");

// Dữ liệu mẫu lấy từ "Dữ liệu chung" của bảng ca kiểm thử hộp đen UC 1.3, 1.5, 1.7.
const CB004 = "u-cb004";
const MK_HIEN_TAI = "Canbo@2026";
const MK_MOI = "Abc@1234567890"; // Mật khẩu mới chuẩn (14 ký tự) của UC 1.3
const ADMIN = { id: "u-cb001", status: "active" }; // cb001 (hồ sơ CB001) – Quản trị viên đang đăng nhập
const TK_CB002 = { id: "u-cb002", email: "binh.tt@tlu.edu.vn", status: "active" };
const CB004_ACTIVE = { id: CB004, status: "active" };
const CB004_LOCKED = { id: CB004, status: "locked" };
const CB005_LOCKED = { id: "u-cb005", status: "locked" };
const HS_CB010 = { id: "e-cb010", staffCode: "CB010", userId: null }; // CB010 - Đỗ Văn Long, chưa có tài khoản
const HS_CB004 = { id: "e-cb004", staffCode: "CB004", userId: CB004 }; // CB004 - Phạm Thị Dung, đã có tài khoản cb004
const ROLES = ["ADMIN", "TCCB", "TCKT", "EMPLOYEE"]; // 4 vai trò; EMPLOYEE = Cán bộ nhân sự

function givenCurrentPassword(pw) {
  vi.mocked(db.checkPassword).mockImplementation(async (_, input) => input === pw);
}

function givenAccountData() {
  vi.mocked(db.findUserByEmail).mockImplementation(async (email) => (email === TK_CB002.email ? TK_CB002 : undefined));
  vi.mocked(db.findEmployee).mockImplementation(async (id) => [HS_CB010, HS_CB004].find((e) => e.id === id));
  vi.mocked(db.findRole).mockImplementation(async (code) => (ROLES.includes(code) ? { code } : undefined));
  vi.mocked(db.insertUser).mockImplementation(async (_, emp) => ({ id: "u-new", username: emp.staffCode.toLowerCase() }));
}

function givenUser(user) {
  vi.mocked(db.findUser).mockImplementation(async (id) => (user && user.id === id ? user : undefined));
}

beforeEach(() => {
  vi.resetAllMocks();
});
```

- Các hằng là dữ liệu mẫu lấy từ phần *Dữ liệu chung* của các bảng ca kiểm thử hộp đen: tài khoản `cb004` có mật khẩu `Canbo@2026` (UC 1.3); tài khoản `cb002` dùng email `binh.tt@tlu.edu.vn`, hồ sơ `CB010` chưa có tài khoản, hồ sơ `CB004` đã có tài khoản `cb004` (UC 1.5); Quản trị viên `CB001` đang đăng nhập, `CB004` "Đang hoạt động", `CB005` "Bị khóa" (UC 1.7).
- `givenCurrentPassword(pw)` dựng stub `db.checkPassword`: trả về `true` khi mật khẩu nhập vào đúng bằng `pw` (mật khẩu đang lưu của `cb004`).
- `givenAccountData()` dựng "CSDL giả" cho UC 1.5: email `binh.tt@tlu.edu.vn` (của `cb002`) đã dùng; hồ sơ `CB010` chưa có tài khoản, hồ sơ `CB004` đã liên kết; có đủ 4 vai trò `ADMIN`, `TCCB`, `TCKT`, `EMPLOYEE`; `insertUser` lấy mã cán bộ viết thường làm tên đăng nhập.
- `givenUser(user)` dựng stub `db.findUser` cho UC 1.7.

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `changePassword(userId, body)`; mã kiểm thử nằm trong khối `describe("changePassword …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function changePassword(userId, body) {
  const ok = await db.checkPassword(userId, body.currentPassword);   // 1
  if (!ok)                                                             // 2
    throw new Error("Mật khẩu hiện tại không đúng");                   // 3
  const pw = body.newPassword;                                         // 4
  if (pw.length < 8 || pw.length > 20)                                 // 5
    throw new Error("Mật khẩu mới phải dài 8–20 ký tự");               // 6
  if (body.confirmPassword !== pw)                                     // 7
    throw new Error("Mật khẩu xác nhận không khớp");                   // 8
  if (pw === body.currentPassword)                                     // 9
    throw new Error("Mật khẩu mới không được trùng với mật khẩu hiện tại"); // 10
  await db.updatePassword(userId, pw);                                 // 11
  return { message: "Đổi mật khẩu thành công" };                       // 12
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `userId`, `body` (`currentPassword`, `newPassword`, `confirmPassword`) và **giá trị do CSDL trả về** ở câu 1 (`db.checkPassword` trả về `true` / `false`). Kiểm thử đơn vị không dùng CSDL thật nên lời gọi này được thay bằng **stub**: test quy định mật khẩu đang lưu của `cb004` là `Canbo@2026`, stub trả về `true` khi `currentPassword` trùng giá trị đó, nhờ đó điều khiển được câu 2 đi vào nhánh mong muốn. Các điểm quyết định còn lại (câu 5, 7, 9) chỉ phụ thuộc tham số `body`. *Đầu ra của đơn vị* là giá trị `return` ở câu 12 hoặc lỗi `throw` ở câu 3, 6, 8, 10; ngoài ra còn kiểm tra **tác dụng phụ** – câu 11 `db.updatePassword` có được gọi hay không (có gọi nghĩa là mật khẩu đã bị ghi vào CSDL).

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 2 `if (!ok)` | Đ | `currentPassword` = `Canbo@2025` ≠ MK đang lưu ⇒ stub `checkPassword` → `false` | Câu 3: lỗi "Mật khẩu hiện tại không đúng"; `updatePassword` không được gọi | UT_02 |
| | S | `currentPassword` = `Canbo@2026` ⇒ stub → `true` | (đi tiếp câu 4) | UT_01, 03–06 |
| Câu 5 `pw.length < 8` (5a) | Đ | `newPassword` = `Abc@123` (7 ký tự) | Câu 6: lỗi "Mật khẩu mới phải dài 8–20 ký tự"; `updatePassword` không được gọi | UT_03 |
| Câu 5 `pw.length > 20` (5b) | Đ | `newPassword` 21 ký tự (5a Sai nên 5b mới được xét) | Như câu 6 ở trên | UT_04 |
| | S | `newPassword` dài 8–20 ký tự (`Abc@1234567890`, `Canbo@2026`) | (đi tiếp câu 7) | UT_01, 05, 06 |
| Câu 7 `confirmPassword !== pw` | Đ | `confirmPassword` = `Abc@1234567891` ≠ `newPassword` | Câu 8: lỗi "Mật khẩu xác nhận không khớp"; `updatePassword` không được gọi | UT_05 |
| | S | `confirmPassword` = `newPassword` | (đi tiếp câu 9) | UT_01, 06 |
| Câu 9 `pw === currentPassword` | Đ | `newPassword` = `currentPassword` = `Canbo@2026` | Câu 10: lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại"; `updatePassword` không được gọi | UT_06 |
| | S | `newPassword` = `Abc@1234567890` ≠ `currentPassword` | Câu 11, 12: `updatePassword(cb004, "Abc@1234567890")` được gọi; trả về `{ message: "Đổi mật khẩu thành công" }` | UT_01 |

Sáu ca trên đi đúng 6 đường của ca hộp trắng WB_UC1.3_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Mã nguồn **không có câu lệnh nào** kiểm tra ký tự đặc biệt, nên phân tích mã không sinh ra ca cho ràng buộc "có ít nhất 1 ký tự đặc biệt" của X2; vì vậy bổ sung ca UT_UC1.3_07 thiết kế theo đặc tả (mong đợi lỗi, hàm thật lại đổi thành công ⇒ phát hiện lỗi thiếu chức năng).

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.3 (cột *Dữ liệu kiểm thử*, kèm "dữ liệu chuẩn": Mật khẩu hiện tại `Canbo@2026`, Mật khẩu mới = Xác nhận = `Abc@1234567890`); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.3_01–06). Mỗi ca hộp đen được chuyển thành tham số `body`, còn "mật khẩu đang lưu của `cb004`" chuyển thành stub `checkPassword`. Cả 6 đường của hàm đều có ca hộp đen tương ứng nên không cần dữ liệu bổ sung từ hộp trắng. Các ca hộp đen còn lại không có ca đơn vị riêng vì không mở thêm đường nào trong hàm: biên hợp lệ TC_UC1.3_13–16 đi cùng đường với TC_UC1.3_12; TC_UC1.3_02 (trống), TC_UC1.3_03 (trống), TC_UC1.3_08, 09 đi cùng đường với TC_UC1.3_01, 04, 07; TC_UC1.3_11 (Hủy trên hộp thoại) xảy ra ở giao diện trước khi hàm được gọi.

**c) Bảng ca kiểm thử**

Tiền đề chung: người dùng `cb004` (`userId` = `u-cb004`), mật khẩu đang lưu `Canbo@2026`.

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số `body`) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.3_01 | WB_UC1.3_01 (P1) | TC_UC1.3_12 | `currentPassword` = `Canbo@2026`, `newPassword` = `confirmPassword` = `Abc@1234567890` | `checkPassword` → `true` | Trả về `{ message: "Đổi mật khẩu thành công" }`; `updatePassword(u-cb004, "Abc@1234567890")` được gọi | Đạt |
| UT_UC1.3_02 | WB_UC1.3_02 (P2) | TC_UC1.3_01 | `currentPassword` = `Canbo@2025` (sai), `newPassword` = `confirmPassword` = `Abc@1234567890` | `checkPassword` → `false` | Lỗi "Mật khẩu hiện tại không đúng"; `updatePassword` không được gọi | Đạt |
| UT_UC1.3_03 | WB_UC1.3_03 (P3, 5a Đ) | TC_UC1.3_04 | `currentPassword` = `Canbo@2026`, `newPassword` = `confirmPassword` = `Abc@123` (7 ký tự) | `checkPassword` → `true` | Lỗi "Mật khẩu mới phải dài 8–20 ký tự"; `updatePassword` không được gọi | Đạt |
| UT_UC1.3_04 | WB_UC1.3_04 (P3, 5b Đ) | TC_UC1.3_05 | `currentPassword` = `Canbo@2026`, `newPassword` = `confirmPassword` = `Abc@12345678901234567` (21 ký tự) | `checkPassword` → `true` | Lỗi "Mật khẩu mới phải dài 8–20 ký tự"; `updatePassword` không được gọi | Đạt |
| UT_UC1.3_05 | WB_UC1.3_05 (P4) | TC_UC1.3_07 | `currentPassword` = `Canbo@2026`, `newPassword` = `Abc@1234567890`, `confirmPassword` = `Abc@1234567891` | `checkPassword` → `true` | Lỗi "Mật khẩu xác nhận không khớp"; `updatePassword` không được gọi | Đạt |
| UT_UC1.3_06 | WB_UC1.3_06 (P5) | TC_UC1.3_10 | `currentPassword` = `newPassword` = `confirmPassword` = `Canbo@2026` | `checkPassword` → `true` | Lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại"; `updatePassword` không được gọi | Đạt |
| UT_UC1.3_07 | – (đặc tả X2: có ký tự đặc biệt) | TC_UC1.3_06 | `currentPassword` = `Canbo@2026`, `newPassword` = `confirmPassword` = `Abcd12345` (9 ký tự, không có ký tự đặc biệt) | `checkPassword` → `true` | Lỗi "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt" | **Không đạt** – `promise resolved "{ message: 'Đổi mật khẩu thành công' }" instead of rejecting` |

**d) Mã kiểm thử**

```ts
describe("changePassword – UC 1.3 Đổi mật khẩu", () => {
  test("UT_UC1.3_01 Test_ChangePassword_DuLieuHopLe_DoiThanhCong", async () => {
    // Dữ liệu: TC_UC1.3_12
    givenCurrentPassword(MK_HIEN_TAI);

    const res = await changePassword(CB004,
      { currentPassword: MK_HIEN_TAI, newPassword: MK_MOI, confirmPassword: MK_MOI });

    expect(res).toEqual({ message: "Đổi mật khẩu thành công" });
    expect(db.updatePassword).toHaveBeenCalledWith(CB004, MK_MOI);
  });

  test("UT_UC1.3_02 Test_ChangePassword_SaiMatKhauHienTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.3_01
    givenCurrentPassword(MK_HIEN_TAI);

    await expect(changePassword(CB004,
      { currentPassword: "Canbo@2025", newPassword: MK_MOI, confirmPassword: MK_MOI }))
      .rejects.toThrow("Mật khẩu hiện tại không đúng");
    expect(db.updatePassword).not.toHaveBeenCalled();
  });

  test("UT_UC1.3_03 Test_ChangePassword_MatKhauMoi7KyTu_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.3_04
    givenCurrentPassword(MK_HIEN_TAI);

    await expect(changePassword(CB004,
      { currentPassword: MK_HIEN_TAI, newPassword: "Abc@123", confirmPassword: "Abc@123" }))
      .rejects.toThrow("Mật khẩu mới phải dài 8–20 ký tự");
    expect(db.updatePassword).not.toHaveBeenCalled();
  });

  test("UT_UC1.3_04 Test_ChangePassword_MatKhauMoi21KyTu_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.3_05
    givenCurrentPassword(MK_HIEN_TAI);

    await expect(changePassword(CB004,
      { currentPassword: MK_HIEN_TAI, newPassword: "Abc@12345678901234567", confirmPassword: "Abc@12345678901234567" }))
      .rejects.toThrow("Mật khẩu mới phải dài 8–20 ký tự");
    expect(db.updatePassword).not.toHaveBeenCalled();
  });

  test("UT_UC1.3_05 Test_ChangePassword_XacNhanKhongKhop_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.3_07
    givenCurrentPassword(MK_HIEN_TAI);

    await expect(changePassword(CB004,
      { currentPassword: MK_HIEN_TAI, newPassword: MK_MOI, confirmPassword: "Abc@1234567891" }))
      .rejects.toThrow("Mật khẩu xác nhận không khớp");
    expect(db.updatePassword).not.toHaveBeenCalled();
  });

  test("UT_UC1.3_06 Test_ChangePassword_TrungMatKhauHienTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.3_10
    givenCurrentPassword(MK_HIEN_TAI);

    await expect(changePassword(CB004,
      { currentPassword: MK_HIEN_TAI, newPassword: MK_HIEN_TAI, confirmPassword: MK_HIEN_TAI }))
      .rejects.toThrow("Mật khẩu mới không được trùng với mật khẩu hiện tại");
    expect(db.updatePassword).not.toHaveBeenCalled();
  });

  // Ca dưới thiết kế theo đặc tả UC 1.3 (không có trong bộ ca hộp trắng).
  test("UT_UC1.3_07 Test_ChangePassword_KhongCoKyTuDacBiet_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.3_06
    givenCurrentPassword(MK_HIEN_TAI);

    await expect(changePassword(CB004,
      { currentPassword: MK_HIEN_TAI, newPassword: "Abcd12345", confirmPassword: "Abcd12345" }),
      "đặc tả X2: mật khẩu mới phải có ít nhất 1 ký tự đặc biệt")
      .rejects.toThrow("Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt");
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenCurrentPassword(MK_HIEN_TAI)` quy định mật khẩu đang lưu là `Canbo@2026`, nên stub `db.checkPassword` tự trả `true` / `false` tùy `currentPassword` mà ca truyền vào. Mọi test đều dùng cùng một lệnh Arrange này; chính cột *Đầu vào* quyết định nhánh của câu 2.
- **Act** (thực hiện) ← cột *Đầu vào* (lấy từ ca hộp đen ghi trong chú thích `// Dữ liệu: …`): gọi `changePassword(CB004, { currentPassword, newPassword, confirmPassword })` với đúng bộ giá trị của ca.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: giá trị trả về kiểm tra bằng `expect(res).toEqual({ message: … })`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc có / không ghi CSDL ở câu 11 kiểm tra bằng `expect(db.updatePassword).toHaveBeenCalledWith(CB004, MK_MOI)` / `.not.toHaveBeenCalled()`.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.3_01 | Dữ liệu TC_UC1.3_12: `givenCurrentPassword(MK_HIEN_TAI)`; `currentPassword` đúng → câu 2 Sai; MK mới 14 ký tự, khớp, khác MK cũ → câu 5, 7, 9 Sai | `changePassword(CB004, { currentPassword: MK_HIEN_TAI, newPassword: MK_MOI, confirmPassword: MK_MOI })` | `res` bằng `{ message: "Đổi mật khẩu thành công" }`; `updatePassword` được gọi với `(CB004, "Abc@1234567890")` (câu 11 đã chạy) |
| UT_UC1.3_02 | Dữ liệu TC_UC1.3_01: `currentPassword` = `"Canbo@2025"` → stub trả `false` → câu 2 Đúng | `changePassword(CB004, { currentPassword: "Canbo@2025", … })` | `rejects.toThrow` đúng thông báo câu 3; `updatePassword` không được gọi |
| UT_UC1.3_03 | Dữ liệu TC_UC1.3_04: MK mới `"Abc@123"` → 5a Đúng | `changePassword(CB004, { …, newPassword: "Abc@123", confirmPassword: "Abc@123" })` | `rejects.toThrow` đúng thông báo câu 6; `updatePassword` không được gọi |
| UT_UC1.3_04 | Dữ liệu TC_UC1.3_05: MK mới 21 ký tự → 5a Sai, 5b Đúng | `changePassword(CB004, { …, newPassword: "Abc@12345678901234567", … })` | Như UT_UC1.3_03 |
| UT_UC1.3_05 | Dữ liệu TC_UC1.3_07: `confirmPassword` = `"Abc@1234567891"` → câu 7 Đúng | `changePassword(CB004, { …, newPassword: MK_MOI, confirmPassword: "Abc@1234567891" })` | `rejects.toThrow` đúng thông báo câu 8; `updatePassword` không được gọi |
| UT_UC1.3_06 | Dữ liệu TC_UC1.3_10: MK mới = `MK_HIEN_TAI` → câu 9 Đúng | `changePassword(CB004, { currentPassword: MK_HIEN_TAI, newPassword: MK_HIEN_TAI, confirmPassword: MK_HIEN_TAI })` | `rejects.toThrow` đúng thông báo câu 10; `updatePassword` không được gọi |
| UT_UC1.3_07 | Dữ liệu TC_UC1.3_06: MK mới `"Abcd12345"` (hợp lệ theo mã, sai theo đặc tả X2) | `changePassword(CB004, { …, newPassword: "Abcd12345", confirmPassword: "Abcd12345" })` | `rejects.toThrow("Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt")`; tham số thứ hai của `expect` là thông điệp giải thích khi test không đạt |

Ca UT_UC1.3_07 được thiết kế theo đặc tả UC 1.3 (ràng buộc ký tự đặc biệt của X2, ca hộp đen TC_UC1.3_06), không có trong bộ ca hộp trắng.

#### Kiểm thử tự động

**Kiểm thử bằng Playwright:** 16 ca kiểm thử hộp đen, mỗi ca một `test(...)` mang đúng mã ca. Kết quả chạy thực tế: **15 đạt / 1 không đạt**.

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.3_01 | Mật khẩu hiện tại sai | Mật khẩu hiện tại: `Canbo@2025` | Báo "Mật khẩu hiện tại không đúng"; không hiện hộp thoại xác nhận; mật khẩu không đổi. | `TC_UC1.3_01` (mục b) |
| TC_UC1.3_02 | Mật khẩu hiện tại để trống | Mật khẩu hiện tại: *(trống)* | Như TC_UC1.3_01. | `TC_UC1.3_02` (mục b) |
| TC_UC1.3_03 | Mật khẩu mới để trống | Mật khẩu mới: *(trống)*, Xác nhận: *(trống)* | Báo "Mật khẩu mới phải dài 8–20 ký tự"; mật khẩu không đổi. | `TC_UC1.3_03` (mục b) |
| TC_UC1.3_04 | Mật khẩu mới 7 ký tự (min-) | Mật khẩu mới: `Abc@123`, Xác nhận: `Abc@123` | Báo "Mật khẩu mới phải dài 8–20 ký tự"; mật khẩu không đổi. | `TC_UC1.3_04` (mục b) |
| TC_UC1.3_05 | Mật khẩu mới 21 ký tự (max+) | Mật khẩu mới: `Abc@12345678901234567`, Xác nhận: `Abc@12345678901234567` | Báo "Mật khẩu mới phải dài 8–20 ký tự"; mật khẩu không đổi. | `TC_UC1.3_05` (mục b) |
| TC_UC1.3_06 | Mật khẩu mới không có ký tự đặc biệt | Mật khẩu mới: `Abcd12345` (9 ký tự), Xác nhận: `Abcd12345` | Báo "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt"; mật khẩu không đổi. | `TC_UC1.3_06` (mục b) |
| TC_UC1.3_07 | Xác nhận khác Mật khẩu mới | Xác nhận: `Abc@1234567891` | Báo "Mật khẩu xác nhận không khớp"; quay lại biểu mẫu, mật khẩu không đổi. | `TC_UC1.3_07` (mục b) |
| TC_UC1.3_08 | Xác nhận chỉ khác chữ hoa / thường | Xác nhận: `abc@1234567890` | Như TC_UC1.3_07. | `TC_UC1.3_08` (mục b) |
| TC_UC1.3_09 | Xác nhận để trống | Xác nhận: *(trống)* | Như TC_UC1.3_07. | `TC_UC1.3_09` (mục b) |
| TC_UC1.3_10 | Mật khẩu mới trùng Mật khẩu hiện tại | Mật khẩu mới: `Canbo@2026`, Xác nhận: `Canbo@2026` | Báo "Mật khẩu mới không được trùng với mật khẩu hiện tại"; không ghi lịch sử, mật khẩu không đổi. | `TC_UC1.3_10` (mục b) |
| TC_UC1.3_11 | Hủy trên hộp thoại xác nhận | Dữ liệu chuẩn | Đóng hộp thoại, quay lại màn hình trước đó; bước 5 đăng nhập thành công (mật khẩu không đổi), không có dòng lịch sử mới. | `TC_UC1.3_11` (mục b) |
| TC_UC1.3_12 | Đổi thành công – giá trị danh nghĩa | Dữ liệu chuẩn: Mật khẩu mới `Abc@1234567890` (14 ký tự) | Hiện hộp thoại xác nhận; sau khi đồng ý báo "Đổi mật khẩu thành công", ghi 1 dòng lịch sử; bước 5 đăng nhập được bằng mật khẩu mới. | `TC_UC1.3_12` (mục b) |
| TC_UC1.3_13 | Mật khẩu mới 8 ký tự (min) | Mật khẩu mới: `Abc@1234`, Xác nhận: `Abc@1234` | Như TC_UC1.3_12. | `TC_UC1.3_13` (mục b) |
| TC_UC1.3_14 | Mật khẩu mới 9 ký tự (min+) | Mật khẩu mới: `Abc@12345`, Xác nhận: `Abc@12345` | Như TC_UC1.3_12. | `TC_UC1.3_14` (mục b) |
| TC_UC1.3_15 | Mật khẩu mới 19 ký tự (max-) | Mật khẩu mới: `Abc@123456789012345`, Xác nhận: `Abc@123456789012345` | Như TC_UC1.3_12. | `TC_UC1.3_15` (mục b) |
| TC_UC1.3_16 | Mật khẩu mới 20 ký tự (max) | Mật khẩu mới: `Abc@1234567890123456`, Xác nhận: `Abc@1234567890123456` | Như TC_UC1.3_12. | `TC_UC1.3_16` (mục b) |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.3: ĐỔI MẬT KHẨU (Nguyễn Hồng Phúc)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.3_01 … TC_UC1.3_16.
import { expect, expectMessage, login, loginOk, logout, test } from "./support/fixtures";
import { sql } from "./support/db";
import { auditCount, resetPassword, userRow } from "./support/test-data";

const CURRENT = "Canbo@2026"; // mật khẩu đang lưu của cb004
const STD = { current: CURRENT, next: "Abc@1234567890", confirm: "Abc@1234567890" }; // dữ liệu chuẩn

const MSG = {
  wrongCurrent: "Mật khẩu hiện tại không đúng",
  length: "Mật khẩu mới phải dài 8–20 ký tự",
  special: "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt",
  mismatch: "Mật khẩu xác nhận không khớp",
  same: "Mật khẩu mới không được trùng với mật khẩu hiện tại",
  success: "Đổi mật khẩu thành công",
};

async function storedHash() {
  const [row] = await sql(
    `select a.password from account a join auth_users u on u.id = a."userId" where u.username = 'cb004'`,
  );
  return row.password as string;
}

test.describe("UC 1.3 – Đổi mật khẩu", () => {
  let userId: string;

  test.beforeEach(async ({ page }) => {
    await resetPassword("CB004"); // trước mỗi ca mật khẩu được khôi phục về Canbo@2026
    userId = (await userRow("CB004")).id;
    await loginOk(page, "CB004", CURRENT);
    await page.goto("/my/change-password"); // bước 1: chọn "Đổi mật khẩu"
  });

  /** Bước 2–3: nhập biểu mẫu và nhấn "Lưu" (nút "Lưu mật khẩu"). */
  async function submit(page: import("@playwright/test").Page, d: typeof STD) {
    await page.locator("#currentPassword").fill(d.current);
    await page.locator("#newPassword").fill(d.next);
    await page.locator("#confirmPassword").fill(d.confirm);
    await page.getByRole("button", { name: "Lưu mật khẩu" }).click();
  }

  const confirmDialog = (page: import("@playwright/test").Page) =>
    page.getByRole("alertdialog", { name: "Xác nhận đổi mật khẩu" });

  /** Ca không hợp lệ: báo đúng thông báo, không hiện hộp thoại xác nhận, mật khẩu không đổi. */
  async function expectRejected(page: import("@playwright/test").Page, data: typeof STD, message: string) {
    const before = await storedHash();
    const historyBefore = await auditCount(userId, "CHANGE_PASSWORD");
    await submit(page, data);
    await expectMessage(page, message);
    await expect(confirmDialog(page)).toBeHidden();
    expect(await storedHash(), "mật khẩu không đổi").toBe(before);
    expect(await auditCount(userId, "CHANGE_PASSWORD"), "không ghi lịch sử").toBe(historyBefore);
  }

  test("TC_UC1.3_01 – Mật khẩu hiện tại sai", async ({ page }) => {
    await expectRejected(page, { ...STD, current: "Canbo@2025" }, MSG.wrongCurrent);
  });

  test("TC_UC1.3_02 – Mật khẩu hiện tại để trống", async ({ page }) => {
    await expectRejected(page, { ...STD, current: "" }, MSG.wrongCurrent);
  });

  test("TC_UC1.3_03 – Mật khẩu mới để trống", async ({ page }) => {
    await expectRejected(page, { ...STD, next: "", confirm: "" }, MSG.length);
  });

  test("TC_UC1.3_04 – Mật khẩu mới 7 ký tự (min-)", async ({ page }) => {
    await expectRejected(page, { ...STD, next: "Abc@123", confirm: "Abc@123" }, MSG.length);
  });

  test("TC_UC1.3_05 – Mật khẩu mới 21 ký tự (max+)", async ({ page }) => {
    const pw = "Abc@12345678901234567";
    expect(pw).toHaveLength(21);
    await expectRejected(page, { ...STD, next: pw, confirm: pw }, MSG.length);
  });

  test("TC_UC1.3_06 – Mật khẩu mới không có ký tự đặc biệt", async ({ page }) => {
    await expectRejected(page, { ...STD, next: "Abcd12345", confirm: "Abcd12345" }, MSG.special);
  });

  test("TC_UC1.3_07 – Xác nhận khác Mật khẩu mới", async ({ page }) => {
    await expectRejected(page, { ...STD, confirm: "Abc@1234567891" }, MSG.mismatch);
  });

  test("TC_UC1.3_08 – Xác nhận chỉ khác chữ hoa / thường", async ({ page }) => {
    await expectRejected(page, { ...STD, confirm: "abc@1234567890" }, MSG.mismatch);
  });

  test("TC_UC1.3_09 – Xác nhận để trống", async ({ page }) => {
    await expectRejected(page, { ...STD, confirm: "" }, MSG.mismatch);
  });

  test("TC_UC1.3_10 – Mật khẩu mới trùng Mật khẩu hiện tại", async ({ page }) => {
    await expectRejected(page, { ...STD, next: CURRENT, confirm: CURRENT }, MSG.same);
  });

  test("TC_UC1.3_11 – Hủy trên hộp thoại xác nhận", async ({ page }) => {
    const before = await storedHash();
    const historyBefore = await auditCount(userId, "CHANGE_PASSWORD");
    await submit(page, STD);
    await expect(confirmDialog(page)).toBeVisible();
    await confirmDialog(page).getByRole("button", { name: "Hủy" }).click(); // bước 4
    await expect(confirmDialog(page)).toBeHidden();
    await expect(page.locator("#currentPassword")).toBeVisible(); // quay lại biểu mẫu
    expect(await storedHash()).toBe(before);
    expect(await auditCount(userId, "CHANGE_PASSWORD")).toBe(historyBefore);
    // bước 5: đăng xuất, đăng nhập lại bằng mật khẩu cũ
    await logout(page);
    await loginOk(page, "CB004", CURRENT);
  });

  const success: Array<[string, string, string]> = [
    ["TC_UC1.3_12", "Đổi thành công – giá trị danh nghĩa (14 ký tự)", "Abc@1234567890"],
    ["TC_UC1.3_13", "Mật khẩu mới 8 ký tự (min)", "Abc@1234"],
    ["TC_UC1.3_14", "Mật khẩu mới 9 ký tự (min+)", "Abc@12345"],
    ["TC_UC1.3_15", "Mật khẩu mới 19 ký tự (max-)", "Abc@123456789012345"],
    ["TC_UC1.3_16", "Mật khẩu mới 20 ký tự (max)", "Abc@1234567890123456"],
  ];
  for (const [id, title, pw] of success) {
    test(`${id} – ${title}`, async ({ page }) => {
      const historyBefore = await auditCount(userId, "CHANGE_PASSWORD");
      await submit(page, { current: CURRENT, next: pw, confirm: pw });
      await expect(confirmDialog(page)).toBeVisible(); // hiện hộp thoại xác nhận
      await confirmDialog(page).getByRole("button", { name: "Xác nhận" }).click(); // "Đồng ý"
      await expectMessage(page, MSG.success);
      expect(await auditCount(userId, "CHANGE_PASSWORD"), "ghi 1 dòng lịch sử").toBe(historyBefore + 1);
      // bước 5: đăng xuất, đăng nhập lại bằng mật khẩu mới
      await logout(page);
      await login(page, "cb004", pw);
      await expect(page).not.toHaveURL(/\/login/, { timeout: 15_000 });
    });
  }
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.3_01 | Đạt | 4.7 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_02 | Đạt | 4.2 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_03 | Đạt | 4.3 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_04 | Đạt | 3.9 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_05 | Đạt | 4.5 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_06 | Không đạt | 12.3 | Không thấy thông báo "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt". Hệ thống hiển thị: "Mật khẩu mới phải dài 8–20 ký tự và chứa ít nhất 1 ký tự đặc biệt" |
| TC_UC1.3_07 | Đạt | 5.2 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_08 | Đạt | 4.1 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_09 | Đạt | 4.3 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_10 | Đạt | 4.1 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_11 | Đạt | 7.6 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_12 | Đạt | 12.8 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_13 | Đạt | 12.8 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_14 | Đạt | 12.3 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_15 | Đạt | 13.1 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_16 | Đạt | 12.8 | Hệ thống cho kết quả đúng như mong đợi. |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✓  169 UC 1.3 – Đổi mật khẩu › TC_UC1.3_01 – Mật khẩu hiện tại sai (4.7s)
  ✓  170 UC 1.3 – Đổi mật khẩu › TC_UC1.3_02 – Mật khẩu hiện tại để trống (4.2s)
  ✓  171 UC 1.3 – Đổi mật khẩu › TC_UC1.3_03 – Mật khẩu mới để trống (4.3s)
  ✓  172 UC 1.3 – Đổi mật khẩu › TC_UC1.3_04 – Mật khẩu mới 7 ký tự (min-) (3.9s)
  ✓  173 UC 1.3 – Đổi mật khẩu › TC_UC1.3_05 – Mật khẩu mới 21 ký tự (max+) (4.5s)
  ✘  174 UC 1.3 – Đổi mật khẩu › TC_UC1.3_06 – Mật khẩu mới không có ký tự đặc biệt (12.3s)
  ✓  175 UC 1.3 – Đổi mật khẩu › TC_UC1.3_07 – Xác nhận khác Mật khẩu mới (5.2s)
  ✓  176 UC 1.3 – Đổi mật khẩu › TC_UC1.3_08 – Xác nhận chỉ khác chữ hoa / thường (4.1s)
  ✓  177 UC 1.3 – Đổi mật khẩu › TC_UC1.3_09 – Xác nhận để trống (4.3s)
  ✓  178 UC 1.3 – Đổi mật khẩu › TC_UC1.3_10 – Mật khẩu mới trùng Mật khẩu hiện tại (4.1s)
  ✓  179 UC 1.3 – Đổi mật khẩu › TC_UC1.3_11 – Hủy trên hộp thoại xác nhận (7.6s)
  ✓  180 UC 1.3 – Đổi mật khẩu › TC_UC1.3_12 – Đổi thành công – giá trị danh nghĩa (14 ký tự) (12.8s)
  ✓  181 UC 1.3 – Đổi mật khẩu › TC_UC1.3_13 – Mật khẩu mới 8 ký tự (min) (12.8s)
  ✓  182 UC 1.3 – Đổi mật khẩu › TC_UC1.3_14 – Mật khẩu mới 9 ký tự (min+) (12.3s)
  ✓  183 UC 1.3 – Đổi mật khẩu › TC_UC1.3_15 – Mật khẩu mới 19 ký tự (max-) (13.1s)
  ✓  184 UC 1.3 – Đổi mật khẩu › TC_UC1.3_16 – Mật khẩu mới 20 ký tự (max) (12.8s)
```

**Nhận xét – lỗi phát hiện**

- **Thông báo gộp:** hệ thống chỉ có một câu "Mật khẩu mới phải dài 8–20 ký tự và chứa ít nhất 1 ký tự đặc biệt" cho cả ràng buộc độ dài và ràng buộc ký tự đặc biệt. Các ca về độ dài (TC_UC1.3_03 – 05) vẫn đạt vì câu của hệ thống chứa nguyên văn câu mong đợi; TC_UC1.3_06 (thiếu ký tự đặc biệt) không đạt vì đặc tả tách riêng câu "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt".
- Các ca thành công đều kiểm tra được đủ ba ý của kết quả mong đợi: hộp thoại xác nhận, ghi 1 dòng lịch sử `CHANGE_PASSWORD`, đăng nhập lại được bằng mật khẩu mới.

### Thêm mới tài khoản người dùng (UC 1.5)

#### Đặc tả chức năng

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

#### Kiểm thử hộp đen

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

#### Kiểm thử hộp trắng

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

---

#### Kiểm thử đơn vị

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

Sáu ca trên đi đúng các đường của ca hộp trắng WB_UC1.5_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Mã nguồn **không có câu lệnh nào** kiểm tra định dạng email, nên phân tích mã không sinh ra ca cho ràng buộc định dạng của X1; vì vậy bổ sung ca UT_UC1.5_07 thiết kế theo đặc tả.

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.5 (cột *Dữ liệu kiểm thử*, kèm "dữ liệu chuẩn": Email `long.dv@tlu.edu.vn`, Hồ sơ `CB010 - Đỗ Văn Long`, Vai trò `Cán bộ nhân sự`); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.5_01–06). Mỗi ca hộp đen được chuyển thành tham số `data` và giá trị stub tương ứng: hồ sơ → `employeeId` + giá trị `findEmployee` trả về; "Email đã có trong CSDL" → giá trị `findUserByEmail` trả về; vai trò "Cán bộ nhân sự" → `roleCode` = `EMPLOYEE`. Nhánh "mã vai trò không có trong hệ thống" (câu 9 Đúng) không xảy ra được từ giao diện (danh sách chỉ có 4 vai trò, vùng X3-N2 của hộp đen) nên không có ca hộp đen; dữ liệu của UT_UC1.5_05 **bổ sung từ hộp trắng**. Các ràng buộc của X1 được phân thành hai loại:

- **Định dạng Email – máy chủ phải kiểm tra lại.** API `POST /api/accounts` gọi được trực tiếp, bỏ qua biểu mẫu (giống nhánh vai trò không hợp lệ ở trên). Nếu hàm nhận Email sai định dạng thì tài khoản được lưu với Email không dùng được, nên mật khẩu tạm thời không bao giờ tới được người dùng. Vì vậy hàm `createAccount` thiếu kiểm tra này là một lỗi: ca UT_UC1.5_07 (dữ liệu TC_UC1.5_05) phát hiện **BUG_UC1.5_01**. TC_UC1.5_06 thuộc cùng luật (X1-R2) nên không viết thêm ca.
- **Độ dài Email ≤ 255 – chỉ biểu mẫu kiểm tra** *(giả định)*. Giới hạn này trùng độ dài cột Email trong CSDL, nên khi bị vượt qua thì chính CSDL từ chối lưu, không có dữ liệu sai được ghi. Do đó không đòi hàm kiểm tra lại, và các ca biên TC_UC1.5_07, 14, 15 không có ca đơn vị.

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

  // Ca dưới thiết kế theo đặc tả UC 1.5 (không có trong bộ ca hộp trắng).
  test("UT_UC1.5_07 Test_CreateAccount_EmailSaiDinhDang_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.5_05
    givenAccountData();

    await expect(createAccount({ email: "long.dvtlu.edu.vn", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" }),
      "đặc tả X1: email phải có dạng tên@tên-miền").rejects.toThrow("Email không đúng định dạng");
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

Ca UT_UC1.5_07 được thiết kế theo đặc tả UC 1.5 (ràng buộc định dạng của X1, ca hộp đen TC_UC1.5_05), không có trong bộ ca hộp trắng.

#### Kiểm thử tự động

**Kiểm thử bằng Playwright:** 15 ca kiểm thử hộp đen, mỗi ca một `test(...)` mang đúng mã ca. Kết quả chạy thực tế: **10 đạt / 5 không đạt**.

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
| TC_UC1.5_13 | Thêm thành công – giá trị danh nghĩa | Email: `long.dv@tlu.edu.vn` (18 ký tự), Hồ sơ `CB010`, Vai trò `Cán bộ nhân sự` | Báo "Tạo tài khoản thành công"; tài khoản `cb010` hiện trong danh sách, vai trò Cán bộ nhân sự, liên kết hồ sơ `CB010`; ghi lịch sử; hộp thư nhận email chứa mật khẩu tạm thời. | `TC_UC1.5_13` (mục b) |
| TC_UC1.5_14 | Email dài 254 ký tự (max-) | Email: `E(58)` (254 ký tự), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu đủ 254 ký tự (không bị cắt). | `TC_UC1.5_14` (mục b) |
| TC_UC1.5_15 | Email dài 255 ký tự (max) | Email: `E(59)` (255 ký tự), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu đủ 255 ký tự (không bị cắt). | `TC_UC1.5_15` (mục b) |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG (Nguyễn Hồng Phúc)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.5_01 … TC_UC1.5_15.
import type { Locator, Page } from "@playwright/test";
import { sql } from "./support/db";
import { expect, expectMessage, loginOk, test } from "./support/fixtures";
import { SmtpSink, decodeMail } from "./support/smtp-sink";
import { auditCount, resetAccountsOfCB010, userRow } from "./support/test-data";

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
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.5_01 | Đạt | 6.1 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_02 | Đạt | 5.8 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_03 | Đạt | 5.2 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_04 | Đạt | 5.4 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_05 | Không đạt | 12.9 | Không thấy thông báo "Email không đúng định dạng". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please include an '@' in the email address. 'long.dvtlu.edu.vn' is missing an '@'." |
| TC_UC1.5_06 | Không đạt | 14.5 | Không thấy thông báo "Email không đúng định dạng". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a part following '@'. 'long.dv@' is incomplete." |
| TC_UC1.5_07 | Không đạt | 13.6 | Không thấy thông báo "Email không được vượt quá 255 ký tự". Hệ thống hiển thị: "Không thể tạo tài khoản" |
| TC_UC1.5_08 | Đạt | 7.2 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_09 | Đạt | 5.9 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_10 | Không đạt | 12.9 | Không thấy thông báo "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác". Hệ thống hiển thị: "Vui lòng chọn hồ sơ nhân sự" |
| TC_UC1.5_11 | Không đạt | 13.9 | Không thấy thông báo "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác". Hệ thống hiển thị: "Hồ sơ nhân sự đã được liên kết với tài khoản khác" |
| TC_UC1.5_12 | Đạt | 7.1 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_13 | Đạt | 7.2 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_14 | Đạt | 6.0 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_15 | Đạt | 5.9 | Hệ thống cho kết quả đúng như mong đợi. |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✓  245 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_01 – Nhấn "Hủy" trên biểu mẫu (6.1s)
  ✓  246 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_02 – Email để trống (5.8s)
  ✓  247 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_03 – Chưa chọn hồ sơ nhân sự (5.2s)
  ✓  248 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_04 – Chưa chọn vai trò (5.4s)
  ✘  249 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_05 – Email thiếu ký tự @ (12.9s)
  ✘  250 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_06 – Email thiếu tên miền sau @ (14.5s)
  ✘  251 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_07 – Email dài 256 ký tự (max+) (13.6s)
  ✓  252 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_08 – Email trùng email đã có (7.2s)
  ✓  253 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_09 – Email trùng nhưng khác chữ hoa / thường (5.9s)
  ✘  254 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_10 – Hồ sơ nhân sự không tồn tại (12.9s)
  ✘  255 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_11 – Hồ sơ đã có tài khoản (13.9s)
  ✓  256 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_12 – Gửi email mật khẩu tạm thời thất bại (7.1s)
  ✓  257 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_13 – Thêm thành công – giá trị danh nghĩa (7.2s)
  ✓  258 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_14 – Email dài 254 ký tự (max-) (6.0s)
  ✓  259 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_15 – Email dài 255 ký tự (max) (5.9s)
```

**Nhận xét – lỗi phát hiện**

- **TC_UC1.5_05, 06:** ô Email là `<input type="email">`, trình duyệt tự chặn gửi biểu mẫu và hiện bong bóng tiếng Anh ("Please include an '@'…"), câu "Email không đúng định dạng" của hệ thống không bao giờ hiện ra.
- **TC_UC1.5_07:** Email 256 ký tự lọt qua kiểm tra phía máy khách, máy chủ báo chung "Không thể tạo tài khoản" (lỗi do cột Email chỉ có 255 ký tự) thay vì "Email không được vượt quá 255 ký tự".
- **TC_UC1.5_10:** ô chọn hồ sơ chỉ gợi ý hồ sơ có thật; gõ `CB998` không có gì để chọn nên hệ thống báo "Vui lòng chọn hồ sơ nhân sự" thay cho thông báo của đặc tả.
- **TC_UC1.5_11:** danh sách gợi ý vẫn có hồ sơ đã liên kết tài khoản; máy chủ báo "Hồ sơ nhân sự đã được liên kết với tài khoản khác" – khác câu chung của đặc tả.
- **Điều kiện môi trường của TC_UC1.5_12–15:** cấu hình mẫu ghi `SMTP_SECURE=false`, nhưng ứng dụng hiểu chuỗi `"false"` là `true` và bật TLS, không kết nối được tới máy chủ thư kiểm thử. Nhóm để trống biến này để tắt TLS, rồi kiểm thử cả hai trường hợp gửi thư thành công và thất bại.

### Thay đổi trạng thái cho tài khoản người dùng (UC 1.7)

#### Đặc tả chức năng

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

#### Kiểm thử hộp đen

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

#### Kiểm thử hộp trắng

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `setStatus(id, status, actorId)` – khóa / mở khóa tài khoản `id` do người dùng `actorId` thực hiện. Điểm cuối API tham chiếu: `PATCH /api/accounts/:id/status`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function setStatus(id, status, actorId) {
  if (id === actorId && status === "locked")                           // 1
    throw new Error("Không thể khóa tài khoản đang sử dụng");          // 2
  const user = await db.findUser(id);                                  // 3
  if (!user)                                                           // 4
    throw new Error("Không tìm thấy tài khoản");                       // 5
  if (user.status === status)                                          // 6
    throw new Error("Tài khoản đã ở trạng thái này");                  // 7
  await db.updateStatus(id, status);                                   // 8
  if (status === "locked")                                             // 9
    await db.deleteSessions(id);                                       // 10
  return { id, status };                                               // 11
}
```

*Ghi chú:* `status` ∈ {`"active"`, `"locked"`}; khi khóa, mọi phiên đăng nhập của tài khoản bị xóa (câu 10). Tiền đề của hàm: đăng nhập Quản trị viên `cb001` (đang `active`), tức `actorId` = id `cb001`; tài khoản thử `cb004` ("Đang hoạt động") và `cb005` ("Bị khóa").

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: tự khóa mình"| n2[2]
    n1 -->|"S: không tự khóa"| n3[3]
    n3 --> n4{4}
    n4 -->|"Đ: không có TK"| n5[5]
    n4 -->|"S: có TK"| n6{6}
    n6 -->|"Đ: trùng trạng thái"| n7[7]
    n6 -->|"S: khác trạng thái"| n8[8]
    n8 --> n9{9}
    n9 -->|"Đ: khóa"| n10[10]
    n9 -->|"S: mở khóa"| n11[11]
    n10 --> n11
    n2 --> E(((end)))
    n5 --> E
    n7 --> E
    n11 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 3 lệnh `throw` (2, 5, 7) nằm trên 3 nhánh riêng, mỗi lệnh kết thúc hàm; các câu 8, 9, 10, 11 cùng nằm trên một đường nếu chọn `status` = "locked" (câu 9 Đúng để đi qua câu 10). Vì vậy cần 4 đường đi. Đầu vào chọn sao cho các điểm quyết định trên đường nhận đúng nhánh cần đi; đầu ra mong đợi là thông báo của lệnh `throw` / `return` ở cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.7_01 | start → 1 → 3 → 4 → 6 → 8 → 9 → 10 → 11 → end | `id` = id `cb004` (đang `active`, có 1 phiên đăng nhập), `status` = "locked" | `{ id, status: "locked" }`; mọi phiên của `cb004` bị xóa | Đúng như mong đợi |
| WB_UC1.7_02 | start → 1 → 2 → end | `id` = id `cb001` (= `actorId`), `status` = "locked" | Lỗi "Không thể khóa tài khoản đang sử dụng" | Đúng như mong đợi |
| WB_UC1.7_03 | start → 1 → 3 → 4 → 5 → end | `id` = "00000000-0000-0000-0000-000000000000", `status` = "locked" | Lỗi "Không tìm thấy tài khoản" | Đúng như mong đợi |
| WB_UC1.7_04 | start → 1 → 3 → 4 → 6 → 7 → end | `id` = id `cb004` (đã `locked`), `status` = "locked" | Lỗi "Tài khoản đã ở trạng thái này" | Đúng như mong đợi |

**Độ bao phủ C1 = 11/11 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.7_01, WB_UC1.7_02, WB_UC1.7_03, WB_UC1.7_04}** (4 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca gốc WB_UC1.7_01 khóa tài khoản thành công (1, 4, 6 Sai; 9 Đúng); WB_UC1.7_02, 03, 04 mỗi ca lật một trong các điểm 1, 4, 6 sang Đúng; WB_UC1.7_05 lật câu 9 sang Sai (mở khóa), nên 4 ca của C1 cộng ca này đủ 8 nhánh.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 1 | `id === actorId && status === "locked"` | WB_UC1.7_02 | WB_UC1.7_01, 03, 04, 05 |
| 4 | `!user` | WB_UC1.7_03 | WB_UC1.7_01, 04, 05 |
| 6 | `user.status === status` | WB_UC1.7_04 | WB_UC1.7_01, 05 |
| 9 | `status === "locked"` | WB_UC1.7_01 | WB_UC1.7_05 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.7_01 | start → 1 → 3 → 4 → 6 → 8 → 9 → 10 → 11 → end | `id` = id `cb004` (đang `active`), `status` = "locked" | `{ id, status: "locked" }`; xóa phiên | Đúng như mong đợi |
| WB_UC1.7_02 | start → 1 → 2 → end | `id` = id `cb001`, `status` = "locked" | Lỗi "Không thể khóa tài khoản đang sử dụng" | Đúng như mong đợi |
| WB_UC1.7_03 | start → 1 → 3 → 4 → 5 → end | `id` = "00000000-…" (không có), `status` = "locked" | Lỗi "Không tìm thấy tài khoản" | Đúng như mong đợi |
| WB_UC1.7_04 | start → 1 → 3 → 4 → 6 → 7 → end | `id` = id `cb004` (đã `locked`), `status` = "locked" | Lỗi "Tài khoản đã ở trạng thái này" | Đúng như mong đợi |
| WB_UC1.7_05 | start → 1 → 3 → 4 → 6 → 8 → 9 → 11 → end | `id` = id `cb005` (đang `locked`, có 1 phiên cũ), `status` = "active" | `{ id, status: "active" }`; không xóa phiên | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

*Độ phức tạp cyclomatic:* đồ thị ở mục b có N = 13 đỉnh (kể cả `start`, `end`), E = 16 cạnh, P = 4 điểm quyết định (1, 4, 6, 9) ⇒ V(G) = E − N + 2 = 16 − 13 + 2 = 5 = P + 1, đúng bằng số đường cơ sở ở bảng trên.

*Kết luận C2:* bộ ca **{WB_UC1.7_01, WB_UC1.7_02, WB_UC1.7_03, WB_UC1.7_04, WB_UC1.7_05}** (5 ca) đạt C2 = 100%.

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 1 tách thành **1a** `id === actorId` và **1b** `status === "locked"`; với `&&`, 1a Sai thì sang câu 3 luôn, không xét 1b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1a{"1a: id = actorId"}
    n1a -->|Đ| n1b{"1b: status = locked"}
    n1a -->|S| n3[3]
    n1b -->|Đ| n2[2]
    n1b -->|S| n3
    n3 --> n4{4}
    n4 -->|Đ| n5[5]
    n4 -->|S| n6{6}
    n6 -->|Đ| n7[7]
    n6 -->|S| n8[8]
    n8 --> n9{9}
    n9 -->|Đ| n10[10]
    n9 -->|S| n11[11]
    n10 --> n11
    n2 --> E(((end)))
    n5 --> E
    n7 --> E
    n11 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* với `&&`, 1b chỉ được xét khi 1a Đúng (`id` = `actorId`); WB_UC1.7_02 cho 1b = Đ, còn 1b = S cần thêm ca WB_UC1.7_06 (Quản trị viên `cb001` đổi chính mình sang "active", vượt qua câu 1 và dừng ở câu 7 vì đã `active`).

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 1a | `id === actorId` | WB_UC1.7_02, 06 | WB_UC1.7_01, 03, 05 |
| 1b | `status === "locked"` | WB_UC1.7_02 | WB_UC1.7_06 |
| 4 | `!user` | WB_UC1.7_03 | WB_UC1.7_01, 05, 06 |
| 6 | `user.status === status` | WB_UC1.7_06 | WB_UC1.7_01, 05 |
| 9 | `status === "locked"` | WB_UC1.7_01 | WB_UC1.7_05 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.7_01 | start → 1a → 3 → 4 → 6 → 8 → 9 → 10 → 11 → end | `id` = id `cb004` (đang `active`), `status` = "locked" | `{ id, status: "locked" }`; xóa phiên | Đúng như mong đợi |
| WB_UC1.7_02 | start → 1a → 1b → 2 → end | `id` = id `cb001`, `status` = "locked" | Lỗi "Không thể khóa tài khoản đang sử dụng" | Đúng như mong đợi |
| WB_UC1.7_03 | start → 1a → 3 → 4 → 5 → end | `id` = "00000000-…" (không có), `status` = "locked" | Lỗi "Không tìm thấy tài khoản" | Đúng như mong đợi |
| WB_UC1.7_05 | start → 1a → 3 → 4 → 6 → 8 → 9 → 11 → end | `id` = id `cb005` (đang `locked`), `status` = "active" | `{ id, status: "active" }`; không xóa phiên | Đúng như mong đợi |
| WB_UC1.7_06 | start → 1a → 1b → 3 → 4 → 6 → 7 → end | `id` = id `cb001` (đang `active`), `status` = "active" | Lỗi "Tài khoản đã ở trạng thái này" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (1a, 1b, 4, 6, 9 đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.7_01, WB_UC1.7_02, WB_UC1.7_03, WB_UC1.7_05, WB_UC1.7_06}** (5 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của ba tham số `id`, `status`, `actorId`; đỉnh `if` không def, không c-use, biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 3, 6, 8 (`throw`) và 12 (`return`). Hàm không có vòng lặp nên không có kiểm thử vòng lặp.

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `id`, `status`, `actorId` – def tham số |
| 2 | `if (id === actorId && status === "locked")` (câu 1) |
| 3 | `throw new Error("Không thể khóa tài khoản đang sử dụng")` (câu 2) |
| 4 | `const user = await db.findUser(id)` (câu 3) |
| 5 | `if (!user)` (câu 4) |
| 6 | `throw new Error("Không tìm thấy tài khoản")` (câu 5) |
| 7 | `if (user.status === status)` (câu 6) |
| 8 | `throw new Error("Tài khoản đã ở trạng thái này")` (câu 7) |
| 9 | `await db.updateStatus(id, status)` (câu 8) |
| 10 | `if (status === "locked")` (câu 9) |
| 11 | `await db.deleteSessions(id)` (câu 10) |
| 12 | `return { id, status }` (câu 11) |

```mermaid
flowchart TD
    n1["1: id, status, actorId"] --> n2{"2: Null"}
    n2 -->|"id = actorId AND status = locked"| n3(["3: throw"])
    n2 -->|"~(id = actorId AND status = locked)"| n4["4: user = findUser(id)"]
    n4 --> n5{"5: Null"}
    n5 -->|"!user"| n6(["6: throw"])
    n5 -->|"~(!user)"| n7{"7: Null"}
    n7 -->|"user.status = status"| n8(["8: throw"])
    n7 -->|"~(user.status = status)"| n9["9: updateStatus(id, status)"]
    n9 --> n10{"10: Null"}
    n10 -->|"status = locked"| n11["11: deleteSessions(id)"]
    n10 -->|"~(status = locked)"| n12(["12: return id, status"])
    n11 --> n12
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {id, status, actorId} | {} |
| 2 | {} | {} |
| 3 | {} | {} |
| 4 | {user} | {id} |
| 5 | {} | {} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {} | {id, status} |
| 10 | {} | {} |
| 11 | {} | {id} |
| 12 | {} | {id, status} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `4→5`, `9→10`, `11→12` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (2, 3) | `id === actorId && status === "locked"` | {id, actorId, status} |
| (2, 4) | `~(id === actorId && status === "locked")` | {id, actorId, status} |
| (5, 6) | `!user` | {user} |
| (5, 7) | `~(!user)` | {user} |
| (7, 8) | `user.status === status` | {user, status} |
| (7, 9) | `~(user.status === status)` | {user, status} |
| (10, 11) | `status === "locked"` | {status} |
| (10, 12) | `~(status === "locked")` | {status} |

*Các biến:* hàm có **4 biến** – `id`, `status`, `actorId` (tham số, def tại đỉnh 1) và `user` (def tại đỉnh 4).

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | id | 1 | p-use cạnh (2, 3) | 1-2-3 |
| 2 | id | 1 | p-use cạnh (2, 4) | 1-2-4 |
| 3 | id | 1 | c-use đỉnh 4 | 1-2-4 |
| 4 | id | 1 | c-use đỉnh 9 | 1-2-4-5-7-9 |
| 5 | id | 1 | c-use đỉnh 11 | 1-2-4-5-7-9-10-11 |
| 6 | id | 1 | c-use đỉnh 12 | 1-2-4-5-7-9-10-11-12; 1-2-4-5-7-9-10-12 |
| 7 | status | 1 | p-use cạnh (2, 3) | 1-2-3 |
| 8 | status | 1 | p-use cạnh (2, 4) | 1-2-4 |
| 9 | status | 1 | p-use cạnh (7, 8) | 1-2-4-5-7-8 |
| 10 | status | 1 | p-use cạnh (7, 9) | 1-2-4-5-7-9 |
| 11 | status | 1 | c-use đỉnh 9 | 1-2-4-5-7-9 |
| 12 | status | 1 | p-use cạnh (10, 11) | 1-2-4-5-7-9-10-11 |
| 13 | status | 1 | p-use cạnh (10, 12) | 1-2-4-5-7-9-10-12 |
| 14 | status | 1 | c-use đỉnh 12 | 1-2-4-5-7-9-10-11-12; 1-2-4-5-7-9-10-12 |
| 15 | actorId | 1 | p-use cạnh (2, 3) | 1-2-3 |
| 16 | actorId | 1 | p-use cạnh (2, 4) | 1-2-4 |
| 17 | user | 4 | p-use cạnh (5, 6) | 4-5-6 |
| 18 | user | 4 | p-use cạnh (5, 7) | 4-5-7 |
| 19 | user | 4 | p-use cạnh (7, 8) | 4-5-7-8 |
| 20 | user | 4 | p-use cạnh (7, 9) | 4-5-7-9 |

Không biến nào bị gán lại sau khi gán lần đầu, nên mọi đường trong bảng đều là def-clear; không có bất thường dòng dữ liệu (biến nào cũng được gán trước khi dùng và được dùng sau khi gán).

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-4-5-7-9-10-11-12 (khóa thành công, xóa phiên)
- **P2** = 1-2-3 (khóa chính tài khoản đang sử dụng)
- **P3** = 1-2-4-5-6 (không tìm thấy tài khoản)
- **P4** = 1-2-4-5-7-8 (tài khoản đã ở trạng thái này)
- **P5** = 1-2-4-5-7-9-10-12 (mở khóa thành công)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `id` | {P1}: P1 chứa 1-2-4 (def tại 1 → c-use tại 4) | {P1}: P1 tới cả 4 c-use (đỉnh 4, 9, 11, 12) | {P1, P2}: cạnh (2, 4) ở P1, (2, 3) ở P2 | {P1, P2, P5}: c-use đỉnh 12 có 2 du-path, đường qua 10-12 chỉ có ở P5 |
| `status` | {P1} (1-2-4-5-7-9) | {P1}: P1 tới c-use đỉnh 9, 12 | {P1, P2, P4, P5}: (2, 4), (7, 9), (10, 11) ở P1; (2, 3) ở P2; (7, 8) ở P4; (10, 12) ở P5 | {P1, P2, P4, P5} |
| `actorId` | {P1} (1-2-4) | không áp dụng – không có c-use | {P1, P2}: (2, 4) ở P1, (2, 3) ở P2 | {P1, P2} |
| `user` | {P1} (4-5-7-9) | không áp dụng – `user.status` nằm trong điều kiện nên là p-use | {P1, P3, P4}: (5, 7), (7, 9) ở P1; (5, 6) ở P3; (7, 8) ở P4 | {P1, P3, P4} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `~(id = actorId ∧ status = locked)` ∧ `user` ∧ `user.status ≠ status` ∧ `status = locked` | `id` = `cb004` (đang `active`), `status` = `locked` |
| P2 | `id = actorId` ∧ `status = locked` | `id` = `cb001` (= `actorId`), `status` = `locked` |
| P3 | `~(id = actorId ∧ status = locked)` ∧ `!user` | `id` không có trong CSDL, `status` = `locked` |
| P4 | `~(id = actorId ∧ status = locked)` ∧ `user` ∧ `user.status = status` | `id` = `cb004` (đã `locked`), `status` = `locked` |
| P5 | `~(id = actorId ∧ status = locked)` ∧ `user` ∧ `user.status ≠ status` ∧ `status ≠ locked` | `id` = `cb005` (đang `locked`), `status` = `active` |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.7_01 | P1 | `id` = id `cb004` (đang `active`), `status` = "locked" | `{ id, status: "locked" }`; xóa phiên | Đúng như mong đợi | All-defs của cả 4 biến; All-c-uses của `id`, `status`; p-use (2, 4), (5, 7), (7, 9), (10, 11) |
| DF_UC1.7_02 | P2 | `id` = id `cb001` (= `actorId`), `status` = "locked" | Lỗi "Không thể khóa tài khoản đang sử dụng" | Đúng như mong đợi | All-p-uses của `id`, `status`, `actorId` (cạnh (2, 3)) |
| DF_UC1.7_03 | P3 | `id` = "00000000-…" (không có), `status` = "locked" | Lỗi "Không tìm thấy tài khoản" | Đúng như mong đợi | All-p-uses của `user` (cạnh (5, 6)) |
| DF_UC1.7_04 | P4 | `id` = id `cb004` (đã `locked`), `status` = "locked" | Lỗi "Tài khoản đã ở trạng thái này" | Đúng như mong đợi | All-p-uses của `user`, `status` (cạnh (7, 8)) |
| DF_UC1.7_05 | P5 | `id` = id `cb005` (đang `locked`), `status` = "active" | `{ id, status: "active" }`; không xóa phiên | Đúng như mong đợi | All-p-uses của `status` (cạnh (10, 12)); du-path thứ hai 1-…-10-12 của `id`, `status` |

*Kết luận dòng dữ liệu:* bộ 5 ca **{DF_UC1.7_01 … DF_UC1.7_05}** (trùng WB_UC1.7_01 … 05) đạt **All-du-paths** cho cả 4 biến `id`, `status`, `actorId`, `user`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

**Tổng hợp kiểm thử hộp trắng – Nguyễn Hồng Phúc (2351170611)**

| Use Case | Hàm | Số ca | C1 | C2 | C3 |
|---|---|---|---|---|---|
| 1.3 Đổi mật khẩu | `changePassword()` | 6 | 12/12 = 100% | 8/8 = 100% | 10/10 = 100% |
| 1.5 Thêm mới tài khoản người dùng | `createAccount()` | 6 | 13/13 = 100% | 6/6 = 100% | 8/8 = 100% |
| 1.7 Thay đổi trạng thái cho tài khoản người dùng | `setStatus()` | 6 | 11/11 = 100% | 8/8 = 100% | 10/10 = 100% |
| **Tổng** | | **18** | | | |

#### Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `setStatus(id, status, actorId)`; mã kiểm thử nằm trong khối `describe("setStatus …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function setStatus(id, status, actorId) {
  if (id === actorId && status === "locked")                           // 1
    throw new Error("Không thể khóa tài khoản đang sử dụng");          // 2
  const user = await db.findUser(id);                                  // 3
  if (!user)                                                           // 4
    throw new Error("Không tìm thấy tài khoản");                       // 5
  if (user.status === status)                                          // 6
    throw new Error("Tài khoản đã ở trạng thái này");                  // 7
  await db.updateStatus(id, status);                                   // 8
  if (status === "locked")                                             // 9
    await db.deleteSessions(id);                                       // 10
  return { id, status };                                               // 11
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `id`, `status`, `actorId` và **giá trị do CSDL trả về** ở câu 3 (`db.findUser`). Lời gọi này được thay bằng **stub**: `givenUser(user)` quy định `findUser(id)` trả về `user` khi trùng `id`, ngược lại trả về `undefined`; trạng thái `user.status` trong stub quyết định nhánh của câu 6. Câu 1 và câu 9 chỉ phụ thuộc tham số. *Đầu ra của đơn vị* là giá trị `return` ở câu 11 hoặc lỗi `throw` ở câu 2, 5, 7; ngoài ra còn kiểm tra **tác dụng phụ** – câu 3 `db.findUser` có được gọi không (chứng minh hàm đã qua câu 1), câu 8 `db.updateStatus` và câu 10 `db.deleteSessions` có được gọi không (có gọi nghĩa là đã ghi CSDL / xóa phiên).

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 1 `id === actorId` (1a) | Đ | `id` = `actorId` = `u-cb001` | (xét tiếp 1b) | UT_02, 06 |
| | S | `id` ≠ `actorId` (1b không được xét) | (đi tiếp câu 3) | UT_01, 03, 04, 05 |
| Câu 1 `status === "locked"` (1b) | Đ | 1a Đúng; `status` = `"locked"` | Câu 2: lỗi "Không thể khóa tài khoản đang sử dụng"; `findUser` **không** được gọi | UT_02 |
| | S | 1a Đúng; `status` = `"active"` | `findUser(u-cb001)` được gọi (đi tiếp câu 3) | UT_06 |
| Câu 4 `if (!user)` | Đ | Stub `findUser` → `undefined` | Câu 5: lỗi "Không tìm thấy tài khoản"; `updateStatus` không được gọi | UT_03 |
| | S | Stub `findUser` → tài khoản | (đi tiếp câu 6) | UT_01, 04, 05, 06 |
| Câu 6 `user.status === status` | Đ | Stub trả về tài khoản có `status` bằng tham số `status` | Câu 7: lỗi "Tài khoản đã ở trạng thái này"; `updateStatus` không được gọi | UT_04, 06 |
| | S | Stub trả về tài khoản có `status` khác tham số | Câu 8: `updateStatus(id, status)` được gọi | UT_01, 05 |
| Câu 9 `status === "locked"` | Đ | `status` = `"locked"` (stub `cb004` đang `active`) | Câu 10: `deleteSessions(u-cb004)` được gọi; câu 11 trả về `{ id, status: "locked" }` | UT_01 |
| | S | `status` = `"active"` (stub `cb005` đang `locked`) | `deleteSessions` **không** được gọi; câu 11 trả về `{ id, status: "active" }` | UT_05 |

Sáu ca trên đi đúng 6 đường của ca hộp trắng WB_UC1.7_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính.

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.7 (cột *Dữ liệu kiểm thử* và *Dữ liệu chung*: Quản trị viên `CB001` đang đăng nhập, `CB004` "Đang hoạt động", `CB005` "Bị khóa"); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.7_01–06). Mỗi ca hộp đen được chuyển thành tham số `id`, `status` ("Khóa" → `"locked"`, "Mở khóa" → `"active"`), `actorId` = `u-cb001`, còn "trạng thái hiện tại trong CSDL" chuyển thành stub `findUser`. Hai nhánh không xảy ra được từ giao diện nên **bổ sung từ hộp trắng**: tài khoản không có trong CSDL (UT_UC1.7_03, vùng X1-N2) và Quản trị viên "Mở khóa" chính mình (UT_UC1.7_06, dòng của tài khoản đang đăng nhập chỉ có "Khóa"). Các ca hộp đen TC_UC1.7_02 (Hủy trên hộp thoại – xảy ra trước khi hàm được gọi) và TC_UC1.7_04 (đi cùng đường với TC_UC1.7_03) không có ca đơn vị riêng.

**c) Bảng ca kiểm thử**

Tiền đề chung: người thực hiện là Quản trị viên `CB001` (`actorId` = `u-cb001`, đang `active`).

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.7_01 | WB_UC1.7_01 (P1) | TC_UC1.7_05 | `id` = `u-cb004`, `status` = `"locked"`, `actorId` = `u-cb001` | `findUser` → `{ id: "u-cb004", status: "active" }` | Trả về `{ id: "u-cb004", status: "locked" }`; `updateStatus(u-cb004, "locked")` và `deleteSessions(u-cb004)` được gọi | Đạt |
| UT_UC1.7_02 | WB_UC1.7_02 (P2) | TC_UC1.7_01 | `id` = `u-cb001`, `status` = `"locked"`, `actorId` = `u-cb001` | `findUser` → `CB001` (cài sẵn nhưng hàm không được gọi tới) | Lỗi "Không thể khóa tài khoản đang sử dụng"; `findUser` không được gọi | Đạt |
| UT_UC1.7_03 | WB_UC1.7_03 (P3) | – (bổ sung từ hộp trắng: giao diện chỉ hiện tài khoản đã có) | `id` = `00000000-0000-0000-0000-000000000000`, `status` = `"locked"`, `actorId` = `u-cb001` | `findUser` → `undefined` | Lỗi "Không tìm thấy tài khoản"; `updateStatus` không được gọi | Đạt |
| UT_UC1.7_04 | WB_UC1.7_04 (P4) | TC_UC1.7_03 | `id` = `u-cb004`, `status` = `"locked"`, `actorId` = `u-cb001` | `findUser` → `{ id: "u-cb004", status: "locked" }` | Lỗi "Tài khoản đã ở trạng thái này"; `updateStatus` không được gọi | Đạt |
| UT_UC1.7_05 | WB_UC1.7_05 (P5) | TC_UC1.7_06 | `id` = `u-cb005`, `status` = `"active"`, `actorId` = `u-cb001` | `findUser` → `{ id: "u-cb005", status: "locked" }` | Trả về `{ id: "u-cb005", status: "active" }`; `updateStatus(u-cb005, "active")` được gọi; `deleteSessions` không được gọi | Đạt |
| UT_UC1.7_06 | WB_UC1.7_06 (P4, 1b S) | – (bổ sung từ hộp trắng: dòng của tài khoản đang đăng nhập chỉ có "Khóa") | `id` = `u-cb001`, `status` = `"active"`, `actorId` = `u-cb001` | `findUser` → `CB001` (`status: "active"`) | Lỗi "Tài khoản đã ở trạng thái này"; `findUser(u-cb001)` được gọi | Đạt |

**d) Mã kiểm thử**

```ts
describe("setStatus – UC 1.7 Thay đổi trạng thái tài khoản", () => {
  test("UT_UC1.7_01 Test_SetStatus_KhoaTaiKhoanDangHoatDong_XoaPhien", async () => {
    // Dữ liệu: TC_UC1.7_05
    givenUser(CB004_ACTIVE);

    const res = await setStatus(CB004_ACTIVE.id, "locked", ADMIN.id);

    expect(res).toEqual({ id: CB004_ACTIVE.id, status: "locked" });
    expect(db.updateStatus).toHaveBeenCalledWith(CB004_ACTIVE.id, "locked");
    expect(db.deleteSessions).toHaveBeenCalledWith(CB004_ACTIVE.id);
  });

  test("UT_UC1.7_02 Test_SetStatus_TuKhoaChinhMinh_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_01
    givenUser(ADMIN);

    await expect(setStatus(ADMIN.id, "locked", ADMIN.id)).rejects.toThrow("Không thể khóa tài khoản đang sử dụng");
    expect(db.findUser).not.toHaveBeenCalled();
  });

  test("UT_UC1.7_03 Test_SetStatus_KhongTimThayTaiKhoan_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.7_03): giao diện chỉ hiện tài khoản đã có
    givenUser(undefined);

    await expect(setStatus("00000000-0000-0000-0000-000000000000", "locked", ADMIN.id))
      .rejects.toThrow("Không tìm thấy tài khoản");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.7_04 Test_SetStatus_KhoaTaiKhoanDaBiKhoa_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_03
    givenUser(CB004_LOCKED);

    await expect(setStatus(CB004_LOCKED.id, "locked", ADMIN.id)).rejects.toThrow("Tài khoản đã ở trạng thái này");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.7_05 Test_SetStatus_MoKhoaTaiKhoan_KhongXoaPhien", async () => {
    // Dữ liệu: TC_UC1.7_06
    givenUser(CB005_LOCKED);

    const res = await setStatus(CB005_LOCKED.id, "active", ADMIN.id);

    expect(res).toEqual({ id: CB005_LOCKED.id, status: "active" });
    expect(db.updateStatus).toHaveBeenCalledWith(CB005_LOCKED.id, "active");
    expect(db.deleteSessions).not.toHaveBeenCalled();
  });

  test("UT_UC1.7_06 Test_SetStatus_MoKhoaChinhMinhDangHoatDong_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.7_06): dòng của tài khoản đang đăng nhập chỉ có "Khóa"
    givenUser(ADMIN);

    await expect(setStatus(ADMIN.id, "active", ADMIN.id)).rejects.toThrow("Tài khoản đã ở trạng thái này");
    expect(db.findUser).toHaveBeenCalledWith(ADMIN.id);
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenUser(...)` quy định `db.findUser` trả về tài khoản nào – `CB004_ACTIVE`, `CB004_LOCKED`, `CB005_LOCKED`, `ADMIN` hoặc `undefined` (không có tài khoản).
- **Act** (thực hiện) ← cột *Đầu vào* (lấy từ ca hộp đen ghi trong chú thích `// Dữ liệu: …`): gọi `setStatus(id, status, ADMIN.id)`; `actorId` luôn là `ADMIN.id` (`CB001`) theo tiền đề chung.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: giá trị trả về kiểm tra bằng `expect(res).toEqual({ id, status })`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc hàm có đi qua câu 3, 8, 10 hay không kiểm tra bằng `toHaveBeenCalledWith(...)` / `not.toHaveBeenCalled()` trên `findUser`, `updateStatus`, `deleteSessions`.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.7_01 | Dữ liệu TC_UC1.7_05: `givenUser(CB004_ACTIVE)`; `id` ≠ `actorId` → câu 1 Sai; có tài khoản, đang `active` ≠ `locked` → câu 4, 6 Sai; `"locked"` → câu 9 Đúng | `setStatus(CB004_ACTIVE.id, "locked", ADMIN.id)` | `res` bằng `{ id: "u-cb004", status: "locked" }`; `updateStatus` được gọi với `(u-cb004, "locked")`; `deleteSessions` được gọi với `u-cb004` (câu 10 đã chạy) |
| UT_UC1.7_02 | Dữ liệu TC_UC1.7_01: `givenUser(ADMIN)`; `id` = `actorId` và `"locked"` → 1a, 1b Đúng | `setStatus(ADMIN.id, "locked", ADMIN.id)` | `rejects.toThrow` đúng thông báo câu 2; `findUser` không được gọi (dừng trước câu 3) |
| UT_UC1.7_03 | Bổ sung từ hộp trắng: `givenUser(undefined)` → `findUser` trả `undefined` → câu 4 Đúng | `setStatus("00000000-…", "locked", ADMIN.id)` | `rejects.toThrow` đúng thông báo câu 5; `updateStatus` không được gọi |
| UT_UC1.7_04 | Dữ liệu TC_UC1.7_03: `givenUser(CB004_LOCKED)`; khóa tài khoản đã `locked` → câu 6 Đúng | `setStatus(CB004_LOCKED.id, "locked", ADMIN.id)` | `rejects.toThrow` đúng thông báo câu 7; `updateStatus` không được gọi |
| UT_UC1.7_05 | Dữ liệu TC_UC1.7_06: `givenUser(CB005_LOCKED)`; `"active"` → câu 6 Sai, câu 9 Sai | `setStatus(CB005_LOCKED.id, "active", ADMIN.id)` | `res` bằng `{ id: "u-cb005", status: "active" }`; `updateStatus` được gọi với `(u-cb005, "active")`; `deleteSessions` không được gọi (bỏ qua câu 10) |
| UT_UC1.7_06 | Bổ sung từ hộp trắng: `givenUser(ADMIN)`; `id` = `actorId` nhưng `"active"` → 1a Đúng, 1b Sai; `CB001` đang `active` → câu 6 Đúng | `setStatus(ADMIN.id, "active", ADMIN.id)` | `rejects.toThrow` đúng thông báo câu 7; `findUser` được gọi với `ADMIN.id` (chứng minh 1b Sai nên hàm đi qua câu 1) |

##### Tổng hợp kiểm thử đơn vị của thành viên

**a) Kết quả chạy Vitest**

```text
 ✓ UT_UC1.3_01 Test_ChangePassword_DuLieuHopLe_DoiThanhCong 2ms
 ✓ UT_UC1.3_02 Test_ChangePassword_SaiMatKhauHienTai_BaoLoi 1ms
 ✓ UT_UC1.3_03 Test_ChangePassword_MatKhauMoi7KyTu_BaoLoi 0ms
 ✓ UT_UC1.3_04 Test_ChangePassword_MatKhauMoi21KyTu_BaoLoi 0ms
 ✓ UT_UC1.3_05 Test_ChangePassword_XacNhanKhongKhop_BaoLoi 0ms
 ✓ UT_UC1.3_06 Test_ChangePassword_TrungMatKhauHienTai_BaoLoi 0ms
 × UT_UC1.3_07 Test_ChangePassword_KhongCoKyTuDacBiet_BaoLoi 8ms
   → promise resolved "{ message: 'Đổi mật khẩu thành công' }" instead of rejecting
 ✓ UT_UC1.5_01 Test_CreateAccount_DuLieuHopLe_TaoVaLienKetHoSo 0ms
 ✓ UT_UC1.5_02 Test_CreateAccount_EmailDaTonTai_BaoLoi 0ms
 ✓ UT_UC1.5_03 Test_CreateAccount_HoSoKhongTonTai_BaoLoi 0ms
 ✓ UT_UC1.5_04 Test_CreateAccount_HoSoDaCoTaiKhoan_BaoLoi 0ms
 ✓ UT_UC1.5_05 Test_CreateAccount_VaiTroKhongHopLe_BaoLoi 0ms
 ✓ UT_UC1.5_06 Test_CreateAccount_EmailKhacHoaThuong_VanBaoTrung 0ms
 × UT_UC1.5_07 Test_CreateAccount_EmailSaiDinhDang_BaoLoi 1ms
   → promise resolved "{ username: 'cb010', …(1) }" instead of rejecting
 ✓ UT_UC1.7_01 Test_SetStatus_KhoaTaiKhoanDangHoatDong_XoaPhien 0ms
 ✓ UT_UC1.7_02 Test_SetStatus_TuKhoaChinhMinh_BaoLoi 0ms
 ✓ UT_UC1.7_03 Test_SetStatus_KhongTimThayTaiKhoan_BaoLoi 0ms
 ✓ UT_UC1.7_04 Test_SetStatus_KhoaTaiKhoanDaBiKhoa_BaoLoi 0ms
 ✓ UT_UC1.7_05 Test_SetStatus_MoKhoaTaiKhoan_KhongXoaPhien 0ms
 ✓ UT_UC1.7_06 Test_SetStatus_MoKhoaChinhMinhDangHoatDong_BaoLoi 0ms
 Test Files  1 failed (1)
      Tests  2 failed | 18 passed (20)
   Duration  510ms
```

**b) Độ bao phủ trên mã rút gọn**

```text
-------------------|---------|----------|---------|---------
File               | % Stmts | % Branch | % Funcs | % Lines
-------------------|---------|----------|---------|---------
  auth.service.ts  |     100 |      100 |     100 |     100
-------------------|---------|----------|---------|---------
```

Công cụ xác nhận bộ test đạt **100% câu lệnh (C1)** và **100% nhánh (C2)**, khớp với kết quả tính tay ở phần hộp trắng. C3 = 100% được bảo đảm vì các ca phủ điều kiện con ở phần hộp trắng (UT_UC1.3_03/04 cho 5a/5b, UT_UC1.5_03/04 cho 6a/6b, UT_UC1.7_02/06 cho 1b) đều đã được cài thành test.

**c) Sai khác giữa mã rút gọn và đặc tả**

Các mã lỗi dưới đây ghi nhận hành vi của hàm rút gọn khi chạy với stub; chưa xác nhận lỗi trên HRMS.

Cả 2 ca không đạt đều do **lỗi trong mã nguồn**, không phải lỗi của test: hai hàm thiếu kiểm tra so với đặc tả.

| Mã lỗi (ca phát hiện) | Mô tả và nguyên nhân | Đề xuất sửa |
| :--- | :--- | :--- |
| BUG_UC1.3_01<br>(UT_UC1.3_07, dữ liệu TC_UC1.3_06) | Chấp nhận mật khẩu mới **không có ký tự đặc biệt** (`Abcd12345`) và đổi thành công. Đặc tả X2 yêu cầu mật khẩu mới chứa ít nhất 1 ký tự đặc biệt. *Nguyên nhân:* Câu 5 chỉ kiểm tra độ dài `pw.length`. | Sau câu 5 thêm kiểm tra `!/[^A-Za-z0-9]/.test(pw)`, đúng thì báo "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt" |
| BUG_UC1.5_01<br>(UT_UC1.5_07, dữ liệu TC_UC1.5_05) | Tạo được tài khoản với email **sai định dạng** (`long.dvtlu.edu.vn`, thiếu `@`). Đặc tả X1 yêu cầu email dạng `tên@tên-miền`. *Nguyên nhân:* Hàm không kiểm tra định dạng email. | Sau câu 1 kiểm tra email có dạng `tên@tên.miền` (biểu thức chính quy), sai thì báo "Email không đúng định dạng" |

*Đoạn mã sửa đề xuất* (chưa áp dụng vào mã rút gọn; hai dòng thêm vào đánh dấu `+`):

```ts
  const pw = body.newPassword;                                         // 4
  if (pw.length < 8 || pw.length > 20)                                 // 5
    throw new Error("Mật khẩu mới phải dài 8–20 ký tự");               // 6
+ if (!/[^A-Za-z0-9]/.test(pw))
+   throw new Error("Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt");
  ...
  const email = data.email.trim().toLowerCase();                       // 1
+ if (!/^[^@\s]+@[^@\s]+\.[A-Za-z]{2,}$/.test(email))
+   throw new Error("Email không đúng định dạng");
  const existing = await db.findUserByEmail(email);                    // 2
```

Sau khi nhóm phát triển áp dụng hai chỗ sửa, chạy lại bộ kiểm thử đơn vị của phân hệ: mong đợi UT_UC1.3_07 và UT_UC1.5_07 chuyển sang Đạt (20/20), các ca còn lại không đổi kết quả.

**Tổng hợp kiểm thử đơn vị – Nguyễn Hồng Phúc (2351170611)**

| Use Case | Đơn vị (hàm) | Số test | Đạt | Không đạt | Bao phủ câu lệnh / nhánh |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1.3 Đổi mật khẩu | `changePassword()` | 7 | 6 | 1 | 100% / 100% |
| 1.5 Thêm mới tài khoản người dùng | `createAccount()` | 7 | 6 | 1 | 100% / 100% |
| 1.7 Thay đổi trạng thái cho tài khoản người dùng | `setStatus()` | 6 | 6 | 0 | 100% / 100% |
| **Tổng** | | **20** | **18** | **2** | |

#### Kiểm thử tự động

**Kiểm thử bằng Playwright:** 6 ca kiểm thử hộp đen, mỗi ca một `test(...)` mang đúng mã ca. Kết quả chạy thực tế: **3 đạt / 3 không đạt**.

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.7_01 | Khóa chính tài khoản đang sử dụng | Tài khoản: `CB001` (đang đăng nhập), thao tác Khóa | Báo "Không thể khóa tài khoản đang sử dụng"; không hiện hộp thoại; `CB001` vẫn "Đang hoạt động". | `TC_UC1.7_01` (mục b) |
| TC_UC1.7_02 | Hủy trên hộp thoại xác nhận | Tài khoản: `CB004` (Đang hoạt động), thao tác Khóa | Đóng hộp thoại; `CB004` vẫn "Đang hoạt động", vẫn hiện biểu tượng "Khóa"; không thêm dòng lịch sử. | `TC_UC1.7_02` (mục b) |
| TC_UC1.7_03 | Khóa tài khoản đã bị khóa (trang chưa tải lại) | Tài khoản: `CB004` (trong CSDL đã "Bị khóa"), thao tác Khóa | Bước 3 báo "Tài khoản đã ở trạng thái này"; `CB004` vẫn "Bị khóa"; lịch sử chỉ có 1 dòng của bước 2. | `TC_UC1.7_03` (mục b) |
| TC_UC1.7_04 | Mở khóa tài khoản đang hoạt động (trang chưa tải lại) | Tài khoản: `CB005` (trong CSDL đã "Đang hoạt động"), thao tác Mở khóa | Bước 3 báo "Tài khoản đã ở trạng thái này"; `CB005` vẫn "Đang hoạt động"; lịch sử chỉ có 1 dòng của bước 2. | `TC_UC1.7_04` (mục b) |
| TC_UC1.7_05 | Khóa tài khoản đang hoạt động | Tài khoản: `CB004` (Đang hoạt động), thao tác Khóa | Báo cập nhật thành công; `CB004` hiển thị "Bị khóa" và biểu tượng "Mở khóa"; phiên đăng nhập cũ của `CB004` bị kết thúc; ghi lịch sử; bước 3 bị từ chối với thông báo tài khoản đã bị khóa (UC 1.1). | `TC_UC1.7_05` (mục b) |
| TC_UC1.7_06 | Mở khóa tài khoản bị khóa | Tài khoản: `CB005` (Bị khóa), thao tác Mở khóa | Báo cập nhật thành công; `CB005` hiển thị "Đang hoạt động" và biểu tượng "Khóa"; ghi lịch sử; bước 3 đăng nhập thành công. | `TC_UC1.7_06` (mục b) |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.7: THAY ĐỔI TRẠNG THÁI TÀI KHOẢN NGƯỜI DÙNG (Nguyễn Hồng Phúc)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.7_01 … TC_UC1.7_06.
import type { Page } from "@playwright/test";
import { expect, expectMessage, login, loginOk, newClient, newSession, test } from "./support/fixtures";
import { auditCount, resetPassword, setUserStatus, userRow } from "./support/test-data";

const MSG = {
  self: "Không thể khóa tài khoản đang sử dụng",
  sameState: "Tài khoản đã ở trạng thái này",
  success: "thành công", // "Báo cập nhật thành công"
  lockedLogin: "đã bị khóa", // thông báo tài khoản đã bị khóa của UC 1.1
};

const row = (page: Page, code: string) =>
  page.getByRole("row").filter({ has: page.getByRole("cell", { name: code, exact: true }) });
const lockBtn = (page: Page, code: string) => row(page, code).getByRole("button", { name: "Khóa", exact: true });
const unlockBtn = (page: Page, code: string) => row(page, code).getByRole("button", { name: "Mở khóa", exact: true });
const dialog = (page: Page) => page.getByRole("alertdialog");

/** Danh sách tài khoản, lọc theo "CB00" để các tài khoản của bảng ca cùng nằm ở trang đầu. */
async function openList(page: Page) {
  await page.goto("/accounts?search=CB00");
  await expect(row(page, "CB004")).toBeVisible();
}

test.describe("UC 1.7 – Thay đổi trạng thái tài khoản", () => {
  test.beforeEach(async ({ page }) => {
    // CSDL có sẵn (khôi phục trước mỗi ca): CB004 "Đang hoạt động", CB005 "Bị khóa"
    await setUserStatus("CB001", "active");
    await setUserStatus("CB004", "active");
    await setUserStatus("CB005", "locked");
    await resetPassword("CB004"); // mật khẩu Canbo@2026
    await resetPassword("CB005"); // mật khẩu Khoa@2026
    await loginOk(page, "CB001"); // Quản trị viên
    await openList(page);
  });

  test("TC_UC1.7_01 – Khóa chính tài khoản đang sử dụng", async ({ page }) => {
    await lockBtn(page, "CB001").click();
    // Mong đợi: báo lỗi ngay, KHÔNG hiện hộp thoại xác nhận
    await expect.soft(dialog(page), "không hiện hộp thoại xác nhận").toBeHidden();
    if (await dialog(page).isVisible()) {
      // Hệ thống vẫn hỏi xác nhận – đồng ý để xem hệ thống có chặn hay không
      await dialog(page).getByRole("button", { name: "Khóa", exact: true }).click();
    }
    await expectMessage(page, MSG.self);
    expect((await userRow("CB001")).status, "CB001 vẫn Đang hoạt động").toBe("active");
  });

  test("TC_UC1.7_02 – Hủy trên hộp thoại xác nhận", async ({ page }) => {
    const id = (await userRow("CB004")).id;
    const history = await auditCount(id);
    await lockBtn(page, "CB004").click();
    await expect(dialog(page)).toBeVisible();
    await dialog(page).getByRole("button", { name: "Hủy" }).click();
    await expect(dialog(page)).toBeHidden();
    await expect(row(page, "CB004")).toContainText("Đang hoạt động");
    await expect(lockBtn(page, "CB004")).toBeVisible();
    expect((await userRow("CB004")).status).toBe("active");
    expect(await auditCount(id), "không thêm dòng lịch sử").toBe(history);
  });

  test("TC_UC1.7_03 – Khóa tài khoản đã bị khóa (trang chưa tải lại)", async ({ page }) => {
    const id = (await userRow("CB004")).id;
    const history = await auditCount(id, "LOCK");
    const tabB = await page.context().newPage(); // bước 1: Tab A = page, Tab B
    await openList(tabB);
    await lockBtn(page, "CB004").click(); // bước 2: Tab A khóa CB004, đồng ý
    await dialog(page).getByRole("button", { name: "Khóa", exact: true }).click();
    await expect(row(page, "CB004")).toContainText("Bị khóa");
    await lockBtn(tabB, "CB004").click(); // bước 3: Tab B vẫn hiện "Khóa"
    await dialog(tabB).getByRole("button", { name: "Khóa", exact: true }).click();
    await expectMessage(tabB, MSG.sameState);
    expect((await userRow("CB004")).status).toBe("locked");
    expect(await auditCount(id, "LOCK"), "lịch sử chỉ có 1 dòng của bước 2").toBe(history + 1);
  });

  test("TC_UC1.7_04 – Mở khóa tài khoản đang hoạt động (trang chưa tải lại)", async ({ page }) => {
    const id = (await userRow("CB005")).id;
    const history = await auditCount(id, "UNLOCK");
    const tabB = await page.context().newPage();
    await openList(tabB);
    await unlockBtn(page, "CB005").click(); // bước 2: Tab A mở khóa CB005, đồng ý
    await dialog(page).getByRole("button", { name: "Mở khóa", exact: true }).click();
    await expect(row(page, "CB005")).toContainText("Đang hoạt động");
    await unlockBtn(tabB, "CB005").click(); // bước 3: Tab B vẫn hiện "Mở khóa"
    await dialog(tabB).getByRole("button", { name: "Mở khóa", exact: true }).click();
    await expectMessage(tabB, MSG.sameState);
    expect((await userRow("CB005")).status).toBe("active");
    expect(await auditCount(id, "UNLOCK"), "lịch sử chỉ có 1 dòng của bước 2").toBe(history + 1);
  });

  test("TC_UC1.7_05 – Khóa tài khoản đang hoạt động", async ({ page, browser }) => {
    const id = (await userRow("CB004")).id;
    const history = await auditCount(id, "LOCK");
    const oldSession = await newSession(browser, "CB004"); // phiên đăng nhập đang có của CB004
    await lockBtn(page, "CB004").click(); // bước 1
    await expect(dialog(page)).toBeVisible();
    await dialog(page).getByRole("button", { name: "Khóa", exact: true }).click(); // bước 2: đồng ý
    await expectMessage(page, MSG.success);
    await expect(row(page, "CB004")).toContainText("Bị khóa");
    await expect(unlockBtn(page, "CB004")).toBeVisible();
    expect((await userRow("CB004")).status).toBe("locked");
    expect(await auditCount(id, "LOCK"), "ghi lịch sử").toBe(history + 1);
    // Phiên đăng nhập cũ của CB004 bị kết thúc
    await oldSession.goto("/my/profile");
    await expect(oldSession).toHaveURL(/\/login/);
    await oldSession.context().close();
    // Bước 3: trên trình duyệt khác đăng nhập bằng CB004 / Canbo@2026 → bị từ chối
    const p3 = await newClient(browser);
    await login(p3, "CB004", "Canbo@2026");
    await expectMessage(p3, MSG.lockedLogin);
    await expect(p3).toHaveURL(/\/login/);
    await p3.context().close();
  });

  test("TC_UC1.7_06 – Mở khóa tài khoản bị khóa", async ({ page, browser }) => {
    const id = (await userRow("CB005")).id;
    const history = await auditCount(id, "UNLOCK");
    await unlockBtn(page, "CB005").click(); // bước 1
    await expect(dialog(page)).toBeVisible();
    await dialog(page).getByRole("button", { name: "Mở khóa", exact: true }).click(); // bước 2
    await expectMessage(page, MSG.success);
    await expect(row(page, "CB005")).toContainText("Đang hoạt động");
    await expect(lockBtn(page, "CB005")).toBeVisible();
    expect((await userRow("CB005")).status).toBe("active");
    expect(await auditCount(id, "UNLOCK"), "ghi lịch sử").toBe(history + 1);
    // Bước 3: trên trình duyệt khác đăng nhập bằng CB005 / Khoa@2026 → thành công
    const p3 = await newSession(browser, "CB005", "Khoa@2026");
    await expect(p3).not.toHaveURL(/\/login/);
    await p3.context().close();
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.7_01 | Không đạt | 12.5 | không hiện hộp thoại xác nhận (Expected: hidden; Received: visible) |
| TC_UC1.7_02 | Đạt | 5.8 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.7_03 | Không đạt | 14.8 | Không thấy thông báo "Tài khoản đã ở trạng thái này". Hệ thống hiển thị: "Tài khoản đã bị khóa" |
| TC_UC1.7_04 | Không đạt | 16.0 | Không thấy thông báo "Tài khoản đã ở trạng thái này". Hệ thống hiển thị: "Tài khoản đang hoạt động" |
| TC_UC1.7_05 | Đạt | 13.4 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.7_06 | Đạt | 7.9 | Hệ thống cho kết quả đúng như mong đợi. |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✘  260 UC 1.7 – Thay đổi trạng thái tài khoản › TC_UC1.7_01 – Khóa chính tài khoản đang sử dụng (12.5s)
  ✓  261 UC 1.7 – Thay đổi trạng thái tài khoản › TC_UC1.7_02 – Hủy trên hộp thoại xác nhận (5.8s)
  ✘  262 UC 1.7 – Thay đổi trạng thái tài khoản › TC_UC1.7_03 – Khóa tài khoản đã bị khóa (trang chưa tải lại) (14.8s)
  ✘  263 UC 1.7 – Thay đổi trạng thái tài khoản › TC_UC1.7_04 – Mở khóa tài khoản đang hoạt động (trang chưa tải lại) (16.0s)
  ✓  264 UC 1.7 – Thay đổi trạng thái tài khoản › TC_UC1.7_05 – Khóa tài khoản đang hoạt động (13.4s)
  ✓  265 UC 1.7 – Thay đổi trạng thái tài khoản › TC_UC1.7_06 – Mở khóa tài khoản bị khóa (7.9s)
```

**Nhận xét – lỗi phát hiện**

- **TC_UC1.7_01:** đặc tả yêu cầu báo lỗi ngay, không hiện hộp thoại; khi nhấn khóa chính tài khoản đang dùng, hệ thống vẫn hiện hộp thoại xác nhận (kịch bản dừng ở bước này). Đọc mã xử lý trên máy chủ cho thấy hệ thống chỉ từ chối sau bước xác nhận với câu "Không thể khóa tài khoản đang sử dụng"; đây không phải kết quả quan sát của ca chạy trên.
- **TC_UC1.7_05** đạt: kịch bản đặt lại mật khẩu của CB004, CB005 trước khi chạy, vì UC 1.3 (chạy trước theo thứ tự tệp) đổi mật khẩu của CB004 ở ca cuối.
- **TC_UC1.7_03, 04:** thao tác không đúng trạng thái bị chặn đúng (dữ liệu và lịch sử không đổi) nhưng thông báo là "Tài khoản đã bị khóa" / "Tài khoản đang hoạt động" thay cho "Tài khoản đã ở trạng thái này".
