# Phương pháp kiểm thử tự động chung

Nhóm dùng **Playwright Test 1.55.0** (TypeScript, Chromium) để kiểm thử giao diện web của hệ thống HRMS (`ptdapm`) với frontend React/Vite, backend Express và CSDL PostgreSQL. Các kịch bản chạy tuần tự vì dùng chung CSDL kiểm thử.

Mỗi ca trong bảng hộp đen tương ứng với một kịch bản mang cùng mã ca. Kịch bản thực hiện thao tác trên giao diện, đối chiếu kết quả mong đợi với phản hồi hiển thị và kiểm tra thay đổi trong CSDL khi ca có yêu cầu. Dữ liệu được chuẩn bị theo từng UC; các ngoại lệ về khôi phục dữ liệu hoặc điều chỉnh dữ liệu theo ngày chạy được ghi tại UC liên quan.

Mỗi mục **Kiểm thử tự động** trong báo cáo trình bày dữ liệu, kết quả mong đợi, mã kịch bản và kết quả chạy theo cùng mã ca để tiện đối chiếu.

# Hướng dẫn kỹ thuật kiểm thử tự động

| Thành viên | Use Case | Tệp tài liệu |
| :--- | :--- | :--- |
| **Nguyễn Hồng Phúc** | UC 1.5, 1.6, 1.7 | `NguyenHongPhuc_KiemThuTuDong.md` |
| **Nguyễn Hải Ninh** | UC 1.8, 1.10, 1.12 | `NguyenHaiNinh_KiemThuTuDong.md` |
| **Ngô Quang Tùng** | UC 1.29, 1.31, 1.33 | `NgoQuangTung_KiemThuTuDong.md` |
| **Ngô Đức Nam Khánh** | UC 1.25, 1.27, 1.28 | `NgoDucNamKhanh_KiemThuTuDong.md` |

**1. Công cụ**

| Thành phần | Phiên bản | Vai trò |
| :--- | :--- | :--- |
| Playwright Test (`@playwright/test`) | 1.55.0, trình duyệt Chromium | Điều khiển trình duyệt, kiểm tra (`expect`), reporter `list` / `html` / `json` |
| TypeScript, Node.js | Node 24 | Ngôn ngữ viết kịch bản |
| `embedded-postgres` | 18.6 | PostgreSQL nhúng thay cho `docker compose up -d` (máy kiểm thử không bật ảo hóa) |
| `pg` | 8.23 | Chuẩn bị "CSDL có sẵn" của từng bảng ca và kiểm tra cột "Thay đổi dữ liệu" (bản ghi, trạng thái, lịch sử) |
| Hộp thư giả `tests/support/smtp-sink.ts` | – | Máy chủ SMTP nhỏ nghe cổng 587, nhận thư hệ thống gửi (UC 1.5: email mật khẩu tạm thời); tắt nó = "tắt dịch vụ gửi thư" |
| `exceljs` (có sẵn trong `ptdapm`) | – | Sinh các tệp Excel kiểm thử cho UC 1.31 (`scripts/make-excel-fixtures.mjs`) |

**2. Dựng hệ thống bị kiểm thử (lệnh đã dùng)**

Hệ thống là monorepo `ptdapm`: backend Express (`http://localhost:3000`), frontend React/Vite (`http://localhost:5173`), CSDL PostgreSQL. Dùng 4 cửa sổ dòng lệnh:

```bash
# (1) Chuẩn bị bộ kiểm thử – một lần
cd nhom8_parts/tu_dong/code
npm install
npx playwright install chromium

# (2) CSDL – giữ cửa sổ này chạy (Ctrl+C để dừng)
npm run db:start            # PostgreSQL nhúng: localhost:5432, db=hrms, user/password như ptdapm/.env

# (3) Lược đồ + dữ liệu mẫu, rồi backend – trong thư mục ptdapm
cd ptdapm
npm install
cp .env.example .env        # rồi sửa SMTP_SECURE (xem dưới)
npm run db:push -w @hrms/backend -- --force
npm run seed -w @hrms/backend
npm run dev -w @hrms/backend      # Server running at http://localhost:3000

# (4) Frontend – trong thư mục ptdapm
npm run dev -w @hrms/frontend     # VITE ready – http://localhost:5173
```

