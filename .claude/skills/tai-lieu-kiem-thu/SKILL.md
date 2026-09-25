---
name: tai-lieu-kiem-thu
description: Soạn tài liệu kiểm thử theo chuẩn IEEE 829 cho bài tập lớn môn CSE462 — kế hoạch kiểm thử (test plan), đặc tả thiết kế/ca kiểm thử/thủ tục kiểm thử, nhật ký kiểm thử, báo cáo lỗi (incident report), báo cáo tổng kết. Kèm kiểm thử dựa trên rủi ro, tiêu chí vào/ra, và các độ đo theo dõi tiến độ. Dùng khi đề yêu cầu viết tài liệu chứ không phải thiết kế ca kiểm thử.
user-invocable: true
triggers: ["kế hoạch kiểm thử", "test plan", "IEEE 829", "báo cáo lỗi", "incident report", "defect report", "test summary", "bài tập lớn", "BTL", "tiêu chí vào ra", "rủi ro"]
---

# Tài liệu kiểm thử theo IEEE 829

Nguồn chính: `Md_baigiang/Graham-ch05-Test-management.md` và `Graham-ch04-Test-design-techniques.md` §4.1 (chứa **nguyên văn các template IEEE 829**).
Bổ sung: `Spillner-ch06-Test-Management.md`, `Naik-ch12-System-Test-Planning-and-Automation.md`, `ISTQB-CTFL-Syllabus-2018-V3.1.md` §5, `Pezze-ch24`.

> Slide của giảng viên **không dạy IEEE 829**. Ghi ở đầu tài liệu: *"Cấu trúc theo IEEE 829-1998 (nguồn: Spillner-ch06, Graham-ch05)"* để người chấm biết căn cứ.
> **Nguồn có thứ tự chuẩn là `Spillner-ch06-Test-Management.md` (mục "Test Plan according to IEEE 829-1998")** — dùng nó. Bản trong `Graham-ch05` bị **xáo thứ tự** do PDF gốc trình bày 2 cột; nội dung mục giống nhau, chỉ thứ tự sai.
> Bản 1998 đã có bản kế nhiệm **IEEE 829-2008**, phân biệt *Master Test Plan* (bắt buộc) và *Level Test Plan* (tuỳ chọn). ISTQB dẫn chiếu **ISO/IEC/IEEE 29119-3** nhưng chỉ nêu tên chuẩn, **không** có cấu trúc chi tiết trong tài liệu môn này — đừng bịa cấu trúc 29119-3.

**Nếu đề yêu cầu kế hoạch kiểm thử hệ thống thiên về thực hành** (không bắt buộc IEEE 829), có thể dùng outline 9 mục của `Naik-ch12`: Introduction · Feature description · Assumptions · Test approach · Test suite structure · Test environment · Test execution strategy · Test effort estimation · Scheduling and milestones.

Toàn bộ tài liệu viết **tiếng Việt, thuật ngữ Anh trong ngoặc**, đầu ra Markdown.

---

## 1. Kế hoạch kiểm thử — Test Plan (IEEE 829)

16 mục, theo thứ tự:

| # | Mục (IEEE 829) | Tiếng Việt | Nội dung cần viết |
|---|---|---|---|
| 1 | Test plan identifier | Mã hiệu kế hoạch | Mã duy nhất + phiên bản |
| 2 | Introduction | Giới thiệu | Bối cảnh dự án, mục tiêu kiểm thử, tài liệu tham chiếu |
| 3 | Test items | Hạng mục kiểm thử | Phần mềm/phiên bản/module cụ thể được kiểm thử |
| 4 | Features to be tested | Chức năng sẽ kiểm thử | Danh sách chức năng trong phạm vi |
| 5 | Features not to be tested | Chức năng không kiểm thử | **Và lý do** — mục này hay bị bỏ, dễ mất điểm |
| 6 | Approach | Cách tiếp cận | Chiến lược, mức kiểm thử, kỹ thuật thiết kế ca (EP, BVA, C1/C2…), công cụ |
| 7 | Item pass/fail criteria | Tiêu chí đạt/không đạt | Điều kiện để kết luận một hạng mục pass |
| 8 | Suspension and resumption criteria | Tiêu chí tạm dừng và tiếp tục | Khi nào dừng kiểm thử, điều kiện chạy lại |
| 9 | Test deliverables | Sản phẩm bàn giao | Danh sách tài liệu/kịch bản/báo cáo sẽ nộp |
| 10 | Test tasks | Công việc kiểm thử | Phân rã công việc |
| 11 | Environmental needs | Yêu cầu môi trường | Phần cứng, phần mềm, dữ liệu, mạng |
| 12 | Responsibilities | Trách nhiệm | Ai làm gì |
| 13 | Staffing and training needs | Nhân sự và đào tạo | Số người, kỹ năng cần |
| 14 | Schedule | Lịch trình | Mốc thời gian |
| 15 | Risks and contingencies | Rủi ro và phương án dự phòng | Liên kết với mục Rủi ro bên dưới |
| 16 | Approvals | Phê duyệt | Người ký duyệt |

