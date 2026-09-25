# GIỚI THIỆU MÔN HỌC & CHƯƠNG I — CƠ SỞ KIỂM THỬ

> Môn: Kiểm thử và đảm bảo chất lượng phần mềm — GV: Nguyễn Thị Phương Dung
> Nguồn: `Gioithieu .pdf` (36 slide)

---

# PHẦN A. GIỚI THIỆU MÔN HỌC

## A.1. Thông tin môn học

| Mục | Nội dung |
|---|---|
| Tên môn học | Kiểm thử và đảm bảo chất lượng phần mềm |
| Tên tiếng Anh | Software testing and quality assurance |
| Mã số | CSE462 |
| Số tín chỉ | 3 |
| Số tiết | 30 lý thuyết + 15 thực hành |
| Tính chất | **Bắt buộc** đối với ngành KTPM (Kỹ thuật phần mềm); **tự chọn** đối với ngành CNTT |

<!-- slide 1-2 -->

---

## A.2. Nội dung học (8 chủ đề)

1. Cơ sở kiểm thử
2. Mức độ kiểm thử
3. Các kỹ thuật kiểm thử
4. Độ đo và tiến trình kiểm thử
5. Cơ sở chất lượng phần mềm
6. Tiến trình quản trị chất lượng phần mềm
7. Kiểm định và xác nhận
8. Chuẩn chất lượng phần mềm

<!-- slide 3 -->

---

## A.3. Chuẩn đầu ra

- **Kiến thức:** Nắm được các kiến thức, các kỹ thuật cơ bản trong quy trình kiểm thử và đánh giá chất lượng phần mềm. Sử dụng một số công cụ kiểm thử phần mềm tự động.
- **Kỹ năng, năng lực:** Viết và trình bày các tài liệu kiểm thử, suy luận để đưa ra các tình huống kiểm thử.
- **Phẩm chất, đạo đức:** Có đạo đức, lương tâm nghề nghiệp, có ý thức tổ chức kỷ luật và trách nhiệm với công việc, cộng đồng và xã hội.

<!-- slide 4 -->

---

## A.4. Hình thức đánh giá

- **Quá trình: 50%** (chuyên cần + bài tập trên lớp + kiểm tra + BTL)
- **Thi kết thúc học phần: 50%** (trắc nghiệm + tự luận)
- Cấu trúc đề thi theo **thang nhận thức Bloom**:

| Mức | Nhớ | Hiểu | Vận dụng | Phân tích | Tổng hợp | Sáng tạo |
|---|---|---|---|---|---|---|
| **Tỷ lệ (%)** | 25 | 25 | 20 | 10 | 10 | 10 |

<!-- slide 5 -->

---

## A.5. Tài liệu tham khảo

- Bài giảng của giảng viên
- Dorothy Graham, Erik van Veenendaal, Isabel Evans, Rex Black, *Foundations of software testing*
- Andreas Spillner, Tilo Linz, Hans Schaefer, *Software Testing Foundations*
- *Kiểm Thử Nâng Cao*, Tilo Linz, NXB Bách Khoa HN
- *Software Testing and Analysis: Process, Principles, and Techniques*

Link tài liệu môn học: `https://tinyurl.com/tailieumonKT`

<!-- slide 6 -->

---

## A.6. Hình thức học

### Hình thức học thụ động

| Giảng viên (GV) | Sinh viên (SV) |
|---|---|
| Thuyết trình | Nghe giảng |
| Làm bài tập minh họa | Làm bài tập theo mẫu |
| Nêu vấn đề | Thảo luận các vấn đề |
| Hướng dẫn SV tự nghiên cứu | Tự nghiên cứu và làm bài tập nâng cao |

### Hình thức học chủ động

| Sinh viên (SV) | Giảng viên (GV) |
|---|---|
| Tìm hiểu về nội dung mà GV đã giao từ buổi trước | Tổng kết những nội dung của SV đã tìm hiểu |
| Thuyết trình nội dung đã tìm | Giải đáp các thắc mắc |
| Thảo luận về những nội dung chưa hiểu rõ | Nêu vấn đề |
| Làm bài tập | Hướng dẫn SV tự nghiên cứu |

