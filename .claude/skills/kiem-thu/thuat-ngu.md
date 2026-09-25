# Thuật ngữ Việt–Anh môn Kiểm thử & Đảm bảo chất lượng phần mềm

Gom từ `00-Gioi-thieu-mon-hoc.md`, `02-Kiem-thu-trong-vong-doi-phat-trien-phan-mem.md`, `Cac-ky-thuat-kiem-thu-phan-mem.md`.
**Dùng đúng cách gọi tiếng Việt trong bảng này** — đó là cách giảng viên dùng, và bài chấm theo đó.

## Khái niệm nền tảng

| Tiếng Việt | Tiếng Anh |
|---|---|
| Kiểm thử | Testing |
| Chất lượng phần mềm | Software quality |
| Kiểm thử tĩnh / động | Static testing / Dynamic testing |
| Sai lầm (của con người) | Error |
| Khuyết tật / lỗi (trong sản phẩm) | Defect / Fault / Bug |
| Thất bại (khi chạy) | Failure |
| Nguyên nhân gốc rễ | Root cause |
| Kiểm định / Xác nhận | Verification / Validation |
| Cơ sở kiểm thử | Test basis |
| Điều kiện kiểm thử | Test condition |
| Trường hợp / ca kiểm thử | Test case |
| Tập hợp ca kiểm thử | Test suite |
| Dữ liệu kiểm thử | Test data |
| Đối tượng kiểm thử | Test object |
| Tiêu chí rút lui | Exit criteria |
| Độ đo / số liệu | Metrics |
| Các bên liên quan | Stakeholders |

## Mô hình phát triển phần mềm

| Tiếng Việt | Tiếng Anh |
|---|---|
| Mô hình thác nước | Waterfall model |
| Mô hình chữ V | V-model |
| Mô hình gia tăng | Incremental model |
| Mô hình phát triển ứng dụng nhanh | RAD — Rapid Application Development |
| Mô hình lặp | Iterative model |
| Mô hình xoắn ốc | Spiral model |
| Mô hình RUP | Rational Unified Process |
| Mô hình phát triển nhanh | Agile model |
| — | Scrum / Kanban |

Trong mô hình chữ V: `BRS` (Business Requirement Spec) · `SRS` (Software Requirement Spec) · `HLD` (High Level Design) · `LLD` (Low Level Design).

## Mức kiểm thử

| Tiếng Việt | Tiếng Anh |
|---|---|
| Kiểm thử thành phần / đơn vị / mô-đun | Component / unit / module testing |
| Kiểm thử tích hợp | Integration testing |
| Kiểm thử hệ thống | System testing |
| Kiểm thử chấp nhận | Acceptance testing |
| Hệ thống đang được kiểm thử | SUT — System Under Test |
| Kiểm thử chấp nhận người dùng | UAT — User Acceptance Testing |
| Kiểm thử chấp nhận vận hành | OAT — Operational Acceptance Testing |

## Loại kiểm thử

| Tiếng Việt | Tiếng Anh |
|---|---|
| Kiểm thử chức năng | Functional testing |
| Kiểm thử phi chức năng | Non-functional testing |
| Kiểm thử cấu trúc | Structural testing |
| Kiểm thử liên quan đến thay đổi | Change-related testing |
| Kiểm thử xác nhận | Confirmation testing |
| Kiểm thử hồi quy | Regression testing |
| Từ đầu đến cuối | End-to-end |

## Kỹ thuật hộp đen

| Tiếng Việt | Tiếng Anh |
|---|---|
| Kiểm thử hộp đen / kiểm thử hành vi | Black-box / behavioural testing |
| Phân vùng tương đương | Equivalence partitioning |
| Lớp tương đương yếu / mạnh | Weak / strong equivalence class |
| Phân tích giá trị biên | Boundary value analysis |
| Bảng quyết định | Decision table |
| Sơ đồ chuyển trạng thái | State transition diagram |
| Máy trạng thái hữu hạn | Finite state machine |
| Đoán lỗi | Error guessing |
| Kiểm thử thăm dò | Exploratory testing |

## Kỹ thuật hộp trắng

| Tiếng Việt | Tiếng Anh |
|---|---|
| Kiểm thử hộp trắng / kiểm thử cấu trúc | White-box / structural testing |
| Kiểm thử dòng điều khiển | Control flow testing |
| Kiểm thử dòng dữ liệu | Data flow testing |
| Đồ thị dòng điều khiển | Control Flow Graph — CFG |
| Độ đo / độ bao phủ | Coverage |
| Bao phủ câu lệnh (C1) | Statement coverage |
| Bao phủ nhánh / điểm quyết định (C2) | Branch / decision coverage |
| Bao phủ điều kiện con (C3) | Condition coverage |
| Điểm quyết định | Decision point |
| Điểm nối | Merge point |
| Đường đi | Path |
| Đường đi thực thi được | Feasible / executable path |
| Định nghĩa (gán giá trị) biến | def |
| Chưa định nghĩa | undef |
| Sử dụng để tính toán | c-use — computation use |
| Sử dụng trong biểu thức điều kiện | p-use — predicate use |
| Đường không định nghĩa lại | Def-clear path |
| Đường đơn giản | Simple path |
| Đường không lặp | Loop-free path |
| Đường đầy đủ | Complete path |
| Đường định nghĩa–sử dụng | Du-path |
| Lát cắt | Slice |
| Độ phức tạp chu trình | Cyclomatic complexity |

## Kiểm thử đơn vị & NUnit

| Tiếng Việt | Tiếng Anh |
|---|---|
| Kiểm thử đơn vị | Unit testing |
| Đơn vị công việc | Unit of work |
| Thuộc tính (đánh dấu) | Attribute |
| Khẳng định / xác nhận | Assertion |
| Bộ khung kiểm thử | Test framework |

## Quản lý kiểm thử & tài liệu

| Tiếng Việt | Tiếng Anh |
|---|---|
| Kế hoạch kiểm thử | Test plan |
| Đặc tả thiết kế kiểm thử | Test design specification |
| Đặc tả ca kiểm thử | Test case specification |
| Đặc tả thủ tục kiểm thử / kịch bản | Test procedure specification / test script |
| Nhật ký kiểm thử | Test log |
| Báo cáo lỗi | Incident report / defect report |
| Báo cáo tổng kết kiểm thử | Test summary report |
| Mức nghiêm trọng | Severity |
| Mức ưu tiên | Priority |
| Tiêu chí vào / tiêu chí ra | Entry criteria / exit criteria |
| Rủi ro sản phẩm / rủi ro dự án | Product risk / project risk |
| Mật độ lỗi | Defect density |
| Nguồn tham chiếu kết quả đúng | Test oracle |
