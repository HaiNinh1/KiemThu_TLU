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

#### Kiểm thử hộp đen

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

#### Kiểm thử hộp trắng

*Quy ước:* `db.xxx()`, `isValidXxx()`, `isDigitsOnly()`, `isMergeReason()`, `toIsoDate()` là các hàm xử lý/truy vấn dùng trong mã nguồn, mỗi lời gọi là 1 câu lệnh (không ghép thân hàm được gọi vào đồ thị). Trong CFG, các câu lệnh tuần tự liền nhau được gộp thành một đỉnh và mọi `throw` / `return` nối về đỉnh `end`; số đỉnh N tính cả `start` và `end`. Trong kiểm thử dòng dữ liệu (DFG), mỗi câu lệnh là một đỉnh riêng (không gộp), đỉnh `1` là `def` của các tham số đầu vào, đỉnh `if` / điều kiện lặp là đỉnh `Null` (biến trong điều kiện ghi ở p-use của cạnh ra), vòng `for … of` tách thành đỉnh điều kiện lặp và đỉnh gán phần tử, các đỉnh `throw` / `return` là đỉnh kết thúc, và các biến đối tượng (`data`, `body`, `parent`, `unit`, `target`) được xem như một biến đơn. Trong phạm vi từng UC, mã ca kiểm thử dòng điều khiển ký hiệu `Tc1, Tc2…`, dòng dữ liệu ký hiệu `DF1, DF2…` và kiểm thử vòng lặp ký hiệu `tcl0 … tcl(n+1)`. Hàm `createOrgUnit` (UC 1.8) không có vòng lặp; `dissolveOrgUnit` (UC 1.10) và `mergeOrgUnit` (UC 1.12) có vòng lặp nên áp dụng thêm kiểm thử vòng lặp.

*Hàm được phân tích (mã đầy đủ theo đặc tả UC 1.8):* `createOrgUnit(data)` – kiểm tra đơn vị cha theo `RB1` (tồn tại, "Đang hoạt động", không phải đơn vị nút), kiểm tra lần lượt các trường `X2 → X7` theo `RB2` (báo lỗi ở trường sai đầu tiên), chỉ khi mọi trường hợp lệ mới tra CSDL mã trùng (`RB3`), sau đó lưu đơn vị với trạng thái "Đang hoạt động" (`RB5`) và ghi lịch sử thay đổi. Điểm cuối API tham chiếu: `POST /api/org-units`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function createOrgUnit(data) {
  const parent = await db.findUnit(data.parentId);                       // 1
  if (!parent)                                                           // 2
    throw new Error("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động"); // 3
  if (parent.status !== "active")                                        // 4
    throw new Error("Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập."); // 5
  if (parent.isLeaf)                                                     // 6
    throw new Error("Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con."); // 7
  const name = data.unitName.trim();                                     // 8
  if (!name)                                                             // 9
    throw new Error("Tên đơn vị không được để trống");                   // 10
  if (!isValidUnitName(name))                                            // 11
    throw new Error("Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng"); // 12
  if (name.length > 255)                                                 // 13
    throw new Error("Tên đơn vị không được vượt quá 255 ký tự");         // 14
  if (!data.unitCode)                                                    // 15
    throw new Error("Mã đơn vị không được để trống");                    // 16
  if (!isValidUnitCode(data.unitCode))                                   // 17
    throw new Error("Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -");    // 18
  if (data.unitCode.length > 50)                                         // 19
    throw new Error("Mã đơn vị không được vượt quá 50 ký tự");           // 20
  if (!isValidUnitType(data.unitType))                                   // 21
    throw new Error("Vui lòng chọn loại đơn vị");                        // 22
  if (data.foundedOn && !isValidDate(data.foundedOn))                    // 23
    throw new Error("Ngày thành lập không hợp lệ");                      // 24
  if (data.foundedOn && toIsoDate(data.foundedOn) > db.today())          // 25
    throw new Error("Ngày thành lập không được sau ngày hiện tại");      // 26
  if (data.email && !isValidEmail(data.email))                           // 27
    throw new Error("Email không hợp lệ");                               // 28
  if (data.phone && !isDigitsOnly(data.phone))                           // 29
    throw new Error("Số điện thoại chỉ được nhập số");                   // 30
  const existing = await db.findUnitByCode(data.unitCode);               // 31
  if (existing)                                                          // 32
    throw new Error("Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.");     // 33
  const unit = await db.insertUnit({ ...data, unitName: name, status: "active" }); // 34
  await db.insertHistory(unit.id, "CREATE");                             // 35
  return { unit, message: "Thêm mới đơn vị thành công" };                // 36
}
```

*Ghi chú:* Biểu mẫu gửi các trường văn bản bỏ trống dưới dạng chuỗi `""`; Ngày thành lập được truyền nguyên dạng người dùng nhập (`dd/mm/yyyy`) để hàm kiểm tra định dạng `X5`, rồi đổi sang ISO bằng `toIsoDate()` khi so với `db.today()` = `"2026-10-25"` (hôm nay `25/10/2026` của hộp đen). Trạng thái đơn vị: `"active"` = "Đang hoạt động", `"dissolved"` = "Giải thể", `"merged"` = "Sáp nhập"; `isLeaf` là thuộc tính "Đơn vị nút" (`X8`, mặc định `false`). Các trường Địa chỉ, Địa chỉ văn phòng, Website không có ràng buộc nên được lưu nguyên qua `...data`. Hai thao tác thuộc giao diện **không** nằm trong hàm: (1) chọn "Hủy" ở hộp xác nhận (`RB4`) – hàm chỉ được gọi sau khi người dùng xác nhận, nên TC_UC1.8_16 không quan sát được ở mức hàm; (2) vô hiệu hóa nút "Thêm mới đơn vị" khi đơn vị cha là đơn vị nút – hàm vẫn kiểm tra lại `parent.isLeaf` (câu 6–7) và trả đúng thông báo của đặc tả. *Dữ liệu chuẩn* `D` (đồng bộ hộp đen): `parentId` = `u-tlu` (Trường Đại học Thủy Lợi, `active`, không phải đơn vị nút), `unitName` = `"Khoa Kinh tế"`, `unitCode` = `"KT"`, `unitType` = `"Khoa"`, `foundedOn` = `"01/09/2000"`, `email` = `"kt@tlu.edu.vn"`, `phone` = `"0243852201"`, `isLeaf` = `false`. CSDL có sẵn: Khoa CNTT (`u-cntt`, mã `CNTT`, `active`), Trung tâm Tin học (`u-tth`, mã `TTTH`, `dissolved`), Phòng Quản trị (`u-pqt`, `merged`), Phòng thí nghiệm Phần mềm (`u-ptn-pm`, `active`, `isLeaf = true`); không có `u-khong-ton-tai`. Ký hiệu `B×n`, `M×n` là chuỗi gồm n chữ `B`, `M`.

*Đối chiếu mã nguồn với đặc tả (`RB1–RB6` và `X1–X8`):*
- `RB1` *(câu 1–7 – `X1`)*: lấy đơn vị cha (`1`), rồi kiểm tra theo thứ tự: tồn tại (`2–3`, thông báo phía máy chủ của `RB6`, chỉ xảy ra khi gọi API trực tiếp), không giải thể / sáp nhập `X1-N1, X1-N2` (`4–5`), không phải đơn vị nút `X1-N3` (`6–7`). Đơn vị cha sai thì `throw` ngay, không trường nào khác được kiểm tra.
- `RB2` *(câu 8–30 – `X2 → X7`)*: `X2` bỏ khoảng trắng đầu/cuối (`8`), trống (`9–10`), loại ký tự qua `isValidUnitName` (`11–12`), độ dài `<= 255` (`13–14`); `X3` trống (`15–16`), loại ký tự qua `isValidUnitCode` (`17–18`), độ dài `<= 50` (`19–20`); `X4` thuộc 7 loại qua `isValidUnitType` (`21–22`); `X5` không bắt buộc: nếu có thì đúng định dạng và là ngày có thật (`23–24`), không sau hôm nay (`25–26`); `X6` không bắt buộc, nếu có thì đúng dạng email (`27–28`); `X7` không bắt buộc, nếu có thì chỉ gồm chữ số (`29–30`). Gặp trường sai đầu tiên thì `throw` và dừng.
- `RB3` *(câu 31–33 – `X3` ↔ CSDL)*: chỉ khi `RB2` đạt mới tra mã trùng; `db.findUnitByCode` tra trên mọi đơn vị, kể cả đơn vị đã giải thể / sáp nhập.
- `RB4` *(hộp xác nhận "Hủy")*: xử lý trên giao diện trước khi gọi hàm.
- `RB5` và đầu ra *(câu 34–36)*: lưu đơn vị với Tên đã bỏ khoảng trắng, trạng thái luôn `"active"` (ghi đè mọi giá trị `status` gửi lên), giữ `isLeaf` của `X8` (`34`); ghi 1 dòng lịch sử `CREATE` (`35`); trả về bản ghi và thông báo "Thêm mới đơn vị thành công" (`36`).
- `RB6` mô tả máy chủ hiện tại **chỉ** kiểm tra đơn vị cha và mã trùng; mã đầy đủ ở trên gộp cả các kiểm tra mà đặc tả giao cho biểu mẫu (`X1-N3`, `X2–X7`) vào một hàm, theo đúng thứ tự `RB1 → RB3`, để toàn bộ ràng buộc của đặc tả được kiểm thử ở mức mã.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

Hàm gồm 36 câu lệnh, gộp khối tuần tự `34..36` cùng 15 điểm quyết định (`2, 4, 6, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 32`) ứng với 30 nhánh Đúng/Sai; 15 lệnh `throw` và 1 lệnh `return` đều nối về đỉnh `end`. Ở đồ thị này mỗi điều kiện `&&` (câu `23, 25, 27, 29`) là một điểm quyết định.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: không có đơn vị cha"| n3[3]
    n2 -->|"S: có đơn vị cha"| n4{4}
    n4 -->|"Đ: giải thể / sáp nhập"| n5[5]
    n4 -->|"S: đang hoạt động"| n6{6}
    n6 -->|"Đ: đơn vị nút"| n7[7]
    n6 -->|"S: không phải nút"| n8[8]
    n8 --> n9{9}
    n9 -->|"Đ: tên trống"| n10[10]
    n9 -->|"S: có tên"| n11{11}
    n11 -->|"Đ: ký tự đặc biệt"| n12[12]
    n11 -->|"S: ký tự hợp lệ"| n13{13}
    n13 -->|"Đ: > 255 ký tự"| n14[14]
    n13 -->|"S: <= 255 ký tự"| n15{15}
    n15 -->|"Đ: mã trống"| n16[16]
    n15 -->|"S: có mã"| n17{17}
    n17 -->|"Đ: mã sai ký tự"| n18[18]
    n17 -->|"S: mã đúng ký tự"| n19{19}
    n19 -->|"Đ: > 50 ký tự"| n20[20]
    n19 -->|"S: <= 50 ký tự"| n21{21}
    n21 -->|"Đ: loại không hợp lệ"| n22[22]
    n21 -->|"S: đã chọn loại"| n23{23}
    n23 -->|"Đ: ngày không hợp lệ"| n24[24]
    n23 -->|"S: trống / hợp lệ"| n25{25}
    n25 -->|"Đ: sau hôm nay"| n26[26]
    n25 -->|"S: trống / <= hôm nay"| n27{27}
    n27 -->|"Đ: email sai"| n28[28]
    n27 -->|"S: trống / đúng"| n29{29}
    n29 -->|"Đ: SĐT có ký tự khác số"| n30[30]
    n29 -->|"S: trống / chỉ chữ số"| n31[31]
    n31 --> n32{32}
    n32 -->|"Đ: mã đã tồn tại"| n33[33]
    n32 -->|"S: mã mới"| n3436["34..36"]
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n10 --> E
    n12 --> E
    n14 --> E
    n16 --> E
    n18 --> E
    n20 --> E
    n22 --> E
    n24 --> E
    n26 --> E
    n28 --> E
    n30 --> E
    n33 --> E
    n3436 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 15 lệnh `throw` (`3, 5, 7, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 33`) và lệnh `return` (`36`) nằm trên 16 nhánh thoát khác nhau, nên cần 16 đường đi riêng (`Tc1 … Tc16`) để thực thi hết 36 câu lệnh. `Tc1` là đường thành công; mỗi `Tck` (k = 2…16) đi như `Tc1` tới điểm quyết định thứ k − 1 rồi rẽ nhánh Đúng vào lệnh `throw` của điểm đó. Đầu vào lấy `D` và chỉ thay một giá trị làm điều kiện ở điểm đó Đúng (riêng `Tc5` thay hai giá trị để thấy `RB2` chỉ báo trường sai đầu tiên).

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 27 → 29 → 31 → 32 → 34..36 → end | `D`, thay `unitName` = `"  Q  "`, `unitCode` = `"TT-DAO-TAO-QUOC-TE-HN-008"` | `{ unit, message: "Thêm mới đơn vị thành công" }`; lưu `unitName = "Q"`, `status = "active"`, thuộc `u-tlu`; ghi lịch sử `CREATE` | Đúng như mong đợi |
| Tc2 | start → 1 → 2 → 3 → end | `D`, thay `parentId` = `"u-khong-ton-tai"` | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi |
| Tc3 | start → 1 → 2 → 4 → 5 → end | `D`, thay `parentId` = `u-tth` (Trung tâm Tin học, `dissolved`) | Lỗi "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập." | Đúng như mong đợi |
| Tc4 | start → 1 → 2 → 4 → 6 → 7 → end | `D`, thay `parentId` = `u-ptn-pm` (Phòng thí nghiệm Phần mềm, `isLeaf = true`) | Lỗi "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." | Đúng như mong đợi |
| Tc5 | start → 1 → 2 → 4 → 6 → 8 → 9 → 10 → end | `D`, thay `unitName` = `""`, `unitCode` = `"kt 01"` | Lỗi "Tên đơn vị không được để trống" (không báo lỗi Mã) | Đúng như mong đợi |
| Tc6 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → end | `D`, thay `unitName` = `"Khoa Kinh tế @HN"` | Lỗi "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng" | Đúng như mong đợi |
| Tc7 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 14 → end | `D`, thay `unitName` = `B×256` | Lỗi "Tên đơn vị không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc8 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 16 → end | `D`, thay `unitCode` = `""` | Lỗi "Mã đơn vị không được để trống" | Đúng như mong đợi |
| Tc9 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 18 → end | `D`, thay `unitCode` = `"kt 01"` | Lỗi "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -" | Đúng như mong đợi |
| Tc10 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 20 → end | `D`, thay `unitCode` = `M×51` | Lỗi "Mã đơn vị không được vượt quá 50 ký tự" | Đúng như mong đợi |
| Tc11 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 22 → end | `D`, thay `unitType` = `""` | Lỗi "Vui lòng chọn loại đơn vị" | Đúng như mong đợi |
| Tc12 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 24 → end | `D`, thay `foundedOn` = `"31/02/2020"` | Lỗi "Ngày thành lập không hợp lệ" | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26 → end | `D`, thay `foundedOn` = `"26/10/2026"` (hôm nay `25/10/2026`) | Lỗi "Ngày thành lập không được sau ngày hiện tại" | Đúng như mong đợi |
| Tc14 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 27 → 28 → end | `D`, thay `email` = `"luat.tlu.edu.vn"` | Lỗi "Email không hợp lệ" | Đúng như mong đợi |
| Tc15 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 27 → 29 → 30 → end | `D`, thay `phone` = `"0243-852202"` | Lỗi "Số điện thoại chỉ được nhập số" | Đúng như mong đợi |
| Tc16 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 27 → 29 → 31 → 32 → 33 → end | `D`, thay `unitCode` = `"CNTT"` (mã của Khoa CNTT) | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Đúng như mong đợi |

*Kết luận C1:* bộ 16 ca **{Tc1 … Tc16}** phủ 36/36 câu lệnh, đạt **C1 = 100%**.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* mỗi điểm quyết định trong 15 điểm đều rẽ ra một lệnh `throw` ở nhánh Đúng và chỉ đi tiếp ở nhánh Sai. `Tc1` đi nhánh Sai của cả 15 điểm; `Tc2 … Tc16` lần lượt đi nhánh Đúng của từng điểm. Do đó 16 đường đi ở C1 đã đi qua đủ 30 nhánh.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!parent` | Tc2 | Tc1, Tc3..Tc16 |
| 4 | `parent.status !== "active"` | Tc3 | Tc1, Tc4..Tc16 |
| 6 | `parent.isLeaf` | Tc4 | Tc1, Tc5..Tc16 |
| 9 | `!name` | Tc5 | Tc1, Tc6..Tc16 |
| 11 | `!isValidUnitName(name)` | Tc6 | Tc1, Tc7..Tc16 |
| 13 | `name.length > 255` | Tc7 | Tc1, Tc8..Tc16 |
| 15 | `!data.unitCode` | Tc8 | Tc1, Tc9..Tc16 |
| 17 | `!isValidUnitCode(data.unitCode)` | Tc9 | Tc1, Tc10..Tc16 |
| 19 | `data.unitCode.length > 50` | Tc10 | Tc1, Tc11..Tc16 |
| 21 | `!isValidUnitType(data.unitType)` | Tc11 | Tc1, Tc12..Tc16 |
| 23 | `data.foundedOn && !isValidDate(data.foundedOn)` | Tc12 | Tc1, Tc13..Tc16 |
| 25 | `data.foundedOn && toIsoDate(data.foundedOn) > db.today()` | Tc13 | Tc1, Tc14..Tc16 |
| 27 | `data.email && !isValidEmail(data.email)` | Tc14 | Tc1, Tc15, Tc16 |
| 29 | `data.phone && !isDigitsOnly(data.phone)` | Tc15 | Tc1, Tc16 |
| 32 | `existing` | Tc16 | Tc1 |

*Bảng ca kiểm thử C2 (tách riêng cho độ đo phủ nhánh):*

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 27 → 29 → 31 → 32 → 34..36 → end | `D`, thay `unitName` = `"  Q  "`, `unitCode` = `"TT-DAO-TAO-QUOC-TE-HN-008"` | `{ unit, message: "Thêm mới đơn vị thành công" }`; lưu `unitName = "Q"`, `status = "active"`; ghi lịch sử `CREATE` | Đúng như mong đợi |
| Tc2 | start → 1 → 2 → 3 → end | `D`, thay `parentId` = `"u-khong-ton-tai"` | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi |
| Tc3 | start → 1 → 2 → 4 → 5 → end | `D`, thay `parentId` = `u-tth` (`dissolved`) | Lỗi "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập." | Đúng như mong đợi |
| Tc4 | start → 1 → 2 → 4 → 6 → 7 → end | `D`, thay `parentId` = `u-ptn-pm` (`isLeaf = true`) | Lỗi "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." | Đúng như mong đợi |
| Tc5 | start → 1 → 2 → 4 → 6 → 8 → 9 → 10 → end | `D`, thay `unitName` = `""`, `unitCode` = `"kt 01"` | Lỗi "Tên đơn vị không được để trống" | Đúng như mong đợi |
| Tc6 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → end | `D`, thay `unitName` = `"Khoa Kinh tế @HN"` | Lỗi "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng" | Đúng như mong đợi |
| Tc7 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 14 → end | `D`, thay `unitName` = `B×256` | Lỗi "Tên đơn vị không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc8 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 16 → end | `D`, thay `unitCode` = `""` | Lỗi "Mã đơn vị không được để trống" | Đúng như mong đợi |
| Tc9 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 18 → end | `D`, thay `unitCode` = `"kt 01"` | Lỗi "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -" | Đúng như mong đợi |
| Tc10 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 20 → end | `D`, thay `unitCode` = `M×51` | Lỗi "Mã đơn vị không được vượt quá 50 ký tự" | Đúng như mong đợi |
| Tc11 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 22 → end | `D`, thay `unitType` = `""` | Lỗi "Vui lòng chọn loại đơn vị" | Đúng như mong đợi |
| Tc12 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 24 → end | `D`, thay `foundedOn` = `"31/02/2020"` | Lỗi "Ngày thành lập không hợp lệ" | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26 → end | `D`, thay `foundedOn` = `"26/10/2026"` | Lỗi "Ngày thành lập không được sau ngày hiện tại" | Đúng như mong đợi |
| Tc14 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 27 → 28 → end | `D`, thay `email` = `"luat.tlu.edu.vn"` | Lỗi "Email không hợp lệ" | Đúng như mong đợi |
| Tc15 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 27 → 29 → 30 → end | `D`, thay `phone` = `"0243-852202"` | Lỗi "Số điện thoại chỉ được nhập số" | Đúng như mong đợi |
| Tc16 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 27 → 29 → 31 → 32 → 33 → end | `D`, thay `unitCode` = `"CNTT"` | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Đúng như mong đợi |

*Kết luận C2:* bộ 16 ca **{Tc1 … Tc16}** phủ 30/30 nhánh, đạt **C2 = 100%**.

*Độ phức tạp V(G) và đường cơ sở* (tính trên đồ thị mục b, đếm cả đỉnh `start`, `end`): N = 36 đỉnh (`start`, 33 đỉnh `1 … 33`, `"34..36"`, `end`); E = 50 cạnh (`start→1`, `1→2`, `8→9`, `31→32`; 30 cạnh ra của 15 điểm quyết định; 15 cạnh `throw → end`; cạnh `"34..36" → end`) → **V(G) = 50 − 36 + 2 = 16**; kiểm tra lại: 15 điểm quyết định + 1 = 16. Mười sáu đường cơ sở, mỗi đường sau có ít nhất một cạnh mới, trùng 16 ca của C2:

| Đường cơ sở | Cách có được | Cạnh mới | Ca |
|---|---|---|---|
| B1 | Đường cơ sở ban đầu (thành công, mọi điểm quyết định đi nhánh Sai) | – | Tc1 |
| B2 | Lật điểm 2 của B1 | 2→3, 3→end | Tc2 |
| B3 | Lật điểm 4 của B1 | 4→5, 5→end | Tc3 |
| B4 | Lật điểm 6 của B1 | 6→7, 7→end | Tc4 |
| B5 | Lật điểm 9 của B1 | 9→10, 10→end | Tc5 |
| B6 | Lật điểm 11 của B1 | 11→12, 12→end | Tc6 |
| B7 | Lật điểm 13 của B1 | 13→14, 14→end | Tc7 |
| B8 | Lật điểm 15 của B1 | 15→16, 16→end | Tc8 |
| B9 | Lật điểm 17 của B1 | 17→18, 18→end | Tc9 |
| B10 | Lật điểm 19 của B1 | 19→20, 20→end | Tc10 |
| B11 | Lật điểm 21 của B1 | 21→22, 22→end | Tc11 |
| B12 | Lật điểm 23 của B1 | 23→24, 24→end | Tc12 |
| B13 | Lật điểm 25 của B1 | 25→26, 26→end | Tc13 |
| B14 | Lật điểm 27 của B1 | 27→28, 28→end | Tc14 |
| B15 | Lật điểm 29 của B1 | 29→30, 30→end | Tc15 |
| B16 | Lật điểm 32 của B1 | 32→33, 33→end | Tc16 |

Đường đi cụ thể của từng `Bk` chính là cột *Đường đi* của `Tck` trong bảng trên.

**e) Độ đo C3 – bao phủ điều kiện con**

*Đồ thị dòng điều khiển ứng với C3:* bốn điều kiện phức hợp được tách theo đánh giá tắt của `&&`: câu 23 → **23a** `data.foundedOn`, **23b** `!isValidDate(data.foundedOn)`; câu 25 → **25a** `data.foundedOn`, **25b** `toIsoDate(data.foundedOn) > db.today()`; câu 27 → **27a** `data.email`, **27b** `!isValidEmail(data.email)`; câu 29 → **29a** `data.phone`, **29b** `!isDigitsOnly(data.phone)`. Điều kiện con "a" Sai thì bỏ qua "b" và sang câu kế tiếp. Toàn hàm có **19 điều kiện con** (11 điểm quyết định đơn + 4 × 2), tương ứng 38 giá trị Đ/S cần phủ.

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
    n6 -->|S| n8[8]
    n8 --> n9{9}
    n9 -->|Đ| n10[10]
    n9 -->|S| n11{11}
    n11 -->|Đ| n12[12]
    n11 -->|S| n13{13}
    n13 -->|Đ| n14[14]
    n13 -->|S| n15{15}
    n15 -->|Đ| n16[16]
    n15 -->|S| n17{17}
    n17 -->|Đ| n18[18]
    n17 -->|S| n19{19}
    n19 -->|Đ| n20[20]
    n19 -->|S| n21{21}
    n21 -->|Đ| n22[22]
    n21 -->|S| n23a{"23a: data.foundedOn"}
    n23a -->|Đ| n23b{"23b: !isValidDate"}
    n23a -->|S| n25a{"25a: data.foundedOn"}
    n23b -->|Đ| n24[24]
    n23b -->|S| n25a
    n25a -->|Đ| n25b{"25b: > today"}
    n25a -->|S| n27a{"27a: data.email"}
    n25b -->|Đ| n26[26]
    n25b -->|S| n27a
    n27a -->|Đ| n27b{"27b: !isValidEmail"}
    n27a -->|S| n29a{"29a: data.phone"}
    n27b -->|Đ| n28[28]
    n27b -->|S| n29a
    n29a -->|Đ| n29b{"29b: !isDigitsOnly"}
    n29a -->|S| n31[31]
    n29b -->|Đ| n30[30]
    n29b -->|S| n31
    n31 --> n32{32}
    n32 -->|Đ| n33[33]
    n32 -->|S| n3436["34..36"]
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n10 --> E
    n12 --> E
    n14 --> E
    n16 --> E
    n18 --> E
    n20 --> E
    n22 --> E
    n24 --> E
    n26 --> E
    n28 --> E
    n30 --> E
    n33 --> E
    n3436 --> E
