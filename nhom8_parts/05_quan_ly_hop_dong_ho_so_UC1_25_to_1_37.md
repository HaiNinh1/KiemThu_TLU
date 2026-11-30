**1.3. Quản lý hợp đồng lao động và hồ sơ nhân sự (UC 1.25-- 1.37)**

**1.25. Use Case: Thêm mới hợp đồng lao động**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.25: THÊM MỚI HỢP ĐỒNG LAO ĐỘNG

*Phụ trách: Ngô Đức Nam Khánh (2351060452)*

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
| X3 | Số HĐ | Chuỗi ký tự | Có | Chỉ gồm chữ in hoa (kể cả `Đ`), chữ số, dấu `-` và `/` *(giả định)* | – (đặc tả không giới hạn độ dài) | Duy nhất: chưa HĐ nào dùng số này | Trống: "Số hợp đồng không được để trống"; ký tự khác: "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /" *(giả định)*; trùng: "Số hợp đồng đã tồn tại" |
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
| RB7 | X5 ↔ hôm nay | Lưu thành công: `Ngày hiệu lực ≤ hôm nay` → HĐ "Còn hiệu lực"; `> hôm nay` → "Chưa có hiệu lực". Trạng thái hợp đồng của nhân sự cập nhật theo HĐ mới nhất; số lần ký loại HĐ của nhân sự tăng 1. |

*Đối chiếu với mã rút gọn của báo cáo* (`createContract` ở mục Kiểm thử hộp trắng của UC này): hàm mô phỏng một phần xử lý khi lưu, gồm kiểm tra nhân sự (câu 2), loại HĐ đang sử dụng (câu 5), thứ tự ngày (câu 7) và Số HĐ trùng (câu 10). Mã rút gọn không thực hiện RB4, không kiểm tra số lần ký k, thời hạn 12–36 tháng hay trùng thời gian với HĐ cũ. Hai mã BUG_UC1.25_01 và BUG_UC1.25_02 ghi nhận sai khác của hàm rút gọn với RB5; không phải kết luận về backend HRMS.

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Mọi trường hợp lệ, Số HĐ chưa có, `Ngày hiệu lực > hôm nay` | "Thêm mới hợp đồng thành công" *(giả định)*; HĐ mới hiện trong hồ sơ với trạng thái "Chưa có hiệu lực" | Thêm 1 bản ghi HĐ gắn với hồ sơ (kèm tệp PDF nếu có); số lần ký loại HĐ tăng 1; HĐ cũ (nếu có) giữ nguyên |
| Như trên nhưng `Ngày hiệu lực ≤ hôm nay` | Như trên, trạng thái HĐ mới "Còn hiệu lực" | Như trên; trạng thái hợp đồng của nhân sự = "Còn hiệu lực" |
| Chọn "Hủy" khi nhập Mã nhân sự | Quay lại danh sách nhân sự | Không thay đổi |
| X1 trống, không tồn tại hoặc nhân sự "Còn hiệu lực" | "Không thể tạo hợp đồng mới" (E1), use case kết thúc | Không thay đổi |
| X2 ngừng sử dụng / vượt số lần ký | "Loại hợp đồng đã ngừng sử dụng" / "Vui lòng chọn loại hợp đồng khác." (E2); quay lại chọn loại | Không thay đổi |
| Một trường X3–X9 sai ở biểu mẫu | Thông báo của trường sai đầu tiên (bảng b), giữ dữ liệu đã nhập | Không thay đổi |
| Thời hạn sai, Ngày hết hạn không sau Ngày hiệu lực, hoặc trùng thời gian HĐ cũ | "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3) | Không thay đổi |
| Số HĐ đã tồn tại | "Số hợp đồng đã tồn tại" | Không thay đổi |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.25: THÊM MỚI HỢP ĐỒNG LAO ĐỘNG

*Cách làm:* xét lần lượt từng biến X1–X9 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (loại ký tự, ngày có thật hay không, đã có / chưa có trong CSDL, trạng thái…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc so sánh trên miền có thứ tự (ngày, số ngày, số lần); (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**. Ngày thực hiện kiểm thử (hôm nay) là `09/10/2026`. *Quy ước `nom`:* khoảng đóng hai phía thì `nom` = (min + max) / 2; ràng buộc chỉ có một cận thì không tính được (min + max) / 2 nên `nom` lấy **giá trị đại diện của vùng hợp lệ** trong bảng phân vùng; `nom` trùng một giá trị biên thì ghi rõ và không tính thêm. Mỗi *Kết luận biến* chốt: số vùng (hợp lệ / không hợp lệ), số giá trị biên, số luật → số giá trị kiểm thử.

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

*Giá trị biên* của r (cận đóng một phía `r ≤ 30`, bước 1 ngày; r = Ngày hết hạn HĐ đang áp dụng − 09/10/2026). Phía dưới không phải biên hợp lệ / không hợp lệ: r < 0 nghĩa là HĐ đã hết hạn, nhân sự trở về "Chưa hợp đồng" và vẫn hợp lệ (X1-V1), nên không có `min-`, `min`, `min+`. Theo quy ước, `nom` lấy giá trị đại diện của X1-V2: r = 15 (CB2026102; cũng ≈ (0 + 30) / 2 vì HĐ đang áp dụng luôn có r ≥ 0).

| nom | max- | max | max+ |
| :---: | :---: | :---: | :---: |
| 15 (hết hạn `24/10/2026`) | 29 (hết hạn `07/11/2026`) | 30 (hết hạn `08/11/2026`) | 31 (hết hạn `09/11/2026`, trùng X1-N3) |

*Bảng quyết định của biến X1:*

- **C1:** Mã có nhập. **C2:** Mã có trong CSDL. **C3:** Nhân sự không "Còn hiệu lực" (chưa có HĐ đang áp dụng hoặc `r ≤ 30`).
- **A1:** Báo "Không thể tạo hợp đồng mới" (E1). **A2:** Mã hợp lệ, sang bước chọn Loại hợp đồng.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A1 | A1 | A2 |
| Giá trị kiểm thử lấy từ | X1-N1 (trống) | X1-N2 | max+ = 31 (X1-N3) | X1-V1 `CB2026101`; X1-V2 với nom = 15, max- = 29, max = 30 |
| Số giá trị | 1 | 1 | 1 | 4 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → 8 = 2³.

*Kết luận biến X1:* 5 vùng (2 hợp lệ, 3 không hợp lệ); 4 giá trị biên của r: nom = 15, max- = 29, max = 30, max+ = 31 (max+ trùng X1-N3); 4 luật → **7 giá trị kiểm thử** (3 không hợp lệ, 4 hợp lệ).

**b) Xét biến X2 – Loại hợp đồng**

*Ràng buộc:* bắt buộc chọn; loại đang sử dụng; số lần ký k (tính cả lần đang tạo) `≤ 1 + số lần gia hạn tối đa` (L1: `k ≤ 2`). Biểu mẫu thông tin HĐ chỉ mở sau khi đã chọn loại nên không có trường hợp "chưa chọn" khi nhấn "Lưu".

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X2-V1 | Loại đang sử dụng | Có | L1 `Hợp đồng xác định thời hạn` |
| X2-N1 | Loại đã ngừng sử dụng | Không | L2 `Hợp đồng theo mùa vụ` |

*Giá trị biên* của k: `k ≥ 1` luôn đúng (lần đang tạo là một lần ký) nên chỉ còn cận trên `k ≤ 2` (đóng, bước 1 lần). Miền chỉ có hai giá trị {1, 2} nên `max-` = 1 cũng là giá trị nhỏ nhất và không có `nom` riêng: `max-` = 1 (`CB2026101` ký L1 lần đầu), `max` = 2 (`CB2026102` ký L1 lần thứ hai), `max+` = 3 (`CB2026106` đã ký L1 hai lần).

*Bảng quyết định của biến X2:*

- **C1:** Loại đang sử dụng. **C2:** `k ≤ 2`.
- **A1:** Báo "Loại hợp đồng đã ngừng sử dụng". **A2:** Báo "Vui lòng chọn loại hợp đồng khác." (E2). **A3:** Loại hợp lệ, mở biểu mẫu thông tin HĐ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X2-N1 (L2) | max+ = 3 | max- = 1, max = 2 (đều thuộc X2-V1) |
| Số giá trị | 1 | 1 | 2 |

*Kiểm tra đầy đủ:* R1 = 2, R2 = 1, R3 = 1 → 4 = 2².

*Kết luận biến X2:* 2 vùng (1 hợp lệ, 1 không hợp lệ); 3 giá trị biên của k: max- = 1, max = 2, max+ = 3 (không trùng vùng nào); 3 luật → **4 giá trị kiểm thử** (2 không hợp lệ, 2 hợp lệ).

**c) Xét biến X3 – Số HĐ**

*Ràng buộc:* bắt buộc; chỉ chữ in hoa (kể cả `Đ`), chữ số, `-`, `/`; chưa HĐ nào dùng số này.

*Phân vùng tương đương:* gộp ràng buộc về loại ký tự và ràng buộc "chưa có trong CSDL" thành các vùng **rời nhau** (mỗi giá trị chỉ thuộc một vùng):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X3-V1 | Chỉ chữ in hoa, chữ số, `-`, `/` và **chưa có** trong CSDL | Có | `HĐ-2026-101` |
| X3-N1 | Để trống | Không | *(trống)* |
| X3-N2 | Có chữ thường, khoảng trắng hoặc ký tự đặc biệt khác | Không | `hđ 2026#101` |
| X3-N3 | Đúng loại ký tự nhưng **đã có** trong CSDL | Không | `HĐ-2025-102` (số HĐ hiện tại của CB2026102) |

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
| Giá trị kiểm thử lấy từ | X3-N1 | X3-N2 | X3-N3 | X3-V1 (`HĐ-2026-101`) |
| Số giá trị | 1 | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X3:* 4 vùng (1 hợp lệ, 3 không hợp lệ); không có giá trị biên; 4 luật → **4 giá trị kiểm thử** (3 không hợp lệ, 1 hợp lệ).

**d) Xét biến X4 – Ngày ký**

*Ràng buộc:* bắt buộc; ngày có thật, đúng định dạng; `≤ hôm nay`.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X4-V1 | Ngày có thật, đúng định dạng `dd/mm/yyyy` | Có | `01/10/2026` |
| X4-N1 | Để trống | Không | *(trống)* |
| X4-N2 | Sai định dạng hoặc ngày không có thật | Không | `31/09/2026` |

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
| Giá trị kiểm thử lấy từ | X4-N1 | X4-N2 | max+ = `10/10/2026` | nom = `01/10/2026`, max- = `08/10/2026`, max = `09/10/2026` |
| Số giá trị | 1 | 1 | 1 | 3 |

*Kiểm tra đầy đủ của bảng:* ba điều kiện nhị phân có **8 tổ hợp logic** (`2³`). Bốn luật R1–R4 lần lượt đại diện cho `4 + 2 + 1 + 1` tổ hợp. Đây là số tổ hợp được bảng bao quát, không phải số giá trị ngày đem thử.

*Kết luận biến X4:* 3 vùng theo nội dung ngày (trống, sai định dạng/ngày không có thật, ngày có thật đúng định dạng); với vùng cuối, xét thêm cận trên `09/10/2026`. Chọn **6 giá trị kiểm thử** cho 4 luật: `1 + 1 + 1 + 3`. R1 thử giá trị trống, R2 thử `31/09/2026`, R3 thử `max+`, R4 thử `nom`, `max-`, `max`. Tổng cộng 3 giá trị bị từ chối và 3 giá trị được chấp nhận.

**e) Xét biến X5 – Ngày hiệu lực**

*Ràng buộc:* bắt buộc; ngày có thật; nếu nhân sự đã có HĐ thì `> Ngày kết thúc HĐ cũ`; so với hôm nay quyết định trạng thái HĐ mới (không phải lỗi).

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X5-V1 | Ngày có thật, không trùng HĐ cũ, `≤ hôm nay` | Có | `09/10/2026` (`CB2026101`) | Lưu, HĐ "Còn hiệu lực" |
| X5-V2 | Ngày có thật, không trùng HĐ cũ, `> hôm nay` | Có | `10/10/2026` (`CB2026101`) | Lưu, HĐ "Chưa có hiệu lực" |
| X5-N1 | Để trống | Không | *(trống)* | "Ngày hiệu lực không được để trống" |
| X5-N2 | Sai định dạng hoặc ngày không có thật | Không | `31/11/2026` | "Ngày hiệu lực không hợp lệ" |
| X5-N3 | Ngày có thật nhưng `≤ Ngày kết thúc HĐ cũ` (trùng thời gian) | Không | `24/10/2026` (`CB2026102`, HĐ cũ hết hạn `24/10/2026`) | E3 |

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
| Giá trị kiểm thử lấy từ | X5-N1 | X5-N2 | BR5 min- = `24/10/2026` | max- = `08/10/2026`, max = `09/10/2026` | min = `10/10/2026` (= nom), min+ = `11/10/2026`; BR5 min = `25/10/2026`, min+ = `26/10/2026` |
| Số giá trị | 1 | 1 | 1 | 2 | 4 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X5:* 5 vùng (2 hợp lệ, 3 không hợp lệ); 7 giá trị biên: BR5 min- = `24/10/2026` (trùng X5-N3), min = `25/10/2026`, min+ = `26/10/2026`; ranh giới hôm nay max- = `08/10/2026`, max = `09/10/2026`, min = `10/10/2026` (trùng nom), min+ = `11/10/2026`; 5 luật → **9 giá trị kiểm thử** (3 không hợp lệ, 6 hợp lệ).

**f) Xét biến X6 – Ngày hết hạn**

*Ràng buộc:* bắt buộc; ngày có thật; sau Ngày hiệu lực; thời hạn trong `[12, 36]` tháng của L1.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X6-V1 | Ngày có thật, sau Ngày hiệu lực | Có | `09/10/2028` |
| X6-N1 | Để trống | Không | *(trống)* |
| X6-N2 | Sai định dạng hoặc ngày không có thật | Không | `30/02/2028` |
| X6-N3 | Ngày có thật nhưng không sau Ngày hiệu lực | Không | `01/01/2026` |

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
| Giá trị kiểm thử lấy từ | X6-N1 | X6-N2 | X6-N3 | min- = `08/10/2027`, max+ = `10/10/2029` | min, min+, nom, max-, max |
| Số giá trị | 1 | 1 | 1 | 2 | 5 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X6:* 4 vùng (1 hợp lệ, 3 không hợp lệ); 7 giá trị biên min- … max+ (không trùng vùng nào); 5 luật → **10 giá trị kiểm thử** (5 không hợp lệ, 5 hợp lệ).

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
| Giá trị kiểm thử (từ mục a–i và ca quan hệ RB5) | dữ liệu chuẩn, chọn "Hủy" | X1-R1, R2, R3 | X2-R1, R2 | X3-R1, R2 | X4-R1, R2, R3 | X5-R1, R2 | X6-R1, R2 | X7-N1 | X9-N1 | X6-R3; X6-R4 (min-, max+) | X5-R3 | X3-R3 | X5-R4 (max-, max) | các giá trị hợp lệ của X1–X9; RB5: HĐ cũ chấm dứt trước hạn |
| Số ca kiểm thử | 1 | 3 | 2 | 2 | 3 | 2 | 2 | 1 | 1 | 3 | 1 | 1 | 2 | 15 |

*Kiểm tra đầy đủ:* 4096 + 2048 + 1024 + 512 + 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 8192 = 2¹³.

*Số ca của luật R14 (thành công, HĐ "Chưa có hiệu lực"):* theo quy tắc giá trị biên, mỗi lần chỉ cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: dữ liệu chuẩn (X1-V1 `CB2026101`, X2 k = 1, X3 `HĐ-2026-101`, X4 nom, X5 nom `10/10/2026`, X6 nom, X7-V1, X8-V1, X9-V1).
- X1 chạy qua nom (r = 15), max- (r = 29), max (r = 30): **3** ca. Nhân sự "Chờ gia hạn" luôn đã ký L1 một lần nên ca r = 15 (`CB2026102`) cũng là giá trị max = 2 của X2 – miền k chỉ có {1, 2} nên không tách được; X2 max- = 1 đã có ở ca danh nghĩa. Với ba ca này Ngày hiệu lực danh nghĩa là `01/12/2026` (sau HĐ cũ), Ngày hết hạn `30/11/2028` (24 tháng).
- X4 chạy qua max-, max: **2** ca. X5 chạy qua min+ = `11/10/2026` (min trùng nom ở ca danh nghĩa) và BR5 min, min+ (`CB2026102`): **3** ca. X6 chạy qua min, min+, max-, max: **4** ca.
- 1 ca chỉ nhập trường bắt buộc: X8-V2 (để trống Nội dung), X9-V2 (không tải tệp).
- 1 ca kiểm tra quan hệ X5 với HĐ cũ đã chấm dứt trước hạn: `07/10/2026 < 12/10/2026 < 24/10/2026` (Ngày chấm dứt < Ngày hiệu lực mới < Ngày hết hạn ban đầu). Theo RB5, C11 là T; nếu hệ thống lấy nhầm Ngày hết hạn ban đầu, C11 sẽ thành F và dẫn tới R11 thay vì R14.
- R14 = 1 + 3 + 2 + 3 + 4 + 1 + 1 = **15** ca; R13 (HĐ "Còn hiệu lực") = 2 ca X5 max-, max.

*Kết luận:* bảng quyết định có 14 luật, suy ra **1 + 3 + 2 + 2 + 3 + 2 + 2 + 1 + 1 + 3 + 1 + 1 + 2 + 15 = 39 ca kiểm thử** (22 ca không hợp lệ / hủy, 17 ca thành công).

**k) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* "dữ liệu chuẩn" = Mã nhân sự `CB2026101`, Loại `Hợp đồng xác định thời hạn` (L1), Số HĐ `HĐ-2026-101`, Ngày ký `01/10/2026`, Ngày hiệu lực `10/10/2026`, Ngày hết hạn `09/10/2028`, Đơn vị `Khoa Công nghệ thông tin`, Nội dung `Giảng dạy, nghiên cứu khoa học theo phân công của Khoa`, File `HD_2026_101.pdf`. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với dữ liệu chuẩn. CSDL có sẵn (khôi phục trước mỗi ca): CB2026101 "Chưa hợp đồng", chưa ký L1 lần nào; CB2026102 "Chờ gia hạn", `HĐ-2025-102` (L1, 25/10/2025 – 24/10/2026), đã ký L1 1 lần; CB2026105 "Còn hiệu lực", `HĐ-2025-105` (L1) hết hạn 09/11/2026; CB2026106 "Chờ gia hạn", `HĐ-2025-106` hết hạn 31/10/2026, đã ký L1 2 lần; CB2026107 có `HĐ-2024-107` (L1, ký 1 lần), Ngày hết hạn đặt theo cột Dữ liệu; L2 `Hợp đồng theo mùa vụ` đã ngừng sử dụng. Hôm nay `09/10/2026`.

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
| **TC_UC1.25_25** | Tạo thành công – giá trị danh nghĩa | R14 – nom | Như TC_UC1.25_23. | Dữ liệu chuẩn | Báo "Thêm mới hợp đồng thành công"; HĐ `HĐ-2026-101` gắn vào hồ sơ CB2026101 kèm tệp PDF, trạng thái "Chưa có hiệu lực"; trạng thái hợp đồng của nhân sự cập nhật theo HĐ mới nhất; số lần ký L1 = 1. |
| **TC_UC1.25_26** | Ký tiếp, HĐ cũ còn 15 ngày (X1 nom, X2 k = 2 max) | R14 – X1 nom, X2 max | Như TC_UC1.25_23 với Mã `CB2026102`. | Mã: `CB2026102`; Số HĐ `HĐ-2026-102`; Ngày hiệu lực `01/12/2026`; Ngày hết hạn `30/11/2028` | Như TC_UC1.25_25 (HĐ `HĐ-2026-102` của CB2026102, "Chưa có hiệu lực"); `HĐ-2025-102` giữ nguyên; số lần ký L1 = 2. |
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