<!-- slide 7-8 -->

---

# PHẦN B. CHƯƠNG I — CƠ SỞ KIỂM THỬ

## Nội dung chương

- Kiểm thử là gì?
- Vì sao kiểm thử là cần thiết?
- Các nguyên tắc trong kiểm thử
- Quá trình kiểm thử
- Tâm lý học kiểm thử

<!-- slide 9-10 -->

---

## B.1. Kiểm thử là gì? (What is testing?)

Kiểm thử là **một quy trình (process)** chứ không phải là một hoạt động đơn lẻ — bao gồm một loạt các hoạt động liên quan như:

- Tất cả các hoạt động trong **vòng đời phát triển phần mềm** (software development life cycle).
- **Kiểm thử tĩnh (static testing) và động (dynamic testing):**
  - Xem xét cả các đặc tả, mã nguồn, và phân tích tĩnh.
  - Chạy thử chương trình để xem kết quả thực thi với đặc tả yêu cầu.
- **Xây dựng phương án kiểm thử.**
- **Lập kế hoạch** các hoạt động diễn ra trước và sau khi thử nghiệm, **kiểm soát** các hoạt động thử nghiệm, **viết báo cáo** tiến độ và trạng thái của phần mềm.

<!-- slide 11 -->

---

## B.2. Vì sao kiểm thử là cần thiết?

### Ví dụ một số thảm họa do lỗi phần mềm gây ra

| Thời gian | Sự cố | Hậu quả |
|---|---|---|
| Những năm 1980 | Lỗi trong mã điều khiển máy xạ trị **Therac-25** | Rất nhiều người tử vong |
| 1996 | Tên lửa nguyên mẫu **Ariane 5** trị giá 1 tỷ USD bị phá hủy chưa đầy 1 phút sau khi phóng | Lỗi trong chương trình máy tính hoa tiêu cài đặt trên tàu |
| 1994 | Lỗi điều khiển động cơ máy bay **Chinook** | 29 người thiệt mạng |
| 2002 | Điều tra của Bộ Thương mại Mỹ | Lỗi phần mềm tiêu tốn khoảng **59 tỷ USD mỗi năm** |

<!-- slide 12 -->

---

## B.3. Nguyên nhân tạo ra lỗi phần mềm

- Do **áp lực thời gian**
- Do người tham gia dự án **thiếu kinh nghiệm hoặc thiếu kỹ năng**
- Do **thông tin sai** giữa những người tham gia dự án
- Do các **độ phức tạp** của mã, thiết kế, kiến trúc và các công nghệ
- Do **hậu quả tiềm ẩn của các lỗi trước đó**
- Do **tương tác sai** với phần mềm
- Do **xung đột giữa các phần mềm** với nhau
- Do **môi trường**: bức xạ, trường điện từ, ô nhiễm, …
- Do **cố ý hủy hoại** phần mềm

<!-- slide 13 -->

---

## B.4. Thời điểm xuất hiện lỗi

Slide trình bày **4 kịch bản (4 luồng dọc)** đi từ đặc tả → thiết kế → xây dựng → sản phẩm. Mỗi cột là một kịch bản, khác nhau ở chỗ lỗi được đưa vào ở giai đoạn nào:

| Giai đoạn | Kịch bản 1 (không lỗi) | Kịch bản 2 (lỗi khi xây dựng) | Kịch bản 3 (lỗi khi thiết kế) | Kịch bản 4 (lỗi khi đặc tả) |
|---|---|---|---|---|
| **Đặc tả** | Đặc tả đúng yêu cầu | Đặc tả đúng yêu cầu | Đặc tả đúng yêu cầu | **Đặc tả sai yêu cầu** |
| **Thiết kế** | Thiết kế đúng theo yêu cầu | Thiết kế đúng theo yêu cầu | **Có sai sót trong thiết kế** | Thiết kế đúng theo đặc tả |
| **Xây dựng** | Xây dựng đúng theo thiết kế | **Mắc lỗi trong quá trình xây dựng** | Xây dựng đúng với thiết kế | Xây dựng đúng với thiết kế |
| **Kết quả** | **Sản phẩm chuẩn** | Sản phẩm không đúng với thiết kế | Sản phẩm không đúng với yêu cầu | **Sản phẩm không dùng được** |

