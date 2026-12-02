**Nguyễn Hải Ninh – 2351170609**

**Phân hệ: Cơ cấu Tổ chức, Bổ nhiệm & Bãi nhiệm**

**Đặc tả chức năng và kiểm thử hộp đen**

*Quy ước ký hiệu dùng chung trong tài liệu:*
- `X1, X2…`: biến đầu vào của chức năng; `X*-V*`: vùng dữ liệu **hợp lệ**; `X*-N*`: vùng dữ liệu **không hợp lệ**.
- `RB1, RB2…`: ràng buộc liên trường và thứ tự kiểm tra; `C* / A* / R*`: điều kiện / hành động / luật trong bảng quyết định (`Xk-Rn` là luật `Rn` trong bảng quyết định của biến `Xk`).
- Giá trị biên: `min` (cận dưới), `nom` (giá trị danh nghĩa ở giữa khoảng), `max` (cận trên); dấu `-/+` là lệch 1 bước ra ngoài hoặc vào trong biên (`min-`, `min+`, `max-`, `max+`).
- Sơ đồ chuyển trạng thái: `S*` (trạng thái), `E*` (sự kiện tác động), `T*` (chuyển tiếp hợp lệ).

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

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- |
| X1 | Đơn vị cha | Chọn trên cây tổ chức | Có | (1) Một đơn vị đã có trên cây.<br>(2) Trạng thái "Đang hoạt động" (không "Giải thể", không "Sáp nhập").<br>(3) Không phải đơn vị nút. | Đơn vị cha giải thể / sáp nhập: "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập."; đơn vị nút: "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." (nút "Thêm mới đơn vị" bị vô hiệu hóa) |
| X2 | Tên đơn vị | Chuỗi ký tự (bỏ khoảng trắng đầu/cuối) | Có | (1) Chỉ gồm chữ cái (kể cả chữ tiếng Việt có dấu), chữ số và khoảng trắng *(giả định)*.<br>(2) `1 ≤ độ dài ≤ 255` ký tự (sau khi bỏ khoảng trắng đầu/cuối). | Trống: "Tên đơn vị không được để trống"; ký tự khác: "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng" *(giả định)*; quá dài: "Tên đơn vị không được vượt quá 255 ký tự" |
| X3 | Mã đơn vị | Chuỗi ký tự | Có | (1) Chỉ gồm chữ in hoa không dấu `A–Z`, chữ số `0–9` và dấu gạch ngang `-` *(giả định)*.<br>(2) `1 ≤ độ dài ≤ 50` ký tự.<br>(3) Duy nhất: chưa có đơn vị nào (kể cả đơn vị đã giải thể / sáp nhập) dùng mã này. | Trống: "Mã đơn vị không được để trống"; ký tự khác: "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -" *(giả định)*; quá dài: "Mã đơn vị không được vượt quá 50 ký tự"; trùng: "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." |
| X4 | Loại đơn vị | Danh sách chọn | Có | (1) Một trong 7 giá trị: Hội đồng, Ban, Khoa, Phòng, Bộ môn, Phòng thí nghiệm, Trung tâm. | "Vui lòng chọn loại đơn vị" |
| X5 | Ngày thành lập | Ngày `dd/mm/yyyy` | Không | (1) Đúng định dạng `dd/mm/yyyy` và là ngày có thật trên lịch.<br>(2) `Ngày thành lập ≤ hôm nay` *(giả định)*. | Sai định dạng / ngày không có thật: "Ngày thành lập không hợp lệ" *(giả định)*; sau hôm nay: "Ngày thành lập không được sau ngày hiện tại" *(giả định)* |
| X6 | Email | Chuỗi ký tự | Không | (1) Đúng dạng `tên@tên-miền`: có đúng một `@`, sau `@` có ít nhất một dấu `.`. | "Email không hợp lệ" |
| X7 | Số điện thoại | Chuỗi ký tự | Không | (1) Chỉ gồm chữ số `0–9`. | "Số điện thoại chỉ được nhập số" |
| X8 | Đơn vị nút | Hộp chọn | Không | (1) Có / Không (mặc định Không).<br>(2) Nếu chọn Có thì về sau không thêm được đơn vị con dưới đơn vị này. | – |
| – | Địa chỉ, Địa chỉ văn phòng, Website | Chuỗi ký tự | Không | Tự do, không ràng buộc. | – |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 → toàn bộ biểu mẫu | Đơn vị cha được kiểm tra **ngay khi nhấn "Thêm mới đơn vị"**; đơn vị cha không hợp lệ thì biểu mẫu không mở, các trường còn lại không được kiểm tra. |
| RB2 | X2 → X7 | Khi nhấn "Lưu", hệ thống kiểm tra lần lượt X2, X3 (loại ký tự, độ dài), X4, X5, X6, X7 và báo lỗi ở **trường sai đầu tiên** *(giả định)*; dữ liệu đã nhập được giữ lại. |
| RB3 | X3 ↔ CSDL | Chỉ khi mọi trường hợp lệ, hệ thống mới tra CSDL để kiểm tra mã trùng. |
| RB4 | Xác nhận | Khi dữ liệu hợp lệ, hệ thống hỏi xác nhận; chọn "Hủy" thì quay về cây tổ chức, không lưu. |
| RB5 | Trạng thái | Đơn vị mới luôn có trạng thái "Đang hoạt động", người dùng không nhập. |
| RB6 | Xử lý phía máy chủ (hàm `createOrgUnit`) | Máy chủ kiểm tra lại toàn bộ theo cùng thứ tự RB1 → RB2 → RB3, dùng đúng thông báo ở bảng b: (1) đơn vị cha không tồn tại → "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" (thông báo riêng của máy chủ, chỉ xảy ra khi gọi trực tiếp API); đơn vị cha giải thể / sáp nhập hoặc là đơn vị nút → thông báo X1; (2) lần lượt X2 → X7, dừng ở trường sai đầu tiên; (3) mã đã có trong CSDL → "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; thành công thì lưu đơn vị "Đang hoạt động" (RB5), ghi 1 dòng lịch sử và trả về "Thêm mới đơn vị thành công". Hộp xác nhận (RB4) và việc vô hiệu hóa nút "Thêm mới đơn vị" do giao diện xử lý. |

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

*Quy ước ngày:* ngày chạy mẫu là `25/10/2026`. Các mốc gắn với "hôm nay" của Ngày thành lập (`24/10`, `25/10`, `26/10/2026`) dịch theo ngày chạy thực tế; các mốc cố định (`01/09/2000`, `31/02/2020`, `29/02/2023`, `29/02/2024`) giữ nguyên.

**a) Xét biến X1 – Đơn vị cha**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1)–(3) có trên cây, "Đang hoạt động", không phải đơn vị nút | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Đơn vị cha là tập rời rạc, không có thứ tự để lấy biên; tách thành 1 vùng hợp lệ (`X1-V1`) và 3 vùng lỗi (`X1-N1..N3`). |

*Phân vùng tương đương:* Nhặt 2 ràng buộc **(2) Trạng thái "Đang hoạt động"** và **(3) Không phải đơn vị nút** (ràng buộc *(1)* luôn thỏa vì chỉ chọn được đơn vị có trên cây; tập rời rạc, không có giá trị biên):
- Từ *(2)* → tách 2 vùng lỗi theo 2 trạng thái đặc tả liệt kê riêng: đã giải thể `X1-N1` và đã sáp nhập `X1-N2` (cùng thông báo nhưng vẫn tách vì hệ thống có thể chỉ chặn một trong hai).
- Từ *(3)* → tách vùng lỗi đơn vị nút `X1-N3`.
- Phần thỏa **đồng thời cả 3 ràng buộc** gộp thành **1 vùng hợp lệ `X1-V1`**. Tổng cộng có **4 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1), (2), (3) | X1-V1 | Đơn vị đang hoạt động, không phải đơn vị nút | Có | `Trường Đại học Thủy Lợi` | Mở biểu mẫu |
| (2) "Đang hoạt động" | X1-N1 | Đơn vị đã giải thể | Không | `Trung tâm Tin học` | Thông báo đơn vị cha giải thể / sáp nhập |
| (2) "Đang hoạt động" | X1-N2 | Đơn vị đã sáp nhập | Không | `Phòng Quản trị` | Thông báo đơn vị cha giải thể / sáp nhập |
| (3) Không phải đơn vị nút | X1-N3 | Đơn vị nút | Không | `Phòng thí nghiệm Phần mềm` | Nút "Thêm mới đơn vị" bị vô hiệu hóa, thông báo đơn vị nút |

*Giá trị biên:* không áp dụng (đơn vị cha là tập không có thứ tự).

*Bảng quyết định của biến X1:* Từ **4 vùng tương đương** (`X1-V1`, `X1-N1..N3`) ứng với 2 ràng buộc và 3 đầu ra khác nhau (theo thứ tự kiểm tra `RB1`), rút ra **2 điều kiện**:
- **C1 (Không giải thể / sáp nhập):** từ ràng buộc *(2)* và 2 vùng `X1-N1`, `X1-N2` (chung thông báo) → `A1`.
- **C2 (Không phải đơn vị nút):** từ ràng buộc *(3)* và vùng `X1-N3` → `A2` (thỏa cả hai là `X1-V1` → `A3`).

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Không giải thể / sáp nhập | F | T | T |
| **C2:** Không phải đơn vị nút | – | F | T |
| **A1:** "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập." | X | | |
| **A2:** Vô hiệu hóa "Thêm mới đơn vị", báo đơn vị nút | | X | |
| **A3:** Đơn vị cha hợp lệ, mở biểu mẫu | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 2 + 1 + 1 = 4 = 2² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X1:* từ 4 vùng và 3 luật → **4 giá trị kiểm thử** (R1: 2 là X1-N1, N2; R2: 1 là X1-N3; R3: 1 là X1-V1).

**b) Xét biến X2 – Tên đơn vị**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc / cách nhập (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Cách nhập: bỏ khoảng trắng đầu/cuối | **Đoán lỗi theo kinh nghiệm** + **Giá trị đặc biệt** | Lỗi hay gặp là hệ thống chỉ kiểm tra "rỗng" mà quên bỏ khoảng trắng: bổ sung chuỗi chỉ khoảng trắng vào `X2-N2` và giá trị đặc biệt `"  Q  "` vào `X2-V1`. |
| Bắt buộc (`Có`) | **Phân vùng tương đương** | Tách lớp không có dữ liệu (`X2-N2`). |
| (1) Chỉ chữ cái, chữ số, khoảng trắng | **Phân vùng tương đương** | Chia theo nội dung: hợp lệ (`X2-V1`) và có ký tự đặc biệt (`X2-N1`); không chia vùng theo độ dài. |
| (2) Độ dài `1..255` ký tự | **Phân tích giá trị biên** | Khoảng đóng có thứ tự, dễ nhầm `≤`/`<` hoặc cắt chuỗi (`min, min+, nom, max-, max, max+`; `min- = 0` trùng `X2-N2`). |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và **(1) Chỉ chữ cái, chữ số, khoảng trắng** (bỏ qua độ dài `(2)` để xét ở *Giá trị biên*):
- Từ *Bắt buộc* kết hợp đoán lỗi khi bỏ khoảng trắng đầu/cuối → vùng không có dữ liệu `X2-N2` (chuỗi chỉ gồm khoảng trắng thuộc vùng này, không thuộc `X2-V1`, vì sau khi bỏ khoảng trắng đầu/cuối độ dài còn 0).
- Từ *(1)* → vùng có ký tự đặc biệt `X2-N1`.
- Phần thỏa **đồng thời cả hai** gộp thành **1 vùng hợp lệ `X2-V1`** (kèm giá trị đặc biệt theo *Cách nhập*). Tổng cộng có **3 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X2-V1 | Chỉ chữ cái, chữ số, khoảng trắng (có ít nhất một chữ cái hoặc chữ số) | Có | `Khoa Kinh tế`; `"  Q  "` *(giá trị đặc biệt: khoảng trắng đầu/cuối)* | Hợp lệ (lưu đã bỏ khoảng trắng đầu/cuối) |
| (1) Loại ký tự | X2-N1 | Có ký tự đặc biệt (`@ # $ % & * / …`) | Không | `Khoa Kinh tế @HN` | "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng" |
| Bắt buộc (`Có`) | X2-N2 | Không có dữ liệu: để trống hoặc chỉ gồm khoảng trắng | Không | *(trống)*; `"   "` (3 khoảng trắng) *(kinh nghiệm)* | "Tên đơn vị không được để trống" |

*Giá trị biên:*
- *Ràng buộc (2) – Độ dài `1..255` ký tự* (khoảng đóng, bước 1 ký tự; `nom = (1 + 255) / 2 = 128`; áp dụng cho X2-V1; `min- = 0` trùng X2-N2; `B×n` là chuỗi `n` chữ `B`):

| min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 1 (`Q`) | 2 (`QT`) | 128 (`B×128`) | 254 (`B×254`) | 255 (`B×255`) | 256 (`B×256`) |

- *Giá trị đặc biệt:* `"  Q  "` (2 khoảng trắng + `Q` + 2 khoảng trắng) – theo đặc tả khoảng trắng đầu/cuối bị bỏ nên được chấp nhận và lưu thành `Q` (độ dài 1 = `min`); giá trị này kiểm tra hệ thống có thực sự bỏ khoảng trắng trước khi đếm độ dài và lưu.

*Bảng quyết định của biến X2 (kết hợp vùng và biên):* Từ **3 vùng tương đương** (`X2-V1`, `X2-N1`, `X2-N2`), **6 giá trị biên** độ dài và giá trị đặc biệt ở trên, nhóm theo thứ tự kiểm tra và 4 đầu ra khác nhau để lập **3 điều kiện**:
- **C1 (Có dữ liệu):** từ ràng buộc *Bắt buộc* và vùng `X2-N2` (trống, `"   "`) → `A1`.
- **C2 (Chỉ chữ cái, chữ số, khoảng trắng):** từ ràng buộc *(1)* và vùng `X2-N1` → `A2`.
- **C3 (`độ dài ≤ 255`):** từ miền giá trị biên của ràng buộc *(2)* (`max+ = 256` vi phạm → `A3`; `min..max` và `"  Q  "` thỏa → `A4`).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| **C1:** Có dữ liệu | F | T | T | T |
| **C2:** Chỉ chữ cái, chữ số, khoảng trắng | – | F | T | T |
| **C3:** `độ dài ≤ 255` | – | – | F | T |
| **A1:** "Tên đơn vị không được để trống" | X | | | |
| **A2:** "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng" | | X | | |
| **A3:** "Tên đơn vị không được vượt quá 255 ký tự" | | | X | |
| **A4:** Tên hợp lệ | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 4 + 2 + 1 + 1 = 8 = 2³ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X2:* từ 3 vùng, 6 giá trị biên (`min-` trùng X2-N2), 1 giá trị đặc biệt và 4 luật → **10 giá trị kiểm thử** (R1: 2 là trống và `"   "`; R2: 1 là X2-N1; R3: 1 là `max+ = 256`; R4: 6 gồm `min, min+, nom, max-, max` và `"  Q  "`).

**c) Xét biến X3 – Mã đơn vị**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) chỉ `A–Z`, `0–9`, `-` | **Phân vùng tương đương** | Chia theo nội dung: hợp lệ (`X3-V1`), để trống (`X3-N2`), có ký tự khác (`X3-N1`). |
| (3) Duy nhất (kể cả đơn vị đã giải thể / sáp nhập) | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Gộp với *(1)* để các vùng rời nhau, tách vùng đã có trong CSDL (`X3-N3`); lấy 2 đại diện vì lỗi hay gặp là chỉ tra trùng trong các đơn vị đang hoạt động. |
| (2) Độ dài `1..50` ký tự | **Phân tích giá trị biên** | Khoảng đóng có thứ tự, dễ nhầm `≤`/`<` hoặc cắt chuỗi (`min, min+, nom, max-, max, max+`; `min- = 0` trùng `X3-N2`). |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)**, **(1) Chỉ chữ in hoa, chữ số, dấu `-`** và **(3) Duy nhất** (bỏ qua độ dài `(2)` để xét ở *Giá trị biên*); gộp ràng buộc loại ký tự với ràng buộc "chưa có trong CSDL" để các vùng rời nhau – mỗi mã thuộc đúng một vùng:
- Từ *Bắt buộc* → vùng để trống `X3-N2`; từ *(1)* → vùng có chữ thường, chữ có dấu, khoảng trắng hoặc ký tự đặc biệt `X3-N1`.
- Từ *(3)* → vùng đúng loại ký tự nhưng **đã có** trong CSDL `X3-N3`; lấy 2 đại diện (mã của đơn vị đang hoạt động và mã của đơn vị đã giải thể) vì đặc tả nói rõ "kể cả đơn vị đã giải thể / sáp nhập".
- Phần thỏa **đồng thời cả 3 ràng buộc** gộp thành **1 vùng hợp lệ `X3-V1`**. Tổng cộng có **4 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1), (3) | X3-V1 | Chỉ chữ in hoa `A–Z`, chữ số, dấu `-` và **chưa có** trong CSDL | Có | `KT` | Hợp lệ |
| (1) Loại ký tự | X3-N1 | Có chữ thường, chữ có dấu, khoảng trắng hoặc ký tự đặc biệt khác | Không | `kt 01` | "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -" |
| Bắt buộc (`Có`) | X3-N2 | Để trống | Không | *(trống)* | "Mã đơn vị không được để trống" |
| (3) Duy nhất | X3-N3 | Chỉ chữ in hoa, chữ số, dấu `-` nhưng **đã có** trong CSDL (kể cả mã của đơn vị đã giải thể / sáp nhập) | Không | `CNTT` (mã của Khoa CNTT, đang hoạt động); `TTTH` (mã của Trung tâm Tin học, đã giải thể) | "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." |

*Giá trị biên – Ràng buộc (2) Độ dài `1..50` ký tự* (khoảng đóng, bước 1 ký tự; `nom = (1 + 50) / 2` làm tròn xuống `= 25`; áp dụng cho X3-V1; `min- = 0` trùng X3-N2; `M×n` là chuỗi `n` chữ `M`):