Các điểm phải xử lý khi dựng (không sửa mã nguồn hệ thống):

- **Bảng mã CSDL:** `initdb` mặc định trên Windows tạo CSDL mã `WIN1252`, `npm run seed` lỗi `22P05 report_untranslatable_char` ngay ở dữ liệu tiếng Việt đầu tiên. `scripts/db.mjs` khởi tạo cụm CSDL với `--encoding=UTF8 --locale=C`.
- **Chạy trên Linux / WSL:** cổng 587 cần quyền root nên hộp thư giả và `ptdapm/.env` dùng `SMTP_PORT=2587` (biến môi trường `SMTP_PORT` khi chạy Playwright). Nếu Chromium báo thiếu `libnss3` / `libnspr4` mà không có quyền `sudo`, tải gói bằng `apt-get download libnss3 libnspr4`, giải nén bằng `dpkg-deb -x` và đặt `LD_LIBRARY_PATH` tới thư mục thư viện.
- **Lỗi cấu hình phát hiện được – `SMTP_SECURE`:** gói `@hrms/env` đọc biến này bằng `z.coerce.boolean()`, nên chuỗi `"false"` trong `.env.example` bị hiểu thành `true` (mọi chuỗi khác rỗng đều là `true`). Hệ thống mở kết nối TLS tới cổng 587 và **không gửi được thư nào**: mọi tài khoản mới đều nhận thông báo "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu…". Trong `ptdapm/.env` dòng này được để trống (`SMTP_SECURE=`) kèm chú thích; đây là thay đổi môi trường duy nhất.

**3. Cấu trúc mã kiểm thử (`nhom8_parts/tu_dong/code`)**

```text
code/
├── package.json, playwright.config.ts, tsconfig.json
├── scripts/
│   ├── db.mjs                      # PostgreSQL nhúng (UTF8)
│   └── make-excel-fixtures.mjs     # sinh tệp Excel cho UC 1.31
└── tests/
    ├── support/
    │   ├── global-setup.ts         # kiểm tra hệ thống đang chạy, nạp dữ liệu kiểm thử chung
    │   ├── fixtures.ts             # đăng nhập, so khớp thông báo, nhập ngày, nút ngoài màn hình, IP giả
    │   ├── db.ts                   # truy vấn CSDL
    │   ├── test-data.ts            # tài khoản, hồ sơ, đơn vị, hợp đồng kiểm thử + hàm khôi phục
    │   ├── smtp-sink.ts            # hộp thư giả
    │   ├── org-status.ts           # dữ liệu + thao tác hộp thoại Giải thể / Sáp nhập (UC 1.10, 1.12)
    │   ├── contracts.ts            # dữ liệu + thao tác hợp đồng, dời ngày theo "hôm nay" (UC 1.25, 1.27, 1.28)
    │   └── employees.ts            # CSDL mẫu 7 hồ sơ (UC 1.29, 1.31, 1.33)
    ├── files/                      # tệp tải lên: PDF quyết định / hợp đồng / bằng cấp, ảnh, .docx, .csv, .xlsx
    └── uc-1.N-<ten-chuc-nang>.spec.ts   # MỖI UC MỘT TỆP, mỗi ca hộp đen MỘT test("TC_UC1.N_xx – …")
```

Mẫu chung của một tệp kịch bản:

```ts
test.describe("UC 1.N – <Tên chức năng>", () => {
  test.beforeEach(async ({ page }) => {
    await resetData();                 // "CSDL có sẵn (khôi phục trước mỗi ca)" của bảng ca kiểm thử
    await loginOk(page, "CB001");      // đăng nhập qua màn hình /login
  });
  test("TC_UC1.N_01 – <Tên ca>", async ({ page }) => {
    // Các bước thực hiện của bảng ca → thao tác trên giao diện
    // Kết quả mong đợi → expectMessage(...) + truy vấn CSDL kiểm tra "Thay đổi dữ liệu"
  });
});
```

**4. Quy ước khi chuyển bảng ca kiểm thử hộp đen thành kịch bản**