Sơ đồ tương đương:

```mermaid
flowchart TB
  subgraph KB1["Kịch bản 1"]
    A1["Đặc tả đúng yêu cầu"] --> B1["Thiết kế đúng theo yêu cầu"] --> C1["Xây dựng đúng theo thiết kế"] --> D1["Sản phẩm chuẩn"]
  end
  subgraph KB2["Kịch bản 2"]
    A2["Đặc tả đúng yêu cầu"] --> B2["Thiết kế đúng theo yêu cầu"] --> C2["Mắc lỗi trong quá trình xây dựng"] --> D2["Sản phẩm không đúng với thiết kế"]
  end
  subgraph KB3["Kịch bản 3"]
    A3["Đặc tả đúng yêu cầu"] --> B3["Có sai sót trong thiết kế"] --> C3["Xây dựng đúng với thiết kế"] --> D3["Sản phẩm không đúng với yêu cầu"]
  end
  subgraph KB4["Kịch bản 4"]
    A4["Đặc tả sai yêu cầu"] --> B4["Thiết kế đúng theo đặc tả"] --> C4["Xây dựng đúng với thiết kế"] --> D4["Sản phẩm không dùng được"]
  end
```

<!-- slide 14 -->

---

## B.5. Chi phí cho việc sửa lỗi

### Trường hợp 1 — Lỗi phát sinh ở giai đoạn **xây dựng**

Luồng: Đặc tả đúng yêu cầu → Thiết kế đúng theo yêu cầu → **Mắc lỗi trong quá trình xây dựng** → Sản phẩm không đúng với thiết kế.

- Có thể **dễ dàng phát hiện và sửa chữa** trong quá trình thử nghiệm.

### Trường hợp 2 — Lỗi phát sinh ở giai đoạn **thiết kế**

Luồng: Đặc tả đúng yêu cầu → **Có sai sót trong thiết kế** → Xây dựng đúng với thiết kế → Sản phẩm không đúng với yêu cầu.

- **Khó phát hiện:** vì đã xây dựng theo đúng thiết kế.
- **Khó sửa chữa:** Muốn sửa chữa được đúng thì phải thay đổi thiết kế.
- **=> Chi phí cao hơn.**

### Trường hợp 3 — Lỗi phát sinh ở giai đoạn **đặc tả**

Luồng: **Đặc tả sai yêu cầu** → Thiết kế đúng theo đặc tả → Xây dựng đúng với thiết kế → Sản phẩm không dùng được.

- Sản phẩm làm ra **có thể không mắc lỗi gì, nhưng không được khách hàng chấp nhận.**
- **Chi phí cho lỗi này là bao nhiêu???** (câu hỏi mở trên slide — chi phí là lớn nhất vì phải làm lại toàn bộ)

### Quy luật chung về chi phí

- **Chi phí cho việc tìm và sửa lỗi tăng theo thời gian.** Slide minh họa bằng đồ thị: trục hoành là **Thời gian**, trục tung là **Giá**, đường cong "Chi phí" đi lên theo dạng hàm mũ (càng phát hiện lỗi muộn, chi phí càng tăng vọt).
- **Làm thế nào để giảm chi phí này?**
  - **Sớm** phát hiện ra lỗi và thời điểm xảy ra lỗi.
  - Xác định **nguyên nhân gốc rễ (root cause)** của lỗi.

<!-- slide 15-18 -->

---

## B.6. Nguyên nhân gốc rễ (root cause)

### Nguyên nhân gốc rễ là gì?

**Ví dụ (nguyên văn trên slide):** Một cơ quan gặp sự cố liên tục bị lỗi khi in. Vậy nguyên nhân ở đâu?