**1.27. Use Case: Chỉnh sửa hợp đồng lao động chưa có hiệu lực**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.27: CHỈNH SỬA HỢP ĐỒNG LAO ĐỘNG CHƯA CÓ HIỆU LỰC

*Phụ trách: Ngô Đức Nam Khánh (2351060452)*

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
| X1 | Hợp đồng được sửa | Chọn từ danh sách HĐ của nhân sự (UC 4.26) | Có | HĐ đã có trong CSDL, trạng thái "Chưa có hiệu lực" | Ngày hiệu lực **hiện có** của HĐ `> hôm nay` (kiểm tra lại khi nhấn "Lưu") | – | Khi mở: nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa, báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." (A1); khi lưu: từ chối với cùng thông báo (E1) |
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
| RB3 | X1 ↔ hôm nay | Sau RB2, hệ thống kiểm tra lại HĐ: vẫn "Chưa có hiệu lực" **và** Ngày hiệu lực hiện có `> hôm nay` (HĐ có thể đã đến Ngày hiệu lực trong lúc đang sửa, trước khi hệ thống kịp chuyển trạng thái). Sai → "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." |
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
| HĐ đã đến Ngày hiệu lực trong lúc sửa | "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." (E1) | Không thay đổi |
| Ngày hiệu lực mới `≤ hôm nay` | "Ngày hiệu lực phải sau ngày hiện tại" (E1) | Không thay đổi |
| Thời hạn sai, Ngày hết hạn không sau Ngày hiệu lực, trùng thời gian HĐ trước | "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E1) | Không thay đổi |
| Số HĐ trùng HĐ khác | "Số hợp đồng đã tồn tại" (E1) | Không thay đổi |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.27: CHỈNH SỬA HỢP ĐỒNG LAO ĐỘNG CHƯA CÓ HIỆU LỰC

*Cách làm:* xét lần lượt từng biến X1–X9 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (trạng thái HĐ, loại ký tự, ngày có thật hay không, trùng / không trùng trong CSDL…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc so sánh trên miền ngày; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**. Ngày thực hiện kiểm thử (hôm nay) là `09/10/2026`. *Quy ước `nom`:* khoảng đóng hai phía thì `nom` = (min + max) / 2; ràng buộc chỉ có một cận thì không tính được (min + max) / 2 nên `nom` lấy **giá trị đại diện của vùng hợp lệ** trong bảng phân vùng; `nom` trùng một giá trị biên thì ghi rõ và không tính thêm. Mỗi *Kết luận biến* chốt: số vùng (hợp lệ / không hợp lệ), số giá trị biên, số luật → số giá trị kiểm thử.

**a) Xét biến X1 – Hợp đồng được sửa**

*Ràng buộc:* HĐ "Chưa có hiệu lực" khi mở chi tiết; khi nhấn "Lưu" vẫn "Chưa có hiệu lực" và Ngày hiệu lực hiện có `> hôm nay`.

*Phân vùng tương đương* (theo trạng thái HĐ):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | HĐ "Chưa có hiệu lực" | Có | `HĐ-2026-130` (hiệu lực hiện có 19/10/2026) | Hiện nút "Sửa hợp đồng" |
| X1-N1 | HĐ "Còn hiệu lực" | Không | `HĐ-2025-131` | A1 |
| X1-N2 | HĐ "Chờ gia hạn" | Không | `HĐ-2024-030` | A1 |
| X1-N3 | HĐ "Hết hiệu lực" | Không | `HĐ-2022-011` | A1 |

*Giá trị biên* của Ngày hiệu lực hiện có (RB3: `> 09/10/2026`, khoảng **mở**, bước 1 ngày), chỉ có nghĩa với X1-V1: `min` = 10/10/2026, `min-` = 09/10/2026 (HĐ đã đến Ngày hiệu lực, hệ thống chưa kịp chuyển trạng thái), `min+` = 11/10/2026. Không có cận trên nên không có `max-`, `max`, `max+`; theo quy ước, `nom` lấy giá trị đại diện của X1-V1 là `19/10/2026` (`HĐ-2026-130`).

*Bảng quyết định của biến X1:*

- **C1:** HĐ "Chưa có hiệu lực" khi mở. **C2:** Khi lưu, Ngày hiệu lực hiện có `> hôm nay`.
- **A1:** Ẩn / vô hiệu hóa nút "Sửa hợp đồng", báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." **A2:** Từ chối lưu với cùng thông báo. **A3:** HĐ được phép sửa.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X1-N1, N2, N3 | min- = `09/10/2026` (`HĐ-2026-134`) | nom = `19/10/2026` (`HĐ-2026-130`), min = `10/10/2026` (`HĐ-2026-132`), min+ = `11/10/2026` (`HĐ-2026-133`) |
| Số giá trị | 3 | 1 | 3 |

*Kiểm tra đầy đủ:* R1 = 2, R2 = 1, R3 = 1 → 4 = 2².

*Kết luận biến X1:* 4 vùng (1 hợp lệ, 3 không hợp lệ); 4 giá trị biên của Ngày hiệu lực hiện có: min- = `09/10/2026`, min = `10/10/2026`, min+ = `11/10/2026`, nom = `19/10/2026` (đại diện X1-V1); 3 luật → **7 giá trị kiểm thử** (4 không hợp lệ, 3 hợp lệ).

**b) Xét biến X2 – Loại hợp đồng**

*Ràng buộc:* bắt buộc; loại đang sử dụng. Danh sách chỉ gồm loại đang sử dụng và luôn có giá trị điền sẵn, nên không tạo được dữ liệu không hợp lệ từ giao diện. *Phân vùng:* X2-V1 loại đang sử dụng (L1 – loại đang sử dụng duy nhất trong dữ liệu kiểm thử). *Giá trị biên:* không có (danh sách không có thứ tự); ảnh hưởng của loại lên thời hạn được kiểm thử ở X6.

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
| X5-N2 | Sai định dạng hoặc ngày không có thật | Không | `31/11/2026` |
| X5-N3 | Ngày có thật nhưng `≤ hôm nay` | Không | `09/10/2026` |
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
| Giá trị kiểm thử lấy từ | X5-N1 | X5-N2 | RB4 min- = `09/10/2026` | RB5 min- = `31/10/2026` | nom = `20/10/2026`; RB4 min = `10/10/2026`, min+ = `11/10/2026`; RB5 min = `01/11/2026`, min+ = `02/11/2026` |
| Số giá trị | 1 | 1 | 1 | 1 | 5 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X5:* 5 vùng (1 hợp lệ, 4 không hợp lệ); 7 giá trị biên: RB4 min- = `09/10/2026` (trùng X5-N3), min = `10/10/2026`, min+ = `11/10/2026`; RB5 min- = `31/10/2026` (trùng X5-N4), min = `01/11/2026`, min+ = `02/11/2026`; nom = `20/10/2026` (đại diện X5-V1); 5 luật → **9 giá trị kiểm thử** (4 không hợp lệ, 5 hợp lệ).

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

- **C1:** HĐ "Chưa có hiệu lực" khi mở (X1-C1). **C2:** Số HĐ có nhập, đúng loại ký tự (X3-R1, R2 không xảy ra). **C3:** Ngày ký hợp lệ (X4-R4). **C4:** Ngày hiệu lực có nhập, có thật (X5-R1, R2 không xảy ra). **C5:** Ngày hết hạn có nhập, có thật (X6-R1, R2 không xảy ra). **C6:** Đã chọn Đơn vị (X7). **C7:** Tệp mới (nếu có) là PDF (X9). **C8:** Khi lưu, Ngày hiệu lực hiện có `> hôm nay` (X1-C2). **C9:** Ngày hiệu lực mới `> hôm nay` (X5-C3). **C10:** Ngày hết hạn sau Ngày hiệu lực, thời hạn trong `[12, 36]` tháng (X6-R3, R4 không xảy ra). **C11:** Ngày hiệu lực sau HĐ trước (X5-C4). **C12:** Số HĐ không trùng HĐ khác (X3-C3).
- **A1:** Ẩn / vô hiệu hóa nút "Sửa hợp đồng", "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." (A1). **A2:** Báo lỗi Số HĐ (A1, A2 của X3). **A3:** Báo lỗi Ngày ký. **A4:** Báo lỗi Ngày hiệu lực (A1, A2 của X5). **A5:** Báo lỗi Ngày hết hạn (A1, A2 của X6). **A6:** "Vui lòng chọn đơn vị công tác". **A7:** "Chỉ chấp nhận tệp PDF". **A8:** Từ chối lưu, "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.". **A9:** "Ngày hiệu lực phải sau ngày hiện tại". **A10:** "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước". **A11:** "Số hợp đồng đã tồn tại". **A12:** Cập nhật thành công, ghi lịch sử. Các hành động A2–A11 đều quay lại màn hình chỉnh sửa, HĐ không đổi (E1).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 | R11 | R12 | R13 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T | T | T | T | T | T | T | T |
| C2 | – | F | T | T | T | T | T | T | T | T | T | T | T |
| C3 | – | – | F | T | T | T | T | T | T | T | T | T | T |
| C4 | – | – | – | F | T | T | T | T | T | T | T | T | T |
| C5 | – | – | – | – | F | T | T | T | T | T | T | T | T |
| C6 | – | – | – | – | – | F | T | T | T | T | T | T | T |
| C7 | – | – | – | – | – | – | F | T | T | T | T | T | T |
| C8 | – | – | – | – | – | – | – | F | T | T | T | T | T |
| C9 | – | – | – | – | – | – | – | – | F | T | T | T | T |
| C10 | – | – | – | – | – | – | – | – | – | F | T | T | T |
| C11 | – | – | – | – | – | – | – | – | – | – | F | T | T |
| C12 | – | – | – | – | – | – | – | – | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 | A7 | A8 | A9 | A10 | A10 | A11 | A12 |
| Giá trị kiểm thử (từ mục a–i và ca quan hệ RB5) | X1-N1, N2, N3 | X3-R1, R2 | X4-R1, R2, R3 | X5-R1, R2 | X6-R1, R2 | X7-N1 | X9-N1 | X1-R2 (min-) | X5-R3 | X6-R3; X6-R4 (min-, max+) | X5-R4 | X3-R3 | các giá trị hợp lệ của X1–X9; RB5: HĐ trước chấm dứt trước hạn |
| Số ca kiểm thử | 3 | 2 | 3 | 2 | 2 | 1 | 1 | 1 | 1 | 3 | 1 | 1 | 16 |

*Kiểm tra đầy đủ:* 2048 + 1024 + 512 + 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 4096 = 2¹².

*Số ca của luật R13 (thành công):* mỗi lần chỉ cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: dữ liệu chuẩn (X1 nom `HĐ-2026-130`, X3-V1 `HĐ-2026-130A`, X4 nom, X5 nom `20/10/2026`, X6 nom `19/10/2028`, X7-V1, X8-V1, X9-V1).
- X1 chạy qua min, min+: **2** ca. X3 nhận X3-V2 (giữ nguyên số cũ): **1** ca. X4 chạy qua max-, max: **2** ca.
- X5 chạy qua RB4 min, min+ và RB5 min, min+: **4** ca (Ngày hết hạn tính lại = Ngày hiệu lực + 24 tháng − 1 ngày). X6 chạy qua min, min+, max-, max: **4** ca.
- 1 ca X8-V2 (để trống Nội dung) và X9-V2 (thay tệp PDF mới).
- 1 ca kiểm tra quan hệ X5 với HĐ trước đã chấm dứt trước hạn: `07/10/2026 < 12/10/2026 < 31/10/2026` (Ngày chấm dứt < Ngày hiệu lực mới < Ngày hết hạn ban đầu). Theo RB5, C11 là T; nếu hệ thống lấy nhầm Ngày hết hạn ban đầu, C11 sẽ thành F và dẫn tới R11 thay vì R13.
- R13 = 1 + 2 + 1 + 2 + 4 + 4 + 1 + 1 = **16** ca.

*Kết luận:* bảng quyết định có 13 luật, suy ra **3 + 2 + 3 + 2 + 2 + 1 + 1 + 1 + 1 + 3 + 1 + 1 + 16 = 37 ca kiểm thử** (21 ca không hợp lệ, 16 ca thành công).

**k) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* HĐ cần sửa `HĐ-2026-130` của CB2026130, hiện có: L1, Số HĐ `HĐ-2026-130`, Ngày ký `01/10/2026`, hiệu lực `19/10/2026` – `18/10/2028`, Đơn vị `Khoa Công nghệ thông tin`, Nội dung `Giảng dạy, nghiên cứu khoa học theo phân công của Khoa`, tệp `HD_2026_130.pdf`, "Chưa có hiệu lực", không có HĐ trước. "Dữ liệu chuẩn" (giá trị sau khi sửa) = Số HĐ `HĐ-2026-130A`, Ngày ký `01/10/2026`, Ngày hiệu lực `20/10/2026`, Ngày hết hạn `19/10/2028`, Đơn vị `Khoa Công nghệ thông tin`, Nội dung `Bổ sung điều khoản làm việc tại cơ sở 2`, giữ tệp cũ. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với dữ liệu chuẩn. CSDL có sẵn (khôi phục trước mỗi ca): `HĐ-2025-131` "Còn hiệu lực" (CB2026131); `HĐ-2024-030` "Chờ gia hạn" (CB2026021, 01/11/2024 – 31/10/2026); `HĐ-2022-011` "Hết hiệu lực" (CB2026010, hết hạn 31/12/2024); `HĐ-2026-045` "Chưa có hiệu lực" (CB2026021, 01/11/2026 – 31/10/2028, HĐ trước là `HĐ-2024-030`); `HĐ-2026-132`, `HĐ-2026-133` "Chưa có hiệu lực", hiệu lực từ 10/10/2026 và 11/10/2026; `HĐ-2026-134` hiệu lực từ 09/10/2026, trạng thái trong CSDL vẫn "Chưa có hiệu lực"; `HĐ-2026-101` (CB2026101). Hôm nay `09/10/2026`.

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
| **TC_UC1.27_15** | HĐ đến Ngày hiệu lực trong lúc đang sửa (min-) | R8 – X1-R2 | 1. Ngày hệ thống `08/10/2026`: mở chi tiết `HĐ-2026-134`, nhấn "Sửa hợp đồng".<br>2. Sửa Nội dung.<br>3. Đặt ngày hệ thống sang `09/10/2026` (trạng thái HĐ chưa kịp chuyển), nhấn "Lưu". | HĐ: `HĐ-2026-134` (Ngày hiệu lực hiện có `09/10/2026`); Nội dung: `Sửa đổi mô tả công việc` | Từ chối lưu, báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."; HĐ không đổi. |
| **TC_UC1.27_16** | Ngày hiệu lực mới là hôm nay (RB4 min-) | R9 – X5-R3 | Như TC_UC1.27_04. | Ngày hiệu lực: `09/10/2026` | Báo "Ngày hiệu lực phải sau ngày hiện tại"; HĐ không đổi. |
| **TC_UC1.27_17** | Ngày hết hạn trước Ngày hiệu lực | R10 – X6-R3 | Như TC_UC1.27_04. | Ngày hết hạn: `20/10/2025` | Báo "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"; HĐ không đổi. |
| **TC_UC1.27_18** | Thời hạn thiếu 1 ngày so với 12 tháng (min-) | R10 – X6-R4 min- | Như TC_UC1.27_04. | Ngày hết hạn: `18/10/2027` | Như TC_UC1.27_17. |
| **TC_UC1.27_19** | Thời hạn thừa 1 ngày so với 36 tháng (max+) | R10 – X6-R4 max+ | Như TC_UC1.27_04. | Ngày hết hạn: `20/10/2029` | Như TC_UC1.27_17. |
| **TC_UC1.27_20** | Ngày hiệu lực trùng ngày hết hạn HĐ trước (RB5 min-) | R11 – X5-R4 | 1. Mở chi tiết `HĐ-2026-045`, nhấn "Sửa hợp đồng".<br>2. Sửa Ngày hiệu lực, giữ các trường khác.<br>3. Nhấn "Lưu". | HĐ: `HĐ-2026-045`; Ngày hiệu lực: `31/10/2026` (giữ hết hạn `31/10/2028`) | Như TC_UC1.27_17; `HĐ-2026-045` và `HĐ-2024-030` không đổi. |
| **TC_UC1.27_21** | Số HĐ trùng HĐ khác | R12 – X3-R3 | Như TC_UC1.27_04. | Số HĐ: `HĐ-2026-101` | Báo "Số hợp đồng đã tồn tại"; HĐ không đổi. |
| **TC_UC1.27_22** | Sửa thành công – giá trị danh nghĩa | R13 – nom | 1–3. Như TC_UC1.27_04 với dữ liệu chuẩn.<br>4. Mở lại chi tiết và lịch sử thay đổi. | Dữ liệu chuẩn | Báo "Cập nhật hợp đồng thành công"; HĐ hiện Số `HĐ-2026-130A`, hiệu lực `20/10/2026` – `19/10/2028`, nội dung mới, vẫn "Chưa có hiệu lực"; lịch sử thay đổi thêm 1 dòng. |
| **TC_UC1.27_23** | HĐ có Ngày hiệu lực hiện có là ngày mai (X1 min) | R13 – X1 min | Như TC_UC1.27_22 với `HĐ-2026-132`. | HĐ: `HĐ-2026-132` (hiệu lực hiện có `10/10/2026`); Số HĐ `HĐ-2026-132A`; các trường khác như dữ liệu chuẩn | Như TC_UC1.27_22 (đối với `HĐ-2026-132`). |
| **TC_UC1.27_24** | HĐ có Ngày hiệu lực hiện có sau hôm nay 2 ngày (X1 min+) | R13 – X1 min+ | Như TC_UC1.27_22 với `HĐ-2026-133`. | HĐ: `HĐ-2026-133` (hiệu lực hiện có `11/10/2026`); Số HĐ `HĐ-2026-133A`; các trường khác như dữ liệu chuẩn | Như TC_UC1.27_22 (đối với `HĐ-2026-133`). |
| **TC_UC1.27_25** | Giữ nguyên Số HĐ cũ | R13 – X3-V2 | Như TC_UC1.27_22. | Số HĐ: `HĐ-2026-130` (không đổi) | Như TC_UC1.27_22, Số HĐ vẫn `HĐ-2026-130` (không bị báo trùng với chính nó). |
| **TC_UC1.27_26** | Ngày ký hôm qua (max-) | R13 – X4 max- | Như TC_UC1.27_22. | Ngày ký: `08/10/2026` | Như TC_UC1.27_22. |
| **TC_UC1.27_27** | Ngày ký hôm nay (max) | R13 – X4 max | Như TC_UC1.27_22. | Ngày ký: `09/10/2026` | Như TC_UC1.27_22. |
| **TC_UC1.27_28** | Ngày hiệu lực mới là ngày mai (RB4 min) | R13 – X5 min | Như TC_UC1.27_22. | Ngày hiệu lực: `10/10/2026`; Ngày hết hạn: `09/10/2028` | Như TC_UC1.27_22. |
| **TC_UC1.27_29** | Ngày hiệu lực mới sau hôm nay 2 ngày (RB4 min+) | R13 – X5 min+ | Như TC_UC1.27_22. | Ngày hiệu lực: `11/10/2026`; Ngày hết hạn: `10/10/2028` | Như TC_UC1.27_22. |
| **TC_UC1.27_30** | Ngày hiệu lực ngay sau HĐ trước (RB5 min) | R13 – X5 RB5 min | Như TC_UC1.27_20, nhập Ngày hiệu lực, Ngày hết hạn và Nội dung theo cột Dữ liệu. | HĐ: `HĐ-2026-045`; Ngày hiệu lực: `01/11/2026` (biên min, bằng giá trị hiện có); Ngày hết hạn: `31/10/2028`; Nội dung: `Bổ sung điều khoản làm việc tại cơ sở 2` | Cập nhật thành công, nội dung mới được lưu, lịch sử thay đổi thêm 1 dòng; `HĐ-2026-045` vẫn "Chưa có hiệu lực"; `HĐ-2024-030` không đổi. |
| **TC_UC1.27_31** | Ngày hiệu lực sau HĐ trước 2 ngày (RB5 min+) | R13 – X5 RB5 min+ | Như TC_UC1.27_30. | HĐ: `HĐ-2026-045`; Ngày hiệu lực: `02/11/2026`; Ngày hết hạn: `01/11/2028`; Nội dung: `Bổ sung điều khoản làm việc tại cơ sở 2` | Như TC_UC1.27_30. |
| **TC_UC1.27_32** | Thời hạn đúng 12 tháng (min) | R13 – X6 min | Như TC_UC1.27_22. | Ngày hết hạn: `19/10/2027` | Như TC_UC1.27_22. |
| **TC_UC1.27_33** | Thời hạn 12 tháng + 1 ngày (min+) | R13 – X6 min+ | Như TC_UC1.27_22. | Ngày hết hạn: `20/10/2027` | Như TC_UC1.27_22. |
| **TC_UC1.27_34** | Thời hạn 36 tháng − 1 ngày (max-) | R13 – X6 max- | Như TC_UC1.27_22. | Ngày hết hạn: `18/10/2029` | Như TC_UC1.27_22. |
| **TC_UC1.27_35** | Thời hạn đúng 36 tháng (max) | R13 – X6 max | Như TC_UC1.27_22. | Ngày hết hạn: `19/10/2029` | Như TC_UC1.27_22. |
| **TC_UC1.27_36** | Xóa Nội dung, thay tệp PDF mới | R13 – X8-V2, X9-V2 | Như TC_UC1.27_22. | Nội dung: *(trống)*; File: `HD_2026_130_ky_lai.pdf` | Như TC_UC1.27_22; HĐ không có nội dung, tệp đính kèm là `HD_2026_130_ky_lai.pdf`. |
| **TC_UC1.27_37** | Dời ngày hiệu lực về sau ngày chấm dứt nhưng trước ngày hết hạn ban đầu của HĐ trước | R13 – X5-R5, RB5 (C11 = T) | 1. Chuẩn bị CB2026022 có HĐ trước `HĐ-2024-031` (L1, `01/11/2024` – `31/10/2026`, đã chấm dứt `07/10/2026`) và HĐ kế tiếp `HĐ-2026-046` (L1, `01/11/2026` – `31/10/2028`, “Chưa có hiệu lực”, các trường khác hợp lệ).<br>2. Mở `HĐ-2026-046`, nhấn "Sửa hợp đồng", sửa hai trường ngày rồi nhấn "Lưu".<br>3. Mở lại chi tiết và lịch sử thay đổi. | Ngày hiệu lực mới: `12/10/2026`; Ngày hết hạn mới: `11/10/2028`; giữ nguyên các trường khác. | Báo "Cập nhật hợp đồng thành công"; lưu hai ngày mới, giữ trạng thái "Chưa có hiệu lực" và thêm 1 dòng lịch sử; Ngày chấm dứt và Ngày hết hạn ban đầu của `HĐ-2024-031` giữ nguyên. |


