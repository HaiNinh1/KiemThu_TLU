
**1.16. Use Case: Thay đổi trạng thái danh mục hệ số lương**

  -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tên use case                                Thay đổi trạng thái danh mục hệ số lương
  ------------------------------------------- -----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tác nhân chính                              Phòng TCCB

  Mục đích (mô tả)                            Cho phép Phòng TCCB thay đổi trạng thái của danh mục hệ số lương giữa "Đang sử dụng" và "Ngừng sử dụng", nhằm kiểm soát việc áp dụng hệ số lương cho hồ sơ nhân sự mới, đồng thời bảo toàn dữ liệu và liên kết với các hồ sơ đã tồn tại.

  Mức độ ưu tiên (Priority)                   Bắt buộc

  Điều kiện kích hoạt (Trigger)               Tại màn hình danh sách danh mục hệ số lương, Phòng TCCB chọn chức năng "Thay đổi trạng thái".

  Điều kiện tiên quyết (Precondition)         Người dùng đăng nhập với vai trò Phòng TCCB. Danh mục hệ số lương cần thay đổi trạng thái đã tồn tại trong hệ thống.

  Điều kiện thành công (Post-condition)       Danh mục hệ số lương được cập nhật sang trạng thái mới ("Đang sử dụng" ↔ "Ngừng sử dụng"). Nếu chuyển sang "Ngừng sử dụng": hệ số lương không còn được chọn khi tạo hoặc chỉnh sửa hồ sơ nhân sự mới; các hồ sơ nhân sự đã sử dụng hệ số lương này không bị ảnh hưởng. Nếu chuyển sang "Đang sử dụng": hệ số lương được phép chọn lại khi tạo hoặc chỉnh sửa hồ sơ nhân sự.

  Điều kiện thất bại                          Không thể cập nhật trạng thái mới trong CSDL

  Luồng sự kiện chính (Basic Flow)            1\. Phòng TCCB chọn một danh mục hệ số lương đang ở trạng thái "Đang sử dụng" trong danh sách.\
                                              2. Phòng TCCB chọn chức năng "Thay đổi trạng thái".\
                                              3. Hệ thống hiển thị hộp thoại xác nhận chuyển trạng thái sang "Ngừng sử dụng".\
                                              4. Phòng TCCB xác nhận thao tác.\
                                              5. Hệ thống cập nhật trạng thái danh mục hệ số lương thành "Ngừng sử dụng".\
                                              6. Hệ thống lưu lịch sử thay đổi và thông báo cập nhật thành công.

  Luồng sự kiện thay thế (Alternative Flow)   **A1: Kích hoạt lại danh mục đang ở trạng thái "Ngừng sử dụng"**\
                                              1. Tại bước 1, Phòng TCCB chọn một danh mục hệ số lương đang ở trạng thái "Ngừng sử dụng".\
                                              2. Phòng TCCB chọn chức năng "Thay đổi trạng thái".\
                                              3. Hệ thống hiển thị hộp thoại xác nhận chuyển trạng thái sang "Đang sử dụng".\
                                              4. Phòng TCCB xác nhận thao tác.\
                                              5. Hệ thống cập nhật trạng thái danh mục hệ số lương thành "Đang sử dụng".\
                                              6. Hệ thống lưu lịch sử thay đổi và thông báo cập nhật thành công.

  Luồng sự kiện ngoại lệ (Exception Flow)     **E1: Hủy thao tác**\
                                              1. Tại bước 3, Phòng TCCB chọn "Hủy".\
                                              2. Hệ thống đóng hộp thoại xác nhận và quay lại màn hình danh sách.
  -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.16: THAY ĐỔI TRẠNG THÁI DANH MỤC HỆ SỐ LƯƠNG

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Sơ đồ chuyển trạng thái (State Transition), Bảng quyết định (Decision Table), Phân vùng tương đương (EP) yếu/mạnh, Kiểm thử dựa trên kinh nghiệm (đoán lỗi)*

*Dữ liệu chuẩn bị: dùng bảng dữ liệu chuẩn bị chung ở UC 1.13. Khôi phục CSDL kiểm thử trước mỗi ca, trừ các ca ghi rõ dùng kết quả của ca khác.*

**a) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Trạng thái hiện tại của danh mục | V1: "Đang sử dụng" (luồng chính); V2: "Ngừng sử dụng" (luồng A1) | — |
| Tình trạng sử dụng trong hồ sơ nhân sự | V3: Chưa có hồ sơ nào sử dụng; V4: Đã có hồ sơ sử dụng | — |
| Lựa chọn tại hộp thoại xác nhận | V5: Xác nhận (bước 4); V6: "Hủy" (E1) | — |
| Vai trò người dùng | V7: Phòng TCCB | N1: Vai trò khác (Phòng TCKT, Giảng viên) |

Vai trò là điều kiện tiên quyết nên không đưa vào tổ hợp; N1 được phủ riêng bởi TC_UC1.16_11. Ba biến còn lại mỗi biến 2 lớp:

→ **Yếu** = max(2, 2, 2) = **2 ca**; **Mạnh** = 2 × 2 × 2 = **8 ca**.

*Lớp tương đương yếu:*

| TT | Trạng thái | Sử dụng | Hộp thoại | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V3 | V5 | Chuyển sang "Ngừng sử dụng" | TC_UC1.16_01 |
| 2 | V2 | V4 | V6 | Đóng hộp thoại, giữ "Ngừng sử dụng" (E1) | TC_UC1.16_08 |

*Lớp tương đương mạnh* (đủ 8 ca):

| TT | Trạng thái | Sử dụng | Hộp thoại | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V3 | V5 | S1 → S3, thông báo cập nhật thành công | TC_UC1.16_01 |
| 2 | V1 | V3 | V6 | Giữ nguyên S1 (E1) | TC_UC1.16_07 |
| 3 | V1 | V4 | V5 | S2 → S4; hồ sơ đã dùng không bị ảnh hưởng | TC_UC1.16_02 |
| 4 | V1 | V4 | V6 | Giữ nguyên S2 (E1) | TC_UC1.16_07 |
| 5 | V2 | V3 | V5 | S3 → S1 (A1) | TC_UC1.16_04 |
| 6 | V2 | V3 | V6 | Giữ nguyên S3 (E1) | TC_UC1.16_08 |
| 7 | V2 | V4 | V5 | S4 → S2 (A1) | TC_UC1.16_06 |
| 8 | V2 | V4 | V6 | Giữ nguyên S4 (E1) | TC_UC1.16_08 |

**b) Bảng quyết định**

Điều kiện:

- **C1:** Danh mục đang ở trạng thái "Đang sử dụng".
- **C2:** Phòng TCCB xác nhận tại hộp thoại.

Hành động:

- **A1:** Cập nhật trạng thái thành "Ngừng sử dụng", lưu lịch sử thay đổi, thông báo cập nhật thành công (bước 5–6 luồng chính).
- **A2:** Cập nhật trạng thái thành "Đang sử dụng", lưu lịch sử thay đổi, thông báo cập nhật thành công (bước 5–6 luồng A1).
- **A3:** Đóng hộp thoại xác nhận, quay lại màn hình danh sách, trạng thái giữ nguyên (E1).

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1: Đang sử dụng | T | F | – |
| C2: Xác nhận | T | T | F |
| A1: Chuyển sang "Ngừng sử dụng" | X | | |
| A2: Chuyển sang "Đang sử dụng" | | X | |
| A3: Đóng hộp thoại, giữ nguyên trạng thái | | | X |
| Ca kiểm thử tương ứng | TC_UC1.16_01, TC_UC1.16_02 | TC_UC1.16_04, TC_UC1.16_06 | TC_UC1.16_07, TC_UC1.16_08 |

*Kiểm tra đầy đủ* (mỗi `–` tính ×2): R1 = 1, R2 = 1, R3 = 2¹ = 2. Tổng = 1 + 1 + 2 = 4 = 2². *Nhất quán:* không có hai cột cùng khớp một tổ hợp.

Tình trạng "đã được hồ sơ sử dụng" không phải điều kiện của bảng vì đặc tả không chặn việc đổi trạng thái của hệ số đã dùng; nó chỉ quyết định hậu điều kiện "các hồ sơ nhân sự đã sử dụng hệ số lương này không bị ảnh hưởng" (TC_UC1.16_02, TC_UC1.16_06).

**c) Sơ đồ chuyển trạng thái của danh mục hệ số lương (dùng chung cho UC 1.13, 1.14, 1.16)**

Vì UC 1.14 chặn sửa khi hệ số đã được hồ sơ nhân sự sử dụng (E4), trạng thái của một bản ghi hệ số lương được xét theo hai yếu tố: trạng thái danh mục và tình trạng sử dụng.

Trạng thái: **S0** chưa tồn tại · **S1** Đang sử dụng, chưa được hồ sơ dùng · **S2** Đang sử dụng, đã được hồ sơ dùng · **S3** Ngừng sử dụng, chưa được hồ sơ dùng · **S4** Ngừng sử dụng, đã được hồ sơ dùng.  
Sự kiện: **SK1** Thêm mới (UC 1.13) · **SK2** Sửa (UC 1.14) · **SK3** Gán hệ số cho hồ sơ nhân sự (chức năng tạo/sửa hồ sơ nhân sự) · **SK4** Ngừng sử dụng (UC 1.16, luồng chính) · **SK5** Kích hoạt lại (UC 1.16, luồng A1).

```
            T1: SK1                T3: SK3
    (S0) -------------> (S1) --------------------> (S2)
                        |  ^                       |  ^
               T4: SK4  |  |  T5: SK5     T6: SK4  |  |  T7: SK5
                        v  |                       v  |
                        (S3)                       (S4)

    Vòng lặp tại S1: T2 (SK2 Sửa). Vòng lặp tại S2: T8 (SK3 Gán cho hồ sơ khác).
```

| Chuyển | Từ | Sự kiện | Đến |
| :---: | :---: | :--- | :---: |
| T1 | S0 | SK1 Thêm mới | S1 |
| T2 | S1 | SK2 Sửa | S1 |
| T3 | S1 | SK3 Gán cho hồ sơ nhân sự | S2 |
| T4 | S1 | SK4 Ngừng sử dụng | S3 |
| T5 | S3 | SK5 Kích hoạt lại | S1 |
| T6 | S2 | SK4 Ngừng sử dụng | S4 |
| T7 | S4 | SK5 Kích hoạt lại | S2 |
| T8 | S2 | SK3 Gán cho hồ sơ nhân sự khác | S2 |

*Bảng trạng thái* (5 trạng thái × 5 sự kiện = 25 ô; `–` là chuyển không hợp lệ):

| Trạng thái / Sự kiện | SK1 | SK2 | SK3 | SK4 | SK5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| S0 chưa tồn tại | S1 | – | – | – | – |
| S1 Đang sử dụng, chưa dùng | – | S1 | S2 | S3 | – |
| S2 Đang sử dụng, đã dùng | – | – | S2 | S4 | – |
| S3 Ngừng sử dụng, chưa dùng | – | – | – | – | S1 |
| S4 Ngừng sử dụng, đã dùng | – | – | – | – | S2 |

8 ô hợp lệ (T1 → T8) và 17 ô `–`. Trong 17 ô `–`, 4 ô của S0 (SK2 → SK5) không thể kích hoạt vì bản ghi chưa tồn tại; 13 ô còn lại được kiểm thử. Với cột SK1, "thêm mới" trên một trạng thái đã có nghĩa là thêm lại đúng ngạch và bậc của bản ghi đó, hệ thống phải báo trùng.

*Ca kiểm thử theo mức bao phủ:*

- **Mọi trạng thái**: TC_UC1.13_01 (S0 → S1), TC_UC1.16_01 (S1 → S3), TC_UC1.16_02 (S2 → S4) → 3 ca đi qua đủ 5/5 trạng thái.
- **Mọi chuyển hợp lệ**: T1 — TC_UC1.13_01, T2 — TC_UC1.14_01, T3 và T8 — TC_UC1.16_05, T4 — TC_UC1.16_01, T5 — TC_UC1.16_04, T6 — TC_UC1.16_02, T7 — TC_UC1.16_06 → phủ 8/8 chuyển. TC_UC1.16_10 thực hiện thêm cặp chuyển liên tiếp T4 → T5 (qua S3) và T5 → T4 (qua S1).
- **Chuyển không hợp lệ** (13 ô):

| Trạng thái | SK1 Thêm trùng | SK2 Sửa | SK3 Gán hồ sơ | SK4 Ngừng | SK5 Kích hoạt lại |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S1 | TC_UC1.13_09 | hợp lệ (T2) | hợp lệ (T3) | hợp lệ (T4) | TC_UC1.16_09 |
| S2 | TC_UC1.13_22 | TC_UC1.14_14 | hợp lệ (T8) | hợp lệ (T6) | TC_UC1.16_09 |
| S3 | TC_UC1.13_22 | TC_UC1.14_13 | TC_UC1.16_03 | TC_UC1.16_09 | hợp lệ (T5) |
| S4 | TC_UC1.13_22 | TC_UC1.14_15 | TC_UC1.16_03 | TC_UC1.16_09 | hợp lệ (T7) |

Kết quả mong đợi chung cho chuyển không hợp lệ: hệ thống từ chối thao tác (hoặc không cung cấp lựa chọn đó), bản ghi giữ nguyên trạng thái.

**d) Giả định**

- Nội dung thông báo cập nhật thành công và nội dung hộp thoại xác nhận không được đặc tả nguyên văn; ca kiểm thử chỉ kiểm tra hộp thoại nêu đúng trạng thái đích ("Ngừng sử dụng" hoặc "Đang sử dụng").
- Chức năng "Thay đổi trạng thái" luôn đưa bản ghi về trạng thái đối lập, không cho chọn lại trạng thái hiện tại.
- Việc gỡ hệ số khỏi mọi hồ sơ nhân sự (S2 → S1, S4 → S3) không thuộc phạm vi đặc tả nên không đưa vào sơ đồ.
- Khi hai người dùng thao tác đồng thời, hệ thống xác nhận theo trạng thái đích đã hiển thị trong hộp thoại chứ không đảo trạng thái hiện hành.
- Trạng thái "Ngừng sử dụng" của hệ số chỉ ảnh hưởng tới danh sách chọn khi tạo/sửa hồ sơ; giá trị đã lưu trong hồ sơ cũ vẫn hiển thị bình thường.

**e) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.16_01** | Ngừng sử dụng hệ số chưa được hồ sơ nào dùng | Chuyển trạng thái (T4), Bảng quyết định (R1), EP (V1, V3, V5) | Đăng nhập vai trò Phòng TCCB. Bản ghi GV bậc 1 (2.34) "Đang sử dụng", chưa hồ sơ nào dùng. | 1. Chọn bản ghi GV bậc 1 trong danh sách.<br>2. Chọn "Thay đổi trạng thái".<br>3. Kiểm tra hộp thoại xác nhận.<br>4. Xác nhận. | Bản ghi: `Giảng viên (V.07.01.03)` bậc `1` | Hộp thoại xác nhận chuyển trạng thái sang "Ngừng sử dụng" (bước 3). Sau khi xác nhận, bản ghi hiển thị "Ngừng sử dụng", thông báo cập nhật thành công; lịch sử thay đổi ghi "Đang sử dụng" → "Ngừng sử dụng", người thực hiện, thời điểm. | Positive |
| **TC_UC1.16_02** | Ngừng sử dụng hệ số đã được hồ sơ nhân sự dùng | Chuyển trạng thái (T6), EP (V1, V4, V5) | Bản ghi GV bậc 3 (3.00) "Đang sử dụng", đã được hồ sơ CB001 dùng. | 1. Chọn bản ghi GV bậc 3, chọn "Thay đổi trạng thái".<br>2. Xác nhận.<br>3. Mở hồ sơ CB001. | Bản ghi: GV bậc `3`<br>Hồ sơ: `CB001` "Nguyễn Văn An" | Bản ghi chuyển sang "Ngừng sử dụng", thông báo cập nhật thành công. Hồ sơ CB001 vẫn hiển thị ngạch GV, bậc 3, hệ số 3.00 như cũ ("các hồ sơ nhân sự đã sử dụng hệ số lương này không bị ảnh hưởng"). | Positive |
| **TC_UC1.16_03** | Hệ số "Ngừng sử dụng" không được chọn khi tạo hoặc sửa hồ sơ nhân sự | Chuyển trạng thái (S3, S4 × SK3) | Bản ghi CV bậc 2 (S3) và CV bậc 3 (S4, đang gắn với hồ sơ CB002) ở trạng thái "Ngừng sử dụng". | 1. Mở chức năng tạo hồ sơ nhân sự mới, mở danh sách chọn hệ số lương của ngạch CV.<br>2. Mở chức năng sửa hồ sơ CB002, xem giá trị hiện tại và danh sách chọn hệ số lương. | Ngạch: `Chuyên viên (01.003)`<br>Hồ sơ: `CB002` "Trần Thị Bình" | Bước 1: danh sách chỉ có CV bậc 1, không có bậc 2 và bậc 3. Bước 2: hồ sơ CB002 vẫn hiển thị giá trị đang lưu là CV bậc 3, hệ số 3.00, nhưng danh sách để chọn giá trị mới không có CV bậc 2 và bậc 3. | Negative |
| **TC_UC1.16_04** | Kích hoạt lại hệ số đang "Ngừng sử dụng" | Chuyển trạng thái (T5), Bảng quyết định (R2), EP (V2, V3, V5) | Bản ghi CV bậc 2 (2.67) "Ngừng sử dụng", chưa hồ sơ nào dùng. | 1. Chọn bản ghi CV bậc 2, chọn "Thay đổi trạng thái".<br>2. Kiểm tra hộp thoại, xác nhận.<br>3. Mở chức năng tạo hồ sơ nhân sự, xem danh sách hệ số của ngạch CV. | Bản ghi: `Chuyên viên (01.003)` bậc `2` | Hộp thoại xác nhận chuyển sang "Đang sử dụng" (A1 bước 3). Bản ghi chuyển thành "Đang sử dụng", thông báo cập nhật thành công, lịch sử ghi nhận. Ở bước 3, CV bậc 2 xuất hiện lại trong danh sách chọn. | Positive |
| **TC_UC1.16_05** | Gán hệ số vừa kích hoạt lại cho hồ sơ rồi thử sửa | Chuyển trạng thái (T3, T8, S2 × SK2) | Dùng kết quả TC_UC1.16_04 (CV bậc 2 ở S1). | 1. Tạo hồ sơ nhân sự `CB099`, chọn CV bậc 2, lưu.<br>2. Tạo hồ sơ `CB098`, chọn CV bậc 2, lưu.<br>3. Vào danh sách danh mục hệ số lương, chọn CV bậc 2, chọn "Sửa". | Hồ sơ: `CB099` "Lê Văn Cường", `CB098` "Phạm Thị Dung"<br>Hệ số: CV bậc `2` | Bước 1 và 2 lưu thành công (S1 → S2, rồi S2 → S2). Bước 3: hiển thị "Không thể chỉnh sửa hệ số lương đã được sử dụng trong hồ sơ nhân sự." và nút "Sửa" bị vô hiệu hóa (E4 của UC 1.14). | Positive |
| **TC_UC1.16_06** | Kích hoạt lại hệ số đã được hồ sơ dùng | Chuyển trạng thái (T7), EP (V2, V4, V5) | Bản ghi CV bậc 3 "Ngừng sử dụng", đã được hồ sơ CB002 dùng. | 1. Chọn CV bậc 3, chọn "Thay đổi trạng thái", xác nhận.<br>2. Mở hồ sơ CB002.<br>3. Chọn CV bậc 3, chọn "Sửa". | Bản ghi: CV bậc `3`<br>Hồ sơ: `CB002` | Bước 1: bản ghi chuyển thành "Đang sử dụng", thông báo cập nhật thành công. Bước 2: CB002 vẫn giữ CV bậc 3, hệ số 3.00. Bước 3: vẫn bị chặn với thông báo "Không thể chỉnh sửa hệ số lương đã được sử dụng trong hồ sơ nhân sự." (kích hoạt lại không gỡ được ràng buộc E4). | Positive |
| **TC_UC1.16_07** | Hủy tại hộp thoại khi chuyển sang "Ngừng sử dụng" | Ca sử dụng – luồng E1, Bảng quyết định (R3), EP (V1, V6) | Bản ghi GV bậc 1 (S1) và GV bậc 3 (S2) "Đang sử dụng". | 1. Chọn bản ghi, chọn "Thay đổi trạng thái".<br>2. Tại hộp thoại, chọn "Hủy". | Lần 1: GV bậc `1`<br>Lần 2: GV bậc `3` | Hệ thống đóng hộp thoại xác nhận và quay lại màn hình danh sách (E1). Cả hai bản ghi vẫn "Đang sử dụng"; lịch sử thay đổi không có dòng mới. | Negative |
| **TC_UC1.16_08** | Hủy tại hộp thoại khi kích hoạt lại | Ca sử dụng – luồng E1 trong A1, Bảng quyết định (R3), EP (V2, V6) | Bản ghi CV bậc 2 (S3) và CV bậc 3 (S4) "Ngừng sử dụng". | 1. Chọn bản ghi, chọn "Thay đổi trạng thái".<br>2. Tại hộp thoại, chọn "Hủy". | Lần 1: CV bậc `2`<br>Lần 2: CV bậc `3` | Hệ thống đóng hộp thoại và quay lại danh sách (E1). Cả hai bản ghi vẫn "Ngừng sử dụng", vẫn không xuất hiện trong danh sách chọn của hồ sơ nhân sự. | Negative |
| **TC_UC1.16_09** | Hộp thoại chỉ đề xuất trạng thái đối lập với trạng thái hiện tại | Chuyển trạng thái (S1, S2 × SK5; S3, S4 × SK4) | Dữ liệu chuẩn bị ban đầu. | 1. Lần lượt chọn từng bản ghi, chọn "Thay đổi trạng thái".<br>2. Quan sát trạng thái đích trong hộp thoại, rồi chọn "Hủy". | Lần 1: GV bậc `1` (S1)<br>Lần 2: GV bậc `3` (S2)<br>Lần 3: CV bậc `2` (S3)<br>Lần 4: CV bậc `3` (S4) | Lần 1, 2: hộp thoại chỉ đề xuất "Ngừng sử dụng", không có cách nào "kích hoạt lại" bản ghi đang dùng. Lần 3, 4: hộp thoại chỉ đề xuất "Đang sử dụng", không có cách nào "ngừng sử dụng" lần nữa. Không bản ghi nào đổi trạng thái. | Negative |
| **TC_UC1.16_10** | Ngừng rồi kích hoạt lại liên tiếp, kiểm tra lịch sử | Chuyển trạng thái (cặp T4 → T5 và T5 → T4) | Bản ghi GV bậc 2 (2.67) ở S1. | 1. Đổi GV bậc 2 sang "Ngừng sử dụng", xác nhận.<br>2. Đổi lại sang "Đang sử dụng", xác nhận.<br>3. Đổi tiếp sang "Ngừng sử dụng", xác nhận.<br>4. Xem lịch sử thay đổi của bản ghi. | Bản ghi: GV bậc `2` | Mỗi bước đều thông báo cập nhật thành công và trạng thái lần lượt là Ngừng sử dụng, Đang sử dụng, Ngừng sử dụng. Lịch sử có đúng 3 dòng theo đúng thứ tự thời gian. Ngạch, bậc, hệ số 2.67 không đổi. | Positive |
| **TC_UC1.16_11** | Người dùng không có quyền thay đổi trạng thái | EP (N1), Đoán lỗi (phân quyền) | Đăng nhập vai trò Phòng TCKT (lần 1) và Giảng viên (lần 2). | 1. Mở danh sách danh mục hệ số lương.<br>2. Tìm chức năng "Thay đổi trạng thái" của GV bậc 1.<br>3. Gửi trực tiếp yêu cầu đổi trạng thái qua URL/API. | Tài khoản: vai trò `Phòng TCKT`, `Giảng viên`<br>Bản ghi: GV bậc `1` | Không hiển thị chức năng "Thay đổi trạng thái"; yêu cầu gửi trực tiếp bị từ chối với thông báo không có quyền *(giả định nội dung)*. GV bậc 1 vẫn "Đang sử dụng". | Negative / Security |
| **TC_UC1.16_12** | Nhấn xác nhận hai lần liên tiếp | Đoán lỗi | Bản ghi GV bậc 1 ở S1. | 1. Chọn GV bậc 1, chọn "Thay đổi trạng thái".<br>2. Nhấn nút xác nhận hai lần rất nhanh. | Bản ghi: GV bậc `1` | Bản ghi chỉ chuyển một lần sang "Ngừng sử dụng" (không bị đảo ngược về "Đang sử dụng"). Lịch sử thay đổi có đúng 1 dòng mới. | Negative |
| **TC_UC1.16_13** | Hai người dùng cùng đổi trạng thái một bản ghi | Đoán lỗi (đồng thời) | Hai phiên Phòng TCCB. Bản ghi GV bậc 2 ở S1. | 1. Phiên A chọn GV bậc 2, chọn "Thay đổi trạng thái", để hộp thoại mở.<br>2. Phiên B đổi GV bậc 2 sang "Ngừng sử dụng" và xác nhận.<br>3. Phiên A nhấn xác nhận. | Bản ghi: GV bậc `2` | *(Giả định mục d.)* Bản ghi vẫn ở "Ngừng sử dụng", không bị đảo về "Đang sử dụng"; phiên A nhận thông báo trạng thái đã thay đổi và danh sách được tải lại. Lịch sử chỉ có 1 dòng từ phiên B. | Negative |

