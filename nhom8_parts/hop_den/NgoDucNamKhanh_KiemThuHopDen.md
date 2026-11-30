**Ngô Đức Nam Khánh – 2351060452**

**Phân hệ: Hợp đồng Lao động & Khen thưởng - Kỷ luật**

**Đặc tả chức năng và kiểm thử hộp đen**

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

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu. Ký hiệu r = Ngày hết hạn của HĐ đang áp dụng − hôm nay (ngày); k = số lần nhân sự ký loại HĐ đã chọn, **tính cả lần đang tạo**.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Mã nhân sự | Chuỗi ký tự | Có | Mã của một hồ sơ nhân sự đã có trong CSDL | Nếu nhân sự đang có HĐ áp dụng: `r ≤ thoiGianChoGiaHan` (L1: `r ≤ 30`) | Trạng thái hợp đồng của nhân sự là "Chưa hợp đồng" hoặc "Chờ gia hạn" (không phải "Còn hiệu lực") | Trống, không tồn tại hoặc "Còn hiệu lực": "Không thể tạo hợp đồng mới" (E1), use case kết thúc |
| X2 | Loại hợp đồng | Danh sách chọn (hiện mọi loại đã cấu hình, loại ngừng sử dụng có ghi chú "ngừng sử dụng" – *giả định*) | Có | Loại đang sử dụng | `k ≤ 1 + số lần gia hạn tối đa` (L1: `k ≤ 2`) | – | Ngừng sử dụng: "Loại hợp đồng đã ngừng sử dụng" *(giả định, theo mã nguồn)*; vượt số lần ký: "Vui lòng chọn loại hợp đồng khác." (E2) |
| X3 | Số HĐ | Chuỗi ký tự | Có | Chỉ gồm chữ in hoa (kể cả `Đ`), chữ số, dấu `-` và `/` *(giả định)* | – (đặc tả không giới hạn độ dài) | Duy nhất: chưa HĐ nào dùng số này; khoảng trắng hai đầu được cắt bỏ trước khi kiểm tra *(giả định)* | Trống (kể cả chỉ gồm khoảng trắng): "Số hợp đồng không được để trống"; ký tự khác: "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /" *(giả định)*; trùng: "Số hợp đồng đã tồn tại" |
| X4 | Ngày ký | Ngày `dd/mm/yyyy` | Có | Ngày có thật trên lịch, đúng định dạng | `Ngày ký ≤ hôm nay` | Không ràng buộc với Ngày hiệu lực | Trống: "Ngày ký không được để trống" *(giả định)*; không có thật: "Ngày ký không hợp lệ" *(giả định)*; sau hôm nay: "Ngày ký không được trong tương lai" |
| X5 | Ngày hiệu lực | Ngày `dd/mm/yyyy` | Có | Ngày có thật trên lịch, đúng định dạng | Nếu nhân sự đã có HĐ: `Ngày hiệu lực > Ngày kết thúc HĐ cũ` | So với hôm nay quyết định trạng thái HĐ mới: `≤ hôm nay` → "Còn hiệu lực", `> hôm nay` → "Chưa có hiệu lực" (không phải lỗi) | Trống: "Ngày hiệu lực không được để trống" *(giả định)*; không có thật: "Ngày hiệu lực không hợp lệ" *(giả định)*; không sau HĐ cũ: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3) |
| X6 | Ngày hết hạn | Ngày `dd/mm/yyyy` | Có | Ngày có thật trên lịch, đúng định dạng; sau Ngày hiệu lực | Thời hạn N tháng có `Ngày hết hạn = Ngày hiệu lực + N tháng − 1 ngày`; `min ≤ N ≤ max` của loại đã chọn, tức `Ngày hiệu lực + 12 tháng − 1 ngày ≤ Ngày hết hạn ≤ Ngày hiệu lực + 36 tháng − 1 ngày` (L1) | – | Trống: "Ngày hết hạn không được để trống" *(giả định)*; không có thật: "Ngày hết hạn không hợp lệ" *(giả định)*; không sau Ngày hiệu lực hoặc ngoài khoảng: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3) |
| X7 | Đơn vị công tác theo HĐ | Chọn trên cây cơ cấu tổ chức (cây chỉ hiện đơn vị đang hoạt động – *giả định*) | Có | Một đơn vị trên cây | – | – | "Vui lòng chọn đơn vị công tác" *(giả định)* |
| X8 | Nội dung hợp đồng | Rich text editor | Không *(giả định)* | Tự do: điều khoản, mô tả công việc, quyền lợi | – | – | – |
| X9 | File PDF bản HĐ giấy | Tải tệp lên | Không *(giả định)* | Tệp `.pdf` *(giả định)* | – | – | "Chỉ chấp nhận tệp PDF" *(giả định)* |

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
| Một trường X3–X9 sai ở biểu mẫu | Thông báo của trường sai đầu tiên (bảng b), giữ dữ liệu đã nhập | Không thay đổi |
| Thời hạn sai, Ngày hết hạn không sau Ngày hiệu lực, hoặc trùng thời gian HĐ cũ | "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3) | Không thay đổi |
| Số HĐ đã tồn tại | "Số hợp đồng đã tồn tại" | Không thay đổi |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.25: THÊM MỚI HỢP ĐỒNG LAO ĐỘNG

*Cách làm:* xét lần lượt từng biến X1–X9 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (loại ký tự, ngày có thật hay không, đã có / chưa có trong CSDL, trạng thái…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc so sánh trên miền có thứ tự (ngày, số ngày, số lần); (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**. Ngày thực hiện kiểm thử (hôm nay) là `09/10/2026`. *Quy ước `nom`:* khoảng đóng hai phía thì `nom` = (min + max) / 2; ràng buộc chỉ có một cận thì không tính được (min + max) / 2 nên `nom` lấy **giá trị đại diện của vùng hợp lệ** trong bảng phân vùng; `nom` trùng một giá trị biên thì ghi rõ và không tính thêm. Mỗi *Kết luận biến* chốt: số vùng (hợp lệ / không hợp lệ), số giá trị biên, số luật → số giá trị kiểm thử.

*Lưu ý về ngày:* mọi giá trị biên ngày (và r) tính theo **ngày chạy thực tế**; các bảng dưới đây dùng hôm nay = `09/10/2026` làm ví dụ, khi chạy lại phải dịch mọi ngày trong dữ liệu theo ngày chạy (giữ nguyên khoảng cách so với hôm nay).

**a) Xét biến X1 – Mã nhân sự**

*Ràng buộc:* bắt buộc; đã có trong CSDL; trạng thái hợp đồng của nhân sự không phải "Còn hiệu lực", tức chưa có HĐ đang áp dụng hoặc HĐ đang áp dụng còn `r ≤ 30` ngày.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | Nhân sự "Chưa hợp đồng" | Có | `CB2026101` | Sang bước chọn Loại hợp đồng |
| X1-V2 | Nhân sự "Chờ gia hạn" (HĐ đang áp dụng còn `0 ≤ r ≤ 30`) | Có | `CB2026102` (r = 15) | Sang bước chọn Loại hợp đồng |
| X1-N1 | Để trống | Không | *(trống)* | E1 |
| X1-N2 | Mã không có trong CSDL | Không | `CB9999999` | E1 |
| X1-N3 | Nhân sự "Còn hiệu lực" (r > 30) | Không | `CB2026105` (r = 31) | E1 |

*Giá trị biên* của r (r = Ngày hết hạn HĐ đang áp dụng − 09/10/2026, bước 1 ngày). X1-V2 là khoảng **đóng** `[0, 30]`: cận trên `r ≤ 30` tách hợp lệ / không hợp lệ (X1-N3); cận dưới `r ≥ 0` tách hai vùng **hợp lệ** X1-V2 ("Chờ gia hạn") và X1-V1 (r = −1: HĐ vừa hết hạn hôm qua, nhân sự về "Chưa hợp đồng"). `nom` = (0 + 30) / 2 = 15 (CB2026102).

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| −1 (hết hạn `08/10/2026`, thuộc X1-V1) | 0 (hết hạn `09/10/2026`) | 1 (hết hạn `10/10/2026`) | 15 (hết hạn `24/10/2026`) | 29 (hết hạn `07/11/2026`) | 30 (hết hạn `08/11/2026`) | 31 (hết hạn `09/11/2026`, trùng X1-N3) |

*Giải thích:* cận dưới không làm đổi kết quả hợp lệ / không hợp lệ nhưng là nơi hệ thống dễ sai khi tính trạng thái (HĐ hết hạn **hôm nay** vẫn đang áp dụng, r = 0; HĐ hết hạn hôm qua đã "Hết hiệu lực", r = −1), nên vẫn thử `min-`, `min`, `min+`. Ở r = −1, HĐ cũ không còn áp dụng nhưng vẫn là "HĐ cũ" của RB5 nên Ngày hiệu lực mới phải sau `08/10/2026`.

*Bảng quyết định của biến X1:*

- **C1:** Mã có nhập. **C2:** Mã có trong CSDL. **C3:** Nhân sự không "Còn hiệu lực" (chưa có HĐ đang áp dụng hoặc `r ≤ 30`).
- **A1:** Báo "Không thể tạo hợp đồng mới" (E1). **A2:** Mã hợp lệ, sang bước chọn Loại hợp đồng.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A1 | A1 | A2 |
| Giá trị kiểm thử lấy từ | X1-N1 (trống) | X1-N2 | max+ = 31 (X1-N3) | X1-V1 `CB2026101` và min- = −1 (thuộc X1-V1); X1-V2 với min = 0, min+ = 1, nom = 15, max- = 29, max = 30 |
| Số giá trị | 1 | 1 | 1 | 7 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → 8 = 2³.

*Kết luận biến X1:* 5 vùng (2 hợp lệ, 3 không hợp lệ); 7 giá trị biên của r: min- = −1 (trùng X1-V1), min = 0, min+ = 1, nom = 15, max- = 29, max = 30, max+ = 31 (trùng X1-N3); 4 luật → **10 giá trị kiểm thử** (3 không hợp lệ, 7 hợp lệ).

**b) Xét biến X2 – Loại hợp đồng**

*Ràng buộc:* bắt buộc chọn; loại đang sử dụng; số lần ký k (tính cả lần đang tạo) `≤ 1 + số lần gia hạn tối đa` (L1: `k ≤ 2`). Biểu mẫu thông tin HĐ chỉ mở sau khi đã chọn loại nên không có trường hợp "chưa chọn" khi nhấn "Lưu".

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X2-V1 | Loại đang sử dụng | Có | L1 `Hợp đồng xác định thời hạn` |
| X2-N1 | Loại đã ngừng sử dụng | Không | L2 `Hợp đồng theo mùa vụ` |

*Giải thích:* dữ liệu kiểm thử chỉ có **một** loại đang sử dụng là L1 *(giả định)*, nên X2-V1 chỉ có một giá trị và mọi biên thời hạn ở X6 (12–36 tháng) tính theo L1. Nếu có thêm loại đang sử dụng với `[min, max]` khác thì phải lặp lại phân tích biên của X6 cho từng loại (X2 → X6 qua RB5).

*Giá trị biên* của k: `k ≥ 1` luôn đúng (lần đang tạo là một lần ký) nên chỉ còn cận trên `k ≤ 2` (đóng, bước 1 lần). Miền chỉ có hai giá trị {1, 2} nên `max-` = 1 cũng là giá trị nhỏ nhất và không có `nom` riêng: `max-` = 1 (`CB2026101` ký L1 lần đầu), `max` = 2 (`CB2026102` ký L1 lần thứ hai), `max+` = 3 (`CB2026106` đã ký L1 hai lần).

*Bảng quyết định của biến X2:*

- **C1:** Loại đang sử dụng. **C2:** `k ≤ 2`.
- **A1:** Báo "Loại hợp đồng đã ngừng sử dụng". **A2:** Báo "Vui lòng chọn loại hợp đồng khác." (E2). **A3:** Loại hợp lệ, mở biểu mẫu thông tin HĐ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X2-N1 (L2); L2 với k vượt (`CB2026109`) | max+ = 3 | max- = 1, max = 2 (đều thuộc X2-V1) |
| Số giá trị | 2 | 1 | 2 |