```

*Cách sinh ca kiểm thử:* ở bộ `Tc1 … Tc16`, mọi ca tới được câu 23 đều có đủ Ngày thành lập, Email, SĐT (dữ liệu `D`), nên các điều kiện con 23a, 25a, 27a, 29a chưa bao giờ Sai. Bổ sung **Tc17**: chỉ nhập các trường bắt buộc (Ngày thành lập, Email, SĐT để trống) – lấy dữ liệu của TC_UC1.8_28. Tc17 đi cùng đường với Tc1 trên đồ thị mục b nên không làm thay đổi C1, C2, nhưng cho 23a, 25a, 27a, 29a nhận giá trị Sai.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2 | `!parent` | Tc2 | Tc1, Tc3..Tc17 |
| 4 | `parent.status !== "active"` | Tc3 | Tc1, Tc4..Tc17 |
| 6 | `parent.isLeaf` | Tc4 | Tc1, Tc5..Tc17 |
| 9 | `!name` | Tc5 | Tc1, Tc6..Tc17 |
| 11 | `!isValidUnitName(name)` | Tc6 | Tc1, Tc7..Tc17 |
| 13 | `name.length > 255` | Tc7 | Tc1, Tc8..Tc17 |
| 15 | `!data.unitCode` | Tc8 | Tc1, Tc9..Tc17 |
| 17 | `!isValidUnitCode(data.unitCode)` | Tc9 | Tc1, Tc10..Tc17 |
| 19 | `data.unitCode.length > 50` | Tc10 | Tc1, Tc11..Tc17 |
| 21 | `!isValidUnitType(data.unitType)` | Tc11 | Tc1, Tc12..Tc17 |
| 23a | `data.foundedOn` | Tc1, Tc12..Tc16 | Tc17 |
| 23b | `!isValidDate(data.foundedOn)` | Tc12 | Tc1, Tc13..Tc16 |
| 25a | `data.foundedOn` | Tc1, Tc13..Tc16 | Tc17 |
| 25b | `toIsoDate(data.foundedOn) > db.today()` | Tc13 | Tc1, Tc14..Tc16 |
| 27a | `data.email` | Tc1, Tc14..Tc16 | Tc17 |
| 27b | `!isValidEmail(data.email)` | Tc14 | Tc1, Tc15, Tc16 |
| 29a | `data.phone` | Tc1, Tc15, Tc16 | Tc17 |
| 29b | `!isDigitsOnly(data.phone)` | Tc15 | Tc1, Tc16 |
| 32 | `existing` | Tc16 | Tc1, Tc17 |

*Bảng ca kiểm thử C3:* các ca `Tc2 … Tc11` dừng trước câu 23 nên giữ nguyên đường đi như mục d; dưới đây là các ca đi qua điều kiện con đã tách.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23a → 23b → 25a → 25b → 27a → 27b → 29a → 29b → 31 → 32 → 34..36 → end | `D`, thay `unitName` = `"  Q  "`, `unitCode` = `"TT-DAO-TAO-QUOC-TE-HN-008"` | `{ unit, message: "Thêm mới đơn vị thành công" }`; lưu `unitName = "Q"` | Đúng như mong đợi |
| Tc12 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23a → 23b → 24 → end | `D`, thay `foundedOn` = `"31/02/2020"` | Lỗi "Ngày thành lập không hợp lệ" | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23a → 23b → 25a → 25b → 26 → end | `D`, thay `foundedOn` = `"26/10/2026"` | Lỗi "Ngày thành lập không được sau ngày hiện tại" | Đúng như mong đợi |
| Tc14 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23a → 23b → 25a → 25b → 27a → 27b → 28 → end | `D`, thay `email` = `"luat.tlu.edu.vn"` | Lỗi "Email không hợp lệ" | Đúng như mong đợi |
| Tc15 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23a → 23b → 25a → 25b → 27a → 27b → 29a → 29b → 30 → end | `D`, thay `phone` = `"0243-852202"` | Lỗi "Số điện thoại chỉ được nhập số" | Đúng như mong đợi |
| Tc16 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23a → 23b → 25a → 25b → 27a → 27b → 29a → 29b → 31 → 32 → 33 → end | `D`, thay `unitCode` = `"CNTT"` | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Đúng như mong đợi |
| Tc17 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23a → 25a → 27a → 29a → 31 → 32 → 34..36 → end | `parentId` = `u-cntt` (Khoa CNTT), `unitName` = `"Phòng thí nghiệm Mạng"`, `unitCode` = `"PTN-MANG"`, `unitType` = `"Phòng thí nghiệm"`, `foundedOn` = `email` = `phone` = `""`, `isLeaf` = `true` | `{ unit, message: "Thêm mới đơn vị thành công" }`; đơn vị lưu dưới `u-cntt`, `isLeaf = true`, `status = "active"`; ghi lịch sử `CREATE` | Đúng như mong đợi |

*Kết luận C3:* bộ 17 ca **{Tc1 … Tc17}** phủ 38/38 giá trị điều kiện con, đạt **C3 = 100%**.

Hàm không có vòng lặp nên không áp dụng kiểm thử vòng lặp.

**f) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* tách từng câu lệnh thành 1 đỉnh (không gộp như CFG) và thêm đỉnh `1` làm `def` của tham số `data`, nên đỉnh `2 … 37` tương ứng với câu `1 … 36` ở mục a. Các đỉnh `if` là đỉnh `Null` (`def = {}`, `c-use = {}`), biến trong điều kiện đặt ở `p-use` của hai cạnh ra; điều kiện `&&` giữ nguyên là một đỉnh (cả hai điều kiện con chỉ dùng `data`). Đỉnh kết thúc là 4, 6, 8, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31, 34 (`throw`) và 37 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `data` – def tham số |
| 2 | `const parent = await db.findUnit(data.parentId)` (câu 1) |
| 3 | `if (!parent)` (câu 2) |
| 4 | `throw new Error("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động")` (câu 3) |
| 5 | `if (parent.status !== "active")` (câu 4) |
| 6 | `throw new Error("Không thể tạo đơn vị trực thuộc …")` (câu 5) |
| 7 | `if (parent.isLeaf)` (câu 6) |
| 8 | `throw new Error("Đơn vị này đã được đánh dấu là đơn vị nút …")` (câu 7) |
| 9 | `const name = data.unitName.trim()` (câu 8) |
| 10 | `if (!name)` (câu 9) |
| 11 | `throw new Error("Tên đơn vị không được để trống")` (câu 10) |
| 12 | `if (!isValidUnitName(name))` (câu 11) |
| 13 | `throw new Error("Tên đơn vị chỉ được chứa …")` (câu 12) |
| 14 | `if (name.length > 255)` (câu 13) |
| 15 | `throw new Error("Tên đơn vị không được vượt quá 255 ký tự")` (câu 14) |
| 16 | `if (!data.unitCode)` (câu 15) |
| 17 | `throw new Error("Mã đơn vị không được để trống")` (câu 16) |
| 18 | `if (!isValidUnitCode(data.unitCode))` (câu 17) |
| 19 | `throw new Error("Mã đơn vị chỉ gồm …")` (câu 18) |
| 20 | `if (data.unitCode.length > 50)` (câu 19) |
| 21 | `throw new Error("Mã đơn vị không được vượt quá 50 ký tự")` (câu 20) |
| 22 | `if (!isValidUnitType(data.unitType))` (câu 21) |
| 23 | `throw new Error("Vui lòng chọn loại đơn vị")` (câu 22) |
| 24 | `if (data.foundedOn && !isValidDate(data.foundedOn))` (câu 23) |
| 25 | `throw new Error("Ngày thành lập không hợp lệ")` (câu 24) |
| 26 | `if (data.foundedOn && toIsoDate(data.foundedOn) > db.today())` (câu 25) |
| 27 | `throw new Error("Ngày thành lập không được sau ngày hiện tại")` (câu 26) |
| 28 | `if (data.email && !isValidEmail(data.email))` (câu 27) |
| 29 | `throw new Error("Email không hợp lệ")` (câu 28) |
| 30 | `if (data.phone && !isDigitsOnly(data.phone))` (câu 29) |
| 31 | `throw new Error("Số điện thoại chỉ được nhập số")` (câu 30) |
| 32 | `const existing = await db.findUnitByCode(data.unitCode)` (câu 31) |
| 33 | `if (existing)` (câu 32) |
| 34 | `throw new Error("Mã đơn vị đã tồn tại …")` (câu 33) |
| 35 | `const unit = await db.insertUnit({ ...data, unitName: name, status: "active" })` (câu 34) |
| 36 | `await db.insertHistory(unit.id, "CREATE")` (câu 35) |
| 37 | `return { unit, message: "Thêm mới đơn vị thành công" }` (câu 36) |

```mermaid
flowchart TD
    n1["1: data"] --> n2["2: parent = findUnit(data.parentId)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!parent"| n4(["4: throw"])
    n3 -->|"parent"| n5{"5: Null"}
    n5 -->|"status ≠ active"| n6(["6: throw"])
    n5 -->|"status = active"| n7{"7: Null"}
    n7 -->|"parent.isLeaf"| n8(["8: throw"])
    n7 -->|"!parent.isLeaf"| n9["9: name = data.unitName.trim()"]
    n9 --> n10{"10: Null"}
    n10 -->|"!name"| n11(["11: throw"])
    n10 -->|"name"| n12{"12: Null"}
    n12 -->|"!isValidUnitName(name)"| n13(["13: throw"])
    n12 -->|"isValidUnitName(name)"| n14{"14: Null"}
    n14 -->|"name.length > 255"| n15(["15: throw"])
    n14 -->|"name.length <= 255"| n16{"16: Null"}
    n16 -->|"!data.unitCode"| n17(["17: throw"])
    n16 -->|"data.unitCode"| n18{"18: Null"}
    n18 -->|"!isValidUnitCode"| n19(["19: throw"])
    n18 -->|"isValidUnitCode"| n20{"20: Null"}
    n20 -->|"unitCode.length > 50"| n21(["21: throw"])
    n20 -->|"unitCode.length <= 50"| n22{"22: Null"}
    n22 -->|"!isValidUnitType"| n23(["23: throw"])
    n22 -->|"isValidUnitType"| n24{"24: Null"}
    n24 -->|"foundedOn && !isValidDate"| n25(["25: throw"])
    n24 -->|"~(foundedOn && !isValidDate)"| n26{"26: Null"}
    n26 -->|"foundedOn && > today"| n27(["27: throw"])
    n26 -->|"~(foundedOn && > today)"| n28{"28: Null"}
    n28 -->|"email && !isValidEmail"| n29(["29: throw"])
    n28 -->|"~(email && !isValidEmail)"| n30{"30: Null"}
    n30 -->|"phone && !isDigitsOnly"| n31(["31: throw"])
    n30 -->|"~(phone && !isDigitsOnly)"| n32["32: existing = findUnitByCode(data.unitCode)"]
    n32 --> n33{"33: Null"}
    n33 -->|"existing"| n34(["34: throw"])
    n33 -->|"!existing"| n35["35: unit = insertUnit({...data, unitName: name, status})"]
    n35 --> n36["36: insertHistory(unit.id, 'CREATE')"]
    n36 --> n37(["37: return { unit, message }"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {data} | {} |
| 2 | {parent} | {data} |
| 3..8, 10..31, 33, 34 | {} | {} |
| 9 | {name} | {data} |
| 32 | {existing} | {data} |
| 35 | {unit} | {data, name} |
| 36 | {} | {unit} |
| 37 | {} | {unit} |

*Bảng 2 – điều kiện và p-use của các cạnh:*

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (1, 2), (2, 3), (9, 10), (32, 33), (35, 36), (36, 37) | `True` | {} |
| (3, 4) / (3, 5) | `!parent` / `~(!parent)` | {parent} |
| (5, 6) / (5, 7) | `parent.status !== "active"` / `~(parent.status !== "active")` | {parent} |
| (7, 8) / (7, 9) | `parent.isLeaf` / `~parent.isLeaf` | {parent} |
| (10, 11) / (10, 12) | `!name` / `~(!name)` | {name} |
| (12, 13) / (12, 14) | `!isValidUnitName(name)` / `~(!isValidUnitName(name))` | {name} |
| (14, 15) / (14, 16) | `name.length > 255` / `~(name.length > 255)` | {name} |
| (16, 17) / (16, 18) | `!data.unitCode` / `~(!data.unitCode)` | {data} |
| (18, 19) / (18, 20) | `!isValidUnitCode(data.unitCode)` / `~(!isValidUnitCode(data.unitCode))` | {data} |
| (20, 21) / (20, 22) | `data.unitCode.length > 50` / `~(data.unitCode.length > 50)` | {data} |
| (22, 23) / (22, 24) | `!isValidUnitType(data.unitType)` / `~(!isValidUnitType(data.unitType))` | {data} |
| (24, 25) / (24, 26) | `data.foundedOn && !isValidDate(data.foundedOn)` / `~(…)` | {data} |
| (26, 27) / (26, 28) | `data.foundedOn && toIsoDate(data.foundedOn) > db.today()` / `~(…)` | {data} |
| (28, 29) / (28, 30) | `data.email && !isValidEmail(data.email)` / `~(…)` | {data} |
| (30, 31) / (30, 32) | `data.phone && !isDigitsOnly(data.phone)` / `~(…)` | {data} |
| (33, 34) / (33, 35) | `existing` / `~existing` | {existing} |

*Các biến:* hàm có **5 biến** – `data` (1), `parent` (2), `name` (9), `existing` (32), `unit` (35).

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | data | 1 | c-use đỉnh 2 | 1-2 |
| 2 | data | 1 | c-use đỉnh 9 | 1-2-3-5-7-9 |
| 3 | data | 1 | p-use (16,17) / (16,18) | 1-2-3-5-7-9-10-12-14-16-17 / 1-2-3-5-7-9-10-12-14-16-18 |
| 4 | data | 1 | p-use (18,19) / (18,20) | 1-2-3-5-7-9-10-12-14-16-18-19 / 1-2-3-5-7-9-10-12-14-16-18-20 |
| 5 | data | 1 | p-use (20,21) / (20,22) | 1-2-3-5-7-9-10-12-14-16-18-20-21 / 1-2-3-5-7-9-10-12-14-16-18-20-22 |
| 6 | data | 1 | p-use (22,23) / (22,24) | 1-2-3-5-7-9-10-12-14-16-18-20-22-23 / 1-2-3-5-7-9-10-12-14-16-18-20-22-24 |
| 7 | data | 1 | p-use (24,25) / (24,26) | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-25 / 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26 |
| 8 | data | 1 | p-use (26,27) / (26,28) | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27 / 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-28 |
| 9 | data | 1 | p-use (28,29) / (28,30) | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-28-29 / 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-28-30 |
| 10 | data | 1 | p-use (30,31) / (30,32) | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-28-30-31 / 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-28-30-32 |
| 11 | data | 1 | c-use đỉnh 32 | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-28-30-32 |
| 12 | data | 1 | c-use đỉnh 35 | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-28-30-32-33-35 |
| 13 | parent | 2 | p-use (3,4) / (3,5) | 2-3-4 / 2-3-5 |
| 14 | parent | 2 | p-use (5,6) / (5,7) | 2-3-5-6 / 2-3-5-7 |
| 15 | parent | 2 | p-use (7,8) / (7,9) | 2-3-5-7-8 / 2-3-5-7-9 |
| 16 | name | 9 | p-use (10,11) / (10,12) | 9-10-11 / 9-10-12 |
| 17 | name | 9 | p-use (12,13) / (12,14) | 9-10-12-13 / 9-10-12-14 |
| 18 | name | 9 | p-use (14,15) / (14,16) | 9-10-12-14-15 / 9-10-12-14-16 |
| 19 | name | 9 | c-use đỉnh 35 | 9-10-12-14-16-18-20-22-24-26-28-30-32-33-35 |
| 20 | existing | 32 | p-use (33,34) / (33,35) | 32-33-34 / 32-33-35 |
| 21 | unit | 35 | c-use đỉnh 36 | 35-36 |
| 22 | unit | 35 | c-use đỉnh 37 | 35-36-37 |

Không biến nào bị gán lại sau lần gán đầu nên mọi đường đều def-clear; không có bất thường dòng dữ liệu (biến nào cũng được gán trước khi dùng và được dùng sau khi gán). Mỗi điểm quyết định chỉ rẽ ra một lệnh `throw`, nên giữa def và use của mọi cặp chỉ có một đường đơn duy nhất (mỗi cặp có đúng 1 du-path ứng với mỗi cạnh p-use); hàm không có vòng lặp nên mọi đường từ đỉnh 1 tới đỉnh kết thúc đều khả thi.

*Complete-path* (từ đỉnh 1 tới đỉnh kết thúc):
- **P1** = 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-28-30-32-33-35-36-37 (tạo đơn vị thành công)
- **P2** = 1-2-3-4 (đơn vị cha không tồn tại)
- **P3** = 1-2-3-5-6 (đơn vị cha giải thể / sáp nhập)
- **P4** = 1-2-3-5-7-8 (đơn vị cha là đơn vị nút)
- **P5** = 1-2-3-5-7-9-10-11 (Tên trống)
- **P6** = 1-2-3-5-7-9-10-12-13 (Tên có ký tự đặc biệt)
- **P7** = 1-2-3-5-7-9-10-12-14-15 (Tên > 255 ký tự)
- **P8** = 1-2-3-5-7-9-10-12-14-16-17 (Mã trống)
- **P9** = 1-2-3-5-7-9-10-12-14-16-18-19 (Mã sai loại ký tự)
- **P10** = 1-2-3-5-7-9-10-12-14-16-18-20-21 (Mã > 50 ký tự)
- **P11** = 1-2-3-5-7-9-10-12-14-16-18-20-22-23 (chưa chọn loại)
- **P12** = 1-2-3-5-7-9-10-12-14-16-18-20-22-24-25 (Ngày thành lập không hợp lệ)
- **P13** = 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27 (Ngày thành lập sau hôm nay)
- **P14** = 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-28-29 (Email không hợp lệ)
- **P15** = 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-28-30-31 (SĐT có ký tự khác số)
- **P16** = 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-28-30-32-33-34 (Mã đã tồn tại)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `data` | {P1}: `P1` đi qua đường `1-2` (def tại 1 tới c-use đầu tiên tại đỉnh 2). | {P1}: `P1` đi thẳng tới cuối hàm nên phủ đủ 4 `c-use` tại 2, 9, 32, 35. | {P1, P8, P9, P10, P11, P12, P13, P14, P15}: `P8 … P15` lần lượt phủ cạnh Đúng `(16,17), (18,19), (20,21), (22,23), (24,25), (26,27), (28,29), (30,31)`; `P1` phủ cả 8 cạnh Sai. | {P1, P8 … P15}: mỗi cặp `def–use` của `data` chỉ có 1 `du-path` duy nhất, nên tập All-p-uses (cùng `P1` cho các c-use) đã phủ đủ 20 du-path. |
| `parent` | {P1}: `P1` đi qua `2-3-5-7-9`. | không áp dụng – `parent` chỉ dùng trong điều kiện (không có `c-use`). | {P1, P2, P3, P4}: `P2` phủ `(3,4)`, `P3` phủ `(5,6)`, `P4` phủ `(7,8)`; `P1` phủ `(3,5)`, `(5,7)`, `(7,9)`. | {P1, P2, P3, P4}: có đúng 6 du-path đơn, mỗi đường nằm trọn trên một trong 4 đường. |
| `name` | {P1}: `P1` đi qua `9-10-12-14-16`. | {P1}: `P1` tới đỉnh `c-use` duy nhất là 35. | {P1, P5, P6, P7}: `P5` phủ `(10,11)`, `P6` phủ `(12,13)`, `P7` phủ `(14,15)`; `P1` phủ `(10,12)`, `(12,14)`, `(14,16)`. | {P1, P5, P6, P7}: 7 du-path của `name` (6 tới p-use, 1 tới c-use 35) đều nằm trên 4 đường này. |
| `existing` | {P1}: `P1` đi qua `32-33-35`. | không áp dụng – chỉ kiểm tra ở `if` (không có `c-use`). | {P1, P16}: `P1` phủ `(33,35)` (`~existing`), `P16` phủ `(33,34)` (`existing`). | {P1, P16}: có đúng 2 du-path đơn `32-33-34` và `32-33-35`. |
| `unit` | {P1}: `P1` đi qua `35-36`. | {P1}: `P1` đi qua cả 2 đỉnh `c-use` 36 và 37. | không áp dụng – `unit` không xuất hiện trong điều kiện rẽ nhánh. | {P1}: 2 du-path `35-36` và `35-36-37` đều nằm trên `P1`. |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:* lấy hội điều kiện các cạnh dọc theo từng đường `P1 … P16`, rút gọn sang dạng khẳng định (`~(a && !b)` ≡ `!a || b`) rồi đối chiếu dữ liệu mẫu để chọn nghiệm. Ký hiệu `Q` = `parent && parent.status === "active" && !parent.isLeaf && name && isValidUnitName(name) && name.length <= 255` (đơn vị cha và Tên hợp lệ), `R` = `Q && data.unitCode && isValidUnitCode(data.unitCode) && data.unitCode.length <= 50 && isValidUnitType(data.unitType)` (thêm Mã, Loại hợp lệ).

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `R && (!foundedOn \|\| isValidDate(foundedOn)) && (!foundedOn \|\| toIsoDate(foundedOn) <= today) && (!email \|\| isValidEmail(email)) && (!phone \|\| isDigitsOnly(phone)) && !existing` | `D`, `unitName` = `"  Q  "`, `unitCode` = `"TT-DAO-TAO-QUOC-TE-HN-008"` |
| P2 | `!parent` | `D`, `parentId` = `"u-khong-ton-tai"` |
| P3 | `parent && parent.status !== "active"` | `D`, `parentId` = `u-tth` |
| P4 | `parent && parent.status === "active" && parent.isLeaf` | `D`, `parentId` = `u-ptn-pm` |
| P5 | `parent && status === "active" && !isLeaf && !name` | `D`, `unitName` = `""`, `unitCode` = `"kt 01"` |
| P6 | `… && name && !isValidUnitName(name)` | `D`, `unitName` = `"Khoa Kinh tế @HN"` |
| P7 | `… && isValidUnitName(name) && name.length > 255` | `D`, `unitName` = `B×256` |
| P8 | `Q && !data.unitCode` | `D`, `unitCode` = `""` |
| P9 | `Q && data.unitCode && !isValidUnitCode(data.unitCode)` | `D`, `unitCode` = `"kt 01"` |
| P10 | `Q && data.unitCode && isValidUnitCode(data.unitCode) && data.unitCode.length > 50` | `D`, `unitCode` = `M×51` |
| P11 | `Q && … && data.unitCode.length <= 50 && !isValidUnitType(data.unitType)` | `D`, `unitType` = `""` |
| P12 | `R && foundedOn && !isValidDate(foundedOn)` | `D`, `foundedOn` = `"31/02/2020"` |
| P13 | `R && foundedOn && isValidDate(foundedOn) && toIsoDate(foundedOn) > today` | `D`, `foundedOn` = `"26/10/2026"` |
| P14 | `R && (ngày hợp lệ) && email && !isValidEmail(email)` | `D`, `email` = `"luat.tlu.edu.vn"` |
| P15 | `R && (ngày, email hợp lệ) && phone && !isDigitsOnly(phone)` | `D`, `phone` = `"0243-852202"` |
| P16 | `R && (ngày, email, SĐT hợp lệ) && existing` | `D`, `unitCode` = `"CNTT"` |

| Mã ca | Đường đi | Đầu vào chính | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
|---|---|---|---|---|---|
| DF1 | P1 | `D`, `unitName` = `"  Q  "`, `unitCode` = `"TT-DAO-TAO-QUOC-TE-HN-008"` | "Thêm mới đơn vị thành công"; lưu `unitName = "Q"` | Đúng như mong đợi | All-defs cả 5 biến; All-c-uses `data`, `name`, `unit`; p-use cạnh Sai của mọi điểm quyết định |
| DF2 | P2 | `parentId` = `"u-khong-ton-tai"` | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi | p-use (3,4) của `parent` |
| DF3 | P3 | `parentId` = `u-tth` | Lỗi "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập." | Đúng như mong đợi | p-use (5,6) của `parent` |
| DF4 | P4 | `parentId` = `u-ptn-pm` | Lỗi "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." | Đúng như mong đợi | All-p-uses còn lại của `parent` (7,8) |
| DF5 | P5 | `unitName` = `""`, `unitCode` = `"kt 01"` | Lỗi "Tên đơn vị không được để trống" | Đúng như mong đợi | p-use (10,11) của `name` |
| DF6 | P6 | `unitName` = `"Khoa Kinh tế @HN"` | Lỗi "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng" | Đúng như mong đợi | p-use (12,13) của `name` |
| DF7 | P7 | `unitName` = `B×256` | Lỗi "Tên đơn vị không được vượt quá 255 ký tự" | Đúng như mong đợi | All-p-uses còn lại của `name` (14,15) |
| DF8 | P8 | `unitCode` = `""` | Lỗi "Mã đơn vị không được để trống" | Đúng như mong đợi | p-use (16,17) của `data` |
| DF9 | P9 | `unitCode` = `"kt 01"` | Lỗi "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -" | Đúng như mong đợi | p-use (18,19) của `data` |
| DF10 | P10 | `unitCode` = `M×51` | Lỗi "Mã đơn vị không được vượt quá 50 ký tự" | Đúng như mong đợi | p-use (20,21) của `data` |
| DF11 | P11 | `unitType` = `""` | Lỗi "Vui lòng chọn loại đơn vị" | Đúng như mong đợi | p-use (22,23) của `data` |
| DF12 | P12 | `foundedOn` = `"31/02/2020"` | Lỗi "Ngày thành lập không hợp lệ" | Đúng như mong đợi | p-use (24,25) của `data` |
| DF13 | P13 | `foundedOn` = `"26/10/2026"` | Lỗi "Ngày thành lập không được sau ngày hiện tại" | Đúng như mong đợi | p-use (26,27) của `data` |
| DF14 | P14 | `email` = `"luat.tlu.edu.vn"` | Lỗi "Email không hợp lệ" | Đúng như mong đợi | p-use (28,29) của `data` |
| DF15 | P15 | `phone` = `"0243-852202"` | Lỗi "Số điện thoại chỉ được nhập số" | Đúng như mong đợi | All-p-uses còn lại của `data` (30,31) |
| DF16 | P16 | `unitCode` = `"CNTT"` | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Đúng như mong đợi | All-p-uses còn lại của `existing` (33,34) |

*Kết luận dòng dữ liệu:* bộ 16 ca **{DF1 … DF16}** (trùng `Tc1 … Tc16`) đạt **All-du-paths** cho cả 5 biến `data`, `parent`, `name`, `existing`, `unit`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs. Ca `Tc17` của C3 đi cùng đường `P1` trên đồ thị dòng dữ liệu (điều kiện `&&` là một đỉnh) nên không sinh cặp def–use mới.

---

#### Kiểm thử đơn vị

*Đơn vị kiểm thử (mã đầy đủ theo đặc tả, không phải backend HRMS):* `createOrgUnit()` (UC 1.8), `dissolveOrgUnit()` (UC 1.10), `mergeOrgUnit()` (UC 1.12). Lớp truy cập CSDL được thay bằng stub.

Mã của 3 hàm được **chép nguyên văn từ mục a) của phần kiểm thử hộp trắng** (cùng đánh số câu lệnh). Các hàm xử lý thuần trong `src/org-units/helpers.ts` (`isValidUnitName`, `isValidUnitCode`, `isValidUnitType`, `isValidDate`, `toIsoDate`, `isValidEmail`, `isDigitsOnly`, `isValidDecisionNo`, `isValidReason`, `isMergeReason`) dùng bản cài đặt thật theo đặc tả; theo quy ước hộp trắng, mỗi lời gọi chỉ là một câu lệnh và thân các hàm này nằm ngoài đơn vị.

Cách dẫn ra bộ test: **mỗi đường đi `Tc` / `DF` ở phần hộp trắng ứng với đúng một test** (cho biết test phải đi nhánh nào), còn **dữ liệu đầu vào và kết quả mong đợi lấy từ bảng ca kiểm thử hộp đen** (cột *Dữ liệu kiểm thử* và *Kết quả mong đợi*). Hàm có vòng lặp được cài thêm 7 test số lần lặp bằng `test.each`. Mỗi test ghi chú `// Tc… – Dữ liệu: TC_…` để đối chiếu.

*Phần dùng chung của tệp kiểm thử:*

```ts
import { beforeEach, describe, expect, test, vi } from "vitest";
import { db } from "../src/org-units/db";
import { createOrgUnit, dissolveOrgUnit, mergeOrgUnit } from "../src/org-units/org-units.service";

// Stub cho lớp DataAccess: mọi hàm db.xxx() thành vi.fn(), mỗi ca tự quy định giá trị trả về.
vi.mock("../src/org-units/db");

beforeEach(() => {
  vi.resetAllMocks();
});
```

- Dữ liệu mẫu (đơn vị, bộ dữ liệu chuẩn `D`…) khai báo **trong** khối `describe` của từng UC, khớp với "Dữ liệu chung" của bảng ca kiểm thử hộp đen UC tương ứng, nên ba khối không phụ thuộc nhau.
- `beforeEach(() => vi.resetAllMocks())` xóa trạng thái stub trước mỗi test để các test độc lập.

*Đơn vị kiểm thử (mã đầy đủ theo đặc tả, không phải backend HRMS):* hàm `createOrgUnit(data)`; mã kiểm thử nằm trong khối `describe("createOrgUnit …")`. Lớp CSDL `db` (`findUnit`, `findUnitByCode`, `insertUnit`, `insertHistory`, `today`) được thay bằng stub; các hàm xử lý thuần `isValidUnitName`, `isValidUnitCode`, `isValidUnitType`, `isValidDate`, `toIsoDate`, `isValidEmail`, `isDigitsOnly` dùng bản cài đặt thật theo đặc tả (theo quy ước hộp trắng, mỗi lời gọi là một câu lệnh, thân hàm nằm ngoài đơn vị).

**a) Mã nguồn đơn vị cần kiểm thử** (chép từ mục a) phần hộp trắng UC 1.8, cùng 36 câu lệnh và đánh số; chỉ thêm `export` và khai báo kiểu)

