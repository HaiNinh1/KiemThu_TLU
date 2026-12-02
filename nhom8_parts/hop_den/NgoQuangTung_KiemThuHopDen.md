**Ngô Quang Tùng – 2351170631**

**Phân hệ: Hồ sơ Nhân sự & Thôi việc**

**Đặc tả chức năng và kiểm thử hộp đen**

*Quy ước ký hiệu dùng chung trong tài liệu:*
- `X1, X2…`: biến đầu vào của chức năng; `X*-V*`: vùng dữ liệu **hợp lệ**; `X*-N*`: vùng dữ liệu **không hợp lệ**.
- `RB1, RB2…`: ràng buộc liên trường và thứ tự kiểm tra; `C* / A* / R*`: điều kiện / hành động / luật trong bảng quyết định.
- Giá trị biên: `min` (cận dưới), `nom` (giá trị danh nghĩa ở giữa khoảng), `max` (cận trên); dấu `-/+` là lệch 1 bước ra ngoài hoặc vào trong biên (`min-`, `min+`, `max-`, `max+`).
- Bảng chuyển trạng thái: `S*` (trạng thái), `e*` (sự kiện tác động), `T*` (chuyển tiếp hợp lệ / truy vết).
- Ký hiệu chuỗi lặp: `L×n`, `T×n` là chuỗi gồm `n` ký tự `L` hoặc `T` liên tiếp.

---

**1.29. Use Case: Tìm kiếm hồ sơ nhân sự**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.29: TÌM KIẾM HỒ SƠ NHÂN SỰ

**a) Mục đích và phạm vi**

- *Mục đích:* giúp Phòng TCCB, Phòng TCKT tra cứu nhanh một hoặc vài hồ sơ nhân sự bằng một từ khóa, làm điểm vào cho các thao tác khác trên hồ sơ (xem, sửa, ký hợp đồng – UC 1.25, đánh dấu thôi việc – UC 1.33).
- *Người dùng:* Phòng TCCB, Phòng TCKT (đã đăng nhập).
- *Phạm vi:* chỉ **đọc** dữ liệu, không thay đổi hồ sơ. Tìm trên mọi hồ sơ trong phạm vi đơn vị đã chọn, **kể cả hồ sơ "Đã thôi việc"**. Kết quả hiển thị trên danh sách có phân trang với các cột Mã, Họ tên, CCCD, Giới tính, Địa chỉ, SĐT liên hệ, Chức danh khoa học, Đơn vị công tác, Chức vụ đơn vị, Trạng thái công việc, Trạng thái hợp đồng.
- *Cách dùng:* chọn menu "Quản lý Hồ sơ" (hệ thống hiển thị toàn bộ danh sách hồ sơ) → chọn đơn vị ở bộ lọc (hoặc để "Tất cả đơn vị") → gõ từ khóa vào ô tìm kiếm; kết quả cập nhật ngay khi gõ, không cần nhấn Enter.

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử và khớp với hàm xử lý `searchEmployees(keyword, orgUnitId)`; đặc tả gốc của Use Case không nêu. Riêng phạm vi tìm kiếm trong đặc tả thu hẹp ở **Họ tên** và **Mã cán bộ** để thống nhất với hàm xử lý (trên giao diện HRMS, ô tìm kiếm gợi ý tìm thêm theo CCCD, email, SĐT).

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- |
| X1 | Từ khóa tìm kiếm | Chuỗi ký tự, gõ vào ô tìm kiếm (không giới hạn độ dài) | Có (để tìm kiếm) | (1) Khác rỗng; chuỗi chỉ gồm khoảng trắng coi như để trống *(giả định)*.<br>(2) Hồ sơ khớp khi **Họ tên chứa từ khóa** (một phần hoặc toàn bộ, **không phân biệt chữ hoa / chữ thường**, không bỏ dấu tiếng Việt *(giả định)*) hoặc **từ khóa trùng toàn bộ Mã cán bộ** (phân biệt chữ hoa / chữ thường *(giả định)*). | Để trống: "Vui lòng nhập từ khóa tìm kiếm" *(giả định)*; không có hồ sơ khớp: "Không tìm thấy hồ sơ phù hợp." |
| X2 | Đơn vị công tác (bộ lọc) | Danh sách chọn | Không | (1) `"Tất cả đơn vị"` (mặc định) hoặc một đơn vị có trên cây tổ chức *(giả định, ứng với tham số `orgUnitId`)*.<br>(2) Chỉ hồ sơ gắn **trực tiếp** với đơn vị đã chọn mới được so khớp; chọn đơn vị cha không gồm hồ sơ của đơn vị con *(giả định, ứng với `db.findEmployees(orgUnitId)`)*. | – |
| X3 | Người thực hiện | Lấy từ phiên đăng nhập, không nhập | – | (1) Thuộc vai trò Phòng TCCB hoặc Phòng TCKT.<br>(2) Hai vai trò nhận cùng kết quả với cùng từ khóa *(giả định: đặc tả không phân quyền theo dữ liệu)*. | – |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 | Mỗi khi nội dung ô tìm kiếm thay đổi, hệ thống kiểm tra X1 **trước**: rỗng (hoặc chỉ gồm khoảng trắng) thì báo "Vui lòng nhập từ khóa tìm kiếm", không thực hiện tìm kiếm, danh sách giữ nguyên toàn bộ hồ sơ như khi mới mở màn hình. |
| RB2 | X1 ↔ X2 ↔ CSDL | X1 có dữ liệu thì hệ thống lấy các hồ sơ thuộc đơn vị X2 (hoặc mọi hồ sơ nếu X2 = "Tất cả đơn vị") rồi giữ lại hồ sơ có Họ tên chứa X1 hoặc Mã cán bộ trùng X1. |
| RB3 | Kết quả ↔ thông báo | Danh sách kết quả rỗng khi và chỉ khi hiển thị "Không tìm thấy hồ sơ phù hợp.". |
| RB4 | Kết quả ↔ trang | Kết quả mới luôn hiển thị từ trang 1 *(giả định)*. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Từ khóa rỗng hoặc chỉ gồm khoảng trắng | "Vui lòng nhập từ khóa tìm kiếm"; danh sách vẫn hiển thị toàn bộ hồ sơ | Không thay đổi (chỉ đọc) |
| Từ khóa khớp ít nhất 1 hồ sơ trong đơn vị đã chọn | Danh sách có phân trang chỉ gồm các hồ sơ khớp, đủ 11 cột ở mục a | Không thay đổi |
| Từ khóa không khớp hồ sơ nào trong đơn vị đã chọn (kể cả khi đơn vị chưa có hồ sơ) | Danh sách rỗng, "Không tìm thấy hồ sơ phù hợp." | Không thay đổi |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.29: TÌM KIẾM HỒ SƠ NHÂN SỰ

