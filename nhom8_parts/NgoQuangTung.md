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

*Quy ước:* `db.xxx()` là hàm truy vấn CSDL, mỗi lời gọi là 1 câu lệnh (không ghép thân hàm được gọi vào đồ thị); trong CFG, các câu lệnh tuần tự liền nhau được gộp thành một đỉnh và mọi `throw` / `return` nối về đỉnh `end`, số đỉnh N tính cả `start` và `end`. Trong DFG, mỗi câu lệnh là một đỉnh riêng (không gộp), đỉnh `1` là `def` của các tham số đầu vào, đỉnh `if` là đỉnh `Null` (`def = {}`, `c-use = {}`), các đỉnh `throw` / `return` là đỉnh kết thúc, và các biến đối tượng (`data`, `emp`, `unit`) được xem như một biến đơn (tương tự tham số mảng trong lý thuyết).

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `searchEmployees(keyword, orgUnitId)` – tìm hồ sơ theo họ tên hoặc mã cán bộ trong một đơn vị. Điểm cuối API tham chiếu: `GET /api/employees`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function searchEmployees(keyword, orgUnitId) {
  if (!keyword)                                                    // 1
    throw new Error("Vui lòng nhập từ khóa tìm kiếm");             // 2
  const employees = await db.findEmployees(orgUnitId);             // 3
  const result = [];                                               // 4
  for (const emp of employees) {                                   // 5
    if (emp.fullName.includes(keyword) || emp.staffCode === keyword) // 6
      result.push(emp);                                            // 7
  }
  return { total: result.length, items: result };                  // 8
}
```

*Tiền đề của hàm `searchEmployees`:* thiết lập dữ liệu trả về của `db.findEmployees` như sau: Khoa CNTT có CB2025101 "Nguyễn Văn An", CB2025102 "Trần Minh Đức" (`db.findEmployees` trả về theo thứ tự này); Khoa Kinh tế có CB2025103 "Lê Văn Cường", CB2025104 "Phạm Thị Dung", CB2025105 "Nguyễn Thị Hoa"; Khoa Môi trường chưa có hồ sơ nào.

*Đối chiếu mã nguồn với đặc tả (`RB1–RB4` và `X1–X3`):*
- `RB1` *(câu 1–2 – kiểm tra rỗng `X1(1)`)*: kiểm tra `!keyword` trước khi truy vấn CSDL; nếu rỗng thì `throw` `"Vui lòng nhập từ khóa tìm kiếm"` và dừng *(lưu ý: hàm rút gọn chưa `trim()` chuỗi chỉ gồm khoảng trắng)*.
- `RB2` *(câu 3–7 – lọc theo đơn vị `X2` và so khớp `X1(2)`)*: gọi `db.findEmployees(orgUnitId)` để lấy danh sách hồ sơ thuộc đơn vị được chọn (`3`), rồi lặp từng hồ sơ (`5–7`) giữ lại hồ sơ có `fullName.includes(keyword)` hoặc `staffCode === keyword` *(mã rút gọn đang dùng `includes` phân biệt hoa/thường thay vì không phân biệt hoa/thường như đặc tả)*.
- `RB3`, `RB4` & `X3` *(hiển thị kết quả, phân trang và phân quyền)*: câu `8` trả về `{ total, items }`; thông báo `"Không tìm thấy hồ sơ phù hợp."` khi `total = 0`, phân trang từ trang 1 (`RB4`) và phân quyền vai trò Phòng TCCB/TCKT (`X3`) được xử lý ở tầng giao diện / định tuyến trước khi gọi hàm.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: không nhập từ khóa"| n2[2]
    n1 -->|"S: có từ khóa"| n34["3,4"]
    n34 --> n5{5}
    n5 -->|"Đ: còn hồ sơ"| n6{6}
    n5 -->|"S: hết hồ sơ"| n8[8]
    n6 -->|"Đ: khớp tên hoặc mã"| n7[7]
    n6 -->|"S: không khớp"| n5
    n7 --> n5
    n2 --> E(((end)))
    n8 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* lệnh `throw` (câu 2) và lệnh `return` (câu 8) nằm trên hai nhánh khác nhau của câu 1 nên cần 2 đường. WB_UC1.29_01 cho 1 Sai (có từ khóa) và chọn Khoa CNTT (2 hồ sơ): CB2025101 khớp "Nguyễn" nên 6 Đúng, phủ câu 7; CB2025102 không khớp. WB_UC1.29_02 cho 1 Đúng (từ khóa rỗng). Đầu ra mong đợi là giá trị `return` / thông báo `throw` ở cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.29_01 | start → 1 → 3 → 4 → 5 → 6 → 7 → 5 → 6 → 5 → 8 → end | `keyword` = "Nguyễn", `orgUnitId` = Khoa CNTT (CB2025101, CB2025102) | `{ total: 1, items: [CB2025101] }` | Đúng như mong đợi |
| WB_UC1.29_02 | start → 1 → 2 → end | `keyword` = "", `orgUnitId` = Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi |

**Độ bao phủ C1 = 8/8 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.29_01, WB_UC1.29_02}** (2 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* WB_UC1.29_01 đã cho câu 5 và câu 6 nhận cả Đúng lẫn Sai (vòng lặp chạy 2 lần, một hồ sơ khớp, một hồ sơ không khớp), WB_UC1.29_02 cho câu 1 Đúng. Để đủ V(G) = 4 đường cơ sở, thêm WB_UC1.29_03 (đơn vị không có hồ sơ – câu 5 Sai ngay lần đầu) và WB_UC1.29_04 (không hồ sơ nào khớp – câu 7 không chạy).

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 1 | `!keyword` | WB_UC1.29_02 | WB_UC1.29_01, 03, 04 |
| 5 | còn hồ sơ trong `employees` | WB_UC1.29_01, 04 | WB_UC1.29_01, 03, 04 |
| 6 | `emp.fullName.includes(keyword) \|\| emp.staffCode === keyword` | WB_UC1.29_01 | WB_UC1.29_01, 04 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.29_01 | start → 1 → 3 → 4 → 5 → 6 → 7 → 5 → 6 → 5 → 8 → end | `keyword` = "Nguyễn", `orgUnitId` = Khoa CNTT | `{ total: 1, items: [CB2025101] }` | Đúng như mong đợi |
| WB_UC1.29_02 | start → 1 → 2 → end | `keyword` = "", `orgUnitId` = Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi |
| WB_UC1.29_03 | start → 1 → 3 → 4 → 5 → 8 → end | `keyword` = "Nguyễn", `orgUnitId` = Khoa Môi trường (0 hồ sơ) | `{ total: 0, items: [] }` (giao diện báo "Không tìm thấy hồ sơ phù hợp.") | Đúng như mong đợi |
| WB_UC1.29_04 | start → 1 → 3 → 4 → 5 → 6 → 5 → 6 → 5 → 8 → end | `keyword` = "Trịnh Xuân Quang", `orgUnitId` = Khoa CNTT | `{ total: 0, items: [] }` (cả hai hồ sơ không khớp tên, không khớp mã) | Đúng như mong đợi |

**Độ bao phủ C2 = 6/6 nhánh = 100%** (4 ca ứng với 4 đường cơ sở).

*Kết luận C2:* bộ ca **{WB_UC1.29_01, WB_UC1.29_02, WB_UC1.29_03, WB_UC1.29_04}** (4 ca) đạt C2 = 100% và phủ đủ 4 đường cơ sở (riêng {WB_UC1.29_01, WB_UC1.29_02} đã đủ 6/6 nhánh).

*Độ phức tạp cyclomatic* (trên đồ thị mục b): N = 9 đỉnh (start, 1, 2, "3,4", 5, 6, 7, 8, end), E = 11 cạnh → **V(G) = E − N + 2 = 11 − 9 + 2 = 4**; đối chiếu: 3 điểm quyết định (1, 5, 6) + 1 = 4.

*Các đường cơ sở* (mỗi đường có ít nhất một cạnh mới so với các đường trước):

| Đường cơ sở | Đường đi | Cạnh mới | Ca |
|---|---|---|---|
| B1 | start → 1 → 2 → end | start→1, 1→2, 2→end | WB_UC1.29_02 |
| B2 | start → 1 → 3 → 4 → 5 → 8 → end | 1→"3,4", "3,4"→5, 5→8, 8→end | WB_UC1.29_03 |
| B3 | start → 1 → 3 → 4 → 5 → 6 → 5 → 6 → 5 → 8 → end | 5→6, 6→5 | WB_UC1.29_04 |
| B4 | start → 1 → 3 → 4 → 5 → 6 → 7 → 5 → 6 → 5 → 8 → end | 6→7, 7→5 | WB_UC1.29_01 |

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 6 tách thành **6a** `emp.fullName.includes(keyword)` và **6b** `emp.staffCode === keyword`; với `||`, 6a Đúng thì sang câu 7 luôn, không xét 6b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|Đ| n2[2]
    n1 -->|S| n34["3,4"]
    n34 --> n5{5}
    n5 -->|Đ| n6a{"6a: tên chứa từ khóa"}
    n5 -->|S| n8[8]
    n6a -->|Đ| n7[7]
    n6a -->|S| n6b{"6b: mã = từ khóa"}
    n6b -->|Đ| n7
    n6b -->|S| n5
    n7 --> n5
    n2 --> E(((end)))
    n8 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* với `||`, 6b chỉ được xét khi 6a Sai. WB_UC1.29_01 cho 6a Đúng (CB2025101) và 6a Sai, 6b Sai (CB2025102); cần thêm WB_UC1.29_05 tìm theo đúng mã cán bộ (tên không chứa từ khóa) để 6b Đúng.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 1 | `!keyword` | WB_UC1.29_02 | WB_UC1.29_01, 05 |
| 5 | còn hồ sơ trong `employees` | WB_UC1.29_01, 05 | WB_UC1.29_01, 05 |
| 6a | `emp.fullName.includes(keyword)` | WB_UC1.29_01 | WB_UC1.29_01, 05 |
| 6b | `emp.staffCode === keyword` | WB_UC1.29_05 | WB_UC1.29_01, 05 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.29_01 | start → 1 → 3 → 4 → 5 → 6a → 7 → 5 → 6a → 6b → 5 → 8 → end | `keyword` = "Nguyễn", `orgUnitId` = Khoa CNTT | `{ total: 1, items: [CB2025101] }` | Đúng như mong đợi |
| WB_UC1.29_02 | start → 1 → 2 → end | `keyword` = "", `orgUnitId` = Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi |
| WB_UC1.29_05 | start → 1 → 3 → 4 → 5 → 6a → 6b → 5 → 6a → 6b → 7 → 5 → 8 → end | `keyword` = "CB2025102" (mã của Trần Minh Đức), `orgUnitId` = Khoa CNTT | `{ total: 1, items: [CB2025102] }` (khớp theo mã cán bộ) | Đúng như mong đợi |

**Độ bao phủ C3 = 8/8 giá trị điều kiện con = 100%** (1, 5, 6a, 6b đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.29_01, WB_UC1.29_02, WB_UC1.29_05}** (3 ca) đạt C3 = 100%.

**g) Kiểm thử vòng lặp (`for` ở câu 5)**

Số lần lặp = số hồ sơ của đơn vị `orgUnitId`. Giả thiết một bộ môn có tối đa **n = 5** nhân sự, k = 3. CSDL mẫu không có đơn vị đủ 0…6 hồ sơ họ Nguyễn nên các ca vòng lặp dùng đơn vị giả lập (dữ liệu bổ sung từ hộp trắng). Mọi ca dùng `keyword` = "Nguyễn" và mọi hồ sơ trong đơn vị đều mang họ Nguyễn (câu 6 luôn Đúng); ký hiệu `(6, 7, 5)×m` là thân vòng lặp chạy m lần.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| tcl0 | 1, 3, 4, 5, 8 | Đơn vị có 0 hồ sơ | `{ total: 0, items: [] }` | Đúng như mong đợi |
| tcl1 | 1, 3, 4, 5, 6, 7, 5, 8 | Đơn vị có 1 hồ sơ | `total = 1` | Đúng như mong đợi |
| tcl2 | 1, 3, 4, 5, (6, 7, 5)×2, 8 | Đơn vị có 2 hồ sơ | `total = 2` | Đúng như mong đợi |
| tclk (k = 3) | 1, 3, 4, 5, (6, 7, 5)×3, 8 | Đơn vị có 3 hồ sơ | `total = 3` | Đúng như mong đợi |
| tcl(n−1) | 1, 3, 4, 5, (6, 7, 5)×4, 8 | Đơn vị có 4 hồ sơ | `total = 4` | Đúng như mong đợi |
| tcln | 1, 3, 4, 5, (6, 7, 5)×5, 8 | Đơn vị có 5 hồ sơ | `total = 5` | Đúng như mong đợi |
| tcl(n+1) | 1, 3, 4, 5, (6, 7, 5)×6, 8 | Đơn vị có 6 hồ sơ | `total = 6` (mã không giới hạn số hồ sơ) | Đúng như mong đợi |

*Kết luận vòng lặp:* bộ 7 ca **{tcl0, tcl1, tcl2, tclk, tcl(n−1), tcln, tcl(n+1)}** cho vòng lặp câu 5 chạy 0, 1, 2, 3, 4, 5, 6 lần, đều cho `total` đúng bằng số hồ sơ khớp.

**h) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `keyword`, `orgUnitId`; đỉnh `if` và đỉnh điều kiện của vòng lặp là đỉnh `Null` (không def, không c-use), biến trong điều kiện ghi ở p-use của cạnh ra. Câu 5 `for (const emp of employees)` làm hai việc nên tách thành hai đỉnh: đỉnh 6 kiểm tra "còn phần tử trong `employees`" (Null) và đỉnh 7 gán phần tử kế tiếp cho `emp` (def `emp`, c-use `employees`). `result.push(emp)` vừa dùng vừa thay đổi `result` nên ghi `result` ở cả def và c-use. Đỉnh kết thúc là 3 (`throw`) và 10 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `keyword`, `orgUnitId` – def tham số |
| 2 | `if (!keyword)` (câu 1) |
| 3 | `throw new Error("Vui lòng nhập từ khóa tìm kiếm")` (câu 2) |
| 4 | `const employees = await db.findEmployees(orgUnitId)` (câu 3) |
| 5 | `const result = []` (câu 4) |
| 6 | `for (… of employees)` – còn phần tử? (câu 5) |
| 7 | `emp` = phần tử kế tiếp của `employees` (câu 5) |
| 8 | `if (emp.fullName.includes(keyword) \|\| emp.staffCode === keyword)` (câu 6) |
| 9 | `result.push(emp)` (câu 7) |
| 10 | `return { total: result.length, items: result }` (câu 8) |

```mermaid
flowchart TD
    n1["1: keyword, orgUnitId"] --> n2{"2: Null"}
    n2 -->|"!keyword"| n3(["3: throw"])
    n2 -->|"~(!keyword)"| n4["4: employees = findEmployees(orgUnitId)"]
    n4 --> n5["5: result = []"]
    n5 --> n6{"6: Null"}
    n6 -->|"còn phần tử trong employees"| n7["7: emp = phần tử kế tiếp"]
    n6 -->|"~(còn phần tử)"| n10(["10: return {total, items}"])
    n7 --> n8{"8: Null"}
    n8 -->|"tên chứa keyword OR mã = keyword"| n9["9: result.push(emp)"]
    n8 -->|"~(tên chứa keyword OR mã = keyword)"| n6
    n9 --> n6
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {keyword, orgUnitId} | {} |
| 2 | {} | {} |
| 3 | {} | {} |
| 4 | {employees} | {orgUnitId} |
| 5 | {result} | {} |
| 6 | {} | {} |
| 7 | {emp} | {employees} |
| 8 | {} | {} |
| 9 | {result} | {result, emp} |
| 10 | {} | {result} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `4→5`, `5→6`, `7→8`, `9→6` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (2, 3) | `!keyword` | {keyword} |
| (2, 4) | `~(!keyword)` | {keyword} |
| (6, 7) | còn phần tử trong `employees` | {employees} |
| (6, 10) | `~`(còn phần tử trong `employees`) | {employees} |
| (8, 9) | `emp.fullName.includes(keyword) \|\| emp.staffCode === keyword` | {emp, keyword} |
| (8, 6) | `~(emp.fullName.includes(keyword) \|\| emp.staffCode === keyword)` | {emp, keyword} |

*Các biến:* hàm có **5 biến** – `keyword`, `orgUnitId` (tham số), `employees`, `result`, `emp` (biến cục bộ). `result` có hai global def (đỉnh 5 và đỉnh 9).

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | keyword | 1 | p-use cạnh (2, 3) | 1-2-3 |
| 2 | keyword | 1 | p-use cạnh (2, 4) | 1-2-4 |
| 3 | keyword | 1 | p-use cạnh (8, 9) | 1-2-4-5-6-7-8-9 |
| 4 | keyword | 1 | p-use cạnh (8, 6) | 1-2-4-5-6-7-8-6 |
| 5 | orgUnitId | 1 | c-use đỉnh 4 | 1-2-4 |
| 6 | employees | 4 | c-use đỉnh 7 | 4-5-6-7 |
| 7 | employees | 4 | p-use cạnh (6, 7) | 4-5-6-7 |
| 8 | employees | 4 | p-use cạnh (6, 10) | 4-5-6-10 |
| 9 | result | 5 | c-use đỉnh 9 | 5-6-7-8-9 |
| 10 | result | 5 | c-use đỉnh 10 | 5-6-10 |
| 11 | result | 9 | c-use đỉnh 9 | 9-6-7-8-9 |
| 12 | result | 9 | c-use đỉnh 10 | 9-6-10 |
| 13 | emp | 7 | c-use đỉnh 9 | 7-8-9 |
| 14 | emp | 7 | p-use cạnh (8, 9) | 7-8-9 |
| 15 | emp | 7 | p-use cạnh (8, 6) | 7-8-6 |

