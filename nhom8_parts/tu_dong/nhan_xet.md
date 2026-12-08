# Nhận xét kết quả kiểm thử tự động theo Use Case (gen_tu_dong_md.py chèn mỗi mục vào cuối phần UC tương ứng)

## 1.5
- **TC_UC1.5_05, 06:** ô Email là `<input type="email">`, trình duyệt tự chặn gửi biểu mẫu và hiện bong bóng tiếng Anh ("Please include an '@'…"), câu "Email không đúng định dạng" của hệ thống không bao giờ hiện ra.
- **TC_UC1.5_07:** Email 256 ký tự lọt qua kiểm tra phía máy khách, máy chủ báo chung "Không thể tạo tài khoản" (lỗi do cột Email chỉ có 255 ký tự) thay vì "Email không được vượt quá 255 ký tự".
- **TC_UC1.5_10:** ô chọn hồ sơ chỉ gợi ý hồ sơ có thật; gõ `CB998` không có gì để chọn nên hệ thống báo "Vui lòng chọn hồ sơ nhân sự" thay cho thông báo của đặc tả.
- **TC_UC1.5_11:** danh sách gợi ý vẫn có hồ sơ đã liên kết tài khoản; máy chủ báo "Hồ sơ nhân sự đã được liên kết với tài khoản khác" – khác câu chung của đặc tả.
- **Điều kiện môi trường của TC_UC1.5_12–15:** cấu hình mẫu ghi `SMTP_SECURE=false`, nhưng ứng dụng hiểu chuỗi `"false"` là `true` và bật TLS, không kết nối được tới máy chủ thư kiểm thử. Nhóm để trống biến này để tắt TLS, rồi kiểm thử cả hai trường hợp gửi thư thành công và thất bại.
- **Ca bổ sung (TC_UC1.5_16–18):** Email có khoảng trắng hai đầu và chữ hoa được chuẩn hóa về `long.dv@tlu.edu.vn` (đạt); Email chỉ gồm khoảng trắng bị chặn đúng (đạt). TC_18 không đạt: Email trống và chưa chọn Vai trò thì hệ thống báo **cả hai** lỗi cùng lúc, không theo RB2 "chỉ báo lỗi đầu tiên".
- **Ca mới mở rộng đặc tả (TC_UC1.5_19–26):** Đã viết kịch bản Playwright cho email có khoảng trắng ở giữa / `..`, các biên độ dài phần tên (`1, 65`) và nhãn tên miền (`1, 63, 64`) của Ràng buộc (3), hồ sơ `"Đã thôi việc"` (`CB2025108`) và trùng `username` theo `staffCode` (`CB016`); các ca này đang ở trạng thái *Chưa có kết quả* (chờ chạy bổ sung trên môi trường `ptdapm` + PostgreSQL).

## 1.6
- **Môi trường:** trước đây UC 1.6 chưa từng chạy; lần này chạy đủ 56 ca. Dữ liệu `CB2026001` dùng chung với UC 1.10 (được dựng lại trước mỗi ca).
- **TC_UC1.6_44:** ngày quyết định kỷ luật là **ngày mai** (tính theo ngày chạy) vẫn được lưu – không kiểm tra "không sau ngày hiện tại".
- **TC_UC1.6_46:** Hình thức xử lý 256 ký tự bị chặn nhưng hiện thông báo kỹ thuật tiếng Anh "Too big: expected string to have <=255 characters".
- **TC_UC1.6_51:** Số quyết định chỉ gồm khoảng trắng không có thông báo nào; **TC_53:** khen thưởng tinh thần với tiền thưởng `0.01` vẫn được lưu; **TC_54:** ngày 29/02/2026 bị chính ô ngày của trình duyệt chặn (thông báo tiếng Anh).
- Đạt: Hủy ở bước tra cứu, Tên / Loại kỷ luật trống, biên độ dài Hình thức xử lý 1 / 2 / 254 / 255 ký tự, tiền thưởng `abc`, ngày 29/02/2024, khen thưởng tinh thần tiền 0.