**Câu hỏi phải trả lời được trước khi viết** (Graham §5.2): phạm vi trong/ngoài là gì · mục tiêu kiểm thử · rủi ro dự án và sản phẩm quan trọng nhất · ràng buộc (ngân sách, hạn chót) · phần nào quan trọng nhất · phần nào dễ/khó kiểm thử · thứ tự chạy test.

> Một bản kế hoạch chỉ là kế hoạch khi nói rõ **ai làm gì, khi nào, và bằng cách nào** — không phải danh sách nguyên tắc chung chung.

---

## 2. Đặc tả thiết kế kiểm thử — Test Design Specification

| # | Mục | Tiếng Việt |
|---|---|---|
| 1 | Test design specification identifier | Mã hiệu |
| 2 | Features to be tested | Chức năng được kiểm thử |
| 3 | Approach refinements | Chi tiết hoá cách tiếp cận |
| 4 | Test identification | Danh sách ca kiểm thử liên quan |
| 5 | Feature pass/fail criteria | Tiêu chí đạt/không đạt cho chức năng |

Đây là nơi ghi các **điều kiện kiểm thử (test condition)**.

---

## 3. Đặc tả ca kiểm thử — Test Case Specification

| # | Mục | Tiếng Việt |
|---|---|---|
| 1 | Test case specification identifier | Mã ca kiểm thử |
| 2 | Test items | Hạng mục được kiểm thử |
| 3 | Input specifications | Đặc tả đầu vào |
| 4 | Output specifications | Đặc tả đầu ra (kết quả mong đợi) |
| 5 | Environmental needs | Yêu cầu môi trường |
| 6 | Special procedural requirements | Yêu cầu thủ tục đặc biệt |
| 7 | Intercase dependencies | Phụ thuộc giữa các ca |

Trong bài tập lớn, trình bày ca kiểm thử dạng **bảng** cho gọn:

| Mã ca | Chức năng | Tiền điều kiện | Đầu vào | Các bước | Kết quả mong đợi | Kết quả thực tế | Đạt/Không | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| TC-DN-01 | Đăng nhập | Đã có tài khoản `user1` | user=`user1`, pass=`123456` | 1. Mở trang đăng nhập 2. Nhập 3. Bấm Đăng nhập | Vào trang chủ, hiện tên `user1` | | | Vùng hợp lệ |

**Ba nguyên tắc bắt buộc:**
1. **Kết quả mong đợi phải xác định TRƯỚC khi chạy.** Nhìn kết quả rồi mới ghi "mong đợi" thì không phải kiểm thử — Beizer gọi đó là *"kiddie testing"*.
2. Chỉ có dữ liệu đầu vào mà **không biết hệ thống phải làm gì** thì chưa phải một ca kiểm thử.
3. Ca kiểm thử phải **truy vết ngược** được về điều kiện kiểm thử / yêu cầu mà nó phủ (traceability).

**Test oracle** = nguồn thông tin cho biết hành vi đúng. Khi không xác định chính xác được kết quả, chỉ kiểm tra tính hợp lý → gọi là **partial oracle**; nêu rõ điều này nếu bài toán rơi vào trường hợp đó.

---

## 4. Đặc tả thủ tục kiểm thử — Test Procedure Specification

| # | Mục | Tiếng Việt |
|---|---|---|
| 1 | Test procedure specification identifier | Mã thủ tục |
| 2 | Purpose | Mục đích |
| 3 | Special requirements | Yêu cầu đặc biệt |
| 4 | Procedure steps | Các bước thực hiện |

Còn gọi là **test script**. Ghi rõ **thứ tự chạy**, vì một số ca phụ thuộc nhau (tạo bản ghi → sửa → xoá). Ví dụ trình bày:

```
Thủ tục DB15: Thiết lập khách hàng cho chiến dịch Y
Bước 1: Mở CSDL với quyền ghi
Bước 2: Tạo khách hàng Bob Flounders — nam, 62, Hudsonville, trả sau
Bước 3: Tạo khách hàng Jim Green — nam, 17, Grand Rapids, trả trước, $8.64
```

Nguyên tắc sắp thứ tự ưu tiên: **"Find the scary stuff first"** — chạy trước những gì rủi ro nhất.

---

## 5. Báo cáo lỗi — Test Incident Report

| # | Mục | Tiếng Việt |
|---|---|---|
| 1 | Test incident report identifier | Mã báo cáo lỗi |
| 2 | Summary | Tóm tắt |
| 3 | Incident description | Mô tả chi tiết |
| 4 | Impact | Đánh giá tác động |

Mục **Incident description** phải gồm đủ: *đầu vào · kết quả mong đợi · kết quả thực tế · bất thường quan sát được · ngày giờ · bước trong thủ tục · môi trường · số lần thử lặp lại · người kiểm thử và người chứng kiến.*

Mẫu bảng dùng cho bài tập lớn:

| Trường | Giá trị |
|---|---|
| Mã lỗi | A1204/23b |
| Mã dự án | ANB10 |
| Giai đoạn phát hiện | Kiểm thử hệ thống |
| Báo cáo liên quan | TP1034/1, TP1034/2 |
| Mô tả ngắn | … |
| **Severity** (mức nghiêm trọng) | Rất cao |
| **Priority** (mức ưu tiên) | Thấp–trung bình |
| Đánh giá tác động | Không chặn tiến độ kiểm thử nhưng ảnh hưởng nghiệp vụ người dùng |
| Mô tả chi tiết | Các bước tái hiện, môi trường, bằng chứng |

**Severity ≠ Priority.** Severity là mức nghiêm trọng đánh giá **từ góc nhìn người dùng**, không nói lên tốc độ cần sửa; Priority là **mức ưu tiên sửa** theo nghiệp vụ. Một lỗi có thể severity rất cao nhưng priority thấp — ví dụ mẫu ở trên đúng là trường hợp này. Đề rất hay hỏi phân biệt hai khái niệm này.

### Thang severity — 5 mức (Spillner-ch06, Table 6-2)

| Mức | Tên | Mô tả |
|---|---|---|
| 1 | **Fatal** | Hệ thống crash, có thể mất dữ liệu. Không thể phát hành. |
| 2 | **Very serious** | Lỗi chức năng thiết yếu; yêu cầu bị triển khai sai. Chỉ dùng được với workaround khó/đắt. |
| 3 | **Serious** | "Lỗi thường" — sai lệch/hạn chế chức năng, yêu cầu triển khai thiếu một phần. Dùng được nhưng có hạn chế. |
| 4 | **Moderate** | Sai lệch nhỏ, ảnh hưởng nhẹ tới ít bên liên quan. Dùng được không hạn chế. |
| 5 | **Mild** | Ảnh hưởng rất nhẹ — lỗi chính tả, sai layout. |

### Thang priority — 4 mức (Spillner-ch06, Table 6-3)

| Mức | Tên | Nghĩa |
|---|---|---|
| 1 | **Immediate** | Chặn công việc/kiểm thử đang chạy — sửa ngay, có thể vá tạm |
| 2 | **Next release** | Sửa ở bản phát hành / phiên bản kiểm thử kế tiếp |
| 3 | **On occasion** | Sửa khi phần hệ thống liên quan được sửa đổi |
| 4 | **Open** | Chưa lên kế hoạch sửa |

### Bộ trường đầy đủ hơn (Spillner-ch06, Table 6-1)

Khi bài tập lớn cần bảng theo dõi lỗi, dùng bộ trường này thay vì bản IEEE 829 rút gọn:
`Id` · `Test object` · `Version` · `Platform` · `Reporting person` · `Responsible developer` · `Reporting date` · `Status` · `Severity` · `Priority` · `Requirement` (yêu cầu không được thoả mãn) · `Problem source` (pha gây lỗi: phân tích / thiết kế / lập trình) · `Test case` (ca hoặc bước tái hiện) · `Problem description` (expected vs actual) · `Comments` · `Defect correction` · `References`.

**Cách viết:** tránh lặp lại, tránh ngôn ngữ cảm tính, đủ bằng chứng và **các bước tái hiện**.

### Vòng đời báo cáo lỗi