Du-path tới c-use là simple path (dòng 11: đỉnh đầu và đỉnh cuối cùng là 9, được phép); du-path tới p-use có phần trước cạnh là loop-free path (dòng 4: 1-2-4-5-6-7-8 rồi cạnh (8, 6)). Đường đi qua thân vòng lặp hai lần (ví dụ 4-5-6-7-8-6-7) lặp lại đỉnh 6, 7 nên không phải du-path. Mọi du-path trong bảng là **def-clear**: `keyword`, `orgUnitId`, `employees` chỉ được gán ở đỉnh 1, 4; `emp` được gán lại ở đỉnh 7 mỗi vòng nhưng du-path của `emp` không đi qua đỉnh 7 lần thứ hai; `result` gán ở 5 và 9, du-path từ đỉnh 5 dừng ngay tại đỉnh 9 đầu tiên. *Bất thường dòng dữ liệu:* không có – `result` bị gán ở 5 rồi gán ở 9 nhưng đỉnh 9 dùng `result` trước khi gán (trạng thái D → R → D, hợp lệ); mọi biến đều được gán trước khi dùng và được dùng sau khi gán.

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc; dữ liệu theo CSDL mẫu):

- **P1** = 1-2-3 (từ khóa rỗng)
- **P2** = 1-2-4-5-6-10 (đơn vị không có hồ sơ – 0 lần lặp)
- **P3** = 1-2-4-5-6-7-8-9-6-7-8-6-10 (Khoa CNTT, "Nguyễn": hồ sơ thứ nhất khớp, hồ sơ thứ hai không khớp)
- **P4** = 1-2-4-5-6-7-8-6-7-8-9-6-7-8-9-6-10 (Khoa Kinh tế, "Thị": hồ sơ thứ nhất không khớp, hai hồ sơ sau khớp liên tiếp)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `keyword` | {P1}: P1 chứa 1-2-3 (def tại 1 → p-use cạnh (2, 3)) | không áp dụng – `keyword` chỉ có p-use | {P1, P3}: (2, 3) chỉ ở P1; P3 có đường def-clear từ đỉnh 1 tới cả (2, 4), (8, 9) và (8, 6) | {P1, P3, P4}: du-path 1-2-4-5-6-7-8-6 (hồ sơ **đầu tiên** không khớp) chỉ có ở P4 |
| `orgUnitId` | {P2}: `P2` đi qua `1-2-4` (`def` tại `1` → `c-use` tại đỉnh `4`). | {P2}: `P2` (cũng như `P3`, `P4`) phủ `c-use` duy nhất của `orgUnitId` tại đỉnh `4`. | không áp dụng – không có `p-use` | {P2}: chỉ có 1 `du-path` duy nhất `1-2-4`. |
| `employees` | {P3}: `P3` chứa `4-5-6-7` (`def` tại `4` → `c-use` tại `7`). | {P3}: `c-use` duy nhất ở đỉnh `7` nằm trên `P3`. | {P2, P3}: `(6, 10)` ngay lần đầu chỉ ở `P2`; `(6, 7)` ở `P3`. | {P2, P3}: phủ đủ `4-5-6-7` và `4-5-6-10`. |
| `result` | {P3}: `P3` chứa `5-6-7-8-9` (`def` `5`) và đường def-clear `9-6-7-8-6-10` (`def` `9`). | {P2, P4}: `5-6-10` chỉ ở `P2`; `P4` chứa `5-6-7-8-9`, `9-6-7-8-9` và `9-6-10`. | không áp dụng – không có `p-use` | {P2, P3, P4}: `5-6-7-8-9` ở `P3`; `5-6-10` ở `P2`; `9-6-7-8-9` và `9-6-10` ở `P4`. |
| `emp` | {P3}: `P3` chứa `7-8-9` (`def` tại `7` → `c-use` tại `9`). | {P3}: `c-use` duy nhất tại đỉnh `9` nằm trên `P3`. | {P3}: `(8, 9)` với hồ sơ thứ nhất, `(8, 6)` với hồ sơ thứ hai, mỗi lần `emp` vừa được gán ở đỉnh `7`. | {P3}: `P3` chứa cả `7-8-9` và `7-8-6`. |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường* (`khớp(e)` viết tắt cho `e.fullName.includes(keyword) || e.staffCode === keyword`):

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `!keyword` | `keyword` = "" |
| P2 | `~(!keyword)` ∧ `employees` = [] | `keyword` = "Nguyễn", `orgUnitId` = Khoa Môi trường (0 hồ sơ) |
| P3 | `~(!keyword)` ∧ `employees` = [e₁, e₂] ∧ `khớp(e₁)` ∧ `~khớp(e₂)` | `keyword` = "Nguyễn", `orgUnitId` = Khoa CNTT ([CB2025101 "Nguyễn Văn An", CB2025102 "Trần Minh Đức"]) |
| P4 | `~(!keyword)` ∧ `employees` = [e₁, e₂, e₃] ∧ `~khớp(e₁)` ∧ `khớp(e₂)` ∧ `khớp(e₃)` | `keyword` = "Thị", `orgUnitId` = Khoa Kinh tế ([CB2025103 "Lê Văn Cường", CB2025104 "Phạm Thị Dung", CB2025105 "Nguyễn Thị Hoa"]) |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.29_01 | P1 | `keyword` = "", `orgUnitId` = Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi | All-defs, p-use (2, 3) của `keyword` |
| DF_UC1.29_02 | P2 | `keyword` = "Nguyễn", `orgUnitId` = Khoa Môi trường | `{ total: 0, items: [] }` | Đúng như mong đợi | All-defs, All-c-uses của `orgUnitId`; p-use (6, 10) của `employees`; du-path 5-6-10 của `result` |
| DF_UC1.29_03 | P3 | `keyword` = "Nguyễn", `orgUnitId` = Khoa CNTT | `{ total: 1, items: [CB2025101] }` | Đúng như mong đợi | All-defs của `employees`, `result`, `emp`; All-p-uses của `keyword`, `emp`; du-path 5-6-7-8-9 của `result` |
| DF_UC1.29_04 | P4 | `keyword` = "Thị", `orgUnitId` = Khoa Kinh tế | `{ total: 2, items: [CB2025104, CB2025105] }` | Đúng như mong đợi | du-path 1-2-4-5-6-7-8-6 của `keyword`; du-path 9-6-7-8-9, 9-6-10 của `result` |

*Kết luận dòng dữ liệu:* bộ 4 ca **{DF_UC1.29_01 … DF_UC1.29_04}** (DF_01, 02, 03 trùng WB_UC1.29_02, 03, 01; DF_04 là ca mới) đạt **All-du-paths** cho cả 5 biến `keyword`, `orgUnitId`, `employees`, `result`, `emp`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs. Bộ ca C2 {WB_UC1.29_01 … 04} chưa đạt All-du-paths: thiếu du-path 9-6-7-8-9, 9-6-10 (hai hồ sơ khớp liên tiếp, hồ sơ cuối khớp) và 1-2-4-5-6-7-8-6 – đây là chỗ kiểm thử dòng dữ liệu đòi hỏi mạnh hơn bao phủ nhánh.

*Ghi chú đối chiếu đặc tả:* hàm `searchEmployees` rút gọn chưa chuẩn hóa khoảng trắng ở câu 1 (`trim()` trước khi kiểm tra rỗng) và so khớp Họ tên đang phân biệt chữ hoa/thường ở câu 6; các điều kiện này được kiểm tra từ đặc tả trong phần kiểm thử đơn vị (`UT_UC1.29_06`, `UT_UC1.29_07`, phát hiện `BUG_UC1.29_01`, `BUG_UC1.29_02`).

---

#### Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* `searchEmployees()` (UC 1.29), `createEmployee()` (UC 1.31), `terminateEmployee()` (UC 1.33). Lớp truy cập CSDL được thay bằng stub.

*Phần dùng chung của tệp kiểm thử:*

```ts
import { beforeEach, describe, expect, test, vi } from "vitest";
import { db } from "../src/employees/db";
import { createEmployee, searchEmployees, terminateEmployee } from "../src/employees/employees.service";

// Stub cho lớp DataAccess: mọi hàm db.xxx() thành vi.fn(), mỗi ca tự quy định giá trị trả về.
vi.mock("../src/employees/db");

// Hồ sơ mẫu lấy từ "CSDL mẫu" của bảng ca kiểm thử hộp đen UC 1.29 / UC 1.33.
// contractStatus: valid = Còn hiệu lực, renewal = Chờ gia hạn, expired = Hết hiệu lực, none = Chưa hợp đồng.
const AN = { id: "e-101", fullName: "Nguyễn Văn An", staffCode: "CB2025101", orgUnitId: "u-cntt", workStatus: "working", contractStatus: "valid", isManager: true };
const DUC = { id: "e-102", fullName: "Trần Minh Đức", staffCode: "CB2025102", orgUnitId: "u-cntt", workStatus: "working", contractStatus: "renewal", isManager: false };
const CUONG = { id: "e-103", fullName: "Lê Văn Cường", staffCode: "CB2025103", orgUnitId: "u-kt", workStatus: "working", contractStatus: "valid", isManager: false };
const DUNG = { id: "e-104", fullName: "Phạm Thị Dung", staffCode: "CB2025104", orgUnitId: "u-kt", workStatus: "pending", contractStatus: "none", isManager: false };
const HOA = { id: "e-105", fullName: "Nguyễn Thị Hoa", staffCode: "CB2025105", orgUnitId: "u-kt", workStatus: "terminated", contractStatus: "expired", isManager: false };
const LONG = { id: "e-107", fullName: "Lê Hoàng Long", staffCode: "CB2025107", orgUnitId: "u-bmth", workStatus: "working", contractStatus: "valid", isManager: false };
const MAI = { id: "e-108", fullName: "Vũ Thị Mai", staffCode: "CB2025108", orgUnitId: "u-bmth", workStatus: "working", contractStatus: "expired", isManager: false };
const TAT_CA = [AN, DUC, CUONG, DUNG, HOA, LONG, MAI];

// Dữ liệu chuẩn của bảng ca kiểm thử hộp đen UC 1.31.
const HS_GOC = { fullName: "Lê Hoàng Long", dob: "1985-05-15", gender: "NAM", email: "long.lh@tlu.edu.vn", phone: "0987650001" };
const CCCD_CHUAN = "001085012399";
const CCCD_DA_CO = "034088034567"; // CCCD của CB2025103 Lê Văn Cường

// Bộ lọc đơn vị: không truyền orgUnitId = "Tất cả đơn vị"; u-mt (Khoa Môi trường) chưa có hồ sơ.
function givenUnitEmployees() {
  vi.mocked(db.findEmployees).mockImplementation(async (unitId) => (unitId ? TAT_CA.filter((e) => e.orgUnitId === unitId) : TAT_CA));
}

// n hồ sơ, tất cả mang họ Nguyễn (dùng cho kiểm thử vòng lặp).
function nguyenEmployees(n) {
  return Array.from({ length: n }, (_, i) => ({ id: `e-${i}`, fullName: `Nguyễn Văn ${i + 1}`, staffCode: `CB20260${10 + i}` }));
}

function givenEmployeeData({ cccdDaCo = [], maTiepTheo = "CB2026015" } = {}) {
  vi.mocked(db.findByNationalId).mockImplementation(async (id) => (cccdDaCo.includes(id) ? { nationalId: id } : undefined));
  vi.mocked(db.findOrgUnit).mockImplementation(async (id) => (id === "u-cntt" ? { id, unitName: "Khoa CNTT" } : undefined));
  vi.mocked(db.nextStaffCode).mockResolvedValue(maTiepTheo);
  vi.mocked(db.insertEmployee).mockImplementation(async (data) => ({ id: "e-new", ...data }));
}

function givenEmployees(...emps) {
  vi.mocked(db.findEmployee).mockImplementation(async (id) => emps.find((e) => e.id === id));
}

beforeEach(() => {
  vi.resetAllMocks();
});
```