*Giải thích:* ở R1, C2 là `–` (k không ảnh hưởng khi loại đã ngừng). Thêm giá trị L2 cho nhân sự đã ký L2 2 lần (k = 3 vượt, nếu L2 gia hạn tối đa 1 lần – *giả định*) để kiểm tra thứ tự RB3: phải báo "Loại hợp đồng đã ngừng sử dụng", không phải E2.

*Kiểm tra đầy đủ:* R1 = 2, R2 = 1, R3 = 1 → 4 = 2².

*Kết luận biến X2:* 2 vùng (1 hợp lệ, 1 không hợp lệ); 3 giá trị biên của k: max- = 1, max = 2, max+ = 3 (không trùng vùng nào); 3 luật → **5 giá trị kiểm thử** (3 không hợp lệ, 2 hợp lệ).

**c) Xét biến X3 – Số HĐ**

*Ràng buộc:* bắt buộc; chỉ chữ in hoa (kể cả `Đ`), chữ số, `-`, `/`; chưa HĐ nào dùng số này.

*Phân vùng tương đương:* gộp ràng buộc về loại ký tự và ràng buộc "chưa có trong CSDL" thành các vùng **rời nhau** (mỗi giá trị chỉ thuộc một vùng):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X3-V1 | Chỉ chữ in hoa, chữ số, `-`, `/` và **chưa có** trong CSDL | Có | `HĐ-2026-101` |
| X3-N1 | Để trống | Không | *(trống)* |
| X3-N2 | Có chữ thường, khoảng trắng hoặc ký tự đặc biệt khác | Không | `hđ 2026#101` |
| X3-N3 | Đúng loại ký tự nhưng **đã có** trong CSDL | Không | `HĐ-2025-102` (số HĐ hiện tại của CB2026102) |

*Giải thích:* giá trị `hđ 2026#101` của X3-N2 chứa cùng lúc ba lỗi (chữ thường, khoảng trắng, `#`) nên nếu hệ thống chỉ bắt được một loại lỗi thì ca vẫn qua; vì vậy tách thêm ba giá trị, mỗi giá trị chỉ sai **một** loại ký tự: `hđ-2026-101` (chữ thường), `HĐ 2026 101` (khoảng trắng ở giữa), `HĐ-2026#101` (ký tự đặc biệt). Thêm hai giá trị đặc biệt về khoảng trắng (đoán lỗi): `"   "` (chỉ khoảng trắng – sau khi cắt là trống, thuộc X3-N1) và `" HĐ-2026-101 "` (khoảng trắng hai đầu – sau khi cắt hợp lệ, thuộc X3-V1).

*Giá trị biên:* không có – đặc tả không giới hạn độ dài Số HĐ, các ràng buộc còn lại không có thứ tự.

*Bảng quyết định của biến X3:*

- **C1:** Số HĐ có nhập. **C2:** Chỉ gồm chữ in hoa, chữ số, `-`, `/`. **C3:** Số chưa có trong CSDL.
- **A1:** "Số hợp đồng không được để trống". **A2:** "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". **A3:** "Số hợp đồng đã tồn tại". **A4:** Số HĐ hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X3-N1 (trống), `"   "` | X3-N2: `hđ 2026#101`, `hđ-2026-101`, `HĐ 2026 101`, `HĐ-2026#101` | X3-N3 | X3-V1 (`HĐ-2026-101`), `" HĐ-2026-101 "` |
| Số giá trị | 2 | 4 | 1 | 2 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X3:* 4 vùng (1 hợp lệ, 3 không hợp lệ); không có giá trị biên; 4 luật → **9 giá trị kiểm thử** (7 không hợp lệ, 2 hợp lệ).

**d) Xét biến X4 – Ngày ký**

*Ràng buộc:* bắt buộc; ngày có thật, đúng định dạng; `≤ hôm nay`.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X4-V1 | Ngày có thật, đúng định dạng `dd/mm/yyyy` | Có | `01/10/2026` |
| X4-N1 | Để trống | Không | *(trống)* |
| X4-N2 | Sai định dạng hoặc ngày không có thật | Không | `31/09/2026` (không có thật), `2026-10-01` (sai định dạng) |

*Giải thích:* X4-N2 gộp hai kiểu lỗi cùng thông báo nhưng do hai cơ chế khác nhau (phân tích chuỗi theo mẫu `dd/mm/yyyy` và kiểm tra lịch), nên lấy mỗi kiểu một giá trị.

*Giá trị biên* (cận đóng một phía `≤ 09/10/2026`, bước 1 ngày; phía dưới không có cận nên không có `min-`, `min`, `min+`, `nom` lấy giá trị đại diện): `nom` = `01/10/2026`, `max-` = `08/10/2026`, `max` = `09/10/2026`, `max+` = `10/10/2026`.

*Bảng quyết định của biến X4:*

- **C1:** Có nhập ngày. **C2:** Đúng định dạng, ngày có thật. **C3:** Ngày ≤ hôm nay.
- **A1:** "Ngày ký không được để trống". **A2:** "Ngày ký không hợp lệ". **A3:** "Ngày ký không được trong tương lai". **A4:** Ngày ký hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X4-N1 | X4-N2: `31/09/2026`, `2026-10-01` | max+ = `10/10/2026` | nom = `01/10/2026`, max- = `08/10/2026`, max = `09/10/2026` |
| Số giá trị | 1 | 2 | 1 | 3 |

*Kiểm tra đầy đủ của bảng:* ba điều kiện nhị phân có **8 tổ hợp logic** (`2³`). Bốn luật R1–R4 lần lượt đại diện cho `4 + 2 + 1 + 1` tổ hợp. Đây là số tổ hợp được bảng bao quát, không phải số giá trị ngày đem thử.

*Kết luận biến X4:* 3 vùng theo nội dung ngày (trống, sai định dạng/ngày không có thật, ngày có thật đúng định dạng); với vùng cuối, xét thêm cận trên `09/10/2026`. Chọn **7 giá trị kiểm thử** cho 4 luật: `1 + 2 + 1 + 3`. R1 thử giá trị trống, R2 thử `31/09/2026` và `2026-10-01`, R3 thử `max+`, R4 thử `nom`, `max-`, `max`. Tổng cộng 4 giá trị bị từ chối và 3 giá trị được chấp nhận.

**e) Xét biến X5 – Ngày hiệu lực**

*Ràng buộc:* bắt buộc; ngày có thật; nếu nhân sự đã có HĐ thì `> Ngày kết thúc HĐ cũ`; so với hôm nay quyết định trạng thái HĐ mới (không phải lỗi).

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X5-V1 | Ngày có thật, không trùng HĐ cũ, `≤ hôm nay` | Có | `09/10/2026` (`CB2026101`) | Lưu, HĐ "Còn hiệu lực" |
| X5-V2 | Ngày có thật, không trùng HĐ cũ, `> hôm nay` | Có | `10/10/2026` (`CB2026101`) | Lưu, HĐ "Chưa có hiệu lực" |
| X5-N1 | Để trống | Không | *(trống)* | "Ngày hiệu lực không được để trống" |
| X5-N2 | Sai định dạng hoặc ngày không có thật | Không | `31/11/2026` (không có thật), `abc` (sai định dạng) | "Ngày hiệu lực không hợp lệ" |
| X5-N3 | Ngày có thật nhưng `≤ Ngày kết thúc HĐ cũ` (trùng thời gian) | Không | `24/10/2026` (`CB2026102`, HĐ cũ hết hạn `24/10/2026`) | E3 |

*Giải thích:* X5-N2 lấy một ngày không có thật và một chuỗi không phải ngày (cùng lý do như X4-N2). "HĐ cũ" ở X5-N3 là HĐ gần nhất của nhân sự, kể cả HĐ "Chưa có hiệu lực" (chưa áp dụng nên nhân sự vẫn "Chưa hợp đồng", qua được X1) – trường hợp này được thử thêm ở bảng quyết định toàn chức năng (luật R11).

*Giá trị biên:* X5 có hai ràng buộc so sánh trên miền ngày (bước 1 ngày), mỗi khoảng chỉ có một cận nên không tính được `nom` = (min + max) / 2.

- *BR5 – `Ngày hiệu lực > 24/10/2026`* (HĐ cũ `HĐ-2025-102` của CB2026102 hết hạn 24/10/2026): khoảng **mở** nên `min` = 25/10/2026, `min-` = 24/10/2026 (trùng X5-N3), `min+` = 26/10/2026.
- *Ranh giới trạng thái tại hôm nay* (nhân sự CB2026101 không có HĐ cũ): khoảng `≤ 09/10/2026` có `max-` = 08/10/2026, `max` = 09/10/2026; khoảng `> 09/10/2026` (**mở**) có `min` = 10/10/2026, `min+` = 11/10/2026. Theo quy ước, `nom` = giá trị đại diện của X5-V2 = 10/10/2026 (dữ liệu chuẩn) – trùng `min` nên không tính thêm.

*Bảng quyết định của biến X5:*

- **C1:** Có nhập ngày. **C2:** Đúng định dạng, ngày có thật. **C3:** Sau Ngày kết thúc HĐ cũ (luôn đúng nếu chưa có HĐ cũ). **C4:** Sau hôm nay.
- **A1:** "Ngày hiệu lực không được để trống". **A2:** "Ngày hiệu lực không hợp lệ". **A3:** E3. **A4:** Hợp lệ, HĐ mới "Còn hiệu lực". **A5:** Hợp lệ, HĐ mới "Chưa có hiệu lực".

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 |
| Giá trị kiểm thử lấy từ | X5-N1 | X5-N2: `31/11/2026`, `abc` | BR5 min- = `24/10/2026` | max- = `08/10/2026`, max = `09/10/2026` | min = `10/10/2026` (= nom), min+ = `11/10/2026`; BR5 min = `25/10/2026`, min+ = `26/10/2026` |
| Số giá trị | 1 | 2 | 1 | 2 | 4 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X5:* 5 vùng (2 hợp lệ, 3 không hợp lệ); 7 giá trị biên: BR5 min- = `24/10/2026` (trùng X5-N3), min = `25/10/2026`, min+ = `26/10/2026`; ranh giới hôm nay max- = `08/10/2026`, max = `09/10/2026`, min = `10/10/2026` (trùng nom), min+ = `11/10/2026`; 5 luật → **10 giá trị kiểm thử** (4 không hợp lệ, 6 hợp lệ).

**f) Xét biến X6 – Ngày hết hạn**

*Ràng buộc:* bắt buộc; ngày có thật; sau Ngày hiệu lực; thời hạn trong `[12, 36]` tháng của L1.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X6-V1 | Ngày có thật, sau Ngày hiệu lực | Có | `09/10/2028` |
| X6-N1 | Để trống | Không | *(trống)* |
| X6-N2 | Sai định dạng hoặc ngày không có thật | Không | `30/02/2028`, `29/02/2027` (không có thật); `09-10-2028` (sai định dạng) |
| X6-N3 | Ngày có thật nhưng không sau Ngày hiệu lực | Không | `01/01/2026` |

*Giải thích:* ngày 29/02 là **giá trị đặc biệt** của miền ngày: `29/02/2027` không có thật (2027 không nhuận, thuộc X6-N2) còn `29/02/2028` có thật (2028 nhuận) và nằm trong `[09/10/2027, 09/10/2029]` nên là giá trị hợp lệ thêm của X6-V1. Biên thời hạn dưới đây tính theo L1 – loại đang sử dụng duy nhất trong dữ liệu (xem X2).

*Giá trị biên* của Ngày hết hạn, chỉ có nghĩa với dữ liệu thuộc X6-V1. Với Ngày hiệu lực của dữ liệu chuẩn `10/10/2026`, khoảng **đóng** là `[10/10/2026 + 12 tháng − 1 ngày, 10/10/2026 + 36 tháng − 1 ngày]` = `[09/10/2027, 09/10/2029]`, bước 1 ngày; `nom` = 10/10/2026 + (12 + 36) / 2 tháng − 1 ngày = 10/10/2026 + 24 tháng − 1 ngày = 09/10/2028.

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `08/10/2027` | `09/10/2027` | `10/10/2027` | `09/10/2028` | `08/10/2029` | `09/10/2029` | `10/10/2029` |

Khi một ca dùng Ngày hiệu lực khác, Ngày hết hạn danh nghĩa tính lại bằng Ngày hiệu lực + 24 tháng − 1 ngày.

*Bảng quyết định của biến X6:*