## 1.7
- **Sửa kịch bản trước khi chạy:** các ô chọn Đơn vị nguồn / Nhân sự là ô nhập có gợi ý (placeholder), không phải nút; kịch bản chọn theo placeholder và mã cán bộ (nhãn gợi ý `CB… - Họ tên`). CSDL có sẵn (CB2026010, CB2026012, CB2026013, CB2026015, `Đơn vị mới` thành lập 15/10/2026, Khoa Cơ khí đã có Trưởng khoa…) được dựng lại trước mỗi ca; mọi ngày có thật được dời Δ ngày như UC 1.25–1.28.
- **Danh sách gợi ý ẩn nhân sự không đủ điều kiện:** ô Nhân sự (chờ xét) chỉ gợi ý người "Đang chờ xét" có HĐ "Còn hiệu lực"/"Chờ gia hạn"; ô Nhân sự (điều chuyển) chỉ gợi ý người đang công tác tại đơn vị nguồn. Vì vậy với CB2025108 (đã thôi việc), CB2026015 (chưa hợp đồng), CB2026011 khi chọn "Chờ xét"… người dùng không chọn được, hệ thống chỉ báo chung "Vui lòng nhập đầy đủ thông tin" thay cho thông báo của đặc tả (TC_10, 11, 13, 24, 29, 30).
- **Thiếu kiểm tra nghiệp vụ:** ngày bắt đầu trước ngày thành lập đơn vị (TC_14, 27), sau ngày hết hạn HĐ (TC_15), đơn vị đã có Trưởng khoa (TC_16) đều được "Bổ nhiệm thành công".
- **TC_25:** đơn vị đã giải thể không có trong gợi ý Đơn vị nguồn (đúng) nhưng báo "Vui lòng nhập đầy đủ thông tin" thay cho "Vui lòng chọn đơn vị nguồn để điều chuyển".
- Đạt: Hủy, các biên ngày bắt đầu (hôm nay, ngày mai, max-, max, đúng ngày thành lập), bổ nhiệm nhân sự HĐ "Chờ gia hạn" làm Trưởng khoa, điều chuyển từ Phòng Thiết bị, chặn nhân sự còn bổ nhiệm mở (TC_26).

## 1.8
- **Không kiểm tra loại ký tự:** Tên có `@` (TC_UC1.8_05) và Mã có chữ thường, khoảng trắng (TC_UC1.8_08) được chấp nhận, đi thẳng tới hộp xác nhận.
- **TC_UC1.8_10:** Loại đơn vị mặc định là "Khoa", người dùng không thể để trống nên không bao giờ có "Vui lòng chọn loại đơn vị".
- **Ngày thành lập:** ngày không có thật bị chính ô chọn ngày của trình duyệt chặn (thông báo tiếng Anh); ngày sau hôm nay được chấp nhận (không có ràng buộc `≤ hôm nay`).
- **TC_UC1.8_15:** mã trùng chỉ được báo sau khi người dùng đã xác nhận lưu, trong khi quy tắc RB3–RB4 của đặc tả yêu cầu kiểm tra mã trùng *trước* khi hỏi xác nhận (ý này lấy từ quy tắc nghiệp vụ, cột Kết quả mong đợi của ca chỉ ghi thông báo); thông báo và dữ liệu đúng.
- **TC_UC1.8_16:** chọn "Hủy" ở hộp xác nhận chỉ đóng hộp xác nhận, biểu mẫu vẫn mở – không "quay lại cây tổ chức".
- **Các ca thành công (TC_UC1.8_17 – 27):** dữ liệu lưu đúng hết (đơn vị "Đang hoạt động", đúng đơn vị cha, Tên / Mã đủ độ dài biên, ngày thành lập, lịch sử) nhưng thông báo là "Thêm đơn vị thành công" thay cho "Thêm mới đơn vị thành công". TC_UC1.8_28 (đặc tả chỉ ghi "Lưu thành công") đạt.
- Ghi chú giao diện: với Tên dài liền không dấu cách (B×128 trở lên) hộp xác nhận bị kéo rộng, nút "Xác nhận" nằm ngoài màn hình; kịch bản chọn nút bằng bàn phím.
- **Ca bổ sung (TC_UC1.8_29–37):** Tên chỉ gồm khoảng trắng được chấp nhận, không báo lỗi (TC_29); tên `"  Q  "` được lưu nguyên khoảng trắng (TC_30); mã trùng đơn vị đã giải thể (`TTTH`) chỉ báo sau bước xác nhận (TC_31); ngày `2020-02-01` và `29/02/2023` không có thông báo "Ngày thành lập không hợp lệ" (TC_32, 33). TC_34 lưu đúng 29/02/2024, chỉ sai câu thông báo thành công. Email `kt@@tlu.edu.vn`, `kt@tlu` bị chặn đúng; TC_37 chỉ báo lỗi Tên, giữ dữ liệu đã nhập (đạt).