**1.28. Use Case: Chấm dứt hợp đồng lao động trước hạn**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.28: CHẤM DỨT HỢP ĐỒNG LAO ĐỘNG TRƯỚC HẠN

*Phụ trách: Ngô Đức Nam Khánh (2351060452)*

**a) Mục đích và phạm vi**

- *Mục đích:* kết thúc sớm một hợp đồng lao động (HĐ) đang còn hiệu lực (nhân sự xin nghỉ, hai bên thỏa thuận…), lưu ngày và lý do chấm dứt làm căn cứ cho việc ký HĐ mới (Ngày chấm dứt trở thành "Ngày kết thúc HĐ cũ" ở UC 1.25) và cho việc đánh dấu thôi việc (UC 1.33).
- *Người dùng:* Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần chấm dứt **một** HĐ "Còn hiệu lực"; HĐ không bị xóa mà chuyển sang "Hết hiệu lực". Các HĐ khác của nhân sự giữ nguyên. Nhân sự kiêm nhiệm có thể có đồng thời hai HĐ đang áp dụng ở hai đơn vị công tác *(giả định, suy từ bước 10 của Use Case "nếu đây là hợp đồng còn hiệu lực duy nhất")*. HĐ "Chờ gia hạn" (còn ≤ 30 ngày) không chấm dứt trước hạn được, như đặc tả gốc.
- *Cách dùng:* mở chi tiết HĐ (UC 4.26) → nhấn "Chấm dứt trước hạn" → nhập Ngày chấm dứt, Lý do → nhấn "Xác nhận" trên biểu mẫu → chọn "Xác nhận" hoặc "Hủy" ở hộp thoại.

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Hợp đồng cần chấm dứt | Chọn trên màn hình chi tiết HĐ (UC 4.26) | Có | HĐ đã có trong CSDL, trạng thái "Còn hiệu lực" | – | – | "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" (A2), không mở biểu mẫu |
| X2 | Ngày chấm dứt trước hạn | Ngày `dd/mm/yyyy` | Có | Ngày có thật trên lịch, đúng định dạng | `Ngày hiệu lực HĐ ≤ Ngày chấm dứt < Ngày hết hạn HĐ` (chấm dứt đúng Ngày hết hạn không còn là "trước hạn") | Không ràng buộc với ngày hiện tại | Trống: "Ngày chấm dứt trước hạn không được để trống" *(giả định)*; không có thật: "Ngày chấm dứt trước hạn không hợp lệ" *(giả định)*; ngoài khoảng: "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" |
| X3 | Lý do chấm dứt | Chuỗi ký tự | Có | Có ít nhất một ký tự khác khoảng trắng (không tính khoảng trắng hai đầu) | – (đặc tả không giới hạn độ dài) | – | "Lý do chấm dứt không được để trống" |
| X4 | Xác nhận thao tác | Hộp thoại "Xác nhận" / "Hủy" | Có | Xác nhận hoặc Hủy | – | – | – (Hủy: đóng hộp thoại, A1) |
| X5 | HĐ đang áp dụng khác của nhân sự | Dữ liệu trong CSDL (người dùng không nhập) | – | Có / không có HĐ "Còn hiệu lực" hoặc "Chờ gia hạn" khác | – | Quyết định thông báo ở bước 10 | – |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 → biểu mẫu | Khi nhấn "Chấm dứt trước hạn" (bước 3): HĐ không "Còn hiệu lực" thì không mở biểu mẫu, báo A2, use case kết thúc. |
| RB2 | X2, X3 → hộp thoại | Khi nhấn "Xác nhận" trên biểu mẫu, kiểm tra lần lượt X2 (trống, ngày có thật) rồi X3 (trống / chỉ khoảng trắng), báo lỗi ở **trường sai đầu tiên** *(giả định)*; chỉ khi cả hai hợp lệ mới hiện hộp thoại xác nhận. |
| RB3 | X4 | Chọn "Hủy" ở hộp thoại: đóng hộp thoại, không cập nhật (A1). |
| RB4 | X1, X2, X3 ↔ CSDL | Chọn "Xác nhận": hệ thống kiểm tra lại Lý do và trạng thái HĐ, rồi kiểm tra X2 nằm trong `[Ngày hiệu lực, Ngày hết hạn)` của HĐ *(giả định: kiểm tra khoảng ngày thực hiện sau khi xác nhận)*; sai thì báo lỗi, không cập nhật. |
| RB5 | Cập nhật | HĐ chuyển "Hết hiệu lực", lưu Ngày chấm dứt và Lý do; trạng thái hợp đồng của nhân sự cập nhật theo dữ liệu mới. Ngày chấm dứt thay Ngày hết hạn làm "Ngày kết thúc HĐ cũ" ở UC 1.25. |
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
| X2 ngoài `[Ngày hiệu lực, Ngày hết hạn)` | "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Không thay đổi |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.28: CHẤM DỨT HỢP ĐỒNG LAO ĐỘNG TRƯỚC HẠN

*Cách làm:* xét lần lượt từng biến X1–X5 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (trạng thái HĐ, ngày có thật hay không, có / không có ký tự…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc khoảng ngày; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**. Ngày thực hiện kiểm thử (hôm nay) là `09/10/2026`. *Quy ước `nom`:* khoảng đóng hai phía thì `nom` = (min + max) / 2; ràng buộc chỉ có một cận thì không tính được (min + max) / 2 nên `nom` lấy **giá trị đại diện của vùng hợp lệ** trong bảng phân vùng; `nom` trùng một giá trị biên thì ghi rõ và không tính thêm. Mỗi *Kết luận biến* chốt: số vùng (hợp lệ / không hợp lệ), số giá trị biên, số luật → số giá trị kiểm thử.

**a) Xét biến X1 – Hợp đồng cần chấm dứt**

*Ràng buộc:* HĐ "Còn hiệu lực".

*Phân vùng tương đương* (theo trạng thái HĐ):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | HĐ "Còn hiệu lực" | Có | `HĐ-2025-120` | Mở biểu mẫu chấm dứt |
| X1-N1 | HĐ "Chưa có hiệu lực" | Không | `HĐ-2026-123` | A2 |
| X1-N2 | HĐ "Chờ gia hạn" | Không | `HĐ-2024-030` | A2 |
| X1-N3 | HĐ "Hết hiệu lực" | Không | `HĐ-2022-011` | A2 |

*Giá trị biên:* không có – trạng thái HĐ là tập không có thứ tự.

*Kết luận biến X1:* 4 vùng (1 hợp lệ, 3 không hợp lệ); không có giá trị biên; mỗi vùng 1 giá trị → **4 giá trị kiểm thử**.

**b) Xét biến X2 – Ngày chấm dứt trước hạn**

*Ràng buộc:* bắt buộc; ngày có thật; `Ngày hiệu lực HĐ ≤ Ngày chấm dứt < Ngày hết hạn HĐ`.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X2-V1 | Ngày có thật, đúng định dạng `dd/mm/yyyy` | Có | `30/09/2026` |
| X2-N1 | Để trống | Không | *(trống)* |
| X2-N2 | Sai định dạng hoặc ngày không có thật | Không | `31/09/2026` |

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
| Giá trị kiểm thử lấy từ | X2-N1 | X2-N2 | min- = `30/09/2025` | max+ = `30/09/2027` | min, min+, nom, max-, max |
| Số giá trị | 1 | 1 | 1 | 1 | 5 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X2:* 3 vùng (1 hợp lệ, 2 không hợp lệ); 7 giá trị biên min- … max+ (không trùng vùng nào; khoảng có đủ hai cận nên `nom` = (min + max) / 2); 5 luật → **9 giá trị kiểm thử** (4 không hợp lệ, 5 hợp lệ).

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

*Ràng buộc:* không phải lỗi; quyết định có hiện thông báo UC 1.33 hay không. *Phân vùng:* X5-V1 không còn HĐ đang áp dụng khác (`HĐ-2025-120` là HĐ duy nhất của CB2026120) → có thông báo; X5-V2 còn HĐ đang áp dụng khác (CB2026121 có `HĐ-2025-121` và `HĐ-2026-122`) → không thông báo. *Giá trị biên:* số HĐ còn lại 0 / ≥ 1 chính là hai vùng trên, không tính thêm.

*Kết luận biến X5:* 2 vùng (2 hợp lệ, 0 không hợp lệ); không có giá trị biên; **2 giá trị kiểm thử**.

**f) Sơ đồ chuyển trạng thái của HĐ (mục phụ)**

Sự kiện "Chấm dứt trước hạn" chỉ hợp lệ từ "Còn hiệu lực"; các chuyển dưới đây được phủ bởi các ca ở mục h.

| Mã | Trạng thái hiện tại | Sự kiện | Trạng thái kế tiếp | Ca kiểm thử |
| :--- | :--- | :--- | :--- | :--- |
| T1 | Còn hiệu lực | Chấm dứt trước hạn, xác nhận | Hết hiệu lực | TC_UC1.28_11 |
| T2 | Còn hiệu lực | Chấm dứt trước hạn, chọn "Hủy" | Còn hiệu lực | TC_UC1.28_08 |
| T3 | Chưa có hiệu lực | Chấm dứt trước hạn | Không đổi (bị chặn, A2) | TC_UC1.28_01 |
| T4 | Chờ gia hạn | Chấm dứt trước hạn | Không đổi (bị chặn, A2) | TC_UC1.28_02 |
| T5 | Hết hiệu lực | Chấm dứt trước hạn | Không đổi (bị chặn, A2) | TC_UC1.28_03 |

**g) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của bảng quyết định từng biến ở mục a–e); thứ tự điều kiện là thứ tự kiểm tra RB1–RB6.

- **C1:** HĐ "Còn hiệu lực" (X1). **C2:** Ngày chấm dứt có nhập, có thật (X2-R1, R2 không xảy ra). **C3:** Lý do hợp lệ (X3-R3). **C4:** Chọn "Xác nhận" ở hộp thoại (X4). **C5:** Ngày chấm dứt `≥ Ngày hiệu lực` (X2-C3). **C6:** Ngày chấm dứt `< Ngày hết hạn` (X2-C4). **C7:** Không còn HĐ đang áp dụng khác (X5).
- **A1:** "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" (A2 của Use Case). **A2:** Báo lỗi Ngày chấm dứt (A1, A2 của X2), không hiện hộp thoại. **A3:** "Lý do chấm dứt không được để trống", không hiện hộp thoại. **A4:** Đóng hộp thoại, không cập nhật (A1 của Use Case). **A5:** "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn", không cập nhật. **A6:** HĐ "Hết hiệu lực", lưu ngày và lý do, cập nhật trạng thái hợp đồng của nhân sự. **A7:** Hiện thông báo xem xét UC 1.33.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T | T | T |
| C2 | – | F | T | T | T | T | T | T |
| C3 | – | – | F | T | T | T | T | T |
| C4 | – | – | – | F | T | T | T | T |
| C5 | – | – | – | – | F | T | T | T |
| C6 | – | – | – | – | – | F | T | T |
| C7 | – | – | – | – | – | – | T | F |
| Hành động | A1 | A2 | A3 | A4 | A5 | A5 | A6, A7 | A6 |
| Giá trị kiểm thử (từ mục a–e) | X1-N1, N2, N3 | X2-R1, R2 | X3-R1, R2 | X4-V2 | X2-R3 (min-) | X2-R4 (max+) | các giá trị hợp lệ, X5-V1 | X5-V2 |
| Số ca kiểm thử | 3 | 2 | 2 | 1 | 1 | 1 | 5 | 1 |

*Kiểm tra đầy đủ:* 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 128 = 2⁷.

*Số ca của luật R7 (thành công, có thông báo UC 1.33):* mỗi lần chỉ cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: X1-V1 `HĐ-2025-120`, X2 nom `30/09/2026`, X3-V1, X4-V1, X5-V1.
- X2 chạy qua min, min+, max-, max: **4** ca. Các biến khác không có biên.
- R7 = 1 + 4 = **5** ca; R8 = 1 ca (X5-V2, các biến khác danh nghĩa).

*Kết luận:* bảng quyết định có 8 luật, suy ra **3 + 2 + 2 + 1 + 1 + 1 + 5 + 1 = 16 ca kiểm thử** (10 ca không hợp lệ / hủy, 6 ca thành công).