```ts
export async function createOrgUnit(data: any) {
  const parent = await db.findUnit(data.parentId);                       // 1
  if (!parent)                                                           // 2
    throw new Error("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động"); // 3
  if (parent.status !== "active")                                        // 4
    throw new Error("Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập."); // 5
  if (parent.isLeaf)                                                     // 6
    throw new Error("Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con."); // 7
  const name = data.unitName.trim();                                     // 8
  if (!name)                                                             // 9
    throw new Error("Tên đơn vị không được để trống");                   // 10
  if (!isValidUnitName(name))                                            // 11
    throw new Error("Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng"); // 12
  if (name.length > 255)                                                 // 13
    throw new Error("Tên đơn vị không được vượt quá 255 ký tự");         // 14
  if (!data.unitCode)                                                    // 15
    throw new Error("Mã đơn vị không được để trống");                    // 16
  if (!isValidUnitCode(data.unitCode))                                   // 17
    throw new Error("Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -");    // 18
  if (data.unitCode.length > 50)                                         // 19
    throw new Error("Mã đơn vị không được vượt quá 50 ký tự");           // 20
  if (!isValidUnitType(data.unitType))                                   // 21
    throw new Error("Vui lòng chọn loại đơn vị");                        // 22
  if (data.foundedOn && !isValidDate(data.foundedOn))                    // 23
    throw new Error("Ngày thành lập không hợp lệ");                      // 24
  if (data.foundedOn && toIsoDate(data.foundedOn) > db.today())          // 25
    throw new Error("Ngày thành lập không được sau ngày hiện tại");      // 26
  if (data.email && !isValidEmail(data.email))                           // 27
    throw new Error("Email không hợp lệ");                               // 28
  if (data.phone && !isDigitsOnly(data.phone))                           // 29
    throw new Error("Số điện thoại chỉ được nhập số");                   // 30
  const existing = await db.findUnitByCode(data.unitCode);               // 31
  if (existing)                                                          // 32
    throw new Error("Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.");     // 33
  const unit = await db.insertUnit({ ...data, unitName: name, status: "active" }); // 34
  await db.insertHistory(unit.id, "CREATE");                             // 35
  return { unit, message: "Thêm mới đơn vị thành công" };                // 36
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm tham số `data` (`parentId`, `unitName`, `unitCode`, `unitType`, `foundedOn`, `email`, `phone`, `isLeaf`) và **giá trị do stub trả về** ở câu 1 (`db.findUnit`), 25 (`db.today`), 31 (`db.findUnitByCode`) và 34 (`db.insertUnit`). Hàm `givenOrgData()` dựng "CSDL giả" theo *Dữ liệu chung* của hộp đen UC 1.8: Trường Đại học Thủy Lợi (`u-tlu`, `active`), Khoa CNTT (`u-cntt`, mã `CNTT`, `active`), Trung tâm Tin học (`u-tth`, mã `TTTH`, `dissolved`), Phòng Quản trị (`u-pqt`, `merged`), Phòng thí nghiệm Phần mềm (`u-ptn-pm`, `active`, `isLeaf: true`); hôm nay `db.today()` = `"2026-10-25"`; `insertUnit` trả về bản ghi đã nhận kèm `id: "u-new"`.

*Đầu ra của đơn vị* là giá trị `return` ở câu 36 hoặc lỗi `throw` ở 15 câu `3, 5, 7, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 33`. Ngoài ra còn kiểm tra **tác dụng phụ**: hai lời gọi ghi ở câu 34, 35 (`insertUnit`, `insertHistory`) có xảy ra hay không và nhận tham số gì.

| Điểm quyết định | Đầu vào làm điều kiện Đúng (tham số + stub) | Đầu ra khi Đúng | Ca Đúng | Ca Sai |
| :--- | :--- | :--- | :--- | :--- |
| 2 `!parent` | `parentId` = `u-khong-ton-tai` ⇒ stub `findUnit` → `undefined` | Câu 3: "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | UT_02 | UT_01 |
| 4 `parent.status !== "active"` | `parentId` = `u-tth` ⇒ đơn vị `dissolved` | Câu 5: "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập." | UT_03 | UT_01 |
| 6 `parent.isLeaf` | `parentId` = `u-ptn-pm` ⇒ đơn vị `isLeaf: true` | Câu 7: "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." | UT_04 | UT_01 |
| 9 `!name` | `unitName` = `""` (kèm `unitCode` = `"kt 01"`) | Câu 10: "Tên đơn vị không được để trống"; chưa tra mã trùng | UT_05 | UT_01 |
| 11 `!isValidUnitName(name)` | `unitName` = `"Khoa Kinh tế @HN"` | Câu 12: "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng" | UT_06 | UT_01 |
| 13 `name.length > 255` | `unitName` = `B×256` | Câu 14: "Tên đơn vị không được vượt quá 255 ký tự" | UT_07 | UT_01 |
| 15 `!data.unitCode` | `unitCode` = `""` | Câu 16: "Mã đơn vị không được để trống" | UT_08 | UT_01 |
| 17 `!isValidUnitCode(…)` | `unitCode` = `"kt 01"` | Câu 18: "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -" | UT_09 | UT_01 |
| 19 `data.unitCode.length > 50` | `unitCode` = `M×51` | Câu 20: "Mã đơn vị không được vượt quá 50 ký tự" | UT_10 | UT_01 |
| 21 `!isValidUnitType(…)` | `unitType` = `""` | Câu 22: "Vui lòng chọn loại đơn vị" | UT_11 | UT_01 |
| 23 `foundedOn && !isValidDate(…)` | `foundedOn` = `"31/02/2020"` | Câu 24: "Ngày thành lập không hợp lệ" | UT_12 | UT_01, UT_17 |
| 25 `foundedOn && toIsoDate(…) > db.today()` | `foundedOn` = `"26/10/2026"`, stub `today` → `"2026-10-25"` | Câu 26: "Ngày thành lập không được sau ngày hiện tại" | UT_13 | UT_01, UT_17 |
| 27 `email && !isValidEmail(…)` | `email` = `"luat.tlu.edu.vn"` | Câu 28: "Email không hợp lệ" | UT_14 | UT_01, UT_17 |
| 29 `phone && !isDigitsOnly(…)` | `phone` = `"0243-852202"` | Câu 30: "Số điện thoại chỉ được nhập số" | UT_15 | UT_01, UT_17 |
| 32 `existing` | `unitCode` = `"CNTT"` ⇒ stub `findUnitByCode` → Khoa CNTT | Câu 33: "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | UT_16 | UT_01, UT_17 |

Ở bốn điểm `&&` (23, 25, 27, 29), UT_01 cho Sai vì điều kiện con thứ hai Sai (trường có nhập và hợp lệ), còn UT_17 cho Sai vì điều kiện con thứ nhất Sai (trường để trống) – đúng hai cách của C3.

Bộ 17 test đi đúng 17 đường đi của hộp trắng: **UT_UC1.8_k đi đường Tck** (k = 1…17); UT_UC1.8_01…16 cũng là DF1–DF16 của kiểm thử dòng dữ liệu. Vì vậy bộ test giữ được **C1 = C2 = C3 = 100%** và **All-du-paths** đã chứng minh ở phần hộp trắng.

*Dữ liệu kiểm thử lấy từ đâu:*
- **Từ hộp đen (16/17 ca):** mỗi ca lấy đúng giá trị bị thay ở cột *Dữ liệu kiểm thử* của một ca hộp đen đi đúng đường Tc tương ứng; các trường còn lại giữ *Dữ liệu chuẩn* (`STD`: đơn vị cha `Trường Đại học Thủy Lợi`, Tên `Khoa Kinh tế`, Mã `KT`, Loại `Khoa`, Ngày thành lập `01/09/2000`, Email `kt@tlu.edu.vn`, SĐT `0243852201`, Đơn vị nút: Không). Thông báo lỗi mong đợi chép nguyên văn cột *Kết quả mong đợi* của ca đó. UT_05 dùng TC_UC1.8_37 (sai cả Tên và Mã) để kiểm tra `RB2`: chỉ báo trường sai đầu tiên.
- **Bổ sung từ hộp trắng (1 ca):** UT_UC1.8_02 (đơn vị cha không tồn tại) chỉ xảy ra khi gọi API trực tiếp – trên giao diện người dùng luôn chọn đơn vị có trên cây – nên không có ca hộp đen.
- Các ca hộp đen khác chỉ đi lại nhánh đã có test nên không viết thêm: TC_UC1.8_02 (sáp nhập) cùng nhánh UT_03; TC_UC1.8_04, 29 (Tên trống / chỉ khoảng trắng) cùng nhánh UT_05; TC_UC1.8_31 (mã `TTTH` của đơn vị đã giải thể) cùng nhánh UT_16; TC_UC1.8_32, 33 cùng nhánh UT_12; TC_UC1.8_35, 36 cùng nhánh UT_14; TC_UC1.8_17–27 và 34 (các giá trị biên, danh nghĩa, đặc biệt hợp lệ) cùng nhánh UT_01. Riêng TC_UC1.8_16 (chọn "Hủy" ở hộp xác nhận, `RB4`) xử lý trên giao diện trước khi gọi hàm nên không có ca đơn vị.

**c) Bảng ca kiểm thử**

Ngoài đầu ra ghi trong bảng, mọi ca lỗi còn khẳng định **không ghi CSDL** (`insertUnit`, `insertHistory` không được gọi – `expectNoUnitSaved()`).

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (khác dữ liệu chuẩn) | Giá trị stub quyết định nhánh | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.8_01 | Tc1 / DF1 | TC_UC1.8_30 | `unitName` = `"  Q  "`, `unitCode` = `"TT-DAO-TAO-QUOC-TE-HN-008"` | `findUnit("u-tlu")` → Trường (`active`, không nút); `today` → `"2026-10-25"`; `findUnitByCode` → `undefined`; `insertUnit` → bản ghi + `id: "u-new"` | `message` = "Thêm mới đơn vị thành công"; `insertUnit` nhận `unitName = "Q"`, `status = "active"`; gọi `insertHistory("u-new", "CREATE")` | Đạt |
| UT_UC1.8_02 | Tc2 / DF2 | – (bổ sung từ hộp trắng) | `parentId` = `"u-khong-ton-tai"` | `findUnit` → `undefined` | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đạt |
| UT_UC1.8_03 | Tc3 / DF3 | TC_UC1.8_01 | `parentId` = `u-tth` (Trung tâm Tin học) | `findUnit` → đơn vị `dissolved` | Lỗi "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập." | Đạt |
| UT_UC1.8_04 | Tc4 / DF4 | TC_UC1.8_03 | `parentId` = `u-ptn-pm` (Phòng thí nghiệm Phần mềm) | `findUnit` → đơn vị `isLeaf: true` | Lỗi "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." | Đạt |
| UT_UC1.8_05 | Tc5 / DF5 | TC_UC1.8_37 | `unitName` = `""`, `unitCode` = `"kt 01"` | – (dừng trước khi tra mã) | Chỉ lỗi "Tên đơn vị không được để trống"; `findUnitByCode` không được gọi | Đạt |
| UT_UC1.8_06 | Tc6 / DF6 | TC_UC1.8_05 | `unitName` = `"Khoa Kinh tế @HN"` | – | Lỗi "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng" | Đạt |
| UT_UC1.8_07 | Tc7 / DF7 | TC_UC1.8_06 | `unitName` = `B×256` | – | Lỗi "Tên đơn vị không được vượt quá 255 ký tự" | Đạt |
| UT_UC1.8_08 | Tc8 / DF8 | TC_UC1.8_07 | `unitCode` = `""` | – | Lỗi "Mã đơn vị không được để trống" | Đạt |
| UT_UC1.8_09 | Tc9 / DF9 | TC_UC1.8_08 | `unitCode` = `"kt 01"` | – | Lỗi "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -" | Đạt |
| UT_UC1.8_10 | Tc10 / DF10 | TC_UC1.8_09 | `unitCode` = `M×51` | – | Lỗi "Mã đơn vị không được vượt quá 50 ký tự" | Đạt |
| UT_UC1.8_11 | Tc11 / DF11 | TC_UC1.8_10 | `unitType` = `""` | – | Lỗi "Vui lòng chọn loại đơn vị" | Đạt |
| UT_UC1.8_12 | Tc12 / DF12 | TC_UC1.8_11 | `foundedOn` = `"31/02/2020"` | – | Lỗi "Ngày thành lập không hợp lệ" | Đạt |
| UT_UC1.8_13 | Tc13 / DF13 | TC_UC1.8_12 | `foundedOn` = `"26/10/2026"` | `today` → `"2026-10-25"` | Lỗi "Ngày thành lập không được sau ngày hiện tại" | Đạt |
| UT_UC1.8_14 | Tc14 / DF14 | TC_UC1.8_13 | `email` = `"luat.tlu.edu.vn"` | `today` → `"2026-10-25"` | Lỗi "Email không hợp lệ" | Đạt |
| UT_UC1.8_15 | Tc15 / DF15 | TC_UC1.8_14 | `phone` = `"0243-852202"` | `today` → `"2026-10-25"` | Lỗi "Số điện thoại chỉ được nhập số" | Đạt |
| UT_UC1.8_16 | Tc16 / DF16 | TC_UC1.8_15 | `unitCode` = `"CNTT"` | `findUnitByCode("CNTT")` → Khoa CNTT | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; `findUnitByCode` nhận `"CNTT"` | Đạt |
| UT_UC1.8_17 | Tc17 (C3) | TC_UC1.8_28 | `parentId` = `u-cntt`, `unitName` = `"Phòng thí nghiệm Mạng"`, `unitCode` = `"PTN-MANG"`, `unitType` = `"Phòng thí nghiệm"`, `foundedOn` = `email` = `phone` = `""`, `isLeaf` = `true` | `findUnit("u-cntt")` → Khoa CNTT (`active`, không nút); `findUnitByCode` → `undefined` | `message` = "Thêm mới đơn vị thành công"; đơn vị thuộc `u-cntt`, `isLeaf = true`, `status = "active"`; gọi `insertHistory("u-new", "CREATE")` | Đạt |

**d) Mã kiểm thử**

Khối `describe` tự chứa dữ liệu mẫu (`UNITS`, `STD`) nên không phụ thuộc các hằng dùng chung của UC 1.10, 1.12; phần đầu tệp chỉ cần `import { createOrgUnit } …`, `import { db } …`, `vi.mock(…db)` và `beforeEach(() => vi.resetAllMocks())` như phần dùng chung.

```ts
describe("createOrgUnit – UC 1.8 Tạo mới đơn vị tổ chức nhân sự", () => {
  // "Dữ liệu chung" của bảng ca kiểm thử hộp đen UC 1.8 (CSDL có sẵn)
  const UNITS = [
    { id: "u-tlu", unitCode: "TLU", status: "active", isLeaf: false }, // Trường Đại học Thủy Lợi
    { id: "u-cntt", unitCode: "CNTT", status: "active", isLeaf: false }, // Khoa CNTT
    { id: "u-tth", unitCode: "TTTH", status: "dissolved", isLeaf: false }, // Trung tâm Tin học (Giải thể)
    { id: "u-pqt", unitCode: "PQT", status: "merged", isLeaf: false }, // Phòng Quản trị (Sáp nhập)
    { id: "u-ptn-pm", unitCode: "PTN-PM", status: "active", isLeaf: true }, // Phòng thí nghiệm Phần mềm (đơn vị nút)
  ];
  const TODAY = "2026-10-25"; // hôm nay 25/10/2026 của hộp đen
  // Dữ liệu chuẩn của hộp đen UC 1.8
  const STD = {
    parentId: "u-tlu",
    unitName: "Khoa Kinh tế",
    unitCode: "KT",
    unitType: "Khoa",
    foundedOn: "01/09/2000",
    email: "kt@tlu.edu.vn",
    phone: "0243852201",
    isLeaf: false,
  };
  const B = (n: number) => "B".repeat(n); // ký hiệu B×n
  const M = (n: number) => "M".repeat(n); // ký hiệu M×n

  function givenOrgData() {
    vi.mocked(db.today).mockReturnValue(TODAY);
    vi.mocked(db.findUnit).mockImplementation(async (id) => UNITS.find((u) => u.id === id));
    vi.mocked(db.findUnitByCode).mockImplementation(async (code) => UNITS.find((u) => u.unitCode === code));
    vi.mocked(db.insertUnit).mockImplementation(async (d) => ({ id: "u-new", ...d }));
  }

  function expectNoUnitSaved() {
    expect(db.insertUnit).not.toHaveBeenCalled();
    expect(db.insertHistory).not.toHaveBeenCalled();
  }

  async function expectRejected(data: any, message: string) {
    await expect(createOrgUnit(data)).rejects.toThrow(message);
    expectNoUnitSaved();
  }

  test("UT_UC1.8_01 Test_CreateOrgUnit_DuLieuHopLeTenCoKhoangTrang_TaoThanhCong", async () => {
    // Tc1 – Dữ liệu: TC_UC1.8_30
    givenOrgData();
    const res = await createOrgUnit({ ...STD, unitName: "  Q  ", unitCode: "TT-DAO-TAO-QUOC-TE-HN-008" });
    expect(res.message).toBe("Thêm mới đơn vị thành công");
    expect(res.unit).toMatchObject({ id: "u-new", parentId: "u-tlu", unitName: "Q", status: "active" });
    expect(db.insertUnit).toHaveBeenCalledWith({
      ...STD, unitName: "Q", unitCode: "TT-DAO-TAO-QUOC-TE-HN-008", status: "active",
    });
    expect(db.insertHistory).toHaveBeenCalledWith("u-new", "CREATE");
  });

  test("UT_UC1.8_02 Test_CreateOrgUnit_DonViChaKhongTonTai_BaoLoi", async () => {
    // Tc2 – Dữ liệu bổ sung từ hộp trắng (chỉ xảy ra khi gọi API trực tiếp, RB6)
    givenOrgData();
    await expectRejected({ ...STD, parentId: "u-khong-ton-tai" }, "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động");
  });

  test("UT_UC1.8_03 Test_CreateOrgUnit_DonViChaDaGiaiThe_BaoLoi", async () => {
    // Tc3 – Dữ liệu: TC_UC1.8_01
    givenOrgData();
    await expectRejected({ ...STD, parentId: "u-tth" }, "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập.");
  });

  test("UT_UC1.8_04 Test_CreateOrgUnit_DonViChaLaDonViNut_BaoLoi", async () => {
    // Tc4 – Dữ liệu: TC_UC1.8_03
    givenOrgData();
    await expectRejected({ ...STD, parentId: "u-ptn-pm" }, "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con.");
  });

  test("UT_UC1.8_05 Test_CreateOrgUnit_TenTrongVaMaSai_ChiBaoLoiTen", async () => {
    // Tc5 – Dữ liệu: TC_UC1.8_37 (RB2: chỉ báo trường sai đầu tiên)
    givenOrgData();
    await expectRejected({ ...STD, unitName: "", unitCode: "kt 01" }, "Tên đơn vị không được để trống");
    expect(db.findUnitByCode).not.toHaveBeenCalled();
  });

  test("UT_UC1.8_06 Test_CreateOrgUnit_TenCoKyTuDacBiet_BaoLoi", async () => {
    // Tc6 – Dữ liệu: TC_UC1.8_05
    givenOrgData();
    await expectRejected({ ...STD, unitName: "Khoa Kinh tế @HN" }, "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng");
  });

  test("UT_UC1.8_07 Test_CreateOrgUnit_TenDai256KyTu_BaoLoi", async () => {
    // Tc7 – Dữ liệu: TC_UC1.8_06
    givenOrgData();
    await expectRejected({ ...STD, unitName: B(256) }, "Tên đơn vị không được vượt quá 255 ký tự");
  });

  test("UT_UC1.8_08 Test_CreateOrgUnit_MaTrong_BaoLoi", async () => {
    // Tc8 – Dữ liệu: TC_UC1.8_07
    givenOrgData();
    await expectRejected({ ...STD, unitCode: "" }, "Mã đơn vị không được để trống");
  });

  test("UT_UC1.8_09 Test_CreateOrgUnit_MaCoChuThuongKhoangTrang_BaoLoi", async () => {
    // Tc9 – Dữ liệu: TC_UC1.8_08
    givenOrgData();
    await expectRejected({ ...STD, unitCode: "kt 01" }, "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -");
  });

  test("UT_UC1.8_10 Test_CreateOrgUnit_MaDai51KyTu_BaoLoi", async () => {
    // Tc10 – Dữ liệu: TC_UC1.8_09
    givenOrgData();
    await expectRejected({ ...STD, unitCode: M(51) }, "Mã đơn vị không được vượt quá 50 ký tự");
  });

  test("UT_UC1.8_11 Test_CreateOrgUnit_ChuaChonLoai_BaoLoi", async () => {
    // Tc11 – Dữ liệu: TC_UC1.8_10
    givenOrgData();
    await expectRejected({ ...STD, unitType: "" }, "Vui lòng chọn loại đơn vị");
  });

  test("UT_UC1.8_12 Test_CreateOrgUnit_NgayThanhLapKhongCoThat_BaoLoi", async () => {
    // Tc12 – Dữ liệu: TC_UC1.8_11
    givenOrgData();
    await expectRejected({ ...STD, foundedOn: "31/02/2020" }, "Ngày thành lập không hợp lệ");
  });

  test("UT_UC1.8_13 Test_CreateOrgUnit_NgayThanhLapSauHomNay_BaoLoi", async () => {
    // Tc13 – Dữ liệu: TC_UC1.8_12 (hôm nay 25/10/2026)
    givenOrgData();
    await expectRejected({ ...STD, foundedOn: "26/10/2026" }, "Ngày thành lập không được sau ngày hiện tại");
  });

  test("UT_UC1.8_14 Test_CreateOrgUnit_EmailThieuAcong_BaoLoi", async () => {
    // Tc14 – Dữ liệu: TC_UC1.8_13
    givenOrgData();
    await expectRejected({ ...STD, email: "luat.tlu.edu.vn" }, "Email không hợp lệ");
  });

  test("UT_UC1.8_15 Test_CreateOrgUnit_SoDienThoaiCoDauGach_BaoLoi", async () => {
    // Tc15 – Dữ liệu: TC_UC1.8_14
    givenOrgData();
    await expectRejected({ ...STD, phone: "0243-852202" }, "Số điện thoại chỉ được nhập số");
  });

  test("UT_UC1.8_16 Test_CreateOrgUnit_MaDaTonTai_BaoLoi", async () => {
    // Tc16 – Dữ liệu: TC_UC1.8_15
    givenOrgData();
    await expectRejected({ ...STD, unitCode: "CNTT" }, "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.");
    expect(db.findUnitByCode).toHaveBeenCalledWith("CNTT");
  });

  test("UT_UC1.8_17 Test_CreateOrgUnit_ChiNhapTruongBatBuocDonViNut_TaoThanhCong", async () => {
    // Tc17 – Dữ liệu: TC_UC1.8_28 (bổ sung cho C3: các trường không bắt buộc để trống)
    givenOrgData();
    const data = {
      parentId: "u-cntt", unitName: "Phòng thí nghiệm Mạng", unitCode: "PTN-MANG", unitType: "Phòng thí nghiệm",
      foundedOn: "", email: "", phone: "", isLeaf: true,
    };
    const res = await createOrgUnit(data);
    expect(res.message).toBe("Thêm mới đơn vị thành công");
    expect(res.unit).toMatchObject({ parentId: "u-cntt", isLeaf: true, status: "active" });
    expect(db.insertUnit).toHaveBeenCalledWith({ ...data, status: "active" });
    expect(db.insertHistory).toHaveBeenCalledWith("u-new", "CREATE");
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenOrgData()` cài 4 stub (`today`, `findUnit`, `findUnitByCode`, `insertUnit`) theo "CSDL giả" ở mục b; `findUnit` và `findUnitByCode` tra trong `UNITS` nên đơn vị cha và mã trùng được quyết định bởi chính dữ liệu đầu vào. `STD` là *Dữ liệu chuẩn* của hộp đen; mỗi ca chỉ ghi đè trường ở cột *Đầu vào*, ví dụ `{ ...STD, unitCode: "CNTT" }`. `B(n)`, `M(n)` sinh chuỗi biên `B×n`, `M×n`.
- **Act** (thực hiện) ← cột *Đầu vào*: gọi `createOrgUnit(...)` một lần với bộ dữ liệu của ca.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*:
  - Ca lỗi dùng `expectRejected(data, "<thông báo>")`: `await expect(...).rejects.toThrow(...)` với thông báo chép đúng cột *Kết quả mong đợi* của ca hộp đen, rồi `expectNoUnitSaved()` khẳng định `insertUnit`, `insertHistory` không được gọi.
  - Ca thành công (UT_01, UT_17) kiểm tra `message`, thuộc tính của bản ghi trả về bằng `toMatchObject(...)` và tham số của lời gọi ghi bằng `toHaveBeenCalledWith(...)`: UT_01 xác nhận câu 8 đã bỏ khoảng trắng (`unitName = "Q"`) và câu 34 gán `status = "active"` (`RB5`); UT_17 xác nhận `isLeaf = true` được lưu (`X8`) và các trường không bắt buộc để trống vẫn được chấp nhận; cả hai kiểm tra lịch sử `insertHistory("u-new", "CREATE")`.
  - UT_05 kiểm tra thêm `findUnitByCode` **không** được gọi (`RB2` dừng ở Tên, `RB3` chưa chạy); UT_16 kiểm tra `findUnitByCode` nhận đúng mã `"CNTT"`.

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

#### Kiểm thử hộp đen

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

#### Kiểm thử hộp trắng

*Hàm được phân tích (mã đầy đủ theo đặc tả UC 1.10):* `dissolveOrgUnit(id, body)` – kiểm tra đơn vị cần giải thể (`RB1`, `RB7`), lần lượt các trường `X2 → X3 → X4 → X5 → X6` rồi phương án đơn vị con `X7, X8` (`RB3`, `RB4`), nhân sự giữ chức vụ quản lý (`RB5`), sau đó giải thể đơn vị (và đơn vị con nếu chọn Tùy chọn A), cập nhật nhân sự, chuyển đơn vị con (Tùy chọn B) và ghi lịch sử trong cùng một lần lưu (`RB8`). Điểm cuối API tham chiếu: `POST /api/org-units/:id/dissolve`

*Tiền đề của hàm:* dùng bộ D của bảng ca kiểm thử hộp đen làm giá trị nền: Ngày hiệu lực `14/02/2026`, Số quyết định `1250/QĐ-ĐHTL-TCCB-GT-2026` (25 ký tự), Ngày quyết định `16/01/2026`, File `QD_1250_GiaiThe.pdf`, Lý do `Giải thể`. Trạng thái, đơn vị con và chức vụ quản lý của đơn vị được thiết lập theo nhánh cần kiểm tra trong từng ca.

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function dissolveOrgUnit(id, body) {
  const unit = await db.findUnit(id);                                   // 1
  if (!unit)                                                            // 2
    throw new Error("Không tìm thấy đơn vị tổ chức");                   // 3
  if (unit.status !== "active")                                         // 4
    throw new Error("Đơn vị này không còn hoạt động");                  // 5
  if (!body.effectiveOn)                                                // 6
    throw new Error("Ngày hiệu lực không được để trống");               // 7
  if (!isValidDate(body.effectiveOn))                                   // 8
    throw new Error("Ngày hiệu lực không hợp lệ");                      // 9
  const decisionNo = body.decisionNo.trim();                            // 10
  if (!decisionNo)                                                      // 11
    throw new Error("Số quyết định không được để trống");               // 12
  if (!isValidDecisionNo(decisionNo))                                   // 13
    throw new Error("Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"); // 14
  if (decisionNo.length > 50)                                           // 15
    throw new Error("Số quyết định không được vượt quá 50 ký tự");      // 16
  if (!body.decidedOn)                                                  // 17
    throw new Error("Ngày quyết định không được để trống");             // 18
  if (!isValidDate(body.decidedOn))                                     // 19
    throw new Error("Ngày quyết định không hợp lệ");                    // 20
  if (!body.decisionFile)                                               // 21
    throw new Error("Vui lòng đính kèm file quyết định");               // 22
  if (!isValidReason(body.reason))                                      // 23
    throw new Error("Vui lòng chọn lý do giải thể");                    // 24
  const children = await db.findActiveChildren(id);                     // 25
  if (children.length > 0 && body.childOption !== "A" && !body.newParentId) // 26
    throw new Error("Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."); // 27
  const unitIds = [id];                                                 // 28
  if (body.childOption === "A")                                         // 29
    for (const child of children)                                       // 30
      unitIds.push(child.id);                                           // 31
  const managers = await db.countManagers(unitIds);                     // 32
  if (managers > 0)                                                     // 33
    throw new Error("Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể."); // 34
  await db.updateUnitsStatus(unitIds, "dissolved");                     // 35
  await db.releaseEmployees(unitIds);                                   // 36
  if (children.length > 0 && body.childOption !== "A")                  // 37
    await db.moveChildren(id, body.newParentId);                        // 38
  await db.insertHistory(id, "DISSOLVE", { decisionNo, decidedOn: body.decidedOn, effectiveOn: body.effectiveOn }); // 39
  return { message: "Giải thể đơn vị thành công" };                     // 40
}
```

*Ghi chú:* Các trường văn bản bỏ trống từ biểu mẫu được truyền vào dưới dạng chuỗi `""`; chưa đính kèm file thì `decisionFile = null`. `childOption` là `"A"` (giải thể toàn bộ đơn vị con) hoặc `"B"` (điều chuyển sang đơn vị cha mới); biểu mẫu chọn sẵn `"B"` (giả định ở `X7`), và ở phía hàm mọi giá trị khác `"A"` (kể cả không gửi) đều được xử lý như Tùy chọn B. `isValidDate` kiểm tra đúng dạng `dd/mm/yyyy` và là ngày có thật trên lịch (`X2`, `X4`); `isValidDecisionNo` kiểm tra chỉ gồm chữ cái (kể cả chữ có dấu), chữ số, `/`, `-` (`X3`); `isValidReason` kiểm tra lý do thuộc 3 giá trị `Giải thể`, `Tái cơ cấu`, `Khác` (`X6`). `db.countManagers(unitIds)` đếm nhân sự đang giữ chức vụ quản lý tại các đơn vị trong `unitIds`; `db.releaseEmployees(unitIds)` thực hiện các cập nhật nhân sự ở bảng d của đặc tả (hợp đồng đang hiệu lực → "Hết hiệu lực", trạng thái hợp đồng → "Chưa hợp đồng", trạng thái làm việc → "Đang chờ xét", xóa liên kết đơn vị công tác); `db.insertHistory(unitId, action, detail)` thêm 1 dòng lịch sử thao tác `"DISSOLVE"` (cùng hàm ghi lịch sử với UC 1.8), `detail` lưu Số QĐ, Ngày QĐ, Ngày hiệu lực. Các lời gọi ghi ở câu 35–39 nằm trong một giao dịch do lớp `db` bảo đảm (`RB8`, giả định). Tiền đề dữ liệu mẫu (đồng bộ với bảng ca kiểm thử hộp đen): `Khoa Môi trường` (`u-mt`, `active`, 2 bộ môn trực thuộc đang hoạt động `bm-mt-1`, `bm-mt-2`, không ai giữ chức vụ quản lý); `Khoa Kỹ thuật tài nguyên nước` (`u-tnn`, `active`); `Bộ môn Tin học ứng dụng` (`u-tud`, `active`, không có đơn vị con); `Khoa Lý luận chính trị` (`u-llct`, `active`, không có đơn vị con, có "Trưởng khoa"); `Trung tâm Tin học` (`u-tth`, `dissolved`); không có đơn vị `id-khong-ton-tai`.

*Đối chiếu mã nguồn với đặc tả (`RB1–RB8` và `X1–X8`):*
- `RB1`, `RB7` *(câu 1–5 – đơn vị cần giải thể `X1`)*: tra đơn vị (`1`); đơn vị không tồn tại chỉ xảy ra khi gọi API trực tiếp, trả thông báo máy chủ "Không tìm thấy đơn vị tổ chức" (`2–3`); đơn vị "Giải thể" / "Sáp nhập" bị chặn bằng "Đơn vị này không còn hoạt động" (`4–5`). Việc vô hiệu hóa chức năng "Giải thể đơn vị" ngay khi chọn đơn vị là xử lý của giao diện; câu `4–5` là lần kiểm tra lại phía máy chủ.
- `RB2` *(Nút "Hủy")*: quay về sơ đồ cơ cấu tổ chức trên giao diện, không gọi `dissolveOrgUnit`.
- `RB3` *(câu 6–27 – kiểm tra lần lượt `X2 → X8`)*: Ngày hiệu lực `X2` – bắt buộc rồi định dạng / ngày có thật (`6–9`); Số quyết định `X3` – bỏ khoảng trắng đầu/cuối, bắt buộc, loại ký tự, độ dài `≤ 50` đúng thứ tự `C1 → C2 → C3` của bảng quyết định `X3` (`10–16`); Ngày quyết định `X4` (`17–20`); File `X5` (`21–22`); Lý do `X6` (`23–24`); phương án đơn vị con `X7, X8` (`25–27`). Mỗi lỗi `throw` và dừng ngay nên chỉ báo **trường sai đầu tiên**. Việc đánh dấu trường sai và giữ lại dữ liệu đã nhập là xử lý của giao diện.
- `RB4` *(câu 25–31, 35, 37–38 – `X7 ↔ X8`)*: còn đơn vị con đang hoạt động (`25`) mà không chọn Tùy chọn A và chưa có đơn vị cha mới thì báo lỗi `X8` (`26–27`). Tùy chọn A: gom mã các đơn vị con vào `unitIds` bằng vòng lặp (`29–31`) để giải thể cùng đơn vị cha (`35`). Tùy chọn B: chuyển đơn vị con sang đơn vị cha mới (`37–38`). Điều kiện "đơn vị cha mới đang hoạt động, không phải đơn vị nút, nằm ngoài cây con" do danh sách chọn của giao diện bảo đảm (`X8` giả định, TC_UC1.10_18–20), hàm chỉ nhận `newParentId` từ danh sách này.
- `RB5` *(câu 28–34 – chức vụ quản lý `X1` ↔ CSDL)*: chỉ khi mọi trường đã hợp lệ mới tra CSDL. Phạm vi tra là đơn vị cần giải thể, cộng các đơn vị con nếu chọn Tùy chọn A (`28–32`); còn chức vụ quản lý thì báo lỗi (`33–34`).
- `RB6` *(thứ tự Ngày quyết định ↔ Ngày hiệu lực)*: đặc tả giả định **không** kiểm tra nên mã không có câu lệnh tương ứng.
- `RB7`, `RB8` *(câu 35–40 – lưu trong một lần)*: đổi trạng thái các đơn vị trong `unitIds` sang `"dissolved"` (`35`), cập nhật nhân sự theo bảng d (`36`), chuyển đơn vị con khi chọn Tùy chọn B (`37–38`), ghi lịch sử (`39`), rồi trả thông báo máy chủ "Giải thể đơn vị thành công" (`40`); giao diện hiển thị "Giải thể thành công".

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

Hàm gồm 40 câu lệnh. Đồ thị gộp hai khối tuần tự `35,36` và `39,40`, có 16 điểm quyết định (`2, 4, 6, 8, 11, 13, 15, 17, 19, 21, 23, 26, 29, 30, 33, 37`; trong đó `30` là điều kiện lặp của `for`) ứng với 32 nhánh Đúng/Sai. 13 lệnh `throw` và khối `return` (`39,40`) nối về đỉnh `end`.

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
    n6 -->|"Đ: trống ngày HL"| n7[7]
    n6 -->|"S: có ngày HL"| n8{8}
    n8 -->|"Đ: ngày HL sai"| n9[9]
    n8 -->|"S: ngày HL đúng"| n10[10]
    n10 --> n11{11}
    n11 -->|"Đ: trống số QĐ"| n12[12]
    n11 -->|"S: có số QĐ"| n13{13}
    n13 -->|"Đ: ký tự sai"| n14[14]
    n13 -->|"S: ký tự đúng"| n15{15}
    n15 -->|"Đ: > 50 ký tự"| n16[16]
    n15 -->|"S: <= 50 ký tự"| n17{17}
    n17 -->|"Đ: trống ngày QĐ"| n18[18]
    n17 -->|"S: có ngày QĐ"| n19{19}
    n19 -->|"Đ: ngày QĐ sai"| n20[20]
    n19 -->|"S: ngày QĐ đúng"| n21{21}
    n21 -->|"Đ: chưa có file"| n22[22]
    n21 -->|"S: có file"| n23{23}
    n23 -->|"Đ: lý do sai"| n24[24]
    n23 -->|"S: lý do đúng"| n25[25]
    n25 --> n26{26}
    n26 -->|"Đ: thiếu ĐV cha mới"| n27[27]
    n26 -->|"S: phương án hợp lệ"| n28[28]
    n28 --> n29{29}
    n29 -->|"Đ: Tùy chọn A"| n30{30}
    n29 -->|"S: không phải A"| n32[32]
    n30 -->|"Đ: còn ĐV con"| n31[31]
    n31 --> n30
    n30 -->|"S: hết ĐV con"| n32
    n32 --> n33{33}
    n33 -->|"Đ: còn chức vụ QL"| n34[34]
    n33 -->|"S: không còn"| n3536["35,36"]
    n3536 --> n37{37}
    n37 -->|"Đ: có con, Tùy chọn B"| n38[38]
    n37 -->|"S: ngược lại"| n3940["39,40"]
    n38 --> n3940
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n12 --> E
    n14 --> E
    n16 --> E
    n18 --> E
    n20 --> E
    n22 --> E
    n24 --> E
    n27 --> E
    n34 --> E
    n3940 --> E
```

*Độ phức tạp V(G) và đường cơ sở* (tính trên đồ thị trên, đếm cả đỉnh start, end): N = 40 đỉnh (start, 1 … 34, "35,36", 37, 38, "39,40", end), E = 55 cạnh → **V(G) = 55 − 40 + 2 = 17**; kiểm tra lại: 16 điểm quyết định + 1 = 17. Mười bảy đường cơ sở, mỗi đường sau có ít nhất một cạnh mới:

| Đường cơ sở | Cách có được | Cạnh mới | Ca |
|---|---|---|---|
| B1 | Đường cơ sở ban đầu (giải thể thành công, Tùy chọn B, có đơn vị con) | – | Tc1 |
| B2 … B14 | Lần lượt lật 13 điểm `2, 4, 6, 8, 11, 13, 15, 17, 19, 21, 23, 26, 33` của B1 sang Đúng | cạnh tới lệnh `throw` tương ứng và cạnh `throw → end` | Tc2 … Tc14 |
| B15 | Lật `37` của B1 (đơn vị không có đơn vị con) | 37 → "39,40" | Tc16 |
| B16 | Lật `29` của B15 (Tùy chọn A, vòng lặp chạy 0 lần) | 29 → 30, 30 → 32 | Tc17 |
| B17 | Lật `30` của B16 (vòng lặp chạy ít nhất 1 lần) | 30 → 31, 31 → 30 | Tc15 |

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 13 lệnh `throw` (`3, 5, 7, 9, 12, 14, 16, 18, 20, 22, 24, 27, 34`) nằm trên 13 nhánh thoát khác nhau nên cần 13 đường riêng (`Tc2 … Tc14`). Phần cuối hàm có hai câu không cùng nằm trên một đường: câu `31` (thân vòng lặp) chỉ chạy khi chọn Tùy chọn A và có đơn vị con, còn câu `38` chỉ chạy khi có đơn vị con và **không** chọn Tùy chọn A. Vì vậy cần thêm 2 đường thành công: `Tc1` (Tùy chọn B) và `Tc15` (Tùy chọn A). Tổng cộng 15 ca. Với mỗi ca lỗi, các điểm quyết định đứng trước đi nhánh Sai, điểm ngay trước lệnh `throw` đi nhánh Đúng. Đầu vào được chọn để thỏa các giá trị đó (lấy từ bộ D, chỉ thay một trường); đầu ra mong đợi là thông báo của lệnh `throw` / `return` cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26 → 28 → 29 → 32 → 33 → 35,36 → 37 → 38 → 39,40 → end | `id` = Khoa Môi trường (2 bộ môn); `body` = bộ D, `reason` = "Khác", `childOption` = "B", `newParentId` = Khoa Kỹ thuật tài nguyên nước | "Giải thể đơn vị thành công"; Khoa Môi trường → `"dissolved"`; 2 bộ môn chuyển sang Khoa Kỹ thuật tài nguyên nước; cập nhật nhân sự, ghi lịch sử | Đúng như mong đợi |
| Tc2 | start → 1 → 2 → 3 → end | `id` = "id-khong-ton-tai"; `body` = bộ D | Lỗi "Không tìm thấy đơn vị tổ chức" | Đúng như mong đợi |
| Tc3 | start → 1 → 2 → 4 → 5 → end | `id` = Trung tâm Tin học (`dissolved`); `body` = bộ D | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| Tc4 | start → 1 → 2 → 4 → 6 → 7 → end | `id` = Bộ môn Tin học ứng dụng; bộ D, `effectiveOn` = "" | Lỗi "Ngày hiệu lực không được để trống" | Đúng như mong đợi |
| Tc5 | start → 1 → 2 → 4 → 6 → 8 → 9 → end | `id` = Bộ môn Tin học ứng dụng; bộ D, `effectiveOn` = "14-02-2026" | Lỗi "Ngày hiệu lực không hợp lệ" | Đúng như mong đợi |
| Tc6 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 12 → end | `id` = Bộ môn Tin học ứng dụng; bộ D, `decisionNo` = "   " (3 khoảng trắng) | Lỗi "Số quyết định không được để trống" | Đúng như mong đợi |
| Tc7 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 14 → end | `id` = Bộ môn Tin học ứng dụng; bộ D, `decisionNo` = "1250/QĐ-ĐHTL#2026" | Lỗi "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" | Đúng như mong đợi |
| Tc8 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 16 → end | `id` = Bộ môn Tin học ứng dụng; bộ D, `decisionNo` = "1250/QĐ-ĐHTL-TCCB-GT-2026" + `X×26` (51 ký tự) | Lỗi "Số quyết định không được vượt quá 50 ký tự" | Đúng như mong đợi |
| Tc9 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 18 → end | `id` = Bộ môn Tin học ứng dụng; bộ D, `decidedOn` = "" | Lỗi "Ngày quyết định không được để trống" | Đúng như mong đợi |
| Tc10 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 20 → end | `id` = Bộ môn Tin học ứng dụng; bộ D, `decidedOn` = "32/01/2026" | Lỗi "Ngày quyết định không hợp lệ" | Đúng như mong đợi |
| Tc11 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 22 → end | `id` = Bộ môn Tin học ứng dụng; bộ D, `decisionFile` = `null` | Lỗi "Vui lòng đính kèm file quyết định" | Đúng như mong đợi |
| Tc12 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 24 → end | `id` = Bộ môn Tin học ứng dụng; bộ D, `reason` = "" | Lỗi "Vui lòng chọn lý do giải thể" | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26 → 27 → end | `id` = Khoa Môi trường (2 bộ môn); bộ D, `childOption` = "B", `newParentId` = "" | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể." | Đúng như mong đợi |
| Tc14 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26 → 28 → 29 → 32 → 33 → 34 → end | `id` = Khoa Lý luận chính trị (có "Trưởng khoa", không có đơn vị con); `body` = bộ D | Lỗi "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." | Đúng như mong đợi |
| Tc15 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26 → 28 → 29 → 30 → 31 → 30 → 31 → 30 → 32 → 33 → 35,36 → 37 → 39,40 → end | `id` = Khoa Môi trường (2 bộ môn); bộ D, `reason` = "Tái cơ cấu", `childOption` = "A" | "Giải thể đơn vị thành công"; Khoa Môi trường và 2 bộ môn → `"dissolved"`; không chuyển đơn vị con | Đúng như mong đợi |

*Kết luận C1:* bộ 15 ca **{Tc1 … Tc15}** phủ 40/40 câu lệnh, đạt **C1 = 100%**.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* 13 điểm quyết định đứng trước lệnh `throw` rẽ sang nhánh thoát ở nhánh Đúng và đi tiếp ở nhánh Sai. Ba điểm còn lại nằm ở phần cuối hàm: `29` và `37` được phủ đủ hai nhánh nhờ cặp `Tc1` (Tùy chọn B) – `Tc15` (Tùy chọn A); điều kiện lặp `30` nhận Đúng ở hai lần vào thân và Sai ở lần kiểm tra thứ ba của `Tc15`. Do đó 15 ca ở mục c đã đi qua đủ 32 nhánh.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!unit` | Tc2 | Tc1, Tc3..Tc15 |
| 4 | `unit.status !== "active"` | Tc3 | Tc1, Tc4..Tc15 |
| 6 | `!body.effectiveOn` | Tc4 | Tc1, Tc5..Tc15 |
| 8 | `!isValidDate(body.effectiveOn)` | Tc5 | Tc1, Tc6..Tc15 |
| 11 | `!decisionNo` | Tc6 | Tc1, Tc7..Tc15 |
| 13 | `!isValidDecisionNo(decisionNo)` | Tc7 | Tc1, Tc8..Tc15 |
| 15 | `decisionNo.length > 50` | Tc8 | Tc1, Tc9..Tc15 |
| 17 | `!body.decidedOn` | Tc9 | Tc1, Tc10..Tc15 |
| 19 | `!isValidDate(body.decidedOn)` | Tc10 | Tc1, Tc11..Tc15 |
| 21 | `!body.decisionFile` | Tc11 | Tc1, Tc12..Tc15 |
| 23 | `!isValidReason(body.reason)` | Tc12 | Tc1, Tc13..Tc15 |
| 26 | `children.length > 0 && body.childOption !== "A" && !body.newParentId` | Tc13 | Tc1, Tc14, Tc15 |
| 29 | `body.childOption === "A"` | Tc15 | Tc1, Tc14 |
| 30 | còn đơn vị con chưa duyệt trong `children` | Tc15 (lần lặp 1, 2) | Tc15 (lần kiểm tra thứ 3) |
| 33 | `managers > 0` | Tc14 | Tc1, Tc15 |
| 37 | `children.length > 0 && body.childOption !== "A"` | Tc1 | Tc15 |

*Bảng ca kiểm thử C2:* trùng bảng ca kiểm thử ở mục c (Tc1 … Tc15, cùng đường đi, đầu vào và đầu ra).

*Kết luận C2:* bộ 15 ca **{Tc1 … Tc15}** phủ 32/32 nhánh, đạt **C2 = 100%**. Để đủ **V(G) = 17 đường cơ sở** (mục b), bổ sung hai ca:

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc16 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26 → 28 → 29 → 32 → 33 → 35,36 → 37 → 39,40 → end | `id` = Bộ môn Tin học ứng dụng (không có đơn vị con); `body` = bộ D | "Giải thể đơn vị thành công"; Bộ môn Tin học ứng dụng → `"dissolved"`; không chuyển đơn vị con | Đúng như mong đợi |
| Tc17 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26 → 28 → 29 → 30 → 32 → 33 → 35,36 → 37 → 39,40 → end | `id` = Bộ môn Tin học ứng dụng; bộ D, `childOption` = "A" (chỉ gửi được khi gọi API trực tiếp) | "Giải thể đơn vị thành công"; chỉ Bộ môn Tin học ứng dụng → `"dissolved"` | Đúng như mong đợi |

**e) Độ đo C3 – bao phủ điều kiện con**

*Đồ thị dòng điều khiển ứng với C3:* câu `26` (`&&` ba vế) tách thành **26a** `children.length > 0`, **26b** `body.childOption !== "A"`, **26c** `!body.newParentId`; một vế Sai thì sang `28` luôn. Câu `37` (`&&` hai vế) tách thành **37a** `children.length > 0`, **37b** `body.childOption !== "A"`; 37a Sai thì sang `39,40` luôn. Các điểm quyết định khác chỉ có một điều kiện. Toàn hàm có **19 điều kiện con** (14 điều kiện đơn + 3 + 2), tương ứng 38 giá trị Đ/S cần phủ.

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
    n8 -->|S| n10[10]
    n10 --> n11{11}
    n11 -->|Đ| n12[12]
    n11 -->|S| n13{13}
    n13 -->|Đ| n14[14]
    n13 -->|S| n15{15}
    n15 -->|Đ| n16[16]
    n15 -->|S| n17{17}
    n17 -->|Đ| n18[18]
    n17 -->|S| n19{19}
    n19 -->|Đ| n20[20]
    n19 -->|S| n21{21}
    n21 -->|Đ| n22[22]
    n21 -->|S| n23{23}
    n23 -->|Đ| n24[24]
    n23 -->|S| n25[25]
    n25 --> n26a{"26a: có ĐV con"}
    n26a -->|Đ| n26b{"26b: không phải A"}
    n26a -->|S| n28[28]
    n26b -->|Đ| n26c{"26c: !newParentId"}
    n26b -->|S| n28
    n26c -->|Đ| n27[27]
    n26c -->|S| n28
    n28 --> n29{29}
    n29 -->|Đ| n30{30}
    n29 -->|S| n32[32]
    n30 -->|Đ| n31[31]
    n31 --> n30
    n30 -->|S| n32
    n32 --> n33{33}
    n33 -->|Đ| n34[34]
    n33 -->|S| n3536["35,36"]
    n3536 --> n37a{"37a: có ĐV con"}
    n37a -->|Đ| n37b{"37b: không phải A"}
    n37a -->|S| n3940["39,40"]
    n37b -->|Đ| n38[38]
    n37b -->|S| n3940
    n38 --> n3940
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n12 --> E
    n14 --> E
    n16 --> E
    n18 --> E
    n20 --> E
    n22 --> E
    n24 --> E
    n27 --> E
    n34 --> E
    n3940 --> E
```

*Cách sinh ca kiểm thử:* 14 điều kiện đơn đã nhận đủ Đúng và Sai nhờ 15 ca của C2. Với câu `26`: 26a Sai có ở `Tc14` (Khoa Lý luận chính trị không có đơn vị con); 26b Sai có ở `Tc15` (Tùy chọn A); 26c Đúng / Sai có ở `Tc13` / `Tc1`. Với câu `37`: 37a Sai đòi hỏi đơn vị không có đơn vị con **và** đi tới câu `37`, nhưng `Tc14` dừng ở câu `34`. Vì vậy bổ sung `Tc16` (Bộ môn Tin học ứng dụng, giải thể thành công).

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2 | `!unit` | Tc2 | Tc1, Tc3..Tc16 |
| 4 | `unit.status !== "active"` | Tc3 | Tc1, Tc4..Tc16 |
| 6 | `!body.effectiveOn` | Tc4 | Tc1, Tc5..Tc16 |
| 8 | `!isValidDate(body.effectiveOn)` | Tc5 | Tc1, Tc6..Tc16 |
| 11 | `!decisionNo` | Tc6 | Tc1, Tc7..Tc16 |
| 13 | `!isValidDecisionNo(decisionNo)` | Tc7 | Tc1, Tc8..Tc16 |
| 15 | `decisionNo.length > 50` | Tc8 | Tc1, Tc9..Tc16 |
| 17 | `!body.decidedOn` | Tc9 | Tc1, Tc10..Tc16 |
| 19 | `!isValidDate(body.decidedOn)` | Tc10 | Tc1, Tc11..Tc16 |
| 21 | `!body.decisionFile` | Tc11 | Tc1, Tc12..Tc16 |
| 23 | `!isValidReason(body.reason)` | Tc12 | Tc1, Tc13..Tc16 |
| 26a | `children.length > 0` | Tc1, Tc13, Tc15 | Tc14, Tc16 |
| 26b | `body.childOption !== "A"` | Tc1, Tc13 | Tc15 |
| 26c | `!body.newParentId` | Tc13 | Tc1 |
| 29 | `body.childOption === "A"` | Tc15 | Tc1, Tc14, Tc16 |
| 30 | còn đơn vị con chưa duyệt trong `children` | Tc15 | Tc15 |
| 33 | `managers > 0` | Tc14 | Tc1, Tc15, Tc16 |
| 37a | `children.length > 0` | Tc1, Tc15 | Tc16 |
| 37b | `body.childOption !== "A"` | Tc1 | Tc15 |

*Bảng ca kiểm thử C3:* các ca `Tc2 … Tc12` giữ nguyên đường đi, đầu vào, đầu ra như mục c. Các ca đi qua câu `26`, `37` được viết lại đường đi trên đồ thị C3:

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26a → 26b → 26c → 28 → 29 → 32 → 33 → 35,36 → 37a → 37b → 38 → 39,40 → end | Khoa Môi trường; bộ D, `reason` = "Khác", `childOption` = "B", `newParentId` = Khoa Kỹ thuật tài nguyên nước | "Giải thể đơn vị thành công"; 2 bộ môn chuyển sang Khoa Kỹ thuật tài nguyên nước | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26a → 26b → 26c → 27 → end | Khoa Môi trường; bộ D, `childOption` = "B", `newParentId` = "" | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể." | Đúng như mong đợi |
| Tc14 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26a → 28 → 29 → 32 → 33 → 34 → end | Khoa Lý luận chính trị; bộ D | Lỗi "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." | Đúng như mong đợi |
| Tc15 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26a → 26b → 28 → 29 → 30 → 31 → 30 → 31 → 30 → 32 → 33 → 35,36 → 37a → 37b → 39,40 → end | Khoa Môi trường; bộ D, `reason` = "Tái cơ cấu", `childOption` = "A" | "Giải thể đơn vị thành công"; Khoa Môi trường và 2 bộ môn → `"dissolved"` | Đúng như mong đợi |
| Tc16 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26a → 28 → 29 → 32 → 33 → 35,36 → 37a → 39,40 → end | Bộ môn Tin học ứng dụng; bộ D | "Giải thể đơn vị thành công" | Đúng như mong đợi |

*Kết luận C3:* bộ 16 ca **{Tc1 … Tc16}** phủ 38/38 giá trị điều kiện con, đạt **C3 = 100%**.

**f) Kiểm thử vòng lặp (`for` ở câu 30)**

Vòng lặp chỉ chạy khi chọn Tùy chọn A; số lần lặp = số đơn vị con đang hoạt động do câu `25` trả về. Giả thiết một khoa có tối đa **n = 5** đơn vị con, k = 3. Mọi ca dùng `id` = Khoa Môi trường, `body` = bộ D, `reason` = "Tái cơ cấu", `childOption` = "A", không ai giữ chức vụ quản lý. Ký hiệu `H` = start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26 → 28 → 29 → 30, và `(31 → 30)×m` là thân vòng lặp chạy m lần.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| tcl0 | H → 32 → 33 → 35,36 → 37 → 39,40 → end | Khoa có 0 đơn vị con (trùng đường `Tc17`) | "Giải thể đơn vị thành công"; `unitIds` = [khoa] | Đúng như mong đợi |
| tcl1 | H → 31 → 30 → 32 → 33 → 35,36 → 37 → 39,40 → end | Khoa có 1 đơn vị con | Thành công; `unitIds` gồm khoa + 1 đơn vị con | Đúng như mong đợi |
| tcl2 | H → (31 → 30)×2 → 32 → 33 → 35,36 → 37 → 39,40 → end | Khoa có 2 đơn vị con (trùng đường `Tc15`) | Thành công; `unitIds` gồm khoa + 2 đơn vị con | Đúng như mong đợi |
| tclk (k = 3) | H → (31 → 30)×3 → 32 → 33 → 35,36 → 37 → 39,40 → end | Khoa có 3 đơn vị con | Thành công; `unitIds` gồm khoa + 3 đơn vị con | Đúng như mong đợi |
| tcl(n−1) | H → (31 → 30)×4 → 32 → 33 → 35,36 → 37 → 39,40 → end | Khoa có 4 đơn vị con | Thành công; `unitIds` gồm khoa + 4 đơn vị con | Đúng như mong đợi |
| tcln | H → (31 → 30)×5 → 32 → 33 → 35,36 → 37 → 39,40 → end | Khoa có 5 đơn vị con | Thành công; `unitIds` gồm khoa + 5 đơn vị con | Đúng như mong đợi |
| tcl(n+1) | H → (31 → 30)×6 → 32 → 33 → 35,36 → 37 → 39,40 → end | Khoa có 6 đơn vị con | Thành công; `unitIds` gồm khoa + 6 đơn vị con (mã không giới hạn số đơn vị con) | Đúng như mong đợi |

*Kết luận vòng lặp:* bộ 7 ca **{tcl0 … tcl(n+1)}** phủ đủ 0, 1, 2, 3, 4, 5, 6 lần lặp.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `id`, `body`; đỉnh `if` và điều kiện lặp là đỉnh `Null` (không def, không c-use), biến trong điều kiện ghi ở p-use của cạnh ra. Vòng `for (const child of children)` được hiểu như `while (còn đơn vị con chưa duyệt) { child = đơn vị con tiếp theo; thân vòng lặp }`: điều kiện lặp là đỉnh 31 (Null), phép gán ngầm `child` là đỉnh 32. Như vậy đỉnh `2 … 31` ứng với câu `1 … 30`, đỉnh `33 … 42` ứng với câu `31 … 40`. Câu `unitIds.push(child.id)` vừa dùng vừa gán lại `unitIds` (def và c-use tại đỉnh 33). Đỉnh kết thúc là 4, 6, 8, 10, 13, 15, 17, 19, 21, 23, 25, 28, 36 (`throw`) và 42 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `id`, `body` – def tham số |
| 2 | `const unit = await db.findUnit(id)` (câu 1) |
| 3 | `if (!unit)` (câu 2) |
| 4 | `throw new Error("Không tìm thấy đơn vị tổ chức")` (câu 3) |
| 5 | `if (unit.status !== "active")` (câu 4) |
| 6 | `throw new Error("Đơn vị này không còn hoạt động")` (câu 5) |
| 7 | `if (!body.effectiveOn)` (câu 6) |
| 8 | `throw new Error("Ngày hiệu lực không được để trống")` (câu 7) |
| 9 | `if (!isValidDate(body.effectiveOn))` (câu 8) |
| 10 | `throw new Error("Ngày hiệu lực không hợp lệ")` (câu 9) |
| 11 | `const decisionNo = body.decisionNo.trim()` (câu 10) |
| 12 | `if (!decisionNo)` (câu 11) |
| 13 | `throw new Error("Số quyết định không được để trống")` (câu 12) |
| 14 | `if (!isValidDecisionNo(decisionNo))` (câu 13) |
| 15 | `throw ...` (câu 14) |
| 16 | `if (decisionNo.length > 50)` (câu 15) |
| 17 | `throw ...` (câu 16) |
| 18 | `if (!body.decidedOn)` (câu 17) |
| 19 | `throw ...` (câu 18) |
| 20 | `if (!isValidDate(body.decidedOn))` (câu 19) |
| 21 | `throw ...` (câu 20) |
| 22 | `if (!body.decisionFile)` (câu 21) |
| 23 | `throw ...` (câu 22) |
| 24 | `if (!isValidReason(body.reason))` (câu 23) |
| 25 | `throw ...` (câu 24) |
| 26 | `const children = await db.findActiveChildren(id)` (câu 25) |
| 27 | `if (children.length > 0 && body.childOption !== "A" && !body.newParentId)` (câu 26) |
| 28 | `throw ...` (câu 27) |
| 29 | `const unitIds = [id]` (câu 28) |
| 30 | `if (body.childOption === "A")` (câu 29) |
| 31 | điều kiện lặp `for … of children`: còn đơn vị con chưa duyệt (câu 30) |
| 32 | `child` = đơn vị con tiếp theo của `children` (câu 30, phép gán ngầm của `for … of`) |
| 33 | `unitIds.push(child.id)` (câu 31) |
| 34 | `const managers = await db.countManagers(unitIds)` (câu 32) |
| 35 | `if (managers > 0)` (câu 33) |
| 36 | `throw ...` (câu 34) |
| 37 | `await db.updateUnitsStatus(unitIds, "dissolved")` (câu 35) |
| 38 | `await db.releaseEmployees(unitIds)` (câu 36) |
| 39 | `if (children.length > 0 && body.childOption !== "A")` (câu 37) |
| 40 | `await db.moveChildren(id, body.newParentId)` (câu 38) |
| 41 | `await db.insertHistory(id, "DISSOLVE", { decisionNo, decidedOn: body.decidedOn, effectiveOn: body.effectiveOn })` (câu 39) |
| 42 | `return { message: "Giải thể đơn vị thành công" }` (câu 40) |

```mermaid
flowchart TD
    n1["1: id, body"] --> n2["2: unit = findUnit(id)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!unit"| n4(["4: throw"])
    n3 -->|"~(!unit)"| n5{"5: Null"}
    n5 -->|"status ≠ active"| n6(["6: throw"])
    n5 -->|"~(status ≠ active)"| n7{"7: Null"}
    n7 -->|"!effectiveOn"| n8(["8: throw"])
    n7 -->|"~(!effectiveOn)"| n9{"9: Null"}
    n9 -->|"!isValidDate(effectiveOn)"| n10(["10: throw"])
    n9 -->|"isValidDate(effectiveOn)"| n11["11: decisionNo = body.decisionNo.trim()"]
    n11 --> n12{"12: Null"}
    n12 -->|"!decisionNo"| n13(["13: throw"])
    n12 -->|"~(!decisionNo)"| n14{"14: Null"}
    n14 -->|"!isValidDecisionNo"| n15(["15: throw"])
    n14 -->|"isValidDecisionNo"| n16{"16: Null"}
    n16 -->|"length > 50"| n17(["17: throw"])
    n16 -->|"length <= 50"| n18{"18: Null"}
    n18 -->|"!decidedOn"| n19(["19: throw"])
    n18 -->|"~(!decidedOn)"| n20{"20: Null"}
    n20 -->|"!isValidDate(decidedOn)"| n21(["21: throw"])
    n20 -->|"isValidDate(decidedOn)"| n22{"22: Null"}
    n22 -->|"!decisionFile"| n23(["23: throw"])
    n22 -->|"~(!decisionFile)"| n24{"24: Null"}
    n24 -->|"!isValidReason"| n25(["25: throw"])
    n24 -->|"isValidReason"| n26["26: children = findActiveChildren(id)"]
    n26 --> n27{"27: Null"}
    n27 -->|"có con AND không A AND !newParentId"| n28(["28: throw"])
    n27 -->|"~(...)"| n29["29: unitIds = [id]"]
    n29 --> n30{"30: Null"}
    n30 -->|"childOption = A"| n31{"31: Null"}
    n30 -->|"childOption ≠ A"| n34["34: managers = countManagers(unitIds)"]
    n31 -->|"còn ĐV con"| n32["32: child = ĐV con tiếp theo"]
    n32 --> n33["33: unitIds.push(child.id)"]
    n33 --> n31
    n31 -->|"hết ĐV con"| n34
    n34 --> n35{"35: Null"}
    n35 -->|"managers > 0"| n36(["36: throw"])
    n35 -->|"managers <= 0"| n37["37: updateUnitsStatus(unitIds, dissolved)"]
    n37 --> n38["38: releaseEmployees(unitIds)"]
    n38 --> n39{"39: Null"}
    n39 -->|"có con AND không A"| n40["40: moveChildren(id, body.newParentId)"]
    n39 -->|"~(có con AND không A)"| n41["41: insertHistory(id, DISSOLVE, {decisionNo, ...})"]
    n40 --> n41
    n41 --> n42(["42: return"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {id, body} | {} |
| 2 | {unit} | {id} |
| 11 | {decisionNo} | {body} |
| 26 | {children} | {id} |
| 29 | {unitIds} | {id} |
| 32 | {child} | {children} |
| 33 | {unitIds} | {unitIds, child} |
| 34 | {managers} | {unitIds} |
| 37, 38 | {} | {unitIds} |
| 40 | {} | {id, body} |
| 41 | {} | {id, decisionNo, body} |
| 3..10, 12..25, 27, 28, 30, 31, 35, 36, 39, 42 | {} | {} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `(1,2)`, `(2,3)`, `(11,12)`, `(26,27)`, `(29,30)`, `(32,33)`, `(33,31)`, `(34,35)`, `(37,38)`, `(38,39)`, `(40,41)`, `(41,42)` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (3, 4) / (3, 5) | `!unit` / `~(!unit)` | {unit} |
| (5, 6) / (5, 7) | `unit.status !== "active"` / `~(...)` | {unit} |
| (7, 8) / (7, 9) | `!body.effectiveOn` / `~(!body.effectiveOn)` | {body} |
| (9, 10) / (9, 11) | `!isValidDate(body.effectiveOn)` / `~(...)` | {body} |
| (12, 13) / (12, 14) | `!decisionNo` / `~(!decisionNo)` | {decisionNo} |
| (14, 15) / (14, 16) | `!isValidDecisionNo(decisionNo)` / `~(...)` | {decisionNo} |
| (16, 17) / (16, 18) | `decisionNo.length > 50` / `~(decisionNo.length > 50)` | {decisionNo} |
| (18, 19) / (18, 20) | `!body.decidedOn` / `~(!body.decidedOn)` | {body} |
| (20, 21) / (20, 22) | `!isValidDate(body.decidedOn)` / `~(...)` | {body} |
| (22, 23) / (22, 24) | `!body.decisionFile` / `~(!body.decisionFile)` | {body} |
| (24, 25) / (24, 26) | `!isValidReason(body.reason)` / `~(...)` | {body} |
| (27, 28) / (27, 29) | `children.length > 0 && body.childOption !== "A" && !body.newParentId` / `~(...)` | {children, body} |
| (30, 31) / (30, 34) | `body.childOption === "A"` / `~(...)` | {body} |
| (31, 32) / (31, 34) | còn đơn vị con chưa duyệt trong `children` / `~(...)` | {children} |
| (35, 36) / (35, 37) | `managers > 0` / `~(managers > 0)` | {managers} |
| (39, 40) / (39, 41) | `children.length > 0 && body.childOption !== "A"` / `~(...)` | {children, body} |

*Các biến của hàm:* có **8 biến** – hai tham số `id` (1), `body` (1) và sáu biến cục bộ `unit` (2), `decisionNo` (11), `children` (26), `unitIds` (29 và 33), `child` (32), `managers` (34).

*Các cặp def – use và du-path theo từng biến* (du-path tới c-use là simple path, du-path tới p-use là loop-free path rồi đi qua cạnh p-use). Ký hiệu `R` = 1-2-3-5-7-9-11-12-14-16-18-20-22-24-26-27-29-30 (đoạn chung từ đỉnh 1 tới đỉnh 30), `T` = 35-37-38-39 (đoạn sau khi tính `managers`):

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | id | 1 | c-use đỉnh 2 | 1-2 |
| 2 | id | 1 | c-use đỉnh 26 | 1-2-3-5-7-9-11-12-14-16-18-20-22-24-26 |
| 3 | id | 1 | c-use đỉnh 29 | 1-2-3-5-7-9-11-12-14-16-18-20-22-24-26-27-29 |
| 4 | id | 1 | c-use đỉnh 40 | R-34-T-40 |
| 5 | id | 1 | c-use đỉnh 41 | R-34-T-40-41; R-34-T-41; R-31-34-T-41 |
| 6 | body | 1 | p-use (7,8) / (7,9) | 1-2-3-5-7-8 / 1-2-3-5-7-9 |
| 7 | body | 1 | p-use (9,10) / (9,11) | 1-2-3-5-7-9-10 / 1-2-3-5-7-9-11 |
| 8 | body | 1 | c-use đỉnh 11 | 1-2-3-5-7-9-11 |
| 9 | body | 1 | p-use (18,19) / (18,20) | 1-2-3-5-7-9-11-12-14-16-18-19 / 1-…-16-18-20 |
| 10 | body | 1 | p-use (20,21) / (20,22) | 1-…-18-20-21 / 1-…-18-20-22 |
| 11 | body | 1 | p-use (22,23) / (22,24) | 1-…-20-22-23 / 1-…-20-22-24 |
| 12 | body | 1 | p-use (24,25) / (24,26) | 1-…-22-24-25 / 1-…-22-24-26 |
| 13 | body | 1 | p-use (27,28) / (27,29) | 1-…-24-26-27-28 / 1-…-24-26-27-29 |
| 14 | body | 1 | p-use (30,31) / (30,34) | R-31 / R-34 |
| 15 | body | 1 | p-use (39,40) / (39,41) | R-34-T-40 / R-34-T-41; R-31-34-T-41 |
| 16 | body | 1 | c-use đỉnh 40 | R-34-T-40 |
| 17 | body | 1 | c-use đỉnh 41 | R-34-T-40-41; R-34-T-41; R-31-34-T-41 |
| 18 | unit | 2 | p-use (3,4) / (3,5) | 2-3-4 / 2-3-5 |
| 19 | unit | 2 | p-use (5,6) / (5,7) | 2-3-5-6 / 2-3-5-7 |
| 20 | decisionNo | 11 | p-use (12,13) / (12,14) | 11-12-13 / 11-12-14 |
| 21 | decisionNo | 11 | p-use (14,15) / (14,16) | 11-12-14-15 / 11-12-14-16 |
| 22 | decisionNo | 11 | p-use (16,17) / (16,18) | 11-12-14-16-17 / 11-12-14-16-18 |
| 23 | decisionNo | 11 | c-use đỉnh 41 | 11-…-30-34-T-40-41; 11-…-30-34-T-41; 11-…-30-31-34-T-41 |
| 24 | children | 26 | p-use (27,28) / (27,29) | 26-27-28 / 26-27-29 |
| 25 | children | 26 | p-use (31,32) / (31,34) | 26-27-29-30-31-32 / 26-27-29-30-31-34 |
| 26 | children | 26 | c-use đỉnh 32 | 26-27-29-30-31-32 |
| 27 | children | 26 | p-use (39,40) / (39,41) | 26-27-29-30-34-T-40 / 26-27-29-30-34-T-41; 26-27-29-30-31-34-T-41 |
| 28 | unitIds | 29 | c-use đỉnh 33 | 29-30-31-32-33 |
| 29 | unitIds | 29 | c-use đỉnh 34 | 29-30-34; 29-30-31-34 |
| 30 | unitIds | 29 | c-use đỉnh 37 | 29-30-34-35-37; 29-30-31-34-35-37 |
| 31 | unitIds | 29 | c-use đỉnh 38 | 29-30-34-35-37-38; 29-30-31-34-35-37-38 |
| 32 | unitIds | 33 | c-use đỉnh 33 | 33-31-32-33 |
| 33 | unitIds | 33 | c-use đỉnh 34 | 33-31-34 |
| 34 | unitIds | 33 | c-use đỉnh 37 | 33-31-34-35-37 |
| 35 | unitIds | 33 | c-use đỉnh 38 | 33-31-34-35-37-38 |
| 36 | child | 32 | c-use đỉnh 33 | 32-33 |
| 37 | managers | 34 | p-use (35,36) / (35,37) | 34-35-36 / 34-35-37 |

Chỉ `unitIds` bị gán lại (đỉnh 33), nên đường def-clear của def tại 29 không được đi qua đỉnh 33. Các biến còn lại chỉ gán một lần nên mọi đường đều def-clear. Đặc tả không ràng buộc gì thêm, nhưng có **5 đoạn đường bất khả thi** bị loại khỏi bảng: đi `30 → 31` (Tùy chọn A) rồi lại đi `39 → 40` (không phải Tùy chọn A) là mâu thuẫn. Vì vậy các đường `R-31-34-T-40` (`id`, `body` tới đỉnh 40 và cạnh (39,40)), `R-31-34-T-40-41` (`id`, `body`, `decisionNo` tới đỉnh 41) và `26-…-30-31-34-T-40` (`children` tới cạnh (39,40)) không xuất hiện. Không có bất thường dòng dữ liệu: mọi biến đều được gán trước khi dùng, mọi def đều có ít nhất một use.

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-5-7-9-11-12-14-16-18-20-22-24-26-27-29-30-34-35-37-38-39-40-41-42 (giải thể thành công, Tùy chọn B, chuyển đơn vị con)
- **P2** = 1-2-3-4 (không tìm thấy đơn vị)
- **P3** = 1-2-3-5-6 (đơn vị không còn hoạt động)
- **P4** = 1-2-3-5-7-8 (trống Ngày hiệu lực)
- **P5** = 1-2-3-5-7-9-10 (Ngày hiệu lực không hợp lệ)
- **P6** = 1-2-3-5-7-9-11-12-13 (trống Số quyết định)
- **P7** = 1-2-3-5-7-9-11-12-14-15 (Số quyết định có ký tự không hợp lệ)
- **P8** = 1-2-3-5-7-9-11-12-14-16-17 (Số quyết định quá 50 ký tự)
- **P9** = 1-2-3-5-7-9-11-12-14-16-18-19 (trống Ngày quyết định)
- **P10** = 1-2-3-5-7-9-11-12-14-16-18-20-21 (Ngày quyết định không hợp lệ)
- **P11** = 1-2-3-5-7-9-11-12-14-16-18-20-22-23 (chưa đính kèm file)
- **P12** = 1-2-3-5-7-9-11-12-14-16-18-20-22-24-25 (chưa chọn lý do)
- **P13** = 1-2-3-5-7-9-11-12-14-16-18-20-22-24-26-27-28 (Tùy chọn B, chưa chọn đơn vị cha mới)
- **P14** = 1-2-3-5-7-9-11-12-14-16-18-20-22-24-26-27-29-30-34-35-36 (còn chức vụ quản lý)
- **P15** = 1-2-3-5-7-9-11-12-14-16-18-20-22-24-26-27-29-30-31-32-33-31-32-33-31-34-35-37-38-39-41-42 (Tùy chọn A, 2 đơn vị con, vòng lặp chạy 2 lần)
- **P16** = 1-2-3-5-7-9-11-12-14-16-18-20-22-24-26-27-29-30-34-35-37-38-39-41-42 (đơn vị không có đơn vị con)
- **P17** = 1-2-3-5-7-9-11-12-14-16-18-20-22-24-26-27-29-30-31-34-35-37-38-39-41-42 (Tùy chọn A, 0 đơn vị con, vòng lặp chạy 0 lần)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `id` | {P1}: P1 chứa 1-2 (def tại 1 → c-use tại 2). | {P1}: P1 đi tới cả 5 đỉnh c-use 2, 26, 29, 40, 41. | không áp dụng – `id` không có p-use. | {P1, P16, P17}: tới đỉnh 41 có 3 du-path: qua `39-40-41` (P1), qua `30-34 … 39-41` (P16) và qua `30-31-34 … 39-41` (P17). |
| `body` | {P1}: P1 chứa 1-…-7-9 (tới cạnh (7, 9)). | {P1}: P1 đi tới cả 3 đỉnh c-use 11, 40, 41. | {P1, P4, P5, P9, P10, P11, P12, P13, P17}: P1 phủ các cạnh Sai (7,9), (9,11), (18,20), (20,22), (22,24), (24,26), (27,29), (30,34) và (39,40); P4, P5, P9 … P13 phủ lần lượt (7,8), (9,10), (18,19), (20,21), (22,23), (24,25), (27,28); P17 phủ (30,31) và (39,41). | {P1, P4, P5, P9, P10, P11, P12, P13, P16, P17}: thêm P16 vì cạnh (39,41) và đỉnh 41 có du-path qua `30-34` (P16) khác du-path qua `30-31-34` (P17). |
| `unit` | {P1} (2-3-5). | không áp dụng – chỉ dùng trong điều kiện. | {P1, P2, P3}: (3,5), (5,7) ở P1; (3,4) chỉ có ở P2; (5,6) chỉ có ở P3. | {P1, P2, P3}: mỗi cặp def – use có đúng một du-path. |
| `decisionNo` | {P1} (11-12-14). | {P1}: c-use duy nhất ở đỉnh 41. | {P1, P6, P7, P8}: P6, P7, P8 phủ (12,13), (14,15), (16,17); P1 phủ ba cạnh Sai. | {P1, P6, P7, P8, P16, P17}: tới đỉnh 41 có 3 du-path như `id`. |
| `children` | {P1} (26-27-29). | {P15}: c-use duy nhất ở đỉnh 32 (thân vòng lặp) chỉ có khi chọn Tùy chọn A và có đơn vị con. | {P1, P13, P15}: P13 phủ (27,28); P1 phủ (27,29), (39,40); P15 phủ (31,32), (31,34) và (39,41) (các đường này def-clear vì `children` không bị gán lại). | {P1, P13, P15, P16, P17}: du-path loop-free tới (31,34) là `26-27-29-30-31-34` chỉ có ở P17; tới (39,41) có 2 du-path qua `30-34` (P16) và `30-31-34` (P17). |
| `unitIds` | {P15}: P15 chứa 29-30-31-32-33 (def 29 → c-use 33) và 33-31-34 (def 33 → c-use 34). | {P1, P15}: def 29 tới đỉnh 34, 37, 38 ở P1 và tới đỉnh 33 ở P15; def 33 tới đỉnh 33 (lần lặp thứ 2), 34, 37, 38 ở P15. | không áp dụng – không có p-use. | {P1, P15, P17}: def 29 tới đỉnh 34, 37, 38 còn du-path qua `30-31-34` (vòng lặp 0 lần) chỉ có ở P17; du-path `33-31-32-33` cần ít nhất 2 lần lặp (P15). |
| `child` | {P15} (32-33). | {P15}: c-use duy nhất ở đỉnh 33. | không áp dụng. | {P15}. |
| `managers` | {P1} (34-35-37). | không áp dụng – chỉ dùng trong điều kiện. | {P1, P14}: (35,37) ở P1, (35,36) chỉ có ở P14. | {P1, P14}. |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:* lấy hội điều kiện các cạnh dọc theo từng đường `P1 … P17`, rút gọn sang dạng khẳng định rồi đối chiếu dữ liệu mẫu để chọn nghiệm. Ký hiệu `K` = `unit && unit.status === "active" && body.effectiveOn && isValidDate(body.effectiveOn) && decisionNo && isValidDecisionNo(decisionNo) && decisionNo.length <= 50 && body.decidedOn && isValidDate(body.decidedOn) && body.decisionFile && isValidReason(body.reason)` (mọi trường hợp lệ, điều kiện chung của P1, P13 … P17).

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `K && children.length > 0 && childOption !== "A" && newParentId && managers <= 0` | Khoa Môi trường (2 bộ môn); bộ D, `childOption` = "B", `newParentId` = Khoa Kỹ thuật tài nguyên nước |
| P2 | `!unit` | `id` = "id-khong-ton-tai" |
| P3 | `unit && unit.status !== "active"` | Trung tâm Tin học (`dissolved`) |
| P4 | `unit && active && !body.effectiveOn` | Bộ môn Tin học ứng dụng; `effectiveOn` = "" |
| P5 | `... && body.effectiveOn && !isValidDate(body.effectiveOn)` | `effectiveOn` = "14-02-2026" |
| P6 | `... && isValidDate(body.effectiveOn) && !decisionNo` | `decisionNo` = "   " |
| P7 | `... && decisionNo && !isValidDecisionNo(decisionNo)` | `decisionNo` = "1250/QĐ-ĐHTL#2026" |
| P8 | `... && isValidDecisionNo(decisionNo) && decisionNo.length > 50` | `decisionNo` = nom + `X×26` (51 ký tự) |
| P9 | `... && decisionNo.length <= 50 && !body.decidedOn` | `decidedOn` = "" |
| P10 | `... && body.decidedOn && !isValidDate(body.decidedOn)` | `decidedOn` = "32/01/2026" |
| P11 | `... && isValidDate(body.decidedOn) && !body.decisionFile` | `decisionFile` = `null` |
| P12 | `... && body.decisionFile && !isValidReason(body.reason)` | `reason` = "" |
| P13 | `K && children.length > 0 && childOption !== "A" && !newParentId` | Khoa Môi trường; `childOption` = "B", `newParentId` = "" |
| P14 | `K && ~(children.length > 0 && childOption !== "A" && !newParentId) && childOption !== "A" && managers > 0` | Khoa Lý luận chính trị (không có đơn vị con, có "Trưởng khoa"); bộ D |
| P15 | `K && childOption === "A" && children.length = 2 && managers <= 0` | Khoa Môi trường; `reason` = "Tái cơ cấu", `childOption` = "A" |
| P16 | `K && children.length = 0 && childOption !== "A" && managers <= 0` | Bộ môn Tin học ứng dụng; bộ D |
| P17 | `K && childOption === "A" && children.length = 0 && managers <= 0` | Bộ môn Tin học ứng dụng; bộ D, `childOption` = "A" |

| Mã ca | Đường đi | Đầu vào chính | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
|---|---|---|---|---|---|
| DF1 | P1 | Khoa Môi trường; bộ D, `childOption` = "B", `newParentId` = Khoa Kỹ thuật tài nguyên nước | "Giải thể đơn vị thành công"; 2 bộ môn chuyển sang Khoa Kỹ thuật tài nguyên nước | Đúng như mong đợi | All-defs của `id, body, unit, decisionNo, children, managers` và `unitIds` (def 29); All-c-uses của `id, body, decisionNo`; du-path qua `39-40` |
| DF2 | P2 | `id` = "id-khong-ton-tai" | Lỗi "Không tìm thấy đơn vị tổ chức" | Đúng như mong đợi | p-use (3,4) của `unit` |
| DF3 | P3 | Trung tâm Tin học | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi | p-use (5,6) của `unit` |
| DF4 | P4 | `effectiveOn` = "" | Lỗi "Ngày hiệu lực không được để trống" | Đúng như mong đợi | p-use (7,8) của `body` |
| DF5 | P5 | `effectiveOn` = "14-02-2026" | Lỗi "Ngày hiệu lực không hợp lệ" | Đúng như mong đợi | p-use (9,10) của `body` |
| DF6 | P6 | `decisionNo` = "   " | Lỗi "Số quyết định không được để trống" | Đúng như mong đợi | p-use (12,13) của `decisionNo` |
| DF7 | P7 | `decisionNo` = "1250/QĐ-ĐHTL#2026" | Lỗi "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" | Đúng như mong đợi | p-use (14,15) của `decisionNo` |
| DF8 | P8 | `decisionNo` 51 ký tự | Lỗi "Số quyết định không được vượt quá 50 ký tự" | Đúng như mong đợi | p-use (16,17) của `decisionNo` |
| DF9 | P9 | `decidedOn` = "" | Lỗi "Ngày quyết định không được để trống" | Đúng như mong đợi | p-use (18,19) của `body` |
| DF10 | P10 | `decidedOn` = "32/01/2026" | Lỗi "Ngày quyết định không hợp lệ" | Đúng như mong đợi | p-use (20,21) của `body` |
| DF11 | P11 | `decisionFile` = `null` | Lỗi "Vui lòng đính kèm file quyết định" | Đúng như mong đợi | p-use (22,23) của `body` |
| DF12 | P12 | `reason` = "" | Lỗi "Vui lòng chọn lý do giải thể" | Đúng như mong đợi | p-use (24,25) của `body` |
| DF13 | P13 | Khoa Môi trường; `childOption` = "B", `newParentId` = "" | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể." | Đúng như mong đợi | p-use (27,28) của `body`, `children` |
| DF14 | P14 | Khoa Lý luận chính trị; bộ D | Lỗi "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." | Đúng như mong đợi | p-use (35,36) của `managers` |
| DF15 | P15 | Khoa Môi trường; `reason` = "Tái cơ cấu", `childOption` = "A" | "Giải thể đơn vị thành công"; khoa và 2 bộ môn → `"dissolved"` | Đúng như mong đợi | All-defs của `child`, `unitIds` (def 33); c-use đỉnh 32 của `children`, đỉnh 33 của `child`; p-use (31,32) của `children`; du-path `29-…-33`, `33-31-32-33`, `33-31-34/37/38` của `unitIds` |
| DF16 | P16 | Bộ môn Tin học ứng dụng; bộ D | "Giải thể đơn vị thành công" | Đúng như mong đợi | du-path qua `30-34 … 39-41` của `id, body, decisionNo, children` |
| DF17 | P17 | Bộ môn Tin học ứng dụng; bộ D, `childOption` = "A" | "Giải thể đơn vị thành công" | Đúng như mong đợi | p-use (30,31) của `body`; du-path loop-free `26-…-31-34` của `children`; du-path qua `30-31-34` của `id, body, decisionNo, children, unitIds` (def 29) |

*Kết luận dòng dữ liệu:* bộ 17 ca **{DF1 … DF17}** (trùng `Tc1 … Tc17`) đạt **All-du-paths** cho cả 8 biến, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

#### Kiểm thử đơn vị

*Đơn vị kiểm thử:* hàm `dissolveOrgUnit(id, body)`; mã kiểm thử nằm trong khối `describe("dissolveOrgUnit …")`. Lớp CSDL `db` (`findUnit`, `findActiveChildren`, `countManagers`, `updateUnitsStatus`, `releaseEmployees`, `moveChildren`, `insertHistory`) được thay bằng stub; các hàm xử lý thuần `isValidDate`, `isValidDecisionNo`, `isValidReason` dùng bản cài đặt thật theo đặc tả (mỗi lời gọi là một câu lệnh, thân hàm nằm ngoài đơn vị).

**a) Mã nguồn đơn vị cần kiểm thử** (chép từ mục a) phần hộp trắng UC 1.10, cùng 40 câu lệnh và đánh số; chỉ thêm `export` và khai báo kiểu)

```ts
export async function dissolveOrgUnit(id: any, body: any) {
  const unit = await db.findUnit(id);                                   // 1
  if (!unit)                                                            // 2
    throw new Error("Không tìm thấy đơn vị tổ chức");                   // 3
  if (unit.status !== "active")                                         // 4
    throw new Error("Đơn vị này không còn hoạt động");                  // 5
  if (!body.effectiveOn)                                                // 6
    throw new Error("Ngày hiệu lực không được để trống");               // 7
  if (!isValidDate(body.effectiveOn))                                   // 8
    throw new Error("Ngày hiệu lực không hợp lệ");                      // 9
  const decisionNo = body.decisionNo.trim();                            // 10
  if (!decisionNo)                                                      // 11
    throw new Error("Số quyết định không được để trống");               // 12
  if (!isValidDecisionNo(decisionNo))                                   // 13
    throw new Error("Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"); // 14
  if (decisionNo.length > 50)                                           // 15
    throw new Error("Số quyết định không được vượt quá 50 ký tự");      // 16
  if (!body.decidedOn)                                                  // 17
    throw new Error("Ngày quyết định không được để trống");             // 18
  if (!isValidDate(body.decidedOn))                                     // 19
    throw new Error("Ngày quyết định không hợp lệ");                    // 20
  if (!body.decisionFile)                                               // 21
    throw new Error("Vui lòng đính kèm file quyết định");               // 22
  if (!isValidReason(body.reason))                                      // 23
    throw new Error("Vui lòng chọn lý do giải thể");                    // 24
  const children = await db.findActiveChildren(id);                     // 25
  if (children.length > 0 && body.childOption !== "A" && !body.newParentId) // 26
    throw new Error("Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."); // 27
  const unitIds = [id];                                                 // 28
  if (body.childOption === "A")                                         // 29
    for (const child of children)                                       // 30
      unitIds.push(child.id);                                           // 31
  const managers = await db.countManagers(unitIds);                     // 32
  if (managers > 0)                                                     // 33
    throw new Error("Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể."); // 34
  await db.updateUnitsStatus(unitIds, "dissolved");                     // 35
  await db.releaseEmployees(unitIds);                                   // 36
  if (children.length > 0 && body.childOption !== "A")                  // 37
    await db.moveChildren(id, body.newParentId);                        // 38
  await db.insertHistory(id, "DISSOLVE", { decisionNo, decidedOn: body.decidedOn, effectiveOn: body.effectiveOn }); // 39
  return { message: "Giải thể đơn vị thành công" };                     // 40
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm tham số `id`, `body` (`effectiveOn`, `decisionNo`, `decidedOn`, `decisionFile`, `reason`, `childOption`, `newParentId`) và **giá trị do stub trả về** ở câu 1 (`db.findUnit`), 25 (`db.findActiveChildren`) và 32 (`db.countManagers`). Hàm `givenOrgData()` dựng "CSDL giả" theo *Dữ liệu chung* của hộp đen UC 1.10: `Khoa Môi trường` (`u-mt`, 2 bộ môn `bm-mt-1`, `bm-mt-2`), `Khoa Kỹ thuật tài nguyên nước` (`u-tnn`), `Bộ môn Tin học ứng dụng` (`u-tud`, không có đơn vị con), `Khoa Lý luận chính trị` (`u-llct`, có "Trưởng khoa"), `Trung tâm Tin học` (`u-tth`, `dissolved`); không có `id-khong-ton-tai`. Stub `countManagers` đếm số đơn vị trong `unitIds` thuộc danh sách đơn vị còn chức vụ quản lý.

*Đầu ra của đơn vị* là giá trị `return` ở câu 40 hoặc lỗi `throw` ở 13 câu `3, 5, 7, 9, 12, 14, 16, 18, 20, 22, 24, 27, 34`. Ngoài ra còn kiểm tra **tác dụng phụ**: các lời gọi ghi ở câu 35–39 (`updateUnitsStatus`, `releaseEmployees`, `moveChildren`, `insertHistory`) có xảy ra hay không và nhận tham số gì, cùng tham số `unitIds` mà câu 32 truyền cho `countManagers`.

| Điểm quyết định | Đầu vào làm điều kiện Đúng (tham số + stub) | Đầu ra khi Đúng | Ca Đúng | Ca Sai |
| :--- | :--- | :--- | :--- | :--- |
| 2 `!unit` | `id` = `id-khong-ton-tai` ⇒ stub `findUnit` → `undefined` | Câu 3: "Không tìm thấy đơn vị tổ chức" | UT_02 | UT_01 |
| 4 `unit.status !== "active"` | `id` = `u-tth` ⇒ đơn vị `dissolved` | Câu 5: "Đơn vị này không còn hoạt động" | UT_03 | UT_01 |
| 6 `!body.effectiveOn` | `effectiveOn` = `""` | Câu 7: "Ngày hiệu lực không được để trống" | UT_04 | UT_01 |
| 8 `!isValidDate(body.effectiveOn)` | `effectiveOn` = `14-02-2026` | Câu 9: "Ngày hiệu lực không hợp lệ" | UT_05 | UT_01 |
| 11 `!decisionNo` | `decisionNo` = `"   "` (sau `trim()` thành rỗng) | Câu 12: "Số quyết định không được để trống" | UT_06 | UT_01 |
| 13 `!isValidDecisionNo(decisionNo)` | `decisionNo` = `1250/QĐ-ĐHTL#2026` | Câu 14: "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" | UT_07 | UT_01 |
| 15 `decisionNo.length > 50` | `decisionNo` = nom + `X×26` (51 ký tự) | Câu 16: "Số quyết định không được vượt quá 50 ký tự" | UT_08 | UT_01 |
| 17 `!body.decidedOn` | `decidedOn` = `""` | Câu 18: "Ngày quyết định không được để trống" | UT_09 | UT_01 |
| 19 `!isValidDate(body.decidedOn)` | `decidedOn` = `32/01/2026` | Câu 20: "Ngày quyết định không hợp lệ" | UT_10 | UT_01 |
| 21 `!body.decisionFile` | `decisionFile` = `null` | Câu 22: "Vui lòng đính kèm file quyết định" | UT_11 | UT_01 |
| 23 `!isValidReason(body.reason)` | `reason` = `""` | Câu 24: "Vui lòng chọn lý do giải thể" | UT_12 | UT_01 |
| 26 (26a ∧ 26b ∧ 26c) | `id` = `u-mt` ⇒ stub `findActiveChildren` → 2 bộ môn; `childOption` = `"B"`, `newParentId` = `""` | Câu 27: "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể." | UT_13 | UT_01 (26c S), UT_15 (26b S), UT_14, UT_16 (26a S) |
| 29 `body.childOption === "A"` | `childOption` = `"A"` | Vào vòng lặp câu 30 | UT_15, UT_17 | UT_01, UT_14, UT_16 |
| 30 còn đơn vị con | `childOption` = `"A"`, stub `findActiveChildren` → ≥ 1 đơn vị con | Câu 31: thêm mã đơn vị con vào `unitIds` | UT_15, tcl1.. | UT_17 (tcl0), UT_15 (lần kiểm tra cuối) |
| 33 `managers > 0` | `id` = `u-llct` ⇒ stub `countManagers(["u-llct"])` → 1 | Câu 34: "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." | UT_14 | UT_01, UT_15, UT_16 |
| 37 (37a ∧ 37b) | có đơn vị con và `childOption` ≠ `"A"` | Câu 38: `moveChildren(id, newParentId)` | UT_01 | UT_15 (37b S), UT_16, UT_17 (37a S) |

Các điểm `6 → 24` kiểm tra lần lượt `X2 → X3 → X4 → X5 → X6` đúng thứ tự `RB3` của đặc tả; điểm `26` là `X7 ↔ X8` (`RB4`), điểm `33` là chức vụ quản lý (`RB5`).

Bộ 17 test đi đúng 17 đường cơ sở của hộp trắng: **UT_UC1.10_k đi đường Tck** (k = 1…17), cũng là DF1–DF17 của kiểm thử dòng dữ liệu; thêm 7 test vòng lặp `UT_UC1.10_tcl0 … tcl(n+1)` cài đặt bảng mục f) của phần hộp trắng. Vì vậy bộ test giữ được **C1 = C2 = C3 = 100%**, đủ V(G) = 17 đường cơ sở và **All-du-paths** đã chứng minh ở phần hộp trắng.

*Thông báo mong đợi:* thông báo lỗi các trường là thông báo của bảng đặc tả b (trùng cột *Kết quả mong đợi* của ca hộp đen). Hai thông báo chỉ có ở máy chủ theo `RB7` là "Không tìm thấy đơn vị tổ chức" (UT_02) và "Giải thể đơn vị thành công" (các ca thành công); giao diện hiển thị "Giải thể thành công".

*Phạm vi đơn vị:* hàm gọi `db.releaseEmployees(unitIds)` để cập nhật nhân sự theo bảng d của đặc tả, nhưng thân hàm này thuộc lớp CSDL (đã thay bằng stub). Vì vậy test chỉ khẳng định lời gọi xảy ra với đúng `unitIds`; còn giá trị "Hết hiệu lực", "Chưa hợp đồng", "Đang chờ xét" của từng nhân sự được kiểm tra ở mức hệ thống (TC_UC1.10_22, 35).

*Dữ liệu kiểm thử lấy từ đâu:*
- **Từ hộp đen (15/17 ca):** mỗi ca lấy đúng giá trị bị thay ở cột *Dữ liệu kiểm thử* của một ca hộp đen đi đúng đường Tc tương ứng; các trường còn lại giữ bộ D (`14/02/2026`, `1250/QĐ-ĐHTL-TCCB-GT-2026`, `16/01/2026`, `QD_1250_GiaiThe.pdf`, `Giải thể`). Thông báo mong đợi chép nguyên văn cột *Kết quả mong đợi*.
- **Bổ sung từ hộp trắng (2 ca + 7 ca vòng lặp):** UT_UC1.10_02 (đơn vị không tồn tại – chỉ xảy ra khi gọi API trực tiếp, `RB7`), UT_UC1.10_17 (Tùy chọn A với đơn vị không có đơn vị con – giao diện ẩn `X7` nên chỉ gửi được qua API) và 7 ca `tcl*` (số đơn vị con 0…6).
- Các ca hộp đen khác chỉ đi lại nhánh đã có test nên không viết thêm. Ví dụ: TC_UC1.10_02 (đã sáp nhập) cùng nhánh 4 Đúng với UT_03; TC_UC1.10_06, 07 cùng nhánh với UT_05; TC_UC1.10_08 cùng nhánh với UT_06; TC_UC1.10_38 cùng nhánh với UT_07; TC_UC1.10_12, 13 cùng nhánh với UT_10; TC_UC1.10_41 (giữ mặc định, không gửi `childOption`) cùng nhánh 26 Đúng với UT_13; TC_UC1.10_39 (Tùy chọn A, đơn vị con còn "Trưởng bộ môn") cùng nhánh 33 Đúng với UT_14; TC_UC1.10_42 (hai trường trống) cùng đường với UT_04; TC_UC1.10_23–34 (biên hợp lệ) và TC_UC1.10_40 cùng đường với UT_16 / UT_01. TC_UC1.10_03 (nhấn "Hủy", `RB2`) và TC_UC1.10_18–20 (danh sách đơn vị cha mới, `X8`) xử lý trên giao diện, không gọi hàm.

**c) Bảng ca kiểm thử**

Ngoài đầu ra ghi trong bảng, mọi ca lỗi còn khẳng định **không ghi CSDL** (`expectNothingSaved()`: không gọi `updateUnitsStatus`, `releaseEmployees`, `moveChildren`, `insertHistory`).

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (khác bộ D) | Giá trị stub quyết định nhánh | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.10_01 | Tc1 | TC_UC1.10_36 | `id` = `u-mt`; `reason` = `Khác`, `childOption` = `"B"`, `newParentId` = `u-tnn` | `findUnit` → Khoa Môi trường (`active`); `findActiveChildren` → 2 bộ môn; `countManagers(["u-mt"])` → 0 | `{ message: "Giải thể đơn vị thành công" }`; `updateUnitsStatus(["u-mt"], "dissolved")`; `releaseEmployees(["u-mt"])`; `moveChildren("u-mt", "u-tnn")`; `insertHistory("u-mt", "DISSOLVE", {Số QĐ, Ngày QĐ, Ngày hiệu lực})` | Đạt |
| UT_UC1.10_02 | Tc2 | – (bổ sung từ hộp trắng, `RB7`) | `id` = `id-khong-ton-tai` | `findUnit` → `undefined` | Lỗi "Không tìm thấy đơn vị tổ chức" | Đạt |
| UT_UC1.10_03 | Tc3 | TC_UC1.10_01 | `id` = `u-tth` | `findUnit` → đơn vị `dissolved` | Lỗi "Đơn vị này không còn hoạt động" | Đạt |
| UT_UC1.10_04 | Tc4 | TC_UC1.10_04 | `id` = `u-tud`; `effectiveOn` = `""` | `findUnit` → Bộ môn Tin học ứng dụng | Lỗi "Ngày hiệu lực không được để trống" | Đạt |
| UT_UC1.10_05 | Tc5 | TC_UC1.10_05 | `effectiveOn` = `14-02-2026` | như UT_04 | Lỗi "Ngày hiệu lực không hợp lệ" | Đạt |
| UT_UC1.10_06 | Tc6 | TC_UC1.10_37 | `decisionNo` = `"   "` | như UT_04 | Lỗi "Số quyết định không được để trống" | Đạt |
| UT_UC1.10_07 | Tc7 | TC_UC1.10_09 | `decisionNo` = `1250/QĐ-ĐHTL#2026` | như UT_04 | Lỗi "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" | Đạt |
| UT_UC1.10_08 | Tc8 | TC_UC1.10_10 | `decisionNo` = nom + `X×26` (51 ký tự) | như UT_04 | Lỗi "Số quyết định không được vượt quá 50 ký tự" | Đạt |
| UT_UC1.10_09 | Tc9 | TC_UC1.10_11 | `decidedOn` = `""` | như UT_04 | Lỗi "Ngày quyết định không được để trống" | Đạt |
| UT_UC1.10_10 | Tc10 | TC_UC1.10_14 | `decidedOn` = `32/01/2026` | như UT_04 | Lỗi "Ngày quyết định không hợp lệ" | Đạt |
| UT_UC1.10_11 | Tc11 | TC_UC1.10_15 | `decisionFile` = `null` | như UT_04 | Lỗi "Vui lòng đính kèm file quyết định" | Đạt |
| UT_UC1.10_12 | Tc12 | TC_UC1.10_16 | `reason` = `""` | như UT_04 | Lỗi "Vui lòng chọn lý do giải thể" | Đạt |
| UT_UC1.10_13 | Tc13 | TC_UC1.10_17 | `id` = `u-mt`; `childOption` = `"B"`, `newParentId` = `""` | `findActiveChildren` → 2 bộ môn | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."; không gọi `countManagers` | Đạt |
| UT_UC1.10_14 | Tc14 | TC_UC1.10_21 | `id` = `u-llct` | `findActiveChildren` → `[]`; `countManagers(["u-llct"])` → 1 | Lỗi "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." | Đạt |
| UT_UC1.10_15 | Tc15 | TC_UC1.10_35 | `id` = `u-mt`; `reason` = `Tái cơ cấu`, `childOption` = `"A"` | `findActiveChildren` → 2 bộ môn; `countManagers([u-mt, bm-mt-1, bm-mt-2])` → 0 | `{ message: "Giải thể đơn vị thành công" }`; `countManagers`, `updateUnitsStatus`, `releaseEmployees` nhận `["u-mt", "bm-mt-1", "bm-mt-2"]`; không gọi `moveChildren`; ghi lịch sử | Đạt |
| UT_UC1.10_16 | Tc16 | TC_UC1.10_22 | `id` = `u-tud`; bộ D | `findActiveChildren` → `[]`; `countManagers` → 0 | `{ message: "Giải thể đơn vị thành công" }`; `updateUnitsStatus(["u-tud"], "dissolved")`; `releaseEmployees(["u-tud"])`; không gọi `moveChildren`; ghi lịch sử | Đạt |
| UT_UC1.10_17 | Tc17 | – (bổ sung từ hộp trắng, vòng lặp 0 lần) | `id` = `u-tud`; `childOption` = `"A"` | `findActiveChildren` → `[]`; `countManagers` → 0 | `{ message: "Giải thể đơn vị thành công" }`; `updateUnitsStatus(["u-tud"], "dissolved")`; không gọi `moveChildren` | Đạt |
| UT_UC1.10_tcl0 … tcl(n+1) | tcl0 … tcl(n+1) (7 ca) | – (bổ sung từ hộp trắng) | `id` = `u-mt`; `reason` = `Tái cơ cấu`, `childOption` = `"A"`; m = 0…6 | `findActiveChildren` → `childrenOf(m)` | Thành công; `updateUnitsStatus` nhận `["u-mt", bm-1 … bm-m]` (m + 1 phần tử); không gọi `moveChildren` (7/7 ca đạt) | Đạt |

**d) Mã kiểm thử**

```ts
describe("dissolveOrgUnit – UC 1.10 Giải thể đơn vị tổ chức nhân sự", () => {
  // "CSDL có sẵn" của bảng ca kiểm thử hộp đen UC 1.10
  const KHOA_MT = { id: "u-mt", unitCode: "MT", status: "active" }; // 2 bộ môn trực thuộc, không ai giữ chức vụ quản lý
  const KHOA_TNN = { id: "u-tnn", unitCode: "TNN", status: "active" }; // Khoa Kỹ thuật tài nguyên nước
  const BM_TIN_UD = { id: "u-tud", unitCode: "BM-TUD", status: "active" }; // không có đơn vị con
  const KHOA_LLCT = { id: "u-llct", unitCode: "LLCT", status: "active" }; // có "Trưởng khoa", không có đơn vị con
  const TT_TIN_HOC = { id: "u-tth", unitCode: "TTTH", status: "dissolved" }; // đã giải thể
  const UNITS = [KHOA_MT, KHOA_TNN, BM_TIN_UD, KHOA_LLCT, TT_TIN_HOC];
  const CHILDREN: Record<string, { id: string }[]> = { "u-mt": [{ id: "bm-mt-1" }, { id: "bm-mt-2" }] };
  const MANAGER_UNITS = ["u-llct"]; // đơn vị còn nhân sự giữ chức vụ quản lý
  // Bộ D của bảng ca kiểm thử hộp đen
  const D = {
    effectiveOn: "14/02/2026",
    decisionNo: "1250/QĐ-ĐHTL-TCCB-GT-2026",
    decidedOn: "16/01/2026",
    decisionFile: "QD_1250_GiaiThe.pdf",
    reason: "Giải thể",
  };
  const childrenOf = (m: number) => Array.from({ length: m }, (_, i) => ({ id: `bm-${i + 1}` }));

  function givenOrgData() {
    vi.mocked(db.findUnit).mockImplementation(async (id) => UNITS.find((u) => u.id === id));
    vi.mocked(db.findActiveChildren).mockImplementation(async (id) => CHILDREN[id] ?? []);
    vi.mocked(db.countManagers).mockImplementation(async (ids) => ids.filter((x) => MANAGER_UNITS.includes(x)).length);
  }

  function expectNothingSaved() {
    expect(db.updateUnitsStatus).not.toHaveBeenCalled();
    expect(db.releaseEmployees).not.toHaveBeenCalled();
    expect(db.moveChildren).not.toHaveBeenCalled();
    expect(db.insertHistory).not.toHaveBeenCalled();
  }

  test("UT_UC1.10_01 Test_DissolveOrgUnit_CoDonViConTuyChonB_GiaiTheVaChuyenDonViCon", async () => {
    // Tc1 – Dữ liệu: TC_UC1.10_36
    givenOrgData();
    const res = await dissolveOrgUnit(KHOA_MT.id, { ...D, reason: "Khác", childOption: "B", newParentId: KHOA_TNN.id });
    expect(res).toEqual({ message: "Giải thể đơn vị thành công" });
    expect(db.countManagers).toHaveBeenCalledWith(["u-mt"]);
    expect(db.updateUnitsStatus).toHaveBeenCalledWith(["u-mt"], "dissolved");
    expect(db.releaseEmployees).toHaveBeenCalledWith(["u-mt"]);
    expect(db.moveChildren).toHaveBeenCalledWith("u-mt", "u-tnn");
    expect(db.insertHistory).toHaveBeenCalledWith("u-mt", "DISSOLVE", { decisionNo: "1250/QĐ-ĐHTL-TCCB-GT-2026", decidedOn: "16/01/2026", effectiveOn: "14/02/2026" });
  });

  test("UT_UC1.10_02 Test_DissolveOrgUnit_KhongTimThayDonVi_BaoLoi", async () => {
    // Tc2 – Dữ liệu bổ sung từ hộp trắng (RB7: chỉ xảy ra khi gọi API trực tiếp)
    givenOrgData();
    await expect(dissolveOrgUnit("id-khong-ton-tai", D)).rejects.toThrow("Không tìm thấy đơn vị tổ chức");
    expectNothingSaved();
  });

  test("UT_UC1.10_03 Test_DissolveOrgUnit_DonViDaGiaiThe_BaoLoi", async () => {
    // Tc3 – Dữ liệu: TC_UC1.10_01
    givenOrgData();
    await expect(dissolveOrgUnit(TT_TIN_HOC.id, D)).rejects.toThrow("Đơn vị này không còn hoạt động");
    expectNothingSaved();
  });

  test("UT_UC1.10_04 Test_DissolveOrgUnit_NgayHieuLucTrong_BaoLoi", async () => {
    // Tc4 – Dữ liệu: TC_UC1.10_04
    givenOrgData();
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, effectiveOn: "" })).rejects.toThrow("Ngày hiệu lực không được để trống");
    expectNothingSaved();
  });

  test("UT_UC1.10_05 Test_DissolveOrgUnit_NgayHieuLucSaiDinhDang_BaoLoi", async () => {
    // Tc5 – Dữ liệu: TC_UC1.10_05
    givenOrgData();
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, effectiveOn: "14-02-2026" })).rejects.toThrow("Ngày hiệu lực không hợp lệ");
    expectNothingSaved();
  });

  test("UT_UC1.10_06 Test_DissolveOrgUnit_SoQuyetDinhChiKhoangTrang_BaoLoi", async () => {
    // Tc6 – Dữ liệu: TC_UC1.10_37
    givenOrgData();
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, decisionNo: "   " })).rejects.toThrow("Số quyết định không được để trống");
    expectNothingSaved();
  });

  test("UT_UC1.10_07 Test_DissolveOrgUnit_SoQuyetDinhCoKyTuDacBiet_BaoLoi", async () => {
    // Tc7 – Dữ liệu: TC_UC1.10_09
    givenOrgData();
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, decisionNo: "1250/QĐ-ĐHTL#2026" }))
      .rejects.toThrow("Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -");
    expectNothingSaved();
  });

  test("UT_UC1.10_08 Test_DissolveOrgUnit_SoQuyetDinh51KyTu_BaoLoi", async () => {
    // Tc8 – Dữ liệu: TC_UC1.10_10 (nom + X×26)
    givenOrgData();
    const no51 = D.decisionNo + "X".repeat(26);
    expect(no51).toHaveLength(51);
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, decisionNo: no51 }))
      .rejects.toThrow("Số quyết định không được vượt quá 50 ký tự");
    expectNothingSaved();
  });

  test("UT_UC1.10_09 Test_DissolveOrgUnit_NgayQuyetDinhTrong_BaoLoi", async () => {
    // Tc9 – Dữ liệu: TC_UC1.10_11
    givenOrgData();
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, decidedOn: "" })).rejects.toThrow("Ngày quyết định không được để trống");
    expectNothingSaved();
  });

  test("UT_UC1.10_10 Test_DissolveOrgUnit_NgayQuyetDinh32_BaoLoi", async () => {
    // Tc10 – Dữ liệu: TC_UC1.10_14 (max+)
    givenOrgData();
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, decidedOn: "32/01/2026" })).rejects.toThrow("Ngày quyết định không hợp lệ");
    expectNothingSaved();
  });

  test("UT_UC1.10_11 Test_DissolveOrgUnit_ChuaDinhKemFile_BaoLoi", async () => {
    // Tc11 – Dữ liệu: TC_UC1.10_15
    givenOrgData();
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, decisionFile: null })).rejects.toThrow("Vui lòng đính kèm file quyết định");
    expectNothingSaved();
  });

  test("UT_UC1.10_12 Test_DissolveOrgUnit_ChuaChonLyDo_BaoLoi", async () => {
    // Tc12 – Dữ liệu: TC_UC1.10_16
    givenOrgData();
    await expect(dissolveOrgUnit(BM_TIN_UD.id, { ...D, reason: "" })).rejects.toThrow("Vui lòng chọn lý do giải thể");
    expectNothingSaved();
  });

  test("UT_UC1.10_13 Test_DissolveOrgUnit_TuyChonBChuaChonDonViChaMoi_BaoLoi", async () => {
    // Tc13 – Dữ liệu: TC_UC1.10_17
    givenOrgData();
    await expect(dissolveOrgUnit(KHOA_MT.id, { ...D, childOption: "B", newParentId: "" }))
      .rejects.toThrow("Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể.");
    expect(db.countManagers).not.toHaveBeenCalled();
    expectNothingSaved();
  });

  test("UT_UC1.10_14 Test_DissolveOrgUnit_ConChucVuQuanLy_BaoLoi", async () => {
    // Tc14 – Dữ liệu: TC_UC1.10_21
    givenOrgData();
    await expect(dissolveOrgUnit(KHOA_LLCT.id, D))
      .rejects.toThrow("Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể.");
    expect(db.countManagers).toHaveBeenCalledWith(["u-llct"]);
    expectNothingSaved();
  });

  test("UT_UC1.10_15 Test_DissolveOrgUnit_CoDonViConTuyChonA_GiaiTheCaDonViCon", async () => {
    // Tc15 – Dữ liệu: TC_UC1.10_35 (vòng lặp câu 30 chạy 2 lần)
    givenOrgData();
    const res = await dissolveOrgUnit(KHOA_MT.id, { ...D, reason: "Tái cơ cấu", childOption: "A" });
    expect(res).toEqual({ message: "Giải thể đơn vị thành công" });
    expect(db.countManagers).toHaveBeenCalledWith(["u-mt", "bm-mt-1", "bm-mt-2"]);
    expect(db.updateUnitsStatus).toHaveBeenCalledWith(["u-mt", "bm-mt-1", "bm-mt-2"], "dissolved");
    expect(db.releaseEmployees).toHaveBeenCalledWith(["u-mt", "bm-mt-1", "bm-mt-2"]);
    expect(db.moveChildren).not.toHaveBeenCalled();
    expect(db.insertHistory).toHaveBeenCalledWith("u-mt", "DISSOLVE", { decisionNo: "1250/QĐ-ĐHTL-TCCB-GT-2026", decidedOn: "16/01/2026", effectiveOn: "14/02/2026" });
  });

  test("UT_UC1.10_16 Test_DissolveOrgUnit_KhongCoDonViCon_GiaiTheThanhCong", async () => {
    // Tc16 – Dữ liệu: TC_UC1.10_22 (bộ D)
    givenOrgData();
    const res = await dissolveOrgUnit(BM_TIN_UD.id, D);
    expect(res).toEqual({ message: "Giải thể đơn vị thành công" });
    expect(db.updateUnitsStatus).toHaveBeenCalledWith(["u-tud"], "dissolved");
    expect(db.releaseEmployees).toHaveBeenCalledWith(["u-tud"]);
    expect(db.moveChildren).not.toHaveBeenCalled();
    expect(db.insertHistory).toHaveBeenCalledWith("u-tud", "DISSOLVE", { decisionNo: "1250/QĐ-ĐHTL-TCCB-GT-2026", decidedOn: "16/01/2026", effectiveOn: "14/02/2026" });
  });

  test("UT_UC1.10_17 Test_DissolveOrgUnit_TuyChonAKhongCoDonViCon_GiaiTheThanhCong", async () => {
    // Tc17 – Dữ liệu bổ sung từ hộp trắng (vòng lặp 0 lần; giao diện ẩn X7 khi không có đơn vị con)
    givenOrgData();
    const res = await dissolveOrgUnit(BM_TIN_UD.id, { ...D, childOption: "A" });
    expect(res).toEqual({ message: "Giải thể đơn vị thành công" });
    expect(db.updateUnitsStatus).toHaveBeenCalledWith(["u-tud"], "dissolved");
    expect(db.moveChildren).not.toHaveBeenCalled();
  });

  // Kiểm thử vòng lặp (câu 30): n = 5 đơn vị con, k = 3
  test.each([
    ["UT_UC1.10_tcl0", "VongLap_0_DonViCon", 0],
    ["UT_UC1.10_tcl1", "VongLap_1_DonViCon", 1],
    ["UT_UC1.10_tcl2", "VongLap_2_DonViCon", 2],
    ["UT_UC1.10_tclk", "VongLap_3_DonViCon", 3],
    ["UT_UC1.10_tcl(n-1)", "VongLap_4_DonViCon", 4],
    ["UT_UC1.10_tcln", "VongLap_5_DonViCon", 5],
    ["UT_UC1.10_tcl(n+1)", "VongLap_6_DonViCon", 6],
  ])("%s Test_DissolveOrgUnit_%s_GiaiTheThanhCong", async (_code, _name, m) => {
    givenOrgData();
    vi.mocked(db.findActiveChildren).mockResolvedValue(childrenOf(m));
    const res = await dissolveOrgUnit(KHOA_MT.id, { ...D, reason: "Tái cơ cấu", childOption: "A" });
    expect(res).toEqual({ message: "Giải thể đơn vị thành công" });
    const expectedIds = ["u-mt", ...childrenOf(m).map((c) => c.id)];
    expect(expectedIds).toHaveLength(m + 1);
    expect(db.updateUnitsStatus).toHaveBeenCalledWith(expectedIds, "dissolved");
    expect(db.moveChildren).not.toHaveBeenCalled();
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenOrgData()` cài 3 stub đọc CSDL (`findUnit`, `findActiveChildren`, `countManagers`) theo "CSDL giả" ở mục b. Các stub ghi (`updateUnitsStatus`, `releaseEmployees`, `moveChildren`, `insertHistory`) do `vi.mock` tự sinh, mặc định không làm gì. `D` là bộ D của hộp đen; mỗi ca chỉ ghi đè trường ở cột *Đầu vào*, ví dụ `{ ...D, decidedOn: "32/01/2026" }`. Test vòng lặp ghi đè `findActiveChildren` bằng `childrenOf(m)`.
- **Act** (thực hiện) ← cột *Đầu vào*: gọi `dissolveOrgUnit(id, body)` một lần với bộ dữ liệu của ca.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*:
  - Giá trị trả về kiểm tra bằng `expect(res).toEqual({ message: "Giải thể đơn vị thành công" })`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`, thông báo chép đúng cột *Kết quả mong đợi* của ca hộp đen.
  - `expectNothingSaved()` khẳng định 4 lời gọi ghi (câu 35–39) không xảy ra, tức lỗi được phát hiện trước khi thay đổi dữ liệu (`RB8`).
  - Ở ca thành công, `toHaveBeenCalledWith(...)` kiểm tra tham số của các lời gọi ghi. UT_01 và UT_15 là cặp phân biệt Tùy chọn B / A: UT_01 khẳng định `unitIds = ["u-mt"]` và có `moveChildren`; UT_15 khẳng định `unitIds` gồm cả 2 bộ môn (vòng lặp câu 30–31 chạy 2 lần) và **không** có `moveChildren`.
  - UT_08 khẳng định chuỗi Số quyết định dài đúng 51 ký tự trước khi gọi hàm. UT_13 kiểm tra thêm `countManagers` chưa được gọi (`RB5`: chỉ tra chức vụ quản lý khi mọi trường hợp lệ). UT_14 kiểm tra phạm vi tra là `["u-llct"]`.
  - Test vòng lặp dùng `test.each` cho 7 giá trị m = 0…6 và khẳng định `updateUnitsStatus` nhận đúng m + 1 mã đơn vị.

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

#### Kiểm thử hộp đen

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

#### Kiểm thử hộp trắng

*Hàm được phân tích (mã đầy đủ theo đặc tả UC 1.12):* `mergeOrgUnit(id, body)` – kiểm tra trạng thái đơn vị cần sáp nhập (`RB1`, `RB7`), lần lượt kiểm tra `X2 → X7` và báo lỗi ở trường sai đầu tiên (`RB3`), kiểm tra lại Đơn vị nhận phía máy chủ (`X7`, `RB7`), kiểm tra chức vụ quản lý (`RB4`), sau đó chuyển từng nhân sự và các đơn vị con sang Đơn vị nhận (`RB5`), đổi trạng thái đơn vị thành "Sáp nhập" và ghi lịch sử (mục d của Đặc tả). Điểm cuối API tham chiếu: `POST /api/org-units/:id/merge`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function mergeOrgUnit(id, body) {
  const unit = await db.findUnit(id);                                    // 1
  if (!unit || unit.status !== "active")                                 // 2
    throw new Error("Đơn vị này không còn hoạt động");                   // 3
  if (!body.effectiveOn)                                                 // 4
    throw new Error("Ngày hiệu lực không được để trống");                // 5
  if (!isValidDate(body.effectiveOn))                                    // 6
    throw new Error("Ngày hiệu lực không hợp lệ");                       // 7
  const decisionNo = body.decisionNo.trim();                             // 8
  if (!decisionNo)                                                       // 9
    throw new Error("Số quyết định không được để trống");                // 10
  if (!isValidDecisionNo(decisionNo))                                    // 11
    throw new Error("Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"); // 12
  if (decisionNo.length > 50)                                            // 13
    throw new Error("Số quyết định không được vượt quá 50 ký tự");       // 14
  if (!body.decisionDate)                                                // 15
    throw new Error("Ngày quyết định không được để trống");              // 16
  if (!isValidDate(body.decisionDate))                                   // 17
    throw new Error("Ngày quyết định không hợp lệ");                     // 18
  if (!body.decisionFile)                                                // 19
    throw new Error("Vui lòng đính kèm file quyết định");                // 20
  if (!isMergeReason(body.reason))                                       // 21
    throw new Error("Vui lòng chọn lý do sáp nhập");                     // 22
  if (!body.targetId)                                                    // 23
    throw new Error("Đơn vị nhận sáp nhập không được để trống");         // 24
  const target = await db.findUnit(body.targetId);                       // 25
  const subtreeIds = await db.findSubtreeIds(id);                        // 26
  if (!target || target.status !== "active" || target.isLeaf || target.id === id || subtreeIds.includes(target.id)) // 27
    throw new Error("Đơn vị nhận sáp nhập không hợp lệ");                // 28
  const hasManager = await db.hasActiveManager(id);                      // 29
  if (hasManager)                                                        // 30
    throw new Error("Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập."); // 31
  const employees = await db.findEmployees(id);                          // 32
  for (const emp of employees) {                                         // 33
    await db.moveEmployee(emp.id, target.id);                            // 34
  }
  await db.moveChildren(id, target.id);                                  // 35
  await db.updateStatus(id, "merged");                                   // 36
  await db.insertHistory(id, "MERGE", { targetId: target.id, decisionNo, decisionDate: body.decisionDate, effectiveOn: body.effectiveOn }); // 37
  return { moved: employees.length, message: "Sáp nhập thành công" };    // 38
}
```

*Ghi chú:* `body` gồm `effectiveOn` (X2), `decisionNo` (X3), `decisionDate` (X4), `decisionFile` (X5), `reason` (X6), `targetId` (X7); trường bỏ trống từ biểu mẫu được truyền dạng chuỗi `""`. Hai trường ngày được truyền **nguyên dạng `dd/mm/yyyy`** của biểu mẫu (không chuẩn hóa trước) để hàm tự phát hiện vùng sai định dạng `X2-N2`, `X4-N2`. `isValidDate` (đúng mẫu `dd/mm/yyyy` và là ngày có thật trên lịch), `isValidDecisionNo` (chỉ chữ cái kể cả có dấu, chữ số, `/`, `-`) và `isMergeReason` (một trong `Sáp nhập`, `Tái cơ cấu`, `Khác`) là hàm xử lý thuần; `db.findSubtreeIds(id)` trả về mã mọi đơn vị trực thuộc (mọi cấp) của `id`, `db.insertHistory(unitId, action, detail)` ghi 1 dòng lịch sử (dùng chung với UC 1.8, UC 1.12 truyền thêm `detail` là thông tin quyết định), `db.hasActiveManager(id)` cho biết đơn vị còn nhân sự giữ chức vụ quản lý, `db.findEmployees(id)` trả về nhân sự **trực tiếp** của đơn vị; thuộc tính `isLeaf` đánh dấu loại "đơn vị nút". Mỗi lời gọi là 1 câu lệnh. Thao tác nhấn "Hủy" (`RB2`) và việc vô hiệu hóa chức năng ngay khi chọn đơn vị (`RB1`) xử lý trên giao diện trước khi gọi hàm. Tiền đề dữ liệu mẫu (đồng bộ với "CSDL có sẵn" của bảng ca hộp đen): **bộ D** = Ngày hiệu lực `14/02/2026`, Số quyết định `2150/QĐ-ĐHTL-TCCB-SN-2026` (25 ký tự), Ngày quyết định `16/01/2026`, File `QD_2150_SapNhap.pdf`, Lý do `Sáp nhập`, Đơn vị nhận Phòng Hành chính; Phòng Thiết bị đang hoạt động, 2 nhân sự `CB2026011`, `CB2026013`, không có đơn vị con; Khoa Cơ khí đang hoạt động, không có nhân sự trực tiếp, 2 đơn vị con Bộ môn Kỹ thuật cơ khí, Bộ môn Ô tô; Phòng Hành chính, Khoa Điện - Điện tử đang hoạt động; Phòng Đào tạo còn "Trưởng phòng"; Trung tâm Tin học đã giải thể (`dissolved`); Phòng thí nghiệm Phần mềm là đơn vị nút. Ký hiệu `X×n` là chuỗi gồm n chữ `X`.

*Đối chiếu mã nguồn với đặc tả (`RB1–RB8` và `X1–X7`):*
- `RB1`, `RB7` *(câu 1–3 – trạng thái `X1`)*: lấy đơn vị (`1`); đơn vị không tồn tại hoặc không "Đang hoạt động" (đã giải thể / sáp nhập) báo "Đơn vị này không còn hoạt động" (`2–3`) trước mọi kiểm tra khác. Trên giao diện chức năng đã bị vô hiệu hóa; máy chủ kiểm tra lại theo `RB7`.
- `RB2` *(Nút "Hủy")*: xử lý trên giao diện, không gọi `mergeOrgUnit`.
- `RB3` *(câu 4–24 – `X2 → X7`, trường sai đầu tiên)*: `X2` trống (`4–5`), sai định dạng hoặc ngày không có thật (`6–7`, cùng thông báo như Đặc tả); `X3` bỏ khoảng trắng đầu/cuối (`8`) rồi kiểm tra theo đúng thứ tự `C1 → C2 → C3` của bảng quyết định `X3`: trống (`9–10`), ký tự không hợp lệ (`11–12`), dài hơn 50 ký tự (`13–14`); `X4` như `X2` (`15–18`); `X5` (`19–20`); `X6` (`21–22`); `X7` trống (`23–24`). Gặp lỗi đầu tiên thì `throw` và dừng, nên hai trường sai cùng lúc chỉ báo trường đứng trước (ca TC_UC1.12_41).
- `X7`, `RB7` *(câu 25–28 – Đơn vị nhận phía máy chủ)*: lấy Đơn vị nhận (`25`) và cây con của đơn vị cần sáp nhập (`26`); câu `27` gộp 5 ràng buộc của `X7` theo thứ tự Đặc tả: không tồn tại, không "Đang hoạt động", là đơn vị nút, là chính đơn vị, là đơn vị trực thuộc – vi phạm bất kỳ ràng buộc nào đều báo chung "Đơn vị nhận sáp nhập không hợp lệ" (`28`). Trên giao diện các đơn vị này đã bị lọc khỏi danh sách (TC_UC1.12_18–20, 36).
- `RB4` *(câu 29–31 – `X1` ↔ CSDL)*: chỉ khi mọi trường hợp lệ mới tra chức vụ quản lý (`29`); còn chức vụ quản lý thì báo yêu cầu bãi nhiệm (`30–31`).
- `RB5`, `RB7` *(câu 32–35 – chuyển nhân sự và đơn vị con)*: lấy nhân sự trực tiếp (`32`), vòng lặp chuyển **từng** nhân sự sang Đơn vị nhận (`33–34`; `moveEmployee` chỉ đổi đơn vị công tác, giữ nguyên hợp đồng và "Đang công tác"); chuyển mọi đơn vị con sang Đơn vị nhận (`35`). Nhân sự của đơn vị con không thuộc `employees` nên vẫn ở đơn vị con.
- Mục d của Đặc tả, `RB7` *(câu 36–38)*: đổi trạng thái thành `merged` – "Sáp nhập" (`36`), ghi 1 dòng lịch sử `MERGE` gồm Đơn vị nhận, Số QĐ đã bỏ khoảng trắng, Ngày QĐ, Ngày hiệu lực (`37`), trả về số nhân sự đã chuyển và "Sáp nhập thành công" (`38`).
- `RB6` *(thứ tự hai ngày)*: theo giả định của Đặc tả, hệ thống không kiểm tra nên mã không có câu lệnh tương ứng. `RB8` *(cập nhật trong một lần lưu)*: do giao dịch CSDL đảm nhiệm, nằm ngoài đơn vị.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

Hàm gồm 38 câu lệnh, gộp các khối tuần tự (`25,26` và `35..38`) cùng 14 điểm quyết định (`2, 4, 6, 9, 11, 13, 15, 17, 19, 21, 23, 27, 30, 33`) ứng với 28 nhánh Đúng/Sai; điểm `33` là điều kiện lặp của `for … of` (còn / hết nhân sự), thân vòng lặp `34` quay về `33`. 13 lệnh `throw` và khối `return` đều nối về đỉnh `end`.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: không có / không hoạt động"| n3[3]
    n2 -->|"S: đang hoạt động"| n4{4}
    n4 -->|"Đ: trống ngày HL"| n5[5]
    n4 -->|"S: có ngày HL"| n6{6}
    n6 -->|"Đ: ngày HL sai"| n7[7]
    n6 -->|"S: ngày HL hợp lệ"| n8[8]
    n8 --> n9{9}
    n9 -->|"Đ: trống số QĐ"| n10[10]
    n9 -->|"S: có số QĐ"| n11{11}
    n11 -->|"Đ: ký tự sai"| n12[12]
    n11 -->|"S: ký tự hợp lệ"| n13{13}
    n13 -->|"Đ: > 50 ký tự"| n14[14]
    n13 -->|"S: <= 50 ký tự"| n15{15}
    n15 -->|"Đ: trống ngày QĐ"| n16[16]
    n15 -->|"S: có ngày QĐ"| n17{17}
    n17 -->|"Đ: ngày QĐ sai"| n18[18]
    n17 -->|"S: ngày QĐ hợp lệ"| n19{19}
    n19 -->|"Đ: chưa có file"| n20[20]
    n19 -->|"S: có file"| n21{21}
    n21 -->|"Đ: chưa chọn lý do"| n22[22]
    n21 -->|"S: lý do hợp lệ"| n23{23}
    n23 -->|"Đ: trống ĐV nhận"| n24[24]
    n23 -->|"S: có ĐV nhận"| n2526["25,26"]
    n2526 --> n27{27}
    n27 -->|"Đ: ĐV nhận không hợp lệ"| n28[28]
    n27 -->|"S: ĐV nhận hợp lệ"| n29[29]
    n29 --> n30{30}
    n30 -->|"Đ: còn chức vụ QL"| n31[31]
    n30 -->|"S: không còn chức vụ QL"| n32[32]
    n32 --> n33{33}
    n33 -->|"Đ: còn nhân sự"| n34[34]
    n34 --> n33
    n33 -->|"S: hết nhân sự"| n3538["35..38"]
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n10 --> E
    n12 --> E
    n14 --> E
    n16 --> E
    n18 --> E
    n20 --> E
    n22 --> E
    n24 --> E
    n28 --> E
    n31 --> E
    n3538 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 13 lệnh `throw` (`3, 5, 7, 10, 12, 14, 16, 18, 20, 22, 24, 28, 31`) nằm trên 13 nhánh thoát khác nhau, mỗi lệnh cần một đường riêng (`Tc2 … Tc14`); câu `34` nằm trong thân vòng lặp nên đường thành công `Tc1` phải dùng đơn vị có ít nhất 1 nhân sự (Phòng Thiết bị, 2 nhân sự). Câu `28` gom 5 ràng buộc của `X7`; ở C1 chỉ cần một đơn vị nhận không hợp lệ (đã giải thể, TC_UC1.12_18). Bộ 14 đường `Tc1 … Tc14` thực thi hết 38 câu lệnh.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25,26 → 27 → 29 → 30 → 32 → 33 → 34 → 33 → 34 → 33 → 35..38 → end | `id` = Phòng Thiết bị (2 nhân sự `CB2026011`, `CB2026013`), `body` = bộ D | `{ moved: 2, message: "Sáp nhập thành công" }`; 2 nhân sự chuyển sang Phòng Hành chính; chuyển đơn vị con, trạng thái `merged`, ghi lịch sử Số QĐ, Ngày QĐ, Ngày hiệu lực | Đúng như mong đợi |
| Tc2 | start → 1 → 2 → 3 → end | `id` = Trung tâm Tin học (`dissolved`), `body` = bộ D | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| Tc3 | start → 1 → 2 → 4 → 5 → end | `id` = Phòng Thiết bị, bộ D với `effectiveOn` = `""` | Lỗi "Ngày hiệu lực không được để trống" | Đúng như mong đợi |
| Tc4 | start → 1 → 2 → 4 → 6 → 7 → end | Phòng Thiết bị, `effectiveOn` = `"14-02-2026"` | Lỗi "Ngày hiệu lực không hợp lệ" | Đúng như mong đợi |
| Tc5 | start → 1 → 2 → 4 → 6 → 8 → 9 → 10 → end | Phòng Thiết bị, `decisionNo` = `""` | Lỗi "Số quyết định không được để trống" | Đúng như mong đợi |
| Tc6 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → end | Phòng Thiết bị, `decisionNo` = `"2150/QĐ-ĐHTL@2026"` | Lỗi "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" | Đúng như mong đợi |
| Tc7 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 14 → end | Phòng Thiết bị, `decisionNo` = `"2150/QĐ-ĐHTL-TCCB-SN-2026"` + `X×26` (51 ký tự) | Lỗi "Số quyết định không được vượt quá 50 ký tự" | Đúng như mong đợi |
| Tc8 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 16 → end | Phòng Thiết bị, `decisionDate` = `""` | Lỗi "Ngày quyết định không được để trống" | Đúng như mong đợi |
| Tc9 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 18 → end | Phòng Thiết bị, `decisionDate` = `"16-01-2026"` | Lỗi "Ngày quyết định không hợp lệ" | Đúng như mong đợi |
| Tc10 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 20 → end | Phòng Thiết bị, `decisionFile` = `""` | Lỗi "Vui lòng đính kèm file quyết định" | Đúng như mong đợi |
| Tc11 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 22 → end | Phòng Thiết bị, `reason` = `""` | Lỗi "Vui lòng chọn lý do sáp nhập" | Đúng như mong đợi |
| Tc12 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 24 → end | Phòng Thiết bị, `targetId` = `""` | Lỗi "Đơn vị nhận sáp nhập không được để trống" | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25,26 → 27 → 28 → end | Phòng Thiết bị, `targetId` = Trung tâm Tin học (`dissolved`) | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |
| Tc14 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25,26 → 27 → 29 → 30 → 31 → end | `id` = Phòng Đào tạo (còn "Trưởng phòng"), `body` = bộ D | Lỗi "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." | Đúng như mong đợi |

*Kết luận C1:* bộ 14 ca **{Tc1 … Tc14}** phủ 38/38 câu lệnh, đạt **C1 = 100%**.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* 13 điểm quyết định `2 … 30` đều rẽ ra một nhánh thoát riêng ở nhánh Đúng và đi tiếp ở nhánh Sai; điểm lặp `33` được `Tc1` (2 nhân sự) đi qua cả nhánh Đúng (vào thân) và nhánh Sai (thoát vòng lặp). Do đó 14 đường ở C1 đã đi qua đủ 28 nhánh. Để có đủ tập **đường cơ sở** cần thêm `Tc15` – đơn vị không có nhân sự trực tiếp, vòng lặp chạy 0 lần (cạnh `33 → 35..38` đi thẳng từ lần kiểm tra đầu).

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!unit \|\| unit.status !== "active"` | Tc2 | Tc1, Tc3..Tc15 |
| 4 | `!body.effectiveOn` | Tc3 | Tc1, Tc4..Tc15 |
| 6 | `!isValidDate(body.effectiveOn)` | Tc4 | Tc1, Tc5..Tc15 |
| 9 | `!decisionNo` | Tc5 | Tc1, Tc6..Tc15 |
| 11 | `!isValidDecisionNo(decisionNo)` | Tc6 | Tc1, Tc7..Tc15 |
| 13 | `decisionNo.length > 50` | Tc7 | Tc1, Tc8..Tc15 |
| 15 | `!body.decisionDate` | Tc8 | Tc1, Tc9..Tc15 |
| 17 | `!isValidDate(body.decisionDate)` | Tc9 | Tc1, Tc10..Tc15 |
| 19 | `!body.decisionFile` | Tc10 | Tc1, Tc11..Tc15 |
| 21 | `!isMergeReason(body.reason)` | Tc11 | Tc1, Tc12..Tc15 |
| 23 | `!body.targetId` | Tc12 | Tc1, Tc13..Tc15 |
| 27 | `!target \|\| target.status !== "active" \|\| target.isLeaf \|\| target.id === id \|\| subtreeIds.includes(target.id)` | Tc13 | Tc1, Tc14, Tc15 |
| 30 | `hasManager` | Tc14 | Tc1, Tc15 |
| 33 | còn nhân sự chưa chuyển trong `employees` | Tc1 | Tc1, Tc15 |

*Bảng ca kiểm thử C2 (tách riêng cho độ đo phủ nhánh):*

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25,26 → 27 → 29 → 30 → 32 → 33 → 34 → 33 → 34 → 33 → 35..38 → end | `id` = Phòng Thiết bị (2 nhân sự), `body` = bộ D | `{ moved: 2, message: "Sáp nhập thành công" }`; Phòng Thiết bị `merged` | Đúng như mong đợi |
| Tc2 | start → 1 → 2 → 3 → end | `id` = Trung tâm Tin học (`dissolved`), bộ D | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| Tc3 | start → 1 → 2 → 4 → 5 → end | `effectiveOn` = `""` | Lỗi "Ngày hiệu lực không được để trống" | Đúng như mong đợi |
| Tc4 | start → 1 → 2 → 4 → 6 → 7 → end | `effectiveOn` = `"14-02-2026"` | Lỗi "Ngày hiệu lực không hợp lệ" | Đúng như mong đợi |
| Tc5 | start → 1 → 2 → 4 → 6 → 8 → 9 → 10 → end | `decisionNo` = `""` | Lỗi "Số quyết định không được để trống" | Đúng như mong đợi |
| Tc6 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → end | `decisionNo` = `"2150/QĐ-ĐHTL@2026"` | Lỗi "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" | Đúng như mong đợi |
| Tc7 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 14 → end | `decisionNo` = 51 ký tự | Lỗi "Số quyết định không được vượt quá 50 ký tự" | Đúng như mong đợi |
| Tc8 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 16 → end | `decisionDate` = `""` | Lỗi "Ngày quyết định không được để trống" | Đúng như mong đợi |
| Tc9 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 18 → end | `decisionDate` = `"16-01-2026"` | Lỗi "Ngày quyết định không hợp lệ" | Đúng như mong đợi |
| Tc10 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 20 → end | `decisionFile` = `""` | Lỗi "Vui lòng đính kèm file quyết định" | Đúng như mong đợi |
| Tc11 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 22 → end | `reason` = `""` | Lỗi "Vui lòng chọn lý do sáp nhập" | Đúng như mong đợi |
| Tc12 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 24 → end | `targetId` = `""` | Lỗi "Đơn vị nhận sáp nhập không được để trống" | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25,26 → 27 → 28 → end | `targetId` = Trung tâm Tin học (`dissolved`) | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |
| Tc14 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25,26 → 27 → 29 → 30 → 31 → end | `id` = Phòng Đào tạo (còn "Trưởng phòng"), bộ D | Lỗi "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." | Đúng như mong đợi |
| Tc15 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25,26 → 27 → 29 → 30 → 32 → 33 → 35..38 → end | `id` = Khoa Cơ khí (0 nhân sự trực tiếp, 2 đơn vị con), bộ D với `targetId` = Khoa Điện - Điện tử, `reason` = `"Khác"` | `{ moved: 0, message: "Sáp nhập thành công" }`; 2 đơn vị con chuyển sang Khoa Điện - Điện tử; Khoa Cơ khí `merged` | Đúng như mong đợi |

*Độ phức tạp cyclomatic:* N = 36 đỉnh (`start, 1..24, "25,26", 27..34, "35..38", end`), E = 49 cạnh → **V(G) = 49 − 36 + 2 = 15** (= 14 điểm quyết định + 1).

| Đường cơ sở | Đường đi | Cách có được | Cạnh mới | Ca |
|---|---|---|---|---|
| B1 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25,26 → 27 → 29 → 30 → 32 → 33 → 35..38 → end | Đường cơ sở ban đầu (thành công, vòng lặp 0 lần) | – | Tc15 |
| B2 | … → 32 → 33 → 34 → 33 → 34 → 33 → 35..38 → end | Lật điểm 33 của B1 (vào thân vòng lặp) | 33→34, 34→33 | Tc1 |
| B3 | start → 1 → 2 → 3 → end | Lật điểm 2 | 2→3, 3→end | Tc2 |
| B4 | start → 1 → 2 → 4 → 5 → end | Lật điểm 4 | 4→5, 5→end | Tc3 |
| B5 | … → 4 → 6 → 7 → end | Lật điểm 6 | 6→7, 7→end | Tc4 |
| B6 | … → 8 → 9 → 10 → end | Lật điểm 9 | 9→10, 10→end | Tc5 |
| B7 | … → 9 → 11 → 12 → end | Lật điểm 11 | 11→12, 12→end | Tc6 |
| B8 | … → 11 → 13 → 14 → end | Lật điểm 13 | 13→14, 14→end | Tc7 |
| B9 | … → 13 → 15 → 16 → end | Lật điểm 15 | 15→16, 16→end | Tc8 |
| B10 | … → 15 → 17 → 18 → end | Lật điểm 17 | 17→18, 18→end | Tc9 |
| B11 | … → 17 → 19 → 20 → end | Lật điểm 19 | 19→20, 20→end | Tc10 |
| B12 | … → 19 → 21 → 22 → end | Lật điểm 21 | 21→22, 22→end | Tc11 |
| B13 | … → 21 → 23 → 24 → end | Lật điểm 23 | 23→24, 24→end | Tc12 |
| B14 | … → 25,26 → 27 → 28 → end | Lật điểm 27 | 27→28, 28→end | Tc13 |
| B15 | … → 27 → 29 → 30 → 31 → end | Lật điểm 30 | 30→31, 31→end | Tc14 |

*Kết luận C2:* bộ 14 ca **{Tc1 … Tc14}** phủ 28/28 nhánh, đạt **C2 = 100%**; thêm `Tc15` được bộ 15 ca **{Tc1 … Tc15}** phủ đủ **V(G) = 15 đường cơ sở** độc lập.

**e) Độ đo C3 – bao phủ điều kiện con**

*Đồ thị dòng điều khiển ứng với C3:* câu 2 tách thành **2a** `!unit`, **2b** `unit.status !== "active"`; câu 27 tách thành **27a** `!target`, **27b** `target.status !== "active"`, **27c** `target.isLeaf`, **27d** `target.id === id`, **27e** `subtreeIds.includes(target.id)`. Cả hai đều là `||`: một điều kiện con Đúng thì nhảy ngay tới lệnh `throw`, các điều kiện con sau không được xét. Toàn hàm có **19 điều kiện con** (2 + 5 + 12 điểm quyết định đơn) ứng với **38 giá trị Đ/S** cần phủ.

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
    n2b -->|S| n4{4}
    n4 -->|Đ| n5[5]
    n4 -->|S| n6{6}
    n6 -->|Đ| n7[7]
    n6 -->|S| n8[8]
    n8 --> n9{9}
    n9 -->|Đ| n10[10]
    n9 -->|S| n11{11}
    n11 -->|Đ| n12[12]
    n11 -->|S| n13{13}
    n13 -->|Đ| n14[14]
    n13 -->|S| n15{15}
    n15 -->|Đ| n16[16]
    n15 -->|S| n17{17}
    n17 -->|Đ| n18[18]
    n17 -->|S| n19{19}
    n19 -->|Đ| n20[20]
    n19 -->|S| n21{21}
    n21 -->|Đ| n22[22]
    n21 -->|S| n23{23}
    n23 -->|Đ| n24[24]
    n23 -->|S| n2526["25,26"]
    n2526 --> n27a{"27a: !target"}
    n27a -->|Đ| n28[28]
    n27a -->|S| n27b{"27b: target.status ≠ active"}
    n27b -->|Đ| n28
    n27b -->|S| n27c{"27c: target.isLeaf"}
    n27c -->|Đ| n28
    n27c -->|S| n27d{"27d: target.id = id"}
    n27d -->|Đ| n28
    n27d -->|S| n27e{"27e: target trong cây con"}
    n27e -->|Đ| n28
    n27e -->|S| n29[29]
    n29 --> n30{30}
    n30 -->|Đ| n31[31]
    n30 -->|S| n32[32]
    n32 --> n33{33}
    n33 -->|Đ| n34[34]
    n34 --> n33
    n33 -->|S| n3538["35..38"]
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n10 --> E
    n12 --> E
    n14 --> E
    n16 --> E
    n18 --> E
    n20 --> E
    n22 --> E
    n24 --> E
    n28 --> E
    n31 --> E
    n3538 --> E
```

*Cách sinh ca kiểm thử:* bộ `Tc1 … Tc15` đã cho 12 điều kiện đơn nhận đủ Đ/S; ở câu 2, `Tc2` (đơn vị đã giải thể) cho 2b = Đ, còn 2a = Đ cần thêm `Tc16` (đơn vị không tồn tại); ở câu 27, `Tc13` (Đơn vị nhận đã giải thể) cho 27b = Đ, cần thêm 4 ca để lần lượt 27a, 27c, 27d, 27e = Đ (mỗi ca giữ các điều kiện con đứng trước = Sai): `Tc17` (Đơn vị nhận không tồn tại), `Tc18` (đơn vị nút, TC_UC1.12_19), `Tc19` (chính đơn vị, TC_UC1.12_20), `Tc20` (đơn vị trực thuộc, TC_UC1.12_36). Giá trị Sai của 27a…27e có ở `Tc1`, `Tc14`, `Tc15`.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2a | `!unit` | Tc16 | Tc1..Tc15, Tc17..Tc20 |
| 2b | `unit.status !== "active"` | Tc2 | Tc1, Tc3..Tc15, Tc17..Tc20 |
| 4 | `!body.effectiveOn` | Tc3 | Tc1, Tc4..Tc15, Tc17..Tc20 |
| 6 | `!isValidDate(body.effectiveOn)` | Tc4 | Tc1, Tc5..Tc15, Tc17..Tc20 |
| 9 | `!decisionNo` | Tc5 | Tc1, Tc6..Tc15, Tc17..Tc20 |
| 11 | `!isValidDecisionNo(decisionNo)` | Tc6 | Tc1, Tc7..Tc15, Tc17..Tc20 |
| 13 | `decisionNo.length > 50` | Tc7 | Tc1, Tc8..Tc15, Tc17..Tc20 |
| 15 | `!body.decisionDate` | Tc8 | Tc1, Tc9..Tc15, Tc17..Tc20 |
| 17 | `!isValidDate(body.decisionDate)` | Tc9 | Tc1, Tc10..Tc15, Tc17..Tc20 |
| 19 | `!body.decisionFile` | Tc10 | Tc1, Tc11..Tc15, Tc17..Tc20 |
| 21 | `!isMergeReason(body.reason)` | Tc11 | Tc1, Tc12..Tc15, Tc17..Tc20 |
| 23 | `!body.targetId` | Tc12 | Tc1, Tc13..Tc15, Tc17..Tc20 |
| 27a | `!target` | Tc17 | Tc1, Tc13..Tc15, Tc18..Tc20 |
| 27b | `target.status !== "active"` | Tc13 | Tc1, Tc14, Tc15, Tc18..Tc20 |
| 27c | `target.isLeaf` | Tc18 | Tc1, Tc14, Tc15, Tc19, Tc20 |
| 27d | `target.id === id` | Tc19 | Tc1, Tc14, Tc15, Tc20 |
| 27e | `subtreeIds.includes(target.id)` | Tc20 | Tc1, Tc14, Tc15 |
| 30 | `hasManager` | Tc14 | Tc1, Tc15 |
| 33 | còn nhân sự chưa chuyển | Tc1 | Tc1, Tc15 |

*Bảng ca kiểm thử C3* (đường đi trên đồ thị C3; `Tc3 … Tc12`, `Tc14`, `Tc15` giữ đường ở mục d, chỉ thay đỉnh `2` bằng `2a → 2b` và đỉnh `27` bằng `27a → 27b → 27c → 27d → 27e`):

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2a → 2b → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25,26 → 27a → 27b → 27c → 27d → 27e → 29 → 30 → 32 → 33 → 34 → 33 → 34 → 33 → 35..38 → end | `id` = Phòng Thiết bị (2 nhân sự), bộ D | `{ moved: 2, message: "Sáp nhập thành công" }` | Đúng như mong đợi |
| Tc2 | start → 1 → 2a → 2b → 3 → end | `id` = Trung tâm Tin học (`dissolved`) | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| Tc13 | start → 1 → 2a → 2b → 4 → … → 23 → 25,26 → 27a → 27b → 28 → end | `targetId` = Trung tâm Tin học (`dissolved`) | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |
| Tc16 | start → 1 → 2a → 3 → end | `id` = `"id-khong-ton-tai"`, bộ D | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| Tc17 | start → 1 → 2a → 2b → 4 → … → 23 → 25,26 → 27a → 28 → end | Phòng Thiết bị, `targetId` = `"id-khong-ton-tai"` | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |
| Tc18 | start → 1 → 2a → 2b → 4 → … → 23 → 25,26 → 27a → 27b → 27c → 28 → end | Phòng Thiết bị, `targetId` = Phòng thí nghiệm Phần mềm (đơn vị nút) | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |
| Tc19 | start → 1 → 2a → 2b → 4 → … → 23 → 25,26 → 27a → 27b → 27c → 27d → 28 → end | Phòng Thiết bị, `targetId` = Phòng Thiết bị (chính nó) | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |
| Tc20 | start → 1 → 2a → 2b → 4 → … → 23 → 25,26 → 27a → 27b → 27c → 27d → 27e → 28 → end | `id` = Khoa Cơ khí, `targetId` = Bộ môn Ô tô (đơn vị trực thuộc) | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |

(`4 → … → 23` viết tắt đoạn `4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23`.)

*Kết luận C3:* bộ 20 ca **{Tc1 … Tc20}** phủ 38/38 giá trị điều kiện con, đạt **C3 = 100%**.

**f) Kiểm thử vòng lặp (`for` ở câu 33)**