1. **Một ca – một test.** Tên test bắt đầu bằng mã ca (`TC_UC1.8_17 – …`); bảng ánh xạ của từng UC ghi tệp và dòng của test.
2. **Dữ liệu.** "Dữ liệu chuẩn" và "CSDL có sẵn" được chuẩn bị theo từng UC. Các kịch bản khôi phục dữ liệu theo thiết kế của từng UC; ví dụ UC 1.31 không khôi phục toàn bộ CSDL giữa các ca và đối chiếu mã cán bộ mới với mã kế tiếp tại thời điểm chạy. Ký hiệu `B×n`, `M×n`, `E(m)`, `L×n`, `T×n`, `X×n` được sinh đúng độ dài và được kiểm tra độ dài ngay trong kịch bản.
3. **"Báo <thông báo>"** đạt khi trên màn hình có phần tử (toast hoặc dòng lỗi dưới trường) chứa **nguyên văn** câu thông báo của bảng ca. Khi không thấy, kịch bản ghi lại mọi thông báo hệ thống thực sự hiển thị (kể cả toast đã tự ẩn và thông báo chặn gửi biểu mẫu của trình duyệt) – đó chính là cột "lý do không đạt".
4. **"Thay đổi dữ liệu"** (bản ghi được tạo / không tạo, trạng thái, lưu đủ độ dài, dòng lịch sử, tài khoản bị khóa…) được kiểm tra bằng truy vấn CSDL sau thao tác trên giao diện.
5. **Kiểm tra mềm cho câu thông báo thành công** (`expect.soft`): nếu câu thông báo khác đặc tả, ca vẫn chạy tiếp để kiểm tra phần dữ liệu rồi mới được tính là Không đạt; nhờ vậy lý do ghi rõ "chỉ sai câu thông báo" hay "sai cả dữ liệu".
6. **Nhập ngày như người dùng.** Các ô ngày của hệ thống là `<input type="date">`; kịch bản gõ phím đúng ngày / tháng / năm của bảng ca (tự nhận biết thứ tự ô ngày của trình duyệt), kể cả ngày không có thật (`31/02`, `00/02`) và chuỗi sai định dạng (`14-02-2026`). Ô ngày của trình duyệt có thể chặn hoặc tự sửa giá trị – giá trị thực của ô khi gửi được ghi vào cột Ghi chú.
7. **Ngày phụ thuộc "hôm nay".** UC 1.8 và TC_UC1.6_44: biên `hôm qua / hôm nay / ngày mai` tính theo ngày chạy. UC 1.7, 1.25, 1.27, 1.28: bảng ca lấy "hôm nay" là `09/10/2026`; mọi ngày **có thật** của bảng ca và của dữ liệu có sẵn được dời cùng một số ngày `Δ = ngày chạy − 09/10/2026` (hàm `sd()` trong `support/contracts.ts`) để giữ nguyên quan hệ với hôm nay (biên ±1 ngày, số ngày còn lại của HĐ cũ, thời hạn 12 / 36 tháng). Ngày không có thật giữ nguyên. Các ca yêu cầu "đặt ngày hệ thống" sang ngày khác (TC_UC1.27_38, TC_UC1.28_19) không đổi được đồng hồ máy chủ khi đang chạy: kịch bản lùi các mốc ngày của hợp đồng 1 ngày (tương đương đồng hồ tiến 1 ngày) rồi gọi job cập nhật trạng thái hợp đồng của chính hệ thống (`POST /api/jobs/contract-status/run`, job mà hệ thống chạy hằng ngày lúc 00:05).
8. **Nhãn giao diện khác tên gọi trong đặc tả** (ví dụ "Thêm mới người dùng" ↔ nút "Thêm tài khoản", "Lưu" ↔ "Tạo tài khoản" / "Lưu đơn vị" / "Lưu xác nhận", "Đồng ý" ↔ "Xác nhận", vai trò "Cán bộ nhân sự" ↔ "Cán bộ") không bị coi là lỗi: kịch bản dùng nhãn thật của hệ thống.
9. **Giới hạn đăng nhập.** Hệ thống chỉ cho 5 lần đăng nhập / phút / địa chỉ IP (chống dò mật khẩu). Mỗi ca đăng nhập lại từ đầu nên mỗi trình duyệt được gán một địa chỉ IP giả riêng (header `X-Forwarded-For`, hệ thống đặt `trust proxy`) – tương đương mỗi ca chạy trên một máy khác.
10. **Nút bị đẩy ra ngoài màn hình** (chuỗi dài liền không dấu cách, lý do 1000 ký tự) được chọn bằng bàn phím như người dùng (hàm `pressButton`), có ghi chú trong kết quả.
11. **Tài khoản dùng khi chạy:** Quản trị viên `CB001` / `Admin@2026` (UC 1.5, 1.8, 1.10, 1.12); Phòng TCCB `tccb_user` / `tccb1234` (UC 1.6, 1.7, 1.25 – 1.33); Phòng TCKT `tckt_user` / `tckt1234` (TC_UC1.29_07).