**h) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* "dữ liệu chuẩn" = HĐ `HĐ-2025-120` của CB2026120 ("Còn hiệu lực", 01/10/2025 – 30/09/2027, HĐ đang áp dụng duy nhất của nhân sự), Ngày chấm dứt `30/09/2026`, Lý do `Nhân sự xin nghỉ việc theo nguyện vọng`, chọn "Xác nhận" ở hộp thoại. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với dữ liệu chuẩn. CSDL có sẵn (khôi phục HĐ về "Còn hiệu lực" trước mỗi ca): `HĐ-2026-123` "Chưa có hiệu lực" (CB2026122, từ 20/10/2026); `HĐ-2024-030` "Chờ gia hạn" (CB2026021, hết hạn 31/10/2026); `HĐ-2022-011` "Hết hiệu lực" (CB2026010, hết hạn 31/12/2024); CB2026121 có hai HĐ "Còn hiệu lực": `HĐ-2025-121` (01/10/2025 – 30/09/2027) và `HĐ-2026-122` (kiêm nhiệm, 01/01/2026 – 31/12/2027). Hôm nay `09/10/2026`.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.28_01** | Chấm dứt HĐ "Chưa có hiệu lực" | R1 – X1-N1 (T3) | 1. Mở chi tiết HĐ theo cột Dữ liệu (UC 4.26).<br>2. Nhấn "Chấm dứt trước hạn". | HĐ: `HĐ-2026-123` ("Chưa có hiệu lực") | Không mở biểu mẫu; báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"; trạng thái HĐ không đổi. |
| **TC_UC1.28_02** | Chấm dứt HĐ "Chờ gia hạn" | R1 – X1-N2 (T4) | Như TC_UC1.28_01. | HĐ: `HĐ-2024-030` ("Chờ gia hạn") | Như TC_UC1.28_01. |
| **TC_UC1.28_03** | Chấm dứt HĐ "Hết hiệu lực" | R1 – X1-N3 (T5) | Như TC_UC1.28_01. | HĐ: `HĐ-2022-011` ("Hết hiệu lực") | Như TC_UC1.28_01. |
| **TC_UC1.28_04** | Ngày chấm dứt để trống | R2 – X2-R1 | 1. Mở chi tiết `HĐ-2025-120`, nhấn "Chấm dứt trước hạn".<br>2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Xác nhận" trên biểu mẫu. | Ngày chấm dứt: *(trống)* | Báo "Ngày chấm dứt trước hạn không được để trống"; không hiện hộp thoại; HĐ vẫn "Còn hiệu lực". |
| **TC_UC1.28_05** | Ngày chấm dứt không có thật | R2 – X2-R2 | Như TC_UC1.28_04. | Ngày chấm dứt: `31/09/2026` | Báo "Ngày chấm dứt trước hạn không hợp lệ"; không hiện hộp thoại; HĐ vẫn "Còn hiệu lực". |
| **TC_UC1.28_06** | Lý do để trống | R3 – X3-R1 | Như TC_UC1.28_04. | Lý do: *(trống)* | Báo "Lý do chấm dứt không được để trống"; không hiện hộp thoại; HĐ vẫn "Còn hiệu lực". |
| **TC_UC1.28_07** | Lý do chỉ gồm khoảng trắng | R3 – X3-R2 | Như TC_UC1.28_04. | Lý do: `"   "` (3 khoảng trắng) | Như TC_UC1.28_06. |
| **TC_UC1.28_08** | Hủy ở hộp thoại xác nhận | R4 – X4-V2 (T2) | 1–3. Như TC_UC1.28_04 với dữ liệu chuẩn.<br>4. Tại hộp thoại, chọn "Hủy".<br>5. Mở lại chi tiết `HĐ-2025-120`. | Dữ liệu chuẩn | Hộp thoại đóng, không cập nhật; HĐ vẫn "Còn hiệu lực", không có ngày và lý do chấm dứt. |
| **TC_UC1.28_09** | Ngày chấm dứt trước Ngày hiệu lực 1 ngày (min-) | R5 – X2-R3 | 1–3. Như TC_UC1.28_04.<br>4. Tại hộp thoại, chọn "Xác nhận". | Ngày chấm dứt: `30/09/2025` | Báo "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"; HĐ vẫn "Còn hiệu lực". |
| **TC_UC1.28_10** | Ngày chấm dứt bằng Ngày hết hạn (max+) | R6 – X2-R4 | Như TC_UC1.28_09. | Ngày chấm dứt: `30/09/2027` | Như TC_UC1.28_09. |
| **TC_UC1.28_11** | Chấm dứt thành công – giá trị danh nghĩa | R7 – nom (T1) | 1–4. Như TC_UC1.28_09 với dữ liệu chuẩn.<br>5. Mở lại chi tiết HĐ và hồ sơ nhân sự. | Dữ liệu chuẩn | Báo "Chấm dứt hợp đồng trước hạn thành công"; `HĐ-2025-120` chuyển "Hết hiệu lực", lưu Ngày chấm dứt `30/09/2026` và Lý do; trạng thái hợp đồng của CB2026120 cập nhật ("Chưa hợp đồng"); hiển thị thông báo xem xét UC 1.33 "Đánh dấu thôi việc nhân sự". |
| **TC_UC1.28_12** | Chấm dứt đúng Ngày hiệu lực (min) | R7 – X2 min | Như TC_UC1.28_11. | Ngày chấm dứt: `01/10/2025` | Như TC_UC1.28_11 (lưu Ngày chấm dứt `01/10/2025`). |
| **TC_UC1.28_13** | Chấm dứt sau Ngày hiệu lực 1 ngày (min+) | R7 – X2 min+ | Như TC_UC1.28_11. | Ngày chấm dứt: `02/10/2025` | Như TC_UC1.28_11 (lưu Ngày chấm dứt `02/10/2025`). |
| **TC_UC1.28_14** | Chấm dứt trước Ngày hết hạn 2 ngày (max-) | R7 – X2 max- | Như TC_UC1.28_11. | Ngày chấm dứt: `28/09/2027` | Như TC_UC1.28_11 (lưu Ngày chấm dứt `28/09/2027`). |
| **TC_UC1.28_15** | Chấm dứt trước Ngày hết hạn 1 ngày (max) | R7 – X2 max | Như TC_UC1.28_11. | Ngày chấm dứt: `29/09/2027` | Như TC_UC1.28_11 (lưu Ngày chấm dứt `29/09/2027`). |
| **TC_UC1.28_16** | Chấm dứt một trong hai HĐ đang áp dụng | R8 – X5-V2 (T1) | Như TC_UC1.28_11 với `HĐ-2025-121`. | HĐ: `HĐ-2025-121` (CB2026121 còn `HĐ-2026-122`); Ngày chấm dứt `30/09/2026`; Lý do `Nhân sự xin nghỉ việc theo nguyện vọng` | `HĐ-2025-121` chuyển "Hết hiệu lực", lưu ngày và lý do; `HĐ-2026-122` vẫn "Còn hiệu lực"; **không** hiển thị thông báo xem xét UC 1.33. |


**1.29. Use Case: Tìm kiếm hồ sơ nhân sự**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.29: TÌM KIẾM HỒ SƠ NHÂN SỰ

*Phụ trách: Ngô Quang Tùng (2351170631)*

**a) Mục đích và phạm vi**

- *Mục đích:* giúp Phòng TCCB, Phòng TCKT tra cứu nhanh một hoặc vài hồ sơ nhân sự bằng một từ khóa, làm điểm vào cho các thao tác khác trên hồ sơ (xem, sửa, ký hợp đồng – UC 1.25, đánh dấu thôi việc – UC 1.33).
- *Người dùng:* Phòng TCCB, Phòng TCKT (đã đăng nhập).
- *Phạm vi:* chỉ **đọc** dữ liệu, không thay đổi hồ sơ. Tìm trên mọi hồ sơ trong phạm vi đơn vị đã chọn, **kể cả hồ sơ "Đã thôi việc"**. Kết quả hiển thị trên danh sách có phân trang với các cột Mã, Họ tên, CCCD, Giới tính, Địa chỉ, SĐT liên hệ, Chức danh khoa học, Đơn vị công tác, Chức vụ đơn vị, Trạng thái công việc, Trạng thái hợp đồng.
- *Cách dùng:* chọn menu "Quản lý Hồ sơ" (hệ thống hiển thị toàn bộ danh sách hồ sơ) → chọn đơn vị ở bộ lọc (hoặc để "Tất cả đơn vị") → gõ từ khóa vào ô tìm kiếm; kết quả cập nhật ngay khi gõ, không cần nhấn Enter.

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử và khớp với hàm xử lý `searchEmployees(keyword, orgUnitId)`; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Từ khóa tìm kiếm | Chuỗi ký tự, gõ vào ô tìm kiếm | Có (để tìm kiếm) | Chuỗi bất kỳ. Hồ sơ khớp khi **Họ tên chứa từ khóa** (một phần hoặc toàn bộ, **không phân biệt chữ hoa / chữ thường**) hoặc **từ khóa trùng toàn bộ Mã cán bộ** *(giả định: phiên bản hiện tại chỉ so khớp Họ tên và Mã cán bộ, đúng như hàm `searchEmployees`)* | – (không giới hạn độ dài) | – | Để trống: "Vui lòng nhập từ khóa tìm kiếm" *(giả định)*; không có hồ sơ khớp: "Không tìm thấy hồ sơ phù hợp." |
| X2 | Đơn vị công tác (bộ lọc) | Danh sách chọn | Không | "Tất cả đơn vị" (mặc định) hoặc một đơn vị có trên cây tổ chức *(giả định, ứng với tham số `orgUnitId`)* | – | Chỉ hồ sơ thuộc đơn vị đã chọn mới được so khớp | – |
| X3 | Người thực hiện | Lấy từ phiên đăng nhập, không nhập | – | Phòng TCCB hoặc Phòng TCKT | – | Hai vai trò nhận cùng kết quả với cùng từ khóa *(giả định: đặc tả không phân quyền theo dữ liệu)* | – |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 | Mỗi khi nội dung ô tìm kiếm thay đổi, hệ thống kiểm tra X1 **trước**: rỗng thì báo "Vui lòng nhập từ khóa tìm kiếm", không thực hiện tìm kiếm, danh sách giữ nguyên toàn bộ hồ sơ như khi mới mở màn hình. |
| RB2 | X1 ↔ X2 ↔ CSDL | X1 có dữ liệu thì hệ thống lấy các hồ sơ thuộc đơn vị X2 (hoặc mọi hồ sơ nếu X2 = "Tất cả đơn vị") rồi giữ lại hồ sơ có Họ tên chứa X1 hoặc Mã cán bộ trùng X1. |
| RB3 | Kết quả ↔ thông báo | Danh sách kết quả rỗng khi và chỉ khi hiển thị "Không tìm thấy hồ sơ phù hợp.". |
| RB4 | Kết quả ↔ trang | Kết quả mới luôn hiển thị từ trang 1 *(giả định)*. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Từ khóa rỗng | "Vui lòng nhập từ khóa tìm kiếm"; danh sách vẫn hiển thị toàn bộ hồ sơ | Không thay đổi (chỉ đọc) |
| Từ khóa khớp ít nhất 1 hồ sơ trong đơn vị đã chọn | Danh sách có phân trang chỉ gồm các hồ sơ khớp, đủ 11 cột ở mục a | Không thay đổi |
| Từ khóa không khớp hồ sơ nào trong đơn vị đã chọn (kể cả khi đơn vị chưa có hồ sơ) | Danh sách rỗng, "Không tìm thấy hồ sơ phù hợp." | Không thay đổi |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.29: TÌM KIẾM HỒ SƠ NHÂN SỰ

*Cách làm:* xét lần lượt từng biến X1–X3 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (khớp Họ tên / khớp Mã / không khớp / để trống…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài / khoảng giá trị nếu có; (4) **bảng quyết định của biến**, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**.

*CSDL mẫu dùng cho mọi ca* (dùng chung với UC 1.33):

| Mã cán bộ | Họ tên | CCCD | Đơn vị công tác | Trạng thái công việc | Trạng thái hợp đồng | Chức vụ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| CB2025101 | Nguyễn Văn An | 001080034501 | Khoa CNTT | Đang công tác | Còn hiệu lực | Trưởng khoa |
| CB2025102 | Trần Minh Đức | 001082034502 | Khoa CNTT | Đang công tác | Chờ gia hạn | – |
| CB2025103 | Lê Văn Cường | 034088034567 | Khoa Kinh tế | Đang công tác | Còn hiệu lực | – |
| CB2025104 | Phạm Thị Dung | 001095034504 | Khoa Kinh tế | Đang chờ xét | Chưa hợp đồng | – |
| CB2025105 | Nguyễn Thị Hoa | 001079034505 | Khoa Kinh tế | Đã thôi việc | Hết hiệu lực | – |
| CB2025107 | Lê Hoàng Long | 001085034507 | Bộ môn Tin học | Đang công tác | Còn hiệu lực | – |
| CB2025108 | Vũ Thị Mai | 001090034508 | Bộ môn Tin học | Đang công tác | Hết hiệu lực | – |

Khoa Môi trường có trên cây tổ chức nhưng chưa có hồ sơ nào. Tổng cộng 7 hồ sơ.

**a) Xét biến X1 – Từ khóa tìm kiếm**

*Ràng buộc:* bắt buộc để tìm kiếm; khớp khi Họ tên chứa từ khóa (không phân biệt chữ hoa / chữ thường) hoặc từ khóa trùng toàn bộ Mã cán bộ; không giới hạn độ dài.

*Phân vùng tương đương* (theo nội dung, so với CSDL mẫu):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | Một phần hoặc toàn bộ Họ tên của ít nhất một hồ sơ, viết đúng chữ hoa / chữ thường | Có | `Nguyễn Văn An`; `Nguyễn` | Các hồ sơ có Họ tên chứa từ khóa |
| X1-V2 | Một phần Họ tên nhưng viết khác chữ hoa / chữ thường | Có | `nguyễn` | Như X1-V1 (không phân biệt hoa thường) |
| X1-V3 | Trùng toàn bộ Mã cán bộ của một hồ sơ (Họ tên không chứa chuỗi này) | Có | `CB2025103` | Đúng hồ sơ có mã đó |
| X1-V4 | Có dữ liệu nhưng không nằm trong Họ tên nào (không phân biệt hoa thường), không trùng Mã nào | Có (không có kết quả) | `Trịnh Xuân Quang` | "Không tìm thấy hồ sơ phù hợp." |
| X1-N1 | Để trống | Không | *(rỗng)* | "Vui lòng nhập từ khóa tìm kiếm" |

*Giá trị biên:* không có – đặc tả không giới hạn độ dài từ khóa (không có `min`, `max`), và "khớp / không khớp" là tập không có thứ tự. Ranh giới "độ dài 0" chính là vùng X1-N1.

*Bảng quyết định của biến X1:*

- **C1:** Từ khóa có dữ liệu. **C2:** Họ tên của ít nhất một hồ sơ chứa từ khóa (không phân biệt hoa thường) hoặc từ khóa trùng một Mã cán bộ.
- **A1:** Báo "Vui lòng nhập từ khóa tìm kiếm", giữ toàn bộ danh sách. **A2:** Danh sách rỗng, "Không tìm thấy hồ sơ phù hợp.". **A3:** Hiển thị các hồ sơ khớp.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X1-N1 | X1-V4 | X1-V1 (`Nguyễn Văn An`, `Nguyễn`), X1-V2, X1-V3 |
| Số giá trị | 1 | 1 | 4 |

*Kiểm tra đầy đủ:* R1 = 2, R2 = 1, R3 = 1 → 4 = 2².

*Kết luận biến X1:* Chốt: **5 vùng** (4 hợp lệ – trong đó X1-V4 hợp lệ nhưng không có kết quả – và 1 không hợp lệ); **0 giá trị biên** (độ dài 0 trùng vùng X1-N1); 3 luật → **6 giá trị kiểm thử** (1 không hợp lệ, 1 hợp lệ nhưng không có kết quả, 4 hợp lệ có kết quả).

**b) Xét biến X2 – Đơn vị công tác (bộ lọc)**

*Ràng buộc:* không bắt buộc; "Tất cả đơn vị" hoặc một đơn vị trên cây tổ chức; chỉ hồ sơ thuộc đơn vị đã chọn được so khớp.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X2-V1 | "Tất cả đơn vị" (mặc định) | Có | *(Tất cả đơn vị)* | So khớp trên cả 7 hồ sơ |
| X2-V2 | Một đơn vị đang có hồ sơ | Có | `Khoa CNTT` | Chỉ so khớp trên hồ sơ của Khoa CNTT (CB2025101, CB2025102) |
| X2-V3 | Một đơn vị chưa có hồ sơ nào | Có (không có kết quả) | `Khoa Môi trường` | "Không tìm thấy hồ sơ phù hợp." với mọi từ khóa có dữ liệu |

*Giá trị biên:* không có – danh sách đơn vị không có thứ tự.

*Kết luận biến X2:* Chốt: **3 vùng** (3 hợp lệ – X2-V3 không có kết quả – 0 không hợp lệ); **0 giá trị biên**; không cần bảng quyết định riêng (mỗi vùng một đầu ra) → **3 giá trị kiểm thử**.

**c) Xét biến X3 – Người thực hiện**

*Ràng buộc:* Phòng TCCB hoặc Phòng TCKT; hai vai trò nhận cùng kết quả. *Phân vùng:* X3-V1 Phòng TCCB; X3-V2 Phòng TCKT (đều hợp lệ). *Giá trị biên:* không có (tập không có thứ tự).

*Kết luận biến X3:* Chốt: **2 vùng** (2 hợp lệ, 0 không hợp lệ); **0 giá trị biên** → **2 giá trị kiểm thử**.

**d) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ / cho kết quả" theo thứ tự kiểm tra RB1–RB2.

- **C1:** Từ khóa có dữ liệu (X1 không thuộc X1-N1). **C2:** Có ít nhất một hồ sơ **thuộc đơn vị X2** khớp từ khóa X1 (X1-V1, V2, V3 kết hợp với X2-V1, V2).
- **A1:** Báo "Vui lòng nhập từ khóa tìm kiếm", danh sách giữ toàn bộ 7 hồ sơ. **A2:** Danh sách rỗng, "Không tìm thấy hồ sơ phù hợp.". **A3:** Hiển thị đúng các hồ sơ khớp, đủ 11 cột, có phân trang.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử (từ mục a–c) | X1-N1 | X1-V4 (với X2-V1); X2-V3 (với X1-V1) | các giá trị hợp lệ của X1, X2, X3 |
| Số ca kiểm thử | 1 | 2 | 4 |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2².

*Số ca của luật R2:* hai nguyên nhân khác nhau làm C2 Sai – từ khóa không khớp ai (X1-V4) và đơn vị không có hồ sơ (X2-V3) – nên mỗi nguyên nhân 1 ca: **2** ca.

*Số ca của luật R3 (có kết quả):* X1 không có giá trị biên nên không có ca "chạy biên"; mỗi giá trị hợp lệ có kết quả của X1, X2, X3 phải xuất hiện ít nhất một lần (mỗi giá trị hợp lệ xuất hiện ít nhất một lần; một ca có thể đổi hai biến so với ca danh nghĩa vì không có biến nào chạy biên):

- 1 ca danh nghĩa: X1-V1 `Nguyễn Văn An`, X2-V1 Tất cả đơn vị, X3-V1 Phòng TCCB.
- 1 ca dùng X1 một phần Họ tên `Nguyễn` và X2-V2 `Khoa CNTT` (để thấy bộ lọc loại hồ sơ CB2025105 ở Khoa Kinh tế).
- 1 ca dùng X1-V2 `nguyễn` (Tất cả đơn vị).
- 1 ca dùng X1-V3 `CB2025103` và X3-V2 Phòng TCKT.
- R3 = 1 + 1 + 1 + 1 = **4** ca.

*Kết luận:* bảng quyết định có 3 luật, suy ra **1 + 2 + 4 = 7 ca kiểm thử** (1 ca báo lỗi, 2 ca không tìm thấy, 4 ca có kết quả).

**e) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* CSDL mẫu ở đầu mục; mặc định đăng nhập Phòng TCCB, bộ lọc "Tất cả đơn vị". Mỗi ca chỉ đổi những giá trị ghi ở cột Dữ liệu.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.29_01** | Từ khóa để trống | R1 – X1-N1 | 1. Đăng nhập Phòng TCCB, chọn menu "Quản lý Hồ sơ".<br>2. Gõ một ký tự vào ô tìm kiếm rồi xóa hết.<br>3. Quan sát danh sách. | Từ khóa: *(rỗng)*; Đơn vị: Tất cả đơn vị | Báo "Vui lòng nhập từ khóa tìm kiếm"; danh sách vẫn hiển thị đủ 7 hồ sơ, kể cả CB2025105 "Đã thôi việc". |
| **TC_UC1.29_02** | Từ khóa không khớp hồ sơ nào | R2 – X1-V4 | 1. Như TC_UC1.29_01 bước 1.<br>2. Gõ từ khóa vào ô tìm kiếm (không nhấn Enter).<br>3. Quan sát danh sách. | Từ khóa: `Trịnh Xuân Quang`; Đơn vị: Tất cả đơn vị | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." |
| **TC_UC1.29_03** | Đơn vị chưa có hồ sơ nào | R2 – X2-V3 | 1. Như TC_UC1.29_01 bước 1.<br>2. Chọn đơn vị ở bộ lọc.<br>3. Gõ từ khóa, quan sát danh sách. | Đơn vị: `Khoa Môi trường`; Từ khóa: `Nguyễn` | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." (dù toàn trường có hồ sơ họ Nguyễn). |
| **TC_UC1.29_04** | Tìm theo họ tên đầy đủ – danh nghĩa | R3 – X1-V1, X2-V1, X3-V1 | Như TC_UC1.29_02. | Từ khóa: `Nguyễn Văn An`; Đơn vị: Tất cả đơn vị | Hiển thị đúng 1 hồ sơ CB2025101 Nguyễn Văn An, đủ 11 cột; danh sách cập nhật ngay khi gõ. |
| **TC_UC1.29_05** | Tìm một phần họ tên trong một đơn vị | R3 – X1-V1, X2-V2 | Như TC_UC1.29_03. | Đơn vị: `Khoa CNTT`; Từ khóa: `Nguyễn` | Hiển thị đúng 1 hồ sơ CB2025101; không hiện CB2025105 Nguyễn Thị Hoa (thuộc Khoa Kinh tế). |
| **TC_UC1.29_06** | Từ khóa viết thường, khác chữ hoa trong họ tên | R3 – X1-V2 | Như TC_UC1.29_02. | Từ khóa: `nguyễn`; Đơn vị: Tất cả đơn vị | Hiển thị 2 hồ sơ CB2025101 Nguyễn Văn An và CB2025105 Nguyễn Thị Hoa ("Đã thôi việc" vẫn được tìm thấy). |
| **TC_UC1.29_07** | Phòng TCKT tìm theo mã cán bộ | R3 – X1-V3, X3-V2 | 1. Đăng nhập Phòng TCKT, chọn menu "Quản lý Hồ sơ".<br>2. Gõ từ khóa, quan sát danh sách. | Từ khóa: `CB2025103`; Đơn vị: Tất cả đơn vị | Hiển thị đúng 1 hồ sơ CB2025103 Lê Văn Cường. |