Số lần lặp = số nhân sự **trực tiếp** của đơn vị cần sáp nhập (danh sách do câu 32 trả về). Đặc tả không giới hạn số nhân sự; giả thiết một phòng có tối đa **n = 5** nhân sự, k = 3. Mọi ca dùng `id` = Phòng Thiết bị, `body` = bộ D (Đơn vị nhận Phòng Hành chính), chỉ thay số nhân sự. Đặt **Q** = `start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25,26 → 27 → 29 → 30 → 32 → 33`; ký hiệu `(34 → 33)×m` là thân vòng lặp chạy m lần.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| tcl0 | Q → 35..38 → end | Đơn vị có 0 nhân sự | `{ moved: 0, … }`; `moveEmployee` không được gọi | Đúng như mong đợi |
| tcl1 | Q → 34 → 33 → 35..38 → end | Đơn vị có 1 nhân sự | `{ moved: 1, … }` | Đúng như mong đợi |
| tcl2 | Q → (34 → 33)×2 → 35..38 → end | Đơn vị có 2 nhân sự | `{ moved: 2, … }` | Đúng như mong đợi |
| tclk (k = 3) | Q → (34 → 33)×3 → 35..38 → end | Đơn vị có 3 nhân sự | `{ moved: 3, … }` | Đúng như mong đợi |
| tcl(n−1) | Q → (34 → 33)×4 → 35..38 → end | Đơn vị có 4 nhân sự | `{ moved: 4, … }` | Đúng như mong đợi |
| tcln | Q → (34 → 33)×5 → 35..38 → end | Đơn vị có 5 nhân sự | `{ moved: 5, … }` | Đúng như mong đợi |
| tcl(n+1) | Q → (34 → 33)×6 → 35..38 → end | Đơn vị có 6 nhân sự | `{ moved: 6, … }` (mã không giới hạn số nhân sự) | Đúng như mong đợi |

