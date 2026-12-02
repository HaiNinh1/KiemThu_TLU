## Ngô Quang Tùng (2351170631)

### Tìm kiếm hồ sơ nhân sự (UC 1.29)

#### Đặc tả chức năng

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

#### Kiểm thử hộp đen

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

#### Kiểm thử hộp trắng

*Quy ước:* `db.xxx()` là hàm truy vấn CSDL và `cleanStr()`, `rawStr()`, `isValidFullName()`, `isValidDate()`, `isValidEmail()`, `isValidPhone()`, `isImageFile()`, `isPdfFile()`, `missingRequiredOtherField()`, `missingForeignField()`, `buildEmployeePayload()` là các hàm xử lý thuần trong `helpers.ts`; mỗi lời gọi là 1 câu lệnh (không ghép thân hàm được gọi vào đồ thị). Các trường chuỗi đầu vào từ biểu mẫu bỏ trống được truyền dạng `""` (cũng như thiếu thuộc tính/khoảng trắng hai đầu đều được chuẩn hóa qua `cleanStr` / `rawStr`); ngày biểu mẫu `dd/mm/yyyy` được chuẩn hóa sang ISO `yyyy-mm-dd` khi truyền vào hàm. Trong CFG, các câu lệnh tuần tự liền nhau được gộp thành một đỉnh và mọi `throw` / `return` nối về đỉnh `end`; số đỉnh N tính cả `start` và `end`. Trong DFG, mỗi câu lệnh là một đỉnh riêng (không gộp), đỉnh `1` là `def` của các tham số đầu vào, đỉnh `if` và điều kiện lặp là đỉnh `Null` (`def = {}`, `c-use = {}`), các đỉnh `throw` / `return` là đỉnh kết thúc, và các biến đối tượng / mảng (`data`, `emp`, `unit`, `employees`, `job`, `cert`) được xem như một biến đơn (tương tự tham số mảng trong lý thuyết).

*Hàm được phân tích (mã đầy đủ theo đặc tả UC 1.29):* `searchEmployees(keyword, orgUnitId)` – chuẩn hóa khoảng trắng từ khóa, tìm hồ sơ theo họ tên (không phân biệt chữ hoa/thường) hoặc mã cán bộ (khớp chính xác) trong một đơn vị. Điểm cuối API tham chiếu: `GET /api/employees`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function searchEmployees(keyword, orgUnitId) {
  const kw = cleanStr(keyword);                                    // 1
  if (!kw)                                                         // 2
    throw new Error("Vui lòng nhập từ khóa tìm kiếm");             // 3
  const employees = await db.findEmployees(orgUnitId);             // 4
  const lowerKw = kw.toLowerCase();                                // 5
  const result = [];                                               // 6
  for (const emp of employees) {                                   // 7
    if (emp.fullName.toLowerCase().includes(lowerKw) || emp.staffCode === kw) // 8
      result.push(emp);                                            // 9
  }
  return { total: result.length, items: result };                  // 10
}
```

*Tiền đề của hàm `searchEmployees`:* Khoa CNTT có CB2025101 "Nguyễn Văn An", CB2025102 "Trần Minh Đức" (theo thứ tự này); Khoa Kinh tế có CB2025103 "Lê Văn Cường", CB2025104 "Phạm Thị Dung", CB2025105 "Nguyễn Thị Hoa"; Khoa Môi trường chưa có hồ sơ nào.

*Đối chiếu mã nguồn với đặc tả (`RB1–RB4` và `X1–X3`):*
- `RB1` *(câu 1–3 – kiểm tra rỗng `X1(1)`)*: chuẩn hóa `kw = cleanStr(keyword)` (`1`) và kiểm tra `!kw` (`2–3`); cả chuỗi rỗng lẫn chỉ khoảng trắng đều báo `"Vui lòng nhập từ khóa tìm kiếm"` trước khi gọi CSDL.
- `RB2` *(câu 4–9 – lọc theo đơn vị `X2` và so khớp `X1(2)`)*: gọi `db.findEmployees(orgUnitId)` (`4`), chuyển từ khóa sang chữ thường (`5`), lặp từng hồ sơ (`7–9`) giữ lại hồ sơ có `fullName` chứa `lowerKw` hoặc `staffCode === kw`.
- `RB3`, `RB4` & `X3` *(thông báo rỗng, phân trang trang 1, phân quyền TCCB/TCKT)*: câu `10` trả về `{ total, items }`; hiển thị rỗng, phân trang trang 1 (`RB4`) và phân quyền (`X3`) do giao diện/định tuyến đảm nhiệm.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: từ khóa rỗng"| n3[3]
    n2 -->|"S: có từ khóa"| n456["4,5,6"]
    n456 --> n7{7}
    n7 -->|"Đ: còn hồ sơ"| n8{8}
    n7 -->|"S: hết hồ sơ"| n10[10]
    n8 -->|"Đ: khớp tên hoặc mã"| n9[9]
    n8 -->|"S: không khớp"| n7
    n9 --> n7
    n3 --> E(((end)))
    n10 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* lệnh `throw` (3) và `return` (10) nằm trên hai nhánh khác nhau của câu 2 nên cần 2 đường: `WB_UC1.29_01` đi nhánh Sai tại 2, duyệt 2 hồ sơ Khoa CNTT (1 khớp, 1 không khớp) và `WB_UC1.29_02` đi nhánh Đúng tại 2.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.29_01 | start → 1 → 2 → 4,5,6 → 7 → 8 → 9 → 7 → 8 → 7 → 10 → end | `keyword` = "Nguyễn", `orgUnitId` = Khoa CNTT | `{ total: 1, items: [CB2025101] }` | Đúng như mong đợi |
| WB_UC1.29_02 | start → 1 → 2 → 3 → end | `keyword` = "", `orgUnitId` = Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi |

*Kết luận C1:* bộ ca **{WB_UC1.29_01, WB_UC1.29_02}** (2 ca) phủ **10/10 câu lệnh = 100%**.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* bổ sung `WB_UC1.29_03` (Khoa Môi trường 0 hồ sơ) và `WB_UC1.29_04` (không hồ sơ nào khớp) để phủ đủ **V(G) = 4 đường cơ sở** độc lập.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!kw` | WB_UC1.29_02 | WB_UC1.29_01, 03, 04 |
| 7 | còn hồ sơ trong `employees` | WB_UC1.29_01, 04 | WB_UC1.29_01, 03, 04 |
| 8 | `emp.fullName.toLowerCase().includes(lowerKw) \|\| emp.staffCode === kw` | WB_UC1.29_01 | WB_UC1.29_01, 04 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.29_01 | start → 1 → 2 → 4,5,6 → 7 → 8 → 9 → 7 → 8 → 7 → 10 → end | `keyword` = "Nguyễn", `orgUnitId` = Khoa CNTT | `{ total: 1, items: [CB2025101] }` | Đúng như mong đợi |
| WB_UC1.29_02 | start → 1 → 2 → 3 → end | `keyword` = "", `orgUnitId` = Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi |
| WB_UC1.29_03 | start → 1 → 2 → 4,5,6 → 7 → 10 → end | `keyword` = "Nguyễn", `orgUnitId` = Khoa Môi trường | `{ total: 0, items: [] }` | Đúng như mong đợi |
| WB_UC1.29_04 | start → 1 → 2 → 4,5,6 → 7 → 8 → 7 → 8 → 7 → 10 → end | `keyword` = "Trịnh Xuân Quang", `orgUnitId` = Khoa CNTT | `{ total: 0, items: [] }` | Đúng như mong đợi |

*Độ phức tạp cyclomatic:* N = 10 đỉnh, E = 12 cạnh → **V(G) = 12 − 10 + 2 = 4**.

| Đường cơ sở | Đường đi | Cạnh mới | Ca |
|---|---|---|---|
| B1 | start → 1 → 2 → 3 → end | start→1, 1→2, 2→3, 3→end | WB_UC1.29_02 |
| B2 | start → 1 → 2 → 4,5,6 → 7 → 10 → end | 2→"4,5,6", "4,5,6"→7, 7→10, 10→end | WB_UC1.29_03 |
| B3 | start → 1 → 2 → 4,5,6 → 7 → 8 → 7 → 8 → 7 → 10 → end | 7→8, 8→7 | WB_UC1.29_04 |
| B4 | start → 1 → 2 → 4,5,6 → 7 → 8 → 9 → 7 → 8 → 7 → 10 → end | 8→9, 9→7 | WB_UC1.29_01 |

*Kết luận C2:* bộ 4 ca **{WB_UC1.29_01 … WB_UC1.29_04}** phủ **6/6 nhánh = 100%**.

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 8 tách thành **8a** `emp.fullName.toLowerCase().includes(lowerKw)` và **8b** `emp.staffCode === kw` (4 điều kiện con, 8 giá trị Đ/S).

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|Đ| n3[3]
    n2 -->|S| n456["4,5,6"]
    n456 --> n7{7}
    n7 -->|Đ| n8a{"8a: tên chứa lowerKw"}
    n7 -->|S| n10[10]
    n8a -->|Đ| n9[9]
    n8a -->|S| n8b{"8b: mã = kw"}
    n8b -->|Đ| n9
    n8b -->|S| n7
    n9 --> n7
    n3 --> E(((end)))
    n10 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2 | `!kw` | WB_UC1.29_02 | WB_UC1.29_01, 05, 06 |
| 7 | còn hồ sơ trong `employees` | WB_UC1.29_01, 05, 06 | WB_UC1.29_01, 05, 06 |
| 8a | `emp.fullName.toLowerCase().includes(lowerKw)` | WB_UC1.29_01, 06 | WB_UC1.29_01, 05, 06 |
| 8b | `emp.staffCode === kw` | WB_UC1.29_05 | WB_UC1.29_01, 05, 06 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.29_01 | start → 1 → 2 → 4,5,6 → 7 → 8a → 9 → 7 → 8a → 8b → 7 → 10 → end | `keyword` = "Nguyễn", Khoa CNTT | `{ total: 1, items: [CB2025101] }` | Đúng như mong đợi |
| WB_UC1.29_02 | start → 1 → 2 → 3 → end | `keyword` = "", Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi |
| WB_UC1.29_05 | start → 1 → 2 → 4,5,6 → 7 → (8a → 8b → 7)×2 → 8a → 8b → 9 → 7 → (8a → 8b → 7)×4 → 10 → end | `keyword` = "CB2025103", tất cả ĐV | `{ total: 1, items: [CB2025103] }` | Đúng như mong đợi |
| WB_UC1.29_06 | start → 1 → 2 → 4,5,6 → 7 → 8a → 9 → (7 → 8a → 8b)×3 → 7 → 8a → 9 → (7 → 8a → 8b)×2 → 7 → 10 → end | `keyword` = "nguyễn", tất cả ĐV | `{ total: 2, items: [CB2025101, CB2025105] }` | Đúng như mong đợi |

*Kết luận C3:* bộ **{WB_UC1.29_01, WB_UC1.29_02, WB_UC1.29_05}** (kèm `WB_UC1.29_06`) đạt **8/8 giá trị điều kiện con = 100%**.

**g) Kiểm thử vòng lặp (`for` ở câu 7)**

Giả thiết bộ môn có tối đa **n = 5** nhân sự, k = 3 (`(8 → 9 → 7)×m` là thân vòng lặp chạy m lần).

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| tcl0 | start → 1 → 2 → 4,5,6 → 7 → 10 → end | Đơn vị có 0 hồ sơ | `{ total: 0, items: [] }` | Đúng như mong đợi |
| tcl1 | start → 1 → 2 → 4,5,6 → 7 → 8 → 9 → 7 → 10 → end | Đơn vị có 1 hồ sơ | `total = 1` | Đúng như mong đợi |
| tcl2 | start → 1 → 2 → 4,5,6 → 7 → (8 → 9 → 7)×2 → 10 → end | Đơn vị có 2 hồ sơ | `total = 2` | Đúng như mong đợi |
| tclk (k = 3) | start → 1 → 2 → 4,5,6 → 7 → (8 → 9 → 7)×3 → 10 → end | Đơn vị có 3 hồ sơ | `total = 3` | Đúng như mong đợi |
| tcl(n−1) | start → 1 → 2 → 4,5,6 → 7 → (8 → 9 → 7)×4 → 10 → end | Đơn vị có 4 hồ sơ | `total = 4` | Đúng như mong đợi |
| tcln | start → 1 → 2 → 4,5,6 → 7 → (8 → 9 → 7)×5 → 10 → end | Đơn vị có 5 hồ sơ | `total = 5` | Đúng như mong đợi |
| tcl(n+1) | start → 1 → 2 → 4,5,6 → 7 → (8 → 9 → 7)×6 → 10 → end | Đơn vị có 6 hồ sơ | `total = 6` | Đúng như mong đợi |

*Kết luận vòng lặp:* bộ 7 ca **{tcl0 … tcl(n+1)}** phủ đủ 0, 1, 2, 3, 4, 5, 6 lần lặp.

**h) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* gồm **12 đỉnh** (đỉnh `1` là `def` của `keyword, orgUnitId`; câu 7 tách thành đỉnh `8` và đỉnh `9`):

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `keyword`, `orgUnitId` – def tham số |
| 2 | `const kw = cleanStr(keyword)` (câu 1) |
| 3 | `if (!kw)` (câu 2) |
| 4 | `throw new Error("Vui lòng nhập từ khóa tìm kiếm")` (câu 3) |
| 5 | `const employees = await db.findEmployees(orgUnitId)` (câu 4) |
| 6 | `const lowerKw = kw.toLowerCase()` (câu 5) |
| 7 | `const result = []` (câu 6) |
| 8 | `for (… of employees)` – còn phần tử? (câu 7) |
| 9 | `emp` = phần tử kế tiếp của `employees` (câu 7) |
| 10 | `if (emp.fullName.toLowerCase().includes(lowerKw) \|\| emp.staffCode === kw)` (câu 8) |
| 11 | `result.push(emp)` (câu 9) |
| 12 | `return { total: result.length, items: result }` (câu 10) |

```mermaid
flowchart TD
    n1["1: keyword, orgUnitId"] --> n2["2: kw = cleanStr()"]
    n2 --> n3{"3: Null"}
    n3 -->|"!kw"| n4(["4: throw"])
    n3 -->|"~(!kw)"| n5["5: employees = findEmployees(orgUnitId)"]
    n5 --> n6["6: lowerKw = toLowerCase()"]
    n6 --> n7["7: result = []"]
    n7 --> n8{"8: Null"}
    n8 -->|"còn phần tử"| n9["9: emp = phần tử kế tiếp"]
    n8 -->|"~(còn phần tử)"| n12(["12: return"])
    n9 --> n10{"10: Null"}
    n10 -->|"khớp tên | mã"| n11["11: result.push(emp)"]
    n10 -->|"~(khớp tên | mã)"| n8
    n11 --> n8
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {keyword, orgUnitId} | {} |
| 2 | {kw} | {keyword} |
| 5 | {employees} | {orgUnitId} |
| 6 | {lowerKw} | {kw} |
| 7 | {result} | {} |
| 9 | {emp} | {employees} |
| 11 | {result} | {result, emp} |
| 12 | {} | {result} |
| 3, 4, 8, 10 | {} | {} |

*Bảng 2 – điều kiện và p-use trên các cạnh rẽ nhánh:*

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (3, 4) / (3, 5) | `!kw` / `~(!kw)` | {kw} |
| (8, 9) / (8, 12) | còn phần tử / hết phần tử | {employees} |
| (10, 11) / (10, 8) | khớp tên hoặc mã / ngược lại | {emp, lowerKw, kw} |

*Các cặp def – use và du-path theo 7 biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | `keyword` | 1 | c-use đỉnh 2 | `1-2` |
| 2 | `orgUnitId` | 1 | c-use đỉnh 5 | `1-2-3-5` |
| 3 | `kw` | 2 | p-use `(3,4)` / `(3,5)` | `2-3-4` / `2-3-5` |
| 4 | `kw` | 2 | c-use đỉnh 6 | `2-3-5-6` |
| 5 | `kw` | 2 | p-use `(10,11)` / `(10,8)` | `2-3-5-6-7-8-9-10-11` / `2-3-5-6-7-8-9-10-8` |
| 6 | `employees` | 5 | c-use đỉnh 9; p-use `(8,9)` / `(8,12)` | `5-6-7-8-9` / `5-6-7-8-12` |
| 7 | `lowerKw` | 6 | p-use `(10,11)` / `(10,8)` | `6-7-8-9-10-11` / `6-7-8-9-10-8` |
| 8 | `result` | 7 | c-use đỉnh 11 / đỉnh 12 | `7-8-9-10-11` / `7-8-12` |
| 9 | `result` | 11 | c-use đỉnh 11 / đỉnh 12 | `11-8-9-10-11` / `11-8-12` |
| 10 | `emp` | 9 | c-use đỉnh 11; p-use `(10,11)` / `(10,8)` | `9-10-11` / `9-10-8` |

*Complete-path:*
- **P1** = `1-2-3-4`
- **P2** = `1-2-3-5-6-7-8-12`
- **P3** = `1-2-3-5-6-7-8-9-10-11-8-9-10-8-12`
- **P4** = `1-2-3-5-6-7-8-9-10-8-9-10-11-8-9-10-11-8-12`

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `keyword` | {P1} (`1-2`) | {P1} (`2`) | không có `p-use` | {P1} (`1-2`) |
| `orgUnitId` | {P2} (`1-2-3-5`) | {P2} (`5`) | không có `p-use` | {P2} (`1-2-3-5`) |
| `kw` | {P1} (`2-3-4`) | {P2} (`6`) | {P1, P3, P4} | {P1, P3, P4} (`P4` phủ `2-3-5-6-7-8-9-10-8`) |
| `employees` | {P3} (`5-6-7-8-9`) | {P3} (`9`) | {P2, P3} | {P2, P3} |
| `lowerKw` | {P3} (`6-7-8-9-10-11`) | không có `c-use` | {P3, P4} | {P3, P4} (`P4` phủ `6-7-8-9-10-8`) |
| `result` | {P3} (`def 7` và `def 11`) | {P2, P4} | không có `p-use` | {P2, P3, P4} (`P4` phủ `11-8-9-10-11` & `11-8-12`) |
| `emp` | {P3} (`9-10-11`) | {P3} (`11`) | {P3} | {P3} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `!kw` | `keyword` = `""`, Khoa CNTT |
| P2 | `kw && employees = []` | `keyword` = `"Nguyễn"`, Khoa Môi trường |
| P3 | `kw && employees = [e1, e2] && khớp(e1) && ~khớp(e2)` | `keyword` = `"Nguyễn"`, Khoa CNTT |
| P4 | `kw && employees = [e1, e2, e3] && ~khớp(e1) && khớp(e2) && khớp(e3)` | `keyword` = `"Thị"`, Khoa Kinh tế |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.29_01 | P1 | `keyword` = `""`, Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi | All-defs & All-c-uses `keyword`; p-use `(3,4)` `kw` |
| DF_UC1.29_02 | P2 | `keyword` = `"Nguyễn"`, Khoa Môi trường | `{ total: 0, items: [] }` | Đúng như mong đợi | All-defs & All-c-uses `orgUnitId`; c-use `6` `kw`; `(8,12)` `employees`; `7-8-12` `result` |
| DF_UC1.29_03 | P3 | `keyword` = `"Nguyễn"`, Khoa CNTT | `{ total: 1, items: [CB2025101] }` | Đúng như mong đợi | All-defs/c-uses/p-uses `employees, emp`; `(10,11)` `kw, lowerKw`; `7-…-11` `result` |
| DF_UC1.29_04 | P4 | `keyword` = `"Thị"`, Khoa Kinh tế | `{ total: 2, items: [CB2025104, CB2025105] }` | Đúng như mong đợi | `11-8-9-10-11`, `11-8-12` (`result`); `2-…-10-8` (`kw`), `6-…-10-8` (`lowerKw`) |

*Kết luận dòng dữ liệu:* bộ 4 ca **{DF_UC1.29_01 … DF_UC1.29_04}** đạt **All-du-paths** cho cả 7 biến.

---

#### Kiểm thử đơn vị

*Đơn vị kiểm thử (mã đầy đủ theo đặc tả, không phải backend HRMS):* `searchEmployees()` (UC 1.29), `createEmployee()` (UC 1.31), `terminateEmployee()` (UC 1.33). Lớp truy cập CSDL được thay bằng stub.

Mã của 3 hàm được **chép nguyên văn từ mục a) của phần kiểm thử hộp trắng** (cùng đánh số câu lệnh). Các hàm xử lý thuần trong `src/employees/helpers.ts` (`cleanStr`, `rawStr`, `isValidFullName`, `isValidDate`, `isValidEmail`, `isValidPhone`, `isImageFile`, `isPdfFile`, `missingRequiredOtherField`, `missingForeignField`, `buildEmployeePayload`) dùng bản cài đặt thật theo đặc tả; theo quy ước hộp trắng, mỗi lời gọi chỉ là một câu lệnh và vitest chỉ đo bao phủ trên `*.service.ts`.

Cách dẫn ra bộ test: **mỗi đường đi `WB_UC` / `DF_UC` ở phần hộp trắng ứng với đúng một test**, còn **dữ liệu đầu vào và kết quả mong đợi lấy từ bảng ca kiểm thử hộp đen** (cột *Dữ liệu kiểm thử* và *Kết quả mong đợi*).

*Phần dùng chung của tệp kiểm thử:*

```ts
import { beforeEach, describe, expect, test, vi } from "vitest";
import { db } from "../src/employees/db";
import { createEmployee, searchEmployees, terminateEmployee } from "../src/employees/employees.service";

vi.mock("../src/employees/db");

// Hồ sơ mẫu lấy từ "CSDL mẫu" của bảng ca kiểm thử hộp đen UC 1.29 / UC 1.33.
const AN = { id: "e-101", fullName: "Nguyễn Văn An", staffCode: "CB2025101", orgUnitId: "u-cntt", workStatus: "working", contractStatus: "valid", isManager: true };
const DUC = { id: "e-102", fullName: "Trần Minh Đức", staffCode: "CB2025102", orgUnitId: "u-cntt", workStatus: "working", contractStatus: "renewal", isManager: false };
const CUONG = { id: "e-103", fullName: "Lê Văn Cường", staffCode: "CB2025103", orgUnitId: "u-kt", workStatus: "working", contractStatus: "valid", isManager: false };
const DUNG = { id: "e-104", fullName: "Phạm Thị Dung", staffCode: "CB2025104", orgUnitId: "u-kt", workStatus: "pending", contractStatus: "none", isManager: false };
const HOA = { id: "e-105", fullName: "Nguyễn Thị Hoa", staffCode: "CB2025105", orgUnitId: "u-kt", workStatus: "terminated", contractStatus: "expired", isManager: false };
const LONG = { id: "e-107", fullName: "Lê Hoàng Long", staffCode: "CB2025107", orgUnitId: "u-bmth", workStatus: "working", contractStatus: "valid", isManager: false };
const MAI = { id: "e-108", fullName: "Vũ Thị Mai", staffCode: "CB2025108", orgUnitId: "u-bmth", workStatus: "working", contractStatus: "expired", isManager: false };
const TAT_CA = [AN, DUC, CUONG, DUNG, HOA, LONG, MAI];

// Dữ liệu chuẩn của bảng ca kiểm thử hộp đen UC 1.31.
const HS_STD = {
  fullName: "Lê Hoàng Long",
  dob: "1985-05-15",
  gender: "NAM",
  nationalId: "001085012399",
  email: "long.lh@tlu.edu.vn",
  phone: "0987650001",
  hometown: "Nam Định",
  address: "175 Tây Sơn",
  familyMembers: [{ relation: "Cha", fullName: "Lê Văn Hùng" }],
  bankName: "Vietcombank",
  bankAccount: "0011001234567",
  unionInfo: "26/03/2001",
  portraitFile: "chan_dung.jpg",
  educationLevel: "Thạc sĩ",
  degreePdf: "bang_ths.pdf",
  salaryGrade: "2,34",
  workHistories: [{ workplace: "Trường ĐH Bách khoa Hà Nội", from: "2008-09-01", to: "2012-09-01" }],
  certificates: [{ name: "Chứng chỉ tiếng Anh B2", issuedBy: "British Council", issuedOn: "2024-05-10", expiresOn: "2026-05-10", pdfFile: "cc_b2.pdf" }],
  isForeigner: false,
  orgUnitId: "u-cntt",
};
const FOREIGN_STD = {
  isForeigner: true,
  visaNo: "VN2026777",
  visaExpiry: "2028-06-30",
  passportNo: "C7654321",
  passportExpiry: "2028-06-30",
  workPermitNo: "LD-2026-101",
  workPermitExpiry: "2028-06-30",
  workPermitPdf: "gpld_anna.pdf",
};
const CCCD_DA_CO = "034088034567"; // CCCD của CB2025103 Lê Văn Cường

function givenUnitEmployees() {
  vi.mocked(db.findEmployees).mockImplementation(async (unitId) => (unitId ? TAT_CA.filter((e) => e.orgUnitId === unitId) : TAT_CA));
}

function nguyenEmployees(n: number) {
  return Array.from({ length: n }, (_, i) => ({ id: `e-${i}`, fullName: `Nguyễn Văn ${i + 1}`, staffCode: `CB20260${10 + i}` }));
}

function givenEmployeeData({ cccdDaCo = [CCCD_DA_CO], maTiepTheo = "CB2026015" } = {}) {
  vi.mocked(db.findByNationalId).mockImplementation(async (id) => (cccdDaCo.includes(id) ? { nationalId: id } : undefined));
  vi.mocked(db.findOrgUnit).mockImplementation(async (id) => {
    if (id === "u-cntt") return { id, unitName: "Khoa CNTT", status: "active" };
    if (id === "u-dissolved") return { id, unitName: "Trung tâm cũ", status: "dissolved" };
    return undefined;
  });
  vi.mocked(db.nextStaffCode).mockResolvedValue(maTiepTheo);
  vi.mocked(db.insertEmployee).mockImplementation(async (data) => ({ id: "e-new", ...data }));
}

function givenEmployees(...emps: any[]) {
  vi.mocked(db.findEmployee).mockImplementation(async (id) => emps.find((e) => e.id === id));
}