| min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 1 (`Q`) | 2 (`QT`) | 25 (`TT-DAO-TAO-QUOC-TE-HN-001`) | 49 (`M×49`) | 50 (`M×50`) | 51 (`M×51`) |

*Bảng quyết định của biến X3 (kết hợp vùng và biên):* Từ **4 vùng tương đương** (`X3-V1`, `X3-N1..N3`) và **6 giá trị biên** độ dài ở trên, nhóm theo thứ tự kiểm tra (`RB2` rồi `RB3`) và 5 đầu ra khác nhau để lập **4 điều kiện**:
- **C1 (Có dữ liệu):** từ ràng buộc *Bắt buộc* và vùng `X3-N2` → `A1`.
- **C2 (Chỉ chữ in hoa, chữ số, dấu `-`):** từ ràng buộc *(1)* và vùng `X3-N1` → `A2`.
- **C3 (`độ dài ≤ 50`):** từ miền giá trị biên của ràng buộc *(2)* (`max+ = 51` vi phạm → `A3`; `min..max` thỏa).
- **C4 (Chưa có trong CSDL):** từ ràng buộc *(3)* và vùng `X3-N3` → `A4` (thỏa cả `C1..C4` là vùng `X3-V1` → `A5`).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **C1:** Có dữ liệu | F | T | T | T | T |
| **C2:** Chỉ chữ in hoa, chữ số, dấu `-` | – | F | T | T | T |
| **C3:** `độ dài ≤ 50` | – | – | F | T | T |
| **C4:** Chưa có trong CSDL | – | – | – | F | T |
| **A1:** "Mã đơn vị không được để trống" | X | | | | |
| **A2:** "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -" | | X | | | |
| **A3:** "Mã đơn vị không được vượt quá 50 ký tự" | | | X | | |
| **A4:** "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | | | | X | |
| **A5:** Mã hợp lệ | | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X3:* từ 4 vùng, 6 giá trị biên (`min-` trùng X3-N2) và 5 luật → **10 giá trị kiểm thử** (R1: 1 là X3-N2; R2: 1 là X3-N1; R3: 1 là `max+ = 51`; R4: 2 là X3-N3 `CNTT`, `TTTH`; R5: 5 là `min, min+, nom, max-, max`).

**d) Xét biến X4 – Loại đơn vị**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) một trong 7 giá trị | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Danh sách chọn gồm 7 giá trị rời rạc, không có thứ tự; mọi lựa chọn có cùng xử lý đi tiếp nên gộp thành 1 vùng hợp lệ. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và **(1) Một trong 7 giá trị** (tập chọn rời rạc, không có giá trị biên):
- Từ *Bắt buộc* → tách vùng chưa chọn `X4-N1`.
- Đã chọn một trong 7 loại đều có cùng xử lý nên gộp thành **1 vùng hợp lệ `X4-V1`** (đại diện `Khoa`; ca TC_UC1.8_28 dùng `Phòng thí nghiệm` để phủ thêm giá trị). Tổng cộng có **2 vùng**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X4-V1 | Đã chọn một trong 7 loại | Có | `Khoa` (thêm `Phòng thí nghiệm` ở TC_UC1.8_28) | Hợp lệ |
| Bắt buộc (`Có`) | X4-N1 | Chưa chọn loại | Không | *(chưa chọn)* | "Vui lòng chọn loại đơn vị" |

*Giá trị biên:* không áp dụng (danh sách không có thứ tự).

*Bảng quyết định của biến X4:* Từ **2 vùng tương đương** (`X4-V1`, `X4-N1`) ứng với ràng buộc *Bắt buộc*, rút ra **1 điều kiện** **C1:** Đã chọn loại đơn vị (`F` là `X4-N1` → `A1`; `T` là `X4-V1` → `A2`).

| Điều kiện / Hành động | R1 | R2 |
| :--- | :---: | :---: |
| **C1:** Đã chọn loại đơn vị | F | T |
| **A1:** "Vui lòng chọn loại đơn vị" | X | |
| **A2:** Loại đơn vị hợp lệ | | X |

*Kiểm tra đầy đủ bảng quyết định:* 1 + 1 = 2 = 2¹ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X4:* từ 2 vùng và 2 luật → **2 giá trị kiểm thử** (R1: 1 là X4-N1; R2: 1 là X4-V1).

**e) Xét biến X5 – Ngày thành lập**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Không bắt buộc | **Phân vùng tương đương** | Bỏ trống là một vùng hợp lệ riêng (`X5-V1`). |
| (1) Đúng định dạng `dd/mm/yyyy`, ngày có thật | **Phân vùng tương đương** + **Giá trị đặc biệt** + **Đoán lỗi theo kinh nghiệm** | `X5-N1` gộp hai nguyên nhân cùng một thông báo nhưng lấy đại diện cho **cả hai** (ngày không có thật, sai định dạng) vì đây là hai phép kiểm tra khác nhau, hệ thống có thể làm đúng một mà sai phép kia; cặp `29/02/2024` – `29/02/2023` kiểm tra logic năm nhuận. |
| (2) `Ngày thành lập ≤ hôm nay` | **Phân tích giá trị biên** | Miền ngày có thứ tự, dễ lệch `±1` ngày tại cận trên; chỉ có cận trên nên lấy `nom, max-, max, max+`. |

*Phân vùng tương đương:* Nhặt **Không bắt buộc** và **(1) Đúng định dạng `dd/mm/yyyy`, ngày có thật** (bỏ qua khoảng ngày `(2)` để xét ở *Giá trị biên*):
- Phần hợp lệ tách thành **2 vùng** khác trạng thái nhập: để trống `X5-V1` và ngày có thật, đúng định dạng `X5-V2` (kèm giá trị đặc biệt năm nhuận `29/02/2024`).
- Từ *(1)* → vùng sai định dạng hoặc ngày không có thật `X5-N1` (gồm cả `29/02` năm không nhuận). Tổng cộng có **3 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Không bắt buộc | X5-V1 | Để trống (trường không bắt buộc) | Có | *(trống)* | Hợp lệ |
| (1), (2) | X5-V2 | Ngày có thật, đúng định dạng `dd/mm/yyyy` | Có | `01/09/2000`; `29/02/2024` *(giá trị đặc biệt: năm nhuận)* | Hợp lệ (nếu `≤ hôm nay`) |
| (1) Định dạng & ngày có thật | X5-N1 | Sai định dạng hoặc ngày không có thật | Không | `31/02/2020` (ngày không có thật); `2020-02-01` (sai định dạng); `29/02/2023` *(giá trị đặc biệt: năm không nhuận)* | "Ngày thành lập không hợp lệ" |

*Giá trị biên – Ràng buộc (2) `Ngày thành lập ≤ hôm nay`* (cận đóng một phía, bước 1 ngày, hôm nay `25/10/2026`; phía dưới không có cận nên không có `min-`, `min`, `min+`; áp dụng cho X5-V2):

| nom | max- | max | max+ |
| :---: | :---: | :---: | :---: |
| `01/09/2000` | `24/10/2026` | `25/10/2026` | `26/10/2026` |

*Bảng quyết định của biến X5 (kết hợp vùng, đặc biệt và biên):* Từ **3 vùng tương đương** (`X5-V1`, `X5-V2`, `X5-N1`), cặp năm nhuận `29/02` và **4 giá trị biên** ở trên, nhóm theo thứ tự kiểm tra và 4 đầu ra để lập **3 điều kiện**:
- **C1 (Có nhập ngày):** từ trạng thái *Không bắt buộc* và vùng bỏ trống `X5-V1` (bỏ trống thì hợp lệ ngay → `A1`, bỏ qua `C2, C3`).
- **C2 (Đúng định dạng, ngày có thật):** từ ràng buộc *(1)* và vùng `X5-N1` (`31/02/2020`, `2020-02-01`, `29/02/2023`) → `A2`.
- **C3 (`≤ hôm nay`):** từ cận trên của ràng buộc *(2)* (`max+ = 26/10/2026` vi phạm → `A3`; `nom, max-, max` và `29/02/2024` thỏa → `A4`).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| **C1:** Có nhập ngày | F | T | T | T |
| **C2:** Đúng định dạng, ngày có thật | – | F | T | T |
| **C3:** `≤ hôm nay` | – | – | F | T |
| **A1:** Ngày hợp lệ (bỏ trống) | X | | | |
| **A2:** "Ngày thành lập không hợp lệ" | | X | | |
| **A3:** "Ngày thành lập không được sau ngày hiện tại" | | | X | |
| **A4:** Ngày hợp lệ | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 4 + 2 + 1 + 1 = 8 = 2³ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X5:* từ 3 vùng, 4 giá trị biên + cặp đặc biệt `29/02` và 4 luật → **9 giá trị kiểm thử** (R1: 1 là X5-V1; R2: 3 là `31/02/2020`, `2020-02-01`, `29/02/2023`; R3: 1 là `max+ = 26/10/2026`; R4: 4 gồm `nom = 01/09/2000`, `max- = 24/10/2026`, `max = 25/10/2026` và `29/02/2024`).

**f) Xét biến X6 – Email**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Không bắt buộc | **Phân vùng tương đương** | Bỏ trống là một vùng hợp lệ riêng (`X6-V1`). |
| (1) Dạng `tên@tên-miền`: đúng một `@`, sau `@` có ít nhất một `.` | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** *(không áp dụng giá trị biên độ dài)* | Định dạng gồm ba điều kiện con độc lập (có `@`, chỉ một `@`, có `.` sau `@`), mỗi điều kiện có thể bị cài đặt sai riêng nên lấy một giá trị vi phạm cho mỗi điều kiện con; số lượng `@ = 1` là "biên" của điều kiện con nên lấy 0 và 2 `@`. |

*Phân vùng tương đương:* Nhặt **Không bắt buộc** và **(1) Dạng `tên@tên-miền`** (không có ràng buộc độ dài):
- Phần hợp lệ tách thành **2 vùng**: để trống `X6-V1` và đúng định dạng `X6-V2`.
- Từ *(1)* → vùng sai định dạng `X6-N1`, lấy 3 đại diện ứng với 3 điều kiện con: thiếu `@`, hai `@`, không có `.` sau `@`. Tổng cộng có **3 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Không bắt buộc | X6-V1 | Để trống | Có | *(trống)* | Hợp lệ |
| (1) Định dạng | X6-V2 | Đúng dạng `tên@tên-miền` | Có | `kt@tlu.edu.vn` | Hợp lệ |
| (1) Định dạng | X6-N1 | Sai định dạng (thiếu `@`, nhiều hơn một `@`, không có `.` sau `@`) | Không | `luat.tlu.edu.vn` (0 `@`); `kt@@tlu.edu.vn` (2 `@`); `kt@tlu` (không có `.` sau `@`) | "Email không hợp lệ" |

*Giá trị biên:* không áp dụng (đặc tả không ràng buộc độ dài; "biên" số lượng `@` đã lấy trong `X6-N1`).

*Bảng quyết định của biến X6:* Từ **3 vùng tương đương** (`X6-V1`, `X6-V2`, `X6-N1`) ứng với 2 đầu ra, rút ra **2 điều kiện**:
- **C1 (Có nhập):** từ trạng thái *Không bắt buộc* và vùng bỏ trống `X6-V1` (bỏ trống thì hợp lệ ngay → `A1`).
- **C2 (Đúng dạng `tên@tên-miền`):** từ ràng buộc *(1)* và vùng `X6-N1` → `A2` (thỏa là `X6-V2` → `A1`).

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Có nhập | F | T | T |
| **C2:** Đúng dạng `tên@tên-miền` | – | F | T |
| **A1:** Email hợp lệ | X | | X |
| **A2:** "Email không hợp lệ" | | X | |

*Kiểm tra đầy đủ bảng quyết định:* 2 + 1 + 1 = 4 = 2² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X6:* từ 3 vùng và 3 luật → **5 giá trị kiểm thử** (R1: 1 là X6-V1; R2: 3 đại diện X6-N1 `luat.tlu.edu.vn`, `kt@@tlu.edu.vn`, `kt@tlu`; R3: 1 là X6-V2).

**g) Xét biến X7 – Số điện thoại**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Không bắt buộc và (1) chỉ gồm chữ số | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Đặc tả không ràng buộc độ dài; chỉ tách theo nội dung: trống (`X7-V1`), chỉ chữ số (`X7-V2`), có ký tự khác (`X7-N1`). |

*Phân vùng tương đương:* Nhặt **Không bắt buộc** và **(1) Chỉ gồm chữ số `0–9`** (không có giá trị biên):
- Phần hợp lệ tách thành **2 vùng**: để trống `X7-V1` và chỉ chữ số `X7-V2`.
- Từ *(1)* → vùng có ký tự không phải chữ số `X7-N1`. Tổng cộng có **3 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Không bắt buộc | X7-V1 | Để trống | Có | *(trống)* | Hợp lệ |
| (1) Chỉ chữ số | X7-V2 | Chỉ gồm chữ số | Có | `0243852201` | Hợp lệ |
| (1) Chỉ chữ số | X7-N1 | Có ký tự không phải chữ số | Không | `0243-852202` | "Số điện thoại chỉ được nhập số" |

*Giá trị biên:* không áp dụng (đặc tả không ràng buộc độ dài).

*Bảng quyết định của biến X7:* Từ **3 vùng tương đương** (`X7-V1`, `X7-V2`, `X7-N1`) ứng với 2 đầu ra, rút ra **2 điều kiện**:
- **C1 (Có nhập):** từ trạng thái *Không bắt buộc* và vùng bỏ trống `X7-V1` (bỏ trống thì hợp lệ ngay → `A1`).
- **C2 (Chỉ gồm chữ số):** từ ràng buộc *(1)* và vùng `X7-N1` → `A2` (thỏa là `X7-V2` → `A1`).

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Có nhập | F | T | T |
| **C2:** Chỉ gồm chữ số | – | F | T |
| **A1:** Số điện thoại hợp lệ | X | | X |
| **A2:** "Số điện thoại chỉ được nhập số" | | X | |

*Kiểm tra đầy đủ bảng quyết định:* 2 + 1 + 1 = 4 = 2² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X7:* từ 3 vùng và 3 luật → **3 giá trị kiểm thử** (R1: 1 là X7-V1; R2: 1 là X7-N1; R3: 1 là X7-V2).

**h) Xét biến X8 – Đơn vị nút**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Không bắt buộc, (1)–(2) hộp chọn Có / Không | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Kiểu Boolean chỉ có Có / Không, không có miền liên tục; cả hai đều hợp lệ, khác nhau ở thuộc tính "đơn vị nút" của đơn vị được lưu. |

*Phân vùng tương đương:* Nhặt **(1) Có / Không** và **(2) Chọn Có thì về sau không thêm được đơn vị con** (không bắt buộc, không có điều kiện lỗi và không có giá trị biên):
- Hai giá trị cho hai kết quả lưu khác nhau nên tách thành **2 vùng hợp lệ**: Không (mặc định) `X8-V1` và Có `X8-V2`. Tổng cộng có **2 vùng**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1) Có / Không | X8-V1 | Không tích (mặc định) | Có | Không | Lưu đơn vị không phải đơn vị nút |
| (1), (2) | X8-V2 | Tích "Đơn vị nút" | Có | Có | Lưu đơn vị được đánh dấu đơn vị nút (về sau nút "Thêm mới đơn vị" của đơn vị này bị vô hiệu hóa) |

*Giá trị biên:* không áp dụng (kiểu Boolean).

*Bảng quyết định của biến X8:* Từ **2 vùng Boolean** (`X8-V1`, `X8-V2`) ứng với ràng buộc *(1)–(2)*, rút ra **1 điều kiện** **C1:** Tích "Đơn vị nút" (`F` là `X8-V1` → `A1`; `T` là `X8-V2` → `A2`).

| Điều kiện / Hành động | R1 | R2 |
| :--- | :---: | :---: |
| **C1:** Tích "Đơn vị nút" | F | T |
| **A1:** Lưu đơn vị thường | X | |
| **A2:** Lưu đơn vị nút | | X |

*Kiểm tra đầy đủ bảng quyết định:* 1 + 1 = 2 = 2¹ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X8:* từ 2 vùng Boolean và 2 luật → **2 giá trị hợp lệ**.

**i) Sơ đồ chuyển trạng thái**

Vòng đời trạng thái của đơn vị dùng chung cho UC 1.8, 1.10, 1.12 được lập **một lần** ở **UC 1.12 mục h** (trạng thái, sự kiện, sơ đồ, bảng trạng thái, độ phủ). UC 1.8 sinh ra đơn vị ở **S1** "Đang hoạt động" (sự kiện **E1** *Tạo mới*) và chỉ cho **E2** *Thêm đơn vị con* dưới đơn vị cha ở **S1**. Các ca của UC 1.8 tham gia: TC_UC1.8_17 (**T1**), TC_UC1.8_28 (**T2**), TC_UC1.8_01, TC_UC1.8_02 (chuyển không hợp lệ *Thêm đơn vị con* từ **S2** "Giải thể" / **S3** "Sáp nhập"), TC_UC1.8_15, TC_UC1.8_31 (chuyển không hợp lệ *Tạo mới* một đơn vị đã tồn tại).

**j) Bảng quyết định cho toàn bộ chức năng**