*Kết luận vòng lặp:* bộ 7 ca **{tcl0 … tcl(n+1)}** phủ đủ 0, 1, 2, 3, 4, 5, 6 lần lặp; mỗi ca nhân sự thứ i được chuyển sang Phòng Hành chính đúng một lần, theo đúng thứ tự trong danh sách.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* tách từng câu lệnh thành 1 đỉnh (không gộp như CFG) và thêm đỉnh `1` làm `def` của hai tham số `id`, `body`; vòng `for (const emp of employees)` được hiểu như `while (còn nhân sự chưa duyệt) { emp = nhân sự tiếp theo; thân vòng lặp }` nên câu 33 tách thành đỉnh `34` (điều kiện lặp, Null) và đỉnh `35` (phép gán ngầm `emp`). Như vậy đỉnh `2 … 33` ứng với câu `1 … 32`, đỉnh `36 … 40` ứng với câu `34 … 38`; tổng cộng **40 đỉnh**. Các đỉnh `if` là đỉnh `Null` (`def = {}`, `c-use = {}`), biến điều kiện đặt ở `p-use` của hai cạnh ra. Đỉnh kết thúc là 4, 6, 8, 11, 13, 15, 17, 19, 21, 23, 25, 29, 32 (`throw`) và 40 (`return`). Các biến đối tượng / mảng (`body`, `unit`, `target`, `subtreeIds`, `employees`, `emp`) được xem như một biến đơn.

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `id`, `body` – def tham số |
| 2 | `const unit = await db.findUnit(id)` (câu 1) |
| 3 | `if (!unit \|\| unit.status !== "active")` (câu 2) |
| 4 | `throw new Error("Đơn vị này không còn hoạt động")` (câu 3) |
| 5 | `if (!body.effectiveOn)` (câu 4) |
| 6 | `throw ...` (câu 5) |
| 7 | `if (!isValidDate(body.effectiveOn))` (câu 6) |
| 8 | `throw ...` (câu 7) |
| 9 | `const decisionNo = body.decisionNo.trim()` (câu 8) |
| 10 | `if (!decisionNo)` (câu 9) |
| 11 | `throw ...` (câu 10) |
| 12 | `if (!isValidDecisionNo(decisionNo))` (câu 11) |
| 13 | `throw ...` (câu 12) |
| 14 | `if (decisionNo.length > 50)` (câu 13) |
| 15 | `throw ...` (câu 14) |
| 16 | `if (!body.decisionDate)` (câu 15) |
| 17 | `throw ...` (câu 16) |
| 18 | `if (!isValidDate(body.decisionDate))` (câu 17) |
| 19 | `throw ...` (câu 18) |
| 20 | `if (!body.decisionFile)` (câu 19) |
| 21 | `throw ...` (câu 20) |
| 22 | `if (!isMergeReason(body.reason))` (câu 21) |
| 23 | `throw ...` (câu 22) |
| 24 | `if (!body.targetId)` (câu 23) |
| 25 | `throw ...` (câu 24) |
| 26 | `const target = await db.findUnit(body.targetId)` (câu 25) |
| 27 | `const subtreeIds = await db.findSubtreeIds(id)` (câu 26) |
| 28 | `if (!target \|\| … \|\| subtreeIds.includes(target.id))` (câu 27) |
| 29 | `throw new Error("Đơn vị nhận sáp nhập không hợp lệ")` (câu 28) |
| 30 | `const hasManager = await db.hasActiveManager(id)` (câu 29) |
| 31 | `if (hasManager)` (câu 30) |
| 32 | `throw ...` (câu 31) |
| 33 | `const employees = await db.findEmployees(id)` (câu 32) |
| 34 | điều kiện lặp `for … of employees`: còn nhân sự chưa duyệt (câu 33) |
| 35 | `emp` = nhân sự tiếp theo của `employees` (câu 33, phép gán ngầm) |
| 36 | `await db.moveEmployee(emp.id, target.id)` (câu 34) |
| 37 | `await db.moveChildren(id, target.id)` (câu 35) |
| 38 | `await db.updateStatus(id, "merged")` (câu 36) |
| 39 | `await db.insertHistory(id, "MERGE", { targetId: target.id, decisionNo, decisionDate: body.decisionDate, effectiveOn: body.effectiveOn })` (câu 37) |
| 40 | `return { moved: employees.length, message: "Sáp nhập thành công" }` (câu 38) |

