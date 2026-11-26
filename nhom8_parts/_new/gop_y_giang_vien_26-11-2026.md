# Góp ý của giảng viên (buổi chữa bài 26/11/2026) – tóm tắt thành yêu cầu kiểm tra được

Nguồn: lời giảng viên khi chữa bài "Đăng ký tài khoản" của một nhóm trước lớp. Áp dụng cho MỌI chức năng của nhóm 8.

## Bố cục bắt buộc
Tên người → tên chức năng → trong mỗi chức năng theo đúng thứ tự:
1. **Đặc tả chi tiết toàn bộ chức năng** (ngay dưới tên chức năng). KHÔNG cần bảng luồng sự kiện chính (basic flow) của Use Case.
   - Mục đích chức năng; có bao nhiêu trường dữ liệu; mỗi trường yêu cầu gì (loại dữ liệu, độ dài/khoảng, ràng buộc khác);
   - đầu vào như thế nào → đầu ra như thế nào, ghi rõ thông báo lỗi cụ thể;
   - ràng buộc giữa các trường.
2. **Kiểm thử hộp đen cho toàn bộ chức năng** (tiêu đề ghi rõ "Kiểm thử hộp đen").
   - Xét TỪNG BIẾN: nhắc ràng buộc → chọn phương pháp cho từng loại ràng buộc.
   - Phân vùng: GỘP các ràng buộc về nội dung để vùng KHÔNG chồng chéo, CHỐT rõ có bao nhiêu vùng. Vùng = dữ liệu trong vùng là gì (chữ / số / ký tự đặc biệt / đã có – chưa có trong CSDL…), KHÔNG chia vùng theo độ dài.
   - Biên cho ràng buộc độ dài/khoảng giá trị; CHỐT số ca biên.
   - Bảng quyết định của biến kết hợp vùng + biên → số ca của biến (có chữ "Kết luận").
   - Xét biến 2, 3… tương tự.
   - Sau khi xét hết biến: **bảng quyết định cho toàn bộ chức năng** → từ đó suy ra **bảng ca kiểm thử cho toàn bộ chức năng** (không phải bảng test case cho từng biến).
3. **Kiểm thử hộp trắng cho toàn bộ chức năng** (chỉ sau khi xong hộp đen).
   - Hàm lớn gọi hàm con → xét từng hàm con nếu cần.
   - Mỗi hàm: đồ thị dòng điều khiển; C1 (mỗi câu lệnh ≥1 lần) → **Kết luận bộ ca C1**; C2 (mỗi điểm quyết định cả Đ và S) → **Kết luận C2**; C3 → **Kết luận C3** (C1, C2, C3 tách riêng, không gộp).
   - Kiểm thử dòng dữ liệu của hàm: đồ thị; **2 bảng**: bảng đỉnh (def / c-use) và bảng cạnh (p-use); chỉ ra có bao nhiêu biến; xét TỪNG BIẾN thỏa độ đo nào, vì sao; rồi test case tương ứng.
4. **Kiểm thử đơn vị** (sau hộp trắng của toàn bộ chức năng): mã nguồn kiểm thử + **dữ liệu kiểm thử – ghi rõ dữ liệu phân tích từ hộp đen** + kết quả chạy.
5. **Kiểm thử tự động** (phần mới phải làm thêm).
Xong hết các chức năng của một người rồi mới đến người tiếp theo.