beforeEach(() => {
  vi.resetAllMocks();
});
```

- `AN`, `DUC`, `CUONG`, `DUNG`, `HOA`, `LONG`, `MAI` là 7 hồ sơ của **CSDL mẫu trong bảng ca kiểm thử hộp đen** UC 1.29 / UC 1.33.
- `givenUnitEmployees()` dựng stub `db.findEmployees` theo bộ lọc đơn vị X2 của UC 1.29; `nguyenEmployees(n)` tạo n hồ sơ họ Nguyễn cho kiểm thử vòng lặp.
- `HS_STD`, `FOREIGN_STD`, `CCCD_DA_CO` dựng dữ liệu chuẩn của bảng ca hộp đen UC 1.31; `givenEmployeeData(...)` dựng stub cho `findByNationalId`, `findOrgUnit`, `nextStaffCode`, `insertEmployee`.
- `givenEmployees(...)` dựng stub `db.findEmployee` cho UC 1.33.

*Đơn vị kiểm thử:* hàm `searchEmployees(keyword, orgUnitId)`; mã kiểm thử nằm trong khối `describe("searchEmployees …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (chép từ mục a) phần hộp trắng UC 1.29, cùng 10 câu lệnh)

```ts
export async function searchEmployees(keyword: string, orgUnitId?: string) {
  const kw = cleanStr(keyword);                                    // 1
  if (!kw)                                                         // 2
    throw new Error("Vui lòng nhập từ khóa tìm kiếm");             // 3
  const employees = await db.findEmployees(orgUnitId);             // 4
  const lowerKw = kw.toLowerCase();                                // 5
  const result = [];                                               // 6
  for (const emp of employees) {                                   // 7
    if (emp.fullName.toLowerCase().includes(lowerKw) || emp.staffCode === kw) // 8
      result.push(emp);                                            // 9
  }
  return { total: result.length, items: result };                  // 10
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm tham số `keyword`, `orgUnitId` và **giá trị stub trả về** ở câu 4 (`db.findEmployees(orgUnitId)`). *Đầu ra của đơn vị* là `{ total, items }` (câu 10) hoặc lỗi `throw` (câu 3); tác dụng phụ: khi từ khóa rỗng hoặc toàn khoảng trắng, `db.findEmployees` **không** được gọi.

| Điểm quyết định | Đầu vào làm điều kiện Đúng (tham số + stub) | Đầu ra khi Đúng | Ca Đúng | Ca Sai |
| :--- | :--- | :--- | :--- | :--- |
| 2 `!kw` | `keyword = ""` hoặc `"   "` | Câu 3: "Vui lòng nhập từ khóa tìm kiếm" | UT_UC1.29_02, 07 | UT_UC1.29_01, 03..06, 08, tcl* |
| 7 còn phần tử `employees` | `findEmployees` trả ≥ 1 hồ sơ | Vào thân lặp kiểm tra từng `emp` | UT_UC1.29_01, 04..06, 08, tcl1.. | UT_UC1.29_03, tcl0 |
| 8a `includes(lowerKw)` | `fullName` chứa `lowerKw` (`"Nguyễn"`, `"nguyễn"`, `"Thị"`) | Câu 9: thêm `emp` vào `result` | UT_UC1.29_01, 06, 08, tcl1.. | UT_UC1.29_04, 05 |
| 8b `staffCode === kw` | `keyword = "CB2025103"` ⇒ khớp chính xác mã `CUONG` | Câu 9: thêm `emp` vào `result` | UT_UC1.29_05 | UT_UC1.29_04 |

Bộ test phủ đủ 4 đường cơ sở + C3 (`WB_UC1.29_01..06`), biến thể chỉ khoảng trắng (`UT_UC1.29_07`), 7 ca vòng lặp (`tcl0..tcl(n+1)`) và ca dòng dữ liệu `DF_UC1.29_04` (`UT_UC1.29_08` – hai hồ sơ khớp liên tiếp cuối danh sách), giữ nguyên **C1 = C2 = C3 = 100%** và **All-du-paths**.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng / nguồn | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số) | Giá trị stub quyết định nhánh | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.29_01 | WB_UC1.29_01 | TC_UC1.29_05 | `keyword = "Nguyễn"`, `orgUnitId = "u-cntt"` | `findEmployees("u-cntt") → [AN, DUC]` | `{ total: 1, items: [AN] }` | Đạt |
| UT_UC1.29_02 | WB_UC1.29_02 | TC_UC1.29_01 | `keyword = ""`, không chọn ĐV | Không gọi `findEmployees` | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đạt |
| UT_UC1.29_03 | WB_UC1.29_03 | TC_UC1.29_03 | `keyword = "Nguyễn"`, `orgUnitId = "u-mt"` | `findEmployees("u-mt") → []` | `{ total: 0, items: [] }` | Đạt |
| UT_UC1.29_04 | WB_UC1.29_04 | TC_UC1.29_02 | `keyword = "Trịnh Xuân Quang"` | `findEmployees → 5 hồ sơ` (không khớp) | `{ total: 0, items: [] }` | Đạt |
| UT_UC1.29_05 | WB_UC1.29_05 | TC_UC1.29_07 | `keyword = "CB2025103"` | `findEmployees → 5 hồ sơ` (`CUONG` khớp mã) | `{ total: 1, items: [CUONG] }` | Đạt |
| UT_UC1.29_06 | WB_UC1.29_06 | TC_UC1.29_06 | `keyword = "nguyễn"` | `findEmployees → 5 hồ sơ` (`AN, HOA`) | `{ total: 2, items: [AN, HOA] }` | Đạt |
| UT_UC1.29_07 | WB_UC1.29_02 (`2 Đ`) | TC_UC1.29_10 | `keyword = "   "` | Không gọi `findEmployees` | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đạt |
| UT_UC1.29_08 | DF_UC1.29_04 | – (bổ sung DFG) | `keyword = "Thị"`, `orgUnitId = "u-kt"` | `findEmployees("u-kt") → [CUONG, DUNG, HOA]` | `{ total: 2, items: [DUNG, HOA] }` | Đạt |
| UT_UC1.29_tcl0…tcl(n+1) | tcl0…tcl(n+1) (7 ca) | – (bổ sung WB) | `keyword = "Nguyễn"`, `n = 0…6` | `findEmployees → nguyenEmployees(n)` | `res.total = n` (7/7 ca đạt) | Đạt |

**d) Mã kiểm thử**

```ts
describe("searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự", () => {
  test("UT_UC1.29_01 Test_SearchEmployees_KhopHoTen_TraVe1HoSo", async () => {
    // WB_UC1.29_01 – Dữ liệu: TC_UC1.29_05
    givenUnitEmployees();
    const res = await searchEmployees("Nguyễn", "u-cntt");
    expect(res).toEqual({ total: 1, items: [AN] });
  });

  test("UT_UC1.29_02 Test_SearchEmployees_TuKhoaRong_BaoLoi", async () => {
    // WB_UC1.29_02 – Dữ liệu: TC_UC1.29_01
    givenUnitEmployees();
    await expect(searchEmployees("", undefined)).rejects.toThrow("Vui lòng nhập từ khóa tìm kiếm");
    expect(db.findEmployees).not.toHaveBeenCalled();
  });

  test("UT_UC1.29_03 Test_SearchEmployees_DonViKhongCoHoSo_TraVeRong", async () => {
    // WB_UC1.29_03 – Dữ liệu: TC_UC1.29_03
    givenUnitEmployees();
    const res = await searchEmployees("Nguyễn", "u-mt");
    expect(res).toEqual({ total: 0, items: [] });
  });

  test("UT_UC1.29_04 Test_SearchEmployees_KhongKhopTenVaMa_TraVeRong", async () => {
    // WB_UC1.29_04 – Dữ liệu: TC_UC1.29_02
    givenUnitEmployees();
    const res = await searchEmployees("Trịnh Xuân Quang", undefined);
    expect(res).toEqual({ total: 0, items: [] });
  });

  test("UT_UC1.29_05 Test_SearchEmployees_KhopMaCanBo_TraVe1HoSo", async () => {
    // WB_UC1.29_05 – Dữ liệu: TC_UC1.29_07
    givenUnitEmployees();
    const res = await searchEmployees("CB2025103", undefined);
    expect(res).toEqual({ total: 1, items: [CUONG] });
  });

  test("UT_UC1.29_06 Test_SearchEmployees_TuKhoaChuThuong_KhongPhanBietHoaThuong", async () => {
    // WB_UC1.29_06 – Dữ liệu: TC_UC1.29_06
    givenUnitEmployees();
    const res = await searchEmployees("nguyễn", undefined);
    expect(res).toEqual({ total: 2, items: [AN, HOA] });
  });

  test("UT_UC1.29_07 Test_SearchEmployees_TuKhoaChiKhoangTrang_BaoLoi", async () => {
    // WB_UC1.29_07 – Dữ liệu: TC_UC1.29_10
    givenUnitEmployees();
    await expect(searchEmployees("   ", undefined)).rejects.toThrow("Vui lòng nhập từ khóa tìm kiếm");
    expect(db.findEmployees).not.toHaveBeenCalled();
  });

  test("UT_UC1.29_08 Test_SearchEmployees_HaiHoSoKhopLienTiepCuoiDanhSach_DuPath", async () => {
    // DF4 – bổ sung từ hộp trắng (Kiểm thử dòng dữ liệu All-du-paths)
    givenUnitEmployees();
    const res = await searchEmployees("Thị", "u-kt");
    expect(res).toEqual({ total: 2, items: [DUNG, HOA] });
  });

  test.each([
    ["UT_UC1.29_tcl0", "VongLap_0_HoSo", 0],
    ["UT_UC1.29_tcl1", "VongLap_1_HoSo", 1],
    ["UT_UC1.29_tcl2", "VongLap_2_HoSo", 2],
    ["UT_UC1.29_tclk", "VongLap_3_HoSo", 3],
    ["UT_UC1.29_tcl(n-1)", "VongLap_4_HoSo", 4],
    ["UT_UC1.29_tcln", "VongLap_5_HoSo", 5],
    ["UT_UC1.29_tcl(n+1)", "VongLap_6_HoSo", 6],
  ])("%s Test_SearchEmployees_%s", async (_code, _desc, n) => {
    const sample = nguyenEmployees(n);
    vi.mocked(db.findEmployees).mockResolvedValue(sample);
    const res = await searchEmployees("Nguyễn", "u-bm");
    expect(res.total).toBe(n);
    expect(res.items).toEqual(sample);
  });
});
```

**e) Giải thích mã:** mọi ca đều thiết lập stub bằng `givenUnitEmployees()` / `db.findEmployees` (Arrange), gọi `searchEmployees(...)` (Act), và khẳng định kết quả trả về hoặc lỗi `throw` + `not.toHaveBeenCalled()` (Assert).

#### Kiểm thử tự động

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.29-tim-kiem-ho-so.spec.ts`. Trong 12 ca hộp đen đã thiết kế: **8 đạt / 4 không đạt / 0 chưa có kết quả** trong báo cáo chạy (tỷ lệ đạt 66,7%).

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.29_01 | Từ khóa để trống | Từ khóa: *(rỗng)*; Đơn vị: Tất cả đơn vị | Báo "Vui lòng nhập từ khóa tìm kiếm"; danh sách vẫn hiển thị đủ 7 hồ sơ, kể cả CB2025105 "Đã thôi việc". | `TC_UC1.29_01` (mục b) |
| TC_UC1.29_02 | Từ khóa không khớp hồ sơ nào | Từ khóa: `Trịnh Xuân Quang`; Đơn vị: Tất cả đơn vị | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." | `TC_UC1.29_02` (mục b) |
| TC_UC1.29_03 | Đơn vị chưa có hồ sơ nào | Đơn vị: `Khoa Môi trường`; Từ khóa: `Nguyễn` | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." (dù toàn trường có hồ sơ họ Nguyễn). | `TC_UC1.29_03` (mục b) |
| TC_UC1.29_04 | Tìm theo họ tên đầy đủ – danh nghĩa | Từ khóa: `Nguyễn Văn An`; Đơn vị: Tất cả đơn vị | Hiển thị đúng 1 hồ sơ CB2025101 Nguyễn Văn An, đủ 11 cột; danh sách cập nhật ngay khi gõ. | `TC_UC1.29_04` (mục b) |
| TC_UC1.29_05 | Tìm một phần họ tên trong một đơn vị | Đơn vị: `Khoa CNTT`; Từ khóa: `Nguyễn` | Hiển thị đúng 1 hồ sơ CB2025101; không hiện CB2025105 Nguyễn Thị Hoa (thuộc Khoa Kinh tế). | `TC_UC1.29_05` (mục b) |
| TC_UC1.29_06 | Từ khóa viết thường, khác chữ hoa trong họ tên | Từ khóa: `nguyễn`; Đơn vị: Tất cả đơn vị | Hiển thị 2 hồ sơ CB2025101 Nguyễn Văn An và CB2025105 Nguyễn Thị Hoa ("Đã thôi việc" vẫn được tìm thấy). | `TC_UC1.29_06` (mục b) |
| TC_UC1.29_07 | Phòng TCKT tìm theo mã cán bộ | Từ khóa: `CB2025103`; Đơn vị: Tất cả đơn vị | Hiển thị đúng 1 hồ sơ CB2025103 Lê Văn Cường. | `TC_UC1.29_07` (mục b) |
| TC_UC1.29_08 | Từ khóa là một phần Mã cán bộ | Từ khóa: `CB20251`; Đơn vị: Tất cả đơn vị | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." (Mã phải trùng toàn bộ; không hiện CB2025101…CB2025108). | `TC_UC1.29_08` (mục b) |
| TC_UC1.29_09 | Mã cán bộ viết chữ thường | Từ khóa: `cb2025103`; Đơn vị: Tất cả đơn vị | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." *(giả định: Mã so khớp phân biệt hoa thường)*. | `TC_UC1.29_09` (mục b) |
| TC_UC1.29_10 | Từ khóa chỉ gồm khoảng trắng | Từ khóa: `"   "` (3 dấu cách); Đơn vị: Tất cả đơn vị | Báo "Vui lòng nhập từ khóa tìm kiếm"; danh sách vẫn hiển thị đủ 7 hồ sơ *(giả định: chỉ khoảng trắng coi như để trống)*. | `TC_UC1.29_10` (mục b) |
| TC_UC1.29_11 | Họ tên gõ không dấu (dựa trên kinh nghiệm) | Từ khóa: `nguyen`; Đơn vị: Tất cả đơn vị | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." *(giả định: không bỏ dấu khi so khớp)*. | `TC_UC1.29_11` (mục b) |
| TC_UC1.29_12 | Lọc đơn vị cha không gồm hồ sơ của đơn vị con | Đơn vị: `Khoa CNTT`; Từ khóa: `Lê Hoàng Long` | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." (CB2025107 thuộc Bộ môn Tin học – đơn vị con – không được so khớp; *giả định*). | `TC_UC1.29_12` (mục b) |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.29: TÌM KIẾM HỒ SƠ NHÂN SỰ (Ngô Quang Tùng)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.29_01 … TC_UC1.29_12.
import type { Page } from "@playwright/test";
import { sql } from "./support/db";
import { resetSampleStaff } from "./support/employees";
import { expect, expectMessage, login, loginTccb, test } from "./support/fixtures";

const EMPTY = "Không tìm thấy hồ sơ phù hợp.";
const rows = (page: Page) => page.locator("tbody tr");

/** Chọn bộ lọc Đơn vị công tác (mặc định "Tất cả đơn vị"). */
async function chooseUnit(page: Page, unit: string) {
  const input = page.getByPlaceholder("Đơn vị công tác");
  await input.click();
  await input.fill(unit);
  await page.getByRole("option", { name: unit, exact: true }).click();
}

/** Gõ từ khóa – KHÔNG nhấn Enter: danh sách phải cập nhật ngay khi gõ. */
async function typeKeyword(page: Page, keyword: string) {
  await page.getByPlaceholder("Tìm theo họ tên, mã, CCCD, email, SĐT").fill(keyword);
}

/** Mã cán bộ của các dòng kết quả (khi danh sách không rỗng). */
const codes = async (page: Page) => (await rows(page).locator("td:first-child").allInnerTexts()).map((s) => s.trim());

test.describe("UC 1.29 – Tìm kiếm hồ sơ nhân sự", () => {
  test.beforeAll(async () => {
    await resetSampleStaff(); // CSDL mẫu ở đầu mục
  });

  test.beforeEach(async ({ page }, info) => {
    if (!info.title.startsWith("TC_UC1.29_07")) {
      await loginTccb(page); // mặc định đăng nhập Phòng TCCB
      await page.goto("/employees");
      await expect(rows(page).first()).toBeVisible();
    }
  });

  test("TC_UC1.29_01 – Từ khóa để trống", async ({ page }) => {
    await typeKeyword(page, "");
    await page.getByPlaceholder("Tìm theo họ tên, mã, CCCD, email, SĐT").press("Enter");
    await expectMessage(page, "Vui lòng nhập từ khóa tìm kiếm");
    // Danh sách vẫn hiển thị đủ mọi hồ sơ (CSDL kiểm thử có thêm hồ sơ của các UC khác), kể cả CB2025105 "Đã thôi việc"
    const [{ n }] = await sql("select count(*)::int n from employees");
    await expect(page.getByText(new RegExp(`/ ${n} hồ sơ`))).toBeVisible();
    await typeKeyword(page, "CB2025105");
    await expect(rows(page).filter({ hasText: "CB2025105" })).toHaveCount(1);
  });

  test("TC_UC1.29_02 – Từ khóa không khớp hồ sơ nào", async ({ page }) => {
    await typeKeyword(page, "Trịnh Xuân Quang");
    await expect(page.getByText(EMPTY)).toBeVisible();
  });

  test("TC_UC1.29_03 – Đơn vị chưa có hồ sơ nào", async ({ page }) => {
    await chooseUnit(page, "Khoa Môi trường");
    await typeKeyword(page, "Nguyễn");
    await expect(page.getByText(EMPTY)).toBeVisible();
  });

  test("TC_UC1.29_04 – Tìm theo họ tên đầy đủ – danh nghĩa", async ({ page }) => {
    await typeKeyword(page, "Nguyễn Văn An");
    await expect(rows(page)).toHaveCount(1);
    await expect(rows(page).first()).toContainText("CB2025101");
    await expect(rows(page).first()).toContainText("Nguyễn Văn An");
    // Đủ 11 cột thông tin (không kể cột "Thao tác")
    const headers = (await page.locator("thead th").allInnerTexts()).map((h) => h.trim()).filter((h) => h && h.toLowerCase() !== "thao tác");
    expect(headers, "11 cột thông tin").toHaveLength(11);
  });

  test("TC_UC1.29_05 – Tìm một phần họ tên trong một đơn vị", async ({ page }) => {
    await chooseUnit(page, "Khoa CNTT");
    await typeKeyword(page, "Nguyễn");
    await expect(rows(page)).toHaveCount(1);
    expect(await codes(page)).toEqual(["CB2025101"]);
  });

  test("TC_UC1.29_06 – Từ khóa viết thường, khác chữ hoa trong họ tên", async ({ page }) => {
    await typeKeyword(page, "nguyễn");
    await expect(rows(page)).toHaveCount(2);
    expect((await codes(page)).sort()).toEqual(["CB2025101", "CB2025105"]);
  });

  test("TC_UC1.29_07 – Phòng TCKT tìm theo mã cán bộ", async ({ page }) => {
    await login(page, "tckt_user", "tckt1234"); // Phòng TCKT
    await expect(page).not.toHaveURL(/\/login/);
    await page.goto("/employees");
    await expect(rows(page).first()).toBeVisible();
    await typeKeyword(page, "CB2025103");
    await expect(rows(page)).toHaveCount(1);
    await expect(rows(page).first()).toContainText("Lê Văn Cường");
  });

  test("TC_UC1.29_08 – Từ khóa là một phần Mã cán bộ", async ({ page }) => {
    await typeKeyword(page, "CB20251");
    await expect(page.getByText(EMPTY)).toBeVisible();
    await expect(rows(page).filter({ hasText: /CB20251\d\d/ })).toHaveCount(0);
  });

  test("TC_UC1.29_09 – Mã cán bộ viết chữ thường", async ({ page }) => {
    await typeKeyword(page, "cb2025103");
    await expect(page.getByText(EMPTY)).toBeVisible();
  });

  test("TC_UC1.29_10 – Từ khóa chỉ gồm khoảng trắng", async ({ page }) => {
    await typeKeyword(page, "   ");
    await page.getByPlaceholder("Tìm theo họ tên, mã, CCCD, email, SĐT").press("Enter");
    await expectMessage(page, "Vui lòng nhập từ khóa tìm kiếm");
    const [{ n }] = await sql("select count(*)::int n from employees");
    await expect(page.getByText(new RegExp(`/ ${n} hồ sơ`))).toBeVisible();
  });

  test("TC_UC1.29_11 – Họ tên gõ không dấu", async ({ page }) => {
    await typeKeyword(page, "nguyen");
    // CSDL kiểm thử có thêm hồ sơ seed tên không dấu ("Nguyen Van An"…) – các hồ sơ đó khớp đúng.
    // "Danh sách rỗng" xét trên 7 hồ sơ mẫu: không được hiện hồ sơ tên có dấu "Nguyễn".
    await expect(rows(page).first()).toBeVisible();
    await expect(rows(page).filter({ hasText: "Nguyễn" })).toHaveCount(0);
  });

  test("TC_UC1.29_12 – Lọc đơn vị cha không gồm hồ sơ của đơn vị con", async ({ page }) => {
    await chooseUnit(page, "Khoa CNTT");
    await typeKeyword(page, "Lê Hoàng Long");
    await expect(page.getByText(EMPTY)).toBeVisible();
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.29_01 | Không đạt | 10.0 | Không thấy thông báo "Vui lòng nhập từ khóa tìm kiếm". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.29_02 | Đạt | 4.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.29_03 | Đạt | 3.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.29_04 | Đạt | 3.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.29_05 | Đạt | 3.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.29_06 | Đạt | 3.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.29_07 | Đạt | 3.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.29_08 | Không đạt | 10.1 | expect(locator).toBeVisible() failed (Expected: visible; Received: <element(s) not found>) |
| TC_UC1.29_09 | Không đạt | 10.2 | expect(locator).toBeVisible() failed (Expected: visible; Received: <element(s) not found>) |
| TC_UC1.29_10 | Không đạt | 10.3 | Không thấy thông báo "Vui lòng nhập từ khóa tìm kiếm". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.29_11 | Đạt | 2.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.29_12 | Đạt | 3.8 | Đạt các kiểm tra trong kịch bản. |

**d) Các ca không đạt – đối chiếu mong đợi và thực tế** (4 ca)

| Mã ca | Kết quả mong đợi (bảng hộp đen) | Kết quả thực tế (hệ thống) |
| :--- | :--- | :--- |
| TC_UC1.29_01 | Báo "Vui lòng nhập từ khóa tìm kiếm"; danh sách vẫn hiển thị đủ 7 hồ sơ, kể cả CB2025105 "Đã thôi việc". | Không thấy thông báo "Vui lòng nhập từ khóa tìm kiếm". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.29_08 | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." (Mã phải trùng toàn bộ; không hiện CB2025101…CB2025108). | expect(locator).toBeVisible() failed (Expected: visible; Received: <element(s) not found>) |
| TC_UC1.29_09 | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." *(giả định: Mã so khớp phân biệt hoa thường)*. | expect(locator).toBeVisible() failed (Expected: visible; Received: <element(s) not found>) |
| TC_UC1.29_10 | Báo "Vui lòng nhập từ khóa tìm kiếm"; danh sách vẫn hiển thị đủ 7 hồ sơ *(giả định: chỉ khoảng trắng coi như để trống)*. | Không thấy thông báo "Vui lòng nhập từ khóa tìm kiếm". Hệ thống hiển thị: (không có thông báo nào) |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✘  202 UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_01 – Từ khóa để trống (10.0s)
  ✓  203 UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_02 – Từ khóa không khớp hồ sơ nào (4.0s)
  ✓  204 UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_03 – Đơn vị chưa có hồ sơ nào (3.9s)
  ✓  205 UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_04 – Tìm theo họ tên đầy đủ – danh nghĩa (3.3s)
  ✓  206 UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_05 – Tìm một phần họ tên trong một đơn vị (3.6s)
  ✓  207 UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_06 – Từ khóa viết thường, khác chữ hoa trong họ tên (3.0s)
  ✓  208 UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_07 – Phòng TCKT tìm theo mã cán bộ (3.3s)
  ✘  209 UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_08 – Từ khóa là một phần Mã cán bộ (10.1s)
  ✘  210 UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_09 – Mã cán bộ viết chữ thường (10.2s)
  ✘  211 UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_10 – Từ khóa chỉ gồm khoảng trắng (10.3s)
  ✓  212 UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_11 – Họ tên gõ không dấu (2.8s)
  ✓  213 UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_12 – Lọc đơn vị cha không gồm hồ sơ của đơn vị con (3.8s)
```

**Nhận xét – lỗi phát hiện**

- **TC_UC1.29_01:** kết quả mong đợi "đủ 7 hồ sơ" ứng với CSDL mẫu của bảng ca; CSDL kiểm thử tự động có thêm hồ sơ do các UC khác tạo, nên kịch bản so số dòng hiển thị với **toàn bộ** hồ sơ trong CSDL (cùng ý "để trống thì hiện đủ danh sách"). Hệ thống không có thông báo "Vui lòng nhập từ khóa tìm kiếm" – để trống từ khóa thì hiển thị toàn bộ danh sách (phần này đúng đặc tả).
- Các ca tìm theo họ tên đầy đủ, một phần họ tên, không phân biệt hoa thường, lọc theo đơn vị, tìm theo mã bằng tài khoản Phòng TCKT đều đạt; danh sách cập nhật ngay khi gõ, không cần nhấn Enter.
- **Ca bổ sung (TC_UC1.29_08–12):** tìm theo **một phần** Mã cán bộ và Mã viết thường vẫn ra kết quả (TC_08, 09 – hệ thống so khớp gần đúng, không phân biệt hoa thường); từ khóa chỉ gồm khoảng trắng không báo "Vui lòng nhập từ khóa tìm kiếm" (TC_10). TC_11: CSDL kiểm thử có thêm hồ sơ seed tên không dấu ("Nguyen Van An"), nên kịch bản chỉ xét 7 hồ sơ mẫu – không hồ sơ tên có dấu "Nguyễn" nào khớp với `nguyen` (đạt). Lọc đơn vị cha không gồm đơn vị con (TC_12, đạt). *(Lưu ý: trên giao diện HRMS, ô tìm kiếm gợi ý tìm thêm theo CCCD, email, SĐT, nhưng 12 ca kiểm thử bám đúng phạm vi đặc tả thu hẹp ở Họ tên và Mã cán bộ.)*

### Thêm mới Hồ sơ nhân sự (UC 1.31)

#### Đặc tả chức năng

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

#### Kiểm thử hộp đen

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

#### Kiểm thử hộp trắng

*Hàm được phân tích (mã đầy đủ theo đặc tả UC 1.31 – luồng chính biểu mẫu):* `createEmployee(data)` – kiểm tra lần lượt `X1–X10` theo thứ tự `RB2`, `RB3` (Người nước ngoài), đối chiếu trùng CCCD (`RB4`), đơn vị hoạt động (`X11`), sinh mã và ghi audit log (`RB5`). Điểm cuối API tham chiếu: `POST /api/employees`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function createEmployee(data) {
  const fullName = cleanStr(data.fullName);                              // 1
  if (!fullName)                                                         // 2
    throw new Error("Họ tên không được để trống");                       // 3
  if (!isValidFullName(fullName))                                        // 4
    throw new Error("Họ tên chỉ được chứa chữ cái và khoảng trắng");    // 5
  const dob = cleanStr(data.dob);                                        // 6
  if (!dob)                                                              // 7
    throw new Error("Ngày sinh không được để trống");                    // 8
  if (!isValidDate(dob))                                                 // 9
    throw new Error("Ngày không hợp lệ");                                // 10
  if (data.gender !== "NAM" && data.gender !== "NU")                     // 11
    throw new Error("Giới tính không được để trống");                    // 12
  const nationalId = rawStr(data.nationalId);                            // 13
  if (!nationalId || !/^\d{12}$/.test(nationalId))                       // 14
    throw new Error("Số CCCD/CMND không hợp lệ");                        // 15
  const email = cleanStr(data.email);                                    // 16
  if (!email)                                                            // 17
    throw new Error("Email không được để trống");                        // 18
  if (!isValidEmail(email))                                              // 19
    throw new Error("Email không hợp lệ");                               // 20
  const phone = cleanStr(data.phone);                                    // 21
  if (!phone)                                                            // 22
    throw new Error("SĐT liên hệ không được để trống");                  // 23
  if (!isValidPhone(phone))                                              // 24
    throw new Error("Số điện thoại không hợp lệ (chỉ được nhập số)");    // 25
  const missingOther = missingRequiredOtherField(data);                  // 26
  if (missingOther)                                                      // 27
    throw new Error(missingOther);                                       // 28
  if (!isImageFile(data.portraitFile))                                   // 29
    throw new Error("Ảnh chân dung phải là tệp .jpg hoặc .png");         // 30
  if (!isPdfFile(data.degreePdf))                                        // 31
    throw new Error("Bằng cấp phải là tệp PDF");                         // 32
  if (data.workHistories.length === 0)                                   // 33
    throw new Error("Quá trình công tác không được để trống");           // 34
  for (const job of data.workHistories) {                                // 35
    if (!cleanStr(job.workplace))                                        // 36
      throw new Error("Quá trình công tác không được để trống");         // 37
    if (!isValidDate(cleanStr(job.from)) || !isValidDate(cleanStr(job.to))) // 38
      throw new Error("Ngày không hợp lệ");                              // 39
    if (cleanStr(job.to) <= cleanStr(job.from))                          // 40
      throw new Error("Ngày kết thúc phải sau ngày bắt đầu");            // 41
  }
  if (data.certificates.length === 0)                                    // 42
    throw new Error("Thông tin chứng chỉ không được để trống");          // 43
  for (const cert of data.certificates) {                                // 44
    if (!cleanStr(cert.name) || !cleanStr(cert.issuedBy))                // 45
      throw new Error("Thông tin chứng chỉ không được để trống");        // 46
    if (!isValidDate(cleanStr(cert.issuedOn)) || !isValidDate(cleanStr(cert.expiresOn))) // 47
      throw new Error("Ngày không hợp lệ");                              // 48
    if (cleanStr(cert.expiresOn) < cleanStr(cert.issuedOn))              // 49
      throw new Error("Ngày hết hạn không được trước ngày cấp");         // 50
    if (!isPdfFile(cert.pdfFile))                                        // 51
      throw new Error("Chứng chỉ phải là tệp PDF");                      // 52
  }
  if (data.isForeigner) {                                                // 53
    const missingForeign = missingForeignField(data);                    // 54
    if (missingForeign)                                                  // 55
      throw new Error(missingForeign);                                   // 56
    if (!isValidDate(cleanStr(data.visaExpiry)) || !isValidDate(cleanStr(data.passportExpiry)) || !isValidDate(cleanStr(data.workPermitExpiry))) // 57
      throw new Error("Ngày không hợp lệ");                              // 58
    if (!isPdfFile(data.workPermitPdf))                                  // 59
      throw new Error("Giấy phép lao động phải là tệp PDF");             // 60
  }
  const dup = await db.findByNationalId(nationalId);                     // 61
  if (dup)                                                               // 62
    throw new Error("Số CCCD/CMND đã tồn tại");                          // 63
  if (data.orgUnitId) {                                                  // 64
    const unit = await db.findOrgUnit(data.orgUnitId);                   // 65
    if (!unit || unit.status !== "active")                               // 66
      throw new Error("Đơn vị không tồn tại");                           // 67
  }
  const staffCode = await db.nextStaffCode();                            // 68
  const emp = await db.insertEmployee(buildEmployeePayload(data, fullName, dob, email, phone, staffCode)); // 69
  await db.insertAuditLog(emp.id, "CREATE");                             // 70
  return emp;                                                            // 71
}
```

*Dữ liệu gốc `HS_STD`:* `fullName: "Lê Hoàng Long"`, `dob: "1985-05-15"`, `gender: "NAM"`, `nationalId: "001085012399"`, `email: "long.lh@tlu.edu.vn"`, `phone: "0987650001"`, đủ thông tin `X7`, 1 quá trình công tác `2008-09-01` → `2012-09-01`, 1 chứng chỉ hợp lệ `cc_b2.pdf`, `isForeigner: false`, `orgUnitId: "u-cntt"`. Tiền đề: CCCD `034088034567` đã có; Khoa CNTT (`active`) và `u-dissolved` (`dissolved`); mã sinh tiếp theo `CB2026015`.

*Đối chiếu mã nguồn với đặc tả (`RB1–RB6` và `X1–X12`):*
- `RB1` & `RB6` (`X12`): nút "Hủy" (`RB1`) đóng biểu mẫu trên UI; luồng Excel (`X12` / `RB6`) xử lý qua endpoint `/employees/import` tách khỏi hàm tạo đơn lẻ.
- `RB2` *(câu 1–52 – `X1–X9`)*: kiểm tra tuần tự `X1` (`1–5`), `X2` (`6–10`), `X3` (`11–12`), `X4(1)–(2)` (`13–15`), `X5` (`16–20`), `X6` (`21–25`), `X7` (`26–32`), `X8` (`33–41`), `X9` (`42–52`); gặp lỗi đầu tiên thì `throw` và dừng.
- `RB3` *(câu 53–60 – `X10`)*: chỉ khi `data.isForeigner` (`53`) mới kiểm tra 7 trường mở rộng, 3 ngày hết hạn và PDF GPLĐ (`54–60`); khi lưu (`69`), `buildEmployeePayload` loại bỏ các trường mở rộng nếu `isForeigner = false`.
- `RB4` & `X11` *(câu 61–67 – `X4(3)`, `X11`)*: kiểm tra trùng CCCD (`61–63`), rồi kiểm tra `orgUnitId` tồn tại và đang `"active"` (`64–67`).
- `RB5` *(câu 68–71)*: sinh `staffCode` (`68`), lưu hồ sơ (`69`), ghi audit log `CREATE` (`70`) và trả về `emp` (`71`).

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ"| n3[3]
    n2 -->|"S"| n4{4}
    n4 -->|"Đ"| n5[5]
    n4 -->|"S"| n6[6]
    n6 --> n7{7}
    n7 -->|"Đ"| n8[8]
    n7 -->|"S"| n9{9}
    n9 -->|"Đ"| n10[10]
    n9 -->|"S"| n11{11}
    n11 -->|"Đ"| n12[12]
    n11 -->|"S"| n13[13]
    n13 --> n14{14}
    n14 -->|"Đ"| n15[15]
    n14 -->|"S"| n16[16]
    n16 --> n17{17}
    n17 -->|"Đ"| n18[18]
    n17 -->|"S"| n19{19}
    n19 -->|"Đ"| n20[20]
    n19 -->|"S"| n21[21]
    n21 --> n22{22}
    n22 -->|"Đ"| n23[23]
    n22 -->|"S"| n24{24}
    n24 -->|"Đ"| n25[25]
    n24 -->|"S"| n26[26]
    n26 --> n27{27}
    n27 -->|"Đ"| n28[28]
    n27 -->|"S"| n29{29}
    n29 -->|"Đ"| n30[30]
    n29 -->|"S"| n31{31}
    n31 -->|"Đ"| n32[32]
    n31 -->|"S"| n33{33}
    n33 -->|"Đ"| n34[34]
    n33 -->|"S"| n35{35}
    n35 -->|"Đ: còn CT"| n36{36}
    n35 -->|"S: hết CT"| n42{42}
    n36 -->|"Đ"| n37[37]
    n36 -->|"S"| n38{38}
    n38 -->|"Đ"| n39[39]
    n38 -->|"S"| n40{40}
    n40 -->|"Đ"| n41[41]
    n40 -->|"S"| n35
    n42 -->|"Đ"| n43[43]
    n42 -->|"S"| n44{44}
    n44 -->|"Đ: còn CC"| n45{45}
    n44 -->|"S: hết CC"| n53{53}
    n45 -->|"Đ"| n46[46]
    n45 -->|"S"| n47{47}
    n47 -->|"Đ"| n48[48]
    n47 -->|"S"| n49{49}
    n49 -->|"Đ"| n50[50]
    n49 -->|"S"| n51{51}
    n51 -->|"Đ"| n52[52]
    n51 -->|"S"| n44
    n53 -->|"Đ: người NN"| n54[54]
    n53 -->|"S"| n61[61]
    n54 --> n55{55}
    n55 -->|"Đ"| n56[56]
    n55 -->|"S"| n57{57}
    n57 -->|"Đ"| n58[58]
    n57 -->|"S"| n59{59}
    n59 -->|"Đ"| n60[60]
    n59 -->|"S"| n61
    n61 --> n62{62}
    n62 -->|"Đ"| n63[63]
    n62 -->|"S"| n64{64}
    n64 -->|"Đ: có đơn vị"| n65[65]
    n64 -->|"S"| n6871["68..71"]
    n65 --> n66{66}
    n66 -->|"Đ"| n67[67]
    n66 -->|"S"| n6871
    n3 --> E(((end)))
    n5 --> E(((end)))
    n8 --> E(((end)))
    n10 --> E(((end)))
    n12 --> E(((end)))
    n15 --> E(((end)))
    n18 --> E(((end)))
    n20 --> E(((end)))
    n23 --> E(((end)))
    n25 --> E(((end)))
    n28 --> E(((end)))
    n30 --> E(((end)))
    n32 --> E(((end)))
    n34 --> E(((end)))
    n37 --> E(((end)))
    n39 --> E(((end)))
    n41 --> E(((end)))
    n43 --> E(((end)))
    n46 --> E(((end)))
    n48 --> E(((end)))
    n50 --> E(((end)))
    n52 --> E(((end)))
    n56 --> E(((end)))
    n58 --> E(((end)))
    n60 --> E(((end)))
    n63 --> E(((end)))
    n67 --> E(((end)))
    n6871 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 27 lệnh `throw` nằm trên 27 nhánh thoát riêng; `WB_UC1.31_01` phủ vòng lặp `35`, `44` và khối `68..71`; kết hợp thêm `WB_UC1.31_35` phủ đoạn `54..60` ở nhánh đạt và `64` Sai. Bộ **29 ca** dưới đây (riêng 28 ca trừ `WB_UC1.31_35` đã đủ 71/71 câu lệnh) dùng đúng tên đỉnh của đồ thị mục b):

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.31_01 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 13 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 26 → 27 → 29 → 31 → 33 → 35 → 36 → 38 → 40 → 35 → 42 → 44 → 45 → 47 → 49 → 51 → 44 → 53 → 61 → 62 → 64 → 65 → 66 → 68..71 → end | Dữ liệu chuẩn `HS_STD` (`orgUnitId = u-cntt`, `isForeigner = false`) | Tạo thành công, `staffCode = CB2026015`, `workStatus = pending`, audit `CREATE` | Đúng như mong đợi |
| WB_UC1.31_02 | start → 1 → 2 → 3 → end | `fullName = "   "` | Lỗi "Họ tên không được để trống" | Đúng như mong đợi |
| WB_UC1.31_03 | start → 1 → 2 → 4 → 5 → end | `fullName = "Lê Hoàng Long 2"` | Lỗi "Họ tên chỉ được chứa chữ cái và khoảng trắng" | Đúng như mong đợi |
| WB_UC1.31_04 | start → … → 6 → 7 → 8 → end | `dob = ""` | Lỗi "Ngày sinh không được để trống" | Đúng như mong đợi |
| WB_UC1.31_05 | start → … → 7 → 9 → 10 → end | `dob = "1985-02-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_06 | start → … → 9 → 11 → 12 → end | `gender = ""` | Lỗi "Giới tính không được để trống" | Đúng như mong đợi |
| WB_UC1.31_07 | start → … → 13 → 14 → 15 → end | `nationalId = ""` | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_09 | start → … → 16 → 17 → 18 → end | `email = ""` | Lỗi "Email không được để trống" | Đúng như mong đợi |
| WB_UC1.31_10 | start → … → 17 → 19 → 20 → end | `email = "long.lh@"` | Lỗi "Email không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_11 | start → … → 21 → 22 → 23 → end | `phone = ""` | Lỗi "SĐT liên hệ không được để trống" | Đúng như mong đợi |
| WB_UC1.31_12 | start → … → 22 → 24 → 25 → end | `phone = "09876abc01"` | Lỗi "Số điện thoại không hợp lệ (chỉ được nhập số)" | Đúng như mong đợi |
| WB_UC1.31_13 | start → … → 26 → 27 → 28 → end | `portraitFile = ""` | Lỗi "Ảnh chân dung không được để trống" | Đúng như mong đợi |
| WB_UC1.31_14 | start → … → 27 → 29 → 30 → end | `portraitFile = "chan_dung.pdf"` | Lỗi "Ảnh chân dung phải là tệp .jpg hoặc .png" | Đúng như mong đợi |
| WB_UC1.31_15 | start → … → 29 → 31 → 32 → end | `degreePdf = "bang_ths.docx"` | Lỗi "Bằng cấp phải là tệp PDF" | Đúng như mong đợi |
| WB_UC1.31_16 | start → … → 31 → 33 → 34 → end | `workHistories = []` | Lỗi "Quá trình công tác không được để trống" | Đúng như mong đợi |
| WB_UC1.31_17 | start → … → 35 → 36 → 37 → end | `workplace = ""` | Lỗi "Quá trình công tác không được để trống" | Đúng như mong đợi |
| WB_UC1.31_19 | start → … → 36 → 38 → 39 → end | `job.to = "2008-09-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_20 | start → … → 38 → 40 → 41 → end | `job.to = "2008-09-01"` | Lỗi "Ngày kết thúc phải sau ngày bắt đầu" | Đúng như mong đợi |
| WB_UC1.31_21 | start → … → 40 → 35 → 42 → 43 → end | `certificates = []` | Lỗi "Thông tin chứng chỉ không được để trống" | Đúng như mong đợi |
| WB_UC1.31_22 | start → … → 44 → 45 → 46 → end | `cert.name = ""` | Lỗi "Thông tin chứng chỉ không được để trống" | Đúng như mong đợi |
| WB_UC1.31_25 | start → … → 45 → 47 → 48 → end | `cert.expiresOn = "2026-04-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_26 | start → … → 47 → 49 → 50 → end | `cert.expiresOn = "2024-05-09"` | Lỗi "Ngày hết hạn không được trước ngày cấp" | Đúng như mong đợi |
| WB_UC1.31_27 | start → … → 49 → 51 → 52 → end | `cert.pdfFile = "cc_b2.docx"` | Lỗi "Chứng chỉ phải là tệp PDF" | Đúng như mong đợi |
| WB_UC1.31_28 | start → … → 51 → 44 → 53 → 54 → 55 → 56 → end | `isForeigner = true`, `visaNo = ""` | Lỗi "Số Visa không được để trống" | Đúng như mong đợi |
| WB_UC1.31_29 | start → … → 55 → 57 → 58 → end | `isForeigner = true`, `visaExpiry = "2028-06-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_32 | start → … → 57 → 59 → 60 → end | `isForeigner = true`, `workPermitPdf = "gpld_anna.docx"` | Lỗi "Giấy phép lao động phải là tệp PDF" | Đúng như mong đợi |
| WB_UC1.31_33 | start → … → 61 → 62 → 63 → end | `nationalId = "034088034567"` (đã có) | Lỗi "Số CCCD/CMND đã tồn tại" | Đúng như mong đợi |
| WB_UC1.31_34 | start → … → 64 → 65 → 66 → 67 → end | `orgUnitId = "00000000-0000-4000-8000-000000000000"` | Lỗi "Đơn vị không tồn tại" | Đúng như mong đợi |
| WB_UC1.31_35 | start → … → 11 → … → 53 → 54 → 55 → 57 → 59 → 61 → 62 → 64 → 68..71 → end | `Anna Müller`, `gender = "NU"`, `.png`, người NN, `orgUnitId = ""` | Tạo thành công, `workStatus = pending`, chưa gắn ĐV | Đúng như mong đợi |

*Kết luận C1:* bộ **28 ca** (không cần `WB_UC1.31_35`) phủ **71/71 câu lệnh = 100%**.

**d) Độ đo C2 – bao phủ nhánh**

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!fullName` | WB_UC1.31_02 | WB_UC1.31_01, 03..35 |
| 4 | `!isValidFullName(fullName)` | WB_UC1.31_03 | WB_UC1.31_01, 04..35 |
| 7 | `!dob` | WB_UC1.31_04 | WB_UC1.31_01, 05..35 |
| 9 | `!isValidDate(dob)` | WB_UC1.31_05 | WB_UC1.31_01, 06..35 |
| 11 | `gender !== "NAM" && gender !== "NU"` | WB_UC1.31_06 | WB_UC1.31_01, 07..35 |
| 14 | `!nationalId \|\| !/^\d{12}$/` | WB_UC1.31_07 | WB_UC1.31_01, 09..35 |
| 17 | `!email` | WB_UC1.31_09 | WB_UC1.31_01, 10..35 |
| 19 | `!isValidEmail(email)` | WB_UC1.31_10 | WB_UC1.31_01, 11..35 |
| 22 | `!phone` | WB_UC1.31_11 | WB_UC1.31_01, 12..35 |
| 24 | `!isValidPhone(phone)` | WB_UC1.31_12 | WB_UC1.31_01, 13..35 |
| 27 | `missingOther` | WB_UC1.31_13 | WB_UC1.31_01, 14..35 |
| 29 | `!isImageFile(portraitFile)` | WB_UC1.31_14 | WB_UC1.31_01, 15..35 |
| 31 | `!isPdfFile(degreePdf)` | WB_UC1.31_15 | WB_UC1.31_01, 16..35 |
| 33 | `workHistories.length === 0` | WB_UC1.31_16 | WB_UC1.31_01, 17..35 |
| 35 | còn phần tử `workHistories` | WB_UC1.31_01, 17..35 | WB_UC1.31_01, 21..35 |
| 36 | `!cleanStr(job.workplace)` | WB_UC1.31_17 | WB_UC1.31_01, 19..35 |
| 38 | `!isValidDate(from) \|\| !isValidDate(to)` | WB_UC1.31_19 | WB_UC1.31_01, 20..35 |
| 40 | `to <= from` | WB_UC1.31_20 | WB_UC1.31_01, 21..35 |
| 42 | `certificates.length === 0` | WB_UC1.31_21 | WB_UC1.31_01, 22..35 |
| 44 | còn phần tử `certificates` | WB_UC1.31_01, 22..35 | WB_UC1.31_01, 28..35 |
| 45 | `!cleanStr(cert.name) \|\| !cleanStr(cert.issuedBy)` | WB_UC1.31_22 | WB_UC1.31_01, 25..35 |
| 47 | `!isValidDate(issuedOn) \|\| !isValidDate(expiresOn)` | WB_UC1.31_25 | WB_UC1.31_01, 26..35 |
| 49 | `expiresOn < issuedOn` | WB_UC1.31_26 | WB_UC1.31_01, 27..35 |
| 51 | `!isPdfFile(cert.pdfFile)` | WB_UC1.31_27 | WB_UC1.31_01, 28..35 |
| 53 | `data.isForeigner` | WB_UC1.31_28, 29, 32, 35 | WB_UC1.31_01, 33, 34 |
| 55 | `missingForeign` | WB_UC1.31_28 | WB_UC1.31_29, 32, 35 |
| 57 | `!isValidDate(visa) \|\| !pass \|\| !wp` | WB_UC1.31_29 | WB_UC1.31_32, 35 |
| 59 | `!isPdfFile(workPermitPdf)` | WB_UC1.31_32 | WB_UC1.31_35 |
| 62 | `dup` | WB_UC1.31_33 | WB_UC1.31_01, 34, 35 |
| 64 | `data.orgUnitId` | WB_UC1.31_01, 34 | WB_UC1.31_35 |
| 66 | `!unit \|\| unit.status !== "active"` | WB_UC1.31_34 | WB_UC1.31_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.31_01 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 13 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 26 → 27 → 29 → 31 → 33 → 35 → 36 → 38 → 40 → 35 → 42 → 44 → 45 → 47 → 49 → 51 → 44 → 53 → 61 → 62 → 64 → 65 → 66 → 68..71 → end | Dữ liệu chuẩn `HS_STD` (`orgUnitId = u-cntt`, `isForeigner = false`) | Tạo thành công, `staffCode = CB2026015`, `workStatus = pending`, audit `CREATE` | Đúng như mong đợi |
| WB_UC1.31_02 | start → 1 → 2 → 3 → end | `fullName = "   "` | Lỗi "Họ tên không được để trống" | Đúng như mong đợi |
| WB_UC1.31_03 | start → 1 → 2 → 4 → 5 → end | `fullName = "Lê Hoàng Long 2"` | Lỗi "Họ tên chỉ được chứa chữ cái và khoảng trắng" | Đúng như mong đợi |
| WB_UC1.31_04 | start → … → 6 → 7 → 8 → end | `dob = ""` | Lỗi "Ngày sinh không được để trống" | Đúng như mong đợi |
| WB_UC1.31_05 | start → … → 7 → 9 → 10 → end | `dob = "1985-02-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_06 | start → … → 9 → 11 → 12 → end | `gender = ""` | Lỗi "Giới tính không được để trống" | Đúng như mong đợi |
| WB_UC1.31_07 | start → … → 13 → 14 → 15 → end | `nationalId = ""` | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_09 | start → … → 16 → 17 → 18 → end | `email = ""` | Lỗi "Email không được để trống" | Đúng như mong đợi |
| WB_UC1.31_10 | start → … → 17 → 19 → 20 → end | `email = "long.lh@"` | Lỗi "Email không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_11 | start → … → 21 → 22 → 23 → end | `phone = ""` | Lỗi "SĐT liên hệ không được để trống" | Đúng như mong đợi |
| WB_UC1.31_12 | start → … → 22 → 24 → 25 → end | `phone = "09876abc01"` | Lỗi "Số điện thoại không hợp lệ (chỉ được nhập số)" | Đúng như mong đợi |
| WB_UC1.31_13 | start → … → 26 → 27 → 28 → end | `portraitFile = ""` | Lỗi "Ảnh chân dung không được để trống" | Đúng như mong đợi |
| WB_UC1.31_14 | start → … → 27 → 29 → 30 → end | `portraitFile = "chan_dung.pdf"` | Lỗi "Ảnh chân dung phải là tệp .jpg hoặc .png" | Đúng như mong đợi |
| WB_UC1.31_15 | start → … → 29 → 31 → 32 → end | `degreePdf = "bang_ths.docx"` | Lỗi "Bằng cấp phải là tệp PDF" | Đúng như mong đợi |
| WB_UC1.31_16 | start → … → 31 → 33 → 34 → end | `workHistories = []` | Lỗi "Quá trình công tác không được để trống" | Đúng như mong đợi |
| WB_UC1.31_17 | start → … → 35 → 36 → 37 → end | `workplace = ""` | Lỗi "Quá trình công tác không được để trống" | Đúng như mong đợi |
| WB_UC1.31_19 | start → … → 36 → 38 → 39 → end | `job.to = "2008-09-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_20 | start → … → 38 → 40 → 41 → end | `job.to = "2008-09-01"` | Lỗi "Ngày kết thúc phải sau ngày bắt đầu" | Đúng như mong đợi |
| WB_UC1.31_21 | start → … → 40 → 35 → 42 → 43 → end | `certificates = []` | Lỗi "Thông tin chứng chỉ không được để trống" | Đúng như mong đợi |
| WB_UC1.31_22 | start → … → 44 → 45 → 46 → end | `cert.name = ""` | Lỗi "Thông tin chứng chỉ không được để trống" | Đúng như mong đợi |
| WB_UC1.31_25 | start → … → 45 → 47 → 48 → end | `cert.expiresOn = "2026-04-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_26 | start → … → 47 → 49 → 50 → end | `cert.expiresOn = "2024-05-09"` | Lỗi "Ngày hết hạn không được trước ngày cấp" | Đúng như mong đợi |
| WB_UC1.31_27 | start → … → 49 → 51 → 52 → end | `cert.pdfFile = "cc_b2.docx"` | Lỗi "Chứng chỉ phải là tệp PDF" | Đúng như mong đợi |
| WB_UC1.31_28 | start → … → 51 → 44 → 53 → 54 → 55 → 56 → end | `isForeigner = true`, `visaNo = ""` | Lỗi "Số Visa không được để trống" | Đúng như mong đợi |
| WB_UC1.31_29 | start → … → 55 → 57 → 58 → end | `isForeigner = true`, `visaExpiry = "2028-06-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_32 | start → … → 57 → 59 → 60 → end | `isForeigner = true`, `workPermitPdf = "gpld_anna.docx"` | Lỗi "Giấy phép lao động phải là tệp PDF" | Đúng như mong đợi |
| WB_UC1.31_33 | start → … → 61 → 62 → 63 → end | `nationalId = "034088034567"` (đã có) | Lỗi "Số CCCD/CMND đã tồn tại" | Đúng như mong đợi |
| WB_UC1.31_34 | start → … → 64 → 65 → 66 → 67 → end | `orgUnitId = "00000000-0000-4000-8000-000000000000"` | Lỗi "Đơn vị không tồn tại" | Đúng như mong đợi |
| WB_UC1.31_35 | start → … → 11 → … → 53 → 54 → 55 → 57 → 59 → 61 → 62 → 64 → 68..71 → end | `Anna Müller`, `gender = "NU"`, `.png`, người NN, `orgUnitId = ""` | Tạo thành công, `workStatus = pending`, chưa gắn ĐV | Đúng như mong đợi |

*Độ phức tạp cyclomatic:* N = 70 đỉnh (`start, 1..67, "68..71", end`), E = 100 cạnh → **V(G) = 100 − 70 + 2 = 32** (= 31 điểm quyết định + 1; các đường bỏ qua vòng lặp ngay lần đầu `35→42`, `44→53` bất khả thi vì câu 33, 42 đã chặn mảng rỗng).

*Kết luận C2:* bộ **29 ca** ở trên phủ **62/62 nhánh = 100%**.

**e) Đồ thị dòng điều khiển ứng với C3**

Tách các điều kiện phức hợp theo đánh giá tắt (`&&`, `||`): `11a/11b`, `14a/14b`, `38a/38b`, `45a/45b`, `47a/47b`, `57a/57b/57c`, `66a/66b` (tổng **39 điều kiện con**, 78 giá trị Đ/S).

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
    n4 -->|S| n6[6]
    n6 --> n7{7}
    n7 -->|Đ| n8[8]
    n7 -->|S| n9{9}
    n9 -->|Đ| n10[10]
    n9 -->|S| n11a{"11a: ≠ NAM"}
    n11a -->|Đ| n11b{"11b: ≠ NU"}
    n11a -->|S| n13[13]
    n11b -->|Đ| n12[12]
    n11b -->|S| n13
    n13 --> n14a{"14a: !CCCD"}
    n14a -->|Đ| n15[15]
    n14a -->|S| n14b{"14b: ≠ 12 số"}
    n14b -->|Đ| n15
    n14b -->|S| n16[16]
    n16 --> n17{17}
    n17 -->|Đ| n18[18]
    n17 -->|S| n19{19}
    n19 -->|Đ| n20[20]
    n19 -->|S| n21[21]
    n21 --> n22{22}
    n22 -->|Đ| n23[23]
    n22 -->|S| n24{24}
    n24 -->|Đ| n25[25]
    n24 -->|S| n26[26]
    n26 --> n27{27}
    n27 -->|Đ| n28[28]
    n27 -->|S| n29{29}
    n29 -->|Đ| n30[30]
    n29 -->|S| n31{31}
    n31 -->|Đ| n32[32]
    n31 -->|S| n33{33}
    n33 -->|Đ| n34[34]
    n33 -->|S| n35{35}
    n35 -->|Đ| n36{36}
    n35 -->|S| n42{42}
    n36 -->|Đ| n37[37]
    n36 -->|S| n38a{"38a: !date(from)"}
    n38a -->|Đ| n39[39]
    n38a -->|S| n38b{"38b: !date(to)"}
    n38b -->|Đ| n39
    n38b -->|S| n40{40}
    n40 -->|Đ| n41[41]
    n40 -->|S| n35
    n42 -->|Đ| n43[43]
    n42 -->|S| n44{44}
    n44 -->|Đ| n45a{"45a: !name"}
    n44 -->|S| n53{53}
    n45a -->|Đ| n46[46]
    n45a -->|S| n45b{"45b: !issuedBy"}
    n45b -->|Đ| n46
    n45b -->|S| n47a{"47a: !date(issued)"}
    n47a -->|Đ| n48[48]
    n47a -->|S| n47b{"47b: !date(exp)"}
    n47b -->|Đ| n48
    n47b -->|S| n49{49}
    n49 -->|Đ| n50[50]
    n49 -->|S| n51{51}
    n51 -->|Đ| n52[52]
    n51 -->|S| n44
    n53 -->|Đ| n54[54]
    n53 -->|S| n61[61]
    n54 --> n55{55}
    n55 -->|Đ| n56[56]
    n55 -->|S| n57a{"57a: !visaExp"}
    n57a -->|Đ| n58[58]
    n57a -->|S| n57b{"57b: !passExp"}
    n57b -->|Đ| n58
    n57b -->|S| n57c{"57c: !wpExp"}
    n57c -->|Đ| n58
    n57c -->|S| n59{59}
    n59 -->|Đ| n60[60]
    n59 -->|S| n61
    n61 --> n62{62}
    n62 -->|Đ| n63[63]
    n62 -->|S| n64{64}
    n64 -->|Đ| n65[65]
    n64 -->|S| n6871["68..71"]
    n65 --> n66a{"66a: !unit"}
    n66a -->|Đ| n67[67]
    n66a -->|S| n66b{"66b: ≠ active"}
    n66b -->|Đ| n67
    n66b -->|S| n6871
    n3 --> E(((end)))
    n5 --> E(((end)))
    n8 --> E(((end)))
    n10 --> E(((end)))
    n12 --> E(((end)))
    n15 --> E(((end)))
    n18 --> E(((end)))
    n20 --> E(((end)))
    n23 --> E(((end)))
    n25 --> E(((end)))
    n28 --> E(((end)))
    n30 --> E(((end)))
    n32 --> E(((end)))
    n34 --> E(((end)))
    n37 --> E(((end)))
    n39 --> E(((end)))
    n41 --> E(((end)))
    n43 --> E(((end)))
    n46 --> E(((end)))
    n48 --> E(((end)))
    n50 --> E(((end)))
    n52 --> E(((end)))
    n56 --> E(((end)))
    n58 --> E(((end)))
    n60 --> E(((end)))
    n63 --> E(((end)))
    n67 --> E(((end)))
    n6871 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 11a | `data.gender !== "NAM"` | WB_UC1.31_06, 35 | WB_UC1.31_01, 07..34 |
| 11b | `data.gender !== "NU"` | WB_UC1.31_06 | WB_UC1.31_35 |
| 14a | `!nationalId` | WB_UC1.31_07 | WB_UC1.31_01, 08..35 |
| 14b | `!/^\d{12}$/.test(nationalId)` | WB_UC1.31_08 | WB_UC1.31_01, 09..35 |
| 38a | `!isValidDate(cleanStr(job.from))` | WB_UC1.31_18 | WB_UC1.31_01, 19..35 |
| 38b | `!isValidDate(cleanStr(job.to))` | WB_UC1.31_19 | WB_UC1.31_01, 20..35 |
| 45a | `!cleanStr(cert.name)` | WB_UC1.31_22 | WB_UC1.31_01, 23..35 |
| 45b | `!cleanStr(cert.issuedBy)` | WB_UC1.31_23 | WB_UC1.31_01, 24..35 |
| 47a | `!isValidDate(cleanStr(cert.issuedOn))` | WB_UC1.31_24 | WB_UC1.31_01, 25..35 |
| 47b | `!isValidDate(cleanStr(cert.expiresOn))` | WB_UC1.31_25 | WB_UC1.31_01, 26..35 |
| 57a | `!isValidDate(cleanStr(data.visaExpiry))` | WB_UC1.31_29 | WB_UC1.31_30, 31, 32, 35 |
| 57b | `!isValidDate(cleanStr(data.passportExpiry))` | WB_UC1.31_30 | WB_UC1.31_31, 32, 35 |
| 57c | `!isValidDate(cleanStr(data.workPermitExpiry))` | WB_UC1.31_31 | WB_UC1.31_32, 35 |
| 66a | `!unit` | WB_UC1.31_34 | WB_UC1.31_01, 39 |
| 66b | `unit.status !== "active"` | WB_UC1.31_39 | WB_UC1.31_01 |
| 24 điều kiện đơn còn lại | *(2, 4, 7, 9, 17, 19, 22, 24, 27, 29, 31, 33, 35, 36, 40, 42, 44, 49, 51, 53, 55, 59, 62, 64)* | Như bảng C2 ở mục d | Như bảng C2 ở mục d |

*Bổ sung **7 ca** (`WB_UC1.31_08, 18, 23, 24, 30, 31, 39`) từ đồ thị mục e):*

| Mã ca (bổ sung cho C3) | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.31_08 | start → … → 13 → 14a → 14b → 15 → end | `nationalId = "00108501239A"` | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_18 | start → … → 35 → 36 → 38a → 39 → end | `job.from = "2008-02-30"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_23 | start → … → 44 → 45a → 45b → 46 → end | `cert.issuedBy = ""` | Lỗi "Thông tin chứng chỉ không được để trống" | Đúng như mong đợi |
| WB_UC1.31_24 | start → … → 45a → 45b → 47a → 48 → end | `cert.issuedOn = "2024-04-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_30 | start → … → 55 → 57a → 57b → 58 → end | `isForeigner = true`, `passportExpiry = "2028-02-30"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_31 | start → … → 57a → 57b → 57c → 58 → end | `isForeigner = true`, `workPermitExpiry = "2028/06/30"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_39 | start → … → 64 → 65 → 66a → 66b → 67 → end | `orgUnitId = "u-dissolved"` (đã giải thể) | Lỗi "Đơn vị không tồn tại" | Đúng như mong đợi |

*Kết luận C3:* bộ **36 ca** (`29 ca C2 + 7 ca C3`) phủ **78/78 giá trị điều kiện con = 100%**.

**g) Kiểm thử vòng lặp (`for` ở câu 35 và câu 44)**

Câu `33` và `42` chặn trường hợp mảng rỗng (`0` phần tử) trước khi vào vòng lặp (`WB_UC1.31_16`, `WB_UC1.31_21`), nên thân vòng lặp bắt đầu kiểm thử từ `1` và `2` lần lặp (bổ sung ca `WB_UC1.31_36` với 2 quá trình công tác và 2 chứng chỉ hợp lệ):

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.31_16 | start → … → 33 → 34 → end | `workHistories = []` (chặn 0 lần lặp CT) | Lỗi "Quá trình công tác không được để trống" | Đúng như mong đợi |
| WB_UC1.31_21 | start → … → 35 → 42 → 43 → end | `certificates = []` (chặn 0 lần lặp CC) | Lỗi "Thông tin chứng chỉ không được để trống" | Đúng như mong đợi |
| WB_UC1.31_01 | start → … → 35 → 36 → 38 → 40 → 35 → 42 → 44 → 45 → 47 → 49 → 51 → 44 → 53 → … → end | 1 quá trình CT + 1 chứng chỉ (1 lần lặp) | Tạo hồ sơ thành công (`CB2026015`) | Đúng như mong đợi |
| WB_UC1.31_36 | start → … → 35 → (36 → 38 → 40 → 35)×2 → 42 → 44 → (45 → 47 → 49 → 51 → 44)×2 → 53 → … → end | 2 quá trình CT + 2 chứng chỉ (2 lần lặp) | Tạo hồ sơ thành công, lưu đủ 2 CT và 2 CC | Đúng như mong đợi |

**h) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* gồm **74 đỉnh** (`1` là `def {data}`; đỉnh `2..36` ứng câu `1..35`; đỉnh `37` gán `job`; đỉnh `38..46` ứng câu `36..44`; đỉnh `47` gán `cert`; đỉnh `48..74` ứng câu `45..71`). Ánh xạ chi tiết: `2–35` (`1–34`), `36` (`for job`), `37` (`def job`), `38–46` (`36–44`), `47` (`def cert`), `48–74` (`45–71`).

```mermaid
---
config:
  layout: elk
---
flowchart TD
    n1["1: data"]
    n2["2: fullName"]
    n3{"3: Null"}
    n4(["4: throw"])
    n5{"5: Null"}
    n6(["6: throw"])
    n7["7: dob"]
    n8{"8: Null"}
    n9(["9: throw"])
    n10{"10: Null"}
    n11(["11: throw"])
    n12{"12: Null"}
    n13(["13: throw"])
    n14["14: nationalId"]
    n15{"15: Null"}
    n16(["16: throw"])
    n17["17: email"]
    n18{"18: Null"}
    n19(["19: throw"])
    n20{"20: Null"}
    n21(["21: throw"])
    n22["22: phone"]
    n23{"23: Null"}
    n24(["24: throw"])
    n25{"25: Null"}
    n26(["26: throw"])
    n27["27: missingOther"]
    n28{"28: Null"}
    n29(["29: throw"])
    n30{"30: Null"}
    n31(["31: throw"])
    n32{"32: Null"}
    n33(["33: throw"])
    n34{"34: Null"}
    n35(["35: throw"])
    n36{"36: Null (for CT)"}
    n37["37: job = next"]
    n38{"38: Null"}
    n39(["39: throw"])
    n40{"40: Null"}
    n41(["41: throw"])
    n42{"42: Null"}
    n43(["43: throw"])
    n44{"44: Null"}
    n45(["45: throw"])
    n46{"46: Null (for CC)"}
    n47["47: cert = next"]
    n48{"48: Null"}
    n49(["49: throw"])
    n50{"50: Null"}
    n51(["51: throw"])
    n52{"52: Null"}
    n53(["53: throw"])
    n54{"54: Null"}
    n55(["55: throw"])
    n56{"56: Null (NN?)"}
    n57["57: missingForeign"]
    n58{"58: Null"}
    n59(["59: throw"])
    n60{"60: Null"}
    n61(["61: throw"])
    n62{"62: Null"}
    n63(["63: throw"])
    n64["64: dup"]
    n65{"65: Null"}
    n66(["66: throw"])
    n67{"67: Null"}
    n68["68: unit"]
    n69{"69: Null"}
    n70(["70: throw"])
    n71["71: staffCode"]
    n72["72: emp"]
    n73["73: auditLog"]
    n74(["74: return emp"])
    n1 --> n2
    n2 --> n3
    n3 -->|"!fullName"| n4
    n3 -->|"~(!fullName)"| n5
    n5 -->|"!validName"| n6
    n5 -->|"validName"| n7
    n7 --> n8
    n8 -->|"!dob"| n9
    n8 -->|"~(!dob)"| n10
    n10 -->|"!validDate"| n11
    n10 -->|"validDate"| n12
    n12 -->|"~NAM & ~NU"| n13
    n12 -->|"NAM | NU"| n14
    n14 --> n15
    n15 -->|"!cccd"| n16
    n15 -->|"validCccd"| n17
    n17 --> n18
    n18 -->|"!email"| n19
    n18 -->|"~(!email)"| n20
    n20 -->|"!validEmail"| n21
    n20 -->|"validEmail"| n22
    n22 --> n23
    n23 -->|"!phone"| n24
    n23 -->|"~(!phone)"| n25
    n25 -->|"!validPhone"| n26
    n25 -->|"validPhone"| n27
    n27 --> n28
    n28 -->|"missingOther"| n29
    n28 -->|"~missingOther"| n30
    n30 -->|"!img"| n31
    n30 -->|"img"| n32
    n32 -->|"!pdf"| n33
    n32 -->|"pdf"| n34
    n34 -->|"len=0"| n35
    n34 -->|"len>0"| n36
    n36 -->|"còn job"| n37
    n36 -->|"hết job"| n44
    n37 --> n38
    n38 -->|"!place"| n39
    n38 -->|"place"| n40
    n40 -->|"!dates"| n41
    n40 -->|"dates"| n42
    n42 -->|"to<=from"| n43
    n42 -->|"to>from"| n36
    n44 -->|"len=0"| n45
    n44 -->|"len>0"| n46
    n46 -->|"còn cert"| n47
    n46 -->|"hết cert"| n56
    n47 --> n48
    n48 -->|"!name|by"| n49
    n48 -->|"ok"| n50
    n50 -->|"!dates"| n51
    n50 -->|"dates"| n52
    n52 -->|"exp<iss"| n53
    n52 -->|"exp>=iss"| n54
    n54 -->|"!pdf"| n55
    n54 -->|"pdf"| n46
    n56 -->|"isForeigner"| n57
    n56 -->|"~isForeigner"| n64
    n57 --> n58
    n58 -->|"missingF"| n59
    n58 -->|"~missingF"| n60
    n60 -->|"!datesF"| n61
    n60 -->|"datesF"| n62
    n62 -->|"!pdfF"| n63
    n62 -->|"pdfF"| n64
    n64 --> n65
    n65 -->|"dup"| n66
    n65 -->|"~dup"| n67
    n67 -->|"orgUnitId"| n68
    n67 -->|"~orgUnitId"| n71
    n68 --> n69
    n69 -->|"!unit | ≠active"| n70
    n69 -->|"active"| n71
    n71 --> n72
    n72 --> n73
    n73 --> n74
```

*Bảng 1 – def và c-use tại các đỉnh có định nghĩa/sử dụng (nhóm gọn theo câu lệnh mục a):*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | `data` | {} |
| 2, 7, 14, 17, 22, 27, 57 | `fullName` (`2`), `dob` (`7`), `nationalId` (`14`), `email` (`17`), `phone` (`22`), `missingOther` (`27`), `missingForeign` (`57`) | `data` |
| 37, 47 | `job` (`37`), `cert` (`47`) | `data` |
| 64, 68, 71 | `dup` (`64`), `unit` (`68`), `staffCode` (`71`) | `nationalId` (`64`), `data` (`68`), `{}` (`71`) |
| 72 | `emp` | `data, fullName, dob, email, phone, staffCode` |
| 73, 74 | {} | `emp` |
| Các đỉnh còn lại (`3..6`, …, `70`) | {} | {} (các đỉnh `Null` / `throw`) |

*Bảng 2 – điều kiện và p-use trên các cạnh rẽ nhánh:*

| Nhóm đỉnh quyết định | Điều kiện nhánh (Đ / S) | p-use(i, j) |
| :--- | :--- | :--- |
| `3, 5` / `8, 10` / `15` / `18, 20` / `23, 25` / `28` | kiểm tra chuỗi/định dạng từng biến đơn | `fullName`, `dob`, `nationalId`, `email`, `phone`, `missingOther` |
| `12, 30, 32, 34, 36, 44, 46, 56, 60, 62, 67` | giới tính, tệp, độ dài mảng, điều kiện lặp, `isForeigner`, ngày/PDF NN, `orgUnitId` | `data` |
| `38, 40, 42` / `48, 50, 52, 54` | kiểm tra phần tử trong vòng lặp `for` | `job` (`38, 40, 42`) / `cert` (`48, 50, 52, 54`) |
| `58` / `65` / `69` | `missingForeign` / `dup` / `!unit \|\| unit.status !== "active"` | `missingForeign` (`58`) / `dup` (`65`) / `unit` (`69`) |

*Các cặp def – use và du-path tiêu biểu của 14 biến:*

| # | Biến | Def tại | Use (c-use / p-use) | Du-path tiêu biểu |
| :---: | :--- | :---: | :--- | :--- |
| 1 | `data` | 1 | c-use `2,7,14,17,22,27,37,47,57,68,72`; p-use `12,30,32,34,36,44,46,56,60,62,67` | 4 `du-path` từ `1` tới `72` qua `(56 Đ/S) × (67 Đ/S)` |
| 2 | `fullName, dob, email, phone` | 2, 7, 17, 22 | p-use tương ứng; c-use `72` | 4 `du-path` tới `72` qua `(56 Đ/S) × (67 Đ/S)` |
| 3 | `nationalId` | 14 | p-use `15`; c-use `64` | `14-…-56(S)-64` (`P1`) và `14-…-56(Đ)-…-64` (`P29`) |
| 4 | `missingOther, missingForeign` | 27, 57 | p-use `28` / `58` | `27-28-29` / `27-28-30`; `57-58-59` / `57-58-60` |
| 5 | `job, cert` | 37, 47 | p-use `38,40,42` / `48,50,52,54` | Các đường 1 vòng lặp `37-…-36` / `47-…-46` |
| 6 | `dup, unit` | 64, 68 | p-use `65` / `69` | `64-65-66` / `64-65-67`; `68-69-70` / `68-69-71` |
| 7 | `staffCode, emp` | 71, 72 | c-use `72` / `73, 74` | `71-72` / `72-73-74` |

*Complete-path & hệ điều kiện giải nghiệm:* **P1 … P29** ứng đúng 29 đường C2 (`P1` đi `(56 S, 67 Đ)`, `P29` ứng `WB_UC1.31_35` đi `(56 Đ, 67 S)`), bổ sung **P30** (`!isForeigner && !orgUnitId`, nhánh `(56 S, 67 S)`) và **P31** (`isForeigner && orgUnitId = "u-cntt"`, nhánh `(56 Đ, 67 Đ)`) để phủ đủ 4 tổ hợp hai hình thoi song song `56 × 67`.

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `data` | {P1} | {P1, P29}: `P1` tới `2,7,14,17,22,27,37,47,68,72`; `P29` bổ sung `57`. | {P1, P6, P13, P14, P15, P19, P25, P26, P29}: phủ đủ 11 đỉnh `p-use` của `data`. | {P1, P6, P13, P14, P15, P19, P25, P26, P29, P30, P31}: `P1, P29, P30, P31` phủ đủ 4 đường `1 → 72` qua `56 × 67`. |
| `fullName, dob, email, phone` | {P1} | {P1} (`c-use 72`) | {P1..P5, P8..P11} (mỗi `p-use` lỗi 1 ca, nhánh Đạt ở `P1`). | {P1..P5, P8..P11, P29, P30, P31}: từ các `def` trước `56` tới `c-use 72` có 4 `du-path` qua `56 × 67`, nên phải kèm `P29, P30, P31`. |
| `nationalId` | {P1} | {P1} (`c-use 64`) | {P1, P7} (`15`) | {P1, P7, P29} (`P1` và `P29` phủ cả 2 nhánh của hình thoi `56` từ `14` tới `c-use 64`). |
| `missingOther, missingForeign` | {P1} / {P29} | không có `c-use` | {P1, P12} / {P24, P29} | {P1, P12} / {P24, P29} |
| `job, cert` | {P1} | không có `c-use` | {P1, P16..P18} / {P1, P20..P23} | {P1, P16..P18} / {P1, P20..P23} (mọi `du-path` nằm trong 1 lần lặp). |
| `dup, unit` | {P1} | không có `c-use` | {P1, P27} / {P1, P28} | {P1, P27} / {P1, P28} |
| `staffCode, emp` | {P1} | {P1} (`72, 73, 74`) | không có `p-use` | {P1}: mỗi biến chỉ có 1 `du-path` duy nhất trên `P1`. |

*Bảng ca kiểm thử dòng dữ liệu (31 ca đạt All-du-paths):*

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
| :--- | :--- | :--- | :--- | :--- |
| DF_UC1.31_01 | P1 (WB_UC1.31_01) | Dữ liệu chuẩn `HS_STD` (`orgUnitId = u-cntt`, `isForeigner = false`) | Tạo thành công, `staffCode = CB2026015`, `workStatus = pending`, audit `CREATE` | Đúng như mong đợi |
| DF_UC1.31_02 | P2 (WB_UC1.31_02) | `fullName = "   "` | Lỗi "Họ tên không được để trống" | Đúng như mong đợi |
| DF_UC1.31_03 | P3 (WB_UC1.31_03) | `fullName = "Lê Hoàng Long 2"` | Lỗi "Họ tên chỉ được chứa chữ cái và khoảng trắng" | Đúng như mong đợi |
| DF_UC1.31_04 | P4 (WB_UC1.31_04) | `dob = ""` | Lỗi "Ngày sinh không được để trống" | Đúng như mong đợi |
| DF_UC1.31_05 | P5 (WB_UC1.31_05) | `dob = "1985-02-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| DF_UC1.31_06 | P6 (WB_UC1.31_06) | `gender = ""` | Lỗi "Giới tính không được để trống" | Đúng như mong đợi |
| DF_UC1.31_07 | P7 (WB_UC1.31_07) | `nationalId = ""` | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| DF_UC1.31_08 | P8 (WB_UC1.31_09) | `email = ""` | Lỗi "Email không được để trống" | Đúng như mong đợi |
| DF_UC1.31_09 | P9 (WB_UC1.31_10) | `email = "long.lh@"` | Lỗi "Email không hợp lệ" | Đúng như mong đợi |
| DF_UC1.31_10 | P10 (WB_UC1.31_11) | `phone = ""` | Lỗi "SĐT liên hệ không được để trống" | Đúng như mong đợi |
| DF_UC1.31_11 | P11 (WB_UC1.31_12) | `phone = "09876abc01"` | Lỗi "Số điện thoại không hợp lệ (chỉ được nhập số)" | Đúng như mong đợi |
| DF_UC1.31_12 | P12 (WB_UC1.31_13) | `portraitFile = ""` | Lỗi "Ảnh chân dung không được để trống" | Đúng như mong đợi |
| DF_UC1.31_13 | P13 (WB_UC1.31_14) | `portraitFile = "chan_dung.pdf"` | Lỗi "Ảnh chân dung phải là tệp .jpg hoặc .png" | Đúng như mong đợi |
| DF_UC1.31_14 | P14 (WB_UC1.31_15) | `degreePdf = "bang_ths.docx"` | Lỗi "Bằng cấp phải là tệp PDF" | Đúng như mong đợi |
| DF_UC1.31_15 | P15 (WB_UC1.31_16) | `workHistories = []` | Lỗi "Quá trình công tác không được để trống" | Đúng như mong đợi |
| DF_UC1.31_16 | P16 (WB_UC1.31_17) | `workplace = ""` | Lỗi "Quá trình công tác không được để trống" | Đúng như mong đợi |
| DF_UC1.31_17 | P17 (WB_UC1.31_19) | `job.to = "2008-09-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| DF_UC1.31_18 | P18 (WB_UC1.31_20) | `job.to = "2008-09-01"` | Lỗi "Ngày kết thúc phải sau ngày bắt đầu" | Đúng như mong đợi |
| DF_UC1.31_19 | P19 (WB_UC1.31_21) | `certificates = []` | Lỗi "Thông tin chứng chỉ không được để trống" | Đúng như mong đợi |
| DF_UC1.31_20 | P20 (WB_UC1.31_22) | `cert.name = ""` | Lỗi "Thông tin chứng chỉ không được để trống" | Đúng như mong đợi |
| DF_UC1.31_21 | P21 (WB_UC1.31_25) | `cert.expiresOn = "2026-04-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| DF_UC1.31_22 | P22 (WB_UC1.31_26) | `cert.expiresOn = "2024-05-09"` | Lỗi "Ngày hết hạn không được trước ngày cấp" | Đúng như mong đợi |
| DF_UC1.31_23 | P23 (WB_UC1.31_27) | `cert.pdfFile = "cc_b2.docx"` | Lỗi "Chứng chỉ phải là tệp PDF" | Đúng như mong đợi |
| DF_UC1.31_24 | P24 (WB_UC1.31_28) | `isForeigner = true`, `visaNo = ""` | Lỗi "Số Visa không được để trống" | Đúng như mong đợi |
| DF_UC1.31_25 | P25 (WB_UC1.31_29) | `isForeigner = true`, `visaExpiry = "2028-06-31"` | Lỗi "Ngày không hợp lệ" | Đúng như mong đợi |
| DF_UC1.31_26 | P26 (WB_UC1.31_32) | `isForeigner = true`, `workPermitPdf = "gpld_anna.docx"` | Lỗi "Giấy phép lao động phải là tệp PDF" | Đúng như mong đợi |
| DF_UC1.31_27 | P27 (WB_UC1.31_33) | `nationalId = "034088034567"` (đã có) | Lỗi "Số CCCD/CMND đã tồn tại" | Đúng như mong đợi |
| DF_UC1.31_28 | P28 (WB_UC1.31_34) | `orgUnitId = "00000000-0000-4000-8000-000000000000"` | Lỗi "Đơn vị không tồn tại" | Đúng như mong đợi |
| DF_UC1.31_29 | P29 (WB_UC1.31_35) | `Anna Müller`, `gender = "NU"`, `.png`, người NN, `orgUnitId = ""` | Tạo thành công, `workStatus = pending`, chưa gắn ĐV | Đúng như mong đợi |
| DF_UC1.31_30 | P30 (56 S, 67 S) | `isForeigner = false`, `visaNo = "OLD_VISA"`, `orgUnitId = ""` | Thành công, bỏ 7 trường mở rộng | Đúng như mong đợi |
| DF_UC1.31_31 | P31 (56 Đ, 67 Đ) | `isForeigner = true`, `nationalId = "276090012302"`, `orgUnitId = "u-cntt"` | Thành công, gọi `findOrgUnit("u-cntt")` | Đúng như mong đợi |

*Kết luận dòng dữ liệu:* bộ 31 ca **{DF_UC1.31_01 … DF_UC1.31_31}** (`29` ca trùng C2 + `2` ca mới `DF_UC1.31_30, 31`) đạt **All-du-paths** cho cả 14 biến.

---

#### Kiểm thử đơn vị

*Đơn vị kiểm thử:* hàm `createEmployee(data)`; mã kiểm thử nằm trong khối `describe("createEmployee …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (chép từ mục a) phần hộp trắng UC 1.31, cùng 71 câu lệnh)

```ts
export async function createEmployee(data: any) {
  const fullName = cleanStr(data.fullName);                              // 1
  if (!fullName)                                                         // 2
    throw new Error("Họ tên không được để trống");                       // 3
  if (!isValidFullName(fullName))                                        // 4
    throw new Error("Họ tên chỉ được chứa chữ cái và khoảng trắng");    // 5
  const dob = cleanStr(data.dob);                                        // 6
  if (!dob)                                                              // 7
    throw new Error("Ngày sinh không được để trống");                    // 8
  if (!isValidDate(dob))                                                 // 9
    throw new Error("Ngày không hợp lệ");                                // 10
  if (data.gender !== "NAM" && data.gender !== "NU")                     // 11
    throw new Error("Giới tính không được để trống");                    // 12
  const nationalId = rawStr(data.nationalId);                            // 13
  if (!nationalId || !/^\d{12}$/.test(nationalId))                       // 14
    throw new Error("Số CCCD/CMND không hợp lệ");                        // 15
  const email = cleanStr(data.email);                                    // 16
  if (!email)                                                            // 17
    throw new Error("Email không được để trống");                        // 18
  if (!isValidEmail(email))                                              // 19
    throw new Error("Email không hợp lệ");                               // 20
  const phone = cleanStr(data.phone);                                    // 21
  if (!phone)                                                            // 22
    throw new Error("SĐT liên hệ không được để trống");                  // 23
  if (!isValidPhone(phone))                                              // 24
    throw new Error("Số điện thoại không hợp lệ (chỉ được nhập số)");    // 25
  const missingOther = missingRequiredOtherField(data);                  // 26
  if (missingOther)                                                      // 27
    throw new Error(missingOther);                                       // 28
  if (!isImageFile(data.portraitFile))                                   // 29
    throw new Error("Ảnh chân dung phải là tệp .jpg hoặc .png");         // 30
  if (!isPdfFile(data.degreePdf))                                        // 31
    throw new Error("Bằng cấp phải là tệp PDF");                         // 32
  if (data.workHistories.length === 0)                                   // 33
    throw new Error("Quá trình công tác không được để trống");           // 34
  for (const job of data.workHistories) {                                // 35
    if (!cleanStr(job.workplace))                                        // 36
      throw new Error("Quá trình công tác không được để trống");         // 37
    if (!isValidDate(cleanStr(job.from)) || !isValidDate(cleanStr(job.to))) // 38
      throw new Error("Ngày không hợp lệ");                              // 39
    if (cleanStr(job.to) <= cleanStr(job.from))                          // 40
      throw new Error("Ngày kết thúc phải sau ngày bắt đầu");            // 41
  }
  if (data.certificates.length === 0)                                    // 42
    throw new Error("Thông tin chứng chỉ không được để trống");          // 43
  for (const cert of data.certificates) {                                // 44
    if (!cleanStr(cert.name) || !cleanStr(cert.issuedBy))                // 45
      throw new Error("Thông tin chứng chỉ không được để trống");        // 46
    if (!isValidDate(cleanStr(cert.issuedOn)) || !isValidDate(cleanStr(cert.expiresOn))) // 47
      throw new Error("Ngày không hợp lệ");                              // 48
    if (cleanStr(cert.expiresOn) < cleanStr(cert.issuedOn))              // 49
      throw new Error("Ngày hết hạn không được trước ngày cấp");         // 50
    if (!isPdfFile(cert.pdfFile))                                        // 51
      throw new Error("Chứng chỉ phải là tệp PDF");                      // 52
  }
  if (data.isForeigner) {                                                // 53
    const missingForeign = missingForeignField(data);                    // 54
    if (missingForeign)                                                  // 55
      throw new Error(missingForeign);                                   // 56
    if (!isValidDate(cleanStr(data.visaExpiry)) || !isValidDate(cleanStr(data.passportExpiry)) || !isValidDate(cleanStr(data.workPermitExpiry))) // 57
      throw new Error("Ngày không hợp lệ");                              // 58
    if (!isPdfFile(data.workPermitPdf))                                  // 59
      throw new Error("Giấy phép lao động phải là tệp PDF");             // 60
  }
  const dup = await db.findByNationalId(nationalId);                     // 61
  if (dup)                                                               // 62
    throw new Error("Số CCCD/CMND đã tồn tại");                          // 63
  if (data.orgUnitId) {                                                  // 64
    const unit = await db.findOrgUnit(data.orgUnitId);                   // 65
    if (!unit || unit.status !== "active")                               // 66
      throw new Error("Đơn vị không tồn tại");                           // 67
  }
  const staffCode = await db.nextStaffCode();                            // 68
  const emp = await db.insertEmployee(buildEmployeePayload(data, fullName, dob, email, phone, staffCode)); // 69
  await db.insertAuditLog(emp.id, "CREATE");                             // 70
  return emp;                                                            // 71
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào* gồm `data` (`HS_STD` cùng trường cần thay đổi) và stub ở `db.findByNationalId`, `db.findOrgUnit`, `db.nextStaffCode`, `db.insertEmployee`, `db.insertAuditLog`. *Tác dụng phụ:* mọi ca lỗi trước câu 61 đều kiểm tra `expectNoEmployeeSaved()` (không tra trùng CCCD, không chèn CSDL, không ghi audit log). Bộ **39 ca** (`UT_UC1.31_01..39`) phủ **100% C1, C2, C3, 2 lần lặp** (`UT_36`) và **All-du-paths** (`UT_37, 38`).

| Điểm quyết định (nhóm chính) | Đầu vào làm điều kiện Đúng (tham số + stub) | Đầu ra khi Đúng | Ca Đúng | Ca Sai tiêu biểu |
| :--- | :--- | :--- | :--- | :--- |
| 2–32 (`X1–X7` đơn) | Vi phạm từng trường chuỗi, định dạng, giới tính, CCCD, ảnh, bằng PDF | Câu `throw` tương ứng (`3..32`) | UT_UC1.31_02..15 | UT_UC1.31_01 |
| 33–52 (`X8, X9` vòng lặp) | Mảng CT/CC rỗng hoặc sai ngày, thiếu tên/nơi cấp, tệp sai PDF | Câu `throw` `34..52` (hoặc lưu 2 lần lặp ở `UT_36`) | UT_UC1.31_16..27 | UT_UC1.31_01, 36 |
| 53–60 (`isForeigner`) | `isForeigner = true`, thiếu visa / sai ngày hết hạn / GPLĐ không PDF | Câu `throw` `56, 58, 60` (hoặc qua hết ở `UT_35, 38`) | UT_UC1.31_28..32, 35, 38 | UT_UC1.31_01, 37 |
| 62 `dup` | `nationalId = "034088034567"` ⇒ stub `findByNationalId → {id: "e-existing"}` | Câu 63: "Số CCCD/CMND đã tồn tại" | UT_UC1.31_33 | UT_UC1.31_01, 34..39 |
| 64 `data.orgUnitId` | `orgUnitId = "u-cntt"` hoặc không tồn tại / giải thể | Gọi `findOrgUnit` kiểm tra trạng thái đơn vị | UT_UC1.31_01, 34, 36, 38, 39 | UT_UC1.31_35, 37 |
| 66 `!unit \|\| unit.status !== "active"` | `u-0000...` (`undefined`) hoặc `u-dissolved` (`"dissolved"`) | Câu 67: "Đơn vị không tồn tại" | UT_UC1.31_34, 39 | UT_UC1.31_01, 36, 38 |

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng / nguồn | Dữ liệu lấy từ ca hộp đen | Đầu vào (khác `HS_STD`) | Giá trị stub quyết định nhánh | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.31_01 | WB_UC1.31_01 | TC_UC1.31_28 | `HS_STD` (`u-cntt`) | `findByNationalId→null`, `findOrgUnit→{active}` | Tạo mã `CB2026015`, `pending`, audit `CREATE` | Đạt |
| UT_UC1.31_02 | WB_UC1.31_02 | TC_UC1.31_39 | `fullName = "   "` | Chưa gọi DB | Lỗi "Họ tên không được để trống" | Đạt |
| UT_UC1.31_03 | WB_UC1.31_03 | TC_UC1.31_03 | `fullName = "Lê Hoàng Long 2"` | Chưa gọi DB | Lỗi "Họ tên chỉ được chứa chữ cái và khoảng trắng" | Đạt |
| UT_UC1.31_04 | WB_UC1.31_04 | TC_UC1.31_04 | `dob = ""` | Chưa gọi DB | Lỗi "Ngày sinh không được để trống" | Đạt |
| UT_UC1.31_05 | WB_UC1.31_05 | TC_UC1.31_05 | `dob = "1985-02-31"` | Chưa gọi DB | Lỗi "Ngày không hợp lệ" | Đạt |
| UT_UC1.31_06 | WB_UC1.31_06 | TC_UC1.31_06 | `gender = ""` | Chưa gọi DB | Lỗi "Giới tính không được để trống" | Đạt |
| UT_UC1.31_07 | WB_UC1.31_07 | TC_UC1.31_07 | `nationalId = ""` | Chưa gọi DB | Lỗi "Số CCCD/CMND không hợp lệ" | Đạt |
| UT_UC1.31_08 | WB_UC1.31_08 | TC_UC1.31_08 | `nationalId = "00108501239A"` | Chưa gọi DB | Lỗi "Số CCCD/CMND không hợp lệ" | Đạt |
| UT_UC1.31_09 | WB_UC1.31_09 | TC_UC1.31_11 | `email = ""` | Chưa gọi DB | Lỗi "Email không được để trống" | Đạt |
| UT_UC1.31_10 | WB_UC1.31_10 | TC_UC1.31_12 | `email = "long.lh@"` | Chưa gọi DB | Lỗi "Email không hợp lệ" | Đạt |
| UT_UC1.31_11 | WB_UC1.31_11 | TC_UC1.31_13 | `phone = ""` | Chưa gọi DB | Lỗi "SĐT liên hệ không được để trống" | Đạt |
| UT_UC1.31_12 | WB_UC1.31_12 | TC_UC1.31_14 | `phone = "09876abc01"` | Chưa gọi DB | Lỗi "Số điện thoại không hợp lệ (chỉ được nhập số)" | Đạt |
| UT_UC1.31_13 | WB_UC1.31_13 | TC_UC1.31_15 | `portraitFile = ""` | Chưa gọi DB | Lỗi "Ảnh chân dung không được để trống" | Đạt |
| UT_UC1.31_14 | WB_UC1.31_14 | TC_UC1.31_16 | `portraitFile = "chan_dung.pdf"` | Chưa gọi DB | Lỗi "Ảnh chân dung phải là tệp .jpg hoặc .png" | Đạt |
| UT_UC1.31_15 | WB_UC1.31_15 | TC_UC1.31_17 | `degreePdf = "bang_ths.docx"` | Chưa gọi DB | Lỗi "Bằng cấp phải là tệp PDF" | Đạt |
| UT_UC1.31_16 | WB_UC1.31_16 | TC_UC1.31_18 | `workHistories = []` | Chưa gọi DB | Lỗi "Quá trình công tác không được để trống" | Đạt |
| UT_UC1.31_17 | WB_UC1.31_17 | TC_UC1.31_46 | `job.workplace = ""` | Chưa gọi DB | Lỗi "Quá trình công tác không được để trống" | Đạt |
| UT_UC1.31_18 | WB_UC1.31_18 | TC_UC1.31_47 | `job.from = "2008-02-30"` | Chưa gọi DB | Lỗi "Ngày không hợp lệ" | Đạt |
| UT_UC1.31_19 | WB_UC1.31_19 | TC_UC1.31_19 | `job.to = "2008-09-31"` | Chưa gọi DB | Lỗi "Ngày không hợp lệ" | Đạt |
| UT_UC1.31_20 | WB_UC1.31_20 | TC_UC1.31_20 | `job.to = "2008-09-01"` | Chưa gọi DB | Lỗi "Ngày kết thúc phải sau ngày bắt đầu" | Đạt |
| UT_UC1.31_21 | WB_UC1.31_21 | TC_UC1.31_21 | `certificates = []` | Chưa gọi DB | Lỗi "Thông tin chứng chỉ không được để trống" | Đạt |
| UT_UC1.31_22 | WB_UC1.31_22 | TC_UC1.31_49 | `cert.name = ""` | Chưa gọi DB | Lỗi "Thông tin chứng chỉ không được để trống" | Đạt |
| UT_UC1.31_23 | WB_UC1.31_23 | TC_UC1.31_50 | `cert.issuedBy = ""` | Chưa gọi DB | Lỗi "Thông tin chứng chỉ không được để trống" | Đạt |
| UT_UC1.31_24 | WB_UC1.31_24 | TC_UC1.31_51 | `cert.issuedOn = "2024-04-31"` | Chưa gọi DB | Lỗi "Ngày không hợp lệ" | Đạt |
| UT_UC1.31_25 | WB_UC1.31_25 | TC_UC1.31_22 | `cert.expiresOn = "2026-04-31"` | Chưa gọi DB | Lỗi "Ngày không hợp lệ" | Đạt |
| UT_UC1.31_26 | WB_UC1.31_26 | TC_UC1.31_23 | `cert.expiresOn = "2024-05-09"` | Chưa gọi DB | Lỗi "Ngày hết hạn không được trước ngày cấp" | Đạt |
| UT_UC1.31_27 | WB_UC1.31_27 | TC_UC1.31_53 | `cert.pdfFile = "cc_b2.docx"` | Chưa gọi DB | Lỗi "Chứng chỉ phải là tệp PDF" | Đạt |
| UT_UC1.31_28 | WB_UC1.31_28 | TC_UC1.31_24 | `isForeigner = true`, `visaNo = ""` | Chưa gọi DB | Lỗi "Số Visa không được để trống" | Đạt |
| UT_UC1.31_29 | WB_UC1.31_29 | TC_UC1.31_25 | `visaExpiry = "2028-06-31"` | Chưa gọi DB | Lỗi "Ngày không hợp lệ" | Đạt |
| UT_UC1.31_30 | WB_UC1.31_30 | – (bổ sung C3) | `passportExpiry = "2028-02-30"` | Chưa gọi DB | Lỗi "Ngày không hợp lệ" | Đạt |
| UT_UC1.31_31 | WB_UC1.31_31 | – (bổ sung C3) | `workPermitExpiry = "2028/06/30"` | Chưa gọi DB | Lỗi "Ngày không hợp lệ" | Đạt |
| UT_UC1.31_32 | WB_UC1.31_32 | TC_UC1.31_26 | `workPermitPdf = "gpld_anna.docx"` | Chưa gọi DB | Lỗi "Giấy phép lao động phải là tệp PDF" | Đạt |
| UT_UC1.31_33 | WB_UC1.31_33 | TC_UC1.31_27 | `nationalId = "034088034567"` | `findByNationalId → {id: "e-existing"}` | Lỗi "Số CCCD/CMND đã tồn tại" | Đạt |
| UT_UC1.31_34 | WB_UC1.31_34 | – (bổ sung WB) | `orgUnitId = "0000...0000"` | `findByNationalId→null`, `findOrgUnit→undefined` | Lỗi "Đơn vị không tồn tại" | Đạt |
| UT_UC1.31_35 | WB_UC1.31_35 | TC_UC1.31_33 | `Anna Müller`, `NU`, `.png`, NN, không ĐV | `findByNationalId→null`, không gọi `findOrgUnit` | Thành công, `pending`, không gọi `findOrgUnit` | Đạt |
| UT_UC1.31_36 | WB_UC1.31_36 | – (bổ sung vòng lặp) | 2 CT, 2 CC hợp lệ | `findByNationalId→null`, `findOrgUnit→{active}` | Thành công, lưu đủ 2 CT & 2 CC | Đạt |
| UT_UC1.31_37 | DF_UC1.31_30 | TC_UC1.31_56 | `HS_STD`, `visaNo="OLD_VISA"`, không ĐV (`53 S, 64 S`) | `findByNationalId→null`, không gọi `findOrgUnit` | Thành công, bỏ 7 trường NN dư | Đạt |
| UT_UC1.31_38 | DF_UC1.31_31 | – (bổ sung DFG) | `HS_STD` + NN + `u-cntt` (`53 Đ, 64 Đ`) | `findByNationalId→null`, `findOrgUnit→{active}` | Thành công, lưu đủ 7 trường NN | Đạt |
| UT_UC1.31_39 | WB_UC1.31_39 | – (bổ sung C3) | `orgUnitId = "u-dissolved"` (giải thể) | `findByNationalId→null`, `findOrgUnit→{dissolved}` | Lỗi "Đơn vị không tồn tại" | Đạt |

**d) Mã kiểm thử**

```ts
describe("createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự", () => {
  function expectNoEmployeeSaved() {
    expect(db.findByNationalId).not.toHaveBeenCalled();
    expect(db.insertEmployee).not.toHaveBeenCalled();
    expect(db.insertAuditLog).not.toHaveBeenCalled();
  }

  test("UT_UC1.31_01 Test_CreateEmployee_DuLieuHopLeCoDonVi_TaoThanhCong", async () => {
    // WB_UC1.31_01 – Dữ liệu: TC_UC1.31_28
    givenEmployeeData();
    const res = await createEmployee(HS_STD);
    expect(res).toMatchObject({ staffCode: "CB2026015", workStatus: "pending", contractStatus: "none", orgUnitId: "u-cntt" });
    expect(db.insertEmployee).toHaveBeenCalledTimes(1);
    expect(db.insertAuditLog).toHaveBeenCalledWith("e-new", "CREATE");
  });

  test("UT_UC1.31_02 Test_CreateEmployee_HoTenTrong_BaoLoi", async () => {
    // WB_UC1.31_02 – Dữ liệu: TC_UC1.31_39
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, fullName: "   " })).rejects.toThrow("Họ tên không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_03 Test_CreateEmployee_HoTenCoChuSo_BaoLoi", async () => {
    // WB_UC1.31_03 – Dữ liệu: TC_UC1.31_03
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, fullName: "Lê Hoàng Long 2" })).rejects.toThrow("Họ tên chỉ được chứa chữ cái và khoảng trắng");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_04 Test_CreateEmployee_NgaySinhTrong_BaoLoi", async () => {
    // WB_UC1.31_04 – Dữ liệu: TC_UC1.31_04
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, dob: "" })).rejects.toThrow("Ngày sinh không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_05 Test_CreateEmployee_NgaySinhKhongHopLe_BaoLoi", async () => {
    // WB_UC1.31_05 – Dữ liệu: TC_UC1.31_05
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, dob: "1985-02-31" })).rejects.toThrow("Ngày không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_06 Test_CreateEmployee_ChuaChonGioiTinh_BaoLoi", async () => {
    // WB_UC1.31_06 – Dữ liệu: TC_UC1.31_06
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, gender: "" })).rejects.toThrow("Giới tính không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_07 Test_CreateEmployee_CCCDTrong_BaoLoi", async () => {
    // WB_UC1.31_07 – Dữ liệu: TC_UC1.31_07
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, nationalId: "" })).rejects.toThrow("Số CCCD/CMND không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_08 Test_CreateEmployee_CCCDCoChuCai_BaoLoi", async () => {
    // WB_UC1.31_08 – Dữ liệu: TC_UC1.31_08
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, nationalId: "00108501239A" })).rejects.toThrow("Số CCCD/CMND không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_09 Test_CreateEmployee_EmailTrong_BaoLoi", async () => {
    // WB_UC1.31_09 – Dữ liệu: TC_UC1.31_11
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, email: "" })).rejects.toThrow("Email không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_10 Test_CreateEmployee_EmailSaiDinhDang_BaoLoi", async () => {
    // WB_UC1.31_10 – Dữ liệu: TC_UC1.31_12
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, email: "long.lh@" })).rejects.toThrow("Email không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_11 Test_CreateEmployee_SDTTrong_BaoLoi", async () => {
    // WB_UC1.31_11 – Dữ liệu: TC_UC1.31_13
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, phone: "" })).rejects.toThrow("SĐT liên hệ không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_12 Test_CreateEmployee_SDTCoChuCai_BaoLoi", async () => {
    // WB_UC1.31_12 – Dữ liệu: TC_UC1.31_14
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, phone: "09876abc01" })).rejects.toThrow("Số điện thoại không hợp lệ (chỉ được nhập số)");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_13 Test_CreateEmployee_ThieuAnhChanDung_BaoLoi", async () => {
    // WB_UC1.31_13 – Dữ liệu: TC_UC1.31_15
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, portraitFile: "" })).rejects.toThrow("Ảnh chân dung không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_14 Test_CreateEmployee_AnhChanDungSaiLoai_BaoLoi", async () => {
    // WB_UC1.31_14 – Dữ liệu: TC_UC1.31_16
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, portraitFile: "chan_dung.pdf" })).rejects.toThrow("Ảnh chân dung phải là tệp .jpg hoặc .png");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_15 Test_CreateEmployee_BangCapKhongPhaiPDF_BaoLoi", async () => {
    // WB_UC1.31_15 – Dữ liệu: TC_UC1.31_17
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, degreePdf: "bang_ths.docx" })).rejects.toThrow("Bằng cấp phải là tệp PDF");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_16 Test_CreateEmployee_KhongCoQuaTrinhCongTac_BaoLoi", async () => {
    // WB_UC1.31_16 – Dữ liệu: TC_UC1.31_18
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, workHistories: [] })).rejects.toThrow("Quá trình công tác không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_17 Test_CreateEmployee_CongTacThieuNoiCongTac_BaoLoi", async () => {
    // WB_UC1.31_17 – Dữ liệu: TC_UC1.31_46
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, workHistories: [{ workplace: "", from: "2008-09-01", to: "2012-09-01" }] }))
      .rejects.toThrow("Quá trình công tác không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_18 Test_CreateEmployee_TuNgayCongTacKhongHopLe_BaoLoi", async () => {
    // WB_UC1.31_18 – Dữ liệu: TC_UC1.31_47
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, workHistories: [{ workplace: "ĐHBK", from: "2008-02-30", to: "2012-09-01" }] }))
      .rejects.toThrow("Ngày không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_19 Test_CreateEmployee_DenNgayCongTacKhongHopLe_BaoLoi", async () => {
    // WB_UC1.31_19 – Dữ liệu: TC_UC1.31_19
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, workHistories: [{ workplace: "ĐHBK", from: "2008-09-01", to: "2008-09-31" }] }))
      .rejects.toThrow("Ngày không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_20 Test_CreateEmployee_DenNgayBangTuNgay_BaoLoi", async () => {
    // WB_UC1.31_20 – Dữ liệu: TC_UC1.31_20
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, workHistories: [{ workplace: "ĐHBK", from: "2008-09-01", to: "2008-09-01" }] }))
      .rejects.toThrow("Ngày kết thúc phải sau ngày bắt đầu");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_21 Test_CreateEmployee_KhongCoChungChi_BaoLoi", async () => {
    // WB_UC1.31_21 – Dữ liệu: TC_UC1.31_21
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, certificates: [] })).rejects.toThrow("Thông tin chứng chỉ không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_22 Test_CreateEmployee_ChungChiThieuTen_BaoLoi", async () => {
    // WB_UC1.31_22 – Dữ liệu: TC_UC1.31_49
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, certificates: [{ ...HS_STD.certificates[0], name: "" }] }))
      .rejects.toThrow("Thông tin chứng chỉ không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_23 Test_CreateEmployee_ChungChiThieuNoiCap_BaoLoi", async () => {
    // WB_UC1.31_23 – Dữ liệu: TC_UC1.31_50
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, certificates: [{ ...HS_STD.certificates[0], issuedBy: "" }] }))
      .rejects.toThrow("Thông tin chứng chỉ không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_24 Test_CreateEmployee_NgayCapChungChiKhongHopLe_BaoLoi", async () => {
    // WB_UC1.31_24 – Dữ liệu: TC_UC1.31_51
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, certificates: [{ ...HS_STD.certificates[0], issuedOn: "2024-04-31" }] }))
      .rejects.toThrow("Ngày không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_25 Test_CreateEmployee_NgayHetHanChungChiKhongHopLe_BaoLoi", async () => {
    // WB_UC1.31_25 – Dữ liệu: TC_UC1.31_22
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, certificates: [{ ...HS_STD.certificates[0], expiresOn: "2026-04-31" }] }))
      .rejects.toThrow("Ngày không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_26 Test_CreateEmployee_NgayHetHanTruocNgayCap_BaoLoi", async () => {
    // WB_UC1.31_26 – Dữ liệu: TC_UC1.31_23
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, certificates: [{ ...HS_STD.certificates[0], expiresOn: "2024-05-09" }] }))
      .rejects.toThrow("Ngày hết hạn không được trước ngày cấp");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_27 Test_CreateEmployee_ChungChiKhongPhaiPDF_BaoLoi", async () => {
    // WB_UC1.31_27 – Dữ liệu: TC_UC1.31_53
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, certificates: [{ ...HS_STD.certificates[0], pdfFile: "cc_b2.docx" }] }))
      .rejects.toThrow("Chứng chỉ phải là tệp PDF");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_28 Test_CreateEmployee_NguoiNuocNgoaiThieuVisa_BaoLoi", async () => {
    // WB_UC1.31_28 – Dữ liệu: TC_UC1.31_24
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, ...FOREIGN_STD, visaNo: "" })).rejects.toThrow("Số Visa không được để trống");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_29 Test_CreateEmployee_NgayHetHanVisaKhongHopLe_BaoLoi", async () => {
    // WB_UC1.31_29 – Dữ liệu: TC_UC1.31_25
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, ...FOREIGN_STD, visaExpiry: "2028-06-31" })).rejects.toThrow("Ngày không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_30 Test_CreateEmployee_NgayHetHanHoChieuKhongHopLe_BaoLoi", async () => {
    // WB_UC1.31_30 – bổ sung C3 từ hộp trắng
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, ...FOREIGN_STD, passportExpiry: "2028-02-30" })).rejects.toThrow("Ngày không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_31 Test_CreateEmployee_NgayHetHanGPLDKhongHopLe_BaoLoi", async () => {
    // WB_UC1.31_31 – bổ sung C3 từ hộp trắng
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, ...FOREIGN_STD, workPermitExpiry: "2028/06/30" })).rejects.toThrow("Ngày không hợp lệ");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_32 Test_CreateEmployee_GPLDKhongPhaiPDF_BaoLoi", async () => {
    // WB_UC1.31_32 – Dữ liệu: TC_UC1.31_26
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, ...FOREIGN_STD, workPermitPdf: "gpld_anna.docx" })).rejects.toThrow("Giấy phép lao động phải là tệp PDF");
    expectNoEmployeeSaved();
  });

  test("UT_UC1.31_33 Test_CreateEmployee_CCCDDaTonTai_BaoLoi", async () => {
    // WB_UC1.31_33 – Dữ liệu: TC_UC1.31_27
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, nationalId: CCCD_DA_CO })).rejects.toThrow("Số CCCD/CMND đã tồn tại");
    expect(db.findByNationalId).toHaveBeenCalledWith(CCCD_DA_CO);
    expect(db.nextStaffCode).not.toHaveBeenCalled();
    expect(db.insertEmployee).not.toHaveBeenCalled();
    expect(db.insertAuditLog).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_34 Test_CreateEmployee_DonViKhongTonTai_BaoLoi", async () => {
    // WB_UC1.31_34 (66a Đ) – bổ sung từ hộp trắng
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, orgUnitId: "00000000-0000-4000-8000-000000000000" }))
      .rejects.toThrow("Đơn vị không tồn tại");
    expect(db.nextStaffCode).not.toHaveBeenCalled();
    expect(db.insertEmployee).not.toHaveBeenCalled();
    expect(db.insertAuditLog).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_35 Test_CreateEmployee_NguoiNuocNgoaiKhongDonVi_TaoThanhCong", async () => {
    // WB_UC1.31_35 (11a Đ, 11b S; 53 Đ; 64 S; PNG) – Dữ liệu: TC_UC1.31_33
    givenEmployeeData();
    const res = await createEmployee({
      ...HS_STD,
      ...FOREIGN_STD,
      fullName: "Anna Müller",
      dob: "1990-08-20",
      gender: "NU",
      nationalId: "276090012301",
      email: "anna.m@tlu.edu.vn",
      phone: "+84 912 345 678",
      portraitFile: "chan_dung.png",
      orgUnitId: "",
    });
    expect(db.findOrgUnit).not.toHaveBeenCalled();
    expect(db.insertEmployee).toHaveBeenCalledTimes(1);
    expect(res).toMatchObject({ staffCode: "CB2026015", workStatus: "pending", isForeigner: true, visaNo: "VN2026777" });
    expect(db.insertAuditLog).toHaveBeenCalledWith("e-new", "CREATE");
  });

  test("UT_UC1.31_36 Test_CreateEmployee_NhieuQuaTrinhCongTacVaChungChi_VongLap2Lan", async () => {
    // WB_UC1.31_36 – bổ sung kiểm thử vòng lặp (2 phần tử cho vòng lặp câu 35 và 44)
    givenEmployeeData();
    const res = await createEmployee({
      ...HS_STD,
      workHistories: [
        { workplace: "Trường ĐH Bách khoa Hà Nội", from: "2008-09-01", to: "2012-09-01" },
        { workplace: "Viện CNTT", from: "2012-10-01", to: "2020-08-31" },
      ],
      certificates: [
        HS_STD.certificates[0],
        { name: "Chứng chỉ Sư phạm", issuedBy: "ĐH Sư phạm HN", issuedOn: "2022-01-15", expiresOn: "2027-01-15", pdfFile: "cc_sp.pdf" },
      ],
    });
    expect(res.workHistories).toHaveLength(2);
    expect(res.certificates).toHaveLength(2);
    expect(db.insertEmployee).toHaveBeenCalledTimes(1);
    expect(db.insertAuditLog).toHaveBeenCalledWith("e-new", "CREATE");
  });

  test("UT_UC1.31_37 Test_CreateEmployee_KhongNuocNgoaiKhongDonVi_LoaiTruongMoRong", async () => {
    // DF_UC1.31_36 (53 S, 64 S) – Dữ liệu: TC_UC1.31_56 (tích Người nước ngoài rồi bỏ tích)
    givenEmployeeData();
    const res = await createEmployee({ ...HS_STD, isForeigner: false, visaNo: "OLD_VISA", orgUnitId: "" });
    expect(db.findOrgUnit).not.toHaveBeenCalled();
    expect(db.insertEmployee).toHaveBeenCalledWith(expect.not.objectContaining({ visaNo: "OLD_VISA" }));
    expect(res).toMatchObject({ staffCode: "CB2026015", workStatus: "pending", orgUnitId: "" });
    expect(db.insertAuditLog).toHaveBeenCalledWith("e-new", "CREATE");
  });

  test("UT_UC1.31_38 Test_CreateEmployee_NguoiNuocNgoaiCoDonVi_DuPath", async () => {
    // DF_UC1.31_37 (53 Đ, 64 Đ) – bổ sung All-du-paths cho biến data
    givenEmployeeData();
    const res = await createEmployee({ ...HS_STD, ...FOREIGN_STD, nationalId: "276090012302", orgUnitId: "u-cntt" });
    expect(db.findOrgUnit).toHaveBeenCalledWith("u-cntt");
    expect(db.insertEmployee).toHaveBeenCalledTimes(1);
    expect(res).toMatchObject({ staffCode: "CB2026015", workStatus: "pending", isForeigner: true, orgUnitId: "u-cntt" });
    expect(db.insertAuditLog).toHaveBeenCalledWith("e-new", "CREATE");
  });

  test("UT_UC1.31_39 Test_CreateEmployee_DonViDaGiaiThe_BaoLoi", async () => {
    // WB_UC1.31_39 (66a S, 66b Đ) – kiểm tra X11 đơn vị phải đang hoạt động
    givenEmployeeData();
    await expect(createEmployee({ ...HS_STD, orgUnitId: "u-dissolved" }))
      .rejects.toThrow("Đơn vị không tồn tại");
    expect(db.nextStaffCode).not.toHaveBeenCalled();
    expect(db.insertEmployee).not.toHaveBeenCalled();
    expect(db.insertAuditLog).not.toHaveBeenCalled();
  });
});
```

**e) Giải thích mã:** Arrange dùng `givenEmployeeData()`, Act gọi `createEmployee(...)`, Assert kiểm tra thông báo lỗi chính xác + `expectNoEmployeeSaved()` cho ca lỗi, hoặc kiểm tra `staffCode`, `workStatus`, `insertAuditLog` cho ca thành công.

#### Kiểm thử tự động

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.31-them-ho-so-nhan-su.spec.ts`. Trong 59 ca hộp đen đã thiết kế: **16 đạt / 43 không đạt / 0 chưa có kết quả** trong báo cáo chạy (tỷ lệ đạt 27,1%).

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.31_01 | Hủy khi đang nhập | Dữ liệu chuẩn | Quay lại danh sách nhân sự; không có hồ sơ CCCD `001085012399`. | `TC_UC1.31_01` (mục b) |
| TC_UC1.31_02 | Họ tên để trống | Họ tên: *(trống)* | Báo "Họ tên không được để trống"; đánh dấu mục Thông tin chung; không tạo hồ sơ. | `TC_UC1.31_02` (mục b) |
| TC_UC1.31_03 | Họ tên có chữ số | Họ tên: `Lê Hoàng Long 2` | Báo "Họ tên chỉ được chứa chữ cái và khoảng trắng"; không tạo hồ sơ. | `TC_UC1.31_03` (mục b) |
| TC_UC1.31_04 | Ngày sinh để trống | Ngày sinh: *(trống)* | Báo "Ngày sinh không được để trống"; không tạo hồ sơ. | `TC_UC1.31_04` (mục b) |
| TC_UC1.31_05 | Ngày sinh không có thật | Ngày sinh: `31/02/1985` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_05` (mục b) |
| TC_UC1.31_06 | Chưa chọn giới tính | Giới tính: *(chưa chọn)* | Báo "Giới tính không được để trống"; không tạo hồ sơ. | `TC_UC1.31_06` (mục b) |
| TC_UC1.31_07 | CCCD để trống | CCCD: *(trống)* | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_07` (mục b) |
| TC_UC1.31_08 | CCCD có chữ cái | CCCD: `00108501239A` (12 ký tự) | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_08` (mục b) |
| TC_UC1.31_09 | CCCD 11 chữ số (min-) | CCCD: `00108501239` | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_09` (mục b) |
| TC_UC1.31_10 | CCCD 13 chữ số (max+) | CCCD: `0010850123990` | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_10` (mục b) |
| TC_UC1.31_11 | Email để trống | Email: *(trống)* | Báo "Email không được để trống"; không tạo hồ sơ. | `TC_UC1.31_11` (mục b) |
| TC_UC1.31_12 | Email sai định dạng | Email: `long.lh@` | Báo "Email không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_12` (mục b) |
| TC_UC1.31_13 | SĐT để trống | SĐT: *(trống)* | Báo "SĐT liên hệ không được để trống"; không tạo hồ sơ. | `TC_UC1.31_13` (mục b) |
| TC_UC1.31_14 | SĐT có chữ cái | SĐT: `09876abc01` | Báo "Số điện thoại không hợp lệ (chỉ được nhập số)"; không tạo hồ sơ. | `TC_UC1.31_14` (mục b) |
| TC_UC1.31_15 | Thiếu ảnh chân dung | Ảnh chân dung: *(không tải)* | Báo "Ảnh chân dung không được để trống"; đánh dấu mục Ảnh chân dung; không tạo hồ sơ. | `TC_UC1.31_15` (mục b) |
| TC_UC1.31_16 | Ảnh chân dung sai loại tệp | Ảnh chân dung: `chan_dung.pdf` | Báo "Ảnh chân dung phải là tệp .jpg hoặc .png"; không tạo hồ sơ. | `TC_UC1.31_16` (mục b) |
| TC_UC1.31_17 | Bằng cấp không phải tệp PDF | Bản bằng cấp: `bang_ths.docx` | Báo "Bằng cấp phải là tệp PDF"; đánh dấu mục Bằng cấp; không tạo hồ sơ. | `TC_UC1.31_17` (mục b) |
| TC_UC1.31_18 | Không có quá trình công tác | Quá trình công tác: *(trống)* | Báo "Quá trình công tác không được để trống"; đánh dấu mục Quá trình công tác; không tạo hồ sơ. | `TC_UC1.31_18` (mục b) |
| TC_UC1.31_19 | Ngày công tác không có thật | Công tác từ `01/09/2008` đến `31/09/2008` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_19` (mục b) |
| TC_UC1.31_20 | Đến ngày bằng Từ ngày (min-) | Công tác từ `01/09/2008` đến `01/09/2008` | Báo "Ngày kết thúc phải sau ngày bắt đầu"; không tạo hồ sơ. | `TC_UC1.31_20` (mục b) |
| TC_UC1.31_21 | Không có chứng chỉ | Chứng chỉ: *(trống)* | Báo "Thông tin chứng chỉ không được để trống"; đánh dấu mục Chứng chỉ; không tạo hồ sơ. | `TC_UC1.31_21` (mục b) |
| TC_UC1.31_22 | Ngày hết hạn chứng chỉ không có thật | Chứng chỉ cấp `10/05/2024`, hết hạn `31/04/2026` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_22` (mục b) |
| TC_UC1.31_23 | Ngày hết hạn trước Ngày cấp 1 ngày (min-) | Chứng chỉ cấp `10/05/2024`, hết hạn `09/05/2024` | Báo "Ngày hết hạn không được trước ngày cấp"; không tạo hồ sơ. | `TC_UC1.31_23` (mục b) |
| TC_UC1.31_24 | Người nước ngoài thiếu Số Visa | Số Visa: *(trống)* | Sau khi tích, hiện thêm 7 trường mở rộng; báo "Số Visa không được để trống"; đánh dấu mục Người nước ngoài; không tạo hồ sơ. | `TC_UC1.31_24` (mục b) |
| TC_UC1.31_25 | Người nước ngoài – ngày hết hạn Visa không có thật | Ngày hết hạn Visa: `31/06/2028` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_25` (mục b) |
| TC_UC1.31_26 | Người nước ngoài – GPLĐ không phải PDF | PDF GPLĐ: `gpld_anna.docx` | Báo "Giấy phép lao động phải là tệp PDF"; không tạo hồ sơ. | `TC_UC1.31_26` (mục b) |
| TC_UC1.31_27 | CCCD đã tồn tại | CCCD: `034088034567` (của CB2025103) | Báo "Số CCCD/CMND đã tồn tại"; không tạo hồ sơ. | `TC_UC1.31_27` (mục b) |
| TC_UC1.31_28 | Thêm thành công – giá trị danh nghĩa | Dữ liệu chuẩn (CCCD `001085012399` – 12 chữ số, công tác đến `01/09/2012`, chứng chỉ hết hạn `10/05/2026`, Đơn vị `Khoa CNTT`) | Báo "Thêm mới hồ sơ nhân sự thành công"; sinh mã `CB2026015`; Trạng thái hợp đồng "Chưa hợp đồng", Trạng thái làm việc "Đang chờ xét"; hồ sơ thuộc Khoa CNTT; lịch sử ghi nhận việc tạo hồ sơ. | `TC_UC1.31_28` (mục b) |
| TC_UC1.31_29 | Đến ngày công tác sau Từ ngày 1 ngày (min) | Công tác đến `02/09/2008`; CCCD `001085012400` | Như TC_UC1.31_28. | `TC_UC1.31_29` (mục b) |
| TC_UC1.31_30 | Đến ngày công tác sau Từ ngày 2 ngày (min+) | Công tác đến `03/09/2008`; CCCD `001085012401` | Như TC_UC1.31_28. | `TC_UC1.31_30` (mục b) |
| TC_UC1.31_31 | Ngày hết hạn chứng chỉ bằng Ngày cấp (min) | Chứng chỉ hết hạn `10/05/2024`; CCCD `001085012402` | Như TC_UC1.31_28. | `TC_UC1.31_31` (mục b) |
| TC_UC1.31_32 | Ngày hết hạn chứng chỉ sau Ngày cấp 1 ngày (min+) | Chứng chỉ hết hạn `11/05/2024`; CCCD `001085012403` | Như TC_UC1.31_28. | `TC_UC1.31_32` (mục b) |
| TC_UC1.31_33 | Người nước ngoài đủ trường mở rộng, chưa chọn đơn vị | Họ tên `Anna Müller`, Ngày sinh `20/08/1990`, Giới tính `Nữ`, CCCD `276090012301`, Email `anna.m@tlu.edu.vn`, SĐT `+84 912 345 678`; Visa `VN2026777`, Hộ chiếu `C7654321`, GPLĐ `LD-2026-101` (cùng hết hạn `30/06/2028`), `gpld_anna.pdf`; Đơn vị: *(trống)* | Báo thành công; sinh mã `CB2026015`; "Chưa hợp đồng", "Đang chờ xét"; hồ sơ chưa gắn đơn vị; lưu đủ 7 trường mở rộng. | `TC_UC1.31_33` (mục b) |
| TC_UC1.31_34 | Excel – tệp không phải .xlsx | Tệp: `ds_nhansu.csv` | Báo "Định dạng file không hợp lệ"; không tạo hồ sơ nào. | `TC_UC1.31_34` (mục b) |
| TC_UC1.31_35 | Excel – sai cấu trúc cột | Tệp: `ds_sai_cot.xlsx` (thiếu cột "Số CCCD") | Báo "File không đúng cấu trúc cột của file mẫu"; không tạo hồ sơ nào. | `TC_UC1.31_35` (mục b) |
| TC_UC1.31_36 | Excel – có dòng dữ liệu lỗi | Tệp: `ds_5_thieu.xlsx` (5 dòng; dòng 3 trống Email, dòng 5 Ngày sinh `31/02/1990`) | Báo "Dòng 3: Email không được để trống", "Dòng 5: Ngày không hợp lệ"; không tạo hồ sơ nào (kể cả 3 dòng đúng); quay lại bước tải tệp. | `TC_UC1.31_36` (mục b) |
| TC_UC1.31_37 | Excel – file mẫu hợp lệ | Tệp: `ds_3_nhansu.xlsx` (CCCD `001086012301` → `001086012303`) | Màn hình có liên kết tải file mẫu; tạo 3 hồ sơ mã `CB2026015` → `CB2026017`, đều "Chưa hợp đồng", "Đang chờ xét"; báo thành công. | `TC_UC1.31_37` (mục b) |
| TC_UC1.31_38 | Hủy ở luồng Excel | Tệp: `ds_3_nhansu.xlsx` | Quay lại danh sách nhân sự; không tạo hồ sơ nào (không có CCCD `001086012301` → `001086012303`). | `TC_UC1.31_38` (mục b) |
| TC_UC1.31_39 | Họ tên chỉ gồm khoảng trắng | Họ tên: `"   "` (3 dấu cách) | Báo "Họ tên không được để trống"; không tạo hồ sơ *(giả định: chỉ khoảng trắng coi như trống)*. | `TC_UC1.31_39` (mục b) |
| TC_UC1.31_40 | Hai trường cùng sai – chỉ báo trường đầu tiên | Họ tên: *(trống)*; Email: *(trống)* | Chỉ báo "Họ tên không được để trống", đánh dấu mục Thông tin chung; **không** báo lỗi Email; các trường khác vẫn giữ dữ liệu đã nhập (E1); không tạo hồ sơ. | `TC_UC1.31_40` (mục b) |
| TC_UC1.31_41 | Ngày sinh sai định dạng | Ngày sinh: `1985-05-15` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_41` (mục b) |
| TC_UC1.31_42 | Email có hai dấu @ | Email: `long@lh@tlu.edu.vn` | Báo "Email không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_42` (mục b) |
| TC_UC1.31_43 | Email không có dấu chấm sau @ | Email: `long.lh@tlu` | Báo "Email không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_43` (mục b) |
| TC_UC1.31_44 | Thiếu bản PDF bằng cấp | Bản PDF bằng cấp: *(không tải)* | Báo "Bản PDF bằng cấp không được để trống"; đánh dấu mục Bằng cấp; không tạo hồ sơ. | `TC_UC1.31_44` (mục b) |
| TC_UC1.31_45 | Thông tin gia đình 0 dòng | Thông tin gia đình: *(xóa hết, 0 dòng)* | Báo "Thông tin gia đình không được để trống"; đánh dấu mục Gia đình; không tạo hồ sơ. | `TC_UC1.31_45` (mục b) |
| TC_UC1.31_46 | Quá trình công tác thiếu Nơi công tác | Nơi công tác: *(trống)*; từ `01/09/2008` đến `01/09/2012` | Báo "Quá trình công tác không được để trống"; đánh dấu mục Quá trình công tác; không tạo hồ sơ. | `TC_UC1.31_46` (mục b) |
| TC_UC1.31_47 | Từ ngày công tác không có thật | Công tác từ `30/02/2008` đến `01/09/2012` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_47` (mục b) |
| TC_UC1.31_48 | Từ ngày công tác sai định dạng | Công tác từ `2008-09-01` đến `01/09/2012` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_48` (mục b) |
| TC_UC1.31_49 | Chứng chỉ thiếu Tên | Tên chứng chỉ: *(trống)* | Báo "Thông tin chứng chỉ không được để trống"; đánh dấu mục Chứng chỉ; không tạo hồ sơ. | `TC_UC1.31_49` (mục b) |
| TC_UC1.31_50 | Chứng chỉ thiếu Nơi cấp | Nơi cấp: *(trống)* | Báo "Thông tin chứng chỉ không được để trống"; không tạo hồ sơ. | `TC_UC1.31_50` (mục b) |
| TC_UC1.31_51 | Ngày cấp chứng chỉ không có thật | Chứng chỉ cấp `31/04/2024`, hết hạn `10/05/2026` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_51` (mục b) |
| TC_UC1.31_52 | Ngày cấp chứng chỉ sai định dạng | Chứng chỉ cấp `2024-05-10`, hết hạn `10/05/2026` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_52` (mục b) |
| TC_UC1.31_53 | Bản chứng chỉ không phải PDF | Bản chứng chỉ: `cc_b2.docx` | Báo "Chứng chỉ phải là tệp PDF" *(giả định)*; không tạo hồ sơ. | `TC_UC1.31_53` (mục b) |
| TC_UC1.31_54 | Người nước ngoài – ngày hết hạn Visa sai định dạng | Ngày hết hạn Visa: `2028/06/30` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_54` (mục b) |
| TC_UC1.31_55 | Thêm thành công với ảnh .png | Ảnh chân dung: `chan_dung.png`; CCCD `001085012404` | Như TC_UC1.31_28 (ảnh `.png` được chấp nhận và lưu). | `TC_UC1.31_55` (mục b) |
| TC_UC1.31_56 | Tích Người nước ngoài, nhập sai rồi bỏ tích | Số Visa: *(trống)* khi đang tích; sau đó bỏ tích; CCCD `001085012405` | Khi bỏ tích, 7 trường mở rộng ẩn đi; không báo "Số Visa không được để trống"; như TC_UC1.31_28 (lưu thành công, không lưu trường mở rộng). | `TC_UC1.31_56` (mục b) |
| TC_UC1.31_57 | Excel – tệp không có dòng dữ liệu | Tệp: `ds_rong.xlsx` (chỉ có dòng tiêu đề) | Báo "File không có dữ liệu" *(giả định)*; không tạo hồ sơ nào. | `TC_UC1.31_57` (mục b) |
| TC_UC1.31_58 | Excel – dòng có CCCD đã tồn tại trong CSDL | Tệp: `ds_trung_csdl.xlsx` (3 dòng; dòng 2 CCCD `034088034567`) | Báo "Dòng 2: Số CCCD/CMND đã tồn tại"; không tạo hồ sơ nào (kể cả 2 dòng đúng). | `TC_UC1.31_58` (mục b) |
| TC_UC1.31_59 | Excel – hai dòng trùng CCCD trong cùng tệp | Tệp: `ds_trung_tep.xlsx` (3 dòng; dòng 2 và dòng 3 cùng CCCD `001086012310`) | Báo "Dòng 3: Số CCCD/CMND bị trùng với dòng 2" *(giả định)*; không tạo hồ sơ nào. | `TC_UC1.31_59` (mục b) |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.31: THÊM MỚI HỒ SƠ NHÂN SỰ (Ngô Quang Tùng)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.31_01 … TC_UC1.31_59.
import path from "node:path";
import type { Page } from "@playwright/test";
import { sql } from "./support/db";
import { resetSampleStaff } from "./support/employees";
import { FILES_DIR } from "./support/contracts";
import { expect, expectMessage, expectMessageSoft, isoDate, loginTccb, pressButton, shownMessages, test, typeDate } from "./support/fixtures";

type Job = { workplace: string; from: string; to: string } | null;
type Cert = { name: string; issuedBy: string; issuedOn: string; expiresOn: string; pdf?: string } | null;
type Foreign = { visa: string; visaExpiry: string; passport: string; passportExpiry: string; permit: string; permitExpiry: string; permitPdf: string } | null;
type Data = {
  fullName: string; dob: string; gender: string | null; cccd: string; email: string; phone: string;
  hometown: string; address: string; portrait: string | null; education: string; rank: string;
  family: { relation: string; name: string }; bank: { name: string; no: string };
  party: { type: string; joinedOn: string; details: string };
  degree: { name: string; school: string; pdf: string | null };
  job: Job; cert: Cert; foreign: Foreign; unit: string | null;
};

/** Dữ liệu chuẩn (X1–X11). Trường bắt buộc của biểu mẫu mà bảng ca không cho giá trị: ghi "(bổ sung)". */
const STD: Data = {
  fullName: "Lê Hoàng Long", dob: "15/05/1985", gender: "Nam", cccd: "001085012399",
  email: "long.lh@tlu.edu.vn", phone: "0987650001",
  hometown: "Nam Định", address: "175 Tây Sơn, Đống Đa, Hà Nội", portrait: "chan_dung.jpg",
  education: "12/12", rank: "Thạc sĩ",
  family: { relation: "Cha", name: "Lê Văn Hùng" },
  bank: { name: "Vietcombank", no: "0011004455667" },
  party: { type: "Đoàn", joinedOn: "26/03/2001", details: "Vào Đoàn TNCS Hồ Chí Minh" }, // details (bổ sung)
  degree: { name: "Thạc sĩ Khoa học máy tính", school: "Trường Đại học Thủy Lợi", pdf: "bang_ths.pdf" }, // school (bổ sung)
  job: { workplace: "Trường ĐH Bách khoa Hà Nội", from: "01/09/2008", to: "01/09/2012" },
  cert: { name: "Chứng chỉ tiếng Anh B2", issuedBy: "IIG Việt Nam", issuedOn: "10/05/2024", expiresOn: "10/05/2026" }, // issuedBy (bổ sung)
  foreign: null,
  unit: "Khoa CNTT",
};
const FOREIGN: NonNullable<Foreign> = {
  visa: "VN2026777", visaExpiry: "30/06/2028", passport: "C7654321", passportExpiry: "30/06/2028",
  permit: "LD-2026-101", permitExpiry: "30/06/2028", permitPdf: "gpld_anna.pdf",
};

/** Số CCCD mà các ca có thể tạo ra – xóa trước mỗi ca. */
const CREATED_CCCD = [
  "001085012399", "001085012400", "001085012401", "001085012402", "001085012403", "276090012301",
  "001086012301", "001086012302", "001086012303", "001086012311", "001086012312", "001086012313",
  "001086012314", "001086012315", "00108501239A", "00108501239", "0010850123990",
  "001085012404", "001085012405", "001086012321", "001086012323", "001086012331", "001086012310",
];

async function cleanup() {
  await sql("delete from employees where national_id = any($1)", [CREATED_CCCD]);
  await sql("delete from employees where full_name in ('Lê Hoàng Long 2', 'Anna Müller') or email in ('long.lh@tlu.edu.vn', 'anna.m@tlu.edu.vn')");
}
async function employeeByCccd(cccd: string) {
  const [row] = await sql(
    `select e.id, e.staff_code, e.full_name, e.contract_status, e.work_status, u.unit_name unit, e.is_foreigner,
            p.visa_no visa_number, p.visa_expires_on::text visa_expiry, p.passport_no passport_number,
            p.passport_expires_on::text passport_expiry, p.work_permit_no work_permit_number,
            p.work_permit_expires_on::text work_permit_expiry, p.work_permit_file_id
       from employees e left join org_units u on u.id = e.current_org_unit_id
       left join employee_foreign_work_permits p on p.employee_id = e.id
      where e.national_id = $1`,
    [cccd],
  );
  return row ?? null;
}

const MSG = {
  nameEmpty: "Họ tên không được để trống",
  nameChars: "Họ tên chỉ được chứa chữ cái và khoảng trắng",
  dobEmpty: "Ngày sinh không được để trống",
  dateInvalid: "Ngày không hợp lệ",
  gender: "Giới tính không được để trống",
  cccd: "Số CCCD/CMND không hợp lệ",
  emailEmpty: "Email không được để trống",
  email: "Email không hợp lệ",
  phoneEmpty: "SĐT liên hệ không được để trống",
  phone: "Số điện thoại không hợp lệ (chỉ được nhập số)",
  portraitEmpty: "Ảnh chân dung không được để trống",
  portraitType: "Ảnh chân dung phải là tệp .jpg hoặc .png",
  degreePdf: "Bằng cấp phải là tệp PDF",
  jobEmpty: "Quá trình công tác không được để trống",
  jobOrder: "Ngày kết thúc phải sau ngày bắt đầu",
  certEmpty: "Thông tin chứng chỉ không được để trống",
  certOrder: "Ngày hết hạn không được trước ngày cấp",
  visa: "Số Visa không được để trống",
  permitPdf: "Giấy phép lao động phải là tệp PDF",
  cccdExists: "Số CCCD/CMND đã tồn tại",
  success: "Thêm mới hồ sơ nhân sự thành công",
};

const section = (page: Page, title: string) => page.locator("section", { has: page.getByText(title, { exact: true }) });
const input = (page: Page, name: string) => page.locator(`[name="${name}"]`);
const file = (name: string) => path.join(FILES_DIR, name);

async function choose(page: Page, label: RegExp, option: string) {
  await page.getByRole("combobox", { name: label }).click();
  await page.getByRole("option", { name: option, exact: true }).click();
}

/** Trường của bảng ca mà biểu mẫu của hệ thống không có: ghi chú lại (không chặn ca kiểm thử). */
function note(text: string) {
  test.info().annotations.push({ type: "Ghi chú", description: text });
}

/** Bước 2: nhập biểu mẫu "Thêm hồ sơ nhân sự". */
async function fillForm(page: Page, d: Data) {
  if (d.portrait) await page.locator("#portrait-upload").setInputFiles(file(d.portrait));
  await input(page, "fullName").fill(d.fullName);
  if (d.gender) await choose(page, /^Giới tính/, d.gender);
  await typeDate(input(page, "dob"), d.dob);
  await input(page, "hometown").fill(d.hometown);
  await input(page, "email").fill(d.email);
  await input(page, "phone").fill(d.phone);
  await input(page, "address").fill(d.address);
  await input(page, "nationalId").fill(d.cccd);
  if (d.foreign) {
    await section(page, "NGƯỜI NƯỚC NGOÀI").getByRole("checkbox").check();
    await input(page, "visaNumber").fill(d.foreign.visa);
    await typeDate(input(page, "visaExpiry"), d.foreign.visaExpiry);
    await input(page, "passportNumber").fill(d.foreign.passport);
    await typeDate(input(page, "passportExpiry"), d.foreign.passportExpiry);
    await input(page, "workPermitNumber").fill(d.foreign.permit);
    await typeDate(input(page, "workPermitExpiry"), d.foreign.permitExpiry);
    await page.locator("#work-permit-pdf").setInputFiles(file(d.foreign.permitPdf));
  }
  await choose(page, /^Mối quan hệ/, d.family.relation);
  await input(page, "familyMembers.0.fullName").fill(d.family.name);
  if (d.job) {
    await input(page, "previousJobs.0.workplace").fill(d.job.workplace);
    await typeDate(input(page, "previousJobs.0.startedOn"), d.job.from);
    await typeDate(input(page, "previousJobs.0.endedOn"), d.job.to);
  } else {
    await section(page, "LỊCH SỬ CÔNG TÁC").locator("button:has(svg.lucide-minus)").first().click(); // bỏ dòng
  }
  await input(page, "bankAccounts.0.bankName").fill(d.bank.name);
  await input(page, "bankAccounts.0.accountNo").fill(d.bank.no);
  await choose(page, /^Loại tổ chức/, d.party.type);
  await typeDate(input(page, "partyMemberships.0.joinedOn"), d.party.joinedOn);
  await input(page, "partyMemberships.0.details").fill(d.party.details);
  await choose(page, /^Trình độ văn hóa/, d.education);
  await choose(page, /^Học hàm\/Học vị/, d.rank);
  await input(page, "degrees.0.degreeName").fill(d.degree.name);
  await input(page, "degrees.0.school").fill(d.degree.school);
  if (d.degree.pdf) await page.locator("#degree-pdf-0").setInputFiles(file(d.degree.pdf));
  if (d.cert) {
    await input(page, "certificates.0.certName").fill(d.cert.name);
    await input(page, "certificates.0.issuedBy").fill(d.cert.issuedBy);
    const dates = page.locator('[name^="certificates.0."][type="date"]');
    if ((await dates.count()) >= 2) {
      await typeDate(dates.nth(0), d.cert.issuedOn);
      await typeDate(dates.nth(1), d.cert.expiresOn);
    } else note("Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được");
    if (d.cert.pdf) await page.locator("#cert-pdf-0").setInputFiles(file(d.cert.pdf));
  } else {
    await section(page, "THÔNG TIN CHỨNG CHỈ").locator("button:has(svg.lucide-minus)").first().click(); // bỏ dòng
  }
  if (d.unit) note(`Biểu mẫu không có trường Đơn vị công tác – không chọn được "${d.unit}"`);
  note("Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề");
  await page.waitForTimeout(300); // chờ các tệp tải lên xong
}

/** Bước 3: nhấn "Lưu" (nút "Lưu hồ sơ nhân sự"). */
async function save(page: Page) {
  const btn = page.getByRole("button", { name: /Lưu hồ sơ nhân sự|Đang tải file|Đang lưu/ });
  await expect(page.getByRole("button", { name: "Lưu hồ sơ nhân sự" })).toBeEnabled({ timeout: 15_000 });
  await pressButton(btn);
}

test.describe("UC 1.31 – Thêm mới hồ sơ nhân sự", () => {
  test.beforeAll(async () => {
    await resetSampleStaff(); // CB2025103 dùng CCCD 034088034567
  });
  test.afterAll(async () => {
    await cleanup();
  });

  test.beforeEach(async ({ page }) => {
    await cleanup();
    await loginTccb(page);
    await page.goto("/employees");
  });

  /** Bước 1: tại danh sách nhân sự nhấn "Thêm mới" (nút "Thêm hồ sơ nhân sự"). */
  async function openForm(page: Page) {
    await page.getByRole("link", { name: "Thêm hồ sơ nhân sự" }).click();
    await expect(input(page, "fullName")).toBeVisible();
  }

  test("TC_UC1.31_01 – Hủy khi đang nhập", async ({ page }) => {
    await openForm(page);
    await fillForm(page, STD);
    await page.getByRole("button", { name: "Hủy" }).click();
    await expect(page, "quay lại danh sách nhân sự").toHaveURL(/\/employees\/?(\?.*)?$/);
    expect(await employeeByCccd(STD.cccd), "không có hồ sơ CCCD 001085012399").toBeNull();
  });

  // ------------------------------------------------------------------ một trường sai
  const invalid: Array<[string, string, Partial<Data>, string]> = [
    ["TC_UC1.31_02", "Họ tên để trống", { fullName: "" }, MSG.nameEmpty],
    ["TC_UC1.31_03", "Họ tên có chữ số", { fullName: "Lê Hoàng Long 2" }, MSG.nameChars],
    ["TC_UC1.31_04", "Ngày sinh để trống", { dob: "" }, MSG.dobEmpty],
    ["TC_UC1.31_05", "Ngày sinh không có thật", { dob: "31/02/1985" }, MSG.dateInvalid],
    ["TC_UC1.31_06", "Chưa chọn giới tính", { gender: null }, MSG.gender],
    ["TC_UC1.31_07", "CCCD để trống", { cccd: "" }, MSG.cccd],
    ["TC_UC1.31_08", "CCCD có chữ cái", { cccd: "00108501239A" }, MSG.cccd],
    ["TC_UC1.31_09", "CCCD 11 chữ số (min-)", { cccd: "00108501239" }, MSG.cccd],
    ["TC_UC1.31_10", "CCCD 13 chữ số (max+)", { cccd: "0010850123990" }, MSG.cccd],
    ["TC_UC1.31_11", "Email để trống", { email: "" }, MSG.emailEmpty],
    ["TC_UC1.31_12", "Email sai định dạng", { email: "long.lh@" }, MSG.email],
    ["TC_UC1.31_13", "SĐT để trống", { phone: "" }, MSG.phoneEmpty],
    ["TC_UC1.31_14", "SĐT có chữ cái", { phone: "09876abc01" }, MSG.phone],
    ["TC_UC1.31_15", "Thiếu ảnh chân dung", { portrait: null }, MSG.portraitEmpty],
    ["TC_UC1.31_16", "Ảnh chân dung sai loại tệp", { portrait: "chan_dung.pdf" }, MSG.portraitType],
    ["TC_UC1.31_17", "Bằng cấp không phải tệp PDF", { degree: { ...STD.degree, pdf: "bang_ths.docx" } }, MSG.degreePdf],
    ["TC_UC1.31_18", "Không có quá trình công tác", { job: null }, MSG.jobEmpty],
    ["TC_UC1.31_19", "Ngày công tác không có thật", { job: { ...STD.job!, to: "31/09/2008" } }, MSG.dateInvalid],
    ["TC_UC1.31_20", "Đến ngày bằng Từ ngày (min-)", { job: { ...STD.job!, to: "01/09/2008" } }, MSG.jobOrder],
    ["TC_UC1.31_21", "Không có chứng chỉ", { cert: null }, MSG.certEmpty],
    ["TC_UC1.31_22", "Ngày hết hạn chứng chỉ không có thật", { cert: { ...STD.cert!, expiresOn: "31/04/2026" } }, MSG.dateInvalid],
    ["TC_UC1.31_23", "Ngày hết hạn trước Ngày cấp 1 ngày (min-)", { cert: { ...STD.cert!, expiresOn: "09/05/2024" } }, MSG.certOrder],
    ["TC_UC1.31_24", "Người nước ngoài thiếu Số Visa", { foreign: { ...FOREIGN, visa: "" } }, MSG.visa],
    ["TC_UC1.31_25", "Người nước ngoài – ngày hết hạn Visa không có thật", { foreign: { ...FOREIGN, visaExpiry: "31/06/2028" } }, MSG.dateInvalid],
    ["TC_UC1.31_26", "Người nước ngoài – GPLĐ không phải PDF", { foreign: { ...FOREIGN, permitPdf: "gpld_anna.docx" } }, MSG.permitPdf],
    ["TC_UC1.31_27", "CCCD đã tồn tại", { cccd: "034088034567" }, MSG.cccdExists],
    ["TC_UC1.31_39", "Họ tên chỉ gồm khoảng trắng", { fullName: "   " }, MSG.nameEmpty],
    ["TC_UC1.31_41", "Ngày sinh sai định dạng", { dob: "1985-05-15" }, MSG.dateInvalid],
    ["TC_UC1.31_42", "Email có hai dấu @", { email: "long@lh@tlu.edu.vn" }, MSG.email],
    ["TC_UC1.31_43", "Email không có dấu chấm sau @", { email: "long.lh@tlu" }, MSG.email],
    ["TC_UC1.31_44", "Thiếu bản PDF bằng cấp", { degree: { ...STD.degree, pdf: null } }, "Bản PDF bằng cấp không được để trống"],
    ["TC_UC1.31_46", "Quá trình công tác thiếu Nơi công tác", { job: { ...STD.job!, workplace: "" } }, MSG.jobEmpty],
    ["TC_UC1.31_47", "Từ ngày công tác không có thật", { job: { ...STD.job!, from: "30/02/2008" } }, MSG.dateInvalid],
    ["TC_UC1.31_48", "Từ ngày công tác sai định dạng", { job: { ...STD.job!, from: "2008-09-01" } }, MSG.dateInvalid],
    ["TC_UC1.31_49", "Chứng chỉ thiếu Tên", { cert: { ...STD.cert!, name: "" } }, MSG.certEmpty],
    ["TC_UC1.31_50", "Chứng chỉ thiếu Nơi cấp", { cert: { ...STD.cert!, issuedBy: "" } }, MSG.certEmpty],
    ["TC_UC1.31_51", "Ngày cấp chứng chỉ không có thật", { cert: { ...STD.cert!, issuedOn: "31/04/2024" } }, MSG.dateInvalid],
    ["TC_UC1.31_52", "Ngày cấp chứng chỉ sai định dạng", { cert: { ...STD.cert!, issuedOn: "2024-05-10" } }, MSG.dateInvalid],
    ["TC_UC1.31_53", "Bản chứng chỉ không phải PDF", { cert: { ...STD.cert!, pdf: "cc_b2.docx" } }, "Chứng chỉ phải là tệp PDF"],
    ["TC_UC1.31_54", "Người nước ngoài – ngày hết hạn Visa sai định dạng", { foreign: { ...FOREIGN, visaExpiry: "2028/06/30" } }, MSG.dateInvalid],
  ];
  /** Ca có kết quả mong đợi "đánh dấu tab …" → mục tương ứng của biểu mẫu. */
  const MARKED_TAB: Record<string, string> = {
    "TC_UC1.31_02": "THÔNG TIN CÁ NHÂN", // tab Thông tin chung
    "TC_UC1.31_15": "THÔNG TIN CÁ NHÂN", // tab Ảnh chân dung (ô ảnh nằm trong mục này)
    "TC_UC1.31_17": "THÔNG TIN BẰNG CẤP",
    "TC_UC1.31_18": "LỊCH SỬ CÔNG TÁC", // tab Quá trình công tác
    "TC_UC1.31_21": "THÔNG TIN CHỨNG CHỈ",
    "TC_UC1.31_24": "NGƯỜI NƯỚC NGOÀI",
    "TC_UC1.31_44": "THÔNG TIN BẰNG CẤP",
    "TC_UC1.31_46": "LỊCH SỬ CÔNG TÁC",
    "TC_UC1.31_49": "THÔNG TIN CHỨNG CHỈ",
  };
  for (const [id, title, change, message] of invalid) {
    test(`${id} – ${title}`, async ({ page }) => {
      const d = { ...STD, ...change };
      const [{ n: before }] = await sql("select count(*)::int n from employees");
      await openForm(page);
      if (["TC_UC1.31_22", "TC_UC1.31_23"].includes(id)) {
        // Biến của ca là Ngày cấp / Ngày hết hạn chứng chỉ – biểu mẫu phải có hai trường này
        await expect(page.locator('[name^="certificates.0."][type="date"]'), "biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ").toHaveCount(2);
      }
      await fillForm(page, d);
      if (d.foreign) {
        await expect(
          page.locator(
            '[name="visaNumber"], [name="visaExpiry"], [name="passportNumber"], [name="passportExpiry"], [name="workPermitNumber"], [name="workPermitExpiry"], #work-permit-pdf',
          ),
          "tích Người nước ngoài thì hiện thêm 7 trường mở rộng",
        ).toHaveCount(7);
      }
      await save(page);
      await expectMessage(page, message);
      if (MARKED_TAB[id]) {
        // Biểu mẫu của hệ thống chia thành các mục (không phải tab); mục có lỗi hiện "(có lỗi)" ở tiêu đề
        await expect
          .soft(page.locator("span", { hasText: MARKED_TAB[id] }).filter({ hasText: "(có lỗi)" }), `đánh dấu mục ${MARKED_TAB[id]}`)
          .toHaveCount(1);
      }
      await expect(input(page, "fullName"), "quay lại biểu mẫu, giữ dữ liệu").toBeVisible();
      const [{ n: after }] = await sql("select count(*)::int n from employees");
      expect(after, "không tạo hồ sơ").toBe(before);
    });
  }

  // ------------------------------------------------------------------ thêm thành công
  const ok: Array<[string, string, Partial<Data>]> = [
    ["TC_UC1.31_28", "Thêm thành công – giá trị danh nghĩa", {}],
    ["TC_UC1.31_29", "Đến ngày công tác sau Từ ngày 1 ngày (min)", { cccd: "001085012400", job: { ...STD.job!, to: "02/09/2008" } }],
    ["TC_UC1.31_30", "Đến ngày công tác sau Từ ngày 2 ngày (min+)", { cccd: "001085012401", job: { ...STD.job!, to: "03/09/2008" } }],
    ["TC_UC1.31_31", "Ngày hết hạn chứng chỉ bằng Ngày cấp (min)", { cccd: "001085012402", cert: { ...STD.cert!, expiresOn: "10/05/2024" } }],
    ["TC_UC1.31_32", "Ngày hết hạn chứng chỉ sau Ngày cấp 1 ngày (min+)", { cccd: "001085012403", cert: { ...STD.cert!, expiresOn: "11/05/2024" } }],
    [
      "TC_UC1.31_33",
      "Người nước ngoài đủ trường mở rộng, chưa chọn đơn vị",
      { fullName: "Anna Müller", dob: "20/08/1990", gender: "Nữ", cccd: "276090012301", email: "anna.m@tlu.edu.vn", phone: "+84 912 345 678", foreign: FOREIGN, unit: null },
    ],    ["TC_UC1.31_55", "Thêm thành công với ảnh .png", { cccd: "001085012404", portrait: "chan_dung.png" }],
  ];
  for (const [id, title, change] of ok) {
    test(`${id} – ${title}`, async ({ page }) => {
      const d = { ...STD, ...change };
      if (["TC_UC1.31_31", "TC_UC1.31_32"].includes(id)) {
        await openForm(page);
        await expect(page.locator('[name^="certificates.0."][type="date"]'), "biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ").toHaveCount(2);
      } else await openForm(page);
      await fillForm(page, d);
      const [expectedCode] = await nextStaffCodes(1);
      await save(page);
      await expectMessageSoft(page, id === "TC_UC1.31_33" ? "thành công" : MSG.success);
      await expect(page, "quay lại danh sách").toHaveURL(/\/employees\/?(\?.*)?$/);
      const e = await employeeByCccd(d.cccd);
      expect(e, "đã tạo hồ sơ").not.toBeNull();
      test.info().annotations.push({ type: "Mã cán bộ được sinh", description: e.staff_code });
      expect(e.staff_code, `sinh mã kế tiếp ${expectedCode} (CB + năm + số thứ tự)`).toBe(expectedCode);
      expect([e.contract_status, e.work_status], '"Chưa hợp đồng", "Đang chờ xét"').toEqual(["none", "pending"]);
      if (d.foreign) {
        expect(e.unit, "hồ sơ chưa gắn đơn vị").toBeNull();
        expect(
          [e.visa_number, e.visa_expiry, e.passport_number, e.passport_expiry, e.work_permit_number, e.work_permit_expiry, !!e.work_permit_file_id],
          "lưu đủ 7 trường mở rộng",
        ).toEqual([FOREIGN.visa, isoDate(FOREIGN.visaExpiry), FOREIGN.passport, isoDate(FOREIGN.passportExpiry), FOREIGN.permit, isoDate(FOREIGN.permitExpiry), true]);
      } else {
        expect.soft(e.unit, "hồ sơ thuộc Khoa CNTT").toBe("Khoa CNTT");
        const [{ n }] = await sql("select count(*)::int n from audit_logs where entity_id = $1", [e.id]);
        expect(n, "lịch sử ghi nhận việc tạo hồ sơ").toBeGreaterThanOrEqual(1);
      }
    });
  }

  /**
   * Bảng ca giả định CSDL được khôi phục trước mỗi ca (năm 2026 có sẵn 14 hồ sơ → mã mới là CB2026015).
   * Bộ kiểm thử tự động không khôi phục CSDL giữa các ca, nên "CB2026015" được hiểu đúng nghĩa của nó:
   * mã kế tiếp sau mã lớn nhất của năm 2026 đang có trong CSDL ngay trước khi lưu.
   */
  async function nextStaffCodes(n: number) {
    const [{ max }] = await sql(
      "select coalesce(max(substring(staff_code from 7)::int), 0) max from employees where staff_code ~ '^CB2026[0-9]{3}$'",
    );
    return Array.from({ length: n }, (_, i) => `CB2026${String(max + 1 + i).padStart(3, "0")}`);
  }

  // ------------------------------------------------------------------ luồng A1: thêm từ Excel
  const excelDialog = (page: Page) => page.getByRole("dialog", { name: "Thêm mới từ Excel" });
  async function importExcel(page: Page, name: string) {
    await page.getByRole("button", { name: "Thêm mới từ Excel" }).click();
    await expect(excelDialog(page)).toBeVisible();
    await excelDialog(page).locator('input[type="file"]').setInputFiles(file(name));
    const importBtn = excelDialog(page).getByRole("button", { name: "Import", exact: true });
    if (await importBtn.isEnabled()) await importBtn.click();
    else note(`Nút "Import" bị vô hiệu hóa sau khi chọn tệp ${name}`);
  }
  const importedCount = async (cccds: string[]) =>
    (await sql("select count(*)::int n from employees where national_id = any($1)", [cccds]))[0].n as number;

  test("TC_UC1.31_34 – Excel – tệp không phải .xlsx", async ({ page }) => {
    await importExcel(page, "ds_nhansu.csv");
    await expectMessage(page, "Định dạng file không hợp lệ");
    expect(await importedCount(["001086012301"]), "không tạo hồ sơ nào").toBe(0);
  });

  test("TC_UC1.31_35 – Excel – sai cấu trúc cột", async ({ page }) => {
    const [{ n: before }] = await sql("select count(*)::int n from employees");
    await importExcel(page, "ds_sai_cot.xlsx");
    await expectMessage(page, "File không đúng cấu trúc cột của file mẫu");
    const [{ n: after }] = await sql("select count(*)::int n from employees");
    expect(after, "không tạo hồ sơ nào").toBe(before);
  });

  test("TC_UC1.31_36 – Excel – có dòng dữ liệu lỗi", async ({ page }) => {
    await importExcel(page, "ds_5_thieu.xlsx");
    await expect(excelDialog(page).locator("tbody tr").first(), "hiện bảng lỗi theo dòng").toBeVisible();
    for (const [row, msg] of [["3", "Email không được để trống"], ["5", "Ngày không hợp lệ"]]) {
      const shown = (await excelDialog(page).locator("tbody tr").allInnerTexts()).map((t) => t.replace(/\s+/g, " ").trim());
      expect.soft(shown.some((t) => t.trim().startsWith(row) && t.includes(msg)), `báo "Dòng ${row}: ${msg}" (hệ thống hiển thị: ${shown.join(" | ")})`).toBe(true);
    }
    expect(await importedCount(["001086012311", "001086012312", "001086012313", "001086012314", "001086012315"]), "không tạo hồ sơ nào (kể cả 3 dòng đúng)").toBe(0);
    await expect(excelDialog(page), "quay lại bước tải tệp").toBeVisible();
  });

  test("TC_UC1.31_37 – Excel – file mẫu hợp lệ", async ({ page }) => {
    await page.getByRole("button", { name: "Thêm mới từ Excel" }).click();
    await expect(excelDialog(page).getByText("Tải về file mẫu theo định dạng quy định"), "có liên kết tải file mẫu").toBeVisible();
    await excelDialog(page).locator('input[type="file"]').setInputFiles(file("ds_3_nhansu.xlsx"));
    const expectedCodes = await nextStaffCodes(3);
    await excelDialog(page).getByRole("button", { name: "Import", exact: true }).click();
    await expectMessage(page, "thành công");
    const rows = await sql(
      "select staff_code, contract_status, work_status from employees where national_id = any($1) order by national_id",
      [["001086012301", "001086012302", "001086012303"]],
    );
    expect(rows, "tạo 3 hồ sơ").toHaveLength(3);
    expect(rows.map((r) => r.staff_code), `sinh 3 mã liên tiếp ${expectedCodes.join(" → ")}`).toEqual(expectedCodes);
    for (const r of rows) {
      expect([r.contract_status, r.work_status], '"Chưa hợp đồng", "Đang chờ xét"').toEqual(["none", "pending"]);
    }
    test.info().annotations.push({ type: "Mã cán bộ được sinh", description: rows.map((r) => r.staff_code).join(", ") });
  });

  // ------------------------------------------------------------------ các ca bổ sung
  /** Lỗi + đánh dấu mục + không tạo hồ sơ (như vòng lặp ca không hợp lệ). */
  async function expectRejected(page: Page, message: string, before: number, tab?: string) {
    await expectMessage(page, message);
    if (tab) {
      await expect
        .soft(page.locator("span", { hasText: tab }).filter({ hasText: "(có lỗi)" }), `đánh dấu mục ${tab}`)
        .toHaveCount(1);
    }
    await expect(input(page, "fullName"), "quay lại biểu mẫu, giữ dữ liệu").toBeVisible();
    const [{ n: after }] = await sql("select count(*)::int n from employees");
    expect(after, "không tạo hồ sơ").toBe(before);
  }

  test("TC_UC1.31_38 – Hủy ở luồng Excel", async ({ page }) => {
    await page.getByRole("button", { name: "Thêm mới từ Excel" }).click();
    await expect(excelDialog(page)).toBeVisible();
    await excelDialog(page).locator('input[type="file"]').setInputFiles(file("ds_3_nhansu.xlsx"));
    await excelDialog(page).getByRole("button", { name: "Hủy" }).click();
    await expect(excelDialog(page)).toBeHidden();
    await expect(page, "quay lại danh sách nhân sự").toHaveURL(/\/employees\/?(\?.*)?$/);
    expect(await importedCount(["001086012301", "001086012302", "001086012303"]), "không tạo hồ sơ nào").toBe(0);
  });

  test("TC_UC1.31_40 – Hai trường cùng sai – chỉ báo trường đầu tiên", async ({ page }) => {
    const [{ n: before }] = await sql("select count(*)::int n from employees");
    await openForm(page);
    await fillForm(page, { ...STD, fullName: "", email: "" });
    await save(page);
    await expectRejected(page, MSG.nameEmpty, before, "THÔNG TIN CÁ NHÂN");
    await expect(page.getByText(MSG.emailEmpty), "không báo lỗi Email").toHaveCount(0);
    await expect(input(page, "phone"), "các trường khác giữ dữ liệu đã nhập").toHaveValue(STD.phone);
    await expect(input(page, "nationalId")).toHaveValue(STD.cccd);
  });

  test("TC_UC1.31_45 – Thông tin gia đình 0 dòng", async ({ page }) => {
    const [{ n: before }] = await sql("select count(*)::int n from employees");
    await openForm(page);
    await fillForm(page, STD);
    await section(page, "THÔNG TIN GIA ĐÌNH").locator("button:has(svg.lucide-minus)").first().click(); // xóa hết, 0 dòng
    await expect(input(page, "familyMembers.0.fullName")).toHaveCount(0);
    await save(page);
    await expectRejected(page, "Thông tin gia đình không được để trống", before, "THÔNG TIN GIA ĐÌNH");
  });

  test("TC_UC1.31_56 – Tích Người nước ngoài, nhập sai rồi bỏ tích", async ({ page }) => {
    const d = { ...STD, cccd: "001085012405", foreign: { ...FOREIGN, visa: "" } };
    await openForm(page);
    await fillForm(page, d);
    await section(page, "NGƯỜI NƯỚC NGOÀI").getByRole("checkbox").uncheck();
    await expect(
      page.locator('[name="visaNumber"], [name="visaExpiry"], [name="passportNumber"], [name="passportExpiry"], [name="workPermitNumber"], [name="workPermitExpiry"], #work-permit-pdf'),
      "bỏ tích thì 7 trường mở rộng ẩn đi",
    ).toHaveCount(0);
    const [expectedCode] = await nextStaffCodes(1);
    await save(page);
    await expectMessageSoft(page, MSG.success);
    await expect(page.getByText(MSG.visa), 'không báo "Số Visa không được để trống"').toHaveCount(0);
    const e = await employeeByCccd(d.cccd);
    expect(e, "đã tạo hồ sơ").not.toBeNull();
    expect(e.staff_code).toBe(expectedCode);
    expect(e.is_foreigner, "không phải người nước ngoài").toBe(false);
    expect([e.visa_number, e.passport_number, e.work_permit_number], "không lưu trường mở rộng").toEqual([null, null, null]);
  });

  test("TC_UC1.31_57 – Excel – tệp không có dòng dữ liệu", async ({ page }) => {
    const [{ n: before }] = await sql("select count(*)::int n from employees");
    await importExcel(page, "ds_rong.xlsx");
    await expectMessage(page, "File không có dữ liệu");
    const [{ n: after }] = await sql("select count(*)::int n from employees");
    expect(after, "không tạo hồ sơ nào").toBe(before);
  });

  for (const [id, title, name, row, msg, cccds] of [
    ["TC_UC1.31_58", "Excel – dòng có CCCD đã tồn tại trong CSDL", "ds_trung_csdl.xlsx", "2", "Số CCCD/CMND đã tồn tại", ["001086012321", "001086012323"]],
    ["TC_UC1.31_59", "Excel – hai dòng trùng CCCD trong cùng tệp", "ds_trung_tep.xlsx", "3", "Số CCCD/CMND bị trùng với dòng 2", ["001086012331", "001086012310"]],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await importExcel(page, name);
      // "Dòng n: …" có thể hiện ở thông báo hoặc ở bảng lỗi theo dòng (như TC_UC1.31_36)
      const found = async () => {
        const rows = (await excelDialog(page).locator("tbody tr").allInnerTexts()).map((t) => t.replace(/\s+/g, " ").trim());
        const msgs = await shownMessages(page);
        return { ok: rows.some((t) => t.startsWith(row) && t.includes(msg)) || msgs.some((t) => t.includes(`Dòng ${row}: ${msg}`)), shown: [...msgs, ...rows] };
      };
      await expect.poll(async () => (await found()).ok).toBe(true).catch(() => {});
      const r = await found();
      expect.soft(r.ok, `báo "Dòng ${row}: ${msg}" (hệ thống hiển thị: ${r.shown.join(" | ") || "không có thông báo nào"})`).toBe(true);
      expect(await importedCount([...cccds]), "không tạo hồ sơ nào (kể cả dòng đúng)").toBe(0);
    });
  }
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.31_01 | Đạt | 8.0 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_02 | Đạt | 8.1 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_03 | Không đạt | 15.9 | Không thấy thông báo "Họ tên chỉ được chứa chữ cái và khoảng trắng". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_04 | Đạt | 8.5 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_05 | Không đạt | 16.7 | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_06 | Đạt | 7.8 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_07 | Không đạt | 16.5 | Không thấy thông báo "Số CCCD/CMND không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CÁ NHÂN"; "Số CCCD không được để trống" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_08 | Không đạt | 17.2 | Không thấy thông báo "Số CCCD/CMND không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CÁ NHÂN"; "Số CCCD phải gồm đúng 12 chữ số" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_09 | Không đạt | 16.6 | Không thấy thông báo "Số CCCD/CMND không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CÁ NHÂN"; "Số CCCD phải gồm đúng 12 chữ số" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_10 | Không đạt | 20.5 | Không thấy thông báo "Số CCCD/CMND không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CÁ NHÂN"; "Số CCCD phải gồm đúng 12 chữ số" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_11 | Đạt | 12.2 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_12 | Không đạt | 18.4 | Không thấy thông báo "Email không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a part following '@'. 'long.lh@' is incomplete." *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_13 | Không đạt | 17.3 | Không thấy thông báo "SĐT liên hệ không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CÁ NHÂN"; "Số điện thoại không được để trống" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_14 | Đạt | 8.9 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_15 | Đạt | 9.1 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_16 | Không đạt | 16.8 | Không thấy thông báo "Ảnh chân dung phải là tệp .jpg hoặc .png". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_17 | Không đạt | 16.7 | Không thấy thông báo "Bằng cấp phải là tệp PDF". Hệ thống hiển thị: "Loại file không được hỗ trợ. Chỉ chấp nhận PDF, Excel, JPEG, PNG"; "Tải PDF thất bại"; "Thêm nhân sự thành công" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_18 | Không đạt | 15.1 | Không thấy thông báo "Quá trình công tác không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_19 | Không đạt | 17.1 | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_20 | Đạt | 9.4 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_21 | Không đạt | 16.5 | Không thấy thông báo "Thông tin chứng chỉ không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" *Ghi chú:* Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_22 | Không đạt | 10.6 | biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ (Expected: 2; Received: 0) |
| TC_UC1.31_23 | Không đạt | 10.7 | biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ (Expected: 2; Received: 0) |
| TC_UC1.31_24 | Không đạt | 19.8 | Không thấy thông báo "Số Visa không được để trống". Hệ thống hiển thị: "Tải PDF giấy phép lao động thành công"; "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: NGƯỜI NƯỚC NGOÀI"; "Số visa là bắt buộc khi là người nước ngoài" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_25 | Không đạt | 22.5 | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF giấy phép lao động thành công"; "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_26 | Không đạt | 19.4 | Không thấy thông báo "Giấy phép lao động phải là tệp PDF". Hệ thống hiển thị: "Loại file không được hỗ trợ. Chỉ chấp nhận PDF, Excel, JPEG, PNG"; "Tải PDF thất bại"; "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: NGƯỜI NƯỚC NGOÀI" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_27 | Đạt | 8.6 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_28 | Không đạt | 16.1 | Không thấy thông báo "Thêm mới hồ sơ nhân sự thành công"; hệ thống hiển thị (Expected value: "Thêm mới hồ sơ nhân sự thành công"; Received array: ["Tải PDF bằng cấp thành công", "Thêm nhân sự thành công"]) • hồ sơ thuộc Khoa CNTT (Expected: "Khoa CNTT"; Received: null) *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề; CB2026135 |
| TC_UC1.31_29 | Không đạt | 18.3 | Không thấy thông báo "Thêm mới hồ sơ nhân sự thành công"; hệ thống hiển thị (Expected value: "Thêm mới hồ sơ nhân sự thành công"; Received array: ["Tải PDF bằng cấp thành công", "Thêm nhân sự thành công"]) • hồ sơ thuộc Khoa CNTT (Expected: "Khoa CNTT"; Received: null) *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề; CB2026135 |
| TC_UC1.31_30 | Không đạt | 16.6 | Không thấy thông báo "Thêm mới hồ sơ nhân sự thành công"; hệ thống hiển thị (Expected value: "Thêm mới hồ sơ nhân sự thành công"; Received array: ["Tải PDF bằng cấp thành công", "Thêm nhân sự thành công"]) • hồ sơ thuộc Khoa CNTT (Expected: "Khoa CNTT"; Received: null) *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề; CB2026135 |
| TC_UC1.31_31 | Không đạt | 10.2 | biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ (Expected: 2; Received: 0) |
| TC_UC1.31_32 | Không đạt | 10.2 | biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ (Expected: 2; Received: 0) |
| TC_UC1.31_33 | Đạt | 11.1 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề; CB2026135 |
| TC_UC1.31_34 | Đạt | 3.1 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Nút "Import" bị vô hiệu hóa sau khi chọn tệp ds_nhansu.csv |
| TC_UC1.31_35 | Không đạt | 10.3 | Không thấy thông báo "File không đúng cấu trúc cột của file mẫu". Hệ thống hiển thị: "Cấu trúc cột dữ liệu không hợp lệ. Thiếu trường thông tin bắt buộc trong file: nationalId" |
| TC_UC1.31_36 | Không đạt | 3.7 | báo "Dòng 3: Email không được để trống" (hệ thống hiển thị: 4 Email không được để trống \| 6 Ngày sinh không hợp lệ) (Expected: true; Received: false) • báo "Dòng 5: Ngày không hợp lệ" (hệ thống hiển thị: 4 Email không được để trống \| 6 Ngày sinh không hợp lệ) (Expected: true; Received: false) |
| TC_UC1.31_37 | Đạt | 3.6 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* CB2026135, CB2026136, CB2026137 |
| TC_UC1.31_38 | Đạt | 3.1 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.31_39 | Đạt | 8.9 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_40 | Không đạt | 16.2 | không báo lỗi Email (Expected: 0; Received: 1) *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_41 | Đạt | 8.6 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_42 | Không đạt | 16.6 | Không thấy thông báo "Email không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] A part following '@' should not contain the symbol '@'." *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_43 | Đạt | 9.9 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_44 | Không đạt | 19.2 | Không thấy thông báo "Bản PDF bằng cấp không được để trống". Hệ thống hiển thị: "Thêm nhân sự thành công" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_45 | Không đạt | 16.2 | Không thấy thông báo "Thông tin gia đình không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_46 | Không đạt | 17.8 | Không thấy thông báo "Quá trình công tác không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: LỊCH SỬ CÔNG TÁC"; "Nơi làm việc không được để trống" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_47 | Không đạt | 16.4 | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_48 | Không đạt | 15.9 | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: LỊCH SỬ CÔNG TÁC"; "Ngày kết thúc phải sau ngày bắt đầu" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_49 | Không đạt | 16.6 | Không thấy thông báo "Thông tin chứng chỉ không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CHỨNG CHỈ"; "Tên chứng chỉ không được để trống" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_50 | Không đạt | 16.3 | Không thấy thông báo "Thông tin chứng chỉ không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CHỨNG CHỈ"; "Nơi cấp không được để trống" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_51 | Không đạt | 17.0 | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_52 | Không đạt | 17.8 | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_53 | Không đạt | 16.3 | Không thấy thông báo "Chứng chỉ phải là tệp PDF". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Loại file không được hỗ trợ. Chỉ chấp nhận PDF, Excel, JPEG, PNG"; "Tải PDF thất bại"; "Thêm nhân sự thành công" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_54 | Không đạt | 18.4 | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF giấy phép lao động thành công"; "Tải PDF bằng cấp thành công"; "Dữ liệu không hợp lệ"; "Đã tạo nhân sự nhưng một số thông tin bổ sung lỗi: Giấy phép lao động: Dữ liệu không hợp lệ" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_55 | Không đạt | 15.9 | Không thấy thông báo "Thêm mới hồ sơ nhân sự thành công"; hệ thống hiển thị (Expected value: "Thêm mới hồ sơ nhân sự thành công"; Received array: ["Tải PDF bằng cấp thành công", "Thêm nhân sự thành công"]) • hồ sơ thuộc Khoa CNTT (Expected: "Khoa CNTT"; Received: null) *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề; CB2026135 |
| TC_UC1.31_56 | Không đạt | 18.8 | Không thấy thông báo "Thêm mới hồ sơ nhân sự thành công"; hệ thống hiển thị (Expected value: "Thêm mới hồ sơ nhân sự thành công"; Received array: ["Tải PDF giấy phép lao động thành công", "Tải PDF bằng cấp thành công", "Thêm nhân sự thành công"]) *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_57 | Không đạt | 10.4 | Không thấy thông báo "File không có dữ liệu". Hệ thống hiển thị: "File Excel không có dữ liệu (file rỗng)" |
| TC_UC1.31_58 | Không đạt | 9.6 | báo "Dòng 2: Số CCCD/CMND đã tồn tại" (hệ thống hiển thị: 3 Số CCCD/CMND đã tồn tại trong hệ thống) (Expected: true; Received: false) |
| TC_UC1.31_59 | Không đạt | 9.7 | báo "Dòng 3: Số CCCD/CMND bị trùng với dòng 2" (hệ thống hiển thị: 3 Số CCCD/CMND bị trùng trong file import \| 4 Số CCCD/CMND bị trùng trong file import) (Expected: true; Received: false) |

**d) Các ca không đạt – đối chiếu mong đợi và thực tế** (43 ca)

| Mã ca | Kết quả mong đợi (bảng hộp đen) | Kết quả thực tế (hệ thống) |
| :--- | :--- | :--- |
| TC_UC1.31_03 | Báo "Họ tên chỉ được chứa chữ cái và khoảng trắng"; không tạo hồ sơ. | Không thấy thông báo "Họ tên chỉ được chứa chữ cái và khoảng trắng". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" |
| TC_UC1.31_05 | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.31_07 | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Số CCCD/CMND không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CÁ NHÂN"; "Số CCCD không được để trống" |
| TC_UC1.31_08 | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Số CCCD/CMND không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CÁ NHÂN"; "Số CCCD phải gồm đúng 12 chữ số" |
| TC_UC1.31_09 | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Số CCCD/CMND không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CÁ NHÂN"; "Số CCCD phải gồm đúng 12 chữ số" |
| TC_UC1.31_10 | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Số CCCD/CMND không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CÁ NHÂN"; "Số CCCD phải gồm đúng 12 chữ số" |
| TC_UC1.31_12 | Báo "Email không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Email không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a part following '@'. 'long.lh@' is incomplete." |
| TC_UC1.31_13 | Báo "SĐT liên hệ không được để trống"; không tạo hồ sơ. | Không thấy thông báo "SĐT liên hệ không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CÁ NHÂN"; "Số điện thoại không được để trống" |
| TC_UC1.31_16 | Báo "Ảnh chân dung phải là tệp .jpg hoặc .png"; không tạo hồ sơ. | Không thấy thông báo "Ảnh chân dung phải là tệp .jpg hoặc .png". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" |
| TC_UC1.31_17 | Báo "Bằng cấp phải là tệp PDF"; đánh dấu mục Bằng cấp; không tạo hồ sơ. | Không thấy thông báo "Bằng cấp phải là tệp PDF". Hệ thống hiển thị: "Loại file không được hỗ trợ. Chỉ chấp nhận PDF, Excel, JPEG, PNG"; "Tải PDF thất bại"; "Thêm nhân sự thành công" |
| TC_UC1.31_18 | Báo "Quá trình công tác không được để trống"; đánh dấu mục Quá trình công tác; không tạo hồ sơ. | Không thấy thông báo "Quá trình công tác không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" |
| TC_UC1.31_19 | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.31_21 | Báo "Thông tin chứng chỉ không được để trống"; đánh dấu mục Chứng chỉ; không tạo hồ sơ. | Không thấy thông báo "Thông tin chứng chỉ không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" |
| TC_UC1.31_22 | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ (Expected: 2; Received: 0) |
| TC_UC1.31_23 | Báo "Ngày hết hạn không được trước ngày cấp"; không tạo hồ sơ. | biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ (Expected: 2; Received: 0) |
| TC_UC1.31_24 | Sau khi tích, hiện thêm 7 trường mở rộng; báo "Số Visa không được để trống"; đánh dấu mục Người nước ngoài; không tạo hồ sơ. | Không thấy thông báo "Số Visa không được để trống". Hệ thống hiển thị: "Tải PDF giấy phép lao động thành công"; "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: NGƯỜI NƯỚC NGOÀI"; "Số visa là bắt buộc khi là người nước ngoài" |
| TC_UC1.31_25 | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF giấy phép lao động thành công"; "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.31_26 | Báo "Giấy phép lao động phải là tệp PDF"; không tạo hồ sơ. | Không thấy thông báo "Giấy phép lao động phải là tệp PDF". Hệ thống hiển thị: "Loại file không được hỗ trợ. Chỉ chấp nhận PDF, Excel, JPEG, PNG"; "Tải PDF thất bại"; "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: NGƯỜI NƯỚC NGOÀI" |
| TC_UC1.31_28 | Báo "Thêm mới hồ sơ nhân sự thành công"; sinh mã `CB2026015`; Trạng thái hợp đồng "Chưa hợp đồng", Trạng thái làm việc "Đang chờ xét"; hồ sơ thuộc Khoa CNTT; lịch sử ghi nhận việc tạo hồ sơ. | Không thấy thông báo "Thêm mới hồ sơ nhân sự thành công"; hệ thống hiển thị (Expected value: "Thêm mới hồ sơ nhân sự thành công"; Received array: ["Tải PDF bằng cấp thành công", "Thêm nhân sự thành công"]) • hồ sơ thuộc Khoa CNTT (Expected: "Khoa CNTT"; Received: null) |
| TC_UC1.31_29 | Như TC_UC1.31_28. | Không thấy thông báo "Thêm mới hồ sơ nhân sự thành công"; hệ thống hiển thị (Expected value: "Thêm mới hồ sơ nhân sự thành công"; Received array: ["Tải PDF bằng cấp thành công", "Thêm nhân sự thành công"]) • hồ sơ thuộc Khoa CNTT (Expected: "Khoa CNTT"; Received: null) |
| TC_UC1.31_30 | Như TC_UC1.31_28. | Không thấy thông báo "Thêm mới hồ sơ nhân sự thành công"; hệ thống hiển thị (Expected value: "Thêm mới hồ sơ nhân sự thành công"; Received array: ["Tải PDF bằng cấp thành công", "Thêm nhân sự thành công"]) • hồ sơ thuộc Khoa CNTT (Expected: "Khoa CNTT"; Received: null) |
| TC_UC1.31_31 | Như TC_UC1.31_28. | biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ (Expected: 2; Received: 0) |
| TC_UC1.31_32 | Như TC_UC1.31_28. | biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ (Expected: 2; Received: 0) |
| TC_UC1.31_35 | Báo "File không đúng cấu trúc cột của file mẫu"; không tạo hồ sơ nào. | Không thấy thông báo "File không đúng cấu trúc cột của file mẫu". Hệ thống hiển thị: "Cấu trúc cột dữ liệu không hợp lệ. Thiếu trường thông tin bắt buộc trong file: nationalId" |
| TC_UC1.31_36 | Báo "Dòng 3: Email không được để trống", "Dòng 5: Ngày không hợp lệ"; không tạo hồ sơ nào (kể cả 3 dòng đúng); quay lại bước tải tệp. | báo "Dòng 3: Email không được để trống" (hệ thống hiển thị: 4 Email không được để trống \| 6 Ngày sinh không hợp lệ) (Expected: true; Received: false) • báo "Dòng 5: Ngày không hợp lệ" (hệ thống hiển thị: 4 Email không được để trống \| 6 Ngày sinh không hợp lệ) (Expected: true; Received: false) |
| TC_UC1.31_40 | Chỉ báo "Họ tên không được để trống", đánh dấu mục Thông tin chung; **không** báo lỗi Email; các trường khác vẫn giữ dữ liệu đã nhập (E1); không tạo hồ sơ. | không báo lỗi Email (Expected: 0; Received: 1) |
| TC_UC1.31_42 | Báo "Email không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Email không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] A part following '@' should not contain the symbol '@'." |
| TC_UC1.31_44 | Báo "Bản PDF bằng cấp không được để trống"; đánh dấu mục Bằng cấp; không tạo hồ sơ. | Không thấy thông báo "Bản PDF bằng cấp không được để trống". Hệ thống hiển thị: "Thêm nhân sự thành công" |
| TC_UC1.31_45 | Báo "Thông tin gia đình không được để trống"; đánh dấu mục Gia đình; không tạo hồ sơ. | Không thấy thông báo "Thông tin gia đình không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" |
| TC_UC1.31_46 | Báo "Quá trình công tác không được để trống"; đánh dấu mục Quá trình công tác; không tạo hồ sơ. | Không thấy thông báo "Quá trình công tác không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: LỊCH SỬ CÔNG TÁC"; "Nơi làm việc không được để trống" |
| TC_UC1.31_47 | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.31_48 | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: LỊCH SỬ CÔNG TÁC"; "Ngày kết thúc phải sau ngày bắt đầu" |
| TC_UC1.31_49 | Báo "Thông tin chứng chỉ không được để trống"; đánh dấu mục Chứng chỉ; không tạo hồ sơ. | Không thấy thông báo "Thông tin chứng chỉ không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CHỨNG CHỈ"; "Tên chứng chỉ không được để trống" |
| TC_UC1.31_50 | Báo "Thông tin chứng chỉ không được để trống"; không tạo hồ sơ. | Không thấy thông báo "Thông tin chứng chỉ không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CHỨNG CHỈ"; "Nơi cấp không được để trống" |
| TC_UC1.31_51 | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" |
| TC_UC1.31_52 | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" |
| TC_UC1.31_53 | Báo "Chứng chỉ phải là tệp PDF" *(giả định)*; không tạo hồ sơ. | Không thấy thông báo "Chứng chỉ phải là tệp PDF". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Loại file không được hỗ trợ. Chỉ chấp nhận PDF, Excel, JPEG, PNG"; "Tải PDF thất bại"; "Thêm nhân sự thành công" |
| TC_UC1.31_54 | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF giấy phép lao động thành công"; "Tải PDF bằng cấp thành công"; "Dữ liệu không hợp lệ"; "Đã tạo nhân sự nhưng một số thông tin bổ sung lỗi: Giấy phép lao động: Dữ liệu không hợp lệ" |
| TC_UC1.31_55 | Như TC_UC1.31_28 (ảnh `.png` được chấp nhận và lưu). | Không thấy thông báo "Thêm mới hồ sơ nhân sự thành công"; hệ thống hiển thị (Expected value: "Thêm mới hồ sơ nhân sự thành công"; Received array: ["Tải PDF bằng cấp thành công", "Thêm nhân sự thành công"]) • hồ sơ thuộc Khoa CNTT (Expected: "Khoa CNTT"; Received: null) |
| TC_UC1.31_56 | Khi bỏ tích, 7 trường mở rộng ẩn đi; không báo "Số Visa không được để trống"; như TC_UC1.31_28 (lưu thành công, không lưu trường mở rộng). | Không thấy thông báo "Thêm mới hồ sơ nhân sự thành công"; hệ thống hiển thị (Expected value: "Thêm mới hồ sơ nhân sự thành công"; Received array: ["Tải PDF giấy phép lao động thành công", "Tải PDF bằng cấp thành công", "Thêm nhân sự thành công"]) |
| TC_UC1.31_57 | Báo "File không có dữ liệu" *(giả định)*; không tạo hồ sơ nào. | Không thấy thông báo "File không có dữ liệu". Hệ thống hiển thị: "File Excel không có dữ liệu (file rỗng)" |
| TC_UC1.31_58 | Báo "Dòng 2: Số CCCD/CMND đã tồn tại"; không tạo hồ sơ nào (kể cả 2 dòng đúng). | báo "Dòng 2: Số CCCD/CMND đã tồn tại" (hệ thống hiển thị: 3 Số CCCD/CMND đã tồn tại trong hệ thống) (Expected: true; Received: false) |
| TC_UC1.31_59 | Báo "Dòng 3: Số CCCD/CMND bị trùng với dòng 2" *(giả định)*; không tạo hồ sơ nào. | báo "Dòng 3: Số CCCD/CMND bị trùng với dòng 2" (hệ thống hiển thị: 3 Số CCCD/CMND bị trùng trong file import \| 4 Số CCCD/CMND bị trùng trong file import) (Expected: true; Received: false) |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✓  214 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_01 – Hủy khi đang nhập (8.0s)
  ✓  215 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_02 – Họ tên để trống (8.1s)
  ✘  216 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_03 – Họ tên có chữ số (15.9s)
  ✓  217 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_04 – Ngày sinh để trống (8.5s)
  ✘  218 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_05 – Ngày sinh không có thật (16.7s)
  ✓  219 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_06 – Chưa chọn giới tính (7.8s)
  ✘  220 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_07 – CCCD để trống (16.5s)
  ✘  221 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_08 – CCCD có chữ cái (17.2s)
  ✘  222 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_09 – CCCD 11 chữ số (min-) (16.6s)
  ✘  223 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_10 – CCCD 13 chữ số (max+) (20.5s)
  ✓  224 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_11 – Email để trống (12.2s)
  ✘  225 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_12 – Email sai định dạng (18.4s)
  ✘  226 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_13 – SĐT để trống (17.3s)
  ✓  227 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_14 – SĐT có chữ cái (8.9s)
  ✓  228 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_15 – Thiếu ảnh chân dung (9.1s)
  ✘  229 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_16 – Ảnh chân dung sai loại tệp (16.8s)
  ✘  230 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_17 – Bằng cấp không phải tệp PDF (16.7s)
  ✘  231 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_18 – Không có quá trình công tác (15.1s)
  ✘  232 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_19 – Ngày công tác không có thật (17.1s)
  ✓  233 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_20 – Đến ngày bằng Từ ngày (min-) (9.4s)
  ✘  234 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_21 – Không có chứng chỉ (16.5s)
  ✘  235 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_22 – Ngày hết hạn chứng chỉ không có thật (10.6s)
  ✘  236 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_23 – Ngày hết hạn trước Ngày cấp 1 ngày (min-) (10.7s)
  ✘  237 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_24 – Người nước ngoài thiếu Số Visa (19.8s)
  ✘  238 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_25 – Người nước ngoài – ngày hết hạn Visa không có thật (22.5s)
  ✘  239 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_26 – Người nước ngoài – GPLĐ không phải PDF (19.4s)
  ✓  240 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_27 – CCCD đã tồn tại (8.6s)
  ✓  241 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_39 – Họ tên chỉ gồm khoảng trắng (8.9s)
  ✓  242 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_41 – Ngày sinh sai định dạng (8.6s)
  ✘  243 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_42 – Email có hai dấu @ (16.6s)
  ✓  244 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_43 – Email không có dấu chấm sau @ (9.9s)
  ✘  245 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_44 – Thiếu bản PDF bằng cấp (19.2s)
  ✘  246 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_46 – Quá trình công tác thiếu Nơi công tác (17.8s)
  ✘  247 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_47 – Từ ngày công tác không có thật (16.4s)
  ✘  248 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_48 – Từ ngày công tác sai định dạng (15.9s)
  ✘  249 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_49 – Chứng chỉ thiếu Tên (16.6s)
  ✘  250 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_50 – Chứng chỉ thiếu Nơi cấp (16.3s)
  ✘  251 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_51 – Ngày cấp chứng chỉ không có thật (17.0s)
  ✘  252 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_52 – Ngày cấp chứng chỉ sai định dạng (17.8s)
  ✘  253 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_53 – Bản chứng chỉ không phải PDF (16.3s)
  ✘  254 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_54 – Người nước ngoài – ngày hết hạn Visa sai định dạng (18.4s)
  ✘  255 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_28 – Thêm thành công – giá trị danh nghĩa (16.1s)
  ✘  256 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_29 – Đến ngày công tác sau Từ ngày 1 ngày (min) (18.3s)
  ✘  257 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_30 – Đến ngày công tác sau Từ ngày 2 ngày (min+) (16.6s)
  ✘  258 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_31 – Ngày hết hạn chứng chỉ bằng Ngày cấp (min) (10.2s)
  ✘  259 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_32 – Ngày hết hạn chứng chỉ sau Ngày cấp 1 ngày (min+) (10.2s)
  ✓  260 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_33 – Người nước ngoài đủ trường mở rộng, chưa chọn đơn vị (11.1s)
  ✘  261 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_55 – Thêm thành công với ảnh .png (15.9s)
  ✓  262 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_34 – Excel – tệp không phải .xlsx (3.1s)
  ✘  263 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_35 – Excel – sai cấu trúc cột (10.3s)
  ✘  264 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_36 – Excel – có dòng dữ liệu lỗi (3.7s)
  ✓  265 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_37 – Excel – file mẫu hợp lệ (3.6s)
  ✓  266 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_38 – Hủy ở luồng Excel (3.1s)
  ✘  267 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_40 – Hai trường cùng sai – chỉ báo trường đầu tiên (16.2s)
  ✘  268 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_45 – Thông tin gia đình 0 dòng (16.2s)
  ✘  269 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_56 – Tích Người nước ngoài, nhập sai rồi bỏ tích (18.8s)
  ✘  270 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_57 – Excel – tệp không có dòng dữ liệu (10.4s)
  ✘  271 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_58 – Excel – dòng có CCCD đã tồn tại trong CSDL (9.6s)
  ✘  272 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_59 – Excel – hai dòng trùng CCCD trong cùng tệp (9.7s)
```

**Nhận xét – lỗi phát hiện**

- *Phân nhóm 43 ca không đạt:* (1) lỗi hệ thống thiếu kiểm tra đầu vào hoặc thiếu trường trên biểu mẫu (`TC_03, 16–18, 21–23, 26, 28–32, 44, 45, 51–55`); (2) khác câu chữ thông báo hoặc bị trình duyệt chặn trước bằng HTML5 validation (`TC_05, 07–10, 12, 13, 19, 24, 25, 35, 42, 46–50, 56, 57`, cùng `TC_40` kiểm tra đủ/thừa thông báo); (3) lệch đánh số dòng Excel +1 do hệ thống tính từ dòng tiêu đề (`TC_36, 58, 59`).
- **X8 – ngày công tác (TC_UC1.31_20, Đạt):** khi hai ngày bằng nhau, kịch bản xác nhận thông báo lỗi, biểu mẫu vẫn mở và số hồ sơ trong CSDL không tăng. Kết quả này chỉ xác nhận trường hợp ngày bằng nhau.
- **X9 – ngày chứng chỉ (TC_UC1.31_22, _23, _31, _32, Không đạt):** kịch bản dừng trước khi nhập ngày vì tìm thấy 0 trong 2 ô ngày cần có. Lần chạy xác nhận thiếu hai ô trên biểu mẫu, chưa kiểm được định dạng hay quan hệ giữa Ngày cấp và Ngày hết hạn.
- **X10 – người nước ngoài (TC_UC1.31_33, Đạt):** kịch bản xác nhận hồ sơ được tạo, sinh mã cán bộ, lưu đúng trạng thái, không gắn đơn vị và lưu đủ 7 trường mở rộng. Ca này không kiểm việc gán Đơn vị công tác, nhập ngày chứng chỉ, Lương hay Phụ cấp. Lần chạy cũng ghi nhận biểu mẫu thiếu trường Đơn vị công tác (TC_UC1.31_28–_30: hồ sơ không thuộc Khoa CNTT) và mục Lương & Phụ cấp.
- **Không kiểm tra theo đặc tả:** Họ tên có chữ số (TC_03), ảnh chân dung là PDF (TC_16), không có quá trình công tác (TC_18), không có chứng chỉ (TC_21) đều được lưu thành công; bằng cấp / GPLĐ `.docx` bị từ chối khi tải tệp nhưng hồ sơ vẫn được lưu (TC_17, 26).
- **Thông báo khác đặc tả:** CCCD sai ("Số CCCD không được để trống", "Số CCCD phải gồm đúng 12 chữ số" thay cho "Số CCCD/CMND không hợp lệ" – TC_07 – 10), SĐT trống (TC_13), Số Visa trống ("… là bắt buộc khi là người nước ngoài" – TC_24), thông báo thành công "Thêm nhân sự thành công" (TC_28 – 30); ngày không có thật / email sai bị trình duyệt chặn (TC_05, 12, 19, 25).
- **Đánh dấu mục có lỗi:** biểu mẫu chia thành các mục (không phải tab); mục có lỗi hiện "(có lỗi)" ở tiêu đề – TC_02, 15 đạt. Ở TC_17, 18, 21 hồ sơ được lưu luôn nên không có mục nào bị đánh dấu.
- **Mã cán bộ sinh tự động:** bảng ca giả định CSDL được khôi phục trước mỗi ca (mã mới luôn là `CB2026015`); CSDL kiểm thử tự động không khôi phục giữa các ca, nên kịch bản so với mã kế tiếp sau mã lớn nhất của năm 2026 ngay trước khi lưu – TC_33 (1 mã) và TC_37 (3 mã liên tiếp) đều đạt.
- **Thêm từ Excel:** sai cấu trúc cột báo "Cấu trúc cột dữ liệu không hợp lệ. Thiếu trường thông tin bắt buộc trong file: nationalId" (TC_35); dòng lỗi được đánh số theo dòng của trang tính (dòng tiêu đề là dòng 1) nên "dòng 3", "dòng 5" của tệp được báo là dòng 4, 6 (TC_36); không tạo hồ sơ nào – đúng.
- **Ca bổ sung (TC_UC1.31_38–59):** Hủy ở luồng Excel, Họ tên chỉ khoảng trắng, ngày sinh sai định dạng, Email không có dấu chấm sau @ đạt. Hồ sơ vẫn được lưu khi thiếu PDF bằng cấp (TC_44), không có dòng gia đình (TC_45), ngày cấp chứng chỉ không có thật / sai định dạng (TC_51, 52). Thiếu Nơi công tác / Tên / Nơi cấp chứng chỉ báo thông báo riêng từng trường thay cho câu chung của đặc tả (TC_46, 49, 50). Chứng chỉ `.docx` bị chặn tải lên nhưng hồ sơ vẫn được tạo (TC_53). Excel: tệp rỗng báo "File Excel không có dữ liệu (file rỗng)" (TC_57); lỗi trùng CCCD đánh số theo dòng trang tính (TC_58, 59 – lệch 1 so với bảng ca, như TC_36); không tạo hồ sơ nào (đúng).

### Đánh dấu thôi việc nhân sự (UC 1.33)

#### Đặc tả chức năng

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

#### Kiểm thử hộp đen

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

#### Kiểm thử hộp trắng

*Hàm được phân tích (mã đầy đủ theo đặc tả UC 1.33):* `terminateEmployee(id, data)` – kiểm tra tồn tại và trạng thái (`RB1`), kiểm tra `X3`, `X4`, chức vụ `X1(2)` và `X5` theo đúng thứ tự `RB4`, cập nhật hồ sơ, kết thúc hợp đồng (`valid` / `renewal`), khóa tài khoản (`RB5`). Điểm cuối API tham chiếu: `POST /api/employees/:id/terminate`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function terminateEmployee(id, data) {
  const emp = await db.findEmployee(id);                                 // 1
  if (!emp)                                                              // 2
    throw new Error("Không tìm thấy hồ sơ nhân sự");                     // 3
  if (emp.workStatus === "terminated")                                   // 4
    throw new Error("Nhân sự này đã được đánh dấu thôi việc trước đó."); // 5
  const terminatedOn = cleanStr(data.terminatedOn);                      // 6
  if (!terminatedOn)                                                     // 7
    throw new Error("Ngày thôi việc không được để trống");               // 8
  if (!isValidDate(terminatedOn))                                        // 9
    throw new Error("Ngày thôi việc không hợp lệ");                      // 10
  const reason = cleanStr(data.reason);                                  // 11
  if (!reason)                                                           // 12
    throw new Error("Lý do thôi việc không được để trống");              // 13
  if (reason.length > 1000)                                              // 14
    throw new Error("Lý do thôi việc không được quá 1000 ký tự");        // 15
  if (emp.isManager)                                                     // 16
    throw new Error("Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."); // 17
  let liquidationReason = null;                           // 18
  if (emp.contractStatus === "valid") {                                  // 19
    const liq = cleanStr(data.contractLiquidationReason);                // 20
    if (!liq)                                                            // 21
      throw new Error("Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."); // 22
    if (liq.length > 1000)                                               // 23
      throw new Error("Lý do thanh lý hợp đồng không được quá 1000 ký tự"); // 24
    liquidationReason = liq;                                             // 25
  }
  await db.updateEmployee(id, {
    workStatus: "terminated", terminatedOn, reason, orgUnitId: null, contractLiquidationReason: liquidationReason,
  });                                                                    // 26
  if (emp.contractStatus === "valid" || emp.contractStatus === "renewal") // 27
    await db.expireContracts(id);                                        // 28
  await db.lockUserAccount(id);                                          // 29
  return { message: "Đánh dấu thôi việc thành công" };                   // 30
}
```

*Tiền đề của hàm `terminateEmployee`:* CB2025107 "Lê Hoàng Long" (`working`, HĐ `valid`), CB2025102 "Trần Minh Đức" (`working`, HĐ `renewal`), CB2025104 "Phạm Thị Dung" (`pending`, HĐ `none`), CB2025105 "Nguyễn Thị Hoa" (`terminated`), CB2025101 "Nguyễn Văn An" (Trưởng khoa).

*Đối chiếu mã nguồn với đặc tả (`RB1–RB5` và `X1–X5`):*
- `RB1` *(câu 1–5 – `X1(1)`)*: truy vấn `db.findEmployee(id)` (`1`), chặn nếu không tìm thấy (`2–3`) hoặc đã `"terminated"` (`4–5`).
- `RB3` *(nút "Hủy")*: đóng hộp thoại trên giao diện trước khi gọi hàm.
- `RB2` & `RB4` *(câu 6–25 – `X3 → X4 → X1(2) → X5`)*: kiểm tra `X3` (`6–10`), `X4` đã `trim()` và ≤ 1000 (`11–15`), chức vụ `emp.isManager` (`16–17`), rồi chỉ khi `emp.contractStatus === "valid"` (`19`) mới kiểm tra `X5` đã `trim()` và ≤ 1000 (`20–25`).
- `RB5` *(câu 26–30)*: cập nhật `{ workStatus: "terminated", terminatedOn, reason, orgUnitId: null, contractLiquidationReason }` (`26`), chỉ gọi `db.expireContracts(id)` khi `contractStatus` là `"valid"` hoặc `"renewal"` (`27–28`), gọi `db.lockUserAccount(id)` (`29`) và trả kết quả (`30`).

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ"| n3[3]
    n2 -->|"S"| n4{4}
    n4 -->|"Đ"| n5[5]
    n4 -->|"S"| n6[6]
    n6 --> n7{7}
    n7 -->|"Đ"| n8[8]
    n7 -->|"S"| n9{9}
    n9 -->|"Đ"| n10[10]
    n9 -->|"S"| n11[11]
    n11 --> n12{12}
    n12 -->|"Đ"| n13[13]
    n12 -->|"S"| n14{14}
    n14 -->|"Đ"| n15[15]
    n14 -->|"S"| n16{16}
    n16 -->|"Đ"| n17[17]
    n16 -->|"S"| n18[18]
    n18 --> n19{19}
    n19 -->|"Đ: HĐ valid"| n20[20]
    n19 -->|"S: HĐ khác"| n26[26]
    n20 --> n21{21}
    n21 -->|"Đ"| n22[22]
    n21 -->|"S"| n23{23}
    n23 -->|"Đ"| n24[24]
    n23 -->|"S"| n25[25]
    n25 --> n26
    n26 --> n27{27}
    n27 -->|"Đ: valid | renewal"| n28[28]
    n27 -->|"S: none | expired"| n2930["29,30"]
    n28 --> n2930
    n3 --> E(((end)))
    n5 --> E
    n8 --> E
    n10 --> E
    n13 --> E
    n15 --> E
    n17 --> E
    n22 --> E
    n24 --> E
    n2930 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 9 lệnh `throw` (`3, 5, 8, 10, 13, 15, 17, 22, 24`) nằm trên 9 nhánh thoát riêng; `WB_UC1.33_01` đi nhánh `valid` phủ các câu còn lại; `WB_UC1.33_12` đi nhánh `none` (`19` Sai, `27` Sai) bảo đảm nhánh thoát cuối cũng kiểm tra không gọi `expireContracts`.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.33_01 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 18 → 19 → 20 → 21 → 23 → 25 → 26 → 27 → 28 → 29,30 → end | `id` = LONG (HĐ `valid`), `terminatedOn = "2026-09-30"`, `reason = "Định cư nước ngoài"`, `contractLiquidationReason = " " + T×500 + " "` | "Đánh dấu thôi việc thành công"; lưu `reason`, `contractLiquidationReason` đã trim, `orgUnitId = null`; gọi `expireContracts`, `lockUserAccount` | Đúng như mong đợi |
| WB_UC1.33_02 | start → 1 → 2 → 3 → end | `id` = "00000000-0000-4000-8000-000000000000" | Lỗi "Không tìm thấy hồ sơ nhân sự" | Đúng như mong đợi |
| WB_UC1.33_03 | start → 1 → 2 → 4 → 5 → end | `id` = HOA (`terminated`) | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." | Đúng như mong đợi |
| WB_UC1.33_04 | start → 1 → 2 → 4 → 6 → 7 → 8 → end | `id` = AN (Trưởng khoa), `terminatedOn = ""` (`RB4`) | Lỗi "Ngày thôi việc không được để trống" | Đúng như mong đợi |
| WB_UC1.33_05 | start → 1 → 2 → 4 → 6 → 7 → 9 → 10 → end | `id` = MAI, `terminatedOn = "2026-09-31"` | Lỗi "Ngày thôi việc không hợp lệ" | Đúng như mong đợi |
| WB_UC1.33_06 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 13 → end | `id` = MAI, `terminatedOn = "2026-09-30"`, `reason = "   "` | Lỗi "Lý do thôi việc không được để trống" | Đúng như mong đợi |
| WB_UC1.33_07 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 15 → end | `id` = MAI, `reason = L×1001` | Lỗi "Lý do thôi việc không được quá 1000 ký tự" | Đúng như mong đợi |
| WB_UC1.33_08 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 17 → end | `id` = AN, `reason = "Nghỉ hưu"`, `contractLiquidationReason = ""` | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đúng như mong đợi |
| WB_UC1.33_09 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 18 → 19 → 20 → 21 → 22 → end | `id` = LONG (HĐ `valid`), thiếu khóa hoặc `contractLiquidationReason = "   "` | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." | Đúng như mong đợi |
| WB_UC1.33_10 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 18 → 19 → 20 → 21 → 23 → 24 → end | `id` = LONG, `contractLiquidationReason = T×1001` | Lỗi "Lý do thanh lý hợp đồng không được quá 1000 ký tự" | Đúng như mong đợi |
| WB_UC1.33_12 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 18 → 19 → 26 → 27 → 29,30 → end | `id` = DUNG (HĐ `none`), `terminatedOn = "2026-09-30"`, `reason = "Không nhận việc"` | "Đánh dấu thôi việc thành công"; **không** gọi `expireContracts`; gọi `lockUserAccount` | Đúng như mong đợi |

*Kết luận C1:* bộ **11 ca** (`WB_UC1.33_01..10, 12`) phủ **30/30 câu lệnh = 100%**.

**d) Độ đo C2 – bao phủ nhánh**

*Độ phức tạp cyclomatic:* N = 31 đỉnh, E = 41 cạnh → **V(G) = 41 − 31 + 2 = 12** (= 11 điểm quyết định + 1; tổ hợp `19 = Đ` với `27 = S` bất khả thi vì `contractStatus === "valid"` kéo theo `27` luôn Đúng).

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!emp` | WB_UC1.33_02 | WB_UC1.33_01, 03..10, 12 |
| 4 | `emp.workStatus === "terminated"` | WB_UC1.33_03 | WB_UC1.33_01, 04..10, 12 |
| 7 | `!terminatedOn` | WB_UC1.33_04 | WB_UC1.33_01, 05..10, 12 |
| 9 | `!isValidDate(terminatedOn)` | WB_UC1.33_05 | WB_UC1.33_01, 06..10, 12 |
| 12 | `!reason` | WB_UC1.33_06 | WB_UC1.33_01, 07..10, 12 |
| 14 | `reason.length > 1000` | WB_UC1.33_07 | WB_UC1.33_01, 08..10, 12 |
| 16 | `emp.isManager` | WB_UC1.33_08 | WB_UC1.33_01, 09, 10, 12 |
| 19 | `emp.contractStatus === "valid"` | WB_UC1.33_01, 09, 10 | WB_UC1.33_12 |
| 21 | `!liq` | WB_UC1.33_09 | WB_UC1.33_01, 10 |
| 23 | `liq.length > 1000` | WB_UC1.33_10 | WB_UC1.33_01 |
| 27 | `contractStatus === "valid" \|\| contractStatus === "renewal"` | WB_UC1.33_01 | WB_UC1.33_12 |

*Bảng ca kiểm thử C2 (11 ca phủ 22/22 nhánh):*

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.33_01 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 18 → 19 → 20 → 21 → 23 → 25 → 26 → 27 → 28 → 29,30 → end | `id` = LONG (HĐ `valid`), `terminatedOn = "2026-09-30"`, `reason = "Định cư nước ngoài"`, `contractLiquidationReason = " " + T×500 + " "` | "Đánh dấu thôi việc thành công"; lưu `reason`, `contractLiquidationReason` đã trim, `orgUnitId = null`; gọi `expireContracts`, `lockUserAccount` | Đúng như mong đợi |
| WB_UC1.33_02 | start → 1 → 2 → 3 → end | `id` = "00000000-0000-4000-8000-000000000000" | Lỗi "Không tìm thấy hồ sơ nhân sự" | Đúng như mong đợi |
| WB_UC1.33_03 | start → 1 → 2 → 4 → 5 → end | `id` = HOA (`terminated`) | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." | Đúng như mong đợi |
| WB_UC1.33_04 | start → 1 → 2 → 4 → 6 → 7 → 8 → end | `id` = AN (Trưởng khoa), `terminatedOn = ""` (`RB4`) | Lỗi "Ngày thôi việc không được để trống" | Đúng như mong đợi |
| WB_UC1.33_05 | start → 1 → 2 → 4 → 6 → 7 → 9 → 10 → end | `id` = MAI, `terminatedOn = "2026-09-31"` | Lỗi "Ngày thôi việc không hợp lệ" | Đúng như mong đợi |
| WB_UC1.33_06 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 13 → end | `id` = MAI, `terminatedOn = "2026-09-30"`, `reason = "   "` | Lỗi "Lý do thôi việc không được để trống" | Đúng như mong đợi |
| WB_UC1.33_07 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 15 → end | `id` = MAI, `reason = L×1001` | Lỗi "Lý do thôi việc không được quá 1000 ký tự" | Đúng như mong đợi |
| WB_UC1.33_08 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 17 → end | `id` = AN, `reason = "Nghỉ hưu"`, `contractLiquidationReason = ""` | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đúng như mong đợi |
| WB_UC1.33_09 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 18 → 19 → 20 → 21 → 22 → end | `id` = LONG (HĐ `valid`), thiếu khóa hoặc `contractLiquidationReason = "   "` | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." | Đúng như mong đợi |
| WB_UC1.33_10 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 18 → 19 → 20 → 21 → 23 → 24 → end | `id` = LONG, `contractLiquidationReason = T×1001` | Lỗi "Lý do thanh lý hợp đồng không được quá 1000 ký tự" | Đúng như mong đợi |
| WB_UC1.33_12 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 18 → 19 → 26 → 27 → 29,30 → end | `id` = DUNG (HĐ `none`), `terminatedOn = "2026-09-30"`, `reason = "Không nhận việc"` | "Đánh dấu thôi việc thành công"; **không** gọi `expireContracts`; gọi `lockUserAccount` | Đúng như mong đợi |

*Kết luận C2:* bộ **11 ca** ở trên phủ **22/22 nhánh = 100%**.

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 27 tách thành **27a** `emp.contractStatus === "valid"` và **27b** `emp.contractStatus === "renewal"` (12 điều kiện con, 24 giá trị Đ/S).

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
    n4 -->|S| n6[6]
    n6 --> n7{7}
    n7 -->|Đ| n8[8]
    n7 -->|S| n9{9}
    n9 -->|Đ| n10[10]
    n9 -->|S| n11[11]
    n11 --> n12{12}
    n12 -->|Đ| n13[13]
    n12 -->|S| n14{14}
    n14 -->|Đ| n15[15]
    n14 -->|S| n16{16}
    n16 -->|Đ| n17[17]
    n16 -->|S| n18[18]
    n18 --> n19{19}
    n19 -->|Đ| n20[20]
    n19 -->|S| n26[26]
    n20 --> n21{21}
    n21 -->|Đ| n22[22]
    n21 -->|S| n23{23}
    n23 -->|Đ| n24[24]
    n23 -->|S| n25[25]
    n25 --> n26
    n26 --> n27a{"27a: valid"}
    n27a -->|Đ| n28[28]
    n27a -->|S| n27b{"27b: renewal"}
    n27b -->|Đ| n28
    n27b -->|S| n2930["29,30"]
    n28 --> n2930
    n3 --> E(((end)))
    n5 --> E
    n8 --> E
    n10 --> E
    n13 --> E
    n15 --> E
    n17 --> E
    n22 --> E
    n24 --> E
    n2930 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 27a | `emp.contractStatus === "valid"` | WB_UC1.33_01 | WB_UC1.33_11, 12 |
| 27b | `emp.contractStatus === "renewal"` | WB_UC1.33_11 | WB_UC1.33_12 |
| 10 điều kiện đơn còn lại | *(2, 4, 7, 9, 12, 14, 16, 19, 21, 23)* | Như bảng C2 ở mục d | Như bảng C2 ở mục d |

*Bổ sung **WB_UC1.33_11** (HĐ `"Chờ gia hạn"`) để phủ `27a = S, 27b = Đ`:*

| Mã ca (bổ sung cho C3) | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.33_11 | start → 1 → 2 → 4 → 6 → 7 → 9 → 11 → 12 → 14 → 16 → 18 → 19 → 26 → 27a → 27b → 28 → 29,30 → end | `id` = DUC (HĐ `renewal`), `terminatedOn = "2026-09-30"`, `reason = "Chuyển công tác"` | "Đánh dấu thôi việc thành công"; `contractLiquidationReason = null`; gọi `expireContracts`, `lockUserAccount` | Đúng như mong đợi |

*Kết luận C3:* bộ 12 ca **{WB_UC1.33_01 … WB_UC1.33_12}** phủ **24/24 giá trị điều kiện con = 100%**.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* gồm **31 đỉnh** (`1` là `def` của `id, data`; đỉnh `2 … 31` tương ứng câu lệnh `1 … 30` ở mục a; đỉnh kết thúc là `4, 6, 9, 11, 14, 16, 18, 23, 25` và `31`).

```mermaid
---
config:
  layout: elk
---
flowchart TD
    n1["1: id, data"] --> n2["2: emp = findEmployee(id)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!emp"| n4(["4: throw"])
    n3 -->|"emp"| n5{"5: Null"}
    n5 -->|"terminated"| n6(["6: throw"])
    n5 -->|"~terminated"| n7["7: terminatedOn = cleanStr()"]
    n7 --> n8{"8: Null"}
    n8 -->|"!terminatedOn"| n9(["9: throw"])
    n8 -->|"terminatedOn"| n10{"10: Null"}
    n10 -->|"!validDate"| n11(["11: throw"])
    n10 -->|"validDate"| n12["12: reason = cleanStr()"]
    n12 --> n13{"13: Null"}
    n13 -->|"!reason"| n14(["14: throw"])
    n13 -->|"reason"| n15{"15: Null"}
    n15 -->|"len>1000"| n16(["16: throw"])
    n15 -->|"len<=1000"| n17{"17: Null"}
    n17 -->|"isManager"| n18(["18: throw"])
    n17 -->|"~isManager"| n19["19: liquidationReason = null"]
    n19 --> n20{"20: Null"}
    n20 -->|"valid"| n21["21: liq = cleanStr()"]
    n20 -->|"~valid"| n27["27: updateEmployee"]
    n21 --> n22{"22: Null"}
    n22 -->|"!liq"| n23(["23: throw"])
    n22 -->|"liq"| n24{"24: Null"}
    n24 -->|"len>1000"| n25(["25: throw"])
    n24 -->|"len<=1000"| n26["26: liquidationReason = liq"]
    n26 --> n27
    n27 --> n28{"28: Null"}
    n28 -->|"valid | renewal"| n29["29: expireContracts"]
    n28 -->|"none | expired"| n30["30: lockUserAccount"]
    n29 --> n30
    n30 --> n31(["31: return"])
```

*Bảng 1 – def và c-use của các đỉnh (7 biến của hàm):*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {id, data} | {} |
| 2 | {emp} | {id} |
| 7 | {terminatedOn} | {data} |
| 12 | {reason} | {data} |
| 19 | {liquidationReason} | {} |
| 21 | {liq} | {data} |
| 26 | {liquidationReason} | {liq} |
| 27 | {} | {id, terminatedOn, reason, liquidationReason} |
| 29, 30 | {} | {id} |
| Các đỉnh còn lại (`3..6`, …, `31`) | {} | {} (`Null` / `throw` / `return`) |

*Bảng 2 – điều kiện và p-use trên các cạnh rẽ nhánh:*

| Cạnh (i, j) | Điều kiện (Đ / S) | p-use(i, j) |
| :---: | :--- | :--- |
| `(3, 4) / (3, 5)` | `!emp` / `emp` | {emp} |
| `(5, 6) / (5, 7)` | `workStatus === "terminated"` / ngược lại | {emp} |
| `(8, 9) / (8, 10)` | `!terminatedOn` / ngược lại | {terminatedOn} |
| `(10, 11) / (10, 12)` | `!isValidDate(terminatedOn)` / ngược lại | {terminatedOn} |
| `(13, 14) / (13, 15)` | `!reason` / ngược lại | {reason} |
| `(15, 16) / (15, 17)` | `reason.length > 1000` / ngược lại | {reason} |
| `(17, 18) / (17, 19)` | `emp.isManager` / ngược lại | {emp} |
| `(20, 21) / (20, 27)` | `contractStatus === "valid"` / ngược lại | {emp} |
| `(22, 23) / (22, 24)` | `!liq` / ngược lại | {liq} |
| `(24, 25) / (24, 26)` | `liq.length > 1000` / ngược lại | {liq} |
| `(28, 29) / (28, 30)` | `valid \|\| renewal` / `none \|\| expired` | {emp} |

*Các cặp def – use và du-path theo 7 biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | `id` | 1 | c-use `2, 27, 29, 30` | `1-2`; từ `1` tới `27, 29, 30` qua nhánh `20 Đ` (`P1`), `20 S` (`P11`) và `28 S` (`P12`) |
| 2 | `data` | 1 | c-use `7, 12, 21` | `1-…-7`, `1-…-12`, `1-…-21` (`P1`) |
| 3 | `emp` | 2 | p-use `3, 5, 17, 20, 28` | `2-3-4`/`2-3-5`, `…-5-6`/`5-7`, `…-17-18`/`17-19`, `…-20-21`/`20-27`, `…-28-29`/`28-30` |
| 4 | `terminatedOn` | 7 | p-use `8, 10`; c-use `27` | `7-8-9`, `7-8-10-11`, `7-…-20(Đ)-…-27` (`P1`), `7-…-20(S)-27` (`P11`) |
| 5 | `reason` | 12 | p-use `13, 15`; c-use `27` | `12-13-14`, `12-13-15-16`, `12-…-20(Đ)-…-27` (`P1`), `12-…-20(S)-27` (`P11`) |
| 6 | `liquidationReason` | 19 / 26 | c-use `27` | `19-20-27` (def-clear qua `~valid`, `P11`) / `26-27` (`P1`) |
| 7 | `liq` | 21 | p-use `22, 24`; c-use `26` | `21-22-23`, `21-22-24-25`, `21-22-24-26` |

*Complete-path & hệ điều kiện giải nghiệm:* **P1 … P12** ứng với đúng 12 ca `WB_UC1.33_01 … WB_UC1.33_12` (`P1`: `emp` hợp lệ HĐ `valid` + `liq` hợp lệ; `P2..P10`: lần lượt vi phạm từng điều kiện tại `3, 5, 8, 10, 13, 15, 17, 22, 24`; `P11`: HĐ `renewal` đi `19-20-27-28-29-30-31`; `P12`: HĐ `none` đi `19-20-27-28-30-31`).

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `id` | {P1} | {P1, P12} (`2, 27, 29, 30`) | không có `p-use` | {P1, P11, P12} |
| `data` | {P1} | {P1} (`7, 12, 21`) | không có `p-use` | {P1} (`7, 12, 21`) |
| `emp` | {P1} | không có `c-use` | {P1..P3, P8, P11, P12}: phủ đủ **5 đỉnh `p-use`** (`3, 5, 17, 20, 28` – 10 cạnh rẽ nhánh). | {P1..P3, P8, P11, P12}: trùng All-p-uses. |
| `terminatedOn` | {P1} | {P1, P11, P12} (`27`) | {P1, P4, P5} (`8, 10`) | {P1, P4, P5, P11, P12} |
| `reason` | {P1} | {P1, P11, P12} (`27`) | {P1, P6, P7} (`13, 15`) | {P1, P6, P7, P11, P12} |
| `liquidationReason` | {P1, P11} (`def 26`, `def 19`) | {P1, P11} (`27`) | không có `p-use` | {P1, P11}: `26-27` và `19-20-27` (def-clear). |
| `liq` | {P1} | {P1} (`26`) | {P1, P9, P10} (`22, 24`) | {P1, P9, P10} |

*Bảng ca kiểm thử dòng dữ liệu (12 ca đạt All-du-paths):*

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
| :--- | :--- | :--- | :--- | :--- |
| DF_UC1.33_01 | P1 (WB_UC1.33_01) | `id` = LONG (HĐ `valid`), `terminatedOn = "2026-09-30"`, `reason = "Định cư nước ngoài"`, `contractLiquidationReason = " " + T×500 + " "` | "Đánh dấu thôi việc thành công"; lưu `reason`, `contractLiquidationReason` đã trim, `orgUnitId = null`; gọi `expireContracts`, `lockUserAccount` | Đúng như mong đợi |
| DF_UC1.33_02 | P2 (WB_UC1.33_02) | `id` = "00000000-0000-4000-8000-000000000000" | Lỗi "Không tìm thấy hồ sơ nhân sự" | Đúng như mong đợi |
| DF_UC1.33_03 | P3 (WB_UC1.33_03) | `id` = HOA (`terminated`) | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." | Đúng như mong đợi |
| DF_UC1.33_04 | P4 (WB_UC1.33_04) | `id` = AN (Trưởng khoa), `terminatedOn = ""` (`RB4`) | Lỗi "Ngày thôi việc không được để trống" | Đúng như mong đợi |
| DF_UC1.33_05 | P5 (WB_UC1.33_05) | `id` = MAI, `terminatedOn = "2026-09-31"` | Lỗi "Ngày thôi việc không hợp lệ" | Đúng như mong đợi |
| DF_UC1.33_06 | P6 (WB_UC1.33_06) | `id` = MAI, `terminatedOn = "2026-09-30"`, `reason = "   "` | Lỗi "Lý do thôi việc không được để trống" | Đúng như mong đợi |
| DF_UC1.33_07 | P7 (WB_UC1.33_07) | `id` = MAI, `reason = L×1001` | Lỗi "Lý do thôi việc không được quá 1000 ký tự" | Đúng như mong đợi |
| DF_UC1.33_08 | P8 (WB_UC1.33_08) | `id` = AN, `reason = "Nghỉ hưu"`, `contractLiquidationReason = ""` | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đúng như mong đợi |
| DF_UC1.33_09 | P9 (WB_UC1.33_09) | `id` = LONG (HĐ `valid`), thiếu khóa hoặc `contractLiquidationReason = "   "` | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." | Đúng như mong đợi |
| DF_UC1.33_10 | P10 (WB_UC1.33_10) | `id` = LONG, `contractLiquidationReason = T×1001` | Lỗi "Lý do thanh lý hợp đồng không được quá 1000 ký tự" | Đúng như mong đợi |
| DF_UC1.33_11 | P11 (WB_UC1.33_11) | `id` = DUC (HĐ `renewal`), `terminatedOn = "2026-09-30"`, `reason = "Chuyển công tác"` | "Đánh dấu thôi việc thành công"; `contractLiquidationReason = null`; gọi `expireContracts`, `lockUserAccount` | Đúng như mong đợi |
| DF_UC1.33_12 | P12 (WB_UC1.33_12) | `id` = DUNG (HĐ `none`), `terminatedOn = "2026-09-30"`, `reason = "Không nhận việc"` | "Đánh dấu thôi việc thành công"; **không** gọi `expireContracts`; gọi `lockUserAccount` | Đúng như mong đợi |

*Kết luận dòng dữ liệu:* bộ 12 ca **{DF_UC1.33_01 … DF_UC1.33_12}** (trùng `WB_UC1.33_01 … WB_UC1.33_12`) đạt **All-du-paths** cho cả 7 biến.

---

**Tổng hợp kiểm thử hộp trắng – Ngô Quang Tùng (2351170631)**

| Use Case | Hàm | Số ca | C1 | C2 | C3 | Dòng dữ liệu |
|---|---|---|---|---|---|---|
| 1.29 Tìm kiếm hồ sơ nhân sự | `searchEmployees()` | 6 + 7 vòng lặp + 1 DF = 14 | 10/10 = 100% | 6/6 = 100% | 8/8 = 100% | V(G) = 4; 7 biến, 4 ca DF (1 mới) – All-du-paths |
| 1.31 Thêm mới hồ sơ nhân sự | `createEmployee()` | 36 + 1 vòng lặp + 2 DF = 39 | 71/71 = 100% | 62/62 = 100% | 78/78 = 100% | V(G) = 32; 14 biến, 31 ca DF (2 mới) – All-du-paths |
| 1.33 Đánh dấu thôi việc nhân sự | `terminateEmployee()` | 12 | 30/30 = 100% | 22/22 = 100% | 24/24 = 100% | V(G) = 12; 7 biến, 12 ca DF (trùng WB) – All-du-paths |
| **Tổng** | | **65** | | | | |

#### Kiểm thử đơn vị

*Đơn vị kiểm thử:* hàm `terminateEmployee(id, data)`; mã kiểm thử nằm trong khối `describe("terminateEmployee …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (chép từ mục a) phần hộp trắng UC 1.33, cùng 30 câu lệnh)

```ts
export async function terminateEmployee(id: string, data: any) {
  const emp = await db.findEmployee(id);                                 // 1
  if (!emp)                                                              // 2
    throw new Error("Không tìm thấy hồ sơ nhân sự");                     // 3
  if (emp.workStatus === "terminated")                                   // 4
    throw new Error("Nhân sự này đã được đánh dấu thôi việc trước đó."); // 5
  const terminatedOn = cleanStr(data.terminatedOn);                      // 6
  if (!terminatedOn)                                                     // 7
    throw new Error("Ngày thôi việc không được để trống");               // 8
  if (!isValidDate(terminatedOn))                                        // 9
    throw new Error("Ngày thôi việc không hợp lệ");                      // 10
  const reason = cleanStr(data.reason);                                  // 11
  if (!reason)                                                           // 12
    throw new Error("Lý do thôi việc không được để trống");              // 13
  if (reason.length > 1000)                                              // 14
    throw new Error("Lý do thôi việc không được quá 1000 ký tự");        // 15
  if (emp.isManager)                                                     // 16
    throw new Error("Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."); // 17
  let liquidationReason: string | null = null;                           // 18
  if (emp.contractStatus === "valid") {                                  // 19
    const liq = cleanStr(data.contractLiquidationReason);                // 20
    if (!liq)                                                            // 21
      throw new Error("Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."); // 22
    if (liq.length > 1000)                                               // 23
      throw new Error("Lý do thanh lý hợp đồng không được quá 1000 ký tự"); // 24
    liquidationReason = liq;                                             // 25
  }
  await db.updateEmployee(id, {
    workStatus: "terminated", terminatedOn, reason, orgUnitId: null, contractLiquidationReason: liquidationReason,
  });                                                                    // 26
  if (emp.contractStatus === "valid" || emp.contractStatus === "renewal") // 27
    await db.expireContracts(id);                                        // 28
  await db.lockUserAccount(id);                                          // 29
  return { message: "Đánh dấu thôi việc thành công" };                   // 30
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào* gồm `id`, `data` và stub `db.findEmployee(id)` dựng bởi `givenEmployees(...)`. *Tác dụng phụ:* mọi ca lỗi kiểm tra `expectNoTerminationSaved()` (`updateEmployee`, `expireContracts`, `lockUserAccount` đều không được gọi); ca thành công kiểm tra `updateEmployee` nhận đúng `{ workStatus: "terminated", terminatedOn, reason, orgUnitId: null, contractLiquidationReason }`, kiểm tra `expireContracts` chỉ được gọi khi HĐ là `valid` / `renewal`, và `lockUserAccount` được gọi. Bộ **12 ca** (`UT_UC1.33_01..12`) phủ **100% C1, C2, C3 và All-du-paths**.

| Điểm quyết định | Đầu vào làm điều kiện Đúng (tham số + stub) | Đầu ra khi Đúng | Ca Đúng | Ca Sai |
| :--- | :--- | :--- | :--- | :--- |
| 2 `!emp` | `id = "0000...0000"` ⇒ `findEmployee → undefined` | Câu 3: "Không tìm thấy hồ sơ nhân sự" | UT_UC1.33_02 | UT_UC1.33_01, 03..12 |
| 4 `workStatus === "terminated"` | `HOA.id` ⇒ stub trả hồ sơ `"terminated"` | Câu 5: "Nhân sự này đã được đánh dấu thôi việc trước đó." | UT_UC1.33_03 | UT_UC1.33_01, 04..12 |
| 7, 9 (`X3`) | `terminatedOn = ""` / `"2026-09-31"` | Câu 8, 10 báo lỗi ngày thôi việc | UT_UC1.33_04, 05 | UT_UC1.33_01, 06..12 |
| 12, 14 (`X4`) | `reason = "   "` / `L×1001` | Câu 13, 15 báo lỗi lý do thôi việc | UT_UC1.33_06, 07 | UT_UC1.33_01, 08..12 |
| 16 `emp.isManager` | `AN.id` ⇒ stub trả `isManager: true` | Câu 17: "Vui lòng bãi nhiệm chức vụ..." | UT_UC1.33_08 | UT_UC1.33_01, 09..12 |
| 19 `contractStatus === "valid"` | `LONG.id` ⇒ stub trả HĐ `"valid"` | Kiểm tra `X5` (`20–25`), gán `liquidationReason` | UT_UC1.33_01, 09, 10 | UT_UC1.33_11, 12 |
| 21, 23 (`X5`) | thiếu khóa hoặc `"   "` / `T×1001` | Câu 22, 24 cảnh báo thanh lý / quá 1000 ký tự | UT_UC1.33_09, 10 | UT_UC1.33_01 |
| 27 `valid \|\| renewal` | `LONG.id` (`valid`) hoặc `DUC.id` (`renewal`) | Câu 28: gọi `expireContracts(id)` | UT_UC1.33_01, 11 | UT_UC1.33_12 (`DUNG`, `none`) |

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng / nguồn | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số) | Giá trị stub quyết định nhánh | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.33_01 | WB_UC1.33_01 | TC_UC1.33_12, 32 | `LONG.id`, thanh lý `" " + T×500 + " "` | `findEmployee → LONG (valid, ~mgr)` | Thành công; lưu lý do đã trim, `orgUnitId: null`; gọi `expireContracts`, `lockUserAccount` | Đạt |
| UT_UC1.33_02 | WB_UC1.33_02 | – (bổ sung WB) | `id = "0000...0000"` | `findEmployee → undefined` | Lỗi "Không tìm thấy hồ sơ nhân sự"; `expectNoTerminationSaved()` | Đạt |
| UT_UC1.33_03 | WB_UC1.33_03 | TC_UC1.33_01 | `HOA.id` | `findEmployee → HOA (terminated)` | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó."; `expectNoTerminationSaved()` | Đạt |
| UT_UC1.33_04 | WB_UC1.33_04 | TC_UC1.33_03, 24 | `AN.id`, `terminatedOn = ""` | `findEmployee → AN` | Lỗi "Ngày thôi việc không được để trống"; `expectNoTerminationSaved()` | Đạt |
| UT_UC1.33_05 | WB_UC1.33_05 | TC_UC1.33_04 | `MAI.id`, `terminatedOn = "2026-09-31"` | `findEmployee → MAI` | Lỗi "Ngày thôi việc không hợp lệ"; `expectNoTerminationSaved()` | Đạt |
| UT_UC1.33_06 | WB_UC1.33_06 | TC_UC1.33_06 | `MAI.id`, `reason = "   "` | `findEmployee → MAI` | Lỗi "Lý do thôi việc không được để trống"; `expectNoTerminationSaved()` | Đạt |
| UT_UC1.33_07 | WB_UC1.33_07 | TC_UC1.33_07 | `MAI.id`, `reason = L×1001` | `findEmployee → MAI` | Lỗi "Lý do thôi việc không được quá 1000 ký tự"; `expectNoTerminationSaved()` | Đạt |
| UT_UC1.33_08 | WB_UC1.33_08 | TC_UC1.33_08, 25 | `AN.id`, `contractLiquidationReason = ""` | `findEmployee → AN (isManager: true)` | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đạt |
| UT_UC1.33_09 | WB_UC1.33_09 | TC_UC1.33_10 | `LONG.id`, thiếu khóa `contractLiquidationReason` | `findEmployee → LONG (valid)` | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực..." | Đạt |
| UT_UC1.33_10 | WB_UC1.33_10 | TC_UC1.33_11 | `LONG.id`, `contractLiquidationReason = T×1001` | `findEmployee → LONG (valid)` | Lỗi "Lý do thanh lý hợp đồng không được quá 1000 ký tự" | Đạt |
| UT_UC1.33_11 | WB_UC1.33_11 | TC_UC1.33_17 | `DUC.id` | `findEmployee → DUC (renewal)` | Thành công; `contractLiquidationReason: null`; gọi `expireContracts`, `lockUserAccount` | Đạt |
| UT_UC1.33_12 | WB_UC1.33_12 | TC_UC1.33_23 | `DUNG.id` | `findEmployee → DUNG (none)` | Thành công; kiểm tra payload `updateEmployee`; không gọi `expireContracts`; gọi `lockUserAccount` | Đạt |

**d) Mã kiểm thử**