- `AN`, `DUC`, `CUONG`, `DUNG`, `HOA`, `LONG`, `MAI` là 7 hồ sơ của **CSDL mẫu trong bảng ca kiểm thử hộp đen** UC 1.29 / UC 1.33 (mã cán bộ, họ tên, đơn vị, trạng thái làm việc, trạng thái hợp đồng, chức vụ giữ đúng như bảng). `TAT_CA` là danh sách cả 7 hồ sơ.
- `givenUnitEmployees()` dựng stub `db.findEmployees` theo bộ lọc đơn vị X2 của UC 1.29: không truyền `orgUnitId` ("Tất cả đơn vị") thì trả về cả 7 hồ sơ, truyền mã đơn vị thì chỉ trả về hồ sơ của đơn vị đó (`u-mt` – Khoa Môi trường – không có ai).
- `nguyenEmployees(n)` tạo `n` hồ sơ đều mang họ Nguyễn, dùng cho kiểm thử vòng lặp (bổ sung từ hộp trắng).
- `HS_GOC`, `CCCD_CHUAN` là "dữ liệu chuẩn" của bảng ca kiểm thử hộp đen UC 1.31; `CCCD_DA_CO` là CCCD của CB2025103 đã có trong CSDL. `givenEmployeeData(...)` dựng stub cho UC 1.31: danh sách CCCD đã có, đơn vị tồn tại (chỉ Khoa CNTT), mã cán bộ sinh tiếp theo (mặc định `CB2026015` như bảng ca hộp đen).
- `givenEmployees(...)` dựng stub `db.findEmployee` cho UC 1.33: chỉ tìm thấy các nhân sự được truyền vào.

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `searchEmployees(keyword, orgUnitId)`; mã kiểm thử nằm trong khối `describe("searchEmployees …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function searchEmployees(keyword, orgUnitId) {
  if (!keyword)                                                    // 1
    throw new Error("Vui lòng nhập từ khóa tìm kiếm");             // 2
  const employees = await db.findEmployees(orgUnitId);             // 3
  const result = [];                                               // 4
  for (const emp of employees) {                                   // 5
    if (emp.fullName.includes(keyword) || emp.staffCode === keyword) // 6
      result.push(emp);                                            // 7
  }
  return { total: result.length, items: result };                  // 8
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `keyword`, `orgUnitId` và **giá trị do CSDL trả về** ở câu 3 (`db.findEmployees(orgUnitId)` – danh sách hồ sơ của đơn vị). Danh sách này quyết định cả **số lần lặp** của câu 5 lẫn dữ liệu được so khớp ở câu 6, nên được thay bằng **stub** `givenUnitEmployees()`. *Đầu ra của đơn vị* là giá trị `return` ở câu 8 (`{ total, items }`) hoặc lỗi `throw` ở câu 2. Hàm chỉ đọc CSDL, nên **tác dụng phụ** duy nhất cần kiểm tra là: khi từ khóa rỗng thì câu 3 `db.findEmployees` **không** được gọi.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 1 `if (!keyword)` | Đ | `keyword = ""` | Câu 2: lỗi "Vui lòng nhập từ khóa tìm kiếm"; `findEmployees` không được gọi | UT_02 |
| | S | `keyword` khác rỗng | (đi tiếp câu 3) | UT_01, 03, 04, 05, 06 |
| Câu 5 `for` | S ngay lần đầu (0 lần lặp) | Stub `findEmployees("u-mt")` → `[]` | Câu 8: `{ total: 0, items: [] }` | UT_03 |
| | Đ (vào thân vòng lặp) | Stub → hồ sơ Khoa CNTT `[AN, DUC]` hoặc cả 7 hồ sơ | (đi tiếp câu 6) | UT_01, 04, 05, 06 |
| Câu 6 `emp.fullName.includes(keyword)` (6a) | Đ | `keyword = "Nguyễn"`, họ tên AN chứa "Nguyễn" | Câu 7, 8: `{ total: 1, items: [AN] }` | UT_01 |
| | S | Từ khóa không nằm trong họ tên (DUC ở UT_01; mọi hồ sơ ở UT_04, 05) | (xét tiếp 6b) | UT_01, 04, 05 |
| Câu 6 `emp.staffCode === keyword` (6b) | Đ | `keyword = "CB2025103"` (mã của CUONG) | Câu 7, 8: `{ total: 1, items: [CUONG] }` | UT_05 |
| | S | `keyword = "Trịnh Xuân Quang"` | Câu 7 không chạy; câu 8: `{ total: 0, items: [] }` | UT_04 |
| Vòng lặp câu 5 – số lần lặp | 0, 1, 2, 3, 4, 5, 6 lần | Stub `findEmployees` → `nguyenEmployees(n)` (n hồ sơ họ Nguyễn), `keyword = "Nguyễn"` | `total = n` | UT_tcl0 … tcl(n+1) |

Năm ca UT_01–05 cho các điểm quyết định 1, 5, 6a, 6b nhận đúng các giá trị Đ/S như 5 ca hộp trắng WB_UC1.29_01–05 nên bộ test đạt C1, C2, C3 = 100% như đã tính (cả hộp trắng và kiểm thử đơn vị đều dùng CSDL mẫu của hộp đen; UT_04, UT_05 lấy bộ lọc "Tất cả đơn vị" theo ca hộp đen nên vòng lặp chạy nhiều lần hơn WB_UC1.29_04, 05, nhưng các điểm quyết định nhận đúng giá trị Đ/S như WB); 7 ca `tcl` ứng với 7 trường hợp kiểm thử vòng lặp ở mục g phần hộp trắng. Ngoài ra thêm các ca **UT_06, UT_07** thiết kế theo đặc tả UC 1.29 (X1 – so khớp Họ tên không phân biệt hoa thường và từ khóa chỉ gồm khoảng trắng coi như để trống), không xuất phát từ mã nguồn.

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.29 (cột *Dữ liệu kiểm thử*); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.29_01–05 và 7 ca vòng lặp). Mỗi ca hộp đen được chuyển thành tham số và giá trị stub: Từ khóa (X1) → `keyword`; bộ lọc Đơn vị (X2) → `orgUnitId` ("Tất cả đơn vị" → không truyền); CSDL mẫu 7 hồ sơ → giá trị `findEmployees` trả về. Người thực hiện (X3) không phải tham số của hàm (được kiểm soát ở tầng phân quyền) nên TC_UC1.29_07 chỉ lấy từ khóa `CB2025103`. TC_UC1.29_04 (họ tên đầy đủ) đi cùng nhánh 6a Đ với TC_UC1.29_05 nên không cài thêm test. Các ca vòng lặp cần đơn vị có đúng 0…6 hồ sơ họ Nguyễn – CSDL mẫu không có – nên dữ liệu **bổ sung từ hộp trắng**.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng / nguồn | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.29_01 | WB_UC1.29_01 (6a Đ) | TC_UC1.29_05 | `keyword = "Nguyễn"`, `orgUnitId = "u-cntt"` (Khoa CNTT) | `findEmployees("u-cntt")` → `[AN, DUC]` | `{ total: 1, items: [AN] }` | Đạt |
| UT_UC1.29_02 | WB_UC1.29_02 (1 Đ) | TC_UC1.29_01 | `keyword = ""`, không truyền `orgUnitId` | `findEmployees` → 7 hồ sơ (không được dùng tới) | Lỗi "Vui lòng nhập từ khóa tìm kiếm"; `findEmployees` không được gọi | Đạt |
| UT_UC1.29_03 | WB_UC1.29_03 (5 S ngay lần đầu) | TC_UC1.29_03 | `keyword = "Nguyễn"`, `orgUnitId = "u-mt"` (Khoa Môi trường) | `findEmployees("u-mt")` → `[]` | `{ total: 0, items: [] }` | Đạt |
| UT_UC1.29_04 | WB_UC1.29_04 (6a S, 6b S) | TC_UC1.29_02 | `keyword = "Trịnh Xuân Quang"`, không truyền `orgUnitId` | `findEmployees()` → 7 hồ sơ | `{ total: 0, items: [] }` | Đạt |
| UT_UC1.29_05 | WB_UC1.29_05 (6b Đ) | TC_UC1.29_07 | `keyword = "CB2025103"`, không truyền `orgUnitId` | `findEmployees()` → 7 hồ sơ | `{ total: 1, items: [CUONG] }` (khớp mã cán bộ) | Đạt |
| UT_UC1.29_06 | Đặc tả UC 1.29, X1 | TC_UC1.29_06 | `keyword = "nguyễn"` (chữ thường), không truyền `orgUnitId` | `findEmployees()` → 7 hồ sơ | `{ total: 2, items: [AN, HOA] }` (không phân biệt hoa thường) | **Không đạt** – `expected { total: +0, items: [] } to deeply equal { total: 2, items: [ { …(7) }, …(1) ] }` |
| UT_UC1.29_07 | Đặc tả UC 1.29, X1/RB1 | TC_UC1.29_10 | `keyword = "   "` (chỉ gồm khoảng trắng), không truyền `orgUnitId` | `findEmployees` → 7 hồ sơ (không được gọi tới) | Lỗi "Vui lòng nhập từ khóa tìm kiếm"; `findEmployees` không được gọi | **Không đạt** – `promise resolved "{ total: +0, items: [] }" instead of rejecting` |
| UT_UC1.29_tcl0 | tcl0 | – (bổ sung từ hộp trắng) | `keyword = "Nguyễn"`, `orgUnitId = "u-bm"` | `findEmployees` → `nguyenEmployees(0)` | `total = 0` | Đạt |
| UT_UC1.29_tcl1 | tcl1 | – (bổ sung từ hộp trắng) | như trên | `findEmployees` → `nguyenEmployees(1)` | `total = 1` | Đạt |
| UT_UC1.29_tcl2 | tcl2 | – (bổ sung từ hộp trắng) | như trên | `findEmployees` → `nguyenEmployees(2)` | `total = 2` | Đạt |
| UT_UC1.29_tclk | tclk (k = 3) | – (bổ sung từ hộp trắng) | như trên | `findEmployees` → `nguyenEmployees(3)` | `total = 3` | Đạt |
| UT_UC1.29_tcl(n-1) | tcl(n−1) | – (bổ sung từ hộp trắng) | như trên | `findEmployees` → `nguyenEmployees(4)` | `total = 4` | Đạt |
| UT_UC1.29_tcln | tcln (n = 5) | – (bổ sung từ hộp trắng) | như trên | `findEmployees` → `nguyenEmployees(5)` | `total = 5` | Đạt |
| UT_UC1.29_tcl(n+1) | tcl(n+1) | – (bổ sung từ hộp trắng) | như trên | `findEmployees` → `nguyenEmployees(6)` | `total = 6` | Đạt |

**d) Mã kiểm thử**

```ts
describe("searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự", () => {
  test("UT_UC1.29_01 Test_SearchEmployees_KhopHoTen_TraVe1HoSo", async () => {
    // Dữ liệu: TC_UC1.29_05
    givenUnitEmployees();

    expect(await searchEmployees("Nguyễn", "u-cntt")).toEqual({ total: 1, items: [AN] });
  });

  test("UT_UC1.29_02 Test_SearchEmployees_TuKhoaRong_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.29_01
    givenUnitEmployees();

    await expect(searchEmployees("", undefined)).rejects.toThrow("Vui lòng nhập từ khóa tìm kiếm");
    expect(db.findEmployees).not.toHaveBeenCalled();
  });

  test("UT_UC1.29_03 Test_SearchEmployees_DonViKhongCoHoSo_TraVeRong", async () => {
    // Dữ liệu: TC_UC1.29_03
    givenUnitEmployees();

    expect(await searchEmployees("Nguyễn", "u-mt")).toEqual({ total: 0, items: [] });
  });

  test("UT_UC1.29_04 Test_SearchEmployees_KhongKhopTenVaMa_TraVeRong", async () => {
    // Dữ liệu: TC_UC1.29_02
    givenUnitEmployees();

    expect(await searchEmployees("Trịnh Xuân Quang", undefined)).toEqual({ total: 0, items: [] });
  });

  test("UT_UC1.29_05 Test_SearchEmployees_KhopMaCanBo_TraVe1HoSo", async () => {
    // Dữ liệu: TC_UC1.29_07
    givenUnitEmployees();

    expect(await searchEmployees("CB2025103", undefined)).toEqual({ total: 1, items: [CUONG] });
  });

  // Các ca dưới thiết kế theo đặc tả UC 1.29 (không có trong bộ ca hộp trắng).
  test("UT_UC1.29_06 Test_SearchEmployees_TuKhoaChuThuong_VanTimThay", async () => {
    // Dữ liệu: TC_UC1.29_06
    givenUnitEmployees();

    expect(await searchEmployees("nguyễn", undefined), "đặc tả X1: không phân biệt hoa thường")
      .toEqual({ total: 2, items: [AN, HOA] });
  });

  test("UT_UC1.29_07 Test_SearchEmployees_TuKhoaChiKhoangTrang_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.29_10
    givenUnitEmployees();

    await expect(searchEmployees("   ", undefined), "đặc tả X1: chỉ khoảng trắng coi như để trống")
      .rejects.toThrow("Vui lòng nhập từ khóa tìm kiếm");
    expect(db.findEmployees).not.toHaveBeenCalled();
  });

  // Kiểm thử vòng lặp for ở câu 5: số lần lặp = số hồ sơ của đơn vị, n = 5 (dữ liệu bổ sung từ hộp trắng).
  test.each([
    ["tcl0", 0], ["tcl1", 1], ["tcl2", 2], ["tclk", 3], ["tcl(n-1)", 4], ["tcln", 5], ["tcl(n+1)", 6],
  ])("UT_UC1.29_%s Test_SearchEmployees_VongLap_%i_HoSo", async (_, n) => {
    vi.mocked(db.findEmployees).mockResolvedValue(nguyenEmployees(n));

    const res = await searchEmployees("Nguyễn", "u-bm");

    expect(res.total).toBe(n);
  });
});
```

Các ca UT_UC1.29_06, UT_UC1.29_07 được thiết kế theo đặc tả UC 1.29 (X1, RB1), không có trong bộ ca hộp trắng. Ca kiểm thử vòng lặp dùng `test.each`: một khai báo sinh ra **7 test riêng biệt**, mỗi số lần lặp là một test có tên riêng, chạy và báo kết quả độc lập.

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenUnitEmployees()` quy định `db.findEmployees` trả về danh sách hồ sơ theo bộ lọc đơn vị (`u-cntt` → `[AN, DUC]`, `u-mt` → `[]`, không truyền → cả 7 hồ sơ); với ca vòng lặp, `vi.mocked(db.findEmployees).mockResolvedValue(nguyenEmployees(n))` tạo đúng `n` hồ sơ để vòng lặp câu 5 chạy `n` lần.
- **Act** (thực hiện) ← cột *Đầu vào (tham số)*: gọi `await searchEmployees(keyword, orgUnitId)` với đúng từ khóa và đơn vị của ca hộp đen (chú thích `// Dữ liệu: TC_UC1.29_xx`).
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: kết quả trả về ở câu 8 kiểm tra bằng `toEqual({ total, items })` (hoặc `res.total` bằng `toBe(n)` ở ca vòng lặp); lỗi ở câu 2 kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc câu 3 không chạy kiểm tra bằng `expect(db.findEmployees).not.toHaveBeenCalled()`.