- **C1:** Có nhập ngày. **C2:** Đúng định dạng, ngày có thật. **C3:** Sau Ngày hiệu lực. **C4:** Thời hạn trong `[12, 36]` tháng.
- **A1:** "Ngày hết hạn không được để trống". **A2:** "Ngày hết hạn không hợp lệ". **A3:** E3. **A4:** Ngày hết hạn hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X6-N1 | X6-N2: `30/02/2028`, `29/02/2027`, `09-10-2028` | X6-N3 | min- = `08/10/2027`, max+ = `10/10/2029` | min, min+, nom, max-, max; giá trị đặc biệt `29/02/2028` |
| Số giá trị | 1 | 3 | 1 | 2 | 6 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X6:* 4 vùng (1 hợp lệ, 3 không hợp lệ); 7 giá trị biên min- … max+ (không trùng vùng nào) và 1 giá trị đặc biệt `29/02/2028`; 5 luật → **13 giá trị kiểm thử** (7 không hợp lệ, 6 hợp lệ).

**g) Xét biến X7 – Đơn vị công tác theo HĐ**

*Ràng buộc:* bắt buộc chọn trên cây (cây chỉ có đơn vị đang hoạt động). *Phân vùng:* X7-V1 đã chọn (`Khoa Công nghệ thông tin`); X7-N1 chưa chọn. *Giá trị biên:* không có (tập không có thứ tự).

*Kết luận biến X7:* 2 vùng (1 hợp lệ, 1 không hợp lệ); không có giá trị biên; **2 giá trị kiểm thử**.

**h) Xét biến X8 – Nội dung hợp đồng**

*Ràng buộc:* không bắt buộc, tự do. *Phân vùng:* X8-V1 có nội dung (`Giảng dạy, nghiên cứu khoa học theo phân công của Khoa`); X8-V2 để trống. Cả hai hợp lệ. *Giá trị biên:* không có.

*Kết luận biến X8:* 2 vùng (2 hợp lệ, 0 không hợp lệ); không có giá trị biên; **2 giá trị kiểm thử**.

**i) Xét biến X9 – File PDF bản HĐ giấy**

*Ràng buộc:* không bắt buộc; nếu tải thì phải là tệp `.pdf`. *Phân vùng:* X9-V1 tệp PDF (`HD_2026_101.pdf`); X9-V2 không tải tệp; X9-N1 tệp không phải PDF (`HD_2026_101.docx`). *Giá trị biên:* không có.

*Kết luận biến X9:* 3 vùng (2 hợp lệ, 1 không hợp lệ); không có giá trị biên; **3 giá trị kiểm thử**.

**j) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của bảng quyết định từng biến ở mục a–i); thứ tự điều kiện là thứ tự kiểm tra RB1–RB7.

- **C1:** Không chọn "Hủy" (RB1). **C2:** Mã nhân sự hợp lệ (X1-R4). **C3:** Loại hợp đồng hợp lệ (X2-R3). **C4:** Số HĐ có nhập, đúng loại ký tự (X3-R1, R2 không xảy ra). **C5:** Ngày ký hợp lệ (X4-R4). **C6:** Ngày hiệu lực có nhập, có thật (X5-R1, R2 không xảy ra). **C7:** Ngày hết hạn có nhập, có thật (X6-R1, R2 không xảy ra). **C8:** Đã chọn Đơn vị công tác (X7). **C9:** Tệp đính kèm (nếu có) là PDF (X9). **C10:** Ngày hết hạn sau Ngày hiệu lực, thời hạn trong `[12, 36]` tháng (X6-R3, R4 không xảy ra). **C11:** Ngày hiệu lực sau Ngày kết thúc HĐ cũ (X5-C3). **C12:** Số HĐ chưa có trong CSDL (X3-C3). **C13:** Ngày hiệu lực sau hôm nay (X5-C4).
- **A1:** Quay lại danh sách nhân sự, không lưu. **A2:** "Không thể tạo hợp đồng mới" (E1). **A3:** Báo lỗi Loại hợp đồng (A1, A2 của X2). **A4:** Báo lỗi Số HĐ (A1, A2 của X3). **A5:** Báo lỗi Ngày ký (A1–A3 của X4). **A6:** Báo lỗi Ngày hiệu lực (A1, A2 của X5). **A7:** Báo lỗi Ngày hết hạn (A1, A2 của X6). **A8:** "Vui lòng chọn đơn vị công tác". **A9:** "Chỉ chấp nhận tệp PDF". **A10:** "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3). **A11:** "Số hợp đồng đã tồn tại". **A12:** Lưu thành công, HĐ "Còn hiệu lực". **A13:** Lưu thành công, HĐ "Chưa có hiệu lực".

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 | R11 | R12 | R13 | R14 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T | T | T | T | T | T | T | T | T |
| C2 | – | F | T | T | T | T | T | T | T | T | T | T | T | T |
| C3 | – | – | F | T | T | T | T | T | T | T | T | T | T | T |
| C4 | – | – | – | F | T | T | T | T | T | T | T | T | T | T |
| C5 | – | – | – | – | F | T | T | T | T | T | T | T | T | T |
| C6 | – | – | – | – | – | F | T | T | T | T | T | T | T | T |
| C7 | – | – | – | – | – | – | F | T | T | T | T | T | T | T |
| C8 | – | – | – | – | – | – | – | F | T | T | T | T | T | T |
| C9 | – | – | – | – | – | – | – | – | F | T | T | T | T | T |
| C10 | – | – | – | – | – | – | – | – | – | F | T | T | T | T |
| C11 | – | – | – | – | – | – | – | – | – | – | F | T | T | T |
| C12 | – | – | – | – | – | – | – | – | – | – | – | F | T | T |
| C13 | – | – | – | – | – | – | – | – | – | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 | A7 | A8 | A9 | A10 | A10 | A11 | A12 | A13 |
| Giá trị kiểm thử (từ mục a–i và ca quan hệ RB5) | dữ liệu chuẩn, chọn "Hủy" | X1-R1, R2, R3 | X2-R1 (2 giá trị), R2 | X3-R1 (2), R2 (4); ca hai trường sai X3 + X4 (RB4) | X4-R1, R2 (2), R3 | X5-R1, R2 (2) | X6-R1, R2 (3) | X7-N1 | X9-N1 | X6-R3; X6-R4 (min-, max+) | X5-R3; RB5: HĐ cũ "Chưa có hiệu lực" | X3-R3 | X5-R4 (max-, max) | các giá trị hợp lệ của X1–X9; RB5: HĐ cũ chấm dứt trước hạn |
| Số ca kiểm thử | 1 | 3 | 3 | 7 | 4 | 3 | 4 | 1 | 1 | 3 | 2 | 1 | 2 | 20 |

*Kiểm tra đầy đủ:* 4096 + 2048 + 1024 + 512 + 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 8192 = 2¹³.

*Vì sao R4 có 7 ca:* 6 giá trị không hợp lệ của X3 (mục c) và 1 ca có **hai** trường sai cùng lúc (Số HĐ trống, Ngày ký sau hôm nay) để kiểm tra RB4 "báo lỗi ở trường sai đầu tiên": cột C4 = F đã quyết định hành động, giá trị của C5 là `–` nên ca này vẫn thuộc R4. *Vì sao R11 có 2 ca:* ngoài BR5 min- còn thử HĐ cũ đang "Chưa có hiệu lực" – nhân sự vẫn qua X1 ("Chưa hợp đồng") nhưng HĐ mới trùng thời gian thì phải bị chặn.

*Số ca của luật R14 (thành công, HĐ "Chưa có hiệu lực"):* theo quy tắc giá trị biên, mỗi lần chỉ cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: dữ liệu chuẩn (X1-V1 `CB2026101`, X2 k = 1, X3 `HĐ-2026-101`, X4 nom, X5 nom `10/10/2026`, X6 nom, X7-V1, X8-V1, X9-V1).
- X1 chạy qua min- (r = −1), min (r = 0), min+ (r = 1), nom (r = 15), max- (r = 29), max (r = 30): **6** ca. Nhân sự "Chờ gia hạn" luôn đã ký L1 một lần nên ca r = 15 (`CB2026102`) cũng là giá trị max = 2 của X2 – miền k chỉ có {1, 2} nên không tách được; X2 max- = 1 đã có ở ca danh nghĩa. Với sáu ca này Ngày hiệu lực danh nghĩa là `01/12/2026` (sau HĐ cũ), Ngày hết hạn `30/11/2028` (24 tháng).
- X3 nhận giá trị đặc biệt `" HĐ-2026-101 "` (khoảng trắng hai đầu): **1** ca.
- X4 chạy qua max-, max: **2** ca. X5 chạy qua min+ = `11/10/2026` (min trùng nom ở ca danh nghĩa) và BR5 min, min+ (`CB2026102`): **3** ca. X6 chạy qua min, min+, max-, max và giá trị đặc biệt `29/02/2028`: **5** ca.
- 1 ca chỉ nhập trường bắt buộc: X8-V2 (để trống Nội dung), X9-V2 (không tải tệp).
- 1 ca kiểm tra quan hệ X5 với HĐ cũ đã chấm dứt trước hạn: `07/10/2026 < 12/10/2026 < 24/10/2026` (Ngày chấm dứt < Ngày hiệu lực mới < Ngày hết hạn ban đầu). Theo RB5, C11 là T; nếu hệ thống lấy nhầm Ngày hết hạn ban đầu, C11 sẽ thành F và dẫn tới R11 thay vì R14.
- R14 = 1 + 6 + 1 + 2 + 3 + 5 + 1 + 1 = **20** ca; R13 (HĐ "Còn hiệu lực") = 2 ca X5 max-, max.

*Kết luận:* bảng quyết định có 14 luật, suy ra **1 + 3 + 3 + 7 + 4 + 3 + 4 + 1 + 1 + 3 + 2 + 1 + 2 + 20 = 55 ca kiểm thử** (33 ca không hợp lệ / hủy, 22 ca thành công).

**k) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* "dữ liệu chuẩn" = Mã nhân sự `CB2026101`, Loại `Hợp đồng xác định thời hạn` (L1), Số HĐ `HĐ-2026-101`, Ngày ký `01/10/2026`, Ngày hiệu lực `10/10/2026`, Ngày hết hạn `09/10/2028`, Đơn vị `Khoa Công nghệ thông tin`, Nội dung `Giảng dạy, nghiên cứu khoa học theo phân công của Khoa`, File `HD_2026_101.pdf`. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với dữ liệu chuẩn (riêng TC_UC1.25_45 cố ý thay hai giá trị để kiểm tra RB4). CSDL có sẵn (khôi phục trước mỗi ca): CB2026101 "Chưa hợp đồng", chưa ký L1 lần nào; CB2026109 "Chưa hợp đồng", đã ký L2 2 lần trước khi L2 ngừng sử dụng (L2 gia hạn tối đa 1 lần – *giả định*); CB2026110 "Chưa hợp đồng", có `HĐ-2026-110` (L1, ký 1 lần) "Chưa có hiệu lực", `01/11/2026` – `31/10/2028`; CB2026102 "Chờ gia hạn", `HĐ-2025-102` (L1, 25/10/2025 – 24/10/2026), đã ký L1 1 lần; CB2026105 "Còn hiệu lực", `HĐ-2025-105` (L1) hết hạn 09/11/2026; CB2026106 "Chờ gia hạn", `HĐ-2025-106` hết hạn 31/10/2026, đã ký L1 2 lần; CB2026107 có `HĐ-2024-107` (L1, ký 1 lần), Ngày hết hạn đặt theo cột Dữ liệu; L2 `Hợp đồng theo mùa vụ` đã ngừng sử dụng. Hôm nay `09/10/2026`.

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

**l) Liên hệ với sơ đồ chuyển trạng thái của HĐ**

Vòng đời HĐ dùng chung cho UC 1.25, 1.27, 1.28 được lập **một lần** ở UC 1.28 mục f (bảng trạng thái, mức bao phủ, ánh xạ ca). UC 1.25 phủ các **chuyển khởi tạo** từ "(Chưa tồn tại)": T1 → "Chưa có hiệu lực" (TC_UC1.25_25) và T2 → "Còn hiệu lực" (TC_UC1.25_23, 24); ngoài ra TC_UC1.25_54 kiểm tra kết quả của chuyển T8 "Chờ gia hạn" → "Hết hiệu lực" khi qua Ngày hết hạn.