## 1.10
- **Ô ngày là bộ chọn ngày của trình duyệt:** chuỗi sai định dạng `14-02-2026`, `16-01-2026` được hiểu thành ngày hợp lệ; ngày `00/…`, `32/01/2026` bị ô ngày tự sửa thành ngày khác – hệ thống giải thể đơn vị thành công thay vì báo lỗi (TC_UC1.10_05, 06, 12, 13, 14; giá trị thực của ô ngày ghi trong cột Ghi chú). `29/02/2026` bị trình duyệt chặn với thông báo tiếng Anh (TC_UC1.10_07).
- **TC_UC1.10_09:** không kiểm tra loại ký tự của Số quyết định (`#` được chấp nhận).
- **TC_UC1.10_16:** thông báo "Vui lòng chọn lý do" thay cho "Vui lòng chọn lý do giải thể".
- **TC_UC1.10_19:** danh sách đơn vị cha mới vẫn có đơn vị nút `Phòng thí nghiệm Phần mềm`.
- **TC_UC1.10_03:** "Hủy" đóng hộp thoại nhưng ở lại trang chi tiết đơn vị, không quay lại sơ đồ cơ cấu tổ chức.
- Các ca thành công (TC_UC1.10_22 – 36) đều đạt: trạng thái đơn vị, xử lý nhân sự (hợp đồng "Hết hiệu lực", "Chưa hợp đồng", "Đang chờ xét", gỡ khỏi đơn vị), lịch sử lưu đủ Số QĐ (kể cả 49, 50 ký tự), xử lý đơn vị con theo Tùy chọn A / B.
- **Ca bổ sung (TC_UC1.10_37–42):** Số quyết định có khoảng trắng ở giữa (`1250/QĐ ĐHTL`) vẫn giải thể thành công (TC_38); phương án đơn vị con **không** chọn sẵn Tùy chọn B (TC_41); Ngày hiệu lực và Số QĐ cùng trống thì báo cả hai lỗi (TC_42). Đạt: Số QĐ chỉ khoảng trắng; Tùy chọn A bị chặn khi đơn vị con còn "Trưởng bộ môn" và Tùy chọn B đối chứng giải thể thành công, bộ môn chuyển sang Khoa Kỹ thuật tài nguyên nước (TC_39, 40).
- *Dữ liệu:* hệ thống không có loại đơn vị "Viện" – `Viện Kỹ thuật biển` được dựng với loại Trung tâm.

