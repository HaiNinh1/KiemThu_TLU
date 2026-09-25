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

Báo cáo đặc tả và kiểm thử hộp đen **20 chức năng (Use Cases)** tiêu biểu (mỗi thành viên 5 Use Case), thuộc **6 phân hệ cốt lõi**:

1.  **Phân hệ Quản lý Xác thực & Phân quyền (UC 1.1, 1.3, 1.5, 1.7):**
    - Xác thực đăng nhập, đổi mật khẩu theo chuẩn bảo mật.
    - Tạo mới tài khoản gắn với hồ sơ nhân sự và khóa/mở khóa tài khoản (chống tự khóa tài khoản đang sử dụng).
2.  **Phân hệ Quản lý Cơ cấu Tổ chức & Điều chuyển (UC 1.8, 1.10, 1.12, 1.38, 1.39):**
    - Tạo mới đơn vị trong sơ đồ tổ chức dạng cây (Trường $\rightarrow$ Khoa/Phòng/Ban $\rightarrow$ Bộ môn/PTN).
    - Biến động tổ chức: Giải thể đơn vị (cascade đơn vị con và nhân sự), Sáp nhập đơn vị.
    - Bổ nhiệm cán bộ vào đơn vị, điều chuyển công tác giữa các đơn vị và bãi nhiệm chức vụ.
3.  **Phân hệ Quản lý Cấu hình Danh mục (UC 1.13, 1.22):**
    - Thêm mới Hệ số lương theo Ngạch và Bậc.
    - Thay đổi trạng thái danh mục Loại hợp đồng.
4.  **Phân hệ Quản lý Hợp đồng Lao động (UC 1.25, 1.27, 1.28):**
    - Thêm mới hợp đồng lao động (kiểm soát số lần ký, thời hạn min/max, đính kèm scan PDF).
    - Chỉnh sửa hợp đồng khi chưa có hiệu lực; chấm dứt hợp đồng trước hạn.
5.  **Phân hệ Quản lý Hồ sơ Nhân sự & Thôi việc (UC 1.29, 1.31, 1.33, 1.34, 1.35):**
    - Tìm kiếm hồ sơ, thêm mới hồ sơ nhân sự và xem chi tiết hồ sơ.
    - Quy trình thôi việc: Đánh dấu thôi việc thủ công (tự động khóa tài khoản, gỡ đơn vị, thanh lý HĐ) và thôi việc tự động qua tác nhân System Timer.
6.  **Phân hệ Quản lý Đánh giá Khen thưởng & Kỷ luật (UC 1.40):**
    - Ghi nhận các quyết định khen thưởng, kỷ luật nhân sự (chặn nhân sự đã thôi việc).

