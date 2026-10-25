# Kiểm thử hộp trắng – Bảng phân công và phương pháp

Mỗi thành viên phụ trách thiết kế ca kiểm thử hộp trắng cho **3 Use Case** đã được phân công ở phần kiểm thử hộp đen. Đối tượng kiểm thử là **hàm xử lý nghiệp vụ phía máy chủ** (backend Express + Drizzle ORM, thư mục `apps/backend/src/modules`) hiện thực từng Use Case.

| Thành viên | Phân hệ phụ trách | Use Case | Kỹ thuật kiểm thử | Tệp tài liệu |
| :--- | :--- | :--- | :--- | :--- |
| **Nguyễn Hồng Phúc** | Xác thực & Phân quyền | UC 1.3, 1.5, 1.7 | CFG, C1, C2, C3, đường cơ sở | `NguyenHongPhuc_KiemThuHopTrang.md` |
| **Nguyễn Hải Ninh** | Cơ cấu Tổ chức | UC 1.8, 1.10, 1.12 | CFG, C1, C2, C3, đường cơ sở, kiểm thử vòng lặp | `NguyenHaiNinh_KiemThuHopTrang.md` |
| **Ngô Quang Tùng** | Hồ sơ Nhân sự & Thôi việc | UC 1.29, 1.31, 1.33 | CFG, C1, C2, C3, đường cơ sở | `NgoQuangTung_KiemThuHopTrang.md` |
| **Ngô Đức Nam Khánh** | Hợp đồng Lao động | UC 1.25, 1.27, 1.28 | CFG, C1, C2, C3, đường cơ sở | `NgoDucNamKhanh_KiemThuHopTrang.md` |
| **Tổng** | | **12 Use Case** | | |

**Phương pháp chung**

- **Đồ thị dòng điều khiển (CFG):** mỗi câu lệnh của hàm được đánh số theo thứ tự xuất hiện; các câu lệnh tuần tự liền nhau được gộp thành một đỉnh; mọi lệnh `return` / `throw` nối về **một** đỉnh kết thúc duy nhất. Mỗi lệnh truy vấn CSDL (`await db…`) được tính là một câu lệnh; bước kiểm tra dữ liệu bằng Zod schema được tính là một điểm quyết định, viết `if (!zodHopLe(...))` (Đ = dữ liệu không hợp lệ). Lệnh bọc `db.transaction(async (tx) => { … })` không đánh số; các câu lệnh bên trong được đánh số bình thường.
- **Độ đo:** **C1** – bao phủ câu lệnh; **C2** – bao phủ điểm quyết định (cả nhánh Đúng và Sai); **C3** – bao phủ điều kiện con, chỉ áp dụng cho điểm quyết định có điều kiện phức hợp (`||`, `&&`), CFG cho C3 tách điều kiện con theo đánh giá tắt.
- **Trình bày theo từng độ đo:** mỗi Use Case có ba mục riêng *c) Độ đo C1*, *d) Độ đo C2*, *e) Độ đo C3*. Mỗi mục vẽ CFG của độ đo đó, chọn đường đi, rồi lập bảng ca kiểm thử ứng với độ đo, kèm cột lũy kế để thấy bộ ca tối thiểu đạt 100%. CFG cho C1 và C2 cùng cấu trúc (điều kiện phức hợp là một đỉnh) nhưng khác thành phần cần phủ: C1 phủ đỉnh (câu lệnh), C2 phủ cạnh Đ/S. CFG cho C3 là đồ thị khác, vì mỗi điều kiện con là một đỉnh.
- **Kiểm thử vòng lặp:** với hàm có vòng lặp, sinh thêm 7 trường hợp số lần lặp `0, 1, 2, k, n−1, n, n+1`.
- **Quy ước bảng:** mã ca `WB_UC1.N_xx`; cột *Ghi chú* ghi kết quả (Đạt) hoặc lý do đường không thực thi được.
- **Lược bỏ:** các kiểm tra phòng vệ sau `INSERT/UPDATE … returning()` (ví dụ `if (!created) throw …`) không thể xảy ra trong điều kiện bình thường nên không đưa vào CFG.

**Cơ sở lựa chọn phương pháp hộp trắng**

Hộp trắng chọn phương pháp theo **đặc điểm của mã nguồn**, không theo đặc tả. Mục *b) Phân tích mã nguồn và lựa chọn phương pháp* của từng Use Case áp dụng bảng sau.

| Đặc điểm trong mã nguồn | Phương pháp / độ đo |
| :--- | :--- |
| Chuỗi câu lệnh, có `return` / `throw` ở nhiều nơi | C1 – mọi câu lệnh chạy ít nhất một lần |
| Có điểm quyết định `if`, `?:`, `switch`, kiểm tra Zod | C2 – mỗi điểm quyết định đi cả nhánh Đúng và Sai; đường cơ sở với số đường = V(G) |
| Điều kiện phức hợp nối bằng `&&`, `\|\|` (kể cả biểu thức gán rồi dùng ở `if` ngay sau) | C3 – vẽ CFG riêng, tách điều kiện con, mỗi điều kiện con nhận cả Đúng và Sai |
| Có vòng lặp `for`, `while`, `for…of` | Kiểm thử vòng lặp 7 trường hợp `0, 1, 2, k, n−1, n, n+1` |
| Không có điều kiện phức hợp / không có vòng lặp | Ghi rõ C3 trùng C2 / không cần kiểm thử vòng lặp |

**So sánh với hộp đen:** hộp đen dựa vào đặc tả. Đặc tả có ràng buộc trên miền có thứ tự thì dùng giá trị biên, có trường chia được nhóm chấp nhận/từ chối thì dùng phân vùng tương đương, có tổ hợp điều kiện thì dùng bảng quyết định, có vòng đời trạng thái thì dùng sơ đồ chuyển trạng thái (xem mục *Cơ sở lựa chọn kỹ thuật kiểm thử hộp đen*). Hộp trắng dựa vào cấu trúc mã: số điểm quyết định, điều kiện phức hợp, vòng lặp.