## 1.12
- Cùng hộp thoại với UC 1.10 nên có cùng nhóm lỗi: ô ngày (TC_UC1.12_05, 06, 07, 12, 13, 14), Số quyết định có ký tự đặc biệt được chấp nhận (TC_UC1.12_09), thông báo "Vui lòng chọn lý do" thay cho "Vui lòng chọn lý do sáp nhập" (TC_UC1.12_16), danh sách Đơn vị nhận có đơn vị nút (TC_UC1.12_19), "Hủy" không quay lại sơ đồ (TC_UC1.12_03).
- Các ca thành công đều đạt: đơn vị "Sáp nhập", nhân sự chuyển sang đơn vị nhận và giữ nguyên trạng thái, đơn vị con chuyển về đơn vị nhận (TC_UC1.12_35), lịch sử lưu đúng.
- **Ca bổ sung (TC_UC1.12_36–41):** đơn vị con của chính đơn vị cần sáp nhập không có trong danh sách Đơn vị nhận (TC_36, đạt); sáp nhập viện có cả nhân sự và đơn vị con chuyển đúng nhân sự và Phòng thí nghiệm Thủy lực (TC_37, đạt); Số QĐ `"  85  "` lưu `85` (TC_40, đạt). Không đạt: Số QĐ có khoảng trắng ở giữa vẫn sáp nhập (TC_39); hai trường sai cùng lúc báo cả hai lỗi (TC_41).
- *Dữ liệu:* bảng hộp đen dùng `CB2026023` cho Phòng thí nghiệm Thủy lực, nên nhân sự Bộ môn Kỹ thuật cơ khí của TC_UC1.12_35 dùng mã `CB2026025`.

## 1.25
- **Thông báo thành công:** hệ thống báo "Thêm hợp đồng thành công (Chưa có hiệu lực / Còn hiệu lực)" thay cho "Thêm mới hợp đồng thành công" – 16 ca thành công (TC_UC1.25_23 – 38) không đạt chỉ vì câu thông báo; phần dữ liệu (HĐ gắn đúng hồ sơ, trạng thái HĐ theo Ngày hiệu lực so với hôm nay, số lần ký, tệp PDF, HĐ cũ giữ nguyên, trạng thái HĐ của nhân sự) đều đúng.
- **Không kiểm tra loại ký tự Số HĐ** (TC_UC1.25_08: `hđ 2026#101` được lưu).
- **Loại HĐ ngừng sử dụng bị ẩn khỏi danh sách** nên không có thông báo "Loại hợp đồng đã ngừng sử dụng" (TC_UC1.25_05).
- **Thông báo khác đặc tả:** mã nhân sự trống → "Mã nhân sự không được để trống" (TC_02); ngày trống → "Thời gian hợp đồng không hợp lệ…" (TC_12, 14); chưa chọn đơn vị → "Đơn vị công tác không được để trống" (TC_16); ngày không có thật bị trình duyệt chặn (TC_10, 13, 15).
- **TC_UC1.25_17:** tệp `.docx` bị từ chối khi tải lên ("Loại file không được hỗ trợ…") nhưng hợp đồng vẫn được lưu (không có tệp) thay vì không tạo HĐ.
- **TC_UC1.25_01:** "Hủy" đóng hộp thoại, ở lại tab Hợp đồng của hồ sơ, không quay lại danh sách nhân sự.
- **Ca bổ sung (TC_UC1.25_40–55):** Số HĐ chữ thường / khoảng trắng / ký tự đặc biệt đều được lưu (TC_41–43); hai trường sai cùng lúc báo cả hai lỗi (TC_45); ngày sai định dạng báo "Ngày không hợp lệ" chung hoặc bị trình duyệt chặn, `09-10-2028` còn được lưu thành công (TC_46–49). Loại ngừng sử dụng không có trong danh sách chọn nên không có thông báo (TC_40). TC_51–53, 55 lưu đúng dữ liệu (cắt khoảng trắng Số HĐ, ngày 29/02/2028…), chỉ sai câu thông báo thành công.
- **TC_UC1.25_54:** bước 0 chạy job cập nhật trạng thái HĐ hằng ngày của hệ thống (`POST /api/jobs/contract-status/run`): HĐ-2024-107 chuyển "Hết hiệu lực" đúng, nhưng job đồng thời chuyển CB2026107 sang **"Đã thôi việc"** (không phải "Chưa hợp đồng") nên không thêm được HĐ ký tiếp.