**5. Khảo sát giao diện của 12 Use Case**

Cả 12 Use Case đều có màn hình tương ứng trên hệ thống; không UC nào phải ghi "hệ thống chưa cài đặt". Phần chưa cài đặt chỉ nằm ở mức trường dữ liệu (ghi ở cột cuối).

| UC | Màn hình / đường dẫn | Thao tác chính trên giao diện | Phần đặc tả hệ thống chưa có |
| :--- | :--- | :--- | :--- |
| 1.3 Đổi mật khẩu | `/my/change-password` (menu người dùng → "Đổi mật khẩu") | `#currentPassword`, `#newPassword`, `#confirmPassword`, "Lưu mật khẩu", hộp "Xác nhận đổi mật khẩu" | – |
| 1.5 Thêm tài khoản | `/accounts` → "Thêm tài khoản" | Email, ô chọn hồ sơ có tìm kiếm, Vai trò, "Tạo tài khoản", hộp "Thông tin đăng nhập" | – |
| 1.7 Khóa / mở khóa tài khoản | `/accounts` | Nút "Khóa" / "Mở khóa" trên dòng, hộp xác nhận | – |
| 1.8 Tạo đơn vị | `/org-units` (cây tổ chức) → "+" "Thêm đơn vị con" | Mã, Tên, Loại, Đơn vị cha, Email, SĐT, Ngày thành lập, Đơn vị nút, "Lưu đơn vị", hộp "Xác nhận thêm đơn vị" | Không để trống được Loại đơn vị (mặc định "Khoa") |
| 1.10 Giải thể đơn vị | `/org-units/<id>` → "Giải thể" | Ngày hiệu lực, Số QĐ, Ngày QĐ, File, Lý do, phương án đơn vị con A/B, Đơn vị quản lý mới, "Lưu xác nhận" | – |
| 1.12 Sáp nhập đơn vị | `/org-units/<id>` → "Sáp nhập" | Như UC 1.10 + "Đơn vị nhận sáp nhập" | – |
| 1.25 Thêm hợp đồng | `/employees/<id>/contracts` → "Thêm mới hợp đồng" | Mã nhân sự + "Kiểm tra", Loại HĐ, Số HĐ, Ngày ký / hiệu lực / hết hạn, Đơn vị, "Tải PDF", Nội dung, "Lưu" | Loại HĐ ngừng sử dụng bị ẩn khỏi danh sách |
| 1.27 Sửa hợp đồng | `/employees/<id>/contracts` → biểu tượng bút "Sửa hợp đồng" | Như UC 1.25 (điền sẵn) | Không xóa trắng được Đơn vị công tác |
| 1.28 Chấm dứt hợp đồng | `/employees/<id>/contracts` → "Chấm dứt trước hạn" | Ngày chấm dứt, Lý do, "Xác nhận", hộp "Xác nhận chấm dứt hợp đồng" | Nút chỉ có trên HĐ "Còn hiệu lực" |
| 1.29 Tìm kiếm hồ sơ | `/employees` | Ô tìm "Tìm theo họ tên, mã, CCCD, email, SĐT", bộ lọc Đơn vị công tác, bảng kết quả | – (bộ lọc giới tính có ở API nhưng không có trên giao diện, không thuộc bảng ca) |
| 1.31 Thêm hồ sơ | `/employees/new` ("Thêm hồ sơ nhân sự"), "Thêm mới từ Excel" | Ảnh, thông tin cá nhân, người nước ngoài (7 trường), gia đình, công tác, ngân hàng, Đoàn/Đảng, trình độ, bằng cấp, chứng chỉ; hộp nhập Excel | Ngày cấp / hết hạn chứng chỉ, Đơn vị công tác, Lương & Phụ cấp |
| 1.33 Đánh dấu thôi việc | `/employees/<id>` → "Đánh dấu thôi việc" | Ngày thôi việc, Lý do, Lý do thanh lý HĐ (khi còn HĐ hiệu lực), "Xác nhận" | – |