**1.27. Use Case: Chỉnh sửa hợp đồng lao động chưa có hiệu lực**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.27: CHỈNH SỬA HỢP ĐỒNG LAO ĐỘNG CHƯA CÓ HIỆU LỰC

**a) Mục đích và phạm vi**

- *Mục đích:* sửa sai sót nhập liệu hoặc cập nhật nội dung của một hợp đồng lao động (HĐ) đã tạo ở UC 1.25 **trước** thời điểm HĐ bắt đầu áp dụng, thay vì phải tạo HĐ mới; bảo đảm toàn vẹn dữ liệu (không chồng thời gian với HĐ khác của cùng nhân sự, không trùng Số HĐ, có lịch sử thay đổi).
- *Người dùng:* Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần sửa **một** HĐ đang "Chưa có hiệu lực"; không đổi được nhân sự sở hữu HĐ *(giả định)*. HĐ "Còn hiệu lực", "Chờ gia hạn", "Hết hiệu lực" không sửa được (A1). Trạng thái HĐ do hệ thống tự chuyển (UC 1.25): "Chưa có hiệu lực" → "Còn hiệu lực" khi đến Ngày hiệu lực. HĐ "Chưa có hiệu lực" luôn là HĐ mới nhất của nhân sự *(giả định)* nên chỉ cần so thời gian với HĐ **trước** nó.
- *Loại HĐ:* L1 `Hợp đồng xác định thời hạn`, thời hạn 12–36 tháng (cấu hình ở UC 4.20).
- *Cách dùng:* mở chi tiết HĐ của nhân sự (UC 4.26) → nhấn "Sửa hợp đồng" (chỉ hiện khi HĐ "Chưa có hiệu lực") → sửa các trường (điền sẵn giá trị hiện có) → nhấn "Lưu".

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Hợp đồng được sửa | Chọn từ danh sách HĐ của nhân sự (UC 4.26) | Có | HĐ đã có trong CSDL, trạng thái "Chưa có hiệu lực" | Ngày hiệu lực **hiện có** của HĐ `> hôm nay` (kiểm tra lại khi nhấn "Lưu") | – | Khi mở: nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa, báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." (A1); khi lưu: từ chối với cùng thông báo (E1); HĐ không còn trong CSDL khi lưu: "Không tìm thấy hợp đồng" *(giả định, theo mã rút gọn)* |
| X2 | Loại hợp đồng | Danh sách chọn, điền sẵn | Có | Loại đang sử dụng (danh sách chỉ gồm loại đang sử dụng, không xóa trắng được – *giả định*) | – | Thời hạn ở X6 tính theo loại **đang chọn** | – |
| X3 | Số hợp đồng | Chuỗi ký tự, điền sẵn | Có | Chỉ gồm chữ in hoa (kể cả `Đ`), chữ số, dấu `-` và `/` *(giả định, như UC 1.25)* | – (đặc tả không giới hạn độ dài) | Không trùng Số HĐ của **HĐ khác**; giữ nguyên số cũ của chính HĐ là hợp lệ | Trống: "Số hợp đồng không được để trống"; ký tự khác: "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /" *(giả định)*; trùng: "Số hợp đồng đã tồn tại" *(giả định, theo mã nguồn)* |
| X4 | Ngày ký | Ngày `dd/mm/yyyy`, điền sẵn | Có | Ngày có thật trên lịch, đúng định dạng | `Ngày ký ≤ hôm nay` | – | Trống: "Ngày ký không được để trống" *(giả định)*; không có thật: "Ngày ký không hợp lệ" *(giả định)*; sau hôm nay: "Ngày ký không được trong tương lai" |
| X5 | Ngày hiệu lực (mới) | Ngày `dd/mm/yyyy`, điền sẵn | Có | Ngày có thật trên lịch, đúng định dạng | `Ngày hiệu lực > hôm nay`; nếu nhân sự có HĐ trước: `Ngày hiệu lực > Ngày kết thúc HĐ trước` | Sau khi sửa HĐ vẫn "Chưa có hiệu lực" | Trống: "Ngày hiệu lực không được để trống" *(giả định)*; không có thật: "Ngày hiệu lực không hợp lệ" *(giả định)*; `≤ hôm nay`: "Ngày hiệu lực phải sau ngày hiện tại"; không sau HĐ trước: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| X6 | Ngày hết hạn | Ngày `dd/mm/yyyy`, điền sẵn | Có | Ngày có thật trên lịch, đúng định dạng; sau Ngày hiệu lực | `Ngày hiệu lực + 12 tháng − 1 ngày ≤ Ngày hết hạn ≤ Ngày hiệu lực + 36 tháng − 1 ngày` (L1) | – | Trống: "Ngày hết hạn không được để trống" *(giả định)*; không có thật: "Ngày hết hạn không hợp lệ" *(giả định)*; không sau Ngày hiệu lực hoặc ngoài khoảng: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| X7 | Đơn vị công tác theo HĐ | Chọn trên cây cơ cấu tổ chức, điền sẵn | Có | Một đơn vị trên cây (chỉ có đơn vị đang hoạt động – *giả định*) | – | – | "Vui lòng chọn đơn vị công tác" *(giả định)* |
| X8 | Nội dung hợp đồng | Rich text editor, điền sẵn | Không | Tự do | – | – | – |
| X9 | File PDF đính kèm | Tải tệp lên (thay tệp cũ), điền sẵn tệp hiện có | Không *(giả định)* | Tệp `.pdf` *(giả định)* | – | – | "Chỉ chấp nhận tệp PDF" *(giả định)* |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 → nút "Sửa hợp đồng" | Khi mở chi tiết HĐ (bước 3): HĐ không ở "Chưa có hiệu lực" thì ẩn / vô hiệu hóa nút, báo A1, use case kết thúc; các trường không được kiểm tra. |
| RB2 | X3 → X9 | Khi nhấn "Lưu", biểu mẫu kiểm tra lần lượt X3 (trống, loại ký tự), X4, X5 (trống, ngày có thật), X6 (trống, ngày có thật), X7, X9 và báo lỗi ở **trường sai đầu tiên** *(giả định)*; dữ liệu đã nhập được giữ lại, quay lại màn hình chỉnh sửa (E1). |
| RB3 | X1 ↔ hôm nay | Sau RB2, hệ thống kiểm tra lại HĐ: trước hết HĐ còn tồn tại trong CSDL (bị xóa trong lúc sửa → "Không tìm thấy hợp đồng" *(giả định, theo mã rút gọn câu 3)*); sau đó vẫn "Chưa có hiệu lực" **và** Ngày hiệu lực hiện có `> hôm nay` (HĐ có thể đã đến Ngày hiệu lực trong lúc đang sửa, trước khi hệ thống kịp chuyển trạng thái). Sai → "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." |
| RB4 | X5 ↔ hôm nay | Sau RB3: Ngày hiệu lực mới `> hôm nay`, để sau khi sửa HĐ vẫn "Chưa có hiệu lực". |
| RB5 | X2, X5 → X6; X5 ↔ HĐ trước | Sau RB4: Ngày hết hạn sau Ngày hiệu lực và thời hạn trong `[min, max]` của loại đang chọn; rồi Ngày hiệu lực `>` Ngày kết thúc HĐ trước của cùng nhân sự (Ngày chấm dứt nếu HĐ trước đã chấm dứt trước hạn, ngược lại là Ngày hết hạn). |
| RB6 | X3 ↔ CSDL | Cuối cùng: Số HĐ không trùng HĐ **khác** (bỏ qua chính HĐ đang sửa). |
| RB7 | Lưu | Hợp lệ hết → cập nhật HĐ, trạng thái vẫn "Chưa có hiệu lực", ghi 1 dòng lịch sử thay đổi (người sửa, thời điểm, nội dung thay đổi – *giả định*). |

*Đối chiếu với mã rút gọn của báo cáo* (`updateContract` ở mục Kiểm thử hộp trắng của UC này): hàm mô phỏng kiểm tra HĐ tồn tại (câu 3), RB3 (câu 5), RB4 (câu 7) và RB6 (câu 10). RB1, RB2 không thuộc hàm này. Mã rút gọn không thực hiện RB5: kiểm tra thứ tự hai ngày, thời hạn 12–36 tháng và trùng thời gian với HĐ trước. BUG_UC1.27_01 ghi nhận sai khác của hàm rút gọn về thứ tự ngày; không phải kết luận về backend HRMS.

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| HĐ "Chưa có hiệu lực", mọi trường hợp lệ | "Cập nhật hợp đồng thành công" *(giả định)*; chi tiết HĐ hiện dữ liệu mới, trạng thái "Chưa có hiệu lực" | Cập nhật bản ghi HĐ; thêm 1 dòng lịch sử thay đổi |
| HĐ không ở "Chưa có hiệu lực" khi mở | Nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa; "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." (A1) | Không thay đổi |
| Một trường X3–X9 sai ở biểu mẫu | Thông báo của trường sai đầu tiên (bảng b); quay lại màn hình chỉnh sửa (E1) | Không thay đổi |
| HĐ bị xóa trong lúc sửa | "Không tìm thấy hợp đồng" *(giả định)* | Không thay đổi, không ghi lịch sử |
| HĐ đã đến Ngày hiệu lực trong lúc sửa | "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." (E1) | Không thay đổi |
| Ngày hiệu lực mới `≤ hôm nay` | "Ngày hiệu lực phải sau ngày hiện tại" (E1) | Không thay đổi |
| Thời hạn sai, Ngày hết hạn không sau Ngày hiệu lực, trùng thời gian HĐ trước | "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E1) | Không thay đổi |
| Số HĐ trùng HĐ khác | "Số hợp đồng đã tồn tại" (E1) | Không thay đổi |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.27: CHỈNH SỬA HỢP ĐỒNG LAO ĐỘNG CHƯA CÓ HIỆU LỰC

*Cách làm:* xét lần lượt từng biến X1–X9 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (trạng thái HĐ, loại ký tự, ngày có thật hay không, trùng / không trùng trong CSDL…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc so sánh trên miền ngày; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**. Ngày thực hiện kiểm thử (hôm nay) là `09/10/2026`. *Quy ước `nom`:* khoảng đóng hai phía thì `nom` = (min + max) / 2; ràng buộc chỉ có một cận thì không tính được (min + max) / 2 nên `nom` lấy **giá trị đại diện của vùng hợp lệ** trong bảng phân vùng; `nom` trùng một giá trị biên thì ghi rõ và không tính thêm. Mỗi *Kết luận biến* chốt: số vùng (hợp lệ / không hợp lệ), số giá trị biên, số luật → số giá trị kiểm thử.

*Lưu ý về ngày:* mọi giá trị biên ngày tính theo **ngày chạy thực tế**; các bảng dưới đây dùng hôm nay = `09/10/2026` làm ví dụ, khi chạy lại phải dịch mọi ngày trong dữ liệu theo ngày chạy (giữ nguyên khoảng cách so với hôm nay).

**a) Xét biến X1 – Hợp đồng được sửa**

*Ràng buộc:* HĐ "Chưa có hiệu lực" khi mở chi tiết; khi nhấn "Lưu" HĐ còn tồn tại, vẫn "Chưa có hiệu lực" và Ngày hiệu lực hiện có `> hôm nay`.

*Phân vùng tương đương* (theo trạng thái HĐ):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | HĐ "Chưa có hiệu lực" | Có | `HĐ-2026-130` (hiệu lực hiện có 19/10/2026) | Hiện nút "Sửa hợp đồng" |
| X1-N1 | HĐ "Còn hiệu lực" | Không | `HĐ-2025-131` | A1 |
| X1-N2 | HĐ "Chờ gia hạn" | Không | `HĐ-2024-030` | A1 |
| X1-N3 | HĐ "Hết hiệu lực" | Không | `HĐ-2022-011` | A1 |
| X1-N4 | HĐ không còn trong CSDL khi nhấn "Lưu" (bị xóa trong lúc sửa) | Không | `HĐ-2026-130` bị xóa sau khi mở biểu mẫu | "Không tìm thấy hợp đồng" |