*Cách làm:* xét lần lượt từng biến X1–X3 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (khớp Họ tên / khớp Mã / không khớp / để trống…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài / khoảng giá trị nếu có; (4) **bảng quyết định của biến**, chốt số giá trị kiểm thử của biến. Cuối cùng đánh giá **sơ đồ chuyển trạng thái**, lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**.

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

Khoa Môi trường có trên cây tổ chức nhưng chưa có hồ sơ nào. Bộ môn Tin học là đơn vị con trực thuộc Khoa CNTT trên cây tổ chức *(giả định dữ liệu)*. Tổng cộng 7 hồ sơ.

*Về RB4 (kết quả mới luôn hiển thị từ trang 1):* với CSDL mẫu 7 hồ sơ, danh sách chỉ có một trang (giả định mỗi trang 10 dòng) nên không thể đứng ở trang 2 trước khi tìm kiếm; ràng buộc này **chưa kiểm thử được** với dữ liệu hiện tại. Đề xuất bổ sung dữ liệu: CSDL có ≥ 11 hồ sơ (ví dụ 25 hồ sơ, 3 trang), sang trang 2 rồi gõ `Nguyễn` → kết quả phải hiển thị từ trang 1.

**a) Xét biến X1 – Từ khóa tìm kiếm**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`), (1) khác rỗng / chỉ khoảng trắng coi như trống | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Tách vùng trống (`X1-N1`), bổ sung `"   "` để phát hiện lỗi quên `trim()` trước khi kiểm tra rỗng. |
| (2) Khớp Họ tên (không phân biệt hoa/thường, có dấu) hoặc trùng toàn bộ Mã cán bộ (phân biệt hoa/thường) | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Tách các lớp khớp/không khớp rời nhau (`X1-V1..V6`); bổ sung gõ không dấu `nguyen` theo thói quen nhập liệu. |
| Không giới hạn độ dài | *(không áp dụng giá trị biên)* | Không có cận trên/cận dưới độc lập; ranh giới độ dài 0 trùng với vùng `X1-N1`. |

*Phân vùng tương đương* (theo nội dung, so với CSDL mẫu):

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (2) Khớp Họ tên | X1-V1 | Một phần hoặc toàn bộ Họ tên của ít nhất một hồ sơ, viết đúng chữ hoa / chữ thường | Có | `Nguyễn Văn An`; `Nguyễn` | Các hồ sơ có Họ tên chứa từ khóa |
| (2) Họ tên không phân biệt hoa/thường | X1-V2 | Một phần Họ tên nhưng viết khác chữ hoa / chữ thường | Có | `nguyễn` | Như X1-V1 (không phân biệt hoa thường) |
| (2) Trùng toàn bộ Mã cán bộ | X1-V3 | Trùng toàn bộ Mã cán bộ của một hồ sơ (Họ tên không chứa chuỗi này) | Có | `CB2025103` | Đúng hồ sơ có mã đó |
| (2) Khớp Họ tên / Mã | X1-V4 | Có dữ liệu nhưng không nằm trong Họ tên nào (không phân biệt hoa thường), không liên quan đến Mã nào | Có (không có kết quả) | `Trịnh Xuân Quang` | "Không tìm thấy hồ sơ phù hợp." |
| (2) Trùng toàn bộ Mã | X1-V5 | Một phần (không phải toàn bộ) Mã cán bộ | Có (không có kết quả) | `CB20251` | "Không tìm thấy hồ sơ phù hợp." |
| (2) Mã phân biệt hoa/thường | X1-V6 | Đúng toàn bộ Mã cán bộ nhưng viết khác chữ hoa / chữ thường | Có (không có kết quả) | `cb2025103` | "Không tìm thấy hồ sơ phù hợp." *(giả định)* |
| Bắt buộc, (1) khác rỗng | X1-N1 | Để trống hoặc chỉ gồm khoảng trắng | Không | *(rỗng)*; `"   "` (3 dấu cách) | "Vui lòng nhập từ khóa tìm kiếm" |

*Giải thích:* X1-V5, X1-V6 tách khỏi X1-V4 vì đặc tả xử lý Mã cán bộ khác Họ tên: Mã phải **trùng toàn bộ** (nên một phần Mã không khớp) và quy tắc "không phân biệt hoa thường" chỉ nêu cho Họ tên (nên `cb2025103` không khớp – giả định ở bảng đặc tả). Đây là hai chỗ dễ cài đặt sai (dùng `includes` / `toLowerCase` cho cả Mã) nên cần giá trị riêng. Giá trị `"   "` thuộc X1-N1 theo giả định "chỉ khoảng trắng coi như để trống".

*Kiểm thử dựa trên kinh nghiệm:* người dùng hay gõ tiếng Việt **không dấu**; giá trị `nguyen` (Họ tên trong CSDL là `Nguyễn`) được thêm như một ca đoán lỗi. Theo giả định "không bỏ dấu khi so khớp", `nguyen` không khớp hồ sơ nào → "Không tìm thấy hồ sơ phù hợp." (nếu nhóm phát triển chọn tìm không dấu thì đổi kết quả mong đợi thành 2 hồ sơ CB2025101, CB2025105).

*Giá trị biên:* không có – đặc tả không giới hạn độ dài từ khóa (không có `min`, `max`), và "khớp / không khớp" là tập không có thứ tự. Ranh giới "độ dài 0" chính là vùng X1-N1.

*Bảng quyết định của biến X1:* Từ **7 vùng tương đương** (`X1-V1..V6`, `X1-N1`) và các giá trị đại diện ở trên, lập **2 điều kiện** (`C1`: Từ khóa có dữ liệu; `C2`: Họ tên chứa từ khóa không phân biệt hoa thường hoặc trùng toàn bộ Mã cán bộ) ứng với 3 đầu ra (`A1..A3`):

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Từ khóa có dữ liệu (không thuộc `X1-N1`) | F | T | T |
| **C2:** Khớp Họ tên hoặc trùng toàn bộ Mã cán bộ | – | F | T |
| **A1:** Báo "Vui lòng nhập từ khóa tìm kiếm", giữ toàn bộ danh sách | X | | |
| **A2:** Danh sách rỗng, "Không tìm thấy hồ sơ phù hợp." | | X | |
| **A3:** Hiển thị các hồ sơ khớp | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 2 + 1 + 1 = 4 = 2² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X1:* từ 7 vùng (6 hợp lệ – trong đó `X1-V4, V5, V6` hợp lệ nhưng không có kết quả – và 1 không hợp lệ), **0 giá trị biên** (độ dài 0 trùng `X1-N1`) và 3 luật → **10 giá trị kiểm thử**: R1 = 2 (`X1-N1`: rỗng, `"   "`); R2 = 4 (`X1-V4, V5, V6` và `nguyen` dựa trên kinh nghiệm); R3 = 4 (`X1-V1` 2 giá trị, `X1-V2`, `X1-V3`).

**b) Xét biến X2 – Đơn vị công tác (bộ lọc)**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| (1)–(2) Không bắt buộc; chọn "Tất cả đơn vị" hoặc một đơn vị trên cây tổ chức; chỉ so khớp hồ sơ gắn trực tiếp đơn vị | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Tập đơn vị rời rạc, không có thứ tự; tách đơn vị có hồ sơ (`X2-V2`), chưa có hồ sơ (`X2-V3`) và đơn vị cha chỉ có hồ sơ ở đơn vị con (`X2-V4`). |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1) Mặc định | X2-V1 | "Tất cả đơn vị" (mặc định) | Có | *(Tất cả đơn vị)* | So khớp trên cả 7 hồ sơ |
| (1)–(2) Đơn vị có hồ sơ | X2-V2 | Một đơn vị đang có hồ sơ | Có | `Khoa CNTT` | Chỉ so khớp trên hồ sơ của Khoa CNTT (CB2025101, CB2025102) |
| (1)–(2) Đơn vị rỗng | X2-V3 | Một đơn vị chưa có hồ sơ nào | Có (không có kết quả) | `Khoa Môi trường` | "Không tìm thấy hồ sơ phù hợp." với mọi từ khóa có dữ liệu |
| (2) Chỉ gắn trực tiếp | X2-V4 | Đơn vị cha, hồ sơ khớp từ khóa chỉ nằm ở đơn vị con | Có (không có kết quả) | `Khoa CNTT` với từ khóa `Lê Hoàng Long` (thuộc Bộ môn Tin học) | "Không tìm thấy hồ sơ phù hợp." *(giả định: không gồm đơn vị con)* |

*Giải thích:* X2-V4 tách riêng vì đặc tả không nói rõ chọn đơn vị cha có gồm đơn vị con hay không; nhóm giả định "không gồm" (bảng đặc tả) và dùng một ca để kiểm chứng giả định này.

*Giá trị biên:* không có – danh sách đơn vị không có thứ tự.

*Kết luận biến X2:* Chốt: **4 vùng** (4 hợp lệ – X2-V3, X2-V4 không có kết quả – 0 không hợp lệ); **0 giá trị biên**; không cần bảng quyết định riêng (mỗi vùng một đầu ra) → **4 giá trị kiểm thử**.

**c) Xét biến X3 – Người thực hiện**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| (1)–(2) Phòng TCCB hoặc Phòng TCKT; nhận cùng kết quả | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Hai vai trò rời rạc, không có thứ tự. |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1)–(2) Vai trò hợp lệ | X3-V1 | Đăng nhập với vai trò Phòng TCCB | Có | `tccb_user` (Phòng TCCB) | Nhận kết quả tìm kiếm theo từ khóa |
| (1)–(2) Vai trò hợp lệ | X3-V2 | Đăng nhập với vai trò Phòng TCKT | Có | `tckt_user` (Phòng TCKT) | Nhận cùng kết quả tìm kiếm như Phòng TCCB |

*Giá trị biên:* không có (tập không có thứ tự).

*Kết luận biến X3:* Chốt: **2 vùng** (2 hợp lệ, 0 không hợp lệ); **0 giá trị biên** → **2 giá trị kiểm thử**.

**d) Sơ đồ chuyển trạng thái**

Không áp dụng cho chức năng này: UC 1.29 chỉ **đọc** dữ liệu, không làm hồ sơ đổi trạng thái (trạng thái hồ sơ chỉ là dữ liệu được tìm thấy), nên không có máy trạng thái để kiểm thử.

**e) Bảng quyết định cho toàn bộ chức năng**

*Ánh xạ ràng buộc toàn chức năng (Đặc tả c):* Tổng hợp kết quả phân tích 3 biến **X1** (10 giá trị), **X2** (4 giá trị), **X3** (2 giá trị) cùng quy tắc liên trường `RB1–RB3` để lập **2 điều kiện** ($2^2$) theo đúng thứ tự kiểm tra:

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Từ khóa có dữ liệu (`X1` không thuộc `X1-N1`) | F | T | T |
| **C2:** Có ít nhất một hồ sơ thuộc đơn vị `X2` khớp `X1` | – | F | T |
| **A1:** Báo "Vui lòng nhập từ khóa tìm kiếm", giữ đủ danh sách | X | | |
| **A2:** Danh sách rỗng, "Không tìm thấy hồ sơ phù hợp." | | X | |
| **A3:** Hiển thị đúng các hồ sơ khớp, đủ 11 cột, có phân trang | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 2 + 1 + 1 = 4 = 2² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Phân bổ ca kiểm thử từ 3 luật (kết hợp các giá trị ở mục a–c):*
- **R1 (2 ca):** vùng `X1-N1` có 2 giá trị khác cách nhập: rỗng thật (`""`) và chỉ gồm khoảng trắng (`"   "`).
- **R2 (6 ca):** mỗi nguyên nhân làm `C2` Sai là 1 ca – từ khóa không khớp ai (`X1-V4`), một phần Mã (`X1-V5`), Mã viết thường (`X1-V6`), họ tên không dấu `nguyen` (kinh nghiệm), đơn vị chưa có hồ sơ (`X2-V3`), và đơn vị cha chỉ có hồ sơ khớp ở đơn vị con (`X2-V4`).
- **R3 (4 ca – tìm thấy kết quả):** `X1` không có giá trị biên nên không có ca chạy biên; phủ mọi giá trị hợp lệ có kết quả của `X1, X2, X3`:
  - 1 ca danh nghĩa: `X1-V1` (`Nguyễn Văn An`), `X2-V1` (Tất cả đơn vị), `X3-V1` (Phòng TCCB).
  - 1 ca `X1-V1` một phần Họ tên (`Nguyễn`) + `X2-V2` (`Khoa CNTT`) để thấy bộ lọc loại hồ sơ Khoa Kinh tế.
  - 1 ca `X1-V2` (`nguyễn`, không phân biệt hoa thường) với `X2-V1`.
  - 1 ca `X1-V3` (`CB2025103`) với `X3-V2` (Phòng TCKT).
- **Tổng:** 2 + 6 + 4 = **12 ca kiểm thử** (2 ca báo lỗi, 6 ca không tìm thấy – gồm 1 ca dựa trên kinh nghiệm –, 4 ca có kết quả). Các ca mới nối tiếp mã `TC_UC1.29_08`–`TC_UC1.29_12`, không đánh lại mã các ca cũ.

**f) Bảng ca kiểm thử của chức năng**

*Nguồn xây dựng ca kiểm thử:* **12 ca kiểm thử** dưới đây được suy ra từ **3 luật (`R1–R3`) của Bảng quyết định toàn chức năng (mục e)**, tách riêng từng nguyên nhân khiến từ khóa rỗng (`R1`: 2 ca), không có kết quả (`R2`: 6 ca, gồm 1 ca đoán lỗi không dấu) và các kết hợp hợp lệ phủ `X1, X2, X3` (`R3`: 4 ca).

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
| **TC_UC1.29_08** | Từ khóa là một phần Mã cán bộ | R2 – X1-V5 | Như TC_UC1.29_02. | Từ khóa: `CB20251`; Đơn vị: Tất cả đơn vị | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." (Mã phải trùng toàn bộ; không hiện CB2025101…CB2025108). |
| **TC_UC1.29_09** | Mã cán bộ viết chữ thường | R2 – X1-V6 | Như TC_UC1.29_02. | Từ khóa: `cb2025103`; Đơn vị: Tất cả đơn vị | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." *(giả định: Mã so khớp phân biệt hoa thường)*. |
| **TC_UC1.29_10** | Từ khóa chỉ gồm khoảng trắng | R1 – X1-N1 | Như TC_UC1.29_02. | Từ khóa: `"   "` (3 dấu cách); Đơn vị: Tất cả đơn vị | Báo "Vui lòng nhập từ khóa tìm kiếm"; danh sách vẫn hiển thị đủ 7 hồ sơ *(giả định: chỉ khoảng trắng coi như để trống)*. |
| **TC_UC1.29_11** | Họ tên gõ không dấu (dựa trên kinh nghiệm) | R2 – kinh nghiệm | Như TC_UC1.29_02. | Từ khóa: `nguyen`; Đơn vị: Tất cả đơn vị | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." *(giả định: không bỏ dấu khi so khớp)*. |
| **TC_UC1.29_12** | Lọc đơn vị cha không gồm hồ sơ của đơn vị con | R2 – X2-V4 | Như TC_UC1.29_03. | Đơn vị: `Khoa CNTT`; Từ khóa: `Lê Hoàng Long` | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." (CB2025107 thuộc Bộ môn Tin học – đơn vị con – không được so khớp; *giả định*). |


**1.31. Use Case: Thêm mới Hồ sơ nhân sự**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.31: THÊM MỚI HỒ SƠ NHÂN SỰ

**a) Mục đích và phạm vi**

- *Mục đích:* tạo hồ sơ gốc cho một nhân sự mới về trường, chứa đủ thông tin cá nhân, gia đình, ngân hàng, quá trình công tác, học vấn, bằng cấp, chứng chỉ, lương. Hồ sơ này là điều kiện để ký hợp đồng (UC 1.25), tìm kiếm (UC 1.29) và đánh dấu thôi việc (UC 1.33).
- *Người dùng:* Phòng TCCB (đã đăng nhập).
- *Phạm vi:* luồng chính tạo **một** hồ sơ qua biểu mẫu nhiều mục thông tin cuộn dọc (gọi tắt là các mục); luồng A1 tạo **nhiều** hồ sơ từ một file Excel theo file mẫu. Mã cán bộ, Trạng thái hợp đồng, Trạng thái làm việc do hệ thống gán, người dùng không nhập.
- *Cách dùng:* tại màn hình danh sách nhấn "Thêm mới" → nhập các mục → nhấn "Lưu" (hoặc "Hủy"). Luồng A1: nhấn "Thêm mới từ Excel" → tải file mẫu, điền dữ liệu → tải file lên → nhấn "Lưu".

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử hoặc để khớp với hàm xử lý `createEmployee(data)`; đặc tả gốc của Use Case không nêu. Mã số thuế, Số BHXH, Số BHYT không bắt buộc, nhập tự do, không có ràng buộc nên không xét như một biến.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- |
| X1 | Họ tên | Chuỗi ký tự (không giới hạn độ dài) | Có | (1) Chỉ gồm chữ cái (kể cả chữ có dấu) và khoảng trắng *(giả định)*.<br>(2) Chuỗi chỉ gồm khoảng trắng coi như để trống *(giả định)*. | Trống: "Họ tên không được để trống"; ký tự khác: "Họ tên chỉ được chứa chữ cái và khoảng trắng" *(giả định)* |
| X2 | Ngày sinh | Ngày `dd/mm/yyyy` | Có | (1) Ngày có thật trên lịch, đúng định dạng `dd/mm/yyyy`. | Trống: "Ngày sinh không được để trống"; không có thật hoặc sai định dạng: "Ngày không hợp lệ" |
| X3 | Giới tính | Danh sách chọn | Có | (1) Chọn `Nam` hoặc `Nữ`. | "Giới tính không được để trống" |
| X4 | Số CCCD | Chuỗi ký tự | Có | (1) Chỉ gồm chữ số `0–9`.<br>(2) Độ dài đúng 12 chữ số (`12 ≤ độ dài ≤ 12`).<br>(3) Chưa có hồ sơ nào trong CSDL dùng số CCCD này *(giả định, theo hàm `createEmployee`)*. | Trống, có ký tự khác chữ số hoặc sai độ dài: "Số CCCD/CMND không hợp lệ"; đã có: "Số CCCD/CMND đã tồn tại" |
| X5 | Email | Chuỗi ký tự | Có | (1) Đúng dạng `tên@tên-miền` (có đúng một `@`, sau `@` có ít nhất một dấu `.`). | Trống: "Email không được để trống"; sai: "Email không hợp lệ" |
| X6 | SĐT liên hệ | Chuỗi ký tự | Có | (1) Chỉ gồm chữ số, các ký tự `+ - ( )` và khoảng trắng. | Trống: "SĐT liên hệ không được để trống"; ký tự khác: "Số điện thoại không hợp lệ (chỉ được nhập số)" |
| X7 | Các thông tin bắt buộc khác: Quê quán, Địa chỉ, Thông tin gia đình (ít nhất 1 dòng *(giả định)*), Ngân hàng (Tên ngân hàng, Số tài khoản), Đảng/Đoàn, Ảnh chân dung, Trình độ học vấn, Bằng cấp (kèm bản PDF), Lương & Phụ cấp | Nhập / chọn / tải tệp theo từng mục | Có | (1) Đủ dữ liệu bắt buộc ở cả 9 mục; hệ số lương, phụ cấp, trình độ chọn từ danh mục đã cấu hình.<br>(2) Ảnh chân dung là tệp `.jpg` hoặc `.png` *(giả định)*.<br>(3) Bản bằng cấp là tệp `.pdf`. | Thiếu: "<Tên trường> không được để trống" (ví dụ "Ảnh chân dung không được để trống"); tệp sai loại: "Ảnh chân dung phải là tệp .jpg hoặc .png" *(giả định)*, "Bằng cấp phải là tệp PDF" *(giả định)* |
| X8 | Quá trình công tác trước khi về trường: Nơi công tác, Từ ngày, Đến ngày | Bảng nhiều dòng; ngày `dd/mm/yyyy` | Có | (1) Có ít nhất 1 dòng và đủ Nơi công tác.<br>(2) Hai ngày có thật trên lịch, đúng định dạng.<br>(3) `Đến ngày > Từ ngày` (bằng nhau không hợp lệ). | Trống (không có dòng hoặc dòng thiếu Nơi công tác): "Quá trình công tác không được để trống"; ngày không có thật hoặc sai định dạng: "Ngày không hợp lệ"; `Đến ngày ≤ Từ ngày`: "Ngày kết thúc phải sau ngày bắt đầu" |
| X9 | Chứng chỉ: Tên, Nơi cấp, Ngày cấp, Ngày hết hạn, Bản PDF | Bảng nhiều dòng; ngày `dd/mm/yyyy` | Có | (1) Có ít nhất 1 dòng và đủ Tên, Nơi cấp.<br>(2) Hai ngày có thật trên lịch, đúng định dạng.<br>(3) `Ngày hết hạn ≥ Ngày cấp` (bằng nhau hợp lệ).<br>(4) Bản chứng chỉ là tệp `.pdf`. | Trống (không có dòng hoặc thiếu Tên / Nơi cấp): "Thông tin chứng chỉ không được để trống"; ngày không có thật hoặc sai định dạng: "Ngày không hợp lệ"; `Ngày hết hạn < Ngày cấp`: "Ngày hết hạn không được trước ngày cấp"; tệp sai loại: "Chứng chỉ phải là tệp PDF" *(giả định)* |
| X10 | Người nước ngoài và 7 trường mở rộng: Số Visa, Ngày hết hạn Visa, Số Hộ chiếu, Ngày hết hạn Hộ chiếu, Số GPLĐ, Ngày hết hạn GPLĐ, PDF GPLĐ | Hộp chọn (mặc định Không); tích Có thì hiện 7 trường | Không (7 trường bắt buộc khi tích Có) | (1) Không tích thì 7 trường ẩn, không kiểm tra.<br>(2) Tích Có thì đủ 7 trường, ba ngày hết hạn là ngày có thật đúng định dạng.<br>(3) PDF GPLĐ là tệp `.pdf`. | Thiếu: "<Tên trường> không được để trống" (ví dụ "Số Visa không được để trống"); ngày không có thật hoặc sai định dạng: "Ngày không hợp lệ"; tệp sai loại: "Giấy phép lao động phải là tệp PDF" *(giả định)* |
| X11 | Đơn vị công tác | Danh sách chọn các đơn vị đang hoạt động | Không *(giả định, ứng với `orgUnitId` của hàm)* | (1) Một đơn vị đang hoạt động trên cây tổ chức; để trống thì hồ sơ chưa gắn đơn vị. | – (danh sách chỉ chứa đơn vị có thật) |
| X12 | File Excel (chỉ ở luồng A1) | Tải tệp lên | Có ở A1 | (1) Tệp `.xlsx`, đúng cấu trúc cột của file mẫu.<br>(2) Có ít nhất 1 dòng dữ liệu *(giả định)*.<br>(3) Mỗi dòng thỏa ràng buộc X1–X10 như biểu mẫu, CCCD chưa có trong CSDL và không trùng CCCD của dòng khác trong cùng tệp *(giả định)*; chỉ cần 1 dòng lỗi thì không tạo hồ sơ nào. | Sai loại tệp: "Định dạng file không hợp lệ"; sai cột: "File không đúng cấu trúc cột của file mẫu" *(giả định)*; không có dòng dữ liệu: "File không có dữ liệu" *(giả định)*; dòng lỗi: liệt kê từng dòng / cột lỗi, ví dụ "Dòng 3: Email không được để trống", "Dòng 2: Số CCCD/CMND đã tồn tại", "Dòng 3: Số CCCD/CMND bị trùng với dòng 2" *(giả định)* |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | Nút "Hủy" | Nhấn "Hủy" khi đang nhập (luồng chính hoặc A1) thì quay lại danh sách nhân sự, không kiểm tra, không lưu (E2). |
| RB2 | X1 → X10 | Khi nhấn "Lưu", hệ thống kiểm tra lần lượt X1, X2, X3, X4 (loại ký tự, độ dài), X5, X6, X7, X8, X9, X10 và báo lỗi ở **trường sai đầu tiên**, đánh dấu mục chứa trường đó *(giả định thứ tự)*; dữ liệu đã nhập được giữ lại (E1). |
| RB3 | X10 → 7 trường mở rộng | Chỉ khi tích "Người nước ngoài" thì 7 trường mở rộng mới hiện ra và mới được kiểm tra. |
| RB4 | X4 ↔ CSDL | Chỉ khi mọi trường hợp lệ, hệ thống mới tra CSDL xem số CCCD đã có chưa (giống thứ tự trong hàm `createEmployee`: kiểm tra định dạng CCCD trước, rồi mới tra trùng). |
| RB5 | Mã cán bộ, Trạng thái | Khi lưu thành công: Mã cán bộ sinh theo mẫu mã đang cấu hình tại thời điểm tạo; Trạng thái hợp đồng "Chưa hợp đồng"; Trạng thái làm việc "Đang chờ xét". Người dùng không nhập. |
| RB6 | X12 ↔ từng dòng | Ở A1: kiểm tra loại tệp → cấu trúc cột → có dòng dữ liệu → dữ liệu từng dòng; gặp lỗi ở bước nào thì dừng ở bước đó, không tạo hồ sơ nào. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Biểu mẫu: mọi trường hợp lệ, CCCD chưa có, nhấn "Lưu" | "Thêm mới hồ sơ nhân sự thành công"; hồ sơ mới hiện trên danh sách với Mã cán bộ vừa sinh | Thêm 1 hồ sơ (Mã tự sinh, "Chưa hợp đồng", "Đang chờ xét") cùng dữ liệu các mục, tệp đính kèm; ghi lịch sử tạo hồ sơ |
| Một trường X1–X10 sai | Thông báo lỗi của trường sai đầu tiên theo thứ tự RB2 (ví dụ `"Họ tên không được để trống"`, `"Số CCCD/CMND không hợp lệ"`, `"Email không hợp lệ"`…), đánh dấu mục chứa trường đó | Không thay đổi |
| CCCD đã có trong CSDL | "Số CCCD/CMND đã tồn tại" | Không thay đổi |
| Nhấn "Hủy" | Quay lại danh sách nhân sự | Không thay đổi |
| A1: file `.xlsx` đúng mẫu, mọi dòng hợp lệ | "Thêm mới hồ sơ nhân sự thành công" | Thêm k hồ sơ (k = số dòng dữ liệu), mã sinh liên tiếp, cùng trạng thái mặc định |
| A1: file sai loại / sai cấu trúc / không có dòng dữ liệu / có dòng lỗi | "Định dạng file không hợp lệ" / "File không đúng cấu trúc cột của file mẫu" / "File không có dữ liệu" / liệt kê từng dòng và cột lỗi (ví dụ `"Dòng 3: Email không được để trống"`) | Không tạo hồ sơ nào |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.31: THÊM MỚI HỒ SƠ NHÂN SỰ

*Cách làm:* xét lần lượt từng biến X1–X12 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (loại ký tự, ngày có thật hay không, đã có / chưa có trong CSDL…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài / khoảng giá trị; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng đánh giá **sơ đồ chuyển trạng thái**, lập **bảng quyết định cho toàn bộ chức năng** (luồng chính và luồng A1), từ đó suy ra **bảng ca kiểm thử**.

*CSDL có sẵn:* hồ sơ CB2025103 Lê Văn Cường đang dùng CCCD `034088034567`; đơn vị Khoa CNTT đang hoạt động; mẫu mã đang cấu hình là `CB` + năm + số thứ tự 3 chữ số, năm 2026 đã có 14 hồ sơ. CSDL được khôi phục trước mỗi ca nên mã sinh cho hồ sơ mới luôn là `CB2026015` *(giả định)*.

**a) Xét biến X1 – Họ tên**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (2) chỉ khoảng trắng coi như trống | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Tách vùng trống (`X1-N2`), bổ sung `"   "` để kiểm tra chuẩn hóa khoảng trắng hai đầu. |
| (1) Chỉ chữ cái (có dấu) và khoảng trắng; không giới hạn độ dài | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Tách vùng hợp lệ (`X1-V1`) và có chữ số/ký tự đặc biệt (`X1-N1`); không có cận độ dài. |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1) Chỉ chữ cái và khoảng trắng | X1-V1 | Chỉ chữ cái (kể cả có dấu) và khoảng trắng | Có | `Lê Hoàng Long` (ca khác dùng `Anna Müller`) | Hợp lệ, đi tiếp |
| (1) Chỉ chữ cái và khoảng trắng | X1-N1 | Có chữ số hoặc ký tự đặc biệt | Không | `Lê Hoàng Long 2` | "Họ tên chỉ được chứa chữ cái và khoảng trắng" |
| Bắt buộc, (2) chỉ khoảng trắng coi như trống | X1-N2 | Để trống hoặc chỉ gồm khoảng trắng | Không | *(trống)*; `"   "` (3 dấu cách) | "Họ tên không được để trống" |

*Giải thích:* `"   "` gồm toàn ký tự được phép (khoảng trắng) nên nếu không bỏ khoảng trắng hai đầu sẽ lọt qua kiểm tra loại ký tự; theo giả định ở bảng đặc tả nó thuộc X1-N2, cần một giá trị riêng để phát hiện lỗi này.

*Giá trị biên:* không có – đặc tả không giới hạn độ dài Họ tên.

*Bảng quyết định của biến X1:* Từ **3 vùng tương đương** (`X1-V1`, `X1-N1`, `X1-N2`) ứng với 2 điều kiện và 3 đầu ra (`A1..A3`):

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Có dữ liệu (không thuộc `X1-N2`) | F | T | T |
| **C2:** Chỉ chữ cái và khoảng trắng | – | F | T |
| **A1:** "Họ tên không được để trống" | X | | |
| **A2:** "Họ tên chỉ được chứa chữ cái và khoảng trắng" | | X | |
| **A3:** Họ tên hợp lệ | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 2 + 1 + 1 = 4 = 2² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X1:* từ 3 vùng (1 hợp lệ, 2 không hợp lệ), **0 giá trị biên** và 3 luật → **4 giá trị kiểm thử** (R1 = 2 từ `X1-N2`: trống, `"   "`; R2 = 1 từ `X1-N1`; R3 = 1 từ `X1-V1`; ca người nước ngoài dùng thêm `Anna Müller` cùng vùng `X1-V1`).

**b) Xét biến X2 – Ngày sinh**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) ngày có thật định dạng `dd/mm/yyyy` | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Tách trống (`X2-N2`), sai/không có thật (`X2-N1`) và ngày có thật (`X2-V1`); không có phép so sánh với ngày khác. |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1) Ngày có thật, đúng định dạng | X2-V1 | Ngày có thật trên lịch, đúng định dạng `dd/mm/yyyy` | Có | `15/05/1985` (ca khác dùng `20/08/1990`) | Hợp lệ, đi tiếp |
| (1) Ngày có thật, đúng định dạng | X2-N1 | Ngày không có thật trên lịch hoặc sai định dạng | Không | `31/02/1985`; `1985-05-15` | "Ngày không hợp lệ" |
| Bắt buộc (`Có`) | X2-N2 | Để trống | Không | *(trống)* | "Ngày sinh không được để trống" |

*Giá trị biên:* không có – đặc tả không so sánh Ngày sinh với ngày nào.

*Giải thích:* hai giá trị của X2-N1 cùng thông báo "Ngày không hợp lệ" nhưng hỏng ở hai chỗ khác nhau (đúng định dạng mà không có trên lịch / sai định dạng `dd/mm/yyyy`), nên mỗi kiểu lấy một giá trị.

*Giới hạn đặc tả:* đặc tả không cấm Ngày sinh ở tương lai và không quy định tuổi tối thiểu (ví dụ ≥ 18). Nhóm **không** thêm ràng buộc này và không lập ca biên cho nó; nếu bổ sung "tuổi ≥ 18 tính đến hôm nay" thì thêm biên `min-`, `min`, `min+` quanh ngày tròn 18 tuổi (giá trị biên ngày tính theo ngày chạy thực tế; ví dụ với hôm nay `30/11/2026`: `01/12/2008`, `30/11/2008`, `29/11/2008`).

*Bảng quyết định của biến X2:* Từ **3 vùng tương đương** (`X2-V1`, `X2-N1`, `X2-N2`) lập **2 điều kiện**:

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Có dữ liệu (không thuộc `X2-N2`) | F | T | T |
| **C2:** Ngày có thật, đúng định dạng `dd/mm/yyyy` | – | F | T |
| **A1:** "Ngày sinh không được để trống" | X | | |
| **A2:** "Ngày không hợp lệ" | | X | |
| **A3:** Ngày sinh hợp lệ | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 2 + 1 + 1 = 4 = 2² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X2:* từ 3 vùng (1 hợp lệ, 2 không hợp lệ), **0 giá trị biên** và 3 luật → **4 giá trị kiểm thử** (R1 = 1 từ `X2-N2`; R2 = 2 từ `X2-N1`: `31/02/1985`, `1985-05-15`; R3 = 1 từ `X2-V1`).

**c) Xét biến X3 – Giới tính**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) chọn `Nam` / `Nữ` | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Tập chọn rời rạc không có thứ tự (`X3-V1`, `X3-V2`, `X3-N1`). |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1) Nam / Nữ | X3-V1 | Chọn `Nam` | Có | `Nam` | Hợp lệ, đi tiếp |
| (1) Nam / Nữ | X3-V2 | Chọn `Nữ` | Có | `Nữ` | Hợp lệ, đi tiếp |
| Bắt buộc (`Có`) | X3-N1 | Chưa chọn | Không | *(chưa chọn)* | "Giới tính không được để trống" |

*Giá trị biên:* không có (danh sách không có thứ tự).

*Kết luận biến X3:* Chốt: **3 vùng** (2 hợp lệ, 1 không hợp lệ); **0 giá trị biên**; không cần bảng quyết định riêng (mỗi vùng một đầu ra) → **3 giá trị kiểm thử** (2 hợp lệ, 1 không hợp lệ).

**d) Xét biến X4 – Số CCCD**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`), (1) chỉ gồm chữ số `0–9`, (3) chưa có trong CSDL | **Phân vùng tương đương** | Tách rời từng lớp trống (`X4-N2`), sai ký tự (`X4-N1`), đã có trong CSDL (`X4-N3`) và hợp lệ (`X4-V1`). |
| (2) Độ dài đúng 12 chữ số (`12 ≤ độ dài ≤ 12`) | **Phân tích giá trị biên** | Miền độ dài có thứ tự với bước 1 chữ số (`min- = 11`, `min = nom = max = 12`, `max+ = 13`). |