- Máy in hết nguồn cung cấp (hết mực và giấy)
- Trình điều khiển máy in bị lỗi
- Phòng in quá nóng đối với máy in và máy in bị kẹt giấy

⇒ **Đây chỉ là nguyên nhân trước mắt.**

### Phân tích nguyên nhân gốc rễ

- **Nguyên nhân gốc rễ của việc máy in hết mực và giấy là gì?**
  - Là do **không ai chịu trách nhiệm** kiểm tra giấy và mực trong máy in.
- **Nguyên nhân gốc rễ của việc không ai chịu trách nhiệm là gì?**
  - Là vì **không có quy trình** kiểm tra mực/giấy in trước khi sử dụng.
- **Hoặc do nhân viên không biết thay hộp mực.**
  - Nguyên nhân của điều này có thể là vì nhân viên **không được đào tạo hoặc hướng dẫn** chăm sóc máy in.

> Kỹ thuật ở đây là liên tục hỏi "tại sao?" cho tới khi chạm tới nguyên nhân thuộc về **quy trình / đào tạo**, chứ không dừng ở hiện tượng bề mặt.

<!-- slide 19-20 -->

---

## B.7. Mục đích của việc chạy thử nghiệm

- Thông qua chạy thử nghiệm để **tìm ra các lỗi tiềm ẩn** và **phân tích nguyên nhân gốc rễ** để việc khắc phục, sửa chữa được hiệu quả hơn.
- **Rút ra những bài học kinh nghiệm** cho các dự án khác trong tương lai, cải thiện quy trình, **ngăn ngừa sự tái phát** của các khiếm khuyết tương tự.

**=> Nên sử dụng việc thử nghiệm như một phần của chiến lược phát triển phần mềm.**

<!-- slide 21 -->

---

## B.8. Vai trò của kiểm thử trong phát triển phần mềm

- Kiểm thử **nghiêm ngặt** giúp xác định các khuyết tật, tìm kiếm các điểm yếu tiềm ẩn có khả năng bị tấn công, mang lại **sự tin tưởng về chất lượng** của phần mềm.
- **Bài kiểm thử kém** có thể cho ra **ít lỗi** → điều này làm **tăng tính chủ quan** của đội ngũ phát triển phần mềm.
- **Bài kiểm thử tốt** sẽ đưa ra **nhiều khiếm khuyết hơn**, giúp phần mềm được sửa chữa kỹ hơn, **giảm mức độ rủi ro tổng thể** khi sử dụng hệ thống.
- Kiểm thử giúp **đo lường chất lượng sản phẩm** thông qua kết quả đánh giá của kiểm thử.

<!-- slide 22 -->

---

## B.9. Chất lượng phần mềm là gì? (software quality)

Chất lượng phần mềm **phụ thuộc vào việc đáp ứng các đặc điểm kỹ thuật đã xác định thông qua sự thỏa thuận của nhà sản xuất và khách hàng**. Chất lượng có thể được đo theo các cách sau:

- Xem xét **các thuộc tính của sản phẩm**
- **Khả năng tương thích** của sản phẩm
- Dựa trên **quy trình sản xuất tốt** và đáp ứng các yêu cầu xác định
- **Kỳ vọng về giá trị đồng tiền**, khả năng chi trả và sự đánh đổi dựa trên giá trị giữa các khía cạnh **thời gian, công sức và chi phí**

<!-- slide 23 -->

---

## B.10. Các nguyên tắc trong kiểm thử (7 nguyên tắc)

> Ghi chú: slide gốc chỉ liệt kê **tên tiếng Việt** của 7 nguyên tắc. Thuật ngữ tiếng Anh chuẩn ISTQB và phần giải thích trong ngoặc là bổ sung để dễ đối chiếu — không có trên slide. Bản chuẩn xem `ISTQB-CTFL-Syllabus-2018-V3.1.md` mục 1.3.