```mermaid
flowchart TD
    n1["1: id, body"] --> n2["2: unit = findUnit(id)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!unit OR status ≠ active"| n4(["4: throw"])
    n3 -->|"~(...)"| n5{"5: Null"}
    n5 -->|"!body.effectiveOn"| n6(["6: throw"])
    n5 -->|"body.effectiveOn"| n7{"7: Null"}
    n7 -->|"!isValidDate(effectiveOn)"| n8(["8: throw"])
    n7 -->|"isValidDate(effectiveOn)"| n9["9: decisionNo = body.decisionNo.trim()"]
    n9 --> n10{"10: Null"}
    n10 -->|"!decisionNo"| n11(["11: throw"])
    n10 -->|"decisionNo"| n12{"12: Null"}
    n12 -->|"!isValidDecisionNo"| n13(["13: throw"])
    n12 -->|"isValidDecisionNo"| n14{"14: Null"}
    n14 -->|"length > 50"| n15(["15: throw"])
    n14 -->|"length <= 50"| n16{"16: Null"}
    n16 -->|"!body.decisionDate"| n17(["17: throw"])
    n16 -->|"body.decisionDate"| n18{"18: Null"}
    n18 -->|"!isValidDate(decisionDate)"| n19(["19: throw"])
    n18 -->|"isValidDate(decisionDate)"| n20{"20: Null"}
    n20 -->|"!body.decisionFile"| n21(["21: throw"])
    n20 -->|"body.decisionFile"| n22{"22: Null"}
    n22 -->|"!isMergeReason"| n23(["23: throw"])
    n22 -->|"isMergeReason"| n24{"24: Null"}
    n24 -->|"!body.targetId"| n25(["25: throw"])
    n24 -->|"body.targetId"| n26["26: target = findUnit(body.targetId)"]
    n26 --> n27["27: subtreeIds = findSubtreeIds(id)"]
    n27 --> n28{"28: Null"}
    n28 -->|"ĐV nhận không hợp lệ"| n29(["29: throw"])
    n28 -->|"~(ĐV nhận không hợp lệ)"| n30["30: hasManager = hasActiveManager(id)"]
    n30 --> n31{"31: Null"}
    n31 -->|"hasManager"| n32(["32: throw"])
    n31 -->|"~hasManager"| n33["33: employees = findEmployees(id)"]
    n33 --> n34{"34: Null"}
    n34 -->|"còn nhân sự"| n35["35: emp = nhân sự tiếp theo"]
    n35 --> n36["36: moveEmployee(emp.id, target.id)"]
    n36 --> n34
    n34 -->|"~(còn nhân sự)"| n37["37: moveChildren(id, target.id)"]
    n37 --> n38["38: updateStatus(id, merged)"]
    n38 --> n39["39: insertHistory(id, MERGE, ...)"]
    n39 --> n40(["40: return"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {id, body} | {} |
| 2 | {unit} | {id} |
| 9 | {decisionNo} | {body} |
| 26 | {target} | {body} |
| 27 | {subtreeIds} | {id} |
| 30 | {hasManager} | {id} |
| 33 | {employees} | {id} |
| 35 | {emp} | {employees} |
| 36 | {} | {emp, target} |
| 37 | {} | {id, target} |
| 38 | {} | {id} |
| 39 | {} | {id, target, decisionNo, body} |
| 40 | {} | {employees} |
| 3..8, 10..25, 28, 29, 31, 32, 34 | {} | {} |

*Bảng 2 – điều kiện và p-use của các cạnh* (các cạnh `(1,2)`, `(2,3)`, `(9,10)`, `(26,27)`, `(27,28)`, `(30,31)`, `(33,34)`, `(35,36)`, `(36,34)`, `(37,38)`, `(38,39)`, `(39,40)` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (3, 4) / (3, 5) | `!unit \|\| unit.status !== "active"` / `~(…)` | {unit} |
| (5, 6) / (5, 7) | `!body.effectiveOn` / `~(!body.effectiveOn)` | {body} |
| (7, 8) / (7, 9) | `!isValidDate(body.effectiveOn)` / `~(…)` | {body} |
| (10, 11) / (10, 12) | `!decisionNo` / `~(!decisionNo)` | {decisionNo} |
| (12, 13) / (12, 14) | `!isValidDecisionNo(decisionNo)` / `~(…)` | {decisionNo} |
| (14, 15) / (14, 16) | `decisionNo.length > 50` / `~(…)` | {decisionNo} |
| (16, 17) / (16, 18) | `!body.decisionDate` / `~(…)` | {body} |
| (18, 19) / (18, 20) | `!isValidDate(body.decisionDate)` / `~(…)` | {body} |
| (20, 21) / (20, 22) | `!body.decisionFile` / `~(…)` | {body} |
| (22, 23) / (22, 24) | `!isMergeReason(body.reason)` / `~(…)` | {body} |
| (24, 25) / (24, 26) | `!body.targetId` / `~(!body.targetId)` | {body} |
| (28, 29) / (28, 30) | `!target \|\| target.status !== "active" \|\| target.isLeaf \|\| target.id === id \|\| subtreeIds.includes(target.id)` / `~(…)` | {target, id, subtreeIds} |
| (31, 32) / (31, 33) | `hasManager` / `~hasManager` | {hasManager} |
| (34, 35) / (34, 37) | còn nhân sự chưa duyệt trong `employees` / `~(…)` | {employees} |

*Các biến:* hàm có **9 biến** – hai tham số `id`, `body` (1) và bảy biến cục bộ `unit` (2), `decisionNo` (9), `target` (26), `subtreeIds` (27), `hasManager` (30), `employees` (33), `emp` (35).

*Các cặp def – use và du-path theo từng biến* (du-path tới c-use là simple path, du-path tới p-use là loop-free path rồi đi qua cạnh p-use):

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | `id` | 1 | c-use đỉnh 2 | 1-2 |
| 2 | `id` | 1 | c-use đỉnh 27 | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27 |
| 3 | `id` | 1 | p-use (28,29) / (28,30) | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27-28-29 / 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27-28-30 |
| 4 | `id` | 1 | c-use đỉnh 30 | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27-28-30 |
| 5 | `id` | 1 | c-use đỉnh 33 | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27-28-30-31-33 |
| 6 | `id` | 1 | c-use đỉnh 37 | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27-28-30-31-33-34-37 |
| 7 | `id` | 1 | c-use đỉnh 38 | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27-28-30-31-33-34-37-38 |
| 8 | `id` | 1 | c-use đỉnh 39 | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27-28-30-31-33-34-37-38-39 |
| 9 | `body` | 1 | p-use (5,6) / (5,7) | 1-2-3-5-6 / 1-2-3-5-7 |
| 10 | `body` | 1 | p-use (7,8) / (7,9) | 1-2-3-5-7-8 / 1-2-3-5-7-9 |
| 11 | `body` | 1 | c-use đỉnh 9 | 1-2-3-5-7-9 |
| 12 | `body` | 1 | p-use (16,17) / (16,18) | 1-2-3-5-7-9-10-12-14-16-17 / 1-2-3-5-7-9-10-12-14-16-18 |
| 13 | `body` | 1 | p-use (18,19) / (18,20) | 1-2-3-5-7-9-10-12-14-16-18-19 / 1-2-3-5-7-9-10-12-14-16-18-20 |
| 14 | `body` | 1 | p-use (20,21) / (20,22) | 1-2-3-5-7-9-10-12-14-16-18-20-21 / 1-2-3-5-7-9-10-12-14-16-18-20-22 |
| 15 | `body` | 1 | p-use (22,23) / (22,24) | 1-2-3-5-7-9-10-12-14-16-18-20-22-23 / 1-2-3-5-7-9-10-12-14-16-18-20-22-24 |
| 16 | `body` | 1 | p-use (24,25) / (24,26) | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-25 / 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26 |
| 17 | `body` | 1 | c-use đỉnh 26 | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26 |
| 18 | `body` | 1 | c-use đỉnh 39 | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27-28-30-31-33-34-37-38-39 |
| 19 | `unit` | 2 | p-use (3,4) / (3,5) | 2-3-4 / 2-3-5 |
| 20 | `decisionNo` | 9 | p-use (10,11) / (10,12) | 9-10-11 / 9-10-12 |
| 21 | `decisionNo` | 9 | p-use (12,13) / (12,14) | 9-10-12-13 / 9-10-12-14 |
| 22 | `decisionNo` | 9 | p-use (14,15) / (14,16) | 9-10-12-14-15 / 9-10-12-14-16 |
| 23 | `decisionNo` | 9 | c-use đỉnh 39 | 9-10-12-14-16-18-20-22-24-26-27-28-30-31-33-34-37-38-39 |
| 24 | `target` | 26 | p-use (28,29) / (28,30) | 26-27-28-29 / 26-27-28-30 |
| 25 | `target` | 26 | c-use đỉnh 36 | 26-27-28-30-31-33-34-35-36 |
| 26 | `target` | 26 | c-use đỉnh 37 | 26-27-28-30-31-33-34-37 |
| 27 | `target` | 26 | c-use đỉnh 39 | 26-27-28-30-31-33-34-37-38-39 |
| 28 | `subtreeIds` | 27 | p-use (28,29) / (28,30) | 27-28-29 / 27-28-30 |
| 29 | `hasManager` | 30 | p-use (31,32) / (31,33) | 30-31-32 / 30-31-33 |
| 30 | `employees` | 33 | p-use (34,35) / (34,37) | 33-34-35 / 33-34-37 |
| 31 | `employees` | 33 | c-use đỉnh 35 | 33-34-35 |
| 32 | `employees` | 33 | c-use đỉnh 40 | 33-34-37-38-39-40 |
| 33 | `emp` | 35 | c-use đỉnh 36 | 35-36 |

*Kiểm tra def-clear và bất thường:* `id`, `body`, `unit`, `decisionNo`, `target`, `subtreeIds`, `hasManager`, `employees` chỉ được gán một lần nên mọi đường từ def tới use đều def-clear, kể cả đường đi qua vòng lặp (ví dụ 33-34-35-36-34-37-38-39-40 vẫn def-clear với `employees`). `emp` được gán lại ở đỉnh 35 mỗi vòng, nhưng giữa hai lần gán luôn có c-use ở đỉnh 36 (chuỗi d – r – d), nên không có bất thường "gán rồi gán tiếp"; du-path 35-36 là def-clear. Không biến nào được dùng trước khi gán, không def nào không có use → không có bất thường dòng dữ liệu. Mọi du-path tới c-use ở đỉnh 37, 38, 39, 40 và p-use (34,37) đi thẳng `34 → 37` (simple path không lặp lại đỉnh 34), nên chỉ được phủ bởi đường có vòng lặp chạy 0 lần.

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):
- **P1** = 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27-28-30-31-33-34-35-36-34-35-36-34-37-38-39-40 (sáp nhập đơn vị có 2 nhân sự, vòng lặp chạy 2 lần)
- **P2** = 1-2-3-4 (đơn vị không hoạt động)
- **P3** = 1-2-3-5-6 (trống Ngày hiệu lực)
- **P4** = 1-2-3-5-7-8 (Ngày hiệu lực không hợp lệ)
- **P5** = 1-2-3-5-7-9-10-11 (trống Số quyết định)
- **P6** = 1-2-3-5-7-9-10-12-13 (Số quyết định có ký tự không hợp lệ)
- **P7** = 1-2-3-5-7-9-10-12-14-15 (Số quyết định > 50 ký tự)
- **P8** = 1-2-3-5-7-9-10-12-14-16-17 (trống Ngày quyết định)
- **P9** = 1-2-3-5-7-9-10-12-14-16-18-19 (Ngày quyết định không hợp lệ)
- **P10** = 1-2-3-5-7-9-10-12-14-16-18-20-21 (chưa đính kèm file)
- **P11** = 1-2-3-5-7-9-10-12-14-16-18-20-22-23 (chưa chọn lý do)
- **P12** = 1-2-3-5-7-9-10-12-14-16-18-20-22-24-25 (trống Đơn vị nhận)
- **P13** = 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27-28-29 (Đơn vị nhận không hợp lệ)
- **P14** = 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27-28-30-31-32 (còn chức vụ quản lý)
- **P15** = 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27-28-30-31-33-34-37-38-39-40 (sáp nhập đơn vị không có nhân sự trực tiếp, vòng lặp chạy 0 lần)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `id` | {P1}: `P1` chứa `1-2` (def tại 1 tới c-use đầu tiên tại 2). | {P1}: `P1` có đường def-clear từ 1 tới đủ 7 c-use tại 2, 27, 30, 33, 37, 38, 39. | {P1, P13}: `P1` phủ `(28,30)`, `(28,29)` chỉ có ở `P13`. | {P1, P13, P15}: 3 du-path tới 37, 38, 39 đi thẳng `34-37` nên chỉ có ở `P15`. |
| `body` | {P1}: `P1` chứa `1-2-3-5-7` tới p-use đầu tiên. | {P1}: `P1` đi qua đủ 3 c-use tại 9, 26, 39. | {P1, P3, P4, P8, P9, P10, P11, P12}: 7 đường lỗi phủ 7 cạnh Đúng `(5,6)`, `(7,8)`, `(16,17)`, `(18,19)`, `(20,21)`, `(22,23)`, `(24,25)`; `P1` phủ 7 cạnh Sai. | {P1, P3, P4, P8, P9, P10, P11, P12, P15}: thêm `P15` cho du-path tới 39 qua `34-37`. |
| `unit` | {P1}: `P1` chứa `2-3-5`. | không áp dụng – không có c-use. | {P1, P2}: `(3,5)` ở `P1`, `(3,4)` chỉ có ở `P2`. | {P1, P2}: đúng 2 du-path `2-3-4`, `2-3-5`. |
| `decisionNo` | {P1}: `P1` chứa `9-10-12`. | {P1}: `P1` có đường def-clear tới c-use duy nhất tại 39. | {P1, P5, P6, P7}: `P5` phủ `(10,11)`, `P6` phủ `(12,13)`, `P7` phủ `(14,15)`, `P1` phủ 3 cạnh Sai. | {P1, P5, P6, P7, P15}: du-path tới 39 chỉ có ở `P15`. |
| `target` | {P1}: `P1` chứa `26-27-28-30`. | {P1}: `P1` đi qua đủ 3 c-use tại 36, 37, 39. | {P1, P13}: `(28,30)` ở `P1`, `(28,29)` ở `P13`. | {P1, P13, P15}: du-path tới 36 có ở `P1`; du-path tới 37, 39 (qua `34-37`) chỉ có ở `P15`. |
| `subtreeIds` | {P1}: `P1` chứa `27-28-30`. | không áp dụng – không có c-use. | {P1, P13} | {P1, P13}: đúng 2 du-path `27-28-29`, `27-28-30`. |
| `hasManager` | {P1}: `P1` chứa `30-31-33`. | không áp dụng – không có c-use. | {P1, P14}: `(31,33)` ở `P1`, `(31,32)` ở `P14`. | {P1, P14} |
| `employees` | {P1}: `P1` chứa `33-34-35`. | {P1}: `P1` chứa `33-34-35` và đường def-clear `33-…-34-37-38-39-40`. | {P1}: `P1` đi qua cả `(34,35)` và `(34,37)`. | {P1, P15}: du-path `33-34-37` và `33-34-37-38-39-40` (vòng lặp 0 lần) chỉ có ở `P15`. |
| `emp` | {P1}: `P1` chứa `35-36`. | {P1} | không áp dụng – không có p-use. | {P1}: du-path duy nhất `35-36`. |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:* lấy hội điều kiện các cạnh dọc theo từng đường `P1 … P15`, rút gọn sang dạng khẳng định rồi đối chiếu dữ liệu mẫu để chọn nghiệm. Ký hiệu `hợpLệ(X2..X6)` là hội các điều kiện Sai của 10 điểm `5 … 22` (mọi trường X2–X6 hợp lệ), `ĐVNhậnHợpLệ` là `target && target.status === "active" && !target.isLeaf && target.id !== id && !subtreeIds.includes(target.id)`.

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `unit && unit.status === "active" && hợpLệ(X2..X6) && body.targetId && ĐVNhậnHợpLệ && !hasManager && employees.length = 2` | Phòng Thiết bị (2 nhân sự), bộ D |
| P2 | `!unit \|\| unit.status !== "active"` | Trung tâm Tin học, bộ D |
| P3 | `unit.status === "active" && !body.effectiveOn` | Phòng Thiết bị, `effectiveOn` = `""` |
| P4 | `… && body.effectiveOn && !isValidDate(body.effectiveOn)` | `effectiveOn` = `"14-02-2026"` |
| P5 | `… && isValidDate(body.effectiveOn) && !decisionNo` | `decisionNo` = `""` |
| P6 | `… && decisionNo && !isValidDecisionNo(decisionNo)` | `decisionNo` = `"2150/QĐ-ĐHTL@2026"` |
| P7 | `… && isValidDecisionNo(decisionNo) && decisionNo.length > 50` | `decisionNo` = 51 ký tự |
| P8 | `… && decisionNo.length <= 50 && !body.decisionDate` | `decisionDate` = `""` |
| P9 | `… && body.decisionDate && !isValidDate(body.decisionDate)` | `decisionDate` = `"16-01-2026"` |
| P10 | `… && isValidDate(body.decisionDate) && !body.decisionFile` | `decisionFile` = `""` |
| P11 | `… && body.decisionFile && !isMergeReason(body.reason)` | `reason` = `""` |
| P12 | `… && isMergeReason(body.reason) && !body.targetId` | `targetId` = `""` |
| P13 | `… && body.targetId && ~ĐVNhậnHợpLệ` | `targetId` = Trung tâm Tin học |
| P14 | `… && ĐVNhậnHợpLệ && hasManager` | Phòng Đào tạo, bộ D |
| P15 | `… && ĐVNhậnHợpLệ && !hasManager && employees.length = 0` | Khoa Cơ khí → Khoa Điện - Điện tử, `reason` = `"Khác"` |

| Mã ca | Đường đi | Đầu vào chính | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
|---|---|---|---|---|---|
| DF1 | P1 | Phòng Thiết bị (2 nhân sự), bộ D | `{ moved: 2, message: "Sáp nhập thành công" }` | Đúng như mong đợi | All-defs cả 9 biến; All-c-uses cả 6 biến có c-use (`id`, `body`, `decisionNo`, `target`, `employees`, `emp`); All-p-uses `employees`; các cạnh Sai của mọi điểm rẽ nhánh |
| DF2 | P2 | Trung tâm Tin học, bộ D | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi | p-use (3,4) của `unit` |
| DF3 | P3 | `effectiveOn` = `""` | Lỗi "Ngày hiệu lực không được để trống" | Đúng như mong đợi | p-use (5,6) của `body` |
| DF4 | P4 | `effectiveOn` = `"14-02-2026"` | Lỗi "Ngày hiệu lực không hợp lệ" | Đúng như mong đợi | p-use (7,8) của `body` |
| DF5 | P5 | `decisionNo` = `""` | Lỗi "Số quyết định không được để trống" | Đúng như mong đợi | p-use (10,11) của `decisionNo` |
| DF6 | P6 | `decisionNo` = `"2150/QĐ-ĐHTL@2026"` | Lỗi "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" | Đúng như mong đợi | p-use (12,13) của `decisionNo` |
| DF7 | P7 | `decisionNo` = 51 ký tự | Lỗi "Số quyết định không được vượt quá 50 ký tự" | Đúng như mong đợi | p-use (14,15) của `decisionNo` |
| DF8 | P8 | `decisionDate` = `""` | Lỗi "Ngày quyết định không được để trống" | Đúng như mong đợi | p-use (16,17) của `body` |
| DF9 | P9 | `decisionDate` = `"16-01-2026"` | Lỗi "Ngày quyết định không hợp lệ" | Đúng như mong đợi | p-use (18,19) của `body` |
| DF10 | P10 | `decisionFile` = `""` | Lỗi "Vui lòng đính kèm file quyết định" | Đúng như mong đợi | p-use (20,21) của `body` |
| DF11 | P11 | `reason` = `""` | Lỗi "Vui lòng chọn lý do sáp nhập" | Đúng như mong đợi | p-use (22,23) của `body` |
| DF12 | P12 | `targetId` = `""` | Lỗi "Đơn vị nhận sáp nhập không được để trống" | Đúng như mong đợi | p-use (24,25) của `body` |
| DF13 | P13 | `targetId` = Trung tâm Tin học | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi | p-use (28,29) của `id`, `target`, `subtreeIds` |
| DF14 | P14 | Phòng Đào tạo, bộ D | Lỗi "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." | Đúng như mong đợi | p-use (31,32) của `hasManager` |
| DF15 | P15 | Khoa Cơ khí → Khoa Điện - Điện tử, `reason` = `"Khác"` | `{ moved: 0, message: "Sáp nhập thành công" }`; chuyển 2 đơn vị con | Đúng như mong đợi | Du-path qua `34-37` của `id`, `body`, `decisionNo`, `target`, `employees` |

*Kết luận dòng dữ liệu:* bộ 15 ca **{DF1 … DF15}** (trùng `Tc1 … Tc15`) đạt **All-du-paths** cho cả 9 biến, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

*Dòng tổng hợp đề xuất (thay dòng UC 1.12 trong bảng "Tổng hợp kiểm thử hộp trắng"):*

| 1.12 Sáp nhập đơn vị tổ chức nhân sự | `mergeOrgUnit()` | 20 + 7 vòng lặp = 27 | 38/38 = 100% | 28/28 = 100% | 38/38 = 100% | V(G) = 15; 9 biến, 15 ca DF (trùng Tc1..Tc15) – All-du-paths |

#### Kiểm thử đơn vị

*Đơn vị kiểm thử:* hàm `mergeOrgUnit(id, body)` (mã đầy đủ theo đặc tả UC 1.12); mã kiểm thử nằm trong khối `describe("mergeOrgUnit …")`. Lớp CSDL `db` được thay bằng stub (`vi.mock`); các hàm xử lý thuần `isValidDate`, `isValidDecisionNo`, `isMergeReason` dùng bản cài đặt thật theo đặc tả, theo quy ước hộp trắng mỗi lời gọi chỉ là một câu lệnh và thân các hàm này nằm ngoài đơn vị.

**a) Mã nguồn đơn vị cần kiểm thử** (chép từ mục a) phần hộp trắng UC 1.12, cùng 38 câu lệnh và đánh số; chỉ thêm `export` và khai báo kiểu)

```ts
export async function mergeOrgUnit(id: string, body: any) {
  const unit = await db.findUnit(id);                                    // 1
  if (!unit || unit.status !== "active")                                 // 2
    throw new Error("Đơn vị này không còn hoạt động");                   // 3
  if (!body.effectiveOn)                                                 // 4
    throw new Error("Ngày hiệu lực không được để trống");                // 5
  if (!isValidDate(body.effectiveOn))                                    // 6
    throw new Error("Ngày hiệu lực không hợp lệ");                       // 7
  const decisionNo = body.decisionNo.trim();                             // 8
  if (!decisionNo)                                                       // 9
    throw new Error("Số quyết định không được để trống");                // 10
  if (!isValidDecisionNo(decisionNo))                                    // 11
    throw new Error("Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"); // 12
  if (decisionNo.length > 50)                                            // 13
    throw new Error("Số quyết định không được vượt quá 50 ký tự");       // 14
  if (!body.decisionDate)                                                // 15
    throw new Error("Ngày quyết định không được để trống");              // 16
  if (!isValidDate(body.decisionDate))                                   // 17
    throw new Error("Ngày quyết định không hợp lệ");                     // 18
  if (!body.decisionFile)                                                // 19
    throw new Error("Vui lòng đính kèm file quyết định");                // 20
  if (!isMergeReason(body.reason))                                       // 21
    throw new Error("Vui lòng chọn lý do sáp nhập");                     // 22
  if (!body.targetId)                                                    // 23
    throw new Error("Đơn vị nhận sáp nhập không được để trống");         // 24
  const target = await db.findUnit(body.targetId);                       // 25
  const subtreeIds = await db.findSubtreeIds(id);                        // 26
  if (!target || target.status !== "active" || target.isLeaf || target.id === id || subtreeIds.includes(target.id)) // 27
    throw new Error("Đơn vị nhận sáp nhập không hợp lệ");                // 28
  const hasManager = await db.hasActiveManager(id);                      // 29
  if (hasManager)                                                        // 30
    throw new Error("Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập."); // 31
  const employees = await db.findEmployees(id);                          // 32
  for (const emp of employees) {                                         // 33
    await db.moveEmployee(emp.id, target.id);                            // 34
  }
  await db.moveChildren(id, target.id);                                  // 35
  await db.updateStatus(id, "merged");                                   // 36
  await db.insertHistory(id, "MERGE", { targetId: target.id, decisionNo, decisionDate: body.decisionDate, effectiveOn: body.effectiveOn }); // 37
  return { moved: employees.length, message: "Sáp nhập thành công" };    // 38
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm tham số `id` (đơn vị cần sáp nhập – X1), `body` (`effectiveOn`, `decisionNo`, `decisionDate`, `decisionFile`, `reason`, `targetId` – X2…X7) và **giá trị do stub trả về** ở câu 1, 25 (`db.findUnit` – hai câu dùng chung một stub nên "CSDL giả" phải có cả đơn vị cần sáp nhập lẫn Đơn vị nhận), 26 (`db.findSubtreeIds`), 29 (`db.hasActiveManager`) và 32 (`db.findEmployees` – danh sách nhân sự trực tiếp, **quyết định số lần lặp** của câu 33). Hàm `givenOrgData()` dựng "CSDL giả" theo *CSDL có sẵn* của hộp đen UC 1.12: Phòng Thiết bị (2 nhân sự `CB2026011`, `CB2026013`), Khoa Cơ khí (không có nhân sự trực tiếp, 2 đơn vị con Bộ môn Kỹ thuật cơ khí, Bộ môn Ô tô), Phòng Hành chính, Khoa Điện - Điện tử (đang hoạt động), Phòng Đào tạo (còn "Trưởng phòng"), Trung tâm Tin học (`dissolved`), Phòng Quản trị (`merged`), Phòng thí nghiệm Phần mềm (đơn vị nút, `isLeaf: true`).

*Đầu ra của đơn vị* là giá trị `return` ở câu 38 (`{ moved, message: "Sáp nhập thành công" }`) hoặc lỗi `throw` ở 13 câu `3, 5, 7, 10, 12, 14, 16, 18, 20, 22, 24, 28, 31`. Ngoài ra kiểm tra **tác dụng phụ**: các lời gọi ghi ở câu 34–37 (`moveEmployee` – bao nhiêu lần, với nhân sự nào; `moveChildren`; `updateStatus(id, "merged")`; `insertHistory(id, "MERGE", …)`) có xảy ra hay không và nhận tham số gì.

| Điểm quyết định | Đầu vào làm điều kiện Đúng (tham số + stub) | Đầu ra khi Đúng | Ca Đúng | Ca Sai |
| :--- | :--- | :--- | :--- | :--- |
| 2a `!unit` | `id` = `id-khong-ton-tai` ⇒ `findUnit` → `undefined` | Câu 3: "Đơn vị này không còn hoạt động" | UT_16 | UT_01 |
| 2b `unit.status !== "active"` | `id` = Trung tâm Tin học ⇒ `status: "dissolved"` | Câu 3 (như trên) | UT_02 | UT_01 |
| 4 `!body.effectiveOn` | `effectiveOn` = `""` | Câu 5: "Ngày hiệu lực không được để trống" | UT_03 | UT_01 |
| 6 `!isValidDate(body.effectiveOn)` | `effectiveOn` = `"14-02-2026"` | Câu 7: "Ngày hiệu lực không hợp lệ" | UT_04 | UT_01 |
| 9 `!decisionNo` | `decisionNo` = `""` | Câu 10: "Số quyết định không được để trống" | UT_05 | UT_01 |
| 11 `!isValidDecisionNo(decisionNo)` | `decisionNo` = `"2150/QĐ-ĐHTL@2026"` | Câu 12: "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" | UT_06 | UT_01 |
| 13 `decisionNo.length > 50` | `decisionNo` = bộ D + `X×26` (51 ký tự) | Câu 14: "Số quyết định không được vượt quá 50 ký tự" | UT_07 | UT_01 |
| 15 `!body.decisionDate` | `decisionDate` = `""` | Câu 16: "Ngày quyết định không được để trống" | UT_08 | UT_01 |
| 17 `!isValidDate(body.decisionDate)` | `decisionDate` = `"16-01-2026"` | Câu 18: "Ngày quyết định không hợp lệ" | UT_09 | UT_01 |
| 19 `!body.decisionFile` | `decisionFile` = `""` | Câu 20: "Vui lòng đính kèm file quyết định" | UT_10 | UT_01 |
| 21 `!isMergeReason(body.reason)` | `reason` = `""` | Câu 22: "Vui lòng chọn lý do sáp nhập" | UT_11 | UT_01 |
| 23 `!body.targetId` | `targetId` = `""` | Câu 24: "Đơn vị nhận sáp nhập không được để trống" | UT_12 | UT_01 |
| 27a `!target` | `targetId` = `id-khong-ton-tai` ⇒ `findUnit` → `undefined` | Câu 28: "Đơn vị nhận sáp nhập không hợp lệ" | UT_17 | UT_01 |
| 27b `target.status !== "active"` | `targetId` = Trung tâm Tin học (`dissolved`) | Câu 28 | UT_13 | UT_01 |
| 27c `target.isLeaf` | `targetId` = Phòng thí nghiệm Phần mềm (`isLeaf: true`) | Câu 28 | UT_18 | UT_01 |
| 27d `target.id === id` | `targetId` = `id` = Phòng Thiết bị | Câu 28 | UT_19 | UT_01 |
| 27e `subtreeIds.includes(target.id)` | `id` = Khoa Cơ khí, `targetId` = Bộ môn Ô tô ⇒ `findSubtreeIds` → `[u-bmktck, u-oto]` | Câu 28 | UT_20 | UT_01 |
| 30 `hasManager` | `id` = Phòng Đào tạo ⇒ `hasActiveManager` → `true` | Câu 31: "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." | UT_14 | UT_01 |
| 33 còn nhân sự | `findEmployees` → 2 nhân sự (Đúng 2 lần rồi Sai) / `[]` (Sai ngay) | Câu 34 gọi `moveEmployee` cho từng nhân sự | UT_01 | UT_01, UT_15 |
| 33 – số lần lặp m = 0…6 | `findEmployees` → m nhân sự (n = 5, k = 3) | `{ moved: m, … }`; `moveEmployee` gọi đúng m lần, đúng thứ tự | UT_tcl0 … tcl(n+1) | – |

Bộ 20 test đi đúng 20 đường đi của hộp trắng: **UT_UC1.12_k đi đường Tck** (k = 1…20); UT_01…UT_15 cũng là DF1–DF15 của kiểm thử dòng dữ liệu, 7 test `tcl…` cài đặt bảng kiểm thử vòng lặp mục f. Vì vậy bộ test giữ được **C1 = C2 = C3 = 100%**, **V(G) = 15 đường cơ sở** và **All-du-paths** đã chứng minh ở phần hộp trắng. Các câu 29–31 (`RB4`) chỉ chạy khi mọi trường hợp lệ: UT_12, UT_13 khẳng định thêm `hasActiveManager` **chưa** được gọi.

*Dữ liệu kiểm thử lấy từ đâu:*
- **Từ hộp đen (18/20 ca):** mỗi ca lấy đúng giá trị bị thay ở cột *Dữ liệu kiểm thử* của một ca hộp đen đi đúng đường Tc tương ứng; các trường còn lại giữ **bộ D** (`14/02/2026`, `2150/QĐ-ĐHTL-TCCB-SN-2026`, `16/01/2026`, `QD_2150_SapNhap.pdf`, `Sáp nhập`, Phòng Hành chính). Thông báo lỗi mong đợi chép nguyên văn cột *Kết quả mong đợi*. Các ca TC_UC1.12_18, 19, 20, 36 trên giao diện chỉ quan sát được "không có trong danh sách"; ở mức đơn vị dữ liệu này được gửi thẳng vào hàm để kiểm tra lần kiểm tra lại phía máy chủ (`RB7`) và đầu ra mong đợi là thông báo máy chủ "Đơn vị nhận sáp nhập không hợp lệ".
- **Bổ sung từ hộp trắng (2 ca + 7 ca vòng lặp):** UT_16 (đơn vị không tồn tại) và UT_17 (Đơn vị nhận không tồn tại) cần cho 2a, 27a = Đúng nhưng không tạo được qua giao diện; 7 ca vòng lặp thay số nhân sự của Phòng Thiết bị (0…6).
- Các ca hộp đen khác chỉ đi lại nhánh đã có test nên không viết thêm: TC_UC1.12_02 (đơn vị đã sáp nhập) cùng nhánh 2b với UT_02; TC_UC1.12_06, 07 (ngày `00`, `29/02`) cùng nhánh với UT_04; TC_UC1.12_13, 14 cùng nhánh với UT_09; TC_UC1.12_38 (chỉ khoảng trắng) cùng nhánh với UT_05; TC_UC1.12_39 (khoảng trắng ở giữa) cùng nhánh với UT_06; TC_UC1.12_41 (hai trường sai) cùng đường với UT_03; TC_UC1.12_23–34, 37, 40 (các giá trị hợp lệ, biên và đơn vị có cả nhân sự lẫn đơn vị con) cùng đường với UT_01. Riêng TC_UC1.12_03 (nhấn "Hủy", `RB2`) xử lý trên giao diện, không gọi hàm.

**c) Bảng ca kiểm thử**