*Phân vùng tương đương:* gộp ràng buộc về loại ký tự `(1)` với ràng buộc chưa có trong CSDL `(3)` để các vùng **không chồng nhau** (mỗi CCCD rơi vào đúng một vùng):

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1), (3) | X4-V1 | Chỉ chữ số, **chưa có** trong CSDL | Có | `001085012399` (ca khác dùng `276090012301`) | Hợp lệ, đi tiếp |
| (1) Chỉ gồm chữ số | X4-N1 | Có chữ cái, khoảng trắng hoặc ký tự đặc biệt | Không | `00108501239A` (đủ 12 ký tự) | "Số CCCD/CMND không hợp lệ" |
| Bắt buộc (`Có`) | X4-N2 | Để trống | Không | *(trống)* | "Số CCCD/CMND không hợp lệ" |
| (3) Chưa có trong CSDL | X4-N3 | Chỉ chữ số nhưng **đã có** trong CSDL | Không | `034088034567` (của CB2025103 Lê Văn Cường) | "Số CCCD/CMND đã tồn tại" |

*Giá trị biên* của độ dài (khoảng đóng `12 ≤ độ dài ≤ 12`, bước 1 chữ số, chỉ có nghĩa với dữ liệu chỉ gồm chữ số – vùng X4-V1, X4-N3): `min` = `max` = `nom` = 12; `min-` = 11; `max+` = 13. Vì miền chỉ có một phần tử nên `min+` (13) trùng `max+` và `max-` (11) trùng `min-`, không tính thêm.

| min- | min = nom = max | max+ |
| :---: | :---: | :---: |
| 11: `00108501239` | 12: `001085012399` | 13: `0010850123990` |

*Bảng quyết định của biến X4:* Từ **4 vùng tương đương** (`X4-V1`, `X4-N1..N3`) và **3 giá trị biên** độ dài (`11, 12, 13`) lập **4 điều kiện**:

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **C1:** Có dữ liệu (không thuộc `X4-N2`) | F | T | T | T | T |
| **C2:** Chỉ gồm chữ số `0–9` | – | F | T | T | T |
| **C3:** Độ dài đúng 12 chữ số | – | – | F | T | T |
| **C4:** Chưa có trong CSDL | – | – | – | F | T |
| **A1:** "Số CCCD/CMND không hợp lệ" | X | X | X | | |
| **A2:** "Số CCCD/CMND đã tồn tại" | | | | X | |
| **A3:** CCCD hợp lệ | | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X4:* từ 4 vùng (1 hợp lệ, 3 không hợp lệ), **3 giá trị biên** 11, 12, 13 (`min+` trùng `max+`, `max-` trùng `min-`; độ dài 0 trùng `X4-N2`) và 5 luật → **6 giá trị kiểm thử** (R1 = 1 từ `X4-N2`; R2 = 1 từ `X4-N1`; R3 = 2 từ `min- = 11`, `max+ = 13`; R4 = 1 từ `X4-N3`; R5 = 1 từ `min = nom = max = 12` thuộc `X4-V1`).

**e) Xét biến X5 – Email**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) đúng dạng `tên@tên-miền` (đúng 1 `@`, sau `@` có `.`) | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** *(không áp dụng giá trị biên)* | Tách trống (`X5-N2`), hợp lệ (`X5-V1`) và tách riêng 3 lỗi cú pháp theo từng vế của ràng buộc (`X5-N1`); không giới hạn độ dài. |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1) Đúng dạng `tên@tên-miền` | X5-V1 | Đúng định dạng `tên@tên-miền` | Có | `long.lh@tlu.edu.vn` (ca khác dùng `anna.m@tlu.edu.vn`) | Hợp lệ, đi tiếp |
| (1) Đúng dạng `tên@tên-miền` | X5-N1 | Sai định dạng (thiếu tên miền, nhiều `@`, hoặc thiếu dấu `.` sau `@`) | Không | `long.lh@`; `long@lh@tlu.edu.vn`; `long.lh@tlu` | "Email không hợp lệ" |
| Bắt buộc (`Có`) | X5-N2 | Để trống | Không | *(trống)* | "Email không được để trống" |

*Giá trị biên:* không có (không có ràng buộc độ dài).

*Giải thích:* đặc tả nêu ba điều kiện định dạng (có tên miền sau `@`, **đúng một** `@`, sau `@` có ít nhất một `.`), nên X5-N1 lấy một giá trị vi phạm riêng từng điều kiện (đoán lỗi theo từng vế của ràng buộc).

*Bảng quyết định của biến X5:* Từ **3 vùng tương đương** (`X5-V1`, `X5-N1`, `X5-N2`) lập **2 điều kiện**:

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Có dữ liệu (không thuộc `X5-N2`) | F | T | T |
| **C2:** Đúng định dạng `tên@tên-miền` | – | F | T |
| **A1:** "Email không được để trống" | X | | |
| **A2:** "Email không hợp lệ" | | X | |
| **A3:** Email hợp lệ | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 2 + 1 + 1 = 4 = 2² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X5:* từ 3 vùng (1 hợp lệ, 2 không hợp lệ), **0 giá trị biên** và 3 luật → **5 giá trị kiểm thử** (R1 = 1 từ `X5-N2`; R2 = 3 từ `X5-N1`; R3 = 1 từ `X5-V1`).

**f) Xét biến X6 – SĐT liên hệ**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) chỉ gồm chữ số, `+ - ( )` và khoảng trắng | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Tách trống (`X6-N2`), ký tự lạ (`X6-N1`) và ký tự hợp lệ (`X6-V1`, phủ cả định dạng quốc tế có `+` và khoảng trắng). |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1) Ký tự cho phép | X6-V1 | Chỉ gồm chữ số, `+ - ( )` và khoảng trắng | Có | `0987650001`; `+84 912 345 678` | Hợp lệ, đi tiếp |
| (1) Ký tự cho phép | X6-N1 | Có chữ cái hoặc ký tự khác | Không | `09876abc01` | "Số điện thoại không hợp lệ (chỉ được nhập số)" |
| Bắt buộc (`Có`) | X6-N2 | Để trống | Không | *(trống)* | "SĐT liên hệ không được để trống" |

*Giá trị biên:* không có.

*Bảng quyết định của biến X6:* Từ **3 vùng tương đương** (`X6-V1`, `X6-N1`, `X6-N2`) lập **2 điều kiện**:

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Có dữ liệu (không thuộc `X6-N2`) | F | T | T |
| **C2:** Chỉ gồm chữ số, `+ - ( )` và khoảng trắng | – | F | T |
| **A1:** "SĐT liên hệ không được để trống" | X | | |
| **A2:** "Số điện thoại không hợp lệ (chỉ được nhập số)" | | X | |
| **A3:** SĐT hợp lệ | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 2 + 1 + 1 = 4 = 2² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X6:* từ 3 vùng (1 hợp lệ, 2 không hợp lệ), **0 giá trị biên** và 3 luật → **4 giá trị kiểm thử** (R1 = 1 từ `X6-N2`; R2 = 1 từ `X6-N1`; R3 = 2 từ `X6-V1`: `0987650001`, `+84 912 345 678`).

**g) Xét biến X7 – Các thông tin bắt buộc khác**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) đủ thông tin ở cả 9 mục | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Gộp 9 mục cùng quy tắc bắt buộc; tách 3 đại diện thiếu khác kiểu trong `X7-N1` (tệp ảnh, tệp bằng cấp, bảng gia đình). |
| (2)–(3) Định dạng tệp ảnh (`.jpg`/`.png`) và bằng cấp (`.pdf`) | **Phân vùng tương đương** | Tách các lớp sai loại tệp (`X7-N2`, `X7-N3`) và chấp nhận cả hai đuôi ảnh hợp lệ trong `X7-V1`. |

*Phân vùng tương đương:* các mục Quê quán, Địa chỉ, Gia đình, Ngân hàng, Đảng/Đoàn, Ảnh chân dung, Trình độ, Bằng cấp, Lương & Phụ cấp đều phải có dữ liệu; ảnh chân dung là `.jpg` / `.png`; bản bằng cấp là `.pdf`. Các trường này cùng một loại ràng buộc ("có dữ liệu") nên gộp thành một biến, mỗi vùng chọn một trường đại diện:

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1)–(3) | X7-V1 | Đủ mọi trường, ảnh `.jpg` / `.png`, bằng cấp `.pdf` | Có | Quê quán `Nam Định`; Địa chỉ `175 Tây Sơn`; Gia đình `Cha: Lê Văn Hùng`; Ngân hàng `Vietcombank`; Đảng/Đoàn `26/03/2001`; Ảnh `chan_dung.jpg` / `.png`; Bằng `bang_ths.pdf`; Lương `2,34` | Hợp lệ, đi tiếp |
| Bắt buộc, (1) | X7-N1 | Thiếu ít nhất một trường bắt buộc | Không | Thiếu ảnh chân dung; thiếu PDF bằng cấp; Gia đình 0 dòng | "<Tên trường> không được để trống" |
| (2) Ảnh `.jpg`/`.png` | X7-N2 | Đủ mọi trường nhưng ảnh chân dung không phải `.jpg` / `.png` | Không | `chan_dung.pdf` | "Ảnh chân dung phải là tệp .jpg hoặc .png" |
| (3) Bằng cấp `.pdf` | X7-N3 | Đủ mọi trường, ảnh đúng loại nhưng bản bằng cấp không phải `.pdf` | Không | `bang_ths.docx` | "Bằng cấp phải là tệp PDF" |

*Giải thích:* X7 gộp 9 mục nên vùng X7-N1 lấy 3 đại diện thuộc 3 kiểu thiếu khác nhau – tệp ảnh, tệp đính kèm của bằng cấp, bảng nhiều dòng rỗng (Gia đình, giả định ít nhất 1 dòng) – thay vì chỉ một trường; các trường văn bản đơn (Quê quán, Địa chỉ…) cùng kiểu với Họ tên trống đã có ở X1. X7-V1 lấy cả `.jpg` và `.png` vì đặc tả cho phép hai đuôi, mỗi đuôi phải được chấp nhận.

*Giá trị biên:* không có.

*Bảng quyết định của biến X7:* Từ **4 vùng tương đương** (`X7-V1`, `X7-N1..N3`) lập **3 điều kiện**:

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| **C1:** Đủ trường bắt buộc ở các mục | F | T | T | T |
| **C2:** Ảnh chân dung là `.jpg` hoặc `.png` | – | F | T | T |
| **C3:** Bản bằng cấp là `.pdf` | – | – | F | T |
| **A1:** "<Tên trường> không được để trống" | X | | | |
| **A2:** "Ảnh chân dung phải là tệp .jpg hoặc .png" | | X | | |
| **A3:** "Bằng cấp phải là tệp PDF" | | | X | |
| **A4:** Hợp lệ | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 4 + 2 + 1 + 1 = 8 = 2³ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X7:* từ 4 vùng (1 hợp lệ, 3 không hợp lệ), **0 giá trị biên** và 4 luật → **7 giá trị kiểm thử** (R1 = 3 từ `X7-N1`; R2 = 1 từ `X7-N2`; R3 = 1 từ `X7-N3`; R4 = 2 từ `X7-V1`: `chan_dung.jpg`, `chan_dung.png`).