*Giải thích:* X1-N4 tương ứng nhánh "không tìm thấy HĐ" (câu 3 của mã rút gọn), chỉ xảy ra khi HĐ bị xóa giữa lúc mở biểu mẫu và lúc lưu. Ngoài giá trị đại diện của X1-N1, thử thêm một HĐ vừa **tự chuyển** "Chưa có hiệu lực" → "Còn hiệu lực" khi đến Ngày hiệu lực (`HĐ-2026-132` với hôm nay `10/10/2026`), để kiểm tra nút "Sửa hợp đồng" biến mất ngay sau chuyển trạng thái T4 (UC 1.28 mục f).

*Giá trị biên* của Ngày hiệu lực hiện có (RB3: `> 09/10/2026`, khoảng **mở**, bước 1 ngày), chỉ có nghĩa với X1-V1: `min` = 10/10/2026, `min-` = 09/10/2026 (HĐ đã đến Ngày hiệu lực, hệ thống chưa kịp chuyển trạng thái), `min+` = 11/10/2026. Không có cận trên nên không có `max-`, `max`, `max+`; theo quy ước, `nom` lấy giá trị đại diện của X1-V1 là `19/10/2026` (`HĐ-2026-130`).

*Bảng quyết định của biến X1:*

- **C1:** HĐ "Chưa có hiệu lực" khi mở. **C2:** Khi lưu, HĐ còn tồn tại trong CSDL. **C3:** Khi lưu, Ngày hiệu lực hiện có `> hôm nay`.
- **A1:** Ẩn / vô hiệu hóa nút "Sửa hợp đồng", báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." **A2:** Từ chối lưu, báo "Không tìm thấy hợp đồng". **A3:** Từ chối lưu, báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." **A4:** HĐ được phép sửa.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X1-N1, N2, N3; HĐ vừa chuyển T4 (`HĐ-2026-132`, hôm nay `10/10/2026`) | X1-N4 | min- = `09/10/2026` (`HĐ-2026-134`) | nom = `19/10/2026` (`HĐ-2026-130`), min = `10/10/2026` (`HĐ-2026-132`), min+ = `11/10/2026` (`HĐ-2026-133`) |
| Số giá trị | 4 | 1 | 1 | 3 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → 8 = 2³.

*Kết luận biến X1:* 5 vùng (1 hợp lệ, 4 không hợp lệ); 4 giá trị biên của Ngày hiệu lực hiện có: min- = `09/10/2026`, min = `10/10/2026`, min+ = `11/10/2026`, nom = `19/10/2026` (đại diện X1-V1); 4 luật → **9 giá trị kiểm thử** (6 không hợp lệ, 3 hợp lệ).

**b) Xét biến X2 – Loại hợp đồng**

*Ràng buộc:* bắt buộc; loại đang sử dụng. Danh sách chỉ gồm loại đang sử dụng và luôn có giá trị điền sẵn, nên không tạo được dữ liệu không hợp lệ từ giao diện. *Phân vùng:* X2-V1 loại đang sử dụng (L1 – loại đang sử dụng duy nhất trong dữ liệu kiểm thử). *Giá trị biên:* không có (danh sách không có thứ tự); ảnh hưởng của loại lên thời hạn được kiểm thử ở X6.

*Giải thích:* chỉ có 1 giá trị vì (1) giao diện không cho chọn loại ngừng sử dụng hay để trống *(giả định)* nên không có vùng không hợp lệ đi qua giao diện; (2) dữ liệu kiểm thử chỉ có một loại đang sử dụng là L1 *(giả định)*. Nếu có thêm loại đang sử dụng với thời hạn khác thì phải thêm giá trị cho X2 và lặp lại phân tích biên X6 theo loại đó (X2 → X6 qua RB5).

*Kết luận biến X2:* 1 vùng (1 hợp lệ, 0 không hợp lệ); không có giá trị biên; **1 giá trị kiểm thử**.

**c) Xét biến X3 – Số hợp đồng**

*Ràng buộc:* bắt buộc; chỉ chữ in hoa (kể cả `Đ`), chữ số, `-`, `/`; không trùng Số HĐ của HĐ khác.

*Phân vùng tương đương:* gộp ràng buộc về loại ký tự và ràng buộc "không trùng HĐ khác" thành các vùng **rời nhau** (mỗi giá trị chỉ thuộc một vùng):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X3-V1 | Đúng loại ký tự, số mới chưa HĐ nào dùng | Có | `HĐ-2026-130A` |
| X3-V2 | Giữ nguyên số cũ của chính HĐ đang sửa | Có | `HĐ-2026-130` |
| X3-N1 | Để trống (bị xóa trắng) | Không | *(trống)* |
| X3-N2 | Có chữ thường, khoảng trắng hoặc ký tự đặc biệt khác | Không | `hđ 2026#130` |
| X3-N3 | Đúng loại ký tự nhưng trùng số của **HĐ khác** | Không | `HĐ-2026-101` (HĐ của CB2026101) |

*Giá trị biên:* không có – đặc tả không giới hạn độ dài Số HĐ.

*Bảng quyết định của biến X3:*

- **C1:** Có nhập. **C2:** Đúng loại ký tự. **C3:** Không trùng HĐ khác.
- **A1:** "Số hợp đồng không được để trống". **A2:** "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". **A3:** "Số hợp đồng đã tồn tại". **A4:** Số HĐ hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X3-N1 | X3-N2 | X3-N3 | X3-V1 `HĐ-2026-130A`, X3-V2 `HĐ-2026-130` |
| Số giá trị | 1 | 1 | 1 | 2 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X3:* 5 vùng (2 hợp lệ, 3 không hợp lệ); không có giá trị biên; 4 luật → **5 giá trị kiểm thử** (3 không hợp lệ, 2 hợp lệ).

**d) Xét biến X4 – Ngày ký**

*Ràng buộc:* bắt buộc; ngày có thật; `≤ hôm nay`. *Phân vùng:* X4-V1 ngày có thật (`01/10/2026` – giá trị hiện có); X4-N1 để trống; X4-N2 không có thật (`31/09/2026`). *Giá trị biên* (cận đóng một phía `≤ 09/10/2026`, bước 1 ngày, phía dưới không có cận): `nom` = `01/10/2026` (giá trị đại diện), `max-` = `08/10/2026`, `max` = `09/10/2026`, `max+` = `10/10/2026`.

*Bảng quyết định của biến X4* (như X4 của UC 1.25):

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1: Có nhập | F | T | T | T |
| C2: Ngày có thật | – | F | T | T |
| C3: `≤ hôm nay` | – | – | F | T |
| Hành động | "Ngày ký không được để trống" | "Ngày ký không hợp lệ" | "Ngày ký không được trong tương lai" | Hợp lệ |
| Giá trị kiểm thử lấy từ | X4-N1 | X4-N2 | max+ = `10/10/2026` | nom, max- = `08/10/2026`, max = `09/10/2026` |
| Số giá trị | 1 | 1 | 1 | 3 |

*Kiểm tra đầy đủ của bảng:* ba điều kiện nhị phân có **8 tổ hợp logic** (`2³`). Bốn luật R1–R4 lần lượt đại diện cho `4 + 2 + 1 + 1` tổ hợp. Đây là số tổ hợp được bảng bao quát, không phải số giá trị ngày đem thử.

*Kết luận biến X4:* 3 vùng theo nội dung ngày (trống, sai định dạng/ngày không có thật, ngày có thật đúng định dạng); với vùng cuối, xét thêm cận trên `09/10/2026`. Chọn **6 giá trị kiểm thử** cho 4 luật: `1 + 1 + 1 + 3`. R1 thử giá trị trống, R2 thử `31/09/2026`, R3 thử `max+`, R4 thử `nom`, `max-`, `max`. Tổng cộng 3 giá trị bị từ chối và 3 giá trị được chấp nhận.

**e) Xét biến X5 – Ngày hiệu lực (mới)**

*Ràng buộc:* bắt buộc; ngày có thật; `> hôm nay`; nếu có HĐ trước thì `> Ngày kết thúc HĐ trước`.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X5-V1 | Ngày có thật, sau hôm nay, không trùng HĐ trước | Có | `20/10/2026` (`HĐ-2026-130`) |
| X5-N1 | Để trống | Không | *(trống)* |
| X5-N2 | Sai định dạng hoặc ngày không có thật | Không | `31/11/2026` (không có thật), `2026-10-20` (sai định dạng) |
| X5-N3 | Ngày có thật nhưng `≤ hôm nay` | Không | `09/10/2026` (biên min-), `01/10/2026` (quá khứ điển hình) |
| X5-N4 | Ngày có thật, sau hôm nay nhưng `≤ Ngày kết thúc HĐ trước` | Không | `31/10/2026` (`HĐ-2026-045`, HĐ trước `HĐ-2024-030` hết hạn 31/10/2026) |

*Giá trị biên* (miền ngày, bước 1 ngày; hai ràng buộc đều chỉ có cận dưới nên không có `max-`, `max`, `max+`, `nom` lấy giá trị đại diện `20/10/2026`):

- *RB4 – `> 09/10/2026`* (khoảng **mở**): `min-` = `09/10/2026` (trùng X5-N3), `min` = `10/10/2026`, `min+` = `11/10/2026`.
- *RB5 – `> 31/10/2026`* (HĐ `HĐ-2026-045` của CB2026021, HĐ trước `HĐ-2024-030` hết hạn 31/10/2026; khoảng **mở**): `min-` = `31/10/2026` (trùng X5-N4), `min` = `01/11/2026`, `min+` = `02/11/2026`.

*Bảng quyết định của biến X5:*

- **C1:** Có nhập. **C2:** Ngày có thật. **C3:** `> hôm nay`. **C4:** `> Ngày kết thúc HĐ trước` (luôn đúng nếu không có HĐ trước).
- **A1:** "Ngày hiệu lực không được để trống". **A2:** "Ngày hiệu lực không hợp lệ". **A3:** "Ngày hiệu lực phải sau ngày hiện tại". **A4:** "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước". **A5:** Hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 |
| Giá trị kiểm thử lấy từ | X5-N1 | X5-N2: `31/11/2026`, `2026-10-20` | RB4 min- = `09/10/2026`; X5-N3 điển hình `01/10/2026` | RB5 min- = `31/10/2026` | nom = `20/10/2026`; RB4 min = `10/10/2026`, min+ = `11/10/2026`; RB5 min = `01/11/2026`, min+ = `02/11/2026` |
| Số giá trị | 1 | 2 | 2 | 1 | 5 |

*Giải thích:* R3 thử cả biên `min-` (hôm nay) lẫn một ngày quá khứ điển hình, vì lỗi hay gặp là chỉ chặn đúng ngày hôm nay (so sánh `=` thay cho `≤`). R2 lấy một ngày không có thật và một chuỗi sai định dạng `yyyy-mm-dd`.

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X5:* 5 vùng (1 hợp lệ, 4 không hợp lệ); 7 giá trị biên: RB4 min- = `09/10/2026` (trùng X5-N3), min = `10/10/2026`, min+ = `11/10/2026`; RB5 min- = `31/10/2026` (trùng X5-N4), min = `01/11/2026`, min+ = `02/11/2026`; nom = `20/10/2026` (đại diện X5-V1); 5 luật → **11 giá trị kiểm thử** (6 không hợp lệ, 5 hợp lệ).

**f) Xét biến X6 – Ngày hết hạn**

*Ràng buộc:* bắt buộc; ngày có thật; sau Ngày hiệu lực; thời hạn trong `[12, 36]` tháng của L1.

*Phân vùng tương đương:* X6-V1 ngày có thật, sau Ngày hiệu lực (`19/10/2028`); X6-N1 để trống; X6-N2 không có thật (`30/02/2028`); X6-N3 ngày có thật nhưng không sau Ngày hiệu lực (`20/10/2025` – gõ nhầm năm).

*Giá trị biên* của Ngày hết hạn (chỉ có nghĩa với X6-V1). Với Ngày hiệu lực danh nghĩa `20/10/2026`, khoảng **đóng** `[20/10/2026 + 12 tháng − 1 ngày, 20/10/2026 + 36 tháng − 1 ngày]` = `[19/10/2027, 19/10/2029]`, bước 1 ngày; `nom` = 20/10/2026 + (12 + 36) / 2 tháng − 1 ngày = 20/10/2026 + 24 tháng − 1 ngày = 19/10/2028.

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `18/10/2027` | `19/10/2027` | `20/10/2027` | `19/10/2028` | `18/10/2029` | `19/10/2029` | `20/10/2029` |