**1.17. Use Case: Thêm mới danh mục loại phụ cấp**

+-------------------------------------------+-------------------------------------------------------------------------------------------+
| Tên use case                              | Thêm mới danh mục loại phụ cấp                                                            |
+===========================================+===========================================================================================+
| Tác nhân chính                            | Phòng TCCB                                                                                |
+-------------------------------------------+-------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Phòng TCCB thêm mới loại phụ cấp phục vụ cho việc quản lý và nhập liệu thông tin nhân sự. |
+-------------------------------------------+-------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                  |
+-------------------------------------------+-------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Tại màn hình danh sách danh mục loại phụ cấp, Phòng TCCB chọn chức năng "Thêm".           |
+-------------------------------------------+-------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đăng nhập với vai trò Phòng TCCB.                                              |
+-------------------------------------------+-------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Danh mục loại phụ cấp được thêm thành công                                                |
+-------------------------------------------+-------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Loại phụ cấp không được cập nhật mới trong CSDL                                           |
+-------------------------------------------+-------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Phòng TCCB truy cập chức năng thêm mới danh mục loại phụ cấp.\                        |
|                                           | 2. Hệ thống hiển thị màn hình nhập danh mục loại phụ cấp.\                                |
|                                           | 3. Phòng TCCB thêm các các thông tin\                                                     |
|                                           | • Tên loại phụ cấp\                                                                       |
|                                           | • Mô tả\                                                                                  |
|                                           | • Cách tính\                                                                              |
|                                           | 4. Phòng TCCB bấm lưu\                                                                    |
|                                           | 5. Hệ thống kiểm tra dữ liệu hợp lệ\                                                      |
|                                           | 6. Hệ thống lưu thông tin thành công\                                                     |
|                                           | 7. Hệ thống lưu lịch sử thay đổi và thông báo thêm thành công.                            |
+-------------------------------------------+-------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | **Không có**                                                                              |
+-------------------------------------------+-------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Dữ liệu lưu không hợp lệ**\                                                         |
|                                           | 1. Tại bước 5, Hệ thống validate phát hiện lỗi:\                                          |
|                                           | • Tên loại phụ cấp dài quá 200 từ, có ký tự đặc biệt không hợp lệ.\                       |
|                                           | • Thông tin bắt buộc đầy đủ\                                                              |
|                                           | 2. Hệ thống báo lỗi\                                                                      |
|                                           | 3. Dữ liệu không được lưu                                                                 |
|                                           |                                                                                           |
|                                           | **E2: Hủy thao tác**\                                                                     |
|                                           | 1. Tại bước 2, Phòng TCCB chọn "Hủy". 2.Quay lại màn hình danh sách.                      |
+-------------------------------------------+-------------------------------------------------------------------------------------------+

### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.17: THÊM MỚI DANH MỤC LOẠI PHỤ CẤP

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP) yếu/mạnh, Phân tích giá trị biên (BVA) cho độ dài tên, Giá trị đặc biệt, Kiểm thử dựa trên kinh nghiệm (đoán lỗi, bảo mật đầu vào)*

*Dữ liệu chuẩn bị dùng chung cho UC 1.17, 1.18, 1.19 (khôi phục CSDL kiểm thử trước mỗi ca, trừ các ca ghi rõ dùng kết quả của ca khác):*

| Tên loại phụ cấp | Cách tính | Trạng thái | Được hồ sơ nhân sự sử dụng |
| :--- | :--- | :--- | :--- |
| Phụ cấp chức vụ | Hệ số × lương cơ sở | Đang sử dụng | Có — hồ sơ CB001 "Nguyễn Văn An" |
| Phụ cấp thâm niên nhà giáo | Tỷ lệ % trên lương | Đang sử dụng | Chưa |
| Phụ cấp độc hại | Số tiền cố định | Ngừng sử dụng | Chưa |
| Phụ cấp khu vực | Hệ số × lương cơ sở | Ngừng sử dụng | Có — hồ sơ CB002 "Trần Thị Bình" |

*Quy ước cột "Kỹ thuật": EP – phân vùng tương đương; BVA – phân tích giá trị biên; "Đoán lỗi" – kiểm thử dựa trên kinh nghiệm; "Ca sử dụng" – kiểm thử theo các luồng của use case.*

**a) Phân vùng tương đương các điều kiện đầu vào**

Đặc tả chỉ nêu quy tắc "Tên loại phụ cấp dài quá 200 từ, có ký tự đặc biệt không hợp lệ" và "Thông tin bắt buộc đầy đủ", không nói trường nào bắt buộc, ký tự nào không hợp lệ và "Cách tính" có dạng gì. Nhóm **giả định**:

- Giới hạn "200 từ" được hiểu là 200 **ký tự** (tên loại phụ cấp dài 200 từ là không thực tế); độ dài tính theo ký tự Unicode sau khi bỏ khoảng trắng đầu/cuối.
- Ký tự cho phép trong tên: chữ cái (kể cả tiếng Việt có dấu), chữ số, khoảng trắng và các dấu `-` `(` `)` `,` `.` `/`. Các ký tự khác (ví dụ `@ # $ % ^ & * < > ; ' " !`) là ký tự đặc biệt không hợp lệ.
- Tên loại phụ cấp và Cách tính là bắt buộc; Mô tả không bắt buộc.
- Cách tính là danh sách chọn gồm 3 giá trị: "Hệ số × lương cơ sở", "Tỷ lệ % trên lương", "Số tiền cố định".

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Tên loại phụ cấp (bắt buộc) | V1: Dài 1–200 ký tự, chỉ gồm ký tự cho phép | N1: Để trống; N2: Chỉ gồm khoảng trắng; N3: Dài hơn 200 ký tự; N4: Chứa ký tự đặc biệt không hợp lệ |
| Mô tả (không bắt buộc) | V2: Có nhập; V3: Để trống | — |
| Cách tính (bắt buộc) | V4: Chọn một trong 3 giá trị | N5: Không chọn |
| Vai trò người dùng | V5: Phòng TCCB | N6: Vai trò khác (Phòng TCKT, Giảng viên) |

Số ca **yếu** = số lớp lớn nhất của các miền, số ca **mạnh** = tích số lớp của các miền. Xét 3 biến của biểu mẫu (vai trò là điều kiện tiên quyết, phủ riêng bởi TC_UC1.17_12):

| Biến | Các lớp | Số lớp |
| :--- | :--- | :---: |
| Tên loại phụ cấp | V1, N1, N2, N3, N4 | 5 |
| Mô tả | V2, V3 | 2 |
| Cách tính | V4, N5 | 2 |

→ **Yếu** = max(5, 2, 2) = **5 ca**; **Mạnh** = 5 × 2 × 2 = **20 ca**.

*Lớp tương đương yếu* (ghép theo đường chéo, lớp nào hết thì quay vòng):

| TT | Tên | Mô tả | Cách tính | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V2 | V4 | Thêm thành công | TC_UC1.17_01 |
| 2 | N1 | V3 | N5 | E1 — thiếu Tên và Cách tính | TC_UC1.17_06, TC_UC1.17_10 |
| 3 | N2 | V2 | V4 | E1 — Tên rỗng *(giả định)* | TC_UC1.17_07 |
| 4 | N3 | V3 | N5 | E1 — Tên quá dài, thiếu Cách tính | TC_UC1.17_05, TC_UC1.17_10 |
| 5 | N4 | V2 | V4 | E1 — Tên có ký tự đặc biệt | TC_UC1.17_08 |

*Lớp tương đương mạnh* (đủ 20 ca; Tên đổi chậm nhất, Cách tính đổi nhanh nhất):

| TT | Tên | Mô tả | Cách tính | Kết quả mong đợi |
| :---: | :---: | :---: | :---: | :--- |
| 1 | V1 | V2 | V4 | Thêm thành công |
| 2 | V1 | V2 | N5 | E1 — thiếu Cách tính |
| 3 | V1 | V3 | V4 | Thêm thành công |
| 4 | V1 | V3 | N5 | E1 — thiếu Cách tính |
| 5 | N1 | V2 | V4 | E1 — thiếu Tên |
| 6 | N1 | V2 | N5 | E1 — thiếu Tên và Cách tính |
| 7 | N1 | V3 | V4 | E1 — thiếu Tên |
| 8 | N1 | V3 | N5 | E1 — thiếu Tên và Cách tính |
| 9 | N2 | V2 | V4 | E1 — Tên rỗng |
| 10 | N2 | V2 | N5 | E1 — Tên rỗng, thiếu Cách tính |
| 11 | N2 | V3 | V4 | E1 — Tên rỗng |
| 12 | N2 | V3 | N5 | E1 — Tên rỗng, thiếu Cách tính |
| 13 | N3 | V2 | V4 | E1 — Tên quá dài |
| 14 | N3 | V2 | N5 | E1 — Tên quá dài, thiếu Cách tính |
| 15 | N3 | V3 | V4 | E1 — Tên quá dài |
| 16 | N3 | V3 | N5 | E1 — Tên quá dài, thiếu Cách tính |
| 17 | N4 | V2 | V4 | E1 — ký tự đặc biệt |
| 18 | N4 | V2 | N5 | E1 — ký tự đặc biệt, thiếu Cách tính |
| 19 | N4 | V3 | V4 | E1 — ký tự đặc biệt |
| 20 | N4 | V3 | N5 | E1 — ký tự đặc biệt, thiếu Cách tính |

Chỉ ca 1 và ca 3 thêm thành công; 18 ca còn lại rơi vào E1. Mô tả chỉ có lớp hợp lệ nên không làm thay đổi kết quả, nhưng vẫn giữ trong tổ hợp để chắc chắn việc bỏ trống Mô tả không bị báo lỗi (TC_UC1.17_02).

*Nhận xét:* dòng 2 và dòng 4 của bảng yếu ghép hai lớp không hợp lệ nên một lỗi có thể che lỗi còn lại; bảng ca kiểm thử bên dưới tách riêng từng lớp.

**b) Phân tích giá trị biên cho độ dài Tên loại phụ cấp**

Độ dài tên là biến số duy nhất có miền (theo giả định): [1, 200] ký tự. Đặc tả không có trường "giá trị phụ cấp" hay mức phụ cấp nào dạng số, nên không có biến số nào khác để áp dụng giá trị biên.

Với n = 1 biến: biên thường cần 4n + 1 = **5 ca** (min, min+, nom, max-, max); biên mạnh cần 6n = **6 ca** (min-, min, min+, max-, max, max+; ca nom đã có ở biên thường). Tổng số giá trị khác nhau là 7. Giá trị min- = 0 ký tự trùng với lớp N1 (để trống) nên ca này dùng chung với TC_UC1.17_06.

| Ký hiệu | Độ dài | Dữ liệu | Thuộc | Kết quả mong đợi | Ca kiểm thử |
| :--- | :---: | :--- | :--- | :--- | :--- |
| min- | 0 | *(trống)* | 6n | E1 — thiếu thông tin bắt buộc | TC_UC1.17_06 |
| min | 1 | `A` | 4n+1, 6n | Thêm thành công | TC_UC1.17_04 |
| min+ | 2 | `AB` | 4n+1, 6n | Thêm thành công | TC_UC1.17_04 |
| nom | 100 | chữ `a` lặp 100 lần | 4n+1 | Thêm thành công | TC_UC1.17_04 |
| max- | 199 | chữ `a` lặp 199 lần | 4n+1, 6n | Thêm thành công | TC_UC1.17_04 |
| max | 200 | chữ `a` lặp 200 lần | 4n+1, 6n | Thêm thành công | TC_UC1.17_04 |
| max+ | 201 | chữ `a` lặp 201 lần | 6n | E1 — tên quá dài | TC_UC1.17_05 |

*Giá trị đặc biệt*:

| Giá trị | Ý nghĩa | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- |
| chữ `ệ` lặp 200 lần | 200 ký tự nhưng 600 byte (UTF-8), bắt lỗi đếm theo byte | Thêm thành công | TC_UC1.17_15 |
| chữ `ệ` lặp 201 lần | Vượt 1 ký tự có dấu | E1 — tên quá dài | TC_UC1.17_15 |
| `Phụ cấp trách nhiệm (cấp khoa) - loại 1` | Tên có dấu tiếng Việt, số và các dấu cho phép | Thêm thành công *(giả định tập ký tự)* | TC_UC1.17_09 |
| `"   Phụ cấp lưu động   "` | Khoảng trắng đầu/cuối | Lưu thành `Phụ cấp lưu động` *(giả định)* | TC_UC1.17_07 |

**c) Các kỹ thuật không áp dụng**

- *Bảng quyết định:* các quy tắc kiểm tra ở E1 độc lập, cùng một hành động "báo lỗi, không lưu"; tổ hợp đã thể hiện đủ ở bảng lớp mạnh 20 ca.
- *Chuyển trạng thái* (không lập sơ đồ riêng): thêm mới là chuyển T1 (S0 → S1 "Đang sử dụng") trong sơ đồ trạng thái danh mục loại phụ cấp ở UC 1.19, mục c; TC_UC1.17_01 phủ chuyển này.
- *Giá trị biên cho Cách tính:* là tập không có thứ tự nên chỉ phân vùng.

**d) Giả định**

- Các giả định về độ dài, tập ký tự, trường bắt buộc và Cách tính ở mục a.
- Đặc tả không cho nội dung thông báo lỗi; kết quả mong đợi ghi nội dung theo quy tắc bị vi phạm trong E1.
- Bản ghi mới ở trạng thái "Đang sử dụng" (suy ra từ UC 1.19).
- Tên loại phụ cấp không được trùng (không phân biệt hoa/thường) — đặc tả không nêu, nhóm đưa vào để tránh hai danh mục cùng tên (TC_UC1.17_16).

