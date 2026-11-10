# Bảng phân công thành viên

Mỗi thành viên phụ trách đặc tả và thiết kế ca kiểm thử hộp đen cho **3 Use Case**, mỗi Use Case 5 ca kiểm thử.

| Thành viên | Phân hệ phụ trách | Use Case | Kỹ thuật kiểm thử | Số ca kiểm thử |
| :--- | :--- | :--- | :--- | :---: |
| **Nguyễn Hồng Phúc** | Xác thực & Phân quyền | UC 1.3, 1.5, 1.7 | Bảng quyết định, EP, BVA, Chuyển trạng thái | 15 |
| **Nguyễn Hải Ninh** | Cơ cấu Tổ chức | UC 1.8, 1.10, 1.12 | EP, BVA, Bảng quyết định | 15 |
| **Ngô Quang Tùng** | Hồ sơ Nhân sự & Thôi việc | UC 1.29, 1.31, 1.33 | EP, BVA, Bảng quyết định | 15 |
| **Ngô Đức Nam Khánh** | Hợp đồng Lao động | UC 1.25, 1.27, 1.28 | Bảng quyết định, BVA, Chuyển trạng thái | 15 |
| **Tổng** | | **12 Use Case** | | **60** |

**Cơ sở lựa chọn kỹ thuật kiểm thử hộp đen**

Kỹ thuật được chọn theo **mức chi tiết của đặc tả**: mỗi Use Case có bảng *Ràng buộc dữ liệu (Business Rules)* đi kèm đặc tả, và mục *a) Phân tích đặc tả và lựa chọn kỹ thuật* trong bảng ca kiểm thử chỉ rõ chi tiết nào dẫn tới kỹ thuật nào, theo bảng sau.

| Đặc tả cần nêu rõ | Ví dụ trong đặc tả | Kỹ thuật áp dụng |
| :--- | :--- | :--- |
| Trường dữ liệu chia được thành nhóm giá trị được chấp nhận và nhóm bị từ chối (bắt buộc / để trống, đúng / sai định dạng, tồn tại / không tồn tại, trùng / không trùng) | Email đúng định dạng và duy nhất; hồ sơ nhân sự tồn tại | Phân vùng tương đương |
| Ràng buộc so sánh trên miền **có thứ tự** với cận cụ thể: độ dài chuỗi, số lượng, số tiền, ngày, thời hạn | `8 ≤ độ dài mật khẩu ≤ 20`; `12 ≤ thời hạn ≤ 36 tháng` | Phân tích giá trị biên |
| Nhiều điều kiện logic mà tổ hợp Đúng/Sai của chúng quyết định hành động hoặc thông báo khác nhau | Mật khẩu hiện tại đúng **và** đạt quy tắc **và** xác nhận khớp → đổi thành công | Bảng quyết định |
| Đối tượng có **vòng đời**: các trạng thái và sự kiện làm chuyển trạng thái | Tài khoản Hoạt động ↔ Bị khóa; hợp đồng Chưa có hiệu lực → Còn hiệu lực → Hết hiệu lực | Sơ đồ chuyển trạng thái |

**Ràng buộc như thế nào thì có giá trị biên**

- Ràng buộc phải là phép so sánh `<`, `≤`, `>`, `≥` trên miền **có thứ tự** và có **bước nhỏ nhất** xác định (1 ký tự, 1 đơn vị, 1 ngày, 1 tháng). Trường không có thứ tự (danh sách chọn, vai trò, trạng thái, Đúng/Sai, mã tham chiếu) chỉ phân vùng tương đương, không có biên.
- Khoảng **đóng** `a ≤ x ≤ b`: `min = a`, `max = b`. Khoảng **mở** `a < x < b`: `min = a + bước`, `max = b − bước`. Từ đó `min- = min − bước`, `min+ = min + bước`, `max- = max − bước`, `max+ = max + bước`, `nom` ≈ `(min + max) / 2`.
- Ràng buộc **một phía** (chỉ có `x ≥ a` hoặc ngày sau một mốc) chỉ cho biên ở phía đó; phía còn lại là biên mở, phải giả định giới hạn và ghi rõ trong bảng ràng buộc.
- Số ca theo số biến có biên n: biên thường **4n + 1**, biên mạnh **6n** (thêm `min-`, `max+`), biên tổ hợp **5ⁿ**, tổ hợp mạnh **7ⁿ**. Khi thử biên của một biến, các biến còn lại giữ giá trị hợp lệ.

**Từ ràng buộc đến số ca kiểm thử**

Mỗi bảng ca kiểm thử hộp đen có mục *Từ ràng buộc đến số ca kiểm thử* tính số ca theo 3 bước:

1. **Mỗi ràng buộc sinh bao nhiêu lần thử:** phân vùng tương đương – mỗi lớp là một giá trị đầu vào cần thử; giá trị biên – 4n + 1 (thường) hoặc 6n (mạnh) giá trị; bảng quyết định – mỗi luật một lần thử; chuyển trạng thái – mỗi chuyển hợp lệ và mỗi sự kiện không hợp lệ một lần thử. Mỗi lần thử ghi rõ **đầu vào** và **đầu ra mong đợi**.
2. **Gộp và loại trùng:** các lớp **hợp lệ** ghép chung vào ít lần nhập nhất; mỗi lớp **không hợp lệ** thử riêng một lần để biết lỗi do đâu; giá trị biên trùng với lớp tương đương đã có (ví dụ độ dài 0 = để trống) không tính thêm.
3. **Gộp lần thử thành ca kiểm thử:** các lần thử cùng **bước thực hiện** và cùng **loại đầu ra** gộp thành một ca; mỗi lần thử là một dòng "Lần k" trong cột dữ liệu.

**Đặc tả chi tiết chức năng**

Ngoài bảng đặc tả Use Case, mỗi chức năng có mục *Đặc tả chi tiết chức năng* gồm: mục đích nghiệp vụ, phạm vi, thứ tự xử lý; bảng **các trường dữ liệu đầu vào** (kiểu, bắt buộc, miền giá trị / định dạng, mặc định, ví dụ, quy tắc áp dụng); bảng **ràng buộc giữa các trường**; bảng **đầu ra** theo từng tình huống (thông báo trên giao diện và dữ liệu thay đổi trong hệ thống).

# II. ĐẶC TẢ CA SỬ DỤNG
