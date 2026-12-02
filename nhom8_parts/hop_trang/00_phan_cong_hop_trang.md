# Kiểm thử hộp trắng – Bảng phân công và phương pháp

Mỗi thành viên trình bày phần hộp trắng bên trong 3 Use Case được phân công. **Đơn vị phân tích là từng hàm, không phải toàn bộ luồng của Use Case.** Mỗi đồ thị và bộ ca chỉ áp dụng cho hàm được nêu ở đầu mục. Phần này phân tích **mã được in và đánh số câu lệnh trong từng UC** (**mã đầy đủ theo đặc tả** với cả 12 UC). Đây cũng là đối tượng chạy Vitest, không phải mã thực thi của backend HRMS. API được nêu để xác định chức năng tương ứng. Lời gọi `db.xxx()` được biểu diễn tại chỗ gọi, không ghép thân hàm được gọi vào đồ thị. Kết luận độ đo chỉ áp dụng cho hàm được trình bày.

| Thành viên | Phân hệ phụ trách | Use Case | Kỹ thuật kiểm thử |
| :--- | :--- | :--- | :--- |
| **Nguyễn Hồng Phúc** | Quản lý Tài khoản & Biến động Nhân sự | UC 1.5, 1.6, 1.7 | CFG, C1, C2, C3, đường cơ sở, dòng dữ liệu |
| **Nguyễn Hải Ninh** | Cơ cấu Tổ chức | UC 1.8, 1.10, 1.12 | CFG, C1, C2, C3, đường cơ sở, kiểm thử vòng lặp, dòng dữ liệu |
| **Ngô Quang Tùng** | Hồ sơ Nhân sự & Thôi việc | UC 1.29, 1.31, 1.33 | CFG, C1, C2, C3, đường cơ sở, kiểm thử vòng lặp, dòng dữ liệu |
| **Ngô Đức Nam Khánh** | Hợp đồng Lao động | UC 1.25, 1.27, 1.28 | CFG, C1, C2, C3, đường cơ sở, dòng dữ liệu |
| **Tổng** | | **12 Use Case** | |

**Phương pháp chung**

- **Đồ thị dòng điều khiển (CFG):** đánh số từng câu lệnh của hàm; các câu lệnh tuần tự liền nhau gộp thành một đỉnh; mọi lệnh `return` / `throw` nối về **một** đỉnh `end`. Số đỉnh N tính cả `start` và `end`.
- **Độ phức tạp:** V(G) = E − N + 2 = số điểm quyết định + 1 = số đường cơ sở.
- **Độ đo:** **C1** – mỗi câu lệnh chạy ít nhất một lần; **C2** – mỗi điểm quyết định đi cả nhánh Đúng và Sai; **C3** – mỗi điều kiện con của điều kiện phức hợp (`&&`, `||`) nhận cả Đúng và Sai. CFG cho C3 tách điều kiện con theo đánh giá tắt.
- **Trình bày cho mỗi Use Case:** mã nguồn đánh số → CFG ứng với C1 và C2 → C1: cách sinh ca kiểm thử + bảng ca kiểm thử → C2: cách sinh ca kiểm thử + bảng điểm quyết định (ca nào phủ nhánh Đúng / Sai) + bảng ca kiểm thử → CFG ứng với C3 (tách điều kiện con) → C3: cách sinh ca kiểm thử + bảng điều kiện con + bảng ca kiểm thử. Đánh mã từng ca và ghi đường đi từ `start` đến `end`. Đầu vào được chọn theo điều kiện của các nhánh trên đường đó; đầu ra mong đợi được suy từ mã. Dữ liệu mẫu chỉ dùng để thiết lập trạng thái trước khi gọi hàm, không phải căn cứ để sinh ca hộp trắng.
- **Kết luận từng độ đo:** sau bảng ca kiểm thử của mỗi độ đo C1, C2, C3 có một dòng *Kết luận* chốt bộ ca kiểm thử đạt độ đo đó.
- **Kiểm thử dòng dữ liệu:** đồ thị dòng dữ liệu vẽ **mỗi câu lệnh một đỉnh** (không gộp), đỉnh 1 là def của tham số, đỉnh `if` / vòng lặp là đỉnh `Null` (biến trong điều kiện ghi ở p-use của cạnh ra). Lập **Bảng 1 – def và c-use của các đỉnh** và **Bảng 2 – điều kiện và p-use của các cạnh**; liệt kê các cặp def – use và du-path của **từng biến**; chọn complete-path; với từng biến chỉ ra bộ đường đạt **All-defs, All-c-uses, All-p-uses, All-du-paths** và giải thích vì sao; viết hệ điều kiện trên các cạnh của đường để tìm đầu vào, rồi lập bảng ca kiểm thử dòng dữ liệu `DF1, DF2…`.
- **Kiểm thử vòng lặp:** với hàm có vòng lặp, sinh thêm 7 trường hợp số lần lặp `0, 1, 2, k, n−1, n, n+1`.
- **Quy ước bảng:** trong phạm vi từng UC, mã ca dòng điều khiển `Tc1, Tc2…`, dòng dữ liệu `DF1, DF2…`, vòng lặp `tcl0 … tcl(n+1)`; mọi bảng ca kiểm thử gồm các cột *TT, Đường đi, Đầu vào, Đầu ra mong đợi, Đầu ra thực tế*.

**Cơ sở lựa chọn phương pháp hộp trắng**

| Đặc điểm trong mã nguồn | Phương pháp / độ đo |
| :--- | :--- |
| Chuỗi câu lệnh, có `return` / `throw` ở nhiều nơi | C1 – mọi câu lệnh chạy ít nhất một lần |
| Có điểm quyết định `if` | C2 – mỗi điểm quyết định đi cả nhánh Đúng và Sai; đường cơ sở với số đường = V(G) |
| Điều kiện phức hợp nối bằng `&&`, `\|\|` | C3 – tách điều kiện con, mỗi điều kiện con nhận cả Đúng và Sai |
| Có vòng lặp `for`, `while` | Kiểm thử vòng lặp 7 trường hợp `0, 1, 2, k, n−1, n, n+1` |
| Biến được gán rồi dùng ở nhiều nơi (tham số, kết quả truy vấn CSDL) | Kiểm thử dòng dữ liệu – All-defs, All-uses, All-du-paths theo từng biến |

**So sánh với hộp đen:** hộp đen dựa vào đặc tả (phân vùng tương đương, giá trị biên, bảng quyết định, chuyển trạng thái); hộp trắng dựa vào cấu trúc mã (điểm quyết định, điều kiện phức hợp, vòng lặp, việc gán và sử dụng biến).
