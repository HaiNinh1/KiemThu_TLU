# GIỚI THIỆU ĐỀ TÀI VÀ CÁC CHỨC NĂNG HỆ THỐNG

## 1. Giới thiệu đề tài

- **Tên đề tài:** Hệ thống Quản lý Nhân sự và Cơ cấu Tổ chức (HRMS).
- **Đơn vị áp dụng:** Trường Đại học Thủy Lợi.
- **Mục tiêu hệ thống:** Số hóa và chuẩn hóa toàn diện công tác quản trị nguồn nhân lực trong trường đại học; quản lý mô hình cơ cấu tổ chức dạng cây phân cấp linh hoạt; theo dõi toàn bộ vòng đời nhân sự từ khi tiếp nhận, ký kết hợp đồng, bổ nhiệm công tác, nâng lương, khen thưởng - kỷ luật đến khi thôi việc; đảm bảo phân quyền chặt chẽ và an toàn thông tin.
- **Tác nhân tham gia (Actors):**
  - *Quản trị viên (Admin):* Quản lý tài khoản, phân quyền vai trò, khóa/mở khóa tài khoản.
  - *Phòng Tổ chức -- Cán bộ (TCCB):* Quản lý cơ cấu tổ chức, hồ sơ nhân sự, hợp đồng lao động, bổ nhiệm/bãi nhiệm và thi đua khen thưởng/kỷ luật.
  - *Phòng Tài chính -- Kế toán (TCKT):* Tra cứu, xem chi tiết hồ sơ nhân sự phục vụ tính lương và chế độ đãi ngộ.
  - *Cán bộ nhân sự / Giảng viên (User):* Đăng nhập xác thực, đổi mật khẩu và quản lý phiên làm việc.
  - *Hệ thống định kỳ (System Timer):* Tự động kiểm tra thời hạn hợp đồng, chuyển trạng thái chờ gia hạn và xử lý thôi việc tự động.

## 2. Các phân hệ và chức năng chính của đề tài

Hệ thống bao gồm **37 chức năng (Use Cases)** được tổ chức thành **6 phân hệ cốt lõi**:

1.  **Phân hệ Quản lý Xác thực & Phân quyền (UC 4.1 -- UC 4.7):**
    - Xác thực đăng nhập, đăng xuất an toàn, đổi mật khẩu theo chuẩn bảo mật.
    - Tra cứu tài khoản, tạo mới tài khoản gắn với hồ sơ nhân sự, cập nhật thông tin và khóa/mở khóa tài khoản (chống tự khóa tài khoản đang sử dụng).
2.  **Phân hệ Quản lý Cơ cấu Tổ chức & Điều chuyển (UC 4.8 -- UC 4.12, UC 4.38 -- UC 4.39):**
    - Quản lý sơ đồ tổ chức dạng cây (Trường $\rightarrow$ Khoa/Phòng/Ban $\rightarrow$ Bộ môn/PTN); quy tắc đơn vị nút (không có đơn vị con); xem chi tiết 4 tab.
    - Biến động tổ chức: Giải thể đơn vị (cascade đơn vị con và nhân sự), Sáp nhập đơn vị.
    - Bổ nhiệm cán bộ vào đơn vị, điều chuyển công tác giữa các đơn vị và bãi nhiệm chức vụ.
3.  **Phân hệ Quản lý Cấu hình Danh mục (UC 4.13 -- UC 4.22):**
    - Cấu hình Hệ số lương theo Ngạch và Bậc (bảo vệ không cho sửa khi đã có hồ sơ sử dụng).
    - Cấu hình danh mục Loại phụ cấp và công thức tính.
    - Cấu hình Loại hợp đồng (số tháng min/max, số lần gia hạn tối đa, thời gian chờ gia hạn).
4.  **Phân hệ Quản lý Hợp đồng Lao động (UC 4.25 -- UC 4.28):**
    - Thêm mới hợp đồng lao động (kiểm soát số lần ký, thời hạn min/max, đính kèm scan PDF).
    - Tra cứu, xem chi tiết hợp đồng; chỉnh sửa hợp đồng khi chưa có hiệu lực; chấm dứt hợp đồng trước hạn.
5.  **Phân hệ Quản lý Hồ sơ Nhân sự & Thôi việc (UC 4.29 -- UC 4.35):**
    - Tra cứu real-time và bộ lọc nâng cao đa tiêu chí (đơn vị, chức danh, chức vụ, trạng thái).
    - Quản lý hồ sơ đa tab (thông tin cá nhân, người nước ngoài, gia đình, ngân hàng, bằng cấp, chứng chỉ) và hỗ trợ Import danh sách từ file Excel.
    - Quy trình thôi việc: Đánh dấu thôi việc thủ công (tự động khóa tài khoản, gỡ đơn vị, thanh lý HĐ) và thôi việc tự động qua tác nhân System Timer.
6.  **Phân hệ Quản lý Đánh giá Khen thưởng & Kỷ luật (UC 4.40 -- UC 4.42):**
    - Ghi nhận các quyết định khen thưởng, kỷ luật nhân sự (chặn nhân sự đã thôi việc).
    - Xem lịch sử đánh giá theo dòng thời gian và tìm kiếm/lọc danh sách đánh giá toàn trường.