**1.31. Use Case: Thêm mới Hồ sơ nhân sự**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.31: THÊM MỚI HỒ SƠ NHÂN SỰ

*Phụ trách: Ngô Quang Tùng (2351170631)*

**a) Mục đích và phạm vi**

- *Mục đích:* tạo hồ sơ gốc cho một nhân sự mới về trường, chứa đủ thông tin cá nhân, gia đình, ngân hàng, quá trình công tác, học vấn, bằng cấp, chứng chỉ, lương. Hồ sơ này là điều kiện để ký hợp đồng (UC 1.25), tìm kiếm (UC 1.29) và đánh dấu thôi việc (UC 1.33).
- *Người dùng:* Phòng TCCB (đã đăng nhập).
- *Phạm vi:* luồng chính tạo **một** hồ sơ qua biểu mẫu nhiều tab; luồng A1 tạo **nhiều** hồ sơ từ một file Excel theo file mẫu. Mã cán bộ, Trạng thái hợp đồng, Trạng thái làm việc do hệ thống gán, người dùng không nhập.
- *Cách dùng:* tại màn hình danh sách nhấn "Thêm mới" → nhập các tab → nhấn "Lưu" (hoặc "Hủy"). Luồng A1: nhấn "Thêm mới từ Excel" → tải file mẫu, điền dữ liệu → tải file lên → nhấn "Lưu".

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử hoặc để khớp với hàm xử lý `createEmployee(data)`; đặc tả gốc của Use Case không nêu. Mã số thuế, Số BHXH, Số BHYT không bắt buộc, nhập tự do, không có ràng buộc nên không xét như một biến.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Họ tên | Chuỗi ký tự | Có | Chỉ gồm chữ cái (kể cả chữ có dấu) và khoảng trắng *(giả định)* | – | – | Trống: "Họ tên không được để trống"; ký tự khác: "Họ tên chỉ được chứa chữ cái và khoảng trắng" *(giả định)* |
| X2 | Ngày sinh | Ngày `dd/mm/yyyy` | Có | Ngày có thật trên lịch, đúng định dạng | – | – | Trống: "Ngày sinh không được để trống"; không có thật: "Ngày không hợp lệ" |
| X3 | Giới tính | Danh sách chọn | Có | Nam / Nữ | – | – | "Giới tính không được để trống" |
| X4 | Số CCCD | Chuỗi ký tự | Có | Chỉ gồm chữ số `0–9` | Đúng 12 chữ số: `12 ≤ độ dài ≤ 12` | Chưa có hồ sơ nào trong CSDL dùng số CCCD này *(giả định, theo hàm `createEmployee`)* | Trống, có ký tự khác chữ số hoặc sai độ dài: "Số CCCD/CMND không hợp lệ"; đã có: "Số CCCD/CMND đã tồn tại" |
| X5 | Email | Chuỗi ký tự | Có | Đúng dạng `tên@tên-miền` (có đúng một `@`, sau `@` có ít nhất một dấu `.`) | – | – | Trống: "Email không được để trống"; sai: "Email không hợp lệ" |
| X6 | SĐT liên hệ | Chuỗi ký tự | Có | Chỉ gồm chữ số, các ký tự `+ - ( )` và khoảng trắng | – | – | Trống: "SĐT liên hệ không được để trống"; ký tự khác: "Số điện thoại không hợp lệ (chỉ được nhập số)" |
| X7 | Các thông tin bắt buộc khác: Quê quán, Địa chỉ, Thông tin gia đình (ít nhất 1 dòng *(giả định)*), Ngân hàng (Tên ngân hàng, Số tài khoản), Đảng/Đoàn, Ảnh chân dung, Trình độ học vấn, Bằng cấp (kèm bản PDF), Lương & Phụ cấp | Nhập / chọn / tải tệp theo từng tab | Có | Ảnh chân dung là tệp `.jpg` hoặc `.png` *(giả định)*; bản bằng cấp là tệp `.pdf`; hệ số lương, phụ cấp, trình độ chọn từ danh mục đã cấu hình | – | – | Thiếu: "<Tên trường> không được để trống" (ví dụ "Ảnh chân dung không được để trống"); tệp sai loại: "Ảnh chân dung phải là tệp .jpg hoặc .png" *(giả định)*, "Bằng cấp phải là tệp PDF" *(giả định)* |
| X8 | Quá trình công tác trước khi về trường: Nơi công tác, Từ ngày, Đến ngày | Bảng nhiều dòng; ngày `dd/mm/yyyy` | Có | Hai ngày có thật trên lịch | `Đến ngày > Từ ngày` (bằng nhau không hợp lệ) | – | Trống: "Quá trình công tác không được để trống"; ngày không có thật: "Ngày không hợp lệ"; `Đến ngày ≤ Từ ngày`: "Ngày kết thúc phải sau ngày bắt đầu" |
| X9 | Chứng chỉ: Tên, Nơi cấp, Ngày cấp, Ngày hết hạn, Bản PDF | Bảng nhiều dòng; ngày `dd/mm/yyyy` | Có | Hai ngày có thật trên lịch | `Ngày hết hạn ≥ Ngày cấp` (bằng nhau hợp lệ) | – | Trống: "Thông tin chứng chỉ không được để trống"; ngày không có thật: "Ngày không hợp lệ"; `Ngày hết hạn < Ngày cấp`: "Ngày hết hạn không được trước ngày cấp" |
| X10 | Người nước ngoài và 7 trường mở rộng: Số Visa, Ngày hết hạn Visa, Số Hộ chiếu, Ngày hết hạn Hộ chiếu, Số GPLĐ, Ngày hết hạn GPLĐ, PDF GPLĐ | Hộp chọn (mặc định Không); tích Có thì hiện 7 trường | Không (7 trường bắt buộc khi tích Có) | Ba ngày hết hạn là ngày có thật; PDF GPLĐ là tệp `.pdf` | – | Không tích thì 7 trường ẩn, không kiểm tra | Thiếu: "<Tên trường> không được để trống" (ví dụ "Số Visa không được để trống"); ngày không có thật: "Ngày không hợp lệ"; tệp sai loại: "Giấy phép lao động phải là tệp PDF" *(giả định)* |
| X11 | Đơn vị công tác | Danh sách chọn các đơn vị đang hoạt động | Không *(giả định, ứng với `orgUnitId` của hàm)* | Một đơn vị có trên cây tổ chức | – | Để trống thì hồ sơ chưa gắn đơn vị | – (danh sách chỉ chứa đơn vị có thật) |
| X12 | File Excel (chỉ ở luồng A1) | Tải tệp lên | Có ở A1 | Tệp `.xlsx`, đúng cấu trúc cột của file mẫu; mỗi dòng thỏa ràng buộc X1–X10 như biểu mẫu và CCCD chưa có trong CSDL | – | Chỉ cần một dòng lỗi thì không tạo hồ sơ nào trong file | Sai loại tệp: "Định dạng file không hợp lệ"; sai cột: "File không đúng cấu trúc cột của file mẫu" *(giả định)*; dòng lỗi: liệt kê từng dòng / cột lỗi, ví dụ "Dòng 3: Email không được để trống" |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | Nút "Hủy" | Nhấn "Hủy" khi đang nhập (luồng chính hoặc A1) thì quay lại danh sách nhân sự, không kiểm tra, không lưu (E2). |
| RB2 | X1 → X10 | Khi nhấn "Lưu", hệ thống kiểm tra lần lượt X1, X2, X3, X4 (loại ký tự, độ dài), X5, X6, X7, X8, X9, X10 và báo lỗi ở **trường sai đầu tiên**, đánh dấu tab chứa trường đó *(giả định thứ tự)*; dữ liệu đã nhập được giữ lại (E1). |
| RB3 | X10 → 7 trường mở rộng | Chỉ khi tích "Người nước ngoài" thì 7 trường mở rộng mới hiện ra và mới được kiểm tra. |
| RB4 | X4 ↔ CSDL | Chỉ khi mọi trường hợp lệ, hệ thống mới tra CSDL xem số CCCD đã có chưa (giống thứ tự trong hàm `createEmployee`: kiểm tra định dạng CCCD trước, rồi mới tra trùng). |
| RB5 | Mã cán bộ, Trạng thái | Khi lưu thành công: Mã cán bộ sinh theo mẫu mã đang cấu hình tại thời điểm tạo; Trạng thái hợp đồng "Chưa hợp đồng"; Trạng thái làm việc "Đang chờ xét". Người dùng không nhập. |
| RB6 | X12 ↔ từng dòng | Ở A1: kiểm tra loại tệp → cấu trúc cột → dữ liệu từng dòng; gặp lỗi ở bước nào thì dừng ở bước đó, không tạo hồ sơ nào. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Biểu mẫu: mọi trường hợp lệ, CCCD chưa có, nhấn "Lưu" | "Thêm mới hồ sơ nhân sự thành công"; hồ sơ mới hiện trên danh sách với Mã cán bộ vừa sinh | Thêm 1 hồ sơ (Mã tự sinh, "Chưa hợp đồng", "Đang chờ xét") cùng dữ liệu các tab, tệp đính kèm; ghi lịch sử tạo hồ sơ |
| Một trường X1–X10 sai | Thông báo lỗi của trường sai đầu tiên (bảng b), đánh dấu tab chứa trường đó | Không thay đổi |
| CCCD đã có trong CSDL | "Số CCCD/CMND đã tồn tại" | Không thay đổi |
| Nhấn "Hủy" | Quay lại danh sách nhân sự | Không thay đổi |
| A1: file `.xlsx` đúng mẫu, mọi dòng hợp lệ | "Thêm mới hồ sơ nhân sự thành công" | Thêm k hồ sơ (k = số dòng dữ liệu), mã sinh liên tiếp, cùng trạng thái mặc định |
| A1: file sai loại / sai cấu trúc / có dòng lỗi | Thông báo của X12 | Không tạo hồ sơ nào |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.31: THÊM MỚI HỒ SƠ NHÂN SỰ

*Cách làm:* xét lần lượt từng biến X1–X12 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (loại ký tự, ngày có thật hay không, đã có / chưa có trong CSDL…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài / khoảng giá trị; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng** (luồng chính và luồng A1), từ đó suy ra **bảng ca kiểm thử**.

*CSDL có sẵn:* hồ sơ CB2025103 Lê Văn Cường đang dùng CCCD `034088034567`; đơn vị Khoa CNTT đang hoạt động; mẫu mã đang cấu hình là `CB` + năm + số thứ tự 3 chữ số, năm 2026 đã có 14 hồ sơ. CSDL được khôi phục trước mỗi ca nên mã sinh cho hồ sơ mới luôn là `CB2026015` *(giả định)*.

**a) Xét biến X1 – Họ tên**

*Ràng buộc:* bắt buộc; chỉ chữ cái (kể cả có dấu) và khoảng trắng; không giới hạn độ dài.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X1-V1 | Chỉ chữ cái và khoảng trắng | Có | `Lê Hoàng Long` (ca khác dùng `Anna Müller`) |
| X1-N1 | Có chữ số hoặc ký tự đặc biệt | Không | `Lê Hoàng Long 2` |
| X1-N2 | Để trống | Không | *(trống)* |

*Giá trị biên:* không có – đặc tả không giới hạn độ dài Họ tên.

*Bảng quyết định của biến X1:*

- **C1:** Có dữ liệu. **C2:** Chỉ chữ cái và khoảng trắng.
- **A1:** "Họ tên không được để trống". **A2:** "Họ tên chỉ được chứa chữ cái và khoảng trắng". **A3:** Họ tên hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X1-N2 | X1-N1 | X1-V1 |
| Số giá trị | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2².

*Kết luận biến X1:* Chốt: **3 vùng** (1 hợp lệ, 2 không hợp lệ); **0 giá trị biên**; 3 luật → **3 giá trị kiểm thử** (2 không hợp lệ, 1 hợp lệ; ca người nước ngoài dùng thêm giá trị `Anna Müller` cùng vùng X1-V1).

**b) Xét biến X2 – Ngày sinh**

*Ràng buộc:* bắt buộc; ngày có thật, đúng định dạng `dd/mm/yyyy`. *Phân vùng:* X2-V1 ngày có thật (`15/05/1985`; ca người nước ngoài dùng `20/08/1990`); X2-N1 ngày không có thật (`31/02/1985`); X2-N2 để trống. *Giá trị biên:* không có – đặc tả không so sánh Ngày sinh với ngày nào.

*Bảng quyết định của biến X2:* C1 có dữ liệu, C2 ngày có thật; R1 (F, –) "Ngày sinh không được để trống" ← X2-N2; R2 (T, F) "Ngày không hợp lệ" ← X2-N1; R3 (T, T) hợp lệ ← X2-V1. Kiểm tra đầy đủ: 2 + 1 + 1 = 4 = 2².

*Kết luận biến X2:* Chốt: **3 vùng** (1 hợp lệ, 2 không hợp lệ); **0 giá trị biên**; 3 luật → **3 giá trị kiểm thử** (2 không hợp lệ, 1 hợp lệ).

**c) Xét biến X3 – Giới tính**

*Ràng buộc:* bắt buộc chọn Nam hoặc Nữ. *Phân vùng:* X3-V1 `Nam`; X3-V2 `Nữ`; X3-N1 chưa chọn. *Giá trị biên:* không có (danh sách không có thứ tự).

*Kết luận biến X3:* Chốt: **3 vùng** (2 hợp lệ, 1 không hợp lệ); **0 giá trị biên**; không cần bảng quyết định riêng (mỗi vùng một đầu ra) → **3 giá trị kiểm thử** (2 hợp lệ, 1 không hợp lệ).

**d) Xét biến X4 – Số CCCD**

*Ràng buộc:* bắt buộc; chỉ chữ số; đúng 12 chữ số; chưa có trong CSDL.

*Phân vùng tương đương:* gộp ràng buộc về loại ký tự với ràng buộc "đã có / chưa có trong CSDL" để các vùng **không chồng nhau** (mỗi CCCD rơi vào đúng một vùng):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X4-V1 | Chỉ chữ số, **chưa có** trong CSDL | Có | `001085012399` (ca người nước ngoài dùng `276090012301`) |
| X4-N1 | Có chữ cái, khoảng trắng hoặc ký tự đặc biệt | Không | `00108501239A` (đủ 12 ký tự) |
| X4-N2 | Để trống | Không | *(trống)* |
| X4-N3 | Chỉ chữ số nhưng **đã có** trong CSDL | Không | `034088034567` (của CB2025103 Lê Văn Cường) |

*Giá trị biên* của độ dài (khoảng đóng `12 ≤ độ dài ≤ 12`, bước 1 chữ số, chỉ có nghĩa với dữ liệu chỉ gồm chữ số – vùng X4-V1, X4-N3): `min` = `max` = `nom` = 12; `min-` = 11; `max+` = 13. Vì miền chỉ có một phần tử nên `min+` (13) trùng `max+` và `max-` (11) trùng `min-`, không tính thêm.

| min- | min = nom = max | max+ |
| :---: | :---: | :---: |
| 11: `00108501239` | 12: `001085012399` | 13: `0010850123990` |

*Bảng quyết định của biến X4:*

- **C1:** Có dữ liệu. **C2:** Chỉ gồm chữ số. **C3:** Độ dài đúng 12. **C4:** Chưa có trong CSDL.
- **A1:** "Số CCCD/CMND không hợp lệ". **A2:** "Số CCCD/CMND đã tồn tại". **A3:** CCCD hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A1 | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X4-N2 | X4-N1 | min- = 11, max+ = 13 | X4-N3 | min = nom = max = 12 (thuộc X4-V1) |
| Số giá trị | 1 | 1 | 2 | 1 | 1 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X4:* Chốt: **4 vùng** (1 hợp lệ, 3 không hợp lệ); **3 giá trị biên** 11, 12, 13 (`min+` trùng `max+`, `max-` trùng `min-`; độ dài 0 trùng vùng X4-N2); 5 luật → **6 giá trị kiểm thử** (5 không hợp lệ, 1 hợp lệ).

**e) Xét biến X5 – Email**

*Ràng buộc:* bắt buộc; đúng dạng `tên@tên-miền`. *Phân vùng:* X5-V1 đúng định dạng (`long.lh@tlu.edu.vn`; ca người nước ngoài dùng `anna.m@tlu.edu.vn`); X5-N1 sai định dạng – sau `@` không có tên miền (`long.lh@`); X5-N2 để trống. *Giá trị biên:* không có (không có ràng buộc độ dài).

*Bảng quyết định của biến X5:* C1 có dữ liệu, C2 đúng định dạng; R1 "Email không được để trống" ← X5-N2; R2 "Email không hợp lệ" ← X5-N1; R3 hợp lệ ← X5-V1. Kiểm tra đầy đủ: 4 = 2².

*Kết luận biến X5:* Chốt: **3 vùng** (1 hợp lệ, 2 không hợp lệ); **0 giá trị biên**; 3 luật → **3 giá trị kiểm thử** (2 không hợp lệ, 1 hợp lệ).

**f) Xét biến X6 – SĐT liên hệ**

*Ràng buộc:* bắt buộc; chỉ chữ số, `+ - ( )` và khoảng trắng. *Phân vùng:* X6-V1 chỉ gồm ký tự cho phép (đại diện `0987650001`; ca khác dùng `+84 912 345 678` để phủ dấu `+` và khoảng trắng); X6-N1 có chữ cái (`09876abc01`); X6-N2 để trống. *Giá trị biên:* không có.

*Bảng quyết định của biến X6:* C1 có dữ liệu, C2 chỉ ký tự cho phép; R1 "SĐT liên hệ không được để trống" ← X6-N2; R2 "Số điện thoại không hợp lệ (chỉ được nhập số)" ← X6-N1; R3 hợp lệ ← `0987650001`, `+84 912 345 678`. Kiểm tra đầy đủ: 4 = 2².

*Kết luận biến X6:* Chốt: **3 vùng** (1 hợp lệ, 2 không hợp lệ); **0 giá trị biên**; 3 luật → **4 giá trị kiểm thử** (2 không hợp lệ, 2 hợp lệ – vùng X6-V1 lấy 2 giá trị).

**g) Xét biến X7 – Các thông tin bắt buộc khác**