**h) Xét biến X8 – Quá trình công tác**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`), (1)–(2) có dòng, đủ Nơi công tác, Từ ngày/Đến ngày có thật | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Tách không có dòng (`X8-N2`), có dòng nhưng thiếu Nơi công tác (`X8-N3`) và lỗi ngày ở cả hai ô (`X8-N1`). |
| (3) `Đến ngày > Từ ngày` | **Phân tích giá trị biên** (một phía dưới, khoảng mở) | Miền ngày có thứ tự, bước 1 ngày (`min-` bằng Từ ngày, `min` sau 1 ngày, `min+` sau 2 ngày, `nom`). |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1)–(2) Đủ dòng, hai ngày có thật | X8-V1 | Có Nơi công tác, hai ngày có thật | Có | `Trường ĐH Bách khoa Hà Nội`, từ `01/09/2008` | Hợp lệ (xét tiếp biên `Đến ngày > Từ ngày`) |
| (2) Ngày có thật, đúng định dạng | X8-N1 | Có Nơi công tác nhưng có ngày không có thật hoặc sai định dạng | Không | Đến ngày `31/09/2008`; Từ ngày `30/02/2008`; sai định dạng `2008-09-01` | "Ngày không hợp lệ" |
| Bắt buộc, (1) | X8-N2 | Để trống (không có dòng quá trình công tác) | Không | *(trống)* | "Quá trình công tác không được để trống" |
| (1) Đủ Nơi công tác | X8-N3 | Có dòng, có hai ngày nhưng thiếu Nơi công tác | Không | Nơi công tác *(trống)*, `01/09/2008` – `01/09/2012` | "Quá trình công tác không được để trống" |

*Giải thích:* X8-N1 lấy ba giá trị vì lỗi ngày có thể nằm ở **Từ ngày** hoặc **Đến ngày**, và hỏng theo hai kiểu (không có trên lịch / sai định dạng); X8-N3 tách khỏi X8-N2 vì "có dòng nhưng thiếu một ô" là trường hợp khác với "không có dòng nào", dễ bị bỏ sót khi chỉ kiểm tra số dòng.

*Giá trị biên* của Đến ngày, chỉ có nghĩa với dữ liệu thuộc X8-V1. Ràng buộc `Đến ngày > Từ ngày` là khoảng **mở** một phía (dấu `>`), bước 1 ngày; với Từ ngày `01/09/2008`: `min` = `02/09/2008`, `min-` = `01/09/2008` (bằng Từ ngày), `min+` = `03/09/2008`. Đặc tả không giới hạn Đến ngày muộn nhất nên không có `max-`, `max`, `max+`; `nom` chọn một giá trị điển hình trong miền: `01/09/2012`.

*Giả định về cận trên:* đặc tả không yêu cầu `Đến ngày ≤ hôm nay` (hay ≤ ngày về trường), nên nhóm **không** đặt cận trên và không lập ca `max`, `max+` – đúng lưu ý của bài giảng: chỉ lấy biên ở phía có ràng buộc. Nếu bổ sung ràng buộc này thì thêm `max` = hôm nay, `max-` = hôm nay − 1, `max+` = hôm nay + 1 (giá trị biên ngày tính theo ngày chạy thực tế; ví dụ hôm nay `30/11/2026`: `29/11/2026`, `30/11/2026`, `01/12/2026`).

| min- | min | min+ | nom |
| :---: | :---: | :---: | :---: |
| `01/09/2008` | `02/09/2008` | `03/09/2008` | `01/09/2012` |

*Bảng quyết định của biến X8:* Từ **4 vùng tương đương** (`X8-V1`, `X8-N1..N3`) và **4 giá trị biên** (`min-, min, min+, nom`) lập **3 điều kiện**:

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| **C1:** Có dữ liệu (có dòng và đủ Nơi công tác) | F | T | T | T |
| **C2:** Hai ngày có thật, đúng định dạng | – | F | T | T |
| **C3:** `Đến ngày > Từ ngày` | – | – | F | T |
| **A1:** "Quá trình công tác không được để trống" | X | | | |
| **A2:** "Ngày không hợp lệ" | | X | | |
| **A3:** "Ngày kết thúc phải sau ngày bắt đầu" | | | X | |
| **A4:** Hợp lệ | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 4 + 2 + 1 + 1 = 8 = 2³ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X8:* từ 4 vùng (1 hợp lệ, 3 không hợp lệ), **4 giá trị biên** `min-, min, min+, nom` (không có `max-, max, max+`) và 4 luật → **9 giá trị kiểm thử** (R1 = 2 từ `X8-N2, X8-N3`; R2 = 3 từ `X8-N1`; R3 = 1 là `min- = 01/09/2008`; R4 = 3 là `min = 02/09/2008`, `min+ = 03/09/2008`, `nom = 01/09/2012`).

**i) Xét biến X9 – Chứng chỉ**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`), (1)–(2), (4) có dòng, đủ Tên, Nơi cấp, 2 ngày có thật, tệp `.pdf` | **Phân vùng tương đương** | Tách `X9-N2` (0 dòng), `X9-N3` (thiếu Tên/Nơi cấp), `X9-N1` (ngày lỗi ở cả hai ô) và `X9-N4` (tệp sai loại). |
| (3) `Ngày hết hạn ≥ Ngày cấp` | **Phân tích giá trị biên** (một phía dưới, khoảng đóng) | Miền ngày có thứ tự, bước 1 ngày (`min-` trước 1 ngày, `min` bằng Ngày cấp, `min+` sau 1 ngày, `nom`). |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1)–(2), (4) Đủ thông tin, ngày, PDF | X9-V1 | Đủ thông tin, hai ngày có thật, tệp `.pdf` | Có | `Chứng chỉ tiếng Anh B2`, `British Council`, cấp `10/05/2024`, `cc_b2.pdf` | Hợp lệ (xét tiếp biên `Hết hạn ≥ Cấp`) |
| (2) Hai ngày có thật, đúng định dạng | X9-N1 | Đủ thông tin nhưng có ngày không có thật hoặc sai định dạng | Không | Hết hạn `31/04/2026`; Ngày cấp `31/04/2024`; sai định dạng `2024-05-10` | "Ngày không hợp lệ" |
| Bắt buộc, (1) | X9-N2 | Để trống (không có dòng chứng chỉ) | Không | *(trống)* | "Thông tin chứng chỉ không được để trống" |
| (1) Đủ Tên, Nơi cấp | X9-N3 | Có dòng nhưng thiếu Tên hoặc Nơi cấp | Không | Tên *(trống)*; Nơi cấp *(trống)* | "Thông tin chứng chỉ không được để trống" |
| (4) Bản chứng chỉ `.pdf` | X9-N4 | Đủ thông tin, ngày hợp lệ nhưng bản chứng chỉ không phải `.pdf` | Không | `cc_b2.docx` | "Chứng chỉ phải là tệp PDF" |

*Giải thích:* như X8, X9-N1 lấy giá trị lỗi ở **cả hai** ngày và cả kiểu sai định dạng; X9-N3 lấy riêng Tên và Nơi cấp vì là hai ô bắt buộc độc lập; X9-N4 bổ sung vì đặc tả yêu cầu "Bản PDF" nhưng bản cũ chưa có vùng tệp sai loại.

*Giá trị biên* của Ngày hết hạn (khoảng **đóng** một phía, dấu `≥`, bước 1 ngày); với Ngày cấp `10/05/2024`: `min` = `10/05/2024` (bằng Ngày cấp), `min-` = `09/05/2024`, `min+` = `11/05/2024`; không có cận trên nên không có `max-`, `max`, `max+`; `nom` = `10/05/2026`.

| min- | min | min+ | nom |
| :---: | :---: | :---: | :---: |
| `09/05/2024` | `10/05/2024` | `11/05/2024` | `10/05/2026` |

*Bảng quyết định của biến X9:* Từ **5 vùng tương đương** (`X9-V1`, `X9-N1..N4`) và **4 giá trị biên** (`min-, min, min+, nom`) lập **4 điều kiện**:

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **C1:** Có dữ liệu (có dòng, đủ Tên, Nơi cấp) | F | T | T | T | T |
| **C2:** Hai ngày có thật, đúng định dạng | – | F | T | T | T |
| **C3:** `Ngày hết hạn ≥ Ngày cấp` | – | – | F | T | T |
| **C4:** Bản chứng chỉ là tệp `.pdf` | – | – | – | F | T |
| **A1:** "Thông tin chứng chỉ không được để trống" | X | | | | |
| **A2:** "Ngày không hợp lệ" | | X | | | |
| **A3:** "Ngày hết hạn không được trước ngày cấp" | | | X | | |
| **A4:** "Chứng chỉ phải là tệp PDF" | | | | X | |
| **A5:** Hợp lệ | | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X9:* từ 5 vùng (1 hợp lệ, 4 không hợp lệ), **4 giá trị biên** `min-, min, min+, nom` (không có `max-, max, max+`) và 5 luật → **11 giá trị kiểm thử** (R1 = 3 từ `X9-N2` và `X9-N3` thiếu Tên/Nơi cấp; R2 = 3 từ `X9-N1`; R3 = 1 là `min- = 09/05/2024`; R4 = 1 từ `X9-N4`; R5 = 3 là `min = 10/05/2024`, `min+ = 11/05/2024`, `nom = 10/05/2026`).

**j) Xét biến X10 – Người nước ngoài và 7 trường mở rộng**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| (1)–(3) Không tích thì bỏ qua 7 trường; tích Có thì bắt buộc 7 trường, 3 ngày hết hạn có thật, GPLĐ `.pdf` | **Phân vùng tương đương** + **Bảng quyết định** *(không áp dụng giá trị biên)* | Cờ chọn làm ẩn/hiện và bật/tắt kiểm tra 7 trường (`X10-V1`, `X10-V2`, `X10-N1..N3`); kiểm tra thêm chuyển đổi tích rồi bỏ tích (`RB3`). |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1) Không tích bỏ qua | X10-V1 | Không tích "Người nước ngoài" | Có | *(không tích)* | Hợp lệ, không kiểm tra 7 trường |
| (2)–(3) Đủ 7 trường, ngày, PDF | X10-V2 | Tích Có, đủ 7 trường, ngày có thật, tệp `.pdf` | Có | Visa `VN2026777`, Hộ chiếu `C7654321`, GPLĐ `LD-2026-101`, `30/06/2028`, `gpld_anna.pdf` | Hợp lệ, lưu đủ 7 trường mở rộng |
| (2) Đủ 7 trường mở rộng | X10-N1 | Tích Có, thiếu ít nhất một trường mở rộng | Không | Số Visa *(trống)* | "Số Visa không được để trống" |
| (2) Ba ngày hết hạn có thật | X10-N2 | Tích Có, đủ 7 trường nhưng có ngày hết hạn không có thật hoặc sai định dạng | Không | Hết hạn Visa `31/06/2028`; sai định dạng `2028/06/30` | "Ngày không hợp lệ" |
| (3) PDF GPLĐ là `.pdf` | X10-N3 | Tích Có, đủ 7 trường, ngày có thật nhưng PDF GPLĐ không phải `.pdf` | Không | `gpld_anna.docx` | "Giấy phép lao động phải là tệp PDF" |

*Giá trị biên:* không có – đặc tả không so sánh các ngày hết hạn với ngày nào.

*Bảng quyết định của biến X10:* Từ **5 vùng tương đương** (`X10-V1, V2`, `X10-N1..N3`) lập **4 điều kiện**:

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **C1:** Tích "Người nước ngoài" | F | T | T | T | T |
| **C2:** Đủ 7 trường mở rộng | – | F | T | T | T |
| **C3:** Ba ngày hết hạn có thật, đúng định dạng | – | – | F | T | T |
| **C4:** PDF GPLĐ đúng loại `.pdf` | – | – | – | F | T |
| **A1:** Hợp lệ (không kiểm tra trường mở rộng) | X | | | | |
| **A2:** "Số Visa không được để trống" | | X | | | |
| **A3:** "Ngày không hợp lệ" | | | X | | |
| **A4:** "Giấy phép lao động phải là tệp PDF" | | | | X | |
| **A5:** Hợp lệ (lưu đủ 7 trường mở rộng) | | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Giải thích:* X10-N2 thêm giá trị sai định dạng vì đặc tả yêu cầu ngày `dd/mm/yyyy` cho cả ba ngày hết hạn (giống X2, X8, X9). Ngoài ra RB3 sinh một ca chuyển đổi: tích "Người nước ngoài", nhập sai rồi **bỏ tích** – khi lưu, cờ ở trạng thái không tích nên rơi vào R1 (X10-V1), 7 trường ẩn không được kiểm tra; ca này đặt ở luật R13 của bảng toàn chức năng.

*Kết luận biến X10:* Chốt: **5 vùng** (2 hợp lệ, 3 không hợp lệ); **0 giá trị biên**; 5 luật → **6 giá trị kiểm thử** (4 không hợp lệ, 2 hợp lệ).

**k) Xét biến X11 – Đơn vị công tác**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| (1) Không bắt buộc; chọn đơn vị đang hoạt động trên cây | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Danh sách chọn rời rạc chỉ gồm đơn vị có thật: bỏ trống (`X11-V1`) hoặc chọn đơn vị (`X11-V2`). |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1) Không bắt buộc | X11-V1 | Không chọn đơn vị (hồ sơ chưa gắn đơn vị) | Có | *(trống)* | Hợp lệ, hồ sơ chưa gắn đơn vị |
| (1) Đơn vị đang hoạt động | X11-V2 | Chọn một đơn vị hoạt động từ danh sách | Có | `Khoa CNTT` | Hợp lệ, gắn hồ sơ vào Khoa CNTT |

*Giá trị biên:* không có. Trường hợp "đơn vị không tồn tại" không tạo được từ giao diện vì danh sách chỉ chứa đơn vị có thật.

*Kết luận biến X11:* Chốt: **2 vùng** (2 hợp lệ, 0 không hợp lệ); **0 giá trị biên** → **2 giá trị kiểm thử** (đều hợp lệ).

**l) Xét biến X12 – File Excel (luồng A1)**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| (1)–(3) Tệp `.xlsx`, đúng cấu trúc cột, ≥ 1 dòng dữ liệu, mọi dòng hợp lệ và không trùng CCCD | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** *(không áp dụng giá trị biên)* | Tách các lỗi tệp (`X12-N1`, `N2`), ranh giới 0 dòng (`X12-N4`), dòng lỗi (`X12-N3`), trùng CCCD với CSDL (`X12-N5`) và trùng CCCD giữa các dòng trong tệp (`X12-N6`). |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1)–(3) Hợp lệ toàn bộ tệp | X12-V1 | `.xlsx` đúng cấu trúc, mọi dòng hợp lệ | Có | `ds_3_nhansu.xlsx` (3 dòng, CCCD `001086012301` → `03`) | Tạo 3 hồ sơ mới, báo thành công |
| (1) Tệp `.xlsx` | X12-N1 | Không phải tệp `.xlsx` | Không | `ds_nhansu.csv` | "Định dạng file không hợp lệ" |
| (1) Đúng cấu trúc cột | X12-N2 | `.xlsx` nhưng thiếu / sai tên cột | Không | `ds_sai_cot.xlsx` (thiếu cột "Số CCCD") | "File không đúng cấu trúc cột của file mẫu" |
| (3) Dòng thỏa X1–X10 | X12-N3 | `.xlsx` đúng cấu trúc, có dòng dữ liệu lỗi | Không | `ds_5_thieu.xlsx` (dòng 3 trống Email, dòng 5 `31/02/1990`) | Liệt kê từng dòng/cột lỗi, không tạo hồ sơ nào |
| (2) ≥ 1 dòng dữ liệu | X12-N4 | `.xlsx` đúng cấu trúc nhưng 0 dòng dữ liệu | Không | `ds_rong.xlsx` (chỉ có dòng tiêu đề) | "File không có dữ liệu" |
| (3) CCCD chưa có CSDL | X12-N5 | `.xlsx` đúng cấu trúc, có dòng dùng CCCD đã có trong CSDL | Không | `ds_trung_csdl.xlsx` (dòng 2 CCCD `034088034567`) | "Dòng 2: Số CCCD/CMND đã tồn tại", không tạo hồ sơ nào |
| (3) Không trùng CCCD trong tệp | X12-N6 | `.xlsx` đúng cấu trúc, hai dòng trùng CCCD trong cùng tệp | Không | `ds_trung_tep.xlsx` (dòng 2 và 3 cùng `001086012310`) | "Dòng 3: Số CCCD/CMND bị trùng với dòng 2", không tạo hồ sơ nào |

*Giải thích:* X12-N5, X12-N6 tách khỏi X12-N3 vì lỗi CCCD trùng không nhìn thấy được khi xét riêng từng dòng (mỗi dòng đều đúng định dạng) mà phải đối chiếu với CSDL hoặc với các dòng khác – đúng ràng buộc RB4 của biểu mẫu áp dụng cho nhiều hồ sơ cùng lúc. X12-N4 là biên "0 dòng" của số dòng dữ liệu (tệp 1 dòng hợp lệ đã nằm trong X12-V1 với k = 3 ≥ 1), dễ bị cài đặt thành "thành công, tạo 0 hồ sơ".

*Giá trị biên:* không có ràng buộc độ dài; số dòng dữ liệu chỉ có ranh giới 0 / ≥ 1, đã thể hiện bằng X12-N4 và X12-V1.

*Bảng quyết định của biến X12:* Từ **7 vùng tương đương** (`X12-V1`, `X12-N1..N6`) lập **4 điều kiện**:

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **C1:** Tệp đúng định dạng `.xlsx` | F | T | T | T | T |
| **C2:** Đúng cấu trúc cột file mẫu | – | F | T | T | T |
| **C3:** Có ít nhất 1 dòng dữ liệu | – | – | F | T | T |
| **C4:** Mọi dòng hợp lệ (kể cả không trùng CCCD) | – | – | – | F | T |
| **A1:** "Định dạng file không hợp lệ" | X | | | | |
| **A2:** "File không đúng cấu trúc cột của file mẫu" | | X | | | |
| **A3:** "File không có dữ liệu" | | | X | | |
| **A4:** Liệt kê từng dòng / cột lỗi, không tạo hồ sơ | | | | X | |
| **A5:** Tạo k hồ sơ, báo thành công | | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X12:* từ 7 vùng (1 hợp lệ, 6 không hợp lệ), **0 giá trị biên** và 5 luật → **7 giá trị kiểm thử** (R1 = 1 từ `X12-N1`; R2 = 1 từ `X12-N2`; R3 = 1 từ `X12-N4`; R4 = 3 từ `X12-N3, X12-N5, X12-N6`; R5 = 1 từ `X12-V1`).

**m) Sơ đồ chuyển trạng thái**

Không áp dụng sơ đồ chuyển trạng thái riêng cho UC 1.31: chức năng chỉ tạo hồ sơ ở **trạng thái ban đầu** "Đang chờ xét" / "Chưa hợp đồng" (`RB5`) – chính là trạng thái **S1** trong bảng chuyển trạng thái của nhân sự ở UC 1.33 (mục f). Trạng thái ban đầu này được kiểm tra ở `TC_UC1.31_28`, `TC_UC1.31_33`, `TC_UC1.31_37`.

**n) Bảng quyết định cho toàn bộ chức năng**