**6. Cách chạy**

```bash
cd nhom8_parts/tu_dong/code
npx playwright test                                   # toàn bộ 12 UC (chạy tuần tự, workers = 1)
npx playwright test tests/uc-1.8-tao-don-vi.spec.ts   # một UC
npx playwright test -g "TC_UC1.8_17"                  # một ca
npx playwright show-report                            # báo cáo HTML (ảnh chụp + trace của ca không đạt)
python ../gen_tu_dong_md.py                           # chỉ sinh lại tài liệu sau khi có kết quả chạy toàn bộ
```

Khi chỉ chạy một vài ca, lưu JSON riêng (biến `PLAYWRIGHT_JSON_OUTPUT_FILE`) và đối chiếu từng ca với báo cáo hiện có; không dùng kết quả chạy chọn lọc để ghi đè bảng lịch sử của cả nhóm.

`playwright.config.ts`: `baseURL = http://localhost:5173`, `workers: 1` (các ca dùng chung một CSDL), `locale: vi-VN`, múi giờ `Asia/Ho_Chi_Minh`, reporter `list` + `html` + `json` (`results/results.json`), lưu ảnh chụp và trace khi ca không đạt. `global-setup.ts` báo lỗi rõ nếu backend / frontend chưa chạy rồi nạp dữ liệu kiểm thử chung.

# Tổng hợp kết quả kiểm thử tự động

<!-- TONG_HOP -->
Báo cáo Playwright từ 21:52 30/11/2026 đến 23:03 30/11/2026: **450 ca thiết kế**, **243 đạt**, **203 không đạt**, **4 chưa có kết quả**.

| UC | Chức năng | Thành viên | Số ca thiết kế | Đạt | Không đạt | Chưa có kết quả | Tỷ lệ đạt |
| :--- | :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| 1.5 | Thêm mới tài khoản người dùng | Nguyễn Hồng Phúc | 22 | 12 | 6 | 4 | 54,5% |
| 1.6 | Ghi nhận đánh giá cho nhân sự | Nguyễn Hồng Phúc | 56 | 42 | 14 | 0 | 75,0% |
| 1.7 | Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự | Nguyễn Hồng Phúc | 30 | 16 | 14 | 0 | 53,3% |
| 1.8 | Tạo mới đơn vị tổ chức nhân sự | Nguyễn Hải Ninh | 37 | 13 | 24 | 0 | 35,1% |
| 1.10 | Giải thể đơn vị tổ chức nhân sự | Nguyễn Hải Ninh | 42 | 29 | 13 | 0 | 69,0% |
| 1.12 | Sáp nhập đơn vị tổ chức nhân sự | Nguyễn Hải Ninh | 41 | 29 | 12 | 0 | 70,7% |
| 1.29 | Tìm kiếm hồ sơ nhân sự | Ngô Quang Tùng | 12 | 8 | 4 | 0 | 66,7% |
| 1.31 | Thêm mới Hồ sơ nhân sự | Ngô Quang Tùng | 59 | 16 | 43 | 0 | 27,1% |
| 1.33 | Đánh dấu thôi việc nhân sự | Ngô Quang Tùng | 33 | 28 | 5 | 0 | 84,8% |
| 1.25 | Thêm mới hợp đồng lao động | Ngô Đức Nam Khánh | 55 | 13 | 42 | 0 | 23,6% |
| 1.27 | Chỉnh sửa hợp đồng lao động chưa có hiệu lực | Ngô Đức Nam Khánh | 42 | 28 | 14 | 0 | 66,7% |
| 1.28 | Chấm dứt hợp đồng lao động trước hạn | Ngô Đức Nam Khánh | 21 | 9 | 12 | 0 | 42,9% |
| **Tổng** | | | **450** | **243** | **203** | **4** | **54,0%** |
<!-- /TONG_HOP -->

