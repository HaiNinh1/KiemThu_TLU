# IV. KẾT LUẬN

Nhóm 8 đã đặc tả và kiểm thử 12 ca sử dụng (UC) của hệ thống quản lý nhân sự HRMS, thuộc các nhóm chức năng tài khoản, biến động/đánh giá nhân sự, cơ cấu tổ chức, hồ sơ nhân sự và hợp đồng lao động. Nhóm thiết kế **337 ca kiểm thử hộp đen** từ đặc tả, chú trọng giá trị biên của từng trường và các ràng buộc kiểm tra chéo ngữ nghĩa giữa nhiều trường dữ liệu. Ở phần hộp trắng, nhóm phân tích đường đi và luồng dữ liệu của từng hàm viết đầy đủ theo đặc tả, sau đó kết hợp dữ liệu từ các ca hộp đen với các đường đi cần kiểm tra để xây dựng kiểm thử đơn vị.

Kiểm thử đơn vị bằng **Vitest** trên mã viết đầy đủ theo đặc tả của 12 hàm, với lớp truy cập cơ sở dữ liệu được mô phỏng, ghi nhận **263 test: 263 đạt, 0 không đạt**, bao phủ 100% câu lệnh và nhánh trên cả 4 tệp dịch vụ. Kết quả này cho thấy mã được trình bày khớp đặc tả ở mọi đường đi đã thiết kế; nó và số liệu bao phủ mã không dùng để kết luận về mã máy chủ của HRMS (phần đó được đánh giá bằng kiểm thử tự động).

Kiểm thử bằng **Playwright** trên HRMS chạy với Chromium và PostgreSQL đối với 10 UC giữ lại từ bộ gốc ghi nhận **271 ca** trong đợt chính 27/11 (151 đạt, 120 không đạt) và **2 ca** trong đợt bổ sung 30/11 (1 đạt, 1 không đạt), tổng cộng **273 mã ca đã có kết quả: 152 đạt, 121 không đạt** (không phải một lần chạy toàn bộ); **64 ca của UC 1.6 (41 ca) và UC 1.7 (23 ca)** mới thay thế đã được cài đặt đầy đủ kịch bản Playwright và đang chờ thực thi trên môi trường HRMS. Số ca không đạt không đồng nghĩa với số lỗi độc lập: chẳng hạn, ca thêm hợp đồng theo quy tắc RB5 lưu đúng dữ liệu nhưng không đạt vì thông báo khác đặc tả; ở một số ca hồ sơ nhân sự, biểu mẫu thiếu trường ngày cấp hoặc ngày hết hạn chứng chỉ nên chưa kiểm tra được quy tắc tương ứng qua giao diện.

Kết quả chỉ phản ánh 12 UC và môi trường đã kiểm thử. Nhóm đề xuất ưu tiên xác minh các trường hợp hệ thống lưu dữ liệu không hợp lệ hoặc thiếu trường cần thiết; đồng thời đối chiếu với đặc tả để thống nhất các thông báo chưa khớp. Sau khi xử lý các sai khác, cần chạy lại các ca liên quan và kiểm thử hồi quy trên những chức năng có thể bị ảnh hưởng.

# V. LỜI CẢM ƠN

Nhóm 8 xin chân thành cảm ơn cô đã hướng dẫn trong học phần Kiểm thử và Đảm bảo chất lượng phần mềm. Những góp ý của cô đã giúp nhóm làm rõ đặc tả trước khi thiết kế ca kiểm thử, chú ý hơn đến mối liên hệ giữa các trường dữ liệu và trình bày rõ căn cứ cho từng kết quả đạt hoặc không đạt.