*Ánh xạ ràng buộc toàn chức năng (Đặc tả c):* Tổng hợp kết quả phân tích 8 biến **X1** (4 giá trị), **X2** (10), **X3** (10), **X4** (2), **X5** (9), **X6** (5), **X7** (3), **X8** (2) cùng quy tắc liên trường `RB1–RB6` theo đúng thứ tự kiểm tra để lập **10 điều kiện** của bảng quyết định ($2^{10}$). Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của bảng quyết định từng biến ở mục a–h) ở bước kiểm tra tương ứng:
- **C1 (Đơn vị cha không giải thể / sáp nhập):** từ `RB1`, luật R1 của X1 (`X1-N1`, `X1-N2`) → `A1`.
- **C2 (Đơn vị cha không phải đơn vị nút):** từ `RB1`, luật R2 của X1 (`X1-N3`) → `A2`.
- **C3 (Tên hợp lệ):** từ `RB2`, gộp luật R1–R3 của X2 (`X2-N2`, `X2-N1`, `max+`) → `A3`.
- **C4 (Mã có dữ liệu, đúng loại ký tự và độ dài):** từ `RB2`, gộp luật R1–R3 của X3 (`X3-N2`, `X3-N1`, `max+`) → `A4`.
- **C5 (Đã chọn loại):** từ `RB2`, luật R1 của X4 (`X4-N1`) → `A5`.
- **C6 (Ngày thành lập hợp lệ):** từ `RB2`, gộp luật R2, R3 của X5 (`X5-N1`, `max+`) → `A6` (luật R1, R4 của X5 thỏa).
- **C7 (Email hợp lệ):** từ `RB2`, luật R2 của X6 (`X6-N1`) → `A7`.
- **C8 (Số điện thoại hợp lệ):** từ `RB2`, luật R2 của X7 (`X7-N1`) → `A8`.
- **C9 (Mã chưa có trong CSDL):** từ `RB3`, luật R4 của X3 (`X3-N3`) chỉ được tra khi mọi trường đã hợp lệ → `A9`.
- **C10 (Người dùng xác nhận lưu):** từ `RB4`, chọn "Hủy" ở hộp xác nhận → `A10`; xác nhận → `A11` (đơn vị lưu ở trạng thái "Đang hoạt động" theo `RB5`).

- **A1:** Thông báo đơn vị cha giải thể / sáp nhập, không mở biểu mẫu. **A2:** Vô hiệu hóa "Thêm mới đơn vị", thông báo đơn vị nút. **A3:** Báo lỗi Tên (A1–A3 của X2). **A4:** Báo lỗi Mã (A1–A3 của X3). **A5:** "Vui lòng chọn loại đơn vị". **A6:** Báo lỗi Ngày thành lập. **A7:** "Email không hợp lệ". **A8:** "Số điện thoại chỉ được nhập số". **A9:** "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.". **A10:** Quay lại cây tổ chức, không lưu. **A11:** Thêm đơn vị thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 | R11 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **C1:** Đơn vị cha không giải thể / sáp nhập | F | T | T | T | T | T | T | T | T | T | T |
| **C2:** Đơn vị cha không phải đơn vị nút | – | F | T | T | T | T | T | T | T | T | T |
| **C3:** Tên hợp lệ | – | – | F | T | T | T | T | T | T | T | T |
| **C4:** Mã đúng loại ký tự và độ dài | – | – | – | F | T | T | T | T | T | T | T |
| **C5:** Đã chọn loại | – | – | – | – | F | T | T | T | T | T | T |
| **C6:** Ngày thành lập hợp lệ | – | – | – | – | – | F | T | T | T | T | T |
| **C7:** Email hợp lệ | – | – | – | – | – | – | F | T | T | T | T |
| **C8:** Số điện thoại hợp lệ | – | – | – | – | – | – | – | F | T | T | T |
| **C9:** Mã chưa có trong CSDL | – | – | – | – | – | – | – | – | F | T | T |
| **C10:** Người dùng xác nhận lưu | – | – | – | – | – | – | – | – | – | F | T |
| **A1:** Báo đơn vị cha giải thể / sáp nhập | X | | | | | | | | | | |
| **A2:** Vô hiệu hóa, báo đơn vị nút | | X | | | | | | | | | |
| **A3:** Báo lỗi Tên | | | X | | | | | | | | |
| **A4:** Báo lỗi Mã (trống / ký tự / độ dài) | | | | X | | | | | | | |
| **A5:** "Vui lòng chọn loại đơn vị" | | | | | X | | | | | | |
| **A6:** Báo lỗi Ngày thành lập | | | | | | X | | | | | |
| **A7:** "Email không hợp lệ" | | | | | | | X | | | | |
| **A8:** "Số điện thoại chỉ được nhập số" | | | | | | | | X | | | |
| **A9:** "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | | | | | | | | | X | | |
| **A10:** Quay lại cây tổ chức, không lưu | | | | | | | | | | X | |
| **A11:** "Thêm mới đơn vị thành công" | | | | | | | | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 512 + 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 1024 = 2¹⁰ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Phân bổ ca kiểm thử từ 11 luật (kết hợp các giá trị ở mục a–h):* mỗi giá trị không hợp lệ của biến ở mục a–h là một ca, chỉ thay một giá trị so với dữ liệu chuẩn; luật thành công cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:
- **R1 (2 ca):** Đơn vị cha đã giải thể, đã sáp nhập (`X1-N1`, `X1-N2`). **R2 (1 ca):** Đơn vị cha là đơn vị nút (`X1-N3`).
- **R3 (5 ca):** Tên trống / chỉ khoảng trắng (`X2-N2`), có ký tự đặc biệt (`X2-N1`), dài 256 ký tự (`X2 max+`) + 1 ca sai đồng thời 2 trường (Tên trống & Mã `kt 01`) để kiểm tra quy tắc dừng ở lỗi đầu tiên `RB2` *(ngoại lệ có chủ đích của nguyên tắc mỗi ca lỗi chỉ thay 1 giá trị)*.
- **R4 (3 ca):** Mã trống (`X3-N2`), sai loại ký tự (`X3-N1`), dài 51 ký tự (`X3 max+`). **R5 (1 ca):** Chưa chọn loại (`X4-N1`).
- **R6 (4 ca):** Ngày thành lập không có thật (`31/02/2020`), sai định dạng (`2020-02-01`), `29/02/2023` (năm không nhuận), sau hôm nay (`X5 max+`).
- **R7 (3 ca):** Email thiếu `@`, hai `@`, không có `.` sau `@` (`X6-N1`). **R8 (1 ca):** SĐT có ký tự không phải số (`X7-N1`).
- **R9 (2 ca):** Mã trùng đơn vị đang hoạt động (`CNTT`) và đơn vị đã giải thể (`TTTH`) (`X3-N3`). **R10 (1 ca):** Dữ liệu chuẩn, chọn "Hủy" ở hộp xác nhận.
- **R11 (14 ca – Thêm đơn vị thành công):**
  - 1 ca danh nghĩa: X1-V1, X2 `nom` (128 ký tự), X3 `nom` (25 ký tự), X4 `Khoa`, X5 `nom`, X6-V2, X7-V2, X8 Không.
  - 10 ca biên: X2 chạy qua `min, min+, max-, max` (4 ca), X3 chạy qua `min, min+, max-, max` (4 ca), X5 chạy qua `max-, max` (2 ca).
  - 1 ca chỉ nhập trường bắt buộc: X5-V1, X6-V1, X7-V1 (để trống) và X8-V2 (tích "Đơn vị nút").
  - 2 ca giá trị đặc biệt: Tên `"  Q  "` (bỏ khoảng trắng đầu/cuối) và Ngày thành lập `29/02/2024` (năm nhuận). Mọi giá trị hợp lệ của X1–X8 đều xuất hiện ít nhất một lần.
- **Tổng:** 2 + 1 + 5 + 3 + 1 + 4 + 3 + 1 + 2 + 1 + 14 = **37 ca kiểm thử** (23 ca không hợp lệ / hủy, 14 ca thành công).

**k) Bảng ca kiểm thử của chức năng**

*Nguồn xây dựng ca kiểm thử:* **37 ca kiểm thử** dưới đây được suy ra theo nguyên tắc **bao phủ tối đa với số ca tối thiểu**: lấy **11 luật (`R1–R11`) của Bảng quyết định toàn chức năng (mục j)** làm khung (`11` ca gốc), rồi tách thêm **26 ca mở rộng** (tách riêng từng vùng / đại diện không hợp lệ của `X1, X2, X3, X5, X6` để tránh che lỗi, 1 ca thử dừng lỗi đầu `RB2`, các biên `min, min+, max-, max` của `X2, X3`, `max-, max` của `X5`, ca chỉ nhập trường bắt buộc và 2 giá trị đặc biệt ở `R11` theo mục a–h; chi tiết ánh xạ xem cột *Luật – giá trị*).

*Dữ liệu chung:*
- Đăng nhập Quản trị viên hoặc Phòng TCCB; hôm nay `25/10/2026` (các ngày `24/10/2026`, `25/10/2026`, `26/10/2026` ứng với hôm qua / hôm nay / ngày mai, phải dịch theo ngày chạy thực tế). CSDL có sẵn: Khoa CNTT (mã `CNTT`, "Đang hoạt động", **không** phải đơn vị nút – dùng làm đơn vị cha ở TC_UC1.8_28), Trung tâm Tin học (mã `TTTH`, Giải thể), Phòng Quản trị (Sáp nhập), Phòng thí nghiệm Phần mềm (đơn vị nút).
- **Dữ liệu chuẩn:** Đơn vị cha `Trường Đại học Thủy Lợi`, Tên `Khoa Kinh tế`, Mã `KT`, Loại `Khoa`, Ngày thành lập `01/09/2000`, Email `kt@tlu.edu.vn`, SĐT `0243852201`, Đơn vị nút: Không. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với dữ liệu chuẩn (trừ TC_UC1.8_37 cố ý thay hai giá trị để kiểm tra RB2).
- Ký hiệu `B×n` là chuỗi gồm n chữ `B`, `M×n` là chuỗi gồm n chữ `M`.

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


**1.10. Use Case: Giải thể đơn vị tổ chức nhân sự**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.10: GIẢI THỂ ĐƠN VỊ TỔ CHỨC NHÂN SỰ

**a) Mục đích và phạm vi**

- *Mục đích:* thực hiện quyết định giải thể một đơn vị trong cây cơ cấu tổ chức: đơn vị ngừng hoạt động vĩnh viễn (trạng thái "Giải thể"); nhân sự của đơn vị bị chấm dứt hợp đồng và chuyển sang chờ xét bố trí lại; đơn vị con trực thuộc được giải thể theo hoặc chuyển sang đơn vị cha khác để cây tổ chức không còn nhánh "mồ côi".
- *Người dùng:* Quản trị viên, Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần giải thể **một** đơn vị đang hoạt động; phương án xử lý đơn vị con áp dụng chung cho **tất cả** đơn vị con trực thuộc. Không xóa bản ghi đơn vị, chỉ đổi trạng thái.
- *Cách dùng:* chọn đơn vị trên cây → chọn "Giải thể đơn vị" → hệ thống hiện biểu mẫu kèm cảnh báo danh sách đơn vị con (nếu có) → nhập thông tin quyết định, chọn phương án xử lý đơn vị con → nhấn "Lưu xác nhận" (hoặc nhấn "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- |
| X1 | Đơn vị cần giải thể | Chọn trên cây tổ chức | Có | (1) Một đơn vị đã có trên cây.<br>(2) Trạng thái "Đang hoạt động" (không "Giải thể", không "Sáp nhập").<br>(3) Không còn nhân sự giữ chức vụ quản lý tại đơn vị (với Tùy chọn A tính cả các đơn vị con bị giải thể theo). | Không hoạt động: chức năng "Giải thể đơn vị" bị vô hiệu hóa, "Đơn vị này không còn hoạt động"; còn chức vụ quản lý: "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." |
| X2 | Ngày hiệu lực (ngày giải thể) | Ngày `dd/mm/yyyy` | Có | (1) Đúng định dạng `dd/mm/yyyy` (chỉ chữ số và dấu `/`).<br>(2) Ngày có thật trên lịch: `1 ≤ ngày ≤ số ngày của tháng` (tháng 02/2026: `1 ≤ ngày ≤ 28`). | Trống: "Ngày hiệu lực không được để trống"; sai định dạng hoặc ngày không có thật: "Ngày hiệu lực không hợp lệ" |
| X3 | Số quyết định | Chuỗi ký tự (bỏ khoảng trắng đầu/cuối) | Có | (1) Chỉ gồm chữ cái (kể cả chữ có dấu như `Đ`), chữ số, dấu `/` và dấu `-` *(giả định)*.<br>(2) `1 ≤ độ dài ≤ 50` ký tự (sau khi bỏ khoảng trắng đầu/cuối). | Trống: "Số quyết định không được để trống"; ký tự khác: "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" *(giả định)*; quá dài: "Số quyết định không được vượt quá 50 ký tự" |
| X4 | Ngày quyết định | Ngày `dd/mm/yyyy` | Có | (1) Như X2.<br>(2) Như X2 (tháng 01/2026: `1 ≤ ngày ≤ 31`). | Trống: "Ngày quyết định không được để trống"; sai định dạng hoặc ngày không có thật: "Ngày quyết định không hợp lệ" |
| X5 | File quyết định | Tải tệp lên | Có | (1) Đã đính kèm một tệp quyết định. | "Vui lòng đính kèm file quyết định" |
| X6 | Lý do | Danh sách chọn | Có | (1) Một trong 3 giá trị: Giải thể, Tái cơ cấu, Khác. | "Vui lòng chọn lý do giải thể" |
| X7 | Phương án xử lý đơn vị con | Nút chọn một trong hai | Chỉ khi đơn vị có đơn vị con đang hoạt động | (1) Tùy chọn A: giải thể toàn bộ đơn vị con; Tùy chọn B: điều chuyển đơn vị con sang đơn vị cha mới.<br>(2) Mặc định Tùy chọn B *(giả định)*.<br>(3) Đơn vị không có đơn vị con: không hiện trường này. | – |
| X8 | Đơn vị cha mới | Danh sách chọn | Chỉ khi chọn Tùy chọn B | (1) Một đơn vị "Đang hoạt động".<br>(2) Không phải đơn vị nút.<br>(3) Không phải chính đơn vị cần giải thể hoặc đơn vị trực thuộc của nó.<br>(4) Danh sách chỉ liệt kê các đơn vị thỏa (1)–(3) *(giả định)*. | Trống: "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."; đơn vị không thỏa điều kiện: không có trong danh sách chọn |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 → toàn bộ biểu mẫu | Trạng thái đơn vị được kiểm tra **ngay khi chọn đơn vị**; đơn vị đã "Giải thể" / "Sáp nhập" thì chức năng bị vô hiệu hóa, biểu mẫu không mở, các trường còn lại không được kiểm tra. |
| RB2 | Nút "Hủy" | Trước khi nhấn "Lưu xác nhận", người dùng nhấn "Hủy" thì quay về sơ đồ cơ cấu tổ chức, không kiểm tra trường nào, không thay đổi dữ liệu. |
| RB3 | X2 → X8 | Khi nhấn "Lưu xác nhận", hệ thống kiểm tra lần lượt X2, X3, X4, X5, X6 rồi đến phương án đơn vị con (X7, X8) và báo lỗi ở **trường sai đầu tiên** *(giả định)*; dữ liệu đã nhập được giữ lại. |
| RB4 | X7 ↔ X8 | Chọn Tùy chọn B thì bắt buộc chọn X8. Chọn Tùy chọn A thì hệ thống giải thể lần lượt từng đơn vị con trước (mỗi đơn vị con đi qua cùng xử lý giải thể), nên khi giải thể đơn vị cha thì đơn vị cha không còn đơn vị con đang hoạt động *(giả định)*. |
| RB5 | X1 (chức vụ quản lý) ↔ CSDL | Chỉ khi mọi trường hợp lệ, hệ thống mới tra CSDL xem đơn vị (và với Tùy chọn A, các đơn vị con) còn nhân sự giữ chức vụ quản lý không. |
| RB6 | X4 ↔ X2 | Đặc tả không quy định thứ tự giữa hai ngày. *Giả định:* hệ thống **không** kiểm tra thứ tự này, nên không thiết kế ca "Ngày quyết định > Ngày hiệu lực" (chưa có thông báo lỗi trong đặc tả để làm kết quả mong đợi); dữ liệu kiểm thử luôn giữ `Ngày quyết định ≤ Ngày hiệu lực` (Ngày quyết định lấy trong tháng 01/2026, Ngày hiệu lực trong tháng 02/2026) để kết quả không phụ thuộc giả định này. Nếu đặc tả bổ sung ràng buộc thì thêm một luật và một ca vi phạm (ví dụ Ngày QĐ `15/02/2026`, Ngày hiệu lực `14/02/2026`). |
| RB7 | Xử lý phía máy chủ (hàm `dissolveOrgUnit`) | Máy chủ kiểm tra lại toàn bộ theo cùng thứ tự RB1 → RB3 → RB4 → RB5, dùng đúng thông báo ở bảng b: đơn vị không tồn tại → "Không tìm thấy đơn vị tổ chức" (chỉ xảy ra khi gọi trực tiếp API với mã đơn vị sai, giao diện không tạo ra được); đơn vị không "Đang hoạt động" → "Đơn vị này không còn hoạt động"; lần lượt X2 → X6, dừng ở trường sai đầu tiên; Tùy chọn B (mặc định) mà còn đơn vị con đang hoạt động nhưng chưa chọn X8 → thông báo X8; còn nhân sự giữ chức vụ quản lý (kể cả ở đơn vị con khi chọn Tùy chọn A) → thông báo RB5. Thành công thì trong cùng một lần lưu (RB8): đổi trạng thái đơn vị (và đơn vị con với Tùy chọn A) thành "Giải thể", cập nhật nhân sự theo bảng d, chuyển đơn vị con sang X8 (Tùy chọn B), ghi lịch sử quyết định và trả về "Giải thể đơn vị thành công" (thông báo của máy chủ, kiểm tra ở kiểm thử đơn vị); giao diện hiển thị cho người dùng thông báo **"Giải thể thành công"** – đây là thông báo dùng thống nhất ở bảng d, bảng quyết định và mọi ca kiểm thử hộp đen bên dưới. Điều kiện hợp lệ của X8 (đang hoạt động, không nút, ngoài cây con) do danh sách chọn trên giao diện bảo đảm. |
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

*Quy ước ngày:* đặc tả UC 1.10 không ràng buộc hai ngày với hôm nay, nên biên ngày là biên "ngày có thật trong tháng" và **không** phụ thuộc ngày chạy: Ngày hiệu lực xét trong tháng `02/2026` (năm không nhuận, 28 ngày), Ngày quyết định trong tháng `01/2026` (31 ngày); các tháng này chỉ là ví dụ. Nếu hệ thống bổ sung ràng buộc theo hôm nay (ví dụ Ngày hiệu lực ≥ hôm nay), các giá trị biên phải tính theo ngày chạy thực tế (hôm qua / hôm nay / ngày mai) như UC 1.8.

**a) Xét biến X1 – Đơn vị cần giải thể**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| (1)–(2) Có trên cây, "Đang hoạt động" | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Trạng thái đơn vị là tập rời rạc, không có thứ tự; tách đã giải thể (`X1-N1`) và đã sáp nhập (`X1-N2`). |
| (3) Không còn chức vụ quản lý (RB5) | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Gộp với *(2)* để các vùng rời nhau, tách `X1-N3`; lấy 2 đại diện vì đặc tả X1 / RB5 có hai nguồn chức vụ quản lý: tại chính đơn vị và (với Tùy chọn A) tại đơn vị con. |