Khi một ca dùng Ngày hiệu lực khác, Ngày hết hạn danh nghĩa tính lại bằng Ngày hiệu lực + 24 tháng − 1 ngày.

*Bảng quyết định của biến X6:*

- **C1:** Có nhập. **C2:** Ngày có thật. **C3:** Sau Ngày hiệu lực. **C4:** Thời hạn trong `[12, 36]` tháng.
- **A1:** "Ngày hết hạn không được để trống". **A2:** "Ngày hết hạn không hợp lệ". **A3:** "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước". **A4:** Hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X6-N1 | X6-N2 | X6-N3 | min- = `18/10/2027`, max+ = `20/10/2029` | min, min+, nom, max-, max |
| Số giá trị | 1 | 1 | 1 | 2 | 5 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X6:* 4 vùng (1 hợp lệ, 3 không hợp lệ); 7 giá trị biên min- … max+ (không trùng vùng nào); 5 luật → **10 giá trị kiểm thử** (5 không hợp lệ, 5 hợp lệ).

**g) Xét biến X7 – Đơn vị công tác theo HĐ**

*Ràng buộc:* bắt buộc chọn trên cây. *Phân vùng:* X7-V1 đã chọn (`Khoa Công nghệ thông tin`); X7-N1 bị xóa trắng. *Giá trị biên:* không có.

*Kết luận biến X7:* 2 vùng (1 hợp lệ, 1 không hợp lệ); không có giá trị biên; **2 giá trị kiểm thử**.

**h) Xét biến X8 – Nội dung hợp đồng**

*Ràng buộc:* không bắt buộc, tự do. *Phân vùng:* X8-V1 có nội dung (`Bổ sung điều khoản làm việc tại cơ sở 2`); X8-V2 để trống. Cả hai hợp lệ. *Giá trị biên:* không có.

*Kết luận biến X8:* 2 vùng (2 hợp lệ, 0 không hợp lệ); không có giá trị biên; **2 giá trị kiểm thử**.

**i) Xét biến X9 – File PDF đính kèm**

*Ràng buộc:* không bắt buộc; tệp mới (nếu thay) phải là `.pdf`. *Phân vùng:* X9-V1 giữ tệp cũ (`HD_2026_130.pdf`); X9-V2 thay bằng tệp PDF mới (`HD_2026_130_ky_lai.pdf`); X9-N1 thay bằng tệp không phải PDF (`HD_2026_130.docx`). *Giá trị biên:* không có.

*Kết luận biến X9:* 3 vùng (2 hợp lệ, 1 không hợp lệ); không có giá trị biên; **3 giá trị kiểm thử**.

**j) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của bảng quyết định từng biến ở mục a–i); thứ tự điều kiện là thứ tự kiểm tra RB1–RB6. X2 chỉ có giá trị hợp lệ nên không thành điều kiện.

- **C1:** HĐ "Chưa có hiệu lực" khi mở (X1-C1). **C2:** Số HĐ có nhập, đúng loại ký tự (X3-R1, R2 không xảy ra). **C3:** Ngày ký hợp lệ (X4-R4). **C4:** Ngày hiệu lực có nhập, có thật (X5-R1, R2 không xảy ra). **C5:** Ngày hết hạn có nhập, có thật (X6-R1, R2 không xảy ra). **C6:** Đã chọn Đơn vị (X7). **C7:** Tệp mới (nếu có) là PDF (X9). **C8:** Khi lưu, HĐ còn tồn tại trong CSDL (X1-C2). **C9:** Khi lưu, Ngày hiệu lực hiện có `> hôm nay` (X1-C3). **C10:** Ngày hiệu lực mới `> hôm nay` (X5-C3). **C11:** Ngày hết hạn sau Ngày hiệu lực, thời hạn trong `[12, 36]` tháng (X6-R3, R4 không xảy ra). **C12:** Ngày hiệu lực sau HĐ trước (X5-C4). **C13:** Số HĐ không trùng HĐ khác (X3-C3).
- **A1:** Ẩn / vô hiệu hóa nút "Sửa hợp đồng", "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." (A1). **A2:** Báo lỗi Số HĐ (A1, A2 của X3). **A3:** Báo lỗi Ngày ký. **A4:** Báo lỗi Ngày hiệu lực (A1, A2 của X5). **A5:** Báo lỗi Ngày hết hạn (A1, A2 của X6). **A6:** "Vui lòng chọn đơn vị công tác". **A7:** "Chỉ chấp nhận tệp PDF". **A8:** Từ chối lưu, "Không tìm thấy hợp đồng" *(giả định)*. **A9:** Từ chối lưu, "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.". **A10:** "Ngày hiệu lực phải sau ngày hiện tại". **A11:** "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước". **A12:** "Số hợp đồng đã tồn tại". **A13:** Cập nhật thành công, ghi lịch sử. Các hành động A2–A12 đều quay lại màn hình chỉnh sửa (E1), HĐ không đổi và **không** ghi dòng lịch sử thay đổi nào.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 | R11 | R12 | R13 | R14 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T | T | T | T | T | T | T | T | T |
| C2 | – | F | T | T | T | T | T | T | T | T | T | T | T | T |
| C3 | – | – | F | T | T | T | T | T | T | T | T | T | T | T |
| C4 | – | – | – | F | T | T | T | T | T | T | T | T | T | T |
| C5 | – | – | – | – | F | T | T | T | T | T | T | T | T | T |
| C6 | – | – | – | – | – | F | T | T | T | T | T | T | T | T |
| C7 | – | – | – | – | – | – | F | T | T | T | T | T | T | T |
| C8 | – | – | – | – | – | – | – | F | T | T | T | T | T | T |
| C9 | – | – | – | – | – | – | – | – | F | T | T | T | T | T |
| C10 | – | – | – | – | – | – | – | – | – | F | T | T | T | T |
| C11 | – | – | – | – | – | – | – | – | – | – | F | T | T | T |
| C12 | – | – | – | – | – | – | – | – | – | – | – | F | T | T |
| C13 | – | – | – | – | – | – | – | – | – | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 | A7 | A8 | A9 | A10 | A11 | A11 | A12 | A13 |
| Giá trị kiểm thử (từ mục a–i và ca quan hệ RB5) | X1-R1 (X1-N1, N2, N3; HĐ vừa chuyển T4) | X3-R1, R2; ca hai trường sai X3 + X4 (RB2) | X4-R1, R2, R3 | X5-R1, R2 (2) | X6-R1, R2 | X7-N1 | X9-N1 | X1-R2 (X1-N4) | X1-R3 (min-) | X5-R3 (2) | X6-R3; X6-R4 (min-, max+) | X5-R4 | X3-R3 | các giá trị hợp lệ của X1–X9; RB5: HĐ trước chấm dứt trước hạn |
| Số ca kiểm thử | 4 | 3 | 3 | 3 | 2 | 1 | 1 | 1 | 1 | 2 | 3 | 1 | 1 | 16 |

*Kiểm tra đầy đủ:* 4096 + 2048 + 1024 + 512 + 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 8192 = 2¹³.

*Vì sao thêm C8 (14 luật thay vì 13):* mã rút gọn có nhánh "không tìm thấy HĐ" (câu 3) với thông báo riêng, xảy ra **trước** kiểm tra trạng thái (câu 5), nên phải là một điều kiện riêng đứng trước C9; gộp vào C9 sẽ khiến một luật có hai hành động khác nhau. *Vì sao R2 có 3 ca:* 2 giá trị không hợp lệ của X3 và 1 ca có hai trường sai cùng lúc (Số HĐ sai ký tự, Ngày ký trống) để kiểm tra RB2 "báo lỗi ở trường sai đầu tiên".

*Số ca của luật R14 (thành công):* mỗi lần chỉ cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: dữ liệu chuẩn (X1 nom `HĐ-2026-130`, X3-V1 `HĐ-2026-130A`, X4 nom, X5 nom `20/10/2026`, X6 nom `19/10/2028`, X7-V1, X8-V1, X9-V1).
- X1 chạy qua min, min+: **2** ca. X3 nhận X3-V2 (giữ nguyên số cũ): **1** ca. X4 chạy qua max-, max: **2** ca.
- X5 chạy qua RB4 min, min+ và RB5 min, min+: **4** ca (Ngày hết hạn tính lại = Ngày hiệu lực + 24 tháng − 1 ngày). X6 chạy qua min, min+, max-, max: **4** ca.
- 1 ca X8-V2 (để trống Nội dung) và X9-V2 (thay tệp PDF mới).
- 1 ca kiểm tra quan hệ X5 với HĐ trước đã chấm dứt trước hạn: `07/10/2026 < 12/10/2026 < 31/10/2026` (Ngày chấm dứt < Ngày hiệu lực mới < Ngày hết hạn ban đầu). Theo RB5, C12 là T; nếu hệ thống lấy nhầm Ngày hết hạn ban đầu, C12 sẽ thành F và dẫn tới R12 thay vì R14.
- R14 = 1 + 2 + 1 + 2 + 4 + 4 + 1 + 1 = **16** ca.

*Kết luận:* bảng quyết định có 14 luật, suy ra **4 + 3 + 3 + 3 + 2 + 1 + 1 + 1 + 1 + 2 + 3 + 1 + 1 + 16 = 42 ca kiểm thử** (26 ca không hợp lệ, 16 ca thành công).

**k) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* HĐ cần sửa `HĐ-2026-130` của CB2026130, hiện có: L1, Số HĐ `HĐ-2026-130`, Ngày ký `01/10/2026`, hiệu lực `19/10/2026` – `18/10/2028`, Đơn vị `Khoa Công nghệ thông tin`, Nội dung `Giảng dạy, nghiên cứu khoa học theo phân công của Khoa`, tệp `HD_2026_130.pdf`, "Chưa có hiệu lực", không có HĐ trước. "Dữ liệu chuẩn" (giá trị sau khi sửa) = Số HĐ `HĐ-2026-130A`, Ngày ký `01/10/2026`, Ngày hiệu lực `20/10/2026`, Ngày hết hạn `19/10/2028`, Đơn vị `Khoa Công nghệ thông tin`, Nội dung `Bổ sung điều khoản làm việc tại cơ sở 2`, giữ tệp cũ. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với dữ liệu chuẩn (riêng TC_UC1.27_39 cố ý thay hai giá trị để kiểm tra RB2). Mọi ca không hợp lệ (TC_UC1.27_01–21, 38–42) đều mong đợi thêm: HĐ không đổi và **không** có dòng lịch sử thay đổi mới. CSDL có sẵn (khôi phục trước mỗi ca): `HĐ-2025-131` "Còn hiệu lực" (CB2026131); `HĐ-2024-030` "Chờ gia hạn" (CB2026021, 01/11/2024 – 31/10/2026); `HĐ-2022-011` "Hết hiệu lực" (CB2026010, hết hạn 31/12/2024); `HĐ-2026-045` "Chưa có hiệu lực" (CB2026021, 01/11/2026 – 31/10/2028, HĐ trước là `HĐ-2024-030`); `HĐ-2026-132` (CB2026132, L1, `10/10/2026` – `09/10/2028`) và `HĐ-2026-133` (CB2026133, L1, `11/10/2026` – `10/10/2028`) "Chưa có hiệu lực", mỗi nhân sự **không có HĐ trước** (nên RB5 chỉ xét thứ tự ngày và thời hạn); `HĐ-2026-134` (CB2026134, L1, `09/10/2026` – `08/10/2028`, không có HĐ trước), trạng thái trong CSDL vẫn "Chưa có hiệu lực"; `HĐ-2026-101` (CB2026101). Hôm nay `09/10/2026`.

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

**l) Liên hệ với sơ đồ chuyển trạng thái của HĐ**

Vòng đời HĐ được lập ở UC 1.28 mục f. Sự kiện "Sửa hợp đồng" chỉ hợp lệ ở "Chưa có hiệu lực" và giữ nguyên trạng thái (chuyển T3, TC_UC1.27_22–37). Ở "Còn hiệu lực", "Chờ gia hạn", "Hết hiệu lực" sự kiện này là **chuyển không hợp lệ** (ô `–` của bảng trạng thái) → TC_UC1.27_01–03. TC_UC1.27_38 phủ chuyển T4 ("Chưa có hiệu lực" → "Còn hiệu lực" khi đến Ngày hiệu lực) rồi thử lại ô `–` (Còn hiệu lực × Sửa); TC_UC1.27_15 là trường hợp T4 đã đến hạn nhưng hệ thống chưa kịp chuyển.