*Ràng buộc:* các tab Quê quán, Địa chỉ, Gia đình, Ngân hàng, Đảng/Đoàn, Ảnh chân dung, Trình độ, Bằng cấp, Lương & Phụ cấp đều phải có dữ liệu; ảnh chân dung là `.jpg` / `.png`; bản bằng cấp là `.pdf`. Các trường này cùng một loại ràng buộc ("có dữ liệu") nên gộp thành một biến, mỗi vùng chọn một trường đại diện.

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X7-V1 | Đủ mọi trường, ảnh `.jpg` / `.png`, bằng cấp `.pdf` | Có | Quê quán `Nam Định`; Địa chỉ `175 Tây Sơn, Đống Đa, Hà Nội`; Gia đình `Cha: Lê Văn Hùng, sinh 1955`; Ngân hàng `Vietcombank`, `0011004455667`; Đảng/Đoàn: vào Đoàn `26/03/2001`; Ảnh `chan_dung.jpg`; Trình độ `12/12`, `Thạc sĩ`, `Giảng viên`, `Không`; Bằng `Thạc sĩ Khoa học máy tính`, `bang_ths.pdf`; Lương `2,34`, `Phụ cấp ưu đãi nghề` |
| X7-N1 | Thiếu ít nhất một trường bắt buộc | Không | Không tải ảnh chân dung |
| X7-N2 | Đủ mọi trường nhưng ảnh chân dung không phải `.jpg` / `.png` | Không | `chan_dung.pdf` |
| X7-N3 | Đủ mọi trường, ảnh đúng loại nhưng bản bằng cấp không phải `.pdf` | Không | `bang_ths.docx` |

*Giá trị biên:* không có.

*Bảng quyết định của biến X7:* C1 đủ trường, C2 ảnh đúng loại tệp, C3 bằng cấp đúng loại tệp; R1 (F, –, –) "Ảnh chân dung không được để trống" ← X7-N1; R2 (T, F, –) "Ảnh chân dung phải là tệp .jpg hoặc .png" ← X7-N2; R3 (T, T, F) "Bằng cấp phải là tệp PDF" ← X7-N3; R4 (T, T, T) hợp lệ ← X7-V1. Kiểm tra đầy đủ: 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X7:* Chốt: **4 vùng** (1 hợp lệ, 3 không hợp lệ); **0 giá trị biên**; 4 luật → **4 giá trị kiểm thử** (3 không hợp lệ, 1 hợp lệ).

**h) Xét biến X8 – Quá trình công tác**

*Ràng buộc:* bắt buộc; Từ ngày, Đến ngày là ngày có thật; `Đến ngày > Từ ngày`.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X8-V1 | Có Nơi công tác, hai ngày có thật | Có | `Trường ĐH Bách khoa Hà Nội`, từ `01/09/2008` |
| X8-N1 | Có Nơi công tác nhưng có ngày không có thật | Không | Từ `01/09/2008` đến `31/09/2008` |
| X8-N2 | Để trống (không có dòng quá trình công tác) | Không | *(trống)* |

*Giá trị biên* của Đến ngày, chỉ có nghĩa với dữ liệu thuộc X8-V1. Ràng buộc `Đến ngày > Từ ngày` là khoảng **mở** một phía (dấu `>`), bước 1 ngày; với Từ ngày `01/09/2008`: `min` = `02/09/2008`, `min-` = `01/09/2008` (bằng Từ ngày), `min+` = `03/09/2008`. Đặc tả không giới hạn Đến ngày muộn nhất nên không có `max-`, `max`, `max+`; `nom` chọn một giá trị điển hình trong miền: `01/09/2012`.

| min- | min | min+ | nom |
| :---: | :---: | :---: | :---: |
| `01/09/2008` | `02/09/2008` | `03/09/2008` | `01/09/2012` |

*Bảng quyết định của biến X8:*

- **C1:** Có dữ liệu. **C2:** Hai ngày có thật. **C3:** `Đến ngày > Từ ngày`.
- **A1:** "Quá trình công tác không được để trống". **A2:** "Ngày không hợp lệ". **A3:** "Ngày kết thúc phải sau ngày bắt đầu". **A4:** Hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X8-N2 | X8-N1 | min- = `01/09/2008` | min = `02/09/2008`, min+ = `03/09/2008`, nom = `01/09/2012` |
| Số giá trị | 1 | 1 | 1 | 3 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X8:* Chốt: **3 vùng** (1 hợp lệ, 2 không hợp lệ); **4 giá trị biên** `min-`, `min`, `min+`, `nom` (không có `max-`, `max`, `max+`); 4 luật → **6 giá trị kiểm thử** (3 không hợp lệ, 3 hợp lệ).

**i) Xét biến X9 – Chứng chỉ**

*Ràng buộc:* bắt buộc; Ngày cấp, Ngày hết hạn là ngày có thật; `Ngày hết hạn ≥ Ngày cấp`.

*Phân vùng tương đương:* X9-V1 có đủ thông tin, hai ngày có thật (`Chứng chỉ tiếng Anh B2`, `British Council`, cấp `10/05/2024`, `cc_b2.pdf`); X9-N1 có đủ thông tin nhưng có ngày không có thật (hết hạn `31/04/2026`); X9-N2 để trống.

*Giá trị biên* của Ngày hết hạn (khoảng **đóng** một phía, dấu `≥`, bước 1 ngày); với Ngày cấp `10/05/2024`: `min` = `10/05/2024` (bằng Ngày cấp), `min-` = `09/05/2024`, `min+` = `11/05/2024`; không có cận trên nên không có `max-`, `max`, `max+`; `nom` = `10/05/2026`.

| min- | min | min+ | nom |
| :---: | :---: | :---: | :---: |
| `09/05/2024` | `10/05/2024` | `11/05/2024` | `10/05/2026` |

*Bảng quyết định của biến X9:*

- **C1:** Có dữ liệu. **C2:** Hai ngày có thật. **C3:** `Ngày hết hạn ≥ Ngày cấp`.
- **A1:** "Thông tin chứng chỉ không được để trống". **A2:** "Ngày không hợp lệ". **A3:** "Ngày hết hạn không được trước ngày cấp". **A4:** Hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X9-N2 | X9-N1 | min- = `09/05/2024` | min = `10/05/2024`, min+ = `11/05/2024`, nom = `10/05/2026` |
| Số giá trị | 1 | 1 | 1 | 3 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X9:* Chốt: **3 vùng** (1 hợp lệ, 2 không hợp lệ); **4 giá trị biên** `min-`, `min`, `min+`, `nom` (không có `max-`, `max`, `max+`); 4 luật → **6 giá trị kiểm thử** (3 không hợp lệ, 3 hợp lệ).

**j) Xét biến X10 – Người nước ngoài và 7 trường mở rộng**

*Ràng buộc:* không tích thì không kiểm tra; tích Có thì 7 trường bắt buộc, ba ngày hết hạn có thật, PDF GPLĐ là tệp `.pdf`.

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X10-V1 | Không tích "Người nước ngoài" | Có | *(không tích)* |
| X10-V2 | Tích Có, đủ 7 trường, ngày có thật, tệp `.pdf` | Có | Visa `VN2026777`, Hộ chiếu `C7654321`, GPLĐ `LD-2026-101`, ba ngày hết hạn `30/06/2028`, `gpld_anna.pdf` |
| X10-N1 | Tích Có, thiếu ít nhất một trường mở rộng | Không | Số Visa *(trống)* |
| X10-N2 | Tích Có, đủ 7 trường nhưng có ngày hết hạn không có thật | Không | Ngày hết hạn Visa `31/06/2028` |
| X10-N3 | Tích Có, đủ 7 trường, ngày có thật nhưng PDF GPLĐ không phải `.pdf` | Không | `gpld_anna.docx` |

*Giá trị biên:* không có – đặc tả không so sánh các ngày hết hạn với ngày nào.

*Bảng quyết định của biến X10:*

- **C1:** Tích "Người nước ngoài". **C2:** Đủ 7 trường. **C3:** Ba ngày hết hạn có thật. **C4:** PDF GPLĐ đúng loại tệp.
- **A1:** Hợp lệ (không kiểm tra trường mở rộng). **A2:** "Số Visa không được để trống". **A3:** "Ngày không hợp lệ". **A4:** "Giấy phép lao động phải là tệp PDF". **A5:** Hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 |
| Giá trị kiểm thử lấy từ | X10-V1 | X10-N1 | X10-N2 | X10-N3 | X10-V2 |
| Số giá trị | 1 | 1 | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X10:* Chốt: **5 vùng** (2 hợp lệ, 3 không hợp lệ); **0 giá trị biên**; 5 luật → **5 giá trị kiểm thử** (3 không hợp lệ, 2 hợp lệ).

**k) Xét biến X11 – Đơn vị công tác**

*Ràng buộc:* không bắt buộc; chọn từ danh sách đơn vị có thật. *Phân vùng:* X11-V1 để trống (hồ sơ chưa gắn đơn vị); X11-V2 chọn `Khoa CNTT`. Cả hai đều hợp lệ. Trường hợp "đơn vị không tồn tại" không tạo được từ giao diện vì danh sách chỉ chứa đơn vị có thật. *Giá trị biên:* không có.

*Kết luận biến X11:* Chốt: **2 vùng** (2 hợp lệ, 0 không hợp lệ); **0 giá trị biên** → **2 giá trị kiểm thử** (đều hợp lệ).

**l) Xét biến X12 – File Excel (luồng A1)**

*Ràng buộc:* tệp `.xlsx`, đúng cấu trúc cột file mẫu, mọi dòng hợp lệ.

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X12-V1 | `.xlsx` đúng cấu trúc, mọi dòng hợp lệ | Có | `ds_3_nhansu.xlsx` (3 dòng, CCCD `001086012301` → `001086012303`) |
| X12-N1 | Không phải tệp `.xlsx` | Không | `ds_nhansu.csv` |
| X12-N2 | `.xlsx` nhưng thiếu / sai tên cột | Không | `ds_sai_cot.xlsx` (thiếu cột "Số CCCD") |
| X12-N3 | `.xlsx` đúng cấu trúc, có dòng dữ liệu lỗi | Không | `ds_5_thieu.xlsx` (dòng 3 trống Email, dòng 5 Ngày sinh `31/02/1990`) |

*Giá trị biên:* không có.

*Bảng quyết định của biến X12:* C1 tệp `.xlsx`, C2 đúng cấu trúc cột, C3 mọi dòng hợp lệ; R1 (F, –, –) "Định dạng file không hợp lệ" ← X12-N1; R2 (T, F, –) "File không đúng cấu trúc cột của file mẫu" ← X12-N2; R3 (T, T, F) liệt kê dòng lỗi ← X12-N3; R4 (T, T, T) tạo hồ sơ ← X12-V1. Kiểm tra đầy đủ: 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X12:* Chốt: **4 vùng** (1 hợp lệ, 3 không hợp lệ); **0 giá trị biên**; 4 luật → **4 giá trị kiểm thử** (3 không hợp lệ, 1 hợp lệ).

**m) Bảng quyết định cho toàn bộ chức năng**

*Luồng chính (biểu mẫu).* Các điều kiện được tổng hợp từ kết quả phân tích ở mục a–k, theo thứ tự kiểm tra RB1–RB4. C8–C11 kiểm tra cả các nhóm trường có quan hệ với nhau, không chỉ tính hợp lệ của từng ô nhập riêng lẻ.

- **C1:** Người dùng nhấn "Lưu" (không nhấn "Hủy"). **C2:** Họ tên hợp lệ (X1). **C3:** Ngày sinh hợp lệ (X2). **C4:** Đã chọn giới tính (X3). **C5:** CCCD đúng loại ký tự và độ dài (X4-R1…R3 không xảy ra). **C6:** Email hợp lệ (X5). **C7:** SĐT hợp lệ (X6). **C8:** Thông tin bắt buộc khác hợp lệ (X7). **C9:** Quá trình công tác hợp lệ (X8). **C10:** Chứng chỉ hợp lệ (X9). **C11:** Người nước ngoài hợp lệ (X10). **C12:** CCCD chưa có trong CSDL (X4-C4).
- **A1:** Quay lại danh sách, không lưu. **A2:** Báo lỗi Họ tên. **A3:** Báo lỗi Ngày sinh. **A4:** "Giới tính không được để trống". **A5:** "Số CCCD/CMND không hợp lệ". **A6:** Báo lỗi Email. **A7:** Báo lỗi SĐT. **A8:** Báo lỗi thông tin bắt buộc khác. **A9:** Báo lỗi quá trình công tác. **A10:** Báo lỗi chứng chỉ. **A11:** Báo lỗi trường mở rộng. **A12:** "Số CCCD/CMND đã tồn tại". **A13:** Thêm hồ sơ thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 | R11 | R12 | R13 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T | T | T | T | T | T | T | T |
| C2 | – | F | T | T | T | T | T | T | T | T | T | T | T |
| C3 | – | – | F | T | T | T | T | T | T | T | T | T | T |
| C4 | – | – | – | F | T | T | T | T | T | T | T | T | T |
| C5 | – | – | – | – | F | T | T | T | T | T | T | T | T |
| C6 | – | – | – | – | – | F | T | T | T | T | T | T | T |
| C7 | – | – | – | – | – | – | F | T | T | T | T | T | T |
| C8 | – | – | – | – | – | – | – | F | T | T | T | T | T |
| C9 | – | – | – | – | – | – | – | – | F | T | T | T | T |
| C10 | – | – | – | – | – | – | – | – | – | F | T | T | T |
| C11 | – | – | – | – | – | – | – | – | – | – | F | T | T |
| C12 | – | – | – | – | – | – | – | – | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 | A7 | A8 | A9 | A10 | A11 | A12 | A13 |
| Giá trị kiểm thử (từ mục a–k) | dữ liệu chuẩn | X1-R1, R2 | X2-R1, R2 | X3-N1 | X4-R1, R2, R3 (11, 13) | X5-R1, R2 | X6-R1, R2 | X7-R1, R2, R3 | X8-R1, R2, R3 | X9-R1, R2, R3 | X10-R2, R3, R4 | X4-R4 | các giá trị hợp lệ của X1–X11 |
| Số ca kiểm thử | 1 | 2 | 2 | 1 | 4 | 2 | 2 | 3 | 3 | 3 | 3 | 1 | 6 |

*Kiểm tra đầy đủ:* 2048 + 1024 + 512 + 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 4096 = 2¹².

*Số ca của luật R13 (thành công):* theo quy tắc giá trị biên, mỗi lần chỉ cho **một** biến chạy qua giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: X1 `Lê Hoàng Long`, X2 `15/05/1985`, X3 `Nam`, X4 12 chữ số (`min = nom = max`), X5-V1, X6 `0987650001`, X7-V1, X8 nom, X9 nom, X10-V1 (không tích), X11 `Khoa CNTT`.
- X8 chạy qua min, min+: **2** ca. X9 chạy qua min, min+: **2** ca. (X4 chỉ có một giá trị hợp lệ là 12, đã có ở ca danh nghĩa.)
- 1 ca phủ các giá trị hợp lệ còn lại: X3 `Nữ`, X6 `+84 912 345 678`, X10-V2 (người nước ngoài đủ 7 trường), X11-V1 (để trống đơn vị). Vì là một người khác nên X1, X2, X4, X5 dùng giá trị khác của cùng vùng hợp lệ đã ghi ở mục a, b, d, e (`Anna Müller`, `20/08/1990`, `276090012301`, `anna.m@tlu.edu.vn`).
- R13 = 1 + 2 + 2 + 1 = **6** ca; mọi giá trị hợp lệ của X1–X11 đều xuất hiện ít nhất một lần.

*Luồng A1 (Excel).* **C1:** Tệp `.xlsx`. **C2:** Đúng cấu trúc cột. **C3:** Mọi dòng hợp lệ. **A1:** "Định dạng file không hợp lệ". **A2:** "File không đúng cấu trúc cột của file mẫu". **A3:** Liệt kê dòng / cột lỗi, không tạo hồ sơ. **A4:** Tạo k hồ sơ, báo thành công.

| Điều kiện / Hành động | R14 | R15 | R16 | R17 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử (mục l) | X12-N1 | X12-N2 | X12-N3 | X12-V1 |
| Số ca kiểm thử | 1 | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Truy vết các ràng buộc liên trường đã có:* các giá trị ngày được xét như một cặp; hai ngày đều có thể hợp lệ riêng lẻ nhưng cặp ngày vẫn có thể vi phạm thứ tự. Cờ Người nước ngoài quyết định có áp dụng kiểm tra các trường mở rộng hay không.

| Ràng buộc liên trường | Từ phân vùng / giá trị biên đến luật | Ca kiểm thử tương ứng |
| :--- | :--- | :--- |
| Đến ngày công tác phải **sau** Từ ngày | X8: hai ngày bằng nhau → R9; sau 1 hoặc 2 ngày → R13 | `TC_UC1.31_20` (không đạt điều kiện); `TC_UC1.31_29`, `TC_UC1.31_30` (thỏa điều kiện) |
| Ngày hết hạn chứng chỉ không được **trước** Ngày cấp | X9: trước 1 ngày → R10; bằng hoặc sau 1 ngày → R13 | `TC_UC1.31_23` (không đạt điều kiện); `TC_UC1.31_31`, `TC_UC1.31_32` (thỏa điều kiện) |
| Cờ Người nước ngoài chi phối 7 trường mở rộng (RB3) | X10: có tích nhưng thiếu hoặc sai dữ liệu → R11; có tích và đủ dữ liệu, hoặc không tích → R13 | `TC_UC1.31_24`–`TC_UC1.31_26` (có lỗi); `TC_UC1.31_33` (có tích, dữ liệu hợp lệ), `TC_UC1.31_28` (không tích) |

*Giới hạn đặc tả:* chưa có quy tắc liên trường giữa Ngày sinh và thông tin Đảng/Đoàn. Không dùng ví dụ tuổi Đảng làm tiêu chí Đạt/Không đạt cho UC này khi yêu cầu và đầu ra mong đợi chưa được xác nhận.

*Kết luận:* luồng chính có 13 luật, suy ra **1 + 2 + 2 + 1 + 4 + 2 + 2 + 3 + 3 + 3 + 3 + 1 + 6 = 33 ca**; luồng A1 có 4 luật, suy ra **4 ca**. Tổng **37 ca kiểm thử** (30 ca không hợp lệ / hủy, 7 ca thành công). Bảng truy vết trên làm rõ cơ sở của các ca đã có, không cộng thêm ca.

