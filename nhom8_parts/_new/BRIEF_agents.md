# Brief chung cho các agent sửa bài theo góp ý giảng viên

Thư mục gốc: `C:\Workin\KiemThu_TLU\nhom8_parts`. Viết tiếng Việt, cùng văn phong bài hiện có.

## Đọc trước
1. `_new/gop_y_giang_vien_26-11-2026.md` – yêu cầu của giảng viên (bắt buộc tuân theo).
2. `02_bang_phan_cong.md` – mục "Bố cục trình bày", "Quy trình kiểm thử hộp đen: xét từng biến", "Ràng buộc như thế nào thì có giá trị biên".
3. **Mẫu chuẩn đã làm xong (UC 1.8)** – bắt chước đúng cấu trúc, mức chi tiết, cách đặt tên:
   - Đặc tả + hộp đen: `03_quan_ly_nguoi_dung_UC1_1_to_1_12.md` dòng 534–800 (bản gốc: `_new/uc_1_8.md`).
   - Hộp trắng: `hop_trang/NguyenHaiNinh_KiemThuHopTrang.md` dòng 11–245 (C1/C2/C3 mỗi cái có *Kết luận*, mục g) kiểm thử dòng dữ liệu với Bảng 1 đỉnh def/c-use, Bảng 2 cạnh p-use, xét từng biến, bảng độ đo theo biến, ca DF, kết luận).
   - Kiểm thử đơn vị: `don_vi/NguyenHaiNinh_KiemThuDonVi.md` dòng 46–186 (đoạn "*Dữ liệu kiểm thử lấy từ đâu:*", cột "Dữ liệu lấy từ ca hộp đen" trong bảng ca, chú thích `// Dữ liệu: TC_UC1.8_xx` trong mã).
4. Skill môn học (ký hiệu đúng giảng viên): `C:\Users\haini\.claude\skills\hop-den\SKILL.md`, `C:\Users\haini\.claude\skills\hop-trang\SKILL.md`.

## Việc phải làm cho mỗi UC được giao
### A. Đặc tả + hộp đen → ghi vào `_new/uc_1_N.md`
- File bắt đầu bằng dòng `**1.N. Use Case: <Tên>**`, rồi `### ĐẶC TẢ CHỨC NĂNG - USE CASE 1.N: <TÊN IN HOA>`, dòng `*Phụ trách: <Họ tên> (<MSSV>)*`, các mục a) Mục đích và phạm vi, b) bảng biến X1..Xn (cột như mẫu), c) ràng buộc giữa các trường và thứ tự kiểm tra, d) đầu vào → đầu ra.
- Rồi `### KIỂM THỬ HỘP ĐEN CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.N: <TÊN IN HOA>`: đoạn *Cách làm*, xét từng biến (ràng buộc → phân vùng theo NỘI DUNG, không chồng chéo, chốt số vùng → biên nếu có miền có thứ tự → bảng quyết định của biến + kiểm tra đầy đủ 2ⁿ → *Kết luận biến Xi*), bảng quyết định cho toàn bộ chức năng (kiểm tra đầy đủ, tính số ca luật thành công, *Kết luận* tổng số ca), bảng ca kiểm thử của chức năng (cột: Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra)); mỗi dòng MỘT ca MỘT bộ dữ liệu; số dòng = tổng đã chốt. Mã ca `TC_UC1.N_01`…
- KHÔNG đưa lại bảng Use Case có luồng sự kiện chính (giảng viên nói không cần). Nhưng phải đọc kỹ bảng Use Case, "Đặc tả chi tiết chức năng", "Business Rules" và bảng hộp đen cũ của UC trong file `03_…md` / `05_…md` để giữ đúng nghiệp vụ, thông báo lỗi, dữ liệu mẫu (tên người, đơn vị, mã…). Ràng buộc nhóm tự thêm ghi *(giả định)*.
- Ràng buộc đặc tả phải nhất quán với mã nguồn hàm trong `don_vi/code/src/...` (phần hộp trắng/đơn vị kiểm thử hàm đó).
- Nếu UC có sơ đồ chuyển trạng thái ở bài cũ và nó có ý nghĩa, có thể giữ thành một mục phụ nhưng các ca vẫn phải xuất phát từ bảng quyết định toàn chức năng.

### B. Hộp trắng → sửa trực tiếp `hop_trang/<Tên>_KiemThuHopTrang.md` (chỉ phần UC của mình)
- Mỗi độ đo C1, C2, C3 phải có dòng `*Kết luận C1:* bộ ca **{…}** (k ca) đạt C1 = 100%.` (tương tự C2, C3). Giữ đồ thị, bảng hiện có nếu đúng; sửa nếu sai.
- Thêm mục **Kiểm thử dòng dữ liệu** như mẫu UC 1.8: quy ước đỉnh, Bảng 1 (đỉnh: def, c-use), Bảng 2 (cạnh: điều kiện, p-use), liệt kê biến, bảng du-path theo từng biến, kiểm tra def-clear / bất thường, bảng mỗi biến đạt All-defs / All-c-uses / All-p-uses / All-du-paths và vì sao, bảng ca DF_UC1.N_xx (Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Phủ cho), *Kết luận dòng dữ liệu*. Có vòng lặp thì giữ/ bổ sung kiểm thử vòng lặp.
- Tiêu đề UC giữ dạng `### KIỂM THỬ HỘP TRẮNG CHO TOÀN BỘ CHỨC NĂNG - USE CASE 1.N: …` (script build dò tiêu đề này).

### C. Kiểm thử đơn vị → sửa `don_vi/<Tên>_KiemThuDonVi.md` và tệp test tương ứng trong `don_vi/code/tests/`
- Thêm đoạn "*Dữ liệu kiểm thử lấy từ đâu:*" và cột "Dữ liệu lấy từ ca hộp đen" (mã TC_UC1.N_xx MỚI của mục A; ca không có ca hộp đen tương ứng thì ghi "– (bổ sung từ hộp trắng)" hoặc "– (đặc tả)" và nói lý do).
- Dữ liệu trong mã test nên lấy đúng giá trị của ca hộp đen tương ứng; thêm chú thích `// Dữ liệu: TC_UC1.N_xx`. Không đổi mã ca UT_…, không xóa các ca cố ý phát hiện lỗi (đang "Không đạt" có chủ đích).
- Chạy `npx vitest run tests/<file>.test.ts --reporter=verbose` trong `don_vi/code`; cập nhật mục kết quả chạy trong md cho khớp đầu ra thật. Không sửa mã nguồn `src/`.

## Không được làm
- Không sửa `03_…md`, `05_…md`, `02_bang_phan_cong.md`, file `.docx`, script build, file của thành viên khác. Không commit, không tạo nhánh/worktree. Không `npm install`.

## Báo cáo khi xong (ngắn)
Với từng UC: số biến, số vùng, số ca hộp đen đã chốt; thay đổi hộp trắng (số biến dòng dữ liệu, số ca DF); thay đổi đơn vị; kết quả vitest (đạt/không đạt); mọi chỗ còn nghi ngờ hoặc giả định quan trọng.