| Test | Arrange (lấy từ giá trị stub) | Act (lấy từ đầu vào) | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.29_01 | `givenUnitEmployees()` → `u-cntt` có `[AN, DUC]` → câu 5 Đ; tên AN chứa "Nguyễn" → 6a Đ; tên DUC không chứa, mã không trùng → 6a S, 6b S | `searchEmployees("Nguyễn", "u-cntt")` | `toEqual({ total: 1, items: [AN] })` (bộ lọc loại HOA ở Khoa Kinh tế) |
| UT_UC1.29_02 | `givenUnitEmployees()` (không cần tới vì dừng ở câu 2) | `searchEmployees("", undefined)` → câu 1 Đ | `rejects.toThrow` đúng thông báo câu 2; `findEmployees` không được gọi (chứng minh đã dừng trước câu 3) |
| UT_UC1.29_03 | `givenUnitEmployees()` → `u-mt` rỗng → câu 5 S ngay lần đầu | `searchEmployees("Nguyễn", "u-mt")` | `toEqual({ total: 0, items: [] })` |
| UT_UC1.29_04 | `givenUnitEmployees()` → 7 hồ sơ; "Trịnh Xuân Quang" không khớp tên, không khớp mã → 6a S, 6b S ở mọi vòng | `searchEmployees("Trịnh Xuân Quang", undefined)` | `toEqual({ total: 0, items: [] })` (câu 7 không chạy) |
| UT_UC1.29_05 | `givenUnitEmployees()` → 7 hồ sơ; "CB2025103" không nằm trong tên nào → 6a S, bằng mã CUONG → 6b Đ | `searchEmployees("CB2025103", undefined)` | `toEqual({ total: 1, items: [CUONG] })` |
| UT_UC1.29_06 | `givenUnitEmployees()` → 7 hồ sơ | `searchEmployees("nguyễn", undefined)` | `toEqual({ total: 2, items: [AN, HOA] })` theo đặc tả X1; thông điệp `"đặc tả X1: …"` giải thích khi test không đạt |
| UT_UC1.29_07 | `givenUnitEmployees()` | `searchEmployees("   ", undefined)` | `rejects.toThrow("Vui lòng nhập từ khóa tìm kiếm")` theo đặc tả X1/RB1; `findEmployees` không được gọi |
| UT_UC1.29_tcl… | `findEmployees` → `nguyenEmployees(n)` với n = 0…6 (lấy từ cột thứ hai của mảng `test.each`) | `searchEmployees("Nguyễn", "u-bm")` | `res.total` bằng `n` |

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

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `createEmployee(data)` – tạo hồ sơ nhân sự mới. Điểm cuối API tham chiếu: `POST /api/employees`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function createEmployee(data) {
  if (!data.nationalId || data.nationalId.length !== 12)           // 1
    throw new Error("Số CCCD/CMND không hợp lệ");                  // 2
  const dup = await db.findByNationalId(data.nationalId);          // 3
  if (dup)                                                         // 4
    throw new Error("Số CCCD/CMND đã tồn tại");                    // 5
  if (data.orgUnitId) {                                            // 6
    const unit = await db.findOrgUnit(data.orgUnitId);             // 7
    if (!unit)                                                     // 8
      throw new Error("Đơn vị không tồn tại");                     // 9
  }
  const staffCode = await db.nextStaffCode();                      // 10
  const emp = await db.insertEmployee({ ...data, staffCode, workStatus: "pending" }); // 11
  return emp;                                                      // 12
}
```

*Dữ liệu gốc `B`:* `fullName: "Lê Hoàng Long"`, `dob: "1985-05-15"`, `gender: "NAM"`, `email: "long.lh@tlu.edu.vn"`, `phone: "0987650001"`. Tiền đề của hàm `createEmployee`: CCCD `034088034567` đã thuộc hồ sơ CB2025103 Lê Văn Cường; Khoa CNTT tồn tại; năm 2026 đã có 14 hồ sơ, CSDL được khôi phục trước mỗi ca nên mã sinh cho hồ sơ mới là `CB2026015`.

*Đối chiếu mã nguồn với đặc tả (`RB1–RB6` và `X1–X12`):*
- `RB1`, `RB3`, `RB6` *(nút "Hủy", ẩn/hiện trường Người nước ngoài, luồng nhập Excel `X12`)*: xử lý trên giao diện / luồng nhập tệp riêng trước hoặc tách khỏi hàm `createEmployee(data)`.
- `RB2` *(câu 1–2 – kiểm tra CCCD `X4(2)`)*: hàm rút gọn chỉ kiểm tra `!data.nationalId || data.nationalId.length !== 12` (`1–2`); việc kiểm tra `X4(1)` (chỉ gồm chữ số) và các trường biểu mẫu còn lại (`X1–X3`, `X5–X10`) chưa nằm trong thân hàm rút gọn (được kiểm tra ở Kiểm thử đơn vị, Hộp đen và Tự động).
- `RB4` *(câu 3–5 – `X4(3)` ↔ CSDL)*: chỉ sau bước kiểm tra định dạng CCCD mới gọi `db.findByNationalId` để kiểm tra trùng CCCD (`3–5`).
- `X11` *(câu 6–9 – Đơn vị công tác)*: nếu có `data.orgUnitId` (`6`), gọi `db.findOrgUnit` (`7`) và báo lỗi nếu đơn vị không tồn tại (`8–9`).
- `RB5` *(câu 10–12 – sinh mã và gán trạng thái mặc định)*: sinh `staffCode` (`10`), lưu hồ sơ với `workStatus: "pending"` (`11`) và trả về `emp` (`12`).

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: CCCD không hợp lệ"| n2[2]
    n1 -->|"S: CCCD đủ 12 số"| n3[3]
    n3 --> n4{4}
    n4 -->|"Đ: trùng CCCD"| n5[5]
    n4 -->|"S: CCCD mới"| n6{6}
    n6 -->|"Đ: có chọn đơn vị"| n7[7]
    n6 -->|"S: không chọn đơn vị"| n1012["10,11,12"]
    n7 --> n8{8}
    n8 -->|"Đ: đơn vị không tồn tại"| n9[9]
    n8 -->|"S: đơn vị tồn tại"| n1012
    n2 --> E(((end)))
    n5 --> E
    n9 --> E
    n1012 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* ba lệnh `throw` (câu 2, 5, 9) và lệnh `return` (câu 12) nằm trên bốn nhánh khác nhau nên cần 4 đường. WB_UC1.31_01 đi đường thành công có chọn đơn vị (1 S, 4 S, 6 Đ, 8 S) để phủ cả câu 7; mỗi ca lỗi giữ các điểm đứng trước ở nhánh Sai và cho điểm ngay trước lệnh `throw` nhận Đúng (thiếu CCCD, CCCD trùng, đơn vị không tồn tại). Đầu ra mong đợi là thông báo của lệnh `throw` hoặc hồ sơ được `return`.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.31_01 | start → 1 → 3 → 4 → 6 → 7 → 8 → 10 → 11 → 12 → end | `{ ...B, nationalId: "001085012399", orgUnitId: <id Khoa CNTT> }` (CCCD chưa có) | Tạo thành công, `staffCode = "CB2026015"`, `workStatus = "pending"`, thuộc Khoa CNTT | Đúng như mong đợi |
| WB_UC1.31_02 | start → 1 → 2 → end | `{ ...B }` (không nhập `nationalId`) | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_04 | start → 1 → 3 → 4 → 5 → end | `{ ...B, nationalId: "034088034567" }` (CCCD của CB2025103, đã có trong CSDL) | Lỗi "Số CCCD/CMND đã tồn tại" | Đúng như mong đợi |
| WB_UC1.31_06 | start → 1 → 3 → 4 → 6 → 7 → 8 → 9 → end | `{ ...B, nationalId: "001085012401", orgUnitId: "00000000-0000-4000-8000-000000000000" }` | Lỗi "Đơn vị không tồn tại" | Đúng như mong đợi |

*Đối chiếu C1:* `WB_UC1.31_01` phủ các câu 1, 3, 4, 6, 7, 8, 10, 11, 12; ba ca `WB_UC1.31_02`, `WB_UC1.31_04`, `WB_UC1.31_06` lần lượt bổ sung các câu 2, 5, 9. Hợp các tập này phủ đủ 12 câu được đánh số ở mục a.

*Kết luận C1:* bộ ca **{WB_UC1.31_01, WB_UC1.31_02, WB_UC1.31_04, WB_UC1.31_06}** (4 ca) phủ **12/12 câu lệnh** của đoạn mã được phân tích.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca gốc WB_UC1.31_01 đi nhánh Sai ở 1, 4, 8 và Đúng ở 6; mỗi ca còn lại lật đúng một điểm quyết định: 1 (WB_UC1.31_02), 4 (WB_UC1.31_04), 6 (WB_UC1.31_05 – không chọn đơn vị), 8 (WB_UC1.31_06).

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 1 | `!data.nationalId \|\| data.nationalId.length !== 12` | WB_UC1.31_02 | WB_UC1.31_01, 04, 05, 06 |
| 4 | `dup` | WB_UC1.31_04 | WB_UC1.31_01, 05, 06 |
| 6 | `data.orgUnitId` | WB_UC1.31_01, 06 | WB_UC1.31_05 |
| 8 | `!unit` | WB_UC1.31_06 | WB_UC1.31_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.31_01 | start → 1 → 3 → 4 → 6 → 7 → 8 → 10 → 11 → 12 → end | `{ ...B, nationalId: "001085012399", orgUnitId: <id Khoa CNTT> }` | Tạo thành công, `staffCode = "CB2026015"`, thuộc Khoa CNTT | Đúng như mong đợi |
| WB_UC1.31_02 | start → 1 → 2 → end | `{ ...B }` (không nhập `nationalId`) | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_04 | start → 1 → 3 → 4 → 5 → end | `{ ...B, nationalId: "034088034567" }` (CCCD đã có) | Lỗi "Số CCCD/CMND đã tồn tại" | Đúng như mong đợi |
| WB_UC1.31_05 | start → 1 → 3 → 4 → 6 → 10 → 11 → 12 → end | `{ ...B, nationalId: "001085012400" }` (không chọn đơn vị) | Tạo thành công, `staffCode = "CB2026015"`, `workStatus = "pending"`, chưa có đơn vị | Đúng như mong đợi |
| WB_UC1.31_06 | start → 1 → 3 → 4 → 6 → 7 → 8 → 9 → end | `{ ...B, nationalId: "001085012401", orgUnitId: "00000000-0000-4000-8000-000000000000" }` | Lỗi "Đơn vị không tồn tại" | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

*Kết luận C2:* bộ ca **{WB_UC1.31_01, WB_UC1.31_02, WB_UC1.31_04, WB_UC1.31_05, WB_UC1.31_06}** (5 ca) đạt C2 = 100%.

*Độ phức tạp cyclomatic* (trên đồ thị mục b): N = 12 đỉnh (start, 1, 2, 3, 4, 5, 6, 7, 8, 9, "10,11,12", end), E = 15 cạnh → **V(G) = E − N + 2 = 15 − 12 + 2 = 5**; đối chiếu: 4 điểm quyết định (1, 4, 6, 8) + 1 = 5.

*Các đường cơ sở:*

| Đường cơ sở | Đường đi | Cạnh mới | Ca |
|---|---|---|---|
| B1 | start → 1 → 3 → 4 → 6 → 7 → 8 → 10 → 11 → 12 → end | start→1, 1→3, 3→4, 4→6, 6→7, 7→8, 8→"10,11,12", "10,11,12"→end | WB_UC1.31_01 |
| B2 | start → 1 → 2 → end | 1→2, 2→end | WB_UC1.31_02 |
| B3 | start → 1 → 3 → 4 → 5 → end | 4→5, 5→end | WB_UC1.31_04 |
| B4 | start → 1 → 3 → 4 → 6 → 10 → 11 → 12 → end | 6→"10,11,12" | WB_UC1.31_05 |
| B5 | start → 1 → 3 → 4 → 6 → 7 → 8 → 9 → end | 8→9, 9→end | WB_UC1.31_06 |

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 1 tách thành **1a** `!data.nationalId` và **1b** `data.nationalId.length !== 12`; với `||`, 1a Đúng thì sang câu 2 luôn, không xét 1b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1a{"1a: !nationalId"}
    n1a -->|Đ| n2[2]
    n1a -->|S| n1b{"1b: độ dài ≠ 12"}
    n1b -->|Đ| n2
    n1b -->|S| n3[3]
    n3 --> n4{4}
    n4 -->|Đ| n5[5]
    n4 -->|S| n6{6}
    n6 -->|Đ| n7[7]
    n6 -->|S| n1012["10,11,12"]
    n7 --> n8{8}
    n8 -->|Đ| n9[9]
    n8 -->|S| n1012
    n2 --> E(((end)))
    n5 --> E
    n9 --> E
    n1012 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* với `||`, 1b chỉ được xét khi 1a Sai; WB_UC1.31_02 (không nhập CCCD) cho 1a Đúng nên không xét 1b, vì vậy cần thêm WB_UC1.31_03 có nhập CCCD nhưng chỉ 11 chữ số để 1b Đúng.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 1a | `!data.nationalId` | WB_UC1.31_02 | WB_UC1.31_01, 03, 04, 05, 06 |
| 1b | `data.nationalId.length !== 12` | WB_UC1.31_03 | WB_UC1.31_01, 04, 05, 06 |
| 4 | `dup` | WB_UC1.31_04 | WB_UC1.31_01, 05, 06 |
| 6 | `data.orgUnitId` | WB_UC1.31_01, 06 | WB_UC1.31_05 |
| 8 | `!unit` | WB_UC1.31_06 | WB_UC1.31_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.31_01 | start → 1a → 1b → 3 → 4 → 6 → 7 → 8 → 10 → 11 → 12 → end | `{ ...B, nationalId: "001085012399", orgUnitId: <id Khoa CNTT> }` | Tạo thành công, `staffCode = "CB2026015"` | Đúng như mong đợi |
| WB_UC1.31_02 | start → 1a → 2 → end | `{ ...B }` (không nhập `nationalId`) | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_03 | start → 1a → 1b → 2 → end | `{ ...B, nationalId: "00108501239" }` (11 chữ số) | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_04 | start → 1a → 1b → 3 → 4 → 5 → end | `{ ...B, nationalId: "034088034567" }` (CCCD đã có) | Lỗi "Số CCCD/CMND đã tồn tại" | Đúng như mong đợi |
| WB_UC1.31_05 | start → 1a → 1b → 3 → 4 → 6 → 10 → 11 → 12 → end | `{ ...B, nationalId: "001085012400" }` (không chọn đơn vị) | Tạo thành công, `staffCode = "CB2026015"`, chưa có đơn vị | Đúng như mong đợi |
| WB_UC1.31_06 | start → 1a → 1b → 3 → 4 → 6 → 7 → 8 → 9 → end | `{ ...B, nationalId: "001085012401", orgUnitId: "00000000-0000-4000-8000-000000000000" }` | Lỗi "Đơn vị không tồn tại" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (1a, 1b, 4, 6, 8 đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.31_01, WB_UC1.31_02, WB_UC1.31_03, WB_UC1.31_04, WB_UC1.31_05, WB_UC1.31_06}** (6 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của tham số `data`; đỉnh `if` là đỉnh `Null`, biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 3, 6, 10 (`throw`) và 13 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `data` – def tham số |
| 2 | `if (!data.nationalId \|\| data.nationalId.length !== 12)` (câu 1) |
| 3 | `throw new Error("Số CCCD/CMND không hợp lệ")` (câu 2) |
| 4 | `const dup = await db.findByNationalId(data.nationalId)` (câu 3) |
| 5 | `if (dup)` (câu 4) |
| 6 | `throw new Error("Số CCCD/CMND đã tồn tại")` (câu 5) |
| 7 | `if (data.orgUnitId)` (câu 6) |
| 8 | `const unit = await db.findOrgUnit(data.orgUnitId)` (câu 7) |
| 9 | `if (!unit)` (câu 8) |
| 10 | `throw new Error("Đơn vị không tồn tại")` (câu 9) |
| 11 | `const staffCode = await db.nextStaffCode()` (câu 10) |
| 12 | `const emp = await db.insertEmployee({ ...data, staffCode, workStatus: "pending" })` (câu 11) |
| 13 | `return emp` (câu 12) |

```mermaid
flowchart TD
    n1["1: data"] --> n2{"2: Null"}
    n2 -->|"!nationalId OR length ≠ 12"| n3(["3: throw"])
    n2 -->|"~(!nationalId OR length ≠ 12)"| n4["4: dup = findByNationalId(data.nationalId)"]
    n4 --> n5{"5: Null"}
    n5 -->|"dup"| n6(["6: throw"])
    n5 -->|"~dup"| n7{"7: Null"}
    n7 -->|"data.orgUnitId"| n8["8: unit = findOrgUnit(data.orgUnitId)"]
    n7 -->|"~data.orgUnitId"| n11["11: staffCode = nextStaffCode()"]
    n8 --> n9{"9: Null"}
    n9 -->|"!unit"| n10(["10: throw"])
    n9 -->|"~(!unit)"| n11
    n11 --> n12["12: emp = insertEmployee({...data, staffCode, …})"]
    n12 --> n13(["13: return emp"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {data} | {} |
| 2 | {} | {} |
| 3 | {} | {} |
| 4 | {dup} | {data} |
| 5 | {} | {} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {unit} | {data} |
| 9 | {} | {} |
| 10 | {} | {} |
| 11 | {staffCode} | {} |
| 12 | {emp} | {data, staffCode} |
| 13 | {} | {emp} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `4→5`, `8→9`, `11→12`, `12→13` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (2, 3) | `!data.nationalId \|\| data.nationalId.length !== 12` | {data} |
| (2, 4) | `~(!data.nationalId \|\| data.nationalId.length !== 12)` | {data} |
| (5, 6) | `dup` | {dup} |
| (5, 7) | `~dup` | {dup} |
| (7, 8) | `data.orgUnitId` | {data} |
| (7, 11) | `~data.orgUnitId` | {data} |
| (9, 10) | `!unit` | {unit} |
| (9, 11) | `~(!unit)` | {unit} |

*Các biến:* hàm có **5 biến** – `data` (tham số), `dup`, `unit`, `staffCode`, `emp` (biến cục bộ), mỗi biến có đúng một def.

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | data | 1 | c-use đỉnh 4 | 1-2-4 |
| 2 | data | 1 | c-use đỉnh 8 | 1-2-4-5-7-8 |
| 3 | data | 1 | c-use đỉnh 12 | 1-2-4-5-7-11-12; 1-2-4-5-7-8-9-11-12 |
| 4 | data | 1 | p-use cạnh (2, 3) | 1-2-3 |
| 5 | data | 1 | p-use cạnh (2, 4) | 1-2-4 |
| 6 | data | 1 | p-use cạnh (7, 8) | 1-2-4-5-7-8 |
| 7 | data | 1 | p-use cạnh (7, 11) | 1-2-4-5-7-11 |
| 8 | dup | 4 | p-use cạnh (5, 6) | 4-5-6 |
| 9 | dup | 4 | p-use cạnh (5, 7) | 4-5-7 |
| 10 | unit | 8 | p-use cạnh (9, 10) | 8-9-10 |
| 11 | unit | 8 | p-use cạnh (9, 11) | 8-9-11 |
| 12 | staffCode | 11 | c-use đỉnh 12 | 11-12 |
| 13 | emp | 12 | c-use đỉnh 13 | 12-13 |

Không biến nào bị gán lại sau khi gán lần đầu và hàm không có vòng lặp, nên mọi đường trong bảng đều là def-clear; không có bất thường dòng dữ liệu (biến nào cũng được gán trước khi dùng và được dùng sau khi gán).

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-4-5-7-8-9-11-12-13 (CCCD hợp lệ, chưa có, chọn đơn vị có thật)
- **P2** = 1-2-3 (CCCD thiếu hoặc sai độ dài)
- **P3** = 1-2-4-5-6 (CCCD đã có)
- **P4** = 1-2-4-5-7-11-12-13 (không chọn đơn vị)
- **P5** = 1-2-4-5-7-8-9-10 (đơn vị không tồn tại)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `data` | {P1}: P1 chứa 1-2-4 (def tại 1 → c-use tại 4) | {P1}: P1 chứa 1-2-4, 1-2-4-5-7-8, 1-2-4-5-7-8-9-11-12 → tới cả 3 c-use | {P1, P2, P4}: (2, 3) chỉ ở P2; (2, 4), (7, 8) ở P1; (7, 11) chỉ ở P4 | {P1, P2, P4}: P4 phủ thêm 1-2-4-5-7-11-12 và 1-2-4-5-7-11 |
| `dup` | {P1}: `P1` đi qua `4-5-7`. | không áp dụng – `dup` chỉ kiểm tra ở `if` (không có `c-use`) | {P1, P3}: `4-5-7` (`~dup`) ở `P1`, `4-5-6` (`dup`) ở `P3`. | {P1, P3}: có đúng 2 `du-path` đơn `4-5-6` và `4-5-7`. |
| `unit` | {P1}: `P1` đi qua `8-9-11`. | không áp dụng – `unit` chỉ kiểm tra ở `if` (không có `c-use`) | {P1, P5}: `8-9-11` (`unit`) ở `P1`, `8-9-10` (`!unit`) ở `P5`. | {P1, P5}: có đúng 2 `du-path` đơn `8-9-10` và `8-9-11`. |
| `staffCode` | {P1}: `P1` đi qua `11-12`. | {P1}: `P1` tới `c-use` duy nhất ở đỉnh `12`. | không áp dụng – không có `p-use` | {P1}: chỉ có 1 `du-path` đơn `11-12`. |
| `emp` | {P1}: `P1` đi qua `12-13`. | {P1}: `P1` tới `c-use` duy nhất ở đỉnh `13`. | không áp dụng – không có `p-use` | {P1}: chỉ có 1 `du-path` đơn `12-13`. |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `~(!nationalId ∨ length ≠ 12)` ∧ `~dup` ∧ `data.orgUnitId` ∧ `~(!unit)` | `nationalId` 12 ký tự chưa có (`001085012399`), `orgUnitId` = Khoa CNTT |
| P2 | `!nationalId ∨ length ≠ 12` | không có `nationalId` |
| P3 | `~(!nationalId ∨ length ≠ 12)` ∧ `dup` | `nationalId` = "034088034567" đã có (CB2025103) |
| P4 | `~(!nationalId ∨ length ≠ 12)` ∧ `~dup` ∧ `~data.orgUnitId` | `nationalId` = "001085012400" chưa có, không có `orgUnitId` |
| P5 | `~(!nationalId ∨ length ≠ 12)` ∧ `~dup` ∧ `data.orgUnitId` ∧ `!unit` | `nationalId` = "001085012401", `orgUnitId` = "00000000-0000-4000-8000-000000000000" |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.31_01 | P1 | `{ ...B, nationalId: "001085012399", orgUnitId: <id Khoa CNTT> }` | Tạo thành công, `staffCode = "CB2026015"`, `workStatus = "pending"` | Đúng như mong đợi | All-defs của cả 5 biến; All-c-uses của `data`, `staffCode`, `emp` |
| DF_UC1.31_02 | P2 | `{ ...B }` (không có `nationalId`) | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi | All-p-uses của `data` (cạnh (2, 3)) |
| DF_UC1.31_03 | P3 | `{ ...B, nationalId: "034088034567" }` (CCCD đã có) | Lỗi "Số CCCD/CMND đã tồn tại" | Đúng như mong đợi | All-p-uses của `dup` (cạnh (5, 6)) |
| DF_UC1.31_04 | P4 | `{ ...B, nationalId: "001085012400" }` | Tạo thành công, `staffCode = "CB2026015"`, chưa có đơn vị | Đúng như mong đợi | All-p-uses của `data` (cạnh (7, 11)); du-path 1-2-4-5-7-11-12 của `data` |
| DF_UC1.31_05 | P5 | `{ ...B, nationalId: "001085012401", orgUnitId: "00000000-0000-4000-8000-000000000000" }` | Lỗi "Đơn vị không tồn tại" | Đúng như mong đợi | All-p-uses của `unit` (cạnh (9, 10)) |

*Kết luận dòng dữ liệu:* bộ 5 ca **{DF_UC1.31_01 … DF_UC1.31_05}** (trùng WB_UC1.31_01, 02, 04, 05, 06) đạt **All-du-paths** cho cả 5 biến `data`, `dup`, `unit`, `staffCode`, `emp`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs. Ca WB_UC1.31_03 (CCCD 11 chữ số) đi cùng đường P2 nên không cần cho dòng dữ liệu; nó chỉ cần cho C3.

*Ghi chú đối chiếu đặc tả:* hàm `createEmployee` rút gọn mới kiểm tra độ dài CCCD (`nationalId.length !== 12`), chưa kiểm tra CCCD chỉ gồm chữ số (`X4`), định dạng Họ tên (`X1`) và định dạng Email (`X5`); các điều kiện này được bổ sung từ đặc tả trong phần kiểm thử đơn vị (`UT_UC1.31_07…09`, phát hiện `BUG_UC1.31_01…03`).

---

#### Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `createEmployee(data)`; mã kiểm thử nằm trong khối `describe("createEmployee …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function createEmployee(data) {
  if (!data.nationalId || data.nationalId.length !== 12)           // 1
    throw new Error("Số CCCD/CMND không hợp lệ");                  // 2
  const dup = await db.findByNationalId(data.nationalId);          // 3
  if (dup)                                                         // 4
    throw new Error("Số CCCD/CMND đã tồn tại");                    // 5
  if (data.orgUnitId) {                                            // 6
    const unit = await db.findOrgUnit(data.orgUnitId);             // 7
    if (!unit)                                                     // 8
      throw new Error("Đơn vị không tồn tại");                     // 9
  }
  const staffCode = await db.nextStaffCode();                      // 10
  const emp = await db.insertEmployee({ ...data, staffCode, workStatus: "pending" }); // 11
  return emp;                                                      // 12
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `data` (dữ liệu biểu mẫu: `HS_GOC` cộng với `nationalId`, `orgUnitId`) và **giá trị do CSDL trả về** ở bốn lời gọi: câu 3 `db.findByNationalId` (CCCD đã có chưa), câu 7 `db.findOrgUnit` (đơn vị có tồn tại không), câu 10 `db.nextStaffCode` (mã cán bộ tiếp theo) và câu 11 `db.insertEmployee` (bản ghi vừa lưu). Cả bốn được thay bằng **stub** qua hàm `givenEmployeeData({ cccdDaCo, maTiepTheo })`: `cccdDaCo` là danh sách CCCD đã có, chỉ `u-cntt` là đơn vị tồn tại, `maTiepTheo` là mã cán bộ sẽ sinh. *Đầu ra của đơn vị* là hồ sơ `return` ở câu 12 hoặc lỗi `throw` ở câu 2, 5, 9; ngoài ra còn kiểm tra **tác dụng phụ** – câu 11 `db.insertEmployee` có được gọi hay không (có gọi nghĩa là đã ghi CSDL) và câu 7 `db.findOrgUnit` có bị bỏ qua khi không chọn đơn vị.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 1 `!data.nationalId` (1a) | Đ | `nationalId = ""` (để trống) | Câu 2: lỗi "Số CCCD/CMND không hợp lệ"; `insertEmployee` không được gọi | UT_02 |
| | S | Có `nationalId` | (xét tiếp 1b) | UT_01, 03, 04, 05, 06, 07 |
| Câu 1 `data.nationalId.length !== 12` (1b) | Đ | `nationalId` 11 chữ số | Như câu 2 ở trên | UT_03 |
| | S | `nationalId` đủ 12 ký tự | (đi tiếp câu 3) | UT_01, 04, 05, 06, 07 |
| Câu 4 `if (dup)` | Đ | Stub `findByNationalId` → hồ sơ đã có (`cccdDaCo` chứa CCCD) | Câu 5: lỗi "Số CCCD/CMND đã tồn tại"; `insertEmployee` không được gọi | UT_04 |
| | S | Stub `findByNationalId` → `undefined` | (đi tiếp câu 6) | UT_01, 05, 06 |
| Câu 6 `if (data.orgUnitId)` | Đ | Có `orgUnitId` | (đi tiếp câu 7) | UT_01, 06 |
| | S | Không có `orgUnitId` | `findOrgUnit` **không** được gọi; câu 10–12 tạo hồ sơ chưa có đơn vị | UT_05 |
| Câu 8 `if (!unit)` | Đ | Stub `findOrgUnit` → `undefined` (đơn vị không tồn tại) | Câu 9: lỗi "Đơn vị không tồn tại"; `insertEmployee` không được gọi | UT_06 |
| | S | Stub `findOrgUnit("u-cntt")` → Khoa CNTT | Câu 10–12: hồ sơ có `staffCode` = giá trị stub `nextStaffCode`, `workStatus = "pending"` | UT_01 |

Sáu ca UT_01–06 trùng đường đi với 6 ca hộp trắng WB_UC1.31_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Ngoài ra thêm các ca **UT_07, UT_08, UT_09** thiết kế theo đặc tả UC 1.31 (X4 – CCCD chỉ gồm chữ số, X1 – Họ tên chỉ gồm chữ cái và khoảng trắng, X5 – Email đúng dạng `tên@tên-miền`), không xuất phát từ mã nguồn.

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.31 (cột *Dữ liệu kiểm thử* và "dữ liệu chuẩn"); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.31_01–06). Mỗi ca hộp đen được chuyển thành tham số `data` (ngày `dd/mm/yyyy` đổi sang `yyyy-mm-dd`, giới tính `Nam` / `Nữ` thành `NAM` / `NU`) và giá trị stub: "CCCD đã có trong CSDL" → `cccdDaCo`; "mã sinh `CB2026015`" → `maTiepTheo`. Điểm cuối `POST /api/employees` có thể được gọi trực tiếp bỏ qua biểu mẫu nên hàm `createEmployee` phải kiểm tra cả định dạng Họ tên (X1), CCCD (X4), Email (X5) và đơn vị (X11); các ca hộp đen TC_UC1.31_01, 02, 04–06, 13–26, 29–32, 34–37 không có ca đơn vị tương ứng ở đây. TC_UC1.31_10 (CCCD 13 chữ số) đi cùng nhánh 1b Đ với TC_UC1.31_09 nên không cài thêm. Nhánh "đơn vị không tồn tại" không xảy ra được từ giao diện (danh sách chỉ chứa đơn vị có thật) nên không có ca hộp đen; dữ liệu của UT_06 **bổ sung từ hộp trắng**.

**c) Bảng ca kiểm thử**