**n) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* "dữ liệu chuẩn" = X1 `Lê Hoàng Long`, X2 `15/05/1985`, X3 `Nam`, X4 `001085012399`, X5 `long.lh@tlu.edu.vn`, X6 `0987650001`, X7 như X7-V1, X8 `Trường ĐH Bách khoa Hà Nội` từ `01/09/2008` đến `01/09/2012`, X9 `Chứng chỉ tiếng Anh B2` cấp `10/05/2024` hết hạn `10/05/2026`, X10 không tích, X11 `Khoa CNTT`. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với dữ liệu chuẩn. Bước chung "như TC_UC1.31_02": 1. Tại danh sách nhân sự nhấn "Thêm mới". 2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu. 3. Nhấn "Lưu".

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.31_01** | Hủy khi đang nhập | R1 | 1. Nhấn "Thêm mới".<br>2. Nhập dữ liệu chuẩn.<br>3. Nhấn "Hủy". | Dữ liệu chuẩn | Quay lại danh sách nhân sự; không có hồ sơ CCCD `001085012399`. |
| **TC_UC1.31_02** | Họ tên để trống | R2 – X1-R1 | 1. Tại danh sách nhân sự nhấn "Thêm mới".<br>2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Lưu". | Họ tên: *(trống)* | Báo "Họ tên không được để trống"; đánh dấu tab Thông tin chung; không tạo hồ sơ. |
| **TC_UC1.31_03** | Họ tên có chữ số | R2 – X1-R2 | Như TC_UC1.31_02. | Họ tên: `Lê Hoàng Long 2` | Báo "Họ tên chỉ được chứa chữ cái và khoảng trắng"; không tạo hồ sơ. |
| **TC_UC1.31_04** | Ngày sinh để trống | R3 – X2-R1 | Như TC_UC1.31_02. | Ngày sinh: *(trống)* | Báo "Ngày sinh không được để trống"; không tạo hồ sơ. |
| **TC_UC1.31_05** | Ngày sinh không có thật | R3 – X2-R2 | Như TC_UC1.31_02. | Ngày sinh: `31/02/1985` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_06** | Chưa chọn giới tính | R4 – X3-N1 | Như TC_UC1.31_02. | Giới tính: *(chưa chọn)* | Báo "Giới tính không được để trống"; không tạo hồ sơ. |
| **TC_UC1.31_07** | CCCD để trống | R5 – X4-R1 | Như TC_UC1.31_02. | CCCD: *(trống)* | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_08** | CCCD có chữ cái | R5 – X4-R2 | Như TC_UC1.31_02. | CCCD: `00108501239A` (12 ký tự) | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_09** | CCCD 11 chữ số (min-) | R5 – X4-R3 | Như TC_UC1.31_02. | CCCD: `00108501239` | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_10** | CCCD 13 chữ số (max+) | R5 – X4-R3 | Như TC_UC1.31_02. | CCCD: `0010850123990` | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_11** | Email để trống | R6 – X5-R1 | Như TC_UC1.31_02. | Email: *(trống)* | Báo "Email không được để trống"; không tạo hồ sơ. |
| **TC_UC1.31_12** | Email sai định dạng | R6 – X5-R2 | Như TC_UC1.31_02. | Email: `long.lh@` | Báo "Email không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_13** | SĐT để trống | R7 – X6-R1 | Như TC_UC1.31_02. | SĐT: *(trống)* | Báo "SĐT liên hệ không được để trống"; không tạo hồ sơ. |
| **TC_UC1.31_14** | SĐT có chữ cái | R7 – X6-R2 | Như TC_UC1.31_02. | SĐT: `09876abc01` | Báo "Số điện thoại không hợp lệ (chỉ được nhập số)"; không tạo hồ sơ. |
| **TC_UC1.31_15** | Thiếu ảnh chân dung | R8 – X7-R1 | Như TC_UC1.31_02. | Ảnh chân dung: *(không tải)* | Báo "Ảnh chân dung không được để trống"; đánh dấu tab Ảnh chân dung; không tạo hồ sơ. |
| **TC_UC1.31_16** | Ảnh chân dung sai loại tệp | R8 – X7-R2 | Như TC_UC1.31_02. | Ảnh chân dung: `chan_dung.pdf` | Báo "Ảnh chân dung phải là tệp .jpg hoặc .png"; không tạo hồ sơ. |
| **TC_UC1.31_17** | Bằng cấp không phải tệp PDF | R8 – X7-R3 | Như TC_UC1.31_02. | Bản bằng cấp: `bang_ths.docx` | Báo "Bằng cấp phải là tệp PDF"; đánh dấu tab Bằng cấp; không tạo hồ sơ. |
| **TC_UC1.31_18** | Không có quá trình công tác | R9 – X8-R1 | Như TC_UC1.31_02. | Quá trình công tác: *(trống)* | Báo "Quá trình công tác không được để trống"; đánh dấu tab Quá trình công tác; không tạo hồ sơ. |
| **TC_UC1.31_19** | Ngày công tác không có thật | R9 – X8-R2 | Như TC_UC1.31_02. | Công tác từ `01/09/2008` đến `31/09/2008` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_20** | Đến ngày bằng Từ ngày (min-) | R9 – X8-R3 | Như TC_UC1.31_02. | Công tác từ `01/09/2008` đến `01/09/2008` | Báo "Ngày kết thúc phải sau ngày bắt đầu"; không tạo hồ sơ. |
| **TC_UC1.31_21** | Không có chứng chỉ | R10 – X9-R1 | Như TC_UC1.31_02. | Chứng chỉ: *(trống)* | Báo "Thông tin chứng chỉ không được để trống"; đánh dấu tab Chứng chỉ; không tạo hồ sơ. |
| **TC_UC1.31_22** | Ngày hết hạn chứng chỉ không có thật | R10 – X9-R2 | Như TC_UC1.31_02. | Chứng chỉ cấp `10/05/2024`, hết hạn `31/04/2026` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_23** | Ngày hết hạn trước Ngày cấp 1 ngày (min-) | R10 – X9-R3 | Như TC_UC1.31_02. | Chứng chỉ cấp `10/05/2024`, hết hạn `09/05/2024` | Báo "Ngày hết hạn không được trước ngày cấp"; không tạo hồ sơ. |
| **TC_UC1.31_24** | Người nước ngoài thiếu Số Visa | R11 – X10-R2 | 1–2. Như TC_UC1.31_02.<br>3. Tích "Người nước ngoài", nhập 7 trường mở rộng như X10-V2, thay trường như cột Dữ liệu.<br>4. Nhấn "Lưu". | Số Visa: *(trống)* | Sau khi tích, hiện thêm 7 trường mở rộng; báo "Số Visa không được để trống"; đánh dấu tab Người nước ngoài; không tạo hồ sơ. |
| **TC_UC1.31_25** | Người nước ngoài – ngày hết hạn Visa không có thật | R11 – X10-R3 | Như TC_UC1.31_24. | Ngày hết hạn Visa: `31/06/2028` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_26** | Người nước ngoài – GPLĐ không phải PDF | R11 – X10-R4 | Như TC_UC1.31_24. | PDF GPLĐ: `gpld_anna.docx` | Báo "Giấy phép lao động phải là tệp PDF"; không tạo hồ sơ. |
| **TC_UC1.31_27** | CCCD đã tồn tại | R12 – X4-R4 | Như TC_UC1.31_02. | CCCD: `034088034567` (của CB2025103) | Báo "Số CCCD/CMND đã tồn tại"; không tạo hồ sơ. |
| **TC_UC1.31_28** | Thêm thành công – giá trị danh nghĩa | R13 – nom | Như TC_UC1.31_02. | Dữ liệu chuẩn (CCCD `001085012399` – 12 chữ số, công tác đến `01/09/2012`, chứng chỉ hết hạn `10/05/2026`, Đơn vị `Khoa CNTT`) | Báo "Thêm mới hồ sơ nhân sự thành công"; sinh mã `CB2026015`; Trạng thái hợp đồng "Chưa hợp đồng", Trạng thái làm việc "Đang chờ xét"; hồ sơ thuộc Khoa CNTT; lịch sử ghi nhận việc tạo hồ sơ. |
| **TC_UC1.31_29** | Đến ngày công tác sau Từ ngày 1 ngày (min) | R13 – X8 min | Như TC_UC1.31_02. | Công tác đến `02/09/2008`; CCCD `001085012400` | Như TC_UC1.31_28. |
| **TC_UC1.31_30** | Đến ngày công tác sau Từ ngày 2 ngày (min+) | R13 – X8 min+ | Như TC_UC1.31_02. | Công tác đến `03/09/2008`; CCCD `001085012401` | Như TC_UC1.31_28. |
| **TC_UC1.31_31** | Ngày hết hạn chứng chỉ bằng Ngày cấp (min) | R13 – X9 min | Như TC_UC1.31_02. | Chứng chỉ hết hạn `10/05/2024`; CCCD `001085012402` | Như TC_UC1.31_28. |
| **TC_UC1.31_32** | Ngày hết hạn chứng chỉ sau Ngày cấp 1 ngày (min+) | R13 – X9 min+ | Như TC_UC1.31_02. | Chứng chỉ hết hạn `11/05/2024`; CCCD `001085012403` | Như TC_UC1.31_28. |
| **TC_UC1.31_33** | Người nước ngoài đủ trường mở rộng, chưa chọn đơn vị | R13 – X3-V2, X6 `+…`, X10-V2, X11-V1 | Như TC_UC1.31_24, để trống Đơn vị công tác. | Họ tên `Anna Müller`, Ngày sinh `20/08/1990`, Giới tính `Nữ`, CCCD `276090012301`, Email `anna.m@tlu.edu.vn`, SĐT `+84 912 345 678`; Visa `VN2026777`, Hộ chiếu `C7654321`, GPLĐ `LD-2026-101` (cùng hết hạn `30/06/2028`), `gpld_anna.pdf`; Đơn vị: *(trống)* | Báo thành công; sinh mã `CB2026015`; "Chưa hợp đồng", "Đang chờ xét"; hồ sơ chưa gắn đơn vị; lưu đủ 7 trường mở rộng. |
| **TC_UC1.31_34** | Excel – tệp không phải .xlsx | R14 – X12-N1 | 1. Nhấn "Thêm mới từ Excel".<br>2. Tải tệp lên, nhấn "Lưu". | Tệp: `ds_nhansu.csv` | Báo "Định dạng file không hợp lệ"; không tạo hồ sơ nào. |
| **TC_UC1.31_35** | Excel – sai cấu trúc cột | R15 – X12-N2 | Như TC_UC1.31_34. | Tệp: `ds_sai_cot.xlsx` (thiếu cột "Số CCCD") | Báo "File không đúng cấu trúc cột của file mẫu"; không tạo hồ sơ nào. |
| **TC_UC1.31_36** | Excel – có dòng dữ liệu lỗi | R16 – X12-N3 | Như TC_UC1.31_34. | Tệp: `ds_5_thieu.xlsx` (5 dòng; dòng 3 trống Email, dòng 5 Ngày sinh `31/02/1990`) | Báo "Dòng 3: Email không được để trống", "Dòng 5: Ngày không hợp lệ"; không tạo hồ sơ nào (kể cả 3 dòng đúng); quay lại bước tải tệp. |
| **TC_UC1.31_37** | Excel – file mẫu hợp lệ | R17 – X12-V1 | 1. Nhấn "Thêm mới từ Excel", tải file mẫu.<br>2. Điền 3 dòng hợp lệ, tải lên, nhấn "Lưu". | Tệp: `ds_3_nhansu.xlsx` (CCCD `001086012301` → `001086012303`) | Màn hình có liên kết tải file mẫu; tạo 3 hồ sơ mã `CB2026015` → `CB2026017`, đều "Chưa hợp đồng", "Đang chờ xét"; báo thành công. |


**1.33. Use Case: Đánh dấu thôi việc nhân sự**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.33: ĐÁNH DẤU THÔI VIỆC NHÂN SỰ

*Phụ trách: Ngô Quang Tùng (2351170631)*

**a) Mục đích và phạm vi**

- *Mục đích:* ghi nhận việc một nhân sự rời trường: chuyển trạng thái làm việc sang "Đã thôi việc", kết thúc hợp đồng còn lại, gỡ khỏi đơn vị công tác và khóa tài khoản liên kết để nhân sự không còn truy cập hệ thống, không còn được tính vào đơn vị.
- *Người dùng:* Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần **một** nhân sự đã có hồ sơ; hồ sơ không bị xóa (vẫn tìm thấy ở UC 1.29). Nếu nhân sự còn hợp đồng "Còn hiệu lực", hợp đồng được thanh lý trước hạn ngay trong chức năng này (luồng A1), không phải thực hiện riêng UC 1.28.
- *Cách dùng:* tại danh sách nhân sự chọn "Đánh dấu thôi việc" ở một nhân sự → nhập Ngày thôi việc, Lý do thôi việc (và Lý do thanh lý hợp đồng nếu được yêu cầu) → nhấn "Xác nhận" (hoặc "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử hoặc để khớp với hàm xử lý `terminateEmployee(id, data)`; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Nhân sự được chọn | Chọn trên danh sách hồ sơ | Có | Hồ sơ đã có; trạng thái làm việc khác "Đã thôi việc" | – | Không giữ chức vụ quản lý (Trưởng khoa, Trưởng bộ môn…) | Đã thôi việc: "Nhân sự này đã được đánh dấu thôi việc trước đó." (không mở hộp thoại); giữ chức vụ: "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." |
| X2 | Trạng thái hợp đồng hiện tại của nhân sự | Không nhập, hệ thống đọc từ CSDL | – | Còn hiệu lực / Chờ gia hạn / trạng thái khác (Hết hiệu lực, Chưa hợp đồng) | – | "Còn hiệu lực": hiện cảnh báo thanh lý trước hạn, yêu cầu X5, HĐ → "Hết hiệu lực". "Chờ gia hạn": không yêu cầu X5 nhưng HĐ vẫn → "Hết hiệu lực". Khác: không yêu cầu X5, HĐ giữ nguyên | – (quyết định đầu ra) |
| X3 | Ngày thôi việc | Ngày `dd/mm/yyyy` | Có | Ngày có thật trên lịch, đúng định dạng | – (đặc tả không so sánh với ngày hiện tại hay ngày của HĐ) | – | Trống: "Ngày thôi việc không được để trống"; không có thật: "Ngày thôi việc không hợp lệ" |
| X4 | Lý do thôi việc | Chuỗi ký tự | Có | Chuỗi bất kỳ; khoảng trắng hai đầu bị bỏ, chỉ gồm khoảng trắng coi như để trống *(giả định)* | `1 ≤ độ dài ≤ 1000` ký tự (sau khi bỏ khoảng trắng hai đầu) | – | Trống: "Lý do thôi việc không được để trống"; quá dài: "Lý do thôi việc không được quá 1000 ký tự" |
| X5 | Lý do thanh lý hợp đồng trước hạn | Chuỗi ký tự; chỉ hiện khi X2 = "Còn hiệu lực" | Có khi X2 = "Còn hiệu lực" | Như X4: khoảng trắng hai đầu bị bỏ, chỉ gồm khoảng trắng coi như để trống *(giả định)* | `1 ≤ độ dài ≤ 1000` ký tự (sau khi bỏ khoảng trắng hai đầu) | – | Trống: hiện lại cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." và đánh dấu trường *(giả định, đúng thông báo của hàm `terminateEmployee`)*; quá dài: "Lý do thanh lý hợp đồng không được quá 1000 ký tự" |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 → chức năng | Nhân sự "Đã thôi việc" được phát hiện **ngay khi nhấn "Đánh dấu thôi việc"**: hệ thống báo "Nhân sự này đã được đánh dấu thôi việc trước đó." và không mở hộp thoại (E1) *(giả định: chọn cách hiển thị thông báo, không vô hiệu hóa nút, đúng thông báo của hàm `terminateEmployee`)*. |
| RB2 | X2 → X5 | Khi mở hộp thoại, nếu X2 = "Còn hiệu lực" thì hiện cảnh báo thanh lý trước hạn và trường X5 (A1); trạng thái khác thì X5 ẩn, không kiểm tra. |
| RB3 | Nút "Hủy" | Chọn "Hủy" trong hộp thoại thì quay lại danh sách, không kiểm tra, không thay đổi (E3). |
| RB4 | X3 → X4 → X1 → X5 | Khi nhấn "Xác nhận", hệ thống kiểm tra lần lượt X3, X4 (biểu mẫu), rồi chức vụ của nhân sự (E2), rồi X5 nếu X2 = "Còn hiệu lực" – đúng thứ tự trạng thái → chức vụ → hợp đồng trong hàm `terminateEmployee`; gặp lỗi ở bước nào thì dừng ở bước đó *(giả định thứ tự)*. |
| RB5 | "Đã thôi việc" ↔ HĐ, đơn vị, tài khoản | Bốn thay đổi (trạng thái làm việc, HĐ nếu "Còn hiệu lực" / "Chờ gia hạn", rời đơn vị, khóa tài khoản) xảy ra cùng nhau khi xác nhận hợp lệ; lỗi ở bất kỳ bước nào thì không thay đổi gì. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Hợp lệ, HĐ "Còn hiệu lực" (A1) | Cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." khi mở hộp thoại, rồi "Đánh dấu thôi việc thành công" | "Đã thôi việc", lưu Ngày và Lý do thôi việc; HĐ "Hết hiệu lực", lưu Lý do thanh lý; rời đơn vị; tài khoản liên kết "Bị khóa" |
| Hợp lệ, HĐ "Chờ gia hạn" | "Đánh dấu thôi việc thành công", không có cảnh báo thanh lý | Như trên nhưng không có Lý do thanh lý; HĐ "Hết hiệu lực" |
| Hợp lệ, HĐ trạng thái khác | "Đánh dấu thôi việc thành công", không có cảnh báo thanh lý | "Đã thôi việc", lưu Ngày và Lý do; rời đơn vị; tài khoản "Bị khóa"; HĐ giữ nguyên |
| Nhân sự đã thôi việc | "Nhân sự này đã được đánh dấu thôi việc trước đó.", không mở hộp thoại (E1) | Không thay đổi |
| Nhân sự đang giữ chức vụ quản lý | "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." (E2) | Không thay đổi |
| X3, X4 hoặc X5 sai | Thông báo của trường sai (bảng b), không cho xác nhận | Không thay đổi |
| Chọn "Hủy" | Quay lại danh sách nhân sự (E3) | Không thay đổi |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.33: ĐÁNH DẤU THÔI VIỆC NHÂN SỰ

*Cách làm:* xét lần lượt từng biến X1–X5 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (trạng thái của hồ sơ trong CSDL, ngày có thật hay không, có / không có dữ liệu…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**.

*CSDL mẫu* (dùng chung với UC 1.29; khôi phục trước mỗi ca):

| Mã cán bộ | Họ tên | Đơn vị công tác | Trạng thái công việc | Trạng thái hợp đồng | Chức vụ | Tài khoản |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| CB2025101 | Nguyễn Văn An | Khoa CNTT | Đang công tác | Còn hiệu lực | Trưởng khoa | Hoạt động |
| CB2025102 | Trần Minh Đức | Khoa CNTT | Đang công tác | Chờ gia hạn | – | Hoạt động |
| CB2025103 | Lê Văn Cường | Khoa Kinh tế | Đang công tác | Còn hiệu lực | – | Hoạt động |
| CB2025104 | Phạm Thị Dung | Khoa Kinh tế | Đang chờ xét | Chưa hợp đồng | – | Hoạt động |
| CB2025105 | Nguyễn Thị Hoa | Khoa Kinh tế | Đã thôi việc | Hết hiệu lực | – | Bị khóa |
| CB2025107 | Lê Hoàng Long | Bộ môn Tin học | Đang công tác | Còn hiệu lực (đến 31/12/2027) | – | Hoạt động |
| CB2025108 | Vũ Thị Mai | Bộ môn Tin học | Đang công tác | Hết hiệu lực | – | Hoạt động |

Ký hiệu `L×n`, `T×n` là chuỗi gồm n chữ `L`, n chữ `T`.

**a) Xét biến X1 – Nhân sự được chọn**

*Ràng buộc:* hồ sơ đã có; chưa "Đã thôi việc"; không giữ chức vụ quản lý.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | "Đang công tác", không giữ chức vụ | Có | `CB2025108` Vũ Thị Mai | Mở hộp thoại thôi việc |
| X1-V2 | "Đang chờ xét", không giữ chức vụ | Có | `CB2025104` Phạm Thị Dung | Mở hộp thoại thôi việc |
| X1-N1 | "Đã thôi việc" | Không | `CB2025105` Nguyễn Thị Hoa | E1: "Nhân sự này đã được đánh dấu thôi việc trước đó.", không mở hộp thoại |
| X1-N2 | Chưa thôi việc, đang giữ chức vụ quản lý | Không | `CB2025101` Nguyễn Văn An (Trưởng khoa) | E2: "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." |

*Giá trị biên:* không có – trạng thái làm việc, chức vụ là tập không có thứ tự.

*Bảng quyết định của biến X1:* C1 chưa "Đã thôi việc", C2 không giữ chức vụ; R1 (F, –) E1 ← X1-N1; R2 (T, F) E2 ← X1-N2; R3 (T, T) hợp lệ ← X1-V1, X1-V2. Kiểm tra đầy đủ: 2 + 1 + 1 = 4 = 2².

*Kết luận biến X1:* Chốt: **4 vùng** (2 hợp lệ, 2 không hợp lệ); **0 giá trị biên**; 3 luật → **4 giá trị kiểm thử** (2 hợp lệ, 2 không hợp lệ).

**b) Xét biến X2 – Trạng thái hợp đồng hiện tại**