**1.28. Use Case: Chấm dứt hợp đồng lao động trước hạn**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.28: CHẤM DỨT HỢP ĐỒNG LAO ĐỘNG TRƯỚC HẠN

**a) Mục đích và phạm vi**

- *Mục đích:* kết thúc sớm một hợp đồng lao động (HĐ) đang còn hiệu lực (nhân sự xin nghỉ, hai bên thỏa thuận…), lưu ngày và lý do chấm dứt làm căn cứ cho việc ký HĐ mới (Ngày chấm dứt trở thành "Ngày kết thúc HĐ cũ" ở UC 1.25) và cho việc đánh dấu thôi việc (UC 1.33).
- *Người dùng:* Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần chấm dứt **một** HĐ "Còn hiệu lực"; HĐ không bị xóa mà chuyển sang "Hết hiệu lực". Các HĐ khác của nhân sự giữ nguyên. Nhân sự kiêm nhiệm có thể có đồng thời hai HĐ đang áp dụng ở hai đơn vị công tác *(giả định, suy từ bước 10 của Use Case "nếu đây là hợp đồng còn hiệu lực duy nhất")*. HĐ "Chờ gia hạn" (còn ≤ 30 ngày) không chấm dứt trước hạn được, như đặc tả gốc.
- *Cách dùng:* mở chi tiết HĐ (UC 4.26) → nhấn "Chấm dứt trước hạn" → nhập Ngày chấm dứt, Lý do → nhấn "Xác nhận" trên biểu mẫu → chọn "Xác nhận" hoặc "Hủy" ở hộp thoại.

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Hợp đồng cần chấm dứt | Chọn trên màn hình chi tiết HĐ (UC 4.26) | Có | HĐ đã có trong CSDL, trạng thái "Còn hiệu lực" | – | – | "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" (A2), không mở biểu mẫu (hoặc từ chối khi xác nhận nếu HĐ đã đổi trạng thái – RB4); HĐ không còn trong CSDL khi xác nhận: "Không tìm thấy hợp đồng" *(giả định, theo mã rút gọn)* |
| X2 | Ngày chấm dứt trước hạn | Ngày `dd/mm/yyyy` | Có | Ngày có thật trên lịch, đúng định dạng | `Ngày hiệu lực HĐ ≤ Ngày chấm dứt < Ngày hết hạn HĐ` (chấm dứt đúng Ngày hết hạn không còn là "trước hạn") | Không ràng buộc với ngày hiện tại | Trống: "Ngày chấm dứt trước hạn không được để trống" *(giả định)*; không có thật: "Ngày chấm dứt trước hạn không hợp lệ" *(giả định)*; ngoài khoảng: "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" |
| X3 | Lý do chấm dứt | Chuỗi ký tự | Có | Có ít nhất một ký tự khác khoảng trắng (không tính khoảng trắng hai đầu) | – (đặc tả không giới hạn độ dài) | – | "Lý do chấm dứt không được để trống" |
| X4 | Xác nhận thao tác | Hộp thoại "Xác nhận" / "Hủy" | Có | Xác nhận hoặc Hủy | – | – | – (Hủy: đóng hộp thoại, A1) |
| X5 | HĐ đang áp dụng khác của nhân sự | Dữ liệu trong CSDL (người dùng không nhập) | – | Có / không có HĐ "Còn hiệu lực" hoặc "Chờ gia hạn" khác (HĐ "Chưa có hiệu lực" chưa áp dụng nên **không** tính – theo mục a của UC 1.25) | – | Quyết định thông báo ở bước 10 | – |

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
| X2 trống / không có thật, X3 trống / chỉ khoảng trắng | Thông báo của trường sai đầu tiên (bảng b); không hiện hộp thoại | Không thay đổi |
| Chọn "Hủy" ở hộp thoại | Đóng hộp thoại (A1) | Không thay đổi |
| HĐ bị xóa sau khi mở biểu mẫu | "Không tìm thấy hợp đồng" *(giả định)* | Không thay đổi |
| HĐ đổi trạng thái (không còn "Còn hiệu lực") giữa lúc mở biểu mẫu và lúc xác nhận | "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" | Không thay đổi |
| X2 ngoài `[Ngày hiệu lực, Ngày hết hạn)` | "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Không thay đổi |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.28: CHẤM DỨT HỢP ĐỒNG LAO ĐỘNG TRƯỚC HẠN

*Cách làm:* xét lần lượt từng biến X1–X5 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (trạng thái HĐ, ngày có thật hay không, có / không có ký tự…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc khoảng ngày; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**. Ngày thực hiện kiểm thử (hôm nay) là `09/10/2026`. *Quy ước `nom`:* khoảng đóng hai phía thì `nom` = (min + max) / 2; ràng buộc chỉ có một cận thì không tính được (min + max) / 2 nên `nom` lấy **giá trị đại diện của vùng hợp lệ** trong bảng phân vùng; `nom` trùng một giá trị biên thì ghi rõ và không tính thêm. Mỗi *Kết luận biến* chốt: số vùng (hợp lệ / không hợp lệ), số giá trị biên, số luật → số giá trị kiểm thử.

*Lưu ý về ngày:* mọi giá trị biên ngày tính theo **ngày chạy thực tế**; các bảng dưới đây dùng hôm nay = `09/10/2026` làm ví dụ, khi chạy lại phải dịch mọi ngày trong dữ liệu theo ngày chạy (giữ nguyên khoảng cách so với hôm nay).

**a) Xét biến X1 – Hợp đồng cần chấm dứt**

*Ràng buộc:* HĐ "Còn hiệu lực" khi nhấn "Chấm dứt trước hạn" và khi chọn "Xác nhận" (RB1, RB4); HĐ còn tồn tại khi xác nhận.

*Phân vùng tương đương* (theo trạng thái HĐ):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | HĐ "Còn hiệu lực" | Có | `HĐ-2025-120` | Mở biểu mẫu chấm dứt |
| X1-N1 | HĐ "Chưa có hiệu lực" | Không | `HĐ-2026-123` | A2 |
| X1-N2 | HĐ "Chờ gia hạn" | Không | `HĐ-2024-030` | A2 |
| X1-N3 | HĐ "Hết hiệu lực" | Không | `HĐ-2022-011` | A2 |
| X1-N4 | HĐ không còn trong CSDL khi xác nhận (bị xóa sau khi mở biểu mẫu) | Không | `HĐ-2025-120` bị xóa | "Không tìm thấy hợp đồng" |

*Giá trị biên:* không có – trạng thái HĐ là tập không có thứ tự.

*Giải thích:* RB4 kiểm tra lại trạng thái **lúc xác nhận**, nên ngoài giá trị của X1-N2 lúc mở biểu mẫu còn thử thêm một HĐ "Còn hiệu lực" lúc mở nhưng đã tự chuyển "Chờ gia hạn" lúc xác nhận (`HĐ-2025-125`, chuyển T5 ở mục f). X1-N4 ứng với nhánh "không tìm thấy HĐ" của mã rút gọn (câu 4).

*Kết luận biến X1:* 5 vùng (1 hợp lệ, 4 không hợp lệ); không có giá trị biên; mỗi vùng 1 giá trị, X1-N2 thêm 1 giá trị đổi trạng thái lúc xác nhận → **6 giá trị kiểm thử** (5 không hợp lệ, 1 hợp lệ).

**b) Xét biến X2 – Ngày chấm dứt trước hạn**

*Ràng buộc:* bắt buộc; ngày có thật; `Ngày hiệu lực HĐ ≤ Ngày chấm dứt < Ngày hết hạn HĐ`.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X2-V1 | Ngày có thật, đúng định dạng `dd/mm/yyyy` | Có | `30/09/2026` |
| X2-N1 | Để trống | Không | *(trống)* |
| X2-N2 | Sai định dạng hoặc ngày không có thật | Không | `31/09/2026` (không có thật), `2026-09-30` (sai định dạng) |

*Giải thích:* X2-N2 lấy mỗi kiểu lỗi một giá trị (phân tích theo mẫu `dd/mm/yyyy` và kiểm tra lịch là hai cơ chế khác nhau).

*Giá trị biên* (chỉ có nghĩa với X2-V1). Với `HĐ-2025-120` hiệu lực `01/10/2025`, hết hạn `30/09/2027`: khoảng **nửa mở** – phía dưới dấu `≤` nên `min` = Ngày hiệu lực = 01/10/2025; phía trên dấu `<` nên `max` = Ngày hết hạn − 1 ngày = 29/09/2027; bước 1 ngày. Từ 01/10/2025 đến 29/09/2027 có 728 ngày nên `nom` = 01/10/2025 + 364 ngày = 30/09/2026.

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `30/09/2025` | `01/10/2025` | `02/10/2025` | `30/09/2026` | `28/09/2027` | `29/09/2027` | `30/09/2027` (= Ngày hết hạn) |

*Bảng quyết định của biến X2:*

- **C1:** Có nhập. **C2:** Đúng định dạng, ngày có thật. **C3:** `≥ Ngày hiệu lực`. **C4:** `< Ngày hết hạn`.
- **A1:** "Ngày chấm dứt trước hạn không được để trống". **A2:** "Ngày chấm dứt trước hạn không hợp lệ". **A3:** "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn". **A4:** Ngày chấm dứt hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X2-N1 | X2-N2: `31/09/2026`, `2026-09-30` | min- = `30/09/2025` | max+ = `30/09/2027` | min, min+, nom, max-, max |
| Số giá trị | 1 | 2 | 1 | 1 | 5 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X2:* 3 vùng (1 hợp lệ, 2 không hợp lệ); 7 giá trị biên min- … max+ (không trùng vùng nào; khoảng có đủ hai cận nên `nom` = (min + max) / 2); 5 luật → **10 giá trị kiểm thử** (5 không hợp lệ, 5 hợp lệ).

**c) Xét biến X3 – Lý do chấm dứt**

*Ràng buộc:* bắt buộc; có ít nhất một ký tự khác khoảng trắng.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X3-V1 | Có ít nhất một ký tự khác khoảng trắng | Có | `Nhân sự xin nghỉ việc theo nguyện vọng` |
| X3-N1 | Chuỗi rỗng (không có ký tự nào) | Không | *(trống)* |
| X3-N2 | Chỉ gồm khoảng trắng | Không | `"   "` (3 khoảng trắng) |

*Giá trị biên:* không có – đặc tả không giới hạn độ dài tối đa; cận dưới "ít nhất 1 ký tự" chính là ranh giới giữa X3-N1/N2 và X3-V1 nên không tính thêm.

*Bảng quyết định của biến X3:*

- **C1:** Có ký tự. **C2:** Có ký tự khác khoảng trắng.
- **A1:** "Lý do chấm dứt không được để trống". **A2:** Lý do hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A1 | A2 |
| Giá trị kiểm thử lấy từ | X3-N1 | X3-N2 | X3-V1 |
| Số giá trị | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2².

*Kết luận biến X3:* 3 vùng (1 hợp lệ, 2 không hợp lệ); không có giá trị biên; 3 luật → **3 giá trị kiểm thử** (2 không hợp lệ, 1 hợp lệ).

**d) Xét biến X4 – Xác nhận thao tác**

*Ràng buộc:* Xác nhận / Hủy. *Phân vùng:* X4-V1 Xác nhận; X4-V2 Hủy. Cả hai là lựa chọn hợp lệ, kết quả khác nhau (cập nhật / không cập nhật). *Giá trị biên:* không có.

*Kết luận biến X4:* 2 vùng (2 hợp lệ, 0 không hợp lệ); không có giá trị biên; **2 giá trị kiểm thử**.

**e) Xét biến X5 – HĐ đang áp dụng khác của nhân sự**

*Ràng buộc:* không phải lỗi; quyết định có hiện thông báo UC 1.33 hay không. "HĐ đang áp dụng" gồm "Còn hiệu lực" và "Chờ gia hạn"; HĐ "Chưa có hiệu lực" không tính.

*Phân vùng tương đương* (theo HĐ còn lại của nhân sự sau khi chấm dứt):