Ngoài đầu ra ghi trong bảng, mọi ca lỗi còn khẳng định **không thay đổi dữ liệu** (`expectNoChange()`: không gọi `moveEmployee`, `moveChildren`, `updateStatus`, `insertHistory`).

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (khác bộ D) | Giá trị stub quyết định nhánh | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.12_01 | Tc1 / DF1 | TC_UC1.12_22 | `id` = `u-ptb` (Phòng Thiết bị), bộ D | `findUnit` → Phòng Thiết bị, Phòng Hành chính (`active`); `findSubtreeIds` → `[]`; `hasActiveManager` → `false`; `findEmployees` → `[CB2026011, CB2026013]` | Trả về `{ moved: 2, message: "Sáp nhập thành công" }`; `moveEmployee` lần 1 `("CB2026011", "u-phc")`, lần 2 `("CB2026013", "u-phc")`; `moveChildren("u-ptb", "u-phc")`; `updateStatus("u-ptb", "merged")`; `insertHistory("u-ptb", "MERGE", { targetId: "u-phc", decisionNo, decisionDate, effectiveOn })` | Đạt |
| UT_UC1.12_02 | Tc2 / DF2 | TC_UC1.12_01 | `id` = `u-tth` (Trung tâm Tin học) | `findUnit` → `status: "dissolved"` | Lỗi "Đơn vị này không còn hoạt động" | Đạt |
| UT_UC1.12_03 | Tc3 / DF3 | TC_UC1.12_04 | `effectiveOn` = `""` | – (dừng trước khi tra Đơn vị nhận) | Lỗi "Ngày hiệu lực không được để trống" | Đạt |
| UT_UC1.12_04 | Tc4 / DF4 | TC_UC1.12_05 | `effectiveOn` = `"14-02-2026"` | – | Lỗi "Ngày hiệu lực không hợp lệ" | Đạt |
| UT_UC1.12_05 | Tc5 / DF5 | TC_UC1.12_08 | `decisionNo` = `""` | – | Lỗi "Số quyết định không được để trống" | Đạt |
| UT_UC1.12_06 | Tc6 / DF6 | TC_UC1.12_09 | `decisionNo` = `"2150/QĐ-ĐHTL@2026"` | – | Lỗi "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" | Đạt |
| UT_UC1.12_07 | Tc7 / DF7 | TC_UC1.12_10 | `decisionNo` = bộ D + `X×26` (51 ký tự) | – | Lỗi "Số quyết định không được vượt quá 50 ký tự" | Đạt |
| UT_UC1.12_08 | Tc8 / DF8 | TC_UC1.12_11 | `decisionDate` = `""` | – | Lỗi "Ngày quyết định không được để trống" | Đạt |
| UT_UC1.12_09 | Tc9 / DF9 | TC_UC1.12_12 | `decisionDate` = `"16-01-2026"` | – | Lỗi "Ngày quyết định không hợp lệ" | Đạt |
| UT_UC1.12_10 | Tc10 / DF10 | TC_UC1.12_15 | `decisionFile` = `""` | – | Lỗi "Vui lòng đính kèm file quyết định" | Đạt |
| UT_UC1.12_11 | Tc11 / DF11 | TC_UC1.12_16 | `reason` = `""` | – | Lỗi "Vui lòng chọn lý do sáp nhập" | Đạt |
| UT_UC1.12_12 | Tc12 / DF12 | TC_UC1.12_17 | `targetId` = `""` | – | Lỗi "Đơn vị nhận sáp nhập không được để trống"; `hasActiveManager` không được gọi | Đạt |
| UT_UC1.12_13 | Tc13 / DF13 | TC_UC1.12_18 | `targetId` = `u-tth` (Trung tâm Tin học) | `findUnit(u-tth)` → `status: "dissolved"` | Lỗi "Đơn vị nhận sáp nhập không hợp lệ"; `hasActiveManager` không được gọi | Đạt |
| UT_UC1.12_14 | Tc14 / DF14 | TC_UC1.12_21 | `id` = `u-pdt` (Phòng Đào tạo) | `hasActiveManager(u-pdt)` → `true` | Lỗi "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." | Đạt |
| UT_UC1.12_15 | Tc15 / DF15 | TC_UC1.12_35 | `id` = `u-ck` (Khoa Cơ khí), `targetId` = `u-ddt` (Khoa Điện - Điện tử), `reason` = `"Khác"` | `findEmployees(u-ck)` → `[]` | Trả về `{ moved: 0, message: "Sáp nhập thành công" }`; `moveEmployee` không được gọi; `moveChildren("u-ck", "u-ddt")`; `updateStatus("u-ck", "merged")`; `insertHistory("u-ck", "MERGE", …)` | Đạt |
| UT_UC1.12_16 | Tc16 | – (bổ sung từ hộp trắng) | `id` = `id-khong-ton-tai` | `findUnit` → `undefined` | Lỗi "Đơn vị này không còn hoạt động" | Đạt |
| UT_UC1.12_17 | Tc17 | – (bổ sung từ hộp trắng) | `targetId` = `id-khong-ton-tai` | `findUnit(targetId)` → `undefined` | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đạt |
| UT_UC1.12_18 | Tc18 | TC_UC1.12_19 | `targetId` = `u-ptnpm` (Phòng thí nghiệm Phần mềm) | `findUnit(u-ptnpm)` → `isLeaf: true` | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đạt |
| UT_UC1.12_19 | Tc19 | TC_UC1.12_20 | `targetId` = `u-ptb` (chính nó) | `findUnit(u-ptb)` → Phòng Thiết bị | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đạt |
| UT_UC1.12_20 | Tc20 | TC_UC1.12_36 | `id` = `u-ck`, `targetId` = `u-oto` (Bộ môn Ô tô) | `findSubtreeIds(u-ck)` → `[u-bmktck, u-oto]` | Lỗi "Đơn vị nhận sáp nhập không hợp lệ"; `findSubtreeIds` nhận `u-ck` | Đạt |
| UT_UC1.12_tcl0 | tcl0 | – (bổ sung từ hộp trắng) | `id` = `u-ptb`, bộ D | `findEmployees` → 0 nhân sự | `{ moved: 0, … }`; `moveEmployee` gọi 0 lần | Đạt |
| UT_UC1.12_tcl1 | tcl1 | – (bổ sung từ hộp trắng) | như trên | 1 nhân sự | `{ moved: 1, … }`; gọi 1 lần | Đạt |
| UT_UC1.12_tcl2 | tcl2 | – (bổ sung từ hộp trắng) | như trên | 2 nhân sự | `{ moved: 2, … }`; gọi 2 lần | Đạt |
| UT_UC1.12_tclk | tclk (k = 3) | – (bổ sung từ hộp trắng) | như trên | 3 nhân sự | `{ moved: 3, … }`; gọi 3 lần | Đạt |
| UT_UC1.12_tcl(n-1) | tcl(n−1) | – (bổ sung từ hộp trắng) | như trên | 4 nhân sự | `{ moved: 4, … }`; gọi 4 lần | Đạt |
| UT_UC1.12_tcln | tcln (n = 5) | – (bổ sung từ hộp trắng) | như trên | 5 nhân sự | `{ moved: 5, … }`; gọi 5 lần | Đạt |
| UT_UC1.12_tcl(n+1) | tcl(n+1) | – (bổ sung từ hộp trắng) | như trên | 6 nhân sự | `{ moved: 6, … }`; gọi 6 lần | Đạt |

