**Ngô Đức Nam Khánh – 2351060452**

**Phân hệ: Hợp đồng Lao động & Khen thưởng - Kỷ luật**

**Đặc tả chức năng và kiểm thử hộp đen**

*Quy ước ký hiệu dùng chung trong tài liệu:*
- `X1, X2…`: biến đầu vào của chức năng; `X*-V*`: vùng dữ liệu **hợp lệ**; `X*-N*`: vùng dữ liệu **không hợp lệ**.
- `RB1, RB2…`: ràng buộc liên trường và thứ tự kiểm tra; `C* / A* / R*`: điều kiện / hành động / luật trong bảng quyết định.
- Giá trị biên: `min` (cận dưới), `nom` (giá trị danh nghĩa ở giữa khoảng), `max` (cận trên); dấu `-/+` là lệch 1 bước ra ngoài hoặc vào trong biên (`min-`, `min+`, `max-`, `max+`). Khoảng chỉ có một cận thì `nom` lấy giá trị đại diện của vùng hợp lệ; `nom` trùng một giá trị biên thì ghi rõ và không tính thêm.
- Sơ đồ chuyển trạng thái: `S*` (trạng thái), `SK*` (sự kiện tác động), `T*` (chuyển tiếp hợp lệ).
- `HĐ`: hợp đồng lao động; `r` = Ngày hết hạn của HĐ đang áp dụng − hôm nay (ngày); `k` = số lần nhân sự ký loại HĐ đã chọn, **tính cả lần đang tạo**.

---

**1.25. Use Case: Thêm mới hợp đồng lao động**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.25: THÊM MỚI HỢP ĐỒNG LAO ĐỘNG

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


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.25: THÊM MỚI HỢP ĐỒNG LAO ĐỘNG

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


**1.27. Use Case: Chỉnh sửa hợp đồng lao động chưa có hiệu lực**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.27: CHỈNH SỬA HỢP ĐỒNG LAO ĐỘNG CHƯA CÓ HIỆU LỰC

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


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.27: CHỈNH SỬA HỢP ĐỒNG LAO ĐỘNG CHƯA CÓ HIỆU LỰC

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


**1.28. Use Case: Chấm dứt hợp đồng lao động trước hạn**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.28: CHẤM DỨT HỢP ĐỒNG LAO ĐỘNG TRƯỚC HẠN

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


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.28: CHẤM DỨT HỢP ĐỒNG LAO ĐỘNG TRƯỚC HẠN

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