*Phân vùng tương đương:* Nhặt **(2) Trạng thái "Đang hoạt động"** và **(3) Không còn nhân sự giữ chức vụ quản lý** (ràng buộc *(1)* luôn thỏa vì chỉ chọn được đơn vị có trên cây; đơn vị có hay không có đơn vị con được xét ở X7); gộp ràng buộc về trạng thái với ràng buộc "không còn chức vụ quản lý trong CSDL" để các vùng rời nhau – mỗi đơn vị thuộc đúng một vùng:
- Từ *(2)* → 2 vùng lỗi đã giải thể `X1-N1` và đã sáp nhập `X1-N2`.
- Từ *(3)* → vùng "Đang hoạt động" nhưng còn chức vụ quản lý `X1-N3`, lấy 2 đại diện: tại chính đơn vị, và tại đơn vị con khi chọn Tùy chọn A. Đại diện thứ hai chỉ sai khi đi kèm Tùy chọn A; cùng `Viện Kỹ thuật biển` với Tùy chọn B (đơn vị con được chuyển đi, không bị giải thể) là hợp lệ và được dùng làm **ca đối chứng** (TC_UC1.10_40).
- Phần thỏa **đồng thời cả 3 ràng buộc** gộp thành **1 vùng hợp lệ `X1-V1`**. Tổng cộng có **4 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1), (2), (3) | X1-V1 | Đơn vị "Đang hoạt động" và không còn nhân sự giữ chức vụ quản lý | Có | `Bộ môn Tin học ứng dụng` | Mở biểu mẫu, cho phép giải thể |
| (2) "Đang hoạt động" | X1-N1 | Đơn vị đã giải thể | Không | `Trung tâm Tin học` | Chức năng bị vô hiệu hóa, "Đơn vị này không còn hoạt động" |
| (2) "Đang hoạt động" | X1-N2 | Đơn vị đã sáp nhập | Không | `Phòng Quản trị` | Như X1-N1 |
| (3) Không còn chức vụ quản lý | X1-N3 | Đơn vị "Đang hoạt động" nhưng còn nhân sự giữ chức vụ quản lý tại chính đơn vị, hoặc (khi chọn Tùy chọn A) tại một đơn vị con bị giải thể theo | Không | `Khoa Lý luận chính trị` (có "Trưởng khoa", không có đơn vị con); `Viện Kỹ thuật biển` + Tùy chọn A (viện không ai giữ chức vụ quản lý, đơn vị con `Bộ môn Công trình biển` có "Trưởng bộ môn") | "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." |

*Giá trị biên:* không áp dụng (đơn vị là tập không có thứ tự).

*Bảng quyết định của biến X1:* Từ **4 vùng tương đương** (`X1-V1`, `X1-N1..N3`) ứng với 2 ràng buộc và 3 đầu ra khác nhau (theo thứ tự `RB1` rồi `RB5`), rút ra **2 điều kiện**:
- **C1 (Đơn vị "Đang hoạt động"):** từ ràng buộc *(2)* và 2 vùng `X1-N1`, `X1-N2` (chung thông báo) → `A1`.
- **C2 (Không còn chức vụ quản lý):** từ ràng buộc *(3)* và vùng `X1-N3` → `A2` (thỏa cả hai là `X1-V1` → `A3`).

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Đơn vị "Đang hoạt động" | F | T | T |
| **C2:** Không còn chức vụ quản lý | – | F | T |
| **A1:** Vô hiệu hóa chức năng, "Đơn vị này không còn hoạt động" | X | | |
| **A2:** Báo yêu cầu bãi nhiệm chức vụ quản lý | | X | |
| **A3:** Đơn vị hợp lệ | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 2 + 1 + 1 = 4 = 2² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X1:* từ 4 vùng và 3 luật → **5 giá trị kiểm thử** (R1: 2 là X1-N1, N2; R2: 2 đại diện X1-N3 `Khoa Lý luận chính trị` và `Viện Kỹ thuật biển` + Tùy chọn A; R3: 1 là X1-V1 `Bộ môn Tin học ứng dụng`).

**b) Xét biến X2 – Ngày hiệu lực**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) định dạng `dd/mm/yyyy` | **Phân vùng tương đương** | Chia theo nội dung: đúng định dạng (`X2-V1`), để trống (`X2-N1`), sai định dạng (`X2-N2`); không chia vùng theo phần ngày. |
| (2) Ngày có thật `1 ≤ ngày ≤ 28` (tháng 02/2026) | **Phân tích giá trị biên** | Phần ngày là khoảng đóng có thứ tự, dễ lệch `±1` ngày tại hai đầu; `min- = 00/02/2026` và `max+ = 29/02/2026` là ngày không có thật. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và **(1) Đúng định dạng `dd/mm/yyyy`** (bỏ qua ngày có thật `(2)` để xét ở *Giá trị biên*):
- Từ *Bắt buộc* → vùng để trống `X2-N1`; từ *(1)* → vùng sai định dạng (dùng dấu khác `/`, có chữ cái…) `X2-N2`.
- Phần thỏa **đồng thời cả hai** gộp thành **1 vùng hợp lệ `X2-V1`**. Tổng cộng có **3 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X2-V1 | Đúng định dạng `dd/mm/yyyy` (chỉ chữ số và dấu `/`) | Có | `14/02/2026` | Hợp lệ (nếu ngày có thật) |
| Bắt buộc (`Có`) | X2-N1 | Để trống | Không | *(trống)* | "Ngày hiệu lực không được để trống" |
| (1) Định dạng | X2-N2 | Sai định dạng (dùng dấu khác `/`, có chữ cái…) | Không | `14-02-2026` | "Ngày hiệu lực không hợp lệ" |

*Giá trị biên – Ràng buộc (2) Ngày có thật `1..28` trong tháng 02/2026* (khoảng đóng, bước 1 ngày; `nom = (1 + 28) / 2 = 14,5`, làm tròn xuống 14; áp dụng cho X2-V1):

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `00/02/2026` | `01/02/2026` | `02/02/2026` | `14/02/2026` | `27/02/2026` | `28/02/2026` | `29/02/2026` |

*Bảng quyết định của biến X2 (kết hợp vùng và biên):* Từ **3 vùng tương đương** (`X2-V1`, `X2-N1`, `X2-N2`) và **7 giá trị biên** ở trên, nhóm theo thứ tự kiểm tra và 3 đầu ra khác nhau để lập **3 điều kiện**:
- **C1 (Có nhập ngày):** từ ràng buộc *Bắt buộc* và vùng `X2-N1` → `A1`.
- **C2 (Đúng định dạng `dd/mm/yyyy`):** từ ràng buộc *(1)* và vùng `X2-N2` → `A2`.
- **C3 (Ngày có thật `1 ≤ ngày ≤ 28`):** từ hai đầu biên của ràng buộc *(2)* (`min- = 00/02/2026`, `max+ = 29/02/2026` vi phạm → gộp chung thông báo `A2`; `min..max` thỏa → `A3`).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| **C1:** Có nhập ngày | F | T | T | T |
| **C2:** Đúng định dạng `dd/mm/yyyy` | – | F | T | T |
| **C3:** Ngày có thật (`1 ≤ ngày ≤ 28`) | – | – | F | T |
| **A1:** "Ngày hiệu lực không được để trống" | X | | | |
| **A2:** "Ngày hiệu lực không hợp lệ" | | X | X | |
| **A3:** Ngày hợp lệ | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 4 + 2 + 1 + 1 = 8 = 2³ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X2:* từ 3 vùng, 7 giá trị biên và 4 luật → **9 giá trị kiểm thử** (R1: 1 là X2-N1; R2: 1 là X2-N2; R3: 2 là `min- = 00/02/2026`, `max+ = 29/02/2026`; R4: 5 là `min, min+, nom, max-, max`).

**c) Xét biến X3 – Số quyết định**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc / cách nhập (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Cách nhập: bỏ khoảng trắng đầu/cuối | **Đoán lỗi theo kinh nghiệm** | Khoảng trắng ở giữa chuỗi **không** bị bỏ như khoảng trắng đầu/cuối nên vẫn là ký tự không hợp lệ (đại diện thứ hai của `X3-N1`); chuỗi chỉ gồm khoảng trắng sau khi bỏ đầu/cuối có độ dài 0 nên thuộc "trống" (đại diện thứ hai của `X3-N2`). |
| Bắt buộc (`Có`) | **Phân vùng tương đương** | Tách lớp không có dữ liệu (`X3-N2`). |
| (1) Chỉ chữ cái, chữ số, `/`, `-` | **Phân vùng tương đương** | Chia theo nội dung: hợp lệ (`X3-V1`) và có ký tự khác (`X3-N1`). |
| (2) Độ dài `1..50` ký tự | **Phân tích giá trị biên** | Khoảng đóng có thứ tự, dễ nhầm `≤`/`<` hoặc cắt chuỗi (`min, min+, nom, max-, max, max+`; `min- = 0` trùng `X3-N2`). |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và **(1) Chỉ chữ cái, chữ số, dấu `/`, dấu `-`** (bỏ qua độ dài `(2)` để xét ở *Giá trị biên*):
- Từ *Bắt buộc* kết hợp đoán lỗi khi bỏ khoảng trắng đầu/cuối → vùng không có dữ liệu `X3-N2` (trống, chỉ khoảng trắng).
- Từ *(1)* → vùng có ký tự khác `X3-N1` (ký tự đặc biệt, khoảng trắng ở giữa). Mỗi vùng không hợp lệ lấy hai đại diện vì vùng gộp hai trường hợp dễ bị cài đặt khác nhau.
- Phần thỏa **đồng thời cả hai** gộp thành **1 vùng hợp lệ `X3-V1`**. Tổng cộng có **3 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X3-V1 | Chỉ chữ cái, chữ số, `/`, `-` | Có | `1250/QĐ-ĐHTL-TCCB-GT-2026` | Hợp lệ |
| (1) Loại ký tự | X3-N1 | Có ký tự khác (`# @ $ %`, khoảng trắng ở giữa…) | Không | `1250/QĐ-ĐHTL#2026`; `1250/QĐ ĐHTL` (khoảng trắng ở giữa) | "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" |
| Bắt buộc (`Có`) | X3-N2 | Không có dữ liệu: để trống hoặc chỉ gồm khoảng trắng | Không | *(trống)*; `"   "` (3 khoảng trắng) | "Số quyết định không được để trống" |

*Giá trị biên – Ràng buộc (2) Độ dài `1..50` ký tự* (khoảng đóng, bước 1 ký tự; `nom = (1 + 50) / 2 = 25,5`, làm tròn xuống 25; áp dụng cho X3-V1; `min- = 0` trùng X3-N2; `X×n` là chuỗi `n` chữ `X`):

| min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 1 (`7`) | 2 (`75`) | 25 (`1250/QĐ-ĐHTL-TCCB-GT-2026`) | 49 (`nom + X×24`) | 50 (`nom + X×25`) | 51 (`nom + X×26`) |

*Bảng quyết định của biến X3 (kết hợp vùng và biên):* Từ **3 vùng tương đương** (`X3-V1`, `X3-N1`, `X3-N2`) và **6 giá trị biên** độ dài ở trên, nhóm theo thứ tự kiểm tra và 4 đầu ra khác nhau để lập **3 điều kiện**:
- **C1 (Có dữ liệu):** từ ràng buộc *Bắt buộc* và vùng `X3-N2` (trống, `"   "`) → `A1`.
- **C2 (Chỉ chữ cái, chữ số, `/`, `-`):** từ ràng buộc *(1)* và vùng `X3-N1` (`#`, khoảng trắng ở giữa) → `A2`.
- **C3 (`độ dài ≤ 50`):** từ miền giá trị biên của ràng buộc *(2)* (`max+ = 51` vi phạm → `A3`; `min..max` thỏa → `A4`).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| **C1:** Có dữ liệu | F | T | T | T |
| **C2:** Chỉ chữ cái, chữ số, `/`, `-` | – | F | T | T |
| **C3:** `độ dài ≤ 50` | – | – | F | T |
| **A1:** "Số quyết định không được để trống" | X | | | |
| **A2:** "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" | | X | | |
| **A3:** "Số quyết định không được vượt quá 50 ký tự" | | | X | |
| **A4:** Số quyết định hợp lệ | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 4 + 2 + 1 + 1 = 8 = 2³ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X3:* từ 3 vùng, 6 giá trị biên (`min-` trùng X3-N2) và 4 luật → **10 giá trị kiểm thử** (R1: 2 là trống và `"   "`; R2: 2 là `1250/QĐ-ĐHTL#2026` và `1250/QĐ ĐHTL`; R3: 1 là `max+ = 51`; R4: 5 là `min, min+, nom, max-, max`).

**d) Xét biến X4 – Ngày quyết định**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) định dạng `dd/mm/yyyy` (như X2) | **Phân vùng tương đương** | Chia như X2: đúng định dạng (`X4-V1`), để trống (`X4-N1`), sai định dạng (`X4-N2`). |
| (2) Ngày có thật `1 ≤ ngày ≤ 31` (tháng 01/2026) | **Phân tích giá trị biên** | Như X2; giá trị lấy trong tháng 01/2026 (31 ngày) để luôn `≤` Ngày hiệu lực (RB6). |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và **(1) Đúng định dạng `dd/mm/yyyy`** (bỏ qua ngày có thật `(2)` để xét ở *Giá trị biên*):
- Từ *Bắt buộc* → vùng để trống `X4-N1`; từ *(1)* → vùng sai định dạng `X4-N2`.
- Phần thỏa **đồng thời cả hai** gộp thành **1 vùng hợp lệ `X4-V1`**. Tổng cộng có **3 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X4-V1 | Đúng định dạng `dd/mm/yyyy` | Có | `16/01/2026` | Hợp lệ (nếu ngày có thật) |
| Bắt buộc (`Có`) | X4-N1 | Để trống | Không | *(trống)* | "Ngày quyết định không được để trống" |
| (1) Định dạng | X4-N2 | Sai định dạng | Không | `16-01-2026` | "Ngày quyết định không hợp lệ" |

*Giá trị biên – Ràng buộc (2) Ngày có thật `1..31` trong tháng 01/2026* (khoảng đóng, bước 1 ngày; `nom = (1 + 31) / 2 = 16`; áp dụng cho X4-V1):

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `00/01/2026` | `01/01/2026` | `02/01/2026` | `16/01/2026` | `30/01/2026` | `31/01/2026` | `32/01/2026` |

*Bảng quyết định của biến X4 (kết hợp vùng và biên):* giống X2 – từ **3 vùng tương đương** (`X4-V1`, `X4-N1`, `X4-N2`) và **7 giá trị biên** ở trên lập **3 điều kiện**:
- **C1 (Có nhập ngày):** từ ràng buộc *Bắt buộc* và vùng `X4-N1` → `A1`.
- **C2 (Đúng định dạng `dd/mm/yyyy`):** từ ràng buộc *(1)* và vùng `X4-N2` → `A2`.
- **C3 (Ngày có thật `1 ≤ ngày ≤ 31`):** từ hai đầu biên của ràng buộc *(2)* (`min- = 00/01/2026`, `max+ = 32/01/2026` vi phạm → `A2`; `min..max` thỏa → `A3`).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| **C1:** Có nhập ngày | F | T | T | T |
| **C2:** Đúng định dạng `dd/mm/yyyy` | – | F | T | T |
| **C3:** Ngày có thật (`1 ≤ ngày ≤ 31`) | – | – | F | T |
| **A1:** "Ngày quyết định không được để trống" | X | | | |
| **A2:** "Ngày quyết định không hợp lệ" | | X | X | |
| **A3:** Ngày hợp lệ | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 4 + 2 + 1 + 1 = 8 = 2³ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X4:* từ 3 vùng, 7 giá trị biên và 4 luật → **9 giá trị kiểm thử** (R1: 1 là X4-N1; R2: 1 là X4-N2; R3: 2 là `min- = 00/01/2026`, `max+ = 32/01/2026`; R4: 5 là `min, min+, nom, max-, max`).

**e) Xét biến X5 – File quyết định**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) đã đính kèm tệp | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Chỉ có hai trạng thái đã đính kèm / chưa đính kèm, không có miền có thứ tự. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và **(1) Đã đính kèm một tệp quyết định**:
- Từ *Bắt buộc* → vùng chưa đính kèm `X5-N1`; phần thỏa là **1 vùng hợp lệ `X5-V1`**. Tổng cộng có **2 vùng**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X5-V1 | Đã đính kèm tệp quyết định | Có | `QD_1250_GiaiThe.pdf` | Hợp lệ |
| Bắt buộc (`Có`) | X5-N1 | Chưa đính kèm | Không | *(không đính kèm)* | "Vui lòng đính kèm file quyết định" |

*Giá trị biên:* không áp dụng.

*Bảng quyết định của biến X5:* Từ **2 vùng tương đương** (`X5-V1`, `X5-N1`), rút ra **1 điều kiện** **C1:** Đã đính kèm file (`F` là `X5-N1` → `A1`; `T` là `X5-V1` → `A2`).

| Điều kiện / Hành động | R1 | R2 |
| :--- | :---: | :---: |
| **C1:** Đã đính kèm file | F | T |
| **A1:** "Vui lòng đính kèm file quyết định" | X | |
| **A2:** File hợp lệ | | X |

*Kiểm tra đầy đủ bảng quyết định:* 1 + 1 = 2 = 2¹ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X5:* từ 2 vùng và 2 luật → **2 giá trị kiểm thử** (R1: 1 là X5-N1; R2: 1 là X5-V1).