| Vùng | Dữ liệu trong vùng | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- |
| X5-V1 | Không còn HĐ nào khác | `HĐ-2025-120` là HĐ duy nhất của CB2026120 | Có thông báo UC 1.33 |
| X5-V2 | Còn HĐ "Còn hiệu lực" khác | CB2026121: `HĐ-2025-121` và `HĐ-2026-122` | Không thông báo |
| X5-V3 | Còn HĐ "Chờ gia hạn" khác | CB2026124: `HĐ-2025-124` và `HĐ-2024-129` ("Chờ gia hạn", hết hạn `31/10/2026`) | Không thông báo |
| X5-V4 | Chỉ còn HĐ "Chưa có hiệu lực" | CB2026126: `HĐ-2025-127` và `HĐ-2026-128` ("Chưa có hiệu lực", từ `01/11/2026`) | Có thông báo UC 1.33 |

*Giải thích:* RB6 dựa trên **trạng thái** của HĐ còn lại chứ không chỉ "còn HĐ hay không", nên mỗi trạng thái của HĐ còn lại là một vùng; V3 và V4 là hai chỗ dễ sai nhất (đếm thiếu "Chờ gia hạn", hoặc đếm nhầm HĐ "Chưa có hiệu lực" là đang áp dụng). Cả 4 vùng đều hợp lệ (không phải lỗi). *Giá trị biên:* không có – trạng thái là tập không có thứ tự.

*Kết luận biến X5:* 4 vùng (4 hợp lệ, 0 không hợp lệ); không có giá trị biên; **4 giá trị kiểm thử**.

**f) Sơ đồ chuyển trạng thái của HĐ (dùng chung cho UC 1.25, 1.27, 1.28)**

HĐ là một máy trạng thái hữu hạn; UC 1.25 tạo HĐ, UC 1.27 sửa HĐ, UC 1.28 chấm dứt HĐ, còn một số chuyển do hệ thống tự thực hiện theo ngày. Phần này lập **một lần** cho cả ba UC.

*Trạng thái:* **S0** (Chưa tồn tại – trạng thái giả trước khi tạo), **S1** Chưa có hiệu lực, **S2** Còn hiệu lực, **S3** Chờ gia hạn, **S4** Hết hiệu lực (gồm hết hạn tự nhiên và bị chấm dứt trước hạn).

*Sự kiện:* **SK1** Thêm mới HĐ với Ngày hiệu lực `> hôm nay` (UC 1.25); **SK2** Thêm mới HĐ với Ngày hiệu lực `≤ hôm nay` (UC 1.25); **SK3** Sửa HĐ, lưu hợp lệ (UC 1.27); **SK4** Đến Ngày hiệu lực (hệ thống); **SK5** Còn `≤ thoiGianChoGiaHan` (30) ngày đến Ngày hết hạn (hệ thống); **SK6** Qua Ngày hết hạn (hệ thống); **SK7** Chấm dứt trước hạn, chọn "Xác nhận" (UC 1.28); **SK8** Chấm dứt trước hạn, chọn "Hủy" ở hộp thoại (UC 1.28).

*Giả định:* HĐ tạo bằng SK2 có thời hạn ≥ 12 tháng nên thường bắt đầu ở S2; nếu lúc tạo đã còn ≤ 30 ngày thì hệ thống áp dụng SK5 ngay. Chấm dứt (SK7) chuyển S4 ngay khi xác nhận (RB5).

*Bảng trạng thái* (hàng = trạng thái hiện tại, cột = sự kiện, ô = trạng thái kế tiếp kèm mã chuyển; `–` = sự kiện không hợp lệ / không xảy ra ở trạng thái đó):

| Trạng thái \ Sự kiện | SK1 | SK2 | SK3 | SK4 | SK5 | SK6 | SK7 | SK8 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| S0 Chưa tồn tại | S1 (T1) | S2 (T2) | – | – | – | – | – | – |
| S1 Chưa có hiệu lực | – | – | S1 (T3) | S2 (T4) | – | – | – | – |
| S2 Còn hiệu lực | – | – | – | – | S3 (T5) | – | S4 (T6) | S2 (T7) |
| S3 Chờ gia hạn | – | – | – | – | – | S4 (T8) | – | – |
| S4 Hết hiệu lực | – | – | – | – | – | – | – | – |

Bảng có 5 × 8 = 40 ô: 8 ô hợp lệ (T1–T8), 32 ô `–`. SK1, SK2 ở S1–S4 là `–` vì thêm mới luôn tạo một HĐ **khác** (HĐ hiện có không đổi).

*Ánh xạ chuyển hợp lệ → ca kiểm thử:*

| Mã | Chuyển | Ca kiểm thử |
| :--- | :--- | :--- |
| T1 | S0 –SK1→ S1 | TC_UC1.25_25 (và các ca R14 của UC 1.25) |
| T2 | S0 –SK2→ S2 | TC_UC1.25_23, TC_UC1.25_24 |
| T3 | S1 –SK3→ S1 | TC_UC1.27_22 (và các ca R14 của UC 1.27) |
| T4 | S1 –SK4→ S2 | TC_UC1.27_38 |
| T5 | S2 –SK5→ S3 | TC_UC1.28_19 |
| T6 | S2 –SK7→ S4 | TC_UC1.28_11 (và các ca R9, R10 của UC 1.28) |
| T7 | S2 –SK8→ S2 | TC_UC1.28_08 |
| T8 | S3 –SK6→ S4 | TC_UC1.25_54 (bước 0) |

*Chuyển không hợp lệ được thử (ca âm từ ô `–`):* (S1, SK7) TC_UC1.28_01; (S3, SK7) TC_UC1.28_02 và TC_UC1.28_19 (sau T5); (S4, SK7) TC_UC1.28_03; (S2, SK3) TC_UC1.27_01 và TC_UC1.27_38 (sau T4); (S3, SK3) TC_UC1.27_02; (S4, SK3) TC_UC1.27_03. Ở các trạng thái này biểu mẫu sửa / chấm dứt không mở nên SK8 cũng không xảy ra (cùng các ca trên). Các ô `–` còn lại là sự kiện không thể phát sinh về mặt vật lý (ví dụ SK4 "đến Ngày hiệu lực" khi HĐ đã ở S2, S4 là trạng thái cuối) nên không sinh ca.

*Mức bao phủ:* **mọi trạng thái** (theo slide) – S0 (tiền điều kiện mọi ca UC 1.25), S1 (TC_UC1.25_25), S2 (TC_UC1.25_23), S3 (TC_UC1.28_19), S4 (TC_UC1.28_11): 5/5. **Mọi chuyển hợp lệ / 0-switch** *(mở rộng ngoài slide)*: 8/8 (bảng ánh xạ trên). Chuyển không hợp lệ: 6/6 ô `–` có thể phát sinh từ giao diện (SK3, SK7 ở các trạng thái khác S1, S2 tương ứng).

**g) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của bảng quyết định từng biến ở mục a–e); thứ tự điều kiện là thứ tự kiểm tra RB1–RB6.

- **C1:** HĐ "Còn hiệu lực" khi nhấn "Chấm dứt trước hạn" (X1). **C2:** Ngày chấm dứt có nhập, có thật (X2-R1, R2 không xảy ra). **C3:** Lý do hợp lệ (X3-R3). **C4:** Chọn "Xác nhận" ở hộp thoại (X4). **C5:** Khi xác nhận, HĐ còn tồn tại (X1-N4). **C6:** Khi xác nhận, HĐ vẫn "Còn hiệu lực" (RB4). **C7:** Ngày chấm dứt `≥ Ngày hiệu lực` (X2-C3). **C8:** Ngày chấm dứt `< Ngày hết hạn` (X2-C4). **C9:** Không còn HĐ đang áp dụng khác (X5).
- **A1:** "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" (A2 của Use Case). **A2:** Báo lỗi Ngày chấm dứt (A1, A2 của X2), không hiện hộp thoại. **A3:** "Lý do chấm dứt không được để trống", không hiện hộp thoại. **A4:** Đóng hộp thoại, không cập nhật (A1 của Use Case). **A5:** "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn", không cập nhật. **A6:** HĐ "Hết hiệu lực", lưu ngày và lý do, cập nhật trạng thái hợp đồng của nhân sự. **A7:** Hiện thông báo xem xét UC 1.33. **A8:** "Không tìm thấy hợp đồng" *(giả định)*, không cập nhật. **A9:** Từ chối khi xác nhận, "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực", không cập nhật.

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
| C9 | – | – | – | – | – | – | – | – | T | F |
| Hành động | A1 | A2 | A3 | A4 | A8 | A9 | A5 | A5 | A6, A7 | A6 |
| Giá trị kiểm thử (từ mục a–f) | X1-N1, N2, N3 | X2-R1, R2 (2) | X3-R1, R2 | X4-V2 | X1-N4 | HĐ chuyển "Chờ gia hạn" lúc xác nhận (T5) | X2-R3 (min-) | X2-R4 (max+) | các giá trị hợp lệ, X5-V1, X5-V4 | X5-V2, X5-V3 |
| Số ca kiểm thử | 3 | 3 | 2 | 1 | 1 | 1 | 1 | 1 | 6 | 2 |

*Kiểm tra đầy đủ:* 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 512 = 2⁹.

*Vì sao thêm C5, C6 (10 luật thay vì 8):* RB4 kiểm tra lại HĐ **sau** khi chọn "Xác nhận" (mã rút gọn câu 4, 6), với hai thông báo khác nhau; trạng thái lúc xác nhận có thể khác lúc mở biểu mẫu (C1) nên phải là điều kiện riêng.

*Số ca của luật R9 (thành công, có thông báo UC 1.33):* mỗi lần chỉ cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: X1-V1 `HĐ-2025-120`, X2 nom `30/09/2026`, X3-V1, X4-V1, X5-V1.
- X2 chạy qua min, min+, max-, max: **4** ca. X5 nhận X5-V4 (chỉ còn HĐ "Chưa có hiệu lực"): **1** ca. Các biến khác không có biên.
- R9 = 1 + 4 + 1 = **6** ca; R10 = 2 ca (X5-V2, X5-V3, các biến khác danh nghĩa).

*Kết luận:* bảng quyết định có 10 luật, suy ra **3 + 3 + 2 + 1 + 1 + 1 + 1 + 1 + 6 + 2 = 21 ca kiểm thử** (13 ca không hợp lệ / hủy, 8 ca thành công).

**h) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* "dữ liệu chuẩn" = HĐ `HĐ-2025-120` của CB2026120 ("Còn hiệu lực", 01/10/2025 – 30/09/2027, HĐ đang áp dụng duy nhất của nhân sự), Ngày chấm dứt `30/09/2026`, Lý do `Nhân sự xin nghỉ việc theo nguyện vọng`, chọn "Xác nhận" ở hộp thoại. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với dữ liệu chuẩn. CSDL có sẵn (khôi phục HĐ về "Còn hiệu lực" trước mỗi ca): `HĐ-2026-123` "Chưa có hiệu lực" (CB2026122, từ 20/10/2026); `HĐ-2024-030` "Chờ gia hạn" (CB2026021, hết hạn 31/10/2026); `HĐ-2022-011` "Hết hiệu lực" (CB2026010, hết hạn 31/12/2024); CB2026121 có hai HĐ "Còn hiệu lực": `HĐ-2025-121` (01/10/2025 – 30/09/2027) và `HĐ-2026-122` (kiêm nhiệm, 01/01/2026 – 31/12/2027); CB2026124 có `HĐ-2025-124` "Còn hiệu lực" (01/10/2025 – 30/09/2027) và `HĐ-2024-129` "Chờ gia hạn" (kiêm nhiệm, 01/11/2024 – 31/10/2026); CB2026125 có `HĐ-2025-125` (L1, 09/11/2025 – 08/11/2026, HĐ duy nhất); CB2026126 có `HĐ-2025-127` "Còn hiệu lực" (01/10/2025 – 30/09/2027) và `HĐ-2026-128` "Chưa có hiệu lực" (kiêm nhiệm, từ 01/11/2026). Hôm nay `09/10/2026`. *Giả định cho TC_UC1.28_14, 15 (Ngày chấm dứt sau hôm nay):* HĐ chuyển "Hết hiệu lực" ngay khi xác nhận, không chờ đến Ngày chấm dứt (RB5); nếu hệ thống thực tế chờ đến Ngày chấm dứt mới đổi trạng thái thì hai ca này phải đổi kết quả mong đợi thành "vẫn 'Còn hiệu lực' đến hết ngày chấm dứt".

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