Dữ liệu gốc `HS_GOC` (dữ liệu chuẩn của hộp đen): Lê Hoàng Long, sinh 1985-05-15, nam, `long.lh@tlu.edu.vn`, `0987650001`.

| Mã ca | Ca hộp trắng / nguồn | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số `data`) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.31_01 | WB_UC1.31_01 (P1) | TC_UC1.31_28 | `HS_GOC`, `nationalId = "001085012399"`, `orgUnitId = "u-cntt"` | `findByNationalId` → `undefined`; `findOrgUnit` → Khoa CNTT; `nextStaffCode` → `CB2026015`; `insertEmployee` → `{ id: "e-new", ...data }` | Hồ sơ có `staffCode = "CB2026015"`, `workStatus = "pending"`, `orgUnitId = "u-cntt"` | Đạt |
| UT_UC1.31_02 | WB_UC1.31_02 (P2, 1a Đ) | TC_UC1.31_07 | `HS_GOC`, `nationalId = ""`, `orgUnitId = "u-cntt"` | (không được dùng tới) | Lỗi "Số CCCD/CMND không hợp lệ"; `insertEmployee` không được gọi | Đạt |
| UT_UC1.31_03 | WB_UC1.31_03 (P2, 1b Đ) | TC_UC1.31_09 | `HS_GOC`, `nationalId = "00108501239"` (11 chữ số), `orgUnitId = "u-cntt"` | (không được dùng tới) | Lỗi "Số CCCD/CMND không hợp lệ"; `insertEmployee` không được gọi | Đạt |
| UT_UC1.31_04 | WB_UC1.31_04 (P3) | TC_UC1.31_27 | `HS_GOC`, `nationalId = "034088034567"`, `orgUnitId = "u-cntt"` | `findByNationalId` → hồ sơ đã có (`cccdDaCo = ["034088034567"]`) | Lỗi "Số CCCD/CMND đã tồn tại"; `insertEmployee` không được gọi | Đạt |
| UT_UC1.31_05 | WB_UC1.31_05 (P4) | TC_UC1.31_33 | `Anna Müller`, `1990-08-20`, `NU`, `nationalId = "276090012301"`, `anna.m@tlu.edu.vn`, `+84 912 345 678`, `isForeigner = true`, Visa `VN2026777`, Hộ chiếu `C7654321`, GPLĐ `LD-2026-101`; không có `orgUnitId` | `findByNationalId` → `undefined`; `nextStaffCode` → `CB2026015`; `insertEmployee` → `{ id: "e-new", ...data }` | Hồ sơ có `staffCode = "CB2026015"`, `workStatus = "pending"`, lưu `visaNo`; `orgUnitId` không có; `findOrgUnit` không được gọi | Đạt |
| UT_UC1.31_06 | WB_UC1.31_06 (P5) | – (bổ sung từ hộp trắng) | `HS_GOC`, `nationalId = "001085012401"`, `orgUnitId = "00000000-0000-4000-8000-000000000000"` | `findByNationalId` → `undefined`; `findOrgUnit` → `undefined` | Lỗi "Đơn vị không tồn tại"; `insertEmployee` không được gọi | Đạt |
| UT_UC1.31_07 | Đặc tả UC 1.31, X4 | TC_UC1.31_08 | `HS_GOC`, `nationalId = "00108501239A"` (đủ 12 ký tự nhưng có chữ cái), `orgUnitId = "u-cntt"` | `findByNationalId` → `undefined`; `nextStaffCode` → `CB2026015` | Lỗi "Số CCCD/CMND không hợp lệ" | **Không đạt** – `promise resolved "{ id: 'e-new', …(9) }" instead of rejecting` |
| UT_UC1.31_08 | Đặc tả UC 1.31, X1 | TC_UC1.31_03 | `HS_GOC`, `fullName = "Lê Hoàng Long 2"`, `nationalId = "001085012399"`, `orgUnitId = "u-cntt"` | Như trên | Lỗi "Họ tên chỉ được chứa chữ cái và khoảng trắng"; `insertEmployee` không được gọi | **Không đạt** – `promise resolved "{ id: 'e-new', …(9) }" instead of rejecting` |
| UT_UC1.31_09 | Đặc tả UC 1.31, X5 | TC_UC1.31_12 | `HS_GOC`, `email = "long.lh@"`, `nationalId = "001085012399"`, `orgUnitId = "u-cntt"` | Như trên | Lỗi "Email không hợp lệ"; `insertEmployee` không được gọi | **Không đạt** – `promise resolved "{ id: 'e-new', …(9) }" instead of rejecting` |

**d) Mã kiểm thử**

```ts
describe("createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự", () => {
  test("UT_UC1.31_01 Test_CreateEmployee_DuLieuHopLeCoDonVi_TaoThanhCong", async () => {
    // Dữ liệu: TC_UC1.31_28
    givenEmployeeData({ cccdDaCo: [CCCD_DA_CO] });

    const emp = await createEmployee({ ...HS_GOC, nationalId: CCCD_CHUAN, orgUnitId: "u-cntt" });

    expect(emp).toMatchObject({ staffCode: "CB2026015", workStatus: "pending", orgUnitId: "u-cntt" });
  });

  test("UT_UC1.31_02 Test_CreateEmployee_ThieuCCCD_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.31_07
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, nationalId: "", orgUnitId: "u-cntt" })).rejects.toThrow("Số CCCD/CMND không hợp lệ");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_03 Test_CreateEmployee_CCCD11ChuSo_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.31_09
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, nationalId: "00108501239", orgUnitId: "u-cntt" })).rejects.toThrow("Số CCCD/CMND không hợp lệ");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_04 Test_CreateEmployee_CCCDDaTonTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.31_27
    givenEmployeeData({ cccdDaCo: [CCCD_DA_CO] });

    await expect(createEmployee({ ...HS_GOC, nationalId: CCCD_DA_CO, orgUnitId: "u-cntt" }))
      .rejects.toThrow("Số CCCD/CMND đã tồn tại");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_05 Test_CreateEmployee_KhongChonDonVi_TaoThanhCong", async () => {
    // Dữ liệu: TC_UC1.31_33 (người nước ngoài, để trống Đơn vị công tác)
    givenEmployeeData({ cccdDaCo: [CCCD_DA_CO] });

    const emp = await createEmployee({ fullName: "Anna Müller", dob: "1990-08-20", gender: "NU", nationalId: "276090012301",
      email: "anna.m@tlu.edu.vn", phone: "+84 912 345 678", isForeigner: true,
      visaNo: "VN2026777", passportNo: "C7654321", workPermitNo: "LD-2026-101" });

    expect(emp).toMatchObject({ staffCode: "CB2026015", workStatus: "pending", visaNo: "VN2026777" });
    expect(emp.orgUnitId).toBeUndefined();
    expect(db.findOrgUnit).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_06 Test_CreateEmployee_DonViKhongTonTai_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.31_06): giao diện chỉ cho chọn đơn vị có thật
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, nationalId: "001085012401",
      orgUnitId: "00000000-0000-4000-8000-000000000000" })).rejects.toThrow("Đơn vị không tồn tại");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  // Các ca dưới thiết kế theo đặc tả UC 1.31 (không có trong bộ ca hộp trắng).
  test("UT_UC1.31_07 Test_CreateEmployee_CCCDCoChuCai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.31_08
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, nationalId: "00108501239A", orgUnitId: "u-cntt" }),
      "đặc tả X4: CCCD chỉ gồm chữ số").rejects.toThrow("Số CCCD/CMND không hợp lệ");
  });

  test("UT_UC1.31_08 Test_CreateEmployee_HoTenCoChuSo_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.31_03
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, fullName: "Lê Hoàng Long 2", nationalId: CCCD_CHUAN, orgUnitId: "u-cntt" }),
      "đặc tả X1: họ tên chỉ được chứa chữ cái và khoảng trắng")
      .rejects.toThrow("Họ tên chỉ được chứa chữ cái và khoảng trắng");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_09 Test_CreateEmployee_EmailSaiDinhDang_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.31_12
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, email: "long.lh@", nationalId: CCCD_CHUAN, orgUnitId: "u-cntt" }),
      "đặc tả X5: email phải đúng dạng tên@tên-miền")
      .rejects.toThrow("Email không hợp lệ");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });
});
```

Các ca UT_UC1.31_07, UT_UC1.31_08, UT_UC1.31_09 được thiết kế theo đặc tả UC 1.31 (X4, X1, X5), không có trong bộ ca hộp trắng.

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenEmployeeData()` dựng stub cho cả bốn lời gọi CSDL; tham số `cccdDaCo` quy định `findByNationalId` có tìm thấy CCCD hay không (câu 4), `maTiepTheo` quy định `nextStaffCode` trả về mã nào (câu 10, mặc định `CB2026015`); `findOrgUnit` chỉ tìm thấy `u-cntt` (câu 8); `insertEmployee` trả lại đúng dữ liệu được ghi kèm `id: "e-new"` (câu 11).
- **Act** (thực hiện) ← cột *Đầu vào (tham số `data`)*: gọi `await createEmployee({ ...HS_GOC, ... })` với đúng CCCD, đơn vị của ca hộp đen (chú thích `// Dữ liệu: TC_UC1.31_xx`).
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: hồ sơ trả về ở câu 12 kiểm tra bằng `toMatchObject({ staffCode, workStatus, ... })`; lỗi ở câu 2, 5, 9 kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc có / không ghi CSDL kiểm tra bằng `expect(db.insertEmployee).not.toHaveBeenCalled()`, việc bỏ qua câu 7 bằng `expect(db.findOrgUnit).not.toHaveBeenCalled()`.