```ts
describe("terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự", () => {
  function expectNoTerminationSaved() {
    expect(db.updateEmployee).not.toHaveBeenCalled();
    expect(db.expireContracts).not.toHaveBeenCalled();
    expect(db.lockUserAccount).not.toHaveBeenCalled();
  }

  test("UT_UC1.33_01 Test_TerminateEmployee_ConHopDongCoLyDoThanhLy_ThanhCong", async () => {
    // WB_UC1.33_01 – Dữ liệu: TC_UC1.33_12 (và TC_UC1.33_32 kèm khoảng trắng)
    givenEmployees(LONG);
    const res = await terminateEmployee(LONG.id, {
      terminatedOn: "2026-09-30",
      reason: "Định cư nước ngoài",
      contractLiquidationReason: " " + "T".repeat(500) + " ",
    });
    expect(res).toEqual({ message: "Đánh dấu thôi việc thành công" });
    expect(db.updateEmployee).toHaveBeenCalledWith(LONG.id, {
      workStatus: "terminated",
      terminatedOn: "2026-09-30",
      reason: "Định cư nước ngoài",
      orgUnitId: null,
      contractLiquidationReason: "T".repeat(500),
    });
    expect(db.expireContracts).toHaveBeenCalledWith(LONG.id);
    expect(db.lockUserAccount).toHaveBeenCalledWith(LONG.id);
  });

  test("UT_UC1.33_02 Test_TerminateEmployee_KhongTimThayHoSo_BaoLoi", async () => {
    // WB_UC1.33_02 – bổ sung từ hộp trắng
    givenEmployees(...TAT_CA);
    await expect(terminateEmployee("00000000-0000-4000-8000-000000000000", { terminatedOn: "2026-09-30", reason: "Chuyển công tác" }))
      .rejects.toThrow("Không tìm thấy hồ sơ nhân sự");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_03 Test_TerminateEmployee_DaThoiViec_BaoLoi", async () => {
    // WB_UC1.33_03 – Dữ liệu: TC_UC1.33_01
    givenEmployees(HOA);
    await expect(terminateEmployee(HOA.id, { terminatedOn: "2026-09-30", reason: "Chuyển công tác" }))
      .rejects.toThrow("Nhân sự này đã được đánh dấu thôi việc trước đó.");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_04 Test_TerminateEmployee_NgayThoiViecTrong_BaoLoi", async () => {
    // WB_UC1.33_04 – Dữ liệu: TC_UC1.33_03 (và TC_UC1.33_24 kiểm tra thứ tự RB4)
    givenEmployees(AN);
    await expect(terminateEmployee(AN.id, { terminatedOn: "", reason: "Nghỉ hưu" }))
      .rejects.toThrow("Ngày thôi việc không được để trống");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_05 Test_TerminateEmployee_NgayThoiViecKhongHopLe_BaoLoi", async () => {
    // WB_UC1.33_05 – Dữ liệu: TC_UC1.33_04
    givenEmployees(MAI);
    await expect(terminateEmployee(MAI.id, { terminatedOn: "2026-09-31", reason: "Chuyển công tác" }))
      .rejects.toThrow("Ngày thôi việc không hợp lệ");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_06 Test_TerminateEmployee_LyDoThoiViecChiKhoangTrang_BaoLoi", async () => {
    // WB_UC1.33_06 – Dữ liệu: TC_UC1.33_06
    givenEmployees(MAI);
    await expect(terminateEmployee(MAI.id, { terminatedOn: "2026-09-30", reason: "   " }))
      .rejects.toThrow("Lý do thôi việc không được để trống");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_07 Test_TerminateEmployee_LyDoThoiViec1001KyTu_BaoLoi", async () => {
    // WB_UC1.33_07 – Dữ liệu: TC_UC1.33_07
    givenEmployees(MAI);
    await expect(terminateEmployee(MAI.id, { terminatedOn: "2026-09-30", reason: "L".repeat(1001) }))
      .rejects.toThrow("Lý do thôi việc không được quá 1000 ký tự");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_08 Test_TerminateEmployee_DangGiuChucVu_BaoLoi", async () => {
    // WB_UC1.33_08 – Dữ liệu: TC_UC1.33_08 / TC_UC1.33_25 (RB4: kiểm tra chức vụ trước X5)
    givenEmployees(AN);
    await expect(terminateEmployee(AN.id, { terminatedOn: "2026-09-30", reason: "Nghỉ hưu", contractLiquidationReason: "" }))
      .rejects.toThrow("Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc.");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_09 Test_TerminateEmployee_ConHopDongThieuLyDoThanhLy_BaoLoi", async () => {
    // WB_UC1.33_09 – Dữ liệu: TC_UC1.33_09 / TC_UC1.33_10 (thiếu khóa hoặc chỉ khoảng trắng)
    givenEmployees(LONG);
    await expect(terminateEmployee(LONG.id, { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài" }))
      .rejects.toThrow("Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn.");
    await expect(terminateEmployee(LONG.id, { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "   " }))
      .rejects.toThrow("Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn.");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_10 Test_TerminateEmployee_LyDoThanhLy1001KyTu_BaoLoi", async () => {
    // WB_UC1.33_10 – Dữ liệu: TC_UC1.33_11
    givenEmployees(LONG);
    await expect(terminateEmployee(LONG.id, { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "T".repeat(1001) }))
      .rejects.toThrow("Lý do thanh lý hợp đồng không được quá 1000 ký tự");
    expectNoTerminationSaved();
  });

  test("UT_UC1.33_11 Test_TerminateEmployee_HDChoGiaHan_HetHieuLucHopDong", async () => {
    // WB_UC1.33_11 – Dữ liệu: TC_UC1.33_17
    givenEmployees(DUC);
    const res = await terminateEmployee(DUC.id, { terminatedOn: "2026-09-30", reason: "Chuyển công tác" });
    expect(res).toEqual({ message: "Đánh dấu thôi việc thành công" });
    expect(db.updateEmployee).toHaveBeenCalledWith(DUC.id, {
      workStatus: "terminated",
      terminatedOn: "2026-09-30",
      reason: "Chuyển công tác",
      orgUnitId: null,
      contractLiquidationReason: null,
    });
    expect(db.expireContracts).toHaveBeenCalledWith(DUC.id);
    expect(db.lockUserAccount).toHaveBeenCalledWith(DUC.id);
  });

  test("UT_UC1.33_12 Test_TerminateEmployee_ChuaCoHopDong_GiuNguyenHopDong", async () => {
    // WB_UC1.33_12 – Dữ liệu: TC_UC1.33_23
    givenEmployees(DUNG);
    const res = await terminateEmployee(DUNG.id, { terminatedOn: "2026-09-30", reason: "Không nhận việc" });
    expect(res).toEqual({ message: "Đánh dấu thôi việc thành công" });
    expect(db.updateEmployee).toHaveBeenCalledWith(DUNG.id, {
      workStatus: "terminated",
      terminatedOn: "2026-09-30",
      reason: "Không nhận việc",
      orgUnitId: null,
      contractLiquidationReason: null,
    });
    expect(db.expireContracts).not.toHaveBeenCalled();
    expect(db.lockUserAccount).toHaveBeenCalledWith(DUNG.id);
  });
});
```