**e) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.17_01** | Thêm mới loại phụ cấp với đầy đủ thông tin hợp lệ | EP (V1, V2, V4, V5) | Đăng nhập vai trò Phòng TCCB. Chưa có loại phụ cấp "Phụ cấp trách nhiệm". | 1. Vào màn hình danh sách danh mục loại phụ cấp.<br>2. Nhấn "Thêm".<br>3. Nhập Tên, Mô tả, chọn Cách tính.<br>4. Bấm lưu. | Tên: `Phụ cấp trách nhiệm`<br>Mô tả: `Áp dụng cho cán bộ kiêm nhiệm công tác quản lý`<br>Cách tính: `Hệ số × lương cơ sở` | Hệ thống lưu thông tin thành công, thông báo thêm thành công (bước 6–7). Danh sách hiển thị "Phụ cấp trách nhiệm" ở trạng thái "Đang sử dụng" *(giả định)*. Lịch sử thay đổi ghi nhận thao tác thêm. | Positive |
| **TC_UC1.17_02** | Thêm mới với Mô tả để trống | EP (V3) | Đăng nhập vai trò Phòng TCCB. | 1. Nhấn "Thêm".<br>2. Nhập Tên, chọn Cách tính, để trống Mô tả.<br>3. Bấm lưu. | Tên: `Phụ cấp ưu đãi nghề`<br>Mô tả: *(trống)*<br>Cách tính: `Tỷ lệ % trên lương` | Thêm thành công *(giả định Mô tả không bắt buộc)*; bản ghi hiển thị Mô tả trống. | Positive |
| **TC_UC1.17_03** | Thêm mới lần lượt với từng giá trị Cách tính | EP (V4) | Đăng nhập vai trò Phòng TCCB. | 1. Nhấn "Thêm", mở danh sách Cách tính.<br>2. Lần lượt tạo 3 loại phụ cấp, mỗi loại một cách tính. | Lần 1: `Phụ cấp kiêm nhiệm` — `Hệ số × lương cơ sở`<br>Lần 2: `Phụ cấp thu hút` — `Tỷ lệ % trên lương`<br>Lần 3: `Phụ cấp lưu động` — `Số tiền cố định` | Danh sách Cách tính có đúng 3 giá trị *(giả định)*. Cả 3 lần thêm thành công, mỗi bản ghi lưu đúng cách tính đã chọn. | Positive |
| **TC_UC1.17_04** | Tên loại phụ cấp tại các độ dài biên hợp lệ | BVA (min, min+, nom, max-, max) | Đăng nhập vai trò Phòng TCCB. Khôi phục CSDL giữa các lần. | 1. Nhấn "Thêm".<br>2. Nhập tên có độ dài theo từng lần, chọn Cách tính.<br>3. Bấm lưu. | Cách tính: `Số tiền cố định`<br>Lần 1: `A` (1 ký tự)<br>Lần 2: `AB` (2 ký tự)<br>Lần 3: chữ `a` lặp 100 lần<br>Lần 4: chữ `a` lặp 199 lần<br>Lần 5: chữ `a` lặp 200 lần | Cả 5 lần thêm thành công; tên được lưu đầy đủ, không bị cắt bớt ký tự. | Positive |
| **TC_UC1.17_05** | Tên loại phụ cấp dài hơn giới hạn (max+) | BVA (max+), EP (N3) | Đăng nhập vai trò Phòng TCCB. | 1. Nhấn "Thêm".<br>2. Nhập tên 201 ký tự, chọn Cách tính.<br>3. Bấm lưu. | Tên: chữ `a` lặp 201 lần<br>Cách tính: `Số tiền cố định` | Báo lỗi tên loại phụ cấp quá dài (quy tắc "Tên loại phụ cấp dài quá 200 từ" của E1, *hiểu theo giả định là 200 ký tự*). Dữ liệu không được lưu. | Negative |
| **TC_UC1.17_06** | Để trống Tên loại phụ cấp (min-) | EP (N1), BVA (min- = 0) | Đăng nhập vai trò Phòng TCCB. | 1. Nhấn "Thêm".<br>2. Để trống Tên, nhập Mô tả, chọn Cách tính.<br>3. Bấm lưu. | Tên: *(trống)*<br>Mô tả: `Phụ cấp cho giảng viên thỉnh giảng`<br>Cách tính: `Số tiền cố định` | Báo lỗi thiếu thông tin bắt buộc (quy tắc "Thông tin bắt buộc đầy đủ" của E1), đánh dấu trường Tên. Dữ liệu không được lưu. | Negative |
| **TC_UC1.17_07** | Tên chỉ gồm khoảng trắng hoặc có khoảng trắng đầu/cuối | Đoán lỗi (N2), giá trị đặc biệt | Đăng nhập vai trò Phòng TCCB. | 1. Nhấn "Thêm".<br>2. Lần lượt nhập các tên dưới đây, chọn Cách tính.<br>3. Bấm lưu. | Lần 1: `"     "`<br>Lần 2: `"   Phụ cấp lưu động   "`<br>Cách tính: `Số tiền cố định` | *(Giả định bỏ khoảng trắng đầu/cuối.)* Lần 1: tên bị coi là rỗng, báo lỗi thiếu thông tin bắt buộc (E1), không lưu. Lần 2: thêm thành công với tên `Phụ cấp lưu động`. | Negative |
| **TC_UC1.17_08** | Tên chứa ký tự đặc biệt không hợp lệ | EP (N4) | Đăng nhập vai trò Phòng TCCB. | 1. Nhấn "Thêm".<br>2. Lần lượt nhập tên có ký tự đặc biệt, chọn Cách tính.<br>3. Bấm lưu. | Lần 1: `Phụ cấp @#$%`<br>Lần 2: `Phụ cấp*độc hại!`<br>Cách tính: `Số tiền cố định` | Cả 2 lần báo lỗi tên có ký tự đặc biệt không hợp lệ (quy tắc E1). Dữ liệu không được lưu. | Negative |
| **TC_UC1.17_09** | Tên có dấu tiếng Việt, chữ số và các dấu cho phép | Giá trị đặc biệt, EP (V1) | Đăng nhập vai trò Phòng TCCB. | 1. Nhấn "Thêm".<br>2. Nhập tên, chọn Cách tính.<br>3. Bấm lưu. | Tên: `Phụ cấp trách nhiệm (cấp khoa) - loại 1`<br>Cách tính: `Tỷ lệ % trên lương` | *(Giả định tập ký tự cho phép ở mục a.)* Thêm thành công; tên hiển thị đúng dấu tiếng Việt, không bị lỗi mã hóa. | Positive |
| **TC_UC1.17_10** | Không chọn Cách tính | EP (N5) | Đăng nhập vai trò Phòng TCCB. | 1. Nhấn "Thêm".<br>2. Nhập Tên, không chọn Cách tính.<br>3. Bấm lưu. | Tên: `Phụ cấp thu hút`<br>Cách tính: *(chưa chọn)* | Báo lỗi thiếu thông tin bắt buộc (E1), đánh dấu trường Cách tính *(giả định Cách tính bắt buộc)*. Dữ liệu không được lưu. | Negative |
| **TC_UC1.17_11** | Hủy thao tác trên màn hình nhập | Ca sử dụng – luồng E2 | Đăng nhập vai trò Phòng TCCB, đang ở màn hình nhập danh mục loại phụ cấp. | 1. Nhập Tên, Mô tả, chọn Cách tính.<br>2. Chọn "Hủy". | Tên: `Phụ cấp công vụ`<br>Cách tính: `Tỷ lệ % trên lương` | Quay lại màn hình danh sách (E2). Không có loại phụ cấp "Phụ cấp công vụ"; lịch sử thay đổi không có dòng mới. | Negative |
| **TC_UC1.17_12** | Người dùng không có quyền thêm loại phụ cấp | EP (N6) | Đăng nhập vai trò Phòng TCKT (lần 1) và Giảng viên (lần 2). | 1. Mở màn hình danh sách danh mục loại phụ cấp (hoặc truy cập trực tiếp URL chức năng thêm).<br>2. Tìm nút "Thêm". | Tài khoản: vai trò `Phòng TCKT`, `Giảng viên` | Không hiển thị nút "Thêm"; truy cập URL trực tiếp bị từ chối với thông báo không có quyền *(giả định nội dung)*. Không có bản ghi nào được tạo. | Negative / Security |
| **TC_UC1.17_13** | Nhập mã script vào Tên và Mô tả | Đoán lỗi (bảo mật đầu vào) | Đăng nhập vai trò Phòng TCCB. | 1. Nhấn "Thêm".<br>2. Lần 1 nhập payload vào Tên; lần 2 nhập tên hợp lệ và payload vào Mô tả.<br>3. Bấm lưu, xem lại danh sách. | Lần 1: Tên `<script>alert('XSS')</script>`<br>Lần 2: Tên `Phụ cấp kiểm thử`, Mô tả `<img src=x onerror=alert(1)>`<br>Cách tính: `Số tiền cố định` | Lần 1: báo lỗi tên có ký tự đặc biệt không hợp lệ (E1), không lưu. Lần 2: lưu thành công, Mô tả hiển thị nguyên văn dưới dạng văn bản, không thực thi script. | Negative / Security |
| **TC_UC1.17_14** | Nhập chuỗi tấn công SQL vào Tên | Đoán lỗi (bảo mật đầu vào) | Đăng nhập vai trò Phòng TCCB. | 1. Nhấn "Thêm".<br>2. Nhập chuỗi tấn công vào Tên, chọn Cách tính.<br>3. Bấm lưu. | Tên: `Phụ cấp'; DROP TABLE LoaiPhuCap;--`<br>Cách tính: `Số tiền cố định` | Báo lỗi tên có ký tự đặc biệt không hợp lệ (E1), không lưu. Danh mục loại phụ cấp vẫn đủ 4 bản ghi chuẩn bị; không có lỗi CSDL hiển thị ra giao diện. | Negative / Security |
| **TC_UC1.17_15** | Độ dài tên được đếm theo ký tự, không theo byte | Đoán lỗi, giá trị đặc biệt | Đăng nhập vai trò Phòng TCCB. | 1. Nhấn "Thêm".<br>2. Lần lượt nhập tên gồm ký tự có dấu, chọn Cách tính.<br>3. Bấm lưu. | Lần 1: chữ `ệ` lặp 200 lần<br>Lần 2: chữ `ệ` lặp 201 lần<br>Cách tính: `Số tiền cố định` | Lần 1: thêm thành công, tên lưu đủ 200 ký tự. Lần 2: báo lỗi tên quá dài (E1), không lưu. | Negative |
| **TC_UC1.17_16** | Thêm loại phụ cấp trùng tên với loại đã có | Đoán lỗi | Đã có "Phụ cấp chức vụ" (Đang sử dụng) và "Phụ cấp độc hại" (Ngừng sử dụng). | 1. Nhấn "Thêm".<br>2. Lần lượt nhập các tên trùng, chọn Cách tính.<br>3. Bấm lưu. | Lần 1: `Phụ cấp chức vụ`<br>Lần 2: `phụ cấp chức vụ`<br>Lần 3: `Phụ cấp độc hại`<br>Cách tính: `Hệ số × lương cơ sở` | *(Giả định mục d, đặc tả chưa có quy tắc này.)* Cả 3 lần báo lỗi tên loại phụ cấp đã tồn tại, không lưu; với lần 3 người dùng cần kích hoạt lại danh mục cũ theo UC 1.19. | Negative |
| **TC_UC1.17_17** | Bấm lưu hai lần liên tiếp | Đoán lỗi | Đăng nhập vai trò Phòng TCCB. Chưa có "Phụ cấp thu hút". | 1. Nhấn "Thêm", nhập dữ liệu hợp lệ.<br>2. Bấm lưu hai lần rất nhanh. | Tên: `Phụ cấp thu hút`<br>Cách tính: `Tỷ lệ % trên lương` | Chỉ tạo đúng 1 bản ghi "Phụ cấp thu hút"; lịch sử có đúng 1 dòng thêm mới. | Negative |

**1.18. Use Case: Sửa danh mục loại phụ cấp**

+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Sửa danh mục loại phụ cấp                                                                                                                                           |
+===========================================+=====================================================================================================================================================================+
| Tác nhân chính                            | Phòng TCCB                                                                                                                                                          |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Phòng TCCB sửa loại phụ cấp phục vụ cho việc quản lý và nhập liệu thông tin nhân sự nếu có nhập liệu danh mục sai sót                                               |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                            |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Tại màn hình danh sách danh mục loại phụ cấp, Phòng TCCB chọn chức năng "Sửa".                                                                                      |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đăng nhập với vai trò Phòng TCCB. Danh mục loại phụ cấp cần chỉnh sửa đã tồn tại trong hệ thống. Danh mục loại phụ cấp đang ở trạng thái "Đang sử dụng". |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Danh mục loại phụ cấp được sửa thành công                                                                                                                           |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Loại phụ cấp không được cập nhật trong CSDL                                                                                                                         |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Phòng TCCB truy cập chức năng sửa loại phụ cấp đã tồn tại.\                                                                                                     |
|                                           | 2. Hệ thống hiển thị màn hình sửa danh mục loại phụ cấp.\                                                                                                           |
|                                           | 3. Phòng TCCB sửa các các thông tin\                                                                                                                                |
|                                           | • Tên loại phụ cấp\                                                                                                                                                 |
|                                           | • Mô tả\                                                                                                                                                            |
|                                           | • Cách tính\                                                                                                                                                        |
|                                           | 4. Phòng TCCB bấm lưu\                                                                                                                                              |
|                                           | 5. Hệ thống kiểm tra dữ liệu hợp lệ\                                                                                                                                |
|                                           | 6. Hệ thống lưu thông tin thành công\                                                                                                                               |
|                                           | 7. Hệ thống lưu lịch sử thay đổi và thông báo cập nhật thành công.                                                                                                  |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có                                                                                                                                                            |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Dữ liệu lưu không hợp lệ**\                                                                                                                                   |
|                                           | 1. Tại bước 5, Hệ thống validate phát hiện lỗi:\                                                                                                                    |
|                                           | 2. Tên loại phụ cấp dài quá 200 từ, có ký tự đặc biệt không hợp lệ.\                                                                                                |
|                                           | 3. Thông tin bắt buộc đầy đủ\                                                                                                                                       |
|                                           | 4. Hệ thống báo lỗi\                                                                                                                                                |
|                                           | 5. Dữ liệu không được lưu                                                                                                                                           |
|                                           |                                                                                                                                                                     |
|                                           | **E2: Danh mục đang ở trạng thái "Ngừng sử dụng"**\                                                                                                                 |
|                                           | 1. Tại bước 1, hệ thống phát hiện danh mục loại phụ cấp đang ở trạng thái "Ngừng sử dụng".\                                                                         |
|                                           | 2. Hệ thống vô hiệu hóa nút "Sửa" hoặc hiển thị thông báo: "Không thể chỉnh sửa danh mục đã ngừng sử dụng."                                                         |
|                                           |                                                                                                                                                                     |
|                                           | **E3: Hủy thao tác**\                                                                                                                                               |
|                                           | 1. Tại bước 2, Phòng TCCB chọn "Hủy". 2.Quay lại màn hình danh sách.                                                                                                |
+-------------------------------------------+---------------------------------------------------------------------------------------------------------------------------------------------------------------------+

### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.18: SỬA DANH MỤC LOẠI PHỤ CẤP

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Bảng quyết định (Decision Table), Phân vùng tương đương (EP) yếu/mạnh, Phân tích giá trị biên (BVA) cho độ dài tên, Kiểm thử dựa trên kinh nghiệm (đoán lỗi, bảo mật)*

*Dữ liệu chuẩn bị: dùng bảng dữ liệu chuẩn bị chung ở UC 1.17 (4 loại phụ cấp). Khôi phục CSDL kiểm thử trước mỗi ca. Các giả định về độ dài tên (200 ký tự), tập ký tự cho phép, trường bắt buộc và 3 giá trị Cách tính giữ nguyên như UC 1.17.*

**a) Bảng quyết định**

Điều kiện:

- **C1:** Danh mục loại phụ cấp đang ở trạng thái "Đang sử dụng".
- **C2:** Dữ liệu sửa hợp lệ: đủ thông tin bắt buộc, tên không quá 200 ký tự, không có ký tự đặc biệt không hợp lệ.
- **C3:** Loại phụ cấp đã được hồ sơ nhân sự sử dụng.

Hành động:

- **A1:** Vô hiệu hóa nút "Sửa" hoặc thông báo "Không thể chỉnh sửa danh mục đã ngừng sử dụng." (E2).
- **A2:** Báo lỗi, dữ liệu không được lưu (E1).
- **A3:** Lưu thông tin thành công, lưu lịch sử thay đổi, thông báo cập nhật thành công (bước 6–7).

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1: Đang sử dụng | F | T | T |
| C2: Dữ liệu sửa hợp lệ | – | F | T |
| C3: Đã được hồ sơ sử dụng | – | – | – |
| A1: Chặn sửa danh mục đã ngừng sử dụng | X | | |
| A2: Báo lỗi, không lưu | | X | |
| A3: Cập nhật thành công | | | X |
| Ca kiểm thử tương ứng | TC_UC1.18_08, TC_UC1.18_09, TC_UC1.18_14, TC_UC1.18_16 | TC_UC1.18_04 → TC_UC1.18_07, TC_UC1.18_13, TC_UC1.18_15 | TC_UC1.18_01 → TC_UC1.18_03, TC_UC1.18_10 |

*Kiểm tra đầy đủ* (mỗi `–` tính ×2): R1 = 2² = 4, R2 = 2¹ = 2, R3 = 2¹ = 2. Tổng = 4 + 2 + 2 = 8 = 2³. *Nhất quán:* không có hai cột cùng khớp một tổ hợp.

C3 là `–` ở mọi cột: khác với UC 1.14 (hệ số lương có luồng E4 chặn sửa khi đã được hồ sơ dùng), đặc tả UC 1.18 **không** có ràng buộc này trong điều kiện tiên quyết lẫn luồng ngoại lệ. Nhóm vẫn giữ C3 trong bảng để làm rõ khác biệt và kiểm bằng TC_UC1.18_10 (C3 = T, kỳ vọng theo đúng đặc tả là cho phép sửa); đây là điểm cần làm rõ với bên đặt yêu cầu.

Các ca TC_UC1.18_11 (hủy) và TC_UC1.18_12 (phân quyền) nằm ngoài bảng quyết định.

**b) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Trạng thái danh mục | V1: "Đang sử dụng" | N1: "Ngừng sử dụng" |
| Tên loại phụ cấp (bắt buộc) | V2: Dài 1–200 ký tự, chỉ gồm ký tự cho phép | N2: Để trống; N3: Chỉ gồm khoảng trắng; N4: Dài hơn 200 ký tự; N5: Chứa ký tự đặc biệt không hợp lệ |
| Mô tả (không bắt buộc) | V3: Có nhập; V4: Để trống | — |
| Cách tính (bắt buộc) | V5: Chọn một trong 3 giá trị | N6: Bỏ chọn (để trống) |
| Tình trạng sử dụng trong hồ sơ nhân sự | V6: Chưa có hồ sơ sử dụng; V7: Đã có hồ sơ sử dụng | — |

| Biến | Các lớp | Số lớp |
| :--- | :--- | :---: |
| Trạng thái danh mục | V1, N1 | 2 |
| Tên loại phụ cấp | V2, N2, N3, N4, N5 | 5 |
| Mô tả | V3, V4 | 2 |
| Cách tính | V5, N6 | 2 |
| Tình trạng sử dụng | V6, V7 | 2 |

→ **Yếu** = max(2, 5, 2, 2, 2) = **5 ca**; **Mạnh** = 2 × 5 × 2 × 2 × 2 = **80 ca**.

*Lớp tương đương yếu* (ghép theo đường chéo, lớp nào hết thì quay vòng):

| TT | Trạng thái | Tên | Mô tả | Cách tính | Sử dụng | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V2 | V3 | V5 | V6 | Cập nhật thành công | TC_UC1.18_01 |
| 2 | N1 | N2 | V4 | N6 | V7 | E2 — dừng ở bước 1 | TC_UC1.18_09 |
| 3 | V1 | N3 | V3 | V5 | V6 | E1 — tên rỗng | TC_UC1.18_05 |
| 4 | N1 | N4 | V4 | N6 | V7 | E2 — dừng ở bước 1 | TC_UC1.18_09 |
| 5 | V1 | N5 | V3 | V5 | V6 | E1 — ký tự đặc biệt | TC_UC1.18_06 |

*Lớp tương đương mạnh* (80 ca; Trạng thái đổi chậm nhất, Tình trạng sử dụng đổi nhanh nhất):

| TT | Trạng thái | Tên | Mô tả | Cách tính | Sử dụng | Kết quả mong đợi |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | V1 | V2 | V3 | V5 | V6 | Cập nhật thành công |
| 2 | V1 | V2 | V3 | V5 | V7 | Cập nhật thành công |
| 3 | V1 | V2 | V3 | N6 | V6 | E1 |
| 4 | V1 | V2 | V3 | N6 | V7 | E1 |
| 5 | V1 | V2 | V4 | V5 | V6 | Cập nhật thành công |
| 6 | V1 | V2 | V4 | V5 | V7 | Cập nhật thành công |
| 7 | V1 | V2 | V4 | N6 | V6 | E1 |
| 8 | V1 | V2 | V4 | N6 | V7 | E1 |
| … | … | … | … | … | … | … |
| 80 | N1 | N5 | V4 | N6 | V7 | E2 |

Ca 1 → 40 (V1): 4 ca cập nhật thành công (Tên V2, Cách tính V5), 36 ca E1. Ca 41 → 80 (N1): đều E2.

*Nhận xét:* trong bảng yếu, V1 luôn đi cùng V6 nên tổ hợp "đang sử dụng và đã được hồ sơ dùng" (điểm khác biệt với UC 1.14) không xuất hiện; lớp N2, N4, N6 ở dòng 2, 4 cũng bị che vì hệ thống dừng ở bước 1. Bảng ca kiểm thử bổ sung TC_UC1.18_10 và tách riêng từng lớp không hợp lệ.

**c) Phân tích giá trị biên cho độ dài Tên loại phụ cấp**

Dùng lại miền [1, 200] ký tự của UC 1.17, n = 1 biến: biên thường 4n + 1 = **5 ca**, biên mạnh 6n = **6 ca** (7 giá trị khác nhau). Bản ghi được sửa là "Phụ cấp thâm niên nhà giáo" (Đang sử dụng, chưa được hồ sơ dùng).

| Ký hiệu | Độ dài | Dữ liệu | Kết quả mong đợi | Ca kiểm thử |
| :--- | :---: | :--- | :--- | :--- |
| min- | 0 | *(xóa trống)* | E1 — thiếu thông tin bắt buộc | TC_UC1.18_05 |
| min | 1 | `B` | Cập nhật thành công | TC_UC1.18_03 |
| min+ | 2 | `BC` | Cập nhật thành công | TC_UC1.18_03 |
| nom | 100 | chữ `b` lặp 100 lần | Cập nhật thành công | TC_UC1.18_03 |
| max- | 199 | chữ `b` lặp 199 lần | Cập nhật thành công | TC_UC1.18_03 |
| max | 200 | chữ `b` lặp 200 lần | Cập nhật thành công | TC_UC1.18_03 |
| max+ | 201 | chữ `b` lặp 201 lần | E1 — tên quá dài | TC_UC1.18_04 |

**d) Chuyển trạng thái**

Sửa là chuyển T2 (S1 → S1) trong sơ đồ trạng thái danh mục loại phụ cấp ở UC 1.19, mục c. Ô không hợp lệ "S2 Ngừng sử dụng × Sửa" được kiểm bằng TC_UC1.18_08 và TC_UC1.18_09.

**e) Giả định**

- Các giả định về tên, ký tự, trường bắt buộc, Cách tính và tên không trùng như UC 1.17.
- Khi sửa, kiểm tra trùng tên bỏ qua chính bản ghi đang sửa.
- Danh sách Cách tính trên màn hình sửa có lựa chọn trống để có thể bỏ chọn (lớp N6).
- Theo đúng đặc tả, loại phụ cấp đã được hồ sơ dùng vẫn được sửa; hồ sơ tham chiếu tới loại phụ cấp (không sao chép tên), nên sau khi sửa hồ sơ hiển thị tên mới.
- Nếu danh mục bị chuyển sang "Ngừng sử dụng" trong lúc đang mở màn hình sửa, hệ thống kiểm tra lại khi lưu và từ chối theo E2.

