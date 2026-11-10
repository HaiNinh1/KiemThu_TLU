# Kiểm thử hộp trắng – Bảng phân công và phương pháp

Mỗi thành viên phụ trách thiết kế ca kiểm thử hộp trắng cho **3 Use Case** đã được phân công ở phần kiểm thử hộp đen. Đối tượng kiểm thử là **hàm xử lý nghiệp vụ phía máy chủ** (backend Express) của từng Use Case. Để dễ trình bày, mỗi hàm được **rút gọn**: chỉ giữ các bước kiểm tra dữ liệu và rẽ nhánh chính, phần truy vấn CSDL viết gọn thành lời gọi `db.xxx()`.

| Thành viên | Phân hệ phụ trách | Use Case | Kỹ thuật kiểm thử | Tệp tài liệu |
| :--- | :--- | :--- | :--- | :--- |
| **Nguyễn Hồng Phúc** | Xác thực & Phân quyền | UC 1.3, 1.5, 1.7 | CFG, C1, C2, C3, đường cơ sở | `NguyenHongPhuc_KiemThuHopTrang.md` |
| **Nguyễn Hải Ninh** | Cơ cấu Tổ chức | UC 1.8, 1.10, 1.12 | CFG, C1, C2, C3, đường cơ sở, kiểm thử vòng lặp | `NguyenHaiNinh_KiemThuHopTrang.md` |
| **Ngô Quang Tùng** | Hồ sơ Nhân sự & Thôi việc | UC 1.29, 1.31, 1.33 | CFG, C1, C2, C3, đường cơ sở | `NgoQuangTung_KiemThuHopTrang.md` |
| **Ngô Đức Nam Khánh** | Hợp đồng Lao động | UC 1.25, 1.27, 1.28 | CFG, C1, C2, C3, đường cơ sở | `NgoDucNamKhanh_KiemThuHopTrang.md` |
| **Tổng** | | **12 Use Case** | | |

**Phương pháp chung**

- **Đồ thị dòng điều khiển (CFG):** đánh số từng câu lệnh của hàm; các câu lệnh tuần tự liền nhau gộp thành một đỉnh; mọi lệnh `return` / `throw` nối về **một** đỉnh `end`. Số đỉnh N tính cả `start` và `end`.
- **Độ phức tạp:** V(G) = E − N + 2 = số điểm quyết định + 1 = số đường cơ sở.
- **Độ đo:** **C1** – mỗi câu lệnh chạy ít nhất một lần; **C2** – mỗi điểm quyết định đi cả nhánh Đúng và Sai; **C3** – mỗi điều kiện con của điều kiện phức hợp (`&&`, `||`) nhận cả Đúng và Sai. CFG cho C3 tách điều kiện con theo đánh giá tắt.
- **Cách sinh ca kiểm thử cho từng độ đo:** (1) chọn đường đi phủ thêm phần **chưa phủ** của độ đo (câu lệnh với C1, nhánh Đ/S với C2, giá trị Đ/S của điều kiện con với C3); (2) viết **điều kiện đường đi** – giá trị mà mỗi điểm quyết định / điều kiện con trên đường phải nhận; (3) giải điều kiện đó ra **đầu vào** cụ thể (tham số của hàm và dữ liệu có sẵn trong CSDL); (4) chạy tay theo mã để có **đầu ra mong đợi** (giá trị `return` hoặc thông báo `throw`). Mỗi độ đo có một bảng *Cách sinh ca kiểm thử* ghi đủ 4 bước này cho từng ca.
- **Kiểm thử vòng lặp:** với hàm có vòng lặp, sinh thêm 7 trường hợp số lần lặp `0, 1, 2, k, n−1, n, n+1`.
- **Quy ước bảng:** mã ca `WB_UC1.N_xx`; cột *Ghi chú* ghi kết quả (Đạt / Không đạt).

**Cơ sở lựa chọn phương pháp hộp trắng**

| Đặc điểm trong mã nguồn | Phương pháp / độ đo |
| :--- | :--- |
| Chuỗi câu lệnh, có `return` / `throw` ở nhiều nơi | C1 – mọi câu lệnh chạy ít nhất một lần |
| Có điểm quyết định `if` | C2 – mỗi điểm quyết định đi cả nhánh Đúng và Sai; đường cơ sở với số đường = V(G) |
| Điều kiện phức hợp nối bằng `&&`, `\|\|` | C3 – tách điều kiện con, mỗi điều kiện con nhận cả Đúng và Sai |
| Có vòng lặp `for`, `while` | Kiểm thử vòng lặp 7 trường hợp `0, 1, 2, k, n−1, n, n+1` |

**So sánh với hộp đen:** hộp đen dựa vào đặc tả (phân vùng tương đương, giá trị biên, bảng quyết định, chuyển trạng thái); hộp trắng dựa vào cấu trúc mã (điểm quyết định, điều kiện phức hợp, vòng lặp).