*Luồng chính (biểu mẫu).* Tổng hợp kết quả phân tích ở mục a–k cùng quy tắc liên trường `RB1–RB4` để lập **12 điều kiện** ($2^{12}$). Các điều kiện `C8–C11` kiểm tra cả các nhóm trường có quan hệ với nhau, không chỉ tính hợp lệ của từng ô nhập riêng lẻ:

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 | R11 | R12 | R13 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **C1:** Nhấn "Lưu" (không nhấn "Hủy") | F | T | T | T | T | T | T | T | T | T | T | T | T |
| **C2:** Họ tên hợp lệ (`X1`) | – | F | T | T | T | T | T | T | T | T | T | T | T |
| **C3:** Ngày sinh hợp lệ (`X2`) | – | – | F | T | T | T | T | T | T | T | T | T | T |
| **C4:** Đã chọn giới tính (`X3`) | – | – | – | F | T | T | T | T | T | T | T | T | T |
| **C5:** CCCD đúng ký tự & 12 số (`X4`) | – | – | – | – | F | T | T | T | T | T | T | T | T |
| **C6:** Email hợp lệ (`X5`) | – | – | – | – | – | F | T | T | T | T | T | T | T |
| **C7:** SĐT hợp lệ (`X6`) | – | – | – | – | – | – | F | T | T | T | T | T | T |
| **C8:** Thông tin bắt buộc khác hợp lệ (`X7`) | – | – | – | – | – | – | – | F | T | T | T | T | T |
| **C9:** Quá trình công tác hợp lệ (`X8`) | – | – | – | – | – | – | – | – | F | T | T | T | T |
| **C10:** Chứng chỉ hợp lệ (`X9`) | – | – | – | – | – | – | – | – | – | F | T | T | T |
| **C11:** Người nước ngoài hợp lệ (`X10`) | – | – | – | – | – | – | – | – | – | – | F | T | T |
| **C12:** CCCD chưa có trong CSDL (khác `X4-N3`) | – | – | – | – | – | – | – | – | – | – | – | F | T |
| **A1:** Quay lại danh sách, không lưu | X | | | | | | | | | | | | |
| **A2:** Báo lỗi Họ tên | | X | | | | | | | | | | | |
| **A3:** Báo lỗi Ngày sinh | | | X | | | | | | | | | | |
| **A4:** "Giới tính không được để trống" | | | | X | | | | | | | | | |
| **A5:** "Số CCCD/CMND không hợp lệ" | | | | | X | | | | | | | | |
| **A6:** Báo lỗi Email | | | | | | X | | | | | | | |
| **A7:** Báo lỗi SĐT | | | | | | | X | | | | | | |
| **A8:** Báo lỗi thông tin bắt buộc khác | | | | | | | | X | | | | | |
| **A9:** Báo lỗi quá trình công tác | | | | | | | | | X | | | | |
| **A10:** Báo lỗi chứng chỉ | | | | | | | | | | X | | | |
| **A11:** Báo lỗi trường mở rộng | | | | | | | | | | | X | | |
| **A12:** "Số CCCD/CMND đã tồn tại" | | | | | | | | | | | | X | |
| **A13:** Thêm hồ sơ thành công | | | | | | | | | | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 2048 + 1024 + 512 + 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 4096 = 2¹² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Phân bổ ca kiểm thử luồng chính từ 13 luật (kết hợp các giá trị ở mục a–k):* mỗi luật lỗi `Rk` nhận đúng số giá trị không hợp lệ của biến tương ứng, mỗi giá trị một ca, các trường khác giữ dữ liệu chuẩn; thêm 2 ca liên trường (`R1` thêm Hủy ở luồng A1; `R2` thêm 2 trường cùng sai theo `RB2`):
- **R1 (2 ca):** Nhấn "Hủy" ở biểu mẫu và ở luồng A1 (`RB1`). **R2 (4 ca):** `X1-N2` (2 giá trị), `X1-N1`, và 1 ca Họ tên + Email cùng sai (`RB2`).
- **R3 (3 ca):** `X2-N2`, `X2-N1` (2 giá trị). **R4 (1 ca):** `X3-N1`. **R5 (4 ca):** `X4-N2`, `X4-N1`, `min- = 11`, `max+ = 13`.
- **R6 (4 ca):** `X5-N2`, `X5-N1` (3 giá trị). **R7 (2 ca):** `X6-N2`, `X6-N1`. **R8 (5 ca):** `X7-N1` (3 giá trị), `X7-N2`, `X7-N3`.
- **R9 (6 ca):** `X8-N2`, `X8-N3`, `X8-N1` (3 giá trị), `min-`. **R10 (8 ca):** `X9-N2`, `X9-N3` (2 giá trị), `X9-N1` (3 giá trị), `min-`, `X9-N4`.
- **R11 (4 ca):** `X10-N1`, `X10-N2` (2 giá trị), `X10-N3`. **R12 (1 ca):** `X4-N3`.
- **R13 (8 ca – thành công):** mỗi lần chỉ cho **một** biến chạy qua giá trị biên, các biến còn lại giữ giá trị danh nghĩa:
  - 1 ca danh nghĩa: `X1` `Lê Hoàng Long`, `X2` `15/05/1985`, `X3` `Nam`, `X4` 12 chữ số (`min = nom = max`), `X5-V1`, `X6` `0987650001`, `X7-V1`, `X8` nom, `X9` nom, `X10-V1` (không tích), `X11` `Khoa CNTT`.
  - `X8` chạy qua `min, min+`: **2** ca; `X9` chạy qua `min, min+`: **2** ca (`X4` chỉ có một giá trị hợp lệ là 12, đã có ở ca danh nghĩa).
  - 1 ca phủ các giá trị hợp lệ còn lại: `X3` `Nữ`, `X6` `+84 912 345 678`, `X10-V2` (người nước ngoài đủ 7 trường), `X11-V1` (để trống đơn vị), kết hợp `Anna Müller`, `20/08/1990`, `276090012301`, `anna.m@tlu.edu.vn`.
  - 1 ca dùng ảnh chân dung `chan_dung.png` (`X7-V1` giá trị thứ hai).
  - 1 ca chuyển đổi theo `RB3`: tích "Người nước ngoài", để trống Số Visa rồi bỏ tích trước khi lưu → `X10` trở về `X10-V1`, phải lưu thành công.

*Luồng A1 (Excel).* Tổng hợp phân tích `X12` (mục l) và thứ tự `RB6` thành **4 điều kiện** ($2^4$; nhấn "Hủy" ở luồng A1 thuộc luật `R1` của luồng chính theo `RB1`):

| Điều kiện / Hành động | R14 | R15 | R16 | R17 | R18 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **C1:** Tệp đúng định dạng `.xlsx` | F | T | T | T | T |
| **C2:** Đúng cấu trúc cột file mẫu | – | F | T | T | T |
| **C3:** Có ít nhất 1 dòng dữ liệu | – | – | F | T | T |
| **C4:** Mọi dòng hợp lệ (không trùng CCCD) | – | – | – | F | T |
| **A1:** "Định dạng file không hợp lệ" | X | | | | |
| **A2:** "File không đúng cấu trúc cột của file mẫu" | | X | | | |
| **A3:** "File không có dữ liệu", không tạo hồ sơ | | | X | | |
| **A4:** Liệt kê dòng / cột lỗi, không tạo hồ sơ | | | | X | |
| **A5:** Tạo k hồ sơ, báo thành công | | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Phân bổ ca kiểm thử luồng A1 từ 5 luật:* **R14 (1 ca):** `X12-N1`; **R15 (1 ca):** `X12-N2`; **R16 (1 ca):** `X12-N4`; **R17 (3 ca):** `X12-N3`, `X12-N5`, `X12-N6`; **R18 (1 ca):** `X12-V1`.

*Ghi chú đánh số luật:* điều kiện C3 "có dòng dữ liệu" được chèn theo đúng thứ tự kiểm tra RB6 nên luật "có dòng lỗi" đổi từ R16 thành **R17** và luật "hợp lệ" từ R17 thành **R18**; mã ca kiểm thử giữ nguyên.

*Truy vết các ràng buộc liên trường đã có:* các giá trị ngày được xét như một cặp; hai ngày đều có thể hợp lệ riêng lẻ nhưng cặp ngày vẫn có thể vi phạm thứ tự. Cờ Người nước ngoài quyết định có áp dụng kiểm tra các trường mở rộng hay không.

| Ràng buộc liên trường | Từ phân vùng / giá trị biên đến luật | Ca kiểm thử tương ứng |
| :--- | :--- | :--- |
| Đến ngày công tác phải **sau** Từ ngày | X8: hai ngày bằng nhau → R9; sau 1 hoặc 2 ngày → R13 | `TC_UC1.31_20` (không đạt điều kiện); `TC_UC1.31_29`, `TC_UC1.31_30` (thỏa điều kiện) |
| Ngày hết hạn chứng chỉ không được **trước** Ngày cấp | X9: trước 1 ngày → R10; bằng hoặc sau 1 ngày → R13 | `TC_UC1.31_23` (không đạt điều kiện); `TC_UC1.31_31`, `TC_UC1.31_32` (thỏa điều kiện) |
| Cờ Người nước ngoài chi phối 7 trường mở rộng (RB3) | X10: có tích nhưng thiếu hoặc sai dữ liệu → R11; có tích và đủ dữ liệu, không tích, hoặc tích rồi bỏ tích → R13 | `TC_UC1.31_24`–`TC_UC1.31_26`, `TC_UC1.31_54` (có lỗi); `TC_UC1.31_33` (có tích, dữ liệu hợp lệ), `TC_UC1.31_28` (không tích), `TC_UC1.31_56` (tích, nhập sai, bỏ tích) |
| Chỉ báo lỗi trường sai đầu tiên, giữ dữ liệu (RB2, E1) | Hai trường X1, X5 cùng sai → R2 (luật của trường đứng trước) | `TC_UC1.31_40` |
| CCCD không trùng giữa các dòng Excel và với CSDL (RB4 áp dụng cho A1) | X12-N5, X12-N6 → R17 | `TC_UC1.31_58`, `TC_UC1.31_59` |

*Giới hạn đặc tả:* chưa có quy tắc liên trường giữa Ngày sinh và thông tin Đảng/Đoàn. Không dùng ví dụ tuổi Đảng làm tiêu chí Đạt/Không đạt cho UC này khi yêu cầu và đầu ra mong đợi chưa được xác nhận.

*Kết luận:* luồng chính có 13 luật, suy ra **2 + 4 + 3 + 1 + 4 + 4 + 2 + 5 + 6 + 8 + 4 + 1 + 8 = 52 ca**; luồng A1 có 5 luật, suy ra **1 + 1 + 1 + 3 + 1 = 7 ca**. Tổng **59 ca kiểm thử** (50 ca không hợp lệ / hủy, 9 ca thành công). 22 ca bổ sung được nối tiếp mã `TC_UC1.31_38`–`TC_UC1.31_59`, không đánh lại mã các ca cũ.

**o) Bảng ca kiểm thử của chức năng**

*Nguồn xây dựng ca kiểm thử:* **59 ca kiểm thử** dưới đây được suy ra từ **13 luật luồng chính (`R1–R13`: 52 ca)** và **5 luật luồng Excel (`R14–R18`: 7 ca)** của Bảng quyết định toàn chức năng (mục n): tách riêng từng vùng/biên không hợp lệ đơn lẻ của `X1–X12` để tránh che lỗi, kết hợp 1 ca kiểm tra thứ tự `RB2`, 1 ca chuyển đổi `RB3`, các biên thành công của `X8, X9` và các giá trị hợp lệ còn lại của `X1–X11`.