## 1.27
- **TC_UC1.27_01 – 03:** với HĐ "Còn hiệu lực", "Chờ gia hạn", "Hết hiệu lực", nút "Sửa hợp đồng" (biểu tượng bút) vẫn hiện và bấm được – đặc tả yêu cầu nút bị ẩn / vô hiệu hóa; khi bấm hệ thống báo đúng "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." và HĐ không đổi.
- **Không kiểm tra loại ký tự Số HĐ** (TC_UC1.27_05: hợp đồng bị sửa thành `hđ 2026#130`).
- **Ngày bị xóa trắng** (TC_UC1.27_09, 11) cho thông báo chung "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"; ngày không có thật bị trình duyệt chặn (TC_UC1.27_07, 10, 12).
- **TC_UC1.27_13:** ô Đơn vị công tác không có lựa chọn trống – không xóa trắng được.
- **TC_UC1.27_14:** tệp `.docx` bị từ chối khi tải lên nhưng các thay đổi khác vẫn được lưu ("HĐ giữ tệp cũ" đúng, nhưng HĐ đã bị sửa).
- **TC_UC1.27_21:** trong lần chạy toàn bộ, yêu cầu tải tệp lên bị ngắt kết nối (`ECONNRESET`, lỗi môi trường – máy chủ không khởi động lại, không ghi lỗi); chạy lại riêng ca này thì đạt. Kết quả ghi trong bảng là lần chạy lại.
- Các ca thành công (TC_UC1.27_22 – 36), kể cả kiểm tra lại "chưa có hiệu lực" khi lưu (TC_15), "Ngày hiệu lực phải sau ngày hiện tại" (TC_16), RB5 với HĐ trước (TC_20, 30, 31), đều đạt.
- **Ca bổ sung (TC_UC1.27_38–42):** TC_38 mô phỏng "đổi ngày hệ thống" bằng cách lùi các mốc ngày của HĐ-2026-132 1 ngày rồi chạy job trạng thái HĐ của hệ thống: HĐ chuyển "Còn hiệu lực" (T4) đúng và bị chặn sửa với đúng thông báo, nhưng nút "Sửa hợp đồng" vẫn bấm được. TC_39: hệ thống báo lỗi Ngày ký trước lỗi Số HĐ (không theo thứ tự trường). TC_40 báo thông báo chung. Đạt: HĐ bị xóa trong lúc sửa báo "Không tìm thấy hợp đồng", Ngày hiệu lực ở quá khứ bị chặn.

## 1.28
- **TC_UC1.28_01 – 03:** dòng HĐ không "Còn hiệu lực" không có nút "Chấm dứt trước hạn" nên không có thông báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" (hệ thống ẩn chức năng thay vì báo).
- **TC_UC1.28_05:** ngày không có thật bị trình duyệt chặn (thông báo tiếng Anh).
- **TC_UC1.28_11 – 15:** HĐ chuyển "Hết hiệu lực", lưu đúng ngày và lý do, có thông báo xem xét UC 1.33; nhưng thông báo là "Đã chấm dứt hợp đồng trước hạn" (đặc tả: "Chấm dứt hợp đồng trước hạn thành công") và trạng thái hợp đồng của nhân sự là "Hết hiệu lực" thay cho "Chưa hợp đồng".
- **Ca bổ sung (TC_UC1.28_17–21):** ngày sai định dạng báo "Ngày không hợp lệ" chung (TC_17). Đạt: HĐ bị xóa sau khi mở biểu mẫu (TC_18); TC_19 mô phỏng sang ngày hôm sau bằng job trạng thái HĐ – HĐ chuyển "Chờ gia hạn" và việc chấm dứt bị chặn đúng. TC_20: nhân sự chỉ còn HĐ "Chưa có hiệu lực" thì trạng thái HĐ của nhân sự là "Chưa có hiệu lực" thay vì "Chưa hợp đồng"; TC_21 lưu đúng, chỉ sai câu thông báo ("Đã chấm dứt hợp đồng trước hạn").