**e) Giải thích mã:** Arrange gọi `givenEmployees(...)`, Act gọi `terminateEmployee(...)`, Assert kiểm tra thông báo lỗi + `expectNoTerminationSaved()` khi lỗi, hoặc kiểm tra payload `updateEmployee` cùng `expireContracts` / `lockUserAccount` khi thành công.

##### Tổng hợp kiểm thử đơn vị của thành viên

**a) Kết quả chạy toàn bộ bộ test** (`npx vitest run tests/employees.test.ts --reporter=verbose --coverage`)

```text
✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_01 Test_SearchEmployees_KhopHoTen_TraVe1HoSo 4ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_02 Test_SearchEmployees_TuKhoaRong_BaoLoi 2ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_03 Test_SearchEmployees_DonViKhongCoHoSo_TraVeRong 0ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_04 Test_SearchEmployees_KhongKhopTenVaMa_TraVeRong 0ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_05 Test_SearchEmployees_KhopMaCanBo_TraVe1HoSo 0ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_06 Test_SearchEmployees_TuKhoaChuThuong_KhongPhanBietHoaThuong 0ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_07 Test_SearchEmployees_TuKhoaChiKhoangTrang_BaoLoi 1ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_08 Test_SearchEmployees_HaiHoSoKhopLienTiepCuoiDanhSach_DuPath 0ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_tcl0 Test_SearchEmployees_VongLap_0_HoSo 1ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_tcl1 Test_SearchEmployees_VongLap_1_HoSo 0ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_tcl2 Test_SearchEmployees_VongLap_2_HoSo 0ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_tclk Test_SearchEmployees_VongLap_3_HoSo 0ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_tcl(n-1) Test_SearchEmployees_VongLap_4_HoSo 0ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_tcln Test_SearchEmployees_VongLap_5_HoSo 0ms
 ✓ tests/employees.test.ts > searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự > UT_UC1.29_tcl(n+1) Test_SearchEmployees_VongLap_6_HoSo 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_01 Test_CreateEmployee_DuLieuHopLeCoDonVi_TaoThanhCong 6ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_02 Test_CreateEmployee_HoTenTrong_BaoLoi 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_03 Test_CreateEmployee_HoTenCoChuSo_BaoLoi 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_04 Test_CreateEmployee_NgaySinhTrong_BaoLoi 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_05 Test_CreateEmployee_NgaySinhKhongHopLe_BaoLoi 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_06 Test_CreateEmployee_ChuaChonGioiTinh_BaoLoi 2ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_07 Test_CreateEmployee_CCCDTrong_BaoLoi 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_08 Test_CreateEmployee_CCCDCoChuCai_BaoLoi 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_09 Test_CreateEmployee_EmailTrong_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_10 Test_CreateEmployee_EmailSaiDinhDang_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_11 Test_CreateEmployee_SDTTrong_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_12 Test_CreateEmployee_SDTCoChuCai_BaoLoi 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_13 Test_CreateEmployee_ThieuAnhChanDung_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_14 Test_CreateEmployee_AnhChanDungSaiLoai_BaoLoi 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_15 Test_CreateEmployee_BangCapKhongPhaiPDF_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_16 Test_CreateEmployee_KhongCoQuaTrinhCongTac_BaoLoi 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_17 Test_CreateEmployee_CongTacThieuNoiCongTac_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_18 Test_CreateEmployee_TuNgayCongTacKhongHopLe_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_19 Test_CreateEmployee_DenNgayCongTacKhongHopLe_BaoLoi 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_20 Test_CreateEmployee_DenNgayBangTuNgay_BaoLoi 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_21 Test_CreateEmployee_KhongCoChungChi_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_22 Test_CreateEmployee_ChungChiThieuTen_BaoLoi 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_23 Test_CreateEmployee_ChungChiThieuNoiCap_BaoLoi 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_24 Test_CreateEmployee_NgayCapChungChiKhongHopLe_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_25 Test_CreateEmployee_NgayHetHanChungChiKhongHopLe_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_26 Test_CreateEmployee_NgayHetHanTruocNgayCap_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_27 Test_CreateEmployee_ChungChiKhongPhaiPDF_BaoLoi 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_28 Test_CreateEmployee_NguoiNuocNgoaiThieuVisa_BaoLoi 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_29 Test_CreateEmployee_NgayHetHanVisaKhongHopLe_BaoLoi 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_30 Test_CreateEmployee_NgayHetHanHoChieuKhongHopLe_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_31 Test_CreateEmployee_NgayHetHanGPLDKhongHopLe_BaoLoi 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_32 Test_CreateEmployee_GPLDKhongPhaiPDF_BaoLoi 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_33 Test_CreateEmployee_CCCDDaTonTai_BaoLoi 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_34 Test_CreateEmployee_DonViKhongTonTai_BaoLoi 0ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_35 Test_CreateEmployee_NguoiNuocNgoaiKhongDonVi_TaoThanhCong 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_36 Test_CreateEmployee_NhieuQuaTrinhCongTacVaChungChi_VongLap2Lan 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_37 Test_CreateEmployee_KhongNuocNgoaiKhongDonVi_LoaiTruongMoRong 4ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_38 Test_CreateEmployee_NguoiNuocNgoaiCoDonVi_DuPath 1ms
 ✓ tests/employees.test.ts > createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự > UT_UC1.31_39 Test_CreateEmployee_DonViDaGiaiThe_BaoLoi 1ms
 ✓ tests/employees.test.ts > terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự > UT_UC1.33_01 Test_TerminateEmployee_ConHopDongCoLyDoThanhLy_ThanhCong 1ms
 ✓ tests/employees.test.ts > terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự > UT_UC1.33_02 Test_TerminateEmployee_KhongTimThayHoSo_BaoLoi 1ms
 ✓ tests/employees.test.ts > terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự > UT_UC1.33_03 Test_TerminateEmployee_DaThoiViec_BaoLoi 1ms
 ✓ tests/employees.test.ts > terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự > UT_UC1.33_04 Test_TerminateEmployee_NgayThoiViecTrong_BaoLoi 0ms
 ✓ tests/employees.test.ts > terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự > UT_UC1.33_05 Test_TerminateEmployee_NgayThoiViecKhongHopLe_BaoLoi 0ms
 ✓ tests/employees.test.ts > terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự > UT_UC1.33_06 Test_TerminateEmployee_LyDoThoiViecChiKhoangTrang_BaoLoi 0ms
 ✓ tests/employees.test.ts > terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự > UT_UC1.33_07 Test_TerminateEmployee_LyDoThoiViec1001KyTu_BaoLoi 1ms
 ✓ tests/employees.test.ts > terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự > UT_UC1.33_08 Test_TerminateEmployee_DangGiuChucVu_BaoLoi 1ms
 ✓ tests/employees.test.ts > terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự > UT_UC1.33_09 Test_TerminateEmployee_ConHopDongThieuLyDoThanhLy_BaoLoi 1ms
 ✓ tests/employees.test.ts > terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự > UT_UC1.33_10 Test_TerminateEmployee_LyDoThanhLy1001KyTu_BaoLoi 1ms
 ✓ tests/employees.test.ts > terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự > UT_UC1.33_11 Test_TerminateEmployee_HDChoGiaHan_HetHieuLucHopDong 1ms
 ✓ tests/employees.test.ts > terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự > UT_UC1.33_12 Test_TerminateEmployee_ChuaCoHopDong_GiuNguyenHopDong 0ms

 Test Files  1 passed (1)
      Tests  66 passed (66)
   Start at  20:16:35
   Duration  1.15s (transform 157ms, setup 0ms, collect 234ms, tests 54ms, environment 0ms, prepare 231ms)
```