*Dữ liệu chung:* "dữ liệu chuẩn" = X1 `Lê Hoàng Long`, X2 `15/05/1985`, X3 `Nam`, X4 `001085012399`, X5 `long.lh@tlu.edu.vn`, X6 `0987650001`, X7 như X7-V1, X8 `Trường ĐH Bách khoa Hà Nội` từ `01/09/2008` đến `01/09/2012`, X9 `Chứng chỉ tiếng Anh B2` cấp `10/05/2024` hết hạn `10/05/2026`, X10 không tích, X11 `Khoa CNTT`. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với dữ liệu chuẩn; ngoại lệ có chủ đích là `TC_UC1.31_40` (cố ý cho hai trường cùng sai để kiểm tra RB2). Các ca thành công `TC_UC1.31_29`–`32`, `55`, `56` đổi thêm CCCD sang một số khác **cùng vùng X4-V1** (12 chữ số, chưa có trong CSDL): CCCD phải duy nhất, nên nếu các ca thành công chạy liên tiếp mà không khôi phục CSDL thì ca sau không bị chặn bởi "Số CCCD/CMND đã tồn tại"; giá trị này không đổi luật đang kiểm tra (khi có khôi phục CSDL, mã sinh vẫn là `CB2026015`). Bước chung "như TC_UC1.31_02": 1. Tại danh sách nhân sự nhấn "Thêm mới". 2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu. 3. Nhấn "Lưu".

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.31_01** | Hủy khi đang nhập | R1 | 1. Nhấn "Thêm mới".<br>2. Nhập dữ liệu chuẩn.<br>3. Nhấn "Hủy". | Dữ liệu chuẩn | Quay lại danh sách nhân sự; không có hồ sơ CCCD `001085012399`. |
| **TC_UC1.31_02** | Họ tên để trống | R2 – X1-N2 (trống) | 1. Tại danh sách nhân sự nhấn "Thêm mới".<br>2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Lưu". | Họ tên: *(trống)* | Báo "Họ tên không được để trống"; đánh dấu mục Thông tin chung; không tạo hồ sơ. |
| **TC_UC1.31_03** | Họ tên có chữ số | R2 – X1-N1 | Như TC_UC1.31_02. | Họ tên: `Lê Hoàng Long 2` | Báo "Họ tên chỉ được chứa chữ cái và khoảng trắng"; không tạo hồ sơ. |
| **TC_UC1.31_04** | Ngày sinh để trống | R3 – X2-N2 | Như TC_UC1.31_02. | Ngày sinh: *(trống)* | Báo "Ngày sinh không được để trống"; không tạo hồ sơ. |
| **TC_UC1.31_05** | Ngày sinh không có thật | R3 – X2-N1 (31/02/1985) | Như TC_UC1.31_02. | Ngày sinh: `31/02/1985` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_06** | Chưa chọn giới tính | R4 – X3-N1 | Như TC_UC1.31_02. | Giới tính: *(chưa chọn)* | Báo "Giới tính không được để trống"; không tạo hồ sơ. |
| **TC_UC1.31_07** | CCCD để trống | R5 – X4-N2 | Như TC_UC1.31_02. | CCCD: *(trống)* | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_08** | CCCD có chữ cái | R5 – X4-N1 | Như TC_UC1.31_02. | CCCD: `00108501239A` (12 ký tự) | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_09** | CCCD 11 chữ số (min-) | R5 – X4 min- | Như TC_UC1.31_02. | CCCD: `00108501239` | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_10** | CCCD 13 chữ số (max+) | R5 – X4 max+ | Như TC_UC1.31_02. | CCCD: `0010850123990` | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_11** | Email để trống | R6 – X5-N2 | Như TC_UC1.31_02. | Email: *(trống)* | Báo "Email không được để trống"; không tạo hồ sơ. |
| **TC_UC1.31_12** | Email sai định dạng | R6 – X5-N1 (long.lh@) | Như TC_UC1.31_02. | Email: `long.lh@` | Báo "Email không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_13** | SĐT để trống | R7 – X6-N2 | Như TC_UC1.31_02. | SĐT: *(trống)* | Báo "SĐT liên hệ không được để trống"; không tạo hồ sơ. |
| **TC_UC1.31_14** | SĐT có chữ cái | R7 – X6-N1 | Như TC_UC1.31_02. | SĐT: `09876abc01` | Báo "Số điện thoại không hợp lệ (chỉ được nhập số)"; không tạo hồ sơ. |
| **TC_UC1.31_15** | Thiếu ảnh chân dung | R8 – X7-N1 (ảnh) | Như TC_UC1.31_02. | Ảnh chân dung: *(không tải)* | Báo "Ảnh chân dung không được để trống"; đánh dấu mục Ảnh chân dung; không tạo hồ sơ. |
| **TC_UC1.31_16** | Ảnh chân dung sai loại tệp | R8 – X7-N2 | Như TC_UC1.31_02. | Ảnh chân dung: `chan_dung.pdf` | Báo "Ảnh chân dung phải là tệp .jpg hoặc .png"; không tạo hồ sơ. |
| **TC_UC1.31_17** | Bằng cấp không phải tệp PDF | R8 – X7-N3 | Như TC_UC1.31_02. | Bản bằng cấp: `bang_ths.docx` | Báo "Bằng cấp phải là tệp PDF"; đánh dấu mục Bằng cấp; không tạo hồ sơ. |
| **TC_UC1.31_18** | Không có quá trình công tác | R9 – X8-N2 | Như TC_UC1.31_02. | Quá trình công tác: *(trống)* | Báo "Quá trình công tác không được để trống"; đánh dấu mục Quá trình công tác; không tạo hồ sơ. |
| **TC_UC1.31_19** | Ngày công tác không có thật | R9 – X8-N1 (Đến ngày) | Như TC_UC1.31_02. | Công tác từ `01/09/2008` đến `31/09/2008` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_20** | Đến ngày bằng Từ ngày (min-) | R9 – X8 min- | Như TC_UC1.31_02. | Công tác từ `01/09/2008` đến `01/09/2008` | Báo "Ngày kết thúc phải sau ngày bắt đầu"; không tạo hồ sơ. |
| **TC_UC1.31_21** | Không có chứng chỉ | R10 – X9-N2 | Như TC_UC1.31_02. | Chứng chỉ: *(trống)* | Báo "Thông tin chứng chỉ không được để trống"; đánh dấu mục Chứng chỉ; không tạo hồ sơ. |
| **TC_UC1.31_22** | Ngày hết hạn chứng chỉ không có thật | R10 – X9-N1 (hết hạn) | Như TC_UC1.31_02. | Chứng chỉ cấp `10/05/2024`, hết hạn `31/04/2026` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_23** | Ngày hết hạn trước Ngày cấp 1 ngày (min-) | R10 – X9 min- | Như TC_UC1.31_02. | Chứng chỉ cấp `10/05/2024`, hết hạn `09/05/2024` | Báo "Ngày hết hạn không được trước ngày cấp"; không tạo hồ sơ. |
| **TC_UC1.31_24** | Người nước ngoài thiếu Số Visa | R11 – X10-N1 | 1–2. Như TC_UC1.31_02.<br>3. Tích "Người nước ngoài", nhập 7 trường mở rộng như X10-V2, thay trường như cột Dữ liệu.<br>4. Nhấn "Lưu". | Số Visa: *(trống)* | Sau khi tích, hiện thêm 7 trường mở rộng; báo "Số Visa không được để trống"; đánh dấu mục Người nước ngoài; không tạo hồ sơ. |
| **TC_UC1.31_25** | Người nước ngoài – ngày hết hạn Visa không có thật | R11 – X10-N2 (31/06/2028) | Như TC_UC1.31_24. | Ngày hết hạn Visa: `31/06/2028` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_26** | Người nước ngoài – GPLĐ không phải PDF | R11 – X10-N3 | Như TC_UC1.31_24. | PDF GPLĐ: `gpld_anna.docx` | Báo "Giấy phép lao động phải là tệp PDF"; không tạo hồ sơ. |
| **TC_UC1.31_27** | CCCD đã tồn tại | R12 – X4-N3 | Như TC_UC1.31_02. | CCCD: `034088034567` (của CB2025103) | Báo "Số CCCD/CMND đã tồn tại"; không tạo hồ sơ. |
| **TC_UC1.31_28** | Thêm thành công – giá trị danh nghĩa | R13 – nom | Như TC_UC1.31_02. | Dữ liệu chuẩn (CCCD `001085012399` – 12 chữ số, công tác đến `01/09/2012`, chứng chỉ hết hạn `10/05/2026`, Đơn vị `Khoa CNTT`) | Báo "Thêm mới hồ sơ nhân sự thành công"; sinh mã `CB2026015`; Trạng thái hợp đồng "Chưa hợp đồng", Trạng thái làm việc "Đang chờ xét"; hồ sơ thuộc Khoa CNTT; lịch sử ghi nhận việc tạo hồ sơ. |
| **TC_UC1.31_29** | Đến ngày công tác sau Từ ngày 1 ngày (min) | R13 – X8 min | Như TC_UC1.31_02. | Công tác đến `02/09/2008`; CCCD `001085012400` | Như TC_UC1.31_28. |
| **TC_UC1.31_30** | Đến ngày công tác sau Từ ngày 2 ngày (min+) | R13 – X8 min+ | Như TC_UC1.31_02. | Công tác đến `03/09/2008`; CCCD `001085012401` | Như TC_UC1.31_28. |
| **TC_UC1.31_31** | Ngày hết hạn chứng chỉ bằng Ngày cấp (min) | R13 – X9 min | Như TC_UC1.31_02. | Chứng chỉ hết hạn `10/05/2024`; CCCD `001085012402` | Như TC_UC1.31_28. |
| **TC_UC1.31_32** | Ngày hết hạn chứng chỉ sau Ngày cấp 1 ngày (min+) | R13 – X9 min+ | Như TC_UC1.31_02. | Chứng chỉ hết hạn `11/05/2024`; CCCD `001085012403` | Như TC_UC1.31_28. |
| **TC_UC1.31_33** | Người nước ngoài đủ trường mở rộng, chưa chọn đơn vị | R13 – X3-V2, X6 `+…`, X10-V2, X11-V1 | Như TC_UC1.31_24, để trống Đơn vị công tác. | Họ tên `Anna Müller`, Ngày sinh `20/08/1990`, Giới tính `Nữ`, CCCD `276090012301`, Email `anna.m@tlu.edu.vn`, SĐT `+84 912 345 678`; Visa `VN2026777`, Hộ chiếu `C7654321`, GPLĐ `LD-2026-101` (cùng hết hạn `30/06/2028`), `gpld_anna.pdf`; Đơn vị: *(trống)* | Báo thành công; sinh mã `CB2026015`; "Chưa hợp đồng", "Đang chờ xét"; hồ sơ chưa gắn đơn vị; lưu đủ 7 trường mở rộng. |
| **TC_UC1.31_34** | Excel – tệp không phải .xlsx | R14 – X12-N1 | 1. Nhấn "Thêm mới từ Excel".<br>2. Tải tệp lên, nhấn "Lưu". | Tệp: `ds_nhansu.csv` | Báo "Định dạng file không hợp lệ"; không tạo hồ sơ nào. |
| **TC_UC1.31_35** | Excel – sai cấu trúc cột | R15 – X12-N2 | Như TC_UC1.31_34. | Tệp: `ds_sai_cot.xlsx` (thiếu cột "Số CCCD") | Báo "File không đúng cấu trúc cột của file mẫu"; không tạo hồ sơ nào. |
| **TC_UC1.31_36** | Excel – có dòng dữ liệu lỗi | R17 – X12-N3 | Như TC_UC1.31_34. | Tệp: `ds_5_thieu.xlsx` (5 dòng; dòng 3 trống Email, dòng 5 Ngày sinh `31/02/1990`) | Báo "Dòng 3: Email không được để trống", "Dòng 5: Ngày không hợp lệ"; không tạo hồ sơ nào (kể cả 3 dòng đúng); quay lại bước tải tệp. |
| **TC_UC1.31_37** | Excel – file mẫu hợp lệ | R18 – X12-V1 | 1. Nhấn "Thêm mới từ Excel", tải file mẫu.<br>2. Điền 3 dòng hợp lệ, tải lên, nhấn "Lưu". | Tệp: `ds_3_nhansu.xlsx` (CCCD `001086012301` → `001086012303`) | Màn hình có liên kết tải file mẫu; tạo 3 hồ sơ mã `CB2026015` → `CB2026017`, đều "Chưa hợp đồng", "Đang chờ xét"; báo thành công. |
| **TC_UC1.31_38** | Hủy ở luồng Excel | R1 – RB1 (A1) | 1. Nhấn "Thêm mới từ Excel".<br>2. Tải tệp lên.<br>3. Nhấn "Hủy". | Tệp: `ds_3_nhansu.xlsx` | Quay lại danh sách nhân sự; không tạo hồ sơ nào (không có CCCD `001086012301` → `001086012303`). |
| **TC_UC1.31_39** | Họ tên chỉ gồm khoảng trắng | R2 – X1-N2 (khoảng trắng) | Như TC_UC1.31_02. | Họ tên: `"   "` (3 dấu cách) | Báo "Họ tên không được để trống"; không tạo hồ sơ *(giả định: chỉ khoảng trắng coi như trống)*. |
| **TC_UC1.31_40** | Hai trường cùng sai – chỉ báo trường đầu tiên | R2 – RB2 | Như TC_UC1.31_02. | Họ tên: *(trống)*; Email: *(trống)* | Chỉ báo "Họ tên không được để trống", đánh dấu mục Thông tin chung; **không** báo lỗi Email; các trường khác vẫn giữ dữ liệu đã nhập (E1); không tạo hồ sơ. |
| **TC_UC1.31_41** | Ngày sinh sai định dạng | R3 – X2-N1 (1985-05-15) | Như TC_UC1.31_02. | Ngày sinh: `1985-05-15` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_42** | Email có hai dấu @ | R6 – X5-N1 (hai @) | Như TC_UC1.31_02. | Email: `long@lh@tlu.edu.vn` | Báo "Email không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_43** | Email không có dấu chấm sau @ | R6 – X5-N1 (thiếu .) | Như TC_UC1.31_02. | Email: `long.lh@tlu` | Báo "Email không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_44** | Thiếu bản PDF bằng cấp | R8 – X7-N1 (bằng cấp) | Như TC_UC1.31_02. | Bản PDF bằng cấp: *(không tải)* | Báo "Bản PDF bằng cấp không được để trống"; đánh dấu mục Bằng cấp; không tạo hồ sơ. |
| **TC_UC1.31_45** | Thông tin gia đình 0 dòng | R8 – X7-N1 (gia đình) | Như TC_UC1.31_02. | Thông tin gia đình: *(xóa hết, 0 dòng)* | Báo "Thông tin gia đình không được để trống"; đánh dấu mục Gia đình; không tạo hồ sơ. |
| **TC_UC1.31_46** | Quá trình công tác thiếu Nơi công tác | R9 – X8-N3 | Như TC_UC1.31_02. | Nơi công tác: *(trống)*; từ `01/09/2008` đến `01/09/2012` | Báo "Quá trình công tác không được để trống"; đánh dấu mục Quá trình công tác; không tạo hồ sơ. |
| **TC_UC1.31_47** | Từ ngày công tác không có thật | R9 – X8-N1 (Từ ngày) | Như TC_UC1.31_02. | Công tác từ `30/02/2008` đến `01/09/2012` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_48** | Từ ngày công tác sai định dạng | R9 – X8-N1 (sai định dạng) | Như TC_UC1.31_02. | Công tác từ `2008-09-01` đến `01/09/2012` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_49** | Chứng chỉ thiếu Tên | R10 – X9-N3 (Tên) | Như TC_UC1.31_02. | Tên chứng chỉ: *(trống)* | Báo "Thông tin chứng chỉ không được để trống"; đánh dấu mục Chứng chỉ; không tạo hồ sơ. |
| **TC_UC1.31_50** | Chứng chỉ thiếu Nơi cấp | R10 – X9-N3 (Nơi cấp) | Như TC_UC1.31_02. | Nơi cấp: *(trống)* | Báo "Thông tin chứng chỉ không được để trống"; không tạo hồ sơ. |
| **TC_UC1.31_51** | Ngày cấp chứng chỉ không có thật | R10 – X9-N1 (Ngày cấp) | Như TC_UC1.31_02. | Chứng chỉ cấp `31/04/2024`, hết hạn `10/05/2026` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_52** | Ngày cấp chứng chỉ sai định dạng | R10 – X9-N1 (sai định dạng) | Như TC_UC1.31_02. | Chứng chỉ cấp `2024-05-10`, hết hạn `10/05/2026` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_53** | Bản chứng chỉ không phải PDF | R10 – X9-N4 | Như TC_UC1.31_02. | Bản chứng chỉ: `cc_b2.docx` | Báo "Chứng chỉ phải là tệp PDF" *(giả định)*; không tạo hồ sơ. |
| **TC_UC1.31_54** | Người nước ngoài – ngày hết hạn Visa sai định dạng | R11 – X10-N2 (2028/06/30) | Như TC_UC1.31_24. | Ngày hết hạn Visa: `2028/06/30` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_55** | Thêm thành công với ảnh .png | R13 – X7-V1 (`.png`) | Như TC_UC1.31_02. | Ảnh chân dung: `chan_dung.png`; CCCD `001085012404` | Như TC_UC1.31_28 (ảnh `.png` được chấp nhận và lưu). |
| **TC_UC1.31_56** | Tích Người nước ngoài, nhập sai rồi bỏ tích | R13 – RB3, X10-V1 | 1–2. Như TC_UC1.31_02.<br>3. Tích "Người nước ngoài", để trống Số Visa.<br>4. Bỏ tích "Người nước ngoài".<br>5. Nhấn "Lưu". | Số Visa: *(trống)* khi đang tích; sau đó bỏ tích; CCCD `001085012405` | Khi bỏ tích, 7 trường mở rộng ẩn đi; không báo "Số Visa không được để trống"; như TC_UC1.31_28 (lưu thành công, không lưu trường mở rộng). |
| **TC_UC1.31_57** | Excel – tệp không có dòng dữ liệu | R16 – X12-N4 | Như TC_UC1.31_34. | Tệp: `ds_rong.xlsx` (chỉ có dòng tiêu đề) | Báo "File không có dữ liệu" *(giả định)*; không tạo hồ sơ nào. |
| **TC_UC1.31_58** | Excel – dòng có CCCD đã tồn tại trong CSDL | R17 – X12-N5 | Như TC_UC1.31_34. | Tệp: `ds_trung_csdl.xlsx` (3 dòng; dòng 2 CCCD `034088034567`) | Báo "Dòng 2: Số CCCD/CMND đã tồn tại"; không tạo hồ sơ nào (kể cả 2 dòng đúng). |
| **TC_UC1.31_59** | Excel – hai dòng trùng CCCD trong cùng tệp | R17 – X12-N6 | Như TC_UC1.31_34. | Tệp: `ds_trung_tep.xlsx` (3 dòng; dòng 2 và dòng 3 cùng CCCD `001086012310`) | Báo "Dòng 3: Số CCCD/CMND bị trùng với dòng 2" *(giả định)*; không tạo hồ sơ nào. |


**1.33. Use Case: Đánh dấu thôi việc nhân sự**

### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.33: ĐÁNH DẤU THÔI VIỆC NHÂN SỰ

**a) Mục đích và phạm vi**

