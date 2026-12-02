## Ngô Đức Nam Khánh (2351060452)

### Thêm mới hợp đồng lao động (UC 1.25)

#### Đặc tả chức năng

**a) Mục đích và phạm vi**

- *Mục đích:* ghi nhận một hợp đồng lao động (HĐ) mới – ký lần đầu hoặc ký tiếp khi HĐ cũ sắp hết hạn – cho nhân sự đã có hồ sơ. HĐ mới quyết định trạng thái hợp đồng của nhân sự và là đối tượng của UC 1.27 (chỉnh sửa), UC 1.28 (chấm dứt trước hạn), UC 1.33 (thôi việc).
- *Người dùng:* Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần tạo **một** HĐ cho **một** nhân sự. Tham số của loại HĐ (thời hạn tối thiểu / tối đa, số lần gia hạn tối đa, thời gian chờ gia hạn `thoiGianChoGiaHan`) đọc từ cấu hình loại HĐ (UC 4.20), người dùng không nhập. Trạng thái của HĐ mới do hệ thống gán, người dùng không chọn.
- *Trạng thái hợp đồng* *(giả định, để xác định rõ điều kiện "đủ điều kiện ký")*: HĐ "Chưa có hiệu lực" (hôm nay < Ngày hiệu lực); "Còn hiệu lực" (đang áp dụng, còn **hơn** `thoiGianChoGiaHan` ngày); "Chờ gia hạn" (đang áp dụng, còn từ 0 đến `thoiGianChoGiaHan` ngày); "Hết hiệu lực" (đã qua Ngày hết hạn hoặc bị chấm dứt trước hạn). Trạng thái hợp đồng của nhân sự lấy theo HĐ đang áp dụng; không có HĐ đang áp dụng thì là "Chưa hợp đồng".
- *Loại HĐ dùng trong kiểm thử:* L1 `Hợp đồng xác định thời hạn` – thời hạn 12–36 tháng, gia hạn tối đa 1 lần, `thoiGianChoGiaHan` = 30 ngày *(giả định)*; L2 `Hợp đồng theo mùa vụ` – đã ngừng sử dụng ở UC 4.20 *(giả định)*.
- *Cách dùng:* chọn "Thêm mới hợp đồng" → nhập Mã nhân sự (hoặc nhấn "Hủy") → chọn Loại hợp đồng → nhập thông tin HĐ → nhấn "Lưu".

**b) Các trường dữ liệu và ràng buộc của từng trường**

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- |
| X1 | Mã nhân sự | Chuỗi ký tự | Có | (1) Mã của một hồ sơ nhân sự đã có trong CSDL.<br>(2) Trạng thái hợp đồng của nhân sự là "Chưa hợp đồng" hoặc "Chờ gia hạn" (không phải "Còn hiệu lực").<br>(3) Nếu nhân sự đang có HĐ áp dụng: `r ≤ thoiGianChoGiaHan` (L1: `r ≤ 30`). | Trống, không tồn tại hoặc "Còn hiệu lực": "Không thể tạo hợp đồng mới" (E1), use case kết thúc |
| X2 | Loại hợp đồng | Danh sách chọn (hiện mọi loại đã cấu hình, loại ngừng sử dụng có ghi chú "ngừng sử dụng" – *giả định*) | Có | (1) Loại đang sử dụng.<br>(2) `k ≤ 1 + số lần gia hạn tối đa` (L1: `k ≤ 2`). | Ngừng sử dụng: "Loại hợp đồng đã ngừng sử dụng" *(giả định, theo mã nguồn)*; vượt số lần ký: "Vui lòng chọn loại hợp đồng khác." (E2) |
| X3 | Số HĐ | Chuỗi ký tự (cắt khoảng trắng hai đầu trước khi kiểm tra – *giả định*) | Có | (1) Chỉ gồm chữ in hoa (kể cả `Đ`), chữ số, dấu `-` và `/` *(giả định)*.<br>(2) Duy nhất: chưa HĐ nào dùng số này.<br>(3) Không giới hạn độ dài (đặc tả không nêu). | Trống (kể cả chỉ gồm khoảng trắng): "Số hợp đồng không được để trống"; ký tự khác: "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /" *(giả định)*; trùng: "Số hợp đồng đã tồn tại" |
| X4 | Ngày ký | Ngày `dd/mm/yyyy` | Có | (1) Đúng định dạng `dd/mm/yyyy` và là ngày có thật trên lịch.<br>(2) `Ngày ký ≤ hôm nay` (không ràng buộc với Ngày hiệu lực). | Trống: "Ngày ký không được để trống" *(giả định)*; không có thật: "Ngày ký không hợp lệ" *(giả định)*; sau hôm nay: "Ngày ký không được trong tương lai" |
| X5 | Ngày hiệu lực | Ngày `dd/mm/yyyy` | Có | (1) Đúng định dạng `dd/mm/yyyy` và là ngày có thật trên lịch.<br>(2) Nếu nhân sự đã có HĐ: `Ngày hiệu lực > Ngày kết thúc HĐ cũ`.<br>(3) So với hôm nay quyết định trạng thái HĐ mới: `≤ hôm nay` → "Còn hiệu lực", `> hôm nay` → "Chưa có hiệu lực" (không phải lỗi). | Trống: "Ngày hiệu lực không được để trống" *(giả định)*; không có thật: "Ngày hiệu lực không hợp lệ" *(giả định)*; không sau HĐ cũ: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3) |
| X6 | Ngày hết hạn | Ngày `dd/mm/yyyy` | Có | (1) Đúng định dạng `dd/mm/yyyy` và là ngày có thật trên lịch.<br>(2) Sau Ngày hiệu lực.<br>(3) Thời hạn N tháng (`Ngày hết hạn = Ngày hiệu lực + N tháng − 1 ngày`) có `min ≤ N ≤ max` của loại đã chọn; L1: `Ngày hiệu lực + 12 tháng − 1 ngày ≤ Ngày hết hạn ≤ Ngày hiệu lực + 36 tháng − 1 ngày`. | Trống: "Ngày hết hạn không được để trống" *(giả định)*; không có thật: "Ngày hết hạn không hợp lệ" *(giả định)*; không sau Ngày hiệu lực hoặc ngoài khoảng: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3) |
| X7 | Đơn vị công tác theo HĐ | Chọn trên cây cơ cấu tổ chức (cây chỉ hiện đơn vị đang hoạt động – *giả định*) | Có | (1) Một đơn vị trên cây. | "Vui lòng chọn đơn vị công tác" *(giả định)* |
| X8 | Nội dung hợp đồng | Rich text editor | Không *(giả định)* | (1) Tự do: điều khoản, mô tả công việc, quyền lợi. | – |
| X9 | File PDF bản HĐ giấy | Tải tệp lên | Không *(giả định)* | (1) Nếu tải thì phải là tệp `.pdf` *(giả định)*. | "Chỉ chấp nhận tệp PDF" *(giả định)* |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | Nút "Hủy" | Tại bước nhập Mã nhân sự, chọn "Hủy" thì quay lại danh sách nhân sự, không kiểm tra, không lưu (E4). |
| RB2 | X1 → toàn bộ biểu mẫu | Mã nhân sự được kiểm tra **ngay sau khi nhập** (bước 4); X1 sai thì báo E1, use case kết thúc, các trường khác không được kiểm tra. |
| RB3 | X2 → X3…X9 | Loại HĐ được kiểm tra **ngay khi chọn** (bước 6): trước hết loại còn đang sử dụng, sau đó số lần ký k. Loại sai thì quay lại chọn loại, biểu mẫu thông tin HĐ chưa mở. |
| RB4 | X3 → X9 | Khi nhấn "Lưu", biểu mẫu kiểm tra lần lượt X3 (trống, loại ký tự), X4, X5 (trống, ngày có thật), X6 (trống, ngày có thật), X7, X9 và báo lỗi ở **trường sai đầu tiên** *(giả định)*; dữ liệu đã nhập được giữ lại. |
| RB5 | X2, X5 → X6 | Sau RB4, hệ thống kiểm tra thời gian: Ngày hết hạn sau Ngày hiệu lực và thời hạn N nằm trong `[min, max]` của loại đã chọn; rồi X5 > Ngày kết thúc HĐ cũ (Ngày kết thúc là Ngày chấm dứt nếu HĐ cũ đã chấm dứt trước hạn ở UC 1.28, ngược lại là Ngày hết hạn). Sai → E3. |
| RB6 | X3 ↔ CSDL | Chỉ khi mọi kiểm tra trên đều qua, hệ thống mới tra CSDL xem Số HĐ đã tồn tại chưa. |
| RB7 | X5 ↔ hôm nay | Lưu thành công: `Ngày hiệu lực ≤ hôm nay` → HĐ "Còn hiệu lực"; `> hôm nay` → "Chưa có hiệu lực". Trạng thái hợp đồng của nhân sự tính lại theo quy tắc ở mục a (lấy theo HĐ **đang áp dụng**): HĐ mới "Còn hiệu lực" → nhân sự "Còn hiệu lực"; HĐ mới "Chưa có hiệu lực" → trạng thái của nhân sự giữ nguyên ("Chưa hợp đồng" nếu không có HĐ đang áp dụng, "Chờ gia hạn" nếu HĐ cũ còn áp dụng). Số lần ký loại HĐ của nhân sự tăng 1. |

*Đối chiếu với mã rút gọn của báo cáo* (`createContract` ở mục Kiểm thử hộp trắng của UC này): hàm mô phỏng một phần xử lý khi lưu, gồm kiểm tra nhân sự (câu 2), loại HĐ đang sử dụng (câu 5), thứ tự ngày (câu 7) và Số HĐ trùng (câu 10). Mã rút gọn không thực hiện RB4, không kiểm tra số lần ký k, thời hạn 12–36 tháng hay trùng thời gian với HĐ cũ. Hai mã BUG_UC1.25_01 và BUG_UC1.25_02 ghi nhận sai khác của hàm rút gọn với RB5; không phải kết luận về backend HRMS.

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Mọi trường hợp lệ, Số HĐ chưa có, `Ngày hiệu lực > hôm nay` | "Thêm mới hợp đồng thành công" *(giả định)*; HĐ mới hiện trong hồ sơ với trạng thái "Chưa có hiệu lực" | Thêm 1 bản ghi HĐ gắn với hồ sơ (kèm tệp PDF nếu có); số lần ký loại HĐ tăng 1; HĐ cũ (nếu có) giữ nguyên; trạng thái hợp đồng của nhân sự giữ nguyên (RB7) |
| Như trên nhưng `Ngày hiệu lực ≤ hôm nay` | Như trên, trạng thái HĐ mới "Còn hiệu lực" | Như trên; trạng thái hợp đồng của nhân sự = "Còn hiệu lực" |
| Chọn "Hủy" khi nhập Mã nhân sự | Quay lại danh sách nhân sự | Không thay đổi |
| X1 trống, không tồn tại hoặc nhân sự "Còn hiệu lực" | "Không thể tạo hợp đồng mới" (E1), use case kết thúc | Không thay đổi |
| X2 ngừng sử dụng / vượt số lần ký | "Loại hợp đồng đã ngừng sử dụng" / "Vui lòng chọn loại hợp đồng khác." (E2); quay lại chọn loại | Không thay đổi |
| Một trường X3–X9 trống / sai định dạng / ngày không có thật / chưa chọn | Thông báo của trường sai đầu tiên theo thứ tự RB4: "Số hợp đồng không được để trống" / "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /" / "Ngày ký không được để trống" / "Ngày ký không hợp lệ" / "Ngày ký không được trong tương lai" / "Ngày hiệu lực không được để trống" / "Ngày hiệu lực không hợp lệ" / "Ngày hết hạn không được để trống" / "Ngày hết hạn không hợp lệ" / "Vui lòng chọn đơn vị công tác" / "Chỉ chấp nhận tệp PDF"; giữ dữ liệu đã nhập | Không thay đổi |
| Thời hạn sai, Ngày hết hạn không sau Ngày hiệu lực, hoặc trùng thời gian HĐ cũ | "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3) | Không thay đổi |
| Số HĐ đã tồn tại | "Số hợp đồng đã tồn tại" | Không thay đổi |

#### Kiểm thử hộp đen

*Quy ước ngày:* ngày chạy mẫu là `09/10/2026`. Mọi mốc ngày (và r) gắn với "hôm nay" dịch theo ngày chạy thực tế, giữ nguyên khoảng cách so với hôm nay.

**a) Xét biến X1 – Mã nhân sự**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) tồn tại trong CSDL | **Phân vùng tương đương** | Mã nhân sự là tập rời rạc, không có thứ tự; tách vùng trống (`X1-N1`) và không tồn tại (`X1-N2`). |
| (2) Trạng thái hợp đồng khác "Còn hiệu lực" | **Phân vùng tương đương** | Trạng thái là tập rời rạc: "Chưa hợp đồng" (`X1-V1`), "Chờ gia hạn" (`X1-V2`), "Còn hiệu lực" (`X1-N3`). |
| (3) `r ≤ 30` | **Phân tích giá trị biên** + **Đoán lỗi theo kinh nghiệm** | r là số ngày nguyên có thứ tự, dễ lệch `≤`/`<`; cận dưới `r = 0` không đổi kết quả hợp lệ nhưng là nơi dễ tính sai trạng thái (HĐ hết hạn hôm nay / hôm qua) nên vẫn lấy đủ 7 điểm. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)**, **(1) Tồn tại trong CSDL** và **(2) Trạng thái hợp đồng** (để `(3) r ≤ 30` xét ở *Giá trị biên*):
- Từ *Bắt buộc* → tách vùng trống `X1-N1`; từ *(1)* → tách vùng mã không có trong CSDL `X1-N2`; từ *(2)* → tách vùng nhân sự "Còn hiệu lực" (r > 30) `X1-N3`.
- Phần thỏa đồng thời cả 3 ràng buộc chia theo trạng thái thành **2 vùng hợp lệ**: "Chưa hợp đồng" `X1-V1` và "Chờ gia hạn" `X1-V2` (hai trạng thái dẫn tới hai cách tính "HĐ cũ" khác nhau ở RB5, RB7). Tổng cộng có **5 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1), (2) | X1-V1 | Nhân sự "Chưa hợp đồng" | Có | `CB2026101` | Sang bước chọn Loại hợp đồng |
| Bắt buộc, (1), (2), (3) | X1-V2 | Nhân sự "Chờ gia hạn" (HĐ đang áp dụng còn `0 ≤ r ≤ 30`) | Có | `CB2026102` (r = 15) | Sang bước chọn Loại hợp đồng |
| Bắt buộc (`Có`) | X1-N1 | Để trống | Không | *(trống)* | "Không thể tạo hợp đồng mới" (E1) |
| (1) Tồn tại CSDL | X1-N2 | Mã không có trong CSDL | Không | `CB9999999` | "Không thể tạo hợp đồng mới" (E1) |
| (2), (3) Không "Còn hiệu lực" | X1-N3 | Nhân sự "Còn hiệu lực" (r > 30) | Không | `CB2026105` (r = 31) | "Không thể tạo hợp đồng mới" (E1) |

*Giá trị biên:*
- *Ràng buộc (3) – `0 ≤ r ≤ 30`* (r = Ngày hết hạn HĐ đang áp dụng − 09/10/2026, khoảng **đóng**, bước 1 ngày): cận trên `r ≤ 30` tách hợp lệ / không hợp lệ (`X1-N3`); cận dưới `r ≥ 0` tách hai vùng **hợp lệ** `X1-V2` ("Chờ gia hạn") và `X1-V1` (r = −1: HĐ vừa hết hạn hôm qua, nhân sự về "Chưa hợp đồng"). `nom` = (0 + 30) / 2 = 15 (`CB2026102`). Ở r = −1, HĐ cũ không còn áp dụng nhưng vẫn là "HĐ cũ" của RB5 nên Ngày hiệu lực mới phải sau `08/10/2026`.

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| −1 (hết hạn `08/10/2026`, thuộc X1-V1) | 0 (hết hạn `09/10/2026`) | 1 (hết hạn `10/10/2026`) | 15 (hết hạn `24/10/2026`) | 29 (hết hạn `07/11/2026`) | 30 (hết hạn `08/11/2026`) | 31 (hết hạn `09/11/2026`, trùng X1-N3) |

*Bảng quyết định của biến X1 (kết hợp vùng và biên):* Từ **5 vùng tương đương** (`X1-V1, V2`, `X1-N1..N3`) và **7 giá trị biên** của r, theo thứ tự kiểm tra `RB2` rút ra **3 điều kiện** (cả ba lỗi dùng chung thông báo E1):
- **C1 (Mã có nhập):** từ ràng buộc *Bắt buộc* và vùng `X1-N1` → `A1`.
- **C2 (Mã có trong CSDL):** từ ràng buộc *(1)* và vùng `X1-N2` → `A1`.
- **C3 (Nhân sự không "Còn hiệu lực"):** từ ràng buộc *(2)–(3)*, vùng `X1-N3` và biên `max+ = 31` → `A1` (thỏa cả ba là `X1-V1, V2` → `A2`).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| **C1:** Mã có nhập | F | T | T | T |
| **C2:** Mã có trong CSDL | – | F | T | T |
| **C3:** Không "Còn hiệu lực" (chưa có HĐ đang áp dụng hoặc `r ≤ 30`) | – | – | F | T |
| **A1:** "Không thể tạo hợp đồng mới" (E1) | X | X | X | |
| **A2:** Sang bước chọn Loại hợp đồng | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 4 + 2 + 1 + 1 = 8 = 2³ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X1:* từ 5 vùng, 7 giá trị biên (min- trùng X1-V1, max+ trùng X1-N3) và 4 luật → **10 giá trị kiểm thử** (R1: 1 là X1-N1; R2: 1 là X1-N2; R3: 1 là `max+ = 31`; R4: 7 gồm `CB2026101`, `min- = −1`, `min = 0`, `min+ = 1`, `nom = 15`, `max- = 29`, `max = 30`).

**b) Xét biến X2 – Loại hợp đồng**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) | *Không tách vùng* | Biểu mẫu thông tin HĐ chỉ mở sau khi đã chọn loại nên không có trường hợp "chưa chọn" khi nhấn "Lưu". |
| (1) Loại đang sử dụng | **Phân vùng tương đương** | Loại HĐ là tập rời rạc: đang sử dụng (`X2-V1`) và ngừng sử dụng (`X2-N1`). |
| (2) `k ≤ 2` | **Phân tích giá trị biên** | Số lần ký là số nguyên có thứ tự; `k ≥ 1` luôn đúng nên chỉ còn cận trên, lấy `max-, max, max+`. |
| Thứ tự kiểm tra (1) trước (2) (RB3) | **Đoán lỗi theo kinh nghiệm** | Thêm giá trị loại ngừng sử dụng **đồng thời** vượt k để phát hiện lỗi kiểm tra sai thứ tự. |

*Phân vùng tương đương:* Nhặt **(1) Loại đang sử dụng** (để `(2) k ≤ 2` xét ở *Giá trị biên*):
- Từ *(1)* → tách vùng lỗi loại đã ngừng sử dụng `X2-N1`; loại đang sử dụng gộp thành **1 vùng hợp lệ `X2-V1`**. Dữ liệu kiểm thử chỉ có **một** loại đang sử dụng là L1 *(giả định)* nên mọi biên thời hạn ở X6 tính theo L1; nếu có thêm loại khác thì lặp lại phân tích biên X6 cho từng loại (X2 → X6 qua RB5). Tổng cộng có **2 vùng**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1) Đang sử dụng | X2-V1 | Loại đang sử dụng | Có | L1 `Hợp đồng xác định thời hạn` | Mở biểu mẫu thông tin HĐ (nếu `k ≤ 2`) |
| (1) Đang sử dụng | X2-N1 | Loại đã ngừng sử dụng | Không | L2 `Hợp đồng theo mùa vụ`; L2 với nhân sự đã ký L2 2 lần `CB2026109` *(kinh nghiệm: thứ tự RB3)* | "Loại hợp đồng đã ngừng sử dụng" |

*Giá trị biên:*
- *Ràng buộc (2) – `k ≤ 2`* (cận trên đóng, bước 1 lần; miền chỉ có {1, 2} nên `max-` = 1 cũng là giá trị nhỏ nhất, không có `nom` riêng):

| max- | max | max+ |
| :---: | :---: | :---: |
| 1 (`CB2026101` ký L1 lần đầu) | 2 (`CB2026102` ký L1 lần thứ hai) | 3 (`CB2026106` đã ký L1 hai lần) |

*Bảng quyết định của biến X2 (kết hợp vùng và biên):* Từ **2 vùng tương đương** và **3 giá trị biên** của k, theo thứ tự `RB3` rút ra **2 điều kiện**:
- **C1 (Loại đang sử dụng):** từ ràng buộc *(1)* và vùng `X2-N1` → `A1` (ở R1, C2 là `–` vì k không ảnh hưởng khi loại đã ngừng).
- **C2 (`k ≤ 2`):** từ ràng buộc *(2)* và biên `max+ = 3` → `A2` (thỏa cả hai → `A3`).

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Loại đang sử dụng | F | T | T |
| **C2:** `k ≤ 2` | – | F | T |
| **A1:** "Loại hợp đồng đã ngừng sử dụng" | X | | |
| **A2:** "Vui lòng chọn loại hợp đồng khác." (E2) | | X | |
| **A3:** Loại hợp lệ, mở biểu mẫu thông tin HĐ | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 2 + 1 + 1 = 4 = 2² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X2:* từ 2 vùng, 3 giá trị biên và 3 luật → **5 giá trị kiểm thử** (R1: 2 là L2 và L2 với k vượt `CB2026109`; R2: 1 là `max+ = 3`; R3: 2 là `max- = 1`, `max = 2`).

**c) Xét biến X3 – Số HĐ**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc / cách nhập (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Cách nhập: cắt khoảng trắng hai đầu | **Đoán lỗi theo kinh nghiệm** | Lỗi hay gặp khi quên cắt khoảng trắng trước lúc kiểm tra / lưu (bổ sung đại diện cho `X3-N1`, `X3-V1`). |
| Bắt buộc (`Có`) | **Phân vùng tương đương** | Tách vùng thiếu dữ liệu `X3-N1`. |
| (1) Loại ký tự cho phép | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Ký tự sai là lớp không có thứ tự (`X3-N2`); tách thêm giá trị chỉ sai **một** loại ký tự để không bị che lỗi. |
| (2) Duy nhất | **Phân vùng tương đương** | Chia thành chưa có (`X3-V1`) và đã có (`X3-N3`). |
| (3) Không giới hạn độ dài | *Không áp dụng giá trị biên* | Đặc tả không nêu cận độ dài. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)**, **(1) Loại ký tự** và **(2) Duy nhất** (gộp để các vùng rời nhau, xét sau khi cắt khoảng trắng):
- Từ *Bắt buộc* → tách vùng trống `X3-N1`; từ *(1)* → tách vùng có chữ thường, khoảng trắng ở giữa hoặc ký tự đặc biệt `X3-N2`; từ *(2)* → tách vùng đúng loại ký tự nhưng đã có trong CSDL `X3-N3`.
- Giá trị thỏa đồng thời cả 3 ràng buộc gộp thành **1 vùng hợp lệ `X3-V1`**. Tổng cộng có **4 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1), (2) | X3-V1 | Chỉ chữ in hoa, chữ số, `-`, `/` và **chưa có** trong CSDL | Có | `HĐ-2026-101`; `" HĐ-2026-101 "` *(kinh nghiệm: khoảng trắng hai đầu)* | Hợp lệ, lưu `HĐ-2026-101` |
| Bắt buộc (`Có`) | X3-N1 | Để trống hoặc chỉ gồm khoảng trắng | Không | *(trống)*; `"   "` *(kinh nghiệm: chỉ khoảng trắng)* | "Số hợp đồng không được để trống" |
| (1) Loại ký tự | X3-N2 | Có chữ thường, khoảng trắng ở giữa hoặc ký tự đặc biệt khác | Không | `hđ 2026#101` (sai cả ba); `hđ-2026-101` (chỉ chữ thường); `HĐ 2026 101` (chỉ khoảng trắng); `HĐ-2026#101` (chỉ ký tự đặc biệt) | "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /" |
| (2) Duy nhất | X3-N3 | Đúng loại ký tự nhưng **đã có** trong CSDL | Không | `HĐ-2025-102` (số HĐ hiện tại của CB2026102) | "Số hợp đồng đã tồn tại" |

*Giá trị biên:* không áp dụng (đặc tả không giới hạn độ dài Số HĐ; các ràng buộc còn lại không có thứ tự).

*Bảng quyết định của biến X3:* Từ **4 vùng tương đương** ứng với 3 ràng buộc và 4 đầu ra khác nhau, rút ra **3 điều kiện**:
- **C1 (Số HĐ có nhập):** từ ràng buộc *Bắt buộc* và vùng `X3-N1` → `A1`.
- **C2 (Đúng loại ký tự):** từ ràng buộc *(1)* và vùng `X3-N2` → `A2`.
- **C3 (Chưa có trong CSDL):** từ ràng buộc *(2)* và vùng `X3-N3` → `A3` (thỏa cả ba là `X3-V1` → `A4`).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| **C1:** Số HĐ có nhập | F | T | T | T |
| **C2:** Chỉ gồm chữ in hoa, chữ số, `-`, `/` | – | F | T | T |
| **C3:** Số chưa có trong CSDL | – | – | F | T |
| **A1:** "Số hợp đồng không được để trống" | X | | | |
| **A2:** "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /" | | X | | |
| **A3:** "Số hợp đồng đã tồn tại" | | | X | |
| **A4:** Số HĐ hợp lệ | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 4 + 2 + 1 + 1 = 8 = 2³ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X3:* từ 4 vùng và 4 luật → **9 giá trị kiểm thử** (R1: 2 là trống, `"   "`; R2: 4 giá trị của X3-N2; R3: 1 là X3-N3; R4: 2 là `HĐ-2026-101`, `" HĐ-2026-101 "`).

**d) Xét biến X4 – Ngày ký**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) | **Phân vùng tương đương** | Tách vùng thiếu dữ liệu `X4-N1`. |
| (1) Định dạng `dd/mm/yyyy`, ngày có thật | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Hai cơ chế khác nhau (phân tích chuỗi theo mẫu và kiểm tra lịch) cùng thông báo, nên lấy mỗi kiểu một giá trị trong `X4-N2`. |
| (2) `Ngày ký ≤ hôm nay` | **Phân tích giá trị biên** | Ngày là miền có thứ tự, chỉ có cận trên nên lấy `nom, max-, max, max+`. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và **(1) Định dạng, ngày có thật** (để `(2)` xét ở *Giá trị biên*):
- Từ *Bắt buộc* → tách vùng trống `X4-N1`; từ *(1)* → tách vùng sai định dạng hoặc ngày không có thật `X4-N2`.
- Ngày có thật, đúng định dạng gộp thành **1 vùng hợp lệ `X4-V1`**. Tổng cộng có **3 vùng**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X4-V1 | Ngày có thật, đúng định dạng `dd/mm/yyyy` | Có | `01/10/2026` | Hợp lệ (nếu `≤ hôm nay`) |
| Bắt buộc (`Có`) | X4-N1 | Để trống | Không | *(trống)* | "Ngày ký không được để trống" |
| (1) Định dạng, có thật | X4-N2 | Sai định dạng hoặc ngày không có thật | Không | `31/09/2026` (không có thật); `2026-10-01` (sai định dạng) | "Ngày ký không hợp lệ" |

*Giá trị biên:*
- *Ràng buộc (2) – `Ngày ký ≤ 09/10/2026`* (cận trên đóng, bước 1 ngày; phía dưới không có cận nên không có `min-`, `min`, `min+`; `nom` lấy giá trị đại diện của `X4-V1`):

| nom | max- | max | max+ |
| :---: | :---: | :---: | :---: |
| `01/10/2026` | `08/10/2026` | `09/10/2026` | `10/10/2026` |

*Bảng quyết định của biến X4 (kết hợp vùng và biên):* Từ **3 vùng tương đương** và **4 giá trị biên**, rút ra **3 điều kiện**:
- **C1 (Có nhập ngày):** từ ràng buộc *Bắt buộc* và vùng `X4-N1` → `A1`.
- **C2 (Đúng định dạng, ngày có thật):** từ ràng buộc *(1)* và vùng `X4-N2` → `A2`.
- **C3 (`≤ hôm nay`):** từ ràng buộc *(2)* và biên `max+` → `A3` (thỏa cả ba → `A4`).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| **C1:** Có nhập ngày | F | T | T | T |
| **C2:** Đúng định dạng, ngày có thật | – | F | T | T |
| **C3:** `Ngày ký ≤ hôm nay` | – | – | F | T |
| **A1:** "Ngày ký không được để trống" | X | | | |
| **A2:** "Ngày ký không hợp lệ" | | X | | |
| **A3:** "Ngày ký không được trong tương lai" | | | X | |
| **A4:** Ngày ký hợp lệ | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 4 + 2 + 1 + 1 = 8 = 2³ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X4:* từ 3 vùng, 4 giá trị biên và 4 luật → **7 giá trị kiểm thử** (R1: 1 là X4-N1; R2: 2 là `31/09/2026`, `2026-10-01`; R3: 1 là `max+`; R4: 3 là `nom`, `max-`, `max`).

**e) Xét biến X5 – Ngày hiệu lực**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) định dạng, ngày có thật | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Tách vùng trống `X5-N1` và vùng sai định dạng / không có thật `X5-N2` (lấy một ngày không có thật và một chuỗi không phải ngày). |
| (2) `> Ngày kết thúc HĐ cũ` | **Phân vùng tương đương** + **Phân tích giá trị biên** | Tách vùng trùng thời gian `X5-N3`; ranh giới với HĐ cũ là cận dưới mở trên miền ngày. |
| (3) So với hôm nay quyết định trạng thái HĐ mới | **Phân vùng tương đương** + **Phân tích giá trị biên** | Hai vùng hợp lệ cho hai trạng thái (`X5-V1`, `X5-V2`); ranh giới tại hôm nay là điểm dễ lệch `<`/`≤`. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)**, **(1) Định dạng**, **(2) Sau HĐ cũ** và **(3) So với hôm nay**:
- Từ *Bắt buộc* → `X5-N1`; từ *(1)* → `X5-N2`; từ *(2)* → `X5-N3` (ngày có thật nhưng `≤ Ngày kết thúc HĐ cũ`). "HĐ cũ" là HĐ gần nhất của nhân sự, kể cả HĐ "Chưa có hiệu lực" (chưa áp dụng nên nhân sự vẫn "Chưa hợp đồng", qua được X1) – trường hợp này thử thêm ở bảng quyết định toàn chức năng (luật R11).
- Phần hợp lệ chia theo *(3)* thành **2 vùng hợp lệ**: `≤ hôm nay` → `X5-V1` (HĐ "Còn hiệu lực"), `> hôm nay` → `X5-V2` (HĐ "Chưa có hiệu lực"). Tổng cộng có **5 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1), (2), (3) | X5-V1 | Ngày có thật, không trùng HĐ cũ, `≤ hôm nay` | Có | `09/10/2026` (`CB2026101`) | Lưu, HĐ "Còn hiệu lực" |
| Bắt buộc, (1), (2), (3) | X5-V2 | Ngày có thật, không trùng HĐ cũ, `> hôm nay` | Có | `10/10/2026` (`CB2026101`) | Lưu, HĐ "Chưa có hiệu lực" |
| Bắt buộc (`Có`) | X5-N1 | Để trống | Không | *(trống)* | "Ngày hiệu lực không được để trống" |
| (1) Định dạng, có thật | X5-N2 | Sai định dạng hoặc ngày không có thật | Không | `31/11/2026` (không có thật); `abc` (sai định dạng) | "Ngày hiệu lực không hợp lệ" |
| (2) Sau HĐ cũ | X5-N3 | Ngày có thật nhưng `≤ Ngày kết thúc HĐ cũ` (trùng thời gian) | Không | `24/10/2026` (`CB2026102`, HĐ cũ hết hạn `24/10/2026`) | "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3) |

*Giá trị biên:* hai ràng buộc so sánh trên miền ngày (bước 1 ngày), mỗi khoảng chỉ có một cận nên không tính được `nom` = (min + max) / 2.
- *Ràng buộc (2) – `Ngày hiệu lực > 24/10/2026`* (HĐ cũ `HĐ-2025-102` của CB2026102 hết hạn 24/10/2026, khoảng **mở**): `min-` = `24/10/2026` (trùng X5-N3), `min` = `25/10/2026`, `min+` = `26/10/2026`.
- *Ràng buộc (3) – ranh giới trạng thái tại hôm nay* (nhân sự CB2026101 không có HĐ cũ): khoảng `≤ 09/10/2026` có `max-` = `08/10/2026`, `max` = `09/10/2026`; khoảng `> 09/10/2026` (**mở**) có `min` = `10/10/2026`, `min+` = `11/10/2026`. `nom` = giá trị đại diện của X5-V2 = `10/10/2026` (dữ liệu chuẩn) – trùng `min` nên không tính thêm.

*Bảng quyết định của biến X5 (kết hợp vùng và biên):* Từ **5 vùng tương đương** và **7 giá trị biên**, rút ra **4 điều kiện**:
- **C1 (Có nhập ngày):** từ *Bắt buộc* và `X5-N1` → `A1`.
- **C2 (Đúng định dạng, ngày có thật):** từ *(1)* và `X5-N2` → `A2`.
- **C3 (Sau Ngày kết thúc HĐ cũ, luôn đúng nếu chưa có HĐ cũ):** từ *(2)*, `X5-N3` và biên `min- = 24/10/2026` → `A3`.
- **C4 (Sau hôm nay):** từ *(3)*, tách hai vùng hợp lệ `X5-V1` (`F` → `A4`) và `X5-V2` (`T` → `A5`).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **C1:** Có nhập ngày | F | T | T | T | T |
| **C2:** Đúng định dạng, ngày có thật | – | F | T | T | T |
| **C3:** Sau Ngày kết thúc HĐ cũ | – | – | F | T | T |
| **C4:** Sau hôm nay | – | – | – | F | T |
| **A1:** "Ngày hiệu lực không được để trống" | X | | | | |
| **A2:** "Ngày hiệu lực không hợp lệ" | | X | | | |
| **A3:** E3 | | | X | | |
| **A4:** Hợp lệ, HĐ mới "Còn hiệu lực" | | | | X | |
| **A5:** Hợp lệ, HĐ mới "Chưa có hiệu lực" | | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X5:* từ 5 vùng, 7 giá trị biên (min- trùng X5-N3, min trùng nom) và 5 luật → **10 giá trị kiểm thử** (R1: 1 là X5-N1; R2: 2 là `31/11/2026`, `abc`; R3: 1 là `min- = 24/10/2026`; R4: 2 là `max- = 08/10/2026`, `max = 09/10/2026`; R5: 4 là `min = 10/10/2026` (= nom), `min+ = 11/10/2026`, `25/10/2026`, `26/10/2026`).

**f) Xét biến X6 – Ngày hết hạn**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) định dạng, ngày có thật | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Tách `X6-N1`, `X6-N2`; thêm giá trị đặc biệt 29/02 năm không nhuận (`29/02/2027`) / năm nhuận (`29/02/2028`). |
| (2) Sau Ngày hiệu lực | **Phân vùng tương đương** | Tách vùng ngày có thật nhưng không sau Ngày hiệu lực `X6-N3`. |
| (3) Thời hạn `[12, 36]` tháng (L1) | **Phân tích giá trị biên** | Khoảng ngày đóng hai phía, có thứ tự; lấy đủ 7 điểm `min-..max+`. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)**, **(1) Định dạng** và **(2) Sau Ngày hiệu lực** (để `(3)` xét ở *Giá trị biên*):
- Từ *Bắt buộc* → `X6-N1`; từ *(1)* → `X6-N2`; từ *(2)* → `X6-N3`.
- Ngày có thật, sau Ngày hiệu lực gộp thành **1 vùng hợp lệ `X6-V1`**. Tổng cộng có **4 vùng**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1), (2) | X6-V1 | Ngày có thật, sau Ngày hiệu lực | Có | `09/10/2028`; `29/02/2028` *(kinh nghiệm: 29/02 năm nhuận, nằm trong `[09/10/2027, 09/10/2029]`)* | Hợp lệ (nếu thời hạn trong khoảng) |
| Bắt buộc (`Có`) | X6-N1 | Để trống | Không | *(trống)* | "Ngày hết hạn không được để trống" |
| (1) Định dạng, có thật | X6-N2 | Sai định dạng hoặc ngày không có thật | Không | `30/02/2028`; `29/02/2027` *(kinh nghiệm: 2027 không nhuận)*; `09-10-2028` (sai định dạng) | "Ngày hết hạn không hợp lệ" |
| (2) Sau Ngày hiệu lực | X6-N3 | Ngày có thật nhưng không sau Ngày hiệu lực | Không | `01/01/2026` | E3 |

*Giá trị biên:*
- *Ràng buộc (3) – thời hạn `[12, 36]` tháng của L1* (chỉ có nghĩa với X6-V1). Với Ngày hiệu lực của dữ liệu chuẩn `10/10/2026`, khoảng **đóng** là `[10/10/2026 + 12 tháng − 1 ngày, 10/10/2026 + 36 tháng − 1 ngày]` = `[09/10/2027, 09/10/2029]`, bước 1 ngày; `nom` = 10/10/2026 + 24 tháng − 1 ngày = `09/10/2028`. Khi một ca dùng Ngày hiệu lực khác, Ngày hết hạn danh nghĩa tính lại bằng Ngày hiệu lực + 24 tháng − 1 ngày.

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `08/10/2027` | `09/10/2027` | `10/10/2027` | `09/10/2028` | `08/10/2029` | `09/10/2029` | `10/10/2029` |

*Bảng quyết định của biến X6 (kết hợp vùng và biên):* Từ **4 vùng tương đương** và **7 giá trị biên**, rút ra **4 điều kiện** (C3, C4 dùng chung thông báo E3):
- **C1 (Có nhập ngày):** từ *Bắt buộc* và `X6-N1` → `A1`.
- **C2 (Đúng định dạng, ngày có thật):** từ *(1)* và `X6-N2` → `A2`.
- **C3 (Sau Ngày hiệu lực):** từ *(2)* và `X6-N3` → `A3`.
- **C4 (Thời hạn trong `[12, 36]` tháng):** từ *(3)* và biên `min-`, `max+` → `A3` (thỏa cả bốn → `A4`).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **C1:** Có nhập ngày | F | T | T | T | T |
| **C2:** Đúng định dạng, ngày có thật | – | F | T | T | T |
| **C3:** Sau Ngày hiệu lực | – | – | F | T | T |
| **C4:** Thời hạn trong `[12, 36]` tháng | – | – | – | F | T |
| **A1:** "Ngày hết hạn không được để trống" | X | | | | |
| **A2:** "Ngày hết hạn không hợp lệ" | | X | | | |
| **A3:** E3 | | | X | X | |
| **A4:** Ngày hết hạn hợp lệ | | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X6:* từ 4 vùng, 7 giá trị biên, 1 giá trị đặc biệt `29/02/2028` và 5 luật → **13 giá trị kiểm thử** (R1: 1; R2: 3 là `30/02/2028`, `29/02/2027`, `09-10-2028`; R3: 1 là X6-N3; R4: 2 là `min-`, `max+`; R5: 6 là `min`, `min+`, `nom`, `max-`, `max`, `29/02/2028`).

**g) Xét biến X7 – Đơn vị công tác theo HĐ**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) một đơn vị trên cây | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Cây chỉ hiện đơn vị đang hoạt động, tập đơn vị không có thứ tự; chỉ còn hai lớp đã chọn / chưa chọn. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và **(1) Một đơn vị trên cây** → tách vùng chưa chọn `X7-N1`; đã chọn gộp thành **1 vùng hợp lệ `X7-V1`**. Tổng cộng có **2 vùng**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X7-V1 | Đã chọn một đơn vị trên cây | Có | `Khoa Công nghệ thông tin` | Hợp lệ |
| Bắt buộc (`Có`) | X7-N1 | Chưa chọn đơn vị | Không | *(chưa chọn)* | "Vui lòng chọn đơn vị công tác" |

*Giá trị biên:* không áp dụng (tập không có thứ tự).

*Bảng quyết định của biến X7:* **C1 (Đã chọn đơn vị):** từ *Bắt buộc*; `F` (`X7-N1`) → **A1** "Vui lòng chọn đơn vị công tác", `T` (`X7-V1`) → **A2** hợp lệ.

| Điều kiện / Hành động | R1 | R2 |
| :--- | :---: | :---: |
| **C1:** Đã chọn đơn vị | F | T |
| **A1:** "Vui lòng chọn đơn vị công tác" | X | |
| **A2:** Đơn vị hợp lệ | | X |

*Kiểm tra đầy đủ bảng quyết định:* 1 + 1 = 2 = 2¹ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X7:* từ 2 vùng và 2 luật → **2 giá trị kiểm thử** (1 không hợp lệ, 1 hợp lệ).

**h) Xét biến X8 – Nội dung hợp đồng**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Không bắt buộc, (1) tự do | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Không có điều kiện lỗi, không giới hạn độ dài; chỉ cần thử có nội dung / để trống. |

*Phân vùng tương đương:* Nhặt **(1) Tự do** (không bắt buộc) → **2 vùng hợp lệ**: có nội dung `X8-V1` và để trống `X8-V2`:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1) Tự do | X8-V1 | Có nội dung | Có | `Giảng dạy, nghiên cứu khoa học theo phân công của Khoa` | Lưu kèm nội dung |
| Không bắt buộc | X8-V2 | Để trống | Có | *(trống)* | Lưu, HĐ không có nội dung |

*Giá trị biên:* không áp dụng.

*Bảng quyết định của biến X8:* **C1 (Có nội dung):** `T` (`X8-V1`) → **A1** lưu kèm nội dung; `F` (`X8-V2`) → **A2** lưu không nội dung.

| Điều kiện / Hành động | R1 | R2 |
| :--- | :---: | :---: |
| **C1:** Có nội dung | T | F |
| **A1:** Lưu kèm nội dung | X | |
| **A2:** Lưu, không có nội dung | | X |

*Kiểm tra đầy đủ bảng quyết định:* 1 + 1 = 2 = 2¹ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X8:* từ 2 vùng và 2 luật → **2 giá trị hợp lệ**.

**i) Xét biến X9 – File PDF bản HĐ giấy**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Không bắt buộc, (1) tệp `.pdf` | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Loại tệp là tập rời rạc; tách không tải, tải PDF và tải tệp khác PDF. |

*Phân vùng tương đương:* Nhặt **Không bắt buộc** và **(1) Tệp `.pdf`** → tách vùng tệp không phải PDF `X9-N1`; tải PDF `X9-V1` và không tải `X9-V2` là **2 vùng hợp lệ**. Tổng cộng có **3 vùng**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1) Tệp `.pdf` | X9-V1 | Tải tệp PDF | Có | `HD_2026_101.pdf` | Lưu kèm tệp |
| Không bắt buộc | X9-V2 | Không tải tệp | Có | *(không tải)* | Lưu, không có tệp |
| (1) Tệp `.pdf` | X9-N1 | Tải tệp không phải PDF | Không | `HD_2026_101.docx` | "Chỉ chấp nhận tệp PDF" |

*Giá trị biên:* không áp dụng.

*Bảng quyết định của biến X9:* **C1 (Có tải tệp)**, **C2 (Tệp là PDF)**:

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Có tải tệp | F | T | T |
| **C2:** Tệp là PDF | – | F | T |
| **A1:** Lưu, không có tệp | X | | |
| **A2:** "Chỉ chấp nhận tệp PDF" | | X | |
| **A3:** Lưu kèm tệp PDF | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 2 + 1 + 1 = 4 = 2² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X9:* từ 3 vùng và 3 luật → **3 giá trị kiểm thử** (1 không hợp lệ, 2 hợp lệ).

**j) Sơ đồ chuyển trạng thái**

Vòng đời HĐ dùng chung cho UC 1.25, 1.27, 1.28 được lập **một lần** ở UC 1.28 mục f (trạng thái, sự kiện, bảng trạng thái, độ phủ). UC 1.25 phủ các **chuyển khởi tạo** từ "S0 Chưa tồn tại": **T1** → "Chưa có hiệu lực" (TC_UC1.25_25) và **T2** → "Còn hiệu lực" (TC_UC1.25_23, 24); ngoài ra TC_UC1.25_54 kiểm tra kết quả của chuyển **T8** "Chờ gia hạn" → "Hết hiệu lực" khi qua Ngày hết hạn.

**k) Bảng quyết định cho toàn bộ chức năng**

*Ánh xạ ràng buộc toàn chức năng (Đặc tả c):* Tổng hợp kết quả phân tích 9 biến **X1** (10 giá trị), **X2** (5), **X3** (9), **X4** (7), **X5** (10), **X6** (13), **X7** (2), **X8** (2), **X9** (3) cùng quy tắc liên trường `RB1–RB7` theo đúng thứ tự kiểm tra để lập **13 điều kiện** của bảng quyết định ($2^{13}$). Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" ở bước kiểm tra tương ứng:
- **C1 (Không chọn "Hủy"):** từ `RB1` → `A1`.
- **C2 (Mã nhân sự hợp lệ):** từ `RB2`, gộp `X1-N1..N3` (luật R4 của X1) → `A2`.
- **C3 (Loại hợp đồng hợp lệ):** từ `RB3`, gộp `X2-N1` và biên `k = 3` (luật R3 của X2) → `A3`.
- **C4–C9 (Kiểm tra trên biểu mẫu theo `RB4`):** C4 Số HĐ có nhập, đúng loại ký tự (`X3-N1, N2`) → `A4`; C5 Ngày ký hợp lệ (`X4-N1, N2`, `max+`) → `A5`; C6 Ngày hiệu lực có nhập, có thật (`X5-N1, N2`) → `A6`; C7 Ngày hết hạn có nhập, có thật (`X6-N1, N2`) → `A7`; C8 Đã chọn đơn vị (`X7-N1`) → `A8`; C9 Tệp (nếu có) là PDF (`X9-N1`) → `A9`.
- **C10 (Ngày hết hạn sau Ngày hiệu lực, thời hạn trong `[12, 36]` tháng):** từ `RB5`, gộp `X6-N3` và biên `min-`, `max+` của X6 → `A10`.
- **C11 (Ngày hiệu lực sau Ngày kết thúc HĐ cũ):** từ `RB5` và `X5-N3` → `A10`.
- **C12 (Số HĐ chưa có trong CSDL):** từ `RB6` và `X3-N3` → `A11`.
- **C13 (Ngày hiệu lực sau hôm nay):** từ `RB7`, tách hai vùng hợp lệ `X5-V1` (`F` → `A12`) và `X5-V2` (`T` → `A13`).

- **A1:** Quay lại danh sách nhân sự, không lưu. **A2:** "Không thể tạo hợp đồng mới" (E1). **A3:** Báo lỗi Loại hợp đồng. **A4:** Báo lỗi Số HĐ (trống / loại ký tự). **A5:** Báo lỗi Ngày ký. **A6:** Báo lỗi Ngày hiệu lực (trống / không có thật). **A7:** Báo lỗi Ngày hết hạn (trống / không có thật). **A8:** "Vui lòng chọn đơn vị công tác". **A9:** "Chỉ chấp nhận tệp PDF". **A10:** E3. **A11:** "Số hợp đồng đã tồn tại". **A12:** Lưu thành công, HĐ "Còn hiệu lực". **A13:** Lưu thành công, HĐ "Chưa có hiệu lực".

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 | R11 | R12 | R13 | R14 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **C1:** Không chọn "Hủy" | F | T | T | T | T | T | T | T | T | T | T | T | T | T |
| **C2:** Mã nhân sự hợp lệ | – | F | T | T | T | T | T | T | T | T | T | T | T | T |
| **C3:** Loại hợp đồng hợp lệ | – | – | F | T | T | T | T | T | T | T | T | T | T | T |
| **C4:** Số HĐ có nhập, đúng loại ký tự | – | – | – | F | T | T | T | T | T | T | T | T | T | T |
| **C5:** Ngày ký hợp lệ | – | – | – | – | F | T | T | T | T | T | T | T | T | T |
| **C6:** Ngày hiệu lực có nhập, có thật | – | – | – | – | – | F | T | T | T | T | T | T | T | T |
| **C7:** Ngày hết hạn có nhập, có thật | – | – | – | – | – | – | F | T | T | T | T | T | T | T |
| **C8:** Đã chọn Đơn vị công tác | – | – | – | – | – | – | – | F | T | T | T | T | T | T |
| **C9:** Tệp (nếu có) là PDF | – | – | – | – | – | – | – | – | F | T | T | T | T | T |
| **C10:** Hết hạn sau hiệu lực, thời hạn `[12, 36]` tháng | – | – | – | – | – | – | – | – | – | F | T | T | T | T |
| **C11:** Ngày hiệu lực sau HĐ cũ | – | – | – | – | – | – | – | – | – | – | F | T | T | T |
| **C12:** Số HĐ chưa có trong CSDL | – | – | – | – | – | – | – | – | – | – | – | F | T | T |
| **C13:** Ngày hiệu lực sau hôm nay | – | – | – | – | – | – | – | – | – | – | – | – | F | T |
| **A1:** Quay lại, không lưu | X | | | | | | | | | | | | | |
| **A2:** "Không thể tạo hợp đồng mới" (E1) | | X | | | | | | | | | | | | |
| **A3:** Báo lỗi Loại hợp đồng | | | X | | | | | | | | | | | |
| **A4:** Báo lỗi Số HĐ | | | | X | | | | | | | | | | |
| **A5:** Báo lỗi Ngày ký | | | | | X | | | | | | | | | |
| **A6:** Báo lỗi Ngày hiệu lực | | | | | | X | | | | | | | | |
| **A7:** Báo lỗi Ngày hết hạn | | | | | | | X | | | | | | | |
| **A8:** "Vui lòng chọn đơn vị công tác" | | | | | | | | X | | | | | | |
| **A9:** "Chỉ chấp nhận tệp PDF" | | | | | | | | | X | | | | | |
| **A10:** E3 | | | | | | | | | | X | X | | | |
| **A11:** "Số hợp đồng đã tồn tại" | | | | | | | | | | | | X | | |
| **A12:** Lưu, HĐ "Còn hiệu lực" | | | | | | | | | | | | | X | |
| **A13:** Lưu, HĐ "Chưa có hiệu lực" | | | | | | | | | | | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 4096 + 2048 + 1024 + 512 + 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 8192 = 2¹³ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Phân bổ ca kiểm thử từ 14 luật (kết hợp các giá trị ở mục a–i):* mỗi luật có ít nhất 1 ca, mở rộng cho từng vùng/biên:
- **R1 (1 ca):** Dữ liệu chuẩn, chọn "Hủy". **R2 (3 ca):** Mã trống (`X1-N1`), không tồn tại (`X1-N2`), "Còn hiệu lực" r = 31 (`max+`).
- **R3 (3 ca):** Loại ngừng sử dụng (`X2-N1`), loại ngừng sử dụng đồng thời vượt k (thứ tự `RB3`), vượt số lần ký `k = 3` (`max+`).
- **R4 (7 ca):** 2 giá trị trống (`X3-N1`: trống, `"   "`) + 4 giá trị sai ký tự (`X3-N2`) + 1 ca sai đồng thời 2 trường (Số HĐ trống, Ngày ký sau hôm nay) để kiểm tra quy tắc dừng ở lỗi đầu tiên `RB4` *(ngoại lệ có chủ đích của nguyên tắc mỗi ca lỗi chỉ thay 1 giá trị; C4 = F đã quyết định hành động nên ca vẫn thuộc R4)*.
- **R5 (4 ca):** Ngày ký trống (`X4-N1`), không có thật / sai định dạng (`X4-N2`), sau hôm nay (`max+`). **R6 (3 ca):** Ngày hiệu lực trống (`X5-N1`), không có thật / sai định dạng (`X5-N2`). **R7 (4 ca):** Ngày hết hạn trống (`X6-N1`), 3 giá trị `X6-N2`.
- **R8 (1 ca):** Chưa chọn đơn vị (`X7-N1`). **R9 (1 ca):** Tệp `.docx` (`X9-N1`).
- **R10 (3 ca):** Ngày hết hạn trước Ngày hiệu lực (`X6-N3`), thời hạn `min-`, `max+` của X6.
- **R11 (2 ca):** Ngày hiệu lực trùng ngày hết hạn HĐ cũ (`min- = 24/10/2026`) + HĐ cũ đang "Chưa có hiệu lực" (nhân sự vẫn qua X1 nhưng HĐ mới trùng thời gian phải bị chặn).
- **R12 (1 ca):** Số HĐ đã tồn tại (`X3-N3`). **R13 (2 ca):** Ngày hiệu lực `max- = 08/10/2026`, `max = 09/10/2026` (HĐ "Còn hiệu lực").
- **R14 (20 ca – thêm thành công, HĐ "Chưa có hiệu lực"):** mỗi lần chỉ cho **một** biến chạy qua giá trị biên, các biến còn lại giữ danh nghĩa:
  - 1 ca danh nghĩa (`CB2026101`, k = 1, `HĐ-2026-101`, X4 nom, X5 nom `10/10/2026`, X6 nom, X7-V1, X8-V1, X9-V1).
  - 6 ca X1: `min- = −1`, `min = 0`, `min+ = 1`, `nom = 15`, `max- = 29`, `max = 30` (Ngày hiệu lực `01/12/2026`, hết hạn `30/11/2028`). Nhân sự "Chờ gia hạn" luôn đã ký L1 một lần nên ca r = 15 (`CB2026102`) cũng là `max = 2` của X2 (miền k chỉ có {1, 2}).
  - 1 ca X3 `" HĐ-2026-101 "`; 2 ca X4 `max-`, `max`; 3 ca X5 `min+ = 11/10/2026` và `25/10/2026`, `26/10/2026`; 5 ca X6 `min`, `min+`, `max-`, `max`, `29/02/2028`.
  - 1 ca chỉ nhập trường bắt buộc (`X8-V2`, `X9-V2`) + 1 ca HĐ cũ đã chấm dứt trước hạn: `07/10/2026 < 12/10/2026 < 24/10/2026` (Ngày chấm dứt < Ngày hiệu lực mới < Ngày hết hạn ban đầu; nếu hệ thống lấy nhầm Ngày hết hạn ban đầu, C11 thành F và rơi vào R11).
- **Tổng:** 1 + 3 + 3 + 7 + 4 + 3 + 4 + 1 + 1 + 3 + 2 + 1 + 2 + 20 = **55 ca kiểm thử** (33 ca không hợp lệ / hủy, 22 ca thành công).

**l) Bảng ca kiểm thử của chức năng**

*Nguồn xây dựng ca kiểm thử:* **55 ca kiểm thử** dưới đây được suy ra theo nguyên tắc **bao phủ tối đa với số ca tối thiểu**: lấy **14 luật (`R1–R14`) của Bảng quyết định toàn chức năng (mục k)** làm khung (`14` ca gốc), rồi tách thêm **41 ca mở rộng** (tách riêng từng vùng không hợp lệ của `X1–X6` để tránh che lỗi, 1 ca thử thứ tự `RB3`, 1 ca thử dừng lỗi đầu `RB4`, 2 ca quan hệ với HĐ cũ của `RB5`, và các biên / giá trị đặc biệt của `X1, X4, X5, X6` ở mục a–i; chi tiết ánh xạ xem cột *Luật – giá trị*).

*Dữ liệu chung:*
- Đăng nhập Phòng TCCB, hôm nay `09/10/2026`. CSDL có sẵn (khôi phục trước mỗi ca): CB2026101 "Chưa hợp đồng", chưa ký L1 lần nào; CB2026109 "Chưa hợp đồng", đã ký L2 2 lần trước khi L2 ngừng sử dụng (L2 gia hạn tối đa 1 lần – *giả định*); CB2026110 "Chưa hợp đồng", có `HĐ-2026-110` (L1, ký 1 lần) "Chưa có hiệu lực", `01/11/2026` – `31/10/2028`; CB2026102 "Chờ gia hạn", `HĐ-2025-102` (L1, 25/10/2025 – 24/10/2026), đã ký L1 1 lần; CB2026105 "Còn hiệu lực", `HĐ-2025-105` (L1) hết hạn 09/11/2026; CB2026106 "Chờ gia hạn", `HĐ-2025-106` hết hạn 31/10/2026, đã ký L1 2 lần; CB2026107 có `HĐ-2024-107` (L1, ký 1 lần), Ngày hết hạn đặt theo cột Dữ liệu; L2 `Hợp đồng theo mùa vụ` đã ngừng sử dụng.
- **Dữ liệu chuẩn:** Mã nhân sự `CB2026101`, Loại `Hợp đồng xác định thời hạn` (L1), Số HĐ `HĐ-2026-101`, Ngày ký `01/10/2026`, Ngày hiệu lực `10/10/2026`, Ngày hết hạn `09/10/2028`, Đơn vị `Khoa Công nghệ thông tin`, Nội dung `Giảng dạy, nghiên cứu khoa học theo phân công của Khoa`, File `HD_2026_101.pdf`. Mỗi ca lỗi chỉ thay **một** giá trị (trừ TC_UC1.25_45 kiểm tra RB4).

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.25_01** | Hủy khi nhập Mã nhân sự | R1 | 1. Chọn "Thêm mới hợp đồng".<br>2. Nhập Mã nhân sự, chọn "Hủy". | Mã nhân sự: `CB2026101` | Quay lại danh sách nhân sự; không tạo HĐ. |
| **TC_UC1.25_02** | Mã nhân sự để trống | R2 – X1-R1 | 1. Chọn "Thêm mới hợp đồng".<br>2. Nhập Mã nhân sự theo cột Dữ liệu, xác nhận mã. | Mã nhân sự: *(trống)* | Báo "Không thể tạo hợp đồng mới" (E1); use case kết thúc. |
| **TC_UC1.25_03** | Mã nhân sự không tồn tại | R2 – X1-R2 | Như TC_UC1.25_02. | Mã nhân sự: `CB9999999` | Như TC_UC1.25_02. |
| **TC_UC1.25_04** | Nhân sự "Còn hiệu lực", còn 31 ngày (max+) | R2 – X1-R3 | Như TC_UC1.25_02. | Mã nhân sự: `CB2026105` (`HĐ-2025-105` hết hạn `09/11/2026`, r = 31) | Như TC_UC1.25_02. |
| **TC_UC1.25_05** | Chọn loại đã ngừng sử dụng | R3 – X2-R1 | 1. Chọn "Thêm mới hợp đồng", nhập Mã nhân sự.<br>2. Chọn Loại hợp đồng theo cột Dữ liệu. | Mã: `CB2026101`; Loại: `Hợp đồng theo mùa vụ` (L2) | Báo "Loại hợp đồng đã ngừng sử dụng"; quay lại chọn loại, biểu mẫu thông tin HĐ không mở. |
| **TC_UC1.25_06** | Vượt số lần ký L1 (k = 3, max+) | R3 – X2-R2 | Như TC_UC1.25_05. | Mã: `CB2026106` (đã ký L1 2 lần); Loại: L1 | Báo "Vui lòng chọn loại hợp đồng khác." (E2); quay lại chọn loại. |
| **TC_UC1.25_07** | Số HĐ để trống | R4 – X3-R1 | 1. Chọn "Thêm mới hợp đồng", nhập Mã `CB2026101`.<br>2. Chọn L1.<br>3. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>4. Nhấn "Lưu". | Số HĐ: *(trống)* | Báo "Số hợp đồng không được để trống"; giữ dữ liệu đã nhập; không tạo HĐ. |
| **TC_UC1.25_08** | Số HĐ có chữ thường, khoảng trắng, ký tự đặc biệt | R4 – X3-R2 | Như TC_UC1.25_07. | Số HĐ: `hđ 2026#101` | Báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /"; không tạo HĐ. |
| **TC_UC1.25_09** | Ngày ký để trống | R5 – X4-R1 | Như TC_UC1.25_07. | Ngày ký: *(trống)* | Báo "Ngày ký không được để trống"; không tạo HĐ. |
| **TC_UC1.25_10** | Ngày ký không có thật | R5 – X4-R2 | Như TC_UC1.25_07. | Ngày ký: `31/09/2026` | Báo "Ngày ký không hợp lệ"; không tạo HĐ. |
| **TC_UC1.25_11** | Ngày ký sau hôm nay (max+) | R5 – X4-R3 | Như TC_UC1.25_07. | Ngày ký: `10/10/2026` | Báo "Ngày ký không được trong tương lai"; không tạo HĐ. |
| **TC_UC1.25_12** | Ngày hiệu lực để trống | R6 – X5-R1 | Như TC_UC1.25_07. | Ngày hiệu lực: *(trống)* | Báo "Ngày hiệu lực không được để trống"; không tạo HĐ. |
| **TC_UC1.25_13** | Ngày hiệu lực không có thật | R6 – X5-R2 | Như TC_UC1.25_07. | Ngày hiệu lực: `31/11/2026` | Báo "Ngày hiệu lực không hợp lệ"; không tạo HĐ. |
| **TC_UC1.25_14** | Ngày hết hạn để trống | R7 – X6-R1 | Như TC_UC1.25_07. | Ngày hết hạn: *(trống)* | Báo "Ngày hết hạn không được để trống"; không tạo HĐ. |
| **TC_UC1.25_15** | Ngày hết hạn không có thật | R7 – X6-R2 | Như TC_UC1.25_07. | Ngày hết hạn: `30/02/2028` | Báo "Ngày hết hạn không hợp lệ"; không tạo HĐ. |
| **TC_UC1.25_16** | Chưa chọn Đơn vị công tác | R8 – X7-N1 | Như TC_UC1.25_07. | Đơn vị: *(chưa chọn)* | Báo "Vui lòng chọn đơn vị công tác"; không tạo HĐ. |
| **TC_UC1.25_17** | Tệp đính kèm không phải PDF | R9 – X9-N1 | Như TC_UC1.25_07. | File: `HD_2026_101.docx` | Báo "Chỉ chấp nhận tệp PDF"; không tạo HĐ. |
| **TC_UC1.25_18** | Ngày hết hạn trước Ngày hiệu lực | R10 – X6-R3 | Như TC_UC1.25_07. | Ngày hết hạn: `01/01/2026` | Báo "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3); không tạo HĐ. |
| **TC_UC1.25_19** | Thời hạn thiếu 1 ngày so với 12 tháng (min-) | R10 – X6-R4 min- | Như TC_UC1.25_07. | Ngày hết hạn: `08/10/2027` | Như TC_UC1.25_18. |
| **TC_UC1.25_20** | Thời hạn thừa 1 ngày so với 36 tháng (max+) | R10 – X6-R4 max+ | Như TC_UC1.25_07. | Ngày hết hạn: `10/10/2029` | Như TC_UC1.25_18. |
| **TC_UC1.25_21** | Ngày hiệu lực trùng ngày hết hạn HĐ cũ (BR5 min-) | R11 – X5-R3 | 1–4. Như TC_UC1.25_07 với Mã `CB2026102`. | Mã: `CB2026102`; Số HĐ `HĐ-2026-102`; Ngày hiệu lực: `24/10/2026`; Ngày hết hạn `30/11/2028` | Như TC_UC1.25_18; `HĐ-2025-102` giữ nguyên. |
| **TC_UC1.25_22** | Số HĐ đã tồn tại | R12 – X3-R3 | Như TC_UC1.25_07. | Số HĐ: `HĐ-2025-102` | Báo "Số hợp đồng đã tồn tại"; không tạo HĐ. |
| **TC_UC1.25_23** | Ngày hiệu lực hôm qua – HĐ "Còn hiệu lực" (max-) | R13 – X5 max- | 1–4. Như TC_UC1.25_07 với dữ liệu chuẩn, thay trường như cột Dữ liệu. | Ngày hiệu lực: `08/10/2026`; Ngày hết hạn: `07/10/2028` | Báo "Thêm mới hợp đồng thành công"; HĐ `HĐ-2026-101` gắn vào hồ sơ CB2026101, trạng thái "Còn hiệu lực"; trạng thái hợp đồng của nhân sự chuyển "Còn hiệu lực"; số lần ký L1 = 1. |
| **TC_UC1.25_24** | Ngày hiệu lực hôm nay – HĐ "Còn hiệu lực" (max) | R13 – X5 max | Như TC_UC1.25_23. | Ngày hiệu lực: `09/10/2026`; Ngày hết hạn: `08/10/2028` | Như TC_UC1.25_23. |
| **TC_UC1.25_25** | Tạo thành công – giá trị danh nghĩa | R14 – nom | Như TC_UC1.25_23. | Dữ liệu chuẩn | Báo "Thêm mới hợp đồng thành công"; HĐ `HĐ-2026-101` gắn vào hồ sơ CB2026101 kèm tệp PDF, trạng thái "Chưa có hiệu lực"; trạng thái hợp đồng của CB2026101 vẫn "Chưa hợp đồng" (HĐ mới chưa áp dụng – RB7); số lần ký L1 = 1. |
| **TC_UC1.25_26** | Ký tiếp, HĐ cũ còn 15 ngày (X1 nom, X2 k = 2 max) | R14 – X1 nom, X2 max | Như TC_UC1.25_23 với Mã `CB2026102`. | Mã: `CB2026102`; Số HĐ `HĐ-2026-102`; Ngày hiệu lực `01/12/2026`; Ngày hết hạn `30/11/2028` | Báo "Thêm mới hợp đồng thành công"; HĐ `HĐ-2026-102` của CB2026102, "Chưa có hiệu lực"; `HĐ-2025-102` giữ nguyên; trạng thái hợp đồng của nhân sự vẫn "Chờ gia hạn" (HĐ đang áp dụng vẫn là HĐ cũ – RB7); số lần ký L1 = 2. |
| **TC_UC1.25_27** | Ký tiếp, HĐ cũ còn 29 ngày (X1 max-) | R14 – X1 max- | Như TC_UC1.25_26 với Mã `CB2026107`. | Mã: `CB2026107` (`HĐ-2024-107` hết hạn `07/11/2026`); Số HĐ `HĐ-2026-107`; Ngày hiệu lực `01/12/2026`; Ngày hết hạn `30/11/2028` | Như TC_UC1.25_26 (HĐ `HĐ-2026-107` của CB2026107). |
| **TC_UC1.25_28** | Ký tiếp, HĐ cũ còn 30 ngày (X1 max) | R14 – X1 max | Như TC_UC1.25_27. | Như TC_UC1.25_27 nhưng `HĐ-2024-107` hết hạn `08/11/2026` | Như TC_UC1.25_27. |
| **TC_UC1.25_29** | Ngày ký hôm qua (max-) | R14 – X4 max- | Như TC_UC1.25_23. | Ngày ký: `08/10/2026` | Như TC_UC1.25_25. |
| **TC_UC1.25_30** | Ngày ký hôm nay (max) | R14 – X4 max | Như TC_UC1.25_23. | Ngày ký: `09/10/2026` | Như TC_UC1.25_25. |
| **TC_UC1.25_31** | Ngày hiệu lực sau hôm nay 2 ngày (min+) | R14 – X5 min+ | Như TC_UC1.25_23. | Ngày hiệu lực: `11/10/2026`; Ngày hết hạn: `10/10/2028` | Như TC_UC1.25_25. |
| **TC_UC1.25_32** | Ngày hiệu lực ngay sau ngày hết hạn HĐ cũ (BR5 min) | R14 – X5 BR5 min | Như TC_UC1.25_26. | Mã: `CB2026102`; Số HĐ `HĐ-2026-102`; Ngày hiệu lực `25/10/2026`; Ngày hết hạn `24/10/2028` | Như TC_UC1.25_26. |
| **TC_UC1.25_33** | Ngày hiệu lực sau ngày hết hạn HĐ cũ 2 ngày (BR5 min+) | R14 – X5 BR5 min+ | Như TC_UC1.25_26. | Mã: `CB2026102`; Số HĐ `HĐ-2026-102`; Ngày hiệu lực `26/10/2026`; Ngày hết hạn `25/10/2028` | Như TC_UC1.25_26. |
| **TC_UC1.25_34** | Thời hạn đúng 12 tháng (min) | R14 – X6 min | Như TC_UC1.25_23. | Ngày hết hạn: `09/10/2027` | Như TC_UC1.25_25. |
| **TC_UC1.25_35** | Thời hạn 12 tháng + 1 ngày (min+) | R14 – X6 min+ | Như TC_UC1.25_23. | Ngày hết hạn: `10/10/2027` | Như TC_UC1.25_25. |
| **TC_UC1.25_36** | Thời hạn 36 tháng − 1 ngày (max-) | R14 – X6 max- | Như TC_UC1.25_23. | Ngày hết hạn: `08/10/2029` | Như TC_UC1.25_25. |
| **TC_UC1.25_37** | Thời hạn đúng 36 tháng (max) | R14 – X6 max | Như TC_UC1.25_23. | Ngày hết hạn: `09/10/2029` | Như TC_UC1.25_25. |
| **TC_UC1.25_38** | Chỉ nhập trường bắt buộc | R14 – X8-V2, X9-V2 | Như TC_UC1.25_23, để trống Nội dung, không tải tệp. | Nội dung: *(trống)*; File: *(không tải)* | Như TC_UC1.25_25 nhưng HĐ không có nội dung và tệp đính kèm. |
| **TC_UC1.25_39** | Ký tiếp sau ngày chấm dứt nhưng trước ngày hết hạn ban đầu | R14 – X5-R5, RB5 (C11 = T) | 1. Chuẩn bị CB2026108 không có HĐ đang áp dụng, từng ký L1 một lần: `HĐ-2025-108` có hiệu lực từ `25/10/2025`, hết hạn ban đầu `24/10/2026`, đã chấm dứt ngày `07/10/2026`.<br>2. Thêm HĐ loại L1 cho CB2026108, nhập dữ liệu và nhấn "Lưu". | Số HĐ chưa dùng: `HĐ-2026-108`; Ngày hiệu lực: `12/10/2026`; Ngày hết hạn: `11/10/2028`; các trường khác theo dữ liệu chuẩn. | Báo "Thêm mới hợp đồng thành công"; thêm một HĐ của CB2026108 với ngày đã nhập, trạng thái "Chưa có hiệu lực"; số lần ký L1 = 2; Ngày chấm dứt và Ngày hết hạn ban đầu của `HĐ-2025-108` giữ nguyên. |
| **TC_UC1.25_40** | Loại ngừng sử dụng, đồng thời vượt số lần ký loại đó | R3 – X2-R1 (thứ tự RB3) | Như TC_UC1.25_05. | Mã: `CB2026109` (đã ký L2 2 lần); Loại: `Hợp đồng theo mùa vụ` (L2) | Báo "Loại hợp đồng đã ngừng sử dụng" (**không** phải "Vui lòng chọn loại hợp đồng khác."); quay lại chọn loại, biểu mẫu thông tin HĐ không mở. |
| **TC_UC1.25_41** | Số HĐ chỉ sai chữ thường | R4 – X3-R2 | Như TC_UC1.25_07. | Số HĐ: `hđ-2026-101` | Như TC_UC1.25_08. |
| **TC_UC1.25_42** | Số HĐ chỉ sai khoảng trắng ở giữa | R4 – X3-R2 | Như TC_UC1.25_07. | Số HĐ: `HĐ 2026 101` | Như TC_UC1.25_08. |
| **TC_UC1.25_43** | Số HĐ chỉ sai ký tự đặc biệt | R4 – X3-R2 | Như TC_UC1.25_07. | Số HĐ: `HĐ-2026#101` | Như TC_UC1.25_08. |
| **TC_UC1.25_44** | Số HĐ chỉ gồm khoảng trắng | R4 – X3-R1 | Như TC_UC1.25_07. | Số HĐ: `"   "` (3 khoảng trắng) | Như TC_UC1.25_07 ("Số hợp đồng không được để trống"). |
| **TC_UC1.25_45** | Hai trường cùng sai: Số HĐ trống và Ngày ký sau hôm nay | R4 – X3-R1 + X4-R3 (RB4) | 1–4. Như TC_UC1.25_07.<br>5. Nhập lại Số HĐ `HĐ-2026-101`, giữ Ngày ký, nhấn "Lưu". | Số HĐ: *(trống)*; Ngày ký: `10/10/2026` | Bước 4: chỉ báo "Số hợp đồng không được để trống" (trường sai đầu tiên), giữ dữ liệu đã nhập. Bước 5: báo "Ngày ký không được trong tương lai". Không tạo HĐ. |
| **TC_UC1.25_46** | Ngày ký sai định dạng | R5 – X4-R2 | Như TC_UC1.25_07. | Ngày ký: `2026-10-01` | Như TC_UC1.25_10. |
| **TC_UC1.25_47** | Ngày hiệu lực không phải ngày | R6 – X5-R2 | Như TC_UC1.25_07. | Ngày hiệu lực: `abc` | Như TC_UC1.25_13. |
| **TC_UC1.25_48** | Ngày hết hạn sai định dạng | R7 – X6-R2 | Như TC_UC1.25_07. | Ngày hết hạn: `09-10-2028` | Như TC_UC1.25_15. |
| **TC_UC1.25_49** | Ngày hết hạn 29/02 năm không nhuận | R7 – X6-R2 | Như TC_UC1.25_07. | Ngày hết hạn: `29/02/2027` | Như TC_UC1.25_15. |
| **TC_UC1.25_50** | Nhân sự chỉ có HĐ "Chưa có hiệu lực", thêm HĐ trùng thời gian | R11 – X5-R3, RB5 | 1–4. Như TC_UC1.25_07 với Mã `CB2026110`. | Mã: `CB2026110` ("Chưa hợp đồng", `HĐ-2026-110` `01/11/2026` – `31/10/2028`); Số HĐ `HĐ-2026-111`; Ngày hiệu lực `10/10/2026`; Ngày hết hạn `09/10/2028` | Bước 1–2 qua được (nhân sự không "Còn hiệu lực", k = 2); khi Lưu báo E3 như TC_UC1.25_18; không tạo HĐ; `HĐ-2026-110` giữ nguyên. |
| **TC_UC1.25_51** | Số HĐ có khoảng trắng hai đầu | R14 – X3 giá trị đặc biệt | Như TC_UC1.25_23. | Số HĐ: `" HĐ-2026-101 "` | Như TC_UC1.25_25; Số HĐ được lưu là `HĐ-2026-101` (đã cắt khoảng trắng). |
| **TC_UC1.25_52** | Ký tiếp, HĐ cũ hết hạn hôm nay (X1 min, r = 0) | R14 – X1 min | Như TC_UC1.25_27. | Như TC_UC1.25_27 nhưng `HĐ-2024-107` hết hạn `09/10/2026` (nhân sự "Chờ gia hạn") | Như TC_UC1.25_27. |
| **TC_UC1.25_53** | Ký tiếp, HĐ cũ còn 1 ngày (X1 min+, r = 1) | R14 – X1 min+ | Như TC_UC1.25_27. | Như TC_UC1.25_27 nhưng `HĐ-2024-107` hết hạn `10/10/2026` | Như TC_UC1.25_27. |
| **TC_UC1.25_54** | Ký tiếp, HĐ cũ vừa hết hạn hôm qua (X1 min-, r = −1) | R14 – X1 min- (thuộc X1-V1) | 0. Kiểm tra `HĐ-2024-107` đã tự chuyển "Hết hiệu lực" và CB2026107 hiện "Chưa hợp đồng".<br>1–4. Như TC_UC1.25_27. | Như TC_UC1.25_27 nhưng `HĐ-2024-107` hết hạn `08/10/2026` | Bước 0: `HĐ-2024-107` "Hết hiệu lực", nhân sự "Chưa hợp đồng". Báo "Thêm mới hợp đồng thành công"; HĐ `HĐ-2026-107` "Chưa có hiệu lực"; nhân sự vẫn "Chưa hợp đồng"; số lần ký L1 = 2. |
| **TC_UC1.25_55** | Ngày hết hạn 29/02 năm nhuận | R14 – X6 giá trị đặc biệt | Như TC_UC1.25_23. | Ngày hết hạn: `29/02/2028` | Như TC_UC1.25_25 (lưu Ngày hết hạn `29/02/2028`). |

#### Kiểm thử hộp trắng

*Quy ước:* `db.xxx()` là hàm truy vấn CSDL, mỗi lời gọi là 1 câu lệnh; các câu lệnh tuần tự liền nhau được gộp thành một đỉnh; mọi `throw` / `return` nối về đỉnh `end`. Số đỉnh N tính cả `start` và `end`. Hôm nay = `2026-10-09` (`db.today()`); ngày lưu dạng chuỗi `YYYY-MM-DD` nên so sánh trực tiếp được; `UUID-0` là mã không tồn tại.

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `createContract(employeeId, data)` – tạo hợp đồng mới cho nhân sự. Điểm cuối API tham chiếu: `POST /api/employees/:id/contracts`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function createContract(employeeId, data) {
  const employee = await db.findEmployee(employeeId);                  // 1
  if (!employee || employee.contractStatus === "valid")                // 2
    throw new Error("Không thể tạo hợp đồng mới");                     // 3
  const type = await db.findActiveContractType(data.contractTypeId);   // 4
  if (!type)                                                           // 5
    throw new Error("Loại hợp đồng đã ngừng sử dụng");                 // 6
  if (data.effectiveTo <= data.effectiveFrom)                          // 7
    throw new Error("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"); // 8
  const existing = await db.findContractByNo(data.contractNo);         // 9
  if (existing)                                                        // 10
    throw new Error("Số hợp đồng đã tồn tại");                         // 11
  const contract = await db.insertContract(employeeId, data);          // 12
  return contract;                                                     // 13
}
```

*Ghi chú:* `db.findActiveContractType()` chỉ trả về loại hợp đồng đang sử dụng, loại đã ngừng sử dụng trả về `null`.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: không có nhân sự / HĐ còn hiệu lực"| n3[3]
    n2 -->|"S: được tạo HĐ"| n4[4]
    n4 --> n5{5}
    n5 -->|"Đ: loại HĐ ngừng sử dụng"| n6[6]
    n5 -->|"S: loại HĐ đang dùng"| n7{7}
    n7 -->|"Đ: ngày hết hạn ≤ ngày hiệu lực"| n8[8]
    n7 -->|"S: thời gian hợp lệ"| n9[9]
    n9 --> n10{10}
    n10 -->|"Đ: trùng số HĐ"| n11[11]
    n10 -->|"S: số HĐ mới"| n1213["12,13"]
    n3 --> E(((end)))
    n6 --> E
    n8 --> E
    n11 --> E
    n1213 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 4 lệnh `throw` (câu 3, 6, 8, 11) và lệnh `return` (câu 13) nằm trên 5 nhánh khác nhau, mỗi lệnh kết thúc hàm, nên cần 5 đường: một đường thành công đi nhánh Sai ở mọi điểm quyết định, và 4 đường dừng ở từng lệnh `throw`. Đầu vào chọn sao cho các điểm quyết định đứng trước nhận nhánh Sai, điểm ngay trước lệnh `throw` nhận nhánh Đúng; đầu ra mong đợi là giá trị trả về hoặc thông báo lỗi ở cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.25_01 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 12 → 13 → end | `employeeId` = CB2026101 ("Chưa hợp đồng"); `contractTypeId` = L1, `contractNo` = "HĐ-2026-101" (chưa có), `effectiveFrom` = "2026-10-10", `effectiveTo` = "2028-10-09" | Trả về hợp đồng mới `HĐ-2026-101` | Đúng như mong đợi |
| WB_UC1.25_02 | start → 1 → 2 → 3 → end | `employeeId` = CB9999999 (không tồn tại); data như ca 01 | Lỗi "Không thể tạo hợp đồng mới" | Đúng như mong đợi |
| WB_UC1.25_04 | start → 1 → 2 → 4 → 5 → 6 → end | `employeeId` = CB2026101; data như ca 01 nhưng `contractTypeId` = L2 (ngừng sử dụng) | Lỗi "Loại hợp đồng đã ngừng sử dụng" | Đúng như mong đợi |
| WB_UC1.25_05 | start → 1 → 2 → 4 → 5 → 7 → 8 → end | `employeeId` = CB2026101; data như ca 01 nhưng `effectiveTo` = "2026-01-01" (trước ngày hiệu lực) | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | Đúng như mong đợi |
| WB_UC1.25_06 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → end | `employeeId` = CB2026101; data như ca 01 nhưng `contractNo` = "HĐ-2025-102" (đã có) | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi |

**Độ bao phủ C1 = 13/13 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.25_01, WB_UC1.25_02, WB_UC1.25_04, WB_UC1.25_05, WB_UC1.25_06}** (5 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca 01 đi nhánh Sai ở cả 4 điểm quyết định; mỗi ca 02, 04, 05, 06 lật đúng một điểm quyết định sang nhánh Đúng (đổi đúng phần dữ liệu quyết định nhánh đó), các điểm đứng trước giữ nhánh Sai.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!employee \|\| employee.contractStatus === "valid"` | WB_UC1.25_02 | WB_UC1.25_01, 04, 05, 06 |
| 5 | `!type` | WB_UC1.25_04 | WB_UC1.25_01, 05, 06 |
| 7 | `data.effectiveTo <= data.effectiveFrom` | WB_UC1.25_05 | WB_UC1.25_01, 06 |
| 10 | `existing` | WB_UC1.25_06 | WB_UC1.25_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.25_01 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 12 → 13 → end | `employeeId` = CB2026101 ("Chưa hợp đồng"); L1, "HĐ-2026-101", "2026-10-10" – "2028-10-09" | Trả về hợp đồng mới `HĐ-2026-101` | Đúng như mong đợi |
| WB_UC1.25_02 | start → 1 → 2 → 3 → end | `employeeId` = CB9999999 | Lỗi "Không thể tạo hợp đồng mới" | Đúng như mong đợi |
| WB_UC1.25_04 | start → 1 → 2 → 4 → 5 → 6 → end | `employeeId` = CB2026101; `contractTypeId` = L2 (ngừng sử dụng) | Lỗi "Loại hợp đồng đã ngừng sử dụng" | Đúng như mong đợi |
| WB_UC1.25_05 | start → 1 → 2 → 4 → 5 → 7 → 8 → end | `employeeId` = CB2026101; `effectiveTo` = "2026-01-01" (trước `effectiveFrom`) | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | Đúng như mong đợi |
| WB_UC1.25_06 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → end | `employeeId` = CB2026101; `contractNo` = "HĐ-2025-102" (đã có) | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

*Kết luận C2:* bộ ca **{WB_UC1.25_01, WB_UC1.25_02, WB_UC1.25_04, WB_UC1.25_05, WB_UC1.25_06}** (5 ca) đạt C2 = 100%.

*Độ phức tạp cyclomatic:* đồ thị mục b có N = 14 đỉnh (kể cả `start`, `end`) và E = 17 cạnh → V(G) = E − N + 2 = 17 − 14 + 2 = **5**; đối chiếu V(G) = P + 1 = 4 + 1 = 5 (P = 4 điểm quyết định: câu 2, 5, 7, 10). 5 đường cơ sở: B1 = start, 1, 2, 4, 5, 7, 9, 10, 12–13, end (WB_UC1.25_01); B2 = start, 1, 2, 3, end (WB_UC1.25_02); B3 = start, 1, 2, 4, 5, 6, end (WB_UC1.25_04); B4 = start, 1, 2, 4, 5, 7, 8, end (WB_UC1.25_05); B5 = start, 1, 2, 4, 5, 7, 9, 10, 11, end (WB_UC1.25_06). Mỗi đường B2–B5 lật đúng một điểm quyết định của B1 nên 5 đường độc lập tuyến tính; bộ ca C2 ở trên chính là bộ đường cơ sở.

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 2 tách thành **2a** `!employee` và **2b** `employee.contractStatus === "valid"`; với `||`, 2a Đúng thì sang câu 3 luôn, không xét 2b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2a{"2a: !employee"}
    n2a -->|Đ| n3[3]
    n2a -->|S| n2b{"2b: status = valid"}
    n2b -->|Đ| n3
    n2b -->|S| n4[4]
    n4 --> n5{5}
    n5 -->|Đ| n6[6]
    n5 -->|S| n7{7}
    n7 -->|Đ| n8[8]
    n7 -->|S| n9[9]
    n9 --> n10{10}
    n10 -->|Đ| n11[11]
    n10 -->|S| n1213["12,13"]
    n3 --> E(((end)))
    n6 --> E
    n8 --> E
    n11 --> E
    n1213 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* ca 02 (nhân sự không tồn tại) cho 2a = Đ nhưng do đánh giá tắt của `||` nên 2b không được xét; muốn 2b = Đ thì nhân sự phải **tồn tại** và đang có hợp đồng `valid` → thêm ca 03. Các điều kiện đơn 5, 7, 10 đã được phủ Đ/S như ở C2.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2a | `!employee` | WB_UC1.25_02 | WB_UC1.25_01, 03, 04, 05, 06 |
| 2b | `employee.contractStatus === "valid"` | WB_UC1.25_03 | WB_UC1.25_01, 04, 05, 06 |
| 5 | `!type` | WB_UC1.25_04 | WB_UC1.25_01, 05, 06 |
| 7 | `data.effectiveTo <= data.effectiveFrom` | WB_UC1.25_05 | WB_UC1.25_01, 06 |
| 10 | `existing` | WB_UC1.25_06 | WB_UC1.25_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.25_01 | start → 1 → 2a → 2b → 4 → 5 → 7 → 9 → 10 → 12 → 13 → end | `employeeId` = CB2026101 ("Chưa hợp đồng"); L1, "HĐ-2026-101", "2026-10-10" – "2028-10-09" | Trả về hợp đồng mới `HĐ-2026-101` | Đúng như mong đợi |
| WB_UC1.25_02 | start → 1 → 2a → 3 → end | `employeeId` = CB9999999 | Lỗi "Không thể tạo hợp đồng mới" | Đúng như mong đợi |
| WB_UC1.25_03 | start → 1 → 2a → 2b → 3 → end | `employeeId` = CB2026105 (có `HĐ-2025-105` đang `valid`, còn 31 ngày); data như ca 01 | Lỗi "Không thể tạo hợp đồng mới" | Đúng như mong đợi |
| WB_UC1.25_04 | start → 1 → 2a → 2b → 4 → 5 → 6 → end | `employeeId` = CB2026101; `contractTypeId` = L2 (ngừng sử dụng) | Lỗi "Loại hợp đồng đã ngừng sử dụng" | Đúng như mong đợi |
| WB_UC1.25_05 | start → 1 → 2a → 2b → 4 → 5 → 7 → 8 → end | `employeeId` = CB2026101; `effectiveTo` = "2026-01-01" | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | Đúng như mong đợi |
| WB_UC1.25_06 | start → 1 → 2a → 2b → 4 → 5 → 7 → 9 → 10 → 11 → end | `employeeId` = CB2026101; `contractNo` = "HĐ-2025-102" (đã có) | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (2a, 2b, 5, 7, 10 đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.25_01, WB_UC1.25_02, WB_UC1.25_03, WB_UC1.25_04, WB_UC1.25_05, WB_UC1.25_06}** (6 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `employeeId`, `data`; đỉnh `if` không def, không c-use (ghi `Null`), biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 4, 7, 9, 12 (`throw`) và 14 (`return`); các đỉnh này nối về đỉnh `end` chung của đồ thị (`end` không def, không use nên không ghi vào Bảng 1). Hàm không có vòng lặp nên không có kiểm thử vòng lặp.

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `employeeId`, `data` – def tham số |
| 2 | `const employee = await db.findEmployee(employeeId)` (câu 1) |
| 3 | `if (!employee \|\| employee.contractStatus === "valid")` (câu 2) |
| 4 | `throw new Error("Không thể tạo hợp đồng mới")` (câu 3) |
| 5 | `const type = await db.findActiveContractType(data.contractTypeId)` (câu 4) |
| 6 | `if (!type)` (câu 5) |
| 7 | `throw new Error("Loại hợp đồng đã ngừng sử dụng")` (câu 6) |
| 8 | `if (data.effectiveTo <= data.effectiveFrom)` (câu 7) |
| 9 | `throw new Error("Thời gian hợp đồng không hợp lệ …")` (câu 8) |
| 10 | `const existing = await db.findContractByNo(data.contractNo)` (câu 9) |
| 11 | `if (existing)` (câu 10) |
| 12 | `throw new Error("Số hợp đồng đã tồn tại")` (câu 11) |
| 13 | `const contract = await db.insertContract(employeeId, data)` (câu 12) |
| 14 | `return contract` (câu 13) |

```mermaid
flowchart TD
    n1["1: employeeId, data"] --> n2["2: employee = findEmployee(employeeId)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!employee OR status = valid"| n4(["4: throw"])
    n3 -->|"~(!employee OR status = valid)"| n5["5: type = findActiveContractType(data.contractTypeId)"]
    n5 --> n6{"6: Null"}
    n6 -->|"!type"| n7(["7: throw"])
    n6 -->|"~!type"| n8{"8: Null"}
    n8 -->|"effectiveTo ≤ effectiveFrom"| n9(["9: throw"])
    n8 -->|"~(effectiveTo ≤ effectiveFrom)"| n10["10: existing = findContractByNo(data.contractNo)"]
    n10 --> n11{"11: Null"}
    n11 -->|"existing"| n12(["12: throw"])
    n11 -->|"~existing"| n13["13: contract = insertContract(employeeId, data)"]
    n13 --> n14(["14: return contract"])
    n4 --> E(((end)))
    n7 --> E
    n9 --> E
    n12 --> E
    n14 --> E
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {employeeId, data} | {} |
| 2 | {employee} | {employeeId} |
| 3 | {} | {} |
| 4 | {} | {} |
| 5 | {type} | {data} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {} | {} |
| 10 | {existing} | {data} |
| 11 | {} | {} |
| 12 | {} | {} |
| 13 | {contract} | {employeeId, data} |
| 14 | {} | {contract} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `2→3`, `5→6`, `10→11`, `13→14` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (3, 4) | `!employee \|\| employee.contractStatus === "valid"` | {employee} |
| (3, 5) | `~(!employee \|\| employee.contractStatus === "valid")` | {employee} |
| (6, 7) | `!type` | {type} |
| (6, 8) | `~(!type)` | {type} |
| (8, 9) | `data.effectiveTo <= data.effectiveFrom` | {data} |
| (8, 10) | `~(data.effectiveTo <= data.effectiveFrom)` | {data} |
| (11, 12) | `existing` | {existing} |
| (11, 13) | `~existing` | {existing} |

*Các biến:* hàm có **6 biến** – 2 tham số `employeeId`, `data` và 4 biến cục bộ `employee`, `type`, `existing`, `contract` (`db` là module dùng chung, không def trong hàm nên không xét).

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | employeeId | 1 | c-use đỉnh 2 | 1-2 |
| 2 | employeeId | 1 | c-use đỉnh 13 | 1-2-3-5-6-8-10-11-13 |
| 3 | data | 1 | c-use đỉnh 5 | 1-2-3-5 |
| 4 | data | 1 | c-use đỉnh 10 | 1-2-3-5-6-8-10 |
| 5 | data | 1 | c-use đỉnh 13 | 1-2-3-5-6-8-10-11-13 |
| 6 | data | 1 | p-use cạnh (8, 9) | 1-2-3-5-6-8-9 |
| 7 | data | 1 | p-use cạnh (8, 10) | 1-2-3-5-6-8-10 |
| 8 | employee | 2 | p-use cạnh (3, 4) | 2-3-4 |
| 9 | employee | 2 | p-use cạnh (3, 5) | 2-3-5 |
| 10 | type | 5 | p-use cạnh (6, 7) | 5-6-7 |
| 11 | type | 5 | p-use cạnh (6, 8) | 5-6-8 |
| 12 | existing | 10 | p-use cạnh (11, 12) | 10-11-12 |
| 13 | existing | 10 | p-use cạnh (11, 13) | 10-11-13 |
| 14 | contract | 13 | c-use đỉnh 14 | 13-14 |

Không biến nào bị gán lại sau khi gán lần đầu nên mọi đường trong bảng đều là def-clear; mỗi biến đều được gán trước khi dùng và được dùng sau khi gán, nên không có bất thường dòng dữ liệu. *Nhận xét:* `type` chỉ được dùng ở p-use của cạnh (6, ·); các thuộc tính thời hạn tối thiểu / tối đa của loại HĐ không bao giờ được dùng – dấu hiệu hàm thiếu kiểm tra thời hạn theo loại HĐ (khớp với lỗi do ca UT_UC1.25_07 phát hiện ở phần kiểm thử đơn vị). Ngoài ra không có biến nào chứa HĐ cũ của nhân sự, nên ràng buộc "Ngày hiệu lực sau HĐ cũ" cũng không được kiểm tra (khớp lỗi do UT_UC1.25_08 phát hiện).

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-5-6-8-10-11-13-14 (tạo thành công)
- **P2** = 1-2-3-4 (nhân sự không tồn tại hoặc "Còn hiệu lực")
- **P3** = 1-2-3-5-6-7 (loại HĐ ngừng sử dụng)
- **P4** = 1-2-3-5-6-8-9 (Ngày hết hạn không sau Ngày hiệu lực)
- **P5** = 1-2-3-5-6-8-10-11-12 (Số HĐ trùng)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `employeeId` | {P1}: P1 chứa 1-2 (def tại 1 → c-use tại 2) | {P1}: P1 chứa cả 1-2 và 1-2-…-13 | không áp dụng – không có p-use | {P1}: hai du-path đều nằm trên P1 |
| `data` | {P1}: P1 chứa 1-2-3-5 | {P1}: P1 tới cả 3 c-use tại 5, 10, 13 | {P1, P4}: cạnh (8, 10) chỉ có ở P1, (8, 9) chỉ có ở P4 | {P1, P4}: P1 phủ du-path #3, 4, 5, 7; P4 phủ #6 |
| `employee` | {P1} (2-3-5) | không áp dụng – không có c-use | {P1, P2}: (3, 5) ở P1, (3, 4) ở P2 | {P1, P2} |
| `type` | {P1} (5-6-8) | không áp dụng – không có c-use | {P1, P3}: (6, 8) ở P1, (6, 7) ở P3 | {P1, P3} |
| `existing` | {P1} (10-11-13) | không áp dụng – không có c-use | {P1, P5}: (11, 13) ở P1, (11, 12) ở P5 | {P1, P5} |
| `contract` | {P1} (13-14) | {P1} | không áp dụng – không có p-use | {P1} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `~(!employee ∨ status = valid)` ∧ `~(!type)` ∧ `~(effectiveTo ≤ effectiveFrom)` ∧ `~existing` | Nhân sự có thật, chưa hợp đồng (CB2026101); L1; "2026-10-10" – "2028-10-09"; số "HĐ-2026-101" chưa có |
| P2 | `!employee ∨ status = valid` | `employeeId` không tồn tại (CB9999999) |
| P3 | `~(!employee ∨ status = valid)` ∧ `!type` | Nhân sự hợp lệ (CB2026101); `contractTypeId` = L2 (ngừng sử dụng) |
| P4 | `~(!employee ∨ status = valid)` ∧ `~(!type)` ∧ `effectiveTo ≤ effectiveFrom` | CB2026101; L1; `effectiveTo` = "2026-01-01" < `effectiveFrom` = "2026-10-10" |
| P5 | `~(!employee ∨ status = valid)` ∧ `~(!type)` ∧ `~(effectiveTo ≤ effectiveFrom)` ∧ `existing` | CB2026101; L1; ngày hợp lệ; số "HĐ-2025-102" đã có |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Phủ cho |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.25_01 | P1 | `employeeId` = CB2026101; L1, "HĐ-2026-101", "2026-10-10" – "2028-10-09" | Trả về hợp đồng mới `HĐ-2026-101` | Đúng như mong đợi | All-defs của cả 6 biến; All-c-uses của `employeeId`, `data`, `contract`; p-use (3, 5), (6, 8), (8, 10), (11, 13) |
| DF_UC1.25_02 | P2 | `employeeId` = CB9999999 | Lỗi "Không thể tạo hợp đồng mới" | Đúng như mong đợi | All-p-uses của `employee` (cạnh (3, 4)) |
| DF_UC1.25_03 | P3 | `employeeId` = CB2026101; `contractTypeId` = L2 | Lỗi "Loại hợp đồng đã ngừng sử dụng" | Đúng như mong đợi | All-p-uses của `type` (cạnh (6, 7)) |
| DF_UC1.25_04 | P4 | `employeeId` = CB2026101; `effectiveTo` = "2026-01-01" | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | Đúng như mong đợi | All-p-uses của `data` (cạnh (8, 9)) |
| DF_UC1.25_05 | P5 | `employeeId` = CB2026101; `contractNo` = "HĐ-2025-102" (đã có) | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi | All-p-uses của `existing` (cạnh (11, 12)) |

*Kết luận dòng dữ liệu:* bộ 5 ca **{DF_UC1.25_01 … DF_UC1.25_05}** (trùng WB_UC1.25_01, 02, 04, 05, 06) đạt **All-du-paths** cho cả 6 biến `employeeId`, `data`, `employee`, `type`, `existing`, `contract`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

#### Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* `createContract()` (UC 1.25), `updateContract()` (UC 1.27), `terminateContract()` (UC 1.28). Lớp truy cập CSDL được thay bằng stub.

*Phần dùng chung của tệp kiểm thử:*

```ts
import { beforeEach, describe, expect, test, vi } from "vitest";
import { createContract, terminateContract, updateContract } from "../src/contracts/contracts.service";
import { db } from "../src/contracts/db";

vi.mock("../src/contracts/db");

// Dữ liệu mẫu lấy từ "Dữ liệu chung" của các bảng ca kiểm thử hộp đen UC 1.25, 1.27, 1.28 (hôm nay 09/10/2026).
const HOM_NAY = "2026-10-09";
const L1 = { id: "L1", name: "Hợp đồng xác định thời hạn", minMonths: 12, maxMonths: 36 };
const NV = {
  CB2026101: { id: "CB2026101", contractStatus: "none" },   // "Chưa hợp đồng"
  CB2026105: { id: "CB2026105", contractStatus: "valid" },  // "Còn hiệu lực", HĐ-2025-105 còn 31 ngày
  // "Chờ gia hạn": HĐ cũ HĐ-2025-102 (L1) hết hạn 2026-10-24
  CB2026102: { id: "CB2026102", contractStatus: "pending_renewal", currentContract: { contractNo: "HĐ-2025-102", effectiveTo: "2026-10-24" } },
};
const HD = {
  "HĐ-2026-130": { id: "HĐ-2026-130", status: "not_effective", effectiveFrom: "2026-10-19", employeeId: "CB2026130" },
  "HĐ-2025-131": { id: "HĐ-2025-131", status: "valid", effectiveFrom: "2025-10-01", employeeId: "CB2026131" },
  "HĐ-2026-134": { id: "HĐ-2026-134", status: "not_effective", effectiveFrom: "2026-10-09", employeeId: "CB2026134" },
  "HĐ-2025-120": { id: "HĐ-2025-120", status: "valid", effectiveFrom: "2025-10-01", effectiveTo: "2027-09-30", employeeId: "CB2026120" },
  "HĐ-2025-121": { id: "HĐ-2025-121", status: "valid", effectiveFrom: "2025-10-01", effectiveTo: "2027-09-30", employeeId: "CB2026121" },
  "HĐ-2026-123": { id: "HĐ-2026-123", status: "not_effective", effectiveFrom: "2026-10-20", effectiveTo: "2027-10-19", employeeId: "CB2026122" },
};
const SO_HD_DA_CO = "HĐ-2026-101";
// Dữ liệu chuẩn của bảng ca hộp đen UC 1.25 (TC_UC1.25_25): L1, HĐ-2026-101, 10/10/2026 – 09/10/2028.
const HOP_DONG_MOI = { contractTypeId: "L1", contractNo: "HĐ-2026-101", effectiveFrom: "2026-10-10", effectiveTo: "2028-10-09" };
// Dữ liệu chuẩn của bảng ca hộp đen UC 1.27 (TC_UC1.27_22): sửa HĐ-2026-130.
const SUA_HD_130 = { contractNo: "HĐ-2026-130A", effectiveFrom: "2026-10-20", effectiveTo: "2028-10-19" };
// Dữ liệu chuẩn của bảng ca hộp đen UC 1.28 (TC_UC1.28_11).
const CHAM_DUT = { terminatedOn: "2026-09-30", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" };

function givenContractData({ soHdDaCo = [] } = {}) {
  vi.mocked(db.today).mockReturnValue(HOM_NAY);
  vi.mocked(db.findEmployee).mockImplementation(async (id) => NV[id]);
  vi.mocked(db.findActiveContractType).mockImplementation(async (id) => (id === "L1" ? L1 : null));
  vi.mocked(db.findContractByNo).mockImplementation(async (no) => (soHdDaCo.includes(no) ? { contractNo: no } : null));
  vi.mocked(db.findOtherContractByNo).mockImplementation(async (no) => (no === SO_HD_DA_CO ? { contractNo: no } : null));
  vi.mocked(db.insertContract).mockImplementation(async (employeeId, data) => ({ employeeId, ...data }));
  vi.mocked(db.findContract).mockImplementation(async (id) => HD[id]);
  vi.mocked(db.updateContract).mockImplementation(async (id, data) => ({ ...HD[id], ...data }));
  vi.mocked(db.countValidContracts).mockImplementation(async (employeeId) => (employeeId === "CB2026121" ? 1 : 0));
}

beforeEach(() => {
  vi.resetAllMocks();
});
```

- `HOM_NAY = "2026-10-09"` là giá trị stub `db.today()` trả về – trùng ngày thực hiện kiểm thử của các bảng ca hộp đen (`09/10/2026`) và quy ước "hôm nay" của phần hộp trắng.
- `L1` là loại hợp đồng xác định thời hạn đang sử dụng (thời hạn 12–36 tháng); loại `L2` (`Hợp đồng theo mùa vụ`) đã ngừng sử dụng nên `findActiveContractType("L2")` trả về `null`.
- `NV`, `HD` là nhân sự và hợp đồng lấy từ phần *Dữ liệu chung* của các bảng ca hộp đen; mã không có trong `NV` / `HD` (`CB9999999`, `UUID-0`) thì stub trả về `undefined`. Nhân sự CB2026102 mang kèm HĐ đang áp dụng (`currentContract`, hết hạn `2026-10-24`) đúng như dữ liệu chung của UC 1.25; hàm `createContract` hiện không đọc thông tin này.
- `HOP_DONG_MOI`, `SUA_HD_130`, `CHAM_DUT` là **dữ liệu chuẩn** của bảng ca hộp đen UC 1.25, 1.27, 1.28; mỗi test chỉ ghi đè trường mà ca hộp đen tương ứng thay đổi (`{ ...HOP_DONG_MOI, <trường>: <giá trị> }`), đúng như cột *Dữ liệu kiểm thử* của ca đó.
- `givenContractData(...)` dựng stub dùng chung cho cả ba hàm, tham số `soHdDaCo` cho biết số hợp đồng nào đã tồn tại.

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `createContract(employeeId, data)`; mã kiểm thử nằm trong khối `describe("createContract …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function createContract(employeeId, data) {
  const employee = await db.findEmployee(employeeId);                  // 1
  if (!employee || employee.contractStatus === "valid")                // 2
    throw new Error("Không thể tạo hợp đồng mới");                     // 3
  const type = await db.findActiveContractType(data.contractTypeId);   // 4
  if (!type)                                                           // 5
    throw new Error("Loại hợp đồng đã ngừng sử dụng");                 // 6
  if (data.effectiveTo <= data.effectiveFrom)                          // 7
    throw new Error("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"); // 8
  const existing = await db.findContractByNo(data.contractNo);         // 9
  if (existing)                                                        // 10
    throw new Error("Số hợp đồng đã tồn tại");                         // 11
  const contract = await db.insertContract(employeeId, data);          // 12
  return contract;                                                     // 13
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `employeeId`, `data` (`contractTypeId`, `contractNo`, `effectiveFrom`, `effectiveTo`) và **giá trị do CSDL trả về** ở câu 1 (`db.findEmployee`), câu 4 (`db.findActiveContractType`), câu 9 (`db.findContractByNo`). Ba lời gọi này được thay bằng **stub** (dựng bởi `givenContractData`), nhờ đó test điều khiển được hàm đi vào nhánh mong muốn. *Đầu ra của đơn vị* là giá trị `return` ở câu 13 hoặc lỗi `throw` ở câu 3, 6, 8, 11; ngoài ra còn kiểm tra **tác dụng phụ** – câu 12 `db.insertContract` có được gọi hay không (có gọi nghĩa là đã ghi hợp đồng vào CSDL).

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 2 `!employee` (2a) | Đ | `employeeId` = `CB9999999` → stub `findEmployee` → `undefined` | Câu 3: lỗi "Không thể tạo hợp đồng mới"; `insertContract` không được gọi | UT_02 |
| Câu 2 `employee.contractStatus === "valid"` (2b) | Đ | Stub `findEmployee` → nhân sự `contractStatus: "valid"` (CB2026105) | Như câu 3 ở trên | UT_03 |
| | S | Stub `findEmployee` → nhân sự `contractStatus: "none"` (CB2026101) | (đi tiếp câu 4) | UT_01, 04, 05, 06 |
| Câu 5 `if (!type)` | Đ | `contractTypeId` = `L2` → stub `findActiveContractType` → `null` | Câu 6: lỗi "Loại hợp đồng đã ngừng sử dụng"; `insertContract` không được gọi | UT_04 |
| | S | `contractTypeId` = `L1` → stub trả về `L1` | (đi tiếp câu 7) | UT_01, 05, 06 |
| Câu 7 `data.effectiveTo <= data.effectiveFrom` | Đ | `effectiveTo` = `2026-01-01` ≤ `effectiveFrom` = `2026-10-10` | Câu 8: lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"; `insertContract` không được gọi | UT_05 |
| | S | `effectiveTo` = `2028-10-09` > `effectiveFrom` | (đi tiếp câu 9) | UT_01, 06 |
| Câu 10 `if (existing)` | Đ | `contractNo` = `HĐ-2025-102` → stub `findContractByNo` → hợp đồng đã có | Câu 11: lỗi "Số hợp đồng đã tồn tại"; `insertContract` không được gọi | UT_06 |
| | S | Stub `findContractByNo` → `null` | Câu 12, 13: `insertContract` được gọi với `("CB2026101", data)`; trả về hợp đồng mới | UT_01 |
| Đặc tả: thời hạn 12–36 tháng của L1 (câu 7 chưa kiểm) | Thời hạn thiếu 1 ngày so với 12 tháng | `effectiveFrom` = `2026-10-10`, `effectiveTo` = `2027-10-08` | Theo đặc tả: lỗi như câu 8 | UT_07 |
| Đặc tả: Ngày hiệu lực sau ngày kết thúc HĐ cũ (hàm không đọc HĐ cũ) | Ngày hiệu lực trùng ngày hết hạn HĐ cũ | `employeeId` = `CB2026102` (HĐ cũ hết hạn `2026-10-24`), `effectiveFrom` = `2026-10-24`, `effectiveTo` = `2028-11-30` | Theo đặc tả: lỗi như câu 8 | UT_08 |

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.25 (cột *Dữ liệu kiểm thử*, trên nền *dữ liệu chuẩn* `HOP_DONG_MOI`); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.25_01–06). Mỗi ca hộp đen được chuyển thành tham số và giá trị stub: Mã nhân sự → `employeeId` + nhân sự `findEmployee` trả về (trạng thái "Còn hiệu lực" → `contractStatus: "valid"`); loại ngừng sử dụng → `findActiveContractType` trả `null`; "Số HĐ đã có trong CSDL" → `soHdDaCo`. Ngày `dd/mm/yyyy` của ca hộp đen được ghi theo dạng `yyyy-mm-dd` mà hàm nhận. Các ràng buộc do biểu mẫu kiểm tra (trường trống, ngày không có thật, Ngày ký, loại tệp, số lần ký – TC_UC1.25_06–17) và trạng thái HĐ được gán khi lưu không nằm trong hàm `createContract` nên không có ca đơn vị tương ứng. Riêng UT_UC1.25_07 (TC_UC1.25_19 – `min-` của Ngày hết hạn) và UT_UC1.25_08 (TC_UC1.25_21 – Ngày hiệu lực trùng ngày hết hạn HĐ cũ) kiểm tra hai phần của RB5 mà câu 7 chưa cài đặt; TC_UC1.25_20 (`max+` của thời hạn) cùng nguyên nhân với UT_UC1.25_07 nên không thêm ca đơn vị riêng.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.25_01 | WB_UC1.25_01 (P1) | TC_UC1.25_25 | `employeeId` = `CB2026101`; `data` = `HOP_DONG_MOI` (L1, `HĐ-2026-101`, `2026-10-10` – `2028-10-09`) | `findEmployee` → `contractStatus: "none"`; `findActiveContractType` → `L1`; `findContractByNo` → `null`; `insertContract` → `{ employeeId, ...data }` | Trả về hợp đồng `contractNo` = `HĐ-2026-101`; `insertContract` được gọi với `("CB2026101", HOP_DONG_MOI)` | Đạt |
| UT_UC1.25_02 | WB_UC1.25_02 (P2, 2a Đ) | TC_UC1.25_03 | `employeeId` = `CB9999999`; `data` = `HOP_DONG_MOI` | `findEmployee` → `undefined` | Lỗi "Không thể tạo hợp đồng mới"; `insertContract` không được gọi | Đạt |
| UT_UC1.25_03 | WB_UC1.25_03 (P2, 2b Đ) | TC_UC1.25_04 | `employeeId` = `CB2026105`; `data` = `HOP_DONG_MOI` | `findEmployee` → `contractStatus: "valid"` | Lỗi "Không thể tạo hợp đồng mới"; `insertContract` không được gọi | Đạt |
| UT_UC1.25_04 | WB_UC1.25_04 (P3) | TC_UC1.25_05 | `employeeId` = `CB2026101`; `HOP_DONG_MOI` với `contractTypeId` = `L2` | `findEmployee` → `contractStatus: "none"`; `findActiveContractType("L2")` → `null` | Lỗi "Loại hợp đồng đã ngừng sử dụng"; `insertContract` không được gọi | Đạt |
| UT_UC1.25_05 | WB_UC1.25_05 (P4) | TC_UC1.25_18 | `employeeId` = `CB2026101`; `HOP_DONG_MOI` với `effectiveTo` = `2026-01-01` | `findEmployee` → `contractStatus: "none"`; `findActiveContractType` → `L1` | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"; `insertContract` không được gọi | Đạt |
| UT_UC1.25_06 | WB_UC1.25_06 (P5) | TC_UC1.25_22 | `employeeId` = `CB2026101`; `HOP_DONG_MOI` với `contractNo` = `HĐ-2025-102` | `findEmployee` → `contractStatus: "none"`; `findActiveContractType` → `L1`; `findContractByNo("HĐ-2025-102")` → hợp đồng đã có (`soHdDaCo`) | Lỗi "Số hợp đồng đã tồn tại"; `insertContract` không được gọi | Đạt |
| UT_UC1.25_07 | – (đặc tả: thời hạn 12–36 tháng) | TC_UC1.25_19 | `employeeId` = `CB2026101`; `HOP_DONG_MOI` với `effectiveTo` = `2027-10-08` (12 tháng − 1 ngày) | Như UT_UC1.25_01 | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | **Không đạt** – `promise resolved "{ employeeId: 'CB2026101', …(4) }" instead of rejecting` |
| UT_UC1.25_08 | – (đặc tả: không trùng HĐ cũ) | TC_UC1.25_21 | `employeeId` = `CB2026102`; `{ contractTypeId: "L1", contractNo: "HĐ-2026-102", effectiveFrom: "2026-10-24", effectiveTo: "2028-11-30" }` | `findEmployee` → CB2026102 (`pending_renewal`, HĐ cũ hết hạn `2026-10-24`); `findActiveContractType` → `L1`; `findContractByNo` → `null` | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | **Không đạt** – `promise resolved "{ employeeId: 'CB2026102', …(4) }" instead of rejecting` |

Sáu ca UT_UC1.25_01–06 đi đúng 6 đường của ca hộp trắng WB_UC1.25_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Hai ca UT_UC1.25_07, 08 không có trong bộ ca hộp trắng: mã chỉ so sánh hai ngày của chính HĐ mới nên hai ca này kiểm tra phần yêu cầu mà mã còn thiếu.

**d) Mã kiểm thử**

```ts
describe("createContract – UC 1.25 Thêm mới hợp đồng lao động", () => {
  test("UT_UC1.25_01 Test_CreateContract_NhanSuChuaHopDong_TaoThanhCong", async () => {
    // Dữ liệu: TC_UC1.25_25
    givenContractData();

    const hd = await createContract("CB2026101", HOP_DONG_MOI);

    expect(hd.contractNo).toBe("HĐ-2026-101");
    expect(db.insertContract).toHaveBeenCalledWith("CB2026101", HOP_DONG_MOI);
  });

  test("UT_UC1.25_02 Test_CreateContract_NhanSuKhongTonTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.25_03
    givenContractData();

    await expect(createContract("CB9999999", HOP_DONG_MOI)).rejects.toThrow("Không thể tạo hợp đồng mới");
    expect(db.insertContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.25_03 Test_CreateContract_NhanSuConHopDongHieuLuc_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.25_04
    givenContractData();

    await expect(createContract("CB2026105", HOP_DONG_MOI)).rejects.toThrow("Không thể tạo hợp đồng mới");
    expect(db.insertContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.25_04 Test_CreateContract_LoaiHopDongNgungSuDung_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.25_05
    givenContractData();

    await expect(createContract("CB2026101", { ...HOP_DONG_MOI, contractTypeId: "L2" }))
      .rejects.toThrow("Loại hợp đồng đã ngừng sử dụng");
    expect(db.insertContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.25_05 Test_CreateContract_NgayHetHanTruocNgayHieuLuc_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.25_18
    givenContractData();

    await expect(createContract("CB2026101", { ...HOP_DONG_MOI, effectiveTo: "2026-01-01" }))
      .rejects.toThrow("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước");
    expect(db.insertContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.25_06 Test_CreateContract_SoHopDongDaTonTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.25_22
    givenContractData({ soHdDaCo: ["HĐ-2025-102"] });

    await expect(createContract("CB2026101", { ...HOP_DONG_MOI, contractNo: "HĐ-2025-102" }))
      .rejects.toThrow("Số hợp đồng đã tồn tại");
    expect(db.insertContract).not.toHaveBeenCalled();
  });

  // Ca dưới thiết kế theo đặc tả UC 1.25 (không có trong bộ ca hộp trắng).
  test("UT_UC1.25_07 Test_CreateContract_ThoiHanThieu1NgayDuoiToiThieu_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.25_19 (min- của Ngày hết hạn: 12 tháng − 1 ngày)
    givenContractData();

    await expect(createContract("CB2026101", { ...HOP_DONG_MOI, effectiveTo: "2027-10-08" }),
      "đặc tả: loại L1 có thời hạn 12–36 tháng")
      .rejects.toThrow("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước");
  });

  // Ca dưới thiết kế theo đặc tả UC 1.25 (không có trong bộ ca hộp trắng).
  test("UT_UC1.25_08 Test_CreateContract_NgayHieuLucTrungNgayHetHanHopDongCu_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.25_21 (BR5 min-: Ngày hiệu lực = ngày hết hạn HĐ cũ 2026-10-24)
    givenContractData();

    await expect(createContract("CB2026102",
      { contractTypeId: "L1", contractNo: "HĐ-2026-102", effectiveFrom: "2026-10-24", effectiveTo: "2028-11-30" }),
      "đặc tả: Ngày hiệu lực phải sau ngày kết thúc HĐ cũ")
      .rejects.toThrow("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước");
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Dữ liệu lấy từ ca hộp đen*, *Đầu vào* và *Giá trị stub*: `givenContractData()` dựng toàn bộ stub dùng chung (nhân sự trong `NV`, loại `L1`, hôm nay…); riêng UT_UC1.25_06 gọi `givenContractData({ soHdDaCo: ["HĐ-2025-102"] })` để `findContractByNo` báo số `HĐ-2025-102` đã tồn tại. Tham số `data` lấy từ dữ liệu chuẩn `HOP_DONG_MOI`, chỉ ghi đè trường mà ca hộp đen thay đổi – đúng như cột *Dữ liệu kiểm thử* của ca đó; chú thích `// Dữ liệu: TC_UC1.25_xx` ghi ca hộp đen nguồn.
- **Act** (thực hiện) ← tên đơn vị: gọi `createContract(employeeId, data)`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: giá trị trả về kiểm tra bằng `expect(hd.contractNo).toBe(...)`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc có / không ghi CSDL kiểm tra bằng `toHaveBeenCalledWith(...)` / `not.toHaveBeenCalled()` trên `db.insertContract`.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.25_01 | Dữ liệu TC_UC1.25_25: CB2026101 `none` → câu 2 Sai; `L1` → câu 5 Sai; `2026-10-10` – `2028-10-09` → câu 7 Sai; `findContractByNo` → `null` → câu 10 Sai | `createContract("CB2026101", HOP_DONG_MOI)` | `hd.contractNo` là `HĐ-2026-101`; `insertContract` được gọi với `("CB2026101", HOP_DONG_MOI)` (câu 12 đã chạy) |
| UT_UC1.25_02 | Dữ liệu TC_UC1.25_03: `CB9999999` không có trong `NV` → `findEmployee` trả `undefined` → 2a Đúng | `createContract("CB9999999", HOP_DONG_MOI)` | `rejects.toThrow` đúng thông báo câu 3; `insertContract` không được gọi |
| UT_UC1.25_03 | Dữ liệu TC_UC1.25_04: CB2026105 có `contractStatus: "valid"` → 2a Sai, 2b Đúng | `createContract("CB2026105", HOP_DONG_MOI)` | Như UT_UC1.25_02 |
| UT_UC1.25_04 | Dữ liệu TC_UC1.25_05: `contractTypeId: "L2"` → `findActiveContractType` trả `null` → câu 5 Đúng | `createContract("CB2026101", { ...HOP_DONG_MOI, contractTypeId: "L2" })` | `rejects.toThrow` đúng thông báo câu 6; `insertContract` không được gọi |
| UT_UC1.25_05 | Dữ liệu TC_UC1.25_18: `effectiveTo: "2026-01-01"` ≤ `effectiveFrom` → câu 7 Đúng | `createContract("CB2026101", { ...HOP_DONG_MOI, effectiveTo: "2026-01-01" })` | `rejects.toThrow` đúng thông báo câu 8; `insertContract` không được gọi |
| UT_UC1.25_06 | Dữ liệu TC_UC1.25_22: `soHdDaCo: ["HĐ-2025-102"]` → `findContractByNo` trả hợp đồng → câu 10 Đúng | `createContract("CB2026101", { ...HOP_DONG_MOI, contractNo: "HĐ-2025-102" })` | `rejects.toThrow` đúng thông báo câu 11; `insertContract` không được gọi |
| UT_UC1.25_07 | Dữ liệu TC_UC1.25_19: như ca 01 nhưng `effectiveTo: "2027-10-08"` (12 tháng − 1 ngày) | `createContract("CB2026101", { ...HOP_DONG_MOI, effectiveTo: "2027-10-08" })` | `rejects.toThrow` thông báo câu 8 (theo đặc tả); tham số thứ hai của `expect` là thông điệp giải thích khi test không đạt |
| UT_UC1.25_08 | Dữ liệu TC_UC1.25_21: CB2026102 `pending_renewal` → câu 2 Sai; `effectiveFrom: "2026-10-24"` = ngày hết hạn HĐ cũ | `createContract("CB2026102", { …, effectiveFrom: "2026-10-24", … })` | `rejects.toThrow` thông báo câu 8 (theo đặc tả); hàm không tra HĐ cũ nên dự kiến không đạt |

#### Kiểm thử tự động

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.25-them-hop-dong.spec.ts`. Trong 55 ca hộp đen đã thiết kế: **13 đạt / 42 không đạt / 0 chưa có kết quả** trong báo cáo chạy (tỷ lệ đạt 23,6%).

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.25_01 | Hủy khi nhập Mã nhân sự | Mã nhân sự: `CB2026101` | Quay lại danh sách nhân sự; không tạo HĐ. | `TC_UC1.25_01` (mục b) |
| TC_UC1.25_02 | Mã nhân sự để trống | Mã nhân sự: *(trống)* | Báo "Không thể tạo hợp đồng mới" (E1); use case kết thúc. | `TC_UC1.25_02` (mục b) |
| TC_UC1.25_03 | Mã nhân sự không tồn tại | Mã nhân sự: `CB9999999` | Như TC_UC1.25_02. | `TC_UC1.25_03` (mục b) |
| TC_UC1.25_04 | Nhân sự "Còn hiệu lực", còn 31 ngày (max+) | Mã nhân sự: `CB2026105` (`HĐ-2025-105` hết hạn `09/11/2026`, r = 31) | Như TC_UC1.25_02. | `TC_UC1.25_04` (mục b) |
| TC_UC1.25_05 | Chọn loại đã ngừng sử dụng | Mã: `CB2026101`; Loại: `Hợp đồng theo mùa vụ` (L2) | Báo "Loại hợp đồng đã ngừng sử dụng"; quay lại chọn loại, biểu mẫu thông tin HĐ không mở. | `TC_UC1.25_05` (mục b) |
| TC_UC1.25_06 | Vượt số lần ký L1 (k = 3, max+) | Mã: `CB2026106` (đã ký L1 2 lần); Loại: L1 | Báo "Vui lòng chọn loại hợp đồng khác." (E2); quay lại chọn loại. | `TC_UC1.25_06` (mục b) |
| TC_UC1.25_07 | Số HĐ để trống | Số HĐ: *(trống)* | Báo "Số hợp đồng không được để trống"; giữ dữ liệu đã nhập; không tạo HĐ. | `TC_UC1.25_07` (mục b) |
| TC_UC1.25_08 | Số HĐ có chữ thường, khoảng trắng, ký tự đặc biệt | Số HĐ: `hđ 2026#101` | Báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /"; không tạo HĐ. | `TC_UC1.25_08` (mục b) |
| TC_UC1.25_09 | Ngày ký để trống | Ngày ký: *(trống)* | Báo "Ngày ký không được để trống"; không tạo HĐ. | `TC_UC1.25_09` (mục b) |
| TC_UC1.25_10 | Ngày ký không có thật | Ngày ký: `31/09/2026` | Báo "Ngày ký không hợp lệ"; không tạo HĐ. | `TC_UC1.25_10` (mục b) |
| TC_UC1.25_11 | Ngày ký sau hôm nay (max+) | Ngày ký: `10/10/2026` | Báo "Ngày ký không được trong tương lai"; không tạo HĐ. | `TC_UC1.25_11` (mục b) |
| TC_UC1.25_12 | Ngày hiệu lực để trống | Ngày hiệu lực: *(trống)* | Báo "Ngày hiệu lực không được để trống"; không tạo HĐ. | `TC_UC1.25_12` (mục b) |
| TC_UC1.25_13 | Ngày hiệu lực không có thật | Ngày hiệu lực: `31/11/2026` | Báo "Ngày hiệu lực không hợp lệ"; không tạo HĐ. | `TC_UC1.25_13` (mục b) |
| TC_UC1.25_14 | Ngày hết hạn để trống | Ngày hết hạn: *(trống)* | Báo "Ngày hết hạn không được để trống"; không tạo HĐ. | `TC_UC1.25_14` (mục b) |
| TC_UC1.25_15 | Ngày hết hạn không có thật | Ngày hết hạn: `30/02/2028` | Báo "Ngày hết hạn không hợp lệ"; không tạo HĐ. | `TC_UC1.25_15` (mục b) |
| TC_UC1.25_16 | Chưa chọn Đơn vị công tác | Đơn vị: *(chưa chọn)* | Báo "Vui lòng chọn đơn vị công tác"; không tạo HĐ. | `TC_UC1.25_16` (mục b) |
| TC_UC1.25_17 | Tệp đính kèm không phải PDF | File: `HD_2026_101.docx` | Báo "Chỉ chấp nhận tệp PDF"; không tạo HĐ. | `TC_UC1.25_17` (mục b) |
| TC_UC1.25_18 | Ngày hết hạn trước Ngày hiệu lực | Ngày hết hạn: `01/01/2026` | Báo "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3); không tạo HĐ. | `TC_UC1.25_18` (mục b) |
| TC_UC1.25_19 | Thời hạn thiếu 1 ngày so với 12 tháng (min-) | Ngày hết hạn: `08/10/2027` | Như TC_UC1.25_18. | `TC_UC1.25_19` (mục b) |
| TC_UC1.25_20 | Thời hạn thừa 1 ngày so với 36 tháng (max+) | Ngày hết hạn: `10/10/2029` | Như TC_UC1.25_18. | `TC_UC1.25_20` (mục b) |
| TC_UC1.25_21 | Ngày hiệu lực trùng ngày hết hạn HĐ cũ (BR5 min-) | Mã: `CB2026102`; Số HĐ `HĐ-2026-102`; Ngày hiệu lực: `24/10/2026`; Ngày hết hạn `30/11/2028` | Như TC_UC1.25_18; `HĐ-2025-102` giữ nguyên. | `TC_UC1.25_21` (mục b) |
| TC_UC1.25_22 | Số HĐ đã tồn tại | Số HĐ: `HĐ-2025-102` | Báo "Số hợp đồng đã tồn tại"; không tạo HĐ. | `TC_UC1.25_22` (mục b) |
| TC_UC1.25_23 | Ngày hiệu lực hôm qua – HĐ "Còn hiệu lực" (max-) | Ngày hiệu lực: `08/10/2026`; Ngày hết hạn: `07/10/2028` | Báo "Thêm mới hợp đồng thành công"; HĐ `HĐ-2026-101` gắn vào hồ sơ CB2026101, trạng thái "Còn hiệu lực"; trạng thái hợp đồng của nhân sự chuyển "Còn hiệu lực"; số lần ký L1 = 1. | `TC_UC1.25_23` (mục b) |
| TC_UC1.25_24 | Ngày hiệu lực hôm nay – HĐ "Còn hiệu lực" (max) | Ngày hiệu lực: `09/10/2026`; Ngày hết hạn: `08/10/2028` | Như TC_UC1.25_23. | `TC_UC1.25_24` (mục b) |
| TC_UC1.25_25 | Tạo thành công – giá trị danh nghĩa | Dữ liệu chuẩn | Báo "Thêm mới hợp đồng thành công"; HĐ `HĐ-2026-101` gắn vào hồ sơ CB2026101 kèm tệp PDF, trạng thái "Chưa có hiệu lực"; trạng thái hợp đồng của CB2026101 vẫn "Chưa hợp đồng" (HĐ mới chưa áp dụng – RB7); số lần ký L1 = 1. | `TC_UC1.25_25` (mục b) |
| TC_UC1.25_26 | Ký tiếp, HĐ cũ còn 15 ngày (X1 nom, X2 k = 2 max) | Mã: `CB2026102`; Số HĐ `HĐ-2026-102`; Ngày hiệu lực `01/12/2026`; Ngày hết hạn `30/11/2028` | Báo "Thêm mới hợp đồng thành công"; HĐ `HĐ-2026-102` của CB2026102, "Chưa có hiệu lực"; `HĐ-2025-102` giữ nguyên; trạng thái hợp đồng của nhân sự vẫn "Chờ gia hạn" (HĐ đang áp dụng vẫn là HĐ cũ – RB7); số lần ký L1 = 2. | `TC_UC1.25_26` (mục b) |
| TC_UC1.25_27 | Ký tiếp, HĐ cũ còn 29 ngày (X1 max-) | Mã: `CB2026107` (`HĐ-2024-107` hết hạn `07/11/2026`); Số HĐ `HĐ-2026-107`; Ngày hiệu lực `01/12/2026`; Ngày hết hạn `30/11/2028` | Như TC_UC1.25_26 (HĐ `HĐ-2026-107` của CB2026107). | `TC_UC1.25_27` (mục b) |
| TC_UC1.25_28 | Ký tiếp, HĐ cũ còn 30 ngày (X1 max) | Như TC_UC1.25_27 nhưng `HĐ-2024-107` hết hạn `08/11/2026` | Như TC_UC1.25_27. | `TC_UC1.25_28` (mục b) |
| TC_UC1.25_29 | Ngày ký hôm qua (max-) | Ngày ký: `08/10/2026` | Như TC_UC1.25_25. | `TC_UC1.25_29` (mục b) |
| TC_UC1.25_30 | Ngày ký hôm nay (max) | Ngày ký: `09/10/2026` | Như TC_UC1.25_25. | `TC_UC1.25_30` (mục b) |
| TC_UC1.25_31 | Ngày hiệu lực sau hôm nay 2 ngày (min+) | Ngày hiệu lực: `11/10/2026`; Ngày hết hạn: `10/10/2028` | Như TC_UC1.25_25. | `TC_UC1.25_31` (mục b) |
| TC_UC1.25_32 | Ngày hiệu lực ngay sau ngày hết hạn HĐ cũ (BR5 min) | Mã: `CB2026102`; Số HĐ `HĐ-2026-102`; Ngày hiệu lực `25/10/2026`; Ngày hết hạn `24/10/2028` | Như TC_UC1.25_26. | `TC_UC1.25_32` (mục b) |
| TC_UC1.25_33 | Ngày hiệu lực sau ngày hết hạn HĐ cũ 2 ngày (BR5 min+) | Mã: `CB2026102`; Số HĐ `HĐ-2026-102`; Ngày hiệu lực `26/10/2026`; Ngày hết hạn `25/10/2028` | Như TC_UC1.25_26. | `TC_UC1.25_33` (mục b) |
| TC_UC1.25_34 | Thời hạn đúng 12 tháng (min) | Ngày hết hạn: `09/10/2027` | Như TC_UC1.25_25. | `TC_UC1.25_34` (mục b) |
| TC_UC1.25_35 | Thời hạn 12 tháng + 1 ngày (min+) | Ngày hết hạn: `10/10/2027` | Như TC_UC1.25_25. | `TC_UC1.25_35` (mục b) |
| TC_UC1.25_36 | Thời hạn 36 tháng − 1 ngày (max-) | Ngày hết hạn: `08/10/2029` | Như TC_UC1.25_25. | `TC_UC1.25_36` (mục b) |
| TC_UC1.25_37 | Thời hạn đúng 36 tháng (max) | Ngày hết hạn: `09/10/2029` | Như TC_UC1.25_25. | `TC_UC1.25_37` (mục b) |
| TC_UC1.25_38 | Chỉ nhập trường bắt buộc | Nội dung: *(trống)*; File: *(không tải)* | Như TC_UC1.25_25 nhưng HĐ không có nội dung và tệp đính kèm. | `TC_UC1.25_38` (mục b) |
| TC_UC1.25_39 | Ký tiếp sau ngày chấm dứt nhưng trước ngày hết hạn ban đầu | Số HĐ chưa dùng: `HĐ-2026-108`; Ngày hiệu lực: `12/10/2026`; Ngày hết hạn: `11/10/2028`; các trường khác theo dữ liệu chuẩn. | Báo "Thêm mới hợp đồng thành công"; thêm một HĐ của CB2026108 với ngày đã nhập, trạng thái "Chưa có hiệu lực"; số lần ký L1 = 2; Ngày chấm dứt và Ngày hết hạn ban đầu của `HĐ-2025-108` giữ nguyên. | `TC_UC1.25_39` (mục b) |
| TC_UC1.25_40 | Loại ngừng sử dụng, đồng thời vượt số lần ký loại đó | Mã: `CB2026109` (đã ký L2 2 lần); Loại: `Hợp đồng theo mùa vụ` (L2) | Báo "Loại hợp đồng đã ngừng sử dụng" (**không** phải "Vui lòng chọn loại hợp đồng khác."); quay lại chọn loại, biểu mẫu thông tin HĐ không mở. | `TC_UC1.25_40` (mục b) |
| TC_UC1.25_41 | Số HĐ chỉ sai chữ thường | Số HĐ: `hđ-2026-101` | Như TC_UC1.25_08. | `TC_UC1.25_41` (mục b) |
| TC_UC1.25_42 | Số HĐ chỉ sai khoảng trắng ở giữa | Số HĐ: `HĐ 2026 101` | Như TC_UC1.25_08. | `TC_UC1.25_42` (mục b) |
| TC_UC1.25_43 | Số HĐ chỉ sai ký tự đặc biệt | Số HĐ: `HĐ-2026#101` | Như TC_UC1.25_08. | `TC_UC1.25_43` (mục b) |
| TC_UC1.25_44 | Số HĐ chỉ gồm khoảng trắng | Số HĐ: `"   "` (3 khoảng trắng) | Như TC_UC1.25_07 ("Số hợp đồng không được để trống"). | `TC_UC1.25_44` (mục b) |
| TC_UC1.25_45 | Hai trường cùng sai: Số HĐ trống và Ngày ký sau hôm nay | Số HĐ: *(trống)*; Ngày ký: `10/10/2026` | Bước 4: chỉ báo "Số hợp đồng không được để trống" (trường sai đầu tiên), giữ dữ liệu đã nhập. Bước 5: báo "Ngày ký không được trong tương lai". Không tạo HĐ. | `TC_UC1.25_45` (mục b) |
| TC_UC1.25_46 | Ngày ký sai định dạng | Ngày ký: `2026-10-01` | Như TC_UC1.25_10. | `TC_UC1.25_46` (mục b) |
| TC_UC1.25_47 | Ngày hiệu lực không phải ngày | Ngày hiệu lực: `abc` | Như TC_UC1.25_13. | `TC_UC1.25_47` (mục b) |
| TC_UC1.25_48 | Ngày hết hạn sai định dạng | Ngày hết hạn: `09-10-2028` | Như TC_UC1.25_15. | `TC_UC1.25_48` (mục b) |
| TC_UC1.25_49 | Ngày hết hạn 29/02 năm không nhuận | Ngày hết hạn: `29/02/2027` | Như TC_UC1.25_15. | `TC_UC1.25_49` (mục b) |
| TC_UC1.25_50 | Nhân sự chỉ có HĐ "Chưa có hiệu lực", thêm HĐ trùng thời gian | Mã: `CB2026110` ("Chưa hợp đồng", `HĐ-2026-110` `01/11/2026` – `31/10/2028`); Số HĐ `HĐ-2026-111`; Ngày hiệu lực `10/10/2026`; Ngày hết hạn `09/10/2028` | Bước 1–2 qua được (nhân sự không "Còn hiệu lực", k = 2); khi Lưu báo E3 như TC_UC1.25_18; không tạo HĐ; `HĐ-2026-110` giữ nguyên. | `TC_UC1.25_50` (mục b) |
| TC_UC1.25_51 | Số HĐ có khoảng trắng hai đầu | Số HĐ: `" HĐ-2026-101 "` | Như TC_UC1.25_25; Số HĐ được lưu là `HĐ-2026-101` (đã cắt khoảng trắng). | `TC_UC1.25_51` (mục b) |
| TC_UC1.25_52 | Ký tiếp, HĐ cũ hết hạn hôm nay (X1 min, r = 0) | Như TC_UC1.25_27 nhưng `HĐ-2024-107` hết hạn `09/10/2026` (nhân sự "Chờ gia hạn") | Như TC_UC1.25_27. | `TC_UC1.25_52` (mục b) |
| TC_UC1.25_53 | Ký tiếp, HĐ cũ còn 1 ngày (X1 min+, r = 1) | Như TC_UC1.25_27 nhưng `HĐ-2024-107` hết hạn `10/10/2026` | Như TC_UC1.25_27. | `TC_UC1.25_53` (mục b) |
| TC_UC1.25_54 | Ký tiếp, HĐ cũ vừa hết hạn hôm qua (X1 min-, r = −1) | Như TC_UC1.25_27 nhưng `HĐ-2024-107` hết hạn `08/10/2026` | Bước 0: `HĐ-2024-107` "Hết hiệu lực", nhân sự "Chưa hợp đồng". Báo "Thêm mới hợp đồng thành công"; HĐ `HĐ-2026-107` "Chưa có hiệu lực"; nhân sự vẫn "Chưa hợp đồng"; số lần ký L1 = 2. | `TC_UC1.25_54` (mục b) |
| TC_UC1.25_55 | Ngày hết hạn 29/02 năm nhuận | Ngày hết hạn: `29/02/2028` | Như TC_UC1.25_25 (lưu Ngày hết hạn `29/02/2028`). | `TC_UC1.25_55` (mục b) |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.25: THÊM MỚI HỢP ĐỒNG LAO ĐỘNG (Ngô Đức Nam Khánh)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.25_01 … TC_UC1.25_55.
// sd() dời các ngày hợp lệ cùng số ngày chênh giữa ngày chạy và ngày mốc 09/10/2026.
import type { Page } from "@playwright/test";
import {
  type Details,
  L1,
  L2,
  UNIT_NAME,
  contractRow,
  ensureContractTypes,
  fillDetails,
  openContracts,
  sdIso,
  setupStaff,
  signedCount,
  staffContractStatus,
} from "./support/contracts";
import { sql } from "./support/db";
import { expect, expectMessage, expectMessageSoft, loginTccb, test, typeDate } from "./support/fixtures";

const API = process.env.API_URL ?? "http://localhost:3000";
type Data = Details & { staff: string; type: string };
/** Dữ liệu chuẩn. */
const STD: Required<Omit<Data, "unit" | "file">> & { unit: string | null; file: string | null } = {
  staff: "CB2026101",
  type: L1,
  contractNo: "HĐ-2026-101",
  signedOn: "01/10/2026",
  effectiveFrom: "10/10/2026",
  effectiveTo: "09/10/2028",
  unit: UNIT_NAME,
  content: "Giảng dạy, nghiên cứu khoa học theo phân công của Khoa",
  file: "HD_2026_101.pdf",
};

const MSG = {
  cannot: "Không thể tạo hợp đồng mới",
  typeInactive: "Loại hợp đồng đã ngừng sử dụng",
  otherType: "Vui lòng chọn loại hợp đồng khác.",
  noEmpty: "Số hợp đồng không được để trống",
  noChars: "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /",
  signedEmpty: "Ngày ký không được để trống",
  signedInvalid: "Ngày ký không hợp lệ",
  signedFuture: "Ngày ký không được trong tương lai",
  effEmpty: "Ngày hiệu lực không được để trống",
  effInvalid: "Ngày hiệu lực không hợp lệ",
  toEmpty: "Ngày hết hạn không được để trống",
  toInvalid: "Ngày hết hạn không hợp lệ",
  unit: "Vui lòng chọn đơn vị công tác",
  pdf: "Chỉ chấp nhận tệp PDF",
  period: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước",
  exists: "Số hợp đồng đã tồn tại",
  success: "Thêm mới hợp đồng thành công",
};

/** CSDL có sẵn (khôi phục trước mỗi ca). */
async function resetData(hd107To = "07/11/2026") {
  await ensureContractTypes();
  await setupStaff("CB2026101", "Trịnh Văn Bách", "none", []);
  await setupStaff("CB2026102", "Trần Thị Cúc", "renewal_wait", [
    { no: "HĐ-2025-102", from: "25/10/2025", to: "24/10/2026", status: "renewal_wait" },
  ]);
  await setupStaff("CB2026105", "Lê Văn Định", "valid", [
    { no: "HĐ-2025-105", from: "10/11/2025", to: "09/11/2026", status: "valid" },
  ]);
  await setupStaff("CB2026106", "Phạm Thị Giang", "renewal_wait", [
    { no: "HĐ-2024-106", from: "01/11/2024", to: "31/10/2025", status: "expired" },
    { no: "HĐ-2025-106", from: "01/11/2025", to: "31/10/2026", status: "renewal_wait" },
  ]);
  await setupStaff("CB2026107", "Hoàng Văn Khang", "valid", [
    { no: "HĐ-2024-107", from: "08/11/2024", to: hd107To, status: "valid" },
  ]);
  await sql("delete from employment_contracts where contract_no in ('HĐ-2026-101','HĐ-2026-102','HĐ-2026-107')");
}

const dialog = (page: Page) => page.getByRole("dialog", { name: "Thêm mới hợp đồng" });

/** Bước 1–2: mở "Thêm mới hợp đồng", nhập Mã nhân sự, nhấn "Kiểm tra". */
async function enterStaff(page: Page, staff: string) {
  await page.getByRole("button", { name: "Thêm mới hợp đồng" }).click();
  await expect(dialog(page)).toBeVisible();
  await dialog(page).locator("#contract-staff-code").fill(staff);
  await dialog(page).getByRole("button", { name: "Kiểm tra" }).click();
}

/** Bước 3: chọn Loại hợp đồng. Loại không có trong danh sách thì ghi chú lại và đóng danh sách. */
async function chooseType(page: Page, type: string) {
  const trigger = dialog(page).locator('button[role="combobox"]').first();
  await expect(trigger).toBeVisible();
  await trigger.click();
  const option = page.getByRole("option", { name: type, exact: true });
  if (await option.count()) {
    await option.click();
  } else {
    const shown = await page.getByRole("option").allInnerTexts();
    test.info().annotations.push({ type: "Ghi chú", description: `"${type}" không có trong danh sách Loại hợp đồng (${shown.join("; ")})` });
    await page.keyboard.press("Escape");
  }
}

const detailsForm = (page: Page) => dialog(page).locator("form");

/** Bước 4–5: nhập thông tin HĐ và nhấn "Lưu". */
async function fillAndSave(page: Page, d: Data) {
  await expect(detailsForm(page)).toBeVisible();
  await fillDetails(page, detailsForm(page), d);
  await dialog(page).getByRole("button", { name: "Lưu", exact: true }).click();
}

test.describe("UC 1.25 – Thêm mới hợp đồng lao động", () => {
  test.beforeEach(async ({ page }) => {
    await resetData();
    await loginTccb(page); // Phòng TCCB
    await openContracts(page, "CB2026101");
  });

  test("TC_UC1.25_01 – Hủy khi nhập Mã nhân sự", async ({ page }) => {
    await page.getByRole("button", { name: "Thêm mới hợp đồng" }).click();
    await dialog(page).locator("#contract-staff-code").fill("CB2026101");
    await dialog(page).getByRole("button", { name: "Hủy" }).click();
    await expect(dialog(page)).toBeHidden();
    expect(await contractRow("HĐ-2026-101"), "không tạo HĐ").toBeNull();
    await expect(page, "quay lại danh sách nhân sự").toHaveURL(/\/employees\/?(\?.*)?$/);
  });

  for (const [id, title, staff] of [
    ["TC_UC1.25_02", "Mã nhân sự để trống", ""],
    ["TC_UC1.25_03", "Mã nhân sự không tồn tại", "CB9999999"],
    ["TC_UC1.25_04", "Nhân sự \"Còn hiệu lực\", còn 31 ngày (max+)", "CB2026105"],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await enterStaff(page, staff);
      await expectMessage(page, MSG.cannot);
      await expect(dialog(page).locator('button[role="combobox"]'), "use case kết thúc – không sang bước chọn loại").toHaveCount(0);
    });
  }

  test("TC_UC1.25_05 – Chọn loại đã ngừng sử dụng", async ({ page }) => {
    await enterStaff(page, "CB2026101");
    await chooseType(page, L2);
    await expectMessage(page, MSG.typeInactive);
    await expect(detailsForm(page), "biểu mẫu thông tin HĐ không mở").toBeHidden();
  });

  test("TC_UC1.25_06 – Vượt số lần ký L1 (k = 3, max+)", async ({ page }) => {
    await enterStaff(page, "CB2026106");
    await chooseType(page, L1);
    await expectMessage(page, MSG.otherType);
    await expect(detailsForm(page), "quay lại chọn loại").toBeHidden();
  });

  // ------------------------------------------------------------------ một trường thông tin HĐ sai
  const invalid: Array<[string, string, Partial<Data>, string]> = [
    ["TC_UC1.25_07", "Số HĐ để trống", { contractNo: "" }, MSG.noEmpty],
    ["TC_UC1.25_08", "Số HĐ có chữ thường, khoảng trắng, ký tự đặc biệt", { contractNo: "hđ 2026#101" }, MSG.noChars],
    ["TC_UC1.25_09", "Ngày ký để trống", { signedOn: "" }, MSG.signedEmpty],
    ["TC_UC1.25_10", "Ngày ký không có thật", { signedOn: "31/09/2026" }, MSG.signedInvalid],
    ["TC_UC1.25_11", "Ngày ký sau hôm nay (max+)", { signedOn: "10/10/2026" }, MSG.signedFuture],
    ["TC_UC1.25_12", "Ngày hiệu lực để trống", { effectiveFrom: "" }, MSG.effEmpty],
    ["TC_UC1.25_13", "Ngày hiệu lực không có thật", { effectiveFrom: "31/11/2026" }, MSG.effInvalid],
    ["TC_UC1.25_14", "Ngày hết hạn để trống", { effectiveTo: "" }, MSG.toEmpty],
    ["TC_UC1.25_15", "Ngày hết hạn không có thật", { effectiveTo: "30/02/2028" }, MSG.toInvalid],
    ["TC_UC1.25_16", "Chưa chọn Đơn vị công tác", { unit: null }, MSG.unit],
    ["TC_UC1.25_17", "Tệp đính kèm không phải PDF", { file: "HD_2026_101.docx" }, MSG.pdf],
    ["TC_UC1.25_18", "Ngày hết hạn trước Ngày hiệu lực", { effectiveTo: "01/01/2026" }, MSG.period],
    ["TC_UC1.25_19", "Thời hạn thiếu 1 ngày so với 12 tháng (min-)", { effectiveTo: "08/10/2027" }, MSG.period],
    ["TC_UC1.25_20", "Thời hạn thừa 1 ngày so với 36 tháng (max+)", { effectiveTo: "10/10/2029" }, MSG.period],
    [
      "TC_UC1.25_21",
      "Ngày hiệu lực trùng ngày hết hạn HĐ cũ (BR5 min-)",
      { staff: "CB2026102", contractNo: "HĐ-2026-102", effectiveFrom: "24/10/2026", effectiveTo: "30/11/2028" },
      MSG.period,
    ],
    ["TC_UC1.25_22", "Số HĐ đã tồn tại", { contractNo: "HĐ-2025-102" }, MSG.exists],
    ["TC_UC1.25_41", "Số HĐ chỉ sai chữ thường", { contractNo: "hđ-2026-101" }, MSG.noChars],
    ["TC_UC1.25_42", "Số HĐ chỉ sai khoảng trắng ở giữa", { contractNo: "HĐ 2026 101" }, MSG.noChars],
    ["TC_UC1.25_43", "Số HĐ chỉ sai ký tự đặc biệt", { contractNo: "HĐ-2026#101" }, MSG.noChars],
    ["TC_UC1.25_44", "Số HĐ chỉ gồm khoảng trắng", { contractNo: "   " }, MSG.noEmpty],
    ["TC_UC1.25_46", "Ngày ký sai định dạng", { signedOn: "2026-10-01" }, MSG.signedInvalid],
    ["TC_UC1.25_47", "Ngày hiệu lực không phải ngày", { effectiveFrom: "abc" }, MSG.effInvalid],
    ["TC_UC1.25_48", "Ngày hết hạn sai định dạng", { effectiveTo: "09-10-2028" }, MSG.toInvalid],
    ["TC_UC1.25_49", "Ngày hết hạn 29/02 năm không nhuận", { effectiveTo: "29/02/2027" }, MSG.toInvalid],
  ];
  for (const [id, title, change, message] of invalid) {
    test(`${id} – ${title}`, async ({ page }) => {
      const d = { ...STD, ...change };
      const before = await sql("select count(*)::int n from employment_contracts");
      await enterStaff(page, d.staff);
      await chooseType(page, d.type);
      await fillAndSave(page, d);
      await expectMessage(page, message);
      await expect(detailsForm(page), "giữ biểu mẫu với dữ liệu đã nhập").toBeVisible();
      expect(await sql("select count(*)::int n from employment_contracts"), "không tạo HĐ").toEqual(before);
      if (id === "TC_UC1.25_21") {
        const old = await contractRow("HĐ-2025-102");
        expect([old.status, old.effective_to], "HĐ-2025-102 giữ nguyên").toEqual(["renewal_wait", sdIso("24/10/2026")]);
      }
    });
  }

  test("TC_UC1.25_39 – Ký tiếp sau ngày chấm dứt nhưng trước ngày hết hạn ban đầu", async ({ page }) => {
    const d = { ...STD, staff: "CB2026108", contractNo: "HĐ-2026-108", effectiveFrom: "12/10/2026", effectiveTo: "11/10/2028" };
    const priorNo = "HĐ-2025-108";
    await setupStaff(d.staff, "Nhân sự kiểm thử 12539", "expired", [
      { no: priorNo, from: "25/10/2025", to: "24/10/2026", status: "expired", terminated: "07/10/2026" },
    ]);
    const prior = await contractRow(priorNo);
    expect([prior.terminated_on, prior.effective_to], "phân biệt hai mốc kết thúc").toEqual([sdIso("07/10/2026"), sdIso("24/10/2026")]);
    expect(prior.terminated_on < sdIso(d.effectiveFrom) && sdIso(d.effectiveFrom) < prior.effective_to).toBe(true);

    await enterStaff(page, d.staff);
    await chooseType(page, d.type);
    await fillAndSave(page, d);
    await expectMessageSoft(page, MSG.success);
    await expect(dialog(page)).toBeHidden();

    expect(await contractRow(d.contractNo)).toMatchObject({
      staff_code: d.staff, effective_from: sdIso(d.effectiveFrom), effective_to: sdIso(d.effectiveTo), status: "not_effective",
    });
    expect(await signedCount(d.staff), "số lần ký L1").toBe(2);
    expect(await contractRow(priorNo), "HĐ đã chấm dứt giữ nguyên").toEqual(prior);
  });

  // ------------------------------------------------------------------ tạo thành công
  type Ok = [string, string, Partial<Data>, { status: string; count: number; hd107To?: string }];
  const NE = "not_effective";
  const ok: Ok[] = [
    ["TC_UC1.25_23", "Ngày hiệu lực hôm qua – HĐ \"Còn hiệu lực\" (max-)", { effectiveFrom: "08/10/2026", effectiveTo: "07/10/2028" }, { status: "valid", count: 1 }],
    ["TC_UC1.25_24", "Ngày hiệu lực hôm nay – HĐ \"Còn hiệu lực\" (max)", { effectiveFrom: "09/10/2026", effectiveTo: "08/10/2028" }, { status: "valid", count: 1 }],
    ["TC_UC1.25_25", "Tạo thành công – giá trị danh nghĩa", {}, { status: NE, count: 1 }],
    ["TC_UC1.25_26", "Ký tiếp, HĐ cũ còn 15 ngày (X1 nom, X2 k = 2 max)", { staff: "CB2026102", contractNo: "HĐ-2026-102", effectiveFrom: "01/12/2026", effectiveTo: "30/11/2028" }, { status: NE, count: 2 }],
    ["TC_UC1.25_27", "Ký tiếp, HĐ cũ còn 29 ngày (X1 max-)", { staff: "CB2026107", contractNo: "HĐ-2026-107", effectiveFrom: "01/12/2026", effectiveTo: "30/11/2028" }, { status: NE, count: 2, hd107To: "07/11/2026" }],
    ["TC_UC1.25_28", "Ký tiếp, HĐ cũ còn 30 ngày (X1 max)", { staff: "CB2026107", contractNo: "HĐ-2026-107", effectiveFrom: "01/12/2026", effectiveTo: "30/11/2028" }, { status: NE, count: 2, hd107To: "08/11/2026" }],
    ["TC_UC1.25_29", "Ngày ký hôm qua (max-)", { signedOn: "08/10/2026" }, { status: NE, count: 1 }],
    ["TC_UC1.25_30", "Ngày ký hôm nay (max)", { signedOn: "09/10/2026" }, { status: NE, count: 1 }],
    ["TC_UC1.25_31", "Ngày hiệu lực sau hôm nay 2 ngày (min+)", { effectiveFrom: "11/10/2026", effectiveTo: "10/10/2028" }, { status: NE, count: 1 }],
    ["TC_UC1.25_32", "Ngày hiệu lực ngay sau ngày hết hạn HĐ cũ (BR5 min)", { staff: "CB2026102", contractNo: "HĐ-2026-102", effectiveFrom: "25/10/2026", effectiveTo: "24/10/2028" }, { status: NE, count: 2 }],
    ["TC_UC1.25_33", "Ngày hiệu lực sau ngày hết hạn HĐ cũ 2 ngày (BR5 min+)", { staff: "CB2026102", contractNo: "HĐ-2026-102", effectiveFrom: "26/10/2026", effectiveTo: "25/10/2028" }, { status: NE, count: 2 }],
    ["TC_UC1.25_34", "Thời hạn đúng 12 tháng (min)", { effectiveTo: "09/10/2027" }, { status: NE, count: 1 }],
    ["TC_UC1.25_35", "Thời hạn 12 tháng + 1 ngày (min+)", { effectiveTo: "10/10/2027" }, { status: NE, count: 1 }],
    ["TC_UC1.25_36", "Thời hạn 36 tháng − 1 ngày (max-)", { effectiveTo: "08/10/2029" }, { status: NE, count: 1 }],
    ["TC_UC1.25_37", "Thời hạn đúng 36 tháng (max)", { effectiveTo: "09/10/2029" }, { status: NE, count: 1 }],
    ["TC_UC1.25_38", "Chỉ nhập trường bắt buộc", { content: "", file: null }, { status: NE, count: 1 }],
    ["TC_UC1.25_51", "Số HĐ có khoảng trắng hai đầu", { contractNo: " HĐ-2026-101 " }, { status: NE, count: 1 }],
    ["TC_UC1.25_52", "Ký tiếp, HĐ cũ hết hạn hôm nay (X1 min, r = 0)", { staff: "CB2026107", contractNo: "HĐ-2026-107", effectiveFrom: "01/12/2026", effectiveTo: "30/11/2028" }, { status: NE, count: 2, hd107To: "09/10/2026" }],
    ["TC_UC1.25_53", "Ký tiếp, HĐ cũ còn 1 ngày (X1 min+, r = 1)", { staff: "CB2026107", contractNo: "HĐ-2026-107", effectiveFrom: "01/12/2026", effectiveTo: "30/11/2028" }, { status: NE, count: 2, hd107To: "10/10/2026" }],
  ];
  for (const [id, title, change, exp] of ok) {
    test(`${id} – ${title}`, async ({ page }) => {
      if (exp.hd107To) await resetData(exp.hd107To); // HĐ-2024-107 hết hạn theo cột Dữ liệu
      const d = { ...STD, ...change };
      const oldBefore = await contractRow("HĐ-2025-102");
      await enterStaff(page, d.staff);
      await chooseType(page, d.type);
      await fillAndSave(page, d);
      await expectMessageSoft(page, MSG.success);
      await expect(dialog(page)).toBeHidden();

      const no = d.contractNo.trim(); // Số HĐ được lưu đã cắt khoảng trắng hai đầu
      const row = await contractRow(no);
      expect(row, `HĐ ${no} được tạo`).not.toBeNull();
      expect(row.staff_code, `gắn vào hồ sơ ${d.staff}`).toBe(d.staff);
      expect(row.status, "trạng thái HĐ").toBe(exp.status);
      expect([row.signed_on, row.effective_from, row.effective_to]).toEqual([
        sdIso(d.signedOn), sdIso(d.effectiveFrom), sdIso(d.effectiveTo),
      ]);
      expect(row.unit).toBe(UNIT_NAME);
      if (d.file) expect(row.file_name, "kèm tệp PDF").toBe(d.file);
      else expect(row.contract_file_id, "không có tệp đính kèm").toBeNull();
      expect(row.content_html || "", "nội dung HĐ").toBe(d.content);
      expect((await staffContractStatus(d.staff)).contract_status, "trạng thái HĐ của nhân sự theo HĐ mới nhất").toBe(exp.status);
      expect(await signedCount(d.staff), "số lần ký L1").toBe(exp.count);
      if (d.staff === "CB2026102") {
        const old = await contractRow("HĐ-2025-102");
        expect([old.status, old.effective_to], "HĐ-2025-102 giữ nguyên").toEqual([oldBefore.status, oldBefore.effective_to]);
      }
      if (d.staff === "CB2026101") {
        await expect(page.getByRole("row").filter({ hasText: no }).first(), "HĐ hiện trong tab Hợp đồng").toBeVisible();
      }
    });
  }

  test("TC_UC1.25_40 – Loại ngừng sử dụng, đồng thời vượt số lần ký loại đó", async ({ page }) => {
    await setupStaff("CB2026109", "Nhân sự kiểm thử 12540", "expired", [
      { no: "HĐ-2023-109", from: "01/01/2023", to: "31/12/2023", status: "expired", type: L2 },
      { no: "HĐ-2024-109", from: "01/01/2024", to: "31/12/2024", status: "expired", type: L2 },
    ]);
    expect(await signedCount("CB2026109", L2), "đã ký L2 2 lần").toBe(2);
    await enterStaff(page, "CB2026109");
    await chooseType(page, L2);
    await expectMessage(page, MSG.typeInactive);
    await expect(page.getByText(MSG.otherType), 'không báo "Vui lòng chọn loại hợp đồng khác."').toHaveCount(0);
    await expect(detailsForm(page), "biểu mẫu thông tin HĐ không mở").toBeHidden();
  });

  test("TC_UC1.25_45 – Hai trường cùng sai: Số HĐ trống và Ngày ký sau hôm nay", async ({ page }) => {
    const d = { ...STD, contractNo: "", signedOn: "10/10/2026" };
    const before = await sql("select count(*)::int n from employment_contracts");
    await enterStaff(page, d.staff);
    await chooseType(page, d.type);
    await fillAndSave(page, d);
    // Bước 4: chỉ báo trường sai đầu tiên
    await expectMessage(page, MSG.noEmpty);
    await expect(page.getByText(MSG.signedFuture), "chưa báo lỗi Ngày ký").toHaveCount(0);
    await expect(detailsForm(page).locator('input[name="contentHtml"], textarea[name="contentHtml"]'), "giữ dữ liệu đã nhập").toHaveValue(d.content);
    // Bước 5: nhập lại Số HĐ, giữ Ngày ký
    await detailsForm(page).locator('input[name="contractNo"]').fill("HĐ-2026-101");
    await dialog(page).getByRole("button", { name: "Lưu", exact: true }).click();
    await expectMessage(page, MSG.signedFuture);
    expect(await sql("select count(*)::int n from employment_contracts"), "không tạo HĐ").toEqual(before);
  });

  test("TC_UC1.25_50 – Nhân sự chỉ có HĐ \"Chưa có hiệu lực\", thêm HĐ trùng thời gian", async ({ page }) => {
    await sql("delete from employment_contracts where contract_no = 'HĐ-2026-111'");
    await setupStaff("CB2026110", "Nhân sự kiểm thử 12550", "none", [
      { no: "HĐ-2026-110", from: "01/11/2026", to: "31/10/2028", status: "not_effective" },
    ]);
    const prior = await contractRow("HĐ-2026-110");
    const d = { ...STD, staff: "CB2026110", contractNo: "HĐ-2026-111", effectiveFrom: "10/10/2026", effectiveTo: "09/10/2028" };
    await enterStaff(page, d.staff);
    await chooseType(page, d.type); // bước 1–2 qua được (k = 2)
    await fillAndSave(page, d);
    await expectMessage(page, MSG.period);
    expect(await contractRow("HĐ-2026-111"), "không tạo HĐ").toBeNull();
    expect(await contractRow("HĐ-2026-110"), "HĐ-2026-110 giữ nguyên").toEqual(prior);
  });

  test("TC_UC1.25_54 – Ký tiếp, HĐ cũ vừa hết hạn hôm qua (X1 min-, r = −1)", async ({ page }) => {
    await resetData("08/10/2026");
    // Bước 0: HĐ cũ đã tự chuyển "Hết hiệu lực", nhân sự "Chưa hợp đồng".
    // Dữ liệu vừa được dựng lại nên chạy job cập nhật trạng thái HĐ hằng ngày (00:05) của hệ thống trước khi kiểm tra.
    test.info().annotations.push({ type: "Ghi chú", description: "Bước 0: POST /api/jobs/contract-status/run (job hằng ngày của hệ thống)" });
    expect((await page.request.post(`${API}/api/jobs/contract-status/run`)).ok(), "chạy job trạng thái HĐ").toBeTruthy();
    await openContracts(page, "CB2026107");
    expect.soft((await contractRow("HĐ-2024-107")).status, 'HĐ-2024-107 "Hết hiệu lực"').toBe("expired");
    expect.soft((await staffContractStatus("CB2026107")).contract_status, 'nhân sự "Chưa hợp đồng"').toBe("none");
    const d = { ...STD, staff: "CB2026107", contractNo: "HĐ-2026-107", effectiveFrom: "01/12/2026", effectiveTo: "30/11/2028" };
    await enterStaff(page, d.staff);
    await chooseType(page, d.type);
    await fillAndSave(page, d);
    await expectMessageSoft(page, MSG.success);
    await expect(dialog(page)).toBeHidden();
    expect((await contractRow(d.contractNo))?.status, 'HĐ-2026-107 "Chưa có hiệu lực"').toBe("not_effective");
    expect((await staffContractStatus(d.staff)).contract_status, 'nhân sự vẫn "Chưa hợp đồng"').toBe("none");
    expect(await signedCount(d.staff), "số lần ký L1").toBe(2);
  });

  test("TC_UC1.25_55 – Ngày hết hạn 29/02 năm nhuận", async ({ page }) => {
    // Ngày 29/02 là giá trị đặc biệt nên gõ nguyên văn (không dời Δ); vẫn trong 12–36 tháng kể từ Ngày hiệu lực.
    const d = { ...STD };
    await enterStaff(page, d.staff);
    await chooseType(page, d.type);
    await expect(detailsForm(page)).toBeVisible();
    await fillDetails(page, detailsForm(page), d);
    await typeDate(detailsForm(page).locator('input[name="effectiveTo"]'), "29/02/2028");
    await dialog(page).getByRole("button", { name: "Lưu", exact: true }).click();
    await expectMessageSoft(page, MSG.success);
    await expect(dialog(page)).toBeHidden();
    const row = await contractRow(d.contractNo);
    expect(row, "HĐ được tạo").not.toBeNull();
    expect(row.effective_to, "lưu Ngày hết hạn 29/02/2028").toBe("2028-02-29");
    expect(row.status).toBe("not_effective");
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.25_01 | Không đạt | 10.0 | quay lại danh sách nhân sự (Expected pattern: /\/employees\/?(\?.*)?$/; Received string:  "http://localhost:5173/employees/c678786e-45a7-4af7-a6d0-99fac6efe9ed/contracts") |
| TC_UC1.25_02 | Không đạt | 10.3 | Không thấy thông báo "Không thể tạo hợp đồng mới". Hệ thống hiển thị: "Mã nhân sự không được để trống" |
| TC_UC1.25_03 | Đạt | 3.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_04 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_05 | Không đạt | 10.8 | Không thấy thông báo "Loại hợp đồng đã ngừng sử dụng". Hệ thống hiển thị: (không có thông báo nào) *Ghi chú:* "Hợp đồng theo mùa vụ" không có trong danh sách Loại hợp đồng (Hợp đồng thử việc; Hợp đồng xác định thời hạn (1 năm); Hợp đồng xác định thời hạn (2 năm); Hợp đồng xác định thời hạn (3 năm); Hợp đồng không xác định thời hạn; Hợp đồng vụ việc; Hợp đồng thỉnh giảng; Hợp đồng xác định thời hạn) |
| TC_UC1.25_06 | Đạt | 3.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_07 | Đạt | 5.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_08 | Không đạt | 12.6 | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_09 | Đạt | 6.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_10 | Không đạt | 14.5 | Không thấy thông báo "Ngày ký không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.25_11 | Đạt | 9.1 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_12 | Không đạt | 13.3 | Không thấy thông báo "Ngày hiệu lực không được để trống". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.25_13 | Không đạt | 14.7 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.25_14 | Không đạt | 15.3 | Không thấy thông báo "Ngày hết hạn không được để trống". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.25_15 | Không đạt | 14.7 | Không thấy thông báo "Ngày hết hạn không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.25_16 | Không đạt | 15.7 | Không thấy thông báo "Vui lòng chọn đơn vị công tác". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Đơn vị công tác không được để trống" |
| TC_UC1.25_17 | Không đạt | 14.1 | Không thấy thông báo "Chỉ chấp nhận tệp PDF". Hệ thống hiển thị: "Loại file không được hỗ trợ. Chỉ chấp nhận PDF, Excel, JPEG, PNG"; "Tải PDF thất bại"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_18 | Đạt | 8.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_19 | Đạt | 9.1 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_20 | Đạt | 7.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_21 | Đạt | 8.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_22 | Đạt | 7.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_23 | Không đạt | 14.7 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Còn hiệu lực)"]) |
| TC_UC1.25_24 | Không đạt | 16.0 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Còn hiệu lực)"]) |
| TC_UC1.25_25 | Không đạt | 16.2 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_26 | Không đạt | 17.2 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_27 | Không đạt | 16.5 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_28 | Không đạt | 15.5 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_29 | Không đạt | 14.6 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_30 | Không đạt | 15.0 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_31 | Không đạt | 15.7 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_32 | Không đạt | 15.6 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_33 | Không đạt | 15.4 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_34 | Không đạt | 14.6 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_35 | Không đạt | 13.1 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_36 | Không đạt | 13.3 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_37 | Không đạt | 14.3 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_38 | Không đạt | 12.4 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_39 | Không đạt | 14.2 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_40 | Không đạt | 11.1 | Không thấy thông báo "Loại hợp đồng đã ngừng sử dụng". Hệ thống hiển thị: (không có thông báo nào) *Ghi chú:* "Hợp đồng theo mùa vụ" không có trong danh sách Loại hợp đồng (Hợp đồng thử việc; Hợp đồng xác định thời hạn (1 năm); Hợp đồng xác định thời hạn (2 năm); Hợp đồng xác định thời hạn (3 năm); Hợp đồng không xác định thời hạn; Hợp đồng vụ việc; Hợp đồng thỉnh giảng; Hợp đồng xác định thời hạn) |
| TC_UC1.25_41 | Không đạt | 16.2 | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_42 | Không đạt | 15.5 | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_43 | Không đạt | 14.6 | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_44 | Đạt | 7.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_45 | Không đạt | 13.3 | chưa báo lỗi Ngày ký (Expected: 0; Received: 1) |
| TC_UC1.25_46 | Không đạt | 14.0 | Không thấy thông báo "Ngày ký không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Ngày không hợp lệ" |
| TC_UC1.25_47 | Không đạt | 13.9 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.25_48 | Không đạt | 14.3 | Không thấy thông báo "Ngày hết hạn không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_49 | Không đạt | 14.6 | Không thấy thông báo "Ngày hết hạn không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.25_50 | Đạt | 6.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_51 | Không đạt | 13.1 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_52 | Không đạt | 13.3 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_53 | Không đạt | 13.1 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_54 | Không đạt | 11.1 | nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") • expect(locator).toBeVisible() failed (Expected: visible; Received: <element(s) not found>) *Ghi chú:* Bước 0: POST /api/jobs/contract-status/run (job hằng ngày của hệ thống) |
| TC_UC1.25_55 | Không đạt | 13.8 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |

**d) Các ca không đạt – đối chiếu mong đợi và thực tế** (42 ca)

| Mã ca | Kết quả mong đợi (bảng hộp đen) | Kết quả thực tế (hệ thống) |
| :--- | :--- | :--- |
| TC_UC1.25_01 | Quay lại danh sách nhân sự; không tạo HĐ. | quay lại danh sách nhân sự (Expected pattern: /\/employees\/?(\?.*)?$/; Received string:  "http://localhost:5173/employees/c678786e-45a7-4af7-a6d0-99fac6efe9ed/contracts") |
| TC_UC1.25_02 | Báo "Không thể tạo hợp đồng mới" (E1); use case kết thúc. | Không thấy thông báo "Không thể tạo hợp đồng mới". Hệ thống hiển thị: "Mã nhân sự không được để trống" |
| TC_UC1.25_05 | Báo "Loại hợp đồng đã ngừng sử dụng"; quay lại chọn loại, biểu mẫu thông tin HĐ không mở. | Không thấy thông báo "Loại hợp đồng đã ngừng sử dụng". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.25_08 | Báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /"; không tạo HĐ. | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_10 | Báo "Ngày ký không hợp lệ"; không tạo HĐ. | Không thấy thông báo "Ngày ký không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.25_12 | Báo "Ngày hiệu lực không được để trống"; không tạo HĐ. | Không thấy thông báo "Ngày hiệu lực không được để trống". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.25_13 | Báo "Ngày hiệu lực không hợp lệ"; không tạo HĐ. | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.25_14 | Báo "Ngày hết hạn không được để trống"; không tạo HĐ. | Không thấy thông báo "Ngày hết hạn không được để trống". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.25_15 | Báo "Ngày hết hạn không hợp lệ"; không tạo HĐ. | Không thấy thông báo "Ngày hết hạn không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.25_16 | Báo "Vui lòng chọn đơn vị công tác"; không tạo HĐ. | Không thấy thông báo "Vui lòng chọn đơn vị công tác". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Đơn vị công tác không được để trống" |
| TC_UC1.25_17 | Báo "Chỉ chấp nhận tệp PDF"; không tạo HĐ. | Không thấy thông báo "Chỉ chấp nhận tệp PDF". Hệ thống hiển thị: "Loại file không được hỗ trợ. Chỉ chấp nhận PDF, Excel, JPEG, PNG"; "Tải PDF thất bại"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_23 | Báo "Thêm mới hợp đồng thành công"; HĐ `HĐ-2026-101` gắn vào hồ sơ CB2026101, trạng thái "Còn hiệu lực"; trạng thái hợp đồng của nhân sự chuyển "Còn hiệu lực"; số lần ký L1 = 1. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Còn hiệu lực)"]) |
| TC_UC1.25_24 | Như TC_UC1.25_23. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Còn hiệu lực)"]) |
| TC_UC1.25_25 | Báo "Thêm mới hợp đồng thành công"; HĐ `HĐ-2026-101` gắn vào hồ sơ CB2026101 kèm tệp PDF, trạng thái "Chưa có hiệu lực"; trạng thái hợp đồng của CB2026101 vẫn "Chưa hợp đồng" (HĐ mới chưa áp dụng – RB7); số lần ký L1 = 1. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_26 | Báo "Thêm mới hợp đồng thành công"; HĐ `HĐ-2026-102` của CB2026102, "Chưa có hiệu lực"; `HĐ-2025-102` giữ nguyên; trạng thái hợp đồng của nhân sự vẫn "Chờ gia hạn" (HĐ đang áp dụng vẫn là HĐ cũ – RB7); số lần ký L1 = 2. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_27 | Như TC_UC1.25_26 (HĐ `HĐ-2026-107` của CB2026107). | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_28 | Như TC_UC1.25_27. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_29 | Như TC_UC1.25_25. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_30 | Như TC_UC1.25_25. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_31 | Như TC_UC1.25_25. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_32 | Như TC_UC1.25_26. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_33 | Như TC_UC1.25_26. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_34 | Như TC_UC1.25_25. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_35 | Như TC_UC1.25_25. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_36 | Như TC_UC1.25_25. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_37 | Như TC_UC1.25_25. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_38 | Như TC_UC1.25_25 nhưng HĐ không có nội dung và tệp đính kèm. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_39 | Báo "Thêm mới hợp đồng thành công"; thêm một HĐ của CB2026108 với ngày đã nhập, trạng thái "Chưa có hiệu lực"; số lần ký L1 = 2; Ngày chấm dứt và Ngày hết hạn ban đầu của `HĐ-2025-108` giữ nguyên. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_40 | Báo "Loại hợp đồng đã ngừng sử dụng" (**không** phải "Vui lòng chọn loại hợp đồng khác."); quay lại chọn loại, biểu mẫu thông tin HĐ không mở. | Không thấy thông báo "Loại hợp đồng đã ngừng sử dụng". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.25_41 | Như TC_UC1.25_08. | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_42 | Như TC_UC1.25_08. | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_43 | Như TC_UC1.25_08. | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_45 | Bước 4: chỉ báo "Số hợp đồng không được để trống" (trường sai đầu tiên), giữ dữ liệu đã nhập. Bước 5: báo "Ngày ký không được trong tương lai". Không tạo HĐ. | chưa báo lỗi Ngày ký (Expected: 0; Received: 1) |
| TC_UC1.25_46 | Như TC_UC1.25_10. | Không thấy thông báo "Ngày ký không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Ngày không hợp lệ" |
| TC_UC1.25_47 | Như TC_UC1.25_13. | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.25_48 | Như TC_UC1.25_15. | Không thấy thông báo "Ngày hết hạn không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_49 | Như TC_UC1.25_15. | Không thấy thông báo "Ngày hết hạn không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.25_51 | Như TC_UC1.25_25; Số HĐ được lưu là `HĐ-2026-101` (đã cắt khoảng trắng). | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_52 | Như TC_UC1.25_27. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_53 | Như TC_UC1.25_27. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_54 | Bước 0: `HĐ-2024-107` "Hết hiệu lực", nhân sự "Chưa hợp đồng". Báo "Thêm mới hợp đồng thành công"; HĐ `HĐ-2026-107` "Chưa có hiệu lực"; nhân sự vẫn "Chưa hợp đồng"; số lần ký L1 = 2. | nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") • expect(locator).toBeVisible() failed (Expected: visible; Received: <element(s) not found>) |
| TC_UC1.25_55 | Như TC_UC1.25_25 (lưu Ngày hết hạn `29/02/2028`). | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✘   84 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_01 – Hủy khi nhập Mã nhân sự (10.0s)
  ✘   85 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_02 – Mã nhân sự để trống (10.3s)
  ✓   86 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_03 – Mã nhân sự không tồn tại (3.5s)
  ✓   87 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_04 – Nhân sự "Còn hiệu lực", còn 31 ngày (max+) (4.7s)
  ✘   88 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_05 – Chọn loại đã ngừng sử dụng (10.8s)
  ✓   89 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_06 – Vượt số lần ký L1 (k = 3, max+) (3.6s)
  ✓   90 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_07 – Số HĐ để trống (5.5s)
  ✘   91 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_08 – Số HĐ có chữ thường, khoảng trắng, ký tự đặc biệt (12.6s)
  ✓   92 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_09 – Ngày ký để trống (6.0s)
  ✘   93 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_10 – Ngày ký không có thật (14.5s)
  ✓   94 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_11 – Ngày ký sau hôm nay (max+) (9.1s)
  ✘   95 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_12 – Ngày hiệu lực để trống (13.3s)
  ✘   96 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_13 – Ngày hiệu lực không có thật (14.7s)
  ✘   97 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_14 – Ngày hết hạn để trống (15.3s)
  ✘   98 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_15 – Ngày hết hạn không có thật (14.7s)
  ✘   99 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_16 – Chưa chọn Đơn vị công tác (15.7s)
  ✘  100 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_17 – Tệp đính kèm không phải PDF (14.1s)
  ✓  101 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_18 – Ngày hết hạn trước Ngày hiệu lực (8.0s)
  ✓  102 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_19 – Thời hạn thiếu 1 ngày so với 12 tháng (min-) (9.1s)
  ✓  103 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_20 – Thời hạn thừa 1 ngày so với 36 tháng (max+) (7.4s)
  ✓  104 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_21 – Ngày hiệu lực trùng ngày hết hạn HĐ cũ (BR5 min-) (8.0s)
  ✓  105 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_22 – Số HĐ đã tồn tại (7.3s)
  ✘  106 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_41 – Số HĐ chỉ sai chữ thường (16.2s)
  ✘  107 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_42 – Số HĐ chỉ sai khoảng trắng ở giữa (15.5s)
  ✘  108 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_43 – Số HĐ chỉ sai ký tự đặc biệt (14.6s)
  ✓  109 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_44 – Số HĐ chỉ gồm khoảng trắng (7.4s)
  ✘  110 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_46 – Ngày ký sai định dạng (14.0s)
  ✘  111 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_47 – Ngày hiệu lực không phải ngày (13.9s)
  ✘  112 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_48 – Ngày hết hạn sai định dạng (14.3s)
  ✘  113 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_49 – Ngày hết hạn 29/02 năm không nhuận (14.6s)
  ✘  114 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_39 – Ký tiếp sau ngày chấm dứt nhưng trước ngày hết hạn ban đầu (14.2s)
  ✘  115 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_23 – Ngày hiệu lực hôm qua – HĐ "Còn hiệu lực" (max-) (14.7s)
  ✘  116 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_24 – Ngày hiệu lực hôm nay – HĐ "Còn hiệu lực" (max) (16.0s)
  ✘  117 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_25 – Tạo thành công – giá trị danh nghĩa (16.2s)
  ✘  118 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_26 – Ký tiếp, HĐ cũ còn 15 ngày (X1 nom, X2 k = 2 max) (17.2s)
  ✘  119 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_27 – Ký tiếp, HĐ cũ còn 29 ngày (X1 max-) (16.5s)
  ✘  120 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_28 – Ký tiếp, HĐ cũ còn 30 ngày (X1 max) (15.5s)
  ✘  121 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_29 – Ngày ký hôm qua (max-) (14.6s)
  ✘  122 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_30 – Ngày ký hôm nay (max) (15.0s)
  ✘  123 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_31 – Ngày hiệu lực sau hôm nay 2 ngày (min+) (15.7s)
  ✘  124 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_32 – Ngày hiệu lực ngay sau ngày hết hạn HĐ cũ (BR5 min) (15.6s)
  ✘  125 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_33 – Ngày hiệu lực sau ngày hết hạn HĐ cũ 2 ngày (BR5 min+) (15.4s)
  ✘  126 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_34 – Thời hạn đúng 12 tháng (min) (14.6s)
  ✘  127 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_35 – Thời hạn 12 tháng + 1 ngày (min+) (13.1s)
  ✘  128 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_36 – Thời hạn 36 tháng − 1 ngày (max-) (13.3s)
  ✘  129 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_37 – Thời hạn đúng 36 tháng (max) (14.3s)
  ✘  130 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_38 – Chỉ nhập trường bắt buộc (12.4s)
  ✘  131 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_51 – Số HĐ có khoảng trắng hai đầu (13.1s)
  ✘  132 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_52 – Ký tiếp, HĐ cũ hết hạn hôm nay (X1 min, r = 0) (13.3s)
  ✘  133 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_53 – Ký tiếp, HĐ cũ còn 1 ngày (X1 min+, r = 1) (13.1s)
  ✘  134 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_40 – Loại ngừng sử dụng, đồng thời vượt số lần ký loại đó (11.1s)
  ✘  135 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_45 – Hai trường cùng sai: Số HĐ trống và Ngày ký sau hôm nay (13.3s)
  ✓  136 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_50 – Nhân sự chỉ có HĐ "Chưa có hiệu lực", thêm HĐ trùng thời gian (6.2s)
  ✘  137 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_54 – Ký tiếp, HĐ cũ vừa hết hạn hôm qua (X1 min-, r = −1) (11.1s)
  ✘  138 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_55 – Ngày hết hạn 29/02 năm nhuận (13.8s)
```

**Nhận xét – lỗi phát hiện**

- **Thông báo thành công:** hệ thống báo "Thêm hợp đồng thành công (Chưa có hiệu lực / Còn hiệu lực)" thay cho "Thêm mới hợp đồng thành công" – 16 ca thành công (TC_UC1.25_23 – 38) không đạt chỉ vì câu thông báo; phần dữ liệu (HĐ gắn đúng hồ sơ, trạng thái HĐ theo Ngày hiệu lực so với hôm nay, số lần ký, tệp PDF, HĐ cũ giữ nguyên, trạng thái HĐ của nhân sự) đều đúng.
- **Không kiểm tra loại ký tự Số HĐ** (TC_UC1.25_08: `hđ 2026#101` được lưu).
- **Loại HĐ ngừng sử dụng bị ẩn khỏi danh sách** nên không có thông báo "Loại hợp đồng đã ngừng sử dụng" (TC_UC1.25_05).
- **Thông báo khác đặc tả:** mã nhân sự trống → "Mã nhân sự không được để trống" (TC_02); ngày trống → "Thời gian hợp đồng không hợp lệ…" (TC_12, 14); chưa chọn đơn vị → "Đơn vị công tác không được để trống" (TC_16); ngày không có thật bị trình duyệt chặn (TC_10, 13, 15).
- **TC_UC1.25_17:** tệp `.docx` bị từ chối khi tải lên ("Loại file không được hỗ trợ…") nhưng hợp đồng vẫn được lưu (không có tệp) thay vì không tạo HĐ.
- **TC_UC1.25_01:** "Hủy" đóng hộp thoại, ở lại tab Hợp đồng của hồ sơ, không quay lại danh sách nhân sự.
- **Ca bổ sung (TC_UC1.25_40–55):** Số HĐ chữ thường / khoảng trắng / ký tự đặc biệt đều được lưu (TC_41–43); hai trường sai cùng lúc báo cả hai lỗi (TC_45); ngày sai định dạng báo "Ngày không hợp lệ" chung hoặc bị trình duyệt chặn, `09-10-2028` còn được lưu thành công (TC_46–49). Loại ngừng sử dụng không có trong danh sách chọn nên không có thông báo (TC_40). TC_51–53, 55 lưu đúng dữ liệu (cắt khoảng trắng Số HĐ, ngày 29/02/2028…), chỉ sai câu thông báo thành công.
- **TC_UC1.25_54:** bước 0 chạy job cập nhật trạng thái HĐ hằng ngày của hệ thống (`POST /api/jobs/contract-status/run`): HĐ-2024-107 chuyển "Hết hiệu lực" đúng, nhưng job đồng thời chuyển CB2026107 sang **"Đã thôi việc"** (không phải "Chưa hợp đồng") nên không thêm được HĐ ký tiếp.

### Chỉnh sửa hợp đồng lao động chưa có hiệu lực (UC 1.27)

#### Đặc tả chức năng

**a) Mục đích và phạm vi**

- *Mục đích:* sửa sai sót nhập liệu hoặc cập nhật nội dung của một hợp đồng lao động (HĐ) đã tạo ở UC 1.25 **trước** thời điểm HĐ bắt đầu áp dụng, thay vì phải tạo HĐ mới; bảo đảm toàn vẹn dữ liệu (không chồng thời gian với HĐ khác của cùng nhân sự, không trùng Số HĐ, có lịch sử thay đổi).
- *Người dùng:* Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần sửa **một** HĐ đang "Chưa có hiệu lực"; không đổi được nhân sự sở hữu HĐ *(giả định)*. HĐ "Còn hiệu lực", "Chờ gia hạn", "Hết hiệu lực" không sửa được (A1). Trạng thái HĐ do hệ thống tự chuyển (UC 1.25): "Chưa có hiệu lực" → "Còn hiệu lực" khi đến Ngày hiệu lực. HĐ "Chưa có hiệu lực" luôn là HĐ mới nhất của nhân sự *(giả định)* nên chỉ cần so thời gian với HĐ **trước** nó.
- *Loại HĐ:* L1 `Hợp đồng xác định thời hạn`, thời hạn 12–36 tháng (cấu hình ở UC 4.20).
- *Cách dùng:* mở chi tiết HĐ của nhân sự (UC 4.26) → nhấn "Sửa hợp đồng" (chỉ hiện khi HĐ "Chưa có hiệu lực") → sửa các trường (điền sẵn giá trị hiện có) → nhấn "Lưu".

**b) Các trường dữ liệu và ràng buộc của từng trường**

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- |
| X1 | Hợp đồng được sửa | Chọn từ danh sách HĐ của nhân sự (UC 4.26) | Có | (1) Trạng thái "Chưa có hiệu lực" khi mở chi tiết HĐ.<br>(2) Khi nhấn "Lưu": HĐ còn tồn tại trong CSDL.<br>(3) Khi nhấn "Lưu": Ngày hiệu lực **hiện có** của HĐ `> hôm nay`. | Khi mở: nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa, báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." (A1); khi lưu: từ chối với cùng thông báo (E1); HĐ không còn trong CSDL khi lưu: "Không tìm thấy hợp đồng" *(giả định, theo mã rút gọn)* |
| X2 | Loại hợp đồng | Danh sách chọn, điền sẵn (chỉ gồm loại đang sử dụng, không xóa trắng được – *giả định*) | Có | (1) Loại đang sử dụng.<br>(2) Thời hạn ở X6 tính theo loại **đang chọn**. | – |
| X3 | Số hợp đồng | Chuỗi ký tự, điền sẵn | Có | (1) Chỉ gồm chữ in hoa (kể cả `Đ`), chữ số, dấu `-` và `/` *(giả định, như UC 1.25)*.<br>(2) Không trùng Số HĐ của **HĐ khác**; giữ nguyên số cũ của chính HĐ là hợp lệ.<br>(3) Không giới hạn độ dài (đặc tả không nêu). | Trống: "Số hợp đồng không được để trống"; ký tự khác: "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /" *(giả định)*; trùng: "Số hợp đồng đã tồn tại" *(giả định, theo mã nguồn)* |
| X4 | Ngày ký | Ngày `dd/mm/yyyy`, điền sẵn | Có | (1) Đúng định dạng `dd/mm/yyyy` và là ngày có thật trên lịch.<br>(2) `Ngày ký ≤ hôm nay`. | Trống: "Ngày ký không được để trống" *(giả định)*; không có thật: "Ngày ký không hợp lệ" *(giả định)*; sau hôm nay: "Ngày ký không được trong tương lai" |
| X5 | Ngày hiệu lực (mới) | Ngày `dd/mm/yyyy`, điền sẵn | Có | (1) Đúng định dạng `dd/mm/yyyy` và là ngày có thật trên lịch.<br>(2) `Ngày hiệu lực > hôm nay` (sau khi sửa HĐ vẫn "Chưa có hiệu lực").<br>(3) Nếu nhân sự có HĐ trước: `Ngày hiệu lực > Ngày kết thúc HĐ trước`. | Trống: "Ngày hiệu lực không được để trống" *(giả định)*; không có thật: "Ngày hiệu lực không hợp lệ" *(giả định)*; `≤ hôm nay`: "Ngày hiệu lực phải sau ngày hiện tại"; không sau HĐ trước: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| X6 | Ngày hết hạn | Ngày `dd/mm/yyyy`, điền sẵn | Có | (1) Đúng định dạng `dd/mm/yyyy` và là ngày có thật trên lịch.<br>(2) Sau Ngày hiệu lực.<br>(3) `Ngày hiệu lực + 12 tháng − 1 ngày ≤ Ngày hết hạn ≤ Ngày hiệu lực + 36 tháng − 1 ngày` (L1). | Trống: "Ngày hết hạn không được để trống" *(giả định)*; không có thật: "Ngày hết hạn không hợp lệ" *(giả định)*; không sau Ngày hiệu lực hoặc ngoài khoảng: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| X7 | Đơn vị công tác theo HĐ | Chọn trên cây cơ cấu tổ chức, điền sẵn | Có | (1) Một đơn vị trên cây (chỉ có đơn vị đang hoạt động – *giả định*). | "Vui lòng chọn đơn vị công tác" *(giả định)* |
| X8 | Nội dung hợp đồng | Rich text editor, điền sẵn | Không | (1) Tự do. | – |
| X9 | File PDF đính kèm | Tải tệp lên (thay tệp cũ), điền sẵn tệp hiện có | Không *(giả định)* | (1) Tệp mới (nếu thay) phải là `.pdf` *(giả định)*. | "Chỉ chấp nhận tệp PDF" *(giả định)* |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 → nút "Sửa hợp đồng" | Khi mở chi tiết HĐ (bước 3): HĐ không ở "Chưa có hiệu lực" thì ẩn / vô hiệu hóa nút, báo A1, use case kết thúc; các trường không được kiểm tra. |
| RB2 | X3 → X9 | Khi nhấn "Lưu", biểu mẫu kiểm tra lần lượt X3 (trống, loại ký tự), X4, X5 (trống, ngày có thật), X6 (trống, ngày có thật), X7, X9 và báo lỗi ở **trường sai đầu tiên** *(giả định)*; dữ liệu đã nhập được giữ lại, quay lại màn hình chỉnh sửa (E1). |
| RB3 | X1 ↔ hôm nay | Sau RB2, hệ thống kiểm tra lại HĐ: trước hết HĐ còn tồn tại trong CSDL (bị xóa trong lúc sửa → "Không tìm thấy hợp đồng" *(giả định, theo mã rút gọn câu 3)*); sau đó vẫn "Chưa có hiệu lực" **và** Ngày hiệu lực hiện có `> hôm nay` (HĐ có thể đã đến Ngày hiệu lực trong lúc đang sửa, trước khi hệ thống kịp chuyển trạng thái). Sai → "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." |
| RB4 | X5 ↔ hôm nay | Sau RB3: Ngày hiệu lực mới `> hôm nay`, để sau khi sửa HĐ vẫn "Chưa có hiệu lực". |
| RB5 | X2, X5 → X6; X5 ↔ HĐ trước | Sau RB4: Ngày hết hạn sau Ngày hiệu lực và thời hạn trong `[min, max]` của loại đang chọn; rồi Ngày hiệu lực `>` Ngày kết thúc HĐ trước của cùng nhân sự (Ngày chấm dứt nếu HĐ trước đã chấm dứt trước hạn, ngược lại là Ngày hết hạn). |
| RB6 | X3 ↔ CSDL | Cuối cùng: Số HĐ không trùng HĐ **khác** (bỏ qua chính HĐ đang sửa). |
| RB7 | Lưu ↔ lịch sử | Hợp lệ hết → cập nhật HĐ, trạng thái vẫn "Chưa có hiệu lực", ghi 1 dòng lịch sử thay đổi (người sửa, thời điểm, nội dung thay đổi – *giả định*). |

*Đối chiếu với mã rút gọn của báo cáo* (`updateContract` ở mục Kiểm thử hộp trắng của UC này): hàm mô phỏng kiểm tra HĐ tồn tại (câu 3), RB3 (câu 5), RB4 (câu 7) và RB6 (câu 10). RB1, RB2 không thuộc hàm này. Mã rút gọn không thực hiện RB5: kiểm tra thứ tự hai ngày, thời hạn 12–36 tháng và trùng thời gian với HĐ trước. BUG_UC1.27_01 ghi nhận sai khác của hàm rút gọn về thứ tự ngày; không phải kết luận về backend HRMS.

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| HĐ "Chưa có hiệu lực", mọi trường hợp lệ | "Cập nhật hợp đồng thành công" *(giả định)*; chi tiết HĐ hiện dữ liệu mới, trạng thái "Chưa có hiệu lực" | Cập nhật bản ghi HĐ; thêm 1 dòng lịch sử thay đổi |
| HĐ không ở "Chưa có hiệu lực" khi mở | Nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa; "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." (A1) | Không thay đổi |
| Một trường X3–X9 trống / sai định dạng / ngày không có thật / chưa chọn | Thông báo của trường sai đầu tiên theo thứ tự RB2: "Số hợp đồng không được để trống" / "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /" / "Ngày ký không được để trống" / "Ngày ký không hợp lệ" / "Ngày ký không được trong tương lai" / "Ngày hiệu lực không được để trống" / "Ngày hiệu lực không hợp lệ" / "Ngày hết hạn không được để trống" / "Ngày hết hạn không hợp lệ" / "Vui lòng chọn đơn vị công tác" / "Chỉ chấp nhận tệp PDF"; quay lại màn hình chỉnh sửa (E1) | Không thay đổi |
| HĐ bị xóa trong lúc sửa | "Không tìm thấy hợp đồng" *(giả định)* | Không thay đổi, không ghi lịch sử |
| HĐ đã đến Ngày hiệu lực trong lúc sửa | "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." (E1) | Không thay đổi |
| Ngày hiệu lực mới `≤ hôm nay` | "Ngày hiệu lực phải sau ngày hiện tại" (E1) | Không thay đổi |
| Thời hạn sai, Ngày hết hạn không sau Ngày hiệu lực, trùng thời gian HĐ trước | "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E1) | Không thay đổi |
| Số HĐ trùng HĐ khác | "Số hợp đồng đã tồn tại" (E1) | Không thay đổi |

#### Kiểm thử hộp đen

*Quy ước ngày:* ngày chạy mẫu là `09/10/2026`. Mọi mốc ngày gắn với "hôm nay" dịch theo ngày chạy thực tế, giữ nguyên khoảng cách so với hôm nay.

**a) Xét biến X1 – Hợp đồng được sửa**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| (1) "Chưa có hiệu lực" khi mở | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Trạng thái HĐ là tập rời rạc (`X1-V1`, `X1-N1..N3`); thêm HĐ vừa **tự chuyển** sang "Còn hiệu lực" (T4) để kiểm tra nút "Sửa hợp đồng" biến mất ngay sau chuyển. |
| (2) Còn tồn tại khi lưu | **Phân vùng tương đương** | Tách vùng HĐ bị xóa trong lúc sửa `X1-N4` (nhánh "không tìm thấy HĐ" của mã rút gọn câu 3). |
| (3) Ngày hiệu lực hiện có `> hôm nay` | **Phân tích giá trị biên** | Ngày là miền có thứ tự, cận dưới mở; `min-` là HĐ đã đến Ngày hiệu lực nhưng hệ thống chưa kịp chuyển trạng thái. |

*Phân vùng tương đương:* Nhặt **(1) Trạng thái khi mở** và **(2) Còn tồn tại khi lưu** (để `(3)` xét ở *Giá trị biên*):
- Từ *(1)* → tách 3 vùng lỗi theo trạng thái: "Còn hiệu lực" `X1-N1`, "Chờ gia hạn" `X1-N2`, "Hết hiệu lực" `X1-N3`; từ *(2)* → tách vùng HĐ bị xóa trong lúc sửa `X1-N4`.
- HĐ "Chưa có hiệu lực" gộp thành **1 vùng hợp lệ `X1-V1`**. Tổng cộng có **5 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1), (2), (3) | X1-V1 | HĐ "Chưa có hiệu lực" | Có | `HĐ-2026-130` (hiệu lực hiện có 19/10/2026) | Hiện nút "Sửa hợp đồng" |
| (1) Trạng thái | X1-N1 | HĐ "Còn hiệu lực" | Không | `HĐ-2025-131`; `HĐ-2026-132` vừa chuyển T4 khi hôm nay `10/10/2026` *(kinh nghiệm)* | A1 |
| (1) Trạng thái | X1-N2 | HĐ "Chờ gia hạn" | Không | `HĐ-2024-030` | A1 |
| (1) Trạng thái | X1-N3 | HĐ "Hết hiệu lực" | Không | `HĐ-2022-011` | A1 |
| (2) Còn tồn tại | X1-N4 | HĐ không còn trong CSDL khi nhấn "Lưu" (bị xóa trong lúc sửa) | Không | `HĐ-2026-130` bị xóa sau khi mở biểu mẫu | "Không tìm thấy hợp đồng" |

*Giá trị biên:*
- *Ràng buộc (3) – Ngày hiệu lực hiện có `> 09/10/2026`* (khoảng **mở**, bước 1 ngày, chỉ có nghĩa với X1-V1; không có cận trên nên không có `max-`, `max`, `max+`; `nom` lấy giá trị đại diện của X1-V1):

| min- | min | min+ | nom |
| :---: | :---: | :---: | :---: |
| `09/10/2026` (`HĐ-2026-134`, đã đến Ngày hiệu lực, chưa kịp chuyển trạng thái) | `10/10/2026` (`HĐ-2026-132`) | `11/10/2026` (`HĐ-2026-133`) | `19/10/2026` (`HĐ-2026-130`) |

*Bảng quyết định của biến X1 (kết hợp vùng và biên):* Từ **5 vùng tương đương** và **4 giá trị biên**, theo thứ tự `RB1 → RB3` rút ra **3 điều kiện**:
- **C1 ("Chưa có hiệu lực" khi mở):** từ ràng buộc *(1)* và vùng `X1-N1..N3` → `A1`.
- **C2 (Khi lưu, HĐ còn tồn tại):** từ ràng buộc *(2)* và vùng `X1-N4` → `A2`.
- **C3 (Khi lưu, Ngày hiệu lực hiện có `> hôm nay`):** từ ràng buộc *(3)* và biên `min-` → `A3` (thỏa cả ba → `A4`).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| **C1:** "Chưa có hiệu lực" khi mở | F | T | T | T |
| **C2:** Khi lưu, HĐ còn tồn tại | – | F | T | T |
| **C3:** Khi lưu, Ngày hiệu lực hiện có `> hôm nay` | – | – | F | T |
| **A1:** Ẩn / vô hiệu hóa nút "Sửa hợp đồng", "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | X | | | |
| **A2:** Từ chối lưu, "Không tìm thấy hợp đồng" | | X | | |
| **A3:** Từ chối lưu, "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | | | X | |
| **A4:** HĐ được phép sửa | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 4 + 2 + 1 + 1 = 8 = 2³ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X1:* từ 5 vùng, 4 giá trị biên và 4 luật → **9 giá trị kiểm thử** (R1: 4 là X1-N1, N2, N3 và HĐ vừa chuyển T4; R2: 1 là X1-N4; R3: 1 là `min-`; R4: 3 là `nom`, `min`, `min+`).

**b) Xét biến X2 – Loại hợp đồng**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) loại đang sử dụng | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Danh sách chỉ gồm loại đang sử dụng và luôn có giá trị điền sẵn *(giả định)* nên không tạo được dữ liệu không hợp lệ từ giao diện. |
| (2) Thời hạn X6 theo loại đang chọn | *Kiểm thử ở X6* | Ảnh hưởng của loại lên thời hạn được phân tích biên ở X6 (qua RB5). |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và **(1) Loại đang sử dụng** → chỉ còn **1 vùng hợp lệ `X2-V1`** (L1 – loại đang sử dụng duy nhất trong dữ liệu kiểm thử *(giả định)*; nếu có thêm loại khác thì thêm giá trị cho X2 và lặp lại phân tích biên X6 theo loại đó):

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X2-V1 | Loại đang sử dụng | Có | L1 `Hợp đồng xác định thời hạn` | Hợp lệ |

*Giá trị biên:* không áp dụng (danh sách không có thứ tự).

*Bảng quyết định của biến X2:* không lập – chỉ có một vùng hợp lệ, X2 không thành điều kiện ở bảng quyết định toàn chức năng.

*Chốt biến X2:* từ 1 vùng → **1 giá trị kiểm thử** (hợp lệ).

**c) Xét biến X3 – Số hợp đồng**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) | **Phân vùng tương đương** | Tách vùng bị xóa trắng `X3-N1`. |
| (1) Loại ký tự cho phép | **Phân vùng tương đương** | Ký tự sai là lớp không có thứ tự (`X3-N2`). |
| (2) Không trùng HĐ **khác** | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Chia thành số mới (`X3-V1`), giữ số cũ của chính HĐ (`X3-V2` – dễ bị báo trùng với chính nó) và trùng HĐ khác (`X3-N3`). |
| (3) Không giới hạn độ dài | *Không áp dụng giá trị biên* | Đặc tả không nêu cận độ dài. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)**, **(1) Loại ký tự** và **(2) Không trùng HĐ khác** (gộp để các vùng rời nhau):
- Từ *Bắt buộc* → `X3-N1`; từ *(1)* → `X3-N2`; từ *(2)* → `X3-N3`.
- Phần thỏa cả 3 ràng buộc chia thành **2 vùng hợp lệ**: số mới chưa HĐ nào dùng `X3-V1` và giữ nguyên số cũ của chính HĐ `X3-V2`. Tổng cộng có **5 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1), (2) | X3-V1 | Đúng loại ký tự, số mới chưa HĐ nào dùng | Có | `HĐ-2026-130A` | Hợp lệ |
| Bắt buộc, (1), (2) | X3-V2 | Giữ nguyên số cũ của chính HĐ đang sửa | Có | `HĐ-2026-130` | Hợp lệ (không báo trùng) |
| Bắt buộc (`Có`) | X3-N1 | Để trống (bị xóa trắng) | Không | *(trống)* | "Số hợp đồng không được để trống" |
| (1) Loại ký tự | X3-N2 | Có chữ thường, khoảng trắng hoặc ký tự đặc biệt khác | Không | `hđ 2026#130` | "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /" |
| (2) Không trùng | X3-N3 | Đúng loại ký tự nhưng trùng số của **HĐ khác** | Không | `HĐ-2026-101` (HĐ của CB2026101) | "Số hợp đồng đã tồn tại" |

*Giá trị biên:* không áp dụng (đặc tả không giới hạn độ dài Số HĐ).

*Bảng quyết định của biến X3:* Từ **5 vùng tương đương** ứng với 3 ràng buộc và 4 đầu ra, rút ra **3 điều kiện**:
- **C1 (Có nhập):** từ *Bắt buộc* và `X3-N1` → `A1`.
- **C2 (Đúng loại ký tự):** từ *(1)* và `X3-N2` → `A2`.
- **C3 (Không trùng HĐ khác):** từ *(2)* và `X3-N3` → `A3` (thỏa cả ba là `X3-V1, V2` → `A4`).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| **C1:** Có nhập | F | T | T | T |
| **C2:** Đúng loại ký tự | – | F | T | T |
| **C3:** Không trùng HĐ khác | – | – | F | T |
| **A1:** "Số hợp đồng không được để trống" | X | | | |
| **A2:** "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /" | | X | | |
| **A3:** "Số hợp đồng đã tồn tại" | | | X | |
| **A4:** Số HĐ hợp lệ | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 4 + 2 + 1 + 1 = 8 = 2³ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X3:* từ 5 vùng và 4 luật → **5 giá trị kiểm thử** (R1: 1; R2: 1; R3: 1; R4: 2 là `HĐ-2026-130A`, `HĐ-2026-130`).

**d) Xét biến X4 – Ngày ký**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) định dạng, ngày có thật | **Phân vùng tương đương** | Tách vùng trống `X4-N1` và ngày không có thật `X4-N2`. |
| (2) `Ngày ký ≤ hôm nay` | **Phân tích giá trị biên** | Ngày là miền có thứ tự, chỉ có cận trên nên lấy `nom, max-, max, max+`. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và **(1) Định dạng, ngày có thật** → tách `X4-N1` (trống), `X4-N2` (không có thật); ngày có thật gộp thành **1 vùng hợp lệ `X4-V1`**. Tổng cộng có **3 vùng**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X4-V1 | Ngày có thật, đúng định dạng | Có | `01/10/2026` (giá trị hiện có) | Hợp lệ (nếu `≤ hôm nay`) |
| Bắt buộc (`Có`) | X4-N1 | Để trống | Không | *(trống)* | "Ngày ký không được để trống" |
| (1) Định dạng, có thật | X4-N2 | Ngày không có thật | Không | `31/09/2026` | "Ngày ký không hợp lệ" |

*Giá trị biên:*
- *Ràng buộc (2) – `Ngày ký ≤ 09/10/2026`* (cận trên đóng, bước 1 ngày; phía dưới không có cận):

| nom | max- | max | max+ |
| :---: | :---: | :---: | :---: |
| `01/10/2026` | `08/10/2026` | `09/10/2026` | `10/10/2026` |

*Bảng quyết định của biến X4 (kết hợp vùng và biên, như X4 của UC 1.25):*
- **C1 (Có nhập):** từ *Bắt buộc* và `X4-N1` → `A1`. **C2 (Ngày có thật):** từ *(1)* và `X4-N2` → `A2`. **C3 (`≤ hôm nay`):** từ *(2)* và `max+` → `A3` (thỏa cả ba → `A4`).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| **C1:** Có nhập | F | T | T | T |
| **C2:** Ngày có thật | – | F | T | T |
| **C3:** `Ngày ký ≤ hôm nay` | – | – | F | T |
| **A1:** "Ngày ký không được để trống" | X | | | |
| **A2:** "Ngày ký không hợp lệ" | | X | | |
| **A3:** "Ngày ký không được trong tương lai" | | | X | |
| **A4:** Ngày ký hợp lệ | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 4 + 2 + 1 + 1 = 8 = 2³ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X4:* từ 3 vùng, 4 giá trị biên và 4 luật → **6 giá trị kiểm thử** (R1: 1; R2: 1 là `31/09/2026`; R3: 1 là `max+`; R4: 3 là `nom`, `max-`, `max`).

**e) Xét biến X5 – Ngày hiệu lực (mới)**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) định dạng, ngày có thật | **Phân vùng tương đương** | Tách `X5-N1`, `X5-N2` (một ngày không có thật và một chuỗi sai định dạng `yyyy-mm-dd`). |
| (2) `> hôm nay` | **Phân vùng tương đương** + **Phân tích giá trị biên** + **Đoán lỗi theo kinh nghiệm** | Tách `X5-N3`; lấy biên quanh hôm nay và thêm một ngày quá khứ điển hình vì lỗi hay gặp là chỉ chặn đúng ngày hôm nay (so sánh `=` thay cho `≤`). |
| (3) `> Ngày kết thúc HĐ trước` | **Phân vùng tương đương** + **Phân tích giá trị biên** | Tách `X5-N4`; ranh giới với HĐ trước là cận dưới mở trên miền ngày. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)**, **(1) Định dạng**, **(2) Sau hôm nay** và **(3) Sau HĐ trước**:
- Từ *Bắt buộc* → `X5-N1`; từ *(1)* → `X5-N2`; từ *(2)* → `X5-N3`; từ *(3)* → `X5-N4`.
- Phần thỏa cả 4 ràng buộc gộp thành **1 vùng hợp lệ `X5-V1`**. Tổng cộng có **5 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1), (2), (3) | X5-V1 | Ngày có thật, sau hôm nay, không trùng HĐ trước | Có | `20/10/2026` (`HĐ-2026-130`) | Hợp lệ |
| Bắt buộc (`Có`) | X5-N1 | Để trống | Không | *(trống)* | "Ngày hiệu lực không được để trống" |
| (1) Định dạng, có thật | X5-N2 | Sai định dạng hoặc ngày không có thật | Không | `31/11/2026` (không có thật); `2026-10-20` (sai định dạng) | "Ngày hiệu lực không hợp lệ" |
| (2) Sau hôm nay | X5-N3 | Ngày có thật nhưng `≤ hôm nay` | Không | `09/10/2026` (biên min-); `01/10/2026` *(kinh nghiệm: quá khứ điển hình)* | "Ngày hiệu lực phải sau ngày hiện tại" |
| (3) Sau HĐ trước | X5-N4 | Ngày có thật, sau hôm nay nhưng `≤ Ngày kết thúc HĐ trước` | Không | `31/10/2026` (`HĐ-2026-045`, HĐ trước `HĐ-2024-030` hết hạn 31/10/2026) | "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |

*Giá trị biên:* miền ngày, bước 1 ngày; hai ràng buộc đều chỉ có cận dưới nên không có `max-`, `max`, `max+`, `nom` lấy giá trị đại diện `20/10/2026`.
- *Ràng buộc (2) – `> 09/10/2026`* (khoảng **mở**): `min-` = `09/10/2026` (trùng X5-N3), `min` = `10/10/2026`, `min+` = `11/10/2026`.
- *Ràng buộc (3) – `> 31/10/2026`* (HĐ `HĐ-2026-045` của CB2026021, HĐ trước `HĐ-2024-030` hết hạn 31/10/2026; khoảng **mở**): `min-` = `31/10/2026` (trùng X5-N4), `min` = `01/11/2026`, `min+` = `02/11/2026`.

*Bảng quyết định của biến X5 (kết hợp vùng và biên):* Từ **5 vùng tương đương** và **7 giá trị biên**, theo thứ tự `RB2 → RB4 → RB5` rút ra **4 điều kiện**:
- **C1 (Có nhập):** từ *Bắt buộc* và `X5-N1` → `A1`.
- **C2 (Ngày có thật):** từ *(1)* và `X5-N2` → `A2`.
- **C3 (`> hôm nay`):** từ *(2)*, `X5-N3` và biên `min- = 09/10/2026` → `A3`.
- **C4 (`> Ngày kết thúc HĐ trước`, luôn đúng nếu không có HĐ trước):** từ *(3)*, `X5-N4` và biên `min- = 31/10/2026` → `A4` (thỏa cả bốn → `A5`).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **C1:** Có nhập | F | T | T | T | T |
| **C2:** Ngày có thật | – | F | T | T | T |
| **C3:** `> hôm nay` | – | – | F | T | T |
| **C4:** `> Ngày kết thúc HĐ trước` | – | – | – | F | T |
| **A1:** "Ngày hiệu lực không được để trống" | X | | | | |
| **A2:** "Ngày hiệu lực không hợp lệ" | | X | | | |
| **A3:** "Ngày hiệu lực phải sau ngày hiện tại" | | | X | | |
| **A4:** "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | | | | X | |
| **A5:** Ngày hiệu lực hợp lệ | | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X5:* từ 5 vùng, 7 giá trị biên và 5 luật → **11 giá trị kiểm thử** (R1: 1; R2: 2 là `31/11/2026`, `2026-10-20`; R3: 2 là `09/10/2026`, `01/10/2026`; R4: 1 là `31/10/2026`; R5: 5 là `nom = 20/10/2026`, `10/10/2026`, `11/10/2026`, `01/11/2026`, `02/11/2026`).

**f) Xét biến X6 – Ngày hết hạn**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) định dạng, ngày có thật | **Phân vùng tương đương** | Tách `X6-N1`, `X6-N2`. |
| (2) Sau Ngày hiệu lực | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Tách `X6-N3`; đại diện là lỗi gõ nhầm năm (`20/10/2025`). |
| (3) Thời hạn `[12, 36]` tháng (L1) | **Phân tích giá trị biên** | Khoảng ngày đóng hai phía, lấy đủ 7 điểm `min-..max+`. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)**, **(1) Định dạng** và **(2) Sau Ngày hiệu lực** → tách `X6-N1`, `X6-N2`, `X6-N3`; phần còn lại là **1 vùng hợp lệ `X6-V1`**. Tổng cộng có **4 vùng**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1), (2) | X6-V1 | Ngày có thật, sau Ngày hiệu lực | Có | `19/10/2028` | Hợp lệ (nếu thời hạn trong khoảng) |
| Bắt buộc (`Có`) | X6-N1 | Để trống | Không | *(trống)* | "Ngày hết hạn không được để trống" |
| (1) Định dạng, có thật | X6-N2 | Ngày không có thật | Không | `30/02/2028` | "Ngày hết hạn không hợp lệ" |
| (2) Sau Ngày hiệu lực | X6-N3 | Ngày có thật nhưng không sau Ngày hiệu lực | Không | `20/10/2025` *(kinh nghiệm: gõ nhầm năm)* | "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |

*Giá trị biên:*
- *Ràng buộc (3) – thời hạn `[12, 36]` tháng* (chỉ có nghĩa với X6-V1). Với Ngày hiệu lực danh nghĩa `20/10/2026`, khoảng **đóng** `[19/10/2027, 19/10/2029]`, bước 1 ngày; `nom` = 20/10/2026 + 24 tháng − 1 ngày = `19/10/2028`. Khi một ca dùng Ngày hiệu lực khác, Ngày hết hạn danh nghĩa tính lại bằng Ngày hiệu lực + 24 tháng − 1 ngày.

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `18/10/2027` | `19/10/2027` | `20/10/2027` | `19/10/2028` | `18/10/2029` | `19/10/2029` | `20/10/2029` |

*Bảng quyết định của biến X6 (kết hợp vùng và biên):* Từ **4 vùng tương đương** và **7 giá trị biên**, rút ra **4 điều kiện** (C3, C4 dùng chung thông báo):
- **C1 (Có nhập):** `X6-N1` → `A1`. **C2 (Ngày có thật):** `X6-N2` → `A2`. **C3 (Sau Ngày hiệu lực):** `X6-N3` → `A3`. **C4 (Thời hạn trong `[12, 36]` tháng):** biên `min-`, `max+` → `A3` (thỏa cả bốn → `A4`).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **C1:** Có nhập | F | T | T | T | T |
| **C2:** Ngày có thật | – | F | T | T | T |
| **C3:** Sau Ngày hiệu lực | – | – | F | T | T |
| **C4:** Thời hạn trong `[12, 36]` tháng | – | – | – | F | T |
| **A1:** "Ngày hết hạn không được để trống" | X | | | | |
| **A2:** "Ngày hết hạn không hợp lệ" | | X | | | |
| **A3:** "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | | | X | X | |
| **A4:** Ngày hết hạn hợp lệ | | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X6:* từ 4 vùng, 7 giá trị biên và 5 luật → **10 giá trị kiểm thử** (R1–R3: mỗi luật 1; R4: 2 là `min-`, `max+`; R5: 5 là `min`, `min+`, `nom`, `max-`, `max`).

**g) Xét biến X7 – Đơn vị công tác theo HĐ**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) một đơn vị trên cây | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Tập đơn vị không có thứ tự; chỉ còn hai lớp đã chọn / bị xóa trắng. |

*Phân vùng tương đương:* tách vùng bị xóa trắng `X7-N1`; đã chọn là **1 vùng hợp lệ `X7-V1`**. Tổng cộng có **2 vùng**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X7-V1 | Đã chọn một đơn vị | Có | `Khoa Công nghệ thông tin` | Hợp lệ |
| Bắt buộc (`Có`) | X7-N1 | Bị xóa trắng | Không | *(chưa chọn)* | "Vui lòng chọn đơn vị công tác" |

*Giá trị biên:* không áp dụng.

*Bảng quyết định của biến X7:*

| Điều kiện / Hành động | R1 | R2 |
| :--- | :---: | :---: |
| **C1:** Đã chọn đơn vị | F | T |
| **A1:** "Vui lòng chọn đơn vị công tác" | X | |
| **A2:** Đơn vị hợp lệ | | X |

*Kiểm tra đầy đủ bảng quyết định:* 1 + 1 = 2 = 2¹ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X7:* từ 2 vùng và 2 luật → **2 giá trị kiểm thử** (1 không hợp lệ, 1 hợp lệ).

**h) Xét biến X8 – Nội dung hợp đồng**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Không bắt buộc, (1) tự do | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Không có điều kiện lỗi; chỉ cần thử có nội dung / xóa trống. |

*Phân vùng tương đương:* **2 vùng hợp lệ**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1) Tự do | X8-V1 | Có nội dung | Có | `Bổ sung điều khoản làm việc tại cơ sở 2` | Lưu nội dung mới |
| Không bắt buộc | X8-V2 | Để trống | Có | *(trống)* | Lưu, HĐ không có nội dung |

*Giá trị biên:* không áp dụng.

*Bảng quyết định của biến X8:*

| Điều kiện / Hành động | R1 | R2 |
| :--- | :---: | :---: |
| **C1:** Có nội dung | T | F |
| **A1:** Lưu nội dung mới | X | |
| **A2:** Lưu, không có nội dung | | X |

*Kiểm tra đầy đủ bảng quyết định:* 1 + 1 = 2 = 2¹ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X8:* từ 2 vùng và 2 luật → **2 giá trị hợp lệ**.

**i) Xét biến X9 – File PDF đính kèm**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Không bắt buộc, (1) tệp mới phải là `.pdf` | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Loại tệp là tập rời rạc; tách giữ tệp cũ, thay PDF mới, thay tệp khác PDF. |

*Phân vùng tương đương:* tách vùng thay tệp không phải PDF `X9-N1`; giữ tệp cũ `X9-V1` và thay PDF mới `X9-V2` là **2 vùng hợp lệ**. Tổng cộng có **3 vùng**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Không bắt buộc | X9-V1 | Giữ tệp cũ | Có | `HD_2026_130.pdf` | Giữ tệp cũ |
| (1) Tệp `.pdf` | X9-V2 | Thay bằng tệp PDF mới | Có | `HD_2026_130_ky_lai.pdf` | Lưu tệp mới |
| (1) Tệp `.pdf` | X9-N1 | Thay bằng tệp không phải PDF | Không | `HD_2026_130.docx` | "Chỉ chấp nhận tệp PDF" |

*Giá trị biên:* không áp dụng.

*Bảng quyết định của biến X9:*

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Có thay tệp | F | T | T |
| **C2:** Tệp mới là PDF | – | F | T |
| **A1:** Giữ tệp cũ | X | | |
| **A2:** "Chỉ chấp nhận tệp PDF" | | X | |
| **A3:** Lưu tệp PDF mới | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 2 + 1 + 1 = 4 = 2² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X9:* từ 3 vùng và 3 luật → **3 giá trị kiểm thử** (1 không hợp lệ, 2 hợp lệ).

**j) Sơ đồ chuyển trạng thái**

Vòng đời HĐ được lập ở UC 1.28 mục f. Sự kiện **SK3** "Sửa hợp đồng" chỉ hợp lệ ở **S1** "Chưa có hiệu lực" và giữ nguyên trạng thái (chuyển **T3**, TC_UC1.27_22–37). Ở "Còn hiệu lực", "Chờ gia hạn", "Hết hiệu lực" sự kiện này là **chuyển không hợp lệ** (ô `–` của bảng trạng thái) → TC_UC1.27_01–03. TC_UC1.27_38 phủ chuyển **T4** ("Chưa có hiệu lực" → "Còn hiệu lực" khi đến Ngày hiệu lực) rồi thử lại ô `–` (Còn hiệu lực × Sửa); TC_UC1.27_15 là trường hợp T4 đã đến hạn nhưng hệ thống chưa kịp chuyển.

**k) Bảng quyết định cho toàn bộ chức năng**

*Ánh xạ ràng buộc toàn chức năng (Đặc tả c):* Tổng hợp kết quả phân tích 9 biến **X1** (9 giá trị), **X2** (1), **X3** (5), **X4** (6), **X5** (11), **X6** (10), **X7** (2), **X8** (2), **X9** (3) cùng quy tắc liên trường `RB1–RB6` theo đúng thứ tự kiểm tra để lập **13 điều kiện** của bảng quyết định ($2^{13}$). X2 chỉ có giá trị hợp lệ nên không thành điều kiện:
- **C1 (HĐ "Chưa có hiệu lực" khi mở):** từ `RB1` và `X1-N1..N3` → `A1`.
- **C2–C7 (Kiểm tra trên biểu mẫu theo `RB2`):** C2 Số HĐ có nhập, đúng loại ký tự (`X3-N1, N2`) → `A2`; C3 Ngày ký hợp lệ (`X4-N1, N2`, `max+`) → `A3`; C4 Ngày hiệu lực có nhập, có thật (`X5-N1, N2`) → `A4`; C5 Ngày hết hạn có nhập, có thật (`X6-N1, N2`) → `A5`; C6 Đã chọn đơn vị (`X7-N1`) → `A6`; C7 Tệp mới (nếu có) là PDF (`X9-N1`) → `A7`.
- **C8 (Khi lưu, HĐ còn tồn tại):** từ `RB3` và `X1-N4` → `A8`. Mã rút gọn có nhánh "không tìm thấy HĐ" (câu 3) với thông báo riêng, xảy ra **trước** kiểm tra trạng thái (câu 5), nên tách thành điều kiện riêng đứng trước C9 (gộp vào C9 sẽ khiến một luật có hai hành động khác nhau).
- **C9 (Khi lưu, Ngày hiệu lực hiện có `> hôm nay`):** từ `RB3` và biên `min-` của X1 → `A9`.
- **C10 (Ngày hiệu lực mới `> hôm nay`):** từ `RB4` và `X5-N3` → `A10`.
- **C11 (Ngày hết hạn sau Ngày hiệu lực, thời hạn `[12, 36]` tháng):** từ `RB5`, gộp `X6-N3` và biên `min-`, `max+` của X6 → `A11`.
- **C12 (Ngày hiệu lực sau HĐ trước):** từ `RB5` và `X5-N4` → `A11`.
- **C13 (Số HĐ không trùng HĐ khác):** từ `RB6` và `X3-N3` → `A12` (thỏa hết → `A13`).

- **A1:** Ẩn / vô hiệu hóa nút "Sửa hợp đồng", "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." **A2:** Báo lỗi Số HĐ. **A3:** Báo lỗi Ngày ký. **A4:** Báo lỗi Ngày hiệu lực (trống / không có thật). **A5:** Báo lỗi Ngày hết hạn (trống / không có thật). **A6:** "Vui lòng chọn đơn vị công tác". **A7:** "Chỉ chấp nhận tệp PDF". **A8:** Từ chối lưu, "Không tìm thấy hợp đồng" *(giả định)*. **A9:** Từ chối lưu, "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." **A10:** "Ngày hiệu lực phải sau ngày hiện tại". **A11:** "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước". **A12:** "Số hợp đồng đã tồn tại". **A13:** Cập nhật thành công, ghi lịch sử. Các hành động A2–A12 đều quay lại màn hình chỉnh sửa (E1), HĐ không đổi và **không** ghi dòng lịch sử thay đổi nào.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 | R11 | R12 | R13 | R14 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **C1:** HĐ "Chưa có hiệu lực" khi mở | F | T | T | T | T | T | T | T | T | T | T | T | T | T |
| **C2:** Số HĐ có nhập, đúng loại ký tự | – | F | T | T | T | T | T | T | T | T | T | T | T | T |
| **C3:** Ngày ký hợp lệ | – | – | F | T | T | T | T | T | T | T | T | T | T | T |
| **C4:** Ngày hiệu lực có nhập, có thật | – | – | – | F | T | T | T | T | T | T | T | T | T | T |
| **C5:** Ngày hết hạn có nhập, có thật | – | – | – | – | F | T | T | T | T | T | T | T | T | T |
| **C6:** Đã chọn Đơn vị | – | – | – | – | – | F | T | T | T | T | T | T | T | T |
| **C7:** Tệp mới (nếu có) là PDF | – | – | – | – | – | – | F | T | T | T | T | T | T | T |
| **C8:** Khi lưu, HĐ còn tồn tại | – | – | – | – | – | – | – | F | T | T | T | T | T | T |
| **C9:** Khi lưu, Ngày hiệu lực hiện có `> hôm nay` | – | – | – | – | – | – | – | – | F | T | T | T | T | T |
| **C10:** Ngày hiệu lực mới `> hôm nay` | – | – | – | – | – | – | – | – | – | F | T | T | T | T |
| **C11:** Hết hạn sau hiệu lực, thời hạn `[12, 36]` tháng | – | – | – | – | – | – | – | – | – | – | F | T | T | T |
| **C12:** Ngày hiệu lực sau HĐ trước | – | – | – | – | – | – | – | – | – | – | – | F | T | T |
| **C13:** Số HĐ không trùng HĐ khác | – | – | – | – | – | – | – | – | – | – | – | – | F | T |
| **A1:** Ẩn nút sửa, báo chưa có hiệu lực | X | | | | | | | | | | | | | |
| **A2:** Báo lỗi Số HĐ | | X | | | | | | | | | | | | |
| **A3:** Báo lỗi Ngày ký | | | X | | | | | | | | | | | |
| **A4:** Báo lỗi Ngày hiệu lực | | | | X | | | | | | | | | | |
| **A5:** Báo lỗi Ngày hết hạn | | | | | X | | | | | | | | | |
| **A6:** "Vui lòng chọn đơn vị công tác" | | | | | | X | | | | | | | | |
| **A7:** "Chỉ chấp nhận tệp PDF" | | | | | | | X | | | | | | | |
| **A8:** "Không tìm thấy hợp đồng" | | | | | | | | X | | | | | | |
| **A9:** Từ chối lưu, chưa có hiệu lực | | | | | | | | | X | | | | | |
| **A10:** "Ngày hiệu lực phải sau ngày hiện tại" | | | | | | | | | | X | | | | |
| **A11:** "Thời gian hợp đồng không hợp lệ…" | | | | | | | | | | | X | X | | |
| **A12:** "Số hợp đồng đã tồn tại" | | | | | | | | | | | | | X | |
| **A13:** Cập nhật thành công, ghi lịch sử | | | | | | | | | | | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 4096 + 2048 + 1024 + 512 + 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 8192 = 2¹³ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Phân bổ ca kiểm thử từ 14 luật (kết hợp các giá trị ở mục a–i):*
- **R1 (4 ca):** HĐ "Còn hiệu lực", "Chờ gia hạn", "Hết hiệu lực" (`X1-N1..N3`) + HĐ vừa tự chuyển T4.
- **R2 (3 ca):** Số HĐ trống (`X3-N1`), sai ký tự (`X3-N2`) + 1 ca sai đồng thời 2 trường (Số HĐ sai ký tự, Ngày ký trống) để kiểm tra quy tắc dừng ở lỗi đầu tiên `RB2` *(ngoại lệ có chủ đích)*.
- **R3 (3 ca):** Ngày ký trống, không có thật, `max+`. **R4 (3 ca):** Ngày hiệu lực trống, không có thật, sai định dạng. **R5 (2 ca):** Ngày hết hạn trống, không có thật. **R6 (1 ca):** `X7-N1`. **R7 (1 ca):** `X9-N1`.
- **R8 (1 ca):** HĐ bị xóa trong lúc sửa (`X1-N4`). **R9 (1 ca):** HĐ đến Ngày hiệu lực trong lúc sửa (`X1 min-`).
- **R10 (2 ca):** Ngày hiệu lực mới là hôm nay (`min-`) và ở quá khứ (`01/10/2026`). **R11 (3 ca):** `X6-N3`, `X6 min-`, `X6 max+`. **R12 (1 ca):** Trùng ngày hết hạn HĐ trước (`min- = 31/10/2026`). **R13 (1 ca):** `X3-N3`.
- **R14 (16 ca – cập nhật thành công):** mỗi lần chỉ cho **một** biến chạy qua giá trị biên, các biến còn lại giữ danh nghĩa:
  - 1 ca danh nghĩa (X1 nom `HĐ-2026-130`, X3-V1 `HĐ-2026-130A`, X4 nom, X5 nom `20/10/2026`, X6 nom `19/10/2028`, X7-V1, X8-V1, X9-V1).
  - 2 ca X1 `min`, `min+`; 1 ca X3-V2 (giữ nguyên số cũ); 2 ca X4 `max-`, `max`; 4 ca X5 (`10/10/2026`, `11/10/2026`, `01/11/2026`, `02/11/2026`; Ngày hết hạn tính lại = Ngày hiệu lực + 24 tháng − 1 ngày); 4 ca X6 `min`, `min+`, `max-`, `max`.
  - 1 ca X8-V2 + X9-V2 (xóa Nội dung, thay PDF mới) + 1 ca HĐ trước đã chấm dứt trước hạn: `07/10/2026 < 12/10/2026 < 31/10/2026` (Ngày chấm dứt < Ngày hiệu lực mới < Ngày hết hạn ban đầu; nếu hệ thống lấy nhầm Ngày hết hạn ban đầu, C12 thành F và rơi vào R12).
- **Tổng:** 4 + 3 + 3 + 3 + 2 + 1 + 1 + 1 + 1 + 2 + 3 + 1 + 1 + 16 = **42 ca kiểm thử** (26 ca không hợp lệ, 16 ca thành công).

**l) Bảng ca kiểm thử của chức năng**

*Nguồn xây dựng ca kiểm thử:* **42 ca kiểm thử** dưới đây được suy ra theo nguyên tắc **bao phủ tối đa với số ca tối thiểu**: lấy **14 luật (`R1–R14`) của Bảng quyết định toàn chức năng (mục k)** làm khung (`14` ca gốc), rồi tách thêm **28 ca mở rộng** (tách riêng từng vùng không hợp lệ của `X1, X3–X6` để tránh che lỗi, 1 ca thử dừng lỗi đầu `RB2`, 1 ca quan hệ với HĐ trước đã chấm dứt của `RB5`, và các biên của `X1, X4, X5, X6` ở mục a–i; chi tiết ánh xạ xem cột *Luật – giá trị*).

*Dữ liệu chung:*
- Đăng nhập Phòng TCCB, hôm nay `09/10/2026`. CSDL có sẵn (khôi phục trước mỗi ca): `HĐ-2025-131` "Còn hiệu lực" (CB2026131); `HĐ-2024-030` "Chờ gia hạn" (CB2026021, 01/11/2024 – 31/10/2026); `HĐ-2022-011` "Hết hiệu lực" (CB2026010, hết hạn 31/12/2024); `HĐ-2026-045` "Chưa có hiệu lực" (CB2026021, 01/11/2026 – 31/10/2028, HĐ trước là `HĐ-2024-030`); `HĐ-2026-132` (CB2026132, L1, `10/10/2026` – `09/10/2028`) và `HĐ-2026-133` (CB2026133, L1, `11/10/2026` – `10/10/2028`) "Chưa có hiệu lực", mỗi nhân sự **không có HĐ trước** (nên RB5 chỉ xét thứ tự ngày và thời hạn); `HĐ-2026-134` (CB2026134, L1, `09/10/2026` – `08/10/2028`, không có HĐ trước), trạng thái trong CSDL vẫn "Chưa có hiệu lực"; `HĐ-2026-101` (CB2026101).
- HĐ cần sửa `HĐ-2026-130` của CB2026130, hiện có: L1, Số HĐ `HĐ-2026-130`, Ngày ký `01/10/2026`, hiệu lực `19/10/2026` – `18/10/2028`, Đơn vị `Khoa Công nghệ thông tin`, Nội dung `Giảng dạy, nghiên cứu khoa học theo phân công của Khoa`, tệp `HD_2026_130.pdf`, "Chưa có hiệu lực", không có HĐ trước.
- **Dữ liệu chuẩn** (giá trị sau khi sửa): Số HĐ `HĐ-2026-130A`, Ngày ký `01/10/2026`, Ngày hiệu lực `20/10/2026`, Ngày hết hạn `19/10/2028`, Đơn vị `Khoa Công nghệ thông tin`, Nội dung `Bổ sung điều khoản làm việc tại cơ sở 2`, giữ tệp cũ. Mỗi ca lỗi chỉ thay **một** giá trị (trừ TC_UC1.27_39 kiểm tra RB2). Mọi ca không hợp lệ (TC_UC1.27_01–21, 38–42) đều mong đợi thêm: HĐ không đổi và **không** có dòng lịch sử thay đổi mới.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.27_01** | Mở HĐ "Còn hiệu lực" | R1 – X1-N1 | 1. Mở chi tiết HĐ theo cột Dữ liệu (UC 4.26).<br>2. Quan sát / nhấn "Sửa hợp đồng". | HĐ: `HĐ-2025-131` ("Còn hiệu lực") | Nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa; báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."; HĐ không đổi. |
| **TC_UC1.27_02** | Mở HĐ "Chờ gia hạn" | R1 – X1-N2 | Như TC_UC1.27_01. | HĐ: `HĐ-2024-030` ("Chờ gia hạn") | Như TC_UC1.27_01. |
| **TC_UC1.27_03** | Mở HĐ "Hết hiệu lực" | R1 – X1-N3 | Như TC_UC1.27_01. | HĐ: `HĐ-2022-011` ("Hết hiệu lực") | Như TC_UC1.27_01. |
| **TC_UC1.27_04** | Số HĐ bị xóa trắng | R2 – X3-R1 | 1. Mở chi tiết `HĐ-2026-130`, nhấn "Sửa hợp đồng".<br>2. Sửa theo dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Lưu". | Số HĐ: *(trống)* | Báo "Số hợp đồng không được để trống"; quay lại màn hình chỉnh sửa, giữ dữ liệu đã nhập; HĐ không đổi. |
| **TC_UC1.27_05** | Số HĐ có chữ thường, khoảng trắng, ký tự đặc biệt | R2 – X3-R2 | Như TC_UC1.27_04. | Số HĐ: `hđ 2026#130` | Báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /"; HĐ không đổi. |
| **TC_UC1.27_06** | Ngày ký bị xóa trắng | R3 – X4-R1 | Như TC_UC1.27_04. | Ngày ký: *(trống)* | Báo "Ngày ký không được để trống"; HĐ không đổi. |
| **TC_UC1.27_07** | Ngày ký không có thật | R3 – X4-R2 | Như TC_UC1.27_04. | Ngày ký: `31/09/2026` | Báo "Ngày ký không hợp lệ"; HĐ không đổi. |
| **TC_UC1.27_08** | Ngày ký sau hôm nay (max+) | R3 – X4-R3 | Như TC_UC1.27_04. | Ngày ký: `10/10/2026` | Báo "Ngày ký không được trong tương lai"; HĐ không đổi. |
| **TC_UC1.27_09** | Ngày hiệu lực bị xóa trắng | R4 – X5-R1 | Như TC_UC1.27_04. | Ngày hiệu lực: *(trống)* | Báo "Ngày hiệu lực không được để trống"; HĐ không đổi. |
| **TC_UC1.27_10** | Ngày hiệu lực không có thật | R4 – X5-R2 | Như TC_UC1.27_04. | Ngày hiệu lực: `31/11/2026` | Báo "Ngày hiệu lực không hợp lệ"; HĐ không đổi. |
| **TC_UC1.27_11** | Ngày hết hạn bị xóa trắng | R5 – X6-R1 | Như TC_UC1.27_04. | Ngày hết hạn: *(trống)* | Báo "Ngày hết hạn không được để trống"; HĐ không đổi. |
| **TC_UC1.27_12** | Ngày hết hạn không có thật | R5 – X6-R2 | Như TC_UC1.27_04. | Ngày hết hạn: `30/02/2028` | Báo "Ngày hết hạn không hợp lệ"; HĐ không đổi. |
| **TC_UC1.27_13** | Đơn vị công tác bị xóa trắng | R6 – X7-N1 | Như TC_UC1.27_04. | Đơn vị: *(chưa chọn)* | Báo "Vui lòng chọn đơn vị công tác"; HĐ không đổi. |
| **TC_UC1.27_14** | Thay tệp không phải PDF | R7 – X9-N1 | Như TC_UC1.27_04. | File: `HD_2026_130.docx` | Báo "Chỉ chấp nhận tệp PDF"; HĐ giữ tệp cũ. |
| **TC_UC1.27_15** | HĐ đến Ngày hiệu lực trong lúc đang sửa (min-) | R9 – X1-R3 | 1. Ngày hệ thống `08/10/2026`: mở chi tiết `HĐ-2026-134`, nhấn "Sửa hợp đồng".<br>2. Sửa Nội dung.<br>3. Đặt ngày hệ thống sang `09/10/2026` (trạng thái HĐ chưa kịp chuyển), nhấn "Lưu". | HĐ: `HĐ-2026-134` (Ngày hiệu lực hiện có `09/10/2026`); Nội dung: `Sửa đổi mô tả công việc` | Từ chối lưu, báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."; HĐ không đổi. |
| **TC_UC1.27_16** | Ngày hiệu lực mới là hôm nay (RB4 min-) | R10 – X5-R3 | Như TC_UC1.27_04. | Ngày hiệu lực: `09/10/2026` | Báo "Ngày hiệu lực phải sau ngày hiện tại"; HĐ không đổi. |
| **TC_UC1.27_17** | Ngày hết hạn trước Ngày hiệu lực | R11 – X6-R3 | Như TC_UC1.27_04. | Ngày hết hạn: `20/10/2025` | Báo "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"; HĐ không đổi. |
| **TC_UC1.27_18** | Thời hạn thiếu 1 ngày so với 12 tháng (min-) | R11 – X6-R4 min- | Như TC_UC1.27_04. | Ngày hết hạn: `18/10/2027` | Như TC_UC1.27_17. |
| **TC_UC1.27_19** | Thời hạn thừa 1 ngày so với 36 tháng (max+) | R11 – X6-R4 max+ | Như TC_UC1.27_04. | Ngày hết hạn: `20/10/2029` | Như TC_UC1.27_17. |
| **TC_UC1.27_20** | Ngày hiệu lực trùng ngày hết hạn HĐ trước (RB5 min-) | R12 – X5-R4 | 1. Mở chi tiết `HĐ-2026-045`, nhấn "Sửa hợp đồng".<br>2. Sửa Ngày hiệu lực, giữ các trường khác.<br>3. Nhấn "Lưu". | HĐ: `HĐ-2026-045`; Ngày hiệu lực: `31/10/2026` (giữ hết hạn `31/10/2028`) | Như TC_UC1.27_17; `HĐ-2026-045` và `HĐ-2024-030` không đổi. |
| **TC_UC1.27_21** | Số HĐ trùng HĐ khác | R13 – X3-R3 | Như TC_UC1.27_04. | Số HĐ: `HĐ-2026-101` | Báo "Số hợp đồng đã tồn tại"; HĐ không đổi. |
| **TC_UC1.27_22** | Sửa thành công – giá trị danh nghĩa | R14 – nom | 1–3. Như TC_UC1.27_04 với dữ liệu chuẩn.<br>4. Mở lại chi tiết và lịch sử thay đổi. | Dữ liệu chuẩn | Báo "Cập nhật hợp đồng thành công"; HĐ hiện Số `HĐ-2026-130A`, hiệu lực `20/10/2026` – `19/10/2028`, nội dung mới, vẫn "Chưa có hiệu lực"; lịch sử thay đổi thêm 1 dòng. |
| **TC_UC1.27_23** | HĐ có Ngày hiệu lực hiện có là ngày mai (X1 min) | R14 – X1 min | Như TC_UC1.27_22 với `HĐ-2026-132`. | HĐ: `HĐ-2026-132` (hiệu lực hiện có `10/10/2026`); Số HĐ `HĐ-2026-132A`; các trường khác như dữ liệu chuẩn | Như TC_UC1.27_22 (đối với `HĐ-2026-132`). |
| **TC_UC1.27_24** | HĐ có Ngày hiệu lực hiện có sau hôm nay 2 ngày (X1 min+) | R14 – X1 min+ | Như TC_UC1.27_22 với `HĐ-2026-133`. | HĐ: `HĐ-2026-133` (hiệu lực hiện có `11/10/2026`); Số HĐ `HĐ-2026-133A`; các trường khác như dữ liệu chuẩn | Như TC_UC1.27_22 (đối với `HĐ-2026-133`). |
| **TC_UC1.27_25** | Giữ nguyên Số HĐ cũ | R14 – X3-V2 | Như TC_UC1.27_22. | Số HĐ: `HĐ-2026-130` (không đổi) | Như TC_UC1.27_22, Số HĐ vẫn `HĐ-2026-130` (không bị báo trùng với chính nó). |
| **TC_UC1.27_26** | Ngày ký hôm qua (max-) | R14 – X4 max- | Như TC_UC1.27_22. | Ngày ký: `08/10/2026` | Như TC_UC1.27_22. |
| **TC_UC1.27_27** | Ngày ký hôm nay (max) | R14 – X4 max | Như TC_UC1.27_22. | Ngày ký: `09/10/2026` | Như TC_UC1.27_22. |
| **TC_UC1.27_28** | Ngày hiệu lực mới là ngày mai (RB4 min) | R14 – X5 min | Như TC_UC1.27_22. | Ngày hiệu lực: `10/10/2026`; Ngày hết hạn: `09/10/2028` | Như TC_UC1.27_22. |
| **TC_UC1.27_29** | Ngày hiệu lực mới sau hôm nay 2 ngày (RB4 min+) | R14 – X5 min+ | Như TC_UC1.27_22. | Ngày hiệu lực: `11/10/2026`; Ngày hết hạn: `10/10/2028` | Như TC_UC1.27_22. |
| **TC_UC1.27_30** | Ngày hiệu lực ngay sau HĐ trước (RB5 min) | R14 – X5 RB5 min | Như TC_UC1.27_20, nhập Ngày hiệu lực, Ngày hết hạn và Nội dung theo cột Dữ liệu. | HĐ: `HĐ-2026-045`; Ngày hiệu lực: `01/11/2026` (biên min, bằng giá trị hiện có); Ngày hết hạn: `31/10/2028`; Nội dung: `Bổ sung điều khoản làm việc tại cơ sở 2` | Cập nhật thành công, nội dung mới được lưu, lịch sử thay đổi thêm 1 dòng; `HĐ-2026-045` vẫn "Chưa có hiệu lực"; `HĐ-2024-030` không đổi. |
| **TC_UC1.27_31** | Ngày hiệu lực sau HĐ trước 2 ngày (RB5 min+) | R14 – X5 RB5 min+ | Như TC_UC1.27_30. | HĐ: `HĐ-2026-045`; Ngày hiệu lực: `02/11/2026`; Ngày hết hạn: `01/11/2028`; Nội dung: `Bổ sung điều khoản làm việc tại cơ sở 2` | Như TC_UC1.27_30. |
| **TC_UC1.27_32** | Thời hạn đúng 12 tháng (min) | R14 – X6 min | Như TC_UC1.27_22. | Ngày hết hạn: `19/10/2027` | Như TC_UC1.27_22. |
| **TC_UC1.27_33** | Thời hạn 12 tháng + 1 ngày (min+) | R14 – X6 min+ | Như TC_UC1.27_22. | Ngày hết hạn: `20/10/2027` | Như TC_UC1.27_22. |
| **TC_UC1.27_34** | Thời hạn 36 tháng − 1 ngày (max-) | R14 – X6 max- | Như TC_UC1.27_22. | Ngày hết hạn: `18/10/2029` | Như TC_UC1.27_22. |
| **TC_UC1.27_35** | Thời hạn đúng 36 tháng (max) | R14 – X6 max | Như TC_UC1.27_22. | Ngày hết hạn: `19/10/2029` | Như TC_UC1.27_22. |
| **TC_UC1.27_36** | Xóa Nội dung, thay tệp PDF mới | R14 – X8-V2, X9-V2 | Như TC_UC1.27_22. | Nội dung: *(trống)*; File: `HD_2026_130_ky_lai.pdf` | Như TC_UC1.27_22; HĐ không có nội dung, tệp đính kèm là `HD_2026_130_ky_lai.pdf`. |
| **TC_UC1.27_37** | Dời ngày hiệu lực về sau ngày chấm dứt nhưng trước ngày hết hạn ban đầu của HĐ trước | R14 – X5-R5, RB5 (C12 = T) | 1. Chuẩn bị CB2026022 có HĐ trước `HĐ-2024-031` (L1, `01/11/2024` – `31/10/2026`, đã chấm dứt `07/10/2026`) và HĐ kế tiếp `HĐ-2026-046` (L1, `01/11/2026` – `31/10/2028`, “Chưa có hiệu lực”, các trường khác hợp lệ).<br>2. Mở `HĐ-2026-046`, nhấn "Sửa hợp đồng", sửa hai trường ngày rồi nhấn "Lưu".<br>3. Mở lại chi tiết và lịch sử thay đổi. | Ngày hiệu lực mới: `12/10/2026`; Ngày hết hạn mới: `11/10/2028`; giữ nguyên các trường khác. | Báo "Cập nhật hợp đồng thành công"; lưu hai ngày mới, giữ trạng thái "Chưa có hiệu lực" và thêm 1 dòng lịch sử; Ngày chấm dứt và Ngày hết hạn ban đầu của `HĐ-2024-031` giữ nguyên. |
| **TC_UC1.27_38** | HĐ vừa tự chuyển sang "Còn hiệu lực" khi đến Ngày hiệu lực (T4) | R1 – X1-N1 (T4) | 1. Đặt ngày hệ thống `10/10/2026`, chờ hệ thống cập nhật trạng thái theo ngày.<br>2. Mở chi tiết HĐ theo cột Dữ liệu, quan sát / nhấn "Sửa hợp đồng". | HĐ: `HĐ-2026-132` (Ngày hiệu lực `10/10/2026`) | Bước 1: `HĐ-2026-132` chuyển "Còn hiệu lực" (T4). Bước 2: như TC_UC1.27_01. |
| **TC_UC1.27_39** | Hai trường cùng sai: Số HĐ sai ký tự và Ngày ký trống | R2 – X3-R2 + X4-R1 (RB2) | 1–3. Như TC_UC1.27_04.<br>4. Sửa Số HĐ thành `HĐ-2026-130A`, giữ Ngày ký trống, nhấn "Lưu". | Số HĐ: `hđ-2026-130`; Ngày ký: *(trống)* | Bước 3: chỉ báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /" (trường sai đầu tiên), giữ dữ liệu đã nhập. Bước 4: báo "Ngày ký không được để trống". HĐ không đổi. |
| **TC_UC1.27_40** | Ngày hiệu lực sai định dạng | R4 – X5-R2 | Như TC_UC1.27_04. | Ngày hiệu lực: `2026-10-20` | Như TC_UC1.27_10. |
| **TC_UC1.27_41** | HĐ bị xóa trong lúc đang sửa | R8 – X1-R2 (X1-N4) | 1. Mở chi tiết `HĐ-2026-130`, nhấn "Sửa hợp đồng", sửa theo dữ liệu chuẩn.<br>2. Ở phiên khác, xóa bản ghi `HĐ-2026-130` khỏi CSDL kiểm thử.<br>3. Nhấn "Lưu". | Dữ liệu chuẩn | Từ chối lưu, báo "Không tìm thấy hợp đồng"; không tạo lại HĐ, không ghi lịch sử thay đổi. |
| **TC_UC1.27_42** | Ngày hiệu lực mới ở quá khứ | R10 – X5-R3 | Như TC_UC1.27_04. | Ngày hiệu lực: `01/10/2026` | Như TC_UC1.27_16. |

#### Kiểm thử hộp trắng

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `updateContract(contractId, data)` – sửa hợp đồng chưa có hiệu lực. Điểm cuối API tham chiếu: `PUT /api/employees/:id/contracts/:contractId`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function updateContract(contractId, data) {
  const today = db.today();                                            // 1
  const contract = await db.findContract(contractId);                  // 2
  if (!contract)                                                       // 3
    throw new Error("Không tìm thấy hợp đồng");                        // 4
  if (contract.status !== "not_effective" || contract.effectiveFrom <= today) // 5
    throw new Error("Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.");  // 6
  if (data.effectiveFrom <= today)                                     // 7
    throw new Error("Ngày hiệu lực phải sau ngày hiện tại");           // 8
  const duplicate = await db.findOtherContractByNo(data.contractNo, contractId); // 9
  if (duplicate)                                                       // 10
    throw new Error("Số hợp đồng đã tồn tại");                         // 11
  const updated = await db.updateContract(contractId, data);           // 12
  return updated;                                                      // 13
}
```

*Ghi chú:* `db.findOtherContractByNo(no, id)` tìm hợp đồng **khác** hợp đồng đang sửa có cùng số, nên giữ nguyên số cũ không bị báo trùng.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n12["1,2"]
    n12 --> n3{3}
    n3 -->|"Đ: không tìm thấy HĐ"| n4[4]
    n3 -->|"S: tìm thấy HĐ"| n5{5}
    n5 -->|"Đ: HĐ không còn ở trạng thái chưa hiệu lực"| n6[6]
    n5 -->|"S: HĐ chưa có hiệu lực"| n7{7}
    n7 -->|"Đ: ngày hiệu lực mới ≤ hôm nay"| n8[8]
    n7 -->|"S: ngày hiệu lực mới > hôm nay"| n9[9]
    n9 --> n10{10}
    n10 -->|"Đ: trùng số HĐ khác"| n11[11]
    n10 -->|"S: số HĐ hợp lệ"| n1213["12,13"]
    n4 --> E(((end)))
    n6 --> E
    n8 --> E
    n11 --> E
    n1213 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 4 lệnh `throw` (câu 4, 6, 8, 11) và lệnh `return` (câu 13) nằm trên 5 nhánh khác nhau nên cần 5 đường: một đường sửa thành công và 4 đường dừng ở từng lệnh `throw`. Đầu vào chọn sao cho các điểm quyết định đứng trước nhận nhánh Sai, điểm ngay trước lệnh `throw` nhận nhánh Đúng (so sánh ngày với hôm nay = "2026-10-09"); đầu ra mong đợi là giá trị trả về hoặc thông báo lỗi ở cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.27_01 | start → 1 → 2 → 3 → 5 → 7 → 9 → 10 → 12 → 13 → end | `contractId` = HĐ-2026-130 (`not_effective`, hiệu lực từ "2026-10-19"); data = `{ contractNo: "HĐ-2026-130A", effectiveFrom: "2026-10-20", effectiveTo: "2028-10-19" }` | Trả về hợp đồng số `HĐ-2026-130A`, hiệu lực "2026-10-20" – "2028-10-19", vẫn `not_effective` | Đúng như mong đợi |
| WB_UC1.27_02 | start → 1 → 2 → 3 → 4 → end | `contractId` = UUID-0; data như ca 01 | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi |
| WB_UC1.27_03 | start → 1 → 2 → 3 → 5 → 6 → end | `contractId` = HĐ-2025-131 (đang `valid`); data = `{ contractNo: "HĐ-2025-131", effectiveFrom: "2026-10-20", effectiveTo: "2028-10-19" }` | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | Đúng như mong đợi |
| WB_UC1.27_05 | start → 1 → 2 → 3 → 5 → 7 → 8 → end | `contractId` = HĐ-2026-130; data = `{ contractNo: "HĐ-2026-130A", effectiveFrom: "2026-10-09", effectiveTo: "2028-10-19" }` (ngày hiệu lực mới = hôm nay) | Lỗi "Ngày hiệu lực phải sau ngày hiện tại" | Đúng như mong đợi |
| WB_UC1.27_06 | start → 1 → 2 → 3 → 5 → 7 → 9 → 10 → 11 → end | `contractId` = HĐ-2026-130; data như ca 01 nhưng `contractNo` = "HĐ-2026-101" (của CB2026101) | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi |

**Độ bao phủ C1 = 13/13 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.27_01, WB_UC1.27_02, WB_UC1.27_03, WB_UC1.27_05, WB_UC1.27_06}** (5 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca 01 đi nhánh Sai ở cả 4 điểm quyết định; mỗi ca 02, 03, 05, 06 lật đúng một điểm quyết định sang nhánh Đúng, các điểm đứng trước giữ nhánh Sai.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 3 | `!contract` | WB_UC1.27_02 | WB_UC1.27_01, 03, 05, 06 |
| 5 | `contract.status !== "not_effective" \|\| contract.effectiveFrom <= today` | WB_UC1.27_03 | WB_UC1.27_01, 05, 06 |
| 7 | `data.effectiveFrom <= today` | WB_UC1.27_05 | WB_UC1.27_01, 06 |
| 10 | `duplicate` | WB_UC1.27_06 | WB_UC1.27_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.27_01 | start → 1 → 2 → 3 → 5 → 7 → 9 → 10 → 12 → 13 → end | `contractId` = HĐ-2026-130 (`not_effective`, từ "2026-10-19"); số "HĐ-2026-130A", hiệu lực mới "2026-10-20" – "2028-10-19" | Trả về hợp đồng đã sửa, vẫn `not_effective` | Đúng như mong đợi |
| WB_UC1.27_02 | start → 1 → 2 → 3 → 4 → end | `contractId` = UUID-0 | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi |
| WB_UC1.27_03 | start → 1 → 2 → 3 → 5 → 6 → end | `contractId` = HĐ-2025-131 (đang `valid`) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | Đúng như mong đợi |
| WB_UC1.27_05 | start → 1 → 2 → 3 → 5 → 7 → 8 → end | `contractId` = HĐ-2026-130; `effectiveFrom` mới = "2026-10-09" (= hôm nay) | Lỗi "Ngày hiệu lực phải sau ngày hiện tại" | Đúng như mong đợi |
| WB_UC1.27_06 | start → 1 → 2 → 3 → 5 → 7 → 9 → 10 → 11 → end | `contractId` = HĐ-2026-130; `contractNo` = "HĐ-2026-101" (thuộc hợp đồng khác) | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

*Kết luận C2:* bộ ca **{WB_UC1.27_01, WB_UC1.27_02, WB_UC1.27_03, WB_UC1.27_05, WB_UC1.27_06}** (5 ca) đạt C2 = 100%.

*Độ phức tạp cyclomatic:* đồ thị mục b có N = 13 đỉnh (kể cả `start`, `end`) và E = 16 cạnh → V(G) = E − N + 2 = 16 − 13 + 2 = **5**; đối chiếu V(G) = P + 1 = 4 + 1 = 5 (P = 4 điểm quyết định: câu 3, 5, 7, 10). 5 đường cơ sở: B1 = start, 1–2, 3, 5, 7, 9, 10, 12–13, end (WB_UC1.27_01); B2 = start, 1–2, 3, 4, end (WB_UC1.27_02); B3 = start, 1–2, 3, 5, 6, end (WB_UC1.27_03); B4 = start, 1–2, 3, 5, 7, 8, end (WB_UC1.27_05); B5 = start, 1–2, 3, 5, 7, 9, 10, 11, end (WB_UC1.27_06). Mỗi đường B2–B5 lật đúng một điểm quyết định của B1 nên 5 đường độc lập tuyến tính; bộ ca C2 ở trên chính là bộ đường cơ sở.

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 5 tách thành **5a** `contract.status !== "not_effective"` và **5b** `contract.effectiveFrom <= today`; với `||`, 5a Đúng thì sang câu 6 luôn, không xét 5b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n12["1,2"]
    n12 --> n3{3}
    n3 -->|Đ| n4[4]
    n3 -->|S| n5a{"5a: status ≠ not_effective"}
    n5a -->|Đ| n6[6]
    n5a -->|S| n5b{"5b: effectiveFrom ≤ today"}
    n5b -->|Đ| n6
    n5b -->|S| n7{7}
    n7 -->|Đ| n8[8]
    n7 -->|S| n9[9]
    n9 --> n10{10}
    n10 -->|Đ| n11[11]
    n10 -->|S| n1213["12,13"]
    n4 --> E(((end)))
    n6 --> E
    n8 --> E
    n11 --> E
    n1213 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* ca 03 (hợp đồng đang `valid`) cho 5a = Đ nên 5b không được xét; muốn 5b = Đ thì hợp đồng phải vẫn `not_effective` (5a = S) nhưng ngày hiệu lực ≤ hôm nay → thêm ca 04. Các điều kiện đơn 3, 7, 10 đã được phủ Đ/S như ở C2.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 3 | `!contract` | WB_UC1.27_02 | WB_UC1.27_01, 03, 04, 05, 06 |
| 5a | `contract.status !== "not_effective"` | WB_UC1.27_03 | WB_UC1.27_01, 04, 05, 06 |
| 5b | `contract.effectiveFrom <= today` | WB_UC1.27_04 | WB_UC1.27_01, 05, 06 |
| 7 | `data.effectiveFrom <= today` | WB_UC1.27_05 | WB_UC1.27_01, 06 |
| 10 | `duplicate` | WB_UC1.27_06 | WB_UC1.27_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.27_01 | start → 1 → 2 → 3 → 5a → 5b → 7 → 9 → 10 → 12 → 13 → end | `contractId` = HĐ-2026-130 (`not_effective`, từ "2026-10-19"); số "HĐ-2026-130A", hiệu lực mới "2026-10-20" – "2028-10-19" | Trả về hợp đồng đã sửa | Đúng như mong đợi |
| WB_UC1.27_02 | start → 1 → 2 → 3 → 4 → end | `contractId` = UUID-0 | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi |
| WB_UC1.27_03 | start → 1 → 2 → 3 → 5a → 6 → end | `contractId` = HĐ-2025-131 (đang `valid`) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | Đúng như mong đợi |
| WB_UC1.27_04 | start → 1 → 2 → 3 → 5a → 5b → 6 → end | `contractId` = HĐ-2026-134 (vẫn `not_effective` nhưng hiệu lực từ "2026-10-09" = hôm nay); data = `{ contractNo: "HĐ-2026-134", effectiveFrom: "2026-10-09", effectiveTo: "2028-10-08" }` (giữ ngày hiện có) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | Đúng như mong đợi |
| WB_UC1.27_05 | start → 1 → 2 → 3 → 5a → 5b → 7 → 8 → end | `contractId` = HĐ-2026-130; `effectiveFrom` mới = "2026-10-09" | Lỗi "Ngày hiệu lực phải sau ngày hiện tại" | Đúng như mong đợi |
| WB_UC1.27_06 | start → 1 → 2 → 3 → 5a → 5b → 7 → 9 → 10 → 11 → end | `contractId` = HĐ-2026-130; `contractNo` = "HĐ-2026-101" | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (3, 5a, 5b, 7, 10 đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.27_01, WB_UC1.27_02, WB_UC1.27_03, WB_UC1.27_04, WB_UC1.27_05, WB_UC1.27_06}** (6 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `contractId`, `data`; đỉnh `if` ghi `Null`, biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 5, 7, 9, 12 (`throw`) và 14 (`return`); các đỉnh này nối về đỉnh `end` chung của đồ thị (`end` không def, không use nên không ghi vào Bảng 1). Hàm không có vòng lặp nên không có kiểm thử vòng lặp.

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `contractId`, `data` – def tham số |
| 2 | `const today = db.today()` (câu 1) |
| 3 | `const contract = await db.findContract(contractId)` (câu 2) |
| 4 | `if (!contract)` (câu 3) |
| 5 | `throw new Error("Không tìm thấy hợp đồng")` (câu 4) |
| 6 | `if (contract.status !== "not_effective" \|\| contract.effectiveFrom <= today)` (câu 5) |
| 7 | `throw new Error("Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.")` (câu 6) |
| 8 | `if (data.effectiveFrom <= today)` (câu 7) |
| 9 | `throw new Error("Ngày hiệu lực phải sau ngày hiện tại")` (câu 8) |
| 10 | `const duplicate = await db.findOtherContractByNo(data.contractNo, contractId)` (câu 9) |
| 11 | `if (duplicate)` (câu 10) |
| 12 | `throw new Error("Số hợp đồng đã tồn tại")` (câu 11) |
| 13 | `const updated = await db.updateContract(contractId, data)` (câu 12) |
| 14 | `return updated` (câu 13) |

```mermaid
flowchart TD
    n1["1: contractId, data"] --> n2["2: today = db.today()"]
    n2 --> n3["3: contract = findContract(contractId)"]
    n3 --> n4{"4: Null"}
    n4 -->|"!contract"| n5(["5: throw"])
    n4 -->|"~!contract"| n6{"6: Null"}
    n6 -->|"status ≠ not_effective OR effectiveFrom ≤ today"| n7(["7: throw"])
    n6 -->|"~(status ≠ not_effective OR effectiveFrom ≤ today)"| n8{"8: Null"}
    n8 -->|"data.effectiveFrom ≤ today"| n9(["9: throw"])
    n8 -->|"~(data.effectiveFrom ≤ today)"| n10["10: duplicate = findOtherContractByNo(data.contractNo, contractId)"]
    n10 --> n11{"11: Null"}
    n11 -->|"duplicate"| n12(["12: throw"])
    n11 -->|"~duplicate"| n13["13: updated = updateContract(contractId, data)"]
    n13 --> n14(["14: return updated"])
    n5 --> E(((end)))
    n7 --> E
    n9 --> E
    n12 --> E
    n14 --> E
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {contractId, data} | {} |
| 2 | {today} | {} |
| 3 | {contract} | {contractId} |
| 4 | {} | {} |
| 5 | {} | {} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {} | {} |
| 10 | {duplicate} | {data, contractId} |
| 11 | {} | {} |
| 12 | {} | {} |
| 13 | {updated} | {contractId, data} |
| 14 | {} | {updated} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `2→3`, `3→4`, `10→11`, `13→14` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (4, 5) | `!contract` | {contract} |
| (4, 6) | `~(!contract)` | {contract} |
| (6, 7) | `contract.status !== "not_effective" \|\| contract.effectiveFrom <= today` | {contract, today} |
| (6, 8) | `~(contract.status !== "not_effective" \|\| contract.effectiveFrom <= today)` | {contract, today} |
| (8, 9) | `data.effectiveFrom <= today` | {data, today} |
| (8, 10) | `~(data.effectiveFrom <= today)` | {data, today} |
| (11, 12) | `duplicate` | {duplicate} |
| (11, 13) | `~duplicate` | {duplicate} |

*Các biến:* hàm có **6 biến** – 2 tham số `contractId`, `data` và 4 biến cục bộ `today`, `contract`, `duplicate`, `updated`.

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | contractId | 1 | c-use đỉnh 3 | 1-2-3 |
| 2 | contractId | 1 | c-use đỉnh 10 | 1-2-3-4-6-8-10 |
| 3 | contractId | 1 | c-use đỉnh 13 | 1-2-3-4-6-8-10-11-13 |
| 4 | data | 1 | c-use đỉnh 10 | 1-2-3-4-6-8-10 |
| 5 | data | 1 | c-use đỉnh 13 | 1-2-3-4-6-8-10-11-13 |
| 6 | data | 1 | p-use cạnh (8, 9) | 1-2-3-4-6-8-9 |
| 7 | data | 1 | p-use cạnh (8, 10) | 1-2-3-4-6-8-10 |
| 8 | today | 2 | p-use cạnh (6, 7) | 2-3-4-6-7 |
| 9 | today | 2 | p-use cạnh (6, 8) | 2-3-4-6-8 |
| 10 | today | 2 | p-use cạnh (8, 9) | 2-3-4-6-8-9 |
| 11 | today | 2 | p-use cạnh (8, 10) | 2-3-4-6-8-10 |
| 12 | contract | 3 | p-use cạnh (4, 5) | 3-4-5 |
| 13 | contract | 3 | p-use cạnh (4, 6) | 3-4-6 |
| 14 | contract | 3 | p-use cạnh (6, 7) | 3-4-6-7 |
| 15 | contract | 3 | p-use cạnh (6, 8) | 3-4-6-8 |
| 16 | duplicate | 10 | p-use cạnh (11, 12) | 10-11-12 |
| 17 | duplicate | 10 | p-use cạnh (11, 13) | 10-11-13 |
| 18 | updated | 13 | c-use đỉnh 14 | 13-14 |

Không biến nào bị gán lại nên mọi đường trong bảng đều là def-clear; mọi biến đều được gán trước khi dùng. *Nhận xét:* trên đường 1-2-3-4-5 (không tìm thấy HĐ), `today` được gán ở đỉnh 2 nhưng hàm kết thúc trước khi dùng – thuộc loại "đã gán nhưng không được sử dụng" trên riêng đường này; không gây sai kết quả (chỉ thừa một lời gọi `db.today()`), có thể dời câu 1 xuống sau câu 3. `data.effectiveTo` không được dùng ở bất kỳ điều kiện nào – dấu hiệu hàm thiếu kiểm tra thời hạn và thứ tự ngày (khớp lỗi do UT_UC1.27_07 phát hiện).

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-4-6-8-10-11-13-14 (sửa thành công)
- **P2** = 1-2-3-4-5 (không tìm thấy HĐ)
- **P3** = 1-2-3-4-6-7 (HĐ không còn "chưa có hiệu lực")
- **P4** = 1-2-3-4-6-8-9 (Ngày hiệu lực mới ≤ hôm nay)
- **P5** = 1-2-3-4-6-8-10-11-12 (Số HĐ trùng HĐ khác)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `contractId` | {P1}: P1 chứa 1-2-3 | {P1}: P1 tới cả 3 c-use tại 3, 10, 13 | không áp dụng – không có p-use | {P1} |
| `data` | {P1}: P1 chứa 1-…-10 | {P1}: tới c-use tại 10, 13 | {P1, P4}: (8, 10) ở P1, (8, 9) ở P4 | {P1, P4} |
| `today` | {P1} (2-3-4-6-8) | không áp dụng – không có c-use | {P1, P3, P4}: (6, 8), (8, 10) ở P1; (6, 7) ở P3; (8, 9) ở P4 | {P1, P3, P4} |
| `contract` | {P1} (3-4-6) | không áp dụng – không có c-use | {P1, P2, P3}: (4, 6), (6, 8) ở P1; (4, 5) ở P2; (6, 7) ở P3 | {P1, P2, P3} |
| `duplicate` | {P1} (10-11-13) | không áp dụng – không có c-use | {P1, P5}: (11, 13) ở P1, (11, 12) ở P5 | {P1, P5} |
| `updated` | {P1} (13-14) | {P1} | không áp dụng – không có p-use | {P1} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường* (`today` = "2026-10-09"):

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `~(!contract)` ∧ `~(status ≠ not_effective ∨ effectiveFrom ≤ today)` ∧ `~(data.effectiveFrom ≤ today)` ∧ `~duplicate` | HĐ-2026-130 (`not_effective`, từ "2026-10-19"); `effectiveFrom` mới "2026-10-20"; số "HĐ-2026-130A" chưa có |
| P2 | `!contract` | `contractId` = UUID-0 |
| P3 | `~(!contract)` ∧ `(status ≠ not_effective ∨ effectiveFrom ≤ today)` | HĐ-2025-131 (`valid`) |
| P4 | `~(!contract)` ∧ `~(…)` ∧ `data.effectiveFrom ≤ today` | HĐ-2026-130; `effectiveFrom` mới "2026-10-09" |
| P5 | `~(!contract)` ∧ `~(…)` ∧ `~(data.effectiveFrom ≤ today)` ∧ `duplicate` | HĐ-2026-130; số "HĐ-2026-101" của HĐ khác |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Phủ cho |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.27_01 | P1 | `contractId` = HĐ-2026-130; `{ contractNo: "HĐ-2026-130A", effectiveFrom: "2026-10-20", effectiveTo: "2028-10-19" }` | Trả về HĐ đã sửa, vẫn `not_effective` | Đúng như mong đợi | All-defs của cả 6 biến; All-c-uses của `contractId`, `data`, `updated`; p-use (4, 6), (6, 8), (8, 10), (11, 13) |
| DF_UC1.27_02 | P2 | `contractId` = UUID-0 | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi | All-p-uses của `contract` (cạnh (4, 5)) |
| DF_UC1.27_03 | P3 | `contractId` = HĐ-2025-131 (`valid`) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | Đúng như mong đợi | All-p-uses của `contract`, `today` (cạnh (6, 7)) |
| DF_UC1.27_04 | P4 | `contractId` = HĐ-2026-130; `effectiveFrom` mới = "2026-10-09" | Lỗi "Ngày hiệu lực phải sau ngày hiện tại" | Đúng như mong đợi | All-p-uses của `data`, `today` (cạnh (8, 9)) |
| DF_UC1.27_05 | P5 | `contractId` = HĐ-2026-130; `contractNo` = "HĐ-2026-101" | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi | All-p-uses của `duplicate` (cạnh (11, 12)) |

*Kết luận dòng dữ liệu:* bộ 5 ca **{DF_UC1.27_01 … DF_UC1.27_05}** (trùng WB_UC1.27_01, 02, 03, 05, 06) đạt **All-du-paths** cho cả 6 biến `contractId`, `data`, `today`, `contract`, `duplicate`, `updated`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

#### Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `updateContract(contractId, data)`; mã kiểm thử nằm trong khối `describe("updateContract …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function updateContract(contractId, data) {
  const today = db.today();                                            // 1
  const contract = await db.findContract(contractId);                  // 2
  if (!contract)                                                       // 3
    throw new Error("Không tìm thấy hợp đồng");                        // 4
  if (contract.status !== "not_effective" || contract.effectiveFrom <= today) // 5
    throw new Error("Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.");  // 6
  if (data.effectiveFrom <= today)                                     // 7
    throw new Error("Ngày hiệu lực phải sau ngày hiện tại");           // 8
  const duplicate = await db.findOtherContractByNo(data.contractNo, contractId); // 9
  if (duplicate)                                                       // 10
    throw new Error("Số hợp đồng đã tồn tại");                         // 11
  const updated = await db.updateContract(contractId, data);           // 12
  return updated;                                                      // 13
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `contractId`, `data` (`contractNo`, `effectiveFrom`, `effectiveTo`) và **giá trị do CSDL trả về** ở câu 1 (`db.today()` – ngày hôm nay), câu 2 (`db.findContract`), câu 9 (`db.findOtherContractByNo`). Các lời gọi này được thay bằng **stub**; đặc biệt `db.today()` được cố định là `2026-10-09` để các phép so sánh ngày ở câu 5, 7 cho kết quả lặp lại được. *Đầu ra của đơn vị* là giá trị `return` ở câu 13 hoặc lỗi `throw` ở câu 4, 6, 8, 11; tác dụng phụ cần kiểm tra là câu 12 `db.updateContract` có được gọi hay không.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 3 `if (!contract)` | Đ | `contractId` = `UUID-0` → stub `findContract` → `undefined` | Câu 4: lỗi "Không tìm thấy hợp đồng"; `updateContract` không được gọi | UT_02 |
| | S | Stub `findContract` → hợp đồng có trong `HD` | (đi tiếp câu 5) | UT_01, 03–06 |
| Câu 5 `contract.status !== "not_effective"` (5a) | Đ | Stub `findContract` → `HĐ-2025-131` (`valid`) | Câu 6: lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."; `updateContract` không được gọi | UT_03 |
| Câu 5 `contract.effectiveFrom <= today` (5b) | Đ | Stub `findContract` → `HĐ-2026-134` (`not_effective`, `effectiveFrom` = `2026-10-09`); `today` → `2026-10-09` | Như câu 6 ở trên | UT_04 |
| | S | Stub `findContract` → `HĐ-2026-130` (`not_effective`, `effectiveFrom` = `2026-10-19` > hôm nay) | (đi tiếp câu 7) | UT_01, 05, 06 |
| Câu 7 `data.effectiveFrom <= today` | Đ | `data.effectiveFrom` = `2026-10-09` (= `today`) | Câu 8: lỗi "Ngày hiệu lực phải sau ngày hiện tại"; `updateContract` không được gọi | UT_05 |
| | S | `data.effectiveFrom` = `2026-10-20` | (đi tiếp câu 9) | UT_01, 06 |
| Câu 10 `if (duplicate)` | Đ | `data.contractNo` = `HĐ-2026-101` → stub `findOtherContractByNo` → hợp đồng khác | Câu 11: lỗi "Số hợp đồng đã tồn tại"; `updateContract` không được gọi | UT_06 |
| | S | `data.contractNo` = `HĐ-2026-130A` → stub → `null` | Câu 12, 13: `updateContract` được gọi với `("HĐ-2026-130", data)`; trả về hợp đồng đã sửa | UT_01 |
| Đặc tả RB5 (hàm không có bước kiểm tra thời gian) | Ngày hết hạn trước Ngày hiệu lực | `effectiveFrom` = `2026-10-20`, `effectiveTo` = `2025-10-20` | Theo đặc tả: lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | UT_07 |

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.27 (cột *Dữ liệu kiểm thử*, trên nền *dữ liệu chuẩn* `SUA_HD_130` – các giá trị sửa của `HĐ-2026-130`); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.27_01–06). HĐ được sửa → `contractId` + hợp đồng `findContract` trả về (trạng thái "Còn hiệu lực" → `status: "valid"`, "Chưa có hiệu lực" → `"not_effective"`); "Số HĐ của HĐ khác" → `findOtherContractByNo` trả hợp đồng. Ca TC_UC1.27_01 bị chặn ở giao diện (nút "Sửa hợp đồng" bị ẩn) nên `data` của UT_UC1.27_03 giữ nguyên số cũ; ca đơn vị kiểm tra rằng hàm vẫn từ chối nếu được gọi trực tiếp. Nhánh "không tìm thấy hợp đồng" không xảy ra được từ giao diện (luôn mở HĐ có thật) nên dữ liệu của UT_UC1.27_02 **bổ sung từ hộp trắng**. Các ràng buộc do biểu mẫu kiểm tra (TC_UC1.27_04–14) không nằm trong hàm `updateContract` nên không có ca đơn vị tương ứng. UT_UC1.27_04 giữ đúng ngày hiện có `2026-10-09` – `2028-10-08` như TC_UC1.27_15 (ca này chỉ sửa Nội dung). UT_UC1.27_07 lấy dữ liệu TC_UC1.27_17 (Ngày hết hạn `20/10/2025` trước Ngày hiệu lực) để kiểm tra RB5. Các ca TC_UC1.27_18–20 (thời hạn `min-`, `max+`, trùng HĐ trước) **không có UT riêng** vì cùng một nguyên nhân – hàm không có bước kiểm tra thời gian nào ngoài câu 7 (so với hôm nay) – nên một ca đại diện đủ để ghi nhận BUG_UC1.27_01; riêng TC_UC1.27_20 cần dữ liệu HĐ trước mà hàm hiện không truy vấn (không có lời gọi `db` nào để stub). Sau khi sửa lỗi cần bổ sung ca đơn vị cho ba giá trị này.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.27_01 | WB_UC1.27_01 (P1) | TC_UC1.27_22 | `contractId` = `HĐ-2026-130`; `data` = `SUA_HD_130` (`HĐ-2026-130A`, `2026-10-20` – `2028-10-19`) | `today` → `2026-10-09`; `findContract` → `HĐ-2026-130` (`not_effective`, từ `2026-10-19`); `findOtherContractByNo` → `null`; `updateContract` → hợp đồng cũ ghép `data` | Trả về hợp đồng có các trường của `data`, `status` vẫn `not_effective`; `updateContract` được gọi với `("HĐ-2026-130", SUA_HD_130)` | Đạt |
| UT_UC1.27_02 | WB_UC1.27_02 (P2) | – (bổ sung từ hộp trắng) | `contractId` = `UUID-0`; `data` = `SUA_HD_130` | `findContract` → `undefined` | Lỗi "Không tìm thấy hợp đồng"; `updateContract` không được gọi | Đạt |
| UT_UC1.27_03 | WB_UC1.27_03 (P3, 5a Đ) | TC_UC1.27_01 | `contractId` = `HĐ-2025-131`; `SUA_HD_130` với `contractNo` = `HĐ-2025-131` | `findContract` → `HĐ-2025-131` (`valid`) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."; `updateContract` không được gọi | Đạt |
| UT_UC1.27_04 | WB_UC1.27_04 (P3, 5b Đ) | TC_UC1.27_15 | `contractId` = `HĐ-2026-134`; `{ contractNo: "HĐ-2026-134", effectiveFrom: "2026-10-09", effectiveTo: "2028-10-08" }` (giữ ngày hiện có) | `today` → `2026-10-09`; `findContract` → `HĐ-2026-134` (`not_effective`, từ `2026-10-09`) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."; `updateContract` không được gọi | Đạt |
| UT_UC1.27_05 | WB_UC1.27_05 (P4) | TC_UC1.27_16 | `contractId` = `HĐ-2026-130`; `SUA_HD_130` với `effectiveFrom` = `HOM_NAY` (`2026-10-09`) | `today` → `2026-10-09`; `findContract` → `HĐ-2026-130` | Lỗi "Ngày hiệu lực phải sau ngày hiện tại"; `updateContract` không được gọi | Đạt |
| UT_UC1.27_06 | WB_UC1.27_06 (P5) | TC_UC1.27_21 | `contractId` = `HĐ-2026-130`; `SUA_HD_130` với `contractNo` = `SO_HD_DA_CO` (`HĐ-2026-101`) | `findContract` → `HĐ-2026-130`; `findOtherContractByNo("HĐ-2026-101")` → hợp đồng khác | Lỗi "Số hợp đồng đã tồn tại"; `updateContract` không được gọi | Đạt |
| UT_UC1.27_07 | – (đặc tả RB5) | TC_UC1.27_17 | `contractId` = `HĐ-2026-130`; `SUA_HD_130` với `effectiveTo` = `2025-10-20` | Như UT_UC1.27_01 | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"; `updateContract` không được gọi | **Không đạt** – `promise resolved "{ id: 'HĐ-2026-130', …(5) }" instead of rejecting` |

Sáu ca UT_UC1.27_01–06 đi đúng 6 đường của ca hộp trắng WB_UC1.27_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Ca UT_UC1.27_07 không có trong bộ ca hộp trắng: hàm không kiểm tra `effectiveTo` nên ca này kiểm tra phần yêu cầu (RB5) mà mã còn thiếu.

**d) Mã kiểm thử**

```ts
describe("updateContract – UC 1.27 Chỉnh sửa hợp đồng chưa có hiệu lực", () => {
  test("UT_UC1.27_01 Test_UpdateContract_HopDongChuaHieuLuc_SuaThanhCong", async () => {
    // Dữ liệu: TC_UC1.27_22
    givenContractData();

    const hd = await updateContract("HĐ-2026-130", SUA_HD_130);

    expect(hd).toMatchObject({ ...SUA_HD_130, status: "not_effective" });
    expect(db.updateContract).toHaveBeenCalledWith("HĐ-2026-130", SUA_HD_130);
  });

  test("UT_UC1.27_02 Test_UpdateContract_KhongTimThayHopDong_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.27_02): giao diện luôn mở hợp đồng có thật
    givenContractData();

    await expect(updateContract("UUID-0", SUA_HD_130)).rejects.toThrow("Không tìm thấy hợp đồng");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.27_03 Test_UpdateContract_HopDongDangHieuLuc_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.27_01 (HĐ "Còn hiệu lực"; data giữ nguyên số cũ vì biểu mẫu không mở)
    givenContractData();

    await expect(updateContract("HĐ-2025-131", { ...SUA_HD_130, contractNo: "HĐ-2025-131" }))
      .rejects.toThrow("Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.27_04 Test_UpdateContract_HopDongHieuLucTuHomNay_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.27_15 (chỉ sửa Nội dung, giữ ngày hiện có 2026-10-09 – 2028-10-08)
    givenContractData();

    await expect(updateContract("HĐ-2026-134", { contractNo: "HĐ-2026-134", effectiveFrom: "2026-10-09", effectiveTo: "2028-10-08" }))
      .rejects.toThrow("Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.27_05 Test_UpdateContract_NgayHieuLucMoiLaHomNay_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.27_16
    givenContractData();

    await expect(updateContract("HĐ-2026-130", { ...SUA_HD_130, effectiveFrom: HOM_NAY }))
      .rejects.toThrow("Ngày hiệu lực phải sau ngày hiện tại");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.27_06 Test_UpdateContract_SoHopDongTrungHopDongKhac_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.27_21
    givenContractData();

    await expect(updateContract("HĐ-2026-130", { ...SUA_HD_130, contractNo: SO_HD_DA_CO }))
      .rejects.toThrow("Số hợp đồng đã tồn tại");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  // Ca dưới thiết kế theo đặc tả UC 1.27 (không có trong bộ ca hộp trắng).
  test("UT_UC1.27_07 Test_UpdateContract_NgayHetHanTruocNgayHieuLuc_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.27_17
    givenContractData();

    await expect(updateContract("HĐ-2026-130", { ...SUA_HD_130, effectiveTo: "2025-10-20" }),
      "đặc tả RB5: Ngày hết hạn phải sau Ngày hiệu lực, thời hạn 12–36 tháng")
      .rejects.toThrow("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước");
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Dữ liệu lấy từ ca hộp đen*, *Đầu vào* và *Giá trị stub*: `givenContractData()` cố định `db.today()` = `HOM_NAY`, cho `findContract` tra trong `HD`, cho `findOtherContractByNo` chỉ báo trùng với `SO_HD_DA_CO`; tham số `contractId` chọn hợp đồng mẫu có trạng thái / ngày hiệu lực đúng như ca hộp đen, `data` là dữ liệu chuẩn `SUA_HD_130` ghi đè đúng trường mà ca hộp đen thay đổi.
- **Act** (thực hiện) ← tên đơn vị: gọi `updateContract(contractId, data)`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: hợp đồng trả về kiểm tra bằng `toMatchObject({ ...SUA_HD_130, status: "not_effective" })`; lỗi kiểm tra bằng `rejects.toThrow("<thông báo>")`; có / không ghi CSDL kiểm tra bằng `toHaveBeenCalledWith(...)` / `not.toHaveBeenCalled()` trên `db.updateContract`.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.27_01 | Dữ liệu TC_UC1.27_22: `HĐ-2026-130` `not_effective`, từ `2026-10-19` > hôm nay → câu 3, 5 Sai; `effectiveFrom` = `2026-10-20` → câu 7 Sai; số `HĐ-2026-130A` không trùng → câu 10 Sai | `updateContract("HĐ-2026-130", SUA_HD_130)` | `hd` khớp `{ ...SUA_HD_130, status: "not_effective" }`; `updateContract` được gọi với `("HĐ-2026-130", SUA_HD_130)` (câu 12 đã chạy) |
| UT_UC1.27_02 | Bổ sung từ hộp trắng: `UUID-0` không có trong `HD` → `findContract` trả `undefined` → câu 3 Đúng | `updateContract("UUID-0", SUA_HD_130)` | `rejects.toThrow` đúng thông báo câu 4; `updateContract` không được gọi |
| UT_UC1.27_03 | Dữ liệu TC_UC1.27_01: `HĐ-2025-131` `valid` → 5a Đúng | `updateContract("HĐ-2025-131", { … })` | `rejects.toThrow` đúng thông báo câu 6; `updateContract` không được gọi |
| UT_UC1.27_04 | Dữ liệu TC_UC1.27_15: `HĐ-2026-134` `not_effective` → 5a Sai; `effectiveFrom` = `2026-10-09` ≤ `HOM_NAY` → 5b Đúng | `updateContract("HĐ-2026-134", { … })` | Như UT_UC1.27_03 |
| UT_UC1.27_05 | Dữ liệu TC_UC1.27_16: `HĐ-2026-130` → câu 5 Sai; `effectiveFrom: HOM_NAY` → câu 7 Đúng | `updateContract("HĐ-2026-130", { ...SUA_HD_130, effectiveFrom: HOM_NAY })` | `rejects.toThrow` đúng thông báo câu 8; `updateContract` không được gọi |
| UT_UC1.27_06 | Dữ liệu TC_UC1.27_21: `contractNo: SO_HD_DA_CO` → `findOtherContractByNo` trả hợp đồng khác → câu 10 Đúng | `updateContract("HĐ-2026-130", { ...SUA_HD_130, contractNo: SO_HD_DA_CO })` | `rejects.toThrow` đúng thông báo câu 11; `updateContract` không được gọi |
| UT_UC1.27_07 | Dữ liệu TC_UC1.27_17: như UT_UC1.27_01 nhưng `effectiveTo: "2025-10-20"` (trước Ngày hiệu lực) | `updateContract("HĐ-2026-130", { ...SUA_HD_130, effectiveTo: "2025-10-20" })` | `rejects.toThrow` thông báo E3 (theo đặc tả RB5); hàm không kiểm tra `effectiveTo` nên dự kiến không đạt |

#### Kiểm thử tự động

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.27-sua-hop-dong.spec.ts`. Trong 42 ca hộp đen đã thiết kế: **28 đạt / 14 không đạt / 0 chưa có kết quả** trong báo cáo chạy (tỷ lệ đạt 66,7%).

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.27_01 | Mở HĐ "Còn hiệu lực" | HĐ: `HĐ-2025-131` ("Còn hiệu lực") | Nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa; báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."; HĐ không đổi. | `TC_UC1.27_01` (mục b) |
| TC_UC1.27_02 | Mở HĐ "Chờ gia hạn" | HĐ: `HĐ-2024-030` ("Chờ gia hạn") | Như TC_UC1.27_01. | `TC_UC1.27_02` (mục b) |
| TC_UC1.27_03 | Mở HĐ "Hết hiệu lực" | HĐ: `HĐ-2022-011` ("Hết hiệu lực") | Như TC_UC1.27_01. | `TC_UC1.27_03` (mục b) |
| TC_UC1.27_04 | Số HĐ bị xóa trắng | Số HĐ: *(trống)* | Báo "Số hợp đồng không được để trống"; quay lại màn hình chỉnh sửa, giữ dữ liệu đã nhập; HĐ không đổi. | `TC_UC1.27_04` (mục b) |
| TC_UC1.27_05 | Số HĐ có chữ thường, khoảng trắng, ký tự đặc biệt | Số HĐ: `hđ 2026#130` | Báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /"; HĐ không đổi. | `TC_UC1.27_05` (mục b) |
| TC_UC1.27_06 | Ngày ký bị xóa trắng | Ngày ký: *(trống)* | Báo "Ngày ký không được để trống"; HĐ không đổi. | `TC_UC1.27_06` (mục b) |
| TC_UC1.27_07 | Ngày ký không có thật | Ngày ký: `31/09/2026` | Báo "Ngày ký không hợp lệ"; HĐ không đổi. | `TC_UC1.27_07` (mục b) |
| TC_UC1.27_08 | Ngày ký sau hôm nay (max+) | Ngày ký: `10/10/2026` | Báo "Ngày ký không được trong tương lai"; HĐ không đổi. | `TC_UC1.27_08` (mục b) |
| TC_UC1.27_09 | Ngày hiệu lực bị xóa trắng | Ngày hiệu lực: *(trống)* | Báo "Ngày hiệu lực không được để trống"; HĐ không đổi. | `TC_UC1.27_09` (mục b) |
| TC_UC1.27_10 | Ngày hiệu lực không có thật | Ngày hiệu lực: `31/11/2026` | Báo "Ngày hiệu lực không hợp lệ"; HĐ không đổi. | `TC_UC1.27_10` (mục b) |
| TC_UC1.27_11 | Ngày hết hạn bị xóa trắng | Ngày hết hạn: *(trống)* | Báo "Ngày hết hạn không được để trống"; HĐ không đổi. | `TC_UC1.27_11` (mục b) |
| TC_UC1.27_12 | Ngày hết hạn không có thật | Ngày hết hạn: `30/02/2028` | Báo "Ngày hết hạn không hợp lệ"; HĐ không đổi. | `TC_UC1.27_12` (mục b) |
| TC_UC1.27_13 | Đơn vị công tác bị xóa trắng | Đơn vị: *(chưa chọn)* | Báo "Vui lòng chọn đơn vị công tác"; HĐ không đổi. | `TC_UC1.27_13` (mục b) |
| TC_UC1.27_14 | Thay tệp không phải PDF | File: `HD_2026_130.docx` | Báo "Chỉ chấp nhận tệp PDF"; HĐ giữ tệp cũ. | `TC_UC1.27_14` (mục b) |
| TC_UC1.27_15 | HĐ đến Ngày hiệu lực trong lúc đang sửa (min-) | HĐ: `HĐ-2026-134` (Ngày hiệu lực hiện có `09/10/2026`); Nội dung: `Sửa đổi mô tả công việc` | Từ chối lưu, báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."; HĐ không đổi. | `TC_UC1.27_15` (mục b) |
| TC_UC1.27_16 | Ngày hiệu lực mới là hôm nay (RB4 min-) | Ngày hiệu lực: `09/10/2026` | Báo "Ngày hiệu lực phải sau ngày hiện tại"; HĐ không đổi. | `TC_UC1.27_16` (mục b) |
| TC_UC1.27_17 | Ngày hết hạn trước Ngày hiệu lực | Ngày hết hạn: `20/10/2025` | Báo "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"; HĐ không đổi. | `TC_UC1.27_17` (mục b) |
| TC_UC1.27_18 | Thời hạn thiếu 1 ngày so với 12 tháng (min-) | Ngày hết hạn: `18/10/2027` | Như TC_UC1.27_17. | `TC_UC1.27_18` (mục b) |
| TC_UC1.27_19 | Thời hạn thừa 1 ngày so với 36 tháng (max+) | Ngày hết hạn: `20/10/2029` | Như TC_UC1.27_17. | `TC_UC1.27_19` (mục b) |
| TC_UC1.27_20 | Ngày hiệu lực trùng ngày hết hạn HĐ trước (RB5 min-) | HĐ: `HĐ-2026-045`; Ngày hiệu lực: `31/10/2026` (giữ hết hạn `31/10/2028`) | Như TC_UC1.27_17; `HĐ-2026-045` và `HĐ-2024-030` không đổi. | `TC_UC1.27_20` (mục b) |
| TC_UC1.27_21 | Số HĐ trùng HĐ khác | Số HĐ: `HĐ-2026-101` | Báo "Số hợp đồng đã tồn tại"; HĐ không đổi. | `TC_UC1.27_21` (mục b) |
| TC_UC1.27_22 | Sửa thành công – giá trị danh nghĩa | Dữ liệu chuẩn | Báo "Cập nhật hợp đồng thành công"; HĐ hiện Số `HĐ-2026-130A`, hiệu lực `20/10/2026` – `19/10/2028`, nội dung mới, vẫn "Chưa có hiệu lực"; lịch sử thay đổi thêm 1 dòng. | `TC_UC1.27_22` (mục b) |
| TC_UC1.27_23 | HĐ có Ngày hiệu lực hiện có là ngày mai (X1 min) | HĐ: `HĐ-2026-132` (hiệu lực hiện có `10/10/2026`); Số HĐ `HĐ-2026-132A`; các trường khác như dữ liệu chuẩn | Như TC_UC1.27_22 (đối với `HĐ-2026-132`). | `TC_UC1.27_23` (mục b) |
| TC_UC1.27_24 | HĐ có Ngày hiệu lực hiện có sau hôm nay 2 ngày (X1 min+) | HĐ: `HĐ-2026-133` (hiệu lực hiện có `11/10/2026`); Số HĐ `HĐ-2026-133A`; các trường khác như dữ liệu chuẩn | Như TC_UC1.27_22 (đối với `HĐ-2026-133`). | `TC_UC1.27_24` (mục b) |
| TC_UC1.27_25 | Giữ nguyên Số HĐ cũ | Số HĐ: `HĐ-2026-130` (không đổi) | Như TC_UC1.27_22, Số HĐ vẫn `HĐ-2026-130` (không bị báo trùng với chính nó). | `TC_UC1.27_25` (mục b) |
| TC_UC1.27_26 | Ngày ký hôm qua (max-) | Ngày ký: `08/10/2026` | Như TC_UC1.27_22. | `TC_UC1.27_26` (mục b) |
| TC_UC1.27_27 | Ngày ký hôm nay (max) | Ngày ký: `09/10/2026` | Như TC_UC1.27_22. | `TC_UC1.27_27` (mục b) |
| TC_UC1.27_28 | Ngày hiệu lực mới là ngày mai (RB4 min) | Ngày hiệu lực: `10/10/2026`; Ngày hết hạn: `09/10/2028` | Như TC_UC1.27_22. | `TC_UC1.27_28` (mục b) |
| TC_UC1.27_29 | Ngày hiệu lực mới sau hôm nay 2 ngày (RB4 min+) | Ngày hiệu lực: `11/10/2026`; Ngày hết hạn: `10/10/2028` | Như TC_UC1.27_22. | `TC_UC1.27_29` (mục b) |
| TC_UC1.27_30 | Ngày hiệu lực ngay sau HĐ trước (RB5 min) | HĐ: `HĐ-2026-045`; Ngày hiệu lực: `01/11/2026` (biên min, bằng giá trị hiện có); Ngày hết hạn: `31/10/2028`; Nội dung: `Bổ sung điều khoản làm việc tại cơ sở 2` | Cập nhật thành công, nội dung mới được lưu, lịch sử thay đổi thêm 1 dòng; `HĐ-2026-045` vẫn "Chưa có hiệu lực"; `HĐ-2024-030` không đổi. | `TC_UC1.27_30` (mục b) |
| TC_UC1.27_31 | Ngày hiệu lực sau HĐ trước 2 ngày (RB5 min+) | HĐ: `HĐ-2026-045`; Ngày hiệu lực: `02/11/2026`; Ngày hết hạn: `01/11/2028`; Nội dung: `Bổ sung điều khoản làm việc tại cơ sở 2` | Như TC_UC1.27_30. | `TC_UC1.27_31` (mục b) |
| TC_UC1.27_32 | Thời hạn đúng 12 tháng (min) | Ngày hết hạn: `19/10/2027` | Như TC_UC1.27_22. | `TC_UC1.27_32` (mục b) |
| TC_UC1.27_33 | Thời hạn 12 tháng + 1 ngày (min+) | Ngày hết hạn: `20/10/2027` | Như TC_UC1.27_22. | `TC_UC1.27_33` (mục b) |
| TC_UC1.27_34 | Thời hạn 36 tháng − 1 ngày (max-) | Ngày hết hạn: `18/10/2029` | Như TC_UC1.27_22. | `TC_UC1.27_34` (mục b) |
| TC_UC1.27_35 | Thời hạn đúng 36 tháng (max) | Ngày hết hạn: `19/10/2029` | Như TC_UC1.27_22. | `TC_UC1.27_35` (mục b) |
| TC_UC1.27_36 | Xóa Nội dung, thay tệp PDF mới | Nội dung: *(trống)*; File: `HD_2026_130_ky_lai.pdf` | Như TC_UC1.27_22; HĐ không có nội dung, tệp đính kèm là `HD_2026_130_ky_lai.pdf`. | `TC_UC1.27_36` (mục b) |
| TC_UC1.27_37 | Dời ngày hiệu lực về sau ngày chấm dứt nhưng trước ngày hết hạn ban đầu của HĐ trước | Ngày hiệu lực mới: `12/10/2026`; Ngày hết hạn mới: `11/10/2028`; giữ nguyên các trường khác. | Báo "Cập nhật hợp đồng thành công"; lưu hai ngày mới, giữ trạng thái "Chưa có hiệu lực" và thêm 1 dòng lịch sử; Ngày chấm dứt và Ngày hết hạn ban đầu của `HĐ-2024-031` giữ nguyên. | `TC_UC1.27_37` (mục b) |
| TC_UC1.27_38 | HĐ vừa tự chuyển sang "Còn hiệu lực" khi đến Ngày hiệu lực (T4) | HĐ: `HĐ-2026-132` (Ngày hiệu lực `10/10/2026`) | Bước 1: `HĐ-2026-132` chuyển "Còn hiệu lực" (T4). Bước 2: như TC_UC1.27_01. | `TC_UC1.27_38` (mục b) |
| TC_UC1.27_39 | Hai trường cùng sai: Số HĐ sai ký tự và Ngày ký trống | Số HĐ: `hđ-2026-130`; Ngày ký: *(trống)* | Bước 3: chỉ báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /" (trường sai đầu tiên), giữ dữ liệu đã nhập. Bước 4: báo "Ngày ký không được để trống". HĐ không đổi. | `TC_UC1.27_39` (mục b) |
| TC_UC1.27_40 | Ngày hiệu lực sai định dạng | Ngày hiệu lực: `2026-10-20` | Như TC_UC1.27_10. | `TC_UC1.27_40` (mục b) |
| TC_UC1.27_41 | HĐ bị xóa trong lúc đang sửa | Dữ liệu chuẩn | Từ chối lưu, báo "Không tìm thấy hợp đồng"; không tạo lại HĐ, không ghi lịch sử thay đổi. | `TC_UC1.27_41` (mục b) |
| TC_UC1.27_42 | Ngày hiệu lực mới ở quá khứ | Ngày hiệu lực: `01/10/2026` | Như TC_UC1.27_16. | `TC_UC1.27_42` (mục b) |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.27: CHỈNH SỬA HỢP ĐỒNG LAO ĐỘNG CHƯA CÓ HIỆU LỰC (Ngô Đức Nam Khánh)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.27_01 … TC_UC1.27_42.
// sd() dời các ngày hợp lệ cùng số ngày chênh giữa ngày chạy và ngày mốc 09/10/2026.
import fs from "node:fs";
import path from "node:path";
import type { Page } from "@playwright/test";
import {
  type Details,
  FILES_DIR,
  contractRow,
  contractRowUi,
  ensureContractTypes,
  fillDetails,
  openContracts,
  sdIso,
  setupStaff,
} from "./support/contracts";
import { sql } from "./support/db";
import { expect, expectMessage, expectMessageSoft, loginTccb, test } from "./support/fixtures";
import { auditCount } from "./support/test-data";

const API = process.env.API_URL ?? "http://localhost:3000";
const CONTENT_OLD = "Giảng dạy, nghiên cứu khoa học theo phân công của Khoa";
/** Dữ liệu chuẩn (giá trị sau khi sửa HĐ-2026-130); giữ tệp cũ. */
const STD: Details = {
  contractNo: "HĐ-2026-130A",
  signedOn: "01/10/2026",
  effectiveFrom: "20/10/2026",
  effectiveTo: "19/10/2028",
  content: "Bổ sung điều khoản làm việc tại cơ sở 2",
};

const MSG = {
  onlyNotEffective: "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.",
  noEmpty: "Số hợp đồng không được để trống",
  noChars: "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /",
  signedEmpty: "Ngày ký không được để trống",
  signedInvalid: "Ngày ký không hợp lệ",
  signedFuture: "Ngày ký không được trong tương lai",
  effEmpty: "Ngày hiệu lực không được để trống",
  effInvalid: "Ngày hiệu lực không hợp lệ",
  toEmpty: "Ngày hết hạn không được để trống",
  toInvalid: "Ngày hết hạn không hợp lệ",
  unit: "Vui lòng chọn đơn vị công tác",
  pdf: "Chỉ chấp nhận tệp PDF",
  effAfterToday: "Ngày hiệu lực phải sau ngày hiện tại",
  period: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước",
  exists: "Số hợp đồng đã tồn tại",
  success: "Cập nhật hợp đồng thành công",
};

/** Chủ sở hữu của từng HĐ có sẵn. */
const OWNER: Record<string, string> = {
  "HĐ-2026-130": "CB2026130",
  "HĐ-2025-131": "CB2026131",
  "HĐ-2024-030": "CB2026021",
  "HĐ-2026-045": "CB2026021",
  "HĐ-2026-046": "CB2026022",
  "HĐ-2022-011": "CB2026010",
  "HĐ-2026-132": "CB2026132",
  "HĐ-2026-133": "CB2026133",
  "HĐ-2026-134": "CB2026134",
};

async function resetData(page: Page) {
  await ensureContractTypes();
  const ne = "not_effective";
  const hd130 = await setupStaff("CB2026130", "Đoàn Minh Phát", ne, [
    { no: "HĐ-2026-130", signed: "01/10/2026", from: "19/10/2026", to: "18/10/2028", status: ne },
  ]);
  await setupStaff("CB2026131", "Lương Thị Quế", "valid", [{ no: "HĐ-2025-131", from: "01/10/2025", to: "30/09/2027", status: "valid" }]);
  await setupStaff("CB2026021", "Mai Văn Sơn", "renewal_wait", [
    { no: "HĐ-2024-030", from: "01/11/2024", to: "31/10/2026", status: "renewal_wait" },
    { no: "HĐ-2026-045", signed: "01/10/2026", from: "01/11/2026", to: "31/10/2028", status: ne },
  ]);
  await setupStaff("CB2026010", "Tạ Thị Uyên", "expired", [{ no: "HĐ-2022-011", from: "01/01/2023", to: "31/12/2024", status: "expired" }]);
  await setupStaff("CB2026132", "Châu Văn Vĩnh", ne, [{ no: "HĐ-2026-132", signed: "01/10/2026", from: "10/10/2026", to: "09/10/2028", status: ne }]);
  await setupStaff("CB2026133", "Kiều Thị Xuân", ne, [{ no: "HĐ-2026-133", signed: "01/10/2026", from: "11/10/2026", to: "10/10/2028", status: ne }]);
  await setupStaff("CB2026134", "Âu Văn Yên", ne, [{ no: "HĐ-2026-134", signed: "01/10/2026", from: "09/10/2026", to: "08/10/2028", status: ne }]);
  await setupStaff("CB2026101", "Trịnh Văn Bách", ne, [{ no: "HĐ-2026-101", signed: "01/10/2026", from: "10/10/2026", to: "09/10/2028", status: ne }]);
  // HĐ-2026-130: nội dung và tệp HD_2026_130.pdf (tải lên qua API của hệ thống)
  const res = await page.request.post(`${API}/api/files/upload`, {
    multipart: {
      file: { name: "HD_2026_130.pdf", mimeType: "application/pdf", buffer: fs.readFileSync(path.join(FILES_DIR, "HD_2026_130.pdf")) },
    },
  });
  expect(res.ok(), "tải tệp HD_2026_130.pdf lên").toBeTruthy();
  const fileId = (await res.json()).data.id;
  await sql("update employment_contracts set content_html = $2, contract_file_id = $3 where employee_id = $1", [hd130, CONTENT_OLD, fileId]);
}

const editDialog = (page: Page) => page.getByRole("dialog", { name: "Sửa hợp đồng" });
const editForm = (page: Page) => editDialog(page).locator("form");

/** Bước 1–2: mở tab Hợp đồng của nhân sự, nhấn "Sửa hợp đồng" trên dòng HĐ. */
async function openEdit(page: Page, no: string) {
  await openContracts(page, OWNER[no]!);
  await contractRowUi(page, no).locator("button:has(svg.lucide-pencil)").click();
}

/** Ảnh chụp các trường của HĐ để so sánh "HĐ không đổi". */
async function snapshot(no: string) {
  const r = await contractRow(no);
  return r && [r.contract_no, r.signed_on, r.effective_from, r.effective_to, r.unit, r.content_html, r.file_name, r.status];
}

test.describe("UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực", () => {
  test.beforeEach(async ({ page }) => {
    await loginTccb(page); // Phòng TCCB
    await resetData(page); // CSDL có sẵn (khôi phục trước mỗi ca)
  });

  for (const [id, title, no] of [
    ["TC_UC1.27_01", "Mở HĐ \"Còn hiệu lực\"", "HĐ-2025-131"],
    ["TC_UC1.27_02", "Mở HĐ \"Chờ gia hạn\"", "HĐ-2024-030"],
    ["TC_UC1.27_03", "Mở HĐ \"Hết hiệu lực\"", "HĐ-2022-011"],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      const before = await snapshot(no);
      await openContracts(page, OWNER[no]!);
      const editBtn = contractRowUi(page, no).locator("button:has(svg.lucide-pencil)");
      const shown = (await editBtn.count()) > 0 && (await editBtn.isVisible());
      const usable = shown && (await editBtn.isEnabled());
      expect.soft(usable, 'nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa').toBe(false);
      if (usable) await editBtn.click(); // như người dùng: nhấn nút vẫn bấm được
      else if (shown) await editBtn.locator("..").hover(); // nút bị vô hiệu hóa: rê chuột để xem thông báo
      await expectMessage(page, MSG.onlyNotEffective);
      await expect(editDialog(page), "không mở màn hình chỉnh sửa").toBeHidden();
      expect(await snapshot(no), "HĐ không đổi").toEqual(before);
    });
  }

  // ------------------------------------------------------------------ một trường sai
  type Bad = [string, string, Partial<Details> & { contract?: string }, string];
  const invalid: Bad[] = [
    ["TC_UC1.27_04", "Số HĐ bị xóa trắng", { contractNo: "" }, MSG.noEmpty],
    ["TC_UC1.27_05", "Số HĐ có chữ thường, khoảng trắng, ký tự đặc biệt", { contractNo: "hđ 2026#130" }, MSG.noChars],
    ["TC_UC1.27_06", "Ngày ký bị xóa trắng", { signedOn: "" }, MSG.signedEmpty],
    ["TC_UC1.27_07", "Ngày ký không có thật", { signedOn: "31/09/2026" }, MSG.signedInvalid],
    ["TC_UC1.27_08", "Ngày ký sau hôm nay (max+)", { signedOn: "10/10/2026" }, MSG.signedFuture],
    ["TC_UC1.27_09", "Ngày hiệu lực bị xóa trắng", { effectiveFrom: "" }, MSG.effEmpty],
    ["TC_UC1.27_10", "Ngày hiệu lực không có thật", { effectiveFrom: "31/11/2026" }, MSG.effInvalid],
    ["TC_UC1.27_11", "Ngày hết hạn bị xóa trắng", { effectiveTo: "" }, MSG.toEmpty],
    ["TC_UC1.27_12", "Ngày hết hạn không có thật", { effectiveTo: "30/02/2028" }, MSG.toInvalid],
    ["TC_UC1.27_14", "Thay tệp không phải PDF", { file: "HD_2026_130.docx" }, MSG.pdf],
    ["TC_UC1.27_15", "HĐ đến Ngày hiệu lực trong lúc đang sửa (min-)", { contract: "HĐ-2026-134", contractNo: undefined, signedOn: undefined, effectiveFrom: undefined, effectiveTo: undefined, content: "Sửa đổi mô tả công việc" }, MSG.onlyNotEffective],
    ["TC_UC1.27_16", "Ngày hiệu lực mới là hôm nay (RB4 min-)", { effectiveFrom: "09/10/2026" }, MSG.effAfterToday],
    ["TC_UC1.27_17", "Ngày hết hạn trước Ngày hiệu lực", { effectiveTo: "20/10/2025" }, MSG.period],
    ["TC_UC1.27_18", "Thời hạn thiếu 1 ngày so với 12 tháng (min-)", { effectiveTo: "18/10/2027" }, MSG.period],
    ["TC_UC1.27_19", "Thời hạn thừa 1 ngày so với 36 tháng (max+)", { effectiveTo: "20/10/2029" }, MSG.period],
    ["TC_UC1.27_20", "Ngày hiệu lực trùng ngày hết hạn HĐ trước (RB5 min-)", { contract: "HĐ-2026-045", contractNo: undefined, signedOn: undefined, effectiveFrom: "31/10/2026", effectiveTo: undefined, content: undefined }, MSG.period],
    ["TC_UC1.27_21", "Số HĐ trùng HĐ khác", { contractNo: "HĐ-2026-101" }, MSG.exists],
    ["TC_UC1.27_40", "Ngày hiệu lực sai định dạng", { effectiveFrom: "2026-10-20" }, MSG.effInvalid],
    ["TC_UC1.27_42", "Ngày hiệu lực mới ở quá khứ", { effectiveFrom: "01/10/2026" }, MSG.effAfterToday],
  ];
  for (const [id, title, change, message] of invalid) {
    test(`${id} – ${title}`, async ({ page }) => {
      const no = change.contract ?? "HĐ-2026-130";
      const before = await snapshot(no);
      const prev = await snapshot("HĐ-2024-030");
      await openEdit(page, no);
      await expect(editForm(page)).toBeVisible();
      await fillDetails(page, editForm(page), { ...STD, ...change });
      await editDialog(page).getByRole("button", { name: "Lưu", exact: true }).click();
      await expectMessage(page, message);
      if (id !== "TC_UC1.27_15") await expect(editForm(page), "quay lại màn hình chỉnh sửa, giữ dữ liệu").toBeVisible();
      expect(await snapshot(no), id === "TC_UC1.27_14" ? "HĐ giữ tệp cũ" : "HĐ không đổi").toEqual(before);
      if (no === "HĐ-2026-045") expect(await snapshot("HĐ-2024-030"), "HĐ-2024-030 không đổi").toEqual(prev);
    });
  }

  test("TC_UC1.27_13 – Đơn vị công tác bị xóa trắng", async ({ page }) => {
    const before = await snapshot("HĐ-2026-130");
    await openEdit(page, "HĐ-2026-130");
    await fillDetails(page, editForm(page), STD);
    // Bước "xóa trắng" Đơn vị công tác: danh sách phải có lựa chọn trống
    await editForm(page).getByRole("combobox", { name: /^Đơn vị công tác theo hợp đồng/ }).click();
    const options = await page.getByRole("option").allInnerTexts();
    const blank = page.getByRole("option", { name: /^(|—.*|Chọn đơn vị công tác)$/ });
    expect(await blank.count(), `không xóa trắng được Đơn vị công tác (các lựa chọn: ${options.join("; ")})`).toBeGreaterThan(0);
    await blank.first().click();
    await editDialog(page).getByRole("button", { name: "Lưu", exact: true }).click();
    await expectMessage(page, MSG.unit);
    expect(await snapshot("HĐ-2026-130")).toEqual(before);
  });

  test("TC_UC1.27_37 – Dời ngày hiệu lực về sau ngày chấm dứt nhưng trước ngày hết hạn ban đầu", async ({ page }) => {
    const no = "HĐ-2026-046";
    const priorNo = "HĐ-2024-031";
    const d = { effectiveFrom: "12/10/2026", effectiveTo: "11/10/2028" };
    await setupStaff(OWNER[no]!, "Nhân sự kiểm thử 12737", "not_effective", [
      { no: priorNo, from: "01/11/2024", to: "31/10/2026", status: "expired", terminated: "07/10/2026" },
      { no, signed: "01/10/2026", from: "01/11/2026", to: "31/10/2028", status: "not_effective" },
    ]);
    const prior = await contractRow(priorNo);
    const before = await contractRow(no);
    const history = await auditCount(before.id);
    expect([prior.terminated_on, prior.effective_to], "phân biệt hai mốc kết thúc").toEqual([sdIso("07/10/2026"), sdIso("31/10/2026")]);
    expect(prior.terminated_on < sdIso(d.effectiveFrom) && sdIso(d.effectiveFrom) < prior.effective_to).toBe(true);

    await openEdit(page, no);
    await fillDetails(page, editForm(page), d);
    await editDialog(page).getByRole("button", { name: "Lưu", exact: true }).click();
    await expectMessageSoft(page, MSG.success);
    await expect(editDialog(page)).toBeHidden();

    const after = await contractRow(no);
    expect(after, "HĐ vẫn tồn tại sau khi lưu").not.toBeNull();
    // Nội dung không nhập được biểu diễn bằng null trong fixture và chuỗi rỗng trên biểu mẫu.
    expect({ ...after, content_html: after.content_html ?? "" }, "ngày được cập nhật, các trường khác giữ nguyên giá trị nghiệp vụ").toEqual({
      ...before, content_html: before.content_html ?? "", effective_from: sdIso(d.effectiveFrom), effective_to: sdIso(d.effectiveTo),
    });
    expect(await auditCount(before.id), "lịch sử thay đổi thêm 1 dòng").toBe(history + 1);
    expect(await contractRow(priorNo), "HĐ đã chấm dứt giữ nguyên").toEqual(prior);
  });

  // ------------------------------------------------------------------ sửa thành công
  type Ok = [string, string, Partial<Details> & { contract?: string }];
  const ok: Ok[] = [
    ["TC_UC1.27_22", "Sửa thành công – giá trị danh nghĩa", {}],
    ["TC_UC1.27_23", "HĐ có Ngày hiệu lực hiện có là ngày mai (X1 min)", { contract: "HĐ-2026-132", contractNo: "HĐ-2026-132A" }],
    ["TC_UC1.27_24", "HĐ có Ngày hiệu lực hiện có sau hôm nay 2 ngày (X1 min+)", { contract: "HĐ-2026-133", contractNo: "HĐ-2026-133A" }],
    ["TC_UC1.27_25", "Giữ nguyên Số HĐ cũ", { contractNo: "HĐ-2026-130" }],
    ["TC_UC1.27_26", "Ngày ký hôm qua (max-)", { signedOn: "08/10/2026" }],
    ["TC_UC1.27_27", "Ngày ký hôm nay (max)", { signedOn: "09/10/2026" }],
    ["TC_UC1.27_28", "Ngày hiệu lực mới là ngày mai (RB4 min)", { effectiveFrom: "10/10/2026", effectiveTo: "09/10/2028" }],
    ["TC_UC1.27_29", "Ngày hiệu lực mới sau hôm nay 2 ngày (RB4 min+)", { effectiveFrom: "11/10/2026", effectiveTo: "10/10/2028" }],
    ["TC_UC1.27_30", "Ngày hiệu lực ngay sau HĐ trước (RB5 min)", { contract: "HĐ-2026-045", contractNo: undefined, signedOn: undefined, effectiveFrom: "01/11/2026", effectiveTo: "31/10/2028" }],
    ["TC_UC1.27_31", "Ngày hiệu lực sau HĐ trước 2 ngày (RB5 min+)", { contract: "HĐ-2026-045", contractNo: undefined, signedOn: undefined, effectiveFrom: "02/11/2026", effectiveTo: "01/11/2028" }],
    ["TC_UC1.27_32", "Thời hạn đúng 12 tháng (min)", { effectiveTo: "19/10/2027" }],
    ["TC_UC1.27_33", "Thời hạn 12 tháng + 1 ngày (min+)", { effectiveTo: "20/10/2027" }],
    ["TC_UC1.27_34", "Thời hạn 36 tháng − 1 ngày (max-)", { effectiveTo: "18/10/2029" }],
    ["TC_UC1.27_35", "Thời hạn đúng 36 tháng (max)", { effectiveTo: "19/10/2029" }],
    ["TC_UC1.27_36", "Xóa Nội dung, thay tệp PDF mới", { content: "", file: "HD_2026_130_ky_lai.pdf" }],
  ];
  for (const [id, title, change] of ok) {
    test(`${id} – ${title}`, async ({ page }) => {
      const no = change.contract ?? "HĐ-2026-130";
      const d = { ...STD, ...change };
      const before = await contractRow(no);
      const prev = await snapshot("HĐ-2024-030");
      const history = await auditCount(before.id);
      await openEdit(page, no);
      await expect(editForm(page)).toBeVisible();
      await fillDetails(page, editForm(page), d);
      await editDialog(page).getByRole("button", { name: "Lưu", exact: true }).click();
      await expectMessage(page, MSG.success);
      await expect(editDialog(page)).toBeHidden();

      const newNo = d.contractNo ?? no;
      const row = await contractRow(newNo);
      expect(row, `HĐ hiện Số ${newNo}`).not.toBeNull();
      expect(row.id).toBe(before.id);
      if (d.signedOn) expect(row.signed_on).toBe(sdIso(d.signedOn));
      expect([row.effective_from, row.effective_to], "thời hạn mới").toEqual([sdIso(d.effectiveFrom!), sdIso(d.effectiveTo!)]);
      expect(row.content_html || "", "nội dung mới").toBe(d.content);
      expect(row.file_name, "tệp đính kèm").toBe(d.file ?? before.file_name);
      expect(row.status, 'vẫn "Chưa có hiệu lực"').toBe("not_effective");
      if (no === "HĐ-2026-045") expect(await snapshot("HĐ-2024-030"), "HĐ-2024-030 không đổi").toEqual(prev);
      expect.soft(await auditCount(before.id), "lịch sử thay đổi thêm 1 dòng").toBe(history + 1);
    });
  }

  test("TC_UC1.27_38 – HĐ vừa tự chuyển sang \"Còn hiệu lực\" khi đến Ngày hiệu lực (T4)", async ({ page }) => {
    // Bước 1: "đặt ngày hệ thống 10/10/2026" – không đổi được đồng hồ máy chủ khi đang chạy: lùi các mốc ngày của
    // HĐ-2026-132 1 ngày (tương đương đồng hồ tiến 1 ngày) rồi chạy job cập nhật trạng thái HĐ của hệ thống (UC 1.34).
    test.info().annotations.push({ type: "Ghi chú", description: "Bước 1: lùi mốc ngày HĐ-2026-132 1 ngày + POST /api/jobs/contract-status/run" });
    const no = "HĐ-2026-132";
    await sql("update employment_contracts set signed_on = signed_on - 1, effective_from = effective_from - 1, effective_to = effective_to - 1 where contract_no = $1", [no]);
    expect((await page.request.post(`${API}/api/jobs/contract-status/run`)).ok(), "chạy job trạng thái HĐ").toBeTruthy();
    expect((await contractRow(no)).status, 'Bước 1: HĐ-2026-132 chuyển "Còn hiệu lực" (T4)').toBe("valid");
    // Bước 2: như TC_UC1.27_01
    const before = await snapshot(no);
    await openContracts(page, OWNER[no]!);
    const editBtn = contractRowUi(page, no).locator("button:has(svg.lucide-pencil)");
    const shown = (await editBtn.count()) > 0 && (await editBtn.isVisible());
    const usable = shown && (await editBtn.isEnabled());
    expect.soft(usable, 'nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa').toBe(false);
    if (usable) await editBtn.click();
    else if (shown) await editBtn.locator("..").hover();
    await expectMessage(page, MSG.onlyNotEffective);
    await expect(editDialog(page), "không mở màn hình chỉnh sửa").toBeHidden();
    expect(await snapshot(no), "HĐ không đổi").toEqual(before);
  });

  test("TC_UC1.27_39 – Hai trường cùng sai: Số HĐ sai ký tự và Ngày ký trống", async ({ page }) => {
    const no = "HĐ-2026-130";
    const before = await snapshot(no);
    await openEdit(page, no);
    await expect(editForm(page)).toBeVisible();
    await fillDetails(page, editForm(page), { ...STD, contractNo: "hđ-2026-130", signedOn: "" });
    await editDialog(page).getByRole("button", { name: "Lưu", exact: true }).click();
    // Bước 3: chỉ báo trường sai đầu tiên, giữ dữ liệu đã nhập
    await expectMessage(page, MSG.noChars);
    await expect(page.getByText(MSG.signedEmpty), "chưa báo lỗi Ngày ký").toHaveCount(0);
    await expect(editForm(page).locator('textarea[name="contentHtml"]'), "giữ dữ liệu đã nhập").toHaveValue(STD.content!);
    // Bước 4: sửa Số HĐ, giữ Ngày ký trống
    await editForm(page).locator('input[name="contractNo"]').fill("HĐ-2026-130A");
    await editDialog(page).getByRole("button", { name: "Lưu", exact: true }).click();
    await expectMessage(page, MSG.signedEmpty);
    expect(await snapshot(no), "HĐ không đổi").toEqual(before);
  });

  test("TC_UC1.27_41 – HĐ bị xóa trong lúc đang sửa", async ({ page }) => {
    const before = await contractRow("HĐ-2026-130");
    const history = await auditCount(before.id);
    await openEdit(page, "HĐ-2026-130");
    await expect(editForm(page)).toBeVisible();
    await fillDetails(page, editForm(page), STD);
    await sql("delete from employment_contracts where contract_no = 'HĐ-2026-130'"); // phiên khác xóa HĐ
    await editDialog(page).getByRole("button", { name: "Lưu", exact: true }).click();
    await expectMessage(page, "Không tìm thấy hợp đồng");
    expect(await contractRow("HĐ-2026-130"), "không tạo lại HĐ").toBeNull();
    expect(await contractRow(STD.contractNo!), "không tạo HĐ mới").toBeNull();
    expect(await auditCount(before.id), "không ghi lịch sử thay đổi").toBe(history);
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.27_01 | Không đạt | 3.0 | nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa (Expected: false; Received: true) |
| TC_UC1.27_02 | Không đạt | 3.1 | nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa (Expected: false; Received: true) |
| TC_UC1.27_03 | Không đạt | 3.2 | nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa (Expected: false; Received: true) |
| TC_UC1.27_04 | Đạt | 4.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_05 | Không đạt | 11.5 | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Cập nhật hợp đồng thành công" |
| TC_UC1.27_06 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_07 | Không đạt | 12.1 | Không thấy thông báo "Ngày ký không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.27_08 | Đạt | 5.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_09 | Không đạt | 11.6 | Không thấy thông báo "Ngày hiệu lực không được để trống". Hệ thống hiển thị: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.27_10 | Không đạt | 12.3 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.27_11 | Không đạt | 11.8 | Không thấy thông báo "Ngày hết hạn không được để trống". Hệ thống hiển thị: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.27_12 | Không đạt | 12.0 | Không thấy thông báo "Ngày hết hạn không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.27_13 | Không đạt | 5.7 | không xóa trắng được Đơn vị công tác (các lựa chọn: Ban Giám hiệu; Hội đồng trường; Khoa Công nghệ thông tin; Bộ môn Công nghệ Phần mềm; Bộ môn Hệ thống Thông tin; Bộ môn Khoa học Máy tính; Bộ môn Mạng Máy tính; Khoa Công trình; Bộ môn Công trình Thủy nông; Bộ môn Vật liệu Xây dựng; Bộ môn Xây dựng Dân dụng; Khoa Cơ bản; Khoa Cơ khí; Bộ môn Kỹ thuật cơ khí; Bộ môn Ô tô; Khoa Kinh tế và Quản lý; Khoa Kỹ thuật Tài nguyên nước; Khoa Lý luận chính trị; Khoa Môi trường; Bộ môn Kỹ thuật môi trường; Bộ môn Quản lý môi trường; Khoa Ngoại ngữ; Khoa Điện - Điện tử; Phòng Công tác Sinh viên; Phòng Cơ sở Vật chất; Phòng Hợp tác Quốc tế; Phòng Khoa học Công nghệ; Phòng Kế hoạch - Tài chính; Phòng Thanh tra - Pháp chế; Phòng Tổ chức - Hành chính; Phòng Đào tạo Đại học; Trung tâm CNTT và Truyền thông; Trung tâm Thông tin - Thư viện; Trung tâm Đào tạo và HTQT; Trường Đại học Thủy Lợi; Khoa CNTT; Bộ môn Tin học; Bộ môn Tin học ứng dụng; Khoa Kinh tế; Khoa Kỹ thuật Tài nguyên nước; Khoa Kỹ thuật tài nguyên nước; Phòng Hành chính; Phòng Quản trị; Phòng Thiết bị; Phòng thí nghiệm Phần mềm; Phòng Đào tạo; Trung tâm Tin học; Viện Kỹ thuật biển; Bộ môn Công trình biển; Viện Thủy điện và Năng lượng tái tạo; Phòng thí nghiệm Thủy lực; Đơn vị mới) (Expected: > 0; Received:   0) |
| TC_UC1.27_14 | Không đạt | 12.6 | Không thấy thông báo "Chỉ chấp nhận tệp PDF". Hệ thống hiển thị: "Loại file không được hỗ trợ. Chỉ chấp nhận PDF, Excel, JPEG, PNG"; "Tải PDF thất bại"; "Cập nhật hợp đồng thành công" |
| TC_UC1.27_15 | Đạt | 4.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_16 | Đạt | 5.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_17 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_18 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_19 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_20 | Đạt | 4.1 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_21 | Đạt | 5.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_22 | Đạt | 4.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_23 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_24 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_25 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_26 | Đạt | 4.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_27 | Đạt | 4.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_28 | Đạt | 4.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_29 | Đạt | 4.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_30 | Đạt | 4.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_31 | Đạt | 4.1 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_32 | Đạt | 4.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_33 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_34 | Đạt | 4.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_35 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_36 | Đạt | 5.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_37 | Đạt | 5.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_38 | Không đạt | 3.2 | nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa (Expected: false; Received: true) *Ghi chú:* Bước 1: lùi mốc ngày HĐ-2026-132 1 ngày + POST /api/jobs/contract-status/run |
| TC_UC1.27_39 | Không đạt | 11.9 | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Ngày ký không được để trống" |
| TC_UC1.27_40 | Không đạt | 11.6 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Ngày không hợp lệ"; "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.27_41 | Đạt | 5.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_42 | Đạt | 5.7 | Đạt các kiểm tra trong kịch bản. |

**d) Các ca không đạt – đối chiếu mong đợi và thực tế** (14 ca)

| Mã ca | Kết quả mong đợi (bảng hộp đen) | Kết quả thực tế (hệ thống) |
| :--- | :--- | :--- |
| TC_UC1.27_01 | Nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa; báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."; HĐ không đổi. | nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa (Expected: false; Received: true) |
| TC_UC1.27_02 | Như TC_UC1.27_01. | nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa (Expected: false; Received: true) |
| TC_UC1.27_03 | Như TC_UC1.27_01. | nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa (Expected: false; Received: true) |
| TC_UC1.27_05 | Báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /"; HĐ không đổi. | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Cập nhật hợp đồng thành công" |
| TC_UC1.27_07 | Báo "Ngày ký không hợp lệ"; HĐ không đổi. | Không thấy thông báo "Ngày ký không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.27_09 | Báo "Ngày hiệu lực không được để trống"; HĐ không đổi. | Không thấy thông báo "Ngày hiệu lực không được để trống". Hệ thống hiển thị: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.27_10 | Báo "Ngày hiệu lực không hợp lệ"; HĐ không đổi. | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.27_11 | Báo "Ngày hết hạn không được để trống"; HĐ không đổi. | Không thấy thông báo "Ngày hết hạn không được để trống". Hệ thống hiển thị: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.27_12 | Báo "Ngày hết hạn không hợp lệ"; HĐ không đổi. | Không thấy thông báo "Ngày hết hạn không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.27_13 | Báo "Vui lòng chọn đơn vị công tác"; HĐ không đổi. | không xóa trắng được Đơn vị công tác (các lựa chọn: Ban Giám hiệu; Hội đồng trường; Khoa Công nghệ thông tin; Bộ môn Công nghệ Phần mềm; Bộ môn Hệ thống Thông tin; Bộ môn Khoa học Máy tính; Bộ môn Mạng Máy tính; Khoa Công trình; Bộ môn Công trình Thủy nông; Bộ môn Vật liệu Xây dựng; Bộ môn Xây dựng Dân dụng; Khoa Cơ bản; Khoa Cơ khí; Bộ môn Kỹ thuật cơ khí; Bộ môn Ô tô; Khoa Kinh tế và Quản lý; Khoa Kỹ thuật Tài nguyên nước; Khoa Lý luận chính trị; Khoa Môi trường; Bộ môn Kỹ thuật môi trường; Bộ môn Quản lý môi trường; Khoa Ngoại ngữ; Khoa Điện - Điện tử; Phòng Công tác Sinh viên; Phòng Cơ sở Vật chất; Phòng Hợp tác Quốc tế; Phòng Khoa học Công nghệ; Phòng Kế hoạch - Tài chính; Phòng Thanh tra - Pháp chế; Phòng Tổ chức - Hành chính; Phòng Đào tạo Đại học; Trung tâm CNTT và Truyền thông; Trung tâm Thông tin - Thư viện; Trung tâm Đào tạo và HTQT; Trường Đại học Thủy Lợi; Khoa CNTT; Bộ môn Tin học; Bộ môn Tin học ứng dụng; Khoa Kinh tế; Khoa Kỹ thuật Tài nguyên nước; Khoa Kỹ thuật tài nguyên nước; Phòng Hành chính; Phòng Quản trị; Phòng Thiết bị; Phòng thí nghiệm Phần mềm; Phòng Đào tạo; Trung tâm Tin học; Viện Kỹ thuật biển; Bộ môn Công trình biển; Viện Thủy điện và Năng lượng tái tạo; Phòng thí nghiệm Thủy lực; Đơn vị mới) (Expected: > 0; Received:   0) |
| TC_UC1.27_14 | Báo "Chỉ chấp nhận tệp PDF"; HĐ giữ tệp cũ. | Không thấy thông báo "Chỉ chấp nhận tệp PDF". Hệ thống hiển thị: "Loại file không được hỗ trợ. Chỉ chấp nhận PDF, Excel, JPEG, PNG"; "Tải PDF thất bại"; "Cập nhật hợp đồng thành công" |
| TC_UC1.27_38 | Bước 1: `HĐ-2026-132` chuyển "Còn hiệu lực" (T4). Bước 2: như TC_UC1.27_01. | nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa (Expected: false; Received: true) |
| TC_UC1.27_39 | Bước 3: chỉ báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /" (trường sai đầu tiên), giữ dữ liệu đã nhập. Bước 4: báo "Ngày ký không được để trống". HĐ không đổi. | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Ngày ký không được để trống" |
| TC_UC1.27_40 | Như TC_UC1.27_10. | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Ngày không hợp lệ"; "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✘  139 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_01 – Mở HĐ "Còn hiệu lực" (3.0s)
  ✘  140 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_02 – Mở HĐ "Chờ gia hạn" (3.1s)
  ✘  141 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_03 – Mở HĐ "Hết hiệu lực" (3.2s)
  ✓  142 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_04 – Số HĐ bị xóa trắng (4.5s)
  ✘  143 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_05 – Số HĐ có chữ thường, khoảng trắng, ký tự đặc biệt (11.5s)
  ✓  144 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_06 – Ngày ký bị xóa trắng (4.8s)
  ✘  145 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_07 – Ngày ký không có thật (12.1s)
  ✓  146 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_08 – Ngày ký sau hôm nay (max+) (5.4s)
  ✘  147 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_09 – Ngày hiệu lực bị xóa trắng (11.6s)
  ✘  148 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_10 – Ngày hiệu lực không có thật (12.3s)
  ✘  149 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_11 – Ngày hết hạn bị xóa trắng (11.8s)
  ✘  150 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_12 – Ngày hết hạn không có thật (12.0s)
  ✘  151 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_14 – Thay tệp không phải PDF (12.6s)
  ✓  152 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_15 – HĐ đến Ngày hiệu lực trong lúc đang sửa (min-) (4.0s)
  ✓  153 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_16 – Ngày hiệu lực mới là hôm nay (RB4 min-) (5.3s)
  ✓  154 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_17 – Ngày hết hạn trước Ngày hiệu lực (4.7s)
  ✓  155 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_18 – Thời hạn thiếu 1 ngày so với 12 tháng (min-) (4.7s)
  ✓  156 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_19 – Thời hạn thừa 1 ngày so với 36 tháng (max+) (4.8s)
  ✓  157 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_20 – Ngày hiệu lực trùng ngày hết hạn HĐ trước (RB5 min-) (4.1s)
  ✓  158 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_21 – Số HĐ trùng HĐ khác (5.2s)
  ✘  159 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_40 – Ngày hiệu lực sai định dạng (11.6s)
  ✓  160 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_42 – Ngày hiệu lực mới ở quá khứ (5.7s)
  ✘  161 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_13 – Đơn vị công tác bị xóa trắng (5.7s)
  ✓  162 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_37 – Dời ngày hiệu lực về sau ngày chấm dứt nhưng trước ngày hết hạn ban đầu (5.3s)
  ✓  163 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_22 – Sửa thành công – giá trị danh nghĩa (4.9s)
  ✓  164 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_23 – HĐ có Ngày hiệu lực hiện có là ngày mai (X1 min) (4.8s)
  ✓  165 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_24 – HĐ có Ngày hiệu lực hiện có sau hôm nay 2 ngày (X1 min+) (4.8s)
  ✓  166 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_25 – Giữ nguyên Số HĐ cũ (4.7s)
  ✓  167 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_26 – Ngày ký hôm qua (max-) (4.4s)
  ✓  168 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_27 – Ngày ký hôm nay (max) (4.9s)
  ✓  169 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_28 – Ngày hiệu lực mới là ngày mai (RB4 min) (4.5s)
  ✓  170 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_29 – Ngày hiệu lực mới sau hôm nay 2 ngày (RB4 min+) (4.4s)
  ✓  171 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_30 – Ngày hiệu lực ngay sau HĐ trước (RB5 min) (4.2s)
  ✓  172 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_31 – Ngày hiệu lực sau HĐ trước 2 ngày (RB5 min+) (4.1s)
  ✓  173 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_32 – Thời hạn đúng 12 tháng (min) (4.6s)
  ✓  174 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_33 – Thời hạn 12 tháng + 1 ngày (min+) (4.7s)
  ✓  175 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_34 – Thời hạn 36 tháng − 1 ngày (max-) (4.6s)
  ✓  176 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_35 – Thời hạn đúng 36 tháng (max) (4.8s)
  ✓  177 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_36 – Xóa Nội dung, thay tệp PDF mới (5.5s)
  ✘  178 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_38 – HĐ vừa tự chuyển sang "Còn hiệu lực" khi đến Ngày hiệu lực (T4) (3.2s)
  ✘  179 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_39 – Hai trường cùng sai: Số HĐ sai ký tự và Ngày ký trống (11.9s)
  ✓  180 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_41 – HĐ bị xóa trong lúc đang sửa (5.0s)
```

**Nhận xét – lỗi phát hiện**

- **TC_UC1.27_01 – 03:** với HĐ "Còn hiệu lực", "Chờ gia hạn", "Hết hiệu lực", nút "Sửa hợp đồng" (biểu tượng bút) vẫn hiện và bấm được – đặc tả yêu cầu nút bị ẩn / vô hiệu hóa; khi bấm hệ thống báo đúng "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." và HĐ không đổi.
- **Không kiểm tra loại ký tự Số HĐ** (TC_UC1.27_05: hợp đồng bị sửa thành `hđ 2026#130`).
- **Ngày bị xóa trắng** (TC_UC1.27_09, 11) cho thông báo chung "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"; ngày không có thật bị trình duyệt chặn (TC_UC1.27_07, 10, 12).
- **TC_UC1.27_13:** ô Đơn vị công tác không có lựa chọn trống – không xóa trắng được.
- **TC_UC1.27_14:** tệp `.docx` bị từ chối khi tải lên nhưng các thay đổi khác vẫn được lưu ("HĐ giữ tệp cũ" đúng, nhưng HĐ đã bị sửa).
- **TC_UC1.27_21:** trong lần chạy toàn bộ, yêu cầu tải tệp lên bị ngắt kết nối (`ECONNRESET`, lỗi môi trường – máy chủ không khởi động lại, không ghi lỗi); chạy lại riêng ca này thì đạt. Kết quả ghi trong bảng là lần chạy lại.
- Các ca thành công (TC_UC1.27_22 – 36), kể cả kiểm tra lại "chưa có hiệu lực" khi lưu (TC_15), "Ngày hiệu lực phải sau ngày hiện tại" (TC_16), RB5 với HĐ trước (TC_20, 30, 31), đều đạt.
- **Ca bổ sung (TC_UC1.27_38–42):** TC_38 mô phỏng "đổi ngày hệ thống" bằng cách lùi các mốc ngày của HĐ-2026-132 1 ngày rồi chạy job trạng thái HĐ của hệ thống: HĐ chuyển "Còn hiệu lực" (T4) đúng và bị chặn sửa với đúng thông báo, nhưng nút "Sửa hợp đồng" vẫn bấm được. TC_39: hệ thống báo lỗi Ngày ký trước lỗi Số HĐ (không theo thứ tự trường). TC_40 báo thông báo chung. Đạt: HĐ bị xóa trong lúc sửa báo "Không tìm thấy hợp đồng", Ngày hiệu lực ở quá khứ bị chặn.

### Chấm dứt hợp đồng lao động trước hạn (UC 1.28)

#### Đặc tả chức năng

**a) Mục đích và phạm vi**

- *Mục đích:* kết thúc sớm một hợp đồng lao động (HĐ) đang còn hiệu lực (nhân sự xin nghỉ, hai bên thỏa thuận…), lưu ngày và lý do chấm dứt làm căn cứ cho việc ký HĐ mới (Ngày chấm dứt trở thành "Ngày kết thúc HĐ cũ" ở UC 1.25) và cho việc đánh dấu thôi việc (UC 1.33).
- *Người dùng:* Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần chấm dứt **một** HĐ "Còn hiệu lực"; HĐ không bị xóa mà chuyển sang "Hết hiệu lực". Các HĐ khác của nhân sự giữ nguyên. Nhân sự kiêm nhiệm có thể có đồng thời hai HĐ đang áp dụng ở hai đơn vị công tác *(giả định, suy từ bước 10 của Use Case "nếu đây là hợp đồng còn hiệu lực duy nhất")*. HĐ "Chờ gia hạn" (còn ≤ 30 ngày) không chấm dứt trước hạn được, như đặc tả gốc.
- *Cách dùng:* mở chi tiết HĐ (UC 4.26) → nhấn "Chấm dứt trước hạn" → nhập Ngày chấm dứt, Lý do → nhấn "Xác nhận" trên biểu mẫu → chọn "Xác nhận" hoặc "Hủy" ở hộp thoại.

**b) Các trường dữ liệu và ràng buộc của từng trường**

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- |
| X1 | Hợp đồng cần chấm dứt | Chọn trên màn hình chi tiết HĐ (UC 4.26) | Có | (1) Trạng thái "Còn hiệu lực" khi nhấn "Chấm dứt trước hạn".<br>(2) Khi chọn "Xác nhận": HĐ còn tồn tại trong CSDL.<br>(3) Khi chọn "Xác nhận": HĐ **vẫn** "Còn hiệu lực" (RB4). | "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" (A2), không mở biểu mẫu (hoặc từ chối khi xác nhận nếu HĐ đã đổi trạng thái – RB4); HĐ không còn trong CSDL khi xác nhận: "Không tìm thấy hợp đồng" *(giả định, theo mã rút gọn)* |
| X2 | Ngày chấm dứt trước hạn | Ngày `dd/mm/yyyy` | Có | (1) Đúng định dạng `dd/mm/yyyy` và là ngày có thật trên lịch.<br>(2) `Ngày hiệu lực HĐ ≤ Ngày chấm dứt < Ngày hết hạn HĐ` (chấm dứt đúng Ngày hết hạn không còn là "trước hạn"); không ràng buộc với ngày hiện tại. | Trống: "Ngày chấm dứt trước hạn không được để trống" *(giả định)*; không có thật: "Ngày chấm dứt trước hạn không hợp lệ" *(giả định)*; ngoài khoảng: "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" |
| X3 | Lý do chấm dứt | Chuỗi ký tự (không tính khoảng trắng hai đầu) | Có | (1) Có ít nhất một ký tự khác khoảng trắng.<br>(2) Không giới hạn độ dài (đặc tả không nêu). | "Lý do chấm dứt không được để trống" |
| X4 | Xác nhận thao tác | Hộp thoại "Xác nhận" / "Hủy" | Có | (1) Xác nhận hoặc Hủy. | – (Hủy: đóng hộp thoại, A1) |
| X5 | HĐ đang áp dụng khác của nhân sự | Dữ liệu trong CSDL (người dùng không nhập) | – | (1) Có / không có HĐ "Còn hiệu lực" hoặc "Chờ gia hạn" khác (HĐ "Chưa có hiệu lực" chưa áp dụng nên **không** tính – theo mục a của UC 1.25).<br>(2) Quyết định thông báo ở bước 10. | – |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 → biểu mẫu | Khi nhấn "Chấm dứt trước hạn" (bước 3): HĐ không "Còn hiệu lực" thì không mở biểu mẫu, báo A2, use case kết thúc. |
| RB2 | X2, X3 → hộp thoại | Khi nhấn "Xác nhận" trên biểu mẫu, kiểm tra lần lượt X2 (trống, ngày có thật) rồi X3 (trống / chỉ khoảng trắng), báo lỗi ở **trường sai đầu tiên** *(giả định)*; chỉ khi cả hai hợp lệ mới hiện hộp thoại xác nhận. |
| RB3 | X4 | Chọn "Hủy" ở hộp thoại: đóng hộp thoại, không cập nhật (A1). |
| RB4 | X1, X2, X3 ↔ CSDL | Chọn "Xác nhận": hệ thống kiểm tra lại Lý do, HĐ còn tồn tại ("Không tìm thấy hợp đồng" *(giả định, theo mã rút gọn câu 4)*) và HĐ **vẫn** "Còn hiệu lực" (trong lúc biểu mẫu mở, HĐ có thể đã tự chuyển "Chờ gia hạn" hoặc bị chấm dứt ở phiên khác → "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"), rồi kiểm tra X2 nằm trong `[Ngày hiệu lực, Ngày hết hạn)` của HĐ *(giả định: kiểm tra khoảng ngày thực hiện sau khi xác nhận)*; sai thì báo lỗi, không cập nhật. |
| RB5 | Cập nhật | HĐ chuyển "Hết hiệu lực" **ngay khi xác nhận**, kể cả khi Ngày chấm dứt sau hôm nay *(giả định, theo mã rút gọn câu 10 – không có trạng thái "chờ chấm dứt")*; lưu Ngày chấm dứt và Lý do; trạng thái hợp đồng của nhân sự cập nhật theo dữ liệu mới. Ngày chấm dứt thay Ngày hết hạn làm "Ngày kết thúc HĐ cũ" ở UC 1.25. |
| RB6 | X5 → thông báo bước 10 | Sau khi cập nhật, nếu nhân sự không còn HĐ đang áp dụng ("Còn hiệu lực" hoặc "Chờ gia hạn") thì hiện thông báo xem xét UC 1.33 "Đánh dấu thôi việc nhân sự". |

*Đối chiếu với mã rút gọn của báo cáo* (`terminateContract` ở mục Kiểm thử hộp trắng của UC này): hàm mô phỏng xử lý sau xác nhận, gồm kiểm tra Lý do (câu 1), HĐ tồn tại (câu 4), trạng thái (câu 6), khoảng ngày (câu 8), cập nhật (câu 10) và trả `noValidContractLeft` (câu 11, 12). RB1–RB3 không thuộc hàm này. BUG_UC1.28_01 ghi nhận mã rút gọn không từ chối lý do chỉ gồm khoảng trắng; không phải kết luận về backend HRMS.

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| HĐ "Còn hiệu lực", X2, X3 hợp lệ, xác nhận, không còn HĐ đang áp dụng khác | "Chấm dứt hợp đồng trước hạn thành công" *(giả định)*; HĐ hiện "Hết hiệu lực"; thông báo xem xét UC 1.33 | HĐ: "Hết hiệu lực", lưu Ngày chấm dứt, Lý do; trạng thái hợp đồng của nhân sự cập nhật ("Chưa hợp đồng") |
| Như trên nhưng nhân sự còn HĐ đang áp dụng khác | Như trên, **không** có thông báo UC 1.33 | Như trên; HĐ còn lại giữ nguyên |
| HĐ không ở "Còn hiệu lực" | "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" (A2) | Không thay đổi |
| X2 trống / không có thật, X3 trống / chỉ khoảng trắng | Thông báo của trường sai đầu tiên theo thứ tự RB2: "Ngày chấm dứt trước hạn không được để trống" / "Ngày chấm dứt trước hạn không hợp lệ" / "Lý do chấm dứt không được để trống"; không hiện hộp thoại | Không thay đổi |
| Chọn "Hủy" ở hộp thoại | Đóng hộp thoại (A1) | Không thay đổi |
| HĐ bị xóa sau khi mở biểu mẫu | "Không tìm thấy hợp đồng" *(giả định)* | Không thay đổi |
| HĐ đổi trạng thái (không còn "Còn hiệu lực") giữa lúc mở biểu mẫu và lúc xác nhận | "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" | Không thay đổi |
| X2 ngoài `[Ngày hiệu lực, Ngày hết hạn)` | "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Không thay đổi |

#### Kiểm thử hộp đen

*Quy ước ngày:* ngày chạy mẫu là `09/10/2026`. Các mốc gắn với "hôm nay" dịch theo ngày chạy thực tế, giữ nguyên khoảng cách so với hôm nay.

**a) Xét biến X1 – Hợp đồng cần chấm dứt**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| (1) "Còn hiệu lực" khi nhấn "Chấm dứt trước hạn" | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Trạng thái HĐ là tập rời rạc, không có thứ tự (`X1-V1`, `X1-N1..N3`). |
| (2) Còn tồn tại khi xác nhận | **Phân vùng tương đương** | Tách vùng HĐ bị xóa sau khi mở biểu mẫu `X1-N4` (nhánh "không tìm thấy HĐ" của mã rút gọn câu 4). |
| (3) Vẫn "Còn hiệu lực" khi xác nhận | **Đoán lỗi theo kinh nghiệm** + **Sơ đồ chuyển trạng thái** | Thêm HĐ "Còn hiệu lực" lúc mở nhưng tự chuyển "Chờ gia hạn" (T5) lúc xác nhận để kiểm tra RB4. |

*Phân vùng tương đương:* Nhặt **(1) Trạng thái khi mở** và **(2) Còn tồn tại khi xác nhận**:
- Từ *(1)* → tách 3 vùng lỗi theo trạng thái: "Chưa có hiệu lực" `X1-N1`, "Chờ gia hạn" `X1-N2`, "Hết hiệu lực" `X1-N3`; từ *(2)* → tách `X1-N4`. Ràng buộc *(3)* dùng lại vùng `X1-N2` nhưng xét **lúc xác nhận** (giá trị `HĐ-2025-125`).
- HĐ "Còn hiệu lực" gộp thành **1 vùng hợp lệ `X1-V1`**. Tổng cộng có **5 vùng không chồng chéo**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1), (2), (3) | X1-V1 | HĐ "Còn hiệu lực" | Có | `HĐ-2025-120` | Mở biểu mẫu chấm dứt |
| (1) Trạng thái | X1-N1 | HĐ "Chưa có hiệu lực" | Không | `HĐ-2026-123` | A2 |
| (1), (3) Trạng thái | X1-N2 | HĐ "Chờ gia hạn" (lúc mở, hoặc chuyển sang lúc xác nhận) | Không | `HĐ-2024-030`; `HĐ-2025-125` chuyển T5 lúc xác nhận *(kinh nghiệm)* | A2 |
| (1) Trạng thái | X1-N3 | HĐ "Hết hiệu lực" | Không | `HĐ-2022-011` | A2 |
| (2) Còn tồn tại | X1-N4 | HĐ không còn trong CSDL khi xác nhận (bị xóa sau khi mở biểu mẫu) | Không | `HĐ-2025-120` bị xóa | "Không tìm thấy hợp đồng" |

*Giá trị biên:* không áp dụng (trạng thái HĐ là tập không có thứ tự).

*Bảng quyết định của biến X1:* Từ **5 vùng tương đương** theo thứ tự `RB1 → RB4` rút ra **3 điều kiện**:
- **C1 ("Còn hiệu lực" khi mở):** từ *(1)* và `X1-N1..N3` → `A1`.
- **C2 (Khi xác nhận, HĐ còn tồn tại):** từ *(2)* và `X1-N4` → `A2`.
- **C3 (Khi xác nhận, HĐ vẫn "Còn hiệu lực"):** từ *(3)* và `HĐ-2025-125` → `A3` (thỏa cả ba → `A4`).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| **C1:** "Còn hiệu lực" khi mở | F | T | T | T |
| **C2:** Khi xác nhận, HĐ còn tồn tại | – | F | T | T |
| **C3:** Khi xác nhận, HĐ vẫn "Còn hiệu lực" | – | – | F | T |
| **A1:** Không mở biểu mẫu, "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" | X | | | |
| **A2:** "Không tìm thấy hợp đồng" | | X | | |
| **A3:** Từ chối khi xác nhận, "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" | | | X | |
| **A4:** HĐ được phép chấm dứt | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 4 + 2 + 1 + 1 = 8 = 2³ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X1:* từ 5 vùng và 4 luật → **6 giá trị kiểm thử** (R1: 3 là X1-N1, N2, N3; R2: 1 là X1-N4; R3: 1 là `HĐ-2025-125`; R4: 1 là X1-V1).

**b) Xét biến X2 – Ngày chấm dứt trước hạn**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) định dạng, ngày có thật | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Tách `X2-N1`, `X2-N2`; lấy mỗi kiểu lỗi một giá trị (phân tích theo mẫu `dd/mm/yyyy` và kiểm tra lịch là hai cơ chế khác nhau). |
| (2) `Ngày hiệu lực ≤ X2 < Ngày hết hạn` | **Phân tích giá trị biên** | Khoảng ngày nửa mở có đủ hai cận, dễ lệch `≤`/`<`; lấy đủ 7 điểm `min-..max+`. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và **(1) Định dạng, ngày có thật** (để `(2)` xét ở *Giá trị biên*):
- Từ *Bắt buộc* → `X2-N1`; từ *(1)* → `X2-N2`; ngày có thật gộp thành **1 vùng hợp lệ `X2-V1`**. Tổng cộng có **3 vùng**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X2-V1 | Ngày có thật, đúng định dạng `dd/mm/yyyy` | Có | `30/09/2026` | Hợp lệ (nếu trong khoảng) |
| Bắt buộc (`Có`) | X2-N1 | Để trống | Không | *(trống)* | "Ngày chấm dứt trước hạn không được để trống" |
| (1) Định dạng, có thật | X2-N2 | Sai định dạng hoặc ngày không có thật | Không | `31/09/2026` (không có thật); `2026-09-30` (sai định dạng) | "Ngày chấm dứt trước hạn không hợp lệ" |

*Giá trị biên:*
- *Ràng buộc (2) – `01/10/2025 ≤ X2 < 30/09/2027`* (`HĐ-2025-120` hiệu lực `01/10/2025`, hết hạn `30/09/2027`; khoảng **nửa mở**, bước 1 ngày): phía dưới dấu `≤` nên `min` = Ngày hiệu lực = `01/10/2025`; phía trên dấu `<` nên `max` = Ngày hết hạn − 1 ngày = `29/09/2027`. Từ 01/10/2025 đến 29/09/2027 có 728 ngày nên `nom` = 01/10/2025 + 364 ngày = `30/09/2026`.

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `30/09/2025` | `01/10/2025` | `02/10/2025` | `30/09/2026` | `28/09/2027` | `29/09/2027` | `30/09/2027` (= Ngày hết hạn) |

*Bảng quyết định của biến X2 (kết hợp vùng và biên):* Từ **3 vùng tương đương** và **7 giá trị biên**, rút ra **4 điều kiện** (C3, C4 dùng chung thông báo):
- **C1 (Có nhập):** `X2-N1` → `A1`. **C2 (Đúng định dạng, ngày có thật):** `X2-N2` → `A2`.
- **C3 (`≥ Ngày hiệu lực`):** biên `min-` → `A3`. **C4 (`< Ngày hết hạn`):** biên `max+` → `A3` (thỏa cả bốn → `A4`).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **C1:** Có nhập | F | T | T | T | T |
| **C2:** Đúng định dạng, ngày có thật | – | F | T | T | T |
| **C3:** `≥ Ngày hiệu lực` | – | – | F | T | T |
| **C4:** `< Ngày hết hạn` | – | – | – | F | T |
| **A1:** "Ngày chấm dứt trước hạn không được để trống" | X | | | | |
| **A2:** "Ngày chấm dứt trước hạn không hợp lệ" | | X | | | |
| **A3:** "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | | | X | X | |
| **A4:** Ngày chấm dứt hợp lệ | | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X2:* từ 3 vùng, 7 giá trị biên và 5 luật → **10 giá trị kiểm thử** (R1: 1; R2: 2 là `31/09/2026`, `2026-09-30`; R3: 1 là `min-`; R4: 1 là `max+`; R5: 5 là `min`, `min+`, `nom`, `max-`, `max`).

**c) Xét biến X3 – Lý do chấm dứt**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) | **Phân vùng tương đương** | Tách vùng chuỗi rỗng `X3-N1`. |
| (1) Có ký tự khác khoảng trắng | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Chuỗi chỉ gồm khoảng trắng (`X3-N2`) dễ lọt nếu quên cắt khoảng trắng (BUG_UC1.28_01 của mã rút gọn). |
| (2) Không giới hạn độ dài | *Không áp dụng giá trị biên* | Đặc tả không giới hạn độ dài tối đa; cận dưới "ít nhất 1 ký tự" chính là ranh giới `X3-N1/N2` với `X3-V1`. |

*Phân vùng tương đương:* Nhặt **Bắt buộc (`Có`)** và **(1) Có ký tự khác khoảng trắng** → tách `X3-N1` (rỗng) và `X3-N2` (chỉ khoảng trắng); phần còn lại là **1 vùng hợp lệ `X3-V1`**. Tổng cộng có **3 vùng**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) | X3-V1 | Có ít nhất một ký tự khác khoảng trắng | Có | `Nhân sự xin nghỉ việc theo nguyện vọng` | Hợp lệ |
| Bắt buộc (`Có`) | X3-N1 | Chuỗi rỗng (không có ký tự nào) | Không | *(trống)* | "Lý do chấm dứt không được để trống" |
| (1) Ký tự khác khoảng trắng | X3-N2 | Chỉ gồm khoảng trắng | Không | `"   "` (3 khoảng trắng) *(kinh nghiệm)* | "Lý do chấm dứt không được để trống" |

*Giá trị biên:* không áp dụng.

*Bảng quyết định của biến X3:* Từ **3 vùng tương đương**, rút ra **2 điều kiện**: **C1 (Có ký tự)** từ *Bắt buộc* và `X3-N1`; **C2 (Có ký tự khác khoảng trắng)** từ *(1)* và `X3-N2` (cả hai lỗi chung thông báo `A1`; thỏa cả hai → `A2`).

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Có ký tự | F | T | T |
| **C2:** Có ký tự khác khoảng trắng | – | F | T |
| **A1:** "Lý do chấm dứt không được để trống" | X | X | |
| **A2:** Lý do hợp lệ | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 2 + 1 + 1 = 4 = 2² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X3:* từ 3 vùng và 3 luật → **3 giá trị kiểm thử** (2 không hợp lệ, 1 hợp lệ).

**d) Xét biến X4 – Xác nhận thao tác**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| (1) Xác nhận / Hủy | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Hai lựa chọn rời rạc, đều hợp lệ nhưng cho kết quả khác nhau (cập nhật / không cập nhật). |

*Phân vùng tương đương:* **2 vùng hợp lệ**:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1) | X4-V1 | Chọn "Xác nhận" | Có | Xác nhận | Hệ thống kiểm tra lại (RB4) và cập nhật |
| (1) | X4-V2 | Chọn "Hủy" | Có | Hủy | Đóng hộp thoại, không cập nhật (A1) |

*Giá trị biên:* không áp dụng.

*Bảng quyết định của biến X4:*

| Điều kiện / Hành động | R1 | R2 |
| :--- | :---: | :---: |
| **C1:** Chọn "Xác nhận" | T | F |
| **A1:** Kiểm tra lại và cập nhật | X | |
| **A2:** Đóng hộp thoại, không cập nhật | | X |

*Kiểm tra đầy đủ bảng quyết định:* 1 + 1 = 2 = 2¹ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X4:* từ 2 vùng và 2 luật → **2 giá trị kiểm thử** (đều hợp lệ).

**e) Xét biến X5 – HĐ đang áp dụng khác của nhân sự**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| (1)–(2) Còn / không còn HĐ đang áp dụng khác, quyết định thông báo UC 1.33 | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | RB6 dựa trên **trạng thái** của HĐ còn lại chứ không chỉ "còn HĐ hay không", nên mỗi trạng thái là một vùng; "Chờ gia hạn" (`X5-V3`) và "Chưa có hiệu lực" (`X5-V4`) là hai chỗ dễ đếm sai nhất. |

*Phân vùng tương đương* (theo HĐ còn lại của nhân sự sau khi chấm dứt): Nhặt **(1) HĐ đang áp dụng khác** → **4 vùng hợp lệ** (không phải lỗi):

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1), (2) | X5-V1 | Không còn HĐ nào khác | Có | `HĐ-2025-120` là HĐ duy nhất của CB2026120 | Có thông báo UC 1.33 |
| (1), (2) | X5-V2 | Còn HĐ "Còn hiệu lực" khác | Có | CB2026121: `HĐ-2025-121` và `HĐ-2026-122` | Không thông báo |
| (1), (2) | X5-V3 | Còn HĐ "Chờ gia hạn" khác | Có | CB2026124: `HĐ-2025-124` và `HĐ-2024-129` ("Chờ gia hạn", hết hạn `31/10/2026`) *(kinh nghiệm)* | Không thông báo |
| (1), (2) | X5-V4 | Chỉ còn HĐ "Chưa có hiệu lực" | Có | CB2026126: `HĐ-2025-127` và `HĐ-2026-128` ("Chưa có hiệu lực", từ `01/11/2026`) *(kinh nghiệm)* | Có thông báo UC 1.33 |

*Giá trị biên:* không áp dụng (trạng thái là tập không có thứ tự).

*Bảng quyết định của biến X5:* **C1 (Không còn HĐ đang áp dụng khác):** `T` (`X5-V1`, `X5-V4`) → **A1** hiện thông báo UC 1.33; `F` (`X5-V2`, `X5-V3`) → **A2** không thông báo.

| Điều kiện / Hành động | R1 | R2 |
| :--- | :---: | :---: |
| **C1:** Không còn HĐ đang áp dụng khác | T | F |
| **A1:** Hiện thông báo xem xét UC 1.33 | X | |
| **A2:** Không thông báo | | X |

*Kiểm tra đầy đủ bảng quyết định:* 1 + 1 = 2 = 2¹ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X5:* từ 4 vùng và 2 luật → **4 giá trị kiểm thử** (R1: 2 là X5-V1, V4; R2: 2 là X5-V2, V3).

**f) Sơ đồ chuyển trạng thái của HĐ (dùng chung cho UC 1.25, 1.27, 1.28)**

HĐ là một máy trạng thái hữu hạn; UC 1.25 tạo HĐ, UC 1.27 sửa HĐ, UC 1.28 chấm dứt HĐ, còn một số chuyển do hệ thống tự thực hiện theo ngày. Phần này lập **một lần** cho cả ba UC.
- **Trạng thái:** **S0** (Chưa tồn tại – trạng thái giả trước khi tạo), **S1** Chưa có hiệu lực, **S2** Còn hiệu lực, **S3** Chờ gia hạn, **S4** Hết hiệu lực (gồm hết hạn tự nhiên và bị chấm dứt trước hạn; trạng thái kết thúc).
- **Sự kiện:** **SK1** Thêm mới HĐ với Ngày hiệu lực `> hôm nay` (UC 1.25); **SK2** Thêm mới HĐ với Ngày hiệu lực `≤ hôm nay` (UC 1.25); **SK3** Sửa HĐ, lưu hợp lệ (UC 1.27); **SK4** Đến Ngày hiệu lực (hệ thống); **SK5** Còn `≤ thoiGianChoGiaHan` (30) ngày đến Ngày hết hạn (hệ thống); **SK6** Qua Ngày hết hạn (hệ thống); **SK7** Chấm dứt trước hạn, chọn "Xác nhận" (UC 1.28); **SK8** Chấm dứt trước hạn, chọn "Hủy" ở hộp thoại (UC 1.28).
- *Giả định:* HĐ tạo bằng SK2 có thời hạn ≥ 12 tháng nên thường bắt đầu ở S2; nếu lúc tạo đã còn ≤ 30 ngày thì hệ thống áp dụng SK5 ngay. Chấm dứt (SK7) chuyển S4 ngay khi xác nhận (RB5).

*Sơ đồ chuyển trạng thái (các chuyển hợp lệ):*

```
(S0: Chưa tồn tại) ──SK1 (T1)──▶ [ S1: Chưa có hiệu lực ] ◀──SK3: Sửa (T3)──┐
        │                               │  └──────────────────────────────┘
        │                        SK4: Đến Ngày hiệu lực (T4)
        │                               ▼
        └────────SK2 (T2)───────▶ [ S2: Còn hiệu lực ] ◀──SK8: Hủy (T7)──┐
                                        │  │  └────────────────────────┘
                     SK5: còn ≤ 30 ngày (T5)  └──SK7: Chấm dứt (T6)──┐
                                        ▼                            ▼
                               [ S3: Chờ gia hạn ] ──SK6 (T8)──▶ [ S4: Hết hiệu lực ]
```

*Bảng trạng thái* (hàng = trạng thái hiện tại, cột = sự kiện, ô = trạng thái kế tiếp kèm mã chuyển; `–` = sự kiện không hợp lệ / không xảy ra ở trạng thái đó):

| Trạng thái \ Sự kiện | SK1 | SK2 | SK3 | SK4 | SK5 | SK6 | SK7 | SK8 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **S0** Chưa tồn tại | S1 (T1) | S2 (T2) | – | – | – | – | – | – |
| **S1** Chưa có hiệu lực | – | – | S1 (T3) | S2 (T4) | – | – | – | – |
| **S2** Còn hiệu lực | – | – | – | – | S3 (T5) | – | S4 (T6) | S2 (T7) |
| **S3** Chờ gia hạn | – | – | – | – | – | S4 (T8) | – | – |
| **S4** Hết hiệu lực | – | – | – | – | – | – | – | – |

Bảng có 5 × 8 = 40 ô: 8 ô hợp lệ (T1–T8), 32 ô `–`. SK1, SK2 ở S1–S4 là `–` vì thêm mới luôn tạo một HĐ **khác** (HĐ hiện có không đổi).

*Các chuyển hợp lệ và không hợp lệ:*

| Loại | Mã / Ô | Trạng thái → Sự kiện | Kết quả / Trạng thái kế tiếp | Ca kiểm thử |
| :--- | :--- | :--- | :--- | :--- |
| Hợp lệ | **T1** | S0 × SK1 | Sang **S1** | TC_UC1.25_25 (và các ca R14 của UC 1.25) |
| Hợp lệ | **T2** | S0 × SK2 | Sang **S2** | TC_UC1.25_23, TC_UC1.25_24 |
| Hợp lệ | **T3** | S1 × SK3 | Giữ **S1** | TC_UC1.27_22 (và các ca R14 của UC 1.27) |
| Hợp lệ | **T4** | S1 × SK4 | Sang **S2** | TC_UC1.27_38 |
| Hợp lệ | **T5** | S2 × SK5 | Sang **S3** | TC_UC1.28_19 |
| Hợp lệ | **T6** | S2 × SK7 | Sang **S4** | TC_UC1.28_11 (và các ca R9, R10 của UC 1.28) |
| Hợp lệ | **T7** | S2 × SK8 | Giữ **S2** | TC_UC1.28_08 |
| Hợp lệ | **T8** | S3 × SK6 | Sang **S4** | TC_UC1.25_54 (bước 0) |
| Âm | **S1 × SK7** | `HĐ-2026-123` × Chấm dứt | "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" | TC_UC1.28_01 |
| Âm | **S3 × SK7** | `HĐ-2024-030` (và `HĐ-2025-125` sau T5) × Chấm dứt | "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" | TC_UC1.28_02, TC_UC1.28_19 |
| Âm | **S4 × SK7** | `HĐ-2022-011` × Chấm dứt | "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" | TC_UC1.28_03 |
| Âm | **S2 × SK3** | `HĐ-2025-131` (và `HĐ-2026-132` sau T4) × Sửa | "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | TC_UC1.27_01, TC_UC1.27_38 |
| Âm | **S3 × SK3** | `HĐ-2024-030` × Sửa | "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | TC_UC1.27_02 |
| Âm | **S4 × SK3** | `HĐ-2022-011` × Sửa | "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | TC_UC1.27_03 |

Ở các trạng thái âm trên, biểu mẫu sửa / chấm dứt không mở nên SK8 cũng không xảy ra (cùng các ca trên). Các ô `–` còn lại là sự kiện không thể phát sinh về mặt vật lý (ví dụ SK4 "đến Ngày hiệu lực" khi HĐ đã ở S2, S4 là trạng thái cuối) nên không sinh ca.

*Độ phủ:* **5/5 trạng thái** (yêu cầu của slide) – S0 (tiền điều kiện mọi ca UC 1.25), S1 (TC_UC1.25_25), S2 (TC_UC1.25_23), S3 (TC_UC1.28_19), S4 (TC_UC1.28_11); **8/8 chuyển hợp lệ** (0-switch, *mở rộng ngoài slide*); và **6/6 ô chuyển không hợp lệ** có thể phát sinh từ giao diện (SK3, SK7 ở các trạng thái khác S1, S2 tương ứng).

**g) Bảng quyết định cho toàn bộ chức năng**

*Ánh xạ ràng buộc toàn chức năng (Đặc tả c):* Tổng hợp kết quả phân tích 5 biến **X1** (6 giá trị), **X2** (10), **X3** (3), **X4** (2), **X5** (4) cùng quy tắc liên trường `RB1–RB6` theo đúng thứ tự kiểm tra để lập **9 điều kiện** của bảng quyết định ($2^9$):
- **C1 (HĐ "Còn hiệu lực" khi nhấn "Chấm dứt trước hạn"):** từ `RB1` và `X1-N1..N3` → `A1`.
- **C2 (Ngày chấm dứt có nhập, có thật):** từ `RB2`, gộp `X2-N1, N2` → `A2`.
- **C3 (Lý do hợp lệ):** từ `RB2`, gộp `X3-N1, N2` → `A3`.
- **C4 (Chọn "Xác nhận" ở hộp thoại):** từ `RB3` và `X4-V2` → `A4`.
- **C5, C6 (Kiểm tra lại HĐ khi xác nhận):** từ `RB4` – C5 HĐ còn tồn tại (`X1-N4`) → `A8`; C6 HĐ vẫn "Còn hiệu lực" (`HĐ-2025-125`, T5) → `A9`. Trạng thái lúc xác nhận có thể khác lúc mở biểu mẫu (C1), với hai thông báo khác nhau, nên tách thành hai điều kiện riêng (10 luật thay vì 8).
- **C7, C8 (Khoảng ngày):** từ `RB4` – C7 `≥ Ngày hiệu lực` (`X2 min-`), C8 `< Ngày hết hạn` (`X2 max+`) → `A5`.
- **C9 (Không còn HĐ đang áp dụng khác):** từ `RB6` và X5 → `T`: `A6` + `A7`; `F`: chỉ `A6`.

- **A1:** "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" (A2 của Use Case). **A2:** Báo lỗi Ngày chấm dứt (trống / không có thật), không hiện hộp thoại. **A3:** "Lý do chấm dứt không được để trống", không hiện hộp thoại. **A4:** Đóng hộp thoại, không cập nhật (A1 của Use Case). **A5:** "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn", không cập nhật. **A6:** HĐ "Hết hiệu lực", lưu ngày và lý do, cập nhật trạng thái hợp đồng của nhân sự. **A7:** Hiện thông báo xem xét UC 1.33. **A8:** "Không tìm thấy hợp đồng" *(giả định)*, không cập nhật. **A9:** Từ chối khi xác nhận, "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực", không cập nhật.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **C1:** HĐ "Còn hiệu lực" khi mở | F | T | T | T | T | T | T | T | T | T |
| **C2:** Ngày chấm dứt có nhập, có thật | – | F | T | T | T | T | T | T | T | T |
| **C3:** Lý do hợp lệ | – | – | F | T | T | T | T | T | T | T |
| **C4:** Chọn "Xác nhận" ở hộp thoại | – | – | – | F | T | T | T | T | T | T |
| **C5:** Khi xác nhận, HĐ còn tồn tại | – | – | – | – | F | T | T | T | T | T |
| **C6:** Khi xác nhận, HĐ vẫn "Còn hiệu lực" | – | – | – | – | – | F | T | T | T | T |
| **C7:** Ngày chấm dứt `≥ Ngày hiệu lực` | – | – | – | – | – | – | F | T | T | T |
| **C8:** Ngày chấm dứt `< Ngày hết hạn` | – | – | – | – | – | – | – | F | T | T |
| **C9:** Không còn HĐ đang áp dụng khác | – | – | – | – | – | – | – | – | T | F |
| **A1:** Không mở biểu mẫu, báo chỉ chấm dứt HĐ còn hiệu lực | X | | | | | | | | | |
| **A2:** Báo lỗi Ngày chấm dứt | | X | | | | | | | | |
| **A3:** "Lý do chấm dứt không được để trống" | | | X | | | | | | | |
| **A4:** Đóng hộp thoại, không cập nhật | | | | X | | | | | | |
| **A5:** Báo Ngày chấm dứt ngoài thời hạn | | | | | | | X | X | | |
| **A6:** HĐ "Hết hiệu lực", lưu ngày và lý do | | | | | | | | | X | X |
| **A7:** Thông báo xem xét UC 1.33 | | | | | | | | | X | |
| **A8:** "Không tìm thấy hợp đồng" | | | | | X | | | | | |
| **A9:** Từ chối khi xác nhận, HĐ không còn hiệu lực | | | | | | X | | | | |

*Kiểm tra đầy đủ bảng quyết định:* 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 512 = 2⁹ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Phân bổ ca kiểm thử từ 10 luật (kết hợp các giá trị ở mục a–f):*
- **R1 (3 ca):** HĐ "Chưa có hiệu lực", "Chờ gia hạn", "Hết hiệu lực" (`X1-N1..N3`).
- **R2 (3 ca):** Ngày chấm dứt trống (`X2-N1`), không có thật, sai định dạng (`X2-N2`). **R3 (2 ca):** Lý do rỗng (`X3-N1`), chỉ khoảng trắng (`X3-N2`).
- **R4 (1 ca):** Chọn "Hủy" ở hộp thoại (`X4-V2`, T7). **R5 (1 ca):** HĐ bị xóa sau khi mở biểu mẫu (`X1-N4`). **R6 (1 ca):** HĐ tự chuyển "Chờ gia hạn" lúc xác nhận (T5).
- **R7 (1 ca):** `X2 min- = 30/09/2025`. **R8 (1 ca):** `X2 max+ = 30/09/2027`.
- **R9 (6 ca – thành công, có thông báo UC 1.33):** 1 ca danh nghĩa (X1-V1 `HĐ-2025-120`, X2 nom `30/09/2026`, X3-V1, X4-V1, X5-V1) + 4 ca biên X2 (`min`, `min+`, `max-`, `max`; mỗi lần chỉ 1 biến chạy qua biên) + 1 ca X5-V4 (chỉ còn HĐ "Chưa có hiệu lực").
- **R10 (2 ca – thành công, không thông báo):** X5-V2, X5-V3 (các biến khác danh nghĩa).
- **Tổng:** 3 + 3 + 2 + 1 + 1 + 1 + 1 + 1 + 6 + 2 = **21 ca kiểm thử** (13 ca không hợp lệ / hủy, 8 ca thành công).

**h) Bảng ca kiểm thử của chức năng**

*Nguồn xây dựng ca kiểm thử:* **21 ca kiểm thử** dưới đây được suy ra theo nguyên tắc **bao phủ tối đa với số ca tối thiểu**: lấy **10 luật (`R1–R10`) của Bảng quyết định toàn chức năng (mục g)** làm khung (`10` ca gốc), rồi tách thêm **11 ca mở rộng** (tách riêng từng vùng không hợp lệ của `X1–X3` để tránh che lỗi, các biên `min, min+, max-, max` của `X2` và các vùng hợp lệ còn lại của `X5` ở mục a–e; chi tiết ánh xạ xem cột *Luật – giá trị*).

*Dữ liệu chung:*
- Đăng nhập Phòng TCCB, hôm nay `09/10/2026`. CSDL có sẵn (khôi phục HĐ về "Còn hiệu lực" trước mỗi ca): `HĐ-2026-123` "Chưa có hiệu lực" (CB2026122, từ 20/10/2026); `HĐ-2024-030` "Chờ gia hạn" (CB2026021, hết hạn 31/10/2026); `HĐ-2022-011` "Hết hiệu lực" (CB2026010, hết hạn 31/12/2024); CB2026121 có hai HĐ "Còn hiệu lực": `HĐ-2025-121` (01/10/2025 – 30/09/2027) và `HĐ-2026-122` (kiêm nhiệm, 01/01/2026 – 31/12/2027); CB2026124 có `HĐ-2025-124` "Còn hiệu lực" (01/10/2025 – 30/09/2027) và `HĐ-2024-129` "Chờ gia hạn" (kiêm nhiệm, 01/11/2024 – 31/10/2026); CB2026125 có `HĐ-2025-125` (L1, 09/11/2025 – 08/11/2026, HĐ duy nhất); CB2026126 có `HĐ-2025-127` "Còn hiệu lực" (01/10/2025 – 30/09/2027) và `HĐ-2026-128` "Chưa có hiệu lực" (kiêm nhiệm, từ 01/11/2026).
- **Dữ liệu chuẩn:** HĐ `HĐ-2025-120` của CB2026120 ("Còn hiệu lực", 01/10/2025 – 30/09/2027, HĐ đang áp dụng duy nhất của nhân sự), Ngày chấm dứt `30/09/2026`, Lý do `Nhân sự xin nghỉ việc theo nguyện vọng`, chọn "Xác nhận" ở hộp thoại. Mỗi ca lỗi chỉ thay **một** giá trị.
- *Giả định cho TC_UC1.28_14, 15 (Ngày chấm dứt sau hôm nay):* HĐ chuyển "Hết hiệu lực" ngay khi xác nhận, không chờ đến Ngày chấm dứt (RB5); nếu hệ thống thực tế chờ đến Ngày chấm dứt mới đổi trạng thái thì hai ca này phải đổi kết quả mong đợi thành "vẫn 'Còn hiệu lực' đến hết ngày chấm dứt".

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.28_01** | Chấm dứt HĐ "Chưa có hiệu lực" | R1 – X1-N1 (S1×SK7, không hợp lệ) | 1. Mở chi tiết HĐ theo cột Dữ liệu (UC 4.26).<br>2. Nhấn "Chấm dứt trước hạn". | HĐ: `HĐ-2026-123` ("Chưa có hiệu lực") | Không mở biểu mẫu; báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"; trạng thái HĐ không đổi. |
| **TC_UC1.28_02** | Chấm dứt HĐ "Chờ gia hạn" | R1 – X1-N2 (S3×SK7, không hợp lệ) | Như TC_UC1.28_01. | HĐ: `HĐ-2024-030` ("Chờ gia hạn") | Như TC_UC1.28_01. |
| **TC_UC1.28_03** | Chấm dứt HĐ "Hết hiệu lực" | R1 – X1-N3 (S4×SK7, không hợp lệ) | Như TC_UC1.28_01. | HĐ: `HĐ-2022-011` ("Hết hiệu lực") | Như TC_UC1.28_01. |
| **TC_UC1.28_04** | Ngày chấm dứt để trống | R2 – X2-R1 | 1. Mở chi tiết `HĐ-2025-120`, nhấn "Chấm dứt trước hạn".<br>2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Xác nhận" trên biểu mẫu. | Ngày chấm dứt: *(trống)* | Báo "Ngày chấm dứt trước hạn không được để trống"; không hiện hộp thoại; HĐ vẫn "Còn hiệu lực". |
| **TC_UC1.28_05** | Ngày chấm dứt không có thật | R2 – X2-R2 | Như TC_UC1.28_04. | Ngày chấm dứt: `31/09/2026` | Báo "Ngày chấm dứt trước hạn không hợp lệ"; không hiện hộp thoại; HĐ vẫn "Còn hiệu lực". |
| **TC_UC1.28_06** | Lý do để trống | R3 – X3-R1 | Như TC_UC1.28_04. | Lý do: *(trống)* | Báo "Lý do chấm dứt không được để trống"; không hiện hộp thoại; HĐ vẫn "Còn hiệu lực". |
| **TC_UC1.28_07** | Lý do chỉ gồm khoảng trắng | R3 – X3-R2 | Như TC_UC1.28_04. | Lý do: `"   "` (3 khoảng trắng) | Như TC_UC1.28_06. |
| **TC_UC1.28_08** | Hủy ở hộp thoại xác nhận | R4 – X4-V2 (T7) | 1–3. Như TC_UC1.28_04 với dữ liệu chuẩn.<br>4. Tại hộp thoại, chọn "Hủy".<br>5. Mở lại chi tiết `HĐ-2025-120`. | Dữ liệu chuẩn | Hộp thoại đóng, không cập nhật; HĐ vẫn "Còn hiệu lực", không có ngày và lý do chấm dứt. |
| **TC_UC1.28_09** | Ngày chấm dứt trước Ngày hiệu lực 1 ngày (min-) | R7 – X2-R3 | 1–3. Như TC_UC1.28_04.<br>4. Tại hộp thoại, chọn "Xác nhận". | Ngày chấm dứt: `30/09/2025` | Báo "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"; HĐ vẫn "Còn hiệu lực". |
| **TC_UC1.28_10** | Ngày chấm dứt bằng Ngày hết hạn (max+) | R8 – X2-R4 | Như TC_UC1.28_09. | Ngày chấm dứt: `30/09/2027` | Như TC_UC1.28_09. |
| **TC_UC1.28_11** | Chấm dứt thành công – giá trị danh nghĩa | R9 – nom (T6) | 1–4. Như TC_UC1.28_09 với dữ liệu chuẩn.<br>5. Mở lại chi tiết HĐ và hồ sơ nhân sự. | Dữ liệu chuẩn | Báo "Chấm dứt hợp đồng trước hạn thành công"; `HĐ-2025-120` chuyển "Hết hiệu lực", lưu Ngày chấm dứt `30/09/2026` và Lý do; trạng thái hợp đồng của CB2026120 cập nhật ("Chưa hợp đồng"); hiển thị thông báo xem xét UC 1.33 "Đánh dấu thôi việc nhân sự". |
| **TC_UC1.28_12** | Chấm dứt đúng Ngày hiệu lực (min) | R9 – X2 min | Như TC_UC1.28_11. | Ngày chấm dứt: `01/10/2025` | Như TC_UC1.28_11 (lưu Ngày chấm dứt `01/10/2025`). |
| **TC_UC1.28_13** | Chấm dứt sau Ngày hiệu lực 1 ngày (min+) | R9 – X2 min+ | Như TC_UC1.28_11. | Ngày chấm dứt: `02/10/2025` | Như TC_UC1.28_11 (lưu Ngày chấm dứt `02/10/2025`). |
| **TC_UC1.28_14** | Chấm dứt trước Ngày hết hạn 2 ngày (max-) | R9 – X2 max- | Như TC_UC1.28_11. | Ngày chấm dứt: `28/09/2027` | Như TC_UC1.28_11 (lưu Ngày chấm dứt `28/09/2027`). |
| **TC_UC1.28_15** | Chấm dứt trước Ngày hết hạn 1 ngày (max) | R9 – X2 max | Như TC_UC1.28_11. | Ngày chấm dứt: `29/09/2027` | Như TC_UC1.28_11 (lưu Ngày chấm dứt `29/09/2027`). |
| **TC_UC1.28_16** | Chấm dứt một trong hai HĐ đang áp dụng | R10 – X5-V2 (T6) | Như TC_UC1.28_11 với `HĐ-2025-121`. | HĐ: `HĐ-2025-121` (CB2026121 còn `HĐ-2026-122`); Ngày chấm dứt `30/09/2026`; Lý do `Nhân sự xin nghỉ việc theo nguyện vọng` | `HĐ-2025-121` chuyển "Hết hiệu lực", lưu ngày và lý do; `HĐ-2026-122` vẫn "Còn hiệu lực"; **không** hiển thị thông báo xem xét UC 1.33. |
| **TC_UC1.28_17** | Ngày chấm dứt sai định dạng | R2 – X2-R2 | Như TC_UC1.28_04. | Ngày chấm dứt: `2026-09-30` | Như TC_UC1.28_05. |
| **TC_UC1.28_18** | HĐ bị xóa sau khi mở biểu mẫu | R5 – X1-N4 | 1–3. Như TC_UC1.28_04 với dữ liệu chuẩn.<br>4. Ở phiên khác, xóa bản ghi `HĐ-2025-120` khỏi CSDL kiểm thử.<br>5. Tại hộp thoại, chọn "Xác nhận". | Dữ liệu chuẩn | Báo "Không tìm thấy hợp đồng"; không cập nhật, không hiển thị thông báo UC 1.33. |
| **TC_UC1.28_19** | HĐ tự chuyển "Chờ gia hạn" giữa lúc mở biểu mẫu và lúc xác nhận | R6 – X1-N2 lúc xác nhận (T5, rồi S3×SK7) | 1. Ngày hệ thống `08/10/2026` (r = 31, HĐ "Còn hiệu lực"): mở chi tiết `HĐ-2025-125`, nhấn "Chấm dứt trước hạn".<br>2. Nhập Ngày chấm dứt, Lý do theo cột Dữ liệu, nhấn "Xác nhận" trên biểu mẫu.<br>3. Đặt ngày hệ thống `09/10/2026` (r = 30), chờ hệ thống cập nhật trạng thái.<br>4. Tại hộp thoại, chọn "Xác nhận". | HĐ: `HĐ-2025-125`; Ngày chấm dứt `30/09/2026`; Lý do `Nhân sự xin nghỉ việc theo nguyện vọng` | Bước 3: `HĐ-2025-125` chuyển "Chờ gia hạn" (T5). Bước 4: báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"; HĐ vẫn "Chờ gia hạn", không lưu ngày và lý do chấm dứt. |
| **TC_UC1.28_20** | Chấm dứt HĐ, nhân sự chỉ còn HĐ "Chưa có hiệu lực" | R9 – X5-V4 (T6) | Như TC_UC1.28_11 với `HĐ-2025-127`. | HĐ: `HĐ-2025-127` (CB2026126 còn `HĐ-2026-128` "Chưa có hiệu lực"); Ngày chấm dứt `30/09/2026`; Lý do `Nhân sự xin nghỉ việc theo nguyện vọng` | `HĐ-2025-127` chuyển "Hết hiệu lực", lưu ngày và lý do; `HĐ-2026-128` vẫn "Chưa có hiệu lực"; trạng thái hợp đồng của CB2026126 "Chưa hợp đồng"; **có** hiển thị thông báo xem xét UC 1.33. |
| **TC_UC1.28_21** | Chấm dứt HĐ, nhân sự còn HĐ "Chờ gia hạn" | R10 – X5-V3 (T6) | Như TC_UC1.28_11 với `HĐ-2025-124`. | HĐ: `HĐ-2025-124` (CB2026124 còn `HĐ-2024-129` "Chờ gia hạn"); Ngày chấm dứt `30/09/2026`; Lý do `Nhân sự xin nghỉ việc theo nguyện vọng` | `HĐ-2025-124` chuyển "Hết hiệu lực", lưu ngày và lý do; `HĐ-2024-129` vẫn "Chờ gia hạn"; trạng thái hợp đồng của CB2026124 "Chờ gia hạn"; **không** hiển thị thông báo xem xét UC 1.33. |

#### Kiểm thử hộp trắng

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `terminateContract(contractId, data)` – chấm dứt hợp đồng đang còn hiệu lực trước hạn. Điểm cuối API tham chiếu: `POST /api/employees/:id/contracts/:contractId/terminate`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function terminateContract(contractId, data) {
  if (!data.reason)                                                    // 1
    throw new Error("Lý do chấm dứt không được để trống");             // 2
  const contract = await db.findContract(contractId);                  // 3
  if (!contract)                                                       // 4
    throw new Error("Không tìm thấy hợp đồng");                        // 5
  if (contract.status !== "valid")                                     // 6
    throw new Error("Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"); // 7
  if (data.terminatedOn < contract.effectiveFrom || data.terminatedOn >= contract.effectiveTo) // 8
    throw new Error("Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"); // 9
  await db.updateContract(contractId, { status: "expired", terminatedOn: data.terminatedOn, reason: data.reason }); // 10
  const remaining = await db.countValidContracts(contract.employeeId); // 11
  return { noValidContractLeft: remaining === 0 };                     // 12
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
    n1 -->|"Đ: thiếu lý do"| n2[2]
    n1 -->|"S: có lý do"| n3[3]
    n3 --> n4{4}
    n4 -->|"Đ: không tìm thấy HĐ"| n5[5]
    n4 -->|"S: tìm thấy HĐ"| n6{6}
    n6 -->|"Đ: HĐ không còn hiệu lực"| n7[7]
    n6 -->|"S: HĐ còn hiệu lực"| n8{8}
    n8 -->|"Đ: ngày chấm dứt ngoài thời hạn"| n9[9]
    n8 -->|"S: ngày chấm dứt hợp lệ"| n1012["10,11,12"]
    n2 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n1012 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 4 lệnh `throw` (câu 2, 5, 7, 9) và lệnh `return` (câu 12) nằm trên 5 nhánh khác nhau nên cần 5 đường: một đường chấm dứt thành công và 4 đường dừng ở từng lệnh `throw`. Đầu vào chọn sao cho các điểm quyết định đứng trước nhận nhánh Sai, điểm ngay trước lệnh `throw` nhận nhánh Đúng; đầu ra mong đợi là giá trị trả về hoặc thông báo lỗi ở cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.28_01 | start → 1 → 3 → 4 → 6 → 8 → 10 → 11 → 12 → end | `contractId` = HĐ-2025-120 (`valid`, "2025-10-01" – "2027-09-30", HĐ duy nhất của CB2026120); data = `{ terminatedOn: "2026-09-30", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" }` | `{ noValidContractLeft: true }`; `HĐ-2025-120` chuyển `expired`, lưu ngày chấm dứt và lý do | Đúng như mong đợi |
| WB_UC1.28_02 | start → 1 → 2 → end | `contractId` = HĐ-2025-120; data = `{ terminatedOn: "2026-09-30", reason: "" }` | Lỗi "Lý do chấm dứt không được để trống" | Đúng như mong đợi |
| WB_UC1.28_03 | start → 1 → 3 → 4 → 5 → end | `contractId` = UUID-0; data = `{ terminatedOn: "2026-09-30", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" }` | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi |
| WB_UC1.28_04 | start → 1 → 3 → 4 → 6 → 7 → end | `contractId` = HĐ-2026-123 (của CB2026122, đang `not_effective`); data = `{ terminatedOn: "2026-09-30", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" }` | Lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" | Đúng như mong đợi |
| WB_UC1.28_05 | start → 1 → 3 → 4 → 6 → 8 → 9 → end | `contractId` = HĐ-2025-120; data = `{ terminatedOn: "2025-09-30", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" }` (trước ngày hiệu lực "2025-10-01") | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Đúng như mong đợi |

**Độ bao phủ C1 = 12/12 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.28_01, WB_UC1.28_02, WB_UC1.28_03, WB_UC1.28_04, WB_UC1.28_05}** (5 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca 01 đi nhánh Sai ở cả 4 điểm quyết định; mỗi ca 02–05 lật đúng một điểm quyết định sang nhánh Đúng. Ca 07 đi lại đường của ca 01 (không phủ thêm nhánh) nhưng nhân sự còn hợp đồng `valid` khác, để kiểm giá trị trả về `false` ở câu 12.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 1 | `!data.reason` | WB_UC1.28_02 | WB_UC1.28_01, 03, 04, 05, 07 |
| 4 | `!contract` | WB_UC1.28_03 | WB_UC1.28_01, 04, 05, 07 |
| 6 | `contract.status !== "valid"` | WB_UC1.28_04 | WB_UC1.28_01, 05, 07 |
| 8 | `data.terminatedOn < contract.effectiveFrom \|\| data.terminatedOn >= contract.effectiveTo` | WB_UC1.28_05 | WB_UC1.28_01, 07 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.28_01 | start → 1 → 3 → 4 → 6 → 8 → 10 → 11 → 12 → end | `contractId` = HĐ-2025-120 (`valid`, HĐ duy nhất của CB2026120); `terminatedOn` = "2026-09-30"; có lý do | `{ noValidContractLeft: true }`; HĐ chuyển `expired` | Đúng như mong đợi |
| WB_UC1.28_02 | start → 1 → 2 → end | `reason` = "" | Lỗi "Lý do chấm dứt không được để trống" | Đúng như mong đợi |
| WB_UC1.28_03 | start → 1 → 3 → 4 → 5 → end | `contractId` = UUID-0; có lý do | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi |
| WB_UC1.28_04 | start → 1 → 3 → 4 → 6 → 7 → end | `contractId` = HĐ-2026-123 (`not_effective`); `terminatedOn` = "2026-09-30" | Lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" | Đúng như mong đợi |
| WB_UC1.28_05 | start → 1 → 3 → 4 → 6 → 8 → 9 → end | `contractId` = HĐ-2025-120; `terminatedOn` = "2025-09-30" (trước ngày hiệu lực) | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Đúng như mong đợi |
| WB_UC1.28_07 | start → 1 → 3 → 4 → 6 → 8 → 10 → 11 → 12 → end | `contractId` = HĐ-2025-121; data = `{ terminatedOn: "2026-09-30", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" }`; CB2026121 có 2 HĐ `valid`: `HĐ-2025-121`, `HĐ-2026-122` | `{ noValidContractLeft: false }`; `HĐ-2025-121` chuyển `expired`, `HĐ-2026-122` vẫn `valid` | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca 01–05 ứng với 5 đường cơ sở; ca 07 đi lại đường của ca 01 để kiểm giá trị trả về `false` ở câu 12).

*Kết luận C2:* bộ ca **{WB_UC1.28_01, WB_UC1.28_02, WB_UC1.28_03, WB_UC1.28_04, WB_UC1.28_05}** (5 ca) đạt C2 = 100%; WB_UC1.28_07 không phủ thêm nhánh, chỉ bổ sung kiểm tra giá trị trả về `false`.

*Độ phức tạp cyclomatic:* đồ thị mục b có N = 12 đỉnh (kể cả `start`, `end`) và E = 15 cạnh → V(G) = E − N + 2 = 15 − 12 + 2 = **5**; đối chiếu V(G) = P + 1 = 4 + 1 = 5 (P = 4 điểm quyết định: câu 1, 4, 6, 8). 5 đường cơ sở: B1 = start, 1, 3, 4, 6, 8, 10–12, end (WB_UC1.28_01); B2 = start, 1, 2, end (WB_UC1.28_02); B3 = start, 1, 3, 4, 5, end (WB_UC1.28_03); B4 = start, 1, 3, 4, 6, 7, end (WB_UC1.28_04); B5 = start, 1, 3, 4, 6, 8, 9, end (WB_UC1.28_05). Mỗi đường B2–B5 lật đúng một điểm quyết định của B1 nên 5 đường độc lập tuyến tính; WB_UC1.28_07 đi lại B1.

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 8 tách thành **8a** `data.terminatedOn < contract.effectiveFrom` và **8b** `data.terminatedOn >= contract.effectiveTo`; với `||`, 8a Đúng thì sang câu 9 luôn, không xét 8b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|Đ| n2[2]
    n1 -->|S| n3[3]
    n3 --> n4{4}
    n4 -->|Đ| n5[5]
    n4 -->|S| n6{6}
    n6 -->|Đ| n7[7]
    n6 -->|S| n8a{"8a: terminatedOn < effectiveFrom"}
    n8a -->|Đ| n9[9]
    n8a -->|S| n8b{"8b: terminatedOn ≥ effectiveTo"}
    n8b -->|Đ| n9
    n8b -->|S| n1012["10,11,12"]
    n2 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n1012 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* ca 05 (ngày chấm dứt trước ngày hiệu lực) cho 8a = Đ nên 8b không được xét; muốn 8b = Đ thì ngày chấm dứt phải ≥ ngày hiệu lực (8a = S) và ≥ ngày hết hạn → thêm ca 06 với ngày chấm dứt đúng bằng ngày hết hạn. Các điều kiện đơn 1, 4, 6 đã được phủ Đ/S như ở C2.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 1 | `!data.reason` | WB_UC1.28_02 | WB_UC1.28_01, 03, 04, 05, 06 |
| 4 | `!contract` | WB_UC1.28_03 | WB_UC1.28_01, 04, 05, 06 |
| 6 | `contract.status !== "valid"` | WB_UC1.28_04 | WB_UC1.28_01, 05, 06 |
| 8a | `data.terminatedOn < contract.effectiveFrom` | WB_UC1.28_05 | WB_UC1.28_01, 06 |
| 8b | `data.terminatedOn >= contract.effectiveTo` | WB_UC1.28_06 | WB_UC1.28_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.28_01 | start → 1 → 3 → 4 → 6 → 8a → 8b → 10 → 11 → 12 → end | `contractId` = HĐ-2025-120 (`valid`, "2025-10-01" – "2027-09-30"); `terminatedOn` = "2026-09-30"; có lý do | `{ noValidContractLeft: true }` | Đúng như mong đợi |
| WB_UC1.28_02 | start → 1 → 2 → end | `reason` = "" | Lỗi "Lý do chấm dứt không được để trống" | Đúng như mong đợi |
| WB_UC1.28_03 | start → 1 → 3 → 4 → 5 → end | `contractId` = UUID-0; có lý do | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi |
| WB_UC1.28_04 | start → 1 → 3 → 4 → 6 → 7 → end | `contractId` = HĐ-2026-123 (`not_effective`) | Lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" | Đúng như mong đợi |
| WB_UC1.28_05 | start → 1 → 3 → 4 → 6 → 8a → 9 → end | `contractId` = HĐ-2025-120; `terminatedOn` = "2025-09-30" (< "2025-10-01") | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Đúng như mong đợi |
| WB_UC1.28_06 | start → 1 → 3 → 4 → 6 → 8a → 8b → 9 → end | `contractId` = HĐ-2025-120; data = `{ terminatedOn: "2027-09-30", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" }` (= ngày hết hạn) | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (1, 4, 6, 8a, 8b đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.28_01, WB_UC1.28_02, WB_UC1.28_03, WB_UC1.28_04, WB_UC1.28_05, WB_UC1.28_06}** (6 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `contractId`, `data`; đỉnh `if` ghi `Null`, biến trong điều kiện ghi ở p-use của cạnh ra. Biểu thức `remaining === 0` ở câu 12 dùng để **tính** giá trị trả về, không rẽ nhánh, nên là c-use. Đỉnh kết thúc là 3, 6, 8, 10 (`throw`) và 13 (`return`); các đỉnh này nối về đỉnh `end` chung của đồ thị (`end` không def, không use nên không ghi vào Bảng 1). Hàm không có vòng lặp nên không có kiểm thử vòng lặp.

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `contractId`, `data` – def tham số |
| 2 | `if (!data.reason)` (câu 1) |
| 3 | `throw new Error("Lý do chấm dứt không được để trống")` (câu 2) |
| 4 | `const contract = await db.findContract(contractId)` (câu 3) |
| 5 | `if (!contract)` (câu 4) |
| 6 | `throw new Error("Không tìm thấy hợp đồng")` (câu 5) |
| 7 | `if (contract.status !== "valid")` (câu 6) |
| 8 | `throw new Error("Chỉ được chấm dứt trước hạn …")` (câu 7) |
| 9 | `if (data.terminatedOn < contract.effectiveFrom \|\| data.terminatedOn >= contract.effectiveTo)` (câu 8) |
| 10 | `throw new Error("Ngày chấm dứt phải nằm trong thời hạn …")` (câu 9) |
| 11 | `await db.updateContract(contractId, { status: "expired", terminatedOn: data.terminatedOn, reason: data.reason })` (câu 10) |
| 12 | `const remaining = await db.countValidContracts(contract.employeeId)` (câu 11) |
| 13 | `return { noValidContractLeft: remaining === 0 }` (câu 12) |

```mermaid
flowchart TD
    n1["1: contractId, data"] --> n2{"2: Null"}
    n2 -->|"!data.reason"| n3(["3: throw"])
    n2 -->|"~!data.reason"| n4["4: contract = findContract(contractId)"]
    n4 --> n5{"5: Null"}
    n5 -->|"!contract"| n6(["6: throw"])
    n5 -->|"~!contract"| n7{"7: Null"}
    n7 -->|"status ≠ valid"| n8(["8: throw"])
    n7 -->|"~(status ≠ valid)"| n9{"9: Null"}
    n9 -->|"terminatedOn < effectiveFrom OR terminatedOn ≥ effectiveTo"| n10(["10: throw"])
    n9 -->|"~(…)"| n11["11: updateContract(contractId, {…data})"]
    n11 --> n12["12: remaining = countValidContracts(contract.employeeId)"]
    n12 --> n13(["13: return remaining === 0"])
    n3 --> E(((end)))
    n6 --> E
    n8 --> E
    n10 --> E
    n13 --> E
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {contractId, data} | {} |
| 2 | {} | {} |
| 3 | {} | {} |
| 4 | {contract} | {contractId} |
| 5 | {} | {} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {} | {} |
| 10 | {} | {} |
| 11 | {} | {contractId, data} |
| 12 | {remaining} | {contract} |
| 13 | {} | {remaining} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `4→5`, `11→12`, `12→13` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (2, 3) | `!data.reason` | {data} |
| (2, 4) | `~(!data.reason)` | {data} |
| (5, 6) | `!contract` | {contract} |
| (5, 7) | `~(!contract)` | {contract} |
| (7, 8) | `contract.status !== "valid"` | {contract} |
| (7, 9) | `~(contract.status !== "valid")` | {contract} |
| (9, 10) | `data.terminatedOn < contract.effectiveFrom \|\| data.terminatedOn >= contract.effectiveTo` | {data, contract} |
| (9, 11) | `~(data.terminatedOn < contract.effectiveFrom \|\| data.terminatedOn >= contract.effectiveTo)` | {data, contract} |

*Các biến:* hàm có **4 biến** – 2 tham số `contractId`, `data` và 2 biến cục bộ `contract`, `remaining`.

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | contractId | 1 | c-use đỉnh 4 | 1-2-4 |
| 2 | contractId | 1 | c-use đỉnh 11 | 1-2-4-5-7-9-11 |
| 3 | data | 1 | c-use đỉnh 11 | 1-2-4-5-7-9-11 |
| 4 | data | 1 | p-use cạnh (2, 3) | 1-2-3 |
| 5 | data | 1 | p-use cạnh (2, 4) | 1-2-4 |
| 6 | data | 1 | p-use cạnh (9, 10) | 1-2-4-5-7-9-10 |
| 7 | data | 1 | p-use cạnh (9, 11) | 1-2-4-5-7-9-11 |
| 8 | contract | 4 | c-use đỉnh 12 | 4-5-7-9-11-12 |
| 9 | contract | 4 | p-use cạnh (5, 6) | 4-5-6 |
| 10 | contract | 4 | p-use cạnh (5, 7) | 4-5-7 |
| 11 | contract | 4 | p-use cạnh (7, 8) | 4-5-7-8 |
| 12 | contract | 4 | p-use cạnh (7, 9) | 4-5-7-9 |
| 13 | contract | 4 | p-use cạnh (9, 10) | 4-5-7-9-10 |
| 14 | contract | 4 | p-use cạnh (9, 11) | 4-5-7-9-11 |
| 15 | remaining | 12 | c-use đỉnh 13 | 12-13 |

Không biến nào bị gán lại nên mọi đường trong bảng đều là def-clear; mọi biến đều được gán trước khi dùng và được dùng sau khi gán, nên không có bất thường dòng dữ liệu.

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-4-5-7-9-11-12-13 (chấm dứt thành công)
- **P2** = 1-2-3 (lý do rỗng)
- **P3** = 1-2-4-5-6 (không tìm thấy HĐ)
- **P4** = 1-2-4-5-7-8 (HĐ không "Còn hiệu lực")
- **P5** = 1-2-4-5-7-9-10 (Ngày chấm dứt ngoài thời hạn)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `contractId` | {P1}: P1 chứa 1-2-4 | {P1}: tới c-use tại 4 và 11 | không áp dụng – không có p-use | {P1} |
| `data` | {P1}: P1 chứa 1-2-4 (p-use (2, 4)) | {P1}: c-use tại 11 | {P1, P2, P5}: (2, 4), (9, 11) ở P1; (2, 3) ở P2; (9, 10) ở P5 | {P1, P2, P5} |
| `contract` | {P1} (4-5-7) | {P1}: c-use tại 12 | {P1, P3, P4, P5}: (5, 7), (7, 9), (9, 11) ở P1; (5, 6) ở P3; (7, 8) ở P4; (9, 10) ở P5 | {P1, P3, P4, P5} |
| `remaining` | {P1} (12-13) | {P1} | không áp dụng – không có p-use | {P1} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `~(!data.reason)` ∧ `~(!contract)` ∧ `~(status ≠ valid)` ∧ `~(terminatedOn < effectiveFrom ∨ terminatedOn ≥ effectiveTo)` | Có lý do; HĐ-2025-120 (`valid`, "2025-10-01" – "2027-09-30"); `terminatedOn` = "2026-09-30" |
| P2 | `!data.reason` | `reason` = "" |
| P3 | `~(!data.reason)` ∧ `!contract` | Có lý do; `contractId` = UUID-0 |
| P4 | `~(!data.reason)` ∧ `~(!contract)` ∧ `status ≠ valid` | Có lý do; HĐ-2026-123 (`not_effective`) |
| P5 | `~(!data.reason)` ∧ `~(!contract)` ∧ `~(status ≠ valid)` ∧ `(terminatedOn < effectiveFrom ∨ terminatedOn ≥ effectiveTo)` | Có lý do; HĐ-2025-120; `terminatedOn` = "2025-09-30" |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Phủ cho |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.28_01 | P1 | `contractId` = HĐ-2025-120; `{ terminatedOn: "2026-09-30", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" }` | `{ noValidContractLeft: true }`; HĐ chuyển `expired` | Đúng như mong đợi | All-defs của cả 4 biến; All-c-uses của cả 4 biến; p-use (2, 4), (5, 7), (7, 9), (9, 11) |
| DF_UC1.28_02 | P2 | `reason` = "" | Lỗi "Lý do chấm dứt không được để trống" | Đúng như mong đợi | All-p-uses của `data` (cạnh (2, 3)) |
| DF_UC1.28_03 | P3 | `contractId` = UUID-0; có lý do | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi | All-p-uses của `contract` (cạnh (5, 6)) |
| DF_UC1.28_04 | P4 | `contractId` = HĐ-2026-123 (`not_effective`); có lý do | Lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" | Đúng như mong đợi | All-p-uses của `contract` (cạnh (7, 8)) |
| DF_UC1.28_05 | P5 | `contractId` = HĐ-2025-120; `terminatedOn` = "2025-09-30" | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Đúng như mong đợi | All-p-uses của `data`, `contract` (cạnh (9, 10)) |

*Kết luận dòng dữ liệu:* bộ 5 ca **{DF_UC1.28_01 … DF_UC1.28_05}** (trùng WB_UC1.28_01–05) đạt **All-du-paths** cho cả 4 biến `contractId`, `data`, `contract`, `remaining`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs. Hai giá trị `true` / `false` của `remaining === 0` là kết quả tính toán (c-use) nên không cần thêm ca cho dòng dữ liệu; ca WB_UC1.28_07 vẫn được giữ để kiểm tra giá trị `false`.

---

**Tổng hợp kiểm thử hộp trắng – Ngô Đức Nam Khánh (2351060452)**

| Use Case | Hàm | Số ca | C1 | C2 | C3 | Dòng dữ liệu |
|---|---|---|---|---|---|---|
| 1.25 Thêm mới hợp đồng lao động | `createContract()` | 6 | 13/13 = 100% | 8/8 = 100% | 10/10 = 100% | 6 biến, 5 ca DF – All-du-paths |
| 1.27 Chỉnh sửa hợp đồng lao động chưa có hiệu lực | `updateContract()` | 6 | 13/13 = 100% | 8/8 = 100% | 10/10 = 100% | 6 biến, 5 ca DF – All-du-paths |
| 1.28 Chấm dứt hợp đồng lao động trước hạn | `terminateContract()` | 7 | 12/12 = 100% | 8/8 = 100% | 10/10 = 100% | 4 biến, 5 ca DF – All-du-paths |
| **Tổng** | | **19** | | | | **15 ca DF** (trùng ca WB) |

#### Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `terminateContract(contractId, data)`; mã kiểm thử nằm trong khối `describe("terminateContract …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function terminateContract(contractId, data) {
  if (!data.reason)                                                    // 1
    throw new Error("Lý do chấm dứt không được để trống");             // 2
  const contract = await db.findContract(contractId);                  // 3
  if (!contract)                                                       // 4
    throw new Error("Không tìm thấy hợp đồng");                        // 5
  if (contract.status !== "valid")                                     // 6
    throw new Error("Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"); // 7
  if (data.terminatedOn < contract.effectiveFrom || data.terminatedOn >= contract.effectiveTo) // 8
    throw new Error("Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"); // 9
  await db.updateContract(contractId, { status: "expired", terminatedOn: data.terminatedOn, reason: data.reason }); // 10
  const remaining = await db.countValidContracts(contract.employeeId); // 11
  return { noValidContractLeft: remaining === 0 };                     // 12
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `contractId`, `data` (`terminatedOn`, `reason`) và **giá trị do CSDL trả về** ở câu 3 (`db.findContract` – trạng thái, ngày hiệu lực, ngày hết hạn của hợp đồng) và câu 11 (`db.countValidContracts` – số hợp đồng còn hiệu lực của nhân sự). Các lời gọi này được thay bằng **stub**. *Đầu ra của đơn vị* là đối tượng `return` ở câu 12 (`noValidContractLeft` đúng khi không còn hợp đồng nào hiệu lực) hoặc lỗi `throw` ở câu 2, 5, 7, 9; tác dụng phụ cần kiểm tra là câu 10 `db.updateContract` (ghi trạng thái `expired`, ngày và lý do chấm dứt) có được gọi hay không, và ở ca lý do rỗng thì `db.findContract` không được gọi vì hàm dừng ngay ở câu 2.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 1 `if (!data.reason)` | Đ | `reason` = `""` | Câu 2: lỗi "Lý do chấm dứt không được để trống"; `findContract` không được gọi | UT_02 |
| | S | `reason` có nội dung | (đi tiếp câu 3) | UT_01, 03–07 |
| Câu 4 `if (!contract)` | Đ | `contractId` = `UUID-0` → stub `findContract` → `undefined` | Câu 5: lỗi "Không tìm thấy hợp đồng"; `updateContract` không được gọi | UT_03 |
| Câu 6 `contract.status !== "valid"` | Đ | Stub `findContract` → `HĐ-2026-123` (`not_effective`) | Câu 7: lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"; `updateContract` không được gọi | UT_04 |
| | S | Stub `findContract` → `HĐ-2025-120` (`valid`, `2025-10-01` – `2027-09-30`) | (đi tiếp câu 8) | UT_01, 05, 06, 07 |
| Câu 8 `terminatedOn < effectiveFrom` (8a) | Đ | `terminatedOn` = `2025-09-30` < `2025-10-01` | Câu 9: lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"; `updateContract` không được gọi | UT_05 |
| Câu 8 `terminatedOn >= effectiveTo` (8b) | Đ | `terminatedOn` = `2027-09-30` (= ngày hết hạn) | Như câu 9 ở trên | UT_06 |
| | S | `terminatedOn` = `2026-09-30` (trong thời hạn) | Câu 10: `updateContract` được gọi với `{ status: "expired", terminatedOn, reason }` | UT_01, 07 |
| Câu 12 `remaining === 0` | `true` | Stub `countValidContracts("CB2026120")` → `0` | Trả về `{ noValidContractLeft: true }` | UT_01 |
| | `false` | Stub `countValidContracts("CB2026121")` → `1` | Trả về `{ noValidContractLeft: false }`; `countValidContracts` được gọi với `CB2026121` | UT_07 |
| Đặc tả: lý do không tính khoảng trắng (câu 1 chưa kiểm) | Lý do chỉ gồm khoảng trắng | `reason` = `"   "` | Theo đặc tả: lỗi như câu 2 | UT_08 |

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.28 (cột *Dữ liệu kiểm thử*, trên nền *dữ liệu chuẩn* `CHAM_DUT` – `HĐ-2025-120`, Ngày chấm dứt `30/09/2026` = nom, Lý do `Nhân sự xin nghỉ việc theo nguyện vọng`); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.28_01–07). HĐ cần chấm dứt → `contractId` + hợp đồng `findContract` trả về; "nhân sự còn HĐ đang áp dụng khác" → `countValidContracts` trả `1`. Hai giá trị biên `min-`, `max+` của Ngày chấm dứt (TC_UC1.28_09, 10) chính là hai giá trị làm 8a, 8b Đúng. Ca TC_UC1.28_01 bị chặn ở giao diện nên Ngày chấm dứt, Lý do của UT_UC1.28_04 lấy theo dữ liệu chuẩn. Nhánh "không tìm thấy hợp đồng" không xảy ra được từ giao diện nên dữ liệu của UT_UC1.28_03 **bổ sung từ hộp trắng**. Ngày trống / không có thật, hộp thoại Hủy (TC_UC1.28_04, 05, 08) do giao diện xử lý, không nằm trong hàm.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.28_01 | WB_UC1.28_01 (P1) | TC_UC1.28_11 | `contractId` = `HĐ-2025-120`; `data` = `CHAM_DUT` (`2026-09-30`, "Nhân sự xin nghỉ việc theo nguyện vọng") | `findContract` → `HĐ-2025-120` (`valid`, `2025-10-01` – `2027-09-30`, CB2026120); `countValidContracts` → `0` | `{ noValidContractLeft: true }`; `updateContract` được gọi với `("HĐ-2025-120", { status: "expired", terminatedOn, reason })` | Đạt |
| UT_UC1.28_02 | WB_UC1.28_02 (P2) | TC_UC1.28_06 | `contractId` = `HĐ-2025-120`; `CHAM_DUT` với `reason` = `""` | (không cần – hàm dừng trước khi gọi CSDL) | Lỗi "Lý do chấm dứt không được để trống"; `findContract` không được gọi | Đạt |
| UT_UC1.28_03 | WB_UC1.28_03 (P3) | – (bổ sung từ hộp trắng) | `contractId` = `UUID-0`; `data` = `CHAM_DUT` | `findContract` → `undefined` | Lỗi "Không tìm thấy hợp đồng"; `updateContract` không được gọi | Đạt |
| UT_UC1.28_04 | WB_UC1.28_04 (P4) | TC_UC1.28_01 | `contractId` = `HĐ-2026-123`; `data` = `CHAM_DUT` | `findContract` → `HĐ-2026-123` (`not_effective`) | Lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"; `updateContract` không được gọi | Đạt |
| UT_UC1.28_05 | WB_UC1.28_05 (P5, 8a Đ) | TC_UC1.28_09 | `contractId` = `HĐ-2025-120`; `CHAM_DUT` với `terminatedOn` = `2025-09-30` | `findContract` → `HĐ-2025-120` (từ `2025-10-01`) | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"; `updateContract` không được gọi | Đạt |
| UT_UC1.28_06 | WB_UC1.28_06 (P5, 8b Đ) | TC_UC1.28_10 | `contractId` = `HĐ-2025-120`; `CHAM_DUT` với `terminatedOn` = `2027-09-30` | `findContract` → `HĐ-2025-120` (đến `2027-09-30`) | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"; `updateContract` không được gọi | Đạt |
| UT_UC1.28_07 | WB_UC1.28_07 (P1) | TC_UC1.28_16 | `contractId` = `HĐ-2025-121`; `data` = `CHAM_DUT` | `findContract` → `HĐ-2025-121` (`valid`, CB2026121); `countValidContracts("CB2026121")` → `1` | `{ noValidContractLeft: false }`; `countValidContracts` được gọi với `CB2026121` | Đạt |
| UT_UC1.28_08 | – (đặc tả: lý do không tính khoảng trắng) | TC_UC1.28_07 | `contractId` = `HĐ-2025-120`; `CHAM_DUT` với `reason` = `"   "` | Như UT_UC1.28_01 | Lỗi "Lý do chấm dứt không được để trống" | **Không đạt** – `promise resolved "{ noValidContractLeft: true }" instead of rejecting` |

Bảy ca UT_UC1.28_01–07 đi đúng 7 đường của ca hộp trắng WB_UC1.28_01–07 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Ca UT_UC1.28_08 không có trong bộ ca hộp trắng: chuỗi `"   "` khác rỗng nên câu 1 vẫn đi nhánh Sai, ca này kiểm tra phần yêu cầu mà mã còn thiếu.

**d) Mã kiểm thử**

```ts
describe("terminateContract – UC 1.28 Chấm dứt hợp đồng trước hạn", () => {
  test("UT_UC1.28_01 Test_TerminateContract_HopDongDuyNhat_ChamDutVaBaoHetHopDong", async () => {
    // Dữ liệu: TC_UC1.28_11
    givenContractData();

    const res = await terminateContract("HĐ-2025-120", CHAM_DUT);

    expect(res).toEqual({ noValidContractLeft: true });
    expect(db.updateContract).toHaveBeenCalledWith("HĐ-2025-120", { status: "expired", ...CHAM_DUT });
  });

  test("UT_UC1.28_02 Test_TerminateContract_LyDoRong_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.28_06
    givenContractData();

    await expect(terminateContract("HĐ-2025-120", { ...CHAM_DUT, reason: "" }))
      .rejects.toThrow("Lý do chấm dứt không được để trống");
    expect(db.findContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.28_03 Test_TerminateContract_KhongTimThayHopDong_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.28_03): giao diện luôn mở hợp đồng có thật
    givenContractData();

    await expect(terminateContract("UUID-0", CHAM_DUT)).rejects.toThrow("Không tìm thấy hợp đồng");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.28_04 Test_TerminateContract_HopDongChuaHieuLuc_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.28_01 (HĐ "Chưa có hiệu lực")
    givenContractData();

    await expect(terminateContract("HĐ-2026-123", CHAM_DUT))
      .rejects.toThrow("Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.28_05 Test_TerminateContract_NgayChamDutTruocNgayHieuLuc_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.28_09 (min-)
    givenContractData();

    await expect(terminateContract("HĐ-2025-120", { ...CHAM_DUT, terminatedOn: "2025-09-30" }))
      .rejects.toThrow("Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.28_06 Test_TerminateContract_NgayChamDutBangNgayHetHan_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.28_10 (max+)
    givenContractData();

    await expect(terminateContract("HĐ-2025-120", { ...CHAM_DUT, terminatedOn: "2027-09-30" }))
      .rejects.toThrow("Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.28_07 Test_TerminateContract_ConHopDongKhac_KhongBaoHetHopDong", async () => {
    // Dữ liệu: TC_UC1.28_16
    givenContractData();

    const res = await terminateContract("HĐ-2025-121", CHAM_DUT);

    expect(res).toEqual({ noValidContractLeft: false });
    expect(db.countValidContracts).toHaveBeenCalledWith("CB2026121");
  });

  // Ca dưới thiết kế theo đặc tả UC 1.28 (không có trong bộ ca hộp trắng).
  test("UT_UC1.28_08 Test_TerminateContract_LyDoChiCoKhoangTrang_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.28_07
    givenContractData();

    await expect(terminateContract("HĐ-2025-120", { ...CHAM_DUT, reason: "   " }),
      "đặc tả: lý do bắt buộc, không tính khoảng trắng hai đầu")
      .rejects.toThrow("Lý do chấm dứt không được để trống");
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Dữ liệu lấy từ ca hộp đen*, *Đầu vào* và *Giá trị stub*: `givenContractData()` cho `findContract` tra trong `HD` và cho `countValidContracts` trả `1` với CB2026121 (còn hợp đồng khác), `0` với nhân sự còn lại; tham số `contractId` chọn hợp đồng mẫu đúng như ca hộp đen, `data` là dữ liệu chuẩn `CHAM_DUT` ghi đè đúng trường (`terminatedOn` hoặc `reason`) mà ca hộp đen thay đổi.
- **Act** (thực hiện) ← tên đơn vị: gọi `terminateContract(contractId, data)`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: đối tượng trả về kiểm tra bằng `toEqual({ noValidContractLeft: … })`; lỗi kiểm tra bằng `rejects.toThrow("<thông báo>")`; việc ghi CSDL kiểm tra bằng `toHaveBeenCalledWith(...)` / `not.toHaveBeenCalled()` trên `db.updateContract`; riêng UT_UC1.28_02 kiểm tra `db.findContract` không được gọi để chứng minh hàm dừng ngay ở câu 2.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.28_01 | Dữ liệu TC_UC1.28_11: có lý do → câu 1 Sai; `HĐ-2025-120` `valid` → câu 4, 6 Sai; `2026-09-30` trong `2025-10-01` – `2027-09-30` → câu 8 Sai; `countValidContracts("CB2026120")` → `0` | `terminateContract("HĐ-2025-120", CHAM_DUT)` | Kết quả bằng `{ noValidContractLeft: true }`; `updateContract` được gọi với `("HĐ-2025-120", { status: "expired", ...CHAM_DUT })` (câu 10 đã chạy) |
| UT_UC1.28_02 | Dữ liệu TC_UC1.28_06: `reason: ""` → câu 1 Đúng | `terminateContract("HĐ-2025-120", { ...CHAM_DUT, reason: "" })` | `rejects.toThrow` đúng thông báo câu 2; `findContract` không được gọi |
| UT_UC1.28_03 | Bổ sung từ hộp trắng: `UUID-0` không có trong `HD` → `findContract` trả `undefined` → câu 4 Đúng | `terminateContract("UUID-0", CHAM_DUT)` | `rejects.toThrow` đúng thông báo câu 5; `updateContract` không được gọi |
| UT_UC1.28_04 | Dữ liệu TC_UC1.28_01: `HĐ-2026-123` `not_effective` → câu 6 Đúng | `terminateContract("HĐ-2026-123", CHAM_DUT)` | `rejects.toThrow` đúng thông báo câu 7; `updateContract` không được gọi |
| UT_UC1.28_05 | Dữ liệu TC_UC1.28_09: `terminatedOn: "2025-09-30"` < `effectiveFrom` → 8a Đúng | `terminateContract("HĐ-2025-120", { ...CHAM_DUT, terminatedOn: "2025-09-30" })` | `rejects.toThrow` đúng thông báo câu 9; `updateContract` không được gọi |
| UT_UC1.28_06 | Dữ liệu TC_UC1.28_10: `terminatedOn: "2027-09-30"` → 8a Sai, 8b Đúng (= `effectiveTo`) | `terminateContract("HĐ-2025-120", { ...CHAM_DUT, terminatedOn: "2027-09-30" })` | Như UT_UC1.28_05 |
| UT_UC1.28_07 | Dữ liệu TC_UC1.28_16: `HĐ-2025-121` `valid`, ngày hợp lệ → đi P1; `countValidContracts("CB2026121")` → `1` | `terminateContract("HĐ-2025-121", CHAM_DUT)` | Kết quả bằng `{ noValidContractLeft: false }`; `countValidContracts` được gọi với `"CB2026121"` |
| UT_UC1.28_08 | Dữ liệu TC_UC1.28_07: như UT_UC1.28_01 nhưng `reason: "   "` | `terminateContract("HĐ-2025-120", { ...CHAM_DUT, reason: "   " })` | `rejects.toThrow` thông báo câu 2 (theo đặc tả); tham số thứ hai của `expect` là thông điệp giải thích khi test không đạt |

##### Tổng hợp kiểm thử đơn vị của thành viên

**a) Kết quả chạy Vitest**

```text
 ✓ UT_UC1.25_01 Test_CreateContract_NhanSuChuaHopDong_TaoThanhCong 2ms
 ✓ UT_UC1.25_02 Test_CreateContract_NhanSuKhongTonTai_BaoLoi 1ms
 ✓ UT_UC1.25_03 Test_CreateContract_NhanSuConHopDongHieuLuc_BaoLoi 0ms
 ✓ UT_UC1.25_04 Test_CreateContract_LoaiHopDongNgungSuDung_BaoLoi 0ms
 ✓ UT_UC1.25_05 Test_CreateContract_NgayHetHanTruocNgayHieuLuc_BaoLoi 0ms
 ✓ UT_UC1.25_06 Test_CreateContract_SoHopDongDaTonTai_BaoLoi 0ms
 × UT_UC1.25_07 Test_CreateContract_ThoiHanThieu1NgayDuoiToiThieu_BaoLoi 7ms
   → promise resolved "{ employeeId: 'CB2026101', …(4) }" instead of rejecting
 × UT_UC1.25_08 Test_CreateContract_NgayHieuLucTrungNgayHetHanHopDongCu_BaoLoi 1ms
   → promise resolved "{ employeeId: 'CB2026102', …(4) }" instead of rejecting
 ✓ UT_UC1.27_01 Test_UpdateContract_HopDongChuaHieuLuc_SuaThanhCong 1ms
 ✓ UT_UC1.27_02 Test_UpdateContract_KhongTimThayHopDong_BaoLoi 0ms
 ✓ UT_UC1.27_03 Test_UpdateContract_HopDongDangHieuLuc_BaoLoi 0ms
 ✓ UT_UC1.27_04 Test_UpdateContract_HopDongHieuLucTuHomNay_BaoLoi 0ms
 ✓ UT_UC1.27_05 Test_UpdateContract_NgayHieuLucMoiLaHomNay_BaoLoi 0ms
 ✓ UT_UC1.27_06 Test_UpdateContract_SoHopDongTrungHopDongKhac_BaoLoi 0ms
 × UT_UC1.27_07 Test_UpdateContract_NgayHetHanTruocNgayHieuLuc_BaoLoi 1ms
   → promise resolved "{ id: 'HĐ-2026-130', …(5) }" instead of rejecting
 ✓ UT_UC1.28_01 Test_TerminateContract_HopDongDuyNhat_ChamDutVaBaoHetHopDong 0ms
 ✓ UT_UC1.28_02 Test_TerminateContract_LyDoRong_BaoLoi 0ms
 ✓ UT_UC1.28_03 Test_TerminateContract_KhongTimThayHopDong_BaoLoi 0ms
 ✓ UT_UC1.28_04 Test_TerminateContract_HopDongChuaHieuLuc_BaoLoi 0ms
 ✓ UT_UC1.28_05 Test_TerminateContract_NgayChamDutTruocNgayHieuLuc_BaoLoi 0ms
 ✓ UT_UC1.28_06 Test_TerminateContract_NgayChamDutBangNgayHetHan_BaoLoi 0ms
 ✓ UT_UC1.28_07 Test_TerminateContract_ConHopDongKhac_KhongBaoHetHopDong 0ms
 × UT_UC1.28_08 Test_TerminateContract_LyDoChiCoKhoangTrang_BaoLoi 0ms
   → promise resolved "{ noValidContractLeft: true }" instead of rejecting
 Test Files  1 failed (1)
      Tests  4 failed | 19 passed (23)
   Duration  438ms
```

**b) Độ bao phủ trên mã rút gọn**

```text
------------------------|---------|----------|---------|---------
File                    | % Stmts | % Branch | % Funcs | % Lines
------------------------|---------|----------|---------|---------
contracts.service.ts    |     100 |      100 |     100 |     100
------------------------|---------|----------|---------|---------
```

Công cụ xác nhận bộ test đạt **100% câu lệnh (C1)** và **100% nhánh (C2)**, khớp với kết quả tính tay ở phần hộp trắng. C3 = 100% được bảo đảm vì các ca phủ điều kiện con ở phần hộp trắng (UT_UC1.25_02/03 cho 2a/2b, UT_UC1.27_03/04 cho 5a/5b, UT_UC1.28_05/06 cho 8a/8b) đều đã được cài thành test.

**c) Sai khác giữa mã rút gọn và đặc tả**

Các mã lỗi dưới đây ghi nhận hành vi của hàm rút gọn khi chạy với stub; chưa xác nhận lỗi trên HRMS.

| Mã lỗi (ca phát hiện) | Mô tả và nguyên nhân | Đề xuất sửa |
| :--- | :--- | :--- |
| BUG_UC1.25_01<br>(UT_UC1.25_07, dữ liệu TC_UC1.25_19) | Tạo được hợp đồng loại L1 có thời hạn **12 tháng − 1 ngày** (`2026-10-10` – `2027-10-08`). Đặc tả yêu cầu thời hạn nằm trong khoảng tối thiểu – tối đa của loại hợp đồng (L1: 12–36 tháng). *Nguyên nhân:* Câu 7 chỉ so sánh ngày hết hạn với ngày hiệu lực, không dùng thời hạn tối thiểu / tối đa của loại hợp đồng `type` (phần dòng dữ liệu cũng cho thấy `type` chỉ được dùng ở câu 5). | Câu 7 kiểm tra ngày hết hạn nằm trong khoảng thời hạn tối thiểu – tối đa (`minMonths`, `maxMonths`) của loại hợp đồng (đoạn mã đề xuất bên dưới) |
| BUG_UC1.25_02<br>(UT_UC1.25_08, dữ liệu TC_UC1.25_21) | Tạo được HĐ mới cho CB2026102 có Ngày hiệu lực `24/10/2026` **trùng** ngày hết hạn HĐ cũ `HĐ-2025-102`. Đặc tả RB5 yêu cầu Ngày hiệu lực sau Ngày kết thúc HĐ cũ. *Nguyên nhân:* hàm không tra HĐ cũ của nhân sự (không có lời gọi CSDL nào lấy HĐ trước). | Thêm truy vấn HĐ gần nhất của nhân sự và so sánh với Ngày hiệu lực trước câu 9 |
| BUG_UC1.27_01<br>(UT_UC1.27_07, dữ liệu TC_UC1.27_17) | Sửa được HĐ `HĐ-2026-130` thành Ngày hết hạn `20/10/2025` **trước** Ngày hiệu lực `20/10/2026`. Đặc tả RB5 yêu cầu Ngày hết hạn sau Ngày hiệu lực, thời hạn 12–36 tháng và không trùng HĐ trước. *Nguyên nhân:* `updateContract` không có bước kiểm tra thời gian nào ngoài câu 7 (Ngày hiệu lực so với hôm nay); `data.effectiveTo` không được dùng ở điều kiện nào. | Thêm sau câu 8 cùng kiểm tra thời gian như `createContract` đã sửa |
| BUG_UC1.28_01<br>(UT_UC1.28_08, dữ liệu TC_UC1.28_07) | Chấp nhận lý do chấm dứt **chỉ gồm khoảng trắng** và chấm dứt hợp đồng. Đặc tả yêu cầu lý do bắt buộc, không tính khoảng trắng hai đầu. *Nguyên nhân:* Câu 1 dùng `!data.reason`, chuỗi `"   "` vẫn là giá trị đúng. | Câu 1 kiểm tra thêm `!data.reason.trim()` |

*Đề xuất sửa* (chưa áp dụng vào mã rút gọn; `db.findPreviousContract` là hàm CSDL mới cần bổ sung):

```ts
// Ngày hết hạn của thời hạn n tháng: from + n tháng − 1 ngày (dạng "yyyy-mm-dd")
function endOfTerm(from, months) {
  const d = new Date(from + "T00:00:00Z");
  d.setUTCMonth(d.getUTCMonth() + months);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

// createContract – thay câu 7 (BUG_UC1.25_01, BUG_UC1.25_02)
const prev = await db.findPreviousContract(employeeId, null);           // HĐ gần nhất của nhân sự
if (data.effectiveTo < endOfTerm(data.effectiveFrom, type.minMonths) ||
    data.effectiveTo > endOfTerm(data.effectiveFrom, type.maxMonths) ||
    (prev && data.effectiveFrom <= (prev.terminatedOn ?? prev.effectiveTo)))
  throw new Error("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước");

// updateContract – thêm sau câu 8 (BUG_UC1.27_01), với loại HĐ và HĐ trước của chính HĐ đang sửa
const type = await db.findActiveContractType(data.contractTypeId ?? contract.contractTypeId);
const prev = await db.findPreviousContract(contract.employeeId, contractId);
// … cùng điều kiện như createContract ở trên …

// terminateContract – câu 1 (BUG_UC1.28_01)
if (!data.reason || !data.reason.trim())
  throw new Error("Lý do chấm dứt không được để trống");
```

Sau khi sửa cần chạy lại bộ kiểm thử đơn vị của phân hệ (kiểm thử hồi quy) và bổ sung ca đơn vị cho TC_UC1.25_20, TC_UC1.27_18–20.

**Tổng hợp kiểm thử đơn vị – Ngô Đức Nam Khánh (2351060452)**

| Use Case | Đơn vị (hàm) | Số test | Đạt | Không đạt | Bao phủ câu lệnh / nhánh |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1.25 Thêm mới hợp đồng lao động | `createContract()` | 8 | 6 | 2 | 100% / 100% |
| 1.27 Chỉnh sửa hợp đồng lao động chưa có hiệu lực | `updateContract()` | 7 | 6 | 1 | 100% / 100% |
| 1.28 Chấm dứt hợp đồng lao động trước hạn | `terminateContract()` | 8 | 7 | 1 | 100% / 100% |
| **Tổng** | | **23** | **19** | **4** | |

#### Kiểm thử tự động

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.28-cham-dut-hop-dong.spec.ts`. Trong 21 ca hộp đen đã thiết kế: **9 đạt / 12 không đạt / 0 chưa có kết quả** trong báo cáo chạy (tỷ lệ đạt 42,9%).

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.28_01 | Chấm dứt HĐ "Chưa có hiệu lực" | HĐ: `HĐ-2026-123` ("Chưa có hiệu lực") | Không mở biểu mẫu; báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"; trạng thái HĐ không đổi. | `TC_UC1.28_01` (mục b) |
| TC_UC1.28_02 | Chấm dứt HĐ "Chờ gia hạn" | HĐ: `HĐ-2024-030` ("Chờ gia hạn") | Như TC_UC1.28_01. | `TC_UC1.28_02` (mục b) |
| TC_UC1.28_03 | Chấm dứt HĐ "Hết hiệu lực" | HĐ: `HĐ-2022-011` ("Hết hiệu lực") | Như TC_UC1.28_01. | `TC_UC1.28_03` (mục b) |
| TC_UC1.28_04 | Ngày chấm dứt để trống | Ngày chấm dứt: *(trống)* | Báo "Ngày chấm dứt trước hạn không được để trống"; không hiện hộp thoại; HĐ vẫn "Còn hiệu lực". | `TC_UC1.28_04` (mục b) |
| TC_UC1.28_05 | Ngày chấm dứt không có thật | Ngày chấm dứt: `31/09/2026` | Báo "Ngày chấm dứt trước hạn không hợp lệ"; không hiện hộp thoại; HĐ vẫn "Còn hiệu lực". | `TC_UC1.28_05` (mục b) |
| TC_UC1.28_06 | Lý do để trống | Lý do: *(trống)* | Báo "Lý do chấm dứt không được để trống"; không hiện hộp thoại; HĐ vẫn "Còn hiệu lực". | `TC_UC1.28_06` (mục b) |
| TC_UC1.28_07 | Lý do chỉ gồm khoảng trắng | Lý do: `"   "` (3 khoảng trắng) | Như TC_UC1.28_06. | `TC_UC1.28_07` (mục b) |
| TC_UC1.28_08 | Hủy ở hộp thoại xác nhận | Dữ liệu chuẩn | Hộp thoại đóng, không cập nhật; HĐ vẫn "Còn hiệu lực", không có ngày và lý do chấm dứt. | `TC_UC1.28_08` (mục b) |
| TC_UC1.28_09 | Ngày chấm dứt trước Ngày hiệu lực 1 ngày (min-) | Ngày chấm dứt: `30/09/2025` | Báo "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"; HĐ vẫn "Còn hiệu lực". | `TC_UC1.28_09` (mục b) |
| TC_UC1.28_10 | Ngày chấm dứt bằng Ngày hết hạn (max+) | Ngày chấm dứt: `30/09/2027` | Như TC_UC1.28_09. | `TC_UC1.28_10` (mục b) |
| TC_UC1.28_11 | Chấm dứt thành công – giá trị danh nghĩa | Dữ liệu chuẩn | Báo "Chấm dứt hợp đồng trước hạn thành công"; `HĐ-2025-120` chuyển "Hết hiệu lực", lưu Ngày chấm dứt `30/09/2026` và Lý do; trạng thái hợp đồng của CB2026120 cập nhật ("Chưa hợp đồng"); hiển thị thông báo xem xét UC 1.33 "Đánh dấu thôi việc nhân sự". | `TC_UC1.28_11` (mục b) |
| TC_UC1.28_12 | Chấm dứt đúng Ngày hiệu lực (min) | Ngày chấm dứt: `01/10/2025` | Như TC_UC1.28_11 (lưu Ngày chấm dứt `01/10/2025`). | `TC_UC1.28_12` (mục b) |
| TC_UC1.28_13 | Chấm dứt sau Ngày hiệu lực 1 ngày (min+) | Ngày chấm dứt: `02/10/2025` | Như TC_UC1.28_11 (lưu Ngày chấm dứt `02/10/2025`). | `TC_UC1.28_13` (mục b) |
| TC_UC1.28_14 | Chấm dứt trước Ngày hết hạn 2 ngày (max-) | Ngày chấm dứt: `28/09/2027` | Như TC_UC1.28_11 (lưu Ngày chấm dứt `28/09/2027`). | `TC_UC1.28_14` (mục b) |
| TC_UC1.28_15 | Chấm dứt trước Ngày hết hạn 1 ngày (max) | Ngày chấm dứt: `29/09/2027` | Như TC_UC1.28_11 (lưu Ngày chấm dứt `29/09/2027`). | `TC_UC1.28_15` (mục b) |
| TC_UC1.28_16 | Chấm dứt một trong hai HĐ đang áp dụng | HĐ: `HĐ-2025-121` (CB2026121 còn `HĐ-2026-122`); Ngày chấm dứt `30/09/2026`; Lý do `Nhân sự xin nghỉ việc theo nguyện vọng` | `HĐ-2025-121` chuyển "Hết hiệu lực", lưu ngày và lý do; `HĐ-2026-122` vẫn "Còn hiệu lực"; **không** hiển thị thông báo xem xét UC 1.33. | `TC_UC1.28_16` (mục b) |
| TC_UC1.28_17 | Ngày chấm dứt sai định dạng | Ngày chấm dứt: `2026-09-30` | Như TC_UC1.28_05. | `TC_UC1.28_17` (mục b) |
| TC_UC1.28_18 | HĐ bị xóa sau khi mở biểu mẫu | Dữ liệu chuẩn | Báo "Không tìm thấy hợp đồng"; không cập nhật, không hiển thị thông báo UC 1.33. | `TC_UC1.28_18` (mục b) |
| TC_UC1.28_19 | HĐ tự chuyển "Chờ gia hạn" giữa lúc mở biểu mẫu và lúc xác nhận | HĐ: `HĐ-2025-125`; Ngày chấm dứt `30/09/2026`; Lý do `Nhân sự xin nghỉ việc theo nguyện vọng` | Bước 3: `HĐ-2025-125` chuyển "Chờ gia hạn" (T5). Bước 4: báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"; HĐ vẫn "Chờ gia hạn", không lưu ngày và lý do chấm dứt. | `TC_UC1.28_19` (mục b) |
| TC_UC1.28_20 | Chấm dứt HĐ, nhân sự chỉ còn HĐ "Chưa có hiệu lực" | HĐ: `HĐ-2025-127` (CB2026126 còn `HĐ-2026-128` "Chưa có hiệu lực"); Ngày chấm dứt `30/09/2026`; Lý do `Nhân sự xin nghỉ việc theo nguyện vọng` | `HĐ-2025-127` chuyển "Hết hiệu lực", lưu ngày và lý do; `HĐ-2026-128` vẫn "Chưa có hiệu lực"; trạng thái hợp đồng của CB2026126 "Chưa hợp đồng"; **có** hiển thị thông báo xem xét UC 1.33. | `TC_UC1.28_20` (mục b) |
| TC_UC1.28_21 | Chấm dứt HĐ, nhân sự còn HĐ "Chờ gia hạn" | HĐ: `HĐ-2025-124` (CB2026124 còn `HĐ-2024-129` "Chờ gia hạn"); Ngày chấm dứt `30/09/2026`; Lý do `Nhân sự xin nghỉ việc theo nguyện vọng` | `HĐ-2025-124` chuyển "Hết hiệu lực", lưu ngày và lý do; `HĐ-2024-129` vẫn "Chờ gia hạn"; trạng thái hợp đồng của CB2026124 "Chờ gia hạn"; **không** hiển thị thông báo xem xét UC 1.33. | `TC_UC1.28_21` (mục b) |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.28: CHẤM DỨT HỢP ĐỒNG LAO ĐỘNG TRƯỚC HẠN (Ngô Đức Nam Khánh)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.28_01 … TC_UC1.28_21.
// sd() dời các ngày hợp lệ cùng số ngày chênh giữa ngày chạy và ngày mốc 09/10/2026.
import type { Page } from "@playwright/test";
import {
  contractRow,
  contractRowUi,
  ensureContractTypes,
  openContracts,
  sd,
  sdIso,
  setupStaff,
  staffContractStatus,
} from "./support/contracts";
import { sql } from "./support/db";
import { expect, expectMessage, expectMessageSoft, loginTccb, test, typeDate } from "./support/fixtures";

const API = process.env.API_URL ?? "http://localhost:3000";
const REASON = "Nhân sự xin nghỉ việc theo nguyện vọng";
/** Dữ liệu chuẩn: HĐ-2025-120 của CB2026120, Ngày chấm dứt 30/09/2026, Lý do, "Xác nhận". */
const STD = { contract: "HĐ-2025-120", date: "30/09/2026", reason: REASON };

const MSG = {
  onlyValid: "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực",
  dateEmpty: "Ngày chấm dứt trước hạn không được để trống",
  dateInvalid: "Ngày chấm dứt trước hạn không hợp lệ",
  reasonEmpty: "Lý do chấm dứt không được để trống",
  range: "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn",
  success: "Chấm dứt hợp đồng trước hạn thành công",
  uc133: "Đánh dấu thôi việc",
};

const OWNER: Record<string, string> = {
  "HĐ-2025-120": "CB2026120",
  "HĐ-2026-123": "CB2026122",
  "HĐ-2024-030": "CB2026021",
  "HĐ-2022-011": "CB2026010",
  "HĐ-2025-121": "CB2026121",
  "HĐ-2025-125": "CB2026125",
  "HĐ-2025-127": "CB2026126",
  "HĐ-2025-124": "CB2026124",
};

async function resetData() {
  await ensureContractTypes();
  await setupStaff("CB2026120", "Quách Văn An", "valid", [{ no: "HĐ-2025-120", from: "01/10/2025", to: "30/09/2027", status: "valid" }]);
  await setupStaff("CB2026122", "Lò Thị Bích", "not_effective", [{ no: "HĐ-2026-123", signed: "01/10/2026", from: "20/10/2026", to: "19/10/2028", status: "not_effective" }]);
  await setupStaff("CB2026021", "Mai Văn Sơn", "renewal_wait", [{ no: "HĐ-2024-030", from: "01/11/2024", to: "31/10/2026", status: "renewal_wait" }]);
  await setupStaff("CB2026010", "Tạ Thị Uyên", "expired", [{ no: "HĐ-2022-011", from: "01/01/2023", to: "31/12/2024", status: "expired" }]);
  await setupStaff("CB2026121", "Ninh Văn Cảnh", "valid", [
    { no: "HĐ-2025-121", from: "01/10/2025", to: "30/09/2027", status: "valid" },
    { no: "HĐ-2026-122", from: "01/01/2026", to: "31/12/2027", status: "valid" },
  ]);
}

const form = (page: Page) => page.getByRole("dialog", { name: "Chấm dứt hợp đồng trước hạn" });
const confirm = (page: Page) => page.getByRole("alertdialog", { name: "Xác nhận chấm dứt hợp đồng" });
const terminateBtn = (page: Page, no: string) => contractRowUi(page, no).getByRole("button", { name: "Chấm dứt trước hạn" });

/** Bước 1–2: mở tab Hợp đồng, nhấn "Chấm dứt trước hạn" trên dòng HĐ. */
async function openTerminate(page: Page, no: string) {
  await openContracts(page, OWNER[no]!);
  await expect(contractRowUi(page, no)).toBeVisible();
  await terminateBtn(page, no).click();
}

/** Bước 3: nhập Ngày chấm dứt, Lý do; nhấn "Xác nhận" trên biểu mẫu. */
async function fillAndSubmit(page: Page, date: string, reason: string) {
  await expect(form(page)).toBeVisible();
  await typeDate(form(page).locator('input[name="terminatedOn"]'), sd(date));
  await form(page).locator('textarea[name="reason"]').fill(reason);
  await form(page).getByRole("button", { name: "Xác nhận" }).click();
}

async function expectStillValid(no = STD.contract) {
  const r = await contractRow(no);
  expect([r.status, r.terminated_on, r.termination_reason], 'HĐ vẫn "Còn hiệu lực", không có ngày/lý do chấm dứt').toEqual(["valid", null, null]);
}

test.describe("UC 1.28 – Chấm dứt hợp đồng lao động trước hạn", () => {
  test.beforeEach(async ({ page }) => {
    await resetData(); // khôi phục HĐ về "Còn hiệu lực" trước mỗi ca
    await loginTccb(page);
  });

  for (const [id, title, no, status] of [
    ["TC_UC1.28_01", "Chấm dứt HĐ \"Chưa có hiệu lực\"", "HĐ-2026-123", "not_effective"],
    ["TC_UC1.28_02", "Chấm dứt HĐ \"Chờ gia hạn\"", "HĐ-2024-030", "renewal_wait"],
    ["TC_UC1.28_03", "Chấm dứt HĐ \"Hết hiệu lực\"", "HĐ-2022-011", "expired"],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openContracts(page, OWNER[no]!);
      await expect(contractRowUi(page, no)).toBeVisible();
      const btn = terminateBtn(page, no);
      if (await btn.count()) await btn.click();
      else test.info().annotations.push({ type: "Ghi chú", description: 'Dòng HĐ không có nút "Chấm dứt trước hạn"' });
      await expect(form(page), "không mở biểu mẫu").toBeHidden();
      await expectMessage(page, MSG.onlyValid);
      expect((await contractRow(no)).status, "trạng thái HĐ không đổi").toBe(status);
    });
  }

  const invalid: Array<[string, string, { date?: string; reason?: string }, string, boolean]> = [
    // [mã, tên, thay đổi, thông báo, lỗi phải báo trước hộp thoại xác nhận?]
    ["TC_UC1.28_04", "Ngày chấm dứt để trống", { date: "" }, MSG.dateEmpty, true],
    ["TC_UC1.28_05", "Ngày chấm dứt không có thật", { date: "31/09/2026" }, MSG.dateInvalid, true],
    ["TC_UC1.28_06", "Lý do để trống", { reason: "" }, MSG.reasonEmpty, true],
    ["TC_UC1.28_07", "Lý do chỉ gồm khoảng trắng", { reason: "   " }, MSG.reasonEmpty, true],
    ["TC_UC1.28_09", "Ngày chấm dứt trước Ngày hiệu lực 1 ngày (min-)", { date: "30/09/2025" }, MSG.range, false],
    ["TC_UC1.28_10", "Ngày chấm dứt bằng Ngày hết hạn (max+)", { date: "30/09/2027" }, MSG.range, false],
    ["TC_UC1.28_17", "Ngày chấm dứt sai định dạng", { date: "2026-09-30" }, MSG.dateInvalid, true],
  ];
  for (const [id, title, change, message, beforeConfirm] of invalid) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openTerminate(page, STD.contract);
      await fillAndSubmit(page, change.date ?? STD.date, change.reason ?? STD.reason);
      if (beforeConfirm) {
        await expectMessage(page, message);
        await expect(confirm(page), "không hiện hộp thoại").toBeHidden();
      } else {
        // Lỗi thời hạn do hệ thống kiểm tra khi lưu – chọn "Xác nhận" ở hộp thoại
        if (await confirm(page).isVisible()) await confirm(page).getByRole("button", { name: "Xác nhận" }).click();
        await expectMessage(page, message);
      }
      await expectStillValid();
    });
  }

  test("TC_UC1.28_08 – Hủy ở hộp thoại xác nhận", async ({ page }) => {
    await openTerminate(page, STD.contract);
    await fillAndSubmit(page, STD.date, STD.reason);
    await expect(confirm(page)).toBeVisible();
    await confirm(page).getByRole("button", { name: "Hủy" }).click();
    await expect(confirm(page), "hộp thoại đóng").toBeHidden();
    await expectStillValid();
  });

  const ok: Array<[string, string, string]> = [
    ["TC_UC1.28_11", "Chấm dứt thành công – giá trị danh nghĩa", STD.date],
    ["TC_UC1.28_12", "Chấm dứt đúng Ngày hiệu lực (min)", "01/10/2025"],
    ["TC_UC1.28_13", "Chấm dứt sau Ngày hiệu lực 1 ngày (min+)", "02/10/2025"],
    ["TC_UC1.28_14", "Chấm dứt trước Ngày hết hạn 2 ngày (max-)", "28/09/2027"],
    ["TC_UC1.28_15", "Chấm dứt trước Ngày hết hạn 1 ngày (max)", "29/09/2027"],
  ];
  for (const [id, title, date] of ok) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openTerminate(page, STD.contract);
      await fillAndSubmit(page, date, STD.reason);
      await expect(confirm(page)).toBeVisible();
      await confirm(page).getByRole("button", { name: "Xác nhận" }).click();
      await expectMessageSoft(page, MSG.success);
      const r = await contractRow(STD.contract);
      expect(r.status, 'HĐ chuyển "Hết hiệu lực"').toBe("expired");
      expect(r.terminated_on, "lưu Ngày chấm dứt").toBe(sdIso(date));
      expect(r.termination_reason, "lưu Lý do").toBe(STD.reason);
      expect.soft((await staffContractStatus("CB2026120")).contract_status, 'nhân sự "Chưa hợp đồng"').toBe("none");
      // Thông báo xem xét UC 1.33 "Đánh dấu thôi việc nhân sự"
      await expect(page.getByRole("alertdialog").filter({ hasText: MSG.uc133 })).toBeVisible();
    });
  }

  test("TC_UC1.28_16 – Chấm dứt một trong hai HĐ đang áp dụng", async ({ page }) => {
    await openTerminate(page, "HĐ-2025-121");
    await fillAndSubmit(page, STD.date, STD.reason);
    await confirm(page).getByRole("button", { name: "Xác nhận" }).click();
    await expect.poll(async () => (await contractRow("HĐ-2025-121")).status).toBe("expired");
    const r = await contractRow("HĐ-2025-121");
    expect([r.terminated_on, r.termination_reason]).toEqual([sdIso(STD.date), STD.reason]);
    expect((await contractRow("HĐ-2026-122")).status, 'HĐ-2026-122 vẫn "Còn hiệu lực"').toBe("valid");
    await page.waitForTimeout(1500);
    await expect(page.getByRole("alertdialog").filter({ hasText: MSG.uc133 }), "không hiển thị thông báo xem xét UC 1.33").toHaveCount(0);
  });

  test("TC_UC1.28_18 – HĐ bị xóa sau khi mở biểu mẫu", async ({ page }) => {
    await openTerminate(page, STD.contract);
    await fillAndSubmit(page, STD.date, STD.reason);
    await expect(confirm(page)).toBeVisible();
    await sql("delete from employment_contracts where contract_no = $1", [STD.contract]); // phiên khác xóa HĐ
    await confirm(page).getByRole("button", { name: "Xác nhận" }).click();
    await expectMessage(page, "Không tìm thấy hợp đồng");
    expect(await contractRow(STD.contract), "không tạo lại / cập nhật HĐ").toBeNull();
    await page.waitForTimeout(1500);
    await expect(page.getByRole("alertdialog").filter({ hasText: MSG.uc133 }), "không hiển thị thông báo UC 1.33").toHaveCount(0);
  });

  test("TC_UC1.28_19 – HĐ tự chuyển \"Chờ gia hạn\" giữa lúc mở biểu mẫu và lúc xác nhận", async ({ page }) => {
    // Bước 1: "hôm nay" 08/10/2026 – HĐ còn 31 ngày (hết hạn 08/11/2026), "Còn hiệu lực".
    // Kịch bản chạy với "hôm nay" 09/10/2026 (đã dời Δ) nên HĐ được đặt hết hạn 09/11/2026 (r = 31).
    await setupStaff("CB2026125", "Nhân sự kiểm thử 12819", "valid", [{ no: "HĐ-2025-125", from: "10/11/2025", to: "09/11/2026", status: "valid" }]);
    await openTerminate(page, "HĐ-2025-125");
    await fillAndSubmit(page, STD.date, STD.reason);
    await expect(confirm(page)).toBeVisible();
    // Bước 3: sang ngày hôm sau (r = 30). Không đổi được đồng hồ máy chủ khi đang chạy: lùi các mốc ngày của HĐ
    // 1 ngày (tương đương đồng hồ tiến 1 ngày) rồi chạy job cập nhật trạng thái HĐ của hệ thống (UC 1.34).
    test.info().annotations.push({ type: "Ghi chú", description: "Bước 3: lùi mốc ngày HĐ-2025-125 1 ngày + POST /api/jobs/contract-status/run" });
    await sql("update employment_contracts set effective_from = effective_from - 1, effective_to = effective_to - 1 where contract_no = 'HĐ-2025-125'");
    expect((await page.request.post(`${API}/api/jobs/contract-status/run`)).ok(), "chạy job trạng thái HĐ").toBeTruthy();
    expect((await contractRow("HĐ-2025-125")).status, 'Bước 3: HĐ-2025-125 chuyển "Chờ gia hạn" (T5)').toBe("renewal_wait");
    await confirm(page).getByRole("button", { name: "Xác nhận" }).click();
    await expectMessage(page, MSG.onlyValid);
    const r = await contractRow("HĐ-2025-125");
    expect([r.status, r.terminated_on, r.termination_reason], 'HĐ vẫn "Chờ gia hạn", không lưu ngày và lý do').toEqual(["renewal_wait", null, null]);
  });

  test("TC_UC1.28_20 – Chấm dứt HĐ, nhân sự chỉ còn HĐ \"Chưa có hiệu lực\"", async ({ page }) => {
    await setupStaff("CB2026126", "Nhân sự kiểm thử 12820", "valid", [
      { no: "HĐ-2025-127", from: "01/10/2025", to: "30/09/2027", status: "valid" },
      { no: "HĐ-2026-128", signed: "01/10/2026", from: "01/10/2027", to: "30/09/2029", status: "not_effective" },
    ]);
    await openTerminate(page, "HĐ-2025-127");
    await fillAndSubmit(page, STD.date, STD.reason);
    await confirm(page).getByRole("button", { name: "Xác nhận" }).click();
    await expectMessageSoft(page, MSG.success);
    const r = await contractRow("HĐ-2025-127");
    expect([r.status, r.terminated_on, r.termination_reason]).toEqual(["expired", sdIso(STD.date), STD.reason]);
    expect((await contractRow("HĐ-2026-128")).status, 'HĐ-2026-128 vẫn "Chưa có hiệu lực"').toBe("not_effective");
    expect((await staffContractStatus("CB2026126")).contract_status, 'CB2026126 "Chưa hợp đồng"').toBe("none");
    await expect(page.getByRole("alertdialog").filter({ hasText: MSG.uc133 }), "có thông báo xem xét UC 1.33").toBeVisible();
  });

  test("TC_UC1.28_21 – Chấm dứt HĐ, nhân sự còn HĐ \"Chờ gia hạn\"", async ({ page }) => {
    await setupStaff("CB2026124", "Nhân sự kiểm thử 12821", "valid", [
      { no: "HĐ-2025-124", from: "01/10/2025", to: "30/09/2027", status: "valid" },
      { no: "HĐ-2024-129", from: "01/11/2024", to: "31/10/2026", status: "renewal_wait" },
    ]);
    await openTerminate(page, "HĐ-2025-124");
    await fillAndSubmit(page, STD.date, STD.reason);
    await confirm(page).getByRole("button", { name: "Xác nhận" }).click();
    await expectMessageSoft(page, MSG.success);
    const r = await contractRow("HĐ-2025-124");
    expect([r.status, r.terminated_on, r.termination_reason]).toEqual(["expired", sdIso(STD.date), STD.reason]);
    expect((await contractRow("HĐ-2024-129")).status, 'HĐ-2024-129 vẫn "Chờ gia hạn"').toBe("renewal_wait");
    expect((await staffContractStatus("CB2026124")).contract_status, 'CB2026124 "Chờ gia hạn"').toBe("renewal_wait");
    await page.waitForTimeout(1500);
    await expect(page.getByRole("alertdialog").filter({ hasText: MSG.uc133 }), "không hiển thị thông báo UC 1.33").toHaveCount(0);
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.28_01 | Không đạt | 9.9 | Không thấy thông báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực". Hệ thống hiển thị: (không có thông báo nào) *Ghi chú:* Dòng HĐ không có nút "Chấm dứt trước hạn" |
| TC_UC1.28_02 | Không đạt | 10.7 | Không thấy thông báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực". Hệ thống hiển thị: (không có thông báo nào) *Ghi chú:* Dòng HĐ không có nút "Chấm dứt trước hạn" |
| TC_UC1.28_03 | Không đạt | 9.9 | Không thấy thông báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực". Hệ thống hiển thị: (không có thông báo nào) *Ghi chú:* Dòng HĐ không có nút "Chấm dứt trước hạn" |
| TC_UC1.28_04 | Đạt | 3.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.28_05 | Không đạt | 10.9 | Không thấy thông báo "Ngày chấm dứt trước hạn không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.28_06 | Đạt | 3.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.28_07 | Đạt | 3.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.28_08 | Đạt | 3.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.28_09 | Đạt | 3.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.28_10 | Đạt | 3.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.28_11 | Không đạt | 10.8 | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") |
| TC_UC1.28_12 | Không đạt | 10.9 | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") |
| TC_UC1.28_13 | Không đạt | 11.2 | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") |
| TC_UC1.28_14 | Không đạt | 11.4 | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") |
| TC_UC1.28_15 | Không đạt | 10.9 | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") |
| TC_UC1.28_16 | Đạt | 5.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.28_17 | Không đạt | 10.3 | Không thấy thông báo "Ngày chấm dứt trước hạn không hợp lệ". Hệ thống hiển thị: "Ngày không hợp lệ" |
| TC_UC1.28_18 | Đạt | 5.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.28_19 | Đạt | 3.8 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Bước 3: lùi mốc ngày HĐ-2025-125 1 ngày + POST /api/jobs/contract-status/run |
| TC_UC1.28_20 | Không đạt | 10.5 | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • CB2026126 "Chưa hợp đồng" (Expected: "none"; Received: "not_effective") |
| TC_UC1.28_21 | Không đạt | 12.2 | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) |

**d) Các ca không đạt – đối chiếu mong đợi và thực tế** (12 ca)

| Mã ca | Kết quả mong đợi (bảng hộp đen) | Kết quả thực tế (hệ thống) |
| :--- | :--- | :--- |
| TC_UC1.28_01 | Không mở biểu mẫu; báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"; trạng thái HĐ không đổi. | Không thấy thông báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.28_02 | Như TC_UC1.28_01. | Không thấy thông báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.28_03 | Như TC_UC1.28_01. | Không thấy thông báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.28_05 | Báo "Ngày chấm dứt trước hạn không hợp lệ"; không hiện hộp thoại; HĐ vẫn "Còn hiệu lực". | Không thấy thông báo "Ngày chấm dứt trước hạn không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.28_11 | Báo "Chấm dứt hợp đồng trước hạn thành công"; `HĐ-2025-120` chuyển "Hết hiệu lực", lưu Ngày chấm dứt `30/09/2026` và Lý do; trạng thái hợp đồng của CB2026120 cập nhật ("Chưa hợp đồng"); hiển thị thông báo xem xét UC 1.33 "Đánh dấu thôi việc nhân sự". | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") |
| TC_UC1.28_12 | Như TC_UC1.28_11 (lưu Ngày chấm dứt `01/10/2025`). | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") |
| TC_UC1.28_13 | Như TC_UC1.28_11 (lưu Ngày chấm dứt `02/10/2025`). | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") |
| TC_UC1.28_14 | Như TC_UC1.28_11 (lưu Ngày chấm dứt `28/09/2027`). | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") |
| TC_UC1.28_15 | Như TC_UC1.28_11 (lưu Ngày chấm dứt `29/09/2027`). | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") |
| TC_UC1.28_17 | Như TC_UC1.28_05. | Không thấy thông báo "Ngày chấm dứt trước hạn không hợp lệ". Hệ thống hiển thị: "Ngày không hợp lệ" |
| TC_UC1.28_20 | `HĐ-2025-127` chuyển "Hết hiệu lực", lưu ngày và lý do; `HĐ-2026-128` vẫn "Chưa có hiệu lực"; trạng thái hợp đồng của CB2026126 "Chưa hợp đồng"; **có** hiển thị thông báo xem xét UC 1.33. | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • CB2026126 "Chưa hợp đồng" (Expected: "none"; Received: "not_effective") |
| TC_UC1.28_21 | `HĐ-2025-124` chuyển "Hết hiệu lực", lưu ngày và lý do; `HĐ-2024-129` vẫn "Chờ gia hạn"; trạng thái hợp đồng của CB2026124 "Chờ gia hạn"; **không** hiển thị thông báo xem xét UC 1.33. | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✘  181 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_01 – Chấm dứt HĐ "Chưa có hiệu lực" (9.9s)
  ✘  182 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_02 – Chấm dứt HĐ "Chờ gia hạn" (10.7s)
  ✘  183 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_03 – Chấm dứt HĐ "Hết hiệu lực" (9.9s)
  ✓  184 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_04 – Ngày chấm dứt để trống (3.3s)
  ✘  185 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_05 – Ngày chấm dứt không có thật (10.9s)
  ✓  186 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_06 – Lý do để trống (3.6s)
  ✓  187 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_07 – Lý do chỉ gồm khoảng trắng (3.6s)
  ✓  188 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_09 – Ngày chấm dứt trước Ngày hiệu lực 1 ngày (min-) (3.9s)
  ✓  189 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_10 – Ngày chấm dứt bằng Ngày hết hạn (max+) (3.8s)
  ✘  190 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_17 – Ngày chấm dứt sai định dạng (10.3s)
  ✓  191 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_08 – Hủy ở hộp thoại xác nhận (3.9s)
  ✘  192 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_11 – Chấm dứt thành công – giá trị danh nghĩa (10.8s)
  ✘  193 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_12 – Chấm dứt đúng Ngày hiệu lực (min) (10.9s)
  ✘  194 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_13 – Chấm dứt sau Ngày hiệu lực 1 ngày (min+) (11.2s)
  ✘  195 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_14 – Chấm dứt trước Ngày hết hạn 2 ngày (max-) (11.4s)
  ✘  196 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_15 – Chấm dứt trước Ngày hết hạn 1 ngày (max) (10.9s)
  ✓  197 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_16 – Chấm dứt một trong hai HĐ đang áp dụng (5.4s)
  ✓  198 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_18 – HĐ bị xóa sau khi mở biểu mẫu (5.0s)
  ✓  199 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_19 – HĐ tự chuyển "Chờ gia hạn" giữa lúc mở biểu mẫu và lúc xác nhận (3.8s)
  ✘  200 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_20 – Chấm dứt HĐ, nhân sự chỉ còn HĐ "Chưa có hiệu lực" (10.5s)
  ✘  201 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_21 – Chấm dứt HĐ, nhân sự còn HĐ "Chờ gia hạn" (12.2s)
```

**Nhận xét – lỗi phát hiện**

- **TC_UC1.28_01 – 03:** dòng HĐ không "Còn hiệu lực" không có nút "Chấm dứt trước hạn" nên không có thông báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" (hệ thống ẩn chức năng thay vì báo).
- **TC_UC1.28_05:** ngày không có thật bị trình duyệt chặn (thông báo tiếng Anh).
- **TC_UC1.28_11 – 15:** HĐ chuyển "Hết hiệu lực", lưu đúng ngày và lý do, có thông báo xem xét UC 1.33; nhưng thông báo là "Đã chấm dứt hợp đồng trước hạn" (đặc tả: "Chấm dứt hợp đồng trước hạn thành công") và trạng thái hợp đồng của nhân sự là "Hết hiệu lực" thay cho "Chưa hợp đồng".
- **Ca bổ sung (TC_UC1.28_17–21):** ngày sai định dạng báo "Ngày không hợp lệ" chung (TC_17). Đạt: HĐ bị xóa sau khi mở biểu mẫu (TC_18); TC_19 mô phỏng sang ngày hôm sau bằng job trạng thái HĐ – HĐ chuyển "Chờ gia hạn" và việc chấm dứt bị chặn đúng. TC_20: nhân sự chỉ còn HĐ "Chưa có hiệu lực" thì trạng thái HĐ của nhân sự là "Chưa có hiệu lực" thay vì "Chưa hợp đồng"; TC_21 lưu đúng, chỉ sai câu thông báo ("Đã chấm dứt hợp đồng trước hạn").