**f) Xét biến X6 – Lý do**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) một trong 3 giá trị | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Danh sách 3 giá trị rời rạc, không có thứ tự; mọi lựa chọn có cùng xử lý nên gộp 1 vùng hợp lệ. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và **(1) Một trong 3 giá trị** (tập chọn rời rạc, không có giá trị biên):
- Từ *Bắt buộc* → vùng chưa chọn `X6-N1`.
- Đã chọn một trong 3 giá trị đều có cùng xử lý nên gộp thành **1 vùng hợp lệ `X6-V1`** (đại diện `Giải thể`; các ca hợp lệ khác dùng `Tái cơ cấu`, `Khác` để phủ thêm giá trị). Tổng cộng có **2 vùng**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X6-V1 | Đã chọn một trong 3 lý do | Có | `Giải thể` (thêm `Tái cơ cấu`, `Khác` ở TC_UC1.10_35, 36) | Hợp lệ |
| Bắt buộc (`Có`) | X6-N1 | Chưa chọn lý do | Không | *(chưa chọn)* | "Vui lòng chọn lý do giải thể" |

*Giá trị biên:* không áp dụng (danh sách không có thứ tự).

*Bảng quyết định của biến X6:* Từ **2 vùng tương đương** (`X6-V1`, `X6-N1`), rút ra **1 điều kiện** **C1:** Đã chọn lý do (`F` là `X6-N1` → `A1`; `T` là `X6-V1` → `A2`).

| Điều kiện / Hành động | R1 | R2 |
| :--- | :---: | :---: |
| **C1:** Đã chọn lý do | F | T |
| **A1:** "Vui lòng chọn lý do giải thể" | X | |
| **A2:** Lý do hợp lệ | | X |

*Kiểm tra đầy đủ bảng quyết định:* 1 + 1 = 2 = 2¹ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X6:* từ 2 vùng và 2 luật → **2 giá trị kiểm thử** (R1: 1 là X6-N1; R2: 1 là X6-V1).

**g) Xét biến X7 – Phương án xử lý đơn vị con**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| (1) Tùy chọn A / B, (3) chỉ hiện khi có đơn vị con | **Phân vùng tương đương** + **Bảng quyết định** *(không áp dụng giá trị biên)* | Tách theo đầu ra khi giải thể thành công: không có đơn vị con (`X7-V1`), Tùy chọn A (`X7-V2`), Tùy chọn B (`X7-V3`). Không có vùng không hợp lệ vì trường luôn có giá trị mặc định; trường hợp "Tùy chọn B mà không chọn đơn vị cha mới" thuộc X8. |
| (2) Mặc định Tùy chọn B và (3) điều kiện hiển thị | **Đoán lỗi theo kinh nghiệm** | Hai ràng buộc không sinh vùng mới nhưng vẫn phải kiểm tra: trường **không hiện** khi đơn vị không có đơn vị con (TC_UC1.10_22); mặc định là **Tùy chọn B** – TC_UC1.10_41 mở biểu mẫu của `Khoa Môi trường`, không đụng vào X7 và để trống Đơn vị cha mới: nếu mặc định đúng là B thì phải báo lỗi X8 (nếu mặc định là A thì hệ thống sẽ đi tiếp và giải thể cả 2 bộ môn). |

*Phân vùng tương đương:* Nhặt **(1) Tùy chọn A / B** và **(3) Chỉ hiện khi đơn vị có đơn vị con đang hoạt động** (ràng buộc *(2)* mặc định B được kiểm tra riêng ở TC_UC1.10_41):
- Từ *(3)* → vùng đơn vị không có đơn vị con, trường không hiện `X7-V1`.
- Từ *(1)* → 2 vùng có đơn vị con theo 2 phương án cho 2 đầu ra khác nhau: Tùy chọn A `X7-V2`, Tùy chọn B (kèm X8 hợp lệ) `X7-V3`. Tổng cộng có **3 vùng** (đều hợp lệ):

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi khi giải thể thành công |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (3) Điều kiện hiển thị | X7-V1 | Đơn vị không có đơn vị con (trường không hiện) | Có | `Bộ môn Tin học ứng dụng` | Chỉ đơn vị bị giải thể |
| (1) Tùy chọn A | X7-V2 | Có đơn vị con, chọn Tùy chọn A | Có | `Khoa Môi trường` (2 bộ môn trực thuộc), `Tùy chọn A` | Đơn vị và 2 bộ môn đều "Giải thể" |
| (1) Tùy chọn B | X7-V3 | Có đơn vị con, chọn Tùy chọn B (kèm X8 hợp lệ) | Có | `Khoa Môi trường`, `Tùy chọn B` | 2 bộ môn chuyển sang dưới đơn vị cha mới |

*Giá trị biên:* không áp dụng.

*Bảng quyết định của biến X7:* Từ **3 vùng hợp lệ** (`X7-V1..V3`) ứng với 3 đầu ra khác nhau của `RB4`, rút ra **2 điều kiện**:
- **C1 (Có đơn vị con đang hoạt động):** từ ràng buộc *(3)*; `F` là `X7-V1` → `A1` (trường không hiện).
- **C2 (Chọn Tùy chọn A):** từ ràng buộc *(1)*; `T` là `X7-V2` → `A2`; `F` là `X7-V3` → `A3` (cần X8 hợp lệ).

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Có đơn vị con đang hoạt động | F | T | T |
| **C2:** Chọn Tùy chọn A | – | T | F |
| **A1:** Không hiện trường, chỉ giải thể đơn vị | X | | |
| **A2:** Giải thể cả các đơn vị con | | X | |
| **A3:** Chuyển đơn vị con sang đơn vị cha mới (X8) | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 2 + 1 + 1 = 4 = 2² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X7:* từ 3 vùng và 3 luật → **3 giá trị kiểm thử** (mỗi luật 1 giá trị hợp lệ), cộng 1 lần kiểm tra giá trị mặc định (TC_UC1.10_41, tính vào luật R8 của bảng toàn chức năng).

**h) Xét biến X8 – Đơn vị cha mới**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (khi Tùy chọn B) và (1)–(4) đang hoạt động, không nút, ngoài cây con, danh sách đã lọc | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Danh sách đơn vị rời rạc, không có thứ tự; mỗi ràng buộc *(1)–(3)* tách một vùng lỗi riêng (`X8-N2..N4`) vì mỗi điều kiện lọc có thể bị cài đặt sai riêng; theo *(4)* đầu ra của chúng là "không có trong danh sách". |

*Phân vùng tương đương:* Nhặt **Bắt buộc (khi Tùy chọn B)** và các ràng buộc **(1)–(3)** (chỉ xét khi X7 = Tùy chọn B; tập rời rạc, không có giá trị biên):
- Từ *Bắt buộc* → vùng để trống `X8-N1`; từ *(1)* → đơn vị đã giải thể / sáp nhập `X8-N2`; từ *(2)* → đơn vị nút `X8-N3`; từ *(3)* → chính đơn vị cần giải thể hoặc đơn vị trực thuộc của nó `X8-N4`.
- Phần thỏa **đồng thời cả 4 ràng buộc** gộp thành **1 vùng hợp lệ `X8-V1`**. Tổng cộng có **5 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1)–(3) | X8-V1 | Đơn vị đang hoạt động, không phải đơn vị nút, nằm ngoài cây con của đơn vị cần giải thể | Có | `Khoa Kỹ thuật tài nguyên nước` | Hợp lệ |
| Bắt buộc (khi Tùy chọn B) | X8-N1 | Để trống | Không | *(trống)* | "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể." |
| (1) "Đang hoạt động" | X8-N2 | Đơn vị đã giải thể / sáp nhập | Không | `Trung tâm Tin học` | Không có trong danh sách, không chọn được |
| (2) Không phải đơn vị nút | X8-N3 | Đơn vị nút | Không | `Phòng thí nghiệm Phần mềm` | Không có trong danh sách, không chọn được |
| (3) Ngoài cây con | X8-N4 | Chính đơn vị cần giải thể hoặc đơn vị trực thuộc của nó | Không | `Khoa Môi trường` (khi giải thể `Khoa Môi trường`) | Không có trong danh sách, không chọn được |

*Giá trị biên:* không áp dụng (danh sách không có thứ tự).

*Bảng quyết định của biến X8:* Từ **5 vùng tương đương** (`X8-V1`, `X8-N1..N4`) ứng với 3 đầu ra khác nhau (chỉ xét khi X7 = Tùy chọn B), rút ra **2 điều kiện**:
- **C1 (Có chọn đơn vị cha mới):** từ ràng buộc *Bắt buộc* và vùng `X8-N1` → `A1`.
- **C2 (Đơn vị định chọn thỏa điều kiện):** gộp 3 vùng `X8-N2..N4` của ràng buộc *(1)–(3)* vì cùng bị lọc khỏi danh sách theo *(4)* → `A2` (thỏa cả hai là `X8-V1` → `A3`).

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Có chọn đơn vị cha mới | F | T | T |
| **C2:** Đơn vị thỏa điều kiện (đang hoạt động, không nút, ngoài cây con) | – | F | T |
| **A1:** "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể." | X | | |
| **A2:** Đơn vị không có trong danh sách, không chọn được | | X | |
| **A3:** Đơn vị cha mới hợp lệ | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 2 + 1 + 1 = 4 = 2² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X8:* từ 5 vùng và 3 luật → **5 giá trị kiểm thử** (R1: 1 là X8-N1; R2: 3 là X8-N2, N3, N4; R3: 1 là X8-V1).

**i) Sơ đồ chuyển trạng thái**

Vòng đời trạng thái của đơn vị dùng chung cho UC 1.8, 1.10, 1.12 được lập **một lần** ở **UC 1.12 mục h**. UC 1.10 thực hiện chuyển **S1** "Đang hoạt động" → **S2** "Giải thể" (sự kiện **E3** *Giải thể*). Các ca của UC 1.10 tham gia: TC_UC1.10_22 (**T3**), TC_UC1.10_01, TC_UC1.10_02 (chuyển không hợp lệ *Giải thể* từ **S2** "Giải thể" / **S3** "Sáp nhập"). TC_UC1.10_35 còn đưa 2 bộ môn con sang "Giải thể" theo đơn vị cha (cùng chuyển **T3**).

**j) Bảng quyết định cho toàn bộ chức năng**

*Ánh xạ ràng buộc toàn chức năng (Đặc tả c):* Tổng hợp kết quả phân tích 8 biến **X1** (5 giá trị), **X2** (9), **X3** (10), **X4** (9), **X5** (2), **X6** (2), **X7** (3), **X8** (5) cùng quy tắc liên trường `RB1–RB5` theo đúng thứ tự kiểm tra để lập **9 điều kiện** của bảng quyết định ($2^9$). Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của bảng quyết định từng biến ở mục a–h) ở bước kiểm tra tương ứng:
- **C1 (Đơn vị "Đang hoạt động"):** từ `RB1`, luật R1 của X1 (`X1-N1`, `X1-N2`) → `A1`.
- **C2 (Nhấn "Lưu xác nhận", không nhấn "Hủy"):** từ `RB2` → `A2`.
- **C3 (Ngày hiệu lực hợp lệ):** từ `RB3`, gộp luật R1–R3 của X2 → `A3`.
- **C4 (Số quyết định hợp lệ):** từ `RB3`, gộp luật R1–R3 của X3 → `A4`.
- **C5 (Ngày quyết định hợp lệ):** từ `RB3`, gộp luật R1–R3 của X4 → `A5`.
- **C6 (Đã đính kèm file):** từ `RB3`, luật R1 của X5 (`X5-N1`) → `A6`.
- **C7 (Đã chọn lý do):** từ `RB3`, luật R1 của X6 (`X6-N1`) → `A7`.
- **C8 (Phương án đơn vị con hợp lệ):** từ `RB3`, `RB4`: X7-V1, X7-V2, hoặc X7-V3 kèm luật R3 của X8; gộp luật R1, R2 của X8 → `A8`.
- **C9 (Không còn nhân sự giữ chức vụ quản lý):** từ `RB5`, luật R2 của X1 (`X1-N3`) chỉ được tra khi mọi trường đã hợp lệ → `A9` (thỏa hết → `A10`).

- **A1:** Vô hiệu hóa chức năng, "Đơn vị này không còn hoạt động". **A2:** Quay lại sơ đồ cơ cấu tổ chức, không lưu. **A3:** Báo lỗi Ngày hiệu lực (A1–A2 của X2). **A4:** Báo lỗi Số quyết định (A1–A3 của X3). **A5:** Báo lỗi Ngày quyết định (A1–A2 của X4). **A6:** "Vui lòng đính kèm file quyết định". **A7:** "Vui lòng chọn lý do giải thể". **A8:** Lỗi đơn vị cha mới (A1–A2 của X8). **A9:** "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể.". **A10:** Giải thể thành công (giao diện báo "Giải thể thành công").

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **C1:** Đơn vị "Đang hoạt động" | F | T | T | T | T | T | T | T | T | T |
| **C2:** Nhấn "Lưu xác nhận" (không "Hủy") | – | F | T | T | T | T | T | T | T | T |
| **C3:** Ngày hiệu lực hợp lệ | – | – | F | T | T | T | T | T | T | T |
| **C4:** Số quyết định hợp lệ | – | – | – | F | T | T | T | T | T | T |
| **C5:** Ngày quyết định hợp lệ | – | – | – | – | F | T | T | T | T | T |
| **C6:** Đã đính kèm file | – | – | – | – | – | F | T | T | T | T |
| **C7:** Đã chọn lý do | – | – | – | – | – | – | F | T | T | T |
| **C8:** Phương án đơn vị con hợp lệ | – | – | – | – | – | – | – | F | T | T |
| **C9:** Không còn chức vụ quản lý | – | – | – | – | – | – | – | – | F | T |
| **A1:** Vô hiệu hóa, "Đơn vị này không còn hoạt động" | X | | | | | | | | | |
| **A2:** Quay lại sơ đồ, không lưu | | X | | | | | | | | |
| **A3:** Báo lỗi Ngày hiệu lực | | | X | | | | | | | |
| **A4:** Báo lỗi Số quyết định | | | | X | | | | | | |
| **A5:** Báo lỗi Ngày quyết định | | | | | X | | | | | |
| **A6:** "Vui lòng đính kèm file quyết định" | | | | | | X | | | | |
| **A7:** "Vui lòng chọn lý do giải thể" | | | | | | | X | | | |
| **A8:** Lỗi đơn vị cha mới | | | | | | | | X | | |
| **A9:** Báo yêu cầu bãi nhiệm chức vụ quản lý | | | | | | | | | X | |
| **A10:** "Giải thể thành công" | | | | | | | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 512 = 2⁹ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Phân bổ ca kiểm thử từ 10 luật (kết hợp các giá trị ở mục a–h):* mỗi giá trị không hợp lệ của biến ở mục a–h là một ca, chỉ thay một giá trị so với bộ D; luật thành công cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:
- **R1 (2 ca):** Đơn vị đã giải thể, đã sáp nhập (`X1-N1`, `X1-N2`). **R2 (1 ca):** Nhập bộ D, nhấn "Hủy".
- **R3 (5 ca):** Ngày hiệu lực trống (`X2-N1`), sai định dạng (`X2-N2`), `min- = 00/02/2026`, `max+ = 29/02/2026` + 1 ca sai đồng thời 2 trường (Ngày hiệu lực & Số quyết định trống) để kiểm tra quy tắc dừng ở lỗi đầu tiên `RB3` *(ngoại lệ có chủ đích của nguyên tắc mỗi ca lỗi chỉ thay 1 giá trị)*.
- **R4 (5 ca):** Số quyết định trống / chỉ khoảng trắng (`X3-N2`), có ký tự đặc biệt / khoảng trắng ở giữa (`X3-N1`), 51 ký tự (`X3 max+`).
- **R5 (4 ca):** Ngày quyết định trống (`X4-N1`), sai định dạng (`X4-N2`), `min- = 00/01/2026`, `max+ = 32/01/2026`.
- **R6 (1 ca):** Chưa đính kèm file (`X5-N1`). **R7 (1 ca):** Chưa chọn lý do (`X6-N1`).
- **R8 (5 ca):** Tùy chọn B, đơn vị cha mới trống (`X8-N1`); tìm đơn vị đã giải thể, đơn vị nút, chính đơn vị cần giải thể trong danh sách (`X8-N2..N4`) + 1 ca kiểm tra mặc định Tùy chọn B của X7 (mục g).
- **R9 (2 ca):** Còn chức vụ quản lý tại chính đơn vị và tại đơn vị con với Tùy chọn A (`X1-N3`).
- **R10 (16 ca – Giải thể thành công):**
  - 1 ca danh nghĩa: X1 `Bộ môn Tin học ứng dụng` (X1-V1, X7-V1), X2 `nom`, X3 `nom`, X4 `nom`, X5-V1, X6 `Giải thể`.
  - 12 ca biên: X2, X3, X4 lần lượt chạy qua `min, min+, max-, max` (`4×3 = 12` ca).
  - 2 ca vùng hợp lệ còn lại của X7: X7-V2 (Tùy chọn A, Lý do `Tái cơ cấu`) và X7-V3 (Tùy chọn B, X8-V1, Lý do `Khác`).
  - 1 ca đối chứng của `RB5`: `Viện Kỹ thuật biển` (đơn vị con có "Trưởng bộ môn") với Tùy chọn B được giải thể, cho thấy chức vụ quản lý ở đơn vị con chỉ chặn khi chọn Tùy chọn A (cặp với TC_UC1.10_39). Mọi giá trị hợp lệ của X1–X8 đều xuất hiện ít nhất một lần.
- **Tổng:** 2 + 1 + 5 + 5 + 4 + 1 + 1 + 5 + 2 + 16 = **42 ca kiểm thử** (26 ca không hợp lệ / hủy, 16 ca thành công).

**k) Bảng ca kiểm thử của chức năng**