**b) Độ bao phủ trên mã theo đặc tả** (bộ đo v8 của Vitest)

```text
-------------------|---------|----------|---------|---------
File               | % Stmts | % Branch | % Funcs | % Lines
-------------------|---------|----------|---------|---------
employees.service.ts |   100 |      100 |     100 |     100
-------------------|---------|----------|---------|---------
```

Công cụ xác nhận bộ test đạt **100% câu lệnh (C1)**, **100% nhánh (C2)**, **100% hàm** và **100% dòng** trên cả 3 hàm. C3 = 100% và All-du-paths = 100% được bảo đảm vì bộ test bao gồm đầy đủ các ca điều kiện con và cặp định nghĩa–sử dụng đã chứng minh ở phần hộp trắng.

**c) Đối chiếu kết quả với đặc tả**

Cả 66 test đều đạt. Với dữ liệu lấy từ hộp đen, cả 3 hàm cho đúng kết quả mong đợi của đặc tả ở mọi nhánh (chuẩn hóa khoảng trắng và không phân biệt hoa/thường ở UC 1.29; kiểm tra đủ `X1–X11` theo thứ tự `RB2–RB5`, chặn đơn vị đã giải thể và loại trường NN dư ở UC 1.31; kiểm tra `X3 → X4 → chức vụ → X5`, lưu đủ trường và chỉ kết thúc hợp đồng `valid`/`renewal` ở UC 1.33). Phần này **không ghi nhận sai khác** giữa mã đơn vị và đặc tả.

