# Bảng phân công thành viên

Mỗi thành viên phụ trách **3 chức năng (Use Case)**. Với mỗi chức năng, thành viên thực hiện đủ 5 phần theo thứ tự: đặc tả chức năng → kiểm thử hộp đen → kiểm thử hộp trắng → kiểm thử đơn vị → kiểm thử tự động.

| Thành viên | Phân hệ phụ trách | Use Case | Kỹ thuật hộp đen | Số ca hộp đen |
| :--- | :--- | :--- | :--- | :---: |
| **Nguyễn Hồng Phúc** | Xác thực & Phân quyền | UC 1.3, 1.5, 1.7 | EP, BVA, Bảng quyết định, Chuyển trạng thái | 37 |
| **Nguyễn Hải Ninh** | Cơ cấu Tổ chức | UC 1.8, 1.10, 1.12 | EP, BVA, Bảng quyết định | 99 |
| **Ngô Quang Tùng** | Hồ sơ Nhân sự & Thôi việc | UC 1.29, 1.31, 1.33 | EP, BVA, Bảng quyết định | 67 |
| **Ngô Đức Nam Khánh** | Hợp đồng Lao động | UC 1.25, 1.27, 1.28 | EP, BVA, Bảng quyết định, Chuyển trạng thái | 92 |
| **Tổng** | | **12 Use Case** | | **295** |

Số ca trên là số ca hộp đen đã thiết kế, gồm 2 ca RB5 bổ sung cho UC 1.25 và UC 1.27 sau lần chạy Playwright ngày 27/11/2026.

**Bố cục trình bày của mỗi chức năng**

1. **Đặc tả chức năng** (ngay sau tên chức năng): mục đích, phạm vi; bảng các trường dữ liệu – mỗi trường là một **biến** X1, X2… với ràng buộc về **loại dữ liệu** (chữ, số, ký tự đặc biệt, đã có / chưa có trong CSDL…), ràng buộc về **độ dài / khoảng giá trị**, ràng buộc khác và **thông báo lỗi** khi vi phạm; ràng buộc giữa các trường và thứ tự kiểm tra; bảng **đầu vào → đầu ra**. Ràng buộc nhóm bổ sung so với đặc tả Use Case gốc được ghi *(giả định)*.
2. **Kiểm thử hộp đen cho toàn bộ chức năng:** xét **từng biến**, rồi lập bảng quyết định cho toàn bộ chức năng và bảng ca kiểm thử (mục dưới).
3. **Kiểm thử hộp trắng theo từng hàm:** phân tích hàm trong mã rút gọn dùng cho báo cáo, không phân tích toàn bộ chức năng trong một đồ thị. Trình bày đồ thị dòng điều khiển, độ đo C1, C2, C3, kiểm thử vòng lặp (nếu có) và **kiểm thử dòng dữ liệu** theo từng biến.
4. **Kiểm thử đơn vị:** chạy Vitest trên mã rút gọn với các hàm truy cập CSDL được thay thế; **dữ liệu kiểm thử lấy từ bảng ca kiểm thử hộp đen**, đường đi cần phủ lấy từ hộp trắng. Kết quả không đại diện cho backend HRMS.
5. **Kiểm thử tự động:** kịch bản Playwright chạy trên giao diện web của HRMS với dữ liệu của bảng ca kiểm thử hộp đen. Phân biệt kết quả chạy thực tế với các ca mới chỉ thiết kế.

**Quy trình kiểm thử hộp đen: xét từng biến**

Với mỗi biến (trường dữ liệu) của bảng đặc tả:

1. **Nhắc lại ràng buộc** của biến.
2. **Phân vùng tương đương theo nội dung dữ liệu.** Vùng được xác định bởi *dữ liệu nằm trong vùng là gì* – chỉ chữ cái, có chữ số, có ký tự đặc biệt, để trống, đã có / chưa có trong CSDL… – **không** chia vùng theo độ dài. Các ràng buộc về nội dung được gộp lại để các vùng không chồng lên nhau; chốt rõ số vùng hợp lệ và không hợp lệ.
3. **Phân tích giá trị biên** cho ràng buộc so sánh trên miền **có thứ tự** (độ dài chuỗi, số lượng, số tiền, ngày, thời hạn): `min-, min, min+, nom, max-, max, max+`. Trường không có thứ tự (danh sách chọn, trạng thái, Đúng/Sai) chỉ phân vùng, không có biên. Ràng buộc một phía chỉ có biên ở phía đó.
4. **Bảng quyết định của biến:** kết hợp vùng với biên (ví dụ: "có dữ liệu" – "đúng loại ký tự" – "độ dài trong khoảng"), kiểm tra đầy đủ `2ⁿ`; mỗi luật ghi rõ các giá trị kiểm thử lấy từ vùng / biên nào.
5. **Kết luận số giá trị kiểm thử của biến.**

Sau khi xét hết các biến:

6. **Bảng quyết định cho toàn bộ chức năng:** mỗi điều kiện là "một biến nhận giá trị hợp lệ", xếp theo thứ tự hệ thống kiểm tra; mỗi luật ứng với một kết quả (thông báo lỗi hoặc thành công) và ghi số ca kiểm thử suy ra từ các giá trị kiểm thử của biến. Luật thành công: mỗi lần chỉ một biến chạy qua giá trị biên, các biến còn lại giữ giá trị danh nghĩa.
7. **Bảng ca kiểm thử của chức năng** suy ra từ bảng quyết định: mỗi dòng là **một** ca với **một** bộ dữ liệu; số dòng bằng tổng số ca đã chốt ở bước 6.

**Ràng buộc như thế nào thì có giá trị biên**

- Ràng buộc phải là phép so sánh `<`, `≤`, `>`, `≥` trên miền **có thứ tự** và có **bước nhỏ nhất** xác định (1 ký tự, 1 đơn vị, 1 ngày, 1 tháng).
- Khoảng **đóng** `a ≤ x ≤ b`: `min = a`, `max = b`. Khoảng **mở** `a < x < b`: `min = a + bước`, `max = b − bước`. Từ đó `min- = min − bước`, `min+ = min + bước`, `max- = max − bước`, `max+ = max + bước`, `nom` ≈ `(min + max) / 2`.
- Giá trị biên trùng với một vùng đã có (ví dụ độ dài 0 = để trống) được ghi rõ là trùng và không tính thêm.

# II. ĐẶC TẢ VÀ KIỂM THỬ CÁC CHỨC NĂNG