*Nguồn xây dựng ca kiểm thử:* **42 ca kiểm thử** dưới đây được suy ra theo nguyên tắc **bao phủ tối đa với số ca tối thiểu**: lấy **10 luật (`R1–R10`) của Bảng quyết định toàn chức năng (mục j)** làm khung (`10` ca gốc), rồi tách thêm **32 ca mở rộng** (tách riêng từng vùng / biên / đại diện không hợp lệ của `X1–X4, X8` để tránh che lỗi, 1 ca thử dừng lỗi đầu `RB3`, 1 ca kiểm tra mặc định Tùy chọn B, bộ biên `min, min+, max-, max` của `X2–X4`, 2 vùng hợp lệ còn lại của `X7` và 1 ca đối chứng `RB5` ở `R10` theo mục a–h; chi tiết ánh xạ xem cột *Luật – giá trị*).

*Dữ liệu chung:*
- Đăng nhập Quản trị viên hoặc Phòng TCCB. CSDL có sẵn: `Bộ môn Tin học ứng dụng` (đang hoạt động, không có đơn vị con, 2 nhân sự không giữ chức vụ quản lý, hợp đồng "Còn hiệu lực"); `Khoa Môi trường` (đang hoạt động, 2 bộ môn trực thuộc đang hoạt động, không ai giữ chức vụ quản lý); `Khoa Kỹ thuật tài nguyên nước` (đang hoạt động); `Khoa Lý luận chính trị` (đang hoạt động, **không có đơn vị con**, có nhân sự giữ chức vụ "Trưởng khoa"); `Viện Kỹ thuật biển` (đang hoạt động, không ai giữ chức vụ quản lý tại viện, 1 đơn vị con đang hoạt động `Bộ môn Công trình biển` có nhân sự giữ chức vụ "Trưởng bộ môn"); `Trung tâm Tin học` (Giải thể); `Phòng Quản trị` (Sáp nhập); `Phòng thí nghiệm Phần mềm` (đơn vị nút). Trước mỗi ca thành công, CSDL được khôi phục về trạng thái trên.
- **Dữ liệu chuẩn (bộ D):** Đơn vị `Bộ môn Tin học ứng dụng`, Ngày hiệu lực `14/02/2026`, Số quyết định `1250/QĐ-ĐHTL-TCCB-GT-2026` (25 ký tự), Ngày quyết định `16/01/2026`, File `QD_1250_GiaiThe.pdf`, Lý do `Giải thể`. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với bộ D (trừ TC_UC1.10_42 cố ý thay hai giá trị để kiểm tra RB3).
- Ký hiệu `X×n` là chuỗi gồm n chữ `X`.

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

*Ghi chú (ngoài phạm vi hộp đen giao diện):* thông báo máy chủ "Không tìm thấy đơn vị tổ chức" và "Giải thể đơn vị thành công" (RB7) không quan sát được qua giao diện (đơn vị không tồn tại thì không chọn được trên cây; giao diện hiển thị "Giải thể thành công"), nên được kiểm tra ở kiểm thử đơn vị hàm `dissolveOrgUnit`.


**1.12. Use Case: Sáp nhập đơn vị tổ chức nhân sự**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.12: SÁP NHẬP ĐƠN VỊ TỔ CHỨC NHÂN SỰ

**a) Mục đích và phạm vi**

- *Mục đích:* thực hiện quyết định sáp nhập một đơn vị vào đơn vị khác: đơn vị bị sáp nhập ngừng hoạt động (trạng thái "Sáp nhập") nhưng **không** làm gián đoạn nhân sự – toàn bộ nhân sự và đơn vị con được chuyển nguyên trạng sang đơn vị nhận sáp nhập (khác với giải thể ở UC 1.10 là chấm dứt hợp đồng của nhân sự).
- *Người dùng:* Quản trị viên, Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần sáp nhập **một** đơn vị đang hoạt động vào **một** đơn vị nhận; đơn vị con và nhân sự do hệ thống tự chuyển, người dùng không chọn từng đối tượng. Không tạo đơn vị mới, không đổi tên đơn vị nhận, không xóa bản ghi đơn vị bị sáp nhập.
- *Cách dùng:* chọn đơn vị trên cây → chọn "Sáp nhập đơn vị" → hệ thống hiện biểu mẫu kèm danh sách đơn vị con trực thuộc (nếu có) → nhập thông tin quyết định, chọn Đơn vị nhận sáp nhập → nhấn "Lưu xác nhận" (hoặc nhấn "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- |
| X1 | Đơn vị cần sáp nhập | Chọn trên cây tổ chức | Có | (1) Một đơn vị đã có trên cây.<br>(2) Trạng thái "Đang hoạt động" (không "Giải thể", không "Sáp nhập").<br>(3) Không còn nhân sự giữ chức vụ quản lý tại đơn vị. | Không hoạt động: chức năng "Sáp nhập đơn vị" bị vô hiệu hóa, "Đơn vị này không còn hoạt động"; còn chức vụ quản lý: "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." |
| X2 | Ngày hiệu lực | Ngày `dd/mm/yyyy` | Có | (1) Đúng định dạng `dd/mm/yyyy` (chỉ chữ số và dấu `/`).<br>(2) Ngày có thật trên lịch: `1 ≤ ngày ≤ số ngày của tháng` (tháng 02/2026: `1 ≤ ngày ≤ 28`). | Trống: "Ngày hiệu lực không được để trống"; sai định dạng hoặc ngày không có thật: "Ngày hiệu lực không hợp lệ" |
| X3 | Số quyết định | Chuỗi ký tự (bỏ khoảng trắng đầu/cuối) | Có | (1) Chỉ gồm chữ cái (kể cả chữ có dấu như `Đ`), chữ số, dấu `/` và dấu `-` *(giả định)*.<br>(2) `1 ≤ độ dài ≤ 50` ký tự (sau khi bỏ khoảng trắng đầu/cuối). | Trống: "Số quyết định không được để trống"; ký tự khác: "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" *(giả định)*; quá dài: "Số quyết định không được vượt quá 50 ký tự" |
| X4 | Ngày quyết định | Ngày `dd/mm/yyyy` | Có | (1) Như X2.<br>(2) Như X2 (tháng 01/2026: `1 ≤ ngày ≤ 31`). | Trống: "Ngày quyết định không được để trống"; sai định dạng hoặc ngày không có thật: "Ngày quyết định không hợp lệ" |
| X5 | File quyết định | Tải tệp lên | Có | (1) Đã đính kèm một tệp quyết định. | "Vui lòng đính kèm file quyết định" |
| X6 | Lý do | Danh sách chọn | Có | (1) Một trong 3 giá trị: Sáp nhập, Tái cơ cấu, Khác. | "Vui lòng chọn lý do sáp nhập" |
| X7 | Đơn vị nhận sáp nhập | Danh sách chọn | Có | (1) Một đơn vị "Đang hoạt động".<br>(2) Không phải đơn vị nút (vì sẽ nhận đơn vị con).<br>(3) Không phải chính đơn vị cần sáp nhập hoặc đơn vị trực thuộc của nó.<br>(4) Danh sách chỉ liệt kê các đơn vị thỏa (1)–(3) *(giả định)*, máy chủ vẫn kiểm tra lại khi lưu. | Trống: "Đơn vị nhận sáp nhập không được để trống"; đơn vị không thỏa điều kiện: không có trong danh sách chọn (máy chủ: "Đơn vị nhận sáp nhập không hợp lệ") |
| – | Danh sách đơn vị con trực thuộc | Chỉ hiển thị, không nhập | – | (1) Các đơn vị con đang hoạt động của đơn vị cần sáp nhập.<br>(2) Hệ thống tự gán sang Đơn vị nhận. | – |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 → toàn bộ biểu mẫu | Trạng thái đơn vị được kiểm tra **ngay khi chọn đơn vị**; đơn vị đã "Giải thể" / "Sáp nhập" thì chức năng bị vô hiệu hóa, biểu mẫu không mở, các trường còn lại không được kiểm tra. |
| RB2 | Nút "Hủy" | Trước khi nhấn "Lưu xác nhận", người dùng nhấn "Hủy" thì quay về sơ đồ cơ cấu tổ chức, không kiểm tra trường nào, không thay đổi dữ liệu. |
| RB3 | X2 → X7 | Khi nhấn "Lưu xác nhận", hệ thống kiểm tra lần lượt X2, X3, X4, X5, X6, X7 và báo lỗi ở **trường sai đầu tiên** *(giả định)*; dữ liệu đã nhập được giữ lại. |
| RB4 | X1 (chức vụ quản lý) ↔ CSDL | Chỉ khi mọi trường hợp lệ, hệ thống mới tra CSDL xem đơn vị còn nhân sự giữ chức vụ quản lý không. |
| RB5 | Đơn vị con, nhân sự ↔ X7 | Mọi đơn vị con trực thuộc tự chuyển thành đơn vị con của Đơn vị nhận; toàn bộ nhân sự của đơn vị chuyển sang Đơn vị nhận, trạng thái hợp đồng giữ nguyên, trạng thái làm việc giữ "Đang công tác". Nhân sự của các đơn vị con vẫn thuộc đơn vị con đó. |
| RB6 | X4 ↔ X2 | Đặc tả không quy định thứ tự giữa hai ngày. *Giả định:* hệ thống **không** kiểm tra thứ tự này, nên không thiết kế ca "Ngày quyết định > Ngày hiệu lực" (đặc tả không có thông báo lỗi để làm kết quả mong đợi); dữ liệu kiểm thử luôn giữ `Ngày quyết định ≤ Ngày hiệu lực` (Ngày quyết định lấy trong tháng 01/2026, Ngày hiệu lực trong tháng 02/2026). Nếu đặc tả bổ sung ràng buộc thì thêm một luật và một ca vi phạm như UC 1.10. |
| RB7 | Xử lý phía máy chủ (hàm `mergeOrgUnit`) | Máy chủ kiểm tra lại toàn bộ theo cùng thứ tự RB1 → RB3 → RB4, dùng đúng thông báo ở bảng b: đơn vị không tồn tại hoặc không "Đang hoạt động" → "Đơn vị này không còn hoạt động"; lần lượt X2 → X7, dừng ở trường sai đầu tiên; Đơn vị nhận không tồn tại, không "Đang hoạt động", là đơn vị nút, trùng chính đơn vị hoặc thuộc cây con của đơn vị → "Đơn vị nhận sáp nhập không hợp lệ"; còn nhân sự giữ chức vụ quản lý → thông báo RB4. Thành công thì trong cùng một lần lưu (RB8): chuyển từng nhân sự sang Đơn vị nhận, chuyển đơn vị con sang Đơn vị nhận (RB5), đổi trạng thái đơn vị thành "Sáp nhập", ghi lịch sử quyết định và trả về số nhân sự đã chuyển kèm thông báo "Sáp nhập thành công". |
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

*Quy ước ngày:* như UC 1.10, hai ngày không bị ràng buộc với hôm nay nên biên ngày là biên "ngày có thật trong tháng", **không** phụ thuộc ngày chạy: Ngày hiệu lực xét trong tháng `02/2026` (năm không nhuận, 28 ngày), Ngày quyết định trong tháng `01/2026` (31 ngày); các tháng này chỉ là ví dụ. Nếu hệ thống bổ sung ràng buộc theo hôm nay, giá trị biên phải tính theo ngày chạy thực tế (hôm qua / hôm nay / ngày mai) và dịch lại khi chạy.

**a) Xét biến X1 – Đơn vị cần sáp nhập**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| (1)–(2) Có trên cây, "Đang hoạt động" | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Trạng thái đơn vị là tập rời rạc, không có thứ tự; tách đã giải thể (`X1-N1`) và đã sáp nhập (`X1-N2`). |
| (3) Không còn chức vụ quản lý (RB4) | **Phân vùng tương đương** | Gộp với *(2)* để các vùng rời nhau, tách `X1-N3`. |
| Đầu ra của RB5 (chuyển nhân sự / đơn vị con) | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Tách phần hợp lệ theo **đầu ra** thành 3 vùng (chỉ chuyển nhân sự / chỉ chuyển đơn vị con / chuyển cả hai); `X1-V3` cần riêng vì lỗi hay gặp là hệ thống chỉ xử lý một trong hai loại đối tượng (ví dụ chuyển nhân sự nhưng quên chuyển đơn vị con) – `X1-V1` và `X1-V2` không phát hiện được lỗi này. |

*Phân vùng tương đương:* Nhặt **(2) Trạng thái "Đang hoạt động"**, **(3) Không còn nhân sự giữ chức vụ quản lý** (ràng buộc *(1)* luôn thỏa vì chỉ chọn được đơn vị có trên cây) và việc có / không có đơn vị con (cho đầu ra khác nhau theo `RB5`); gộp các ràng buộc để các vùng rời nhau – mỗi đơn vị thuộc đúng một vùng:
- Từ *(2)* → 2 vùng lỗi đã giải thể `X1-N1` và đã sáp nhập `X1-N2`; từ *(3)* → vùng "Đang hoạt động" nhưng còn chức vụ quản lý `X1-N3`.
- Phần thỏa **đồng thời cả 3 ràng buộc** tách theo đầu ra của `RB5` thành **3 vùng hợp lệ**: không có đơn vị con `X1-V1`, có đơn vị con nhưng không có nhân sự trực tiếp `X1-V2`, có cả nhân sự trực tiếp và đơn vị con `X1-V3`. Tổng cộng có **6 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1)–(3) | X1-V1 | "Đang hoạt động", không còn nhân sự giữ chức vụ quản lý, **không có** đơn vị con | Có | `Phòng Thiết bị` (2 nhân sự) | Sáp nhập; chỉ nhân sự được chuyển sang đơn vị nhận |
| Bắt buộc, (1)–(3) | X1-V2 | "Đang hoạt động", không còn nhân sự giữ chức vụ quản lý, **có** đơn vị con, **không** có nhân sự trực tiếp | Có | `Khoa Cơ khí` (2 đơn vị con `Bộ môn Kỹ thuật cơ khí`, `Bộ môn Ô tô`) | Sáp nhập; đơn vị con chuyển sang dưới đơn vị nhận |
| Bắt buộc, (1)–(3) | X1-V3 | "Đang hoạt động", không còn nhân sự giữ chức vụ quản lý, có **cả** nhân sự trực tiếp **và** đơn vị con | Có | `Viện Thủy điện và Năng lượng tái tạo` (2 nhân sự trực tiếp, 1 đơn vị con `Phòng thí nghiệm Thủy lực`) | Sáp nhập; nhân sự **và** đơn vị con đều chuyển sang đơn vị nhận |
| (2) "Đang hoạt động" | X1-N1 | Đơn vị đã giải thể | Không | `Trung tâm Tin học` | Chức năng bị vô hiệu hóa, "Đơn vị này không còn hoạt động" |
| (2) "Đang hoạt động" | X1-N2 | Đơn vị đã sáp nhập | Không | `Phòng Quản trị` | Như X1-N1 |
| (3) Không còn chức vụ quản lý | X1-N3 | "Đang hoạt động" nhưng còn nhân sự giữ chức vụ quản lý | Không | `Phòng Đào tạo` (có "Trưởng phòng") | "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." |

*Giá trị biên:* không áp dụng (đơn vị là tập không có thứ tự).

*Bảng quyết định của biến X1:* Từ **6 vùng tương đương** (`X1-V1..V3`, `X1-N1..N3`) ứng với 2 ràng buộc và 3 đầu ra kiểm tra khác nhau (theo thứ tự `RB1` rồi `RB4`), rút ra **2 điều kiện** (3 vùng hợp lệ cùng thỏa `C1, C2` → `A3`, khác nhau ở đầu ra `RB5` khi lưu):
- **C1 (Đơn vị "Đang hoạt động"):** từ ràng buộc *(2)* và 2 vùng `X1-N1`, `X1-N2` (chung thông báo) → `A1`.
- **C2 (Không còn chức vụ quản lý):** từ ràng buộc *(3)* và vùng `X1-N3` → `A2`.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Đơn vị "Đang hoạt động" | F | T | T |
| **C2:** Không còn chức vụ quản lý | – | F | T |
| **A1:** Vô hiệu hóa chức năng, "Đơn vị này không còn hoạt động" | X | | |
| **A2:** Báo yêu cầu bãi nhiệm chức vụ quản lý | | X | |
| **A3:** Đơn vị hợp lệ | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 2 + 1 + 1 = 4 = 2² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X1:* từ 6 vùng và 3 luật → **6 giá trị kiểm thử** (R1: 2 là X1-N1, N2; R2: 1 là X1-N3; R3: 3 là X1-V1 `Phòng Thiết bị`, X1-V2 `Khoa Cơ khí`, X1-V3 `Viện Thủy điện và Năng lượng tái tạo`).

**b) Xét biến X2 – Ngày hiệu lực**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) định dạng `dd/mm/yyyy` | **Phân vùng tương đương** | Chia theo nội dung: đúng định dạng (`X2-V1`), để trống (`X2-N1`), sai định dạng (`X2-N2`); không chia vùng theo phần ngày. |
| (2) Ngày có thật `1 ≤ ngày ≤ 28` (tháng 02/2026) | **Phân tích giá trị biên** | Phần ngày là khoảng đóng có thứ tự, dễ lệch `±1` ngày tại hai đầu; `min- = 00/02/2026` và `max+ = 29/02/2026` là ngày không có thật. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và **(1) Đúng định dạng `dd/mm/yyyy`** (bỏ qua ngày có thật `(2)` để xét ở *Giá trị biên*):
- Từ *Bắt buộc* → vùng để trống `X2-N1`; từ *(1)* → vùng sai định dạng (dùng dấu khác `/`, có chữ cái…) `X2-N2`.
- Phần thỏa **đồng thời cả hai** gộp thành **1 vùng hợp lệ `X2-V1`**. Tổng cộng có **3 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X2-V1 | Đúng định dạng `dd/mm/yyyy` (chỉ chữ số và dấu `/`) | Có | `14/02/2026` | Hợp lệ (nếu ngày có thật) |
| Bắt buộc (`Có`) | X2-N1 | Để trống | Không | *(trống)* | "Ngày hiệu lực không được để trống" |
| (1) Định dạng | X2-N2 | Sai định dạng (dùng dấu khác `/`, có chữ cái…) | Không | `14-02-2026` | "Ngày hiệu lực không hợp lệ" |