Kết luận trên chỉ áp dụng cho mã đầy đủ theo đặc tả được trình bày ở phần hộp trắng (chạy với stub). Đây không phải backend HRMS; hành vi trên hệ thống thật được đánh giá ở phần Kiểm thử tự động.

**Tổng hợp kiểm thử đơn vị – Ngô Quang Tùng (2351170631)**

| Use Case | Đơn vị (hàm) | Số test | Đạt | Không đạt | Bao phủ câu lệnh / nhánh |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1.29 Tìm kiếm hồ sơ nhân sự | `searchEmployees()` | 15 (8 + 7 vòng lặp) | 15 | 0 | 100% / 100% |
| 1.31 Thêm mới hồ sơ nhân sự | `createEmployee()` | 39 (35 + 1 vòng lặp + 2 DF + 1 C3) | 39 | 0 | 100% / 100% |
| 1.33 Đánh dấu thôi việc nhân sự | `terminateEmployee()` | 12 | 12 | 0 | 100% / 100% |
| **Tổng** | | **66** | **66** | **0** | |

#### Kiểm thử tự động

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.33-danh-dau-thoi-viec.spec.ts`. Trong 33 ca hộp đen đã thiết kế: **28 đạt / 5 không đạt / 0 chưa có kết quả** trong báo cáo chạy (tỷ lệ đạt 84,8%).

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.33_01 | Nhân sự đã thôi việc | Nhân sự: `CB2025105` Nguyễn Thị Hoa ("Đã thôi việc") | Báo "Nhân sự này đã được đánh dấu thôi việc trước đó."; không mở hộp thoại; dữ liệu không đổi. | `TC_UC1.33_01` (mục b) |
| TC_UC1.33_02 | Hủy trong hộp thoại | Dữ liệu chuẩn | Quay lại danh sách nhân sự; CB2025108 vẫn "Đang công tác" tại Bộ môn Tin học, tài khoản "Hoạt động". | `TC_UC1.33_02` (mục b) |
| TC_UC1.33_03 | Ngày thôi việc để trống | Ngày thôi việc: *(trống)* | Báo "Ngày thôi việc không được để trống"; không cho xác nhận; trạng thái, đơn vị, tài khoản không đổi. | `TC_UC1.33_03` (mục b) |
| TC_UC1.33_04 | Ngày thôi việc không có thật | Ngày thôi việc: `31/09/2026` | Báo "Ngày thôi việc không hợp lệ"; không thay đổi dữ liệu. | `TC_UC1.33_04` (mục b) |
| TC_UC1.33_05 | Lý do thôi việc để trống (min-) | Lý do thôi việc: *(trống)* | Báo "Lý do thôi việc không được để trống"; không thay đổi dữ liệu. | `TC_UC1.33_05` (mục b) |
| TC_UC1.33_06 | Lý do thôi việc chỉ gồm khoảng trắng | Lý do thôi việc: `"   "` (3 dấu cách) | Báo "Lý do thôi việc không được để trống"; không thay đổi dữ liệu. | `TC_UC1.33_06` (mục b) |
| TC_UC1.33_07 | Lý do thôi việc 1001 ký tự (max+) | Lý do thôi việc: `L×1001` | Báo "Lý do thôi việc không được quá 1000 ký tự"; không thay đổi dữ liệu. | `TC_UC1.33_07` (mục b) |
| TC_UC1.33_08 | Nhân sự đang giữ chức vụ Trưởng khoa | Nhân sự: `CB2025101` Nguyễn Văn An; Lý do: `Nghỉ hưu`; Lý do thanh lý: `Nghỉ hưu` | Khi mở hộp thoại hiện cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." và trường Lý do thanh lý (HĐ "Còn hiệu lực", RB2); khi xác nhận báo "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."; vẫn "Đang công tác", HĐ vẫn "Còn hiệu lực", tài khoản "Hoạt động". | `TC_UC1.33_08` (mục b) |
| TC_UC1.33_09 | HĐ còn hiệu lực, Lý do thanh lý để trống (min-) | Nhân sự: `CB2025107` Lê Hoàng Long; Lý do thôi việc: `Định cư nước ngoài`; Lý do thanh lý: *(trống)* | Khi mở hộp thoại hiện cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." và trường Lý do thanh lý; khi xác nhận hiện lại cảnh báo, đánh dấu trường; HĐ vẫn "Còn hiệu lực", vẫn "Đang công tác". | `TC_UC1.33_09` (mục b) |
| TC_UC1.33_10 | HĐ còn hiệu lực, Lý do thanh lý chỉ gồm khoảng trắng | Như TC_UC1.33_09, Lý do thanh lý: `"   "` (3 dấu cách) | Như TC_UC1.33_09: hiện lại cảnh báo thanh lý, đánh dấu trường; không thay đổi dữ liệu. | `TC_UC1.33_10` (mục b) |
| TC_UC1.33_11 | HĐ còn hiệu lực, Lý do thanh lý 1001 ký tự (max+) | Như TC_UC1.33_09, Lý do thanh lý: `T×1001` | Báo "Lý do thanh lý hợp đồng không được quá 1000 ký tự"; không thay đổi dữ liệu. | `TC_UC1.33_11` (mục b) |
| TC_UC1.33_12 | HĐ còn hiệu lực – thanh lý thành công, giá trị danh nghĩa | Như TC_UC1.33_09, Lý do thanh lý: `T×500` | Có cảnh báo thanh lý khi mở hộp thoại; báo "Đánh dấu thôi việc thành công"; "Đã thôi việc", lưu Ngày `30/09/2026` và Lý do; HĐ "Hết hiệu lực", lưu Lý do thanh lý đủ 500 ký tự; gỡ khỏi Bộ môn Tin học; tài khoản "Bị khóa". | `TC_UC1.33_12` (mục b) |
| TC_UC1.33_13 | Lý do thanh lý 1 ký tự (min) | Như TC_UC1.33_09, Lý do thanh lý: `T` | Như TC_UC1.33_12 (Lý do thanh lý `T`). | `TC_UC1.33_13` (mục b) |
| TC_UC1.33_14 | Lý do thanh lý 2 ký tự (min+) | Như TC_UC1.33_09, Lý do thanh lý: `TT` | Như TC_UC1.33_12. | `TC_UC1.33_14` (mục b) |
| TC_UC1.33_15 | Lý do thanh lý 999 ký tự (max-) | Như TC_UC1.33_09, Lý do thanh lý: `T×999` | Như TC_UC1.33_12. | `TC_UC1.33_15` (mục b) |
| TC_UC1.33_16 | Lý do thanh lý 1000 ký tự (max) | Như TC_UC1.33_09, Lý do thanh lý: `T×1000` | Như TC_UC1.33_12 (lưu đủ 1000 ký tự). | `TC_UC1.33_16` (mục b) |
| TC_UC1.33_17 | HĐ "Chờ gia hạn" | Nhân sự: `CB2025102` Trần Minh Đức; Lý do: `Không có nhu cầu ký tiếp` | Không hiện cảnh báo thanh lý, không có trường Lý do thanh lý; báo thành công; HĐ "Hết hiệu lực"; "Đã thôi việc", gỡ khỏi Khoa CNTT, tài khoản "Bị khóa". | `TC_UC1.33_17` (mục b) |
| TC_UC1.33_18 | HĐ đã hết hiệu lực – giá trị danh nghĩa | Nhân sự: `CB2025108` Vũ Thị Mai; Lý do: `L×500` | Không hiện cảnh báo thanh lý; báo thành công; "Đã thôi việc", lưu Lý do đủ 500 ký tự; gỡ khỏi Bộ môn Tin học; HĐ vẫn "Hết hiệu lực"; tài khoản "Bị khóa". | `TC_UC1.33_18` (mục b) |
| TC_UC1.33_19 | Lý do thôi việc 1 ký tự (min) | Lý do: `N` | Như TC_UC1.33_18 (Lý do `N`). | `TC_UC1.33_19` (mục b) |
| TC_UC1.33_20 | Lý do thôi việc 2 ký tự (min+) | Lý do: `NV` | Như TC_UC1.33_18. | `TC_UC1.33_20` (mục b) |
| TC_UC1.33_21 | Lý do thôi việc 999 ký tự (max-) | Lý do: `L×999` | Như TC_UC1.33_18. | `TC_UC1.33_21` (mục b) |
| TC_UC1.33_22 | Lý do thôi việc 1000 ký tự (max) | Lý do: `L×1000` | Như TC_UC1.33_18 (lưu đủ 1000 ký tự). | `TC_UC1.33_22` (mục b) |
| TC_UC1.33_23 | Nhân sự đang chờ xét, chưa có hợp đồng | Nhân sự: `CB2025104` Phạm Thị Dung; Lý do: `Không nhận việc` | Không hiện cảnh báo thanh lý; báo thành công; "Đã thôi việc", gỡ khỏi Khoa Kinh tế; trạng thái hợp đồng vẫn "Chưa hợp đồng"; tài khoản "Bị khóa". | `TC_UC1.33_23` (mục b) |
| TC_UC1.33_24 | Giữ chức vụ nhưng Ngày thôi việc trống – lỗi ngày báo trước | Nhân sự: `CB2025101` Nguyễn Văn An; Ngày thôi việc: *(trống)*; Lý do: `Nghỉ hưu`; Lý do thanh lý: `Nghỉ hưu` | Báo "Ngày thôi việc không được để trống" (X3 kiểm tra trước chức vụ theo RB4); **không** báo thông báo bãi nhiệm chức vụ; không thay đổi dữ liệu. | `TC_UC1.33_24` (mục b) |
| TC_UC1.33_25 | Giữ chức vụ, Lý do thanh lý trống – báo chức vụ trước | Nhân sự: `CB2025101` Nguyễn Văn An; Lý do: `Nghỉ hưu`; Lý do thanh lý: *(trống)* | Có cảnh báo thanh lý khi mở hộp thoại; khi xác nhận báo "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." (chức vụ kiểm tra trước X5), không đánh dấu trường Lý do thanh lý; vẫn "Đang công tác", HĐ "Còn hiệu lực", tài khoản "Hoạt động". | `TC_UC1.33_25` (mục b) |
| TC_UC1.33_26 | Hủy sau khi đã hiện cảnh báo thanh lý | Nhân sự: `CB2025101` Nguyễn Văn An; Lý do: `Nghỉ hưu`; Lý do thanh lý: `Nghỉ hưu` | Hiện cảnh báo thanh lý khi mở hộp thoại; sau "Hủy" quay lại danh sách; HĐ vẫn "Còn hiệu lực", vẫn "Đang công tác", Trưởng khoa, tài khoản "Hoạt động". | `TC_UC1.33_26` (mục b) |
| TC_UC1.33_27 | Nhân sự đang chờ xét, Lý do thôi việc trống | Nhân sự: `CB2025104` Phạm Thị Dung; Lý do: *(trống)* | Báo "Lý do thôi việc không được để trống"; vẫn "Đang chờ xét", "Chưa hợp đồng", tài khoản "Hoạt động". | `TC_UC1.33_27` (mục b) |
| TC_UC1.33_28 | Nhân sự đang chờ xét – nhấn Hủy | Nhân sự: `CB2025104` Phạm Thị Dung; Lý do: `Không nhận việc` | Quay lại danh sách; CB2025104 vẫn "Đang chờ xét" tại Khoa Kinh tế, "Chưa hợp đồng", tài khoản "Hoạt động". | `TC_UC1.33_28` (mục b) |
| TC_UC1.33_29 | Ngày thôi việc sai định dạng | Ngày thôi việc: `2026-09-30` | Báo "Ngày thôi việc không hợp lệ"; không thay đổi dữ liệu. | `TC_UC1.33_29` (mục b) |
| TC_UC1.33_30 | Lý do thôi việc 1 ký tự kèm khoảng trắng hai đầu (min sau khi bỏ khoảng trắng) | Lý do: `" N "` (3 ký tự thô) | Như TC_UC1.33_18; lưu Lý do `N` (đã bỏ khoảng trắng hai đầu). | `TC_UC1.33_30` (mục b) |
| TC_UC1.33_31 | Lý do thôi việc 1000 ký tự kèm khoảng trắng hai đầu (max sau khi bỏ khoảng trắng) | Lý do: `" " + L×1000 + " "` (1002 ký tự thô) | Như TC_UC1.33_18; không báo "quá 1000 ký tự"; lưu đủ 1000 ký tự `L`. | `TC_UC1.33_31` (mục b) |
| TC_UC1.33_32 | Lý do thanh lý 1 ký tự kèm khoảng trắng hai đầu | Như TC_UC1.33_09, Lý do thanh lý: `" T "` | Như TC_UC1.33_12; lưu Lý do thanh lý `T`. | `TC_UC1.33_32` (mục b) |
| TC_UC1.33_33 | Lý do thanh lý 1000 ký tự kèm khoảng trắng hai đầu | Như TC_UC1.33_09, Lý do thanh lý: `" " + T×1000 + " "` | Như TC_UC1.33_12; không báo "quá 1000 ký tự"; lưu đủ 1000 ký tự `T`. | `TC_UC1.33_33` (mục b) |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.33: ĐÁNH DẤU THÔI VIỆC NHÂN SỰ (Ngô Quang Tùng)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.33_01 … TC_UC1.33_33.
import type { Page } from "@playwright/test";
import { resetSampleStaff, staff } from "./support/employees";
import { expect, expectFeedbackMessage, expectMessage, invalidField, isoDate, loginTccb, pressButton, test, typeDate } from "./support/fixtures";
import { employeeId } from "./support/test-data";

const L = (n: number) => "L".repeat(n);
const T = (n: number) => "T".repeat(n);
/** Dữ liệu chuẩn. */
const STD = { staff: "CB2025108", date: "30/09/2026", reason: "Chuyển công tác theo nguyện vọng", liquidation: undefined as string | undefined };
const WARNING = "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn.";

const MSG = {
  already: "Nhân sự này đã được đánh dấu thôi việc trước đó.",
  dateEmpty: "Ngày thôi việc không được để trống",
  dateInvalid: "Ngày thôi việc không hợp lệ",
  reasonEmpty: "Lý do thôi việc không được để trống",
  reasonLong: "Lý do thôi việc không được quá 1000 ký tự",
  manager: "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc.",
  liquidationLong: "Lý do thanh lý hợp đồng không được quá 1000 ký tự",
  success: "Đánh dấu thôi việc thành công",
};

const dialog = (page: Page) => page.getByRole("dialog", { name: "Đánh dấu thôi việc" });
const liquidationField = (page: Page) => dialog(page).locator('textarea[name="contractLiquidationReason"]');

/** Bước 1: chọn "Đánh dấu thôi việc" ở nhân sự (nút trên trang hồ sơ nhân sự). */
async function openDialog(page: Page, code: string) {
  await page.goto(`/employees/${await employeeId(code)}`);
  await page.getByRole("button", { name: "Đánh dấu thôi việc" }).click();
  await expect(dialog(page)).toBeVisible();
}

/** Bước 2–3: nhập Ngày thôi việc, Lý do (và Lý do thanh lý nếu có), nhấn "Xác nhận". */
async function fillAndConfirm(page: Page, d: typeof STD) {
  await typeDate(dialog(page).locator('input[name="terminatedOn"]'), d.date);
  await dialog(page).locator('textarea[name="reason"]').fill(d.reason);
  if (d.liquidation !== undefined) await liquidationField(page).fill(d.liquidation);
  await pressButton(dialog(page).getByRole("button", { name: "Xác nhận" }));
}

async function expectUnchanged(code: string, before: Awaited<ReturnType<typeof staff>>) {
  expect(await staff(code), "trạng thái, đơn vị, hợp đồng, tài khoản không đổi").toEqual(before);
}

test.describe("UC 1.33 – Đánh dấu thôi việc nhân sự", () => {
  test.beforeEach(async ({ page }) => {
    await resetSampleStaff(); // CSDL mẫu, khôi phục trước mỗi ca
    await loginTccb(page);
  });

  test("TC_UC1.33_01 – Nhân sự đã thôi việc", async ({ page }) => {
    const before = await staff("CB2025105");
    await page.goto(`/employees/${await employeeId("CB2025105")}`);
    const btn = page.getByRole("button", { name: /Đánh dấu thôi việc|Đã thôi việc/ });
    await expect(btn).toBeVisible();
    if (await btn.isEnabled()) await btn.click();
    else {
      const title = await btn.getAttribute("title");
      test.info().annotations.push({
        type: "Ghi chú",
        description: `Nút "${(await btn.innerText()).trim()}" bị vô hiệu hóa; câu "${title}" chỉ nằm trong thuộc tính title của nút bị vô hiệu hóa (không nhận rê chuột nên không hiện ra)`,
      });
    }
    await expectMessage(page, MSG.already);
    await expect(dialog(page), "không mở hộp thoại").toBeHidden();
    await expectUnchanged("CB2025105", before);
  });

  test("TC_UC1.33_02 – Hủy trong hộp thoại", async ({ page }) => {
    const before = await staff(STD.staff);
    await openDialog(page, STD.staff);
    await typeDate(dialog(page).locator('input[name="terminatedOn"]'), STD.date);
    await dialog(page).locator('textarea[name="reason"]').fill(STD.reason);
    await dialog(page).getByRole("button", { name: "Hủy" }).click();
    await expect(page, "quay lại danh sách nhân sự").toHaveURL(/\/employees\/?(\?.*)?$/);
    await expectUnchanged(STD.staff, before);
    expect([before.work_status, before.unit, before.account]).toEqual(["working", "BMTH", "active"]);
  });

  const invalid: Array<[string, string, Partial<typeof STD>, string]> = [
    ["TC_UC1.33_03", "Ngày thôi việc để trống", { date: "" }, MSG.dateEmpty],
    ["TC_UC1.33_04", "Ngày thôi việc không có thật", { date: "31/09/2026" }, MSG.dateInvalid],
    ["TC_UC1.33_05", "Lý do thôi việc để trống (min-)", { reason: "" }, MSG.reasonEmpty],
    ["TC_UC1.33_06", "Lý do thôi việc chỉ gồm khoảng trắng", { reason: "   " }, MSG.reasonEmpty],
    ["TC_UC1.33_07", "Lý do thôi việc 1001 ký tự (max+)", { reason: L(1001) }, MSG.reasonLong],
    ["TC_UC1.33_08", "Nhân sự đang giữ chức vụ Trưởng khoa", { staff: "CB2025101", reason: "Nghỉ hưu" }, MSG.manager],
    ["TC_UC1.33_27", "Nhân sự đang chờ xét, Lý do thôi việc trống", { staff: "CB2025104", reason: "" }, MSG.reasonEmpty],
    ["TC_UC1.33_29", "Ngày thôi việc sai định dạng", { date: "2026-09-30" }, MSG.dateInvalid],
  ];
  for (const [id, title, change, message] of invalid) {
    test(`${id} – ${title}`, async ({ page }) => {
      const d = { ...STD, ...change };
      if (d.staff === "CB2025101") d.liquidation = "Nghỉ hưu"; // nhân sự có HĐ còn hiệu lực
      const before = await staff(d.staff);
      await openDialog(page, d.staff);
      await fillAndConfirm(page, d);
      await expectMessage(page, message);
      await expectUnchanged(d.staff, before);
    });
  }

  // ------------------------------------------------------------------ HĐ còn hiệu lực (CB2025107)
  const LONG = { staff: "CB2025107", date: STD.date, reason: "Định cư nước ngoài" };
  for (const [id, title, liquidation] of [
    ["TC_UC1.33_09", "HĐ còn hiệu lực, Lý do thanh lý để trống (min-)", ""],
    ["TC_UC1.33_10", "HĐ còn hiệu lực, Lý do thanh lý chỉ gồm khoảng trắng", "   "],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      const before = await staff(LONG.staff);
      await openDialog(page, LONG.staff);
      await expect(dialog(page).getByText(WARNING), "khi mở hộp thoại hiện cảnh báo thanh lý").toBeVisible();
      await expect(liquidationField(page), "có trường Lý do thanh lý").toBeVisible();
      await fillAndConfirm(page, { ...LONG, liquidation });
      await expectFeedbackMessage(page, WARNING); // khi xác nhận hiện lại cảnh báo (toast/lỗi dưới trường, không tính chữ tĩnh trong hộp thoại)
      await expect(invalidField(page, 'textarea[name="contractLiquidationReason"]'), "đánh dấu trường").toHaveCount(1);
      await expectUnchanged(LONG.staff, before);
    });
  }

  test("TC_UC1.33_11 – HĐ còn hiệu lực, Lý do thanh lý 1001 ký tự (max+)", async ({ page }) => {
    const before = await staff(LONG.staff);
    await openDialog(page, LONG.staff);
    await fillAndConfirm(page, { ...LONG, liquidation: T(1001) });
    await expectMessage(page, MSG.liquidationLong);
    await expectUnchanged(LONG.staff, before);
  });

  for (const [id, title, n] of [
    ["TC_UC1.33_12", "HĐ còn hiệu lực – thanh lý thành công, giá trị danh nghĩa", 500],
    ["TC_UC1.33_13", "Lý do thanh lý 1 ký tự (min)", 1],
    ["TC_UC1.33_14", "Lý do thanh lý 2 ký tự (min+)", 2],
    ["TC_UC1.33_15", "Lý do thanh lý 999 ký tự (max-)", 999],
    ["TC_UC1.33_16", "Lý do thanh lý 1000 ký tự (max)", 1000],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openDialog(page, LONG.staff);
      await expect(dialog(page).getByText(WARNING), "có cảnh báo thanh lý khi mở hộp thoại").toBeVisible();
      await fillAndConfirm(page, { ...LONG, liquidation: T(n) });
      await expectMessage(page, MSG.success);
      const s = await staff(LONG.staff);
      expect([s.work_status, s.terminated_on, s.termination_reason], '"Đã thôi việc", lưu Ngày và Lý do').toEqual([
        "terminated", isoDate(LONG.date), LONG.reason,
      ]);
      expect(s.contracts, 'HĐ "Hết hiệu lực"').toBe("expired");
      expect(s.contract_reasons, `lưu Lý do thanh lý đủ ${n} ký tự`).toBe(T(n));
      expect(s.unit, "gỡ khỏi Bộ môn Tin học").toBeNull();
      expect(s.account, 'tài khoản "Bị khóa"').toBe("locked");
    });
  }

  test("TC_UC1.33_17 – HĐ \"Chờ gia hạn\"", async ({ page }) => {
    const d = { ...STD, staff: "CB2025102", reason: "Không có nhu cầu ký tiếp" };
    await openDialog(page, d.staff);
    await expect(dialog(page).getByText(WARNING), "không hiện cảnh báo thanh lý").toBeHidden();
    await expect(liquidationField(page), "không có trường Lý do thanh lý").toHaveCount(0);
    await fillAndConfirm(page, d);
    await expectMessage(page, MSG.success);
    const s = await staff(d.staff);
    expect(s.contracts, 'HĐ "Hết hiệu lực"').toBe("expired");
    expect(s.work_status).toBe("terminated");
    expect(s.unit, "gỡ khỏi Khoa CNTT").toBeNull();
    expect(s.account, 'tài khoản "Bị khóa"').toBe("locked");
  });

  for (const [id, title, reason] of [
    ["TC_UC1.33_18", "HĐ đã hết hiệu lực – giá trị danh nghĩa", L(500)],
    ["TC_UC1.33_19", "Lý do thôi việc 1 ký tự (min)", "N"],
    ["TC_UC1.33_20", "Lý do thôi việc 2 ký tự (min+)", "NV"],
    ["TC_UC1.33_21", "Lý do thôi việc 999 ký tự (max-)", L(999)],
    ["TC_UC1.33_22", "Lý do thôi việc 1000 ký tự (max)", L(1000)],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openDialog(page, STD.staff);
      await expect(dialog(page).getByText(WARNING), "không hiện cảnh báo thanh lý").toBeHidden();
      await fillAndConfirm(page, { ...STD, reason });
      await expectMessage(page, MSG.success);
      const s = await staff(STD.staff);
      expect([s.work_status, s.terminated_on], '"Đã thôi việc"').toEqual(["terminated", isoDate(STD.date)]);
      expect(s.termination_reason, `lưu Lý do đủ ${reason.length} ký tự`).toBe(reason);
      expect(s.unit, "gỡ khỏi Bộ môn Tin học").toBeNull();
      expect(s.contracts, 'HĐ vẫn "Hết hiệu lực"').toBe("expired");
      expect(s.account, 'tài khoản "Bị khóa"').toBe("locked");
    });
  }

  test("TC_UC1.33_23 – Nhân sự đang chờ xét, chưa có hợp đồng", async ({ page }) => {
    const d = { ...STD, staff: "CB2025104", reason: "Không nhận việc" };
    await openDialog(page, d.staff);
    await expect(dialog(page).getByText(WARNING), "không hiện cảnh báo thanh lý").toBeHidden();
    await fillAndConfirm(page, d);
    await expectMessage(page, MSG.success);
    const s = await staff(d.staff);
    expect(s.work_status, '"Đã thôi việc"').toBe("terminated");
    expect(s.unit, "gỡ khỏi Khoa Kinh tế").toBeNull();
    expect(s.contract_status, 'trạng thái hợp đồng vẫn "Chưa hợp đồng"').toBe("none");
    expect(s.account, 'tài khoản "Bị khóa"').toBe("locked");
  });

  // ------------------------------------------------------------------ RB3, RB4: thứ tự kiểm tra, Hủy
  const HEAD = { staff: "CB2025101", date: STD.date, reason: "Nghỉ hưu", liquidation: "Nghỉ hưu" as string | undefined };

  test("TC_UC1.33_24 – Giữ chức vụ nhưng Ngày thôi việc trống – lỗi ngày báo trước", async ({ page }) => {
    const before = await staff(HEAD.staff);
    await openDialog(page, HEAD.staff);
    await fillAndConfirm(page, { ...HEAD, date: "" });
    await expectMessage(page, MSG.dateEmpty);
    await expect(page.getByText(MSG.manager), "không báo thông báo bãi nhiệm chức vụ").toHaveCount(0);
    await expectUnchanged(HEAD.staff, before);
  });

  test("TC_UC1.33_25 – Giữ chức vụ, Lý do thanh lý trống – báo chức vụ trước", async ({ page }) => {
    const before = await staff(HEAD.staff);
    await openDialog(page, HEAD.staff);
    await expect(dialog(page).getByText(WARNING), "có cảnh báo thanh lý khi mở hộp thoại").toBeVisible();
    await fillAndConfirm(page, { ...HEAD, liquidation: "" });
    await expectMessage(page, MSG.manager);
    await expect(invalidField(page, 'textarea[name="contractLiquidationReason"]'), "không đánh dấu trường Lý do thanh lý").toHaveCount(0);
    await expectUnchanged(HEAD.staff, before);
    expect([before.work_status, before.contracts, before.account]).toEqual(["working", "valid", "active"]);
  });

  test("TC_UC1.33_26 – Hủy sau khi đã hiện cảnh báo thanh lý", async ({ page }) => {
    const before = await staff(HEAD.staff);
    await openDialog(page, HEAD.staff);
    await expect(dialog(page).getByText(WARNING), "có cảnh báo thanh lý khi mở hộp thoại").toBeVisible();
    await typeDate(dialog(page).locator('input[name="terminatedOn"]'), HEAD.date);
    await dialog(page).locator('textarea[name="reason"]').fill(HEAD.reason);
    await liquidationField(page).fill(HEAD.liquidation!);
    await dialog(page).getByRole("button", { name: "Hủy" }).click();
    await expect(page, "quay lại danh sách nhân sự").toHaveURL(/\/employees\/?(\?.*)?$/);
    await expectUnchanged(HEAD.staff, before);
    expect([before.work_status, before.contracts, before.account]).toEqual(["working", "valid", "active"]);
  });

  test("TC_UC1.33_28 – Nhân sự đang chờ xét – nhấn Hủy", async ({ page }) => {
    const code = "CB2025104";
    const before = await staff(code);
    await openDialog(page, code);
    await typeDate(dialog(page).locator('input[name="terminatedOn"]'), STD.date);
    await dialog(page).locator('textarea[name="reason"]').fill("Không nhận việc");
    await dialog(page).getByRole("button", { name: "Hủy" }).click();
    await expect(page, "quay lại danh sách nhân sự").toHaveURL(/\/employees\/?(\?.*)?$/);
    await expectUnchanged(code, before);
    expect([before.work_status, before.unit, before.contract_status, before.account]).toEqual(["pending", "KKT", "none", "active"]);
  });

  // ------------------------------------------------------------------ bỏ khoảng trắng hai đầu
  for (const [id, title, raw, saved] of [
    ["TC_UC1.33_30", "Lý do thôi việc 1 ký tự kèm khoảng trắng hai đầu", " N ", "N"],
    ["TC_UC1.33_31", "Lý do thôi việc 1000 ký tự kèm khoảng trắng hai đầu", ` ${L(1000)} `, L(1000)],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openDialog(page, STD.staff);
      await fillAndConfirm(page, { ...STD, reason: raw });
      await expectMessage(page, MSG.success);
      await expect(page.getByText(MSG.reasonLong), 'không báo "quá 1000 ký tự"').toHaveCount(0);
      const s = await staff(STD.staff);
      expect([s.work_status, s.terminated_on], '"Đã thôi việc"').toEqual(["terminated", isoDate(STD.date)]);
      expect(s.termination_reason, "lưu Lý do đã bỏ khoảng trắng hai đầu").toBe(saved);
      expect(s.account, 'tài khoản "Bị khóa"').toBe("locked");
    });
  }

  for (const [id, title, raw, saved] of [
    ["TC_UC1.33_32", "Lý do thanh lý 1 ký tự kèm khoảng trắng hai đầu", " T ", "T"],
    ["TC_UC1.33_33", "Lý do thanh lý 1000 ký tự kèm khoảng trắng hai đầu", ` ${T(1000)} `, T(1000)],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openDialog(page, LONG.staff);
      await fillAndConfirm(page, { ...LONG, liquidation: raw });
      await expectMessage(page, MSG.success);
      await expect(page.getByText(MSG.liquidationLong), 'không báo "quá 1000 ký tự"').toHaveCount(0);
      const s = await staff(LONG.staff);
      expect(s.work_status).toBe("terminated");
      expect(s.contracts, 'HĐ "Hết hiệu lực"').toBe("expired");
      expect(s.contract_reasons, "lưu Lý do thanh lý đã bỏ khoảng trắng hai đầu").toBe(saved);
      expect(s.account, 'tài khoản "Bị khóa"').toBe("locked");
    });
  }
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.33_01 | Không đạt | 11.1 | Không thấy thông báo "Nhân sự này đã được đánh dấu thôi việc trước đó.". Hệ thống hiển thị: (không có thông báo nào) *Ghi chú:* Nút "Đã thôi việc" bị vô hiệu hóa; câu "Nhân sự này đã được đánh dấu thôi việc trước đó." chỉ nằm trong thuộc tính title của nút bị vô hiệu hóa (không nhận rê chuột nên không hiện ra) |
| TC_UC1.33_02 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_03 | Đạt | 4.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_04 | Không đạt | 11.6 | Không thấy thông báo "Ngày thôi việc không hợp lệ". Hệ thống hiển thị: "Ngày thôi việc không được để trống"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.33_05 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_06 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_07 | Đạt | 4.4 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_08 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_09 | Không đạt | 11.9 | Không thấy thông báo phản hồi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." (toast hoặc lỗi dưới trường); hệ thống hiển thị: Lý do thanh lý hợp đồng trước hạn không được để trống (Expected: true; Received: false) |
| TC_UC1.33_10 | Không đạt | 12.2 | Không thấy thông báo phản hồi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." (toast hoặc lỗi dưới trường); hệ thống hiển thị: Lý do thanh lý hợp đồng trước hạn không được để trống (Expected: true; Received: false) |
| TC_UC1.33_11 | Đạt | 5.0 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_12 | Đạt | 4.5 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_13 | Đạt | 4.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_14 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_15 | Đạt | 4.6 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_16 | Đạt | 4.5 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_17 | Đạt | 4.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_18 | Đạt | 4.6 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_19 | Đạt | 5.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_20 | Đạt | 4.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_21 | Đạt | 4.5 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_22 | Đạt | 4.4 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_23 | Đạt | 4.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_24 | Đạt | 4.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_25 | Không đạt | 11.9 | Không thấy thông báo "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc.". Hệ thống hiển thị: "Lý do thanh lý hợp đồng trước hạn không được để trống" |
| TC_UC1.33_26 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_27 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_28 | Đạt | 4.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_29 | Đạt | 4.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_30 | Đạt | 4.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_31 | Đạt | 4.5 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_32 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_33 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |

**d) Các ca không đạt – đối chiếu mong đợi và thực tế** (5 ca)

| Mã ca | Kết quả mong đợi (bảng hộp đen) | Kết quả thực tế (hệ thống) |
| :--- | :--- | :--- |
| TC_UC1.33_01 | Báo "Nhân sự này đã được đánh dấu thôi việc trước đó."; không mở hộp thoại; dữ liệu không đổi. | Không thấy thông báo "Nhân sự này đã được đánh dấu thôi việc trước đó.". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.33_04 | Báo "Ngày thôi việc không hợp lệ"; không thay đổi dữ liệu. | Không thấy thông báo "Ngày thôi việc không hợp lệ". Hệ thống hiển thị: "Ngày thôi việc không được để trống"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.33_09 | Khi mở hộp thoại hiện cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." và trường Lý do thanh lý; khi xác nhận hiện lại cảnh báo, đánh dấu trường; HĐ vẫn "Còn hiệu lực", vẫn "Đang công tác". | Không thấy thông báo phản hồi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." (toast hoặc lỗi dưới trường); hệ thống hiển thị: Lý do thanh lý hợp đồng trước hạn không được để trống (Expected: true; Received: false) |
| TC_UC1.33_10 | Như TC_UC1.33_09: hiện lại cảnh báo thanh lý, đánh dấu trường; không thay đổi dữ liệu. | Không thấy thông báo phản hồi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." (toast hoặc lỗi dưới trường); hệ thống hiển thị: Lý do thanh lý hợp đồng trước hạn không được để trống (Expected: true; Received: false) |
| TC_UC1.33_25 | Có cảnh báo thanh lý khi mở hộp thoại; khi xác nhận báo "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." (chức vụ kiểm tra trước X5), không đánh dấu trường Lý do thanh lý; vẫn "Đang công tác", HĐ "Còn hiệu lực", tài khoản "Hoạt động". | Không thấy thông báo "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc.". Hệ thống hiển thị: "Lý do thanh lý hợp đồng trước hạn không được để trống" |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✘  273 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_01 – Nhân sự đã thôi việc (11.1s)
  ✓  274 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_02 – Hủy trong hộp thoại (4.8s)
  ✓  275 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_03 – Ngày thôi việc để trống (4.3s)
  ✘  276 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_04 – Ngày thôi việc không có thật (11.6s)
  ✓  277 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_05 – Lý do thôi việc để trống (min-) (4.8s)
  ✓  278 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_06 – Lý do thôi việc chỉ gồm khoảng trắng (4.8s)
  ✓  279 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_07 – Lý do thôi việc 1001 ký tự (max+) (4.4s)
  ✓  280 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_08 – Nhân sự đang giữ chức vụ Trưởng khoa (4.8s)
  ✓  281 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_27 – Nhân sự đang chờ xét, Lý do thôi việc trống (4.7s)
  ✓  282 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_29 – Ngày thôi việc sai định dạng (4.3s)
  ✘  283 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_09 – HĐ còn hiệu lực, Lý do thanh lý để trống (min-) (11.9s)
  ✘  284 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_10 – HĐ còn hiệu lực, Lý do thanh lý chỉ gồm khoảng trắng (12.2s)
  ✓  285 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_11 – HĐ còn hiệu lực, Lý do thanh lý 1001 ký tự (max+) (5.0s)
  ✓  286 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_12 – HĐ còn hiệu lực – thanh lý thành công, giá trị danh nghĩa (4.5s)
  ✓  287 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_13 – Lý do thanh lý 1 ký tự (min) (4.5s)
  ✓  288 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_14 – Lý do thanh lý 2 ký tự (min+) (4.7s)
  ✓  289 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_15 – Lý do thanh lý 999 ký tự (max-) (4.6s)
  ✓  290 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_16 – Lý do thanh lý 1000 ký tự (max) (4.5s)
  ✓  291 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_17 – HĐ "Chờ gia hạn" (4.5s)
  ✓  292 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_18 – HĐ đã hết hiệu lực – giá trị danh nghĩa (4.6s)
  ✓  293 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_19 – Lý do thôi việc 1 ký tự (min) (5.0s)
  ✓  294 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_20 – Lý do thôi việc 2 ký tự (min+) (4.6s)
  ✓  295 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_21 – Lý do thôi việc 999 ký tự (max-) (4.5s)
  ✓  296 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_22 – Lý do thôi việc 1000 ký tự (max) (4.4s)
  ✓  297 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_23 – Nhân sự đang chờ xét, chưa có hợp đồng (4.6s)
  ✓  298 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_24 – Giữ chức vụ nhưng Ngày thôi việc trống – lỗi ngày báo trước (4.3s)
  ✘  299 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_25 – Giữ chức vụ, Lý do thanh lý trống – báo chức vụ trước (11.9s)
  ✓  300 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_26 – Hủy sau khi đã hiện cảnh báo thanh lý (4.8s)
  ✓  301 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_28 – Nhân sự đang chờ xét – nhấn Hủy (4.9s)
  ✓  302 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_30 – Lý do thôi việc 1 ký tự kèm khoảng trắng hai đầu (4.6s)
  ✓  303 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_31 – Lý do thôi việc 1000 ký tự kèm khoảng trắng hai đầu (4.5s)
  ✓  304 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_32 – Lý do thanh lý 1 ký tự kèm khoảng trắng hai đầu (4.7s)
  ✓  305 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_33 – Lý do thanh lý 1000 ký tự kèm khoảng trắng hai đầu (4.7s)
```