| Test | Arrange (lấy từ giá trị stub) | Act (lấy từ đầu vào) | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.31_01 | `givenEmployeeData({ cccdDaCo: [CCCD_DA_CO] })`: CCCD chuẩn chưa có → câu 4 S; `u-cntt` tồn tại → câu 8 S; mã tiếp theo `CB2026015` | `createEmployee({ ...HS_GOC, nationalId: CCCD_CHUAN, orgUnitId: "u-cntt" })` | `toMatchObject({ staffCode: "CB2026015", workStatus: "pending", orgUnitId: "u-cntt" })` (câu 10–12 đã chạy) |
| UT_UC1.31_02 | `givenEmployeeData()` | `nationalId: ""` → 1a Đ | `rejects.toThrow` đúng thông báo câu 2; `insertEmployee` không được gọi |
| UT_UC1.31_03 | `givenEmployeeData()` | `nationalId: "00108501239"` → 1a S, 1b Đ | Như UT_UC1.31_02 |
| UT_UC1.31_04 | `givenEmployeeData({ cccdDaCo: [CCCD_DA_CO] })` → `findByNationalId` tìm thấy → câu 4 Đ | `nationalId: CCCD_DA_CO` | `rejects.toThrow` đúng thông báo câu 5; `insertEmployee` không được gọi |
| UT_UC1.31_05 | `givenEmployeeData({ cccdDaCo: [CCCD_DA_CO] })`; CCCD `276090012301` mới → câu 4 S | Dữ liệu Anna Müller, không có `orgUnitId` → câu 6 S | `staffCode = "CB2026015"`, `workStatus = "pending"`, `visaNo` được lưu; `emp.orgUnitId` là `undefined`; `findOrgUnit` không được gọi (chứng minh đã bỏ qua câu 7) |
| UT_UC1.31_06 | `givenEmployeeData()` → `findOrgUnit` không tìm thấy id lạ → câu 8 Đ | `orgUnitId: "00000000-0000-4000-8000-000000000000"` | `rejects.toThrow` đúng thông báo câu 9; `insertEmployee` không được gọi |
| UT_UC1.31_07 | `givenEmployeeData()` | `nationalId: "00108501239A"` | `rejects.toThrow("Số CCCD/CMND không hợp lệ")` theo đặc tả X4; thông điệp `"đặc tả X4: …"` giải thích khi test không đạt |
| UT_UC1.31_08 | `givenEmployeeData()` | `fullName: "Lê Hoàng Long 2"` | `rejects.toThrow("Họ tên chỉ được chứa chữ cái và khoảng trắng")` theo đặc tả X1; `insertEmployee` không được gọi |
| UT_UC1.31_09 | `givenEmployeeData()` | `email: "long.lh@"` | `rejects.toThrow("Email không hợp lệ")` theo đặc tả X5; `insertEmployee` không được gọi |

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

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `terminateEmployee(id, data)` – đánh dấu một nhân sự thôi việc. Điểm cuối API tham chiếu: `POST /api/employees/:id/terminate`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function terminateEmployee(id, data) {
  const emp = await db.findEmployee(id);                           // 1
  if (!emp)                                                        // 2
    throw new Error("Không tìm thấy hồ sơ nhân sự");               // 3
  if (emp.workStatus === "terminated")                             // 4
    throw new Error("Nhân sự này đã được đánh dấu thôi việc trước đó."); // 5
  if (emp.isManager)                                               // 6
    throw new Error("Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."); // 7
  if (emp.contractStatus === "valid" && !data.contractLiquidationReason) // 8
    throw new Error("Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."); // 9
  await db.updateEmployee(id, { workStatus: "terminated", terminatedOn: data.terminatedOn }); // 10
  await db.expireContracts(id);                                    // 11
  return { message: "Đánh dấu thôi việc thành công" };             // 12
}
```

*Tiền đề của hàm `terminateEmployee`:* dữ liệu nhân sự dùng để tạo các trạng thái cần kiểm tra – CB2025107 "Lê Hoàng Long" (đang công tác, HĐ "Còn hiệu lực", không chức vụ), CB2025104 "Phạm Thị Dung" (đang chờ xét, chưa có HĐ), CB2025105 "Nguyễn Thị Hoa" (đã thôi việc), CB2025101 "Nguyễn Văn An" (Trưởng khoa).

*Đối chiếu mã nguồn với đặc tả (`RB1–RB5` và `X1–X5`):*
- `RB1` *(câu 1–5 – kiểm tra hồ sơ tồn tại và trạng thái `X1(1)`)*: truy vấn `db.findEmployee(id)` (`1`), chặn nếu không tồn tại (`2–3`) hoặc đã `"terminated"` (`4–5`).
- `RB2`, `RB4` *(câu 6–9 – thứ tự kiểm tra chức vụ `X1(2)` và lý do thanh lý `X5` khi `X2 = "valid"`)*: kiểm tra `emp.isManager` (`6–7`) rồi kiểm tra `emp.contractStatus === "valid" && !data.contractLiquidationReason` (`8–9`). Các bước kiểm tra Ngày thôi việc `X3`, Lý do thôi việc `X4`, độ dài `X5` và nút "Hủy" (`RB3`) thực hiện ở biểu mẫu trước khi gọi hàm.
- `RB5` *(câu 10–12 – cập nhật trạng thái và hợp đồng)*: cập nhật `{ workStatus: "terminated", terminatedOn }` (`10`), gọi `db.expireContracts(id)` (`11`) và trả thông báo thành công (`12`) *(mã rút gọn chưa lưu `reason`, `contractLiquidationReason` và gọi `expireContracts` không kiểm tra trạng thái HĐ)*.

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
    n4 -->|"Đ: đã thôi việc"| n5[5]
    n4 -->|"S: chưa thôi việc"| n6{6}
    n6 -->|"Đ: đang giữ chức vụ"| n7[7]
    n6 -->|"S: không giữ chức vụ"| n8{8}
    n8 -->|"Đ: HĐ còn hiệu lực, thiếu lý do thanh lý"| n9[9]
    n8 -->|"S: ngược lại"| n1012["10,11,12"]
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n1012 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* bốn lệnh `throw` (câu 3, 5, 7, 9) và lệnh `return` (câu 12) nằm trên năm nhánh khác nhau nên cần 5 đường. WB_UC1.33_01 đi đường thành công (2, 4, 6, 8 đều Sai); mỗi ca lỗi giữ các điểm đứng trước ở nhánh Sai và cho điểm ngay trước lệnh `throw` nhận Đúng (không tìm thấy, đã thôi việc, đang giữ chức vụ, HĐ còn hiệu lực mà thiếu lý do thanh lý). Đầu ra mong đợi là thông báo `throw` hoặc giá trị `return` ở cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.33_01 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 12 → end | `id` = Lê Hoàng Long; data = `{ terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "Thỏa thuận chấm dứt HĐ trước hạn" }` | "Đánh dấu thôi việc thành công"; `workStatus = "terminated"`, HĐ chuyển "expired" | Đúng như mong đợi |
| WB_UC1.33_03 | start → 1 → 2 → 3 → end | `id` = "00000000-0000-4000-8000-000000000000" | Lỗi "Không tìm thấy hồ sơ nhân sự" | Đúng như mong đợi |
| WB_UC1.33_04 | start → 1 → 2 → 4 → 5 → end | `id` = Nguyễn Thị Hoa (đã thôi việc); data = `{ terminatedOn: "2026-09-30", reason: "Nghỉ việc" }` | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." | Đúng như mong đợi |
| WB_UC1.33_05 | start → 1 → 2 → 4 → 6 → 7 → end | `id` = Nguyễn Văn An (Trưởng khoa); data = `{ terminatedOn: "2026-09-30", reason: "Nghỉ hưu" }` | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đúng như mong đợi |
| WB_UC1.33_06 | start → 1 → 2 → 4 → 6 → 8 → 9 → end | `id` = Lê Hoàng Long; data = `{ terminatedOn: "2026-09-30", reason: "Định cư nước ngoài" }` (không có lý do thanh lý) | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." | Đúng như mong đợi |

**Độ bao phủ C1 = 12/12 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.33_01, WB_UC1.33_03, WB_UC1.33_04, WB_UC1.33_05, WB_UC1.33_06}** (5 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca gốc WB_UC1.33_01 đi nhánh Sai ở cả 4 điểm quyết định; mỗi ca còn lại lật đúng một điểm sang Đúng: 2 (WB_UC1.33_03), 4 (WB_UC1.33_04), 6 (WB_UC1.33_05), 8 (WB_UC1.33_06).

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!emp` | WB_UC1.33_03 | WB_UC1.33_01, 04, 05, 06 |
| 4 | `emp.workStatus === "terminated"` | WB_UC1.33_04 | WB_UC1.33_01, 05, 06 |
| 6 | `emp.isManager` | WB_UC1.33_05 | WB_UC1.33_01, 06 |
| 8 | `emp.contractStatus === "valid" && !data.contractLiquidationReason` | WB_UC1.33_06 | WB_UC1.33_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.33_01 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 12 → end | `id` = Lê Hoàng Long; data có `terminatedOn`, `reason`, `contractLiquidationReason` | "Đánh dấu thôi việc thành công"; HĐ chuyển "expired" | Đúng như mong đợi |
| WB_UC1.33_03 | start → 1 → 2 → 3 → end | `id` = "00000000-0000-4000-8000-000000000000" | Lỗi "Không tìm thấy hồ sơ nhân sự" | Đúng như mong đợi |
| WB_UC1.33_04 | start → 1 → 2 → 4 → 5 → end | `id` = Nguyễn Thị Hoa (đã thôi việc) | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." | Đúng như mong đợi |
| WB_UC1.33_05 | start → 1 → 2 → 4 → 6 → 7 → end | `id` = Nguyễn Văn An (Trưởng khoa) | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đúng như mong đợi |
| WB_UC1.33_06 | start → 1 → 2 → 4 → 6 → 8 → 9 → end | `id` = Lê Hoàng Long; data không có `contractLiquidationReason` | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

*Kết luận C2:* bộ ca **{WB_UC1.33_01, WB_UC1.33_03, WB_UC1.33_04, WB_UC1.33_05, WB_UC1.33_06}** (5 ca) đạt C2 = 100%.

*Độ phức tạp cyclomatic* (trên đồ thị mục b): N = 12 đỉnh (start, 1, 2, 3, 4, 5, 6, 7, 8, 9, "10,11,12", end), E = 15 cạnh → **V(G) = E − N + 2 = 15 − 12 + 2 = 5**; đối chiếu: 4 điểm quyết định (2, 4, 6, 8) + 1 = 5.

*Các đường cơ sở:*

| Đường cơ sở | Đường đi | Cạnh mới | Ca |
|---|---|---|---|
| B1 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 12 → end | start→1, 1→2, 2→4, 4→6, 6→8, 8→"10,11,12", "10,11,12"→end | WB_UC1.33_01 |
| B2 | start → 1 → 2 → 3 → end | 2→3, 3→end | WB_UC1.33_03 |
| B3 | start → 1 → 2 → 4 → 5 → end | 4→5, 5→end | WB_UC1.33_04 |
| B4 | start → 1 → 2 → 4 → 6 → 7 → end | 6→7, 7→end | WB_UC1.33_05 |
| B5 | start → 1 → 2 → 4 → 6 → 8 → 9 → end | 8→9, 9→end | WB_UC1.33_06 |

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 8 tách thành **8a** `emp.contractStatus === "valid"` và **8b** `!data.contractLiquidationReason`; với `&&`, 8a Sai thì sang câu 10 luôn, không xét 8b.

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
    n6 -->|S| n8a{"8a: HĐ = valid"}
    n8a -->|Đ| n8b{"8b: !lý do thanh lý"}
    n8a -->|S| n1012["10,11,12"]
    n8b -->|Đ| n9[9]
    n8b -->|S| n1012
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n1012 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* với `&&`, 8b chỉ được xét khi 8a Đúng; WB_UC1.33_01 và WB_UC1.33_06 đều có HĐ còn hiệu lực (8a Đúng) nên 8a chưa nhận Sai, vì vậy cần thêm WB_UC1.33_02 cho nhân sự chưa có HĐ (8a Sai, không xét 8b).

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2 | `!emp` | WB_UC1.33_03 | WB_UC1.33_01, 02, 04, 05, 06 |
| 4 | `emp.workStatus === "terminated"` | WB_UC1.33_04 | WB_UC1.33_01, 02, 05, 06 |
| 6 | `emp.isManager` | WB_UC1.33_05 | WB_UC1.33_01, 02, 06 |
| 8a | `emp.contractStatus === "valid"` | WB_UC1.33_01, 06 | WB_UC1.33_02 |
| 8b | `!data.contractLiquidationReason` | WB_UC1.33_06 | WB_UC1.33_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.33_01 | start → 1 → 2 → 4 → 6 → 8a → 8b → 10 → 11 → 12 → end | `id` = Lê Hoàng Long; data có `contractLiquidationReason` | "Đánh dấu thôi việc thành công" | Đúng như mong đợi |
| WB_UC1.33_02 | start → 1 → 2 → 4 → 6 → 8a → 10 → 11 → 12 → end | `id` = Phạm Thị Dung (`contractStatus = "none"`); data = `{ terminatedOn: "2026-09-30", reason: "Không nhận việc" }` (không có lý do thanh lý) | "Đánh dấu thôi việc thành công"; không đòi lý do thanh lý | Đúng như mong đợi |
| WB_UC1.33_03 | start → 1 → 2 → 3 → end | `id` = "00000000-0000-4000-8000-000000000000" | Lỗi "Không tìm thấy hồ sơ nhân sự" | Đúng như mong đợi |
| WB_UC1.33_04 | start → 1 → 2 → 4 → 5 → end | `id` = Nguyễn Thị Hoa (đã thôi việc) | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." | Đúng như mong đợi |
| WB_UC1.33_05 | start → 1 → 2 → 4 → 6 → 7 → end | `id` = Nguyễn Văn An (Trưởng khoa) | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đúng như mong đợi |
| WB_UC1.33_06 | start → 1 → 2 → 4 → 6 → 8a → 8b → 9 → end | `id` = Lê Hoàng Long; data không có `contractLiquidationReason` | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."; nhân sự vẫn đang công tác | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (2, 4, 6, 8a, 8b đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.33_01, WB_UC1.33_02, WB_UC1.33_03, WB_UC1.33_04, WB_UC1.33_05, WB_UC1.33_06}** (6 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `id`, `data`; đỉnh `if` là đỉnh `Null`, biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 4, 6, 8, 10 (`throw`) và 13 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `id`, `data` – def tham số |
| 2 | `const emp = await db.findEmployee(id)` (câu 1) |
| 3 | `if (!emp)` (câu 2) |
| 4 | `throw new Error("Không tìm thấy hồ sơ nhân sự")` (câu 3) |
| 5 | `if (emp.workStatus === "terminated")` (câu 4) |
| 6 | `throw new Error("Nhân sự này đã được đánh dấu thôi việc trước đó.")` (câu 5) |
| 7 | `if (emp.isManager)` (câu 6) |
| 8 | `throw new Error("Vui lòng bãi nhiệm chức vụ …")` (câu 7) |
| 9 | `if (emp.contractStatus === "valid" && !data.contractLiquidationReason)` (câu 8) |
| 10 | `throw new Error("Nhân sự này vẫn còn hợp đồng …")` (câu 9) |
| 11 | `await db.updateEmployee(id, { workStatus: "terminated", terminatedOn: data.terminatedOn })` (câu 10) |
| 12 | `await db.expireContracts(id)` (câu 11) |
| 13 | `return { message: "Đánh dấu thôi việc thành công" }` (câu 12) |