**d) Mã kiểm thử**

```ts
describe("mergeOrgUnit – UC 1.12 Sáp nhập đơn vị tổ chức nhân sự", () => {
  // "CSDL có sẵn" của bảng ca kiểm thử hộp đen UC 1.12
  const UNITS = [
    { id: "u-ptb", name: "Phòng Thiết bị", status: "active", isLeaf: false },
    { id: "u-phc", name: "Phòng Hành chính", status: "active", isLeaf: false },
    { id: "u-ck", name: "Khoa Cơ khí", status: "active", isLeaf: false },
    { id: "u-bmktck", name: "Bộ môn Kỹ thuật cơ khí", status: "active", isLeaf: false },
    { id: "u-oto", name: "Bộ môn Ô tô", status: "active", isLeaf: false },
    { id: "u-ddt", name: "Khoa Điện - Điện tử", status: "active", isLeaf: false },
    { id: "u-pdt", name: "Phòng Đào tạo", status: "active", isLeaf: false }, // có "Trưởng phòng"
    { id: "u-tth", name: "Trung tâm Tin học", status: "dissolved", isLeaf: false },
    { id: "u-pqt", name: "Phòng Quản trị", status: "merged", isLeaf: false },
    { id: "u-ptnpm", name: "Phòng thí nghiệm Phần mềm", status: "active", isLeaf: true }, // đơn vị nút
  ];
  const SUBTREE: Record<string, string[]> = { "u-ck": ["u-bmktck", "u-oto"] }; // đơn vị trực thuộc
  const MANAGED = ["u-pdt"]; // đơn vị còn nhân sự giữ chức vụ quản lý
  const STAFF: Record<string, { id: string }[]> = {
    "u-ptb": [{ id: "CB2026011" }, { id: "CB2026013" }], // Khoa Cơ khí không có nhân sự trực tiếp
  };
  // "Bộ D" của hộp đen: Ngày hiệu lực, Số QĐ (25 ký tự), Ngày QĐ, File, Lý do, Đơn vị nhận
  const D = {
    effectiveOn: "14/02/2026",
    decisionNo: "2150/QĐ-ĐHTL-TCCB-SN-2026",
    decisionDate: "16/01/2026",
    decisionFile: "QD_2150_SapNhap.pdf",
    reason: "Sáp nhập",
    targetId: "u-phc",
  };
  const X = (n: number) => "X".repeat(n); // X×n của hộp đen

  function givenOrgData(staff = STAFF) {
    vi.mocked(db.findUnit).mockImplementation(async (id) => UNITS.find((u) => u.id === id));
    vi.mocked(db.findSubtreeIds).mockImplementation(async (id) => SUBTREE[id] ?? []);
    vi.mocked(db.hasActiveManager).mockImplementation(async (id) => MANAGED.includes(id));
    vi.mocked(db.findEmployees).mockImplementation(async (id) => staff[id] ?? []);
  }

  function expectNoChange() {
    expect(db.moveEmployee).not.toHaveBeenCalled();
    expect(db.moveChildren).not.toHaveBeenCalled();
    expect(db.updateStatus).not.toHaveBeenCalled();
    expect(db.insertHistory).not.toHaveBeenCalled();
  }

  test("UT_UC1.12_01 Test_MergeOrgUnit_BoDuLieuHopLe_SapNhapVaChuyenNhanSu", async () => {
    // Tc1 – Dữ liệu: TC_UC1.12_22 (bộ D)
    givenOrgData();
    const res = await mergeOrgUnit("u-ptb", D);
    expect(res).toEqual({ moved: 2, message: "Sáp nhập thành công" });
    expect(db.hasActiveManager).toHaveBeenCalledWith("u-ptb");
    expect(db.moveEmployee).toHaveBeenNthCalledWith(1, "CB2026011", "u-phc");
    expect(db.moveEmployee).toHaveBeenNthCalledWith(2, "CB2026013", "u-phc");
    expect(db.moveChildren).toHaveBeenCalledWith("u-ptb", "u-phc");
    expect(db.updateStatus).toHaveBeenCalledWith("u-ptb", "merged");
    expect(db.insertHistory).toHaveBeenCalledWith("u-ptb", "MERGE", {
      targetId: "u-phc", decisionNo: "2150/QĐ-ĐHTL-TCCB-SN-2026", decisionDate: "16/01/2026", effectiveOn: "14/02/2026",
    });
  });

  test("UT_UC1.12_02 Test_MergeOrgUnit_DonViDaGiaiThe_BaoLoi", async () => {
    // Tc2 – Dữ liệu: TC_UC1.12_01
    givenOrgData();
    await expect(mergeOrgUnit("u-tth", D)).rejects.toThrow("Đơn vị này không còn hoạt động");
    expectNoChange();
  });

  test("UT_UC1.12_03 Test_MergeOrgUnit_NgayHieuLucTrong_BaoLoi", async () => {
    // Tc3 – Dữ liệu: TC_UC1.12_04
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, effectiveOn: "" })).rejects.toThrow("Ngày hiệu lực không được để trống");
    expectNoChange();
  });

  test("UT_UC1.12_04 Test_MergeOrgUnit_NgayHieuLucSaiDinhDang_BaoLoi", async () => {
    // Tc4 – Dữ liệu: TC_UC1.12_05
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, effectiveOn: "14-02-2026" })).rejects.toThrow("Ngày hiệu lực không hợp lệ");
    expectNoChange();
  });

  test("UT_UC1.12_05 Test_MergeOrgUnit_SoQuyetDinhTrong_BaoLoi", async () => {
    // Tc5 – Dữ liệu: TC_UC1.12_08
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, decisionNo: "" })).rejects.toThrow("Số quyết định không được để trống");
    expectNoChange();
  });

  test("UT_UC1.12_06 Test_MergeOrgUnit_SoQuyetDinhCoKyTuDacBiet_BaoLoi", async () => {
    // Tc6 – Dữ liệu: TC_UC1.12_09
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, decisionNo: "2150/QĐ-ĐHTL@2026" }))
      .rejects.toThrow("Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -");
    expectNoChange();
  });

  test("UT_UC1.12_07 Test_MergeOrgUnit_SoQuyetDinh51KyTu_BaoLoi", async () => {
    // Tc7 – Dữ liệu: TC_UC1.12_10
    givenOrgData();
    const no51 = D.decisionNo + X(26);
    expect(no51).toHaveLength(51);
    await expect(mergeOrgUnit("u-ptb", { ...D, decisionNo: no51 })).rejects.toThrow("Số quyết định không được vượt quá 50 ký tự");
    expectNoChange();
  });

  test("UT_UC1.12_08 Test_MergeOrgUnit_NgayQuyetDinhTrong_BaoLoi", async () => {
    // Tc8 – Dữ liệu: TC_UC1.12_11
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, decisionDate: "" })).rejects.toThrow("Ngày quyết định không được để trống");
    expectNoChange();
  });

  test("UT_UC1.12_09 Test_MergeOrgUnit_NgayQuyetDinhSaiDinhDang_BaoLoi", async () => {
    // Tc9 – Dữ liệu: TC_UC1.12_12
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, decisionDate: "16-01-2026" })).rejects.toThrow("Ngày quyết định không hợp lệ");
    expectNoChange();
  });

  test("UT_UC1.12_10 Test_MergeOrgUnit_ChuaDinhKemFile_BaoLoi", async () => {
    // Tc10 – Dữ liệu: TC_UC1.12_15
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, decisionFile: "" })).rejects.toThrow("Vui lòng đính kèm file quyết định");
    expectNoChange();
  });

  test("UT_UC1.12_11 Test_MergeOrgUnit_ChuaChonLyDo_BaoLoi", async () => {
    // Tc11 – Dữ liệu: TC_UC1.12_16
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, reason: "" })).rejects.toThrow("Vui lòng chọn lý do sáp nhập");
    expectNoChange();
  });

  test("UT_UC1.12_12 Test_MergeOrgUnit_DonViNhanTrong_BaoLoi", async () => {
    // Tc12 – Dữ liệu: TC_UC1.12_17
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, targetId: "" })).rejects.toThrow("Đơn vị nhận sáp nhập không được để trống");
    expect(db.hasActiveManager).not.toHaveBeenCalled();
    expectNoChange();
  });

  test("UT_UC1.12_13 Test_MergeOrgUnit_DonViNhanDaGiaiThe_BaoLoi", async () => {
    // Tc13 – Dữ liệu: TC_UC1.12_18 (máy chủ kiểm tra lại dù danh sách đã lọc – RB7)
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, targetId: "u-tth" })).rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
    expect(db.hasActiveManager).not.toHaveBeenCalled();
    expectNoChange();
  });

  test("UT_UC1.12_14 Test_MergeOrgUnit_ConChucVuQuanLy_BaoLoi", async () => {
    // Tc14 – Dữ liệu: TC_UC1.12_21
    givenOrgData();
    await expect(mergeOrgUnit("u-pdt", D))
      .rejects.toThrow("Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập.");
    expectNoChange();
  });

  test("UT_UC1.12_15 Test_MergeOrgUnit_DonViCoDonViConKhongCoNhanSu_ChuyenDonViCon", async () => {
    // Tc15 – Dữ liệu: TC_UC1.12_35 (vòng lặp chạy 0 lần)
    givenOrgData();
    const res = await mergeOrgUnit("u-ck", { ...D, targetId: "u-ddt", reason: "Khác" });
    expect(res).toEqual({ moved: 0, message: "Sáp nhập thành công" });
    expect(db.moveEmployee).not.toHaveBeenCalled();
    expect(db.moveChildren).toHaveBeenCalledWith("u-ck", "u-ddt");
    expect(db.updateStatus).toHaveBeenCalledWith("u-ck", "merged");
    expect(db.insertHistory).toHaveBeenCalledWith("u-ck", "MERGE", {
      targetId: "u-ddt", decisionNo: D.decisionNo, decisionDate: D.decisionDate, effectiveOn: D.effectiveOn,
    });
  });

  test("UT_UC1.12_16 Test_MergeOrgUnit_DonViKhongTonTai_BaoLoi", async () => {
    // Tc16 – Dữ liệu bổ sung từ hộp trắng (giao diện chỉ chọn được đơn vị có trên cây)
    givenOrgData();
    await expect(mergeOrgUnit("id-khong-ton-tai", D)).rejects.toThrow("Đơn vị này không còn hoạt động");
    expectNoChange();
  });

  test("UT_UC1.12_17 Test_MergeOrgUnit_DonViNhanKhongTonTai_BaoLoi", async () => {
    // Tc17 – Dữ liệu bổ sung từ hộp trắng (danh sách Đơn vị nhận chỉ có đơn vị có thật)
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, targetId: "id-khong-ton-tai" })).rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
    expectNoChange();
  });

  test("UT_UC1.12_18 Test_MergeOrgUnit_DonViNhanLaDonViNut_BaoLoi", async () => {
    // Tc18 – Dữ liệu: TC_UC1.12_19
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, targetId: "u-ptnpm" })).rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
    expectNoChange();
  });

  test("UT_UC1.12_19 Test_MergeOrgUnit_DonViNhanLaChinhNo_BaoLoi", async () => {
    // Tc19 – Dữ liệu: TC_UC1.12_20
    givenOrgData();
    await expect(mergeOrgUnit("u-ptb", { ...D, targetId: "u-ptb" })).rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
    expectNoChange();
  });

  test("UT_UC1.12_20 Test_MergeOrgUnit_DonViNhanLaDonViCon_BaoLoi", async () => {
    // Tc20 – Dữ liệu: TC_UC1.12_36
    givenOrgData();
    await expect(mergeOrgUnit("u-ck", { ...D, targetId: "u-oto" })).rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
    expect(db.findSubtreeIds).toHaveBeenCalledWith("u-ck");
    expectNoChange();
  });

  // Kiểm thử vòng lặp for ở câu 33: số lần lặp = số nhân sự trực tiếp, n = 5, k = 3.
  // Dữ liệu bổ sung từ hộp trắng (tcl0 … tcl(n+1)); đơn vị và bộ D lấy từ TC_UC1.12_22.
  test.each([
    ["tcl0", 0], ["tcl1", 1], ["tcl2", 2], ["tclk", 3], ["tcl(n-1)", 4], ["tcln", 5], ["tcl(n+1)", 6],
  ])("UT_UC1.12_%s Test_MergeOrgUnit_VongLap%iNhanSu_ChuyenDuNhanSu", async (_, m) => {
    const list = Array.from({ length: m }, (_, i) => ({ id: `CB20260${10 + i}` }));
    givenOrgData({ "u-ptb": list });
    const res = await mergeOrgUnit("u-ptb", D);
    expect(res).toEqual({ moved: m, message: "Sáp nhập thành công" });
    expect(db.moveEmployee).toHaveBeenCalledTimes(m);
    list.forEach((e, i) => expect(db.moveEmployee).toHaveBeenNthCalledWith(i + 1, e.id, "u-phc"));
    expect(db.updateStatus).toHaveBeenCalledWith("u-ptb", "merged");
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenOrgData()` cài 4 stub đọc (`findUnit`, `findSubtreeIds`, `hasActiveManager`, `findEmployees`) theo "CSDL giả" `UNITS`, `SUBTREE`, `MANAGED`, `STAFF` ở mục b. Vì câu 1 và câu 25 cùng gọi `findUnit`, "CSDL giả" luôn chứa cả đơn vị cần sáp nhập lẫn Đơn vị nhận; truyền `id` hoặc `targetId` không có trong `UNITS` là cách tạo 2a hoặc 27a = Đúng. `D` là bộ D của hộp đen; mỗi ca chỉ ghi đè trường ở cột *Đầu vào*, ví dụ `{ ...D, targetId: "u-ptnpm" }`.
- **Act** (thực hiện) ← cột *Đầu vào*: gọi `await mergeOrgUnit(id, body)` một lần.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*:
  - Giá trị trả về kiểm tra bằng `expect(res).toEqual({ moved, message })`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`, thông báo chép đúng cột *Kết quả mong đợi* của ca hộp đen.
  - `expectNoChange()` khẳng định 4 lời gọi ghi (`moveEmployee`, `moveChildren`, `updateStatus`, `insertHistory`) không xảy ra – tức "đơn vị vẫn Đang hoạt động, dữ liệu không đổi" của hộp đen.
  - Ở ca thành công, `toHaveBeenNthCalledWith(i, …)` kiểm tra nhân sự thứ i được chuyển sang đúng Đơn vị nhận (câu 34), `toHaveBeenCalledWith(...)` kiểm tra tham số của `moveChildren`, `updateStatus`, `insertHistory` (câu 35–37).
  - UT_07 khẳng định chuỗi 51 ký tự có độ dài đúng 51 trước khi gọi hàm. UT_12, UT_13 khẳng định `hasActiveManager` chưa được gọi (đúng thứ tự `RB3 → RB4`); UT_20 khẳng định `findSubtreeIds` nhận đúng mã đơn vị cần sáp nhập.

*Cách `test.each` sinh 7 test vòng lặp:* bảng 7 trường hợp ở mục f phần hộp trắng được chép thành mảng 7 phần tử `[tên trường hợp, m]`. `test.each(mảng)(tên, hàm)` chạy hàm test một lần cho **mỗi phần tử**, truyền phần tử đó làm tham số `(_, m)` (`_` là tên trường hợp, chỉ dùng để đặt tên). Trong tên test, `%s` được thay bằng phần tử thứ nhất và `%i` bằng số nguyên m, nên phần tử `["tcl0", 0]` sinh test `UT_UC1.12_tcl0 Test_MergeOrgUnit_VongLap0NhanSu_ChuyenDuNhanSu`, phần tử `["tcl(n+1)", 6]` sinh test `UT_UC1.12_tcl(n+1) Test_MergeOrgUnit_VongLap6NhanSu_ChuyenDuNhanSu`. Mỗi lần chạy, thân test tạo danh sách m nhân sự (`CB2026010`, `CB2026011`, …), cài vào `givenOrgData({ "u-ptb": list })` để câu 33 lặp đúng m lần, rồi khẳng định `moveEmployee` được gọi đúng m lần (`toHaveBeenCalledTimes(m)`) và lần thứ i nhận nhân sự thứ i. Kết quả là **7 test riêng biệt**, có tên riêng, chạy và báo kết quả độc lập, trong khi phần thân test chỉ viết một lần.

*Kết quả chạy* (`npx vitest run tests/org-units.test.ts --reporter=verbose`, phần UC 1.12): **27/27 test đạt** (20 test `UT_UC1.12_01…20` + 7 test vòng lặp). *Độ bao phủ* trên hàm `mergeOrgUnit`: **100% câu lệnh, 100% nhánh** (v8), khớp kết quả tính tay ở phần hộp trắng.

##### Tổng hợp kiểm thử đơn vị của thành viên

**a) Kết quả chạy Vitest**

```text
 ✓ UT_UC1.8_01 Test_CreateOrgUnit_DuLieuHopLeTenCoKhoangTrang_TaoThanhCong 3ms
 ✓ UT_UC1.8_02 Test_CreateOrgUnit_DonViChaKhongTonTai_BaoLoi 1ms
 ✓ UT_UC1.8_03 Test_CreateOrgUnit_DonViChaDaGiaiThe_BaoLoi 0ms
 ✓ UT_UC1.8_04 Test_CreateOrgUnit_DonViChaLaDonViNut_BaoLoi 0ms
 ✓ UT_UC1.8_05 Test_CreateOrgUnit_TenTrongVaMaSai_ChiBaoLoiTen 0ms
 ✓ UT_UC1.8_06 Test_CreateOrgUnit_TenCoKyTuDacBiet_BaoLoi 2ms
 ✓ UT_UC1.8_07 Test_CreateOrgUnit_TenDai256KyTu_BaoLoi 0ms
 ✓ UT_UC1.8_08 Test_CreateOrgUnit_MaTrong_BaoLoi 0ms
 ✓ UT_UC1.8_09 Test_CreateOrgUnit_MaCoChuThuongKhoangTrang_BaoLoi 0ms
 ✓ UT_UC1.8_10 Test_CreateOrgUnit_MaDai51KyTu_BaoLoi 0ms
 ✓ UT_UC1.8_11 Test_CreateOrgUnit_ChuaChonLoai_BaoLoi 0ms
 ✓ UT_UC1.8_12 Test_CreateOrgUnit_NgayThanhLapKhongCoThat_BaoLoi 0ms
 ✓ UT_UC1.8_13 Test_CreateOrgUnit_NgayThanhLapSauHomNay_BaoLoi 0ms
 ✓ UT_UC1.8_14 Test_CreateOrgUnit_EmailThieuAcong_BaoLoi 0ms
 ✓ UT_UC1.8_15 Test_CreateOrgUnit_SoDienThoaiCoDauGach_BaoLoi 0ms
 ✓ UT_UC1.8_16 Test_CreateOrgUnit_MaDaTonTai_BaoLoi 0ms
 ✓ UT_UC1.8_17 Test_CreateOrgUnit_ChiNhapTruongBatBuocDonViNut_TaoThanhCong 0ms
 ✓ UT_UC1.10_01 Test_DissolveOrgUnit_CoDonViConTuyChonB_GiaiTheVaChuyenDonViCon 2ms
 ✓ UT_UC1.10_02 Test_DissolveOrgUnit_KhongTimThayDonVi_BaoLoi 0ms
 ✓ UT_UC1.10_03 Test_DissolveOrgUnit_DonViDaGiaiThe_BaoLoi 0ms
 ✓ UT_UC1.10_04 Test_DissolveOrgUnit_NgayHieuLucTrong_BaoLoi 0ms
 ✓ UT_UC1.10_05 Test_DissolveOrgUnit_NgayHieuLucSaiDinhDang_BaoLoi 0ms
 ✓ UT_UC1.10_06 Test_DissolveOrgUnit_SoQuyetDinhChiKhoangTrang_BaoLoi 0ms
 ✓ UT_UC1.10_07 Test_DissolveOrgUnit_SoQuyetDinhCoKyTuDacBiet_BaoLoi 0ms
 ✓ UT_UC1.10_08 Test_DissolveOrgUnit_SoQuyetDinh51KyTu_BaoLoi 0ms
 ✓ UT_UC1.10_09 Test_DissolveOrgUnit_NgayQuyetDinhTrong_BaoLoi 0ms
 ✓ UT_UC1.10_10 Test_DissolveOrgUnit_NgayQuyetDinh32_BaoLoi 0ms
 ✓ UT_UC1.10_11 Test_DissolveOrgUnit_ChuaDinhKemFile_BaoLoi 0ms
 ✓ UT_UC1.10_12 Test_DissolveOrgUnit_ChuaChonLyDo_BaoLoi 0ms
 ✓ UT_UC1.10_13 Test_DissolveOrgUnit_TuyChonBChuaChonDonViChaMoi_BaoLoi 0ms
 ✓ UT_UC1.10_14 Test_DissolveOrgUnit_ConChucVuQuanLy_BaoLoi 0ms
 ✓ UT_UC1.10_15 Test_DissolveOrgUnit_CoDonViConTuyChonA_GiaiTheCaDonViCon 0ms
 ✓ UT_UC1.10_16 Test_DissolveOrgUnit_KhongCoDonViCon_GiaiTheThanhCong 0ms
 ✓ UT_UC1.10_17 Test_DissolveOrgUnit_TuyChonAKhongCoDonViCon_GiaiTheThanhCong 0ms
 ✓ UT_UC1.10_tcl0 Test_DissolveOrgUnit_VongLap_0_DonViCon_GiaiTheThanhCong 0ms
 ✓ UT_UC1.10_tcl1 Test_DissolveOrgUnit_VongLap_1_DonViCon_GiaiTheThanhCong 0ms
 ✓ UT_UC1.10_tcl2 Test_DissolveOrgUnit_VongLap_2_DonViCon_GiaiTheThanhCong 0ms
 ✓ UT_UC1.10_tclk Test_DissolveOrgUnit_VongLap_3_DonViCon_GiaiTheThanhCong 0ms
 ✓ UT_UC1.10_tcl(n-1) Test_DissolveOrgUnit_VongLap_4_DonViCon_GiaiTheThanhCong 0ms
 ✓ UT_UC1.10_tcln Test_DissolveOrgUnit_VongLap_5_DonViCon_GiaiTheThanhCong 0ms
 ✓ UT_UC1.10_tcl(n+1) Test_DissolveOrgUnit_VongLap_6_DonViCon_GiaiTheThanhCong 0ms
 ✓ UT_UC1.12_01 Test_MergeOrgUnit_BoDuLieuHopLe_SapNhapVaChuyenNhanSu 1ms
 ✓ UT_UC1.12_02 Test_MergeOrgUnit_DonViDaGiaiThe_BaoLoi 0ms
 ✓ UT_UC1.12_03 Test_MergeOrgUnit_NgayHieuLucTrong_BaoLoi 0ms
 ✓ UT_UC1.12_04 Test_MergeOrgUnit_NgayHieuLucSaiDinhDang_BaoLoi 0ms
 ✓ UT_UC1.12_05 Test_MergeOrgUnit_SoQuyetDinhTrong_BaoLoi 0ms
 ✓ UT_UC1.12_06 Test_MergeOrgUnit_SoQuyetDinhCoKyTuDacBiet_BaoLoi 0ms
 ✓ UT_UC1.12_07 Test_MergeOrgUnit_SoQuyetDinh51KyTu_BaoLoi 0ms
 ✓ UT_UC1.12_08 Test_MergeOrgUnit_NgayQuyetDinhTrong_BaoLoi 0ms
 ✓ UT_UC1.12_09 Test_MergeOrgUnit_NgayQuyetDinhSaiDinhDang_BaoLoi 0ms
 ✓ UT_UC1.12_10 Test_MergeOrgUnit_ChuaDinhKemFile_BaoLoi 0ms
 ✓ UT_UC1.12_11 Test_MergeOrgUnit_ChuaChonLyDo_BaoLoi 0ms
 ✓ UT_UC1.12_12 Test_MergeOrgUnit_DonViNhanTrong_BaoLoi 0ms
 ✓ UT_UC1.12_13 Test_MergeOrgUnit_DonViNhanDaGiaiThe_BaoLoi 0ms
 ✓ UT_UC1.12_14 Test_MergeOrgUnit_ConChucVuQuanLy_BaoLoi 0ms
 ✓ UT_UC1.12_15 Test_MergeOrgUnit_DonViCoDonViConKhongCoNhanSu_ChuyenDonViCon 0ms
 ✓ UT_UC1.12_16 Test_MergeOrgUnit_DonViKhongTonTai_BaoLoi 0ms
 ✓ UT_UC1.12_17 Test_MergeOrgUnit_DonViNhanKhongTonTai_BaoLoi 0ms
 ✓ UT_UC1.12_18 Test_MergeOrgUnit_DonViNhanLaDonViNut_BaoLoi 0ms
 ✓ UT_UC1.12_19 Test_MergeOrgUnit_DonViNhanLaChinhNo_BaoLoi 0ms
 ✓ UT_UC1.12_20 Test_MergeOrgUnit_DonViNhanLaDonViCon_BaoLoi 0ms
 ✓ UT_UC1.12_tcl0 Test_MergeOrgUnit_VongLap0NhanSu_ChuyenDuNhanSu 0ms
 ✓ UT_UC1.12_tcl1 Test_MergeOrgUnit_VongLap1NhanSu_ChuyenDuNhanSu 0ms
 ✓ UT_UC1.12_tcl2 Test_MergeOrgUnit_VongLap2NhanSu_ChuyenDuNhanSu 0ms
 ✓ UT_UC1.12_tclk Test_MergeOrgUnit_VongLap3NhanSu_ChuyenDuNhanSu 0ms
 ✓ UT_UC1.12_tcl(n-1) Test_MergeOrgUnit_VongLap4NhanSu_ChuyenDuNhanSu 0ms
 ✓ UT_UC1.12_tcln Test_MergeOrgUnit_VongLap5NhanSu_ChuyenDuNhanSu 0ms
 ✓ UT_UC1.12_tcl(n+1) Test_MergeOrgUnit_VongLap6NhanSu_ChuyenDuNhanSu 0ms
 Test Files  1 passed (1)
      Tests  68 passed (68)
   Duration  419ms
```

**b) Độ bao phủ trên mã theo đặc tả** (bộ đo v8 của Vitest)

```text
----------------------|---------|----------|---------|---------
File                  | % Stmts | % Branch | % Funcs | % Lines
----------------------|---------|----------|---------|---------
org-units.service.ts  |     100 |      100 |     100 |     100
----------------------|---------|----------|---------|---------
```

Công cụ xác nhận bộ test đạt **100% câu lệnh (C1)** và **100% nhánh (C2)** trên cả 3 hàm. Bộ đo v8 không tách điều kiện con của `||` / `&&`; kết luận **C3 = 100%** dựa vào việc bộ test có đủ các ca C3 của hộp trắng: Tc17 của UC 1.8, Tc16 của UC 1.10 và Tc16–Tc20 của UC 1.12. Bảy test vòng lặp của mỗi hàm `dissolveOrgUnit`, `mergeOrgUnit` phủ đủ 7 trường hợp `0, 1, 2, k, n−1, n, n+1` của mục kiểm thử vòng lặp.

**c) Đối chiếu kết quả với đặc tả**

Cả 68 test đều đạt. Với dữ liệu lấy từ hộp đen, hàm cho đúng kết quả mong đợi của đặc tả ở mọi nhánh: thông báo lỗi, thứ tự kiểm tra (`RB1`–`RB3`, `RB5` của UC 1.8; `RB1`, `RB3`–`RB5`, `RB8` của UC 1.10; `RB1`, `RB3`–`RB5`, `RB8` của UC 1.12; riêng hộp xác nhận / nút "Hủy" (`RB4` của UC 1.8, `RB2` của UC 1.10, 1.12) xử lý trên giao diện) và các lời gọi ghi CSDL. Hai sai khác của bản mã rút gọn trước đây ở UC 1.12 (không kiểm tra trạng thái Đơn vị nhận; không chuyển đơn vị con) nay đã được mã theo đặc tả xử lý và được UT_UC1.12_13 (dữ liệu TC_UC1.12_18), UT_UC1.12_15 (dữ liệu TC_UC1.12_35) xác nhận. Phần này **không ghi nhận sai khác** giữa mã đơn vị và đặc tả.

Kết luận trên chỉ áp dụng cho mã đầy đủ theo đặc tả được trình bày ở phần hộp trắng. Đây không phải backend HRMS; hành vi trên hệ thống thật được đánh giá ở phần kiểm thử tự động.

**Tổng hợp kiểm thử đơn vị – Nguyễn Hải Ninh (2351170609)**

| Use Case | Đơn vị (hàm) | Số test (Tc + vòng lặp) | Đạt | Không đạt | Bao phủ câu lệnh / nhánh |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1.8 Tạo mới đơn vị tổ chức nhân sự | `createOrgUnit()` | 17 (17 + 0) | 17 | 0 | 100% / 100% |
| 1.10 Giải thể đơn vị tổ chức nhân sự | `dissolveOrgUnit()` | 24 (17 + 7) | 24 | 0 | 100% / 100% |
| 1.12 Sáp nhập đơn vị tổ chức nhân sự | `mergeOrgUnit()` | 27 (20 + 7) | 27 | 0 | 100% / 100% |
| **Tổng** | | **68** | **68** | **0** | |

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
