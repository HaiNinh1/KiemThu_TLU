# Kiểm thử hộp trắng – Bảng phân công và phương pháp

Mỗi thành viên phụ trách thiết kế ca kiểm thử hộp trắng cho **5 Use Case** đã được phân công ở phần kiểm thử hộp đen. Đối tượng kiểm thử là **hàm xử lý nghiệp vụ phía máy chủ** (backend Express + Drizzle ORM, thư mục `apps/backend/src/modules`) hiện thực từng Use Case.

| Thành viên | Phân hệ phụ trách | Use Case | Kỹ thuật kiểm thử | Tệp tài liệu |
| :--- | :--- | :--- | :--- | :--- |
| **Nguyễn Hồng Phúc** | Xác thực, Phân quyền & Cấu hình Lương | UC 1.1, 1.3, 1.5, 1.7, 1.13 | CFG, C1, C2, V(G), đường cơ sở | `NguyenHongPhuc_KiemThuHopTrang.md` |
| **Nguyễn Hải Ninh** | Cơ cấu Tổ chức, Bổ nhiệm & Bãi nhiệm | UC 1.8, 1.10, 1.12, 1.38, 1.39 | CFG, C1, C2, C3, V(G), đường cơ sở, kiểm thử vòng lặp | `NguyenHaiNinh_KiemThuHopTrang.md` |
| **Ngô Quang Tùng** | Hồ sơ Nhân sự & Thôi việc | UC 1.29, 1.31, 1.33, 1.34, 1.35 | CFG, C1, C2, C3, V(G), đường cơ sở, kiểm thử vòng lặp | `NgoQuangTung_KiemThuHopTrang.md` |
| **Ngô Đức Nam Khánh** | Hợp đồng Lao động & Khen thưởng - Kỷ luật | UC 1.22, 1.25, 1.27, 1.28, 1.40 | CFG, C1, C2, C3, V(G), đường cơ sở | `NgoDucNamKhanh_KiemThuHopTrang.md` |
| **Tổng** | | **20 Use Case** | | |

**Phương pháp chung**

- **Đồ thị dòng điều khiển (CFG):** mỗi câu lệnh của hàm được đánh số theo thứ tự xuất hiện; các câu lệnh tuần tự liền nhau được gộp thành một đỉnh; mọi lệnh `return` / `throw` nối về **một** đỉnh kết thúc duy nhất. Mỗi lệnh truy vấn CSDL (`await db…`) được tính là một câu lệnh; bước kiểm tra dữ liệu bằng Zod schema được tính là một điểm quyết định.
- **Độ đo:** **C1** – bao phủ câu lệnh; **C2** – bao phủ điểm quyết định (cả nhánh Đúng và Sai); **C3** – bao phủ điều kiện con, chỉ áp dụng cho điểm quyết định có điều kiện phức hợp (`||`, `&&`), CFG cho C3 tách điều kiện con theo đánh giá tắt.
- **Độ phức tạp cyclomatic V(G)** *(nội dung ngoài slide)*: tính bằng `V(G) = E − N + 2` và `V(G) = P + 1` (P = số điểm quyết định nhị phân), hai cách phải cho cùng kết quả; số đường cơ sở = V(G).
- **Kiểm thử vòng lặp:** với hàm có vòng lặp, sinh thêm 7 trường hợp số lần lặp `0, 1, 2, k, n−1, n, n+1`.
- **Quy ước bảng:** bảng điểm quyết định `| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |`; bảng ca kiểm thử `| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |`, mã ca `WB_UC1.N_xx`. Cột *Đầu ra thực tế* để trống, điền khi thực thi. Cột *Ghi chú* nêu ca kiểm thử tự động (vitest) tương ứng nếu có.
- **Lược bỏ:** các kiểm tra phòng vệ sau `INSERT/UPDATE … returning()` (ví dụ `if (!created) throw …`) không thể xảy ra trong điều kiện bình thường nên không đưa vào CFG.