```mermaid
stateDiagram-v2
    [*] --> Reported: tester ghi nhận
    Reported --> Opened: review đạt
    Reported --> Rejected: viết kém / hành vi vốn đúng
    Opened --> Assigned: quyết định sửa
    Opened --> Deferred: hoãn sang sau
    Assigned --> Fixed: lập trình viên báo đã sửa
    Fixed --> Closed: kiểm thử xác nhận đạt
    Fixed --> Reopened: kiểm thử xác nhận thất bại
    Reopened --> Assigned
    Closed --> [*]
```

Quy tắc: ở mọi trạng thái **khác** `Rejected` / `Deferred` / `Closed`, báo cáo phải có **chủ sở hữu (owner)** chịu trách nhiệm chuyển sang trạng thái kế tiếp hợp lệ. Ba trạng thái kia không có owner, nhưng vẫn có thể đổi trạng thái do sự kiện thực tế (lỗi tái xuất hiện, phát hiện thất bại nghiêm trọng hơn). *(Mô hình Graham-ch05.)*

**Ba tài liệu dạy ba mô hình khác nhau** — chọn một và nói rõ đang dùng mô hình nào, đừng trộn:

| Nguồn | Số trạng thái | Đặc điểm |
|---|---|---|
| `Naik-ch12` | 5 — new → assigned → open → resolved → closed | Gọn nhất, hợp bài tập nhỏ |
| `Graham-ch05` | 7 — như sơ đồ trên | Nhấn mạnh quy tắc *owner* |
| `Spillner-ch06` | 9 — New → Open → Analysis → Observation → Correction → Test → Closed, cùng Rejected và Failed | Chi tiết nhất, mỗi trạng thái ghi rõ **ai được đặt** |

Quy tắc quan trọng của mô hình Spillner, hay được hỏi: **chỉ tester mới được đặt trạng thái `Closed`**, và chỉ sau khi kiểm thử lại (retest) xác nhận sửa thành công. Developer chỉ được đặt tới `Test`. Tranh chấp "đây là lỗi hay là yêu cầu thay đổi" do **Change Control Board** phân xử.

---

## 6. Nhật ký kiểm thử và báo cáo tổng kết

**Test Log** — ghi diễn biến thực thi. Graham khuyên ghi chi tiết từng ca bằng **bảng tính** thay vì văn bản.

**Test Summary Report:**

| # | Mục | Tiếng Việt |
|---|---|---|
| 1 | Test summary report identifier | Mã báo cáo |
| 2 | Summary | Tóm tắt |
| 3 | Variances | Sai lệch so với kế hoạch |
| 4 | Comprehensive assessment | Đánh giá toàn diện |
| 5 | Summary of results | Tổng hợp kết quả |
| 6 | Evaluation | Đánh giá |
| 7 | Summary of activities | Tổng hợp hoạt động |
| 8 | Approvals | Phê duyệt |

Nội dung nên có thêm: các sự kiện quan trọng (nhất là sự cố) xảy ra trong quá trình kiểm thử · mục tiêu kiểm thử có đạt không · chiến lược đã dùng và hiệu quả · hiệu quả tổng thể của nỗ lực kiểm thử.

**Test Item Transmittal Report** (bàn giao hạng mục): `Transmittal report identifier` · `Transmitted items` · `Location` · `Status` · `Approvals`.

---

## 7. Kiểm thử dựa trên rủi ro

**Mức rủi ro = Khả năng xảy ra (likelihood) × Mức tác động (impact).**
Cách viết tương đương trong `Spillner-ch06`: *Risk = mức thiệt hại (severity) × xác suất xảy ra*.
`Graham-ch05` gọi tích số này là **Risk Priority Number (RPN)** và khuyên dùng **thang 5 mức** (rất cao / cao / trung bình / thấp / rất thấp) thay vì thang 1–10, vì thang 10 mức khó phân biệt 2 với 3.

| Khả năng \ Tác động | Thấp | Trung bình | Cao |
|---|---|---|---|
| **Cao** | Trung bình | Cao | **Rất cao** |
| **Trung bình** | Thấp | Trung bình | Cao |
| **Thấp** | **Rất thấp** | Thấp | Trung bình |

Phân biệt:
- **Rủi ro sản phẩm** (product risk) — chất lượng sản phẩm không đạt.
- **Rủi ro dự án** (project risk) — đe doạ tiến độ, nguồn lực, mục tiêu dự án.