## 1.29
- **TC_UC1.29_01:** kết quả mong đợi "đủ 7 hồ sơ" ứng với CSDL mẫu của bảng ca; CSDL kiểm thử tự động có thêm hồ sơ do các UC khác tạo, nên kịch bản so số dòng hiển thị với **toàn bộ** hồ sơ trong CSDL (cùng ý "để trống thì hiện đủ danh sách"). Hệ thống không có thông báo "Vui lòng nhập từ khóa tìm kiếm" – để trống từ khóa thì hiển thị toàn bộ danh sách (phần này đúng đặc tả).
- Các ca tìm theo họ tên đầy đủ, một phần họ tên, không phân biệt hoa thường, lọc theo đơn vị, tìm theo mã bằng tài khoản Phòng TCKT đều đạt; danh sách cập nhật ngay khi gõ, không cần nhấn Enter.
- **Ca bổ sung (TC_UC1.29_08–12):** tìm theo **một phần** Mã cán bộ và Mã viết thường vẫn ra kết quả (TC_08, 09 – hệ thống so khớp gần đúng, không phân biệt hoa thường); từ khóa chỉ gồm khoảng trắng không báo "Vui lòng nhập từ khóa tìm kiếm" (TC_10). TC_11: CSDL kiểm thử có thêm hồ sơ seed tên không dấu ("Nguyen Van An"), nên kịch bản chỉ xét 7 hồ sơ mẫu – không hồ sơ tên có dấu "Nguyễn" nào khớp với `nguyen` (đạt). Lọc đơn vị cha không gồm đơn vị con (TC_12, đạt).

## 1.31
- **X8 – ngày công tác (TC_UC1.31_20, Đạt):** khi hai ngày bằng nhau, kịch bản xác nhận thông báo lỗi, biểu mẫu vẫn mở và số hồ sơ trong CSDL không tăng. Kết quả này chỉ xác nhận trường hợp ngày bằng nhau.
- **X9 – ngày chứng chỉ (TC_UC1.31_22, _23, _31, _32, Không đạt):** kịch bản dừng trước khi nhập ngày vì tìm thấy 0 trong 2 ô ngày cần có. Lần chạy xác nhận thiếu hai ô trên biểu mẫu, chưa kiểm được định dạng hay quan hệ giữa Ngày cấp và Ngày hết hạn.
- **X10 – người nước ngoài (TC_UC1.31_33, Đạt):** kịch bản xác nhận hồ sơ được tạo, sinh mã cán bộ, lưu đúng trạng thái, không gắn đơn vị và lưu đủ 7 trường mở rộng. Ca này không kiểm việc gán Đơn vị công tác, nhập ngày chứng chỉ, Lương hay Phụ cấp. Lần chạy cũng ghi nhận biểu mẫu thiếu trường Đơn vị công tác (TC_UC1.31_28–_30: hồ sơ không thuộc Khoa CNTT) và mục Lương & Phụ cấp.
- **Không kiểm tra theo đặc tả:** Họ tên có chữ số (TC_03), ảnh chân dung là PDF (TC_16), không có quá trình công tác (TC_18), không có chứng chỉ (TC_21) đều được lưu thành công; bằng cấp / GPLĐ `.docx` bị từ chối khi tải tệp nhưng hồ sơ vẫn được lưu (TC_17, 26).
- **Thông báo khác đặc tả:** CCCD sai ("Số CCCD không được để trống", "Số CCCD phải gồm đúng 12 chữ số" thay cho "Số CCCD/CMND không hợp lệ" – TC_07 – 10), SĐT trống (TC_13), Số Visa trống ("… là bắt buộc khi là người nước ngoài" – TC_24), thông báo thành công "Thêm nhân sự thành công" (TC_28 – 30); ngày không có thật / email sai bị trình duyệt chặn (TC_05, 12, 19, 25).
- **Đánh dấu mục có lỗi:** biểu mẫu chia thành các mục (không phải tab); mục có lỗi hiện "(có lỗi)" ở tiêu đề – TC_02, 15 đạt. Ở TC_17, 18, 21 hồ sơ được lưu luôn nên không có mục nào bị đánh dấu.
- **Mã cán bộ sinh tự động:** bảng ca giả định CSDL được khôi phục trước mỗi ca (mã mới luôn là `CB2026015`); CSDL kiểm thử tự động không khôi phục giữa các ca, nên kịch bản so với mã kế tiếp sau mã lớn nhất của năm 2026 ngay trước khi lưu – TC_33 (1 mã) và TC_37 (3 mã liên tiếp) đều đạt.
- **Thêm từ Excel:** sai cấu trúc cột báo "Cấu trúc cột dữ liệu không hợp lệ. Thiếu trường thông tin bắt buộc trong file: nationalId" (TC_35); dòng lỗi được đánh số theo dòng của trang tính (dòng tiêu đề là dòng 1) nên "dòng 3", "dòng 5" của tệp được báo là dòng 4, 6 (TC_36); không tạo hồ sơ nào – đúng.
- **Ca bổ sung (TC_UC1.31_38–59):** Hủy ở luồng Excel, Họ tên chỉ khoảng trắng, ngày sinh sai định dạng, Email không có dấu chấm sau @ đạt. Hồ sơ vẫn được lưu khi thiếu PDF bằng cấp (TC_44), không có dòng gia đình (TC_45), ngày cấp chứng chỉ không có thật / sai định dạng (TC_51, 52). Thiếu Nơi công tác / Tên / Nơi cấp chứng chỉ báo thông báo riêng từng trường thay cho câu chung của đặc tả (TC_46, 49, 50). Chứng chỉ `.docx` bị chặn tải lên nhưng hồ sơ vẫn được tạo (TC_53). Excel: tệp rỗng báo "File Excel không có dữ liệu (file rỗng)" (TC_57); lỗi trùng CCCD đánh số theo dòng trang tính (TC_58, 59 – lệch 1 so với bảng ca, như TC_36); không tạo hồ sơ nào (đúng).

