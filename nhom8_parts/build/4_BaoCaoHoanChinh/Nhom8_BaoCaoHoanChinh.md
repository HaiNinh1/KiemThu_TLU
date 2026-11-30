**TRƯỜNG ĐẠI HỌC THỦY LỢI**

**KHOA CÔNG NGHỆ THÔNG TIN**

![](media/image1.png){width="1.917361111111111in" height="1.293672353455818in"}

**BÁO CÁO BÀI TẬP LỚN MÔN HỌC**

**KIỂM THỬ VÀ ĐẢM BẢO CHẤT LƯỢNG PHẦN MỀM**

***Đề tài:***

> **Kiểm thử chức năng Website Quản lý Nhân sự Trường Đại học Thủy Lợi**

**Nhóm sinh viên thực hiện:** Nhóm 8

**Thành viên nhóm:** Nguyễn Hồng Phúc - 2351170611

> Ngô Quang Tùng - 2351170631
>
> Nguyễn Hải Ninh - 2351170609
>
> Ngô Đức Nam Khánh - 2351060452

**Giảng viên phụ trách môn học:** Nguyễn Thị Phương Dung

*Hà Nội, 9/2026*

# I. GIỚI THIỆU ĐỀ TÀI VÀ CÁC CHỨC NĂNG HỆ THỐNG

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

Báo cáo đặc tả và kiểm thử hộp đen **12 chức năng (Use Cases)** tiêu biểu (mỗi thành viên 3 Use Case), thuộc **4 phân hệ cốt lõi**:

1.  **Phân hệ Quản lý Xác thực & Phân quyền (UC 1.3, 1.5, 1.7):**
    - Đổi mật khẩu theo chuẩn bảo mật.
    - Tạo mới tài khoản gắn với hồ sơ nhân sự và khóa/mở khóa tài khoản (chống tự khóa tài khoản đang sử dụng).
2.  **Phân hệ Quản lý Cơ cấu Tổ chức (UC 1.8, 1.10, 1.12):**
    - Tạo mới đơn vị trong sơ đồ tổ chức dạng cây (Trường $\rightarrow$ Khoa/Phòng/Ban $\rightarrow$ Bộ môn/PTN).
    - Biến động tổ chức: Giải thể đơn vị (cascade đơn vị con và nhân sự), Sáp nhập đơn vị.
3.  **Phân hệ Quản lý Hợp đồng Lao động (UC 1.25, 1.27, 1.28):**
    - Thêm mới hợp đồng lao động (kiểm soát số lần ký, thời hạn min/max, đính kèm scan PDF).
    - Chỉnh sửa hợp đồng khi chưa có hiệu lực; chấm dứt hợp đồng trước hạn.
4.  **Phân hệ Quản lý Hồ sơ Nhân sự & Thôi việc (UC 1.29, 1.31, 1.33):**
    - Tìm kiếm hồ sơ, thêm mới hồ sơ nhân sự.
    - Quy trình thôi việc: Đánh dấu thôi việc thủ công (tự động khóa tài khoản, gỡ đơn vị, thanh lý HĐ).

## 3. Bảng phân công thành viên

Mỗi thành viên phụ trách **3 chức năng (Use Case)**. Với mỗi chức năng, thành viên thực hiện đủ 5 phần theo thứ tự: đặc tả chức năng → kiểm thử hộp đen → kiểm thử hộp trắng → kiểm thử đơn vị → kiểm thử tự động.

| Thành viên | Phân hệ phụ trách | Use Case | Các chức năng thực hiện |
| :--- | :--- | :--- | :--- |
| **Nguyễn Hồng Phúc** | Xác thực & Phân quyền | UC 1.3, 1.5, 1.7 | Đổi mật khẩu; Thêm mới tài khoản người dùng; Thay đổi trạng thái cho tài khoản người dùng |
| **Nguyễn Hải Ninh** | Cơ cấu Tổ chức | UC 1.8, 1.10, 1.12 | Tạo mới đơn vị tổ chức nhân sự; Giải thể đơn vị tổ chức nhân sự; Sáp nhập đơn vị tổ chức nhân sự |
| **Ngô Đức Nam Khánh** | Hợp đồng Lao động | UC 1.25, 1.27, 1.28 | Thêm mới hợp đồng lao động; Chỉnh sửa hợp đồng lao động chưa có hiệu lực; Chấm dứt hợp đồng lao động trước hạn |
| **Ngô Quang Tùng** | Hồ sơ Nhân sự & Thôi việc | UC 1.29, 1.31, 1.33 | Tìm kiếm hồ sơ nhân sự; Thêm mới Hồ sơ nhân sự; Đánh dấu thôi việc nhân sự |
| **Tổng** | | **12 Use Case** | **12 chức năng** |

# II. ĐẶC TẢ VÀ KIỂM THỬ CÁC CHỨC NĂNG

## Nguyễn Hồng Phúc (2351170611)

### 1. Đổi mật khẩu (UC 1.3)

#### 1.1. Đặc tả chức năng

**a) Mục đích và phạm vi**

- *Mục đích:* cho người dùng tự thay mật khẩu của chính mình (ví dụ thay mật khẩu tạm thời nhận được ở UC 1.5, hoặc định kỳ đổi mật khẩu) để chỉ người dùng biết mật khẩu đang dùng. Hệ thống yêu cầu nhập lại mật khẩu hiện tại để người khác cầm máy đang đăng nhập không đổi được mật khẩu.
- *Người dùng:* Quản trị viên, Phòng TCCB, Phòng TCKT, Cán bộ nhân sự (đã đăng nhập).
- *Phạm vi:* chỉ đổi mật khẩu của **tài khoản đang đăng nhập**; không đặt lại mật khẩu cho tài khoản khác, không xử lý trường hợp quên mật khẩu *(giả định: thuộc chức năng khác)*. Không thay đổi Email, vai trò hay trạng thái tài khoản.
- *Cách dùng:* chọn "Đổi mật khẩu" → nhập biểu mẫu → nhấn "Lưu" → chọn "Đồng ý" trên hộp thoại xác nhận (hoặc "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu. *Ký tự đặc biệt* là ký tự không phải chữ cái `A–Z`, `a–z` và không phải chữ số `0–9` (ví dụ `@`, `#`, `!`, `$`).

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Mật khẩu hiện tại | Ô mật khẩu (ký tự bị che) | Có | Trùng mật khẩu đang lưu trong CSDL của chính tài khoản đang đăng nhập | – | Để trống được coi là không trùng | "Mật khẩu hiện tại không đúng" |
| X2 | Mật khẩu mới | Ô mật khẩu | Có | Chứa ít nhất 1 ký tự đặc biệt | `8 ≤ độ dài ≤ 20` ký tự; để trống được coi là độ dài 0 | Khác Mật khẩu hiện tại (X1) | Trống hoặc sai độ dài: "Mật khẩu mới phải dài 8–20 ký tự"; không có ký tự đặc biệt: "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt" *(giả định: tách thông báo chung của BR2, BR3 cũ thành hai thông báo để biết ràng buộc nào bị vi phạm; thông báo độ dài trùng với mã nguồn)*; trùng X1: "Mật khẩu mới không được trùng với mật khẩu hiện tại" |
| X3 | Xác nhận mật khẩu mới | Ô mật khẩu | Có | Trùng từng ký tự với Mật khẩu mới (X2), phân biệt chữ hoa / chữ thường *(giả định)* | – (độ dài theo X2) | Để trống được coi là không khớp | "Mật khẩu xác nhận không khớp" |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 ↔ CSDL | Khi nhấn "Lưu", X1 được kiểm tra **đầu tiên**: so với mật khẩu đang lưu của tài khoản đăng nhập. Sai thì báo lỗi, dừng kiểm tra. |
| RB2 | X2 | Kiểm tra lần lượt: độ dài 8–20 (để trống là độ dài 0) → có ký tự đặc biệt *(giả định: độ dài trước; hàm `changePassword` hiện chưa kiểm tra ký tự đặc biệt – xem BUG_UC1.3_01)*. |
| RB3 | X3 ↔ X2 | Sau X2, kiểm tra X3 trùng X2. |
| RB4 | X2 ↔ X1 | Kiểm tra **cuối cùng**: Mật khẩu mới phải khác Mật khẩu hiện tại. |
| RB5 | Thứ tự báo lỗi | Gặp lỗi đầu tiên thì dừng và chỉ báo lỗi đó; dữ liệu đã nhập được giữ lại *(giả định)*. |
| RB6 | Hộp thoại xác nhận | Chỉ hiện khi qua đủ RB1–RB4; chỉ cập nhật mật khẩu sau khi người dùng chọn "Đồng ý"; chọn "Hủy" thì không thay đổi. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| X1 đúng, X2 hợp lệ và khác X1, X3 trùng X2, người dùng đồng ý | Hộp thoại xác nhận, sau đó "Đổi mật khẩu thành công" | Mật khẩu của tài khoản thay bằng X2; thêm 1 dòng lịch sử thay đổi mật khẩu |
| X1 sai hoặc để trống | "Mật khẩu hiện tại không đúng"; không hiện hộp thoại | Không thay đổi |
| X2 trống hoặc sai độ dài | "Mật khẩu mới phải dài 8–20 ký tự" | Không thay đổi |
| X2 không có ký tự đặc biệt | "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt" | Không thay đổi |
| X3 không trùng X2 | "Mật khẩu xác nhận không khớp" | Không thay đổi |
| X2 trùng X1 | "Mật khẩu mới không được trùng với mật khẩu hiện tại" | Không thay đổi, không ghi lịch sử |
| Dữ liệu hợp lệ nhưng người dùng chọn "Hủy" trên hộp thoại | Đóng hộp thoại, quay lại màn hình trước đó | Không thay đổi |

#### 1.2. Kiểm thử hộp đen

*Cách làm:* xét lần lượt từng biến X1–X3 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (khớp / không khớp CSDL, có / không có ký tự đặc biệt…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**.

**a) Xét biến X1 – Mật khẩu hiện tại**

*Ràng buộc:* bắt buộc; trùng mật khẩu đang lưu trong CSDL của tài khoản đăng nhập.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | Trùng mật khẩu đang lưu của tài khoản | Có | `Canbo@2026` | Đi tiếp kiểm tra X2 |
| X1-N1 | Có dữ liệu nhưng khác mật khẩu đang lưu | Không | `Canbo@2025` | "Mật khẩu hiện tại không đúng" |
| X1-N2 | Để trống | Không | *(trống)* | "Mật khẩu hiện tại không đúng" |

*Giá trị biên:* không có – X1 không có ràng buộc độ dài hay khoảng giá trị, chỉ so khớp với CSDL.

*Bảng quyết định của biến X1:*

- **C1:** Mật khẩu hiện tại có dữ liệu (không thuộc X1-N2). **C2:** Trùng mật khẩu đang lưu (X1-V1).
- **A1:** "Mật khẩu hiện tại không đúng". **A2:** Mật khẩu hiện tại hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A1 | A2 |
| Giá trị kiểm thử lấy từ | X1-N2 | X1-N1 | X1-V1 |
| Số giá trị | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* R1 = 2, R2 = 1, R3 = 1 → 4 = 2².

*Kết luận biến X1:* 3 vùng, 3 luật → **3 giá trị kiểm thử** (1 hợp lệ, 2 không hợp lệ).

**b) Xét biến X2 – Mật khẩu mới**

*Ràng buộc:* bắt buộc; `8 ≤ độ dài ≤ 20`; có ít nhất 1 ký tự đặc biệt; khác Mật khẩu hiện tại.

*Phân vùng tương đương:* gộp ràng buộc về loại ký tự với ràng buộc "khác Mật khẩu hiện tại" để các vùng **rời nhau** và phủ hết mọi giá trị:

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X2-V1 | Có dữ liệu, chứa ít nhất 1 ký tự đặc biệt, khác Mật khẩu hiện tại | Có | `Abc@1234567890` |
| X2-N1 | Có dữ liệu, không chứa ký tự đặc biệt nào (chỉ chữ cái, chữ số) | Không | `Abcd12345` |
| X2-N2 | Để trống | Không | *(trống)* |
| X2-N3 | Có ký tự đặc biệt nhưng trùng Mật khẩu hiện tại | Không | `Canbo@2026` |

→ Chốt: **4 vùng** (1 hợp lệ, 3 không hợp lệ).

*Giá trị biên* của độ dài (khoảng đóng `8..20`, bước 1 ký tự). Các chuỗi biên đều chứa `@` và khác `Canbo@2026` nên thuộc X2-V1 – chỉ độ dài thay đổi:

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 7 | 8 | 9 | `(8 + 20) / 2` = 14 | 19 | 20 | 21 |
| `Abc@123` | `Abc@1234` | `Abc@12345` | `Abc@1234567890` | `Abc@123456789012345` | `Abc@1234567890123456` | `Abc@12345678901234567` |

Độ dài 0 (để trống) là vùng X2-N2, không phải giá trị biên.

*Bảng quyết định của biến X2* (kết hợp vùng và biên; thứ tự điều kiện theo RB2, RB4):

- **C1:** Mật khẩu mới có dữ liệu (không thuộc X2-N2). **C2:** `8 ≤ độ dài ≤ 20`. **C3:** Có ký tự đặc biệt (không thuộc X2-N1). **C4:** Khác Mật khẩu hiện tại (không thuộc X2-N3).
- **A1:** "Mật khẩu mới phải dài 8–20 ký tự" (trống được coi là độ dài 0 nên cùng thông báo với sai độ dài). **A2:** "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt". **A3:** "Mật khẩu mới không được trùng với mật khẩu hiện tại". **A4:** Mật khẩu mới hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X2-N2 (trống) | min- = 7, max+ = 21 | X2-N1 (`Abcd12345`, 9 ký tự) | X2-N3 | min = 8, min+ = 9, nom = 14, max- = 19, max = 20 (đều thuộc X2-V1) |
| Số giá trị | 1 | 2 | 1 | 1 | 5 |

*Kiểm tra đầy đủ:* R1 = 8, R2 = 4, R3 = 2, R4 = 1, R5 = 1 → 16 = 2⁴.

*Kết luận biến X2:* 4 vùng, 5 luật → **10 giá trị kiểm thử** (5 không hợp lệ ở R1–R4, 5 hợp lệ ở R5).

**c) Xét biến X3 – Xác nhận mật khẩu mới**

*Ràng buộc:* bắt buộc; trùng từng ký tự với Mật khẩu mới, phân biệt chữ hoa / chữ thường. Các giá trị đại diện dưới đây ứng với Mật khẩu mới `Abc@1234567890`.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X3-V1 | Trùng hoàn toàn Mật khẩu mới | Có | `Abc@1234567890` | Đi tiếp kiểm tra RB4 |
| X3-N1 | Có dữ liệu, khác Mật khẩu mới kể cả khi bỏ qua chữ hoa / thường | Không | `Abc@1234567891` | "Mật khẩu xác nhận không khớp" |
| X3-N2 | Có dữ liệu, chỉ khác Mật khẩu mới về chữ hoa / chữ thường | Không | `abc@1234567890` | "Mật khẩu xác nhận không khớp" |
| X3-N3 | Để trống | Không | *(trống)* | "Mật khẩu xác nhận không khớp" |

*Giá trị biên:* không có – X3 không có ràng buộc độ dài riêng (độ dài đã được xét ở X2).

*Bảng quyết định của biến X3:*

- **C1:** Xác nhận có dữ liệu (không thuộc X3-N3). **C2:** Trùng Mật khẩu mới khi bỏ qua chữ hoa / thường (không thuộc X3-N1). **C3:** Trùng Mật khẩu mới từng ký tự, phân biệt hoa / thường (X3-V1).
- **A1:** "Mật khẩu xác nhận không khớp". **A2:** Xác nhận hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A1 | A1 | A2 |
| Giá trị kiểm thử lấy từ | X3-N3 | X3-N1 | X3-N2 | X3-V1 |
| Số giá trị | 1 | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → 8 = 2³.

*Kết luận biến X3:* 4 vùng, 4 luật → **4 giá trị kiểm thử** (1 hợp lệ, 3 không hợp lệ).

**d) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của từng biến ở mục a–c); thứ tự điều kiện là thứ tự kiểm tra ở RB1–RB6.

- **C1:** Mật khẩu hiện tại đúng (X1-R3). **C2:** Mật khẩu mới đúng quy tắc – có dữ liệu, dài 8–20, có ký tự đặc biệt (X2-R1…R3 không xảy ra). **C3:** Xác nhận trùng Mật khẩu mới (X3-R4). **C4:** Mật khẩu mới khác Mật khẩu hiện tại (X2-C4, không thuộc X2-N3). **C5:** Người dùng chọn "Đồng ý" trên hộp thoại xác nhận.
- **A1:** "Mật khẩu hiện tại không đúng". **A2:** Báo lỗi Mật khẩu mới (A1, A2 của X2). **A3:** "Mật khẩu xác nhận không khớp". **A4:** "Mật khẩu mới không được trùng với mật khẩu hiện tại". **A5:** Đóng hộp thoại, không đổi mật khẩu. **A6:** "Đổi mật khẩu thành công", ghi lịch sử.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T |
| C2 | – | F | T | T | T | T |
| C3 | – | – | F | T | T | T |
| C4 | – | – | – | F | T | T |
| C5 | – | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 |
| Giá trị kiểm thử (từ mục a–c) | X1-R1, R2 | X2-R1, R2 (min-, max+), R3 | X3-R1, R2, R3 | X2-R4 | dữ liệu hợp lệ | các giá trị hợp lệ của X1–X3 |
| Số ca kiểm thử | 2 | 4 | 3 | 1 | 1 | 5 |

*Kiểm tra đầy đủ:* 16 + 8 + 4 + 2 + 1 + 1 = 32 = 2⁵.

*Số ca của luật R6 (thành công):* theo quy tắc giá trị biên, mỗi lần chỉ cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: X1-V1 (`Canbo@2026`), X2 nom (14 ký tự `Abc@1234567890`), X3-V1.
- X2 chạy qua min, min+, max-, max: **4** ca (X3 nhập trùng X2 trong mỗi ca). X1, X3 không có biên.
- R6 = 1 + 4 = **5** ca; mọi giá trị hợp lệ của X1–X3 đều xuất hiện ít nhất một lần.

*Kết luận:* bảng quyết định có 6 luật, suy ra **2 + 4 + 3 + 1 + 1 + 5 = 16 ca kiểm thử** (11 ca không hợp lệ / hủy, 5 ca thành công). Tổng này khớp với số giá trị kiểm thử của các biến: 2 giá trị không hợp lệ của X1 + 5 của X2 + 3 của X3 + 1 ca hủy + 5 ca thành công = 16.

**e) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* đăng nhập bằng tài khoản `cb004` (hồ sơ `CB004`), mật khẩu đang lưu `Canbo@2026`; trước mỗi ca mật khẩu được khôi phục về `Canbo@2026`. "Dữ liệu chuẩn" = Mật khẩu hiện tại `Canbo@2026`, Mật khẩu mới `Abc@1234567890` (14 ký tự), Xác nhận `Abc@1234567890`. Mỗi ca không hợp lệ chỉ thay **một** biến so với dữ liệu chuẩn; khi thay Mật khẩu mới thì Xác nhận được nhập trùng giá trị mới để X3 vẫn hợp lệ.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.3_01** | Mật khẩu hiện tại sai | R1 – X1-N1 | 1. Chọn "Đổi mật khẩu".<br>2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Lưu". | Mật khẩu hiện tại: `Canbo@2025` | Báo "Mật khẩu hiện tại không đúng"; không hiện hộp thoại xác nhận; mật khẩu không đổi. |
| **TC_UC1.3_02** | Mật khẩu hiện tại để trống | R1 – X1-N2 | Như TC_UC1.3_01. | Mật khẩu hiện tại: *(trống)* | Như TC_UC1.3_01. |
| **TC_UC1.3_03** | Mật khẩu mới để trống | R2 – X2-R1 | Như TC_UC1.3_01. | Mật khẩu mới: *(trống)*, Xác nhận: *(trống)* | Báo "Mật khẩu mới phải dài 8–20 ký tự"; mật khẩu không đổi. |
| **TC_UC1.3_04** | Mật khẩu mới 7 ký tự (min-) | R2 – X2-R2 min- | Như TC_UC1.3_01. | Mật khẩu mới: `Abc@123`, Xác nhận: `Abc@123` | Báo "Mật khẩu mới phải dài 8–20 ký tự"; mật khẩu không đổi. |
| **TC_UC1.3_05** | Mật khẩu mới 21 ký tự (max+) | R2 – X2-R2 max+ | Như TC_UC1.3_01. | Mật khẩu mới: `Abc@12345678901234567`, Xác nhận: `Abc@12345678901234567` | Báo "Mật khẩu mới phải dài 8–20 ký tự"; mật khẩu không đổi. |
| **TC_UC1.3_06** | Mật khẩu mới không có ký tự đặc biệt | R2 – X2-R3 | Như TC_UC1.3_01. | Mật khẩu mới: `Abcd12345` (9 ký tự), Xác nhận: `Abcd12345` | Báo "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt"; mật khẩu không đổi. |
| **TC_UC1.3_07** | Xác nhận khác Mật khẩu mới | R3 – X3-R2 (N1) | Như TC_UC1.3_01. | Xác nhận: `Abc@1234567891` | Báo "Mật khẩu xác nhận không khớp"; quay lại biểu mẫu, mật khẩu không đổi. |
| **TC_UC1.3_08** | Xác nhận chỉ khác chữ hoa / thường | R3 – X3-R3 (N2) | Như TC_UC1.3_01. | Xác nhận: `abc@1234567890` | Như TC_UC1.3_07. |
| **TC_UC1.3_09** | Xác nhận để trống | R3 – X3-R1 (N3) | Như TC_UC1.3_01. | Xác nhận: *(trống)* | Như TC_UC1.3_07. |
| **TC_UC1.3_10** | Mật khẩu mới trùng Mật khẩu hiện tại | R4 – X2-R4 | Như TC_UC1.3_01. | Mật khẩu mới: `Canbo@2026`, Xác nhận: `Canbo@2026` | Báo "Mật khẩu mới không được trùng với mật khẩu hiện tại"; không ghi lịch sử, mật khẩu không đổi. |
| **TC_UC1.3_11** | Hủy trên hộp thoại xác nhận | R5 | 1–3. Như TC_UC1.3_01 với dữ liệu chuẩn.<br>4. Chọn "Hủy" trên hộp thoại.<br>5. Đăng xuất, đăng nhập lại bằng `cb004` / `Canbo@2026`. | Dữ liệu chuẩn | Đóng hộp thoại, quay lại màn hình trước đó; bước 5 đăng nhập thành công (mật khẩu không đổi), không có dòng lịch sử mới. |
| **TC_UC1.3_12** | Đổi thành công – giá trị danh nghĩa | R6 – nom | 1–3. Như TC_UC1.3_01.<br>4. Chọn "Đồng ý" trên hộp thoại.<br>5. Đăng xuất, đăng nhập lại bằng mật khẩu mới. | Dữ liệu chuẩn: Mật khẩu mới `Abc@1234567890` (14 ký tự) | Hiện hộp thoại xác nhận; sau khi đồng ý báo "Đổi mật khẩu thành công", ghi 1 dòng lịch sử; bước 5 đăng nhập được bằng mật khẩu mới. |
| **TC_UC1.3_13** | Mật khẩu mới 8 ký tự (min) | R6 – X2 min | Như TC_UC1.3_12. | Mật khẩu mới: `Abc@1234`, Xác nhận: `Abc@1234` | Như TC_UC1.3_12. |
| **TC_UC1.3_14** | Mật khẩu mới 9 ký tự (min+) | R6 – X2 min+ | Như TC_UC1.3_12. | Mật khẩu mới: `Abc@12345`, Xác nhận: `Abc@12345` | Như TC_UC1.3_12. |
| **TC_UC1.3_15** | Mật khẩu mới 19 ký tự (max-) | R6 – X2 max- | Như TC_UC1.3_12. | Mật khẩu mới: `Abc@123456789012345`, Xác nhận: `Abc@123456789012345` | Như TC_UC1.3_12. |
| **TC_UC1.3_16** | Mật khẩu mới 20 ký tự (max) | R6 – X2 max | Như TC_UC1.3_12. | Mật khẩu mới: `Abc@1234567890123456`, Xác nhận: `Abc@1234567890123456` | Như TC_UC1.3_12. |

#### 1.3. Kiểm thử hộp trắng

*Quy ước:* `db.xxx()` là hàm truy vấn CSDL, mỗi lời gọi là 1 câu lệnh; các câu lệnh tuần tự liền nhau được gộp thành một đỉnh; mọi `throw` / `return` nối về đỉnh `end`. Số đỉnh N tính cả `start` và `end`.

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `changePassword(userId, body)` – đổi mật khẩu của người dùng đang đăng nhập. Điểm cuối API tham chiếu: `POST /auth/change-password`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function changePassword(userId, body) {
  const ok = await db.checkPassword(userId, body.currentPassword);   // 1
  if (!ok)                                                             // 2
    throw new Error("Mật khẩu hiện tại không đúng");                   // 3
  const pw = body.newPassword;                                         // 4
  if (pw.length < 8 || pw.length > 20)                                 // 5
    throw new Error("Mật khẩu mới phải dài 8–20 ký tự");               // 6
  if (body.confirmPassword !== pw)                                     // 7
    throw new Error("Mật khẩu xác nhận không khớp");                   // 8
  if (pw === body.currentPassword)                                     // 9
    throw new Error("Mật khẩu mới không được trùng với mật khẩu hiện tại"); // 10
  await db.updatePassword(userId, pw);                                 // 11
  return { message: "Đổi mật khẩu thành công" };                       // 12
}
```

Tiền đề chung: đăng nhập bằng tài khoản `cb004` (hồ sơ `CB004`), mật khẩu hiện tại `Canbo@2026`.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: MK hiện tại sai"| n3[3]
    n2 -->|"S: MK hiện tại đúng"| n4[4]
    n4 --> n5{5}
    n5 -->|"Đ: sai độ dài"| n6[6]
    n5 -->|"S: dài 8–20"| n7{7}
    n7 -->|"Đ: xác nhận không khớp"| n8[8]
    n7 -->|"S: khớp"| n9{9}
    n9 -->|"Đ: trùng MK cũ"| n10[10]
    n9 -->|"S: khác MK cũ"| n1112["11,12"]
    n3 --> E(((end)))
    n6 --> E
    n8 --> E
    n10 --> E
    n1112 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 4 lệnh `throw` (3, 6, 8, 10) và lệnh `return` (11, 12) nằm trên 5 nhánh khác nhau của đồ thị, mỗi lệnh kết thúc hàm, nên cần 5 đường đi riêng. Với mỗi đường, chọn đầu vào sao cho các điểm quyết định đứng trước nhận nhánh Sai, còn điểm quyết định ngay trước lệnh cần phủ nhận nhánh Đúng. Đầu ra mong đợi là thông báo của lệnh `throw` / `return` ở cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.3_01 | start → 1 → 2 → 4 → 5 → 7 → 9 → 11 → 12 → end | `currentPassword` = "Canbo@2026", `newPassword` = `confirmPassword` = "Abc@1234567890" (14 ký tự) | "Đổi mật khẩu thành công"; mật khẩu của `cb004` đổi thành `Abc@1234567890` | Đúng như mong đợi |
| WB_UC1.3_02 | start → 1 → 2 → 3 → end | `currentPassword` = "Canbo@2025" (sai), `newPassword` = `confirmPassword` = "Abc@1234567890" | Lỗi "Mật khẩu hiện tại không đúng" | Đúng như mong đợi |
| WB_UC1.3_03 | start → 1 → 2 → 4 → 5 → 6 → end | `currentPassword` = "Canbo@2026", `newPassword` = `confirmPassword` = "Abc@123" (7 ký tự) | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" | Đúng như mong đợi |
| WB_UC1.3_05 | start → 1 → 2 → 4 → 5 → 7 → 8 → end | `currentPassword` = "Canbo@2026", `newPassword` = "Abc@1234567890", `confirmPassword` = "Abc@1234567891" | Lỗi "Mật khẩu xác nhận không khớp" | Đúng như mong đợi |
| WB_UC1.3_06 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → end | `currentPassword` = "Canbo@2026", `newPassword` = `confirmPassword` = "Canbo@2026" | Lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại" | Đúng như mong đợi |

**Độ bao phủ C1 = 12/12 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.3_01, WB_UC1.3_02, WB_UC1.3_03, WB_UC1.3_05, WB_UC1.3_06}** (5 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca gốc WB_UC1.3_01 đi nhánh Sai ở cả 4 điểm quyết định (đổi mật khẩu thành công); mỗi ca còn lại lật đúng một điểm quyết định sang nhánh Đúng, các điểm đứng trước giữ nhánh Sai.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!ok` | WB_UC1.3_02 | WB_UC1.3_01, 03, 05, 06 |
| 5 | `pw.length < 8 \|\| pw.length > 20` | WB_UC1.3_03 | WB_UC1.3_01, 05, 06 |
| 7 | `body.confirmPassword !== pw` | WB_UC1.3_05 | WB_UC1.3_01, 06 |
| 9 | `pw === body.currentPassword` | WB_UC1.3_06 | WB_UC1.3_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.3_01 | start → 1 → 2 → 4 → 5 → 7 → 9 → 11 → 12 → end | `currentPassword` = "Canbo@2026", `newPassword` = `confirmPassword` = "Abc@1234567890" | "Đổi mật khẩu thành công" | Đúng như mong đợi |
| WB_UC1.3_02 | start → 1 → 2 → 3 → end | `currentPassword` = "Canbo@2025" (sai) | Lỗi "Mật khẩu hiện tại không đúng" | Đúng như mong đợi |
| WB_UC1.3_03 | start → 1 → 2 → 4 → 5 → 6 → end | `newPassword` = `confirmPassword` = "Abc@123" (7 ký tự) | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" | Đúng như mong đợi |
| WB_UC1.3_05 | start → 1 → 2 → 4 → 5 → 7 → 8 → end | `newPassword` = "Abc@1234567890", `confirmPassword` = "Abc@1234567891" | Lỗi "Mật khẩu xác nhận không khớp" | Đúng như mong đợi |
| WB_UC1.3_06 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → end | `newPassword` = `confirmPassword` = "Canbo@2026" (trùng MK hiện tại) | Lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại" | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

*Độ phức tạp cyclomatic:* đồ thị ở mục b có N = 13 đỉnh (kể cả `start`, `end`), E = 16 cạnh, P = 4 điểm quyết định (2, 5, 7, 9) ⇒ V(G) = E − N + 2 = 16 − 13 + 2 = 5 = P + 1, đúng bằng số đường cơ sở ở bảng trên.

*Kết luận C2:* bộ ca **{WB_UC1.3_01, WB_UC1.3_02, WB_UC1.3_03, WB_UC1.3_05, WB_UC1.3_06}** (5 ca) đạt C2 = 100%.

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 5 tách thành **5a** `pw.length < 8` và **5b** `pw.length > 20`; với `||`, 5a Đúng thì sang câu 6 luôn, không xét 5b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|Đ| n3[3]
    n2 -->|S| n4[4]
    n4 --> n5a{"5a: length < 8"}
    n5a -->|Đ| n6[6]
    n5a -->|S| n5b{"5b: length > 20"}
    n5b -->|Đ| n6
    n5b -->|S| n7{7}
    n7 -->|Đ| n8[8]
    n7 -->|S| n9{9}
    n9 -->|Đ| n10[10]
    n9 -->|S| n1112["11,12"]
    n3 --> E(((end)))
    n6 --> E
    n8 --> E
    n10 --> E
    n1112 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* WB_UC1.3_03 (7 ký tự) cho 5a = Đ nên 5b không được xét; muốn 5b = Đ thì 5a phải Sai, nên thêm ca WB_UC1.3_04 với mật khẩu mới 21 ký tự.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2 | `!ok` | WB_UC1.3_02 | WB_UC1.3_01, 03, 04, 05, 06 |
| 5a | `pw.length < 8` | WB_UC1.3_03 | WB_UC1.3_01, 04, 05, 06 |
| 5b | `pw.length > 20` | WB_UC1.3_04 | WB_UC1.3_01, 05, 06 |
| 7 | `body.confirmPassword !== pw` | WB_UC1.3_05 | WB_UC1.3_01, 06 |
| 9 | `pw === body.currentPassword` | WB_UC1.3_06 | WB_UC1.3_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.3_01 | start → 1 → 2 → 4 → 5a → 5b → 7 → 9 → 11 → 12 → end | `currentPassword` = "Canbo@2026", `newPassword` = `confirmPassword` = "Abc@1234567890" (14 ký tự) | "Đổi mật khẩu thành công" | Đúng như mong đợi |
| WB_UC1.3_02 | start → 1 → 2 → 3 → end | `currentPassword` = "Canbo@2025" (sai) | Lỗi "Mật khẩu hiện tại không đúng" | Đúng như mong đợi |
| WB_UC1.3_03 | start → 1 → 2 → 4 → 5a → 6 → end | `newPassword` = `confirmPassword` = "Abc@123" (7 ký tự) | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" | Đúng như mong đợi |
| WB_UC1.3_04 | start → 1 → 2 → 4 → 5a → 5b → 6 → end | `newPassword` = `confirmPassword` = "Abc@12345678901234567" (21 ký tự) | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" | Đúng như mong đợi |
| WB_UC1.3_05 | start → 1 → 2 → 4 → 5a → 5b → 7 → 8 → end | `newPassword` = "Abc@1234567890", `confirmPassword` = "Abc@1234567891" | Lỗi "Mật khẩu xác nhận không khớp" | Đúng như mong đợi |
| WB_UC1.3_06 | start → 1 → 2 → 4 → 5a → 5b → 7 → 9 → 10 → end | `newPassword` = `confirmPassword` = "Canbo@2026" | Lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (2, 5a, 5b, 7, 9 đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.3_01, WB_UC1.3_02, WB_UC1.3_03, WB_UC1.3_04, WB_UC1.3_05, WB_UC1.3_06}** (6 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `userId`, `body`; đỉnh `if` không def, không c-use, biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 4, 7, 9, 11 (`throw`) và 13 (`return`). Hàm không có vòng lặp nên không có kiểm thử vòng lặp.

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `userId`, `body` – def tham số |
| 2 | `const ok = await db.checkPassword(userId, body.currentPassword)` (câu 1) |
| 3 | `if (!ok)` (câu 2) |
| 4 | `throw new Error("Mật khẩu hiện tại không đúng")` (câu 3) |
| 5 | `const pw = body.newPassword` (câu 4) |
| 6 | `if (pw.length < 8 \|\| pw.length > 20)` (câu 5) |
| 7 | `throw new Error("Mật khẩu mới phải dài 8–20 ký tự")` (câu 6) |
| 8 | `if (body.confirmPassword !== pw)` (câu 7) |
| 9 | `throw new Error("Mật khẩu xác nhận không khớp")` (câu 8) |
| 10 | `if (pw === body.currentPassword)` (câu 9) |
| 11 | `throw new Error("Mật khẩu mới không được trùng …")` (câu 10) |
| 12 | `await db.updatePassword(userId, pw)` (câu 11) |
| 13 | `return { message: "Đổi mật khẩu thành công" }` (câu 12) |

```mermaid
flowchart TD
    n1["1: userId, body"] --> n2["2: ok = checkPassword(userId, body.currentPassword)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!ok"| n4(["4: throw"])
    n3 -->|"~(!ok)"| n5["5: pw = body.newPassword"]
    n5 --> n6{"6: Null"}
    n6 -->|"độ dài pw ngoài 8..20"| n7(["7: throw"])
    n6 -->|"~(độ dài pw ngoài 8..20)"| n8{"8: Null"}
    n8 -->|"body.confirmPassword ≠ pw"| n9(["9: throw"])
    n8 -->|"~(body.confirmPassword ≠ pw)"| n10{"10: Null"}
    n10 -->|"pw = body.currentPassword"| n11(["11: throw"])
    n10 -->|"~(pw = body.currentPassword)"| n12["12: updatePassword(userId, pw)"]
    n12 --> n13(["13: return"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {userId, body} | {} |
| 2 | {ok} | {userId, body} |
| 3 | {} | {} |
| 4 | {} | {} |
| 5 | {pw} | {body} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {} | {} |
| 10 | {} | {} |
| 11 | {} | {} |
| 12 | {} | {userId, pw} |
| 13 | {} | {} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `2→3`, `5→6`, `12→13` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (3, 4) | `!ok` | {ok} |
| (3, 5) | `~(!ok)` | {ok} |
| (6, 7) | `pw.length < 8 \|\| pw.length > 20` | {pw} |
| (6, 8) | `~(pw.length < 8 \|\| pw.length > 20)` | {pw} |
| (8, 9) | `body.confirmPassword !== pw` | {body, pw} |
| (8, 10) | `~(body.confirmPassword !== pw)` | {body, pw} |
| (10, 11) | `pw === body.currentPassword` | {pw, body} |
| (10, 12) | `~(pw === body.currentPassword)` | {pw, body} |

*Các biến:* hàm có **4 biến** – `userId`, `body` (tham số, def tại đỉnh 1), `ok` (def tại đỉnh 2), `pw` (def tại đỉnh 5).

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | userId | 1 | c-use đỉnh 2 | 1-2 |
| 2 | userId | 1 | c-use đỉnh 12 | 1-2-3-5-6-8-10-12 |
| 3 | body | 1 | c-use đỉnh 2 | 1-2 |
| 4 | body | 1 | c-use đỉnh 5 | 1-2-3-5 |
| 5 | body | 1 | p-use cạnh (8, 9) | 1-2-3-5-6-8-9 |
| 6 | body | 1 | p-use cạnh (8, 10) | 1-2-3-5-6-8-10 |
| 7 | body | 1 | p-use cạnh (10, 11) | 1-2-3-5-6-8-10-11 |
| 8 | body | 1 | p-use cạnh (10, 12) | 1-2-3-5-6-8-10-12 |
| 9 | ok | 2 | p-use cạnh (3, 4) | 2-3-4 |
| 10 | ok | 2 | p-use cạnh (3, 5) | 2-3-5 |
| 11 | pw | 5 | p-use cạnh (6, 7) | 5-6-7 |
| 12 | pw | 5 | p-use cạnh (6, 8) | 5-6-8 |
| 13 | pw | 5 | p-use cạnh (8, 9) | 5-6-8-9 |
| 14 | pw | 5 | p-use cạnh (8, 10) | 5-6-8-10 |
| 15 | pw | 5 | p-use cạnh (10, 11) | 5-6-8-10-11 |
| 16 | pw | 5 | p-use cạnh (10, 12) | 5-6-8-10-12 |
| 17 | pw | 5 | c-use đỉnh 12 | 5-6-8-10-12 |

Không biến nào bị gán lại sau khi gán lần đầu, nên mọi đường trong bảng đều là def-clear; không có bất thường dòng dữ liệu (biến nào cũng được gán trước khi dùng và được dùng sau khi gán).

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-5-6-8-10-12-13 (đổi mật khẩu thành công)
- **P2** = 1-2-3-4 (mật khẩu hiện tại sai)
- **P3** = 1-2-3-5-6-7 (mật khẩu mới sai độ dài)
- **P4** = 1-2-3-5-6-8-9 (xác nhận không khớp)
- **P5** = 1-2-3-5-6-8-10-11 (mật khẩu mới trùng mật khẩu hiện tại)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `userId` | {P1}: P1 chứa 1-2 (def tại 1 → c-use tại 2) | {P1}: P1 chứa 1-2 và 1-2-3-5-6-8-10-12 → tới cả 2 c-use | không áp dụng – `userId` không có p-use | {P1} |
| `body` | {P1}: P1 chứa 1-2 | {P1}: P1 chứa 1-2 và 1-2-3-5 → tới cả 2 c-use | {P1, P4, P5}: cạnh (8, 10), (10, 12) ở P1; (8, 9) chỉ có ở P4; (10, 11) chỉ có ở P5 | {P1, P4, P5}: mỗi cặp chỉ có 1 du-path, nằm trong P1, P4 hoặc P5 |
| `ok` | {P1} (2-3-5) | không áp dụng – `ok` không có c-use | {P1, P2}: 2-3-5 ở P1, 2-3-4 ở P2 | {P1, P2} |
| `pw` | {P1} (5-6-8) | {P1}: P1 chứa 5-6-8-10-12 | {P1, P3, P4, P5}: (6, 8), (8, 10), (10, 12) ở P1; (6, 7) ở P3; (8, 9) ở P4; (10, 11) ở P5 | {P1, P3, P4, P5} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `ok` ∧ `8 ≤ pw.length ≤ 20` ∧ `confirmPassword = pw` ∧ `pw ≠ currentPassword` | `currentPassword` = `Canbo@2026` (đúng), `newPassword` = `confirmPassword` = `Abc@1234567890` |
| P2 | `!ok` | `currentPassword` = `Canbo@2025` (sai) |
| P3 | `ok` ∧ `(pw.length < 8 ∨ pw.length > 20)` | `newPassword` = `confirmPassword` = `Abc@123` (7 ký tự) |
| P4 | `ok` ∧ `8 ≤ pw.length ≤ 20` ∧ `confirmPassword ≠ pw` | `newPassword` = `Abc@1234567890`, `confirmPassword` = `Abc@1234567891` |
| P5 | `ok` ∧ `8 ≤ pw.length ≤ 20` ∧ `confirmPassword = pw` ∧ `pw = currentPassword` | `newPassword` = `confirmPassword` = `Canbo@2026` |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.3_01 | P1 | `currentPassword` = "Canbo@2026", `newPassword` = `confirmPassword` = "Abc@1234567890" | "Đổi mật khẩu thành công" | Đúng như mong đợi | All-defs của cả 4 biến; All-c-uses của `userId`, `body`, `pw`; p-use (3, 5), (6, 8), (8, 10), (10, 12) |
| DF_UC1.3_02 | P2 | `currentPassword` = "Canbo@2025" | Lỗi "Mật khẩu hiện tại không đúng" | Đúng như mong đợi | All-p-uses của `ok` (cạnh (3, 4)) |
| DF_UC1.3_03 | P3 | `newPassword` = `confirmPassword` = "Abc@123" | Lỗi "Mật khẩu mới phải dài 8–20 ký tự" | Đúng như mong đợi | All-p-uses của `pw` (cạnh (6, 7)) |
| DF_UC1.3_04 | P4 | `newPassword` = "Abc@1234567890", `confirmPassword` = "Abc@1234567891" | Lỗi "Mật khẩu xác nhận không khớp" | Đúng như mong đợi | All-p-uses của `body`, `pw` (cạnh (8, 9)) |
| DF_UC1.3_05 | P5 | `newPassword` = `confirmPassword` = "Canbo@2026" | Lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại" | Đúng như mong đợi | All-p-uses của `body`, `pw` (cạnh (10, 11)) |

*Kết luận dòng dữ liệu:* bộ 5 ca **{DF_UC1.3_01 … DF_UC1.3_05}** (trùng WB_UC1.3_01, 02, 03, 05, 06) đạt **All-du-paths** cho cả 4 biến `userId`, `body`, `ok`, `pw`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

#### 1.4. Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* `changePassword()` (UC 1.3), `createAccount()` (UC 1.5), `setStatus()` (UC 1.7). Lớp truy cập CSDL được thay bằng stub.

*Phần dùng chung của tệp kiểm thử:*

```ts
import { beforeEach, describe, expect, test, vi } from "vitest";
import { changePassword, createAccount, setStatus } from "../src/auth/auth.service";
import { db } from "../src/auth/db";

vi.mock("../src/auth/db");

// Dữ liệu mẫu lấy từ "Dữ liệu chung" của bảng ca kiểm thử hộp đen UC 1.3, 1.5, 1.7.
const CB004 = "u-cb004";
const MK_HIEN_TAI = "Canbo@2026";
const MK_MOI = "Abc@1234567890"; // Mật khẩu mới chuẩn (14 ký tự) của UC 1.3
const ADMIN = { id: "u-cb001", status: "active" }; // cb001 (hồ sơ CB001) – Quản trị viên đang đăng nhập
const TK_CB002 = { id: "u-cb002", email: "binh.tt@tlu.edu.vn", status: "active" };
const CB004_ACTIVE = { id: CB004, status: "active" };
const CB004_LOCKED = { id: CB004, status: "locked" };
const CB005_LOCKED = { id: "u-cb005", status: "locked" };
const HS_CB010 = { id: "e-cb010", staffCode: "CB010", userId: null }; // CB010 - Đỗ Văn Long, chưa có tài khoản
const HS_CB004 = { id: "e-cb004", staffCode: "CB004", userId: CB004 }; // CB004 - Phạm Thị Dung, đã có tài khoản cb004
const ROLES = ["ADMIN", "TCCB", "TCKT", "EMPLOYEE"]; // 4 vai trò; EMPLOYEE = Cán bộ nhân sự

function givenCurrentPassword(pw) {
  vi.mocked(db.checkPassword).mockImplementation(async (_, input) => input === pw);
}

function givenAccountData() {
  vi.mocked(db.findUserByEmail).mockImplementation(async (email) => (email === TK_CB002.email ? TK_CB002 : undefined));
  vi.mocked(db.findEmployee).mockImplementation(async (id) => [HS_CB010, HS_CB004].find((e) => e.id === id));
  vi.mocked(db.findRole).mockImplementation(async (code) => (ROLES.includes(code) ? { code } : undefined));
  vi.mocked(db.insertUser).mockImplementation(async (_, emp) => ({ id: "u-new", username: emp.staffCode.toLowerCase() }));
}

function givenUser(user) {
  vi.mocked(db.findUser).mockImplementation(async (id) => (user && user.id === id ? user : undefined));
}

beforeEach(() => {
  vi.resetAllMocks();
});
```

- Các hằng là dữ liệu mẫu lấy từ phần *Dữ liệu chung* của các bảng ca kiểm thử hộp đen: tài khoản `cb004` có mật khẩu `Canbo@2026` (UC 1.3); tài khoản `cb002` dùng email `binh.tt@tlu.edu.vn`, hồ sơ `CB010` chưa có tài khoản, hồ sơ `CB004` đã có tài khoản `cb004` (UC 1.5); Quản trị viên `CB001` đang đăng nhập, `CB004` "Đang hoạt động", `CB005` "Bị khóa" (UC 1.7).
- `givenCurrentPassword(pw)` dựng stub `db.checkPassword`: trả về `true` khi mật khẩu nhập vào đúng bằng `pw` (mật khẩu đang lưu của `cb004`).
- `givenAccountData()` dựng "CSDL giả" cho UC 1.5: email `binh.tt@tlu.edu.vn` (của `cb002`) đã dùng; hồ sơ `CB010` chưa có tài khoản, hồ sơ `CB004` đã liên kết; có đủ 4 vai trò `ADMIN`, `TCCB`, `TCKT`, `EMPLOYEE`; `insertUser` lấy mã cán bộ viết thường làm tên đăng nhập.
- `givenUser(user)` dựng stub `db.findUser` cho UC 1.7.

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `changePassword(userId, body)`; mã kiểm thử nằm trong khối `describe("changePassword …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function changePassword(userId, body) {
  const ok = await db.checkPassword(userId, body.currentPassword);   // 1
  if (!ok)                                                             // 2
    throw new Error("Mật khẩu hiện tại không đúng");                   // 3
  const pw = body.newPassword;                                         // 4
  if (pw.length < 8 || pw.length > 20)                                 // 5
    throw new Error("Mật khẩu mới phải dài 8–20 ký tự");               // 6
  if (body.confirmPassword !== pw)                                     // 7
    throw new Error("Mật khẩu xác nhận không khớp");                   // 8
  if (pw === body.currentPassword)                                     // 9
    throw new Error("Mật khẩu mới không được trùng với mật khẩu hiện tại"); // 10
  await db.updatePassword(userId, pw);                                 // 11
  return { message: "Đổi mật khẩu thành công" };                       // 12
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `userId`, `body` (`currentPassword`, `newPassword`, `confirmPassword`) và **giá trị do CSDL trả về** ở câu 1 (`db.checkPassword` trả về `true` / `false`). Kiểm thử đơn vị không dùng CSDL thật nên lời gọi này được thay bằng **stub**: test quy định mật khẩu đang lưu của `cb004` là `Canbo@2026`, stub trả về `true` khi `currentPassword` trùng giá trị đó, nhờ đó điều khiển được câu 2 đi vào nhánh mong muốn. Các điểm quyết định còn lại (câu 5, 7, 9) chỉ phụ thuộc tham số `body`. *Đầu ra của đơn vị* là giá trị `return` ở câu 12 hoặc lỗi `throw` ở câu 3, 6, 8, 10; ngoài ra còn kiểm tra **tác dụng phụ** – câu 11 `db.updatePassword` có được gọi hay không (có gọi nghĩa là mật khẩu đã bị ghi vào CSDL).

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 2 `if (!ok)` | Đ | `currentPassword` = `Canbo@2025` ≠ MK đang lưu ⇒ stub `checkPassword` → `false` | Câu 3: lỗi "Mật khẩu hiện tại không đúng"; `updatePassword` không được gọi | UT_02 |
| | S | `currentPassword` = `Canbo@2026` ⇒ stub → `true` | (đi tiếp câu 4) | UT_01, 03–06 |
| Câu 5 `pw.length < 8` (5a) | Đ | `newPassword` = `Abc@123` (7 ký tự) | Câu 6: lỗi "Mật khẩu mới phải dài 8–20 ký tự"; `updatePassword` không được gọi | UT_03 |
| Câu 5 `pw.length > 20` (5b) | Đ | `newPassword` 21 ký tự (5a Sai nên 5b mới được xét) | Như câu 6 ở trên | UT_04 |
| | S | `newPassword` dài 8–20 ký tự (`Abc@1234567890`, `Canbo@2026`) | (đi tiếp câu 7) | UT_01, 05, 06 |
| Câu 7 `confirmPassword !== pw` | Đ | `confirmPassword` = `Abc@1234567891` ≠ `newPassword` | Câu 8: lỗi "Mật khẩu xác nhận không khớp"; `updatePassword` không được gọi | UT_05 |
| | S | `confirmPassword` = `newPassword` | (đi tiếp câu 9) | UT_01, 06 |
| Câu 9 `pw === currentPassword` | Đ | `newPassword` = `currentPassword` = `Canbo@2026` | Câu 10: lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại"; `updatePassword` không được gọi | UT_06 |
| | S | `newPassword` = `Abc@1234567890` ≠ `currentPassword` | Câu 11, 12: `updatePassword(cb004, "Abc@1234567890")` được gọi; trả về `{ message: "Đổi mật khẩu thành công" }` | UT_01 |

Sáu ca trên đi đúng 6 đường của ca hộp trắng WB_UC1.3_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Mã nguồn **không có câu lệnh nào** kiểm tra ký tự đặc biệt, nên phân tích mã không sinh ra ca cho ràng buộc "có ít nhất 1 ký tự đặc biệt" của X2; vì vậy bổ sung ca UT_UC1.3_07 thiết kế theo đặc tả (mong đợi lỗi, hàm thật lại đổi thành công ⇒ phát hiện lỗi thiếu chức năng).

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.3 (cột *Dữ liệu kiểm thử*, kèm "dữ liệu chuẩn": Mật khẩu hiện tại `Canbo@2026`, Mật khẩu mới = Xác nhận = `Abc@1234567890`); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.3_01–06). Mỗi ca hộp đen được chuyển thành tham số `body`, còn "mật khẩu đang lưu của `cb004`" chuyển thành stub `checkPassword`. Cả 6 đường của hàm đều có ca hộp đen tương ứng nên không cần dữ liệu bổ sung từ hộp trắng. Các ca hộp đen còn lại không có ca đơn vị riêng vì không mở thêm đường nào trong hàm: biên hợp lệ TC_UC1.3_13–16 đi cùng đường với TC_UC1.3_12; TC_UC1.3_02 (trống), TC_UC1.3_03 (trống), TC_UC1.3_08, 09 đi cùng đường với TC_UC1.3_01, 04, 07; TC_UC1.3_11 (Hủy trên hộp thoại) xảy ra ở giao diện trước khi hàm được gọi.

**c) Bảng ca kiểm thử**

Tiền đề chung: người dùng `cb004` (`userId` = `u-cb004`), mật khẩu đang lưu `Canbo@2026`.

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số `body`) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.3_01 | WB_UC1.3_01 (P1) | TC_UC1.3_12 | `currentPassword` = `Canbo@2026`, `newPassword` = `confirmPassword` = `Abc@1234567890` | `checkPassword` → `true` | Trả về `{ message: "Đổi mật khẩu thành công" }`; `updatePassword(u-cb004, "Abc@1234567890")` được gọi | Đạt |
| UT_UC1.3_02 | WB_UC1.3_02 (P2) | TC_UC1.3_01 | `currentPassword` = `Canbo@2025` (sai), `newPassword` = `confirmPassword` = `Abc@1234567890` | `checkPassword` → `false` | Lỗi "Mật khẩu hiện tại không đúng"; `updatePassword` không được gọi | Đạt |
| UT_UC1.3_03 | WB_UC1.3_03 (P3, 5a Đ) | TC_UC1.3_04 | `currentPassword` = `Canbo@2026`, `newPassword` = `confirmPassword` = `Abc@123` (7 ký tự) | `checkPassword` → `true` | Lỗi "Mật khẩu mới phải dài 8–20 ký tự"; `updatePassword` không được gọi | Đạt |
| UT_UC1.3_04 | WB_UC1.3_04 (P3, 5b Đ) | TC_UC1.3_05 | `currentPassword` = `Canbo@2026`, `newPassword` = `confirmPassword` = `Abc@12345678901234567` (21 ký tự) | `checkPassword` → `true` | Lỗi "Mật khẩu mới phải dài 8–20 ký tự"; `updatePassword` không được gọi | Đạt |
| UT_UC1.3_05 | WB_UC1.3_05 (P4) | TC_UC1.3_07 | `currentPassword` = `Canbo@2026`, `newPassword` = `Abc@1234567890`, `confirmPassword` = `Abc@1234567891` | `checkPassword` → `true` | Lỗi "Mật khẩu xác nhận không khớp"; `updatePassword` không được gọi | Đạt |
| UT_UC1.3_06 | WB_UC1.3_06 (P5) | TC_UC1.3_10 | `currentPassword` = `newPassword` = `confirmPassword` = `Canbo@2026` | `checkPassword` → `true` | Lỗi "Mật khẩu mới không được trùng với mật khẩu hiện tại"; `updatePassword` không được gọi | Đạt |
| UT_UC1.3_07 | – (đặc tả X2: có ký tự đặc biệt) | TC_UC1.3_06 | `currentPassword` = `Canbo@2026`, `newPassword` = `confirmPassword` = `Abcd12345` (9 ký tự, không có ký tự đặc biệt) | `checkPassword` → `true` | Lỗi "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt" | **Không đạt** – `promise resolved "{ message: 'Đổi mật khẩu thành công' }" instead of rejecting` |

**d) Mã kiểm thử**

```ts
describe("changePassword – UC 1.3 Đổi mật khẩu", () => {
  test("UT_UC1.3_01 Test_ChangePassword_DuLieuHopLe_DoiThanhCong", async () => {
    // Dữ liệu: TC_UC1.3_12
    givenCurrentPassword(MK_HIEN_TAI);

    const res = await changePassword(CB004,
      { currentPassword: MK_HIEN_TAI, newPassword: MK_MOI, confirmPassword: MK_MOI });

    expect(res).toEqual({ message: "Đổi mật khẩu thành công" });
    expect(db.updatePassword).toHaveBeenCalledWith(CB004, MK_MOI);
  });

  test("UT_UC1.3_02 Test_ChangePassword_SaiMatKhauHienTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.3_01
    givenCurrentPassword(MK_HIEN_TAI);

    await expect(changePassword(CB004,
      { currentPassword: "Canbo@2025", newPassword: MK_MOI, confirmPassword: MK_MOI }))
      .rejects.toThrow("Mật khẩu hiện tại không đúng");
    expect(db.updatePassword).not.toHaveBeenCalled();
  });

  test("UT_UC1.3_03 Test_ChangePassword_MatKhauMoi7KyTu_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.3_04
    givenCurrentPassword(MK_HIEN_TAI);

    await expect(changePassword(CB004,
      { currentPassword: MK_HIEN_TAI, newPassword: "Abc@123", confirmPassword: "Abc@123" }))
      .rejects.toThrow("Mật khẩu mới phải dài 8–20 ký tự");
    expect(db.updatePassword).not.toHaveBeenCalled();
  });

  test("UT_UC1.3_04 Test_ChangePassword_MatKhauMoi21KyTu_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.3_05
    givenCurrentPassword(MK_HIEN_TAI);

    await expect(changePassword(CB004,
      { currentPassword: MK_HIEN_TAI, newPassword: "Abc@12345678901234567", confirmPassword: "Abc@12345678901234567" }))
      .rejects.toThrow("Mật khẩu mới phải dài 8–20 ký tự");
    expect(db.updatePassword).not.toHaveBeenCalled();
  });

  test("UT_UC1.3_05 Test_ChangePassword_XacNhanKhongKhop_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.3_07
    givenCurrentPassword(MK_HIEN_TAI);

    await expect(changePassword(CB004,
      { currentPassword: MK_HIEN_TAI, newPassword: MK_MOI, confirmPassword: "Abc@1234567891" }))
      .rejects.toThrow("Mật khẩu xác nhận không khớp");
    expect(db.updatePassword).not.toHaveBeenCalled();
  });

  test("UT_UC1.3_06 Test_ChangePassword_TrungMatKhauHienTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.3_10
    givenCurrentPassword(MK_HIEN_TAI);

    await expect(changePassword(CB004,
      { currentPassword: MK_HIEN_TAI, newPassword: MK_HIEN_TAI, confirmPassword: MK_HIEN_TAI }))
      .rejects.toThrow("Mật khẩu mới không được trùng với mật khẩu hiện tại");
    expect(db.updatePassword).not.toHaveBeenCalled();
  });

  // Ca dưới thiết kế theo đặc tả UC 1.3 (không có trong bộ ca hộp trắng).
  test("UT_UC1.3_07 Test_ChangePassword_KhongCoKyTuDacBiet_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.3_06
    givenCurrentPassword(MK_HIEN_TAI);

    await expect(changePassword(CB004,
      { currentPassword: MK_HIEN_TAI, newPassword: "Abcd12345", confirmPassword: "Abcd12345" }),
      "đặc tả X2: mật khẩu mới phải có ít nhất 1 ký tự đặc biệt")
      .rejects.toThrow("Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt");
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenCurrentPassword(MK_HIEN_TAI)` quy định mật khẩu đang lưu là `Canbo@2026`, nên stub `db.checkPassword` tự trả `true` / `false` tùy `currentPassword` mà ca truyền vào. Mọi test đều dùng cùng một lệnh Arrange này; chính cột *Đầu vào* quyết định nhánh của câu 2.
- **Act** (thực hiện) ← cột *Đầu vào* (lấy từ ca hộp đen ghi trong chú thích `// Dữ liệu: …`): gọi `changePassword(CB004, { currentPassword, newPassword, confirmPassword })` với đúng bộ giá trị của ca.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: giá trị trả về kiểm tra bằng `expect(res).toEqual({ message: … })`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc có / không ghi CSDL ở câu 11 kiểm tra bằng `expect(db.updatePassword).toHaveBeenCalledWith(CB004, MK_MOI)` / `.not.toHaveBeenCalled()`.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.3_01 | Dữ liệu TC_UC1.3_12: `givenCurrentPassword(MK_HIEN_TAI)`; `currentPassword` đúng → câu 2 Sai; MK mới 14 ký tự, khớp, khác MK cũ → câu 5, 7, 9 Sai | `changePassword(CB004, { currentPassword: MK_HIEN_TAI, newPassword: MK_MOI, confirmPassword: MK_MOI })` | `res` bằng `{ message: "Đổi mật khẩu thành công" }`; `updatePassword` được gọi với `(CB004, "Abc@1234567890")` (câu 11 đã chạy) |
| UT_UC1.3_02 | Dữ liệu TC_UC1.3_01: `currentPassword` = `"Canbo@2025"` → stub trả `false` → câu 2 Đúng | `changePassword(CB004, { currentPassword: "Canbo@2025", … })` | `rejects.toThrow` đúng thông báo câu 3; `updatePassword` không được gọi |
| UT_UC1.3_03 | Dữ liệu TC_UC1.3_04: MK mới `"Abc@123"` → 5a Đúng | `changePassword(CB004, { …, newPassword: "Abc@123", confirmPassword: "Abc@123" })` | `rejects.toThrow` đúng thông báo câu 6; `updatePassword` không được gọi |
| UT_UC1.3_04 | Dữ liệu TC_UC1.3_05: MK mới 21 ký tự → 5a Sai, 5b Đúng | `changePassword(CB004, { …, newPassword: "Abc@12345678901234567", … })` | Như UT_UC1.3_03 |
| UT_UC1.3_05 | Dữ liệu TC_UC1.3_07: `confirmPassword` = `"Abc@1234567891"` → câu 7 Đúng | `changePassword(CB004, { …, newPassword: MK_MOI, confirmPassword: "Abc@1234567891" })` | `rejects.toThrow` đúng thông báo câu 8; `updatePassword` không được gọi |
| UT_UC1.3_06 | Dữ liệu TC_UC1.3_10: MK mới = `MK_HIEN_TAI` → câu 9 Đúng | `changePassword(CB004, { currentPassword: MK_HIEN_TAI, newPassword: MK_HIEN_TAI, confirmPassword: MK_HIEN_TAI })` | `rejects.toThrow` đúng thông báo câu 10; `updatePassword` không được gọi |
| UT_UC1.3_07 | Dữ liệu TC_UC1.3_06: MK mới `"Abcd12345"` (hợp lệ theo mã, sai theo đặc tả X2) | `changePassword(CB004, { …, newPassword: "Abcd12345", confirmPassword: "Abcd12345" })` | `rejects.toThrow("Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt")`; tham số thứ hai của `expect` là thông điệp giải thích khi test không đạt |

Ca UT_UC1.3_07 được thiết kế theo đặc tả UC 1.3 (ràng buộc ký tự đặc biệt của X2, ca hộp đen TC_UC1.3_06), không có trong bộ ca hộp trắng.

#### 1.5. Kiểm thử tự động

**Kiểm thử bằng Playwright:** 16 ca kiểm thử hộp đen, mỗi ca một `test(...)` mang đúng mã ca. Kết quả chạy thực tế: **15 đạt / 1 không đạt**.

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.3_01 | Mật khẩu hiện tại sai | Mật khẩu hiện tại: `Canbo@2025` | Báo "Mật khẩu hiện tại không đúng"; không hiện hộp thoại xác nhận; mật khẩu không đổi. | `TC_UC1.3_01` (mục b) |
| TC_UC1.3_02 | Mật khẩu hiện tại để trống | Mật khẩu hiện tại: *(trống)* | Như TC_UC1.3_01. | `TC_UC1.3_02` (mục b) |
| TC_UC1.3_03 | Mật khẩu mới để trống | Mật khẩu mới: *(trống)*, Xác nhận: *(trống)* | Báo "Mật khẩu mới phải dài 8–20 ký tự"; mật khẩu không đổi. | `TC_UC1.3_03` (mục b) |
| TC_UC1.3_04 | Mật khẩu mới 7 ký tự (min-) | Mật khẩu mới: `Abc@123`, Xác nhận: `Abc@123` | Báo "Mật khẩu mới phải dài 8–20 ký tự"; mật khẩu không đổi. | `TC_UC1.3_04` (mục b) |
| TC_UC1.3_05 | Mật khẩu mới 21 ký tự (max+) | Mật khẩu mới: `Abc@12345678901234567`, Xác nhận: `Abc@12345678901234567` | Báo "Mật khẩu mới phải dài 8–20 ký tự"; mật khẩu không đổi. | `TC_UC1.3_05` (mục b) |
| TC_UC1.3_06 | Mật khẩu mới không có ký tự đặc biệt | Mật khẩu mới: `Abcd12345` (9 ký tự), Xác nhận: `Abcd12345` | Báo "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt"; mật khẩu không đổi. | `TC_UC1.3_06` (mục b) |
| TC_UC1.3_07 | Xác nhận khác Mật khẩu mới | Xác nhận: `Abc@1234567891` | Báo "Mật khẩu xác nhận không khớp"; quay lại biểu mẫu, mật khẩu không đổi. | `TC_UC1.3_07` (mục b) |
| TC_UC1.3_08 | Xác nhận chỉ khác chữ hoa / thường | Xác nhận: `abc@1234567890` | Như TC_UC1.3_07. | `TC_UC1.3_08` (mục b) |
| TC_UC1.3_09 | Xác nhận để trống | Xác nhận: *(trống)* | Như TC_UC1.3_07. | `TC_UC1.3_09` (mục b) |
| TC_UC1.3_10 | Mật khẩu mới trùng Mật khẩu hiện tại | Mật khẩu mới: `Canbo@2026`, Xác nhận: `Canbo@2026` | Báo "Mật khẩu mới không được trùng với mật khẩu hiện tại"; không ghi lịch sử, mật khẩu không đổi. | `TC_UC1.3_10` (mục b) |
| TC_UC1.3_11 | Hủy trên hộp thoại xác nhận | Dữ liệu chuẩn | Đóng hộp thoại, quay lại màn hình trước đó; bước 5 đăng nhập thành công (mật khẩu không đổi), không có dòng lịch sử mới. | `TC_UC1.3_11` (mục b) |
| TC_UC1.3_12 | Đổi thành công – giá trị danh nghĩa | Dữ liệu chuẩn: Mật khẩu mới `Abc@1234567890` (14 ký tự) | Hiện hộp thoại xác nhận; sau khi đồng ý báo "Đổi mật khẩu thành công", ghi 1 dòng lịch sử; bước 5 đăng nhập được bằng mật khẩu mới. | `TC_UC1.3_12` (mục b) |
| TC_UC1.3_13 | Mật khẩu mới 8 ký tự (min) | Mật khẩu mới: `Abc@1234`, Xác nhận: `Abc@1234` | Như TC_UC1.3_12. | `TC_UC1.3_13` (mục b) |
| TC_UC1.3_14 | Mật khẩu mới 9 ký tự (min+) | Mật khẩu mới: `Abc@12345`, Xác nhận: `Abc@12345` | Như TC_UC1.3_12. | `TC_UC1.3_14` (mục b) |
| TC_UC1.3_15 | Mật khẩu mới 19 ký tự (max-) | Mật khẩu mới: `Abc@123456789012345`, Xác nhận: `Abc@123456789012345` | Như TC_UC1.3_12. | `TC_UC1.3_15` (mục b) |
| TC_UC1.3_16 | Mật khẩu mới 20 ký tự (max) | Mật khẩu mới: `Abc@1234567890123456`, Xác nhận: `Abc@1234567890123456` | Như TC_UC1.3_12. | `TC_UC1.3_16` (mục b) |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.3: ĐỔI MẬT KHẨU (Nguyễn Hồng Phúc)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.3_01 … TC_UC1.3_16.
import { expect, expectMessage, login, loginOk, logout, test } from "./support/fixtures";
import { sql } from "./support/db";
import { auditCount, resetPassword, userRow } from "./support/test-data";

const CURRENT = "Canbo@2026"; // mật khẩu đang lưu của cb004
const STD = { current: CURRENT, next: "Abc@1234567890", confirm: "Abc@1234567890" }; // dữ liệu chuẩn

const MSG = {
  wrongCurrent: "Mật khẩu hiện tại không đúng",
  length: "Mật khẩu mới phải dài 8–20 ký tự",
  special: "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt",
  mismatch: "Mật khẩu xác nhận không khớp",
  same: "Mật khẩu mới không được trùng với mật khẩu hiện tại",
  success: "Đổi mật khẩu thành công",
};

async function storedHash() {
  const [row] = await sql(
    `select a.password from account a join auth_users u on u.id = a."userId" where u.username = 'cb004'`,
  );
  return row.password as string;
}

test.describe("UC 1.3 – Đổi mật khẩu", () => {
  let userId: string;

  test.beforeEach(async ({ page }) => {
    await resetPassword("CB004"); // trước mỗi ca mật khẩu được khôi phục về Canbo@2026
    userId = (await userRow("CB004")).id;
    await loginOk(page, "CB004", CURRENT);
    await page.goto("/my/change-password"); // bước 1: chọn "Đổi mật khẩu"
  });

  /** Bước 2–3: nhập biểu mẫu và nhấn "Lưu" (nút "Lưu mật khẩu"). */
  async function submit(page: import("@playwright/test").Page, d: typeof STD) {
    await page.locator("#currentPassword").fill(d.current);
    await page.locator("#newPassword").fill(d.next);
    await page.locator("#confirmPassword").fill(d.confirm);
    await page.getByRole("button", { name: "Lưu mật khẩu" }).click();
  }

  const confirmDialog = (page: import("@playwright/test").Page) =>
    page.getByRole("alertdialog", { name: "Xác nhận đổi mật khẩu" });

  /** Ca không hợp lệ: báo đúng thông báo, không hiện hộp thoại xác nhận, mật khẩu không đổi. */
  async function expectRejected(page: import("@playwright/test").Page, data: typeof STD, message: string) {
    const before = await storedHash();
    const historyBefore = await auditCount(userId, "CHANGE_PASSWORD");
    await submit(page, data);
    await expectMessage(page, message);
    await expect(confirmDialog(page)).toBeHidden();
    expect(await storedHash(), "mật khẩu không đổi").toBe(before);
    expect(await auditCount(userId, "CHANGE_PASSWORD"), "không ghi lịch sử").toBe(historyBefore);
  }

  test("TC_UC1.3_01 – Mật khẩu hiện tại sai", async ({ page }) => {
    await expectRejected(page, { ...STD, current: "Canbo@2025" }, MSG.wrongCurrent);
  });

  test("TC_UC1.3_02 – Mật khẩu hiện tại để trống", async ({ page }) => {
    await expectRejected(page, { ...STD, current: "" }, MSG.wrongCurrent);
  });

  test("TC_UC1.3_03 – Mật khẩu mới để trống", async ({ page }) => {
    await expectRejected(page, { ...STD, next: "", confirm: "" }, MSG.length);
  });

  test("TC_UC1.3_04 – Mật khẩu mới 7 ký tự (min-)", async ({ page }) => {
    await expectRejected(page, { ...STD, next: "Abc@123", confirm: "Abc@123" }, MSG.length);
  });

  test("TC_UC1.3_05 – Mật khẩu mới 21 ký tự (max+)", async ({ page }) => {
    const pw = "Abc@12345678901234567";
    expect(pw).toHaveLength(21);
    await expectRejected(page, { ...STD, next: pw, confirm: pw }, MSG.length);
  });

  test("TC_UC1.3_06 – Mật khẩu mới không có ký tự đặc biệt", async ({ page }) => {
    await expectRejected(page, { ...STD, next: "Abcd12345", confirm: "Abcd12345" }, MSG.special);
  });

  test("TC_UC1.3_07 – Xác nhận khác Mật khẩu mới", async ({ page }) => {
    await expectRejected(page, { ...STD, confirm: "Abc@1234567891" }, MSG.mismatch);
  });

  test("TC_UC1.3_08 – Xác nhận chỉ khác chữ hoa / thường", async ({ page }) => {
    await expectRejected(page, { ...STD, confirm: "abc@1234567890" }, MSG.mismatch);
  });

  test("TC_UC1.3_09 – Xác nhận để trống", async ({ page }) => {
    await expectRejected(page, { ...STD, confirm: "" }, MSG.mismatch);
  });

  test("TC_UC1.3_10 – Mật khẩu mới trùng Mật khẩu hiện tại", async ({ page }) => {
    await expectRejected(page, { ...STD, next: CURRENT, confirm: CURRENT }, MSG.same);
  });

  test("TC_UC1.3_11 – Hủy trên hộp thoại xác nhận", async ({ page }) => {
    const before = await storedHash();
    const historyBefore = await auditCount(userId, "CHANGE_PASSWORD");
    await submit(page, STD);
    await expect(confirmDialog(page)).toBeVisible();
    await confirmDialog(page).getByRole("button", { name: "Hủy" }).click(); // bước 4
    await expect(confirmDialog(page)).toBeHidden();
    await expect(page.locator("#currentPassword")).toBeVisible(); // quay lại biểu mẫu
    expect(await storedHash()).toBe(before);
    expect(await auditCount(userId, "CHANGE_PASSWORD")).toBe(historyBefore);
    // bước 5: đăng xuất, đăng nhập lại bằng mật khẩu cũ
    await logout(page);
    await loginOk(page, "CB004", CURRENT);
  });

  const success: Array<[string, string, string]> = [
    ["TC_UC1.3_12", "Đổi thành công – giá trị danh nghĩa (14 ký tự)", "Abc@1234567890"],
    ["TC_UC1.3_13", "Mật khẩu mới 8 ký tự (min)", "Abc@1234"],
    ["TC_UC1.3_14", "Mật khẩu mới 9 ký tự (min+)", "Abc@12345"],
    ["TC_UC1.3_15", "Mật khẩu mới 19 ký tự (max-)", "Abc@123456789012345"],
    ["TC_UC1.3_16", "Mật khẩu mới 20 ký tự (max)", "Abc@1234567890123456"],
  ];
  for (const [id, title, pw] of success) {
    test(`${id} – ${title}`, async ({ page }) => {
      const historyBefore = await auditCount(userId, "CHANGE_PASSWORD");
      await submit(page, { current: CURRENT, next: pw, confirm: pw });
      await expect(confirmDialog(page)).toBeVisible(); // hiện hộp thoại xác nhận
      await confirmDialog(page).getByRole("button", { name: "Xác nhận" }).click(); // "Đồng ý"
      await expectMessage(page, MSG.success);
      expect(await auditCount(userId, "CHANGE_PASSWORD"), "ghi 1 dòng lịch sử").toBe(historyBefore + 1);
      // bước 5: đăng xuất, đăng nhập lại bằng mật khẩu mới
      await logout(page);
      await login(page, "cb004", pw);
      await expect(page).not.toHaveURL(/\/login/, { timeout: 15_000 });
    });
  }
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.3_01 | Đạt | 4.7 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_02 | Đạt | 4.2 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_03 | Đạt | 4.3 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_04 | Đạt | 3.9 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_05 | Đạt | 4.5 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_06 | Không đạt | 12.3 | Không thấy thông báo "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt". Hệ thống hiển thị: "Mật khẩu mới phải dài 8–20 ký tự và chứa ít nhất 1 ký tự đặc biệt" |
| TC_UC1.3_07 | Đạt | 5.2 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_08 | Đạt | 4.1 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_09 | Đạt | 4.3 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_10 | Đạt | 4.1 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_11 | Đạt | 7.6 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_12 | Đạt | 12.8 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_13 | Đạt | 12.8 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_14 | Đạt | 12.3 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_15 | Đạt | 13.1 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.3_16 | Đạt | 12.8 | Hệ thống cho kết quả đúng như mong đợi. |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✓  169 UC 1.3 – Đổi mật khẩu › TC_UC1.3_01 – Mật khẩu hiện tại sai (4.7s)
  ✓  170 UC 1.3 – Đổi mật khẩu › TC_UC1.3_02 – Mật khẩu hiện tại để trống (4.2s)
  ✓  171 UC 1.3 – Đổi mật khẩu › TC_UC1.3_03 – Mật khẩu mới để trống (4.3s)
  ✓  172 UC 1.3 – Đổi mật khẩu › TC_UC1.3_04 – Mật khẩu mới 7 ký tự (min-) (3.9s)
  ✓  173 UC 1.3 – Đổi mật khẩu › TC_UC1.3_05 – Mật khẩu mới 21 ký tự (max+) (4.5s)
  ✘  174 UC 1.3 – Đổi mật khẩu › TC_UC1.3_06 – Mật khẩu mới không có ký tự đặc biệt (12.3s)
  ✓  175 UC 1.3 – Đổi mật khẩu › TC_UC1.3_07 – Xác nhận khác Mật khẩu mới (5.2s)
  ✓  176 UC 1.3 – Đổi mật khẩu › TC_UC1.3_08 – Xác nhận chỉ khác chữ hoa / thường (4.1s)
  ✓  177 UC 1.3 – Đổi mật khẩu › TC_UC1.3_09 – Xác nhận để trống (4.3s)
  ✓  178 UC 1.3 – Đổi mật khẩu › TC_UC1.3_10 – Mật khẩu mới trùng Mật khẩu hiện tại (4.1s)
  ✓  179 UC 1.3 – Đổi mật khẩu › TC_UC1.3_11 – Hủy trên hộp thoại xác nhận (7.6s)
  ✓  180 UC 1.3 – Đổi mật khẩu › TC_UC1.3_12 – Đổi thành công – giá trị danh nghĩa (14 ký tự) (12.8s)
  ✓  181 UC 1.3 – Đổi mật khẩu › TC_UC1.3_13 – Mật khẩu mới 8 ký tự (min) (12.8s)
  ✓  182 UC 1.3 – Đổi mật khẩu › TC_UC1.3_14 – Mật khẩu mới 9 ký tự (min+) (12.3s)
  ✓  183 UC 1.3 – Đổi mật khẩu › TC_UC1.3_15 – Mật khẩu mới 19 ký tự (max-) (13.1s)
  ✓  184 UC 1.3 – Đổi mật khẩu › TC_UC1.3_16 – Mật khẩu mới 20 ký tự (max) (12.8s)
```

**Nhận xét – lỗi phát hiện**

- **Thông báo gộp:** hệ thống chỉ có một câu "Mật khẩu mới phải dài 8–20 ký tự và chứa ít nhất 1 ký tự đặc biệt" cho cả ràng buộc độ dài và ràng buộc ký tự đặc biệt. Các ca về độ dài (TC_UC1.3_03 – 05) vẫn đạt vì câu của hệ thống chứa nguyên văn câu mong đợi; TC_UC1.3_06 (thiếu ký tự đặc biệt) không đạt vì đặc tả tách riêng câu "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt".
- Các ca thành công đều kiểm tra được đủ ba ý của kết quả mong đợi: hộp thoại xác nhận, ghi 1 dòng lịch sử `CHANGE_PASSWORD`, đăng nhập lại được bằng mật khẩu mới.

### 2. Thêm mới tài khoản người dùng (UC 1.5)

#### 2.1. Đặc tả chức năng

**a) Mục đích và phạm vi**

- *Mục đích:* cấp quyền truy cập hệ thống cho một cán bộ đã có hồ sơ nhân sự: tạo tài khoản gắn với đúng một hồ sơ, gán vai trò quyết định các chức năng được dùng, và gửi mật khẩu tạm thời qua email để người dùng tự đăng nhập rồi đổi mật khẩu (UC 1.3).
- *Người dùng:* Quản trị viên (đã đăng nhập).
- *Phạm vi:* mỗi lần tạo **một** tài khoản cho **một** hồ sơ nhân sự đã tồn tại; không tạo hồ sơ nhân sự mới, không cho Quản trị viên tự đặt mật khẩu (mật khẩu tạm thời do hệ thống sinh). Tài khoản mới ở trạng thái "Đang hoạt động" *(giả định)*, tên đăng nhập là mã hồ sơ viết thường (ví dụ `cb010`) *(giả định)*; Email được lưu ở dạng chữ thường. Khóa / mở khóa thuộc UC 1.7.
- *Cách dùng:* tại danh sách tài khoản nhấn "Thêm mới người dùng" → nhập biểu mẫu → nhấn "Lưu" (hoặc nhấn "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Email | Chuỗi ký tự | Có | Sau khi bỏ khoảng trắng đầu/cuối: đúng dạng `tên@tên-miền` – có đúng một `@`, phần tên trước `@` không rỗng, phần sau `@` có ít nhất một dấu `.` và đuôi tên miền gồm ít nhất 2 chữ cái | `độ dài ≤ 255` ký tự (giới hạn cột Email trong CSDL) | Duy nhất: chưa tài khoản nào dùng email này, so sánh **không phân biệt** chữ hoa / thường | Trống: "Vui lòng nhập Email"; sai định dạng: "Email không đúng định dạng"; quá dài: "Email không được vượt quá 255 ký tự" *(giả định nội dung)*; trùng: "Email đã tồn tại" |
| X2 | Hồ sơ nhân sự liên kết | Ô chọn có tìm kiếm theo mã hồ sơ (gõ mã hoặc chọn từ gợi ý) | Có | Mã của một hồ sơ đã có trong CSDL | – | Hồ sơ chưa liên kết với tài khoản nào (quan hệ 1–1) | Chưa chọn: "Vui lòng chọn hồ sơ nhân sự"; không tồn tại hoặc đã có tài khoản: "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" *(một thông báo chung như mã nguồn, thay cho hai thông báo riêng của BR5, BR6 cũ)* |
| X3 | Vai trò | Danh sách chọn | Có | Một trong 4 vai trò: Quản trị viên, Phòng TCCB, Phòng TCKT, Cán bộ nhân sự | – | – | Chưa chọn: "Vui lòng chọn vai trò"; mã vai trò không có trong hệ thống (chỉ xảy ra khi gọi API trực tiếp, danh sách chọn không có giá trị này): "Vai trò không hợp lệ" |
| – | Mật khẩu tạm thời | Hệ thống sinh | – | Người dùng không nhập; chỉ gửi tới Email đã nhập | – | – | – |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | Nút "Hủy" | Nhấn "Hủy" trước khi "Lưu" thì quay lại danh sách tài khoản, không kiểm tra, không lưu. |
| RB2 | X1, X2, X3 | Khi nhấn "Lưu", kiểm tra trước các trường **bắt buộc** theo thứ tự X1, X2, X3; sau đó kiểm tra định dạng, độ dài của X1. Gặp lỗi đầu tiên thì dừng, chỉ báo lỗi đó, giữ dữ liệu đã nhập *(giả định)*. |
| RB3 | X1 ↔ CSDL | Chỉ khi RB2 qua hết mới tra CSDL: Email (đã bỏ khoảng trắng, đổi về chữ thường) chưa được dùng – `Binh.TT@tlu.edu.vn` coi như trùng `binh.tt@tlu.edu.vn`. |
| RB4 | X2 ↔ CSDL | Sau RB3: hồ sơ tồn tại và chưa liên kết tài khoản (mỗi hồ sơ gắn tối đa một tài khoản). |
| RB5 | X3 ↔ CSDL | Sau RB4: mã vai trò có trong hệ thống. |
| RB6 | Lưu ↔ Gửi email | Tài khoản được lưu và liên kết hồ sơ trước, sau đó mới sinh mật khẩu tạm thời và gửi email; gửi email thất bại **không** hủy tài khoản đã lưu (E3). Việc gửi thư do dịch vụ gửi thư thực hiện sau khi hàm `createAccount` lưu xong *(giả định)*. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Mọi trường hợp lệ, Email chưa dùng, hồ sơ chưa có tài khoản, gửi email thành công | "Tạo tài khoản thành công"; tài khoản mới hiện trong danh sách | Thêm 1 tài khoản (Email lưu đủ độ dài, hồ sơ liên kết, vai trò, mật khẩu tạm thời); thêm 1 dòng lịch sử; hộp thư của Email nhận mật khẩu tạm thời |
| Như trên nhưng gửi email thất bại | "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau." | Tài khoản vẫn được lưu đầy đủ; không có email gửi đi |
| Bỏ trống X1 / chưa chọn X2 / chưa chọn X3 | Thông báo của trường bắt buộc đầu tiên bị thiếu (bảng b) | Không thay đổi |
| X1 sai định dạng hoặc quá 255 ký tự | "Email không đúng định dạng" / "Email không được vượt quá 255 ký tự" | Không thay đổi |
| X1 đã được tài khoản khác dùng | "Email đã tồn tại" | Không thay đổi |
| X2 không tồn tại hoặc đã có tài khoản | "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Không thay đổi |
| Nhấn "Hủy" | Quay lại danh sách tài khoản | Không thay đổi |

#### 2.2. Kiểm thử hộp đen

*Cách làm:* xét lần lượt từng biến X1–X3 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (đúng / sai định dạng, đã có / chưa có trong CSDL…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**.

**a) Xét biến X1 – Email**

*Ràng buộc:* bắt buộc; đúng dạng `tên@tên-miền`; `độ dài ≤ 255`; chưa được tài khoản nào dùng (không phân biệt hoa / thường).

*Phân vùng tương đương:* gộp ràng buộc về định dạng với ràng buộc "chưa có trong CSDL" để các vùng **rời nhau** và phủ hết mọi giá trị (xét sau khi bỏ khoảng trắng đầu/cuối):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X1-V1 | Đúng dạng `tên@tên-miền` (đuôi tên miền ≥ 2 chữ cái) và **chưa có** trong CSDL | Có | `long.dv@tlu.edu.vn` |
| X1-N1 | Có dữ liệu nhưng không có ký tự `@` | Không | `long.dvtlu.edu.vn` |
| X1-N2 | Có `@` nhưng sai cấu trúc: phần tên hoặc phần tên miền rỗng, tên miền thiếu dấu `.`, đuôi dưới 2 chữ cái, hoặc có hơn một `@` | Không | `long.dv@` |
| X1-N3 | Không có dữ liệu: để trống hoặc chỉ gồm khoảng trắng | Không | *(trống)* |
| X1-N4 | Đúng định dạng, **đã có** trong CSDL, viết giống hệt | Không | `binh.tt@tlu.edu.vn` (email của tài khoản `cb002`) |
| X1-N5 | Đúng định dạng, **đã có** trong CSDL, chỉ khác chữ hoa / thường | Không | `Binh.TT@tlu.edu.vn` |

→ Chốt: **6 vùng** (1 hợp lệ, 5 không hợp lệ).

*Giá trị biên* của độ dài (cận đóng một phía `≤ 255`, bước 1 ký tự). Phía dưới không có cận về số ký tự – chuỗi rỗng đã là X1-N3, chuỗi ngắn bị loại hay được nhận là do định dạng chứ không do độ dài – nên không có `min-`, `min`, `min+`; `nom` là một Email điển hình. Chuỗi biên ký hiệu `E(m)` = `long.dv` + 57 chữ `x` + `@` + 59 chữ `a` + `.` + 59 chữ `b` + `.` + m chữ `c` + `.tlu.edu.vn`, dài `64 + 1 + 59 + 1 + 59 + 1 + m + 11 = 196 + m` ký tự; mỗi nhãn tên miền ≤ 63 ký tự nên `E(m)` luôn đúng định dạng và chưa có trong CSDL (thuộc X1-V1), chỉ độ dài thay đổi.

| nom | max- | max | max+ |
| :---: | :---: | :---: | :---: |
| 18 (`long.dv@tlu.edu.vn`) | 254 (`E(58)`) | 255 (`E(59)`) | 256 (`E(60)`) |

*Bảng quyết định của biến X1* (kết hợp vùng và biên):

- **C1:** Email có dữ liệu (không thuộc X1-N3). **C2:** Đúng định dạng (không thuộc X1-N1, N2). **C3:** `độ dài ≤ 255`. **C4:** Chưa có trong CSDL (không thuộc X1-N4, N5).
- **A1:** "Vui lòng nhập Email". **A2:** "Email không đúng định dạng". **A3:** "Email không được vượt quá 255 ký tự". **A4:** "Email đã tồn tại". **A5:** Email hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 |
| Giá trị kiểm thử lấy từ | X1-N3 | X1-N1, X1-N2 | max+ = 256 | X1-N4, X1-N5 | nom = 18, max- = 254, max = 255 (đều thuộc X1-V1) |
| Số giá trị | 1 | 2 | 1 | 2 | 3 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X1:* 6 vùng, 5 luật → **9 giá trị kiểm thử** (6 không hợp lệ ở R1–R4, 3 hợp lệ ở R5).

**b) Xét biến X2 – Hồ sơ nhân sự liên kết**

*Ràng buộc:* bắt buộc chọn; hồ sơ đã có trong CSDL; chưa liên kết tài khoản nào.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X2-V1 | Hồ sơ có trong CSDL, chưa liên kết tài khoản | Có | `CB010 - Đỗ Văn Long` | Đi tiếp |
| X2-N1 | Chưa chọn hồ sơ | Không | *(chưa chọn)* | "Vui lòng chọn hồ sơ nhân sự" |
| X2-N2 | Mã hồ sơ không có trong CSDL | Không | `CB998` | "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" |
| X2-N3 | Hồ sơ có trong CSDL nhưng đã liên kết tài khoản | Không | `CB004 - Phạm Thị Dung` (đã có tài khoản `cb004`) | "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" |

*Giá trị biên:* không có – mã hồ sơ là mã định danh, không có thứ tự.

*Bảng quyết định của biến X2:*

- **C1:** Đã chọn hồ sơ (không thuộc X2-N1). **C2:** Hồ sơ có trong CSDL (không thuộc X2-N2). **C3:** Hồ sơ chưa liên kết tài khoản (X2-V1).
- **A1:** "Vui lòng chọn hồ sơ nhân sự". **A2:** "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác". **A3:** Hồ sơ hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X2-N1 | X2-N2 | X2-N3 | X2-V1 |
| Số giá trị | 1 | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X2:* 4 vùng, 4 luật → **4 giá trị kiểm thử** (1 hợp lệ, 3 không hợp lệ).

**c) Xét biến X3 – Vai trò**

*Ràng buộc:* bắt buộc chọn một trong 4 vai trò; mã vai trò phải có trong hệ thống.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X3-V1 | Đã chọn một trong 4 vai trò | Có | `Cán bộ nhân sự` | Đi tiếp |
| X3-N1 | Chưa chọn vai trò | Không | *(chưa chọn)* | "Vui lòng chọn vai trò" |
| X3-N2 | Mã vai trò không có trong hệ thống | Không | – (không tạo được từ giao diện) | "Vai trò không hợp lệ" |

Vùng X3-N2 không tạo được từ giao diện (danh sách chọn chỉ có 4 vai trò) nên không có ca hộp đen; vùng này được phủ ở kiểm thử đơn vị (UT_UC1.5_05, bổ sung từ hộp trắng).

*Giá trị biên:* không có (danh sách không có thứ tự).

*Bảng quyết định của biến X3:*

- **C1:** Đã chọn vai trò (không thuộc X3-N1). **C2:** Mã vai trò có trong hệ thống (không thuộc X3-N2).
- **A1:** "Vui lòng chọn vai trò". **A2:** "Vai trò không hợp lệ". **A3:** Vai trò hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X3-N1 | X3-N2 (không tạo được từ giao diện) | X3-V1 |
| Số giá trị | 1 | 0 | 1 |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2².

*Kết luận biến X3:* 3 vùng, 3 luật; 2 vùng tạo được từ giao diện → **2 giá trị kiểm thử** hộp đen (1 hợp lệ, 1 không hợp lệ).

**d) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của từng biến ở mục a–c); thứ tự điều kiện là thứ tự kiểm tra ở RB1–RB6. Điều kiện X3-C2 (mã vai trò có trong hệ thống) luôn Đúng khi thao tác trên giao diện nên không đưa vào bảng. Điều kiện C8 không phải dữ liệu nhập mà là kết quả của dịch vụ gửi thư (luồng ngoại lệ E3 của Use Case).

- **C1:** Quản trị viên nhấn "Lưu" (không nhấn "Hủy"). **C2:** Email có dữ liệu (X1-C1). **C3:** Đã chọn hồ sơ (X2-C1). **C4:** Đã chọn vai trò (X3-C1). **C5:** Email đúng định dạng và độ dài (X1-C2, C3). **C6:** Email chưa có trong CSDL (X1-C4). **C7:** Hồ sơ tồn tại và chưa liên kết tài khoản (X2-C2, C3). **C8:** Gửi email mật khẩu tạm thời thành công.
- **A1:** Quay lại danh sách, không lưu. **A2:** "Vui lòng nhập Email". **A3:** "Vui lòng chọn hồ sơ nhân sự". **A4:** "Vui lòng chọn vai trò". **A5:** Báo lỗi định dạng / độ dài Email (A2, A3 của X1). **A6:** "Email đã tồn tại". **A7:** "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác". **A8:** Lưu tài khoản, báo "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau.". **A9:** Lưu tài khoản, gửi email, báo "Tạo tài khoản thành công".

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T | T | T | T |
| C2 | – | F | T | T | T | T | T | T | T |
| C3 | – | – | F | T | T | T | T | T | T |
| C4 | – | – | – | F | T | T | T | T | T |
| C5 | – | – | – | – | F | T | T | T | T |
| C6 | – | – | – | – | – | F | T | T | T |
| C7 | – | – | – | – | – | – | F | T | T |
| C8 | – | – | – | – | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 | A7 | A8 | A9 |
| Giá trị kiểm thử (từ mục a–c) | dữ liệu chuẩn | X1-R1 | X2-R1 | X3-R1 | X1-R2 (N1, N2), X1-R3 | X1-R4 (N4, N5) | X2-R2, X2-R3 | dữ liệu chuẩn | các giá trị hợp lệ của X1–X3 |
| Số ca kiểm thử | 1 | 1 | 1 | 1 | 3 | 2 | 2 | 1 | 3 |

*Kiểm tra đầy đủ:* 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 256 = 2⁸.

*Số ca của luật R9 (thành công):* theo quy tắc giá trị biên, mỗi lần chỉ cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: X1 nom (`long.dv@tlu.edu.vn`, 18 ký tự), X2-V1 (`CB010`), X3-V1 (`Cán bộ nhân sự`).
- X1 chạy qua max-, max: **2** ca. X2, X3 không có biên.
- R9 = 1 + 2 = **3** ca; mọi giá trị hợp lệ của X1–X3 đều xuất hiện ít nhất một lần.

*Kết luận:* bảng quyết định có 9 luật, suy ra **1 + 1 + 1 + 1 + 3 + 2 + 2 + 1 + 3 = 15 ca kiểm thử** (11 ca không hợp lệ / hủy, 1 ca lưu nhưng không gửi được email, 3 ca thành công). Tổng này khớp với số giá trị kiểm thử của các biến: 6 giá trị không hợp lệ của X1 + 3 của X2 + 1 của X3 + 1 ca hủy + 1 ca gửi email thất bại + 3 ca thành công = 15.

**e) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* đăng nhập bằng tài khoản Quản trị viên. "Dữ liệu chuẩn" = Email `long.dv@tlu.edu.vn`, Hồ sơ `CB010 - Đỗ Văn Long`, Vai trò `Cán bộ nhân sự`. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với dữ liệu chuẩn. CSDL có sẵn (khôi phục trước mỗi ca): tài khoản `cb002` dùng email `binh.tt@tlu.edu.vn`; hồ sơ `CB004 - Phạm Thị Dung` đã có tài khoản `cb004`; hồ sơ `CB010` chưa có tài khoản; không có hồ sơ `CB998`. Dịch vụ gửi thư hoạt động bình thường, trừ ca TC_UC1.5_12. `E(m)` là chuỗi Email biên ở mục a.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.5_01** | Nhấn "Hủy" trên biểu mẫu | R1 | 1. Tại danh sách tài khoản, nhấn "Thêm mới người dùng".<br>2. Nhập dữ liệu chuẩn.<br>3. Nhấn "Hủy". | Dữ liệu chuẩn | Quay lại danh sách tài khoản; không có tài khoản `cb010`. |
| **TC_UC1.5_02** | Email để trống | R2 – X1-R1 | 1. Nhấn "Thêm mới người dùng".<br>2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Lưu". | Email: *(trống)* | Báo "Vui lòng nhập Email"; quay lại biểu mẫu, không tạo tài khoản. |
| **TC_UC1.5_03** | Chưa chọn hồ sơ nhân sự | R3 – X2-R1 | Như TC_UC1.5_02. | Hồ sơ: *(chưa chọn)* | Báo "Vui lòng chọn hồ sơ nhân sự"; không tạo tài khoản. |
| **TC_UC1.5_04** | Chưa chọn vai trò | R4 – X3-R1 | Như TC_UC1.5_02. | Vai trò: *(chưa chọn)* | Báo "Vui lòng chọn vai trò"; không tạo tài khoản. |
| **TC_UC1.5_05** | Email thiếu ký tự `@` | R5 – X1-R2 (N1) | Như TC_UC1.5_02. | Email: `long.dvtlu.edu.vn` | Báo "Email không đúng định dạng"; không tạo tài khoản. |
| **TC_UC1.5_06** | Email thiếu tên miền sau `@` | R5 – X1-R2 (N2) | Như TC_UC1.5_02. | Email: `long.dv@` | Báo "Email không đúng định dạng"; không tạo tài khoản. |
| **TC_UC1.5_07** | Email dài 256 ký tự (max+) | R5 – X1-R3 | Như TC_UC1.5_02. | Email: `E(60)` (256 ký tự) | Báo "Email không được vượt quá 255 ký tự"; không tạo tài khoản. |
| **TC_UC1.5_08** | Email trùng email đã có | R6 – X1-R4 (N4) | Như TC_UC1.5_02. | Email: `binh.tt@tlu.edu.vn` | Báo "Email đã tồn tại"; không tạo tài khoản, tài khoản `cb002` không đổi. |
| **TC_UC1.5_09** | Email trùng nhưng khác chữ hoa / thường | R6 – X1-R4 (N5) | Như TC_UC1.5_02. | Email: `Binh.TT@tlu.edu.vn` | Như TC_UC1.5_08. |
| **TC_UC1.5_10** | Hồ sơ nhân sự không tồn tại | R7 – X2-R2 (N2) | Như TC_UC1.5_02 (gõ mã hồ sơ vào ô tìm kiếm). | Hồ sơ: `CB998` | Báo "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"; không tạo tài khoản. |
| **TC_UC1.5_11** | Hồ sơ đã có tài khoản | R7 – X2-R3 (N3) | Như TC_UC1.5_02. | Hồ sơ: `CB004 - Phạm Thị Dung` | Như TC_UC1.5_10; hồ sơ `CB004` vẫn chỉ liên kết tài khoản `cb004`. |
| **TC_UC1.5_12** | Gửi email mật khẩu tạm thời thất bại | R8 | Tiền đề: tắt dịch vụ gửi thư trên môi trường kiểm thử.<br>1–3. Như TC_UC1.5_02 với dữ liệu chuẩn. | Dữ liệu chuẩn | Báo "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau."; tài khoản `cb010` vẫn được lưu và liên kết hồ sơ `CB010`; không có email gửi đi. |
| **TC_UC1.5_13** | Thêm thành công – giá trị danh nghĩa | R9 – nom | 1–3. Như TC_UC1.5_02 với dữ liệu chuẩn.<br>4. Kiểm tra hộp thư của Email. | Email: `long.dv@tlu.edu.vn` (18 ký tự), Hồ sơ `CB010`, Vai trò `Cán bộ nhân sự` | Báo "Tạo tài khoản thành công"; tài khoản `cb010` hiện trong danh sách, vai trò Cán bộ nhân sự, liên kết hồ sơ `CB010`; ghi lịch sử; hộp thư nhận email chứa mật khẩu tạm thời. |
| **TC_UC1.5_14** | Email dài 254 ký tự (max-) | R9 – X1 max- | Như TC_UC1.5_13. | Email: `E(58)` (254 ký tự), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu đủ 254 ký tự (không bị cắt). |
| **TC_UC1.5_15** | Email dài 255 ký tự (max) | R9 – X1 max | Như TC_UC1.5_13. | Email: `E(59)` (255 ký tự), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu đủ 255 ký tự (không bị cắt). |

#### 2.3. Kiểm thử hộp trắng

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `createAccount(data)` – tạo tài khoản cho một hồ sơ nhân sự. Điểm cuối API tham chiếu: `POST /api/accounts`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function createAccount(data) {
  const email = data.email.trim().toLowerCase();                       // 1
  const existing = await db.findUserByEmail(email);                    // 2
  if (existing)                                                        // 3
    throw new Error("Email đã tồn tại");                               // 4
  const employee = await db.findEmployee(data.employeeId);             // 5
  if (!employee || employee.userId)                                    // 6
    throw new Error("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"); // 7
  const role = await db.findRole(data.roleCode);                       // 8
  if (!role)                                                           // 9
    throw new Error("Vai trò không hợp lệ");                           // 10
  const user = await db.insertUser(email, employee, role);             // 11
  await db.linkEmployee(employee.id, user.id);                         // 12
  return { username: user.username, message: "Tạo tài khoản thành công" }; // 13
}
```

*Ghi chú:* `db.insertUser` lấy mã cán bộ (viết thường) làm tên đăng nhập; `employee.userId` khác rỗng nghĩa là hồ sơ đã liên kết với một tài khoản. Tiền đề của hàm: đăng nhập Quản trị viên `cb001`; tài khoản `cb002` đã dùng email `binh.tt@tlu.edu.vn`; hồ sơ `CB010` chưa có tài khoản, hồ sơ `CB004` đã liên kết tài khoản `cb004`; không có hồ sơ `CB998`.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n12["1,2"]
    n12 --> n3{3}
    n3 -->|"Đ: email đã có"| n4[4]
    n3 -->|"S: email mới"| n5[5]
    n5 --> n6{6}
    n6 -->|"Đ: hồ sơ không hợp lệ"| n7[7]
    n6 -->|"S: hồ sơ chưa liên kết"| n8[8]
    n8 --> n9{9}
    n9 -->|"Đ: không có vai trò"| n10[10]
    n9 -->|"S: vai trò hợp lệ"| n1113["11,12,13"]
    n4 --> E(((end)))
    n7 --> E
    n10 --> E
    n1113 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 3 lệnh `throw` (4, 7, 10) và đoạn tạo tài khoản (11, 12, 13) nằm trên 4 nhánh khác nhau, mỗi nhánh kết thúc hàm, nên cần 4 đường đi riêng. Với mỗi đường, chọn email, hồ sơ và vai trò sao cho các điểm quyết định đứng trước nhận nhánh Sai, còn điểm ngay trước lệnh cần phủ nhận nhánh Đúng. Đầu ra mong đợi là thông báo của lệnh `throw` / `return` ở cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.5_01 | start → 1 → 2 → 3 → 5 → 6 → 8 → 9 → 11 → 12 → 13 → end | `email` = "long.dv@tlu.edu.vn", `employeeId` = hồ sơ `CB010` (chưa có tài khoản), `roleCode` = "EMPLOYEE" | "Tạo tài khoản thành công", `username = "cb010"`; hồ sơ `CB010` được liên kết tài khoản mới | Đúng như mong đợi |
| WB_UC1.5_02 | start → 1 → 2 → 3 → 4 → end | `email` = "binh.tt@tlu.edu.vn" (đã có), `employeeId` = hồ sơ `CB010`, `roleCode` = "EMPLOYEE" | Lỗi "Email đã tồn tại" | Đúng như mong đợi |
| WB_UC1.5_03 | start → 1 → 2 → 3 → 5 → 6 → 7 → end | `email` = "long.dv@tlu.edu.vn", `employeeId` = hồ sơ `CB998` (không có trong CSDL), `roleCode` = "EMPLOYEE" | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi |
| WB_UC1.5_05 | start → 1 → 2 → 3 → 5 → 6 → 8 → 9 → 10 → end | `email` = "long.dv@tlu.edu.vn", `employeeId` = hồ sơ `CB010`, `roleCode` = "KHACH" (mã vai trò không có trong hệ thống) | Lỗi "Vai trò không hợp lệ" | Đúng như mong đợi |

**Độ bao phủ C1 = 13/13 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.5_01, WB_UC1.5_02, WB_UC1.5_03, WB_UC1.5_05}** (4 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca gốc WB_UC1.5_01 đi nhánh Sai ở cả 3 điểm quyết định (tạo tài khoản thành công); WB_UC1.5_02, 03, 05 mỗi ca lật đúng một điểm quyết định sang nhánh Đúng. WB_UC1.5_06 đi lại nhánh 3 Đúng với email khác hoa/thường để kiểm tra câu 1 chuẩn hóa chữ thường.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 3 | `existing` | WB_UC1.5_02, 06 | WB_UC1.5_01, 03, 05 |
| 6 | `!employee \|\| employee.userId` | WB_UC1.5_03 | WB_UC1.5_01, 05 |
| 9 | `!role` | WB_UC1.5_05 | WB_UC1.5_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.5_01 | start → 1 → 2 → 3 → 5 → 6 → 8 → 9 → 11 → 12 → 13 → end | `email` = "long.dv@tlu.edu.vn", hồ sơ `CB010`, `roleCode` = "EMPLOYEE" | "Tạo tài khoản thành công", `username = "cb010"` | Đúng như mong đợi |
| WB_UC1.5_02 | start → 1 → 2 → 3 → 4 → end | `email` = "binh.tt@tlu.edu.vn" (đã có) | Lỗi "Email đã tồn tại" | Đúng như mong đợi |
| WB_UC1.5_03 | start → 1 → 2 → 3 → 5 → 6 → 7 → end | `email` = "long.dv@tlu.edu.vn", `employeeId` không có trong CSDL | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi |
| WB_UC1.5_05 | start → 1 → 2 → 3 → 5 → 6 → 8 → 9 → 10 → end | `email` = "long.dv@tlu.edu.vn", hồ sơ `CB010`, `roleCode` = "KHACH" | Lỗi "Vai trò không hợp lệ" | Đúng như mong đợi |
| WB_UC1.5_06 | start → 1 → 2 → 3 → 4 → end | `email` = "Binh.TT@tlu.edu.vn" (chỉ khác hoa/thường), `employeeId` = hồ sơ `CB010`, `roleCode` = "EMPLOYEE" | Lỗi "Email đã tồn tại"; `CB010` không được liên kết tài khoản nào | Đúng như mong đợi |

**Độ bao phủ C2 = 6/6 nhánh = 100%** (01, 02, 03, 05 ứng với 4 đường cơ sở; 06 là dữ liệu thứ hai của đường 1, 2, 3, 4 để kiểm tra câu 1 chuẩn hóa chữ thường).

*Độ phức tạp cyclomatic:* đồ thị ở mục b có N = 12 đỉnh (kể cả `start`, `end`), E = 14 cạnh, P = 3 điểm quyết định (3, 6, 9) ⇒ V(G) = E − N + 2 = 14 − 12 + 2 = 4 = P + 1, đúng bằng 4 đường cơ sở WB_UC1.5_01, 02, 03, 05.

*Kết luận C2:* bộ ca **{WB_UC1.5_01, WB_UC1.5_02, WB_UC1.5_03, WB_UC1.5_05}** (4 ca) đạt C2 = 100%; WB_UC1.5_06 là ca bổ sung, không cần cho C2.

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 6 tách thành **6a** `!employee` và **6b** `employee.userId` (hồ sơ đã liên kết); với `||`, 6a Đúng thì sang câu 7 luôn, không xét 6b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n12["1,2"]
    n12 --> n3{3}
    n3 -->|Đ| n4[4]
    n3 -->|S| n5[5]
    n5 --> n6a{"6a: !employee"}
    n6a -->|Đ| n7[7]
    n6a -->|S| n6b{"6b: đã liên kết"}
    n6b -->|Đ| n7
    n6b -->|S| n8[8]
    n8 --> n9{9}
    n9 -->|Đ| n10[10]
    n9 -->|S| n1113["11,12,13"]
    n4 --> E(((end)))
    n7 --> E
    n10 --> E
    n1113 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* WB_UC1.5_03 (hồ sơ không tồn tại) cho 6a = Đ nên 6b không được xét; muốn 6b = Đ thì hồ sơ phải tồn tại (6a Sai) nhưng đã liên kết tài khoản, nên thêm ca WB_UC1.5_04.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 3 | `existing` | WB_UC1.5_02 | WB_UC1.5_01, 03, 04, 05 |
| 6a | `!employee` | WB_UC1.5_03 | WB_UC1.5_01, 04, 05 |
| 6b | `employee.userId` | WB_UC1.5_04 | WB_UC1.5_01, 05 |
| 9 | `!role` | WB_UC1.5_05 | WB_UC1.5_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.5_01 | start → 1 → 2 → 3 → 5 → 6a → 6b → 8 → 9 → 11 → 12 → 13 → end | `email` = "long.dv@tlu.edu.vn", hồ sơ `CB010` (chưa liên kết), `roleCode` = "EMPLOYEE" | "Tạo tài khoản thành công", `username = "cb010"` | Đúng như mong đợi |
| WB_UC1.5_02 | start → 1 → 2 → 3 → 4 → end | `email` = "binh.tt@tlu.edu.vn" (đã có) | Lỗi "Email đã tồn tại" | Đúng như mong đợi |
| WB_UC1.5_03 | start → 1 → 2 → 3 → 5 → 6a → 7 → end | `email` = "long.dv@tlu.edu.vn", `employeeId` = hồ sơ `CB998` (không có) | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi |
| WB_UC1.5_04 | start → 1 → 2 → 3 → 5 → 6a → 6b → 7 → end | `email` = "long.dv@tlu.edu.vn", `employeeId` = hồ sơ `CB004` (đã liên kết tài khoản `cb004`), `roleCode` = "EMPLOYEE" | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi |
| WB_UC1.5_05 | start → 1 → 2 → 3 → 5 → 6a → 6b → 8 → 9 → 10 → end | `email` = "long.dv@tlu.edu.vn", hồ sơ `CB010`, `roleCode` = "KHACH" | Lỗi "Vai trò không hợp lệ" | Đúng như mong đợi |

**Độ bao phủ C3 = 8/8 giá trị điều kiện con = 100%** (3, 6a, 6b, 9 đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.5_01, WB_UC1.5_02, WB_UC1.5_03, WB_UC1.5_04, WB_UC1.5_05}** (5 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của tham số `data`; đỉnh `if` không def, không c-use, biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 5, 8, 11 (`throw`) và 14 (`return`). Hàm không có vòng lặp nên không có kiểm thử vòng lặp.

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `data` – def tham số |
| 2 | `const email = data.email.trim().toLowerCase()` (câu 1) |
| 3 | `const existing = await db.findUserByEmail(email)` (câu 2) |
| 4 | `if (existing)` (câu 3) |
| 5 | `throw new Error("Email đã tồn tại")` (câu 4) |
| 6 | `const employee = await db.findEmployee(data.employeeId)` (câu 5) |
| 7 | `if (!employee \|\| employee.userId)` (câu 6) |
| 8 | `throw new Error("Hồ sơ nhân sự không tồn tại …")` (câu 7) |
| 9 | `const role = await db.findRole(data.roleCode)` (câu 8) |
| 10 | `if (!role)` (câu 9) |
| 11 | `throw new Error("Vai trò không hợp lệ")` (câu 10) |
| 12 | `const user = await db.insertUser(email, employee, role)` (câu 11) |
| 13 | `await db.linkEmployee(employee.id, user.id)` (câu 12) |
| 14 | `return { username: user.username, message: … }` (câu 13) |

```mermaid
flowchart TD
    n1["1: data"] --> n2["2: email = data.email.trim().toLowerCase()"]
    n2 --> n3["3: existing = findUserByEmail(email)"]
    n3 --> n4{"4: Null"}
    n4 -->|"existing"| n5(["5: throw"])
    n4 -->|"~existing"| n6["6: employee = findEmployee(data.employeeId)"]
    n6 --> n7{"7: Null"}
    n7 -->|"!employee OR employee.userId"| n8(["8: throw"])
    n7 -->|"~(!employee OR employee.userId)"| n9["9: role = findRole(data.roleCode)"]
    n9 --> n10{"10: Null"}
    n10 -->|"!role"| n11(["11: throw"])
    n10 -->|"~(!role)"| n12["12: user = insertUser(email, employee, role)"]
    n12 --> n13["13: linkEmployee(employee.id, user.id)"]
    n13 --> n14(["14: return user.username"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {data} | {} |
| 2 | {email} | {data} |
| 3 | {existing} | {email} |
| 4 | {} | {} |
| 5 | {} | {} |
| 6 | {employee} | {data} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {role} | {data} |
| 10 | {} | {} |
| 11 | {} | {} |
| 12 | {user} | {email, employee, role} |
| 13 | {} | {employee, user} |
| 14 | {} | {user} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `2→3`, `3→4`, `6→7`, `9→10`, `12→13`, `13→14` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (4, 5) | `existing` | {existing} |
| (4, 6) | `~existing` | {existing} |
| (7, 8) | `!employee \|\| employee.userId` | {employee} |
| (7, 9) | `~(!employee \|\| employee.userId)` | {employee} |
| (10, 11) | `!role` | {role} |
| (10, 12) | `~(!role)` | {role} |

*Các biến:* hàm có **6 biến** – `data` (tham số, def tại đỉnh 1), `email` (đỉnh 2), `existing` (đỉnh 3), `employee` (đỉnh 6), `role` (đỉnh 9), `user` (đỉnh 12).

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | data | 1 | c-use đỉnh 2 | 1-2 |
| 2 | data | 1 | c-use đỉnh 6 | 1-2-3-4-6 |
| 3 | data | 1 | c-use đỉnh 9 | 1-2-3-4-6-7-9 |
| 4 | email | 2 | c-use đỉnh 3 | 2-3 |
| 5 | email | 2 | c-use đỉnh 12 | 2-3-4-6-7-9-10-12 |
| 6 | existing | 3 | p-use cạnh (4, 5) | 3-4-5 |
| 7 | existing | 3 | p-use cạnh (4, 6) | 3-4-6 |
| 8 | employee | 6 | p-use cạnh (7, 8) | 6-7-8 |
| 9 | employee | 6 | p-use cạnh (7, 9) | 6-7-9 |
| 10 | employee | 6 | c-use đỉnh 12 | 6-7-9-10-12 |
| 11 | employee | 6 | c-use đỉnh 13 | 6-7-9-10-12-13 |
| 12 | role | 9 | p-use cạnh (10, 11) | 9-10-11 |
| 13 | role | 9 | p-use cạnh (10, 12) | 9-10-12 |
| 14 | role | 9 | c-use đỉnh 12 | 9-10-12 |
| 15 | user | 12 | c-use đỉnh 13 | 12-13 |
| 16 | user | 12 | c-use đỉnh 14 | 12-13-14 |

Không biến nào bị gán lại sau khi gán lần đầu, nên mọi đường trong bảng đều là def-clear; không có bất thường dòng dữ liệu (biến nào cũng được gán trước khi dùng và được dùng sau khi gán).

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-4-6-7-9-10-12-13-14 (tạo tài khoản thành công)
- **P2** = 1-2-3-4-5 (email đã tồn tại)
- **P3** = 1-2-3-4-6-7-8 (hồ sơ không tồn tại hoặc đã liên kết)
- **P4** = 1-2-3-4-6-7-9-10-11 (vai trò không hợp lệ)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `data` | {P1}: P1 chứa 1-2 (def tại 1 → c-use tại 2) | {P1}: P1 chứa 1-2, 1-2-3-4-6, 1-2-3-4-6-7-9 → tới cả 3 c-use | không áp dụng – `data` không có p-use | {P1} |
| `email` | {P1} (2-3) | {P1}: P1 chứa 2-3 và 2-3-4-6-7-9-10-12 | không áp dụng – không có p-use | {P1} |
| `existing` | {P1} (3-4-6) | không áp dụng – không có c-use | {P1, P2}: 3-4-6 ở P1, 3-4-5 ở P2 | {P1, P2} |
| `employee` | {P1} (6-7-9) | {P1}: P1 chứa 6-7-9-10-12 và 6-7-9-10-12-13 | {P1, P3}: 6-7-9 ở P1, 6-7-8 ở P3 | {P1, P3} |
| `role` | {P1} (9-10-12) | {P1} | {P1, P4}: 9-10-12 ở P1, 9-10-11 ở P4 | {P1, P4} |
| `user` | {P1} (12-13) | {P1}: P1 chứa 12-13 và 12-13-14 | không áp dụng – không có p-use | {P1} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `~existing` ∧ `~(!employee ∨ employee.userId)` ∧ `~(!role)` | Email chưa có (`long.dv@tlu.edu.vn`), hồ sơ `CB010` chưa liên kết, `roleCode` = `EMPLOYEE` |
| P2 | `existing` | Email đã có (`binh.tt@tlu.edu.vn`) |
| P3 | `~existing` ∧ `(!employee ∨ employee.userId)` | Email chưa có (`long.dv@tlu.edu.vn`), `employeeId` không có trong CSDL |
| P4 | `~existing` ∧ `~(!employee ∨ employee.userId)` ∧ `!role` | Email chưa có, hồ sơ `CB010`, `roleCode` = `KHACH` |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.5_01 | P1 | `email` = "long.dv@tlu.edu.vn", hồ sơ `CB010`, `roleCode` = "EMPLOYEE" | "Tạo tài khoản thành công", `username = "cb010"` | Đúng như mong đợi | All-defs của cả 6 biến; All-c-uses của `data`, `email`, `employee`, `role`, `user`; p-use (4, 6), (7, 9), (10, 12) |
| DF_UC1.5_02 | P2 | `email` = "binh.tt@tlu.edu.vn" (đã có) | Lỗi "Email đã tồn tại" | Đúng như mong đợi | All-p-uses của `existing` (cạnh (4, 5)) |
| DF_UC1.5_03 | P3 | `email` = "long.dv@tlu.edu.vn", `employeeId` không có trong CSDL | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác" | Đúng như mong đợi | All-p-uses của `employee` (cạnh (7, 8)) |
| DF_UC1.5_04 | P4 | `email` = "long.dv@tlu.edu.vn", hồ sơ `CB010`, `roleCode` = "KHACH" | Lỗi "Vai trò không hợp lệ" | Đúng như mong đợi | All-p-uses của `role` (cạnh (10, 11)) |

*Kết luận dòng dữ liệu:* bộ 4 ca **{DF_UC1.5_01 … DF_UC1.5_04}** (trùng WB_UC1.5_01, 02, 03, 05) đạt **All-du-paths** cho cả 6 biến `data`, `email`, `existing`, `employee`, `role`, `user`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

#### 2.4. Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `createAccount(data)`; mã kiểm thử nằm trong khối `describe("createAccount …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function createAccount(data) {
  const email = data.email.trim().toLowerCase();                       // 1
  const existing = await db.findUserByEmail(email);                    // 2
  if (existing)                                                        // 3
    throw new Error("Email đã tồn tại");                               // 4
  const employee = await db.findEmployee(data.employeeId);             // 5
  if (!employee || employee.userId)                                    // 6
    throw new Error("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"); // 7
  const role = await db.findRole(data.roleCode);                       // 8
  if (!role)                                                           // 9
    throw new Error("Vai trò không hợp lệ");                           // 10
  const user = await db.insertUser(email, employee, role);             // 11
  await db.linkEmployee(employee.id, user.id);                         // 12
  return { username: user.username, message: "Tạo tài khoản thành công" }; // 13
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `data` (`email`, `employeeId`, `roleCode`) và **giá trị do CSDL trả về** ở câu 2 (`db.findUserByEmail`), câu 5 (`db.findEmployee`), câu 8 (`db.findRole`) và câu 11 (`db.insertUser`). Các lời gọi này được thay bằng **stub**: `givenAccountData()` dựng một "CSDL giả" (email `binh.tt@tlu.edu.vn` của `cb002` đã dùng; hồ sơ `CB010` chưa liên kết, hồ sơ `CB004` đã liên kết tài khoản `cb004`; có 4 vai trò `ADMIN`, `TCCB`, `TCKT`, `EMPLOYEE`), nên giá trị stub trả về được quyết định bởi tham số mà ca truyền vào. *Đầu ra của đơn vị* là giá trị `return` ở câu 13 hoặc lỗi `throw` ở câu 4, 7, 10; ngoài ra còn kiểm tra **tác dụng phụ** – câu 11 `db.insertUser` và câu 12 `db.linkEmployee` có được gọi hay không (có gọi nghĩa là đã ghi CSDL), và tham số mà câu 2 nhận được (để kiểm tra câu 1 đã chuẩn hóa email).

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 1 `email.trim().toLowerCase()` | (không rẽ nhánh) | `email` = `Binh.TT@tlu.edu.vn` (khác hoa/thường với email đã có) | `findUserByEmail` nhận `"binh.tt@tlu.edu.vn"` | UT_06 |
| Câu 3 `if (existing)` | Đ | `email` (sau chuẩn hóa) = `binh.tt@tlu.edu.vn` ⇒ stub `findUserByEmail` → tài khoản `cb002` | Câu 4: lỗi "Email đã tồn tại"; `insertUser` / `linkEmployee` không được gọi | UT_02, 06 |
| | S | Email mới `long.dv@tlu.edu.vn` ⇒ stub → `undefined` | (đi tiếp câu 5) | UT_01, 03, 04, 05 |
| Câu 6 `!employee` (6a) | Đ | `employeeId` = `e-cb998` ⇒ stub `findEmployee` → `undefined` | Câu 7: lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"; `insertUser` không được gọi | UT_03 |
| Câu 6 `employee.userId` (6b) | Đ | `employeeId` = `e-cb004` ⇒ stub → hồ sơ có `userId: "u-cb004"` | Như câu 7 ở trên | UT_04 |
| | S | `employeeId` = `e-cb010` ⇒ stub → hồ sơ có `userId: null` | (đi tiếp câu 8) | UT_01, 05 |
| Câu 9 `if (!role)` | Đ | `roleCode` = `KHACH` ⇒ stub `findRole` → `undefined` | Câu 10: lỗi "Vai trò không hợp lệ"; `insertUser` không được gọi | UT_05 |
| | S | `roleCode` = `EMPLOYEE` (Cán bộ nhân sự) ⇒ stub → vai trò `EMPLOYEE` | Câu 11–13: stub `insertUser` → `{ id: "u-new", username: "cb010" }`; `linkEmployee(e-cb010, u-new)` được gọi; trả về `{ username: "cb010", message: "Tạo tài khoản thành công" }` | UT_01 |

Sáu ca trên đi đúng các đường của ca hộp trắng WB_UC1.5_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Mã nguồn **không có câu lệnh nào** kiểm tra định dạng email, nên phân tích mã không sinh ra ca cho ràng buộc định dạng của X1; vì vậy bổ sung ca UT_UC1.5_07 thiết kế theo đặc tả.

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.5 (cột *Dữ liệu kiểm thử*, kèm "dữ liệu chuẩn": Email `long.dv@tlu.edu.vn`, Hồ sơ `CB010 - Đỗ Văn Long`, Vai trò `Cán bộ nhân sự`); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.5_01–06). Mỗi ca hộp đen được chuyển thành tham số `data` và giá trị stub tương ứng: hồ sơ → `employeeId` + giá trị `findEmployee` trả về; "Email đã có trong CSDL" → giá trị `findUserByEmail` trả về; vai trò "Cán bộ nhân sự" → `roleCode` = `EMPLOYEE`. Nhánh "mã vai trò không có trong hệ thống" (câu 9 Đúng) không xảy ra được từ giao diện (danh sách chỉ có 4 vai trò, vùng X3-N2 của hộp đen) nên không có ca hộp đen; dữ liệu của UT_UC1.5_05 **bổ sung từ hộp trắng**. Các ràng buộc của X1 được phân thành hai loại:

- **Định dạng Email – máy chủ phải kiểm tra lại.** API `POST /api/accounts` gọi được trực tiếp, bỏ qua biểu mẫu (giống nhánh vai trò không hợp lệ ở trên). Nếu hàm nhận Email sai định dạng thì tài khoản được lưu với Email không dùng được, nên mật khẩu tạm thời không bao giờ tới được người dùng. Vì vậy hàm `createAccount` thiếu kiểm tra này là một lỗi: ca UT_UC1.5_07 (dữ liệu TC_UC1.5_05) phát hiện **BUG_UC1.5_01**. TC_UC1.5_06 thuộc cùng luật (X1-R2) nên không viết thêm ca.
- **Độ dài Email ≤ 255 – chỉ biểu mẫu kiểm tra** *(giả định)*. Giới hạn này trùng độ dài cột Email trong CSDL, nên khi bị vượt qua thì chính CSDL từ chối lưu, không có dữ liệu sai được ghi. Do đó không đòi hàm kiểm tra lại, và các ca biên TC_UC1.5_07, 14, 15 không có ca đơn vị.

Các ca hộp đen về trường bắt buộc, Hủy và gửi email (TC_UC1.5_01–04, 12) không có ca đơn vị riêng vì các kiểm tra đó do biểu mẫu và dịch vụ gửi thư đảm nhận, không nằm trong hàm `createAccount`.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số `data`) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.5_01 | WB_UC1.5_01 (P1) | TC_UC1.5_13 | `email` = `long.dv@tlu.edu.vn`, `employeeId` = `e-cb010`, `roleCode` = `EMPLOYEE` | `findUserByEmail` → `undefined`; `findEmployee` → hồ sơ `CB010` (`userId: null`); `findRole` → `EMPLOYEE`; `insertUser` → `{ id: "u-new", username: "cb010" }` | Trả về `{ username: "cb010", message: "Tạo tài khoản thành công" }`; `linkEmployee(e-cb010, u-new)` được gọi | Đạt |
| UT_UC1.5_02 | WB_UC1.5_02 (P2) | TC_UC1.5_08 | `email` = `binh.tt@tlu.edu.vn`, `employeeId` = `e-cb010`, `roleCode` = `EMPLOYEE` | `findUserByEmail` → tài khoản `cb002` | Lỗi "Email đã tồn tại"; `insertUser` không được gọi | Đạt |
| UT_UC1.5_03 | WB_UC1.5_03 (P3, 6a Đ) | TC_UC1.5_10 | `email` = `long.dv@tlu.edu.vn`, `employeeId` = `e-cb998`, `roleCode` = `EMPLOYEE` | `findUserByEmail` → `undefined`; `findEmployee` → `undefined` | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"; `insertUser` không được gọi | Đạt |
| UT_UC1.5_04 | WB_UC1.5_04 (P3, 6b Đ) | TC_UC1.5_11 | `email` = `long.dv@tlu.edu.vn`, `employeeId` = `e-cb004`, `roleCode` = `EMPLOYEE` | `findUserByEmail` → `undefined`; `findEmployee` → hồ sơ `CB004` (`userId: "u-cb004"`) | Lỗi "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"; `insertUser` không được gọi | Đạt |
| UT_UC1.5_05 | WB_UC1.5_05 (P4) | – (bổ sung từ hộp trắng: vai trò ngoài danh sách không chọn được trên giao diện) | `email` = `long.dv@tlu.edu.vn`, `employeeId` = `e-cb010`, `roleCode` = `KHACH` | `findUserByEmail` → `undefined`; `findEmployee` → hồ sơ `CB010`; `findRole` → `undefined` | Lỗi "Vai trò không hợp lệ"; `insertUser` không được gọi | Đạt |
| UT_UC1.5_06 | WB_UC1.5_06 (P2, dữ liệu 2) | TC_UC1.5_09 | `email` = `Binh.TT@tlu.edu.vn`, `employeeId` = `e-cb010`, `roleCode` = `EMPLOYEE` | `findUserByEmail("binh.tt@tlu.edu.vn")` → tài khoản `cb002` | Lỗi "Email đã tồn tại"; `findUserByEmail` nhận `binh.tt@tlu.edu.vn`; `linkEmployee` không được gọi | Đạt |
| UT_UC1.5_07 | – (đặc tả X1: định dạng Email) | TC_UC1.5_05 | `email` = `long.dvtlu.edu.vn` (thiếu `@`), `employeeId` = `e-cb010`, `roleCode` = `EMPLOYEE` | Như UT_UC1.5_01 | Lỗi "Email không đúng định dạng" | **Không đạt** – `promise resolved "{ username: 'cb010', …(1) }" instead of rejecting` |

**d) Mã kiểm thử**

```ts
describe("createAccount – UC 1.5 Thêm mới tài khoản người dùng", () => {
  test("UT_UC1.5_01 Test_CreateAccount_DuLieuHopLe_TaoVaLienKetHoSo", async () => {
    // Dữ liệu: TC_UC1.5_13
    givenAccountData();

    const res = await createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" });

    expect(res).toEqual({ username: "cb010", message: "Tạo tài khoản thành công" });
    expect(db.linkEmployee).toHaveBeenCalledWith(HS_CB010.id, "u-new");
  });

  test("UT_UC1.5_02 Test_CreateAccount_EmailDaTonTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.5_08
    givenAccountData();

    await expect(createAccount({ email: "binh.tt@tlu.edu.vn", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" }))
      .rejects.toThrow("Email đã tồn tại");
    expect(db.insertUser).not.toHaveBeenCalled();
  });

  test("UT_UC1.5_03 Test_CreateAccount_HoSoKhongTonTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.5_10
    givenAccountData();

    await expect(createAccount({ email: "long.dv@tlu.edu.vn", employeeId: "e-cb998", roleCode: "EMPLOYEE" }))
      .rejects.toThrow("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác");
    expect(db.insertUser).not.toHaveBeenCalled();
  });

  test("UT_UC1.5_04 Test_CreateAccount_HoSoDaCoTaiKhoan_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.5_11
    givenAccountData();

    await expect(createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_CB004.id, roleCode: "EMPLOYEE" }))
      .rejects.toThrow("Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác");
    expect(db.insertUser).not.toHaveBeenCalled();
  });

  test("UT_UC1.5_05 Test_CreateAccount_VaiTroKhongHopLe_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.5_05): giao diện chỉ cho chọn 4 vai trò có sẵn
    givenAccountData();

    await expect(createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_CB010.id, roleCode: "KHACH" }))
      .rejects.toThrow("Vai trò không hợp lệ");
    expect(db.insertUser).not.toHaveBeenCalled();
  });

  test("UT_UC1.5_06 Test_CreateAccount_EmailKhacHoaThuong_VanBaoTrung", async () => {
    // Dữ liệu: TC_UC1.5_09
    givenAccountData();

    await expect(createAccount({ email: "Binh.TT@tlu.edu.vn", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" }))
      .rejects.toThrow("Email đã tồn tại");
    expect(db.findUserByEmail, "email phải được chuẩn hóa về chữ thường").toHaveBeenCalledWith("binh.tt@tlu.edu.vn");
    expect(db.linkEmployee).not.toHaveBeenCalled();
  });

  // Ca dưới thiết kế theo đặc tả UC 1.5 (không có trong bộ ca hộp trắng).
  test("UT_UC1.5_07 Test_CreateAccount_EmailSaiDinhDang_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.5_05
    givenAccountData();

    await expect(createAccount({ email: "long.dvtlu.edu.vn", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" }),
      "đặc tả X1: email phải có dạng tên@tên-miền").rejects.toThrow("Email không đúng định dạng");
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenAccountData()` cài cả 4 stub `findUserByEmail`, `findEmployee`, `findRole`, `insertUser` theo "CSDL giả" ở trên. Mọi test dùng chung lệnh này; giá trị mỗi stub trả về trong từng ca được quyết định bởi cột *Đầu vào* (email nào, hồ sơ nào, vai trò nào).
- **Act** (thực hiện) ← cột *Đầu vào* (lấy từ ca hộp đen ghi trong chú thích `// Dữ liệu: …`): gọi `createAccount({ email, employeeId, roleCode })` với đúng bộ giá trị của ca; hồ sơ được tham chiếu qua hằng `HS_CB010.id`, `HS_CB004.id`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: giá trị trả về kiểm tra bằng `expect(res).toEqual(...)`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc có / không ghi CSDL kiểm tra bằng `toHaveBeenCalledWith(...)` / `not.toHaveBeenCalled()` trên `insertUser`, `linkEmployee`; tham số câu 2 nhận được kiểm tra bằng `expect(db.findUserByEmail).toHaveBeenCalledWith("binh.tt@tlu.edu.vn")`.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.5_01 | Dữ liệu TC_UC1.5_13: `givenAccountData()`; email mới → câu 3 Sai; `HS_CB010` (`userId: null`) → câu 6 Sai; `EMPLOYEE` → câu 9 Sai | `createAccount({ email: "long.dv@tlu.edu.vn", employeeId: HS_CB010.id, roleCode: "EMPLOYEE" })` | `res` bằng `{ username: "cb010", message: "Tạo tài khoản thành công" }`; `linkEmployee` được gọi với `(HS_CB010.id, "u-new")` (câu 11, 12 đã chạy) |
| UT_UC1.5_02 | Dữ liệu TC_UC1.5_08: `binh.tt@tlu.edu.vn` đã có → câu 3 Đúng | `createAccount({ email: "binh.tt@tlu.edu.vn", … })` | `rejects.toThrow` đúng thông báo câu 4; `insertUser` không được gọi |
| UT_UC1.5_03 | Dữ liệu TC_UC1.5_10: `employeeId` = `"e-cb998"` → `findEmployee` trả `undefined` → 6a Đúng | `createAccount({ …, employeeId: "e-cb998", … })` | `rejects.toThrow` đúng thông báo câu 7; `insertUser` không được gọi |
| UT_UC1.5_04 | Dữ liệu TC_UC1.5_11: `HS_CB004` (`userId: "u-cb004"`) → 6a Sai, 6b Đúng | `createAccount({ …, employeeId: HS_CB004.id, … })` | Như UT_UC1.5_03 |
| UT_UC1.5_05 | Bổ sung từ hộp trắng: `roleCode` = `"KHACH"` → `findRole` trả `undefined` → câu 9 Đúng | `createAccount({ …, employeeId: HS_CB010.id, roleCode: "KHACH" })` | `rejects.toThrow` đúng thông báo câu 10; `insertUser` không được gọi |
| UT_UC1.5_06 | Dữ liệu TC_UC1.5_09: `"Binh.TT@tlu.edu.vn"` → sau câu 1 thành `binh.tt@tlu.edu.vn` → câu 3 Đúng | `createAccount({ email: "Binh.TT@tlu.edu.vn", employeeId: HS_CB010.id, … })` | `rejects.toThrow("Email đã tồn tại")`; `findUserByEmail` được gọi với `"binh.tt@tlu.edu.vn"`; `linkEmployee` không được gọi |
| UT_UC1.5_07 | Dữ liệu TC_UC1.5_05: Email `"long.dvtlu.edu.vn"` (hợp lệ theo mã, sai định dạng theo đặc tả X1) | `createAccount({ email: "long.dvtlu.edu.vn", … })` | `rejects.toThrow("Email không đúng định dạng")` |

Ca UT_UC1.5_07 được thiết kế theo đặc tả UC 1.5 (ràng buộc định dạng của X1, ca hộp đen TC_UC1.5_05), không có trong bộ ca hộp trắng.

#### 2.5. Kiểm thử tự động

**Kiểm thử bằng Playwright:** 15 ca kiểm thử hộp đen, mỗi ca một `test(...)` mang đúng mã ca. Kết quả chạy thực tế: **10 đạt / 5 không đạt**.

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.5_01 | Nhấn "Hủy" trên biểu mẫu | Dữ liệu chuẩn | Quay lại danh sách tài khoản; không có tài khoản `cb010`. | `TC_UC1.5_01` (mục b) |
| TC_UC1.5_02 | Email để trống | Email: *(trống)* | Báo "Vui lòng nhập Email"; quay lại biểu mẫu, không tạo tài khoản. | `TC_UC1.5_02` (mục b) |
| TC_UC1.5_03 | Chưa chọn hồ sơ nhân sự | Hồ sơ: *(chưa chọn)* | Báo "Vui lòng chọn hồ sơ nhân sự"; không tạo tài khoản. | `TC_UC1.5_03` (mục b) |
| TC_UC1.5_04 | Chưa chọn vai trò | Vai trò: *(chưa chọn)* | Báo "Vui lòng chọn vai trò"; không tạo tài khoản. | `TC_UC1.5_04` (mục b) |
| TC_UC1.5_05 | Email thiếu ký tự `@` | Email: `long.dvtlu.edu.vn` | Báo "Email không đúng định dạng"; không tạo tài khoản. | `TC_UC1.5_05` (mục b) |
| TC_UC1.5_06 | Email thiếu tên miền sau `@` | Email: `long.dv@` | Báo "Email không đúng định dạng"; không tạo tài khoản. | `TC_UC1.5_06` (mục b) |
| TC_UC1.5_07 | Email dài 256 ký tự (max+) | Email: `E(60)` (256 ký tự) | Báo "Email không được vượt quá 255 ký tự"; không tạo tài khoản. | `TC_UC1.5_07` (mục b) |
| TC_UC1.5_08 | Email trùng email đã có | Email: `binh.tt@tlu.edu.vn` | Báo "Email đã tồn tại"; không tạo tài khoản, tài khoản `cb002` không đổi. | `TC_UC1.5_08` (mục b) |
| TC_UC1.5_09 | Email trùng nhưng khác chữ hoa / thường | Email: `Binh.TT@tlu.edu.vn` | Như TC_UC1.5_08. | `TC_UC1.5_09` (mục b) |
| TC_UC1.5_10 | Hồ sơ nhân sự không tồn tại | Hồ sơ: `CB998` | Báo "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác"; không tạo tài khoản. | `TC_UC1.5_10` (mục b) |
| TC_UC1.5_11 | Hồ sơ đã có tài khoản | Hồ sơ: `CB004 - Phạm Thị Dung` | Như TC_UC1.5_10; hồ sơ `CB004` vẫn chỉ liên kết tài khoản `cb004`. | `TC_UC1.5_11` (mục b) |
| TC_UC1.5_12 | Gửi email mật khẩu tạm thời thất bại | Dữ liệu chuẩn | Báo "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau."; tài khoản `cb010` vẫn được lưu và liên kết hồ sơ `CB010`; không có email gửi đi. | `TC_UC1.5_12` (mục b) |
| TC_UC1.5_13 | Thêm thành công – giá trị danh nghĩa | Email: `long.dv@tlu.edu.vn` (18 ký tự), Hồ sơ `CB010`, Vai trò `Cán bộ nhân sự` | Báo "Tạo tài khoản thành công"; tài khoản `cb010` hiện trong danh sách, vai trò Cán bộ nhân sự, liên kết hồ sơ `CB010`; ghi lịch sử; hộp thư nhận email chứa mật khẩu tạm thời. | `TC_UC1.5_13` (mục b) |
| TC_UC1.5_14 | Email dài 254 ký tự (max-) | Email: `E(58)` (254 ký tự), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu đủ 254 ký tự (không bị cắt). | `TC_UC1.5_14` (mục b) |
| TC_UC1.5_15 | Email dài 255 ký tự (max) | Email: `E(59)` (255 ký tự), các trường khác như dữ liệu chuẩn | Như TC_UC1.5_13; Email được lưu đủ 255 ký tự (không bị cắt). | `TC_UC1.5_15` (mục b) |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG (Nguyễn Hồng Phúc)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.5_01 … TC_UC1.5_15.
import type { Locator, Page } from "@playwright/test";
import { sql } from "./support/db";
import { expect, expectMessage, loginOk, test } from "./support/fixtures";
import { SmtpSink, decodeMail } from "./support/smtp-sink";
import { auditCount, resetAccountsOfCB010, userRow } from "./support/test-data";

/** Chuỗi Email biên E(m) của mục a: dài 196 + m ký tự, mọi nhãn tên miền ≤ 63 ký tự. */
const E = (m: number) =>
  `long.dv${"x".repeat(57)}@${"a".repeat(59)}.${"b".repeat(59)}.${"c".repeat(m)}.tlu.edu.vn`;

type Data = { email: string; employee: string | null; role: string | null };
// Dữ liệu chuẩn. Vai trò "Cán bộ nhân sự" của đặc tả là vai trò EMPLOYEE, nhãn trên giao diện: "Cán bộ".
const STD: Data = { email: "long.dv@tlu.edu.vn", employee: "CB010", role: "Cán bộ" };

const MSG = {
  emailEmpty: "Vui lòng nhập Email",
  employeeEmpty: "Vui lòng chọn hồ sơ nhân sự",
  roleEmpty: "Vui lòng chọn vai trò",
  emailFormat: "Email không đúng định dạng",
  emailLength: "Email không được vượt quá 255 ký tự",
  emailExists: "Email đã tồn tại",
  employeeInvalid: "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác",
  mailFailed: "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau.",
  success: "Tạo tài khoản thành công",
};

const sink = new SmtpSink();

async function accountsCountOfEmployee(staffCode: string) {
  const [r] = await sql(
    `select count(*)::int n from auth_users u join employees e on e.id = u.employee_id where e.staff_code = $1`,
    [staffCode],
  );
  return r.n as number;
}

test.describe("UC 1.5 – Thêm mới tài khoản người dùng", () => {
  test.beforeAll(async () => {
    await sink.start(); // dịch vụ gửi thư hoạt động bình thường
  });
  test.afterAll(async () => {
    await sink.stop();
  });

  test.beforeEach(async ({ page }) => {
    await resetAccountsOfCB010(); // CSDL có sẵn được khôi phục trước mỗi ca
    await loginOk(page, "CB001"); // tài khoản Quản trị viên
    await page.goto("/accounts");
    await page.getByRole("button", { name: "Thêm tài khoản" }).click(); // "Thêm mới người dùng"
  });

  const dialog = (page: Page) => page.getByRole("dialog", { name: "Tạo tài khoản" });

  async function pickEmployee(page: Page, d: Locator, staffCode: string) {
    const input = d.getByPlaceholder("Chọn hồ sơ nhân sự");
    await input.click();
    await input.fill(staffCode); // gõ mã hồ sơ vào ô tìm kiếm
    const option = page.getByRole("option", { name: new RegExp(staffCode) });
    const empty = page.getByText("Không tìm thấy nhân sự.");
    await expect(option.or(empty).first()).toBeVisible();
    if (await option.count()) await option.first().click();
    else await d.getByRole("heading", { name: "Tạo tài khoản" }).click(); // không có gợi ý nào để chọn
  }

  /** Bước 2: nhập biểu mẫu theo dữ liệu kiểm thử. */
  async function fill(page: Page, data: Data) {
    const d = dialog(page);
    await d.locator('input[name="email"]').fill(data.email);
    if (data.employee) await pickEmployee(page, d, data.employee);
    if (data.role) {
      await d.locator('button[role="combobox"]').click();
      await page.getByRole("option", { name: data.role, exact: true }).click();
    }
  }

  /** Bước 3: nhấn "Lưu" (nút "Tạo tài khoản"). */
  const save = (page: Page) => dialog(page).getByRole("button", { name: "Tạo tài khoản" }).click();

  async function expectRejected(page: Page, data: Data, message: string) {
    await fill(page, data);
    await save(page);
    await expectMessage(page, message);
    await expect(dialog(page)).toBeVisible(); // quay lại biểu mẫu
    expect(await userRow("CB010"), "không tạo tài khoản").toBeNull();
    expect(await accountsCountOfEmployee("CB010")).toBe(0);
  }

  test("TC_UC1.5_01 – Nhấn \"Hủy\" trên biểu mẫu", async ({ page }) => {
    await fill(page, STD);
    await dialog(page).getByRole("button", { name: "Hủy" }).click();
    await expect(dialog(page)).toBeHidden();
    await expect(page).toHaveURL(/\/accounts/);
    expect(await userRow("CB010")).toBeNull();
  });

  test("TC_UC1.5_02 – Email để trống", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "" }, MSG.emailEmpty);
  });

  test("TC_UC1.5_03 – Chưa chọn hồ sơ nhân sự", async ({ page }) => {
    await expectRejected(page, { ...STD, employee: null }, MSG.employeeEmpty);
  });

  test("TC_UC1.5_04 – Chưa chọn vai trò", async ({ page }) => {
    await expectRejected(page, { ...STD, role: null }, MSG.roleEmpty);
  });

  test("TC_UC1.5_05 – Email thiếu ký tự @", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "long.dvtlu.edu.vn" }, MSG.emailFormat);
  });

  test("TC_UC1.5_06 – Email thiếu tên miền sau @", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "long.dv@" }, MSG.emailFormat);
  });

  test("TC_UC1.5_07 – Email dài 256 ký tự (max+)", async ({ page }) => {
    expect(E(60)).toHaveLength(256);
    await expectRejected(page, { ...STD, email: E(60) }, MSG.emailLength);
  });

  test("TC_UC1.5_08 – Email trùng email đã có", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "binh.tt@tlu.edu.vn" }, MSG.emailExists);
    expect((await userRow("CB002")).email, "tài khoản cb002 không đổi").toBe("binh.tt@tlu.edu.vn");
  });

  test("TC_UC1.5_09 – Email trùng nhưng khác chữ hoa / thường", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "Binh.TT@tlu.edu.vn" }, MSG.emailExists);
    expect((await userRow("CB002")).email).toBe("binh.tt@tlu.edu.vn");
  });

  test("TC_UC1.5_10 – Hồ sơ nhân sự không tồn tại", async ({ page }) => {
    await expectRejected(page, { ...STD, employee: "CB998" }, MSG.employeeInvalid);
  });

  test("TC_UC1.5_11 – Hồ sơ đã có tài khoản", async ({ page }) => {
    await fill(page, { ...STD, employee: "CB004" });
    await save(page);
    await expectMessage(page, MSG.employeeInvalid);
    await expect(dialog(page)).toBeVisible();
    expect(await accountsCountOfEmployee("CB004"), "CB004 vẫn chỉ liên kết cb004").toBe(1);
    expect((await userRow("CB004")).staff_code).toBe("CB004");
  });

  test("TC_UC1.5_12 – Gửi email mật khẩu tạm thời thất bại", async ({ page }) => {
    await sink.stop(); // tiền đề: tắt dịch vụ gửi thư
    try {
      const mailsBefore = sink.mails.length;
      await fill(page, STD);
      await save(page);
      await expectMessage(page, MSG.mailFailed);
      const row = await userRow("CB010");
      expect(row, "tài khoản cb010 vẫn được lưu").not.toBeNull();
      expect(row.staff_code, "liên kết hồ sơ CB010").toBe("CB010");
      expect(sink.mails.length, "không có email gửi đi").toBe(mailsBefore);
    } finally {
      await sink.start();
    }
  });

  const success: Array<[string, string, string]> = [
    ["TC_UC1.5_13", "Thêm thành công – giá trị danh nghĩa", STD.email],
    ["TC_UC1.5_14", "Email dài 254 ký tự (max-)", E(58)],
    ["TC_UC1.5_15", "Email dài 255 ký tự (max)", E(59)],
  ];
  for (const [id, title, email] of success) {
    test(`${id} – ${title}`, async ({ page }) => {
      await fill(page, { ...STD, email });
      await save(page);
      await expectMessage(page, MSG.success);
      // Hệ thống hiện mật khẩu tạm thời một lần trong hộp "Thông tin đăng nhập"
      const info = page.getByRole("dialog", { name: "Thông tin đăng nhập" });
      await expect(info).toBeVisible();
      const password = (await info.locator("dd").nth(1).innerText()).trim();
      await info.getByRole("button", { name: "Đã lưu" }).click();

      // Tài khoản cb010 hiện trong danh sách, vai trò Cán bộ nhân sự
      const listRow = page.getByRole("row").filter({ hasText: "CB010" });
      await expect(listRow).toBeVisible();
      await expect(listRow).toContainText("Cán bộ");

      const row = await userRow("CB010");
      expect(row.staff_code, "liên kết hồ sơ CB010").toBe("CB010");
      expect(row.role_code).toBe("EMPLOYEE");
      expect(row.email, "Email được lưu đủ, không bị cắt").toBe(email.toLowerCase());
      expect(row.email).toHaveLength(email.length);
      expect(await auditCount(row.id, "CREATE"), "ghi lịch sử").toBe(1);

      // Hộp thư nhận email chứa mật khẩu tạm thời
      await expect.poll(() => sink.mailsTo(email).length).toBe(1);
      expect(decodeMail(sink.mailsTo(email)[0]!.data)).toContain(password);
    });
  }
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.5_01 | Đạt | 6.1 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_02 | Đạt | 5.8 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_03 | Đạt | 5.2 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_04 | Đạt | 5.4 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_05 | Không đạt | 12.9 | Không thấy thông báo "Email không đúng định dạng". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please include an '@' in the email address. 'long.dvtlu.edu.vn' is missing an '@'." |
| TC_UC1.5_06 | Không đạt | 14.5 | Không thấy thông báo "Email không đúng định dạng". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a part following '@'. 'long.dv@' is incomplete." |
| TC_UC1.5_07 | Không đạt | 13.6 | Không thấy thông báo "Email không được vượt quá 255 ký tự". Hệ thống hiển thị: "Không thể tạo tài khoản" |
| TC_UC1.5_08 | Đạt | 7.2 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_09 | Đạt | 5.9 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_10 | Không đạt | 12.9 | Không thấy thông báo "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác". Hệ thống hiển thị: "Vui lòng chọn hồ sơ nhân sự" |
| TC_UC1.5_11 | Không đạt | 13.9 | Không thấy thông báo "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác". Hệ thống hiển thị: "Hồ sơ nhân sự đã được liên kết với tài khoản khác" |
| TC_UC1.5_12 | Đạt | 7.1 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_13 | Đạt | 7.2 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_14 | Đạt | 6.0 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.5_15 | Đạt | 5.9 | Hệ thống cho kết quả đúng như mong đợi. |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✓  245 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_01 – Nhấn "Hủy" trên biểu mẫu (6.1s)
  ✓  246 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_02 – Email để trống (5.8s)
  ✓  247 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_03 – Chưa chọn hồ sơ nhân sự (5.2s)
  ✓  248 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_04 – Chưa chọn vai trò (5.4s)
  ✘  249 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_05 – Email thiếu ký tự @ (12.9s)
  ✘  250 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_06 – Email thiếu tên miền sau @ (14.5s)
  ✘  251 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_07 – Email dài 256 ký tự (max+) (13.6s)
  ✓  252 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_08 – Email trùng email đã có (7.2s)
  ✓  253 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_09 – Email trùng nhưng khác chữ hoa / thường (5.9s)
  ✘  254 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_10 – Hồ sơ nhân sự không tồn tại (12.9s)
  ✘  255 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_11 – Hồ sơ đã có tài khoản (13.9s)
  ✓  256 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_12 – Gửi email mật khẩu tạm thời thất bại (7.1s)
  ✓  257 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_13 – Thêm thành công – giá trị danh nghĩa (7.2s)
  ✓  258 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_14 – Email dài 254 ký tự (max-) (6.0s)
  ✓  259 UC 1.5 – Thêm mới tài khoản người dùng › TC_UC1.5_15 – Email dài 255 ký tự (max) (5.9s)
```

**Nhận xét – lỗi phát hiện**

- **TC_UC1.5_05, 06:** ô Email là `<input type="email">`, trình duyệt tự chặn gửi biểu mẫu và hiện bong bóng tiếng Anh ("Please include an '@'…"), câu "Email không đúng định dạng" của hệ thống không bao giờ hiện ra.
- **TC_UC1.5_07:** Email 256 ký tự lọt qua kiểm tra phía máy khách, máy chủ báo chung "Không thể tạo tài khoản" (lỗi do cột Email chỉ có 255 ký tự) thay vì "Email không được vượt quá 255 ký tự".
- **TC_UC1.5_10:** ô chọn hồ sơ chỉ gợi ý hồ sơ có thật; gõ `CB998` không có gì để chọn nên hệ thống báo "Vui lòng chọn hồ sơ nhân sự" thay cho thông báo của đặc tả.
- **TC_UC1.5_11:** danh sách gợi ý vẫn có hồ sơ đã liên kết tài khoản; máy chủ báo "Hồ sơ nhân sự đã được liên kết với tài khoản khác" – khác câu chung của đặc tả.
- **Điều kiện môi trường của TC_UC1.5_12–15:** cấu hình mẫu ghi `SMTP_SECURE=false`, nhưng ứng dụng hiểu chuỗi `"false"` là `true` và bật TLS, không kết nối được tới máy chủ thư kiểm thử. Nhóm để trống biến này để tắt TLS, rồi kiểm thử cả hai trường hợp gửi thư thành công và thất bại.

### 3. Thay đổi trạng thái cho tài khoản người dùng (UC 1.7)

#### 3.1. Đặc tả chức năng

**a) Mục đích và phạm vi**

- *Mục đích:* cho phép Quản trị viên tạm ngừng quyền truy cập của một tài khoản (ví dụ cán bộ nghỉ việc, tài khoản có dấu hiệu bị lộ) mà không xóa tài khoản, và khôi phục lại khi cần; tài khoản "Bị khóa" không đăng nhập được (UC 1.1).
- *Người dùng:* Quản trị viên (đã đăng nhập).
- *Phạm vi:* mỗi lần đổi trạng thái của **một** tài khoản; tài khoản chỉ có hai trạng thái "Đang hoạt động" và "Bị khóa". Không thay đổi mật khẩu, vai trò hay hồ sơ liên kết của tài khoản.
- *Cách dùng:* tại danh sách tài khoản nhấn biểu tượng "Khóa" (dòng tài khoản "Đang hoạt động") hoặc "Mở khóa" (dòng tài khoản "Bị khóa") → chọn "Đồng ý" trên hộp thoại xác nhận (hoặc "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Tài khoản được chọn | Chọn dòng trên danh sách tài khoản | Có | Một tài khoản đã có trong CSDL | – | Không được **khóa** chính tài khoản đang đăng nhập (tài khoản đang sử dụng) | Khóa tài khoản đang sử dụng: "Không thể khóa tài khoản đang sử dụng"; tài khoản không có trong CSDL (chỉ xảy ra khi gọi API trực tiếp, danh sách chỉ hiện tài khoản đã có): "Không tìm thấy tài khoản" |
| X2 | Thao tác (theo trạng thái hiện tại) | Biểu tượng trên dòng tài khoản | Có | Trạng thái hiện tại ∈ {"Đang hoạt động", "Bị khóa"}; thao tác ∈ {"Khóa", "Mở khóa"} | – | "Khóa" chỉ áp dụng cho tài khoản "Đang hoạt động", "Mở khóa" chỉ áp dụng cho tài khoản "Bị khóa"; giao diện chỉ hiện biểu tượng hợp lệ | Thao tác không đúng trạng thái lúc lưu (ví dụ trang danh sách chưa tải lại sau khi tài khoản đã được đổi trạng thái ở nơi khác): "Tài khoản đã ở trạng thái này" *(giả định nội dung theo mã nguồn, thay cho "Tài khoản đã bị khóa" / "Tài khoản đang hoạt động" của BR1 cũ)* |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X2 ↔ giao diện | Mỗi dòng chỉ hiện đúng một thao tác theo trạng thái đang hiển thị: "Đang hoạt động" → "Khóa", "Bị khóa" → "Mở khóa". |
| RB2 | X1 × X2 | Khi nhấn "Khóa", kiểm tra **trước hết** tài khoản có phải tài khoản đang sử dụng không; nếu phải thì từ chối, **không** hiện hộp thoại. "Mở khóa" không gặp ràng buộc này vì tài khoản đang đăng nhập luôn "Đang hoạt động". |
| RB3 | Hộp thoại xác nhận | Mọi lần đổi trạng thái phải được xác nhận; chọn "Hủy" thì trạng thái giữ nguyên *(giả định)*. |
| RB4 | X1, X2 ↔ CSDL | Sau khi đồng ý, hệ thống tìm tài khoản trong CSDL (không thấy thì báo "Không tìm thấy tài khoản"), rồi đọc trạng thái **hiện tại trong CSDL**; nếu đã trùng trạng thái đích thì báo lỗi, không cập nhật. |
| RB5 | Trạng thái mới ↔ phiên đăng nhập | Khi chuyển sang "Bị khóa", mọi phiên đăng nhập của tài khoản bị kết thúc ngay; các lần đăng nhập sau bị từ chối (UC 1.1). |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| "Khóa" tài khoản "Đang hoạt động" (không phải tài khoản đang sử dụng), đồng ý | Thông báo cập nhật thành công; dòng hiển thị "Bị khóa" và biểu tượng "Mở khóa" | Trạng thái → "Bị khóa"; xóa mọi phiên đăng nhập của tài khoản; thêm 1 dòng lịch sử |
| "Mở khóa" tài khoản "Bị khóa", đồng ý | Thông báo cập nhật thành công; dòng hiển thị "Đang hoạt động" và biểu tượng "Khóa" | Trạng thái → "Đang hoạt động"; thêm 1 dòng lịch sử |
| "Khóa" tài khoản đang sử dụng | "Không thể khóa tài khoản đang sử dụng"; không hiện hộp thoại | Không thay đổi |
| Thao tác không đúng trạng thái hiện tại trong CSDL | "Tài khoản đã ở trạng thái này" | Không thay đổi |
| Chọn "Hủy" trên hộp thoại | Đóng hộp thoại, giữ nguyên danh sách | Không thay đổi |

#### 3.2. Kiểm thử hộp đen

*Cách làm:* xét lần lượt từng biến X1, X2 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu*; X2 có vòng đời trạng thái nên dùng **bảng / sơ đồ chuyển trạng thái** ngay trong mục của X2; (3) **giá trị biên**: UC này không có ràng buộc độ dài hay khoảng giá trị nên không có biên; (4) **bảng quyết định của biến**. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**.

**a) Xét biến X1 – Tài khoản được chọn**

*Ràng buộc:* tài khoản có trong CSDL; không được khóa chính tài khoản đang đăng nhập.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | Tài khoản có trong CSDL, khác tài khoản đang đăng nhập | Có | `CB004` | Đi tiếp (hiện hộp thoại xác nhận) |
| X1-N1 | Chính tài khoản đang đăng nhập (luôn "Đang hoạt động", dòng chỉ có thao tác "Khóa") | Không | `CB001` (Quản trị viên đang đăng nhập) | "Không thể khóa tài khoản đang sử dụng"; không hiện hộp thoại |
| X1-N2 | Tài khoản không có trong CSDL | Không | – (không tạo được từ giao diện) | "Không tìm thấy tài khoản" |

Vùng X1-N2 không tạo được từ giao diện (chỉ chọn được dòng có trên danh sách) nên không có ca hộp đen; vùng này được phủ ở kiểm thử đơn vị (UT_UC1.7_03, bổ sung từ hộp trắng).

*Giá trị biên:* không có – tài khoản là mã định danh, không có thứ tự.

*Bảng quyết định của biến X1* (thứ tự điều kiện theo RB2, RB4):

- **C1:** Không phải khóa chính tài khoản đang đăng nhập (không thuộc X1-N1). **C2:** Tài khoản có trong CSDL (không thuộc X1-N2).
- **A1:** "Không thể khóa tài khoản đang sử dụng". **A2:** "Không tìm thấy tài khoản". **A3:** Tài khoản hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X1-N1 | X1-N2 (không tạo được từ giao diện) | X1-V1 |
| Số giá trị | 1 | 0 | 1 |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2².

*Kết luận biến X1:* 3 vùng, 3 luật; 2 vùng tạo được từ giao diện → **2 giá trị kiểm thử** hộp đen (1 hợp lệ, 1 không hợp lệ).

**b) Xét biến X2 – Thao tác theo trạng thái hiện tại**

*Ràng buộc:* tài khoản có hai trạng thái; "Khóa" chỉ cho tài khoản "Đang hoạt động", "Mở khóa" chỉ cho tài khoản "Bị khóa". Đây là biến có **vòng đời trạng thái**.

*Sơ đồ chuyển trạng thái:* S1 = "Đang hoạt động", S2 = "Bị khóa"; sự kiện "Khóa" / "Mở khóa" kèm "Đồng ý" trên hộp thoại.

```mermaid
stateDiagram-v2
    [*] --> S1 : Tạo tài khoản (UC 1.5)
    S1 --> S2 : T1 Khóa, đồng ý / xóa phiên, ghi lịch sử
    S2 --> S1 : T2 Mở khóa, đồng ý / ghi lịch sử
```

*Bảng trạng thái* (2 trạng thái × 2 sự kiện = 4 ô; ô `–` là chuyển không hợp lệ):

| Trạng thái hiện tại \ Sự kiện | Khóa | Mở khóa |
| :--- | :---: | :---: |
| S1 Đang hoạt động | S2 (T1) | – (X2-N2) |
| S2 Bị khóa | – (X2-N1) | S1 (T2) |

*Phân vùng tương đương* (mỗi ô của bảng trạng thái là một vùng, 4 ô không chồng lên nhau):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X2-V1 | "Khóa" trên tài khoản "Đang hoạt động" (T1) | Có | `CB004` (Đang hoạt động) × Khóa | Trạng thái → "Bị khóa" |
| X2-V2 | "Mở khóa" trên tài khoản "Bị khóa" (T2) | Có | `CB005` (Bị khóa) × Mở khóa | Trạng thái → "Đang hoạt động" |
| X2-N1 | "Khóa" trên tài khoản đã "Bị khóa" | Không | `CB004` vừa bị khóa ở một tab khác × Khóa | "Tài khoản đã ở trạng thái này" |
| X2-N2 | "Mở khóa" trên tài khoản đang "Đang hoạt động" | Không | `CB005` vừa được mở khóa ở một tab khác × Mở khóa | "Tài khoản đã ở trạng thái này" |

Trên trang vừa tải, X2-N1 và X2-N2 không có biểu tượng để nhấn (RB1); hai vùng này chỉ gửi được từ một trang danh sách **chưa tải lại** sau khi tài khoản đã được đổi trạng thái ở nơi khác, nên ca kiểm thử dùng hai tab trình duyệt.

*Giá trị biên:* không có – trạng thái và thao tác là tập không có thứ tự.

*Bảng quyết định của biến X2:*

- **C1:** Trạng thái hiện tại trong CSDL là "Đang hoạt động". **C2:** Thao tác là "Khóa".
- **A1:** Chuyển T1 (→ "Bị khóa"). **A2:** "Tài khoản đã ở trạng thái này". **A3:** Chuyển T2 (→ "Đang hoạt động").

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | T | T | F | F |
| C2 | T | F | T | F |
| Hành động | A1 | A2 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X2-V1 | X2-N2 | X2-N1 | X2-V2 |
| Số giá trị | 1 | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* 1 + 1 + 1 + 1 = 4 = 2².

*Mức phủ:* 2 giá trị hợp lệ phủ **mọi trạng thái** và **mọi chuyển hợp lệ** (T1, T2); 2 giá trị không hợp lệ phủ **mọi ô `–`** của bảng trạng thái.

*Kết luận biến X2:* 4 vùng, 4 luật → **4 giá trị kiểm thử** (2 hợp lệ, 2 không hợp lệ).

**c) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (mục a, b); thứ tự điều kiện là thứ tự kiểm tra ở RB2–RB4. Điều kiện X1-C2 (tài khoản có trong CSDL) luôn Đúng khi thao tác trên giao diện nên không đưa vào bảng. C4 phân biệt hai chuyển hợp lệ vì hai chuyển cho đầu ra khác nhau.

- **C1:** Không phải khóa chính tài khoản đang sử dụng (X1-C1). **C2:** Quản trị viên chọn "Đồng ý" trên hộp thoại. **C3:** Thao tác đúng với trạng thái hiện tại trong CSDL (X2-R1 hoặc X2-R4). **C4:** Thao tác là "Khóa".
- **A1:** "Không thể khóa tài khoản đang sử dụng", không hiện hộp thoại. **A2:** Đóng hộp thoại, không thay đổi. **A3:** "Tài khoản đã ở trạng thái này". **A4:** Khóa thành công (T1): trạng thái "Bị khóa", xóa phiên, ghi lịch sử. **A5:** Mở khóa thành công (T2): trạng thái "Đang hoạt động", ghi lịch sử.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | T | F |
| Hành động | A1 | A2 | A3 | A4 | A5 |
| Giá trị kiểm thử (từ mục a, b) | X1-R1 (N1) | dữ liệu hợp lệ | X2-R2, X2-R3 (N2, N1) | X1-V1, X2-R1 (V1) | X2-R4 (V2) |
| Số ca kiểm thử | 1 | 1 | 2 | 1 | 1 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Số ca của R4, R5 (thành công):* UC không có biến có biên, nên mỗi chuyển hợp lệ chỉ cần 1 ca; hai ca này cùng phủ mọi giá trị hợp lệ của X1, X2.

*Kết luận:* bảng quyết định có 5 luật, suy ra **1 + 1 + 2 + 1 + 1 = 6 ca kiểm thử** (4 ca không hợp lệ / hủy, 2 ca thành công). Tổng này khớp với số giá trị kiểm thử của các biến: 1 giá trị không hợp lệ của X1 + 2 của X2 + 1 ca hủy + 2 ca thành công = 6.

**d) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* Quản trị viên đăng nhập bằng tài khoản `cb001` (hồ sơ `CB001`). CSDL có sẵn (khôi phục trước mỗi ca): `CB004` "Đang hoạt động" (mật khẩu `Canbo@2026`), `CB005` "Bị khóa" (mật khẩu `Khoa@2026`). "Tab A", "Tab B" là hai tab trình duyệt cùng mở danh sách tài khoản bằng tài khoản `CB001`.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.7_01** | Khóa chính tài khoản đang sử dụng | R1 – X1-N1 | 1. Vào danh sách tài khoản.<br>2. Nhấn "Khóa" trên dòng tài khoản như cột Dữ liệu. | Tài khoản: `CB001` (đang đăng nhập), thao tác Khóa | Báo "Không thể khóa tài khoản đang sử dụng"; không hiện hộp thoại; `CB001` vẫn "Đang hoạt động". |
| **TC_UC1.7_02** | Hủy trên hộp thoại xác nhận | R2 | 1. Nhấn "Khóa" trên dòng `CB004`.<br>2. Chọn "Hủy" trên hộp thoại. | Tài khoản: `CB004` (Đang hoạt động), thao tác Khóa | Đóng hộp thoại; `CB004` vẫn "Đang hoạt động", vẫn hiện biểu tượng "Khóa"; không thêm dòng lịch sử. |
| **TC_UC1.7_03** | Khóa tài khoản đã bị khóa (trang chưa tải lại) | R3 – X2-N1 | 1. Mở danh sách ở Tab A và Tab B.<br>2. Tab A: khóa `CB004`, đồng ý.<br>3. Tab B (chưa tải lại, `CB004` vẫn hiện "Khóa"): nhấn "Khóa" trên `CB004`, đồng ý. | Tài khoản: `CB004` (trong CSDL đã "Bị khóa"), thao tác Khóa | Bước 3 báo "Tài khoản đã ở trạng thái này"; `CB004` vẫn "Bị khóa"; lịch sử chỉ có 1 dòng của bước 2. |
| **TC_UC1.7_04** | Mở khóa tài khoản đang hoạt động (trang chưa tải lại) | R3 – X2-N2 | 1. Mở danh sách ở Tab A và Tab B.<br>2. Tab A: mở khóa `CB005`, đồng ý.<br>3. Tab B (chưa tải lại, `CB005` vẫn hiện "Mở khóa"): nhấn "Mở khóa" trên `CB005`, đồng ý. | Tài khoản: `CB005` (trong CSDL đã "Đang hoạt động"), thao tác Mở khóa | Bước 3 báo "Tài khoản đã ở trạng thái này"; `CB005` vẫn "Đang hoạt động"; lịch sử chỉ có 1 dòng của bước 2. |
| **TC_UC1.7_05** | Khóa tài khoản đang hoạt động | R4 – X1-V1, X2-V1 (T1) | 1. Nhấn "Khóa" trên dòng `CB004`.<br>2. Chọn "Đồng ý".<br>3. Trên trình duyệt khác, đăng nhập bằng `cb004` / `Canbo@2026`. | Tài khoản: `CB004` (Đang hoạt động), thao tác Khóa | Báo cập nhật thành công; `CB004` hiển thị "Bị khóa" và biểu tượng "Mở khóa"; phiên đăng nhập cũ của `CB004` bị kết thúc; ghi lịch sử; bước 3 bị từ chối với thông báo tài khoản đã bị khóa (UC 1.1). |
| **TC_UC1.7_06** | Mở khóa tài khoản bị khóa | R5 – X2-V2 (T2) | 1. Nhấn "Mở khóa" trên dòng `CB005`.<br>2. Chọn "Đồng ý".<br>3. Trên trình duyệt khác, đăng nhập bằng `cb005` / `Khoa@2026`. | Tài khoản: `CB005` (Bị khóa), thao tác Mở khóa | Báo cập nhật thành công; `CB005` hiển thị "Đang hoạt động" và biểu tượng "Khóa"; ghi lịch sử; bước 3 đăng nhập thành công. |

#### 3.3. Kiểm thử hộp trắng

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `setStatus(id, status, actorId)` – khóa / mở khóa tài khoản `id` do người dùng `actorId` thực hiện. Điểm cuối API tham chiếu: `PATCH /api/accounts/:id/status`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function setStatus(id, status, actorId) {
  if (id === actorId && status === "locked")                           // 1
    throw new Error("Không thể khóa tài khoản đang sử dụng");          // 2
  const user = await db.findUser(id);                                  // 3
  if (!user)                                                           // 4
    throw new Error("Không tìm thấy tài khoản");                       // 5
  if (user.status === status)                                          // 6
    throw new Error("Tài khoản đã ở trạng thái này");                  // 7
  await db.updateStatus(id, status);                                   // 8
  if (status === "locked")                                             // 9
    await db.deleteSessions(id);                                       // 10
  return { id, status };                                               // 11
}
```

*Ghi chú:* `status` ∈ {`"active"`, `"locked"`}; khi khóa, mọi phiên đăng nhập của tài khoản bị xóa (câu 10). Tiền đề của hàm: đăng nhập Quản trị viên `cb001` (đang `active`), tức `actorId` = id `cb001`; tài khoản thử `cb004` ("Đang hoạt động") và `cb005` ("Bị khóa").

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: tự khóa mình"| n2[2]
    n1 -->|"S: không tự khóa"| n3[3]
    n3 --> n4{4}
    n4 -->|"Đ: không có TK"| n5[5]
    n4 -->|"S: có TK"| n6{6}
    n6 -->|"Đ: trùng trạng thái"| n7[7]
    n6 -->|"S: khác trạng thái"| n8[8]
    n8 --> n9{9}
    n9 -->|"Đ: khóa"| n10[10]
    n9 -->|"S: mở khóa"| n11[11]
    n10 --> n11
    n2 --> E(((end)))
    n5 --> E
    n7 --> E
    n11 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 3 lệnh `throw` (2, 5, 7) nằm trên 3 nhánh riêng, mỗi lệnh kết thúc hàm; các câu 8, 9, 10, 11 cùng nằm trên một đường nếu chọn `status` = "locked" (câu 9 Đúng để đi qua câu 10). Vì vậy cần 4 đường đi. Đầu vào chọn sao cho các điểm quyết định trên đường nhận đúng nhánh cần đi; đầu ra mong đợi là thông báo của lệnh `throw` / `return` ở cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.7_01 | start → 1 → 3 → 4 → 6 → 8 → 9 → 10 → 11 → end | `id` = id `cb004` (đang `active`, có 1 phiên đăng nhập), `status` = "locked" | `{ id, status: "locked" }`; mọi phiên của `cb004` bị xóa | Đúng như mong đợi |
| WB_UC1.7_02 | start → 1 → 2 → end | `id` = id `cb001` (= `actorId`), `status` = "locked" | Lỗi "Không thể khóa tài khoản đang sử dụng" | Đúng như mong đợi |
| WB_UC1.7_03 | start → 1 → 3 → 4 → 5 → end | `id` = "00000000-0000-0000-0000-000000000000", `status` = "locked" | Lỗi "Không tìm thấy tài khoản" | Đúng như mong đợi |
| WB_UC1.7_04 | start → 1 → 3 → 4 → 6 → 7 → end | `id` = id `cb004` (đã `locked`), `status` = "locked" | Lỗi "Tài khoản đã ở trạng thái này" | Đúng như mong đợi |

**Độ bao phủ C1 = 11/11 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.7_01, WB_UC1.7_02, WB_UC1.7_03, WB_UC1.7_04}** (4 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca gốc WB_UC1.7_01 khóa tài khoản thành công (1, 4, 6 Sai; 9 Đúng); WB_UC1.7_02, 03, 04 mỗi ca lật một trong các điểm 1, 4, 6 sang Đúng; WB_UC1.7_05 lật câu 9 sang Sai (mở khóa), nên 4 ca của C1 cộng ca này đủ 8 nhánh.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 1 | `id === actorId && status === "locked"` | WB_UC1.7_02 | WB_UC1.7_01, 03, 04, 05 |
| 4 | `!user` | WB_UC1.7_03 | WB_UC1.7_01, 04, 05 |
| 6 | `user.status === status` | WB_UC1.7_04 | WB_UC1.7_01, 05 |
| 9 | `status === "locked"` | WB_UC1.7_01 | WB_UC1.7_05 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.7_01 | start → 1 → 3 → 4 → 6 → 8 → 9 → 10 → 11 → end | `id` = id `cb004` (đang `active`), `status` = "locked" | `{ id, status: "locked" }`; xóa phiên | Đúng như mong đợi |
| WB_UC1.7_02 | start → 1 → 2 → end | `id` = id `cb001`, `status` = "locked" | Lỗi "Không thể khóa tài khoản đang sử dụng" | Đúng như mong đợi |
| WB_UC1.7_03 | start → 1 → 3 → 4 → 5 → end | `id` = "00000000-…" (không có), `status` = "locked" | Lỗi "Không tìm thấy tài khoản" | Đúng như mong đợi |
| WB_UC1.7_04 | start → 1 → 3 → 4 → 6 → 7 → end | `id` = id `cb004` (đã `locked`), `status` = "locked" | Lỗi "Tài khoản đã ở trạng thái này" | Đúng như mong đợi |
| WB_UC1.7_05 | start → 1 → 3 → 4 → 6 → 8 → 9 → 11 → end | `id` = id `cb005` (đang `locked`, có 1 phiên cũ), `status` = "active" | `{ id, status: "active" }`; không xóa phiên | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

*Độ phức tạp cyclomatic:* đồ thị ở mục b có N = 13 đỉnh (kể cả `start`, `end`), E = 16 cạnh, P = 4 điểm quyết định (1, 4, 6, 9) ⇒ V(G) = E − N + 2 = 16 − 13 + 2 = 5 = P + 1, đúng bằng số đường cơ sở ở bảng trên.

*Kết luận C2:* bộ ca **{WB_UC1.7_01, WB_UC1.7_02, WB_UC1.7_03, WB_UC1.7_04, WB_UC1.7_05}** (5 ca) đạt C2 = 100%.

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 1 tách thành **1a** `id === actorId` và **1b** `status === "locked"`; với `&&`, 1a Sai thì sang câu 3 luôn, không xét 1b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1a{"1a: id = actorId"}
    n1a -->|Đ| n1b{"1b: status = locked"}
    n1a -->|S| n3[3]
    n1b -->|Đ| n2[2]
    n1b -->|S| n3
    n3 --> n4{4}
    n4 -->|Đ| n5[5]
    n4 -->|S| n6{6}
    n6 -->|Đ| n7[7]
    n6 -->|S| n8[8]
    n8 --> n9{9}
    n9 -->|Đ| n10[10]
    n9 -->|S| n11[11]
    n10 --> n11
    n2 --> E(((end)))
    n5 --> E
    n7 --> E
    n11 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* với `&&`, 1b chỉ được xét khi 1a Đúng (`id` = `actorId`); WB_UC1.7_02 cho 1b = Đ, còn 1b = S cần thêm ca WB_UC1.7_06 (Quản trị viên `cb001` đổi chính mình sang "active", vượt qua câu 1 và dừng ở câu 7 vì đã `active`).

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 1a | `id === actorId` | WB_UC1.7_02, 06 | WB_UC1.7_01, 03, 05 |
| 1b | `status === "locked"` | WB_UC1.7_02 | WB_UC1.7_06 |
| 4 | `!user` | WB_UC1.7_03 | WB_UC1.7_01, 05, 06 |
| 6 | `user.status === status` | WB_UC1.7_06 | WB_UC1.7_01, 05 |
| 9 | `status === "locked"` | WB_UC1.7_01 | WB_UC1.7_05 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.7_01 | start → 1a → 3 → 4 → 6 → 8 → 9 → 10 → 11 → end | `id` = id `cb004` (đang `active`), `status` = "locked" | `{ id, status: "locked" }`; xóa phiên | Đúng như mong đợi |
| WB_UC1.7_02 | start → 1a → 1b → 2 → end | `id` = id `cb001`, `status` = "locked" | Lỗi "Không thể khóa tài khoản đang sử dụng" | Đúng như mong đợi |
| WB_UC1.7_03 | start → 1a → 3 → 4 → 5 → end | `id` = "00000000-…" (không có), `status` = "locked" | Lỗi "Không tìm thấy tài khoản" | Đúng như mong đợi |
| WB_UC1.7_05 | start → 1a → 3 → 4 → 6 → 8 → 9 → 11 → end | `id` = id `cb005` (đang `locked`), `status` = "active" | `{ id, status: "active" }`; không xóa phiên | Đúng như mong đợi |
| WB_UC1.7_06 | start → 1a → 1b → 3 → 4 → 6 → 7 → end | `id` = id `cb001` (đang `active`), `status` = "active" | Lỗi "Tài khoản đã ở trạng thái này" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (1a, 1b, 4, 6, 9 đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.7_01, WB_UC1.7_02, WB_UC1.7_03, WB_UC1.7_05, WB_UC1.7_06}** (5 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của ba tham số `id`, `status`, `actorId`; đỉnh `if` không def, không c-use, biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 3, 6, 8 (`throw`) và 12 (`return`). Hàm không có vòng lặp nên không có kiểm thử vòng lặp.

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `id`, `status`, `actorId` – def tham số |
| 2 | `if (id === actorId && status === "locked")` (câu 1) |
| 3 | `throw new Error("Không thể khóa tài khoản đang sử dụng")` (câu 2) |
| 4 | `const user = await db.findUser(id)` (câu 3) |
| 5 | `if (!user)` (câu 4) |
| 6 | `throw new Error("Không tìm thấy tài khoản")` (câu 5) |
| 7 | `if (user.status === status)` (câu 6) |
| 8 | `throw new Error("Tài khoản đã ở trạng thái này")` (câu 7) |
| 9 | `await db.updateStatus(id, status)` (câu 8) |
| 10 | `if (status === "locked")` (câu 9) |
| 11 | `await db.deleteSessions(id)` (câu 10) |
| 12 | `return { id, status }` (câu 11) |

```mermaid
flowchart TD
    n1["1: id, status, actorId"] --> n2{"2: Null"}
    n2 -->|"id = actorId AND status = locked"| n3(["3: throw"])
    n2 -->|"~(id = actorId AND status = locked)"| n4["4: user = findUser(id)"]
    n4 --> n5{"5: Null"}
    n5 -->|"!user"| n6(["6: throw"])
    n5 -->|"~(!user)"| n7{"7: Null"}
    n7 -->|"user.status = status"| n8(["8: throw"])
    n7 -->|"~(user.status = status)"| n9["9: updateStatus(id, status)"]
    n9 --> n10{"10: Null"}
    n10 -->|"status = locked"| n11["11: deleteSessions(id)"]
    n10 -->|"~(status = locked)"| n12(["12: return id, status"])
    n11 --> n12
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {id, status, actorId} | {} |
| 2 | {} | {} |
| 3 | {} | {} |
| 4 | {user} | {id} |
| 5 | {} | {} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {} | {id, status} |
| 10 | {} | {} |
| 11 | {} | {id} |
| 12 | {} | {id, status} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `4→5`, `9→10`, `11→12` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (2, 3) | `id === actorId && status === "locked"` | {id, actorId, status} |
| (2, 4) | `~(id === actorId && status === "locked")` | {id, actorId, status} |
| (5, 6) | `!user` | {user} |
| (5, 7) | `~(!user)` | {user} |
| (7, 8) | `user.status === status` | {user, status} |
| (7, 9) | `~(user.status === status)` | {user, status} |
| (10, 11) | `status === "locked"` | {status} |
| (10, 12) | `~(status === "locked")` | {status} |

*Các biến:* hàm có **4 biến** – `id`, `status`, `actorId` (tham số, def tại đỉnh 1) và `user` (def tại đỉnh 4).

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | id | 1 | p-use cạnh (2, 3) | 1-2-3 |
| 2 | id | 1 | p-use cạnh (2, 4) | 1-2-4 |
| 3 | id | 1 | c-use đỉnh 4 | 1-2-4 |
| 4 | id | 1 | c-use đỉnh 9 | 1-2-4-5-7-9 |
| 5 | id | 1 | c-use đỉnh 11 | 1-2-4-5-7-9-10-11 |
| 6 | id | 1 | c-use đỉnh 12 | 1-2-4-5-7-9-10-11-12; 1-2-4-5-7-9-10-12 |
| 7 | status | 1 | p-use cạnh (2, 3) | 1-2-3 |
| 8 | status | 1 | p-use cạnh (2, 4) | 1-2-4 |
| 9 | status | 1 | p-use cạnh (7, 8) | 1-2-4-5-7-8 |
| 10 | status | 1 | p-use cạnh (7, 9) | 1-2-4-5-7-9 |
| 11 | status | 1 | c-use đỉnh 9 | 1-2-4-5-7-9 |
| 12 | status | 1 | p-use cạnh (10, 11) | 1-2-4-5-7-9-10-11 |
| 13 | status | 1 | p-use cạnh (10, 12) | 1-2-4-5-7-9-10-12 |
| 14 | status | 1 | c-use đỉnh 12 | 1-2-4-5-7-9-10-11-12; 1-2-4-5-7-9-10-12 |
| 15 | actorId | 1 | p-use cạnh (2, 3) | 1-2-3 |
| 16 | actorId | 1 | p-use cạnh (2, 4) | 1-2-4 |
| 17 | user | 4 | p-use cạnh (5, 6) | 4-5-6 |
| 18 | user | 4 | p-use cạnh (5, 7) | 4-5-7 |
| 19 | user | 4 | p-use cạnh (7, 8) | 4-5-7-8 |
| 20 | user | 4 | p-use cạnh (7, 9) | 4-5-7-9 |

Không biến nào bị gán lại sau khi gán lần đầu, nên mọi đường trong bảng đều là def-clear; không có bất thường dòng dữ liệu (biến nào cũng được gán trước khi dùng và được dùng sau khi gán).

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-4-5-7-9-10-11-12 (khóa thành công, xóa phiên)
- **P2** = 1-2-3 (khóa chính tài khoản đang sử dụng)
- **P3** = 1-2-4-5-6 (không tìm thấy tài khoản)
- **P4** = 1-2-4-5-7-8 (tài khoản đã ở trạng thái này)
- **P5** = 1-2-4-5-7-9-10-12 (mở khóa thành công)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `id` | {P1}: P1 chứa 1-2-4 (def tại 1 → c-use tại 4) | {P1}: P1 tới cả 4 c-use (đỉnh 4, 9, 11, 12) | {P1, P2}: cạnh (2, 4) ở P1, (2, 3) ở P2 | {P1, P2, P5}: c-use đỉnh 12 có 2 du-path, đường qua 10-12 chỉ có ở P5 |
| `status` | {P1} (1-2-4-5-7-9) | {P1}: P1 tới c-use đỉnh 9, 12 | {P1, P2, P4, P5}: (2, 4), (7, 9), (10, 11) ở P1; (2, 3) ở P2; (7, 8) ở P4; (10, 12) ở P5 | {P1, P2, P4, P5} |
| `actorId` | {P1} (1-2-4) | không áp dụng – không có c-use | {P1, P2}: (2, 4) ở P1, (2, 3) ở P2 | {P1, P2} |
| `user` | {P1} (4-5-7-9) | không áp dụng – `user.status` nằm trong điều kiện nên là p-use | {P1, P3, P4}: (5, 7), (7, 9) ở P1; (5, 6) ở P3; (7, 8) ở P4 | {P1, P3, P4} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `~(id = actorId ∧ status = locked)` ∧ `user` ∧ `user.status ≠ status` ∧ `status = locked` | `id` = `cb004` (đang `active`), `status` = `locked` |
| P2 | `id = actorId` ∧ `status = locked` | `id` = `cb001` (= `actorId`), `status` = `locked` |
| P3 | `~(id = actorId ∧ status = locked)` ∧ `!user` | `id` không có trong CSDL, `status` = `locked` |
| P4 | `~(id = actorId ∧ status = locked)` ∧ `user` ∧ `user.status = status` | `id` = `cb004` (đã `locked`), `status` = `locked` |
| P5 | `~(id = actorId ∧ status = locked)` ∧ `user` ∧ `user.status ≠ status` ∧ `status ≠ locked` | `id` = `cb005` (đang `locked`), `status` = `active` |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.7_01 | P1 | `id` = id `cb004` (đang `active`), `status` = "locked" | `{ id, status: "locked" }`; xóa phiên | Đúng như mong đợi | All-defs của cả 4 biến; All-c-uses của `id`, `status`; p-use (2, 4), (5, 7), (7, 9), (10, 11) |
| DF_UC1.7_02 | P2 | `id` = id `cb001` (= `actorId`), `status` = "locked" | Lỗi "Không thể khóa tài khoản đang sử dụng" | Đúng như mong đợi | All-p-uses của `id`, `status`, `actorId` (cạnh (2, 3)) |
| DF_UC1.7_03 | P3 | `id` = "00000000-…" (không có), `status` = "locked" | Lỗi "Không tìm thấy tài khoản" | Đúng như mong đợi | All-p-uses của `user` (cạnh (5, 6)) |
| DF_UC1.7_04 | P4 | `id` = id `cb004` (đã `locked`), `status` = "locked" | Lỗi "Tài khoản đã ở trạng thái này" | Đúng như mong đợi | All-p-uses của `user`, `status` (cạnh (7, 8)) |
| DF_UC1.7_05 | P5 | `id` = id `cb005` (đang `locked`), `status` = "active" | `{ id, status: "active" }`; không xóa phiên | Đúng như mong đợi | All-p-uses của `status` (cạnh (10, 12)); du-path thứ hai 1-…-10-12 của `id`, `status` |

*Kết luận dòng dữ liệu:* bộ 5 ca **{DF_UC1.7_01 … DF_UC1.7_05}** (trùng WB_UC1.7_01 … 05) đạt **All-du-paths** cho cả 4 biến `id`, `status`, `actorId`, `user`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

**Tổng hợp kiểm thử hộp trắng – Nguyễn Hồng Phúc (2351170611)**

| Use Case | Hàm | Số ca | C1 | C2 | C3 |
|---|---|---|---|---|---|
| 1.3 Đổi mật khẩu | `changePassword()` | 6 | 12/12 = 100% | 8/8 = 100% | 10/10 = 100% |
| 1.5 Thêm mới tài khoản người dùng | `createAccount()` | 6 | 13/13 = 100% | 6/6 = 100% | 8/8 = 100% |
| 1.7 Thay đổi trạng thái cho tài khoản người dùng | `setStatus()` | 6 | 11/11 = 100% | 8/8 = 100% | 10/10 = 100% |
| **Tổng** | | **18** | | | |

#### 3.4. Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `setStatus(id, status, actorId)`; mã kiểm thử nằm trong khối `describe("setStatus …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function setStatus(id, status, actorId) {
  if (id === actorId && status === "locked")                           // 1
    throw new Error("Không thể khóa tài khoản đang sử dụng");          // 2
  const user = await db.findUser(id);                                  // 3
  if (!user)                                                           // 4
    throw new Error("Không tìm thấy tài khoản");                       // 5
  if (user.status === status)                                          // 6
    throw new Error("Tài khoản đã ở trạng thái này");                  // 7
  await db.updateStatus(id, status);                                   // 8
  if (status === "locked")                                             // 9
    await db.deleteSessions(id);                                       // 10
  return { id, status };                                               // 11
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `id`, `status`, `actorId` và **giá trị do CSDL trả về** ở câu 3 (`db.findUser`). Lời gọi này được thay bằng **stub**: `givenUser(user)` quy định `findUser(id)` trả về `user` khi trùng `id`, ngược lại trả về `undefined`; trạng thái `user.status` trong stub quyết định nhánh của câu 6. Câu 1 và câu 9 chỉ phụ thuộc tham số. *Đầu ra của đơn vị* là giá trị `return` ở câu 11 hoặc lỗi `throw` ở câu 2, 5, 7; ngoài ra còn kiểm tra **tác dụng phụ** – câu 3 `db.findUser` có được gọi không (chứng minh hàm đã qua câu 1), câu 8 `db.updateStatus` và câu 10 `db.deleteSessions` có được gọi không (có gọi nghĩa là đã ghi CSDL / xóa phiên).

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 1 `id === actorId` (1a) | Đ | `id` = `actorId` = `u-cb001` | (xét tiếp 1b) | UT_02, 06 |
| | S | `id` ≠ `actorId` (1b không được xét) | (đi tiếp câu 3) | UT_01, 03, 04, 05 |
| Câu 1 `status === "locked"` (1b) | Đ | 1a Đúng; `status` = `"locked"` | Câu 2: lỗi "Không thể khóa tài khoản đang sử dụng"; `findUser` **không** được gọi | UT_02 |
| | S | 1a Đúng; `status` = `"active"` | `findUser(u-cb001)` được gọi (đi tiếp câu 3) | UT_06 |
| Câu 4 `if (!user)` | Đ | Stub `findUser` → `undefined` | Câu 5: lỗi "Không tìm thấy tài khoản"; `updateStatus` không được gọi | UT_03 |
| | S | Stub `findUser` → tài khoản | (đi tiếp câu 6) | UT_01, 04, 05, 06 |
| Câu 6 `user.status === status` | Đ | Stub trả về tài khoản có `status` bằng tham số `status` | Câu 7: lỗi "Tài khoản đã ở trạng thái này"; `updateStatus` không được gọi | UT_04, 06 |
| | S | Stub trả về tài khoản có `status` khác tham số | Câu 8: `updateStatus(id, status)` được gọi | UT_01, 05 |
| Câu 9 `status === "locked"` | Đ | `status` = `"locked"` (stub `cb004` đang `active`) | Câu 10: `deleteSessions(u-cb004)` được gọi; câu 11 trả về `{ id, status: "locked" }` | UT_01 |
| | S | `status` = `"active"` (stub `cb005` đang `locked`) | `deleteSessions` **không** được gọi; câu 11 trả về `{ id, status: "active" }` | UT_05 |

Sáu ca trên đi đúng 6 đường của ca hộp trắng WB_UC1.7_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính.

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.7 (cột *Dữ liệu kiểm thử* và *Dữ liệu chung*: Quản trị viên `CB001` đang đăng nhập, `CB004` "Đang hoạt động", `CB005` "Bị khóa"); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.7_01–06). Mỗi ca hộp đen được chuyển thành tham số `id`, `status` ("Khóa" → `"locked"`, "Mở khóa" → `"active"`), `actorId` = `u-cb001`, còn "trạng thái hiện tại trong CSDL" chuyển thành stub `findUser`. Hai nhánh không xảy ra được từ giao diện nên **bổ sung từ hộp trắng**: tài khoản không có trong CSDL (UT_UC1.7_03, vùng X1-N2) và Quản trị viên "Mở khóa" chính mình (UT_UC1.7_06, dòng của tài khoản đang đăng nhập chỉ có "Khóa"). Các ca hộp đen TC_UC1.7_02 (Hủy trên hộp thoại – xảy ra trước khi hàm được gọi) và TC_UC1.7_04 (đi cùng đường với TC_UC1.7_03) không có ca đơn vị riêng.

**c) Bảng ca kiểm thử**

Tiền đề chung: người thực hiện là Quản trị viên `CB001` (`actorId` = `u-cb001`, đang `active`).

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.7_01 | WB_UC1.7_01 (P1) | TC_UC1.7_05 | `id` = `u-cb004`, `status` = `"locked"`, `actorId` = `u-cb001` | `findUser` → `{ id: "u-cb004", status: "active" }` | Trả về `{ id: "u-cb004", status: "locked" }`; `updateStatus(u-cb004, "locked")` và `deleteSessions(u-cb004)` được gọi | Đạt |
| UT_UC1.7_02 | WB_UC1.7_02 (P2) | TC_UC1.7_01 | `id` = `u-cb001`, `status` = `"locked"`, `actorId` = `u-cb001` | `findUser` → `CB001` (cài sẵn nhưng hàm không được gọi tới) | Lỗi "Không thể khóa tài khoản đang sử dụng"; `findUser` không được gọi | Đạt |
| UT_UC1.7_03 | WB_UC1.7_03 (P3) | – (bổ sung từ hộp trắng: giao diện chỉ hiện tài khoản đã có) | `id` = `00000000-0000-0000-0000-000000000000`, `status` = `"locked"`, `actorId` = `u-cb001` | `findUser` → `undefined` | Lỗi "Không tìm thấy tài khoản"; `updateStatus` không được gọi | Đạt |
| UT_UC1.7_04 | WB_UC1.7_04 (P4) | TC_UC1.7_03 | `id` = `u-cb004`, `status` = `"locked"`, `actorId` = `u-cb001` | `findUser` → `{ id: "u-cb004", status: "locked" }` | Lỗi "Tài khoản đã ở trạng thái này"; `updateStatus` không được gọi | Đạt |
| UT_UC1.7_05 | WB_UC1.7_05 (P5) | TC_UC1.7_06 | `id` = `u-cb005`, `status` = `"active"`, `actorId` = `u-cb001` | `findUser` → `{ id: "u-cb005", status: "locked" }` | Trả về `{ id: "u-cb005", status: "active" }`; `updateStatus(u-cb005, "active")` được gọi; `deleteSessions` không được gọi | Đạt |
| UT_UC1.7_06 | WB_UC1.7_06 (P4, 1b S) | – (bổ sung từ hộp trắng: dòng của tài khoản đang đăng nhập chỉ có "Khóa") | `id` = `u-cb001`, `status` = `"active"`, `actorId` = `u-cb001` | `findUser` → `CB001` (`status: "active"`) | Lỗi "Tài khoản đã ở trạng thái này"; `findUser(u-cb001)` được gọi | Đạt |

**d) Mã kiểm thử**

```ts
describe("setStatus – UC 1.7 Thay đổi trạng thái tài khoản", () => {
  test("UT_UC1.7_01 Test_SetStatus_KhoaTaiKhoanDangHoatDong_XoaPhien", async () => {
    // Dữ liệu: TC_UC1.7_05
    givenUser(CB004_ACTIVE);

    const res = await setStatus(CB004_ACTIVE.id, "locked", ADMIN.id);

    expect(res).toEqual({ id: CB004_ACTIVE.id, status: "locked" });
    expect(db.updateStatus).toHaveBeenCalledWith(CB004_ACTIVE.id, "locked");
    expect(db.deleteSessions).toHaveBeenCalledWith(CB004_ACTIVE.id);
  });

  test("UT_UC1.7_02 Test_SetStatus_TuKhoaChinhMinh_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_01
    givenUser(ADMIN);

    await expect(setStatus(ADMIN.id, "locked", ADMIN.id)).rejects.toThrow("Không thể khóa tài khoản đang sử dụng");
    expect(db.findUser).not.toHaveBeenCalled();
  });

  test("UT_UC1.7_03 Test_SetStatus_KhongTimThayTaiKhoan_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.7_03): giao diện chỉ hiện tài khoản đã có
    givenUser(undefined);

    await expect(setStatus("00000000-0000-0000-0000-000000000000", "locked", ADMIN.id))
      .rejects.toThrow("Không tìm thấy tài khoản");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.7_04 Test_SetStatus_KhoaTaiKhoanDaBiKhoa_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.7_03
    givenUser(CB004_LOCKED);

    await expect(setStatus(CB004_LOCKED.id, "locked", ADMIN.id)).rejects.toThrow("Tài khoản đã ở trạng thái này");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.7_05 Test_SetStatus_MoKhoaTaiKhoan_KhongXoaPhien", async () => {
    // Dữ liệu: TC_UC1.7_06
    givenUser(CB005_LOCKED);

    const res = await setStatus(CB005_LOCKED.id, "active", ADMIN.id);

    expect(res).toEqual({ id: CB005_LOCKED.id, status: "active" });
    expect(db.updateStatus).toHaveBeenCalledWith(CB005_LOCKED.id, "active");
    expect(db.deleteSessions).not.toHaveBeenCalled();
  });

  test("UT_UC1.7_06 Test_SetStatus_MoKhoaChinhMinhDangHoatDong_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.7_06): dòng của tài khoản đang đăng nhập chỉ có "Khóa"
    givenUser(ADMIN);

    await expect(setStatus(ADMIN.id, "active", ADMIN.id)).rejects.toThrow("Tài khoản đã ở trạng thái này");
    expect(db.findUser).toHaveBeenCalledWith(ADMIN.id);
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenUser(...)` quy định `db.findUser` trả về tài khoản nào – `CB004_ACTIVE`, `CB004_LOCKED`, `CB005_LOCKED`, `ADMIN` hoặc `undefined` (không có tài khoản).
- **Act** (thực hiện) ← cột *Đầu vào* (lấy từ ca hộp đen ghi trong chú thích `// Dữ liệu: …`): gọi `setStatus(id, status, ADMIN.id)`; `actorId` luôn là `ADMIN.id` (`CB001`) theo tiền đề chung.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: giá trị trả về kiểm tra bằng `expect(res).toEqual({ id, status })`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc hàm có đi qua câu 3, 8, 10 hay không kiểm tra bằng `toHaveBeenCalledWith(...)` / `not.toHaveBeenCalled()` trên `findUser`, `updateStatus`, `deleteSessions`.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.7_01 | Dữ liệu TC_UC1.7_05: `givenUser(CB004_ACTIVE)`; `id` ≠ `actorId` → câu 1 Sai; có tài khoản, đang `active` ≠ `locked` → câu 4, 6 Sai; `"locked"` → câu 9 Đúng | `setStatus(CB004_ACTIVE.id, "locked", ADMIN.id)` | `res` bằng `{ id: "u-cb004", status: "locked" }`; `updateStatus` được gọi với `(u-cb004, "locked")`; `deleteSessions` được gọi với `u-cb004` (câu 10 đã chạy) |
| UT_UC1.7_02 | Dữ liệu TC_UC1.7_01: `givenUser(ADMIN)`; `id` = `actorId` và `"locked"` → 1a, 1b Đúng | `setStatus(ADMIN.id, "locked", ADMIN.id)` | `rejects.toThrow` đúng thông báo câu 2; `findUser` không được gọi (dừng trước câu 3) |
| UT_UC1.7_03 | Bổ sung từ hộp trắng: `givenUser(undefined)` → `findUser` trả `undefined` → câu 4 Đúng | `setStatus("00000000-…", "locked", ADMIN.id)` | `rejects.toThrow` đúng thông báo câu 5; `updateStatus` không được gọi |
| UT_UC1.7_04 | Dữ liệu TC_UC1.7_03: `givenUser(CB004_LOCKED)`; khóa tài khoản đã `locked` → câu 6 Đúng | `setStatus(CB004_LOCKED.id, "locked", ADMIN.id)` | `rejects.toThrow` đúng thông báo câu 7; `updateStatus` không được gọi |
| UT_UC1.7_05 | Dữ liệu TC_UC1.7_06: `givenUser(CB005_LOCKED)`; `"active"` → câu 6 Sai, câu 9 Sai | `setStatus(CB005_LOCKED.id, "active", ADMIN.id)` | `res` bằng `{ id: "u-cb005", status: "active" }`; `updateStatus` được gọi với `(u-cb005, "active")`; `deleteSessions` không được gọi (bỏ qua câu 10) |
| UT_UC1.7_06 | Bổ sung từ hộp trắng: `givenUser(ADMIN)`; `id` = `actorId` nhưng `"active"` → 1a Đúng, 1b Sai; `CB001` đang `active` → câu 6 Đúng | `setStatus(ADMIN.id, "active", ADMIN.id)` | `rejects.toThrow` đúng thông báo câu 7; `findUser` được gọi với `ADMIN.id` (chứng minh 1b Sai nên hàm đi qua câu 1) |

##### Tổng hợp kiểm thử đơn vị của thành viên

**a) Kết quả chạy Vitest**

```text
 ✓ UT_UC1.3_01 Test_ChangePassword_DuLieuHopLe_DoiThanhCong 2ms
 ✓ UT_UC1.3_02 Test_ChangePassword_SaiMatKhauHienTai_BaoLoi 1ms
 ✓ UT_UC1.3_03 Test_ChangePassword_MatKhauMoi7KyTu_BaoLoi 0ms
 ✓ UT_UC1.3_04 Test_ChangePassword_MatKhauMoi21KyTu_BaoLoi 0ms
 ✓ UT_UC1.3_05 Test_ChangePassword_XacNhanKhongKhop_BaoLoi 0ms
 ✓ UT_UC1.3_06 Test_ChangePassword_TrungMatKhauHienTai_BaoLoi 0ms
 × UT_UC1.3_07 Test_ChangePassword_KhongCoKyTuDacBiet_BaoLoi 8ms
   → promise resolved "{ message: 'Đổi mật khẩu thành công' }" instead of rejecting
 ✓ UT_UC1.5_01 Test_CreateAccount_DuLieuHopLe_TaoVaLienKetHoSo 0ms
 ✓ UT_UC1.5_02 Test_CreateAccount_EmailDaTonTai_BaoLoi 0ms
 ✓ UT_UC1.5_03 Test_CreateAccount_HoSoKhongTonTai_BaoLoi 0ms
 ✓ UT_UC1.5_04 Test_CreateAccount_HoSoDaCoTaiKhoan_BaoLoi 0ms
 ✓ UT_UC1.5_05 Test_CreateAccount_VaiTroKhongHopLe_BaoLoi 0ms
 ✓ UT_UC1.5_06 Test_CreateAccount_EmailKhacHoaThuong_VanBaoTrung 0ms
 × UT_UC1.5_07 Test_CreateAccount_EmailSaiDinhDang_BaoLoi 1ms
   → promise resolved "{ username: 'cb010', …(1) }" instead of rejecting
 ✓ UT_UC1.7_01 Test_SetStatus_KhoaTaiKhoanDangHoatDong_XoaPhien 0ms
 ✓ UT_UC1.7_02 Test_SetStatus_TuKhoaChinhMinh_BaoLoi 0ms
 ✓ UT_UC1.7_03 Test_SetStatus_KhongTimThayTaiKhoan_BaoLoi 0ms
 ✓ UT_UC1.7_04 Test_SetStatus_KhoaTaiKhoanDaBiKhoa_BaoLoi 0ms
 ✓ UT_UC1.7_05 Test_SetStatus_MoKhoaTaiKhoan_KhongXoaPhien 0ms
 ✓ UT_UC1.7_06 Test_SetStatus_MoKhoaChinhMinhDangHoatDong_BaoLoi 0ms
 Test Files  1 failed (1)
      Tests  2 failed | 18 passed (20)
   Duration  510ms
```

**b) Độ bao phủ trên mã rút gọn**

```text
-------------------|---------|----------|---------|---------
File               | % Stmts | % Branch | % Funcs | % Lines
-------------------|---------|----------|---------|---------
  auth.service.ts  |     100 |      100 |     100 |     100
-------------------|---------|----------|---------|---------
```

Công cụ xác nhận bộ test đạt **100% câu lệnh (C1)** và **100% nhánh (C2)**, khớp với kết quả tính tay ở phần hộp trắng. C3 = 100% được bảo đảm vì các ca phủ điều kiện con ở phần hộp trắng (UT_UC1.3_03/04 cho 5a/5b, UT_UC1.5_03/04 cho 6a/6b, UT_UC1.7_02/06 cho 1b) đều đã được cài thành test.

**c) Sai khác giữa mã rút gọn và đặc tả**

Các mã lỗi dưới đây ghi nhận hành vi của hàm rút gọn khi chạy với stub; chưa xác nhận lỗi trên HRMS.

Cả 2 ca không đạt đều do **lỗi trong mã nguồn**, không phải lỗi của test: hai hàm thiếu kiểm tra so với đặc tả.

| Mã lỗi (ca phát hiện) | Mô tả và nguyên nhân | Đề xuất sửa |
| :--- | :--- | :--- |
| BUG_UC1.3_01<br>(UT_UC1.3_07, dữ liệu TC_UC1.3_06) | Chấp nhận mật khẩu mới **không có ký tự đặc biệt** (`Abcd12345`) và đổi thành công. Đặc tả X2 yêu cầu mật khẩu mới chứa ít nhất 1 ký tự đặc biệt. *Nguyên nhân:* Câu 5 chỉ kiểm tra độ dài `pw.length`. | Sau câu 5 thêm kiểm tra `!/[^A-Za-z0-9]/.test(pw)`, đúng thì báo "Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt" |
| BUG_UC1.5_01<br>(UT_UC1.5_07, dữ liệu TC_UC1.5_05) | Tạo được tài khoản với email **sai định dạng** (`long.dvtlu.edu.vn`, thiếu `@`). Đặc tả X1 yêu cầu email dạng `tên@tên-miền`. *Nguyên nhân:* Hàm không kiểm tra định dạng email. | Sau câu 1 kiểm tra email có dạng `tên@tên.miền` (biểu thức chính quy), sai thì báo "Email không đúng định dạng" |

*Đoạn mã sửa đề xuất* (chưa áp dụng vào mã rút gọn; hai dòng thêm vào đánh dấu `+`):

```ts
  const pw = body.newPassword;                                         // 4
  if (pw.length < 8 || pw.length > 20)                                 // 5
    throw new Error("Mật khẩu mới phải dài 8–20 ký tự");               // 6
+ if (!/[^A-Za-z0-9]/.test(pw))
+   throw new Error("Mật khẩu mới phải chứa ít nhất 1 ký tự đặc biệt");
  ...
  const email = data.email.trim().toLowerCase();                       // 1
+ if (!/^[^@\s]+@[^@\s]+\.[A-Za-z]{2,}$/.test(email))
+   throw new Error("Email không đúng định dạng");
  const existing = await db.findUserByEmail(email);                    // 2
```

Sau khi nhóm phát triển áp dụng hai chỗ sửa, chạy lại bộ kiểm thử đơn vị của phân hệ: mong đợi UT_UC1.3_07 và UT_UC1.5_07 chuyển sang Đạt (20/20), các ca còn lại không đổi kết quả.

**Tổng hợp kiểm thử đơn vị – Nguyễn Hồng Phúc (2351170611)**

| Use Case | Đơn vị (hàm) | Số test | Đạt | Không đạt | Bao phủ câu lệnh / nhánh |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1.3 Đổi mật khẩu | `changePassword()` | 7 | 6 | 1 | 100% / 100% |
| 1.5 Thêm mới tài khoản người dùng | `createAccount()` | 7 | 6 | 1 | 100% / 100% |
| 1.7 Thay đổi trạng thái cho tài khoản người dùng | `setStatus()` | 6 | 6 | 0 | 100% / 100% |
| **Tổng** | | **20** | **18** | **2** | |

#### 3.5. Kiểm thử tự động

**Kiểm thử bằng Playwright:** 6 ca kiểm thử hộp đen, mỗi ca một `test(...)` mang đúng mã ca. Kết quả chạy thực tế: **3 đạt / 3 không đạt**.

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.7_01 | Khóa chính tài khoản đang sử dụng | Tài khoản: `CB001` (đang đăng nhập), thao tác Khóa | Báo "Không thể khóa tài khoản đang sử dụng"; không hiện hộp thoại; `CB001` vẫn "Đang hoạt động". | `TC_UC1.7_01` (mục b) |
| TC_UC1.7_02 | Hủy trên hộp thoại xác nhận | Tài khoản: `CB004` (Đang hoạt động), thao tác Khóa | Đóng hộp thoại; `CB004` vẫn "Đang hoạt động", vẫn hiện biểu tượng "Khóa"; không thêm dòng lịch sử. | `TC_UC1.7_02` (mục b) |
| TC_UC1.7_03 | Khóa tài khoản đã bị khóa (trang chưa tải lại) | Tài khoản: `CB004` (trong CSDL đã "Bị khóa"), thao tác Khóa | Bước 3 báo "Tài khoản đã ở trạng thái này"; `CB004` vẫn "Bị khóa"; lịch sử chỉ có 1 dòng của bước 2. | `TC_UC1.7_03` (mục b) |
| TC_UC1.7_04 | Mở khóa tài khoản đang hoạt động (trang chưa tải lại) | Tài khoản: `CB005` (trong CSDL đã "Đang hoạt động"), thao tác Mở khóa | Bước 3 báo "Tài khoản đã ở trạng thái này"; `CB005` vẫn "Đang hoạt động"; lịch sử chỉ có 1 dòng của bước 2. | `TC_UC1.7_04` (mục b) |
| TC_UC1.7_05 | Khóa tài khoản đang hoạt động | Tài khoản: `CB004` (Đang hoạt động), thao tác Khóa | Báo cập nhật thành công; `CB004` hiển thị "Bị khóa" và biểu tượng "Mở khóa"; phiên đăng nhập cũ của `CB004` bị kết thúc; ghi lịch sử; bước 3 bị từ chối với thông báo tài khoản đã bị khóa (UC 1.1). | `TC_UC1.7_05` (mục b) |
| TC_UC1.7_06 | Mở khóa tài khoản bị khóa | Tài khoản: `CB005` (Bị khóa), thao tác Mở khóa | Báo cập nhật thành công; `CB005` hiển thị "Đang hoạt động" và biểu tượng "Khóa"; ghi lịch sử; bước 3 đăng nhập thành công. | `TC_UC1.7_06` (mục b) |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.7: THAY ĐỔI TRẠNG THÁI TÀI KHOẢN NGƯỜI DÙNG (Nguyễn Hồng Phúc)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.7_01 … TC_UC1.7_06.
import type { Page } from "@playwright/test";
import { expect, expectMessage, login, loginOk, newClient, newSession, test } from "./support/fixtures";
import { auditCount, resetPassword, setUserStatus, userRow } from "./support/test-data";

const MSG = {
  self: "Không thể khóa tài khoản đang sử dụng",
  sameState: "Tài khoản đã ở trạng thái này",
  success: "thành công", // "Báo cập nhật thành công"
  lockedLogin: "đã bị khóa", // thông báo tài khoản đã bị khóa của UC 1.1
};

const row = (page: Page, code: string) =>
  page.getByRole("row").filter({ has: page.getByRole("cell", { name: code, exact: true }) });
const lockBtn = (page: Page, code: string) => row(page, code).getByRole("button", { name: "Khóa", exact: true });
const unlockBtn = (page: Page, code: string) => row(page, code).getByRole("button", { name: "Mở khóa", exact: true });
const dialog = (page: Page) => page.getByRole("alertdialog");

/** Danh sách tài khoản, lọc theo "CB00" để các tài khoản của bảng ca cùng nằm ở trang đầu. */
async function openList(page: Page) {
  await page.goto("/accounts?search=CB00");
  await expect(row(page, "CB004")).toBeVisible();
}

test.describe("UC 1.7 – Thay đổi trạng thái tài khoản", () => {
  test.beforeEach(async ({ page }) => {
    // CSDL có sẵn (khôi phục trước mỗi ca): CB004 "Đang hoạt động", CB005 "Bị khóa"
    await setUserStatus("CB001", "active");
    await setUserStatus("CB004", "active");
    await setUserStatus("CB005", "locked");
    await resetPassword("CB004"); // mật khẩu Canbo@2026
    await resetPassword("CB005"); // mật khẩu Khoa@2026
    await loginOk(page, "CB001"); // Quản trị viên
    await openList(page);
  });

  test("TC_UC1.7_01 – Khóa chính tài khoản đang sử dụng", async ({ page }) => {
    await lockBtn(page, "CB001").click();
    // Mong đợi: báo lỗi ngay, KHÔNG hiện hộp thoại xác nhận
    await expect.soft(dialog(page), "không hiện hộp thoại xác nhận").toBeHidden();
    if (await dialog(page).isVisible()) {
      // Hệ thống vẫn hỏi xác nhận – đồng ý để xem hệ thống có chặn hay không
      await dialog(page).getByRole("button", { name: "Khóa", exact: true }).click();
    }
    await expectMessage(page, MSG.self);
    expect((await userRow("CB001")).status, "CB001 vẫn Đang hoạt động").toBe("active");
  });

  test("TC_UC1.7_02 – Hủy trên hộp thoại xác nhận", async ({ page }) => {
    const id = (await userRow("CB004")).id;
    const history = await auditCount(id);
    await lockBtn(page, "CB004").click();
    await expect(dialog(page)).toBeVisible();
    await dialog(page).getByRole("button", { name: "Hủy" }).click();
    await expect(dialog(page)).toBeHidden();
    await expect(row(page, "CB004")).toContainText("Đang hoạt động");
    await expect(lockBtn(page, "CB004")).toBeVisible();
    expect((await userRow("CB004")).status).toBe("active");
    expect(await auditCount(id), "không thêm dòng lịch sử").toBe(history);
  });

  test("TC_UC1.7_03 – Khóa tài khoản đã bị khóa (trang chưa tải lại)", async ({ page }) => {
    const id = (await userRow("CB004")).id;
    const history = await auditCount(id, "LOCK");
    const tabB = await page.context().newPage(); // bước 1: Tab A = page, Tab B
    await openList(tabB);
    await lockBtn(page, "CB004").click(); // bước 2: Tab A khóa CB004, đồng ý
    await dialog(page).getByRole("button", { name: "Khóa", exact: true }).click();
    await expect(row(page, "CB004")).toContainText("Bị khóa");
    await lockBtn(tabB, "CB004").click(); // bước 3: Tab B vẫn hiện "Khóa"
    await dialog(tabB).getByRole("button", { name: "Khóa", exact: true }).click();
    await expectMessage(tabB, MSG.sameState);
    expect((await userRow("CB004")).status).toBe("locked");
    expect(await auditCount(id, "LOCK"), "lịch sử chỉ có 1 dòng của bước 2").toBe(history + 1);
  });

  test("TC_UC1.7_04 – Mở khóa tài khoản đang hoạt động (trang chưa tải lại)", async ({ page }) => {
    const id = (await userRow("CB005")).id;
    const history = await auditCount(id, "UNLOCK");
    const tabB = await page.context().newPage();
    await openList(tabB);
    await unlockBtn(page, "CB005").click(); // bước 2: Tab A mở khóa CB005, đồng ý
    await dialog(page).getByRole("button", { name: "Mở khóa", exact: true }).click();
    await expect(row(page, "CB005")).toContainText("Đang hoạt động");
    await unlockBtn(tabB, "CB005").click(); // bước 3: Tab B vẫn hiện "Mở khóa"
    await dialog(tabB).getByRole("button", { name: "Mở khóa", exact: true }).click();
    await expectMessage(tabB, MSG.sameState);
    expect((await userRow("CB005")).status).toBe("active");
    expect(await auditCount(id, "UNLOCK"), "lịch sử chỉ có 1 dòng của bước 2").toBe(history + 1);
  });

  test("TC_UC1.7_05 – Khóa tài khoản đang hoạt động", async ({ page, browser }) => {
    const id = (await userRow("CB004")).id;
    const history = await auditCount(id, "LOCK");
    const oldSession = await newSession(browser, "CB004"); // phiên đăng nhập đang có của CB004
    await lockBtn(page, "CB004").click(); // bước 1
    await expect(dialog(page)).toBeVisible();
    await dialog(page).getByRole("button", { name: "Khóa", exact: true }).click(); // bước 2: đồng ý
    await expectMessage(page, MSG.success);
    await expect(row(page, "CB004")).toContainText("Bị khóa");
    await expect(unlockBtn(page, "CB004")).toBeVisible();
    expect((await userRow("CB004")).status).toBe("locked");
    expect(await auditCount(id, "LOCK"), "ghi lịch sử").toBe(history + 1);
    // Phiên đăng nhập cũ của CB004 bị kết thúc
    await oldSession.goto("/my/profile");
    await expect(oldSession).toHaveURL(/\/login/);
    await oldSession.context().close();
    // Bước 3: trên trình duyệt khác đăng nhập bằng CB004 / Canbo@2026 → bị từ chối
    const p3 = await newClient(browser);
    await login(p3, "CB004", "Canbo@2026");
    await expectMessage(p3, MSG.lockedLogin);
    await expect(p3).toHaveURL(/\/login/);
    await p3.context().close();
  });

  test("TC_UC1.7_06 – Mở khóa tài khoản bị khóa", async ({ page, browser }) => {
    const id = (await userRow("CB005")).id;
    const history = await auditCount(id, "UNLOCK");
    await unlockBtn(page, "CB005").click(); // bước 1
    await expect(dialog(page)).toBeVisible();
    await dialog(page).getByRole("button", { name: "Mở khóa", exact: true }).click(); // bước 2
    await expectMessage(page, MSG.success);
    await expect(row(page, "CB005")).toContainText("Đang hoạt động");
    await expect(lockBtn(page, "CB005")).toBeVisible();
    expect((await userRow("CB005")).status).toBe("active");
    expect(await auditCount(id, "UNLOCK"), "ghi lịch sử").toBe(history + 1);
    // Bước 3: trên trình duyệt khác đăng nhập bằng CB005 / Khoa@2026 → thành công
    const p3 = await newSession(browser, "CB005", "Khoa@2026");
    await expect(p3).not.toHaveURL(/\/login/);
    await p3.context().close();
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.7_01 | Không đạt | 12.5 | không hiện hộp thoại xác nhận (Expected: hidden; Received: visible) |
| TC_UC1.7_02 | Đạt | 5.8 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.7_03 | Không đạt | 14.8 | Không thấy thông báo "Tài khoản đã ở trạng thái này". Hệ thống hiển thị: "Tài khoản đã bị khóa" |
| TC_UC1.7_04 | Không đạt | 16.0 | Không thấy thông báo "Tài khoản đã ở trạng thái này". Hệ thống hiển thị: "Tài khoản đang hoạt động" |
| TC_UC1.7_05 | Đạt | 13.4 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.7_06 | Đạt | 7.9 | Hệ thống cho kết quả đúng như mong đợi. |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✘  260 UC 1.7 – Thay đổi trạng thái tài khoản › TC_UC1.7_01 – Khóa chính tài khoản đang sử dụng (12.5s)
  ✓  261 UC 1.7 – Thay đổi trạng thái tài khoản › TC_UC1.7_02 – Hủy trên hộp thoại xác nhận (5.8s)
  ✘  262 UC 1.7 – Thay đổi trạng thái tài khoản › TC_UC1.7_03 – Khóa tài khoản đã bị khóa (trang chưa tải lại) (14.8s)
  ✘  263 UC 1.7 – Thay đổi trạng thái tài khoản › TC_UC1.7_04 – Mở khóa tài khoản đang hoạt động (trang chưa tải lại) (16.0s)
  ✓  264 UC 1.7 – Thay đổi trạng thái tài khoản › TC_UC1.7_05 – Khóa tài khoản đang hoạt động (13.4s)
  ✓  265 UC 1.7 – Thay đổi trạng thái tài khoản › TC_UC1.7_06 – Mở khóa tài khoản bị khóa (7.9s)
```

**Nhận xét – lỗi phát hiện**

- **TC_UC1.7_01:** đặc tả yêu cầu báo lỗi ngay, không hiện hộp thoại; khi nhấn khóa chính tài khoản đang dùng, hệ thống vẫn hiện hộp thoại xác nhận (kịch bản dừng ở bước này). Đọc mã xử lý trên máy chủ cho thấy hệ thống chỉ từ chối sau bước xác nhận với câu "Không thể khóa tài khoản đang sử dụng"; đây không phải kết quả quan sát của ca chạy trên.
- **TC_UC1.7_05** đạt: kịch bản đặt lại mật khẩu của CB004, CB005 trước khi chạy, vì UC 1.3 (chạy trước theo thứ tự tệp) đổi mật khẩu của CB004 ở ca cuối.
- **TC_UC1.7_03, 04:** thao tác không đúng trạng thái bị chặn đúng (dữ liệu và lịch sử không đổi) nhưng thông báo là "Tài khoản đã bị khóa" / "Tài khoản đang hoạt động" thay cho "Tài khoản đã ở trạng thái này".

## Nguyễn Hải Ninh (2351170609)

### 4. Tạo mới đơn vị tổ chức nhân sự (UC 1.8)

#### 4.1. Đặc tả chức năng

**a) Mục đích và phạm vi**

- *Mục đích:* bổ sung một đơn vị mới vào cây cơ cấu tổ chức (Trường → Khoa/Phòng/Ban → Bộ môn/Phòng thí nghiệm) khi có quyết định thành lập. Đơn vị mới là nơi gắn nhân sự, hợp đồng và chức vụ ở các phân hệ khác.
- *Người dùng:* Quản trị viên, Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần tạo **một** đơn vị, trực thuộc đơn vị cha được chọn trên cây tổ chức. Đơn vị mới luôn được lưu với trạng thái "Đang hoạt động".
- *Cách dùng:* chọn đơn vị cha trên cây → nhấn "Thêm mới đơn vị" → nhập biểu mẫu → nhấn "Lưu" → xác nhận (hoặc nhấn "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Đơn vị cha | Chọn trên cây tổ chức | Có | Một đơn vị đã có trên cây | – | Trạng thái "Đang hoạt động" (không "Giải thể", không "Sáp nhập"); không phải đơn vị nút | Đơn vị cha giải thể / sáp nhập: "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập."; đơn vị nút: "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." (nút "Thêm mới đơn vị" bị vô hiệu hóa) |
| X2 | Tên đơn vị | Chuỗi ký tự | Có | Chỉ gồm chữ cái (kể cả chữ tiếng Việt có dấu), chữ số và khoảng trắng *(giả định)*; khoảng trắng đầu/cuối bị bỏ | `1 ≤ độ dài ≤ 255` ký tự (sau khi bỏ khoảng trắng đầu/cuối) | – | Trống: "Tên đơn vị không được để trống"; ký tự khác: "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng" *(giả định)*; quá dài: "Tên đơn vị không được vượt quá 255 ký tự" |
| X3 | Mã đơn vị | Chuỗi ký tự | Có | Chỉ gồm chữ in hoa không dấu `A–Z`, chữ số `0–9` và dấu gạch ngang `-` *(giả định)* | `1 ≤ độ dài ≤ 50` ký tự | Duy nhất: chưa có đơn vị nào (kể cả đơn vị đã giải thể / sáp nhập) dùng mã này | Trống: "Mã đơn vị không được để trống"; ký tự khác: "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -" *(giả định)*; quá dài: "Mã đơn vị không được vượt quá 50 ký tự"; trùng: "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." |
| X4 | Loại đơn vị | Danh sách chọn | Có | Một trong 7 giá trị: Hội đồng, Ban, Khoa, Phòng, Bộ môn, Phòng thí nghiệm, Trung tâm | – | – | "Vui lòng chọn loại đơn vị" |
| X5 | Ngày thành lập | Ngày `dd/mm/yyyy` | Không | Ngày có thật trên lịch, đúng định dạng `dd/mm/yyyy` | `Ngày thành lập ≤ hôm nay` *(giả định)* | – | Sai định dạng / ngày không có thật: "Ngày thành lập không hợp lệ" *(giả định)*; sau hôm nay: "Ngày thành lập không được sau ngày hiện tại" *(giả định)* |
| X6 | Email | Chuỗi ký tự | Không | Đúng dạng `tên@tên-miền` (có đúng một `@`, sau `@` có ít nhất một dấu `.`) | – | – | "Email không hợp lệ" |
| X7 | Số điện thoại | Chuỗi ký tự | Không | Chỉ gồm chữ số `0–9` | – | – | "Số điện thoại chỉ được nhập số" |
| X8 | Đơn vị nút | Hộp chọn | Không | Có / Không (mặc định Không) | – | Nếu chọn Có thì về sau không thêm được đơn vị con dưới đơn vị này | – |
| – | Địa chỉ, Địa chỉ văn phòng, Website | Chuỗi ký tự | Không | Tự do, không ràng buộc | – | – | – |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 → toàn bộ biểu mẫu | Đơn vị cha được kiểm tra **ngay khi nhấn "Thêm mới đơn vị"**; đơn vị cha không hợp lệ thì biểu mẫu không mở, các trường còn lại không được kiểm tra. |
| RB2 | X2 → X7 | Khi nhấn "Lưu", hệ thống kiểm tra lần lượt X2, X3 (loại ký tự, độ dài), X4, X5, X6, X7 và báo lỗi ở **trường sai đầu tiên** *(giả định)*; dữ liệu đã nhập được giữ lại. |
| RB3 | X3 ↔ CSDL | Chỉ khi mọi trường hợp lệ, hệ thống mới tra CSDL để kiểm tra mã trùng. |
| RB4 | Xác nhận | Khi dữ liệu hợp lệ, hệ thống hỏi xác nhận; chọn "Hủy" thì quay về cây tổ chức, không lưu. |
| RB5 | Trạng thái | Đơn vị mới luôn có trạng thái "Đang hoạt động", người dùng không nhập. |
| RB6 | Xử lý phía máy chủ (hàm `createOrgUnit`) | Máy chủ kiểm tra lại theo cùng thứ tự RB1 → RB3: (1) nếu có đơn vị cha thì đơn vị cha phải tồn tại và "Đang hoạt động", nếu không báo "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" (thông báo của máy chủ; giao diện hiển thị thông báo X1 "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập."); (2) mã đã có trong CSDL → "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; thành công trả về bản ghi đơn vị mới. Máy chủ **không** kiểm tra đơn vị nút (X1-N3) và các ràng buộc X2–X7 – các ràng buộc này do biểu mẫu kiểm tra trước khi gửi. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Mọi trường hợp lệ, mã chưa tồn tại, người dùng xác nhận | "Thêm mới đơn vị thành công"; đơn vị mới hiện trên cây, dưới đơn vị cha | Thêm 1 bản ghi đơn vị (trạng thái "Đang hoạt động", lưu đủ độ dài Tên, Mã đã nhập); thêm 1 dòng lịch sử thay đổi |
| Đơn vị cha đã giải thể / sáp nhập | Thông báo về đơn vị cha giải thể / sáp nhập (X1); không mở biểu mẫu | Không thay đổi |
| Đơn vị cha là đơn vị nút | Nút "Thêm mới đơn vị" bị vô hiệu hóa, thông báo về đơn vị nút (X1) | Không thay đổi |
| Một trường X2–X7 sai | Thông báo lỗi của trường sai đầu tiên (bảng b), đánh dấu trường đó | Không thay đổi |
| Mã đã tồn tại | "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Không thay đổi |
| Dữ liệu hợp lệ nhưng người dùng nhấn "Hủy" ở hộp xác nhận | Quay lại cây cơ cấu tổ chức | Không thay đổi |

#### 4.2. Kiểm thử hộp đen

*Cách làm:* xét lần lượt từng biến X1–X8 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (loại ký tự, đã có / chưa có trong CSDL…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài / khoảng giá trị; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**. Ngày thực hiện kiểm thử (hôm nay) là `25/10/2026`.

**a) Xét biến X1 – Đơn vị cha**

*Ràng buộc:* đơn vị đã có trên cây; "Đang hoạt động"; không phải đơn vị nút.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | Đơn vị đang hoạt động, không phải đơn vị nút | Có | `Trường Đại học Thủy Lợi` | Mở biểu mẫu |
| X1-N1 | Đơn vị đã giải thể | Không | `Trung tâm Tin học` | Thông báo đơn vị cha giải thể / sáp nhập |
| X1-N2 | Đơn vị đã sáp nhập | Không | `Phòng Quản trị` | Thông báo đơn vị cha giải thể / sáp nhập |
| X1-N3 | Đơn vị nút | Không | `Phòng thí nghiệm Phần mềm` | Nút "Thêm mới đơn vị" bị vô hiệu hóa, thông báo đơn vị nút |

*Giá trị biên:* không có – đơn vị cha là tập không có thứ tự.

*Kết luận biến X1:* **4 vùng** (1 hợp lệ, 3 không hợp lệ), mỗi vùng 1 giá trị → **4 giá trị kiểm thử**.

**b) Xét biến X2 – Tên đơn vị**

*Ràng buộc:* bắt buộc; chỉ chữ cái, chữ số, khoảng trắng; `1 ≤ độ dài ≤ 255`.

*Phân vùng tương đương* (theo nội dung):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X2-V1 | Chỉ chữ cái, chữ số, khoảng trắng (có ít nhất một chữ cái hoặc chữ số) | Có | `Khoa Kinh tế` |
| X2-N1 | Có ký tự đặc biệt (`@ # $ % & * / …`) | Không | `Khoa Kinh tế @HN` |
| X2-N2 | Không có dữ liệu: để trống hoặc chỉ gồm khoảng trắng | Không | *(trống)* |

*Giá trị biên* của độ dài (khoảng đóng `1..255`, bước 1 ký tự), chỉ có nghĩa với dữ liệu thuộc X2-V1:

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 0 (trùng X2-N2) | 1 | 2 | 128 | 254 | 255 | 256 |

*Bảng quyết định của biến X2* (kết hợp vùng và biên):

- **C1:** Tên có dữ liệu (không thuộc X2-N2). **C2:** Tên chỉ gồm chữ cái, chữ số, khoảng trắng (X2-V1). **C3:** Độ dài ≤ 255.
- **A1:** Báo "Tên đơn vị không được để trống". **A2:** Báo "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng". **A3:** Báo "Tên đơn vị không được vượt quá 255 ký tự". **A4:** Tên hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X2-N2 (trống) | X2-N1 | max+ = 256 | min = 1, min+ = 2, nom = 128, max- = 254, max = 255 |
| Số giá trị | 1 | 1 | 1 | 5 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → 8 = 2³.

*Kết luận biến X2:* **3 vùng** (1 hợp lệ X2-V1; 2 không hợp lệ X2-N1, X2-N2); kết hợp với biên, bảng quyết định có 4 luật → **8 giá trị kiểm thử** (3 không hợp lệ ở R1–R3, 5 hợp lệ ở R4).

**c) Xét biến X3 – Mã đơn vị**

*Ràng buộc:* bắt buộc; chỉ chữ in hoa không dấu, chữ số, dấu `-`; `1 ≤ độ dài ≤ 50`; chưa tồn tại trong CSDL.

*Phân vùng tương đương:* gộp ràng buộc về loại ký tự với ràng buộc "chưa có trong CSDL" để các vùng rời nhau – mỗi mã thuộc đúng một vùng.

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X3-V1 | Chỉ chữ in hoa `A–Z`, chữ số, dấu `-` và **chưa có** trong CSDL | Có | `KT` |
| X3-N1 | Có chữ thường, chữ có dấu, khoảng trắng hoặc ký tự đặc biệt khác | Không | `kt 01` |
| X3-N2 | Để trống | Không | *(trống)* |
| X3-N3 | Chỉ chữ in hoa, chữ số, dấu `-` nhưng **đã có** trong CSDL | Không | `CNTT` (mã của Khoa CNTT) |

*Chốt:* biến X3 có **4 vùng** (1 hợp lệ X3-V1; 3 không hợp lệ X3-N1, X3-N2, X3-N3).

*Giá trị biên* của độ dài (khoảng đóng `1..50`): `min-` = 0 (trùng X3-N2), `min` = 1, `min+` = 2, `nom` = `(1 + 50) / 2` làm tròn xuống = 25, `max-` = 49, `max` = 50, `max+` = 51.

*Bảng quyết định của biến X3:*

- **C1:** Mã có dữ liệu. **C2:** Mã chỉ gồm chữ in hoa, chữ số, dấu `-`. **C3:** Độ dài ≤ 50. **C4:** Mã chưa có trong CSDL.
- **A1:** "Mã đơn vị không được để trống". **A2:** "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -". **A3:** "Mã đơn vị không được vượt quá 50 ký tự". **A4:** "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.". **A5:** Mã hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 |
| Giá trị kiểm thử lấy từ | X3-N2 | X3-N1 | max+ = 51 | X3-N3 | min = 1, min+ = 2, nom = 25, max- = 49, max = 50 (đều thuộc X3-V1) |
| Số giá trị | 1 | 1 | 1 | 1 | 5 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X3:* **4 vùng** (1 hợp lệ, 3 không hợp lệ); kết hợp với biên, bảng quyết định có 5 luật → **9 giá trị kiểm thử** (4 không hợp lệ, 5 hợp lệ).

**d) Xét biến X4 – Loại đơn vị**

*Ràng buộc:* bắt buộc chọn một trong 7 loại. *Phân vùng:* X4-V1 đã chọn một loại (đại diện `Khoa`; ca TC_UC1.8_28 dùng `Phòng thí nghiệm` để phủ thêm giá trị); X4-N1 chưa chọn. *Giá trị biên:* không có (danh sách không có thứ tự).

*Kết luận biến X4:* **2 vùng** (1 hợp lệ, 1 không hợp lệ) → **2 giá trị kiểm thử**.

**e) Xét biến X5 – Ngày thành lập**

*Ràng buộc:* không bắt buộc; nếu nhập thì đúng định dạng, là ngày có thật và `≤ hôm nay`.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X5-V1 | Để trống (trường không bắt buộc) | Có | *(trống)* |
| X5-V2 | Ngày có thật, đúng định dạng `dd/mm/yyyy` | Có | `01/09/2000` |
| X5-N1 | Sai định dạng hoặc ngày không có thật | Không | `31/02/2020` |

*Giá trị biên* (cận đóng một phía `≤ hôm nay`, bước 1 ngày; phía dưới không có cận nên không có `min-`, `min`, `min+`): `nom` = `01/09/2000`, `max-` = `24/10/2026`, `max` = `25/10/2026`, `max+` = `26/10/2026`.

*Bảng quyết định của biến X5:*

- **C1:** Có nhập ngày. **C2:** Đúng định dạng, ngày có thật. **C3:** Ngày ≤ hôm nay.
- **A1:** Ngày hợp lệ (bỏ trống). **A2:** "Ngày thành lập không hợp lệ". **A3:** "Ngày thành lập không được sau ngày hiện tại". **A4:** Ngày hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X5-V1 | X5-N1 | max+ = `26/10/2026` | nom = `01/09/2000`, max- = `24/10/2026`, max = `25/10/2026` |
| Số giá trị | 1 | 1 | 1 | 3 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X5:* **3 vùng** (2 hợp lệ X5-V1, X5-V2; 1 không hợp lệ X5-N1); kết hợp với biên, bảng quyết định có 4 luật → **6 giá trị kiểm thử** (2 không hợp lệ, 4 hợp lệ).

**f) Xét biến X6 – Email**

*Ràng buộc:* không bắt buộc; nếu nhập thì đúng dạng `tên@tên-miền`. *Phân vùng:* X6-V1 để trống; X6-V2 đúng định dạng (`kt@tlu.edu.vn`); X6-N1 sai định dạng – thiếu `@` (`luat.tlu.edu.vn`). *Giá trị biên:* không có (không có ràng buộc độ dài).

*Kết luận biến X6:* **3 vùng** (2 hợp lệ, 1 không hợp lệ) → **3 giá trị kiểm thử**.

**g) Xét biến X7 – Số điện thoại**

*Ràng buộc:* không bắt buộc; chỉ gồm chữ số. *Phân vùng:* X7-V1 để trống; X7-V2 chỉ chữ số (`0243852201`); X7-N1 có ký tự không phải chữ số (`0243-852202`). *Giá trị biên:* không có.

*Kết luận biến X7:* **3 vùng** (2 hợp lệ, 1 không hợp lệ) → **3 giá trị kiểm thử**.

**h) Xét biến X8 – Đơn vị nút**

*Ràng buộc:* Có / Không. *Phân vùng:* X8-V1 Không (mặc định); X8-V2 Có. Cả hai đều hợp lệ; kết quả khác nhau ở thuộc tính "đơn vị nút" của đơn vị được lưu. *Giá trị biên:* không có (kiểu Boolean).

*Kết luận biến X8:* **2 vùng** (2 hợp lệ, 0 không hợp lệ) → **2 giá trị kiểm thử**.

**i) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của bảng quyết định từng biến ở mục a–h); thứ tự điều kiện là thứ tự kiểm tra ở RB1–RB4.

- **C1:** Đơn vị cha không giải thể / sáp nhập (X1). **C2:** Đơn vị cha không phải đơn vị nút (X1). **C3:** Tên hợp lệ (X2-R4). **C4:** Mã đúng loại ký tự và độ dài (X3-R1…R3 không xảy ra). **C5:** Đã chọn loại (X4). **C6:** Ngày thành lập hợp lệ (X5-R1 hoặc R4). **C7:** Email hợp lệ (X6). **C8:** Số điện thoại hợp lệ (X7). **C9:** Mã chưa có trong CSDL (X3-C4). **C10:** Người dùng xác nhận lưu.
- **A1:** Thông báo đơn vị cha giải thể / sáp nhập, không mở biểu mẫu. **A2:** Vô hiệu hóa "Thêm mới đơn vị", thông báo đơn vị nút. **A3:** Báo lỗi Tên (A1–A3 của X2). **A4:** Báo lỗi Mã (A1–A3 của X3). **A5:** "Vui lòng chọn loại đơn vị". **A6:** Báo lỗi Ngày thành lập. **A7:** "Email không hợp lệ". **A8:** "Số điện thoại chỉ được nhập số". **A9:** "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.". **A10:** Quay lại cây tổ chức, không lưu. **A11:** Thêm đơn vị thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 | R11 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T | T | T | T | T | T |
| C2 | – | F | T | T | T | T | T | T | T | T | T |
| C3 | – | – | F | T | T | T | T | T | T | T | T |
| C4 | – | – | – | F | T | T | T | T | T | T | T |
| C5 | – | – | – | – | F | T | T | T | T | T | T |
| C6 | – | – | – | – | – | F | T | T | T | T | T |
| C7 | – | – | – | – | – | – | F | T | T | T | T |
| C8 | – | – | – | – | – | – | – | F | T | T | T |
| C9 | – | – | – | – | – | – | – | – | F | T | T |
| C10 | – | – | – | – | – | – | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 | A7 | A8 | A9 | A10 | A11 |
| Giá trị kiểm thử (từ mục a–h) | X1-N1, X1-N2 | X1-N3 | X2-R1, R2, R3 | X3-R1, R2, R3 | X4-N1 | X5-R2, R3 | X6-N1 | X7-N1 | X3-R4 | dữ liệu hợp lệ | các giá trị hợp lệ của X1–X8 |
| Số ca kiểm thử | 2 | 1 | 3 | 3 | 1 | 2 | 1 | 1 | 1 | 1 | 12 |

*Kiểm tra đầy đủ:* 512 + 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 1024 = 2¹⁰.

*Số ca của luật R11 (thành công):* theo quy tắc giá trị biên, mỗi lần chỉ cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: X1-V1, X2 nom (128 ký tự), X3 nom (25 ký tự), X4 `Khoa`, X5 nom, X6-V2, X7-V2, X8 Không.
- X2 chạy qua min, min+, max-, max: **4** ca. X3 chạy qua min, min+, max-, max: **4** ca. X5 chạy qua max-, max: **2** ca.
- 1 ca chỉ nhập trường bắt buộc: X5-V1, X6-V1, X7-V1 (để trống) và X8-V2 (tích "Đơn vị nút").
- R11 = 1 + 4 + 4 + 2 + 1 = **12** ca; mọi giá trị hợp lệ của X1–X8 đều xuất hiện ít nhất một lần.

*Kết luận:* bảng quyết định có 11 luật, suy ra **2 + 1 + 3 + 3 + 1 + 2 + 1 + 1 + 1 + 1 + 12 = 28 ca kiểm thử** (16 ca không hợp lệ / hủy, 12 ca thành công).

**j) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* "dữ liệu chuẩn" = Đơn vị cha `Trường Đại học Thủy Lợi`, Tên `Khoa Kinh tế`, Mã `KT`, Loại `Khoa`, Ngày thành lập `01/09/2000`, Email `kt@tlu.edu.vn`, SĐT `0243852201`, Đơn vị nút: Không. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với dữ liệu chuẩn. CSDL có sẵn: Khoa CNTT (mã `CNTT`), Trung tâm Tin học (Giải thể), Phòng Quản trị (Sáp nhập), Phòng thí nghiệm Phần mềm (đơn vị nút). Ký hiệu `B×n` là chuỗi gồm n chữ `B`, `M×n` là chuỗi gồm n chữ `M`.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.8_01** | Đơn vị cha đã giải thể | R1 – X1-N1 | 1. Vào "Cơ cấu tổ chức", chọn đơn vị cha.<br>2. Nhấn "Thêm mới đơn vị". | Đơn vị cha: `Trung tâm Tin học` (Giải thể) | Báo "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập."; không mở biểu mẫu. |
| **TC_UC1.8_02** | Đơn vị cha đã sáp nhập | R1 – X1-N2 | Như TC_UC1.8_01. | Đơn vị cha: `Phòng Quản trị` (Sáp nhập) | Như TC_UC1.8_01. |
| **TC_UC1.8_03** | Đơn vị cha là đơn vị nút | R2 – X1-N3 | 1. Chọn đơn vị cha trên cây.<br>2. Quan sát / nhấn "Thêm mới đơn vị". | Đơn vị cha: `Phòng thí nghiệm Phần mềm` (đơn vị nút) | Nút "Thêm mới đơn vị" bị vô hiệu hóa; báo "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." |
| **TC_UC1.8_04** | Tên để trống | R3 – X2-R1 | 1. Chọn đơn vị cha `Trường Đại học Thủy Lợi`, nhấn "Thêm mới đơn vị".<br>2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Lưu". | Tên: *(trống)* | Báo "Tên đơn vị không được để trống"; đánh dấu trường Tên; không tạo đơn vị. |
| **TC_UC1.8_05** | Tên có ký tự đặc biệt | R3 – X2-R2 | Như TC_UC1.8_04. | Tên: `Khoa Kinh tế @HN` | Báo "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng"; không tạo đơn vị. |
| **TC_UC1.8_06** | Tên dài 256 ký tự (max+) | R3 – X2-R3 | Như TC_UC1.8_04. | Tên: `B×256` | Báo "Tên đơn vị không được vượt quá 255 ký tự"; không tạo đơn vị. |
| **TC_UC1.8_07** | Mã để trống | R4 – X3-R1 | Như TC_UC1.8_04. | Mã: *(trống)* | Báo "Mã đơn vị không được để trống"; không tạo đơn vị. |
| **TC_UC1.8_08** | Mã có chữ thường, khoảng trắng | R4 – X3-R2 | Như TC_UC1.8_04. | Mã: `kt 01` | Báo "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -"; không tạo đơn vị. |
| **TC_UC1.8_09** | Mã dài 51 ký tự (max+) | R4 – X3-R3 | Như TC_UC1.8_04. | Mã: `M×51` | Báo "Mã đơn vị không được vượt quá 50 ký tự"; không tạo đơn vị. |
| **TC_UC1.8_10** | Chưa chọn loại đơn vị | R5 – X4-N1 | Như TC_UC1.8_04. | Loại: *(chưa chọn)* | Báo "Vui lòng chọn loại đơn vị"; không tạo đơn vị. |
| **TC_UC1.8_11** | Ngày thành lập không có thật | R6 – X5-R2 | Như TC_UC1.8_04. | Ngày thành lập: `31/02/2020` | Báo "Ngày thành lập không hợp lệ"; không tạo đơn vị. |
| **TC_UC1.8_12** | Ngày thành lập sau hôm nay (max+) | R6 – X5-R3 | Như TC_UC1.8_04. | Ngày thành lập: `26/10/2026` (hôm nay `25/10/2026`) | Báo "Ngày thành lập không được sau ngày hiện tại"; không tạo đơn vị. |
| **TC_UC1.8_13** | Email sai định dạng | R7 – X6-N1 | Như TC_UC1.8_04. | Email: `luat.tlu.edu.vn` | Báo "Email không hợp lệ"; không tạo đơn vị. |
| **TC_UC1.8_14** | Số điện thoại có ký tự không phải số | R8 – X7-N1 | Như TC_UC1.8_04. | SĐT: `0243-852202` | Báo "Số điện thoại chỉ được nhập số"; không tạo đơn vị. |
| **TC_UC1.8_15** | Mã đã tồn tại | R9 – X3-R4 | Như TC_UC1.8_04. | Mã: `CNTT` (Tên giữ `Khoa Kinh tế` của dữ liệu chuẩn) | Báo "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; quay lại biểu mẫu, không tạo đơn vị. |
| **TC_UC1.8_16** | Hủy ở hộp xác nhận | R10 | 1–3. Như TC_UC1.8_04 với dữ liệu chuẩn.<br>4. Chọn "Hủy" ở hộp xác nhận. | Dữ liệu chuẩn | Quay lại cây tổ chức; không có đơn vị `KT`. |
| **TC_UC1.8_17** | Tạo thành công – giá trị danh nghĩa | R11 – nom | 1–3. Như TC_UC1.8_04.<br>4. Xác nhận lưu. | Tên: `B×128`, Mã: `TT-DAO-TAO-QUOC-TE-HN-001` (25 ký tự), các trường khác như dữ liệu chuẩn | Báo "Thêm mới đơn vị thành công"; đơn vị "Đang hoạt động" hiện dưới `Trường Đại học Thủy Lợi`; Tên, Mã lưu đủ độ dài; ghi lịch sử thay đổi. |
| **TC_UC1.8_18** | Tên 1 ký tự (min) | R11 – X2 min | Như TC_UC1.8_17. | Tên: `Q`, Mã: `TT-DAO-TAO-QUOC-TE-HN-002` | Như TC_UC1.8_17. |
| **TC_UC1.8_19** | Tên 2 ký tự (min+) | R11 – X2 min+ | Như TC_UC1.8_17. | Tên: `QT`, Mã: `TT-DAO-TAO-QUOC-TE-HN-003` | Như TC_UC1.8_17. |
| **TC_UC1.8_20** | Tên 254 ký tự (max-) | R11 – X2 max- | Như TC_UC1.8_17. | Tên: `B×254`, Mã: `TT-DAO-TAO-QUOC-TE-HN-004` | Như TC_UC1.8_17. |
| **TC_UC1.8_21** | Tên 255 ký tự (max) | R11 – X2 max | Như TC_UC1.8_17. | Tên: `B×255`, Mã: `TT-DAO-TAO-QUOC-TE-HN-005` | Như TC_UC1.8_17. |
| **TC_UC1.8_22** | Mã 1 ký tự (min) | R11 – X3 min | Như TC_UC1.8_17. | Tên: `B×128`, Mã: `Q` | Như TC_UC1.8_17. |
| **TC_UC1.8_23** | Mã 2 ký tự (min+) | R11 – X3 min+ | Như TC_UC1.8_17. | Tên: `B×128`, Mã: `QT` | Như TC_UC1.8_17. |
| **TC_UC1.8_24** | Mã 49 ký tự (max-) | R11 – X3 max- | Như TC_UC1.8_17. | Tên: `B×128`, Mã: `M×49` | Như TC_UC1.8_17. |
| **TC_UC1.8_25** | Mã 50 ký tự (max) | R11 – X3 max | Như TC_UC1.8_17. | Tên: `B×128`, Mã: `M×50` | Như TC_UC1.8_17. |
| **TC_UC1.8_26** | Ngày thành lập hôm qua (max-) | R11 – X5 max- | Như TC_UC1.8_17. | Tên: `B×128`, Mã: `TT-DAO-TAO-QUOC-TE-HN-006`, Ngày thành lập: `24/10/2026` (Loại `Khoa` và các trường khác như dữ liệu chuẩn) | Như TC_UC1.8_17. |
| **TC_UC1.8_27** | Ngày thành lập hôm nay (max) | R11 – X5 max | Như TC_UC1.8_17. | Tên: `B×128`, Mã: `TT-DAO-TAO-QUOC-TE-HN-007`, Ngày thành lập: `25/10/2026` (Loại `Khoa` và các trường khác như dữ liệu chuẩn) | Như TC_UC1.8_17. |
| **TC_UC1.8_28** | Chỉ nhập trường bắt buộc, đánh dấu đơn vị nút | R11 – X5-V1, X6-V1, X7-V1, X8-V2 | 1. Chọn đơn vị cha `Khoa CNTT`, nhấn "Thêm mới đơn vị".<br>2. Nhập Tên, Mã, Loại; để trống các trường khác; tích "Đơn vị nút".<br>3. Lưu, xác nhận. | Tên: `Phòng thí nghiệm Mạng`, Mã: `PTN-MANG`, Loại: `Phòng thí nghiệm`, Đơn vị nút: Có | Lưu thành công; đơn vị hiện dưới `Khoa CNTT`, được đánh dấu đơn vị nút (về sau nút "Thêm mới đơn vị" của đơn vị này bị vô hiệu hóa). |

#### 4.3. Kiểm thử hộp trắng

*Quy ước:* `db.xxx()` là hàm truy vấn CSDL, mỗi lời gọi là 1 câu lệnh; các câu lệnh tuần tự liền nhau được gộp thành một đỉnh; mọi `throw` / `return` nối về đỉnh `end`. Số đỉnh N tính cả `start` và `end`.

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `createOrgUnit(data)` – tạo đơn vị mới. Điểm cuối API tham chiếu: `POST /api/org-units`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function createOrgUnit(data) {
  if (data.parentId) {                                         // 1
    const parent = await db.findUnit(data.parentId);           // 2
    if (!parent || parent.status !== "active")                 // 3
      throw new Error("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động"); // 4
  }
  const existing = await db.findUnitByCode(data.unitCode);     // 5
  if (existing)                                                // 6
    throw new Error("Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."); // 7
  const unit = await db.insertUnit(data);                      // 8
  return unit;                                                 // 9
}
```

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: có parentId"| n2[2]
    n1 -->|"S: không có parentId"| n5[5]
    n2 --> n3{3}
    n3 -->|"Đ: cha không hợp lệ"| n4[4]
    n3 -->|"S: cha đang hoạt động"| n5
    n4 --> E(((end)))
    n5 --> n6{6}
    n6 -->|"Đ: trùng mã"| n7[7]
    n6 -->|"S: mã mới"| n89["8,9"]
    n7 --> E
    n89 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* câu 4 và câu 7 là hai lệnh `throw` nằm trên hai nhánh khác nhau, còn câu 8, 9 chỉ chạy khi không có lỗi, nên cần ít nhất 3 đường đi: đường thành công (WB_UC1.8_01) và một đường cho mỗi lệnh `throw` (WB_UC1.8_03, WB_UC1.8_05). Đầu vào được chọn sao cho các điểm quyết định trên đường nhận đúng giá trị Đ/S; đầu ra mong đợi là lệnh `return` / `throw` ở cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.8_01 | start → 1 → 2 → 3 → 5 → 6 → 8 → 9 → end | `parentId` = Khoa CNTT (đang hoạt động), `unitCode` = "BM-HTTT" (chưa có), `unitName` = "Bộ môn Hệ thống thông tin" | Trả về đơn vị mới thuộc Khoa CNTT | Đúng như mong đợi |
| WB_UC1.8_03 | start → 1 → 2 → 3 → 4 → end | `parentId` = "id-khong-ton-tai", `unitCode` = "BM-X" | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi |
| WB_UC1.8_05 | start → 1 → 5 → 6 → 7 → end | Không có `parentId`, `unitCode` = "CNTT" (đã có) | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Đúng như mong đợi |

**Độ bao phủ C1 = 9/9 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.8_01, WB_UC1.8_03, WB_UC1.8_05}** (3 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* WB_UC1.8_01 đi nhánh Đ ở câu 1 và nhánh S ở câu 3, 6; mỗi ca còn lại lật điểm quyết định sang nhánh còn thiếu (03 lật câu 3, 05 lật câu 1 và 6). Ba ca này đã cho cả 3 điểm quyết định nhận đủ Đ và S.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 1 | `data.parentId` | WB_UC1.8_01, WB_UC1.8_03 | WB_UC1.8_05 |
| 3 | `!parent \|\| parent.status !== "active"` | WB_UC1.8_03 | WB_UC1.8_01 |
| 6 | `existing` | WB_UC1.8_05 | WB_UC1.8_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.8_01 | start → 1 → 2 → 3 → 5 → 6 → 8 → 9 → end | `parentId` = Khoa CNTT (đang hoạt động), `unitCode` = "BM-HTTT" (chưa có) | Trả về đơn vị mới thuộc Khoa CNTT | Đúng như mong đợi |
| WB_UC1.8_03 | start → 1 → 2 → 3 → 4 → end | `parentId` = "id-khong-ton-tai", `unitCode` = "BM-X" | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi |
| WB_UC1.8_05 | start → 1 → 5 → 6 → 7 → end | Không có `parentId`, `unitCode` = "CNTT" (đã có) | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Đúng như mong đợi |

**Độ bao phủ C2 = 6/6 nhánh = 100%.**

*Kết luận C2:* bộ ca **{WB_UC1.8_01, WB_UC1.8_03, WB_UC1.8_05}** (3 ca) đạt C2 = 100%.

*Độ phức tạp V(G) và đường cơ sở* (nội dung ngoài slide, theo Pezze ch.12 "Path Testing"; tính trên đồ thị mục b, đếm cả đỉnh start, end): N = 10 đỉnh (start, 1, 2, 3, 4, 5, 6, 7, "8,9", end), E = 12 cạnh → **V(G) = 12 − 10 + 2 = 4**; kiểm tra lại: 3 điểm quyết định (1, 3, 6) + 1 = 4. Bốn đường cơ sở, mỗi đường sau có ít nhất một cạnh mới:

| Đường cơ sở | Đường đi | Cách có được | Cạnh mới | Ca |
|---|---|---|---|---|
| B1 | start → 1 → 2 → 3 → 5 → 6 → 8 → 9 → end | Đường cơ sở ban đầu (thành công) | – | WB_UC1.8_01 |
| B2 | start → 1 → 5 → 6 → 8 → 9 → end | Lật câu 1 của B1 | 1→5 | WB_UC1.8_02 |
| B3 | start → 1 → 2 → 3 → 4 → end | Lật câu 3 của B1 | 3→4, 4→end | WB_UC1.8_03 |
| B4 | start → 1 → 5 → 6 → 7 → end | Lật câu 6 của B2 | 6→7, 7→end | WB_UC1.8_05 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.8_02 | start → 1 → 5 → 6 → 8 → 9 → end | Không có `parentId`, `unitCode` = "TT-DBCL" (chưa có), `unitName` = "Trung tâm Đảm bảo chất lượng" | Trả về đơn vị cấp gốc | Đúng như mong đợi |

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 3 tách thành **3a** `!parent` và **3b** `parent.status !== "active"`; với `||`, 3a Đúng thì sang câu 4 luôn, không xét 3b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|Đ| n2[2]
    n1 -->|S| n5[5]
    n2 --> n3a{"3a: !parent"}
    n3a -->|Đ| n4[4]
    n3a -->|S| n3b{"3b: status ≠ active"}
    n3b -->|Đ| n4
    n3b -->|S| n5
    n4 --> E(((end)))
    n5 --> n6{6}
    n6 -->|Đ| n7[7]
    n6 -->|S| n89["8,9"]
    n7 --> E
    n89 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* do `||` đánh giá tắt, 3b chỉ được xét khi 3a Sai (đơn vị cha có tồn tại). WB_UC1.8_03 cho 3a = Đ nhưng không xét 3b, nên muốn 3b = Đ phải thêm WB_UC1.8_04: đơn vị cha tồn tại nhưng đã giải thể.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 1 | `data.parentId` | WB_UC1.8_01, WB_UC1.8_03, WB_UC1.8_04 | WB_UC1.8_05 |
| 3a | `!parent` | WB_UC1.8_03 | WB_UC1.8_01, WB_UC1.8_04 |
| 3b | `parent.status !== "active"` | WB_UC1.8_04 | WB_UC1.8_01 |
| 6 | `existing` | WB_UC1.8_05 | WB_UC1.8_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.8_01 | start → 1 → 2 → 3a → 3b → 5 → 6 → 8 → 9 → end | `parentId` = Khoa CNTT (đang hoạt động), `unitCode` = "BM-HTTT" (chưa có) | Trả về đơn vị mới thuộc Khoa CNTT | Đúng như mong đợi |
| WB_UC1.8_03 | start → 1 → 2 → 3a → 4 → end | `parentId` = "id-khong-ton-tai", `unitCode` = "BM-X" | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi |
| WB_UC1.8_04 | start → 1 → 2 → 3a → 3b → 4 → end | `parentId` = Trung tâm Tin học (đã giải thể), `unitCode` = "TO-HTKT" | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi |
| WB_UC1.8_05 | start → 1 → 5 → 6 → 7 → end | Không có `parentId`, `unitCode` = "CNTT" (đã có) | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Đúng như mong đợi |

**Độ bao phủ C3 = 8/8 giá trị điều kiện con = 100%** (1, 3a, 3b, 6 đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.8_01, WB_UC1.8_03, WB_UC1.8_04, WB_UC1.8_05}** (4 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của tham số `data`; đỉnh `if` không def, không c-use, biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 5, 8 (`throw`) và 10 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `data` – def tham số |
| 2 | `if (data.parentId)` (câu 1) |
| 3 | `const parent = await db.findUnit(data.parentId)` (câu 2) |
| 4 | `if (!parent \|\| parent.status !== "active")` (câu 3) |
| 5 | `throw new Error("Đơn vị cha không tồn tại …")` (câu 4) |
| 6 | `const existing = await db.findUnitByCode(data.unitCode)` (câu 5) |
| 7 | `if (existing)` (câu 6) |
| 8 | `throw new Error("Mã đơn vị đã tồn tại …")` (câu 7) |
| 9 | `const unit = await db.insertUnit(data)` (câu 8) |
| 10 | `return unit` (câu 9) |

```mermaid
flowchart TD
    n1["1: data"] --> n2{"2: Null"}
    n2 -->|"data.parentId"| n3["3: parent = findUnit(data.parentId)"]
    n2 -->|"~data.parentId"| n6["6: existing = findUnitByCode(data.unitCode)"]
    n3 --> n4{"4: Null"}
    n4 -->|"!parent OR status ≠ active"| n5(["5: throw"])
    n4 -->|"~(!parent OR status ≠ active)"| n6
    n6 --> n7{"7: Null"}
    n7 -->|"existing"| n8(["8: throw"])
    n7 -->|"~existing"| n9["9: unit = insertUnit(data)"]
    n9 --> n10(["10: return unit"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {data} | {} |
| 2 | {} | {} |
| 3 | {parent} | {data} |
| 4 | {} | {} |
| 5 | {} | {} |
| 6 | {existing} | {data} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {unit} | {data} |
| 10 | {} | {unit} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `3→4`, `6→7`, `9→10` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (2, 3) | `data.parentId` | {data} |
| (2, 6) | `~data.parentId` | {data} |
| (4, 5) | `!parent \|\| parent.status !== "active"` | {parent} |
| (4, 6) | `~(!parent \|\| parent.status !== "active")` | {parent} |
| (7, 8) | `existing` | {existing} |
| (7, 9) | `~existing` | {existing} |

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | data | 1 | c-use đỉnh 3 | 1-2-3 |
| 2 | data | 1 | c-use đỉnh 6 | 1-2-6; 1-2-3-4-6 |
| 3 | data | 1 | c-use đỉnh 9 | 1-2-6-7-9; 1-2-3-4-6-7-9 |
| 4 | data | 1 | p-use cạnh (2, 3) | 1-2-3 |
| 5 | data | 1 | p-use cạnh (2, 6) | 1-2-6 |
| 6 | parent | 3 | p-use cạnh (4, 5) | 3-4-5 |
| 7 | parent | 3 | p-use cạnh (4, 6) | 3-4-6 |
| 8 | existing | 6 | p-use cạnh (7, 8) | 6-7-8 |
| 9 | existing | 6 | p-use cạnh (7, 9) | 6-7-9 |
| 10 | unit | 9 | c-use đỉnh 10 | 9-10 |

Không biến nào bị gán lại sau khi gán lần đầu, nên mọi đường trong bảng đều là def-clear; không có bất thường dòng dữ liệu (biến nào cũng được gán trước khi dùng và được dùng sau khi gán).

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-4-6-7-9-10 (có đơn vị cha hợp lệ, mã mới)
- **P2** = 1-2-6-7-9-10 (không có đơn vị cha, mã mới)
- **P3** = 1-2-3-4-5 (đơn vị cha không hợp lệ)
- **P4** = 1-2-6-7-8 (không có đơn vị cha, mã trùng)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `data` | {P1}: P1 chứa 1-2-3 (def tại 1 → c-use tại 3) | {P1}: P1 chứa 1-2-3, 1-2-3-4-6, 1-2-3-4-6-7-9 → tới cả 3 c-use | {P1, P2}: cạnh (2, 3) chỉ có ở P1, cạnh (2, 6) chỉ có ở P2 | {P1, P2}: P1 phủ 1-2-3, 1-2-3-4-6, 1-2-3-4-6-7-9; P2 phủ 1-2-6, 1-2-6-7-9 |
| `parent` | {P1} (3-4-6) | không áp dụng – `parent` không có c-use | {P1, P3}: 3-4-6 ở P1, 3-4-5 ở P3 | {P1, P3} |
| `existing` | {P1} (6-7-9) | không áp dụng – không có c-use | {P1, P4}: 6-7-9 ở P1, 6-7-8 ở P4 | {P1, P4} |
| `unit` | {P1} (9-10) | {P1} | không áp dụng – không có p-use | {P1} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `data.parentId` ∧ `~(!parent \|\| parent.status !== "active")` ∧ `~existing` | `parentId` của đơn vị đang hoạt động (Khoa CNTT), `unitCode` chưa có (`BM-HTTT`) |
| P2 | `~data.parentId` ∧ `~existing` | Không có `parentId`, `unitCode` chưa có (`TT-DBCL`) |
| P3 | `data.parentId` ∧ `(!parent \|\| parent.status !== "active")` | `parentId` không tồn tại (`id-khong-ton-tai`) |
| P4 | `~data.parentId` ∧ `existing` | Không có `parentId`, `unitCode` đã có (`CNTT`) |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.8_01 | P1 | `parentId` = Khoa CNTT (đang hoạt động), `unitCode` = "BM-HTTT" | Trả về đơn vị mới thuộc Khoa CNTT | Đúng như mong đợi | All-defs của cả 4 biến; All-c-uses của `data`, `unit` |
| DF_UC1.8_02 | P2 | Không có `parentId`, `unitCode` = "TT-DBCL" | Trả về đơn vị cấp gốc | Đúng như mong đợi | All-p-uses của `data` (cạnh (2, 6)) |
| DF_UC1.8_03 | P3 | `parentId` = "id-khong-ton-tai" | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi | All-p-uses của `parent` (cạnh (4, 5)) |
| DF_UC1.8_04 | P4 | Không có `parentId`, `unitCode` = "CNTT" | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Đúng như mong đợi | All-p-uses của `existing` (cạnh (7, 8)) |

*Kết luận dòng dữ liệu:* bộ 4 ca **{DF_UC1.8_01 … DF_UC1.8_04}** (trùng WB_UC1.8_01, 02, 03, 05) đạt **All-du-paths** cho cả 4 biến `data`, `parent`, `existing`, `unit`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

#### 4.4. Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* `createOrgUnit()` (UC 1.8), `dissolveOrgUnit()` (UC 1.10), `mergeOrgUnit()` (UC 1.12). Lớp truy cập CSDL được thay bằng stub.

*Phần dùng chung của tệp kiểm thử:*

```ts
import { beforeEach, describe, expect, test, vi } from "vitest";
import { db } from "../src/org-units/db";
import { createOrgUnit, dissolveOrgUnit, mergeOrgUnit } from "../src/org-units/org-units.service";

vi.mock("../src/org-units/db");

const KHOA_CNTT = { id: "u-cntt", unitCode: "CNTT", status: "active" };
const TT_TIN_HOC = { id: "u-tth", unitCode: "TTTH", status: "dissolved" };
const KHOA_MT = { id: "u-mt", unitCode: "MT", status: "active" };
const BM_TIN_UD = { id: "u-tud", unitCode: "BM-TUD", status: "active" };
const KHOA_TNN = { id: "u-tnn", unitCode: "TNN", status: "active" };
const P_THIET_BI = { id: "u-ptb", unitCode: "PTB", status: "active" };
const P_HANH_CHINH = { id: "u-phc", unitCode: "PHC", status: "active" };
const KHOA_CO_KHI = { id: "u-ck", unitCode: "CK", status: "active" };
const KHOA_DDT = { id: "u-ddt", unitCode: "DDT", status: "active" };

function givenUnits(...units) {
  vi.mocked(db.findUnit).mockImplementation(async (id) => units.find((u) => u.id === id));
}

function employeesOf(n) {
  return Array.from({ length: n }, (_, i) => ({ id: `CB20260${10 + i}` }));
}

beforeEach(() => {
  vi.resetAllMocks();
});
```

- Các hằng `KHOA_CNTT`, `TT_TIN_HOC`… là dữ liệu mẫu, khớp với dữ liệu của bảng ca kiểm thử hộp đen và phần hộp trắng (`status: "dissolved"` là đơn vị đã giải thể).
- `givenUnits(...)` dựng "CSDL giả": `db.findUnit(id)` trả về đơn vị có trong danh sách, không có thì trả về `undefined`.
- `employeesOf(n)` tạo danh sách `n` nhân sự, dùng cho kiểm thử vòng lặp.

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `createOrgUnit(data)`; mã kiểm thử nằm trong khối `describe("createOrgUnit …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function createOrgUnit(data) {
  if (data.parentId) {                                         // 1
    const parent = await db.findUnit(data.parentId);           // 2
    if (!parent || parent.status !== "active")                 // 3
      throw new Error("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động"); // 4
  }
  const existing = await db.findUnitByCode(data.unitCode);     // 5
  if (existing)                                                // 6
    throw new Error("Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."); // 7
  const unit = await db.insertUnit(data);                      // 8
  return unit;                                                 // 9
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `data` (`parentId`, `unitCode`, `unitName`) và **giá trị do CSDL trả về** ở câu 2 (`db.findUnit`) và câu 5 (`db.findUnitByCode`). Kiểm thử đơn vị không dùng CSDL thật nên hai lời gọi này được thay bằng **stub**: test tự quy định stub trả về gì, nhờ đó điều khiển được hàm đi vào nhánh mong muốn. *Đầu ra của đơn vị* là giá trị `return` ở câu 9 hoặc lỗi `throw` ở câu 4, 7; ngoài ra còn kiểm tra **tác dụng phụ** – câu 8 `db.insertUnit` có được gọi hay không (có gọi nghĩa là đã ghi CSDL).

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 1 `if (data.parentId)` | Đ | `data.parentId` có giá trị | (đi tiếp câu 2) | UT_01, 03, 04, 05, 06 |
| | S | Không có `parentId` | `db.findUnit` **không** được gọi | UT_02 |
| Câu 3 `!parent` (3a) | Đ | Stub `findUnit` → `undefined` | Câu 4: lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động"; `insertUnit` không được gọi | UT_03 |
| Câu 3 `parent.status !== "active"` (3b) | Đ | Stub `findUnit` → đơn vị có `status: "dissolved"` / `"merged"` | Như câu 4 ở trên | UT_04, 05 |
| | S | Stub `findUnit` → đơn vị `status: "active"` | (đi tiếp câu 5) | UT_01, 06 |
| Câu 6 `if (existing)` | Đ | Stub `findUnitByCode` → đơn vị đã có | Câu 7: lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; `insertUnit` không được gọi | UT_06 |
| | S | Stub `findUnitByCode` → `undefined` | Câu 8, 9: `insertUnit` được gọi với đúng `data`; trả về đơn vị mới | UT_01, 02 |

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.8 (cột *Dữ liệu kiểm thử*); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.8_01–05). Mỗi ca hộp đen được chuyển thành tham số `data` và giá trị stub tương ứng: đơn vị cha → `parentId` + giá trị `findUnit` trả về; "mã đã có trong CSDL" → giá trị `findUnitByCode` trả về. Các ràng buộc về định dạng và độ dài (X2–X7) không nằm trong hàm `createOrgUnit` (được kiểm tra ở biểu mẫu) nên các ca hộp đen TC_UC1.8_04–14 không có ca đơn vị tương ứng ở đây. Nhánh "không có `parentId`" và "đơn vị cha không tồn tại" không xảy ra được từ giao diện (luôn chọn đơn vị cha có trên cây) nên không có ca hộp đen; dữ liệu của hai ca này **bổ sung từ hộp trắng** để đủ C1, C2, C3.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số `data`) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.8_01 | WB_UC1.8_01 (P1) | TC_UC1.8_28 | `parentId` = `u-cntt` (Khoa CNTT), `unitCode` = `PTN-MANG`, `unitName` = `Phòng thí nghiệm Mạng`, `unitType` = `Phòng thí nghiệm`, `isLeaf` = `true` | `findUnit` → Khoa CNTT (`active`); `findUnitByCode` → `undefined`; `insertUnit` → đơn vị mới | Trả về đơn vị có `parentId` = `u-cntt`; `insertUnit` được gọi với đúng `data` | Đạt |
| UT_UC1.8_02 | WB_UC1.8_02 (P2) | – (bổ sung từ hộp trắng) | Không có `parentId`, `unitCode` = `TT-DBCL`, `unitName` = `Trung tâm Đảm bảo chất lượng` | `findUnitByCode` → `undefined`; `insertUnit` → đơn vị mới | Trả về đơn vị có `unitCode` = `TT-DBCL`; `findUnit` không được gọi | Đạt |
| UT_UC1.8_03 | WB_UC1.8_03 (P3, 3a Đ) | – (bổ sung từ hộp trắng) | `parentId` = `id-khong-ton-tai`, `unitCode` = `KT`, `unitName` = `Khoa Kinh tế` | `findUnit` → `undefined` | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động"; `insertUnit` không được gọi | Đạt |
| UT_UC1.8_04 | WB_UC1.8_04 (P3, 3b Đ) | TC_UC1.8_01 | `parentId` = `u-tth` (Trung tâm Tin học), `unitCode` = `KT`, `unitName` = `Khoa Kinh tế` | `findUnit` → đơn vị `status: "dissolved"` | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động"; `insertUnit` không được gọi | Đạt |
| UT_UC1.8_05 | WB_UC1.8_04 (P3, 3b Đ) | TC_UC1.8_02 | `parentId` = `u-pqt-sn` (Phòng Quản trị), `unitCode` = `KT`, `unitName` = `Khoa Kinh tế` | `findUnit` → đơn vị `status: "merged"` | Như UT_UC1.8_04 | Đạt |
| UT_UC1.8_06 | WB_UC1.8_05 (6 Đ) | TC_UC1.8_15 | `parentId` = `u-tlu` (Trường Đại học Thủy Lợi), `unitCode` = `CNTT`, `unitName` = `Khoa Kinh tế` | `findUnit` → Trường (`active`); `findUnitByCode` → Khoa CNTT | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; `insertUnit` không được gọi | Đạt |

Sáu ca trên phủ đủ C1, C2, C3 = 100%: mọi câu lệnh 1–9 đều chạy; câu 1, 3 (cả 3a, 3b) và 6 đều nhận cả Đ và S (bảng trên). Đường đi của UT_UC1.8_06 là 1, 2, 3, 5, 6, 7 (có đơn vị cha, mã trùng) – khác đường 1, 5, 6, 7 của WB_UC1.8_05 nhưng cũng cho câu 6 nhận giá trị Đúng; không ca đơn vị nào đi đúng đường 1, 5, 6, 7.

**d) Mã kiểm thử**

```ts
describe("createOrgUnit – UC 1.8 Tạo mới đơn vị tổ chức", () => {
  // Đơn vị cha lấy từ dữ liệu chuẩn của bảng ca kiểm thử hộp đen UC 1.8
  const TRUONG_TLU = { id: "u-tlu", unitCode: "TLU", status: "active" };
  const P_QUAN_TRI_SN = { id: "u-pqt-sn", unitCode: "PQT-SN", status: "merged" };

  test("UT_UC1.8_01 Test_CreateOrgUnit_DonViConCuaKhoaDangHoatDong_TaoThanhCong", async () => {
    // Dữ liệu: TC_UC1.8_28
    const data = { parentId: KHOA_CNTT.id, unitCode: "PTN-MANG", unitName: "Phòng thí nghiệm Mạng", unitType: "Phòng thí nghiệm", isLeaf: true };
    givenUnits(KHOA_CNTT);
    vi.mocked(db.findUnitByCode).mockResolvedValue(undefined);
    vi.mocked(db.insertUnit).mockResolvedValue({ id: "u-ptn-mang", ...data, status: "active" });

    const unit = await createOrgUnit(data);

    expect(unit.parentId, "đơn vị mới phải thuộc Khoa CNTT").toBe(KHOA_CNTT.id);
    expect(db.insertUnit).toHaveBeenCalledWith(data);
  });

  test("UT_UC1.8_02 Test_CreateOrgUnit_KhongCoDonViCha_TaoDonViGoc", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.8_02): giao diện luôn gửi đơn vị cha
    const data = { unitCode: "TT-DBCL", unitName: "Trung tâm Đảm bảo chất lượng" };
    vi.mocked(db.findUnitByCode).mockResolvedValue(undefined);
    vi.mocked(db.insertUnit).mockResolvedValue({ id: "u-dbcl", ...data, status: "active" });

    const unit = await createOrgUnit(data);

    expect(unit.unitCode).toBe("TT-DBCL");
    expect(db.findUnit, "không có parentId thì không tra cứu đơn vị cha").not.toHaveBeenCalled();
  });

  test("UT_UC1.8_03 Test_CreateOrgUnit_DonViChaKhongTonTai_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.8_03)
    givenUnits();

    await expect(createOrgUnit({ parentId: "id-khong-ton-tai", unitCode: "KT", unitName: "Khoa Kinh tế" }))
      .rejects.toThrow("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động");
    expect(db.insertUnit).not.toHaveBeenCalled();
  });

  test("UT_UC1.8_04 Test_CreateOrgUnit_DonViChaDaGiaiThe_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.8_01
    givenUnits(TT_TIN_HOC);

    await expect(createOrgUnit({ parentId: TT_TIN_HOC.id, unitCode: "KT", unitName: "Khoa Kinh tế" }))
      .rejects.toThrow("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động");
    expect(db.insertUnit).not.toHaveBeenCalled();
  });

  test("UT_UC1.8_05 Test_CreateOrgUnit_DonViChaDaSapNhap_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.8_02
    givenUnits(P_QUAN_TRI_SN);

    await expect(createOrgUnit({ parentId: P_QUAN_TRI_SN.id, unitCode: "KT", unitName: "Khoa Kinh tế" }))
      .rejects.toThrow("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động");
    expect(db.insertUnit).not.toHaveBeenCalled();
  });

  test("UT_UC1.8_06 Test_CreateOrgUnit_TrungMaDonVi_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.8_15
    givenUnits(TRUONG_TLU);
    vi.mocked(db.findUnitByCode).mockResolvedValue(KHOA_CNTT);

    await expect(createOrgUnit({ parentId: TRUONG_TLU.id, unitCode: "CNTT", unitName: "Khoa Kinh tế" }))
      .rejects.toThrow("Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.");
    expect(db.insertUnit).not.toHaveBeenCalled();
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Đầu vào* và *Giá trị stub*: khai báo `data`; `givenUnits(...)` quy định `db.findUnit` trả về đơn vị nào; `vi.mocked(db.findUnitByCode).mockResolvedValue(...)` quy định mã đã tồn tại hay chưa; `vi.mocked(db.insertUnit).mockResolvedValue(...)` giả lập bản ghi vừa lưu.
- **Act** (thực hiện) ← tên đơn vị: gọi `await createOrgUnit(data)`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: giá trị trả về kiểm tra bằng `expect(...).toBe(...)`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc có / không ghi CSDL kiểm tra bằng `toHaveBeenCalledWith(data)` / `not.toHaveBeenCalled()`.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.8_01 | `data` lấy từ TC_UC1.8_28, có `parentId: KHOA_CNTT.id`; `givenUnits(KHOA_CNTT)` → câu 3 Sai; `findUnitByCode` → `undefined` → câu 6 Sai | `createOrgUnit(data)` | `unit.parentId` là `KHOA_CNTT.id`; `insertUnit` được gọi với `data` (câu 8 đã chạy) |
| UT_UC1.8_02 | `data` không có `parentId` → câu 1 Sai; `findUnitByCode` → `undefined` | `createOrgUnit(data)` | `unit.unitCode` là `TT-DBCL`; `findUnit` không được gọi (chứng minh đã bỏ qua câu 2) |
| UT_UC1.8_03 | `givenUnits()` rỗng → `findUnit` trả `undefined` → 3a Đúng | `createOrgUnit({ parentId: "id-khong-ton-tai", … })` | `rejects.toThrow` đúng thông báo câu 4; `insertUnit` không được gọi |
| UT_UC1.8_04 | Dữ liệu TC_UC1.8_01: `givenUnits(TT_TIN_HOC)` (`dissolved`) → 3a Sai, 3b Đúng | `createOrgUnit({ parentId: TT_TIN_HOC.id, … })` | Như UT_UC1.8_03 |
| UT_UC1.8_05 | Dữ liệu TC_UC1.8_02: `givenUnits(P_QUAN_TRI_SN)` (`merged`) → 3a Sai, 3b Đúng | `createOrgUnit({ parentId: P_QUAN_TRI_SN.id, … })` | Như UT_UC1.8_03 |
| UT_UC1.8_06 | Dữ liệu TC_UC1.8_15: `givenUnits(TRUONG_TLU)` → câu 3 Sai; `findUnitByCode` → `KHOA_CNTT` → câu 6 Đúng | `createOrgUnit({ parentId: TRUONG_TLU.id, unitCode: "CNTT", … })` | `rejects.toThrow` đúng thông báo câu 7; `insertUnit` không được gọi |

#### 4.5. Kiểm thử tự động

**Kiểm thử bằng Playwright:** 28 ca kiểm thử hộp đen, mỗi ca một `test(...)` mang đúng mã ca. Kết quả chạy thực tế: **10 đạt / 18 không đạt**.

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.8_01 | Đơn vị cha đã giải thể | Đơn vị cha: `Trung tâm Tin học` (Giải thể) | Báo "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập."; không mở biểu mẫu. | `TC_UC1.8_01` (mục b) |
| TC_UC1.8_02 | Đơn vị cha đã sáp nhập | Đơn vị cha: `Phòng Quản trị` (Sáp nhập) | Như TC_UC1.8_01. | `TC_UC1.8_02` (mục b) |
| TC_UC1.8_03 | Đơn vị cha là đơn vị nút | Đơn vị cha: `Phòng thí nghiệm Phần mềm` (đơn vị nút) | Nút "Thêm mới đơn vị" bị vô hiệu hóa; báo "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." | `TC_UC1.8_03` (mục b) |
| TC_UC1.8_04 | Tên để trống | Tên: *(trống)* | Báo "Tên đơn vị không được để trống"; đánh dấu trường Tên; không tạo đơn vị. | `TC_UC1.8_04` (mục b) |
| TC_UC1.8_05 | Tên có ký tự đặc biệt | Tên: `Khoa Kinh tế @HN` | Báo "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng"; không tạo đơn vị. | `TC_UC1.8_05` (mục b) |
| TC_UC1.8_06 | Tên dài 256 ký tự (max+) | Tên: `B×256` | Báo "Tên đơn vị không được vượt quá 255 ký tự"; không tạo đơn vị. | `TC_UC1.8_06` (mục b) |
| TC_UC1.8_07 | Mã để trống | Mã: *(trống)* | Báo "Mã đơn vị không được để trống"; không tạo đơn vị. | `TC_UC1.8_07` (mục b) |
| TC_UC1.8_08 | Mã có chữ thường, khoảng trắng | Mã: `kt 01` | Báo "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -"; không tạo đơn vị. | `TC_UC1.8_08` (mục b) |
| TC_UC1.8_09 | Mã dài 51 ký tự (max+) | Mã: `M×51` | Báo "Mã đơn vị không được vượt quá 50 ký tự"; không tạo đơn vị. | `TC_UC1.8_09` (mục b) |
| TC_UC1.8_10 | Chưa chọn loại đơn vị | Loại: *(chưa chọn)* | Báo "Vui lòng chọn loại đơn vị"; không tạo đơn vị. | `TC_UC1.8_10` (mục b) |
| TC_UC1.8_11 | Ngày thành lập không có thật | Ngày thành lập: `31/02/2020` | Báo "Ngày thành lập không hợp lệ"; không tạo đơn vị. | `TC_UC1.8_11` (mục b) |
| TC_UC1.8_12 | Ngày thành lập sau hôm nay (max+) | Ngày thành lập: `26/10/2026` (hôm nay `25/10/2026`) | Báo "Ngày thành lập không được sau ngày hiện tại"; không tạo đơn vị. | `TC_UC1.8_12` (mục b) |
| TC_UC1.8_13 | Email sai định dạng | Email: `luat.tlu.edu.vn` | Báo "Email không hợp lệ"; không tạo đơn vị. | `TC_UC1.8_13` (mục b) |
| TC_UC1.8_14 | Số điện thoại có ký tự không phải số | SĐT: `0243-852202` | Báo "Số điện thoại chỉ được nhập số"; không tạo đơn vị. | `TC_UC1.8_14` (mục b) |
| TC_UC1.8_15 | Mã đã tồn tại | Mã: `CNTT` (Tên giữ `Khoa Kinh tế` của dữ liệu chuẩn) | Báo "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; quay lại biểu mẫu, không tạo đơn vị. | `TC_UC1.8_15` (mục b) |
| TC_UC1.8_16 | Hủy ở hộp xác nhận | Dữ liệu chuẩn | Quay lại cây tổ chức; không có đơn vị `KT`. | `TC_UC1.8_16` (mục b) |
| TC_UC1.8_17 | Tạo thành công – giá trị danh nghĩa | Tên: `B×128`, Mã: `TT-DAO-TAO-QUOC-TE-HN-001` (25 ký tự), các trường khác như dữ liệu chuẩn | Báo "Thêm mới đơn vị thành công"; đơn vị "Đang hoạt động" hiện dưới `Trường Đại học Thủy Lợi`; Tên, Mã lưu đủ độ dài; ghi lịch sử thay đổi. | `TC_UC1.8_17` (mục b) |
| TC_UC1.8_18 | Tên 1 ký tự (min) | Tên: `Q`, Mã: `TT-DAO-TAO-QUOC-TE-HN-002` | Như TC_UC1.8_17. | `TC_UC1.8_18` (mục b) |
| TC_UC1.8_19 | Tên 2 ký tự (min+) | Tên: `QT`, Mã: `TT-DAO-TAO-QUOC-TE-HN-003` | Như TC_UC1.8_17. | `TC_UC1.8_19` (mục b) |
| TC_UC1.8_20 | Tên 254 ký tự (max-) | Tên: `B×254`, Mã: `TT-DAO-TAO-QUOC-TE-HN-004` | Như TC_UC1.8_17. | `TC_UC1.8_20` (mục b) |
| TC_UC1.8_21 | Tên 255 ký tự (max) | Tên: `B×255`, Mã: `TT-DAO-TAO-QUOC-TE-HN-005` | Như TC_UC1.8_17. | `TC_UC1.8_21` (mục b) |
| TC_UC1.8_22 | Mã 1 ký tự (min) | Tên: `B×128`, Mã: `Q` | Như TC_UC1.8_17. | `TC_UC1.8_22` (mục b) |
| TC_UC1.8_23 | Mã 2 ký tự (min+) | Tên: `B×128`, Mã: `QT` | Như TC_UC1.8_17. | `TC_UC1.8_23` (mục b) |
| TC_UC1.8_24 | Mã 49 ký tự (max-) | Tên: `B×128`, Mã: `M×49` | Như TC_UC1.8_17. | `TC_UC1.8_24` (mục b) |
| TC_UC1.8_25 | Mã 50 ký tự (max) | Tên: `B×128`, Mã: `M×50` | Như TC_UC1.8_17. | `TC_UC1.8_25` (mục b) |
| TC_UC1.8_26 | Ngày thành lập hôm qua (max-) | Tên: `B×128`, Mã: `TT-DAO-TAO-QUOC-TE-HN-006`, Ngày thành lập: `24/10/2026` (Loại `Khoa` và các trường khác như dữ liệu chuẩn) | Như TC_UC1.8_17. | `TC_UC1.8_26` (mục b) |
| TC_UC1.8_27 | Ngày thành lập hôm nay (max) | Tên: `B×128`, Mã: `TT-DAO-TAO-QUOC-TE-HN-007`, Ngày thành lập: `25/10/2026` (Loại `Khoa` và các trường khác như dữ liệu chuẩn) | Như TC_UC1.8_17. | `TC_UC1.8_27` (mục b) |
| TC_UC1.8_28 | Chỉ nhập trường bắt buộc, đánh dấu đơn vị nút | Tên: `Phòng thí nghiệm Mạng`, Mã: `PTN-MANG`, Loại: `Phòng thí nghiệm`, Đơn vị nút: Có | Lưu thành công; đơn vị hiện dưới `Khoa CNTT`, được đánh dấu đơn vị nút (về sau nút "Thêm mới đơn vị" của đơn vị này bị vô hiệu hóa). | `TC_UC1.8_28` (mục b) |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.8: TẠO MỚI ĐƠN VỊ TỔ CHỨC NHÂN SỰ (Nguyễn Hải Ninh)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.8_01 … TC_UC1.8_28.
import type { Page } from "@playwright/test";
import { sql } from "./support/db";
import { invalidField, expect, expectMessage, expectMessageSoft, isoDate, loginOk, pressButton, test, typeDate } from "./support/fixtures";
import { deleteOrgUnits, orgUnitRow } from "./support/test-data";

const B = (n: number) => "B".repeat(n);
const M = (n: number) => "M".repeat(n);

/** Ngày dạng dd/mm/yyyy, lệch `offset` ngày so với hôm nay (ngày chạy kiểm thử). */
function day(offset: number) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
}

type Data = {
  parent: string;
  name: string;
  code: string;
  type: string | null;
  founded: string;
  email: string;
  phone: string;
  leaf: boolean;
};
/** Dữ liệu chuẩn của bảng ca kiểm thử. */
const STD: Data = {
  parent: "Trường Đại học Thủy Lợi",
  name: "Khoa Kinh tế",
  code: "KT",
  type: "Khoa",
  founded: "01/09/2000",
  email: "kt@tlu.edu.vn",
  phone: "0243852201",
  leaf: false,
};

const MSG = {
  inactiveParent: "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập.",
  leafParent: "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con.",
  nameEmpty: "Tên đơn vị không được để trống",
  nameChars: "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng",
  nameLong: "Tên đơn vị không được vượt quá 255 ký tự",
  codeEmpty: "Mã đơn vị không được để trống",
  codeChars: "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -",
  codeLong: "Mã đơn vị không được vượt quá 50 ký tự",
  typeEmpty: "Vui lòng chọn loại đơn vị",
  dateInvalid: "Ngày thành lập không hợp lệ",
  dateFuture: "Ngày thành lập không được sau ngày hiện tại",
  email: "Email không hợp lệ",
  phone: "Số điện thoại chỉ được nhập số",
  codeExists: "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.",
  success: "Thêm mới đơn vị thành công",
};

/** Mọi mã đơn vị mà các ca có thể tạo ra – xóa trước mỗi ca để CSDL trở về trạng thái có sẵn. */
const CREATED = [
  "KT", "kt 01", M(51), "TT-DAO-TAO-QUOC-TE-HN-001", "TT-DAO-TAO-QUOC-TE-HN-002", "TT-DAO-TAO-QUOC-TE-HN-003",
  "TT-DAO-TAO-QUOC-TE-HN-004", "TT-DAO-TAO-QUOC-TE-HN-005", "TT-DAO-TAO-QUOC-TE-HN-006", "TT-DAO-TAO-QUOC-TE-HN-007",
  "Q", "QT", M(49), M(50), "PTN-MANG",
];

const nodeRow = (page: Page, name: string) =>
  page.locator("div.group.rounded-md", { has: page.getByText(name, { exact: true }) });
const addChildBtn = (page: Page, name: string) =>
  nodeRow(page, name).getByRole("button", { name: "Thêm đơn vị con" });
const form = (page: Page) => page.getByRole("dialog", { name: "Thêm đơn vị" });
const confirmDialog = (page: Page) => page.getByRole("alertdialog", { name: "Xác nhận thêm đơn vị" });

/** Bước 1: chọn đơn vị cha trên cây, nhấn "Thêm mới đơn vị" (nút "+" – "Thêm đơn vị con"). */
async function openForm(page: Page, parent: string) {
  await nodeRow(page, parent).hover();
  await addChildBtn(page, parent).click();
}

/** Bước 2: nhập biểu mẫu theo dữ liệu kiểm thử. */
async function fill(page: Page, d: Data) {
  const f = form(page);
  await expect(f).toBeVisible();
  await f.locator('input[name="unitCode"]').fill(d.code);
  await f.locator('input[name="unitName"]').fill(d.name);
  if (d.type) {
    await f.locator('button[role="combobox"]').first().click();
    await page.getByRole("option", { name: d.type, exact: true }).click();
  }
  if (d.founded) await typeDate(f.locator('input[name="foundedOn"]'), d.founded);
  await f.locator('input[name="email"]').fill(d.email);
  await f.locator('input[name="phone"]').fill(d.phone);
  if (d.leaf) await f.getByRole("checkbox").check();
}

/** Bước 4: "Xác nhận" trên hộp xác nhận (tên dài liền có thể đẩy nút ra ngoài màn hình – xem pressButton). */
const confirmSave = (page: Page) => pressButton(confirmDialog(page).getByRole("button", { name: "Xác nhận" }));

/** Bước 3: nhấn "Lưu" (nút "Lưu đơn vị"). */
const save = (page: Page) => form(page).getByRole("button", { name: "Lưu đơn vị" }).click();

test.describe("UC 1.8 – Tạo mới đơn vị tổ chức nhân sự", () => {
  test.beforeEach(async ({ page }) => {
    await deleteOrgUnits(CREATED);
    await sql("update org_units set unit_name = 'Khoa CNTT' where unit_code = 'CNTT'");
    await loginOk(page, "CB001");
    await page.goto("/org-units"); // "Cơ cấu tổ chức"
    await expect(nodeRow(page, STD.parent)).toBeVisible();
  });

  // ---------------------------------------------------------------- R1, R2: đơn vị cha không hợp lệ
  for (const [id, title, parent] of [
    ["TC_UC1.8_01", "Đơn vị cha đã giải thể", "Trung tâm Tin học"],
    ["TC_UC1.8_02", "Đơn vị cha đã sáp nhập", "Phòng Quản trị"],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openForm(page, parent);
      await expectMessage(page, MSG.inactiveParent);
      await expect(form(page), "không mở biểu mẫu").toBeHidden();
    });
  }

  test("TC_UC1.8_03 – Đơn vị cha là đơn vị nút", async ({ page }) => {
    const parent = "Phòng thí nghiệm Phần mềm";
    await nodeRow(page, parent).hover();
    await expect(addChildBtn(page, parent), 'nút "Thêm mới đơn vị" bị vô hiệu hóa').toBeDisabled();
    await addChildBtn(page, parent).locator("..").hover(); // rê chuột vào nút để xem thông báo
    await expectMessage(page, MSG.leafParent);
    await expect(form(page)).toBeHidden();
  });

  // ---------------------------------------------------------------- R3–R8: một trường sai
  const invalid: Array<[string, string, Partial<Data>, string]> = [
    ["TC_UC1.8_04", "Tên để trống", { name: "" }, MSG.nameEmpty],
    ["TC_UC1.8_05", "Tên có ký tự đặc biệt", { name: "Khoa Kinh tế @HN" }, MSG.nameChars],
    ["TC_UC1.8_06", "Tên dài 256 ký tự (max+)", { name: B(256) }, MSG.nameLong],
    ["TC_UC1.8_07", "Mã để trống", { code: "" }, MSG.codeEmpty],
    ["TC_UC1.8_08", "Mã có chữ thường, khoảng trắng", { code: "kt 01" }, MSG.codeChars],
    ["TC_UC1.8_09", "Mã dài 51 ký tự (max+)", { code: M(51) }, MSG.codeLong],
    ["TC_UC1.8_10", "Chưa chọn loại đơn vị", { type: null }, MSG.typeEmpty],
    ["TC_UC1.8_11", "Ngày thành lập không có thật", { founded: "31/02/2020" }, MSG.dateInvalid],
    ["TC_UC1.8_12", "Ngày thành lập sau hôm nay (max+)", { founded: day(+1) }, MSG.dateFuture],
    ["TC_UC1.8_13", "Email sai định dạng", { email: "luat.tlu.edu.vn" }, MSG.email],
    ["TC_UC1.8_14", "Số điện thoại có ký tự không phải số", { phone: "0243-852202" }, MSG.phone],
  ];
  for (const [id, title, change, message] of invalid) {
    test(`${id} – ${title}`, async ({ page }) => {
      const data = { ...STD, ...change };
      await openForm(page, data.parent);
      if (id === "TC_UC1.8_10") {
        // Đặc tả: Loại đơn vị bắt buộc người dùng chọn – ban đầu phải chưa có giá trị
        await expect
          .soft(form(page).locator('button[role="combobox"]').first(), "Loại đơn vị ban đầu chưa được chọn")
          .toHaveText(/Chọn loại đơn vị/);
      }
      await fill(page, data);
      await save(page);
      await expectMessage(page, message);
      if (id === "TC_UC1.8_04") {
        await expect.soft(invalidField(page, 'input[name="unitName"]'), "đánh dấu trường Tên").toHaveCount(1);
      }
      await expect(confirmDialog(page)).toBeHidden();
      await expect(form(page), "giữ biểu mẫu với dữ liệu đã nhập").toBeVisible();
      expect(await orgUnitRow(data.code), "không tạo đơn vị").toBeNull();
    });
  }

  // ---------------------------------------------------------------- R9: mã đã tồn tại
  test("TC_UC1.8_15 – Mã đã tồn tại", async ({ page }) => {
    await openForm(page, STD.parent);
    await fill(page, { ...STD, code: "CNTT" }); // Tên giữ "Khoa Kinh tế" của dữ liệu chuẩn
    await save(page);
    // Theo RB3–RB4: mã trùng được kiểm tra trước khi hỏi xác nhận
    await expect.soft(confirmDialog(page), "báo mã trùng trước khi hỏi xác nhận").toBeHidden();
    if (await confirmDialog(page).isVisible()) {
      await confirmDialog(page).getByRole("button", { name: "Xác nhận" }).click();
    }
    await expectMessage(page, MSG.codeExists);
    await expect(form(page), "quay lại biểu mẫu").toBeVisible();
    const units = await sql("select unit_name from org_units where unit_code = 'CNTT'");
    expect(units, "không tạo đơn vị").toEqual([{ unit_name: "Khoa CNTT" }]);
  });

  // ---------------------------------------------------------------- R10: hủy ở hộp xác nhận
  test("TC_UC1.8_16 – Hủy ở hộp xác nhận", async ({ page }) => {
    await openForm(page, STD.parent);
    await fill(page, STD);
    await save(page);
    await expect(confirmDialog(page)).toBeVisible();
    await confirmDialog(page).getByRole("button", { name: "Hủy" }).click(); // bước 4
    await expect(confirmDialog(page)).toBeHidden();
    await expect(form(page), "quay lại cây tổ chức").toBeHidden();
    expect(await orgUnitRow("KT"), "không có đơn vị KT").toBeNull();
  });

  // ---------------------------------------------------------------- R11: tạo thành công
  const ok: Array<[string, string, Partial<Data>]> = [
    ["TC_UC1.8_17", "Tạo thành công – giá trị danh nghĩa", { name: B(128), code: "TT-DAO-TAO-QUOC-TE-HN-001" }],
    ["TC_UC1.8_18", "Tên 1 ký tự (min)", { name: "Q", code: "TT-DAO-TAO-QUOC-TE-HN-002" }],
    ["TC_UC1.8_19", "Tên 2 ký tự (min+)", { name: "QT", code: "TT-DAO-TAO-QUOC-TE-HN-003" }],
    ["TC_UC1.8_20", "Tên 254 ký tự (max-)", { name: B(254), code: "TT-DAO-TAO-QUOC-TE-HN-004" }],
    ["TC_UC1.8_21", "Tên 255 ký tự (max)", { name: B(255), code: "TT-DAO-TAO-QUOC-TE-HN-005" }],
    ["TC_UC1.8_22", "Mã 1 ký tự (min)", { name: B(128), code: "Q" }],
    ["TC_UC1.8_23", "Mã 2 ký tự (min+)", { name: B(128), code: "QT" }],
    ["TC_UC1.8_24", "Mã 49 ký tự (max-)", { name: B(128), code: M(49) }],
    ["TC_UC1.8_25", "Mã 50 ký tự (max)", { name: B(128), code: M(50) }],
    ["TC_UC1.8_26", "Ngày thành lập hôm qua (max-)", { name: B(128), code: "TT-DAO-TAO-QUOC-TE-HN-006", founded: day(-1) }],
    ["TC_UC1.8_27", "Ngày thành lập hôm nay (max)", { name: B(128), code: "TT-DAO-TAO-QUOC-TE-HN-007", founded: day(0) }],
    [
      "TC_UC1.8_28",
      "Chỉ nhập trường bắt buộc, đánh dấu đơn vị nút",
      { parent: "Khoa CNTT", name: "Phòng thí nghiệm Mạng", code: "PTN-MANG", type: "Phòng thí nghiệm", founded: "", email: "", phone: "", leaf: true },
    ],
  ];
  for (const [id, title, change] of ok) {
    test(`${id} – ${title}`, async ({ page }) => {
      const data = { ...STD, ...change };
      expect(data.code.length).toBeGreaterThan(0);
      await openForm(page, data.parent);
      await fill(page, data);
      await save(page);
      await expect(confirmDialog(page)).toBeVisible();
      await confirmSave(page); // bước 4: xác nhận lưu
      // TC_UC1.8_28 chỉ ghi "Lưu thành công" (không trích nguyên văn) → kiểm tra có báo thành công
      await expectMessageSoft(page, id === "TC_UC1.8_28" ? "thành công" : MSG.success);
      await expect(form(page)).toBeHidden();

      // Đơn vị "Đang hoạt động" hiện dưới đơn vị cha; Tên, Mã lưu đủ độ dài; ghi lịch sử
      const row = await orgUnitRow(data.code);
      expect(row, "đã thêm bản ghi đơn vị").not.toBeNull();
      expect(row.parent_code).toBe(data.parent === STD.parent ? "TRUONG" : "CNTT");
      expect(row.status).toBe("active");
      expect(row.unit_name).toBe(data.name);
      expect(row.unit_code).toBe(data.code);
      expect(row.founded_on).toBe(data.founded ? isoDate(data.founded) : null);
      expect(row.is_leaf_confirmed).toBe(data.leaf);
      expect(row.history, "ghi lịch sử thay đổi").toBeGreaterThanOrEqual(1);
      await expect(nodeRow(page, data.name).first()).toBeVisible();
      if (data.leaf) {
        // Về sau nút "Thêm mới đơn vị" của đơn vị này bị vô hiệu hóa
        await expect(addChildBtn(page, data.name)).toBeDisabled();
      }
    });
  }
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.8_01 | Đạt | 4.3 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.8_02 | Đạt | 4.2 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.8_03 | Đạt | 4.9 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.8_04 | Đạt | 6.8 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.8_05 | Không đạt | 14.0 | Không thấy thông báo "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_06 | Đạt | 7.6 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.8_07 | Đạt | 6.7 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.8_08 | Không đạt | 14.1 | Không thấy thông báo "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_09 | Đạt | 7.4 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.8_10 | Không đạt | 20.7 | Loại đơn vị ban đầu chưa được chọn (Expected pattern: /Chọn loại đơn vị/; Received string:  "Khoa") • Không thấy thông báo "Vui lòng chọn loại đơn vị". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_11 | Không đạt | 16.1 | Không thấy thông báo "Ngày thành lập không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.8_12 | Không đạt | 16.3 | Không thấy thông báo "Ngày thành lập không được sau ngày hiện tại". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_13 | Đạt | 7.6 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.8_14 | Đạt | 6.6 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.8_15 | Không đạt | 15.0 | báo mã trùng trước khi hỏi xác nhận (Expected: hidden; Received: visible) |
| TC_UC1.8_16 | Không đạt | 14.9 | quay lại cây tổ chức (Expected: hidden; Received: visible) |
| TC_UC1.8_17 | Không đạt | 15.5 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_18 | Không đạt | 16.0 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_19 | Không đạt | 15.5 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_20 | Không đạt | 15.3 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_21 | Không đạt | 15.4 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_22 | Không đạt | 15.4 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_23 | Không đạt | 16.7 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_24 | Không đạt | 15.4 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_25 | Không đạt | 15.3 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_26 | Không đạt | 15.3 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_27 | Không đạt | 15.9 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_28 | Đạt | 7.4 | Hệ thống cho kết quả đúng như mong đợi. |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✓  266 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_01 – Đơn vị cha đã giải thể (4.3s)
  ✓  267 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_02 – Đơn vị cha đã sáp nhập (4.2s)
  ✓  268 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_03 – Đơn vị cha là đơn vị nút (4.9s)
  ✓  269 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_04 – Tên để trống (6.8s)
  ✘  270 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_05 – Tên có ký tự đặc biệt (14.0s)
  ✓  271 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_06 – Tên dài 256 ký tự (max+) (7.6s)
  ✓  272 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_07 – Mã để trống (6.7s)
  ✘  273 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_08 – Mã có chữ thường, khoảng trắng (14.1s)
  ✓  274 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_09 – Mã dài 51 ký tự (max+) (7.4s)
  ✘  275 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_10 – Chưa chọn loại đơn vị (20.7s)
  ✘  276 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_11 – Ngày thành lập không có thật (16.1s)
  ✘  277 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_12 – Ngày thành lập sau hôm nay (max+) (16.3s)
  ✓  278 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_13 – Email sai định dạng (7.6s)
  ✓  279 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_14 – Số điện thoại có ký tự không phải số (6.6s)
  ✘  280 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_15 – Mã đã tồn tại (15.0s)
  ✘  281 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_16 – Hủy ở hộp xác nhận (14.9s)
  ✘  282 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_17 – Tạo thành công – giá trị danh nghĩa (15.5s)
  ✘  283 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_18 – Tên 1 ký tự (min) (16.0s)
  ✘  284 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_19 – Tên 2 ký tự (min+) (15.5s)
  ✘  285 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_20 – Tên 254 ký tự (max-) (15.3s)
  ✘  286 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_21 – Tên 255 ký tự (max) (15.4s)
  ✘  287 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_22 – Mã 1 ký tự (min) (15.4s)
  ✘  288 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_23 – Mã 2 ký tự (min+) (16.7s)
  ✘  289 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_24 – Mã 49 ký tự (max-) (15.4s)
  ✘  290 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_25 – Mã 50 ký tự (max) (15.3s)
  ✘  291 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_26 – Ngày thành lập hôm qua (max-) (15.3s)
  ✘  292 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_27 – Ngày thành lập hôm nay (max) (15.9s)
  ✓  293 UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_28 – Chỉ nhập trường bắt buộc, đánh dấu đơn vị nút (7.4s)
```

**Nhận xét – lỗi phát hiện**

- **Không kiểm tra loại ký tự:** Tên có `@` (TC_UC1.8_05) và Mã có chữ thường, khoảng trắng (TC_UC1.8_08) được chấp nhận, đi thẳng tới hộp xác nhận.
- **TC_UC1.8_10:** Loại đơn vị mặc định là "Khoa", người dùng không thể để trống nên không bao giờ có "Vui lòng chọn loại đơn vị".
- **Ngày thành lập:** ngày không có thật bị chính ô chọn ngày của trình duyệt chặn (thông báo tiếng Anh); ngày sau hôm nay được chấp nhận (không có ràng buộc `≤ hôm nay`).
- **TC_UC1.8_15:** mã trùng chỉ được báo sau khi người dùng đã xác nhận lưu, trong khi quy tắc RB3–RB4 của đặc tả yêu cầu kiểm tra mã trùng *trước* khi hỏi xác nhận (ý này lấy từ quy tắc nghiệp vụ, cột Kết quả mong đợi của ca chỉ ghi thông báo); thông báo và dữ liệu đúng.
- **TC_UC1.8_16:** chọn "Hủy" ở hộp xác nhận chỉ đóng hộp xác nhận, biểu mẫu vẫn mở – không "quay lại cây tổ chức".
- **Các ca thành công (TC_UC1.8_17 – 27):** dữ liệu lưu đúng hết (đơn vị "Đang hoạt động", đúng đơn vị cha, Tên / Mã đủ độ dài biên, ngày thành lập, lịch sử) nhưng thông báo là "Thêm đơn vị thành công" thay cho "Thêm mới đơn vị thành công". TC_UC1.8_28 (đặc tả chỉ ghi "Lưu thành công") đạt.
- Ghi chú giao diện: với Tên dài liền không dấu cách (B×128 trở lên) hộp xác nhận bị kéo rộng, nút "Xác nhận" nằm ngoài màn hình; kịch bản chọn nút bằng bàn phím.

### 5. Giải thể đơn vị tổ chức nhân sự (UC 1.10)

#### 5.1. Đặc tả chức năng

**a) Mục đích và phạm vi**

- *Mục đích:* thực hiện quyết định giải thể một đơn vị trong cây cơ cấu tổ chức: đơn vị ngừng hoạt động vĩnh viễn (trạng thái "Giải thể"); nhân sự của đơn vị bị chấm dứt hợp đồng và chuyển sang chờ xét bố trí lại; đơn vị con trực thuộc được giải thể theo hoặc chuyển sang đơn vị cha khác để cây tổ chức không còn nhánh "mồ côi".
- *Người dùng:* Quản trị viên, Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần giải thể **một** đơn vị đang hoạt động; phương án xử lý đơn vị con áp dụng chung cho **tất cả** đơn vị con trực thuộc. Không xóa bản ghi đơn vị, chỉ đổi trạng thái.
- *Cách dùng:* chọn đơn vị trên cây → chọn "Giải thể đơn vị" → hệ thống hiện biểu mẫu kèm cảnh báo danh sách đơn vị con (nếu có) → nhập thông tin quyết định, chọn phương án xử lý đơn vị con → nhấn "Lưu xác nhận" (hoặc nhấn "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Đơn vị cần giải thể | Chọn trên cây tổ chức | Có | Một đơn vị đã có trên cây | – | Trạng thái "Đang hoạt động" (không "Giải thể", không "Sáp nhập"); không còn nhân sự giữ chức vụ quản lý tại đơn vị (với Tùy chọn A tính cả các đơn vị con bị giải thể theo) | Không hoạt động: chức năng "Giải thể đơn vị" bị vô hiệu hóa, "Đơn vị này không còn hoạt động"; còn chức vụ quản lý: "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." |
| X2 | Ngày hiệu lực (ngày giải thể) | Ngày `dd/mm/yyyy` | Có | Đúng định dạng `dd/mm/yyyy` (chỉ chữ số và dấu `/`) | Ngày có thật trên lịch: `1 ≤ ngày ≤ số ngày của tháng` (tháng 02/2026: `1 ≤ ngày ≤ 28`) | – | Trống: "Ngày hiệu lực không được để trống"; sai định dạng hoặc ngày không có thật: "Ngày hiệu lực không hợp lệ" |
| X3 | Số quyết định | Chuỗi ký tự | Có | Chỉ gồm chữ cái (kể cả chữ có dấu như `Đ`), chữ số, dấu `/` và dấu `-` *(giả định)*; khoảng trắng đầu/cuối bị bỏ | `1 ≤ độ dài ≤ 50` ký tự (sau khi bỏ khoảng trắng đầu/cuối) | – | Trống: "Số quyết định không được để trống"; ký tự khác: "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" *(giả định)*; quá dài: "Số quyết định không được vượt quá 50 ký tự" |
| X4 | Ngày quyết định | Ngày `dd/mm/yyyy` | Có | Như X2 | Như X2 (tháng 01/2026: `1 ≤ ngày ≤ 31`) | – | Trống: "Ngày quyết định không được để trống"; sai định dạng hoặc ngày không có thật: "Ngày quyết định không hợp lệ" |
| X5 | File quyết định | Tải tệp lên | Có | Đã đính kèm một tệp quyết định | – | – | "Vui lòng đính kèm file quyết định" |
| X6 | Lý do | Danh sách chọn | Có | Một trong 3 giá trị: Giải thể, Tái cơ cấu, Khác | – | – | "Vui lòng chọn lý do giải thể" |
| X7 | Phương án xử lý đơn vị con | Nút chọn một trong hai | Chỉ khi đơn vị có đơn vị con đang hoạt động | Tùy chọn A: giải thể toàn bộ đơn vị con; Tùy chọn B: điều chuyển đơn vị con sang đơn vị cha mới. Mặc định Tùy chọn B *(giả định)* | – | Đơn vị không có đơn vị con: không hiện trường này | – |
| X8 | Đơn vị cha mới | Danh sách chọn | Chỉ khi chọn Tùy chọn B | Một đơn vị "Đang hoạt động", không phải đơn vị nút, không phải chính đơn vị cần giải thể hoặc đơn vị trực thuộc của nó; danh sách chỉ liệt kê các đơn vị thỏa điều kiện này *(giả định)* | – | – | Trống: "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."; đơn vị không thỏa điều kiện: không có trong danh sách chọn |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 → toàn bộ biểu mẫu | Trạng thái đơn vị được kiểm tra **ngay khi chọn đơn vị**; đơn vị đã "Giải thể" / "Sáp nhập" thì chức năng bị vô hiệu hóa, biểu mẫu không mở, các trường còn lại không được kiểm tra. |
| RB2 | Nút "Hủy" | Trước khi nhấn "Lưu xác nhận", người dùng nhấn "Hủy" thì quay về sơ đồ cơ cấu tổ chức, không kiểm tra trường nào, không thay đổi dữ liệu. |
| RB3 | X2 → X8 | Khi nhấn "Lưu xác nhận", hệ thống kiểm tra lần lượt X2, X3, X4, X5, X6 rồi đến phương án đơn vị con (X7, X8) và báo lỗi ở **trường sai đầu tiên** *(giả định)*; dữ liệu đã nhập được giữ lại. |
| RB4 | X7 ↔ X8 | Chọn Tùy chọn B thì bắt buộc chọn X8. Chọn Tùy chọn A thì hệ thống giải thể lần lượt từng đơn vị con trước (mỗi đơn vị con đi qua cùng xử lý giải thể), nên khi giải thể đơn vị cha thì đơn vị cha không còn đơn vị con đang hoạt động *(giả định)*. |
| RB5 | X1 (chức vụ quản lý) ↔ CSDL | Chỉ khi mọi trường hợp lệ, hệ thống mới tra CSDL xem đơn vị (và với Tùy chọn A, các đơn vị con) còn nhân sự giữ chức vụ quản lý không. |
| RB6 | X4 ↔ X2 | Đặc tả không quy định thứ tự giữa hai ngày; dữ liệu kiểm thử luôn giữ `Ngày quyết định ≤ Ngày hiệu lực` (Ngày quyết định lấy trong tháng 01/2026, Ngày hiệu lực trong tháng 02/2026) để không phụ thuộc giả định này. |
| RB7 | Xử lý phía máy chủ (hàm `dissolveOrgUnit`) | Máy chủ kiểm tra lại theo cùng thứ tự RB1 → RB3 → RB4: đơn vị không tồn tại → "Không tìm thấy đơn vị tổ chức" (chỉ xảy ra khi gọi trực tiếp API với mã đơn vị sai, giao diện không tạo ra được); đơn vị không "Đang hoạt động" → "Đơn vị này không còn hoạt động"; thiếu Số quyết định hoặc Ngày hiệu lực → "Vui lòng nhập số và ngày hiệu lực của quyết định"; còn đơn vị con đang hoạt động mà không có đơn vị cha mới → "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc"; thành công trả về "Giải thể đơn vị thành công". Hàm `dissolveOrgUnit` chỉ chuyển đơn vị con và đổi trạng thái đơn vị; các cập nhật nhân sự ở bảng d (hợp đồng → "Hết hiệu lực", trạng thái hợp đồng → "Chưa hợp đồng", trạng thái làm việc → "Đang chờ xét", xóa liên kết đơn vị công tác) và kiểm tra chức vụ quản lý (RB5) do hàm khác của phân hệ Hồ sơ nhân sự đảm nhận trong cùng lần lưu (RB8), nằm ngoài đơn vị kiểm thử `dissolveOrgUnit` *(giả định)*. |
| RB8 | Đơn vị ↔ nhân sự, hợp đồng, đơn vị con | Khi giải thể thành công, đơn vị, đơn vị con, hợp đồng và hồ sơ nhân sự được cập nhật trong cùng một lần lưu; lỗi giữa chừng thì không thay đổi gì *(giả định)*. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Mọi trường hợp lệ, không còn chức vụ quản lý, nhấn "Lưu xác nhận" | "Giải thể thành công"; đơn vị hiển thị trạng thái "Giải thể" trên cây | Trạng thái đơn vị → "Giải thể"; đơn vị con: Tùy chọn A → "Giải thể", Tùy chọn B → chuyển sang dưới đơn vị cha mới; với nhân sự của đơn vị: hợp đồng đang hiệu lực → "Hết hiệu lực", trạng thái hợp đồng → "Chưa hợp đồng", trạng thái làm việc → "Đang chờ xét", xóa liên kết đơn vị công tác; thêm 1 dòng lịch sử lưu Số QĐ, Ngày QĐ, Ngày hiệu lực |
| Đơn vị đã "Giải thể" / "Sáp nhập" | Chức năng "Giải thể đơn vị" bị vô hiệu hóa, "Đơn vị này không còn hoạt động" | Không thay đổi |
| Nhấn "Hủy" | Quay lại sơ đồ cơ cấu tổ chức | Không thay đổi |
| Một trường X2–X6 sai | Chặn lưu, thông báo lỗi của trường sai đầu tiên (bảng b), đánh dấu trường đó | Không thay đổi |
| Tùy chọn B, chưa chọn đơn vị cha mới | "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể." | Không thay đổi |
| Tìm đơn vị không thỏa điều kiện X8 trong danh sách Đơn vị cha mới | Đơn vị đó không có trong danh sách, không chọn được | Không thay đổi |
| Còn nhân sự giữ chức vụ quản lý | "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." | Không thay đổi |

#### 5.2. Kiểm thử hộp đen

*Cách làm:* xét lần lượt từng biến X1–X8 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (trạng thái, đã có / chưa có trong CSDL, loại ký tự, để trống…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài / khoảng giá trị; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**. Biên ngày được xét trong một tháng cố định: Ngày hiệu lực trong tháng `02/2026` (năm không nhuận, 28 ngày), Ngày quyết định trong tháng `01/2026` (31 ngày).

**a) Xét biến X1 – Đơn vị cần giải thể**

*Ràng buộc:* đơn vị đã có trên cây; "Đang hoạt động"; không còn nhân sự giữ chức vụ quản lý.

*Phân vùng tương đương:* gộp ràng buộc về trạng thái với ràng buộc "không còn nhân sự giữ chức vụ quản lý trong CSDL" để các vùng rời nhau – mỗi đơn vị thuộc đúng một vùng. (Đơn vị có hay không có đơn vị con được xét ở X7.)

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | Đơn vị "Đang hoạt động" và không còn nhân sự giữ chức vụ quản lý | Có | `Bộ môn Tin học ứng dụng` | Mở biểu mẫu, cho phép giải thể |
| X1-N1 | Đơn vị đã giải thể | Không | `Trung tâm Tin học` | Chức năng bị vô hiệu hóa, "Đơn vị này không còn hoạt động" |
| X1-N2 | Đơn vị đã sáp nhập | Không | `Phòng Quản trị` | Như X1-N1 |
| X1-N3 | Đơn vị "Đang hoạt động" nhưng còn nhân sự giữ chức vụ quản lý | Không | `Khoa Lý luận chính trị` (có "Trưởng khoa") | "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." |

*Giá trị biên:* không có – đơn vị là tập không có thứ tự.

*Bảng quyết định của biến X1:*

*Chốt:* biến X1 có **4 vùng** (1 hợp lệ X1-V1; 3 không hợp lệ X1-N1, X1-N2, X1-N3).

- **C1:** Đơn vị "Đang hoạt động" (không thuộc X1-N1, X1-N2). **C2:** Không còn nhân sự giữ chức vụ quản lý (không thuộc X1-N3).
- **A1:** Vô hiệu hóa chức năng, báo "Đơn vị này không còn hoạt động". **A2:** Báo yêu cầu bãi nhiệm chức vụ quản lý. **A3:** Đơn vị hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X1-N1, X1-N2 | X1-N3 | X1-V1 (`Bộ môn Tin học ứng dụng`) |
| Số giá trị | 2 | 1 | 1 |

*Kiểm tra đầy đủ:* R1 = 2, R2 = 1, R3 = 1 → 4 = 2².

*Kết luận biến X1:* **4 vùng** (1 hợp lệ, 3 không hợp lệ); bảng quyết định có 3 luật → **4 giá trị kiểm thử** (3 không hợp lệ, 1 hợp lệ).

**b) Xét biến X2 – Ngày hiệu lực**

*Ràng buộc:* bắt buộc; đúng định dạng `dd/mm/yyyy`; ngày có thật `1 ≤ ngày ≤ số ngày của tháng`.

*Phân vùng tương đương* (theo nội dung):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X2-V1 | Đúng định dạng `dd/mm/yyyy` (chỉ chữ số và dấu `/`) | Có | `14/02/2026` |
| X2-N1 | Để trống | Không | *(trống)* |
| X2-N2 | Sai định dạng (dùng dấu khác `/`, có chữ cái…) | Không | `14-02-2026` |

*Giá trị biên* của phần ngày (khoảng đóng `1..28` trong tháng 02/2026, bước 1 ngày; `nom` = `(1 + 28) / 2 = 14,5`, làm tròn xuống 14), chỉ có nghĩa với dữ liệu thuộc X2-V1:

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `00/02/2026` | `01/02/2026` | `02/02/2026` | `14/02/2026` | `27/02/2026` | `28/02/2026` | `29/02/2026` |

*Bảng quyết định của biến X2:*

- **C1:** Có nhập ngày. **C2:** Đúng định dạng `dd/mm/yyyy`. **C3:** Ngày có thật (`1 ≤ ngày ≤ 28`).
- **A1:** "Ngày hiệu lực không được để trống". **A2:** "Ngày hiệu lực không hợp lệ". **A3:** Ngày hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X2-N1 | X2-N2 | min- = `00/02/2026`, max+ = `29/02/2026` | min, min+, nom, max-, max |
| Số giá trị | 1 | 1 | 2 | 5 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → 8 = 2³.

*Kết luận biến X2:* **3 vùng** (1 hợp lệ X2-V1; 2 không hợp lệ X2-N1, X2-N2); kết hợp với biên, bảng quyết định có 4 luật → **9 giá trị kiểm thử** (4 không hợp lệ, 5 hợp lệ).

**c) Xét biến X3 – Số quyết định**

*Ràng buộc:* bắt buộc; chỉ chữ cái, chữ số, dấu `/`, dấu `-` *(giả định)*; `1 ≤ độ dài ≤ 50` sau khi bỏ khoảng trắng đầu/cuối.

*Phân vùng tương đương* (theo nội dung):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X3-V1 | Chỉ chữ cái, chữ số, `/`, `-` | Có | `1250/QĐ-ĐHTL-TCCB-GT-2026` |
| X3-N1 | Có ký tự khác (`# @ $ %`, khoảng trắng ở giữa…) | Không | `1250/QĐ-ĐHTL#2026` |
| X3-N2 | Không có dữ liệu: để trống hoặc chỉ gồm khoảng trắng | Không | *(trống)* |

*Giá trị biên* của độ dài (khoảng đóng `1..50`, bước 1 ký tự; `nom` = `(1 + 50) / 2 = 25,5`, làm tròn xuống 25), chỉ có nghĩa với dữ liệu thuộc X3-V1. Ký hiệu `X×n` là chuỗi gồm n chữ `X`:

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 0 (trùng X3-N2) | 1: `7` | 2: `75` | 25: `1250/QĐ-ĐHTL-TCCB-GT-2026` | 49: nom + `X×24` | 50: nom + `X×25` | 51: nom + `X×26` |

*Bảng quyết định của biến X3:*

- **C1:** Có dữ liệu (không thuộc X3-N2). **C2:** Chỉ gồm chữ cái, chữ số, `/`, `-` (X3-V1). **C3:** Độ dài ≤ 50.
- **A1:** "Số quyết định không được để trống". **A2:** "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". **A3:** "Số quyết định không được vượt quá 50 ký tự". **A4:** Số quyết định hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X3-N2 (trống) | X3-N1 | max+ = 51 | min = 1, min+ = 2, nom = 25, max- = 49, max = 50 |
| Số giá trị | 1 | 1 | 1 | 5 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X3:* **3 vùng** (1 hợp lệ X3-V1; 2 không hợp lệ X3-N1, X3-N2); kết hợp với biên, bảng quyết định có 4 luật → **8 giá trị kiểm thử** (3 không hợp lệ, 5 hợp lệ).

**d) Xét biến X4 – Ngày quyết định**

*Ràng buộc:* như X2; giá trị kiểm thử lấy trong tháng 01/2026 (31 ngày) để luôn ≤ Ngày hiệu lực (RB6).

*Phân vùng tương đương:* X4-V1 đúng định dạng (`16/01/2026`); X4-N1 để trống; X4-N2 sai định dạng (`16-01-2026`).

*Giá trị biên* của phần ngày (khoảng đóng `1..31`; `nom` = `(1 + 31) / 2` = 16):

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `00/01/2026` | `01/01/2026` | `02/01/2026` | `16/01/2026` | `30/01/2026` | `31/01/2026` | `32/01/2026` |

*Bảng quyết định của biến X4:* giống X2 – **C1** có nhập, **C2** đúng định dạng, **C3** ngày có thật (`1 ≤ ngày ≤ 31`); **A1** "Ngày quyết định không được để trống", **A2** "Ngày quyết định không hợp lệ", **A3** hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X4-N1 | X4-N2 | min- = `00/01/2026`, max+ = `32/01/2026` | min, min+, nom, max-, max |
| Số giá trị | 1 | 1 | 2 | 5 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X4:* **3 vùng** (1 hợp lệ X4-V1; 2 không hợp lệ X4-N1, X4-N2); kết hợp với biên, bảng quyết định có 4 luật → **9 giá trị kiểm thử** (4 không hợp lệ, 5 hợp lệ).

**e) Xét biến X5 – File quyết định**

*Ràng buộc:* bắt buộc đính kèm. *Phân vùng:* X5-V1 đã đính kèm (`QD_1250_GiaiThe.pdf`); X5-N1 chưa đính kèm. *Giá trị biên:* không có.

*Kết luận biến X5:* **2 vùng** (1 hợp lệ, 1 không hợp lệ) → **2 giá trị kiểm thử**.

**f) Xét biến X6 – Lý do**

*Ràng buộc:* bắt buộc chọn một trong 3 giá trị. *Phân vùng:* X6-V1 đã chọn (đại diện `Giải thể`; các ca hợp lệ khác dùng `Tái cơ cấu`, `Khác` để phủ thêm giá trị); X6-N1 chưa chọn. *Giá trị biên:* không có (danh sách không có thứ tự).

*Kết luận biến X6:* **2 vùng** (1 hợp lệ, 1 không hợp lệ) → **2 giá trị kiểm thử**.

**g) Xét biến X7 – Phương án xử lý đơn vị con**

*Ràng buộc:* chỉ có khi đơn vị có đơn vị con đang hoạt động; chọn Tùy chọn A hoặc B (mặc định B).

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi khi giải thể thành công |
| :--- | :--- | :---: | :--- | :--- |
| X7-V1 | Đơn vị không có đơn vị con (trường không hiện) | Có | `Bộ môn Tin học ứng dụng` | Chỉ đơn vị bị giải thể |
| X7-V2 | Có đơn vị con, chọn Tùy chọn A | Có | `Khoa Môi trường` (2 bộ môn trực thuộc), `Tùy chọn A` | Đơn vị và 2 bộ môn đều "Giải thể" |
| X7-V3 | Có đơn vị con, chọn Tùy chọn B (kèm X8 hợp lệ) | Có | `Khoa Môi trường`, `Tùy chọn B` | 2 bộ môn chuyển sang dưới đơn vị cha mới |

Không có vùng không hợp lệ: trường luôn có giá trị mặc định; trường hợp "Tùy chọn B mà không chọn đơn vị cha mới" thuộc biến X8. *Giá trị biên:* không có.

*Kết luận biến X7:* **3 vùng** (3 hợp lệ, 0 không hợp lệ) → **3 giá trị kiểm thử**.

**h) Xét biến X8 – Đơn vị cha mới**

*Ràng buộc:* bắt buộc khi chọn Tùy chọn B; đơn vị đang hoạt động, không phải đơn vị nút, không phải chính đơn vị hoặc đơn vị trực thuộc; danh sách chỉ liệt kê đơn vị thỏa điều kiện.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X8-V1 | Đơn vị đang hoạt động, không phải đơn vị nút, nằm ngoài cây con của đơn vị cần giải thể | Có | `Khoa Kỹ thuật tài nguyên nước` |
| X8-N1 | Để trống | Không | *(trống)* |
| X8-N2 | Đơn vị đã giải thể / sáp nhập | Không | `Trung tâm Tin học` |
| X8-N3 | Đơn vị nút | Không | `Phòng thí nghiệm Phần mềm` |
| X8-N4 | Chính đơn vị cần giải thể hoặc đơn vị trực thuộc của nó | Không | `Khoa Môi trường` (khi giải thể `Khoa Môi trường`) |

*Giá trị biên:* không có (danh sách không có thứ tự).

*Bảng quyết định của biến X8* (chỉ xét khi X7 = Tùy chọn B):

- **C1:** Có chọn đơn vị cha mới. **C2:** Đơn vị định chọn thỏa điều kiện (đang hoạt động, không nút, ngoài cây con).
- **A1:** "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể.". **A2:** Đơn vị không có trong danh sách, không chọn được. **A3:** Đơn vị cha mới hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X8-N1 | X8-N2, X8-N3, X8-N4 | X8-V1 |
| Số giá trị | 1 | 3 | 1 |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2².

*Kết luận biến X8:* **5 vùng** (1 hợp lệ X8-V1; 4 không hợp lệ X8-N1…N4); bảng quyết định có 3 luật → **5 giá trị kiểm thử** (4 không hợp lệ, 1 hợp lệ).

**i) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của bảng quyết định từng biến ở mục a–h); thứ tự điều kiện là thứ tự kiểm tra ở RB1–RB5.

- **C1:** Đơn vị "Đang hoạt động" (X1-C1). **C2:** Người dùng nhấn "Lưu xác nhận", không nhấn "Hủy". **C3:** Ngày hiệu lực hợp lệ (X2-R4). **C4:** Số quyết định hợp lệ (X3-R4). **C5:** Ngày quyết định hợp lệ (X4-R4). **C6:** Đã đính kèm file (X5-V1). **C7:** Đã chọn lý do (X6-V1). **C8:** Phương án đơn vị con hợp lệ (X7-V1, X7-V2, hoặc X7-V3 với X8-R3). **C9:** Không còn nhân sự giữ chức vụ quản lý (X1-C2).
- **A1:** Vô hiệu hóa chức năng, "Đơn vị này không còn hoạt động". **A2:** Quay lại sơ đồ cơ cấu tổ chức, không lưu. **A3:** Báo lỗi Ngày hiệu lực (A1–A2 của X2). **A4:** Báo lỗi Số quyết định (A1–A3 của X3). **A5:** Báo lỗi Ngày quyết định (A1–A2 của X4). **A6:** "Vui lòng đính kèm file quyết định". **A7:** "Vui lòng chọn lý do giải thể". **A8:** Lỗi đơn vị cha mới (A1–A2 của X8). **A9:** "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể.". **A10:** Giải thể thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T | T | T | T | T |
| C2 | – | F | T | T | T | T | T | T | T | T |
| C3 | – | – | F | T | T | T | T | T | T | T |
| C4 | – | – | – | F | T | T | T | T | T | T |
| C5 | – | – | – | – | F | T | T | T | T | T |
| C6 | – | – | – | – | – | F | T | T | T | T |
| C7 | – | – | – | – | – | – | F | T | T | T |
| C8 | – | – | – | – | – | – | – | F | T | T |
| C9 | – | – | – | – | – | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 | A7 | A8 | A9 | A10 |
| Giá trị kiểm thử (từ mục a–h) | X1-N1, X1-N2 | dữ liệu hợp lệ | X2-R1, R2, R3 | X3-R1, R2, R3 | X4-R1, R2, R3 | X5-N1 | X6-N1 | X8-R1, R2 | X1-N3 | các giá trị hợp lệ của X1–X8 |
| Số ca kiểm thử | 2 | 1 | 4 | 3 | 4 | 1 | 1 | 4 | 1 | 15 |

*Kiểm tra đầy đủ:* 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 512 = 2⁹.

*Số ca của luật R10 (thành công):* theo quy tắc giá trị biên, mỗi lần chỉ cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: X1 `Bộ môn Tin học ứng dụng` (X1-V1, X7-V1), X2 nom, X3 nom, X4 nom, X5-V1, X6 `Giải thể`.
- X2 chạy qua min, min+, max-, max: **4** ca. X3 chạy qua min, min+, max-, max: **4** ca. X4 chạy qua min, min+, max-, max: **4** ca.
- X7 nhận 2 vùng hợp lệ còn lại: X7-V2 (Tùy chọn A, Lý do `Tái cơ cấu`) và X7-V3 (Tùy chọn B, X8-V1, Lý do `Khác`): **2** ca.
- R10 = 1 + 4 + 4 + 4 + 2 = **15** ca; mọi giá trị hợp lệ của X1–X8 đều xuất hiện ít nhất một lần.

*Kết luận:* bảng quyết định có 10 luật, suy ra **2 + 1 + 4 + 3 + 4 + 1 + 1 + 4 + 1 + 15 = 36 ca kiểm thử** (21 ca không hợp lệ / hủy, 15 ca thành công).

**j) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* "bộ D" = Đơn vị `Bộ môn Tin học ứng dụng`, Ngày hiệu lực `14/02/2026`, Số quyết định `1250/QĐ-ĐHTL-TCCB-GT-2026` (25 ký tự), Ngày quyết định `16/01/2026`, File `QD_1250_GiaiThe.pdf`, Lý do `Giải thể`. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với bộ D. CSDL có sẵn: `Bộ môn Tin học ứng dụng` (đang hoạt động, không có đơn vị con, 2 nhân sự không giữ chức vụ quản lý, hợp đồng "Còn hiệu lực"); `Khoa Môi trường` (đang hoạt động, 2 bộ môn trực thuộc đang hoạt động, không ai giữ chức vụ quản lý); `Khoa Kỹ thuật tài nguyên nước` (đang hoạt động); `Khoa Lý luận chính trị` (có nhân sự giữ chức vụ "Trưởng khoa"); `Trung tâm Tin học` (Giải thể); `Phòng Quản trị` (Sáp nhập); `Phòng thí nghiệm Phần mềm` (đơn vị nút). Trước mỗi ca thành công, CSDL được khôi phục về trạng thái trên. Ký hiệu `X×n` là chuỗi gồm n chữ `X`.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.10_01** | Đơn vị đã giải thể | R1 – X1-N1 | 1. Vào "Cơ cấu tổ chức", chọn đơn vị trên cây.<br>2. Quan sát / nhấn "Giải thể đơn vị". | Đơn vị: `Trung tâm Tin học` (Giải thể) | Chức năng "Giải thể đơn vị" bị vô hiệu hóa; báo "Đơn vị này không còn hoạt động"; không mở biểu mẫu. |
| **TC_UC1.10_02** | Đơn vị đã sáp nhập | R1 – X1-N2 | Như TC_UC1.10_01. | Đơn vị: `Phòng Quản trị` (Sáp nhập) | Như TC_UC1.10_01. |
| **TC_UC1.10_03** | Nhấn "Hủy" trên biểu mẫu | R2 | 1. Chọn `Bộ môn Tin học ứng dụng` → "Giải thể đơn vị".<br>2. Nhập bộ D.<br>3. Nhấn "Hủy". | Bộ D | Quay lại sơ đồ cơ cấu tổ chức; `Bộ môn Tin học ứng dụng` vẫn "Đang hoạt động", nhân sự không đổi. |
| **TC_UC1.10_04** | Ngày hiệu lực để trống | R3 – X2-R1 | 1. Chọn `Bộ môn Tin học ứng dụng` → "Giải thể đơn vị".<br>2. Nhập bộ D, thay trường như cột Dữ liệu.<br>3. Nhấn "Lưu xác nhận". | Ngày hiệu lực: *(trống)* | Báo "Ngày hiệu lực không được để trống"; đánh dấu trường; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_05** | Ngày hiệu lực sai định dạng | R3 – X2-R2 | Như TC_UC1.10_04. | Ngày hiệu lực: `14-02-2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_06** | Ngày hiệu lực ngày 00 (min-) | R3 – X2-R3 | Như TC_UC1.10_04. | Ngày hiệu lực: `00/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_07** | Ngày hiệu lực 29/02/2026 (max+) | R3 – X2-R3 | Như TC_UC1.10_04. | Ngày hiệu lực: `29/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_08** | Số quyết định để trống | R4 – X3-R1 | Như TC_UC1.10_04. | Số quyết định: *(trống)* | Báo "Số quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_09** | Số quyết định có ký tự đặc biệt | R4 – X3-R2 | Như TC_UC1.10_04. | Số quyết định: `1250/QĐ-ĐHTL#2026` | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_10** | Số quyết định 51 ký tự (max+) | R4 – X3-R3 | Như TC_UC1.10_04. | Số quyết định: `1250/QĐ-ĐHTL-TCCB-GT-2026` + `X×26` | Báo "Số quyết định không được vượt quá 50 ký tự"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_11** | Ngày quyết định để trống | R5 – X4-R1 | Như TC_UC1.10_04. | Ngày quyết định: *(trống)* | Báo "Ngày quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_12** | Ngày quyết định sai định dạng | R5 – X4-R2 | Như TC_UC1.10_04. | Ngày quyết định: `16-01-2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_13** | Ngày quyết định ngày 00 (min-) | R5 – X4-R3 | Như TC_UC1.10_04. | Ngày quyết định: `00/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_14** | Ngày quyết định 32/01/2026 (max+) | R5 – X4-R3 | Như TC_UC1.10_04. | Ngày quyết định: `32/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_15** | Chưa đính kèm file quyết định | R6 – X5-N1 | Như TC_UC1.10_04. | File: *(không đính kèm)* | Báo "Vui lòng đính kèm file quyết định"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_16** | Chưa chọn lý do | R7 – X6-N1 | Như TC_UC1.10_04. | Lý do: *(chưa chọn)* | Báo "Vui lòng chọn lý do giải thể"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.10_17** | Tùy chọn B nhưng chưa chọn đơn vị cha mới | R8 – X8-R1 | 1. Chọn `Khoa Môi trường` → "Giải thể đơn vị"; kiểm tra cảnh báo danh sách 2 bộ môn trực thuộc.<br>2. Nhập bộ D (trừ đơn vị), chọn Tùy chọn B, để trống Đơn vị cha mới.<br>3. Nhấn "Lưu xác nhận". | Đơn vị: `Khoa Môi trường`; Phương án: `Tùy chọn B`; Đơn vị cha mới: *(trống)* | Báo "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."; `Khoa Môi trường` và 2 bộ môn vẫn "Đang hoạt động". |
| **TC_UC1.10_18** | Tìm đơn vị đã giải thể trong danh sách đơn vị cha mới | R8 – X8-R2 (X8-N2) | 1–2. Như TC_UC1.10_17.<br>3. Mở danh sách Đơn vị cha mới, tìm đơn vị như cột Dữ liệu. | Đơn vị: `Khoa Môi trường`, `Tùy chọn B`; tìm: `Trung tâm Tin học` | `Trung tâm Tin học` không có trong danh sách, không chọn được. |
| **TC_UC1.10_19** | Tìm đơn vị nút trong danh sách đơn vị cha mới | R8 – X8-R2 (X8-N3) | Như TC_UC1.10_18. | Tìm: `Phòng thí nghiệm Phần mềm` | `Phòng thí nghiệm Phần mềm` không có trong danh sách, không chọn được. |
| **TC_UC1.10_20** | Tìm chính đơn vị cần giải thể trong danh sách đơn vị cha mới | R8 – X8-R2 (X8-N4) | Như TC_UC1.10_18. | Tìm: `Khoa Môi trường` | `Khoa Môi trường` (và 2 bộ môn trực thuộc) không có trong danh sách, không chọn được. |
| **TC_UC1.10_21** | Đơn vị còn nhân sự giữ chức vụ quản lý | R9 – X1-N3 | 1. Chọn `Khoa Lý luận chính trị` → "Giải thể đơn vị".<br>2. Nhập bộ D (trừ đơn vị), nhấn "Lưu xác nhận". | Đơn vị: `Khoa Lý luận chính trị` (có "Trưởng khoa") | Báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể."; đơn vị và nhân sự không đổi. |
| **TC_UC1.10_22** | Giải thể thành công – giá trị danh nghĩa | R10 – nom | 1. Chọn `Bộ môn Tin học ứng dụng` → "Giải thể đơn vị".<br>2. Nhập bộ D.<br>3. Nhấn "Lưu xác nhận". | Bộ D | Báo "Giải thể thành công"; `Bộ môn Tin học ứng dụng` "Giải thể"; 2 nhân sự: hợp đồng "Hết hiệu lực", "Chưa hợp đồng", "Đang chờ xét", mất liên kết đơn vị công tác; lịch sử lưu đúng Số QĐ, Ngày QĐ, Ngày hiệu lực đã nhập. |
| **TC_UC1.10_23** | Ngày hiệu lực 01/02/2026 (min) | R10 – X2 min | Như TC_UC1.10_22. | Ngày hiệu lực: `01/02/2026` | Như TC_UC1.10_22. |
| **TC_UC1.10_24** | Ngày hiệu lực 02/02/2026 (min+) | R10 – X2 min+ | Như TC_UC1.10_22. | Ngày hiệu lực: `02/02/2026` | Như TC_UC1.10_22. |
| **TC_UC1.10_25** | Ngày hiệu lực 27/02/2026 (max-) | R10 – X2 max- | Như TC_UC1.10_22. | Ngày hiệu lực: `27/02/2026` | Như TC_UC1.10_22. |
| **TC_UC1.10_26** | Ngày hiệu lực 28/02/2026 (max) | R10 – X2 max | Như TC_UC1.10_22. | Ngày hiệu lực: `28/02/2026` | Như TC_UC1.10_22. |
| **TC_UC1.10_27** | Số quyết định 1 ký tự (min) | R10 – X3 min | Như TC_UC1.10_22. | Số quyết định: `7` | Như TC_UC1.10_22; lịch sử lưu Số QĐ `7`. |
| **TC_UC1.10_28** | Số quyết định 2 ký tự (min+) | R10 – X3 min+ | Như TC_UC1.10_22. | Số quyết định: `75` | Như TC_UC1.10_22; lịch sử lưu Số QĐ `75`. |
| **TC_UC1.10_29** | Số quyết định 49 ký tự (max-) | R10 – X3 max- | Như TC_UC1.10_22. | Số quyết định: `1250/QĐ-ĐHTL-TCCB-GT-2026` + `X×24` | Như TC_UC1.10_22; lịch sử lưu đủ 49 ký tự. |
| **TC_UC1.10_30** | Số quyết định 50 ký tự (max) | R10 – X3 max | Như TC_UC1.10_22. | Số quyết định: `1250/QĐ-ĐHTL-TCCB-GT-2026` + `X×25` | Như TC_UC1.10_22; lịch sử lưu đủ 50 ký tự. |
| **TC_UC1.10_31** | Ngày quyết định 01/01/2026 (min) | R10 – X4 min | Như TC_UC1.10_22. | Ngày quyết định: `01/01/2026` | Như TC_UC1.10_22. |
| **TC_UC1.10_32** | Ngày quyết định 02/01/2026 (min+) | R10 – X4 min+ | Như TC_UC1.10_22. | Ngày quyết định: `02/01/2026` | Như TC_UC1.10_22. |
| **TC_UC1.10_33** | Ngày quyết định 30/01/2026 (max-) | R10 – X4 max- | Như TC_UC1.10_22. | Ngày quyết định: `30/01/2026` | Như TC_UC1.10_22. |
| **TC_UC1.10_34** | Ngày quyết định 31/01/2026 (max) | R10 – X4 max | Như TC_UC1.10_22. | Ngày quyết định: `31/01/2026` | Như TC_UC1.10_22. |
| **TC_UC1.10_35** | Giải thể đơn vị có đơn vị con – Tùy chọn A | R10 – X7-V2 | 1. Chọn `Khoa Môi trường` → "Giải thể đơn vị"; kiểm tra cảnh báo danh sách 2 bộ môn trực thuộc.<br>2. Nhập bộ D (trừ đơn vị), chọn Tùy chọn A, Lý do `Tái cơ cấu`.<br>3. Nhấn "Lưu xác nhận". | Đơn vị: `Khoa Môi trường`; Phương án: `Tùy chọn A`; Lý do: `Tái cơ cấu` | Báo "Giải thể thành công"; `Khoa Môi trường` và 2 bộ môn trực thuộc đều "Giải thể"; nhân sự của khoa và 2 bộ môn được cập nhật như TC_UC1.10_22. |
| **TC_UC1.10_36** | Giải thể đơn vị có đơn vị con – Tùy chọn B | R10 – X7-V3, X8-V1 | 1. Như TC_UC1.10_35.<br>2. Nhập bộ D (trừ đơn vị), chọn Tùy chọn B, Đơn vị cha mới `Khoa Kỹ thuật tài nguyên nước`, Lý do `Khác`.<br>3. Nhấn "Lưu xác nhận". | Đơn vị: `Khoa Môi trường`; Phương án: `Tùy chọn B`; Đơn vị cha mới: `Khoa Kỹ thuật tài nguyên nước`; Lý do: `Khác` | Báo "Giải thể thành công"; `Khoa Môi trường` "Giải thể"; 2 bộ môn vẫn "Đang hoạt động", hiển thị dưới `Khoa Kỹ thuật tài nguyên nước` trên cây. |

#### 5.3. Kiểm thử hộp trắng

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `dissolveOrgUnit(id, body)` – giải thể một đơn vị. Điểm cuối API tham chiếu: `POST /api/org-units/:id/dissolve`

*Tiền đề của hàm:* dùng số quyết định `1250/QĐ-ĐHTL-TCCB-GT-2026` và ngày hiệu lực `14/02/2026` làm giá trị nền. Trạng thái và quan hệ của đơn vị được thiết lập theo nhánh cần kiểm tra trong từng ca.

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function dissolveOrgUnit(id, body) {
  const unit = await db.findUnit(id);                          // 1
  if (!unit)                                                   // 2
    throw new Error("Không tìm thấy đơn vị tổ chức");          // 3
  if (unit.status !== "active")                                // 4
    throw new Error("Đơn vị này không còn hoạt động");         // 5
  if (!body.decisionNo || !body.effectiveOn)                   // 6
    throw new Error("Vui lòng nhập số và ngày hiệu lực của quyết định"); // 7
  const children = await db.findActiveChildren(id);            // 8
  if (children.length > 0 && !body.newParentId)                // 9
    throw new Error("Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc"); // 10
  await db.moveChildren(id, body.newParentId);                 // 11
  await db.updateStatus(id, "dissolved");                      // 12
  return { message: "Giải thể đơn vị thành công" };            // 13
}
```

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: không tìm thấy"| n3[3]
    n2 -->|"S: tìm thấy"| n4{4}
    n4 -->|"Đ: không active"| n5[5]
    n4 -->|"S: active"| n6{6}
    n6 -->|"Đ: thiếu quyết định"| n7[7]
    n6 -->|"S: đủ quyết định"| n8[8]
    n8 --> n9{9}
    n9 -->|"Đ: có con, chưa chọn đơn vị mới"| n10[10]
    n9 -->|"S: ngược lại"| n1113["11,12,13"]
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n10 --> E
    n1113 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* mỗi lệnh `throw` (câu 3, 5, 7, 10) kết thúc hàm nên phải nằm trên một đường riêng; cộng với đường thành công (câu 11–13) cần 5 ca. Với mỗi ca lỗi, các điểm quyết định đứng trước đi nhánh Sai, điểm ngay trước lệnh `throw` đi nhánh Đúng; đầu vào được chọn để thỏa các giá trị đó, đầu ra mong đợi là thông báo của lệnh `throw` / `return` cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.10_01 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 13 → end | `id` = Khoa Môi trường (đang hoạt động, 2 bộ môn trực thuộc); `decisionNo` = "1250/QĐ-ĐHTL-TCCB-GT-2026", `effectiveOn` = "14/02/2026", `newParentId` = Khoa Kỹ thuật tài nguyên nước | "Giải thể đơn vị thành công"; 2 bộ môn chuyển sang Khoa Kỹ thuật tài nguyên nước | Đúng như mong đợi |
| WB_UC1.10_03 | start → 1 → 2 → 3 → end | `id` = "id-khong-ton-tai" | Lỗi "Không tìm thấy đơn vị tổ chức" | Đúng như mong đợi |
| WB_UC1.10_04 | start → 1 → 2 → 4 → 5 → end | `id` = Trung tâm Tin học (đã giải thể) | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.10_05 | start → 1 → 2 → 4 → 6 → 7 → end | `id` = Bộ môn Tin học ứng dụng (đang hoạt động); `effectiveOn` = "14/02/2026", thiếu `decisionNo` | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" | Đúng như mong đợi |
| WB_UC1.10_07 | start → 1 → 2 → 4 → 6 → 8 → 9 → 10 → end | `id` = Khoa Môi trường (2 bộ môn); `decisionNo` = "1250/QĐ-ĐHTL-TCCB-GT-2026", `effectiveOn` = "14/02/2026", không có `newParentId` | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc" | Đúng như mong đợi |

**Độ bao phủ C1 = 13/13 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.10_01, WB_UC1.10_03, WB_UC1.10_04, WB_UC1.10_05, WB_UC1.10_07}** (5 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* WB_UC1.10_01 đi nhánh Sai ở cả 4 điểm quyết định (giải thể thành công); mỗi ca WB_UC1.10_03, 04, 05, 07 lật đúng một điểm quyết định sang nhánh Đúng, các điểm đứng trước giữ nhánh Sai.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!unit` | WB_UC1.10_03 | WB_UC1.10_01, WB_UC1.10_04, WB_UC1.10_05, WB_UC1.10_07 |
| 4 | `unit.status !== "active"` | WB_UC1.10_04 | WB_UC1.10_01, WB_UC1.10_05, WB_UC1.10_07 |
| 6 | `!body.decisionNo \|\| !body.effectiveOn` | WB_UC1.10_05 | WB_UC1.10_01, WB_UC1.10_07 |
| 9 | `children.length > 0 && !body.newParentId` | WB_UC1.10_07 | WB_UC1.10_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.10_01 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 13 → end | `id` = Khoa Môi trường (đang hoạt động, 2 bộ môn); `decisionNo` = "1250/QĐ-ĐHTL-TCCB-GT-2026", `effectiveOn` = "14/02/2026", `newParentId` = Khoa Kỹ thuật tài nguyên nước | "Giải thể đơn vị thành công" | Đúng như mong đợi |
| WB_UC1.10_03 | start → 1 → 2 → 3 → end | `id` = "id-khong-ton-tai" | Lỗi "Không tìm thấy đơn vị tổ chức" | Đúng như mong đợi |
| WB_UC1.10_04 | start → 1 → 2 → 4 → 5 → end | `id` = Trung tâm Tin học (đã giải thể) | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.10_05 | start → 1 → 2 → 4 → 6 → 7 → end | `id` = Bộ môn Tin học ứng dụng; `effectiveOn` = "14/02/2026", thiếu `decisionNo` | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" | Đúng như mong đợi |
| WB_UC1.10_07 | start → 1 → 2 → 4 → 6 → 8 → 9 → 10 → end | `id` = Khoa Môi trường (2 bộ môn); đủ `decisionNo`, `effectiveOn`; không có `newParentId` | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc" | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

*Kết luận C2:* bộ ca **{WB_UC1.10_01, WB_UC1.10_03, WB_UC1.10_04, WB_UC1.10_05, WB_UC1.10_07}** (5 ca) đạt C2 = 100%.

*Độ phức tạp V(G) và đường cơ sở* (nội dung ngoài slide, theo Pezze ch.12 "Path Testing"; tính trên đồ thị mục b, đếm cả đỉnh start, end): N = 13 đỉnh (start, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, "11,12,13", end), E = 16 cạnh → **V(G) = 16 − 13 + 2 = 5**; kiểm tra lại: 4 điểm quyết định (2, 4, 6, 9) + 1 = 5. Năm đường cơ sở chính là 5 ca của C2:

| Đường cơ sở | Đường đi | Cách có được | Cạnh mới | Ca |
|---|---|---|---|---|
| B1 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 13 → end | Đường cơ sở ban đầu (thành công) | – | WB_UC1.10_01 |
| B2 | start → 1 → 2 → 3 → end | Lật câu 2 của B1 | 2→3, 3→end | WB_UC1.10_03 |
| B3 | start → 1 → 2 → 4 → 5 → end | Lật câu 4 của B1 | 4→5, 5→end | WB_UC1.10_04 |
| B4 | start → 1 → 2 → 4 → 6 → 7 → end | Lật câu 6 của B1 | 6→7, 7→end | WB_UC1.10_05 |
| B5 | start → 1 → 2 → 4 → 6 → 8 → 9 → 10 → end | Lật câu 9 của B1 | 9→10, 10→end | WB_UC1.10_07 |

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 6 (`||`) tách thành **6a** `!body.decisionNo`, **6b** `!body.effectiveOn` (6a Đúng thì sang 7 luôn). Câu 9 (`&&`) tách thành **9a** `children.length > 0`, **9b** `!body.newParentId` (9a Sai thì sang 11 luôn).

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|Đ| n3[3]
    n2 -->|S| n4{4}
    n4 -->|Đ| n5[5]
    n4 -->|S| n6a{"6a: !decisionNo"}
    n6a -->|Đ| n7[7]
    n6a -->|S| n6b{"6b: !effectiveOn"}
    n6b -->|Đ| n7
    n6b -->|S| n8[8]
    n8 --> n9a{"9a: có con"}
    n9a -->|Đ| n9b{"9b: !newParentId"}
    n9a -->|S| n1113["11,12,13"]
    n9b -->|Đ| n10[10]
    n9b -->|S| n1113
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n10 --> E
    n1113 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* câu 6 (`||`): 6b chỉ được xét khi 6a Sai, nên thêm WB_UC1.10_06 (có số quyết định, thiếu ngày hiệu lực) để 6b = Đ. Câu 9 (`&&`): 9b chỉ được xét khi 9a Đúng; muốn 9a = Sai phải dùng đơn vị không có đơn vị con, nên thêm WB_UC1.10_02.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2 | `!unit` | WB_UC1.10_03 | WB_UC1.10_01, WB_UC1.10_02, WB_UC1.10_04, WB_UC1.10_05, WB_UC1.10_06, WB_UC1.10_07 |
| 4 | `unit.status !== "active"` | WB_UC1.10_04 | WB_UC1.10_01, WB_UC1.10_02, WB_UC1.10_05, WB_UC1.10_06, WB_UC1.10_07 |
| 6a | `!body.decisionNo` | WB_UC1.10_05 | WB_UC1.10_01, WB_UC1.10_02, WB_UC1.10_06, WB_UC1.10_07 |
| 6b | `!body.effectiveOn` | WB_UC1.10_06 | WB_UC1.10_01, WB_UC1.10_02, WB_UC1.10_07 |
| 9a | `children.length > 0` | WB_UC1.10_01, WB_UC1.10_07 | WB_UC1.10_02 |
| 9b | `!body.newParentId` | WB_UC1.10_07 | WB_UC1.10_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.10_01 | start → 1 → 2 → 4 → 6a → 6b → 8 → 9a → 9b → 11 → 12 → 13 → end | `id` = Khoa Môi trường (đang hoạt động, 2 bộ môn); `decisionNo` = "1250/QĐ-ĐHTL-TCCB-GT-2026", `effectiveOn` = "14/02/2026", `newParentId` = Khoa Kỹ thuật tài nguyên nước | "Giải thể đơn vị thành công" | Đúng như mong đợi |
| WB_UC1.10_02 | start → 1 → 2 → 4 → 6a → 6b → 8 → 9a → 11 → 12 → 13 → end | `id` = Bộ môn Tin học ứng dụng (không có đơn vị con); `decisionNo` = "1250/QĐ-ĐHTL-TCCB-GT-2026", `effectiveOn` = "14/02/2026" | "Giải thể đơn vị thành công" | Đúng như mong đợi |
| WB_UC1.10_03 | start → 1 → 2 → 3 → end | `id` = "id-khong-ton-tai" | Lỗi "Không tìm thấy đơn vị tổ chức" | Đúng như mong đợi |
| WB_UC1.10_04 | start → 1 → 2 → 4 → 5 → end | `id` = Trung tâm Tin học (đã giải thể) | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.10_05 | start → 1 → 2 → 4 → 6a → 7 → end | `id` = Bộ môn Tin học ứng dụng; `effectiveOn` = "14/02/2026", thiếu `decisionNo` | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" | Đúng như mong đợi |
| WB_UC1.10_06 | start → 1 → 2 → 4 → 6a → 6b → 7 → end | `id` = Bộ môn Tin học ứng dụng; `decisionNo` = "1250/QĐ-ĐHTL-TCCB-GT-2026", thiếu `effectiveOn` | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" | Đúng như mong đợi |
| WB_UC1.10_07 | start → 1 → 2 → 4 → 6a → 6b → 8 → 9a → 9b → 10 → end | `id` = Khoa Môi trường (2 bộ môn); đủ `decisionNo`, `effectiveOn`; không có `newParentId` | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc" | Đúng như mong đợi |

**Độ bao phủ C3 = 12/12 giá trị điều kiện con = 100%** (2, 4, 6a, 6b, 9a, 9b đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.10_01, WB_UC1.10_02, WB_UC1.10_03, WB_UC1.10_04, WB_UC1.10_05, WB_UC1.10_06, WB_UC1.10_07}** (7 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `id`, `body`; đỉnh `if` không def, không c-use, biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 4, 6, 8, 11 (`throw`) và 14 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `id`, `body` – def tham số |
| 2 | `const unit = await db.findUnit(id)` (câu 1) |
| 3 | `if (!unit)` (câu 2) |
| 4 | `throw new Error("Không tìm thấy đơn vị tổ chức")` (câu 3) |
| 5 | `if (unit.status !== "active")` (câu 4) |
| 6 | `throw new Error("Đơn vị này không còn hoạt động")` (câu 5) |
| 7 | `if (!body.decisionNo \|\| !body.effectiveOn)` (câu 6) |
| 8 | `throw new Error("Vui lòng nhập số và ngày hiệu lực …")` (câu 7) |
| 9 | `const children = await db.findActiveChildren(id)` (câu 8) |
| 10 | `if (children.length > 0 && !body.newParentId)` (câu 9) |
| 11 | `throw new Error("Vui lòng chọn đơn vị quản lý mới …")` (câu 10) |
| 12 | `await db.moveChildren(id, body.newParentId)` (câu 11) |
| 13 | `await db.updateStatus(id, "dissolved")` (câu 12) |
| 14 | `return { message: "Giải thể đơn vị thành công" }` (câu 13) |

```mermaid
flowchart TD
    n1["1: id, body"] --> n2["2: unit = findUnit(id)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!unit"| n4(["4: throw"])
    n3 -->|"~(!unit)"| n5{"5: Null"}
    n5 -->|"status ≠ active"| n6(["6: throw"])
    n5 -->|"~(status ≠ active)"| n7{"7: Null"}
    n7 -->|"!decisionNo OR !effectiveOn"| n8(["8: throw"])
    n7 -->|"~(!decisionNo OR !effectiveOn)"| n9["9: children = findActiveChildren(id)"]
    n9 --> n10{"10: Null"}
    n10 -->|"length > 0 AND !newParentId"| n11(["11: throw"])
    n10 -->|"~(length > 0 AND !newParentId)"| n12["12: moveChildren(id, body.newParentId)"]
    n12 --> n13["13: updateStatus(id, dissolved)"]
    n13 --> n14(["14: return"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {id, body} | {} |
| 2 | {unit} | {id} |
| 3 | {} | {} |
| 4 | {} | {} |
| 5 | {} | {} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {children} | {id} |
| 10 | {} | {} |
| 11 | {} | {} |
| 12 | {} | {id, body} |
| 13 | {} | {id} |
| 14 | {} | {} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `2→3`, `9→10`, `12→13`, `13→14` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (3, 4) | `!unit` | {unit} |
| (3, 5) | `~(!unit)` | {unit} |
| (5, 6) | `unit.status !== "active"` | {unit} |
| (5, 7) | `~(unit.status !== "active")` | {unit} |
| (7, 8) | `!body.decisionNo \|\| !body.effectiveOn` | {body} |
| (7, 9) | `~(!body.decisionNo \|\| !body.effectiveOn)` | {body} |
| (10, 11) | `children.length > 0 && !body.newParentId` | {children, body} |
| (10, 12) | `~(children.length > 0 && !body.newParentId)` | {children, body} |

*Các biến của hàm:* có **4 biến** – hai tham số `id`, `body` và hai biến cục bộ `unit`, `children`.

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | id | 1 | c-use đỉnh 2 | 1-2 |
| 2 | id | 1 | c-use đỉnh 9 | 1-2-3-5-7-9 |
| 3 | id | 1 | c-use đỉnh 12 | 1-2-3-5-7-9-10-12 |
| 4 | id | 1 | c-use đỉnh 13 | 1-2-3-5-7-9-10-12-13 |
| 5 | body | 1 | c-use đỉnh 12 | 1-2-3-5-7-9-10-12 |
| 6 | body | 1 | p-use cạnh (7, 8) | 1-2-3-5-7-8 |
| 7 | body | 1 | p-use cạnh (7, 9) | 1-2-3-5-7-9 |
| 8 | body | 1 | p-use cạnh (10, 11) | 1-2-3-5-7-9-10-11 |
| 9 | body | 1 | p-use cạnh (10, 12) | 1-2-3-5-7-9-10-12 |
| 10 | unit | 2 | p-use cạnh (3, 4) | 2-3-4 |
| 11 | unit | 2 | p-use cạnh (3, 5) | 2-3-5 |
| 12 | unit | 2 | p-use cạnh (5, 6) | 2-3-5-6 |
| 13 | unit | 2 | p-use cạnh (5, 7) | 2-3-5-7 |
| 14 | children | 9 | p-use cạnh (10, 11) | 9-10-11 |
| 15 | children | 9 | p-use cạnh (10, 12) | 9-10-12 |

Hàm không có vòng lặp và không biến nào bị gán lại sau lần gán đầu, nên mỗi cặp def – use chỉ có đúng một du-path và mọi du-path đều là def-clear. Không có bất thường dòng dữ liệu: mọi biến đều được gán trước khi dùng (`unit` gán ở 2 trước khi dùng ở cạnh ra của 3, 5; `children` gán ở 9 trước khi dùng ở cạnh ra của 10) và mọi def đều có ít nhất một use.

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-5-7-9-10-12-13-14 (giải thể thành công)
- **P2** = 1-2-3-4 (không tìm thấy đơn vị)
- **P3** = 1-2-3-5-6 (đơn vị không còn hoạt động)
- **P4** = 1-2-3-5-7-8 (thiếu số hoặc ngày hiệu lực của quyết định)
- **P5** = 1-2-3-5-7-9-10-11 (có đơn vị con nhưng chưa chọn đơn vị quản lý mới)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `id` | {P1}: P1 chứa 1-2 (def tại 1 → c-use tại 2) | {P1}: P1 chứa cả 4 du-path tới c-use ở đỉnh 2, 9, 12, 13 | không áp dụng – `id` không có p-use | {P1} |
| `body` | {P1}: P1 chứa 1-…-7-9 (tới cạnh (7, 9)) | {P1}: P1 chứa 1-…-10-12 (c-use duy nhất ở đỉnh 12) | {P1, P4, P5}: cạnh (7, 9) và (10, 12) ở P1, (7, 8) chỉ có ở P4, (10, 11) chỉ có ở P5 | {P1, P4, P5}: mỗi du-path của `body` nằm trong đúng một đường này |
| `unit` | {P1} (2-3-5) | không áp dụng – `unit` không có c-use (chỉ dùng trong điều kiện) | {P1, P2, P3}: (3, 5), (5, 7) ở P1; (3, 4) chỉ có ở P2; (5, 6) chỉ có ở P3 | {P1, P2, P3} |
| `children` | {P1} (9-10-12) | không áp dụng – không có c-use | {P1, P5}: (10, 12) ở P1, (10, 11) ở P5 | {P1, P5} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `~(!unit)` ∧ `unit.status === "active"` ∧ `body.decisionNo` ∧ `body.effectiveOn` ∧ `~(children.length > 0 && !body.newParentId)` | Khoa Môi trường (đang hoạt động, 2 bộ môn), đủ `decisionNo`, `effectiveOn`, có `newParentId` = Khoa Kỹ thuật tài nguyên nước |
| P2 | `!unit` | `id` không tồn tại (`id-khong-ton-tai`) |
| P3 | `~(!unit)` ∧ `unit.status !== "active"` | `id` = Trung tâm Tin học (đã giải thể) |
| P4 | `~(!unit)` ∧ `unit.status === "active"` ∧ `(!body.decisionNo \|\| !body.effectiveOn)` | Bộ môn Tin học ứng dụng, thiếu `decisionNo` |
| P5 | `~(!unit)` ∧ `unit.status === "active"` ∧ `body.decisionNo` ∧ `body.effectiveOn` ∧ `children.length > 0` ∧ `!body.newParentId` | Khoa Môi trường (2 bộ môn), đủ quyết định, không có `newParentId` |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.10_01 | P1 | `id` = Khoa Môi trường; `decisionNo` = "1250/QĐ-ĐHTL-TCCB-GT-2026", `effectiveOn` = "14/02/2026", `newParentId` = Khoa Kỹ thuật tài nguyên nước | "Giải thể đơn vị thành công" | Đúng như mong đợi | All-defs của cả 4 biến; All-c-uses của `id`, `body`; p-use (3, 5), (5, 7), (7, 9), (10, 12) |
| DF_UC1.10_02 | P2 | `id` = "id-khong-ton-tai" | Lỗi "Không tìm thấy đơn vị tổ chức" | Đúng như mong đợi | All-p-uses của `unit` (cạnh (3, 4)) |
| DF_UC1.10_03 | P3 | `id` = Trung tâm Tin học (đã giải thể) | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi | All-p-uses của `unit` (cạnh (5, 6)) |
| DF_UC1.10_04 | P4 | `id` = Bộ môn Tin học ứng dụng; `effectiveOn` = "14/02/2026", thiếu `decisionNo` | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định" | Đúng như mong đợi | All-p-uses của `body` (cạnh (7, 8)) |
| DF_UC1.10_05 | P5 | `id` = Khoa Môi trường (2 bộ môn); đủ `decisionNo`, `effectiveOn`; không có `newParentId` | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc" | Đúng như mong đợi | All-p-uses của `body`, `children` (cạnh (10, 11)) |

*Kết luận dòng dữ liệu:* bộ 5 ca **{DF_UC1.10_01 … DF_UC1.10_05}** (trùng WB_UC1.10_01, 03, 04, 05, 07) đạt **All-du-paths** cho cả 4 biến `id`, `body`, `unit`, `children`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

#### 5.4. Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `dissolveOrgUnit(id, body)`; mã kiểm thử nằm trong khối `describe("dissolveOrgUnit …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function dissolveOrgUnit(id, body) {
  const unit = await db.findUnit(id);                          // 1
  if (!unit)                                                   // 2
    throw new Error("Không tìm thấy đơn vị tổ chức");          // 3
  if (unit.status !== "active")                                // 4
    throw new Error("Đơn vị này không còn hoạt động");         // 5
  if (!body.decisionNo || !body.effectiveOn)                   // 6
    throw new Error("Vui lòng nhập số và ngày hiệu lực của quyết định"); // 7
  const children = await db.findActiveChildren(id);            // 8
  if (children.length > 0 && !body.newParentId)                // 9
    throw new Error("Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc"); // 10
  await db.moveChildren(id, body.newParentId);                 // 11
  await db.updateStatus(id, "dissolved");                      // 12
  return { message: "Giải thể đơn vị thành công" };            // 13
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm tham số `id`, `body` (`decisionNo`, `effectiveOn`, `newParentId`) và **giá trị do CSDL trả về** ở câu 1 (`db.findUnit`) và câu 8 (`db.findActiveChildren`); hai lời gọi này được thay bằng **stub** để test quyết định đơn vị có tồn tại không, trạng thái gì, có bao nhiêu đơn vị con. *Đầu ra của đơn vị* là giá trị `return` ở câu 13 hoặc lỗi `throw` ở câu 3, 5, 7, 10; ngoài ra kiểm tra **tác dụng phụ** – câu 11 `db.moveChildren` (chuyển đơn vị con) và câu 12 `db.updateStatus` (đổi trạng thái) có được gọi, với tham số nào. Hai lời gọi ghi này cũng là stub (do `vi.mock` tự sinh, mặc định không làm gì) nên test chỉ cần kiểm tra chúng có được gọi hay không.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 2 `if (!unit)` | Đ | Stub `findUnit` → `undefined` | Câu 3: lỗi "Không tìm thấy đơn vị tổ chức"; `updateStatus` không được gọi | UT_03 |
| | S | Stub `findUnit` → đơn vị có | (đi tiếp câu 4) | UT_01, 02, 04–07 |
| Câu 4 `unit.status !== "active"` | Đ | Stub `findUnit` → đơn vị `status: "dissolved"` | Câu 5: lỗi "Đơn vị này không còn hoạt động"; `updateStatus` không được gọi | UT_04 |
| | S | Stub `findUnit` → đơn vị `status: "active"` | (đi tiếp câu 6) | UT_01, 02, 05, 06, 07 |
| Câu 6 `!body.decisionNo` (6a) | Đ | `body` không có `decisionNo` | Câu 7: lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định"; `updateStatus` không được gọi | UT_05 |
| Câu 6 `!body.effectiveOn` (6b) | Đ (6a S) | `body` có `decisionNo`, không có `effectiveOn` | Như câu 7 ở trên | UT_06 |
| | S (6a S) | `body` có đủ `decisionNo`, `effectiveOn` | (đi tiếp câu 8) | UT_01, 02, 07 |
| Câu 9 `children.length > 0` (9a) | S | Stub `findActiveChildren` → `[]` | Câu 11–13: `updateStatus(id, "dissolved")` được gọi; trả về "Giải thể đơn vị thành công" | UT_02 |
| Câu 9 `!body.newParentId` (9b) | Đ (9a Đ) | Stub `findActiveChildren` → 2 bộ môn; `body` không có `newParentId` | Câu 10: lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc"; `moveChildren`, `updateStatus` không được gọi | UT_07 |
| | S (9a Đ) | Stub `findActiveChildren` → 2 bộ môn; `newParentId` = Khoa TNN | Câu 11–13: `moveChildren(id, newParentId)`, `updateStatus(id, "dissolved")` được gọi; trả về "Giải thể đơn vị thành công" | UT_01 |

Bảy ca trên trùng với 7 ca hộp trắng WB_UC1.10_01–07 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Các ca UT_03–06 dừng trước câu 8 nên không cần stub `findActiveChildren`.

*Thông báo mong đợi:* thông báo lỗi trong cột *Đầu ra mong đợi* là thông báo **của máy chủ** theo RB7 của đặc tả UC 1.10 (ví dụ UT_UC1.10_05, 06 mong đợi "Vui lòng nhập số và ngày hiệu lực của quyết định"), không phải thông báo giao diện của ca hộp đen tương ứng ("Số quyết định không được để trống", "Ngày hiệu lực không được để trống") – thông báo giao diện do biểu mẫu hiển thị trước khi gọi hàm.

*Phạm vi đơn vị:* theo RB7, hàm `dissolveOrgUnit` chỉ chuyển đơn vị con (câu 11) và đổi trạng thái đơn vị (câu 12). Việc cập nhật hợp đồng ("Hết hiệu lực", "Chưa hợp đồng"), trạng thái làm việc ("Đang chờ xét") và xóa liên kết đơn vị công tác của nhân sự do hàm khác của phân hệ Hồ sơ nhân sự đảm nhận, nằm ngoài đơn vị kiểm thử, nên các ca thành công (UT_UC1.10_01, 02) **không** kiểm tra phần nhân sự / hợp đồng trong đầu ra của TC_UC1.10_22, 36.

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.10 (cột *Dữ liệu kiểm thử* và bộ D: Số quyết định `1250/QĐ-ĐHTL-TCCB-GT-2026`, Ngày hiệu lực `14/02/2026`); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.10_01–07). Mỗi ca hộp đen được chuyển thành tham số và giá trị stub: đơn vị được chọn → `id` + giá trị `findUnit` trả về; Số quyết định, Ngày hiệu lực → `body.decisionNo`, `body.effectiveOn` (để trống thì bỏ khỏi `body`); đơn vị con trực thuộc → giá trị `findActiveChildren` trả về; Đơn vị cha mới → `body.newParentId`. Hàm `dissolveOrgUnit` chỉ kiểm tra *có hay không* Số quyết định và Ngày hiệu lực, còn loại ký tự, độ dài, định dạng ngày (X2–X4), File, Lý do (X5, X6), danh sách Đơn vị cha mới (X8-R2) và chức vụ quản lý (X1-N3) được kiểm tra ở biểu mẫu / lớp nghiệp vụ trước khi gọi hàm, nên các ca hộp đen TC_UC1.10_05–07, 09–16, 18–21, 23–35 không có ca đơn vị tương ứng ở đây; TC_UC1.10_03 (nhấn "Hủy") không gọi hàm; TC_UC1.10_02 (đơn vị đã sáp nhập) đi cùng nhánh câu 4 Đúng với TC_UC1.10_01 nên không thêm ca. Ca "đơn vị không tồn tại" không xảy ra được từ giao diện (chỉ chọn được đơn vị có trên cây) nên không có ca hộp đen; dữ liệu ca này **bổ sung từ hộp trắng** để đủ C1, C2, C3.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số `id`, `body`) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.10_01 | WB_UC1.10_01 (P1) | TC_UC1.10_36 | `id` = `u-mt` (Khoa Môi trường); `body` = `{ ...QD, newParentId: "u-tnn" }` (Khoa Kỹ thuật tài nguyên nước) | `findUnit` → Khoa Môi trường (`active`); `findActiveChildren` → `[bm-1, bm-2]` | Trả về `{ message: "Giải thể đơn vị thành công" }`; `moveChildren("u-mt", "u-tnn")`; `updateStatus("u-mt", "dissolved")` | Đạt |
| UT_UC1.10_02 | WB_UC1.10_02 (P1, 9a S) | TC_UC1.10_22 | `id` = `u-tud` (Bộ môn Tin học ứng dụng); `body` = `QD` | `findUnit` → Bộ môn Tin học ứng dụng (`active`); `findActiveChildren` → `[]` | Trả về `{ message: "Giải thể đơn vị thành công" }`; `updateStatus("u-tud", "dissolved")` (không kiểm tra cập nhật nhân sự / hợp đồng – ngoài đơn vị) | Đạt |
| UT_UC1.10_03 | WB_UC1.10_03 (P2) | – (bổ sung từ hộp trắng) | `id` = `id-khong-ton-tai`; `body` = `QD` | `findUnit` → `undefined` | Lỗi "Không tìm thấy đơn vị tổ chức"; `updateStatus` không được gọi | Đạt |
| UT_UC1.10_04 | WB_UC1.10_04 (P3) | TC_UC1.10_01 | `id` = `u-tth` (Trung tâm Tin học); `body` = `QD` | `findUnit` → đơn vị `status: "dissolved"` | Lỗi "Đơn vị này không còn hoạt động"; `updateStatus` không được gọi | Đạt |
| UT_UC1.10_05 | WB_UC1.10_05 (P4, 6a Đ) | TC_UC1.10_08 | `id` = `u-tud`; `body` = `{ effectiveOn: "14/02/2026" }` (Số quyết định để trống) | `findUnit` → Bộ môn Tin học ứng dụng (`active`) | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định"; `updateStatus` không được gọi | Đạt |
| UT_UC1.10_06 | WB_UC1.10_06 (P4, 6b Đ) | TC_UC1.10_04 | `id` = `u-tud`; `body` = `{ decisionNo: "1250/QĐ-ĐHTL-TCCB-GT-2026" }` (Ngày hiệu lực để trống) | `findUnit` → Bộ môn Tin học ứng dụng (`active`) | Lỗi "Vui lòng nhập số và ngày hiệu lực của quyết định"; `updateStatus` không được gọi | Đạt |
| UT_UC1.10_07 | WB_UC1.10_07 (P5) | TC_UC1.10_17 | `id` = `u-mt`; `body` = `QD` (không có `newParentId`) | `findUnit` → Khoa Môi trường (`active`); `findActiveChildren` → `[bm-1, bm-2]` | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc"; `moveChildren`, `updateStatus` không được gọi | Đạt |

**d) Mã kiểm thử**

```ts
describe("dissolveOrgUnit – UC 1.10 Giải thể đơn vị tổ chức", () => {
  // Quyết định đầy đủ lấy từ bộ D của bảng ca kiểm thử hộp đen UC 1.10
  const QD = { decisionNo: "1250/QĐ-ĐHTL-TCCB-GT-2026", effectiveOn: "14/02/2026" };

  test("UT_UC1.10_01 Test_DissolveOrgUnit_CoDonViConVaChonDonViMoi_GiaiTheThanhCong", async () => {
    // Dữ liệu: TC_UC1.10_36
    givenUnits(KHOA_MT);
    vi.mocked(db.findActiveChildren).mockResolvedValue([{ id: "bm-1" }, { id: "bm-2" }]);

    const res = await dissolveOrgUnit(KHOA_MT.id, { ...QD, newParentId: KHOA_TNN.id });

    expect(res).toEqual({ message: "Giải thể đơn vị thành công" });
    expect(db.moveChildren).toHaveBeenCalledWith(KHOA_MT.id, KHOA_TNN.id);
    expect(db.updateStatus).toHaveBeenCalledWith(KHOA_MT.id, "dissolved");
  });

  test("UT_UC1.10_02 Test_DissolveOrgUnit_KhongCoDonViCon_GiaiTheThanhCong", async () => {
    // Dữ liệu: TC_UC1.10_22
    givenUnits(BM_TIN_UD);
    vi.mocked(db.findActiveChildren).mockResolvedValue([]);

    const res = await dissolveOrgUnit(BM_TIN_UD.id, QD);

    expect(res).toEqual({ message: "Giải thể đơn vị thành công" });
    expect(db.updateStatus).toHaveBeenCalledWith(BM_TIN_UD.id, "dissolved");
  });

  test("UT_UC1.10_03 Test_DissolveOrgUnit_KhongTimThayDonVi_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.10_03): giao diện chỉ chọn được đơn vị có trên cây
    givenUnits();

    await expect(dissolveOrgUnit("id-khong-ton-tai", QD)).rejects.toThrow("Không tìm thấy đơn vị tổ chức");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.10_04 Test_DissolveOrgUnit_DonViDaGiaiThe_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.10_01
    givenUnits(TT_TIN_HOC);

    await expect(dissolveOrgUnit(TT_TIN_HOC.id, QD)).rejects.toThrow("Đơn vị này không còn hoạt động");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.10_05 Test_DissolveOrgUnit_ThieuSoQuyetDinh_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.10_08 (Số quyết định để trống)
    givenUnits(BM_TIN_UD);

    await expect(dissolveOrgUnit(BM_TIN_UD.id, { effectiveOn: QD.effectiveOn }))
      .rejects.toThrow("Vui lòng nhập số và ngày hiệu lực của quyết định");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.10_06 Test_DissolveOrgUnit_ThieuNgayHieuLuc_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.10_04 (Ngày hiệu lực để trống)
    givenUnits(BM_TIN_UD);

    await expect(dissolveOrgUnit(BM_TIN_UD.id, { decisionNo: QD.decisionNo }))
      .rejects.toThrow("Vui lòng nhập số và ngày hiệu lực của quyết định");
    expect(db.updateStatus).not.toHaveBeenCalled();
  });

  test("UT_UC1.10_07 Test_DissolveOrgUnit_CoDonViConNhungChuaChonDonViMoi_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.10_17
    givenUnits(KHOA_MT);
    vi.mocked(db.findActiveChildren).mockResolvedValue([{ id: "bm-1" }, { id: "bm-2" }]);

    await expect(dissolveOrgUnit(KHOA_MT.id, QD))
      .rejects.toThrow("Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc");
    expect(db.moveChildren).not.toHaveBeenCalled();
    expect(db.updateStatus).not.toHaveBeenCalled();
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Đầu vào* và *Giá trị stub*: hằng `QD` khai báo một lần ở đầu khối `describe` là quyết định đầy đủ lấy từ bộ D của bảng ca hộp đen (6a Sai, 6b Sai), ca nào cần lật câu 6 thì tự viết `body` thiếu một trường như ca hộp đen tương ứng; `givenUnits(...)` quy định `db.findUnit` trả về đơn vị nào (quyết định câu 2, 4); `vi.mocked(db.findActiveChildren).mockResolvedValue(...)` quy định số đơn vị con (quyết định 9a); có hay không `newParentId` trong `body` quyết định 9b.
- **Act** (thực hiện) ← tên đơn vị: gọi `await dissolveOrgUnit(id, body)`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: thông báo thành công kiểm tra bằng `expect(res).toEqual({ message: … })`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc ghi CSDL ở câu 11, 12 kiểm tra bằng `toHaveBeenCalledWith(...)` / `not.toHaveBeenCalled()`.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.10_01 | Dữ liệu TC_UC1.10_36: `givenUnits(KHOA_MT)` → câu 2, 4 Sai; `findActiveChildren` → 2 bộ môn → 9a Đúng; `body` = `{ ...QD, newParentId: KHOA_TNN.id }` → 6 Sai, 9b Sai | `dissolveOrgUnit(KHOA_MT.id, …)` | `res` đúng thông báo câu 13; `moveChildren` gọi với `(KHOA_MT.id, KHOA_TNN.id)` (câu 11); `updateStatus` gọi với `(KHOA_MT.id, "dissolved")` (câu 12) |
| UT_UC1.10_02 | Dữ liệu TC_UC1.10_22: `givenUnits(BM_TIN_UD)`; `findActiveChildren` → `[]` → 9a Sai | `dissolveOrgUnit(BM_TIN_UD.id, QD)` | `res` đúng thông báo câu 13; `updateStatus` gọi với `(BM_TIN_UD.id, "dissolved")` |
| UT_UC1.10_03 | `givenUnits()` rỗng → `findUnit` trả `undefined` → câu 2 Đúng | `dissolveOrgUnit("id-khong-ton-tai", QD)` | `rejects.toThrow` đúng thông báo câu 3; `updateStatus` không được gọi |
| UT_UC1.10_04 | Dữ liệu TC_UC1.10_01: `givenUnits(TT_TIN_HOC)` (`dissolved`) → câu 4 Đúng | `dissolveOrgUnit(TT_TIN_HOC.id, QD)` | `rejects.toThrow` đúng thông báo câu 5; `updateStatus` không được gọi |
| UT_UC1.10_05 | Dữ liệu TC_UC1.10_08: `givenUnits(BM_TIN_UD)`; `body` thiếu `decisionNo` → 6a Đúng | `dissolveOrgUnit(BM_TIN_UD.id, { effectiveOn })` | `rejects.toThrow` đúng thông báo câu 7; `updateStatus` không được gọi |
| UT_UC1.10_06 | Dữ liệu TC_UC1.10_04: `givenUnits(BM_TIN_UD)`; `body` có `decisionNo`, thiếu `effectiveOn` → 6a Sai, 6b Đúng | `dissolveOrgUnit(BM_TIN_UD.id, { decisionNo })` | Như UT_UC1.10_05 |
| UT_UC1.10_07 | Dữ liệu TC_UC1.10_17: `givenUnits(KHOA_MT)`; `findActiveChildren` → 2 bộ môn → 9a Đúng; `body` = `QD` (không có `newParentId`) → 9b Đúng | `dissolveOrgUnit(KHOA_MT.id, QD)` | `rejects.toThrow` đúng thông báo câu 10; `moveChildren`, `updateStatus` không được gọi |

#### 5.5. Kiểm thử tự động

**Kiểm thử bằng Playwright:** 36 ca kiểm thử hộp đen, mỗi ca một `test(...)` mang đúng mã ca. Kết quả chạy thực tế: **26 đạt / 10 không đạt**.

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.10_01 | Đơn vị đã giải thể | Đơn vị: `Trung tâm Tin học` (Giải thể) | Chức năng "Giải thể đơn vị" bị vô hiệu hóa; báo "Đơn vị này không còn hoạt động"; không mở biểu mẫu. | `TC_UC1.10_01` (mục b) |
| TC_UC1.10_02 | Đơn vị đã sáp nhập | Đơn vị: `Phòng Quản trị` (Sáp nhập) | Như TC_UC1.10_01. | `TC_UC1.10_02` (mục b) |
| TC_UC1.10_03 | Nhấn "Hủy" trên biểu mẫu | Bộ D | Quay lại sơ đồ cơ cấu tổ chức; `Bộ môn Tin học ứng dụng` vẫn "Đang hoạt động", nhân sự không đổi. | `TC_UC1.10_03` (mục b) |
| TC_UC1.10_04 | Ngày hiệu lực để trống | Ngày hiệu lực: *(trống)* | Báo "Ngày hiệu lực không được để trống"; đánh dấu trường; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_04` (mục b) |
| TC_UC1.10_05 | Ngày hiệu lực sai định dạng | Ngày hiệu lực: `14-02-2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_05` (mục b) |
| TC_UC1.10_06 | Ngày hiệu lực ngày 00 (min-) | Ngày hiệu lực: `00/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_06` (mục b) |
| TC_UC1.10_07 | Ngày hiệu lực 29/02/2026 (max+) | Ngày hiệu lực: `29/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_07` (mục b) |
| TC_UC1.10_08 | Số quyết định để trống | Số quyết định: *(trống)* | Báo "Số quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_08` (mục b) |
| TC_UC1.10_09 | Số quyết định có ký tự đặc biệt | Số quyết định: `1250/QĐ-ĐHTL#2026` | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_09` (mục b) |
| TC_UC1.10_10 | Số quyết định 51 ký tự (max+) | Số quyết định: `1250/QĐ-ĐHTL-TCCB-GT-2026` + `X×26` | Báo "Số quyết định không được vượt quá 50 ký tự"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_10` (mục b) |
| TC_UC1.10_11 | Ngày quyết định để trống | Ngày quyết định: *(trống)* | Báo "Ngày quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_11` (mục b) |
| TC_UC1.10_12 | Ngày quyết định sai định dạng | Ngày quyết định: `16-01-2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_12` (mục b) |
| TC_UC1.10_13 | Ngày quyết định ngày 00 (min-) | Ngày quyết định: `00/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_13` (mục b) |
| TC_UC1.10_14 | Ngày quyết định 32/01/2026 (max+) | Ngày quyết định: `32/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_14` (mục b) |
| TC_UC1.10_15 | Chưa đính kèm file quyết định | File: *(không đính kèm)* | Báo "Vui lòng đính kèm file quyết định"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_15` (mục b) |
| TC_UC1.10_16 | Chưa chọn lý do | Lý do: *(chưa chọn)* | Báo "Vui lòng chọn lý do giải thể"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.10_16` (mục b) |
| TC_UC1.10_17 | Tùy chọn B nhưng chưa chọn đơn vị cha mới | Đơn vị: `Khoa Môi trường`; Phương án: `Tùy chọn B`; Đơn vị cha mới: *(trống)* | Báo "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."; `Khoa Môi trường` và 2 bộ môn vẫn "Đang hoạt động". | `TC_UC1.10_17` (mục b) |
| TC_UC1.10_18 | Tìm đơn vị đã giải thể trong danh sách đơn vị cha mới | Đơn vị: `Khoa Môi trường`, `Tùy chọn B`; tìm: `Trung tâm Tin học` | `Trung tâm Tin học` không có trong danh sách, không chọn được. | `TC_UC1.10_18` (mục b) |
| TC_UC1.10_19 | Tìm đơn vị nút trong danh sách đơn vị cha mới | Tìm: `Phòng thí nghiệm Phần mềm` | `Phòng thí nghiệm Phần mềm` không có trong danh sách, không chọn được. | `TC_UC1.10_19` (mục b) |
| TC_UC1.10_20 | Tìm chính đơn vị cần giải thể trong danh sách đơn vị cha mới | Tìm: `Khoa Môi trường` | `Khoa Môi trường` (và 2 bộ môn trực thuộc) không có trong danh sách, không chọn được. | `TC_UC1.10_20` (mục b) |
| TC_UC1.10_21 | Đơn vị còn nhân sự giữ chức vụ quản lý | Đơn vị: `Khoa Lý luận chính trị` (có "Trưởng khoa") | Báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể."; đơn vị và nhân sự không đổi. | `TC_UC1.10_21` (mục b) |
| TC_UC1.10_22 | Giải thể thành công – giá trị danh nghĩa | Bộ D | Báo "Giải thể thành công"; `Bộ môn Tin học ứng dụng` "Giải thể"; 2 nhân sự: hợp đồng "Hết hiệu lực", "Chưa hợp đồng", "Đang chờ xét", mất liên kết đơn vị công tác; lịch sử lưu đúng Số QĐ, Ngày QĐ, Ngày hiệu lực đã nhập. | `TC_UC1.10_22` (mục b) |
| TC_UC1.10_23 | Ngày hiệu lực 01/02/2026 (min) | Ngày hiệu lực: `01/02/2026` | Như TC_UC1.10_22. | `TC_UC1.10_23` (mục b) |
| TC_UC1.10_24 | Ngày hiệu lực 02/02/2026 (min+) | Ngày hiệu lực: `02/02/2026` | Như TC_UC1.10_22. | `TC_UC1.10_24` (mục b) |
| TC_UC1.10_25 | Ngày hiệu lực 27/02/2026 (max-) | Ngày hiệu lực: `27/02/2026` | Như TC_UC1.10_22. | `TC_UC1.10_25` (mục b) |
| TC_UC1.10_26 | Ngày hiệu lực 28/02/2026 (max) | Ngày hiệu lực: `28/02/2026` | Như TC_UC1.10_22. | `TC_UC1.10_26` (mục b) |
| TC_UC1.10_27 | Số quyết định 1 ký tự (min) | Số quyết định: `7` | Như TC_UC1.10_22; lịch sử lưu Số QĐ `7`. | `TC_UC1.10_27` (mục b) |
| TC_UC1.10_28 | Số quyết định 2 ký tự (min+) | Số quyết định: `75` | Như TC_UC1.10_22; lịch sử lưu Số QĐ `75`. | `TC_UC1.10_28` (mục b) |
| TC_UC1.10_29 | Số quyết định 49 ký tự (max-) | Số quyết định: `1250/QĐ-ĐHTL-TCCB-GT-2026` + `X×24` | Như TC_UC1.10_22; lịch sử lưu đủ 49 ký tự. | `TC_UC1.10_29` (mục b) |
| TC_UC1.10_30 | Số quyết định 50 ký tự (max) | Số quyết định: `1250/QĐ-ĐHTL-TCCB-GT-2026` + `X×25` | Như TC_UC1.10_22; lịch sử lưu đủ 50 ký tự. | `TC_UC1.10_30` (mục b) |
| TC_UC1.10_31 | Ngày quyết định 01/01/2026 (min) | Ngày quyết định: `01/01/2026` | Như TC_UC1.10_22. | `TC_UC1.10_31` (mục b) |
| TC_UC1.10_32 | Ngày quyết định 02/01/2026 (min+) | Ngày quyết định: `02/01/2026` | Như TC_UC1.10_22. | `TC_UC1.10_32` (mục b) |
| TC_UC1.10_33 | Ngày quyết định 30/01/2026 (max-) | Ngày quyết định: `30/01/2026` | Như TC_UC1.10_22. | `TC_UC1.10_33` (mục b) |
| TC_UC1.10_34 | Ngày quyết định 31/01/2026 (max) | Ngày quyết định: `31/01/2026` | Như TC_UC1.10_22. | `TC_UC1.10_34` (mục b) |
| TC_UC1.10_35 | Giải thể đơn vị có đơn vị con – Tùy chọn A | Đơn vị: `Khoa Môi trường`; Phương án: `Tùy chọn A`; Lý do: `Tái cơ cấu` | Báo "Giải thể thành công"; `Khoa Môi trường` và 2 bộ môn trực thuộc đều "Giải thể"; nhân sự của khoa và 2 bộ môn được cập nhật như TC_UC1.10_22. | `TC_UC1.10_35` (mục b) |
| TC_UC1.10_36 | Giải thể đơn vị có đơn vị con – Tùy chọn B | Đơn vị: `Khoa Môi trường`; Phương án: `Tùy chọn B`; Đơn vị cha mới: `Khoa Kỹ thuật tài nguyên nước`; Lý do: `Khác` | Báo "Giải thể thành công"; `Khoa Môi trường` "Giải thể"; 2 bộ môn vẫn "Đang hoạt động", hiển thị dưới `Khoa Kỹ thuật tài nguyên nước` trên cây. | `TC_UC1.10_36` (mục b) |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.10: GIẢI THỂ ĐƠN VỊ TỔ CHỨC NHÂN SỰ (Nguyễn Hải Ninh)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.10_01 … TC_UC1.10_36.
import type { Page } from "@playwright/test";
import { invalidField, expect, expectMessage, isoDate, loginOk, test } from "./support/fixtures";
import {
  type StatusForm,
  fillStatusForm,
  lastEvent,
  openUnit,
  resetOrgStatusData,
  searchUnitOptions,
  staffRow,
  statusDialog,
  submitStatusForm,
  unitStatus,
} from "./support/org-status";

const TITLE = "Giải thể đơn vị";
const UNIT = { name: "Bộ môn Tin học ứng dụng", code: "BM-THUD", staff: ["CB2026001", "CB2026002"] };
const X = (n: number) => "X".repeat(n);
const QD = "1250/QĐ-ĐHTL-TCCB-GT-2026"; // 25 ký tự
/** Bộ D – dữ liệu chuẩn. */
const D: StatusForm = {
  effectiveOn: "14/02/2026",
  decisionNo: QD,
  decisionOn: "16/01/2026",
  file: "QD_1250_GiaiThe.pdf",
  reason: "Giải thể",
};
const NEW_PARENT_PH = "Chọn đơn vị quản lý mới...";

const MSG = {
  inactive: "Đơn vị này không còn hoạt động",
  effEmpty: "Ngày hiệu lực không được để trống",
  effInvalid: "Ngày hiệu lực không hợp lệ",
  noEmpty: "Số quyết định không được để trống",
  noChars: "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -",
  noLong: "Số quyết định không được vượt quá 50 ký tự",
  decEmpty: "Ngày quyết định không được để trống",
  decInvalid: "Ngày quyết định không hợp lệ",
  file: "Vui lòng đính kèm file quyết định",
  reason: "Vui lòng chọn lý do giải thể",
  newParent: "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể.",
  manager: "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể.",
  success: "Giải thể thành công",
};

/** Bước 1: chọn đơn vị trên sơ đồ, chọn chức năng "Giải thể đơn vị". */
async function openDissolve(page: Page, unitName: string) {
  await openUnit(page, unitName);
  await page.getByRole("button", { name: "Giải thể", exact: true }).click();
  await expect(statusDialog(page, TITLE)).toBeVisible();
}

/** Nhân sự của đơn vị bị giải thể: hợp đồng "Hết hiệu lực", "Chưa hợp đồng", "Đang chờ xét", mất đơn vị. */
async function expectStaffReleased(codes: readonly string[]) {
  for (const code of codes) {
    const s = await staffRow(code);
    expect(s.contracts, `${code}: hợp đồng "Hết hiệu lực"`).toBe("expired");
    expect(s.contract_status, `${code}: "Chưa hợp đồng"`).toBe("none");
    expect(s.work_status, `${code}: "Đang chờ xét"`).toBe("pending");
    expect(s.unit, `${code}: mất liên kết đơn vị công tác`).toBeNull();
  }
}

async function expectUnchanged(code = UNIT.code, staff: readonly string[] = UNIT.staff) {
  expect((await unitStatus(code)).status, "đơn vị vẫn Đang hoạt động").toBe("active");
  for (const s of staff) {
    const row = await staffRow(s);
    expect(row.work_status, `${s} không đổi`).toBe("working");
    expect(row.contracts).toBe("valid");
  }
}

test.describe("UC 1.10 – Giải thể đơn vị tổ chức nhân sự", () => {
  test.beforeEach(async ({ page }) => {
    await resetOrgStatusData(); // CSDL được khôi phục về trạng thái có sẵn
    await loginOk(page, "CB001");
  });

  // ------------------------------------------------------------------ R1: đơn vị không còn hoạt động
  for (const [id, title, unit] of [
    ["TC_UC1.10_01", "Đơn vị đã giải thể", "Trung tâm Tin học"],
    ["TC_UC1.10_02", "Đơn vị đã sáp nhập", "Phòng Quản trị"],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openUnit(page, unit);
      await expect(page.getByRole("button", { name: "Giải thể", exact: true }), "chức năng bị vô hiệu hóa").toBeDisabled();
      await expectMessage(page, MSG.inactive);
      await expect(statusDialog(page, TITLE), "không mở biểu mẫu").toBeHidden();
    });
  }

  test("TC_UC1.10_03 – Nhấn \"Hủy\" trên biểu mẫu", async ({ page }) => {
    await openDissolve(page, UNIT.name);
    await fillStatusForm(page, TITLE, D);
    await statusDialog(page, TITLE).getByRole("button", { name: "Hủy" }).click();
    await expect(statusDialog(page, TITLE)).toBeHidden();
    await expect(page, "quay lại sơ đồ cơ cấu tổ chức").toHaveURL(/\/org-units\/?$/);
    await expectUnchanged();
  });

  // ------------------------------------------------------------------ R2–R7: một trường sai
  const invalid: Array<[string, string, Partial<StatusForm>, string]> = [
    ["TC_UC1.10_04", "Ngày hiệu lực để trống", { effectiveOn: "" }, MSG.effEmpty],
    ["TC_UC1.10_05", "Ngày hiệu lực sai định dạng", { effectiveOn: "14-02-2026" }, MSG.effInvalid],
    ["TC_UC1.10_06", "Ngày hiệu lực ngày 00 (min-)", { effectiveOn: "00/02/2026" }, MSG.effInvalid],
    ["TC_UC1.10_07", "Ngày hiệu lực 29/02/2026 (max+)", { effectiveOn: "29/02/2026" }, MSG.effInvalid],
    ["TC_UC1.10_08", "Số quyết định để trống", { decisionNo: "" }, MSG.noEmpty],
    ["TC_UC1.10_09", "Số quyết định có ký tự đặc biệt", { decisionNo: "1250/QĐ-ĐHTL#2026" }, MSG.noChars],
    ["TC_UC1.10_10", "Số quyết định 51 ký tự (max+)", { decisionNo: QD + X(26) }, MSG.noLong],
    ["TC_UC1.10_11", "Ngày quyết định để trống", { decisionOn: "" }, MSG.decEmpty],
    ["TC_UC1.10_12", "Ngày quyết định sai định dạng", { decisionOn: "16-01-2026" }, MSG.decInvalid],
    ["TC_UC1.10_13", "Ngày quyết định ngày 00 (min-)", { decisionOn: "00/01/2026" }, MSG.decInvalid],
    ["TC_UC1.10_14", "Ngày quyết định 32/01/2026 (max+)", { decisionOn: "32/01/2026" }, MSG.decInvalid],
    ["TC_UC1.10_15", "Chưa đính kèm file quyết định", { file: null }, MSG.file],
    ["TC_UC1.10_16", "Chưa chọn lý do", { reason: null }, MSG.reason],
  ];
  for (const [id, title, change, message] of invalid) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openDissolve(page, UNIT.name);
      await fillStatusForm(page, TITLE, { ...D, ...change });
      await submitStatusForm(page, TITLE);
      await expectMessage(page, message);
      if (id === "TC_UC1.10_04") {
        await expect.soft(invalidField(page, 'input[name="effectiveOn"]'), "đánh dấu trường Ngày hiệu lực").toHaveCount(1);
      }
      await expect(statusDialog(page, TITLE)).toBeVisible();
      await expectUnchanged();
    });
  }

  test("TC_UC1.10_17 – Tùy chọn B nhưng chưa chọn đơn vị cha mới", async ({ page }) => {
    await openDissolve(page, "Khoa Môi trường");
    await fillStatusForm(page, TITLE, { ...D, childAction: "B", newParent: null });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.newParent);
    await expectUnchanged("K_MT", ["CB2026003", "CB2026004"]);
    for (const c of ["BM-KTMT", "BM-QLMT"]) expect((await unitStatus(c)).status).toBe("active");
  });

  // ------------------------------------------------------------------ Danh sách đơn vị cha mới (Tùy chọn B)
  const searches: Array<[string, string, string[]]> = [
    ["TC_UC1.10_18", "Tìm đơn vị đã giải thể trong danh sách đơn vị cha mới", ["Trung tâm Tin học"]],
    ["TC_UC1.10_19", "Tìm đơn vị nút trong danh sách đơn vị cha mới", ["Phòng thí nghiệm Phần mềm"]],
    [
      "TC_UC1.10_20",
      "Tìm chính đơn vị cần giải thể trong danh sách đơn vị cha mới",
      ["Khoa Môi trường", "Bộ môn Kỹ thuật môi trường", "Bộ môn Quản lý môi trường"],
    ],
  ];
  for (const [id, title, names] of searches) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openDissolve(page, "Khoa Môi trường");
      await statusDialog(page, TITLE).locator("#child-reassign").click();
      for (const name of names) {
        const options = await searchUnitOptions(page, NEW_PARENT_PH, name);
        expect.soft(options, `"${name}" không có trong danh sách, không chọn được`).not.toContain(name);
      }
    });
  }

  test("TC_UC1.10_21 – Đơn vị còn nhân sự giữ chức vụ quản lý", async ({ page }) => {
    await openDissolve(page, "Khoa Lý luận chính trị");
    await fillStatusForm(page, TITLE, D);
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.manager);
    await expectUnchanged("K_LLD", ["CB2026005"]);
  });

  // ------------------------------------------------------------------ R8: giải thể thành công
  const ok: Array<[string, string, Partial<StatusForm>]> = [
    ["TC_UC1.10_22", "Giải thể thành công – giá trị danh nghĩa", {}],
    ["TC_UC1.10_23", "Ngày hiệu lực 01/02/2026 (min)", { effectiveOn: "01/02/2026" }],
    ["TC_UC1.10_24", "Ngày hiệu lực 02/02/2026 (min+)", { effectiveOn: "02/02/2026" }],
    ["TC_UC1.10_25", "Ngày hiệu lực 27/02/2026 (max-)", { effectiveOn: "27/02/2026" }],
    ["TC_UC1.10_26", "Ngày hiệu lực 28/02/2026 (max)", { effectiveOn: "28/02/2026" }],
    ["TC_UC1.10_27", "Số quyết định 1 ký tự (min)", { decisionNo: "7" }],
    ["TC_UC1.10_28", "Số quyết định 2 ký tự (min+)", { decisionNo: "75" }],
    ["TC_UC1.10_29", "Số quyết định 49 ký tự (max-)", { decisionNo: QD + X(24) }],
    ["TC_UC1.10_30", "Số quyết định 50 ký tự (max)", { decisionNo: QD + X(25) }],
    ["TC_UC1.10_31", "Ngày quyết định 01/01/2026 (min)", { decisionOn: "01/01/2026" }],
    ["TC_UC1.10_32", "Ngày quyết định 02/01/2026 (min+)", { decisionOn: "02/01/2026" }],
    ["TC_UC1.10_33", "Ngày quyết định 30/01/2026 (max-)", { decisionOn: "30/01/2026" }],
    ["TC_UC1.10_34", "Ngày quyết định 31/01/2026 (max)", { decisionOn: "31/01/2026" }],
  ];
  for (const [id, title, change] of ok) {
    test(`${id} – ${title}`, async ({ page }) => {
      const data = { ...D, ...change };
      await openDissolve(page, UNIT.name);
      await fillStatusForm(page, TITLE, data);
      await submitStatusForm(page, TITLE);
      await expectMessage(page, MSG.success);
      await expect(statusDialog(page, TITLE)).toBeHidden();
      expect((await unitStatus(UNIT.code)).status, `"${UNIT.name}" Giải thể`).toBe("dissolved");
      await expectStaffReleased(UNIT.staff);
      // Lịch sử lưu đúng Số QĐ, Ngày QĐ, Ngày hiệu lực đã nhập
      const ev = await lastEvent(UNIT.code, "DISSOLVE");
      expect(ev, "có dòng lịch sử giải thể").not.toBeNull();
      expect(ev.decision_no).toBe(data.decisionNo);
      expect(ev.decision_no).toHaveLength(data.decisionNo.length);
      expect(ev.decision_on).toBe(isoDate(data.decisionOn));
      expect(ev.effective_on).toBe(isoDate(data.effectiveOn));
    });
  }

  test("TC_UC1.10_35 – Giải thể đơn vị có đơn vị con – Tùy chọn A", async ({ page }) => {
    await openDissolve(page, "Khoa Môi trường");
    await fillStatusForm(page, TITLE, { ...D, childAction: "A", reason: "Tái cơ cấu" });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.success);
    for (const c of ["K_MT", "BM-KTMT", "BM-QLMT"]) {
      expect((await unitStatus(c)).status, `${c} "Giải thể"`).toBe("dissolved");
    }
    await expectStaffReleased(["CB2026003", "CB2026004"]);
  });

  test("TC_UC1.10_36 – Giải thể đơn vị có đơn vị con – Tùy chọn B", async ({ page }) => {
    await openDissolve(page, "Khoa Môi trường");
    await fillStatusForm(page, TITLE, {
      ...D,
      childAction: "B",
      newParent: "Khoa Kỹ thuật tài nguyên nước",
      reason: "Khác",
    });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.success);
    expect((await unitStatus("K_MT")).status).toBe("dissolved");
    for (const c of ["BM-KTMT", "BM-QLMT"]) {
      const u = await unitStatus(c);
      expect(u.status, `${c} vẫn "Đang hoạt động"`).toBe("active");
      expect(u.parent, `${c} trực thuộc Khoa Kỹ thuật tài nguyên nước`).toBe("KTTNN");
    }
    // Hiển thị dưới "Khoa Kỹ thuật tài nguyên nước" trên cây
    await page.goto("/org-units");
    await page.getByPlaceholder("Tìm kiếm đơn vị...").fill("Bộ môn Kỹ thuật môi trường");
    await expect(page.getByText("Khoa Kỹ thuật tài nguyên nước", { exact: true })).toBeVisible();
    await expect(page.getByText("Bộ môn Kỹ thuật môi trường", { exact: true })).toBeVisible();
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.10_01 | Đạt | 7.6 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.10_02 | Đạt | 7.1 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.10_03 | Không đạt | 16.0 | quay lại sơ đồ cơ cấu tổ chức (Expected pattern: /\/org-units\/?$/; Received string:  "http://localhost:5173/org-units/88887e98-0fc2-4a03-a93e-c98f35469d85") |
| TC_UC1.10_04 | Đạt | 7.8 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_05 | Không đạt | 13.9 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_06 | Không đạt | 14.7 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-01", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_07 | Không đạt | 15.4 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." *Ghi chú:* Ngày hiệu lực = "", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_08 | Đạt | 8.3 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_09 | Không đạt | 13.8 | Không thấy thông báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_10 | Đạt | 8.4 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_11 | Đạt | 6.4 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "" |
| TC_UC1.10_12 | Không đạt | 13.5 | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_13 | Không đạt | 14.9 | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-01" |
| TC_UC1.10_14 | Không đạt | 14.9 | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-31" |
| TC_UC1.10_15 | Đạt | 7.5 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_16 | Không đạt | 13.8 | Không thấy thông báo "Vui lòng chọn lý do giải thể". Hệ thống hiển thị: "Vui lòng chọn lý do" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_17 | Đạt | 7.9 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_18 | Đạt | 5.7 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.10_19 | Không đạt | 6.6 | "Phòng thí nghiệm Phần mềm" không có trong danh sách, không chọn được (Expected value: not "Phòng thí nghiệm Phần mềm"; Received array:     ["Phòng thí nghiệm Phần mềm"]) |
| TC_UC1.10_20 | Đạt | 7.5 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.10_21 | Đạt | 7.0 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_22 | Đạt | 6.9 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_23 | Đạt | 6.4 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-01", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_24 | Đạt | 6.7 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-02", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_25 | Đạt | 6.8 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-27", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_26 | Đạt | 6.9 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-28", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_27 | Đạt | 7.4 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_28 | Đạt | 6.8 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_29 | Đạt | 6.5 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_30 | Đạt | 6.5 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_31 | Đạt | 10.1 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-01" |
| TC_UC1.10_32 | Đạt | 9.1 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-02" |
| TC_UC1.10_33 | Đạt | 6.7 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-30" |
| TC_UC1.10_34 | Đạt | 7.0 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-31" |
| TC_UC1.10_35 | Đạt | 7.6 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_36 | Đạt | 9.1 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✓    1 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_01 – Đơn vị đã giải thể (7.6s)
  ✓    2 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_02 – Đơn vị đã sáp nhập (7.1s)
  ✘    3 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_03 – Nhấn "Hủy" trên biểu mẫu (16.0s)
  ✓    4 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_04 – Ngày hiệu lực để trống (7.8s)
  ✘    5 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_05 – Ngày hiệu lực sai định dạng (13.9s)
  ✘    6 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_06 – Ngày hiệu lực ngày 00 (min-) (14.7s)
  ✘    7 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_07 – Ngày hiệu lực 29/02/2026 (max+) (15.4s)
  ✓    8 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_08 – Số quyết định để trống (8.3s)
  ✘    9 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_09 – Số quyết định có ký tự đặc biệt (13.8s)
  ✓   10 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_10 – Số quyết định 51 ký tự (max+) (8.4s)
  ✓   11 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_11 – Ngày quyết định để trống (6.4s)
  ✘   12 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_12 – Ngày quyết định sai định dạng (13.5s)
  ✘   13 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_13 – Ngày quyết định ngày 00 (min-) (14.9s)
  ✘   14 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_14 – Ngày quyết định 32/01/2026 (max+) (14.9s)
  ✓   15 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_15 – Chưa đính kèm file quyết định (7.5s)
  ✘   16 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_16 – Chưa chọn lý do (13.8s)
  ✓   17 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_17 – Tùy chọn B nhưng chưa chọn đơn vị cha mới (7.9s)
  ✓   18 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_18 – Tìm đơn vị đã giải thể trong danh sách đơn vị cha mới (5.7s)
  ✘   19 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_19 – Tìm đơn vị nút trong danh sách đơn vị cha mới (6.6s)
  ✓   20 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_20 – Tìm chính đơn vị cần giải thể trong danh sách đơn vị cha mới (7.5s)
  ✓   21 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_21 – Đơn vị còn nhân sự giữ chức vụ quản lý (7.0s)
  ✓   22 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_22 – Giải thể thành công – giá trị danh nghĩa (6.9s)
  ✓   23 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_23 – Ngày hiệu lực 01/02/2026 (min) (6.4s)
  ✓   24 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_24 – Ngày hiệu lực 02/02/2026 (min+) (6.7s)
  ✓   25 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_25 – Ngày hiệu lực 27/02/2026 (max-) (6.8s)
  ✓   26 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_26 – Ngày hiệu lực 28/02/2026 (max) (6.9s)
  ✓   27 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_27 – Số quyết định 1 ký tự (min) (7.4s)
  ✓   28 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_28 – Số quyết định 2 ký tự (min+) (6.8s)
  ✓   29 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_29 – Số quyết định 49 ký tự (max-) (6.5s)
  ✓   30 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_30 – Số quyết định 50 ký tự (max) (6.5s)
  ✓   31 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_31 – Ngày quyết định 01/01/2026 (min) (10.1s)
  ✓   32 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_32 – Ngày quyết định 02/01/2026 (min+) (9.1s)
  ✓   33 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_33 – Ngày quyết định 30/01/2026 (max-) (6.7s)
  ✓   34 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_34 – Ngày quyết định 31/01/2026 (max) (7.0s)
  ✓   35 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_35 – Giải thể đơn vị có đơn vị con – Tùy chọn A (7.6s)
  ✓   36 UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_36 – Giải thể đơn vị có đơn vị con – Tùy chọn B (9.1s)
```

**Nhận xét – lỗi phát hiện**

- **Ô ngày là bộ chọn ngày của trình duyệt:** chuỗi sai định dạng `14-02-2026`, `16-01-2026` được hiểu thành ngày hợp lệ; ngày `00/…`, `32/01/2026` bị ô ngày tự sửa thành ngày khác – hệ thống giải thể đơn vị thành công thay vì báo lỗi (TC_UC1.10_05, 06, 12, 13, 14; giá trị thực của ô ngày ghi trong cột Ghi chú). `29/02/2026` bị trình duyệt chặn với thông báo tiếng Anh (TC_UC1.10_07).
- **TC_UC1.10_09:** không kiểm tra loại ký tự của Số quyết định (`#` được chấp nhận).
- **TC_UC1.10_16:** thông báo "Vui lòng chọn lý do" thay cho "Vui lòng chọn lý do giải thể".
- **TC_UC1.10_19:** danh sách đơn vị cha mới vẫn có đơn vị nút `Phòng thí nghiệm Phần mềm`.
- **TC_UC1.10_03:** "Hủy" đóng hộp thoại nhưng ở lại trang chi tiết đơn vị, không quay lại sơ đồ cơ cấu tổ chức.
- Các ca thành công (TC_UC1.10_22 – 36) đều đạt: trạng thái đơn vị, xử lý nhân sự (hợp đồng "Hết hiệu lực", "Chưa hợp đồng", "Đang chờ xét", gỡ khỏi đơn vị), lịch sử lưu đủ Số QĐ (kể cả 49, 50 ký tự), xử lý đơn vị con theo Tùy chọn A / B.

### 6. Sáp nhập đơn vị tổ chức nhân sự (UC 1.12)

#### 6.1. Đặc tả chức năng

**a) Mục đích và phạm vi**

- *Mục đích:* thực hiện quyết định sáp nhập một đơn vị vào đơn vị khác: đơn vị bị sáp nhập ngừng hoạt động (trạng thái "Sáp nhập") nhưng **không** làm gián đoạn nhân sự – toàn bộ nhân sự và đơn vị con được chuyển nguyên trạng sang đơn vị nhận sáp nhập (khác với giải thể ở UC 1.10 là chấm dứt hợp đồng của nhân sự).
- *Người dùng:* Quản trị viên, Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần sáp nhập **một** đơn vị đang hoạt động vào **một** đơn vị nhận; đơn vị con và nhân sự do hệ thống tự chuyển, người dùng không chọn từng đối tượng. Không tạo đơn vị mới, không đổi tên đơn vị nhận, không xóa bản ghi đơn vị bị sáp nhập.
- *Cách dùng:* chọn đơn vị trên cây → chọn "Sáp nhập đơn vị" → hệ thống hiện biểu mẫu kèm danh sách đơn vị con trực thuộc (nếu có) → nhập thông tin quyết định, chọn Đơn vị nhận sáp nhập → nhấn "Lưu xác nhận" (hoặc nhấn "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Đơn vị cần sáp nhập | Chọn trên cây tổ chức | Có | Một đơn vị đã có trên cây | – | Trạng thái "Đang hoạt động" (không "Giải thể", không "Sáp nhập"); không còn nhân sự giữ chức vụ quản lý tại đơn vị | Không hoạt động: chức năng "Sáp nhập đơn vị" bị vô hiệu hóa, "Đơn vị này không còn hoạt động"; còn chức vụ quản lý: "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." |
| X2 | Ngày hiệu lực | Ngày `dd/mm/yyyy` | Có | Đúng định dạng `dd/mm/yyyy` (chỉ chữ số và dấu `/`) | Ngày có thật trên lịch: `1 ≤ ngày ≤ số ngày của tháng` (tháng 02/2026: `1 ≤ ngày ≤ 28`) | – | Trống: "Ngày hiệu lực không được để trống"; sai định dạng hoặc ngày không có thật: "Ngày hiệu lực không hợp lệ" |
| X3 | Số quyết định | Chuỗi ký tự | Có | Chỉ gồm chữ cái (kể cả chữ có dấu như `Đ`), chữ số, dấu `/` và dấu `-` *(giả định)*; khoảng trắng đầu/cuối bị bỏ | `1 ≤ độ dài ≤ 50` ký tự (sau khi bỏ khoảng trắng đầu/cuối) | – | Trống: "Số quyết định không được để trống"; ký tự khác: "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" *(giả định)*; quá dài: "Số quyết định không được vượt quá 50 ký tự" |
| X4 | Ngày quyết định | Ngày `dd/mm/yyyy` | Có | Như X2 | Như X2 (tháng 01/2026: `1 ≤ ngày ≤ 31`) | – | Trống: "Ngày quyết định không được để trống"; sai định dạng hoặc ngày không có thật: "Ngày quyết định không hợp lệ" |
| X5 | File quyết định | Tải tệp lên | Có | Đã đính kèm một tệp quyết định | – | – | "Vui lòng đính kèm file quyết định" |
| X6 | Lý do | Danh sách chọn | Có | Một trong 3 giá trị: Sáp nhập, Tái cơ cấu, Khác | – | – | "Vui lòng chọn lý do sáp nhập" |
| X7 | Đơn vị nhận sáp nhập | Danh sách chọn | Có | Một đơn vị "Đang hoạt động", không phải đơn vị nút (vì sẽ nhận đơn vị con), không phải chính đơn vị cần sáp nhập hoặc đơn vị trực thuộc của nó; danh sách chỉ liệt kê các đơn vị thỏa điều kiện này *(giả định)*, máy chủ vẫn kiểm tra lại khi lưu | – | – | Trống: "Đơn vị nhận sáp nhập không được để trống"; đơn vị không thỏa điều kiện: không có trong danh sách chọn (máy chủ: "Đơn vị nhận sáp nhập không hợp lệ") |
| – | Danh sách đơn vị con trực thuộc | Chỉ hiển thị, không nhập | – | Các đơn vị con đang hoạt động của đơn vị cần sáp nhập | – | Hệ thống tự gán sang Đơn vị nhận | – |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 → toàn bộ biểu mẫu | Trạng thái đơn vị được kiểm tra **ngay khi chọn đơn vị**; đơn vị đã "Giải thể" / "Sáp nhập" thì chức năng bị vô hiệu hóa, biểu mẫu không mở, các trường còn lại không được kiểm tra. |
| RB2 | Nút "Hủy" | Trước khi nhấn "Lưu xác nhận", người dùng nhấn "Hủy" thì quay về sơ đồ cơ cấu tổ chức, không kiểm tra trường nào, không thay đổi dữ liệu. |
| RB3 | X2 → X7 | Khi nhấn "Lưu xác nhận", hệ thống kiểm tra lần lượt X2, X3, X4, X5, X6, X7 và báo lỗi ở **trường sai đầu tiên** *(giả định)*; dữ liệu đã nhập được giữ lại. |
| RB4 | X1 (chức vụ quản lý) ↔ CSDL | Chỉ khi mọi trường hợp lệ, hệ thống mới tra CSDL xem đơn vị còn nhân sự giữ chức vụ quản lý không. |
| RB5 | Đơn vị con, nhân sự ↔ X7 | Mọi đơn vị con trực thuộc tự chuyển thành đơn vị con của Đơn vị nhận; toàn bộ nhân sự của đơn vị chuyển sang Đơn vị nhận, trạng thái hợp đồng giữ nguyên, trạng thái làm việc giữ "Đang công tác". Nhân sự của các đơn vị con vẫn thuộc đơn vị con đó. |
| RB6 | X4 ↔ X2 | Đặc tả không quy định thứ tự giữa hai ngày; dữ liệu kiểm thử luôn giữ `Ngày quyết định ≤ Ngày hiệu lực` (Ngày quyết định lấy trong tháng 01/2026, Ngày hiệu lực trong tháng 02/2026). |
| RB7 | Xử lý phía máy chủ (hàm `mergeOrgUnit`) | Máy chủ kiểm tra lại theo cùng thứ tự RB1 → RB3: đơn vị không tồn tại hoặc không "Đang hoạt động" → "Đơn vị này không còn hoạt động"; Đơn vị nhận không tồn tại, trùng chính đơn vị, hoặc không "Đang hoạt động" → "Đơn vị nhận sáp nhập không hợp lệ". Sau đó chuyển từng nhân sự sang Đơn vị nhận, chuyển đơn vị con sang Đơn vị nhận, đổi trạng thái đơn vị thành "Sáp nhập" và trả về số nhân sự đã chuyển. |
| RB8 | Đơn vị ↔ nhân sự, đơn vị con | Đơn vị, đơn vị con và nhân sự được cập nhật trong cùng một lần lưu; lỗi giữa chừng thì không thay đổi gì *(giả định)*. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Mọi trường hợp lệ, không còn chức vụ quản lý, nhấn "Lưu xác nhận" | "Sáp nhập thành công"; đơn vị hiển thị trạng thái "Sáp nhập", đơn vị con hiện dưới Đơn vị nhận trên cây | Trạng thái đơn vị → "Sáp nhập"; đơn vị cha của các đơn vị con → Đơn vị nhận; đơn vị công tác của nhân sự → Đơn vị nhận (trạng thái hợp đồng, "Đang công tác" giữ nguyên); thêm 1 dòng lịch sử lưu Số QĐ, Ngày QĐ, Ngày hiệu lực |
| Đơn vị đã "Giải thể" / "Sáp nhập" | Chức năng "Sáp nhập đơn vị" bị vô hiệu hóa, "Đơn vị này không còn hoạt động" | Không thay đổi |
| Nhấn "Hủy" | Quay lại sơ đồ cơ cấu tổ chức | Không thay đổi |
| Một trường X2–X7 sai / trống | Chặn lưu, thông báo lỗi của trường sai đầu tiên (bảng b), đánh dấu trường đó | Không thay đổi |
| Tìm đơn vị không thỏa điều kiện X7 trong danh sách Đơn vị nhận | Đơn vị đó không có trong danh sách, không chọn được | Không thay đổi |
| Còn nhân sự giữ chức vụ quản lý | "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." | Không thay đổi |

#### 6.2. Kiểm thử hộp đen

*Cách làm:* xét lần lượt từng biến X1–X7 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (trạng thái, đã có / chưa có trong CSDL, loại ký tự, để trống…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài / khoảng giá trị; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**. Biên ngày được xét trong một tháng cố định: Ngày hiệu lực trong tháng `02/2026` (năm không nhuận, 28 ngày), Ngày quyết định trong tháng `01/2026` (31 ngày).

**a) Xét biến X1 – Đơn vị cần sáp nhập**

*Ràng buộc:* đơn vị đã có trên cây; "Đang hoạt động"; không còn nhân sự giữ chức vụ quản lý.

*Phân vùng tương đương:* gộp ràng buộc về trạng thái, ràng buộc "không còn nhân sự giữ chức vụ quản lý trong CSDL" và việc có / không có đơn vị con (cho đầu ra khác nhau) để các vùng rời nhau – mỗi đơn vị thuộc đúng một vùng.

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | "Đang hoạt động", không còn nhân sự giữ chức vụ quản lý, **không có** đơn vị con | Có | `Phòng Thiết bị` (2 nhân sự) | Sáp nhập; chỉ nhân sự được chuyển sang đơn vị nhận |
| X1-V2 | "Đang hoạt động", không còn nhân sự giữ chức vụ quản lý, **có** đơn vị con | Có | `Khoa Cơ khí` (2 đơn vị con `Bộ môn Kỹ thuật cơ khí`, `Bộ môn Ô tô`) | Sáp nhập; đơn vị con chuyển sang dưới đơn vị nhận |
| X1-N1 | Đơn vị đã giải thể | Không | `Trung tâm Tin học` | Chức năng bị vô hiệu hóa, "Đơn vị này không còn hoạt động" |
| X1-N2 | Đơn vị đã sáp nhập | Không | `Phòng Quản trị` | Như X1-N1 |
| X1-N3 | "Đang hoạt động" nhưng còn nhân sự giữ chức vụ quản lý | Không | `Phòng Đào tạo` (có "Trưởng phòng") | "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." |

*Giá trị biên:* không có – đơn vị là tập không có thứ tự.

*Bảng quyết định của biến X1:*

*Chốt:* biến X1 có **5 vùng** (2 hợp lệ X1-V1, X1-V2; 3 không hợp lệ X1-N1, X1-N2, X1-N3).

- **C1:** Đơn vị "Đang hoạt động" (không thuộc X1-N1, X1-N2). **C2:** Không còn nhân sự giữ chức vụ quản lý (không thuộc X1-N3).
- **A1:** Vô hiệu hóa chức năng, báo "Đơn vị này không còn hoạt động". **A2:** Báo yêu cầu bãi nhiệm chức vụ quản lý. **A3:** Đơn vị hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X1-N1, X1-N2 | X1-N3 | X1-V1 (`Phòng Thiết bị`), X1-V2 (`Khoa Cơ khí`) |
| Số giá trị | 2 | 1 | 2 |

*Kiểm tra đầy đủ:* R1 = 2, R2 = 1, R3 = 1 → 4 = 2².

*Kết luận biến X1:* **5 vùng** (2 hợp lệ, 3 không hợp lệ); bảng quyết định có 3 luật → **5 giá trị kiểm thử** (3 không hợp lệ, 2 hợp lệ).

**b) Xét biến X2 – Ngày hiệu lực**

*Ràng buộc:* bắt buộc; đúng định dạng `dd/mm/yyyy`; ngày có thật `1 ≤ ngày ≤ số ngày của tháng`.

*Phân vùng tương đương* (theo nội dung):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X2-V1 | Đúng định dạng `dd/mm/yyyy` (chỉ chữ số và dấu `/`) | Có | `14/02/2026` |
| X2-N1 | Để trống | Không | *(trống)* |
| X2-N2 | Sai định dạng (dùng dấu khác `/`, có chữ cái…) | Không | `14-02-2026` |

*Giá trị biên* của phần ngày (khoảng đóng `1..28` trong tháng 02/2026, bước 1 ngày; `nom` = `(1 + 28) / 2 = 14,5`, làm tròn xuống 14), chỉ có nghĩa với dữ liệu thuộc X2-V1:

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `00/02/2026` | `01/02/2026` | `02/02/2026` | `14/02/2026` | `27/02/2026` | `28/02/2026` | `29/02/2026` |

*Bảng quyết định của biến X2:*

- **C1:** Có nhập ngày. **C2:** Đúng định dạng `dd/mm/yyyy`. **C3:** Ngày có thật (`1 ≤ ngày ≤ 28`).
- **A1:** "Ngày hiệu lực không được để trống". **A2:** "Ngày hiệu lực không hợp lệ". **A3:** Ngày hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X2-N1 | X2-N2 | min- = `00/02/2026`, max+ = `29/02/2026` | min, min+, nom, max-, max |
| Số giá trị | 1 | 1 | 2 | 5 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → 8 = 2³.

*Kết luận biến X2:* **3 vùng** (1 hợp lệ X2-V1; 2 không hợp lệ X2-N1, X2-N2); kết hợp với biên, bảng quyết định có 4 luật → **9 giá trị kiểm thử** (4 không hợp lệ, 5 hợp lệ).

**c) Xét biến X3 – Số quyết định**

*Ràng buộc:* bắt buộc; chỉ chữ cái, chữ số, dấu `/`, dấu `-` *(giả định)*; `1 ≤ độ dài ≤ 50` sau khi bỏ khoảng trắng đầu/cuối.

*Phân vùng tương đương* (theo nội dung):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X3-V1 | Chỉ chữ cái, chữ số, `/`, `-` | Có | `2150/QĐ-ĐHTL-TCCB-SN-2026` |
| X3-N1 | Có ký tự khác (`# @ $ %`, khoảng trắng ở giữa…) | Không | `2150/QĐ-ĐHTL@2026` |
| X3-N2 | Không có dữ liệu: để trống hoặc chỉ gồm khoảng trắng | Không | *(trống)* |

*Giá trị biên* của độ dài (khoảng đóng `1..50`, bước 1 ký tự; `nom` = `(1 + 50) / 2 = 25,5`, làm tròn xuống 25), chỉ có nghĩa với dữ liệu thuộc X3-V1. Ký hiệu `X×n` là chuỗi gồm n chữ `X`:

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 0 (trùng X3-N2) | 1: `8` | 2: `85` | 25: `2150/QĐ-ĐHTL-TCCB-SN-2026` | 49: nom + `X×24` | 50: nom + `X×25` | 51: nom + `X×26` |

*Bảng quyết định của biến X3:*

- **C1:** Có dữ liệu (không thuộc X3-N2). **C2:** Chỉ gồm chữ cái, chữ số, `/`, `-` (X3-V1). **C3:** Độ dài ≤ 50.
- **A1:** "Số quyết định không được để trống". **A2:** "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". **A3:** "Số quyết định không được vượt quá 50 ký tự". **A4:** Số quyết định hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X3-N2 (trống) | X3-N1 | max+ = 51 | min = 1, min+ = 2, nom = 25, max- = 49, max = 50 |
| Số giá trị | 1 | 1 | 1 | 5 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X3:* **3 vùng** (1 hợp lệ X3-V1; 2 không hợp lệ X3-N1, X3-N2); kết hợp với biên, bảng quyết định có 4 luật → **8 giá trị kiểm thử** (3 không hợp lệ, 5 hợp lệ).

**d) Xét biến X4 – Ngày quyết định**

*Ràng buộc:* như X2; giá trị kiểm thử lấy trong tháng 01/2026 (31 ngày) để luôn ≤ Ngày hiệu lực (RB6).

*Phân vùng tương đương:* X4-V1 đúng định dạng (`16/01/2026`); X4-N1 để trống; X4-N2 sai định dạng (`16-01-2026`).

*Giá trị biên* của phần ngày (khoảng đóng `1..31`; `nom` = `(1 + 31) / 2` = 16):

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `00/01/2026` | `01/01/2026` | `02/01/2026` | `16/01/2026` | `30/01/2026` | `31/01/2026` | `32/01/2026` |

*Bảng quyết định của biến X4:* giống X2 – **C1** có nhập, **C2** đúng định dạng, **C3** ngày có thật (`1 ≤ ngày ≤ 31`); **A1** "Ngày quyết định không được để trống", **A2** "Ngày quyết định không hợp lệ", **A3** hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X4-N1 | X4-N2 | min- = `00/01/2026`, max+ = `32/01/2026` | min, min+, nom, max-, max |
| Số giá trị | 1 | 1 | 2 | 5 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X4:* **3 vùng** (1 hợp lệ X4-V1; 2 không hợp lệ X4-N1, X4-N2); kết hợp với biên, bảng quyết định có 4 luật → **9 giá trị kiểm thử** (4 không hợp lệ, 5 hợp lệ).

**e) Xét biến X5 – File quyết định**

*Ràng buộc:* bắt buộc đính kèm. *Phân vùng:* X5-V1 đã đính kèm (`QD_2150_SapNhap.pdf`); X5-N1 chưa đính kèm. *Giá trị biên:* không có.

*Kết luận biến X5:* **2 vùng** (1 hợp lệ, 1 không hợp lệ) → **2 giá trị kiểm thử**.

**f) Xét biến X6 – Lý do**

*Ràng buộc:* bắt buộc chọn một trong 3 giá trị. *Phân vùng:* X6-V1 đã chọn (đại diện `Sáp nhập`; ca TC_UC1.12_35 dùng `Khác` để phủ thêm giá trị; `Tái cơ cấu` cùng vùng X6-V1 nên không cần ca riêng); X6-N1 chưa chọn. *Giá trị biên:* không có (danh sách không có thứ tự).

*Kết luận biến X6:* **2 vùng** (1 hợp lệ, 1 không hợp lệ) → **2 giá trị kiểm thử**.

**g) Xét biến X7 – Đơn vị nhận sáp nhập**

*Ràng buộc:* bắt buộc; đơn vị đang hoạt động, không phải đơn vị nút, không phải chính đơn vị cần sáp nhập hoặc đơn vị trực thuộc; danh sách chỉ liệt kê đơn vị thỏa điều kiện.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X7-V1 | Đơn vị đang hoạt động, không phải đơn vị nút, nằm ngoài cây con của đơn vị cần sáp nhập | Có | `Phòng Hành chính` (ca có đơn vị con dùng `Khoa Điện - Điện tử`) |
| X7-N1 | Để trống | Không | *(trống)* |
| X7-N2 | Đơn vị đã giải thể / sáp nhập | Không | `Trung tâm Tin học` |
| X7-N3 | Đơn vị nút | Không | `Phòng thí nghiệm Phần mềm` |
| X7-N4 | Chính đơn vị cần sáp nhập hoặc đơn vị trực thuộc của nó | Không | `Phòng Thiết bị` (khi sáp nhập `Phòng Thiết bị`) |

*Giá trị biên:* không có (danh sách không có thứ tự).

*Bảng quyết định của biến X7:*

- **C1:** Có chọn Đơn vị nhận. **C2:** Đơn vị định chọn thỏa điều kiện (đang hoạt động, không nút, ngoài cây con).
- **A1:** "Đơn vị nhận sáp nhập không được để trống". **A2:** Đơn vị không có trong danh sách, không chọn được. **A3:** Đơn vị nhận hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X7-N1 | X7-N2, X7-N3, X7-N4 | X7-V1 |
| Số giá trị | 1 | 3 | 1 |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2².

*Kết luận biến X7:* **5 vùng** (1 hợp lệ X7-V1; 4 không hợp lệ X7-N1…N4); bảng quyết định có 3 luật → **5 giá trị kiểm thử** (4 không hợp lệ, 1 hợp lệ).

**h) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của bảng quyết định từng biến ở mục a–g); thứ tự điều kiện là thứ tự kiểm tra ở RB1–RB4.

- **C1:** Đơn vị "Đang hoạt động" (X1-C1). **C2:** Người dùng nhấn "Lưu xác nhận", không nhấn "Hủy". **C3:** Ngày hiệu lực hợp lệ (X2-R4). **C4:** Số quyết định hợp lệ (X3-R4). **C5:** Ngày quyết định hợp lệ (X4-R4). **C6:** Đã đính kèm file (X5-V1). **C7:** Đã chọn lý do (X6-V1). **C8:** Đơn vị nhận hợp lệ (X7-R3). **C9:** Không còn nhân sự giữ chức vụ quản lý (X1-C2).
- **A1:** Vô hiệu hóa chức năng, "Đơn vị này không còn hoạt động". **A2:** Quay lại sơ đồ cơ cấu tổ chức, không lưu. **A3:** Báo lỗi Ngày hiệu lực (A1–A2 của X2). **A4:** Báo lỗi Số quyết định (A1–A3 của X3). **A5:** Báo lỗi Ngày quyết định (A1–A2 của X4). **A6:** "Vui lòng đính kèm file quyết định". **A7:** "Vui lòng chọn lý do sáp nhập". **A8:** Lỗi Đơn vị nhận (A1–A2 của X7). **A9:** "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập.". **A10:** Sáp nhập thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T | T | T | T | T |
| C2 | – | F | T | T | T | T | T | T | T | T |
| C3 | – | – | F | T | T | T | T | T | T | T |
| C4 | – | – | – | F | T | T | T | T | T | T |
| C5 | – | – | – | – | F | T | T | T | T | T |
| C6 | – | – | – | – | – | F | T | T | T | T |
| C7 | – | – | – | – | – | – | F | T | T | T |
| C8 | – | – | – | – | – | – | – | F | T | T |
| C9 | – | – | – | – | – | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 | A7 | A8 | A9 | A10 |
| Giá trị kiểm thử (từ mục a–g) | X1-N1, X1-N2 | dữ liệu hợp lệ | X2-R1, R2, R3 | X3-R1, R2, R3 | X4-R1, R2, R3 | X5-N1 | X6-N1 | X7-R1, R2 | X1-N3 | các giá trị hợp lệ của X1–X7 |
| Số ca kiểm thử | 2 | 1 | 4 | 3 | 4 | 1 | 1 | 4 | 1 | 14 |

*Kiểm tra đầy đủ:* 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 512 = 2⁹.

*Số ca của luật R10 (thành công):* theo quy tắc giá trị biên, mỗi lần chỉ cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: X1 `Phòng Thiết bị` (X1-V1), X2 nom, X3 nom, X4 nom, X5-V1, X6 `Sáp nhập`, X7 `Phòng Hành chính`.
- X2 chạy qua min, min+, max-, max: **4** ca. X3 chạy qua min, min+, max-, max: **4** ca. X4 chạy qua min, min+, max-, max: **4** ca.
- X1 nhận vùng hợp lệ còn lại X1-V2 (`Khoa Cơ khí` có 2 đơn vị con, Đơn vị nhận `Khoa Điện - Điện tử`, Lý do `Khác`): **1** ca.
- R10 = 1 + 4 + 4 + 4 + 1 = **14** ca; mọi giá trị hợp lệ của X1–X7 đều xuất hiện ít nhất một lần.

*Kết luận:* bảng quyết định có 10 luật, suy ra **2 + 1 + 4 + 3 + 4 + 1 + 1 + 4 + 1 + 14 = 35 ca kiểm thử** (21 ca không hợp lệ / hủy, 14 ca thành công).

**i) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* "bộ D" = Đơn vị `Phòng Thiết bị`, Ngày hiệu lực `14/02/2026`, Số quyết định `2150/QĐ-ĐHTL-TCCB-SN-2026` (25 ký tự), Ngày quyết định `16/01/2026`, File `QD_2150_SapNhap.pdf`, Lý do `Sáp nhập`, Đơn vị nhận `Phòng Hành chính`. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với bộ D. CSDL có sẵn: `Phòng Thiết bị` (đang hoạt động, không có đơn vị con, 2 nhân sự `CB2026011`, `CB2026013` hợp đồng "Còn hiệu lực", "Đang công tác", không ai giữ chức vụ quản lý); `Khoa Cơ khí` (đang hoạt động, 2 đơn vị con `Bộ môn Kỹ thuật cơ khí`, `Bộ môn Ô tô`, không có nhân sự trực tiếp – nhân sự thuộc các bộ môn); `Phòng Hành chính`, `Khoa Điện - Điện tử` (đang hoạt động); `Phòng Đào tạo` (có nhân sự giữ chức vụ "Trưởng phòng"); `Trung tâm Tin học` (Giải thể); `Phòng Quản trị` (Sáp nhập); `Phòng thí nghiệm Phần mềm` (đơn vị nút). Trước mỗi ca thành công, CSDL được khôi phục về trạng thái trên. Ký hiệu `X×n` là chuỗi gồm n chữ `X`.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.12_01** | Đơn vị đã giải thể | R1 – X1-N1 | 1. Vào "Cơ cấu tổ chức", chọn đơn vị trên cây.<br>2. Quan sát / nhấn "Sáp nhập đơn vị". | Đơn vị: `Trung tâm Tin học` (Giải thể) | Chức năng "Sáp nhập đơn vị" bị vô hiệu hóa; báo "Đơn vị này không còn hoạt động"; không mở biểu mẫu. |
| **TC_UC1.12_02** | Đơn vị đã sáp nhập | R1 – X1-N2 | Như TC_UC1.12_01. | Đơn vị: `Phòng Quản trị` (Sáp nhập) | Như TC_UC1.12_01. |
| **TC_UC1.12_03** | Nhấn "Hủy" trên biểu mẫu | R2 | 1. Chọn `Phòng Thiết bị` → "Sáp nhập đơn vị".<br>2. Nhập bộ D.<br>3. Nhấn "Hủy". | Bộ D | Quay lại sơ đồ cơ cấu tổ chức; `Phòng Thiết bị` vẫn "Đang hoạt động", 2 nhân sự vẫn thuộc `Phòng Thiết bị`. |
| **TC_UC1.12_04** | Ngày hiệu lực để trống | R3 – X2-R1 | 1. Chọn `Phòng Thiết bị` → "Sáp nhập đơn vị".<br>2. Nhập bộ D, thay trường như cột Dữ liệu.<br>3. Nhấn "Lưu xác nhận". | Ngày hiệu lực: *(trống)* | Báo "Ngày hiệu lực không được để trống"; đánh dấu trường; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_05** | Ngày hiệu lực sai định dạng | R3 – X2-R2 | Như TC_UC1.12_04. | Ngày hiệu lực: `14-02-2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_06** | Ngày hiệu lực ngày 00 (min-) | R3 – X2-R3 | Như TC_UC1.12_04. | Ngày hiệu lực: `00/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_07** | Ngày hiệu lực 29/02/2026 (max+) | R3 – X2-R3 | Như TC_UC1.12_04. | Ngày hiệu lực: `29/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_08** | Số quyết định để trống | R4 – X3-R1 | Như TC_UC1.12_04. | Số quyết định: *(trống)* | Báo "Số quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_09** | Số quyết định có ký tự đặc biệt | R4 – X3-R2 | Như TC_UC1.12_04. | Số quyết định: `2150/QĐ-ĐHTL@2026` | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_10** | Số quyết định 51 ký tự (max+) | R4 – X3-R3 | Như TC_UC1.12_04. | Số quyết định: `2150/QĐ-ĐHTL-TCCB-SN-2026` + `X×26` | Báo "Số quyết định không được vượt quá 50 ký tự"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_11** | Ngày quyết định để trống | R5 – X4-R1 | Như TC_UC1.12_04. | Ngày quyết định: *(trống)* | Báo "Ngày quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_12** | Ngày quyết định sai định dạng | R5 – X4-R2 | Như TC_UC1.12_04. | Ngày quyết định: `16-01-2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_13** | Ngày quyết định ngày 00 (min-) | R5 – X4-R3 | Như TC_UC1.12_04. | Ngày quyết định: `00/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_14** | Ngày quyết định 32/01/2026 (max+) | R5 – X4-R3 | Như TC_UC1.12_04. | Ngày quyết định: `32/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_15** | Chưa đính kèm file quyết định | R6 – X5-N1 | Như TC_UC1.12_04. | File: *(không đính kèm)* | Báo "Vui lòng đính kèm file quyết định"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_16** | Chưa chọn lý do | R7 – X6-N1 | Như TC_UC1.12_04. | Lý do: *(chưa chọn)* | Báo "Vui lòng chọn lý do sáp nhập"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_17** | Đơn vị nhận để trống | R8 – X7-R1 | Như TC_UC1.12_04. | Đơn vị nhận: *(trống)* | Báo "Đơn vị nhận sáp nhập không được để trống"; đơn vị vẫn "Đang hoạt động". |
| **TC_UC1.12_18** | Tìm đơn vị đã giải thể trong danh sách Đơn vị nhận | R8 – X7-R2 (X7-N2) | 1. Chọn `Phòng Thiết bị` → "Sáp nhập đơn vị".<br>2. Nhập bộ D (trừ Đơn vị nhận).<br>3. Mở danh sách Đơn vị nhận, tìm đơn vị như cột Dữ liệu. | Tìm: `Trung tâm Tin học` | `Trung tâm Tin học` không có trong danh sách, không chọn được. |
| **TC_UC1.12_19** | Tìm đơn vị nút trong danh sách Đơn vị nhận | R8 – X7-R2 (X7-N3) | Như TC_UC1.12_18. | Tìm: `Phòng thí nghiệm Phần mềm` | `Phòng thí nghiệm Phần mềm` không có trong danh sách, không chọn được. |
| **TC_UC1.12_20** | Tìm chính đơn vị cần sáp nhập trong danh sách Đơn vị nhận | R8 – X7-R2 (X7-N4) | Như TC_UC1.12_18. | Tìm: `Phòng Thiết bị` | `Phòng Thiết bị` không có trong danh sách, không chọn được. |
| **TC_UC1.12_21** | Đơn vị còn nhân sự giữ chức vụ quản lý | R9 – X1-N3 | 1. Chọn `Phòng Đào tạo` → "Sáp nhập đơn vị".<br>2. Nhập bộ D (trừ đơn vị), nhấn "Lưu xác nhận". | Đơn vị: `Phòng Đào tạo` (có "Trưởng phòng") | Báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập."; dữ liệu không đổi. |
| **TC_UC1.12_22** | Sáp nhập thành công – giá trị danh nghĩa | R10 – nom | 1. Chọn `Phòng Thiết bị` → "Sáp nhập đơn vị".<br>2. Nhập bộ D.<br>3. Nhấn "Lưu xác nhận". | Bộ D | Báo "Sáp nhập thành công"; `Phòng Thiết bị` "Sáp nhập"; 2 nhân sự `CB2026011`, `CB2026013` chuyển sang `Phòng Hành chính`, giữ nguyên trạng thái hợp đồng và "Đang công tác"; lịch sử lưu đúng Số QĐ, Ngày QĐ, Ngày hiệu lực đã nhập. |
| **TC_UC1.12_23** | Ngày hiệu lực 01/02/2026 (min) | R10 – X2 min | Như TC_UC1.12_22. | Ngày hiệu lực: `01/02/2026` | Như TC_UC1.12_22. |
| **TC_UC1.12_24** | Ngày hiệu lực 02/02/2026 (min+) | R10 – X2 min+ | Như TC_UC1.12_22. | Ngày hiệu lực: `02/02/2026` | Như TC_UC1.12_22. |
| **TC_UC1.12_25** | Ngày hiệu lực 27/02/2026 (max-) | R10 – X2 max- | Như TC_UC1.12_22. | Ngày hiệu lực: `27/02/2026` | Như TC_UC1.12_22. |
| **TC_UC1.12_26** | Ngày hiệu lực 28/02/2026 (max) | R10 – X2 max | Như TC_UC1.12_22. | Ngày hiệu lực: `28/02/2026` | Như TC_UC1.12_22. |
| **TC_UC1.12_27** | Số quyết định 1 ký tự (min) | R10 – X3 min | Như TC_UC1.12_22. | Số quyết định: `8` | Như TC_UC1.12_22; lịch sử lưu Số QĐ `8`. |
| **TC_UC1.12_28** | Số quyết định 2 ký tự (min+) | R10 – X3 min+ | Như TC_UC1.12_22. | Số quyết định: `85` | Như TC_UC1.12_22; lịch sử lưu Số QĐ `85`. |
| **TC_UC1.12_29** | Số quyết định 49 ký tự (max-) | R10 – X3 max- | Như TC_UC1.12_22. | Số quyết định: `2150/QĐ-ĐHTL-TCCB-SN-2026` + `X×24` | Như TC_UC1.12_22; lịch sử lưu đủ 49 ký tự. |
| **TC_UC1.12_30** | Số quyết định 50 ký tự (max) | R10 – X3 max | Như TC_UC1.12_22. | Số quyết định: `2150/QĐ-ĐHTL-TCCB-SN-2026` + `X×25` | Như TC_UC1.12_22; lịch sử lưu đủ 50 ký tự. |
| **TC_UC1.12_31** | Ngày quyết định 01/01/2026 (min) | R10 – X4 min | Như TC_UC1.12_22. | Ngày quyết định: `01/01/2026` | Như TC_UC1.12_22. |
| **TC_UC1.12_32** | Ngày quyết định 02/01/2026 (min+) | R10 – X4 min+ | Như TC_UC1.12_22. | Ngày quyết định: `02/01/2026` | Như TC_UC1.12_22. |
| **TC_UC1.12_33** | Ngày quyết định 30/01/2026 (max-) | R10 – X4 max- | Như TC_UC1.12_22. | Ngày quyết định: `30/01/2026` | Như TC_UC1.12_22. |
| **TC_UC1.12_34** | Ngày quyết định 31/01/2026 (max) | R10 – X4 max | Như TC_UC1.12_22. | Ngày quyết định: `31/01/2026` | Như TC_UC1.12_22. |
| **TC_UC1.12_35** | Sáp nhập đơn vị có đơn vị con | R10 – X1-V2 | 1. Chọn `Khoa Cơ khí` → "Sáp nhập đơn vị"; kiểm tra danh sách 2 đơn vị con.<br>2. Nhập bộ D, thay Đơn vị nhận và Lý do như cột Dữ liệu.<br>3. Nhấn "Lưu xác nhận". | Đơn vị: `Khoa Cơ khí`; Đơn vị nhận: `Khoa Điện - Điện tử`; Lý do: `Khác` | Báo "Sáp nhập thành công"; `Khoa Cơ khí` "Sáp nhập"; `Bộ môn Kỹ thuật cơ khí`, `Bộ môn Ô tô` vẫn "Đang hoạt động", hiển thị dưới `Khoa Điện - Điện tử` trên cây; nhân sự của 2 bộ môn vẫn thuộc bộ môn đó (khoa không có nhân sự trực tiếp nên không có nhân sự nào được chuyển). |

#### 6.3. Kiểm thử hộp trắng

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `mergeOrgUnit(id, targetId)` – sáp nhập đơn vị `id` vào đơn vị `targetId`. Điểm cuối API tham chiếu: `POST /api/org-units/:id/merge`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function mergeOrgUnit(id, targetId) {
  const unit = await db.findUnit(id);                          // 1
  if (!unit || unit.status !== "active")                       // 2
    throw new Error("Đơn vị này không còn hoạt động");         // 3
  const target = await db.findUnit(targetId);                  // 4
  if (!target || target.id === id)                             // 5
    throw new Error("Đơn vị nhận sáp nhập không hợp lệ");      // 6
  const employees = await db.findEmployees(id);                // 7
  for (const emp of employees) {                               // 8
    await db.moveEmployee(emp.id, targetId);                   // 9
  }
  await db.updateStatus(id, "merged");                         // 10
  return { moved: employees.length };                          // 11
}
```

*Cách đánh số cho thống nhất:* số 1–11 ở trên là **số câu lệnh**, dùng cho đồ thị dòng điều khiển (mục b, e) và các đường đi WB, tcl; ở đó câu 8 `for (const emp of employees)` là **một** đỉnh quyết định (còn / hết nhân sự). Đồ thị dòng dữ liệu (mục h) đánh số **đỉnh** riêng 1–13 vì phải tách tham số thành đỉnh def và tách câu 8 thành **hai** đỉnh – đỉnh 9 (điều kiện lặp) và đỉnh 10 (phép gán ngầm `emp` = nhân sự tiếp theo) – để ghi được def của `emp`; bảng đầu mục h đối chiếu từng đỉnh với số câu lệnh.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: không tìm thấy / không active"| n3[3]
    n2 -->|"S: đang hoạt động"| n4[4]
    n4 --> n5{5}
    n5 -->|"Đ: đích không hợp lệ"| n6[6]
    n5 -->|"S: đích hợp lệ"| n7[7]
    n7 --> n8{8}
    n8 -->|"Đ: còn nhân sự"| n9[9]
    n9 --> n8
    n8 -->|"S: hết nhân sự"| n1011["10,11"]
    n3 --> E(((end)))
    n6 --> E
    n1011 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* câu 3 và câu 6 là hai lệnh `throw` trên hai nhánh khác nhau; câu 9 nằm trong thân vòng lặp nên đường thành công phải có đơn vị có ít nhất 1 nhân sự. Vì vậy cần 3 ca: WB_UC1.12_01 (thành công, 2 nhân sự), WB_UC1.12_02 (đến câu 3), WB_UC1.12_04 (đến câu 6); đầu ra mong đợi là lệnh `return` / `throw` cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.12_01 | start → 1 → 2 → 4 → 5 → 7 → 8 → 9 → 8 → 9 → 8 → 10 → 11 → end | `id` = Phòng Thiết bị (đang hoạt động, 2 nhân sự `CB2026011`, `CB2026013`), `targetId` = Phòng Hành chính | `{ moved: 2 }`; 2 nhân sự chuyển sang Phòng Hành chính; Phòng Thiết bị `merged` | Đúng như mong đợi |
| WB_UC1.12_02 | start → 1 → 2 → 3 → end | `id` = "id-khong-ton-tai", `targetId` = Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.12_04 | start → 1 → 2 → 4 → 5 → 6 → end | `id` = Phòng Thiết bị, `targetId` = "id-khong-ton-tai" | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |

**Độ bao phủ C1 = 11/11 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.12_01, WB_UC1.12_02, WB_UC1.12_04}** (3 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* WB_UC1.12_01 đi nhánh Sai ở câu 2, 5 và chuyển 2 nhân sự nên đi qua cả nhánh Đ và S của câu 8; WB_UC1.12_02, 04 lật câu 2, câu 5 sang nhánh Đúng. Ba ca này đã cho cả 3 điểm quyết định nhận đủ Đ và S.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!unit \|\| unit.status !== "active"` | WB_UC1.12_02 | WB_UC1.12_01, WB_UC1.12_04 |
| 5 | `!target \|\| target.id === id` | WB_UC1.12_04 | WB_UC1.12_01 |
| 8 | còn nhân sự chưa chuyển | WB_UC1.12_01 | WB_UC1.12_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.12_01 | start → 1 → 2 → 4 → 5 → 7 → 8 → 9 → 8 → 9 → 8 → 10 → 11 → end | `id` = Phòng Thiết bị (đang hoạt động, 2 nhân sự), `targetId` = Phòng Hành chính | `{ moved: 2 }`; Phòng Thiết bị `merged` | Đúng như mong đợi |
| WB_UC1.12_02 | start → 1 → 2 → 3 → end | `id` = "id-khong-ton-tai", `targetId` = Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.12_04 | start → 1 → 2 → 4 → 5 → 6 → end | `id` = Phòng Thiết bị, `targetId` = "id-khong-ton-tai" | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |

**Độ bao phủ C2 = 6/6 nhánh = 100%.**

*Kết luận C2:* bộ ca **{WB_UC1.12_01, WB_UC1.12_02, WB_UC1.12_04}** (3 ca) đạt C2 = 100%.

*Độ phức tạp V(G) và đường cơ sở* (nội dung ngoài slide, theo Pezze ch.12 "Path Testing"; tính trên đồ thị mục b, đếm cả đỉnh start, end): N = 12 đỉnh (start, 1, 2, 3, 4, 5, 6, 7, 8, 9, "10,11", end), E = 14 cạnh → **V(G) = 14 − 12 + 2 = 4**; kiểm tra lại: 3 điểm quyết định (2, 5, 8) + 1 = 4. Bốn đường cơ sở, mỗi đường sau có ít nhất một cạnh mới:

| Đường cơ sở | Đường đi | Cách có được | Cạnh mới | Ca |
|---|---|---|---|---|
| B1 | start → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → end | Đường cơ sở ban đầu (thành công, vòng lặp 0 lần) | – | WB_UC1.12_06 |
| B2 | start → 1 → 2 → 4 → 5 → 7 → 8 → 9 → 8 → 9 → 8 → 10 → 11 → end | Lật câu 8 của B1 (vào thân vòng lặp) | 8→9, 9→8 | WB_UC1.12_01 |
| B3 | start → 1 → 2 → 3 → end | Lật câu 2 của B1 | 2→3, 3→end | WB_UC1.12_02 |
| B4 | start → 1 → 2 → 4 → 5 → 6 → end | Lật câu 5 của B1 | 5→6, 6→end | WB_UC1.12_04 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.12_06 | start → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → end | `id` = Khoa Cơ khí (đang hoạt động, không có nhân sự trực tiếp), `targetId` = Khoa Điện - Điện tử | `{ moved: 0 }`; Khoa Cơ khí `merged` | Đúng như mong đợi |

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 2 tách thành **2a** `!unit`, **2b** `unit.status !== "active"`; câu 5 tách thành **5a** `!target`, **5b** `target.id === id`. Cả hai đều là `||`: điều kiện con thứ nhất Đúng thì không xét điều kiện con thứ hai.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2a{"2a: !unit"}
    n2a -->|Đ| n3[3]
    n2a -->|S| n2b{"2b: status ≠ active"}
    n2b -->|Đ| n3
    n2b -->|S| n4[4]
    n4 --> n5a{"5a: !target"}
    n5a -->|Đ| n6[6]
    n5a -->|S| n5b{"5b: target.id = id"}
    n5b -->|Đ| n6
    n5b -->|S| n7[7]
    n7 --> n8{8}
    n8 -->|Đ| n9[9]
    n9 --> n8
    n8 -->|S| n1011["10,11"]
    n3 --> E(((end)))
    n6 --> E
    n1011 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* câu 2 và câu 5 đều là `||`, điều kiện con thứ hai chỉ được xét khi điều kiện con thứ nhất Sai. Vì vậy thêm WB_UC1.12_03 (đơn vị tồn tại nhưng đã giải thể) để 2b = Đ, và WB_UC1.12_05 (đơn vị nhận tồn tại nhưng trùng chính đơn vị bị sáp nhập) để 5b = Đ.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2a | `!unit` | WB_UC1.12_02 | WB_UC1.12_01, WB_UC1.12_03, WB_UC1.12_04, WB_UC1.12_05 |
| 2b | `unit.status !== "active"` | WB_UC1.12_03 | WB_UC1.12_01, WB_UC1.12_04, WB_UC1.12_05 |
| 5a | `!target` | WB_UC1.12_04 | WB_UC1.12_01, WB_UC1.12_05 |
| 5b | `target.id === id` | WB_UC1.12_05 | WB_UC1.12_01 |
| 8 | còn nhân sự chưa chuyển | WB_UC1.12_01 | WB_UC1.12_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.12_01 | start → 1 → 2a → 2b → 4 → 5a → 5b → 7 → 8 → 9 → 8 → 9 → 8 → 10 → 11 → end | `id` = Phòng Thiết bị (đang hoạt động, 2 nhân sự), `targetId` = Phòng Hành chính | `{ moved: 2 }`; Phòng Thiết bị `merged` | Đúng như mong đợi |
| WB_UC1.12_02 | start → 1 → 2a → 3 → end | `id` = "id-khong-ton-tai", `targetId` = Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.12_03 | start → 1 → 2a → 2b → 3 → end | `id` = Trung tâm Tin học (đã giải thể), `targetId` = Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| WB_UC1.12_04 | start → 1 → 2a → 2b → 4 → 5a → 6 → end | `id` = Phòng Thiết bị, `targetId` = "id-khong-ton-tai" | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |
| WB_UC1.12_05 | start → 1 → 2a → 2b → 4 → 5a → 5b → 6 → end | `id` = Phòng Thiết bị, `targetId` = Phòng Thiết bị (trùng chính nó) | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (2a, 2b, 5a, 5b, 8 đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.12_01, WB_UC1.12_02, WB_UC1.12_03, WB_UC1.12_04, WB_UC1.12_05}** (5 ca) đạt C3 = 100%.

**g) Kiểm thử vòng lặp (`for` ở câu 8)**

Số lần lặp = số nhân sự của đơn vị bị sáp nhập (danh sách do câu 7 trả về). Giả thiết một phòng có tối đa **n = 5** nhân sự, k = 3. Mọi ca dùng `id` = Phòng Thiết bị (đang hoạt động), `targetId` = Phòng Hành chính; ký hiệu `(9, 8)×m` là thân vòng lặp chạy m lần.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| tcl0 | 1, 2, 4, 5, 7, 8, 10, 11 | Đơn vị có 0 nhân sự | `{ moved: 0 }` | Đúng như mong đợi |
| tcl1 | 1, 2, 4, 5, 7, 8, 9, 8, 10, 11 | Đơn vị có 1 nhân sự | `{ moved: 1 }` | Đúng như mong đợi |
| tcl2 | 1, 2, 4, 5, 7, 8, (9, 8)×2, 10, 11 | Đơn vị có 2 nhân sự | `{ moved: 2 }` | Đúng như mong đợi |
| tclk (k = 3) | 1, 2, 4, 5, 7, 8, (9, 8)×3, 10, 11 | Đơn vị có 3 nhân sự | `{ moved: 3 }` | Đúng như mong đợi |
| tcl(n−1) | 1, 2, 4, 5, 7, 8, (9, 8)×4, 10, 11 | Đơn vị có 4 nhân sự | `{ moved: 4 }` | Đúng như mong đợi |
| tcln | 1, 2, 4, 5, 7, 8, (9, 8)×5, 10, 11 | Đơn vị có 5 nhân sự | `{ moved: 5 }` | Đúng như mong đợi |
| tcl(n+1) | 1, 2, 4, 5, 7, 8, (9, 8)×6, 10, 11 | Đơn vị có 6 nhân sự | `{ moved: 6 }` (mã không giới hạn số nhân sự) | Đúng như mong đợi |

**h) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `id`, `targetId`; đỉnh `if` và điều kiện lặp không def, không c-use, biến trong điều kiện ghi ở p-use của cạnh ra. Vòng `for (const emp of employees)` được hiểu như `while (còn nhân sự chưa duyệt) { emp = nhân sự tiếp theo; thân vòng lặp }`: điều kiện lặp là đỉnh 9 (Null), phép gán ngầm `emp` là đỉnh 10 – tương tự quy ước tách `for` thành các câu lệnh riêng. Đỉnh kết thúc là 4, 7 (`throw`) và 13 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `id`, `targetId` – def tham số |
| 2 | `const unit = await db.findUnit(id)` (câu 1) |
| 3 | `if (!unit \|\| unit.status !== "active")` (câu 2) |
| 4 | `throw new Error("Đơn vị này không còn hoạt động")` (câu 3) |
| 5 | `const target = await db.findUnit(targetId)` (câu 4) |
| 6 | `if (!target \|\| target.id === id)` (câu 5) |
| 7 | `throw new Error("Đơn vị nhận sáp nhập không hợp lệ")` (câu 6) |
| 8 | `const employees = await db.findEmployees(id)` (câu 7) |
| 9 | điều kiện lặp `for … of employees`: còn nhân sự chưa duyệt (câu 8) |
| 10 | `emp` = nhân sự tiếp theo của `employees` (câu 8, phép gán ngầm của `for … of`) |
| 11 | `await db.moveEmployee(emp.id, targetId)` (câu 9) |
| 12 | `await db.updateStatus(id, "merged")` (câu 10) |
| 13 | `return { moved: employees.length }` (câu 11) |

```mermaid
flowchart TD
    n1["1: id, targetId"] --> n2["2: unit = findUnit(id)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!unit OR status ≠ active"| n4(["4: throw"])
    n3 -->|"~(!unit OR status ≠ active)"| n5["5: target = findUnit(targetId)"]
    n5 --> n6{"6: Null"}
    n6 -->|"!target OR target.id = id"| n7(["7: throw"])
    n6 -->|"~(!target OR target.id = id)"| n8["8: employees = findEmployees(id)"]
    n8 --> n9{"9: Null"}
    n9 -->|"còn nhân sự trong employees"| n10["10: emp = nhân sự tiếp theo"]
    n10 --> n11["11: moveEmployee(emp.id, targetId)"]
    n11 --> n9
    n9 -->|"~(còn nhân sự trong employees)"| n12["12: updateStatus(id, merged)"]
    n12 --> n13(["13: return employees.length"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {id, targetId} | {} |
| 2 | {unit} | {id} |
| 3 | {} | {} |
| 4 | {} | {} |
| 5 | {target} | {targetId} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {employees} | {id} |
| 9 | {} | {} |
| 10 | {emp} | {employees} |
| 11 | {} | {emp, targetId} |
| 12 | {} | {id} |
| 13 | {} | {employees} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `2→3`, `5→6`, `8→9`, `10→11`, `11→9`, `12→13` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (3, 4) | `!unit \|\| unit.status !== "active"` | {unit} |
| (3, 5) | `~(!unit \|\| unit.status !== "active")` | {unit} |
| (6, 7) | `!target \|\| target.id === id` | {target, id} |
| (6, 8) | `~(!target \|\| target.id === id)` | {target, id} |
| (9, 10) | còn nhân sự chưa duyệt trong `employees` | {employees} |
| (9, 12) | `~`(còn nhân sự chưa duyệt trong `employees`) | {employees} |

*Các biến của hàm:* có **6 biến** – hai tham số `id`, `targetId` và bốn biến cục bộ `unit`, `target`, `employees`, `emp`.

*Các cặp def – use và du-path theo từng biến* (du-path tới c-use là simple path, du-path tới p-use là loop-free path rồi đi qua cạnh p-use):

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | id | 1 | c-use đỉnh 2 | 1-2 |
| 2 | id | 1 | c-use đỉnh 8 | 1-2-3-5-6-8 |
| 3 | id | 1 | c-use đỉnh 12 | 1-2-3-5-6-8-9-12 |
| 4 | id | 1 | p-use cạnh (6, 7) | 1-2-3-5-6-7 |
| 5 | id | 1 | p-use cạnh (6, 8) | 1-2-3-5-6-8 |
| 6 | targetId | 1 | c-use đỉnh 5 | 1-2-3-5 |
| 7 | targetId | 1 | c-use đỉnh 11 | 1-2-3-5-6-8-9-10-11 |
| 8 | unit | 2 | p-use cạnh (3, 4) | 2-3-4 |
| 9 | unit | 2 | p-use cạnh (3, 5) | 2-3-5 |
| 10 | target | 5 | p-use cạnh (6, 7) | 5-6-7 |
| 11 | target | 5 | p-use cạnh (6, 8) | 5-6-8 |
| 12 | employees | 8 | c-use đỉnh 10 | 8-9-10 |
| 13 | employees | 8 | c-use đỉnh 13 | 8-9-12-13 |
| 14 | employees | 8 | p-use cạnh (9, 10) | 8-9-10 |
| 15 | employees | 8 | p-use cạnh (9, 12) | 8-9-12 |
| 16 | emp | 10 | c-use đỉnh 11 | 10-11 |

*Kiểm tra def-clear và bất thường:* `id`, `targetId`, `unit`, `target`, `employees` chỉ được gán một lần nên mọi đường từ def tới use đều def-clear, kể cả các đường đi qua vòng lặp (ví dụ 8-9-10-11-9-12-13 vẫn def-clear với `employees`). `emp` được gán lại ở đỉnh 10 mỗi vòng lặp, nhưng giữa hai lần gán luôn có c-use ở đỉnh 11 (chuỗi hành động d – r – d), nên không có bất thường loại "gán rồi gán tiếp"; du-path 10-11 là def-clear. Không biến nào bị dùng trước khi gán, không def nào không có use → không có bất thường dòng dữ liệu.

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-5-6-8-9-10-11-9-10-11-9-12-13 (sáp nhập đơn vị có 2 nhân sự, vòng lặp chạy 2 lần)
- **P2** = 1-2-3-4 (đơn vị không tồn tại / không hoạt động)
- **P3** = 1-2-3-5-6-7 (đơn vị nhận không hợp lệ)
- **P4** = 1-2-3-5-6-8-9-12-13 (đơn vị không có nhân sự, vòng lặp chạy 0 lần)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `id` | {P1}: P1 chứa 1-2 | {P1}: P1 có đường def-clear từ 1 tới cả 3 c-use ở đỉnh 2, 8, 12 | {P1, P3}: cạnh (6, 8) ở P1, (6, 7) chỉ có ở P3 | {P1, P3, P4}: du-path 1-…-8-9-12 (không qua thân vòng lặp) chỉ có ở P4, vì P1 đi 8-9-10 chứ không đi 8-9-12 |
| `targetId` | {P1} (1-2-3-5) | {P1}: P1 chứa 1-2-3-5 và 1-…-9-10-11 | không áp dụng – không có p-use | {P1} |
| `unit` | {P1} (2-3-5) | không áp dụng – không có c-use | {P1, P2}: (3, 5) ở P1, (3, 4) chỉ có ở P2 | {P1, P2} |
| `target` | {P1} (5-6-8) | không áp dụng – không có c-use | {P1, P3}: (6, 8) ở P1, (6, 7) chỉ có ở P3 | {P1, P3} |
| `employees` | {P1} (8-9-10) | {P1}: P1 chứa 8-9-10 và đường def-clear 8-9-10-11-9-…-12-13 | {P1}: P1 đi qua cả cạnh (9, 10) và cạnh (9, 12) | {P1, P4}: du-path 8-9-12 và 8-9-12-13 (vòng lặp 0 lần) chỉ có ở P4 |
| `emp` | {P1} (10-11) | {P1} | không áp dụng – không có p-use | {P1} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `~(!unit \|\| unit.status !== "active")` ∧ `~(!target \|\| target.id === id)` ∧ `employees.length = 2` (cạnh (9, 10) hai lần rồi (9, 12)) | Phòng Thiết bị (đang hoạt động, 2 nhân sự) → Phòng Hành chính |
| P2 | `!unit \|\| unit.status !== "active"` | `id` không tồn tại (`id-khong-ton-tai`) |
| P3 | `~(!unit \|\| unit.status !== "active")` ∧ `(!target \|\| target.id === id)` | Phòng Thiết bị, `targetId` không tồn tại |
| P4 | `~(!unit \|\| unit.status !== "active")` ∧ `~(!target \|\| target.id === id)` ∧ `employees.length = 0` | Khoa Cơ khí (đang hoạt động, không có nhân sự trực tiếp) → Khoa Điện - Điện tử |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.12_01 | P1 | `id` = Phòng Thiết bị (2 nhân sự `CB2026011`, `CB2026013`), `targetId` = Phòng Hành chính | `{ moved: 2 }`; Phòng Thiết bị `merged` | Đúng như mong đợi | All-defs của cả 6 biến; All-c-uses của `id`, `targetId`, `employees`, `emp`; All-p-uses của `employees`; p-use (3, 5), (6, 8) |
| DF_UC1.12_02 | P2 | `id` = "id-khong-ton-tai", `targetId` = Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi | All-p-uses của `unit` (cạnh (3, 4)) |
| DF_UC1.12_03 | P3 | `id` = Phòng Thiết bị, `targetId` = "id-khong-ton-tai" | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi | All-p-uses của `id`, `target` (cạnh (6, 7)) |
| DF_UC1.12_04 | P4 | `id` = Khoa Cơ khí (không có nhân sự trực tiếp), `targetId` = Khoa Điện - Điện tử | `{ moved: 0 }`; Khoa Cơ khí `merged` | Đúng như mong đợi | All-du-paths của `id` (1-…-8-9-12), `employees` (8-9-12, 8-9-12-13) |

*Kết luận dòng dữ liệu:* bộ 4 ca **{DF_UC1.12_01 … DF_UC1.12_04}** (trùng WB_UC1.12_01, 02, 04, 06) đạt **All-du-paths** cho cả 6 biến `id`, `targetId`, `unit`, `target`, `employees`, `emp`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

**Tổng hợp kiểm thử hộp trắng – Nguyễn Hải Ninh (2351170609)**

| Use Case | Hàm | Số ca | C1 | C2 | C3 | Dòng dữ liệu |
|---|---|---|---|---|---|---|
| 1.8 Tạo mới đơn vị tổ chức nhân sự | `createOrgUnit()` | 5 | 9/9 = 100% | 6/6 = 100% | 8/8 = 100% | 4 biến, 4 ca DF (trùng WB) – All-du-paths |
| 1.10 Giải thể đơn vị tổ chức nhân sự | `dissolveOrgUnit()` | 7 | 13/13 = 100% | 8/8 = 100% | 12/12 = 100% | 4 biến, 5 ca DF (trùng WB) – All-du-paths |
| 1.12 Sáp nhập đơn vị tổ chức nhân sự | `mergeOrgUnit()` | 6 + 7 vòng lặp = 13 | 11/11 = 100% | 6/6 = 100% | 10/10 = 100% | 6 biến, 4 ca DF (trùng WB) – All-du-paths |
| **Tổng** | | **25** | | | | |

#### 6.4. Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `mergeOrgUnit(id, targetId)`; mã kiểm thử nằm trong khối `describe("mergeOrgUnit …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function mergeOrgUnit(id, targetId) {
  const unit = await db.findUnit(id);                          // 1
  if (!unit || unit.status !== "active")                       // 2
    throw new Error("Đơn vị này không còn hoạt động");         // 3
  const target = await db.findUnit(targetId);                  // 4
  if (!target || target.id === id)                             // 5
    throw new Error("Đơn vị nhận sáp nhập không hợp lệ");      // 6
  const employees = await db.findEmployees(id);                // 7
  for (const emp of employees) {                               // 8
    await db.moveEmployee(emp.id, targetId);                   // 9
  }
  await db.updateStatus(id, "merged");                         // 10
  return { moved: employees.length };                          // 11
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm tham số `id`, `targetId` và **giá trị do CSDL trả về** ở câu 1, 4 (`db.findUnit`, cả hai câu dùng chung một stub nên `givenUnits(...)` phải liệt kê cả đơn vị bị sáp nhập lẫn đơn vị nhận) và câu 7 (`db.findEmployees`, danh sách nhân sự – **quyết định số lần lặp** của câu 8). *Đầu ra của đơn vị* là giá trị `return` ở câu 11 (`{ moved: số nhân sự đã chuyển }`) hoặc lỗi `throw` ở câu 3, 6; ngoài ra kiểm tra **tác dụng phụ**: câu 9 `db.moveEmployee` được gọi bao nhiêu lần, với nhân sự nào, và câu 10 `db.updateStatus(id, "merged")`.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 2 `!unit` (2a) | Đ | `id` không có trong `givenUnits` → `findUnit(id)` → `undefined` | Câu 3: lỗi "Đơn vị này không còn hoạt động" | UT_02 |
| Câu 2 `unit.status !== "active"` (2b) | Đ (2a S) | Stub `findUnit(id)` → đơn vị `status: "dissolved"` | Như câu 3 ở trên | UT_03 |
| | S | Stub `findUnit(id)` → đơn vị `active` | (đi tiếp câu 4) | UT_01, 04, 05, 06 |
| Câu 5 `!target` (5a) | Đ | `targetId` không có trong `givenUnits` → `findUnit(targetId)` → `undefined` | Câu 6: lỗi "Đơn vị nhận sáp nhập không hợp lệ"; `moveEmployee` không được gọi | UT_04 |
| Câu 5 `target.id === id` (5b) | Đ (5a S) | `targetId` = `id` | Như câu 6 ở trên | UT_05 |
| | S | Đơn vị nhận tồn tại, khác `id` | (đi tiếp câu 7) | UT_01, 06 |
| Câu 8 `for (emp of employees)` | Đ rồi S | Stub `findEmployees` → 2 nhân sự `CB2026011`, `CB2026013` (`NS_P_THIET_BI`) | Câu 9: `moveEmployee` gọi cho từng nhân sự với `targetId`; câu 10, 11: `updateStatus(id, "merged")`, trả về `{ moved: 2 }` | UT_01 |
| | S ngay lần đầu | Stub `findEmployees` → `[]` | `moveEmployee` không được gọi; trả về `{ moved: 0 }`; `updateStatus(id, "merged")` | UT_06 |
| Câu 8 – số lần lặp m = 0, 1, 2, 3, 4, 5, 6 | 7 trường hợp vòng lặp (n = 5) | Stub `findEmployees` → `employeesOf(m)` | Trả về `{ moved: m }`; `moveEmployee` được gọi đúng m lần | UT_tcl0 … tcl(n+1) |
| *Không có trong mã* – đặc tả RB7: đơn vị nhận phải đang hoạt động | – | `targetId` = Trung tâm Tin học (`dissolved`); `findEmployees` → 2 nhân sự | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | UT_07 |
| *Không có trong mã* – đặc tả RB5, RB7: đơn vị con chuyển sang đơn vị nhận | – | Khoa Cơ khí có 2 đơn vị con (stub `findActiveChildren`); `findEmployees` → `[]` | `moveChildren(id, targetId)` được gọi | UT_08 |

Sáu ca UT_01–06 trùng với 6 ca hộp trắng WB_UC1.12_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính; 7 ca vòng lặp cài đặt bảng mục g của phần hộp trắng. Kiểm thử hộp trắng chỉ thử được những gì **có** trong mã, nên không phát hiện được chỗ mã **thiếu** so với đặc tả; vì vậy thêm 2 ca UT_07, UT_08 lấy đầu ra mong đợi từ đặc tả UC 1.12 (RB5, RB7). Hai ca này dự kiến *không đạt* nếu mã thiếu xử lý – và thực tế đã không đạt (xem mục Lỗi phát hiện).

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.12 (cột *Dữ liệu kiểm thử* và CSDL có sẵn: Phòng Thiết bị có 2 nhân sự `CB2026011`, `CB2026013`; Khoa Cơ khí có 2 đơn vị con, không có nhân sự trực tiếp; Đơn vị nhận Phòng Hành chính, Khoa Điện - Điện tử); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.12_01–06, tcl0 … tcl(n+1)). Mỗi ca hộp đen được chuyển thành tham số và giá trị stub: đơn vị cần sáp nhập → `id`; Đơn vị nhận → `targetId`; các đơn vị "có trong CSDL" → danh sách của `givenUnits(...)`; nhân sự, đơn vị con → giá trị `findEmployees`, `findActiveChildren` trả về. Các ca TC_UC1.12_18, 20 (đơn vị nhận đã giải thể / chính đơn vị) trên giao diện chỉ quan sát được "không có trong danh sách"; ở mức đơn vị, dữ liệu này được gửi thẳng vào hàm để kiểm tra lần kiểm tra lại phía máy chủ (RB7). Hàm `mergeOrgUnit` không nhận thông tin quyết định, nên các ràng buộc X2–X6, danh sách Đơn vị nhận để trống (X7-N1), đơn vị nút (X7-N3) và chức vụ quản lý (X1-N3) không có ca đơn vị tương ứng (TC_UC1.12_04–17, 19, 21, 23–34); TC_UC1.12_03 (nhấn "Hủy") không gọi hàm; TC_UC1.12_02 (đơn vị đã sáp nhập) đi cùng nhánh 2b Đúng với TC_UC1.12_01 nên không thêm ca. Ca "đơn vị / đơn vị nhận không tồn tại" và 7 ca vòng lặp không xảy ra hoặc không quan sát được từ giao diện, dữ liệu **bổ sung từ hộp trắng**.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng / nguồn | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số `id`, `targetId`) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.12_01 | WB_UC1.12_01 (P1) | TC_UC1.12_22 | `id` = `u-ptb` (Phòng Thiết bị), `targetId` = `u-phc` (Phòng Hành chính) | `findUnit` → Phòng Thiết bị, Phòng Hành chính (`active`); `findEmployees` → `[CB2026011, CB2026013]` | Trả về `{ moved: 2 }`; `moveEmployee("CB2026011", "u-phc")`, `moveEmployee("CB2026013", "u-phc")`; `updateStatus("u-ptb", "merged")` | Đạt |
| UT_UC1.12_02 | WB_UC1.12_02 (P2, 2a Đ) | – (bổ sung từ hộp trắng) | `id` = `id-khong-ton-tai`, `targetId` = `u-phc` | `findUnit` → chỉ có Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đạt |
| UT_UC1.12_03 | WB_UC1.12_03 (P2, 2b Đ) | TC_UC1.12_01 | `id` = `u-tth` (Trung tâm Tin học), `targetId` = `u-phc` | `findUnit` → Trung tâm Tin học (`dissolved`), Phòng Hành chính | Lỗi "Đơn vị này không còn hoạt động" | Đạt |
| UT_UC1.12_04 | WB_UC1.12_04 (P3, 5a Đ) | – (bổ sung từ hộp trắng) | `id` = `u-ptb`, `targetId` = `id-khong-ton-tai` | `findUnit` → chỉ có Phòng Thiết bị | Lỗi "Đơn vị nhận sáp nhập không hợp lệ"; `moveEmployee` không được gọi | Đạt |
| UT_UC1.12_05 | WB_UC1.12_05 (P3, 5b Đ) | TC_UC1.12_20 | `id` = `targetId` = `u-ptb` | `findUnit` → Phòng Thiết bị | Lỗi "Đơn vị nhận sáp nhập không hợp lệ"; `moveEmployee` không được gọi | Đạt |
| UT_UC1.12_06 | WB_UC1.12_06 (P4) | TC_UC1.12_35 | `id` = `u-ck` (Khoa Cơ khí), `targetId` = `u-ddt` (Khoa Điện - Điện tử) | `findUnit` → Khoa Cơ khí, Khoa Điện - Điện tử; `findEmployees` → `[]` (không có nhân sự trực tiếp) | Trả về `{ moved: 0 }`; `moveEmployee` không được gọi; `updateStatus("u-ck", "merged")` | Đạt |
| UT_UC1.12_07 | Đặc tả UC 1.12, RB7 | TC_UC1.12_18 | `id` = `u-ptb`, `targetId` = `u-tth` (Trung tâm Tin học) | `findUnit` → Phòng Thiết bị, Trung tâm Tin học (`dissolved`); `findEmployees` → 2 nhân sự | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | **Không đạt** – `promise resolved "{ moved: 2 }" instead of rejecting` |
| UT_UC1.12_08 | Đặc tả UC 1.12, RB5, RB7 | TC_UC1.12_35 | `id` = `u-ck` (Khoa Cơ khí), `targetId` = `u-ddt` (Khoa Điện - Điện tử) | `findUnit` → Khoa Cơ khí, Khoa Điện - Điện tử; `findActiveChildren` → `[bm-ktck, bm-oto]`; `findEmployees` → `[]` | `moveChildren("u-ck", "u-ddt")` được gọi | **Không đạt** – `expected "moveChildren" to be called with arguments: [ 'u-ck', 'u-ddt' ]` |
| UT_UC1.12_tcl0 | tcl0 | – (bổ sung từ hộp trắng) | `id` = `u-ptb`, `targetId` = `u-phc` | `findEmployees` → `employeesOf(0)` (0 nhân sự) | `{ moved: 0 }`; `moveEmployee` gọi 0 lần | Đạt |
| UT_UC1.12_tcl1 | tcl1 | – (bổ sung từ hộp trắng) | như trên | `employeesOf(1)` | `{ moved: 1 }`; gọi 1 lần | Đạt |
| UT_UC1.12_tcl2 | tcl2 | – (bổ sung từ hộp trắng) | như trên | `employeesOf(2)` | `{ moved: 2 }`; gọi 2 lần | Đạt |
| UT_UC1.12_tclk | tclk (k = 3) | – (bổ sung từ hộp trắng) | như trên | `employeesOf(3)` | `{ moved: 3 }`; gọi 3 lần | Đạt |
| UT_UC1.12_tcl(n-1) | tcl(n−1) | – (bổ sung từ hộp trắng) | như trên | `employeesOf(4)` | `{ moved: 4 }`; gọi 4 lần | Đạt |
| UT_UC1.12_tcln | tcln (n = 5) | – (bổ sung từ hộp trắng) | như trên | `employeesOf(5)` | `{ moved: 5 }`; gọi 5 lần | Đạt |
| UT_UC1.12_tcl(n+1) | tcl(n+1) | – (bổ sung từ hộp trắng) | như trên | `employeesOf(6)` | `{ moved: 6 }`; gọi 6 lần | Đạt |

**d) Mã kiểm thử**

```ts
describe("mergeOrgUnit – UC 1.12 Sáp nhập đơn vị tổ chức", () => {
  // 2 nhân sự của Phòng Thiết bị trong CSDL có sẵn của bảng ca kiểm thử hộp đen UC 1.12
  const NS_P_THIET_BI = [{ id: "CB2026011" }, { id: "CB2026013" }];

  test("UT_UC1.12_01 Test_MergeOrgUnit_DonViCo2NhanSu_ChuyenNhanSuVaSapNhap", async () => {
    // Dữ liệu: TC_UC1.12_22
    givenUnits(P_THIET_BI, P_HANH_CHINH);
    vi.mocked(db.findEmployees).mockResolvedValue(NS_P_THIET_BI);

    const res = await mergeOrgUnit(P_THIET_BI.id, P_HANH_CHINH.id);

    expect(res).toEqual({ moved: 2 });
    expect(db.moveEmployee).toHaveBeenCalledWith("CB2026011", P_HANH_CHINH.id);
    expect(db.moveEmployee).toHaveBeenCalledWith("CB2026013", P_HANH_CHINH.id);
    expect(db.updateStatus).toHaveBeenCalledWith(P_THIET_BI.id, "merged");
  });

  test("UT_UC1.12_02 Test_MergeOrgUnit_DonViKhongTonTai_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.12_02): giao diện chỉ chọn được đơn vị có trên cây
    givenUnits(P_HANH_CHINH);

    await expect(mergeOrgUnit("id-khong-ton-tai", P_HANH_CHINH.id)).rejects.toThrow("Đơn vị này không còn hoạt động");
  });

  test("UT_UC1.12_03 Test_MergeOrgUnit_DonViDaGiaiThe_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.12_01
    givenUnits(TT_TIN_HOC, P_HANH_CHINH);

    await expect(mergeOrgUnit(TT_TIN_HOC.id, P_HANH_CHINH.id)).rejects.toThrow("Đơn vị này không còn hoạt động");
  });

  test("UT_UC1.12_04 Test_MergeOrgUnit_DonViNhanKhongTonTai_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.12_04): danh sách Đơn vị nhận chỉ có đơn vị có thật
    givenUnits(P_THIET_BI);

    await expect(mergeOrgUnit(P_THIET_BI.id, "id-khong-ton-tai")).rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
    expect(db.moveEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.12_05 Test_MergeOrgUnit_SapNhapVaoChinhNo_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.12_20 (máy chủ phải từ chối dù giao diện đã ẩn đơn vị này)
    givenUnits(P_THIET_BI);

    await expect(mergeOrgUnit(P_THIET_BI.id, P_THIET_BI.id)).rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
    expect(db.moveEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.12_06 Test_MergeOrgUnit_DonViKhongCoNhanSu_SapNhapVoiMoved0", async () => {
    // Dữ liệu: TC_UC1.12_35 (Khoa Cơ khí không có nhân sự trực tiếp)
    givenUnits(KHOA_CO_KHI, KHOA_DDT);
    vi.mocked(db.findEmployees).mockResolvedValue([]);

    const res = await mergeOrgUnit(KHOA_CO_KHI.id, KHOA_DDT.id);

    expect(res).toEqual({ moved: 0 });
    expect(db.moveEmployee).not.toHaveBeenCalled();
    expect(db.updateStatus).toHaveBeenCalledWith(KHOA_CO_KHI.id, "merged");
  });

  // Hai ca dưới thiết kế theo đặc tả UC 1.12 (không có trong bộ ca hộp trắng).
  test("UT_UC1.12_07 Test_MergeOrgUnit_DonViNhanDaGiaiThe_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.12_18 (máy chủ phải từ chối dù giao diện đã ẩn đơn vị này)
    givenUnits(P_THIET_BI, TT_TIN_HOC);
    vi.mocked(db.findEmployees).mockResolvedValue(NS_P_THIET_BI);

    await expect(mergeOrgUnit(P_THIET_BI.id, TT_TIN_HOC.id),
      "đặc tả bước 5: đơn vị nhận phải đang hoạt động").rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ");
  });

  test("UT_UC1.12_08 Test_MergeOrgUnit_DonViCoDonViCon_ChuyenDonViConSangDonViNhan", async () => {
    // Dữ liệu: TC_UC1.12_35
    givenUnits(KHOA_CO_KHI, KHOA_DDT);
    vi.mocked(db.findActiveChildren).mockResolvedValue([{ id: "bm-ktck" }, { id: "bm-oto" }]);
    vi.mocked(db.findEmployees).mockResolvedValue([]);

    await mergeOrgUnit(KHOA_CO_KHI.id, KHOA_DDT.id);

    expect(db.moveChildren, "đặc tả bước 6: đơn vị con chuyển sang đơn vị nhận")
      .toHaveBeenCalledWith(KHOA_CO_KHI.id, KHOA_DDT.id);
  });

  // Kiểm thử vòng lặp for ở câu 8: số lần lặp = số nhân sự, n = 5.
  // Dữ liệu bổ sung từ hộp trắng (tcl0 … tcl(n+1)); đơn vị lấy từ TC_UC1.12_22.
  test.each([
    ["tcl0", 0], ["tcl1", 1], ["tcl2", 2], ["tclk", 3], ["tcl(n-1)", 4], ["tcln", 5], ["tcl(n+1)", 6],
  ])("UT_UC1.12_%s Test_MergeOrgUnit_VongLap_%i_NhanSu", async (_, n) => {
    givenUnits(P_THIET_BI, P_HANH_CHINH);
    vi.mocked(db.findEmployees).mockResolvedValue(employeesOf(n));

    const res = await mergeOrgUnit(P_THIET_BI.id, P_HANH_CHINH.id);

    expect(res).toEqual({ moved: n });
    expect(db.moveEmployee).toHaveBeenCalledTimes(n);
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Đầu vào* và *Giá trị stub*: `givenUnits(...)` liệt kê các đơn vị "có trong CSDL" – vì câu 1 và câu 4 cùng gọi `db.findUnit`, muốn câu 2 Sai và câu 5 Sai phải đưa **cả** đơn vị bị sáp nhập lẫn đơn vị nhận vào danh sách; bỏ bớt một đơn vị khỏi danh sách là cách tạo 2a Đúng hoặc 5a Đúng. `vi.mocked(db.findEmployees).mockResolvedValue(...)` quy định danh sách nhân sự, tức số lần lặp của câu 8; `employeesOf(n)` tạo nhanh n nhân sự.
- **Act** (thực hiện) ← tên đơn vị: gọi `await mergeOrgUnit(id, targetId)`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: giá trị trả về kiểm tra bằng `expect(res).toEqual({ moved: … })`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; số lần chạy thân vòng lặp kiểm tra bằng `toHaveBeenCalledTimes(n)` hoặc `toHaveBeenCalledWith(<mã nhân sự>, targetId)` cho từng nhân sự; câu 10 kiểm tra bằng `updateStatus` `toHaveBeenCalledWith(id, "merged")`. Với 2 ca theo đặc tả, đối số thứ hai của `expect(…, "<thông điệp>")` ghi bước đặc tả bị vi phạm để khi không đạt, báo cáo của Vitest chỉ ra ngay nguyên nhân.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.12_01 | Dữ liệu TC_UC1.12_22: `givenUnits(P_THIET_BI, P_HANH_CHINH)` → câu 2, 5 Sai; `findEmployees` → `NS_P_THIET_BI` (2 nhân sự) → câu 8 lặp 2 lần | `mergeOrgUnit(P_THIET_BI.id, P_HANH_CHINH.id)` | `res` là `{ moved: 2 }`; `moveEmployee` gọi với từng mã nhân sự và `P_HANH_CHINH.id` (câu 9); `updateStatus` gọi với `(P_THIET_BI.id, "merged")` (câu 10) |
| UT_UC1.12_02 | `givenUnits(P_HANH_CHINH)` – không có đơn vị `id` → 2a Đúng | `mergeOrgUnit("id-khong-ton-tai", P_HANH_CHINH.id)` | `rejects.toThrow` đúng thông báo câu 3 |
| UT_UC1.12_03 | Dữ liệu TC_UC1.12_01: `givenUnits(TT_TIN_HOC, P_HANH_CHINH)` (`dissolved`) → 2a Sai, 2b Đúng | `mergeOrgUnit(TT_TIN_HOC.id, P_HANH_CHINH.id)` | Như UT_UC1.12_02 |
| UT_UC1.12_04 | `givenUnits(P_THIET_BI)` – không có đơn vị nhận → 5a Đúng | `mergeOrgUnit(P_THIET_BI.id, "id-khong-ton-tai")` | `rejects.toThrow` đúng thông báo câu 6; `moveEmployee` không được gọi |
| UT_UC1.12_05 | Dữ liệu TC_UC1.12_20: `givenUnits(P_THIET_BI)`; `targetId` = `id` → 5a Sai, 5b Đúng | `mergeOrgUnit(P_THIET_BI.id, P_THIET_BI.id)` | Như UT_UC1.12_04 |
| UT_UC1.12_06 | Dữ liệu TC_UC1.12_35: `givenUnits(KHOA_CO_KHI, KHOA_DDT)`; `findEmployees` → `[]` (khoa không có nhân sự trực tiếp) → câu 8 Sai ngay | `mergeOrgUnit(KHOA_CO_KHI.id, KHOA_DDT.id)` | `res` là `{ moved: 0 }`; `moveEmployee` không được gọi; `updateStatus` gọi với `(KHOA_CO_KHI.id, "merged")` |
| UT_UC1.12_07 | Dữ liệu TC_UC1.12_18: `givenUnits(P_THIET_BI, TT_TIN_HOC)` – đơn vị nhận đã giải thể; `findEmployees` → `NS_P_THIET_BI` (2 nhân sự) để nếu mã cho sáp nhập thì kết quả `{ moved: 2 }` hiện rõ trong báo cáo | `mergeOrgUnit(P_THIET_BI.id, TT_TIN_HOC.id)` | `rejects.toThrow("Đơn vị nhận sáp nhập không hợp lệ")` theo đặc tả RB7 |
| UT_UC1.12_08 | Dữ liệu TC_UC1.12_35: `givenUnits(KHOA_CO_KHI, KHOA_DDT)`; `findActiveChildren` → 2 bộ môn (Kỹ thuật cơ khí, Ô tô); `findEmployees` → `[]` (chỉ xét đơn vị con) | `mergeOrgUnit(KHOA_CO_KHI.id, KHOA_DDT.id)` | `moveChildren` gọi với `(KHOA_CO_KHI.id, KHOA_DDT.id)` theo đặc tả RB5, RB7 |
| UT_UC1.12_tcl… (7 test) | `givenUnits(P_THIET_BI, P_HANH_CHINH)`; `findEmployees` → `employeesOf(n)` → câu 8 lặp đúng n lần | `mergeOrgUnit(P_THIET_BI.id, P_HANH_CHINH.id)` | `res` là `{ moved: n }`; `moveEmployee` `toHaveBeenCalledTimes(n)` |

*Cách `test.each` sinh 7 test vòng lặp:* bảng 7 trường hợp ở mục g phần hộp trắng được chép thành mảng 7 phần tử `[tên trường hợp, n]`. `test.each(mảng)(tên, hàm)` chạy hàm test một lần cho **mỗi phần tử**, truyền phần tử đó làm tham số `(_, n)` (`_` là tên trường hợp, chỉ dùng để đặt tên nên bỏ qua). Trong tên test, `%s` được thay bằng phần tử thứ nhất và `%i` bằng số nguyên n, nên phần tử `["tcl0", 0]` sinh test `UT_UC1.12_tcl0 Test_MergeOrgUnit_VongLap_0_NhanSu`, phần tử `["tcl(n+1)", 6]` sinh test `UT_UC1.12_tcl(n+1) Test_MergeOrgUnit_VongLap_6_NhanSu`… Kết quả là **7 test riêng biệt**, có tên riêng, chạy và báo kết quả độc lập (một trường hợp không đạt không làm dừng các trường hợp khác), trong khi phần thân test chỉ viết một lần.

##### Tổng hợp kiểm thử đơn vị của thành viên

**a) Kết quả chạy Vitest**

```text
 ✓ UT_UC1.8_01 Test_CreateOrgUnit_DonViConCuaKhoaDangHoatDong_TaoThanhCong 3ms
 ✓ UT_UC1.8_02 Test_CreateOrgUnit_KhongCoDonViCha_TaoDonViGoc 0ms
 ✓ UT_UC1.8_03 Test_CreateOrgUnit_DonViChaKhongTonTai_BaoLoi 1ms
 ✓ UT_UC1.8_04 Test_CreateOrgUnit_DonViChaDaGiaiThe_BaoLoi 0ms
 ✓ UT_UC1.8_05 Test_CreateOrgUnit_DonViChaDaSapNhap_BaoLoi 0ms
 ✓ UT_UC1.8_06 Test_CreateOrgUnit_TrungMaDonVi_BaoLoi 0ms
 ✓ UT_UC1.10_01 Test_DissolveOrgUnit_CoDonViConVaChonDonViMoi_GiaiTheThanhCong 1ms
 ✓ UT_UC1.10_02 Test_DissolveOrgUnit_KhongCoDonViCon_GiaiTheThanhCong 0ms
 ✓ UT_UC1.10_03 Test_DissolveOrgUnit_KhongTimThayDonVi_BaoLoi 0ms
 ✓ UT_UC1.10_04 Test_DissolveOrgUnit_DonViDaGiaiThe_BaoLoi 0ms
 ✓ UT_UC1.10_05 Test_DissolveOrgUnit_ThieuSoQuyetDinh_BaoLoi 0ms
 ✓ UT_UC1.10_06 Test_DissolveOrgUnit_ThieuNgayHieuLuc_BaoLoi 0ms
 ✓ UT_UC1.10_07 Test_DissolveOrgUnit_CoDonViConNhungChuaChonDonViMoi_BaoLoi 0ms
 ✓ UT_UC1.12_01 Test_MergeOrgUnit_DonViCo2NhanSu_ChuyenNhanSuVaSapNhap 0ms
 ✓ UT_UC1.12_02 Test_MergeOrgUnit_DonViKhongTonTai_BaoLoi 0ms
 ✓ UT_UC1.12_03 Test_MergeOrgUnit_DonViDaGiaiThe_BaoLoi 0ms
 ✓ UT_UC1.12_04 Test_MergeOrgUnit_DonViNhanKhongTonTai_BaoLoi 0ms
 ✓ UT_UC1.12_05 Test_MergeOrgUnit_SapNhapVaoChinhNo_BaoLoi 0ms
 ✓ UT_UC1.12_06 Test_MergeOrgUnit_DonViKhongCoNhanSu_SapNhapVoiMoved0 0ms
 × UT_UC1.12_07 Test_MergeOrgUnit_DonViNhanDaGiaiThe_BaoLoi 9ms
   → promise resolved "{ moved: 2 }" instead of rejecting
 × UT_UC1.12_08 Test_MergeOrgUnit_DonViCoDonViCon_ChuyenDonViConSangDonViNhan 1ms
   → đặc tả bước 6: đơn vị con chuyển sang đơn vị nhận: expected "moveChildren" to be called with arguments: [ 'u-ck', 'u-ddt' ]
 ✓ UT_UC1.12_tcl0 Test_MergeOrgUnit_VongLap_0_NhanSu 0ms
 ✓ UT_UC1.12_tcl1 Test_MergeOrgUnit_VongLap_1_NhanSu 0ms
 ✓ UT_UC1.12_tcl2 Test_MergeOrgUnit_VongLap_2_NhanSu 0ms
 ✓ UT_UC1.12_tclk Test_MergeOrgUnit_VongLap_3_NhanSu 0ms
 ✓ UT_UC1.12_tcl(n-1) Test_MergeOrgUnit_VongLap_4_NhanSu 0ms
 ✓ UT_UC1.12_tcln Test_MergeOrgUnit_VongLap_5_NhanSu 0ms
 ✓ UT_UC1.12_tcl(n+1) Test_MergeOrgUnit_VongLap_6_NhanSu 0ms
 Test Files  1 failed (1)
      Tests  2 failed | 26 passed (28)
   Duration  1.06s
```

**b) Độ bao phủ trên mã rút gọn**

```text
------------------------|---------|----------|---------|---------
File                    | % Stmts | % Branch | % Funcs | % Lines
------------------------|---------|----------|---------|---------
org-units.service.ts    |     100 |      100 |     100 |     100
------------------------|---------|----------|---------|---------
```

Công cụ xác nhận bộ test đạt **100% câu lệnh (C1)** và **100% nhánh (C2)**, khớp với kết quả tính tay ở phần hộp trắng. Công cụ v8 không đo C3 (điều kiện con); C3 = 100% được bảo đảm vì mọi ca phủ điều kiện con ở phần hộp trắng (ví dụ UT_UC1.8_03/04 cho 3a/3b, UT_UC1.10_05/06 cho 6a/6b) đều đã được cài thành test.

**c) Sai khác giữa mã rút gọn và đặc tả**

Các mã lỗi dưới đây ghi nhận hành vi của hàm rút gọn khi chạy với stub; chưa xác nhận lỗi trên HRMS.

Cả 2 ca không đạt đều do **lỗi trong mã nguồn**, không phải lỗi của test: hàm `mergeOrgUnit()` thiếu xử lý so với đặc tả UC 1.12.

| Mã lỗi (ca phát hiện) | Mô tả và nguyên nhân | Đề xuất sửa |
| :--- | :--- | :--- |
| BUG_UC1.12_01<br>(UT_UC1.12_07, dữ liệu TC_UC1.12_18) | Cho phép sáp nhập vào một đơn vị **đã giải thể**; hàm trả về `{ moved: 2 }` thay vì báo lỗi. Đặc tả (biến X7, RB7) yêu cầu đơn vị nhận sáp nhập phải "Đang hoạt động" và máy chủ phải kiểm tra lại khi lưu. *Nguyên nhân:* Câu 5 chỉ kiểm tra `!target` và `target.id === id`, không kiểm tra `target.status`. | Câu 5 thêm điều kiện `target.status !== "active"` |
| BUG_UC1.12_02<br>(UT_UC1.12_08, dữ liệu TC_UC1.12_35) | Đơn vị con của đơn vị bị sáp nhập **không được chuyển** sang đơn vị nhận (stub `moveChildren` được gọi 0 lần). Đặc tả RB5, RB7 và đầu ra của ca TC_UC1.12_35 yêu cầu chuyển toàn bộ đơn vị con sang đơn vị nhận. *Nguyên nhân:* Hàm không có lệnh chuyển đơn vị con. | Thêm `await db.moveChildren(id, targetId);` trước câu 10 |

*Đoạn mã sửa đề xuất* cho hàm `mergeOrgUnit()` (chưa áp dụng vào mã rút gọn để bộ test vẫn báo đúng 2 lỗi; sau khi sửa cần chạy lại bộ kiểm thử đơn vị của phân hệ để kiểm thử hồi quy, kỳ vọng UT_UC1.12_07, 08 chuyển sang Đạt):

```ts
  const target = await db.findUnit(targetId);                              // 4
  if (!target || target.id === id || target.status !== "active")           // 5 – sửa BUG_UC1.12_01
    throw new Error("Đơn vị nhận sáp nhập không hợp lệ");                  // 6
  const employees = await db.findEmployees(id);                            // 7
  for (const emp of employees) {                                           // 8
    await db.moveEmployee(emp.id, targetId);                               // 9
  }
  await db.moveChildren(id, targetId);                                     // thêm – sửa BUG_UC1.12_02
  await db.updateStatus(id, "merged");                                     // 10
  return { moved: employees.length };                                      // 11
```

**Tổng hợp kiểm thử đơn vị – Nguyễn Hải Ninh (2351170609)**

| Use Case | Đơn vị (hàm) | Số test | Đạt | Không đạt | Bao phủ câu lệnh / nhánh |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1.8 Tạo mới đơn vị tổ chức nhân sự | `createOrgUnit()` | 6 | 6 | 0 | 100% / 100% |
| 1.10 Giải thể đơn vị tổ chức nhân sự | `dissolveOrgUnit()` | 7 | 7 | 0 | 100% / 100% |
| 1.12 Sáp nhập đơn vị tổ chức nhân sự | `mergeOrgUnit()` | 8 + 7 vòng lặp = 15 | 13 | 2 | 100% / 100% |
| **Tổng** | | **28** | **26** | **2** | |

#### 6.5. Kiểm thử tự động

**Kiểm thử bằng Playwright:** 35 ca kiểm thử hộp đen, mỗi ca một `test(...)` mang đúng mã ca. Kết quả chạy thực tế: **25 đạt / 10 không đạt**.

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.12_01 | Đơn vị đã giải thể | Đơn vị: `Trung tâm Tin học` (Giải thể) | Chức năng "Sáp nhập đơn vị" bị vô hiệu hóa; báo "Đơn vị này không còn hoạt động"; không mở biểu mẫu. | `TC_UC1.12_01` (mục b) |
| TC_UC1.12_02 | Đơn vị đã sáp nhập | Đơn vị: `Phòng Quản trị` (Sáp nhập) | Như TC_UC1.12_01. | `TC_UC1.12_02` (mục b) |
| TC_UC1.12_03 | Nhấn "Hủy" trên biểu mẫu | Bộ D | Quay lại sơ đồ cơ cấu tổ chức; `Phòng Thiết bị` vẫn "Đang hoạt động", 2 nhân sự vẫn thuộc `Phòng Thiết bị`. | `TC_UC1.12_03` (mục b) |
| TC_UC1.12_04 | Ngày hiệu lực để trống | Ngày hiệu lực: *(trống)* | Báo "Ngày hiệu lực không được để trống"; đánh dấu trường; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_04` (mục b) |
| TC_UC1.12_05 | Ngày hiệu lực sai định dạng | Ngày hiệu lực: `14-02-2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_05` (mục b) |
| TC_UC1.12_06 | Ngày hiệu lực ngày 00 (min-) | Ngày hiệu lực: `00/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_06` (mục b) |
| TC_UC1.12_07 | Ngày hiệu lực 29/02/2026 (max+) | Ngày hiệu lực: `29/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_07` (mục b) |
| TC_UC1.12_08 | Số quyết định để trống | Số quyết định: *(trống)* | Báo "Số quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_08` (mục b) |
| TC_UC1.12_09 | Số quyết định có ký tự đặc biệt | Số quyết định: `2150/QĐ-ĐHTL@2026` | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_09` (mục b) |
| TC_UC1.12_10 | Số quyết định 51 ký tự (max+) | Số quyết định: `2150/QĐ-ĐHTL-TCCB-SN-2026` + `X×26` | Báo "Số quyết định không được vượt quá 50 ký tự"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_10` (mục b) |
| TC_UC1.12_11 | Ngày quyết định để trống | Ngày quyết định: *(trống)* | Báo "Ngày quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_11` (mục b) |
| TC_UC1.12_12 | Ngày quyết định sai định dạng | Ngày quyết định: `16-01-2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_12` (mục b) |
| TC_UC1.12_13 | Ngày quyết định ngày 00 (min-) | Ngày quyết định: `00/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_13` (mục b) |
| TC_UC1.12_14 | Ngày quyết định 32/01/2026 (max+) | Ngày quyết định: `32/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_14` (mục b) |
| TC_UC1.12_15 | Chưa đính kèm file quyết định | File: *(không đính kèm)* | Báo "Vui lòng đính kèm file quyết định"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_15` (mục b) |
| TC_UC1.12_16 | Chưa chọn lý do | Lý do: *(chưa chọn)* | Báo "Vui lòng chọn lý do sáp nhập"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_16` (mục b) |
| TC_UC1.12_17 | Đơn vị nhận để trống | Đơn vị nhận: *(trống)* | Báo "Đơn vị nhận sáp nhập không được để trống"; đơn vị vẫn "Đang hoạt động". | `TC_UC1.12_17` (mục b) |
| TC_UC1.12_18 | Tìm đơn vị đã giải thể trong danh sách Đơn vị nhận | Tìm: `Trung tâm Tin học` | `Trung tâm Tin học` không có trong danh sách, không chọn được. | `TC_UC1.12_18` (mục b) |
| TC_UC1.12_19 | Tìm đơn vị nút trong danh sách Đơn vị nhận | Tìm: `Phòng thí nghiệm Phần mềm` | `Phòng thí nghiệm Phần mềm` không có trong danh sách, không chọn được. | `TC_UC1.12_19` (mục b) |
| TC_UC1.12_20 | Tìm chính đơn vị cần sáp nhập trong danh sách Đơn vị nhận | Tìm: `Phòng Thiết bị` | `Phòng Thiết bị` không có trong danh sách, không chọn được. | `TC_UC1.12_20` (mục b) |
| TC_UC1.12_21 | Đơn vị còn nhân sự giữ chức vụ quản lý | Đơn vị: `Phòng Đào tạo` (có "Trưởng phòng") | Báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập."; dữ liệu không đổi. | `TC_UC1.12_21` (mục b) |
| TC_UC1.12_22 | Sáp nhập thành công – giá trị danh nghĩa | Bộ D | Báo "Sáp nhập thành công"; `Phòng Thiết bị` "Sáp nhập"; 2 nhân sự `CB2026011`, `CB2026013` chuyển sang `Phòng Hành chính`, giữ nguyên trạng thái hợp đồng và "Đang công tác"; lịch sử lưu đúng Số QĐ, Ngày QĐ, Ngày hiệu lực đã nhập. | `TC_UC1.12_22` (mục b) |
| TC_UC1.12_23 | Ngày hiệu lực 01/02/2026 (min) | Ngày hiệu lực: `01/02/2026` | Như TC_UC1.12_22. | `TC_UC1.12_23` (mục b) |
| TC_UC1.12_24 | Ngày hiệu lực 02/02/2026 (min+) | Ngày hiệu lực: `02/02/2026` | Như TC_UC1.12_22. | `TC_UC1.12_24` (mục b) |
| TC_UC1.12_25 | Ngày hiệu lực 27/02/2026 (max-) | Ngày hiệu lực: `27/02/2026` | Như TC_UC1.12_22. | `TC_UC1.12_25` (mục b) |
| TC_UC1.12_26 | Ngày hiệu lực 28/02/2026 (max) | Ngày hiệu lực: `28/02/2026` | Như TC_UC1.12_22. | `TC_UC1.12_26` (mục b) |
| TC_UC1.12_27 | Số quyết định 1 ký tự (min) | Số quyết định: `8` | Như TC_UC1.12_22; lịch sử lưu Số QĐ `8`. | `TC_UC1.12_27` (mục b) |
| TC_UC1.12_28 | Số quyết định 2 ký tự (min+) | Số quyết định: `85` | Như TC_UC1.12_22; lịch sử lưu Số QĐ `85`. | `TC_UC1.12_28` (mục b) |
| TC_UC1.12_29 | Số quyết định 49 ký tự (max-) | Số quyết định: `2150/QĐ-ĐHTL-TCCB-SN-2026` + `X×24` | Như TC_UC1.12_22; lịch sử lưu đủ 49 ký tự. | `TC_UC1.12_29` (mục b) |
| TC_UC1.12_30 | Số quyết định 50 ký tự (max) | Số quyết định: `2150/QĐ-ĐHTL-TCCB-SN-2026` + `X×25` | Như TC_UC1.12_22; lịch sử lưu đủ 50 ký tự. | `TC_UC1.12_30` (mục b) |
| TC_UC1.12_31 | Ngày quyết định 01/01/2026 (min) | Ngày quyết định: `01/01/2026` | Như TC_UC1.12_22. | `TC_UC1.12_31` (mục b) |
| TC_UC1.12_32 | Ngày quyết định 02/01/2026 (min+) | Ngày quyết định: `02/01/2026` | Như TC_UC1.12_22. | `TC_UC1.12_32` (mục b) |
| TC_UC1.12_33 | Ngày quyết định 30/01/2026 (max-) | Ngày quyết định: `30/01/2026` | Như TC_UC1.12_22. | `TC_UC1.12_33` (mục b) |
| TC_UC1.12_34 | Ngày quyết định 31/01/2026 (max) | Ngày quyết định: `31/01/2026` | Như TC_UC1.12_22. | `TC_UC1.12_34` (mục b) |
| TC_UC1.12_35 | Sáp nhập đơn vị có đơn vị con | Đơn vị: `Khoa Cơ khí`; Đơn vị nhận: `Khoa Điện - Điện tử`; Lý do: `Khác` | Báo "Sáp nhập thành công"; `Khoa Cơ khí` "Sáp nhập"; `Bộ môn Kỹ thuật cơ khí`, `Bộ môn Ô tô` vẫn "Đang hoạt động", hiển thị dưới `Khoa Điện - Điện tử` trên cây; nhân sự của 2 bộ môn vẫn thuộc bộ môn đó (khoa không có nhân sự trực tiếp nên không có nhân sự nào được chuyển). | `TC_UC1.12_35` (mục b) |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.12: SÁP NHẬP ĐƠN VỊ TỔ CHỨC NHÂN SỰ (Nguyễn Hải Ninh)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.12_01 … TC_UC1.12_35.
import type { Page } from "@playwright/test";
import { invalidField, expect, expectMessage, isoDate, loginOk, test } from "./support/fixtures";
import {
  type StatusForm,
  fillStatusForm,
  lastEvent,
  openUnit,
  resetOrgStatusData,
  searchUnitOptions,
  staffRow,
  statusDialog,
  submitStatusForm,
  unitStatus,
} from "./support/org-status";

const TITLE = "Sáp nhập đơn vị";
const UNIT = { name: "Phòng Thiết bị", code: "PTB", staff: ["CB2026011", "CB2026013"] };
const X = (n: number) => "X".repeat(n);
const QD = "2150/QĐ-ĐHTL-TCCB-SN-2026"; // 25 ký tự
/** Bộ D – dữ liệu chuẩn. */
const D: StatusForm = {
  effectiveOn: "14/02/2026",
  decisionNo: QD,
  decisionOn: "16/01/2026",
  file: "QD_2150_SapNhap.pdf",
  reason: "Sáp nhập",
  target: "Phòng Hành chính",
};
const TARGET_PH = "Chọn đơn vị nhận sáp nhập...";

const MSG = {
  inactive: "Đơn vị này không còn hoạt động",
  effEmpty: "Ngày hiệu lực không được để trống",
  effInvalid: "Ngày hiệu lực không hợp lệ",
  noEmpty: "Số quyết định không được để trống",
  noChars: "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -",
  noLong: "Số quyết định không được vượt quá 50 ký tự",
  decEmpty: "Ngày quyết định không được để trống",
  decInvalid: "Ngày quyết định không hợp lệ",
  file: "Vui lòng đính kèm file quyết định",
  reason: "Vui lòng chọn lý do sáp nhập",
  target: "Đơn vị nhận sáp nhập không được để trống",
  manager: "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập.",
  success: "Sáp nhập thành công",
};

/** Bước 1: chọn đơn vị trên sơ đồ, chọn chức năng "Sáp nhập đơn vị". */
async function openMerge(page: Page, unitName: string) {
  await openUnit(page, unitName);
  await page.getByRole("button", { name: "Sáp nhập", exact: true }).click();
  await expect(statusDialog(page, TITLE)).toBeVisible();
}

async function expectUnchanged(code = UNIT.code, staff: readonly string[] = UNIT.staff, unit = UNIT.code) {
  expect((await unitStatus(code)).status, "đơn vị vẫn Đang hoạt động").toBe("active");
  for (const s of staff) {
    const row = await staffRow(s);
    expect(row.unit, `${s} vẫn thuộc đơn vị cũ`).toBe(unit);
    expect(row.work_status).toBe("working");
    expect(row.contracts).toBe("valid");
  }
}

test.describe("UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự", () => {
  test.beforeEach(async ({ page }) => {
    await resetOrgStatusData(); // CSDL được khôi phục về trạng thái có sẵn
    await loginOk(page, "CB001");
  });

  // ------------------------------------------------------------------ R1: đơn vị không còn hoạt động
  for (const [id, title, unit] of [
    ["TC_UC1.12_01", "Đơn vị đã giải thể", "Trung tâm Tin học"],
    ["TC_UC1.12_02", "Đơn vị đã sáp nhập", "Phòng Quản trị"],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openUnit(page, unit);
      await expect(page.getByRole("button", { name: "Sáp nhập", exact: true }), "chức năng bị vô hiệu hóa").toBeDisabled();
      await expectMessage(page, MSG.inactive);
      await expect(statusDialog(page, TITLE), "không mở biểu mẫu").toBeHidden();
    });
  }

  test("TC_UC1.12_03 – Nhấn \"Hủy\" trên biểu mẫu", async ({ page }) => {
    await openMerge(page, UNIT.name);
    await fillStatusForm(page, TITLE, D);
    await statusDialog(page, TITLE).getByRole("button", { name: "Hủy" }).click();
    await expect(statusDialog(page, TITLE)).toBeHidden();
    await expect(page, "quay lại sơ đồ cơ cấu tổ chức").toHaveURL(/\/org-units\/?$/);
    await expectUnchanged();
  });

  // ------------------------------------------------------------------ một trường sai
  const invalid: Array<[string, string, Partial<StatusForm>, string]> = [
    ["TC_UC1.12_04", "Ngày hiệu lực để trống", { effectiveOn: "" }, MSG.effEmpty],
    ["TC_UC1.12_05", "Ngày hiệu lực sai định dạng", { effectiveOn: "14-02-2026" }, MSG.effInvalid],
    ["TC_UC1.12_06", "Ngày hiệu lực ngày 00 (min-)", { effectiveOn: "00/02/2026" }, MSG.effInvalid],
    ["TC_UC1.12_07", "Ngày hiệu lực 29/02/2026 (max+)", { effectiveOn: "29/02/2026" }, MSG.effInvalid],
    ["TC_UC1.12_08", "Số quyết định để trống", { decisionNo: "" }, MSG.noEmpty],
    ["TC_UC1.12_09", "Số quyết định có ký tự đặc biệt", { decisionNo: "2150/QĐ-ĐHTL@2026" }, MSG.noChars],
    ["TC_UC1.12_10", "Số quyết định 51 ký tự (max+)", { decisionNo: QD + X(26) }, MSG.noLong],
    ["TC_UC1.12_11", "Ngày quyết định để trống", { decisionOn: "" }, MSG.decEmpty],
    ["TC_UC1.12_12", "Ngày quyết định sai định dạng", { decisionOn: "16-01-2026" }, MSG.decInvalid],
    ["TC_UC1.12_13", "Ngày quyết định ngày 00 (min-)", { decisionOn: "00/01/2026" }, MSG.decInvalid],
    ["TC_UC1.12_14", "Ngày quyết định 32/01/2026 (max+)", { decisionOn: "32/01/2026" }, MSG.decInvalid],
    ["TC_UC1.12_15", "Chưa đính kèm file quyết định", { file: null }, MSG.file],
    ["TC_UC1.12_16", "Chưa chọn lý do", { reason: null }, MSG.reason],
    ["TC_UC1.12_17", "Đơn vị nhận để trống", { target: null }, MSG.target],
  ];
  for (const [id, title, change, message] of invalid) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openMerge(page, UNIT.name);
      await fillStatusForm(page, TITLE, { ...D, ...change });
      await submitStatusForm(page, TITLE);
      await expectMessage(page, message);
      if (id === "TC_UC1.12_04") {
        await expect.soft(invalidField(page, 'input[name="effectiveOn"]'), "đánh dấu trường Ngày hiệu lực").toHaveCount(1);
      }
      await expect(statusDialog(page, TITLE)).toBeVisible();
      await expectUnchanged();
    });
  }

  // ------------------------------------------------------------------ danh sách Đơn vị nhận
  const searches: Array<[string, string, string]> = [
    ["TC_UC1.12_18", "Tìm đơn vị đã giải thể trong danh sách Đơn vị nhận", "Trung tâm Tin học"],
    ["TC_UC1.12_19", "Tìm đơn vị nút trong danh sách Đơn vị nhận", "Phòng thí nghiệm Phần mềm"],
    ["TC_UC1.12_20", "Tìm chính đơn vị cần sáp nhập trong danh sách Đơn vị nhận", "Phòng Thiết bị"],
  ];
  for (const [id, title, name] of searches) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openMerge(page, UNIT.name);
      const options = await searchUnitOptions(page, TARGET_PH, name);
      expect(options, `"${name}" không có trong danh sách, không chọn được`).not.toContain(name);
    });
  }

  test("TC_UC1.12_21 – Đơn vị còn nhân sự giữ chức vụ quản lý", async ({ page }) => {
    await openMerge(page, "Phòng Đào tạo");
    await fillStatusForm(page, TITLE, D);
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.manager);
    await expectUnchanged("P_DT", ["CB2026030"], "P_DT");
  });

  // ------------------------------------------------------------------ sáp nhập thành công
  const ok: Array<[string, string, Partial<StatusForm>]> = [
    ["TC_UC1.12_22", "Sáp nhập thành công – giá trị danh nghĩa", {}],
    ["TC_UC1.12_23", "Ngày hiệu lực 01/02/2026 (min)", { effectiveOn: "01/02/2026" }],
    ["TC_UC1.12_24", "Ngày hiệu lực 02/02/2026 (min+)", { effectiveOn: "02/02/2026" }],
    ["TC_UC1.12_25", "Ngày hiệu lực 27/02/2026 (max-)", { effectiveOn: "27/02/2026" }],
    ["TC_UC1.12_26", "Ngày hiệu lực 28/02/2026 (max)", { effectiveOn: "28/02/2026" }],
    ["TC_UC1.12_27", "Số quyết định 1 ký tự (min)", { decisionNo: "8" }],
    ["TC_UC1.12_28", "Số quyết định 2 ký tự (min+)", { decisionNo: "85" }],
    ["TC_UC1.12_29", "Số quyết định 49 ký tự (max-)", { decisionNo: QD + X(24) }],
    ["TC_UC1.12_30", "Số quyết định 50 ký tự (max)", { decisionNo: QD + X(25) }],
    ["TC_UC1.12_31", "Ngày quyết định 01/01/2026 (min)", { decisionOn: "01/01/2026" }],
    ["TC_UC1.12_32", "Ngày quyết định 02/01/2026 (min+)", { decisionOn: "02/01/2026" }],
    ["TC_UC1.12_33", "Ngày quyết định 30/01/2026 (max-)", { decisionOn: "30/01/2026" }],
    ["TC_UC1.12_34", "Ngày quyết định 31/01/2026 (max)", { decisionOn: "31/01/2026" }],
  ];
  for (const [id, title, change] of ok) {
    test(`${id} – ${title}`, async ({ page }) => {
      const data = { ...D, ...change };
      await openMerge(page, UNIT.name);
      await fillStatusForm(page, TITLE, data);
      await submitStatusForm(page, TITLE);
      await expectMessage(page, MSG.success);
      await expect(statusDialog(page, TITLE)).toBeHidden();
      expect((await unitStatus(UNIT.code)).status, `"${UNIT.name}" Sáp nhập`).toBe("merged");
      for (const s of UNIT.staff) {
        const row = await staffRow(s);
        expect(row.unit, `${s} chuyển sang Phòng Hành chính`).toBe("PHC");
        expect(row.contracts, `${s} giữ nguyên trạng thái hợp đồng`).toBe("valid");
        expect(row.contract_status).toBe("valid");
        expect(row.work_status, `${s} "Đang công tác"`).toBe("working");
      }
      const ev = await lastEvent(UNIT.code, "MERGE");
      expect(ev, "có dòng lịch sử sáp nhập").not.toBeNull();
      expect(ev.decision_no).toBe(data.decisionNo);
      expect(ev.decision_on).toBe(isoDate(data.decisionOn));
      expect(ev.effective_on).toBe(isoDate(data.effectiveOn));
      expect(ev.merged_into).toBe("PHC");
    });
  }

  test("TC_UC1.12_35 – Sáp nhập đơn vị có đơn vị con", async ({ page }) => {
    await openMerge(page, "Khoa Cơ khí");
    await fillStatusForm(page, TITLE, { ...D, target: "Khoa Điện - Điện tử", reason: "Khác" });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.success);
    expect((await unitStatus("K_CK")).status, '"Khoa Cơ khí" Sáp nhập').toBe("merged");
    for (const [unit, staff] of [["BM-KTCK", "CB2026023"], ["BM-OTO", "CB2026024"]] as const) {
      const u = await unitStatus(unit);
      expect(u.status, `${unit} vẫn "Đang hoạt động"`).toBe("active");
      expect(u.parent, `${unit} hiển thị dưới Khoa Điện - Điện tử`).toBe("K_DDT");
      const s = await staffRow(staff);
      expect(s.unit, `${staff} vẫn thuộc ${unit}`).toBe(unit);
      expect(s.contracts).toBe("valid");
      expect(s.work_status).toBe("working");
    }
    await page.goto("/org-units");
    await page.getByPlaceholder("Tìm kiếm đơn vị...").fill("Bộ môn Ô tô");
    await expect(page.getByText("Khoa Điện - Điện tử", { exact: true })).toBeVisible();
    await expect(page.getByText("Bộ môn Ô tô", { exact: true })).toBeVisible();
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.12_01 | Đạt | 5.5 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.12_02 | Đạt | 5.4 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.12_03 | Không đạt | 17.7 | quay lại sơ đồ cơ cấu tổ chức (Expected pattern: /\/org-units\/?$/; Received string:  "http://localhost:5173/org-units/43871acf-5b79-48be-9fd4-8878dab80d2a") |
| TC_UC1.12_04 | Đạt | 8.2 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_05 | Không đạt | 14.7 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_06 | Không đạt | 16.1 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-01", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_07 | Không đạt | 16.5 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." *Ghi chú:* Ngày hiệu lực = "", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_08 | Đạt | 8.4 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_09 | Không đạt | 15.2 | Không thấy thông báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_10 | Đạt | 9.0 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_11 | Đạt | 7.3 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "" |
| TC_UC1.12_12 | Không đạt | 14.3 | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_13 | Không đạt | 15.6 | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-01" |
| TC_UC1.12_14 | Không đạt | 15.6 | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-31" |
| TC_UC1.12_15 | Đạt | 8.1 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_16 | Không đạt | 14.2 | Không thấy thông báo "Vui lòng chọn lý do sáp nhập". Hệ thống hiển thị: "Vui lòng chọn lý do" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_17 | Đạt | 8.0 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_18 | Đạt | 5.3 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.12_19 | Không đạt | 6.2 | "Phòng thí nghiệm Phần mềm" không có trong danh sách, không chọn được (Expected value: not "Phòng thí nghiệm Phần mềm"; Received array:     ["Phòng thí nghiệm Phần mềm"]) |
| TC_UC1.12_20 | Đạt | 6.7 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.12_21 | Đạt | 7.9 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_22 | Đạt | 7.3 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_23 | Đạt | 7.2 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-01", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_24 | Đạt | 7.1 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-02", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_25 | Đạt | 7.4 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-27", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_26 | Đạt | 7.5 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-28", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_27 | Đạt | 7.6 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_28 | Đạt | 7.1 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_29 | Đạt | 7.2 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_30 | Đạt | 7.2 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_31 | Đạt | 7.4 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-01" |
| TC_UC1.12_32 | Đạt | 7.1 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-02" |
| TC_UC1.12_33 | Đạt | 11.2 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-30" |
| TC_UC1.12_34 | Đạt | 10.0 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-31" |
| TC_UC1.12_35 | Đạt | 9.3 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✓   37 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_01 – Đơn vị đã giải thể (5.5s)
  ✓   38 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_02 – Đơn vị đã sáp nhập (5.4s)
  ✘   39 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_03 – Nhấn "Hủy" trên biểu mẫu (17.7s)
  ✓   40 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_04 – Ngày hiệu lực để trống (8.2s)
  ✘   41 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_05 – Ngày hiệu lực sai định dạng (14.7s)
  ✘   42 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_06 – Ngày hiệu lực ngày 00 (min-) (16.1s)
  ✘   43 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_07 – Ngày hiệu lực 29/02/2026 (max+) (16.5s)
  ✓   44 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_08 – Số quyết định để trống (8.4s)
  ✘   45 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_09 – Số quyết định có ký tự đặc biệt (15.2s)
  ✓   46 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_10 – Số quyết định 51 ký tự (max+) (9.0s)
  ✓   47 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_11 – Ngày quyết định để trống (7.3s)
  ✘   48 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_12 – Ngày quyết định sai định dạng (14.3s)
  ✘   49 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_13 – Ngày quyết định ngày 00 (min-) (15.6s)
  ✘   50 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_14 – Ngày quyết định 32/01/2026 (max+) (15.6s)
  ✓   51 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_15 – Chưa đính kèm file quyết định (8.1s)
  ✘   52 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_16 – Chưa chọn lý do (14.2s)
  ✓   53 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_17 – Đơn vị nhận để trống (8.0s)
  ✓   54 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_18 – Tìm đơn vị đã giải thể trong danh sách Đơn vị nhận (5.3s)
  ✘   55 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_19 – Tìm đơn vị nút trong danh sách Đơn vị nhận (6.2s)
  ✓   56 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_20 – Tìm chính đơn vị cần sáp nhập trong danh sách Đơn vị nhận (6.7s)
  ✓   57 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_21 – Đơn vị còn nhân sự giữ chức vụ quản lý (7.9s)
  ✓   58 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_22 – Sáp nhập thành công – giá trị danh nghĩa (7.3s)
  ✓   59 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_23 – Ngày hiệu lực 01/02/2026 (min) (7.2s)
  ✓   60 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_24 – Ngày hiệu lực 02/02/2026 (min+) (7.1s)
  ✓   61 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_25 – Ngày hiệu lực 27/02/2026 (max-) (7.4s)
  ✓   62 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_26 – Ngày hiệu lực 28/02/2026 (max) (7.5s)
  ✓   63 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_27 – Số quyết định 1 ký tự (min) (7.6s)
  ✓   64 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_28 – Số quyết định 2 ký tự (min+) (7.1s)
  ✓   65 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_29 – Số quyết định 49 ký tự (max-) (7.2s)
  ✓   66 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_30 – Số quyết định 50 ký tự (max) (7.2s)
  ✓   67 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_31 – Ngày quyết định 01/01/2026 (min) (7.4s)
  ✓   68 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_32 – Ngày quyết định 02/01/2026 (min+) (7.1s)
  ✓   69 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_33 – Ngày quyết định 30/01/2026 (max-) (11.2s)
  ✓   70 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_34 – Ngày quyết định 31/01/2026 (max) (10.0s)
  ✓   71 UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_35 – Sáp nhập đơn vị có đơn vị con (9.3s)
```

**Nhận xét – lỗi phát hiện**

- Cùng hộp thoại với UC 1.10 nên có cùng nhóm lỗi: ô ngày (TC_UC1.12_05, 06, 07, 12, 13, 14), Số quyết định có ký tự đặc biệt được chấp nhận (TC_UC1.12_09), thông báo "Vui lòng chọn lý do" thay cho "Vui lòng chọn lý do sáp nhập" (TC_UC1.12_16), danh sách Đơn vị nhận có đơn vị nút (TC_UC1.12_19), "Hủy" không quay lại sơ đồ (TC_UC1.12_03).
- Các ca thành công đều đạt: đơn vị "Sáp nhập", nhân sự chuyển sang đơn vị nhận và giữ nguyên trạng thái, đơn vị con chuyển về đơn vị nhận (TC_UC1.12_35), lịch sử lưu đúng.

## Ngô Đức Nam Khánh (2351060452)

### 7. Thêm mới hợp đồng lao động (UC 1.25)

#### 7.1. Đặc tả chức năng

**a) Mục đích và phạm vi**

- *Mục đích:* ghi nhận một hợp đồng lao động (HĐ) mới – ký lần đầu hoặc ký tiếp khi HĐ cũ sắp hết hạn – cho nhân sự đã có hồ sơ. HĐ mới quyết định trạng thái hợp đồng của nhân sự và là đối tượng của UC 1.27 (chỉnh sửa), UC 1.28 (chấm dứt trước hạn), UC 1.33 (thôi việc).
- *Người dùng:* Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần tạo **một** HĐ cho **một** nhân sự. Tham số của loại HĐ (thời hạn tối thiểu / tối đa, số lần gia hạn tối đa, thời gian chờ gia hạn `thoiGianChoGiaHan`) đọc từ cấu hình loại HĐ (UC 4.20), người dùng không nhập. Trạng thái của HĐ mới do hệ thống gán, người dùng không chọn.
- *Trạng thái hợp đồng* *(giả định, để xác định rõ điều kiện "đủ điều kiện ký")*: HĐ "Chưa có hiệu lực" (hôm nay < Ngày hiệu lực); "Còn hiệu lực" (đang áp dụng, còn **hơn** `thoiGianChoGiaHan` ngày); "Chờ gia hạn" (đang áp dụng, còn từ 0 đến `thoiGianChoGiaHan` ngày); "Hết hiệu lực" (đã qua Ngày hết hạn hoặc bị chấm dứt trước hạn). Trạng thái hợp đồng của nhân sự lấy theo HĐ đang áp dụng; không có HĐ đang áp dụng thì là "Chưa hợp đồng".
- *Loại HĐ dùng trong kiểm thử:* L1 `Hợp đồng xác định thời hạn` – thời hạn 12–36 tháng, gia hạn tối đa 1 lần, `thoiGianChoGiaHan` = 30 ngày *(giả định)*; L2 `Hợp đồng theo mùa vụ` – đã ngừng sử dụng ở UC 4.20 *(giả định)*.
- *Cách dùng:* chọn "Thêm mới hợp đồng" → nhập Mã nhân sự (hoặc nhấn "Hủy") → chọn Loại hợp đồng → nhập thông tin HĐ → nhấn "Lưu".

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu. Ký hiệu r = Ngày hết hạn của HĐ đang áp dụng − hôm nay (ngày); k = số lần nhân sự ký loại HĐ đã chọn, **tính cả lần đang tạo**.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Mã nhân sự | Chuỗi ký tự | Có | Mã của một hồ sơ nhân sự đã có trong CSDL | Nếu nhân sự đang có HĐ áp dụng: `r ≤ thoiGianChoGiaHan` (L1: `r ≤ 30`) | Trạng thái hợp đồng của nhân sự là "Chưa hợp đồng" hoặc "Chờ gia hạn" (không phải "Còn hiệu lực") | Trống, không tồn tại hoặc "Còn hiệu lực": "Không thể tạo hợp đồng mới" (E1), use case kết thúc |
| X2 | Loại hợp đồng | Danh sách chọn (hiện mọi loại đã cấu hình, loại ngừng sử dụng có ghi chú "ngừng sử dụng" – *giả định*) | Có | Loại đang sử dụng | `k ≤ 1 + số lần gia hạn tối đa` (L1: `k ≤ 2`) | – | Ngừng sử dụng: "Loại hợp đồng đã ngừng sử dụng" *(giả định, theo mã nguồn)*; vượt số lần ký: "Vui lòng chọn loại hợp đồng khác." (E2) |
| X3 | Số HĐ | Chuỗi ký tự | Có | Chỉ gồm chữ in hoa (kể cả `Đ`), chữ số, dấu `-` và `/` *(giả định)* | – (đặc tả không giới hạn độ dài) | Duy nhất: chưa HĐ nào dùng số này | Trống: "Số hợp đồng không được để trống"; ký tự khác: "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /" *(giả định)*; trùng: "Số hợp đồng đã tồn tại" |
| X4 | Ngày ký | Ngày `dd/mm/yyyy` | Có | Ngày có thật trên lịch, đúng định dạng | `Ngày ký ≤ hôm nay` | Không ràng buộc với Ngày hiệu lực | Trống: "Ngày ký không được để trống" *(giả định)*; không có thật: "Ngày ký không hợp lệ" *(giả định)*; sau hôm nay: "Ngày ký không được trong tương lai" |
| X5 | Ngày hiệu lực | Ngày `dd/mm/yyyy` | Có | Ngày có thật trên lịch, đúng định dạng | Nếu nhân sự đã có HĐ: `Ngày hiệu lực > Ngày kết thúc HĐ cũ` | So với hôm nay quyết định trạng thái HĐ mới: `≤ hôm nay` → "Còn hiệu lực", `> hôm nay` → "Chưa có hiệu lực" (không phải lỗi) | Trống: "Ngày hiệu lực không được để trống" *(giả định)*; không có thật: "Ngày hiệu lực không hợp lệ" *(giả định)*; không sau HĐ cũ: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3) |
| X6 | Ngày hết hạn | Ngày `dd/mm/yyyy` | Có | Ngày có thật trên lịch, đúng định dạng; sau Ngày hiệu lực | Thời hạn N tháng có `Ngày hết hạn = Ngày hiệu lực + N tháng − 1 ngày`; `min ≤ N ≤ max` của loại đã chọn, tức `Ngày hiệu lực + 12 tháng − 1 ngày ≤ Ngày hết hạn ≤ Ngày hiệu lực + 36 tháng − 1 ngày` (L1) | – | Trống: "Ngày hết hạn không được để trống" *(giả định)*; không có thật: "Ngày hết hạn không hợp lệ" *(giả định)*; không sau Ngày hiệu lực hoặc ngoài khoảng: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3) |
| X7 | Đơn vị công tác theo HĐ | Chọn trên cây cơ cấu tổ chức (cây chỉ hiện đơn vị đang hoạt động – *giả định*) | Có | Một đơn vị trên cây | – | – | "Vui lòng chọn đơn vị công tác" *(giả định)* |
| X8 | Nội dung hợp đồng | Rich text editor | Không *(giả định)* | Tự do: điều khoản, mô tả công việc, quyền lợi | – | – | – |
| X9 | File PDF bản HĐ giấy | Tải tệp lên | Không *(giả định)* | Tệp `.pdf` *(giả định)* | – | – | "Chỉ chấp nhận tệp PDF" *(giả định)* |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | Nút "Hủy" | Tại bước nhập Mã nhân sự, chọn "Hủy" thì quay lại danh sách nhân sự, không kiểm tra, không lưu (E4). |
| RB2 | X1 → toàn bộ biểu mẫu | Mã nhân sự được kiểm tra **ngay sau khi nhập** (bước 4); X1 sai thì báo E1, use case kết thúc, các trường khác không được kiểm tra. |
| RB3 | X2 → X3…X9 | Loại HĐ được kiểm tra **ngay khi chọn** (bước 6): trước hết loại còn đang sử dụng, sau đó số lần ký k. Loại sai thì quay lại chọn loại, biểu mẫu thông tin HĐ chưa mở. |
| RB4 | X3 → X9 | Khi nhấn "Lưu", biểu mẫu kiểm tra lần lượt X3 (trống, loại ký tự), X4, X5 (trống, ngày có thật), X6 (trống, ngày có thật), X7, X9 và báo lỗi ở **trường sai đầu tiên** *(giả định)*; dữ liệu đã nhập được giữ lại. |
| RB5 | X2, X5 → X6 | Sau RB4, hệ thống kiểm tra thời gian: Ngày hết hạn sau Ngày hiệu lực và thời hạn N nằm trong `[min, max]` của loại đã chọn; rồi X5 > Ngày kết thúc HĐ cũ (Ngày kết thúc là Ngày chấm dứt nếu HĐ cũ đã chấm dứt trước hạn ở UC 1.28, ngược lại là Ngày hết hạn). Sai → E3. |
| RB6 | X3 ↔ CSDL | Chỉ khi mọi kiểm tra trên đều qua, hệ thống mới tra CSDL xem Số HĐ đã tồn tại chưa. |
| RB7 | X5 ↔ hôm nay | Lưu thành công: `Ngày hiệu lực ≤ hôm nay` → HĐ "Còn hiệu lực"; `> hôm nay` → "Chưa có hiệu lực". Trạng thái hợp đồng của nhân sự cập nhật theo HĐ mới nhất; số lần ký loại HĐ của nhân sự tăng 1. |

*Đối chiếu với mã rút gọn của báo cáo* (`createContract` ở mục Kiểm thử hộp trắng của UC này): hàm mô phỏng một phần xử lý khi lưu, gồm kiểm tra nhân sự (câu 2), loại HĐ đang sử dụng (câu 5), thứ tự ngày (câu 7) và Số HĐ trùng (câu 10). Mã rút gọn không thực hiện RB4, không kiểm tra số lần ký k, thời hạn 12–36 tháng hay trùng thời gian với HĐ cũ. Hai mã BUG_UC1.25_01 và BUG_UC1.25_02 ghi nhận sai khác của hàm rút gọn với RB5; không phải kết luận về backend HRMS.

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Mọi trường hợp lệ, Số HĐ chưa có, `Ngày hiệu lực > hôm nay` | "Thêm mới hợp đồng thành công" *(giả định)*; HĐ mới hiện trong hồ sơ với trạng thái "Chưa có hiệu lực" | Thêm 1 bản ghi HĐ gắn với hồ sơ (kèm tệp PDF nếu có); số lần ký loại HĐ tăng 1; HĐ cũ (nếu có) giữ nguyên |
| Như trên nhưng `Ngày hiệu lực ≤ hôm nay` | Như trên, trạng thái HĐ mới "Còn hiệu lực" | Như trên; trạng thái hợp đồng của nhân sự = "Còn hiệu lực" |
| Chọn "Hủy" khi nhập Mã nhân sự | Quay lại danh sách nhân sự | Không thay đổi |
| X1 trống, không tồn tại hoặc nhân sự "Còn hiệu lực" | "Không thể tạo hợp đồng mới" (E1), use case kết thúc | Không thay đổi |
| X2 ngừng sử dụng / vượt số lần ký | "Loại hợp đồng đã ngừng sử dụng" / "Vui lòng chọn loại hợp đồng khác." (E2); quay lại chọn loại | Không thay đổi |
| Một trường X3–X9 sai ở biểu mẫu | Thông báo của trường sai đầu tiên (bảng b), giữ dữ liệu đã nhập | Không thay đổi |
| Thời hạn sai, Ngày hết hạn không sau Ngày hiệu lực, hoặc trùng thời gian HĐ cũ | "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3) | Không thay đổi |
| Số HĐ đã tồn tại | "Số hợp đồng đã tồn tại" | Không thay đổi |

#### 7.2. Kiểm thử hộp đen

*Cách làm:* xét lần lượt từng biến X1–X9 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (loại ký tự, ngày có thật hay không, đã có / chưa có trong CSDL, trạng thái…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc so sánh trên miền có thứ tự (ngày, số ngày, số lần); (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**. Ngày thực hiện kiểm thử (hôm nay) là `09/10/2026`. *Quy ước `nom`:* khoảng đóng hai phía thì `nom` = (min + max) / 2; ràng buộc chỉ có một cận thì không tính được (min + max) / 2 nên `nom` lấy **giá trị đại diện của vùng hợp lệ** trong bảng phân vùng; `nom` trùng một giá trị biên thì ghi rõ và không tính thêm. Mỗi *Kết luận biến* chốt: số vùng (hợp lệ / không hợp lệ), số giá trị biên, số luật → số giá trị kiểm thử.

**a) Xét biến X1 – Mã nhân sự**

*Ràng buộc:* bắt buộc; đã có trong CSDL; trạng thái hợp đồng của nhân sự không phải "Còn hiệu lực", tức chưa có HĐ đang áp dụng hoặc HĐ đang áp dụng còn `r ≤ 30` ngày.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | Nhân sự "Chưa hợp đồng" | Có | `CB2026101` | Sang bước chọn Loại hợp đồng |
| X1-V2 | Nhân sự "Chờ gia hạn" (HĐ đang áp dụng còn `0 ≤ r ≤ 30`) | Có | `CB2026102` (r = 15) | Sang bước chọn Loại hợp đồng |
| X1-N1 | Để trống | Không | *(trống)* | E1 |
| X1-N2 | Mã không có trong CSDL | Không | `CB9999999` | E1 |
| X1-N3 | Nhân sự "Còn hiệu lực" (r > 30) | Không | `CB2026105` (r = 31) | E1 |

*Giá trị biên* của r (cận đóng một phía `r ≤ 30`, bước 1 ngày; r = Ngày hết hạn HĐ đang áp dụng − 09/10/2026). Phía dưới không phải biên hợp lệ / không hợp lệ: r < 0 nghĩa là HĐ đã hết hạn, nhân sự trở về "Chưa hợp đồng" và vẫn hợp lệ (X1-V1), nên không có `min-`, `min`, `min+`. Theo quy ước, `nom` lấy giá trị đại diện của X1-V2: r = 15 (CB2026102; cũng ≈ (0 + 30) / 2 vì HĐ đang áp dụng luôn có r ≥ 0).

| nom | max- | max | max+ |
| :---: | :---: | :---: | :---: |
| 15 (hết hạn `24/10/2026`) | 29 (hết hạn `07/11/2026`) | 30 (hết hạn `08/11/2026`) | 31 (hết hạn `09/11/2026`, trùng X1-N3) |

*Bảng quyết định của biến X1:*

- **C1:** Mã có nhập. **C2:** Mã có trong CSDL. **C3:** Nhân sự không "Còn hiệu lực" (chưa có HĐ đang áp dụng hoặc `r ≤ 30`).
- **A1:** Báo "Không thể tạo hợp đồng mới" (E1). **A2:** Mã hợp lệ, sang bước chọn Loại hợp đồng.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A1 | A1 | A2 |
| Giá trị kiểm thử lấy từ | X1-N1 (trống) | X1-N2 | max+ = 31 (X1-N3) | X1-V1 `CB2026101`; X1-V2 với nom = 15, max- = 29, max = 30 |
| Số giá trị | 1 | 1 | 1 | 4 |

*Kiểm tra đầy đủ:* R1 = 4, R2 = 2, R3 = 1, R4 = 1 → 8 = 2³.

*Kết luận biến X1:* 5 vùng (2 hợp lệ, 3 không hợp lệ); 4 giá trị biên của r: nom = 15, max- = 29, max = 30, max+ = 31 (max+ trùng X1-N3); 4 luật → **7 giá trị kiểm thử** (3 không hợp lệ, 4 hợp lệ).

**b) Xét biến X2 – Loại hợp đồng**

*Ràng buộc:* bắt buộc chọn; loại đang sử dụng; số lần ký k (tính cả lần đang tạo) `≤ 1 + số lần gia hạn tối đa` (L1: `k ≤ 2`). Biểu mẫu thông tin HĐ chỉ mở sau khi đã chọn loại nên không có trường hợp "chưa chọn" khi nhấn "Lưu".

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X2-V1 | Loại đang sử dụng | Có | L1 `Hợp đồng xác định thời hạn` |
| X2-N1 | Loại đã ngừng sử dụng | Không | L2 `Hợp đồng theo mùa vụ` |

*Giá trị biên* của k: `k ≥ 1` luôn đúng (lần đang tạo là một lần ký) nên chỉ còn cận trên `k ≤ 2` (đóng, bước 1 lần). Miền chỉ có hai giá trị {1, 2} nên `max-` = 1 cũng là giá trị nhỏ nhất và không có `nom` riêng: `max-` = 1 (`CB2026101` ký L1 lần đầu), `max` = 2 (`CB2026102` ký L1 lần thứ hai), `max+` = 3 (`CB2026106` đã ký L1 hai lần).

*Bảng quyết định của biến X2:*

- **C1:** Loại đang sử dụng. **C2:** `k ≤ 2`.
- **A1:** Báo "Loại hợp đồng đã ngừng sử dụng". **A2:** Báo "Vui lòng chọn loại hợp đồng khác." (E2). **A3:** Loại hợp lệ, mở biểu mẫu thông tin HĐ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X2-N1 (L2) | max+ = 3 | max- = 1, max = 2 (đều thuộc X2-V1) |
| Số giá trị | 1 | 1 | 2 |

*Kiểm tra đầy đủ:* R1 = 2, R2 = 1, R3 = 1 → 4 = 2².

*Kết luận biến X2:* 2 vùng (1 hợp lệ, 1 không hợp lệ); 3 giá trị biên của k: max- = 1, max = 2, max+ = 3 (không trùng vùng nào); 3 luật → **4 giá trị kiểm thử** (2 không hợp lệ, 2 hợp lệ).

**c) Xét biến X3 – Số HĐ**

*Ràng buộc:* bắt buộc; chỉ chữ in hoa (kể cả `Đ`), chữ số, `-`, `/`; chưa HĐ nào dùng số này.

*Phân vùng tương đương:* gộp ràng buộc về loại ký tự và ràng buộc "chưa có trong CSDL" thành các vùng **rời nhau** (mỗi giá trị chỉ thuộc một vùng):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X3-V1 | Chỉ chữ in hoa, chữ số, `-`, `/` và **chưa có** trong CSDL | Có | `HĐ-2026-101` |
| X3-N1 | Để trống | Không | *(trống)* |
| X3-N2 | Có chữ thường, khoảng trắng hoặc ký tự đặc biệt khác | Không | `hđ 2026#101` |
| X3-N3 | Đúng loại ký tự nhưng **đã có** trong CSDL | Không | `HĐ-2025-102` (số HĐ hiện tại của CB2026102) |

*Giá trị biên:* không có – đặc tả không giới hạn độ dài Số HĐ, các ràng buộc còn lại không có thứ tự.

*Bảng quyết định của biến X3:*

- **C1:** Số HĐ có nhập. **C2:** Chỉ gồm chữ in hoa, chữ số, `-`, `/`. **C3:** Số chưa có trong CSDL.
- **A1:** "Số hợp đồng không được để trống". **A2:** "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". **A3:** "Số hợp đồng đã tồn tại". **A4:** Số HĐ hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X3-N1 | X3-N2 | X3-N3 | X3-V1 (`HĐ-2026-101`) |
| Số giá trị | 1 | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X3:* 4 vùng (1 hợp lệ, 3 không hợp lệ); không có giá trị biên; 4 luật → **4 giá trị kiểm thử** (3 không hợp lệ, 1 hợp lệ).

**d) Xét biến X4 – Ngày ký**

*Ràng buộc:* bắt buộc; ngày có thật, đúng định dạng; `≤ hôm nay`.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X4-V1 | Ngày có thật, đúng định dạng `dd/mm/yyyy` | Có | `01/10/2026` |
| X4-N1 | Để trống | Không | *(trống)* |
| X4-N2 | Sai định dạng hoặc ngày không có thật | Không | `31/09/2026` |

*Giá trị biên* (cận đóng một phía `≤ 09/10/2026`, bước 1 ngày; phía dưới không có cận nên không có `min-`, `min`, `min+`, `nom` lấy giá trị đại diện): `nom` = `01/10/2026`, `max-` = `08/10/2026`, `max` = `09/10/2026`, `max+` = `10/10/2026`.

*Bảng quyết định của biến X4:*

- **C1:** Có nhập ngày. **C2:** Đúng định dạng, ngày có thật. **C3:** Ngày ≤ hôm nay.
- **A1:** "Ngày ký không được để trống". **A2:** "Ngày ký không hợp lệ". **A3:** "Ngày ký không được trong tương lai". **A4:** Ngày ký hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X4-N1 | X4-N2 | max+ = `10/10/2026` | nom = `01/10/2026`, max- = `08/10/2026`, max = `09/10/2026` |
| Số giá trị | 1 | 1 | 1 | 3 |

*Kiểm tra đầy đủ của bảng:* ba điều kiện nhị phân có **8 tổ hợp logic** (`2³`). Bốn luật R1–R4 lần lượt đại diện cho `4 + 2 + 1 + 1` tổ hợp. Đây là số tổ hợp được bảng bao quát, không phải số giá trị ngày đem thử.

*Kết luận biến X4:* 3 vùng theo nội dung ngày (trống, sai định dạng/ngày không có thật, ngày có thật đúng định dạng); với vùng cuối, xét thêm cận trên `09/10/2026`. Chọn **6 giá trị kiểm thử** cho 4 luật: `1 + 1 + 1 + 3`. R1 thử giá trị trống, R2 thử `31/09/2026`, R3 thử `max+`, R4 thử `nom`, `max-`, `max`. Tổng cộng 3 giá trị bị từ chối và 3 giá trị được chấp nhận.

**e) Xét biến X5 – Ngày hiệu lực**

*Ràng buộc:* bắt buộc; ngày có thật; nếu nhân sự đã có HĐ thì `> Ngày kết thúc HĐ cũ`; so với hôm nay quyết định trạng thái HĐ mới (không phải lỗi).

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X5-V1 | Ngày có thật, không trùng HĐ cũ, `≤ hôm nay` | Có | `09/10/2026` (`CB2026101`) | Lưu, HĐ "Còn hiệu lực" |
| X5-V2 | Ngày có thật, không trùng HĐ cũ, `> hôm nay` | Có | `10/10/2026` (`CB2026101`) | Lưu, HĐ "Chưa có hiệu lực" |
| X5-N1 | Để trống | Không | *(trống)* | "Ngày hiệu lực không được để trống" |
| X5-N2 | Sai định dạng hoặc ngày không có thật | Không | `31/11/2026` | "Ngày hiệu lực không hợp lệ" |
| X5-N3 | Ngày có thật nhưng `≤ Ngày kết thúc HĐ cũ` (trùng thời gian) | Không | `24/10/2026` (`CB2026102`, HĐ cũ hết hạn `24/10/2026`) | E3 |

*Giá trị biên:* X5 có hai ràng buộc so sánh trên miền ngày (bước 1 ngày), mỗi khoảng chỉ có một cận nên không tính được `nom` = (min + max) / 2.

- *BR5 – `Ngày hiệu lực > 24/10/2026`* (HĐ cũ `HĐ-2025-102` của CB2026102 hết hạn 24/10/2026): khoảng **mở** nên `min` = 25/10/2026, `min-` = 24/10/2026 (trùng X5-N3), `min+` = 26/10/2026.
- *Ranh giới trạng thái tại hôm nay* (nhân sự CB2026101 không có HĐ cũ): khoảng `≤ 09/10/2026` có `max-` = 08/10/2026, `max` = 09/10/2026; khoảng `> 09/10/2026` (**mở**) có `min` = 10/10/2026, `min+` = 11/10/2026. Theo quy ước, `nom` = giá trị đại diện của X5-V2 = 10/10/2026 (dữ liệu chuẩn) – trùng `min` nên không tính thêm.

*Bảng quyết định của biến X5:*

- **C1:** Có nhập ngày. **C2:** Đúng định dạng, ngày có thật. **C3:** Sau Ngày kết thúc HĐ cũ (luôn đúng nếu chưa có HĐ cũ). **C4:** Sau hôm nay.
- **A1:** "Ngày hiệu lực không được để trống". **A2:** "Ngày hiệu lực không hợp lệ". **A3:** E3. **A4:** Hợp lệ, HĐ mới "Còn hiệu lực". **A5:** Hợp lệ, HĐ mới "Chưa có hiệu lực".

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 |
| Giá trị kiểm thử lấy từ | X5-N1 | X5-N2 | BR5 min- = `24/10/2026` | max- = `08/10/2026`, max = `09/10/2026` | min = `10/10/2026` (= nom), min+ = `11/10/2026`; BR5 min = `25/10/2026`, min+ = `26/10/2026` |
| Số giá trị | 1 | 1 | 1 | 2 | 4 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X5:* 5 vùng (2 hợp lệ, 3 không hợp lệ); 7 giá trị biên: BR5 min- = `24/10/2026` (trùng X5-N3), min = `25/10/2026`, min+ = `26/10/2026`; ranh giới hôm nay max- = `08/10/2026`, max = `09/10/2026`, min = `10/10/2026` (trùng nom), min+ = `11/10/2026`; 5 luật → **9 giá trị kiểm thử** (3 không hợp lệ, 6 hợp lệ).

**f) Xét biến X6 – Ngày hết hạn**

*Ràng buộc:* bắt buộc; ngày có thật; sau Ngày hiệu lực; thời hạn trong `[12, 36]` tháng của L1.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X6-V1 | Ngày có thật, sau Ngày hiệu lực | Có | `09/10/2028` |
| X6-N1 | Để trống | Không | *(trống)* |
| X6-N2 | Sai định dạng hoặc ngày không có thật | Không | `30/02/2028` |
| X6-N3 | Ngày có thật nhưng không sau Ngày hiệu lực | Không | `01/01/2026` |

*Giá trị biên* của Ngày hết hạn, chỉ có nghĩa với dữ liệu thuộc X6-V1. Với Ngày hiệu lực của dữ liệu chuẩn `10/10/2026`, khoảng **đóng** là `[10/10/2026 + 12 tháng − 1 ngày, 10/10/2026 + 36 tháng − 1 ngày]` = `[09/10/2027, 09/10/2029]`, bước 1 ngày; `nom` = 10/10/2026 + (12 + 36) / 2 tháng − 1 ngày = 10/10/2026 + 24 tháng − 1 ngày = 09/10/2028.

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `08/10/2027` | `09/10/2027` | `10/10/2027` | `09/10/2028` | `08/10/2029` | `09/10/2029` | `10/10/2029` |

Khi một ca dùng Ngày hiệu lực khác, Ngày hết hạn danh nghĩa tính lại bằng Ngày hiệu lực + 24 tháng − 1 ngày.

*Bảng quyết định của biến X6:*

- **C1:** Có nhập ngày. **C2:** Đúng định dạng, ngày có thật. **C3:** Sau Ngày hiệu lực. **C4:** Thời hạn trong `[12, 36]` tháng.
- **A1:** "Ngày hết hạn không được để trống". **A2:** "Ngày hết hạn không hợp lệ". **A3:** E3. **A4:** Ngày hết hạn hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X6-N1 | X6-N2 | X6-N3 | min- = `08/10/2027`, max+ = `10/10/2029` | min, min+, nom, max-, max |
| Số giá trị | 1 | 1 | 1 | 2 | 5 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X6:* 4 vùng (1 hợp lệ, 3 không hợp lệ); 7 giá trị biên min- … max+ (không trùng vùng nào); 5 luật → **10 giá trị kiểm thử** (5 không hợp lệ, 5 hợp lệ).

**g) Xét biến X7 – Đơn vị công tác theo HĐ**

*Ràng buộc:* bắt buộc chọn trên cây (cây chỉ có đơn vị đang hoạt động). *Phân vùng:* X7-V1 đã chọn (`Khoa Công nghệ thông tin`); X7-N1 chưa chọn. *Giá trị biên:* không có (tập không có thứ tự).

*Kết luận biến X7:* 2 vùng (1 hợp lệ, 1 không hợp lệ); không có giá trị biên; **2 giá trị kiểm thử**.

**h) Xét biến X8 – Nội dung hợp đồng**

*Ràng buộc:* không bắt buộc, tự do. *Phân vùng:* X8-V1 có nội dung (`Giảng dạy, nghiên cứu khoa học theo phân công của Khoa`); X8-V2 để trống. Cả hai hợp lệ. *Giá trị biên:* không có.

*Kết luận biến X8:* 2 vùng (2 hợp lệ, 0 không hợp lệ); không có giá trị biên; **2 giá trị kiểm thử**.

**i) Xét biến X9 – File PDF bản HĐ giấy**

*Ràng buộc:* không bắt buộc; nếu tải thì phải là tệp `.pdf`. *Phân vùng:* X9-V1 tệp PDF (`HD_2026_101.pdf`); X9-V2 không tải tệp; X9-N1 tệp không phải PDF (`HD_2026_101.docx`). *Giá trị biên:* không có.

*Kết luận biến X9:* 3 vùng (2 hợp lệ, 1 không hợp lệ); không có giá trị biên; **3 giá trị kiểm thử**.

**j) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của bảng quyết định từng biến ở mục a–i); thứ tự điều kiện là thứ tự kiểm tra RB1–RB7.

- **C1:** Không chọn "Hủy" (RB1). **C2:** Mã nhân sự hợp lệ (X1-R4). **C3:** Loại hợp đồng hợp lệ (X2-R3). **C4:** Số HĐ có nhập, đúng loại ký tự (X3-R1, R2 không xảy ra). **C5:** Ngày ký hợp lệ (X4-R4). **C6:** Ngày hiệu lực có nhập, có thật (X5-R1, R2 không xảy ra). **C7:** Ngày hết hạn có nhập, có thật (X6-R1, R2 không xảy ra). **C8:** Đã chọn Đơn vị công tác (X7). **C9:** Tệp đính kèm (nếu có) là PDF (X9). **C10:** Ngày hết hạn sau Ngày hiệu lực, thời hạn trong `[12, 36]` tháng (X6-R3, R4 không xảy ra). **C11:** Ngày hiệu lực sau Ngày kết thúc HĐ cũ (X5-C3). **C12:** Số HĐ chưa có trong CSDL (X3-C3). **C13:** Ngày hiệu lực sau hôm nay (X5-C4).
- **A1:** Quay lại danh sách nhân sự, không lưu. **A2:** "Không thể tạo hợp đồng mới" (E1). **A3:** Báo lỗi Loại hợp đồng (A1, A2 của X2). **A4:** Báo lỗi Số HĐ (A1, A2 của X3). **A5:** Báo lỗi Ngày ký (A1–A3 của X4). **A6:** Báo lỗi Ngày hiệu lực (A1, A2 của X5). **A7:** Báo lỗi Ngày hết hạn (A1, A2 của X6). **A8:** "Vui lòng chọn đơn vị công tác". **A9:** "Chỉ chấp nhận tệp PDF". **A10:** "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3). **A11:** "Số hợp đồng đã tồn tại". **A12:** Lưu thành công, HĐ "Còn hiệu lực". **A13:** Lưu thành công, HĐ "Chưa có hiệu lực".

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 | R11 | R12 | R13 | R14 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T | T | T | T | T | T | T | T | T |
| C2 | – | F | T | T | T | T | T | T | T | T | T | T | T | T |
| C3 | – | – | F | T | T | T | T | T | T | T | T | T | T | T |
| C4 | – | – | – | F | T | T | T | T | T | T | T | T | T | T |
| C5 | – | – | – | – | F | T | T | T | T | T | T | T | T | T |
| C6 | – | – | – | – | – | F | T | T | T | T | T | T | T | T |
| C7 | – | – | – | – | – | – | F | T | T | T | T | T | T | T |
| C8 | – | – | – | – | – | – | – | F | T | T | T | T | T | T |
| C9 | – | – | – | – | – | – | – | – | F | T | T | T | T | T |
| C10 | – | – | – | – | – | – | – | – | – | F | T | T | T | T |
| C11 | – | – | – | – | – | – | – | – | – | – | F | T | T | T |
| C12 | – | – | – | – | – | – | – | – | – | – | – | F | T | T |
| C13 | – | – | – | – | – | – | – | – | – | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 | A7 | A8 | A9 | A10 | A10 | A11 | A12 | A13 |
| Giá trị kiểm thử (từ mục a–i và ca quan hệ RB5) | dữ liệu chuẩn, chọn "Hủy" | X1-R1, R2, R3 | X2-R1, R2 | X3-R1, R2 | X4-R1, R2, R3 | X5-R1, R2 | X6-R1, R2 | X7-N1 | X9-N1 | X6-R3; X6-R4 (min-, max+) | X5-R3 | X3-R3 | X5-R4 (max-, max) | các giá trị hợp lệ của X1–X9; RB5: HĐ cũ chấm dứt trước hạn |
| Số ca kiểm thử | 1 | 3 | 2 | 2 | 3 | 2 | 2 | 1 | 1 | 3 | 1 | 1 | 2 | 15 |

*Kiểm tra đầy đủ:* 4096 + 2048 + 1024 + 512 + 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 8192 = 2¹³.

*Số ca của luật R14 (thành công, HĐ "Chưa có hiệu lực"):* theo quy tắc giá trị biên, mỗi lần chỉ cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: dữ liệu chuẩn (X1-V1 `CB2026101`, X2 k = 1, X3 `HĐ-2026-101`, X4 nom, X5 nom `10/10/2026`, X6 nom, X7-V1, X8-V1, X9-V1).
- X1 chạy qua nom (r = 15), max- (r = 29), max (r = 30): **3** ca. Nhân sự "Chờ gia hạn" luôn đã ký L1 một lần nên ca r = 15 (`CB2026102`) cũng là giá trị max = 2 của X2 – miền k chỉ có {1, 2} nên không tách được; X2 max- = 1 đã có ở ca danh nghĩa. Với ba ca này Ngày hiệu lực danh nghĩa là `01/12/2026` (sau HĐ cũ), Ngày hết hạn `30/11/2028` (24 tháng).
- X4 chạy qua max-, max: **2** ca. X5 chạy qua min+ = `11/10/2026` (min trùng nom ở ca danh nghĩa) và BR5 min, min+ (`CB2026102`): **3** ca. X6 chạy qua min, min+, max-, max: **4** ca.
- 1 ca chỉ nhập trường bắt buộc: X8-V2 (để trống Nội dung), X9-V2 (không tải tệp).
- 1 ca kiểm tra quan hệ X5 với HĐ cũ đã chấm dứt trước hạn: `07/10/2026 < 12/10/2026 < 24/10/2026` (Ngày chấm dứt < Ngày hiệu lực mới < Ngày hết hạn ban đầu). Theo RB5, C11 là T; nếu hệ thống lấy nhầm Ngày hết hạn ban đầu, C11 sẽ thành F và dẫn tới R11 thay vì R14.
- R14 = 1 + 3 + 2 + 3 + 4 + 1 + 1 = **15** ca; R13 (HĐ "Còn hiệu lực") = 2 ca X5 max-, max.

*Kết luận:* bảng quyết định có 14 luật, suy ra **1 + 3 + 2 + 2 + 3 + 2 + 2 + 1 + 1 + 3 + 1 + 1 + 2 + 15 = 39 ca kiểm thử** (22 ca không hợp lệ / hủy, 17 ca thành công).

**k) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* "dữ liệu chuẩn" = Mã nhân sự `CB2026101`, Loại `Hợp đồng xác định thời hạn` (L1), Số HĐ `HĐ-2026-101`, Ngày ký `01/10/2026`, Ngày hiệu lực `10/10/2026`, Ngày hết hạn `09/10/2028`, Đơn vị `Khoa Công nghệ thông tin`, Nội dung `Giảng dạy, nghiên cứu khoa học theo phân công của Khoa`, File `HD_2026_101.pdf`. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với dữ liệu chuẩn. CSDL có sẵn (khôi phục trước mỗi ca): CB2026101 "Chưa hợp đồng", chưa ký L1 lần nào; CB2026102 "Chờ gia hạn", `HĐ-2025-102` (L1, 25/10/2025 – 24/10/2026), đã ký L1 1 lần; CB2026105 "Còn hiệu lực", `HĐ-2025-105` (L1) hết hạn 09/11/2026; CB2026106 "Chờ gia hạn", `HĐ-2025-106` hết hạn 31/10/2026, đã ký L1 2 lần; CB2026107 có `HĐ-2024-107` (L1, ký 1 lần), Ngày hết hạn đặt theo cột Dữ liệu; L2 `Hợp đồng theo mùa vụ` đã ngừng sử dụng. Hôm nay `09/10/2026`.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.25_01** | Hủy khi nhập Mã nhân sự | R1 | 1. Chọn "Thêm mới hợp đồng".<br>2. Nhập Mã nhân sự, chọn "Hủy". | Mã nhân sự: `CB2026101` | Quay lại danh sách nhân sự; không tạo HĐ. |
| **TC_UC1.25_02** | Mã nhân sự để trống | R2 – X1-R1 | 1. Chọn "Thêm mới hợp đồng".<br>2. Nhập Mã nhân sự theo cột Dữ liệu, xác nhận mã. | Mã nhân sự: *(trống)* | Báo "Không thể tạo hợp đồng mới" (E1); use case kết thúc. |
| **TC_UC1.25_03** | Mã nhân sự không tồn tại | R2 – X1-R2 | Như TC_UC1.25_02. | Mã nhân sự: `CB9999999` | Như TC_UC1.25_02. |
| **TC_UC1.25_04** | Nhân sự "Còn hiệu lực", còn 31 ngày (max+) | R2 – X1-R3 | Như TC_UC1.25_02. | Mã nhân sự: `CB2026105` (`HĐ-2025-105` hết hạn `09/11/2026`, r = 31) | Như TC_UC1.25_02. |
| **TC_UC1.25_05** | Chọn loại đã ngừng sử dụng | R3 – X2-R1 | 1. Chọn "Thêm mới hợp đồng", nhập Mã nhân sự.<br>2. Chọn Loại hợp đồng theo cột Dữ liệu. | Mã: `CB2026101`; Loại: `Hợp đồng theo mùa vụ` (L2) | Báo "Loại hợp đồng đã ngừng sử dụng"; quay lại chọn loại, biểu mẫu thông tin HĐ không mở. |
| **TC_UC1.25_06** | Vượt số lần ký L1 (k = 3, max+) | R3 – X2-R2 | Như TC_UC1.25_05. | Mã: `CB2026106` (đã ký L1 2 lần); Loại: L1 | Báo "Vui lòng chọn loại hợp đồng khác." (E2); quay lại chọn loại. |
| **TC_UC1.25_07** | Số HĐ để trống | R4 – X3-R1 | 1. Chọn "Thêm mới hợp đồng", nhập Mã `CB2026101`.<br>2. Chọn L1.<br>3. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>4. Nhấn "Lưu". | Số HĐ: *(trống)* | Báo "Số hợp đồng không được để trống"; giữ dữ liệu đã nhập; không tạo HĐ. |
| **TC_UC1.25_08** | Số HĐ có chữ thường, khoảng trắng, ký tự đặc biệt | R4 – X3-R2 | Như TC_UC1.25_07. | Số HĐ: `hđ 2026#101` | Báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /"; không tạo HĐ. |
| **TC_UC1.25_09** | Ngày ký để trống | R5 – X4-R1 | Như TC_UC1.25_07. | Ngày ký: *(trống)* | Báo "Ngày ký không được để trống"; không tạo HĐ. |
| **TC_UC1.25_10** | Ngày ký không có thật | R5 – X4-R2 | Như TC_UC1.25_07. | Ngày ký: `31/09/2026` | Báo "Ngày ký không hợp lệ"; không tạo HĐ. |
| **TC_UC1.25_11** | Ngày ký sau hôm nay (max+) | R5 – X4-R3 | Như TC_UC1.25_07. | Ngày ký: `10/10/2026` | Báo "Ngày ký không được trong tương lai"; không tạo HĐ. |
| **TC_UC1.25_12** | Ngày hiệu lực để trống | R6 – X5-R1 | Như TC_UC1.25_07. | Ngày hiệu lực: *(trống)* | Báo "Ngày hiệu lực không được để trống"; không tạo HĐ. |
| **TC_UC1.25_13** | Ngày hiệu lực không có thật | R6 – X5-R2 | Như TC_UC1.25_07. | Ngày hiệu lực: `31/11/2026` | Báo "Ngày hiệu lực không hợp lệ"; không tạo HĐ. |
| **TC_UC1.25_14** | Ngày hết hạn để trống | R7 – X6-R1 | Như TC_UC1.25_07. | Ngày hết hạn: *(trống)* | Báo "Ngày hết hạn không được để trống"; không tạo HĐ. |
| **TC_UC1.25_15** | Ngày hết hạn không có thật | R7 – X6-R2 | Như TC_UC1.25_07. | Ngày hết hạn: `30/02/2028` | Báo "Ngày hết hạn không hợp lệ"; không tạo HĐ. |
| **TC_UC1.25_16** | Chưa chọn Đơn vị công tác | R8 – X7-N1 | Như TC_UC1.25_07. | Đơn vị: *(chưa chọn)* | Báo "Vui lòng chọn đơn vị công tác"; không tạo HĐ. |
| **TC_UC1.25_17** | Tệp đính kèm không phải PDF | R9 – X9-N1 | Như TC_UC1.25_07. | File: `HD_2026_101.docx` | Báo "Chỉ chấp nhận tệp PDF"; không tạo HĐ. |
| **TC_UC1.25_18** | Ngày hết hạn trước Ngày hiệu lực | R10 – X6-R3 | Như TC_UC1.25_07. | Ngày hết hạn: `01/01/2026` | Báo "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3); không tạo HĐ. |
| **TC_UC1.25_19** | Thời hạn thiếu 1 ngày so với 12 tháng (min-) | R10 – X6-R4 min- | Như TC_UC1.25_07. | Ngày hết hạn: `08/10/2027` | Như TC_UC1.25_18. |
| **TC_UC1.25_20** | Thời hạn thừa 1 ngày so với 36 tháng (max+) | R10 – X6-R4 max+ | Như TC_UC1.25_07. | Ngày hết hạn: `10/10/2029` | Như TC_UC1.25_18. |
| **TC_UC1.25_21** | Ngày hiệu lực trùng ngày hết hạn HĐ cũ (BR5 min-) | R11 – X5-R3 | 1–4. Như TC_UC1.25_07 với Mã `CB2026102`. | Mã: `CB2026102`; Số HĐ `HĐ-2026-102`; Ngày hiệu lực: `24/10/2026`; Ngày hết hạn `30/11/2028` | Như TC_UC1.25_18; `HĐ-2025-102` giữ nguyên. |
| **TC_UC1.25_22** | Số HĐ đã tồn tại | R12 – X3-R3 | Như TC_UC1.25_07. | Số HĐ: `HĐ-2025-102` | Báo "Số hợp đồng đã tồn tại"; không tạo HĐ. |
| **TC_UC1.25_23** | Ngày hiệu lực hôm qua – HĐ "Còn hiệu lực" (max-) | R13 – X5 max- | 1–4. Như TC_UC1.25_07 với dữ liệu chuẩn, thay trường như cột Dữ liệu. | Ngày hiệu lực: `08/10/2026`; Ngày hết hạn: `07/10/2028` | Báo "Thêm mới hợp đồng thành công"; HĐ `HĐ-2026-101` gắn vào hồ sơ CB2026101, trạng thái "Còn hiệu lực"; trạng thái hợp đồng của nhân sự chuyển "Còn hiệu lực"; số lần ký L1 = 1. |
| **TC_UC1.25_24** | Ngày hiệu lực hôm nay – HĐ "Còn hiệu lực" (max) | R13 – X5 max | Như TC_UC1.25_23. | Ngày hiệu lực: `09/10/2026`; Ngày hết hạn: `08/10/2028` | Như TC_UC1.25_23. |
| **TC_UC1.25_25** | Tạo thành công – giá trị danh nghĩa | R14 – nom | Như TC_UC1.25_23. | Dữ liệu chuẩn | Báo "Thêm mới hợp đồng thành công"; HĐ `HĐ-2026-101` gắn vào hồ sơ CB2026101 kèm tệp PDF, trạng thái "Chưa có hiệu lực"; trạng thái hợp đồng của nhân sự cập nhật theo HĐ mới nhất; số lần ký L1 = 1. |
| **TC_UC1.25_26** | Ký tiếp, HĐ cũ còn 15 ngày (X1 nom, X2 k = 2 max) | R14 – X1 nom, X2 max | Như TC_UC1.25_23 với Mã `CB2026102`. | Mã: `CB2026102`; Số HĐ `HĐ-2026-102`; Ngày hiệu lực `01/12/2026`; Ngày hết hạn `30/11/2028` | Như TC_UC1.25_25 (HĐ `HĐ-2026-102` của CB2026102, "Chưa có hiệu lực"); `HĐ-2025-102` giữ nguyên; số lần ký L1 = 2. |
| **TC_UC1.25_27** | Ký tiếp, HĐ cũ còn 29 ngày (X1 max-) | R14 – X1 max- | Như TC_UC1.25_26 với Mã `CB2026107`. | Mã: `CB2026107` (`HĐ-2024-107` hết hạn `07/11/2026`); Số HĐ `HĐ-2026-107`; Ngày hiệu lực `01/12/2026`; Ngày hết hạn `30/11/2028` | Như TC_UC1.25_26 (HĐ `HĐ-2026-107` của CB2026107). |
| **TC_UC1.25_28** | Ký tiếp, HĐ cũ còn 30 ngày (X1 max) | R14 – X1 max | Như TC_UC1.25_27. | Như TC_UC1.25_27 nhưng `HĐ-2024-107` hết hạn `08/11/2026` | Như TC_UC1.25_27. |
| **TC_UC1.25_29** | Ngày ký hôm qua (max-) | R14 – X4 max- | Như TC_UC1.25_23. | Ngày ký: `08/10/2026` | Như TC_UC1.25_25. |
| **TC_UC1.25_30** | Ngày ký hôm nay (max) | R14 – X4 max | Như TC_UC1.25_23. | Ngày ký: `09/10/2026` | Như TC_UC1.25_25. |
| **TC_UC1.25_31** | Ngày hiệu lực sau hôm nay 2 ngày (min+) | R14 – X5 min+ | Như TC_UC1.25_23. | Ngày hiệu lực: `11/10/2026`; Ngày hết hạn: `10/10/2028` | Như TC_UC1.25_25. |
| **TC_UC1.25_32** | Ngày hiệu lực ngay sau ngày hết hạn HĐ cũ (BR5 min) | R14 – X5 BR5 min | Như TC_UC1.25_26. | Mã: `CB2026102`; Số HĐ `HĐ-2026-102`; Ngày hiệu lực `25/10/2026`; Ngày hết hạn `24/10/2028` | Như TC_UC1.25_26. |
| **TC_UC1.25_33** | Ngày hiệu lực sau ngày hết hạn HĐ cũ 2 ngày (BR5 min+) | R14 – X5 BR5 min+ | Như TC_UC1.25_26. | Mã: `CB2026102`; Số HĐ `HĐ-2026-102`; Ngày hiệu lực `26/10/2026`; Ngày hết hạn `25/10/2028` | Như TC_UC1.25_26. |
| **TC_UC1.25_34** | Thời hạn đúng 12 tháng (min) | R14 – X6 min | Như TC_UC1.25_23. | Ngày hết hạn: `09/10/2027` | Như TC_UC1.25_25. |
| **TC_UC1.25_35** | Thời hạn 12 tháng + 1 ngày (min+) | R14 – X6 min+ | Như TC_UC1.25_23. | Ngày hết hạn: `10/10/2027` | Như TC_UC1.25_25. |
| **TC_UC1.25_36** | Thời hạn 36 tháng − 1 ngày (max-) | R14 – X6 max- | Như TC_UC1.25_23. | Ngày hết hạn: `08/10/2029` | Như TC_UC1.25_25. |
| **TC_UC1.25_37** | Thời hạn đúng 36 tháng (max) | R14 – X6 max | Như TC_UC1.25_23. | Ngày hết hạn: `09/10/2029` | Như TC_UC1.25_25. |
| **TC_UC1.25_38** | Chỉ nhập trường bắt buộc | R14 – X8-V2, X9-V2 | Như TC_UC1.25_23, để trống Nội dung, không tải tệp. | Nội dung: *(trống)*; File: *(không tải)* | Như TC_UC1.25_25 nhưng HĐ không có nội dung và tệp đính kèm. |
| **TC_UC1.25_39** | Ký tiếp sau ngày chấm dứt nhưng trước ngày hết hạn ban đầu | R14 – X5-R5, RB5 (C11 = T) | 1. Chuẩn bị CB2026108 không có HĐ đang áp dụng, từng ký L1 một lần: `HĐ-2025-108` có hiệu lực từ `25/10/2025`, hết hạn ban đầu `24/10/2026`, đã chấm dứt ngày `07/10/2026`.<br>2. Thêm HĐ loại L1 cho CB2026108, nhập dữ liệu và nhấn "Lưu". | Số HĐ chưa dùng: `HĐ-2026-108`; Ngày hiệu lực: `12/10/2026`; Ngày hết hạn: `11/10/2028`; các trường khác theo dữ liệu chuẩn. | Báo "Thêm mới hợp đồng thành công"; thêm một HĐ của CB2026108 với ngày đã nhập, trạng thái "Chưa có hiệu lực"; số lần ký L1 = 2; Ngày chấm dứt và Ngày hết hạn ban đầu của `HĐ-2025-108` giữ nguyên. |

#### 7.3. Kiểm thử hộp trắng

*Quy ước:* `db.xxx()` là hàm truy vấn CSDL, mỗi lời gọi là 1 câu lệnh; các câu lệnh tuần tự liền nhau được gộp thành một đỉnh; mọi `throw` / `return` nối về đỉnh `end`. Số đỉnh N tính cả `start` và `end`. Hôm nay = `2026-10-09` (`db.today()`); ngày lưu dạng chuỗi `YYYY-MM-DD` nên so sánh trực tiếp được; `UUID-0` là mã không tồn tại.

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `createContract(employeeId, data)` – tạo hợp đồng mới cho nhân sự. Điểm cuối API tham chiếu: `POST /api/employees/:id/contracts`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function createContract(employeeId, data) {
  const employee = await db.findEmployee(employeeId);                  // 1
  if (!employee || employee.contractStatus === "valid")                // 2
    throw new Error("Không thể tạo hợp đồng mới");                     // 3
  const type = await db.findActiveContractType(data.contractTypeId);   // 4
  if (!type)                                                           // 5
    throw new Error("Loại hợp đồng đã ngừng sử dụng");                 // 6
  if (data.effectiveTo <= data.effectiveFrom)                          // 7
    throw new Error("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"); // 8
  const existing = await db.findContractByNo(data.contractNo);         // 9
  if (existing)                                                        // 10
    throw new Error("Số hợp đồng đã tồn tại");                         // 11
  const contract = await db.insertContract(employeeId, data);          // 12
  return contract;                                                     // 13
}
```

*Ghi chú:* `db.findActiveContractType()` chỉ trả về loại hợp đồng đang sử dụng, loại đã ngừng sử dụng trả về `null`.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: không có nhân sự / HĐ còn hiệu lực"| n3[3]
    n2 -->|"S: được tạo HĐ"| n4[4]
    n4 --> n5{5}
    n5 -->|"Đ: loại HĐ ngừng sử dụng"| n6[6]
    n5 -->|"S: loại HĐ đang dùng"| n7{7}
    n7 -->|"Đ: ngày hết hạn ≤ ngày hiệu lực"| n8[8]
    n7 -->|"S: thời gian hợp lệ"| n9[9]
    n9 --> n10{10}
    n10 -->|"Đ: trùng số HĐ"| n11[11]
    n10 -->|"S: số HĐ mới"| n1213["12,13"]
    n3 --> E(((end)))
    n6 --> E
    n8 --> E
    n11 --> E
    n1213 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 4 lệnh `throw` (câu 3, 6, 8, 11) và lệnh `return` (câu 13) nằm trên 5 nhánh khác nhau, mỗi lệnh kết thúc hàm, nên cần 5 đường: một đường thành công đi nhánh Sai ở mọi điểm quyết định, và 4 đường dừng ở từng lệnh `throw`. Đầu vào chọn sao cho các điểm quyết định đứng trước nhận nhánh Sai, điểm ngay trước lệnh `throw` nhận nhánh Đúng; đầu ra mong đợi là giá trị trả về hoặc thông báo lỗi ở cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.25_01 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 12 → 13 → end | `employeeId` = CB2026101 ("Chưa hợp đồng"); `contractTypeId` = L1, `contractNo` = "HĐ-2026-101" (chưa có), `effectiveFrom` = "2026-10-10", `effectiveTo` = "2028-10-09" | Trả về hợp đồng mới `HĐ-2026-101` | Đúng như mong đợi |
| WB_UC1.25_02 | start → 1 → 2 → 3 → end | `employeeId` = CB9999999 (không tồn tại); data như ca 01 | Lỗi "Không thể tạo hợp đồng mới" | Đúng như mong đợi |
| WB_UC1.25_04 | start → 1 → 2 → 4 → 5 → 6 → end | `employeeId` = CB2026101; data như ca 01 nhưng `contractTypeId` = L2 (ngừng sử dụng) | Lỗi "Loại hợp đồng đã ngừng sử dụng" | Đúng như mong đợi |
| WB_UC1.25_05 | start → 1 → 2 → 4 → 5 → 7 → 8 → end | `employeeId` = CB2026101; data như ca 01 nhưng `effectiveTo` = "2026-01-01" (trước ngày hiệu lực) | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | Đúng như mong đợi |
| WB_UC1.25_06 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → end | `employeeId` = CB2026101; data như ca 01 nhưng `contractNo` = "HĐ-2025-102" (đã có) | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi |

**Độ bao phủ C1 = 13/13 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.25_01, WB_UC1.25_02, WB_UC1.25_04, WB_UC1.25_05, WB_UC1.25_06}** (5 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca 01 đi nhánh Sai ở cả 4 điểm quyết định; mỗi ca 02, 04, 05, 06 lật đúng một điểm quyết định sang nhánh Đúng (đổi đúng phần dữ liệu quyết định nhánh đó), các điểm đứng trước giữ nhánh Sai.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!employee \|\| employee.contractStatus === "valid"` | WB_UC1.25_02 | WB_UC1.25_01, 04, 05, 06 |
| 5 | `!type` | WB_UC1.25_04 | WB_UC1.25_01, 05, 06 |
| 7 | `data.effectiveTo <= data.effectiveFrom` | WB_UC1.25_05 | WB_UC1.25_01, 06 |
| 10 | `existing` | WB_UC1.25_06 | WB_UC1.25_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.25_01 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 12 → 13 → end | `employeeId` = CB2026101 ("Chưa hợp đồng"); L1, "HĐ-2026-101", "2026-10-10" – "2028-10-09" | Trả về hợp đồng mới `HĐ-2026-101` | Đúng như mong đợi |
| WB_UC1.25_02 | start → 1 → 2 → 3 → end | `employeeId` = CB9999999 | Lỗi "Không thể tạo hợp đồng mới" | Đúng như mong đợi |
| WB_UC1.25_04 | start → 1 → 2 → 4 → 5 → 6 → end | `employeeId` = CB2026101; `contractTypeId` = L2 (ngừng sử dụng) | Lỗi "Loại hợp đồng đã ngừng sử dụng" | Đúng như mong đợi |
| WB_UC1.25_05 | start → 1 → 2 → 4 → 5 → 7 → 8 → end | `employeeId` = CB2026101; `effectiveTo` = "2026-01-01" (trước `effectiveFrom`) | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | Đúng như mong đợi |
| WB_UC1.25_06 | start → 1 → 2 → 4 → 5 → 7 → 9 → 10 → 11 → end | `employeeId` = CB2026101; `contractNo` = "HĐ-2025-102" (đã có) | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

*Kết luận C2:* bộ ca **{WB_UC1.25_01, WB_UC1.25_02, WB_UC1.25_04, WB_UC1.25_05, WB_UC1.25_06}** (5 ca) đạt C2 = 100%.

*Độ phức tạp cyclomatic:* đồ thị mục b có N = 14 đỉnh (kể cả `start`, `end`) và E = 17 cạnh → V(G) = E − N + 2 = 17 − 14 + 2 = **5**; đối chiếu V(G) = P + 1 = 4 + 1 = 5 (P = 4 điểm quyết định: câu 2, 5, 7, 10). 5 đường cơ sở: B1 = start, 1, 2, 4, 5, 7, 9, 10, 12–13, end (WB_UC1.25_01); B2 = start, 1, 2, 3, end (WB_UC1.25_02); B3 = start, 1, 2, 4, 5, 6, end (WB_UC1.25_04); B4 = start, 1, 2, 4, 5, 7, 8, end (WB_UC1.25_05); B5 = start, 1, 2, 4, 5, 7, 9, 10, 11, end (WB_UC1.25_06). Mỗi đường B2–B5 lật đúng một điểm quyết định của B1 nên 5 đường độc lập tuyến tính; bộ ca C2 ở trên chính là bộ đường cơ sở.

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 2 tách thành **2a** `!employee` và **2b** `employee.contractStatus === "valid"`; với `||`, 2a Đúng thì sang câu 3 luôn, không xét 2b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2a{"2a: !employee"}
    n2a -->|Đ| n3[3]
    n2a -->|S| n2b{"2b: status = valid"}
    n2b -->|Đ| n3
    n2b -->|S| n4[4]
    n4 --> n5{5}
    n5 -->|Đ| n6[6]
    n5 -->|S| n7{7}
    n7 -->|Đ| n8[8]
    n7 -->|S| n9[9]
    n9 --> n10{10}
    n10 -->|Đ| n11[11]
    n10 -->|S| n1213["12,13"]
    n3 --> E(((end)))
    n6 --> E
    n8 --> E
    n11 --> E
    n1213 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* ca 02 (nhân sự không tồn tại) cho 2a = Đ nhưng do đánh giá tắt của `||` nên 2b không được xét; muốn 2b = Đ thì nhân sự phải **tồn tại** và đang có hợp đồng `valid` → thêm ca 03. Các điều kiện đơn 5, 7, 10 đã được phủ Đ/S như ở C2.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2a | `!employee` | WB_UC1.25_02 | WB_UC1.25_01, 03, 04, 05, 06 |
| 2b | `employee.contractStatus === "valid"` | WB_UC1.25_03 | WB_UC1.25_01, 04, 05, 06 |
| 5 | `!type` | WB_UC1.25_04 | WB_UC1.25_01, 05, 06 |
| 7 | `data.effectiveTo <= data.effectiveFrom` | WB_UC1.25_05 | WB_UC1.25_01, 06 |
| 10 | `existing` | WB_UC1.25_06 | WB_UC1.25_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.25_01 | start → 1 → 2a → 2b → 4 → 5 → 7 → 9 → 10 → 12 → 13 → end | `employeeId` = CB2026101 ("Chưa hợp đồng"); L1, "HĐ-2026-101", "2026-10-10" – "2028-10-09" | Trả về hợp đồng mới `HĐ-2026-101` | Đúng như mong đợi |
| WB_UC1.25_02 | start → 1 → 2a → 3 → end | `employeeId` = CB9999999 | Lỗi "Không thể tạo hợp đồng mới" | Đúng như mong đợi |
| WB_UC1.25_03 | start → 1 → 2a → 2b → 3 → end | `employeeId` = CB2026105 (có `HĐ-2025-105` đang `valid`, còn 31 ngày); data như ca 01 | Lỗi "Không thể tạo hợp đồng mới" | Đúng như mong đợi |
| WB_UC1.25_04 | start → 1 → 2a → 2b → 4 → 5 → 6 → end | `employeeId` = CB2026101; `contractTypeId` = L2 (ngừng sử dụng) | Lỗi "Loại hợp đồng đã ngừng sử dụng" | Đúng như mong đợi |
| WB_UC1.25_05 | start → 1 → 2a → 2b → 4 → 5 → 7 → 8 → end | `employeeId` = CB2026101; `effectiveTo` = "2026-01-01" | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | Đúng như mong đợi |
| WB_UC1.25_06 | start → 1 → 2a → 2b → 4 → 5 → 7 → 9 → 10 → 11 → end | `employeeId` = CB2026101; `contractNo` = "HĐ-2025-102" (đã có) | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (2a, 2b, 5, 7, 10 đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.25_01, WB_UC1.25_02, WB_UC1.25_03, WB_UC1.25_04, WB_UC1.25_05, WB_UC1.25_06}** (6 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `employeeId`, `data`; đỉnh `if` không def, không c-use (ghi `Null`), biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 4, 7, 9, 12 (`throw`) và 14 (`return`); các đỉnh này nối về đỉnh `end` chung của đồ thị (`end` không def, không use nên không ghi vào Bảng 1). Hàm không có vòng lặp nên không có kiểm thử vòng lặp.

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `employeeId`, `data` – def tham số |
| 2 | `const employee = await db.findEmployee(employeeId)` (câu 1) |
| 3 | `if (!employee \|\| employee.contractStatus === "valid")` (câu 2) |
| 4 | `throw new Error("Không thể tạo hợp đồng mới")` (câu 3) |
| 5 | `const type = await db.findActiveContractType(data.contractTypeId)` (câu 4) |
| 6 | `if (!type)` (câu 5) |
| 7 | `throw new Error("Loại hợp đồng đã ngừng sử dụng")` (câu 6) |
| 8 | `if (data.effectiveTo <= data.effectiveFrom)` (câu 7) |
| 9 | `throw new Error("Thời gian hợp đồng không hợp lệ …")` (câu 8) |
| 10 | `const existing = await db.findContractByNo(data.contractNo)` (câu 9) |
| 11 | `if (existing)` (câu 10) |
| 12 | `throw new Error("Số hợp đồng đã tồn tại")` (câu 11) |
| 13 | `const contract = await db.insertContract(employeeId, data)` (câu 12) |
| 14 | `return contract` (câu 13) |

```mermaid
flowchart TD
    n1["1: employeeId, data"] --> n2["2: employee = findEmployee(employeeId)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!employee OR status = valid"| n4(["4: throw"])
    n3 -->|"~(!employee OR status = valid)"| n5["5: type = findActiveContractType(data.contractTypeId)"]
    n5 --> n6{"6: Null"}
    n6 -->|"!type"| n7(["7: throw"])
    n6 -->|"~!type"| n8{"8: Null"}
    n8 -->|"effectiveTo ≤ effectiveFrom"| n9(["9: throw"])
    n8 -->|"~(effectiveTo ≤ effectiveFrom)"| n10["10: existing = findContractByNo(data.contractNo)"]
    n10 --> n11{"11: Null"}
    n11 -->|"existing"| n12(["12: throw"])
    n11 -->|"~existing"| n13["13: contract = insertContract(employeeId, data)"]
    n13 --> n14(["14: return contract"])
    n4 --> E(((end)))
    n7 --> E
    n9 --> E
    n12 --> E
    n14 --> E
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {employeeId, data} | {} |
| 2 | {employee} | {employeeId} |
| 3 | {} | {} |
| 4 | {} | {} |
| 5 | {type} | {data} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {} | {} |
| 10 | {existing} | {data} |
| 11 | {} | {} |
| 12 | {} | {} |
| 13 | {contract} | {employeeId, data} |
| 14 | {} | {contract} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `2→3`, `5→6`, `10→11`, `13→14` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (3, 4) | `!employee \|\| employee.contractStatus === "valid"` | {employee} |
| (3, 5) | `~(!employee \|\| employee.contractStatus === "valid")` | {employee} |
| (6, 7) | `!type` | {type} |
| (6, 8) | `~(!type)` | {type} |
| (8, 9) | `data.effectiveTo <= data.effectiveFrom` | {data} |
| (8, 10) | `~(data.effectiveTo <= data.effectiveFrom)` | {data} |
| (11, 12) | `existing` | {existing} |
| (11, 13) | `~existing` | {existing} |

*Các biến:* hàm có **6 biến** – 2 tham số `employeeId`, `data` và 4 biến cục bộ `employee`, `type`, `existing`, `contract` (`db` là module dùng chung, không def trong hàm nên không xét).

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | employeeId | 1 | c-use đỉnh 2 | 1-2 |
| 2 | employeeId | 1 | c-use đỉnh 13 | 1-2-3-5-6-8-10-11-13 |
| 3 | data | 1 | c-use đỉnh 5 | 1-2-3-5 |
| 4 | data | 1 | c-use đỉnh 10 | 1-2-3-5-6-8-10 |
| 5 | data | 1 | c-use đỉnh 13 | 1-2-3-5-6-8-10-11-13 |
| 6 | data | 1 | p-use cạnh (8, 9) | 1-2-3-5-6-8-9 |
| 7 | data | 1 | p-use cạnh (8, 10) | 1-2-3-5-6-8-10 |
| 8 | employee | 2 | p-use cạnh (3, 4) | 2-3-4 |
| 9 | employee | 2 | p-use cạnh (3, 5) | 2-3-5 |
| 10 | type | 5 | p-use cạnh (6, 7) | 5-6-7 |
| 11 | type | 5 | p-use cạnh (6, 8) | 5-6-8 |
| 12 | existing | 10 | p-use cạnh (11, 12) | 10-11-12 |
| 13 | existing | 10 | p-use cạnh (11, 13) | 10-11-13 |
| 14 | contract | 13 | c-use đỉnh 14 | 13-14 |

Không biến nào bị gán lại sau khi gán lần đầu nên mọi đường trong bảng đều là def-clear; mỗi biến đều được gán trước khi dùng và được dùng sau khi gán, nên không có bất thường dòng dữ liệu. *Nhận xét:* `type` chỉ được dùng ở p-use của cạnh (6, ·); các thuộc tính thời hạn tối thiểu / tối đa của loại HĐ không bao giờ được dùng – dấu hiệu hàm thiếu kiểm tra thời hạn theo loại HĐ (khớp với lỗi do ca UT_UC1.25_07 phát hiện ở phần kiểm thử đơn vị). Ngoài ra không có biến nào chứa HĐ cũ của nhân sự, nên ràng buộc "Ngày hiệu lực sau HĐ cũ" cũng không được kiểm tra (khớp lỗi do UT_UC1.25_08 phát hiện).

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-5-6-8-10-11-13-14 (tạo thành công)
- **P2** = 1-2-3-4 (nhân sự không tồn tại hoặc "Còn hiệu lực")
- **P3** = 1-2-3-5-6-7 (loại HĐ ngừng sử dụng)
- **P4** = 1-2-3-5-6-8-9 (Ngày hết hạn không sau Ngày hiệu lực)
- **P5** = 1-2-3-5-6-8-10-11-12 (Số HĐ trùng)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `employeeId` | {P1}: P1 chứa 1-2 (def tại 1 → c-use tại 2) | {P1}: P1 chứa cả 1-2 và 1-2-…-13 | không áp dụng – không có p-use | {P1}: hai du-path đều nằm trên P1 |
| `data` | {P1}: P1 chứa 1-2-3-5 | {P1}: P1 tới cả 3 c-use tại 5, 10, 13 | {P1, P4}: cạnh (8, 10) chỉ có ở P1, (8, 9) chỉ có ở P4 | {P1, P4}: P1 phủ du-path #3, 4, 5, 7; P4 phủ #6 |
| `employee` | {P1} (2-3-5) | không áp dụng – không có c-use | {P1, P2}: (3, 5) ở P1, (3, 4) ở P2 | {P1, P2} |
| `type` | {P1} (5-6-8) | không áp dụng – không có c-use | {P1, P3}: (6, 8) ở P1, (6, 7) ở P3 | {P1, P3} |
| `existing` | {P1} (10-11-13) | không áp dụng – không có c-use | {P1, P5}: (11, 13) ở P1, (11, 12) ở P5 | {P1, P5} |
| `contract` | {P1} (13-14) | {P1} | không áp dụng – không có p-use | {P1} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `~(!employee ∨ status = valid)` ∧ `~(!type)` ∧ `~(effectiveTo ≤ effectiveFrom)` ∧ `~existing` | Nhân sự có thật, chưa hợp đồng (CB2026101); L1; "2026-10-10" – "2028-10-09"; số "HĐ-2026-101" chưa có |
| P2 | `!employee ∨ status = valid` | `employeeId` không tồn tại (CB9999999) |
| P3 | `~(!employee ∨ status = valid)` ∧ `!type` | Nhân sự hợp lệ (CB2026101); `contractTypeId` = L2 (ngừng sử dụng) |
| P4 | `~(!employee ∨ status = valid)` ∧ `~(!type)` ∧ `effectiveTo ≤ effectiveFrom` | CB2026101; L1; `effectiveTo` = "2026-01-01" < `effectiveFrom` = "2026-10-10" |
| P5 | `~(!employee ∨ status = valid)` ∧ `~(!type)` ∧ `~(effectiveTo ≤ effectiveFrom)` ∧ `existing` | CB2026101; L1; ngày hợp lệ; số "HĐ-2025-102" đã có |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Phủ cho |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.25_01 | P1 | `employeeId` = CB2026101; L1, "HĐ-2026-101", "2026-10-10" – "2028-10-09" | Trả về hợp đồng mới `HĐ-2026-101` | Đúng như mong đợi | All-defs của cả 6 biến; All-c-uses của `employeeId`, `data`, `contract`; p-use (3, 5), (6, 8), (8, 10), (11, 13) |
| DF_UC1.25_02 | P2 | `employeeId` = CB9999999 | Lỗi "Không thể tạo hợp đồng mới" | Đúng như mong đợi | All-p-uses của `employee` (cạnh (3, 4)) |
| DF_UC1.25_03 | P3 | `employeeId` = CB2026101; `contractTypeId` = L2 | Lỗi "Loại hợp đồng đã ngừng sử dụng" | Đúng như mong đợi | All-p-uses của `type` (cạnh (6, 7)) |
| DF_UC1.25_04 | P4 | `employeeId` = CB2026101; `effectiveTo` = "2026-01-01" | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | Đúng như mong đợi | All-p-uses của `data` (cạnh (8, 9)) |
| DF_UC1.25_05 | P5 | `employeeId` = CB2026101; `contractNo` = "HĐ-2025-102" (đã có) | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi | All-p-uses của `existing` (cạnh (11, 12)) |

*Kết luận dòng dữ liệu:* bộ 5 ca **{DF_UC1.25_01 … DF_UC1.25_05}** (trùng WB_UC1.25_01, 02, 04, 05, 06) đạt **All-du-paths** cho cả 6 biến `employeeId`, `data`, `employee`, `type`, `existing`, `contract`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

#### 7.4. Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* `createContract()` (UC 1.25), `updateContract()` (UC 1.27), `terminateContract()` (UC 1.28). Lớp truy cập CSDL được thay bằng stub.

*Phần dùng chung của tệp kiểm thử:*

```ts
import { beforeEach, describe, expect, test, vi } from "vitest";
import { createContract, terminateContract, updateContract } from "../src/contracts/contracts.service";
import { db } from "../src/contracts/db";

vi.mock("../src/contracts/db");

// Dữ liệu mẫu lấy từ "Dữ liệu chung" của các bảng ca kiểm thử hộp đen UC 1.25, 1.27, 1.28 (hôm nay 09/10/2026).
const HOM_NAY = "2026-10-09";
const L1 = { id: "L1", name: "Hợp đồng xác định thời hạn", minMonths: 12, maxMonths: 36 };
const NV = {
  CB2026101: { id: "CB2026101", contractStatus: "none" },   // "Chưa hợp đồng"
  CB2026105: { id: "CB2026105", contractStatus: "valid" },  // "Còn hiệu lực", HĐ-2025-105 còn 31 ngày
  // "Chờ gia hạn": HĐ cũ HĐ-2025-102 (L1) hết hạn 2026-10-24
  CB2026102: { id: "CB2026102", contractStatus: "pending_renewal", currentContract: { contractNo: "HĐ-2025-102", effectiveTo: "2026-10-24" } },
};
const HD = {
  "HĐ-2026-130": { id: "HĐ-2026-130", status: "not_effective", effectiveFrom: "2026-10-19", employeeId: "CB2026130" },
  "HĐ-2025-131": { id: "HĐ-2025-131", status: "valid", effectiveFrom: "2025-10-01", employeeId: "CB2026131" },
  "HĐ-2026-134": { id: "HĐ-2026-134", status: "not_effective", effectiveFrom: "2026-10-09", employeeId: "CB2026134" },
  "HĐ-2025-120": { id: "HĐ-2025-120", status: "valid", effectiveFrom: "2025-10-01", effectiveTo: "2027-09-30", employeeId: "CB2026120" },
  "HĐ-2025-121": { id: "HĐ-2025-121", status: "valid", effectiveFrom: "2025-10-01", effectiveTo: "2027-09-30", employeeId: "CB2026121" },
  "HĐ-2026-123": { id: "HĐ-2026-123", status: "not_effective", effectiveFrom: "2026-10-20", effectiveTo: "2027-10-19", employeeId: "CB2026122" },
};
const SO_HD_DA_CO = "HĐ-2026-101";
// Dữ liệu chuẩn của bảng ca hộp đen UC 1.25 (TC_UC1.25_25): L1, HĐ-2026-101, 10/10/2026 – 09/10/2028.
const HOP_DONG_MOI = { contractTypeId: "L1", contractNo: "HĐ-2026-101", effectiveFrom: "2026-10-10", effectiveTo: "2028-10-09" };
// Dữ liệu chuẩn của bảng ca hộp đen UC 1.27 (TC_UC1.27_22): sửa HĐ-2026-130.
const SUA_HD_130 = { contractNo: "HĐ-2026-130A", effectiveFrom: "2026-10-20", effectiveTo: "2028-10-19" };
// Dữ liệu chuẩn của bảng ca hộp đen UC 1.28 (TC_UC1.28_11).
const CHAM_DUT = { terminatedOn: "2026-09-30", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" };

function givenContractData({ soHdDaCo = [] } = {}) {
  vi.mocked(db.today).mockReturnValue(HOM_NAY);
  vi.mocked(db.findEmployee).mockImplementation(async (id) => NV[id]);
  vi.mocked(db.findActiveContractType).mockImplementation(async (id) => (id === "L1" ? L1 : null));
  vi.mocked(db.findContractByNo).mockImplementation(async (no) => (soHdDaCo.includes(no) ? { contractNo: no } : null));
  vi.mocked(db.findOtherContractByNo).mockImplementation(async (no) => (no === SO_HD_DA_CO ? { contractNo: no } : null));
  vi.mocked(db.insertContract).mockImplementation(async (employeeId, data) => ({ employeeId, ...data }));
  vi.mocked(db.findContract).mockImplementation(async (id) => HD[id]);
  vi.mocked(db.updateContract).mockImplementation(async (id, data) => ({ ...HD[id], ...data }));
  vi.mocked(db.countValidContracts).mockImplementation(async (employeeId) => (employeeId === "CB2026121" ? 1 : 0));
}

beforeEach(() => {
  vi.resetAllMocks();
});
```

- `HOM_NAY = "2026-10-09"` là giá trị stub `db.today()` trả về – trùng ngày thực hiện kiểm thử của các bảng ca hộp đen (`09/10/2026`) và quy ước "hôm nay" của phần hộp trắng.
- `L1` là loại hợp đồng xác định thời hạn đang sử dụng (thời hạn 12–36 tháng); loại `L2` (`Hợp đồng theo mùa vụ`) đã ngừng sử dụng nên `findActiveContractType("L2")` trả về `null`.
- `NV`, `HD` là nhân sự và hợp đồng lấy từ phần *Dữ liệu chung* của các bảng ca hộp đen; mã không có trong `NV` / `HD` (`CB9999999`, `UUID-0`) thì stub trả về `undefined`. Nhân sự CB2026102 mang kèm HĐ đang áp dụng (`currentContract`, hết hạn `2026-10-24`) đúng như dữ liệu chung của UC 1.25; hàm `createContract` hiện không đọc thông tin này.
- `HOP_DONG_MOI`, `SUA_HD_130`, `CHAM_DUT` là **dữ liệu chuẩn** của bảng ca hộp đen UC 1.25, 1.27, 1.28; mỗi test chỉ ghi đè trường mà ca hộp đen tương ứng thay đổi (`{ ...HOP_DONG_MOI, <trường>: <giá trị> }`), đúng như cột *Dữ liệu kiểm thử* của ca đó.
- `givenContractData(...)` dựng stub dùng chung cho cả ba hàm, tham số `soHdDaCo` cho biết số hợp đồng nào đã tồn tại.

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `createContract(employeeId, data)`; mã kiểm thử nằm trong khối `describe("createContract …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function createContract(employeeId, data) {
  const employee = await db.findEmployee(employeeId);                  // 1
  if (!employee || employee.contractStatus === "valid")                // 2
    throw new Error("Không thể tạo hợp đồng mới");                     // 3
  const type = await db.findActiveContractType(data.contractTypeId);   // 4
  if (!type)                                                           // 5
    throw new Error("Loại hợp đồng đã ngừng sử dụng");                 // 6
  if (data.effectiveTo <= data.effectiveFrom)                          // 7
    throw new Error("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"); // 8
  const existing = await db.findContractByNo(data.contractNo);         // 9
  if (existing)                                                        // 10
    throw new Error("Số hợp đồng đã tồn tại");                         // 11
  const contract = await db.insertContract(employeeId, data);          // 12
  return contract;                                                     // 13
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `employeeId`, `data` (`contractTypeId`, `contractNo`, `effectiveFrom`, `effectiveTo`) và **giá trị do CSDL trả về** ở câu 1 (`db.findEmployee`), câu 4 (`db.findActiveContractType`), câu 9 (`db.findContractByNo`). Ba lời gọi này được thay bằng **stub** (dựng bởi `givenContractData`), nhờ đó test điều khiển được hàm đi vào nhánh mong muốn. *Đầu ra của đơn vị* là giá trị `return` ở câu 13 hoặc lỗi `throw` ở câu 3, 6, 8, 11; ngoài ra còn kiểm tra **tác dụng phụ** – câu 12 `db.insertContract` có được gọi hay không (có gọi nghĩa là đã ghi hợp đồng vào CSDL).

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 2 `!employee` (2a) | Đ | `employeeId` = `CB9999999` → stub `findEmployee` → `undefined` | Câu 3: lỗi "Không thể tạo hợp đồng mới"; `insertContract` không được gọi | UT_02 |
| Câu 2 `employee.contractStatus === "valid"` (2b) | Đ | Stub `findEmployee` → nhân sự `contractStatus: "valid"` (CB2026105) | Như câu 3 ở trên | UT_03 |
| | S | Stub `findEmployee` → nhân sự `contractStatus: "none"` (CB2026101) | (đi tiếp câu 4) | UT_01, 04, 05, 06 |
| Câu 5 `if (!type)` | Đ | `contractTypeId` = `L2` → stub `findActiveContractType` → `null` | Câu 6: lỗi "Loại hợp đồng đã ngừng sử dụng"; `insertContract` không được gọi | UT_04 |
| | S | `contractTypeId` = `L1` → stub trả về `L1` | (đi tiếp câu 7) | UT_01, 05, 06 |
| Câu 7 `data.effectiveTo <= data.effectiveFrom` | Đ | `effectiveTo` = `2026-01-01` ≤ `effectiveFrom` = `2026-10-10` | Câu 8: lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"; `insertContract` không được gọi | UT_05 |
| | S | `effectiveTo` = `2028-10-09` > `effectiveFrom` | (đi tiếp câu 9) | UT_01, 06 |
| Câu 10 `if (existing)` | Đ | `contractNo` = `HĐ-2025-102` → stub `findContractByNo` → hợp đồng đã có | Câu 11: lỗi "Số hợp đồng đã tồn tại"; `insertContract` không được gọi | UT_06 |
| | S | Stub `findContractByNo` → `null` | Câu 12, 13: `insertContract` được gọi với `("CB2026101", data)`; trả về hợp đồng mới | UT_01 |
| Đặc tả: thời hạn 12–36 tháng của L1 (câu 7 chưa kiểm) | Thời hạn thiếu 1 ngày so với 12 tháng | `effectiveFrom` = `2026-10-10`, `effectiveTo` = `2027-10-08` | Theo đặc tả: lỗi như câu 8 | UT_07 |
| Đặc tả: Ngày hiệu lực sau ngày kết thúc HĐ cũ (hàm không đọc HĐ cũ) | Ngày hiệu lực trùng ngày hết hạn HĐ cũ | `employeeId` = `CB2026102` (HĐ cũ hết hạn `2026-10-24`), `effectiveFrom` = `2026-10-24`, `effectiveTo` = `2028-11-30` | Theo đặc tả: lỗi như câu 8 | UT_08 |

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.25 (cột *Dữ liệu kiểm thử*, trên nền *dữ liệu chuẩn* `HOP_DONG_MOI`); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.25_01–06). Mỗi ca hộp đen được chuyển thành tham số và giá trị stub: Mã nhân sự → `employeeId` + nhân sự `findEmployee` trả về (trạng thái "Còn hiệu lực" → `contractStatus: "valid"`); loại ngừng sử dụng → `findActiveContractType` trả `null`; "Số HĐ đã có trong CSDL" → `soHdDaCo`. Ngày `dd/mm/yyyy` của ca hộp đen được ghi theo dạng `yyyy-mm-dd` mà hàm nhận. Các ràng buộc do biểu mẫu kiểm tra (trường trống, ngày không có thật, Ngày ký, loại tệp, số lần ký – TC_UC1.25_06–17) và trạng thái HĐ được gán khi lưu không nằm trong hàm `createContract` nên không có ca đơn vị tương ứng. Riêng UT_UC1.25_07 (TC_UC1.25_19 – `min-` của Ngày hết hạn) và UT_UC1.25_08 (TC_UC1.25_21 – Ngày hiệu lực trùng ngày hết hạn HĐ cũ) kiểm tra hai phần của RB5 mà câu 7 chưa cài đặt; TC_UC1.25_20 (`max+` của thời hạn) cùng nguyên nhân với UT_UC1.25_07 nên không thêm ca đơn vị riêng.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.25_01 | WB_UC1.25_01 (P1) | TC_UC1.25_25 | `employeeId` = `CB2026101`; `data` = `HOP_DONG_MOI` (L1, `HĐ-2026-101`, `2026-10-10` – `2028-10-09`) | `findEmployee` → `contractStatus: "none"`; `findActiveContractType` → `L1`; `findContractByNo` → `null`; `insertContract` → `{ employeeId, ...data }` | Trả về hợp đồng `contractNo` = `HĐ-2026-101`; `insertContract` được gọi với `("CB2026101", HOP_DONG_MOI)` | Đạt |
| UT_UC1.25_02 | WB_UC1.25_02 (P2, 2a Đ) | TC_UC1.25_03 | `employeeId` = `CB9999999`; `data` = `HOP_DONG_MOI` | `findEmployee` → `undefined` | Lỗi "Không thể tạo hợp đồng mới"; `insertContract` không được gọi | Đạt |
| UT_UC1.25_03 | WB_UC1.25_03 (P2, 2b Đ) | TC_UC1.25_04 | `employeeId` = `CB2026105`; `data` = `HOP_DONG_MOI` | `findEmployee` → `contractStatus: "valid"` | Lỗi "Không thể tạo hợp đồng mới"; `insertContract` không được gọi | Đạt |
| UT_UC1.25_04 | WB_UC1.25_04 (P3) | TC_UC1.25_05 | `employeeId` = `CB2026101`; `HOP_DONG_MOI` với `contractTypeId` = `L2` | `findEmployee` → `contractStatus: "none"`; `findActiveContractType("L2")` → `null` | Lỗi "Loại hợp đồng đã ngừng sử dụng"; `insertContract` không được gọi | Đạt |
| UT_UC1.25_05 | WB_UC1.25_05 (P4) | TC_UC1.25_18 | `employeeId` = `CB2026101`; `HOP_DONG_MOI` với `effectiveTo` = `2026-01-01` | `findEmployee` → `contractStatus: "none"`; `findActiveContractType` → `L1` | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"; `insertContract` không được gọi | Đạt |
| UT_UC1.25_06 | WB_UC1.25_06 (P5) | TC_UC1.25_22 | `employeeId` = `CB2026101`; `HOP_DONG_MOI` với `contractNo` = `HĐ-2025-102` | `findEmployee` → `contractStatus: "none"`; `findActiveContractType` → `L1`; `findContractByNo("HĐ-2025-102")` → hợp đồng đã có (`soHdDaCo`) | Lỗi "Số hợp đồng đã tồn tại"; `insertContract` không được gọi | Đạt |
| UT_UC1.25_07 | – (đặc tả: thời hạn 12–36 tháng) | TC_UC1.25_19 | `employeeId` = `CB2026101`; `HOP_DONG_MOI` với `effectiveTo` = `2027-10-08` (12 tháng − 1 ngày) | Như UT_UC1.25_01 | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | **Không đạt** – `promise resolved "{ employeeId: 'CB2026101', …(4) }" instead of rejecting` |
| UT_UC1.25_08 | – (đặc tả: không trùng HĐ cũ) | TC_UC1.25_21 | `employeeId` = `CB2026102`; `{ contractTypeId: "L1", contractNo: "HĐ-2026-102", effectiveFrom: "2026-10-24", effectiveTo: "2028-11-30" }` | `findEmployee` → CB2026102 (`pending_renewal`, HĐ cũ hết hạn `2026-10-24`); `findActiveContractType` → `L1`; `findContractByNo` → `null` | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | **Không đạt** – `promise resolved "{ employeeId: 'CB2026102', …(4) }" instead of rejecting` |

Sáu ca UT_UC1.25_01–06 đi đúng 6 đường của ca hộp trắng WB_UC1.25_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Hai ca UT_UC1.25_07, 08 không có trong bộ ca hộp trắng: mã chỉ so sánh hai ngày của chính HĐ mới nên hai ca này kiểm tra phần yêu cầu mà mã còn thiếu.

**d) Mã kiểm thử**

```ts
describe("createContract – UC 1.25 Thêm mới hợp đồng lao động", () => {
  test("UT_UC1.25_01 Test_CreateContract_NhanSuChuaHopDong_TaoThanhCong", async () => {
    // Dữ liệu: TC_UC1.25_25
    givenContractData();

    const hd = await createContract("CB2026101", HOP_DONG_MOI);

    expect(hd.contractNo).toBe("HĐ-2026-101");
    expect(db.insertContract).toHaveBeenCalledWith("CB2026101", HOP_DONG_MOI);
  });

  test("UT_UC1.25_02 Test_CreateContract_NhanSuKhongTonTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.25_03
    givenContractData();

    await expect(createContract("CB9999999", HOP_DONG_MOI)).rejects.toThrow("Không thể tạo hợp đồng mới");
    expect(db.insertContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.25_03 Test_CreateContract_NhanSuConHopDongHieuLuc_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.25_04
    givenContractData();

    await expect(createContract("CB2026105", HOP_DONG_MOI)).rejects.toThrow("Không thể tạo hợp đồng mới");
    expect(db.insertContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.25_04 Test_CreateContract_LoaiHopDongNgungSuDung_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.25_05
    givenContractData();

    await expect(createContract("CB2026101", { ...HOP_DONG_MOI, contractTypeId: "L2" }))
      .rejects.toThrow("Loại hợp đồng đã ngừng sử dụng");
    expect(db.insertContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.25_05 Test_CreateContract_NgayHetHanTruocNgayHieuLuc_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.25_18
    givenContractData();

    await expect(createContract("CB2026101", { ...HOP_DONG_MOI, effectiveTo: "2026-01-01" }))
      .rejects.toThrow("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước");
    expect(db.insertContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.25_06 Test_CreateContract_SoHopDongDaTonTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.25_22
    givenContractData({ soHdDaCo: ["HĐ-2025-102"] });

    await expect(createContract("CB2026101", { ...HOP_DONG_MOI, contractNo: "HĐ-2025-102" }))
      .rejects.toThrow("Số hợp đồng đã tồn tại");
    expect(db.insertContract).not.toHaveBeenCalled();
  });

  // Ca dưới thiết kế theo đặc tả UC 1.25 (không có trong bộ ca hộp trắng).
  test("UT_UC1.25_07 Test_CreateContract_ThoiHanThieu1NgayDuoiToiThieu_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.25_19 (min- của Ngày hết hạn: 12 tháng − 1 ngày)
    givenContractData();

    await expect(createContract("CB2026101", { ...HOP_DONG_MOI, effectiveTo: "2027-10-08" }),
      "đặc tả: loại L1 có thời hạn 12–36 tháng")
      .rejects.toThrow("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước");
  });

  // Ca dưới thiết kế theo đặc tả UC 1.25 (không có trong bộ ca hộp trắng).
  test("UT_UC1.25_08 Test_CreateContract_NgayHieuLucTrungNgayHetHanHopDongCu_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.25_21 (BR5 min-: Ngày hiệu lực = ngày hết hạn HĐ cũ 2026-10-24)
    givenContractData();

    await expect(createContract("CB2026102",
      { contractTypeId: "L1", contractNo: "HĐ-2026-102", effectiveFrom: "2026-10-24", effectiveTo: "2028-11-30" }),
      "đặc tả: Ngày hiệu lực phải sau ngày kết thúc HĐ cũ")
      .rejects.toThrow("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước");
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Dữ liệu lấy từ ca hộp đen*, *Đầu vào* và *Giá trị stub*: `givenContractData()` dựng toàn bộ stub dùng chung (nhân sự trong `NV`, loại `L1`, hôm nay…); riêng UT_UC1.25_06 gọi `givenContractData({ soHdDaCo: ["HĐ-2025-102"] })` để `findContractByNo` báo số `HĐ-2025-102` đã tồn tại. Tham số `data` lấy từ dữ liệu chuẩn `HOP_DONG_MOI`, chỉ ghi đè trường mà ca hộp đen thay đổi – đúng như cột *Dữ liệu kiểm thử* của ca đó; chú thích `// Dữ liệu: TC_UC1.25_xx` ghi ca hộp đen nguồn.
- **Act** (thực hiện) ← tên đơn vị: gọi `createContract(employeeId, data)`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: giá trị trả về kiểm tra bằng `expect(hd.contractNo).toBe(...)`; lỗi kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc có / không ghi CSDL kiểm tra bằng `toHaveBeenCalledWith(...)` / `not.toHaveBeenCalled()` trên `db.insertContract`.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.25_01 | Dữ liệu TC_UC1.25_25: CB2026101 `none` → câu 2 Sai; `L1` → câu 5 Sai; `2026-10-10` – `2028-10-09` → câu 7 Sai; `findContractByNo` → `null` → câu 10 Sai | `createContract("CB2026101", HOP_DONG_MOI)` | `hd.contractNo` là `HĐ-2026-101`; `insertContract` được gọi với `("CB2026101", HOP_DONG_MOI)` (câu 12 đã chạy) |
| UT_UC1.25_02 | Dữ liệu TC_UC1.25_03: `CB9999999` không có trong `NV` → `findEmployee` trả `undefined` → 2a Đúng | `createContract("CB9999999", HOP_DONG_MOI)` | `rejects.toThrow` đúng thông báo câu 3; `insertContract` không được gọi |
| UT_UC1.25_03 | Dữ liệu TC_UC1.25_04: CB2026105 có `contractStatus: "valid"` → 2a Sai, 2b Đúng | `createContract("CB2026105", HOP_DONG_MOI)` | Như UT_UC1.25_02 |
| UT_UC1.25_04 | Dữ liệu TC_UC1.25_05: `contractTypeId: "L2"` → `findActiveContractType` trả `null` → câu 5 Đúng | `createContract("CB2026101", { ...HOP_DONG_MOI, contractTypeId: "L2" })` | `rejects.toThrow` đúng thông báo câu 6; `insertContract` không được gọi |
| UT_UC1.25_05 | Dữ liệu TC_UC1.25_18: `effectiveTo: "2026-01-01"` ≤ `effectiveFrom` → câu 7 Đúng | `createContract("CB2026101", { ...HOP_DONG_MOI, effectiveTo: "2026-01-01" })` | `rejects.toThrow` đúng thông báo câu 8; `insertContract` không được gọi |
| UT_UC1.25_06 | Dữ liệu TC_UC1.25_22: `soHdDaCo: ["HĐ-2025-102"]` → `findContractByNo` trả hợp đồng → câu 10 Đúng | `createContract("CB2026101", { ...HOP_DONG_MOI, contractNo: "HĐ-2025-102" })` | `rejects.toThrow` đúng thông báo câu 11; `insertContract` không được gọi |
| UT_UC1.25_07 | Dữ liệu TC_UC1.25_19: như ca 01 nhưng `effectiveTo: "2027-10-08"` (12 tháng − 1 ngày) | `createContract("CB2026101", { ...HOP_DONG_MOI, effectiveTo: "2027-10-08" })` | `rejects.toThrow` thông báo câu 8 (theo đặc tả); tham số thứ hai của `expect` là thông điệp giải thích khi test không đạt |
| UT_UC1.25_08 | Dữ liệu TC_UC1.25_21: CB2026102 `pending_renewal` → câu 2 Sai; `effectiveFrom: "2026-10-24"` = ngày hết hạn HĐ cũ | `createContract("CB2026102", { …, effectiveFrom: "2026-10-24", … })` | `rejects.toThrow` thông báo câu 8 (theo đặc tả); hàm không tra HĐ cũ nên dự kiến không đạt |

#### 7.5. Kiểm thử tự động

**Kiểm thử bằng Playwright:** 38 ca trong lần chạy ngày 27/11/2026: **11 đạt / 27 không đạt**. Ca RB5 `TC_UC1.25_39` được chạy riêng ngày 30/11/2026.

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.25_01 | Hủy khi nhập Mã nhân sự | Mã nhân sự: `CB2026101` | Quay lại danh sách nhân sự; không tạo HĐ. | `TC_UC1.25_01` (mục b) |
| TC_UC1.25_02 | Mã nhân sự để trống | Mã nhân sự: *(trống)* | Báo "Không thể tạo hợp đồng mới" (E1); use case kết thúc. | `TC_UC1.25_02` (mục b) |
| TC_UC1.25_03 | Mã nhân sự không tồn tại | Mã nhân sự: `CB9999999` | Như TC_UC1.25_02. | `TC_UC1.25_03` (mục b) |
| TC_UC1.25_04 | Nhân sự "Còn hiệu lực", còn 31 ngày (max+) | Mã nhân sự: `CB2026105` (`HĐ-2025-105` hết hạn `09/11/2026`, r = 31) | Như TC_UC1.25_02. | `TC_UC1.25_04` (mục b) |
| TC_UC1.25_05 | Chọn loại đã ngừng sử dụng | Mã: `CB2026101`; Loại: `Hợp đồng theo mùa vụ` (L2) | Báo "Loại hợp đồng đã ngừng sử dụng"; quay lại chọn loại, biểu mẫu thông tin HĐ không mở. | `TC_UC1.25_05` (mục b) |
| TC_UC1.25_06 | Vượt số lần ký L1 (k = 3, max+) | Mã: `CB2026106` (đã ký L1 2 lần); Loại: L1 | Báo "Vui lòng chọn loại hợp đồng khác." (E2); quay lại chọn loại. | `TC_UC1.25_06` (mục b) |
| TC_UC1.25_07 | Số HĐ để trống | Số HĐ: *(trống)* | Báo "Số hợp đồng không được để trống"; giữ dữ liệu đã nhập; không tạo HĐ. | `TC_UC1.25_07` (mục b) |
| TC_UC1.25_08 | Số HĐ có chữ thường, khoảng trắng, ký tự đặc biệt | Số HĐ: `hđ 2026#101` | Báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /"; không tạo HĐ. | `TC_UC1.25_08` (mục b) |
| TC_UC1.25_09 | Ngày ký để trống | Ngày ký: *(trống)* | Báo "Ngày ký không được để trống"; không tạo HĐ. | `TC_UC1.25_09` (mục b) |
| TC_UC1.25_10 | Ngày ký không có thật | Ngày ký: `31/09/2026` | Báo "Ngày ký không hợp lệ"; không tạo HĐ. | `TC_UC1.25_10` (mục b) |
| TC_UC1.25_11 | Ngày ký sau hôm nay (max+) | Ngày ký: `10/10/2026` | Báo "Ngày ký không được trong tương lai"; không tạo HĐ. | `TC_UC1.25_11` (mục b) |
| TC_UC1.25_12 | Ngày hiệu lực để trống | Ngày hiệu lực: *(trống)* | Báo "Ngày hiệu lực không được để trống"; không tạo HĐ. | `TC_UC1.25_12` (mục b) |
| TC_UC1.25_13 | Ngày hiệu lực không có thật | Ngày hiệu lực: `31/11/2026` | Báo "Ngày hiệu lực không hợp lệ"; không tạo HĐ. | `TC_UC1.25_13` (mục b) |
| TC_UC1.25_14 | Ngày hết hạn để trống | Ngày hết hạn: *(trống)* | Báo "Ngày hết hạn không được để trống"; không tạo HĐ. | `TC_UC1.25_14` (mục b) |
| TC_UC1.25_15 | Ngày hết hạn không có thật | Ngày hết hạn: `30/02/2028` | Báo "Ngày hết hạn không hợp lệ"; không tạo HĐ. | `TC_UC1.25_15` (mục b) |
| TC_UC1.25_16 | Chưa chọn Đơn vị công tác | Đơn vị: *(chưa chọn)* | Báo "Vui lòng chọn đơn vị công tác"; không tạo HĐ. | `TC_UC1.25_16` (mục b) |
| TC_UC1.25_17 | Tệp đính kèm không phải PDF | File: `HD_2026_101.docx` | Báo "Chỉ chấp nhận tệp PDF"; không tạo HĐ. | `TC_UC1.25_17` (mục b) |
| TC_UC1.25_18 | Ngày hết hạn trước Ngày hiệu lực | Ngày hết hạn: `01/01/2026` | Báo "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3); không tạo HĐ. | `TC_UC1.25_18` (mục b) |
| TC_UC1.25_19 | Thời hạn thiếu 1 ngày so với 12 tháng (min-) | Ngày hết hạn: `08/10/2027` | Như TC_UC1.25_18. | `TC_UC1.25_19` (mục b) |
| TC_UC1.25_20 | Thời hạn thừa 1 ngày so với 36 tháng (max+) | Ngày hết hạn: `10/10/2029` | Như TC_UC1.25_18. | `TC_UC1.25_20` (mục b) |
| TC_UC1.25_21 | Ngày hiệu lực trùng ngày hết hạn HĐ cũ (BR5 min-) | Mã: `CB2026102`; Số HĐ `HĐ-2026-102`; Ngày hiệu lực: `24/10/2026`; Ngày hết hạn `30/11/2028` | Như TC_UC1.25_18; `HĐ-2025-102` giữ nguyên. | `TC_UC1.25_21` (mục b) |
| TC_UC1.25_22 | Số HĐ đã tồn tại | Số HĐ: `HĐ-2025-102` | Báo "Số hợp đồng đã tồn tại"; không tạo HĐ. | `TC_UC1.25_22` (mục b) |
| TC_UC1.25_23 | Ngày hiệu lực hôm qua – HĐ "Còn hiệu lực" (max-) | Ngày hiệu lực: `08/10/2026`; Ngày hết hạn: `07/10/2028` | Báo "Thêm mới hợp đồng thành công"; HĐ `HĐ-2026-101` gắn vào hồ sơ CB2026101, trạng thái "Còn hiệu lực"; trạng thái hợp đồng của nhân sự chuyển "Còn hiệu lực"; số lần ký L1 = 1. | `TC_UC1.25_23` (mục b) |
| TC_UC1.25_24 | Ngày hiệu lực hôm nay – HĐ "Còn hiệu lực" (max) | Ngày hiệu lực: `09/10/2026`; Ngày hết hạn: `08/10/2028` | Như TC_UC1.25_23. | `TC_UC1.25_24` (mục b) |
| TC_UC1.25_25 | Tạo thành công – giá trị danh nghĩa | Dữ liệu chuẩn | Báo "Thêm mới hợp đồng thành công"; HĐ `HĐ-2026-101` gắn vào hồ sơ CB2026101 kèm tệp PDF, trạng thái "Chưa có hiệu lực"; trạng thái hợp đồng của nhân sự cập nhật theo HĐ mới nhất; số lần ký L1 = 1. | `TC_UC1.25_25` (mục b) |
| TC_UC1.25_26 | Ký tiếp, HĐ cũ còn 15 ngày (X1 nom, X2 k = 2 max) | Mã: `CB2026102`; Số HĐ `HĐ-2026-102`; Ngày hiệu lực `01/12/2026`; Ngày hết hạn `30/11/2028` | Như TC_UC1.25_25 (HĐ `HĐ-2026-102` của CB2026102, "Chưa có hiệu lực"); `HĐ-2025-102` giữ nguyên; số lần ký L1 = 2. | `TC_UC1.25_26` (mục b) |
| TC_UC1.25_27 | Ký tiếp, HĐ cũ còn 29 ngày (X1 max-) | Mã: `CB2026107` (`HĐ-2024-107` hết hạn `07/11/2026`); Số HĐ `HĐ-2026-107`; Ngày hiệu lực `01/12/2026`; Ngày hết hạn `30/11/2028` | Như TC_UC1.25_26 (HĐ `HĐ-2026-107` của CB2026107). | `TC_UC1.25_27` (mục b) |
| TC_UC1.25_28 | Ký tiếp, HĐ cũ còn 30 ngày (X1 max) | Như TC_UC1.25_27 nhưng `HĐ-2024-107` hết hạn `08/11/2026` | Như TC_UC1.25_27. | `TC_UC1.25_28` (mục b) |
| TC_UC1.25_29 | Ngày ký hôm qua (max-) | Ngày ký: `08/10/2026` | Như TC_UC1.25_25. | `TC_UC1.25_29` (mục b) |
| TC_UC1.25_30 | Ngày ký hôm nay (max) | Ngày ký: `09/10/2026` | Như TC_UC1.25_25. | `TC_UC1.25_30` (mục b) |
| TC_UC1.25_31 | Ngày hiệu lực sau hôm nay 2 ngày (min+) | Ngày hiệu lực: `11/10/2026`; Ngày hết hạn: `10/10/2028` | Như TC_UC1.25_25. | `TC_UC1.25_31` (mục b) |
| TC_UC1.25_32 | Ngày hiệu lực ngay sau ngày hết hạn HĐ cũ (BR5 min) | Mã: `CB2026102`; Số HĐ `HĐ-2026-102`; Ngày hiệu lực `25/10/2026`; Ngày hết hạn `24/10/2028` | Như TC_UC1.25_26. | `TC_UC1.25_32` (mục b) |
| TC_UC1.25_33 | Ngày hiệu lực sau ngày hết hạn HĐ cũ 2 ngày (BR5 min+) | Mã: `CB2026102`; Số HĐ `HĐ-2026-102`; Ngày hiệu lực `26/10/2026`; Ngày hết hạn `25/10/2028` | Như TC_UC1.25_26. | `TC_UC1.25_33` (mục b) |
| TC_UC1.25_34 | Thời hạn đúng 12 tháng (min) | Ngày hết hạn: `09/10/2027` | Như TC_UC1.25_25. | `TC_UC1.25_34` (mục b) |
| TC_UC1.25_35 | Thời hạn 12 tháng + 1 ngày (min+) | Ngày hết hạn: `10/10/2027` | Như TC_UC1.25_25. | `TC_UC1.25_35` (mục b) |
| TC_UC1.25_36 | Thời hạn 36 tháng − 1 ngày (max-) | Ngày hết hạn: `08/10/2029` | Như TC_UC1.25_25. | `TC_UC1.25_36` (mục b) |
| TC_UC1.25_37 | Thời hạn đúng 36 tháng (max) | Ngày hết hạn: `09/10/2029` | Như TC_UC1.25_25. | `TC_UC1.25_37` (mục b) |
| TC_UC1.25_38 | Chỉ nhập trường bắt buộc | Nội dung: *(trống)*; File: *(không tải)* | Như TC_UC1.25_25 nhưng HĐ không có nội dung và tệp đính kèm. | `TC_UC1.25_38` (mục b) |
| TC_UC1.25_39 | Ký tiếp sau ngày chấm dứt nhưng trước ngày hết hạn ban đầu | Theo bảng hộp đen: HĐ trước chấm dứt 07/10/2026, hết hạn ban đầu 24/10/2026; HĐ mới bắt đầu 12/10/2026. | Tạo HĐ chưa có hiệu lực; số lần ký tăng lên 2; HĐ trước giữ nguyên. | `TC_UC1.25_39` (mục b) |

**b) Mã kịch bản kiểm thử**

Mã kịch bản của 38 ca ban đầu được trích bên dưới.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.25: THÊM MỚI HỢP ĐỒNG LAO ĐỘNG (Ngô Đức Nam Khánh)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.25_01 … TC_UC1.25_38.
// sd() dời các ngày hợp lệ cùng số ngày chênh giữa ngày chạy và ngày mốc 09/10/2026.
import type { Page } from "@playwright/test";
import {
  type Details,
  L1,
  L2,
  UNIT_NAME,
  contractRow,
  ensureContractTypes,
  fillDetails,
  openContracts,
  sdIso,
  setupStaff,
  signedCount,
  staffContractStatus,
} from "./support/contracts";
import { sql } from "./support/db";
import { expect, expectMessage, expectMessageSoft, loginTccb, test } from "./support/fixtures";

type Data = Details & { staff: string; type: string };
/** Dữ liệu chuẩn. */
const STD: Required<Omit<Data, "unit" | "file">> & { unit: string | null; file: string | null } = {
  staff: "CB2026101",
  type: L1,
  contractNo: "HĐ-2026-101",
  signedOn: "01/10/2026",
  effectiveFrom: "10/10/2026",
  effectiveTo: "09/10/2028",
  unit: UNIT_NAME,
  content: "Giảng dạy, nghiên cứu khoa học theo phân công của Khoa",
  file: "HD_2026_101.pdf",
};

const MSG = {
  cannot: "Không thể tạo hợp đồng mới",
  typeInactive: "Loại hợp đồng đã ngừng sử dụng",
  otherType: "Vui lòng chọn loại hợp đồng khác.",
  noEmpty: "Số hợp đồng không được để trống",
  noChars: "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /",
  signedEmpty: "Ngày ký không được để trống",
  signedInvalid: "Ngày ký không hợp lệ",
  signedFuture: "Ngày ký không được trong tương lai",
  effEmpty: "Ngày hiệu lực không được để trống",
  effInvalid: "Ngày hiệu lực không hợp lệ",
  toEmpty: "Ngày hết hạn không được để trống",
  toInvalid: "Ngày hết hạn không hợp lệ",
  unit: "Vui lòng chọn đơn vị công tác",
  pdf: "Chỉ chấp nhận tệp PDF",
  period: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước",
  exists: "Số hợp đồng đã tồn tại",
  success: "Thêm mới hợp đồng thành công",
};

/** CSDL có sẵn (khôi phục trước mỗi ca). */
async function resetData(hd107To = "07/11/2026") {
  await ensureContractTypes();
  await setupStaff("CB2026101", "Trịnh Văn Bách", "none", []);
  await setupStaff("CB2026102", "Trần Thị Cúc", "renewal_wait", [
    { no: "HĐ-2025-102", from: "25/10/2025", to: "24/10/2026", status: "renewal_wait" },
  ]);
  await setupStaff("CB2026105", "Lê Văn Định", "valid", [
    { no: "HĐ-2025-105", from: "10/11/2025", to: "09/11/2026", status: "valid" },
  ]);
  await setupStaff("CB2026106", "Phạm Thị Giang", "renewal_wait", [
    { no: "HĐ-2024-106", from: "01/11/2024", to: "31/10/2025", status: "expired" },
    { no: "HĐ-2025-106", from: "01/11/2025", to: "31/10/2026", status: "renewal_wait" },
  ]);
  await setupStaff("CB2026107", "Hoàng Văn Khang", "valid", [
    { no: "HĐ-2024-107", from: "08/11/2024", to: hd107To, status: "valid" },
  ]);
  await sql("delete from employment_contracts where contract_no in ('HĐ-2026-101','HĐ-2026-102','HĐ-2026-107')");
}

const dialog = (page: Page) => page.getByRole("dialog", { name: "Thêm mới hợp đồng" });

/** Bước 1–2: mở "Thêm mới hợp đồng", nhập Mã nhân sự, nhấn "Kiểm tra". */
async function enterStaff(page: Page, staff: string) {
  await page.getByRole("button", { name: "Thêm mới hợp đồng" }).click();
  await expect(dialog(page)).toBeVisible();
  await dialog(page).locator("#contract-staff-code").fill(staff);
  await dialog(page).getByRole("button", { name: "Kiểm tra" }).click();
}

/** Bước 3: chọn Loại hợp đồng. Loại không có trong danh sách thì ghi chú lại và đóng danh sách. */
async function chooseType(page: Page, type: string) {
  const trigger = dialog(page).locator('button[role="combobox"]').first();
  await expect(trigger).toBeVisible();
  await trigger.click();
  const option = page.getByRole("option", { name: type, exact: true });
  if (await option.count()) {
    await option.click();
  } else {
    const shown = await page.getByRole("option").allInnerTexts();
    test.info().annotations.push({ type: "Ghi chú", description: `"${type}" không có trong danh sách Loại hợp đồng (${shown.join("; ")})` });
    await page.keyboard.press("Escape");
  }
}

const detailsForm = (page: Page) => dialog(page).locator("form");

/** Bước 4–5: nhập thông tin HĐ và nhấn "Lưu". */
async function fillAndSave(page: Page, d: Data) {
  await expect(detailsForm(page)).toBeVisible();
  await fillDetails(page, detailsForm(page), d);
  await dialog(page).getByRole("button", { name: "Lưu", exact: true }).click();
}

test.describe("UC 1.25 – Thêm mới hợp đồng lao động", () => {
  test.beforeEach(async ({ page }) => {
    await resetData();
    await loginTccb(page); // Phòng TCCB
    await openContracts(page, "CB2026101");
  });

  test("TC_UC1.25_01 – Hủy khi nhập Mã nhân sự", async ({ page }) => {
    await page.getByRole("button", { name: "Thêm mới hợp đồng" }).click();
    await dialog(page).locator("#contract-staff-code").fill("CB2026101");
    await dialog(page).getByRole("button", { name: "Hủy" }).click();
    await expect(dialog(page)).toBeHidden();
    expect(await contractRow("HĐ-2026-101"), "không tạo HĐ").toBeNull();
    await expect(page, "quay lại danh sách nhân sự").toHaveURL(/\/employees\/?(\?.*)?$/);
  });

  for (const [id, title, staff] of [
    ["TC_UC1.25_02", "Mã nhân sự để trống", ""],
    ["TC_UC1.25_03", "Mã nhân sự không tồn tại", "CB9999999"],
    ["TC_UC1.25_04", "Nhân sự \"Còn hiệu lực\", còn 31 ngày (max+)", "CB2026105"],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await enterStaff(page, staff);
      await expectMessage(page, MSG.cannot);
      await expect(dialog(page).locator('button[role="combobox"]'), "use case kết thúc – không sang bước chọn loại").toHaveCount(0);
    });
  }

  test("TC_UC1.25_05 – Chọn loại đã ngừng sử dụng", async ({ page }) => {
    await enterStaff(page, "CB2026101");
    await chooseType(page, L2);
    await expectMessage(page, MSG.typeInactive);
    await expect(detailsForm(page), "biểu mẫu thông tin HĐ không mở").toBeHidden();
  });

  test("TC_UC1.25_06 – Vượt số lần ký L1 (k = 3, max+)", async ({ page }) => {
    await enterStaff(page, "CB2026106");
    await chooseType(page, L1);
    await expectMessage(page, MSG.otherType);
    await expect(detailsForm(page), "quay lại chọn loại").toBeHidden();
  });

  // ------------------------------------------------------------------ một trường thông tin HĐ sai
  const invalid: Array<[string, string, Partial<Data>, string]> = [
    ["TC_UC1.25_07", "Số HĐ để trống", { contractNo: "" }, MSG.noEmpty],
    ["TC_UC1.25_08", "Số HĐ có chữ thường, khoảng trắng, ký tự đặc biệt", { contractNo: "hđ 2026#101" }, MSG.noChars],
    ["TC_UC1.25_09", "Ngày ký để trống", { signedOn: "" }, MSG.signedEmpty],
    ["TC_UC1.25_10", "Ngày ký không có thật", { signedOn: "31/09/2026" }, MSG.signedInvalid],
    ["TC_UC1.25_11", "Ngày ký sau hôm nay (max+)", { signedOn: "10/10/2026" }, MSG.signedFuture],
    ["TC_UC1.25_12", "Ngày hiệu lực để trống", { effectiveFrom: "" }, MSG.effEmpty],
    ["TC_UC1.25_13", "Ngày hiệu lực không có thật", { effectiveFrom: "31/11/2026" }, MSG.effInvalid],
    ["TC_UC1.25_14", "Ngày hết hạn để trống", { effectiveTo: "" }, MSG.toEmpty],
    ["TC_UC1.25_15", "Ngày hết hạn không có thật", { effectiveTo: "30/02/2028" }, MSG.toInvalid],
    ["TC_UC1.25_16", "Chưa chọn Đơn vị công tác", { unit: null }, MSG.unit],
    ["TC_UC1.25_17", "Tệp đính kèm không phải PDF", { file: "HD_2026_101.docx" }, MSG.pdf],
    ["TC_UC1.25_18", "Ngày hết hạn trước Ngày hiệu lực", { effectiveTo: "01/01/2026" }, MSG.period],
    ["TC_UC1.25_19", "Thời hạn thiếu 1 ngày so với 12 tháng (min-)", { effectiveTo: "08/10/2027" }, MSG.period],
    ["TC_UC1.25_20", "Thời hạn thừa 1 ngày so với 36 tháng (max+)", { effectiveTo: "10/10/2029" }, MSG.period],
    [
      "TC_UC1.25_21",
      "Ngày hiệu lực trùng ngày hết hạn HĐ cũ (BR5 min-)",
      { staff: "CB2026102", contractNo: "HĐ-2026-102", effectiveFrom: "24/10/2026", effectiveTo: "30/11/2028" },
      MSG.period,
    ],
    ["TC_UC1.25_22", "Số HĐ đã tồn tại", { contractNo: "HĐ-2025-102" }, MSG.exists],
  ];
  for (const [id, title, change, message] of invalid) {
    test(`${id} – ${title}`, async ({ page }) => {
      const d = { ...STD, ...change };
      const before = await sql("select count(*)::int n from employment_contracts");
      await enterStaff(page, d.staff);
      await chooseType(page, d.type);
      await fillAndSave(page, d);
      await expectMessage(page, message);
      await expect(detailsForm(page), "giữ biểu mẫu với dữ liệu đã nhập").toBeVisible();
      expect(await sql("select count(*)::int n from employment_contracts"), "không tạo HĐ").toEqual(before);
      if (id === "TC_UC1.25_21") {
        const old = await contractRow("HĐ-2025-102");
        expect([old.status, old.effective_to], "HĐ-2025-102 giữ nguyên").toEqual(["renewal_wait", sdIso("24/10/2026")]);
      }
    });
  }

  // ------------------------------------------------------------------ tạo thành công
  type Ok = [string, string, Partial<Data>, { status: string; count: number; hd107To?: string }];
  const NE = "not_effective";
  const ok: Ok[] = [
    ["TC_UC1.25_23", "Ngày hiệu lực hôm qua – HĐ \"Còn hiệu lực\" (max-)", { effectiveFrom: "08/10/2026", effectiveTo: "07/10/2028" }, { status: "valid", count: 1 }],
    ["TC_UC1.25_24", "Ngày hiệu lực hôm nay – HĐ \"Còn hiệu lực\" (max)", { effectiveFrom: "09/10/2026", effectiveTo: "08/10/2028" }, { status: "valid", count: 1 }],
    ["TC_UC1.25_25", "Tạo thành công – giá trị danh nghĩa", {}, { status: NE, count: 1 }],
    ["TC_UC1.25_26", "Ký tiếp, HĐ cũ còn 15 ngày (X1 nom, X2 k = 2 max)", { staff: "CB2026102", contractNo: "HĐ-2026-102", effectiveFrom: "01/12/2026", effectiveTo: "30/11/2028" }, { status: NE, count: 2 }],
    ["TC_UC1.25_27", "Ký tiếp, HĐ cũ còn 29 ngày (X1 max-)", { staff: "CB2026107", contractNo: "HĐ-2026-107", effectiveFrom: "01/12/2026", effectiveTo: "30/11/2028" }, { status: NE, count: 2, hd107To: "07/11/2026" }],
    ["TC_UC1.25_28", "Ký tiếp, HĐ cũ còn 30 ngày (X1 max)", { staff: "CB2026107", contractNo: "HĐ-2026-107", effectiveFrom: "01/12/2026", effectiveTo: "30/11/2028" }, { status: NE, count: 2, hd107To: "08/11/2026" }],
    ["TC_UC1.25_29", "Ngày ký hôm qua (max-)", { signedOn: "08/10/2026" }, { status: NE, count: 1 }],
    ["TC_UC1.25_30", "Ngày ký hôm nay (max)", { signedOn: "09/10/2026" }, { status: NE, count: 1 }],
    ["TC_UC1.25_31", "Ngày hiệu lực sau hôm nay 2 ngày (min+)", { effectiveFrom: "11/10/2026", effectiveTo: "10/10/2028" }, { status: NE, count: 1 }],
    ["TC_UC1.25_32", "Ngày hiệu lực ngay sau ngày hết hạn HĐ cũ (BR5 min)", { staff: "CB2026102", contractNo: "HĐ-2026-102", effectiveFrom: "25/10/2026", effectiveTo: "24/10/2028" }, { status: NE, count: 2 }],
    ["TC_UC1.25_33", "Ngày hiệu lực sau ngày hết hạn HĐ cũ 2 ngày (BR5 min+)", { staff: "CB2026102", contractNo: "HĐ-2026-102", effectiveFrom: "26/10/2026", effectiveTo: "25/10/2028" }, { status: NE, count: 2 }],
    ["TC_UC1.25_34", "Thời hạn đúng 12 tháng (min)", { effectiveTo: "09/10/2027" }, { status: NE, count: 1 }],
    ["TC_UC1.25_35", "Thời hạn 12 tháng + 1 ngày (min+)", { effectiveTo: "10/10/2027" }, { status: NE, count: 1 }],
    ["TC_UC1.25_36", "Thời hạn 36 tháng − 1 ngày (max-)", { effectiveTo: "08/10/2029" }, { status: NE, count: 1 }],
    ["TC_UC1.25_37", "Thời hạn đúng 36 tháng (max)", { effectiveTo: "09/10/2029" }, { status: NE, count: 1 }],
    ["TC_UC1.25_38", "Chỉ nhập trường bắt buộc", { content: "", file: null }, { status: NE, count: 1 }],
  ];
  for (const [id, title, change, exp] of ok) {
    test(`${id} – ${title}`, async ({ page }) => {
      if (exp.hd107To) await resetData(exp.hd107To); // HĐ-2024-107 hết hạn theo cột Dữ liệu
      const d = { ...STD, ...change };
      const oldBefore = await contractRow("HĐ-2025-102");
      await enterStaff(page, d.staff);
      await chooseType(page, d.type);
      await fillAndSave(page, d);
      await expectMessageSoft(page, MSG.success);
      await expect(dialog(page)).toBeHidden();

      const row = await contractRow(d.contractNo);
      expect(row, `HĐ ${d.contractNo} được tạo`).not.toBeNull();
      expect(row.staff_code, `gắn vào hồ sơ ${d.staff}`).toBe(d.staff);
      expect(row.status, "trạng thái HĐ").toBe(exp.status);
      expect([row.signed_on, row.effective_from, row.effective_to]).toEqual([
        sdIso(d.signedOn), sdIso(d.effectiveFrom), sdIso(d.effectiveTo),
      ]);
      expect(row.unit).toBe(UNIT_NAME);
      if (d.file) expect(row.file_name, "kèm tệp PDF").toBe(d.file);
      else expect(row.contract_file_id, "không có tệp đính kèm").toBeNull();
      expect(row.content_html || "", "nội dung HĐ").toBe(d.content);
      expect((await staffContractStatus(d.staff)).contract_status, "trạng thái HĐ của nhân sự theo HĐ mới nhất").toBe(exp.status);
      expect(await signedCount(d.staff), "số lần ký L1").toBe(exp.count);
      if (d.staff === "CB2026102") {
        const old = await contractRow("HĐ-2025-102");
        expect([old.status, old.effective_to], "HĐ-2025-102 giữ nguyên").toEqual([oldBefore.status, oldBefore.effective_to]);
      }
      if (d.staff === "CB2026101") {
        await expect(page.getByRole("row").filter({ hasText: d.contractNo }).first(), "HĐ hiện trong tab Hợp đồng").toBeVisible();
      }
    });
  }
});
```

**Kịch bản bổ sung `TC_UC1.25_39`:** chuẩn bị HĐ cũ có cả hai mốc ngày, tạo HĐ qua giao diện, rồi kiểm tra ngày đã lưu, trạng thái, số lần ký và dữ liệu HĐ cũ. Kịch bản vẫn kiểm tra nguyên văn thông báo thành công trong đặc tả.

```ts
  test("TC_UC1.25_39 – Ký tiếp sau ngày chấm dứt nhưng trước ngày hết hạn ban đầu", async ({ page }) => {
    const d = { ...STD, staff: "CB2026108", contractNo: "HĐ-2026-108", effectiveFrom: "12/10/2026", effectiveTo: "11/10/2028" };
    const priorNo = "HĐ-2025-108";
    await setupStaff(d.staff, "Nhân sự kiểm thử 12539", "expired", [
      { no: priorNo, from: "25/10/2025", to: "24/10/2026", status: "expired", terminated: "07/10/2026" },
    ]);
    const prior = await contractRow(priorNo);
    expect([prior.terminated_on, prior.effective_to], "phân biệt hai mốc kết thúc").toEqual([sdIso("07/10/2026"), sdIso("24/10/2026")]);
    expect(prior.terminated_on < sdIso(d.effectiveFrom) && sdIso(d.effectiveFrom) < prior.effective_to).toBe(true);

    await enterStaff(page, d.staff);
    await chooseType(page, d.type);
    await fillAndSave(page, d);
    await expectMessageSoft(page, MSG.success);
    await expect(dialog(page)).toBeHidden();

    expect(await contractRow(d.contractNo)).toMatchObject({
      staff_code: d.staff, effective_from: sdIso(d.effectiveFrom), effective_to: sdIso(d.effectiveTo), status: "not_effective",
    });
    expect(await signedCount(d.staff), "số lần ký L1").toBe(2);
    expect(await contractRow(priorNo), "HĐ đã chấm dứt giữ nguyên").toEqual(prior);
  });
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.25_01 | Không đạt | 12.3 | quay lại danh sách nhân sự (Expected pattern: /\/employees\/?(\?.*)?$/; Received string:  "http://localhost:5173/employees/7e0d518c-816a-4574-8dd3-5c8d98086a54/contracts") |
| TC_UC1.25_02 | Không đạt | 12.8 | Không thấy thông báo "Không thể tạo hợp đồng mới". Hệ thống hiển thị: "Mã nhân sự không được để trống" |
| TC_UC1.25_03 | Đạt | 5.7 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.25_04 | Đạt | 4.5 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.25_05 | Không đạt | 12.3 | Không thấy thông báo "Loại hợp đồng đã ngừng sử dụng". Hệ thống hiển thị: (không có thông báo nào) *Ghi chú:* "Hợp đồng theo mùa vụ" không có trong danh sách Loại hợp đồng (Hợp đồng thử việc; Hợp đồng xác định thời hạn (1 năm); Hợp đồng xác định thời hạn (2 năm); Hợp đồng xác định thời hạn (3 năm); Hợp đồng không xác định thời hạn; Hợp đồng vụ việc; Hợp đồng thỉnh giảng; Hợp đồng xác định thời hạn) |
| TC_UC1.25_06 | Đạt | 6.1 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.25_07 | Đạt | 7.8 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.25_08 | Không đạt | 15.3 | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_09 | Đạt | 9.1 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.25_10 | Không đạt | 16.2 | Không thấy thông báo "Ngày ký không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.25_11 | Đạt | 12.0 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.25_12 | Không đạt | 16.4 | Không thấy thông báo "Ngày hiệu lực không được để trống". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.25_13 | Không đạt | 16.9 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.25_14 | Không đạt | 16.1 | Không thấy thông báo "Ngày hết hạn không được để trống". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.25_15 | Không đạt | 17.1 | Không thấy thông báo "Ngày hết hạn không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.25_16 | Không đạt | 16.2 | Không thấy thông báo "Vui lòng chọn đơn vị công tác". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Đơn vị công tác không được để trống" |
| TC_UC1.25_17 | Không đạt | 16.5 | Không thấy thông báo "Chỉ chấp nhận tệp PDF". Hệ thống hiển thị: "Loại file không được hỗ trợ. Chỉ chấp nhận PDF, Excel, JPEG, PNG"; "Tải PDF thất bại"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_18 | Đạt | 8.9 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.25_19 | Đạt | 8.3 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.25_20 | Đạt | 8.2 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.25_21 | Đạt | 8.2 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.25_22 | Đạt | 8.2 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.25_23 | Không đạt | 15.5 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Còn hiệu lực)"]) |
| TC_UC1.25_24 | Không đạt | 16.5 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Còn hiệu lực)"]) |
| TC_UC1.25_25 | Không đạt | 16.4 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_26 | Không đạt | 16.3 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_27 | Không đạt | 17.1 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_28 | Không đạt | 19.7 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_29 | Không đạt | 16.7 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_30 | Không đạt | 17.4 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_31 | Không đạt | 18.5 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_32 | Không đạt | 16.6 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_33 | Không đạt | 16.9 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_34 | Không đạt | 17.0 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_35 | Không đạt | 16.9 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_36 | Không đạt | 16.5 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_37 | Không đạt | 16.5 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_38 | Không đạt | 15.8 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_39 (chạy riêng 30/11) | Không đạt | 17.2 | Lưu được HĐ ở trạng thái "Chưa có hiệu lực"; hai ngày lưu đúng, số lần ký L1 = 2 và HĐ trước giữ nguyên. Chỉ không đạt kiểm tra thông báo: thực tế "Thêm hợp đồng thành công (Chưa có hiệu lực)", mong đợi "Thêm mới hợp đồng thành công". |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✘   72 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_01 – Hủy khi nhập Mã nhân sự (12.3s)
  ✘   73 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_02 – Mã nhân sự để trống (12.8s)
  ✓   74 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_03 – Mã nhân sự không tồn tại (5.7s)
  ✓   75 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_04 – Nhân sự "Còn hiệu lực", còn 31 ngày (max+) (4.5s)
  ✘   76 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_05 – Chọn loại đã ngừng sử dụng (12.3s)
  ✓   77 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_06 – Vượt số lần ký L1 (k = 3, max+) (6.1s)
  ✓   78 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_07 – Số HĐ để trống (7.8s)
  ✘   79 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_08 – Số HĐ có chữ thường, khoảng trắng, ký tự đặc biệt (15.3s)
  ✓   80 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_09 – Ngày ký để trống (9.1s)
  ✘   81 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_10 – Ngày ký không có thật (16.2s)
  ✓   82 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_11 – Ngày ký sau hôm nay (max+) (12.0s)
  ✘   83 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_12 – Ngày hiệu lực để trống (16.4s)
  ✘   84 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_13 – Ngày hiệu lực không có thật (16.9s)
  ✘   85 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_14 – Ngày hết hạn để trống (16.1s)
  ✘   86 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_15 – Ngày hết hạn không có thật (17.1s)
  ✘   87 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_16 – Chưa chọn Đơn vị công tác (16.2s)
  ✘   88 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_17 – Tệp đính kèm không phải PDF (16.5s)
  ✓   89 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_18 – Ngày hết hạn trước Ngày hiệu lực (8.9s)
  ✓   90 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_19 – Thời hạn thiếu 1 ngày so với 12 tháng (min-) (8.3s)
  ✓   91 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_20 – Thời hạn thừa 1 ngày so với 36 tháng (max+) (8.2s)
  ✓   92 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_21 – Ngày hiệu lực trùng ngày hết hạn HĐ cũ (BR5 min-) (8.3s)
  ✓   93 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_22 – Số HĐ đã tồn tại (8.2s)
  ✘   94 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_23 – Ngày hiệu lực hôm qua – HĐ "Còn hiệu lực" (max-) (15.5s)
  ✘   95 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_24 – Ngày hiệu lực hôm nay – HĐ "Còn hiệu lực" (max) (16.5s)
  ✘   96 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_25 – Tạo thành công – giá trị danh nghĩa (16.4s)
  ✘   97 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_26 – Ký tiếp, HĐ cũ còn 15 ngày (X1 nom, X2 k = 2 max) (16.3s)
  ✘   98 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_27 – Ký tiếp, HĐ cũ còn 29 ngày (X1 max-) (17.1s)
  ✘   99 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_28 – Ký tiếp, HĐ cũ còn 30 ngày (X1 max) (19.7s)
  ✘  100 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_29 – Ngày ký hôm qua (max-) (16.7s)
  ✘  101 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_30 – Ngày ký hôm nay (max) (17.4s)
  ✘  102 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_31 – Ngày hiệu lực sau hôm nay 2 ngày (min+) (18.5s)
  ✘  103 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_32 – Ngày hiệu lực ngay sau ngày hết hạn HĐ cũ (BR5 min) (16.6s)
  ✘  104 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_33 – Ngày hiệu lực sau ngày hết hạn HĐ cũ 2 ngày (BR5 min+) (16.9s)
  ✘  105 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_34 – Thời hạn đúng 12 tháng (min) (17.0s)
  ✘  106 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_35 – Thời hạn 12 tháng + 1 ngày (min+) (16.9s)
  ✘  107 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_36 – Thời hạn 36 tháng − 1 ngày (max-) (16.5s)
  ✘  108 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_37 – Thời hạn đúng 36 tháng (max) (16.5s)
  ✘  109 UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_38 – Chỉ nhập trường bắt buộc (15.8s)
```

**Nhận xét – lỗi phát hiện**

- **Thông báo thành công:** hệ thống báo "Thêm hợp đồng thành công (Chưa có hiệu lực / Còn hiệu lực)" thay cho "Thêm mới hợp đồng thành công" – 16 ca thành công (TC_UC1.25_23 – 38) không đạt chỉ vì câu thông báo; phần dữ liệu (HĐ gắn đúng hồ sơ, trạng thái HĐ theo Ngày hiệu lực so với hôm nay, số lần ký, tệp PDF, HĐ cũ giữ nguyên, trạng thái HĐ của nhân sự) đều đúng.
- **Không kiểm tra loại ký tự Số HĐ** (TC_UC1.25_08: `hđ 2026#101` được lưu).
- **Loại HĐ ngừng sử dụng bị ẩn khỏi danh sách** nên không có thông báo "Loại hợp đồng đã ngừng sử dụng" (TC_UC1.25_05).
- **Thông báo khác đặc tả:** mã nhân sự trống → "Mã nhân sự không được để trống" (TC_02); ngày trống → "Thời gian hợp đồng không hợp lệ…" (TC_12, 14); chưa chọn đơn vị → "Đơn vị công tác không được để trống" (TC_16); ngày không có thật bị trình duyệt chặn (TC_10, 13, 15).
- **TC_UC1.25_17:** tệp `.docx` bị từ chối khi tải lên ("Loại file không được hỗ trợ…") nhưng hợp đồng vẫn được lưu (không có tệp) thay vì không tạo HĐ.
- **TC_UC1.25_01:** "Hủy" đóng hộp thoại, ở lại tab Hợp đồng của hồ sơ, không quay lại danh sách nhân sự.

### 8. Chỉnh sửa hợp đồng lao động chưa có hiệu lực (UC 1.27)

#### 8.1. Đặc tả chức năng

**a) Mục đích và phạm vi**

- *Mục đích:* sửa sai sót nhập liệu hoặc cập nhật nội dung của một hợp đồng lao động (HĐ) đã tạo ở UC 1.25 **trước** thời điểm HĐ bắt đầu áp dụng, thay vì phải tạo HĐ mới; bảo đảm toàn vẹn dữ liệu (không chồng thời gian với HĐ khác của cùng nhân sự, không trùng Số HĐ, có lịch sử thay đổi).
- *Người dùng:* Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần sửa **một** HĐ đang "Chưa có hiệu lực"; không đổi được nhân sự sở hữu HĐ *(giả định)*. HĐ "Còn hiệu lực", "Chờ gia hạn", "Hết hiệu lực" không sửa được (A1). Trạng thái HĐ do hệ thống tự chuyển (UC 1.25): "Chưa có hiệu lực" → "Còn hiệu lực" khi đến Ngày hiệu lực. HĐ "Chưa có hiệu lực" luôn là HĐ mới nhất của nhân sự *(giả định)* nên chỉ cần so thời gian với HĐ **trước** nó.
- *Loại HĐ:* L1 `Hợp đồng xác định thời hạn`, thời hạn 12–36 tháng (cấu hình ở UC 4.20).
- *Cách dùng:* mở chi tiết HĐ của nhân sự (UC 4.26) → nhấn "Sửa hợp đồng" (chỉ hiện khi HĐ "Chưa có hiệu lực") → sửa các trường (điền sẵn giá trị hiện có) → nhấn "Lưu".

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Hợp đồng được sửa | Chọn từ danh sách HĐ của nhân sự (UC 4.26) | Có | HĐ đã có trong CSDL, trạng thái "Chưa có hiệu lực" | Ngày hiệu lực **hiện có** của HĐ `> hôm nay` (kiểm tra lại khi nhấn "Lưu") | – | Khi mở: nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa, báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." (A1); khi lưu: từ chối với cùng thông báo (E1) |
| X2 | Loại hợp đồng | Danh sách chọn, điền sẵn | Có | Loại đang sử dụng (danh sách chỉ gồm loại đang sử dụng, không xóa trắng được – *giả định*) | – | Thời hạn ở X6 tính theo loại **đang chọn** | – |
| X3 | Số hợp đồng | Chuỗi ký tự, điền sẵn | Có | Chỉ gồm chữ in hoa (kể cả `Đ`), chữ số, dấu `-` và `/` *(giả định, như UC 1.25)* | – (đặc tả không giới hạn độ dài) | Không trùng Số HĐ của **HĐ khác**; giữ nguyên số cũ của chính HĐ là hợp lệ | Trống: "Số hợp đồng không được để trống"; ký tự khác: "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /" *(giả định)*; trùng: "Số hợp đồng đã tồn tại" *(giả định, theo mã nguồn)* |
| X4 | Ngày ký | Ngày `dd/mm/yyyy`, điền sẵn | Có | Ngày có thật trên lịch, đúng định dạng | `Ngày ký ≤ hôm nay` | – | Trống: "Ngày ký không được để trống" *(giả định)*; không có thật: "Ngày ký không hợp lệ" *(giả định)*; sau hôm nay: "Ngày ký không được trong tương lai" |
| X5 | Ngày hiệu lực (mới) | Ngày `dd/mm/yyyy`, điền sẵn | Có | Ngày có thật trên lịch, đúng định dạng | `Ngày hiệu lực > hôm nay`; nếu nhân sự có HĐ trước: `Ngày hiệu lực > Ngày kết thúc HĐ trước` | Sau khi sửa HĐ vẫn "Chưa có hiệu lực" | Trống: "Ngày hiệu lực không được để trống" *(giả định)*; không có thật: "Ngày hiệu lực không hợp lệ" *(giả định)*; `≤ hôm nay`: "Ngày hiệu lực phải sau ngày hiện tại"; không sau HĐ trước: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| X6 | Ngày hết hạn | Ngày `dd/mm/yyyy`, điền sẵn | Có | Ngày có thật trên lịch, đúng định dạng; sau Ngày hiệu lực | `Ngày hiệu lực + 12 tháng − 1 ngày ≤ Ngày hết hạn ≤ Ngày hiệu lực + 36 tháng − 1 ngày` (L1) | – | Trống: "Ngày hết hạn không được để trống" *(giả định)*; không có thật: "Ngày hết hạn không hợp lệ" *(giả định)*; không sau Ngày hiệu lực hoặc ngoài khoảng: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| X7 | Đơn vị công tác theo HĐ | Chọn trên cây cơ cấu tổ chức, điền sẵn | Có | Một đơn vị trên cây (chỉ có đơn vị đang hoạt động – *giả định*) | – | – | "Vui lòng chọn đơn vị công tác" *(giả định)* |
| X8 | Nội dung hợp đồng | Rich text editor, điền sẵn | Không | Tự do | – | – | – |
| X9 | File PDF đính kèm | Tải tệp lên (thay tệp cũ), điền sẵn tệp hiện có | Không *(giả định)* | Tệp `.pdf` *(giả định)* | – | – | "Chỉ chấp nhận tệp PDF" *(giả định)* |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 → nút "Sửa hợp đồng" | Khi mở chi tiết HĐ (bước 3): HĐ không ở "Chưa có hiệu lực" thì ẩn / vô hiệu hóa nút, báo A1, use case kết thúc; các trường không được kiểm tra. |
| RB2 | X3 → X9 | Khi nhấn "Lưu", biểu mẫu kiểm tra lần lượt X3 (trống, loại ký tự), X4, X5 (trống, ngày có thật), X6 (trống, ngày có thật), X7, X9 và báo lỗi ở **trường sai đầu tiên** *(giả định)*; dữ liệu đã nhập được giữ lại, quay lại màn hình chỉnh sửa (E1). |
| RB3 | X1 ↔ hôm nay | Sau RB2, hệ thống kiểm tra lại HĐ: vẫn "Chưa có hiệu lực" **và** Ngày hiệu lực hiện có `> hôm nay` (HĐ có thể đã đến Ngày hiệu lực trong lúc đang sửa, trước khi hệ thống kịp chuyển trạng thái). Sai → "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." |
| RB4 | X5 ↔ hôm nay | Sau RB3: Ngày hiệu lực mới `> hôm nay`, để sau khi sửa HĐ vẫn "Chưa có hiệu lực". |
| RB5 | X2, X5 → X6; X5 ↔ HĐ trước | Sau RB4: Ngày hết hạn sau Ngày hiệu lực và thời hạn trong `[min, max]` của loại đang chọn; rồi Ngày hiệu lực `>` Ngày kết thúc HĐ trước của cùng nhân sự (Ngày chấm dứt nếu HĐ trước đã chấm dứt trước hạn, ngược lại là Ngày hết hạn). |
| RB6 | X3 ↔ CSDL | Cuối cùng: Số HĐ không trùng HĐ **khác** (bỏ qua chính HĐ đang sửa). |
| RB7 | Lưu | Hợp lệ hết → cập nhật HĐ, trạng thái vẫn "Chưa có hiệu lực", ghi 1 dòng lịch sử thay đổi (người sửa, thời điểm, nội dung thay đổi – *giả định*). |

*Đối chiếu với mã rút gọn của báo cáo* (`updateContract` ở mục Kiểm thử hộp trắng của UC này): hàm mô phỏng kiểm tra HĐ tồn tại (câu 3), RB3 (câu 5), RB4 (câu 7) và RB6 (câu 10). RB1, RB2 không thuộc hàm này. Mã rút gọn không thực hiện RB5: kiểm tra thứ tự hai ngày, thời hạn 12–36 tháng và trùng thời gian với HĐ trước. BUG_UC1.27_01 ghi nhận sai khác của hàm rút gọn về thứ tự ngày; không phải kết luận về backend HRMS.

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| HĐ "Chưa có hiệu lực", mọi trường hợp lệ | "Cập nhật hợp đồng thành công" *(giả định)*; chi tiết HĐ hiện dữ liệu mới, trạng thái "Chưa có hiệu lực" | Cập nhật bản ghi HĐ; thêm 1 dòng lịch sử thay đổi |
| HĐ không ở "Chưa có hiệu lực" khi mở | Nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa; "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." (A1) | Không thay đổi |
| Một trường X3–X9 sai ở biểu mẫu | Thông báo của trường sai đầu tiên (bảng b); quay lại màn hình chỉnh sửa (E1) | Không thay đổi |
| HĐ đã đến Ngày hiệu lực trong lúc sửa | "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." (E1) | Không thay đổi |
| Ngày hiệu lực mới `≤ hôm nay` | "Ngày hiệu lực phải sau ngày hiện tại" (E1) | Không thay đổi |
| Thời hạn sai, Ngày hết hạn không sau Ngày hiệu lực, trùng thời gian HĐ trước | "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E1) | Không thay đổi |
| Số HĐ trùng HĐ khác | "Số hợp đồng đã tồn tại" (E1) | Không thay đổi |

#### 8.2. Kiểm thử hộp đen

*Cách làm:* xét lần lượt từng biến X1–X9 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (trạng thái HĐ, loại ký tự, ngày có thật hay không, trùng / không trùng trong CSDL…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc so sánh trên miền ngày; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**. Ngày thực hiện kiểm thử (hôm nay) là `09/10/2026`. *Quy ước `nom`:* khoảng đóng hai phía thì `nom` = (min + max) / 2; ràng buộc chỉ có một cận thì không tính được (min + max) / 2 nên `nom` lấy **giá trị đại diện của vùng hợp lệ** trong bảng phân vùng; `nom` trùng một giá trị biên thì ghi rõ và không tính thêm. Mỗi *Kết luận biến* chốt: số vùng (hợp lệ / không hợp lệ), số giá trị biên, số luật → số giá trị kiểm thử.

**a) Xét biến X1 – Hợp đồng được sửa**

*Ràng buộc:* HĐ "Chưa có hiệu lực" khi mở chi tiết; khi nhấn "Lưu" vẫn "Chưa có hiệu lực" và Ngày hiệu lực hiện có `> hôm nay`.

*Phân vùng tương đương* (theo trạng thái HĐ):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | HĐ "Chưa có hiệu lực" | Có | `HĐ-2026-130` (hiệu lực hiện có 19/10/2026) | Hiện nút "Sửa hợp đồng" |
| X1-N1 | HĐ "Còn hiệu lực" | Không | `HĐ-2025-131` | A1 |
| X1-N2 | HĐ "Chờ gia hạn" | Không | `HĐ-2024-030` | A1 |
| X1-N3 | HĐ "Hết hiệu lực" | Không | `HĐ-2022-011` | A1 |

*Giá trị biên* của Ngày hiệu lực hiện có (RB3: `> 09/10/2026`, khoảng **mở**, bước 1 ngày), chỉ có nghĩa với X1-V1: `min` = 10/10/2026, `min-` = 09/10/2026 (HĐ đã đến Ngày hiệu lực, hệ thống chưa kịp chuyển trạng thái), `min+` = 11/10/2026. Không có cận trên nên không có `max-`, `max`, `max+`; theo quy ước, `nom` lấy giá trị đại diện của X1-V1 là `19/10/2026` (`HĐ-2026-130`).

*Bảng quyết định của biến X1:*

- **C1:** HĐ "Chưa có hiệu lực" khi mở. **C2:** Khi lưu, Ngày hiệu lực hiện có `> hôm nay`.
- **A1:** Ẩn / vô hiệu hóa nút "Sửa hợp đồng", báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." **A2:** Từ chối lưu với cùng thông báo. **A3:** HĐ được phép sửa.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X1-N1, N2, N3 | min- = `09/10/2026` (`HĐ-2026-134`) | nom = `19/10/2026` (`HĐ-2026-130`), min = `10/10/2026` (`HĐ-2026-132`), min+ = `11/10/2026` (`HĐ-2026-133`) |
| Số giá trị | 3 | 1 | 3 |

*Kiểm tra đầy đủ:* R1 = 2, R2 = 1, R3 = 1 → 4 = 2².

*Kết luận biến X1:* 4 vùng (1 hợp lệ, 3 không hợp lệ); 4 giá trị biên của Ngày hiệu lực hiện có: min- = `09/10/2026`, min = `10/10/2026`, min+ = `11/10/2026`, nom = `19/10/2026` (đại diện X1-V1); 3 luật → **7 giá trị kiểm thử** (4 không hợp lệ, 3 hợp lệ).

**b) Xét biến X2 – Loại hợp đồng**

*Ràng buộc:* bắt buộc; loại đang sử dụng. Danh sách chỉ gồm loại đang sử dụng và luôn có giá trị điền sẵn, nên không tạo được dữ liệu không hợp lệ từ giao diện. *Phân vùng:* X2-V1 loại đang sử dụng (L1 – loại đang sử dụng duy nhất trong dữ liệu kiểm thử). *Giá trị biên:* không có (danh sách không có thứ tự); ảnh hưởng của loại lên thời hạn được kiểm thử ở X6.

*Kết luận biến X2:* 1 vùng (1 hợp lệ, 0 không hợp lệ); không có giá trị biên; **1 giá trị kiểm thử**.

**c) Xét biến X3 – Số hợp đồng**

*Ràng buộc:* bắt buộc; chỉ chữ in hoa (kể cả `Đ`), chữ số, `-`, `/`; không trùng Số HĐ của HĐ khác.

*Phân vùng tương đương:* gộp ràng buộc về loại ký tự và ràng buộc "không trùng HĐ khác" thành các vùng **rời nhau** (mỗi giá trị chỉ thuộc một vùng):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X3-V1 | Đúng loại ký tự, số mới chưa HĐ nào dùng | Có | `HĐ-2026-130A` |
| X3-V2 | Giữ nguyên số cũ của chính HĐ đang sửa | Có | `HĐ-2026-130` |
| X3-N1 | Để trống (bị xóa trắng) | Không | *(trống)* |
| X3-N2 | Có chữ thường, khoảng trắng hoặc ký tự đặc biệt khác | Không | `hđ 2026#130` |
| X3-N3 | Đúng loại ký tự nhưng trùng số của **HĐ khác** | Không | `HĐ-2026-101` (HĐ của CB2026101) |

*Giá trị biên:* không có – đặc tả không giới hạn độ dài Số HĐ.

*Bảng quyết định của biến X3:*

- **C1:** Có nhập. **C2:** Đúng loại ký tự. **C3:** Không trùng HĐ khác.
- **A1:** "Số hợp đồng không được để trống". **A2:** "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". **A3:** "Số hợp đồng đã tồn tại". **A4:** Số HĐ hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X3-N1 | X3-N2 | X3-N3 | X3-V1 `HĐ-2026-130A`, X3-V2 `HĐ-2026-130` |
| Số giá trị | 1 | 1 | 1 | 2 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X3:* 5 vùng (2 hợp lệ, 3 không hợp lệ); không có giá trị biên; 4 luật → **5 giá trị kiểm thử** (3 không hợp lệ, 2 hợp lệ).

**d) Xét biến X4 – Ngày ký**

*Ràng buộc:* bắt buộc; ngày có thật; `≤ hôm nay`. *Phân vùng:* X4-V1 ngày có thật (`01/10/2026` – giá trị hiện có); X4-N1 để trống; X4-N2 không có thật (`31/09/2026`). *Giá trị biên* (cận đóng một phía `≤ 09/10/2026`, bước 1 ngày, phía dưới không có cận): `nom` = `01/10/2026` (giá trị đại diện), `max-` = `08/10/2026`, `max` = `09/10/2026`, `max+` = `10/10/2026`.

*Bảng quyết định của biến X4* (như X4 của UC 1.25):

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1: Có nhập | F | T | T | T |
| C2: Ngày có thật | – | F | T | T |
| C3: `≤ hôm nay` | – | – | F | T |
| Hành động | "Ngày ký không được để trống" | "Ngày ký không hợp lệ" | "Ngày ký không được trong tương lai" | Hợp lệ |
| Giá trị kiểm thử lấy từ | X4-N1 | X4-N2 | max+ = `10/10/2026` | nom, max- = `08/10/2026`, max = `09/10/2026` |
| Số giá trị | 1 | 1 | 1 | 3 |

*Kiểm tra đầy đủ của bảng:* ba điều kiện nhị phân có **8 tổ hợp logic** (`2³`). Bốn luật R1–R4 lần lượt đại diện cho `4 + 2 + 1 + 1` tổ hợp. Đây là số tổ hợp được bảng bao quát, không phải số giá trị ngày đem thử.

*Kết luận biến X4:* 3 vùng theo nội dung ngày (trống, sai định dạng/ngày không có thật, ngày có thật đúng định dạng); với vùng cuối, xét thêm cận trên `09/10/2026`. Chọn **6 giá trị kiểm thử** cho 4 luật: `1 + 1 + 1 + 3`. R1 thử giá trị trống, R2 thử `31/09/2026`, R3 thử `max+`, R4 thử `nom`, `max-`, `max`. Tổng cộng 3 giá trị bị từ chối và 3 giá trị được chấp nhận.

**e) Xét biến X5 – Ngày hiệu lực (mới)**

*Ràng buộc:* bắt buộc; ngày có thật; `> hôm nay`; nếu có HĐ trước thì `> Ngày kết thúc HĐ trước`.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X5-V1 | Ngày có thật, sau hôm nay, không trùng HĐ trước | Có | `20/10/2026` (`HĐ-2026-130`) |
| X5-N1 | Để trống | Không | *(trống)* |
| X5-N2 | Sai định dạng hoặc ngày không có thật | Không | `31/11/2026` |
| X5-N3 | Ngày có thật nhưng `≤ hôm nay` | Không | `09/10/2026` |
| X5-N4 | Ngày có thật, sau hôm nay nhưng `≤ Ngày kết thúc HĐ trước` | Không | `31/10/2026` (`HĐ-2026-045`, HĐ trước `HĐ-2024-030` hết hạn 31/10/2026) |

*Giá trị biên* (miền ngày, bước 1 ngày; hai ràng buộc đều chỉ có cận dưới nên không có `max-`, `max`, `max+`, `nom` lấy giá trị đại diện `20/10/2026`):

- *RB4 – `> 09/10/2026`* (khoảng **mở**): `min-` = `09/10/2026` (trùng X5-N3), `min` = `10/10/2026`, `min+` = `11/10/2026`.
- *RB5 – `> 31/10/2026`* (HĐ `HĐ-2026-045` của CB2026021, HĐ trước `HĐ-2024-030` hết hạn 31/10/2026; khoảng **mở**): `min-` = `31/10/2026` (trùng X5-N4), `min` = `01/11/2026`, `min+` = `02/11/2026`.

*Bảng quyết định của biến X5:*

- **C1:** Có nhập. **C2:** Ngày có thật. **C3:** `> hôm nay`. **C4:** `> Ngày kết thúc HĐ trước` (luôn đúng nếu không có HĐ trước).
- **A1:** "Ngày hiệu lực không được để trống". **A2:** "Ngày hiệu lực không hợp lệ". **A3:** "Ngày hiệu lực phải sau ngày hiện tại". **A4:** "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước". **A5:** Hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 |
| Giá trị kiểm thử lấy từ | X5-N1 | X5-N2 | RB4 min- = `09/10/2026` | RB5 min- = `31/10/2026` | nom = `20/10/2026`; RB4 min = `10/10/2026`, min+ = `11/10/2026`; RB5 min = `01/11/2026`, min+ = `02/11/2026` |
| Số giá trị | 1 | 1 | 1 | 1 | 5 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X5:* 5 vùng (1 hợp lệ, 4 không hợp lệ); 7 giá trị biên: RB4 min- = `09/10/2026` (trùng X5-N3), min = `10/10/2026`, min+ = `11/10/2026`; RB5 min- = `31/10/2026` (trùng X5-N4), min = `01/11/2026`, min+ = `02/11/2026`; nom = `20/10/2026` (đại diện X5-V1); 5 luật → **9 giá trị kiểm thử** (4 không hợp lệ, 5 hợp lệ).

**f) Xét biến X6 – Ngày hết hạn**

*Ràng buộc:* bắt buộc; ngày có thật; sau Ngày hiệu lực; thời hạn trong `[12, 36]` tháng của L1.

*Phân vùng tương đương:* X6-V1 ngày có thật, sau Ngày hiệu lực (`19/10/2028`); X6-N1 để trống; X6-N2 không có thật (`30/02/2028`); X6-N3 ngày có thật nhưng không sau Ngày hiệu lực (`20/10/2025` – gõ nhầm năm).

*Giá trị biên* của Ngày hết hạn (chỉ có nghĩa với X6-V1). Với Ngày hiệu lực danh nghĩa `20/10/2026`, khoảng **đóng** `[20/10/2026 + 12 tháng − 1 ngày, 20/10/2026 + 36 tháng − 1 ngày]` = `[19/10/2027, 19/10/2029]`, bước 1 ngày; `nom` = 20/10/2026 + (12 + 36) / 2 tháng − 1 ngày = 20/10/2026 + 24 tháng − 1 ngày = 19/10/2028.

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `18/10/2027` | `19/10/2027` | `20/10/2027` | `19/10/2028` | `18/10/2029` | `19/10/2029` | `20/10/2029` |

Khi một ca dùng Ngày hiệu lực khác, Ngày hết hạn danh nghĩa tính lại bằng Ngày hiệu lực + 24 tháng − 1 ngày.

*Bảng quyết định của biến X6:*

- **C1:** Có nhập. **C2:** Ngày có thật. **C3:** Sau Ngày hiệu lực. **C4:** Thời hạn trong `[12, 36]` tháng.
- **A1:** "Ngày hết hạn không được để trống". **A2:** "Ngày hết hạn không hợp lệ". **A3:** "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước". **A4:** Hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X6-N1 | X6-N2 | X6-N3 | min- = `18/10/2027`, max+ = `20/10/2029` | min, min+, nom, max-, max |
| Số giá trị | 1 | 1 | 1 | 2 | 5 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X6:* 4 vùng (1 hợp lệ, 3 không hợp lệ); 7 giá trị biên min- … max+ (không trùng vùng nào); 5 luật → **10 giá trị kiểm thử** (5 không hợp lệ, 5 hợp lệ).

**g) Xét biến X7 – Đơn vị công tác theo HĐ**

*Ràng buộc:* bắt buộc chọn trên cây. *Phân vùng:* X7-V1 đã chọn (`Khoa Công nghệ thông tin`); X7-N1 bị xóa trắng. *Giá trị biên:* không có.

*Kết luận biến X7:* 2 vùng (1 hợp lệ, 1 không hợp lệ); không có giá trị biên; **2 giá trị kiểm thử**.

**h) Xét biến X8 – Nội dung hợp đồng**

*Ràng buộc:* không bắt buộc, tự do. *Phân vùng:* X8-V1 có nội dung (`Bổ sung điều khoản làm việc tại cơ sở 2`); X8-V2 để trống. Cả hai hợp lệ. *Giá trị biên:* không có.

*Kết luận biến X8:* 2 vùng (2 hợp lệ, 0 không hợp lệ); không có giá trị biên; **2 giá trị kiểm thử**.

**i) Xét biến X9 – File PDF đính kèm**

*Ràng buộc:* không bắt buộc; tệp mới (nếu thay) phải là `.pdf`. *Phân vùng:* X9-V1 giữ tệp cũ (`HD_2026_130.pdf`); X9-V2 thay bằng tệp PDF mới (`HD_2026_130_ky_lai.pdf`); X9-N1 thay bằng tệp không phải PDF (`HD_2026_130.docx`). *Giá trị biên:* không có.

*Kết luận biến X9:* 3 vùng (2 hợp lệ, 1 không hợp lệ); không có giá trị biên; **3 giá trị kiểm thử**.

**j) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của bảng quyết định từng biến ở mục a–i); thứ tự điều kiện là thứ tự kiểm tra RB1–RB6. X2 chỉ có giá trị hợp lệ nên không thành điều kiện.

- **C1:** HĐ "Chưa có hiệu lực" khi mở (X1-C1). **C2:** Số HĐ có nhập, đúng loại ký tự (X3-R1, R2 không xảy ra). **C3:** Ngày ký hợp lệ (X4-R4). **C4:** Ngày hiệu lực có nhập, có thật (X5-R1, R2 không xảy ra). **C5:** Ngày hết hạn có nhập, có thật (X6-R1, R2 không xảy ra). **C6:** Đã chọn Đơn vị (X7). **C7:** Tệp mới (nếu có) là PDF (X9). **C8:** Khi lưu, Ngày hiệu lực hiện có `> hôm nay` (X1-C2). **C9:** Ngày hiệu lực mới `> hôm nay` (X5-C3). **C10:** Ngày hết hạn sau Ngày hiệu lực, thời hạn trong `[12, 36]` tháng (X6-R3, R4 không xảy ra). **C11:** Ngày hiệu lực sau HĐ trước (X5-C4). **C12:** Số HĐ không trùng HĐ khác (X3-C3).
- **A1:** Ẩn / vô hiệu hóa nút "Sửa hợp đồng", "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." (A1). **A2:** Báo lỗi Số HĐ (A1, A2 của X3). **A3:** Báo lỗi Ngày ký. **A4:** Báo lỗi Ngày hiệu lực (A1, A2 của X5). **A5:** Báo lỗi Ngày hết hạn (A1, A2 của X6). **A6:** "Vui lòng chọn đơn vị công tác". **A7:** "Chỉ chấp nhận tệp PDF". **A8:** Từ chối lưu, "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.". **A9:** "Ngày hiệu lực phải sau ngày hiện tại". **A10:** "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước". **A11:** "Số hợp đồng đã tồn tại". **A12:** Cập nhật thành công, ghi lịch sử. Các hành động A2–A11 đều quay lại màn hình chỉnh sửa, HĐ không đổi (E1).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 | R11 | R12 | R13 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T | T | T | T | T | T | T | T |
| C2 | – | F | T | T | T | T | T | T | T | T | T | T | T |
| C3 | – | – | F | T | T | T | T | T | T | T | T | T | T |
| C4 | – | – | – | F | T | T | T | T | T | T | T | T | T |
| C5 | – | – | – | – | F | T | T | T | T | T | T | T | T |
| C6 | – | – | – | – | – | F | T | T | T | T | T | T | T |
| C7 | – | – | – | – | – | – | F | T | T | T | T | T | T |
| C8 | – | – | – | – | – | – | – | F | T | T | T | T | T |
| C9 | – | – | – | – | – | – | – | – | F | T | T | T | T |
| C10 | – | – | – | – | – | – | – | – | – | F | T | T | T |
| C11 | – | – | – | – | – | – | – | – | – | – | F | T | T |
| C12 | – | – | – | – | – | – | – | – | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 | A7 | A8 | A9 | A10 | A10 | A11 | A12 |
| Giá trị kiểm thử (từ mục a–i và ca quan hệ RB5) | X1-N1, N2, N3 | X3-R1, R2 | X4-R1, R2, R3 | X5-R1, R2 | X6-R1, R2 | X7-N1 | X9-N1 | X1-R2 (min-) | X5-R3 | X6-R3; X6-R4 (min-, max+) | X5-R4 | X3-R3 | các giá trị hợp lệ của X1–X9; RB5: HĐ trước chấm dứt trước hạn |
| Số ca kiểm thử | 3 | 2 | 3 | 2 | 2 | 1 | 1 | 1 | 1 | 3 | 1 | 1 | 16 |

*Kiểm tra đầy đủ:* 2048 + 1024 + 512 + 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 4096 = 2¹².

*Số ca của luật R13 (thành công):* mỗi lần chỉ cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: dữ liệu chuẩn (X1 nom `HĐ-2026-130`, X3-V1 `HĐ-2026-130A`, X4 nom, X5 nom `20/10/2026`, X6 nom `19/10/2028`, X7-V1, X8-V1, X9-V1).
- X1 chạy qua min, min+: **2** ca. X3 nhận X3-V2 (giữ nguyên số cũ): **1** ca. X4 chạy qua max-, max: **2** ca.
- X5 chạy qua RB4 min, min+ và RB5 min, min+: **4** ca (Ngày hết hạn tính lại = Ngày hiệu lực + 24 tháng − 1 ngày). X6 chạy qua min, min+, max-, max: **4** ca.
- 1 ca X8-V2 (để trống Nội dung) và X9-V2 (thay tệp PDF mới).
- 1 ca kiểm tra quan hệ X5 với HĐ trước đã chấm dứt trước hạn: `07/10/2026 < 12/10/2026 < 31/10/2026` (Ngày chấm dứt < Ngày hiệu lực mới < Ngày hết hạn ban đầu). Theo RB5, C11 là T; nếu hệ thống lấy nhầm Ngày hết hạn ban đầu, C11 sẽ thành F và dẫn tới R11 thay vì R13.
- R13 = 1 + 2 + 1 + 2 + 4 + 4 + 1 + 1 = **16** ca.

*Kết luận:* bảng quyết định có 13 luật, suy ra **3 + 2 + 3 + 2 + 2 + 1 + 1 + 1 + 1 + 3 + 1 + 1 + 16 = 37 ca kiểm thử** (21 ca không hợp lệ, 16 ca thành công).

**k) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* HĐ cần sửa `HĐ-2026-130` của CB2026130, hiện có: L1, Số HĐ `HĐ-2026-130`, Ngày ký `01/10/2026`, hiệu lực `19/10/2026` – `18/10/2028`, Đơn vị `Khoa Công nghệ thông tin`, Nội dung `Giảng dạy, nghiên cứu khoa học theo phân công của Khoa`, tệp `HD_2026_130.pdf`, "Chưa có hiệu lực", không có HĐ trước. "Dữ liệu chuẩn" (giá trị sau khi sửa) = Số HĐ `HĐ-2026-130A`, Ngày ký `01/10/2026`, Ngày hiệu lực `20/10/2026`, Ngày hết hạn `19/10/2028`, Đơn vị `Khoa Công nghệ thông tin`, Nội dung `Bổ sung điều khoản làm việc tại cơ sở 2`, giữ tệp cũ. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với dữ liệu chuẩn. CSDL có sẵn (khôi phục trước mỗi ca): `HĐ-2025-131` "Còn hiệu lực" (CB2026131); `HĐ-2024-030` "Chờ gia hạn" (CB2026021, 01/11/2024 – 31/10/2026); `HĐ-2022-011` "Hết hiệu lực" (CB2026010, hết hạn 31/12/2024); `HĐ-2026-045` "Chưa có hiệu lực" (CB2026021, 01/11/2026 – 31/10/2028, HĐ trước là `HĐ-2024-030`); `HĐ-2026-132`, `HĐ-2026-133` "Chưa có hiệu lực", hiệu lực từ 10/10/2026 và 11/10/2026; `HĐ-2026-134` hiệu lực từ 09/10/2026, trạng thái trong CSDL vẫn "Chưa có hiệu lực"; `HĐ-2026-101` (CB2026101). Hôm nay `09/10/2026`.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.27_01** | Mở HĐ "Còn hiệu lực" | R1 – X1-N1 | 1. Mở chi tiết HĐ theo cột Dữ liệu (UC 4.26).<br>2. Quan sát / nhấn "Sửa hợp đồng". | HĐ: `HĐ-2025-131` ("Còn hiệu lực") | Nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa; báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."; HĐ không đổi. |
| **TC_UC1.27_02** | Mở HĐ "Chờ gia hạn" | R1 – X1-N2 | Như TC_UC1.27_01. | HĐ: `HĐ-2024-030` ("Chờ gia hạn") | Như TC_UC1.27_01. |
| **TC_UC1.27_03** | Mở HĐ "Hết hiệu lực" | R1 – X1-N3 | Như TC_UC1.27_01. | HĐ: `HĐ-2022-011` ("Hết hiệu lực") | Như TC_UC1.27_01. |
| **TC_UC1.27_04** | Số HĐ bị xóa trắng | R2 – X3-R1 | 1. Mở chi tiết `HĐ-2026-130`, nhấn "Sửa hợp đồng".<br>2. Sửa theo dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Lưu". | Số HĐ: *(trống)* | Báo "Số hợp đồng không được để trống"; quay lại màn hình chỉnh sửa, giữ dữ liệu đã nhập; HĐ không đổi. |
| **TC_UC1.27_05** | Số HĐ có chữ thường, khoảng trắng, ký tự đặc biệt | R2 – X3-R2 | Như TC_UC1.27_04. | Số HĐ: `hđ 2026#130` | Báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /"; HĐ không đổi. |
| **TC_UC1.27_06** | Ngày ký bị xóa trắng | R3 – X4-R1 | Như TC_UC1.27_04. | Ngày ký: *(trống)* | Báo "Ngày ký không được để trống"; HĐ không đổi. |
| **TC_UC1.27_07** | Ngày ký không có thật | R3 – X4-R2 | Như TC_UC1.27_04. | Ngày ký: `31/09/2026` | Báo "Ngày ký không hợp lệ"; HĐ không đổi. |
| **TC_UC1.27_08** | Ngày ký sau hôm nay (max+) | R3 – X4-R3 | Như TC_UC1.27_04. | Ngày ký: `10/10/2026` | Báo "Ngày ký không được trong tương lai"; HĐ không đổi. |
| **TC_UC1.27_09** | Ngày hiệu lực bị xóa trắng | R4 – X5-R1 | Như TC_UC1.27_04. | Ngày hiệu lực: *(trống)* | Báo "Ngày hiệu lực không được để trống"; HĐ không đổi. |
| **TC_UC1.27_10** | Ngày hiệu lực không có thật | R4 – X5-R2 | Như TC_UC1.27_04. | Ngày hiệu lực: `31/11/2026` | Báo "Ngày hiệu lực không hợp lệ"; HĐ không đổi. |
| **TC_UC1.27_11** | Ngày hết hạn bị xóa trắng | R5 – X6-R1 | Như TC_UC1.27_04. | Ngày hết hạn: *(trống)* | Báo "Ngày hết hạn không được để trống"; HĐ không đổi. |
| **TC_UC1.27_12** | Ngày hết hạn không có thật | R5 – X6-R2 | Như TC_UC1.27_04. | Ngày hết hạn: `30/02/2028` | Báo "Ngày hết hạn không hợp lệ"; HĐ không đổi. |
| **TC_UC1.27_13** | Đơn vị công tác bị xóa trắng | R6 – X7-N1 | Như TC_UC1.27_04. | Đơn vị: *(chưa chọn)* | Báo "Vui lòng chọn đơn vị công tác"; HĐ không đổi. |
| **TC_UC1.27_14** | Thay tệp không phải PDF | R7 – X9-N1 | Như TC_UC1.27_04. | File: `HD_2026_130.docx` | Báo "Chỉ chấp nhận tệp PDF"; HĐ giữ tệp cũ. |
| **TC_UC1.27_15** | HĐ đến Ngày hiệu lực trong lúc đang sửa (min-) | R8 – X1-R2 | 1. Ngày hệ thống `08/10/2026`: mở chi tiết `HĐ-2026-134`, nhấn "Sửa hợp đồng".<br>2. Sửa Nội dung.<br>3. Đặt ngày hệ thống sang `09/10/2026` (trạng thái HĐ chưa kịp chuyển), nhấn "Lưu". | HĐ: `HĐ-2026-134` (Ngày hiệu lực hiện có `09/10/2026`); Nội dung: `Sửa đổi mô tả công việc` | Từ chối lưu, báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."; HĐ không đổi. |
| **TC_UC1.27_16** | Ngày hiệu lực mới là hôm nay (RB4 min-) | R9 – X5-R3 | Như TC_UC1.27_04. | Ngày hiệu lực: `09/10/2026` | Báo "Ngày hiệu lực phải sau ngày hiện tại"; HĐ không đổi. |
| **TC_UC1.27_17** | Ngày hết hạn trước Ngày hiệu lực | R10 – X6-R3 | Như TC_UC1.27_04. | Ngày hết hạn: `20/10/2025` | Báo "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"; HĐ không đổi. |
| **TC_UC1.27_18** | Thời hạn thiếu 1 ngày so với 12 tháng (min-) | R10 – X6-R4 min- | Như TC_UC1.27_04. | Ngày hết hạn: `18/10/2027` | Như TC_UC1.27_17. |
| **TC_UC1.27_19** | Thời hạn thừa 1 ngày so với 36 tháng (max+) | R10 – X6-R4 max+ | Như TC_UC1.27_04. | Ngày hết hạn: `20/10/2029` | Như TC_UC1.27_17. |
| **TC_UC1.27_20** | Ngày hiệu lực trùng ngày hết hạn HĐ trước (RB5 min-) | R11 – X5-R4 | 1. Mở chi tiết `HĐ-2026-045`, nhấn "Sửa hợp đồng".<br>2. Sửa Ngày hiệu lực, giữ các trường khác.<br>3. Nhấn "Lưu". | HĐ: `HĐ-2026-045`; Ngày hiệu lực: `31/10/2026` (giữ hết hạn `31/10/2028`) | Như TC_UC1.27_17; `HĐ-2026-045` và `HĐ-2024-030` không đổi. |
| **TC_UC1.27_21** | Số HĐ trùng HĐ khác | R12 – X3-R3 | Như TC_UC1.27_04. | Số HĐ: `HĐ-2026-101` | Báo "Số hợp đồng đã tồn tại"; HĐ không đổi. |
| **TC_UC1.27_22** | Sửa thành công – giá trị danh nghĩa | R13 – nom | 1–3. Như TC_UC1.27_04 với dữ liệu chuẩn.<br>4. Mở lại chi tiết và lịch sử thay đổi. | Dữ liệu chuẩn | Báo "Cập nhật hợp đồng thành công"; HĐ hiện Số `HĐ-2026-130A`, hiệu lực `20/10/2026` – `19/10/2028`, nội dung mới, vẫn "Chưa có hiệu lực"; lịch sử thay đổi thêm 1 dòng. |
| **TC_UC1.27_23** | HĐ có Ngày hiệu lực hiện có là ngày mai (X1 min) | R13 – X1 min | Như TC_UC1.27_22 với `HĐ-2026-132`. | HĐ: `HĐ-2026-132` (hiệu lực hiện có `10/10/2026`); Số HĐ `HĐ-2026-132A`; các trường khác như dữ liệu chuẩn | Như TC_UC1.27_22 (đối với `HĐ-2026-132`). |
| **TC_UC1.27_24** | HĐ có Ngày hiệu lực hiện có sau hôm nay 2 ngày (X1 min+) | R13 – X1 min+ | Như TC_UC1.27_22 với `HĐ-2026-133`. | HĐ: `HĐ-2026-133` (hiệu lực hiện có `11/10/2026`); Số HĐ `HĐ-2026-133A`; các trường khác như dữ liệu chuẩn | Như TC_UC1.27_22 (đối với `HĐ-2026-133`). |
| **TC_UC1.27_25** | Giữ nguyên Số HĐ cũ | R13 – X3-V2 | Như TC_UC1.27_22. | Số HĐ: `HĐ-2026-130` (không đổi) | Như TC_UC1.27_22, Số HĐ vẫn `HĐ-2026-130` (không bị báo trùng với chính nó). |
| **TC_UC1.27_26** | Ngày ký hôm qua (max-) | R13 – X4 max- | Như TC_UC1.27_22. | Ngày ký: `08/10/2026` | Như TC_UC1.27_22. |
| **TC_UC1.27_27** | Ngày ký hôm nay (max) | R13 – X4 max | Như TC_UC1.27_22. | Ngày ký: `09/10/2026` | Như TC_UC1.27_22. |
| **TC_UC1.27_28** | Ngày hiệu lực mới là ngày mai (RB4 min) | R13 – X5 min | Như TC_UC1.27_22. | Ngày hiệu lực: `10/10/2026`; Ngày hết hạn: `09/10/2028` | Như TC_UC1.27_22. |
| **TC_UC1.27_29** | Ngày hiệu lực mới sau hôm nay 2 ngày (RB4 min+) | R13 – X5 min+ | Như TC_UC1.27_22. | Ngày hiệu lực: `11/10/2026`; Ngày hết hạn: `10/10/2028` | Như TC_UC1.27_22. |
| **TC_UC1.27_30** | Ngày hiệu lực ngay sau HĐ trước (RB5 min) | R13 – X5 RB5 min | Như TC_UC1.27_20, nhập Ngày hiệu lực, Ngày hết hạn và Nội dung theo cột Dữ liệu. | HĐ: `HĐ-2026-045`; Ngày hiệu lực: `01/11/2026` (biên min, bằng giá trị hiện có); Ngày hết hạn: `31/10/2028`; Nội dung: `Bổ sung điều khoản làm việc tại cơ sở 2` | Cập nhật thành công, nội dung mới được lưu, lịch sử thay đổi thêm 1 dòng; `HĐ-2026-045` vẫn "Chưa có hiệu lực"; `HĐ-2024-030` không đổi. |
| **TC_UC1.27_31** | Ngày hiệu lực sau HĐ trước 2 ngày (RB5 min+) | R13 – X5 RB5 min+ | Như TC_UC1.27_30. | HĐ: `HĐ-2026-045`; Ngày hiệu lực: `02/11/2026`; Ngày hết hạn: `01/11/2028`; Nội dung: `Bổ sung điều khoản làm việc tại cơ sở 2` | Như TC_UC1.27_30. |
| **TC_UC1.27_32** | Thời hạn đúng 12 tháng (min) | R13 – X6 min | Như TC_UC1.27_22. | Ngày hết hạn: `19/10/2027` | Như TC_UC1.27_22. |
| **TC_UC1.27_33** | Thời hạn 12 tháng + 1 ngày (min+) | R13 – X6 min+ | Như TC_UC1.27_22. | Ngày hết hạn: `20/10/2027` | Như TC_UC1.27_22. |
| **TC_UC1.27_34** | Thời hạn 36 tháng − 1 ngày (max-) | R13 – X6 max- | Như TC_UC1.27_22. | Ngày hết hạn: `18/10/2029` | Như TC_UC1.27_22. |
| **TC_UC1.27_35** | Thời hạn đúng 36 tháng (max) | R13 – X6 max | Như TC_UC1.27_22. | Ngày hết hạn: `19/10/2029` | Như TC_UC1.27_22. |
| **TC_UC1.27_36** | Xóa Nội dung, thay tệp PDF mới | R13 – X8-V2, X9-V2 | Như TC_UC1.27_22. | Nội dung: *(trống)*; File: `HD_2026_130_ky_lai.pdf` | Như TC_UC1.27_22; HĐ không có nội dung, tệp đính kèm là `HD_2026_130_ky_lai.pdf`. |
| **TC_UC1.27_37** | Dời ngày hiệu lực về sau ngày chấm dứt nhưng trước ngày hết hạn ban đầu của HĐ trước | R13 – X5-R5, RB5 (C11 = T) | 1. Chuẩn bị CB2026022 có HĐ trước `HĐ-2024-031` (L1, `01/11/2024` – `31/10/2026`, đã chấm dứt `07/10/2026`) và HĐ kế tiếp `HĐ-2026-046` (L1, `01/11/2026` – `31/10/2028`, “Chưa có hiệu lực”, các trường khác hợp lệ).<br>2. Mở `HĐ-2026-046`, nhấn "Sửa hợp đồng", sửa hai trường ngày rồi nhấn "Lưu".<br>3. Mở lại chi tiết và lịch sử thay đổi. | Ngày hiệu lực mới: `12/10/2026`; Ngày hết hạn mới: `11/10/2028`; giữ nguyên các trường khác. | Báo "Cập nhật hợp đồng thành công"; lưu hai ngày mới, giữ trạng thái "Chưa có hiệu lực" và thêm 1 dòng lịch sử; Ngày chấm dứt và Ngày hết hạn ban đầu của `HĐ-2024-031` giữ nguyên. |

#### 8.3. Kiểm thử hộp trắng

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `updateContract(contractId, data)` – sửa hợp đồng chưa có hiệu lực. Điểm cuối API tham chiếu: `PUT /api/employees/:id/contracts/:contractId`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function updateContract(contractId, data) {
  const today = db.today();                                            // 1
  const contract = await db.findContract(contractId);                  // 2
  if (!contract)                                                       // 3
    throw new Error("Không tìm thấy hợp đồng");                        // 4
  if (contract.status !== "not_effective" || contract.effectiveFrom <= today) // 5
    throw new Error("Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.");  // 6
  if (data.effectiveFrom <= today)                                     // 7
    throw new Error("Ngày hiệu lực phải sau ngày hiện tại");           // 8
  const duplicate = await db.findOtherContractByNo(data.contractNo, contractId); // 9
  if (duplicate)                                                       // 10
    throw new Error("Số hợp đồng đã tồn tại");                         // 11
  const updated = await db.updateContract(contractId, data);           // 12
  return updated;                                                      // 13
}
```

*Ghi chú:* `db.findOtherContractByNo(no, id)` tìm hợp đồng **khác** hợp đồng đang sửa có cùng số, nên giữ nguyên số cũ không bị báo trùng.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n12["1,2"]
    n12 --> n3{3}
    n3 -->|"Đ: không tìm thấy HĐ"| n4[4]
    n3 -->|"S: tìm thấy HĐ"| n5{5}
    n5 -->|"Đ: HĐ không còn ở trạng thái chưa hiệu lực"| n6[6]
    n5 -->|"S: HĐ chưa có hiệu lực"| n7{7}
    n7 -->|"Đ: ngày hiệu lực mới ≤ hôm nay"| n8[8]
    n7 -->|"S: ngày hiệu lực mới > hôm nay"| n9[9]
    n9 --> n10{10}
    n10 -->|"Đ: trùng số HĐ khác"| n11[11]
    n10 -->|"S: số HĐ hợp lệ"| n1213["12,13"]
    n4 --> E(((end)))
    n6 --> E
    n8 --> E
    n11 --> E
    n1213 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 4 lệnh `throw` (câu 4, 6, 8, 11) và lệnh `return` (câu 13) nằm trên 5 nhánh khác nhau nên cần 5 đường: một đường sửa thành công và 4 đường dừng ở từng lệnh `throw`. Đầu vào chọn sao cho các điểm quyết định đứng trước nhận nhánh Sai, điểm ngay trước lệnh `throw` nhận nhánh Đúng (so sánh ngày với hôm nay = "2026-10-09"); đầu ra mong đợi là giá trị trả về hoặc thông báo lỗi ở cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.27_01 | start → 1 → 2 → 3 → 5 → 7 → 9 → 10 → 12 → 13 → end | `contractId` = HĐ-2026-130 (`not_effective`, hiệu lực từ "2026-10-19"); data = `{ contractNo: "HĐ-2026-130A", effectiveFrom: "2026-10-20", effectiveTo: "2028-10-19" }` | Trả về hợp đồng số `HĐ-2026-130A`, hiệu lực "2026-10-20" – "2028-10-19", vẫn `not_effective` | Đúng như mong đợi |
| WB_UC1.27_02 | start → 1 → 2 → 3 → 4 → end | `contractId` = UUID-0; data như ca 01 | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi |
| WB_UC1.27_03 | start → 1 → 2 → 3 → 5 → 6 → end | `contractId` = HĐ-2025-131 (đang `valid`); data = `{ contractNo: "HĐ-2025-131", effectiveFrom: "2026-10-20", effectiveTo: "2028-10-19" }` | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | Đúng như mong đợi |
| WB_UC1.27_05 | start → 1 → 2 → 3 → 5 → 7 → 8 → end | `contractId` = HĐ-2026-130; data = `{ contractNo: "HĐ-2026-130A", effectiveFrom: "2026-10-09", effectiveTo: "2028-10-19" }` (ngày hiệu lực mới = hôm nay) | Lỗi "Ngày hiệu lực phải sau ngày hiện tại" | Đúng như mong đợi |
| WB_UC1.27_06 | start → 1 → 2 → 3 → 5 → 7 → 9 → 10 → 11 → end | `contractId` = HĐ-2026-130; data như ca 01 nhưng `contractNo` = "HĐ-2026-101" (của CB2026101) | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi |

**Độ bao phủ C1 = 13/13 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.27_01, WB_UC1.27_02, WB_UC1.27_03, WB_UC1.27_05, WB_UC1.27_06}** (5 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca 01 đi nhánh Sai ở cả 4 điểm quyết định; mỗi ca 02, 03, 05, 06 lật đúng một điểm quyết định sang nhánh Đúng, các điểm đứng trước giữ nhánh Sai.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 3 | `!contract` | WB_UC1.27_02 | WB_UC1.27_01, 03, 05, 06 |
| 5 | `contract.status !== "not_effective" \|\| contract.effectiveFrom <= today` | WB_UC1.27_03 | WB_UC1.27_01, 05, 06 |
| 7 | `data.effectiveFrom <= today` | WB_UC1.27_05 | WB_UC1.27_01, 06 |
| 10 | `duplicate` | WB_UC1.27_06 | WB_UC1.27_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.27_01 | start → 1 → 2 → 3 → 5 → 7 → 9 → 10 → 12 → 13 → end | `contractId` = HĐ-2026-130 (`not_effective`, từ "2026-10-19"); số "HĐ-2026-130A", hiệu lực mới "2026-10-20" – "2028-10-19" | Trả về hợp đồng đã sửa, vẫn `not_effective` | Đúng như mong đợi |
| WB_UC1.27_02 | start → 1 → 2 → 3 → 4 → end | `contractId` = UUID-0 | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi |
| WB_UC1.27_03 | start → 1 → 2 → 3 → 5 → 6 → end | `contractId` = HĐ-2025-131 (đang `valid`) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | Đúng như mong đợi |
| WB_UC1.27_05 | start → 1 → 2 → 3 → 5 → 7 → 8 → end | `contractId` = HĐ-2026-130; `effectiveFrom` mới = "2026-10-09" (= hôm nay) | Lỗi "Ngày hiệu lực phải sau ngày hiện tại" | Đúng như mong đợi |
| WB_UC1.27_06 | start → 1 → 2 → 3 → 5 → 7 → 9 → 10 → 11 → end | `contractId` = HĐ-2026-130; `contractNo` = "HĐ-2026-101" (thuộc hợp đồng khác) | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

*Kết luận C2:* bộ ca **{WB_UC1.27_01, WB_UC1.27_02, WB_UC1.27_03, WB_UC1.27_05, WB_UC1.27_06}** (5 ca) đạt C2 = 100%.

*Độ phức tạp cyclomatic:* đồ thị mục b có N = 13 đỉnh (kể cả `start`, `end`) và E = 16 cạnh → V(G) = E − N + 2 = 16 − 13 + 2 = **5**; đối chiếu V(G) = P + 1 = 4 + 1 = 5 (P = 4 điểm quyết định: câu 3, 5, 7, 10). 5 đường cơ sở: B1 = start, 1–2, 3, 5, 7, 9, 10, 12–13, end (WB_UC1.27_01); B2 = start, 1–2, 3, 4, end (WB_UC1.27_02); B3 = start, 1–2, 3, 5, 6, end (WB_UC1.27_03); B4 = start, 1–2, 3, 5, 7, 8, end (WB_UC1.27_05); B5 = start, 1–2, 3, 5, 7, 9, 10, 11, end (WB_UC1.27_06). Mỗi đường B2–B5 lật đúng một điểm quyết định của B1 nên 5 đường độc lập tuyến tính; bộ ca C2 ở trên chính là bộ đường cơ sở.

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 5 tách thành **5a** `contract.status !== "not_effective"` và **5b** `contract.effectiveFrom <= today`; với `||`, 5a Đúng thì sang câu 6 luôn, không xét 5b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n12["1,2"]
    n12 --> n3{3}
    n3 -->|Đ| n4[4]
    n3 -->|S| n5a{"5a: status ≠ not_effective"}
    n5a -->|Đ| n6[6]
    n5a -->|S| n5b{"5b: effectiveFrom ≤ today"}
    n5b -->|Đ| n6
    n5b -->|S| n7{7}
    n7 -->|Đ| n8[8]
    n7 -->|S| n9[9]
    n9 --> n10{10}
    n10 -->|Đ| n11[11]
    n10 -->|S| n1213["12,13"]
    n4 --> E(((end)))
    n6 --> E
    n8 --> E
    n11 --> E
    n1213 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* ca 03 (hợp đồng đang `valid`) cho 5a = Đ nên 5b không được xét; muốn 5b = Đ thì hợp đồng phải vẫn `not_effective` (5a = S) nhưng ngày hiệu lực ≤ hôm nay → thêm ca 04. Các điều kiện đơn 3, 7, 10 đã được phủ Đ/S như ở C2.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 3 | `!contract` | WB_UC1.27_02 | WB_UC1.27_01, 03, 04, 05, 06 |
| 5a | `contract.status !== "not_effective"` | WB_UC1.27_03 | WB_UC1.27_01, 04, 05, 06 |
| 5b | `contract.effectiveFrom <= today` | WB_UC1.27_04 | WB_UC1.27_01, 05, 06 |
| 7 | `data.effectiveFrom <= today` | WB_UC1.27_05 | WB_UC1.27_01, 06 |
| 10 | `duplicate` | WB_UC1.27_06 | WB_UC1.27_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.27_01 | start → 1 → 2 → 3 → 5a → 5b → 7 → 9 → 10 → 12 → 13 → end | `contractId` = HĐ-2026-130 (`not_effective`, từ "2026-10-19"); số "HĐ-2026-130A", hiệu lực mới "2026-10-20" – "2028-10-19" | Trả về hợp đồng đã sửa | Đúng như mong đợi |
| WB_UC1.27_02 | start → 1 → 2 → 3 → 4 → end | `contractId` = UUID-0 | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi |
| WB_UC1.27_03 | start → 1 → 2 → 3 → 5a → 6 → end | `contractId` = HĐ-2025-131 (đang `valid`) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | Đúng như mong đợi |
| WB_UC1.27_04 | start → 1 → 2 → 3 → 5a → 5b → 6 → end | `contractId` = HĐ-2026-134 (vẫn `not_effective` nhưng hiệu lực từ "2026-10-09" = hôm nay); data = `{ contractNo: "HĐ-2026-134", effectiveFrom: "2026-10-09", effectiveTo: "2028-10-08" }` (giữ ngày hiện có) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | Đúng như mong đợi |
| WB_UC1.27_05 | start → 1 → 2 → 3 → 5a → 5b → 7 → 8 → end | `contractId` = HĐ-2026-130; `effectiveFrom` mới = "2026-10-09" | Lỗi "Ngày hiệu lực phải sau ngày hiện tại" | Đúng như mong đợi |
| WB_UC1.27_06 | start → 1 → 2 → 3 → 5a → 5b → 7 → 9 → 10 → 11 → end | `contractId` = HĐ-2026-130; `contractNo` = "HĐ-2026-101" | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (3, 5a, 5b, 7, 10 đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.27_01, WB_UC1.27_02, WB_UC1.27_03, WB_UC1.27_04, WB_UC1.27_05, WB_UC1.27_06}** (6 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `contractId`, `data`; đỉnh `if` ghi `Null`, biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 5, 7, 9, 12 (`throw`) và 14 (`return`); các đỉnh này nối về đỉnh `end` chung của đồ thị (`end` không def, không use nên không ghi vào Bảng 1). Hàm không có vòng lặp nên không có kiểm thử vòng lặp.

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `contractId`, `data` – def tham số |
| 2 | `const today = db.today()` (câu 1) |
| 3 | `const contract = await db.findContract(contractId)` (câu 2) |
| 4 | `if (!contract)` (câu 3) |
| 5 | `throw new Error("Không tìm thấy hợp đồng")` (câu 4) |
| 6 | `if (contract.status !== "not_effective" \|\| contract.effectiveFrom <= today)` (câu 5) |
| 7 | `throw new Error("Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.")` (câu 6) |
| 8 | `if (data.effectiveFrom <= today)` (câu 7) |
| 9 | `throw new Error("Ngày hiệu lực phải sau ngày hiện tại")` (câu 8) |
| 10 | `const duplicate = await db.findOtherContractByNo(data.contractNo, contractId)` (câu 9) |
| 11 | `if (duplicate)` (câu 10) |
| 12 | `throw new Error("Số hợp đồng đã tồn tại")` (câu 11) |
| 13 | `const updated = await db.updateContract(contractId, data)` (câu 12) |
| 14 | `return updated` (câu 13) |

```mermaid
flowchart TD
    n1["1: contractId, data"] --> n2["2: today = db.today()"]
    n2 --> n3["3: contract = findContract(contractId)"]
    n3 --> n4{"4: Null"}
    n4 -->|"!contract"| n5(["5: throw"])
    n4 -->|"~!contract"| n6{"6: Null"}
    n6 -->|"status ≠ not_effective OR effectiveFrom ≤ today"| n7(["7: throw"])
    n6 -->|"~(status ≠ not_effective OR effectiveFrom ≤ today)"| n8{"8: Null"}
    n8 -->|"data.effectiveFrom ≤ today"| n9(["9: throw"])
    n8 -->|"~(data.effectiveFrom ≤ today)"| n10["10: duplicate = findOtherContractByNo(data.contractNo, contractId)"]
    n10 --> n11{"11: Null"}
    n11 -->|"duplicate"| n12(["12: throw"])
    n11 -->|"~duplicate"| n13["13: updated = updateContract(contractId, data)"]
    n13 --> n14(["14: return updated"])
    n5 --> E(((end)))
    n7 --> E
    n9 --> E
    n12 --> E
    n14 --> E
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {contractId, data} | {} |
| 2 | {today} | {} |
| 3 | {contract} | {contractId} |
| 4 | {} | {} |
| 5 | {} | {} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {} | {} |
| 10 | {duplicate} | {data, contractId} |
| 11 | {} | {} |
| 12 | {} | {} |
| 13 | {updated} | {contractId, data} |
| 14 | {} | {updated} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `2→3`, `3→4`, `10→11`, `13→14` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (4, 5) | `!contract` | {contract} |
| (4, 6) | `~(!contract)` | {contract} |
| (6, 7) | `contract.status !== "not_effective" \|\| contract.effectiveFrom <= today` | {contract, today} |
| (6, 8) | `~(contract.status !== "not_effective" \|\| contract.effectiveFrom <= today)` | {contract, today} |
| (8, 9) | `data.effectiveFrom <= today` | {data, today} |
| (8, 10) | `~(data.effectiveFrom <= today)` | {data, today} |
| (11, 12) | `duplicate` | {duplicate} |
| (11, 13) | `~duplicate` | {duplicate} |

*Các biến:* hàm có **6 biến** – 2 tham số `contractId`, `data` và 4 biến cục bộ `today`, `contract`, `duplicate`, `updated`.

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | contractId | 1 | c-use đỉnh 3 | 1-2-3 |
| 2 | contractId | 1 | c-use đỉnh 10 | 1-2-3-4-6-8-10 |
| 3 | contractId | 1 | c-use đỉnh 13 | 1-2-3-4-6-8-10-11-13 |
| 4 | data | 1 | c-use đỉnh 10 | 1-2-3-4-6-8-10 |
| 5 | data | 1 | c-use đỉnh 13 | 1-2-3-4-6-8-10-11-13 |
| 6 | data | 1 | p-use cạnh (8, 9) | 1-2-3-4-6-8-9 |
| 7 | data | 1 | p-use cạnh (8, 10) | 1-2-3-4-6-8-10 |
| 8 | today | 2 | p-use cạnh (6, 7) | 2-3-4-6-7 |
| 9 | today | 2 | p-use cạnh (6, 8) | 2-3-4-6-8 |
| 10 | today | 2 | p-use cạnh (8, 9) | 2-3-4-6-8-9 |
| 11 | today | 2 | p-use cạnh (8, 10) | 2-3-4-6-8-10 |
| 12 | contract | 3 | p-use cạnh (4, 5) | 3-4-5 |
| 13 | contract | 3 | p-use cạnh (4, 6) | 3-4-6 |
| 14 | contract | 3 | p-use cạnh (6, 7) | 3-4-6-7 |
| 15 | contract | 3 | p-use cạnh (6, 8) | 3-4-6-8 |
| 16 | duplicate | 10 | p-use cạnh (11, 12) | 10-11-12 |
| 17 | duplicate | 10 | p-use cạnh (11, 13) | 10-11-13 |
| 18 | updated | 13 | c-use đỉnh 14 | 13-14 |

Không biến nào bị gán lại nên mọi đường trong bảng đều là def-clear; mọi biến đều được gán trước khi dùng. *Nhận xét:* trên đường 1-2-3-4-5 (không tìm thấy HĐ), `today` được gán ở đỉnh 2 nhưng hàm kết thúc trước khi dùng – thuộc loại "đã gán nhưng không được sử dụng" trên riêng đường này; không gây sai kết quả (chỉ thừa một lời gọi `db.today()`), có thể dời câu 1 xuống sau câu 3. `data.effectiveTo` không được dùng ở bất kỳ điều kiện nào – dấu hiệu hàm thiếu kiểm tra thời hạn và thứ tự ngày (khớp lỗi do UT_UC1.27_07 phát hiện).

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-4-6-8-10-11-13-14 (sửa thành công)
- **P2** = 1-2-3-4-5 (không tìm thấy HĐ)
- **P3** = 1-2-3-4-6-7 (HĐ không còn "chưa có hiệu lực")
- **P4** = 1-2-3-4-6-8-9 (Ngày hiệu lực mới ≤ hôm nay)
- **P5** = 1-2-3-4-6-8-10-11-12 (Số HĐ trùng HĐ khác)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `contractId` | {P1}: P1 chứa 1-2-3 | {P1}: P1 tới cả 3 c-use tại 3, 10, 13 | không áp dụng – không có p-use | {P1} |
| `data` | {P1}: P1 chứa 1-…-10 | {P1}: tới c-use tại 10, 13 | {P1, P4}: (8, 10) ở P1, (8, 9) ở P4 | {P1, P4} |
| `today` | {P1} (2-3-4-6-8) | không áp dụng – không có c-use | {P1, P3, P4}: (6, 8), (8, 10) ở P1; (6, 7) ở P3; (8, 9) ở P4 | {P1, P3, P4} |
| `contract` | {P1} (3-4-6) | không áp dụng – không có c-use | {P1, P2, P3}: (4, 6), (6, 8) ở P1; (4, 5) ở P2; (6, 7) ở P3 | {P1, P2, P3} |
| `duplicate` | {P1} (10-11-13) | không áp dụng – không có c-use | {P1, P5}: (11, 13) ở P1, (11, 12) ở P5 | {P1, P5} |
| `updated` | {P1} (13-14) | {P1} | không áp dụng – không có p-use | {P1} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường* (`today` = "2026-10-09"):

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `~(!contract)` ∧ `~(status ≠ not_effective ∨ effectiveFrom ≤ today)` ∧ `~(data.effectiveFrom ≤ today)` ∧ `~duplicate` | HĐ-2026-130 (`not_effective`, từ "2026-10-19"); `effectiveFrom` mới "2026-10-20"; số "HĐ-2026-130A" chưa có |
| P2 | `!contract` | `contractId` = UUID-0 |
| P3 | `~(!contract)` ∧ `(status ≠ not_effective ∨ effectiveFrom ≤ today)` | HĐ-2025-131 (`valid`) |
| P4 | `~(!contract)` ∧ `~(…)` ∧ `data.effectiveFrom ≤ today` | HĐ-2026-130; `effectiveFrom` mới "2026-10-09" |
| P5 | `~(!contract)` ∧ `~(…)` ∧ `~(data.effectiveFrom ≤ today)` ∧ `duplicate` | HĐ-2026-130; số "HĐ-2026-101" của HĐ khác |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Phủ cho |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.27_01 | P1 | `contractId` = HĐ-2026-130; `{ contractNo: "HĐ-2026-130A", effectiveFrom: "2026-10-20", effectiveTo: "2028-10-19" }` | Trả về HĐ đã sửa, vẫn `not_effective` | Đúng như mong đợi | All-defs của cả 6 biến; All-c-uses của `contractId`, `data`, `updated`; p-use (4, 6), (6, 8), (8, 10), (11, 13) |
| DF_UC1.27_02 | P2 | `contractId` = UUID-0 | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi | All-p-uses của `contract` (cạnh (4, 5)) |
| DF_UC1.27_03 | P3 | `contractId` = HĐ-2025-131 (`valid`) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." | Đúng như mong đợi | All-p-uses của `contract`, `today` (cạnh (6, 7)) |
| DF_UC1.27_04 | P4 | `contractId` = HĐ-2026-130; `effectiveFrom` mới = "2026-10-09" | Lỗi "Ngày hiệu lực phải sau ngày hiện tại" | Đúng như mong đợi | All-p-uses của `data`, `today` (cạnh (8, 9)) |
| DF_UC1.27_05 | P5 | `contractId` = HĐ-2026-130; `contractNo` = "HĐ-2026-101" | Lỗi "Số hợp đồng đã tồn tại" | Đúng như mong đợi | All-p-uses của `duplicate` (cạnh (11, 12)) |

*Kết luận dòng dữ liệu:* bộ 5 ca **{DF_UC1.27_01 … DF_UC1.27_05}** (trùng WB_UC1.27_01, 02, 03, 05, 06) đạt **All-du-paths** cho cả 6 biến `contractId`, `data`, `today`, `contract`, `duplicate`, `updated`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

#### 8.4. Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `updateContract(contractId, data)`; mã kiểm thử nằm trong khối `describe("updateContract …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function updateContract(contractId, data) {
  const today = db.today();                                            // 1
  const contract = await db.findContract(contractId);                  // 2
  if (!contract)                                                       // 3
    throw new Error("Không tìm thấy hợp đồng");                        // 4
  if (contract.status !== "not_effective" || contract.effectiveFrom <= today) // 5
    throw new Error("Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.");  // 6
  if (data.effectiveFrom <= today)                                     // 7
    throw new Error("Ngày hiệu lực phải sau ngày hiện tại");           // 8
  const duplicate = await db.findOtherContractByNo(data.contractNo, contractId); // 9
  if (duplicate)                                                       // 10
    throw new Error("Số hợp đồng đã tồn tại");                         // 11
  const updated = await db.updateContract(contractId, data);           // 12
  return updated;                                                      // 13
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `contractId`, `data` (`contractNo`, `effectiveFrom`, `effectiveTo`) và **giá trị do CSDL trả về** ở câu 1 (`db.today()` – ngày hôm nay), câu 2 (`db.findContract`), câu 9 (`db.findOtherContractByNo`). Các lời gọi này được thay bằng **stub**; đặc biệt `db.today()` được cố định là `2026-10-09` để các phép so sánh ngày ở câu 5, 7 cho kết quả lặp lại được. *Đầu ra của đơn vị* là giá trị `return` ở câu 13 hoặc lỗi `throw` ở câu 4, 6, 8, 11; tác dụng phụ cần kiểm tra là câu 12 `db.updateContract` có được gọi hay không.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 3 `if (!contract)` | Đ | `contractId` = `UUID-0` → stub `findContract` → `undefined` | Câu 4: lỗi "Không tìm thấy hợp đồng"; `updateContract` không được gọi | UT_02 |
| | S | Stub `findContract` → hợp đồng có trong `HD` | (đi tiếp câu 5) | UT_01, 03–06 |
| Câu 5 `contract.status !== "not_effective"` (5a) | Đ | Stub `findContract` → `HĐ-2025-131` (`valid`) | Câu 6: lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."; `updateContract` không được gọi | UT_03 |
| Câu 5 `contract.effectiveFrom <= today` (5b) | Đ | Stub `findContract` → `HĐ-2026-134` (`not_effective`, `effectiveFrom` = `2026-10-09`); `today` → `2026-10-09` | Như câu 6 ở trên | UT_04 |
| | S | Stub `findContract` → `HĐ-2026-130` (`not_effective`, `effectiveFrom` = `2026-10-19` > hôm nay) | (đi tiếp câu 7) | UT_01, 05, 06 |
| Câu 7 `data.effectiveFrom <= today` | Đ | `data.effectiveFrom` = `2026-10-09` (= `today`) | Câu 8: lỗi "Ngày hiệu lực phải sau ngày hiện tại"; `updateContract` không được gọi | UT_05 |
| | S | `data.effectiveFrom` = `2026-10-20` | (đi tiếp câu 9) | UT_01, 06 |
| Câu 10 `if (duplicate)` | Đ | `data.contractNo` = `HĐ-2026-101` → stub `findOtherContractByNo` → hợp đồng khác | Câu 11: lỗi "Số hợp đồng đã tồn tại"; `updateContract` không được gọi | UT_06 |
| | S | `data.contractNo` = `HĐ-2026-130A` → stub → `null` | Câu 12, 13: `updateContract` được gọi với `("HĐ-2026-130", data)`; trả về hợp đồng đã sửa | UT_01 |
| Đặc tả RB5 (hàm không có bước kiểm tra thời gian) | Ngày hết hạn trước Ngày hiệu lực | `effectiveFrom` = `2026-10-20`, `effectiveTo` = `2025-10-20` | Theo đặc tả: lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" | UT_07 |

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.27 (cột *Dữ liệu kiểm thử*, trên nền *dữ liệu chuẩn* `SUA_HD_130` – các giá trị sửa của `HĐ-2026-130`); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.27_01–06). HĐ được sửa → `contractId` + hợp đồng `findContract` trả về (trạng thái "Còn hiệu lực" → `status: "valid"`, "Chưa có hiệu lực" → `"not_effective"`); "Số HĐ của HĐ khác" → `findOtherContractByNo` trả hợp đồng. Ca TC_UC1.27_01 bị chặn ở giao diện (nút "Sửa hợp đồng" bị ẩn) nên `data` của UT_UC1.27_03 giữ nguyên số cũ; ca đơn vị kiểm tra rằng hàm vẫn từ chối nếu được gọi trực tiếp. Nhánh "không tìm thấy hợp đồng" không xảy ra được từ giao diện (luôn mở HĐ có thật) nên dữ liệu của UT_UC1.27_02 **bổ sung từ hộp trắng**. Các ràng buộc do biểu mẫu kiểm tra (TC_UC1.27_04–14) không nằm trong hàm `updateContract` nên không có ca đơn vị tương ứng. UT_UC1.27_04 giữ đúng ngày hiện có `2026-10-09` – `2028-10-08` như TC_UC1.27_15 (ca này chỉ sửa Nội dung). UT_UC1.27_07 lấy dữ liệu TC_UC1.27_17 (Ngày hết hạn `20/10/2025` trước Ngày hiệu lực) để kiểm tra RB5. Các ca TC_UC1.27_18–20 (thời hạn `min-`, `max+`, trùng HĐ trước) **không có UT riêng** vì cùng một nguyên nhân – hàm không có bước kiểm tra thời gian nào ngoài câu 7 (so với hôm nay) – nên một ca đại diện đủ để ghi nhận BUG_UC1.27_01; riêng TC_UC1.27_20 cần dữ liệu HĐ trước mà hàm hiện không truy vấn (không có lời gọi `db` nào để stub). Sau khi sửa lỗi cần bổ sung ca đơn vị cho ba giá trị này.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.27_01 | WB_UC1.27_01 (P1) | TC_UC1.27_22 | `contractId` = `HĐ-2026-130`; `data` = `SUA_HD_130` (`HĐ-2026-130A`, `2026-10-20` – `2028-10-19`) | `today` → `2026-10-09`; `findContract` → `HĐ-2026-130` (`not_effective`, từ `2026-10-19`); `findOtherContractByNo` → `null`; `updateContract` → hợp đồng cũ ghép `data` | Trả về hợp đồng có các trường của `data`, `status` vẫn `not_effective`; `updateContract` được gọi với `("HĐ-2026-130", SUA_HD_130)` | Đạt |
| UT_UC1.27_02 | WB_UC1.27_02 (P2) | – (bổ sung từ hộp trắng) | `contractId` = `UUID-0`; `data` = `SUA_HD_130` | `findContract` → `undefined` | Lỗi "Không tìm thấy hợp đồng"; `updateContract` không được gọi | Đạt |
| UT_UC1.27_03 | WB_UC1.27_03 (P3, 5a Đ) | TC_UC1.27_01 | `contractId` = `HĐ-2025-131`; `SUA_HD_130` với `contractNo` = `HĐ-2025-131` | `findContract` → `HĐ-2025-131` (`valid`) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."; `updateContract` không được gọi | Đạt |
| UT_UC1.27_04 | WB_UC1.27_04 (P3, 5b Đ) | TC_UC1.27_15 | `contractId` = `HĐ-2026-134`; `{ contractNo: "HĐ-2026-134", effectiveFrom: "2026-10-09", effectiveTo: "2028-10-08" }` (giữ ngày hiện có) | `today` → `2026-10-09`; `findContract` → `HĐ-2026-134` (`not_effective`, từ `2026-10-09`) | Lỗi "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."; `updateContract` không được gọi | Đạt |
| UT_UC1.27_05 | WB_UC1.27_05 (P4) | TC_UC1.27_16 | `contractId` = `HĐ-2026-130`; `SUA_HD_130` với `effectiveFrom` = `HOM_NAY` (`2026-10-09`) | `today` → `2026-10-09`; `findContract` → `HĐ-2026-130` | Lỗi "Ngày hiệu lực phải sau ngày hiện tại"; `updateContract` không được gọi | Đạt |
| UT_UC1.27_06 | WB_UC1.27_06 (P5) | TC_UC1.27_21 | `contractId` = `HĐ-2026-130`; `SUA_HD_130` với `contractNo` = `SO_HD_DA_CO` (`HĐ-2026-101`) | `findContract` → `HĐ-2026-130`; `findOtherContractByNo("HĐ-2026-101")` → hợp đồng khác | Lỗi "Số hợp đồng đã tồn tại"; `updateContract` không được gọi | Đạt |
| UT_UC1.27_07 | – (đặc tả RB5) | TC_UC1.27_17 | `contractId` = `HĐ-2026-130`; `SUA_HD_130` với `effectiveTo` = `2025-10-20` | Như UT_UC1.27_01 | Lỗi "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"; `updateContract` không được gọi | **Không đạt** – `promise resolved "{ id: 'HĐ-2026-130', …(5) }" instead of rejecting` |

Sáu ca UT_UC1.27_01–06 đi đúng 6 đường của ca hộp trắng WB_UC1.27_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Ca UT_UC1.27_07 không có trong bộ ca hộp trắng: hàm không kiểm tra `effectiveTo` nên ca này kiểm tra phần yêu cầu (RB5) mà mã còn thiếu.

**d) Mã kiểm thử**

```ts
describe("updateContract – UC 1.27 Chỉnh sửa hợp đồng chưa có hiệu lực", () => {
  test("UT_UC1.27_01 Test_UpdateContract_HopDongChuaHieuLuc_SuaThanhCong", async () => {
    // Dữ liệu: TC_UC1.27_22
    givenContractData();

    const hd = await updateContract("HĐ-2026-130", SUA_HD_130);

    expect(hd).toMatchObject({ ...SUA_HD_130, status: "not_effective" });
    expect(db.updateContract).toHaveBeenCalledWith("HĐ-2026-130", SUA_HD_130);
  });

  test("UT_UC1.27_02 Test_UpdateContract_KhongTimThayHopDong_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.27_02): giao diện luôn mở hợp đồng có thật
    givenContractData();

    await expect(updateContract("UUID-0", SUA_HD_130)).rejects.toThrow("Không tìm thấy hợp đồng");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.27_03 Test_UpdateContract_HopDongDangHieuLuc_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.27_01 (HĐ "Còn hiệu lực"; data giữ nguyên số cũ vì biểu mẫu không mở)
    givenContractData();

    await expect(updateContract("HĐ-2025-131", { ...SUA_HD_130, contractNo: "HĐ-2025-131" }))
      .rejects.toThrow("Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.27_04 Test_UpdateContract_HopDongHieuLucTuHomNay_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.27_15 (chỉ sửa Nội dung, giữ ngày hiện có 2026-10-09 – 2028-10-08)
    givenContractData();

    await expect(updateContract("HĐ-2026-134", { contractNo: "HĐ-2026-134", effectiveFrom: "2026-10-09", effectiveTo: "2028-10-08" }))
      .rejects.toThrow("Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.27_05 Test_UpdateContract_NgayHieuLucMoiLaHomNay_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.27_16
    givenContractData();

    await expect(updateContract("HĐ-2026-130", { ...SUA_HD_130, effectiveFrom: HOM_NAY }))
      .rejects.toThrow("Ngày hiệu lực phải sau ngày hiện tại");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.27_06 Test_UpdateContract_SoHopDongTrungHopDongKhac_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.27_21
    givenContractData();

    await expect(updateContract("HĐ-2026-130", { ...SUA_HD_130, contractNo: SO_HD_DA_CO }))
      .rejects.toThrow("Số hợp đồng đã tồn tại");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  // Ca dưới thiết kế theo đặc tả UC 1.27 (không có trong bộ ca hộp trắng).
  test("UT_UC1.27_07 Test_UpdateContract_NgayHetHanTruocNgayHieuLuc_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.27_17
    givenContractData();

    await expect(updateContract("HĐ-2026-130", { ...SUA_HD_130, effectiveTo: "2025-10-20" }),
      "đặc tả RB5: Ngày hết hạn phải sau Ngày hiệu lực, thời hạn 12–36 tháng")
      .rejects.toThrow("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước");
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Dữ liệu lấy từ ca hộp đen*, *Đầu vào* và *Giá trị stub*: `givenContractData()` cố định `db.today()` = `HOM_NAY`, cho `findContract` tra trong `HD`, cho `findOtherContractByNo` chỉ báo trùng với `SO_HD_DA_CO`; tham số `contractId` chọn hợp đồng mẫu có trạng thái / ngày hiệu lực đúng như ca hộp đen, `data` là dữ liệu chuẩn `SUA_HD_130` ghi đè đúng trường mà ca hộp đen thay đổi.
- **Act** (thực hiện) ← tên đơn vị: gọi `updateContract(contractId, data)`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: hợp đồng trả về kiểm tra bằng `toMatchObject({ ...SUA_HD_130, status: "not_effective" })`; lỗi kiểm tra bằng `rejects.toThrow("<thông báo>")`; có / không ghi CSDL kiểm tra bằng `toHaveBeenCalledWith(...)` / `not.toHaveBeenCalled()` trên `db.updateContract`.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.27_01 | Dữ liệu TC_UC1.27_22: `HĐ-2026-130` `not_effective`, từ `2026-10-19` > hôm nay → câu 3, 5 Sai; `effectiveFrom` = `2026-10-20` → câu 7 Sai; số `HĐ-2026-130A` không trùng → câu 10 Sai | `updateContract("HĐ-2026-130", SUA_HD_130)` | `hd` khớp `{ ...SUA_HD_130, status: "not_effective" }`; `updateContract` được gọi với `("HĐ-2026-130", SUA_HD_130)` (câu 12 đã chạy) |
| UT_UC1.27_02 | Bổ sung từ hộp trắng: `UUID-0` không có trong `HD` → `findContract` trả `undefined` → câu 3 Đúng | `updateContract("UUID-0", SUA_HD_130)` | `rejects.toThrow` đúng thông báo câu 4; `updateContract` không được gọi |
| UT_UC1.27_03 | Dữ liệu TC_UC1.27_01: `HĐ-2025-131` `valid` → 5a Đúng | `updateContract("HĐ-2025-131", { … })` | `rejects.toThrow` đúng thông báo câu 6; `updateContract` không được gọi |
| UT_UC1.27_04 | Dữ liệu TC_UC1.27_15: `HĐ-2026-134` `not_effective` → 5a Sai; `effectiveFrom` = `2026-10-09` ≤ `HOM_NAY` → 5b Đúng | `updateContract("HĐ-2026-134", { … })` | Như UT_UC1.27_03 |
| UT_UC1.27_05 | Dữ liệu TC_UC1.27_16: `HĐ-2026-130` → câu 5 Sai; `effectiveFrom: HOM_NAY` → câu 7 Đúng | `updateContract("HĐ-2026-130", { ...SUA_HD_130, effectiveFrom: HOM_NAY })` | `rejects.toThrow` đúng thông báo câu 8; `updateContract` không được gọi |
| UT_UC1.27_06 | Dữ liệu TC_UC1.27_21: `contractNo: SO_HD_DA_CO` → `findOtherContractByNo` trả hợp đồng khác → câu 10 Đúng | `updateContract("HĐ-2026-130", { ...SUA_HD_130, contractNo: SO_HD_DA_CO })` | `rejects.toThrow` đúng thông báo câu 11; `updateContract` không được gọi |
| UT_UC1.27_07 | Dữ liệu TC_UC1.27_17: như UT_UC1.27_01 nhưng `effectiveTo: "2025-10-20"` (trước Ngày hiệu lực) | `updateContract("HĐ-2026-130", { ...SUA_HD_130, effectiveTo: "2025-10-20" })` | `rejects.toThrow` thông báo E3 (theo đặc tả RB5); hàm không kiểm tra `effectiveTo` nên dự kiến không đạt |

#### 8.5. Kiểm thử tự động

**Kiểm thử bằng Playwright:** 36 ca trong lần chạy ngày 27/11/2026 và lần chạy lại riêng `TC_UC1.27_21`: **25 đạt / 11 không đạt**. Ca RB5 `TC_UC1.27_37` được chạy riêng ngày 30/11/2026.

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.27_01 | Mở HĐ "Còn hiệu lực" | HĐ: `HĐ-2025-131` ("Còn hiệu lực") | Nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa; báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."; HĐ không đổi. | `TC_UC1.27_01` (mục b) |
| TC_UC1.27_02 | Mở HĐ "Chờ gia hạn" | HĐ: `HĐ-2024-030` ("Chờ gia hạn") | Như TC_UC1.27_01. | `TC_UC1.27_02` (mục b) |
| TC_UC1.27_03 | Mở HĐ "Hết hiệu lực" | HĐ: `HĐ-2022-011` ("Hết hiệu lực") | Như TC_UC1.27_01. | `TC_UC1.27_03` (mục b) |
| TC_UC1.27_04 | Số HĐ bị xóa trắng | Số HĐ: *(trống)* | Báo "Số hợp đồng không được để trống"; quay lại màn hình chỉnh sửa, giữ dữ liệu đã nhập; HĐ không đổi. | `TC_UC1.27_04` (mục b) |
| TC_UC1.27_05 | Số HĐ có chữ thường, khoảng trắng, ký tự đặc biệt | Số HĐ: `hđ 2026#130` | Báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /"; HĐ không đổi. | `TC_UC1.27_05` (mục b) |
| TC_UC1.27_06 | Ngày ký bị xóa trắng | Ngày ký: *(trống)* | Báo "Ngày ký không được để trống"; HĐ không đổi. | `TC_UC1.27_06` (mục b) |
| TC_UC1.27_07 | Ngày ký không có thật | Ngày ký: `31/09/2026` | Báo "Ngày ký không hợp lệ"; HĐ không đổi. | `TC_UC1.27_07` (mục b) |
| TC_UC1.27_08 | Ngày ký sau hôm nay (max+) | Ngày ký: `10/10/2026` | Báo "Ngày ký không được trong tương lai"; HĐ không đổi. | `TC_UC1.27_08` (mục b) |
| TC_UC1.27_09 | Ngày hiệu lực bị xóa trắng | Ngày hiệu lực: *(trống)* | Báo "Ngày hiệu lực không được để trống"; HĐ không đổi. | `TC_UC1.27_09` (mục b) |
| TC_UC1.27_10 | Ngày hiệu lực không có thật | Ngày hiệu lực: `31/11/2026` | Báo "Ngày hiệu lực không hợp lệ"; HĐ không đổi. | `TC_UC1.27_10` (mục b) |
| TC_UC1.27_11 | Ngày hết hạn bị xóa trắng | Ngày hết hạn: *(trống)* | Báo "Ngày hết hạn không được để trống"; HĐ không đổi. | `TC_UC1.27_11` (mục b) |
| TC_UC1.27_12 | Ngày hết hạn không có thật | Ngày hết hạn: `30/02/2028` | Báo "Ngày hết hạn không hợp lệ"; HĐ không đổi. | `TC_UC1.27_12` (mục b) |
| TC_UC1.27_13 | Đơn vị công tác bị xóa trắng | Đơn vị: *(chưa chọn)* | Báo "Vui lòng chọn đơn vị công tác"; HĐ không đổi. | `TC_UC1.27_13` (mục b) |
| TC_UC1.27_14 | Thay tệp không phải PDF | File: `HD_2026_130.docx` | Báo "Chỉ chấp nhận tệp PDF"; HĐ giữ tệp cũ. | `TC_UC1.27_14` (mục b) |
| TC_UC1.27_15 | HĐ đến Ngày hiệu lực trong lúc đang sửa (min-) | HĐ: `HĐ-2026-134` (Ngày hiệu lực hiện có `09/10/2026`); Nội dung: `Sửa đổi mô tả công việc` | Từ chối lưu, báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."; HĐ không đổi. | `TC_UC1.27_15` (mục b) |
| TC_UC1.27_16 | Ngày hiệu lực mới là hôm nay (RB4 min-) | Ngày hiệu lực: `09/10/2026` | Báo "Ngày hiệu lực phải sau ngày hiện tại"; HĐ không đổi. | `TC_UC1.27_16` (mục b) |
| TC_UC1.27_17 | Ngày hết hạn trước Ngày hiệu lực | Ngày hết hạn: `20/10/2025` | Báo "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"; HĐ không đổi. | `TC_UC1.27_17` (mục b) |
| TC_UC1.27_18 | Thời hạn thiếu 1 ngày so với 12 tháng (min-) | Ngày hết hạn: `18/10/2027` | Như TC_UC1.27_17. | `TC_UC1.27_18` (mục b) |
| TC_UC1.27_19 | Thời hạn thừa 1 ngày so với 36 tháng (max+) | Ngày hết hạn: `20/10/2029` | Như TC_UC1.27_17. | `TC_UC1.27_19` (mục b) |
| TC_UC1.27_20 | Ngày hiệu lực trùng ngày hết hạn HĐ trước (RB5 min-) | HĐ: `HĐ-2026-045`; Ngày hiệu lực: `31/10/2026` (giữ hết hạn `31/10/2028`) | Như TC_UC1.27_17; `HĐ-2026-045` và `HĐ-2024-030` không đổi. | `TC_UC1.27_20` (mục b) |
| TC_UC1.27_21 | Số HĐ trùng HĐ khác | Số HĐ: `HĐ-2026-101` | Báo "Số hợp đồng đã tồn tại"; HĐ không đổi. | `TC_UC1.27_21` (mục b) |
| TC_UC1.27_22 | Sửa thành công – giá trị danh nghĩa | Dữ liệu chuẩn | Báo "Cập nhật hợp đồng thành công"; HĐ hiện Số `HĐ-2026-130A`, hiệu lực `20/10/2026` – `19/10/2028`, nội dung mới, vẫn "Chưa có hiệu lực"; lịch sử thay đổi thêm 1 dòng. | `TC_UC1.27_22` (mục b) |
| TC_UC1.27_23 | HĐ có Ngày hiệu lực hiện có là ngày mai (X1 min) | HĐ: `HĐ-2026-132` (hiệu lực hiện có `10/10/2026`); Số HĐ `HĐ-2026-132A`; các trường khác như dữ liệu chuẩn | Như TC_UC1.27_22 (đối với `HĐ-2026-132`). | `TC_UC1.27_23` (mục b) |
| TC_UC1.27_24 | HĐ có Ngày hiệu lực hiện có sau hôm nay 2 ngày (X1 min+) | HĐ: `HĐ-2026-133` (hiệu lực hiện có `11/10/2026`); Số HĐ `HĐ-2026-133A`; các trường khác như dữ liệu chuẩn | Như TC_UC1.27_22 (đối với `HĐ-2026-133`). | `TC_UC1.27_24` (mục b) |
| TC_UC1.27_25 | Giữ nguyên Số HĐ cũ | Số HĐ: `HĐ-2026-130` (không đổi) | Như TC_UC1.27_22, Số HĐ vẫn `HĐ-2026-130` (không bị báo trùng với chính nó). | `TC_UC1.27_25` (mục b) |
| TC_UC1.27_26 | Ngày ký hôm qua (max-) | Ngày ký: `08/10/2026` | Như TC_UC1.27_22. | `TC_UC1.27_26` (mục b) |
| TC_UC1.27_27 | Ngày ký hôm nay (max) | Ngày ký: `09/10/2026` | Như TC_UC1.27_22. | `TC_UC1.27_27` (mục b) |
| TC_UC1.27_28 | Ngày hiệu lực mới là ngày mai (RB4 min) | Ngày hiệu lực: `10/10/2026`; Ngày hết hạn: `09/10/2028` | Như TC_UC1.27_22. | `TC_UC1.27_28` (mục b) |
| TC_UC1.27_29 | Ngày hiệu lực mới sau hôm nay 2 ngày (RB4 min+) | Ngày hiệu lực: `11/10/2026`; Ngày hết hạn: `10/10/2028` | Như TC_UC1.27_22. | `TC_UC1.27_29` (mục b) |
| TC_UC1.27_30 | Ngày hiệu lực ngay sau HĐ trước (RB5 min) | HĐ: `HĐ-2026-045`; Ngày hiệu lực: `01/11/2026` (biên min, bằng giá trị hiện có); Ngày hết hạn: `31/10/2028`; Nội dung: `Bổ sung điều khoản làm việc tại cơ sở 2` | Cập nhật thành công, nội dung mới được lưu, lịch sử thay đổi thêm 1 dòng; `HĐ-2026-045` vẫn "Chưa có hiệu lực"; `HĐ-2024-030` không đổi. | `TC_UC1.27_30` (mục b) |
| TC_UC1.27_31 | Ngày hiệu lực sau HĐ trước 2 ngày (RB5 min+) | HĐ: `HĐ-2026-045`; Ngày hiệu lực: `02/11/2026`; Ngày hết hạn: `01/11/2028`; Nội dung: `Bổ sung điều khoản làm việc tại cơ sở 2` | Như TC_UC1.27_30. | `TC_UC1.27_31` (mục b) |
| TC_UC1.27_32 | Thời hạn đúng 12 tháng (min) | Ngày hết hạn: `19/10/2027` | Như TC_UC1.27_22. | `TC_UC1.27_32` (mục b) |
| TC_UC1.27_33 | Thời hạn 12 tháng + 1 ngày (min+) | Ngày hết hạn: `20/10/2027` | Như TC_UC1.27_22. | `TC_UC1.27_33` (mục b) |
| TC_UC1.27_34 | Thời hạn 36 tháng − 1 ngày (max-) | Ngày hết hạn: `18/10/2029` | Như TC_UC1.27_22. | `TC_UC1.27_34` (mục b) |
| TC_UC1.27_35 | Thời hạn đúng 36 tháng (max) | Ngày hết hạn: `19/10/2029` | Như TC_UC1.27_22. | `TC_UC1.27_35` (mục b) |
| TC_UC1.27_36 | Xóa Nội dung, thay tệp PDF mới | Nội dung: *(trống)*; File: `HD_2026_130_ky_lai.pdf` | Như TC_UC1.27_22; HĐ không có nội dung, tệp đính kèm là `HD_2026_130_ky_lai.pdf`. | `TC_UC1.27_36` (mục b) |
| TC_UC1.27_37 | Dời ngày hiệu lực về sau ngày chấm dứt nhưng trước ngày hết hạn ban đầu | Theo bảng hộp đen: HĐ trước chấm dứt 07/10/2026, hết hạn ban đầu 31/10/2026; sửa ngày hiệu lực thành 12/10/2026. | Lưu ngày mới, giữ trạng thái Chưa có hiệu lực; thêm một dòng lịch sử; HĐ trước giữ nguyên. | `TC_UC1.27_37` (mục b) |

**b) Mã kịch bản kiểm thử**

Mã kịch bản của 36 ca ban đầu được trích bên dưới.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.27: CHỈNH SỬA HỢP ĐỒNG LAO ĐỘNG CHƯA CÓ HIỆU LỰC (Ngô Đức Nam Khánh)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.27_01 … TC_UC1.27_36.
// sd() dời các ngày hợp lệ cùng số ngày chênh giữa ngày chạy và ngày mốc 09/10/2026.
import fs from "node:fs";
import path from "node:path";
import type { Page } from "@playwright/test";
import {
  type Details,
  FILES_DIR,
  contractRow,
  contractRowUi,
  ensureContractTypes,
  fillDetails,
  openContracts,
  sdIso,
  setupStaff,
} from "./support/contracts";
import { sql } from "./support/db";
import { expect, expectMessage, expectMessageSoft, loginTccb, test } from "./support/fixtures";
import { auditCount } from "./support/test-data";

const API = process.env.API_URL ?? "http://localhost:3000";
const CONTENT_OLD = "Giảng dạy, nghiên cứu khoa học theo phân công của Khoa";
/** Dữ liệu chuẩn (giá trị sau khi sửa HĐ-2026-130); giữ tệp cũ. */
const STD: Details = {
  contractNo: "HĐ-2026-130A",
  signedOn: "01/10/2026",
  effectiveFrom: "20/10/2026",
  effectiveTo: "19/10/2028",
  content: "Bổ sung điều khoản làm việc tại cơ sở 2",
};

const MSG = {
  onlyNotEffective: "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.",
  noEmpty: "Số hợp đồng không được để trống",
  noChars: "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /",
  signedEmpty: "Ngày ký không được để trống",
  signedInvalid: "Ngày ký không hợp lệ",
  signedFuture: "Ngày ký không được trong tương lai",
  effEmpty: "Ngày hiệu lực không được để trống",
  effInvalid: "Ngày hiệu lực không hợp lệ",
  toEmpty: "Ngày hết hạn không được để trống",
  toInvalid: "Ngày hết hạn không hợp lệ",
  unit: "Vui lòng chọn đơn vị công tác",
  pdf: "Chỉ chấp nhận tệp PDF",
  effAfterToday: "Ngày hiệu lực phải sau ngày hiện tại",
  period: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước",
  exists: "Số hợp đồng đã tồn tại",
  success: "Cập nhật hợp đồng thành công",
};

/** Chủ sở hữu của từng HĐ có sẵn. */
const OWNER: Record<string, string> = {
  "HĐ-2026-130": "CB2026130",
  "HĐ-2025-131": "CB2026131",
  "HĐ-2024-030": "CB2026021",
  "HĐ-2026-045": "CB2026021",
  "HĐ-2022-011": "CB2026010",
  "HĐ-2026-132": "CB2026132",
  "HĐ-2026-133": "CB2026133",
  "HĐ-2026-134": "CB2026134",
};

async function resetData(page: Page) {
  await ensureContractTypes();
  const ne = "not_effective";
  const hd130 = await setupStaff("CB2026130", "Đoàn Minh Phát", ne, [
    { no: "HĐ-2026-130", signed: "01/10/2026", from: "19/10/2026", to: "18/10/2028", status: ne },
  ]);
  await setupStaff("CB2026131", "Lương Thị Quế", "valid", [{ no: "HĐ-2025-131", from: "01/10/2025", to: "30/09/2027", status: "valid" }]);
  await setupStaff("CB2026021", "Mai Văn Sơn", "renewal_wait", [
    { no: "HĐ-2024-030", from: "01/11/2024", to: "31/10/2026", status: "renewal_wait" },
    { no: "HĐ-2026-045", signed: "01/10/2026", from: "01/11/2026", to: "31/10/2028", status: ne },
  ]);
  await setupStaff("CB2026010", "Tạ Thị Uyên", "expired", [{ no: "HĐ-2022-011", from: "01/01/2023", to: "31/12/2024", status: "expired" }]);
  await setupStaff("CB2026132", "Châu Văn Vĩnh", ne, [{ no: "HĐ-2026-132", signed: "01/10/2026", from: "10/10/2026", to: "09/10/2028", status: ne }]);
  await setupStaff("CB2026133", "Kiều Thị Xuân", ne, [{ no: "HĐ-2026-133", signed: "01/10/2026", from: "11/10/2026", to: "10/10/2028", status: ne }]);
  await setupStaff("CB2026134", "Âu Văn Yên", ne, [{ no: "HĐ-2026-134", signed: "01/10/2026", from: "09/10/2026", to: "08/10/2028", status: ne }]);
  await setupStaff("CB2026101", "Trịnh Văn Bách", ne, [{ no: "HĐ-2026-101", signed: "01/10/2026", from: "10/10/2026", to: "09/10/2028", status: ne }]);
  // HĐ-2026-130: nội dung và tệp HD_2026_130.pdf (tải lên qua API của hệ thống)
  const res = await page.request.post(`${API}/api/files/upload`, {
    multipart: {
      file: { name: "HD_2026_130.pdf", mimeType: "application/pdf", buffer: fs.readFileSync(path.join(FILES_DIR, "HD_2026_130.pdf")) },
    },
  });
  expect(res.ok(), "tải tệp HD_2026_130.pdf lên").toBeTruthy();
  const fileId = (await res.json()).data.id;
  await sql("update employment_contracts set content_html = $2, contract_file_id = $3 where employee_id = $1", [hd130, CONTENT_OLD, fileId]);
}

const editDialog = (page: Page) => page.getByRole("dialog", { name: "Sửa hợp đồng" });
const editForm = (page: Page) => editDialog(page).locator("form");

/** Bước 1–2: mở tab Hợp đồng của nhân sự, nhấn "Sửa hợp đồng" trên dòng HĐ. */
async function openEdit(page: Page, no: string) {
  await openContracts(page, OWNER[no]!);
  await contractRowUi(page, no).locator("button:has(svg.lucide-pencil)").click();
}

/** Ảnh chụp các trường của HĐ để so sánh "HĐ không đổi". */
async function snapshot(no: string) {
  const r = await contractRow(no);
  return r && [r.contract_no, r.signed_on, r.effective_from, r.effective_to, r.unit, r.content_html, r.file_name, r.status];
}

test.describe("UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực", () => {
  test.beforeEach(async ({ page }) => {
    await loginTccb(page); // Phòng TCCB
    await resetData(page); // CSDL có sẵn (khôi phục trước mỗi ca)
  });

  for (const [id, title, no] of [
    ["TC_UC1.27_01", "Mở HĐ \"Còn hiệu lực\"", "HĐ-2025-131"],
    ["TC_UC1.27_02", "Mở HĐ \"Chờ gia hạn\"", "HĐ-2024-030"],
    ["TC_UC1.27_03", "Mở HĐ \"Hết hiệu lực\"", "HĐ-2022-011"],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      const before = await snapshot(no);
      await openContracts(page, OWNER[no]!);
      const editBtn = contractRowUi(page, no).locator("button:has(svg.lucide-pencil)");
      const shown = (await editBtn.count()) > 0 && (await editBtn.isVisible());
      const usable = shown && (await editBtn.isEnabled());
      expect.soft(usable, 'nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa').toBe(false);
      if (usable) await editBtn.click(); // như người dùng: nhấn nút vẫn bấm được
      else if (shown) await editBtn.locator("..").hover(); // nút bị vô hiệu hóa: rê chuột để xem thông báo
      await expectMessage(page, MSG.onlyNotEffective);
      await expect(editDialog(page), "không mở màn hình chỉnh sửa").toBeHidden();
      expect(await snapshot(no), "HĐ không đổi").toEqual(before);
    });
  }

  // ------------------------------------------------------------------ một trường sai
  type Bad = [string, string, Partial<Details> & { contract?: string }, string];
  const invalid: Bad[] = [
    ["TC_UC1.27_04", "Số HĐ bị xóa trắng", { contractNo: "" }, MSG.noEmpty],
    ["TC_UC1.27_05", "Số HĐ có chữ thường, khoảng trắng, ký tự đặc biệt", { contractNo: "hđ 2026#130" }, MSG.noChars],
    ["TC_UC1.27_06", "Ngày ký bị xóa trắng", { signedOn: "" }, MSG.signedEmpty],
    ["TC_UC1.27_07", "Ngày ký không có thật", { signedOn: "31/09/2026" }, MSG.signedInvalid],
    ["TC_UC1.27_08", "Ngày ký sau hôm nay (max+)", { signedOn: "10/10/2026" }, MSG.signedFuture],
    ["TC_UC1.27_09", "Ngày hiệu lực bị xóa trắng", { effectiveFrom: "" }, MSG.effEmpty],
    ["TC_UC1.27_10", "Ngày hiệu lực không có thật", { effectiveFrom: "31/11/2026" }, MSG.effInvalid],
    ["TC_UC1.27_11", "Ngày hết hạn bị xóa trắng", { effectiveTo: "" }, MSG.toEmpty],
    ["TC_UC1.27_12", "Ngày hết hạn không có thật", { effectiveTo: "30/02/2028" }, MSG.toInvalid],
    ["TC_UC1.27_14", "Thay tệp không phải PDF", { file: "HD_2026_130.docx" }, MSG.pdf],
    ["TC_UC1.27_15", "HĐ đến Ngày hiệu lực trong lúc đang sửa (min-)", { contract: "HĐ-2026-134", contractNo: undefined, signedOn: undefined, effectiveFrom: undefined, effectiveTo: undefined, content: "Sửa đổi mô tả công việc" }, MSG.onlyNotEffective],
    ["TC_UC1.27_16", "Ngày hiệu lực mới là hôm nay (RB4 min-)", { effectiveFrom: "09/10/2026" }, MSG.effAfterToday],
    ["TC_UC1.27_17", "Ngày hết hạn trước Ngày hiệu lực", { effectiveTo: "20/10/2025" }, MSG.period],
    ["TC_UC1.27_18", "Thời hạn thiếu 1 ngày so với 12 tháng (min-)", { effectiveTo: "18/10/2027" }, MSG.period],
    ["TC_UC1.27_19", "Thời hạn thừa 1 ngày so với 36 tháng (max+)", { effectiveTo: "20/10/2029" }, MSG.period],
    ["TC_UC1.27_20", "Ngày hiệu lực trùng ngày hết hạn HĐ trước (RB5 min-)", { contract: "HĐ-2026-045", contractNo: undefined, signedOn: undefined, effectiveFrom: "31/10/2026", effectiveTo: undefined, content: undefined }, MSG.period],
    ["TC_UC1.27_21", "Số HĐ trùng HĐ khác", { contractNo: "HĐ-2026-101" }, MSG.exists],
  ];
  for (const [id, title, change, message] of invalid) {
    test(`${id} – ${title}`, async ({ page }) => {
      const no = change.contract ?? "HĐ-2026-130";
      const before = await snapshot(no);
      const prev = await snapshot("HĐ-2024-030");
      await openEdit(page, no);
      await expect(editForm(page)).toBeVisible();
      await fillDetails(page, editForm(page), { ...STD, ...change });
      await editDialog(page).getByRole("button", { name: "Lưu", exact: true }).click();
      await expectMessage(page, message);
      if (id !== "TC_UC1.27_15") await expect(editForm(page), "quay lại màn hình chỉnh sửa, giữ dữ liệu").toBeVisible();
      expect(await snapshot(no), id === "TC_UC1.27_14" ? "HĐ giữ tệp cũ" : "HĐ không đổi").toEqual(before);
      if (no === "HĐ-2026-045") expect(await snapshot("HĐ-2024-030"), "HĐ-2024-030 không đổi").toEqual(prev);
    });
  }

  test("TC_UC1.27_13 – Đơn vị công tác bị xóa trắng", async ({ page }) => {
    const before = await snapshot("HĐ-2026-130");
    await openEdit(page, "HĐ-2026-130");
    await fillDetails(page, editForm(page), STD);
    // Bước "xóa trắng" Đơn vị công tác: danh sách phải có lựa chọn trống
    await editForm(page).getByRole("combobox", { name: /^Đơn vị công tác theo hợp đồng/ }).click();
    const options = await page.getByRole("option").allInnerTexts();
    const blank = page.getByRole("option", { name: /^(|—.*|Chọn đơn vị công tác)$/ });
    expect(await blank.count(), `không xóa trắng được Đơn vị công tác (các lựa chọn: ${options.join("; ")})`).toBeGreaterThan(0);
    await blank.first().click();
    await editDialog(page).getByRole("button", { name: "Lưu", exact: true }).click();
    await expectMessage(page, MSG.unit);
    expect(await snapshot("HĐ-2026-130")).toEqual(before);
  });

  // ------------------------------------------------------------------ sửa thành công
  type Ok = [string, string, Partial<Details> & { contract?: string }];
  const ok: Ok[] = [
    ["TC_UC1.27_22", "Sửa thành công – giá trị danh nghĩa", {}],
    ["TC_UC1.27_23", "HĐ có Ngày hiệu lực hiện có là ngày mai (X1 min)", { contract: "HĐ-2026-132", contractNo: "HĐ-2026-132A" }],
    ["TC_UC1.27_24", "HĐ có Ngày hiệu lực hiện có sau hôm nay 2 ngày (X1 min+)", { contract: "HĐ-2026-133", contractNo: "HĐ-2026-133A" }],
    ["TC_UC1.27_25", "Giữ nguyên Số HĐ cũ", { contractNo: "HĐ-2026-130" }],
    ["TC_UC1.27_26", "Ngày ký hôm qua (max-)", { signedOn: "08/10/2026" }],
    ["TC_UC1.27_27", "Ngày ký hôm nay (max)", { signedOn: "09/10/2026" }],
    ["TC_UC1.27_28", "Ngày hiệu lực mới là ngày mai (RB4 min)", { effectiveFrom: "10/10/2026", effectiveTo: "09/10/2028" }],
    ["TC_UC1.27_29", "Ngày hiệu lực mới sau hôm nay 2 ngày (RB4 min+)", { effectiveFrom: "11/10/2026", effectiveTo: "10/10/2028" }],
    ["TC_UC1.27_30", "Ngày hiệu lực ngay sau HĐ trước (RB5 min)", { contract: "HĐ-2026-045", contractNo: undefined, signedOn: undefined, effectiveFrom: "01/11/2026", effectiveTo: "31/10/2028" }],
    ["TC_UC1.27_31", "Ngày hiệu lực sau HĐ trước 2 ngày (RB5 min+)", { contract: "HĐ-2026-045", contractNo: undefined, signedOn: undefined, effectiveFrom: "02/11/2026", effectiveTo: "01/11/2028" }],
    ["TC_UC1.27_32", "Thời hạn đúng 12 tháng (min)", { effectiveTo: "19/10/2027" }],
    ["TC_UC1.27_33", "Thời hạn 12 tháng + 1 ngày (min+)", { effectiveTo: "20/10/2027" }],
    ["TC_UC1.27_34", "Thời hạn 36 tháng − 1 ngày (max-)", { effectiveTo: "18/10/2029" }],
    ["TC_UC1.27_35", "Thời hạn đúng 36 tháng (max)", { effectiveTo: "19/10/2029" }],
    ["TC_UC1.27_36", "Xóa Nội dung, thay tệp PDF mới", { content: "", file: "HD_2026_130_ky_lai.pdf" }],
  ];
  for (const [id, title, change] of ok) {
    test(`${id} – ${title}`, async ({ page }) => {
      const no = change.contract ?? "HĐ-2026-130";
      const d = { ...STD, ...change };
      const before = await contractRow(no);
      const prev = await snapshot("HĐ-2024-030");
      const history = await auditCount(before.id);
      await openEdit(page, no);
      await expect(editForm(page)).toBeVisible();
      await fillDetails(page, editForm(page), d);
      await editDialog(page).getByRole("button", { name: "Lưu", exact: true }).click();
      await expectMessage(page, MSG.success);
      await expect(editDialog(page)).toBeHidden();

      const newNo = d.contractNo ?? no;
      const row = await contractRow(newNo);
      expect(row, `HĐ hiện Số ${newNo}`).not.toBeNull();
      expect(row.id).toBe(before.id);
      if (d.signedOn) expect(row.signed_on).toBe(sdIso(d.signedOn));
      expect([row.effective_from, row.effective_to], "thời hạn mới").toEqual([sdIso(d.effectiveFrom!), sdIso(d.effectiveTo!)]);
      expect(row.content_html || "", "nội dung mới").toBe(d.content);
      expect(row.file_name, "tệp đính kèm").toBe(d.file ?? before.file_name);
      expect(row.status, 'vẫn "Chưa có hiệu lực"').toBe("not_effective");
      if (no === "HĐ-2026-045") expect(await snapshot("HĐ-2024-030"), "HĐ-2024-030 không đổi").toEqual(prev);
      expect.soft(await auditCount(before.id), "lịch sử thay đổi thêm 1 dòng").toBe(history + 1);
    });
  }
});
```

**Kịch bản bổ sung `TC_UC1.27_37`:** chuẩn bị hai HĐ, sửa ngày qua giao diện, rồi kiểm tra hai ngày, thông báo, trạng thái, lịch sử và HĐ trước. Nội dung không nhập được so theo giá trị nghiệp vụ (cả `null` và chuỗi rỗng đều là không có nội dung).

```ts
  test("TC_UC1.27_37 – Dời ngày hiệu lực về sau ngày chấm dứt nhưng trước ngày hết hạn ban đầu", async ({ page }) => {
    const no = "HĐ-2026-046";
    const priorNo = "HĐ-2024-031";
    const d = { effectiveFrom: "12/10/2026", effectiveTo: "11/10/2028" };
    await setupStaff(OWNER[no]!, "Nhân sự kiểm thử 12737", "not_effective", [
      { no: priorNo, from: "01/11/2024", to: "31/10/2026", status: "expired", terminated: "07/10/2026" },
      { no, signed: "01/10/2026", from: "01/11/2026", to: "31/10/2028", status: "not_effective" },
    ]);
    const prior = await contractRow(priorNo);
    const before = await contractRow(no);
    const history = await auditCount(before.id);
    expect([prior.terminated_on, prior.effective_to], "phân biệt hai mốc kết thúc").toEqual([sdIso("07/10/2026"), sdIso("31/10/2026")]);
    expect(prior.terminated_on < sdIso(d.effectiveFrom) && sdIso(d.effectiveFrom) < prior.effective_to).toBe(true);

    await openEdit(page, no);
    await fillDetails(page, editForm(page), d);
    await editDialog(page).getByRole("button", { name: "Lưu", exact: true }).click();
    await expectMessageSoft(page, MSG.success);
    await expect(editDialog(page)).toBeHidden();

    const after = await contractRow(no);
    expect(after, "HĐ vẫn tồn tại sau khi lưu").not.toBeNull();
    // Nội dung không nhập được biểu diễn bằng null trong fixture và chuỗi rỗng trên biểu mẫu.
    expect({ ...after, content_html: after.content_html ?? "" }, "ngày được cập nhật, các trường khác giữ nguyên giá trị nghiệp vụ").toEqual({
      ...before, content_html: before.content_html ?? "", effective_from: sdIso(d.effectiveFrom), effective_to: sdIso(d.effectiveTo),
    });
    expect(await auditCount(before.id), "lịch sử thay đổi thêm 1 dòng").toBe(history + 1);
    expect(await contractRow(priorNo), "HĐ đã chấm dứt giữ nguyên").toEqual(prior);
  });
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.27_01 | Không đạt | 5.9 | nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa (Expected: false; Received: true) |
| TC_UC1.27_02 | Không đạt | 6.0 | nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa (Expected: false; Received: true) |
| TC_UC1.27_03 | Không đạt | 6.0 | nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa (Expected: false; Received: true) |
| TC_UC1.27_04 | Đạt | 7.7 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.27_05 | Không đạt | 13.8 | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Cập nhật hợp đồng thành công" |
| TC_UC1.27_06 | Đạt | 7.3 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.27_07 | Không đạt | 14.3 | Không thấy thông báo "Ngày ký không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.27_08 | Đạt | 7.7 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.27_09 | Không đạt | 14.1 | Không thấy thông báo "Ngày hiệu lực không được để trống". Hệ thống hiển thị: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.27_10 | Không đạt | 15.6 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.27_11 | Không đạt | 14.9 | Không thấy thông báo "Ngày hết hạn không được để trống". Hệ thống hiển thị: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.27_12 | Không đạt | 15.4 | Không thấy thông báo "Ngày hết hạn không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.27_13 | Không đạt | 8.2 | không xóa trắng được Đơn vị công tác (các lựa chọn: Ban Giám hiệu; Hội đồng trường; Khoa Công nghệ thông tin; Bộ môn Công nghệ Phần mềm; Bộ môn Hệ thống Thông tin; Bộ môn Khoa học Máy tính; Bộ môn Mạng Máy tính; Khoa Công trình; Bộ môn Công trình Thủy nông; Bộ môn Vật liệu Xây dựng; Bộ môn Xây dựng Dân dụng; Khoa Cơ bản; Khoa Cơ khí; Khoa Kinh tế và Quản lý; Khoa Kỹ thuật Tài nguyên nước; Khoa Lý luận chính trị; Khoa Môi trường; Bộ môn Kỹ thuật môi trường; Bộ môn Quản lý môi trường; Khoa Ngoại ngữ; Khoa Điện - Điện tử; Bộ môn Kỹ thuật cơ khí; Bộ môn Ô tô; Phòng Công tác Sinh viên; Phòng Cơ sở Vật chất; Phòng Hợp tác Quốc tế; Phòng Khoa học Công nghệ; Phòng Kế hoạch - Tài chính; Phòng Thanh tra - Pháp chế; Phòng Tổ chức - Hành chính; Phòng Đào tạo Đại học; Trung tâm CNTT và Truyền thông; Trung tâm Thông tin - Thư viện; Trung tâm Đào tạo và HTQT; Trường Đại học Thủy Lợi; Khoa CNTT; Bộ môn Tin học ứng dụng; Khoa Kỹ thuật Tài nguyên nước; Khoa Kỹ thuật tài nguyên nước; Phòng Hành chính; Phòng Quản trị; Phòng Thiết bị; Phòng thí nghiệm Phần mềm; Phòng Đào tạo; Trung tâm Tin học) (Expected: > 0; Received:   0) |
| TC_UC1.27_14 | Không đạt | 15.4 | Không thấy thông báo "Chỉ chấp nhận tệp PDF". Hệ thống hiển thị: "Loại file không được hỗ trợ. Chỉ chấp nhận PDF, Excel, JPEG, PNG"; "Tải PDF thất bại"; "Cập nhật hợp đồng thành công" |
| TC_UC1.27_15 | Đạt | 6.1 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.27_16 | Đạt | 7.0 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.27_17 | Đạt | 6.6 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.27_18 | Đạt | 6.6 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.27_19 | Đạt | 6.7 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.27_20 | Đạt | 6.1 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.27_21 | Đạt | 9.9 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Lần chạy toàn bộ lỗi kết nối (ECONNRESET khi tải tệp lên) – chạy lại riêng ca này: đạt |
| TC_UC1.27_22 | Đạt | 7.6 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.27_23 | Đạt | 6.5 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.27_24 | Đạt | 6.4 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.27_25 | Đạt | 6.5 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.27_26 | Đạt | 6.5 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.27_27 | Đạt | 6.9 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.27_28 | Đạt | 7.0 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.27_29 | Đạt | 6.5 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.27_30 | Đạt | 6.1 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.27_31 | Đạt | 6.1 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.27_32 | Đạt | 6.6 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.27_33 | Đạt | 6.6 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.27_34 | Đạt | 6.4 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.27_35 | Đạt | 6.4 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.27_36 | Đạt | 7.0 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.27_37 (chạy riêng 30/11) | Đạt | 6.0 | Hiện thông báo cập nhật thành công; lưu đúng hai ngày mới, giữ trạng thái "Chưa có hiệu lực" và thêm một dòng lịch sử. HĐ trước giữ nguyên cả hai mốc kết thúc. |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✘  110 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_01 – Mở HĐ "Còn hiệu lực" (5.9s)
  ✘  111 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_02 – Mở HĐ "Chờ gia hạn" (6.0s)
  ✘  112 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_03 – Mở HĐ "Hết hiệu lực" (6.0s)
  ✓  113 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_04 – Số HĐ bị xóa trắng (7.7s)
  ✘  114 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_05 – Số HĐ có chữ thường, khoảng trắng, ký tự đặc biệt (13.8s)
  ✓  115 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_06 – Ngày ký bị xóa trắng (7.3s)
  ✘  116 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_07 – Ngày ký không có thật (14.3s)
  ✓  117 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_08 – Ngày ký sau hôm nay (max+) (7.7s)
  ✘  118 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_09 – Ngày hiệu lực bị xóa trắng (14.1s)
  ✘  119 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_10 – Ngày hiệu lực không có thật (15.6s)
  ✘  120 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_11 – Ngày hết hạn bị xóa trắng (14.9s)
  ✘  121 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_12 – Ngày hết hạn không có thật (15.4s)
  ✘  122 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_14 – Thay tệp không phải PDF (15.4s)
  ✓  123 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_15 – HĐ đến Ngày hiệu lực trong lúc đang sửa (min-) (6.1s)
  ✓  124 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_16 – Ngày hiệu lực mới là hôm nay (RB4 min-) (7.0s)
  ✓  125 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_17 – Ngày hết hạn trước Ngày hiệu lực (6.6s)
  ✓  126 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_18 – Thời hạn thiếu 1 ngày so với 12 tháng (min-) (6.6s)
  ✓  127 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_19 – Thời hạn thừa 1 ngày so với 36 tháng (max+) (6.7s)
  ✓  128 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_20 – Ngày hiệu lực trùng ngày hết hạn HĐ trước (RB5 min-) (6.1s)
  ✓  129 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_21 – Số HĐ trùng HĐ khác (3.1s)  [chạy lại riêng – lần đầu lỗi kết nối ECONNRESET]
  ✘  130 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_13 – Đơn vị công tác bị xóa trắng (8.2s)
  ✓  131 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_22 – Sửa thành công – giá trị danh nghĩa (7.6s)
  ✓  132 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_23 – HĐ có Ngày hiệu lực hiện có là ngày mai (X1 min) (6.5s)
  ✓  133 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_24 – HĐ có Ngày hiệu lực hiện có sau hôm nay 2 ngày (X1 min+) (6.4s)
  ✓  134 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_25 – Giữ nguyên Số HĐ cũ (6.5s)
  ✓  135 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_26 – Ngày ký hôm qua (max-) (6.5s)
  ✓  136 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_27 – Ngày ký hôm nay (max) (6.9s)
  ✓  137 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_28 – Ngày hiệu lực mới là ngày mai (RB4 min) (7.0s)
  ✓  138 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_29 – Ngày hiệu lực mới sau hôm nay 2 ngày (RB4 min+) (6.5s)
  ✓  139 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_30 – Ngày hiệu lực ngay sau HĐ trước (RB5 min) (6.1s)
  ✓  140 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_31 – Ngày hiệu lực sau HĐ trước 2 ngày (RB5 min+) (6.1s)
  ✓  141 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_32 – Thời hạn đúng 12 tháng (min) (6.6s)
  ✓  142 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_33 – Thời hạn 12 tháng + 1 ngày (min+) (6.6s)
  ✓  143 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_34 – Thời hạn 36 tháng − 1 ngày (max-) (6.4s)
  ✓  144 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_35 – Thời hạn đúng 36 tháng (max) (6.4s)
  ✓  145 UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_36 – Xóa Nội dung, thay tệp PDF mới (7.0s)
```

**Nhận xét – lỗi phát hiện**

- **TC_UC1.27_01 – 03:** với HĐ "Còn hiệu lực", "Chờ gia hạn", "Hết hiệu lực", nút "Sửa hợp đồng" (biểu tượng bút) vẫn hiện và bấm được – đặc tả yêu cầu nút bị ẩn / vô hiệu hóa; khi bấm hệ thống báo đúng "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." và HĐ không đổi.
- **Không kiểm tra loại ký tự Số HĐ** (TC_UC1.27_05: hợp đồng bị sửa thành `hđ 2026#130`).
- **Ngày bị xóa trắng** (TC_UC1.27_09, 11) cho thông báo chung "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"; ngày không có thật bị trình duyệt chặn (TC_UC1.27_07, 10, 12).
- **TC_UC1.27_13:** ô Đơn vị công tác không có lựa chọn trống – không xóa trắng được.
- **TC_UC1.27_14:** tệp `.docx` bị từ chối khi tải lên nhưng các thay đổi khác vẫn được lưu ("HĐ giữ tệp cũ" đúng, nhưng HĐ đã bị sửa).
- **TC_UC1.27_21:** trong lần chạy toàn bộ, yêu cầu tải tệp lên bị ngắt kết nối (`ECONNRESET`, lỗi môi trường – máy chủ không khởi động lại, không ghi lỗi); chạy lại riêng ca này thì đạt. Kết quả ghi trong bảng là lần chạy lại.
- Các ca thành công (TC_UC1.27_22 – 36), kể cả kiểm tra lại "chưa có hiệu lực" khi lưu (TC_15), "Ngày hiệu lực phải sau ngày hiện tại" (TC_16), RB5 với HĐ trước (TC_20, 30, 31), đều đạt.

### 9. Chấm dứt hợp đồng lao động trước hạn (UC 1.28)

#### 9.1. Đặc tả chức năng

**a) Mục đích và phạm vi**

- *Mục đích:* kết thúc sớm một hợp đồng lao động (HĐ) đang còn hiệu lực (nhân sự xin nghỉ, hai bên thỏa thuận…), lưu ngày và lý do chấm dứt làm căn cứ cho việc ký HĐ mới (Ngày chấm dứt trở thành "Ngày kết thúc HĐ cũ" ở UC 1.25) và cho việc đánh dấu thôi việc (UC 1.33).
- *Người dùng:* Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần chấm dứt **một** HĐ "Còn hiệu lực"; HĐ không bị xóa mà chuyển sang "Hết hiệu lực". Các HĐ khác của nhân sự giữ nguyên. Nhân sự kiêm nhiệm có thể có đồng thời hai HĐ đang áp dụng ở hai đơn vị công tác *(giả định, suy từ bước 10 của Use Case "nếu đây là hợp đồng còn hiệu lực duy nhất")*. HĐ "Chờ gia hạn" (còn ≤ 30 ngày) không chấm dứt trước hạn được, như đặc tả gốc.
- *Cách dùng:* mở chi tiết HĐ (UC 4.26) → nhấn "Chấm dứt trước hạn" → nhập Ngày chấm dứt, Lý do → nhấn "Xác nhận" trên biểu mẫu → chọn "Xác nhận" hoặc "Hủy" ở hộp thoại.

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Hợp đồng cần chấm dứt | Chọn trên màn hình chi tiết HĐ (UC 4.26) | Có | HĐ đã có trong CSDL, trạng thái "Còn hiệu lực" | – | – | "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" (A2), không mở biểu mẫu |
| X2 | Ngày chấm dứt trước hạn | Ngày `dd/mm/yyyy` | Có | Ngày có thật trên lịch, đúng định dạng | `Ngày hiệu lực HĐ ≤ Ngày chấm dứt < Ngày hết hạn HĐ` (chấm dứt đúng Ngày hết hạn không còn là "trước hạn") | Không ràng buộc với ngày hiện tại | Trống: "Ngày chấm dứt trước hạn không được để trống" *(giả định)*; không có thật: "Ngày chấm dứt trước hạn không hợp lệ" *(giả định)*; ngoài khoảng: "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" |
| X3 | Lý do chấm dứt | Chuỗi ký tự | Có | Có ít nhất một ký tự khác khoảng trắng (không tính khoảng trắng hai đầu) | – (đặc tả không giới hạn độ dài) | – | "Lý do chấm dứt không được để trống" |
| X4 | Xác nhận thao tác | Hộp thoại "Xác nhận" / "Hủy" | Có | Xác nhận hoặc Hủy | – | – | – (Hủy: đóng hộp thoại, A1) |
| X5 | HĐ đang áp dụng khác của nhân sự | Dữ liệu trong CSDL (người dùng không nhập) | – | Có / không có HĐ "Còn hiệu lực" hoặc "Chờ gia hạn" khác | – | Quyết định thông báo ở bước 10 | – |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 → biểu mẫu | Khi nhấn "Chấm dứt trước hạn" (bước 3): HĐ không "Còn hiệu lực" thì không mở biểu mẫu, báo A2, use case kết thúc. |
| RB2 | X2, X3 → hộp thoại | Khi nhấn "Xác nhận" trên biểu mẫu, kiểm tra lần lượt X2 (trống, ngày có thật) rồi X3 (trống / chỉ khoảng trắng), báo lỗi ở **trường sai đầu tiên** *(giả định)*; chỉ khi cả hai hợp lệ mới hiện hộp thoại xác nhận. |
| RB3 | X4 | Chọn "Hủy" ở hộp thoại: đóng hộp thoại, không cập nhật (A1). |
| RB4 | X1, X2, X3 ↔ CSDL | Chọn "Xác nhận": hệ thống kiểm tra lại Lý do và trạng thái HĐ, rồi kiểm tra X2 nằm trong `[Ngày hiệu lực, Ngày hết hạn)` của HĐ *(giả định: kiểm tra khoảng ngày thực hiện sau khi xác nhận)*; sai thì báo lỗi, không cập nhật. |
| RB5 | Cập nhật | HĐ chuyển "Hết hiệu lực", lưu Ngày chấm dứt và Lý do; trạng thái hợp đồng của nhân sự cập nhật theo dữ liệu mới. Ngày chấm dứt thay Ngày hết hạn làm "Ngày kết thúc HĐ cũ" ở UC 1.25. |
| RB6 | X5 → thông báo bước 10 | Sau khi cập nhật, nếu nhân sự không còn HĐ đang áp dụng ("Còn hiệu lực" hoặc "Chờ gia hạn") thì hiện thông báo xem xét UC 1.33 "Đánh dấu thôi việc nhân sự". |

*Đối chiếu với mã rút gọn của báo cáo* (`terminateContract` ở mục Kiểm thử hộp trắng của UC này): hàm mô phỏng xử lý sau xác nhận, gồm kiểm tra Lý do (câu 1), HĐ tồn tại (câu 4), trạng thái (câu 6), khoảng ngày (câu 8), cập nhật (câu 10) và trả `noValidContractLeft` (câu 11, 12). RB1–RB3 không thuộc hàm này. BUG_UC1.28_01 ghi nhận mã rút gọn không từ chối lý do chỉ gồm khoảng trắng; không phải kết luận về backend HRMS.

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| HĐ "Còn hiệu lực", X2, X3 hợp lệ, xác nhận, không còn HĐ đang áp dụng khác | "Chấm dứt hợp đồng trước hạn thành công" *(giả định)*; HĐ hiện "Hết hiệu lực"; thông báo xem xét UC 1.33 | HĐ: "Hết hiệu lực", lưu Ngày chấm dứt, Lý do; trạng thái hợp đồng của nhân sự cập nhật ("Chưa hợp đồng") |
| Như trên nhưng nhân sự còn HĐ đang áp dụng khác | Như trên, **không** có thông báo UC 1.33 | Như trên; HĐ còn lại giữ nguyên |
| HĐ không ở "Còn hiệu lực" | "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" (A2) | Không thay đổi |
| X2 trống / không có thật, X3 trống / chỉ khoảng trắng | Thông báo của trường sai đầu tiên (bảng b); không hiện hộp thoại | Không thay đổi |
| Chọn "Hủy" ở hộp thoại | Đóng hộp thoại (A1) | Không thay đổi |
| X2 ngoài `[Ngày hiệu lực, Ngày hết hạn)` | "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Không thay đổi |

#### 9.2. Kiểm thử hộp đen

*Cách làm:* xét lần lượt từng biến X1–X5 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (trạng thái HĐ, ngày có thật hay không, có / không có ký tự…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc khoảng ngày; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**. Ngày thực hiện kiểm thử (hôm nay) là `09/10/2026`. *Quy ước `nom`:* khoảng đóng hai phía thì `nom` = (min + max) / 2; ràng buộc chỉ có một cận thì không tính được (min + max) / 2 nên `nom` lấy **giá trị đại diện của vùng hợp lệ** trong bảng phân vùng; `nom` trùng một giá trị biên thì ghi rõ và không tính thêm. Mỗi *Kết luận biến* chốt: số vùng (hợp lệ / không hợp lệ), số giá trị biên, số luật → số giá trị kiểm thử.

**a) Xét biến X1 – Hợp đồng cần chấm dứt**

*Ràng buộc:* HĐ "Còn hiệu lực".

*Phân vùng tương đương* (theo trạng thái HĐ):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | HĐ "Còn hiệu lực" | Có | `HĐ-2025-120` | Mở biểu mẫu chấm dứt |
| X1-N1 | HĐ "Chưa có hiệu lực" | Không | `HĐ-2026-123` | A2 |
| X1-N2 | HĐ "Chờ gia hạn" | Không | `HĐ-2024-030` | A2 |
| X1-N3 | HĐ "Hết hiệu lực" | Không | `HĐ-2022-011` | A2 |

*Giá trị biên:* không có – trạng thái HĐ là tập không có thứ tự.

*Kết luận biến X1:* 4 vùng (1 hợp lệ, 3 không hợp lệ); không có giá trị biên; mỗi vùng 1 giá trị → **4 giá trị kiểm thử**.

**b) Xét biến X2 – Ngày chấm dứt trước hạn**

*Ràng buộc:* bắt buộc; ngày có thật; `Ngày hiệu lực HĐ ≤ Ngày chấm dứt < Ngày hết hạn HĐ`.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X2-V1 | Ngày có thật, đúng định dạng `dd/mm/yyyy` | Có | `30/09/2026` |
| X2-N1 | Để trống | Không | *(trống)* |
| X2-N2 | Sai định dạng hoặc ngày không có thật | Không | `31/09/2026` |

*Giá trị biên* (chỉ có nghĩa với X2-V1). Với `HĐ-2025-120` hiệu lực `01/10/2025`, hết hạn `30/09/2027`: khoảng **nửa mở** – phía dưới dấu `≤` nên `min` = Ngày hiệu lực = 01/10/2025; phía trên dấu `<` nên `max` = Ngày hết hạn − 1 ngày = 29/09/2027; bước 1 ngày. Từ 01/10/2025 đến 29/09/2027 có 728 ngày nên `nom` = 01/10/2025 + 364 ngày = 30/09/2026.

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `30/09/2025` | `01/10/2025` | `02/10/2025` | `30/09/2026` | `28/09/2027` | `29/09/2027` | `30/09/2027` (= Ngày hết hạn) |

*Bảng quyết định của biến X2:*

- **C1:** Có nhập. **C2:** Đúng định dạng, ngày có thật. **C3:** `≥ Ngày hiệu lực`. **C4:** `< Ngày hết hạn`.
- **A1:** "Ngày chấm dứt trước hạn không được để trống". **A2:** "Ngày chấm dứt trước hạn không hợp lệ". **A3:** "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn". **A4:** Ngày chấm dứt hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X2-N1 | X2-N2 | min- = `30/09/2025` | max+ = `30/09/2027` | min, min+, nom, max-, max |
| Số giá trị | 1 | 1 | 1 | 1 | 5 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X2:* 3 vùng (1 hợp lệ, 2 không hợp lệ); 7 giá trị biên min- … max+ (không trùng vùng nào; khoảng có đủ hai cận nên `nom` = (min + max) / 2); 5 luật → **9 giá trị kiểm thử** (4 không hợp lệ, 5 hợp lệ).

**c) Xét biến X3 – Lý do chấm dứt**

*Ràng buộc:* bắt buộc; có ít nhất một ký tự khác khoảng trắng.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X3-V1 | Có ít nhất một ký tự khác khoảng trắng | Có | `Nhân sự xin nghỉ việc theo nguyện vọng` |
| X3-N1 | Chuỗi rỗng (không có ký tự nào) | Không | *(trống)* |
| X3-N2 | Chỉ gồm khoảng trắng | Không | `"   "` (3 khoảng trắng) |

*Giá trị biên:* không có – đặc tả không giới hạn độ dài tối đa; cận dưới "ít nhất 1 ký tự" chính là ranh giới giữa X3-N1/N2 và X3-V1 nên không tính thêm.

*Bảng quyết định của biến X3:*

- **C1:** Có ký tự. **C2:** Có ký tự khác khoảng trắng.
- **A1:** "Lý do chấm dứt không được để trống". **A2:** Lý do hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A1 | A2 |
| Giá trị kiểm thử lấy từ | X3-N1 | X3-N2 | X3-V1 |
| Số giá trị | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2².

*Kết luận biến X3:* 3 vùng (1 hợp lệ, 2 không hợp lệ); không có giá trị biên; 3 luật → **3 giá trị kiểm thử** (2 không hợp lệ, 1 hợp lệ).

**d) Xét biến X4 – Xác nhận thao tác**

*Ràng buộc:* Xác nhận / Hủy. *Phân vùng:* X4-V1 Xác nhận; X4-V2 Hủy. Cả hai là lựa chọn hợp lệ, kết quả khác nhau (cập nhật / không cập nhật). *Giá trị biên:* không có.

*Kết luận biến X4:* 2 vùng (2 hợp lệ, 0 không hợp lệ); không có giá trị biên; **2 giá trị kiểm thử**.

**e) Xét biến X5 – HĐ đang áp dụng khác của nhân sự**

*Ràng buộc:* không phải lỗi; quyết định có hiện thông báo UC 1.33 hay không. *Phân vùng:* X5-V1 không còn HĐ đang áp dụng khác (`HĐ-2025-120` là HĐ duy nhất của CB2026120) → có thông báo; X5-V2 còn HĐ đang áp dụng khác (CB2026121 có `HĐ-2025-121` và `HĐ-2026-122`) → không thông báo. *Giá trị biên:* số HĐ còn lại 0 / ≥ 1 chính là hai vùng trên, không tính thêm.

*Kết luận biến X5:* 2 vùng (2 hợp lệ, 0 không hợp lệ); không có giá trị biên; **2 giá trị kiểm thử**.

**f) Sơ đồ chuyển trạng thái của HĐ (mục phụ)**

Sự kiện "Chấm dứt trước hạn" chỉ hợp lệ từ "Còn hiệu lực"; các chuyển dưới đây được phủ bởi các ca ở mục h.

| Mã | Trạng thái hiện tại | Sự kiện | Trạng thái kế tiếp | Ca kiểm thử |
| :--- | :--- | :--- | :--- | :--- |
| T1 | Còn hiệu lực | Chấm dứt trước hạn, xác nhận | Hết hiệu lực | TC_UC1.28_11 |
| T2 | Còn hiệu lực | Chấm dứt trước hạn, chọn "Hủy" | Còn hiệu lực | TC_UC1.28_08 |
| T3 | Chưa có hiệu lực | Chấm dứt trước hạn | Không đổi (bị chặn, A2) | TC_UC1.28_01 |
| T4 | Chờ gia hạn | Chấm dứt trước hạn | Không đổi (bị chặn, A2) | TC_UC1.28_02 |
| T5 | Hết hiệu lực | Chấm dứt trước hạn | Không đổi (bị chặn, A2) | TC_UC1.28_03 |

**g) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (luật hợp lệ của bảng quyết định từng biến ở mục a–e); thứ tự điều kiện là thứ tự kiểm tra RB1–RB6.

- **C1:** HĐ "Còn hiệu lực" (X1). **C2:** Ngày chấm dứt có nhập, có thật (X2-R1, R2 không xảy ra). **C3:** Lý do hợp lệ (X3-R3). **C4:** Chọn "Xác nhận" ở hộp thoại (X4). **C5:** Ngày chấm dứt `≥ Ngày hiệu lực` (X2-C3). **C6:** Ngày chấm dứt `< Ngày hết hạn` (X2-C4). **C7:** Không còn HĐ đang áp dụng khác (X5).
- **A1:** "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" (A2 của Use Case). **A2:** Báo lỗi Ngày chấm dứt (A1, A2 của X2), không hiện hộp thoại. **A3:** "Lý do chấm dứt không được để trống", không hiện hộp thoại. **A4:** Đóng hộp thoại, không cập nhật (A1 của Use Case). **A5:** "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn", không cập nhật. **A6:** HĐ "Hết hiệu lực", lưu ngày và lý do, cập nhật trạng thái hợp đồng của nhân sự. **A7:** Hiện thông báo xem xét UC 1.33.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T | T | T |
| C2 | – | F | T | T | T | T | T | T |
| C3 | – | – | F | T | T | T | T | T |
| C4 | – | – | – | F | T | T | T | T |
| C5 | – | – | – | – | F | T | T | T |
| C6 | – | – | – | – | – | F | T | T |
| C7 | – | – | – | – | – | – | T | F |
| Hành động | A1 | A2 | A3 | A4 | A5 | A5 | A6, A7 | A6 |
| Giá trị kiểm thử (từ mục a–e) | X1-N1, N2, N3 | X2-R1, R2 | X3-R1, R2 | X4-V2 | X2-R3 (min-) | X2-R4 (max+) | các giá trị hợp lệ, X5-V1 | X5-V2 |
| Số ca kiểm thử | 3 | 2 | 2 | 1 | 1 | 1 | 5 | 1 |

*Kiểm tra đầy đủ:* 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 128 = 2⁷.

*Số ca của luật R7 (thành công, có thông báo UC 1.33):* mỗi lần chỉ cho **một** biến chạy qua các giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: X1-V1 `HĐ-2025-120`, X2 nom `30/09/2026`, X3-V1, X4-V1, X5-V1.
- X2 chạy qua min, min+, max-, max: **4** ca. Các biến khác không có biên.
- R7 = 1 + 4 = **5** ca; R8 = 1 ca (X5-V2, các biến khác danh nghĩa).

*Kết luận:* bảng quyết định có 8 luật, suy ra **3 + 2 + 2 + 1 + 1 + 1 + 5 + 1 = 16 ca kiểm thử** (10 ca không hợp lệ / hủy, 6 ca thành công).

**h) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* "dữ liệu chuẩn" = HĐ `HĐ-2025-120` của CB2026120 ("Còn hiệu lực", 01/10/2025 – 30/09/2027, HĐ đang áp dụng duy nhất của nhân sự), Ngày chấm dứt `30/09/2026`, Lý do `Nhân sự xin nghỉ việc theo nguyện vọng`, chọn "Xác nhận" ở hộp thoại. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với dữ liệu chuẩn. CSDL có sẵn (khôi phục HĐ về "Còn hiệu lực" trước mỗi ca): `HĐ-2026-123` "Chưa có hiệu lực" (CB2026122, từ 20/10/2026); `HĐ-2024-030` "Chờ gia hạn" (CB2026021, hết hạn 31/10/2026); `HĐ-2022-011` "Hết hiệu lực" (CB2026010, hết hạn 31/12/2024); CB2026121 có hai HĐ "Còn hiệu lực": `HĐ-2025-121` (01/10/2025 – 30/09/2027) và `HĐ-2026-122` (kiêm nhiệm, 01/01/2026 – 31/12/2027). Hôm nay `09/10/2026`.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.28_01** | Chấm dứt HĐ "Chưa có hiệu lực" | R1 – X1-N1 (T3) | 1. Mở chi tiết HĐ theo cột Dữ liệu (UC 4.26).<br>2. Nhấn "Chấm dứt trước hạn". | HĐ: `HĐ-2026-123` ("Chưa có hiệu lực") | Không mở biểu mẫu; báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"; trạng thái HĐ không đổi. |
| **TC_UC1.28_02** | Chấm dứt HĐ "Chờ gia hạn" | R1 – X1-N2 (T4) | Như TC_UC1.28_01. | HĐ: `HĐ-2024-030` ("Chờ gia hạn") | Như TC_UC1.28_01. |
| **TC_UC1.28_03** | Chấm dứt HĐ "Hết hiệu lực" | R1 – X1-N3 (T5) | Như TC_UC1.28_01. | HĐ: `HĐ-2022-011` ("Hết hiệu lực") | Như TC_UC1.28_01. |
| **TC_UC1.28_04** | Ngày chấm dứt để trống | R2 – X2-R1 | 1. Mở chi tiết `HĐ-2025-120`, nhấn "Chấm dứt trước hạn".<br>2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Xác nhận" trên biểu mẫu. | Ngày chấm dứt: *(trống)* | Báo "Ngày chấm dứt trước hạn không được để trống"; không hiện hộp thoại; HĐ vẫn "Còn hiệu lực". |
| **TC_UC1.28_05** | Ngày chấm dứt không có thật | R2 – X2-R2 | Như TC_UC1.28_04. | Ngày chấm dứt: `31/09/2026` | Báo "Ngày chấm dứt trước hạn không hợp lệ"; không hiện hộp thoại; HĐ vẫn "Còn hiệu lực". |
| **TC_UC1.28_06** | Lý do để trống | R3 – X3-R1 | Như TC_UC1.28_04. | Lý do: *(trống)* | Báo "Lý do chấm dứt không được để trống"; không hiện hộp thoại; HĐ vẫn "Còn hiệu lực". |
| **TC_UC1.28_07** | Lý do chỉ gồm khoảng trắng | R3 – X3-R2 | Như TC_UC1.28_04. | Lý do: `"   "` (3 khoảng trắng) | Như TC_UC1.28_06. |
| **TC_UC1.28_08** | Hủy ở hộp thoại xác nhận | R4 – X4-V2 (T2) | 1–3. Như TC_UC1.28_04 với dữ liệu chuẩn.<br>4. Tại hộp thoại, chọn "Hủy".<br>5. Mở lại chi tiết `HĐ-2025-120`. | Dữ liệu chuẩn | Hộp thoại đóng, không cập nhật; HĐ vẫn "Còn hiệu lực", không có ngày và lý do chấm dứt. |
| **TC_UC1.28_09** | Ngày chấm dứt trước Ngày hiệu lực 1 ngày (min-) | R5 – X2-R3 | 1–3. Như TC_UC1.28_04.<br>4. Tại hộp thoại, chọn "Xác nhận". | Ngày chấm dứt: `30/09/2025` | Báo "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"; HĐ vẫn "Còn hiệu lực". |
| **TC_UC1.28_10** | Ngày chấm dứt bằng Ngày hết hạn (max+) | R6 – X2-R4 | Như TC_UC1.28_09. | Ngày chấm dứt: `30/09/2027` | Như TC_UC1.28_09. |
| **TC_UC1.28_11** | Chấm dứt thành công – giá trị danh nghĩa | R7 – nom (T1) | 1–4. Như TC_UC1.28_09 với dữ liệu chuẩn.<br>5. Mở lại chi tiết HĐ và hồ sơ nhân sự. | Dữ liệu chuẩn | Báo "Chấm dứt hợp đồng trước hạn thành công"; `HĐ-2025-120` chuyển "Hết hiệu lực", lưu Ngày chấm dứt `30/09/2026` và Lý do; trạng thái hợp đồng của CB2026120 cập nhật ("Chưa hợp đồng"); hiển thị thông báo xem xét UC 1.33 "Đánh dấu thôi việc nhân sự". |
| **TC_UC1.28_12** | Chấm dứt đúng Ngày hiệu lực (min) | R7 – X2 min | Như TC_UC1.28_11. | Ngày chấm dứt: `01/10/2025` | Như TC_UC1.28_11 (lưu Ngày chấm dứt `01/10/2025`). |
| **TC_UC1.28_13** | Chấm dứt sau Ngày hiệu lực 1 ngày (min+) | R7 – X2 min+ | Như TC_UC1.28_11. | Ngày chấm dứt: `02/10/2025` | Như TC_UC1.28_11 (lưu Ngày chấm dứt `02/10/2025`). |
| **TC_UC1.28_14** | Chấm dứt trước Ngày hết hạn 2 ngày (max-) | R7 – X2 max- | Như TC_UC1.28_11. | Ngày chấm dứt: `28/09/2027` | Như TC_UC1.28_11 (lưu Ngày chấm dứt `28/09/2027`). |
| **TC_UC1.28_15** | Chấm dứt trước Ngày hết hạn 1 ngày (max) | R7 – X2 max | Như TC_UC1.28_11. | Ngày chấm dứt: `29/09/2027` | Như TC_UC1.28_11 (lưu Ngày chấm dứt `29/09/2027`). |
| **TC_UC1.28_16** | Chấm dứt một trong hai HĐ đang áp dụng | R8 – X5-V2 (T1) | Như TC_UC1.28_11 với `HĐ-2025-121`. | HĐ: `HĐ-2025-121` (CB2026121 còn `HĐ-2026-122`); Ngày chấm dứt `30/09/2026`; Lý do `Nhân sự xin nghỉ việc theo nguyện vọng` | `HĐ-2025-121` chuyển "Hết hiệu lực", lưu ngày và lý do; `HĐ-2026-122` vẫn "Còn hiệu lực"; **không** hiển thị thông báo xem xét UC 1.33. |

#### 9.3. Kiểm thử hộp trắng

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `terminateContract(contractId, data)` – chấm dứt hợp đồng đang còn hiệu lực trước hạn. Điểm cuối API tham chiếu: `POST /api/employees/:id/contracts/:contractId/terminate`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function terminateContract(contractId, data) {
  if (!data.reason)                                                    // 1
    throw new Error("Lý do chấm dứt không được để trống");             // 2
  const contract = await db.findContract(contractId);                  // 3
  if (!contract)                                                       // 4
    throw new Error("Không tìm thấy hợp đồng");                        // 5
  if (contract.status !== "valid")                                     // 6
    throw new Error("Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"); // 7
  if (data.terminatedOn < contract.effectiveFrom || data.terminatedOn >= contract.effectiveTo) // 8
    throw new Error("Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"); // 9
  await db.updateContract(contractId, { status: "expired", terminatedOn: data.terminatedOn, reason: data.reason }); // 10
  const remaining = await db.countValidContracts(contract.employeeId); // 11
  return { noValidContractLeft: remaining === 0 };                     // 12
}
```

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: thiếu lý do"| n2[2]
    n1 -->|"S: có lý do"| n3[3]
    n3 --> n4{4}
    n4 -->|"Đ: không tìm thấy HĐ"| n5[5]
    n4 -->|"S: tìm thấy HĐ"| n6{6}
    n6 -->|"Đ: HĐ không còn hiệu lực"| n7[7]
    n6 -->|"S: HĐ còn hiệu lực"| n8{8}
    n8 -->|"Đ: ngày chấm dứt ngoài thời hạn"| n9[9]
    n8 -->|"S: ngày chấm dứt hợp lệ"| n1012["10,11,12"]
    n2 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n1012 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 4 lệnh `throw` (câu 2, 5, 7, 9) và lệnh `return` (câu 12) nằm trên 5 nhánh khác nhau nên cần 5 đường: một đường chấm dứt thành công và 4 đường dừng ở từng lệnh `throw`. Đầu vào chọn sao cho các điểm quyết định đứng trước nhận nhánh Sai, điểm ngay trước lệnh `throw` nhận nhánh Đúng; đầu ra mong đợi là giá trị trả về hoặc thông báo lỗi ở cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.28_01 | start → 1 → 3 → 4 → 6 → 8 → 10 → 11 → 12 → end | `contractId` = HĐ-2025-120 (`valid`, "2025-10-01" – "2027-09-30", HĐ duy nhất của CB2026120); data = `{ terminatedOn: "2026-09-30", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" }` | `{ noValidContractLeft: true }`; `HĐ-2025-120` chuyển `expired`, lưu ngày chấm dứt và lý do | Đúng như mong đợi |
| WB_UC1.28_02 | start → 1 → 2 → end | `contractId` = HĐ-2025-120; data = `{ terminatedOn: "2026-09-30", reason: "" }` | Lỗi "Lý do chấm dứt không được để trống" | Đúng như mong đợi |
| WB_UC1.28_03 | start → 1 → 3 → 4 → 5 → end | `contractId` = UUID-0; data = `{ terminatedOn: "2026-09-30", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" }` | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi |
| WB_UC1.28_04 | start → 1 → 3 → 4 → 6 → 7 → end | `contractId` = HĐ-2026-123 (của CB2026122, đang `not_effective`); data = `{ terminatedOn: "2026-09-30", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" }` | Lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" | Đúng như mong đợi |
| WB_UC1.28_05 | start → 1 → 3 → 4 → 6 → 8 → 9 → end | `contractId` = HĐ-2025-120; data = `{ terminatedOn: "2025-09-30", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" }` (trước ngày hiệu lực "2025-10-01") | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Đúng như mong đợi |

**Độ bao phủ C1 = 12/12 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.28_01, WB_UC1.28_02, WB_UC1.28_03, WB_UC1.28_04, WB_UC1.28_05}** (5 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca 01 đi nhánh Sai ở cả 4 điểm quyết định; mỗi ca 02–05 lật đúng một điểm quyết định sang nhánh Đúng. Ca 07 đi lại đường của ca 01 (không phủ thêm nhánh) nhưng nhân sự còn hợp đồng `valid` khác, để kiểm giá trị trả về `false` ở câu 12.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 1 | `!data.reason` | WB_UC1.28_02 | WB_UC1.28_01, 03, 04, 05, 07 |
| 4 | `!contract` | WB_UC1.28_03 | WB_UC1.28_01, 04, 05, 07 |
| 6 | `contract.status !== "valid"` | WB_UC1.28_04 | WB_UC1.28_01, 05, 07 |
| 8 | `data.terminatedOn < contract.effectiveFrom \|\| data.terminatedOn >= contract.effectiveTo` | WB_UC1.28_05 | WB_UC1.28_01, 07 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.28_01 | start → 1 → 3 → 4 → 6 → 8 → 10 → 11 → 12 → end | `contractId` = HĐ-2025-120 (`valid`, HĐ duy nhất của CB2026120); `terminatedOn` = "2026-09-30"; có lý do | `{ noValidContractLeft: true }`; HĐ chuyển `expired` | Đúng như mong đợi |
| WB_UC1.28_02 | start → 1 → 2 → end | `reason` = "" | Lỗi "Lý do chấm dứt không được để trống" | Đúng như mong đợi |
| WB_UC1.28_03 | start → 1 → 3 → 4 → 5 → end | `contractId` = UUID-0; có lý do | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi |
| WB_UC1.28_04 | start → 1 → 3 → 4 → 6 → 7 → end | `contractId` = HĐ-2026-123 (`not_effective`); `terminatedOn` = "2026-09-30" | Lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" | Đúng như mong đợi |
| WB_UC1.28_05 | start → 1 → 3 → 4 → 6 → 8 → 9 → end | `contractId` = HĐ-2025-120; `terminatedOn` = "2025-09-30" (trước ngày hiệu lực) | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Đúng như mong đợi |
| WB_UC1.28_07 | start → 1 → 3 → 4 → 6 → 8 → 10 → 11 → 12 → end | `contractId` = HĐ-2025-121; data = `{ terminatedOn: "2026-09-30", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" }`; CB2026121 có 2 HĐ `valid`: `HĐ-2025-121`, `HĐ-2026-122` | `{ noValidContractLeft: false }`; `HĐ-2025-121` chuyển `expired`, `HĐ-2026-122` vẫn `valid` | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca 01–05 ứng với 5 đường cơ sở; ca 07 đi lại đường của ca 01 để kiểm giá trị trả về `false` ở câu 12).

*Kết luận C2:* bộ ca **{WB_UC1.28_01, WB_UC1.28_02, WB_UC1.28_03, WB_UC1.28_04, WB_UC1.28_05}** (5 ca) đạt C2 = 100%; WB_UC1.28_07 không phủ thêm nhánh, chỉ bổ sung kiểm tra giá trị trả về `false`.

*Độ phức tạp cyclomatic:* đồ thị mục b có N = 12 đỉnh (kể cả `start`, `end`) và E = 15 cạnh → V(G) = E − N + 2 = 15 − 12 + 2 = **5**; đối chiếu V(G) = P + 1 = 4 + 1 = 5 (P = 4 điểm quyết định: câu 1, 4, 6, 8). 5 đường cơ sở: B1 = start, 1, 3, 4, 6, 8, 10–12, end (WB_UC1.28_01); B2 = start, 1, 2, end (WB_UC1.28_02); B3 = start, 1, 3, 4, 5, end (WB_UC1.28_03); B4 = start, 1, 3, 4, 6, 7, end (WB_UC1.28_04); B5 = start, 1, 3, 4, 6, 8, 9, end (WB_UC1.28_05). Mỗi đường B2–B5 lật đúng một điểm quyết định của B1 nên 5 đường độc lập tuyến tính; WB_UC1.28_07 đi lại B1.

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 8 tách thành **8a** `data.terminatedOn < contract.effectiveFrom` và **8b** `data.terminatedOn >= contract.effectiveTo`; với `||`, 8a Đúng thì sang câu 9 luôn, không xét 8b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|Đ| n2[2]
    n1 -->|S| n3[3]
    n3 --> n4{4}
    n4 -->|Đ| n5[5]
    n4 -->|S| n6{6}
    n6 -->|Đ| n7[7]
    n6 -->|S| n8a{"8a: terminatedOn < effectiveFrom"}
    n8a -->|Đ| n9[9]
    n8a -->|S| n8b{"8b: terminatedOn ≥ effectiveTo"}
    n8b -->|Đ| n9
    n8b -->|S| n1012["10,11,12"]
    n2 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n1012 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* ca 05 (ngày chấm dứt trước ngày hiệu lực) cho 8a = Đ nên 8b không được xét; muốn 8b = Đ thì ngày chấm dứt phải ≥ ngày hiệu lực (8a = S) và ≥ ngày hết hạn → thêm ca 06 với ngày chấm dứt đúng bằng ngày hết hạn. Các điều kiện đơn 1, 4, 6 đã được phủ Đ/S như ở C2.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 1 | `!data.reason` | WB_UC1.28_02 | WB_UC1.28_01, 03, 04, 05, 06 |
| 4 | `!contract` | WB_UC1.28_03 | WB_UC1.28_01, 04, 05, 06 |
| 6 | `contract.status !== "valid"` | WB_UC1.28_04 | WB_UC1.28_01, 05, 06 |
| 8a | `data.terminatedOn < contract.effectiveFrom` | WB_UC1.28_05 | WB_UC1.28_01, 06 |
| 8b | `data.terminatedOn >= contract.effectiveTo` | WB_UC1.28_06 | WB_UC1.28_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.28_01 | start → 1 → 3 → 4 → 6 → 8a → 8b → 10 → 11 → 12 → end | `contractId` = HĐ-2025-120 (`valid`, "2025-10-01" – "2027-09-30"); `terminatedOn` = "2026-09-30"; có lý do | `{ noValidContractLeft: true }` | Đúng như mong đợi |
| WB_UC1.28_02 | start → 1 → 2 → end | `reason` = "" | Lỗi "Lý do chấm dứt không được để trống" | Đúng như mong đợi |
| WB_UC1.28_03 | start → 1 → 3 → 4 → 5 → end | `contractId` = UUID-0; có lý do | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi |
| WB_UC1.28_04 | start → 1 → 3 → 4 → 6 → 7 → end | `contractId` = HĐ-2026-123 (`not_effective`) | Lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" | Đúng như mong đợi |
| WB_UC1.28_05 | start → 1 → 3 → 4 → 6 → 8a → 9 → end | `contractId` = HĐ-2025-120; `terminatedOn` = "2025-09-30" (< "2025-10-01") | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Đúng như mong đợi |
| WB_UC1.28_06 | start → 1 → 3 → 4 → 6 → 8a → 8b → 9 → end | `contractId` = HĐ-2025-120; data = `{ terminatedOn: "2027-09-30", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" }` (= ngày hết hạn) | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (1, 4, 6, 8a, 8b đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.28_01, WB_UC1.28_02, WB_UC1.28_03, WB_UC1.28_04, WB_UC1.28_05, WB_UC1.28_06}** (6 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `contractId`, `data`; đỉnh `if` ghi `Null`, biến trong điều kiện ghi ở p-use của cạnh ra. Biểu thức `remaining === 0` ở câu 12 dùng để **tính** giá trị trả về, không rẽ nhánh, nên là c-use. Đỉnh kết thúc là 3, 6, 8, 10 (`throw`) và 13 (`return`); các đỉnh này nối về đỉnh `end` chung của đồ thị (`end` không def, không use nên không ghi vào Bảng 1). Hàm không có vòng lặp nên không có kiểm thử vòng lặp.

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `contractId`, `data` – def tham số |
| 2 | `if (!data.reason)` (câu 1) |
| 3 | `throw new Error("Lý do chấm dứt không được để trống")` (câu 2) |
| 4 | `const contract = await db.findContract(contractId)` (câu 3) |
| 5 | `if (!contract)` (câu 4) |
| 6 | `throw new Error("Không tìm thấy hợp đồng")` (câu 5) |
| 7 | `if (contract.status !== "valid")` (câu 6) |
| 8 | `throw new Error("Chỉ được chấm dứt trước hạn …")` (câu 7) |
| 9 | `if (data.terminatedOn < contract.effectiveFrom \|\| data.terminatedOn >= contract.effectiveTo)` (câu 8) |
| 10 | `throw new Error("Ngày chấm dứt phải nằm trong thời hạn …")` (câu 9) |
| 11 | `await db.updateContract(contractId, { status: "expired", terminatedOn: data.terminatedOn, reason: data.reason })` (câu 10) |
| 12 | `const remaining = await db.countValidContracts(contract.employeeId)` (câu 11) |
| 13 | `return { noValidContractLeft: remaining === 0 }` (câu 12) |

```mermaid
flowchart TD
    n1["1: contractId, data"] --> n2{"2: Null"}
    n2 -->|"!data.reason"| n3(["3: throw"])
    n2 -->|"~!data.reason"| n4["4: contract = findContract(contractId)"]
    n4 --> n5{"5: Null"}
    n5 -->|"!contract"| n6(["6: throw"])
    n5 -->|"~!contract"| n7{"7: Null"}
    n7 -->|"status ≠ valid"| n8(["8: throw"])
    n7 -->|"~(status ≠ valid)"| n9{"9: Null"}
    n9 -->|"terminatedOn < effectiveFrom OR terminatedOn ≥ effectiveTo"| n10(["10: throw"])
    n9 -->|"~(…)"| n11["11: updateContract(contractId, {…data})"]
    n11 --> n12["12: remaining = countValidContracts(contract.employeeId)"]
    n12 --> n13(["13: return remaining === 0"])
    n3 --> E(((end)))
    n6 --> E
    n8 --> E
    n10 --> E
    n13 --> E
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {contractId, data} | {} |
| 2 | {} | {} |
| 3 | {} | {} |
| 4 | {contract} | {contractId} |
| 5 | {} | {} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {} | {} |
| 10 | {} | {} |
| 11 | {} | {contractId, data} |
| 12 | {remaining} | {contract} |
| 13 | {} | {remaining} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `4→5`, `11→12`, `12→13` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (2, 3) | `!data.reason` | {data} |
| (2, 4) | `~(!data.reason)` | {data} |
| (5, 6) | `!contract` | {contract} |
| (5, 7) | `~(!contract)` | {contract} |
| (7, 8) | `contract.status !== "valid"` | {contract} |
| (7, 9) | `~(contract.status !== "valid")` | {contract} |
| (9, 10) | `data.terminatedOn < contract.effectiveFrom \|\| data.terminatedOn >= contract.effectiveTo` | {data, contract} |
| (9, 11) | `~(data.terminatedOn < contract.effectiveFrom \|\| data.terminatedOn >= contract.effectiveTo)` | {data, contract} |

*Các biến:* hàm có **4 biến** – 2 tham số `contractId`, `data` và 2 biến cục bộ `contract`, `remaining`.

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | contractId | 1 | c-use đỉnh 4 | 1-2-4 |
| 2 | contractId | 1 | c-use đỉnh 11 | 1-2-4-5-7-9-11 |
| 3 | data | 1 | c-use đỉnh 11 | 1-2-4-5-7-9-11 |
| 4 | data | 1 | p-use cạnh (2, 3) | 1-2-3 |
| 5 | data | 1 | p-use cạnh (2, 4) | 1-2-4 |
| 6 | data | 1 | p-use cạnh (9, 10) | 1-2-4-5-7-9-10 |
| 7 | data | 1 | p-use cạnh (9, 11) | 1-2-4-5-7-9-11 |
| 8 | contract | 4 | c-use đỉnh 12 | 4-5-7-9-11-12 |
| 9 | contract | 4 | p-use cạnh (5, 6) | 4-5-6 |
| 10 | contract | 4 | p-use cạnh (5, 7) | 4-5-7 |
| 11 | contract | 4 | p-use cạnh (7, 8) | 4-5-7-8 |
| 12 | contract | 4 | p-use cạnh (7, 9) | 4-5-7-9 |
| 13 | contract | 4 | p-use cạnh (9, 10) | 4-5-7-9-10 |
| 14 | contract | 4 | p-use cạnh (9, 11) | 4-5-7-9-11 |
| 15 | remaining | 12 | c-use đỉnh 13 | 12-13 |

Không biến nào bị gán lại nên mọi đường trong bảng đều là def-clear; mọi biến đều được gán trước khi dùng và được dùng sau khi gán, nên không có bất thường dòng dữ liệu.

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-4-5-7-9-11-12-13 (chấm dứt thành công)
- **P2** = 1-2-3 (lý do rỗng)
- **P3** = 1-2-4-5-6 (không tìm thấy HĐ)
- **P4** = 1-2-4-5-7-8 (HĐ không "Còn hiệu lực")
- **P5** = 1-2-4-5-7-9-10 (Ngày chấm dứt ngoài thời hạn)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `contractId` | {P1}: P1 chứa 1-2-4 | {P1}: tới c-use tại 4 và 11 | không áp dụng – không có p-use | {P1} |
| `data` | {P1}: P1 chứa 1-2-4 (p-use (2, 4)) | {P1}: c-use tại 11 | {P1, P2, P5}: (2, 4), (9, 11) ở P1; (2, 3) ở P2; (9, 10) ở P5 | {P1, P2, P5} |
| `contract` | {P1} (4-5-7) | {P1}: c-use tại 12 | {P1, P3, P4, P5}: (5, 7), (7, 9), (9, 11) ở P1; (5, 6) ở P3; (7, 8) ở P4; (9, 10) ở P5 | {P1, P3, P4, P5} |
| `remaining` | {P1} (12-13) | {P1} | không áp dụng – không có p-use | {P1} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `~(!data.reason)` ∧ `~(!contract)` ∧ `~(status ≠ valid)` ∧ `~(terminatedOn < effectiveFrom ∨ terminatedOn ≥ effectiveTo)` | Có lý do; HĐ-2025-120 (`valid`, "2025-10-01" – "2027-09-30"); `terminatedOn` = "2026-09-30" |
| P2 | `!data.reason` | `reason` = "" |
| P3 | `~(!data.reason)` ∧ `!contract` | Có lý do; `contractId` = UUID-0 |
| P4 | `~(!data.reason)` ∧ `~(!contract)` ∧ `status ≠ valid` | Có lý do; HĐ-2026-123 (`not_effective`) |
| P5 | `~(!data.reason)` ∧ `~(!contract)` ∧ `~(status ≠ valid)` ∧ `(terminatedOn < effectiveFrom ∨ terminatedOn ≥ effectiveTo)` | Có lý do; HĐ-2025-120; `terminatedOn` = "2025-09-30" |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Phủ cho |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.28_01 | P1 | `contractId` = HĐ-2025-120; `{ terminatedOn: "2026-09-30", reason: "Nhân sự xin nghỉ việc theo nguyện vọng" }` | `{ noValidContractLeft: true }`; HĐ chuyển `expired` | Đúng như mong đợi | All-defs của cả 4 biến; All-c-uses của cả 4 biến; p-use (2, 4), (5, 7), (7, 9), (9, 11) |
| DF_UC1.28_02 | P2 | `reason` = "" | Lỗi "Lý do chấm dứt không được để trống" | Đúng như mong đợi | All-p-uses của `data` (cạnh (2, 3)) |
| DF_UC1.28_03 | P3 | `contractId` = UUID-0; có lý do | Lỗi "Không tìm thấy hợp đồng" | Đúng như mong đợi | All-p-uses của `contract` (cạnh (5, 6)) |
| DF_UC1.28_04 | P4 | `contractId` = HĐ-2026-123 (`not_effective`); có lý do | Lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" | Đúng như mong đợi | All-p-uses của `contract` (cạnh (7, 8)) |
| DF_UC1.28_05 | P5 | `contractId` = HĐ-2025-120; `terminatedOn` = "2025-09-30" | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn" | Đúng như mong đợi | All-p-uses của `data`, `contract` (cạnh (9, 10)) |

*Kết luận dòng dữ liệu:* bộ 5 ca **{DF_UC1.28_01 … DF_UC1.28_05}** (trùng WB_UC1.28_01–05) đạt **All-du-paths** cho cả 4 biến `contractId`, `data`, `contract`, `remaining`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs. Hai giá trị `true` / `false` của `remaining === 0` là kết quả tính toán (c-use) nên không cần thêm ca cho dòng dữ liệu; ca WB_UC1.28_07 vẫn được giữ để kiểm tra giá trị `false`.

---

**Tổng hợp kiểm thử hộp trắng – Ngô Đức Nam Khánh (2351060452)**

| Use Case | Hàm | Số ca | C1 | C2 | C3 | Dòng dữ liệu |
|---|---|---|---|---|---|---|
| 1.25 Thêm mới hợp đồng lao động | `createContract()` | 6 | 13/13 = 100% | 8/8 = 100% | 10/10 = 100% | 6 biến, 5 ca DF – All-du-paths |
| 1.27 Chỉnh sửa hợp đồng lao động chưa có hiệu lực | `updateContract()` | 6 | 13/13 = 100% | 8/8 = 100% | 10/10 = 100% | 6 biến, 5 ca DF – All-du-paths |
| 1.28 Chấm dứt hợp đồng lao động trước hạn | `terminateContract()` | 7 | 12/12 = 100% | 8/8 = 100% | 10/10 = 100% | 4 biến, 5 ca DF – All-du-paths |
| **Tổng** | | **19** | | | | **15 ca DF** (trùng ca WB) |

#### 9.4. Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `terminateContract(contractId, data)`; mã kiểm thử nằm trong khối `describe("terminateContract …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function terminateContract(contractId, data) {
  if (!data.reason)                                                    // 1
    throw new Error("Lý do chấm dứt không được để trống");             // 2
  const contract = await db.findContract(contractId);                  // 3
  if (!contract)                                                       // 4
    throw new Error("Không tìm thấy hợp đồng");                        // 5
  if (contract.status !== "valid")                                     // 6
    throw new Error("Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"); // 7
  if (data.terminatedOn < contract.effectiveFrom || data.terminatedOn >= contract.effectiveTo) // 8
    throw new Error("Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"); // 9
  await db.updateContract(contractId, { status: "expired", terminatedOn: data.terminatedOn, reason: data.reason }); // 10
  const remaining = await db.countValidContracts(contract.employeeId); // 11
  return { noValidContractLeft: remaining === 0 };                     // 12
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `contractId`, `data` (`terminatedOn`, `reason`) và **giá trị do CSDL trả về** ở câu 3 (`db.findContract` – trạng thái, ngày hiệu lực, ngày hết hạn của hợp đồng) và câu 11 (`db.countValidContracts` – số hợp đồng còn hiệu lực của nhân sự). Các lời gọi này được thay bằng **stub**. *Đầu ra của đơn vị* là đối tượng `return` ở câu 12 (`noValidContractLeft` đúng khi không còn hợp đồng nào hiệu lực) hoặc lỗi `throw` ở câu 2, 5, 7, 9; tác dụng phụ cần kiểm tra là câu 10 `db.updateContract` (ghi trạng thái `expired`, ngày và lý do chấm dứt) có được gọi hay không, và ở ca lý do rỗng thì `db.findContract` không được gọi vì hàm dừng ngay ở câu 2.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 1 `if (!data.reason)` | Đ | `reason` = `""` | Câu 2: lỗi "Lý do chấm dứt không được để trống"; `findContract` không được gọi | UT_02 |
| | S | `reason` có nội dung | (đi tiếp câu 3) | UT_01, 03–07 |
| Câu 4 `if (!contract)` | Đ | `contractId` = `UUID-0` → stub `findContract` → `undefined` | Câu 5: lỗi "Không tìm thấy hợp đồng"; `updateContract` không được gọi | UT_03 |
| Câu 6 `contract.status !== "valid"` | Đ | Stub `findContract` → `HĐ-2026-123` (`not_effective`) | Câu 7: lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"; `updateContract` không được gọi | UT_04 |
| | S | Stub `findContract` → `HĐ-2025-120` (`valid`, `2025-10-01` – `2027-09-30`) | (đi tiếp câu 8) | UT_01, 05, 06, 07 |
| Câu 8 `terminatedOn < effectiveFrom` (8a) | Đ | `terminatedOn` = `2025-09-30` < `2025-10-01` | Câu 9: lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"; `updateContract` không được gọi | UT_05 |
| Câu 8 `terminatedOn >= effectiveTo` (8b) | Đ | `terminatedOn` = `2027-09-30` (= ngày hết hạn) | Như câu 9 ở trên | UT_06 |
| | S | `terminatedOn` = `2026-09-30` (trong thời hạn) | Câu 10: `updateContract` được gọi với `{ status: "expired", terminatedOn, reason }` | UT_01, 07 |
| Câu 12 `remaining === 0` | `true` | Stub `countValidContracts("CB2026120")` → `0` | Trả về `{ noValidContractLeft: true }` | UT_01 |
| | `false` | Stub `countValidContracts("CB2026121")` → `1` | Trả về `{ noValidContractLeft: false }`; `countValidContracts` được gọi với `CB2026121` | UT_07 |
| Đặc tả: lý do không tính khoảng trắng (câu 1 chưa kiểm) | Lý do chỉ gồm khoảng trắng | `reason` = `"   "` | Theo đặc tả: lỗi như câu 2 | UT_08 |

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.28 (cột *Dữ liệu kiểm thử*, trên nền *dữ liệu chuẩn* `CHAM_DUT` – `HĐ-2025-120`, Ngày chấm dứt `30/09/2026` = nom, Lý do `Nhân sự xin nghỉ việc theo nguyện vọng`); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.28_01–07). HĐ cần chấm dứt → `contractId` + hợp đồng `findContract` trả về; "nhân sự còn HĐ đang áp dụng khác" → `countValidContracts` trả `1`. Hai giá trị biên `min-`, `max+` của Ngày chấm dứt (TC_UC1.28_09, 10) chính là hai giá trị làm 8a, 8b Đúng. Ca TC_UC1.28_01 bị chặn ở giao diện nên Ngày chấm dứt, Lý do của UT_UC1.28_04 lấy theo dữ liệu chuẩn. Nhánh "không tìm thấy hợp đồng" không xảy ra được từ giao diện nên dữ liệu của UT_UC1.28_03 **bổ sung từ hộp trắng**. Ngày trống / không có thật, hộp thoại Hủy (TC_UC1.28_04, 05, 08) do giao diện xử lý, không nằm trong hàm.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.28_01 | WB_UC1.28_01 (P1) | TC_UC1.28_11 | `contractId` = `HĐ-2025-120`; `data` = `CHAM_DUT` (`2026-09-30`, "Nhân sự xin nghỉ việc theo nguyện vọng") | `findContract` → `HĐ-2025-120` (`valid`, `2025-10-01` – `2027-09-30`, CB2026120); `countValidContracts` → `0` | `{ noValidContractLeft: true }`; `updateContract` được gọi với `("HĐ-2025-120", { status: "expired", terminatedOn, reason })` | Đạt |
| UT_UC1.28_02 | WB_UC1.28_02 (P2) | TC_UC1.28_06 | `contractId` = `HĐ-2025-120`; `CHAM_DUT` với `reason` = `""` | (không cần – hàm dừng trước khi gọi CSDL) | Lỗi "Lý do chấm dứt không được để trống"; `findContract` không được gọi | Đạt |
| UT_UC1.28_03 | WB_UC1.28_03 (P3) | – (bổ sung từ hộp trắng) | `contractId` = `UUID-0`; `data` = `CHAM_DUT` | `findContract` → `undefined` | Lỗi "Không tìm thấy hợp đồng"; `updateContract` không được gọi | Đạt |
| UT_UC1.28_04 | WB_UC1.28_04 (P4) | TC_UC1.28_01 | `contractId` = `HĐ-2026-123`; `data` = `CHAM_DUT` | `findContract` → `HĐ-2026-123` (`not_effective`) | Lỗi "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"; `updateContract` không được gọi | Đạt |
| UT_UC1.28_05 | WB_UC1.28_05 (P5, 8a Đ) | TC_UC1.28_09 | `contractId` = `HĐ-2025-120`; `CHAM_DUT` với `terminatedOn` = `2025-09-30` | `findContract` → `HĐ-2025-120` (từ `2025-10-01`) | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"; `updateContract` không được gọi | Đạt |
| UT_UC1.28_06 | WB_UC1.28_06 (P5, 8b Đ) | TC_UC1.28_10 | `contractId` = `HĐ-2025-120`; `CHAM_DUT` với `terminatedOn` = `2027-09-30` | `findContract` → `HĐ-2025-120` (đến `2027-09-30`) | Lỗi "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"; `updateContract` không được gọi | Đạt |
| UT_UC1.28_07 | WB_UC1.28_07 (P1) | TC_UC1.28_16 | `contractId` = `HĐ-2025-121`; `data` = `CHAM_DUT` | `findContract` → `HĐ-2025-121` (`valid`, CB2026121); `countValidContracts("CB2026121")` → `1` | `{ noValidContractLeft: false }`; `countValidContracts` được gọi với `CB2026121` | Đạt |
| UT_UC1.28_08 | – (đặc tả: lý do không tính khoảng trắng) | TC_UC1.28_07 | `contractId` = `HĐ-2025-120`; `CHAM_DUT` với `reason` = `"   "` | Như UT_UC1.28_01 | Lỗi "Lý do chấm dứt không được để trống" | **Không đạt** – `promise resolved "{ noValidContractLeft: true }" instead of rejecting` |

Bảy ca UT_UC1.28_01–07 đi đúng 7 đường của ca hộp trắng WB_UC1.28_01–07 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Ca UT_UC1.28_08 không có trong bộ ca hộp trắng: chuỗi `"   "` khác rỗng nên câu 1 vẫn đi nhánh Sai, ca này kiểm tra phần yêu cầu mà mã còn thiếu.

**d) Mã kiểm thử**

```ts
describe("terminateContract – UC 1.28 Chấm dứt hợp đồng trước hạn", () => {
  test("UT_UC1.28_01 Test_TerminateContract_HopDongDuyNhat_ChamDutVaBaoHetHopDong", async () => {
    // Dữ liệu: TC_UC1.28_11
    givenContractData();

    const res = await terminateContract("HĐ-2025-120", CHAM_DUT);

    expect(res).toEqual({ noValidContractLeft: true });
    expect(db.updateContract).toHaveBeenCalledWith("HĐ-2025-120", { status: "expired", ...CHAM_DUT });
  });

  test("UT_UC1.28_02 Test_TerminateContract_LyDoRong_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.28_06
    givenContractData();

    await expect(terminateContract("HĐ-2025-120", { ...CHAM_DUT, reason: "" }))
      .rejects.toThrow("Lý do chấm dứt không được để trống");
    expect(db.findContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.28_03 Test_TerminateContract_KhongTimThayHopDong_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.28_03): giao diện luôn mở hợp đồng có thật
    givenContractData();

    await expect(terminateContract("UUID-0", CHAM_DUT)).rejects.toThrow("Không tìm thấy hợp đồng");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.28_04 Test_TerminateContract_HopDongChuaHieuLuc_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.28_01 (HĐ "Chưa có hiệu lực")
    givenContractData();

    await expect(terminateContract("HĐ-2026-123", CHAM_DUT))
      .rejects.toThrow("Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.28_05 Test_TerminateContract_NgayChamDutTruocNgayHieuLuc_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.28_09 (min-)
    givenContractData();

    await expect(terminateContract("HĐ-2025-120", { ...CHAM_DUT, terminatedOn: "2025-09-30" }))
      .rejects.toThrow("Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.28_06 Test_TerminateContract_NgayChamDutBangNgayHetHan_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.28_10 (max+)
    givenContractData();

    await expect(terminateContract("HĐ-2025-120", { ...CHAM_DUT, terminatedOn: "2027-09-30" }))
      .rejects.toThrow("Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn");
    expect(db.updateContract).not.toHaveBeenCalled();
  });

  test("UT_UC1.28_07 Test_TerminateContract_ConHopDongKhac_KhongBaoHetHopDong", async () => {
    // Dữ liệu: TC_UC1.28_16
    givenContractData();

    const res = await terminateContract("HĐ-2025-121", CHAM_DUT);

    expect(res).toEqual({ noValidContractLeft: false });
    expect(db.countValidContracts).toHaveBeenCalledWith("CB2026121");
  });

  // Ca dưới thiết kế theo đặc tả UC 1.28 (không có trong bộ ca hộp trắng).
  test("UT_UC1.28_08 Test_TerminateContract_LyDoChiCoKhoangTrang_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.28_07
    givenContractData();

    await expect(terminateContract("HĐ-2025-120", { ...CHAM_DUT, reason: "   " }),
      "đặc tả: lý do bắt buộc, không tính khoảng trắng hai đầu")
      .rejects.toThrow("Lý do chấm dứt không được để trống");
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Dữ liệu lấy từ ca hộp đen*, *Đầu vào* và *Giá trị stub*: `givenContractData()` cho `findContract` tra trong `HD` và cho `countValidContracts` trả `1` với CB2026121 (còn hợp đồng khác), `0` với nhân sự còn lại; tham số `contractId` chọn hợp đồng mẫu đúng như ca hộp đen, `data` là dữ liệu chuẩn `CHAM_DUT` ghi đè đúng trường (`terminatedOn` hoặc `reason`) mà ca hộp đen thay đổi.
- **Act** (thực hiện) ← tên đơn vị: gọi `terminateContract(contractId, data)`.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: đối tượng trả về kiểm tra bằng `toEqual({ noValidContractLeft: … })`; lỗi kiểm tra bằng `rejects.toThrow("<thông báo>")`; việc ghi CSDL kiểm tra bằng `toHaveBeenCalledWith(...)` / `not.toHaveBeenCalled()` trên `db.updateContract`; riêng UT_UC1.28_02 kiểm tra `db.findContract` không được gọi để chứng minh hàm dừng ngay ở câu 2.

| Test | Arrange (lấy từ đầu vào, stub) | Act | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.28_01 | Dữ liệu TC_UC1.28_11: có lý do → câu 1 Sai; `HĐ-2025-120` `valid` → câu 4, 6 Sai; `2026-09-30` trong `2025-10-01` – `2027-09-30` → câu 8 Sai; `countValidContracts("CB2026120")` → `0` | `terminateContract("HĐ-2025-120", CHAM_DUT)` | Kết quả bằng `{ noValidContractLeft: true }`; `updateContract` được gọi với `("HĐ-2025-120", { status: "expired", ...CHAM_DUT })` (câu 10 đã chạy) |
| UT_UC1.28_02 | Dữ liệu TC_UC1.28_06: `reason: ""` → câu 1 Đúng | `terminateContract("HĐ-2025-120", { ...CHAM_DUT, reason: "" })` | `rejects.toThrow` đúng thông báo câu 2; `findContract` không được gọi |
| UT_UC1.28_03 | Bổ sung từ hộp trắng: `UUID-0` không có trong `HD` → `findContract` trả `undefined` → câu 4 Đúng | `terminateContract("UUID-0", CHAM_DUT)` | `rejects.toThrow` đúng thông báo câu 5; `updateContract` không được gọi |
| UT_UC1.28_04 | Dữ liệu TC_UC1.28_01: `HĐ-2026-123` `not_effective` → câu 6 Đúng | `terminateContract("HĐ-2026-123", CHAM_DUT)` | `rejects.toThrow` đúng thông báo câu 7; `updateContract` không được gọi |
| UT_UC1.28_05 | Dữ liệu TC_UC1.28_09: `terminatedOn: "2025-09-30"` < `effectiveFrom` → 8a Đúng | `terminateContract("HĐ-2025-120", { ...CHAM_DUT, terminatedOn: "2025-09-30" })` | `rejects.toThrow` đúng thông báo câu 9; `updateContract` không được gọi |
| UT_UC1.28_06 | Dữ liệu TC_UC1.28_10: `terminatedOn: "2027-09-30"` → 8a Sai, 8b Đúng (= `effectiveTo`) | `terminateContract("HĐ-2025-120", { ...CHAM_DUT, terminatedOn: "2027-09-30" })` | Như UT_UC1.28_05 |
| UT_UC1.28_07 | Dữ liệu TC_UC1.28_16: `HĐ-2025-121` `valid`, ngày hợp lệ → đi P1; `countValidContracts("CB2026121")` → `1` | `terminateContract("HĐ-2025-121", CHAM_DUT)` | Kết quả bằng `{ noValidContractLeft: false }`; `countValidContracts` được gọi với `"CB2026121"` |
| UT_UC1.28_08 | Dữ liệu TC_UC1.28_07: như UT_UC1.28_01 nhưng `reason: "   "` | `terminateContract("HĐ-2025-120", { ...CHAM_DUT, reason: "   " })` | `rejects.toThrow` thông báo câu 2 (theo đặc tả); tham số thứ hai của `expect` là thông điệp giải thích khi test không đạt |

##### Tổng hợp kiểm thử đơn vị của thành viên

**a) Kết quả chạy Vitest**

```text
 ✓ UT_UC1.25_01 Test_CreateContract_NhanSuChuaHopDong_TaoThanhCong 2ms
 ✓ UT_UC1.25_02 Test_CreateContract_NhanSuKhongTonTai_BaoLoi 1ms
 ✓ UT_UC1.25_03 Test_CreateContract_NhanSuConHopDongHieuLuc_BaoLoi 0ms
 ✓ UT_UC1.25_04 Test_CreateContract_LoaiHopDongNgungSuDung_BaoLoi 0ms
 ✓ UT_UC1.25_05 Test_CreateContract_NgayHetHanTruocNgayHieuLuc_BaoLoi 0ms
 ✓ UT_UC1.25_06 Test_CreateContract_SoHopDongDaTonTai_BaoLoi 0ms
 × UT_UC1.25_07 Test_CreateContract_ThoiHanThieu1NgayDuoiToiThieu_BaoLoi 7ms
   → promise resolved "{ employeeId: 'CB2026101', …(4) }" instead of rejecting
 × UT_UC1.25_08 Test_CreateContract_NgayHieuLucTrungNgayHetHanHopDongCu_BaoLoi 1ms
   → promise resolved "{ employeeId: 'CB2026102', …(4) }" instead of rejecting
 ✓ UT_UC1.27_01 Test_UpdateContract_HopDongChuaHieuLuc_SuaThanhCong 1ms
 ✓ UT_UC1.27_02 Test_UpdateContract_KhongTimThayHopDong_BaoLoi 0ms
 ✓ UT_UC1.27_03 Test_UpdateContract_HopDongDangHieuLuc_BaoLoi 0ms
 ✓ UT_UC1.27_04 Test_UpdateContract_HopDongHieuLucTuHomNay_BaoLoi 0ms
 ✓ UT_UC1.27_05 Test_UpdateContract_NgayHieuLucMoiLaHomNay_BaoLoi 0ms
 ✓ UT_UC1.27_06 Test_UpdateContract_SoHopDongTrungHopDongKhac_BaoLoi 0ms
 × UT_UC1.27_07 Test_UpdateContract_NgayHetHanTruocNgayHieuLuc_BaoLoi 1ms
   → promise resolved "{ id: 'HĐ-2026-130', …(5) }" instead of rejecting
 ✓ UT_UC1.28_01 Test_TerminateContract_HopDongDuyNhat_ChamDutVaBaoHetHopDong 0ms
 ✓ UT_UC1.28_02 Test_TerminateContract_LyDoRong_BaoLoi 0ms
 ✓ UT_UC1.28_03 Test_TerminateContract_KhongTimThayHopDong_BaoLoi 0ms
 ✓ UT_UC1.28_04 Test_TerminateContract_HopDongChuaHieuLuc_BaoLoi 0ms
 ✓ UT_UC1.28_05 Test_TerminateContract_NgayChamDutTruocNgayHieuLuc_BaoLoi 0ms
 ✓ UT_UC1.28_06 Test_TerminateContract_NgayChamDutBangNgayHetHan_BaoLoi 0ms
 ✓ UT_UC1.28_07 Test_TerminateContract_ConHopDongKhac_KhongBaoHetHopDong 0ms
 × UT_UC1.28_08 Test_TerminateContract_LyDoChiCoKhoangTrang_BaoLoi 0ms
   → promise resolved "{ noValidContractLeft: true }" instead of rejecting
 Test Files  1 failed (1)
      Tests  4 failed | 19 passed (23)
   Duration  438ms
```

**b) Độ bao phủ trên mã rút gọn**

```text
------------------------|---------|----------|---------|---------
File                    | % Stmts | % Branch | % Funcs | % Lines
------------------------|---------|----------|---------|---------
contracts.service.ts    |     100 |      100 |     100 |     100
------------------------|---------|----------|---------|---------
```

Công cụ xác nhận bộ test đạt **100% câu lệnh (C1)** và **100% nhánh (C2)**, khớp với kết quả tính tay ở phần hộp trắng. C3 = 100% được bảo đảm vì các ca phủ điều kiện con ở phần hộp trắng (UT_UC1.25_02/03 cho 2a/2b, UT_UC1.27_03/04 cho 5a/5b, UT_UC1.28_05/06 cho 8a/8b) đều đã được cài thành test.

**c) Sai khác giữa mã rút gọn và đặc tả**

Các mã lỗi dưới đây ghi nhận hành vi của hàm rút gọn khi chạy với stub; chưa xác nhận lỗi trên HRMS.

| Mã lỗi (ca phát hiện) | Mô tả và nguyên nhân | Đề xuất sửa |
| :--- | :--- | :--- |
| BUG_UC1.25_01<br>(UT_UC1.25_07, dữ liệu TC_UC1.25_19) | Tạo được hợp đồng loại L1 có thời hạn **12 tháng − 1 ngày** (`2026-10-10` – `2027-10-08`). Đặc tả yêu cầu thời hạn nằm trong khoảng tối thiểu – tối đa của loại hợp đồng (L1: 12–36 tháng). *Nguyên nhân:* Câu 7 chỉ so sánh ngày hết hạn với ngày hiệu lực, không dùng thời hạn tối thiểu / tối đa của loại hợp đồng `type` (phần dòng dữ liệu cũng cho thấy `type` chỉ được dùng ở câu 5). | Câu 7 kiểm tra ngày hết hạn nằm trong khoảng thời hạn tối thiểu – tối đa (`minMonths`, `maxMonths`) của loại hợp đồng (đoạn mã đề xuất bên dưới) |
| BUG_UC1.25_02<br>(UT_UC1.25_08, dữ liệu TC_UC1.25_21) | Tạo được HĐ mới cho CB2026102 có Ngày hiệu lực `24/10/2026` **trùng** ngày hết hạn HĐ cũ `HĐ-2025-102`. Đặc tả RB5 yêu cầu Ngày hiệu lực sau Ngày kết thúc HĐ cũ. *Nguyên nhân:* hàm không tra HĐ cũ của nhân sự (không có lời gọi CSDL nào lấy HĐ trước). | Thêm truy vấn HĐ gần nhất của nhân sự và so sánh với Ngày hiệu lực trước câu 9 |
| BUG_UC1.27_01<br>(UT_UC1.27_07, dữ liệu TC_UC1.27_17) | Sửa được HĐ `HĐ-2026-130` thành Ngày hết hạn `20/10/2025` **trước** Ngày hiệu lực `20/10/2026`. Đặc tả RB5 yêu cầu Ngày hết hạn sau Ngày hiệu lực, thời hạn 12–36 tháng và không trùng HĐ trước. *Nguyên nhân:* `updateContract` không có bước kiểm tra thời gian nào ngoài câu 7 (Ngày hiệu lực so với hôm nay); `data.effectiveTo` không được dùng ở điều kiện nào. | Thêm sau câu 8 cùng kiểm tra thời gian như `createContract` đã sửa |
| BUG_UC1.28_01<br>(UT_UC1.28_08, dữ liệu TC_UC1.28_07) | Chấp nhận lý do chấm dứt **chỉ gồm khoảng trắng** và chấm dứt hợp đồng. Đặc tả yêu cầu lý do bắt buộc, không tính khoảng trắng hai đầu. *Nguyên nhân:* Câu 1 dùng `!data.reason`, chuỗi `"   "` vẫn là giá trị đúng. | Câu 1 kiểm tra thêm `!data.reason.trim()` |

*Đề xuất sửa* (chưa áp dụng vào mã rút gọn; `db.findPreviousContract` là hàm CSDL mới cần bổ sung):

```ts
// Ngày hết hạn của thời hạn n tháng: from + n tháng − 1 ngày (dạng "yyyy-mm-dd")
function endOfTerm(from, months) {
  const d = new Date(from + "T00:00:00Z");
  d.setUTCMonth(d.getUTCMonth() + months);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

// createContract – thay câu 7 (BUG_UC1.25_01, BUG_UC1.25_02)
const prev = await db.findPreviousContract(employeeId, null);           // HĐ gần nhất của nhân sự
if (data.effectiveTo < endOfTerm(data.effectiveFrom, type.minMonths) ||
    data.effectiveTo > endOfTerm(data.effectiveFrom, type.maxMonths) ||
    (prev && data.effectiveFrom <= (prev.terminatedOn ?? prev.effectiveTo)))
  throw new Error("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước");

// updateContract – thêm sau câu 8 (BUG_UC1.27_01), với loại HĐ và HĐ trước của chính HĐ đang sửa
const type = await db.findActiveContractType(data.contractTypeId ?? contract.contractTypeId);
const prev = await db.findPreviousContract(contract.employeeId, contractId);
// … cùng điều kiện như createContract ở trên …

// terminateContract – câu 1 (BUG_UC1.28_01)
if (!data.reason || !data.reason.trim())
  throw new Error("Lý do chấm dứt không được để trống");
```

Sau khi sửa cần chạy lại bộ kiểm thử đơn vị của phân hệ (kiểm thử hồi quy) và bổ sung ca đơn vị cho TC_UC1.25_20, TC_UC1.27_18–20.

**Tổng hợp kiểm thử đơn vị – Ngô Đức Nam Khánh (2351060452)**

| Use Case | Đơn vị (hàm) | Số test | Đạt | Không đạt | Bao phủ câu lệnh / nhánh |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1.25 Thêm mới hợp đồng lao động | `createContract()` | 8 | 6 | 2 | 100% / 100% |
| 1.27 Chỉnh sửa hợp đồng lao động chưa có hiệu lực | `updateContract()` | 7 | 6 | 1 | 100% / 100% |
| 1.28 Chấm dứt hợp đồng lao động trước hạn | `terminateContract()` | 8 | 7 | 1 | 100% / 100% |
| **Tổng** | | **23** | **19** | **4** | |

#### 9.5. Kiểm thử tự động

**Kiểm thử bằng Playwright:** 16 ca kiểm thử hộp đen, mỗi ca một `test(...)` mang đúng mã ca. Kết quả chạy thực tế: **7 đạt / 9 không đạt**.

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.28_01 | Chấm dứt HĐ "Chưa có hiệu lực" | HĐ: `HĐ-2026-123` ("Chưa có hiệu lực") | Không mở biểu mẫu; báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"; trạng thái HĐ không đổi. | `TC_UC1.28_01` (mục b) |
| TC_UC1.28_02 | Chấm dứt HĐ "Chờ gia hạn" | HĐ: `HĐ-2024-030` ("Chờ gia hạn") | Như TC_UC1.28_01. | `TC_UC1.28_02` (mục b) |
| TC_UC1.28_03 | Chấm dứt HĐ "Hết hiệu lực" | HĐ: `HĐ-2022-011` ("Hết hiệu lực") | Như TC_UC1.28_01. | `TC_UC1.28_03` (mục b) |
| TC_UC1.28_04 | Ngày chấm dứt để trống | Ngày chấm dứt: *(trống)* | Báo "Ngày chấm dứt trước hạn không được để trống"; không hiện hộp thoại; HĐ vẫn "Còn hiệu lực". | `TC_UC1.28_04` (mục b) |
| TC_UC1.28_05 | Ngày chấm dứt không có thật | Ngày chấm dứt: `31/09/2026` | Báo "Ngày chấm dứt trước hạn không hợp lệ"; không hiện hộp thoại; HĐ vẫn "Còn hiệu lực". | `TC_UC1.28_05` (mục b) |
| TC_UC1.28_06 | Lý do để trống | Lý do: *(trống)* | Báo "Lý do chấm dứt không được để trống"; không hiện hộp thoại; HĐ vẫn "Còn hiệu lực". | `TC_UC1.28_06` (mục b) |
| TC_UC1.28_07 | Lý do chỉ gồm khoảng trắng | Lý do: `"   "` (3 khoảng trắng) | Như TC_UC1.28_06. | `TC_UC1.28_07` (mục b) |
| TC_UC1.28_08 | Hủy ở hộp thoại xác nhận | Dữ liệu chuẩn | Hộp thoại đóng, không cập nhật; HĐ vẫn "Còn hiệu lực", không có ngày và lý do chấm dứt. | `TC_UC1.28_08` (mục b) |
| TC_UC1.28_09 | Ngày chấm dứt trước Ngày hiệu lực 1 ngày (min-) | Ngày chấm dứt: `30/09/2025` | Báo "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"; HĐ vẫn "Còn hiệu lực". | `TC_UC1.28_09` (mục b) |
| TC_UC1.28_10 | Ngày chấm dứt bằng Ngày hết hạn (max+) | Ngày chấm dứt: `30/09/2027` | Như TC_UC1.28_09. | `TC_UC1.28_10` (mục b) |
| TC_UC1.28_11 | Chấm dứt thành công – giá trị danh nghĩa | Dữ liệu chuẩn | Báo "Chấm dứt hợp đồng trước hạn thành công"; `HĐ-2025-120` chuyển "Hết hiệu lực", lưu Ngày chấm dứt `30/09/2026` và Lý do; trạng thái hợp đồng của CB2026120 cập nhật ("Chưa hợp đồng"); hiển thị thông báo xem xét UC 1.33 "Đánh dấu thôi việc nhân sự". | `TC_UC1.28_11` (mục b) |
| TC_UC1.28_12 | Chấm dứt đúng Ngày hiệu lực (min) | Ngày chấm dứt: `01/10/2025` | Như TC_UC1.28_11 (lưu Ngày chấm dứt `01/10/2025`). | `TC_UC1.28_12` (mục b) |
| TC_UC1.28_13 | Chấm dứt sau Ngày hiệu lực 1 ngày (min+) | Ngày chấm dứt: `02/10/2025` | Như TC_UC1.28_11 (lưu Ngày chấm dứt `02/10/2025`). | `TC_UC1.28_13` (mục b) |
| TC_UC1.28_14 | Chấm dứt trước Ngày hết hạn 2 ngày (max-) | Ngày chấm dứt: `28/09/2027` | Như TC_UC1.28_11 (lưu Ngày chấm dứt `28/09/2027`). | `TC_UC1.28_14` (mục b) |
| TC_UC1.28_15 | Chấm dứt trước Ngày hết hạn 1 ngày (max) | Ngày chấm dứt: `29/09/2027` | Như TC_UC1.28_11 (lưu Ngày chấm dứt `29/09/2027`). | `TC_UC1.28_15` (mục b) |
| TC_UC1.28_16 | Chấm dứt một trong hai HĐ đang áp dụng | HĐ: `HĐ-2025-121` (CB2026121 còn `HĐ-2026-122`); Ngày chấm dứt `30/09/2026`; Lý do `Nhân sự xin nghỉ việc theo nguyện vọng` | `HĐ-2025-121` chuyển "Hết hiệu lực", lưu ngày và lý do; `HĐ-2026-122` vẫn "Còn hiệu lực"; **không** hiển thị thông báo xem xét UC 1.33. | `TC_UC1.28_16` (mục b) |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.28: CHẤM DỨT HỢP ĐỒNG LAO ĐỘNG TRƯỚC HẠN (Ngô Đức Nam Khánh)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.28_01 … TC_UC1.28_16.
// sd() dời các ngày hợp lệ cùng số ngày chênh giữa ngày chạy và ngày mốc 09/10/2026.
import type { Page } from "@playwright/test";
import {
  contractRow,
  contractRowUi,
  ensureContractTypes,
  openContracts,
  sd,
  sdIso,
  setupStaff,
  staffContractStatus,
} from "./support/contracts";
import { expect, expectMessage, expectMessageSoft, loginTccb, test, typeDate } from "./support/fixtures";

const REASON = "Nhân sự xin nghỉ việc theo nguyện vọng";
/** Dữ liệu chuẩn: HĐ-2025-120 của CB2026120, Ngày chấm dứt 30/09/2026, Lý do, "Xác nhận". */
const STD = { contract: "HĐ-2025-120", date: "30/09/2026", reason: REASON };

const MSG = {
  onlyValid: "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực",
  dateEmpty: "Ngày chấm dứt trước hạn không được để trống",
  dateInvalid: "Ngày chấm dứt trước hạn không hợp lệ",
  reasonEmpty: "Lý do chấm dứt không được để trống",
  range: "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn",
  success: "Chấm dứt hợp đồng trước hạn thành công",
  uc133: "Đánh dấu thôi việc",
};

const OWNER: Record<string, string> = {
  "HĐ-2025-120": "CB2026120",
  "HĐ-2026-123": "CB2026122",
  "HĐ-2024-030": "CB2026021",
  "HĐ-2022-011": "CB2026010",
  "HĐ-2025-121": "CB2026121",
};

async function resetData() {
  await ensureContractTypes();
  await setupStaff("CB2026120", "Quách Văn An", "valid", [{ no: "HĐ-2025-120", from: "01/10/2025", to: "30/09/2027", status: "valid" }]);
  await setupStaff("CB2026122", "Lò Thị Bích", "not_effective", [{ no: "HĐ-2026-123", signed: "01/10/2026", from: "20/10/2026", to: "19/10/2028", status: "not_effective" }]);
  await setupStaff("CB2026021", "Mai Văn Sơn", "renewal_wait", [{ no: "HĐ-2024-030", from: "01/11/2024", to: "31/10/2026", status: "renewal_wait" }]);
  await setupStaff("CB2026010", "Tạ Thị Uyên", "expired", [{ no: "HĐ-2022-011", from: "01/01/2023", to: "31/12/2024", status: "expired" }]);
  await setupStaff("CB2026121", "Ninh Văn Cảnh", "valid", [
    { no: "HĐ-2025-121", from: "01/10/2025", to: "30/09/2027", status: "valid" },
    { no: "HĐ-2026-122", from: "01/01/2026", to: "31/12/2027", status: "valid" },
  ]);
}

const form = (page: Page) => page.getByRole("dialog", { name: "Chấm dứt hợp đồng trước hạn" });
const confirm = (page: Page) => page.getByRole("alertdialog", { name: "Xác nhận chấm dứt hợp đồng" });
const terminateBtn = (page: Page, no: string) => contractRowUi(page, no).getByRole("button", { name: "Chấm dứt trước hạn" });

/** Bước 1–2: mở tab Hợp đồng, nhấn "Chấm dứt trước hạn" trên dòng HĐ. */
async function openTerminate(page: Page, no: string) {
  await openContracts(page, OWNER[no]!);
  await expect(contractRowUi(page, no)).toBeVisible();
  await terminateBtn(page, no).click();
}

/** Bước 3: nhập Ngày chấm dứt, Lý do; nhấn "Xác nhận" trên biểu mẫu. */
async function fillAndSubmit(page: Page, date: string, reason: string) {
  await expect(form(page)).toBeVisible();
  await typeDate(form(page).locator('input[name="terminatedOn"]'), sd(date));
  await form(page).locator('textarea[name="reason"]').fill(reason);
  await form(page).getByRole("button", { name: "Xác nhận" }).click();
}

async function expectStillValid(no = STD.contract) {
  const r = await contractRow(no);
  expect([r.status, r.terminated_on, r.termination_reason], 'HĐ vẫn "Còn hiệu lực", không có ngày/lý do chấm dứt').toEqual(["valid", null, null]);
}

test.describe("UC 1.28 – Chấm dứt hợp đồng lao động trước hạn", () => {
  test.beforeEach(async ({ page }) => {
    await resetData(); // khôi phục HĐ về "Còn hiệu lực" trước mỗi ca
    await loginTccb(page);
  });

  for (const [id, title, no, status] of [
    ["TC_UC1.28_01", "Chấm dứt HĐ \"Chưa có hiệu lực\"", "HĐ-2026-123", "not_effective"],
    ["TC_UC1.28_02", "Chấm dứt HĐ \"Chờ gia hạn\"", "HĐ-2024-030", "renewal_wait"],
    ["TC_UC1.28_03", "Chấm dứt HĐ \"Hết hiệu lực\"", "HĐ-2022-011", "expired"],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openContracts(page, OWNER[no]!);
      await expect(contractRowUi(page, no)).toBeVisible();
      const btn = terminateBtn(page, no);
      if (await btn.count()) await btn.click();
      else test.info().annotations.push({ type: "Ghi chú", description: 'Dòng HĐ không có nút "Chấm dứt trước hạn"' });
      await expect(form(page), "không mở biểu mẫu").toBeHidden();
      await expectMessage(page, MSG.onlyValid);
      expect((await contractRow(no)).status, "trạng thái HĐ không đổi").toBe(status);
    });
  }

  const invalid: Array<[string, string, { date?: string; reason?: string }, string, boolean]> = [
    // [mã, tên, thay đổi, thông báo, lỗi phải báo trước hộp thoại xác nhận?]
    ["TC_UC1.28_04", "Ngày chấm dứt để trống", { date: "" }, MSG.dateEmpty, true],
    ["TC_UC1.28_05", "Ngày chấm dứt không có thật", { date: "31/09/2026" }, MSG.dateInvalid, true],
    ["TC_UC1.28_06", "Lý do để trống", { reason: "" }, MSG.reasonEmpty, true],
    ["TC_UC1.28_07", "Lý do chỉ gồm khoảng trắng", { reason: "   " }, MSG.reasonEmpty, true],
    ["TC_UC1.28_09", "Ngày chấm dứt trước Ngày hiệu lực 1 ngày (min-)", { date: "30/09/2025" }, MSG.range, false],
    ["TC_UC1.28_10", "Ngày chấm dứt bằng Ngày hết hạn (max+)", { date: "30/09/2027" }, MSG.range, false],
  ];
  for (const [id, title, change, message, beforeConfirm] of invalid) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openTerminate(page, STD.contract);
      await fillAndSubmit(page, change.date ?? STD.date, change.reason ?? STD.reason);
      if (beforeConfirm) {
        await expectMessage(page, message);
        await expect(confirm(page), "không hiện hộp thoại").toBeHidden();
      } else {
        // Lỗi thời hạn do hệ thống kiểm tra khi lưu – chọn "Xác nhận" ở hộp thoại
        if (await confirm(page).isVisible()) await confirm(page).getByRole("button", { name: "Xác nhận" }).click();
        await expectMessage(page, message);
      }
      await expectStillValid();
    });
  }

  test("TC_UC1.28_08 – Hủy ở hộp thoại xác nhận", async ({ page }) => {
    await openTerminate(page, STD.contract);
    await fillAndSubmit(page, STD.date, STD.reason);
    await expect(confirm(page)).toBeVisible();
    await confirm(page).getByRole("button", { name: "Hủy" }).click();
    await expect(confirm(page), "hộp thoại đóng").toBeHidden();
    await expectStillValid();
  });

  const ok: Array<[string, string, string]> = [
    ["TC_UC1.28_11", "Chấm dứt thành công – giá trị danh nghĩa", STD.date],
    ["TC_UC1.28_12", "Chấm dứt đúng Ngày hiệu lực (min)", "01/10/2025"],
    ["TC_UC1.28_13", "Chấm dứt sau Ngày hiệu lực 1 ngày (min+)", "02/10/2025"],
    ["TC_UC1.28_14", "Chấm dứt trước Ngày hết hạn 2 ngày (max-)", "28/09/2027"],
    ["TC_UC1.28_15", "Chấm dứt trước Ngày hết hạn 1 ngày (max)", "29/09/2027"],
  ];
  for (const [id, title, date] of ok) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openTerminate(page, STD.contract);
      await fillAndSubmit(page, date, STD.reason);
      await expect(confirm(page)).toBeVisible();
      await confirm(page).getByRole("button", { name: "Xác nhận" }).click();
      await expectMessageSoft(page, MSG.success);
      const r = await contractRow(STD.contract);
      expect(r.status, 'HĐ chuyển "Hết hiệu lực"').toBe("expired");
      expect(r.terminated_on, "lưu Ngày chấm dứt").toBe(sdIso(date));
      expect(r.termination_reason, "lưu Lý do").toBe(STD.reason);
      expect.soft((await staffContractStatus("CB2026120")).contract_status, 'nhân sự "Chưa hợp đồng"').toBe("none");
      // Thông báo xem xét UC 1.33 "Đánh dấu thôi việc nhân sự"
      await expect(page.getByRole("alertdialog").filter({ hasText: MSG.uc133 })).toBeVisible();
    });
  }

  test("TC_UC1.28_16 – Chấm dứt một trong hai HĐ đang áp dụng", async ({ page }) => {
    await openTerminate(page, "HĐ-2025-121");
    await fillAndSubmit(page, STD.date, STD.reason);
    await confirm(page).getByRole("button", { name: "Xác nhận" }).click();
    await expect.poll(async () => (await contractRow("HĐ-2025-121")).status).toBe("expired");
    const r = await contractRow("HĐ-2025-121");
    expect([r.terminated_on, r.termination_reason]).toEqual([sdIso(STD.date), STD.reason]);
    expect((await contractRow("HĐ-2026-122")).status, 'HĐ-2026-122 vẫn "Còn hiệu lực"').toBe("valid");
    await page.waitForTimeout(1500);
    await expect(page.getByRole("alertdialog").filter({ hasText: MSG.uc133 }), "không hiển thị thông báo xem xét UC 1.33").toHaveCount(0);
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.28_01 | Không đạt | 11.3 | Không thấy thông báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực". Hệ thống hiển thị: (không có thông báo nào) *Ghi chú:* Dòng HĐ không có nút "Chấm dứt trước hạn" |
| TC_UC1.28_02 | Không đạt | 12.2 | Không thấy thông báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực". Hệ thống hiển thị: (không có thông báo nào) *Ghi chú:* Dòng HĐ không có nút "Chấm dứt trước hạn" |
| TC_UC1.28_03 | Không đạt | 12.7 | Không thấy thông báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực". Hệ thống hiển thị: (không có thông báo nào) *Ghi chú:* Dòng HĐ không có nút "Chấm dứt trước hạn" |
| TC_UC1.28_04 | Đạt | 5.8 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.28_05 | Không đạt | 12.8 | Không thấy thông báo "Ngày chấm dứt trước hạn không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.28_06 | Đạt | 6.8 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.28_07 | Đạt | 5.2 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.28_08 | Đạt | 5.4 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.28_09 | Đạt | 5.7 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.28_10 | Đạt | 5.7 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.28_11 | Không đạt | 12.6 | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") |
| TC_UC1.28_12 | Không đạt | 13.8 | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") |
| TC_UC1.28_13 | Không đạt | 14.1 | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") |
| TC_UC1.28_14 | Không đạt | 13.7 | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") |
| TC_UC1.28_15 | Không đạt | 13.3 | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") |
| TC_UC1.28_16 | Đạt | 7.9 | Hệ thống cho kết quả đúng như mong đợi. |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✘  146 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_01 – Chấm dứt HĐ "Chưa có hiệu lực" (11.3s)
  ✘  147 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_02 – Chấm dứt HĐ "Chờ gia hạn" (12.2s)
  ✘  148 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_03 – Chấm dứt HĐ "Hết hiệu lực" (12.7s)
  ✓  149 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_04 – Ngày chấm dứt để trống (5.8s)
  ✘  150 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_05 – Ngày chấm dứt không có thật (12.8s)
  ✓  151 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_06 – Lý do để trống (6.8s)
  ✓  152 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_07 – Lý do chỉ gồm khoảng trắng (5.2s)
  ✓  153 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_09 – Ngày chấm dứt trước Ngày hiệu lực 1 ngày (min-) (5.7s)
  ✓  154 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_10 – Ngày chấm dứt bằng Ngày hết hạn (max+) (5.7s)
  ✓  155 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_08 – Hủy ở hộp thoại xác nhận (5.4s)
  ✘  156 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_11 – Chấm dứt thành công – giá trị danh nghĩa (12.6s)
  ✘  157 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_12 – Chấm dứt đúng Ngày hiệu lực (min) (13.8s)
  ✘  158 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_13 – Chấm dứt sau Ngày hiệu lực 1 ngày (min+) (14.1s)
  ✘  159 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_14 – Chấm dứt trước Ngày hết hạn 2 ngày (max-) (13.7s)
  ✘  160 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_15 – Chấm dứt trước Ngày hết hạn 1 ngày (max) (13.3s)
  ✓  161 UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_16 – Chấm dứt một trong hai HĐ đang áp dụng (7.9s)
```

**Nhận xét – lỗi phát hiện**

- **TC_UC1.28_01 – 03:** dòng HĐ không "Còn hiệu lực" không có nút "Chấm dứt trước hạn" nên không có thông báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" (hệ thống ẩn chức năng thay vì báo).
- **TC_UC1.28_05:** ngày không có thật bị trình duyệt chặn (thông báo tiếng Anh).
- **TC_UC1.28_11 – 15:** HĐ chuyển "Hết hiệu lực", lưu đúng ngày và lý do, có thông báo xem xét UC 1.33; nhưng thông báo là "Đã chấm dứt hợp đồng trước hạn" (đặc tả: "Chấm dứt hợp đồng trước hạn thành công") và trạng thái hợp đồng của nhân sự là "Hết hiệu lực" thay cho "Chưa hợp đồng".

## Ngô Quang Tùng (2351170631)

### 10. Tìm kiếm hồ sơ nhân sự (UC 1.29)

#### 10.1. Đặc tả chức năng

**a) Mục đích và phạm vi**

- *Mục đích:* giúp Phòng TCCB, Phòng TCKT tra cứu nhanh một hoặc vài hồ sơ nhân sự bằng một từ khóa, làm điểm vào cho các thao tác khác trên hồ sơ (xem, sửa, ký hợp đồng – UC 1.25, đánh dấu thôi việc – UC 1.33).
- *Người dùng:* Phòng TCCB, Phòng TCKT (đã đăng nhập).
- *Phạm vi:* chỉ **đọc** dữ liệu, không thay đổi hồ sơ. Tìm trên mọi hồ sơ trong phạm vi đơn vị đã chọn, **kể cả hồ sơ "Đã thôi việc"**. Kết quả hiển thị trên danh sách có phân trang với các cột Mã, Họ tên, CCCD, Giới tính, Địa chỉ, SĐT liên hệ, Chức danh khoa học, Đơn vị công tác, Chức vụ đơn vị, Trạng thái công việc, Trạng thái hợp đồng.
- *Cách dùng:* chọn menu "Quản lý Hồ sơ" (hệ thống hiển thị toàn bộ danh sách hồ sơ) → chọn đơn vị ở bộ lọc (hoặc để "Tất cả đơn vị") → gõ từ khóa vào ô tìm kiếm; kết quả cập nhật ngay khi gõ, không cần nhấn Enter.

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử và khớp với hàm xử lý `searchEmployees(keyword, orgUnitId)`; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Từ khóa tìm kiếm | Chuỗi ký tự, gõ vào ô tìm kiếm | Có (để tìm kiếm) | Chuỗi bất kỳ. Hồ sơ khớp khi **Họ tên chứa từ khóa** (một phần hoặc toàn bộ, **không phân biệt chữ hoa / chữ thường**) hoặc **từ khóa trùng toàn bộ Mã cán bộ** *(giả định: phiên bản hiện tại chỉ so khớp Họ tên và Mã cán bộ, đúng như hàm `searchEmployees`)* | – (không giới hạn độ dài) | – | Để trống: "Vui lòng nhập từ khóa tìm kiếm" *(giả định)*; không có hồ sơ khớp: "Không tìm thấy hồ sơ phù hợp." |
| X2 | Đơn vị công tác (bộ lọc) | Danh sách chọn | Không | "Tất cả đơn vị" (mặc định) hoặc một đơn vị có trên cây tổ chức *(giả định, ứng với tham số `orgUnitId`)* | – | Chỉ hồ sơ thuộc đơn vị đã chọn mới được so khớp | – |
| X3 | Người thực hiện | Lấy từ phiên đăng nhập, không nhập | – | Phòng TCCB hoặc Phòng TCKT | – | Hai vai trò nhận cùng kết quả với cùng từ khóa *(giả định: đặc tả không phân quyền theo dữ liệu)* | – |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 | Mỗi khi nội dung ô tìm kiếm thay đổi, hệ thống kiểm tra X1 **trước**: rỗng thì báo "Vui lòng nhập từ khóa tìm kiếm", không thực hiện tìm kiếm, danh sách giữ nguyên toàn bộ hồ sơ như khi mới mở màn hình. |
| RB2 | X1 ↔ X2 ↔ CSDL | X1 có dữ liệu thì hệ thống lấy các hồ sơ thuộc đơn vị X2 (hoặc mọi hồ sơ nếu X2 = "Tất cả đơn vị") rồi giữ lại hồ sơ có Họ tên chứa X1 hoặc Mã cán bộ trùng X1. |
| RB3 | Kết quả ↔ thông báo | Danh sách kết quả rỗng khi và chỉ khi hiển thị "Không tìm thấy hồ sơ phù hợp.". |
| RB4 | Kết quả ↔ trang | Kết quả mới luôn hiển thị từ trang 1 *(giả định)*. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Từ khóa rỗng | "Vui lòng nhập từ khóa tìm kiếm"; danh sách vẫn hiển thị toàn bộ hồ sơ | Không thay đổi (chỉ đọc) |
| Từ khóa khớp ít nhất 1 hồ sơ trong đơn vị đã chọn | Danh sách có phân trang chỉ gồm các hồ sơ khớp, đủ 11 cột ở mục a | Không thay đổi |
| Từ khóa không khớp hồ sơ nào trong đơn vị đã chọn (kể cả khi đơn vị chưa có hồ sơ) | Danh sách rỗng, "Không tìm thấy hồ sơ phù hợp." | Không thay đổi |

#### 10.2. Kiểm thử hộp đen

*Cách làm:* xét lần lượt từng biến X1–X3 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (khớp Họ tên / khớp Mã / không khớp / để trống…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài / khoảng giá trị nếu có; (4) **bảng quyết định của biến**, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**.

*CSDL mẫu dùng cho mọi ca* (dùng chung với UC 1.33):

| Mã cán bộ | Họ tên | CCCD | Đơn vị công tác | Trạng thái công việc | Trạng thái hợp đồng | Chức vụ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| CB2025101 | Nguyễn Văn An | 001080034501 | Khoa CNTT | Đang công tác | Còn hiệu lực | Trưởng khoa |
| CB2025102 | Trần Minh Đức | 001082034502 | Khoa CNTT | Đang công tác | Chờ gia hạn | – |
| CB2025103 | Lê Văn Cường | 034088034567 | Khoa Kinh tế | Đang công tác | Còn hiệu lực | – |
| CB2025104 | Phạm Thị Dung | 001095034504 | Khoa Kinh tế | Đang chờ xét | Chưa hợp đồng | – |
| CB2025105 | Nguyễn Thị Hoa | 001079034505 | Khoa Kinh tế | Đã thôi việc | Hết hiệu lực | – |
| CB2025107 | Lê Hoàng Long | 001085034507 | Bộ môn Tin học | Đang công tác | Còn hiệu lực | – |
| CB2025108 | Vũ Thị Mai | 001090034508 | Bộ môn Tin học | Đang công tác | Hết hiệu lực | – |

Khoa Môi trường có trên cây tổ chức nhưng chưa có hồ sơ nào. Tổng cộng 7 hồ sơ.

**a) Xét biến X1 – Từ khóa tìm kiếm**

*Ràng buộc:* bắt buộc để tìm kiếm; khớp khi Họ tên chứa từ khóa (không phân biệt chữ hoa / chữ thường) hoặc từ khóa trùng toàn bộ Mã cán bộ; không giới hạn độ dài.

*Phân vùng tương đương* (theo nội dung, so với CSDL mẫu):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | Một phần hoặc toàn bộ Họ tên của ít nhất một hồ sơ, viết đúng chữ hoa / chữ thường | Có | `Nguyễn Văn An`; `Nguyễn` | Các hồ sơ có Họ tên chứa từ khóa |
| X1-V2 | Một phần Họ tên nhưng viết khác chữ hoa / chữ thường | Có | `nguyễn` | Như X1-V1 (không phân biệt hoa thường) |
| X1-V3 | Trùng toàn bộ Mã cán bộ của một hồ sơ (Họ tên không chứa chuỗi này) | Có | `CB2025103` | Đúng hồ sơ có mã đó |
| X1-V4 | Có dữ liệu nhưng không nằm trong Họ tên nào (không phân biệt hoa thường), không trùng Mã nào | Có (không có kết quả) | `Trịnh Xuân Quang` | "Không tìm thấy hồ sơ phù hợp." |
| X1-N1 | Để trống | Không | *(rỗng)* | "Vui lòng nhập từ khóa tìm kiếm" |

*Giá trị biên:* không có – đặc tả không giới hạn độ dài từ khóa (không có `min`, `max`), và "khớp / không khớp" là tập không có thứ tự. Ranh giới "độ dài 0" chính là vùng X1-N1.

*Bảng quyết định của biến X1:*

- **C1:** Từ khóa có dữ liệu. **C2:** Họ tên của ít nhất một hồ sơ chứa từ khóa (không phân biệt hoa thường) hoặc từ khóa trùng một Mã cán bộ.
- **A1:** Báo "Vui lòng nhập từ khóa tìm kiếm", giữ toàn bộ danh sách. **A2:** Danh sách rỗng, "Không tìm thấy hồ sơ phù hợp.". **A3:** Hiển thị các hồ sơ khớp.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X1-N1 | X1-V4 | X1-V1 (`Nguyễn Văn An`, `Nguyễn`), X1-V2, X1-V3 |
| Số giá trị | 1 | 1 | 4 |

*Kiểm tra đầy đủ:* R1 = 2, R2 = 1, R3 = 1 → 4 = 2².

*Kết luận biến X1:* Chốt: **5 vùng** (4 hợp lệ – trong đó X1-V4 hợp lệ nhưng không có kết quả – và 1 không hợp lệ); **0 giá trị biên** (độ dài 0 trùng vùng X1-N1); 3 luật → **6 giá trị kiểm thử** (1 không hợp lệ, 1 hợp lệ nhưng không có kết quả, 4 hợp lệ có kết quả).

**b) Xét biến X2 – Đơn vị công tác (bộ lọc)**

*Ràng buộc:* không bắt buộc; "Tất cả đơn vị" hoặc một đơn vị trên cây tổ chức; chỉ hồ sơ thuộc đơn vị đã chọn được so khớp.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X2-V1 | "Tất cả đơn vị" (mặc định) | Có | *(Tất cả đơn vị)* | So khớp trên cả 7 hồ sơ |
| X2-V2 | Một đơn vị đang có hồ sơ | Có | `Khoa CNTT` | Chỉ so khớp trên hồ sơ của Khoa CNTT (CB2025101, CB2025102) |
| X2-V3 | Một đơn vị chưa có hồ sơ nào | Có (không có kết quả) | `Khoa Môi trường` | "Không tìm thấy hồ sơ phù hợp." với mọi từ khóa có dữ liệu |

*Giá trị biên:* không có – danh sách đơn vị không có thứ tự.

*Kết luận biến X2:* Chốt: **3 vùng** (3 hợp lệ – X2-V3 không có kết quả – 0 không hợp lệ); **0 giá trị biên**; không cần bảng quyết định riêng (mỗi vùng một đầu ra) → **3 giá trị kiểm thử**.

**c) Xét biến X3 – Người thực hiện**

*Ràng buộc:* Phòng TCCB hoặc Phòng TCKT; hai vai trò nhận cùng kết quả. *Phân vùng:* X3-V1 Phòng TCCB; X3-V2 Phòng TCKT (đều hợp lệ). *Giá trị biên:* không có (tập không có thứ tự).

*Kết luận biến X3:* Chốt: **2 vùng** (2 hợp lệ, 0 không hợp lệ); **0 giá trị biên** → **2 giá trị kiểm thử**.

**d) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ / cho kết quả" theo thứ tự kiểm tra RB1–RB2.

- **C1:** Từ khóa có dữ liệu (X1 không thuộc X1-N1). **C2:** Có ít nhất một hồ sơ **thuộc đơn vị X2** khớp từ khóa X1 (X1-V1, V2, V3 kết hợp với X2-V1, V2).
- **A1:** Báo "Vui lòng nhập từ khóa tìm kiếm", danh sách giữ toàn bộ 7 hồ sơ. **A2:** Danh sách rỗng, "Không tìm thấy hồ sơ phù hợp.". **A3:** Hiển thị đúng các hồ sơ khớp, đủ 11 cột, có phân trang.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử (từ mục a–c) | X1-N1 | X1-V4 (với X2-V1); X2-V3 (với X1-V1) | các giá trị hợp lệ của X1, X2, X3 |
| Số ca kiểm thử | 1 | 2 | 4 |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2².

*Số ca của luật R2:* hai nguyên nhân khác nhau làm C2 Sai – từ khóa không khớp ai (X1-V4) và đơn vị không có hồ sơ (X2-V3) – nên mỗi nguyên nhân 1 ca: **2** ca.

*Số ca của luật R3 (có kết quả):* X1 không có giá trị biên nên không có ca "chạy biên"; mỗi giá trị hợp lệ có kết quả của X1, X2, X3 phải xuất hiện ít nhất một lần (mỗi giá trị hợp lệ xuất hiện ít nhất một lần; một ca có thể đổi hai biến so với ca danh nghĩa vì không có biến nào chạy biên):

- 1 ca danh nghĩa: X1-V1 `Nguyễn Văn An`, X2-V1 Tất cả đơn vị, X3-V1 Phòng TCCB.
- 1 ca dùng X1 một phần Họ tên `Nguyễn` và X2-V2 `Khoa CNTT` (để thấy bộ lọc loại hồ sơ CB2025105 ở Khoa Kinh tế).
- 1 ca dùng X1-V2 `nguyễn` (Tất cả đơn vị).
- 1 ca dùng X1-V3 `CB2025103` và X3-V2 Phòng TCKT.
- R3 = 1 + 1 + 1 + 1 = **4** ca.

*Kết luận:* bảng quyết định có 3 luật, suy ra **1 + 2 + 4 = 7 ca kiểm thử** (1 ca báo lỗi, 2 ca không tìm thấy, 4 ca có kết quả).

**e) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* CSDL mẫu ở đầu mục; mặc định đăng nhập Phòng TCCB, bộ lọc "Tất cả đơn vị". Mỗi ca chỉ đổi những giá trị ghi ở cột Dữ liệu.

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.29_01** | Từ khóa để trống | R1 – X1-N1 | 1. Đăng nhập Phòng TCCB, chọn menu "Quản lý Hồ sơ".<br>2. Gõ một ký tự vào ô tìm kiếm rồi xóa hết.<br>3. Quan sát danh sách. | Từ khóa: *(rỗng)*; Đơn vị: Tất cả đơn vị | Báo "Vui lòng nhập từ khóa tìm kiếm"; danh sách vẫn hiển thị đủ 7 hồ sơ, kể cả CB2025105 "Đã thôi việc". |
| **TC_UC1.29_02** | Từ khóa không khớp hồ sơ nào | R2 – X1-V4 | 1. Như TC_UC1.29_01 bước 1.<br>2. Gõ từ khóa vào ô tìm kiếm (không nhấn Enter).<br>3. Quan sát danh sách. | Từ khóa: `Trịnh Xuân Quang`; Đơn vị: Tất cả đơn vị | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." |
| **TC_UC1.29_03** | Đơn vị chưa có hồ sơ nào | R2 – X2-V3 | 1. Như TC_UC1.29_01 bước 1.<br>2. Chọn đơn vị ở bộ lọc.<br>3. Gõ từ khóa, quan sát danh sách. | Đơn vị: `Khoa Môi trường`; Từ khóa: `Nguyễn` | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." (dù toàn trường có hồ sơ họ Nguyễn). |
| **TC_UC1.29_04** | Tìm theo họ tên đầy đủ – danh nghĩa | R3 – X1-V1, X2-V1, X3-V1 | Như TC_UC1.29_02. | Từ khóa: `Nguyễn Văn An`; Đơn vị: Tất cả đơn vị | Hiển thị đúng 1 hồ sơ CB2025101 Nguyễn Văn An, đủ 11 cột; danh sách cập nhật ngay khi gõ. |
| **TC_UC1.29_05** | Tìm một phần họ tên trong một đơn vị | R3 – X1-V1, X2-V2 | Như TC_UC1.29_03. | Đơn vị: `Khoa CNTT`; Từ khóa: `Nguyễn` | Hiển thị đúng 1 hồ sơ CB2025101; không hiện CB2025105 Nguyễn Thị Hoa (thuộc Khoa Kinh tế). |
| **TC_UC1.29_06** | Từ khóa viết thường, khác chữ hoa trong họ tên | R3 – X1-V2 | Như TC_UC1.29_02. | Từ khóa: `nguyễn`; Đơn vị: Tất cả đơn vị | Hiển thị 2 hồ sơ CB2025101 Nguyễn Văn An và CB2025105 Nguyễn Thị Hoa ("Đã thôi việc" vẫn được tìm thấy). |
| **TC_UC1.29_07** | Phòng TCKT tìm theo mã cán bộ | R3 – X1-V3, X3-V2 | 1. Đăng nhập Phòng TCKT, chọn menu "Quản lý Hồ sơ".<br>2. Gõ từ khóa, quan sát danh sách. | Từ khóa: `CB2025103`; Đơn vị: Tất cả đơn vị | Hiển thị đúng 1 hồ sơ CB2025103 Lê Văn Cường. |

#### 10.3. Kiểm thử hộp trắng

*Quy ước:* `db.xxx()` là hàm truy vấn CSDL, mỗi lời gọi là 1 câu lệnh; các câu lệnh tuần tự liền nhau được gộp thành một đỉnh; mọi `throw` / `return` nối về đỉnh `end`. Số đỉnh N tính cả `start` và `end`.

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `searchEmployees(keyword, orgUnitId)` – tìm hồ sơ theo họ tên hoặc mã cán bộ trong một đơn vị. Điểm cuối API tham chiếu: `GET /api/employees`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function searchEmployees(keyword, orgUnitId) {
  if (!keyword)                                                    // 1
    throw new Error("Vui lòng nhập từ khóa tìm kiếm");             // 2
  const employees = await db.findEmployees(orgUnitId);             // 3
  const result = [];                                               // 4
  for (const emp of employees) {                                   // 5
    if (emp.fullName.includes(keyword) || emp.staffCode === keyword) // 6
      result.push(emp);                                            // 7
  }
  return { total: result.length, items: result };                  // 8
}
```

*Tiền đề của hàm `searchEmployees`:* thiết lập dữ liệu trả về của `db.findEmployees` như sau: Khoa CNTT có CB2025101 "Nguyễn Văn An", CB2025102 "Trần Minh Đức" (`db.findEmployees` trả về theo thứ tự này); Khoa Kinh tế có CB2025103 "Lê Văn Cường", CB2025104 "Phạm Thị Dung", CB2025105 "Nguyễn Thị Hoa"; Khoa Môi trường chưa có hồ sơ nào.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: không nhập từ khóa"| n2[2]
    n1 -->|"S: có từ khóa"| n34["3,4"]
    n34 --> n5{5}
    n5 -->|"Đ: còn hồ sơ"| n6{6}
    n5 -->|"S: hết hồ sơ"| n8[8]
    n6 -->|"Đ: khớp tên hoặc mã"| n7[7]
    n6 -->|"S: không khớp"| n5
    n7 --> n5
    n2 --> E(((end)))
    n8 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* lệnh `throw` (câu 2) và lệnh `return` (câu 8) nằm trên hai nhánh khác nhau của câu 1 nên cần 2 đường. WB_UC1.29_01 cho 1 Sai (có từ khóa) và chọn Khoa CNTT (2 hồ sơ): CB2025101 khớp "Nguyễn" nên 6 Đúng, phủ câu 7; CB2025102 không khớp. WB_UC1.29_02 cho 1 Đúng (từ khóa rỗng). Đầu ra mong đợi là giá trị `return` / thông báo `throw` ở cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.29_01 | start → 1 → 3 → 4 → 5 → 6 → 7 → 5 → 6 → 5 → 8 → end | `keyword` = "Nguyễn", `orgUnitId` = Khoa CNTT (CB2025101, CB2025102) | `{ total: 1, items: [CB2025101] }` | Đúng như mong đợi |
| WB_UC1.29_02 | start → 1 → 2 → end | `keyword` = "", `orgUnitId` = Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi |

**Độ bao phủ C1 = 8/8 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.29_01, WB_UC1.29_02}** (2 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* WB_UC1.29_01 đã cho câu 5 và câu 6 nhận cả Đúng lẫn Sai (vòng lặp chạy 2 lần, một hồ sơ khớp, một hồ sơ không khớp), WB_UC1.29_02 cho câu 1 Đúng. Để đủ V(G) = 4 đường cơ sở, thêm WB_UC1.29_03 (đơn vị không có hồ sơ – câu 5 Sai ngay lần đầu) và WB_UC1.29_04 (không hồ sơ nào khớp – câu 7 không chạy).

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 1 | `!keyword` | WB_UC1.29_02 | WB_UC1.29_01, 03, 04 |
| 5 | còn hồ sơ trong `employees` | WB_UC1.29_01, 04 | WB_UC1.29_01, 03, 04 |
| 6 | `emp.fullName.includes(keyword) \|\| emp.staffCode === keyword` | WB_UC1.29_01 | WB_UC1.29_01, 04 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.29_01 | start → 1 → 3 → 4 → 5 → 6 → 7 → 5 → 6 → 5 → 8 → end | `keyword` = "Nguyễn", `orgUnitId` = Khoa CNTT | `{ total: 1, items: [CB2025101] }` | Đúng như mong đợi |
| WB_UC1.29_02 | start → 1 → 2 → end | `keyword` = "", `orgUnitId` = Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi |
| WB_UC1.29_03 | start → 1 → 3 → 4 → 5 → 8 → end | `keyword` = "Nguyễn", `orgUnitId` = Khoa Môi trường (0 hồ sơ) | `{ total: 0, items: [] }` (giao diện báo "Không tìm thấy hồ sơ phù hợp.") | Đúng như mong đợi |
| WB_UC1.29_04 | start → 1 → 3 → 4 → 5 → 6 → 5 → 6 → 5 → 8 → end | `keyword` = "Trịnh Xuân Quang", `orgUnitId` = Khoa CNTT | `{ total: 0, items: [] }` (cả hai hồ sơ không khớp tên, không khớp mã) | Đúng như mong đợi |

**Độ bao phủ C2 = 6/6 nhánh = 100%** (4 ca ứng với 4 đường cơ sở).

*Kết luận C2:* bộ ca **{WB_UC1.29_01, WB_UC1.29_02, WB_UC1.29_03, WB_UC1.29_04}** (4 ca) đạt C2 = 100% và phủ đủ 4 đường cơ sở (riêng {WB_UC1.29_01, WB_UC1.29_02} đã đủ 6/6 nhánh).

*Độ phức tạp cyclomatic* (trên đồ thị mục b): N = 9 đỉnh (start, 1, 2, "3,4", 5, 6, 7, 8, end), E = 11 cạnh → **V(G) = E − N + 2 = 11 − 9 + 2 = 4**; đối chiếu: 3 điểm quyết định (1, 5, 6) + 1 = 4.

*Các đường cơ sở* (mỗi đường có ít nhất một cạnh mới so với các đường trước):

| Đường cơ sở | Đường đi | Cạnh mới | Ca |
|---|---|---|---|
| B1 | start → 1 → 2 → end | start→1, 1→2, 2→end | WB_UC1.29_02 |
| B2 | start → 1 → 3 → 4 → 5 → 8 → end | 1→"3,4", "3,4"→5, 5→8, 8→end | WB_UC1.29_03 |
| B3 | start → 1 → 3 → 4 → 5 → 6 → 5 → 6 → 5 → 8 → end | 5→6, 6→5 | WB_UC1.29_04 |
| B4 | start → 1 → 3 → 4 → 5 → 6 → 7 → 5 → 6 → 5 → 8 → end | 6→7, 7→5 | WB_UC1.29_01 |

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 6 tách thành **6a** `emp.fullName.includes(keyword)` và **6b** `emp.staffCode === keyword`; với `||`, 6a Đúng thì sang câu 7 luôn, không xét 6b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|Đ| n2[2]
    n1 -->|S| n34["3,4"]
    n34 --> n5{5}
    n5 -->|Đ| n6a{"6a: tên chứa từ khóa"}
    n5 -->|S| n8[8]
    n6a -->|Đ| n7[7]
    n6a -->|S| n6b{"6b: mã = từ khóa"}
    n6b -->|Đ| n7
    n6b -->|S| n5
    n7 --> n5
    n2 --> E(((end)))
    n8 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* với `||`, 6b chỉ được xét khi 6a Sai. WB_UC1.29_01 cho 6a Đúng (CB2025101) và 6a Sai, 6b Sai (CB2025102); cần thêm WB_UC1.29_05 tìm theo đúng mã cán bộ (tên không chứa từ khóa) để 6b Đúng.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 1 | `!keyword` | WB_UC1.29_02 | WB_UC1.29_01, 05 |
| 5 | còn hồ sơ trong `employees` | WB_UC1.29_01, 05 | WB_UC1.29_01, 05 |
| 6a | `emp.fullName.includes(keyword)` | WB_UC1.29_01 | WB_UC1.29_01, 05 |
| 6b | `emp.staffCode === keyword` | WB_UC1.29_05 | WB_UC1.29_01, 05 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.29_01 | start → 1 → 3 → 4 → 5 → 6a → 7 → 5 → 6a → 6b → 5 → 8 → end | `keyword` = "Nguyễn", `orgUnitId` = Khoa CNTT | `{ total: 1, items: [CB2025101] }` | Đúng như mong đợi |
| WB_UC1.29_02 | start → 1 → 2 → end | `keyword` = "", `orgUnitId` = Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi |
| WB_UC1.29_05 | start → 1 → 3 → 4 → 5 → 6a → 6b → 5 → 6a → 6b → 7 → 5 → 8 → end | `keyword` = "CB2025102" (mã của Trần Minh Đức), `orgUnitId` = Khoa CNTT | `{ total: 1, items: [CB2025102] }` (khớp theo mã cán bộ) | Đúng như mong đợi |

**Độ bao phủ C3 = 8/8 giá trị điều kiện con = 100%** (1, 5, 6a, 6b đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.29_01, WB_UC1.29_02, WB_UC1.29_05}** (3 ca) đạt C3 = 100%.

**g) Kiểm thử vòng lặp (`for` ở câu 5)**

Số lần lặp = số hồ sơ của đơn vị `orgUnitId`. Giả thiết một bộ môn có tối đa **n = 5** nhân sự, k = 3. CSDL mẫu không có đơn vị đủ 0…6 hồ sơ họ Nguyễn nên các ca vòng lặp dùng đơn vị giả lập (dữ liệu bổ sung từ hộp trắng). Mọi ca dùng `keyword` = "Nguyễn" và mọi hồ sơ trong đơn vị đều mang họ Nguyễn (câu 6 luôn Đúng); ký hiệu `(6, 7, 5)×m` là thân vòng lặp chạy m lần.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| tcl0 | 1, 3, 4, 5, 8 | Đơn vị có 0 hồ sơ | `{ total: 0, items: [] }` | Đúng như mong đợi |
| tcl1 | 1, 3, 4, 5, 6, 7, 5, 8 | Đơn vị có 1 hồ sơ | `total = 1` | Đúng như mong đợi |
| tcl2 | 1, 3, 4, 5, (6, 7, 5)×2, 8 | Đơn vị có 2 hồ sơ | `total = 2` | Đúng như mong đợi |
| tclk (k = 3) | 1, 3, 4, 5, (6, 7, 5)×3, 8 | Đơn vị có 3 hồ sơ | `total = 3` | Đúng như mong đợi |
| tcl(n−1) | 1, 3, 4, 5, (6, 7, 5)×4, 8 | Đơn vị có 4 hồ sơ | `total = 4` | Đúng như mong đợi |
| tcln | 1, 3, 4, 5, (6, 7, 5)×5, 8 | Đơn vị có 5 hồ sơ | `total = 5` | Đúng như mong đợi |
| tcl(n+1) | 1, 3, 4, 5, (6, 7, 5)×6, 8 | Đơn vị có 6 hồ sơ | `total = 6` (mã không giới hạn số hồ sơ) | Đúng như mong đợi |

*Kết luận vòng lặp:* bộ 7 ca **{tcl0, tcl1, tcl2, tclk, tcl(n−1), tcln, tcl(n+1)}** cho vòng lặp câu 5 chạy 0, 1, 2, 3, 4, 5, 6 lần, đều cho `total` đúng bằng số hồ sơ khớp.

**h) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `keyword`, `orgUnitId`; đỉnh `if` và đỉnh điều kiện của vòng lặp là đỉnh `Null` (không def, không c-use), biến trong điều kiện ghi ở p-use của cạnh ra. Câu 5 `for (const emp of employees)` làm hai việc nên tách thành hai đỉnh: đỉnh 6 kiểm tra "còn phần tử trong `employees`" (Null) và đỉnh 7 gán phần tử kế tiếp cho `emp` (def `emp`, c-use `employees`). `result.push(emp)` vừa dùng vừa thay đổi `result` nên ghi `result` ở cả def và c-use. Đỉnh kết thúc là 3 (`throw`) và 10 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `keyword`, `orgUnitId` – def tham số |
| 2 | `if (!keyword)` (câu 1) |
| 3 | `throw new Error("Vui lòng nhập từ khóa tìm kiếm")` (câu 2) |
| 4 | `const employees = await db.findEmployees(orgUnitId)` (câu 3) |
| 5 | `const result = []` (câu 4) |
| 6 | `for (… of employees)` – còn phần tử? (câu 5) |
| 7 | `emp` = phần tử kế tiếp của `employees` (câu 5) |
| 8 | `if (emp.fullName.includes(keyword) \|\| emp.staffCode === keyword)` (câu 6) |
| 9 | `result.push(emp)` (câu 7) |
| 10 | `return { total: result.length, items: result }` (câu 8) |

```mermaid
flowchart TD
    n1["1: keyword, orgUnitId"] --> n2{"2: Null"}
    n2 -->|"!keyword"| n3(["3: throw"])
    n2 -->|"~(!keyword)"| n4["4: employees = findEmployees(orgUnitId)"]
    n4 --> n5["5: result = []"]
    n5 --> n6{"6: Null"}
    n6 -->|"còn phần tử trong employees"| n7["7: emp = phần tử kế tiếp"]
    n6 -->|"~(còn phần tử)"| n10(["10: return {total, items}"])
    n7 --> n8{"8: Null"}
    n8 -->|"tên chứa keyword OR mã = keyword"| n9["9: result.push(emp)"]
    n8 -->|"~(tên chứa keyword OR mã = keyword)"| n6
    n9 --> n6
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {keyword, orgUnitId} | {} |
| 2 | {} | {} |
| 3 | {} | {} |
| 4 | {employees} | {orgUnitId} |
| 5 | {result} | {} |
| 6 | {} | {} |
| 7 | {emp} | {employees} |
| 8 | {} | {} |
| 9 | {result} | {result, emp} |
| 10 | {} | {result} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `4→5`, `5→6`, `7→8`, `9→6` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (2, 3) | `!keyword` | {keyword} |
| (2, 4) | `~(!keyword)` | {keyword} |
| (6, 7) | còn phần tử trong `employees` | {employees} |
| (6, 10) | `~`(còn phần tử trong `employees`) | {employees} |
| (8, 9) | `emp.fullName.includes(keyword) \|\| emp.staffCode === keyword` | {emp, keyword} |
| (8, 6) | `~(emp.fullName.includes(keyword) \|\| emp.staffCode === keyword)` | {emp, keyword} |

*Các biến:* hàm có **5 biến** – `keyword`, `orgUnitId` (tham số), `employees`, `result`, `emp` (biến cục bộ). `result` có hai global def (đỉnh 5 và đỉnh 9).

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | keyword | 1 | p-use cạnh (2, 3) | 1-2-3 |
| 2 | keyword | 1 | p-use cạnh (2, 4) | 1-2-4 |
| 3 | keyword | 1 | p-use cạnh (8, 9) | 1-2-4-5-6-7-8-9 |
| 4 | keyword | 1 | p-use cạnh (8, 6) | 1-2-4-5-6-7-8-6 |
| 5 | orgUnitId | 1 | c-use đỉnh 4 | 1-2-4 |
| 6 | employees | 4 | c-use đỉnh 7 | 4-5-6-7 |
| 7 | employees | 4 | p-use cạnh (6, 7) | 4-5-6-7 |
| 8 | employees | 4 | p-use cạnh (6, 10) | 4-5-6-10 |
| 9 | result | 5 | c-use đỉnh 9 | 5-6-7-8-9 |
| 10 | result | 5 | c-use đỉnh 10 | 5-6-10 |
| 11 | result | 9 | c-use đỉnh 9 | 9-6-7-8-9 |
| 12 | result | 9 | c-use đỉnh 10 | 9-6-10 |
| 13 | emp | 7 | c-use đỉnh 9 | 7-8-9 |
| 14 | emp | 7 | p-use cạnh (8, 9) | 7-8-9 |
| 15 | emp | 7 | p-use cạnh (8, 6) | 7-8-6 |

Du-path tới c-use là simple path (dòng 11: đỉnh đầu và đỉnh cuối cùng là 9, được phép); du-path tới p-use có phần trước cạnh là loop-free path (dòng 4: 1-2-4-5-6-7-8 rồi cạnh (8, 6)). Đường đi qua thân vòng lặp hai lần (ví dụ 4-5-6-7-8-6-7) lặp lại đỉnh 6, 7 nên không phải du-path. Mọi du-path trong bảng là **def-clear**: `keyword`, `orgUnitId`, `employees` chỉ được gán ở đỉnh 1, 4; `emp` được gán lại ở đỉnh 7 mỗi vòng nhưng du-path của `emp` không đi qua đỉnh 7 lần thứ hai; `result` gán ở 5 và 9, du-path từ đỉnh 5 dừng ngay tại đỉnh 9 đầu tiên. *Bất thường dòng dữ liệu:* không có – `result` bị gán ở 5 rồi gán ở 9 nhưng đỉnh 9 dùng `result` trước khi gán (trạng thái D → R → D, hợp lệ); mọi biến đều được gán trước khi dùng và được dùng sau khi gán.

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc; dữ liệu theo CSDL mẫu):

- **P1** = 1-2-3 (từ khóa rỗng)
- **P2** = 1-2-4-5-6-10 (đơn vị không có hồ sơ – 0 lần lặp)
- **P3** = 1-2-4-5-6-7-8-9-6-7-8-6-10 (Khoa CNTT, "Nguyễn": hồ sơ thứ nhất khớp, hồ sơ thứ hai không khớp)
- **P4** = 1-2-4-5-6-7-8-6-7-8-9-6-7-8-9-6-10 (Khoa Kinh tế, "Thị": hồ sơ thứ nhất không khớp, hai hồ sơ sau khớp liên tiếp)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `keyword` | {P1}: P1 chứa 1-2-3 (def tại 1 → p-use cạnh (2, 3)) | không áp dụng – `keyword` chỉ có p-use | {P1, P3}: (2, 3) chỉ ở P1; P3 có đường def-clear từ đỉnh 1 tới cả (2, 4), (8, 9) và (8, 6) | {P1, P3, P4}: du-path 1-2-4-5-6-7-8-6 (hồ sơ **đầu tiên** không khớp) chỉ có ở P4 |
| `orgUnitId` | {P2}: P2 chứa 1-2-4 | {P2} | không áp dụng – không có p-use | {P2} |
| `employees` | {P3}: P3 chứa 4-5-6-7 | {P3}: c-use duy nhất ở đỉnh 7 | {P2, P3}: (6, 10) ngay lần đầu chỉ ở P2; (6, 7) ở P3 | {P2, P3} |
| `result` | {P3}: P3 chứa 5-6-7-8-9 (def 5) và đường def-clear 9-6-7-8-6-10 (def 9) | {P2, P4}: 5-6-10 chỉ ở P2; P4 có đường def-clear 5-…-9, 9-6-7-8-9 và 9-6-10 | không áp dụng – không có p-use | {P2, P3, P4}: 5-6-7-8-9 ở P3; 5-6-10 ở P2; 9-6-7-8-9 và 9-6-10 ở P4 |
| `emp` | {P3}: P3 chứa 7-8-9 | {P3} | {P3}: (8, 9) với hồ sơ thứ nhất, (8, 6) với hồ sơ thứ hai, mỗi lần `emp` vừa được gán ở đỉnh 7 | {P3}: P3 chứa cả 7-8-9 và 7-8-6 |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường* (`khớp(e)` viết tắt cho `e.fullName.includes(keyword) || e.staffCode === keyword`):

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `!keyword` | `keyword` = "" |
| P2 | `~(!keyword)` ∧ `employees` = [] | `keyword` = "Nguyễn", `orgUnitId` = Khoa Môi trường (0 hồ sơ) |
| P3 | `~(!keyword)` ∧ `employees` = [e₁, e₂] ∧ `khớp(e₁)` ∧ `~khớp(e₂)` | `keyword` = "Nguyễn", `orgUnitId` = Khoa CNTT ([CB2025101 "Nguyễn Văn An", CB2025102 "Trần Minh Đức"]) |
| P4 | `~(!keyword)` ∧ `employees` = [e₁, e₂, e₃] ∧ `~khớp(e₁)` ∧ `khớp(e₂)` ∧ `khớp(e₃)` | `keyword` = "Thị", `orgUnitId` = Khoa Kinh tế ([CB2025103 "Lê Văn Cường", CB2025104 "Phạm Thị Dung", CB2025105 "Nguyễn Thị Hoa"]) |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.29_01 | P1 | `keyword` = "", `orgUnitId` = Khoa CNTT | Lỗi "Vui lòng nhập từ khóa tìm kiếm" | Đúng như mong đợi | All-defs, p-use (2, 3) của `keyword` |
| DF_UC1.29_02 | P2 | `keyword` = "Nguyễn", `orgUnitId` = Khoa Môi trường | `{ total: 0, items: [] }` | Đúng như mong đợi | All-defs, All-c-uses của `orgUnitId`; p-use (6, 10) của `employees`; du-path 5-6-10 của `result` |
| DF_UC1.29_03 | P3 | `keyword` = "Nguyễn", `orgUnitId` = Khoa CNTT | `{ total: 1, items: [CB2025101] }` | Đúng như mong đợi | All-defs của `employees`, `result`, `emp`; All-p-uses của `keyword`, `emp`; du-path 5-6-7-8-9 của `result` |
| DF_UC1.29_04 | P4 | `keyword` = "Thị", `orgUnitId` = Khoa Kinh tế | `{ total: 2, items: [CB2025104, CB2025105] }` | Đúng như mong đợi | du-path 1-2-4-5-6-7-8-6 của `keyword`; du-path 9-6-7-8-9, 9-6-10 của `result` |

*Kết luận dòng dữ liệu:* bộ 4 ca **{DF_UC1.29_01 … DF_UC1.29_04}** (DF_01, 02, 03 trùng WB_UC1.29_02, 03, 01; DF_04 là ca mới) đạt **All-du-paths** cho cả 5 biến `keyword`, `orgUnitId`, `employees`, `result`, `emp`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs. Bộ ca C2 {WB_UC1.29_01 … 04} chưa đạt All-du-paths: thiếu du-path 9-6-7-8-9, 9-6-10 (hai hồ sơ khớp liên tiếp, hồ sơ cuối khớp) và 1-2-4-5-6-7-8-6 – đây là chỗ kiểm thử dòng dữ liệu đòi hỏi mạnh hơn bao phủ nhánh.

---

#### 10.4. Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* `searchEmployees()` (UC 1.29), `createEmployee()` (UC 1.31), `terminateEmployee()` (UC 1.33). Lớp truy cập CSDL được thay bằng stub.

*Phần dùng chung của tệp kiểm thử:*

```ts
import { beforeEach, describe, expect, test, vi } from "vitest";
import { db } from "../src/employees/db";
import { createEmployee, searchEmployees, terminateEmployee } from "../src/employees/employees.service";

// Stub cho lớp DataAccess: mọi hàm db.xxx() thành vi.fn(), mỗi ca tự quy định giá trị trả về.
vi.mock("../src/employees/db");

// Hồ sơ mẫu lấy từ "CSDL mẫu" của bảng ca kiểm thử hộp đen UC 1.29 / UC 1.33.
// contractStatus: valid = Còn hiệu lực, renewal = Chờ gia hạn, expired = Hết hiệu lực, none = Chưa hợp đồng.
const AN = { id: "e-101", fullName: "Nguyễn Văn An", staffCode: "CB2025101", orgUnitId: "u-cntt", workStatus: "working", contractStatus: "valid", isManager: true };
const DUC = { id: "e-102", fullName: "Trần Minh Đức", staffCode: "CB2025102", orgUnitId: "u-cntt", workStatus: "working", contractStatus: "renewal", isManager: false };
const CUONG = { id: "e-103", fullName: "Lê Văn Cường", staffCode: "CB2025103", orgUnitId: "u-kt", workStatus: "working", contractStatus: "valid", isManager: false };
const DUNG = { id: "e-104", fullName: "Phạm Thị Dung", staffCode: "CB2025104", orgUnitId: "u-kt", workStatus: "pending", contractStatus: "none", isManager: false };
const HOA = { id: "e-105", fullName: "Nguyễn Thị Hoa", staffCode: "CB2025105", orgUnitId: "u-kt", workStatus: "terminated", contractStatus: "expired", isManager: false };
const LONG = { id: "e-107", fullName: "Lê Hoàng Long", staffCode: "CB2025107", orgUnitId: "u-bmth", workStatus: "working", contractStatus: "valid", isManager: false };
const MAI = { id: "e-108", fullName: "Vũ Thị Mai", staffCode: "CB2025108", orgUnitId: "u-bmth", workStatus: "working", contractStatus: "expired", isManager: false };
const TAT_CA = [AN, DUC, CUONG, DUNG, HOA, LONG, MAI];

// Dữ liệu chuẩn của bảng ca kiểm thử hộp đen UC 1.31.
const HS_GOC = { fullName: "Lê Hoàng Long", dob: "1985-05-15", gender: "NAM", email: "long.lh@tlu.edu.vn", phone: "0987650001" };
const CCCD_CHUAN = "001085012399";
const CCCD_DA_CO = "034088034567"; // CCCD của CB2025103 Lê Văn Cường

// Bộ lọc đơn vị: không truyền orgUnitId = "Tất cả đơn vị"; u-mt (Khoa Môi trường) chưa có hồ sơ.
function givenUnitEmployees() {
  vi.mocked(db.findEmployees).mockImplementation(async (unitId) => (unitId ? TAT_CA.filter((e) => e.orgUnitId === unitId) : TAT_CA));
}

// n hồ sơ, tất cả mang họ Nguyễn (dùng cho kiểm thử vòng lặp).
function nguyenEmployees(n) {
  return Array.from({ length: n }, (_, i) => ({ id: `e-${i}`, fullName: `Nguyễn Văn ${i + 1}`, staffCode: `CB20260${10 + i}` }));
}

function givenEmployeeData({ cccdDaCo = [], maTiepTheo = "CB2026015" } = {}) {
  vi.mocked(db.findByNationalId).mockImplementation(async (id) => (cccdDaCo.includes(id) ? { nationalId: id } : undefined));
  vi.mocked(db.findOrgUnit).mockImplementation(async (id) => (id === "u-cntt" ? { id, unitName: "Khoa CNTT" } : undefined));
  vi.mocked(db.nextStaffCode).mockResolvedValue(maTiepTheo);
  vi.mocked(db.insertEmployee).mockImplementation(async (data) => ({ id: "e-new", ...data }));
}

function givenEmployees(...emps) {
  vi.mocked(db.findEmployee).mockImplementation(async (id) => emps.find((e) => e.id === id));
}

beforeEach(() => {
  vi.resetAllMocks();
});
```

- `AN`, `DUC`, `CUONG`, `DUNG`, `HOA`, `LONG`, `MAI` là 7 hồ sơ của **CSDL mẫu trong bảng ca kiểm thử hộp đen** UC 1.29 / UC 1.33 (mã cán bộ, họ tên, đơn vị, trạng thái làm việc, trạng thái hợp đồng, chức vụ giữ đúng như bảng). `TAT_CA` là danh sách cả 7 hồ sơ.
- `givenUnitEmployees()` dựng stub `db.findEmployees` theo bộ lọc đơn vị X2 của UC 1.29: không truyền `orgUnitId` ("Tất cả đơn vị") thì trả về cả 7 hồ sơ, truyền mã đơn vị thì chỉ trả về hồ sơ của đơn vị đó (`u-mt` – Khoa Môi trường – không có ai).
- `nguyenEmployees(n)` tạo `n` hồ sơ đều mang họ Nguyễn, dùng cho kiểm thử vòng lặp (bổ sung từ hộp trắng).
- `HS_GOC`, `CCCD_CHUAN` là "dữ liệu chuẩn" của bảng ca kiểm thử hộp đen UC 1.31; `CCCD_DA_CO` là CCCD của CB2025103 đã có trong CSDL. `givenEmployeeData(...)` dựng stub cho UC 1.31: danh sách CCCD đã có, đơn vị tồn tại (chỉ Khoa CNTT), mã cán bộ sinh tiếp theo (mặc định `CB2026015` như bảng ca hộp đen).
- `givenEmployees(...)` dựng stub `db.findEmployee` cho UC 1.33: chỉ tìm thấy các nhân sự được truyền vào.

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `searchEmployees(keyword, orgUnitId)`; mã kiểm thử nằm trong khối `describe("searchEmployees …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function searchEmployees(keyword, orgUnitId) {
  if (!keyword)                                                    // 1
    throw new Error("Vui lòng nhập từ khóa tìm kiếm");             // 2
  const employees = await db.findEmployees(orgUnitId);             // 3
  const result = [];                                               // 4
  for (const emp of employees) {                                   // 5
    if (emp.fullName.includes(keyword) || emp.staffCode === keyword) // 6
      result.push(emp);                                            // 7
  }
  return { total: result.length, items: result };                  // 8
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `keyword`, `orgUnitId` và **giá trị do CSDL trả về** ở câu 3 (`db.findEmployees(orgUnitId)` – danh sách hồ sơ của đơn vị). Danh sách này quyết định cả **số lần lặp** của câu 5 lẫn dữ liệu được so khớp ở câu 6, nên được thay bằng **stub** `givenUnitEmployees()`. *Đầu ra của đơn vị* là giá trị `return` ở câu 8 (`{ total, items }`) hoặc lỗi `throw` ở câu 2. Hàm chỉ đọc CSDL, nên **tác dụng phụ** duy nhất cần kiểm tra là: khi từ khóa rỗng thì câu 3 `db.findEmployees` **không** được gọi.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 1 `if (!keyword)` | Đ | `keyword = ""` | Câu 2: lỗi "Vui lòng nhập từ khóa tìm kiếm"; `findEmployees` không được gọi | UT_02 |
| | S | `keyword` khác rỗng | (đi tiếp câu 3) | UT_01, 03, 04, 05, 06 |
| Câu 5 `for` | S ngay lần đầu (0 lần lặp) | Stub `findEmployees("u-mt")` → `[]` | Câu 8: `{ total: 0, items: [] }` | UT_03 |
| | Đ (vào thân vòng lặp) | Stub → hồ sơ Khoa CNTT `[AN, DUC]` hoặc cả 7 hồ sơ | (đi tiếp câu 6) | UT_01, 04, 05, 06 |
| Câu 6 `emp.fullName.includes(keyword)` (6a) | Đ | `keyword = "Nguyễn"`, họ tên AN chứa "Nguyễn" | Câu 7, 8: `{ total: 1, items: [AN] }` | UT_01 |
| | S | Từ khóa không nằm trong họ tên (DUC ở UT_01; mọi hồ sơ ở UT_04, 05) | (xét tiếp 6b) | UT_01, 04, 05 |
| Câu 6 `emp.staffCode === keyword` (6b) | Đ | `keyword = "CB2025103"` (mã của CUONG) | Câu 7, 8: `{ total: 1, items: [CUONG] }` | UT_05 |
| | S | `keyword = "Trịnh Xuân Quang"` | Câu 7 không chạy; câu 8: `{ total: 0, items: [] }` | UT_04 |
| Vòng lặp câu 5 – số lần lặp | 0, 1, 2, 3, 4, 5, 6 lần | Stub `findEmployees` → `nguyenEmployees(n)` (n hồ sơ họ Nguyễn), `keyword = "Nguyễn"` | `total = n` | UT_tcl0 … tcl(n+1) |

Năm ca UT_01–05 cho các điểm quyết định 1, 5, 6a, 6b nhận đúng các giá trị Đ/S như 5 ca hộp trắng WB_UC1.29_01–05 nên bộ test đạt C1, C2, C3 = 100% như đã tính (cả hộp trắng và kiểm thử đơn vị đều dùng CSDL mẫu của hộp đen; UT_04, UT_05 lấy bộ lọc "Tất cả đơn vị" theo ca hộp đen nên vòng lặp chạy nhiều lần hơn WB_UC1.29_04, 05, nhưng các điểm quyết định nhận đúng giá trị Đ/S như WB); 7 ca `tcl` ứng với 7 trường hợp kiểm thử vòng lặp ở mục g phần hộp trắng. Ngoài ra thêm ca UT_06 thiết kế theo đặc tả UC 1.29 (X1 – so khớp Họ tên không phân biệt hoa thường), không xuất phát từ mã nguồn.

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.29 (cột *Dữ liệu kiểm thử*); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.29_01–05 và 7 ca vòng lặp). Mỗi ca hộp đen được chuyển thành tham số và giá trị stub: Từ khóa (X1) → `keyword`; bộ lọc Đơn vị (X2) → `orgUnitId` ("Tất cả đơn vị" → không truyền); CSDL mẫu 7 hồ sơ → giá trị `findEmployees` trả về. Người thực hiện (X3) không phải tham số của hàm (được kiểm soát ở tầng phân quyền) nên TC_UC1.29_07 chỉ lấy từ khóa `CB2025103`. TC_UC1.29_04 (họ tên đầy đủ) đi cùng nhánh 6a Đ với TC_UC1.29_05 nên không cài thêm test. Các ca vòng lặp cần đơn vị có đúng 0…6 hồ sơ họ Nguyễn – CSDL mẫu không có – nên dữ liệu **bổ sung từ hộp trắng**.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng / nguồn | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.29_01 | WB_UC1.29_01 (6a Đ) | TC_UC1.29_05 | `keyword = "Nguyễn"`, `orgUnitId = "u-cntt"` (Khoa CNTT) | `findEmployees("u-cntt")` → `[AN, DUC]` | `{ total: 1, items: [AN] }` | Đạt |
| UT_UC1.29_02 | WB_UC1.29_02 (1 Đ) | TC_UC1.29_01 | `keyword = ""`, không truyền `orgUnitId` | `findEmployees` → 7 hồ sơ (không được dùng tới) | Lỗi "Vui lòng nhập từ khóa tìm kiếm"; `findEmployees` không được gọi | Đạt |
| UT_UC1.29_03 | WB_UC1.29_03 (5 S ngay lần đầu) | TC_UC1.29_03 | `keyword = "Nguyễn"`, `orgUnitId = "u-mt"` (Khoa Môi trường) | `findEmployees("u-mt")` → `[]` | `{ total: 0, items: [] }` | Đạt |
| UT_UC1.29_04 | WB_UC1.29_04 (6a S, 6b S) | TC_UC1.29_02 | `keyword = "Trịnh Xuân Quang"`, không truyền `orgUnitId` | `findEmployees()` → 7 hồ sơ | `{ total: 0, items: [] }` | Đạt |
| UT_UC1.29_05 | WB_UC1.29_05 (6b Đ) | TC_UC1.29_07 | `keyword = "CB2025103"`, không truyền `orgUnitId` | `findEmployees()` → 7 hồ sơ | `{ total: 1, items: [CUONG] }` (khớp mã cán bộ) | Đạt |
| UT_UC1.29_06 | Đặc tả UC 1.29, X1 | TC_UC1.29_06 | `keyword = "nguyễn"` (chữ thường), không truyền `orgUnitId` | `findEmployees()` → 7 hồ sơ | `{ total: 2, items: [AN, HOA] }` (không phân biệt hoa thường) | **Không đạt** – `expected { total: +0, items: [] } to deeply equal { total: 2, items: [ { …(7) }, …(1) ] }` |
| UT_UC1.29_tcl0 | tcl0 | – (bổ sung từ hộp trắng) | `keyword = "Nguyễn"`, `orgUnitId = "u-bm"` | `findEmployees` → `nguyenEmployees(0)` | `total = 0` | Đạt |
| UT_UC1.29_tcl1 | tcl1 | – (bổ sung từ hộp trắng) | như trên | `findEmployees` → `nguyenEmployees(1)` | `total = 1` | Đạt |
| UT_UC1.29_tcl2 | tcl2 | – (bổ sung từ hộp trắng) | như trên | `findEmployees` → `nguyenEmployees(2)` | `total = 2` | Đạt |
| UT_UC1.29_tclk | tclk (k = 3) | – (bổ sung từ hộp trắng) | như trên | `findEmployees` → `nguyenEmployees(3)` | `total = 3` | Đạt |
| UT_UC1.29_tcl(n-1) | tcl(n−1) | – (bổ sung từ hộp trắng) | như trên | `findEmployees` → `nguyenEmployees(4)` | `total = 4` | Đạt |
| UT_UC1.29_tcln | tcln (n = 5) | – (bổ sung từ hộp trắng) | như trên | `findEmployees` → `nguyenEmployees(5)` | `total = 5` | Đạt |
| UT_UC1.29_tcl(n+1) | tcl(n+1) | – (bổ sung từ hộp trắng) | như trên | `findEmployees` → `nguyenEmployees(6)` | `total = 6` | Đạt |

**d) Mã kiểm thử**

```ts
describe("searchEmployees – UC 1.29 Tìm kiếm hồ sơ nhân sự", () => {
  test("UT_UC1.29_01 Test_SearchEmployees_KhopHoTen_TraVe1HoSo", async () => {
    // Dữ liệu: TC_UC1.29_05
    givenUnitEmployees();

    expect(await searchEmployees("Nguyễn", "u-cntt")).toEqual({ total: 1, items: [AN] });
  });

  test("UT_UC1.29_02 Test_SearchEmployees_TuKhoaRong_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.29_01
    givenUnitEmployees();

    await expect(searchEmployees("", undefined)).rejects.toThrow("Vui lòng nhập từ khóa tìm kiếm");
    expect(db.findEmployees).not.toHaveBeenCalled();
  });

  test("UT_UC1.29_03 Test_SearchEmployees_DonViKhongCoHoSo_TraVeRong", async () => {
    // Dữ liệu: TC_UC1.29_03
    givenUnitEmployees();

    expect(await searchEmployees("Nguyễn", "u-mt")).toEqual({ total: 0, items: [] });
  });

  test("UT_UC1.29_04 Test_SearchEmployees_KhongKhopTenVaMa_TraVeRong", async () => {
    // Dữ liệu: TC_UC1.29_02
    givenUnitEmployees();

    expect(await searchEmployees("Trịnh Xuân Quang", undefined)).toEqual({ total: 0, items: [] });
  });

  test("UT_UC1.29_05 Test_SearchEmployees_KhopMaCanBo_TraVe1HoSo", async () => {
    // Dữ liệu: TC_UC1.29_07
    givenUnitEmployees();

    expect(await searchEmployees("CB2025103", undefined)).toEqual({ total: 1, items: [CUONG] });
  });

  // Ca dưới thiết kế theo đặc tả UC 1.29 (không có trong bộ ca hộp trắng).
  test("UT_UC1.29_06 Test_SearchEmployees_TuKhoaChuThuong_VanTimThay", async () => {
    // Dữ liệu: TC_UC1.29_06
    givenUnitEmployees();

    expect(await searchEmployees("nguyễn", undefined), "đặc tả X1: không phân biệt hoa thường")
      .toEqual({ total: 2, items: [AN, HOA] });
  });

  // Kiểm thử vòng lặp for ở câu 5: số lần lặp = số hồ sơ của đơn vị, n = 5 (dữ liệu bổ sung từ hộp trắng).
  test.each([
    ["tcl0", 0], ["tcl1", 1], ["tcl2", 2], ["tclk", 3], ["tcl(n-1)", 4], ["tcln", 5], ["tcl(n+1)", 6],
  ])("UT_UC1.29_%s Test_SearchEmployees_VongLap_%i_HoSo", async (_, n) => {
    vi.mocked(db.findEmployees).mockResolvedValue(nguyenEmployees(n));

    const res = await searchEmployees("Nguyễn", "u-bm");

    expect(res.total).toBe(n);
  });
});
```

Ca UT_UC1.29_06 được thiết kế theo đặc tả UC 1.29 (X1), không có trong bộ ca hộp trắng. Ca kiểm thử vòng lặp dùng `test.each`: một khai báo sinh ra **7 test riêng biệt**, mỗi số lần lặp là một test có tên riêng, chạy và báo kết quả độc lập.

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenUnitEmployees()` quy định `db.findEmployees` trả về danh sách hồ sơ theo bộ lọc đơn vị (`u-cntt` → `[AN, DUC]`, `u-mt` → `[]`, không truyền → cả 7 hồ sơ); với ca vòng lặp, `vi.mocked(db.findEmployees).mockResolvedValue(nguyenEmployees(n))` tạo đúng `n` hồ sơ để vòng lặp câu 5 chạy `n` lần.
- **Act** (thực hiện) ← cột *Đầu vào (tham số)*: gọi `await searchEmployees(keyword, orgUnitId)` với đúng từ khóa và đơn vị của ca hộp đen (chú thích `// Dữ liệu: TC_UC1.29_xx`).
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: kết quả trả về ở câu 8 kiểm tra bằng `toEqual({ total, items })` (hoặc `res.total` bằng `toBe(n)` ở ca vòng lặp); lỗi ở câu 2 kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc câu 3 không chạy kiểm tra bằng `expect(db.findEmployees).not.toHaveBeenCalled()`.

| Test | Arrange (lấy từ giá trị stub) | Act (lấy từ đầu vào) | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.29_01 | `givenUnitEmployees()` → `u-cntt` có `[AN, DUC]` → câu 5 Đ; tên AN chứa "Nguyễn" → 6a Đ; tên DUC không chứa, mã không trùng → 6a S, 6b S | `searchEmployees("Nguyễn", "u-cntt")` | `toEqual({ total: 1, items: [AN] })` (bộ lọc loại HOA ở Khoa Kinh tế) |
| UT_UC1.29_02 | `givenUnitEmployees()` (không cần tới vì dừng ở câu 2) | `searchEmployees("", undefined)` → câu 1 Đ | `rejects.toThrow` đúng thông báo câu 2; `findEmployees` không được gọi (chứng minh đã dừng trước câu 3) |
| UT_UC1.29_03 | `givenUnitEmployees()` → `u-mt` rỗng → câu 5 S ngay lần đầu | `searchEmployees("Nguyễn", "u-mt")` | `toEqual({ total: 0, items: [] })` |
| UT_UC1.29_04 | `givenUnitEmployees()` → 7 hồ sơ; "Trịnh Xuân Quang" không khớp tên, không khớp mã → 6a S, 6b S ở mọi vòng | `searchEmployees("Trịnh Xuân Quang", undefined)` | `toEqual({ total: 0, items: [] })` (câu 7 không chạy) |
| UT_UC1.29_05 | `givenUnitEmployees()` → 7 hồ sơ; "CB2025103" không nằm trong tên nào → 6a S, bằng mã CUONG → 6b Đ | `searchEmployees("CB2025103", undefined)` | `toEqual({ total: 1, items: [CUONG] })` |
| UT_UC1.29_06 | `givenUnitEmployees()` → 7 hồ sơ | `searchEmployees("nguyễn", undefined)` | `toEqual({ total: 2, items: [AN, HOA] })` theo đặc tả X1; thông điệp `"đặc tả X1: …"` giải thích khi test không đạt |
| UT_UC1.29_tcl… | `findEmployees` → `nguyenEmployees(n)` với n = 0…6 (lấy từ cột thứ hai của mảng `test.each`) | `searchEmployees("Nguyễn", "u-bm")` | `res.total` bằng `n` |

#### 10.5. Kiểm thử tự động

**Kiểm thử bằng Playwright:** 7 ca kiểm thử hộp đen, mỗi ca một `test(...)` mang đúng mã ca. Kết quả chạy thực tế: **6 đạt / 1 không đạt**.

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.29_01 | Từ khóa để trống | Từ khóa: *(rỗng)*; Đơn vị: Tất cả đơn vị | Báo "Vui lòng nhập từ khóa tìm kiếm"; danh sách vẫn hiển thị đủ 7 hồ sơ, kể cả CB2025105 "Đã thôi việc". | `TC_UC1.29_01` (mục b) |
| TC_UC1.29_02 | Từ khóa không khớp hồ sơ nào | Từ khóa: `Trịnh Xuân Quang`; Đơn vị: Tất cả đơn vị | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." | `TC_UC1.29_02` (mục b) |
| TC_UC1.29_03 | Đơn vị chưa có hồ sơ nào | Đơn vị: `Khoa Môi trường`; Từ khóa: `Nguyễn` | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." (dù toàn trường có hồ sơ họ Nguyễn). | `TC_UC1.29_03` (mục b) |
| TC_UC1.29_04 | Tìm theo họ tên đầy đủ – danh nghĩa | Từ khóa: `Nguyễn Văn An`; Đơn vị: Tất cả đơn vị | Hiển thị đúng 1 hồ sơ CB2025101 Nguyễn Văn An, đủ 11 cột; danh sách cập nhật ngay khi gõ. | `TC_UC1.29_04` (mục b) |
| TC_UC1.29_05 | Tìm một phần họ tên trong một đơn vị | Đơn vị: `Khoa CNTT`; Từ khóa: `Nguyễn` | Hiển thị đúng 1 hồ sơ CB2025101; không hiện CB2025105 Nguyễn Thị Hoa (thuộc Khoa Kinh tế). | `TC_UC1.29_05` (mục b) |
| TC_UC1.29_06 | Từ khóa viết thường, khác chữ hoa trong họ tên | Từ khóa: `nguyễn`; Đơn vị: Tất cả đơn vị | Hiển thị 2 hồ sơ CB2025101 Nguyễn Văn An và CB2025105 Nguyễn Thị Hoa ("Đã thôi việc" vẫn được tìm thấy). | `TC_UC1.29_06` (mục b) |
| TC_UC1.29_07 | Phòng TCKT tìm theo mã cán bộ | Từ khóa: `CB2025103`; Đơn vị: Tất cả đơn vị | Hiển thị đúng 1 hồ sơ CB2025103 Lê Văn Cường. | `TC_UC1.29_07` (mục b) |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.29: TÌM KIẾM HỒ SƠ NHÂN SỰ (Ngô Quang Tùng)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.29_01 … TC_UC1.29_07.
import type { Page } from "@playwright/test";
import { sql } from "./support/db";
import { resetSampleStaff } from "./support/employees";
import { expect, expectMessage, login, loginTccb, test } from "./support/fixtures";

const EMPTY = "Không tìm thấy hồ sơ phù hợp.";
const rows = (page: Page) => page.locator("tbody tr");

/** Chọn bộ lọc Đơn vị công tác (mặc định "Tất cả đơn vị"). */
async function chooseUnit(page: Page, unit: string) {
  const input = page.getByPlaceholder("Đơn vị công tác");
  await input.click();
  await input.fill(unit);
  await page.getByRole("option", { name: unit, exact: true }).click();
}

/** Gõ từ khóa – KHÔNG nhấn Enter: danh sách phải cập nhật ngay khi gõ. */
async function typeKeyword(page: Page, keyword: string) {
  await page.getByPlaceholder("Tìm theo họ tên, mã, CCCD, email, SĐT").fill(keyword);
}

/** Mã cán bộ của các dòng kết quả (khi danh sách không rỗng). */
const codes = async (page: Page) => (await rows(page).locator("td:first-child").allInnerTexts()).map((s) => s.trim());

test.describe("UC 1.29 – Tìm kiếm hồ sơ nhân sự", () => {
  test.beforeAll(async () => {
    await resetSampleStaff(); // CSDL mẫu ở đầu mục
  });

  test.beforeEach(async ({ page }, info) => {
    if (!info.title.startsWith("TC_UC1.29_07")) {
      await loginTccb(page); // mặc định đăng nhập Phòng TCCB
      await page.goto("/employees");
      await expect(rows(page).first()).toBeVisible();
    }
  });

  test("TC_UC1.29_01 – Từ khóa để trống", async ({ page }) => {
    await typeKeyword(page, "");
    await page.getByPlaceholder("Tìm theo họ tên, mã, CCCD, email, SĐT").press("Enter");
    await expectMessage(page, "Vui lòng nhập từ khóa tìm kiếm");
    // Danh sách vẫn hiển thị đủ mọi hồ sơ (CSDL kiểm thử có thêm hồ sơ của các UC khác), kể cả CB2025105 "Đã thôi việc"
    const [{ n }] = await sql("select count(*)::int n from employees");
    await expect(page.getByText(new RegExp(`/ ${n} hồ sơ`))).toBeVisible();
    await typeKeyword(page, "CB2025105");
    await expect(rows(page).filter({ hasText: "CB2025105" })).toHaveCount(1);
  });

  test("TC_UC1.29_02 – Từ khóa không khớp hồ sơ nào", async ({ page }) => {
    await typeKeyword(page, "Trịnh Xuân Quang");
    await expect(page.getByText(EMPTY)).toBeVisible();
  });

  test("TC_UC1.29_03 – Đơn vị chưa có hồ sơ nào", async ({ page }) => {
    await chooseUnit(page, "Khoa Môi trường");
    await typeKeyword(page, "Nguyễn");
    await expect(page.getByText(EMPTY)).toBeVisible();
  });

  test("TC_UC1.29_04 – Tìm theo họ tên đầy đủ – danh nghĩa", async ({ page }) => {
    await typeKeyword(page, "Nguyễn Văn An");
    await expect(rows(page)).toHaveCount(1);
    await expect(rows(page).first()).toContainText("CB2025101");
    await expect(rows(page).first()).toContainText("Nguyễn Văn An");
    // Đủ 11 cột thông tin (không kể cột "Thao tác")
    const headers = (await page.locator("thead th").allInnerTexts()).map((h) => h.trim()).filter((h) => h && h.toLowerCase() !== "thao tác");
    expect(headers, "11 cột thông tin").toHaveLength(11);
  });

  test("TC_UC1.29_05 – Tìm một phần họ tên trong một đơn vị", async ({ page }) => {
    await chooseUnit(page, "Khoa CNTT");
    await typeKeyword(page, "Nguyễn");
    await expect(rows(page)).toHaveCount(1);
    expect(await codes(page)).toEqual(["CB2025101"]);
  });

  test("TC_UC1.29_06 – Từ khóa viết thường, khác chữ hoa trong họ tên", async ({ page }) => {
    await typeKeyword(page, "nguyễn");
    await expect(rows(page)).toHaveCount(2);
    expect((await codes(page)).sort()).toEqual(["CB2025101", "CB2025105"]);
  });

  test("TC_UC1.29_07 – Phòng TCKT tìm theo mã cán bộ", async ({ page }) => {
    await login(page, "tckt_user", "tckt1234"); // Phòng TCKT
    await expect(page).not.toHaveURL(/\/login/);
    await page.goto("/employees");
    await expect(rows(page).first()).toBeVisible();
    await typeKeyword(page, "CB2025103");
    await expect(rows(page)).toHaveCount(1);
    await expect(rows(page).first()).toContainText("Lê Văn Cường");
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.29_01 | Không đạt | 11.9 | Không thấy thông báo "Vui lòng nhập từ khóa tìm kiếm". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.29_02 | Đạt | 5.6 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.29_03 | Đạt | 5.0 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.29_04 | Đạt | 5.0 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.29_05 | Đạt | 5.7 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.29_06 | Đạt | 4.7 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.29_07 | Đạt | 5.7 | Hệ thống cho kết quả đúng như mong đợi. |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✘  162 UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_01 – Từ khóa để trống (11.9s)
  ✓  163 UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_02 – Từ khóa không khớp hồ sơ nào (5.6s)
  ✓  164 UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_03 – Đơn vị chưa có hồ sơ nào (5.0s)
  ✓  165 UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_04 – Tìm theo họ tên đầy đủ – danh nghĩa (5.0s)
  ✓  166 UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_05 – Tìm một phần họ tên trong một đơn vị (5.7s)
  ✓  167 UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_06 – Từ khóa viết thường, khác chữ hoa trong họ tên (4.7s)
  ✓  168 UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_07 – Phòng TCKT tìm theo mã cán bộ (5.7s)
```

**Nhận xét – lỗi phát hiện**

- **TC_UC1.29_01:** kết quả mong đợi "đủ 7 hồ sơ" ứng với CSDL mẫu của bảng ca; CSDL kiểm thử tự động có thêm hồ sơ do các UC khác tạo, nên kịch bản so số dòng hiển thị với **toàn bộ** hồ sơ trong CSDL (cùng ý "để trống thì hiện đủ danh sách"). Hệ thống không có thông báo "Vui lòng nhập từ khóa tìm kiếm" – để trống từ khóa thì hiển thị toàn bộ danh sách (phần này đúng đặc tả).
- Các ca tìm theo họ tên đầy đủ, một phần họ tên, không phân biệt hoa thường, lọc theo đơn vị, tìm theo mã bằng tài khoản Phòng TCKT đều đạt; danh sách cập nhật ngay khi gõ, không cần nhấn Enter.

### 11. Thêm mới Hồ sơ nhân sự (UC 1.31)

#### 11.1. Đặc tả chức năng

**a) Mục đích và phạm vi**

- *Mục đích:* tạo hồ sơ gốc cho một nhân sự mới về trường, chứa đủ thông tin cá nhân, gia đình, ngân hàng, quá trình công tác, học vấn, bằng cấp, chứng chỉ, lương. Hồ sơ này là điều kiện để ký hợp đồng (UC 1.25), tìm kiếm (UC 1.29) và đánh dấu thôi việc (UC 1.33).
- *Người dùng:* Phòng TCCB (đã đăng nhập).
- *Phạm vi:* luồng chính tạo **một** hồ sơ qua biểu mẫu nhiều tab; luồng A1 tạo **nhiều** hồ sơ từ một file Excel theo file mẫu. Mã cán bộ, Trạng thái hợp đồng, Trạng thái làm việc do hệ thống gán, người dùng không nhập.
- *Cách dùng:* tại màn hình danh sách nhấn "Thêm mới" → nhập các tab → nhấn "Lưu" (hoặc "Hủy"). Luồng A1: nhấn "Thêm mới từ Excel" → tải file mẫu, điền dữ liệu → tải file lên → nhấn "Lưu".

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử hoặc để khớp với hàm xử lý `createEmployee(data)`; đặc tả gốc của Use Case không nêu. Mã số thuế, Số BHXH, Số BHYT không bắt buộc, nhập tự do, không có ràng buộc nên không xét như một biến.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Họ tên | Chuỗi ký tự | Có | Chỉ gồm chữ cái (kể cả chữ có dấu) và khoảng trắng *(giả định)* | – | – | Trống: "Họ tên không được để trống"; ký tự khác: "Họ tên chỉ được chứa chữ cái và khoảng trắng" *(giả định)* |
| X2 | Ngày sinh | Ngày `dd/mm/yyyy` | Có | Ngày có thật trên lịch, đúng định dạng | – | – | Trống: "Ngày sinh không được để trống"; không có thật: "Ngày không hợp lệ" |
| X3 | Giới tính | Danh sách chọn | Có | Nam / Nữ | – | – | "Giới tính không được để trống" |
| X4 | Số CCCD | Chuỗi ký tự | Có | Chỉ gồm chữ số `0–9` | Đúng 12 chữ số: `12 ≤ độ dài ≤ 12` | Chưa có hồ sơ nào trong CSDL dùng số CCCD này *(giả định, theo hàm `createEmployee`)* | Trống, có ký tự khác chữ số hoặc sai độ dài: "Số CCCD/CMND không hợp lệ"; đã có: "Số CCCD/CMND đã tồn tại" |
| X5 | Email | Chuỗi ký tự | Có | Đúng dạng `tên@tên-miền` (có đúng một `@`, sau `@` có ít nhất một dấu `.`) | – | – | Trống: "Email không được để trống"; sai: "Email không hợp lệ" |
| X6 | SĐT liên hệ | Chuỗi ký tự | Có | Chỉ gồm chữ số, các ký tự `+ - ( )` và khoảng trắng | – | – | Trống: "SĐT liên hệ không được để trống"; ký tự khác: "Số điện thoại không hợp lệ (chỉ được nhập số)" |
| X7 | Các thông tin bắt buộc khác: Quê quán, Địa chỉ, Thông tin gia đình (ít nhất 1 dòng *(giả định)*), Ngân hàng (Tên ngân hàng, Số tài khoản), Đảng/Đoàn, Ảnh chân dung, Trình độ học vấn, Bằng cấp (kèm bản PDF), Lương & Phụ cấp | Nhập / chọn / tải tệp theo từng tab | Có | Ảnh chân dung là tệp `.jpg` hoặc `.png` *(giả định)*; bản bằng cấp là tệp `.pdf`; hệ số lương, phụ cấp, trình độ chọn từ danh mục đã cấu hình | – | – | Thiếu: "<Tên trường> không được để trống" (ví dụ "Ảnh chân dung không được để trống"); tệp sai loại: "Ảnh chân dung phải là tệp .jpg hoặc .png" *(giả định)*, "Bằng cấp phải là tệp PDF" *(giả định)* |
| X8 | Quá trình công tác trước khi về trường: Nơi công tác, Từ ngày, Đến ngày | Bảng nhiều dòng; ngày `dd/mm/yyyy` | Có | Hai ngày có thật trên lịch | `Đến ngày > Từ ngày` (bằng nhau không hợp lệ) | – | Trống: "Quá trình công tác không được để trống"; ngày không có thật: "Ngày không hợp lệ"; `Đến ngày ≤ Từ ngày`: "Ngày kết thúc phải sau ngày bắt đầu" |
| X9 | Chứng chỉ: Tên, Nơi cấp, Ngày cấp, Ngày hết hạn, Bản PDF | Bảng nhiều dòng; ngày `dd/mm/yyyy` | Có | Hai ngày có thật trên lịch | `Ngày hết hạn ≥ Ngày cấp` (bằng nhau hợp lệ) | – | Trống: "Thông tin chứng chỉ không được để trống"; ngày không có thật: "Ngày không hợp lệ"; `Ngày hết hạn < Ngày cấp`: "Ngày hết hạn không được trước ngày cấp" |
| X10 | Người nước ngoài và 7 trường mở rộng: Số Visa, Ngày hết hạn Visa, Số Hộ chiếu, Ngày hết hạn Hộ chiếu, Số GPLĐ, Ngày hết hạn GPLĐ, PDF GPLĐ | Hộp chọn (mặc định Không); tích Có thì hiện 7 trường | Không (7 trường bắt buộc khi tích Có) | Ba ngày hết hạn là ngày có thật; PDF GPLĐ là tệp `.pdf` | – | Không tích thì 7 trường ẩn, không kiểm tra | Thiếu: "<Tên trường> không được để trống" (ví dụ "Số Visa không được để trống"); ngày không có thật: "Ngày không hợp lệ"; tệp sai loại: "Giấy phép lao động phải là tệp PDF" *(giả định)* |
| X11 | Đơn vị công tác | Danh sách chọn các đơn vị đang hoạt động | Không *(giả định, ứng với `orgUnitId` của hàm)* | Một đơn vị có trên cây tổ chức | – | Để trống thì hồ sơ chưa gắn đơn vị | – (danh sách chỉ chứa đơn vị có thật) |
| X12 | File Excel (chỉ ở luồng A1) | Tải tệp lên | Có ở A1 | Tệp `.xlsx`, đúng cấu trúc cột của file mẫu; mỗi dòng thỏa ràng buộc X1–X10 như biểu mẫu và CCCD chưa có trong CSDL | – | Chỉ cần một dòng lỗi thì không tạo hồ sơ nào trong file | Sai loại tệp: "Định dạng file không hợp lệ"; sai cột: "File không đúng cấu trúc cột của file mẫu" *(giả định)*; dòng lỗi: liệt kê từng dòng / cột lỗi, ví dụ "Dòng 3: Email không được để trống" |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | Nút "Hủy" | Nhấn "Hủy" khi đang nhập (luồng chính hoặc A1) thì quay lại danh sách nhân sự, không kiểm tra, không lưu (E2). |
| RB2 | X1 → X10 | Khi nhấn "Lưu", hệ thống kiểm tra lần lượt X1, X2, X3, X4 (loại ký tự, độ dài), X5, X6, X7, X8, X9, X10 và báo lỗi ở **trường sai đầu tiên**, đánh dấu tab chứa trường đó *(giả định thứ tự)*; dữ liệu đã nhập được giữ lại (E1). |
| RB3 | X10 → 7 trường mở rộng | Chỉ khi tích "Người nước ngoài" thì 7 trường mở rộng mới hiện ra và mới được kiểm tra. |
| RB4 | X4 ↔ CSDL | Chỉ khi mọi trường hợp lệ, hệ thống mới tra CSDL xem số CCCD đã có chưa (giống thứ tự trong hàm `createEmployee`: kiểm tra định dạng CCCD trước, rồi mới tra trùng). |
| RB5 | Mã cán bộ, Trạng thái | Khi lưu thành công: Mã cán bộ sinh theo mẫu mã đang cấu hình tại thời điểm tạo; Trạng thái hợp đồng "Chưa hợp đồng"; Trạng thái làm việc "Đang chờ xét". Người dùng không nhập. |
| RB6 | X12 ↔ từng dòng | Ở A1: kiểm tra loại tệp → cấu trúc cột → dữ liệu từng dòng; gặp lỗi ở bước nào thì dừng ở bước đó, không tạo hồ sơ nào. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Biểu mẫu: mọi trường hợp lệ, CCCD chưa có, nhấn "Lưu" | "Thêm mới hồ sơ nhân sự thành công"; hồ sơ mới hiện trên danh sách với Mã cán bộ vừa sinh | Thêm 1 hồ sơ (Mã tự sinh, "Chưa hợp đồng", "Đang chờ xét") cùng dữ liệu các tab, tệp đính kèm; ghi lịch sử tạo hồ sơ |
| Một trường X1–X10 sai | Thông báo lỗi của trường sai đầu tiên (bảng b), đánh dấu tab chứa trường đó | Không thay đổi |
| CCCD đã có trong CSDL | "Số CCCD/CMND đã tồn tại" | Không thay đổi |
| Nhấn "Hủy" | Quay lại danh sách nhân sự | Không thay đổi |
| A1: file `.xlsx` đúng mẫu, mọi dòng hợp lệ | "Thêm mới hồ sơ nhân sự thành công" | Thêm k hồ sơ (k = số dòng dữ liệu), mã sinh liên tiếp, cùng trạng thái mặc định |
| A1: file sai loại / sai cấu trúc / có dòng lỗi | Thông báo của X12 | Không tạo hồ sơ nào |

#### 11.2. Kiểm thử hộp đen

*Cách làm:* xét lần lượt từng biến X1–X12 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (loại ký tự, ngày có thật hay không, đã có / chưa có trong CSDL…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài / khoảng giá trị; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng** (luồng chính và luồng A1), từ đó suy ra **bảng ca kiểm thử**.

*CSDL có sẵn:* hồ sơ CB2025103 Lê Văn Cường đang dùng CCCD `034088034567`; đơn vị Khoa CNTT đang hoạt động; mẫu mã đang cấu hình là `CB` + năm + số thứ tự 3 chữ số, năm 2026 đã có 14 hồ sơ. CSDL được khôi phục trước mỗi ca nên mã sinh cho hồ sơ mới luôn là `CB2026015` *(giả định)*.

**a) Xét biến X1 – Họ tên**

*Ràng buộc:* bắt buộc; chỉ chữ cái (kể cả có dấu) và khoảng trắng; không giới hạn độ dài.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X1-V1 | Chỉ chữ cái và khoảng trắng | Có | `Lê Hoàng Long` (ca khác dùng `Anna Müller`) |
| X1-N1 | Có chữ số hoặc ký tự đặc biệt | Không | `Lê Hoàng Long 2` |
| X1-N2 | Để trống | Không | *(trống)* |

*Giá trị biên:* không có – đặc tả không giới hạn độ dài Họ tên.

*Bảng quyết định của biến X1:*

- **C1:** Có dữ liệu. **C2:** Chỉ chữ cái và khoảng trắng.
- **A1:** "Họ tên không được để trống". **A2:** "Họ tên chỉ được chứa chữ cái và khoảng trắng". **A3:** Họ tên hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X1-N2 | X1-N1 | X1-V1 |
| Số giá trị | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2².

*Kết luận biến X1:* Chốt: **3 vùng** (1 hợp lệ, 2 không hợp lệ); **0 giá trị biên**; 3 luật → **3 giá trị kiểm thử** (2 không hợp lệ, 1 hợp lệ; ca người nước ngoài dùng thêm giá trị `Anna Müller` cùng vùng X1-V1).

**b) Xét biến X2 – Ngày sinh**

*Ràng buộc:* bắt buộc; ngày có thật, đúng định dạng `dd/mm/yyyy`. *Phân vùng:* X2-V1 ngày có thật (`15/05/1985`; ca người nước ngoài dùng `20/08/1990`); X2-N1 ngày không có thật (`31/02/1985`); X2-N2 để trống. *Giá trị biên:* không có – đặc tả không so sánh Ngày sinh với ngày nào.

*Bảng quyết định của biến X2:* C1 có dữ liệu, C2 ngày có thật; R1 (F, –) "Ngày sinh không được để trống" ← X2-N2; R2 (T, F) "Ngày không hợp lệ" ← X2-N1; R3 (T, T) hợp lệ ← X2-V1. Kiểm tra đầy đủ: 2 + 1 + 1 = 4 = 2².

*Kết luận biến X2:* Chốt: **3 vùng** (1 hợp lệ, 2 không hợp lệ); **0 giá trị biên**; 3 luật → **3 giá trị kiểm thử** (2 không hợp lệ, 1 hợp lệ).

**c) Xét biến X3 – Giới tính**

*Ràng buộc:* bắt buộc chọn Nam hoặc Nữ. *Phân vùng:* X3-V1 `Nam`; X3-V2 `Nữ`; X3-N1 chưa chọn. *Giá trị biên:* không có (danh sách không có thứ tự).

*Kết luận biến X3:* Chốt: **3 vùng** (2 hợp lệ, 1 không hợp lệ); **0 giá trị biên**; không cần bảng quyết định riêng (mỗi vùng một đầu ra) → **3 giá trị kiểm thử** (2 hợp lệ, 1 không hợp lệ).

**d) Xét biến X4 – Số CCCD**

*Ràng buộc:* bắt buộc; chỉ chữ số; đúng 12 chữ số; chưa có trong CSDL.

*Phân vùng tương đương:* gộp ràng buộc về loại ký tự với ràng buộc "đã có / chưa có trong CSDL" để các vùng **không chồng nhau** (mỗi CCCD rơi vào đúng một vùng):

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X4-V1 | Chỉ chữ số, **chưa có** trong CSDL | Có | `001085012399` (ca người nước ngoài dùng `276090012301`) |
| X4-N1 | Có chữ cái, khoảng trắng hoặc ký tự đặc biệt | Không | `00108501239A` (đủ 12 ký tự) |
| X4-N2 | Để trống | Không | *(trống)* |
| X4-N3 | Chỉ chữ số nhưng **đã có** trong CSDL | Không | `034088034567` (của CB2025103 Lê Văn Cường) |

*Giá trị biên* của độ dài (khoảng đóng `12 ≤ độ dài ≤ 12`, bước 1 chữ số, chỉ có nghĩa với dữ liệu chỉ gồm chữ số – vùng X4-V1, X4-N3): `min` = `max` = `nom` = 12; `min-` = 11; `max+` = 13. Vì miền chỉ có một phần tử nên `min+` (13) trùng `max+` và `max-` (11) trùng `min-`, không tính thêm.

| min- | min = nom = max | max+ |
| :---: | :---: | :---: |
| 11: `00108501239` | 12: `001085012399` | 13: `0010850123990` |

*Bảng quyết định của biến X4:*

- **C1:** Có dữ liệu. **C2:** Chỉ gồm chữ số. **C3:** Độ dài đúng 12. **C4:** Chưa có trong CSDL.
- **A1:** "Số CCCD/CMND không hợp lệ". **A2:** "Số CCCD/CMND đã tồn tại". **A3:** CCCD hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A1 | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X4-N2 | X4-N1 | min- = 11, max+ = 13 | X4-N3 | min = nom = max = 12 (thuộc X4-V1) |
| Số giá trị | 1 | 1 | 2 | 1 | 1 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X4:* Chốt: **4 vùng** (1 hợp lệ, 3 không hợp lệ); **3 giá trị biên** 11, 12, 13 (`min+` trùng `max+`, `max-` trùng `min-`; độ dài 0 trùng vùng X4-N2); 5 luật → **6 giá trị kiểm thử** (5 không hợp lệ, 1 hợp lệ).

**e) Xét biến X5 – Email**

*Ràng buộc:* bắt buộc; đúng dạng `tên@tên-miền`. *Phân vùng:* X5-V1 đúng định dạng (`long.lh@tlu.edu.vn`; ca người nước ngoài dùng `anna.m@tlu.edu.vn`); X5-N1 sai định dạng – sau `@` không có tên miền (`long.lh@`); X5-N2 để trống. *Giá trị biên:* không có (không có ràng buộc độ dài).

*Bảng quyết định của biến X5:* C1 có dữ liệu, C2 đúng định dạng; R1 "Email không được để trống" ← X5-N2; R2 "Email không hợp lệ" ← X5-N1; R3 hợp lệ ← X5-V1. Kiểm tra đầy đủ: 4 = 2².

*Kết luận biến X5:* Chốt: **3 vùng** (1 hợp lệ, 2 không hợp lệ); **0 giá trị biên**; 3 luật → **3 giá trị kiểm thử** (2 không hợp lệ, 1 hợp lệ).

**f) Xét biến X6 – SĐT liên hệ**

*Ràng buộc:* bắt buộc; chỉ chữ số, `+ - ( )` và khoảng trắng. *Phân vùng:* X6-V1 chỉ gồm ký tự cho phép (đại diện `0987650001`; ca khác dùng `+84 912 345 678` để phủ dấu `+` và khoảng trắng); X6-N1 có chữ cái (`09876abc01`); X6-N2 để trống. *Giá trị biên:* không có.

*Bảng quyết định của biến X6:* C1 có dữ liệu, C2 chỉ ký tự cho phép; R1 "SĐT liên hệ không được để trống" ← X6-N2; R2 "Số điện thoại không hợp lệ (chỉ được nhập số)" ← X6-N1; R3 hợp lệ ← `0987650001`, `+84 912 345 678`. Kiểm tra đầy đủ: 4 = 2².

*Kết luận biến X6:* Chốt: **3 vùng** (1 hợp lệ, 2 không hợp lệ); **0 giá trị biên**; 3 luật → **4 giá trị kiểm thử** (2 không hợp lệ, 2 hợp lệ – vùng X6-V1 lấy 2 giá trị).

**g) Xét biến X7 – Các thông tin bắt buộc khác**

*Ràng buộc:* các tab Quê quán, Địa chỉ, Gia đình, Ngân hàng, Đảng/Đoàn, Ảnh chân dung, Trình độ, Bằng cấp, Lương & Phụ cấp đều phải có dữ liệu; ảnh chân dung là `.jpg` / `.png`; bản bằng cấp là `.pdf`. Các trường này cùng một loại ràng buộc ("có dữ liệu") nên gộp thành một biến, mỗi vùng chọn một trường đại diện.

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X7-V1 | Đủ mọi trường, ảnh `.jpg` / `.png`, bằng cấp `.pdf` | Có | Quê quán `Nam Định`; Địa chỉ `175 Tây Sơn, Đống Đa, Hà Nội`; Gia đình `Cha: Lê Văn Hùng, sinh 1955`; Ngân hàng `Vietcombank`, `0011004455667`; Đảng/Đoàn: vào Đoàn `26/03/2001`; Ảnh `chan_dung.jpg`; Trình độ `12/12`, `Thạc sĩ`, `Giảng viên`, `Không`; Bằng `Thạc sĩ Khoa học máy tính`, `bang_ths.pdf`; Lương `2,34`, `Phụ cấp ưu đãi nghề` |
| X7-N1 | Thiếu ít nhất một trường bắt buộc | Không | Không tải ảnh chân dung |
| X7-N2 | Đủ mọi trường nhưng ảnh chân dung không phải `.jpg` / `.png` | Không | `chan_dung.pdf` |
| X7-N3 | Đủ mọi trường, ảnh đúng loại nhưng bản bằng cấp không phải `.pdf` | Không | `bang_ths.docx` |

*Giá trị biên:* không có.

*Bảng quyết định của biến X7:* C1 đủ trường, C2 ảnh đúng loại tệp, C3 bằng cấp đúng loại tệp; R1 (F, –, –) "Ảnh chân dung không được để trống" ← X7-N1; R2 (T, F, –) "Ảnh chân dung phải là tệp .jpg hoặc .png" ← X7-N2; R3 (T, T, F) "Bằng cấp phải là tệp PDF" ← X7-N3; R4 (T, T, T) hợp lệ ← X7-V1. Kiểm tra đầy đủ: 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X7:* Chốt: **4 vùng** (1 hợp lệ, 3 không hợp lệ); **0 giá trị biên**; 4 luật → **4 giá trị kiểm thử** (3 không hợp lệ, 1 hợp lệ).

**h) Xét biến X8 – Quá trình công tác**

*Ràng buộc:* bắt buộc; Từ ngày, Đến ngày là ngày có thật; `Đến ngày > Từ ngày`.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X8-V1 | Có Nơi công tác, hai ngày có thật | Có | `Trường ĐH Bách khoa Hà Nội`, từ `01/09/2008` |
| X8-N1 | Có Nơi công tác nhưng có ngày không có thật | Không | Từ `01/09/2008` đến `31/09/2008` |
| X8-N2 | Để trống (không có dòng quá trình công tác) | Không | *(trống)* |

*Giá trị biên* của Đến ngày, chỉ có nghĩa với dữ liệu thuộc X8-V1. Ràng buộc `Đến ngày > Từ ngày` là khoảng **mở** một phía (dấu `>`), bước 1 ngày; với Từ ngày `01/09/2008`: `min` = `02/09/2008`, `min-` = `01/09/2008` (bằng Từ ngày), `min+` = `03/09/2008`. Đặc tả không giới hạn Đến ngày muộn nhất nên không có `max-`, `max`, `max+`; `nom` chọn một giá trị điển hình trong miền: `01/09/2012`.

| min- | min | min+ | nom |
| :---: | :---: | :---: | :---: |
| `01/09/2008` | `02/09/2008` | `03/09/2008` | `01/09/2012` |

*Bảng quyết định của biến X8:*

- **C1:** Có dữ liệu. **C2:** Hai ngày có thật. **C3:** `Đến ngày > Từ ngày`.
- **A1:** "Quá trình công tác không được để trống". **A2:** "Ngày không hợp lệ". **A3:** "Ngày kết thúc phải sau ngày bắt đầu". **A4:** Hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X8-N2 | X8-N1 | min- = `01/09/2008` | min = `02/09/2008`, min+ = `03/09/2008`, nom = `01/09/2012` |
| Số giá trị | 1 | 1 | 1 | 3 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X8:* Chốt: **3 vùng** (1 hợp lệ, 2 không hợp lệ); **4 giá trị biên** `min-`, `min`, `min+`, `nom` (không có `max-`, `max`, `max+`); 4 luật → **6 giá trị kiểm thử** (3 không hợp lệ, 3 hợp lệ).

**i) Xét biến X9 – Chứng chỉ**

*Ràng buộc:* bắt buộc; Ngày cấp, Ngày hết hạn là ngày có thật; `Ngày hết hạn ≥ Ngày cấp`.

*Phân vùng tương đương:* X9-V1 có đủ thông tin, hai ngày có thật (`Chứng chỉ tiếng Anh B2`, `British Council`, cấp `10/05/2024`, `cc_b2.pdf`); X9-N1 có đủ thông tin nhưng có ngày không có thật (hết hạn `31/04/2026`); X9-N2 để trống.

*Giá trị biên* của Ngày hết hạn (khoảng **đóng** một phía, dấu `≥`, bước 1 ngày); với Ngày cấp `10/05/2024`: `min` = `10/05/2024` (bằng Ngày cấp), `min-` = `09/05/2024`, `min+` = `11/05/2024`; không có cận trên nên không có `max-`, `max`, `max+`; `nom` = `10/05/2026`.

| min- | min | min+ | nom |
| :---: | :---: | :---: | :---: |
| `09/05/2024` | `10/05/2024` | `11/05/2024` | `10/05/2026` |

*Bảng quyết định của biến X9:*

- **C1:** Có dữ liệu. **C2:** Hai ngày có thật. **C3:** `Ngày hết hạn ≥ Ngày cấp`.
- **A1:** "Thông tin chứng chỉ không được để trống". **A2:** "Ngày không hợp lệ". **A3:** "Ngày hết hạn không được trước ngày cấp". **A4:** Hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X9-N2 | X9-N1 | min- = `09/05/2024` | min = `10/05/2024`, min+ = `11/05/2024`, nom = `10/05/2026` |
| Số giá trị | 1 | 1 | 1 | 3 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X9:* Chốt: **3 vùng** (1 hợp lệ, 2 không hợp lệ); **4 giá trị biên** `min-`, `min`, `min+`, `nom` (không có `max-`, `max`, `max+`); 4 luật → **6 giá trị kiểm thử** (3 không hợp lệ, 3 hợp lệ).

**j) Xét biến X10 – Người nước ngoài và 7 trường mở rộng**

*Ràng buộc:* không tích thì không kiểm tra; tích Có thì 7 trường bắt buộc, ba ngày hết hạn có thật, PDF GPLĐ là tệp `.pdf`.

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X10-V1 | Không tích "Người nước ngoài" | Có | *(không tích)* |
| X10-V2 | Tích Có, đủ 7 trường, ngày có thật, tệp `.pdf` | Có | Visa `VN2026777`, Hộ chiếu `C7654321`, GPLĐ `LD-2026-101`, ba ngày hết hạn `30/06/2028`, `gpld_anna.pdf` |
| X10-N1 | Tích Có, thiếu ít nhất một trường mở rộng | Không | Số Visa *(trống)* |
| X10-N2 | Tích Có, đủ 7 trường nhưng có ngày hết hạn không có thật | Không | Ngày hết hạn Visa `31/06/2028` |
| X10-N3 | Tích Có, đủ 7 trường, ngày có thật nhưng PDF GPLĐ không phải `.pdf` | Không | `gpld_anna.docx` |

*Giá trị biên:* không có – đặc tả không so sánh các ngày hết hạn với ngày nào.

*Bảng quyết định của biến X10:*

- **C1:** Tích "Người nước ngoài". **C2:** Đủ 7 trường. **C3:** Ba ngày hết hạn có thật. **C4:** PDF GPLĐ đúng loại tệp.
- **A1:** Hợp lệ (không kiểm tra trường mở rộng). **A2:** "Số Visa không được để trống". **A3:** "Ngày không hợp lệ". **A4:** "Giấy phép lao động phải là tệp PDF". **A5:** Hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T |
| C2 | – | F | T | T | T |
| C3 | – | – | F | T | T |
| C4 | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 |
| Giá trị kiểm thử lấy từ | X10-V1 | X10-N1 | X10-N2 | X10-N3 | X10-V2 |
| Số giá trị | 1 | 1 | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* 8 + 4 + 2 + 1 + 1 = 16 = 2⁴.

*Kết luận biến X10:* Chốt: **5 vùng** (2 hợp lệ, 3 không hợp lệ); **0 giá trị biên**; 5 luật → **5 giá trị kiểm thử** (3 không hợp lệ, 2 hợp lệ).

**k) Xét biến X11 – Đơn vị công tác**

*Ràng buộc:* không bắt buộc; chọn từ danh sách đơn vị có thật. *Phân vùng:* X11-V1 để trống (hồ sơ chưa gắn đơn vị); X11-V2 chọn `Khoa CNTT`. Cả hai đều hợp lệ. Trường hợp "đơn vị không tồn tại" không tạo được từ giao diện vì danh sách chỉ chứa đơn vị có thật. *Giá trị biên:* không có.

*Kết luận biến X11:* Chốt: **2 vùng** (2 hợp lệ, 0 không hợp lệ); **0 giá trị biên** → **2 giá trị kiểm thử** (đều hợp lệ).

**l) Xét biến X12 – File Excel (luồng A1)**

*Ràng buộc:* tệp `.xlsx`, đúng cấu trúc cột file mẫu, mọi dòng hợp lệ.

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện |
| :--- | :--- | :---: | :--- |
| X12-V1 | `.xlsx` đúng cấu trúc, mọi dòng hợp lệ | Có | `ds_3_nhansu.xlsx` (3 dòng, CCCD `001086012301` → `001086012303`) |
| X12-N1 | Không phải tệp `.xlsx` | Không | `ds_nhansu.csv` |
| X12-N2 | `.xlsx` nhưng thiếu / sai tên cột | Không | `ds_sai_cot.xlsx` (thiếu cột "Số CCCD") |
| X12-N3 | `.xlsx` đúng cấu trúc, có dòng dữ liệu lỗi | Không | `ds_5_thieu.xlsx` (dòng 3 trống Email, dòng 5 Ngày sinh `31/02/1990`) |

*Giá trị biên:* không có.

*Bảng quyết định của biến X12:* C1 tệp `.xlsx`, C2 đúng cấu trúc cột, C3 mọi dòng hợp lệ; R1 (F, –, –) "Định dạng file không hợp lệ" ← X12-N1; R2 (T, F, –) "File không đúng cấu trúc cột của file mẫu" ← X12-N2; R3 (T, T, F) liệt kê dòng lỗi ← X12-N3; R4 (T, T, T) tạo hồ sơ ← X12-V1. Kiểm tra đầy đủ: 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X12:* Chốt: **4 vùng** (1 hợp lệ, 3 không hợp lệ); **0 giá trị biên**; 4 luật → **4 giá trị kiểm thử** (3 không hợp lệ, 1 hợp lệ).

**m) Bảng quyết định cho toàn bộ chức năng**

*Luồng chính (biểu mẫu).* Các điều kiện được tổng hợp từ kết quả phân tích ở mục a–k, theo thứ tự kiểm tra RB1–RB4. C8–C11 kiểm tra cả các nhóm trường có quan hệ với nhau, không chỉ tính hợp lệ của từng ô nhập riêng lẻ.

- **C1:** Người dùng nhấn "Lưu" (không nhấn "Hủy"). **C2:** Họ tên hợp lệ (X1). **C3:** Ngày sinh hợp lệ (X2). **C4:** Đã chọn giới tính (X3). **C5:** CCCD đúng loại ký tự và độ dài (X4-R1…R3 không xảy ra). **C6:** Email hợp lệ (X5). **C7:** SĐT hợp lệ (X6). **C8:** Thông tin bắt buộc khác hợp lệ (X7). **C9:** Quá trình công tác hợp lệ (X8). **C10:** Chứng chỉ hợp lệ (X9). **C11:** Người nước ngoài hợp lệ (X10). **C12:** CCCD chưa có trong CSDL (X4-C4).
- **A1:** Quay lại danh sách, không lưu. **A2:** Báo lỗi Họ tên. **A3:** Báo lỗi Ngày sinh. **A4:** "Giới tính không được để trống". **A5:** "Số CCCD/CMND không hợp lệ". **A6:** Báo lỗi Email. **A7:** Báo lỗi SĐT. **A8:** Báo lỗi thông tin bắt buộc khác. **A9:** Báo lỗi quá trình công tác. **A10:** Báo lỗi chứng chỉ. **A11:** Báo lỗi trường mở rộng. **A12:** "Số CCCD/CMND đã tồn tại". **A13:** Thêm hồ sơ thành công.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 | R11 | R12 | R13 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T | T | T | T | T | T | T | T |
| C2 | – | F | T | T | T | T | T | T | T | T | T | T | T |
| C3 | – | – | F | T | T | T | T | T | T | T | T | T | T |
| C4 | – | – | – | F | T | T | T | T | T | T | T | T | T |
| C5 | – | – | – | – | F | T | T | T | T | T | T | T | T |
| C6 | – | – | – | – | – | F | T | T | T | T | T | T | T |
| C7 | – | – | – | – | – | – | F | T | T | T | T | T | T |
| C8 | – | – | – | – | – | – | – | F | T | T | T | T | T |
| C9 | – | – | – | – | – | – | – | – | F | T | T | T | T |
| C10 | – | – | – | – | – | – | – | – | – | F | T | T | T |
| C11 | – | – | – | – | – | – | – | – | – | – | F | T | T |
| C12 | – | – | – | – | – | – | – | – | – | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 | A7 | A8 | A9 | A10 | A11 | A12 | A13 |
| Giá trị kiểm thử (từ mục a–k) | dữ liệu chuẩn | X1-R1, R2 | X2-R1, R2 | X3-N1 | X4-R1, R2, R3 (11, 13) | X5-R1, R2 | X6-R1, R2 | X7-R1, R2, R3 | X8-R1, R2, R3 | X9-R1, R2, R3 | X10-R2, R3, R4 | X4-R4 | các giá trị hợp lệ của X1–X11 |
| Số ca kiểm thử | 1 | 2 | 2 | 1 | 4 | 2 | 2 | 3 | 3 | 3 | 3 | 1 | 6 |

*Kiểm tra đầy đủ:* 2048 + 1024 + 512 + 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 + 1 = 4096 = 2¹².

*Số ca của luật R13 (thành công):* theo quy tắc giá trị biên, mỗi lần chỉ cho **một** biến chạy qua giá trị biên, các biến còn lại giữ giá trị danh nghĩa:

- 1 ca danh nghĩa: X1 `Lê Hoàng Long`, X2 `15/05/1985`, X3 `Nam`, X4 12 chữ số (`min = nom = max`), X5-V1, X6 `0987650001`, X7-V1, X8 nom, X9 nom, X10-V1 (không tích), X11 `Khoa CNTT`.
- X8 chạy qua min, min+: **2** ca. X9 chạy qua min, min+: **2** ca. (X4 chỉ có một giá trị hợp lệ là 12, đã có ở ca danh nghĩa.)
- 1 ca phủ các giá trị hợp lệ còn lại: X3 `Nữ`, X6 `+84 912 345 678`, X10-V2 (người nước ngoài đủ 7 trường), X11-V1 (để trống đơn vị). Vì là một người khác nên X1, X2, X4, X5 dùng giá trị khác của cùng vùng hợp lệ đã ghi ở mục a, b, d, e (`Anna Müller`, `20/08/1990`, `276090012301`, `anna.m@tlu.edu.vn`).
- R13 = 1 + 2 + 2 + 1 = **6** ca; mọi giá trị hợp lệ của X1–X11 đều xuất hiện ít nhất một lần.

*Luồng A1 (Excel).* **C1:** Tệp `.xlsx`. **C2:** Đúng cấu trúc cột. **C3:** Mọi dòng hợp lệ. **A1:** "Định dạng file không hợp lệ". **A2:** "File không đúng cấu trúc cột của file mẫu". **A3:** Liệt kê dòng / cột lỗi, không tạo hồ sơ. **A4:** Tạo k hồ sơ, báo thành công.

| Điều kiện / Hành động | R14 | R15 | R16 | R17 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử (mục l) | X12-N1 | X12-N2 | X12-N3 | X12-V1 |
| Số ca kiểm thử | 1 | 1 | 1 | 1 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Truy vết các ràng buộc liên trường đã có:* các giá trị ngày được xét như một cặp; hai ngày đều có thể hợp lệ riêng lẻ nhưng cặp ngày vẫn có thể vi phạm thứ tự. Cờ Người nước ngoài quyết định có áp dụng kiểm tra các trường mở rộng hay không.

| Ràng buộc liên trường | Từ phân vùng / giá trị biên đến luật | Ca kiểm thử tương ứng |
| :--- | :--- | :--- |
| Đến ngày công tác phải **sau** Từ ngày | X8: hai ngày bằng nhau → R9; sau 1 hoặc 2 ngày → R13 | `TC_UC1.31_20` (không đạt điều kiện); `TC_UC1.31_29`, `TC_UC1.31_30` (thỏa điều kiện) |
| Ngày hết hạn chứng chỉ không được **trước** Ngày cấp | X9: trước 1 ngày → R10; bằng hoặc sau 1 ngày → R13 | `TC_UC1.31_23` (không đạt điều kiện); `TC_UC1.31_31`, `TC_UC1.31_32` (thỏa điều kiện) |
| Cờ Người nước ngoài chi phối 7 trường mở rộng (RB3) | X10: có tích nhưng thiếu hoặc sai dữ liệu → R11; có tích và đủ dữ liệu, hoặc không tích → R13 | `TC_UC1.31_24`–`TC_UC1.31_26` (có lỗi); `TC_UC1.31_33` (có tích, dữ liệu hợp lệ), `TC_UC1.31_28` (không tích) |

*Giới hạn đặc tả:* chưa có quy tắc liên trường giữa Ngày sinh và thông tin Đảng/Đoàn. Không dùng ví dụ tuổi Đảng làm tiêu chí Đạt/Không đạt cho UC này khi yêu cầu và đầu ra mong đợi chưa được xác nhận.

*Kết luận:* luồng chính có 13 luật, suy ra **1 + 2 + 2 + 1 + 4 + 2 + 2 + 3 + 3 + 3 + 3 + 1 + 6 = 33 ca**; luồng A1 có 4 luật, suy ra **4 ca**. Tổng **37 ca kiểm thử** (30 ca không hợp lệ / hủy, 7 ca thành công). Bảng truy vết trên làm rõ cơ sở của các ca đã có, không cộng thêm ca.

**n) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* "dữ liệu chuẩn" = X1 `Lê Hoàng Long`, X2 `15/05/1985`, X3 `Nam`, X4 `001085012399`, X5 `long.lh@tlu.edu.vn`, X6 `0987650001`, X7 như X7-V1, X8 `Trường ĐH Bách khoa Hà Nội` từ `01/09/2008` đến `01/09/2012`, X9 `Chứng chỉ tiếng Anh B2` cấp `10/05/2024` hết hạn `10/05/2026`, X10 không tích, X11 `Khoa CNTT`. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với dữ liệu chuẩn. Bước chung "như TC_UC1.31_02": 1. Tại danh sách nhân sự nhấn "Thêm mới". 2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu. 3. Nhấn "Lưu".

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.31_01** | Hủy khi đang nhập | R1 | 1. Nhấn "Thêm mới".<br>2. Nhập dữ liệu chuẩn.<br>3. Nhấn "Hủy". | Dữ liệu chuẩn | Quay lại danh sách nhân sự; không có hồ sơ CCCD `001085012399`. |
| **TC_UC1.31_02** | Họ tên để trống | R2 – X1-R1 | 1. Tại danh sách nhân sự nhấn "Thêm mới".<br>2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Lưu". | Họ tên: *(trống)* | Báo "Họ tên không được để trống"; đánh dấu tab Thông tin chung; không tạo hồ sơ. |
| **TC_UC1.31_03** | Họ tên có chữ số | R2 – X1-R2 | Như TC_UC1.31_02. | Họ tên: `Lê Hoàng Long 2` | Báo "Họ tên chỉ được chứa chữ cái và khoảng trắng"; không tạo hồ sơ. |
| **TC_UC1.31_04** | Ngày sinh để trống | R3 – X2-R1 | Như TC_UC1.31_02. | Ngày sinh: *(trống)* | Báo "Ngày sinh không được để trống"; không tạo hồ sơ. |
| **TC_UC1.31_05** | Ngày sinh không có thật | R3 – X2-R2 | Như TC_UC1.31_02. | Ngày sinh: `31/02/1985` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_06** | Chưa chọn giới tính | R4 – X3-N1 | Như TC_UC1.31_02. | Giới tính: *(chưa chọn)* | Báo "Giới tính không được để trống"; không tạo hồ sơ. |
| **TC_UC1.31_07** | CCCD để trống | R5 – X4-R1 | Như TC_UC1.31_02. | CCCD: *(trống)* | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_08** | CCCD có chữ cái | R5 – X4-R2 | Như TC_UC1.31_02. | CCCD: `00108501239A` (12 ký tự) | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_09** | CCCD 11 chữ số (min-) | R5 – X4-R3 | Như TC_UC1.31_02. | CCCD: `00108501239` | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_10** | CCCD 13 chữ số (max+) | R5 – X4-R3 | Như TC_UC1.31_02. | CCCD: `0010850123990` | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_11** | Email để trống | R6 – X5-R1 | Như TC_UC1.31_02. | Email: *(trống)* | Báo "Email không được để trống"; không tạo hồ sơ. |
| **TC_UC1.31_12** | Email sai định dạng | R6 – X5-R2 | Như TC_UC1.31_02. | Email: `long.lh@` | Báo "Email không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_13** | SĐT để trống | R7 – X6-R1 | Như TC_UC1.31_02. | SĐT: *(trống)* | Báo "SĐT liên hệ không được để trống"; không tạo hồ sơ. |
| **TC_UC1.31_14** | SĐT có chữ cái | R7 – X6-R2 | Như TC_UC1.31_02. | SĐT: `09876abc01` | Báo "Số điện thoại không hợp lệ (chỉ được nhập số)"; không tạo hồ sơ. |
| **TC_UC1.31_15** | Thiếu ảnh chân dung | R8 – X7-R1 | Như TC_UC1.31_02. | Ảnh chân dung: *(không tải)* | Báo "Ảnh chân dung không được để trống"; đánh dấu tab Ảnh chân dung; không tạo hồ sơ. |
| **TC_UC1.31_16** | Ảnh chân dung sai loại tệp | R8 – X7-R2 | Như TC_UC1.31_02. | Ảnh chân dung: `chan_dung.pdf` | Báo "Ảnh chân dung phải là tệp .jpg hoặc .png"; không tạo hồ sơ. |
| **TC_UC1.31_17** | Bằng cấp không phải tệp PDF | R8 – X7-R3 | Như TC_UC1.31_02. | Bản bằng cấp: `bang_ths.docx` | Báo "Bằng cấp phải là tệp PDF"; đánh dấu tab Bằng cấp; không tạo hồ sơ. |
| **TC_UC1.31_18** | Không có quá trình công tác | R9 – X8-R1 | Như TC_UC1.31_02. | Quá trình công tác: *(trống)* | Báo "Quá trình công tác không được để trống"; đánh dấu tab Quá trình công tác; không tạo hồ sơ. |
| **TC_UC1.31_19** | Ngày công tác không có thật | R9 – X8-R2 | Như TC_UC1.31_02. | Công tác từ `01/09/2008` đến `31/09/2008` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_20** | Đến ngày bằng Từ ngày (min-) | R9 – X8-R3 | Như TC_UC1.31_02. | Công tác từ `01/09/2008` đến `01/09/2008` | Báo "Ngày kết thúc phải sau ngày bắt đầu"; không tạo hồ sơ. |
| **TC_UC1.31_21** | Không có chứng chỉ | R10 – X9-R1 | Như TC_UC1.31_02. | Chứng chỉ: *(trống)* | Báo "Thông tin chứng chỉ không được để trống"; đánh dấu tab Chứng chỉ; không tạo hồ sơ. |
| **TC_UC1.31_22** | Ngày hết hạn chứng chỉ không có thật | R10 – X9-R2 | Như TC_UC1.31_02. | Chứng chỉ cấp `10/05/2024`, hết hạn `31/04/2026` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_23** | Ngày hết hạn trước Ngày cấp 1 ngày (min-) | R10 – X9-R3 | Như TC_UC1.31_02. | Chứng chỉ cấp `10/05/2024`, hết hạn `09/05/2024` | Báo "Ngày hết hạn không được trước ngày cấp"; không tạo hồ sơ. |
| **TC_UC1.31_24** | Người nước ngoài thiếu Số Visa | R11 – X10-R2 | 1–2. Như TC_UC1.31_02.<br>3. Tích "Người nước ngoài", nhập 7 trường mở rộng như X10-V2, thay trường như cột Dữ liệu.<br>4. Nhấn "Lưu". | Số Visa: *(trống)* | Sau khi tích, hiện thêm 7 trường mở rộng; báo "Số Visa không được để trống"; đánh dấu tab Người nước ngoài; không tạo hồ sơ. |
| **TC_UC1.31_25** | Người nước ngoài – ngày hết hạn Visa không có thật | R11 – X10-R3 | Như TC_UC1.31_24. | Ngày hết hạn Visa: `31/06/2028` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. |
| **TC_UC1.31_26** | Người nước ngoài – GPLĐ không phải PDF | R11 – X10-R4 | Như TC_UC1.31_24. | PDF GPLĐ: `gpld_anna.docx` | Báo "Giấy phép lao động phải là tệp PDF"; không tạo hồ sơ. |
| **TC_UC1.31_27** | CCCD đã tồn tại | R12 – X4-R4 | Như TC_UC1.31_02. | CCCD: `034088034567` (của CB2025103) | Báo "Số CCCD/CMND đã tồn tại"; không tạo hồ sơ. |
| **TC_UC1.31_28** | Thêm thành công – giá trị danh nghĩa | R13 – nom | Như TC_UC1.31_02. | Dữ liệu chuẩn (CCCD `001085012399` – 12 chữ số, công tác đến `01/09/2012`, chứng chỉ hết hạn `10/05/2026`, Đơn vị `Khoa CNTT`) | Báo "Thêm mới hồ sơ nhân sự thành công"; sinh mã `CB2026015`; Trạng thái hợp đồng "Chưa hợp đồng", Trạng thái làm việc "Đang chờ xét"; hồ sơ thuộc Khoa CNTT; lịch sử ghi nhận việc tạo hồ sơ. |
| **TC_UC1.31_29** | Đến ngày công tác sau Từ ngày 1 ngày (min) | R13 – X8 min | Như TC_UC1.31_02. | Công tác đến `02/09/2008`; CCCD `001085012400` | Như TC_UC1.31_28. |
| **TC_UC1.31_30** | Đến ngày công tác sau Từ ngày 2 ngày (min+) | R13 – X8 min+ | Như TC_UC1.31_02. | Công tác đến `03/09/2008`; CCCD `001085012401` | Như TC_UC1.31_28. |
| **TC_UC1.31_31** | Ngày hết hạn chứng chỉ bằng Ngày cấp (min) | R13 – X9 min | Như TC_UC1.31_02. | Chứng chỉ hết hạn `10/05/2024`; CCCD `001085012402` | Như TC_UC1.31_28. |
| **TC_UC1.31_32** | Ngày hết hạn chứng chỉ sau Ngày cấp 1 ngày (min+) | R13 – X9 min+ | Như TC_UC1.31_02. | Chứng chỉ hết hạn `11/05/2024`; CCCD `001085012403` | Như TC_UC1.31_28. |
| **TC_UC1.31_33** | Người nước ngoài đủ trường mở rộng, chưa chọn đơn vị | R13 – X3-V2, X6 `+…`, X10-V2, X11-V1 | Như TC_UC1.31_24, để trống Đơn vị công tác. | Họ tên `Anna Müller`, Ngày sinh `20/08/1990`, Giới tính `Nữ`, CCCD `276090012301`, Email `anna.m@tlu.edu.vn`, SĐT `+84 912 345 678`; Visa `VN2026777`, Hộ chiếu `C7654321`, GPLĐ `LD-2026-101` (cùng hết hạn `30/06/2028`), `gpld_anna.pdf`; Đơn vị: *(trống)* | Báo thành công; sinh mã `CB2026015`; "Chưa hợp đồng", "Đang chờ xét"; hồ sơ chưa gắn đơn vị; lưu đủ 7 trường mở rộng. |
| **TC_UC1.31_34** | Excel – tệp không phải .xlsx | R14 – X12-N1 | 1. Nhấn "Thêm mới từ Excel".<br>2. Tải tệp lên, nhấn "Lưu". | Tệp: `ds_nhansu.csv` | Báo "Định dạng file không hợp lệ"; không tạo hồ sơ nào. |
| **TC_UC1.31_35** | Excel – sai cấu trúc cột | R15 – X12-N2 | Như TC_UC1.31_34. | Tệp: `ds_sai_cot.xlsx` (thiếu cột "Số CCCD") | Báo "File không đúng cấu trúc cột của file mẫu"; không tạo hồ sơ nào. |
| **TC_UC1.31_36** | Excel – có dòng dữ liệu lỗi | R16 – X12-N3 | Như TC_UC1.31_34. | Tệp: `ds_5_thieu.xlsx` (5 dòng; dòng 3 trống Email, dòng 5 Ngày sinh `31/02/1990`) | Báo "Dòng 3: Email không được để trống", "Dòng 5: Ngày không hợp lệ"; không tạo hồ sơ nào (kể cả 3 dòng đúng); quay lại bước tải tệp. |
| **TC_UC1.31_37** | Excel – file mẫu hợp lệ | R17 – X12-V1 | 1. Nhấn "Thêm mới từ Excel", tải file mẫu.<br>2. Điền 3 dòng hợp lệ, tải lên, nhấn "Lưu". | Tệp: `ds_3_nhansu.xlsx` (CCCD `001086012301` → `001086012303`) | Màn hình có liên kết tải file mẫu; tạo 3 hồ sơ mã `CB2026015` → `CB2026017`, đều "Chưa hợp đồng", "Đang chờ xét"; báo thành công. |

#### 11.3. Kiểm thử hộp trắng

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `createEmployee(data)` – tạo hồ sơ nhân sự mới. Điểm cuối API tham chiếu: `POST /api/employees`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function createEmployee(data) {
  if (!data.nationalId || data.nationalId.length !== 12)           // 1
    throw new Error("Số CCCD/CMND không hợp lệ");                  // 2
  const dup = await db.findByNationalId(data.nationalId);          // 3
  if (dup)                                                         // 4
    throw new Error("Số CCCD/CMND đã tồn tại");                    // 5
  if (data.orgUnitId) {                                            // 6
    const unit = await db.findOrgUnit(data.orgUnitId);             // 7
    if (!unit)                                                     // 8
      throw new Error("Đơn vị không tồn tại");                     // 9
  }
  const staffCode = await db.nextStaffCode();                      // 10
  const emp = await db.insertEmployee({ ...data, staffCode, workStatus: "pending" }); // 11
  return emp;                                                      // 12
}
```

*Dữ liệu gốc `B`:* `fullName: "Lê Hoàng Long"`, `dob: "1985-05-15"`, `gender: "NAM"`, `email: "long.lh@tlu.edu.vn"`, `phone: "0987650001"`. Tiền đề của hàm `createEmployee`: CCCD `034088034567` đã thuộc hồ sơ CB2025103 Lê Văn Cường; Khoa CNTT tồn tại; năm 2026 đã có 14 hồ sơ, CSDL được khôi phục trước mỗi ca nên mã sinh cho hồ sơ mới là `CB2026015`.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: CCCD không hợp lệ"| n2[2]
    n1 -->|"S: CCCD đủ 12 số"| n3[3]
    n3 --> n4{4}
    n4 -->|"Đ: trùng CCCD"| n5[5]
    n4 -->|"S: CCCD mới"| n6{6}
    n6 -->|"Đ: có chọn đơn vị"| n7[7]
    n6 -->|"S: không chọn đơn vị"| n1012["10,11,12"]
    n7 --> n8{8}
    n8 -->|"Đ: đơn vị không tồn tại"| n9[9]
    n8 -->|"S: đơn vị tồn tại"| n1012
    n2 --> E(((end)))
    n5 --> E
    n9 --> E
    n1012 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* ba lệnh `throw` (câu 2, 5, 9) và lệnh `return` (câu 12) nằm trên bốn nhánh khác nhau nên cần 4 đường. WB_UC1.31_01 đi đường thành công có chọn đơn vị (1 S, 4 S, 6 Đ, 8 S) để phủ cả câu 7; mỗi ca lỗi giữ các điểm đứng trước ở nhánh Sai và cho điểm ngay trước lệnh `throw` nhận Đúng (thiếu CCCD, CCCD trùng, đơn vị không tồn tại). Đầu ra mong đợi là thông báo của lệnh `throw` hoặc hồ sơ được `return`.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.31_01 | start → 1 → 3 → 4 → 6 → 7 → 8 → 10 → 11 → 12 → end | `{ ...B, nationalId: "001085012399", orgUnitId: <id Khoa CNTT> }` (CCCD chưa có) | Tạo thành công, `staffCode = "CB2026015"`, `workStatus = "pending"`, thuộc Khoa CNTT | Đúng như mong đợi |
| WB_UC1.31_02 | start → 1 → 2 → end | `{ ...B }` (không nhập `nationalId`) | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_04 | start → 1 → 3 → 4 → 5 → end | `{ ...B, nationalId: "034088034567" }` (CCCD của CB2025103, đã có trong CSDL) | Lỗi "Số CCCD/CMND đã tồn tại" | Đúng như mong đợi |
| WB_UC1.31_06 | start → 1 → 3 → 4 → 6 → 7 → 8 → 9 → end | `{ ...B, nationalId: "001085012401", orgUnitId: "00000000-0000-4000-8000-000000000000" }` | Lỗi "Đơn vị không tồn tại" | Đúng như mong đợi |

*Đối chiếu C1:* `WB_UC1.31_01` phủ các câu 1, 3, 4, 6, 7, 8, 10, 11, 12; ba ca `WB_UC1.31_02`, `WB_UC1.31_04`, `WB_UC1.31_06` lần lượt bổ sung các câu 2, 5, 9. Hợp các tập này phủ đủ 12 câu được đánh số ở mục a.

*Kết luận C1:* bộ ca **{WB_UC1.31_01, WB_UC1.31_02, WB_UC1.31_04, WB_UC1.31_06}** (4 ca) phủ **12/12 câu lệnh** của đoạn mã được phân tích.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca gốc WB_UC1.31_01 đi nhánh Sai ở 1, 4, 8 và Đúng ở 6; mỗi ca còn lại lật đúng một điểm quyết định: 1 (WB_UC1.31_02), 4 (WB_UC1.31_04), 6 (WB_UC1.31_05 – không chọn đơn vị), 8 (WB_UC1.31_06).

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 1 | `!data.nationalId \|\| data.nationalId.length !== 12` | WB_UC1.31_02 | WB_UC1.31_01, 04, 05, 06 |
| 4 | `dup` | WB_UC1.31_04 | WB_UC1.31_01, 05, 06 |
| 6 | `data.orgUnitId` | WB_UC1.31_01, 06 | WB_UC1.31_05 |
| 8 | `!unit` | WB_UC1.31_06 | WB_UC1.31_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.31_01 | start → 1 → 3 → 4 → 6 → 7 → 8 → 10 → 11 → 12 → end | `{ ...B, nationalId: "001085012399", orgUnitId: <id Khoa CNTT> }` | Tạo thành công, `staffCode = "CB2026015"`, thuộc Khoa CNTT | Đúng như mong đợi |
| WB_UC1.31_02 | start → 1 → 2 → end | `{ ...B }` (không nhập `nationalId`) | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_04 | start → 1 → 3 → 4 → 5 → end | `{ ...B, nationalId: "034088034567" }` (CCCD đã có) | Lỗi "Số CCCD/CMND đã tồn tại" | Đúng như mong đợi |
| WB_UC1.31_05 | start → 1 → 3 → 4 → 6 → 10 → 11 → 12 → end | `{ ...B, nationalId: "001085012400" }` (không chọn đơn vị) | Tạo thành công, `staffCode = "CB2026015"`, `workStatus = "pending"`, chưa có đơn vị | Đúng như mong đợi |
| WB_UC1.31_06 | start → 1 → 3 → 4 → 6 → 7 → 8 → 9 → end | `{ ...B, nationalId: "001085012401", orgUnitId: "00000000-0000-4000-8000-000000000000" }` | Lỗi "Đơn vị không tồn tại" | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

*Kết luận C2:* bộ ca **{WB_UC1.31_01, WB_UC1.31_02, WB_UC1.31_04, WB_UC1.31_05, WB_UC1.31_06}** (5 ca) đạt C2 = 100%.

*Độ phức tạp cyclomatic* (trên đồ thị mục b): N = 12 đỉnh (start, 1, 2, 3, 4, 5, 6, 7, 8, 9, "10,11,12", end), E = 15 cạnh → **V(G) = E − N + 2 = 15 − 12 + 2 = 5**; đối chiếu: 4 điểm quyết định (1, 4, 6, 8) + 1 = 5.

*Các đường cơ sở:*

| Đường cơ sở | Đường đi | Cạnh mới | Ca |
|---|---|---|---|
| B1 | start → 1 → 3 → 4 → 6 → 7 → 8 → 10 → 11 → 12 → end | start→1, 1→3, 3→4, 4→6, 6→7, 7→8, 8→"10,11,12", "10,11,12"→end | WB_UC1.31_01 |
| B2 | start → 1 → 2 → end | 1→2, 2→end | WB_UC1.31_02 |
| B3 | start → 1 → 3 → 4 → 5 → end | 4→5, 5→end | WB_UC1.31_04 |
| B4 | start → 1 → 3 → 4 → 6 → 10 → 11 → 12 → end | 6→"10,11,12" | WB_UC1.31_05 |
| B5 | start → 1 → 3 → 4 → 6 → 7 → 8 → 9 → end | 8→9, 9→end | WB_UC1.31_06 |

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 1 tách thành **1a** `!data.nationalId` và **1b** `data.nationalId.length !== 12`; với `||`, 1a Đúng thì sang câu 2 luôn, không xét 1b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1a{"1a: !nationalId"}
    n1a -->|Đ| n2[2]
    n1a -->|S| n1b{"1b: độ dài ≠ 12"}
    n1b -->|Đ| n2
    n1b -->|S| n3[3]
    n3 --> n4{4}
    n4 -->|Đ| n5[5]
    n4 -->|S| n6{6}
    n6 -->|Đ| n7[7]
    n6 -->|S| n1012["10,11,12"]
    n7 --> n8{8}
    n8 -->|Đ| n9[9]
    n8 -->|S| n1012
    n2 --> E(((end)))
    n5 --> E
    n9 --> E
    n1012 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* với `||`, 1b chỉ được xét khi 1a Sai; WB_UC1.31_02 (không nhập CCCD) cho 1a Đúng nên không xét 1b, vì vậy cần thêm WB_UC1.31_03 có nhập CCCD nhưng chỉ 11 chữ số để 1b Đúng.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 1a | `!data.nationalId` | WB_UC1.31_02 | WB_UC1.31_01, 03, 04, 05, 06 |
| 1b | `data.nationalId.length !== 12` | WB_UC1.31_03 | WB_UC1.31_01, 04, 05, 06 |
| 4 | `dup` | WB_UC1.31_04 | WB_UC1.31_01, 05, 06 |
| 6 | `data.orgUnitId` | WB_UC1.31_01, 06 | WB_UC1.31_05 |
| 8 | `!unit` | WB_UC1.31_06 | WB_UC1.31_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.31_01 | start → 1a → 1b → 3 → 4 → 6 → 7 → 8 → 10 → 11 → 12 → end | `{ ...B, nationalId: "001085012399", orgUnitId: <id Khoa CNTT> }` | Tạo thành công, `staffCode = "CB2026015"` | Đúng như mong đợi |
| WB_UC1.31_02 | start → 1a → 2 → end | `{ ...B }` (không nhập `nationalId`) | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_03 | start → 1a → 1b → 2 → end | `{ ...B, nationalId: "00108501239" }` (11 chữ số) | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi |
| WB_UC1.31_04 | start → 1a → 1b → 3 → 4 → 5 → end | `{ ...B, nationalId: "034088034567" }` (CCCD đã có) | Lỗi "Số CCCD/CMND đã tồn tại" | Đúng như mong đợi |
| WB_UC1.31_05 | start → 1a → 1b → 3 → 4 → 6 → 10 → 11 → 12 → end | `{ ...B, nationalId: "001085012400" }` (không chọn đơn vị) | Tạo thành công, `staffCode = "CB2026015"`, chưa có đơn vị | Đúng như mong đợi |
| WB_UC1.31_06 | start → 1a → 1b → 3 → 4 → 6 → 7 → 8 → 9 → end | `{ ...B, nationalId: "001085012401", orgUnitId: "00000000-0000-4000-8000-000000000000" }` | Lỗi "Đơn vị không tồn tại" | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (1a, 1b, 4, 6, 8 đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.31_01, WB_UC1.31_02, WB_UC1.31_03, WB_UC1.31_04, WB_UC1.31_05, WB_UC1.31_06}** (6 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của tham số `data`; đỉnh `if` là đỉnh `Null`, biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 3, 6, 10 (`throw`) và 13 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `data` – def tham số |
| 2 | `if (!data.nationalId \|\| data.nationalId.length !== 12)` (câu 1) |
| 3 | `throw new Error("Số CCCD/CMND không hợp lệ")` (câu 2) |
| 4 | `const dup = await db.findByNationalId(data.nationalId)` (câu 3) |
| 5 | `if (dup)` (câu 4) |
| 6 | `throw new Error("Số CCCD/CMND đã tồn tại")` (câu 5) |
| 7 | `if (data.orgUnitId)` (câu 6) |
| 8 | `const unit = await db.findOrgUnit(data.orgUnitId)` (câu 7) |
| 9 | `if (!unit)` (câu 8) |
| 10 | `throw new Error("Đơn vị không tồn tại")` (câu 9) |
| 11 | `const staffCode = await db.nextStaffCode()` (câu 10) |
| 12 | `const emp = await db.insertEmployee({ ...data, staffCode, workStatus: "pending" })` (câu 11) |
| 13 | `return emp` (câu 12) |

```mermaid
flowchart TD
    n1["1: data"] --> n2{"2: Null"}
    n2 -->|"!nationalId OR length ≠ 12"| n3(["3: throw"])
    n2 -->|"~(!nationalId OR length ≠ 12)"| n4["4: dup = findByNationalId(data.nationalId)"]
    n4 --> n5{"5: Null"}
    n5 -->|"dup"| n6(["6: throw"])
    n5 -->|"~dup"| n7{"7: Null"}
    n7 -->|"data.orgUnitId"| n8["8: unit = findOrgUnit(data.orgUnitId)"]
    n7 -->|"~data.orgUnitId"| n11["11: staffCode = nextStaffCode()"]
    n8 --> n9{"9: Null"}
    n9 -->|"!unit"| n10(["10: throw"])
    n9 -->|"~(!unit)"| n11
    n11 --> n12["12: emp = insertEmployee({...data, staffCode, …})"]
    n12 --> n13(["13: return emp"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {data} | {} |
| 2 | {} | {} |
| 3 | {} | {} |
| 4 | {dup} | {data} |
| 5 | {} | {} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {unit} | {data} |
| 9 | {} | {} |
| 10 | {} | {} |
| 11 | {staffCode} | {} |
| 12 | {emp} | {data, staffCode} |
| 13 | {} | {emp} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `4→5`, `8→9`, `11→12`, `12→13` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (2, 3) | `!data.nationalId \|\| data.nationalId.length !== 12` | {data} |
| (2, 4) | `~(!data.nationalId \|\| data.nationalId.length !== 12)` | {data} |
| (5, 6) | `dup` | {dup} |
| (5, 7) | `~dup` | {dup} |
| (7, 8) | `data.orgUnitId` | {data} |
| (7, 11) | `~data.orgUnitId` | {data} |
| (9, 10) | `!unit` | {unit} |
| (9, 11) | `~(!unit)` | {unit} |

*Các biến:* hàm có **5 biến** – `data` (tham số), `dup`, `unit`, `staffCode`, `emp` (biến cục bộ), mỗi biến có đúng một def.

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | data | 1 | c-use đỉnh 4 | 1-2-4 |
| 2 | data | 1 | c-use đỉnh 8 | 1-2-4-5-7-8 |
| 3 | data | 1 | c-use đỉnh 12 | 1-2-4-5-7-11-12; 1-2-4-5-7-8-9-11-12 |
| 4 | data | 1 | p-use cạnh (2, 3) | 1-2-3 |
| 5 | data | 1 | p-use cạnh (2, 4) | 1-2-4 |
| 6 | data | 1 | p-use cạnh (7, 8) | 1-2-4-5-7-8 |
| 7 | data | 1 | p-use cạnh (7, 11) | 1-2-4-5-7-11 |
| 8 | dup | 4 | p-use cạnh (5, 6) | 4-5-6 |
| 9 | dup | 4 | p-use cạnh (5, 7) | 4-5-7 |
| 10 | unit | 8 | p-use cạnh (9, 10) | 8-9-10 |
| 11 | unit | 8 | p-use cạnh (9, 11) | 8-9-11 |
| 12 | staffCode | 11 | c-use đỉnh 12 | 11-12 |
| 13 | emp | 12 | c-use đỉnh 13 | 12-13 |

Không biến nào bị gán lại sau khi gán lần đầu và hàm không có vòng lặp, nên mọi đường trong bảng đều là def-clear; không có bất thường dòng dữ liệu (biến nào cũng được gán trước khi dùng và được dùng sau khi gán).

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-4-5-7-8-9-11-12-13 (CCCD hợp lệ, chưa có, chọn đơn vị có thật)
- **P2** = 1-2-3 (CCCD thiếu hoặc sai độ dài)
- **P3** = 1-2-4-5-6 (CCCD đã có)
- **P4** = 1-2-4-5-7-11-12-13 (không chọn đơn vị)
- **P5** = 1-2-4-5-7-8-9-10 (đơn vị không tồn tại)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `data` | {P1}: P1 chứa 1-2-4 (def tại 1 → c-use tại 4) | {P1}: P1 chứa 1-2-4, 1-2-4-5-7-8, 1-2-4-5-7-8-9-11-12 → tới cả 3 c-use | {P1, P2, P4}: (2, 3) chỉ ở P2; (2, 4), (7, 8) ở P1; (7, 11) chỉ ở P4 | {P1, P2, P4}: P4 phủ thêm 1-2-4-5-7-11-12 và 1-2-4-5-7-11 |
| `dup` | {P1} (4-5-7) | không áp dụng – `dup` không có c-use | {P1, P3}: 4-5-7 ở P1, 4-5-6 ở P3 | {P1, P3} |
| `unit` | {P1} (8-9-11) | không áp dụng – không có c-use | {P1, P5}: 8-9-11 ở P1, 8-9-10 ở P5 | {P1, P5} |
| `staffCode` | {P1} (11-12) | {P1} | không áp dụng – không có p-use | {P1} |
| `emp` | {P1} (12-13) | {P1} | không áp dụng – không có p-use | {P1} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `~(!nationalId ∨ length ≠ 12)` ∧ `~dup` ∧ `data.orgUnitId` ∧ `~(!unit)` | `nationalId` 12 ký tự chưa có (`001085012399`), `orgUnitId` = Khoa CNTT |
| P2 | `!nationalId ∨ length ≠ 12` | không có `nationalId` |
| P3 | `~(!nationalId ∨ length ≠ 12)` ∧ `dup` | `nationalId` = "034088034567" đã có (CB2025103) |
| P4 | `~(!nationalId ∨ length ≠ 12)` ∧ `~dup` ∧ `~data.orgUnitId` | `nationalId` = "001085012400" chưa có, không có `orgUnitId` |
| P5 | `~(!nationalId ∨ length ≠ 12)` ∧ `~dup` ∧ `data.orgUnitId` ∧ `!unit` | `nationalId` = "001085012401", `orgUnitId` = "00000000-0000-4000-8000-000000000000" |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.31_01 | P1 | `{ ...B, nationalId: "001085012399", orgUnitId: <id Khoa CNTT> }` | Tạo thành công, `staffCode = "CB2026015"`, `workStatus = "pending"` | Đúng như mong đợi | All-defs của cả 5 biến; All-c-uses của `data`, `staffCode`, `emp` |
| DF_UC1.31_02 | P2 | `{ ...B }` (không có `nationalId`) | Lỗi "Số CCCD/CMND không hợp lệ" | Đúng như mong đợi | All-p-uses của `data` (cạnh (2, 3)) |
| DF_UC1.31_03 | P3 | `{ ...B, nationalId: "034088034567" }` (CCCD đã có) | Lỗi "Số CCCD/CMND đã tồn tại" | Đúng như mong đợi | All-p-uses của `dup` (cạnh (5, 6)) |
| DF_UC1.31_04 | P4 | `{ ...B, nationalId: "001085012400" }` | Tạo thành công, `staffCode = "CB2026015"`, chưa có đơn vị | Đúng như mong đợi | All-p-uses của `data` (cạnh (7, 11)); du-path 1-2-4-5-7-11-12 của `data` |
| DF_UC1.31_05 | P5 | `{ ...B, nationalId: "001085012401", orgUnitId: "00000000-0000-4000-8000-000000000000" }` | Lỗi "Đơn vị không tồn tại" | Đúng như mong đợi | All-p-uses của `unit` (cạnh (9, 10)) |

*Kết luận dòng dữ liệu:* bộ 5 ca **{DF_UC1.31_01 … DF_UC1.31_05}** (trùng WB_UC1.31_01, 02, 04, 05, 06) đạt **All-du-paths** cho cả 5 biến `data`, `dup`, `unit`, `staffCode`, `emp`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs. Ca WB_UC1.31_03 (CCCD 11 chữ số) đi cùng đường P2 nên không cần cho dòng dữ liệu; nó chỉ cần cho C3.

---

#### 11.4. Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `createEmployee(data)`; mã kiểm thử nằm trong khối `describe("createEmployee …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function createEmployee(data) {
  if (!data.nationalId || data.nationalId.length !== 12)           // 1
    throw new Error("Số CCCD/CMND không hợp lệ");                  // 2
  const dup = await db.findByNationalId(data.nationalId);          // 3
  if (dup)                                                         // 4
    throw new Error("Số CCCD/CMND đã tồn tại");                    // 5
  if (data.orgUnitId) {                                            // 6
    const unit = await db.findOrgUnit(data.orgUnitId);             // 7
    if (!unit)                                                     // 8
      throw new Error("Đơn vị không tồn tại");                     // 9
  }
  const staffCode = await db.nextStaffCode();                      // 10
  const emp = await db.insertEmployee({ ...data, staffCode, workStatus: "pending" }); // 11
  return emp;                                                      // 12
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `data` (dữ liệu biểu mẫu: `HS_GOC` cộng với `nationalId`, `orgUnitId`) và **giá trị do CSDL trả về** ở bốn lời gọi: câu 3 `db.findByNationalId` (CCCD đã có chưa), câu 7 `db.findOrgUnit` (đơn vị có tồn tại không), câu 10 `db.nextStaffCode` (mã cán bộ tiếp theo) và câu 11 `db.insertEmployee` (bản ghi vừa lưu). Cả bốn được thay bằng **stub** qua hàm `givenEmployeeData({ cccdDaCo, maTiepTheo })`: `cccdDaCo` là danh sách CCCD đã có, chỉ `u-cntt` là đơn vị tồn tại, `maTiepTheo` là mã cán bộ sẽ sinh. *Đầu ra của đơn vị* là hồ sơ `return` ở câu 12 hoặc lỗi `throw` ở câu 2, 5, 9; ngoài ra còn kiểm tra **tác dụng phụ** – câu 11 `db.insertEmployee` có được gọi hay không (có gọi nghĩa là đã ghi CSDL) và câu 7 `db.findOrgUnit` có bị bỏ qua khi không chọn đơn vị.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 1 `!data.nationalId` (1a) | Đ | `nationalId = ""` (để trống) | Câu 2: lỗi "Số CCCD/CMND không hợp lệ"; `insertEmployee` không được gọi | UT_02 |
| | S | Có `nationalId` | (xét tiếp 1b) | UT_01, 03, 04, 05, 06, 07 |
| Câu 1 `data.nationalId.length !== 12` (1b) | Đ | `nationalId` 11 chữ số | Như câu 2 ở trên | UT_03 |
| | S | `nationalId` đủ 12 ký tự | (đi tiếp câu 3) | UT_01, 04, 05, 06, 07 |
| Câu 4 `if (dup)` | Đ | Stub `findByNationalId` → hồ sơ đã có (`cccdDaCo` chứa CCCD) | Câu 5: lỗi "Số CCCD/CMND đã tồn tại"; `insertEmployee` không được gọi | UT_04 |
| | S | Stub `findByNationalId` → `undefined` | (đi tiếp câu 6) | UT_01, 05, 06 |
| Câu 6 `if (data.orgUnitId)` | Đ | Có `orgUnitId` | (đi tiếp câu 7) | UT_01, 06 |
| | S | Không có `orgUnitId` | `findOrgUnit` **không** được gọi; câu 10–12 tạo hồ sơ chưa có đơn vị | UT_05 |
| Câu 8 `if (!unit)` | Đ | Stub `findOrgUnit` → `undefined` (đơn vị không tồn tại) | Câu 9: lỗi "Đơn vị không tồn tại"; `insertEmployee` không được gọi | UT_06 |
| | S | Stub `findOrgUnit("u-cntt")` → Khoa CNTT | Câu 10–12: hồ sơ có `staffCode` = giá trị stub `nextStaffCode`, `workStatus = "pending"` | UT_01 |

Sáu ca UT_01–06 trùng đường đi với 6 ca hộp trắng WB_UC1.31_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Ngoài ra thêm ca UT_07 thiết kế theo đặc tả UC 1.31 (X4 – CCCD chỉ gồm chữ số), không xuất phát từ mã nguồn.

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.31 (cột *Dữ liệu kiểm thử* và "dữ liệu chuẩn"); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.31_01–06). Mỗi ca hộp đen được chuyển thành tham số `data` (ngày `dd/mm/yyyy` đổi sang `yyyy-mm-dd`, giới tính `Nam` / `Nữ` thành `NAM` / `NU`) và giá trị stub: "CCCD đã có trong CSDL" → `cccdDaCo`; "mã sinh `CB2026015`" → `maTiepTheo`. Hàm `createEmployee` chỉ kiểm tra X4 (CCCD) và X11 (đơn vị); các ràng buộc X1–X3, X5–X10 và file Excel X12 được kiểm tra ở biểu mẫu, nên các ca hộp đen TC_UC1.31_01–06, 11–26, 29–32, 34–37 không có ca đơn vị tương ứng ở đây. TC_UC1.31_10 (CCCD 13 chữ số) đi cùng nhánh 1b Đ với TC_UC1.31_09 nên không cài thêm. Nhánh "đơn vị không tồn tại" không xảy ra được từ giao diện (danh sách chỉ chứa đơn vị có thật) nên không có ca hộp đen; dữ liệu của UT_06 **bổ sung từ hộp trắng**.

**c) Bảng ca kiểm thử**

Dữ liệu gốc `HS_GOC` (dữ liệu chuẩn của hộp đen): Lê Hoàng Long, sinh 1985-05-15, nam, `long.lh@tlu.edu.vn`, `0987650001`.

| Mã ca | Ca hộp trắng / nguồn | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số `data`) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.31_01 | WB_UC1.31_01 (P1) | TC_UC1.31_28 | `HS_GOC`, `nationalId = "001085012399"`, `orgUnitId = "u-cntt"` | `findByNationalId` → `undefined`; `findOrgUnit` → Khoa CNTT; `nextStaffCode` → `CB2026015`; `insertEmployee` → `{ id: "e-new", ...data }` | Hồ sơ có `staffCode = "CB2026015"`, `workStatus = "pending"`, `orgUnitId = "u-cntt"` | Đạt |
| UT_UC1.31_02 | WB_UC1.31_02 (P2, 1a Đ) | TC_UC1.31_07 | `HS_GOC`, `nationalId = ""`, `orgUnitId = "u-cntt"` | (không được dùng tới) | Lỗi "Số CCCD/CMND không hợp lệ"; `insertEmployee` không được gọi | Đạt |
| UT_UC1.31_03 | WB_UC1.31_03 (P2, 1b Đ) | TC_UC1.31_09 | `HS_GOC`, `nationalId = "00108501239"` (11 chữ số), `orgUnitId = "u-cntt"` | (không được dùng tới) | Lỗi "Số CCCD/CMND không hợp lệ"; `insertEmployee` không được gọi | Đạt |
| UT_UC1.31_04 | WB_UC1.31_04 (P3) | TC_UC1.31_27 | `HS_GOC`, `nationalId = "034088034567"`, `orgUnitId = "u-cntt"` | `findByNationalId` → hồ sơ đã có (`cccdDaCo = ["034088034567"]`) | Lỗi "Số CCCD/CMND đã tồn tại"; `insertEmployee` không được gọi | Đạt |
| UT_UC1.31_05 | WB_UC1.31_05 (P4) | TC_UC1.31_33 | `Anna Müller`, `1990-08-20`, `NU`, `nationalId = "276090012301"`, `anna.m@tlu.edu.vn`, `+84 912 345 678`, `isForeigner = true`, Visa `VN2026777`, Hộ chiếu `C7654321`, GPLĐ `LD-2026-101`; không có `orgUnitId` | `findByNationalId` → `undefined`; `nextStaffCode` → `CB2026015`; `insertEmployee` → `{ id: "e-new", ...data }` | Hồ sơ có `staffCode = "CB2026015"`, `workStatus = "pending"`, lưu `visaNo`; `orgUnitId` không có; `findOrgUnit` không được gọi | Đạt |
| UT_UC1.31_06 | WB_UC1.31_06 (P5) | – (bổ sung từ hộp trắng) | `HS_GOC`, `nationalId = "001085012401"`, `orgUnitId = "00000000-0000-4000-8000-000000000000"` | `findByNationalId` → `undefined`; `findOrgUnit` → `undefined` | Lỗi "Đơn vị không tồn tại"; `insertEmployee` không được gọi | Đạt |
| UT_UC1.31_07 | Đặc tả UC 1.31, X4 | TC_UC1.31_08 | `HS_GOC`, `nationalId = "00108501239A"` (đủ 12 ký tự nhưng có chữ cái), `orgUnitId = "u-cntt"` | `findByNationalId` → `undefined`; `nextStaffCode` → `CB2026015` | Lỗi "Số CCCD/CMND không hợp lệ" | **Không đạt** – `promise resolved "{ id: 'e-new', …(9) }" instead of rejecting` |

**d) Mã kiểm thử**

```ts
describe("createEmployee – UC 1.31 Thêm mới hồ sơ nhân sự", () => {
  test("UT_UC1.31_01 Test_CreateEmployee_DuLieuHopLeCoDonVi_TaoThanhCong", async () => {
    // Dữ liệu: TC_UC1.31_28
    givenEmployeeData({ cccdDaCo: [CCCD_DA_CO] });

    const emp = await createEmployee({ ...HS_GOC, nationalId: CCCD_CHUAN, orgUnitId: "u-cntt" });

    expect(emp).toMatchObject({ staffCode: "CB2026015", workStatus: "pending", orgUnitId: "u-cntt" });
  });

  test("UT_UC1.31_02 Test_CreateEmployee_ThieuCCCD_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.31_07
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, nationalId: "", orgUnitId: "u-cntt" })).rejects.toThrow("Số CCCD/CMND không hợp lệ");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_03 Test_CreateEmployee_CCCD11ChuSo_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.31_09
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, nationalId: "00108501239", orgUnitId: "u-cntt" })).rejects.toThrow("Số CCCD/CMND không hợp lệ");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_04 Test_CreateEmployee_CCCDDaTonTai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.31_27
    givenEmployeeData({ cccdDaCo: [CCCD_DA_CO] });

    await expect(createEmployee({ ...HS_GOC, nationalId: CCCD_DA_CO, orgUnitId: "u-cntt" }))
      .rejects.toThrow("Số CCCD/CMND đã tồn tại");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_05 Test_CreateEmployee_KhongChonDonVi_TaoThanhCong", async () => {
    // Dữ liệu: TC_UC1.31_33 (người nước ngoài, để trống Đơn vị công tác)
    givenEmployeeData({ cccdDaCo: [CCCD_DA_CO] });

    const emp = await createEmployee({ fullName: "Anna Müller", dob: "1990-08-20", gender: "NU", nationalId: "276090012301",
      email: "anna.m@tlu.edu.vn", phone: "+84 912 345 678", isForeigner: true,
      visaNo: "VN2026777", passportNo: "C7654321", workPermitNo: "LD-2026-101" });

    expect(emp).toMatchObject({ staffCode: "CB2026015", workStatus: "pending", visaNo: "VN2026777" });
    expect(emp.orgUnitId).toBeUndefined();
    expect(db.findOrgUnit).not.toHaveBeenCalled();
  });

  test("UT_UC1.31_06 Test_CreateEmployee_DonViKhongTonTai_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.31_06): giao diện chỉ cho chọn đơn vị có thật
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, nationalId: "001085012401",
      orgUnitId: "00000000-0000-4000-8000-000000000000" })).rejects.toThrow("Đơn vị không tồn tại");
    expect(db.insertEmployee).not.toHaveBeenCalled();
  });

  // Ca dưới thiết kế theo đặc tả UC 1.31 (không có trong bộ ca hộp trắng).
  test("UT_UC1.31_07 Test_CreateEmployee_CCCDCoChuCai_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.31_08
    givenEmployeeData();

    await expect(createEmployee({ ...HS_GOC, nationalId: "00108501239A", orgUnitId: "u-cntt" }),
      "đặc tả X4: CCCD chỉ gồm chữ số").rejects.toThrow("Số CCCD/CMND không hợp lệ");
  });
});
```

Ca UT_UC1.31_07 được thiết kế theo đặc tả UC 1.31 (X4), không có trong bộ ca hộp trắng.

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenEmployeeData()` dựng stub cho cả bốn lời gọi CSDL; tham số `cccdDaCo` quy định `findByNationalId` có tìm thấy CCCD hay không (câu 4), `maTiepTheo` quy định `nextStaffCode` trả về mã nào (câu 10, mặc định `CB2026015`); `findOrgUnit` chỉ tìm thấy `u-cntt` (câu 8); `insertEmployee` trả lại đúng dữ liệu được ghi kèm `id: "e-new"` (câu 11).
- **Act** (thực hiện) ← cột *Đầu vào (tham số `data`)*: gọi `await createEmployee({ ...HS_GOC, ... })` với đúng CCCD, đơn vị của ca hộp đen (chú thích `// Dữ liệu: TC_UC1.31_xx`).
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: hồ sơ trả về ở câu 12 kiểm tra bằng `toMatchObject({ staffCode, workStatus, ... })`; lỗi ở câu 2, 5, 9 kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc có / không ghi CSDL kiểm tra bằng `expect(db.insertEmployee).not.toHaveBeenCalled()`, việc bỏ qua câu 7 bằng `expect(db.findOrgUnit).not.toHaveBeenCalled()`.

| Test | Arrange (lấy từ giá trị stub) | Act (lấy từ đầu vào) | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.31_01 | `givenEmployeeData({ cccdDaCo: [CCCD_DA_CO] })`: CCCD chuẩn chưa có → câu 4 S; `u-cntt` tồn tại → câu 8 S; mã tiếp theo `CB2026015` | `createEmployee({ ...HS_GOC, nationalId: CCCD_CHUAN, orgUnitId: "u-cntt" })` | `toMatchObject({ staffCode: "CB2026015", workStatus: "pending", orgUnitId: "u-cntt" })` (câu 10–12 đã chạy) |
| UT_UC1.31_02 | `givenEmployeeData()` | `nationalId: ""` → 1a Đ | `rejects.toThrow` đúng thông báo câu 2; `insertEmployee` không được gọi |
| UT_UC1.31_03 | `givenEmployeeData()` | `nationalId: "00108501239"` → 1a S, 1b Đ | Như UT_UC1.31_02 |
| UT_UC1.31_04 | `givenEmployeeData({ cccdDaCo: [CCCD_DA_CO] })` → `findByNationalId` tìm thấy → câu 4 Đ | `nationalId: CCCD_DA_CO` | `rejects.toThrow` đúng thông báo câu 5; `insertEmployee` không được gọi |
| UT_UC1.31_05 | `givenEmployeeData({ cccdDaCo: [CCCD_DA_CO] })`; CCCD `276090012301` mới → câu 4 S | Dữ liệu Anna Müller, không có `orgUnitId` → câu 6 S | `staffCode = "CB2026015"`, `workStatus = "pending"`, `visaNo` được lưu; `emp.orgUnitId` là `undefined`; `findOrgUnit` không được gọi (chứng minh đã bỏ qua câu 7) |
| UT_UC1.31_06 | `givenEmployeeData()` → `findOrgUnit` không tìm thấy id lạ → câu 8 Đ | `orgUnitId: "00000000-0000-4000-8000-000000000000"` | `rejects.toThrow` đúng thông báo câu 9; `insertEmployee` không được gọi |
| UT_UC1.31_07 | `givenEmployeeData()` | `nationalId: "00108501239A"` | `rejects.toThrow("Số CCCD/CMND không hợp lệ")` theo đặc tả X4; thông điệp `"đặc tả X4: …"` giải thích khi test không đạt |

#### 11.5. Kiểm thử tự động

**Kiểm thử bằng Playwright:** 37 ca kiểm thử hộp đen, mỗi ca một `test(...)` mang đúng mã ca. Kết quả chạy thực tế: **12 đạt / 25 không đạt**.

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.31_01 | Hủy khi đang nhập | Dữ liệu chuẩn | Quay lại danh sách nhân sự; không có hồ sơ CCCD `001085012399`. | `TC_UC1.31_01` (mục b) |
| TC_UC1.31_02 | Họ tên để trống | Họ tên: *(trống)* | Báo "Họ tên không được để trống"; đánh dấu tab Thông tin chung; không tạo hồ sơ. | `TC_UC1.31_02` (mục b) |
| TC_UC1.31_03 | Họ tên có chữ số | Họ tên: `Lê Hoàng Long 2` | Báo "Họ tên chỉ được chứa chữ cái và khoảng trắng"; không tạo hồ sơ. | `TC_UC1.31_03` (mục b) |
| TC_UC1.31_04 | Ngày sinh để trống | Ngày sinh: *(trống)* | Báo "Ngày sinh không được để trống"; không tạo hồ sơ. | `TC_UC1.31_04` (mục b) |
| TC_UC1.31_05 | Ngày sinh không có thật | Ngày sinh: `31/02/1985` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_05` (mục b) |
| TC_UC1.31_06 | Chưa chọn giới tính | Giới tính: *(chưa chọn)* | Báo "Giới tính không được để trống"; không tạo hồ sơ. | `TC_UC1.31_06` (mục b) |
| TC_UC1.31_07 | CCCD để trống | CCCD: *(trống)* | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_07` (mục b) |
| TC_UC1.31_08 | CCCD có chữ cái | CCCD: `00108501239A` (12 ký tự) | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_08` (mục b) |
| TC_UC1.31_09 | CCCD 11 chữ số (min-) | CCCD: `00108501239` | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_09` (mục b) |
| TC_UC1.31_10 | CCCD 13 chữ số (max+) | CCCD: `0010850123990` | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_10` (mục b) |
| TC_UC1.31_11 | Email để trống | Email: *(trống)* | Báo "Email không được để trống"; không tạo hồ sơ. | `TC_UC1.31_11` (mục b) |
| TC_UC1.31_12 | Email sai định dạng | Email: `long.lh@` | Báo "Email không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_12` (mục b) |
| TC_UC1.31_13 | SĐT để trống | SĐT: *(trống)* | Báo "SĐT liên hệ không được để trống"; không tạo hồ sơ. | `TC_UC1.31_13` (mục b) |
| TC_UC1.31_14 | SĐT có chữ cái | SĐT: `09876abc01` | Báo "Số điện thoại không hợp lệ (chỉ được nhập số)"; không tạo hồ sơ. | `TC_UC1.31_14` (mục b) |
| TC_UC1.31_15 | Thiếu ảnh chân dung | Ảnh chân dung: *(không tải)* | Báo "Ảnh chân dung không được để trống"; đánh dấu tab Ảnh chân dung; không tạo hồ sơ. | `TC_UC1.31_15` (mục b) |
| TC_UC1.31_16 | Ảnh chân dung sai loại tệp | Ảnh chân dung: `chan_dung.pdf` | Báo "Ảnh chân dung phải là tệp .jpg hoặc .png"; không tạo hồ sơ. | `TC_UC1.31_16` (mục b) |
| TC_UC1.31_17 | Bằng cấp không phải tệp PDF | Bản bằng cấp: `bang_ths.docx` | Báo "Bằng cấp phải là tệp PDF"; đánh dấu tab Bằng cấp; không tạo hồ sơ. | `TC_UC1.31_17` (mục b) |
| TC_UC1.31_18 | Không có quá trình công tác | Quá trình công tác: *(trống)* | Báo "Quá trình công tác không được để trống"; đánh dấu tab Quá trình công tác; không tạo hồ sơ. | `TC_UC1.31_18` (mục b) |
| TC_UC1.31_19 | Ngày công tác không có thật | Công tác từ `01/09/2008` đến `31/09/2008` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_19` (mục b) |
| TC_UC1.31_20 | Đến ngày bằng Từ ngày (min-) | Công tác từ `01/09/2008` đến `01/09/2008` | Báo "Ngày kết thúc phải sau ngày bắt đầu"; không tạo hồ sơ. | `TC_UC1.31_20` (mục b) |
| TC_UC1.31_21 | Không có chứng chỉ | Chứng chỉ: *(trống)* | Báo "Thông tin chứng chỉ không được để trống"; đánh dấu tab Chứng chỉ; không tạo hồ sơ. | `TC_UC1.31_21` (mục b) |
| TC_UC1.31_22 | Ngày hết hạn chứng chỉ không có thật | Chứng chỉ cấp `10/05/2024`, hết hạn `31/04/2026` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_22` (mục b) |
| TC_UC1.31_23 | Ngày hết hạn trước Ngày cấp 1 ngày (min-) | Chứng chỉ cấp `10/05/2024`, hết hạn `09/05/2024` | Báo "Ngày hết hạn không được trước ngày cấp"; không tạo hồ sơ. | `TC_UC1.31_23` (mục b) |
| TC_UC1.31_24 | Người nước ngoài thiếu Số Visa | Số Visa: *(trống)* | Sau khi tích, hiện thêm 7 trường mở rộng; báo "Số Visa không được để trống"; đánh dấu tab Người nước ngoài; không tạo hồ sơ. | `TC_UC1.31_24` (mục b) |
| TC_UC1.31_25 | Người nước ngoài – ngày hết hạn Visa không có thật | Ngày hết hạn Visa: `31/06/2028` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | `TC_UC1.31_25` (mục b) |
| TC_UC1.31_26 | Người nước ngoài – GPLĐ không phải PDF | PDF GPLĐ: `gpld_anna.docx` | Báo "Giấy phép lao động phải là tệp PDF"; không tạo hồ sơ. | `TC_UC1.31_26` (mục b) |
| TC_UC1.31_27 | CCCD đã tồn tại | CCCD: `034088034567` (của CB2025103) | Báo "Số CCCD/CMND đã tồn tại"; không tạo hồ sơ. | `TC_UC1.31_27` (mục b) |
| TC_UC1.31_28 | Thêm thành công – giá trị danh nghĩa | Dữ liệu chuẩn (CCCD `001085012399` – 12 chữ số, công tác đến `01/09/2012`, chứng chỉ hết hạn `10/05/2026`, Đơn vị `Khoa CNTT`) | Báo "Thêm mới hồ sơ nhân sự thành công"; sinh mã `CB2026015`; Trạng thái hợp đồng "Chưa hợp đồng", Trạng thái làm việc "Đang chờ xét"; hồ sơ thuộc Khoa CNTT; lịch sử ghi nhận việc tạo hồ sơ. | `TC_UC1.31_28` (mục b) |
| TC_UC1.31_29 | Đến ngày công tác sau Từ ngày 1 ngày (min) | Công tác đến `02/09/2008`; CCCD `001085012400` | Như TC_UC1.31_28. | `TC_UC1.31_29` (mục b) |
| TC_UC1.31_30 | Đến ngày công tác sau Từ ngày 2 ngày (min+) | Công tác đến `03/09/2008`; CCCD `001085012401` | Như TC_UC1.31_28. | `TC_UC1.31_30` (mục b) |
| TC_UC1.31_31 | Ngày hết hạn chứng chỉ bằng Ngày cấp (min) | Chứng chỉ hết hạn `10/05/2024`; CCCD `001085012402` | Như TC_UC1.31_28. | `TC_UC1.31_31` (mục b) |
| TC_UC1.31_32 | Ngày hết hạn chứng chỉ sau Ngày cấp 1 ngày (min+) | Chứng chỉ hết hạn `11/05/2024`; CCCD `001085012403` | Như TC_UC1.31_28. | `TC_UC1.31_32` (mục b) |
| TC_UC1.31_33 | Người nước ngoài đủ trường mở rộng, chưa chọn đơn vị | Họ tên `Anna Müller`, Ngày sinh `20/08/1990`, Giới tính `Nữ`, CCCD `276090012301`, Email `anna.m@tlu.edu.vn`, SĐT `+84 912 345 678`; Visa `VN2026777`, Hộ chiếu `C7654321`, GPLĐ `LD-2026-101` (cùng hết hạn `30/06/2028`), `gpld_anna.pdf`; Đơn vị: *(trống)* | Báo thành công; sinh mã `CB2026015`; "Chưa hợp đồng", "Đang chờ xét"; hồ sơ chưa gắn đơn vị; lưu đủ 7 trường mở rộng. | `TC_UC1.31_33` (mục b) |
| TC_UC1.31_34 | Excel – tệp không phải .xlsx | Tệp: `ds_nhansu.csv` | Báo "Định dạng file không hợp lệ"; không tạo hồ sơ nào. | `TC_UC1.31_34` (mục b) |
| TC_UC1.31_35 | Excel – sai cấu trúc cột | Tệp: `ds_sai_cot.xlsx` (thiếu cột "Số CCCD") | Báo "File không đúng cấu trúc cột của file mẫu"; không tạo hồ sơ nào. | `TC_UC1.31_35` (mục b) |
| TC_UC1.31_36 | Excel – có dòng dữ liệu lỗi | Tệp: `ds_5_thieu.xlsx` (5 dòng; dòng 3 trống Email, dòng 5 Ngày sinh `31/02/1990`) | Báo "Dòng 3: Email không được để trống", "Dòng 5: Ngày không hợp lệ"; không tạo hồ sơ nào (kể cả 3 dòng đúng); quay lại bước tải tệp. | `TC_UC1.31_36` (mục b) |
| TC_UC1.31_37 | Excel – file mẫu hợp lệ | Tệp: `ds_3_nhansu.xlsx` (CCCD `001086012301` → `001086012303`) | Màn hình có liên kết tải file mẫu; tạo 3 hồ sơ mã `CB2026015` → `CB2026017`, đều "Chưa hợp đồng", "Đang chờ xét"; báo thành công. | `TC_UC1.31_37` (mục b) |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.31: THÊM MỚI HỒ SƠ NHÂN SỰ (Ngô Quang Tùng)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.31_01 … TC_UC1.31_37.
import path from "node:path";
import type { Page } from "@playwright/test";
import { sql } from "./support/db";
import { resetSampleStaff } from "./support/employees";
import { FILES_DIR } from "./support/contracts";
import { expect, expectMessage, expectMessageSoft, isoDate, loginTccb, pressButton, test, typeDate } from "./support/fixtures";

type Job = { workplace: string; from: string; to: string } | null;
type Cert = { name: string; issuedBy: string; issuedOn: string; expiresOn: string } | null;
type Foreign = { visa: string; visaExpiry: string; passport: string; passportExpiry: string; permit: string; permitExpiry: string; permitPdf: string } | null;
type Data = {
  fullName: string; dob: string; gender: string | null; cccd: string; email: string; phone: string;
  hometown: string; address: string; portrait: string | null; education: string; rank: string;
  family: { relation: string; name: string }; bank: { name: string; no: string };
  party: { type: string; joinedOn: string; details: string };
  degree: { name: string; school: string; pdf: string | null };
  job: Job; cert: Cert; foreign: Foreign; unit: string | null;
};

/** Dữ liệu chuẩn (X1–X11). Trường bắt buộc của biểu mẫu mà bảng ca không cho giá trị: ghi "(bổ sung)". */
const STD: Data = {
  fullName: "Lê Hoàng Long", dob: "15/05/1985", gender: "Nam", cccd: "001085012399",
  email: "long.lh@tlu.edu.vn", phone: "0987650001",
  hometown: "Nam Định", address: "175 Tây Sơn, Đống Đa, Hà Nội", portrait: "chan_dung.jpg",
  education: "12/12", rank: "Thạc sĩ",
  family: { relation: "Cha", name: "Lê Văn Hùng" },
  bank: { name: "Vietcombank", no: "0011004455667" },
  party: { type: "Đoàn", joinedOn: "26/03/2001", details: "Vào Đoàn TNCS Hồ Chí Minh" }, // details (bổ sung)
  degree: { name: "Thạc sĩ Khoa học máy tính", school: "Trường Đại học Thủy Lợi", pdf: "bang_ths.pdf" }, // school (bổ sung)
  job: { workplace: "Trường ĐH Bách khoa Hà Nội", from: "01/09/2008", to: "01/09/2012" },
  cert: { name: "Chứng chỉ tiếng Anh B2", issuedBy: "IIG Việt Nam", issuedOn: "10/05/2024", expiresOn: "10/05/2026" }, // issuedBy (bổ sung)
  foreign: null,
  unit: "Khoa CNTT",
};
const FOREIGN: NonNullable<Foreign> = {
  visa: "VN2026777", visaExpiry: "30/06/2028", passport: "C7654321", passportExpiry: "30/06/2028",
  permit: "LD-2026-101", permitExpiry: "30/06/2028", permitPdf: "gpld_anna.pdf",
};

/** Số CCCD mà các ca có thể tạo ra – xóa trước mỗi ca. */
const CREATED_CCCD = [
  "001085012399", "001085012400", "001085012401", "001085012402", "001085012403", "276090012301",
  "001086012301", "001086012302", "001086012303", "001086012311", "001086012312", "001086012313",
  "001086012314", "001086012315", "00108501239A", "00108501239", "0010850123990",
];

async function cleanup() {
  await sql("delete from employees where national_id = any($1)", [CREATED_CCCD]);
  await sql("delete from employees where full_name in ('Lê Hoàng Long 2', 'Anna Müller') or email in ('long.lh@tlu.edu.vn', 'anna.m@tlu.edu.vn')");
}
async function employeeByCccd(cccd: string) {
  const [row] = await sql(
    `select e.id, e.staff_code, e.full_name, e.contract_status, e.work_status, u.unit_name unit, e.is_foreigner,
            p.visa_no visa_number, p.visa_expires_on::text visa_expiry, p.passport_no passport_number,
            p.passport_expires_on::text passport_expiry, p.work_permit_no work_permit_number,
            p.work_permit_expires_on::text work_permit_expiry, p.work_permit_file_id
       from employees e left join org_units u on u.id = e.current_org_unit_id
       left join employee_foreign_work_permits p on p.employee_id = e.id
      where e.national_id = $1`,
    [cccd],
  );
  return row ?? null;
}

const MSG = {
  nameEmpty: "Họ tên không được để trống",
  nameChars: "Họ tên chỉ được chứa chữ cái và khoảng trắng",
  dobEmpty: "Ngày sinh không được để trống",
  dateInvalid: "Ngày không hợp lệ",
  gender: "Giới tính không được để trống",
  cccd: "Số CCCD/CMND không hợp lệ",
  emailEmpty: "Email không được để trống",
  email: "Email không hợp lệ",
  phoneEmpty: "SĐT liên hệ không được để trống",
  phone: "Số điện thoại không hợp lệ (chỉ được nhập số)",
  portraitEmpty: "Ảnh chân dung không được để trống",
  portraitType: "Ảnh chân dung phải là tệp .jpg hoặc .png",
  degreePdf: "Bằng cấp phải là tệp PDF",
  jobEmpty: "Quá trình công tác không được để trống",
  jobOrder: "Ngày kết thúc phải sau ngày bắt đầu",
  certEmpty: "Thông tin chứng chỉ không được để trống",
  certOrder: "Ngày hết hạn không được trước ngày cấp",
  visa: "Số Visa không được để trống",
  permitPdf: "Giấy phép lao động phải là tệp PDF",
  cccdExists: "Số CCCD/CMND đã tồn tại",
  success: "Thêm mới hồ sơ nhân sự thành công",
};

const section = (page: Page, title: string) => page.locator("section", { has: page.getByText(title, { exact: true }) });
const input = (page: Page, name: string) => page.locator(`[name="${name}"]`);
const file = (name: string) => path.join(FILES_DIR, name);

async function choose(page: Page, label: RegExp, option: string) {
  await page.getByRole("combobox", { name: label }).click();
  await page.getByRole("option", { name: option, exact: true }).click();
}

/** Trường của bảng ca mà biểu mẫu của hệ thống không có: ghi chú lại (không chặn ca kiểm thử). */
function note(text: string) {
  test.info().annotations.push({ type: "Ghi chú", description: text });
}

/** Bước 2: nhập biểu mẫu "Thêm hồ sơ nhân sự". */
async function fillForm(page: Page, d: Data) {
  if (d.portrait) await page.locator("#portrait-upload").setInputFiles(file(d.portrait));
  await input(page, "fullName").fill(d.fullName);
  if (d.gender) await choose(page, /^Giới tính/, d.gender);
  await typeDate(input(page, "dob"), d.dob);
  await input(page, "hometown").fill(d.hometown);
  await input(page, "email").fill(d.email);
  await input(page, "phone").fill(d.phone);
  await input(page, "address").fill(d.address);
  await input(page, "nationalId").fill(d.cccd);
  if (d.foreign) {
    await section(page, "NGƯỜI NƯỚC NGOÀI").getByRole("checkbox").check();
    await input(page, "visaNumber").fill(d.foreign.visa);
    await typeDate(input(page, "visaExpiry"), d.foreign.visaExpiry);
    await input(page, "passportNumber").fill(d.foreign.passport);
    await typeDate(input(page, "passportExpiry"), d.foreign.passportExpiry);
    await input(page, "workPermitNumber").fill(d.foreign.permit);
    await typeDate(input(page, "workPermitExpiry"), d.foreign.permitExpiry);
    await page.locator("#work-permit-pdf").setInputFiles(file(d.foreign.permitPdf));
  }
  await choose(page, /^Mối quan hệ/, d.family.relation);
  await input(page, "familyMembers.0.fullName").fill(d.family.name);
  if (d.job) {
    await input(page, "previousJobs.0.workplace").fill(d.job.workplace);
    await typeDate(input(page, "previousJobs.0.startedOn"), d.job.from);
    await typeDate(input(page, "previousJobs.0.endedOn"), d.job.to);
  } else {
    await section(page, "LỊCH SỬ CÔNG TÁC").locator("button:has(svg.lucide-minus)").first().click(); // bỏ dòng
  }
  await input(page, "bankAccounts.0.bankName").fill(d.bank.name);
  await input(page, "bankAccounts.0.accountNo").fill(d.bank.no);
  await choose(page, /^Loại tổ chức/, d.party.type);
  await typeDate(input(page, "partyMemberships.0.joinedOn"), d.party.joinedOn);
  await input(page, "partyMemberships.0.details").fill(d.party.details);
  await choose(page, /^Trình độ văn hóa/, d.education);
  await choose(page, /^Học hàm\/Học vị/, d.rank);
  await input(page, "degrees.0.degreeName").fill(d.degree.name);
  await input(page, "degrees.0.school").fill(d.degree.school);
  if (d.degree.pdf) await page.locator("#degree-pdf-0").setInputFiles(file(d.degree.pdf));
  if (d.cert) {
    await input(page, "certificates.0.certName").fill(d.cert.name);
    await input(page, "certificates.0.issuedBy").fill(d.cert.issuedBy);
    const dates = page.locator('[name^="certificates.0."][type="date"]');
    if ((await dates.count()) >= 2) {
      await typeDate(dates.nth(0), d.cert.issuedOn);
      await typeDate(dates.nth(1), d.cert.expiresOn);
    } else note("Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được");
  } else {
    await section(page, "THÔNG TIN CHỨNG CHỈ").locator("button:has(svg.lucide-minus)").first().click(); // bỏ dòng
  }
  if (d.unit) note(`Biểu mẫu không có trường Đơn vị công tác – không chọn được "${d.unit}"`);
  note("Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề");
  await page.waitForTimeout(300); // chờ các tệp tải lên xong
}

/** Bước 3: nhấn "Lưu" (nút "Lưu hồ sơ nhân sự"). */
async function save(page: Page) {
  const btn = page.getByRole("button", { name: /Lưu hồ sơ nhân sự|Đang tải file|Đang lưu/ });
  await expect(page.getByRole("button", { name: "Lưu hồ sơ nhân sự" })).toBeEnabled({ timeout: 15_000 });
  await pressButton(btn);
}

test.describe("UC 1.31 – Thêm mới hồ sơ nhân sự", () => {
  test.beforeAll(async () => {
    await resetSampleStaff(); // CB2025103 dùng CCCD 034088034567
  });
  test.afterAll(async () => {
    await cleanup();
  });

  test.beforeEach(async ({ page }) => {
    await cleanup();
    await loginTccb(page);
    await page.goto("/employees");
  });

  /** Bước 1: tại danh sách nhân sự nhấn "Thêm mới" (nút "Thêm hồ sơ nhân sự"). */
  async function openForm(page: Page) {
    await page.getByRole("link", { name: "Thêm hồ sơ nhân sự" }).click();
    await expect(input(page, "fullName")).toBeVisible();
  }

  test("TC_UC1.31_01 – Hủy khi đang nhập", async ({ page }) => {
    await openForm(page);
    await fillForm(page, STD);
    await page.getByRole("button", { name: "Hủy" }).click();
    await expect(page, "quay lại danh sách nhân sự").toHaveURL(/\/employees\/?(\?.*)?$/);
    expect(await employeeByCccd(STD.cccd), "không có hồ sơ CCCD 001085012399").toBeNull();
  });

  // ------------------------------------------------------------------ một trường sai
  const invalid: Array<[string, string, Partial<Data>, string]> = [
    ["TC_UC1.31_02", "Họ tên để trống", { fullName: "" }, MSG.nameEmpty],
    ["TC_UC1.31_03", "Họ tên có chữ số", { fullName: "Lê Hoàng Long 2" }, MSG.nameChars],
    ["TC_UC1.31_04", "Ngày sinh để trống", { dob: "" }, MSG.dobEmpty],
    ["TC_UC1.31_05", "Ngày sinh không có thật", { dob: "31/02/1985" }, MSG.dateInvalid],
    ["TC_UC1.31_06", "Chưa chọn giới tính", { gender: null }, MSG.gender],
    ["TC_UC1.31_07", "CCCD để trống", { cccd: "" }, MSG.cccd],
    ["TC_UC1.31_08", "CCCD có chữ cái", { cccd: "00108501239A" }, MSG.cccd],
    ["TC_UC1.31_09", "CCCD 11 chữ số (min-)", { cccd: "00108501239" }, MSG.cccd],
    ["TC_UC1.31_10", "CCCD 13 chữ số (max+)", { cccd: "0010850123990" }, MSG.cccd],
    ["TC_UC1.31_11", "Email để trống", { email: "" }, MSG.emailEmpty],
    ["TC_UC1.31_12", "Email sai định dạng", { email: "long.lh@" }, MSG.email],
    ["TC_UC1.31_13", "SĐT để trống", { phone: "" }, MSG.phoneEmpty],
    ["TC_UC1.31_14", "SĐT có chữ cái", { phone: "09876abc01" }, MSG.phone],
    ["TC_UC1.31_15", "Thiếu ảnh chân dung", { portrait: null }, MSG.portraitEmpty],
    ["TC_UC1.31_16", "Ảnh chân dung sai loại tệp", { portrait: "chan_dung.pdf" }, MSG.portraitType],
    ["TC_UC1.31_17", "Bằng cấp không phải tệp PDF", { degree: { ...STD.degree, pdf: "bang_ths.docx" } }, MSG.degreePdf],
    ["TC_UC1.31_18", "Không có quá trình công tác", { job: null }, MSG.jobEmpty],
    ["TC_UC1.31_19", "Ngày công tác không có thật", { job: { ...STD.job!, to: "31/09/2008" } }, MSG.dateInvalid],
    ["TC_UC1.31_20", "Đến ngày bằng Từ ngày (min-)", { job: { ...STD.job!, to: "01/09/2008" } }, MSG.jobOrder],
    ["TC_UC1.31_21", "Không có chứng chỉ", { cert: null }, MSG.certEmpty],
    ["TC_UC1.31_22", "Ngày hết hạn chứng chỉ không có thật", { cert: { ...STD.cert!, expiresOn: "31/04/2026" } }, MSG.dateInvalid],
    ["TC_UC1.31_23", "Ngày hết hạn trước Ngày cấp 1 ngày (min-)", { cert: { ...STD.cert!, expiresOn: "09/05/2024" } }, MSG.certOrder],
    ["TC_UC1.31_24", "Người nước ngoài thiếu Số Visa", { foreign: { ...FOREIGN, visa: "" } }, MSG.visa],
    ["TC_UC1.31_25", "Người nước ngoài – ngày hết hạn Visa không có thật", { foreign: { ...FOREIGN, visaExpiry: "31/06/2028" } }, MSG.dateInvalid],
    ["TC_UC1.31_26", "Người nước ngoài – GPLĐ không phải PDF", { foreign: { ...FOREIGN, permitPdf: "gpld_anna.docx" } }, MSG.permitPdf],
    ["TC_UC1.31_27", "CCCD đã tồn tại", { cccd: "034088034567" }, MSG.cccdExists],
  ];
  /** Ca có kết quả mong đợi "đánh dấu tab …" → mục tương ứng của biểu mẫu. */
  const MARKED_TAB: Record<string, string> = {
    "TC_UC1.31_02": "THÔNG TIN CÁ NHÂN", // tab Thông tin chung
    "TC_UC1.31_15": "THÔNG TIN CÁ NHÂN", // tab Ảnh chân dung (ô ảnh nằm trong mục này)
    "TC_UC1.31_17": "THÔNG TIN BẰNG CẤP",
    "TC_UC1.31_18": "LỊCH SỬ CÔNG TÁC", // tab Quá trình công tác
    "TC_UC1.31_21": "THÔNG TIN CHỨNG CHỈ",
    "TC_UC1.31_24": "NGƯỜI NƯỚC NGOÀI",
  };
  for (const [id, title, change, message] of invalid) {
    test(`${id} – ${title}`, async ({ page }) => {
      const d = { ...STD, ...change };
      const [{ n: before }] = await sql("select count(*)::int n from employees");
      await openForm(page);
      if (["TC_UC1.31_22", "TC_UC1.31_23"].includes(id)) {
        // Biến của ca là Ngày cấp / Ngày hết hạn chứng chỉ – biểu mẫu phải có hai trường này
        await expect(page.locator('[name^="certificates.0."][type="date"]'), "biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ").toHaveCount(2);
      }
      await fillForm(page, d);
      if (d.foreign) {
        await expect(
          page.locator(
            '[name="visaNumber"], [name="visaExpiry"], [name="passportNumber"], [name="passportExpiry"], [name="workPermitNumber"], [name="workPermitExpiry"], #work-permit-pdf',
          ),
          "tích Người nước ngoài thì hiện thêm 7 trường mở rộng",
        ).toHaveCount(7);
      }
      await save(page);
      await expectMessage(page, message);
      if (MARKED_TAB[id]) {
        // Biểu mẫu của hệ thống chia thành các mục (không phải tab); mục có lỗi hiện "(có lỗi)" ở tiêu đề
        await expect
          .soft(page.locator("span", { hasText: MARKED_TAB[id] }).filter({ hasText: "(có lỗi)" }), `đánh dấu mục ${MARKED_TAB[id]}`)
          .toHaveCount(1);
      }
      await expect(input(page, "fullName"), "quay lại biểu mẫu, giữ dữ liệu").toBeVisible();
      const [{ n: after }] = await sql("select count(*)::int n from employees");
      expect(after, "không tạo hồ sơ").toBe(before);
    });
  }

  // ------------------------------------------------------------------ thêm thành công
  const ok: Array<[string, string, Partial<Data>]> = [
    ["TC_UC1.31_28", "Thêm thành công – giá trị danh nghĩa", {}],
    ["TC_UC1.31_29", "Đến ngày công tác sau Từ ngày 1 ngày (min)", { cccd: "001085012400", job: { ...STD.job!, to: "02/09/2008" } }],
    ["TC_UC1.31_30", "Đến ngày công tác sau Từ ngày 2 ngày (min+)", { cccd: "001085012401", job: { ...STD.job!, to: "03/09/2008" } }],
    ["TC_UC1.31_31", "Ngày hết hạn chứng chỉ bằng Ngày cấp (min)", { cccd: "001085012402", cert: { ...STD.cert!, expiresOn: "10/05/2024" } }],
    ["TC_UC1.31_32", "Ngày hết hạn chứng chỉ sau Ngày cấp 1 ngày (min+)", { cccd: "001085012403", cert: { ...STD.cert!, expiresOn: "11/05/2024" } }],
    [
      "TC_UC1.31_33",
      "Người nước ngoài đủ trường mở rộng, chưa chọn đơn vị",
      { fullName: "Anna Müller", dob: "20/08/1990", gender: "Nữ", cccd: "276090012301", email: "anna.m@tlu.edu.vn", phone: "+84 912 345 678", foreign: FOREIGN, unit: null },
    ],
  ];
  for (const [id, title, change] of ok) {
    test(`${id} – ${title}`, async ({ page }) => {
      const d = { ...STD, ...change };
      if (["TC_UC1.31_31", "TC_UC1.31_32"].includes(id)) {
        await openForm(page);
        await expect(page.locator('[name^="certificates.0."][type="date"]'), "biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ").toHaveCount(2);
      } else await openForm(page);
      await fillForm(page, d);
      const [expectedCode] = await nextStaffCodes(1);
      await save(page);
      await expectMessageSoft(page, id === "TC_UC1.31_33" ? "thành công" : MSG.success);
      await expect(page, "quay lại danh sách").toHaveURL(/\/employees\/?(\?.*)?$/);
      const e = await employeeByCccd(d.cccd);
      expect(e, "đã tạo hồ sơ").not.toBeNull();
      test.info().annotations.push({ type: "Mã cán bộ được sinh", description: e.staff_code });
      expect(e.staff_code, `sinh mã kế tiếp ${expectedCode} (CB + năm + số thứ tự)`).toBe(expectedCode);
      expect([e.contract_status, e.work_status], '"Chưa hợp đồng", "Đang chờ xét"').toEqual(["none", "pending"]);
      if (d.foreign) {
        expect(e.unit, "hồ sơ chưa gắn đơn vị").toBeNull();
        expect(
          [e.visa_number, e.visa_expiry, e.passport_number, e.passport_expiry, e.work_permit_number, e.work_permit_expiry, !!e.work_permit_file_id],
          "lưu đủ 7 trường mở rộng",
        ).toEqual([FOREIGN.visa, isoDate(FOREIGN.visaExpiry), FOREIGN.passport, isoDate(FOREIGN.passportExpiry), FOREIGN.permit, isoDate(FOREIGN.permitExpiry), true]);
      } else {
        expect.soft(e.unit, "hồ sơ thuộc Khoa CNTT").toBe("Khoa CNTT");
        const [{ n }] = await sql("select count(*)::int n from audit_logs where entity_id = $1", [e.id]);
        expect(n, "lịch sử ghi nhận việc tạo hồ sơ").toBeGreaterThanOrEqual(1);
      }
    });
  }

  /**
   * Bảng ca giả định CSDL được khôi phục trước mỗi ca (năm 2026 có sẵn 14 hồ sơ → mã mới là CB2026015).
   * Bộ kiểm thử tự động không khôi phục CSDL giữa các ca, nên "CB2026015" được hiểu đúng nghĩa của nó:
   * mã kế tiếp sau mã lớn nhất của năm 2026 đang có trong CSDL ngay trước khi lưu.
   */
  async function nextStaffCodes(n: number) {
    const [{ max }] = await sql(
      "select coalesce(max(substring(staff_code from 7)::int), 0) max from employees where staff_code ~ '^CB2026[0-9]{3}$'",
    );
    return Array.from({ length: n }, (_, i) => `CB2026${String(max + 1 + i).padStart(3, "0")}`);
  }

  // ------------------------------------------------------------------ luồng A1: thêm từ Excel
  const excelDialog = (page: Page) => page.getByRole("dialog", { name: "Thêm mới từ Excel" });
  async function importExcel(page: Page, name: string) {
    await page.getByRole("button", { name: "Thêm mới từ Excel" }).click();
    await expect(excelDialog(page)).toBeVisible();
    await excelDialog(page).locator('input[type="file"]').setInputFiles(file(name));
    const importBtn = excelDialog(page).getByRole("button", { name: "Import", exact: true });
    if (await importBtn.isEnabled()) await importBtn.click();
    else note(`Nút "Import" bị vô hiệu hóa sau khi chọn tệp ${name}`);
  }
  const importedCount = async (cccds: string[]) =>
    (await sql("select count(*)::int n from employees where national_id = any($1)", [cccds]))[0].n as number;

  test("TC_UC1.31_34 – Excel – tệp không phải .xlsx", async ({ page }) => {
    await importExcel(page, "ds_nhansu.csv");
    await expectMessage(page, "Định dạng file không hợp lệ");
    expect(await importedCount(["001086012301"]), "không tạo hồ sơ nào").toBe(0);
  });

  test("TC_UC1.31_35 – Excel – sai cấu trúc cột", async ({ page }) => {
    const [{ n: before }] = await sql("select count(*)::int n from employees");
    await importExcel(page, "ds_sai_cot.xlsx");
    await expectMessage(page, "File không đúng cấu trúc cột của file mẫu");
    const [{ n: after }] = await sql("select count(*)::int n from employees");
    expect(after, "không tạo hồ sơ nào").toBe(before);
  });

  test("TC_UC1.31_36 – Excel – có dòng dữ liệu lỗi", async ({ page }) => {
    await importExcel(page, "ds_5_thieu.xlsx");
    await expect(excelDialog(page).locator("tbody tr").first(), "hiện bảng lỗi theo dòng").toBeVisible();
    for (const [row, msg] of [["3", "Email không được để trống"], ["5", "Ngày không hợp lệ"]]) {
      const shown = (await excelDialog(page).locator("tbody tr").allInnerTexts()).map((t) => t.replace(/\s+/g, " ").trim());
      expect.soft(shown.some((t) => t.trim().startsWith(row) && t.includes(msg)), `báo "Dòng ${row}: ${msg}" (hệ thống hiển thị: ${shown.join(" | ")})`).toBe(true);
    }
    expect(await importedCount(["001086012311", "001086012312", "001086012313", "001086012314", "001086012315"]), "không tạo hồ sơ nào (kể cả 3 dòng đúng)").toBe(0);
    await expect(excelDialog(page), "quay lại bước tải tệp").toBeVisible();
  });

  test("TC_UC1.31_37 – Excel – file mẫu hợp lệ", async ({ page }) => {
    await page.getByRole("button", { name: "Thêm mới từ Excel" }).click();
    await expect(excelDialog(page).getByText("Tải về file mẫu theo định dạng quy định"), "có liên kết tải file mẫu").toBeVisible();
    await excelDialog(page).locator('input[type="file"]').setInputFiles(file("ds_3_nhansu.xlsx"));
    const expectedCodes = await nextStaffCodes(3);
    await excelDialog(page).getByRole("button", { name: "Import", exact: true }).click();
    await expectMessage(page, "thành công");
    const rows = await sql(
      "select staff_code, contract_status, work_status from employees where national_id = any($1) order by national_id",
      [["001086012301", "001086012302", "001086012303"]],
    );
    expect(rows, "tạo 3 hồ sơ").toHaveLength(3);
    expect(rows.map((r) => r.staff_code), `sinh 3 mã liên tiếp ${expectedCodes.join(" → ")}`).toEqual(expectedCodes);
    for (const r of rows) {
      expect([r.contract_status, r.work_status], '"Chưa hợp đồng", "Đang chờ xét"').toEqual(["none", "pending"]);
    }
    test.info().annotations.push({ type: "Mã cán bộ được sinh", description: rows.map((r) => r.staff_code).join(", ") });
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.31_01 | Đạt | 11.6 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_02 | Đạt | 12.3 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_03 | Không đạt | 19.8 | Không thấy thông báo "Họ tên chỉ được chứa chữ cái và khoảng trắng". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_04 | Đạt | 12.2 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_05 | Không đạt | 20.1 | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_06 | Đạt | 12.6 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_07 | Không đạt | 19.6 | Không thấy thông báo "Số CCCD/CMND không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CÁ NHÂN"; "Số CCCD không được để trống" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_08 | Không đạt | 20.9 | Không thấy thông báo "Số CCCD/CMND không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CÁ NHÂN"; "Số CCCD phải gồm đúng 12 chữ số" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_09 | Không đạt | 20.7 | Không thấy thông báo "Số CCCD/CMND không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CÁ NHÂN"; "Số CCCD phải gồm đúng 12 chữ số" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_10 | Không đạt | 21.2 | Không thấy thông báo "Số CCCD/CMND không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CÁ NHÂN"; "Số CCCD phải gồm đúng 12 chữ số" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_11 | Đạt | 12.8 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_12 | Không đạt | 20.3 | Không thấy thông báo "Email không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a part following '@'. 'long.lh@' is incomplete." *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_13 | Không đạt | 20.9 | Không thấy thông báo "SĐT liên hệ không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CÁ NHÂN"; "Số điện thoại không được để trống" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_14 | Đạt | 12.7 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_15 | Đạt | 11.9 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_16 | Không đạt | 20.6 | Không thấy thông báo "Ảnh chân dung phải là tệp .jpg hoặc .png". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_17 | Không đạt | 21.6 | Không thấy thông báo "Bằng cấp phải là tệp PDF". Hệ thống hiển thị: "Loại file không được hỗ trợ. Chỉ chấp nhận PDF, Excel, JPEG, PNG"; "Tải PDF thất bại"; "Thêm nhân sự thành công" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_18 | Không đạt | 19.1 | Không thấy thông báo "Quá trình công tác không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_19 | Không đạt | 21.8 | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_20 | Đạt | 12.6 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_21 | Không đạt | 19.5 | Không thấy thông báo "Thông tin chứng chỉ không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" *Ghi chú:* Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_22 | Không đạt | 12.6 | biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ (Expected: 2; Received: 0) |
| TC_UC1.31_23 | Không đạt | 13.2 | biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ (Expected: 2; Received: 0) |
| TC_UC1.31_24 | Không đạt | 24.0 | Không thấy thông báo "Số Visa không được để trống". Hệ thống hiển thị: "Tải PDF giấy phép lao động thành công"; "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: NGƯỜI NƯỚC NGOÀI"; "Số visa là bắt buộc khi là người nước ngoài" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_25 | Không đạt | 24.4 | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF giấy phép lao động thành công"; "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_26 | Không đạt | 24.0 | Không thấy thông báo "Giấy phép lao động phải là tệp PDF". Hệ thống hiển thị: "Loại file không được hỗ trợ. Chỉ chấp nhận PDF, Excel, JPEG, PNG"; "Tải PDF thất bại"; "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: NGƯỜI NƯỚC NGOÀI" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_27 | Đạt | 13.5 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_28 | Không đạt | 20.6 | Không thấy thông báo "Thêm mới hồ sơ nhân sự thành công"; hệ thống hiển thị (Expected value: "Thêm mới hồ sơ nhân sự thành công"; Received array: ["Tải PDF bằng cấp thành công", "Thêm nhân sự thành công"]) • hồ sơ thuộc Khoa CNTT (Expected: "Khoa CNTT"; Received: null) *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề; CB2026135 |
| TC_UC1.31_29 | Không đạt | 21.2 | Không thấy thông báo "Thêm mới hồ sơ nhân sự thành công"; hệ thống hiển thị (Expected value: "Thêm mới hồ sơ nhân sự thành công"; Received array: ["Tải PDF bằng cấp thành công", "Thêm nhân sự thành công"]) • hồ sơ thuộc Khoa CNTT (Expected: "Khoa CNTT"; Received: null) *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề; CB2026135 |
| TC_UC1.31_30 | Không đạt | 21.1 | Không thấy thông báo "Thêm mới hồ sơ nhân sự thành công"; hệ thống hiển thị (Expected value: "Thêm mới hồ sơ nhân sự thành công"; Received array: ["Tải PDF bằng cấp thành công", "Thêm nhân sự thành công"]) • hồ sơ thuộc Khoa CNTT (Expected: "Khoa CNTT"; Received: null) *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề; CB2026135 |
| TC_UC1.31_31 | Không đạt | 12.9 | biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ (Expected: 2; Received: 0) |
| TC_UC1.31_32 | Không đạt | 12.8 | biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ (Expected: 2; Received: 0) |
| TC_UC1.31_33 | Đạt | 16.5 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề; CB2026135 |
| TC_UC1.31_34 | Đạt | 5.1 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Nút "Import" bị vô hiệu hóa sau khi chọn tệp ds_nhansu.csv |
| TC_UC1.31_35 | Không đạt | 12.2 | Không thấy thông báo "File không đúng cấu trúc cột của file mẫu". Hệ thống hiển thị: "Cấu trúc cột dữ liệu không hợp lệ. Thiếu trường thông tin bắt buộc trong file: nationalId" |
| TC_UC1.31_36 | Không đạt | 6.2 | báo "Dòng 3: Email không được để trống" (hệ thống hiển thị: 4 Email không được để trống \| 6 Ngày sinh không hợp lệ) (Expected: true; Received: false) • báo "Dòng 5: Ngày không hợp lệ" (hệ thống hiển thị: 4 Email không được để trống \| 6 Ngày sinh không hợp lệ) (Expected: true; Received: false) |
| TC_UC1.31_37 | Đạt | 6.5 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* CB2026135, CB2026136, CB2026137 |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✓  185 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_01 – Hủy khi đang nhập (11.6s)
  ✓  186 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_02 – Họ tên để trống (12.3s)
  ✘  187 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_03 – Họ tên có chữ số (19.8s)
  ✓  188 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_04 – Ngày sinh để trống (12.2s)
  ✘  189 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_05 – Ngày sinh không có thật (20.1s)
  ✓  190 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_06 – Chưa chọn giới tính (12.6s)
  ✘  191 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_07 – CCCD để trống (19.6s)
  ✘  192 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_08 – CCCD có chữ cái (20.9s)
  ✘  193 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_09 – CCCD 11 chữ số (min-) (20.7s)
  ✘  194 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_10 – CCCD 13 chữ số (max+) (21.2s)
  ✓  195 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_11 – Email để trống (12.8s)
  ✘  196 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_12 – Email sai định dạng (20.3s)
  ✘  197 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_13 – SĐT để trống (20.9s)
  ✓  198 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_14 – SĐT có chữ cái (12.7s)
  ✓  199 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_15 – Thiếu ảnh chân dung (11.9s)
  ✘  200 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_16 – Ảnh chân dung sai loại tệp (20.6s)
  ✘  201 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_17 – Bằng cấp không phải tệp PDF (21.6s)
  ✘  202 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_18 – Không có quá trình công tác (19.1s)
  ✘  203 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_19 – Ngày công tác không có thật (21.8s)
  ✓  204 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_20 – Đến ngày bằng Từ ngày (min-) (12.6s)
  ✘  205 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_21 – Không có chứng chỉ (19.5s)
  ✘  206 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_22 – Ngày hết hạn chứng chỉ không có thật (12.6s)
  ✘  207 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_23 – Ngày hết hạn trước Ngày cấp 1 ngày (min-) (13.2s)
  ✘  208 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_24 – Người nước ngoài thiếu Số Visa (24.0s)
  ✘  209 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_25 – Người nước ngoài – ngày hết hạn Visa không có thật (24.4s)
  ✘  210 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_26 – Người nước ngoài – GPLĐ không phải PDF (24.0s)
  ✓  211 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_27 – CCCD đã tồn tại (13.5s)
  ✘  212 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_28 – Thêm thành công – giá trị danh nghĩa (20.6s)
  ✘  213 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_29 – Đến ngày công tác sau Từ ngày 1 ngày (min) (21.2s)
  ✘  214 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_30 – Đến ngày công tác sau Từ ngày 2 ngày (min+) (21.1s)
  ✘  215 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_31 – Ngày hết hạn chứng chỉ bằng Ngày cấp (min) (12.9s)
  ✘  216 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_32 – Ngày hết hạn chứng chỉ sau Ngày cấp 1 ngày (min+) (12.8s)
  ✓  217 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_33 – Người nước ngoài đủ trường mở rộng, chưa chọn đơn vị (16.5s)
  ✓  218 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_34 – Excel – tệp không phải .xlsx (5.1s)
  ✘  219 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_35 – Excel – sai cấu trúc cột (12.2s)
  ✘  220 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_36 – Excel – có dòng dữ liệu lỗi (6.2s)
  ✓  221 UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_37 – Excel – file mẫu hợp lệ (6.5s)
```

**Nhận xét – lỗi phát hiện**

- **X8 – ngày công tác (TC_UC1.31_20, Đạt):** khi hai ngày bằng nhau, kịch bản xác nhận thông báo lỗi, biểu mẫu vẫn mở và số hồ sơ trong CSDL không tăng. Kết quả này chỉ xác nhận trường hợp ngày bằng nhau.
- **X9 – ngày chứng chỉ (TC_UC1.31_22, _23, _31, _32, Không đạt):** kịch bản dừng trước khi nhập ngày vì tìm thấy 0 trong 2 ô ngày cần có. Lần chạy xác nhận thiếu hai ô trên biểu mẫu, chưa kiểm được định dạng hay quan hệ giữa Ngày cấp và Ngày hết hạn.
- **X10 – người nước ngoài (TC_UC1.31_33, Đạt):** kịch bản xác nhận hồ sơ được tạo, sinh mã cán bộ, lưu đúng trạng thái, không gắn đơn vị và lưu đủ 7 trường mở rộng. Ca này không kiểm việc gán Đơn vị công tác, nhập ngày chứng chỉ, Lương hay Phụ cấp. Lần chạy cũng ghi nhận biểu mẫu thiếu trường Đơn vị công tác (TC_UC1.31_28–_30: hồ sơ không thuộc Khoa CNTT) và mục Lương & Phụ cấp.
- **Không kiểm tra theo đặc tả:** Họ tên có chữ số (TC_03), ảnh chân dung là PDF (TC_16), không có quá trình công tác (TC_18), không có chứng chỉ (TC_21) đều được lưu thành công; bằng cấp / GPLĐ `.docx` bị từ chối khi tải tệp nhưng hồ sơ vẫn được lưu (TC_17, 26).
- **Thông báo khác đặc tả:** CCCD sai ("Số CCCD không được để trống", "Số CCCD phải gồm đúng 12 chữ số" thay cho "Số CCCD/CMND không hợp lệ" – TC_07 – 10), SĐT trống (TC_13), Số Visa trống ("… là bắt buộc khi là người nước ngoài" – TC_24), thông báo thành công "Thêm nhân sự thành công" (TC_28 – 30); ngày không có thật / email sai bị trình duyệt chặn (TC_05, 12, 19, 25).
- **Đánh dấu mục có lỗi:** biểu mẫu chia thành các mục (không phải tab); mục có lỗi hiện "(có lỗi)" ở tiêu đề – TC_02, 15 đạt. Ở TC_17, 18, 21 hồ sơ được lưu luôn nên không có mục nào bị đánh dấu.
- **Mã cán bộ sinh tự động:** bảng ca giả định CSDL được khôi phục trước mỗi ca (mã mới luôn là `CB2026015`); CSDL kiểm thử tự động không khôi phục giữa các ca, nên kịch bản so với mã kế tiếp sau mã lớn nhất của năm 2026 ngay trước khi lưu – TC_33 (1 mã) và TC_37 (3 mã liên tiếp) đều đạt.
- **Thêm từ Excel:** sai cấu trúc cột báo "Cấu trúc cột dữ liệu không hợp lệ. Thiếu trường thông tin bắt buộc trong file: nationalId" (TC_35); dòng lỗi được đánh số theo dòng của trang tính (dòng tiêu đề là dòng 1) nên "dòng 3", "dòng 5" của tệp được báo là dòng 4, 6 (TC_36); không tạo hồ sơ nào – đúng.

### 12. Đánh dấu thôi việc nhân sự (UC 1.33)

#### 12.1. Đặc tả chức năng

**a) Mục đích và phạm vi**

- *Mục đích:* ghi nhận việc một nhân sự rời trường: chuyển trạng thái làm việc sang "Đã thôi việc", kết thúc hợp đồng còn lại, gỡ khỏi đơn vị công tác và khóa tài khoản liên kết để nhân sự không còn truy cập hệ thống, không còn được tính vào đơn vị.
- *Người dùng:* Phòng TCCB (đã đăng nhập).
- *Phạm vi:* mỗi lần **một** nhân sự đã có hồ sơ; hồ sơ không bị xóa (vẫn tìm thấy ở UC 1.29). Nếu nhân sự còn hợp đồng "Còn hiệu lực", hợp đồng được thanh lý trước hạn ngay trong chức năng này (luồng A1), không phải thực hiện riêng UC 1.28.
- *Cách dùng:* tại danh sách nhân sự chọn "Đánh dấu thôi việc" ở một nhân sự → nhập Ngày thôi việc, Lý do thôi việc (và Lý do thanh lý hợp đồng nếu được yêu cầu) → nhấn "Xác nhận" (hoặc "Hủy").

**b) Các trường dữ liệu và ràng buộc của từng trường**

Các ràng buộc ghi *(giả định)* là do nhóm bổ sung để đặc tả đủ chặt cho kiểm thử hoặc để khớp với hàm xử lý `terminateEmployee(id, data)`; đặc tả gốc của Use Case không nêu.

| Biến | Trường | Kiểu / cách nhập | Bắt buộc | Ràng buộc về loại dữ liệu (nội dung) | Ràng buộc về độ dài / khoảng giá trị | Ràng buộc khác | Thông báo khi vi phạm |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| X1 | Nhân sự được chọn | Chọn trên danh sách hồ sơ | Có | Hồ sơ đã có; trạng thái làm việc khác "Đã thôi việc" | – | Không giữ chức vụ quản lý (Trưởng khoa, Trưởng bộ môn…) | Đã thôi việc: "Nhân sự này đã được đánh dấu thôi việc trước đó." (không mở hộp thoại); giữ chức vụ: "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." |
| X2 | Trạng thái hợp đồng hiện tại của nhân sự | Không nhập, hệ thống đọc từ CSDL | – | Còn hiệu lực / Chờ gia hạn / trạng thái khác (Hết hiệu lực, Chưa hợp đồng) | – | "Còn hiệu lực": hiện cảnh báo thanh lý trước hạn, yêu cầu X5, HĐ → "Hết hiệu lực". "Chờ gia hạn": không yêu cầu X5 nhưng HĐ vẫn → "Hết hiệu lực". Khác: không yêu cầu X5, HĐ giữ nguyên | – (quyết định đầu ra) |
| X3 | Ngày thôi việc | Ngày `dd/mm/yyyy` | Có | Ngày có thật trên lịch, đúng định dạng | – (đặc tả không so sánh với ngày hiện tại hay ngày của HĐ) | – | Trống: "Ngày thôi việc không được để trống"; không có thật: "Ngày thôi việc không hợp lệ" |
| X4 | Lý do thôi việc | Chuỗi ký tự | Có | Chuỗi bất kỳ; khoảng trắng hai đầu bị bỏ, chỉ gồm khoảng trắng coi như để trống *(giả định)* | `1 ≤ độ dài ≤ 1000` ký tự (sau khi bỏ khoảng trắng hai đầu) | – | Trống: "Lý do thôi việc không được để trống"; quá dài: "Lý do thôi việc không được quá 1000 ký tự" |
| X5 | Lý do thanh lý hợp đồng trước hạn | Chuỗi ký tự; chỉ hiện khi X2 = "Còn hiệu lực" | Có khi X2 = "Còn hiệu lực" | Như X4: khoảng trắng hai đầu bị bỏ, chỉ gồm khoảng trắng coi như để trống *(giả định)* | `1 ≤ độ dài ≤ 1000` ký tự (sau khi bỏ khoảng trắng hai đầu) | – | Trống: hiện lại cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." và đánh dấu trường *(giả định, đúng thông báo của hàm `terminateEmployee`)*; quá dài: "Lý do thanh lý hợp đồng không được quá 1000 ký tự" |

**c) Ràng buộc giữa các trường và thứ tự kiểm tra**

| Mã | Các trường liên quan | Ràng buộc |
| :--- | :--- | :--- |
| RB1 | X1 → chức năng | Nhân sự "Đã thôi việc" được phát hiện **ngay khi nhấn "Đánh dấu thôi việc"**: hệ thống báo "Nhân sự này đã được đánh dấu thôi việc trước đó." và không mở hộp thoại (E1) *(giả định: chọn cách hiển thị thông báo, không vô hiệu hóa nút, đúng thông báo của hàm `terminateEmployee`)*. |
| RB2 | X2 → X5 | Khi mở hộp thoại, nếu X2 = "Còn hiệu lực" thì hiện cảnh báo thanh lý trước hạn và trường X5 (A1); trạng thái khác thì X5 ẩn, không kiểm tra. |
| RB3 | Nút "Hủy" | Chọn "Hủy" trong hộp thoại thì quay lại danh sách, không kiểm tra, không thay đổi (E3). |
| RB4 | X3 → X4 → X1 → X5 | Khi nhấn "Xác nhận", hệ thống kiểm tra lần lượt X3, X4 (biểu mẫu), rồi chức vụ của nhân sự (E2), rồi X5 nếu X2 = "Còn hiệu lực" – đúng thứ tự trạng thái → chức vụ → hợp đồng trong hàm `terminateEmployee`; gặp lỗi ở bước nào thì dừng ở bước đó *(giả định thứ tự)*. |
| RB5 | "Đã thôi việc" ↔ HĐ, đơn vị, tài khoản | Bốn thay đổi (trạng thái làm việc, HĐ nếu "Còn hiệu lực" / "Chờ gia hạn", rời đơn vị, khóa tài khoản) xảy ra cùng nhau khi xác nhận hợp lệ; lỗi ở bất kỳ bước nào thì không thay đổi gì. |

**d) Đầu vào → đầu ra của chức năng**

| Đầu vào | Đầu ra trên giao diện | Thay đổi dữ liệu |
| :--- | :--- | :--- |
| Hợp lệ, HĐ "Còn hiệu lực" (A1) | Cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." khi mở hộp thoại, rồi "Đánh dấu thôi việc thành công" | "Đã thôi việc", lưu Ngày và Lý do thôi việc; HĐ "Hết hiệu lực", lưu Lý do thanh lý; rời đơn vị; tài khoản liên kết "Bị khóa" |
| Hợp lệ, HĐ "Chờ gia hạn" | "Đánh dấu thôi việc thành công", không có cảnh báo thanh lý | Như trên nhưng không có Lý do thanh lý; HĐ "Hết hiệu lực" |
| Hợp lệ, HĐ trạng thái khác | "Đánh dấu thôi việc thành công", không có cảnh báo thanh lý | "Đã thôi việc", lưu Ngày và Lý do; rời đơn vị; tài khoản "Bị khóa"; HĐ giữ nguyên |
| Nhân sự đã thôi việc | "Nhân sự này đã được đánh dấu thôi việc trước đó.", không mở hộp thoại (E1) | Không thay đổi |
| Nhân sự đang giữ chức vụ quản lý | "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." (E2) | Không thay đổi |
| X3, X4 hoặc X5 sai | Thông báo của trường sai (bảng b), không cho xác nhận | Không thay đổi |
| Chọn "Hủy" | Quay lại danh sách nhân sự (E3) | Không thay đổi |

#### 12.2. Kiểm thử hộp đen

*Cách làm:* xét lần lượt từng biến X1–X5 của bảng đặc tả. Với mỗi biến: (1) nhắc lại ràng buộc; (2) **phân vùng** theo *nội dung dữ liệu* (trạng thái của hồ sơ trong CSDL, ngày có thật hay không, có / không có dữ liệu…), không chia vùng theo độ dài; (3) **giá trị biên** cho ràng buộc độ dài; (4) **bảng quyết định của biến** kết hợp vùng với biên, chốt số giá trị kiểm thử của biến. Cuối cùng lập **bảng quyết định cho toàn bộ chức năng**, từ đó suy ra **bảng ca kiểm thử**.

*CSDL mẫu* (dùng chung với UC 1.29; khôi phục trước mỗi ca):

| Mã cán bộ | Họ tên | Đơn vị công tác | Trạng thái công việc | Trạng thái hợp đồng | Chức vụ | Tài khoản |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| CB2025101 | Nguyễn Văn An | Khoa CNTT | Đang công tác | Còn hiệu lực | Trưởng khoa | Hoạt động |
| CB2025102 | Trần Minh Đức | Khoa CNTT | Đang công tác | Chờ gia hạn | – | Hoạt động |
| CB2025103 | Lê Văn Cường | Khoa Kinh tế | Đang công tác | Còn hiệu lực | – | Hoạt động |
| CB2025104 | Phạm Thị Dung | Khoa Kinh tế | Đang chờ xét | Chưa hợp đồng | – | Hoạt động |
| CB2025105 | Nguyễn Thị Hoa | Khoa Kinh tế | Đã thôi việc | Hết hiệu lực | – | Bị khóa |
| CB2025107 | Lê Hoàng Long | Bộ môn Tin học | Đang công tác | Còn hiệu lực (đến 31/12/2027) | – | Hoạt động |
| CB2025108 | Vũ Thị Mai | Bộ môn Tin học | Đang công tác | Hết hiệu lực | – | Hoạt động |

Ký hiệu `L×n`, `T×n` là chuỗi gồm n chữ `L`, n chữ `T`.

**a) Xét biến X1 – Nhân sự được chọn**

*Ràng buộc:* hồ sơ đã có; chưa "Đã thôi việc"; không giữ chức vụ quản lý.

*Phân vùng tương đương:*

| Vùng | Dữ liệu trong vùng | Hợp lệ | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :---: | :--- | :--- |
| X1-V1 | "Đang công tác", không giữ chức vụ | Có | `CB2025108` Vũ Thị Mai | Mở hộp thoại thôi việc |
| X1-V2 | "Đang chờ xét", không giữ chức vụ | Có | `CB2025104` Phạm Thị Dung | Mở hộp thoại thôi việc |
| X1-N1 | "Đã thôi việc" | Không | `CB2025105` Nguyễn Thị Hoa | E1: "Nhân sự này đã được đánh dấu thôi việc trước đó.", không mở hộp thoại |
| X1-N2 | Chưa thôi việc, đang giữ chức vụ quản lý | Không | `CB2025101` Nguyễn Văn An (Trưởng khoa) | E2: "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." |

*Giá trị biên:* không có – trạng thái làm việc, chức vụ là tập không có thứ tự.

*Bảng quyết định của biến X1:* C1 chưa "Đã thôi việc", C2 không giữ chức vụ; R1 (F, –) E1 ← X1-N1; R2 (T, F) E2 ← X1-N2; R3 (T, T) hợp lệ ← X1-V1, X1-V2. Kiểm tra đầy đủ: 2 + 1 + 1 = 4 = 2².

*Kết luận biến X1:* Chốt: **4 vùng** (2 hợp lệ, 2 không hợp lệ); **0 giá trị biên**; 3 luật → **4 giá trị kiểm thử** (2 hợp lệ, 2 không hợp lệ).

**b) Xét biến X2 – Trạng thái hợp đồng hiện tại**

*Ràng buộc:* không phải lỗi; quyết định có yêu cầu X5 và kết quả của hợp đồng.

| Vùng | Dữ liệu trong vùng | Giá trị đại diện | Đầu ra mong đợi |
| :--- | :--- | :--- | :--- |
| X2-V1 | "Còn hiệu lực" | `CB2025107` Lê Hoàng Long | Cảnh báo thanh lý, yêu cầu X5; HĐ → "Hết hiệu lực" |
| X2-V2 | "Chờ gia hạn" | `CB2025102` Trần Minh Đức | Không yêu cầu X5; HĐ → "Hết hiệu lực" |
| X2-V3 | Trạng thái khác | `CB2025108` (Hết hiệu lực); `CB2025104` (Chưa hợp đồng) | Không yêu cầu X5; HĐ giữ nguyên |

*Giá trị biên:* không có (tập không có thứ tự).

*Kết luận biến X2:* Chốt: **3 vùng** (3 hợp lệ, 0 không hợp lệ); **0 giá trị biên**; không cần bảng quyết định riêng (mỗi vùng một đầu ra) → **4 giá trị kiểm thử** (vùng X2-V3 lấy 2 giá trị để phủ cả "Hết hiệu lực" lẫn "Chưa hợp đồng").

**c) Xét biến X3 – Ngày thôi việc**

*Ràng buộc:* bắt buộc; ngày có thật, đúng định dạng; không so sánh với ngày nào khác. *Phân vùng:* X3-V1 ngày có thật (`30/09/2026`); X3-N1 ngày không có thật (`31/09/2026`); X3-N2 để trống. *Giá trị biên:* không có – không có ràng buộc so sánh nên không có miền có thứ tự để lấy biên.

*Bảng quyết định của biến X3:* C1 có dữ liệu, C2 ngày có thật; R1 "Ngày thôi việc không được để trống" ← X3-N2; R2 "Ngày thôi việc không hợp lệ" ← X3-N1; R3 hợp lệ ← X3-V1. Kiểm tra đầy đủ: 4 = 2².

*Kết luận biến X3:* Chốt: **3 vùng** (1 hợp lệ, 2 không hợp lệ); **0 giá trị biên**; 3 luật → **3 giá trị kiểm thử** (2 không hợp lệ, 1 hợp lệ).

**d) Xét biến X4 – Lý do thôi việc**

*Ràng buộc:* bắt buộc; `1 ≤ độ dài ≤ 1000` ký tự.

*Phân vùng tương đương:* X4-V1 có ít nhất một ký tự khác khoảng trắng (đại diện `Chuyển công tác theo nguyện vọng`); X4-N1 không có dữ liệu – để trống hoặc chỉ gồm khoảng trắng (hai giá trị: *(trống)* và `"   "` 3 dấu cách). Lý do là văn bản tự do nên không chia thêm vùng theo loại ký tự.

*Giá trị biên* của độ dài (khoảng đóng `1..1000`, bước 1 ký tự), chỉ có nghĩa với dữ liệu thuộc X4-V1: `nom` = ⌊(1 + 1000) / 2⌋ = 500.

| min- | min | min+ | nom | max- | max | max+ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 0 (trùng X4-N1, không tính thêm) | 1: `N` | 2: `NV` | 500: `L×500` | 999: `L×999` | 1000: `L×1000` | 1001: `L×1001` |

*Bảng quyết định của biến X4:*

- **C1:** Có dữ liệu. **C2:** Độ dài ≤ 1000.
- **A1:** "Lý do thôi việc không được để trống". **A2:** "Lý do thôi việc không được quá 1000 ký tự". **A3:** Hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1 | F | T | T |
| C2 | – | F | T |
| Hành động | A1 | A2 | A3 |
| Giá trị kiểm thử lấy từ | X4-N1: *(trống)*, `"   "` | max+ = 1001 | min = 1, min+ = 2, nom = 500, max- = 999, max = 1000 |
| Số giá trị | 2 | 1 | 5 |

*Kiểm tra đầy đủ:* 2 + 1 + 1 = 4 = 2².

*Kết luận biến X4:* Chốt: **2 vùng** (1 hợp lệ, 1 không hợp lệ); **6 giá trị biên** min, min+, nom, max-, max, max+ (`min-` = 0 trùng X4-N1); 3 luật → **8 giá trị kiểm thử** (3 không hợp lệ, 5 hợp lệ).

**e) Xét biến X5 – Lý do thanh lý hợp đồng trước hạn**

*Ràng buộc:* chỉ yêu cầu khi X2 = "Còn hiệu lực"; khi đó bắt buộc, `1 ≤ độ dài ≤ 1000` ký tự.

*Phân vùng tương đương:* X5-V0 trường ẩn (X2 khác "Còn hiệu lực", không kiểm tra); X5-V1 có ít nhất một ký tự khác khoảng trắng (đại diện `Thỏa thuận chấm dứt HĐ trước hạn`); X5-N1 không có dữ liệu – để trống hoặc chỉ gồm khoảng trắng (*(trống)*, `"   "`).

*Giá trị biên* (khoảng đóng `1..1000`, như X4): `min-` = 0 (trùng X5-N1), `min` = 1: `T`, `min+` = 2: `TT`, `nom` = 500: `T×500`, `max-` = 999: `T×999`, `max` = 1000: `T×1000`, `max+` = 1001: `T×1001`.

*Bảng quyết định của biến X5:*

- **C1:** X2 = "Còn hiệu lực" (trường hiện ra). **C2:** Có dữ liệu. **C3:** Độ dài ≤ 1000.
- **A1:** Không kiểm tra X5. **A2:** Hiện lại cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn.", đánh dấu trường. **A3:** "Lý do thanh lý hợp đồng không được quá 1000 ký tự". **A4:** Hợp lệ.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T |
| C2 | – | F | T | T |
| C3 | – | – | F | T |
| Hành động | A1 | A2 | A3 | A4 |
| Giá trị kiểm thử lấy từ | X5-V0 (đã có ở X2-V2, X2-V3) | X5-N1: *(trống)*, `"   "` | max+ = 1001 | min = 1, min+ = 2, nom = 500, max- = 999, max = 1000 |
| Số giá trị | 0 (không thêm) | 2 | 1 | 5 |

*Kiểm tra đầy đủ:* 4 + 2 + 1 + 1 = 8 = 2³.

*Kết luận biến X5:* Chốt: **3 vùng** (2 hợp lệ – X5-V0, X5-V1 – và 1 không hợp lệ); **6 giá trị biên** min, min+, nom, max-, max, max+ (`min-` = 0 trùng X5-N1); 4 luật → **8 giá trị kiểm thử** (3 không hợp lệ, 5 hợp lệ); luật R1 không sinh giá trị mới vì đã được phủ bởi các giá trị X2-V2, X2-V3.

**f) Bảng quyết định cho toàn bộ chức năng**

Mỗi điều kiện là "biến đó nhận giá trị hợp lệ" (mục a–e); thứ tự điều kiện là thứ tự kiểm tra ở RB1–RB4. C6 nhận 3 giá trị: **CL** "Còn hiệu lực", **CG** "Chờ gia hạn", **K** trạng thái khác.

- **C1:** Nhân sự chưa "Đã thôi việc" (X1). **C2:** Người dùng nhấn "Xác nhận" (không "Hủy"). **C3:** Ngày thôi việc hợp lệ (X3). **C4:** Lý do thôi việc hợp lệ (X4). **C5:** Nhân sự không giữ chức vụ quản lý (X1). **C6:** Trạng thái hợp đồng (X2). **C7:** Lý do thanh lý hợp lệ (X5, chỉ xét khi C6 = CL).
- **A1:** E1 – "Nhân sự này đã được đánh dấu thôi việc trước đó.", không mở hộp thoại. **A2:** E3 – quay lại danh sách, không thay đổi. **A3:** Báo lỗi Ngày thôi việc. **A4:** Báo lỗi Lý do thôi việc. **A5:** E2 – "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc.". **A6:** Báo lỗi Lý do thanh lý (A2, A3 của X5). **A7:** "Đánh dấu thôi việc thành công": "Đã thôi việc", rời đơn vị, tài khoản "Bị khóa". **A8:** HĐ → "Hết hiệu lực". **A9:** Lưu Lý do thanh lý.

| Điều kiện / Hành động | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| C1 | F | T | T | T | T | T | T | T | T |
| C2 | – | F | T | T | T | T | T | T | T |
| C3 | – | – | F | T | T | T | T | T | T |
| C4 | – | – | – | F | T | T | T | T | T |
| C5 | – | – | – | – | F | T | T | T | T |
| C6 | – | – | – | – | – | CL | CL | CG | K |
| C7 | – | – | – | – | – | F | T | – | – |
| Hành động | A1 | A2 | A3 | A4 | A5 | A6 | A7, A8, A9 | A7, A8 | A7 |
| Giá trị kiểm thử (từ mục a–e) | X1-N1 | dữ liệu chuẩn | X3-R1, R2 | X4-R1, R2 | X1-N2 | X5-R2, R3 | X5-R4 | X2-V2 | X4-R3, X1-V2, X2-V3 |
| Số ca kiểm thử | 1 | 1 | 2 | 3 | 1 | 3 | 5 | 1 | 6 |

*Kiểm tra đầy đủ* (C6 có 3 giá trị, `–` ở C6 tính ×3, các điều kiện khác ×2; tổng số tổ hợp 2⁶ × 3 = 192): R1 = 96, R2 = 48, R3 = 24, R4 = 12, R5 = 6, R6 = 1, R7 = 1, R8 = 2, R9 = 2 → 96 + 48 + 24 + 12 + 6 + 1 + 1 + 2 + 2 = 192.

*Số ca của các luật thành công:* mỗi lần chỉ cho **một** biến chạy qua giá trị biên, các biến còn lại giữ giá trị danh nghĩa (Ngày thôi việc `30/09/2026`):

- **R7** (HĐ "Còn hiệu lực", nhân sự CB2025107, Lý do thôi việc `Định cư nước ngoài`): X5 chạy qua nom, min, min+, max-, max → **5** ca.
- **R8** (HĐ "Chờ gia hạn", CB2025102): X2-V2 → **1** ca.
- **R9** (HĐ trạng thái khác): 1 ca danh nghĩa CB2025108 với X4 nom = 500; X4 chạy qua min, min+, max-, max → 4 ca; 1 ca X1-V2 "Đang chờ xét" với X2 "Chưa hợp đồng" (CB2025104) → R9 = 1 + 4 + 1 = **6** ca.

*Kết luận:* bảng quyết định có 9 luật, suy ra **1 + 1 + 2 + 3 + 1 + 3 + 5 + 1 + 6 = 23 ca kiểm thử** (11 ca không hợp lệ / hủy, 12 ca thành công).

**g) Bảng ca kiểm thử của chức năng**

*Dữ liệu chung:* "dữ liệu chuẩn" = Nhân sự `CB2025108` Vũ Thị Mai, Ngày thôi việc `30/09/2026`, Lý do thôi việc `Chuyển công tác theo nguyện vọng`. Mỗi ca không hợp lệ chỉ thay **một** giá trị so với dữ liệu chuẩn. CSDL mẫu ở đầu mục, khôi phục trước mỗi ca. Bước chung "như TC_UC1.33_03": 1. Tại danh sách nhân sự, chọn "Đánh dấu thôi việc" ở nhân sự. 2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu. 3. Nhấn "Xác nhận".

| Mã Test Case | Tên ca kiểm thử | Luật – giá trị | Các bước thực hiện | Dữ liệu kiểm thử (đầu vào) | Kết quả mong đợi (đầu ra) |
| :----- | :---------- | :------- | :------------------ | :-------------- | :------------------ |
| **TC_UC1.33_01** | Nhân sự đã thôi việc | R1 – X1-N1 | 1. Tại danh sách nhân sự, tìm nhân sự.<br>2. Nhấn "Đánh dấu thôi việc". | Nhân sự: `CB2025105` Nguyễn Thị Hoa ("Đã thôi việc") | Báo "Nhân sự này đã được đánh dấu thôi việc trước đó."; không mở hộp thoại; dữ liệu không đổi. |
| **TC_UC1.33_02** | Hủy trong hộp thoại | R2 | 1. Chọn "Đánh dấu thôi việc" ở nhân sự.<br>2. Nhập dữ liệu chuẩn.<br>3. Nhấn "Hủy".<br>4. Mở lại hồ sơ. | Dữ liệu chuẩn | Quay lại danh sách nhân sự; CB2025108 vẫn "Đang công tác" tại Bộ môn Tin học, tài khoản "Hoạt động". |
| **TC_UC1.33_03** | Ngày thôi việc để trống | R3 – X3-R1 | 1. Tại danh sách nhân sự, chọn "Đánh dấu thôi việc" ở nhân sự.<br>2. Nhập dữ liệu chuẩn, thay trường như cột Dữ liệu.<br>3. Nhấn "Xác nhận". | Ngày thôi việc: *(trống)* | Báo "Ngày thôi việc không được để trống"; không cho xác nhận; trạng thái, đơn vị, tài khoản không đổi. |
| **TC_UC1.33_04** | Ngày thôi việc không có thật | R3 – X3-R2 | Như TC_UC1.33_03. | Ngày thôi việc: `31/09/2026` | Báo "Ngày thôi việc không hợp lệ"; không thay đổi dữ liệu. |
| **TC_UC1.33_05** | Lý do thôi việc để trống (min-) | R4 – X4-R1 | Như TC_UC1.33_03. | Lý do thôi việc: *(trống)* | Báo "Lý do thôi việc không được để trống"; không thay đổi dữ liệu. |
| **TC_UC1.33_06** | Lý do thôi việc chỉ gồm khoảng trắng | R4 – X4-R1 | Như TC_UC1.33_03. | Lý do thôi việc: `"   "` (3 dấu cách) | Báo "Lý do thôi việc không được để trống"; không thay đổi dữ liệu. |
| **TC_UC1.33_07** | Lý do thôi việc 1001 ký tự (max+) | R4 – X4-R2 | Như TC_UC1.33_03. | Lý do thôi việc: `L×1001` | Báo "Lý do thôi việc không được quá 1000 ký tự"; không thay đổi dữ liệu. |
| **TC_UC1.33_08** | Nhân sự đang giữ chức vụ Trưởng khoa | R5 – X1-N2 | Như TC_UC1.33_03. | Nhân sự: `CB2025101` Nguyễn Văn An; Lý do: `Nghỉ hưu` | Báo "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."; vẫn "Đang công tác", HĐ vẫn "Còn hiệu lực", tài khoản "Hoạt động". |
| **TC_UC1.33_09** | HĐ còn hiệu lực, Lý do thanh lý để trống (min-) | R6 – X5-R2 | 1. Chọn "Đánh dấu thôi việc" ở nhân sự.<br>2. Nhập Ngày, Lý do thôi việc, Lý do thanh lý như cột Dữ liệu.<br>3. Nhấn "Xác nhận". | Nhân sự: `CB2025107` Lê Hoàng Long; Lý do thôi việc: `Định cư nước ngoài`; Lý do thanh lý: *(trống)* | Khi mở hộp thoại hiện cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." và trường Lý do thanh lý; khi xác nhận hiện lại cảnh báo, đánh dấu trường; HĐ vẫn "Còn hiệu lực", vẫn "Đang công tác". |
| **TC_UC1.33_10** | HĐ còn hiệu lực, Lý do thanh lý chỉ gồm khoảng trắng | R6 – X5-R2 | Như TC_UC1.33_09. | Như TC_UC1.33_09, Lý do thanh lý: `"   "` (3 dấu cách) | Như TC_UC1.33_09: hiện lại cảnh báo thanh lý, đánh dấu trường; không thay đổi dữ liệu. |
| **TC_UC1.33_11** | HĐ còn hiệu lực, Lý do thanh lý 1001 ký tự (max+) | R6 – X5-R3 | Như TC_UC1.33_09. | Như TC_UC1.33_09, Lý do thanh lý: `T×1001` | Báo "Lý do thanh lý hợp đồng không được quá 1000 ký tự"; không thay đổi dữ liệu. |
| **TC_UC1.33_12** | HĐ còn hiệu lực – thanh lý thành công, giá trị danh nghĩa | R7 – X5 nom | Như TC_UC1.33_09. | Như TC_UC1.33_09, Lý do thanh lý: `T×500` | Có cảnh báo thanh lý khi mở hộp thoại; báo "Đánh dấu thôi việc thành công"; "Đã thôi việc", lưu Ngày `30/09/2026` và Lý do; HĐ "Hết hiệu lực", lưu Lý do thanh lý đủ 500 ký tự; gỡ khỏi Bộ môn Tin học; tài khoản "Bị khóa". |
| **TC_UC1.33_13** | Lý do thanh lý 1 ký tự (min) | R7 – X5 min | Như TC_UC1.33_09. | Như TC_UC1.33_09, Lý do thanh lý: `T` | Như TC_UC1.33_12 (Lý do thanh lý `T`). |
| **TC_UC1.33_14** | Lý do thanh lý 2 ký tự (min+) | R7 – X5 min+ | Như TC_UC1.33_09. | Như TC_UC1.33_09, Lý do thanh lý: `TT` | Như TC_UC1.33_12. |
| **TC_UC1.33_15** | Lý do thanh lý 999 ký tự (max-) | R7 – X5 max- | Như TC_UC1.33_09. | Như TC_UC1.33_09, Lý do thanh lý: `T×999` | Như TC_UC1.33_12. |
| **TC_UC1.33_16** | Lý do thanh lý 1000 ký tự (max) | R7 – X5 max | Như TC_UC1.33_09. | Như TC_UC1.33_09, Lý do thanh lý: `T×1000` | Như TC_UC1.33_12 (lưu đủ 1000 ký tự). |
| **TC_UC1.33_17** | HĐ "Chờ gia hạn" | R8 – X2-V2 | Như TC_UC1.33_03. | Nhân sự: `CB2025102` Trần Minh Đức; Lý do: `Không có nhu cầu ký tiếp` | Không hiện cảnh báo thanh lý, không có trường Lý do thanh lý; báo thành công; HĐ "Hết hiệu lực"; "Đã thôi việc", gỡ khỏi Khoa CNTT, tài khoản "Bị khóa". |
| **TC_UC1.33_18** | HĐ đã hết hiệu lực – giá trị danh nghĩa | R9 – X1-V1, X2-V3, X4 nom | Như TC_UC1.33_03. | Nhân sự: `CB2025108` Vũ Thị Mai; Lý do: `L×500` | Không hiện cảnh báo thanh lý; báo thành công; "Đã thôi việc", lưu Lý do đủ 500 ký tự; gỡ khỏi Bộ môn Tin học; HĐ vẫn "Hết hiệu lực"; tài khoản "Bị khóa". |
| **TC_UC1.33_19** | Lý do thôi việc 1 ký tự (min) | R9 – X4 min | Như TC_UC1.33_03. | Lý do: `N` | Như TC_UC1.33_18 (Lý do `N`). |
| **TC_UC1.33_20** | Lý do thôi việc 2 ký tự (min+) | R9 – X4 min+ | Như TC_UC1.33_03. | Lý do: `NV` | Như TC_UC1.33_18. |
| **TC_UC1.33_21** | Lý do thôi việc 999 ký tự (max-) | R9 – X4 max- | Như TC_UC1.33_03. | Lý do: `L×999` | Như TC_UC1.33_18. |
| **TC_UC1.33_22** | Lý do thôi việc 1000 ký tự (max) | R9 – X4 max | Như TC_UC1.33_03. | Lý do: `L×1000` | Như TC_UC1.33_18 (lưu đủ 1000 ký tự). |
| **TC_UC1.33_23** | Nhân sự đang chờ xét, chưa có hợp đồng | R9 – X1-V2, X2-V3 | Như TC_UC1.33_03. | Nhân sự: `CB2025104` Phạm Thị Dung; Lý do: `Không nhận việc` | Không hiện cảnh báo thanh lý; báo thành công; "Đã thôi việc", gỡ khỏi Khoa Kinh tế; trạng thái hợp đồng vẫn "Chưa hợp đồng"; tài khoản "Bị khóa". |

#### 12.3. Kiểm thử hộp trắng

*Hàm được phân tích (mã rút gọn dùng trong báo cáo):* `terminateEmployee(id, data)` – đánh dấu một nhân sự thôi việc. Điểm cuối API tham chiếu: `POST /api/employees/:id/terminate`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function terminateEmployee(id, data) {
  const emp = await db.findEmployee(id);                           // 1
  if (!emp)                                                        // 2
    throw new Error("Không tìm thấy hồ sơ nhân sự");               // 3
  if (emp.workStatus === "terminated")                             // 4
    throw new Error("Nhân sự này đã được đánh dấu thôi việc trước đó."); // 5
  if (emp.isManager)                                               // 6
    throw new Error("Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."); // 7
  if (emp.contractStatus === "valid" && !data.contractLiquidationReason) // 8
    throw new Error("Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."); // 9
  await db.updateEmployee(id, { workStatus: "terminated", terminatedOn: data.terminatedOn }); // 10
  await db.expireContracts(id);                                    // 11
  return { message: "Đánh dấu thôi việc thành công" };             // 12
}
```

*Tiền đề của hàm `terminateEmployee`:* dữ liệu nhân sự dùng để tạo các trạng thái cần kiểm tra – CB2025107 "Lê Hoàng Long" (đang công tác, HĐ "Còn hiệu lực", không chức vụ), CB2025104 "Phạm Thị Dung" (đang chờ xét, chưa có HĐ), CB2025105 "Nguyễn Thị Hoa" (đã thôi việc), CB2025101 "Nguyễn Văn An" (Trưởng khoa).

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: không tìm thấy"| n3[3]
    n2 -->|"S: tìm thấy"| n4{4}
    n4 -->|"Đ: đã thôi việc"| n5[5]
    n4 -->|"S: chưa thôi việc"| n6{6}
    n6 -->|"Đ: đang giữ chức vụ"| n7[7]
    n6 -->|"S: không giữ chức vụ"| n8{8}
    n8 -->|"Đ: HĐ còn hiệu lực, thiếu lý do thanh lý"| n9[9]
    n8 -->|"S: ngược lại"| n1012["10,11,12"]
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n1012 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* bốn lệnh `throw` (câu 3, 5, 7, 9) và lệnh `return` (câu 12) nằm trên năm nhánh khác nhau nên cần 5 đường. WB_UC1.33_01 đi đường thành công (2, 4, 6, 8 đều Sai); mỗi ca lỗi giữ các điểm đứng trước ở nhánh Sai và cho điểm ngay trước lệnh `throw` nhận Đúng (không tìm thấy, đã thôi việc, đang giữ chức vụ, HĐ còn hiệu lực mà thiếu lý do thanh lý). Đầu ra mong đợi là thông báo `throw` hoặc giá trị `return` ở cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.33_01 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 12 → end | `id` = Lê Hoàng Long; data = `{ terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "Thỏa thuận chấm dứt HĐ trước hạn" }` | "Đánh dấu thôi việc thành công"; `workStatus = "terminated"`, HĐ chuyển "expired" | Đúng như mong đợi |
| WB_UC1.33_03 | start → 1 → 2 → 3 → end | `id` = "00000000-0000-4000-8000-000000000000" | Lỗi "Không tìm thấy hồ sơ nhân sự" | Đúng như mong đợi |
| WB_UC1.33_04 | start → 1 → 2 → 4 → 5 → end | `id` = Nguyễn Thị Hoa (đã thôi việc); data = `{ terminatedOn: "2026-09-30", reason: "Nghỉ việc" }` | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." | Đúng như mong đợi |
| WB_UC1.33_05 | start → 1 → 2 → 4 → 6 → 7 → end | `id` = Nguyễn Văn An (Trưởng khoa); data = `{ terminatedOn: "2026-09-30", reason: "Nghỉ hưu" }` | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đúng như mong đợi |
| WB_UC1.33_06 | start → 1 → 2 → 4 → 6 → 8 → 9 → end | `id` = Lê Hoàng Long; data = `{ terminatedOn: "2026-09-30", reason: "Định cư nước ngoài" }` (không có lý do thanh lý) | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." | Đúng như mong đợi |

**Độ bao phủ C1 = 12/12 câu lệnh = 100%.**

*Kết luận C1:* bộ ca **{WB_UC1.33_01, WB_UC1.33_03, WB_UC1.33_04, WB_UC1.33_05, WB_UC1.33_06}** (5 ca) đạt C1 = 100%.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* ca gốc WB_UC1.33_01 đi nhánh Sai ở cả 4 điểm quyết định; mỗi ca còn lại lật đúng một điểm sang Đúng: 2 (WB_UC1.33_03), 4 (WB_UC1.33_04), 6 (WB_UC1.33_05), 8 (WB_UC1.33_06).

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!emp` | WB_UC1.33_03 | WB_UC1.33_01, 04, 05, 06 |
| 4 | `emp.workStatus === "terminated"` | WB_UC1.33_04 | WB_UC1.33_01, 05, 06 |
| 6 | `emp.isManager` | WB_UC1.33_05 | WB_UC1.33_01, 06 |
| 8 | `emp.contractStatus === "valid" && !data.contractLiquidationReason` | WB_UC1.33_06 | WB_UC1.33_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.33_01 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 12 → end | `id` = Lê Hoàng Long; data có `terminatedOn`, `reason`, `contractLiquidationReason` | "Đánh dấu thôi việc thành công"; HĐ chuyển "expired" | Đúng như mong đợi |
| WB_UC1.33_03 | start → 1 → 2 → 3 → end | `id` = "00000000-0000-4000-8000-000000000000" | Lỗi "Không tìm thấy hồ sơ nhân sự" | Đúng như mong đợi |
| WB_UC1.33_04 | start → 1 → 2 → 4 → 5 → end | `id` = Nguyễn Thị Hoa (đã thôi việc) | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." | Đúng như mong đợi |
| WB_UC1.33_05 | start → 1 → 2 → 4 → 6 → 7 → end | `id` = Nguyễn Văn An (Trưởng khoa) | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đúng như mong đợi |
| WB_UC1.33_06 | start → 1 → 2 → 4 → 6 → 8 → 9 → end | `id` = Lê Hoàng Long; data không có `contractLiquidationReason` | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." | Đúng như mong đợi |

**Độ bao phủ C2 = 8/8 nhánh = 100%** (5 ca ứng với 5 đường cơ sở).

*Kết luận C2:* bộ ca **{WB_UC1.33_01, WB_UC1.33_03, WB_UC1.33_04, WB_UC1.33_05, WB_UC1.33_06}** (5 ca) đạt C2 = 100%.

*Độ phức tạp cyclomatic* (trên đồ thị mục b): N = 12 đỉnh (start, 1, 2, 3, 4, 5, 6, 7, 8, 9, "10,11,12", end), E = 15 cạnh → **V(G) = E − N + 2 = 15 − 12 + 2 = 5**; đối chiếu: 4 điểm quyết định (2, 4, 6, 8) + 1 = 5.

*Các đường cơ sở:*

| Đường cơ sở | Đường đi | Cạnh mới | Ca |
|---|---|---|---|
| B1 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 12 → end | start→1, 1→2, 2→4, 4→6, 6→8, 8→"10,11,12", "10,11,12"→end | WB_UC1.33_01 |
| B2 | start → 1 → 2 → 3 → end | 2→3, 3→end | WB_UC1.33_03 |
| B3 | start → 1 → 2 → 4 → 5 → end | 4→5, 5→end | WB_UC1.33_04 |
| B4 | start → 1 → 2 → 4 → 6 → 7 → end | 6→7, 7→end | WB_UC1.33_05 |
| B5 | start → 1 → 2 → 4 → 6 → 8 → 9 → end | 8→9, 9→end | WB_UC1.33_06 |

**e) Đồ thị dòng điều khiển ứng với C3**

Câu 8 tách thành **8a** `emp.contractStatus === "valid"` và **8b** `!data.contractLiquidationReason`; với `&&`, 8a Sai thì sang câu 10 luôn, không xét 8b.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|Đ| n3[3]
    n2 -->|S| n4{4}
    n4 -->|Đ| n5[5]
    n4 -->|S| n6{6}
    n6 -->|Đ| n7[7]
    n6 -->|S| n8a{"8a: HĐ = valid"}
    n8a -->|Đ| n8b{"8b: !lý do thanh lý"}
    n8a -->|S| n1012["10,11,12"]
    n8b -->|Đ| n9[9]
    n8b -->|S| n1012
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n1012 --> E
```

**f) Độ đo C3 – bao phủ điều kiện con**

*Cách sinh ca kiểm thử:* với `&&`, 8b chỉ được xét khi 8a Đúng; WB_UC1.33_01 và WB_UC1.33_06 đều có HĐ còn hiệu lực (8a Đúng) nên 8a chưa nhận Sai, vì vậy cần thêm WB_UC1.33_02 cho nhân sự chưa có HĐ (8a Sai, không xét 8b).

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2 | `!emp` | WB_UC1.33_03 | WB_UC1.33_01, 02, 04, 05, 06 |
| 4 | `emp.workStatus === "terminated"` | WB_UC1.33_04 | WB_UC1.33_01, 02, 05, 06 |
| 6 | `emp.isManager` | WB_UC1.33_05 | WB_UC1.33_01, 02, 06 |
| 8a | `emp.contractStatus === "valid"` | WB_UC1.33_01, 06 | WB_UC1.33_02 |
| 8b | `!data.contractLiquidationReason` | WB_UC1.33_06 | WB_UC1.33_01 |

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| WB_UC1.33_01 | start → 1 → 2 → 4 → 6 → 8a → 8b → 10 → 11 → 12 → end | `id` = Lê Hoàng Long; data có `contractLiquidationReason` | "Đánh dấu thôi việc thành công" | Đúng như mong đợi |
| WB_UC1.33_02 | start → 1 → 2 → 4 → 6 → 8a → 10 → 11 → 12 → end | `id` = Phạm Thị Dung (`contractStatus = "none"`); data = `{ terminatedOn: "2026-09-30", reason: "Không nhận việc" }` (không có lý do thanh lý) | "Đánh dấu thôi việc thành công"; không đòi lý do thanh lý | Đúng như mong đợi |
| WB_UC1.33_03 | start → 1 → 2 → 3 → end | `id` = "00000000-0000-4000-8000-000000000000" | Lỗi "Không tìm thấy hồ sơ nhân sự" | Đúng như mong đợi |
| WB_UC1.33_04 | start → 1 → 2 → 4 → 5 → end | `id` = Nguyễn Thị Hoa (đã thôi việc) | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." | Đúng như mong đợi |
| WB_UC1.33_05 | start → 1 → 2 → 4 → 6 → 7 → end | `id` = Nguyễn Văn An (Trưởng khoa) | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đúng như mong đợi |
| WB_UC1.33_06 | start → 1 → 2 → 4 → 6 → 8a → 8b → 9 → end | `id` = Lê Hoàng Long; data không có `contractLiquidationReason` | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."; nhân sự vẫn đang công tác | Đúng như mong đợi |

**Độ bao phủ C3 = 10/10 giá trị điều kiện con = 100%** (2, 4, 6, 8a, 8b đều nhận cả Đ và S).

*Kết luận C3:* bộ ca **{WB_UC1.33_01, WB_UC1.33_02, WB_UC1.33_03, WB_UC1.33_04, WB_UC1.33_05, WB_UC1.33_06}** (6 ca) đạt C3 = 100%.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `id`, `data`; đỉnh `if` là đỉnh `Null`, biến trong điều kiện ghi ở p-use của cạnh ra. Đỉnh kết thúc là 4, 6, 8, 10 (`throw`) và 13 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `id`, `data` – def tham số |
| 2 | `const emp = await db.findEmployee(id)` (câu 1) |
| 3 | `if (!emp)` (câu 2) |
| 4 | `throw new Error("Không tìm thấy hồ sơ nhân sự")` (câu 3) |
| 5 | `if (emp.workStatus === "terminated")` (câu 4) |
| 6 | `throw new Error("Nhân sự này đã được đánh dấu thôi việc trước đó.")` (câu 5) |
| 7 | `if (emp.isManager)` (câu 6) |
| 8 | `throw new Error("Vui lòng bãi nhiệm chức vụ …")` (câu 7) |
| 9 | `if (emp.contractStatus === "valid" && !data.contractLiquidationReason)` (câu 8) |
| 10 | `throw new Error("Nhân sự này vẫn còn hợp đồng …")` (câu 9) |
| 11 | `await db.updateEmployee(id, { workStatus: "terminated", terminatedOn: data.terminatedOn })` (câu 10) |
| 12 | `await db.expireContracts(id)` (câu 11) |
| 13 | `return { message: "Đánh dấu thôi việc thành công" }` (câu 12) |

```mermaid
flowchart TD
    n1["1: id, data"] --> n2["2: emp = findEmployee(id)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!emp"| n4(["4: throw"])
    n3 -->|"~(!emp)"| n5{"5: Null"}
    n5 -->|"workStatus = terminated"| n6(["6: throw"])
    n5 -->|"~(workStatus = terminated)"| n7{"7: Null"}
    n7 -->|"isManager"| n8(["8: throw"])
    n7 -->|"~isManager"| n9{"9: Null"}
    n9 -->|"contract = valid AND !reason"| n10(["10: throw"])
    n9 -->|"~(contract = valid AND !reason)"| n11["11: updateEmployee(id, … data.terminatedOn)"]
    n11 --> n12["12: expireContracts(id)"]
    n12 --> n13(["13: return"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {id, data} | {} |
| 2 | {emp} | {id} |
| 3 | {} | {} |
| 4 | {} | {} |
| 5 | {} | {} |
| 6 | {} | {} |
| 7 | {} | {} |
| 8 | {} | {} |
| 9 | {} | {} |
| 10 | {} | {} |
| 11 | {} | {id, data} |
| 12 | {} | {id} |
| 13 | {} | {} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `1→2`, `2→3`, `11→12`, `12→13` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (3, 4) | `!emp` | {emp} |
| (3, 5) | `~(!emp)` | {emp} |
| (5, 6) | `emp.workStatus === "terminated"` | {emp} |
| (5, 7) | `~(emp.workStatus === "terminated")` | {emp} |
| (7, 8) | `emp.isManager` | {emp} |
| (7, 9) | `~emp.isManager` | {emp} |
| (9, 10) | `emp.contractStatus === "valid" && !data.contractLiquidationReason` | {emp, data} |
| (9, 11) | `~(emp.contractStatus === "valid" && !data.contractLiquidationReason)` | {emp, data} |

*Các biến:* hàm có **3 biến** – `id`, `data` (tham số), `emp` (biến cục bộ), mỗi biến có đúng một def.

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | id | 1 | c-use đỉnh 2 | 1-2 |
| 2 | id | 1 | c-use đỉnh 11 | 1-2-3-5-7-9-11 |
| 3 | id | 1 | c-use đỉnh 12 | 1-2-3-5-7-9-11-12 |
| 4 | data | 1 | c-use đỉnh 11 | 1-2-3-5-7-9-11 |
| 5 | data | 1 | p-use cạnh (9, 10) | 1-2-3-5-7-9-10 |
| 6 | data | 1 | p-use cạnh (9, 11) | 1-2-3-5-7-9-11 |
| 7 | emp | 2 | p-use cạnh (3, 4) | 2-3-4 |
| 8 | emp | 2 | p-use cạnh (3, 5) | 2-3-5 |
| 9 | emp | 2 | p-use cạnh (5, 6) | 2-3-5-6 |
| 10 | emp | 2 | p-use cạnh (5, 7) | 2-3-5-7 |
| 11 | emp | 2 | p-use cạnh (7, 8) | 2-3-5-7-8 |
| 12 | emp | 2 | p-use cạnh (7, 9) | 2-3-5-7-9 |
| 13 | emp | 2 | p-use cạnh (9, 10) | 2-3-5-7-9-10 |
| 14 | emp | 2 | p-use cạnh (9, 11) | 2-3-5-7-9-11 |

Không biến nào bị gán lại và hàm không có vòng lặp, nên mọi đường trong bảng đều là def-clear; không có bất thường dòng dữ liệu. `emp` chỉ được dùng trong điều kiện (không có c-use); `data.terminatedOn` là c-use của `data` tại đỉnh 11.

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-5-7-9-11-12-13 (thôi việc thành công)
- **P2** = 1-2-3-4 (không tìm thấy hồ sơ)
- **P3** = 1-2-3-5-6 (đã thôi việc)
- **P4** = 1-2-3-5-7-8 (đang giữ chức vụ)
- **P5** = 1-2-3-5-7-9-10 (HĐ còn hiệu lực, thiếu lý do thanh lý)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `id` | {P1}: P1 chứa 1-2 (def tại 1 → c-use tại 2) | {P1}: P1 chứa 1-2, 1-2-3-5-7-9-11, 1-2-3-5-7-9-11-12 → tới cả 3 c-use | không áp dụng – `id` không có p-use | {P1} |
| `data` | {P1}: P1 chứa 1-2-3-5-7-9-11 | {P1}: c-use duy nhất ở đỉnh 11 | {P1, P5}: (9, 11) ở P1, (9, 10) chỉ ở P5 | {P1, P5} |
| `emp` | {P1}: P1 chứa 2-3-5 | không áp dụng – `emp` không có c-use | {P1, P2, P3, P4, P5}: (3, 4) chỉ ở P2, (5, 6) chỉ ở P3, (7, 8) chỉ ở P4, (9, 10) chỉ ở P5, các cạnh Sai ở P1 | {P1, P2, P3, P4, P5} |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `emp` ≠ ∅ ∧ `workStatus ≠ "terminated"` ∧ `~isManager` ∧ `~(contractStatus = "valid" ∧ !reason)` | `id` = Lê Hoàng Long (HĐ `valid`), có `contractLiquidationReason` |
| P2 | `!emp` | `id` không có trong CSDL |
| P3 | `emp` ≠ ∅ ∧ `workStatus = "terminated"` | `id` = Nguyễn Thị Hoa |
| P4 | `emp` ≠ ∅ ∧ `workStatus ≠ "terminated"` ∧ `isManager` | `id` = Nguyễn Văn An (Trưởng khoa) |
| P5 | `emp` ≠ ∅ ∧ `workStatus ≠ "terminated"` ∧ `~isManager` ∧ `contractStatus = "valid"` ∧ `!reason` | `id` = Lê Hoàng Long, không có `contractLiquidationReason` |

| Mã ca | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DF_UC1.33_01 | P1 | `id` = Lê Hoàng Long; data = `{ terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "Thỏa thuận chấm dứt HĐ trước hạn" }` | "Đánh dấu thôi việc thành công"; `updateEmployee`, `expireContracts` được gọi với `id` | Đúng như mong đợi | All-defs của cả 3 biến; All-c-uses của `id`, `data`; p-use (9, 11) |
| DF_UC1.33_02 | P2 | `id` = "00000000-0000-4000-8000-000000000000" | Lỗi "Không tìm thấy hồ sơ nhân sự" | Đúng như mong đợi | All-p-uses của `emp` (cạnh (3, 4)) |
| DF_UC1.33_03 | P3 | `id` = Nguyễn Thị Hoa | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó." | Đúng như mong đợi | All-p-uses của `emp` (cạnh (5, 6)) |
| DF_UC1.33_04 | P4 | `id` = Nguyễn Văn An | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." | Đúng như mong đợi | All-p-uses của `emp` (cạnh (7, 8)) |
| DF_UC1.33_05 | P5 | `id` = Lê Hoàng Long; data không có `contractLiquidationReason` | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." | Đúng như mong đợi | All-p-uses của `data`, `emp` (cạnh (9, 10)) |

*Kết luận dòng dữ liệu:* bộ 5 ca **{DF_UC1.33_01 … DF_UC1.33_05}** (trùng WB_UC1.33_01, 03, 04, 05, 06) đạt **All-du-paths** cho cả 3 biến `id`, `data`, `emp`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs. Ca WB_UC1.33_02 đi cùng đường P1 nên không cần cho dòng dữ liệu; nó chỉ cần cho C3 (8a Sai).

---

**Tổng hợp kiểm thử hộp trắng – Ngô Quang Tùng (2351170631)**

| Use Case | Hàm | Số ca | C1 | C2 | C3 | Dòng dữ liệu |
|---|---|---|---|---|---|---|
| 1.29 Tìm kiếm hồ sơ nhân sự | `searchEmployees()` | 5 + 7 vòng lặp + 1 DF = 13 | 8/8 = 100% | 6/6 = 100% | 8/8 = 100% | V(G) = 4; 5 biến, 4 ca DF (3 trùng WB, 1 mới) – All-du-paths |
| 1.31 Thêm mới hồ sơ nhân sự | `createEmployee()` | 6 | 12/12 = 100% | 8/8 = 100% | 10/10 = 100% | V(G) = 5; 5 biến, 5 ca DF (trùng WB) – All-du-paths |
| 1.33 Đánh dấu thôi việc nhân sự | `terminateEmployee()` | 6 | 12/12 = 100% | 8/8 = 100% | 10/10 = 100% | V(G) = 5; 3 biến, 5 ca DF (trùng WB) – All-du-paths |
| **Tổng** | | **25** | | | | |

#### 12.4. Kiểm thử đơn vị

*Đơn vị kiểm thử (mã rút gọn, không phải backend HRMS):* hàm `terminateEmployee(id, data)`; mã kiểm thử nằm trong khối `describe("terminateEmployee …")`.

**a) Mã nguồn đơn vị cần kiểm thử** (giống phần hộp trắng)

```ts
async function terminateEmployee(id, data) {
  const emp = await db.findEmployee(id);                           // 1
  if (!emp)                                                        // 2
    throw new Error("Không tìm thấy hồ sơ nhân sự");               // 3
  if (emp.workStatus === "terminated")                             // 4
    throw new Error("Nhân sự này đã được đánh dấu thôi việc trước đó."); // 5
  if (emp.isManager)                                               // 6
    throw new Error("Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."); // 7
  if (emp.contractStatus === "valid" && !data.contractLiquidationReason) // 8
    throw new Error("Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."); // 9
  await db.updateEmployee(id, { workStatus: "terminated", terminatedOn: data.terminatedOn }); // 10
  await db.expireContracts(id);                                    // 11
  return { message: "Đánh dấu thôi việc thành công" };             // 12
}
```

**b) Phân tích mã nguồn: từ câu lệnh đến ca kiểm thử**

*Đầu vào của đơn vị* gồm hai phần: tham số `id`, `data` (`terminatedOn`, `reason`, `contractLiquidationReason`) và **giá trị do CSDL trả về** ở câu 1 (`db.findEmployee(id)`). Ba điểm quyết định câu 4, 6, 8a đều đọc thuộc tính của hồ sơ này (`workStatus`, `isManager`, `contractStatus`), nên chỉ cần stub `findEmployee` trả về đúng nhân sự mẫu là điều khiển được nhánh: `givenEmployees(...)` nhận danh sách nhân sự của CSDL mẫu (LONG – HĐ còn hiệu lực; DUNG – chưa có HĐ; HOA – đã thôi việc; AN – Trưởng khoa). *Đầu ra của đơn vị* là thông báo `return` ở câu 12 hoặc lỗi `throw` ở câu 3, 5, 7, 9; ngoài ra còn kiểm tra **tác dụng phụ** – câu 10 `db.updateEmployee` được gọi với đúng tham số (`workStatus: "terminated"`, `terminatedOn`) và câu 11 `db.expireContracts` được gọi, hoặc `updateEmployee` **không** được gọi khi hàm báo lỗi.

| Câu lệnh / điều kiện | Nhánh cần thử | Đầu vào cần có (tham số + stub) | Đầu ra cần kiểm tra | Ca |
| :--- | :--- | :--- | :--- | :--- |
| Câu 2 `if (!emp)` | Đ | `id` không có trong stub `findEmployee` | Câu 3: lỗi "Không tìm thấy hồ sơ nhân sự"; `updateEmployee` không được gọi | UT_03 |
| | S | Stub `findEmployee` → một nhân sự mẫu | (đi tiếp câu 4) | UT_01, 02, 04, 05, 06 |
| Câu 4 `emp.workStatus === "terminated"` | Đ | Stub → HOA (`workStatus = "terminated"`) | Câu 5: lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó."; `updateEmployee` không được gọi | UT_04 |
| | S | Stub → nhân sự `working` / `pending` | (đi tiếp câu 6) | UT_01, 02, 05, 06 |
| Câu 6 `if (emp.isManager)` | Đ | Stub → AN (`isManager = true`) | Câu 7: lỗi "Vui lòng bãi nhiệm chức vụ …"; `updateEmployee` không được gọi | UT_05 |
| | S | Stub → nhân sự `isManager = false` | (đi tiếp câu 8) | UT_01, 02, 06 |
| Câu 8 `emp.contractStatus === "valid"` (8a) | S (8b không được xét) | Stub → DUNG (`contractStatus = "none"`); `data` không có lý do thanh lý | Câu 10–12: thành công; `updateEmployee(DUNG.id, …)`; theo đặc tả (HĐ "Chưa hợp đồng" giữ nguyên) `expireContracts` **không** được gọi | UT_02 |
| | Đ | Stub → LONG (`contractStatus = "valid"`) | (xét tiếp 8b) | UT_01, 06 |
| Câu 8 `!data.contractLiquidationReason` (8b) | Đ | LONG; `contractLiquidationReason = ""` | Câu 9: lỗi "Nhân sự này vẫn còn hợp đồng …"; `updateEmployee` không được gọi | UT_06 |
| | S | LONG; `contractLiquidationReason` = chuỗi 500 ký tự | Câu 10–12: `{ message: "Đánh dấu thôi việc thành công" }`; `expireContracts(LONG.id)`; theo đặc tả `updateEmployee(LONG.id, …)` phải chứa cả `reason` và `contractLiquidationReason` | UT_01 |

Sáu ca trên trùng đường đi với 6 ca hộp trắng WB_UC1.33_01–06 nên bộ test đạt C1, C2, C3 = 100% như đã tính. Đầu ra mong đợi lấy theo **đặc tả** (bảng đầu vào → đầu ra của UC 1.33), không theo hành vi hiện tại của mã: ca thành công phải lưu Lý do thôi việc, Lý do thanh lý (UT_01) và chỉ kết thúc hợp đồng "Còn hiệu lực" / "Chờ gia hạn" (UT_02).

*Dữ liệu kiểm thử lấy từ đâu:* **dữ liệu đầu vào lấy từ bảng ca kiểm thử hộp đen** của UC 1.33 (CSDL mẫu và cột *Dữ liệu kiểm thử*); **đường đi cần phủ lấy từ hộp trắng** (WB_UC1.33_01–06). Nhân sự được chọn (X1) và trạng thái hợp đồng (X2) → hồ sơ do stub `findEmployee` trả về; Ngày thôi việc (X3) → `terminatedOn` (đổi sang `yyyy-mm-dd`); Lý do thôi việc (X4) → `reason`; Lý do thanh lý (X5) → `contractLiquidationReason` (`T×500` viết là `"T".repeat(500)`). Hàm `terminateEmployee` không kiểm tra X3, X4 và độ dài X5 (được kiểm tra ở biểu mẫu), không xử lý nút "Hủy", nên các ca hộp đen TC_UC1.33_02–07, 11 không có ca đơn vị tương ứng; TC_UC1.33_10 (Lý do thanh lý chỉ gồm khoảng trắng) tới hàm là chuỗi rỗng vì giao diện bỏ khoảng trắng hai đầu *(giả định)*, cùng nhánh với UT_06 nên không cài thêm; các ca thành công còn lại (TC_UC1.33_13–22) đi cùng đường với UT_01 / UT_02 nên không cài thêm. Nhánh "không tìm thấy hồ sơ" không xảy ra được từ giao diện (chỉ chọn được nhân sự đã có trên danh sách) nên dữ liệu của UT_03 **bổ sung từ hộp trắng**.

**c) Bảng ca kiểm thử**

| Mã ca | Ca hộp trắng | Dữ liệu lấy từ ca hộp đen | Đầu vào (tham số) | Giá trị stub | Đầu ra mong đợi | Kết quả chạy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| UT_UC1.33_01 | WB_UC1.33_01 (P1, 8a Đ) | TC_UC1.33_12 | `id = LONG.id`; `data = { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: T×500 }` | `findEmployee` → LONG (CB2025107, `working`, HĐ `valid`, không chức vụ) | `{ message: "Đánh dấu thôi việc thành công" }`; `expireContracts(LONG.id)`; `updateEmployee(LONG.id, …)` chứa `workStatus: "terminated"`, `terminatedOn: "2026-09-30"`, `reason: "Định cư nước ngoài"`, `contractLiquidationReason: T×500` | **Không đạt** – `expected "updateEmployee" to be called with arguments: [ 'e-107', ObjectContaining{…} ]` |
| UT_UC1.33_02 | WB_UC1.33_02 (P1, 8a S) | TC_UC1.33_23 | `id = DUNG.id`; `data = { terminatedOn: "2026-09-30", reason: "Không nhận việc" }` | `findEmployee` → DUNG (CB2025104, `pending`, HĐ `none`) | `{ message: "Đánh dấu thôi việc thành công" }`; `updateEmployee(DUNG.id, …)` chứa `workStatus: "terminated"`, `terminatedOn: "2026-09-30"`; `expireContracts` **không** được gọi (HĐ "Chưa hợp đồng" giữ nguyên) | **Không đạt** – `expected "expireContracts" to not be called at all, but actually been called 1 times` |
| UT_UC1.33_03 | WB_UC1.33_03 (P2) | – (bổ sung từ hộp trắng) | `id = "00000000-0000-4000-8000-000000000000"`; `data` = dữ liệu chuẩn | `findEmployee` chỉ biết 7 hồ sơ của CSDL mẫu → `undefined` | Lỗi "Không tìm thấy hồ sơ nhân sự"; `updateEmployee` không được gọi | Đạt |
| UT_UC1.33_04 | WB_UC1.33_04 (P3) | TC_UC1.33_01 | `id = HOA.id`; `data` = dữ liệu chuẩn (`"2026-09-30"`, `"Chuyển công tác theo nguyện vọng"`) | `findEmployee` → HOA (CB2025105, `terminated`) | Lỗi "Nhân sự này đã được đánh dấu thôi việc trước đó."; `updateEmployee` không được gọi | Đạt |
| UT_UC1.33_05 | WB_UC1.33_05 (P4) | TC_UC1.33_08 | `id = AN.id`; `data = { terminatedOn: "2026-09-30", reason: "Nghỉ hưu" }` | `findEmployee` → AN (CB2025101, `isManager = true`) | Lỗi "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."; `updateEmployee` không được gọi | Đạt |
| UT_UC1.33_06 | WB_UC1.33_06 (P5) | TC_UC1.33_09 | `id = LONG.id`; `data = { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "" }` | `findEmployee` → LONG (HĐ `valid`) | Lỗi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn."; `updateEmployee` không được gọi | Đạt |

**d) Mã kiểm thử**

```ts
describe("terminateEmployee – UC 1.33 Đánh dấu thôi việc nhân sự", () => {
  test("UT_UC1.33_01 Test_TerminateEmployee_ConHopDongCoLyDoThanhLy_ThanhCong", async () => {
    // Dữ liệu: TC_UC1.33_12 (Lý do thanh lý T×500)
    givenEmployees(LONG);

    const res = await terminateEmployee(LONG.id, { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài",
      contractLiquidationReason: "T".repeat(500) });

    expect(res).toEqual({ message: "Đánh dấu thôi việc thành công" });
    expect(db.expireContracts).toHaveBeenCalledWith(LONG.id);
    // Đặc tả UC 1.33: lưu Ngày, Lý do thôi việc và Lý do thanh lý
    expect(db.updateEmployee, "đặc tả: lưu Lý do thôi việc và Lý do thanh lý").toHaveBeenCalledWith(LONG.id, expect.objectContaining({
      workStatus: "terminated", terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "T".repeat(500) }));
  });

  test("UT_UC1.33_02 Test_TerminateEmployee_ChuaCoHopDong_ThanhCongKhongCanLyDoThanhLy", async () => {
    // Dữ liệu: TC_UC1.33_23
    givenEmployees(DUNG);

    const res = await terminateEmployee(DUNG.id, { terminatedOn: "2026-09-30", reason: "Không nhận việc" });

    expect(res).toEqual({ message: "Đánh dấu thôi việc thành công" });
    expect(db.updateEmployee).toHaveBeenCalledWith(DUNG.id, expect.objectContaining({ workStatus: "terminated", terminatedOn: "2026-09-30" }));
    // Đặc tả UC 1.33: HĐ ở trạng thái khác ("Chưa hợp đồng") giữ nguyên
    expect(db.expireContracts, "đặc tả: HĐ trạng thái khác giữ nguyên").not.toHaveBeenCalled();
  });

  test("UT_UC1.33_03 Test_TerminateEmployee_KhongTimThayHoSo_BaoLoi", async () => {
    // Dữ liệu bổ sung từ hộp trắng (WB_UC1.33_03): giao diện chỉ cho chọn hồ sơ đã có
    givenEmployees(...TAT_CA);

    await expect(terminateEmployee("00000000-0000-4000-8000-000000000000", { terminatedOn: "2026-09-30", reason: "Chuyển công tác theo nguyện vọng" }))
      .rejects.toThrow("Không tìm thấy hồ sơ nhân sự");
    expect(db.updateEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.33_04 Test_TerminateEmployee_DaThoiViec_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.33_01 (kèm dữ liệu chuẩn)
    givenEmployees(HOA);

    await expect(terminateEmployee(HOA.id, { terminatedOn: "2026-09-30", reason: "Chuyển công tác theo nguyện vọng" }))
      .rejects.toThrow("Nhân sự này đã được đánh dấu thôi việc trước đó.");
    expect(db.updateEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.33_05 Test_TerminateEmployee_DangGiuChucVu_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.33_08
    givenEmployees(AN);

    await expect(terminateEmployee(AN.id, { terminatedOn: "2026-09-30", reason: "Nghỉ hưu" }))
      .rejects.toThrow("Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc.");
    expect(db.updateEmployee).not.toHaveBeenCalled();
  });

  test("UT_UC1.33_06 Test_TerminateEmployee_ConHopDongThieuLyDoThanhLy_BaoLoi", async () => {
    // Dữ liệu: TC_UC1.33_09 (Lý do thanh lý để trống)
    givenEmployees(LONG);

    await expect(terminateEmployee(LONG.id, { terminatedOn: "2026-09-30", reason: "Định cư nước ngoài", contractLiquidationReason: "" }))
      .rejects.toThrow("Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn.");
    expect(db.updateEmployee).not.toHaveBeenCalled();
  });
});
```

**e) Giải thích mã kiểm thử**

Mỗi test viết theo 3 bước **Arrange – Act – Assert**, mỗi bước lấy trực tiếp từ một cột của bảng c:

- **Arrange** (chuẩn bị) ← cột *Giá trị stub*: `givenEmployees(LONG | DUNG | HOA | AN)` quy định `db.findEmployee` trả về nhân sự nào của CSDL mẫu – chính thuộc tính của nhân sự đó (`workStatus`, `isManager`, `contractStatus`) quyết định nhánh ở câu 4, 6, 8a; `givenEmployees(...TAT_CA)` với `id` lạ làm `findEmployee` trả `undefined` (câu 2 Đ). `updateEmployee`, `expireContracts` là stub rỗng do `vi.mock`, chỉ dùng để ghi nhận lời gọi.
- **Act** (thực hiện) ← cột *Đầu vào (tham số)*: gọi `await terminateEmployee(id, data)` với ngày, lý do của ca hộp đen (chú thích `// Dữ liệu: TC_UC1.33_xx`); `contractLiquidationReason` rỗng hay có dữ liệu quyết định 8b.
- **Assert** (kiểm tra) ← cột *Đầu ra mong đợi*: thông báo trả về ở câu 12 kiểm tra bằng `toEqual({ message: ... })`; lỗi ở câu 3, 5, 7, 9 kiểm tra bằng `await expect(...).rejects.toThrow("<thông báo>")`; việc ghi CSDL ở câu 10, 11 kiểm tra bằng `toHaveBeenCalledWith(...)`, việc không ghi bằng `expect(db.updateEmployee).not.toHaveBeenCalled()`.

| Test | Arrange (lấy từ giá trị stub) | Act (lấy từ đầu vào) | Assert (lấy từ đầu ra mong đợi) |
| :--- | :--- | :--- | :--- |
| UT_UC1.33_01 | `givenEmployees(LONG)` → câu 2, 4, 6 S; HĐ `valid` → 8a Đ | `terminateEmployee(LONG.id, { …, contractLiquidationReason: "T".repeat(500) })` → 8b S | `toEqual({ message: "Đánh dấu thôi việc thành công" })`; `expireContracts` được gọi với `LONG.id`; `updateEmployee` được gọi với `(LONG.id, expect.objectContaining({ workStatus, terminatedOn, reason, contractLiquidationReason }))` theo đặc tả; thông điệp `"đặc tả: …"` giải thích khi test không đạt |
| UT_UC1.33_02 | `givenEmployees(DUNG)` → HĐ `none` → 8a S (8b không xét) | `terminateEmployee(DUNG.id, { terminatedOn, reason })` (không có lý do thanh lý) | `toEqual({ message: … })`; `updateEmployee` được gọi với `(DUNG.id, expect.objectContaining({ workStatus: "terminated", terminatedOn: "2026-09-30" }))`; `expect(db.expireContracts).not.toHaveBeenCalled()` theo đặc tả (HĐ "Chưa hợp đồng" giữ nguyên) |
| UT_UC1.33_03 | `givenEmployees(...TAT_CA)`; `id` không thuộc CSDL mẫu → `findEmployee` trả `undefined` → câu 2 Đ | `terminateEmployee("00000000-…", …)` | `rejects.toThrow` đúng thông báo câu 3; `updateEmployee` không được gọi |
| UT_UC1.33_04 | `givenEmployees(HOA)` → `terminated` → câu 4 Đ | `terminateEmployee(HOA.id, …)` | `rejects.toThrow` đúng thông báo câu 5; `updateEmployee` không được gọi |
| UT_UC1.33_05 | `givenEmployees(AN)` → `isManager` → câu 6 Đ | `terminateEmployee(AN.id, …)` | `rejects.toThrow` đúng thông báo câu 7; `updateEmployee` không được gọi |
| UT_UC1.33_06 | `givenEmployees(LONG)` → 8a Đ | `terminateEmployee(LONG.id, { …, contractLiquidationReason: "" })` → 8b Đ | `rejects.toThrow` đúng thông báo câu 9; `updateEmployee` không được gọi |

##### Tổng hợp kiểm thử đơn vị của thành viên

**a) Kết quả chạy Vitest**

```text
 ✓ UT_UC1.29_01 Test_SearchEmployees_KhopHoTen_TraVe1HoSo 2ms
 ✓ UT_UC1.29_02 Test_SearchEmployees_TuKhoaRong_BaoLoi 2ms
 ✓ UT_UC1.29_03 Test_SearchEmployees_DonViKhongCoHoSo_TraVeRong 0ms
 ✓ UT_UC1.29_04 Test_SearchEmployees_KhongKhopTenVaMa_TraVeRong 0ms
 ✓ UT_UC1.29_05 Test_SearchEmployees_KhopMaCanBo_TraVe1HoSo 0ms
 × UT_UC1.29_06 Test_SearchEmployees_TuKhoaChuThuong_VanTimThay 10ms
   → đặc tả X1: không phân biệt hoa thường:
     expected { total: +0, items: [] } to deeply equal { total: 2, items: [ { …(7) }, …(1) ] }
 ✓ UT_UC1.29_tcl0 Test_SearchEmployees_VongLap_0_HoSo 1ms
 ✓ UT_UC1.29_tcl1 Test_SearchEmployees_VongLap_1_HoSo 0ms
 ✓ UT_UC1.29_tcl2 Test_SearchEmployees_VongLap_2_HoSo 0ms
 ✓ UT_UC1.29_tclk Test_SearchEmployees_VongLap_3_HoSo 1ms
 ✓ UT_UC1.29_tcl(n-1) Test_SearchEmployees_VongLap_4_HoSo 0ms
 ✓ UT_UC1.29_tcln Test_SearchEmployees_VongLap_5_HoSo 0ms
 ✓ UT_UC1.29_tcl(n+1) Test_SearchEmployees_VongLap_6_HoSo 0ms
 ✓ UT_UC1.31_01 Test_CreateEmployee_DuLieuHopLeCoDonVi_TaoThanhCong 1ms
 ✓ UT_UC1.31_02 Test_CreateEmployee_ThieuCCCD_BaoLoi 1ms
 ✓ UT_UC1.31_03 Test_CreateEmployee_CCCD11ChuSo_BaoLoi 1ms
 ✓ UT_UC1.31_04 Test_CreateEmployee_CCCDDaTonTai_BaoLoi 0ms
 ✓ UT_UC1.31_05 Test_CreateEmployee_KhongChonDonVi_TaoThanhCong 0ms
 ✓ UT_UC1.31_06 Test_CreateEmployee_DonViKhongTonTai_BaoLoi 0ms
 × UT_UC1.31_07 Test_CreateEmployee_CCCDCoChuCai_BaoLoi 2ms
   → promise resolved "{ id: 'e-new', …(9) }" instead of rejecting
 × UT_UC1.33_01 Test_TerminateEmployee_ConHopDongCoLyDoThanhLy_ThanhCong 1ms
   → đặc tả: lưu Lý do thôi việc và Lý do thanh lý:
     expected "updateEmployee" to be called with arguments: [ 'e-107', ObjectContaining{…} ]
 × UT_UC1.33_02 Test_TerminateEmployee_ChuaCoHopDong_ThanhCongKhongCanLyDoThanhLy 1ms
   → đặc tả: HĐ trạng thái khác giữ nguyên:
     expected "expireContracts" to not be called at all, but actually been called 1 times
 ✓ UT_UC1.33_03 Test_TerminateEmployee_KhongTimThayHoSo_BaoLoi 0ms
 ✓ UT_UC1.33_04 Test_TerminateEmployee_DaThoiViec_BaoLoi 0ms
 ✓ UT_UC1.33_05 Test_TerminateEmployee_DangGiuChucVu_BaoLoi 0ms
 ✓ UT_UC1.33_06 Test_TerminateEmployee_ConHopDongThieuLyDoThanhLy_BaoLoi 0ms
 Test Files  1 failed (1)
      Tests  4 failed | 22 passed (26)
   Duration  505ms
```

**b) Độ bao phủ trên mã rút gọn**

```text
------------------------|---------|----------|---------|---------
File                    | % Stmts | % Branch | % Funcs | % Lines
------------------------|---------|----------|---------|---------
employees.service.ts    |     100 |      100 |     100 |     100
------------------------|---------|----------|---------|---------
```

Công cụ xác nhận bộ test đạt **100% câu lệnh (C1)** và **100% nhánh (C2)**, khớp với kết quả tính tay ở phần hộp trắng. C3 = 100% được bảo đảm vì các ca phủ điều kiện con ở phần hộp trắng (UT_UC1.29_01/05 cho 6a/6b, UT_UC1.31_02/03 cho 1a/1b, UT_UC1.33_01/02 cho 8a) đều đã được cài thành test.

**c) Sai khác giữa mã rút gọn và đặc tả**

Các mã lỗi dưới đây ghi nhận hành vi của hàm rút gọn khi chạy với stub; chưa xác nhận lỗi trên HRMS.

| Mã lỗi (ca phát hiện) | Mô tả và nguyên nhân | Đề xuất sửa |
| :--- | :--- | :--- |
| BUG_UC1.29_01<br>(UT_UC1.29_06, dữ liệu TC_UC1.29_06) | Tìm `"nguyễn"` (chữ thường) **không ra** hồ sơ nào, trong khi "Nguyễn Văn An" và "Nguyễn Thị Hoa" phải được tìm thấy. Đặc tả X1 của UC 1.29 yêu cầu so khớp Họ tên không phân biệt hoa thường. *Nguyên nhân:* Câu 6 dùng `includes` phân biệt hoa thường. | Câu 6 chuyển cả họ tên và từ khóa về chữ thường (`toLowerCase()`) trước khi so khớp |
| BUG_UC1.31_01<br>(UT_UC1.31_07, dữ liệu TC_UC1.31_08) | Tạo được hồ sơ với CCCD **có chữ cái** (`00108501239A`). Đặc tả X4 của UC 1.31 yêu cầu CCCD chỉ gồm đúng 12 chữ số. *Nguyên nhân:* Câu 1 chỉ kiểm tra độ dài `nationalId.length !== 12`. | Câu 1 kiểm tra bằng biểu thức `/^\d{12}$/` thay cho kiểm tra độ dài |
| BUG_UC1.33_01<br>(UT_UC1.33_01, dữ liệu TC_UC1.33_12) | Thôi việc thành công nhưng **không lưu Lý do thôi việc và Lý do thanh lý hợp đồng**. Đặc tả UC 1.33 (bảng đầu vào → đầu ra) yêu cầu lưu Ngày, Lý do thôi việc và Lý do thanh lý. *Nguyên nhân:* Câu 10 chỉ ghi `{ workStatus, terminatedOn }`. | Câu 10 ghi thêm `reason`, `contractLiquidationReason` |
| BUG_UC1.33_02<br>(UT_UC1.33_02, dữ liệu TC_UC1.33_23) | Nhân sự "Chưa hợp đồng" (cũng như HĐ "Hết hiệu lực") vẫn bị gọi kết thúc hợp đồng. Đặc tả RB / bảng đầu ra: chỉ HĐ "Còn hiệu lực" hoặc "Chờ gia hạn" chuyển "Hết hiệu lực", trạng thái khác giữ nguyên. *Nguyên nhân:* Câu 11 `expireContracts(id)` chạy với mọi nhân sự, không xét `contractStatus`. | Chỉ gọi `expireContracts` khi `contractStatus` là `valid` hoặc `renewal` |

*Đề xuất sửa mã* (chưa áp dụng vào mã rút gọn; nhóm không sửa mã nguồn đơn vị được kiểm thử, các test trên giữ trạng thái "Không đạt" để làm bằng chứng lỗi). Sau khi sửa như dưới đây, cả 4 test đang không đạt được kỳ vọng sẽ đạt; cần chạy lại bộ kiểm thử đơn vị của phân hệ để xác nhận:

```ts
// searchEmployees – câu 6 (BUG_UC1.29_01)
if (emp.fullName.toLowerCase().includes(keyword.toLowerCase()) || emp.staffCode === keyword) // 6

// createEmployee – câu 1 (BUG_UC1.31_01)
if (!/^\d{12}$/.test(data.nationalId ?? ""))                       // 1
  throw new Error("Số CCCD/CMND không hợp lệ");                    // 2

// terminateEmployee – câu 10, 11 (BUG_UC1.33_01, BUG_UC1.33_02)
await db.updateEmployee(id, { workStatus: "terminated", terminatedOn: data.terminatedOn,
  reason: data.reason, contractLiquidationReason: data.contractLiquidationReason });       // 10
if (emp.contractStatus === "valid" || emp.contractStatus === "renewal")
  await db.expireContracts(id);                                                          // 11
```

**Tổng hợp kiểm thử đơn vị – Ngô Quang Tùng (2351170631)**

| Use Case | Đơn vị (hàm) | Số test | Đạt | Không đạt | Bao phủ câu lệnh / nhánh |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1.29 Tìm kiếm hồ sơ nhân sự | `searchEmployees()` | 6 + 7 vòng lặp = 13 | 12 | 1 | 100% / 100% |
| 1.31 Thêm mới hồ sơ nhân sự | `createEmployee()` | 7 | 6 | 1 | 100% / 100% |
| 1.33 Đánh dấu thôi việc nhân sự | `terminateEmployee()` | 6 | 4 | 2 | 100% / 100% |
| **Tổng** | | **26** | **22** | **4** | |

#### 12.5. Kiểm thử tự động

**Kiểm thử bằng Playwright:** 23 ca kiểm thử hộp đen, mỗi ca một `test(...)` mang đúng mã ca. Kết quả chạy thực tế: **19 đạt / 4 không đạt**.

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.33_01 | Nhân sự đã thôi việc | Nhân sự: `CB2025105` Nguyễn Thị Hoa ("Đã thôi việc") | Báo "Nhân sự này đã được đánh dấu thôi việc trước đó."; không mở hộp thoại; dữ liệu không đổi. | `TC_UC1.33_01` (mục b) |
| TC_UC1.33_02 | Hủy trong hộp thoại | Dữ liệu chuẩn | Quay lại danh sách nhân sự; CB2025108 vẫn "Đang công tác" tại Bộ môn Tin học, tài khoản "Hoạt động". | `TC_UC1.33_02` (mục b) |
| TC_UC1.33_03 | Ngày thôi việc để trống | Ngày thôi việc: *(trống)* | Báo "Ngày thôi việc không được để trống"; không cho xác nhận; trạng thái, đơn vị, tài khoản không đổi. | `TC_UC1.33_03` (mục b) |
| TC_UC1.33_04 | Ngày thôi việc không có thật | Ngày thôi việc: `31/09/2026` | Báo "Ngày thôi việc không hợp lệ"; không thay đổi dữ liệu. | `TC_UC1.33_04` (mục b) |
| TC_UC1.33_05 | Lý do thôi việc để trống (min-) | Lý do thôi việc: *(trống)* | Báo "Lý do thôi việc không được để trống"; không thay đổi dữ liệu. | `TC_UC1.33_05` (mục b) |
| TC_UC1.33_06 | Lý do thôi việc chỉ gồm khoảng trắng | Lý do thôi việc: `"   "` (3 dấu cách) | Báo "Lý do thôi việc không được để trống"; không thay đổi dữ liệu. | `TC_UC1.33_06` (mục b) |
| TC_UC1.33_07 | Lý do thôi việc 1001 ký tự (max+) | Lý do thôi việc: `L×1001` | Báo "Lý do thôi việc không được quá 1000 ký tự"; không thay đổi dữ liệu. | `TC_UC1.33_07` (mục b) |
| TC_UC1.33_08 | Nhân sự đang giữ chức vụ Trưởng khoa | Nhân sự: `CB2025101` Nguyễn Văn An; Lý do: `Nghỉ hưu` | Báo "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."; vẫn "Đang công tác", HĐ vẫn "Còn hiệu lực", tài khoản "Hoạt động". | `TC_UC1.33_08` (mục b) |
| TC_UC1.33_09 | HĐ còn hiệu lực, Lý do thanh lý để trống (min-) | Nhân sự: `CB2025107` Lê Hoàng Long; Lý do thôi việc: `Định cư nước ngoài`; Lý do thanh lý: *(trống)* | Khi mở hộp thoại hiện cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." và trường Lý do thanh lý; khi xác nhận hiện lại cảnh báo, đánh dấu trường; HĐ vẫn "Còn hiệu lực", vẫn "Đang công tác". | `TC_UC1.33_09` (mục b) |
| TC_UC1.33_10 | HĐ còn hiệu lực, Lý do thanh lý chỉ gồm khoảng trắng | Như TC_UC1.33_09, Lý do thanh lý: `"   "` (3 dấu cách) | Như TC_UC1.33_09: hiện lại cảnh báo thanh lý, đánh dấu trường; không thay đổi dữ liệu. | `TC_UC1.33_10` (mục b) |
| TC_UC1.33_11 | HĐ còn hiệu lực, Lý do thanh lý 1001 ký tự (max+) | Như TC_UC1.33_09, Lý do thanh lý: `T×1001` | Báo "Lý do thanh lý hợp đồng không được quá 1000 ký tự"; không thay đổi dữ liệu. | `TC_UC1.33_11` (mục b) |
| TC_UC1.33_12 | HĐ còn hiệu lực – thanh lý thành công, giá trị danh nghĩa | Như TC_UC1.33_09, Lý do thanh lý: `T×500` | Có cảnh báo thanh lý khi mở hộp thoại; báo "Đánh dấu thôi việc thành công"; "Đã thôi việc", lưu Ngày `30/09/2026` và Lý do; HĐ "Hết hiệu lực", lưu Lý do thanh lý đủ 500 ký tự; gỡ khỏi Bộ môn Tin học; tài khoản "Bị khóa". | `TC_UC1.33_12` (mục b) |
| TC_UC1.33_13 | Lý do thanh lý 1 ký tự (min) | Như TC_UC1.33_09, Lý do thanh lý: `T` | Như TC_UC1.33_12 (Lý do thanh lý `T`). | `TC_UC1.33_13` (mục b) |
| TC_UC1.33_14 | Lý do thanh lý 2 ký tự (min+) | Như TC_UC1.33_09, Lý do thanh lý: `TT` | Như TC_UC1.33_12. | `TC_UC1.33_14` (mục b) |
| TC_UC1.33_15 | Lý do thanh lý 999 ký tự (max-) | Như TC_UC1.33_09, Lý do thanh lý: `T×999` | Như TC_UC1.33_12. | `TC_UC1.33_15` (mục b) |
| TC_UC1.33_16 | Lý do thanh lý 1000 ký tự (max) | Như TC_UC1.33_09, Lý do thanh lý: `T×1000` | Như TC_UC1.33_12 (lưu đủ 1000 ký tự). | `TC_UC1.33_16` (mục b) |
| TC_UC1.33_17 | HĐ "Chờ gia hạn" | Nhân sự: `CB2025102` Trần Minh Đức; Lý do: `Không có nhu cầu ký tiếp` | Không hiện cảnh báo thanh lý, không có trường Lý do thanh lý; báo thành công; HĐ "Hết hiệu lực"; "Đã thôi việc", gỡ khỏi Khoa CNTT, tài khoản "Bị khóa". | `TC_UC1.33_17` (mục b) |
| TC_UC1.33_18 | HĐ đã hết hiệu lực – giá trị danh nghĩa | Nhân sự: `CB2025108` Vũ Thị Mai; Lý do: `L×500` | Không hiện cảnh báo thanh lý; báo thành công; "Đã thôi việc", lưu Lý do đủ 500 ký tự; gỡ khỏi Bộ môn Tin học; HĐ vẫn "Hết hiệu lực"; tài khoản "Bị khóa". | `TC_UC1.33_18` (mục b) |
| TC_UC1.33_19 | Lý do thôi việc 1 ký tự (min) | Lý do: `N` | Như TC_UC1.33_18 (Lý do `N`). | `TC_UC1.33_19` (mục b) |
| TC_UC1.33_20 | Lý do thôi việc 2 ký tự (min+) | Lý do: `NV` | Như TC_UC1.33_18. | `TC_UC1.33_20` (mục b) |
| TC_UC1.33_21 | Lý do thôi việc 999 ký tự (max-) | Lý do: `L×999` | Như TC_UC1.33_18. | `TC_UC1.33_21` (mục b) |
| TC_UC1.33_22 | Lý do thôi việc 1000 ký tự (max) | Lý do: `L×1000` | Như TC_UC1.33_18 (lưu đủ 1000 ký tự). | `TC_UC1.33_22` (mục b) |
| TC_UC1.33_23 | Nhân sự đang chờ xét, chưa có hợp đồng | Nhân sự: `CB2025104` Phạm Thị Dung; Lý do: `Không nhận việc` | Không hiện cảnh báo thanh lý; báo thành công; "Đã thôi việc", gỡ khỏi Khoa Kinh tế; trạng thái hợp đồng vẫn "Chưa hợp đồng"; tài khoản "Bị khóa". | `TC_UC1.33_23` (mục b) |

**b) Mã kịch bản kiểm thử**

Đoạn mã dưới đây dùng các hàm hỗ trợ để đăng nhập, chuẩn bị dữ liệu, nhập ngày và kiểm tra phản hồi.

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.33: ĐÁNH DẤU THÔI VIỆC NHÂN SỰ (Ngô Quang Tùng)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.33_01 … TC_UC1.33_23.
import type { Page } from "@playwright/test";
import { resetSampleStaff, staff } from "./support/employees";
import { expect, expectFeedbackMessage, expectMessage, invalidField, isoDate, loginTccb, pressButton, test, typeDate } from "./support/fixtures";
import { employeeId } from "./support/test-data";

const L = (n: number) => "L".repeat(n);
const T = (n: number) => "T".repeat(n);
/** Dữ liệu chuẩn. */
const STD = { staff: "CB2025108", date: "30/09/2026", reason: "Chuyển công tác theo nguyện vọng", liquidation: undefined as string | undefined };
const WARNING = "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn.";

const MSG = {
  already: "Nhân sự này đã được đánh dấu thôi việc trước đó.",
  dateEmpty: "Ngày thôi việc không được để trống",
  dateInvalid: "Ngày thôi việc không hợp lệ",
  reasonEmpty: "Lý do thôi việc không được để trống",
  reasonLong: "Lý do thôi việc không được quá 1000 ký tự",
  manager: "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc.",
  liquidationLong: "Lý do thanh lý hợp đồng không được quá 1000 ký tự",
  success: "Đánh dấu thôi việc thành công",
};

const dialog = (page: Page) => page.getByRole("dialog", { name: "Đánh dấu thôi việc" });
const liquidationField = (page: Page) => dialog(page).locator('textarea[name="contractLiquidationReason"]');

/** Bước 1: chọn "Đánh dấu thôi việc" ở nhân sự (nút trên trang hồ sơ nhân sự). */
async function openDialog(page: Page, code: string) {
  await page.goto(`/employees/${await employeeId(code)}`);
  await page.getByRole("button", { name: "Đánh dấu thôi việc" }).click();
  await expect(dialog(page)).toBeVisible();
}

/** Bước 2–3: nhập Ngày thôi việc, Lý do (và Lý do thanh lý nếu có), nhấn "Xác nhận". */
async function fillAndConfirm(page: Page, d: typeof STD) {
  await typeDate(dialog(page).locator('input[name="terminatedOn"]'), d.date);
  await dialog(page).locator('textarea[name="reason"]').fill(d.reason);
  if (d.liquidation !== undefined) await liquidationField(page).fill(d.liquidation);
  await pressButton(dialog(page).getByRole("button", { name: "Xác nhận" }));
}

async function expectUnchanged(code: string, before: Awaited<ReturnType<typeof staff>>) {
  expect(await staff(code), "trạng thái, đơn vị, hợp đồng, tài khoản không đổi").toEqual(before);
}

test.describe("UC 1.33 – Đánh dấu thôi việc nhân sự", () => {
  test.beforeEach(async ({ page }) => {
    await resetSampleStaff(); // CSDL mẫu, khôi phục trước mỗi ca
    await loginTccb(page);
  });

  test("TC_UC1.33_01 – Nhân sự đã thôi việc", async ({ page }) => {
    const before = await staff("CB2025105");
    await page.goto(`/employees/${await employeeId("CB2025105")}`);
    const btn = page.getByRole("button", { name: /Đánh dấu thôi việc|Đã thôi việc/ });
    await expect(btn).toBeVisible();
    if (await btn.isEnabled()) await btn.click();
    else {
      const title = await btn.getAttribute("title");
      test.info().annotations.push({
        type: "Ghi chú",
        description: `Nút "${(await btn.innerText()).trim()}" bị vô hiệu hóa; câu "${title}" chỉ nằm trong thuộc tính title của nút bị vô hiệu hóa (không nhận rê chuột nên không hiện ra)`,
      });
    }
    await expectMessage(page, MSG.already);
    await expect(dialog(page), "không mở hộp thoại").toBeHidden();
    await expectUnchanged("CB2025105", before);
  });

  test("TC_UC1.33_02 – Hủy trong hộp thoại", async ({ page }) => {
    const before = await staff(STD.staff);
    await openDialog(page, STD.staff);
    await typeDate(dialog(page).locator('input[name="terminatedOn"]'), STD.date);
    await dialog(page).locator('textarea[name="reason"]').fill(STD.reason);
    await dialog(page).getByRole("button", { name: "Hủy" }).click();
    await expect(page, "quay lại danh sách nhân sự").toHaveURL(/\/employees\/?(\?.*)?$/);
    await expectUnchanged(STD.staff, before);
    expect([before.work_status, before.unit, before.account]).toEqual(["working", "BMTH", "active"]);
  });

  const invalid: Array<[string, string, Partial<typeof STD>, string]> = [
    ["TC_UC1.33_03", "Ngày thôi việc để trống", { date: "" }, MSG.dateEmpty],
    ["TC_UC1.33_04", "Ngày thôi việc không có thật", { date: "31/09/2026" }, MSG.dateInvalid],
    ["TC_UC1.33_05", "Lý do thôi việc để trống (min-)", { reason: "" }, MSG.reasonEmpty],
    ["TC_UC1.33_06", "Lý do thôi việc chỉ gồm khoảng trắng", { reason: "   " }, MSG.reasonEmpty],
    ["TC_UC1.33_07", "Lý do thôi việc 1001 ký tự (max+)", { reason: L(1001) }, MSG.reasonLong],
    ["TC_UC1.33_08", "Nhân sự đang giữ chức vụ Trưởng khoa", { staff: "CB2025101", reason: "Nghỉ hưu" }, MSG.manager],
  ];
  for (const [id, title, change, message] of invalid) {
    test(`${id} – ${title}`, async ({ page }) => {
      const d = { ...STD, ...change };
      if (d.staff === "CB2025101") d.liquidation = "Nghỉ hưu"; // nhân sự có HĐ còn hiệu lực
      const before = await staff(d.staff);
      await openDialog(page, d.staff);
      await fillAndConfirm(page, d);
      await expectMessage(page, message);
      await expectUnchanged(d.staff, before);
    });
  }

  // ------------------------------------------------------------------ HĐ còn hiệu lực (CB2025107)
  const LONG = { staff: "CB2025107", date: STD.date, reason: "Định cư nước ngoài" };
  for (const [id, title, liquidation] of [
    ["TC_UC1.33_09", "HĐ còn hiệu lực, Lý do thanh lý để trống (min-)", ""],
    ["TC_UC1.33_10", "HĐ còn hiệu lực, Lý do thanh lý chỉ gồm khoảng trắng", "   "],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      const before = await staff(LONG.staff);
      await openDialog(page, LONG.staff);
      await expect(dialog(page).getByText(WARNING), "khi mở hộp thoại hiện cảnh báo thanh lý").toBeVisible();
      await expect(liquidationField(page), "có trường Lý do thanh lý").toBeVisible();
      await fillAndConfirm(page, { ...LONG, liquidation });
      await expectFeedbackMessage(page, WARNING); // khi xác nhận hiện lại cảnh báo (toast/lỗi dưới trường, không tính chữ tĩnh trong hộp thoại)
      await expect(invalidField(page, 'textarea[name="contractLiquidationReason"]'), "đánh dấu trường").toHaveCount(1);
      await expectUnchanged(LONG.staff, before);
    });
  }

  test("TC_UC1.33_11 – HĐ còn hiệu lực, Lý do thanh lý 1001 ký tự (max+)", async ({ page }) => {
    const before = await staff(LONG.staff);
    await openDialog(page, LONG.staff);
    await fillAndConfirm(page, { ...LONG, liquidation: T(1001) });
    await expectMessage(page, MSG.liquidationLong);
    await expectUnchanged(LONG.staff, before);
  });

  for (const [id, title, n] of [
    ["TC_UC1.33_12", "HĐ còn hiệu lực – thanh lý thành công, giá trị danh nghĩa", 500],
    ["TC_UC1.33_13", "Lý do thanh lý 1 ký tự (min)", 1],
    ["TC_UC1.33_14", "Lý do thanh lý 2 ký tự (min+)", 2],
    ["TC_UC1.33_15", "Lý do thanh lý 999 ký tự (max-)", 999],
    ["TC_UC1.33_16", "Lý do thanh lý 1000 ký tự (max)", 1000],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openDialog(page, LONG.staff);
      await expect(dialog(page).getByText(WARNING), "có cảnh báo thanh lý khi mở hộp thoại").toBeVisible();
      await fillAndConfirm(page, { ...LONG, liquidation: T(n) });
      await expectMessage(page, MSG.success);
      const s = await staff(LONG.staff);
      expect([s.work_status, s.terminated_on, s.termination_reason], '"Đã thôi việc", lưu Ngày và Lý do').toEqual([
        "terminated", isoDate(LONG.date), LONG.reason,
      ]);
      expect(s.contracts, 'HĐ "Hết hiệu lực"').toBe("expired");
      expect(s.contract_reasons, `lưu Lý do thanh lý đủ ${n} ký tự`).toBe(T(n));
      expect(s.unit, "gỡ khỏi Bộ môn Tin học").toBeNull();
      expect(s.account, 'tài khoản "Bị khóa"').toBe("locked");
    });
  }

  test("TC_UC1.33_17 – HĐ \"Chờ gia hạn\"", async ({ page }) => {
    const d = { ...STD, staff: "CB2025102", reason: "Không có nhu cầu ký tiếp" };
    await openDialog(page, d.staff);
    await expect(dialog(page).getByText(WARNING), "không hiện cảnh báo thanh lý").toBeHidden();
    await expect(liquidationField(page), "không có trường Lý do thanh lý").toHaveCount(0);
    await fillAndConfirm(page, d);
    await expectMessage(page, MSG.success);
    const s = await staff(d.staff);
    expect(s.contracts, 'HĐ "Hết hiệu lực"').toBe("expired");
    expect(s.work_status).toBe("terminated");
    expect(s.unit, "gỡ khỏi Khoa CNTT").toBeNull();
    expect(s.account, 'tài khoản "Bị khóa"').toBe("locked");
  });

  for (const [id, title, reason] of [
    ["TC_UC1.33_18", "HĐ đã hết hiệu lực – giá trị danh nghĩa", L(500)],
    ["TC_UC1.33_19", "Lý do thôi việc 1 ký tự (min)", "N"],
    ["TC_UC1.33_20", "Lý do thôi việc 2 ký tự (min+)", "NV"],
    ["TC_UC1.33_21", "Lý do thôi việc 999 ký tự (max-)", L(999)],
    ["TC_UC1.33_22", "Lý do thôi việc 1000 ký tự (max)", L(1000)],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openDialog(page, STD.staff);
      await expect(dialog(page).getByText(WARNING), "không hiện cảnh báo thanh lý").toBeHidden();
      await fillAndConfirm(page, { ...STD, reason });
      await expectMessage(page, MSG.success);
      const s = await staff(STD.staff);
      expect([s.work_status, s.terminated_on], '"Đã thôi việc"').toEqual(["terminated", isoDate(STD.date)]);
      expect(s.termination_reason, `lưu Lý do đủ ${reason.length} ký tự`).toBe(reason);
      expect(s.unit, "gỡ khỏi Bộ môn Tin học").toBeNull();
      expect(s.contracts, 'HĐ vẫn "Hết hiệu lực"').toBe("expired");
      expect(s.account, 'tài khoản "Bị khóa"').toBe("locked");
    });
  }

  test("TC_UC1.33_23 – Nhân sự đang chờ xét, chưa có hợp đồng", async ({ page }) => {
    const d = { ...STD, staff: "CB2025104", reason: "Không nhận việc" };
    await openDialog(page, d.staff);
    await expect(dialog(page).getByText(WARNING), "không hiện cảnh báo thanh lý").toBeHidden();
    await fillAndConfirm(page, d);
    await expectMessage(page, MSG.success);
    const s = await staff(d.staff);
    expect(s.work_status, '"Đã thôi việc"').toBe("terminated");
    expect(s.unit, "gỡ khỏi Khoa Kinh tế").toBeNull();
    expect(s.contract_status, 'trạng thái hợp đồng vẫn "Chưa hợp đồng"').toBe("none");
    expect(s.account, 'tài khoản "Bị khóa"').toBe("locked");
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.33_01 | Không đạt | 12.9 | Không thấy thông báo "Nhân sự này đã được đánh dấu thôi việc trước đó.". Hệ thống hiển thị: (không có thông báo nào) *Ghi chú:* Nút "Đã thôi việc" bị vô hiệu hóa; câu "Nhân sự này đã được đánh dấu thôi việc trước đó." chỉ nằm trong thuộc tính title của nút bị vô hiệu hóa (không nhận rê chuột nên không hiện ra) |
| TC_UC1.33_02 | Đạt | 7.4 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.33_03 | Đạt | 7.2 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.33_04 | Không đạt | 14.1 | Không thấy thông báo "Ngày thôi việc không hợp lệ". Hệ thống hiển thị: "Ngày thôi việc không được để trống"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.33_05 | Đạt | 7.8 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.33_06 | Đạt | 6.9 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.33_07 | Đạt | 6.8 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_08 | Đạt | 6.5 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.33_09 | Không đạt | 14.0 | Không thấy thông báo phản hồi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." (toast hoặc lỗi dưới trường); hệ thống hiển thị: Lý do thanh lý hợp đồng trước hạn không được để trống (Expected: true; Received: false) |
| TC_UC1.33_10 | Không đạt | 15.2 | Không thấy thông báo phản hồi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." (toast hoặc lỗi dưới trường); hệ thống hiển thị: Lý do thanh lý hợp đồng trước hạn không được để trống (Expected: true; Received: false) |
| TC_UC1.33_11 | Đạt | 8.8 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_12 | Đạt | 10.8 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_13 | Đạt | 7.0 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.33_14 | Đạt | 6.9 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.33_15 | Đạt | 7.4 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_16 | Đạt | 6.8 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_17 | Đạt | 6.6 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.33_18 | Đạt | 6.7 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_19 | Đạt | 6.9 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.33_20 | Đạt | 6.9 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.33_21 | Đạt | 6.3 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_22 | Đạt | 6.8 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_23 | Đạt | 6.7 | Hệ thống cho kết quả đúng như mong đợi. |

*Trích kết quả Playwright của UC này (✓ = đạt, ✘ = không đạt; thông tin tệp và số dòng đã được lược bỏ):*

```text
  ✘  222 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_01 – Nhân sự đã thôi việc (12.9s)
  ✓  223 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_02 – Hủy trong hộp thoại (7.4s)
  ✓  224 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_03 – Ngày thôi việc để trống (7.2s)
  ✘  225 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_04 – Ngày thôi việc không có thật (14.1s)
  ✓  226 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_05 – Lý do thôi việc để trống (min-) (7.8s)
  ✓  227 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_06 – Lý do thôi việc chỉ gồm khoảng trắng (6.9s)
  ✓  228 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_07 – Lý do thôi việc 1001 ký tự (max+) (6.8s)
  ✓  229 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_08 – Nhân sự đang giữ chức vụ Trưởng khoa (6.5s)
  ✘  230 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_09 – HĐ còn hiệu lực, Lý do thanh lý để trống (min-) (14.0s)
  ✘  231 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_10 – HĐ còn hiệu lực, Lý do thanh lý chỉ gồm khoảng trắng (15.2s)
  ✓  232 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_11 – HĐ còn hiệu lực, Lý do thanh lý 1001 ký tự (max+) (8.8s)
  ✓  233 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_12 – HĐ còn hiệu lực – thanh lý thành công, giá trị danh nghĩa (10.8s)
  ✓  234 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_13 – Lý do thanh lý 1 ký tự (min) (7.0s)
  ✓  235 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_14 – Lý do thanh lý 2 ký tự (min+) (6.9s)
  ✓  236 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_15 – Lý do thanh lý 999 ký tự (max-) (7.4s)
  ✓  237 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_16 – Lý do thanh lý 1000 ký tự (max) (6.8s)
  ✓  238 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_17 – HĐ "Chờ gia hạn" (6.6s)
  ✓  239 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_18 – HĐ đã hết hiệu lực – giá trị danh nghĩa (6.7s)
  ✓  240 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_19 – Lý do thôi việc 1 ký tự (min) (6.9s)
  ✓  241 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_20 – Lý do thôi việc 2 ký tự (min+) (6.9s)
  ✓  242 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_21 – Lý do thôi việc 999 ký tự (max-) (6.3s)
  ✓  243 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_22 – Lý do thôi việc 1000 ký tự (max) (6.8s)
  ✓  244 UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_23 – Nhân sự đang chờ xét, chưa có hợp đồng (6.7s)
```

**Nhận xét – lỗi phát hiện**

- **TC_UC1.33_01:** nút chuyển thành "Đã thôi việc" và bị vô hiệu hóa (không mở được hộp thoại – đúng), nhưng câu "Nhân sự này đã được đánh dấu thôi việc trước đó." chỉ nằm trong thuộc tính `title` của nút bị vô hiệu hóa nên không hiện ra cho người dùng.
- **TC_UC1.33_08:** bảng ca không ghi Lý do thanh lý, nhưng CB2025101 đang có HĐ còn hiệu lực nên hộp thoại bắt buộc trường này; kịch bản điền một Lý do thanh lý hợp lệ để kiểm tra đúng biến của ca (chức vụ quản lý).
- **TC_UC1.33_04:** ngày không có thật bị trình duyệt chặn (thông báo tiếng Anh).
- **TC_UC1.33_09, 10:** khi mở hộp thoại có hiện cảnh báo thanh lý và trường Lý do thanh lý; khi nhấn "Xác nhận" với Lý do thanh lý trống / chỉ khoảng trắng, hệ thống đánh dấu trường và báo "Lý do thanh lý hợp đồng trước hạn không được để trống" nhưng **không hiện lại** câu cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực…" như đặc tả; dữ liệu không đổi.
- Các ca còn lại đạt: kiểm tra Lý do (trống, khoảng trắng, quá 1000 ký tự), chức vụ quản lý, Lý do thanh lý quá 1000 ký tự, lưu đủ 1000 ký tự, gỡ khỏi đơn vị, HĐ "Hết hiệu lực", khóa tài khoản.

# III. TỔNG HỢP KẾT QUẢ KIỂM THỬ TỰ ĐỘNG

<!-- TONG_HOP -->
Lần chạy toàn bộ từ 09:36 27/11/2026 đến 10:34 27/11/2026 mất 57 phút (Chromium, 1 worker). Kết quả tổng hợp của 12 UC: **293 ca**, **169 đạt**, **124 không đạt**.

| UC | Chức năng | Thành viên | Số ca | Đạt | Không đạt |
| :--- | :--- | :--- | ---: | ---: | ---: |
| 1.3 | Đổi mật khẩu | Nguyễn Hồng Phúc | 16 | 15 | 1 |
| 1.5 | Thêm mới tài khoản người dùng | Nguyễn Hồng Phúc | 15 | 10 | 5 |
| 1.7 | Thay đổi trạng thái cho tài khoản người dùng | Nguyễn Hồng Phúc | 6 | 3 | 3 |
| 1.8 | Tạo mới đơn vị tổ chức nhân sự | Nguyễn Hải Ninh | 28 | 10 | 18 |
| 1.10 | Giải thể đơn vị tổ chức nhân sự | Nguyễn Hải Ninh | 36 | 26 | 10 |
| 1.12 | Sáp nhập đơn vị tổ chức nhân sự | Nguyễn Hải Ninh | 35 | 25 | 10 |
| 1.29 | Tìm kiếm hồ sơ nhân sự | Ngô Quang Tùng | 7 | 6 | 1 |
| 1.31 | Thêm mới Hồ sơ nhân sự | Ngô Quang Tùng | 37 | 12 | 25 |
| 1.33 | Đánh dấu thôi việc nhân sự | Ngô Quang Tùng | 23 | 19 | 4 |
| 1.25 | Thêm mới hợp đồng lao động | Ngô Đức Nam Khánh | 38 | 11 | 27 |
| 1.27 | Chỉnh sửa hợp đồng lao động chưa có hiệu lực | Ngô Đức Nam Khánh | 36 | 25 | 11 |
| 1.28 | Chấm dứt hợp đồng lao động trước hạn | Ngô Đức Nam Khánh | 16 | 7 | 9 |
| **Tổng** | | | **293** | **169** | **124** |
<!-- /TONG_HOP -->

**Lần chạy bổ sung ngày 30/11/2026:** chạy riêng hai ca RB5 trên Chromium, HRMS và PostgreSQL kiểm thử cục bộ (Windows, 1 worker, khoảng 30 giây): **1 đạt, 1 không đạt**. Cả hai thao tác đều lưu được hợp đồng với ngày hiệu lực sau ngày chấm dứt và trước ngày hết hạn ban đầu của hợp đồng trước. `TC_UC1.27_37` đạt; `TC_UC1.25_39` không đạt do câu thông báo khác đặc tả, dù kiểm tra dữ liệu đều đạt.

**Tổng hợp qua hai đợt:** **295 mã ca có kết quả, 170 đạt và 125 không đạt**. Đây là số liệu gộp từ bảng lịch sử 27/11 và lần chạy bổ sung 30/11, không phải một lần chạy toàn bộ 295 ca.

Bảng tổng hợp dùng kết quả chạy lại của `TC_UC1.27_21` (Đạt). Ca này bị ngắt kết nối khi tải tệp trong lần chạy toàn bộ (`ECONNRESET`), nên lần chạy đó không được dùng để kết luận lỗi chức năng.

**Các nhóm lỗi chính phát hiện được**

- **Thông báo khác nguyên văn đặc tả** – nhóm lớn nhất. Nhiều ca thành công lưu dữ liệu đúng hoàn toàn nhưng câu thông báo khác ("Thêm đơn vị thành công" / "Thêm mới đơn vị thành công"; "Thêm hợp đồng thành công (…)" / "Thêm mới hợp đồng thành công"; "Đã chấm dứt hợp đồng trước hạn"; "Thêm nhân sự thành công"); nhiều câu báo lỗi trường cũng khác (UC 1.3, 1.5, 1.7, 1.10, 1.12, 1.25, 1.27, 1.31).
- **Thiếu kiểm tra loại ký tự** của Tên / Mã đơn vị (UC 1.8), Số quyết định (UC 1.10, 1.12), Số hợp đồng (UC 1.25, 1.27), Họ tên (UC 1.31): dữ liệu sai được lưu.
- **Ô ngày là bộ chọn ngày của trình duyệt**: ngày không có thật bị chặn bằng thông báo tiếng Anh của trình duyệt thay cho thông báo của hệ thống; chuỗi sai định dạng hoặc ngày `00`, `32` bị tự sửa thành một ngày hợp lệ khác và **được lưu** (UC 1.10, 1.12).
- **Tệp sai loại** (`.docx`) bị từ chối lúc tải lên nhưng bản ghi vẫn được lưu không kèm tệp (UC 1.25, 1.27, 1.31).
- **Ẩn chức năng thay vì báo lỗi**: loại HĐ ngừng sử dụng bị ẩn (UC 1.25), nút chấm dứt chỉ có trên HĐ "Còn hiệu lực" (UC 1.28), câu "đã thôi việc trước đó" chỉ nằm trong `title` của nút bị vô hiệu hóa (UC 1.33); khóa chính tài khoản đang dùng vẫn hỏi xác nhận trước khi báo lỗi (UC 1.7). Ngược lại, nút "Sửa hợp đồng" vẫn bấm được với HĐ đã có hiệu lực thay vì bị ẩn / vô hiệu hóa (UC 1.27), và khi xác nhận thiếu Lý do thanh lý không hiện lại cảnh báo thanh lý (UC 1.33).
- **Biểu mẫu thiếu trường so với đặc tả** (UC 1.31: ngày cấp / hết hạn chứng chỉ, đơn vị công tác, lương & phụ cấp); Loại đơn vị không để trống được (UC 1.8).
- **"Hủy" không quay về màn hình đặc tả nêu** (UC 1.8, 1.10, 1.12, 1.25).
- **Cấu hình:** `SMTP_SECURE=false` bị hiểu là `true`, làm môi trường kiểm thử không gửi được thư trước khi điều chỉnh cấu hình.
- **Giao diện:** chuỗi dài liền không dấu cách đẩy nút "Xác nhận" ra ngoài màn hình (UC 1.8), lý do 1000 ký tự làm hộp thoại dài hơn màn hình (UC 1.33).

# IV. KẾT LUẬN

Nhóm 8 đã đặc tả và kiểm thử 12 ca sử dụng (UC) của hệ thống quản lý nhân sự HRMS, thuộc các nhóm chức năng tài khoản, cơ cấu tổ chức, hồ sơ nhân sự và hợp đồng lao động. Nhóm thiết kế ca kiểm thử hộp đen từ đặc tả, xét cả giá trị biên của từng trường và ràng buộc giữa các trường. Ở phần hộp trắng, nhóm phân tích đường đi và luồng dữ liệu của từng hàm rút gọn, sau đó kết hợp dữ liệu từ các ca hộp đen với các đường đi cần kiểm tra để xây dựng kiểm thử đơn vị.

Kiểm thử đơn vị bằng **Vitest** trên mã rút gọn, với lớp truy cập cơ sở dữ liệu được mô phỏng, ghi nhận **97 lượt thực thi: 85 đạt, 12 không đạt**. Các ca không đạt cho thấy những điểm mã rút gọn chưa đáp ứng đặc tả; kết quả này và số liệu bao phủ mã không dùng để kết luận về mã máy chủ của HRMS.

Kiểm thử bằng **Playwright** trên HRMS chạy với Chromium và PostgreSQL ghi nhận **293 ca** trong đợt chính (169 đạt, 124 không đạt) và **2 ca** trong đợt bổ sung (1 đạt, 1 không đạt). Tổng cộng qua hai đợt có **295 mã ca có kết quả: 170 đạt, 125 không đạt**, không phải một lần chạy toàn bộ 295 ca. Số ca không đạt không đồng nghĩa với số lỗi độc lập: chẳng hạn, ca thêm hợp đồng theo quy tắc RB5 lưu đúng dữ liệu nhưng không đạt vì thông báo khác đặc tả; ở một số ca hồ sơ nhân sự, biểu mẫu thiếu trường ngày cấp hoặc ngày hết hạn chứng chỉ nên chưa kiểm tra được quy tắc tương ứng qua giao diện.

Kết quả chỉ phản ánh 12 UC và môi trường đã kiểm thử. Nhóm đề xuất ưu tiên xác minh các trường hợp hệ thống lưu dữ liệu không hợp lệ hoặc thiếu trường cần thiết; đồng thời đối chiếu với đặc tả để thống nhất các thông báo chưa khớp. Sau khi xử lý các sai khác, cần chạy lại các ca liên quan và kiểm thử hồi quy trên những chức năng có thể bị ảnh hưởng.

# V. LỜI CẢM ƠN

Nhóm 8 xin chân thành cảm ơn cô đã hướng dẫn trong học phần Kiểm thử và Đảm bảo chất lượng phần mềm. Những góp ý của cô đã giúp nhóm làm rõ đặc tả trước khi thiết kế ca kiểm thử, chú ý hơn đến mối liên hệ giữa các trường dữ liệu và trình bày rõ căn cứ cho từng kết quả đạt hoặc không đạt.