```mermaid
flowchart TD
    n1["1: id, data"] --> n2["2: emp = findEmployee(id)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!emp"| n4(["4: throw"])
    n3 -->|"~(!emp)"| n5{"5: Null"}
    n5 -->|"workStatus = terminated"| n6(["6: throw"])
    n5 -->|"~(workStatus = terminated)"| n7{"7: Null"}
    n7 -->|"isManager"| n8(["8: throw"])
    n7 -->|"~isManager"| n9{"9: Null"}
    n9 -->|"contract = valid AND !reason"| n10(["10: throw"])
    n9 -->|"~(contract = valid AND !reason)"| n11["11: updateEmployee(id, … data.terminatedOn)"]
    n11 --> n12["12: expireContracts(id)"]
    n12 --> n13(["13: return"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {id, data} | {} |
| 2 | {emp} | {id} |
| 3 | {} | {} |
| 4 | {} | {} |
| 5 | {} | {} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {} | {} |
| 10 | {} | {} |
| 11 | {} | {id, data} |
| 12 | {} | {id} |
| 13 | {} | {} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `2→3`, `11→12`, `12→13` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (3, 4) | `!emp` | {emp} |
| (3, 5) | `~(!emp)` | {emp} |
| (5, 6) | `emp.workStatus === "terminated"` | {emp} |
| (5, 7) | `~(emp.workStatus === "terminated")` | {emp} |
| (7, 8) | `emp.isManager` | {emp} |
| (7, 9) | `~emp.isManager` | {emp} |
| (9, 10) | `emp.contractStatus === "valid" && !data.contractLiquidationReason` | {emp, data} |
| (9, 11) | `~(emp.contractStatus === "valid" && !data.contractLiquidationReason)` | {emp, data} |

*Các biến:* hàm có **3 biến** – `id`, `data` (tham số), `emp` (biến cục bộ), mỗi biến có đúng một def.

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | id | 1 | c-use đỉnh 2 | 1-2 |
| 2 | id | 1 | c-use đỉnh 11 | 1-2-3-5-7-9-11 |
| 3 | id | 1 | c-use đỉnh 12 | 1-2-3-5-7-9-11-12 |
| 4 | data | 1 | c-use đỉnh 11 | 1-2-3-5-7-9-11 |
| 5 | data | 1 | p-use cạnh (9, 10) | 1-2-3-5-7-9-10 |
| 6 | data | 1 | p-use cạnh (9, 11) | 1-2-3-5-7-9-11 |
| 7 | emp | 2 | p-use cạnh (3, 4) | 2-3-4 |
| 8 | emp | 2 | p-use cạnh (3, 5) | 2-3-5 |
| 9 | emp | 2 | p-use cạnh (5, 6) | 2-3-5-6 |
| 10 | emp | 2 | p-use cạnh (5, 7) | 2-3-5-7 |
| 11 | emp | 2 | p-use cạnh (7, 8) | 2-3-5-7-8 |
| 12 | emp | 2 | p-use cạnh (7, 9) | 2-3-5-7-9 |
| 13 | emp | 2 | p-use cạnh (9, 10) | 2-3-5-7-9-10 |
| 14 | emp | 2 | p-use cạnh (9, 11) | 2-3-5-7-9-11 |

Không biến nào bị gán lại và hàm không có vòng lặp, nên mọi đường trong bảng đều là def-clear; không có bất thường dòng dữ liệu. `emp` chỉ được dùng trong điều kiện (không có c-use); `data.terminatedOn` là c-use của `data` tại đỉnh 11.

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-5-7-9-11-12-13 (thôi việc thành công)
- **P2** = 1-2-3-4 (không tìm thấy hồ sơ)
- **P3** = 1-2-3-5-6 (đã thôi việc)
- **P4** = 1-2-3-5-7-8 (đang giữ chức vụ)
- **P5** = 1-2-3-5-7-9-10 (HĐ còn hiệu lực, thiếu lý do thanh lý)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `id` | {P1}: `P1` đi qua `1-2` (`def` tại `1` → `c-use` tại đỉnh `2`). | {P1}: `P1` đi thẳng tới cuối hàm nên chứa `1-2`, `1-2-3-5-7-9-11` và `1-2-3-5-7-9-11-12` tới cả 3 `c-use`. | không áp dụng – `id` không có `p-use` | {P1}: mỗi cặp `def–use` của `id` chỉ có 1 `du-path` duy nhất nằm trên `P1`. |
| `data` | {P1}: `P1` chứa `1-2-3-5-7-9-11`. | {P1}: `c-use` duy nhất ở đỉnh `11` nằm trên `P1`. | {P1, P5}: `(9, 11)` ở `P1`, `(9, 10)` chỉ ở `P5`. | {P1, P5}: phủ đủ `c-use` tại `11` và cả 2 nhánh `p-use` tại `9`. |
| `emp` | {P1}: `P1` chứa `2-3-5`. | không áp dụng – `emp` chỉ kiểm tra ở `if` (không có `c-use`) | {P1, P2, P3, P4, P5}: `(3, 4)` ở `P2`, `(5, 6)` ở `P3`, `(7, 8)` ở `P4`, `(9, 10)` ở `P5`, các cạnh Sai ở `P1`. | {P1, P2, P3, P4, P5}: mỗi cặp `def–use` của `emp` có 1 `du-path` duy nhất, trùng tập All-p-uses. |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `emp` ≠ ∅ ∧ `workStatus ≠ "terminated"` ∧ `~isManager` ∧ `~(contractStatus = "valid" ∧ !reason)` | `id` = Lê Hoàng Long (HĐ `valid`), có `contractLiquidationReason` |
| P2 | `!emp` | `id` không có trong CSDL |
| P3 | `emp` ≠ ∅ ∧ `workStatus = "terminated"` | `id` = Nguyễn Thị Hoa |
| P4 | `emp` ≠ ∅ ∧ `workStatus ≠ "terminated"` ∧ `isManager` | `id` = Nguyễn Văn An (Trưởng khoa) |
| P5 | `emp` ≠ ∅ ∧ `workStatus ≠ "terminated"` ∧ `~isManager` ∧ `contractStatus = "valid"` ∧ `!reason` | `id` = Lê Hoàng Long, không có `contractLiquidationReason` |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.33_01 | P1 | `id` = Lê Hoàng Long; data = `{ terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "Thỏa thuận chấm dứt HĐ trước hạn" }` | "Đánh dấu thôi việc thành công"; `updateEmployee`, `expireContracts` được gọi với `id` | Đúng như mong đợi | All-defs của cả 3 biến; All-c-uses của `id`, `data`; p-use (9, 11) |
| DF_UC1.33_02 | P2 | `id` = "00000000-0000-4000-8000-000000000000" | Lỗi "Không tìm thấy hồ sơ nhân sự" | Đúng như mong đợi | All-p-uses của `emp` (cạnh (3, 4)) |
| DF_UC1.33_03 | P3 | `id` = Nguyễn Thị Hoa | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." | Đúng như mong đợi | All-p-uses của `emp` (cạnh (5, 6)) |
| DF_UC1.33_04 | P4 | `id` = Nguyễn Văn An | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đúng như mong đợi | All-p-uses của `emp` (cạnh (7, 8)) |
| DF_UC1.33_05 | P5 | `id` = Lê Hoàng Long; data không có `contractLiquidationReason` | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." | Đúng như mong đợi | All-p-uses của `data`, `emp` (cạnh (9, 10)) |

*Kết luận dòng dữ liệu:* bộ 5 ca **{DF_UC1.33_01 … DF_UC1.33_05}** (trùng WB_UC1.33_01, 03, 04, 05, 06) đạt **All-du-paths** cho cả 3 biến `id`, `data`, `emp`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs. Ca WB_UC1.33_02 đi cùng đường P1 nên không cần cho dòng dữ liệu; nó chỉ cần cho C3 (8a Sai).

*Ghi chú đối chiếu đặc tả:* hàm `terminateEmployee` rút gọn ở câu 10 chỉ ghi `{ workStatus, terminatedOn }` (chưa lưu `reason`, `contractLiquidationReason`) và ở câu 11 luôn gọi `expireContracts(id)` bất kể `contractStatus`; các sai khác này được ghi nhận từ đặc tả trong phần kiểm thử đơn vị (`UT_UC1.33_01`, `UT_UC1.33_02`, phát hiện `BUG_UC1.33_01`, `BUG_UC1.33_02`).

---

**Tổng hợp kiểm thử hộp trắng – Ngô Quang Tùng (2351170631)**

| Use Case | Hàm | Số ca | C1 | C2 | C3 | Dòng dữ liệu |
|---|---|---|---|---|---|---|
| 1.29 Tìm kiếm hồ sơ nhân sự | `searchEmployees()` | 5 + 7 vòng lặp + 1 DF = 13 | 8/8 = 100% | 6/6 = 100% | 8/8 = 100% | V(G) = 4; 5 biến, 4 ca DF (3 trùng WB, 1 mới) – All-du-paths |
| 1.31 Thêm mới hồ sơ nhân sự | `createEmployee()` | 6 | 12/12 = 100% | 8/8 = 100% | 10/10 = 100% | V(G) = 5; 5 biến, 5 ca DF (trùng WB) – All-du-paths |
| 1.33 Đánh dấu thôi việc nhân sự | `terminateEmployee()` | 6 | 12/12 = 100% | 8/8 = 100% | 10/10 = 100% | V(G) = 5; 3 biến, 5 ca DF (trùng WB) – All-du-paths |
| **Tổng** | | **25** | | | | |

#### Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `terminateEmployee(id, data)`; mã kiểm thử nằm trong khối `describe("terminateEmployee …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function terminateEmployee(id, data) {
  const emp = await db.findEmployee(id);                           // 1
  if (!emp)                                                        // 2
    throw new Error("Không tìm thấy hồ sơ nhân sự");               // 3
  if (emp.workStatus === "terminated")                             // 4
    throw new Error("Nhân sự này đã được đánh dấu thôi việc trước đó."); // 5
  if (emp.isManager)                                               // 6
    throw new Error("Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."); // 7
  if (emp.contractStatus === "valid" && !data.contractLiquidationReason) // 8
    throw new Error("Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."); // 9
  await db.updateEmployee(id, { workStatus: "terminated", terminatedOn: data.terminatedOn }); // 10
  await db.expireContracts(id);                                    // 11
  return { message: "Đánh dấu thôi việc thành công" };             // 12
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `id`, `data` (`terminatedOn`, `reason`, `contractLiquidationReason`) và **giá trị do CSDL trả về** ở câu 1 (`db.findEmployee(id)`). Ba điểm quyết định câu 4, 6, 8a đều đọc thuộc tính của hồ sơ này (`workStatus`, `isManager`, `contractStatus`), nên chỉ cần stub `findEmployee` trả về đúng nhân sự mẫu là điều khiển được nhánh: `givenEmployees(...)` nhận danh sách nhân sự của CSDL mẫu (LONG – HĐ còn hiệu lực; DUNG – chưa có HĐ; HOA – đã thôi việc; AN – Trưởng khoa). *Đầu ra của đơn vị* là thông báo `return` ở câu 12 hoặc lỗi `throw` ở câu 3, 5, 7, 9; ngoài ra còn kiểm tra **tác dụng phụ** – câu 10 `db.updateEmployee` được gọi với đúng tham số (`workStatus: "terminated"`, `terminatedOn`) và câu 11 `db.expireContracts` được gọi, hoặc `updateEmployee` **không** được gọi khi hàm báo lỗi.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 2 `if (!emp)` | Đ | `id` không có trong stub `findEmployee` | Câu 3: lỗi "Không tìm thấy hồ sơ nhân sự"; `updateEmployee` không được gọi | UT_03 |
| | S | Stub `findEmployee` → một nhân sự mẫu | (đi tiếp câu 4) | UT_01, 02, 04, 05, 06 |
| Câu 4 `emp.workStatus === "terminated"` | Đ | Stub → HOA (`workStatus = "terminated"`) | Câu 5: lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó."; `updateEmployee` không được gọi | UT_04 |
| | S | Stub → nhân sự `working` / `pending` | (đi tiếp câu 6) | UT_01, 02, 05, 06 |
| Câu 6 `if (emp.isManager)` | Đ | Stub → AN (`isManager = true`) | Câu 7: lỗi "Vui lòng bãi nhiệm chức vụ …"; `updateEmployee` không được gọi | UT_05 |
| | S | Stub → nhân sự `isManager = false` | (đi tiếp câu 8) | UT_01, 02, 06 |
| Câu 8 `emp.contractStatus === "valid"` (8a) | S (8b không được xét) | Stub → DUNG (`contractStatus = "none"`); `data` không có lý do thanh lý | Câu 10–12: thành công; `updateEmployee(DUNG.id, …)`; theo đặc tả (HĐ "Chưa hợp đồng" giữ nguyên) `expireContracts` **không** được gọi | UT_02 |
| | Đ | Stub → LONG (`contractStatus = "valid"`) | (xét tiếp 8b) | UT_01, 06 |
| Câu 8 `!data.contractLiquidationReason` (8b) | Đ | LONG; `contractLiquidationReason = ""` | Câu 9: lỗi "Nhân sự này vẫn còn hợp đồng …"; `updateEmployee` không được gọi | UT_06 |
| | S | LONG; `contractLiquidationReason` = chuỗi 500 ký tự | Câu 10–12: `{ message: "Đánh dấu thôi việc thành công" }`; `expireContracts(LONG.id)`; theo đặc tả `updateEmployee(LONG.id, …)` phải chứa cả `reason` và `contractLiquidationReason` | UT_01 |

Sáu ca trên trùng đường đi với 6 ca hộp trắng WB_UC1.33_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Đầu ra mong đợi lấy theo **đặc tả** (bảng đầu vào → đầu ra của UC 1.33), không theo hành vi hiện tại của mã: ca thành công phải lưu Lý do thôi việc, Lý do thanh lý (UT_01) và chỉ kết thúc hợp đồng "Còn hiệu lực" / "Chờ gia hạn" (UT_02).

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.33 (CSDL mẫu và cột *Dữ liệu kiểm thử*); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.33_01–06). Nhân sự được chọn (X1) và trạng thái hợp đồng (X2) → hồ sơ do stub `findEmployee` trả về; Ngày thôi việc (X3) → `terminatedOn` (đổi sang `yyyy-mm-dd`); Lý do thôi việc (X4) → `reason`; Lý do thanh lý (X5) → `contractLiquidationReason` (`T×500` viết là `"T".repeat(500)`). Hàm `terminateEmployee` không kiểm tra X3, X4 và độ dài X5 (được kiểm tra ở biểu mẫu), không xử lý nút "Hủy", nên các ca hộp đen TC_UC1.33_02–07, 11 không có ca đơn vị tương ứng; TC_UC1.33_10 (Lý do thanh lý chỉ gồm khoảng trắng) tới hàm là chuỗi rỗng vì giao diện bỏ khoảng trắng hai đầu *(giả định)*, cùng nhánh với UT_06 nên không cài thêm; các ca thành công còn lại (TC_UC1.33_13–22) đi cùng đường với UT_01 / UT_02 nên không cài thêm. Nhánh "không tìm thấy hồ sơ" không xảy ra được từ giao diện (chỉ chọn được nhân sự đã có trên danh sách) nên dữ liệu của UT_03 **bổ sung từ hộp trắng**.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.33_01 | WB_UC1.33_01 (P1, 8a Đ) | TC_UC1.33_12 | `id = LONG.id`; `data = { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: T×500 }` | `findEmployee` → LONG (CB2025107, `working`, HĐ `valid`, không chức vụ) | `{ message: "Đánh dấu thôi việc thành công" }`; `expireContracts(LONG.id)`; `updateEmployee(LONG.id, …)` chứa `workStatus: "terminated"`, `terminatedOn: "2026-09-30"`, `reason: "Định cư nước ngoài"`, `contractLiquidationReason: T×500` | **Không đạt** – `expected "updateEmployee" to be called with arguments: [ 'e-107', ObjectContaining{…} ]` |
| UT_UC1.33_02 | WB_UC1.33_02 (P1, 8a S) | TC_UC1.33_23 | `id = DUNG.id`; `data = { terminatedOn: "2026-09-30", reason: "Không nhận việc" }` | `findEmployee` → DUNG (CB2025104, `pending`, HĐ `none`) | `{ message: "Đánh dấu thôi việc thành công" }`; `updateEmployee(DUNG.id, …)` chứa `workStatus: "terminated"`, `terminatedOn: "2026-09-30"`; `expireContracts` **không** được gọi (HĐ "Chưa hợp đồng" giữ nguyên) | **Không đạt** – `expected "expireContracts" to not be called at all, but actually been called 1 times` |
| UT_UC1.33_03 | WB_UC1.33_03 (P2) | – (bổ sung từ hộp trắng) | `id = "00000000-0000-4000-8000-000000000000"`; `data` = dữ liệu chuẩn | `findEmployee` chỉ biết 7 hồ sơ của CSDL mẫu → `undefined` | Lỗi "Không tìm thấy hồ sơ nhân sự"; `updateEmployee` không được gọi | Đạt |
| UT_UC1.33_04 | WB_UC1.33_04 (P3) | TC_UC1.33_01 | `id = HOA.id`; `data` = dữ liệu chuẩn (`"2026-09-30"`, `"Chuyển công tác theo nguyện vọng"`) | `findEmployee` → HOA (CB2025105, `terminated`) | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó."; `updateEmployee` không được gọi | Đạt |
| UT_UC1.33_05 | WB_UC1.33_05 (P4) | TC_UC1.33_08 | `id = AN.id`; `data = { terminatedOn: "2026-09-30", reason: "Nghỉ hưu" }` | `findEmployee` → AN (CB2025101, `isManager = true`) | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."; `updateEmployee` không được gọi | Đạt |
| UT_UC1.33_06 | WB_UC1.33_06 (P5) | TC_UC1.33_09 | `id = LONG.id`; `data = { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "" }` | `findEmployee` → LONG (HĐ `valid`) | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."; `updateEmployee` không được gọi | Đạt |

**d) Mã kiểm thử**