**f) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.18_01** | Sửa Tên, Mô tả và Cách tính hợp lệ | Bảng quyết định (R3), EP (V1, V2, V3, V5, V6) | Đăng nhập vai trò Phòng TCCB. "Phụ cấp thâm niên nhà giáo" đang sử dụng, chưa được hồ sơ dùng. | 1. Vào danh sách danh mục loại phụ cấp.<br>2. Chọn "Phụ cấp thâm niên nhà giáo", nhấn "Sửa".<br>3. Sửa Tên, Mô tả, Cách tính.<br>4. Bấm lưu. | Tên: `Phụ cấp thâm niên giảng dạy`<br>Mô tả: `Tính theo số năm trực tiếp giảng dạy`<br>Cách tính: `Tỷ lệ % trên lương` → `Hệ số × lương cơ sở` | Lưu thông tin thành công, thông báo cập nhật thành công. Danh sách hiển thị tên mới. Lịch sử thay đổi ghi giá trị cũ/mới của cả 3 trường. | Positive |
| **TC_UC1.18_02** | Chỉ sửa Mô tả, giữ nguyên Tên; xóa trống Mô tả | EP (V3, V4), Đoán lỗi | Như TC_UC1.18_01. | 1. Mở màn hình sửa "Phụ cấp thâm niên nhà giáo".<br>2. Lần 1: đổi Mô tả, giữ nguyên Tên. Lần 2: xóa trống Mô tả.<br>3. Bấm lưu. | Tên: `Phụ cấp thâm niên nhà giáo` (giữ nguyên)<br>Lần 1: Mô tả `Áp dụng từ năm học 2026–2027`<br>Lần 2: Mô tả *(trống)* | Cả 2 lần cập nhật thành công. Giữ nguyên tên không bị báo trùng với chính bản ghi; Mô tả trống được chấp nhận *(giả định Mô tả không bắt buộc)*. | Positive |
| **TC_UC1.18_03** | Sửa Tên tại các độ dài biên hợp lệ | BVA (min, min+, nom, max-, max) | Như TC_UC1.18_01. Khôi phục CSDL giữa các lần. | 1. Mở màn hình sửa "Phụ cấp thâm niên nhà giáo".<br>2. Nhập tên theo từng lần.<br>3. Bấm lưu. | Lần 1: `B` (1 ký tự)<br>Lần 2: `BC` (2 ký tự)<br>Lần 3: chữ `b` lặp 100 lần<br>Lần 4: chữ `b` lặp 199 lần<br>Lần 5: chữ `b` lặp 200 lần | Cả 5 lần cập nhật thành công; tên lưu đầy đủ, không bị cắt. | Positive |
| **TC_UC1.18_04** | Sửa Tên dài hơn giới hạn (max+) | BVA (max+), EP (N4) | Như TC_UC1.18_01. | 1. Mở màn hình sửa.<br>2. Nhập tên 201 ký tự.<br>3. Bấm lưu. | Tên: chữ `b` lặp 201 lần | Báo lỗi tên loại phụ cấp quá dài (quy tắc "Tên loại phụ cấp dài quá 200 từ" của E1, *hiểu là 200 ký tự*). Dữ liệu không được lưu, tên vẫn là "Phụ cấp thâm niên nhà giáo". | Negative |
| **TC_UC1.18_05** | Xóa trống Tên hoặc để Tên chỉ gồm khoảng trắng | EP (N2, N3), BVA (min- = 0) | Như TC_UC1.18_01. | 1. Mở màn hình sửa.<br>2. Lần 1: xóa hết Tên. Lần 2: thay Tên bằng khoảng trắng.<br>3. Bấm lưu. | Lần 1: Tên *(trống)*<br>Lần 2: Tên `"     "` | Cả 2 lần báo lỗi thiếu thông tin bắt buộc (quy tắc "Thông tin bắt buộc đầy đủ" của E1), đánh dấu trường Tên. Dữ liệu không được lưu. | Negative |
| **TC_UC1.18_06** | Sửa Tên có ký tự đặc biệt không hợp lệ | EP (N5) | Như TC_UC1.18_01. | 1. Mở màn hình sửa.<br>2. Nhập tên có ký tự đặc biệt.<br>3. Bấm lưu. | Tên: `Phụ cấp thâm niên #1 & 2` | Báo lỗi tên có ký tự đặc biệt không hợp lệ (quy tắc E1). Dữ liệu không được lưu. | Negative |
| **TC_UC1.18_07** | Bỏ chọn Cách tính | EP (N6) | Như TC_UC1.18_01. | 1. Mở màn hình sửa.<br>2. Chọn giá trị trống ở Cách tính.<br>3. Bấm lưu. | Cách tính: *(bỏ chọn)* | *(Giả định Cách tính bắt buộc.)* Báo lỗi thiếu thông tin bắt buộc (E1), đánh dấu trường Cách tính. Dữ liệu không được lưu. | Negative |
| **TC_UC1.18_08** | Sửa danh mục đang ở trạng thái "Ngừng sử dụng" | Bảng quyết định (R1), EP (N1) | Đăng nhập vai trò Phòng TCCB. "Phụ cấp độc hại" ở trạng thái "Ngừng sử dụng", chưa được hồ sơ dùng. | 1. Chọn "Phụ cấp độc hại" trong danh sách.<br>2. Chọn "Sửa". | Bản ghi: `Phụ cấp độc hại` (Ngừng sử dụng) | Nút "Sửa" bị vô hiệu hóa hoặc hiển thị thông báo "Không thể chỉnh sửa danh mục đã ngừng sử dụng." (E2). Không mở được màn hình sửa. | Negative |
| **TC_UC1.18_09** | Sửa danh mục "Ngừng sử dụng" đã được hồ sơ dùng | Bảng quyết định (R1, C3 = T), EP (N1, V7) | "Phụ cấp khu vực" ở trạng thái "Ngừng sử dụng", đã được hồ sơ CB002 dùng. | 1. Chọn "Phụ cấp khu vực".<br>2. Chọn "Sửa". | Bản ghi: `Phụ cấp khu vực` (Ngừng sử dụng) | Như TC_UC1.18_08: bị chặn theo E2 với thông báo "Không thể chỉnh sửa danh mục đã ngừng sử dụng." (hoặc nút "Sửa" bị vô hiệu hóa). | Negative |
| **TC_UC1.18_10** | Sửa loại phụ cấp đang sử dụng đã được hồ sơ nhân sự dùng | Bảng quyết định (R3, C3 = T), EP (V1, V7) | "Phụ cấp chức vụ" đang sử dụng, đã được hồ sơ CB001 dùng. | 1. Chọn "Phụ cấp chức vụ", nhấn "Sửa".<br>2. Sửa Tên và Mô tả.<br>3. Bấm lưu.<br>4. Mở hồ sơ CB001, xem mục phụ cấp. | Tên: `Phụ cấp chức vụ lãnh đạo`<br>Mô tả: `Áp dụng cho trưởng, phó đơn vị` | Theo đúng đặc tả (không có ràng buộc "đã được sử dụng"): cập nhật thành công, lịch sử ghi nhận. Hồ sơ CB001 vẫn giữ liên kết với loại phụ cấp này và hiển thị tên mới *(giả định mục e)*. | Positive |
| **TC_UC1.18_11** | Hủy thao tác trên màn hình sửa | Ca sử dụng – luồng E3 | Như TC_UC1.18_01. | 1. Mở màn hình sửa, đổi Tên.<br>2. Chọn "Hủy". | Tên (chưa lưu): `Phụ cấp thâm niên ABC` | Quay lại màn hình danh sách (E3). Tên vẫn là "Phụ cấp thâm niên nhà giáo"; lịch sử thay đổi không có dòng mới. | Negative |
| **TC_UC1.18_12** | Người dùng không có quyền sửa loại phụ cấp | Đoán lỗi (phân quyền) | Đăng nhập vai trò Phòng TCKT (lần 1) và Giảng viên (lần 2). | 1. Mở danh sách danh mục loại phụ cấp (hoặc truy cập trực tiếp URL sửa "Phụ cấp thâm niên nhà giáo"). | Tài khoản: vai trò `Phòng TCKT`, `Giảng viên` | Không hiển thị nút "Sửa"; truy cập URL trực tiếp bị từ chối với thông báo không có quyền *(giả định nội dung)*. Bản ghi không đổi. | Negative / Security |
| **TC_UC1.18_13** | Nhập mã script hoặc chuỗi tấn công SQL khi sửa | Đoán lỗi (bảo mật đầu vào) | Như TC_UC1.18_01. | 1. Mở màn hình sửa.<br>2. Lần 1 nhập payload vào Tên; lần 2 giữ Tên, nhập payload vào Mô tả.<br>3. Bấm lưu, xem lại danh sách. | Lần 1: Tên `Phụ cấp'; DELETE FROM LoaiPhuCap;--`<br>Lần 2: Mô tả `<script>alert('XSS')</script>` | Lần 1: báo lỗi ký tự đặc biệt không hợp lệ (E1), không lưu; danh mục vẫn đủ 4 bản ghi. Lần 2: lưu thành công, Mô tả hiển thị nguyên văn dưới dạng văn bản, không thực thi script. | Negative / Security |
| **TC_UC1.18_14** | Gửi yêu cầu sửa trực tiếp cho danh mục đã ngừng sử dụng | Đoán lỗi (bảo mật), Bảng quyết định (R1) | Đăng nhập vai trò Phòng TCCB. "Phụ cấp độc hại" ở trạng thái "Ngừng sử dụng". | 1. Mở trực tiếp URL sửa của "Phụ cấp độc hại" (hoặc gửi yêu cầu cập nhật qua công cụ gửi HTTP).<br>2. Gửi Tên mới. | Tên gửi lên: `Phụ cấp độc hại nguy hiểm` | Máy chủ vẫn kiểm tra trạng thái: từ chối với thông báo "Không thể chỉnh sửa danh mục đã ngừng sử dụng." (E2). Tên không đổi. | Negative / Security |
| **TC_UC1.18_15** | Đổi tên trùng với loại phụ cấp khác | Đoán lỗi | Như TC_UC1.18_01. Đã có "Phụ cấp chức vụ". | 1. Mở màn hình sửa "Phụ cấp thâm niên nhà giáo".<br>2. Đổi tên thành tên đã có.<br>3. Bấm lưu. | Tên: `PHỤ CẤP CHỨC VỤ` | *(Giả định tên không trùng như UC 1.17.)* Báo lỗi tên loại phụ cấp đã tồn tại, không lưu. | Negative |
| **TC_UC1.18_16** | Danh mục bị ngừng sử dụng trong lúc đang sửa | Đoán lỗi (đồng thời) | Hai phiên Phòng TCCB. "Phụ cấp thâm niên nhà giáo" đang sử dụng. | 1. Phiên A mở màn hình sửa, đổi Mô tả, chưa lưu.<br>2. Phiên B chuyển "Phụ cấp thâm niên nhà giáo" sang "Ngừng sử dụng".<br>3. Phiên A bấm lưu. | Mô tả (phiên A): `Mô tả cập nhật` | *(Giả định mục e.)* Phiên A bị từ chối với thông báo "Không thể chỉnh sửa danh mục đã ngừng sử dụng." (E2). Mô tả không đổi, trạng thái vẫn "Ngừng sử dụng". | Negative |

**1.19. Use Case: Thay đổi trạng thái danh mục loại phụ cấp**

  ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tên use case                                Thay đổi trạng thái danh mục loại phụ cấp
  ------------------------------------------- --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tác nhân chính                              Phòng TCCB

  Mục đích (mô tả)                            Cho phép Phòng TCCB thay đổi trạng thái của danh mục loại phụ cấp giữa "Đang sử dụng" và "Ngừng sử dụng", nhằm kiểm soát việc áp dụng loại phụ cấp cho hồ sơ nhân sự mới, đồng thời bảo toàn dữ liệu và liên kết với các hồ sơ đã tồn tại.

  Mức độ ưu tiên (Priority)                   Bắt buộc

  Điều kiện kích hoạt (Trigger)               Tại màn hình danh sách danh mục loại phụ cấp, Phòng TCCB chọn chức năng "Thay đổi trạng thái".

  Điều kiện tiên quyết (Precondition)         Người dùng đăng nhập với vai trò Phòng TCCB. Danh mục loại phụ cấp cần thay đổi trạng thái đã tồn tại trong hệ thống.

  Điều kiện thành công (Post-condition)       Danh mục loại phụ cấp được cập nhật sang trạng thái mới ("Đang sử dụng" ↔ "Ngừng sử dụng"). Nếu chuyển sang "Ngừng sử dụng": loại phụ cấp không còn được chọn khi tạo hoặc chỉnh sửa hồ sơ nhân sự mới; các loại phụ cấp được hồ sơ nhân sự đã sử dụng sẽ được hiển thị khác với các loại phụ cấp ở trạng thái "Đang sử dụng". Nếu chuyển sang "Đang sử dụng": loại phụ cấp được phép chọn lại khi tạo hoặc chỉnh sửa hồ sơ nhân sự.

  Điều kiện thất bại                          Không thể cập nhật trạng thái mới trong CSDL

  Luồng sự kiện chính (Basic Flow)            1\. Phòng TCCB chọn một danh mục loại phụ cấp đang ở trạng thái "Đang sử dụng" trong danh sách.\
                                              2. Phòng TCCB chọn chức năng "Thay đổi trạng thái".\
                                              3. Hệ thống hiển thị hộp thoại xác nhận chuyển trạng thái sang "Ngừng sử dụng".\
                                              4. Phòng TCCB xác nhận thao tác.\
                                              5. Hệ thống cập nhật trạng thái danh mục loại phụ cấp thành "Ngừng sử dụng".\
                                              6. Hệ thống lưu lịch sử thay đổi và thông báo cập nhật thành công.

  Luồng sự kiện thay thế (Alternative Flow)   **A1: Kích hoạt lại danh mục đang ở trạng thái "Ngừng sử dụng"**\
                                              1. Tại bước 1, Phòng TCCB chọn một danh mục loại phụ cấp đang ở trạng thái "Ngừng sử dụng".\
                                              2. Phòng TCCB chọn chức năng "Thay đổi trạng thái".\
                                              3. Hệ thống hiển thị hộp thoại xác nhận chuyển trạng thái sang "Đang sử dụng".\
                                              4. Phòng TCCB xác nhận thao tác.\
                                              5. Hệ thống cập nhật trạng thái danh mục loại phụ cấp thành "Đang sử dụng".\
                                              6. Hệ thống lưu lịch sử thay đổi và thông báo cập nhật thành công.

  Luồng sự kiện ngoại lệ (Exception Flow)     **E1: Hủy thao tác**\
                                              1. Tại bước 3, Phòng TCCB chọn "Hủy".\
                                              2. Hệ thống đóng hộp thoại xác nhận và quay lại màn hình danh sách.
  ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.19: THAY ĐỔI TRẠNG THÁI DANH MỤC LOẠI PHỤ CẤP

*Phụ trách: Nguyễn Hồng Phúc (2351170611)*  
*Kỹ thuật áp dụng: Sơ đồ chuyển trạng thái (State Transition), Bảng quyết định (Decision Table), Phân vùng tương đương (EP) yếu/mạnh, Kiểm thử dựa trên kinh nghiệm (đoán lỗi)*

*Dữ liệu chuẩn bị: dùng bảng dữ liệu chuẩn bị chung ở UC 1.17 (4 loại phụ cấp, hồ sơ CB001 dùng "Phụ cấp chức vụ", hồ sơ CB002 dùng "Phụ cấp khu vực"). Khôi phục CSDL kiểm thử trước mỗi ca, trừ các ca ghi rõ dùng kết quả của ca khác.*

**a) Phân vùng tương đương các điều kiện đầu vào**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Trạng thái hiện tại của danh mục | V1: "Đang sử dụng" (luồng chính); V2: "Ngừng sử dụng" (luồng A1) | — |
| Tình trạng sử dụng trong hồ sơ nhân sự | V3: Chưa có hồ sơ nào sử dụng; V4: Đã có hồ sơ sử dụng | — |
| Lựa chọn tại hộp thoại xác nhận | V5: Xác nhận (bước 4); V6: "Hủy" (E1) | — |
| Vai trò người dùng | V7: Phòng TCCB | N1: Vai trò khác (Phòng TCKT, Giảng viên) |

Vai trò là điều kiện tiên quyết nên không đưa vào tổ hợp; N1 được phủ riêng bởi TC_UC1.19_10. Ba biến còn lại mỗi biến 2 lớp:

→ **Yếu** = max(2, 2, 2) = **2 ca**; **Mạnh** = 2 × 2 × 2 = **8 ca**.

*Lớp tương đương yếu:*

| TT | Trạng thái | Sử dụng | Hộp thoại | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V3 | V5 | Chuyển sang "Ngừng sử dụng" | TC_UC1.19_01 |
| 2 | V2 | V4 | V6 | Đóng hộp thoại, giữ "Ngừng sử dụng" (E1) | TC_UC1.19_07 |

*Lớp tương đương mạnh* (đủ 8 ca):

| TT | Trạng thái | Sử dụng | Hộp thoại | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V3 | V5 | S1 → S2, thông báo cập nhật thành công | TC_UC1.19_01 |
| 2 | V1 | V3 | V6 | Giữ nguyên S1 (E1) | TC_UC1.19_06 |
| 3 | V1 | V4 | V5 | S1 → S2; trong hồ sơ đã dùng, loại phụ cấp được hiển thị khác | TC_UC1.19_02 |
| 4 | V1 | V4 | V6 | Giữ nguyên S1 (E1) | TC_UC1.19_06 |
| 5 | V2 | V3 | V5 | S2 → S1 (A1) | TC_UC1.19_04 |
| 6 | V2 | V3 | V6 | Giữ nguyên S2 (E1) | TC_UC1.19_07 |
| 7 | V2 | V4 | V5 | S2 → S1 (A1); hồ sơ đã dùng hiển thị lại bình thường | TC_UC1.19_05 |
| 8 | V2 | V4 | V6 | Giữ nguyên S2 (E1) | TC_UC1.19_07 |

**b) Bảng quyết định**

Điều kiện:

- **C1:** Danh mục đang ở trạng thái "Đang sử dụng".
- **C2:** Phòng TCCB xác nhận tại hộp thoại.

Hành động:

- **A1:** Cập nhật trạng thái thành "Ngừng sử dụng", lưu lịch sử thay đổi, thông báo cập nhật thành công (bước 5–6 luồng chính).
- **A2:** Cập nhật trạng thái thành "Đang sử dụng", lưu lịch sử thay đổi, thông báo cập nhật thành công (bước 5–6 luồng A1).
- **A3:** Đóng hộp thoại xác nhận, quay lại màn hình danh sách, trạng thái giữ nguyên (E1).

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1: Đang sử dụng | T | F | – |
| C2: Xác nhận | T | T | F |
| A1: Chuyển sang "Ngừng sử dụng" | X | | |
| A2: Chuyển sang "Đang sử dụng" | | X | |
| A3: Đóng hộp thoại, giữ nguyên trạng thái | | | X |
| Ca kiểm thử tương ứng | TC_UC1.19_01, TC_UC1.19_02 | TC_UC1.19_04, TC_UC1.19_05 | TC_UC1.19_06, TC_UC1.19_07 |

*Kiểm tra đầy đủ* (mỗi `–` tính ×2): R1 = 1, R2 = 1, R3 = 2¹ = 2. Tổng = 1 + 1 + 2 = 4 = 2². *Nhất quán:* không có hai cột cùng khớp một tổ hợp.

Tình trạng "đã được hồ sơ sử dụng" không làm thay đổi hành động của bảng; nó chỉ quyết định cách hiển thị trong hồ sơ theo hậu điều kiện "các loại phụ cấp được hồ sơ nhân sự đã sử dụng sẽ được hiển thị khác với các loại phụ cấp ở trạng thái 'Đang sử dụng'" (TC_UC1.19_02, TC_UC1.19_05).

**c) Sơ đồ chuyển trạng thái của danh mục loại phụ cấp (dùng chung cho UC 1.17, 1.18, 1.19)**

Khác với hệ số lương, đặc tả loại phụ cấp không chặn sửa khi đã được hồ sơ dùng (UC 1.18), nên tình trạng sử dụng không tạo ra trạng thái riêng; sơ đồ chỉ cần 3 trạng thái. Sơ đồ này tách riêng với sơ đồ hệ số lương ở UC 1.16.

Trạng thái: **S0** chưa tồn tại · **S1** Đang sử dụng · **S2** Ngừng sử dụng.  
Sự kiện: **SK1** Thêm mới (UC 1.17) · **SK2** Sửa (UC 1.18) · **SK3** Ngừng sử dụng (UC 1.19, luồng chính) · **SK4** Kích hoạt lại (UC 1.19, luồng A1) · **SK5** Chọn loại phụ cấp cho hồ sơ nhân sự (chức năng tạo/sửa hồ sơ).

```
             T1: SK1                T3: SK3 Ngừng sử dụng
     (S0) -------------> (S1) ----------------------------> (S2)
                           ^                                  |
                           +----------------------------------+
                                  T4: SK4 Kích hoạt lại

     Vòng lặp tại S1: T2 (SK2 Sửa), T5 (SK5 Chọn cho hồ sơ nhân sự).
```

| Chuyển | Từ | Sự kiện | Đến |
| :---: | :---: | :--- | :---: |
| T1 | S0 | SK1 Thêm mới | S1 |
| T2 | S1 | SK2 Sửa | S1 |
| T3 | S1 | SK3 Ngừng sử dụng | S2 |
| T4 | S2 | SK4 Kích hoạt lại | S1 |
| T5 | S1 | SK5 Chọn cho hồ sơ nhân sự | S1 |

*Bảng trạng thái* (3 trạng thái × 5 sự kiện = 15 ô; `–` là chuyển không hợp lệ):

| Trạng thái / Sự kiện | SK1 | SK2 | SK3 | SK4 | SK5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| S0 chưa tồn tại | S1 | – | – | – | – |
| S1 Đang sử dụng | – | S1 | S2 | – | S1 |
| S2 Ngừng sử dụng | – | – | – | S1 | – |

5 ô hợp lệ (T1 → T5) và 10 ô `–`. Trong đó 4 ô của S0 (SK2 → SK5) không thể kích hoạt vì bản ghi chưa tồn tại; 6 ô còn lại được kiểm thử. Với cột SK1, "thêm mới" trên trạng thái đã có nghĩa là thêm lại đúng tên của loại phụ cấp đó (theo giả định tên không trùng ở UC 1.17).

*Ca kiểm thử theo mức bao phủ:*

- **Mọi trạng thái**: TC_UC1.17_01 (S0 → S1), TC_UC1.19_01 (S1 → S2) → 2 ca đi qua đủ 3/3 trạng thái.
- **Mọi chuyển hợp lệ**: T1 — TC_UC1.17_01, T2 — TC_UC1.18_01, T3 — TC_UC1.19_01, T4 và T5 — TC_UC1.19_04 → phủ 5/5 chuyển. TC_UC1.19_09 thực hiện thêm các cặp chuyển liên tiếp T3 → T4 (qua S2) và T4 → T3 (qua S1).
- **Chuyển không hợp lệ** (6 ô):

| Trạng thái | SK1 Thêm trùng | SK2 Sửa | SK3 Ngừng | SK4 Kích hoạt lại | SK5 Chọn cho hồ sơ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S1 | TC_UC1.17_16 *(giả định)* | hợp lệ (T2) | hợp lệ (T3) | TC_UC1.19_08 | hợp lệ (T5) |
| S2 | TC_UC1.17_16 *(giả định)* | TC_UC1.18_08, TC_UC1.19_12 | TC_UC1.19_08 | hợp lệ (T4) | TC_UC1.19_03 |

Kết quả mong đợi chung cho chuyển không hợp lệ: hệ thống từ chối thao tác (hoặc không cung cấp lựa chọn đó), danh mục giữ nguyên trạng thái.

**d) Giả định**

- Đặc tả không nói loại phụ cấp "Ngừng sử dụng" được "hiển thị khác" như thế nào trong hồ sơ đã dùng; nhóm giả định hiển thị màu xám kèm nhãn "(Ngừng sử dụng)".
- Nội dung thông báo cập nhật thành công và hộp thoại không được đặc tả nguyên văn; ca kiểm thử chỉ kiểm tra hộp thoại nêu đúng trạng thái đích.
- Chức năng "Thay đổi trạng thái" luôn đưa danh mục về trạng thái đối lập.
- Khi hai người dùng thao tác đồng thời, hệ thống xác nhận theo trạng thái đích đã hiển thị trong hộp thoại, không đảo trạng thái hiện hành.