**Lần chạy bổ sung ngày 30/11/2026:** chạy riêng hai ca RB5 của UC 1.25 và UC 1.27 trên Chromium, HRMS và PostgreSQL kiểm thử cục bộ (Windows, 1 worker, khoảng 30 giây): **1 đạt, 1 không đạt**. Cả hai thao tác đều lưu được hợp đồng với ngày hiệu lực sau ngày chấm dứt và trước ngày hết hạn ban đầu của hợp đồng trước. `TC_UC1.27_37` đạt; `TC_UC1.25_39` không đạt do câu thông báo khác đặc tả, dù kiểm tra dữ liệu đều đạt.

**Tổng hợp qua hai đợt trên 12 UC hiện hành (tổng 337 ca thiết kế):** **273 ca đã có kết quả thực thi (152 đạt, 121 không đạt)** và **64 ca (UC 1.6, UC 1.7) đã hoàn tất kịch bản, chưa chạy thực tế**. Đây là số liệu gộp từ bảng lịch sử 27/11 và lần chạy bổ sung 30/11.

Bảng tổng hợp dùng kết quả chạy lại của `TC_UC1.27_21` (Đạt). Ca này bị ngắt kết nối khi tải tệp trong lần chạy toàn bộ (`ECONNRESET`), nên lần chạy đó không được dùng để kết luận lỗi chức năng.

**Các nhóm lỗi chính phát hiện được**

- **Thông báo khác nguyên văn đặc tả** – nhóm lớn nhất. Nhiều ca thành công lưu dữ liệu đúng hoàn toàn nhưng câu thông báo khác ("Thêm đơn vị thành công" / "Thêm mới đơn vị thành công"; "Thêm hợp đồng thành công (…)" / "Thêm mới hợp đồng thành công"; "Đã chấm dứt hợp đồng trước hạn"; "Thêm nhân sự thành công"); nhiều câu báo lỗi trường cũng khác (UC 1.5, 1.10, 1.12, 1.25, 1.27, 1.31).
- **Thiếu kiểm tra loại ký tự** của Tên / Mã đơn vị (UC 1.8), Số quyết định (UC 1.10, 1.12), Số hợp đồng (UC 1.25, 1.27), Họ tên (UC 1.31): dữ liệu sai được lưu.
- **Ô ngày là bộ chọn ngày của trình duyệt**: ngày không có thật bị chặn bằng thông báo tiếng Anh của trình duyệt thay cho thông báo của hệ thống; chuỗi sai định dạng hoặc ngày `00`, `32` bị tự sửa thành một ngày hợp lệ khác và **được lưu** (UC 1.10, 1.12).
- **Tệp sai loại** (`.docx`) bị từ chối lúc tải lên nhưng bản ghi vẫn được lưu không kèm tệp (UC 1.25, 1.27, 1.31).
- **Ẩn chức năng thay vì báo lỗi**: loại HĐ ngừng sử dụng bị ẩn (UC 1.25), nút chấm dứt chỉ có trên HĐ "Còn hiệu lực" (UC 1.28), câu "đã thôi việc trước đó" chỉ nằm trong `title` của nút bị vô hiệu hóa (UC 1.33). Ngược lại, nút "Sửa hợp đồng" vẫn bấm được với HĐ đã có hiệu lực thay vì bị ẩn / vô hiệu hóa (UC 1.27), và khi xác nhận thiếu Lý do thanh lý không hiện lại cảnh báo thanh lý (UC 1.33).
- **Biểu mẫu thiếu trường so với đặc tả** (UC 1.31: ngày cấp / hết hạn chứng chỉ, đơn vị công tác, lương & phụ cấp); Loại đơn vị không để trống được (UC 1.8).
- **"Hủy" không quay về màn hình đặc tả nêu** (UC 1.8, 1.10, 1.12, 1.25).
- **Cấu hình:** `SMTP_SECURE=false` bị hiểu là `true`, làm môi trường kiểm thử không gửi được thư trước khi điều chỉnh cấu hình.
- **Giao diện:** chuỗi dài liền không dấu cách đẩy nút "Xác nhận" ra ngoài màn hình (UC 1.8), lý do 1000 ký tự làm hộp thoại dài hơn màn hình (UC 1.33).