*Giá trị biên – Ràng buộc (2) Ngày có thật `1..28` trong tháng 02/2026* (khoảng đóng, bước 1 ngày; `nom = (1 + 28) / 2 = 14,5`, làm tròn xuống 14; áp dụng cho X2-V1):

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `00/02/2026` | `01/02/2026` | `02/02/2026` | `14/02/2026` | `27/02/2026` | `28/02/2026` | `29/02/2026` |

*Bảng quyết định của biến X2 (kết hợp vùng và biên):* Từ **3 vùng tương đương** (`X2-V1`, `X2-N1`, `X2-N2`) và **7 giá trị biên** ở trên, nhóm theo thứ tự kiểm tra và 3 đầu ra khác nhau để lập **3 điều kiện**:
- **C1 (Có nhập ngày):** từ ràng buộc *Bắt buộc* và vùng `X2-N1` → `A1`.
- **C2 (Đúng định dạng `dd/mm/yyyy`):** từ ràng buộc *(1)* và vùng `X2-N2` → `A2`.
- **C3 (Ngày có thật `1 ≤ ngày ≤ 28`):** từ hai đầu biên của ràng buộc *(2)* (`min- = 00/02/2026`, `max+ = 29/02/2026` vi phạm → gộp chung thông báo `A2`; `min..max` thỏa → `A3`).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| **C1:** Có nhập ngày | F | T | T | T |
| **C2:** Đúng định dạng `dd/mm/yyyy` | – | F | T | T |
| **C3:** Ngày có thật (`1 ≤ ngày ≤ 28`) | – | – | F | T |
| **A1:** "Ngày hiệu lực không được để trống" | X | | | |
| **A2:** "Ngày hiệu lực không hợp lệ" | | X | X | |
| **A3:** Ngày hợp lệ | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 4 + 2 + 1 + 1 = 8 = 2³ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X2:* từ 3 vùng, 7 giá trị biên và 4 luật → **9 giá trị kiểm thử** (R1: 1 là X2-N1; R2: 1 là X2-N2; R3: 2 là `min- = 00/02/2026`, `max+ = 29/02/2026`; R4: 5 là `min, min+, nom, max-, max`).

**c) Xét biến X3 – Số quyết định**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc / cách nhập (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Cách nhập: bỏ khoảng trắng đầu/cuối | **Đoán lỗi theo kinh nghiệm** + **Giá trị đặc biệt** | Như UC 1.10 – khoảng trắng ở giữa chuỗi không bị bỏ nên là ký tự không hợp lệ (`X3-N1`); chuỗi chỉ gồm khoảng trắng sau khi bỏ đầu/cuối có độ dài 0 nên thuộc "trống" (`X3-N2`); bổ sung giá trị đặc biệt `"  85  "` vào `X3-V1` để kiểm tra việc bỏ khoảng trắng đầu/cuối. |
| Bắt buộc (`Có`) | **Phân vùng tương đương** | Tách lớp không có dữ liệu (`X3-N2`). |
| (1) Chỉ chữ cái, chữ số, `/`, `-` | **Phân vùng tương đương** | Chia theo nội dung: hợp lệ (`X3-V1`) và có ký tự khác (`X3-N1`). |
| (2) Độ dài `1..50` ký tự | **Phân tích giá trị biên** | Khoảng đóng có thứ tự, dễ nhầm `≤`/`<` hoặc cắt chuỗi (`min, min+, nom, max-, max, max+`; `min- = 0` trùng `X3-N2`). |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và **(1) Chỉ chữ cái, chữ số, dấu `/`, dấu `-`** (bỏ qua độ dài `(2)` để xét ở *Giá trị biên*):
- Từ *Bắt buộc* kết hợp đoán lỗi khi bỏ khoảng trắng đầu/cuối → vùng không có dữ liệu `X3-N2` (trống, chỉ khoảng trắng).
- Từ *(1)* → vùng có ký tự khác `X3-N1` (ký tự đặc biệt, khoảng trắng ở giữa).
- Phần thỏa **đồng thời cả hai** gộp thành **1 vùng hợp lệ `X3-V1`** (kèm giá trị đặc biệt theo *Cách nhập*). Tổng cộng có **3 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X3-V1 | Chỉ chữ cái, chữ số, `/`, `-` | Có | `2150/QĐ-ĐHTL-TCCB-SN-2026`; `"  85  "` *(giá trị đặc biệt: khoảng trắng đầu/cuối)* | Hợp lệ (lưu đã bỏ khoảng trắng đầu/cuối) |
| (1) Loại ký tự | X3-N1 | Có ký tự khác (`# @ $ %`, khoảng trắng ở giữa…) | Không | `2150/QĐ-ĐHTL@2026`; `2150/QĐ ĐHTL` (khoảng trắng ở giữa) | "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" |
| Bắt buộc (`Có`) | X3-N2 | Không có dữ liệu: để trống hoặc chỉ gồm khoảng trắng | Không | *(trống)*; `"   "` (3 khoảng trắng) | "Số quyết định không được để trống" |

*Giá trị biên:*
- *Ràng buộc (2) – Độ dài `1..50` ký tự* (khoảng đóng, bước 1 ký tự; `nom = (1 + 50) / 2 = 25,5`, làm tròn xuống 25; áp dụng cho X3-V1; `min- = 0` trùng X3-N2; `X×n` là chuỗi `n` chữ `X`):

| min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 1 (`8`) | 2 (`85`) | 25 (`2150/QĐ-ĐHTL-TCCB-SN-2026`) | 49 (`nom + X×24`) | 50 (`nom + X×25`) | 51 (`nom + X×26`) |

- *Giá trị đặc biệt:* `"  85  "` (khoảng trắng đầu/cuối) – theo đặc tả khoảng trắng đầu/cuối bị bỏ nên được chấp nhận, độ dài tính là 2 và lịch sử lưu `85`.

*Bảng quyết định của biến X3 (kết hợp vùng và biên):* Từ **3 vùng tương đương** (`X3-V1`, `X3-N1`, `X3-N2`), **6 giá trị biên** độ dài và giá trị đặc biệt ở trên, nhóm theo thứ tự kiểm tra và 4 đầu ra khác nhau để lập **3 điều kiện**:
- **C1 (Có dữ liệu):** từ ràng buộc *Bắt buộc* và vùng `X3-N2` (trống, `"   "`) → `A1`.
- **C2 (Chỉ chữ cái, chữ số, `/`, `-`):** từ ràng buộc *(1)* và vùng `X3-N1` (`@`, khoảng trắng ở giữa) → `A2`.
- **C3 (`độ dài ≤ 50`):** từ miền giá trị biên của ràng buộc *(2)* (`max+ = 51` vi phạm → `A3`; `min..max` và `"  85  "` thỏa → `A4`).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| **C1:** Có dữ liệu | F | T | T | T |
| **C2:** Chỉ chữ cái, chữ số, `/`, `-` | – | F | T | T |
| **C3:** `độ dài ≤ 50` | – | – | F | T |
| **A1:** "Số quyết định không được để trống" | X | | | |
| **A2:** "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" | | X | | |
| **A3:** "Số quyết định không được vượt quá 50 ký tự" | | | X | |
| **A4:** Số quyết định hợp lệ | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 4 + 2 + 1 + 1 = 8 = 2³ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X3:* từ 3 vùng, 6 giá trị biên (`min-` trùng X3-N2), 1 giá trị đặc biệt và 4 luật → **11 giá trị kiểm thử** (R1: 2 là trống và `"   "`; R2: 2 là `2150/QĐ-ĐHTL@2026` và `2150/QĐ ĐHTL`; R3: 1 là `max+ = 51`; R4: 6 gồm `min, min+, nom, max-, max` và `"  85  "`).

**d) Xét biến X4 – Ngày quyết định**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) định dạng `dd/mm/yyyy` (như X2) | **Phân vùng tương đương** | Chia như X2: đúng định dạng (`X4-V1`), để trống (`X4-N1`), sai định dạng (`X4-N2`). |
| (2) Ngày có thật `1 ≤ ngày ≤ 31` (tháng 01/2026) | **Phân tích giá trị biên** | Như X2; giá trị lấy trong tháng 01/2026 (31 ngày) để luôn `≤` Ngày hiệu lực (RB6). |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và **(1) Đúng định dạng `dd/mm/yyyy`** (bỏ qua ngày có thật `(2)` để xét ở *Giá trị biên*):
- Từ *Bắt buộc* → vùng để trống `X4-N1`; từ *(1)* → vùng sai định dạng `X4-N2`.
- Phần thỏa **đồng thời cả hai** gộp thành **1 vùng hợp lệ `X4-V1`**. Tổng cộng có **3 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X4-V1 | Đúng định dạng `dd/mm/yyyy` | Có | `16/01/2026` | Hợp lệ (nếu ngày có thật) |
| Bắt buộc (`Có`) | X4-N1 | Để trống | Không | *(trống)* | "Ngày quyết định không được để trống" |
| (1) Định dạng | X4-N2 | Sai định dạng | Không | `16-01-2026` | "Ngày quyết định không hợp lệ" |

*Giá trị biên – Ràng buộc (2) Ngày có thật `1..31` trong tháng 01/2026* (khoảng đóng, bước 1 ngày; `nom = (1 + 31) / 2 = 16`; áp dụng cho X4-V1):

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `00/01/2026` | `01/01/2026` | `02/01/2026` | `16/01/2026` | `30/01/2026` | `31/01/2026` | `32/01/2026` |

*Bảng quyết định của biến X4 (kết hợp vùng và biên):* giống X2 – từ **3 vùng tương đương** (`X4-V1`, `X4-N1`, `X4-N2`) và **7 giá trị biên** ở trên lập **3 điều kiện**:
- **C1 (Có nhập ngày):** từ ràng buộc *Bắt buộc* và vùng `X4-N1` → `A1`.
- **C2 (Đúng định dạng `dd/mm/yyyy`):** từ ràng buộc *(1)* và vùng `X4-N2` → `A2`.
- **C3 (Ngày có thật `1 ≤ ngày ≤ 31`):** từ hai đầu biên của ràng buộc *(2)* (`min- = 00/01/2026`, `max+ = 32/01/2026` vi phạm → `A2`; `min..max` thỏa → `A3`).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| **C1:** Có nhập ngày | F | T | T | T |
| **C2:** Đúng định dạng `dd/mm/yyyy` | – | F | T | T |
| **C3:** Ngày có thật (`1 ≤ ngày ≤ 31`) | – | – | F | T |
| **A1:** "Ngày quyết định không được để trống" | X | | | |
| **A2:** "Ngày quyết định không hợp lệ" | | X | X | |
| **A3:** Ngày hợp lệ | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 4 + 2 + 1 + 1 = 8 = 2³ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X4:* từ 3 vùng, 7 giá trị biên và 4 luật → **9 giá trị kiểm thử** (R1: 1 là X4-N1; R2: 1 là X4-N2; R3: 2 là `min- = 00/01/2026`, `max+ = 32/01/2026`; R4: 5 là `min, min+, nom, max-, max`).

**e) Xét biến X5 – File quyết định**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) đã đính kèm tệp | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Chỉ có hai trạng thái đã đính kèm / chưa đính kèm, không có miền có thứ tự. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và **(1) Đã đính kèm một tệp quyết định**:
- Từ *Bắt buộc* → vùng chưa đính kèm `X5-N1`; phần thỏa là **1 vùng hợp lệ `X5-V1`**. Tổng cộng có **2 vùng**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X5-V1 | Đã đính kèm tệp quyết định | Có | `QD_2150_SapNhap.pdf` | Hợp lệ |
| Bắt buộc (`Có`) | X5-N1 | Chưa đính kèm | Không | *(không đính kèm)* | "Vui lòng đính kèm file quyết định" |

*Giá trị biên:* không áp dụng.

*Bảng quyết định của biến X5:* Từ **2 vùng tương đương** (`X5-V1`, `X5-N1`), rút ra **1 điều kiện** **C1:** Đã đính kèm file (`F` là `X5-N1` → `A1`; `T` là `X5-V1` → `A2`).

| Điều kiện / Hành động | R1 | R2 |
| :--- | :---: | :---: |
| **C1:** Đã đính kèm file | F | T |
| **A1:** "Vui lòng đính kèm file quyết định" | X | |
| **A2:** File hợp lệ | | X |

*Kiểm tra đầy đủ bảng quyết định:* 1 + 1 = 2 = 2¹ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X5:* từ 2 vùng và 2 luật → **2 giá trị kiểm thử** (R1: 1 là X5-N1; R2: 1 là X5-V1).

**f) Xét biến X6 – Lý do**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) một trong 3 giá trị | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Danh sách 3 giá trị rời rạc, không có thứ tự; mọi lựa chọn có cùng xử lý nên gộp 1 vùng hợp lệ. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và **(1) Một trong 3 giá trị** (tập chọn rời rạc, không có giá trị biên):
- Từ *Bắt buộc* → vùng chưa chọn `X6-N1`.
- Đã chọn một trong 3 giá trị đều có cùng xử lý nên gộp thành **1 vùng hợp lệ `X6-V1`** (đại diện `Sáp nhập`; ca TC_UC1.12_35 dùng `Khác`, ca TC_UC1.12_37 dùng `Tái cơ cấu` để phủ thêm giá trị, không phát sinh ca riêng cho X6). Tổng cộng có **2 vùng**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X6-V1 | Đã chọn một trong 3 lý do | Có | `Sáp nhập` (thêm `Khác`, `Tái cơ cấu` ở TC_UC1.12_35, 37) | Hợp lệ |
| Bắt buộc (`Có`) | X6-N1 | Chưa chọn lý do | Không | *(chưa chọn)* | "Vui lòng chọn lý do sáp nhập" |

*Giá trị biên:* không áp dụng (danh sách không có thứ tự).

*Bảng quyết định của biến X6:* Từ **2 vùng tương đương** (`X6-V1`, `X6-N1`), rút ra **1 điều kiện** **C1:** Đã chọn lý do (`F` là `X6-N1` → `A1`; `T` là `X6-V1` → `A2`).

| Điều kiện / Hành động | R1 | R2 |
| :--- | :---: | :---: |
| **C1:** Đã chọn lý do | F | T |
| **A1:** "Vui lòng chọn lý do sáp nhập" | X | |
| **A2:** Lý do hợp lệ | | X |

*Kiểm tra đầy đủ bảng quyết định:* 1 + 1 = 2 = 2¹ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X6:* từ 2 vùng và 2 luật → **2 giá trị kiểm thử** (R1: 1 là X6-N1; R2: 1 là X6-V1).

**g) Xét biến X7 – Đơn vị nhận sáp nhập**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1)–(4) đang hoạt động, không nút, ngoài cây con, danh sách đã lọc | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Danh sách đơn vị rời rạc, không có thứ tự; mỗi ràng buộc *(1)–(3)* tách một vùng lỗi riêng (`X7-N2..N4`); theo *(4)* đầu ra của chúng là "không có trong danh sách". |
| (3) Không phải chính đơn vị hoặc đơn vị trực thuộc | **Đoán lỗi theo kinh nghiệm** | `X7-N4` gộp hai trường hợp dễ cài đặt khác nhau – chặn "chính đơn vị" chỉ cần so sánh mã, còn chặn "đơn vị trực thuộc" phải duyệt cây con (nếu cho chọn, đơn vị con sẽ thành cha của chính nó, tạo vòng trên cây) – nên lấy một đại diện cho mỗi trường hợp. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và các ràng buộc **(1)–(3)** (tập rời rạc, không có giá trị biên):
- Từ *Bắt buộc* → vùng để trống `X7-N1`; từ *(1)* → đơn vị đã giải thể / sáp nhập `X7-N2`; từ *(2)* → đơn vị nút `X7-N3`; từ *(3)* → chính đơn vị cần sáp nhập hoặc đơn vị trực thuộc của nó `X7-N4` (2 đại diện).
- Phần thỏa **đồng thời cả 4 ràng buộc** gộp thành **1 vùng hợp lệ `X7-V1`**. Tổng cộng có **5 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1)–(3) | X7-V1 | Đơn vị đang hoạt động, không phải đơn vị nút, nằm ngoài cây con của đơn vị cần sáp nhập | Có | `Phòng Hành chính` (ca có đơn vị con dùng `Khoa Điện - Điện tử`) | Hợp lệ |
| Bắt buộc (`Có`) | X7-N1 | Để trống | Không | *(trống)* | "Đơn vị nhận sáp nhập không được để trống" |
| (1) "Đang hoạt động" | X7-N2 | Đơn vị đã giải thể / sáp nhập | Không | `Trung tâm Tin học` | Không có trong danh sách, không chọn được |
| (2) Không phải đơn vị nút | X7-N3 | Đơn vị nút | Không | `Phòng thí nghiệm Phần mềm` | Không có trong danh sách, không chọn được |
| (3) Ngoài cây con | X7-N4 | Chính đơn vị cần sáp nhập hoặc đơn vị trực thuộc của nó | Không | `Phòng Thiết bị` (khi sáp nhập `Phòng Thiết bị`); `Bộ môn Ô tô` (đơn vị con, khi sáp nhập `Khoa Cơ khí`) | Không có trong danh sách, không chọn được |

*Giá trị biên:* không áp dụng (danh sách không có thứ tự).

*Bảng quyết định của biến X7:* Từ **5 vùng tương đương** (`X7-V1`, `X7-N1..N4`) ứng với 3 đầu ra khác nhau, rút ra **2 điều kiện**:
- **C1 (Có chọn Đơn vị nhận):** từ ràng buộc *Bắt buộc* và vùng `X7-N1` → `A1`.
- **C2 (Đơn vị định chọn thỏa điều kiện):** gộp 3 vùng `X7-N2..N4` của ràng buộc *(1)–(3)* vì cùng bị lọc khỏi danh sách theo *(4)* → `A2` (thỏa cả hai là `X7-V1` → `A3`).

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Có chọn Đơn vị nhận | F | T | T |
| **C2:** Đơn vị thỏa điều kiện (đang hoạt động, không nút, ngoài cây con) | – | F | T |
| **A1:** "Đơn vị nhận sáp nhập không được để trống" | X | | |
| **A2:** Đơn vị không có trong danh sách, không chọn được | | X | |
| **A3:** Đơn vị nhận hợp lệ | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 2 + 1 + 1 = 4 = 2² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X7:* từ 5 vùng và 3 luật → **6 giá trị kiểm thử** (R1: 1 là X7-N1; R2: 4 gồm X7-N2, X7-N3 và 2 đại diện X7-N4 – chính đơn vị, đơn vị con; R3: 1 là X7-V1).