**e) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.19_01** | Ngừng sử dụng loại phụ cấp chưa được hồ sơ dùng | Chuyển trạng thái (T3), Bảng quyết định (R1), EP (V1, V3, V5) | Đăng nhập vai trò Phòng TCCB. "Phụ cấp thâm niên nhà giáo" đang sử dụng, chưa được hồ sơ dùng. | 1. Chọn "Phụ cấp thâm niên nhà giáo" trong danh sách.<br>2. Chọn "Thay đổi trạng thái".<br>3. Kiểm tra hộp thoại, xác nhận. | Bản ghi: `Phụ cấp thâm niên nhà giáo` | Hộp thoại xác nhận chuyển trạng thái sang "Ngừng sử dụng" (bước 3). Sau khi xác nhận, danh mục hiển thị "Ngừng sử dụng", thông báo cập nhật thành công; lịch sử thay đổi ghi "Đang sử dụng" → "Ngừng sử dụng", người thực hiện, thời điểm. | Positive |
| **TC_UC1.19_02** | Ngừng sử dụng loại phụ cấp đã được hồ sơ dùng | Chuyển trạng thái (T3), EP (V1, V4, V5) | "Phụ cấp chức vụ" đang sử dụng, đã được hồ sơ CB001 dùng. | 1. Chọn "Phụ cấp chức vụ", chọn "Thay đổi trạng thái", xác nhận.<br>2. Mở hồ sơ CB001, xem mục phụ cấp. | Bản ghi: `Phụ cấp chức vụ`<br>Hồ sơ: `CB001` "Nguyễn Văn An" | Danh mục chuyển sang "Ngừng sử dụng", thông báo cập nhật thành công. Hồ sơ CB001 vẫn còn "Phụ cấp chức vụ" nhưng được hiển thị khác với loại phụ cấp "Đang sử dụng" (màu xám, nhãn "(Ngừng sử dụng)" — *giả định cách hiển thị*). | Positive |
| **TC_UC1.19_03** | Loại phụ cấp "Ngừng sử dụng" không được chọn khi tạo hoặc sửa hồ sơ | Chuyển trạng thái (S2 × SK5) | "Phụ cấp độc hại" và "Phụ cấp khu vực" đang "Ngừng sử dụng"; CB002 đang dùng "Phụ cấp khu vực". | 1. Mở chức năng tạo hồ sơ nhân sự mới, mở danh sách chọn loại phụ cấp.<br>2. Mở chức năng sửa hồ sơ CB002, xem mục phụ cấp và danh sách chọn. | Hồ sơ: `CB002` "Trần Thị Bình" | Bước 1: danh sách chỉ có "Phụ cấp chức vụ" và "Phụ cấp thâm niên nhà giáo". Bước 2: CB002 vẫn hiển thị "Phụ cấp khu vực" đang gắn (hiển thị khác loại đang sử dụng), nhưng danh sách để chọn thêm không có "Phụ cấp độc hại" và "Phụ cấp khu vực". | Negative |
| **TC_UC1.19_04** | Kích hoạt lại loại phụ cấp rồi chọn cho hồ sơ | Chuyển trạng thái (T4, T5), Bảng quyết định (R2), EP (V2, V3, V5) | "Phụ cấp độc hại" ở trạng thái "Ngừng sử dụng", chưa được hồ sơ dùng. | 1. Chọn "Phụ cấp độc hại", chọn "Thay đổi trạng thái".<br>2. Kiểm tra hộp thoại, xác nhận.<br>3. Mở hồ sơ CB003, thêm "Phụ cấp độc hại", lưu hồ sơ. | Bản ghi: `Phụ cấp độc hại`<br>Hồ sơ: `CB003` "Lê Văn Cường" | Hộp thoại xác nhận chuyển sang "Đang sử dụng" (A1 bước 3). Danh mục chuyển thành "Đang sử dụng", thông báo cập nhật thành công, lịch sử ghi nhận. Ở bước 3, "Phụ cấp độc hại" có trong danh sách chọn và hồ sơ CB003 lưu thành công; danh mục vẫn "Đang sử dụng". | Positive |
| **TC_UC1.19_05** | Kích hoạt lại loại phụ cấp đã được hồ sơ dùng | Chuyển trạng thái (T4), EP (V2, V4, V5) | "Phụ cấp khu vực" ở trạng thái "Ngừng sử dụng", đã được hồ sơ CB002 dùng. | 1. Chọn "Phụ cấp khu vực", chọn "Thay đổi trạng thái", xác nhận.<br>2. Mở hồ sơ CB002, xem mục phụ cấp. | Bản ghi: `Phụ cấp khu vực`<br>Hồ sơ: `CB002` | Danh mục chuyển thành "Đang sử dụng", thông báo cập nhật thành công. Trong hồ sơ CB002, "Phụ cấp khu vực" hiển thị như các loại phụ cấp đang sử dụng (không còn hiển thị khác). | Positive |
| **TC_UC1.19_06** | Hủy tại hộp thoại khi chuyển sang "Ngừng sử dụng" | Ca sử dụng – luồng E1, Bảng quyết định (R3), EP (V1, V6) | "Phụ cấp thâm niên nhà giáo" và "Phụ cấp chức vụ" đang sử dụng. | 1. Chọn danh mục, chọn "Thay đổi trạng thái".<br>2. Tại hộp thoại, chọn "Hủy". | Lần 1: `Phụ cấp thâm niên nhà giáo`<br>Lần 2: `Phụ cấp chức vụ` | Hệ thống đóng hộp thoại xác nhận và quay lại màn hình danh sách (E1). Cả hai vẫn "Đang sử dụng"; lịch sử không có dòng mới; hồ sơ CB001 hiển thị bình thường. | Negative |
| **TC_UC1.19_07** | Hủy tại hộp thoại khi kích hoạt lại | Ca sử dụng – luồng E1 trong A1, Bảng quyết định (R3), EP (V2, V6) | "Phụ cấp độc hại" và "Phụ cấp khu vực" đang "Ngừng sử dụng". | 1. Chọn danh mục, chọn "Thay đổi trạng thái".<br>2. Tại hộp thoại, chọn "Hủy". | Lần 1: `Phụ cấp độc hại`<br>Lần 2: `Phụ cấp khu vực` | Hệ thống đóng hộp thoại và quay lại danh sách (E1). Cả hai vẫn "Ngừng sử dụng" và vẫn không có trong danh sách chọn của hồ sơ nhân sự. | Negative |
| **TC_UC1.19_08** | Hộp thoại chỉ đề xuất trạng thái đối lập | Chuyển trạng thái (S1 × SK4, S2 × SK3) | Dữ liệu chuẩn bị ban đầu. | 1. Chọn danh mục, chọn "Thay đổi trạng thái".<br>2. Quan sát trạng thái đích trong hộp thoại, rồi chọn "Hủy". | Lần 1: `Phụ cấp chức vụ` (S1)<br>Lần 2: `Phụ cấp độc hại` (S2) | Lần 1: hộp thoại chỉ đề xuất "Ngừng sử dụng", không có cách "kích hoạt lại" danh mục đang dùng. Lần 2: hộp thoại chỉ đề xuất "Đang sử dụng", không có cách "ngừng sử dụng" lần nữa. Không danh mục nào đổi trạng thái. | Negative |
| **TC_UC1.19_09** | Ngừng, kích hoạt lại rồi ngừng liên tiếp, kiểm tra lịch sử | Chuyển trạng thái (cặp T3 → T4 và T4 → T3) | "Phụ cấp thâm niên nhà giáo" ở S1. | 1. Đổi sang "Ngừng sử dụng", xác nhận.<br>2. Đổi lại sang "Đang sử dụng", xác nhận.<br>3. Đổi tiếp sang "Ngừng sử dụng", xác nhận.<br>4. Xem lịch sử thay đổi. | Bản ghi: `Phụ cấp thâm niên nhà giáo` | Mỗi bước đều thông báo cập nhật thành công, trạng thái lần lượt là Ngừng sử dụng, Đang sử dụng, Ngừng sử dụng. Lịch sử có đúng 3 dòng theo thứ tự thời gian. Tên, Mô tả, Cách tính không đổi. | Positive |
| **TC_UC1.19_10** | Người dùng không có quyền thay đổi trạng thái | EP (N1), Đoán lỗi (phân quyền) | Đăng nhập vai trò Phòng TCKT (lần 1) và Giảng viên (lần 2). | 1. Mở danh sách danh mục loại phụ cấp.<br>2. Tìm chức năng "Thay đổi trạng thái" của "Phụ cấp chức vụ".<br>3. Gửi trực tiếp yêu cầu đổi trạng thái qua URL/API. | Tài khoản: vai trò `Phòng TCKT`, `Giảng viên`<br>Bản ghi: `Phụ cấp chức vụ` | Không hiển thị chức năng "Thay đổi trạng thái"; yêu cầu gửi trực tiếp bị từ chối với thông báo không có quyền *(giả định nội dung)*. "Phụ cấp chức vụ" vẫn "Đang sử dụng". | Negative / Security |
| **TC_UC1.19_11** | Nhấn xác nhận hai lần liên tiếp | Đoán lỗi | "Phụ cấp thâm niên nhà giáo" ở S1. | 1. Chọn danh mục, chọn "Thay đổi trạng thái".<br>2. Nhấn nút xác nhận hai lần rất nhanh. | Bản ghi: `Phụ cấp thâm niên nhà giáo` | Danh mục chỉ chuyển một lần sang "Ngừng sử dụng" (không bị đảo ngược về "Đang sử dụng"). Lịch sử có đúng 1 dòng mới. | Negative |
| **TC_UC1.19_12** | Sửa danh mục ngay sau khi chuyển sang "Ngừng sử dụng" | Chuyển trạng thái (S2 × SK2) | Dùng kết quả TC_UC1.19_01 ("Phụ cấp thâm niên nhà giáo" ở S2). | 1. Chọn "Phụ cấp thâm niên nhà giáo" trong danh sách.<br>2. Chọn "Sửa". | Bản ghi: `Phụ cấp thâm niên nhà giáo` | Nút "Sửa" bị vô hiệu hóa hoặc hiển thị "Không thể chỉnh sửa danh mục đã ngừng sử dụng." (E2 của UC 1.18). Danh sách cập nhật ngay trạng thái mới, không cần tải lại trang *(giả định)*. | Negative |
| **TC_UC1.19_13** | Hai người dùng cùng đổi trạng thái một danh mục | Đoán lỗi (đồng thời) | Hai phiên Phòng TCCB. "Phụ cấp chức vụ" ở S1. | 1. Phiên A chọn "Phụ cấp chức vụ", chọn "Thay đổi trạng thái", để hộp thoại mở.<br>2. Phiên B đổi "Phụ cấp chức vụ" sang "Ngừng sử dụng" và xác nhận.<br>3. Phiên A nhấn xác nhận. | Bản ghi: `Phụ cấp chức vụ` | *(Giả định mục d.)* Danh mục vẫn "Ngừng sử dụng", không bị đảo về "Đang sử dụng"; phiên A nhận thông báo trạng thái đã thay đổi và danh sách được tải lại. Lịch sử chỉ có 1 dòng từ phiên B. | Negative |

**1.20. Use Case: Thêm mới danh mục loại hợp đồng**

+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Thêm mới danh mục loại hợp đồng                                                                                                                              |
+===========================================+==============================================================================================================================================================+
| Tác nhân chính                            | Phòng TCCB                                                                                                                                                   |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Phòng TCCB cấu hình loại hợp đồng theo quy định nhà nước phục vụ cho việc quản lý và nhập liệu hợp đồng nhân sự.                                             |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                     |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Tại màn hình danh sách danh mục loại hợp đồng, Phòng TCCB chọn chức năng "Thêm".                                                                             |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đăng nhập với vai trò Phòng TCCB.                                                                                                                 |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Thiết lập loại hợp đồng thành công                                                                                                                           |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Loại hợp đồng không được cập nhật mới trong CSDL                                                                                                             |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Phòng TCCB truy cập chức năng thêm loại hợp đồng.\                                                                                                       |
|                                           | 2. Hệ thống hiển thị các trường thông tin (Tên loại hợp đồng, Số tháng tối thiểu, Số tháng tối đa, Số lần gia hạn tối đa, thời gian theo ngày chờ gia hạn).\ |
|                                           | 3. Phòng TCCB nhập đầy đủ thông tin\                                                                                                                         |
|                                           | 4. Phòng TCCB xác nhận lưu thông tin\                                                                                                                        |
|                                           | 5. Hệ thống kiểm tra dữ liệu hợp lệ\                                                                                                                         |
|                                           | 6. Hệ thống lưu thông tin thành công\                                                                                                                        |
|                                           | 7. Hệ thống lưu lịch sử thay đổi và thông báo thêm thành công.                                                                                               |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có                                                                                                                                                     |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Dữ liệu lưu không hợp lệ**\                                                                                                                            |
|                                           | 1. Tại bước 5, Hệ thống validate phát hiện lỗi:\                                                                                                             |
|                                           | • Số tháng, số lần gia hạn, thời gian chờ gia hạn phải là số nguyên\                                                                                         |
|                                           | • Thông tin bắt buộc đầy đủ\                                                                                                                                 |
|                                           | • Hệ thống báo lỗi\                                                                                                                                          |
|                                           | • Dữ liệu không được lưu                                                                                                                                     |
|                                           |                                                                                                                                                              |
|                                           | **E2: Phòng TCCB hủy thao tác**\                                                                                                                             |
|                                           | 1. Tại bước 2, Phòng TCCB nhấn "Hủy"\                                                                                                                        |
|                                           | 2. Hệ thống quay lại màn hình danh sách loại hợp đồng                                                                                                        |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------+

### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.20: THÊM MỚI DANH MỤC LOẠI HỢP ĐỒNG

*Phụ trách: Ngô Đức Nam Khánh (2351060452)*  
*Kỹ thuật áp dụng: Phân vùng tương đương (EP) yếu/mạnh, Phân tích giá trị biên (BVA) biên thường 4n + 1 và biên mạnh 6n, Giá trị đặc biệt, Kiểm thử dựa trên kinh nghiệm (đoán lỗi)*

*Dữ liệu chuẩn bị dùng chung cho UC 1.20, 1.21, 1.22, 1.25 (khôi phục CSDL kiểm thử trước mỗi ca, trừ các ca ghi rõ dùng kết quả của ca khác):*

| Mã | Tên loại hợp đồng | Số tháng tối thiểu | Số tháng tối đa | Số lần gia hạn tối đa | Thời gian chờ gia hạn (ngày) | Trạng thái |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| L1 | Hợp đồng xác định thời hạn | 12 | 36 | 1 | 30 | Đang sử dụng |
| L2 | Hợp đồng ngắn hạn | 1 | 11 | 2 | 15 | Đang sử dụng |
| L3 | Hợp đồng thời vụ | 1 | 6 | 0 | 7 | Ngừng sử dụng |

*Ngày hiện tại của hệ thống khi chạy kiểm thử: D = 25/09/2026.*

*Quy ước cột "Kỹ thuật": EP – phân vùng tương đương; BVA – phân tích giá trị biên; "Đoán lỗi" – kiểm thử dựa trên kinh nghiệm; "Ca sử dụng" – kiểm thử theo các luồng của use case.*

**a) Phân vùng tương đương các điều kiện đầu vào**

Ký hiệu các biến số: X1 = Số tháng tối thiểu, X2 = Số tháng tối đa, X3 = Số lần gia hạn tối đa, X4 = Thời gian chờ gia hạn (ngày). Miền giá trị hợp lệ lấy theo mục (d) Giả định.

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Tên loại hợp đồng (bắt buộc) | V1: Có nhập, chưa trùng tên loại hợp đồng đã có | N1: Để trống; N2: Chỉ gồm khoảng trắng; N3: Trùng tên loại hợp đồng đã có *(giả định)* |
| X1 – Số tháng tối thiểu (bắt buộc, số nguyên) | V2: Số nguyên, 1 ≤ X1 ≤ X2 | N4: Để trống; N5: Không phải số nguyên (chữ, số thập phân); N6: Số nguyên ngoài miền (X1 < 1 hoặc X1 > X2) |
| X2 – Số tháng tối đa (bắt buộc, số nguyên) | V3: Số nguyên, X1 ≤ X2 ≤ 36 | N7: Để trống; N8: Không phải số nguyên; N9: Số nguyên ngoài miền (X2 < X1 hoặc X2 > 36) |
| X3 – Số lần gia hạn tối đa (bắt buộc, số nguyên) | V4: Số nguyên, 0 ≤ X3 ≤ 5 | N10: Để trống; N11: Không phải số nguyên; N12: Số nguyên ngoài miền (X3 < 0 hoặc X3 > 5) |
| X4 – Thời gian chờ gia hạn (bắt buộc, số nguyên) | V5: Số nguyên, 1 ≤ X4 ≤ 90 | N13: Để trống; N14: Không phải số nguyên; N15: Số nguyên ngoài miền (X4 < 1 hoặc X4 > 90) |
| Thao tác tại biểu mẫu | V6: Nhấn "Lưu" | V7: Nhấn "Hủy" (luồng E2 — hợp lệ nhưng không lưu) |
| Vai trò người dùng | V8: Phòng TCCB | N16: Vai trò khác (Phòng TCKT, Giảng viên) |

Số ca **yếu** = số lớp lớn nhất của các miền, số ca **mạnh** = tích số lớp của các miền. Xét 5 trường của biểu mẫu:

| Biến | Các lớp | Số lớp |
| :--- | :--- | :---: |
| Tên loại hợp đồng | V1, N1, N2, N3 | 4 |
| X1 – Số tháng tối thiểu | V2, N4, N5, N6 | 4 |
| X2 – Số tháng tối đa | V3, N7, N8, N9 | 4 |
| X3 – Số lần gia hạn tối đa | V4, N10, N11, N12 | 4 |
| X4 – Thời gian chờ gia hạn | V5, N13, N14, N15 | 4 |

→ **Yếu** = max(4, 4, 4, 4, 4) = **4 ca**; **Mạnh** = 4 × 4 × 4 × 4 × 4 = 4⁵ = **1024 ca**.

Thao tác (Lưu/Hủy) và vai trò người dùng không đưa vào tổ hợp: "Hủy" xảy ra ở bước 2, trước khi dữ liệu được kiểm tra; vai trò là điều kiện tiên quyết. Hai điều kiện này được phủ riêng bởi TC_UC1.20_16 và TC_UC1.20_17.

*Lớp tương đương yếu* (ghép theo đường chéo, lớp nào hết thì quay vòng):

| TT | Tên | X1 | X2 | X3 | X4 | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V2 | V3 | V4 | V5 | Thêm mới thành công | TC_UC1.20_01 |
| 2 | N1 | N4 | N7 | N10 | N13 | E1 — thiếu thông tin bắt buộc | TC_UC1.20_10, TC_UC1.20_13 |
| 3 | N2 | N5 | N8 | N11 | N14 | E1 — tên rỗng, các trường số không phải số nguyên | TC_UC1.20_11, TC_UC1.20_14 |
| 4 | N3 | N6 | N9 | N12 | N15 | E1 — tên trùng, các trường số ngoài miền *(giả định)* | TC_UC1.20_12, TC_UC1.20_03, 05, 07, 09 |

*Lớp tương đương mạnh* (1024 ca; Tên đổi chậm nhất, X4 đổi nhanh nhất):

| TT | Tên | X1 | X2 | X3 | X4 | Kết quả mong đợi |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | V1 | V2 | V3 | V4 | V5 | Thêm mới thành công |
| 2 | V1 | V2 | V3 | V4 | N13 | E1 |
| 3 | V1 | V2 | V3 | V4 | N14 | E1 |
| 4 | V1 | V2 | V3 | V4 | N15 | E1 *(giả định)* |
| 5 | V1 | V2 | V3 | N10 | V5 | E1 |
| 6 | V1 | V2 | V3 | N10 | N13 | E1 |
| 7 | V1 | V2 | V3 | N10 | N14 | E1 |
| 8 | V1 | V2 | V3 | N10 | N15 | E1 |
| … | … | … | … | … | … | … |
| 1024 | N3 | N6 | N9 | N12 | N15 | E1 |

Chỉ ca 1 thêm mới thành công; 1023 ca còn lại đều rơi vào E1 (dữ liệu không được lưu). Mọi vi phạm dẫn đến cùng một luồng E1 nên số ca mạnh không đem lại thêm thông tin về hành vi; bảng chi tiết bên dưới chỉ lấy ca hợp lệ và **mỗi lớp không hợp lệ một ca riêng**.

*Nhận xét:* ở bảng yếu, dòng 2 → 4 ghép nhiều lớp không hợp lệ trong một ca nên lỗi của trường này có thể **che** lỗi của trường khác (ví dụ hệ thống chỉ kiểm tra trường bắt buộc rồi dừng). Vì vậy TC_UC1.20_03 → 14 tách riêng từng lớp không hợp lệ.

**b) Phân tích giá trị biên cho 4 trường số**

Có n = 4 biến: biên thường cần 4n + 1 = **17** ca (mỗi biến chạy qua min, min+, max-, max, các biến khác ở nom, cộng 1 ca nom của tất cả), biên mạnh cần 6n = **24** ca (mỗi biến chạy qua min-, min, min+, max-, max, max+, các biến khác ở nom). 16 điểm min, min+, max-, max dùng chung cho hai bảng, nên tổng số điểm kiểm thử khác nhau là 17 + 8 = **25**.

X1 và X2 **phụ thuộc nhau** (X1 ≤ X2): biên trên của X1 là giá trị X2 đang có, biên dưới của X2 là giá trị X1 đang có. Với nom X2 = 24, miền của X1 là [1, 24]; với nom X1 = 12, miền của X2 là [12, 36]. Cách này kiểm tra được cả biên tuyệt đối (X1 ≥ 1, X2 ≤ 36) lẫn biên quan hệ (X1 ≤ X2). Đây cũng là hạn chế của phân tích giá trị biên khi các biến không độc lập, nên nhóm ghi rõ cách chọn miền.

Giá trị nom: X1 = 12, X2 = 24, X3 = 2, X4 = 45.

| TT | X1 | X2 | X3 | X4 | Loại giá trị | Thuộc bảng | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :---: | :--- | :--- | :--- | :--- |
| 1 | 12 | 24 | 2 | 45 | nom – nom – nom – nom | 4n + 1 | Chấp nhận | TC_UC1.20_01 |
| 2 | X1(min-) = 0 | 24 | 2 | 45 | dưới biên dưới X1 | 6n | E1 *(giả định)* | TC_UC1.20_03 |
| 3 | X1(min) = 1 | 24 | 2 | 45 | biên dưới X1 | 4n + 1, 6n | Chấp nhận | TC_UC1.20_02 |
| 4 | X1(min+) = 2 | 24 | 2 | 45 | cạnh biên dưới X1 | 4n + 1, 6n | Chấp nhận | TC_UC1.20_02 |
| 5 | X1(max-) = 23 | 24 | 2 | 45 | cạnh biên trên X1 | 4n + 1, 6n | Chấp nhận | TC_UC1.20_02 |
| 6 | X1(max) = 24 | 24 | 2 | 45 | biên trên X1 (X1 = X2) | 4n + 1, 6n | Chấp nhận | TC_UC1.20_02 |
| 7 | X1(max+) = 25 | 24 | 2 | 45 | trên biên trên X1 (X1 > X2) | 6n | E1 *(giả định)* | TC_UC1.20_03 |
| 8 | 12 | X2(min-) = 11 | 2 | 45 | dưới biên dưới X2 (X2 < X1) | 6n | E1 *(giả định)* | TC_UC1.20_05 |
| 9 | 12 | X2(min) = 12 | 2 | 45 | biên dưới X2 (X2 = X1) | 4n + 1, 6n | Chấp nhận | TC_UC1.20_04 |
| 10 | 12 | X2(min+) = 13 | 2 | 45 | cạnh biên dưới X2 | 4n + 1, 6n | Chấp nhận | TC_UC1.20_04 |
| 11 | 12 | X2(max-) = 35 | 2 | 45 | cạnh biên trên X2 | 4n + 1, 6n | Chấp nhận | TC_UC1.20_04 |
| 12 | 12 | X2(max) = 36 | 2 | 45 | biên trên X2 | 4n + 1, 6n | Chấp nhận | TC_UC1.20_04 |
| 13 | 12 | X2(max+) = 37 | 2 | 45 | trên biên trên X2 | 6n | E1 *(giả định)* | TC_UC1.20_05 |
| 14 | 12 | 24 | X3(min-) = -1 | 45 | dưới biên dưới X3 | 6n | E1 *(giả định)* | TC_UC1.20_07 |
| 15 | 12 | 24 | X3(min) = 0 | 45 | biên dưới X3 | 4n + 1, 6n | Chấp nhận | TC_UC1.20_06 |
| 16 | 12 | 24 | X3(min+) = 1 | 45 | cạnh biên dưới X3 | 4n + 1, 6n | Chấp nhận | TC_UC1.20_06 |
| 17 | 12 | 24 | X3(max-) = 4 | 45 | cạnh biên trên X3 | 4n + 1, 6n | Chấp nhận | TC_UC1.20_06 |
| 18 | 12 | 24 | X3(max) = 5 | 45 | biên trên X3 | 4n + 1, 6n | Chấp nhận | TC_UC1.20_06 |
| 19 | 12 | 24 | X3(max+) = 6 | 45 | trên biên trên X3 | 6n | E1 *(giả định)* | TC_UC1.20_07 |
| 20 | 12 | 24 | 2 | X4(min-) = 0 | dưới biên dưới X4 | 6n | E1 *(giả định)* | TC_UC1.20_09 |
| 21 | 12 | 24 | 2 | X4(min) = 1 | biên dưới X4 | 4n + 1, 6n | Chấp nhận | TC_UC1.20_08 |
| 22 | 12 | 24 | 2 | X4(min+) = 2 | cạnh biên dưới X4 | 4n + 1, 6n | Chấp nhận | TC_UC1.20_08 |
| 23 | 12 | 24 | 2 | X4(max-) = 89 | cạnh biên trên X4 | 4n + 1, 6n | Chấp nhận | TC_UC1.20_08 |
| 24 | 12 | 24 | 2 | X4(max) = 90 | biên trên X4 | 4n + 1, 6n | Chấp nhận | TC_UC1.20_08 |
| 25 | 12 | 24 | 2 | X4(max+) = 91 | trên biên trên X4 | 6n | E1 *(giả định)* | TC_UC1.20_09 |