1. **Kiểm thử chỉ ra sự hiện diện của lỗi.** (Testing shows presence of defects — kiểm thử chứng minh có lỗi, không chứng minh được là không có lỗi)
2. **Kiểm thử toàn bộ, đầy đủ là không thể.** (Exhaustive testing is impossible)
3. **Cần bắt đầu giai đoạn kiểm thử càng sớm càng tốt.** (Early testing)
4. **Phân nhóm lỗi** để xác định một số module tập trung lỗi nhiều nhất. (Defect clustering)
5. **Nghịch lý thuốc trừ sâu.** (Pesticide paradox — lặp đi lặp lại cùng bộ ca kiểm thử thì sẽ không tìm thêm được lỗi mới)
6. **Kiểm thử được thực hiện khác nhau trong những bối cảnh khác nhau.** (Testing is context dependent)
7. **Suy nghĩ "Không có lỗi" là một sai lầm.** (Absence-of-errors fallacy)

<!-- slide 24 -->

---

## B.11. Quá trình kiểm thử (6 giai đoạn)

1. Lập kế hoạch kiểm thử
2. Kiểm soát kế hoạch kiểm thử
3. Phân tích và thiết kế
4. Thực hiện
5. Đánh giá các tiêu chí rút lui và báo cáo
6. Các hoạt động đóng thử nghiệm

<!-- slide 25 -->

---

### B.11.1. Lập kế hoạch kiểm thử (test planning)

- Xác định **phạm vi, mục tiêu và rủi ro** của kiểm thử
- Xác định **cách tiếp cận tổng thể** của kiểm thử
- **Lập lịch trình cụ thể** cho các hoạt động phân tích, thiết kế, triển khai, thực hiện và đánh giá thử nghiệm
- Xác định **tài nguyên cần thiết**: con người, môi trường thử nghiệm
- Xác định **tiêu chí rút lui (exit criteria)**
- **Lựa chọn các số liệu (metrics)** để giám sát và kiểm soát thử nghiệm
- **Lập ngân sách** cho các hoạt động thử nghiệm

<!-- slide 26 -->

---

### B.11.2. Kiểm soát kế hoạch kiểm thử (test control)

- **Kiểm tra kết quả thử nghiệm và nhật ký (log)** theo tiêu chí phạm vi được chỉ định
- **Đánh giá mức chất lượng** của thành phần hoặc hệ thống dựa trên kết quả và nhật ký thử nghiệm
- Xác định xem **có cần thêm thử nghiệm** hay không
- **Báo cáo tiến độ thực tế so với kế hoạch** cho các bên liên quan (stakeholders)

<!-- slide 27 -->

---

### B.11.3. Phân tích thử nghiệm (test analysis)

- **Phân tích cơ sở thử nghiệm (test basis)** phù hợp với mức độ thử nghiệm đang được xem xét:
  - **Đặc tả yêu cầu** (yêu cầu nghiệp vụ, yêu cầu chức năng, yêu cầu hệ thống)
  - **Thông tin thiết kế và triển khai**
  - **Báo cáo phân tích rủi ro**, có thể xem xét chức năng, phi chức năng và cấu trúc các khía cạnh của thành phần hoặc hệ thống
- **Đánh giá cơ sở thử nghiệm và các hạng mục thử nghiệm** để xác định các khuyết tật thuộc nhiều loại khác nhau:
  - Sự mơ hồ
  - Sự thiếu sót
  - Sự không nhất quán
  - Sự thiếu chính xác
  - Sự mâu thuẫn

<!-- slide 28 -->

---

### B.11.4. Thiết kế thử nghiệm (test design)

- **Thiết kế và ưu tiên** các trường hợp thử nghiệm (test case) và tập hợp các trường hợp thử nghiệm (test suite)
- **Xác định dữ liệu thử nghiệm (test data)** cần thiết để hỗ trợ các điều kiện thử nghiệm và trường hợp thử nghiệm
- **Thiết kế môi trường thử nghiệm** và xác định bất kỳ cơ sở hạ tầng và công cụ cần thiết nào

<!-- slide 29 -->

---