**Nhận xét – lỗi phát hiện**

- **TC_UC1.33_01:** nút chuyển thành "Đã thôi việc" và bị vô hiệu hóa (không mở được hộp thoại – đúng), nhưng câu "Nhân sự này đã được đánh dấu thôi việc trước đó." chỉ nằm trong thuộc tính `title` của nút bị vô hiệu hóa nên không hiện ra cho người dùng.
- **TC_UC1.33_08:** bảng ca không ghi Lý do thanh lý, nhưng CB2025101 đang có HĐ còn hiệu lực nên hộp thoại bắt buộc trường này; kịch bản điền một Lý do thanh lý hợp lệ để kiểm tra đúng biến của ca (chức vụ quản lý).
- **TC_UC1.33_04:** ngày không có thật bị trình duyệt chặn (thông báo tiếng Anh).
- **TC_UC1.33_09, 10:** khi mở hộp thoại có hiện cảnh báo thanh lý và trường Lý do thanh lý; khi nhấn "Xác nhận" với Lý do thanh lý trống / chỉ khoảng trắng, hệ thống đánh dấu trường và báo "Lý do thanh lý hợp đồng trước hạn không được để trống" nhưng **không hiện lại** câu cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực…" như đặc tả; dữ liệu không đổi.
- Các ca còn lại đạt: kiểm tra Lý do (trống, khoảng trắng, quá 1000 ký tự), chức vụ quản lý, Lý do thanh lý quá 1000 ký tự, lưu đủ 1000 ký tự, gỡ khỏi đơn vị, HĐ "Hết hiệu lực", khóa tài khoản.
- **Ca bổ sung (TC_UC1.33_24–33):** đạt 9/10 – lỗi ngày được báo trước lỗi chức vụ; Hủy giữ nguyên dữ liệu; Lý do / Lý do thanh lý có khoảng trắng hai đầu được cắt và lưu đủ 1 / 1000 ký tự. TC_25 không đạt: khi Lý do thanh lý trống, hệ thống báo lỗi Lý do thanh lý trước, không kiểm tra chức vụ trước như RB4.