*Ràng buộc:* không phải lỗi; quyết định có yêu cầu X5 và kết quả của hợp đồng.

| Vùng | Dữ liệu trong vùng | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- |
| X2-V1 | "Còn hiệu lực" | `CB2025107` Lê Hoàng Long | Cảnh báo thanh lý, yêu cầu X5; HĐ → "Hết hiệu lực" |
| X2-V2 | "Chờ gia hạn" | `CB2025102` Trần Minh Đức | Không yêu cầu X5; HĐ → "Hết hiệu lực" |
| X2-V3 | Trạng thái khác | `CB2025108` (Hết hiệu lực); `CB2025104` (Chưa hợp đồng) | Không yêu cầu X5; HĐ giữ nguyên |

*Giá trị biên:* không có (tập không có thứ tự).

*Kết luận biến X2:* Chốt: **3 vùng** (3 hợp lệ, 0 không hợp lệ); **0 giá trị biên**; không cần bảng quyết định riêng (mỗi vùng một đầu ra) → **4 giá trị kiểm thử** (vùng X2-V3 lấy 2 giá trị để phủ cả "Hết hiệu lực" lẫn "Chưa hợp đồng").

**c) Xét biến X3 – Ngày thôi việc**

*Ràng buộc:* bắt buộc; ngày có thật, đúng định dạng; không so sánh với ngày nào khác. *Phân vùng:* X3-V1 ngày có thật (`30/09/2026`); X3-N1 ngày không có thật (`31/09/2026`); X3-N2 để trống. *Giá trị biên:* không có – không có ràng buộc so sánh nên không có miền có thứ tự để lấy biên.

*Bảng quyết định của biến X3:* C1 có dữ liệu, C2 ngày có thật; R1 "Ngày thôi việc không được để trống" ← X3-N2; R2 "Ngày thôi việc không hợp lệ" ← X3-N1; R3 hợp lệ ← X3-V1. Kiểm tra đầy đủ: 4 = 2².

*Kết luận biến X3:* Chốt: **3 vùng** (1 hợp lệ, 2 không hợp lệ); **0 giá trị biên**; 3 luật → **3 giá trị kiểm thử** (2 không hợp lệ, 1 hợp lệ).

**d) Xét biến X4 – Lý do thôi việc**

*Ràng buộc:* bắt buộc; `1 ≤ độ dài ≤ 1000` ký tự.

*Phân vùng tương đương:* X4-V1 có ít nhất một ký tự khác khoảng trắng (đại diện `Chuyển công tác theo nguyện vọng`); X4-N1 không có dữ liệu – để trống hoặc chỉ gồm khoảng trắng (hai giá trị: *(trống)* và `"   "` 3 dấu cách). Lý do là văn bản tự do nên không chia thêm vùng theo loại ký tự.

*Giá trị biên* của độ dài (khoảng đóng `1..1000`, bước 1 ký tự), chỉ có nghĩa với dữ liệu thuộc X4-V1: `nom` = ⌊(1 + 1000) / 2⌋ = 500.

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 0 (trùng X4-N1, không tính thêm) | 1: `N` | 2: `NV` | 500: `L×500` | 999: `L×999` | 1000: `L×1000` | 1001: `L×1001` |

*Bảng quyết định của biến X4:*

- **C1:** Có dữ liệu. **C2:** Độ dài ≤ 1000.
- **A1:** "Lý do thôi việc không được để trống". **A2:** "Lý do thôi việc không được quá 1000 ký tự". **A3:** Hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X4-N1: *(trống)*, `"   "` | max+ = 1001 | min = 1, min+ = 2, nom = 500, max- = 999, max = 1000 |
| Số giá trị | 2 | 1 | 5 |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2².

*Kết luận biến X4:* Chốt: **2 vùng** (1 hợp lệ, 1 không hợp lệ); **6 giá trị biên** min, min+, nom, max-, max, max+ (`min-` = 0 trùng X4-N1); 3 luật → **8 giá trị kiểm thử** (3 không hợp lệ, 5 hợp lệ).

**e) Xét biến X5 – Lý do thanh lý hợp đồng trước hạn**

*Ràng buộc:* chỉ yêu cầu khi X2 = "Còn hiệu lực"; khi đó bắt buộc, `1 ≤ độ dài ≤ 1000` ký tự.

*Phân vùng tương đương:* X5-V0 trường ẩn (X2 khác "Còn hiệu lực", không kiểm tra); X5-V1 có ít nhất một ký tự khác khoảng trắng (đại diện `Thỏa thuận chấm dứt HĐ trước hạn`); X5-N1 không có dữ liệu – để trống hoặc chỉ gồm khoảng trắng (*(trống)*, `"   "`).

*Giá trị biên* (khoảng đóng `1..1000`, như X4): `min-` = 0 (trùng X5-N1), `min` = 1: `T`, `min+` = 2: `TT`, `nom` = 500: `T×500`, `max-` = 999: `T×999`, `max` = 1000: `T×1000`, `max+` = 1001: `T×1001`.

*Bảng quyết định của biến X5:*

- **C1:** X2 = "Còn hiệu lực" (trường hiện ra). **C2:** Có dữ liệu. **C3:** Độ dài ≤ 1000.
- **A1:** Không kiểm tra X5. **A2:** Hiện lại cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn.", đánh dấu trường. **A3:** "Lý do thanh lý hợp đồng không được quá 1000 ký tự". **A4:** Hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X5-V0 (đã có ở X2-V2, X2-V3) | X5-N1: *(trống)*, `"   "` | max+ = 1001 | min = 1, min+ = 2, nom = 500, max- = 999, max = 1000 |
| Số giá trị | 0 (không thêm) | 2 | 1 | 5 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X5:* Chốt: **3 vùng** (2 hợp lệ – X5-V0, X5-V1 – và 1 không hợp lệ); **6 giá trị biên** min, min+, nom, max-, max, max+ (`min-` = 0 trùng X5-N1); 4 luật → **8 giá trị kiểm thử** (3 không hợp lệ, 5 hợp lệ); luật R1 không sinh giá trị mới vì đã được phủ bởi các giá trị X2-V2, X2-V3.

**f) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (mục a–e); thứ tự điều kiện là thứ tự kiểm tra ở RB1–RB4. C6 nhận 3 giá trị: **CL** "Còn hiệu lực", **CG** "Chờ gia hạn", **K** trạng thái khác.

- **C1:** Nhân sự chưa "Đã thôi việc" (X1). **C2:** Người dùng nhấn "Xác nhận" (không "Hủy"). **C3:** Ngày thôi việc hợp lệ (X3). **C4:** Lý do thôi việc hợp lệ (X4). **C5:** Nhân sự không giữ chức vụ quản lý (X1). **C6:** Trạng thái hợp đồng (X2). **C7:** Lý do thanh lý hợp lệ (X5, chỉ xét khi C6 = CL).
- **A1:** E1 – "Nhân sự này đã được đánh dấu thôi việc trước đó.", không mở hộp thoại. **A2:** E3 – quay lại danh sách, không thay đổi. **A3:** Báo lỗi Ngày thôi việc. **A4:** Báo lỗi Lý do thôi việc. **A5:** E2 – "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc.". **A6:** Báo lỗi Lý do thanh lý (A2, A3 của X5). **A7:** "Đánh dấu thôi việc thành công": "Đã thôi việc", rời đơn vị, tài khoản "Bị khóa". **A8:** HĐ → "Hết hiệu lực". **A9:** Lưu Lý do thanh lý.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T | T | T | T |
| C2 | – | F | T | T | T | T | T | T | T |
| C3 | – | – | F | T | T | T | T | T | T |
| C4 | – | – | – | F | T | T | T | T | T |
| C5 | – | – | – | – | F | T | T | T | T |
| C6 | – | – | – | – | – | CL | CL | CG | K |
| C7 | – | – | – | – | – | F | T | – | – |
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 | A7, A8, A9 | A7, A8 | A7 |
| Giá trị kiểm thử (từ mục a–e) | X1-N1 | dữ liệu chuẩn | X3-R1, R2 | X4-R1, R2 | X1-N2 | X5-R2, R3 | X5-R4 | X2-V2 | X4-R3, X1-V2, X2-V3 |
| Số ca kiểm thử | 1 | 1 | 2 | 3 | 1 | 3 | 5 | 1 | 6 |

*Kiểm tra đầy đủ* (C6 có 3 giá trị, `–` ở C6 tính ×3, các điều kiện khác ×2; tổng số tổ hợp 2⁶ × 3 = 192): R1 = 96, R2 = 48, R3 = 24, R4 = 12, R5 = 6, R6 = 1, R7 = 1, R8 = 2, R9 = 2 → 96 + 48 + 24 + 12 + 6 + 1 + 1 + 2 + 2 = 192.

*Số ca của các luật thành công:* mỗi lần chỉ cho **một** biến chạy qua giá trị biên, các biến còn lại giữ giá trị danh nghĩa (Ngày thôi việc `30/09/2026`):

- **R7** (HĐ "Còn hiệu lực", nhân sự CB2025107, Lý do thôi việc `Định cư nước ngoài`): X5 chạy qua nom, min, min+, max-, max → **5** ca.
- **R8** (HĐ "Chờ gia hạn", CB2025102): X2-V2 → **1** ca.
- **R9** (HĐ trạng thái khác): 1 ca danh nghĩa CB2025108 với X4 nom = 500; X4 chạy qua min, min+, max-, max → 4 ca; 1 ca X1-V2 "Đang chờ xét" với X2 "Chưa hợp đồng" (CB2025104) → R9 = 1 + 4 + 1 = **6** ca.

*Kết luận:* bảng quyết định có 9 luật, suy ra **1 + 1 + 2 + 3 + 1 + 3 + 5 + 1 + 6 = 23 ca kiểm thử** (11 ca không hợp lệ / hủy, 12 ca thành công).

**g) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* "dữ liệu chuẩn" = Nhân sự `CB2025108` Vũ Thị Mai, Ngày thôi việc `30/09/2026`, Lý do thôi việc `Chuyển công tác theo nguyện vọng`. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với dữ liệu chuẩn. CSDL mẫu ở đầu mục, khôi phục trước mỗi ca. Bước chung "như TC_UC1.33_03": 1. Tại danh sách nhân sự, chọn "Đánh dấu thôi việc" ở nhân sự. 2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu. 3. Nhấn "Xác nhận".

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.33_01** | Nhân sự đã thôi việc | R1 – X1-N1 | 1. Tại danh sách nhân sự, tìm nhân sự.<br>2. Nhấn "Đánh dấu thôi việc". | Nhân sự: `CB2025105` Nguyễn Thị Hoa ("Đã thôi việc") | Báo "Nhân sự này đã được đánh dấu thôi việc trước đó."; không mở hộp thoại; dữ liệu không đổi. |
| **TC_UC1.33_02** | Hủy trong hộp thoại | R2 | 1. Chọn "Đánh dấu thôi việc" ở nhân sự.<br>2. Nhập dữ liệu chuẩn.<br>3. Nhấn "Hủy".<br>4. Mở lại hồ sơ. | Dữ liệu chuẩn | Quay lại danh sách nhân sự; CB2025108 vẫn "Đang công tác" tại Bộ môn Tin học, tài khoản "Hoạt động". |
| **TC_UC1.33_03** | Ngày thôi việc để trống | R3 – X3-R1 | 1. Tại danh sách nhân sự, chọn "Đánh dấu thôi việc" ở nhân sự.<br>2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Xác nhận". | Ngày thôi việc: *(trống)* | Báo "Ngày thôi việc không được để trống"; không cho xác nhận; trạng thái, đơn vị, tài khoản không đổi. |
| **TC_UC1.33_04** | Ngày thôi việc không có thật | R3 – X3-R2 | Như TC_UC1.33_03. | Ngày thôi việc: `31/09/2026` | Báo "Ngày thôi việc không hợp lệ"; không thay đổi dữ liệu. |
| **TC_UC1.33_05** | Lý do thôi việc để trống (min-) | R4 – X4-R1 | Như TC_UC1.33_03. | Lý do thôi việc: *(trống)* | Báo "Lý do thôi việc không được để trống"; không thay đổi dữ liệu. |
| **TC_UC1.33_06** | Lý do thôi việc chỉ gồm khoảng trắng | R4 – X4-R1 | Như TC_UC1.33_03. | Lý do thôi việc: `"   "` (3 dấu cách) | Báo "Lý do thôi việc không được để trống"; không thay đổi dữ liệu. |
| **TC_UC1.33_07** | Lý do thôi việc 1001 ký tự (max+) | R4 – X4-R2 | Như TC_UC1.33_03. | Lý do thôi việc: `L×1001` | Báo "Lý do thôi việc không được quá 1000 ký tự"; không thay đổi dữ liệu. |
| **TC_UC1.33_08** | Nhân sự đang giữ chức vụ Trưởng khoa | R5 – X1-N2 | Như TC_UC1.33_03. | Nhân sự: `CB2025101` Nguyễn Văn An; Lý do: `Nghỉ hưu` | Báo "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."; vẫn "Đang công tác", HĐ vẫn "Còn hiệu lực", tài khoản "Hoạt động". |
| **TC_UC1.33_09** | HĐ còn hiệu lực, Lý do thanh lý để trống (min-) | R6 – X5-R2 | 1. Chọn "Đánh dấu thôi việc" ở nhân sự.<br>2. Nhập Ngày, Lý do thôi việc, Lý do thanh lý như cột Dữ liệu.<br>3. Nhấn "Xác nhận". | Nhân sự: `CB2025107` Lê Hoàng Long; Lý do thôi việc: `Định cư nước ngoài`; Lý do thanh lý: *(trống)* | Khi mở hộp thoại hiện cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." và trường Lý do thanh lý; khi xác nhận hiện lại cảnh báo, đánh dấu trường; HĐ vẫn "Còn hiệu lực", vẫn "Đang công tác". |
| **TC_UC1.33_10** | HĐ còn hiệu lực, Lý do thanh lý chỉ gồm khoảng trắng | R6 – X5-R2 | Như TC_UC1.33_09. | Như TC_UC1.33_09, Lý do thanh lý: `"   "` (3 dấu cách) | Như TC_UC1.33_09: hiện lại cảnh báo thanh lý, đánh dấu trường; không thay đổi dữ liệu. |
| **TC_UC1.33_11** | HĐ còn hiệu lực, Lý do thanh lý 1001 ký tự (max+) | R6 – X5-R3 | Như TC_UC1.33_09. | Như TC_UC1.33_09, Lý do thanh lý: `T×1001` | Báo "Lý do thanh lý hợp đồng không được quá 1000 ký tự"; không thay đổi dữ liệu. |
| **TC_UC1.33_12** | HĐ còn hiệu lực – thanh lý thành công, giá trị danh nghĩa | R7 – X5 nom | Như TC_UC1.33_09. | Như TC_UC1.33_09, Lý do thanh lý: `T×500` | Có cảnh báo thanh lý khi mở hộp thoại; báo "Đánh dấu thôi việc thành công"; "Đã thôi việc", lưu Ngày `30/09/2026` và Lý do; HĐ "Hết hiệu lực", lưu Lý do thanh lý đủ 500 ký tự; gỡ khỏi Bộ môn Tin học; tài khoản "Bị khóa". |
| **TC_UC1.33_13** | Lý do thanh lý 1 ký tự (min) | R7 – X5 min | Như TC_UC1.33_09. | Như TC_UC1.33_09, Lý do thanh lý: `T` | Như TC_UC1.33_12 (Lý do thanh lý `T`). |
| **TC_UC1.33_14** | Lý do thanh lý 2 ký tự (min+) | R7 – X5 min+ | Như TC_UC1.33_09. | Như TC_UC1.33_09, Lý do thanh lý: `TT` | Như TC_UC1.33_12. |
| **TC_UC1.33_15** | Lý do thanh lý 999 ký tự (max-) | R7 – X5 max- | Như TC_UC1.33_09. | Như TC_UC1.33_09, Lý do thanh lý: `T×999` | Như TC_UC1.33_12. |
| **TC_UC1.33_16** | Lý do thanh lý 1000 ký tự (max) | R7 – X5 max | Như TC_UC1.33_09. | Như TC_UC1.33_09, Lý do thanh lý: `T×1000` | Như TC_UC1.33_12 (lưu đủ 1000 ký tự). |
| **TC_UC1.33_17** | HĐ "Chờ gia hạn" | R8 – X2-V2 | Như TC_UC1.33_03. | Nhân sự: `CB2025102` Trần Minh Đức; Lý do: `Không có nhu cầu ký tiếp` | Không hiện cảnh báo thanh lý, không có trường Lý do thanh lý; báo thành công; HĐ "Hết hiệu lực"; "Đã thôi việc", gỡ khỏi Khoa CNTT, tài khoản "Bị khóa". |
| **TC_UC1.33_18** | HĐ đã hết hiệu lực – giá trị danh nghĩa | R9 – X1-V1, X2-V3, X4 nom | Như TC_UC1.33_03. | Nhân sự: `CB2025108` Vũ Thị Mai; Lý do: `L×500` | Không hiện cảnh báo thanh lý; báo thành công; "Đã thôi việc", lưu Lý do đủ 500 ký tự; gỡ khỏi Bộ môn Tin học; HĐ vẫn "Hết hiệu lực"; tài khoản "Bị khóa". |
| **TC_UC1.33_19** | Lý do thôi việc 1 ký tự (min) | R9 – X4 min | Như TC_UC1.33_03. | Lý do: `N` | Như TC_UC1.33_18 (Lý do `N`). |
| **TC_UC1.33_20** | Lý do thôi việc 2 ký tự (min+) | R9 – X4 min+ | Như TC_UC1.33_03. | Lý do: `NV` | Như TC_UC1.33_18. |
| **TC_UC1.33_21** | Lý do thôi việc 999 ký tự (max-) | R9 – X4 max- | Như TC_UC1.33_03. | Lý do: `L×999` | Như TC_UC1.33_18. |
| **TC_UC1.33_22** | Lý do thôi việc 1000 ký tự (max) | R9 – X4 max | Như TC_UC1.33_03. | Lý do: `L×1000` | Như TC_UC1.33_18 (lưu đủ 1000 ký tự). |
| **TC_UC1.33_23** | Nhân sự đang chờ xét, chưa có hợp đồng | R9 – X1-V2, X2-V3 | Như TC_UC1.33_03. | Nhân sự: `CB2025104` Phạm Thị Dung; Lý do: `Không nhận việc` | Không hiện cảnh báo thanh lý; báo thành công; "Đã thôi việc", gỡ khỏi Khoa Kinh tế; trạng thái hợp đồng vẫn "Chưa hợp đồng"; tài khoản "Bị khóa". |