### B.11.5. Thực hiện kiểm thử (test implementation & execution)

**Nhóm hoạt động thứ nhất:**

- Thực hiện **tạo bộ thử nghiệm** từ các kịch bản kiểm thử
- **Sắp xếp các bộ kiểm thử** trong lịch trình thực hiện kiểm thử sao cho kết quả đạt mục đích cao hơn
- **Xây dựng môi trường thử nghiệm**
- **Chuẩn bị dữ liệu thử nghiệm** và đảm bảo dữ liệu được tải đúng cách trong môi trường thử nghiệm
- **Thực thi các bộ thử nghiệm**, ghi lại kết quả thử nghiệm, phiên bản phần mềm, công cụ thử nghiệm
- **So sánh kết quả thực tế với kết quả mong đợi**, báo cáo nếu thấy có sự khác nhau
- **Lặp lại hoạt động kiểm tra** với mỗi sự kiện lỗi

**Nhóm hoạt động thứ hai:**

- **Báo cáo lỗi** dựa trên các lỗi được quan sát thấy
- **Ghi lại kết quả** của việc thực hiện kiểm tra
- **Lặp lại các hoạt động kiểm tra** như kết quả của hành động được thực hiện cho một sự bất thường hoặc là một phần của kiểm tra theo kế hoạch

<!-- slide 30-31 -->

---

### B.11.6. Đánh giá các tiêu chí rút lui và báo cáo (evaluating exit criteria & reporting)

- **Kiểm tra nhật ký** theo các tiêu chí thoát đã chỉ định ở khâu lập kế hoạch
- **Đánh giá xem có cần nhiều bài kiểm tra hơn nữa** hay không
- **Viết báo cáo tóm tắt thử nghiệm** cho các bên liên quan

<!-- slide 32 -->

---

### B.11.7. Các hoạt động đóng thử nghiệm (test closure activities)

- **Đảm bảo sản phẩm giao cho khách hàng** đã được kiểm thử và sửa lỗi theo đúng kế hoạch
- **Hoàn thiện và lưu trữ** phần mềm thử nghiệm, giúp giảm thời gian, công sức trong bảo trì sau này
- **Bàn giao phần mềm thử nghiệm cho tổ chức bảo trì**
- **Đánh giá cách kiểm tra và phân tích bài học kinh nghiệm** cho các dự án khác trong tương lai

<!-- slide 33 -->

---

## B.12. Tâm lý thử nghiệm (testing psychology)

- **Bắt đầu bằng sự hợp tác hơn là trận chiến.** Nhắc nhở mọi người về mục tiêu chung là **chất lượng tốt hơn** của các hệ thống.
- **Nhấn mạnh lợi ích của việc kiểm tra.** Ví dụ:
  - Đối với **các tác giả** (người viết sản phẩm): thông tin khiếm khuyết có thể giúp họ **cải thiện sản phẩm công việc và kỹ năng** của họ.
  - Đối với **tổ chức**: các khiếm khuyết được tìm thấy và sửa chữa trong thử nghiệm sẽ **tiết kiệm thời gian và tiền bạc** và **giảm rủi ro tổng thể** đối với chất lượng sản phẩm.
- **Truyền đạt kết quả thử nghiệm và các phát hiện khác theo cách trung lập**, tập trung vào thực tế mà **không chỉ trích người tạo ra mặt hàng bị lỗi**. Viết báo cáo khiếm khuyết **khách quan và thực tế** và xem xét những phát hiện.
- **Cố gắng hiểu cảm giác của người kia** và lý do họ có thể phản ứng tiêu cực với thông tin.
- **Xác nhận rằng người kia đã hiểu những gì đã được nói và ngược lại.**

<!-- slide 34-35 -->

---

## B.13. Tóm tắt chương

- Tại sao kiểm thử là cần thiết
- Kiểm thử là gì?
- Mục tiêu của thử nghiệm
- Các nguyên tắc cơ bản của kiểm thử
- Các hoạt động kiểm thử
- Tâm lý kiểm thử

<!-- slide 36 -->