Kiểm tra số lượng: dòng 1 và 16 dòng "4n + 1, 6n" cho 1 + 16 = 17 = 4 × 4 + 1 ca biên thường; 16 dòng đó cùng 8 dòng "6n" cho 24 = 6 × 4 ca biên mạnh.

*Giá trị đặc biệt* (cho các trường số):

| Giá trị | Ý nghĩa | Kết quả mong đợi | Ca kiểm thử |
| :--- | :--- | :--- | :--- |
| `12.5`, `12,5` | Số thập phân (dấu chấm và dấu phẩy) | E1 — phải là số nguyên | TC_UC1.20_14 |
| `mười hai`, `12a` | Chữ hoặc lẫn chữ | E1 — phải là số nguyên | TC_UC1.20_14 |
| `012` | Số có số 0 đứng đầu | Chấp nhận, lưu thành `12` *(giả định)* | TC_UC1.20_15 |
| `" 12 "` | Có khoảng trắng đầu/cuối | Chấp nhận, lưu thành `12` *(giả định)* | TC_UC1.20_15 |
| `99999999999` | Số rất lớn, vượt kiểu số nguyên 32 bit | E1, không phát sinh lỗi hệ thống *(giả định)* | TC_UC1.20_15 |

**c) Các kỹ thuật không áp dụng**

- *Bảng quyết định:* mọi vi phạm (thiếu trường, sai kiểu, ngoài miền) đều dẫn tới cùng một hành động E1, còn tất cả hợp lệ thì lưu. Bảng chỉ có 2 hành động và thu gọn về dạng "tất cả T → lưu, có một F → E1", không cho thêm thông tin so với bảng EP. Bảng quyết định cho quy tắc ký hợp đồng được lập ở UC 1.25.
- *Chuyển trạng thái:* sự kiện "Thêm mới" (S0 chưa tồn tại → S1 Đang sử dụng) nằm trong sơ đồ trạng thái danh mục loại hợp đồng ở UC 1.22, mục (c).

**d) Giả định**

- Đặc tả chỉ yêu cầu các trường số là số nguyên và đủ thông tin bắt buộc, không quy định miền giá trị. Nhóm giả định: 1 ≤ X1 ≤ X2 ≤ 36 (theo mức thời hạn tối đa 36 tháng của hợp đồng xác định thời hạn), 0 ≤ X3 ≤ 5, 1 ≤ X4 ≤ 90. Các ca vi phạm miền ghi *(giả định)* ở kết quả mong đợi.
- Tất cả 5 trường đều bắt buộc (bước 3: "nhập đầy đủ thông tin").
- Tên loại hợp đồng không được trùng (so sánh không phân biệt hoa/thường, bỏ khoảng trắng đầu/cuối); tên chỉ gồm khoảng trắng được coi là rỗng.
- Đặc tả chỉ ghi "Hệ thống báo lỗi", không có nội dung thông báo cụ thể; kết quả mong đợi của E1 là: hiển thị thông báo lỗi tại trường vi phạm và dữ liệu không được lưu.
- Loại hợp đồng mới tạo có trạng thái mặc định "Đang sử dụng".

**e) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.20_01** | Thêm mới loại hợp đồng với dữ liệu hợp lệ (giá trị nom) | EP (V1 → V6, V8), BVA (nom) | Đăng nhập vai trò Phòng TCCB. Chưa có loại hợp đồng tên "Hợp đồng làm việc có thời hạn". | 1. Vào màn hình danh sách danh mục loại hợp đồng.<br>2. Chọn "Thêm".<br>3. Nhập đầy đủ 5 trường.<br>4. Nhấn "Lưu". | Tên: `Hợp đồng làm việc có thời hạn`<br>X1: `12`<br>X2: `24`<br>X3: `2`<br>X4: `45` | Thông báo thêm thành công. Danh sách có loại hợp đồng mới với đúng 5 giá trị đã nhập, trạng thái "Đang sử dụng" *(giả định)*. Lịch sử thay đổi ghi nhận thao tác thêm mới. Loại hợp đồng này xuất hiện trong danh sách chọn "Loại hợp đồng" của UC 1.25. | Positive |
| **TC_UC1.20_02** | Số tháng tối thiểu tại các giá trị biên hợp lệ | BVA (X1: min, min+, max-, max) | Như TC_UC1.20_01. | 1. Chọn "Thêm".<br>2. Nhập X1 theo từng lần, các trường khác ở nom.<br>3. Nhấn "Lưu" (khôi phục dữ liệu giữa các lần). | X2 = `24`, X3 = `2`, X4 = `45`<br>Lần 1: Tên `Loại HĐ BVA 01`, X1 = `1`<br>Lần 2: Tên `Loại HĐ BVA 02`, X1 = `2`<br>Lần 3: Tên `Loại HĐ BVA 03`, X1 = `23`<br>Lần 4: Tên `Loại HĐ BVA 04`, X1 = `24` | Cả 4 lần đều lưu thành công. Lần 4 cho thấy X1 = X2 được chấp nhận. | Positive |
| **TC_UC1.20_03** | Số tháng tối thiểu ngay ngoài biên | BVA (X1: min-, max+), EP (N6) | Như TC_UC1.20_01. | 1. Chọn "Thêm".<br>2. Nhập X1 theo từng lần, các trường khác ở nom.<br>3. Nhấn "Lưu". | X2 = `24`, X3 = `2`, X4 = `45`<br>Lần 1: Tên `Loại HĐ BVA 05`, X1 = `0`<br>Lần 2: Tên `Loại HĐ BVA 06`, X1 = `25` (lớn hơn X2) | *(Giả định: miền 1 ≤ X1 ≤ X2.)* Mỗi lần hệ thống báo lỗi tại trường Số tháng tối thiểu, dữ liệu không được lưu (E1). Không có loại hợp đồng mới trong danh sách. | Negative |
| **TC_UC1.20_04** | Số tháng tối đa tại các giá trị biên hợp lệ | BVA (X2: min, min+, max-, max) | Như TC_UC1.20_01. | 1. Chọn "Thêm".<br>2. Nhập X2 theo từng lần, các trường khác ở nom.<br>3. Nhấn "Lưu" (khôi phục dữ liệu giữa các lần). | X1 = `12`, X3 = `2`, X4 = `45`<br>Lần 1: Tên `Loại HĐ BVA 07`, X2 = `12`<br>Lần 2: Tên `Loại HĐ BVA 08`, X2 = `13`<br>Lần 3: Tên `Loại HĐ BVA 09`, X2 = `35`<br>Lần 4: Tên `Loại HĐ BVA 10`, X2 = `36` | Cả 4 lần đều lưu thành công. Lần 1 cho thấy X2 = X1 được chấp nhận. | Positive |
| **TC_UC1.20_05** | Số tháng tối đa ngay ngoài biên | BVA (X2: min-, max+), EP (N9) | Như TC_UC1.20_01. | 1. Chọn "Thêm".<br>2. Nhập X2 theo từng lần, các trường khác ở nom.<br>3. Nhấn "Lưu". | X1 = `12`, X3 = `2`, X4 = `45`<br>Lần 1: Tên `Loại HĐ BVA 11`, X2 = `11` (nhỏ hơn X1)<br>Lần 2: Tên `Loại HĐ BVA 12`, X2 = `37` | *(Giả định: miền X1 ≤ X2 ≤ 36.)* Mỗi lần hệ thống báo lỗi tại trường Số tháng tối đa, dữ liệu không được lưu (E1). | Negative |
| **TC_UC1.20_06** | Số lần gia hạn tối đa tại các giá trị biên hợp lệ | BVA (X3: min, min+, max-, max) | Như TC_UC1.20_01. | 1. Chọn "Thêm".<br>2. Nhập X3 theo từng lần, các trường khác ở nom.<br>3. Nhấn "Lưu" (khôi phục dữ liệu giữa các lần). | X1 = `12`, X2 = `24`, X4 = `45`<br>Lần 1: Tên `Loại HĐ BVA 13`, X3 = `0`<br>Lần 2: Tên `Loại HĐ BVA 14`, X3 = `1`<br>Lần 3: Tên `Loại HĐ BVA 15`, X3 = `4`<br>Lần 4: Tên `Loại HĐ BVA 16`, X3 = `5` | Cả 4 lần đều lưu thành công. Lần 1 cho thấy loại hợp đồng không cho gia hạn (X3 = 0) được chấp nhận. | Positive |
| **TC_UC1.20_07** | Số lần gia hạn tối đa ngay ngoài biên | BVA (X3: min-, max+), EP (N12) | Như TC_UC1.20_01. | 1. Chọn "Thêm".<br>2. Nhập X3 theo từng lần, các trường khác ở nom.<br>3. Nhấn "Lưu". | X1 = `12`, X2 = `24`, X4 = `45`<br>Lần 1: Tên `Loại HĐ BVA 17`, X3 = `-1`<br>Lần 2: Tên `Loại HĐ BVA 18`, X3 = `6` | *(Giả định: miền 0 ≤ X3 ≤ 5.)* Mỗi lần hệ thống báo lỗi tại trường Số lần gia hạn tối đa, dữ liệu không được lưu (E1). | Negative |
| **TC_UC1.20_08** | Thời gian chờ gia hạn tại các giá trị biên hợp lệ | BVA (X4: min, min+, max-, max) | Như TC_UC1.20_01. | 1. Chọn "Thêm".<br>2. Nhập X4 theo từng lần, các trường khác ở nom.<br>3. Nhấn "Lưu" (khôi phục dữ liệu giữa các lần). | X1 = `12`, X2 = `24`, X3 = `2`<br>Lần 1: Tên `Loại HĐ BVA 19`, X4 = `1`<br>Lần 2: Tên `Loại HĐ BVA 20`, X4 = `2`<br>Lần 3: Tên `Loại HĐ BVA 21`, X4 = `89`<br>Lần 4: Tên `Loại HĐ BVA 22`, X4 = `90` | Cả 4 lần đều lưu thành công. | Positive |
| **TC_UC1.20_09** | Thời gian chờ gia hạn ngay ngoài biên | BVA (X4: min-, max+), EP (N15) | Như TC_UC1.20_01. | 1. Chọn "Thêm".<br>2. Nhập X4 theo từng lần, các trường khác ở nom.<br>3. Nhấn "Lưu". | X1 = `12`, X2 = `24`, X3 = `2`<br>Lần 1: Tên `Loại HĐ BVA 23`, X4 = `0`<br>Lần 2: Tên `Loại HĐ BVA 24`, X4 = `91` | *(Giả định: miền 1 ≤ X4 ≤ 90.)* Mỗi lần hệ thống báo lỗi tại trường Thời gian chờ gia hạn, dữ liệu không được lưu (E1). | Negative |
| **TC_UC1.20_10** | Bỏ trống Tên loại hợp đồng | EP (N1), Ca sử dụng – luồng E1 | Như TC_UC1.20_01. | 1. Chọn "Thêm".<br>2. Để trống Tên, nhập 4 trường số hợp lệ.<br>3. Nhấn "Lưu". | Tên: *(trống)*<br>X1 = `12`, X2 = `24`, X3 = `2`, X4 = `45` | Hệ thống báo lỗi thiếu thông tin bắt buộc tại trường Tên loại hợp đồng, dữ liệu không được lưu (E1). | Negative |
| **TC_UC1.20_11** | Tên loại hợp đồng chỉ gồm khoảng trắng | Đoán lỗi (N2) | Như TC_UC1.20_01. | 1. Chọn "Thêm".<br>2. Nhập Tên chỉ gồm dấu cách, 4 trường số hợp lệ.<br>3. Nhấn "Lưu". | Tên: `"     "`<br>X1 = `12`, X2 = `24`, X3 = `2`, X4 = `45` | *(Giả định: tên chỉ gồm khoảng trắng được coi là rỗng.)* Hệ thống báo lỗi thiếu thông tin bắt buộc, dữ liệu không được lưu (E1). | Negative |
| **TC_UC1.20_12** | Tên loại hợp đồng trùng với loại đã có | EP (N3), đoán lỗi | Đã có loại L1 "Hợp đồng xác định thời hạn". | 1. Chọn "Thêm".<br>2. Nhập tên trùng theo từng lần, 4 trường số hợp lệ.<br>3. Nhấn "Lưu". | Lần 1: `Hợp đồng xác định thời hạn`<br>Lần 2: `hợp đồng xác định thời hạn`<br>Lần 3: `" Hợp đồng xác định thời hạn "`<br>X1 = `12`, X2 = `24`, X3 = `2`, X4 = `45` | *(Giả định: tên loại hợp đồng là duy nhất.)* Mỗi lần hệ thống báo lỗi tên đã tồn tại, dữ liệu không được lưu. Danh sách vẫn chỉ có một loại "Hợp đồng xác định thời hạn". | Negative |
| **TC_UC1.20_13** | Bỏ trống từng trường số | EP (N4, N7, N10, N13), Ca sử dụng – luồng E1 | Như TC_UC1.20_01. | 1. Chọn "Thêm".<br>2. Mỗi lần để trống một trường số, các trường khác hợp lệ.<br>3. Nhấn "Lưu". | Tên: `Loại HĐ thiếu trường`<br>Lần 1: X1 trống<br>Lần 2: X2 trống<br>Lần 3: X3 trống<br>Lần 4: X4 trống | Mỗi lần hệ thống báo lỗi thiếu thông tin bắt buộc tại đúng trường bị trống, dữ liệu không được lưu (E1). | Negative |
| **TC_UC1.20_14** | Nhập giá trị không phải số nguyên vào từng trường số | EP (N5, N8, N11, N14), Giá trị đặc biệt, Ca sử dụng – luồng E1 | Như TC_UC1.20_01. | 1. Chọn "Thêm".<br>2. Mỗi lần nhập giá trị sai kiểu vào một trường số, các trường khác hợp lệ.<br>3. Nhấn "Lưu". | Tên: `Loại HĐ sai kiểu`<br>Lần 1: X1 = `12.5`<br>Lần 2: X2 = `mười hai`<br>Lần 3: X3 = `1,5`<br>Lần 4: X4 = `30a` | Mỗi lần hệ thống báo lỗi trường tương ứng phải là số nguyên, dữ liệu không được lưu (E1). | Negative |
| **TC_UC1.20_15** | Trường số có định dạng đặc biệt | Giá trị đặc biệt, đoán lỗi | Như TC_UC1.20_01. | 1. Chọn "Thêm".<br>2. Nhập X1 theo từng lần, các trường khác ở nom.<br>3. Nhấn "Lưu" và mở lại chi tiết loại hợp đồng vừa lưu. | X2 = `24`, X3 = `2`, X4 = `45`<br>Lần 1: Tên `Loại HĐ đặc biệt 01`, X1 = `012`<br>Lần 2: Tên `Loại HĐ đặc biệt 02`, X1 = `" 12 "`<br>Lần 3: Tên `Loại HĐ đặc biệt 03`, X1 = `99999999999` | *(Giả định.)* Lần 1 và 2: lưu thành công, X1 hiển thị là `12`. Lần 3: báo lỗi (E1), không phát sinh lỗi hệ thống hay trang lỗi máy chủ. | Negative |
| **TC_UC1.20_16** | Hủy thao tác thêm mới | Ca sử dụng – luồng E2, EP (V7) | Như TC_UC1.20_01. | 1. Chọn "Thêm".<br>2. Nhập một phần dữ liệu.<br>3. Nhấn "Hủy". | Tên: `Hợp đồng cộng tác viên`<br>X1 = `3` | Hệ thống quay lại màn hình danh sách loại hợp đồng. Không có loại "Hợp đồng cộng tác viên", không ghi lịch sử thay đổi. | Negative |
| **TC_UC1.20_17** | Người dùng không có vai trò Phòng TCCB | EP (N16) | Đăng nhập lần lượt vai trò Phòng TCKT và Giảng viên. | 1. Vào màn hình danh mục loại hợp đồng (hoặc truy cập trực tiếp URL chức năng thêm loại hợp đồng). | Tài khoản: vai trò `Phòng TCKT`, `Giảng viên` | Không hiển thị chức năng "Thêm"; truy cập URL trực tiếp bị từ chối với thông báo không có quyền. Không có loại hợp đồng mới được tạo. | Negative / Security |
| **TC_UC1.20_18** | Nhập mã script vào Tên loại hợp đồng | Đoán lỗi (bảo mật đầu vào) | Như TC_UC1.20_01. | 1. Nhập payload vào Tên, 4 trường số hợp lệ.<br>2. Nhấn "Lưu".<br>3. Xem danh sách loại hợp đồng và danh sách chọn Loại hợp đồng ở UC 1.25. | Tên: `<script>alert('XSS')</script>`<br>X1 = `12`, X2 = `24`, X3 = `2`, X4 = `45` | Tên được lưu và hiển thị nguyên văn dưới dạng văn bản thuần ở cả hai màn hình, script không được thực thi, giao diện không bị vỡ. | Negative / Security |
| **TC_UC1.20_19** | Nhấn "Lưu" hai lần liên tiếp | Đoán lỗi | Như TC_UC1.20_01. | 1. Nhập dữ liệu hợp lệ.<br>2. Nhấn nhanh "Lưu" hai lần. | Tên: `Hợp đồng lao động bán thời gian`<br>X1 = `6`, X2 = `12`, X3 = `1`, X4 = `15` | Chỉ một loại hợp đồng "Hợp đồng lao động bán thời gian" được tạo, lịch sử thay đổi có một bản ghi thêm mới. | Negative |

**1.21. Use Case: Sửa danh mục loại hợp đồng**

+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Tên use case                              | Sửa danh mục loại hợp đồng                                                                                                                                                                 |
+===========================================+============================================================================================================================================================================================+
| Tác nhân chính                            | Phòng TCCB                                                                                                                                                                                 |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mục đích (mô tả)                          | Phòng TCCB sửa cấu hình loại hợp đồng theo quy định nhà nước phục vụ cho việc quản lý và nhập liệu hợp đồng nhân sự nếu như nhập liệu sai sót.                                             |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Mức độ ưu tiên (Priority)                 | Bắt buộc                                                                                                                                                                                   |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện kích hoạt (Trigger)             | Tại màn hình danh sách danh mục loại hợp đồng, Phòng TCCB chọn chức năng "Sửa".                                                                                                            |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện tiên quyết (Precondition)       | Người dùng đăng nhập với vai trò Phòng TCCB. Danh mục loại hợp đồng cần chỉnh sửa đã tồn tại trong hệ thống. Danh mục loại hợp đồng đang ở trạng thái "Đang sử dụng".                      |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thành công (Post-condition)     | Sửa loại hợp đồng thành công                                                                                                                                                               |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Điều kiện thất bại                        | Loại hợp đồng không được cập nhật trong CSDL                                                                                                                                               |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện chính (Basic Flow)          | 1\. Phòng TCCB truy cập chức năng sửa loại hợp đồng của một loại hợp đồng đã được cấu hình.\                                                                                               |
|                                           | 2. Hệ thống hiển thị màn hình sửa loại hợp đồng và các trường thông tin (Tên loại hợp đồng, Số tháng tối thiểu, Số tháng tối đa, Số lần gia hạn tối đa, thời gian theo ngày chờ gia hạn).\ |
|                                           | 3. Phòng TCCB sửa các các thông tin\                                                                                                                                                       |
|                                           | 4. Phòng TCCB bấm lưu\                                                                                                                                                                     |
|                                           | 5. Hệ thống kiểm tra dữ liệu hợp lệ\                                                                                                                                                       |
|                                           | 6. Hệ thống lưu thông tin thành công\                                                                                                                                                      |
|                                           | 7. Hệ thống lưu lịch sử thay đổi và thông báo cập nhật thành công.                                                                                                                         |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện thay thế (Alternative Flow) | Không có                                                                                                                                                                                   |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Luồng sự kiện ngoại lệ (Exception Flow)   | **E1: Dữ liệu lưu không hợp lệ**\                                                                                                                                                          |
|                                           | 1. Tại bước 5, Hệ thống validate phát hiện lỗi:\                                                                                                                                           |
|                                           | • Số tháng, số lần gia hạn, thời gian chờ gia hạn phải là số nguyên\                                                                                                                       |
|                                           | • Thông tin bắt buộc đầy đủ\                                                                                                                                                               |
|                                           | • Hệ thống báo lỗi\                                                                                                                                                                        |
|                                           | • Dữ liệu không được lưu                                                                                                                                                                   |
|                                           |                                                                                                                                                                                            |
|                                           | **E2: Danh mục đang ở trạng thái "Ngừng sử dụng"**\                                                                                                                                        |
|                                           | 1. Tại bước 1, hệ thống phát hiện danh mục loại hợp đồng đang ở trạng thái "Ngừng sử dụng".\                                                                                               |
|                                           | 2. Hệ thống vô hiệu hóa nút "Sửa" hoặc hiển thị thông báo: "Không thể chỉnh sửa danh mục đã ngừng sử dụng."                                                                                |
|                                           |                                                                                                                                                                                            |
|                                           | **E3: Phòng TCCB hủy thao tác**\                                                                                                                                                           |
|                                           | 1. Tại bước 2, Phòng TCCB nhấn "Hủy"\                                                                                                                                                      |
|                                           | 2. Hệ thống quay lại màn hình danh sách loại hợp đồng                                                                                                                                      |
+-------------------------------------------+--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+

### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.21: SỬA DANH MỤC LOẠI HỢP ĐỒNG

*Phụ trách: Ngô Đức Nam Khánh (2351060452)*  
*Kỹ thuật áp dụng: Bảng quyết định (Decision Table), Phân vùng tương đương (EP) yếu/mạnh, Phân tích giá trị biên (BVA) 4n + 1 và 6n, Kiểm thử dựa trên kinh nghiệm*

*Dùng bộ dữ liệu chuẩn bị L1, L2, L3 và ngày hiện tại D = 25/09/2026 như UC 1.20. Ký hiệu X1 → X4 và miền giá trị giả định giống UC 1.20, mục (a) và (d). Thêm dữ liệu: nhân sự CB2026102 "Trần Thị Bình" có hợp đồng `HĐ-2025-102` thuộc loại L1, hiệu lực 11/10/2025, hết hạn 10/10/2026, trạng thái "Còn hiệu lực".*

**a) Bảng quyết định**

Điều kiện (theo thứ tự kiểm tra của luồng sự kiện):

- **C1:** Danh mục loại hợp đồng đang ở trạng thái "Đang sử dụng" (kiểm tra tại bước 1).
- **C2:** Phòng TCCB tiếp tục sửa và nhấn "Lưu" (không nhấn "Hủy" tại bước 2).
- **C3:** Dữ liệu hợp lệ: đủ thông tin bắt buộc, các trường số là số nguyên (kiểm tra tại bước 5).

Hành động:

- **A1:** Vô hiệu hóa nút "Sửa" hoặc hiển thị thông báo "Không thể chỉnh sửa danh mục đã ngừng sử dụng." (E2).
- **A2:** Quay lại màn hình danh sách loại hợp đồng, không lưu (E3).
- **A3:** Báo lỗi, dữ liệu không được lưu (E1).
- **A4:** Lưu thông tin, lưu lịch sử thay đổi, thông báo cập nhật thành công (bước 6 – 7).

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| C1: Danh mục đang "Đang sử dụng" | F | T | T | T |
| C2: Nhấn "Lưu" (không Hủy) | – | F | T | T |
| C3: Dữ liệu hợp lệ | – | – | F | T |
| A1: Chặn sửa (E2) | X | | | |
| A2: Quay lại danh sách (E3) | | X | | |
| A3: Báo lỗi, không lưu (E1) | | | X | |
| A4: Cập nhật thành công | | | | X |
| Ca kiểm thử tương ứng | TC_UC1.21_10, TC_UC1.21_15 | TC_UC1.21_11 | TC_UC1.21_04, 06, 07, 08, 09 | TC_UC1.21_01, 02, 03, 05 |

*Kiểm tra đầy đủ* (mỗi `–` tính ×2): R1 = 2² = 4, R2 = 2¹ = 2, R3 = 1, R4 = 1. Tổng = 4 + 2 + 1 + 1 = 8 = 2³. *Nhất quán:* các cột khác nhau ở ít nhất một điều kiện có giá trị T/F cụ thể nên không có hai cột cùng khớp một tổ hợp.

**b) Phân vùng tương đương**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Trạng thái danh mục | V1: "Đang sử dụng" | N1: "Ngừng sử dụng" |
| Tên loại hợp đồng | V2: Có nhập, không trùng loại khác | N2: Để trống; N3: Trùng tên loại hợp đồng khác *(giả định)* |
| X1 – Số tháng tối thiểu | V3: Số nguyên, 1 ≤ X1 ≤ X2 | N4: Để trống; N5: Không phải số nguyên; N6: Ngoài miền |
| X2 – Số tháng tối đa | V4: Số nguyên, X1 ≤ X2 ≤ 36 | N7: Để trống; N8: Không phải số nguyên; N9: Ngoài miền |
| X3, X4 | V5: Như các lớp hợp lệ của X3, X4 ở UC 1.20 | Như các lớp không hợp lệ của X3, X4 ở UC 1.20 |
| Thao tác | V6: Nhấn "Lưu" | V7: Nhấn "Hủy" (luồng E3) |
| Vai trò người dùng | V8: Phòng TCCB | N10: Vai trò khác (Phòng TCKT) |

X3, X4 dùng chung bộ kiểm tra dữ liệu với UC 1.20 (đã phủ ở TC_UC1.20_06 → 09, 13, 14), nên ở đây chỉ đưa 4 biến trọng tâm vào tổ hợp: Trạng thái 2 lớp (V1, N1); Tên 3 lớp (V2, N2, N3); X1 4 lớp (V3, N4, N5, N6); X2 4 lớp (V4, N7, N8, N9).

→ **Yếu** = max(2, 3, 4, 4) = **4 ca**; **Mạnh** = 2 × 3 × 4 × 4 = **96 ca**.

*Lớp tương đương yếu:*

| TT | Trạng thái | Tên | X1 | X2 | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V2 | V3 | V4 | Cập nhật thành công | TC_UC1.21_01 |
| 2 | N1 | N2 | N4 | N7 | E2 — chặn sửa từ bước 1 | TC_UC1.21_10 |
| 3 | V1 | N3 | N5 | N8 | E1 — tên trùng, số không nguyên | TC_UC1.21_09, TC_UC1.21_08 |
| 4 | N1 | V2 | N6 | N9 | E2 — chặn sửa từ bước 1 | TC_UC1.21_10 |

*Lớp tương đương mạnh* (96 ca; Trạng thái đổi chậm nhất, X2 đổi nhanh nhất):

| TT | Trạng thái | Tên | X1 | X2 | Kết quả mong đợi |
| :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | V1 | V2 | V3 | V4 | Cập nhật thành công |
| 2 | V1 | V2 | V3 | N7 | E1 |
| 3 | V1 | V2 | V3 | N8 | E1 |
| 4 | V1 | V2 | V3 | N9 | E1 *(giả định)* |
| 5 | V1 | V2 | N4 | V4 | E1 |
| 6 | V1 | V2 | N4 | N7 | E1 |
| 7 | V1 | V2 | N4 | N8 | E1 |
| 8 | V1 | V2 | N4 | N9 | E1 |
| … | … | … | … | … | … |
| 96 | N1 | N3 | N6 | N9 | E2 |

48 ca có N1 (dòng 49 → 96) đều dừng ở E2 vì biểu mẫu không mở được. Trong 48 ca có V1, chỉ ca 1 cập nhật thành công, 47 ca còn lại báo E1. Ở bảng yếu, lớp N2, N4, N6, N7, N9 bị che bởi N1 nên được phủ riêng ở TC_UC1.21_04, 06, 07.

**c) Phân tích giá trị biên cho Số tháng tối thiểu và Số tháng tối đa**

Khi sửa, lỗi hay gặp nhất là sửa một trong hai trường số tháng làm vỡ quan hệ X1 ≤ X2 với giá trị còn lại. Xét n = 2 biến X1, X2 (miền phụ thuộc như UC 1.20: X1 ∈ [1, X2], X2 ∈ [X1, 36]); X3 = `1`, X4 = `30` giữ nguyên giá trị hiện tại của L1. Biên thường 4n + 1 = **9** ca, biên mạnh 6n = **12** ca; tổng số điểm khác nhau 9 + 4 = **13**. Giá trị nom: X1 = 12, X2 = 24.

| TT | X1 | X2 | Loại giá trị | Thuộc bảng | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :--- | :--- | :--- | :--- |
| 1 | 12 | 24 | nom – nom | 4n + 1 | Cập nhật thành công | TC_UC1.21_01 |
| 2 | X1(min-) = 0 | 24 | dưới biên dưới X1 | 6n | E1 *(giả định)* | TC_UC1.21_04 |
| 3 | X1(min) = 1 | 24 | biên dưới X1 | 4n + 1, 6n | Cập nhật thành công | TC_UC1.21_03 |
| 4 | X1(min+) = 2 | 24 | cạnh biên dưới X1 | 4n + 1, 6n | Cập nhật thành công | TC_UC1.21_03 |
| 5 | X1(max-) = 23 | 24 | cạnh biên trên X1 | 4n + 1, 6n | Cập nhật thành công | TC_UC1.21_03 |
| 6 | X1(max) = 24 | 24 | biên trên X1 (X1 = X2) | 4n + 1, 6n | Cập nhật thành công | TC_UC1.21_03 |
| 7 | X1(max+) = 25 | 24 | trên biên trên X1 (X1 > X2) | 6n | E1 *(giả định)* | TC_UC1.21_04 |
| 8 | 12 | X2(min-) = 11 | dưới biên dưới X2 (X2 < X1) | 6n | E1 *(giả định)* | TC_UC1.21_06 |
| 9 | 12 | X2(min) = 12 | biên dưới X2 (X2 = X1) | 4n + 1, 6n | Cập nhật thành công | TC_UC1.21_05 |
| 10 | 12 | X2(min+) = 13 | cạnh biên dưới X2 | 4n + 1, 6n | Cập nhật thành công | TC_UC1.21_05 |
| 11 | 12 | X2(max-) = 35 | cạnh biên trên X2 | 4n + 1, 6n | Cập nhật thành công | TC_UC1.21_05 |
| 12 | 12 | X2(max) = 36 | biên trên X2 | 4n + 1, 6n | Cập nhật thành công | TC_UC1.21_05 |
| 13 | 12 | X2(max+) = 37 | trên biên trên X2 | 6n | E1 *(giả định)* | TC_UC1.21_06 |

**d) Các kỹ thuật không áp dụng**

- *Chuyển trạng thái:* sự kiện "Sửa" giữ nguyên trạng thái "Đang sử dụng" (S1 → S1) và bị chặn ở "Ngừng sử dụng"; hai chuyển này nằm trong sơ đồ chung ở UC 1.22, mục (c).

**e) Giả định**

- Miền giá trị các trường số như UC 1.20 (1 ≤ X1 ≤ X2 ≤ 36, 0 ≤ X3 ≤ 5, 1 ≤ X4 ≤ 90); tên loại hợp đồng là duy nhất.
- E1 không có nội dung thông báo cụ thể trong đặc tả; kết quả mong đợi là báo lỗi tại trường vi phạm và không lưu.
- Với E2, đặc tả cho phép một trong hai cách (vô hiệu hóa nút "Sửa" hoặc hiển thị thông báo); ca kiểm thử chấp nhận cả hai.
- Cấu hình sau khi sửa chỉ áp dụng cho hợp đồng tạo mới; hợp đồng đã ký trước đó giữ nguyên (đặc tả không nêu).

**f) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.21_01** | Sửa số tháng tối đa và thời gian chờ gia hạn hợp lệ | Bảng quyết định (R4), EP (V1 → V6, V8), BVA (nom) | Đăng nhập vai trò Phòng TCCB. L1 "Hợp đồng xác định thời hạn" (12 / 36 / 1 / 30) đang ở trạng thái "Đang sử dụng". | 1. Vào danh sách danh mục loại hợp đồng.<br>2. Chọn "Sửa" tại L1.<br>3. Sửa X2 và X4.<br>4. Nhấn "Lưu". | X1 = `12` (giữ nguyên)<br>X2: `36` → `24`<br>X3 = `1` (giữ nguyên)<br>X4: `30` → `45` | Thông báo cập nhật thành công. L1 hiển thị 12 / 24 / 1 / 45, trạng thái vẫn "Đang sử dụng". Lịch sử thay đổi ghi nhận giá trị cũ và mới của X2, X4. | Positive |
| **TC_UC1.21_02** | Chỉ sửa Tên loại hợp đồng | Bảng quyết định (R4), EP (V2) | Như TC_UC1.21_01, sửa L2 "Hợp đồng ngắn hạn". | 1. Chọn "Sửa" tại L2.<br>2. Đổi Tên.<br>3. Nhấn "Lưu". | Tên: `Hợp đồng ngắn hạn` → `Hợp đồng lao động ngắn hạn` | Cập nhật thành công; danh sách và danh sách chọn Loại hợp đồng ở UC 1.25 hiển thị tên mới; các trường số giữ nguyên 1 / 11 / 2 / 15. | Positive |
| **TC_UC1.21_03** | Số tháng tối thiểu tại các giá trị biên hợp lệ | BVA (X1: min, min+, max-, max) | Như TC_UC1.21_01. | 1. Chọn "Sửa" tại L1.<br>2. Nhập X2 = 24 và X1 theo từng lần.<br>3. Nhấn "Lưu" (khôi phục dữ liệu giữa các lần). | X2 = `24`<br>Lần 1: X1 = `1`<br>Lần 2: X1 = `2`<br>Lần 3: X1 = `23`<br>Lần 4: X1 = `24` | Cả 4 lần đều cập nhật thành công, L1 hiển thị đúng X1 vừa nhập. | Positive |
| **TC_UC1.21_04** | Số tháng tối thiểu ngay ngoài biên | BVA (X1: min-, max+), EP (N6), Bảng quyết định (R3) | Như TC_UC1.21_01. | 1. Chọn "Sửa" tại L1.<br>2. Nhập X2 = 24 và X1 theo từng lần.<br>3. Nhấn "Lưu". | X2 = `24`<br>Lần 1: X1 = `0`<br>Lần 2: X1 = `25` | *(Giả định: 1 ≤ X1 ≤ X2.)* Mỗi lần báo lỗi tại Số tháng tối thiểu, không lưu (E1). L1 vẫn là 12 / 36 / 1 / 30. | Negative |
| **TC_UC1.21_05** | Số tháng tối đa tại các giá trị biên hợp lệ | BVA (X2: min, min+, max-, max) | Như TC_UC1.21_01. | 1. Chọn "Sửa" tại L1.<br>2. Giữ X1 = 12, nhập X2 theo từng lần.<br>3. Nhấn "Lưu" (khôi phục dữ liệu giữa các lần). | X1 = `12`<br>Lần 1: X2 = `12`<br>Lần 2: X2 = `13`<br>Lần 3: X2 = `35`<br>Lần 4: X2 = `36` | Cả 4 lần đều cập nhật thành công. | Positive |
| **TC_UC1.21_06** | Số tháng tối đa ngay ngoài biên | BVA (X2: min-, max+), EP (N9), Bảng quyết định (R3) | Như TC_UC1.21_01. | 1. Chọn "Sửa" tại L1.<br>2. Giữ X1 = 12, nhập X2 theo từng lần.<br>3. Nhấn "Lưu". | X1 = `12`<br>Lần 1: X2 = `11`<br>Lần 2: X2 = `37` | *(Giả định: X1 ≤ X2 ≤ 36.)* Mỗi lần báo lỗi tại Số tháng tối đa, không lưu (E1). | Negative |
| **TC_UC1.21_07** | Xóa trống trường bắt buộc | EP (N2, N4, N7), Bảng quyết định (R3), Ca sử dụng – luồng E1 | Như TC_UC1.21_01. | 1. Chọn "Sửa" tại L1.<br>2. Mỗi lần xóa trống một trường.<br>3. Nhấn "Lưu". | Lần 1: Tên trống<br>Lần 2: X1 trống<br>Lần 3: X2 trống<br>Lần 4: X4 trống | Mỗi lần báo lỗi thiếu thông tin bắt buộc tại đúng trường, dữ liệu không được lưu (E1). L1 giữ nguyên giá trị cũ. | Negative |
| **TC_UC1.21_08** | Nhập giá trị không phải số nguyên | EP (N5, N8), Bảng quyết định (R3), Ca sử dụng – luồng E1 | Như TC_UC1.21_01. | 1. Chọn "Sửa" tại L1.<br>2. Mỗi lần nhập giá trị sai kiểu vào một trường số.<br>3. Nhấn "Lưu". | Lần 1: X1 = `12.5`<br>Lần 2: X2 = `ba mươi sáu`<br>Lần 3: X3 = `1.0`<br>Lần 4: X4 = `30 ngày` | Mỗi lần báo lỗi trường phải là số nguyên, không lưu (E1). | Negative |
| **TC_UC1.21_09** | Đổi tên trùng với loại hợp đồng khác | EP (N3), Bảng quyết định (R3), đoán lỗi | Như TC_UC1.21_02. | 1. Chọn "Sửa" tại L2.<br>2. Đổi Tên trùng tên L1.<br>3. Nhấn "Lưu". | Tên: `Hợp đồng xác định thời hạn` | *(Giả định: tên là duy nhất.)* Báo lỗi tên đã tồn tại, không lưu. L2 vẫn tên "Hợp đồng ngắn hạn". | Negative |
| **TC_UC1.21_10** | Sửa danh mục đang ở trạng thái "Ngừng sử dụng" | Bảng quyết định (R1), EP (N1), chuyển trạng thái không hợp lệ, Ca sử dụng – luồng E2 | L3 "Hợp đồng thời vụ" ở trạng thái "Ngừng sử dụng". | 1. Vào danh sách danh mục loại hợp đồng.<br>2. Chọn "Sửa" tại L3. | Danh mục: `Hợp đồng thời vụ` (Ngừng sử dụng) | Nút "Sửa" của L3 bị vô hiệu hóa, hoặc hệ thống hiển thị "Không thể chỉnh sửa danh mục đã ngừng sử dụng." (E2). Biểu mẫu sửa không mở; L3 giữ nguyên dữ liệu. | Negative |
| **TC_UC1.21_11** | Hủy thao tác sửa | Bảng quyết định (R2), EP (V7), Ca sử dụng – luồng E3 | Như TC_UC1.21_01. | 1. Chọn "Sửa" tại L1.<br>2. Đổi X2 thành 24.<br>3. Nhấn "Hủy". | X2 (chưa lưu): `24` | Quay lại màn hình danh sách loại hợp đồng. L1 vẫn là 12 / 36 / 1 / 30, không ghi lịch sử thay đổi. | Negative |
| **TC_UC1.21_12** | Người dùng không có vai trò Phòng TCCB | EP (N10) | Đăng nhập vai trò Phòng TCKT. | 1. Vào danh mục loại hợp đồng (hoặc truy cập trực tiếp URL sửa L1). | Tài khoản: vai trò `Phòng TCKT` | Không hiển thị chức năng "Sửa"; truy cập URL trực tiếp bị từ chối với thông báo không có quyền. | Negative / Security |
| **TC_UC1.21_13** | Cấu hình sau khi sửa được áp dụng khi tạo hợp đồng mới | Đoán lỗi (tích hợp với UC 1.25) | Đã thực hiện TC_UC1.21_01 (L1 còn tối đa 24 tháng). Nhân sự CB2026101 "Nguyễn Văn An" ở trạng thái "Chưa hợp đồng". | 1. Vào UC 1.25, nhập mã CB2026101, chọn L1.<br>2. Nhập hợp đồng 36 tháng, nhấn "Lưu".<br>3. Sửa Ngày hết hạn thành hợp đồng 24 tháng, nhấn "Lưu". | Ngày hiệu lực: `01/10/2026`<br>Lần 1: Ngày hết hạn `30/09/2029` (36 tháng)<br>Lần 2: Ngày hết hạn `30/09/2028` (24 tháng) | Lần 1: hiển thị "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3 của UC 1.25). Lần 2: tạo hợp đồng thành công, trạng thái "Chưa có hiệu lực". | Negative |
| **TC_UC1.21_14** | Hợp đồng đã ký trước khi sửa không bị thay đổi | Đoán lỗi | Như TC_UC1.21_01. Hợp đồng `HĐ-2025-102` của CB2026102 thuộc L1, thời hạn 12 tháng. | 1. Sửa L1: X1 từ `12` thành `18`, nhấn "Lưu".<br>2. Mở chi tiết hợp đồng `HĐ-2025-102`. | X1: `12` → `18` | *(Giả định: cấu hình mới chỉ áp dụng cho hợp đồng tạo sau khi sửa.)* L1 cập nhật thành công. `HĐ-2025-102` vẫn hiệu lực 11/10/2025 – 10/10/2026, trạng thái "Còn hiệu lực", không bị đánh dấu vi phạm. | Positive |
| **TC_UC1.21_15** | Danh mục bị chuyển "Ngừng sử dụng" khi đang mở biểu mẫu sửa | Đoán lỗi (đồng thời), Bảng quyết định (R1) | Hai tài khoản Phòng TCCB (A và B). L2 đang "Đang sử dụng". | 1. A mở biểu mẫu sửa L2, đổi X2 thành 10.<br>2. B chuyển L2 sang "Ngừng sử dụng" (UC 1.22).<br>3. A nhấn "Lưu". | X2: `11` → `10` | *(Giả định: hệ thống kiểm tra lại trạng thái khi lưu.)* Hệ thống từ chối lưu và hiển thị "Không thể chỉnh sửa danh mục đã ngừng sử dụng."; L2 vẫn 1 / 11 / 2 / 15, trạng thái "Ngừng sử dụng". | Negative |