## 1.33
- **TC_UC1.33_01:** nút chuyển thành "Đã thôi việc" và bị vô hiệu hóa (không mở được hộp thoại – đúng), nhưng câu "Nhân sự này đã được đánh dấu thôi việc trước đó." chỉ nằm trong thuộc tính `title` của nút bị vô hiệu hóa nên không hiện ra cho người dùng.
- **TC_UC1.33_08:** bảng ca không ghi Lý do thanh lý, nhưng CB2025101 đang có HĐ còn hiệu lực nên hộp thoại bắt buộc trường này; kịch bản điền một Lý do thanh lý hợp lệ để kiểm tra đúng biến của ca (chức vụ quản lý).
- **TC_UC1.33_04:** ngày không có thật bị trình duyệt chặn (thông báo tiếng Anh).
- **TC_UC1.33_09, 10:** khi mở hộp thoại có hiện cảnh báo thanh lý và trường Lý do thanh lý; khi nhấn "Xác nhận" với Lý do thanh lý trống / chỉ khoảng trắng, hệ thống đánh dấu trường và báo "Lý do thanh lý hợp đồng trước hạn không được để trống" nhưng **không hiện lại** câu cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực…" như đặc tả; dữ liệu không đổi.
- Các ca còn lại đạt: kiểm tra Lý do (trống, khoảng trắng, quá 1000 ký tự), chức vụ quản lý, Lý do thanh lý quá 1000 ký tự, lưu đủ 1000 ký tự, gỡ khỏi đơn vị, HĐ "Hết hiệu lực", khóa tài khoản.
- **Ca bổ sung (TC_UC1.33_24–33):** đạt 9/10 – lỗi ngày được báo trước lỗi chức vụ; Hủy giữ nguyên dữ liệu; Lý do / Lý do thanh lý có khoảng trắng hai đầu được cắt và lưu đủ 1 / 1000 ký tự. TC_25 không đạt: khi Lý do thanh lý trống, hệ thống báo lỗi Lý do thanh lý trước, không kiểm tra chức vụ trước như RB4.
