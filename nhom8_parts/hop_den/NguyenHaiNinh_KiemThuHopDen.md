**Nguyễn Hải Ninh – 2351170609**

**Phân hệ: Cơ cấu Tổ chức, Bổ nhiệm & Bãi nhiệm**

**Đặc tả chức năng và kiểm thử hộp đen**

---

**1.8. Use Case: Tạo mới đơn vị tổ chức nhân sự**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.8: TẠO MỚI ĐƠN VỊ TỔ CHỨC NHÂN SỰ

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


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.8: TẠO MỚI ĐƠN VỊ TỔ CHỨC NHÂN SỰ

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


**1.10. Use Case: Giải thể đơn vị tổ chức nhân sự**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.10: GIẢI THỂ ĐƠN VỊ TỔ CHỨC NHÂN SỰ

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


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.10: GIẢI THỂ ĐƠN VỊ TỔ CHỨC NHÂN SỰ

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


**1.12. Use Case: Sáp nhập đơn vị tổ chức nhân sự**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.12: SÁP NHẬP ĐƠN VỊ TỔ CHỨC NHÂN SỰ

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


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.12: SÁP NHẬP ĐƠN VỊ TỔ CHỨC NHÂN SỰ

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