Dùng để **xếp thứ tự ưu tiên** ca kiểm thử: rủi ro cao kiểm thử trước và kiểm thử sâu hơn. Trong bài tập lớn, lập bảng: `| ID | Rủi ro | Loại | Khả năng | Tác động | Mức (RPN) | Biện pháp kiểm thử |`.

**Bốn phương án xử lý rủi ro** (`Graham-ch05`) — nêu khi đề hỏi:

| Phương án | Nghĩa |
|---|---|
| **Mitigate** (giảm thiểu) | Hành động trước để giảm khả năng hoặc tác động |
| **Contingency** (dự phòng) | Kế hoạch giảm tác động **khi** rủi ro đã xảy ra |
| **Transfer** (chuyển giao) | Chuyển cho bên khác chấp nhận |
| **Ignore** (bỏ qua) | Không làm gì — hợp lý khi cả khả năng lẫn tác động đều thấp |

**Rủi ro dự án** chia 5 nhóm theo ISTQB §5.5: *project issues* (trễ tiến độ, thiếu ngân sách) · *organizational issues* (thiếu kỹ năng, xung đột nhân sự) · *political issues* (giao tiếp kém, thái độ sai với kiểm thử) · *technical issues* (yêu cầu không rõ, môi trường kiểm thử chưa sẵn sàng, nợ kỹ thuật) · *supplier issues* (bên thứ ba chậm giao, vấn đề hợp đồng).

---

## 8. Tiêu chí vào / ra và độ đo theo dõi

**Tiêu chí vào (entry criteria)** — điều kiện để *bắt đầu* một mức kiểm thử: môi trường sẵn sàng, mã đã build và qua smoke test, tài liệu đã duyệt.
**Tiêu chí ra (exit criteria)** — điều kiện để *kết thúc*: đạt mức bao phủ đã cam kết, số lỗi mở còn dưới ngưỡng, đã chạy hết ca ưu tiên cao, hết thời gian/ngân sách.

Độ đo theo dõi tiến độ nên đưa vào báo cáo:

| Độ đo | Cách tính |
|---|---|
| Tiến độ thực thi | số ca đã chạy / tổng số ca |
| Tỉ lệ đạt | số ca pass / số ca đã chạy |
| Độ bao phủ yêu cầu | số yêu cầu có ít nhất 1 ca / tổng số yêu cầu |
| Độ bao phủ mã | theo C1 / C2 / C3 — xem skill `hop-trang` |
| Mật độ lỗi | số lỗi / đơn vị kích thước (KLOC hoặc số chức năng) |
| Lỗi còn mở | số lỗi chưa đóng, tách theo severity |

---

## Khung bài tập lớn hoàn chỉnh

Làm **từng phần một**, hỏi người dùng xác nhận trước khi sang phần sau.

1. **Giới thiệu** — bài toán, phạm vi, đối tượng kiểm thử.
2. **Đặc tả chức năng** của phần mềm được kiểm thử.
3. **Phân tích rủi ro** → xếp ưu tiên.
4. **Kế hoạch kiểm thử** (IEEE 829, 16 mục).
5. **Thiết kế ca kiểm thử hộp đen** → gọi skill `hop-den`.
6. **Thiết kế ca kiểm thử hộp trắng** → gọi skill `hop-trang`.
7. **Cài đặt và thực thi** bằng NUnit → gọi skill `nunit`.
8. **Báo cáo lỗi** cho từng lỗi tìm được.
9. **Báo cáo tổng kết** + đánh giá độ bao phủ đạt được.
10. **Kết luận** — hạn chế và hướng mở rộng.

## Kiểm tra trước khi nộp

- [ ] Kế hoạch có đủ **16 mục** IEEE 829, kể cả *Features not to be tested* và *Suspension/resumption criteria*?
- [ ] Mọi ca kiểm thử đều có **kết quả mong đợi** viết trước, và **truy vết** về yêu cầu?
- [ ] Báo cáo lỗi có đủ **bước tái hiện** và phân biệt rõ **severity vs priority**?
- [ ] Có bảng rủi ro với **cả khả năng và tác động**, không chỉ liệt kê rủi ro suông?
- [ ] Tiêu chí ra có **con số cụ thể**, không viết chung chung kiểu "khi chất lượng đảm bảo"?
- [ ] Đã ghi rõ căn cứ chuẩn (IEEE 829, nguồn `Graham-ch05`) ở đầu tài liệu?
