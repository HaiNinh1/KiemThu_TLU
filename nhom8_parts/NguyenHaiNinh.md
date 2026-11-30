## Nguyễn Hải Ninh (2351170609)

### Tạo mới đơn vị tổ chức nhân sự (UC 1.8)

#### Đặc tả chức năng

**a) Mục đích và phạm vi**

- *Mục đích:* bổ sung một đơn vị mới vào cây cơ cấu tổ chức (Trường → Khoa/Phòng/Ban → Bộ môn/Phòng thí nghiệm) khi có quyết định thành lập. Đơn vị mới là nơi gắn nhân sự, hợp đồng và chức vụ ở các phân hệ khác.
- *Người dùng:* Quản trị viên, Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần tạo **một** đơn vị, trực thuộc đơn vị cha được chọn trên cây tổ chức. Đơn vị mới luôn được lưu với trạng thái "Đang hoạt động".
- *Cách dùng:* chọn đơn vị cha trên cây → nhấn "Thêm mới đơn vị" → nhập biểu mẫu → nhấn "Lưu" → xác nhận (hoặc nhấn "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Đơn vị cha | Chọn trên cây tổ chức | Có | Một đơn vị đã có trên cây | – | Trạng thái "Đang hoạt động" (không "Giải thể", không "Sáp nhập"); không phải đơn vị nút | Đơn vị cha giải thể / sáp nhập: "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập."; đơn vị nút: "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." (nút "Thêm mới đơn vị" bị vô hiệu hóa) |
| X2 | Tên đơn vị | Chuỗi ký tự | Có | Chỉ gồm chữ cái (kể cả chữ tiếng Việt có dấu), chữ số và khoảng trắng *(giả định)*; khoảng trắng đầu/cuối bị bỏ | `1 ≤ độ dài ≤ 255` ký tự (sau khi bỏ khoảng trắng đầu/cuối) | – | Trống: "Tên đơn vị không được để trống"; ký tự khác: "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng" *(giả định)*; quá dài: "Tên đơn vị không được vượt quá 255 ký tự" |
| X3 | Mã đơn vị | Chuỗi ký tự | Có | Chỉ gồm chữ in hoa không dấu `A–Z`, chữ số `0–9` và dấu gạch ngang `-` *(giả định)* | `1 ≤ độ dài ≤ 50` ký tự | Duy nhất: chưa có đơn vị nào (kể cả đơn vị đã giải thể / sáp nhập) dùng mã này | Trống: "Mã đơn vị không được để trống"; ký tự khác: "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -" *(giả định)*; quá dài: "Mã đơn vị không được vượt quá 50 ký tự"; trùng: "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." |
| X4 | Loại đơn vị | Danh sách chọn | Có | Một trong 7 giá trị: Hội đồng, Ban, Khoa, Phòng, Bộ môn, Phòng thí nghiệm, Trung tâm | – | – | "Vui lòng chọn loại đơn vị" |
| X5 | Ngày thành lập | Ngày `dd/mm/yyyy` | Không | Ngày có thật trên lịch, đúng định dạng `dd/mm/yyyy` | `Ngày thành lập ≤ hôm nay` *(giả định)* | – | Sai định dạng / ngày không có thật: "Ngày thành lập không hợp lệ" *(giả định)*; sau hôm nay: "Ngày thành lập không được sau ngày hiện tại" *(giả định)* |
| X6 | Email | Chuỗi ký tự | Không | Đúng dạng `tên@tên-miền` (có đúng một `@`, sau `@` có ít nhất một dấu `.`) | – | – | "Email không hợp lệ" |
| X7 | Số điện thoại | Chuỗi ký tự | Không | Chỉ gồm chữ số `0–9` | – | – | "Số điện thoại chỉ được nhập số" |
| X8 | Đơn vị nút | Hộp chọn | Không | Có / Không (mặc định Không) | – | Nếu chọn Có thì về sau không thêm được đơn vị con dưới đơn vị này | – |
| – | Địa chỉ, Địa chỉ văn phòng, Website | Chuỗi ký tự | Không | Tự do, không ràng buộc | – | – | – |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 → toàn bộ biểu mẫu | Đơn vị cha được kiểm tra **ngay khi nhấn "Thêm mới đơn vị"**; đơn vị cha không hợp lệ thì biểu mẫu không mở, các trường còn lại không được kiểm tra. |
| RB2 | X2 → X7 | Khi nhấn "Lưu", hệ thống kiểm tra lần lượt X2, X3 (loại ký tự, độ dài), X4, X5, X6, X7 và báo lỗi ở **trường sai đầu tiên** *(giả định)*; dữ liệu đã nhập được giữ lại. |
| RB3 | X3 ↔ CSDL | Chỉ khi mọi trường hợp lệ, hệ thống mới tra CSDL để kiểm tra mã trùng. |
| RB4 | Xác nhận | Khi dữ liệu hợp lệ, hệ thống hỏi xác nhận; chọn "Hủy" thì quay về cây tổ chức, không lưu. |
| RB5 | Trạng thái | Đơn vị mới luôn có trạng thái "Đang hoạt động", người dùng không nhập. |
| RB6 | Xử lý phía máy chủ (hàm `createOrgUnit`) | Máy chủ kiểm tra lại theo cùng thứ tự RB1 → RB3: (1) nếu có đơn vị cha thì đơn vị cha phải tồn tại và "Đang hoạt động", nếu không báo "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" (thông báo của máy chủ; giao diện hiển thị thông báo X1 "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập."); (2) mã đã có trong CSDL → "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; thành công trả về bản ghi đơn vị mới. Máy chủ **không** kiểm tra đơn vị nút (X1-N3) và các ràng buộc X2–X7 – các ràng buộc này do biểu mẫu kiểm tra trước khi gửi. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Mọi trường hợp lệ, mã chưa tồn tại, người dùng xác nhận | "Thêm mới đơn vị thành công"; đơn vị mới hiện trên cây, dưới đơn vị cha | Thêm 1 bản ghi đơn vị (trạng thái "Đang hoạt động", lưu đủ độ dài Tên, Mã đã nhập); thêm 1 dòng lịch sử thay đổi |
| Đơn vị cha đã giải thể / sáp nhập | Thông báo về đơn vị cha giải thể / sáp nhập (X1); không mở biểu mẫu | Không thay đổi |
| Đơn vị cha là đơn vị nút | Nút "Thêm mới đơn vị" bị vô hiệu hóa, thông báo về đơn vị nút (X1) | Không thay đổi |
| Một trường X2–X7 sai | Thông báo lỗi của trường sai đầu tiên (bảng b), đánh dấu trường đó | Không thay đổi |
| Mã đã tồn tại | "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Không thay đổi |
| Dữ liệu hợp lệ nhưng người dùng nhấn "Hủy" ở hộp xác nhận | Quay lại cây cơ cấu tổ chức | Không thay đổi |

#### Kiểm thử hộp đen

*Cách làm:* xét lần lượt từng biến X1–X8 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (loại ký tự, đã có / chưa có trong CSDL…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài / khoảng giá trị; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**. Ngày thực hiện kiểm thử (hôm nay) là `25/10/2026`.

*Lưu ý về ngày:* giá trị biên của Ngày thành lập (`max-` = hôm qua, `max` = hôm nay, `max+` = ngày mai) tính theo **ngày chạy thực tế**; các bảng dưới đây dùng ngày `25/10/2026` làm ví dụ, khi chạy lại phải dịch các ngày này theo ngày chạy. Các ngày không phụ thuộc hôm nay (`01/09/2000`, `31/02/2020`, `29/02/2023`, `29/02/2024`) giữ nguyên.

**a) Xét biến X1 – Đơn vị cha**

*Ràng buộc:* đơn vị đã có trên cây; "Đang hoạt động"; không phải đơn vị nút.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | Đơn vị đang hoạt động, không phải đơn vị nút | Có | `Trường Đại học Thủy Lợi` | Mở biểu mẫu |
| X1-N1 | Đơn vị đã giải thể | Không | `Trung tâm Tin học` | Thông báo đơn vị cha giải thể / sáp nhập |
| X1-N2 | Đơn vị đã sáp nhập | Không | `Phòng Quản trị` | Thông báo đơn vị cha giải thể / sáp nhập |
| X1-N3 | Đơn vị nút | Không | `Phòng thí nghiệm Phần mềm` | Nút "Thêm mới đơn vị" bị vô hiệu hóa, thông báo đơn vị nút |

*Giá trị biên:* không có – đơn vị cha là tập không có thứ tự.

*Kết luận biến X1:* **4 vùng** (1 hợp lệ, 3 không hợp lệ), mỗi vùng 1 giá trị → **4 giá trị kiểm thử**.

*Vì sao 4 giá trị:* theo phân vùng tương đương, mỗi vùng chỉ cần một đại diện; X1-N1 và X1-N2 cho cùng thông báo nhưng vẫn tách vùng vì đặc tả liệt kê riêng hai trạng thái (giải thể, sáp nhập) và hệ thống có thể chỉ chặn một trong hai.

**b) Xét biến X2 – Tên đơn vị**

*Ràng buộc:* bắt buộc; chỉ chữ cái, chữ số, khoảng trắng; `1 ≤ độ dài ≤ 255`.

*Phân vùng tương đương* (theo nội dung):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X2-V1 | Chỉ chữ cái, chữ số, khoảng trắng (có ít nhất một chữ cái hoặc chữ số) | Có | `Khoa Kinh tế` |
| X2-N1 | Có ký tự đặc biệt (`@ # $ % & * / …`) | Không | `Khoa Kinh tế @HN` |
| X2-N2 | Không có dữ liệu: để trống hoặc chỉ gồm khoảng trắng | Không | *(trống)*; `   ` (3 khoảng trắng) |

*Giải thích:* chuỗi chỉ gồm khoảng trắng thuộc X2-N2 (không phải X2-V1) vì khoảng trắng đầu/cuối bị bỏ nên độ dài còn 0; lấy cả hai đại diện để phát hiện lỗi hệ thống chỉ kiểm tra "rỗng" mà quên bỏ khoảng trắng.

*Giá trị biên* của độ dài (khoảng đóng `1..255`, bước 1 ký tự; `nom` = `(1 + 255) / 2` = 128), chỉ có nghĩa với dữ liệu thuộc X2-V1:

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 0 (trùng X2-N2) | 1 | 2 | 128 | 254 | 255 | 256 |

*Giá trị đặc biệt:* `"  Q  "` (2 khoảng trắng + `Q` + 2 khoảng trắng) – theo đặc tả khoảng trắng đầu/cuối bị bỏ nên được chấp nhận và lưu thành `Q` (độ dài 1 = `min`); ca này kiểm tra hệ thống có thực sự bỏ khoảng trắng trước khi đếm độ dài và lưu.

*Bảng quyết định của biến X2* (kết hợp vùng và biên):

- **C1:** Tên có dữ liệu (không thuộc X2-N2). **C2:** Tên chỉ gồm chữ cái, chữ số, khoảng trắng (X2-V1). **C3:** Độ dài ≤ 255.
- **A1:** Báo "Tên đơn vị không được để trống". **A2:** Báo "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng". **A3:** Báo "Tên đơn vị không được vượt quá 255 ký tự". **A4:** Tên hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X2-N2 (trống; chỉ khoảng trắng) | X2-N1 | max+ = 256 | min = 1, min+ = 2, nom = 128, max- = 254, max = 255; giá trị đặc biệt `"  Q  "` |
| Số giá trị | 2 | 1 | 1 | 6 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → 8 = 2³.

*Kết luận biến X2:* **3 vùng** (1 hợp lệ X2-V1; 2 không hợp lệ X2-N1, X2-N2); kết hợp với biên, bảng quyết định có 4 luật → **10 giá trị kiểm thử** (4 không hợp lệ ở R1–R3, 6 hợp lệ ở R4).

*Vì sao 10 giá trị:* R4 lấy 5 giá trị biên thường (min, min+, nom, max-, max) + 1 giá trị đặc biệt (bỏ khoảng trắng); R3 lấy max+; R1 lấy 2 đại diện của X2-N2; R2 lấy 1 đại diện X2-N1. `min-` = 0 trùng X2-N2 nên không tính thêm.

**c) Xét biến X3 – Mã đơn vị**

*Ràng buộc:* bắt buộc; chỉ chữ in hoa không dấu, chữ số, dấu `-`; `1 ≤ độ dài ≤ 50`; chưa tồn tại trong CSDL.

*Phân vùng tương đương:* gộp ràng buộc về loại ký tự với ràng buộc "chưa có trong CSDL" để các vùng rời nhau – mỗi mã thuộc đúng một vùng.

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X3-V1 | Chỉ chữ in hoa `A–Z`, chữ số, dấu `-` và **chưa có** trong CSDL | Có | `KT` |
| X3-N1 | Có chữ thường, chữ có dấu, khoảng trắng hoặc ký tự đặc biệt khác | Không | `kt 01` |
| X3-N2 | Để trống | Không | *(trống)* |
| X3-N3 | Chỉ chữ in hoa, chữ số, dấu `-` nhưng **đã có** trong CSDL (kể cả mã của đơn vị đã giải thể / sáp nhập) | Không | `CNTT` (mã của Khoa CNTT, đang hoạt động); `TTTH` (mã của Trung tâm Tin học, đã giải thể) |

*Giải thích:* X3-N3 lấy hai đại diện vì đặc tả nói rõ "kể cả đơn vị đã giải thể / sáp nhập" – lỗi hay gặp là chỉ tra trùng trong các đơn vị đang hoạt động, nên cần một mã trùng với đơn vị không còn hoạt động.

*Chốt:* biến X3 có **4 vùng** (1 hợp lệ X3-V1; 3 không hợp lệ X3-N1, X3-N2, X3-N3).

*Giá trị biên* của độ dài (khoảng đóng `1..50`): `min-` = 0 (trùng X3-N2), `min` = 1, `min+` = 2, `nom` = `(1 + 50) / 2` làm tròn xuống = 25, `max-` = 49, `max` = 50, `max+` = 51.

*Bảng quyết định của biến X3:*

- **C1:** Mã có dữ liệu. **C2:** Mã chỉ gồm chữ in hoa, chữ số, dấu `-`. **C3:** Độ dài ≤ 50. **C4:** Mã chưa có trong CSDL.
- **A1:** "Mã đơn vị không được để trống". **A2:** "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -". **A3:** "Mã đơn vị không được vượt quá 50 ký tự". **A4:** "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.". **A5:** Mã hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 |
| Giá trị kiểm thử lấy từ | X3-N2 | X3-N1 | max+ = 51 | X3-N3 (`CNTT`, `TTTH`) | min = 1, min+ = 2, nom = 25, max- = 49, max = 50 (đều thuộc X3-V1) |
| Số giá trị | 1 | 1 | 1 | 2 | 5 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X3:* **4 vùng** (1 hợp lệ, 3 không hợp lệ); kết hợp với biên, bảng quyết định có 5 luật → **10 giá trị kiểm thử** (5 không hợp lệ, 5 hợp lệ).

**d) Xét biến X4 – Loại đơn vị**

*Ràng buộc:* bắt buộc chọn một trong 7 loại. *Phân vùng:* X4-V1 đã chọn một loại (đại diện `Khoa`; ca TC_UC1.8_28 dùng `Phòng thí nghiệm` để phủ thêm giá trị); X4-N1 chưa chọn. *Giá trị biên:* không có (danh sách không có thứ tự).

*Kết luận biến X4:* **2 vùng** (1 hợp lệ, 1 không hợp lệ) → **2 giá trị kiểm thử**.

**e) Xét biến X5 – Ngày thành lập**

*Ràng buộc:* không bắt buộc; nếu nhập thì đúng định dạng, là ngày có thật và `≤ hôm nay`.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X5-V1 | Để trống (trường không bắt buộc) | Có | *(trống)* |
| X5-V2 | Ngày có thật, đúng định dạng `dd/mm/yyyy` | Có | `01/09/2000` |
| X5-N1 | Sai định dạng hoặc ngày không có thật | Không | `31/02/2020` (ngày không có thật); `2020-02-01` (sai định dạng) |

*Giải thích:* X5-N1 gộp hai nguyên nhân cùng một thông báo, nhưng lấy đại diện cho **cả hai** (ngày không có thật và sai định dạng) vì đây là hai phép kiểm tra khác nhau, hệ thống có thể làm đúng một mà sai phép kia.

*Giá trị biên* (cận đóng một phía `≤ hôm nay`, bước 1 ngày; phía dưới không có cận nên không có `min-`, `min`, `min+`): `nom` = `01/09/2000`, `max-` = `24/10/2026`, `max` = `25/10/2026`, `max+` = `26/10/2026`.

*Giá trị đặc biệt* (kiểm thử các giá trị đặc biệt – năm nhuận): `29/02/2024` (năm nhuận, ngày có thật → hợp lệ) và `29/02/2023` (năm không nhuận → "Ngày thành lập không hợp lệ").

*Bảng quyết định của biến X5:*

- **C1:** Có nhập ngày. **C2:** Đúng định dạng, ngày có thật. **C3:** Ngày ≤ hôm nay.
- **A1:** Ngày hợp lệ (bỏ trống). **A2:** "Ngày thành lập không hợp lệ". **A3:** "Ngày thành lập không được sau ngày hiện tại". **A4:** Ngày hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X5-V1 | X5-N1 (`31/02/2020`, `2020-02-01`); giá trị đặc biệt `29/02/2023` | max+ = `26/10/2026` | nom = `01/09/2000`, max- = `24/10/2026`, max = `25/10/2026`; giá trị đặc biệt `29/02/2024` |
| Số giá trị | 1 | 3 | 1 | 4 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X5:* **3 vùng** (2 hợp lệ X5-V1, X5-V2; 1 không hợp lệ X5-N1); kết hợp với biên và giá trị đặc biệt, bảng quyết định có 4 luật → **9 giá trị kiểm thử** (4 không hợp lệ, 5 hợp lệ).

**f) Xét biến X6 – Email**

*Ràng buộc:* không bắt buộc; nếu nhập thì đúng dạng `tên@tên-miền`: có **đúng một** `@`, sau `@` có **ít nhất một** dấu `.`. *Phân vùng:* X6-V1 để trống; X6-V2 đúng định dạng (`kt@tlu.edu.vn`); X6-N1 sai định dạng, lấy một đại diện cho mỗi điều kiện con bị vi phạm: thiếu `@` (`luat.tlu.edu.vn`), hai `@` (`kt@@tlu.edu.vn`), không có `.` sau `@` (`kt@tlu`). *Giá trị biên:* không có (không có ràng buộc độ dài); số lượng `@` = 1 là "biên" của điều kiện con nên lấy 0 và 2 `@`.

*Kết luận biến X6:* **3 vùng** (2 hợp lệ, 1 không hợp lệ) → **5 giá trị kiểm thử** (2 hợp lệ, 3 không hợp lệ).

*Vì sao 3 giá trị không hợp lệ:* định dạng email gồm ba điều kiện con độc lập (có `@`, chỉ một `@`, có `.` sau `@`); mỗi điều kiện có thể bị cài đặt sai riêng, nên mỗi điều kiện con cần một giá trị vi phạm.

**g) Xét biến X7 – Số điện thoại**

*Ràng buộc:* không bắt buộc; chỉ gồm chữ số. *Phân vùng:* X7-V1 để trống; X7-V2 chỉ chữ số (`0243852201`); X7-N1 có ký tự không phải chữ số (`0243-852202`). *Giá trị biên:* không có.

*Kết luận biến X7:* **3 vùng** (2 hợp lệ, 1 không hợp lệ) → **3 giá trị kiểm thử**.

**h) Xét biến X8 – Đơn vị nút**

*Ràng buộc:* Có / Không. *Phân vùng:* X8-V1 Không (mặc định); X8-V2 Có. Cả hai đều hợp lệ; kết quả khác nhau ở thuộc tính "đơn vị nút" của đơn vị được lưu. *Giá trị biên:* không có (kiểu Boolean).

*Kết luận biến X8:* **2 vùng** (2 hợp lệ, 0 không hợp lệ) → **2 giá trị kiểm thử**.

**i) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của bảng quyết định từng biến ở mục a–h); thứ tự điều kiện là thứ tự kiểm tra ở RB1–RB4.

- **C1:** Đơn vị cha không giải thể / sáp nhập (X1). **C2:** Đơn vị cha không phải đơn vị nút (X1). **C3:** Tên hợp lệ (X2-R4). **C4:** Mã đúng loại ký tự và độ dài (X3-R1…R3 không xảy ra). **C5:** Đã chọn loại (X4). **C6:** Ngày thành lập hợp lệ (X5-R1 hoặc R4). **C7:** Email hợp lệ (X6). **C8:** Số điện thoại hợp lệ (X7). **C9:** Mã chưa có trong CSDL (X3-C4). **C10:** Người dùng xác nhận lưu.
- **A1:** Thông báo đơn vị cha giải thể / sáp nhập, không mở biểu mẫu. **A2:** Vô hiệu hóa "Thêm mới đơn vị", thông báo đơn vị nút. **A3:** Báo lỗi Tên (A1–A3 của X2). **A4:** Báo lỗi Mã (A1–A3 của X3). **A5:** "Vui lòng chọn loại đơn vị". **A6:** Báo lỗi Ngày thành lập. **A7:** "Email không hợp lệ". **A8:** "Số điện thoại chỉ được nhập số". **A9:** "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.". **A10:** Quay lại cây tổ chức, không lưu. **A11:** Thêm đơn vị thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 | R11 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T | T | T | T | T | T |
| C2 | – | F | T | T | T | T | T | T | T | T | T |
| C3 | – | – | F | T | T | T | T | T | T | T | T |
| C4 | – | – | – | F | T | T | T | T | T | T | T |
| C5 | – | – | – | – | F | T | T | T | T | T | T |
| C6 | – | – | – | – | – | F | T | T | T | T | T |
| C7 | – | – | – | – | – | – | F | T | T | T | T |
| C8 | – | – | – | – | – | – | – | F | T | T | T |
| C9 | – | – | – | – | – | – | – | – | F | T | T |
| C10 | – | – | – | – | – | – | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 | A7 | A8 | A9 | A10 | A11 |
| Giá trị kiểm thử (từ mục a–h) | X1-N1, X1-N2 | X1-N3 | X2-R1 (×2), R2, R3; RB2 (hai trường sai) | X3-R1, R2, R3 | X4-N1 | X5-R2 (×3), R3 | X6-N1 (×3) | X7-N1 | X3-R4 (×2) | dữ liệu hợp lệ | các giá trị hợp lệ của X1–X8 |
| Số ca kiểm thử | 2 | 1 | 5 | 3 | 1 | 4 | 3 | 1 | 2 | 1 | 14 |

*Kiểm tra đầy đủ:* 512 + 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 1024 = 2¹⁰.

*Vì sao một luật có nhiều ca:* mỗi luật là một **hành động** của bảng quyết định; số ca của luật = số giá trị kiểm thử của biến tương ứng ở mục a–h (mỗi giá trị không hợp lệ một ca, chỉ thay một giá trị so với dữ liệu chuẩn). Riêng R3 có thêm TC_UC1.8_37 cố ý sai **hai** trường (Tên và Mã) để kiểm tra RB2: chỉ báo lỗi trường sai đầu tiên.

*Số ca của luật R11 (thành công):* theo quy tắc giá trị biên, mỗi lần chỉ cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: X1-V1, X2 nom (128 ký tự), X3 nom (25 ký tự), X4 `Khoa`, X5 nom, X6-V2, X7-V2, X8 Không.
- X2 chạy qua min, min+, max-, max: **4** ca. X3 chạy qua min, min+, max-, max: **4** ca. X5 chạy qua max-, max: **2** ca.
- 1 ca chỉ nhập trường bắt buộc: X5-V1, X6-V1, X7-V1 (để trống) và X8-V2 (tích "Đơn vị nút").
- 2 ca giá trị đặc biệt: Tên `"  Q  "` (bỏ khoảng trắng đầu/cuối) và Ngày thành lập `29/02/2024` (năm nhuận).
- R11 = 1 + 4 + 4 + 2 + 1 + 2 = **14** ca; mọi giá trị hợp lệ của X1–X8 đều xuất hiện ít nhất một lần.

*Kết luận:* bảng quyết định có 11 luật, suy ra **2 + 1 + 5 + 3 + 1 + 4 + 3 + 1 + 2 + 1 + 14 = 37 ca kiểm thử** (23 ca không hợp lệ / hủy, 14 ca thành công).

**j) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* "dữ liệu chuẩn" = Đơn vị cha `Trường Đại học Thủy Lợi`, Tên `Khoa Kinh tế`, Mã `KT`, Loại `Khoa`, Ngày thành lập `01/09/2000`, Email `kt@tlu.edu.vn`, SĐT `0243852201`, Đơn vị nút: Không. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với dữ liệu chuẩn (riêng TC_UC1.8_37 cố ý thay hai giá trị để kiểm tra RB2). CSDL có sẵn: Khoa CNTT (mã `CNTT`, "Đang hoạt động", **không** phải đơn vị nút – dùng làm đơn vị cha ở TC_UC1.8_28), Trung tâm Tin học (mã `TTTH`, Giải thể), Phòng Quản trị (Sáp nhập), Phòng thí nghiệm Phần mềm (đơn vị nút). Các ngày `24/10/2026`, `25/10/2026`, `26/10/2026` ứng với hôm qua / hôm nay / ngày mai, phải dịch theo ngày chạy thực tế. Ký hiệu `B×n` là chuỗi gồm n chữ `B`, `M×n` là chuỗi gồm n chữ `M`.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.8_01** | Đơn vị cha đã giải thể | R1 – X1-N1 | 1. Vào "Cơ cấu tổ chức", chọn đơn vị cha.<br>2. Nhấn "Thêm mới đơn vị". | Đơn vị cha: `Trung tâm Tin học` (Giải thể) | Báo "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập."; không mở biểu mẫu. |
| **TC_UC1.8_02** | Đơn vị cha đã sáp nhập | R1 – X1-N2 | Như TC_UC1.8_01. | Đơn vị cha: `Phòng Quản trị` (Sáp nhập) | Như TC_UC1.8_01. |
| **TC_UC1.8_03** | Đơn vị cha là đơn vị nút | R2 – X1-N3 | 1. Chọn đơn vị cha trên cây.<br>2. Quan sát / nhấn "Thêm mới đơn vị". | Đơn vị cha: `Phòng thí nghiệm Phần mềm` (đơn vị nút) | Nút "Thêm mới đơn vị" bị vô hiệu hóa; báo "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." |
| **TC_UC1.8_04** | Tên để trống | R3 – X2-R1 | 1. Chọn đơn vị cha `Trường Đại học Thủy Lợi`, nhấn "Thêm mới đơn vị".<br>2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Lưu". | Tên: *(trống)* | Báo "Tên đơn vị không được để trống"; đánh dấu trường Tên; không tạo đơn vị. |
| **TC_UC1.8_05** | Tên có ký tự đặc biệt | R3 – X2-R2 | Như TC_UC1.8_04. | Tên: `Khoa Kinh tế @HN` | Báo "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng"; không tạo đơn vị. |
| **TC_UC1.8_06** | Tên dài 256 ký tự (max+) | R3 – X2-R3 | Như TC_UC1.8_04. | Tên: `B×256` | Báo "Tên đơn vị không được vượt quá 255 ký tự"; không tạo đơn vị. |
| **TC_UC1.8_07** | Mã để trống | R4 – X3-R1 | Như TC_UC1.8_04. | Mã: *(trống)* | Báo "Mã đơn vị không được để trống"; không tạo đơn vị. |
| **TC_UC1.8_08** | Mã có chữ thường, khoảng trắng | R4 – X3-R2 | Như TC_UC1.8_04. | Mã: `kt 01` | Báo "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -"; không tạo đơn vị. |
| **TC_UC1.8_09** | Mã dài 51 ký tự (max+) | R4 – X3-R3 | Như TC_UC1.8_04. | Mã: `M×51` | Báo "Mã đơn vị không được vượt quá 50 ký tự"; không tạo đơn vị. |
| **TC_UC1.8_10** | Chưa chọn loại đơn vị | R5 – X4-N1 | Như TC_UC1.8_04. | Loại: *(chưa chọn)* | Báo "Vui lòng chọn loại đơn vị"; không tạo đơn vị. |
| **TC_UC1.8_11** | Ngày thành lập không có thật | R6 – X5-R2 | Như TC_UC1.8_04. | Ngày thành lập: `31/02/2020` | Báo "Ngày thành lập không hợp lệ"; không tạo đơn vị. |
| **TC_UC1.8_12** | Ngày thành lập sau hôm nay (max+) | R6 – X5-R3 | Như TC_UC1.8_04. | Ngày thành lập: `26/10/2026` (hôm nay `25/10/2026`) | Báo "Ngày thành lập không được sau ngày hiện tại"; không tạo đơn vị. |
| **TC_UC1.8_13** | Email sai định dạng | R7 – X6-N1 | Như TC_UC1.8_04. | Email: `luat.tlu.edu.vn` | Báo "Email không hợp lệ"; không tạo đơn vị. |
| **TC_UC1.8_14** | Số điện thoại có ký tự không phải số | R8 – X7-N1 | Như TC_UC1.8_04. | SĐT: `0243-852202` | Báo "Số điện thoại chỉ được nhập số"; không tạo đơn vị. |
| **TC_UC1.8_15** | Mã đã tồn tại | R9 – X3-R4 | Như TC_UC1.8_04. | Mã: `CNTT` (Tên giữ `Khoa Kinh tế` của dữ liệu chuẩn) | Báo "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; quay lại biểu mẫu, không tạo đơn vị. |
| **TC_UC1.8_16** | Hủy ở hộp xác nhận | R10 | 1–3. Như TC_UC1.8_04 với dữ liệu chuẩn.<br>4. Chọn "Hủy" ở hộp xác nhận. | Dữ liệu chuẩn | Quay lại cây tổ chức; không có đơn vị `KT`. |
| **TC_UC1.8_17** | Tạo thành công – giá trị danh nghĩa | R11 – nom | 1–3. Như TC_UC1.8_04.<br>4. Xác nhận lưu. | Tên: `B×128`, Mã: `TT-DAO-TAO-QUOC-TE-HN-001` (25 ký tự), các trường khác như dữ liệu chuẩn | Báo "Thêm mới đơn vị thành công"; đơn vị "Đang hoạt động" hiện dưới `Trường Đại học Thủy Lợi`; Tên, Mã lưu đủ độ dài; ghi lịch sử thay đổi. |
| **TC_UC1.8_18** | Tên 1 ký tự (min) | R11 – X2 min | Như TC_UC1.8_17. | Tên: `Q`, Mã: `TT-DAO-TAO-QUOC-TE-HN-002` | Như TC_UC1.8_17. |
| **TC_UC1.8_19** | Tên 2 ký tự (min+) | R11 – X2 min+ | Như TC_UC1.8_17. | Tên: `QT`, Mã: `TT-DAO-TAO-QUOC-TE-HN-003` | Như TC_UC1.8_17. |
| **TC_UC1.8_20** | Tên 254 ký tự (max-) | R11 – X2 max- | Như TC_UC1.8_17. | Tên: `B×254`, Mã: `TT-DAO-TAO-QUOC-TE-HN-004` | Như TC_UC1.8_17. |
| **TC_UC1.8_21** | Tên 255 ký tự (max) | R11 – X2 max | Như TC_UC1.8_17. | Tên: `B×255`, Mã: `TT-DAO-TAO-QUOC-TE-HN-005` | Như TC_UC1.8_17. |
| **TC_UC1.8_22** | Mã 1 ký tự (min) | R11 – X3 min | Như TC_UC1.8_17. | Tên: `B×128`, Mã: `Q` | Như TC_UC1.8_17. |
| **TC_UC1.8_23** | Mã 2 ký tự (min+) | R11 – X3 min+ | Như TC_UC1.8_17. | Tên: `B×128`, Mã: `QT` | Như TC_UC1.8_17. |
| **TC_UC1.8_24** | Mã 49 ký tự (max-) | R11 – X3 max- | Như TC_UC1.8_17. | Tên: `B×128`, Mã: `M×49` | Như TC_UC1.8_17. |
| **TC_UC1.8_25** | Mã 50 ký tự (max) | R11 – X3 max | Như TC_UC1.8_17. | Tên: `B×128`, Mã: `M×50` | Như TC_UC1.8_17. |
| **TC_UC1.8_26** | Ngày thành lập hôm qua (max-) | R11 – X5 max- | Như TC_UC1.8_17. | Tên: `B×128`, Mã: `TT-DAO-TAO-QUOC-TE-HN-006`, Ngày thành lập: `24/10/2026` (Loại `Khoa` và các trường khác như dữ liệu chuẩn) | Như TC_UC1.8_17. |
| **TC_UC1.8_27** | Ngày thành lập hôm nay (max) | R11 – X5 max | Như TC_UC1.8_17. | Tên: `B×128`, Mã: `TT-DAO-TAO-QUOC-TE-HN-007`, Ngày thành lập: `25/10/2026` (Loại `Khoa` và các trường khác như dữ liệu chuẩn) | Như TC_UC1.8_17. |
| **TC_UC1.8_28** | Chỉ nhập trường bắt buộc, đánh dấu đơn vị nút | R11 – X5-V1, X6-V1, X7-V1, X8-V2 | 1. Chọn đơn vị cha `Khoa CNTT`, nhấn "Thêm mới đơn vị".<br>2. Nhập Tên, Mã, Loại; để trống các trường khác; tích "Đơn vị nút".<br>3. Lưu, xác nhận. | Tên: `Phòng thí nghiệm Mạng`, Mã: `PTN-MANG`, Loại: `Phòng thí nghiệm`, Đơn vị nút: Có | Lưu thành công; đơn vị hiện dưới `Khoa CNTT`, được đánh dấu đơn vị nút (về sau nút "Thêm mới đơn vị" của đơn vị này bị vô hiệu hóa). |
| **TC_UC1.8_29** | Tên chỉ gồm khoảng trắng | R3 – X2-R1 (X2-N2) | Như TC_UC1.8_04. | Tên: `   ` (3 khoảng trắng) | Báo "Tên đơn vị không được để trống"; đánh dấu trường Tên; không tạo đơn vị. |
| **TC_UC1.8_30** | Tên có khoảng trắng đầu/cuối được bỏ | R11 – X2 giá trị đặc biệt | Như TC_UC1.8_17. | Tên: `"  Q  "` (2 khoảng trắng + `Q` + 2 khoảng trắng), Mã: `TT-DAO-TAO-QUOC-TE-HN-008` | Như TC_UC1.8_17; Tên được lưu là `Q` (không còn khoảng trắng đầu/cuối). |
| **TC_UC1.8_31** | Mã trùng với đơn vị đã giải thể | R9 – X3-R4 (X3-N3) | Như TC_UC1.8_04. | Mã: `TTTH` (mã của `Trung tâm Tin học`, đã giải thể) | Báo "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; quay lại biểu mẫu, không tạo đơn vị. |
| **TC_UC1.8_32** | Ngày thành lập sai định dạng | R6 – X5-R2 (X5-N1) | Như TC_UC1.8_04. | Ngày thành lập: `2020-02-01` | Báo "Ngày thành lập không hợp lệ"; không tạo đơn vị. |
| **TC_UC1.8_33** | Ngày thành lập 29/02 năm không nhuận | R6 – X5-R2 (giá trị đặc biệt) | Như TC_UC1.8_04. | Ngày thành lập: `29/02/2023` | Báo "Ngày thành lập không hợp lệ"; không tạo đơn vị. |
| **TC_UC1.8_34** | Ngày thành lập 29/02 năm nhuận | R11 – X5 giá trị đặc biệt | Như TC_UC1.8_17. | Tên: `B×128`, Mã: `TT-DAO-TAO-QUOC-TE-HN-009`, Ngày thành lập: `29/02/2024` | Như TC_UC1.8_17; Ngày thành lập lưu `29/02/2024`. |
| **TC_UC1.8_35** | Email có hai dấu `@` | R7 – X6-N1 | Như TC_UC1.8_04. | Email: `kt@@tlu.edu.vn` | Báo "Email không hợp lệ"; không tạo đơn vị. |
| **TC_UC1.8_36** | Email không có dấu `.` sau `@` | R7 – X6-N1 | Như TC_UC1.8_04. | Email: `kt@tlu` | Báo "Email không hợp lệ"; không tạo đơn vị. |
| **TC_UC1.8_37** | Hai trường sai cùng lúc – chỉ báo trường đầu tiên | R3 – X2-R1 (RB2) | Như TC_UC1.8_04. | Tên: *(trống)*, Mã: `kt 01` (các trường khác như dữ liệu chuẩn) | Chỉ báo "Tên đơn vị không được để trống" (trường sai đầu tiên theo RB2); **không** báo lỗi Mã; các giá trị đã nhập (Mã `kt 01`, Loại, Ngày thành lập, Email, SĐT) vẫn được giữ trên biểu mẫu; không tạo đơn vị. |

**k) Chuyển trạng thái của đơn vị**

UC 1.8 sinh ra đơn vị ở trạng thái "Đang hoạt động" (sự kiện *Tạo mới*) và chỉ cho *Thêm đơn vị con* dưới đơn vị cha "Đang hoạt động". Sơ đồ chuyển trạng thái dùng chung cho UC 1.8, 1.10, 1.12 được lập ở **mục j của UC 1.12**; các ca của UC 1.8 tham gia: TC_UC1.8_17 (T1), TC_UC1.8_28 (T2), TC_UC1.8_01, TC_UC1.8_02 (chuyển không hợp lệ *Thêm đơn vị con* từ "Giải thể" / "Sáp nhập"), TC_UC1.8_15, TC_UC1.8_31 (chuyển không hợp lệ *Tạo mới* một đơn vị đã tồn tại).

#### Kiểm thử hộp trắng

*Quy ước:* `db.xxx()` là hàm truy vấn CSDL, mỗi lời gọi là 1 câu lệnh; các câu lệnh tuần tự liền nhau được gộp thành một đỉnh; mọi `throw` / `return` nối về đỉnh `end`. Số đỉnh N tính cả `start` và `end`.

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `createOrgUnit(data)` – tạo đơn vị mới. Điểm cuối API tham chiếu: `POST /api/org-units`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function createOrgUnit(data) {
  if (data.parentId) {                                         // 1
    const parent = await db.findUnit(data.parentId);           // 2
    if (!parent || parent.status !== "active")                 // 3
      throw new Error("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động"); // 4
  }
  const existing = await db.findUnitByCode(data.unitCode);     // 5
  if (existing)                                                // 6
    throw new Error("Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."); // 7
  const unit = await db.insertUnit(data);                      // 8
  return unit;                                                 // 9
}
```

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: có parentId"| n2[2]
    n1 -->|"S: không có parentId"| n5[5]
    n2 --> n3{3}
    n3 -->|"Đ: cha không hợp lệ"| n4[4]
    n3 -->|"S: cha đang hoạt động"| n5
    n4 --> E(((end)))
    n5 --> n6{6}
    n6 -->|"Đ: trùng mã"| n7[7]
    n6 -->|"S: mã mới"| n89["8,9"]
    n7 --> E
    n89 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* câu 4 và câu 7 là hai lệnh `throw` nằm trên hai nhánh khác nhau, còn câu 8, 9 chỉ chạy khi không có lỗi, nên cần ít nhất 3 đường đi: đường thành công (WB_UC1.8_01) và một đường cho mỗi lệnh `throw` (WB_UC1.8_03, WB_UC1.8_05). Đầu vào được chọn sao cho các điểm quyết định trên đường nhận đúng giá trị Đ/S; đầu ra mong đợi là lệnh `return` / `throw` ở cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.8_01 | start → 1 → 2 → 3 → 5 → 6 → 8 → 9 → end | `parentId` = Khoa CNTT (đang hoạt động), `unitCode` = "BM-HTTT" (chưa có), `unitName` = "Bộ môn Hệ thống thông tin" | Trả về đơn vị mới thuộc Khoa CNTT | Đúng như mong đợi |
| WB_UC1.8_03 | start → 1 → 2 → 3 → 4 → end | `parentId` = "id-khong-ton-tai", `unitCode` = "BM-X" | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi |
| WB_UC1.8_05 | start → 1 → 5 → 6 → 7 → end | Không có `parentId`, `unitCode` = "CNTT" (đã có) | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Đúng như mong đợi |

**Độ bao phủ C1 = 9/9 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.8_01, WB_UC1.8_03, WB_UC1.8_05}** (3 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* WB_UC1.8_01 đi nhánh Đ ở câu 1 và nhánh S ở câu 3, 6; mỗi ca còn lại lật điểm quyết định sang nhánh còn thiếu (03 lật câu 3, 05 lật câu 1 và 6). Ba ca này đã cho cả 3 điểm quyết định nhận đủ Đ và S.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 1 | `data.parentId` | WB_UC1.8_01, WB_UC1.8_03 | WB_UC1.8_05 |
| 3 | `!parent \|\| parent.status !== "active"` | WB_UC1.8_03 | WB_UC1.8_01 |
| 6 | `existing` | WB_UC1.8_05 | WB_UC1.8_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.8_01 | start → 1 → 2 → 3 → 5 → 6 → 8 → 9 → end | `parentId` = Khoa CNTT (đang hoạt động), `unitCode` = "BM-HTTT" (chưa có) | Trả về đơn vị mới thuộc Khoa CNTT | Đúng như mong đợi |
| WB_UC1.8_03 | start → 1 → 2 → 3 → 4 → end | `parentId` = "id-khong-ton-tai", `unitCode` = "BM-X" | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi |
| WB_UC1.8_05 | start → 1 → 5 → 6 → 7 → end | Không có `parentId`, `unitCode` = "CNTT" (đã có) | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Đúng như mong đợi |

**Độ bao phủ C2 = 6/6 nhánh = 100%.**

*Kết luận C2:* bộ ca **{WB_UC1.8_01, WB_UC1.8_03, WB_UC1.8_05}** (3 ca) đạt C2 = 100%.

*Độ phức tạp V(G) và đường cơ sở* (nội dung ngoài slide, theo Pezze ch.12 "Path Testing"; tính trên đồ thị mục b, đếm cả đỉnh start, end): N = 10 đỉnh (start, 1, 2, 3, 4, 5, 6, 7, "8,9", end), E = 12 cạnh → **V(G) = 12 − 10 + 2 = 4**; kiểm tra lại: 3 điểm quyết định (1, 3, 6) + 1 = 4. Bốn đường cơ sở, mỗi đường sau có ít nhất một cạnh mới:

| Đường cơ sở | Đường đi | Cách có được | Cạnh mới | Ca |
|---|---|---|---|---|
| B1 | start → 1 → 2 → 3 → 5 → 6 → 8 → 9 → end | Đường cơ sở ban đầu (thành công) | – | WB_UC1.8_01 |
| B2 | start → 1 → 5 → 6 → 8 → 9 → end | Lật câu 1 của B1 | 1→5 | WB_UC1.8_02 |
| B3 | start → 1 → 2 → 3 → 4 → end | Lật câu 3 của B1 | 3→4, 4→end | WB_UC1.8_03 |
| B4 | start → 1 → 5 → 6 → 7 → end | Lật câu 6 của B2 | 6→7, 7→end | WB_UC1.8_05 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.8_02 | start → 1 → 5 → 6 → 8 → 9 → end | Không có `parentId`, `unitCode` = "TT-DBCL" (chưa có), `unitName` = "Trung tâm Đảm bảo chất lượng" | Trả về đơn vị cấp gốc | Đúng như mong đợi |

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 3 tách thành **3a** `!parent` và **3b** `parent.status !== "active"`; với `||`, 3a Đúng thì sang câu 4 luôn, không xét 3b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|Đ| n2[2]
    n1 -->|S| n5[5]
    n2 --> n3a{"3a: !parent"}
    n3a -->|Đ| n4[4]
    n3a -->|S| n3b{"3b: status ≠ active"}
    n3b -->|Đ| n4
    n3b -->|S| n5
    n4 --> E(((end)))
    n5 --> n6{6}
    n6 -->|Đ| n7[7]
    n6 -->|S| n89["8,9"]
    n7 --> E
    n89 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* do `||` đánh giá tắt, 3b chỉ được xét khi 3a Sai (đơn vị cha có tồn tại). WB_UC1.8_03 cho 3a = Đ nhưng không xét 3b, nên muốn 3b = Đ phải thêm WB_UC1.8_04: đơn vị cha tồn tại nhưng đã giải thể.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 1 | `data.parentId` | WB_UC1.8_01, WB_UC1.8_03, WB_UC1.8_04 | WB_UC1.8_05 |
| 3a | `!parent` | WB_UC1.8_03 | WB_UC1.8_01, WB_UC1.8_04 |
| 3b | `parent.status !== "active"` | WB_UC1.8_04 | WB_UC1.8_01 |
| 6 | `existing` | WB_UC1.8_05 | WB_UC1.8_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.8_01 | start → 1 → 2 → 3a → 3b → 5 → 6 → 8 → 9 → end | `parentId` = Khoa CNTT (đang hoạt động), `unitCode` = "BM-HTTT" (chưa có) | Trả về đơn vị mới thuộc Khoa CNTT | Đúng như mong đợi |
| WB_UC1.8_03 | start → 1 → 2 → 3a → 4 → end | `parentId` = "id-khong-ton-tai", `unitCode` = "BM-X" | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi |
| WB_UC1.8_04 | start → 1 → 2 → 3a → 3b → 4 → end | `parentId` = Trung tâm Tin học (đã giải thể), `unitCode` = "TO-HTKT" | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi |
| WB_UC1.8_05 | start → 1 → 5 → 6 → 7 → end | Không có `parentId`, `unitCode` = "CNTT" (đã có) | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Đúng như mong đợi |

**Độ bao phủ C3 = 8/8 giá trị điều kiện con = 100%** (1, 3a, 3b, 6 đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.8_01, WB_UC1.8_03, WB_UC1.8_04, WB_UC1.8_05}** (4 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của tham số `data`; đỉnh `if` không def, không c-use, biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 5, 8 (`throw`) và 10 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `data` – def tham số |
| 2 | `if (data.parentId)` (câu 1) |
| 3 | `const parent = await db.findUnit(data.parentId)` (câu 2) |
| 4 | `if (!parent \|\| parent.status !== "active")` (câu 3) |
| 5 | `throw new Error("Đơn vị cha không tồn tại …")` (câu 4) |
| 6 | `const existing = await db.findUnitByCode(data.unitCode)` (câu 5) |
| 7 | `if (existing)` (câu 6) |
| 8 | `throw new Error("Mã đơn vị đã tồn tại …")` (câu 7) |
| 9 | `const unit = await db.insertUnit(data)` (câu 8) |
| 10 | `return unit` (câu 9) |

```mermaid
flowchart TD
    n1["1: data"] --> n2{"2: Null"}
    n2 -->|"data.parentId"| n3["3: parent = findUnit(data.parentId)"]
    n2 -->|"~data.parentId"| n6["6: existing = findUnitByCode(data.unitCode)"]
    n3 --> n4{"4: Null"}
    n4 -->|"!parent OR status ≠ active"| n5(["5: throw"])
    n4 -->|"~(!parent OR status ≠ active)"| n6
    n6 --> n7{"7: Null"}
    n7 -->|"existing"| n8(["8: throw"])
    n7 -->|"~existing"| n9["9: unit = insertUnit(data)"]
    n9 --> n10(["10: return unit"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {data} | {} |
| 2 | {} | {} |
| 3 | {parent} | {data} |
| 4 | {} | {} |
| 5 | {} | {} |
| 6 | {existing} | {data} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {unit} | {data} |
| 10 | {} | {unit} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `3→4`, `6→7`, `9→10` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (2, 3) | `data.parentId` | {data} |
| (2, 6) | `~data.parentId` | {data} |
| (4, 5) | `!parent \|\| parent.status !== "active"` | {parent} |
| (4, 6) | `~(!parent \|\| parent.status !== "active")` | {parent} |
| (7, 8) | `existing` | {existing} |
| (7, 9) | `~existing` | {existing} |

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | data | 1 | c-use đỉnh 3 | 1-2-3 |
| 2 | data | 1 | c-use đỉnh 6 | 1-2-6; 1-2-3-4-6 |
| 3 | data | 1 | c-use đỉnh 9 | 1-2-6-7-9; 1-2-3-4-6-7-9 |
| 4 | data | 1 | p-use cạnh (2, 3) | 1-2-3 |
| 5 | data | 1 | p-use cạnh (2, 6) | 1-2-6 |
| 6 | parent | 3 | p-use cạnh (4, 5) | 3-4-5 |
| 7 | parent | 3 | p-use cạnh (4, 6) | 3-4-6 |
| 8 | existing | 6 | p-use cạnh (7, 8) | 6-7-8 |
| 9 | existing | 6 | p-use cạnh (7, 9) | 6-7-9 |
| 10 | unit | 9 | c-use đỉnh 10 | 9-10 |

Không biến nào bị gán lại sau khi gán lần đầu, nên mọi đường trong bảng đều là def-clear; không có bất thường dòng dữ liệu (biến nào cũng được gán trước khi dùng và được dùng sau khi gán).

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-4-6-7-9-10 (có đơn vị cha hợp lệ, mã mới)
- **P2** = 1-2-6-7-9-10 (không có đơn vị cha, mã mới)
- **P3** = 1-2-3-4-5 (đơn vị cha không hợp lệ)
- **P4** = 1-2-6-7-8 (không có đơn vị cha, mã trùng)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `data` | {P1}: P1 chứa 1-2-3 (def tại 1 → c-use tại 3) | {P1}: P1 chứa 1-2-3, 1-2-3-4-6, 1-2-3-4-6-7-9 → tới cả 3 c-use | {P1, P2}: cạnh (2, 3) chỉ có ở P1, cạnh (2, 6) chỉ có ở P2 | {P1, P2}: P1 phủ 1-2-3, 1-2-3-4-6, 1-2-3-4-6-7-9; P2 phủ 1-2-6, 1-2-6-7-9 |
| `parent` | {P1} (3-4-6) | không áp dụng – `parent` không có c-use | {P1, P3}: 3-4-6 ở P1, 3-4-5 ở P3 | {P1, P3} |
| `existing` | {P1} (6-7-9) | không áp dụng – không có c-use | {P1, P4}: 6-7-9 ở P1, 6-7-8 ở P4 | {P1, P4} |
| `unit` | {P1} (9-10) | {P1} | không áp dụng – không có p-use | {P1} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `data.parentId` ∧ `~(!parent \|\| parent.status !== "active")` ∧ `~existing` | `parentId` của đơn vị đang hoạt động (Khoa CNTT), `unitCode` chưa có (`BM-HTTT`) |
| P2 | `~data.parentId` ∧ `~existing` | Không có `parentId`, `unitCode` chưa có (`TT-DBCL`) |
| P3 | `data.parentId` ∧ `(!parent \|\| parent.status !== "active")` | `parentId` không tồn tại (`id-khong-ton-tai`) |
| P4 | `~data.parentId` ∧ `existing` | Không có `parentId`, `unitCode` đã có (`CNTT`) |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.8_01 | P1 | `parentId` = Khoa CNTT (đang hoạt động), `unitCode` = "BM-HTTT" | Trả về đơn vị mới thuộc Khoa CNTT | Đúng như mong đợi | All-defs của cả 4 biến; All-c-uses của `data`, `unit` |
| DF_UC1.8_02 | P2 | Không có `parentId`, `unitCode` = "TT-DBCL" | Trả về đơn vị cấp gốc | Đúng như mong đợi | All-p-uses của `data` (cạnh (2, 6)) |
| DF_UC1.8_03 | P3 | `parentId` = "id-khong-ton-tai" | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi | All-p-uses của `parent` (cạnh (4, 5)) |
| DF_UC1.8_04 | P4 | Không có `parentId`, `unitCode` = "CNTT" | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Đúng như mong đợi | All-p-uses của `existing` (cạnh (7, 8)) |

*Kết luận dòng dữ liệu:* bộ 4 ca **{DF_UC1.8_01 … DF_UC1.8_04}** (trùng WB_UC1.8_01, 02, 03, 05) đạt **All-du-paths** cho cả 4 biến `data`, `parent`, `existing`, `unit`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

#### Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* `createOrgUnit()` (UC 1.8), `dissolveOrgUnit()` (UC 1.10), `mergeOrgUnit()` (UC 1.12). Lớp truy cập CSDL được thay bằng stub.

*Phần dùng chung của tệp kiểm thử:*

```ts
import { beforeEach, describe, expect, test, vi } from "vitest";
import { db } from "../src/org-units/db";
import { createOrgUnit, dissolveOrgUnit, mergeOrgUnit } from "../src/org-units/org-units.service";

vi.mock("../src/org-units/db");

const KHOA_CNTT = { id: "u-cntt", unitCode: "CNTT", status: "active" };
const TT_TIN_HOC = { id: "u-tth", unitCode: "TTTH", status: "dissolved" };
const KHOA_MT = { id: "u-mt", unitCode: "MT", status: "active" };
const BM_TIN_UD = { id: "u-tud", unitCode: "BM-TUD", status: "active" };
const KHOA_TNN = { id: "u-tnn", unitCode: "TNN", status: "active" };
const P_THIET_BI = { id: "u-ptb", unitCode: "PTB", status: "active" };
const P_HANH_CHINH = { id: "u-phc", unitCode: "PHC", status: "active" };
const KHOA_CO_KHI = { id: "u-ck", unitCode: "CK", status: "active" };
const KHOA_DDT = { id: "u-ddt", unitCode: "DDT", status: "active" };

function givenUnits(...units) {
  vi.mocked(db.findUnit).mockImplementation(async (id) => units.find((u) => u.id === id));
}

function employeesOf(n) {
  return Array.from({ length: n }, (_, i) => ({ id: `CB20260${10 + i}` }));
}

beforeEach(() => {
  vi.resetAllMocks();
});
```

- Các hằng `KHOA_CNTT`, `TT_TIN_HOC`… là dữ liệu mẫu, khớp với dữ liệu của bảng ca kiểm thử hộp đen và phần hộp trắng (`status: "dissolved"` là đơn vị đã giải thể).
- `givenUnits(...)` dựng "CSDL giả": `db.findUnit(id)` trả về đơn vị có trong danh sách, không có thì trả về `undefined`.
- `employeesOf(n)` tạo danh sách `n` nhân sự, dùng cho kiểm thử vòng lặp.

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `createOrgUnit(data)`; mã kiểm thử nằm trong khối `describe("createOrgUnit …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function createOrgUnit(data) {
  if (data.parentId) {                                         // 1
    const parent = await db.findUnit(data.parentId);           // 2
    if (!parent || parent.status !== "active")                 // 3
      throw new Error("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động"); // 4
  }
  const existing = await db.findUnitByCode(data.unitCode);     // 5
  if (existing)                                                // 6
    throw new Error("Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."); // 7
  const unit = await db.insertUnit(data);                      // 8
  return unit;                                                 // 9
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `data` (`parentId`, `unitCode`, `unitName`) và **giá trị do CSDL trả về** ở câu 2 (`db.findUnit`) và câu 5 (`db.findUnitByCode`). Kiểm thử đơn vị không dùng CSDL thật nên hai lời gọi này được thay bằng **stub**: test tự quy định stub trả về gì, nhờ đó điều khiển được hàm đi vào nhánh mong muốn. *Đầu ra của đơn vị* là giá trị `return` ở câu 9 hoặc lỗi `throw` ở câu 4, 7; ngoài ra còn kiểm tra **tác dụng phụ** – câu 8 `db.insertUnit` có được gọi hay không (có gọi nghĩa là đã ghi CSDL).

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 1 `if (data.parentId)` | Đ | `data.parentId` có giá trị | (đi tiếp câu 2) | UT_01, 03, 04, 05, 06 |
| | S | Không có `parentId` | `db.findUnit` **không** được gọi | UT_02 |
| Câu 3 `!parent` (3a) | Đ | Stub `findUnit` → `undefined` | Câu 4: lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động"; `insertUnit` không được gọi | UT_03 |
| Câu 3 `parent.status !== "active"` (3b) | Đ | Stub `findUnit` → đơn vị có `status: "dissolved"` / `"merged"` | Như câu 4 ở trên | UT_04, 05 |
| | S | Stub `findUnit` → đơn vị `status: "active"` | (đi tiếp câu 5) | UT_01, 06 |
| Câu 6 `if (existing)` | Đ | Stub `findUnitByCode` → đơn vị đã có | Câu 7: lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; `insertUnit` không được gọi | UT_06 |
| | S | Stub `findUnitByCode` → `undefined` | Câu 8, 9: `insertUnit` được gọi với đúng `data`; trả về đơn vị mới | UT_01, 02 |

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.8 (cột *Dữ liệu kiểm thử*); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.8_01–05). Mỗi ca hộp đen được chuyển thành tham số `data` và giá trị stub tương ứng: đơn vị cha → `parentId` + giá trị `findUnit` trả về; "mã đã có trong CSDL" → giá trị `findUnitByCode` trả về. Các ràng buộc về định dạng và độ dài (X2–X7) không nằm trong hàm `createOrgUnit` (được kiểm tra ở biểu mẫu) nên các ca hộp đen TC_UC1.8_04–14 không có ca đơn vị tương ứng ở đây. Nhánh "không có `parentId`" và "đơn vị cha không tồn tại" không xảy ra được từ giao diện (luôn chọn đơn vị cha có trên cây) nên không có ca hộp đen; dữ liệu của hai ca này **bổ sung từ hộp trắng** để đủ C1, C2, C3.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số `data`) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.8_01 | WB_UC1.8_01 (P1) | TC_UC1.8_28 | `parentId` = `u-cntt` (Khoa CNTT), `unitCode` = `PTN-MANG`, `unitName` = `Phòng thí nghiệm Mạng`, `unitType` = `Phòng thí nghiệm`, `isLeaf` = `true` | `findUnit` → Khoa CNTT (`active`); `findUnitByCode` → `undefined`; `insertUnit` → đơn vị mới | Trả về đơn vị có `parentId` = `u-cntt`; `insertUnit` được gọi với đúng `data` | Đạt |
| UT_UC1.8_02 | WB_UC1.8_02 (P2) | – (bổ sung từ hộp trắng) | Không có `parentId`, `unitCode` = `TT-DBCL`, `unitName` = `Trung tâm Đảm bảo chất lượng` | `findUnitByCode` → `undefined`; `insertUnit` → đơn vị mới | Trả về đơn vị có `unitCode` = `TT-DBCL`; `findUnit` không được gọi | Đạt |
| UT_UC1.8_03 | WB_UC1.8_03 (P3, 3a Đ) | – (bổ sung từ hộp trắng) | `parentId` = `id-khong-ton-tai`, `unitCode` = `KT`, `unitName` = `Khoa Kinh tế` | `findUnit` → `undefined` | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động"; `insertUnit` không được gọi | Đạt |
| UT_UC1.8_04 | WB_UC1.8_04 (P3, 3b Đ) | TC_UC1.8_01 | `parentId` = `u-tth` (Trung tâm Tin học), `unitCode` = `KT`, `unitName` = `Khoa Kinh tế` | `findUnit` → đơn vị `status: "dissolved"` | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động"; `insertUnit` không được gọi | Đạt |
| UT_UC1.8_05 | WB_UC1.8_04 (P3, 3b Đ) | TC_UC1.8_02 | `parentId` = `u-pqt-sn` (Phòng Quản trị), `unitCode` = `KT`, `unitName` = `Khoa Kinh tế` | `findUnit` → đơn vị `status: "merged"` | Như UT_UC1.8_04 | Đạt |
| UT_UC1.8_06 | WB_UC1.8_05 (6 Đ) | TC_UC1.8_15 | `parentId` = `u-tlu` (Trường Đại học Thủy Lợi), `unitCode` = `CNTT`, `unitName` = `Khoa Kinh tế` | `findUnit` → Trường (`active`); `findUnitByCode` → Khoa CNTT | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; `insertUnit` không được gọi | Đạt |

Sáu ca trên phủ đủ C1, C2, C3 = 100%: mọi câu lệnh 1–9 đều chạy; câu 1, 3 (cả 3a, 3b) và 6 đều nhận cả Đ và S (bảng trên). Đường đi của UT_UC1.8_06 là 1, 2, 3, 5, 6, 7 (có đơn vị cha, mã trùng) – khác đường 1, 5, 6, 7 của WB_UC1.8_05 nhưng cũng cho câu 6 nhận giá trị Đúng; không ca đơn vị nào đi đúng đường 1, 5, 6, 7.

**d) Mã kiểm thử**

```ts
describe("createOrgUnit – UC 1.8 Tạo mới đơn vị tổ chức", () => {
  // Đơn vị cha lấy từ dữ liệu chuẩn của bảng ca kiểm thử hộp đen UC 1.8
  const TRUONG_TLU = { id: "u-tlu", unitCode: "TLU", status: "active" };
  const P_QUAN_TRI_SN = { id: "u-pqt-sn", unitCode: "PQT-SN", status: "merged" };

  test("UT_UC1.8_01 Test_CreateOrgUnit_DonViConCuaKhoaDangHoatDong_TaoThanhCong", async () => {
    // Dữ liệu: TC_UC1.8_28
    const data = { parentId: KHOA_CNTT.id, unitCode: "PTN-MANG", unitName: "Phòng thí nghiệm Mạng", unitType: "Phòng thí nghiệm", isLeaf: true };
    givenUnits(KHOA_CNTT);
    vi.mocked(db.findUnitByCode).mockResolvedValue(undefined);
    vi.mocked(db.insertUnit).mockResolvedValue({ id: "u-ptn-mang", ...data, status: "active" });

    const unit = await createOrgUnit(data);

    expect(unit.parentId, "đơn vị mới phải thuộc Khoa CNTT").toBe(KHOA_CNTT.id);
    expect(db.insertUnit).toHaveBeenCalledWith(data);
  });

  test("UT_UC1.8_02 Test_CreateOrgUnit_KhongCoDonViCha_TaoDonViGoc", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.8_02): giao diện luôn gửi đơn vị cha
    const data = { unitCode: "TT-DBCL", unitName: "Trung tâm Đảm bảo chất lượng" };
    vi.mocked(db.findUnitByCode).mockResolvedValue(undefined);
    vi.mocked(db.insertUnit).mockResolvedValue({ id: "u-dbcl", ...data, status: "active" });

    const unit = await createOrgUnit(data);

    expect(unit.unitCode).toBe("TT-DBCL");
    expect(db.findUnit, "không có parentId thì không tra cứu đơn vị cha").not.toHaveBeenCalled();
  });

  test("UT_UC1.8_03 Test_CreateOrgUnit_DonViChaKhongTonTai_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.8_03)
    givenUnits();

    await expect(createOrgUnit({ parentId: "id-khong-ton-tai", unitCode: "KT", unitName: "Khoa Kinh tế" }))
      .rejects.toThrow("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động");
    expect(db.insertUnit).not.toHaveBeenCalled();
  });

  test("UT_UC1.8_04 Test_CreateOrgUnit_DonViChaDaGiaiThe_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.8_01
    givenUnits(TT_TIN_HOC);

    await expect(createOrgUnit({ parentId: TT_TIN_HOC.id, unitCode: "KT", unitName: "Khoa Kinh tế" }))
      .rejects.toThrow("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động");
    expect(db.insertUnit).not.toHaveBeenCalled();
  });

  test("UT_UC1.8_05 Test_CreateOrgUnit_DonViChaDaSapNhap_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.8_02
    givenUnits(P_QUAN_TRI_SN);

    await expect(createOrgUnit({ parentId: P_QUAN_TRI_SN.id, unitCode: "KT", unitName: "Khoa Kinh tế" }))
      .rejects.toThrow("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động");
    expect(db.insertUnit).not.toHaveBeenCalled();
  });

  test("UT_UC1.8_06 Test_CreateOrgUnit_TrungMaDonVi_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.8_15
    givenUnits(TRUONG_TLU);
    vi.mocked(db.findUnitByCode).mockResolvedValue(KHOA_CNTT);

    await expect(createOrgUnit({ parentId: TRUONG_TLU.id, unitCode: "CNTT", unitName: "Khoa Kinh tế" }))
      .rejects.toThrow("Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.");
    expect(db.insertUnit).not.toHaveBeenCalled();
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Đầu vào* và *Giá trị stub*: khai báo `data`; `givenUnits(...)` quy định `db.findUnit` trả về đơn vị nào; `vi.mocked(db.findUnitByCode).mockResolvedValue(...)` quy định mã đã tồn tại hay chưa; `vi.mocked(db.insertUnit).mockResolvedValue(...)` giả lập bản ghi vừa lưu.
- **Act** (thực hiện) ← tên đơn vị: gọi `await createOrgUnit(data)`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: giá trị trả về kiểm tra bằng `expect(...).toBe(...)`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc có / không ghi CSDL kiểm tra bằng `toHaveBeenCalledWith(data)` / `not.toHaveBeenCalled()`.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.8_01 | `data` lấy từ TC_UC1.8_28, có `parentId: KHOA_CNTT.id`; `givenUnits(KHOA_CNTT)` → câu 3 Sai; `findUnitByCode` → `undefined` → câu 6 Sai | `createOrgUnit(data)` | `unit.parentId` là `KHOA_CNTT.id`; `insertUnit` được gọi với `data` (câu 8 đã chạy) |
| UT_UC1.8_02 | `data` không có `parentId` → câu 1 Sai; `findUnitByCode` → `undefined` | `createOrgUnit(data)` | `unit.unitCode` là `TT-DBCL`; `findUnit` không được gọi (chứng minh đã bỏ qua câu 2) |
| UT_UC1.8_03 | `givenUnits()` rỗng → `findUnit` trả `undefined` → 3a Đúng | `createOrgUnit({ parentId: "id-khong-ton-tai", … })` | `rejects.toThrow` đúng thông báo câu 4; `insertUnit` không được gọi |
| UT_UC1.8_04 | Dữ liệu TC_UC1.8_01: `givenUnits(TT_TIN_HOC)` (`dissolved`) → 3a Sai, 3b Đúng | `createOrgUnit({ parentId: TT_TIN_HOC.id, … })` | Như UT_UC1.8_03 |
| UT_UC1.8_05 | Dữ liệu TC_UC1.8_02: `givenUnits(P_QUAN_TRI_SN)` (`merged`) → 3a Sai, 3b Đúng | `createOrgUnit({ parentId: P_QUAN_TRI_SN.id, … })` | Như UT_UC1.8_03 |
| UT_UC1.8_06 | Dữ liệu TC_UC1.8_15: `givenUnits(TRUONG_TLU)` → câu 3 Sai; `findUnitByCode` → `KHOA_CNTT` → câu 6 Đúng | `createOrgUnit({ parentId: TRUONG_TLU.id, unitCode: "CNTT", … })` | `rejects.toThrow` đúng thông báo câu 7; `insertUnit` không được gọi |

#### Kiểm thử tự động

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.8-tao-don-vi.spec.ts`. Trong 37 ca hộp đen đã thiết kế: **13 đạt / 24 không đạt / 0 chưa có kết quả** trong báo cáo chạy (tỷ lệ đạt 35,1%).

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.8_01 | Đơn vị cha đã giải thể | Đơn vị cha: `Trung tâm Tin học` (Giải thể) | Báo "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập."; không mở biểu mẫu. | `TC_UC1.8_01` (mục b) |
| TC_UC1.8_02 | Đơn vị cha đã sáp nhập | Đơn vị cha: `Phòng Quản trị` (Sáp nhập) | Như TC_UC1.8_01. | `TC_UC1.8_02` (mục b) |
| TC_UC1.8_03 | Đơn vị cha là đơn vị nút | Đơn vị cha: `Phòng thí nghiệm Phần mềm` (đơn vị nút) | Nút "Thêm mới đơn vị" bị vô hiệu hóa; báo "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." | `TC_UC1.8_03` (mục b) |
| TC_UC1.8_04 | Tên để trống | Tên: *(trống)* | Báo "Tên đơn vị không được để trống"; đánh dấu trường Tên; không tạo đơn vị. | `TC_UC1.8_04` (mục b) |
| TC_UC1.8_05 | Tên có ký tự đặc biệt | Tên: `Khoa Kinh tế @HN` | Báo "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng"; không tạo đơn vị. | `TC_UC1.8_05` (mục b) |
| TC_UC1.8_06 | Tên dài 256 ký tự (max+) | Tên: `B×256` | Báo "Tên đơn vị không được vượt quá 255 ký tự"; không tạo đơn vị. | `TC_UC1.8_06` (mục b) |
| TC_UC1.8_07 | Mã để trống | Mã: *(trống)* | Báo "Mã đơn vị không được để trống"; không tạo đơn vị. | `TC_UC1.8_07` (mục b) |
| TC_UC1.8_08 | Mã có chữ thường, khoảng trắng | Mã: `kt 01` | Báo "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -"; không tạo đơn vị. | `TC_UC1.8_08` (mục b) |
| TC_UC1.8_09 | Mã dài 51 ký tự (max+) | Mã: `M×51` | Báo "Mã đơn vị không được vượt quá 50 ký tự"; không tạo đơn vị. | `TC_UC1.8_09` (mục b) |
| TC_UC1.8_10 | Chưa chọn loại đơn vị | Loại: *(chưa chọn)* | Báo "Vui lòng chọn loại đơn vị"; không tạo đơn vị. | `TC_UC1.8_10` (mục b) |
| TC_UC1.8_11 | Ngày thành lập không có thật | Ngày thành lập: `31/02/2020` | Báo "Ngày thành lập không hợp lệ"; không tạo đơn vị. | `TC_UC1.8_11` (mục b) |
| TC_UC1.8_12 | Ngày thành lập sau hôm nay (max+) | Ngày thành lập: `26/10/2026` (hôm nay `25/10/2026`) | Báo "Ngày thành lập không được sau ngày hiện tại"; không tạo đơn vị. | `TC_UC1.8_12` (mục b) |
| TC_UC1.8_13 | Email sai định dạng | Email: `luat.tlu.edu.vn` | Báo "Email không hợp lệ"; không tạo đơn vị. | `TC_UC1.8_13` (mục b) |
| TC_UC1.8_14 | Số điện thoại có ký tự không phải số | SĐT: `0243-852202` | Báo "Số điện thoại chỉ được nhập số"; không tạo đơn vị. | `TC_UC1.8_14` (mục b) |
| TC_UC1.8_15 | Mã đã tồn tại | Mã: `CNTT` (Tên giữ `Khoa Kinh tế` của dữ liệu chuẩn) | Báo "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; quay lại biểu mẫu, không tạo đơn vị. | `TC_UC1.8_15` (mục b) |
| TC_UC1.8_16 | Hủy ở hộp xác nhận | Dữ liệu chuẩn | Quay lại cây tổ chức; không có đơn vị `KT`. | `TC_UC1.8_16` (mục b) |
| TC_UC1.8_17 | Tạo thành công – giá trị danh nghĩa | Tên: `B×128`, Mã: `TT-DAO-TAO-QUOC-TE-HN-001` (25 ký tự), các trường khác như dữ liệu chuẩn | Báo "Thêm mới đơn vị thành công"; đơn vị "Đang hoạt động" hiện dưới `Trường Đại học Thủy Lợi`; Tên, Mã lưu đủ độ dài; ghi lịch sử thay đổi. | `TC_UC1.8_17` (mục b) |
| TC_UC1.8_18 | Tên 1 ký tự (min) | Tên: `Q`, Mã: `TT-DAO-TAO-QUOC-TE-HN-002` | Như TC_UC1.8_17. | `TC_UC1.8_18` (mục b) |
| TC_UC1.8_19 | Tên 2 ký tự (min+) | Tên: `QT`, Mã: `TT-DAO-TAO-QUOC-TE-HN-003` | Như TC_UC1.8_17. | `TC_UC1.8_19` (mục b) |
| TC_UC1.8_20 | Tên 254 ký tự (max-) | Tên: `B×254`, Mã: `TT-DAO-TAO-QUOC-TE-HN-004` | Như TC_UC1.8_17. | `TC_UC1.8_20` (mục b) |
| TC_UC1.8_21 | Tên 255 ký tự (max) | Tên: `B×255`, Mã: `TT-DAO-TAO-QUOC-TE-HN-005` | Như TC_UC1.8_17. | `TC_UC1.8_21` (mục b) |
| TC_UC1.8_22 | Mã 1 ký tự (min) | Tên: `B×128`, Mã: `Q` | Như TC_UC1.8_17. | `TC_UC1.8_22` (mục b) |
| TC_UC1.8_23 | Mã 2 ký tự (min+) | Tên: `B×128`, Mã: `QT` | Như TC_UC1.8_17. | `TC_UC1.8_23` (mục b) |
| TC_UC1.8_24 | Mã 49 ký tự (max-) | Tên: `B×128`, Mã: `M×49` | Như TC_UC1.8_17. | `TC_UC1.8_24` (mục b) |
| TC_UC1.8_25 | Mã 50 ký tự (max) | Tên: `B×128`, Mã: `M×50` | Như TC_UC1.8_17. | `TC_UC1.8_25` (mục b) |
| TC_UC1.8_26 | Ngày thành lập hôm qua (max-) | Tên: `B×128`, Mã: `TT-DAO-TAO-QUOC-TE-HN-006`, Ngày thành lập: `24/10/2026` (Loại `Khoa` và các trường khác như dữ liệu chuẩn) | Như TC_UC1.8_17. | `TC_UC1.8_26` (mục b) |
| TC_UC1.8_27 | Ngày thành lập hôm nay (max) | Tên: `B×128`, Mã: `TT-DAO-TAO-QUOC-TE-HN-007`, Ngày thành lập: `25/10/2026` (Loại `Khoa` và các trường khác như dữ liệu chuẩn) | Như TC_UC1.8_17. | `TC_UC1.8_27` (mục b) |
| TC_UC1.8_28 | Chỉ nhập trường bắt buộc, đánh dấu đơn vị nút | Tên: `Phòng thí nghiệm Mạng`, Mã: `PTN-MANG`, Loại: `Phòng thí nghiệm`, Đơn vị nút: Có | Lưu thành công; đơn vị hiện dưới `Khoa CNTT`, được đánh dấu đơn vị nút (về sau nút "Thêm mới đơn vị" của đơn vị này bị vô hiệu hóa). | `TC_UC1.8_28` (mục b) |
| TC_UC1.8_29 | Tên chỉ gồm khoảng trắng | Tên: `   ` (3 khoảng trắng) | Báo "Tên đơn vị không được để trống"; đánh dấu trường Tên; không tạo đơn vị. | `TC_UC1.8_29` (mục b) |
| TC_UC1.8_30 | Tên có khoảng trắng đầu/cuối được bỏ | Tên: `"  Q  "` (2 khoảng trắng + `Q` + 2 khoảng trắng), Mã: `TT-DAO-TAO-QUOC-TE-HN-008` | Như TC_UC1.8_17; Tên được lưu là `Q` (không còn khoảng trắng đầu/cuối). | `TC_UC1.8_30` (mục b) |
| TC_UC1.8_31 | Mã trùng với đơn vị đã giải thể | Mã: `TTTH` (mã của `Trung tâm Tin học`, đã giải thể) | Báo "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; quay lại biểu mẫu, không tạo đơn vị. | `TC_UC1.8_31` (mục b) |
| TC_UC1.8_32 | Ngày thành lập sai định dạng | Ngày thành lập: `2020-02-01` | Báo "Ngày thành lập không hợp lệ"; không tạo đơn vị. | `TC_UC1.8_32` (mục b) |
| TC_UC1.8_33 | Ngày thành lập 29/02 năm không nhuận | Ngày thành lập: `29/02/2023` | Báo "Ngày thành lập không hợp lệ"; không tạo đơn vị. | `TC_UC1.8_33` (mục b) |
| TC_UC1.8_34 | Ngày thành lập 29/02 năm nhuận | Tên: `B×128`, Mã: `TT-DAO-TAO-QUOC-TE-HN-009`, Ngày thành lập: `29/02/2024` | Như TC_UC1.8_17; Ngày thành lập lưu `29/02/2024`. | `TC_UC1.8_34` (mục b) |
| TC_UC1.8_35 | Email có hai dấu `@` | Email: `kt@@tlu.edu.vn` | Báo "Email không hợp lệ"; không tạo đơn vị. | `TC_UC1.8_35` (mục b) |
| TC_UC1.8_36 | Email không có dấu `.` sau `@` | Email: `kt@tlu` | Báo "Email không hợp lệ"; không tạo đơn vị. | `TC_UC1.8_36` (mục b) |
| TC_UC1.8_37 | Hai trường sai cùng lúc – chỉ báo trường đầu tiên | Tên: *(trống)*, Mã: `kt 01` (các trường khác như dữ liệu chuẩn) | Chỉ báo "Tên đơn vị không được để trống" (trường sai đầu tiên theo RB2); **không** báo lỗi Mã; các giá trị đã nhập (Mã `kt 01`, Loại, Ngày thành lập, Email, SĐT) vẫn được giữ trên biểu mẫu; không tạo đơn vị. | `TC_UC1.8_37` (mục b) |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.8: TẠO MỚI ĐƠN VỊ TỔ CHỨC NHÂN SỰ (Nguyễn Hải Ninh)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.8_01 … TC_UC1.8_37.
import type { Page } from "@playwright/test";
import { sql } from "./support/db";
import { invalidField, expect, expectMessage, expectMessageSoft, isoDate, loginOk, pressButton, test, typeDate } from "./support/fixtures";
import { deleteOrgUnits, orgUnitRow } from "./support/test-data";

const B = (n: number) => "B".repeat(n);
const M = (n: number) => "M".repeat(n);

/** Ngày dạng dd/mm/yyyy, lệch `offset` ngày so với hôm nay (ngày chạy kiểm thử). */
function day(offset: number) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
}

type Data = {
  parent: string;
  name: string;
  code: string;
  type: string | null;
  founded: string;
  email: string;
  phone: string;
  leaf: boolean;
};
/** Dữ liệu chuẩn của bảng ca kiểm thử. */
const STD: Data = {
  parent: "Trường Đại học Thủy Lợi",
  name: "Khoa Kinh tế",
  code: "KT",
  type: "Khoa",
  founded: "01/09/2000",
  email: "kt@tlu.edu.vn",
  phone: "0243852201",
  leaf: false,
};

const MSG = {
  inactiveParent: "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập.",
  leafParent: "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con.",
  nameEmpty: "Tên đơn vị không được để trống",
  nameChars: "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng",
  nameLong: "Tên đơn vị không được vượt quá 255 ký tự",
  codeEmpty: "Mã đơn vị không được để trống",
  codeChars: "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -",
  codeLong: "Mã đơn vị không được vượt quá 50 ký tự",
  typeEmpty: "Vui lòng chọn loại đơn vị",
  dateInvalid: "Ngày thành lập không hợp lệ",
  dateFuture: "Ngày thành lập không được sau ngày hiện tại",
  email: "Email không hợp lệ",
  phone: "Số điện thoại chỉ được nhập số",
  codeExists: "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.",
  success: "Thêm mới đơn vị thành công",
};

/** Mọi mã đơn vị mà các ca có thể tạo ra – xóa trước mỗi ca để CSDL trở về trạng thái có sẵn. */
const CREATED = [
  "KT", "kt 01", M(51), "TT-DAO-TAO-QUOC-TE-HN-001", "TT-DAO-TAO-QUOC-TE-HN-002", "TT-DAO-TAO-QUOC-TE-HN-003",
  "TT-DAO-TAO-QUOC-TE-HN-004", "TT-DAO-TAO-QUOC-TE-HN-005", "TT-DAO-TAO-QUOC-TE-HN-006", "TT-DAO-TAO-QUOC-TE-HN-007",
  "Q", "QT", M(49), M(50), "PTN-MANG", "TT-DAO-TAO-QUOC-TE-HN-008", "TT-DAO-TAO-QUOC-TE-HN-009",
];

const nodeRow = (page: Page, name: string) =>
  page.locator("div.group.rounded-md", { has: page.getByText(name, { exact: true }) });
const addChildBtn = (page: Page, name: string) =>
  nodeRow(page, name).getByRole("button", { name: "Thêm đơn vị con" });
const form = (page: Page) => page.getByRole("dialog", { name: "Thêm đơn vị" });
const confirmDialog = (page: Page) => page.getByRole("alertdialog", { name: "Xác nhận thêm đơn vị" });

/** Bước 1: chọn đơn vị cha trên cây, nhấn "Thêm mới đơn vị" (nút "+" – "Thêm đơn vị con"). */
async function openForm(page: Page, parent: string) {
  await nodeRow(page, parent).hover();
  await addChildBtn(page, parent).click();
}

/** Bước 2: nhập biểu mẫu theo dữ liệu kiểm thử. */
async function fill(page: Page, d: Data) {
  const f = form(page);
  await expect(f).toBeVisible();
  await f.locator('input[name="unitCode"]').fill(d.code);
  await f.locator('input[name="unitName"]').fill(d.name);
  if (d.type) {
    await f.locator('button[role="combobox"]').first().click();
    await page.getByRole("option", { name: d.type, exact: true }).click();
  }
  if (d.founded) await typeDate(f.locator('input[name="foundedOn"]'), d.founded);
  await f.locator('input[name="email"]').fill(d.email);
  await f.locator('input[name="phone"]').fill(d.phone);
  if (d.leaf) await f.getByRole("checkbox").check();
}

/** Bước 4: "Xác nhận" trên hộp xác nhận (tên dài liền có thể đẩy nút ra ngoài màn hình – xem pressButton). */
const confirmSave = (page: Page) => pressButton(confirmDialog(page).getByRole("button", { name: "Xác nhận" }));

/** Bước 3: nhấn "Lưu" (nút "Lưu đơn vị"). */
const save = (page: Page) => form(page).getByRole("button", { name: "Lưu đơn vị" }).click();

test.describe("UC 1.8 – Tạo mới đơn vị tổ chức nhân sự", () => {
  test.beforeEach(async ({ page }) => {
    await deleteOrgUnits(CREATED);
    await sql("update org_units set unit_name = 'Khoa CNTT' where unit_code = 'CNTT'");
    await loginOk(page, "CB001");
    await page.goto("/org-units"); // "Cơ cấu tổ chức"
    await expect(nodeRow(page, STD.parent)).toBeVisible();
  });

  // ---------------------------------------------------------------- R1, R2: đơn vị cha không hợp lệ
  for (const [id, title, parent] of [
    ["TC_UC1.8_01", "Đơn vị cha đã giải thể", "Trung tâm Tin học"],
    ["TC_UC1.8_02", "Đơn vị cha đã sáp nhập", "Phòng Quản trị"],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openForm(page, parent);
      await expectMessage(page, MSG.inactiveParent);
      await expect(form(page), "không mở biểu mẫu").toBeHidden();
    });
  }

  test("TC_UC1.8_03 – Đơn vị cha là đơn vị nút", async ({ page }) => {
    const parent = "Phòng thí nghiệm Phần mềm";
    await nodeRow(page, parent).hover();
    await expect(addChildBtn(page, parent), 'nút "Thêm mới đơn vị" bị vô hiệu hóa').toBeDisabled();
    await addChildBtn(page, parent).locator("..").hover(); // rê chuột vào nút để xem thông báo
    await expectMessage(page, MSG.leafParent);
    await expect(form(page)).toBeHidden();
  });

  // ---------------------------------------------------------------- R3–R8: một trường sai
  const invalid: Array<[string, string, Partial<Data>, string]> = [
    ["TC_UC1.8_04", "Tên để trống", { name: "" }, MSG.nameEmpty],
    ["TC_UC1.8_05", "Tên có ký tự đặc biệt", { name: "Khoa Kinh tế @HN" }, MSG.nameChars],
    ["TC_UC1.8_06", "Tên dài 256 ký tự (max+)", { name: B(256) }, MSG.nameLong],
    ["TC_UC1.8_07", "Mã để trống", { code: "" }, MSG.codeEmpty],
    ["TC_UC1.8_08", "Mã có chữ thường, khoảng trắng", { code: "kt 01" }, MSG.codeChars],
    ["TC_UC1.8_09", "Mã dài 51 ký tự (max+)", { code: M(51) }, MSG.codeLong],
    ["TC_UC1.8_10", "Chưa chọn loại đơn vị", { type: null }, MSG.typeEmpty],
    ["TC_UC1.8_11", "Ngày thành lập không có thật", { founded: "31/02/2020" }, MSG.dateInvalid],
    ["TC_UC1.8_12", "Ngày thành lập sau hôm nay (max+)", { founded: day(+1) }, MSG.dateFuture],
    ["TC_UC1.8_13", "Email sai định dạng", { email: "luat.tlu.edu.vn" }, MSG.email],
    ["TC_UC1.8_14", "Số điện thoại có ký tự không phải số", { phone: "0243-852202" }, MSG.phone],
    ["TC_UC1.8_29", "Tên chỉ gồm khoảng trắng", { name: "   " }, MSG.nameEmpty],
    ["TC_UC1.8_32", "Ngày thành lập sai định dạng", { founded: "2020-02-01" }, MSG.dateInvalid],
    ["TC_UC1.8_33", "Ngày thành lập 29/02 năm không nhuận", { founded: "29/02/2023" }, MSG.dateInvalid],
    ["TC_UC1.8_35", "Email có hai dấu @", { email: "kt@@tlu.edu.vn" }, MSG.email],
    ["TC_UC1.8_36", "Email không có dấu . sau @", { email: "kt@tlu" }, MSG.email],
  ];
  for (const [id, title, change, message] of invalid) {
    test(`${id} – ${title}`, async ({ page }) => {
      const data = { ...STD, ...change };
      await openForm(page, data.parent);
      if (id === "TC_UC1.8_10") {
        // Đặc tả: Loại đơn vị bắt buộc người dùng chọn – ban đầu phải chưa có giá trị
        await expect
          .soft(form(page).locator('button[role="combobox"]').first(), "Loại đơn vị ban đầu chưa được chọn")
          .toHaveText(/Chọn loại đơn vị/);
      }
      await fill(page, data);
      await save(page);
      await expectMessage(page, message);
      if (id === "TC_UC1.8_04" || id === "TC_UC1.8_29") {
        await expect.soft(invalidField(page, 'input[name="unitName"]'), "đánh dấu trường Tên").toHaveCount(1);
      }
      await expect(confirmDialog(page)).toBeHidden();
      await expect(form(page), "giữ biểu mẫu với dữ liệu đã nhập").toBeVisible();
      expect(await orgUnitRow(data.code), "không tạo đơn vị").toBeNull();
    });
  }

  // ---------------------------------------------------------------- R9: mã đã tồn tại
  test("TC_UC1.8_15 – Mã đã tồn tại", async ({ page }) => {
    await openForm(page, STD.parent);
    await fill(page, { ...STD, code: "CNTT" }); // Tên giữ "Khoa Kinh tế" của dữ liệu chuẩn
    await save(page);
    // Theo RB3–RB4: mã trùng được kiểm tra trước khi hỏi xác nhận
    await expect.soft(confirmDialog(page), "báo mã trùng trước khi hỏi xác nhận").toBeHidden();
    if (await confirmDialog(page).isVisible()) {
      await confirmDialog(page).getByRole("button", { name: "Xác nhận" }).click();
    }
    await expectMessage(page, MSG.codeExists);
    await expect(form(page), "quay lại biểu mẫu").toBeVisible();
    const units = await sql("select unit_name from org_units where unit_code = 'CNTT'");
    expect(units, "không tạo đơn vị").toEqual([{ unit_name: "Khoa CNTT" }]);
  });

  // ---------------------------------------------------------------- R10: hủy ở hộp xác nhận
  test("TC_UC1.8_16 – Hủy ở hộp xác nhận", async ({ page }) => {
    await openForm(page, STD.parent);
    await fill(page, STD);
    await save(page);
    await expect(confirmDialog(page)).toBeVisible();
    await confirmDialog(page).getByRole("button", { name: "Hủy" }).click(); // bước 4
    await expect(confirmDialog(page)).toBeHidden();
    await expect(form(page), "quay lại cây tổ chức").toBeHidden();
    expect(await orgUnitRow("KT"), "không có đơn vị KT").toBeNull();
  });

  // ---------------------------------------------------------------- R11: tạo thành công
  const ok: Array<[string, string, Partial<Data>]> = [
    ["TC_UC1.8_17", "Tạo thành công – giá trị danh nghĩa", { name: B(128), code: "TT-DAO-TAO-QUOC-TE-HN-001" }],
    ["TC_UC1.8_18", "Tên 1 ký tự (min)", { name: "Q", code: "TT-DAO-TAO-QUOC-TE-HN-002" }],
    ["TC_UC1.8_19", "Tên 2 ký tự (min+)", { name: "QT", code: "TT-DAO-TAO-QUOC-TE-HN-003" }],
    ["TC_UC1.8_20", "Tên 254 ký tự (max-)", { name: B(254), code: "TT-DAO-TAO-QUOC-TE-HN-004" }],
    ["TC_UC1.8_21", "Tên 255 ký tự (max)", { name: B(255), code: "TT-DAO-TAO-QUOC-TE-HN-005" }],
    ["TC_UC1.8_22", "Mã 1 ký tự (min)", { name: B(128), code: "Q" }],
    ["TC_UC1.8_23", "Mã 2 ký tự (min+)", { name: B(128), code: "QT" }],
    ["TC_UC1.8_24", "Mã 49 ký tự (max-)", { name: B(128), code: M(49) }],
    ["TC_UC1.8_25", "Mã 50 ký tự (max)", { name: B(128), code: M(50) }],
    ["TC_UC1.8_26", "Ngày thành lập hôm qua (max-)", { name: B(128), code: "TT-DAO-TAO-QUOC-TE-HN-006", founded: day(-1) }],
    ["TC_UC1.8_27", "Ngày thành lập hôm nay (max)", { name: B(128), code: "TT-DAO-TAO-QUOC-TE-HN-007", founded: day(0) }],
    [
      "TC_UC1.8_28",
      "Chỉ nhập trường bắt buộc, đánh dấu đơn vị nút",
      { parent: "Khoa CNTT", name: "Phòng thí nghiệm Mạng", code: "PTN-MANG", type: "Phòng thí nghiệm", founded: "", email: "", phone: "", leaf: true },
    ],    ["TC_UC1.8_30", "Tên có khoảng trắng đầu/cuối được bỏ", { name: "  Q  ", code: "TT-DAO-TAO-QUOC-TE-HN-008" }],
    ["TC_UC1.8_34", "Ngày thành lập 29/02 năm nhuận", { name: B(128), code: "TT-DAO-TAO-QUOC-TE-HN-009", founded: "29/02/2024" }],
  ];
  for (const [id, title, change] of ok) {
    test(`${id} – ${title}`, async ({ page }) => {
      const data = { ...STD, ...change };
      expect(data.code.length).toBeGreaterThan(0);
      await openForm(page, data.parent);
      await fill(page, data);
      await save(page);
      await expect(confirmDialog(page)).toBeVisible();
      await confirmSave(page); // bước 4: xác nhận lưu
      // TC_UC1.8_28 chỉ ghi "Lưu thành công" (không trích nguyên văn) → kiểm tra có báo thành công
      await expectMessageSoft(page, id === "TC_UC1.8_28" ? "thành công" : MSG.success);
      await expect(form(page)).toBeHidden();

      // Đơn vị "Đang hoạt động" hiện dưới đơn vị cha; Tên, Mã lưu đủ độ dài; ghi lịch sử
      const row = await orgUnitRow(data.code);
      expect(row, "đã thêm bản ghi đơn vị").not.toBeNull();
      expect(row.parent_code).toBe(data.parent === STD.parent ? "TRUONG" : "CNTT");
      expect(row.status).toBe("active");
      expect(row.unit_name, "Tên lưu đủ, bỏ khoảng trắng đầu/cuối").toBe(data.name.trim());
      expect(row.unit_code).toBe(data.code);
      expect(row.founded_on).toBe(data.founded ? isoDate(data.founded) : null);
      expect(row.is_leaf_confirmed).toBe(data.leaf);
      expect(row.history, "ghi lịch sử thay đổi").toBeGreaterThanOrEqual(1);
      await expect(nodeRow(page, data.name.trim()).first()).toBeVisible();
      if (data.leaf) {
        // Về sau nút "Thêm mới đơn vị" của đơn vị này bị vô hiệu hóa
        await expect(addChildBtn(page, data.name)).toBeDisabled();
      }
    });
  }

  // ---------------------------------------------------------------- R9: mã trùng đơn vị đã giải thể
  test("TC_UC1.8_31 – Mã trùng với đơn vị đã giải thể", async ({ page }) => {
    await openForm(page, STD.parent);
    await fill(page, { ...STD, code: "TTTH" });
    await save(page);
    await expect.soft(confirmDialog(page), "báo mã trùng trước khi hỏi xác nhận").toBeHidden();
    if (await confirmDialog(page).isVisible()) {
      await confirmDialog(page).getByRole("button", { name: "Xác nhận" }).click();
    }
    await expectMessage(page, MSG.codeExists);
    await expect(form(page), "quay lại biểu mẫu").toBeVisible();
    const units = await sql("select unit_name, status from org_units where unit_code = 'TTTH'");
    expect(units, "không tạo đơn vị").toEqual([{ unit_name: "Trung tâm Tin học", status: "dissolved" }]);
  });

  // ---------------------------------------------------------------- RB2: nhiều trường sai – chỉ báo trường đầu tiên
  test("TC_UC1.8_37 – Hai trường sai cùng lúc – chỉ báo trường đầu tiên", async ({ page }) => {
    const data = { ...STD, name: "", code: "kt 01" };
    await openForm(page, data.parent);
    await fill(page, data);
    await save(page);
    await expectMessage(page, MSG.nameEmpty);
    await expect(page.getByText(MSG.codeChars), "không báo lỗi Mã").toHaveCount(0);
    const f = form(page);
    await expect(f, "giữ biểu mẫu").toBeVisible();
    await expect(f.locator('input[name="unitCode"]')).toHaveValue("kt 01");
    await expect(f.locator('button[role="combobox"]').first()).toHaveText(new RegExp(STD.type!));
    await expect(f.locator('input[name="foundedOn"]')).toHaveValue(isoDate(STD.founded));
    await expect(f.locator('input[name="email"]')).toHaveValue(STD.email);
    await expect(f.locator('input[name="phone"]')).toHaveValue(STD.phone);
    expect(await orgUnitRow("kt 01"), "không tạo đơn vị").toBeNull();
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.8_01 | Đạt | 3.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.8_02 | Đạt | 3.1 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.8_03 | Đạt | 3.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.8_04 | Đạt | 4.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.8_05 | Không đạt | 12.0 | Không thấy thông báo "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_06 | Đạt | 4.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.8_07 | Đạt | 5.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.8_08 | Không đạt | 12.4 | Không thấy thông báo "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_09 | Đạt | 5.1 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.8_10 | Không đạt | 19.1 | Loại đơn vị ban đầu chưa được chọn (Expected pattern: /Chọn loại đơn vị/; Received string:  "Khoa") • Không thấy thông báo "Vui lòng chọn loại đơn vị". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_11 | Không đạt | 12.3 | Không thấy thông báo "Ngày thành lập không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.8_12 | Không đạt | 12.0 | Không thấy thông báo "Ngày thành lập không được sau ngày hiện tại". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_13 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.8_14 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.8_15 | Không đạt | 12.4 | báo mã trùng trước khi hỏi xác nhận (Expected: hidden; Received: visible) |
| TC_UC1.8_16 | Không đạt | 12.2 | quay lại cây tổ chức (Expected: hidden; Received: visible) |
| TC_UC1.8_17 | Không đạt | 12.7 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_18 | Không đạt | 12.4 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_19 | Không đạt | 12.2 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_20 | Không đạt | 12.5 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_21 | Không đạt | 12.5 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_22 | Không đạt | 12.4 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_23 | Không đạt | 12.3 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_24 | Không đạt | 12.3 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_25 | Không đạt | 12.4 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_26 | Không đạt | 12.5 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_27 | Không đạt | 12.5 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_28 | Đạt | 4.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.8_29 | Không đạt | 11.9 | Không thấy thông báo "Tên đơn vị không được để trống". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_30 | Không đạt | 12.2 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) • Tên lưu đủ, bỏ khoảng trắng đầu/cuối (Expected: "Q"; Received: "  Q  ") |
| TC_UC1.8_31 | Không đạt | 12.6 | báo mã trùng trước khi hỏi xác nhận (Expected: hidden; Received: visible) |
| TC_UC1.8_32 | Không đạt | 11.8 | Không thấy thông báo "Ngày thành lập không hợp lệ". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_33 | Không đạt | 12.2 | Không thấy thông báo "Ngày thành lập không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.8_34 | Không đạt | 12.5 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_35 | Đạt | 4.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.8_36 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.8_37 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |

**d) Các ca không đạt – đối chiếu mong đợi và thực tế** (24 ca)

| Mã ca | Kết quả mong đợi (bảng hộp đen) | Kết quả thực tế (hệ thống) |
| :--- | :--- | :--- |
| TC_UC1.8_05 | Báo "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng"; không tạo đơn vị. | Không thấy thông báo "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_08 | Báo "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -"; không tạo đơn vị. | Không thấy thông báo "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_10 | Báo "Vui lòng chọn loại đơn vị"; không tạo đơn vị. | Loại đơn vị ban đầu chưa được chọn (Expected pattern: /Chọn loại đơn vị/; Received string:  "Khoa") • Không thấy thông báo "Vui lòng chọn loại đơn vị". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_11 | Báo "Ngày thành lập không hợp lệ"; không tạo đơn vị. | Không thấy thông báo "Ngày thành lập không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.8_12 | Báo "Ngày thành lập không được sau ngày hiện tại"; không tạo đơn vị. | Không thấy thông báo "Ngày thành lập không được sau ngày hiện tại". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_15 | Báo "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; quay lại biểu mẫu, không tạo đơn vị. | báo mã trùng trước khi hỏi xác nhận (Expected: hidden; Received: visible) |
| TC_UC1.8_16 | Quay lại cây tổ chức; không có đơn vị `KT`. | quay lại cây tổ chức (Expected: hidden; Received: visible) |
| TC_UC1.8_17 | Báo "Thêm mới đơn vị thành công"; đơn vị "Đang hoạt động" hiện dưới `Trường Đại học Thủy Lợi`; Tên, Mã lưu đủ độ dài; ghi lịch sử thay đổi. | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_18 | Như TC_UC1.8_17. | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_19 | Như TC_UC1.8_17. | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_20 | Như TC_UC1.8_17. | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_21 | Như TC_UC1.8_17. | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_22 | Như TC_UC1.8_17. | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_23 | Như TC_UC1.8_17. | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_24 | Như TC_UC1.8_17. | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_25 | Như TC_UC1.8_17. | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_26 | Như TC_UC1.8_17. | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_27 | Như TC_UC1.8_17. | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_29 | Báo "Tên đơn vị không được để trống"; đánh dấu trường Tên; không tạo đơn vị. | Không thấy thông báo "Tên đơn vị không được để trống". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_30 | Như TC_UC1.8_17; Tên được lưu là `Q` (không còn khoảng trắng đầu/cuối). | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) • Tên lưu đủ, bỏ khoảng trắng đầu/cuối (Expected: "Q"; Received: "  Q  ") |
| TC_UC1.8_31 | Báo "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; quay lại biểu mẫu, không tạo đơn vị. | báo mã trùng trước khi hỏi xác nhận (Expected: hidden; Received: visible) |
| TC_UC1.8_32 | Báo "Ngày thành lập không hợp lệ"; không tạo đơn vị. | Không thấy thông báo "Ngày thành lập không hợp lệ". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_33 | Báo "Ngày thành lập không hợp lệ"; không tạo đơn vị. | Không thấy thông báo "Ngày thành lập không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.8_34 | Như TC_UC1.8_17; Ngày thành lập lưu `29/02/2024`. | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✓  410 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_01 – Đơn vị cha đã giải thể (3.3s)
  ✓  411 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_02 – Đơn vị cha đã sáp nhập (3.1s)
  ✓  412 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_03 – Đơn vị cha là đơn vị nút (3.3s)
  ✓  413 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_04 – Tên để trống (4.5s)
  ✘  414 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_05 – Tên có ký tự đặc biệt (12.0s)
  ✓  415 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_06 – Tên dài 256 ký tự (max+) (4.9s)
  ✓  416 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_07 – Mã để trống (5.0s)
  ✘  417 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_08 – Mã có chữ thường, khoảng trắng (12.4s)
  ✓  418 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_09 – Mã dài 51 ký tự (max+) (5.1s)
  ✘  419 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_10 – Chưa chọn loại đơn vị (19.1s)
  ✘  420 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_11 – Ngày thành lập không có thật (12.3s)
  ✘  421 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_12 – Ngày thành lập sau hôm nay (max+) (12.0s)
  ✓  422 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_13 – Email sai định dạng (4.8s)
  ✓  423 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_14 – Số điện thoại có ký tự không phải số (4.7s)
  ✘  424 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_29 – Tên chỉ gồm khoảng trắng (11.9s)
  ✘  425 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_32 – Ngày thành lập sai định dạng (11.8s)
  ✘  426 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_33 – Ngày thành lập 29/02 năm không nhuận (12.2s)
  ✓  427 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_35 – Email có hai dấu @ (4.9s)
  ✓  428 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_36 – Email không có dấu . sau @ (4.8s)
  ✘  429 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_15 – Mã đã tồn tại (12.4s)
  ✘  430 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_16 – Hủy ở hộp xác nhận (12.2s)
  ✘  431 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_17 – Tạo thành công – giá trị danh nghĩa (12.7s)
  ✘  432 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_18 – Tên 1 ký tự (min) (12.4s)
  ✘  433 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_19 – Tên 2 ký tự (min+) (12.2s)
  ✘  434 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_20 – Tên 254 ký tự (max-) (12.5s)
  ✘  435 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_21 – Tên 255 ký tự (max) (12.5s)
  ✘  436 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_22 – Mã 1 ký tự (min) (12.4s)
  ✘  437 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_23 – Mã 2 ký tự (min+) (12.3s)
  ✘  438 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_24 – Mã 49 ký tự (max-) (12.3s)
  ✘  439 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_25 – Mã 50 ký tự (max) (12.4s)
  ✘  440 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_26 – Ngày thành lập hôm qua (max-) (12.5s)
  ✘  441 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_27 – Ngày thành lập hôm nay (max) (12.5s)
  ✓  442 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_28 – Chỉ nhập trường bắt buộc, đánh dấu đơn vị nút (4.6s)
  ✘  443 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_30 – Tên có khoảng trắng đầu/cuối được bỏ (12.2s)
  ✘  444 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_34 – Ngày thành lập 29/02 năm nhuận (12.5s)
  ✘  445 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_31 – Mã trùng với đơn vị đã giải thể (12.6s)
  ✓  446 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_37 – Hai trường sai cùng lúc – chỉ báo trường đầu tiên (4.8s)
```

**Nhận xét – lỗi phát hiện**

- **Không kiểm tra loại ký tự:** Tên có `@` (TC_UC1.8_05) và Mã có chữ thường, khoảng trắng (TC_UC1.8_08) được chấp nhận, đi thẳng tới hộp xác nhận.
- **TC_UC1.8_10:** Loại đơn vị mặc định là "Khoa", người dùng không thể để trống nên không bao giờ có "Vui lòng chọn loại đơn vị".
- **Ngày thành lập:** ngày không có thật bị chính ô chọn ngày của trình duyệt chặn (thông báo tiếng Anh); ngày sau hôm nay được chấp nhận (không có ràng buộc `≤ hôm nay`).
- **TC_UC1.8_15:** mã trùng chỉ được báo sau khi người dùng đã xác nhận lưu, trong khi quy tắc RB3–RB4 của đặc tả yêu cầu kiểm tra mã trùng *trước* khi hỏi xác nhận (ý này lấy từ quy tắc nghiệp vụ, cột Kết quả mong đợi của ca chỉ ghi thông báo); thông báo và dữ liệu đúng.
- **TC_UC1.8_16:** chọn "Hủy" ở hộp xác nhận chỉ đóng hộp xác nhận, biểu mẫu vẫn mở – không "quay lại cây tổ chức".
- **Các ca thành công (TC_UC1.8_17 – 27):** dữ liệu lưu đúng hết (đơn vị "Đang hoạt động", đúng đơn vị cha, Tên / Mã đủ độ dài biên, ngày thành lập, lịch sử) nhưng thông báo là "Thêm đơn vị thành công" thay cho "Thêm mới đơn vị thành công". TC_UC1.8_28 (đặc tả chỉ ghi "Lưu thành công") đạt.
- Ghi chú giao diện: với Tên dài liền không dấu cách (B×128 trở lên) hộp xác nhận bị kéo rộng, nút "Xác nhận" nằm ngoài màn hình; kịch bản chọn nút bằng bàn phím.
- **Ca bổ sung (TC_UC1.8_29–37):** Tên chỉ gồm khoảng trắng được chấp nhận, không báo lỗi (TC_29); tên `"  Q  "` được lưu nguyên khoảng trắng (TC_30); mã trùng đơn vị đã giải thể (`TTTH`) chỉ báo sau bước xác nhận (TC_31); ngày `2020-02-01` và `29/02/2023` không có thông báo "Ngày thành lập không hợp lệ" (TC_32, 33). TC_34 lưu đúng 29/02/2024, chỉ sai câu thông báo thành công. Email `kt@@tlu.edu.vn`, `kt@tlu` bị chặn đúng; TC_37 chỉ báo lỗi Tên, giữ dữ liệu đã nhập (đạt).

### Giải thể đơn vị tổ chức nhân sự (UC 1.10)

#### Đặc tả chức năng

**a) Mục đích và phạm vi**

- *Mục đích:* thực hiện quyết định giải thể một đơn vị trong cây cơ cấu tổ chức: đơn vị ngừng hoạt động vĩnh viễn (trạng thái "Giải thể"); nhân sự của đơn vị bị chấm dứt hợp đồng và chuyển sang chờ xét bố trí lại; đơn vị con trực thuộc được giải thể theo hoặc chuyển sang đơn vị cha khác để cây tổ chức không còn nhánh "mồ côi".
- *Người dùng:* Quản trị viên, Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần giải thể **một** đơn vị đang hoạt động; phương án xử lý đơn vị con áp dụng chung cho **tất cả** đơn vị con trực thuộc. Không xóa bản ghi đơn vị, chỉ đổi trạng thái.
- *Cách dùng:* chọn đơn vị trên cây → chọn "Giải thể đơn vị" → hệ thống hiện biểu mẫu kèm cảnh báo danh sách đơn vị con (nếu có) → nhập thông tin quyết định, chọn phương án xử lý đơn vị con → nhấn "Lưu xác nhận" (hoặc nhấn "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Đơn vị cần giải thể | Chọn trên cây tổ chức | Có | Một đơn vị đã có trên cây | – | Trạng thái "Đang hoạt động" (không "Giải thể", không "Sáp nhập"); không còn nhân sự giữ chức vụ quản lý tại đơn vị (với Tùy chọn A tính cả các đơn vị con bị giải thể theo) | Không hoạt động: chức năng "Giải thể đơn vị" bị vô hiệu hóa, "Đơn vị này không còn hoạt động"; còn chức vụ quản lý: "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." |
| X2 | Ngày hiệu lực (ngày giải thể) | Ngày `dd/mm/yyyy` | Có | Đúng định dạng `dd/mm/yyyy` (chỉ chữ số và dấu `/`) | Ngày có thật trên lịch: `1 ≤ ngày ≤ số ngày của tháng` (tháng 02/2026: `1 ≤ ngày ≤ 28`) | – | Trống: "Ngày hiệu lực không được để trống"; sai định dạng hoặc ngày không có thật: "Ngày hiệu lực không hợp lệ" |
| X3 | Số quyết định | Chuỗi ký tự | Có | Chỉ gồm chữ cái (kể cả chữ có dấu như `Đ`), chữ số, dấu `/` và dấu `-` *(giả định)*; khoảng trắng đầu/cuối bị bỏ | `1 ≤ độ dài ≤ 50` ký tự (sau khi bỏ khoảng trắng đầu/cuối) | – | Trống: "Số quyết định không được để trống"; ký tự khác: "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" *(giả định)*; quá dài: "Số quyết định không được vượt quá 50 ký tự" |
| X4 | Ngày quyết định | Ngày `dd/mm/yyyy` | Có | Như X2 | Như X2 (tháng 01/2026: `1 ≤ ngày ≤ 31`) | – | Trống: "Ngày quyết định không được để trống"; sai định dạng hoặc ngày không có thật: "Ngày quyết định không hợp lệ" |
| X5 | File quyết định | Tải tệp lên | Có | Đã đính kèm một tệp quyết định | – | – | "Vui lòng đính kèm file quyết định" |
| X6 | Lý do | Danh sách chọn | Có | Một trong 3 giá trị: Giải thể, Tái cơ cấu, Khác | – | – | "Vui lòng chọn lý do giải thể" |
| X7 | Phương án xử lý đơn vị con | Nút chọn một trong hai | Chỉ khi đơn vị có đơn vị con đang hoạt động | Tùy chọn A: giải thể toàn bộ đơn vị con; Tùy chọn B: điều chuyển đơn vị con sang đơn vị cha mới. Mặc định Tùy chọn B *(giả định)* | – | Đơn vị không có đơn vị con: không hiện trường này | – |
| X8 | Đơn vị cha mới | Danh sách chọn | Chỉ khi chọn Tùy chọn B | Một đơn vị "Đang hoạt động", không phải đơn vị nút, không phải chính đơn vị cần giải thể hoặc đơn vị trực thuộc của nó; danh sách chỉ liệt kê các đơn vị thỏa điều kiện này *(giả định)* | – | – | Trống: "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."; đơn vị không thỏa điều kiện: không có trong danh sách chọn |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 → toàn bộ biểu mẫu | Trạng thái đơn vị được kiểm tra **ngay khi chọn đơn vị**; đơn vị đã "Giải thể" / "Sáp nhập" thì chức năng bị vô hiệu hóa, biểu mẫu không mở, các trường còn lại không được kiểm tra. |
| RB2 | Nút "Hủy" | Trước khi nhấn "Lưu xác nhận", người dùng nhấn "Hủy" thì quay về sơ đồ cơ cấu tổ chức, không kiểm tra trường nào, không thay đổi dữ liệu. |
| RB3 | X2 → X8 | Khi nhấn "Lưu xác nhận", hệ thống kiểm tra lần lượt X2, X3, X4, X5, X6 rồi đến phương án đơn vị con (X7, X8) và báo lỗi ở **trường sai đầu tiên** *(giả định)*; dữ liệu đã nhập được giữ lại. |
| RB4 | X7 ↔ X8 | Chọn Tùy chọn B thì bắt buộc chọn X8. Chọn Tùy chọn A thì hệ thống giải thể lần lượt từng đơn vị con trước (mỗi đơn vị con đi qua cùng xử lý giải thể), nên khi giải thể đơn vị cha thì đơn vị cha không còn đơn vị con đang hoạt động *(giả định)*. |
| RB5 | X1 (chức vụ quản lý) ↔ CSDL | Chỉ khi mọi trường hợp lệ, hệ thống mới tra CSDL xem đơn vị (và với Tùy chọn A, các đơn vị con) còn nhân sự giữ chức vụ quản lý không. |
| RB6 | X4 ↔ X2 | Đặc tả không quy định thứ tự giữa hai ngày. *Giả định:* hệ thống **không** kiểm tra thứ tự này, nên không thiết kế ca "Ngày quyết định > Ngày hiệu lực" (chưa có thông báo lỗi trong đặc tả để làm kết quả mong đợi); dữ liệu kiểm thử luôn giữ `Ngày quyết định ≤ Ngày hiệu lực` (Ngày quyết định lấy trong tháng 01/2026, Ngày hiệu lực trong tháng 02/2026) để kết quả không phụ thuộc giả định này. Nếu đặc tả bổ sung ràng buộc thì thêm một luật và một ca vi phạm (ví dụ Ngày QĐ `15/02/2026`, Ngày hiệu lực `14/02/2026`). |
| RB7 | Xử lý phía máy chủ (hàm `dissolveOrgUnit`) | Máy chủ kiểm tra lại theo cùng thứ tự RB1 → RB3 → RB4: đơn vị không tồn tại → "Không tìm thấy đơn vị tổ chức" (chỉ xảy ra khi gọi trực tiếp API với mã đơn vị sai, giao diện không tạo ra được); đơn vị không "Đang hoạt động" → "Đơn vị này không còn hoạt động"; thiếu Số quyết định hoặc Ngày hiệu lực → "Vui lòng nhập số và ngày hiệu lực của quyết định"; còn đơn vị con đang hoạt động mà không có đơn vị cha mới → "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc"; thành công trả về "Giải thể đơn vị thành công" (thông báo của máy chủ, kiểm tra ở kiểm thử đơn vị); giao diện hiển thị cho người dùng thông báo **"Giải thể thành công"** – đây là thông báo dùng thống nhất ở bảng d, bảng quyết định và mọi ca kiểm thử hộp đen bên dưới. Hàm `dissolveOrgUnit` chỉ chuyển đơn vị con và đổi trạng thái đơn vị; các cập nhật nhân sự ở bảng d (hợp đồng → "Hết hiệu lực", trạng thái hợp đồng → "Chưa hợp đồng", trạng thái làm việc → "Đang chờ xét", xóa liên kết đơn vị công tác) và kiểm tra chức vụ quản lý (RB5) do hàm khác của phân hệ Hồ sơ nhân sự đảm nhận trong cùng lần lưu (RB8), nằm ngoài đơn vị kiểm thử `dissolveOrgUnit` *(giả định)*. |
| RB8 | Đơn vị ↔ nhân sự, hợp đồng, đơn vị con | Khi giải thể thành công, đơn vị, đơn vị con, hợp đồng và hồ sơ nhân sự được cập nhật trong cùng một lần lưu; lỗi giữa chừng thì không thay đổi gì *(giả định)*. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Mọi trường hợp lệ, không còn chức vụ quản lý, nhấn "Lưu xác nhận" | "Giải thể thành công"; đơn vị hiển thị trạng thái "Giải thể" trên cây | Trạng thái đơn vị → "Giải thể"; đơn vị con: Tùy chọn A → "Giải thể", Tùy chọn B → chuyển sang dưới đơn vị cha mới; với nhân sự của đơn vị: hợp đồng đang hiệu lực → "Hết hiệu lực", trạng thái hợp đồng → "Chưa hợp đồng", trạng thái làm việc → "Đang chờ xét", xóa liên kết đơn vị công tác; thêm 1 dòng lịch sử lưu Số QĐ, Ngày QĐ, Ngày hiệu lực |
| Đơn vị đã "Giải thể" / "Sáp nhập" | Chức năng "Giải thể đơn vị" bị vô hiệu hóa, "Đơn vị này không còn hoạt động" | Không thay đổi |
| Nhấn "Hủy" | Quay lại sơ đồ cơ cấu tổ chức | Không thay đổi |
| Một trường X2–X6 sai | Chặn lưu, thông báo lỗi của trường sai đầu tiên (bảng b), đánh dấu trường đó | Không thay đổi |
| Tùy chọn B, chưa chọn đơn vị cha mới | "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể." | Không thay đổi |
| Tìm đơn vị không thỏa điều kiện X8 trong danh sách Đơn vị cha mới | Đơn vị đó không có trong danh sách, không chọn được | Không thay đổi |
| Còn nhân sự giữ chức vụ quản lý | "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." | Không thay đổi |

#### Kiểm thử hộp đen

*Cách làm:* xét lần lượt từng biến X1–X8 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (trạng thái, đã có / chưa có trong CSDL, loại ký tự, để trống…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài / khoảng giá trị; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**. Biên ngày được xét trong một tháng cố định: Ngày hiệu lực trong tháng `02/2026` (năm không nhuận, 28 ngày), Ngày quyết định trong tháng `01/2026` (31 ngày).

*Lưu ý về ngày:* đặc tả UC 1.10 không ràng buộc hai ngày với hôm nay, nên biên ngày là biên "ngày có thật trong tháng" và **không** phụ thuộc ngày chạy; các tháng `01/2026`, `02/2026` chỉ là ví dụ. Nếu hệ thống bổ sung ràng buộc theo hôm nay (ví dụ Ngày hiệu lực ≥ hôm nay), các giá trị biên phải tính theo ngày chạy thực tế (hôm qua / hôm nay / ngày mai) như UC 1.8 và dịch lại khi chạy.

**a) Xét biến X1 – Đơn vị cần giải thể**

*Ràng buộc:* đơn vị đã có trên cây; "Đang hoạt động"; không còn nhân sự giữ chức vụ quản lý.

*Phân vùng tương đương:* gộp ràng buộc về trạng thái với ràng buộc "không còn nhân sự giữ chức vụ quản lý trong CSDL" để các vùng rời nhau – mỗi đơn vị thuộc đúng một vùng. (Đơn vị có hay không có đơn vị con được xét ở X7.)

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | Đơn vị "Đang hoạt động" và không còn nhân sự giữ chức vụ quản lý | Có | `Bộ môn Tin học ứng dụng` | Mở biểu mẫu, cho phép giải thể |
| X1-N1 | Đơn vị đã giải thể | Không | `Trung tâm Tin học` | Chức năng bị vô hiệu hóa, "Đơn vị này không còn hoạt động" |
| X1-N2 | Đơn vị đã sáp nhập | Không | `Phòng Quản trị` | Như X1-N1 |
| X1-N3 | Đơn vị "Đang hoạt động" nhưng còn nhân sự giữ chức vụ quản lý tại chính đơn vị, hoặc (khi chọn Tùy chọn A) tại một đơn vị con bị giải thể theo | Không | `Khoa Lý luận chính trị` (có "Trưởng khoa", không có đơn vị con); `Viện Kỹ thuật biển` + Tùy chọn A (viện không ai giữ chức vụ quản lý, đơn vị con `Bộ môn Công trình biển` có "Trưởng bộ môn") | "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." |

*Giải thích:* X1-N3 lấy hai đại diện vì đặc tả X1 / RB5 có hai nguồn chức vụ quản lý: tại chính đơn vị và (với Tùy chọn A) tại đơn vị con. Đại diện thứ hai chỉ sai khi đi kèm Tùy chọn A; cùng `Viện Kỹ thuật biển` với Tùy chọn B (đơn vị con được chuyển đi, không bị giải thể) là hợp lệ và được dùng làm **ca đối chứng** (TC_UC1.10_40).

*Giá trị biên:* không có – đơn vị là tập không có thứ tự.

*Bảng quyết định của biến X1:*

*Chốt:* biến X1 có **4 vùng** (1 hợp lệ X1-V1; 3 không hợp lệ X1-N1, X1-N2, X1-N3).

- **C1:** Đơn vị "Đang hoạt động" (không thuộc X1-N1, X1-N2). **C2:** Không còn nhân sự giữ chức vụ quản lý (không thuộc X1-N3).
- **A1:** Vô hiệu hóa chức năng, báo "Đơn vị này không còn hoạt động". **A2:** Báo yêu cầu bãi nhiệm chức vụ quản lý. **A3:** Đơn vị hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X1-N1, X1-N2 | X1-N3 (`Khoa Lý luận chính trị`; `Viện Kỹ thuật biển` + Tùy chọn A) | X1-V1 (`Bộ môn Tin học ứng dụng`) |
| Số giá trị | 2 | 2 | 1 |

*Kiểm tra đầy đủ:* R1 = 2, R2 = 1, R3 = 1 → 4 = 2².

*Kết luận biến X1:* **4 vùng** (1 hợp lệ, 3 không hợp lệ); bảng quyết định có 3 luật → **5 giá trị kiểm thử** (4 không hợp lệ, 1 hợp lệ).

**b) Xét biến X2 – Ngày hiệu lực**

*Ràng buộc:* bắt buộc; đúng định dạng `dd/mm/yyyy`; ngày có thật `1 ≤ ngày ≤ số ngày của tháng`.

*Phân vùng tương đương* (theo nội dung):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X2-V1 | Đúng định dạng `dd/mm/yyyy` (chỉ chữ số và dấu `/`) | Có | `14/02/2026` |
| X2-N1 | Để trống | Không | *(trống)* |
| X2-N2 | Sai định dạng (dùng dấu khác `/`, có chữ cái…) | Không | `14-02-2026` |

*Giá trị biên* của phần ngày (khoảng đóng `1..28` trong tháng 02/2026, bước 1 ngày; `nom` = `(1 + 28) / 2 = 14,5`, làm tròn xuống 14), chỉ có nghĩa với dữ liệu thuộc X2-V1:

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `00/02/2026` | `01/02/2026` | `02/02/2026` | `14/02/2026` | `27/02/2026` | `28/02/2026` | `29/02/2026` |

*Bảng quyết định của biến X2:*

- **C1:** Có nhập ngày. **C2:** Đúng định dạng `dd/mm/yyyy`. **C3:** Ngày có thật (`1 ≤ ngày ≤ 28`).
- **A1:** "Ngày hiệu lực không được để trống". **A2:** "Ngày hiệu lực không hợp lệ". **A3:** Ngày hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X2-N1 | X2-N2 | min- = `00/02/2026`, max+ = `29/02/2026` | min, min+, nom, max-, max |
| Số giá trị | 1 | 1 | 2 | 5 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → 8 = 2³.

*Kết luận biến X2:* **3 vùng** (1 hợp lệ X2-V1; 2 không hợp lệ X2-N1, X2-N2); kết hợp với biên, bảng quyết định có 4 luật → **9 giá trị kiểm thử** (4 không hợp lệ, 5 hợp lệ).

**c) Xét biến X3 – Số quyết định**

*Ràng buộc:* bắt buộc; chỉ chữ cái, chữ số, dấu `/`, dấu `-` *(giả định)*; `1 ≤ độ dài ≤ 50` sau khi bỏ khoảng trắng đầu/cuối.

*Phân vùng tương đương* (theo nội dung):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X3-V1 | Chỉ chữ cái, chữ số, `/`, `-` | Có | `1250/QĐ-ĐHTL-TCCB-GT-2026` |
| X3-N1 | Có ký tự khác (`# @ $ %`, khoảng trắng ở giữa…) | Không | `1250/QĐ-ĐHTL#2026`; `1250/QĐ ĐHTL` (khoảng trắng ở giữa) |
| X3-N2 | Không có dữ liệu: để trống hoặc chỉ gồm khoảng trắng | Không | *(trống)*; `   ` (3 khoảng trắng) |

*Giải thích:* mỗi vùng không hợp lệ lấy hai đại diện vì vùng gộp hai trường hợp dễ bị cài đặt khác nhau: khoảng trắng ở giữa chuỗi **không** bị bỏ như khoảng trắng đầu/cuối nên vẫn là ký tự không hợp lệ (X3-N1); chuỗi chỉ gồm khoảng trắng sau khi bỏ đầu/cuối có độ dài 0 nên thuộc "trống" (X3-N2).

*Giá trị biên* của độ dài (khoảng đóng `1..50`, bước 1 ký tự; `nom` = `(1 + 50) / 2 = 25,5`, làm tròn xuống 25), chỉ có nghĩa với dữ liệu thuộc X3-V1. Ký hiệu `X×n` là chuỗi gồm n chữ `X`:

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 0 (trùng X3-N2) | 1: `7` | 2: `75` | 25: `1250/QĐ-ĐHTL-TCCB-GT-2026` | 49: nom + `X×24` | 50: nom + `X×25` | 51: nom + `X×26` |

*Bảng quyết định của biến X3:*

- **C1:** Có dữ liệu (không thuộc X3-N2). **C2:** Chỉ gồm chữ cái, chữ số, `/`, `-` (X3-V1). **C3:** Độ dài ≤ 50.
- **A1:** "Số quyết định không được để trống". **A2:** "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". **A3:** "Số quyết định không được vượt quá 50 ký tự". **A4:** Số quyết định hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X3-N2 (trống; chỉ khoảng trắng) | X3-N1 (`#`; khoảng trắng ở giữa) | max+ = 51 | min = 1, min+ = 2, nom = 25, max- = 49, max = 50 |
| Số giá trị | 2 | 2 | 1 | 5 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X3:* **3 vùng** (1 hợp lệ X3-V1; 2 không hợp lệ X3-N1, X3-N2); kết hợp với biên, bảng quyết định có 4 luật → **10 giá trị kiểm thử** (5 không hợp lệ, 5 hợp lệ).

**d) Xét biến X4 – Ngày quyết định**

*Ràng buộc:* như X2; giá trị kiểm thử lấy trong tháng 01/2026 (31 ngày) để luôn ≤ Ngày hiệu lực (RB6).

*Phân vùng tương đương:* X4-V1 đúng định dạng (`16/01/2026`); X4-N1 để trống; X4-N2 sai định dạng (`16-01-2026`).

*Giá trị biên* của phần ngày (khoảng đóng `1..31`; `nom` = `(1 + 31) / 2` = 16):

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `00/01/2026` | `01/01/2026` | `02/01/2026` | `16/01/2026` | `30/01/2026` | `31/01/2026` | `32/01/2026` |

*Bảng quyết định của biến X4:* giống X2 – **C1** có nhập, **C2** đúng định dạng, **C3** ngày có thật (`1 ≤ ngày ≤ 31`); **A1** "Ngày quyết định không được để trống", **A2** "Ngày quyết định không hợp lệ", **A3** hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X4-N1 | X4-N2 | min- = `00/01/2026`, max+ = `32/01/2026` | min, min+, nom, max-, max |
| Số giá trị | 1 | 1 | 2 | 5 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X4:* **3 vùng** (1 hợp lệ X4-V1; 2 không hợp lệ X4-N1, X4-N2); kết hợp với biên, bảng quyết định có 4 luật → **9 giá trị kiểm thử** (4 không hợp lệ, 5 hợp lệ).

**e) Xét biến X5 – File quyết định**

*Ràng buộc:* bắt buộc đính kèm. *Phân vùng:* X5-V1 đã đính kèm (`QD_1250_GiaiThe.pdf`); X5-N1 chưa đính kèm. *Giá trị biên:* không có.

*Kết luận biến X5:* **2 vùng** (1 hợp lệ, 1 không hợp lệ) → **2 giá trị kiểm thử**.

**f) Xét biến X6 – Lý do**

*Ràng buộc:* bắt buộc chọn một trong 3 giá trị. *Phân vùng:* X6-V1 đã chọn (đại diện `Giải thể`; các ca hợp lệ khác dùng `Tái cơ cấu`, `Khác` để phủ thêm giá trị); X6-N1 chưa chọn. *Giá trị biên:* không có (danh sách không có thứ tự).

*Kết luận biến X6:* **2 vùng** (1 hợp lệ, 1 không hợp lệ) → **2 giá trị kiểm thử**.

**g) Xét biến X7 – Phương án xử lý đơn vị con**

*Ràng buộc:* chỉ có khi đơn vị có đơn vị con đang hoạt động; chọn Tùy chọn A hoặc B (mặc định B).

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi khi giải thể thành công |
| :--- | :--- | :---: | :--- | :--- |
| X7-V1 | Đơn vị không có đơn vị con (trường không hiện) | Có | `Bộ môn Tin học ứng dụng` | Chỉ đơn vị bị giải thể |
| X7-V2 | Có đơn vị con, chọn Tùy chọn A | Có | `Khoa Môi trường` (2 bộ môn trực thuộc), `Tùy chọn A` | Đơn vị và 2 bộ môn đều "Giải thể" |
| X7-V3 | Có đơn vị con, chọn Tùy chọn B (kèm X8 hợp lệ) | Có | `Khoa Môi trường`, `Tùy chọn B` | 2 bộ môn chuyển sang dưới đơn vị cha mới |

Không có vùng không hợp lệ: trường luôn có giá trị mặc định; trường hợp "Tùy chọn B mà không chọn đơn vị cha mới" thuộc biến X8. *Giá trị biên:* không có.

*Kiểm tra giá trị mặc định và điều kiện hiển thị:* đặc tả nêu hai ràng buộc không sinh vùng mới nhưng vẫn phải kiểm tra: (1) X7-V1 – trường **không hiện** khi đơn vị không có đơn vị con (kiểm tra trong TC_UC1.10_22); (2) mặc định là **Tùy chọn B** – TC_UC1.10_41 mở biểu mẫu của `Khoa Môi trường`, không đụng vào X7 và để trống Đơn vị cha mới: nếu mặc định đúng là B thì phải báo lỗi X8 (nếu mặc định là A thì hệ thống sẽ đi tiếp và giải thể cả 2 bộ môn).

*Kết luận biến X7:* **3 vùng** (3 hợp lệ, 0 không hợp lệ) → **3 giá trị kiểm thử**, cộng 1 lần kiểm tra giá trị mặc định (TC_UC1.10_41, tính vào luật R8 của bảng toàn chức năng).

**h) Xét biến X8 – Đơn vị cha mới**

*Ràng buộc:* bắt buộc khi chọn Tùy chọn B; đơn vị đang hoạt động, không phải đơn vị nút, không phải chính đơn vị hoặc đơn vị trực thuộc; danh sách chỉ liệt kê đơn vị thỏa điều kiện.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X8-V1 | Đơn vị đang hoạt động, không phải đơn vị nút, nằm ngoài cây con của đơn vị cần giải thể | Có | `Khoa Kỹ thuật tài nguyên nước` |
| X8-N1 | Để trống | Không | *(trống)* |
| X8-N2 | Đơn vị đã giải thể / sáp nhập | Không | `Trung tâm Tin học` |
| X8-N3 | Đơn vị nút | Không | `Phòng thí nghiệm Phần mềm` |
| X8-N4 | Chính đơn vị cần giải thể hoặc đơn vị trực thuộc của nó | Không | `Khoa Môi trường` (khi giải thể `Khoa Môi trường`) |

*Giá trị biên:* không có (danh sách không có thứ tự).

*Bảng quyết định của biến X8* (chỉ xét khi X7 = Tùy chọn B):

- **C1:** Có chọn đơn vị cha mới. **C2:** Đơn vị định chọn thỏa điều kiện (đang hoạt động, không nút, ngoài cây con).
- **A1:** "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể.". **A2:** Đơn vị không có trong danh sách, không chọn được. **A3:** Đơn vị cha mới hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X8-N1 | X8-N2, X8-N3, X8-N4 | X8-V1 |
| Số giá trị | 1 | 3 | 1 |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2².

*Kết luận biến X8:* **5 vùng** (1 hợp lệ X8-V1; 4 không hợp lệ X8-N1…N4); bảng quyết định có 3 luật → **5 giá trị kiểm thử** (4 không hợp lệ, 1 hợp lệ).

**i) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của bảng quyết định từng biến ở mục a–h); thứ tự điều kiện là thứ tự kiểm tra ở RB1–RB5.

- **C1:** Đơn vị "Đang hoạt động" (X1-C1). **C2:** Người dùng nhấn "Lưu xác nhận", không nhấn "Hủy". **C3:** Ngày hiệu lực hợp lệ (X2-R4). **C4:** Số quyết định hợp lệ (X3-R4). **C5:** Ngày quyết định hợp lệ (X4-R4). **C6:** Đã đính kèm file (X5-V1). **C7:** Đã chọn lý do (X6-V1). **C8:** Phương án đơn vị con hợp lệ (X7-V1, X7-V2, hoặc X7-V3 với X8-R3). **C9:** Không còn nhân sự giữ chức vụ quản lý (X1-C2).
- **A1:** Vô hiệu hóa chức năng, "Đơn vị này không còn hoạt động". **A2:** Quay lại sơ đồ cơ cấu tổ chức, không lưu. **A3:** Báo lỗi Ngày hiệu lực (A1–A2 của X2). **A4:** Báo lỗi Số quyết định (A1–A3 của X3). **A5:** Báo lỗi Ngày quyết định (A1–A2 của X4). **A6:** "Vui lòng đính kèm file quyết định". **A7:** "Vui lòng chọn lý do giải thể". **A8:** Lỗi đơn vị cha mới (A1–A2 của X8). **A9:** "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể.". **A10:** Giải thể thành công (giao diện báo "Giải thể thành công").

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
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 | A7 | A8 | A9 | A10 |
| Giá trị kiểm thử (từ mục a–h) | X1-N1, X1-N2 | dữ liệu hợp lệ | X2-R1, R2, R3; RB3 (hai trường sai) | X3-R1 (×2), R2 (×2), R3 | X4-R1, R2, R3 | X5-N1 | X6-N1 | X8-R1, R2; X7 mặc định | X1-N3 (×2) | các giá trị hợp lệ của X1–X8 |
| Số ca kiểm thử | 2 | 1 | 5 | 5 | 4 | 1 | 1 | 5 | 2 | 16 |

*Kiểm tra đầy đủ:* 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 512 = 2⁹.

*Vì sao một luật có nhiều ca:* số ca của mỗi luật = số giá trị kiểm thử không hợp lệ của biến tương ứng ở mục a–h (mỗi giá trị một ca, chỉ thay một giá trị so với bộ D). Thêm vào đó: R3 có TC_UC1.10_42 cố ý sai **hai** trường để kiểm tra RB3 (chỉ báo trường sai đầu tiên); R8 có TC_UC1.10_41 kiểm tra mặc định Tùy chọn B (mục g).

*Số ca của luật R10 (thành công):* theo quy tắc giá trị biên, mỗi lần chỉ cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: X1 `Bộ môn Tin học ứng dụng` (X1-V1, X7-V1), X2 nom, X3 nom, X4 nom, X5-V1, X6 `Giải thể`.
- X2 chạy qua min, min+, max-, max: **4** ca. X3 chạy qua min, min+, max-, max: **4** ca. X4 chạy qua min, min+, max-, max: **4** ca.
- X7 nhận 2 vùng hợp lệ còn lại: X7-V2 (Tùy chọn A, Lý do `Tái cơ cấu`) và X7-V3 (Tùy chọn B, X8-V1, Lý do `Khác`): **2** ca.
- 1 ca đối chứng của RB5: `Viện Kỹ thuật biển` (đơn vị con có "Trưởng bộ môn") với Tùy chọn B được giải thể, cho thấy chức vụ quản lý ở đơn vị con chỉ chặn khi chọn Tùy chọn A (cặp với TC_UC1.10_39): **1** ca.
- R10 = 1 + 4 + 4 + 4 + 2 + 1 = **16** ca; mọi giá trị hợp lệ của X1–X8 đều xuất hiện ít nhất một lần.

*Kết luận:* bảng quyết định có 10 luật, suy ra **2 + 1 + 5 + 5 + 4 + 1 + 1 + 5 + 2 + 16 = 42 ca kiểm thử** (26 ca không hợp lệ / hủy, 16 ca thành công).

*Ngoài phạm vi hộp đen giao diện:* thông báo máy chủ "Không tìm thấy đơn vị tổ chức" và "Giải thể đơn vị thành công" (RB7) không quan sát được qua giao diện (đơn vị không tồn tại thì không chọn được trên cây; giao diện hiển thị "Giải thể thành công"), nên được kiểm tra ở kiểm thử đơn vị hàm `dissolveOrgUnit`.

**j) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* "bộ D" = Đơn vị `Bộ môn Tin học ứng dụng`, Ngày hiệu lực `14/02/2026`, Số quyết định `1250/QĐ-ĐHTL-TCCB-GT-2026` (25 ký tự), Ngày quyết định `16/01/2026`, File `QD_1250_GiaiThe.pdf`, Lý do `Giải thể`. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với bộ D (riêng TC_UC1.10_42 cố ý thay hai giá trị để kiểm tra RB3). CSDL có sẵn: `Bộ môn Tin học ứng dụng` (đang hoạt động, không có đơn vị con, 2 nhân sự không giữ chức vụ quản lý, hợp đồng "Còn hiệu lực"); `Khoa Môi trường` (đang hoạt động, 2 bộ môn trực thuộc đang hoạt động, không ai giữ chức vụ quản lý); `Khoa Kỹ thuật tài nguyên nước` (đang hoạt động); `Khoa Lý luận chính trị` (đang hoạt động, **không có đơn vị con**, có nhân sự giữ chức vụ "Trưởng khoa"); `Viện Kỹ thuật biển` (đang hoạt động, không ai giữ chức vụ quản lý tại viện, 1 đơn vị con đang hoạt động `Bộ môn Công trình biển` có nhân sự giữ chức vụ "Trưởng bộ môn"); `Trung tâm Tin học` (Giải thể); `Phòng Quản trị` (Sáp nhập); `Phòng thí nghiệm Phần mềm` (đơn vị nút). Trước mỗi ca thành công, CSDL được khôi phục về trạng thái trên. Ký hiệu `X×n` là chuỗi gồm n chữ `X`.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.10_01** | Đơn vị đã giải thể | R1 – X1-N1 | 1. Vào "Cơ cấu tổ chức", chọn đơn vị trên cây.<br>2. Quan sát / nhấn "Giải thể đơn vị". | Đơn vị: `Trung tâm Tin học` (Giải thể) | Chức năng "Giải thể đơn vị" bị vô hiệu hóa; báo "Đơn vị này không còn hoạt động"; không mở biểu mẫu. |
| **TC_UC1.10_02** | Đơn vị đã sáp nhập | R1 – X1-N2 | Như TC_UC1.10_01. | Đơn vị: `Phòng Quản trị` (Sáp nhập) | Như TC_UC1.10_01. |
| **TC_UC1.10_03** | Nhấn "Hủy" trên biểu mẫu | R2 | 1. Chọn `Bộ môn Tin học ứng dụng` → "Giải thể đơn vị".<br>2. Nhập bộ D.<br>3. Nhấn "Hủy". | Bộ D | Quay lại sơ đồ cơ cấu tổ chức; `Bộ môn Tin học ứng dụng` vẫn "Đang hoạt động", nhân sự không đổi. |
| **TC_UC1.10_04** | Ngày hiệu lực để trống | R3 – X2-R1 | 1. Chọn `Bộ môn Tin học ứng dụng` → "Giải thể đơn vị".<br>2. Nhập bộ D, thay trường như cột Dữ liệu.<br>3. Nhấn "Lưu xác nhận". | Ngày hiệu lực: *(trống)* | Báo "Ngày hiệu lực không được để trống"; đánh dấu trường; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_05** | Ngày hiệu lực sai định dạng | R3 – X2-R2 | Như TC_UC1.10_04. | Ngày hiệu lực: `14-02-2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_06** | Ngày hiệu lực ngày 00 (min-) | R3 – X2-R3 | Như TC_UC1.10_04. | Ngày hiệu lực: `00/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_07** | Ngày hiệu lực 29/02/2026 (max+) | R3 – X2-R3 | Như TC_UC1.10_04. | Ngày hiệu lực: `29/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_08** | Số quyết định để trống | R4 – X3-R1 | Như TC_UC1.10_04. | Số quyết định: *(trống)* | Báo "Số quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_09** | Số quyết định có ký tự đặc biệt | R4 – X3-R2 | Như TC_UC1.10_04. | Số quyết định: `1250/QĐ-ĐHTL#2026` | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_10** | Số quyết định 51 ký tự (max+) | R4 – X3-R3 | Như TC_UC1.10_04. | Số quyết định: `1250/QĐ-ĐHTL-TCCB-GT-2026` + `X×26` | Báo "Số quyết định không được vượt quá 50 ký tự"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_11** | Ngày quyết định để trống | R5 – X4-R1 | Như TC_UC1.10_04. | Ngày quyết định: *(trống)* | Báo "Ngày quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_12** | Ngày quyết định sai định dạng | R5 – X4-R2 | Như TC_UC1.10_04. | Ngày quyết định: `16-01-2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_13** | Ngày quyết định ngày 00 (min-) | R5 – X4-R3 | Như TC_UC1.10_04. | Ngày quyết định: `00/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_14** | Ngày quyết định 32/01/2026 (max+) | R5 – X4-R3 | Như TC_UC1.10_04. | Ngày quyết định: `32/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_15** | Chưa đính kèm file quyết định | R6 – X5-N1 | Như TC_UC1.10_04. | File: *(không đính kèm)* | Báo "Vui lòng đính kèm file quyết định"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_16** | Chưa chọn lý do | R7 – X6-N1 | Như TC_UC1.10_04. | Lý do: *(chưa chọn)* | Báo "Vui lòng chọn lý do giải thể"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_17** | Tùy chọn B nhưng chưa chọn đơn vị cha mới | R8 – X8-R1 | 1. Chọn `Khoa Môi trường` → "Giải thể đơn vị"; kiểm tra cảnh báo danh sách 2 bộ môn trực thuộc.<br>2. Nhập bộ D (trừ đơn vị), chọn Tùy chọn B, để trống Đơn vị cha mới.<br>3. Nhấn "Lưu xác nhận". | Đơn vị: `Khoa Môi trường`; Phương án: `Tùy chọn B`; Đơn vị cha mới: *(trống)* | Báo "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."; `Khoa Môi trường` và 2 bộ môn vẫn "Đang hoạt động". |
| **TC_UC1.10_18** | Tìm đơn vị đã giải thể trong danh sách đơn vị cha mới | R8 – X8-R2 (X8-N2) | 1–2. Như TC_UC1.10_17.<br>3. Mở danh sách Đơn vị cha mới, tìm đơn vị như cột Dữ liệu. | Đơn vị: `Khoa Môi trường`, `Tùy chọn B`; tìm: `Trung tâm Tin học` | `Trung tâm Tin học` không có trong danh sách, không chọn được. |
| **TC_UC1.10_19** | Tìm đơn vị nút trong danh sách đơn vị cha mới | R8 – X8-R2 (X8-N3) | Như TC_UC1.10_18. | Tìm: `Phòng thí nghiệm Phần mềm` | `Phòng thí nghiệm Phần mềm` không có trong danh sách, không chọn được. |
| **TC_UC1.10_20** | Tìm chính đơn vị cần giải thể trong danh sách đơn vị cha mới | R8 – X8-R2 (X8-N4) | Như TC_UC1.10_18. | Tìm: `Khoa Môi trường` | `Khoa Môi trường` (và 2 bộ môn trực thuộc) không có trong danh sách, không chọn được. |
| **TC_UC1.10_21** | Đơn vị còn nhân sự giữ chức vụ quản lý | R9 – X1-N3 | 1. Chọn `Khoa Lý luận chính trị` → "Giải thể đơn vị".<br>2. Nhập bộ D (trừ đơn vị), nhấn "Lưu xác nhận". | Đơn vị: `Khoa Lý luận chính trị` (có "Trưởng khoa") | Báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể."; đơn vị và nhân sự không đổi. |
| **TC_UC1.10_22** | Giải thể thành công – giá trị danh nghĩa | R10 – nom | 1. Chọn `Bộ môn Tin học ứng dụng` → "Giải thể đơn vị".<br>2. Nhập bộ D.<br>3. Nhấn "Lưu xác nhận". | Bộ D | Biểu mẫu **không hiện** trường "Phương án xử lý đơn vị con" (X7-V1, đơn vị không có đơn vị con); báo "Giải thể thành công"; `Bộ môn Tin học ứng dụng` "Giải thể"; 2 nhân sự: hợp đồng "Hết hiệu lực", "Chưa hợp đồng", "Đang chờ xét", mất liên kết đơn vị công tác; lịch sử lưu đúng Số QĐ, Ngày QĐ, Ngày hiệu lực đã nhập. |
| **TC_UC1.10_23** | Ngày hiệu lực 01/02/2026 (min) | R10 – X2 min | Như TC_UC1.10_22. | Ngày hiệu lực: `01/02/2026` | Như TC_UC1.10_22. |
| **TC_UC1.10_24** | Ngày hiệu lực 02/02/2026 (min+) | R10 – X2 min+ | Như TC_UC1.10_22. | Ngày hiệu lực: `02/02/2026` | Như TC_UC1.10_22. |
| **TC_UC1.10_25** | Ngày hiệu lực 27/02/2026 (max-) | R10 – X2 max- | Như TC_UC1.10_22. | Ngày hiệu lực: `27/02/2026` | Như TC_UC1.10_22. |
| **TC_UC1.10_26** | Ngày hiệu lực 28/02/2026 (max) | R10 – X2 max | Như TC_UC1.10_22. | Ngày hiệu lực: `28/02/2026` | Như TC_UC1.10_22. |
| **TC_UC1.10_27** | Số quyết định 1 ký tự (min) | R10 – X3 min | Như TC_UC1.10_22. | Số quyết định: `7` | Như TC_UC1.10_22; lịch sử lưu Số QĐ `7`. |
| **TC_UC1.10_28** | Số quyết định 2 ký tự (min+) | R10 – X3 min+ | Như TC_UC1.10_22. | Số quyết định: `75` | Như TC_UC1.10_22; lịch sử lưu Số QĐ `75`. |
| **TC_UC1.10_29** | Số quyết định 49 ký tự (max-) | R10 – X3 max- | Như TC_UC1.10_22. | Số quyết định: `1250/QĐ-ĐHTL-TCCB-GT-2026` + `X×24` | Như TC_UC1.10_22; lịch sử lưu đủ 49 ký tự. |
| **TC_UC1.10_30** | Số quyết định 50 ký tự (max) | R10 – X3 max | Như TC_UC1.10_22. | Số quyết định: `1250/QĐ-ĐHTL-TCCB-GT-2026` + `X×25` | Như TC_UC1.10_22; lịch sử lưu đủ 50 ký tự. |
| **TC_UC1.10_31** | Ngày quyết định 01/01/2026 (min) | R10 – X4 min | Như TC_UC1.10_22. | Ngày quyết định: `01/01/2026` | Như TC_UC1.10_22. |
| **TC_UC1.10_32** | Ngày quyết định 02/01/2026 (min+) | R10 – X4 min+ | Như TC_UC1.10_22. | Ngày quyết định: `02/01/2026` | Như TC_UC1.10_22. |
| **TC_UC1.10_33** | Ngày quyết định 30/01/2026 (max-) | R10 – X4 max- | Như TC_UC1.10_22. | Ngày quyết định: `30/01/2026` | Như TC_UC1.10_22. |
| **TC_UC1.10_34** | Ngày quyết định 31/01/2026 (max) | R10 – X4 max | Như TC_UC1.10_22. | Ngày quyết định: `31/01/2026` | Như TC_UC1.10_22. |
| **TC_UC1.10_35** | Giải thể đơn vị có đơn vị con – Tùy chọn A | R10 – X7-V2 | 1. Chọn `Khoa Môi trường` → "Giải thể đơn vị"; kiểm tra cảnh báo danh sách 2 bộ môn trực thuộc.<br>2. Nhập bộ D (trừ đơn vị), chọn Tùy chọn A, Lý do `Tái cơ cấu`.<br>3. Nhấn "Lưu xác nhận". | Đơn vị: `Khoa Môi trường`; Phương án: `Tùy chọn A`; Lý do: `Tái cơ cấu` | Báo "Giải thể thành công"; `Khoa Môi trường` và 2 bộ môn trực thuộc đều "Giải thể"; nhân sự của khoa và 2 bộ môn được cập nhật như TC_UC1.10_22. |
| **TC_UC1.10_36** | Giải thể đơn vị có đơn vị con – Tùy chọn B | R10 – X7-V3, X8-V1 | 1. Như TC_UC1.10_35.<br>2. Nhập bộ D (trừ đơn vị), chọn Tùy chọn B, Đơn vị cha mới `Khoa Kỹ thuật tài nguyên nước`, Lý do `Khác`.<br>3. Nhấn "Lưu xác nhận". | Đơn vị: `Khoa Môi trường`; Phương án: `Tùy chọn B`; Đơn vị cha mới: `Khoa Kỹ thuật tài nguyên nước`; Lý do: `Khác` | Báo "Giải thể thành công"; `Khoa Môi trường` "Giải thể"; 2 bộ môn vẫn "Đang hoạt động", hiển thị dưới `Khoa Kỹ thuật tài nguyên nước` trên cây. |
| **TC_UC1.10_37** | Số quyết định chỉ gồm khoảng trắng | R4 – X3-R1 (X3-N2) | Như TC_UC1.10_04. | Số quyết định: `   ` (3 khoảng trắng) | Báo "Số quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_38** | Số quyết định có khoảng trắng ở giữa | R4 – X3-R2 (X3-N1) | Như TC_UC1.10_04. | Số quyết định: `1250/QĐ ĐHTL` | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_39** | Tùy chọn A – đơn vị con còn chức vụ quản lý | R9 – X1-N3 (đơn vị con, RB5) | 1. Chọn `Viện Kỹ thuật biển` → "Giải thể đơn vị"; kiểm tra cảnh báo danh sách đơn vị con (`Bộ môn Công trình biển`).<br>2. Nhập bộ D (trừ đơn vị), chọn Tùy chọn A.<br>3. Nhấn "Lưu xác nhận". | Đơn vị: `Viện Kỹ thuật biển` (viện không ai giữ chức vụ quản lý; `Bộ môn Công trình biển` có "Trưởng bộ môn"); Phương án: `Tùy chọn A` | Báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể."; `Viện Kỹ thuật biển` và `Bộ môn Công trình biển` vẫn "Đang hoạt động"; nhân sự, chức vụ không đổi. |
| **TC_UC1.10_40** | Tùy chọn B – đối chứng của TC_UC1.10_39 | R10 – X7-V3, X8-V1 (đối chứng RB5) | 1. Như TC_UC1.10_39.<br>2. Nhập bộ D (trừ đơn vị), chọn Tùy chọn B, Đơn vị cha mới `Khoa Kỹ thuật tài nguyên nước`.<br>3. Nhấn "Lưu xác nhận". | Đơn vị: `Viện Kỹ thuật biển`; Phương án: `Tùy chọn B`; Đơn vị cha mới: `Khoa Kỹ thuật tài nguyên nước` | Báo "Giải thể thành công"; `Viện Kỹ thuật biển` "Giải thể"; `Bộ môn Công trình biển` vẫn "Đang hoạt động", hiển thị dưới `Khoa Kỹ thuật tài nguyên nước`; "Trưởng bộ môn" giữ nguyên chức vụ. |
| **TC_UC1.10_41** | Phương án đơn vị con mặc định là Tùy chọn B | R8 – X8-R1 (X7 mặc định) | 1. Chọn `Khoa Môi trường` → "Giải thể đơn vị"; quan sát trường "Phương án xử lý đơn vị con".<br>2. Nhập bộ D (trừ đơn vị), **không** thay đổi phương án, để trống Đơn vị cha mới.<br>3. Nhấn "Lưu xác nhận". | Đơn vị: `Khoa Môi trường`; Phương án: *(giữ mặc định)*; Đơn vị cha mới: *(trống)* | Trường "Phương án xử lý đơn vị con" hiện, Tùy chọn B được chọn sẵn; báo "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."; `Khoa Môi trường` và 2 bộ môn vẫn "Đang hoạt động". |
| **TC_UC1.10_42** | Hai trường sai cùng lúc – chỉ báo trường đầu tiên | R3 – X2-R1 (RB3) | Như TC_UC1.10_04. | Ngày hiệu lực: *(trống)*, Số quyết định: *(trống)* (các trường khác như bộ D) | Chỉ báo "Ngày hiệu lực không được để trống" (trường sai đầu tiên theo RB3); **không** báo lỗi Số quyết định; Ngày quyết định, File, Lý do đã nhập vẫn được giữ; đơn vị vẫn "Đang hoạt động". |

**k) Chuyển trạng thái của đơn vị**

UC 1.10 thực hiện chuyển "Đang hoạt động" → "Giải thể" (sự kiện *Giải thể*). Sơ đồ chuyển trạng thái dùng chung cho UC 1.8, 1.10, 1.12 được lập ở **mục j của UC 1.12**; các ca của UC 1.10 tham gia: TC_UC1.10_22 (T3), TC_UC1.10_01, TC_UC1.10_02 (chuyển không hợp lệ *Giải thể* từ "Giải thể" / "Sáp nhập"). TC_UC1.10_35 còn đưa 2 bộ môn con sang "Giải thể" theo đơn vị cha (cùng chuyển T3).

#### Kiểm thử hộp trắng

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `dissolveOrgUnit(id, body)` – giải thể một đơn vị. Điểm cuối API tham chiếu: `POST /api/org-units/:id/dissolve`

*Tiền đề của hàm:* dùng số quyết định `1250/QĐ-ĐHTL-TCCB-GT-2026` và ngày hiệu lực `14/02/2026` làm giá trị nền. Trạng thái và quan hệ của đơn vị được thiết lập theo nhánh cần kiểm tra trong từng ca.

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function dissolveOrgUnit(id, body) {
  const unit = await db.findUnit(id);                          // 1
  if (!unit)                                                   // 2
    throw new Error("Không tìm thấy đơn vị tổ chức");          // 3
  if (unit.status !== "active")                                // 4
    throw new Error("Đơn vị này không còn hoạt động");         // 5
  if (!body.decisionNo || !body.effectiveOn)                   // 6
    throw new Error("Vui lòng nhập số và ngày hiệu lực của quyết định"); // 7
  const children = await db.findActiveChildren(id);            // 8
  if (children.length > 0 && !body.newParentId)                // 9
    throw new Error("Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc"); // 10
  await db.moveChildren(id, body.newParentId);                 // 11
  await db.updateStatus(id, "dissolved");                      // 12
  return { message: "Giải thể đơn vị thành công" };            // 13
}
```

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: không tìm thấy"| n3[3]
    n2 -->|"S: tìm thấy"| n4{4}
    n4 -->|"Đ: không active"| n5[5]
    n4 -->|"S: active"| n6{6}
    n6 -->|"Đ: thiếu quyết định"| n7[7]
    n6 -->|"S: đủ quyết định"| n8[8]
    n8 --> n9{9}
    n9 -->|"Đ: có con, chưa chọn đơn vị mới"| n10[10]
    n9 -->|"S: ngược lại"| n1113["11,12,13"]
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n10 --> E
    n1113 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* mỗi lệnh `throw` (câu 3, 5, 7, 10) kết thúc hàm nên phải nằm trên một đường riêng; cộng với đường thành công (câu 11–13) cần 5 ca. Với mỗi ca lỗi, các điểm quyết định đứng trước đi nhánh Sai, điểm ngay trước lệnh `throw` đi nhánh Đúng; đầu vào được chọn để thỏa các giá trị đó, đầu ra mong đợi là thông báo của lệnh `throw` / `return` cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.10_01 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 13 → end | `id` = Khoa Môi trường (đang hoạt động, 2 bộ môn trực thuộc); `decisionNo` = "1250/QĐ-ĐHTL-TCCB-GT-2026", `effectiveOn` = "14/02/2026", `newParentId` = Khoa Kỹ thuật tài nguyên nước | "Giải thể đơn vị thành công"; 2 bộ môn chuyển sang Khoa Kỹ thuật tài nguyên nước | Đúng như mong đợi |
| WB_UC1.10_03 | start → 1 → 2 → 3 → end | `id` = "id-khong-ton-tai" | Lỗi "Không tìm thấy đơn vị tổ chức" | Đúng như mong đợi |
| WB_UC1.10_04 | start → 1 → 2 → 4 → 5 → end | `id` = Trung tâm Tin học (đã giải thể) | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.10_05 | start → 1 → 2 → 4 → 6 → 7 → end | `id` = Bộ môn Tin học ứng dụng (đang hoạt động); `effectiveOn` = "14/02/2026", thiếu `decisionNo` | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" | Đúng như mong đợi |
| WB_UC1.10_07 | start → 1 → 2 → 4 → 6 → 8 → 9 → 10 → end | `id` = Khoa Môi trường (2 bộ môn); `decisionNo` = "1250/QĐ-ĐHTL-TCCB-GT-2026", `effectiveOn` = "14/02/2026", không có `newParentId` | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc" | Đúng như mong đợi |

**Độ bao phủ C1 = 13/13 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.10_01, WB_UC1.10_03, WB_UC1.10_04, WB_UC1.10_05, WB_UC1.10_07}** (5 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* WB_UC1.10_01 đi nhánh Sai ở cả 4 điểm quyết định (giải thể thành công); mỗi ca WB_UC1.10_03, 04, 05, 07 lật đúng một điểm quyết định sang nhánh Đúng, các điểm đứng trước giữ nhánh Sai.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!unit` | WB_UC1.10_03 | WB_UC1.10_01, WB_UC1.10_04, WB_UC1.10_05, WB_UC1.10_07 |
| 4 | `unit.status !== "active"` | WB_UC1.10_04 | WB_UC1.10_01, WB_UC1.10_05, WB_UC1.10_07 |
| 6 | `!body.decisionNo \|\| !body.effectiveOn` | WB_UC1.10_05 | WB_UC1.10_01, WB_UC1.10_07 |
| 9 | `children.length > 0 && !body.newParentId` | WB_UC1.10_07 | WB_UC1.10_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.10_01 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 13 → end | `id` = Khoa Môi trường (đang hoạt động, 2 bộ môn); `decisionNo` = "1250/QĐ-ĐHTL-TCCB-GT-2026", `effectiveOn` = "14/02/2026", `newParentId` = Khoa Kỹ thuật tài nguyên nước | "Giải thể đơn vị thành công" | Đúng như mong đợi |
| WB_UC1.10_03 | start → 1 → 2 → 3 → end | `id` = "id-khong-ton-tai" | Lỗi "Không tìm thấy đơn vị tổ chức" | Đúng như mong đợi |
| WB_UC1.10_04 | start → 1 → 2 → 4 → 5 → end | `id` = Trung tâm Tin học (đã giải thể) | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.10_05 | start → 1 → 2 → 4 → 6 → 7 → end | `id` = Bộ môn Tin học ứng dụng; `effectiveOn` = "14/02/2026", thiếu `decisionNo` | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" | Đúng như mong đợi |
| WB_UC1.10_07 | start → 1 → 2 → 4 → 6 → 8 → 9 → 10 → end | `id` = Khoa Môi trường (2 bộ môn); đủ `decisionNo`, `effectiveOn`; không có `newParentId` | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc" | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

*Kết luận C2:* bộ ca **{WB_UC1.10_01, WB_UC1.10_03, WB_UC1.10_04, WB_UC1.10_05, WB_UC1.10_07}** (5 ca) đạt C2 = 100%.

*Độ phức tạp V(G) và đường cơ sở* (nội dung ngoài slide, theo Pezze ch.12 "Path Testing"; tính trên đồ thị mục b, đếm cả đỉnh start, end): N = 13 đỉnh (start, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, "11,12,13", end), E = 16 cạnh → **V(G) = 16 − 13 + 2 = 5**; kiểm tra lại: 4 điểm quyết định (2, 4, 6, 9) + 1 = 5. Năm đường cơ sở chính là 5 ca của C2:

| Đường cơ sở | Đường đi | Cách có được | Cạnh mới | Ca |
|---|---|---|---|---|
| B1 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 13 → end | Đường cơ sở ban đầu (thành công) | – | WB_UC1.10_01 |
| B2 | start → 1 → 2 → 3 → end | Lật câu 2 của B1 | 2→3, 3→end | WB_UC1.10_03 |
| B3 | start → 1 → 2 → 4 → 5 → end | Lật câu 4 của B1 | 4→5, 5→end | WB_UC1.10_04 |
| B4 | start → 1 → 2 → 4 → 6 → 7 → end | Lật câu 6 của B1 | 6→7, 7→end | WB_UC1.10_05 |
| B5 | start → 1 → 2 → 4 → 6 → 8 → 9 → 10 → end | Lật câu 9 của B1 | 9→10, 10→end | WB_UC1.10_07 |

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 6 (`||`) tách thành **6a** `!body.decisionNo`, **6b** `!body.effectiveOn` (6a Đúng thì sang 7 luôn). Câu 9 (`&&`) tách thành **9a** `children.length > 0`, **9b** `!body.newParentId` (9a Sai thì sang 11 luôn).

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
    n4 -->|S| n6a{"6a: !decisionNo"}
    n6a -->|Đ| n7[7]
    n6a -->|S| n6b{"6b: !effectiveOn"}
    n6b -->|Đ| n7
    n6b -->|S| n8[8]
    n8 --> n9a{"9a: có con"}
    n9a -->|Đ| n9b{"9b: !newParentId"}
    n9a -->|S| n1113["11,12,13"]
    n9b -->|Đ| n10[10]
    n9b -->|S| n1113
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n10 --> E
    n1113 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* câu 6 (`||`): 6b chỉ được xét khi 6a Sai, nên thêm WB_UC1.10_06 (có số quyết định, thiếu ngày hiệu lực) để 6b = Đ. Câu 9 (`&&`): 9b chỉ được xét khi 9a Đúng; muốn 9a = Sai phải dùng đơn vị không có đơn vị con, nên thêm WB_UC1.10_02.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2 | `!unit` | WB_UC1.10_03 | WB_UC1.10_01, WB_UC1.10_02, WB_UC1.10_04, WB_UC1.10_05, WB_UC1.10_06, WB_UC1.10_07 |
| 4 | `unit.status !== "active"` | WB_UC1.10_04 | WB_UC1.10_01, WB_UC1.10_02, WB_UC1.10_05, WB_UC1.10_06, WB_UC1.10_07 |
| 6a | `!body.decisionNo` | WB_UC1.10_05 | WB_UC1.10_01, WB_UC1.10_02, WB_UC1.10_06, WB_UC1.10_07 |
| 6b | `!body.effectiveOn` | WB_UC1.10_06 | WB_UC1.10_01, WB_UC1.10_02, WB_UC1.10_07 |
| 9a | `children.length > 0` | WB_UC1.10_01, WB_UC1.10_07 | WB_UC1.10_02 |
| 9b | `!body.newParentId` | WB_UC1.10_07 | WB_UC1.10_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.10_01 | start → 1 → 2 → 4 → 6a → 6b → 8 → 9a → 9b → 11 → 12 → 13 → end | `id` = Khoa Môi trường (đang hoạt động, 2 bộ môn); `decisionNo` = "1250/QĐ-ĐHTL-TCCB-GT-2026", `effectiveOn` = "14/02/2026", `newParentId` = Khoa Kỹ thuật tài nguyên nước | "Giải thể đơn vị thành công" | Đúng như mong đợi |
| WB_UC1.10_02 | start → 1 → 2 → 4 → 6a → 6b → 8 → 9a → 11 → 12 → 13 → end | `id` = Bộ môn Tin học ứng dụng (không có đơn vị con); `decisionNo` = "1250/QĐ-ĐHTL-TCCB-GT-2026", `effectiveOn` = "14/02/2026" | "Giải thể đơn vị thành công" | Đúng như mong đợi |
| WB_UC1.10_03 | start → 1 → 2 → 3 → end | `id` = "id-khong-ton-tai" | Lỗi "Không tìm thấy đơn vị tổ chức" | Đúng như mong đợi |
| WB_UC1.10_04 | start → 1 → 2 → 4 → 5 → end | `id` = Trung tâm Tin học (đã giải thể) | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.10_05 | start → 1 → 2 → 4 → 6a → 7 → end | `id` = Bộ môn Tin học ứng dụng; `effectiveOn` = "14/02/2026", thiếu `decisionNo` | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" | Đúng như mong đợi |
| WB_UC1.10_06 | start → 1 → 2 → 4 → 6a → 6b → 7 → end | `id` = Bộ môn Tin học ứng dụng; `decisionNo` = "1250/QĐ-ĐHTL-TCCB-GT-2026", thiếu `effectiveOn` | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" | Đúng như mong đợi |
| WB_UC1.10_07 | start → 1 → 2 → 4 → 6a → 6b → 8 → 9a → 9b → 10 → end | `id` = Khoa Môi trường (2 bộ môn); đủ `decisionNo`, `effectiveOn`; không có `newParentId` | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc" | Đúng như mong đợi |

**Độ bao phủ C3 = 12/12 giá trị điều kiện con = 100%** (2, 4, 6a, 6b, 9a, 9b đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.10_01, WB_UC1.10_02, WB_UC1.10_03, WB_UC1.10_04, WB_UC1.10_05, WB_UC1.10_06, WB_UC1.10_07}** (7 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `id`, `body`; đỉnh `if` không def, không c-use, biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 4, 6, 8, 11 (`throw`) và 14 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `id`, `body` – def tham số |
| 2 | `const unit = await db.findUnit(id)` (câu 1) |
| 3 | `if (!unit)` (câu 2) |
| 4 | `throw new Error("Không tìm thấy đơn vị tổ chức")` (câu 3) |
| 5 | `if (unit.status !== "active")` (câu 4) |
| 6 | `throw new Error("Đơn vị này không còn hoạt động")` (câu 5) |
| 7 | `if (!body.decisionNo \|\| !body.effectiveOn)` (câu 6) |
| 8 | `throw new Error("Vui lòng nhập số và ngày hiệu lực …")` (câu 7) |
| 9 | `const children = await db.findActiveChildren(id)` (câu 8) |
| 10 | `if (children.length > 0 && !body.newParentId)` (câu 9) |
| 11 | `throw new Error("Vui lòng chọn đơn vị quản lý mới …")` (câu 10) |
| 12 | `await db.moveChildren(id, body.newParentId)` (câu 11) |
| 13 | `await db.updateStatus(id, "dissolved")` (câu 12) |
| 14 | `return { message: "Giải thể đơn vị thành công" }` (câu 13) |

```mermaid
flowchart TD
    n1["1: id, body"] --> n2["2: unit = findUnit(id)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!unit"| n4(["4: throw"])
    n3 -->|"~(!unit)"| n5{"5: Null"}
    n5 -->|"status ≠ active"| n6(["6: throw"])
    n5 -->|"~(status ≠ active)"| n7{"7: Null"}
    n7 -->|"!decisionNo OR !effectiveOn"| n8(["8: throw"])
    n7 -->|"~(!decisionNo OR !effectiveOn)"| n9["9: children = findActiveChildren(id)"]
    n9 --> n10{"10: Null"}
    n10 -->|"length > 0 AND !newParentId"| n11(["11: throw"])
    n10 -->|"~(length > 0 AND !newParentId)"| n12["12: moveChildren(id, body.newParentId)"]
    n12 --> n13["13: updateStatus(id, dissolved)"]
    n13 --> n14(["14: return"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {id, body} | {} |
| 2 | {unit} | {id} |
| 3 | {} | {} |
| 4 | {} | {} |
| 5 | {} | {} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {children} | {id} |
| 10 | {} | {} |
| 11 | {} | {} |
| 12 | {} | {id, body} |
| 13 | {} | {id} |
| 14 | {} | {} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `2→3`, `9→10`, `12→13`, `13→14` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (3, 4) | `!unit` | {unit} |
| (3, 5) | `~(!unit)` | {unit} |
| (5, 6) | `unit.status !== "active"` | {unit} |
| (5, 7) | `~(unit.status !== "active")` | {unit} |
| (7, 8) | `!body.decisionNo \|\| !body.effectiveOn` | {body} |
| (7, 9) | `~(!body.decisionNo \|\| !body.effectiveOn)` | {body} |
| (10, 11) | `children.length > 0 && !body.newParentId` | {children, body} |
| (10, 12) | `~(children.length > 0 && !body.newParentId)` | {children, body} |

*Các biến của hàm:* có **4 biến** – hai tham số `id`, `body` và hai biến cục bộ `unit`, `children`.

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | id | 1 | c-use đỉnh 2 | 1-2 |
| 2 | id | 1 | c-use đỉnh 9 | 1-2-3-5-7-9 |
| 3 | id | 1 | c-use đỉnh 12 | 1-2-3-5-7-9-10-12 |
| 4 | id | 1 | c-use đỉnh 13 | 1-2-3-5-7-9-10-12-13 |
| 5 | body | 1 | c-use đỉnh 12 | 1-2-3-5-7-9-10-12 |
| 6 | body | 1 | p-use cạnh (7, 8) | 1-2-3-5-7-8 |
| 7 | body | 1 | p-use cạnh (7, 9) | 1-2-3-5-7-9 |
| 8 | body | 1 | p-use cạnh (10, 11) | 1-2-3-5-7-9-10-11 |
| 9 | body | 1 | p-use cạnh (10, 12) | 1-2-3-5-7-9-10-12 |
| 10 | unit | 2 | p-use cạnh (3, 4) | 2-3-4 |
| 11 | unit | 2 | p-use cạnh (3, 5) | 2-3-5 |
| 12 | unit | 2 | p-use cạnh (5, 6) | 2-3-5-6 |
| 13 | unit | 2 | p-use cạnh (5, 7) | 2-3-5-7 |
| 14 | children | 9 | p-use cạnh (10, 11) | 9-10-11 |
| 15 | children | 9 | p-use cạnh (10, 12) | 9-10-12 |

Hàm không có vòng lặp và không biến nào bị gán lại sau lần gán đầu, nên mỗi cặp def – use chỉ có đúng một du-path và mọi du-path đều là def-clear. Không có bất thường dòng dữ liệu: mọi biến đều được gán trước khi dùng (`unit` gán ở 2 trước khi dùng ở cạnh ra của 3, 5; `children` gán ở 9 trước khi dùng ở cạnh ra của 10) và mọi def đều có ít nhất một use.

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-5-7-9-10-12-13-14 (giải thể thành công)
- **P2** = 1-2-3-4 (không tìm thấy đơn vị)
- **P3** = 1-2-3-5-6 (đơn vị không còn hoạt động)
- **P4** = 1-2-3-5-7-8 (thiếu số hoặc ngày hiệu lực của quyết định)
- **P5** = 1-2-3-5-7-9-10-11 (có đơn vị con nhưng chưa chọn đơn vị quản lý mới)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `id` | {P1}: P1 chứa 1-2 (def tại 1 → c-use tại 2) | {P1}: P1 chứa cả 4 du-path tới c-use ở đỉnh 2, 9, 12, 13 | không áp dụng – `id` không có p-use | {P1} |
| `body` | {P1}: P1 chứa 1-…-7-9 (tới cạnh (7, 9)) | {P1}: P1 chứa 1-…-10-12 (c-use duy nhất ở đỉnh 12) | {P1, P4, P5}: cạnh (7, 9) và (10, 12) ở P1, (7, 8) chỉ có ở P4, (10, 11) chỉ có ở P5 | {P1, P4, P5}: mỗi du-path của `body` nằm trong đúng một đường này |
| `unit` | {P1} (2-3-5) | không áp dụng – `unit` không có c-use (chỉ dùng trong điều kiện) | {P1, P2, P3}: (3, 5), (5, 7) ở P1; (3, 4) chỉ có ở P2; (5, 6) chỉ có ở P3 | {P1, P2, P3} |
| `children` | {P1} (9-10-12) | không áp dụng – không có c-use | {P1, P5}: (10, 12) ở P1, (10, 11) ở P5 | {P1, P5} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `~(!unit)` ∧ `unit.status === "active"` ∧ `body.decisionNo` ∧ `body.effectiveOn` ∧ `~(children.length > 0 && !body.newParentId)` | Khoa Môi trường (đang hoạt động, 2 bộ môn), đủ `decisionNo`, `effectiveOn`, có `newParentId` = Khoa Kỹ thuật tài nguyên nước |
| P2 | `!unit` | `id` không tồn tại (`id-khong-ton-tai`) |
| P3 | `~(!unit)` ∧ `unit.status !== "active"` | `id` = Trung tâm Tin học (đã giải thể) |
| P4 | `~(!unit)` ∧ `unit.status === "active"` ∧ `(!body.decisionNo \|\| !body.effectiveOn)` | Bộ môn Tin học ứng dụng, thiếu `decisionNo` |
| P5 | `~(!unit)` ∧ `unit.status === "active"` ∧ `body.decisionNo` ∧ `body.effectiveOn` ∧ `children.length > 0` ∧ `!body.newParentId` | Khoa Môi trường (2 bộ môn), đủ quyết định, không có `newParentId` |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.10_01 | P1 | `id` = Khoa Môi trường; `decisionNo` = "1250/QĐ-ĐHTL-TCCB-GT-2026", `effectiveOn` = "14/02/2026", `newParentId` = Khoa Kỹ thuật tài nguyên nước | "Giải thể đơn vị thành công" | Đúng như mong đợi | All-defs của cả 4 biến; All-c-uses của `id`, `body`; p-use (3, 5), (5, 7), (7, 9), (10, 12) |
| DF_UC1.10_02 | P2 | `id` = "id-khong-ton-tai" | Lỗi "Không tìm thấy đơn vị tổ chức" | Đúng như mong đợi | All-p-uses của `unit` (cạnh (3, 4)) |
| DF_UC1.10_03 | P3 | `id` = Trung tâm Tin học (đã giải thể) | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi | All-p-uses của `unit` (cạnh (5, 6)) |
| DF_UC1.10_04 | P4 | `id` = Bộ môn Tin học ứng dụng; `effectiveOn` = "14/02/2026", thiếu `decisionNo` | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" | Đúng như mong đợi | All-p-uses của `body` (cạnh (7, 8)) |
| DF_UC1.10_05 | P5 | `id` = Khoa Môi trường (2 bộ môn); đủ `decisionNo`, `effectiveOn`; không có `newParentId` | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc" | Đúng như mong đợi | All-p-uses của `body`, `children` (cạnh (10, 11)) |

*Kết luận dòng dữ liệu:* bộ 5 ca **{DF_UC1.10_01 … DF_UC1.10_05}** (trùng WB_UC1.10_01, 03, 04, 05, 07) đạt **All-du-paths** cho cả 4 biến `id`, `body`, `unit`, `children`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

#### Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `dissolveOrgUnit(id, body)`; mã kiểm thử nằm trong khối `describe("dissolveOrgUnit …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function dissolveOrgUnit(id, body) {
  const unit = await db.findUnit(id);                          // 1
  if (!unit)                                                   // 2
    throw new Error("Không tìm thấy đơn vị tổ chức");          // 3
  if (unit.status !== "active")                                // 4
    throw new Error("Đơn vị này không còn hoạt động");         // 5
  if (!body.decisionNo || !body.effectiveOn)                   // 6
    throw new Error("Vui lòng nhập số và ngày hiệu lực của quyết định"); // 7
  const children = await db.findActiveChildren(id);            // 8
  if (children.length > 0 && !body.newParentId)                // 9
    throw new Error("Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc"); // 10
  await db.moveChildren(id, body.newParentId);                 // 11
  await db.updateStatus(id, "dissolved");                      // 12
  return { message: "Giải thể đơn vị thành công" };            // 13
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm tham số `id`, `body` (`decisionNo`, `effectiveOn`, `newParentId`) và **giá trị do CSDL trả về** ở câu 1 (`db.findUnit`) và câu 8 (`db.findActiveChildren`); hai lời gọi này được thay bằng **stub** để test quyết định đơn vị có tồn tại không, trạng thái gì, có bao nhiêu đơn vị con. *Đầu ra của đơn vị* là giá trị `return` ở câu 13 hoặc lỗi `throw` ở câu 3, 5, 7, 10; ngoài ra kiểm tra **tác dụng phụ** – câu 11 `db.moveChildren` (chuyển đơn vị con) và câu 12 `db.updateStatus` (đổi trạng thái) có được gọi, với tham số nào. Hai lời gọi ghi này cũng là stub (do `vi.mock` tự sinh, mặc định không làm gì) nên test chỉ cần kiểm tra chúng có được gọi hay không.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 2 `if (!unit)` | Đ | Stub `findUnit` → `undefined` | Câu 3: lỗi "Không tìm thấy đơn vị tổ chức"; `updateStatus` không được gọi | UT_03 |
| | S | Stub `findUnit` → đơn vị có | (đi tiếp câu 4) | UT_01, 02, 04–07 |
| Câu 4 `unit.status !== "active"` | Đ | Stub `findUnit` → đơn vị `status: "dissolved"` | Câu 5: lỗi "Đơn vị này không còn hoạt động"; `updateStatus` không được gọi | UT_04 |
| | S | Stub `findUnit` → đơn vị `status: "active"` | (đi tiếp câu 6) | UT_01, 02, 05, 06, 07 |
| Câu 6 `!body.decisionNo` (6a) | Đ | `body` không có `decisionNo` | Câu 7: lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định"; `updateStatus` không được gọi | UT_05 |
| Câu 6 `!body.effectiveOn` (6b) | Đ (6a S) | `body` có `decisionNo`, không có `effectiveOn` | Như câu 7 ở trên | UT_06 |
| | S (6a S) | `body` có đủ `decisionNo`, `effectiveOn` | (đi tiếp câu 8) | UT_01, 02, 07 |
| Câu 9 `children.length > 0` (9a) | S | Stub `findActiveChildren` → `[]` | Câu 11–13: `updateStatus(id, "dissolved")` được gọi; trả về "Giải thể đơn vị thành công" | UT_02 |
| Câu 9 `!body.newParentId` (9b) | Đ (9a Đ) | Stub `findActiveChildren` → 2 bộ môn; `body` không có `newParentId` | Câu 10: lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc"; `moveChildren`, `updateStatus` không được gọi | UT_07 |
| | S (9a Đ) | Stub `findActiveChildren` → 2 bộ môn; `newParentId` = Khoa TNN | Câu 11–13: `moveChildren(id, newParentId)`, `updateStatus(id, "dissolved")` được gọi; trả về "Giải thể đơn vị thành công" | UT_01 |

Bảy ca trên trùng với 7 ca hộp trắng WB_UC1.10_01–07 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Các ca UT_03–06 dừng trước câu 8 nên không cần stub `findActiveChildren`.

*Thông báo mong đợi:* thông báo lỗi trong cột *Đầu ra mong đợi* là thông báo **của máy chủ** theo RB7 của đặc tả UC 1.10 (ví dụ UT_UC1.10_05, 06 mong đợi "Vui lòng nhập số và ngày hiệu lực của quyết định"), không phải thông báo giao diện của ca hộp đen tương ứng ("Số quyết định không được để trống", "Ngày hiệu lực không được để trống") – thông báo giao diện do biểu mẫu hiển thị trước khi gọi hàm.

*Phạm vi đơn vị:* theo RB7, hàm `dissolveOrgUnit` chỉ chuyển đơn vị con (câu 11) và đổi trạng thái đơn vị (câu 12). Việc cập nhật hợp đồng ("Hết hiệu lực", "Chưa hợp đồng"), trạng thái làm việc ("Đang chờ xét") và xóa liên kết đơn vị công tác của nhân sự do hàm khác của phân hệ Hồ sơ nhân sự đảm nhận, nằm ngoài đơn vị kiểm thử, nên các ca thành công (UT_UC1.10_01, 02) **không** kiểm tra phần nhân sự / hợp đồng trong đầu ra của TC_UC1.10_22, 36.

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.10 (cột *Dữ liệu kiểm thử* và bộ D: Số quyết định `1250/QĐ-ĐHTL-TCCB-GT-2026`, Ngày hiệu lực `14/02/2026`); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.10_01–07). Mỗi ca hộp đen được chuyển thành tham số và giá trị stub: đơn vị được chọn → `id` + giá trị `findUnit` trả về; Số quyết định, Ngày hiệu lực → `body.decisionNo`, `body.effectiveOn` (để trống thì bỏ khỏi `body`); đơn vị con trực thuộc → giá trị `findActiveChildren` trả về; Đơn vị cha mới → `body.newParentId`. Hàm `dissolveOrgUnit` chỉ kiểm tra *có hay không* Số quyết định và Ngày hiệu lực, còn loại ký tự, độ dài, định dạng ngày (X2–X4), File, Lý do (X5, X6), danh sách Đơn vị cha mới (X8-R2) và chức vụ quản lý (X1-N3) được kiểm tra ở biểu mẫu / lớp nghiệp vụ trước khi gọi hàm, nên các ca hộp đen TC_UC1.10_05–07, 09–16, 18–21, 23–35 không có ca đơn vị tương ứng ở đây; TC_UC1.10_03 (nhấn "Hủy") không gọi hàm; TC_UC1.10_02 (đơn vị đã sáp nhập) đi cùng nhánh câu 4 Đúng với TC_UC1.10_01 nên không thêm ca. Ca "đơn vị không tồn tại" không xảy ra được từ giao diện (chỉ chọn được đơn vị có trên cây) nên không có ca hộp đen; dữ liệu ca này **bổ sung từ hộp trắng** để đủ C1, C2, C3.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số `id`, `body`) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.10_01 | WB_UC1.10_01 (P1) | TC_UC1.10_36 | `id` = `u-mt` (Khoa Môi trường); `body` = `{ ...QD, newParentId: "u-tnn" }` (Khoa Kỹ thuật tài nguyên nước) | `findUnit` → Khoa Môi trường (`active`); `findActiveChildren` → `[bm-1, bm-2]` | Trả về `{ message: "Giải thể đơn vị thành công" }`; `moveChildren("u-mt", "u-tnn")`; `updateStatus("u-mt", "dissolved")` | Đạt |
| UT_UC1.10_02 | WB_UC1.10_02 (P1, 9a S) | TC_UC1.10_22 | `id` = `u-tud` (Bộ môn Tin học ứng dụng); `body` = `QD` | `findUnit` → Bộ môn Tin học ứng dụng (`active`); `findActiveChildren` → `[]` | Trả về `{ message: "Giải thể đơn vị thành công" }`; `updateStatus("u-tud", "dissolved")` (không kiểm tra cập nhật nhân sự / hợp đồng – ngoài đơn vị) | Đạt |
| UT_UC1.10_03 | WB_UC1.10_03 (P2) | – (bổ sung từ hộp trắng) | `id` = `id-khong-ton-tai`; `body` = `QD` | `findUnit` → `undefined` | Lỗi "Không tìm thấy đơn vị tổ chức"; `updateStatus` không được gọi | Đạt |
| UT_UC1.10_04 | WB_UC1.10_04 (P3) | TC_UC1.10_01 | `id` = `u-tth` (Trung tâm Tin học); `body` = `QD` | `findUnit` → đơn vị `status: "dissolved"` | Lỗi "Đơn vị này không còn hoạt động"; `updateStatus` không được gọi | Đạt |
| UT_UC1.10_05 | WB_UC1.10_05 (P4, 6a Đ) | TC_UC1.10_08 | `id` = `u-tud`; `body` = `{ effectiveOn: "14/02/2026" }` (Số quyết định để trống) | `findUnit` → Bộ môn Tin học ứng dụng (`active`) | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định"; `updateStatus` không được gọi | Đạt |
| UT_UC1.10_06 | WB_UC1.10_06 (P4, 6b Đ) | TC_UC1.10_04 | `id` = `u-tud`; `body` = `{ decisionNo: "1250/QĐ-ĐHTL-TCCB-GT-2026" }` (Ngày hiệu lực để trống) | `findUnit` → Bộ môn Tin học ứng dụng (`active`) | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định"; `updateStatus` không được gọi | Đạt |
| UT_UC1.10_07 | WB_UC1.10_07 (P5) | TC_UC1.10_17 | `id` = `u-mt`; `body` = `QD` (không có `newParentId`) | `findUnit` → Khoa Môi trường (`active`); `findActiveChildren` → `[bm-1, bm-2]` | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc"; `moveChildren`, `updateStatus` không được gọi | Đạt |

**d) Mã kiểm thử**

```ts
describe("dissolveOrgUnit – UC 1.10 Giải thể đơn vị tổ chức", () => {
  // Quyết định đầy đủ lấy từ bộ D của bảng ca kiểm thử hộp đen UC 1.10
  const QD = { decisionNo: "1250/QĐ-ĐHTL-TCCB-GT-2026", effectiveOn: "14/02/2026" };

  test("UT_UC1.10_01 Test_DissolveOrgUnit_CoDonViConVaChonDonViMoi_GiaiTheThanhCong", async () => {
    // Dữ liệu: TC_UC1.10_36
    givenUnits(KHOA_MT);
    vi.mocked(db.findActiveChildren).mockResolvedValue([{ id: "bm-1" }, { id: "bm-2" }]);

    const res = await dissolveOrgUnit(KHOA_MT.id, { ...QD, newParentId: KHOA_TNN.id });

    expect(res).toEqual({ message: "Giải thể đơn vị thành công" });
    expect(db.moveChildren).toHaveBeenCalledWith(KHOA_MT.id, KHOA_TNN.id);
    expect(db.updateStatus).toHaveBeenCalledWith(KHOA_MT.id, "dissolved");
  });

  test("UT_UC1.10_02 Test_DissolveOrgUnit_KhongCoDonViCon_GiaiTheThanhCong", async () => {
    // Dữ liệu: TC_UC1.10_22
    givenUnits(BM_TIN_UD);
    vi.mocked(db.findActiveChildren).mockResolvedValue([]);

    const res = await dissolveOrgUnit(BM_TIN_UD.id, QD);

    expect(res).toEqual({ message: "Giải thể đơn vị thành công" });
    expect(db.updateStatus).toHaveBeenCalledWith(BM_TIN_UD.id, "dissolved");
  });

  test("UT_UC1.10_03 Test_DissolveOrgUnit_KhongTimThayDonVi_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.10_03): giao diện chỉ chọn được đơn vị có trên cây
    givenUnits();

    await expect(dissolveOrgUnit("id-khong-ton-tai", QD)).rejects.toThrow("Không tìm thấy đơn vị tổ chức");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.10_04 Test_DissolveOrgUnit_DonViDaGiaiThe_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.10_01
    givenUnits(TT_TIN_HOC);

    await expect(dissolveOrgUnit(TT_TIN_HOC.id, QD)).rejects.toThrow("Đơn vị này không còn hoạt động");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.10_05 Test_DissolveOrgUnit_ThieuSoQuyetDinh_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.10_08 (Số quyết định để trống)
    givenUnits(BM_TIN_UD);

    await expect(dissolveOrgUnit(BM_TIN_UD.id, { effectiveOn: QD.effectiveOn }))
      .rejects.toThrow("Vui lòng nhập số và ngày hiệu lực của quyết định");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.10_06 Test_DissolveOrgUnit_ThieuNgayHieuLuc_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.10_04 (Ngày hiệu lực để trống)
    givenUnits(BM_TIN_UD);

    await expect(dissolveOrgUnit(BM_TIN_UD.id, { decisionNo: QD.decisionNo }))
      .rejects.toThrow("Vui lòng nhập số và ngày hiệu lực của quyết định");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.10_07 Test_DissolveOrgUnit_CoDonViConNhungChuaChonDonViMoi_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.10_17
    givenUnits(KHOA_MT);
    vi.mocked(db.findActiveChildren).mockResolvedValue([{ id: "bm-1" }, { id: "bm-2" }]);

    await expect(dissolveOrgUnit(KHOA_MT.id, QD))
      .rejects.toThrow("Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc");
    expect(db.moveChildren).not.toHaveBeenCalled();
    expect(db.updateStatus).not.toHaveBeenCalled();
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Đầu vào* và *Giá trị stub*: hằng `QD` khai báo một lần ở đầu khối `describe` là quyết định đầy đủ lấy từ bộ D của bảng ca hộp đen (6a Sai, 6b Sai), ca nào cần lật câu 6 thì tự viết `body` thiếu một trường như ca hộp đen tương ứng; `givenUnits(...)` quy định `db.findUnit` trả về đơn vị nào (quyết định câu 2, 4); `vi.mocked(db.findActiveChildren).mockResolvedValue(...)` quy định số đơn vị con (quyết định 9a); có hay không `newParentId` trong `body` quyết định 9b.
- **Act** (thực hiện) ← tên đơn vị: gọi `await dissolveOrgUnit(id, body)`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: thông báo thành công kiểm tra bằng `expect(res).toEqual({ message: … })`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc ghi CSDL ở câu 11, 12 kiểm tra bằng `toHaveBeenCalledWith(...)` / `not.toHaveBeenCalled()`.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.10_01 | Dữ liệu TC_UC1.10_36: `givenUnits(KHOA_MT)` → câu 2, 4 Sai; `findActiveChildren` → 2 bộ môn → 9a Đúng; `body` = `{ ...QD, newParentId: KHOA_TNN.id }` → 6 Sai, 9b Sai | `dissolveOrgUnit(KHOA_MT.id, …)` | `res` đúng thông báo câu 13; `moveChildren` gọi với `(KHOA_MT.id, KHOA_TNN.id)` (câu 11); `updateStatus` gọi với `(KHOA_MT.id, "dissolved")` (câu 12) |
| UT_UC1.10_02 | Dữ liệu TC_UC1.10_22: `givenUnits(BM_TIN_UD)`; `findActiveChildren` → `[]` → 9a Sai | `dissolveOrgUnit(BM_TIN_UD.id, QD)` | `res` đúng thông báo câu 13; `updateStatus` gọi với `(BM_TIN_UD.id, "dissolved")` |
| UT_UC1.10_03 | `givenUnits()` rỗng → `findUnit` trả `undefined` → câu 2 Đúng | `dissolveOrgUnit("id-khong-ton-tai", QD)` | `rejects.toThrow` đúng thông báo câu 3; `updateStatus` không được gọi |
| UT_UC1.10_04 | Dữ liệu TC_UC1.10_01: `givenUnits(TT_TIN_HOC)` (`dissolved`) → câu 4 Đúng | `dissolveOrgUnit(TT_TIN_HOC.id, QD)` | `rejects.toThrow` đúng thông báo câu 5; `updateStatus` không được gọi |
| UT_UC1.10_05 | Dữ liệu TC_UC1.10_08: `givenUnits(BM_TIN_UD)`; `body` thiếu `decisionNo` → 6a Đúng | `dissolveOrgUnit(BM_TIN_UD.id, { effectiveOn })` | `rejects.toThrow` đúng thông báo câu 7; `updateStatus` không được gọi |
| UT_UC1.10_06 | Dữ liệu TC_UC1.10_04: `givenUnits(BM_TIN_UD)`; `body` có `decisionNo`, thiếu `effectiveOn` → 6a Sai, 6b Đúng | `dissolveOrgUnit(BM_TIN_UD.id, { decisionNo })` | Như UT_UC1.10_05 |
| UT_UC1.10_07 | Dữ liệu TC_UC1.10_17: `givenUnits(KHOA_MT)`; `findActiveChildren` → 2 bộ môn → 9a Đúng; `body` = `QD` (không có `newParentId`) → 9b Đúng | `dissolveOrgUnit(KHOA_MT.id, QD)` | `rejects.toThrow` đúng thông báo câu 10; `moveChildren`, `updateStatus` không được gọi |

#### Kiểm thử tự động

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.10-giai-the-don-vi.spec.ts`. Trong 42 ca hộp đen đã thiết kế: **29 đạt / 13 không đạt / 0 chưa có kết quả** trong báo cáo chạy (tỷ lệ đạt 69,0%).

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.10_01 | Đơn vị đã giải thể | Đơn vị: `Trung tâm Tin học` (Giải thể) | Chức năng "Giải thể đơn vị" bị vô hiệu hóa; báo "Đơn vị này không còn hoạt động"; không mở biểu mẫu. | `TC_UC1.10_01` (mục b) |
| TC_UC1.10_02 | Đơn vị đã sáp nhập | Đơn vị: `Phòng Quản trị` (Sáp nhập) | Như TC_UC1.10_01. | `TC_UC1.10_02` (mục b) |
| TC_UC1.10_03 | Nhấn "Hủy" trên biểu mẫu | Bộ D | Quay lại sơ đồ cơ cấu tổ chức; `Bộ môn Tin học ứng dụng` vẫn "Đang hoạt động", nhân sự không đổi. | `TC_UC1.10_03` (mục b) |
| TC_UC1.10_04 | Ngày hiệu lực để trống | Ngày hiệu lực: *(trống)* | Báo "Ngày hiệu lực không được để trống"; đánh dấu trường; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_04` (mục b) |
| TC_UC1.10_05 | Ngày hiệu lực sai định dạng | Ngày hiệu lực: `14-02-2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_05` (mục b) |
| TC_UC1.10_06 | Ngày hiệu lực ngày 00 (min-) | Ngày hiệu lực: `00/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_06` (mục b) |
| TC_UC1.10_07 | Ngày hiệu lực 29/02/2026 (max+) | Ngày hiệu lực: `29/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_07` (mục b) |
| TC_UC1.10_08 | Số quyết định để trống | Số quyết định: *(trống)* | Báo "Số quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_08` (mục b) |
| TC_UC1.10_09 | Số quyết định có ký tự đặc biệt | Số quyết định: `1250/QĐ-ĐHTL#2026` | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_09` (mục b) |
| TC_UC1.10_10 | Số quyết định 51 ký tự (max+) | Số quyết định: `1250/QĐ-ĐHTL-TCCB-GT-2026` + `X×26` | Báo "Số quyết định không được vượt quá 50 ký tự"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_10` (mục b) |
| TC_UC1.10_11 | Ngày quyết định để trống | Ngày quyết định: *(trống)* | Báo "Ngày quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_11` (mục b) |
| TC_UC1.10_12 | Ngày quyết định sai định dạng | Ngày quyết định: `16-01-2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_12` (mục b) |
| TC_UC1.10_13 | Ngày quyết định ngày 00 (min-) | Ngày quyết định: `00/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_13` (mục b) |
| TC_UC1.10_14 | Ngày quyết định 32/01/2026 (max+) | Ngày quyết định: `32/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_14` (mục b) |
| TC_UC1.10_15 | Chưa đính kèm file quyết định | File: *(không đính kèm)* | Báo "Vui lòng đính kèm file quyết định"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_15` (mục b) |
| TC_UC1.10_16 | Chưa chọn lý do | Lý do: *(chưa chọn)* | Báo "Vui lòng chọn lý do giải thể"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_16` (mục b) |
| TC_UC1.10_17 | Tùy chọn B nhưng chưa chọn đơn vị cha mới | Đơn vị: `Khoa Môi trường`; Phương án: `Tùy chọn B`; Đơn vị cha mới: *(trống)* | Báo "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."; `Khoa Môi trường` và 2 bộ môn vẫn "Đang hoạt động". | `TC_UC1.10_17` (mục b) |
| TC_UC1.10_18 | Tìm đơn vị đã giải thể trong danh sách đơn vị cha mới | Đơn vị: `Khoa Môi trường`, `Tùy chọn B`; tìm: `Trung tâm Tin học` | `Trung tâm Tin học` không có trong danh sách, không chọn được. | `TC_UC1.10_18` (mục b) |
| TC_UC1.10_19 | Tìm đơn vị nút trong danh sách đơn vị cha mới | Tìm: `Phòng thí nghiệm Phần mềm` | `Phòng thí nghiệm Phần mềm` không có trong danh sách, không chọn được. | `TC_UC1.10_19` (mục b) |
| TC_UC1.10_20 | Tìm chính đơn vị cần giải thể trong danh sách đơn vị cha mới | Tìm: `Khoa Môi trường` | `Khoa Môi trường` (và 2 bộ môn trực thuộc) không có trong danh sách, không chọn được. | `TC_UC1.10_20` (mục b) |
| TC_UC1.10_21 | Đơn vị còn nhân sự giữ chức vụ quản lý | Đơn vị: `Khoa Lý luận chính trị` (có "Trưởng khoa") | Báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể."; đơn vị và nhân sự không đổi. | `TC_UC1.10_21` (mục b) |
| TC_UC1.10_22 | Giải thể thành công – giá trị danh nghĩa | Bộ D | Biểu mẫu **không hiện** trường "Phương án xử lý đơn vị con" (X7-V1, đơn vị không có đơn vị con); báo "Giải thể thành công"; `Bộ môn Tin học ứng dụng` "Giải thể"; 2 nhân sự: hợp đồng "Hết hiệu lực", "Chưa hợp đồng", "Đang chờ xét", mất liên kết đơn vị công tác; lịch sử lưu đúng Số QĐ, Ngày QĐ, Ngày hiệu lực đã nhập. | `TC_UC1.10_22` (mục b) |
| TC_UC1.10_23 | Ngày hiệu lực 01/02/2026 (min) | Ngày hiệu lực: `01/02/2026` | Như TC_UC1.10_22. | `TC_UC1.10_23` (mục b) |
| TC_UC1.10_24 | Ngày hiệu lực 02/02/2026 (min+) | Ngày hiệu lực: `02/02/2026` | Như TC_UC1.10_22. | `TC_UC1.10_24` (mục b) |
| TC_UC1.10_25 | Ngày hiệu lực 27/02/2026 (max-) | Ngày hiệu lực: `27/02/2026` | Như TC_UC1.10_22. | `TC_UC1.10_25` (mục b) |
| TC_UC1.10_26 | Ngày hiệu lực 28/02/2026 (max) | Ngày hiệu lực: `28/02/2026` | Như TC_UC1.10_22. | `TC_UC1.10_26` (mục b) |
| TC_UC1.10_27 | Số quyết định 1 ký tự (min) | Số quyết định: `7` | Như TC_UC1.10_22; lịch sử lưu Số QĐ `7`. | `TC_UC1.10_27` (mục b) |
| TC_UC1.10_28 | Số quyết định 2 ký tự (min+) | Số quyết định: `75` | Như TC_UC1.10_22; lịch sử lưu Số QĐ `75`. | `TC_UC1.10_28` (mục b) |
| TC_UC1.10_29 | Số quyết định 49 ký tự (max-) | Số quyết định: `1250/QĐ-ĐHTL-TCCB-GT-2026` + `X×24` | Như TC_UC1.10_22; lịch sử lưu đủ 49 ký tự. | `TC_UC1.10_29` (mục b) |
| TC_UC1.10_30 | Số quyết định 50 ký tự (max) | Số quyết định: `1250/QĐ-ĐHTL-TCCB-GT-2026` + `X×25` | Như TC_UC1.10_22; lịch sử lưu đủ 50 ký tự. | `TC_UC1.10_30` (mục b) |
| TC_UC1.10_31 | Ngày quyết định 01/01/2026 (min) | Ngày quyết định: `01/01/2026` | Như TC_UC1.10_22. | `TC_UC1.10_31` (mục b) |
| TC_UC1.10_32 | Ngày quyết định 02/01/2026 (min+) | Ngày quyết định: `02/01/2026` | Như TC_UC1.10_22. | `TC_UC1.10_32` (mục b) |
| TC_UC1.10_33 | Ngày quyết định 30/01/2026 (max-) | Ngày quyết định: `30/01/2026` | Như TC_UC1.10_22. | `TC_UC1.10_33` (mục b) |
| TC_UC1.10_34 | Ngày quyết định 31/01/2026 (max) | Ngày quyết định: `31/01/2026` | Như TC_UC1.10_22. | `TC_UC1.10_34` (mục b) |
| TC_UC1.10_35 | Giải thể đơn vị có đơn vị con – Tùy chọn A | Đơn vị: `Khoa Môi trường`; Phương án: `Tùy chọn A`; Lý do: `Tái cơ cấu` | Báo "Giải thể thành công"; `Khoa Môi trường` và 2 bộ môn trực thuộc đều "Giải thể"; nhân sự của khoa và 2 bộ môn được cập nhật như TC_UC1.10_22. | `TC_UC1.10_35` (mục b) |
| TC_UC1.10_36 | Giải thể đơn vị có đơn vị con – Tùy chọn B | Đơn vị: `Khoa Môi trường`; Phương án: `Tùy chọn B`; Đơn vị cha mới: `Khoa Kỹ thuật tài nguyên nước`; Lý do: `Khác` | Báo "Giải thể thành công"; `Khoa Môi trường` "Giải thể"; 2 bộ môn vẫn "Đang hoạt động", hiển thị dưới `Khoa Kỹ thuật tài nguyên nước` trên cây. | `TC_UC1.10_36` (mục b) |
| TC_UC1.10_37 | Số quyết định chỉ gồm khoảng trắng | Số quyết định: `   ` (3 khoảng trắng) | Báo "Số quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_37` (mục b) |
| TC_UC1.10_38 | Số quyết định có khoảng trắng ở giữa | Số quyết định: `1250/QĐ ĐHTL` | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_38` (mục b) |
| TC_UC1.10_39 | Tùy chọn A – đơn vị con còn chức vụ quản lý | Đơn vị: `Viện Kỹ thuật biển` (viện không ai giữ chức vụ quản lý; `Bộ môn Công trình biển` có "Trưởng bộ môn"); Phương án: `Tùy chọn A` | Báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể."; `Viện Kỹ thuật biển` và `Bộ môn Công trình biển` vẫn "Đang hoạt động"; nhân sự, chức vụ không đổi. | `TC_UC1.10_39` (mục b) |
| TC_UC1.10_40 | Tùy chọn B – đối chứng của TC_UC1.10_39 | Đơn vị: `Viện Kỹ thuật biển`; Phương án: `Tùy chọn B`; Đơn vị cha mới: `Khoa Kỹ thuật tài nguyên nước` | Báo "Giải thể thành công"; `Viện Kỹ thuật biển` "Giải thể"; `Bộ môn Công trình biển` vẫn "Đang hoạt động", hiển thị dưới `Khoa Kỹ thuật tài nguyên nước`; "Trưởng bộ môn" giữ nguyên chức vụ. | `TC_UC1.10_40` (mục b) |
| TC_UC1.10_41 | Phương án đơn vị con mặc định là Tùy chọn B | Đơn vị: `Khoa Môi trường`; Phương án: *(giữ mặc định)*; Đơn vị cha mới: *(trống)* | Trường "Phương án xử lý đơn vị con" hiện, Tùy chọn B được chọn sẵn; báo "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."; `Khoa Môi trường` và 2 bộ môn vẫn "Đang hoạt động". | `TC_UC1.10_41` (mục b) |
| TC_UC1.10_42 | Hai trường sai cùng lúc – chỉ báo trường đầu tiên | Ngày hiệu lực: *(trống)*, Số quyết định: *(trống)* (các trường khác như bộ D) | Chỉ báo "Ngày hiệu lực không được để trống" (trường sai đầu tiên theo RB3); **không** báo lỗi Số quyết định; Ngày quyết định, File, Lý do đã nhập vẫn được giữ; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_42` (mục b) |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.10: GIẢI THỂ ĐƠN VỊ TỔ CHỨC NHÂN SỰ (Nguyễn Hải Ninh)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.10_01 … TC_UC1.10_42.
import type { Page } from "@playwright/test";
import { sql } from "./support/db";
import { invalidField, expect, expectMessage, isoDate, loginOk, test } from "./support/fixtures";
import {
  type StatusForm,
  fillStatusForm,
  lastEvent,
  openUnit,
  resetOrgStatusData,
  searchUnitOptions,
  staffRow,
  statusDialog,
  submitStatusForm,
  unitStatus,
} from "./support/org-status";

const TITLE = "Giải thể đơn vị";
const UNIT = { name: "Bộ môn Tin học ứng dụng", code: "BM-THUD", staff: ["CB2026001", "CB2026002"] };
const X = (n: number) => "X".repeat(n);
const QD = "1250/QĐ-ĐHTL-TCCB-GT-2026"; // 25 ký tự
/** Bộ D – dữ liệu chuẩn. */
const D: StatusForm = {
  effectiveOn: "14/02/2026",
  decisionNo: QD,
  decisionOn: "16/01/2026",
  file: "QD_1250_GiaiThe.pdf",
  reason: "Giải thể",
};
const NEW_PARENT_PH = "Chọn đơn vị quản lý mới...";

const MSG = {
  inactive: "Đơn vị này không còn hoạt động",
  effEmpty: "Ngày hiệu lực không được để trống",
  effInvalid: "Ngày hiệu lực không hợp lệ",
  noEmpty: "Số quyết định không được để trống",
  noChars: "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -",
  noLong: "Số quyết định không được vượt quá 50 ký tự",
  decEmpty: "Ngày quyết định không được để trống",
  decInvalid: "Ngày quyết định không hợp lệ",
  file: "Vui lòng đính kèm file quyết định",
  reason: "Vui lòng chọn lý do giải thể",
  newParent: "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể.",
  manager: "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể.",
  success: "Giải thể thành công",
};

/** Bước 1: chọn đơn vị trên sơ đồ, chọn chức năng "Giải thể đơn vị". */
async function openDissolve(page: Page, unitName: string) {
  await openUnit(page, unitName);
  await page.getByRole("button", { name: "Giải thể", exact: true }).click();
  await expect(statusDialog(page, TITLE)).toBeVisible();
}

/** Nhân sự của đơn vị bị giải thể: hợp đồng "Hết hiệu lực", "Chưa hợp đồng", "Đang chờ xét", mất đơn vị. */
async function expectStaffReleased(codes: readonly string[]) {
  for (const code of codes) {
    const s = await staffRow(code);
    expect(s.contracts, `${code}: hợp đồng "Hết hiệu lực"`).toBe("expired");
    expect(s.contract_status, `${code}: "Chưa hợp đồng"`).toBe("none");
    expect(s.work_status, `${code}: "Đang chờ xét"`).toBe("pending");
    expect(s.unit, `${code}: mất liên kết đơn vị công tác`).toBeNull();
  }
}

async function expectUnchanged(code = UNIT.code, staff: readonly string[] = UNIT.staff) {
  expect((await unitStatus(code)).status, "đơn vị vẫn Đang hoạt động").toBe("active");
  for (const s of staff) {
    const row = await staffRow(s);
    expect(row.work_status, `${s} không đổi`).toBe("working");
    expect(row.contracts).toBe("valid");
  }
}

test.describe("UC 1.10 – Giải thể đơn vị tổ chức nhân sự", () => {
  test.beforeEach(async ({ page }) => {
    await resetOrgStatusData(); // CSDL được khôi phục về trạng thái có sẵn
    await loginOk(page, "CB001");
  });

  // ------------------------------------------------------------------ R1: đơn vị không còn hoạt động
  for (const [id, title, unit] of [
    ["TC_UC1.10_01", "Đơn vị đã giải thể", "Trung tâm Tin học"],
    ["TC_UC1.10_02", "Đơn vị đã sáp nhập", "Phòng Quản trị"],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openUnit(page, unit);
      await expect(page.getByRole("button", { name: "Giải thể", exact: true }), "chức năng bị vô hiệu hóa").toBeDisabled();
      await expectMessage(page, MSG.inactive);
      await expect(statusDialog(page, TITLE), "không mở biểu mẫu").toBeHidden();
    });
  }

  test("TC_UC1.10_03 – Nhấn \"Hủy\" trên biểu mẫu", async ({ page }) => {
    await openDissolve(page, UNIT.name);
    await fillStatusForm(page, TITLE, D);
    await statusDialog(page, TITLE).getByRole("button", { name: "Hủy" }).click();
    await expect(statusDialog(page, TITLE)).toBeHidden();
    await expect(page, "quay lại sơ đồ cơ cấu tổ chức").toHaveURL(/\/org-units\/?$/);
    await expectUnchanged();
  });

  // ------------------------------------------------------------------ R2–R7: một trường sai
  const invalid: Array<[string, string, Partial<StatusForm>, string]> = [
    ["TC_UC1.10_04", "Ngày hiệu lực để trống", { effectiveOn: "" }, MSG.effEmpty],
    ["TC_UC1.10_05", "Ngày hiệu lực sai định dạng", { effectiveOn: "14-02-2026" }, MSG.effInvalid],
    ["TC_UC1.10_06", "Ngày hiệu lực ngày 00 (min-)", { effectiveOn: "00/02/2026" }, MSG.effInvalid],
    ["TC_UC1.10_07", "Ngày hiệu lực 29/02/2026 (max+)", { effectiveOn: "29/02/2026" }, MSG.effInvalid],
    ["TC_UC1.10_08", "Số quyết định để trống", { decisionNo: "" }, MSG.noEmpty],
    ["TC_UC1.10_09", "Số quyết định có ký tự đặc biệt", { decisionNo: "1250/QĐ-ĐHTL#2026" }, MSG.noChars],
    ["TC_UC1.10_10", "Số quyết định 51 ký tự (max+)", { decisionNo: QD + X(26) }, MSG.noLong],
    ["TC_UC1.10_11", "Ngày quyết định để trống", { decisionOn: "" }, MSG.decEmpty],
    ["TC_UC1.10_12", "Ngày quyết định sai định dạng", { decisionOn: "16-01-2026" }, MSG.decInvalid],
    ["TC_UC1.10_13", "Ngày quyết định ngày 00 (min-)", { decisionOn: "00/01/2026" }, MSG.decInvalid],
    ["TC_UC1.10_14", "Ngày quyết định 32/01/2026 (max+)", { decisionOn: "32/01/2026" }, MSG.decInvalid],
    ["TC_UC1.10_15", "Chưa đính kèm file quyết định", { file: null }, MSG.file],
    ["TC_UC1.10_16", "Chưa chọn lý do", { reason: null }, MSG.reason],
    ["TC_UC1.10_37", "Số quyết định chỉ gồm khoảng trắng", { decisionNo: "   " }, MSG.noEmpty],
    ["TC_UC1.10_38", "Số quyết định có khoảng trắng ở giữa", { decisionNo: "1250/QĐ ĐHTL" }, MSG.noChars],
  ];
  for (const [id, title, change, message] of invalid) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openDissolve(page, UNIT.name);
      await fillStatusForm(page, TITLE, { ...D, ...change });
      await submitStatusForm(page, TITLE);
      await expectMessage(page, message);
      if (id === "TC_UC1.10_04") {
        await expect.soft(invalidField(page, 'input[name="effectiveOn"]'), "đánh dấu trường Ngày hiệu lực").toHaveCount(1);
      }
      await expect(statusDialog(page, TITLE)).toBeVisible();
      await expectUnchanged();
    });
  }

  test("TC_UC1.10_17 – Tùy chọn B nhưng chưa chọn đơn vị cha mới", async ({ page }) => {
    await openDissolve(page, "Khoa Môi trường");
    await fillStatusForm(page, TITLE, { ...D, childAction: "B", newParent: null });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.newParent);
    await expectUnchanged("K_MT", ["CB2026003", "CB2026004"]);
    for (const c of ["BM-KTMT", "BM-QLMT"]) expect((await unitStatus(c)).status).toBe("active");
  });

  // ------------------------------------------------------------------ Danh sách đơn vị cha mới (Tùy chọn B)
  const searches: Array<[string, string, string[]]> = [
    ["TC_UC1.10_18", "Tìm đơn vị đã giải thể trong danh sách đơn vị cha mới", ["Trung tâm Tin học"]],
    ["TC_UC1.10_19", "Tìm đơn vị nút trong danh sách đơn vị cha mới", ["Phòng thí nghiệm Phần mềm"]],
    [
      "TC_UC1.10_20",
      "Tìm chính đơn vị cần giải thể trong danh sách đơn vị cha mới",
      ["Khoa Môi trường", "Bộ môn Kỹ thuật môi trường", "Bộ môn Quản lý môi trường"],
    ],
  ];
  for (const [id, title, names] of searches) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openDissolve(page, "Khoa Môi trường");
      await statusDialog(page, TITLE).locator("#child-reassign").click();
      for (const name of names) {
        const options = await searchUnitOptions(page, NEW_PARENT_PH, name);
        expect.soft(options, `"${name}" không có trong danh sách, không chọn được`).not.toContain(name);
      }
    });
  }

  test("TC_UC1.10_21 – Đơn vị còn nhân sự giữ chức vụ quản lý", async ({ page }) => {
    await openDissolve(page, "Khoa Lý luận chính trị");
    await fillStatusForm(page, TITLE, D);
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.manager);
    await expectUnchanged("K_LLD", ["CB2026005"]);
  });

  // ------------------------------------------------------------------ R8: giải thể thành công
  const ok: Array<[string, string, Partial<StatusForm>]> = [
    ["TC_UC1.10_22", "Giải thể thành công – giá trị danh nghĩa", {}],
    ["TC_UC1.10_23", "Ngày hiệu lực 01/02/2026 (min)", { effectiveOn: "01/02/2026" }],
    ["TC_UC1.10_24", "Ngày hiệu lực 02/02/2026 (min+)", { effectiveOn: "02/02/2026" }],
    ["TC_UC1.10_25", "Ngày hiệu lực 27/02/2026 (max-)", { effectiveOn: "27/02/2026" }],
    ["TC_UC1.10_26", "Ngày hiệu lực 28/02/2026 (max)", { effectiveOn: "28/02/2026" }],
    ["TC_UC1.10_27", "Số quyết định 1 ký tự (min)", { decisionNo: "7" }],
    ["TC_UC1.10_28", "Số quyết định 2 ký tự (min+)", { decisionNo: "75" }],
    ["TC_UC1.10_29", "Số quyết định 49 ký tự (max-)", { decisionNo: QD + X(24) }],
    ["TC_UC1.10_30", "Số quyết định 50 ký tự (max)", { decisionNo: QD + X(25) }],
    ["TC_UC1.10_31", "Ngày quyết định 01/01/2026 (min)", { decisionOn: "01/01/2026" }],
    ["TC_UC1.10_32", "Ngày quyết định 02/01/2026 (min+)", { decisionOn: "02/01/2026" }],
    ["TC_UC1.10_33", "Ngày quyết định 30/01/2026 (max-)", { decisionOn: "30/01/2026" }],
    ["TC_UC1.10_34", "Ngày quyết định 31/01/2026 (max)", { decisionOn: "31/01/2026" }],
  ];
  for (const [id, title, change] of ok) {
    test(`${id} – ${title}`, async ({ page }) => {
      const data = { ...D, ...change };
      await openDissolve(page, UNIT.name);
      await fillStatusForm(page, TITLE, data);
      await submitStatusForm(page, TITLE);
      await expectMessage(page, MSG.success);
      await expect(statusDialog(page, TITLE)).toBeHidden();
      expect((await unitStatus(UNIT.code)).status, `"${UNIT.name}" Giải thể`).toBe("dissolved");
      await expectStaffReleased(UNIT.staff);
      // Lịch sử lưu đúng Số QĐ, Ngày QĐ, Ngày hiệu lực đã nhập
      const ev = await lastEvent(UNIT.code, "DISSOLVE");
      expect(ev, "có dòng lịch sử giải thể").not.toBeNull();
      expect(ev.decision_no).toBe(data.decisionNo);
      expect(ev.decision_no).toHaveLength(data.decisionNo.length);
      expect(ev.decision_on).toBe(isoDate(data.decisionOn));
      expect(ev.effective_on).toBe(isoDate(data.effectiveOn));
    });
  }

  test("TC_UC1.10_35 – Giải thể đơn vị có đơn vị con – Tùy chọn A", async ({ page }) => {
    await openDissolve(page, "Khoa Môi trường");
    await fillStatusForm(page, TITLE, { ...D, childAction: "A", reason: "Tái cơ cấu" });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.success);
    for (const c of ["K_MT", "BM-KTMT", "BM-QLMT"]) {
      expect((await unitStatus(c)).status, `${c} "Giải thể"`).toBe("dissolved");
    }
    await expectStaffReleased(["CB2026003", "CB2026004"]);
  });

  test("TC_UC1.10_36 – Giải thể đơn vị có đơn vị con – Tùy chọn B", async ({ page }) => {
    await openDissolve(page, "Khoa Môi trường");
    await fillStatusForm(page, TITLE, {
      ...D,
      childAction: "B",
      newParent: "Khoa Kỹ thuật tài nguyên nước",
      reason: "Khác",
    });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.success);
    expect((await unitStatus("K_MT")).status).toBe("dissolved");
    for (const c of ["BM-KTMT", "BM-QLMT"]) {
      const u = await unitStatus(c);
      expect(u.status, `${c} vẫn "Đang hoạt động"`).toBe("active");
      expect(u.parent, `${c} trực thuộc Khoa Kỹ thuật tài nguyên nước`).toBe("KTTNN");
    }
    // Hiển thị dưới "Khoa Kỹ thuật tài nguyên nước" trên cây
    await page.goto("/org-units");
    await page.getByPlaceholder("Tìm kiếm đơn vị...").fill("Bộ môn Kỹ thuật môi trường");
    await expect(page.getByText("Khoa Kỹ thuật tài nguyên nước", { exact: true })).toBeVisible();
    await expect(page.getByText("Bộ môn Kỹ thuật môi trường", { exact: true })).toBeVisible();
  });

  /** Chức vụ hiện tại của nhân sự. */
  const position = async (code: string) =>
    (await sql("select current_position_title p from employees where staff_code = $1", [code]))[0]?.p;

  test("TC_UC1.10_39 – Tùy chọn A – đơn vị con còn chức vụ quản lý", async ({ page }) => {
    await openDissolve(page, "Viện Kỹ thuật biển");
    await expect(statusDialog(page, TITLE).getByText("Bộ môn Công trình biển"), "cảnh báo danh sách đơn vị con").toBeVisible();
    await fillStatusForm(page, TITLE, { ...D, childAction: "A" });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.manager);
    for (const c of ["V_KTB", "BM-CTB"]) expect((await unitStatus(c)).status, `${c} vẫn "Đang hoạt động"`).toBe("active");
    await expectUnchanged("V_KTB", ["CB2026006"]);
    expect(await position("CB2026006"), "chức vụ không đổi").toBe("Trưởng bộ môn");
  });

  test("TC_UC1.10_40 – Tùy chọn B – đối chứng của TC_UC1.10_39", async ({ page }) => {
    await openDissolve(page, "Viện Kỹ thuật biển");
    await expect(statusDialog(page, TITLE).getByText("Bộ môn Công trình biển")).toBeVisible();
    await fillStatusForm(page, TITLE, { ...D, childAction: "B", newParent: "Khoa Kỹ thuật tài nguyên nước" });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.success);
    expect((await unitStatus("V_KTB")).status, '"Viện Kỹ thuật biển" Giải thể').toBe("dissolved");
    const u = await unitStatus("BM-CTB");
    expect(u.status, 'Bộ môn Công trình biển vẫn "Đang hoạt động"').toBe("active");
    expect(u.parent, "trực thuộc Khoa Kỹ thuật tài nguyên nước").toBe("KTTNN");
    expect(await position("CB2026006"), "Trưởng bộ môn giữ nguyên chức vụ").toBe("Trưởng bộ môn");
    await page.goto("/org-units");
    await page.getByPlaceholder("Tìm kiếm đơn vị...").fill("Bộ môn Công trình biển");
    await expect(page.getByText("Khoa Kỹ thuật tài nguyên nước", { exact: true })).toBeVisible();
    await expect(page.getByText("Bộ môn Công trình biển", { exact: true })).toBeVisible();
  });

  test("TC_UC1.10_41 – Phương án đơn vị con mặc định là Tùy chọn B", async ({ page }) => {
    await openDissolve(page, "Khoa Môi trường");
    const reassign = statusDialog(page, TITLE).locator("#child-reassign");
    await expect(reassign, 'trường "Phương án xử lý đơn vị con" hiện').toBeVisible();
    await expect(reassign, "Tùy chọn B được chọn sẵn").toHaveAttribute("data-state", "checked");
    await fillStatusForm(page, TITLE, { ...D, newParent: null }); // không đổi phương án
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.newParent);
    await expectUnchanged("K_MT", ["CB2026003", "CB2026004"]);
    for (const c of ["BM-KTMT", "BM-QLMT"]) expect((await unitStatus(c)).status).toBe("active");
  });

  test("TC_UC1.10_42 – Hai trường sai cùng lúc – chỉ báo trường đầu tiên", async ({ page }) => {
    await openDissolve(page, UNIT.name);
    await fillStatusForm(page, TITLE, { ...D, effectiveOn: "", decisionNo: "" });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.effEmpty);
    await expect(page.getByText(MSG.noEmpty), "không báo lỗi Số quyết định").toHaveCount(0);
    const dlg = statusDialog(page, TITLE);
    await expect(dlg.locator('input[name="decisionOn"]'), "giữ Ngày quyết định").toHaveValue(isoDate(D.decisionOn));
    await expect(dlg.getByText(D.file!), "giữ File").toBeVisible();
    await expect(dlg.locator('button[role="combobox"]'), "giữ Lý do").toHaveText(new RegExp(D.reason!));
    await expectUnchanged();
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.10_01 | Đạt | 3.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.10_02 | Đạt | 3.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.10_03 | Không đạt | 12.7 | quay lại sơ đồ cơ cấu tổ chức (Expected pattern: /\/org-units\/?$/; Received string:  "http://localhost:5173/org-units/62aae60d-1b93-44e5-862d-974c175ea65e") |
| TC_UC1.10_04 | Đạt | 5.1 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_05 | Không đạt | 12.5 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-12-02", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_06 | Không đạt | 12.8 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-01", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_07 | Không đạt | 13.2 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." *Ghi chú:* Ngày hiệu lực = "", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_08 | Đạt | 5.8 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_09 | Không đạt | 13.4 | Không thấy thông báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_10 | Đạt | 6.1 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_11 | Đạt | 5.5 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "" |
| TC_UC1.10_12 | Không đạt | 12.7 | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-12-01" |
| TC_UC1.10_13 | Không đạt | 12.8 | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-01" |
| TC_UC1.10_14 | Không đạt | 12.5 | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-31" |
| TC_UC1.10_15 | Đạt | 5.5 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_16 | Không đạt | 12.2 | Không thấy thông báo "Vui lòng chọn lý do giải thể". Hệ thống hiển thị: "Vui lòng chọn lý do" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_17 | Đạt | 6.0 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_18 | Đạt | 4.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.10_19 | Không đạt | 6.5 | "Phòng thí nghiệm Phần mềm" không có trong danh sách, không chọn được (Expected value: not "Phòng thí nghiệm Phần mềm"; Received array:     ["Phòng thí nghiệm Phần mềm"]) |
| TC_UC1.10_20 | Đạt | 7.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.10_21 | Đạt | 6.1 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_22 | Đạt | 5.0 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_23 | Đạt | 5.8 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-01", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_24 | Đạt | 6.2 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-02", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_25 | Đạt | 5.7 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-27", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_26 | Đạt | 5.5 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-28", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_27 | Đạt | 6.2 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_28 | Đạt | 6.9 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_29 | Đạt | 6.2 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_30 | Đạt | 6.8 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_31 | Đạt | 7.8 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-01" |
| TC_UC1.10_32 | Đạt | 6.4 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-02" |
| TC_UC1.10_33 | Đạt | 6.1 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-30" |
| TC_UC1.10_34 | Đạt | 6.3 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-31" |
| TC_UC1.10_35 | Đạt | 8.4 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_36 | Đạt | 9.0 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_37 | Đạt | 5.6 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_38 | Không đạt | 12.7 | Không thấy thông báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_39 | Đạt | 6.6 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_40 | Đạt | 9.1 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_41 | Không đạt | 11.7 | Tùy chọn B được chọn sẵn (Expected string: "checked"; Received string: "unchecked") |
| TC_UC1.10_42 | Không đạt | 13.5 | không báo lỗi Số quyết định (Expected: 0; Received: 1) *Ghi chú:* Ngày hiệu lực = "", Ngày quyết định = "2026-01-16" |

**d) Các ca không đạt – đối chiếu mong đợi và thực tế** (13 ca)

| Mã ca | Kết quả mong đợi (bảng hộp đen) | Kết quả thực tế (hệ thống) |
| :--- | :--- | :--- |
| TC_UC1.10_03 | Quay lại sơ đồ cơ cấu tổ chức; `Bộ môn Tin học ứng dụng` vẫn "Đang hoạt động", nhân sự không đổi. | quay lại sơ đồ cơ cấu tổ chức (Expected pattern: /\/org-units\/?$/; Received string:  "http://localhost:5173/org-units/62aae60d-1b93-44e5-862d-974c175ea65e") |
| TC_UC1.10_05 | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" |
| TC_UC1.10_06 | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" |
| TC_UC1.10_07 | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.10_09 | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". Hệ thống hiển thị: "Giải thể thành công" |
| TC_UC1.10_12 | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" |
| TC_UC1.10_13 | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" |
| TC_UC1.10_14 | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" |
| TC_UC1.10_16 | Báo "Vui lòng chọn lý do giải thể"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Vui lòng chọn lý do giải thể". Hệ thống hiển thị: "Vui lòng chọn lý do" |
| TC_UC1.10_19 | `Phòng thí nghiệm Phần mềm` không có trong danh sách, không chọn được. | "Phòng thí nghiệm Phần mềm" không có trong danh sách, không chọn được (Expected value: not "Phòng thí nghiệm Phần mềm"; Received array:     ["Phòng thí nghiệm Phần mềm"]) |
| TC_UC1.10_38 | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". Hệ thống hiển thị: "Giải thể thành công" |
| TC_UC1.10_41 | Trường "Phương án xử lý đơn vị con" hiện, Tùy chọn B được chọn sẵn; báo "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."; `Khoa Môi trường` và 2 bộ môn vẫn "Đang hoạt động". | Tùy chọn B được chọn sẵn (Expected string: "checked"; Received string: "unchecked") |
| TC_UC1.10_42 | Chỉ báo "Ngày hiệu lực không được để trống" (trường sai đầu tiên theo RB3); **không** báo lỗi Số quyết định; Ngày quyết định, File, Lý do đã nhập vẫn được giữ; đơn vị vẫn "Đang hoạt động". | không báo lỗi Số quyết định (Expected: 0; Received: 1) |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✓   1 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_01 – Đơn vị đã giải thể (3.5s)
  ✓   2 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_02 – Đơn vị đã sáp nhập (3.4s)
  ✘   3 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_03 – Nhấn "Hủy" trên biểu mẫu (12.7s)
  ✓   4 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_04 – Ngày hiệu lực để trống (5.1s)
  ✘   5 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_05 – Ngày hiệu lực sai định dạng (12.5s)
  ✘   6 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_06 – Ngày hiệu lực ngày 00 (min-) (12.8s)
  ✘   7 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_07 – Ngày hiệu lực 29/02/2026 (max+) (13.2s)
  ✓   8 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_08 – Số quyết định để trống (5.8s)
  ✘   9 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_09 – Số quyết định có ký tự đặc biệt (13.4s)
  ✓  10 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_10 – Số quyết định 51 ký tự (max+) (6.1s)
  ✓  11 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_11 – Ngày quyết định để trống (5.5s)
  ✘  12 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_12 – Ngày quyết định sai định dạng (12.7s)
  ✘  13 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_13 – Ngày quyết định ngày 00 (min-) (12.8s)
  ✘  14 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_14 – Ngày quyết định 32/01/2026 (max+) (12.5s)
  ✓  15 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_15 – Chưa đính kèm file quyết định (5.5s)
  ✘  16 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_16 – Chưa chọn lý do (12.2s)
  ✓  17 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_37 – Số quyết định chỉ gồm khoảng trắng (5.6s)
  ✘  18 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_38 – Số quyết định có khoảng trắng ở giữa (12.7s)
  ✓  19 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_17 – Tùy chọn B nhưng chưa chọn đơn vị cha mới (6.0s)
  ✓  20 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_18 – Tìm đơn vị đã giải thể trong danh sách đơn vị cha mới (4.5s)
  ✘  21 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_19 – Tìm đơn vị nút trong danh sách đơn vị cha mới (6.5s)
  ✓  22 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_20 – Tìm chính đơn vị cần giải thể trong danh sách đơn vị cha mới (7.4s)
  ✓  23 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_21 – Đơn vị còn nhân sự giữ chức vụ quản lý (6.1s)
  ✓  24 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_22 – Giải thể thành công – giá trị danh nghĩa (5.0s)
  ✓  25 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_23 – Ngày hiệu lực 01/02/2026 (min) (5.8s)
  ✓  26 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_24 – Ngày hiệu lực 02/02/2026 (min+) (6.2s)
  ✓  27 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_25 – Ngày hiệu lực 27/02/2026 (max-) (5.7s)
  ✓  28 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_26 – Ngày hiệu lực 28/02/2026 (max) (5.5s)
  ✓  29 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_27 – Số quyết định 1 ký tự (min) (6.2s)
  ✓  30 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_28 – Số quyết định 2 ký tự (min+) (6.9s)
  ✓  31 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_29 – Số quyết định 49 ký tự (max-) (6.2s)
  ✓  32 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_30 – Số quyết định 50 ký tự (max) (6.8s)
  ✓  33 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_31 – Ngày quyết định 01/01/2026 (min) (7.8s)
  ✓  34 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_32 – Ngày quyết định 02/01/2026 (min+) (6.4s)
  ✓  35 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_33 – Ngày quyết định 30/01/2026 (max-) (6.1s)
  ✓  36 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_34 – Ngày quyết định 31/01/2026 (max) (6.3s)
  ✓  37 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_35 – Giải thể đơn vị có đơn vị con – Tùy chọn A (8.4s)
  ✓  38 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_36 – Giải thể đơn vị có đơn vị con – Tùy chọn B (9.0s)
  ✓  39 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_39 – Tùy chọn A – đơn vị con còn chức vụ quản lý (6.6s)
  ✓  40 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_40 – Tùy chọn B – đối chứng của TC_UC1.10_39 (9.1s)
  ✘  41 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_41 – Phương án đơn vị con mặc định là Tùy chọn B (11.7s)
  ✘  42 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_42 – Hai trường sai cùng lúc – chỉ báo trường đầu tiên (13.5s)
```

**Nhận xét – lỗi phát hiện**

- **Ô ngày là bộ chọn ngày của trình duyệt:** chuỗi sai định dạng `14-02-2026`, `16-01-2026` được hiểu thành ngày hợp lệ; ngày `00/…`, `32/01/2026` bị ô ngày tự sửa thành ngày khác – hệ thống giải thể đơn vị thành công thay vì báo lỗi (TC_UC1.10_05, 06, 12, 13, 14; giá trị thực của ô ngày ghi trong cột Ghi chú). `29/02/2026` bị trình duyệt chặn với thông báo tiếng Anh (TC_UC1.10_07).
- **TC_UC1.10_09:** không kiểm tra loại ký tự của Số quyết định (`#` được chấp nhận).
- **TC_UC1.10_16:** thông báo "Vui lòng chọn lý do" thay cho "Vui lòng chọn lý do giải thể".
- **TC_UC1.10_19:** danh sách đơn vị cha mới vẫn có đơn vị nút `Phòng thí nghiệm Phần mềm`.
- **TC_UC1.10_03:** "Hủy" đóng hộp thoại nhưng ở lại trang chi tiết đơn vị, không quay lại sơ đồ cơ cấu tổ chức.
- Các ca thành công (TC_UC1.10_22 – 36) đều đạt: trạng thái đơn vị, xử lý nhân sự (hợp đồng "Hết hiệu lực", "Chưa hợp đồng", "Đang chờ xét", gỡ khỏi đơn vị), lịch sử lưu đủ Số QĐ (kể cả 49, 50 ký tự), xử lý đơn vị con theo Tùy chọn A / B.
- **Ca bổ sung (TC_UC1.10_37–42):** Số quyết định có khoảng trắng ở giữa (`1250/QĐ ĐHTL`) vẫn giải thể thành công (TC_38); phương án đơn vị con **không** chọn sẵn Tùy chọn B (TC_41); Ngày hiệu lực và Số QĐ cùng trống thì báo cả hai lỗi (TC_42). Đạt: Số QĐ chỉ khoảng trắng; Tùy chọn A bị chặn khi đơn vị con còn "Trưởng bộ môn" và Tùy chọn B đối chứng giải thể thành công, bộ môn chuyển sang Khoa Kỹ thuật tài nguyên nước (TC_39, 40).
- *Dữ liệu:* hệ thống không có loại đơn vị "Viện" – `Viện Kỹ thuật biển` được dựng với loại Trung tâm.

### Sáp nhập đơn vị tổ chức nhân sự (UC 1.12)

#### Đặc tả chức năng

**a) Mục đích và phạm vi**

- *Mục đích:* thực hiện quyết định sáp nhập một đơn vị vào đơn vị khác: đơn vị bị sáp nhập ngừng hoạt động (trạng thái "Sáp nhập") nhưng **không** làm gián đoạn nhân sự – toàn bộ nhân sự và đơn vị con được chuyển nguyên trạng sang đơn vị nhận sáp nhập (khác với giải thể ở UC 1.10 là chấm dứt hợp đồng của nhân sự).
- *Người dùng:* Quản trị viên, Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần sáp nhập **một** đơn vị đang hoạt động vào **một** đơn vị nhận; đơn vị con và nhân sự do hệ thống tự chuyển, người dùng không chọn từng đối tượng. Không tạo đơn vị mới, không đổi tên đơn vị nhận, không xóa bản ghi đơn vị bị sáp nhập.
- *Cách dùng:* chọn đơn vị trên cây → chọn "Sáp nhập đơn vị" → hệ thống hiện biểu mẫu kèm danh sách đơn vị con trực thuộc (nếu có) → nhập thông tin quyết định, chọn Đơn vị nhận sáp nhập → nhấn "Lưu xác nhận" (hoặc nhấn "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Đơn vị cần sáp nhập | Chọn trên cây tổ chức | Có | Một đơn vị đã có trên cây | – | Trạng thái "Đang hoạt động" (không "Giải thể", không "Sáp nhập"); không còn nhân sự giữ chức vụ quản lý tại đơn vị | Không hoạt động: chức năng "Sáp nhập đơn vị" bị vô hiệu hóa, "Đơn vị này không còn hoạt động"; còn chức vụ quản lý: "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." |
| X2 | Ngày hiệu lực | Ngày `dd/mm/yyyy` | Có | Đúng định dạng `dd/mm/yyyy` (chỉ chữ số và dấu `/`) | Ngày có thật trên lịch: `1 ≤ ngày ≤ số ngày của tháng` (tháng 02/2026: `1 ≤ ngày ≤ 28`) | – | Trống: "Ngày hiệu lực không được để trống"; sai định dạng hoặc ngày không có thật: "Ngày hiệu lực không hợp lệ" |
| X3 | Số quyết định | Chuỗi ký tự | Có | Chỉ gồm chữ cái (kể cả chữ có dấu như `Đ`), chữ số, dấu `/` và dấu `-` *(giả định)*; khoảng trắng đầu/cuối bị bỏ | `1 ≤ độ dài ≤ 50` ký tự (sau khi bỏ khoảng trắng đầu/cuối) | – | Trống: "Số quyết định không được để trống"; ký tự khác: "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" *(giả định)*; quá dài: "Số quyết định không được vượt quá 50 ký tự" |
| X4 | Ngày quyết định | Ngày `dd/mm/yyyy` | Có | Như X2 | Như X2 (tháng 01/2026: `1 ≤ ngày ≤ 31`) | – | Trống: "Ngày quyết định không được để trống"; sai định dạng hoặc ngày không có thật: "Ngày quyết định không hợp lệ" |
| X5 | File quyết định | Tải tệp lên | Có | Đã đính kèm một tệp quyết định | – | – | "Vui lòng đính kèm file quyết định" |
| X6 | Lý do | Danh sách chọn | Có | Một trong 3 giá trị: Sáp nhập, Tái cơ cấu, Khác | – | – | "Vui lòng chọn lý do sáp nhập" |
| X7 | Đơn vị nhận sáp nhập | Danh sách chọn | Có | Một đơn vị "Đang hoạt động", không phải đơn vị nút (vì sẽ nhận đơn vị con), không phải chính đơn vị cần sáp nhập hoặc đơn vị trực thuộc của nó; danh sách chỉ liệt kê các đơn vị thỏa điều kiện này *(giả định)*, máy chủ vẫn kiểm tra lại khi lưu | – | – | Trống: "Đơn vị nhận sáp nhập không được để trống"; đơn vị không thỏa điều kiện: không có trong danh sách chọn (máy chủ: "Đơn vị nhận sáp nhập không hợp lệ") |
| – | Danh sách đơn vị con trực thuộc | Chỉ hiển thị, không nhập | – | Các đơn vị con đang hoạt động của đơn vị cần sáp nhập | – | Hệ thống tự gán sang Đơn vị nhận | – |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 → toàn bộ biểu mẫu | Trạng thái đơn vị được kiểm tra **ngay khi chọn đơn vị**; đơn vị đã "Giải thể" / "Sáp nhập" thì chức năng bị vô hiệu hóa, biểu mẫu không mở, các trường còn lại không được kiểm tra. |
| RB2 | Nút "Hủy" | Trước khi nhấn "Lưu xác nhận", người dùng nhấn "Hủy" thì quay về sơ đồ cơ cấu tổ chức, không kiểm tra trường nào, không thay đổi dữ liệu. |
| RB3 | X2 → X7 | Khi nhấn "Lưu xác nhận", hệ thống kiểm tra lần lượt X2, X3, X4, X5, X6, X7 và báo lỗi ở **trường sai đầu tiên** *(giả định)*; dữ liệu đã nhập được giữ lại. |
| RB4 | X1 (chức vụ quản lý) ↔ CSDL | Chỉ khi mọi trường hợp lệ, hệ thống mới tra CSDL xem đơn vị còn nhân sự giữ chức vụ quản lý không. |
| RB5 | Đơn vị con, nhân sự ↔ X7 | Mọi đơn vị con trực thuộc tự chuyển thành đơn vị con của Đơn vị nhận; toàn bộ nhân sự của đơn vị chuyển sang Đơn vị nhận, trạng thái hợp đồng giữ nguyên, trạng thái làm việc giữ "Đang công tác". Nhân sự của các đơn vị con vẫn thuộc đơn vị con đó. |
| RB6 | X4 ↔ X2 | Đặc tả không quy định thứ tự giữa hai ngày. *Giả định:* hệ thống **không** kiểm tra thứ tự này, nên không thiết kế ca "Ngày quyết định > Ngày hiệu lực" (đặc tả không có thông báo lỗi để làm kết quả mong đợi); dữ liệu kiểm thử luôn giữ `Ngày quyết định ≤ Ngày hiệu lực` (Ngày quyết định lấy trong tháng 01/2026, Ngày hiệu lực trong tháng 02/2026). Nếu đặc tả bổ sung ràng buộc thì thêm một luật và một ca vi phạm như UC 1.10. |
| RB7 | Xử lý phía máy chủ (hàm `mergeOrgUnit`) | Máy chủ kiểm tra lại theo cùng thứ tự RB1 → RB3: đơn vị không tồn tại hoặc không "Đang hoạt động" → "Đơn vị này không còn hoạt động"; Đơn vị nhận không tồn tại, trùng chính đơn vị, hoặc không "Đang hoạt động" → "Đơn vị nhận sáp nhập không hợp lệ". Sau đó chuyển từng nhân sự sang Đơn vị nhận, chuyển đơn vị con sang Đơn vị nhận, đổi trạng thái đơn vị thành "Sáp nhập" và trả về số nhân sự đã chuyển. |
| RB8 | Đơn vị ↔ nhân sự, đơn vị con | Đơn vị, đơn vị con và nhân sự được cập nhật trong cùng một lần lưu; lỗi giữa chừng thì không thay đổi gì *(giả định)*. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Mọi trường hợp lệ, không còn chức vụ quản lý, nhấn "Lưu xác nhận" | "Sáp nhập thành công"; đơn vị hiển thị trạng thái "Sáp nhập", đơn vị con hiện dưới Đơn vị nhận trên cây | Trạng thái đơn vị → "Sáp nhập"; đơn vị cha của các đơn vị con → Đơn vị nhận; đơn vị công tác của nhân sự → Đơn vị nhận (trạng thái hợp đồng, "Đang công tác" giữ nguyên); thêm 1 dòng lịch sử lưu Số QĐ, Ngày QĐ, Ngày hiệu lực |
| Đơn vị đã "Giải thể" / "Sáp nhập" | Chức năng "Sáp nhập đơn vị" bị vô hiệu hóa, "Đơn vị này không còn hoạt động" | Không thay đổi |
| Nhấn "Hủy" | Quay lại sơ đồ cơ cấu tổ chức | Không thay đổi |
| Một trường X2–X7 sai / trống | Chặn lưu, thông báo lỗi của trường sai đầu tiên (bảng b), đánh dấu trường đó | Không thay đổi |
| Tìm đơn vị không thỏa điều kiện X7 trong danh sách Đơn vị nhận | Đơn vị đó không có trong danh sách, không chọn được | Không thay đổi |
| Còn nhân sự giữ chức vụ quản lý | "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." | Không thay đổi |

#### Kiểm thử hộp đen

*Cách làm:* xét lần lượt từng biến X1–X7 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (trạng thái, đã có / chưa có trong CSDL, loại ký tự, để trống…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài / khoảng giá trị; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**. Biên ngày được xét trong một tháng cố định: Ngày hiệu lực trong tháng `02/2026` (năm không nhuận, 28 ngày), Ngày quyết định trong tháng `01/2026` (31 ngày).

*Lưu ý về ngày:* như UC 1.10, hai ngày không bị ràng buộc với hôm nay nên biên ngày là biên "ngày có thật trong tháng", **không** phụ thuộc ngày chạy; tháng `01/2026`, `02/2026` chỉ là ví dụ. Nếu hệ thống bổ sung ràng buộc theo hôm nay, giá trị biên phải tính theo ngày chạy thực tế (hôm qua / hôm nay / ngày mai) và dịch lại khi chạy.

**a) Xét biến X1 – Đơn vị cần sáp nhập**

*Ràng buộc:* đơn vị đã có trên cây; "Đang hoạt động"; không còn nhân sự giữ chức vụ quản lý.

*Phân vùng tương đương:* gộp ràng buộc về trạng thái, ràng buộc "không còn nhân sự giữ chức vụ quản lý trong CSDL" và việc có / không có đơn vị con (cho đầu ra khác nhau) để các vùng rời nhau – mỗi đơn vị thuộc đúng một vùng.

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | "Đang hoạt động", không còn nhân sự giữ chức vụ quản lý, **không có** đơn vị con | Có | `Phòng Thiết bị` (2 nhân sự) | Sáp nhập; chỉ nhân sự được chuyển sang đơn vị nhận |
| X1-V2 | "Đang hoạt động", không còn nhân sự giữ chức vụ quản lý, **có** đơn vị con, **không** có nhân sự trực tiếp | Có | `Khoa Cơ khí` (2 đơn vị con `Bộ môn Kỹ thuật cơ khí`, `Bộ môn Ô tô`) | Sáp nhập; đơn vị con chuyển sang dưới đơn vị nhận |
| X1-V3 | "Đang hoạt động", không còn nhân sự giữ chức vụ quản lý, có **cả** nhân sự trực tiếp **và** đơn vị con | Có | `Viện Thủy điện và Năng lượng tái tạo` (2 nhân sự trực tiếp, 1 đơn vị con `Phòng thí nghiệm Thủy lực`) | Sáp nhập; nhân sự **và** đơn vị con đều chuyển sang đơn vị nhận |
| X1-N1 | Đơn vị đã giải thể | Không | `Trung tâm Tin học` | Chức năng bị vô hiệu hóa, "Đơn vị này không còn hoạt động" |
| X1-N2 | Đơn vị đã sáp nhập | Không | `Phòng Quản trị` | Như X1-N1 |
| X1-N3 | "Đang hoạt động" nhưng còn nhân sự giữ chức vụ quản lý | Không | `Phòng Đào tạo` (có "Trưởng phòng") | "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." |

*Giá trị biên:* không có – đơn vị là tập không có thứ tự.

*Bảng quyết định của biến X1:*

*Giải thích:* ba vùng hợp lệ tách theo **đầu ra** của RB5 (chỉ chuyển nhân sự / chỉ chuyển đơn vị con / chuyển cả hai). X1-V3 cần riêng vì lỗi hay gặp là hệ thống chỉ xử lý một trong hai loại đối tượng (ví dụ chuyển nhân sự nhưng quên chuyển đơn vị con) – X1-V1 và X1-V2 không phát hiện được lỗi này.

*Chốt:* biến X1 có **6 vùng** (3 hợp lệ X1-V1, X1-V2, X1-V3; 3 không hợp lệ X1-N1, X1-N2, X1-N3).

- **C1:** Đơn vị "Đang hoạt động" (không thuộc X1-N1, X1-N2). **C2:** Không còn nhân sự giữ chức vụ quản lý (không thuộc X1-N3).
- **A1:** Vô hiệu hóa chức năng, báo "Đơn vị này không còn hoạt động". **A2:** Báo yêu cầu bãi nhiệm chức vụ quản lý. **A3:** Đơn vị hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X1-N1, X1-N2 | X1-N3 | X1-V1 (`Phòng Thiết bị`), X1-V2 (`Khoa Cơ khí`), X1-V3 (`Viện Thủy điện và Năng lượng tái tạo`) |
| Số giá trị | 2 | 1 | 3 |

*Kiểm tra đầy đủ:* R1 = 2, R2 = 1, R3 = 1 → 4 = 2².

*Kết luận biến X1:* **6 vùng** (3 hợp lệ, 3 không hợp lệ); bảng quyết định có 3 luật → **6 giá trị kiểm thử** (3 không hợp lệ, 3 hợp lệ).

**b) Xét biến X2 – Ngày hiệu lực**

*Ràng buộc:* bắt buộc; đúng định dạng `dd/mm/yyyy`; ngày có thật `1 ≤ ngày ≤ số ngày của tháng`.

*Phân vùng tương đương* (theo nội dung):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X2-V1 | Đúng định dạng `dd/mm/yyyy` (chỉ chữ số và dấu `/`) | Có | `14/02/2026` |
| X2-N1 | Để trống | Không | *(trống)* |
| X2-N2 | Sai định dạng (dùng dấu khác `/`, có chữ cái…) | Không | `14-02-2026` |

*Giá trị biên* của phần ngày (khoảng đóng `1..28` trong tháng 02/2026, bước 1 ngày; `nom` = `(1 + 28) / 2 = 14,5`, làm tròn xuống 14), chỉ có nghĩa với dữ liệu thuộc X2-V1:

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `00/02/2026` | `01/02/2026` | `02/02/2026` | `14/02/2026` | `27/02/2026` | `28/02/2026` | `29/02/2026` |

*Bảng quyết định của biến X2:*

- **C1:** Có nhập ngày. **C2:** Đúng định dạng `dd/mm/yyyy`. **C3:** Ngày có thật (`1 ≤ ngày ≤ 28`).
- **A1:** "Ngày hiệu lực không được để trống". **A2:** "Ngày hiệu lực không hợp lệ". **A3:** Ngày hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X2-N1 | X2-N2 | min- = `00/02/2026`, max+ = `29/02/2026` | min, min+, nom, max-, max |
| Số giá trị | 1 | 1 | 2 | 5 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → 8 = 2³.

*Kết luận biến X2:* **3 vùng** (1 hợp lệ X2-V1; 2 không hợp lệ X2-N1, X2-N2); kết hợp với biên, bảng quyết định có 4 luật → **9 giá trị kiểm thử** (4 không hợp lệ, 5 hợp lệ).

**c) Xét biến X3 – Số quyết định**

*Ràng buộc:* bắt buộc; chỉ chữ cái, chữ số, dấu `/`, dấu `-` *(giả định)*; `1 ≤ độ dài ≤ 50` sau khi bỏ khoảng trắng đầu/cuối.

*Phân vùng tương đương* (theo nội dung):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X3-V1 | Chỉ chữ cái, chữ số, `/`, `-` | Có | `2150/QĐ-ĐHTL-TCCB-SN-2026` |
| X3-N1 | Có ký tự khác (`# @ $ %`, khoảng trắng ở giữa…) | Không | `2150/QĐ-ĐHTL@2026`; `2150/QĐ ĐHTL` (khoảng trắng ở giữa) |
| X3-N2 | Không có dữ liệu: để trống hoặc chỉ gồm khoảng trắng | Không | *(trống)*; `   ` (3 khoảng trắng) |

*Giải thích:* như UC 1.10 – khoảng trắng ở giữa chuỗi không bị bỏ nên là ký tự không hợp lệ (X3-N1); chuỗi chỉ gồm khoảng trắng sau khi bỏ đầu/cuối có độ dài 0 nên thuộc "trống" (X3-N2).

*Giá trị biên* của độ dài (khoảng đóng `1..50`, bước 1 ký tự; `nom` = `(1 + 50) / 2 = 25,5`, làm tròn xuống 25), chỉ có nghĩa với dữ liệu thuộc X3-V1. Ký hiệu `X×n` là chuỗi gồm n chữ `X`:

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 0 (trùng X3-N2) | 1: `8` | 2: `85` | 25: `2150/QĐ-ĐHTL-TCCB-SN-2026` | 49: nom + `X×24` | 50: nom + `X×25` | 51: nom + `X×26` |

*Giá trị đặc biệt:* `"  85  "` (khoảng trắng đầu/cuối) – theo đặc tả khoảng trắng đầu/cuối bị bỏ nên được chấp nhận, độ dài tính là 2 và lịch sử lưu `85`.

*Bảng quyết định của biến X3:*

- **C1:** Có dữ liệu (không thuộc X3-N2). **C2:** Chỉ gồm chữ cái, chữ số, `/`, `-` (X3-V1). **C3:** Độ dài ≤ 50.
- **A1:** "Số quyết định không được để trống". **A2:** "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". **A3:** "Số quyết định không được vượt quá 50 ký tự". **A4:** Số quyết định hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X3-N2 (trống; chỉ khoảng trắng) | X3-N1 (`@`; khoảng trắng ở giữa) | max+ = 51 | min = 1, min+ = 2, nom = 25, max- = 49, max = 50; giá trị đặc biệt `"  85  "` |
| Số giá trị | 2 | 2 | 1 | 6 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X3:* **3 vùng** (1 hợp lệ X3-V1; 2 không hợp lệ X3-N1, X3-N2); kết hợp với biên, bảng quyết định có 4 luật → **11 giá trị kiểm thử** (5 không hợp lệ, 6 hợp lệ).

**d) Xét biến X4 – Ngày quyết định**

*Ràng buộc:* như X2; giá trị kiểm thử lấy trong tháng 01/2026 (31 ngày) để luôn ≤ Ngày hiệu lực (RB6).

*Phân vùng tương đương:* X4-V1 đúng định dạng (`16/01/2026`); X4-N1 để trống; X4-N2 sai định dạng (`16-01-2026`).

*Giá trị biên* của phần ngày (khoảng đóng `1..31`; `nom` = `(1 + 31) / 2` = 16):

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `00/01/2026` | `01/01/2026` | `02/01/2026` | `16/01/2026` | `30/01/2026` | `31/01/2026` | `32/01/2026` |

*Bảng quyết định của biến X4:* giống X2 – **C1** có nhập, **C2** đúng định dạng, **C3** ngày có thật (`1 ≤ ngày ≤ 31`); **A1** "Ngày quyết định không được để trống", **A2** "Ngày quyết định không hợp lệ", **A3** hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X4-N1 | X4-N2 | min- = `00/01/2026`, max+ = `32/01/2026` | min, min+, nom, max-, max |
| Số giá trị | 1 | 1 | 2 | 5 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X4:* **3 vùng** (1 hợp lệ X4-V1; 2 không hợp lệ X4-N1, X4-N2); kết hợp với biên, bảng quyết định có 4 luật → **9 giá trị kiểm thử** (4 không hợp lệ, 5 hợp lệ).

**e) Xét biến X5 – File quyết định**

*Ràng buộc:* bắt buộc đính kèm. *Phân vùng:* X5-V1 đã đính kèm (`QD_2150_SapNhap.pdf`); X5-N1 chưa đính kèm. *Giá trị biên:* không có.

*Kết luận biến X5:* **2 vùng** (1 hợp lệ, 1 không hợp lệ) → **2 giá trị kiểm thử**.

**f) Xét biến X6 – Lý do**

*Ràng buộc:* bắt buộc chọn một trong 3 giá trị. *Phân vùng:* X6-V1 đã chọn (đại diện `Sáp nhập`; ca TC_UC1.12_35 dùng `Khác`, ca TC_UC1.12_37 dùng `Tái cơ cấu` để phủ thêm giá trị, không phát sinh ca riêng cho X6); X6-N1 chưa chọn. *Giá trị biên:* không có (danh sách không có thứ tự).

*Kết luận biến X6:* **2 vùng** (1 hợp lệ, 1 không hợp lệ) → **2 giá trị kiểm thử**.

**g) Xét biến X7 – Đơn vị nhận sáp nhập**

*Ràng buộc:* bắt buộc; đơn vị đang hoạt động, không phải đơn vị nút, không phải chính đơn vị cần sáp nhập hoặc đơn vị trực thuộc; danh sách chỉ liệt kê đơn vị thỏa điều kiện.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X7-V1 | Đơn vị đang hoạt động, không phải đơn vị nút, nằm ngoài cây con của đơn vị cần sáp nhập | Có | `Phòng Hành chính` (ca có đơn vị con dùng `Khoa Điện - Điện tử`) |
| X7-N1 | Để trống | Không | *(trống)* |
| X7-N2 | Đơn vị đã giải thể / sáp nhập | Không | `Trung tâm Tin học` |
| X7-N3 | Đơn vị nút | Không | `Phòng thí nghiệm Phần mềm` |
| X7-N4 | Chính đơn vị cần sáp nhập hoặc đơn vị trực thuộc của nó | Không | `Phòng Thiết bị` (khi sáp nhập `Phòng Thiết bị`); `Bộ môn Ô tô` (đơn vị con, khi sáp nhập `Khoa Cơ khí`) |

*Giải thích:* X7-N4 gộp hai trường hợp dễ cài đặt khác nhau – chặn "chính đơn vị" chỉ cần so sánh mã, còn chặn "đơn vị trực thuộc" phải duyệt cây con (nếu cho chọn, đơn vị con sẽ thành cha của chính nó, tạo vòng trên cây). Vì vậy lấy một đại diện cho mỗi trường hợp.

*Giá trị biên:* không có (danh sách không có thứ tự).

*Bảng quyết định của biến X7:*

- **C1:** Có chọn Đơn vị nhận. **C2:** Đơn vị định chọn thỏa điều kiện (đang hoạt động, không nút, ngoài cây con).
- **A1:** "Đơn vị nhận sáp nhập không được để trống". **A2:** Đơn vị không có trong danh sách, không chọn được. **A3:** Đơn vị nhận hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X7-N1 | X7-N2, X7-N3, X7-N4 (×2: chính đơn vị, đơn vị con) | X7-V1 |
| Số giá trị | 1 | 4 | 1 |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2².

*Kết luận biến X7:* **5 vùng** (1 hợp lệ X7-V1; 4 không hợp lệ X7-N1…N4); bảng quyết định có 3 luật → **6 giá trị kiểm thử** (5 không hợp lệ, 1 hợp lệ).

**h) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của bảng quyết định từng biến ở mục a–g); thứ tự điều kiện là thứ tự kiểm tra ở RB1–RB4.

- **C1:** Đơn vị "Đang hoạt động" (X1-C1). **C2:** Người dùng nhấn "Lưu xác nhận", không nhấn "Hủy". **C3:** Ngày hiệu lực hợp lệ (X2-R4). **C4:** Số quyết định hợp lệ (X3-R4). **C5:** Ngày quyết định hợp lệ (X4-R4). **C6:** Đã đính kèm file (X5-V1). **C7:** Đã chọn lý do (X6-V1). **C8:** Đơn vị nhận hợp lệ (X7-R3). **C9:** Không còn nhân sự giữ chức vụ quản lý (X1-C2).
- **A1:** Vô hiệu hóa chức năng, "Đơn vị này không còn hoạt động". **A2:** Quay lại sơ đồ cơ cấu tổ chức, không lưu. **A3:** Báo lỗi Ngày hiệu lực (A1–A2 của X2). **A4:** Báo lỗi Số quyết định (A1–A3 của X3). **A5:** Báo lỗi Ngày quyết định (A1–A2 của X4). **A6:** "Vui lòng đính kèm file quyết định". **A7:** "Vui lòng chọn lý do sáp nhập". **A8:** Lỗi Đơn vị nhận (A1–A2 của X7). **A9:** "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập.". **A10:** Sáp nhập thành công.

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
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 | A7 | A8 | A9 | A10 |
| Giá trị kiểm thử (từ mục a–g) | X1-N1, X1-N2 | dữ liệu hợp lệ | X2-R1, R2, R3; RB3 (hai trường sai) | X3-R1 (×2), R2 (×2), R3 | X4-R1, R2, R3 | X5-N1 | X6-N1 | X7-R1, R2 (×4) | X1-N3 | các giá trị hợp lệ của X1–X7 |
| Số ca kiểm thử | 2 | 1 | 5 | 5 | 4 | 1 | 1 | 5 | 1 | 16 |

*Kiểm tra đầy đủ:* 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 512 = 2⁹.

*Vì sao một luật có nhiều ca:* số ca của mỗi luật = số giá trị kiểm thử không hợp lệ của biến tương ứng ở mục a–g (mỗi giá trị một ca, chỉ thay một giá trị so với bộ D); riêng R3 có thêm TC_UC1.12_41 cố ý sai **hai** trường để kiểm tra RB3 (chỉ báo trường sai đầu tiên).

*Số ca của luật R10 (thành công):* theo quy tắc giá trị biên, mỗi lần chỉ cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: X1 `Phòng Thiết bị` (X1-V1), X2 nom, X3 nom, X4 nom, X5-V1, X6 `Sáp nhập`, X7 `Phòng Hành chính`.
- X2 chạy qua min, min+, max-, max: **4** ca. X3 chạy qua min, min+, max-, max: **4** ca. X4 chạy qua min, min+, max-, max: **4** ca.
- X1 nhận 2 vùng hợp lệ còn lại: X1-V2 (`Khoa Cơ khí` có 2 đơn vị con, Đơn vị nhận `Khoa Điện - Điện tử`, Lý do `Khác`) và X1-V3 (`Viện Thủy điện và Năng lượng tái tạo` có cả nhân sự và đơn vị con, Lý do `Tái cơ cấu`): **2** ca.
- 1 ca giá trị đặc biệt của X3: Số quyết định `"  85  "` (bỏ khoảng trắng đầu/cuối): **1** ca.
- R10 = 1 + 4 + 4 + 4 + 2 + 1 = **16** ca; mọi giá trị hợp lệ của X1–X7 đều xuất hiện ít nhất một lần (X6 phủ cả `Sáp nhập`, `Khác`, `Tái cơ cấu`).

*Kết luận:* bảng quyết định có 10 luật, suy ra **2 + 1 + 5 + 5 + 4 + 1 + 1 + 5 + 1 + 16 = 41 ca kiểm thử** (25 ca không hợp lệ / hủy, 16 ca thành công).

*Ngoài phạm vi hộp đen giao diện (RB7):* (1) thông báo máy chủ "Đơn vị nhận sáp nhập không hợp lệ" không tạo ra được qua giao diện vì danh sách Đơn vị nhận đã lọc bỏ mọi đơn vị không thỏa X7 (TC_UC1.12_18–20, TC_UC1.12_36 chỉ kiểm tra được việc lọc); (2) giá trị trả về "số nhân sự đã chuyển" là kết quả của hàm `mergeOrgUnit`, giao diện không hiển thị. Cả hai được kiểm tra ở kiểm thử đơn vị hàm `mergeOrgUnit` (gọi trực tiếp với `targetId` không hợp lệ và kiểm tra `{ moved: n }`); ở hộp đen, số nhân sự được chuyển được kiểm tra gián tiếp qua đơn vị công tác của từng nhân sự (TC_UC1.12_22, TC_UC1.12_37).

**i) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* "bộ D" = Đơn vị `Phòng Thiết bị`, Ngày hiệu lực `14/02/2026`, Số quyết định `2150/QĐ-ĐHTL-TCCB-SN-2026` (25 ký tự), Ngày quyết định `16/01/2026`, File `QD_2150_SapNhap.pdf`, Lý do `Sáp nhập`, Đơn vị nhận `Phòng Hành chính`. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với bộ D (riêng TC_UC1.12_41 cố ý thay hai giá trị để kiểm tra RB3). CSDL có sẵn: `Phòng Thiết bị` (đang hoạt động, không có đơn vị con, 2 nhân sự `CB2026011`, `CB2026013` hợp đồng "Còn hiệu lực", "Đang công tác", không ai giữ chức vụ quản lý); `Khoa Cơ khí` (đang hoạt động, 2 đơn vị con `Bộ môn Kỹ thuật cơ khí`, `Bộ môn Ô tô`, không có nhân sự trực tiếp – nhân sự thuộc các bộ môn); `Viện Thủy điện và Năng lượng tái tạo` (đang hoạt động, 2 nhân sự trực tiếp `CB2026021`, `CB2026022` hợp đồng "Còn hiệu lực", "Đang công tác", 1 đơn vị con đang hoạt động `Phòng thí nghiệm Thủy lực` có 1 nhân sự `CB2026023`; không ai giữ chức vụ quản lý); `Phòng Hành chính`, `Khoa Điện - Điện tử` (đang hoạt động); `Phòng Đào tạo` (có nhân sự giữ chức vụ "Trưởng phòng"); `Trung tâm Tin học` (Giải thể); `Phòng Quản trị` (Sáp nhập); `Phòng thí nghiệm Phần mềm` (đơn vị nút). Trước mỗi ca thành công, CSDL được khôi phục về trạng thái trên. Ký hiệu `X×n` là chuỗi gồm n chữ `X`.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.12_01** | Đơn vị đã giải thể | R1 – X1-N1 | 1. Vào "Cơ cấu tổ chức", chọn đơn vị trên cây.<br>2. Quan sát / nhấn "Sáp nhập đơn vị". | Đơn vị: `Trung tâm Tin học` (Giải thể) | Chức năng "Sáp nhập đơn vị" bị vô hiệu hóa; báo "Đơn vị này không còn hoạt động"; không mở biểu mẫu. |
| **TC_UC1.12_02** | Đơn vị đã sáp nhập | R1 – X1-N2 | Như TC_UC1.12_01. | Đơn vị: `Phòng Quản trị` (Sáp nhập) | Như TC_UC1.12_01. |
| **TC_UC1.12_03** | Nhấn "Hủy" trên biểu mẫu | R2 | 1. Chọn `Phòng Thiết bị` → "Sáp nhập đơn vị".<br>2. Nhập bộ D.<br>3. Nhấn "Hủy". | Bộ D | Quay lại sơ đồ cơ cấu tổ chức; `Phòng Thiết bị` vẫn "Đang hoạt động", 2 nhân sự vẫn thuộc `Phòng Thiết bị`. |
| **TC_UC1.12_04** | Ngày hiệu lực để trống | R3 – X2-R1 | 1. Chọn `Phòng Thiết bị` → "Sáp nhập đơn vị".<br>2. Nhập bộ D, thay trường như cột Dữ liệu.<br>3. Nhấn "Lưu xác nhận". | Ngày hiệu lực: *(trống)* | Báo "Ngày hiệu lực không được để trống"; đánh dấu trường; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_05** | Ngày hiệu lực sai định dạng | R3 – X2-R2 | Như TC_UC1.12_04. | Ngày hiệu lực: `14-02-2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_06** | Ngày hiệu lực ngày 00 (min-) | R3 – X2-R3 | Như TC_UC1.12_04. | Ngày hiệu lực: `00/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_07** | Ngày hiệu lực 29/02/2026 (max+) | R3 – X2-R3 | Như TC_UC1.12_04. | Ngày hiệu lực: `29/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_08** | Số quyết định để trống | R4 – X3-R1 | Như TC_UC1.12_04. | Số quyết định: *(trống)* | Báo "Số quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_09** | Số quyết định có ký tự đặc biệt | R4 – X3-R2 | Như TC_UC1.12_04. | Số quyết định: `2150/QĐ-ĐHTL@2026` | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_10** | Số quyết định 51 ký tự (max+) | R4 – X3-R3 | Như TC_UC1.12_04. | Số quyết định: `2150/QĐ-ĐHTL-TCCB-SN-2026` + `X×26` | Báo "Số quyết định không được vượt quá 50 ký tự"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_11** | Ngày quyết định để trống | R5 – X4-R1 | Như TC_UC1.12_04. | Ngày quyết định: *(trống)* | Báo "Ngày quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_12** | Ngày quyết định sai định dạng | R5 – X4-R2 | Như TC_UC1.12_04. | Ngày quyết định: `16-01-2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_13** | Ngày quyết định ngày 00 (min-) | R5 – X4-R3 | Như TC_UC1.12_04. | Ngày quyết định: `00/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_14** | Ngày quyết định 32/01/2026 (max+) | R5 – X4-R3 | Như TC_UC1.12_04. | Ngày quyết định: `32/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_15** | Chưa đính kèm file quyết định | R6 – X5-N1 | Như TC_UC1.12_04. | File: *(không đính kèm)* | Báo "Vui lòng đính kèm file quyết định"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_16** | Chưa chọn lý do | R7 – X6-N1 | Như TC_UC1.12_04. | Lý do: *(chưa chọn)* | Báo "Vui lòng chọn lý do sáp nhập"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_17** | Đơn vị nhận để trống | R8 – X7-R1 | Như TC_UC1.12_04. | Đơn vị nhận: *(trống)* | Báo "Đơn vị nhận sáp nhập không được để trống"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_18** | Tìm đơn vị đã giải thể trong danh sách Đơn vị nhận | R8 – X7-R2 (X7-N2) | 1. Chọn `Phòng Thiết bị` → "Sáp nhập đơn vị".<br>2. Nhập bộ D (trừ Đơn vị nhận).<br>3. Mở danh sách Đơn vị nhận, tìm đơn vị như cột Dữ liệu. | Tìm: `Trung tâm Tin học` | `Trung tâm Tin học` không có trong danh sách, không chọn được. |
| **TC_UC1.12_19** | Tìm đơn vị nút trong danh sách Đơn vị nhận | R8 – X7-R2 (X7-N3) | Như TC_UC1.12_18. | Tìm: `Phòng thí nghiệm Phần mềm` | `Phòng thí nghiệm Phần mềm` không có trong danh sách, không chọn được. |
| **TC_UC1.12_20** | Tìm chính đơn vị cần sáp nhập trong danh sách Đơn vị nhận | R8 – X7-R2 (X7-N4) | Như TC_UC1.12_18. | Tìm: `Phòng Thiết bị` | `Phòng Thiết bị` không có trong danh sách, không chọn được. |
| **TC_UC1.12_21** | Đơn vị còn nhân sự giữ chức vụ quản lý | R9 – X1-N3 | 1. Chọn `Phòng Đào tạo` → "Sáp nhập đơn vị".<br>2. Nhập bộ D (trừ đơn vị), nhấn "Lưu xác nhận". | Đơn vị: `Phòng Đào tạo` (có "Trưởng phòng") | Báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập."; dữ liệu không đổi. |
| **TC_UC1.12_22** | Sáp nhập thành công – giá trị danh nghĩa | R10 – nom | 1. Chọn `Phòng Thiết bị` → "Sáp nhập đơn vị".<br>2. Nhập bộ D.<br>3. Nhấn "Lưu xác nhận". | Bộ D | Báo "Sáp nhập thành công"; `Phòng Thiết bị` "Sáp nhập"; 2 nhân sự `CB2026011`, `CB2026013` chuyển sang `Phòng Hành chính`, giữ nguyên trạng thái hợp đồng và "Đang công tác"; lịch sử lưu đúng Số QĐ, Ngày QĐ, Ngày hiệu lực đã nhập. |
| **TC_UC1.12_23** | Ngày hiệu lực 01/02/2026 (min) | R10 – X2 min | Như TC_UC1.12_22. | Ngày hiệu lực: `01/02/2026` | Như TC_UC1.12_22. |
| **TC_UC1.12_24** | Ngày hiệu lực 02/02/2026 (min+) | R10 – X2 min+ | Như TC_UC1.12_22. | Ngày hiệu lực: `02/02/2026` | Như TC_UC1.12_22. |
| **TC_UC1.12_25** | Ngày hiệu lực 27/02/2026 (max-) | R10 – X2 max- | Như TC_UC1.12_22. | Ngày hiệu lực: `27/02/2026` | Như TC_UC1.12_22. |
| **TC_UC1.12_26** | Ngày hiệu lực 28/02/2026 (max) | R10 – X2 max | Như TC_UC1.12_22. | Ngày hiệu lực: `28/02/2026` | Như TC_UC1.12_22. |
| **TC_UC1.12_27** | Số quyết định 1 ký tự (min) | R10 – X3 min | Như TC_UC1.12_22. | Số quyết định: `8` | Như TC_UC1.12_22; lịch sử lưu Số QĐ `8`. |
| **TC_UC1.12_28** | Số quyết định 2 ký tự (min+) | R10 – X3 min+ | Như TC_UC1.12_22. | Số quyết định: `85` | Như TC_UC1.12_22; lịch sử lưu Số QĐ `85`. |
| **TC_UC1.12_29** | Số quyết định 49 ký tự (max-) | R10 – X3 max- | Như TC_UC1.12_22. | Số quyết định: `2150/QĐ-ĐHTL-TCCB-SN-2026` + `X×24` | Như TC_UC1.12_22; lịch sử lưu đủ 49 ký tự. |
| **TC_UC1.12_30** | Số quyết định 50 ký tự (max) | R10 – X3 max | Như TC_UC1.12_22. | Số quyết định: `2150/QĐ-ĐHTL-TCCB-SN-2026` + `X×25` | Như TC_UC1.12_22; lịch sử lưu đủ 50 ký tự. |
| **TC_UC1.12_31** | Ngày quyết định 01/01/2026 (min) | R10 – X4 min | Như TC_UC1.12_22. | Ngày quyết định: `01/01/2026` | Như TC_UC1.12_22. |
| **TC_UC1.12_32** | Ngày quyết định 02/01/2026 (min+) | R10 – X4 min+ | Như TC_UC1.12_22. | Ngày quyết định: `02/01/2026` | Như TC_UC1.12_22. |
| **TC_UC1.12_33** | Ngày quyết định 30/01/2026 (max-) | R10 – X4 max- | Như TC_UC1.12_22. | Ngày quyết định: `30/01/2026` | Như TC_UC1.12_22. |
| **TC_UC1.12_34** | Ngày quyết định 31/01/2026 (max) | R10 – X4 max | Như TC_UC1.12_22. | Ngày quyết định: `31/01/2026` | Như TC_UC1.12_22. |
| **TC_UC1.12_35** | Sáp nhập đơn vị có đơn vị con | R10 – X1-V2 | 1. Chọn `Khoa Cơ khí` → "Sáp nhập đơn vị"; kiểm tra danh sách 2 đơn vị con.<br>2. Nhập bộ D, thay Đơn vị nhận và Lý do như cột Dữ liệu.<br>3. Nhấn "Lưu xác nhận". | Đơn vị: `Khoa Cơ khí`; Đơn vị nhận: `Khoa Điện - Điện tử`; Lý do: `Khác` | Báo "Sáp nhập thành công"; `Khoa Cơ khí` "Sáp nhập"; `Bộ môn Kỹ thuật cơ khí`, `Bộ môn Ô tô` vẫn "Đang hoạt động", hiển thị dưới `Khoa Điện - Điện tử` trên cây; nhân sự của 2 bộ môn vẫn thuộc bộ môn đó (khoa không có nhân sự trực tiếp nên không có nhân sự nào được chuyển). |
| **TC_UC1.12_36** | Tìm đơn vị con của đơn vị cần sáp nhập trong danh sách Đơn vị nhận | R8 – X7-R2 (X7-N4, đơn vị trực thuộc) | 1. Chọn `Khoa Cơ khí` → "Sáp nhập đơn vị".<br>2. Nhập bộ D (trừ đơn vị và Đơn vị nhận).<br>3. Mở danh sách Đơn vị nhận, tìm đơn vị như cột Dữ liệu. | Đơn vị: `Khoa Cơ khí`; tìm: `Bộ môn Ô tô` | `Bộ môn Ô tô` (và `Bộ môn Kỹ thuật cơ khí`, `Khoa Cơ khí`) không có trong danh sách, không chọn được. |
| **TC_UC1.12_37** | Sáp nhập đơn vị có cả nhân sự và đơn vị con | R10 – X1-V3 (RB5) | 1. Chọn `Viện Thủy điện và Năng lượng tái tạo` → "Sáp nhập đơn vị"; kiểm tra danh sách đơn vị con (`Phòng thí nghiệm Thủy lực`).<br>2. Nhập bộ D, thay Đơn vị nhận và Lý do như cột Dữ liệu.<br>3. Nhấn "Lưu xác nhận". | Đơn vị: `Viện Thủy điện và Năng lượng tái tạo`; Đơn vị nhận: `Khoa Điện - Điện tử`; Lý do: `Tái cơ cấu` | Báo "Sáp nhập thành công"; viện "Sáp nhập"; 2 nhân sự `CB2026021`, `CB2026022` chuyển sang `Khoa Điện - Điện tử`, giữ nguyên trạng thái hợp đồng và "Đang công tác"; `Phòng thí nghiệm Thủy lực` vẫn "Đang hoạt động", hiển thị dưới `Khoa Điện - Điện tử`; `CB2026023` vẫn thuộc `Phòng thí nghiệm Thủy lực`. |
| **TC_UC1.12_38** | Số quyết định chỉ gồm khoảng trắng | R4 – X3-R1 (X3-N2) | Như TC_UC1.12_04. | Số quyết định: `   ` (3 khoảng trắng) | Báo "Số quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_39** | Số quyết định có khoảng trắng ở giữa | R4 – X3-R2 (X3-N1) | Như TC_UC1.12_04. | Số quyết định: `2150/QĐ ĐHTL` | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_40** | Số quyết định có khoảng trắng đầu/cuối được bỏ | R10 – X3 giá trị đặc biệt | Như TC_UC1.12_22. | Số quyết định: `"  85  "` (2 khoảng trắng + `85` + 2 khoảng trắng) | Như TC_UC1.12_22; lịch sử lưu Số QĐ `85` (không còn khoảng trắng đầu/cuối). |
| **TC_UC1.12_41** | Hai trường sai cùng lúc – chỉ báo trường đầu tiên | R3 – X2-R1 (RB3) | Như TC_UC1.12_04. | Ngày hiệu lực: *(trống)*, Đơn vị nhận: *(trống)* (các trường khác như bộ D) | Chỉ báo "Ngày hiệu lực không được để trống" (trường sai đầu tiên theo RB3); **không** báo lỗi Đơn vị nhận; Số QĐ, Ngày QĐ, File, Lý do đã nhập vẫn được giữ; đơn vị vẫn "Đang hoạt động". |

**j) Sơ đồ chuyển trạng thái của đơn vị (dùng chung UC 1.8, 1.10, 1.12)**

Ba Use Case cùng thay đổi một thuộc tính của đơn vị – **trạng thái** – nên ghép thành một máy trạng thái hữu hạn và kiểm thử bằng kỹ thuật sơ đồ chuyển trạng thái (§I.4 của bài giảng).

*Trạng thái:* (0) **Chưa tồn tại** – trạng thái khởi đầu giả, đơn vị chưa có trong CSDL; (1) **Đang hoạt động**; (2) **Giải thể** – trạng thái kết thúc; (3) **Sáp nhập** – trạng thái kết thúc. "Giải thể" và "Sáp nhập" là trạng thái kết thúc vì không Use Case nào đưa đơn vị trở lại "Đang hoạt động" (bản ghi chỉ đổi trạng thái, không xóa).

*Sự kiện:* **E1** *Tạo mới* đơn vị (UC 1.8, tác động lên chính đơn vị mới); **E2** *Thêm đơn vị con* (UC 1.8, tác động lên đơn vị cha); **E3** *Giải thể* (UC 1.10); **E4** *Sáp nhập* (UC 1.12).

*Bảng trạng thái* (hàng = trạng thái, cột = sự kiện, ô = trạng thái kế tiếp; `–` = chuyển không hợp lệ, hệ thống phải chặn):

| Trạng thái \ Sự kiện | E1 Tạo mới | E2 Thêm đơn vị con | E3 Giải thể | E4 Sáp nhập |
| :--- | :---: | :---: | :---: | :---: |
| Chưa tồn tại (khởi đầu) | Đang hoạt động (T1) | – | – | – |
| Đang hoạt động | – | Đang hoạt động (T2) | Giải thể (T3) | Sáp nhập (T4) |
| Giải thể | – | – | – | – |
| Sáp nhập | – | – | – | – |

Bảng có 4 × 4 = 16 ô: **4 ô hợp lệ** (T1–T4) và **12 ô `–`**.

*Ca phủ chuyển hợp lệ:*

| Mã | Trạng thái hiện tại | Sự kiện | Trạng thái kế tiếp | Ca kiểm thử |
| :--- | :--- | :--- | :--- | :--- |
| T1 | Chưa tồn tại | Tạo mới (mã chưa có) | Đang hoạt động | TC_UC1.8_17 |
| T2 | Đang hoạt động | Thêm đơn vị con | Đang hoạt động (đơn vị cha không đổi, có thêm con) | TC_UC1.8_28 (cha `Khoa CNTT`) |
| T3 | Đang hoạt động | Giải thể | Giải thể | TC_UC1.10_22 |
| T4 | Đang hoạt động | Sáp nhập | Sáp nhập | TC_UC1.12_22 |

*Ca phủ chuyển không hợp lệ (ô `–`):*

| Trạng thái hiện tại | Sự kiện | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- |
| Giải thể | E2 Thêm đơn vị con | Chặn, "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập." | TC_UC1.8_01 |
| Sáp nhập | E2 Thêm đơn vị con | Như trên | TC_UC1.8_02 |
| Giải thể | E3 Giải thể | Chức năng bị vô hiệu hóa, "Đơn vị này không còn hoạt động" | TC_UC1.10_01 |
| Sáp nhập | E3 Giải thể | Như trên | TC_UC1.10_02 |
| Giải thể | E4 Sáp nhập | Chức năng bị vô hiệu hóa, "Đơn vị này không còn hoạt động" | TC_UC1.12_01 |
| Sáp nhập | E4 Sáp nhập | Như trên | TC_UC1.12_02 |
| Đang hoạt động | E1 Tạo mới (lại đơn vị đã có, cùng mã) | Chặn, "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | TC_UC1.8_15 |
| Giải thể | E1 Tạo mới (lại đơn vị đã có, cùng mã) | Như trên | TC_UC1.8_31 |
| Sáp nhập | E1 Tạo mới (lại đơn vị đã có, cùng mã) | Như trên – cùng lớp "mã của đơn vị không còn hoạt động" với TC_UC1.8_31, không thêm ca riêng | (TC_UC1.8_31) |
| Chưa tồn tại | E2, E3, E4 | Không thực hiện được qua giao diện (đơn vị chưa có thì không chọn được trên cây); máy chủ báo "Không tìm thấy đơn vị tổ chức" / "Đơn vị này không còn hoạt động" – kiểm tra ở kiểm thử đơn vị | – |

*Mức bao phủ đạt được:*

- **Mọi trạng thái** (mức của slide): TC_UC1.8_17 (Đang hoạt động), TC_UC1.10_22 (Giải thể), TC_UC1.12_22 (Sáp nhập) → 3/3 trạng thái thật được đi qua. *Vì sao 3 ca:* "Giải thể" và "Sáp nhập" đều là trạng thái kết thúc nên không có đường nào đi qua cả hai; mỗi ca xuất phát từ CSDL dựng sẵn (đơn vị đã "Đang hoạt động") và thực hiện đúng một chuyển, nên cần 1 ca cho mỗi trạng thái.
- **Mọi chuyển hợp lệ / 0-switch** *(mở rộng ngoài slide)*: 4/4 chuyển T1–T4 → 4 ca. *Vì sao 4 ca:* số ca = số chuyển hợp lệ vì mỗi ca chỉ thực hiện một chuyển; không thể ghép T3 với T4 trong một ca vì sau T3 đơn vị đã ở trạng thái kết thúc.
- **Chuyển không hợp lệ:** 8/12 ô `–` có ca riêng, 1 ô gộp lớp với TC_UC1.8_31, 3 ô của trạng thái "Chưa tồn tại" không tạo được qua giao diện (đã nêu lý do). Không có ca mới phát sinh – mọi chuyển đều đã có trong bảng ca của ba Use Case, nên tổng số ca của từng Use Case không đổi.

#### Kiểm thử hộp trắng

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `mergeOrgUnit(id, targetId)` – sáp nhập đơn vị `id` vào đơn vị `targetId`. Điểm cuối API tham chiếu: `POST /api/org-units/:id/merge`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function mergeOrgUnit(id, targetId) {
  const unit = await db.findUnit(id);                          // 1
  if (!unit || unit.status !== "active")                       // 2
    throw new Error("Đơn vị này không còn hoạt động");         // 3
  const target = await db.findUnit(targetId);                  // 4
  if (!target || target.id === id)                             // 5
    throw new Error("Đơn vị nhận sáp nhập không hợp lệ");      // 6
  const employees = await db.findEmployees(id);                // 7
  for (const emp of employees) {                               // 8
    await db.moveEmployee(emp.id, targetId);                   // 9
  }
  await db.updateStatus(id, "merged");                         // 10
  return { moved: employees.length };                          // 11
}
```

*Cách đánh số cho thống nhất:* số 1–11 ở trên là **số câu lệnh**, dùng cho đồ thị dòng điều khiển (mục b, e) và các đường đi WB, tcl; ở đó câu 8 `for (const emp of employees)` là **một** đỉnh quyết định (còn / hết nhân sự). Đồ thị dòng dữ liệu (mục h) đánh số **đỉnh** riêng 1–13 vì phải tách tham số thành đỉnh def và tách câu 8 thành **hai** đỉnh – đỉnh 9 (điều kiện lặp) và đỉnh 10 (phép gán ngầm `emp` = nhân sự tiếp theo) – để ghi được def của `emp`; bảng đầu mục h đối chiếu từng đỉnh với số câu lệnh.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: không tìm thấy / không active"| n3[3]
    n2 -->|"S: đang hoạt động"| n4[4]
    n4 --> n5{5}
    n5 -->|"Đ: đích không hợp lệ"| n6[6]
    n5 -->|"S: đích hợp lệ"| n7[7]
    n7 --> n8{8}
    n8 -->|"Đ: còn nhân sự"| n9[9]
    n9 --> n8
    n8 -->|"S: hết nhân sự"| n1011["10,11"]
    n3 --> E(((end)))
    n6 --> E
    n1011 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* câu 3 và câu 6 là hai lệnh `throw` trên hai nhánh khác nhau; câu 9 nằm trong thân vòng lặp nên đường thành công phải có đơn vị có ít nhất 1 nhân sự. Vì vậy cần 3 ca: WB_UC1.12_01 (thành công, 2 nhân sự), WB_UC1.12_02 (đến câu 3), WB_UC1.12_04 (đến câu 6); đầu ra mong đợi là lệnh `return` / `throw` cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.12_01 | start → 1 → 2 → 4 → 5 → 7 → 8 → 9 → 8 → 9 → 8 → 10 → 11 → end | `id` = Phòng Thiết bị (đang hoạt động, 2 nhân sự `CB2026011`, `CB2026013`), `targetId` = Phòng Hành chính | `{ moved: 2 }`; 2 nhân sự chuyển sang Phòng Hành chính; Phòng Thiết bị `merged` | Đúng như mong đợi |
| WB_UC1.12_02 | start → 1 → 2 → 3 → end | `id` = "id-khong-ton-tai", `targetId` = Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.12_04 | start → 1 → 2 → 4 → 5 → 6 → end | `id` = Phòng Thiết bị, `targetId` = "id-khong-ton-tai" | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |

**Độ bao phủ C1 = 11/11 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.12_01, WB_UC1.12_02, WB_UC1.12_04}** (3 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* WB_UC1.12_01 đi nhánh Sai ở câu 2, 5 và chuyển 2 nhân sự nên đi qua cả nhánh Đ và S của câu 8; WB_UC1.12_02, 04 lật câu 2, câu 5 sang nhánh Đúng. Ba ca này đã cho cả 3 điểm quyết định nhận đủ Đ và S.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!unit \|\| unit.status !== "active"` | WB_UC1.12_02 | WB_UC1.12_01, WB_UC1.12_04 |
| 5 | `!target \|\| target.id === id` | WB_UC1.12_04 | WB_UC1.12_01 |
| 8 | còn nhân sự chưa chuyển | WB_UC1.12_01 | WB_UC1.12_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.12_01 | start → 1 → 2 → 4 → 5 → 7 → 8 → 9 → 8 → 9 → 8 → 10 → 11 → end | `id` = Phòng Thiết bị (đang hoạt động, 2 nhân sự), `targetId` = Phòng Hành chính | `{ moved: 2 }`; Phòng Thiết bị `merged` | Đúng như mong đợi |
| WB_UC1.12_02 | start → 1 → 2 → 3 → end | `id` = "id-khong-ton-tai", `targetId` = Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.12_04 | start → 1 → 2 → 4 → 5 → 6 → end | `id` = Phòng Thiết bị, `targetId` = "id-khong-ton-tai" | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |

**Độ bao phủ C2 = 6/6 nhánh = 100%.**

*Kết luận C2:* bộ ca **{WB_UC1.12_01, WB_UC1.12_02, WB_UC1.12_04}** (3 ca) đạt C2 = 100%.

*Độ phức tạp V(G) và đường cơ sở* (nội dung ngoài slide, theo Pezze ch.12 "Path Testing"; tính trên đồ thị mục b, đếm cả đỉnh start, end): N = 12 đỉnh (start, 1, 2, 3, 4, 5, 6, 7, 8, 9, "10,11", end), E = 14 cạnh → **V(G) = 14 − 12 + 2 = 4**; kiểm tra lại: 3 điểm quyết định (2, 5, 8) + 1 = 4. Bốn đường cơ sở, mỗi đường sau có ít nhất một cạnh mới:

| Đường cơ sở | Đường đi | Cách có được | Cạnh mới | Ca |
|---|---|---|---|---|
| B1 | start → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → end | Đường cơ sở ban đầu (thành công, vòng lặp 0 lần) | – | WB_UC1.12_06 |
| B2 | start → 1 → 2 → 4 → 5 → 7 → 8 → 9 → 8 → 9 → 8 → 10 → 11 → end | Lật câu 8 của B1 (vào thân vòng lặp) | 8→9, 9→8 | WB_UC1.12_01 |
| B3 | start → 1 → 2 → 3 → end | Lật câu 2 của B1 | 2→3, 3→end | WB_UC1.12_02 |
| B4 | start → 1 → 2 → 4 → 5 → 6 → end | Lật câu 5 của B1 | 5→6, 6→end | WB_UC1.12_04 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.12_06 | start → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → end | `id` = Khoa Cơ khí (đang hoạt động, không có nhân sự trực tiếp), `targetId` = Khoa Điện - Điện tử | `{ moved: 0 }`; Khoa Cơ khí `merged` | Đúng như mong đợi |

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 2 tách thành **2a** `!unit`, **2b** `unit.status !== "active"`; câu 5 tách thành **5a** `!target`, **5b** `target.id === id`. Cả hai đều là `||`: điều kiện con thứ nhất Đúng thì không xét điều kiện con thứ hai.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2a{"2a: !unit"}
    n2a -->|Đ| n3[3]
    n2a -->|S| n2b{"2b: status ≠ active"}
    n2b -->|Đ| n3
    n2b -->|S| n4[4]
    n4 --> n5a{"5a: !target"}
    n5a -->|Đ| n6[6]
    n5a -->|S| n5b{"5b: target.id = id"}
    n5b -->|Đ| n6
    n5b -->|S| n7[7]
    n7 --> n8{8}
    n8 -->|Đ| n9[9]
    n9 --> n8
    n8 -->|S| n1011["10,11"]
    n3 --> E(((end)))
    n6 --> E
    n1011 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* câu 2 và câu 5 đều là `||`, điều kiện con thứ hai chỉ được xét khi điều kiện con thứ nhất Sai. Vì vậy thêm WB_UC1.12_03 (đơn vị tồn tại nhưng đã giải thể) để 2b = Đ, và WB_UC1.12_05 (đơn vị nhận tồn tại nhưng trùng chính đơn vị bị sáp nhập) để 5b = Đ.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2a | `!unit` | WB_UC1.12_02 | WB_UC1.12_01, WB_UC1.12_03, WB_UC1.12_04, WB_UC1.12_05 |
| 2b | `unit.status !== "active"` | WB_UC1.12_03 | WB_UC1.12_01, WB_UC1.12_04, WB_UC1.12_05 |
| 5a | `!target` | WB_UC1.12_04 | WB_UC1.12_01, WB_UC1.12_05 |
| 5b | `target.id === id` | WB_UC1.12_05 | WB_UC1.12_01 |
| 8 | còn nhân sự chưa chuyển | WB_UC1.12_01 | WB_UC1.12_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.12_01 | start → 1 → 2a → 2b → 4 → 5a → 5b → 7 → 8 → 9 → 8 → 9 → 8 → 10 → 11 → end | `id` = Phòng Thiết bị (đang hoạt động, 2 nhân sự), `targetId` = Phòng Hành chính | `{ moved: 2 }`; Phòng Thiết bị `merged` | Đúng như mong đợi |
| WB_UC1.12_02 | start → 1 → 2a → 3 → end | `id` = "id-khong-ton-tai", `targetId` = Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.12_03 | start → 1 → 2a → 2b → 3 → end | `id` = Trung tâm Tin học (đã giải thể), `targetId` = Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.12_04 | start → 1 → 2a → 2b → 4 → 5a → 6 → end | `id` = Phòng Thiết bị, `targetId` = "id-khong-ton-tai" | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |
| WB_UC1.12_05 | start → 1 → 2a → 2b → 4 → 5a → 5b → 6 → end | `id` = Phòng Thiết bị, `targetId` = Phòng Thiết bị (trùng chính nó) | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (2a, 2b, 5a, 5b, 8 đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.12_01, WB_UC1.12_02, WB_UC1.12_03, WB_UC1.12_04, WB_UC1.12_05}** (5 ca) đạt C3 = 100%.

**g) Kiểm thử vòng lặp (`for` ở câu 8)**

Số lần lặp = số nhân sự của đơn vị bị sáp nhập (danh sách do câu 7 trả về). Giả thiết một phòng có tối đa **n = 5** nhân sự, k = 3. Mọi ca dùng `id` = Phòng Thiết bị (đang hoạt động), `targetId` = Phòng Hành chính; ký hiệu `(9, 8)×m` là thân vòng lặp chạy m lần.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| tcl0 | 1, 2, 4, 5, 7, 8, 10, 11 | Đơn vị có 0 nhân sự | `{ moved: 0 }` | Đúng như mong đợi |
| tcl1 | 1, 2, 4, 5, 7, 8, 9, 8, 10, 11 | Đơn vị có 1 nhân sự | `{ moved: 1 }` | Đúng như mong đợi |
| tcl2 | 1, 2, 4, 5, 7, 8, (9, 8)×2, 10, 11 | Đơn vị có 2 nhân sự | `{ moved: 2 }` | Đúng như mong đợi |
| tclk (k = 3) | 1, 2, 4, 5, 7, 8, (9, 8)×3, 10, 11 | Đơn vị có 3 nhân sự | `{ moved: 3 }` | Đúng như mong đợi |
| tcl(n−1) | 1, 2, 4, 5, 7, 8, (9, 8)×4, 10, 11 | Đơn vị có 4 nhân sự | `{ moved: 4 }` | Đúng như mong đợi |
| tcln | 1, 2, 4, 5, 7, 8, (9, 8)×5, 10, 11 | Đơn vị có 5 nhân sự | `{ moved: 5 }` | Đúng như mong đợi |
| tcl(n+1) | 1, 2, 4, 5, 7, 8, (9, 8)×6, 10, 11 | Đơn vị có 6 nhân sự | `{ moved: 6 }` (mã không giới hạn số nhân sự) | Đúng như mong đợi |

**h) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `id`, `targetId`; đỉnh `if` và điều kiện lặp không def, không c-use, biến trong điều kiện ghi ở p-use của cạnh ra. Vòng `for (const emp of employees)` được hiểu như `while (còn nhân sự chưa duyệt) { emp = nhân sự tiếp theo; thân vòng lặp }`: điều kiện lặp là đỉnh 9 (Null), phép gán ngầm `emp` là đỉnh 10 – tương tự quy ước tách `for` thành các câu lệnh riêng. Đỉnh kết thúc là 4, 7 (`throw`) và 13 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `id`, `targetId` – def tham số |
| 2 | `const unit = await db.findUnit(id)` (câu 1) |
| 3 | `if (!unit \|\| unit.status !== "active")` (câu 2) |
| 4 | `throw new Error("Đơn vị này không còn hoạt động")` (câu 3) |
| 5 | `const target = await db.findUnit(targetId)` (câu 4) |
| 6 | `if (!target \|\| target.id === id)` (câu 5) |
| 7 | `throw new Error("Đơn vị nhận sáp nhập không hợp lệ")` (câu 6) |
| 8 | `const employees = await db.findEmployees(id)` (câu 7) |
| 9 | điều kiện lặp `for … of employees`: còn nhân sự chưa duyệt (câu 8) |
| 10 | `emp` = nhân sự tiếp theo của `employees` (câu 8, phép gán ngầm của `for … of`) |
| 11 | `await db.moveEmployee(emp.id, targetId)` (câu 9) |
| 12 | `await db.updateStatus(id, "merged")` (câu 10) |
| 13 | `return { moved: employees.length }` (câu 11) |

```mermaid
flowchart TD
    n1["1: id, targetId"] --> n2["2: unit = findUnit(id)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!unit OR status ≠ active"| n4(["4: throw"])
    n3 -->|"~(!unit OR status ≠ active)"| n5["5: target = findUnit(targetId)"]
    n5 --> n6{"6: Null"}
    n6 -->|"!target OR target.id = id"| n7(["7: throw"])
    n6 -->|"~(!target OR target.id = id)"| n8["8: employees = findEmployees(id)"]
    n8 --> n9{"9: Null"}
    n9 -->|"còn nhân sự trong employees"| n10["10: emp = nhân sự tiếp theo"]
    n10 --> n11["11: moveEmployee(emp.id, targetId)"]
    n11 --> n9
    n9 -->|"~(còn nhân sự trong employees)"| n12["12: updateStatus(id, merged)"]
    n12 --> n13(["13: return employees.length"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {id, targetId} | {} |
| 2 | {unit} | {id} |
| 3 | {} | {} |
| 4 | {} | {} |
| 5 | {target} | {targetId} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {employees} | {id} |
| 9 | {} | {} |
| 10 | {emp} | {employees} |
| 11 | {} | {emp, targetId} |
| 12 | {} | {id} |
| 13 | {} | {employees} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `2→3`, `5→6`, `8→9`, `10→11`, `11→9`, `12→13` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (3, 4) | `!unit \|\| unit.status !== "active"` | {unit} |
| (3, 5) | `~(!unit \|\| unit.status !== "active")` | {unit} |
| (6, 7) | `!target \|\| target.id === id` | {target, id} |
| (6, 8) | `~(!target \|\| target.id === id)` | {target, id} |
| (9, 10) | còn nhân sự chưa duyệt trong `employees` | {employees} |
| (9, 12) | `~`(còn nhân sự chưa duyệt trong `employees`) | {employees} |

*Các biến của hàm:* có **6 biến** – hai tham số `id`, `targetId` và bốn biến cục bộ `unit`, `target`, `employees`, `emp`.

*Các cặp def – use và du-path theo từng biến* (du-path tới c-use là simple path, du-path tới p-use là loop-free path rồi đi qua cạnh p-use):

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | id | 1 | c-use đỉnh 2 | 1-2 |
| 2 | id | 1 | c-use đỉnh 8 | 1-2-3-5-6-8 |
| 3 | id | 1 | c-use đỉnh 12 | 1-2-3-5-6-8-9-12 |
| 4 | id | 1 | p-use cạnh (6, 7) | 1-2-3-5-6-7 |
| 5 | id | 1 | p-use cạnh (6, 8) | 1-2-3-5-6-8 |
| 6 | targetId | 1 | c-use đỉnh 5 | 1-2-3-5 |
| 7 | targetId | 1 | c-use đỉnh 11 | 1-2-3-5-6-8-9-10-11 |
| 8 | unit | 2 | p-use cạnh (3, 4) | 2-3-4 |
| 9 | unit | 2 | p-use cạnh (3, 5) | 2-3-5 |
| 10 | target | 5 | p-use cạnh (6, 7) | 5-6-7 |
| 11 | target | 5 | p-use cạnh (6, 8) | 5-6-8 |
| 12 | employees | 8 | c-use đỉnh 10 | 8-9-10 |
| 13 | employees | 8 | c-use đỉnh 13 | 8-9-12-13 |
| 14 | employees | 8 | p-use cạnh (9, 10) | 8-9-10 |
| 15 | employees | 8 | p-use cạnh (9, 12) | 8-9-12 |
| 16 | emp | 10 | c-use đỉnh 11 | 10-11 |

*Kiểm tra def-clear và bất thường:* `id`, `targetId`, `unit`, `target`, `employees` chỉ được gán một lần nên mọi đường từ def tới use đều def-clear, kể cả các đường đi qua vòng lặp (ví dụ 8-9-10-11-9-12-13 vẫn def-clear với `employees`). `emp` được gán lại ở đỉnh 10 mỗi vòng lặp, nhưng giữa hai lần gán luôn có c-use ở đỉnh 11 (chuỗi hành động d – r – d), nên không có bất thường loại "gán rồi gán tiếp"; du-path 10-11 là def-clear. Không biến nào bị dùng trước khi gán, không def nào không có use → không có bất thường dòng dữ liệu.

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-5-6-8-9-10-11-9-10-11-9-12-13 (sáp nhập đơn vị có 2 nhân sự, vòng lặp chạy 2 lần)
- **P2** = 1-2-3-4 (đơn vị không tồn tại / không hoạt động)
- **P3** = 1-2-3-5-6-7 (đơn vị nhận không hợp lệ)
- **P4** = 1-2-3-5-6-8-9-12-13 (đơn vị không có nhân sự, vòng lặp chạy 0 lần)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `id` | {P1}: P1 chứa 1-2 | {P1}: P1 có đường def-clear từ 1 tới cả 3 c-use ở đỉnh 2, 8, 12 | {P1, P3}: cạnh (6, 8) ở P1, (6, 7) chỉ có ở P3 | {P1, P3, P4}: du-path 1-…-8-9-12 (không qua thân vòng lặp) chỉ có ở P4, vì P1 đi 8-9-10 chứ không đi 8-9-12 |
| `targetId` | {P1} (1-2-3-5) | {P1}: P1 chứa 1-2-3-5 và 1-…-9-10-11 | không áp dụng – không có p-use | {P1} |
| `unit` | {P1} (2-3-5) | không áp dụng – không có c-use | {P1, P2}: (3, 5) ở P1, (3, 4) chỉ có ở P2 | {P1, P2} |
| `target` | {P1} (5-6-8) | không áp dụng – không có c-use | {P1, P3}: (6, 8) ở P1, (6, 7) chỉ có ở P3 | {P1, P3} |
| `employees` | {P1} (8-9-10) | {P1}: P1 chứa 8-9-10 và đường def-clear 8-9-10-11-9-…-12-13 | {P1}: P1 đi qua cả cạnh (9, 10) và cạnh (9, 12) | {P1, P4}: du-path 8-9-12 và 8-9-12-13 (vòng lặp 0 lần) chỉ có ở P4 |
| `emp` | {P1} (10-11) | {P1} | không áp dụng – không có p-use | {P1} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `~(!unit \|\| unit.status !== "active")` ∧ `~(!target \|\| target.id === id)` ∧ `employees.length = 2` (cạnh (9, 10) hai lần rồi (9, 12)) | Phòng Thiết bị (đang hoạt động, 2 nhân sự) → Phòng Hành chính |
| P2 | `!unit \|\| unit.status !== "active"` | `id` không tồn tại (`id-khong-ton-tai`) |
| P3 | `~(!unit \|\| unit.status !== "active")` ∧ `(!target \|\| target.id === id)` | Phòng Thiết bị, `targetId` không tồn tại |
| P4 | `~(!unit \|\| unit.status !== "active")` ∧ `~(!target \|\| target.id === id)` ∧ `employees.length = 0` | Khoa Cơ khí (đang hoạt động, không có nhân sự trực tiếp) → Khoa Điện - Điện tử |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.12_01 | P1 | `id` = Phòng Thiết bị (2 nhân sự `CB2026011`, `CB2026013`), `targetId` = Phòng Hành chính | `{ moved: 2 }`; Phòng Thiết bị `merged` | Đúng như mong đợi | All-defs của cả 6 biến; All-c-uses của `id`, `targetId`, `employees`, `emp`; All-p-uses của `employees`; p-use (3, 5), (6, 8) |
| DF_UC1.12_02 | P2 | `id` = "id-khong-ton-tai", `targetId` = Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi | All-p-uses của `unit` (cạnh (3, 4)) |
| DF_UC1.12_03 | P3 | `id` = Phòng Thiết bị, `targetId` = "id-khong-ton-tai" | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi | All-p-uses của `id`, `target` (cạnh (6, 7)) |
| DF_UC1.12_04 | P4 | `id` = Khoa Cơ khí (không có nhân sự trực tiếp), `targetId` = Khoa Điện - Điện tử | `{ moved: 0 }`; Khoa Cơ khí `merged` | Đúng như mong đợi | All-du-paths của `id` (1-…-8-9-12), `employees` (8-9-12, 8-9-12-13) |

*Kết luận dòng dữ liệu:* bộ 4 ca **{DF_UC1.12_01 … DF_UC1.12_04}** (trùng WB_UC1.12_01, 02, 04, 06) đạt **All-du-paths** cho cả 6 biến `id`, `targetId`, `unit`, `target`, `employees`, `emp`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

**Tổng hợp kiểm thử hộp trắng – Nguyễn Hải Ninh (2351170609)**

| Use Case | Hàm | Số ca | C1 | C2 | C3 | Dòng dữ liệu |
|---|---|---|---|---|---|---|
| 1.8 Tạo mới đơn vị tổ chức nhân sự | `createOrgUnit()` | 5 | 9/9 = 100% | 6/6 = 100% | 8/8 = 100% | 4 biến, 4 ca DF (trùng WB) – All-du-paths |
| 1.10 Giải thể đơn vị tổ chức nhân sự | `dissolveOrgUnit()` | 7 | 13/13 = 100% | 8/8 = 100% | 12/12 = 100% | 4 biến, 5 ca DF (trùng WB) – All-du-paths |
| 1.12 Sáp nhập đơn vị tổ chức nhân sự | `mergeOrgUnit()` | 6 + 7 vòng lặp = 13 | 11/11 = 100% | 6/6 = 100% | 10/10 = 100% | 6 biến, 4 ca DF (trùng WB) – All-du-paths |
| **Tổng** | | **25** | | | | |

#### Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `mergeOrgUnit(id, targetId)`; mã kiểm thử nằm trong khối `describe("mergeOrgUnit …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function mergeOrgUnit(id, targetId) {
  const unit = await db.findUnit(id);                          // 1
  if (!unit || unit.status !== "active")                       // 2
    throw new Error("Đơn vị này không còn hoạt động");         // 3
  const target = await db.findUnit(targetId);                  // 4
  if (!target || target.id === id)                             // 5
    throw new Error("Đơn vị nhận sáp nhập không hợp lệ");      // 6
  const employees = await db.findEmployees(id);                // 7
  for (const emp of employees) {                               // 8
    await db.moveEmployee(emp.id, targetId);                   // 9
  }
  await db.updateStatus(id, "merged");                         // 10
  return { moved: employees.length };                          // 11
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm tham số `id`, `targetId` và **giá trị do CSDL trả về** ở câu 1, 4 (`db.findUnit`, cả hai câu dùng chung một stub nên `givenUnits(...)` phải liệt kê cả đơn vị bị sáp nhập lẫn đơn vị nhận) và câu 7 (`db.findEmployees`, danh sách nhân sự – **quyết định số lần lặp** của câu 8). *Đầu ra của đơn vị* là giá trị `return` ở câu 11 (`{ moved: số nhân sự đã chuyển }`) hoặc lỗi `throw` ở câu 3, 6; ngoài ra kiểm tra **tác dụng phụ**: câu 9 `db.moveEmployee` được gọi bao nhiêu lần, với nhân sự nào, và câu 10 `db.updateStatus(id, "merged")`.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 2 `!unit` (2a) | Đ | `id` không có trong `givenUnits` → `findUnit(id)` → `undefined` | Câu 3: lỗi "Đơn vị này không còn hoạt động" | UT_02 |
| Câu 2 `unit.status !== "active"` (2b) | Đ (2a S) | Stub `findUnit(id)` → đơn vị `status: "dissolved"` | Như câu 3 ở trên | UT_03 |
| | S | Stub `findUnit(id)` → đơn vị `active` | (đi tiếp câu 4) | UT_01, 04, 05, 06 |
| Câu 5 `!target` (5a) | Đ | `targetId` không có trong `givenUnits` → `findUnit(targetId)` → `undefined` | Câu 6: lỗi "Đơn vị nhận sáp nhập không hợp lệ"; `moveEmployee` không được gọi | UT_04 |
| Câu 5 `target.id === id` (5b) | Đ (5a S) | `targetId` = `id` | Như câu 6 ở trên | UT_05 |
| | S | Đơn vị nhận tồn tại, khác `id` | (đi tiếp câu 7) | UT_01, 06 |
| Câu 8 `for (emp of employees)` | Đ rồi S | Stub `findEmployees` → 2 nhân sự `CB2026011`, `CB2026013` (`NS_P_THIET_BI`) | Câu 9: `moveEmployee` gọi cho từng nhân sự với `targetId`; câu 10, 11: `updateStatus(id, "merged")`, trả về `{ moved: 2 }` | UT_01 |
| | S ngay lần đầu | Stub `findEmployees` → `[]` | `moveEmployee` không được gọi; trả về `{ moved: 0 }`; `updateStatus(id, "merged")` | UT_06 |
| Câu 8 – số lần lặp m = 0, 1, 2, 3, 4, 5, 6 | 7 trường hợp vòng lặp (n = 5) | Stub `findEmployees` → `employeesOf(m)` | Trả về `{ moved: m }`; `moveEmployee` được gọi đúng m lần | UT_tcl0 … tcl(n+1) |
| *Không có trong mã* – đặc tả RB7: đơn vị nhận phải đang hoạt động | – | `targetId` = Trung tâm Tin học (`dissolved`); `findEmployees` → 2 nhân sự | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | UT_07 |
| *Không có trong mã* – đặc tả RB5, RB7: đơn vị con chuyển sang đơn vị nhận | – | Khoa Cơ khí có 2 đơn vị con (stub `findActiveChildren`); `findEmployees` → `[]` | `moveChildren(id, targetId)` được gọi | UT_08 |

Sáu ca UT_01–06 trùng với 6 ca hộp trắng WB_UC1.12_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính; 7 ca vòng lặp cài đặt bảng mục g của phần hộp trắng. Kiểm thử hộp trắng chỉ thử được những gì **có** trong mã, nên không phát hiện được chỗ mã **thiếu** so với đặc tả; vì vậy thêm 2 ca UT_07, UT_08 lấy đầu ra mong đợi từ đặc tả UC 1.12 (RB5, RB7). Hai ca này dự kiến *không đạt* nếu mã thiếu xử lý – và thực tế đã không đạt (xem mục Lỗi phát hiện).

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.12 (cột *Dữ liệu kiểm thử* và CSDL có sẵn: Phòng Thiết bị có 2 nhân sự `CB2026011`, `CB2026013`; Khoa Cơ khí có 2 đơn vị con, không có nhân sự trực tiếp; Đơn vị nhận Phòng Hành chính, Khoa Điện - Điện tử); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.12_01–06, tcl0 … tcl(n+1)). Mỗi ca hộp đen được chuyển thành tham số và giá trị stub: đơn vị cần sáp nhập → `id`; Đơn vị nhận → `targetId`; các đơn vị "có trong CSDL" → danh sách của `givenUnits(...)`; nhân sự, đơn vị con → giá trị `findEmployees`, `findActiveChildren` trả về. Các ca TC_UC1.12_18, 20 (đơn vị nhận đã giải thể / chính đơn vị) trên giao diện chỉ quan sát được "không có trong danh sách"; ở mức đơn vị, dữ liệu này được gửi thẳng vào hàm để kiểm tra lần kiểm tra lại phía máy chủ (RB7). Hàm `mergeOrgUnit` không nhận thông tin quyết định, nên các ràng buộc X2–X6, danh sách Đơn vị nhận để trống (X7-N1), đơn vị nút (X7-N3) và chức vụ quản lý (X1-N3) không có ca đơn vị tương ứng (TC_UC1.12_04–17, 19, 21, 23–34); TC_UC1.12_03 (nhấn "Hủy") không gọi hàm; TC_UC1.12_02 (đơn vị đã sáp nhập) đi cùng nhánh 2b Đúng với TC_UC1.12_01 nên không thêm ca. Ca "đơn vị / đơn vị nhận không tồn tại" và 7 ca vòng lặp không xảy ra hoặc không quan sát được từ giao diện, dữ liệu **bổ sung từ hộp trắng**.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng / nguồn | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số `id`, `targetId`) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.12_01 | WB_UC1.12_01 (P1) | TC_UC1.12_22 | `id` = `u-ptb` (Phòng Thiết bị), `targetId` = `u-phc` (Phòng Hành chính) | `findUnit` → Phòng Thiết bị, Phòng Hành chính (`active`); `findEmployees` → `[CB2026011, CB2026013]` | Trả về `{ moved: 2 }`; `moveEmployee("CB2026011", "u-phc")`, `moveEmployee("CB2026013", "u-phc")`; `updateStatus("u-ptb", "merged")` | Đạt |
| UT_UC1.12_02 | WB_UC1.12_02 (P2, 2a Đ) | – (bổ sung từ hộp trắng) | `id` = `id-khong-ton-tai`, `targetId` = `u-phc` | `findUnit` → chỉ có Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đạt |
| UT_UC1.12_03 | WB_UC1.12_03 (P2, 2b Đ) | TC_UC1.12_01 | `id` = `u-tth` (Trung tâm Tin học), `targetId` = `u-phc` | `findUnit` → Trung tâm Tin học (`dissolved`), Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đạt |
| UT_UC1.12_04 | WB_UC1.12_04 (P3, 5a Đ) | – (bổ sung từ hộp trắng) | `id` = `u-ptb`, `targetId` = `id-khong-ton-tai` | `findUnit` → chỉ có Phòng Thiết bị | Lỗi "Đơn vị nhận sáp nhập không hợp lệ"; `moveEmployee` không được gọi | Đạt |
| UT_UC1.12_05 | WB_UC1.12_05 (P3, 5b Đ) | TC_UC1.12_20 | `id` = `targetId` = `u-ptb` | `findUnit` → Phòng Thiết bị | Lỗi "Đơn vị nhận sáp nhập không hợp lệ"; `moveEmployee` không được gọi | Đạt |
| UT_UC1.12_06 | WB_UC1.12_06 (P4) | TC_UC1.12_35 | `id` = `u-ck` (Khoa Cơ khí), `targetId` = `u-ddt` (Khoa Điện - Điện tử) | `findUnit` → Khoa Cơ khí, Khoa Điện - Điện tử; `findEmployees` → `[]` (không có nhân sự trực tiếp) | Trả về `{ moved: 0 }`; `moveEmployee` không được gọi; `updateStatus("u-ck", "merged")` | Đạt |
| UT_UC1.12_07 | Đặc tả UC 1.12, RB7 | TC_UC1.12_18 | `id` = `u-ptb`, `targetId` = `u-tth` (Trung tâm Tin học) | `findUnit` → Phòng Thiết bị, Trung tâm Tin học (`dissolved`); `findEmployees` → 2 nhân sự | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | **Không đạt** – `promise resolved "{ moved: 2 }" instead of rejecting` |
| UT_UC1.12_08 | Đặc tả UC 1.12, RB5, RB7 | TC_UC1.12_35 | `id` = `u-ck` (Khoa Cơ khí), `targetId` = `u-ddt` (Khoa Điện - Điện tử) | `findUnit` → Khoa Cơ khí, Khoa Điện - Điện tử; `findActiveChildren` → `[bm-ktck, bm-oto]`; `findEmployees` → `[]` | `moveChildren("u-ck", "u-ddt")` được gọi | **Không đạt** – `expected "moveChildren" to be called with arguments: [ 'u-ck', 'u-ddt' ]` |
| UT_UC1.12_tcl0 | tcl0 | – (bổ sung từ hộp trắng) | `id` = `u-ptb`, `targetId` = `u-phc` | `findEmployees` → `employeesOf(0)` (0 nhân sự) | `{ moved: 0 }`; `moveEmployee` gọi 0 lần | Đạt |
| UT_UC1.12_tcl1 | tcl1 | – (bổ sung từ hộp trắng) | như trên | `employeesOf(1)` | `{ moved: 1 }`; gọi 1 lần | Đạt |
| UT_UC1.12_tcl2 | tcl2 | – (bổ sung từ hộp trắng) | như trên | `employeesOf(2)` | `{ moved: 2 }`; gọi 2 lần | Đạt |
| UT_UC1.12_tclk | tclk (k = 3) | – (bổ sung từ hộp trắng) | như trên | `employeesOf(3)` | `{ moved: 3 }`; gọi 3 lần | Đạt |
| UT_UC1.12_tcl(n-1) | tcl(n−1) | – (bổ sung từ hộp trắng) | như trên | `employeesOf(4)` | `{ moved: 4 }`; gọi 4 lần | Đạt |
| UT_UC1.12_tcln | tcln (n = 5) | – (bổ sung từ hộp trắng) | như trên | `employeesOf(5)` | `{ moved: 5 }`; gọi 5 lần | Đạt |
| UT_UC1.12_tcl(n+1) | tcl(n+1) | – (bổ sung từ hộp trắng) | như trên | `employeesOf(6)` | `{ moved: 6 }`; gọi 6 lần | Đạt |

**d) Mã kiểm thử**

```ts
describe("mergeOrgUnit – UC 1.12 Sáp nhập đơn vị tổ chức", () => {
  // 2 nhân sự của Phòng Thiết bị trong CSDL có sẵn của bảng ca kiểm thử hộp đen UC 1.12
  const NS_P_THIET_BI = [{ id: "CB2026011" }, { id: "CB2026013" }];

  test("UT_UC1.12_01 Test_MergeOrgUnit_DonViCo2NhanSu_ChuyenNhanSuVaSapNhap", async () => {
    // Dữ liệu: TC_UC1.12_22
    givenUnits(P_THIET_BI, P_HANH_CHINH);
    vi.mocked(db.findEmployees).mockResolvedValue(NS_P_THIET_BI);

    const res = await mergeOrgUnit(P_THIET_BI.id, P_HANH_CHINH.id);

    expect(res).toEqual({ moved: 2 });
    expect(db.moveEmployee).toHaveBeenCalledWith("CB2026011", P_HANH_CHINH.id);
    expect(db.moveEmployee).toHaveBeenCalledWith("CB2026013", P_HANH_CHINH.id);
    expect(db.updateStatus).toHaveBeenCalledWith(P_THIET_BI.id, "merged");
  });

  test("UT_UC1.12_02 Test_MergeOrgUnit_DonViKhongTonTai_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.12_02): giao diện chỉ chọn được đơn vị có trên cây
    givenUnits(P_HANH_CHINH);

    await expect(mergeOrgUnit("id-khong-ton-tai", P_HANH_CHINH.id)).rejects.toThrow("Đơn vị này không còn hoạt động");
  });

  test("UT_UC1.12_03 Test_MergeOrgUnit_DonViDaGiaiThe_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.12_01
    givenUnits(TT_TIN_HOC, P_HANH_CHINH);

    await expect(mergeOrgUnit(TT_TIN_HOC.id, P_HANH_CHINH.id)).rejects.toThrow("Đơn vị này không còn hoạt động");
  });

  test("UT_UC1.12_04 Test_MergeOrgUnit_DonViNhanKhongTonTai_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.12_04): danh sách Đơn vị nhận chỉ có đơn vị có thật
    givenUnits(P_THIET_BI);

    await expect(mergeOrgUnit(P_THIET_BI.id, "id-khong-ton-tai")).rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
    expect(db.moveEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.12_05 Test_MergeOrgUnit_SapNhapVaoChinhNo_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.12_20 (máy chủ phải từ chối dù giao diện đã ẩn đơn vị này)
    givenUnits(P_THIET_BI);

    await expect(mergeOrgUnit(P_THIET_BI.id, P_THIET_BI.id)).rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
    expect(db.moveEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.12_06 Test_MergeOrgUnit_DonViKhongCoNhanSu_SapNhapVoiMoved0", async () => {
    // Dữ liệu: TC_UC1.12_35 (Khoa Cơ khí không có nhân sự trực tiếp)
    givenUnits(KHOA_CO_KHI, KHOA_DDT);
    vi.mocked(db.findEmployees).mockResolvedValue([]);

    const res = await mergeOrgUnit(KHOA_CO_KHI.id, KHOA_DDT.id);

    expect(res).toEqual({ moved: 0 });
    expect(db.moveEmployee).not.toHaveBeenCalled();
    expect(db.updateStatus).toHaveBeenCalledWith(KHOA_CO_KHI.id, "merged");
  });

  // Hai ca dưới thiết kế theo đặc tả UC 1.12 (không có trong bộ ca hộp trắng).
  test("UT_UC1.12_07 Test_MergeOrgUnit_DonViNhanDaGiaiThe_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.12_18 (máy chủ phải từ chối dù giao diện đã ẩn đơn vị này)
    givenUnits(P_THIET_BI, TT_TIN_HOC);
    vi.mocked(db.findEmployees).mockResolvedValue(NS_P_THIET_BI);

    await expect(mergeOrgUnit(P_THIET_BI.id, TT_TIN_HOC.id),
      "đặc tả bước 5: đơn vị nhận phải đang hoạt động").rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
  });

  test("UT_UC1.12_08 Test_MergeOrgUnit_DonViCoDonViCon_ChuyenDonViConSangDonViNhan", async () => {
    // Dữ liệu: TC_UC1.12_35
    givenUnits(KHOA_CO_KHI, KHOA_DDT);
    vi.mocked(db.findActiveChildren).mockResolvedValue([{ id: "bm-ktck" }, { id: "bm-oto" }]);
    vi.mocked(db.findEmployees).mockResolvedValue([]);

    await mergeOrgUnit(KHOA_CO_KHI.id, KHOA_DDT.id);

    expect(db.moveChildren, "đặc tả bước 6: đơn vị con chuyển sang đơn vị nhận")
      .toHaveBeenCalledWith(KHOA_CO_KHI.id, KHOA_DDT.id);
  });

  // Kiểm thử vòng lặp for ở câu 8: số lần lặp = số nhân sự, n = 5.
  // Dữ liệu bổ sung từ hộp trắng (tcl0 … tcl(n+1)); đơn vị lấy từ TC_UC1.12_22.
  test.each([
    ["tcl0", 0], ["tcl1", 1], ["tcl2", 2], ["tclk", 3], ["tcl(n-1)", 4], ["tcln", 5], ["tcl(n+1)", 6],
  ])("UT_UC1.12_%s Test_MergeOrgUnit_VongLap_%i_NhanSu", async (_, n) => {
    givenUnits(P_THIET_BI, P_HANH_CHINH);
    vi.mocked(db.findEmployees).mockResolvedValue(employeesOf(n));

    const res = await mergeOrgUnit(P_THIET_BI.id, P_HANH_CHINH.id);

    expect(res).toEqual({ moved: n });
    expect(db.moveEmployee).toHaveBeenCalledTimes(n);
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Đầu vào* và *Giá trị stub*: `givenUnits(...)` liệt kê các đơn vị "có trong CSDL" – vì câu 1 và câu 4 cùng gọi `db.findUnit`, muốn câu 2 Sai và câu 5 Sai phải đưa **cả** đơn vị bị sáp nhập lẫn đơn vị nhận vào danh sách; bỏ bớt một đơn vị khỏi danh sách là cách tạo 2a Đúng hoặc 5a Đúng. `vi.mocked(db.findEmployees).mockResolvedValue(...)` quy định danh sách nhân sự, tức số lần lặp của câu 8; `employeesOf(n)` tạo nhanh n nhân sự.
- **Act** (thực hiện) ← tên đơn vị: gọi `await mergeOrgUnit(id, targetId)`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: giá trị trả về kiểm tra bằng `expect(res).toEqual({ moved: … })`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; số lần chạy thân vòng lặp kiểm tra bằng `toHaveBeenCalledTimes(n)` hoặc `toHaveBeenCalledWith(<mã nhân sự>, targetId)` cho từng nhân sự; câu 10 kiểm tra bằng `updateStatus` `toHaveBeenCalledWith(id, "merged")`. Với 2 ca theo đặc tả, đối số thứ hai của `expect(…, "<thông điệp>")` ghi bước đặc tả bị vi phạm để khi không đạt, báo cáo của Vitest chỉ ra ngay nguyên nhân.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.12_01 | Dữ liệu TC_UC1.12_22: `givenUnits(P_THIET_BI, P_HANH_CHINH)` → câu 2, 5 Sai; `findEmployees` → `NS_P_THIET_BI` (2 nhân sự) → câu 8 lặp 2 lần | `mergeOrgUnit(P_THIET_BI.id, P_HANH_CHINH.id)` | `res` là `{ moved: 2 }`; `moveEmployee` gọi với từng mã nhân sự và `P_HANH_CHINH.id` (câu 9); `updateStatus` gọi với `(P_THIET_BI.id, "merged")` (câu 10) |
| UT_UC1.12_02 | `givenUnits(P_HANH_CHINH)` – không có đơn vị `id` → 2a Đúng | `mergeOrgUnit("id-khong-ton-tai", P_HANH_CHINH.id)` | `rejects.toThrow` đúng thông báo câu 3 |
| UT_UC1.12_03 | Dữ liệu TC_UC1.12_01: `givenUnits(TT_TIN_HOC, P_HANH_CHINH)` (`dissolved`) → 2a Sai, 2b Đúng | `mergeOrgUnit(TT_TIN_HOC.id, P_HANH_CHINH.id)` | Như UT_UC1.12_02 |
| UT_UC1.12_04 | `givenUnits(P_THIET_BI)` – không có đơn vị nhận → 5a Đúng | `mergeOrgUnit(P_THIET_BI.id, "id-khong-ton-tai")` | `rejects.toThrow` đúng thông báo câu 6; `moveEmployee` không được gọi |
| UT_UC1.12_05 | Dữ liệu TC_UC1.12_20: `givenUnits(P_THIET_BI)`; `targetId` = `id` → 5a Sai, 5b Đúng | `mergeOrgUnit(P_THIET_BI.id, P_THIET_BI.id)` | Như UT_UC1.12_04 |
| UT_UC1.12_06 | Dữ liệu TC_UC1.12_35: `givenUnits(KHOA_CO_KHI, KHOA_DDT)`; `findEmployees` → `[]` (khoa không có nhân sự trực tiếp) → câu 8 Sai ngay | `mergeOrgUnit(KHOA_CO_KHI.id, KHOA_DDT.id)` | `res` là `{ moved: 0 }`; `moveEmployee` không được gọi; `updateStatus` gọi với `(KHOA_CO_KHI.id, "merged")` |
| UT_UC1.12_07 | Dữ liệu TC_UC1.12_18: `givenUnits(P_THIET_BI, TT_TIN_HOC)` – đơn vị nhận đã giải thể; `findEmployees` → `NS_P_THIET_BI` (2 nhân sự) để nếu mã cho sáp nhập thì kết quả `{ moved: 2 }` hiện rõ trong báo cáo | `mergeOrgUnit(P_THIET_BI.id, TT_TIN_HOC.id)` | `rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ")` theo đặc tả RB7 |
| UT_UC1.12_08 | Dữ liệu TC_UC1.12_35: `givenUnits(KHOA_CO_KHI, KHOA_DDT)`; `findActiveChildren` → 2 bộ môn (Kỹ thuật cơ khí, Ô tô); `findEmployees` → `[]` (chỉ xét đơn vị con) | `mergeOrgUnit(KHOA_CO_KHI.id, KHOA_DDT.id)` | `moveChildren` gọi với `(KHOA_CO_KHI.id, KHOA_DDT.id)` theo đặc tả RB5, RB7 |
| UT_UC1.12_tcl… (7 test) | `givenUnits(P_THIET_BI, P_HANH_CHINH)`; `findEmployees` → `employeesOf(n)` → câu 8 lặp đúng n lần | `mergeOrgUnit(P_THIET_BI.id, P_HANH_CHINH.id)` | `res` là `{ moved: n }`; `moveEmployee` `toHaveBeenCalledTimes(n)` |

*Cách `test.each` sinh 7 test vòng lặp:* bảng 7 trường hợp ở mục g phần hộp trắng được chép thành mảng 7 phần tử `[tên trường hợp, n]`. `test.each(mảng)(tên, hàm)` chạy hàm test một lần cho **mỗi phần tử**, truyền phần tử đó làm tham số `(_, n)` (`_` là tên trường hợp, chỉ dùng để đặt tên nên bỏ qua). Trong tên test, `%s` được thay bằng phần tử thứ nhất và `%i` bằng số nguyên n, nên phần tử `["tcl0", 0]` sinh test `UT_UC1.12_tcl0 Test_MergeOrgUnit_VongLap_0_NhanSu`, phần tử `["tcl(n+1)", 6]` sinh test `UT_UC1.12_tcl(n+1) Test_MergeOrgUnit_VongLap_6_NhanSu`… Kết quả là **7 test riêng biệt**, có tên riêng, chạy và báo kết quả độc lập (một trường hợp không đạt không làm dừng các trường hợp khác), trong khi phần thân test chỉ viết một lần.

##### Tổng hợp kiểm thử đơn vị của thành viên

**a) Kết quả chạy Vitest**

```text
 ✓ UT_UC1.8_01 Test_CreateOrgUnit_DonViConCuaKhoaDangHoatDong_TaoThanhCong 3ms
 ✓ UT_UC1.8_02 Test_CreateOrgUnit_KhongCoDonViCha_TaoDonViGoc 0ms
 ✓ UT_UC1.8_03 Test_CreateOrgUnit_DonViChaKhongTonTai_BaoLoi 1ms
 ✓ UT_UC1.8_04 Test_CreateOrgUnit_DonViChaDaGiaiThe_BaoLoi 0ms
 ✓ UT_UC1.8_05 Test_CreateOrgUnit_DonViChaDaSapNhap_BaoLoi 0ms
 ✓ UT_UC1.8_06 Test_CreateOrgUnit_TrungMaDonVi_BaoLoi 0ms
 ✓ UT_UC1.10_01 Test_DissolveOrgUnit_CoDonViConVaChonDonViMoi_GiaiTheThanhCong 1ms
 ✓ UT_UC1.10_02 Test_DissolveOrgUnit_KhongCoDonViCon_GiaiTheThanhCong 0ms
 ✓ UT_UC1.10_03 Test_DissolveOrgUnit_KhongTimThayDonVi_BaoLoi 0ms
 ✓ UT_UC1.10_04 Test_DissolveOrgUnit_DonViDaGiaiThe_BaoLoi 0ms
 ✓ UT_UC1.10_05 Test_DissolveOrgUnit_ThieuSoQuyetDinh_BaoLoi 0ms
 ✓ UT_UC1.10_06 Test_DissolveOrgUnit_ThieuNgayHieuLuc_BaoLoi 0ms
 ✓ UT_UC1.10_07 Test_DissolveOrgUnit_CoDonViConNhungChuaChonDonViMoi_BaoLoi 0ms
 ✓ UT_UC1.12_01 Test_MergeOrgUnit_DonViCo2NhanSu_ChuyenNhanSuVaSapNhap 0ms
 ✓ UT_UC1.12_02 Test_MergeOrgUnit_DonViKhongTonTai_BaoLoi 0ms
 ✓ UT_UC1.12_03 Test_MergeOrgUnit_DonViDaGiaiThe_BaoLoi 0ms
 ✓ UT_UC1.12_04 Test_MergeOrgUnit_DonViNhanKhongTonTai_BaoLoi 0ms
 ✓ UT_UC1.12_05 Test_MergeOrgUnit_SapNhapVaoChinhNo_BaoLoi 0ms
 ✓ UT_UC1.12_06 Test_MergeOrgUnit_DonViKhongCoNhanSu_SapNhapVoiMoved0 0ms
 × UT_UC1.12_07 Test_MergeOrgUnit_DonViNhanDaGiaiThe_BaoLoi 9ms
   → promise resolved "{ moved: 2 }" instead of rejecting
 × UT_UC1.12_08 Test_MergeOrgUnit_DonViCoDonViCon_ChuyenDonViConSangDonViNhan 1ms
   → đặc tả bước 6: đơn vị con chuyển sang đơn vị nhận: expected "moveChildren" to be called with arguments: [ 'u-ck', 'u-ddt' ]
 ✓ UT_UC1.12_tcl0 Test_MergeOrgUnit_VongLap_0_NhanSu 0ms
 ✓ UT_UC1.12_tcl1 Test_MergeOrgUnit_VongLap_1_NhanSu 0ms
 ✓ UT_UC1.12_tcl2 Test_MergeOrgUnit_VongLap_2_NhanSu 0ms
 ✓ UT_UC1.12_tclk Test_MergeOrgUnit_VongLap_3_NhanSu 0ms
 ✓ UT_UC1.12_tcl(n-1) Test_MergeOrgUnit_VongLap_4_NhanSu 0ms
 ✓ UT_UC1.12_tcln Test_MergeOrgUnit_VongLap_5_NhanSu 0ms
 ✓ UT_UC1.12_tcl(n+1) Test_MergeOrgUnit_VongLap_6_NhanSu 0ms
 Test Files  1 failed (1)
      Tests  2 failed | 26 passed (28)
   Duration  1.06s
```

**b) Độ bao phủ trên mã rút gọn**

```text
------------------------|---------|----------|---------|---------
File                    | % Stmts | % Branch | % Funcs | % Lines
------------------------|---------|----------|---------|---------
org-units.service.ts    |     100 |      100 |     100 |     100
------------------------|---------|----------|---------|---------
```

Công cụ xác nhận bộ test đạt **100% câu lệnh (C1)** và **100% nhánh (C2)**, khớp với kết quả tính tay ở phần hộp trắng. Công cụ v8 không đo C3 (điều kiện con); C3 = 100% được bảo đảm vì mọi ca phủ điều kiện con ở phần hộp trắng (ví dụ UT_UC1.8_03/04 cho 3a/3b, UT_UC1.10_05/06 cho 6a/6b) đều đã được cài thành test.

**c) Sai khác giữa mã rút gọn và đặc tả**

Các mã lỗi dưới đây ghi nhận hành vi của hàm rút gọn khi chạy với stub; chưa xác nhận lỗi trên HRMS.

Cả 2 ca không đạt đều do **lỗi trong mã nguồn**, không phải lỗi của test: hàm `mergeOrgUnit()` thiếu xử lý so với đặc tả UC 1.12.

| Mã lỗi (ca phát hiện) | Mô tả và nguyên nhân | Đề xuất sửa |
| :--- | :--- | :--- |
| BUG_UC1.12_01<br>(UT_UC1.12_07, dữ liệu TC_UC1.12_18) | Cho phép sáp nhập vào một đơn vị **đã giải thể**; hàm trả về `{ moved: 2 }` thay vì báo lỗi. Đặc tả (biến X7, RB7) yêu cầu đơn vị nhận sáp nhập phải "Đang hoạt động" và máy chủ phải kiểm tra lại khi lưu. *Nguyên nhân:* Câu 5 chỉ kiểm tra `!target` và `target.id === id`, không kiểm tra `target.status`. | Câu 5 thêm điều kiện `target.status !== "active"` |
| BUG_UC1.12_02<br>(UT_UC1.12_08, dữ liệu TC_UC1.12_35) | Đơn vị con của đơn vị bị sáp nhập **không được chuyển** sang đơn vị nhận (stub `moveChildren` được gọi 0 lần). Đặc tả RB5, RB7 và đầu ra của ca TC_UC1.12_35 yêu cầu chuyển toàn bộ đơn vị con sang đơn vị nhận. *Nguyên nhân:* Hàm không có lệnh chuyển đơn vị con. | Thêm `await db.moveChildren(id, targetId);` trước câu 10 |

*Đoạn mã sửa đề xuất* cho hàm `mergeOrgUnit()` (chưa áp dụng vào mã rút gọn để bộ test vẫn báo đúng 2 lỗi; sau khi sửa cần chạy lại bộ kiểm thử đơn vị của phân hệ để kiểm thử hồi quy, kỳ vọng UT_UC1.12_07, 08 chuyển sang Đạt):

```ts
  const target = await db.findUnit(targetId);                              // 4
  if (!target || target.id === id || target.status !== "active")           // 5 – sửa BUG_UC1.12_01
    throw new Error("Đơn vị nhận sáp nhập không hợp lệ");                  // 6
  const employees = await db.findEmployees(id);                            // 7
  for (const emp of employees) {                                           // 8
    await db.moveEmployee(emp.id, targetId);                               // 9
  }
  await db.moveChildren(id, targetId);                                     // thêm – sửa BUG_UC1.12_02
  await db.updateStatus(id, "merged");                                     // 10
  return { moved: employees.length };                                      // 11
```

**Tổng hợp kiểm thử đơn vị – Nguyễn Hải Ninh (2351170609)**

| Use Case | Đơn vị (hàm) | Số test | Đạt | Không đạt | Bao phủ câu lệnh / nhánh |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1.8 Tạo mới đơn vị tổ chức nhân sự | `createOrgUnit()` | 6 | 6 | 0 | 100% / 100% |
| 1.10 Giải thể đơn vị tổ chức nhân sự | `dissolveOrgUnit()` | 7 | 7 | 0 | 100% / 100% |
| 1.12 Sáp nhập đơn vị tổ chức nhân sự | `mergeOrgUnit()` | 8 + 7 vòng lặp = 15 | 13 | 2 | 100% / 100% |
| **Tổng** | | **28** | **26** | **2** | |

#### Kiểm thử tự động

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.12-sap-nhap-don-vi.spec.ts`. Trong 41 ca hộp đen đã thiết kế: **29 đạt / 12 không đạt / 0 chưa có kết quả** trong báo cáo chạy (tỷ lệ đạt 70,7%).

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.12_01 | Đơn vị đã giải thể | Đơn vị: `Trung tâm Tin học` (Giải thể) | Chức năng "Sáp nhập đơn vị" bị vô hiệu hóa; báo "Đơn vị này không còn hoạt động"; không mở biểu mẫu. | `TC_UC1.12_01` (mục b) |
| TC_UC1.12_02 | Đơn vị đã sáp nhập | Đơn vị: `Phòng Quản trị` (Sáp nhập) | Như TC_UC1.12_01. | `TC_UC1.12_02` (mục b) |
| TC_UC1.12_03 | Nhấn "Hủy" trên biểu mẫu | Bộ D | Quay lại sơ đồ cơ cấu tổ chức; `Phòng Thiết bị` vẫn "Đang hoạt động", 2 nhân sự vẫn thuộc `Phòng Thiết bị`. | `TC_UC1.12_03` (mục b) |
| TC_UC1.12_04 | Ngày hiệu lực để trống | Ngày hiệu lực: *(trống)* | Báo "Ngày hiệu lực không được để trống"; đánh dấu trường; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_04` (mục b) |
| TC_UC1.12_05 | Ngày hiệu lực sai định dạng | Ngày hiệu lực: `14-02-2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_05` (mục b) |
| TC_UC1.12_06 | Ngày hiệu lực ngày 00 (min-) | Ngày hiệu lực: `00/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_06` (mục b) |
| TC_UC1.12_07 | Ngày hiệu lực 29/02/2026 (max+) | Ngày hiệu lực: `29/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_07` (mục b) |
| TC_UC1.12_08 | Số quyết định để trống | Số quyết định: *(trống)* | Báo "Số quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_08` (mục b) |
| TC_UC1.12_09 | Số quyết định có ký tự đặc biệt | Số quyết định: `2150/QĐ-ĐHTL@2026` | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_09` (mục b) |
| TC_UC1.12_10 | Số quyết định 51 ký tự (max+) | Số quyết định: `2150/QĐ-ĐHTL-TCCB-SN-2026` + `X×26` | Báo "Số quyết định không được vượt quá 50 ký tự"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_10` (mục b) |
| TC_UC1.12_11 | Ngày quyết định để trống | Ngày quyết định: *(trống)* | Báo "Ngày quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_11` (mục b) |
| TC_UC1.12_12 | Ngày quyết định sai định dạng | Ngày quyết định: `16-01-2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_12` (mục b) |
| TC_UC1.12_13 | Ngày quyết định ngày 00 (min-) | Ngày quyết định: `00/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_13` (mục b) |
| TC_UC1.12_14 | Ngày quyết định 32/01/2026 (max+) | Ngày quyết định: `32/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_14` (mục b) |
| TC_UC1.12_15 | Chưa đính kèm file quyết định | File: *(không đính kèm)* | Báo "Vui lòng đính kèm file quyết định"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_15` (mục b) |
| TC_UC1.12_16 | Chưa chọn lý do | Lý do: *(chưa chọn)* | Báo "Vui lòng chọn lý do sáp nhập"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_16` (mục b) |
| TC_UC1.12_17 | Đơn vị nhận để trống | Đơn vị nhận: *(trống)* | Báo "Đơn vị nhận sáp nhập không được để trống"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_17` (mục b) |
| TC_UC1.12_18 | Tìm đơn vị đã giải thể trong danh sách Đơn vị nhận | Tìm: `Trung tâm Tin học` | `Trung tâm Tin học` không có trong danh sách, không chọn được. | `TC_UC1.12_18` (mục b) |
| TC_UC1.12_19 | Tìm đơn vị nút trong danh sách Đơn vị nhận | Tìm: `Phòng thí nghiệm Phần mềm` | `Phòng thí nghiệm Phần mềm` không có trong danh sách, không chọn được. | `TC_UC1.12_19` (mục b) |
| TC_UC1.12_20 | Tìm chính đơn vị cần sáp nhập trong danh sách Đơn vị nhận | Tìm: `Phòng Thiết bị` | `Phòng Thiết bị` không có trong danh sách, không chọn được. | `TC_UC1.12_20` (mục b) |
| TC_UC1.12_21 | Đơn vị còn nhân sự giữ chức vụ quản lý | Đơn vị: `Phòng Đào tạo` (có "Trưởng phòng") | Báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập."; dữ liệu không đổi. | `TC_UC1.12_21` (mục b) |
| TC_UC1.12_22 | Sáp nhập thành công – giá trị danh nghĩa | Bộ D | Báo "Sáp nhập thành công"; `Phòng Thiết bị` "Sáp nhập"; 2 nhân sự `CB2026011`, `CB2026013` chuyển sang `Phòng Hành chính`, giữ nguyên trạng thái hợp đồng và "Đang công tác"; lịch sử lưu đúng Số QĐ, Ngày QĐ, Ngày hiệu lực đã nhập. | `TC_UC1.12_22` (mục b) |
| TC_UC1.12_23 | Ngày hiệu lực 01/02/2026 (min) | Ngày hiệu lực: `01/02/2026` | Như TC_UC1.12_22. | `TC_UC1.12_23` (mục b) |
| TC_UC1.12_24 | Ngày hiệu lực 02/02/2026 (min+) | Ngày hiệu lực: `02/02/2026` | Như TC_UC1.12_22. | `TC_UC1.12_24` (mục b) |
| TC_UC1.12_25 | Ngày hiệu lực 27/02/2026 (max-) | Ngày hiệu lực: `27/02/2026` | Như TC_UC1.12_22. | `TC_UC1.12_25` (mục b) |
| TC_UC1.12_26 | Ngày hiệu lực 28/02/2026 (max) | Ngày hiệu lực: `28/02/2026` | Như TC_UC1.12_22. | `TC_UC1.12_26` (mục b) |
| TC_UC1.12_27 | Số quyết định 1 ký tự (min) | Số quyết định: `8` | Như TC_UC1.12_22; lịch sử lưu Số QĐ `8`. | `TC_UC1.12_27` (mục b) |
| TC_UC1.12_28 | Số quyết định 2 ký tự (min+) | Số quyết định: `85` | Như TC_UC1.12_22; lịch sử lưu Số QĐ `85`. | `TC_UC1.12_28` (mục b) |
| TC_UC1.12_29 | Số quyết định 49 ký tự (max-) | Số quyết định: `2150/QĐ-ĐHTL-TCCB-SN-2026` + `X×24` | Như TC_UC1.12_22; lịch sử lưu đủ 49 ký tự. | `TC_UC1.12_29` (mục b) |
| TC_UC1.12_30 | Số quyết định 50 ký tự (max) | Số quyết định: `2150/QĐ-ĐHTL-TCCB-SN-2026` + `X×25` | Như TC_UC1.12_22; lịch sử lưu đủ 50 ký tự. | `TC_UC1.12_30` (mục b) |
| TC_UC1.12_31 | Ngày quyết định 01/01/2026 (min) | Ngày quyết định: `01/01/2026` | Như TC_UC1.12_22. | `TC_UC1.12_31` (mục b) |
| TC_UC1.12_32 | Ngày quyết định 02/01/2026 (min+) | Ngày quyết định: `02/01/2026` | Như TC_UC1.12_22. | `TC_UC1.12_32` (mục b) |
| TC_UC1.12_33 | Ngày quyết định 30/01/2026 (max-) | Ngày quyết định: `30/01/2026` | Như TC_UC1.12_22. | `TC_UC1.12_33` (mục b) |
| TC_UC1.12_34 | Ngày quyết định 31/01/2026 (max) | Ngày quyết định: `31/01/2026` | Như TC_UC1.12_22. | `TC_UC1.12_34` (mục b) |
| TC_UC1.12_35 | Sáp nhập đơn vị có đơn vị con | Đơn vị: `Khoa Cơ khí`; Đơn vị nhận: `Khoa Điện - Điện tử`; Lý do: `Khác` | Báo "Sáp nhập thành công"; `Khoa Cơ khí` "Sáp nhập"; `Bộ môn Kỹ thuật cơ khí`, `Bộ môn Ô tô` vẫn "Đang hoạt động", hiển thị dưới `Khoa Điện - Điện tử` trên cây; nhân sự của 2 bộ môn vẫn thuộc bộ môn đó (khoa không có nhân sự trực tiếp nên không có nhân sự nào được chuyển). | `TC_UC1.12_35` (mục b) |
| TC_UC1.12_36 | Tìm đơn vị con của đơn vị cần sáp nhập trong danh sách Đơn vị nhận | Đơn vị: `Khoa Cơ khí`; tìm: `Bộ môn Ô tô` | `Bộ môn Ô tô` (và `Bộ môn Kỹ thuật cơ khí`, `Khoa Cơ khí`) không có trong danh sách, không chọn được. | `TC_UC1.12_36` (mục b) |
| TC_UC1.12_37 | Sáp nhập đơn vị có cả nhân sự và đơn vị con | Đơn vị: `Viện Thủy điện và Năng lượng tái tạo`; Đơn vị nhận: `Khoa Điện - Điện tử`; Lý do: `Tái cơ cấu` | Báo "Sáp nhập thành công"; viện "Sáp nhập"; 2 nhân sự `CB2026021`, `CB2026022` chuyển sang `Khoa Điện - Điện tử`, giữ nguyên trạng thái hợp đồng và "Đang công tác"; `Phòng thí nghiệm Thủy lực` vẫn "Đang hoạt động", hiển thị dưới `Khoa Điện - Điện tử`; `CB2026023` vẫn thuộc `Phòng thí nghiệm Thủy lực`. | `TC_UC1.12_37` (mục b) |
| TC_UC1.12_38 | Số quyết định chỉ gồm khoảng trắng | Số quyết định: `   ` (3 khoảng trắng) | Báo "Số quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_38` (mục b) |
| TC_UC1.12_39 | Số quyết định có khoảng trắng ở giữa | Số quyết định: `2150/QĐ ĐHTL` | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_39` (mục b) |
| TC_UC1.12_40 | Số quyết định có khoảng trắng đầu/cuối được bỏ | Số quyết định: `"  85  "` (2 khoảng trắng + `85` + 2 khoảng trắng) | Như TC_UC1.12_22; lịch sử lưu Số QĐ `85` (không còn khoảng trắng đầu/cuối). | `TC_UC1.12_40` (mục b) |
| TC_UC1.12_41 | Hai trường sai cùng lúc – chỉ báo trường đầu tiên | Ngày hiệu lực: *(trống)*, Đơn vị nhận: *(trống)* (các trường khác như bộ D) | Chỉ báo "Ngày hiệu lực không được để trống" (trường sai đầu tiên theo RB3); **không** báo lỗi Đơn vị nhận; Số QĐ, Ngày QĐ, File, Lý do đã nhập vẫn được giữ; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_41` (mục b) |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.12: SÁP NHẬP ĐƠN VỊ TỔ CHỨC NHÂN SỰ (Nguyễn Hải Ninh)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.12_01 … TC_UC1.12_41.
import type { Page } from "@playwright/test";
import { invalidField, expect, expectMessage, isoDate, loginOk, test } from "./support/fixtures";
import {
  type StatusForm,
  fillStatusForm,
  lastEvent,
  openUnit,
  resetOrgStatusData,
  searchUnitOptions,
  staffRow,
  statusDialog,
  submitStatusForm,
  unitStatus,
} from "./support/org-status";

const TITLE = "Sáp nhập đơn vị";
const UNIT = { name: "Phòng Thiết bị", code: "PTB", staff: ["CB2026011", "CB2026013"] };
const X = (n: number) => "X".repeat(n);
const QD = "2150/QĐ-ĐHTL-TCCB-SN-2026"; // 25 ký tự
/** Bộ D – dữ liệu chuẩn. */
const D: StatusForm = {
  effectiveOn: "14/02/2026",
  decisionNo: QD,
  decisionOn: "16/01/2026",
  file: "QD_2150_SapNhap.pdf",
  reason: "Sáp nhập",
  target: "Phòng Hành chính",
};
const TARGET_PH = "Chọn đơn vị nhận sáp nhập...";

const MSG = {
  inactive: "Đơn vị này không còn hoạt động",
  effEmpty: "Ngày hiệu lực không được để trống",
  effInvalid: "Ngày hiệu lực không hợp lệ",
  noEmpty: "Số quyết định không được để trống",
  noChars: "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -",
  noLong: "Số quyết định không được vượt quá 50 ký tự",
  decEmpty: "Ngày quyết định không được để trống",
  decInvalid: "Ngày quyết định không hợp lệ",
  file: "Vui lòng đính kèm file quyết định",
  reason: "Vui lòng chọn lý do sáp nhập",
  target: "Đơn vị nhận sáp nhập không được để trống",
  manager: "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập.",
  success: "Sáp nhập thành công",
};

/** Bước 1: chọn đơn vị trên sơ đồ, chọn chức năng "Sáp nhập đơn vị". */
async function openMerge(page: Page, unitName: string) {
  await openUnit(page, unitName);
  await page.getByRole("button", { name: "Sáp nhập", exact: true }).click();
  await expect(statusDialog(page, TITLE)).toBeVisible();
}

async function expectUnchanged(code = UNIT.code, staff: readonly string[] = UNIT.staff, unit = UNIT.code) {
  expect((await unitStatus(code)).status, "đơn vị vẫn Đang hoạt động").toBe("active");
  for (const s of staff) {
    const row = await staffRow(s);
    expect(row.unit, `${s} vẫn thuộc đơn vị cũ`).toBe(unit);
    expect(row.work_status).toBe("working");
    expect(row.contracts).toBe("valid");
  }
}

test.describe("UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự", () => {
  test.beforeEach(async ({ page }) => {
    await resetOrgStatusData(); // CSDL được khôi phục về trạng thái có sẵn
    await loginOk(page, "CB001");
  });

  // ------------------------------------------------------------------ R1: đơn vị không còn hoạt động
  for (const [id, title, unit] of [
    ["TC_UC1.12_01", "Đơn vị đã giải thể", "Trung tâm Tin học"],
    ["TC_UC1.12_02", "Đơn vị đã sáp nhập", "Phòng Quản trị"],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openUnit(page, unit);
      await expect(page.getByRole("button", { name: "Sáp nhập", exact: true }), "chức năng bị vô hiệu hóa").toBeDisabled();
      await expectMessage(page, MSG.inactive);
      await expect(statusDialog(page, TITLE), "không mở biểu mẫu").toBeHidden();
    });
  }

  test("TC_UC1.12_03 – Nhấn \"Hủy\" trên biểu mẫu", async ({ page }) => {
    await openMerge(page, UNIT.name);
    await fillStatusForm(page, TITLE, D);
    await statusDialog(page, TITLE).getByRole("button", { name: "Hủy" }).click();
    await expect(statusDialog(page, TITLE)).toBeHidden();
    await expect(page, "quay lại sơ đồ cơ cấu tổ chức").toHaveURL(/\/org-units\/?$/);
    await expectUnchanged();
  });

  // ------------------------------------------------------------------ một trường sai
  const invalid: Array<[string, string, Partial<StatusForm>, string]> = [
    ["TC_UC1.12_04", "Ngày hiệu lực để trống", { effectiveOn: "" }, MSG.effEmpty],
    ["TC_UC1.12_05", "Ngày hiệu lực sai định dạng", { effectiveOn: "14-02-2026" }, MSG.effInvalid],
    ["TC_UC1.12_06", "Ngày hiệu lực ngày 00 (min-)", { effectiveOn: "00/02/2026" }, MSG.effInvalid],
    ["TC_UC1.12_07", "Ngày hiệu lực 29/02/2026 (max+)", { effectiveOn: "29/02/2026" }, MSG.effInvalid],
    ["TC_UC1.12_08", "Số quyết định để trống", { decisionNo: "" }, MSG.noEmpty],
    ["TC_UC1.12_09", "Số quyết định có ký tự đặc biệt", { decisionNo: "2150/QĐ-ĐHTL@2026" }, MSG.noChars],
    ["TC_UC1.12_10", "Số quyết định 51 ký tự (max+)", { decisionNo: QD + X(26) }, MSG.noLong],
    ["TC_UC1.12_11", "Ngày quyết định để trống", { decisionOn: "" }, MSG.decEmpty],
    ["TC_UC1.12_12", "Ngày quyết định sai định dạng", { decisionOn: "16-01-2026" }, MSG.decInvalid],
    ["TC_UC1.12_13", "Ngày quyết định ngày 00 (min-)", { decisionOn: "00/01/2026" }, MSG.decInvalid],
    ["TC_UC1.12_14", "Ngày quyết định 32/01/2026 (max+)", { decisionOn: "32/01/2026" }, MSG.decInvalid],
    ["TC_UC1.12_15", "Chưa đính kèm file quyết định", { file: null }, MSG.file],
    ["TC_UC1.12_16", "Chưa chọn lý do", { reason: null }, MSG.reason],
    ["TC_UC1.12_17", "Đơn vị nhận để trống", { target: null }, MSG.target],
    ["TC_UC1.12_38", "Số quyết định chỉ gồm khoảng trắng", { decisionNo: "   " }, MSG.noEmpty],
    ["TC_UC1.12_39", "Số quyết định có khoảng trắng ở giữa", { decisionNo: "2150/QĐ ĐHTL" }, MSG.noChars],
  ];
  for (const [id, title, change, message] of invalid) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openMerge(page, UNIT.name);
      await fillStatusForm(page, TITLE, { ...D, ...change });
      await submitStatusForm(page, TITLE);
      await expectMessage(page, message);
      if (id === "TC_UC1.12_04") {
        await expect.soft(invalidField(page, 'input[name="effectiveOn"]'), "đánh dấu trường Ngày hiệu lực").toHaveCount(1);
      }
      await expect(statusDialog(page, TITLE)).toBeVisible();
      await expectUnchanged();
    });
  }

  // ------------------------------------------------------------------ danh sách Đơn vị nhận
  const searches: Array<[string, string, string]> = [
    ["TC_UC1.12_18", "Tìm đơn vị đã giải thể trong danh sách Đơn vị nhận", "Trung tâm Tin học"],
    ["TC_UC1.12_19", "Tìm đơn vị nút trong danh sách Đơn vị nhận", "Phòng thí nghiệm Phần mềm"],
    ["TC_UC1.12_20", "Tìm chính đơn vị cần sáp nhập trong danh sách Đơn vị nhận", "Phòng Thiết bị"],
  ];
  for (const [id, title, name] of searches) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openMerge(page, UNIT.name);
      const options = await searchUnitOptions(page, TARGET_PH, name);
      expect(options, `"${name}" không có trong danh sách, không chọn được`).not.toContain(name);
    });
  }

  test("TC_UC1.12_21 – Đơn vị còn nhân sự giữ chức vụ quản lý", async ({ page }) => {
    await openMerge(page, "Phòng Đào tạo");
    await fillStatusForm(page, TITLE, D);
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.manager);
    await expectUnchanged("P_DT", ["CB2026030"], "P_DT");
  });

  // ------------------------------------------------------------------ sáp nhập thành công
  const ok: Array<[string, string, Partial<StatusForm>]> = [
    ["TC_UC1.12_22", "Sáp nhập thành công – giá trị danh nghĩa", {}],
    ["TC_UC1.12_23", "Ngày hiệu lực 01/02/2026 (min)", { effectiveOn: "01/02/2026" }],
    ["TC_UC1.12_24", "Ngày hiệu lực 02/02/2026 (min+)", { effectiveOn: "02/02/2026" }],
    ["TC_UC1.12_25", "Ngày hiệu lực 27/02/2026 (max-)", { effectiveOn: "27/02/2026" }],
    ["TC_UC1.12_26", "Ngày hiệu lực 28/02/2026 (max)", { effectiveOn: "28/02/2026" }],
    ["TC_UC1.12_27", "Số quyết định 1 ký tự (min)", { decisionNo: "8" }],
    ["TC_UC1.12_28", "Số quyết định 2 ký tự (min+)", { decisionNo: "85" }],
    ["TC_UC1.12_29", "Số quyết định 49 ký tự (max-)", { decisionNo: QD + X(24) }],
    ["TC_UC1.12_30", "Số quyết định 50 ký tự (max)", { decisionNo: QD + X(25) }],
    ["TC_UC1.12_31", "Ngày quyết định 01/01/2026 (min)", { decisionOn: "01/01/2026" }],
    ["TC_UC1.12_32", "Ngày quyết định 02/01/2026 (min+)", { decisionOn: "02/01/2026" }],
    ["TC_UC1.12_33", "Ngày quyết định 30/01/2026 (max-)", { decisionOn: "30/01/2026" }],
    ["TC_UC1.12_34", "Ngày quyết định 31/01/2026 (max)", { decisionOn: "31/01/2026" }],
  ];
  for (const [id, title, change] of ok) {
    test(`${id} – ${title}`, async ({ page }) => {
      const data = { ...D, ...change };
      await openMerge(page, UNIT.name);
      await fillStatusForm(page, TITLE, data);
      await submitStatusForm(page, TITLE);
      await expectMessage(page, MSG.success);
      await expect(statusDialog(page, TITLE)).toBeHidden();
      expect((await unitStatus(UNIT.code)).status, `"${UNIT.name}" Sáp nhập`).toBe("merged");
      for (const s of UNIT.staff) {
        const row = await staffRow(s);
        expect(row.unit, `${s} chuyển sang Phòng Hành chính`).toBe("PHC");
        expect(row.contracts, `${s} giữ nguyên trạng thái hợp đồng`).toBe("valid");
        expect(row.contract_status).toBe("valid");
        expect(row.work_status, `${s} "Đang công tác"`).toBe("working");
      }
      const ev = await lastEvent(UNIT.code, "MERGE");
      expect(ev, "có dòng lịch sử sáp nhập").not.toBeNull();
      expect(ev.decision_no).toBe(data.decisionNo);
      expect(ev.decision_on).toBe(isoDate(data.decisionOn));
      expect(ev.effective_on).toBe(isoDate(data.effectiveOn));
      expect(ev.merged_into).toBe("PHC");
    });
  }

  test("TC_UC1.12_35 – Sáp nhập đơn vị có đơn vị con", async ({ page }) => {
    await openMerge(page, "Khoa Cơ khí");
    await fillStatusForm(page, TITLE, { ...D, target: "Khoa Điện - Điện tử", reason: "Khác" });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.success);
    expect((await unitStatus("K_CK")).status, '"Khoa Cơ khí" Sáp nhập').toBe("merged");
    for (const [unit, staff] of [["BM-KTCK", "CB2026025"], ["BM-OTO", "CB2026024"]] as const) {
      const u = await unitStatus(unit);
      expect(u.status, `${unit} vẫn "Đang hoạt động"`).toBe("active");
      expect(u.parent, `${unit} hiển thị dưới Khoa Điện - Điện tử`).toBe("K_DDT");
      const s = await staffRow(staff);
      expect(s.unit, `${staff} vẫn thuộc ${unit}`).toBe(unit);
      expect(s.contracts).toBe("valid");
      expect(s.work_status).toBe("working");
    }
    await page.goto("/org-units");
    await page.getByPlaceholder("Tìm kiếm đơn vị...").fill("Bộ môn Ô tô");
    await expect(page.getByText("Khoa Điện - Điện tử", { exact: true })).toBeVisible();
    await expect(page.getByText("Bộ môn Ô tô", { exact: true })).toBeVisible();
  });

  test("TC_UC1.12_36 – Tìm đơn vị con của đơn vị cần sáp nhập trong danh sách Đơn vị nhận", async ({ page }) => {
    await openMerge(page, "Khoa Cơ khí");
    await fillStatusForm(page, TITLE, { ...D, target: null });
    for (const name of ["Bộ môn Ô tô", "Bộ môn Kỹ thuật cơ khí", "Khoa Cơ khí"]) {
      const options = await searchUnitOptions(page, TARGET_PH, name);
      expect.soft(options, `"${name}" không có trong danh sách, không chọn được`).not.toContain(name);
    }
  });

  test("TC_UC1.12_37 – Sáp nhập đơn vị có cả nhân sự và đơn vị con", async ({ page }) => {
    await openMerge(page, "Viện Thủy điện và Năng lượng tái tạo");
    await expect(statusDialog(page, TITLE).getByText("Phòng thí nghiệm Thủy lực"), "danh sách đơn vị con").toBeVisible();
    await fillStatusForm(page, TITLE, { ...D, target: "Khoa Điện - Điện tử", reason: "Tái cơ cấu" });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.success);
    expect((await unitStatus("V_TDNL")).status, "viện Sáp nhập").toBe("merged");
    for (const code of ["CB2026021", "CB2026022"]) {
      const r = await staffRow(code);
      expect(r.unit, `${code} chuyển sang Khoa Điện - Điện tử`).toBe("K_DDT");
      expect(r.contracts, `${code} giữ nguyên trạng thái hợp đồng`).toBe("valid");
      expect(r.work_status, `${code} "Đang công tác"`).toBe("working");
    }
    const u = await unitStatus("PTN-TL");
    expect(u.status, 'Phòng thí nghiệm Thủy lực vẫn "Đang hoạt động"').toBe("active");
    expect(u.parent, "hiển thị dưới Khoa Điện - Điện tử").toBe("K_DDT");
    expect((await staffRow("CB2026023")).unit, "CB2026023 vẫn thuộc Phòng thí nghiệm Thủy lực").toBe("PTN-TL");
  });

  test("TC_UC1.12_40 – Số quyết định có khoảng trắng đầu/cuối được bỏ", async ({ page }) => {
    await openMerge(page, UNIT.name);
    await fillStatusForm(page, TITLE, { ...D, decisionNo: "  85  " });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.success);
    expect((await unitStatus(UNIT.code)).status).toBe("merged");
    for (const s of UNIT.staff) expect((await staffRow(s)).unit, `${s} chuyển sang Phòng Hành chính`).toBe("PHC");
    const ev = await lastEvent(UNIT.code, "MERGE");
    expect(ev?.decision_no, "lịch sử lưu Số QĐ đã bỏ khoảng trắng").toBe("85");
  });

  test("TC_UC1.12_41 – Hai trường sai cùng lúc – chỉ báo trường đầu tiên", async ({ page }) => {
    await openMerge(page, UNIT.name);
    await fillStatusForm(page, TITLE, { ...D, effectiveOn: "", target: null });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.effEmpty);
    await expect(page.getByText(MSG.target), "không báo lỗi Đơn vị nhận").toHaveCount(0);
    const dlg = statusDialog(page, TITLE);
    await expect(dlg.locator('input[name="decisionNo"]'), "giữ Số QĐ").toHaveValue(D.decisionNo);
    await expect(dlg.locator('input[name="decisionOn"]'), "giữ Ngày QĐ").toHaveValue(isoDate(D.decisionOn));
    await expect(dlg.getByText(D.file!), "giữ File").toBeVisible();
    await expect(dlg.locator('button[role="combobox"]'), "giữ Lý do").toHaveText(new RegExp(D.reason!));
    await expectUnchanged();
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.12_01 | Đạt | 3.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.12_02 | Đạt | 3.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.12_03 | Không đạt | 13.7 | quay lại sơ đồ cơ cấu tổ chức (Expected pattern: /\/org-units\/?$/; Received string:  "http://localhost:5173/org-units/465799c8-41f8-40fb-8fb4-c10dd594066f") |
| TC_UC1.12_04 | Đạt | 5.4 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_05 | Không đạt | 12.9 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-12-02", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_06 | Không đạt | 13.0 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-01", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_07 | Không đạt | 13.5 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." *Ghi chú:* Ngày hiệu lực = "", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_08 | Đạt | 6.4 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_09 | Không đạt | 13.0 | Không thấy thông báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_10 | Đạt | 5.9 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_11 | Đạt | 5.7 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "" |
| TC_UC1.12_12 | Không đạt | 12.9 | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-12-01" |
| TC_UC1.12_13 | Không đạt | 13.1 | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-01" |
| TC_UC1.12_14 | Không đạt | 13.0 | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-31" |
| TC_UC1.12_15 | Đạt | 5.6 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_16 | Không đạt | 13.4 | Không thấy thông báo "Vui lòng chọn lý do sáp nhập". Hệ thống hiển thị: "Vui lòng chọn lý do" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_17 | Đạt | 5.3 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_18 | Đạt | 4.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.12_19 | Không đạt | 4.4 | "Phòng thí nghiệm Phần mềm" không có trong danh sách, không chọn được (Expected value: not "Phòng thí nghiệm Phần mềm"; Received array:     ["Phòng thí nghiệm Phần mềm"]) |
| TC_UC1.12_20 | Đạt | 4.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.12_21 | Đạt | 6.0 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_22 | Đạt | 6.5 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_23 | Đạt | 7.6 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-01", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_24 | Đạt | 5.9 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-02", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_25 | Đạt | 6.0 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-27", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_26 | Đạt | 5.7 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-28", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_27 | Đạt | 6.1 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_28 | Đạt | 5.9 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_29 | Đạt | 5.7 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_30 | Đạt | 6.0 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_31 | Đạt | 5.9 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-01" |
| TC_UC1.12_32 | Đạt | 6.9 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-02" |
| TC_UC1.12_33 | Đạt | 9.2 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-30" |
| TC_UC1.12_34 | Đạt | 7.3 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-31" |
| TC_UC1.12_35 | Đạt | 7.5 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_36 | Đạt | 8.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.12_37 | Đạt | 6.3 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_38 | Đạt | 5.7 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_39 | Không đạt | 12.7 | Không thấy thông báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_40 | Đạt | 6.4 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_41 | Không đạt | 13.0 | không báo lỗi Đơn vị nhận (Expected: 0; Received: 1) *Ghi chú:* Ngày hiệu lực = "", Ngày quyết định = "2026-01-16" |

**d) Các ca không đạt – đối chiếu mong đợi và thực tế** (12 ca)

| Mã ca | Kết quả mong đợi (bảng hộp đen) | Kết quả thực tế (hệ thống) |
| :--- | :--- | :--- |
| TC_UC1.12_03 | Quay lại sơ đồ cơ cấu tổ chức; `Phòng Thiết bị` vẫn "Đang hoạt động", 2 nhân sự vẫn thuộc `Phòng Thiết bị`. | quay lại sơ đồ cơ cấu tổ chức (Expected pattern: /\/org-units\/?$/; Received string:  "http://localhost:5173/org-units/465799c8-41f8-40fb-8fb4-c10dd594066f") |
| TC_UC1.12_05 | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" |
| TC_UC1.12_06 | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" |
| TC_UC1.12_07 | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.12_09 | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". Hệ thống hiển thị: "Sáp nhập thành công" |
| TC_UC1.12_12 | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" |
| TC_UC1.12_13 | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" |
| TC_UC1.12_14 | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" |
| TC_UC1.12_16 | Báo "Vui lòng chọn lý do sáp nhập"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Vui lòng chọn lý do sáp nhập". Hệ thống hiển thị: "Vui lòng chọn lý do" |
| TC_UC1.12_19 | `Phòng thí nghiệm Phần mềm` không có trong danh sách, không chọn được. | "Phòng thí nghiệm Phần mềm" không có trong danh sách, không chọn được (Expected value: not "Phòng thí nghiệm Phần mềm"; Received array:     ["Phòng thí nghiệm Phần mềm"]) |
| TC_UC1.12_39 | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". Hệ thống hiển thị: "Sáp nhập thành công" |
| TC_UC1.12_41 | Chỉ báo "Ngày hiệu lực không được để trống" (trường sai đầu tiên theo RB3); **không** báo lỗi Đơn vị nhận; Số QĐ, Ngày QĐ, File, Lý do đã nhập vẫn được giữ; đơn vị vẫn "Đang hoạt động". | không báo lỗi Đơn vị nhận (Expected: 0; Received: 1) |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✓  43 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_01 – Đơn vị đã giải thể (3.4s)
  ✓  44 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_02 – Đơn vị đã sáp nhập (3.2s)
  ✘  45 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_03 – Nhấn "Hủy" trên biểu mẫu (13.7s)
  ✓  46 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_04 – Ngày hiệu lực để trống (5.4s)
  ✘  47 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_05 – Ngày hiệu lực sai định dạng (12.9s)
  ✘  48 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_06 – Ngày hiệu lực ngày 00 (min-) (13.0s)
  ✘  49 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_07 – Ngày hiệu lực 29/02/2026 (max+) (13.5s)
  ✓  50 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_08 – Số quyết định để trống (6.4s)
  ✘  51 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_09 – Số quyết định có ký tự đặc biệt (13.0s)
  ✓  52 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_10 – Số quyết định 51 ký tự (max+) (5.9s)
  ✓  53 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_11 – Ngày quyết định để trống (5.7s)
  ✘  54 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_12 – Ngày quyết định sai định dạng (12.9s)
  ✘  55 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_13 – Ngày quyết định ngày 00 (min-) (13.1s)
  ✘  56 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_14 – Ngày quyết định 32/01/2026 (max+) (13.0s)
  ✓  57 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_15 – Chưa đính kèm file quyết định (5.6s)
  ✘  58 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_16 – Chưa chọn lý do (13.4s)
  ✓  59 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_17 – Đơn vị nhận để trống (5.3s)
  ✓  60 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_38 – Số quyết định chỉ gồm khoảng trắng (5.7s)
  ✘  61 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_39 – Số quyết định có khoảng trắng ở giữa (12.7s)
  ✓  62 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_18 – Tìm đơn vị đã giải thể trong danh sách Đơn vị nhận (4.3s)
  ✘  63 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_19 – Tìm đơn vị nút trong danh sách Đơn vị nhận (4.4s)
  ✓  64 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_20 – Tìm chính đơn vị cần sáp nhập trong danh sách Đơn vị nhận (4.2s)
  ✓  65 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_21 – Đơn vị còn nhân sự giữ chức vụ quản lý (6.0s)
  ✓  66 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_22 – Sáp nhập thành công – giá trị danh nghĩa (6.5s)
  ✓  67 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_23 – Ngày hiệu lực 01/02/2026 (min) (7.6s)
  ✓  68 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_24 – Ngày hiệu lực 02/02/2026 (min+) (5.9s)
  ✓  69 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_25 – Ngày hiệu lực 27/02/2026 (max-) (6.0s)
  ✓  70 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_26 – Ngày hiệu lực 28/02/2026 (max) (5.7s)
  ✓  71 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_27 – Số quyết định 1 ký tự (min) (6.1s)
  ✓  72 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_28 – Số quyết định 2 ký tự (min+) (5.9s)
  ✓  73 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_29 – Số quyết định 49 ký tự (max-) (5.7s)
  ✓  74 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_30 – Số quyết định 50 ký tự (max) (6.0s)
  ✓  75 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_31 – Ngày quyết định 01/01/2026 (min) (5.9s)
  ✓  76 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_32 – Ngày quyết định 02/01/2026 (min+) (6.9s)
  ✓  77 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_33 – Ngày quyết định 30/01/2026 (max-) (9.2s)
  ✓  78 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_34 – Ngày quyết định 31/01/2026 (max) (7.3s)
  ✓  79 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_35 – Sáp nhập đơn vị có đơn vị con (7.5s)
  ✓  80 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_36 – Tìm đơn vị con của đơn vị cần sáp nhập trong danh sách Đơn vị nhận (8.0s)
  ✓  81 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_37 – Sáp nhập đơn vị có cả nhân sự và đơn vị con (6.3s)
  ✓  82 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_40 – Số quyết định có khoảng trắng đầu/cuối được bỏ (6.4s)
  ✘  83 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_41 – Hai trường sai cùng lúc – chỉ báo trường đầu tiên (13.0s)
```

**Nhận xét – lỗi phát hiện**

- Cùng hộp thoại với UC 1.10 nên có cùng nhóm lỗi: ô ngày (TC_UC1.12_05, 06, 07, 12, 13, 14), Số quyết định có ký tự đặc biệt được chấp nhận (TC_UC1.12_09), thông báo "Vui lòng chọn lý do" thay cho "Vui lòng chọn lý do sáp nhập" (TC_UC1.12_16), danh sách Đơn vị nhận có đơn vị nút (TC_UC1.12_19), "Hủy" không quay lại sơ đồ (TC_UC1.12_03).
- Các ca thành công đều đạt: đơn vị "Sáp nhập", nhân sự chuyển sang đơn vị nhận và giữ nguyên trạng thái, đơn vị con chuyển về đơn vị nhận (TC_UC1.12_35), lịch sử lưu đúng.
- **Ca bổ sung (TC_UC1.12_36–41):** đơn vị con của chính đơn vị cần sáp nhập không có trong danh sách Đơn vị nhận (TC_36, đạt); sáp nhập viện có cả nhân sự và đơn vị con chuyển đúng nhân sự và Phòng thí nghiệm Thủy lực (TC_37, đạt); Số QĐ `"  85  "` lưu `85` (TC_40, đạt). Không đạt: Số QĐ có khoảng trắng ở giữa vẫn sáp nhập (TC_39); hai trường sai cùng lúc báo cả hai lỗi (TC_41).
- *Dữ liệu:* bảng hộp đen dùng `CB2026023` cho Phòng thí nghiệm Thủy lực, nên nhân sự Bộ môn Kỹ thuật cơ khí của TC_UC1.12_35 dùng mã `CB2026025`.