**h) Sơ đồ chuyển trạng thái của đơn vị (dùng chung UC 1.8, 1.10, 1.12)**

Ba Use Case cùng thay đổi một thuộc tính của đơn vị – **trạng thái** – nên ghép thành một máy trạng thái hữu hạn và kiểm thử bằng kỹ thuật sơ đồ chuyển trạng thái (§I.4 của bài giảng). Phần này lập **một lần** cho cả ba UC.
- **Trạng thái:** **S0** Chưa tồn tại (trạng thái khởi đầu giả, đơn vị chưa có trong CSDL); **S1** Đang hoạt động; **S2** Giải thể (trạng thái kết thúc); **S3** Sáp nhập (trạng thái kết thúc). "Giải thể" và "Sáp nhập" là trạng thái kết thúc vì không Use Case nào đưa đơn vị trở lại "Đang hoạt động" (bản ghi chỉ đổi trạng thái, không xóa).
- **Sự kiện:** **E1** *Tạo mới* đơn vị (UC 1.8, tác động lên chính đơn vị mới); **E2** *Thêm đơn vị con* (UC 1.8, tác động lên đơn vị cha); **E3** *Giải thể* (UC 1.10); **E4** *Sáp nhập* (UC 1.12).

*Sơ đồ chuyển trạng thái (các chuyển hợp lệ):*

```
(S0: Chưa tồn tại) ──E1: Tạo mới (T1)──▶ [ S1: Đang hoạt động ] ◀──E2: Thêm đơn vị con (T2)──┐
                                                 │  │  └──────────────────────────────────────┘
                              E3: Giải thể (T3)  │  └──E4: Sáp nhập (T4)──┐
                                                 ▼                          ▼
                                       [ S2: Giải thể ]            [ S3: Sáp nhập ]
                                     (trạng thái kết thúc)        (trạng thái kết thúc)
```

*Bảng trạng thái* (hàng = trạng thái hiện tại, cột = sự kiện, ô = trạng thái kế tiếp kèm mã chuyển; `–` = chuyển không hợp lệ, hệ thống phải chặn):

| Trạng thái \ Sự kiện | E1 Tạo mới | E2 Thêm đơn vị con | E3 Giải thể | E4 Sáp nhập |
| :--- | :---: | :---: | :---: | :---: |
| **S0** Chưa tồn tại (khởi đầu) | S1 (T1) | – | – | – |
| **S1** Đang hoạt động | – | S1 (T2) | S2 (T3) | S3 (T4) |
| **S2** Giải thể | – | – | – | – |
| **S3** Sáp nhập | – | – | – | – |

Bảng có 4 × 4 = 16 ô: **4 ô hợp lệ** (T1–T4) và **12 ô `–`**.

*Các chuyển hợp lệ và không hợp lệ:*

| Loại | Mã / Ô | Trạng thái → Sự kiện | Kết quả / Trạng thái kế tiếp | Ca kiểm thử |
| :--- | :--- | :--- | :--- | :--- |
| Hợp lệ | **T1** | S0 × E1 (mã chưa có) | Sang **S1** | TC_UC1.8_17 |
| Hợp lệ | **T2** | S1 × E2 | Giữ **S1** (đơn vị cha không đổi, có thêm con) | TC_UC1.8_28 (cha `Khoa CNTT`) |
| Hợp lệ | **T3** | S1 × E3 | Sang **S2** | TC_UC1.10_22 |
| Hợp lệ | **T4** | S1 × E4 | Sang **S3** | TC_UC1.12_22 |
| Âm | **S2 × E2** | Giải thể × Thêm đơn vị con | Chặn, "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập." | TC_UC1.8_01 |
| Âm | **S3 × E2** | Sáp nhập × Thêm đơn vị con | Như trên | TC_UC1.8_02 |
| Âm | **S2 × E3** | Giải thể × Giải thể | Chức năng bị vô hiệu hóa, "Đơn vị này không còn hoạt động" | TC_UC1.10_01 |
| Âm | **S3 × E3** | Sáp nhập × Giải thể | Như trên | TC_UC1.10_02 |
| Âm | **S2 × E4** | Giải thể × Sáp nhập | Chức năng bị vô hiệu hóa, "Đơn vị này không còn hoạt động" | TC_UC1.12_01 |
| Âm | **S3 × E4** | Sáp nhập × Sáp nhập | Như trên | TC_UC1.12_02 |
| Âm | **S1 × E1** | Đang hoạt động × Tạo mới (lại đơn vị đã có, cùng mã) | Chặn, "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | TC_UC1.8_15 |
| Âm | **S2 × E1** | Giải thể × Tạo mới (lại đơn vị đã có, cùng mã) | Như trên | TC_UC1.8_31 |
| Âm | **S3 × E1** | Sáp nhập × Tạo mới (lại đơn vị đã có, cùng mã) | Như trên – cùng lớp "mã của đơn vị không còn hoạt động" với TC_UC1.8_31, không thêm ca riêng | (TC_UC1.8_31) |
| Âm | **S0 × E2, E3, E4** | Chưa tồn tại × Thêm đơn vị con / Giải thể / Sáp nhập | Không thực hiện được qua giao diện (đơn vị chưa có thì không chọn được trên cây); máy chủ báo "Không tìm thấy đơn vị tổ chức" / "Đơn vị này không còn hoạt động" – kiểm tra ở kiểm thử đơn vị | – |

*Độ phủ:*
- **Mọi trạng thái** (mức của slide): TC_UC1.8_17 (S1 Đang hoạt động), TC_UC1.10_22 (S2 Giải thể), TC_UC1.12_22 (S3 Sáp nhập) → 3/3 trạng thái thật được đi qua (cần 3 ca vì "Giải thể" và "Sáp nhập" đều là trạng thái kết thúc nên không có đường nào đi qua cả hai; mỗi ca xuất phát từ CSDL dựng sẵn và thực hiện đúng một chuyển).
- **Mọi chuyển hợp lệ / 0-switch** *(mở rộng ngoài slide)*: 4/4 chuyển T1–T4 → 4 ca (số ca = số chuyển hợp lệ vì mỗi ca chỉ thực hiện một chuyển; không thể ghép T3 với T4 trong một ca vì sau T3 đơn vị đã ở trạng thái kết thúc).
- **Chuyển không hợp lệ:** 8/12 ô `–` có ca riêng, 1 ô gộp lớp với TC_UC1.8_31, 3 ô của trạng thái S0 "Chưa tồn tại" không tạo được qua giao diện (đã nêu lý do). Không có ca mới phát sinh – mọi chuyển đều đã có trong bảng ca của ba Use Case, nên tổng số ca của từng Use Case không đổi.

**i) Bảng quyết định cho toàn bộ chức năng**

*Ánh xạ ràng buộc toàn chức năng (Đặc tả c):* Tổng hợp kết quả phân tích 7 biến **X1** (6 giá trị), **X2** (9), **X3** (11), **X4** (9), **X5** (2), **X6** (2), **X7** (6) cùng quy tắc liên trường `RB1–RB5` theo đúng thứ tự kiểm tra để lập **9 điều kiện** của bảng quyết định ($2^9$). Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của bảng quyết định từng biến ở mục a–g) ở bước kiểm tra tương ứng:
- **C1 (Đơn vị "Đang hoạt động"):** từ `RB1`, luật R1 của X1 (`X1-N1`, `X1-N2`) → `A1`.
- **C2 (Nhấn "Lưu xác nhận", không nhấn "Hủy"):** từ `RB2` → `A2`.
- **C3 (Ngày hiệu lực hợp lệ):** từ `RB3`, gộp luật R1–R3 của X2 → `A3`.
- **C4 (Số quyết định hợp lệ):** từ `RB3`, gộp luật R1–R3 của X3 → `A4`.
- **C5 (Ngày quyết định hợp lệ):** từ `RB3`, gộp luật R1–R3 của X4 → `A5`.
- **C6 (Đã đính kèm file):** từ `RB3`, luật R1 của X5 (`X5-N1`) → `A6`.
- **C7 (Đã chọn lý do):** từ `RB3`, luật R1 của X6 (`X6-N1`) → `A7`.
- **C8 (Đơn vị nhận hợp lệ):** từ `RB3`, luật R3 của X7; gộp luật R1, R2 của X7 → `A8`.
- **C9 (Không còn nhân sự giữ chức vụ quản lý):** từ `RB4`, luật R2 của X1 (`X1-N3`) chỉ được tra khi mọi trường đã hợp lệ → `A9` (thỏa hết → `A10`, chuyển nhân sự và đơn vị con theo `RB5`).

- **A1:** Vô hiệu hóa chức năng, "Đơn vị này không còn hoạt động". **A2:** Quay lại sơ đồ cơ cấu tổ chức, không lưu. **A3:** Báo lỗi Ngày hiệu lực (A1–A2 của X2). **A4:** Báo lỗi Số quyết định (A1–A3 của X3). **A5:** Báo lỗi Ngày quyết định (A1–A2 của X4). **A6:** "Vui lòng đính kèm file quyết định". **A7:** "Vui lòng chọn lý do sáp nhập". **A8:** Lỗi Đơn vị nhận (A1–A2 của X7). **A9:** "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập.". **A10:** Sáp nhập thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **C1:** Đơn vị "Đang hoạt động" | F | T | T | T | T | T | T | T | T | T |
| **C2:** Nhấn "Lưu xác nhận" (không "Hủy") | – | F | T | T | T | T | T | T | T | T |
| **C3:** Ngày hiệu lực hợp lệ | – | – | F | T | T | T | T | T | T | T |
| **C4:** Số quyết định hợp lệ | – | – | – | F | T | T | T | T | T | T |
| **C5:** Ngày quyết định hợp lệ | – | – | – | – | F | T | T | T | T | T |
| **C6:** Đã đính kèm file | – | – | – | – | – | F | T | T | T | T |
| **C7:** Đã chọn lý do | – | – | – | – | – | – | F | T | T | T |
| **C8:** Đơn vị nhận hợp lệ | – | – | – | – | – | – | – | F | T | T |
| **C9:** Không còn chức vụ quản lý | – | – | – | – | – | – | – | – | F | T |
| **A1:** Vô hiệu hóa, "Đơn vị này không còn hoạt động" | X | | | | | | | | | |
| **A2:** Quay lại sơ đồ, không lưu | | X | | | | | | | | |
| **A3:** Báo lỗi Ngày hiệu lực | | | X | | | | | | | |
| **A4:** Báo lỗi Số quyết định | | | | X | | | | | | |
| **A5:** Báo lỗi Ngày quyết định | | | | | X | | | | | |
| **A6:** "Vui lòng đính kèm file quyết định" | | | | | | X | | | | |
| **A7:** "Vui lòng chọn lý do sáp nhập" | | | | | | | X | | | |
| **A8:** Lỗi Đơn vị nhận | | | | | | | | X | | |
| **A9:** Báo yêu cầu bãi nhiệm chức vụ quản lý | | | | | | | | | X | |
| **A10:** "Sáp nhập thành công" | | | | | | | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 512 = 2⁹ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Phân bổ ca kiểm thử từ 10 luật (kết hợp các giá trị ở mục a–g):* mỗi giá trị không hợp lệ của biến ở mục a–g là một ca, chỉ thay một giá trị so với bộ D; luật thành công cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:
- **R1 (2 ca):** Đơn vị đã giải thể, đã sáp nhập (`X1-N1`, `X1-N2`). **R2 (1 ca):** Nhập bộ D, nhấn "Hủy".
- **R3 (5 ca):** Ngày hiệu lực trống (`X2-N1`), sai định dạng (`X2-N2`), `min- = 00/02/2026`, `max+ = 29/02/2026` + 1 ca sai đồng thời 2 trường (Ngày hiệu lực & Đơn vị nhận trống) để kiểm tra quy tắc dừng ở lỗi đầu tiên `RB3` *(ngoại lệ có chủ đích của nguyên tắc mỗi ca lỗi chỉ thay 1 giá trị)*.
- **R4 (5 ca):** Số quyết định trống / chỉ khoảng trắng (`X3-N2`), có ký tự đặc biệt / khoảng trắng ở giữa (`X3-N1`), 51 ký tự (`X3 max+`).
- **R5 (4 ca):** Ngày quyết định trống (`X4-N1`), sai định dạng (`X4-N2`), `min- = 00/01/2026`, `max+ = 32/01/2026`.
- **R6 (1 ca):** Chưa đính kèm file (`X5-N1`). **R7 (1 ca):** Chưa chọn lý do (`X6-N1`).
- **R8 (5 ca):** Đơn vị nhận trống (`X7-N1`); tìm đơn vị đã giải thể (`X7-N2`), đơn vị nút (`X7-N3`), chính đơn vị cần sáp nhập và đơn vị con của nó (`X7-N4` ×2) trong danh sách.
- **R9 (1 ca):** Còn chức vụ quản lý (`X1-N3`).
- **R10 (16 ca – Sáp nhập thành công):**
  - 1 ca danh nghĩa: X1 `Phòng Thiết bị` (X1-V1), X2 `nom`, X3 `nom`, X4 `nom`, X5-V1, X6 `Sáp nhập`, X7 `Phòng Hành chính`.
  - 12 ca biên: X2, X3, X4 lần lượt chạy qua `min, min+, max-, max` (`4×3 = 12` ca).
  - 2 ca vùng hợp lệ còn lại của X1: X1-V2 (`Khoa Cơ khí` có 2 đơn vị con, Đơn vị nhận `Khoa Điện - Điện tử`, Lý do `Khác`) và X1-V3 (`Viện Thủy điện và Năng lượng tái tạo` có cả nhân sự và đơn vị con, Lý do `Tái cơ cấu`).
  - 1 ca giá trị đặc biệt của X3: Số quyết định `"  85  "` (bỏ khoảng trắng đầu/cuối). Mọi giá trị hợp lệ của X1–X7 đều xuất hiện ít nhất một lần (X6 phủ cả `Sáp nhập`, `Khác`, `Tái cơ cấu`).
- **Tổng:** 2 + 1 + 5 + 5 + 4 + 1 + 1 + 5 + 1 + 16 = **41 ca kiểm thử** (25 ca không hợp lệ / hủy, 16 ca thành công).

**j) Bảng ca kiểm thử của chức năng**

*Nguồn xây dựng ca kiểm thử:* **41 ca kiểm thử** dưới đây được suy ra theo nguyên tắc **bao phủ tối đa với số ca tối thiểu**: lấy **10 luật (`R1–R10`) của Bảng quyết định toàn chức năng (mục i)** làm khung (`10` ca gốc), rồi tách thêm **31 ca mở rộng** (tách riêng từng vùng / biên / đại diện không hợp lệ của `X1–X4, X7` để tránh che lỗi, 1 ca thử dừng lỗi đầu `RB3`, bộ biên `min, min+, max-, max` của `X2–X4`, 2 vùng hợp lệ còn lại của `X1` và giá trị đặc biệt của `X3` ở `R10` theo mục a–g; chi tiết ánh xạ xem cột *Luật – giá trị*).

*Dữ liệu chung:*
- Đăng nhập Quản trị viên hoặc Phòng TCCB. CSDL có sẵn: `Phòng Thiết bị` (đang hoạt động, không có đơn vị con, 2 nhân sự `CB2026011`, `CB2026013` hợp đồng "Còn hiệu lực", "Đang công tác", không ai giữ chức vụ quản lý); `Khoa Cơ khí` (đang hoạt động, 2 đơn vị con `Bộ môn Kỹ thuật cơ khí`, `Bộ môn Ô tô`, không có nhân sự trực tiếp – nhân sự thuộc các bộ môn); `Viện Thủy điện và Năng lượng tái tạo` (đang hoạt động, 2 nhân sự trực tiếp `CB2026021`, `CB2026022` hợp đồng "Còn hiệu lực", "Đang công tác", 1 đơn vị con đang hoạt động `Phòng thí nghiệm Thủy lực` có 1 nhân sự `CB2026023`; không ai giữ chức vụ quản lý); `Phòng Hành chính`, `Khoa Điện - Điện tử` (đang hoạt động); `Phòng Đào tạo` (có nhân sự giữ chức vụ "Trưởng phòng"); `Trung tâm Tin học` (Giải thể); `Phòng Quản trị` (Sáp nhập); `Phòng thí nghiệm Phần mềm` (đơn vị nút). Trước mỗi ca thành công, CSDL được khôi phục về trạng thái trên.
- **Dữ liệu chuẩn (bộ D):** Đơn vị `Phòng Thiết bị`, Ngày hiệu lực `14/02/2026`, Số quyết định `2150/QĐ-ĐHTL-TCCB-SN-2026` (25 ký tự), Ngày quyết định `16/01/2026`, File `QD_2150_SapNhap.pdf`, Lý do `Sáp nhập`, Đơn vị nhận `Phòng Hành chính`. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với bộ D (trừ TC_UC1.12_41 cố ý thay hai giá trị để kiểm tra RB3).
- Ký hiệu `X×n` là chuỗi gồm n chữ `X`.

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

*Ghi chú (ngoài phạm vi hộp đen giao diện – RB7):* (1) thông báo máy chủ "Đơn vị nhận sáp nhập không hợp lệ" không tạo ra được qua giao diện vì danh sách Đơn vị nhận đã lọc bỏ mọi đơn vị không thỏa X7 (TC_UC1.12_18–20, TC_UC1.12_36 chỉ kiểm tra được việc lọc); (2) giá trị trả về "số nhân sự đã chuyển" là kết quả của hàm `mergeOrgUnit`, giao diện không hiển thị. Cả hai được kiểm tra ở kiểm thử đơn vị hàm `mergeOrgUnit` (gọi trực tiếp với `targetId` không hợp lệ và kiểm tra `{ moved: n }`); ở hộp đen, số nhân sự được chuyển được kiểm tra gián tiếp qua đơn vị công tác của từng nhân sự (TC_UC1.12_22, TC_UC1.12_37).