```ts
describe("terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự", () => {
  test("UT_UC1.33_01 Test_TerminateEmployee_ConHopDongCoLyDoThanhLy_ThanhCong", async () => {
    // Dữ liệu: TC_UC1.33_12 (Lý do thanh lý T×500)
    givenEmployees(LONG);

    const res = await terminateEmployee(LONG.id, { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài",
      contractLiquidationReason: "T".repeat(500) });

    expect(res).toEqual({ message: "Đánh dấu thôi việc thành công" });
    expect(db.expireContracts).toHaveBeenCalledWith(LONG.id);
    // Đặc tả UC 1.33: lưu Ngày, Lý do thôi việc và Lý do thanh lý
    expect(db.updateEmployee, "đặc tả: lưu Lý do thôi việc và Lý do thanh lý").toHaveBeenCalledWith(LONG.id, expect.objectContaining({
      workStatus: "terminated", terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "T".repeat(500) }));
  });

  test("UT_UC1.33_02 Test_TerminateEmployee_ChuaCoHopDong_ThanhCongKhongCanLyDoThanhLy", async () => {
    // Dữ liệu: TC_UC1.33_23
    givenEmployees(DUNG);

    const res = await terminateEmployee(DUNG.id, { terminatedOn: "2026-09-30", reason: "Không nhận việc" });

    expect(res).toEqual({ message: "Đánh dấu thôi việc thành công" });
    expect(db.updateEmployee).toHaveBeenCalledWith(DUNG.id, expect.objectContaining({ workStatus: "terminated", terminatedOn: "2026-09-30" }));
    // Đặc tả UC 1.33: HĐ ở trạng thái khác ("Chưa hợp đồng") giữ nguyên
    expect(db.expireContracts, "đặc tả: HĐ trạng thái khác giữ nguyên").not.toHaveBeenCalled();
  });

  test("UT_UC1.33_03 Test_TerminateEmployee_KhongTimThayHoSo_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.33_03): giao diện chỉ cho chọn hồ sơ đã có
    givenEmployees(...TAT_CA);

    await expect(terminateEmployee("00000000-0000-4000-8000-000000000000", { terminatedOn: "2026-09-30", reason: "Chuyển công tác theo nguyện vọng" }))
      .rejects.toThrow("Không tìm thấy hồ sơ nhân sự");
    expect(db.updateEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.33_04 Test_TerminateEmployee_DaThoiViec_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.33_01 (kèm dữ liệu chuẩn)
    givenEmployees(HOA);

    await expect(terminateEmployee(HOA.id, { terminatedOn: "2026-09-30", reason: "Chuyển công tác theo nguyện vọng" }))
      .rejects.toThrow("Nhân sự này đã được đánh dấu thôi việc trước đó.");
    expect(db.updateEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.33_05 Test_TerminateEmployee_DangGiuChucVu_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.33_08
    givenEmployees(AN);

    await expect(terminateEmployee(AN.id, { terminatedOn: "2026-09-30", reason: "Nghỉ hưu" }))
      .rejects.toThrow("Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc.");
    expect(db.updateEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.33_06 Test_TerminateEmployee_ConHopDongThieuLyDoThanhLy_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.33_09 (Lý do thanh lý để trống)
    givenEmployees(LONG);

    await expect(terminateEmployee(LONG.id, { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "" }))
      .rejects.toThrow("Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn.");
    expect(db.updateEmployee).not.toHaveBeenCalled();
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenEmployees(LONG | DUNG | HOA | AN)` quy định `db.findEmployee` trả về nhân sự nào của CSDL mẫu – chính thuộc tính của nhân sự đó (`workStatus`, `isManager`, `contractStatus`) quyết định nhánh ở câu 4, 6, 8a; `givenEmployees(...TAT_CA)` với `id` lạ làm `findEmployee` trả `undefined` (câu 2 Đ). `updateEmployee`, `expireContracts` là stub rỗng do `vi.mock`, chỉ dùng để ghi nhận lời gọi.
- **Act** (thực hiện) ← cột *Đầu vào (tham số)*: gọi `await terminateEmployee(id, data)` với ngày, lý do của ca hộp đen (chú thích `// Dữ liệu: TC_UC1.33_xx`); `contractLiquidationReason` rỗng hay có dữ liệu quyết định 8b.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: thông báo trả về ở câu 12 kiểm tra bằng `toEqual({ message: ... })`; lỗi ở câu 3, 5, 7, 9 kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc ghi CSDL ở câu 10, 11 kiểm tra bằng `toHaveBeenCalledWith(...)`, việc không ghi bằng `expect(db.updateEmployee).not.toHaveBeenCalled()`.

| Test | Arrange (lấy từ giá trị stub) | Act (lấy từ đầu vào) | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.33_01 | `givenEmployees(LONG)` → câu 2, 4, 6 S; HĐ `valid` → 8a Đ | `terminateEmployee(LONG.id, { …, contractLiquidationReason: "T".repeat(500) })` → 8b S | `toEqual({ message: "Đánh dấu thôi việc thành công" })`; `expireContracts` được gọi với `LONG.id`; `updateEmployee` được gọi với `(LONG.id, expect.objectContaining({ workStatus, terminatedOn, reason, contractLiquidationReason }))` theo đặc tả; thông điệp `"đặc tả: …"` giải thích khi test không đạt |
| UT_UC1.33_02 | `givenEmployees(DUNG)` → HĐ `none` → 8a S (8b không xét) | `terminateEmployee(DUNG.id, { terminatedOn, reason })` (không có lý do thanh lý) | `toEqual({ message: … })`; `updateEmployee` được gọi với `(DUNG.id, expect.objectContaining({ workStatus: "terminated", terminatedOn: "2026-09-30" }))`; `expect(db.expireContracts).not.toHaveBeenCalled()` theo đặc tả (HĐ "Chưa hợp đồng" giữ nguyên) |
| UT_UC1.33_03 | `givenEmployees(...TAT_CA)`; `id` không thuộc CSDL mẫu → `findEmployee` trả `undefined` → câu 2 Đ | `terminateEmployee("00000000-…", …)` | `rejects.toThrow` đúng thông báo câu 3; `updateEmployee` không được gọi |
| UT_UC1.33_04 | `givenEmployees(HOA)` → `terminated` → câu 4 Đ | `terminateEmployee(HOA.id, …)` | `rejects.toThrow` đúng thông báo câu 5; `updateEmployee` không được gọi |
| UT_UC1.33_05 | `givenEmployees(AN)` → `isManager` → câu 6 Đ | `terminateEmployee(AN.id, …)` | `rejects.toThrow` đúng thông báo câu 7; `updateEmployee` không được gọi |
| UT_UC1.33_06 | `givenEmployees(LONG)` → 8a Đ | `terminateEmployee(LONG.id, { …, contractLiquidationReason: "" })` → 8b Đ | `rejects.toThrow` đúng thông báo câu 9; `updateEmployee` không được gọi |

##### Tổng hợp kiểm thử đơn vị của thành viên

**a) Kết quả chạy Vitest**

```text
 ✓ UT_UC1.29_01 Test_SearchEmployees_KhopHoTen_TraVe1HoSo 5ms
 ✓ UT_UC1.29_02 Test_SearchEmployees_TuKhoaRong_BaoLoi 4ms
 ✓ UT_UC1.29_03 Test_SearchEmployees_DonViKhongCoHoSo_TraVeRong 1ms
 ✓ UT_UC1.29_04 Test_SearchEmployees_KhongKhopTenVaMa_TraVeRong 0ms
 ✓ UT_UC1.29_05 Test_SearchEmployees_KhopMaCanBo_TraVe1HoSo 0ms
 × UT_UC1.29_06 Test_SearchEmployees_TuKhoaChuThuong_VanTimThay 30ms
   → đặc tả X1: không phân biệt hoa thường:
     expected { total: +0, items: [] } to deeply equal { total: 2, items: [ { …(7) }, …(1) ] }
 × UT_UC1.29_07 Test_SearchEmployees_TuKhoaChiKhoangTrang_BaoLoi 7ms
   → promise resolved "{ total: +0, items: [] }" instead of rejecting
 ✓ UT_UC1.29_tcl0 Test_SearchEmployees_VongLap_0_HoSo 1ms
 ✓ UT_UC1.29_tcl1 Test_SearchEmployees_VongLap_1_HoSo 1ms
 ✓ UT_UC1.29_tcl2 Test_SearchEmployees_VongLap_2_HoSo 0ms
 ✓ UT_UC1.29_tclk Test_SearchEmployees_VongLap_3_HoSo 0ms
 ✓ UT_UC1.29_tcl(n-1) Test_SearchEmployees_VongLap_4_HoSo 0ms
 ✓ UT_UC1.29_tcln Test_SearchEmployees_VongLap_5_HoSo 0ms
 ✓ UT_UC1.29_tcl(n+1) Test_SearchEmployees_VongLap_6_HoSo 0ms
 ✓ UT_UC1.31_01 Test_CreateEmployee_DuLieuHopLeCoDonVi_TaoThanhCong 3ms
 ✓ UT_UC1.31_02 Test_CreateEmployee_ThieuCCCD_BaoLoi 1ms
 ✓ UT_UC1.31_03 Test_CreateEmployee_CCCD11ChuSo_BaoLoi 1ms
 ✓ UT_UC1.31_04 Test_CreateEmployee_CCCDDaTonTai_BaoLoi 1ms
 ✓ UT_UC1.31_05 Test_CreateEmployee_KhongChonDonVi_TaoThanhCong 1ms
 ✓ UT_UC1.31_06 Test_CreateEmployee_DonViKhongTonTai_BaoLoi 1ms
 × UT_UC1.31_07 Test_CreateEmployee_CCCDCoChuCai_BaoLoi 3ms
   → promise resolved "{ id: 'e-new', …(9) }" instead of rejecting
 × UT_UC1.31_08 Test_CreateEmployee_HoTenCoChuSo_BaoLoi 2ms
   → promise resolved "{ id: 'e-new', …(9) }" instead of rejecting
 × UT_UC1.31_09 Test_CreateEmployee_EmailSaiDinhDang_BaoLoi 2ms
   → promise resolved "{ id: 'e-new', …(9) }" instead of rejecting
 × UT_UC1.33_01 Test_TerminateEmployee_ConHopDongCoLyDoThanhLy_ThanhCong 6ms
   → đặc tả: lưu Lý do thôi việc và Lý do thanh lý:
     expected "updateEmployee" to be called with arguments: [ 'e-107', ObjectContaining{…} ]
 × UT_UC1.33_02 Test_TerminateEmployee_ChuaCoHopDong_ThanhCongKhongCanLyDoThanhLy 2ms
   → đặc tả: HĐ trạng thái khác giữ nguyên:
     expected "expireContracts" to not be called at all, but actually been called 1 times
 ✓ UT_UC1.33_03 Test_TerminateEmployee_KhongTimThayHoSo_BaoLoi 2ms
 ✓ UT_UC1.33_04 Test_TerminateEmployee_DaThoiViec_BaoLoi 1ms
 ✓ UT_UC1.33_05 Test_TerminateEmployee_DangGiuChucVu_BaoLoi 1ms
 ✓ UT_UC1.33_06 Test_TerminateEmployee_ConHopDongThieuLyDoThanhLy_BaoLoi 2ms
 Test Files  1 failed (1)
      Tests  7 failed | 22 passed (29)
   Duration  2.51s
```

**b) Độ bao phủ trên mã rút gọn**

```text
------------------------|---------|----------|---------|---------
File                    | % Stmts | % Branch | % Funcs | % Lines
------------------------|---------|----------|---------|---------
employees.service.ts    |     100 |      100 |     100 |     100
------------------------|---------|----------|---------|---------
```

Công cụ xác nhận bộ test đạt **100% câu lệnh (C1)** và **100% nhánh (C2)**, khớp với kết quả tính tay ở phần hộp trắng. C3 = 100% được bảo đảm vì các ca phủ điều kiện con ở phần hộp trắng (UT_UC1.29_01/05 cho 6a/6b, UT_UC1.31_02/03 cho 1a/1b, UT_UC1.33_01/02 cho 8a) đều đã được cài thành test.

**c) Sai khác giữa mã rút gọn và đặc tả**

Các mã lỗi dưới đây ghi nhận hành vi của hàm rút gọn khi chạy với stub; chưa xác nhận lỗi trên HRMS. Các ca kiểm thử thiết kế từ đặc tả tập trung vào những quy tắc cốt lõi ở tầng xử lý (`employees.service.ts`), còn toàn bộ ràng buộc kiểm tra trường trên biểu mẫu đầy đủ được kiểm thử ở phần Hộp đen và Tự động.

| Mã lỗi (ca phát hiện) | Mô tả và nguyên nhân | Đề xuất sửa |
| :--- | :--- | :--- |
| BUG_UC1.29_01<br>(UT_UC1.29_06, dữ liệu TC_UC1.29_06) | Tìm `"nguyễn"` (chữ thường) **không ra** hồ sơ nào, trong khi "Nguyễn Văn An" và "Nguyễn Thị Hoa" phải được tìm thấy. Đặc tả X1 của UC 1.29 yêu cầu so khớp Họ tên không phân biệt hoa thường. *Nguyên nhân:* Câu 6 dùng `includes` phân biệt hoa thường. | Câu 6 chuyển cả họ tên và từ khóa về chữ thường (`toLowerCase()`) trước khi so khớp |
| BUG_UC1.29_02<br>(UT_UC1.29_07, dữ liệu TC_UC1.29_10) | Tìm `"   "` (chỉ gồm khoảng trắng) **không báo lỗi**, trả về `{ total: 0, items: [] }` thay vì `"Vui lòng nhập từ khóa tìm kiếm"`. Đặc tả X1/RB1 giả định chuỗi chỉ khoảng trắng coi như để trống. *Nguyên nhân:* Câu 1 chỉ kiểm tra `!keyword`, không `trim()`. | Chuẩn hóa `const kw = (keyword ?? "").trim()` trước câu 1 và kiểm tra `!kw` |
| BUG_UC1.31_01<br>(UT_UC1.31_07, dữ liệu TC_UC1.31_08) | Tạo được hồ sơ với CCCD **có chữ cái** (`00108501239A`). Đặc tả X4 của UC 1.31 yêu cầu CCCD chỉ gồm đúng 12 chữ số. *Nguyên nhân:* Câu 1 chỉ kiểm tra độ dài `nationalId.length !== 12`. | Câu 1 kiểm tra bằng biểu thức `/^\d{12}$/` thay cho kiểm tra độ dài |
| BUG_UC1.31_02<br>(UT_UC1.31_08, dữ liệu TC_UC1.31_03) | Tạo được hồ sơ với Họ tên **có chữ số** (`"Lê Hoàng Long 2"`). Đặc tả X1 yêu cầu Họ tên chỉ gồm chữ cái và khoảng trắng. *Nguyên nhân:* `createEmployee` chưa kiểm tra định dạng `data.fullName`. | Trước câu 1 kiểm tra `data.fullName` chỉ gồm chữ cái (Unicode) và khoảng trắng |
| BUG_UC1.31_03<br>(UT_UC1.31_09, dữ liệu TC_UC1.31_12) | Tạo được hồ sơ với Email **sai định dạng** (`"long.lh@"`). Đặc tả X5 yêu cầu Email đúng dạng `tên@tên-miền`. *Nguyên nhân:* `createEmployee` chưa kiểm tra định dạng `data.email`. | Kiểm tra `!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email ?? "")` trước khi truy vấn CSDL |
| BUG_UC1.33_01<br>(UT_UC1.33_01, dữ liệu TC_UC1.33_12) | Thôi việc thành công nhưng **không lưu Lý do thôi việc và Lý do thanh lý hợp đồng**. Đặc tả UC 1.33 (bảng đầu vào → đầu ra) yêu cầu lưu Ngày, Lý do thôi việc và Lý do thanh lý. *Nguyên nhân:* Câu 10 chỉ ghi `{ workStatus, terminatedOn }`. | Câu 10 ghi thêm `reason`, `contractLiquidationReason` |
| BUG_UC1.33_02<br>(UT_UC1.33_02, dữ liệu TC_UC1.33_23) | Nhân sự "Chưa hợp đồng" (cũng như HĐ "Hết hiệu lực") vẫn bị gọi kết thúc hợp đồng. Đặc tả RB / bảng đầu ra: chỉ HĐ "Còn hiệu lực" hoặc "Chờ gia hạn" chuyển "Hết hiệu lực", trạng thái khác giữ nguyên. *Nguyên nhân:* Câu 11 `expireContracts(id)` chạy với mọi nhân sự, không xét `contractStatus`. *(Lưu ý: ngay cả khi tầng CSDL có thể tự lọc khi cập nhật, tầng xử lý nghiệp vụ vẫn cần kiểm tra điều kiện theo đặc tả để tránh gọi dư.)* | Chỉ gọi `expireContracts` khi `contractStatus` là `valid` hoặc `renewal` |

*Đề xuất sửa mã* (chưa áp dụng vào mã rút gọn; nhóm không sửa mã nguồn đơn vị được kiểm thử, các test trên giữ trạng thái "Không đạt" để làm bằng chứng lỗi). Sau khi sửa như dưới đây, cả 7 test đang không đạt được kỳ vọng sẽ đạt; cần chạy lại bộ kiểm thử đơn vị của phân hệ để xác nhận:

```ts
// searchEmployees – câu 1, 6 (BUG_UC1.29_02, BUG_UC1.29_01)
const kw = (keyword ?? "").trim();                                 // 1
if (!kw)
  throw new Error("Vui lòng nhập từ khóa tìm kiếm");               // 2
// ...
if (emp.fullName.toLowerCase().includes(kw.toLowerCase()) || emp.staffCode === kw) // 6

// createEmployee – kiểm tra đầu vào & câu 1 (BUG_UC1.31_02, BUG_UC1.31_03, BUG_UC1.31_01)
if (!/^[\p{L}\s]+$/u.test((data.fullName ?? "").trim()))
  throw new Error("Họ tên chỉ được chứa chữ cái và khoảng trắng");
if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email ?? ""))
  throw new Error("Email không hợp lệ");
if (!/^\d{12}$/.test(data.nationalId ?? ""))                       // 1
  throw new Error("Số CCCD/CMND không hợp lệ");                    // 2

// terminateEmployee – câu 10, 11 (BUG_UC1.33_01, BUG_UC1.33_02)
await db.updateEmployee(id, { workStatus: "terminated", terminatedOn: data.terminatedOn,
  reason: data.reason, contractLiquidationReason: data.contractLiquidationReason });       // 10
if (emp.contractStatus === "valid" || emp.contractStatus === "renewal")
  await db.expireContracts(id);                                                          // 11
```

**Tổng hợp kiểm thử đơn vị – Ngô Quang Tùng (2351170631)**

| Use Case | Đơn vị (hàm) | Số test | Đạt | Không đạt | Bao phủ câu lệnh / nhánh |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1.29 Tìm kiếm hồ sơ nhân sự | `searchEmployees()` | 7 + 7 vòng lặp = 14 | 12 | 2 | 100% / 100% |
| 1.31 Thêm mới hồ sơ nhân sự | `createEmployee()` | 9 | 6 | 3 | 100% / 100% |
| 1.33 Đánh dấu thôi việc nhân sự | `terminateEmployee()` | 6 | 4 | 2 | 100% / 100% |
| **Tổng** | | **29** | **22** | **7** | |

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