**1.22. Use Case: Thay đổi trạng thái danh mục loại hợp đồng**

  ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tên use case                                Thay đổi trạng thái danh mục loại hợp đồng
  ------------------------------------------- -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Tác nhân chính                              Phòng TCCB

  Mục đích (mô tả)                            Cho phép Phòng TCCB thay đổi trạng thái của danh mục loại hợp đồng giữa "Đang sử dụng" và "Ngừng sử dụng", nhằm kiểm soát việc áp dụng loại hợp đồng cho hồ sơ nhân sự mới, đồng thời bảo toàn dữ liệu và liên kết với các hồ sơ đã tồn tại.

  Mức độ ưu tiên (Priority)                   Bắt buộc

  Điều kiện kích hoạt (Trigger)               Tại màn hình danh sách danh mục loại hợp đồng, Phòng TCCB chọn chức năng "Thay đổi trạng thái".

  Điều kiện tiên quyết (Precondition)         Người dùng đăng nhập với vai trò Phòng TCCB. Danh mục loại hợp đồng cần thay đổi trạng thái đã tồn tại trong hệ thống.

  Điều kiện thành công (Post-condition)       Danh mục loại hợp đồng được cập nhật sang trạng thái mới ("Đang sử dụng" ↔ "Ngừng sử dụng"). Nếu chuyển sang "Ngừng sử dụng": loại hợp đồng không còn được chọn khi tạo hoặc chỉnh sửa hợp đồng lao động mới; các loại hợp đồng đã được sử dụng trong hợp đồng lao động sẽ được hiển thị khác với các loại hợp đồng ở trạng thái "Đang sử dụng". Nếu chuyển sang "Đang sử dụng": loại hợp đồng được phép chọn lại khi tạo hoặc chỉnh sửa hợp đồng lao động.

  Điều kiện thất bại                          Không thể cập nhật trạng thái mới trong CSDL

  Luồng sự kiện chính (Basic Flow)            1\. Phòng TCCB chọn một danh mục loại hợp đồng đang ở trạng thái "Đang sử dụng" trong danh sách.\
                                              2. Phòng TCCB chọn chức năng "Thay đổi trạng thái".\
                                              3. Hệ thống hiển thị hộp thoại xác nhận chuyển trạng thái sang "Ngừng sử dụng".\
                                              4. Phòng TCCB xác nhận thao tác.\
                                              5. Hệ thống cập nhật trạng thái danh mục loại hợp đồng thành "Ngừng sử dụng".\
                                              6. Hệ thống lưu lịch sử thay đổi và thông báo cập nhật thành công.

  Luồng sự kiện thay thế (Alternative Flow)   **A1: Kích hoạt lại danh mục đang ở trạng thái "Ngừng sử dụng"**\
                                              1. Tại bước 1, Phòng TCCB chọn một danh mục loại hợp đồng đang ở trạng thái "Ngừng sử dụng".\
                                              2. Phòng TCCB chọn chức năng "Thay đổi trạng thái".\
                                              3. Hệ thống hiển thị hộp thoại xác nhận chuyển trạng thái sang "Đang sử dụng".\
                                              4. Phòng TCCB xác nhận thao tác.\
                                              5. Hệ thống cập nhật trạng thái danh mục loại hợp đồng thành "Đang sử dụng".\
                                              6. Hệ thống lưu lịch sử thay đổi và thông báo cập nhật thành công.

  Luồng sự kiện ngoại lệ (Exception Flow)     **E1: Hủy thao tác**\
                                              1. Tại bước 3, Phòng TCCB chọn "Hủy".\
                                              2. Hệ thống đóng hộp thoại xác nhận và quay lại màn hình danh sách.
  ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

### BẢNG CA KIỂM THỬ HỘP ĐEN - USE CASE 1.22: THAY ĐỔI TRẠNG THÁI DANH MỤC LOẠI HỢP ĐỒNG

*Phụ trách: Ngô Đức Nam Khánh (2351060452)*  
*Kỹ thuật áp dụng: Sơ đồ chuyển trạng thái (State Transition), Bảng quyết định (Decision Table), Phân vùng tương đương (EP) yếu/mạnh, Kiểm thử dựa trên kinh nghiệm*

*Dùng bộ dữ liệu chuẩn bị L1, L2, L3 và ngày hiện tại D = 25/09/2026 như UC 1.20. Trong dữ liệu chuẩn bị, chỉ L1 đã được dùng trong hợp đồng lao động (`HĐ-2025-102` của CB2026102 "Trần Thị Bình", hiệu lực 11/10/2025, hết hạn 10/10/2026, "Còn hiệu lực"); L2 và L3 chưa được dùng. Nhân sự CB2026101 "Nguyễn Văn An" ở trạng thái "Chưa hợp đồng".*

**a) Bảng quyết định**

Điều kiện:

- **C1:** Danh mục đang ở trạng thái "Đang sử dụng" (F: đang "Ngừng sử dụng").
- **C2:** Phòng TCCB xác nhận tại hộp thoại (F: chọn "Hủy").

Hành động:

- **A1:** Hộp thoại xác nhận chuyển sang "Ngừng sử dụng"; cập nhật trạng thái thành "Ngừng sử dụng", lưu lịch sử thay đổi, thông báo cập nhật thành công (luồng chính).
- **A2:** Hộp thoại xác nhận chuyển sang "Đang sử dụng"; cập nhật trạng thái thành "Đang sử dụng", lưu lịch sử thay đổi, thông báo cập nhật thành công (A1).
- **A3:** Đóng hộp thoại, quay lại màn hình danh sách, trạng thái giữ nguyên (E1).

| Điều kiện / Hành động | R1 | R2 | R3 |
| :--- | :---: | :---: | :---: |
| C1: Đang "Đang sử dụng" | T | F | – |
| C2: Xác nhận | T | T | F |
| A1: Chuyển sang "Ngừng sử dụng" | X | | |
| A2: Chuyển sang "Đang sử dụng" | | X | |
| A3: Đóng hộp thoại, giữ nguyên | | | X |
| Ca kiểm thử tương ứng | TC_UC1.22_01, TC_UC1.22_06 | TC_UC1.22_02, TC_UC1.22_07 | TC_UC1.22_03, TC_UC1.22_04 |

*Kiểm tra đầy đủ* (mỗi `–` tính ×2): R1 = 1, R2 = 1, R3 = 2¹ = 2. Tổng = 1 + 1 + 2 = 4 = 2². *Nhất quán:* R1 và R2 khác nhau ở C1, cả hai khác R3 ở C2, nên không có tổ hợp nào khớp hai cột.

**b) Phân vùng tương đương**

| Điều kiện đầu vào | Lớp hợp lệ | Lớp không hợp lệ |
| :--- | :--- | :--- |
| Trạng thái hiện tại của danh mục | V1: "Đang sử dụng"; V2: "Ngừng sử dụng" | — |
| Lựa chọn tại hộp thoại | V3: Xác nhận; V4: Hủy | — |
| Loại hợp đồng đã được dùng trong hợp đồng lao động | V5: Đã được dùng; V6: Chưa được dùng | — |
| Vai trò người dùng | V7: Phòng TCCB | N1: Vai trò khác (Phòng TCKT) |

Loại hợp đồng "đã được dùng" được tách lớp vì điều kiện thành công yêu cầu các loại này được hiển thị khác sau khi ngừng sử dụng, và hợp đồng đã có phải được bảo toàn. Ba biến đầu chỉ có lớp hợp lệ, mỗi biến 2 lớp; vai trò là điều kiện tiên quyết, phủ riêng ở TC_UC1.22_09.

→ **Yếu** = max(2, 2, 2) = **2 ca**; **Mạnh** = 2 × 2 × 2 = **8 ca**.

*Lớp tương đương yếu:*

| TT | Trạng thái | Lựa chọn | Đã dùng | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V3 | V5 | Chuyển "Ngừng sử dụng", hợp đồng cũ giữ nguyên | TC_UC1.22_06 |
| 2 | V2 | V4 | V6 | Đóng hộp thoại, giữ "Ngừng sử dụng" | TC_UC1.22_04 (lần 1) |

*Lớp tương đương mạnh* (8 ca, liệt kê đủ):

| TT | Trạng thái | Lựa chọn | Đã dùng | Kết quả mong đợi | Ca kiểm thử |
| :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | V1 | V3 | V5 | Chuyển "Ngừng sử dụng"; hợp đồng đã có giữ nguyên, loại hợp đồng hiển thị khác | TC_UC1.22_06 |
| 2 | V1 | V3 | V6 | Chuyển "Ngừng sử dụng" | TC_UC1.22_01 |
| 3 | V1 | V4 | V5 | Giữ "Đang sử dụng" | TC_UC1.22_03 (lần 1) |
| 4 | V1 | V4 | V6 | Giữ "Đang sử dụng" | TC_UC1.22_03 (lần 2) |
| 5 | V2 | V3 | V5 | Chuyển "Đang sử dụng"; hiển thị trở lại bình thường | TC_UC1.22_07 |
| 6 | V2 | V3 | V6 | Chuyển "Đang sử dụng" | TC_UC1.22_02 |
| 7 | V2 | V4 | V5 | Giữ "Ngừng sử dụng" | TC_UC1.22_04 (lần 2) |
| 8 | V2 | V4 | V6 | Giữ "Ngừng sử dụng" | TC_UC1.22_04 (lần 1) |

**c) Sơ đồ chuyển trạng thái của danh mục loại hợp đồng (dùng chung cho UC 1.20, 1.21, 1.22)**

Trạng thái: **S0** Chưa tồn tại · **S1** Đang sử dụng · **S2** Ngừng sử dụng.  
Sự kiện: **SK1** Thêm mới (UC 1.20) · **SK2** Sửa và lưu (UC 1.21) · **SK3** Thay đổi trạng thái và xác nhận (UC 1.22) · **SK4** Thay đổi trạng thái và chọn "Hủy" (UC 1.22, E1).

```
                         SK1 Thêm mới (T1)
( S0 Chưa tồn tại ) ─────────────────────────►  ( S1 Đang sử dụng )   tự lặp: SK2 Sửa (T2), SK4 Hủy (T5)
                                                  │              ▲
                            SK3 Xác nhận (T3)     │              │   SK3 Xác nhận (T4, luồng A1)
                                                  ▼              │
                                                ( S2 Ngừng sử dụng )  tự lặp: SK4 Hủy (T6)
```

| Chuyển | Từ | Sự kiện | Đến | Nguồn trong đặc tả |
| :---: | :---: | :--- | :---: | :--- |
| T1 | S0 | SK1 Thêm mới | S1 | UC 1.20 luồng chính *(trạng thái mặc định là giả định)* |
| T2 | S1 | SK2 Sửa và lưu | S1 | UC 1.21 luồng chính |
| T3 | S1 | SK3 Xác nhận | S2 | UC 1.22 luồng chính |
| T4 | S2 | SK3 Xác nhận | S1 | UC 1.22 luồng A1 |
| T5 | S1 | SK4 Hủy | S1 | UC 1.22 luồng E1 |
| T6 | S2 | SK4 Hủy | S2 | UC 1.22 luồng E1 |

*Bảng trạng thái* (3 trạng thái × 4 sự kiện = 12 ô; `–` là chuyển không hợp lệ):

| Trạng thái / Sự kiện | SK1 | SK2 | SK3 | SK4 |
| :--- | :---: | :---: | :---: | :---: |
| S0 Chưa tồn tại | S1 | – | – | – |
| S1 Đang sử dụng | – | S1 | S2 | S1 |
| S2 Ngừng sử dụng | – | – | S1 | S2 |

6 ô hợp lệ (T1 → T6) và 6 ô `–`. Trong 6 ô `–`: 3 ô của S0 (SK2, SK3, SK4) không kích hoạt được vì danh mục chưa tồn tại; 2 ô cột SK1 (S1, S2) không kích hoạt được vì "Thêm mới" không tác động lên danh mục đã có (trường hợp thêm mới trùng tên đã phủ ở TC_UC1.20_12). Ô còn lại **S2 × SK2** (sửa danh mục đã ngừng sử dụng) được kiểm thử ở TC_UC1.21_10 và TC_UC1.21_15.

*Ca kiểm thử theo mức bao phủ:*

- **Mọi trạng thái**: TC_UC1.20_01 (S0 → S1) và TC_UC1.22_01 (S1 → S2) → 2 ca đi qua đủ 3/3 trạng thái. TC_UC1.22_08 cũng một mình đi qua đủ 3 trạng thái.
- **Mọi chuyển hợp lệ (0-switch)**: T1 — TC_UC1.20_01, T2 — TC_UC1.21_01, T3 — TC_UC1.22_01, T4 — TC_UC1.22_02, T5 — TC_UC1.22_03, T6 — TC_UC1.22_04 → phủ 6/6 chuyển.
- **Cặp chuyển liên tiếp (1-switch)**: tổng số cặp = S1 (4 chuyển vào × 3 chuyển ra = 12) + S2 (2 × 2 = 4) = 16 cặp. Nhóm không đặt mục tiêu phủ đủ mức này; ca vòng đời TC_UC1.22_08 (T1 → T3 → T6 → T4 → T2 → T5) phủ 5 cặp: T1-T3, T3-T6, T6-T4, T4-T2, T2-T5.
- **Chuyển không hợp lệ**: S2 × SK2 — TC_UC1.21_10, TC_UC1.21_15. Kết quả mong đợi: hệ thống từ chối sửa, danh mục giữ nguyên trạng thái "Ngừng sử dụng" và dữ liệu cũ.

**d) Các kỹ thuật không áp dụng**

- *Giá trị biên:* không có đầu vào số hay khoảng giá trị; trạng thái là tập hai giá trị không có thứ tự nên chỉ phân vùng.

**e) Giả định**

- Loại hợp đồng mới tạo có trạng thái mặc định "Đang sử dụng".
- "Hiển thị khác" trong điều kiện thành công được hiểu là: trong danh sách danh mục và trong chi tiết hợp đồng đã ký, loại hợp đồng "Ngừng sử dụng" có nhãn trạng thái hoặc màu khác với loại "Đang sử dụng". Đặc tả không nêu cách hiển thị cụ thể.
- Hợp đồng lao động đã ký với loại hợp đồng bị ngừng sử dụng giữ nguyên mọi thông tin và trạng thái.

**f) Bảng ca kiểm thử**

| Mã Test Case | Tên ca kiểm thử | Kỹ thuật | Điều kiện tiên quyết | Các bước thực hiện | Dữ liệu kiểm thử | Kết quả mong đợi | Loại kiểm thử |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_UC1.22_01** | Chuyển loại hợp đồng chưa được dùng sang "Ngừng sử dụng" | Chuyển trạng thái (T3), Bảng quyết định (R1), EP (V1, V3, V6, V7) | Đăng nhập vai trò Phòng TCCB. L2 "Hợp đồng ngắn hạn" đang "Đang sử dụng", chưa được dùng trong hợp đồng nào. | 1. Vào danh sách danh mục loại hợp đồng, chọn L2.<br>2. Chọn "Thay đổi trạng thái".<br>3. Đọc nội dung hộp thoại.<br>4. Xác nhận. | Danh mục: `Hợp đồng ngắn hạn` | Hộp thoại hỏi xác nhận chuyển sang "Ngừng sử dụng". Sau khi xác nhận: L2 có trạng thái "Ngừng sử dụng", thông báo cập nhật thành công, lịch sử thay đổi ghi nhận "Đang sử dụng" → "Ngừng sử dụng". | Positive |
| **TC_UC1.22_02** | Kích hoạt lại loại hợp đồng đang "Ngừng sử dụng" | Chuyển trạng thái (T4), Bảng quyết định (R2), EP (V2, V3, V6), Ca sử dụng – luồng A1 | L3 "Hợp đồng thời vụ" đang "Ngừng sử dụng", chưa được dùng. Nhân sự CB2026101 "Chưa hợp đồng". | 1. Chọn L3, chọn "Thay đổi trạng thái".<br>2. Đọc nội dung hộp thoại, xác nhận.<br>3. Vào UC 1.25, nhập mã CB2026101, mở danh sách chọn Loại hợp đồng. | Danh mục: `Hợp đồng thời vụ`<br>Mã nhân sự: `CB2026101` | Hộp thoại hỏi xác nhận chuyển sang "Đang sử dụng". Sau khi xác nhận: L3 có trạng thái "Đang sử dụng", thông báo cập nhật thành công, lịch sử thay đổi được ghi. Ở UC 1.25, L3 có trong danh sách chọn Loại hợp đồng. | Positive |
| **TC_UC1.22_03** | Hủy tại hộp thoại khi danh mục đang "Đang sử dụng" | Chuyển trạng thái (T5), Bảng quyết định (R3), EP (V1, V4, V5/V6), Ca sử dụng – luồng E1 | L1 (đã được dùng) và L2 (chưa được dùng) đang "Đang sử dụng". | 1. Chọn danh mục, chọn "Thay đổi trạng thái".<br>2. Tại hộp thoại chọn "Hủy". | Lần 1: `Hợp đồng xác định thời hạn` (L1)<br>Lần 2: `Hợp đồng ngắn hạn` (L2) | Mỗi lần hộp thoại đóng, quay lại màn hình danh sách; danh mục vẫn "Đang sử dụng", không ghi lịch sử thay đổi. | Negative |
| **TC_UC1.22_04** | Hủy tại hộp thoại khi danh mục đang "Ngừng sử dụng" | Chuyển trạng thái (T6), Bảng quyết định (R3), EP (V2, V4, V5/V6), Ca sử dụng – luồng E1 | L3 đang "Ngừng sử dụng" (chưa được dùng). Cho lần 2: đã thực hiện TC_UC1.22_06 (L1 "Ngừng sử dụng", đã được dùng). | 1. Chọn danh mục, chọn "Thay đổi trạng thái".<br>2. Tại hộp thoại chọn "Hủy". | Lần 1: `Hợp đồng thời vụ` (L3)<br>Lần 2: `Hợp đồng xác định thời hạn` (L1) | Mỗi lần hộp thoại đóng, quay lại danh sách; danh mục vẫn "Ngừng sử dụng", không ghi lịch sử thay đổi. | Negative |
| **TC_UC1.22_05** | Loại hợp đồng "Ngừng sử dụng" không được chọn khi tạo hoặc sửa hợp đồng | EP (hậu điều kiện của luồng chính), đoán lỗi | Đã thực hiện TC_UC1.22_01 (L2 "Ngừng sử dụng"). Nhân sự CB2026101 "Chưa hợp đồng". Có hợp đồng "Chưa có hiệu lực" `HĐ-2026-201` loại L1 của nhân sự CB2026107. | 1. Vào UC 1.25, nhập mã CB2026101, mở danh sách chọn Loại hợp đồng.<br>2. Vào UC 1.27, mở sửa `HĐ-2026-201`, mở danh sách chọn Loại hợp đồng. | Mã nhân sự: `CB2026101`<br>Hợp đồng: `HĐ-2026-201` | Ở cả hai màn hình, danh sách chọn có L1, không có L2 "Hợp đồng ngắn hạn" và L3 "Hợp đồng thời vụ". | Negative |
| **TC_UC1.22_06** | Ngừng sử dụng loại hợp đồng đang được dùng trong hợp đồng lao động | Chuyển trạng thái (T3), Bảng quyết định (R1), EP (V1, V3, V5) | L1 "Đang sử dụng", được dùng trong `HĐ-2025-102` của CB2026102. | 1. Chọn L1, chọn "Thay đổi trạng thái", xác nhận.<br>2. Mở chi tiết `HĐ-2025-102`.<br>3. Xem L1 trong danh sách danh mục. | Danh mục: `Hợp đồng xác định thời hạn`<br>Hợp đồng: `HĐ-2025-102` | L1 chuyển "Ngừng sử dụng", thông báo cập nhật thành công. `HĐ-2025-102` giữ nguyên loại L1, ngày hiệu lực 11/10/2025, ngày hết hạn 10/10/2026, trạng thái "Còn hiệu lực". L1 được hiển thị khác với loại "Đang sử dụng" *(cách hiển thị là giả định)*. | Positive |
| **TC_UC1.22_07** | Kích hoạt lại loại hợp đồng đã được dùng | Chuyển trạng thái (T4), Bảng quyết định (R2), EP (V2, V3, V5), Ca sử dụng – luồng A1 | Đã thực hiện TC_UC1.22_06 (L1 "Ngừng sử dụng"). | 1. Chọn L1, chọn "Thay đổi trạng thái", xác nhận.<br>2. Vào UC 1.25 với mã CB2026101, mở danh sách chọn Loại hợp đồng. | Danh mục: `Hợp đồng xác định thời hạn` | L1 chuyển "Đang sử dụng", hiển thị như các loại đang sử dụng khác; L1 có lại trong danh sách chọn ở UC 1.25; `HĐ-2025-102` không thay đổi. | Positive |
| **TC_UC1.22_08** | Vòng đời đầy đủ của một loại hợp đồng | Chuyển trạng thái (T1 → T3 → T6 → T4 → T2 → T5) | Đăng nhập vai trò Phòng TCCB. Chưa có loại "Hợp đồng chuyên gia". | 1. Thêm mới loại hợp đồng (UC 1.20).<br>2. Thay đổi trạng thái, xác nhận.<br>3. Thay đổi trạng thái, chọn "Hủy".<br>4. Thay đổi trạng thái, xác nhận.<br>5. Sửa Số tháng tối đa, lưu (UC 1.21).<br>6. Thay đổi trạng thái, chọn "Hủy". | Tên: `Hợp đồng chuyên gia`<br>X1 = `6`, X2 = `24`, X3 = `1`, X4 = `30`<br>Bước 5: X2 `24` → `18` | Sau từng bước, trạng thái lần lượt là: Đang sử dụng → Ngừng sử dụng → Ngừng sử dụng → Đang sử dụng → Đang sử dụng (X2 = 18) → Đang sử dụng. Lịch sử thay đổi có đúng 4 bản ghi (thêm mới, ngừng sử dụng, kích hoạt lại, sửa); hai lần "Hủy" không ghi lịch sử. | Positive |
| **TC_UC1.22_09** | Người dùng không có vai trò Phòng TCCB | EP (N1) | Đăng nhập vai trò Phòng TCKT. | 1. Vào danh mục loại hợp đồng (hoặc gọi trực tiếp URL thay đổi trạng thái của L2). | Tài khoản: vai trò `Phòng TCKT` | Không hiển thị chức năng "Thay đổi trạng thái"; gọi URL trực tiếp bị từ chối với thông báo không có quyền. L2 giữ nguyên "Đang sử dụng". | Negative / Security |
| **TC_UC1.22_10** | Danh sách đang hiển thị trạng thái cũ khi người khác đã đổi trạng thái | Đoán lỗi (đồng thời) | Hai tài khoản Phòng TCCB (A và B) cùng mở danh sách, L2 đang "Đang sử dụng". | 1. B chuyển L2 sang "Ngừng sử dụng".<br>2. A (chưa tải lại trang) chọn L2, chọn "Thay đổi trạng thái" và xác nhận. | Danh mục: `Hợp đồng ngắn hạn` | *(Giả định.)* Hệ thống kiểm tra trạng thái thực tế trước khi cập nhật, báo dữ liệu đã thay đổi và tải lại danh sách; L2 không bị chuyển ngược về "Đang sử dụng" ngoài ý muốn của A. | Negative |
| **TC_UC1.22_11** | Nhấn xác nhận hai lần liên tiếp | Đoán lỗi | L2 đang "Đang sử dụng". | 1. Chọn L2, chọn "Thay đổi trạng thái".<br>2. Nhấn nhanh nút xác nhận hai lần. | Danh mục: `Hợp đồng ngắn hạn` | L2 ở trạng thái "Ngừng sử dụng" (không bị đảo trạng thái hai lần); lịch sử thay đổi chỉ có một bản ghi. | Negative |