- *Mục đích:* ghi nhận việc một nhân sự rời trường: chuyển trạng thái làm việc sang "Đã thôi việc", kết thúc hợp đồng còn lại, gỡ khỏi đơn vị công tác và khóa tài khoản liên kết để nhân sự không còn truy cập hệ thống, không còn được tính vào đơn vị.
- *Người dùng:* Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần **một** nhân sự đã có hồ sơ; hồ sơ không bị xóa (vẫn tìm thấy ở UC 1.29). Nếu nhân sự còn hợp đồng "Còn hiệu lực", hợp đồng được thanh lý trước hạn ngay trong chức năng này (luồng A1), không phải thực hiện riêng UC 1.28.
- *Cách dùng:* tại danh sách nhân sự chọn "Đánh dấu thôi việc" ở một nhân sự → nhập Ngày thôi việc, Lý do thôi việc (và Lý do thanh lý hợp đồng nếu được yêu cầu) → nhấn "Xác nhận" (hoặc "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử hoặc để khớp với hàm xử lý `terminateEmployee(id, data)`; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- |
| X1 | Nhân sự được chọn | Chọn trên danh sách hồ sơ | Có | (1) Hồ sơ đã có trong CSDL; trạng thái làm việc khác `"Đã thôi việc"`.<br>(2) Không giữ chức vụ quản lý (Trưởng khoa, Trưởng bộ môn…). | Đã thôi việc: "Nhân sự này đã được đánh dấu thôi việc trước đó." (không mở hộp thoại); giữ chức vụ: "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." |
| X2 | Trạng thái hợp đồng hiện tại của nhân sự | Không nhập, hệ thống đọc từ CSDL | – | (1) `"Còn hiệu lực"`: hiện cảnh báo thanh lý trước hạn, yêu cầu X5, HĐ → `"Hết hiệu lực"`.<br>(2) `"Chờ gia hạn"`: không yêu cầu X5 nhưng HĐ vẫn → `"Hết hiệu lực"`.<br>(3) Trạng thái khác (`"Hết hiệu lực"`, `"Chưa hợp đồng"`): không yêu cầu X5, HĐ giữ nguyên. | – (quyết định đầu ra) |
| X3 | Ngày thôi việc | Ngày `dd/mm/yyyy` | Có | (1) Ngày có thật trên lịch, đúng định dạng `dd/mm/yyyy` (đặc tả không so sánh với ngày hiện tại hay ngày của HĐ). | Trống: "Ngày thôi việc không được để trống"; không có thật hoặc sai định dạng: "Ngày thôi việc không hợp lệ" |
| X4 | Lý do thôi việc | Chuỗi ký tự (bỏ khoảng trắng hai đầu trước khi kiểm tra và lưu) | Có | (1) Khác rỗng; chuỗi chỉ gồm khoảng trắng coi như để trống *(giả định)*.<br>(2) Độ dài `1 ≤ độ dài ≤ 1000` ký tự (sau khi bỏ khoảng trắng hai đầu). | Trống: "Lý do thôi việc không được để trống"; quá dài: "Lý do thôi việc không được quá 1000 ký tự" |
| X5 | Lý do thanh lý hợp đồng trước hạn | Chuỗi ký tự; chỉ hiện khi X2 = `"Còn hiệu lực"` (bỏ khoảng trắng hai đầu) | Có khi X2 = `"Còn hiệu lực"` | (1) Như X4: chỉ gồm khoảng trắng coi như để trống *(giả định)*.<br>(2) Độ dài `1 ≤ độ dài ≤ 1000` ký tự (sau khi bỏ khoảng trắng hai đầu). | Trống: hiện lại cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." và đánh dấu trường *(giả định, đúng thông báo của hàm `terminateEmployee`)*; quá dài: "Lý do thanh lý hợp đồng không được quá 1000 ký tự" |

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
| X3, X4 hoặc X5 sai | "Ngày thôi việc không được để trống" / "Ngày thôi việc không hợp lệ" / "Lý do thôi việc không được để trống" / "Lý do thôi việc không được quá 1000 ký tự" / hiện lại cảnh báo thanh lý & đánh dấu trường X5 / "Lý do thanh lý hợp đồng không được quá 1000 ký tự"; không cho xác nhận | Không thay đổi |
| Chọn "Hủy" | Quay lại danh sách nhân sự (E3) | Không thay đổi |


### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.33: ĐÁNH DẤU THÔI VIỆC NHÂN SỰ

*Cách làm:* xét lần lượt từng biến X1–X5 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (trạng thái của hồ sơ trong CSDL, ngày có thật hay không, có / không có dữ liệu…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng dựng **bảng chuyển trạng thái** của nhân sự (mục f), lập **bảng quyết định cho toàn bộ chức năng** (mục g), từ đó suy ra **bảng ca kiểm thử**.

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

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`), (1)–(2) hồ sơ đã có, chưa "Đã thôi việc", không giữ chức vụ quản lý | **Phân vùng tương đương** + **Chuyển trạng thái** *(không áp dụng giá trị biên)* | Trạng thái làm việc và chức vụ là tập rời rạc; tách 2 vùng hợp lệ (`X1-V1`, `X1-V2`) và 2 vùng lỗi (`X1-N1`, `X1-N2`). |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1)–(2) Chưa thôi việc, không chức vụ | X1-V1 | "Đang công tác", không giữ chức vụ | Có | `CB2025108` Vũ Thị Mai | Mở hộp thoại thôi việc |
| (1)–(2) Chưa thôi việc, không chức vụ | X1-V2 | "Đang chờ xét", không giữ chức vụ | Có | `CB2025104` Phạm Thị Dung | Mở hộp thoại thôi việc |
| (1) Khác `"Đã thôi việc"` | X1-N1 | "Đã thôi việc" | Không | `CB2025105` Nguyễn Thị Hoa | E1: "Nhân sự này đã được đánh dấu thôi việc trước đó.", không mở hộp thoại |
| (2) Không giữ chức vụ quản lý | X1-N2 | Chưa thôi việc, đang giữ chức vụ quản lý | Không | `CB2025101` Nguyễn Văn An (Trưởng khoa) | E2: "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." |

*Giá trị biên:* không có – trạng thái làm việc, chức vụ là tập không có thứ tự.

*Bảng quyết định của biến X1:* Từ **4 vùng tương đương** (`X1-V1`, `X1-V2`, `X1-N1`, `X1-N2`) lập **2 điều kiện**:

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Chưa `"Đã thôi việc"` (không thuộc `X1-N1`) | F | T | T |
| **C2:** Không giữ chức vụ quản lý (không thuộc `X1-N2`) | – | F | T |
| **A1:** E1 – "Nhân sự này đã được đánh dấu thôi việc trước đó." | X | | |
| **A2:** E2 – "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | | X | |
| **A3:** Nhân sự hợp lệ, mở hộp thoại thôi việc | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 2 + 1 + 1 = 4 = 2² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X1:* từ 4 vùng (2 hợp lệ, 2 không hợp lệ), **0 giá trị biên** và 3 luật → **4 giá trị kiểm thử** (R1 = 1 từ `X1-N1`; R2 = 1 từ `X1-N2`; R3 = 2 từ `X1-V1, X1-V2`).

**b) Xét biến X2 – Trạng thái hợp đồng hiện tại**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| (1)–(3) Còn hiệu lực / Chờ gia hạn / trạng thái khác quyết định hiển thị X5 và đầu ra HĐ | **Phân vùng tương đương** + **Bảng quyết định** *(không áp dụng giá trị biên)* | 3 nhóm trạng thái hợp đồng rời rạc điều khiển ẩn/hiện X5 (`RB2`) và xử lý HĐ sau thôi việc (`X2-V1..V3`). |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1) Còn hiệu lực | X2-V1 | "Còn hiệu lực" | Có | `CB2025107` Lê Hoàng Long | Cảnh báo thanh lý, yêu cầu X5; HĐ → "Hết hiệu lực" |
| (2) Chờ gia hạn | X2-V2 | "Chờ gia hạn" | Có | `CB2025102` Trần Minh Đức | Không yêu cầu X5; HĐ → "Hết hiệu lực" |
| (3) Trạng thái khác | X2-V3 | "Hết hiệu lực" / "Chưa hợp đồng" | Có | `CB2025108` (Hết hiệu lực); `CB2025104` (Chưa hợp đồng) | Không yêu cầu X5; HĐ giữ nguyên |

*Giá trị biên:* không có (tập không có thứ tự).

*Kết luận biến X2:* Chốt: **3 vùng** (3 hợp lệ, 0 không hợp lệ); **0 giá trị biên**; không cần bảng quyết định riêng (mỗi vùng một đầu ra) → **4 giá trị kiểm thử** (vùng X2-V3 lấy 2 giá trị để phủ cả "Hết hiệu lực" lẫn "Chưa hợp đồng").

**c) Xét biến X3 – Ngày thôi việc**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) ngày có thật, đúng định dạng `dd/mm/yyyy` | **Phân vùng tương đương** *(không áp dụng giá trị biên)* | Tách trống (`X3-N2`), sai/không có thật (`X3-N1`) và ngày có thật (`X3-V1`); đặc tả không so sánh với ngày khác. |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| (1) Ngày có thật, đúng định dạng | X3-V1 | Ngày có thật trên lịch, đúng định dạng `dd/mm/yyyy` | Có | `30/09/2026` | Hợp lệ, đi tiếp |
| (1) Ngày có thật, đúng định dạng | X3-N1 | Ngày không có thật trên lịch hoặc sai định dạng | Không | `31/09/2026`; `2026-09-30` | "Ngày thôi việc không hợp lệ" |
| Bắt buộc (`Có`) | X3-N2 | Để trống | Không | *(trống)* | "Ngày thôi việc không được để trống" |

*Giá trị biên:* không có – không có ràng buộc so sánh nên không có miền có thứ tự để lấy biên.

*Giải thích:* X3-N1 lấy hai giá trị vì "ngày không hợp lệ" hỏng theo hai kiểu khác nhau (đúng định dạng nhưng không có trên lịch / sai định dạng `dd/mm/yyyy`), cùng một thông báo.

*Giới hạn đặc tả:* đặc tả không so sánh Ngày thôi việc với ngày hiện tại hay với ngày vào làm / ngày hiệu lực HĐ. Nhóm giả định **không có** ràng buộc này nên không lập ca biên; nếu bổ sung (ví dụ `Ngày thôi việc ≥ Ngày vào làm` hoặc `≤ hôm nay + 30 ngày`) thì thêm `min-`, `min`, `min+` quanh mốc đó (giá trị biên ngày tính theo ngày chạy thực tế; ví dụ hôm nay `30/11/2026`).

*Bảng quyết định của biến X3:* Từ **3 vùng tương đương** (`X3-V1`, `X3-N1`, `X3-N2`) lập **2 điều kiện**:

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Có dữ liệu (không thuộc `X3-N2`) | F | T | T |
| **C2:** Ngày có thật, đúng định dạng `dd/mm/yyyy` | – | F | T |
| **A1:** "Ngày thôi việc không được để trống" | X | | |
| **A2:** "Ngày thôi việc không hợp lệ" | | X | |
| **A3:** Ngày thôi việc hợp lệ | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 2 + 1 + 1 = 4 = 2² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X3:* từ 3 vùng (1 hợp lệ, 2 không hợp lệ), **0 giá trị biên** và 3 luật → **4 giá trị kiểm thử** (R1 = 1 từ `X3-N2`; R2 = 2 từ `X3-N1`: `31/09/2026`, `2026-09-30`; R3 = 1 từ `X3-V1`).

**d) Xét biến X4 – Lý do thôi việc**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc (`Có`) và (1) chỉ khoảng trắng coi như trống | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Tách trống và `"   "` (`X4-N1`) để kiểm tra bỏ khoảng trắng hai đầu; văn bản tự do nên không chia vùng theo loại ký tự. |
| (2) `1 ≤ độ dài ≤ 1000` ký tự (sau khi bỏ khoảng trắng hai đầu) | **Phân tích giá trị biên** (biên hai phía) | Khoảng đóng bước 1 ký tự (`min..max`, `max+`, `min- = 0` trùng `X4-N1`), kèm `" N "` và `" " + L×1000 + " "` để kiểm tra đo độ dài sau `trim()`. |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Bắt buộc, (1) khác rỗng | X4-V1 | Có ít nhất một ký tự khác khoảng trắng | Có | `Chuyển công tác theo nguyện vọng` | Hợp lệ (xét tiếp biên độ dài) |
| Bắt buộc, (1) chỉ khoảng trắng coi như trống | X4-N1 | Để trống hoặc chỉ gồm khoảng trắng | Không | *(trống)*; `"   "` (3 dấu cách) | "Lý do thôi việc không được để trống" |

*Giá trị biên* của độ dài (khoảng đóng `1..1000`, bước 1 ký tự), chỉ có nghĩa với dữ liệu thuộc X4-V1: `nom` = ⌊(1 + 1000) / 2⌋ = 500.

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 0 (trùng X4-N1, không tính thêm) | 1: `N` | 2: `NV` | 500: `L×500` | 999: `L×999` | 1000: `L×1000` | 1001: `L×1001` |

*Biên sau khi bỏ khoảng trắng:* vì độ dài được đo **sau** khi bỏ khoảng trắng hai đầu, thêm hai giá trị kiểm tra đúng cách đo: `" N "` (3 ký tự thô, 1 ký tự sau khi bỏ → `min`, hợp lệ) và `" " + L×1000 + " "` (1002 ký tự thô, 1000 ký tự sau khi bỏ → `max`, hợp lệ). *Giải thích:* nếu hệ thống đo độ dài trước khi bỏ khoảng trắng thì giá trị thứ hai bị báo "quá 1000 ký tự" sai; đây là biên của cùng `min`, `max` nhưng ở dạng nhập khác.

*Bảng quyết định của biến X4:* Từ **2 vùng tương đương** (`X4-V1`, `X4-N1`) và **6 giá trị biên** (`min..max, max+`, kèm 2 biên sau `trim()`) lập **2 điều kiện**:

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| **C1:** Có dữ liệu (không thuộc `X4-N1`) | F | T | T |
| **C2:** Độ dài `≤ 1000` ký tự (sau `trim()`) | – | F | T |
| **A1:** "Lý do thôi việc không được để trống" | X | | |
| **A2:** "Lý do thôi việc không được quá 1000 ký tự" | | X | |
| **A3:** Lý do thôi việc hợp lệ | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 2 + 1 + 1 = 4 = 2² tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X4:* từ 2 vùng (1 hợp lệ, 1 không hợp lệ), **6 giá trị biên** `min, min+, nom, max-, max, max+` (`min-` = 0 trùng `X4-N1`) cộng 2 giá trị biên dạng có khoảng trắng hai đầu và 3 luật → **10 giá trị kiểm thử** (R1 = 2 từ `X4-N1`: trống, `"   "`; R2 = 1 từ `max+ = 1001`; R3 = 7 gồm `min = 1, min+ = 2, nom = 500, max- = 999, max = 1000`, `" N "`, `" " + L×1000 + " "`).

**e) Xét biến X5 – Lý do thanh lý hợp đồng trước hạn**

*Ánh xạ ràng buộc → kỹ thuật kiểm thử:*

| Ràng buộc (Đặc tả b) | Kỹ thuật áp dụng | Lý do lựa chọn |
| :--- | :--- | :--- |
| Bắt buộc khi `X2 = "Còn hiệu lực"` và (1) chỉ khoảng trắng coi như trống | **Phân vùng tương đương** + **Đoán lỗi theo kinh nghiệm** | Tách trường ẩn (`X5-V0`), hợp lệ (`X5-V1`) và trống/`"   "` (`X5-N1`). |
| (2) `1 ≤ độ dài ≤ 1000` ký tự (sau khi bỏ khoảng trắng hai đầu) | **Phân tích giá trị biên** (biên hai phía) | Khoảng đóng bước 1 ký tự như X4, kèm `" T "` và `" " + T×1000 + " "` kiểm tra đo độ dài sau `trim()`. |

*Phân vùng tương đương:*

| Ràng buộc | Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :---: | :--- | :--- |
| `X2` khác `"Còn hiệu lực"` | X5-V0 | Trường ẩn (`X2` khác `"Còn hiệu lực"`, không kiểm tra) | Có | *(ẩn)* | Không kiểm tra X5 |
| Bắt buộc khi `X2 = "Còn hiệu lực"`, (1) | X5-V1 | Có ít nhất một ký tự khác khoảng trắng | Có | `Thỏa thuận chấm dứt HĐ trước hạn` | Hợp lệ (xét tiếp biên độ dài) |
| Bắt buộc khi `X2 = "Còn hiệu lực"`, (1) | X5-N1 | Để trống hoặc chỉ gồm khoảng trắng | Không | *(trống)*; `"   "` (3 dấu cách) | Hiện lại cảnh báo thanh lý & đánh dấu trường X5 |

*Giá trị biên* (khoảng đóng `1..1000`, như X4): `min-` = 0 (trùng X5-N1), `min` = 1: `T`, `min+` = 2: `TT`, `nom` = 500: `T×500`, `max-` = 999: `T×999`, `max` = 1000: `T×1000`, `max+` = 1001: `T×1001`. Như X4, thêm hai giá trị đo độ dài sau khi bỏ khoảng trắng: `" T "` (→ 1 ký tự, `min`) và `" " + T×1000 + " "` (→ 1000 ký tự, `max`), đều hợp lệ.

*Bảng quyết định của biến X5:* Từ **3 vùng tương đương** (`X5-V0`, `X5-V1`, `X5-N1`) và **6 giá trị biên** (`min..max, max+`, kèm 2 biên sau `trim()`) lập **3 điều kiện**:

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| **C1:** `X2 = "Còn hiệu lực"` (trường X5 hiện ra) | F | T | T | T |
| **C2:** Có dữ liệu (không thuộc `X5-N1`) | – | F | T | T |
| **C3:** Độ dài `≤ 1000` ký tự (sau `trim()`) | – | – | F | T |
| **A1:** Không kiểm tra X5 | X | | | |
| **A2:** Hiện lại cảnh báo thanh lý & đánh dấu trường X5 | | X | | |
| **A3:** "Lý do thanh lý hợp đồng không được quá 1000 ký tự" | | | X | |
| **A4:** Lý do thanh lý hợp đồng hợp lệ | | | | X |

*Kiểm tra đầy đủ bảng quyết định:* 4 + 2 + 1 + 1 = 8 = 2³ tổ hợp Đúng/Sai (đầy đủ và nhất quán).

*Chốt biến X5:* từ 3 vùng (2 hợp lệ – `X5-V0, X5-V1` – và 1 không hợp lệ), **6 giá trị biên** `min, min+, nom, max-, max, max+` (`min-` = 0 trùng `X5-N1`) cộng 2 giá trị biên dạng có khoảng trắng hai đầu và 4 luật → **10 giá trị kiểm thử** (R1 = 0 không thêm vì đã phủ ở `X2-V2, X2-V3`; R2 = 2 từ `X5-N1`: trống, `"   "`; R3 = 1 là `max+ = 1001`; R4 = 7 gồm `min, min+, nom, max-, max`, `" T "`, `" " + T×1000 + " "`).

**f) Sơ đồ chuyển trạng thái của nhân sự**

Trạng thái làm việc của nhân sự là một máy trạng thái hữu hạn, và UC 1.33 chính là sự kiện đưa nhân sự sang trạng thái kết thúc, nên áp dụng thêm kỹ thuật chuyển trạng thái (dạng bảng). Vì điều kiện "giữ chức vụ quản lý" quyết định sự kiện thôi việc có được chấp nhận hay không, "Đang công tác" được tách thành hai trạng thái.

*Trạng thái:* **S1** Đang chờ xét (trạng thái ban đầu khi tạo hồ sơ ở UC 1.31); **S2** Đang công tác, không giữ chức vụ quản lý; **S3** Đang công tác, giữ chức vụ quản lý; **S4** Đã thôi việc (trạng thái kết thúc).

*Sự kiện:* **e1** Đánh dấu thôi việc, nhấn "Xác nhận" với X3, X4, X5 hợp lệ; **e2** nhấn "Xác nhận" với X3 / X4 / X5 lỗi; **e3** nhấn "Hủy" trong hộp thoại; **e4** Ký HĐ lần đầu / tiếp nhận (UC 1.25, ngoài phạm vi); **e5** Bổ nhiệm chức vụ quản lý (ngoài phạm vi); **e6** Bãi nhiệm chức vụ (ngoài phạm vi). Sự kiện e4–e6 thuộc chức năng khác, ghi vào bảng để thấy đủ đường đi vào S2, S3 nhưng không kiểm thử ở UC này.

*Sơ đồ chuyển trạng thái (các chuyển hợp lệ):*

```text
(Khởi đầu) ─▶ [ S1: Đang chờ xét ] ── e1 (HĐ giữ nguyên) ────────┐
                 │                                                ▼
          e4: Ký HĐ (UC 1.25)                            [ S4: Đã thôi việc ]
                 ▼                                                ▲
              [ S2: Đang công tác (không CV) ] ── e1 ─────────────┘
                 │       ▲                        (HĐ hết hiệu lực / giữ nguyên)
          e5: Bổ nhiệm   │ e6: Bãi nhiệm
                 ▼       │
              [ S3: Đang công tác (giữ chức vụ) ] (chặn e1 → báo E2)

(Tự lặp ở S1, S2, S3 khi e2: Xác nhận lỗi hoặc e3: Hủy; S4 là trạng thái kết thúc)
```

*Bảng trạng thái* (ô là trạng thái kế tiếp; `–` là chuyển không hợp lệ: hệ thống phải chặn và giữ nguyên trạng thái):

| Trạng thái \ Sự kiện | e1 Xác nhận hợp lệ | e2 Xác nhận có lỗi | e3 Hủy | e4 Ký HĐ (UC 1.25) | e5 Bổ nhiệm | e6 Bãi nhiệm |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| S1 Đang chờ xét | S4 | S1 | S1 | S2 | – | – |
| S2 Đang công tác, không chức vụ | S4 | S2 | S2 | – | S3 | – |
| S3 Đang công tác, giữ chức vụ | – (E2) | S3 | S3 | – | – | S2 |
| S4 Đã thôi việc | – (E1) | – (không mở hộp thoại) | – (không mở hộp thoại) | – | – | – |

*Ảnh hưởng kèm theo khi vào S4 (RB5):* HĐ "Còn hiệu lực" / "Chờ gia hạn" → "Hết hiệu lực"; HĐ "Hết hiệu lực" / "Chưa hợp đồng" giữ nguyên; tài khoản "Hoạt động" → "Bị khóa"; rời đơn vị. Mọi chuyển khác (tự lặp, bị chặn) không thay đổi HĐ, đơn vị, tài khoản.

*Truy vết chuyển trạng thái trong phạm vi UC 1.33 → ca kiểm thử:*

| Chuyển | Từ →(sự kiện)→ Đến | Loại | Ca kiểm thử |
| :--- | :--- | :--- | :--- |
| T1 | S1 →e1→ S4 (HĐ "Chưa hợp đồng" giữ nguyên) | Hợp lệ | TC_UC1.33_23 |
| T2 | S1 →e2→ S1 | Hợp lệ (tự lặp) | TC_UC1.33_27 |
| T3 | S1 →e3→ S1 | Hợp lệ (tự lặp) | TC_UC1.33_28 |
| T4 | S2 →e1→ S4 (HĐ "Còn hiệu lực" → "Hết hiệu lực") | Hợp lệ | TC_UC1.33_12 |
| T5 | S2 →e1→ S4 (HĐ "Chờ gia hạn" → "Hết hiệu lực") | Hợp lệ | TC_UC1.33_17 |
| T6 | S2 →e1→ S4 (HĐ "Hết hiệu lực" giữ nguyên) | Hợp lệ | TC_UC1.33_18 |
| T7 | S2 →e2→ S2 | Hợp lệ (tự lặp) | TC_UC1.33_03 |
| T8 | S2 →e3→ S2 | Hợp lệ (tự lặp) | TC_UC1.33_02 |
| T9 | S3 →e2→ S3 | Hợp lệ (tự lặp) | TC_UC1.33_24 |
| T10 | S3 →e3→ S3 | Hợp lệ (tự lặp) | TC_UC1.33_26 |
| T11 | S3 →e1 | Không hợp lệ – bị chặn E2, ở lại S3 | TC_UC1.33_08, TC_UC1.33_25 |
| T12 | S4 →e1 | Không hợp lệ – bị chặn E1, ở lại S4 | TC_UC1.33_01 |

*Độ phủ:* (1) **Mọi trạng thái** (yêu cầu của bài giảng): S1 (`TC_UC1.33_23`), S2 (`TC_UC1.33_18`), S3 (`TC_UC1.33_08`), S4 (`TC_UC1.33_01` và là đích của T1, T4–T6) – đạt 4/4. (2) **Mọi chuyển hợp lệ** (0-switch) trong phạm vi sự kiện e1–e3: 8/8 chuyển khác nhau, ứng với 10 dòng T1–T10 (T4–T6 là cùng chuyển S2 →e1→ S4, tách theo trạng thái HĐ vì ảnh hưởng kèm theo khác nhau). (3) **Chuyển không hợp lệ** làm ca âm: S3 →e1 và S4 →e1 đều có ca; ô S4 →e2 và S4 →e3 không kích hoạt được vì hộp thoại không mở (`RB1`). Các chuyển T2, T3, T9, T10 được phủ bởi `TC_UC1.33_24, 26, 27, 28` trong bảng quyết định toàn chức năng (mục g).

**g) Bảng quyết định cho toàn bộ chức năng**

*Ánh xạ ràng buộc toàn chức năng (Đặc tả c):* Tổng hợp kết quả phân tích 5 biến **X1–X5** cùng quy tắc `RB1–RB5` và bảng chuyển trạng thái (mục f) theo đúng thứ tự kiểm tra để lập **7 điều kiện** ($2^6 \times 3 = 192$; `C6` nhận 3 giá trị: **CL** "Còn hiệu lực", **CG** "Chờ gia hạn", **K** trạng thái khác):

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **C1:** Nhân sự chưa `"Đã thôi việc"` (`X1`) | F | T | T | T | T | T | T | T | T |
| **C2:** Nhấn "Xác nhận" (không "Hủy") | – | F | T | T | T | T | T | T | T |
| **C3:** Ngày thôi việc hợp lệ (`X3`) | – | – | F | T | T | T | T | T | T |
| **C4:** Lý do thôi việc hợp lệ (`X4`) | – | – | – | F | T | T | T | T | T |
| **C5:** Không giữ chức vụ quản lý (`X1`) | – | – | – | – | F | T | T | T | T |
| **C6:** Trạng thái hợp đồng (`X2`) | – | – | – | – | – | CL | CL | CG | K |
| **C7:** Lý do thanh lý hợp lệ (`X5`, khi `C6 = CL`) | – | – | – | – | – | F | T | – | – |
| **A1:** E1 – "Nhân sự này đã được đánh dấu thôi việc trước đó.", không mở hộp thoại | X | | | | | | | | |
| **A2:** E3 – quay lại danh sách, không thay đổi | | X | | | | | | | |
| **A3:** Báo lỗi Ngày thôi việc (`X3`) | | | X | | | | | | |
| **A4:** Báo lỗi Lý do thôi việc (`X4`) | | | | X | | | | | |
| **A5:** E2 – "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | | | | | X | | | | |
| **A6:** Báo lỗi Lý do thanh lý (`X5`) | | | | | | X | | | |
| **A7:** "Đánh dấu thôi việc thành công": `"Đã thôi việc"`, rời đơn vị, TK `"Bị khóa"` | | | | | | | X | X | X |
| **A8:** Hợp đồng → `"Hết hiệu lực"` | | | | | | | X | X | |
| **A9:** Lưu Lý do thanh lý hợp đồng | | | | | | | X | | |

*Kiểm tra đầy đủ bảng quyết định* (`C6` có 3 giá trị nên `–` ở `C6` tính ×3, các điều kiện khác ×2; tổng tổ hợp $2^6 \times 3 = 192$): 96 + 48 + 24 + 12 + 6 + 1 + 1 + 2 + 2 = 192 tổ hợp (đầy đủ và nhất quán).

*Phân bổ ca kiểm thử từ 9 luật (kết hợp các giá trị ở mục a–f):*
- **R1 (1 ca):** `X1-N1` (`CB2025105`).
- **R2 (3 ca):** Hủy với dữ liệu chuẩn (`CB2025108`), Hủy **sau khi** đã hiện cảnh báo thanh lý (`CB2025101`, kiểm tra `RB3`), Hủy với nhân sự `"Đang chờ xét"` (`CB2025104`, phủ `S1 →e3→ S1`).
- **R3 (4 ca):** 3 giá trị lỗi của `X3` (`X3-N2`, `X3-N1` 2 giá trị) + 1 ca thứ tự `RB4` (`CB2025101` giữ chức vụ với Ngày thôi việc trống phải báo lỗi ngày trước, không báo E2).
- **R4 (4 ca):** 3 giá trị lỗi của `X4` (`X4-N1` 2 giá trị, `X4 max+`) + 1 ca `CB2025104` Lý do trống (phủ `S1 →e2→ S1`).
- **R5 (2 ca):** `CB2025101` (`X1-N2`) với Lý do thanh lý có dữ liệu và với Lý do thanh lý trống – cả hai đều phải báo E2 vì chức vụ được kiểm tra trước `X5` (`RB4`).
- **R6 (3 ca):** 3 giá trị lỗi của `X5` (`X5-N1` 2 giá trị, `X5 max+`).
- **Luật thành công (R7, R8, R9):** mỗi lần chỉ cho **một** biến chạy qua giá trị biên, các biến còn lại giữ giá trị danh nghĩa (Ngày thôi việc `30/09/2026`). Vì `X5` chỉ tồn tại khi HĐ `"Còn hiệu lực"` (`RB2`), còn biên `X4` chạy ở nhóm HĐ trạng thái khác (`R9`), mỗi nhóm có ca danh nghĩa riêng theo `4n+1` ($2 \times (4\cdot 1 + 1) = 10$ ca biên):
  - **R7 (7 ca – HĐ "Còn hiệu lực", `CB2025107`):** ca danh nghĩa `X5 nom = 500` (`TC_UC1.33_12`) + 4 ca biên `min, min+, max-, max` + 2 ca biên sau `trim()` (`" T "`, `" " + T×1000 + " "`); giữ `X4` cố định `Định cư nước ngoài`.
  - **R8 (1 ca – HĐ "Chờ gia hạn", `CB2025102`):** `X2-V2`.
  - **R9 (8 ca – HĐ trạng thái khác):** 1 ca danh nghĩa `CB2025108` (`X4 nom = 500`) + 4 ca biên `min, min+, max-, max` + 2 ca biên sau `trim()` (`" N "`, `" " + L×1000 + " "`) + 1 ca `X1-V2` `"Đang chờ xét"` với `X2` `"Chưa hợp đồng"` (`CB2025104`).
- **Tổng:** 1 + 3 + 4 + 4 + 2 + 3 + 7 + 1 + 8 = **33 ca kiểm thử** (17 ca không hợp lệ / hủy, 16 ca thành công). 10 ca bổ sung nối tiếp mã `TC_UC1.33_24`–`TC_UC1.33_33`, không đánh lại mã các ca cũ.

**h) Bảng ca kiểm thử của chức năng**

*Nguồn xây dựng ca kiểm thử:* **33 ca kiểm thử** dưới đây được suy ra từ **9 luật (`R1–R9`) của Bảng quyết định toàn chức năng (mục g)**: tách riêng từng vùng/biên lỗi đơn lẻ của `X1, X3, X4, X5` để tránh che lỗi, bổ sung các ca kiểm tra thứ tự `RB3, RB4`, 2 nhóm biên thành công `4n+1` cho `X4, X5` (kèm biên sau `trim()`) và phủ đủ 4 trạng thái / 8 chuyển đổi ở bảng trạng thái (mục f).

*Dữ liệu chung:* "dữ liệu chuẩn" = Nhân sự `CB2025108` Vũ Thị Mai, Ngày thôi việc `30/09/2026`, Lý do thôi việc `Chuyển công tác theo nguyện vọng`. Mỗi ca không hợp lệ chỉ thay **một** giá trị **đang kiểm tra** so với dữ liệu chuẩn của nhóm ca. Riêng các ca cần HĐ "Còn hiệu lực" (TC_UC1.33_09–16, 32, 33) phải đổi Nhân sự sang `CB2025107` vì trường X5 chỉ tồn tại khi HĐ "Còn hiệu lực" (RB2) – đây là **điều kiện tiền đề**, không phải giá trị đang kiểm tra; trong nhóm này dữ liệu chuẩn là CB2025107 + Lý do `Định cư nước ngoài` và mỗi ca chỉ đổi Lý do thanh lý. Tương tự, các ca CB2025101 (TC_UC1.33_08, 24–26) và CB2025104 (TC_UC1.33_23, 27, 28) đổi Nhân sự để tạo trạng thái đầu S3, S1 (mục f); Lý do `Nghỉ hưu`, `Không nhận việc` chỉ là giá trị khác cùng vùng X4-V1, không ảnh hưởng luật. CSDL mẫu ở đầu mục, khôi phục trước mỗi ca. Bước chung "như TC_UC1.33_03": 1. Tại danh sách nhân sự, chọn "Đánh dấu thôi việc" ở nhân sự. 2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu. 3. Nhấn "Xác nhận".

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.33_01** | Nhân sự đã thôi việc | R1 – X1-N1 | 1. Tại danh sách nhân sự, tìm nhân sự.<br>2. Nhấn "Đánh dấu thôi việc". | Nhân sự: `CB2025105` Nguyễn Thị Hoa ("Đã thôi việc") | Báo "Nhân sự này đã được đánh dấu thôi việc trước đó."; không mở hộp thoại; dữ liệu không đổi. |
| **TC_UC1.33_02** | Hủy trong hộp thoại | R2 | 1. Chọn "Đánh dấu thôi việc" ở nhân sự.<br>2. Nhập dữ liệu chuẩn.<br>3. Nhấn "Hủy".<br>4. Mở lại hồ sơ. | Dữ liệu chuẩn | Quay lại danh sách nhân sự; CB2025108 vẫn "Đang công tác" tại Bộ môn Tin học, tài khoản "Hoạt động". |
| **TC_UC1.33_03** | Ngày thôi việc để trống | R3 – X3-N2 | 1. Tại danh sách nhân sự, chọn "Đánh dấu thôi việc" ở nhân sự.<br>2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Xác nhận". | Ngày thôi việc: *(trống)* | Báo "Ngày thôi việc không được để trống"; không cho xác nhận; trạng thái, đơn vị, tài khoản không đổi. |
| **TC_UC1.33_04** | Ngày thôi việc không có thật | R3 – X3-N1 (31/09/2026) | Như TC_UC1.33_03. | Ngày thôi việc: `31/09/2026` | Báo "Ngày thôi việc không hợp lệ"; không thay đổi dữ liệu. |
| **TC_UC1.33_05** | Lý do thôi việc để trống (min-) | R4 – X4-N1 (trống) | Như TC_UC1.33_03. | Lý do thôi việc: *(trống)* | Báo "Lý do thôi việc không được để trống"; không thay đổi dữ liệu. |
| **TC_UC1.33_06** | Lý do thôi việc chỉ gồm khoảng trắng | R4 – X4-N1 (khoảng trắng) | Như TC_UC1.33_03. | Lý do thôi việc: `"   "` (3 dấu cách) | Báo "Lý do thôi việc không được để trống"; không thay đổi dữ liệu. |
| **TC_UC1.33_07** | Lý do thôi việc 1001 ký tự (max+) | R4 – X4 max+ | Như TC_UC1.33_03. | Lý do thôi việc: `L×1001` | Báo "Lý do thôi việc không được quá 1000 ký tự"; không thay đổi dữ liệu. |
| **TC_UC1.33_08** | Nhân sự đang giữ chức vụ Trưởng khoa | R5 – X1-N2 | Như TC_UC1.33_03. | Nhân sự: `CB2025101` Nguyễn Văn An; Lý do: `Nghỉ hưu`; Lý do thanh lý: `Nghỉ hưu` | Khi mở hộp thoại hiện cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." và trường Lý do thanh lý (HĐ "Còn hiệu lực", RB2); khi xác nhận báo "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."; vẫn "Đang công tác", HĐ vẫn "Còn hiệu lực", tài khoản "Hoạt động". |
| **TC_UC1.33_09** | HĐ còn hiệu lực, Lý do thanh lý để trống (min-) | R6 – X5-N1 (trống) | 1. Chọn "Đánh dấu thôi việc" ở nhân sự.<br>2. Nhập Ngày, Lý do thôi việc, Lý do thanh lý như cột Dữ liệu.<br>3. Nhấn "Xác nhận". | Nhân sự: `CB2025107` Lê Hoàng Long; Lý do thôi việc: `Định cư nước ngoài`; Lý do thanh lý: *(trống)* | Khi mở hộp thoại hiện cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." và trường Lý do thanh lý; khi xác nhận hiện lại cảnh báo, đánh dấu trường; HĐ vẫn "Còn hiệu lực", vẫn "Đang công tác". |
| **TC_UC1.33_10** | HĐ còn hiệu lực, Lý do thanh lý chỉ gồm khoảng trắng | R6 – X5-N1 (khoảng trắng) | Như TC_UC1.33_09. | Như TC_UC1.33_09, Lý do thanh lý: `"   "` (3 dấu cách) | Như TC_UC1.33_09: hiện lại cảnh báo thanh lý, đánh dấu trường; không thay đổi dữ liệu. |
| **TC_UC1.33_11** | HĐ còn hiệu lực, Lý do thanh lý 1001 ký tự (max+) | R6 – X5 max+ | Như TC_UC1.33_09. | Như TC_UC1.33_09, Lý do thanh lý: `T×1001` | Báo "Lý do thanh lý hợp đồng không được quá 1000 ký tự"; không thay đổi dữ liệu. |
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
| **TC_UC1.33_24** | Giữ chức vụ nhưng Ngày thôi việc trống – lỗi ngày báo trước | R3 – RB4, X3-N2 (S3 →e2→ S3) | Như TC_UC1.33_09. | Nhân sự: `CB2025101` Nguyễn Văn An; Ngày thôi việc: *(trống)*; Lý do: `Nghỉ hưu`; Lý do thanh lý: `Nghỉ hưu` | Báo "Ngày thôi việc không được để trống" (X3 kiểm tra trước chức vụ theo RB4); **không** báo thông báo bãi nhiệm chức vụ; không thay đổi dữ liệu. |
| **TC_UC1.33_25** | Giữ chức vụ, Lý do thanh lý trống – báo chức vụ trước | R5 – X1-N2, RB4 | Như TC_UC1.33_09. | Nhân sự: `CB2025101` Nguyễn Văn An; Lý do: `Nghỉ hưu`; Lý do thanh lý: *(trống)* | Có cảnh báo thanh lý khi mở hộp thoại; khi xác nhận báo "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." (chức vụ kiểm tra trước X5), không đánh dấu trường Lý do thanh lý; vẫn "Đang công tác", HĐ "Còn hiệu lực", tài khoản "Hoạt động". |
| **TC_UC1.33_26** | Hủy sau khi đã hiện cảnh báo thanh lý | R2 – RB3 (S3 →e3→ S3) | 1. Chọn "Đánh dấu thôi việc" ở nhân sự.<br>2. Quan sát cảnh báo thanh lý, nhập Ngày, Lý do, Lý do thanh lý.<br>3. Nhấn "Hủy". | Nhân sự: `CB2025101` Nguyễn Văn An; Lý do: `Nghỉ hưu`; Lý do thanh lý: `Nghỉ hưu` | Hiện cảnh báo thanh lý khi mở hộp thoại; sau "Hủy" quay lại danh sách; HĐ vẫn "Còn hiệu lực", vẫn "Đang công tác", Trưởng khoa, tài khoản "Hoạt động". |
| **TC_UC1.33_27** | Nhân sự đang chờ xét, Lý do thôi việc trống | R4 – X4-N1 (S1 →e2→ S1) | Như TC_UC1.33_03. | Nhân sự: `CB2025104` Phạm Thị Dung; Lý do: *(trống)* | Báo "Lý do thôi việc không được để trống"; vẫn "Đang chờ xét", "Chưa hợp đồng", tài khoản "Hoạt động". |
| **TC_UC1.33_28** | Nhân sự đang chờ xét – nhấn Hủy | R2 (S1 →e3→ S1) | Như TC_UC1.33_02. | Nhân sự: `CB2025104` Phạm Thị Dung; Lý do: `Không nhận việc` | Quay lại danh sách; CB2025104 vẫn "Đang chờ xét" tại Khoa Kinh tế, "Chưa hợp đồng", tài khoản "Hoạt động". |
| **TC_UC1.33_29** | Ngày thôi việc sai định dạng | R3 – X3-N1 (2026-09-30) | Như TC_UC1.33_03. | Ngày thôi việc: `2026-09-30` | Báo "Ngày thôi việc không hợp lệ"; không thay đổi dữ liệu. |
| **TC_UC1.33_30** | Lý do thôi việc 1 ký tự kèm khoảng trắng hai đầu (min sau khi bỏ khoảng trắng) | R9 – X4 min | Như TC_UC1.33_03. | Lý do: `" N "` (3 ký tự thô) | Như TC_UC1.33_18; lưu Lý do `N` (đã bỏ khoảng trắng hai đầu). |
| **TC_UC1.33_31** | Lý do thôi việc 1000 ký tự kèm khoảng trắng hai đầu (max sau khi bỏ khoảng trắng) | R9 – X4 max | Như TC_UC1.33_03. | Lý do: `" " + L×1000 + " "` (1002 ký tự thô) | Như TC_UC1.33_18; không báo "quá 1000 ký tự"; lưu đủ 1000 ký tự `L`. |
| **TC_UC1.33_32** | Lý do thanh lý 1 ký tự kèm khoảng trắng hai đầu | R7 – X5 min | Như TC_UC1.33_09. | Như TC_UC1.33_09, Lý do thanh lý: `" T "` | Như TC_UC1.33_12; lưu Lý do thanh lý `T`. |
| **TC_UC1.33_33** | Lý do thanh lý 1000 ký tự kèm khoảng trắng hai đầu | R7 – X5 max | Như TC_UC1.33_09. | Như TC_UC1.33_09, Lý do thanh lý: `" " + T×1000 + " "` | Như TC_UC1.33_12; không báo "quá 1000 ký tự"; lưu đủ 1000 ký tự `T`. |
