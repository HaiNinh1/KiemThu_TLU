**Nguyễn Hải Ninh – 2351170609**

**Phân hệ: Cơ cấu Tổ chức, Bổ nhiệm & Bãi nhiệm**

**Kiểm thử hộp trắng (White-box testing)**

*Quy ước:* `db.xxx()`, `isValidXxx()`, `isDigitsOnly()`, `isMergeReason()`, `toIsoDate()` là các hàm xử lý/truy vấn dùng trong mã nguồn, mỗi lời gọi là 1 câu lệnh (không ghép thân hàm được gọi vào đồ thị). Trong CFG, các câu lệnh tuần tự liền nhau được gộp thành một đỉnh và mọi `throw` / `return` nối về đỉnh `end`; số đỉnh N tính cả `start` và `end`. Trong kiểm thử dòng dữ liệu (DFG), mỗi câu lệnh là một đỉnh riêng (không gộp), đỉnh `1` là `def` của các tham số đầu vào, đỉnh `if` / điều kiện lặp là đỉnh `Null` (biến trong điều kiện ghi ở p-use của cạnh ra), vòng `for … of` tách thành đỉnh điều kiện lặp và đỉnh gán phần tử, các đỉnh `throw` / `return` là đỉnh kết thúc, và các biến đối tượng (`data`, `body`, `parent`, `unit`, `target`) được xem như một biến đơn. Trong phạm vi từng UC, mã ca kiểm thử dòng điều khiển ký hiệu `Tc1, Tc2…`, dòng dữ liệu ký hiệu `DF1, DF2…` và kiểm thử vòng lặp ký hiệu `tcl0 … tcl(n+1)`. Hàm `createOrgUnit` (UC 1.8) không có vòng lặp; `dissolveOrgUnit` (UC 1.10) và `mergeOrgUnit` (UC 1.12) có vòng lặp nên áp dụng thêm kiểm thử vòng lặp.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.8: TẠO MỚI ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Hàm được phân tích (mã đầy đủ theo đặc tả UC 1.8):* `createOrgUnit(data)` – kiểm tra đơn vị cha theo `RB1` (tồn tại, "Đang hoạt động", không phải đơn vị nút), kiểm tra lần lượt các trường `X2 → X7` theo `RB2` (báo lỗi ở trường sai đầu tiên), chỉ khi mọi trường hợp lệ mới tra CSDL mã trùng (`RB3`), sau đó lưu đơn vị với trạng thái "Đang hoạt động" (`RB5`) và ghi lịch sử thay đổi. Điểm cuối API tham chiếu: `POST /api/org-units`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function createOrgUnit(data) {
  const parent = await db.findUnit(data.parentId);                       // 1
  if (!parent)                                                           // 2
    throw new Error("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động"); // 3
  if (parent.status !== "active")                                        // 4
    throw new Error("Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập."); // 5
  if (parent.isLeaf)                                                     // 6
    throw new Error("Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con."); // 7
  const name = data.unitName.trim();                                     // 8
  if (!name)                                                             // 9
    throw new Error("Tên đơn vị không được để trống");                   // 10
  if (!isValidUnitName(name))                                            // 11
    throw new Error("Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng"); // 12
  if (name.length > 255)                                                 // 13
    throw new Error("Tên đơn vị không được vượt quá 255 ký tự");         // 14
  if (!data.unitCode)                                                    // 15
    throw new Error("Mã đơn vị không được để trống");                    // 16
  if (!isValidUnitCode(data.unitCode))                                   // 17
    throw new Error("Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -");    // 18
  if (data.unitCode.length > 50)                                         // 19
    throw new Error("Mã đơn vị không được vượt quá 50 ký tự");           // 20
  if (!isValidUnitType(data.unitType))                                   // 21
    throw new Error("Vui lòng chọn loại đơn vị");                        // 22
  if (data.foundedOn && !isValidDate(data.foundedOn))                    // 23
    throw new Error("Ngày thành lập không hợp lệ");                      // 24
  if (data.foundedOn && toIsoDate(data.foundedOn) > db.today())          // 25
    throw new Error("Ngày thành lập không được sau ngày hiện tại");      // 26
  if (data.email && !isValidEmail(data.email))                           // 27
    throw new Error("Email không hợp lệ");                               // 28
  if (data.phone && !isDigitsOnly(data.phone))                           // 29
    throw new Error("Số điện thoại chỉ được nhập số");                   // 30
  const existing = await db.findUnitByCode(data.unitCode);               // 31
  if (existing)                                                          // 32
    throw new Error("Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.");     // 33
  const unit = await db.insertUnit({ ...data, unitName: name, status: "active" }); // 34
  await db.insertHistory(unit.id, "CREATE");                             // 35
  return { unit, message: "Thêm mới đơn vị thành công" };                // 36
}
```

*Ghi chú:* Biểu mẫu gửi các trường văn bản bỏ trống dưới dạng chuỗi `""`; Ngày thành lập được truyền nguyên dạng người dùng nhập (`dd/mm/yyyy`) để hàm kiểm tra định dạng `X5`, rồi đổi sang ISO bằng `toIsoDate()` khi so với `db.today()` = `"2026-10-25"` (hôm nay `25/10/2026` của hộp đen). Trạng thái đơn vị: `"active"` = "Đang hoạt động", `"dissolved"` = "Giải thể", `"merged"` = "Sáp nhập"; `isLeaf` là thuộc tính "Đơn vị nút" (`X8`, mặc định `false`). Các trường Địa chỉ, Địa chỉ văn phòng, Website không có ràng buộc nên được lưu nguyên qua `...data`. Hai thao tác thuộc giao diện **không** nằm trong hàm: (1) chọn "Hủy" ở hộp xác nhận (`RB4`) – hàm chỉ được gọi sau khi người dùng xác nhận, nên TC_UC1.8_16 không quan sát được ở mức hàm; (2) vô hiệu hóa nút "Thêm mới đơn vị" khi đơn vị cha là đơn vị nút – hàm vẫn kiểm tra lại `parent.isLeaf` (câu 6–7) và trả đúng thông báo của đặc tả. *Dữ liệu chuẩn* `D` (đồng bộ hộp đen): `parentId` = `u-tlu` (Trường Đại học Thủy Lợi, `active`, không phải đơn vị nút), `unitName` = `"Khoa Kinh tế"`, `unitCode` = `"KT"`, `unitType` = `"Khoa"`, `foundedOn` = `"01/09/2000"`, `email` = `"kt@tlu.edu.vn"`, `phone` = `"0243852201"`, `isLeaf` = `false`. CSDL có sẵn: Khoa CNTT (`u-cntt`, mã `CNTT`, `active`), Trung tâm Tin học (`u-tth`, mã `TTTH`, `dissolved`), Phòng Quản trị (`u-pqt`, `merged`), Phòng thí nghiệm Phần mềm (`u-ptn-pm`, `active`, `isLeaf = true`); không có `u-khong-ton-tai`. Ký hiệu `B×n`, `M×n` là chuỗi gồm n chữ `B`, `M`.

*Đối chiếu mã nguồn với đặc tả (`RB1–RB6` và `X1–X8`):*
- `RB1` *(câu 1–7 – `X1`)*: lấy đơn vị cha (`1`), rồi kiểm tra theo thứ tự: tồn tại (`2–3`, thông báo phía máy chủ của `RB6`, chỉ xảy ra khi gọi API trực tiếp), không giải thể / sáp nhập `X1-N1, X1-N2` (`4–5`), không phải đơn vị nút `X1-N3` (`6–7`). Đơn vị cha sai thì `throw` ngay, không trường nào khác được kiểm tra.
- `RB2` *(câu 8–30 – `X2 → X7`)*: `X2` bỏ khoảng trắng đầu/cuối (`8`), trống (`9–10`), loại ký tự qua `isValidUnitName` (`11–12`), độ dài `<= 255` (`13–14`); `X3` trống (`15–16`), loại ký tự qua `isValidUnitCode` (`17–18`), độ dài `<= 50` (`19–20`); `X4` thuộc 7 loại qua `isValidUnitType` (`21–22`); `X5` không bắt buộc: nếu có thì đúng định dạng và là ngày có thật (`23–24`), không sau hôm nay (`25–26`); `X6` không bắt buộc, nếu có thì đúng dạng email (`27–28`); `X7` không bắt buộc, nếu có thì chỉ gồm chữ số (`29–30`). Gặp trường sai đầu tiên thì `throw` và dừng.
- `RB3` *(câu 31–33 – `X3` ↔ CSDL)*: chỉ khi `RB2` đạt mới tra mã trùng; `db.findUnitByCode` tra trên mọi đơn vị, kể cả đơn vị đã giải thể / sáp nhập.
- `RB4` *(hộp xác nhận "Hủy")*: xử lý trên giao diện trước khi gọi hàm.
- `RB5` và đầu ra *(câu 34–36)*: lưu đơn vị với Tên đã bỏ khoảng trắng, trạng thái luôn `"active"` (ghi đè mọi giá trị `status` gửi lên), giữ `isLeaf` của `X8` (`34`); ghi 1 dòng lịch sử `CREATE` (`35`); trả về bản ghi và thông báo "Thêm mới đơn vị thành công" (`36`).
- `RB6` mô tả máy chủ hiện tại **chỉ** kiểm tra đơn vị cha và mã trùng; mã đầy đủ ở trên gộp cả các kiểm tra mà đặc tả giao cho biểu mẫu (`X1-N3`, `X2–X7`) vào một hàm, theo đúng thứ tự `RB1 → RB3`, để toàn bộ ràng buộc của đặc tả được kiểm thử ở mức mã.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

Hàm gồm 36 câu lệnh, gộp khối tuần tự `34..36` cùng 15 điểm quyết định (`2, 4, 6, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 32`) ứng với 30 nhánh Đúng/Sai; 15 lệnh `throw` và 1 lệnh `return` đều nối về đỉnh `end`. Ở đồ thị này mỗi điều kiện `&&` (câu `23, 25, 27, 29`) là một điểm quyết định.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: không có đơn vị cha"| n3[3]
    n2 -->|"S: có đơn vị cha"| n4{4}
    n4 -->|"Đ: giải thể / sáp nhập"| n5[5]
    n4 -->|"S: đang hoạt động"| n6{6}
    n6 -->|"Đ: đơn vị nút"| n7[7]
    n6 -->|"S: không phải nút"| n8[8]
    n8 --> n9{9}
    n9 -->|"Đ: tên trống"| n10[10]
    n9 -->|"S: có tên"| n11{11}
    n11 -->|"Đ: ký tự đặc biệt"| n12[12]
    n11 -->|"S: ký tự hợp lệ"| n13{13}
    n13 -->|"Đ: > 255 ký tự"| n14[14]
    n13 -->|"S: <= 255 ký tự"| n15{15}
    n15 -->|"Đ: mã trống"| n16[16]
    n15 -->|"S: có mã"| n17{17}
    n17 -->|"Đ: mã sai ký tự"| n18[18]
    n17 -->|"S: mã đúng ký tự"| n19{19}
    n19 -->|"Đ: > 50 ký tự"| n20[20]
    n19 -->|"S: <= 50 ký tự"| n21{21}
    n21 -->|"Đ: loại không hợp lệ"| n22[22]
    n21 -->|"S: đã chọn loại"| n23{23}
    n23 -->|"Đ: ngày không hợp lệ"| n24[24]
    n23 -->|"S: trống / hợp lệ"| n25{25}
    n25 -->|"Đ: sau hôm nay"| n26[26]
    n25 -->|"S: trống / <= hôm nay"| n27{27}
    n27 -->|"Đ: email sai"| n28[28]
    n27 -->|"S: trống / đúng"| n29{29}
    n29 -->|"Đ: SĐT có ký tự khác số"| n30[30]
    n29 -->|"S: trống / chỉ chữ số"| n31[31]
    n31 --> n32{32}
    n32 -->|"Đ: mã đã tồn tại"| n33[33]
    n32 -->|"S: mã mới"| n3436["34..36"]
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n10 --> E
    n12 --> E
    n14 --> E
    n16 --> E
    n18 --> E
    n20 --> E
    n22 --> E
    n24 --> E
    n26 --> E
    n28 --> E
    n30 --> E
    n33 --> E
    n3436 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 15 lệnh `throw` (`3, 5, 7, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 33`) và lệnh `return` (`36`) nằm trên 16 nhánh thoát khác nhau, nên cần 16 đường đi riêng (`Tc1 … Tc16`) để thực thi hết 36 câu lệnh. `Tc1` là đường thành công; mỗi `Tck` (k = 2…16) đi như `Tc1` tới điểm quyết định thứ k − 1 rồi rẽ nhánh Đúng vào lệnh `throw` của điểm đó. Đầu vào lấy `D` và chỉ thay một giá trị làm điều kiện ở điểm đó Đúng (riêng `Tc5` thay hai giá trị để thấy `RB2` chỉ báo trường sai đầu tiên).

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 27 → 29 → 31 → 32 → 34..36 → end | `D`, thay `unitName` = `"  Q  "`, `unitCode` = `"TT-DAO-TAO-QUOC-TE-HN-008"` | `{ unit, message: "Thêm mới đơn vị thành công" }`; lưu `unitName = "Q"`, `status = "active"`, thuộc `u-tlu`; ghi lịch sử `CREATE` | Đúng như mong đợi |
| Tc2 | start → 1 → 2 → 3 → end | `D`, thay `parentId` = `"u-khong-ton-tai"` | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi |
| Tc3 | start → 1 → 2 → 4 → 5 → end | `D`, thay `parentId` = `u-tth` (Trung tâm Tin học, `dissolved`) | Lỗi "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập." | Đúng như mong đợi |
| Tc4 | start → 1 → 2 → 4 → 6 → 7 → end | `D`, thay `parentId` = `u-ptn-pm` (Phòng thí nghiệm Phần mềm, `isLeaf = true`) | Lỗi "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." | Đúng như mong đợi |
| Tc5 | start → 1 → 2 → 4 → 6 → 8 → 9 → 10 → end | `D`, thay `unitName` = `""`, `unitCode` = `"kt 01"` | Lỗi "Tên đơn vị không được để trống" (không báo lỗi Mã) | Đúng như mong đợi |
| Tc6 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → end | `D`, thay `unitName` = `"Khoa Kinh tế @HN"` | Lỗi "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng" | Đúng như mong đợi |
| Tc7 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 14 → end | `D`, thay `unitName` = `B×256` | Lỗi "Tên đơn vị không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc8 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 16 → end | `D`, thay `unitCode` = `""` | Lỗi "Mã đơn vị không được để trống" | Đúng như mong đợi |
| Tc9 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 18 → end | `D`, thay `unitCode` = `"kt 01"` | Lỗi "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -" | Đúng như mong đợi |
| Tc10 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 20 → end | `D`, thay `unitCode` = `M×51` | Lỗi "Mã đơn vị không được vượt quá 50 ký tự" | Đúng như mong đợi |
| Tc11 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 22 → end | `D`, thay `unitType` = `""` | Lỗi "Vui lòng chọn loại đơn vị" | Đúng như mong đợi |
| Tc12 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 24 → end | `D`, thay `foundedOn` = `"31/02/2020"` | Lỗi "Ngày thành lập không hợp lệ" | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26 → end | `D`, thay `foundedOn` = `"26/10/2026"` (hôm nay `25/10/2026`) | Lỗi "Ngày thành lập không được sau ngày hiện tại" | Đúng như mong đợi |
| Tc14 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 27 → 28 → end | `D`, thay `email` = `"luat.tlu.edu.vn"` | Lỗi "Email không hợp lệ" | Đúng như mong đợi |
| Tc15 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 27 → 29 → 30 → end | `D`, thay `phone` = `"0243-852202"` | Lỗi "Số điện thoại chỉ được nhập số" | Đúng như mong đợi |
| Tc16 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 27 → 29 → 31 → 32 → 33 → end | `D`, thay `unitCode` = `"CNTT"` (mã của Khoa CNTT) | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Đúng như mong đợi |

*Kết luận C1:* bộ 16 ca **{Tc1 … Tc16}** phủ 36/36 câu lệnh, đạt **C1 = 100%**.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* mỗi điểm quyết định trong 15 điểm đều rẽ ra một lệnh `throw` ở nhánh Đúng và chỉ đi tiếp ở nhánh Sai. `Tc1` đi nhánh Sai của cả 15 điểm; `Tc2 … Tc16` lần lượt đi nhánh Đúng của từng điểm. Do đó 16 đường đi ở C1 đã đi qua đủ 30 nhánh.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!parent` | Tc2 | Tc1, Tc3..Tc16 |
| 4 | `parent.status !== "active"` | Tc3 | Tc1, Tc4..Tc16 |
| 6 | `parent.isLeaf` | Tc4 | Tc1, Tc5..Tc16 |
| 9 | `!name` | Tc5 | Tc1, Tc6..Tc16 |
| 11 | `!isValidUnitName(name)` | Tc6 | Tc1, Tc7..Tc16 |
| 13 | `name.length > 255` | Tc7 | Tc1, Tc8..Tc16 |
| 15 | `!data.unitCode` | Tc8 | Tc1, Tc9..Tc16 |
| 17 | `!isValidUnitCode(data.unitCode)` | Tc9 | Tc1, Tc10..Tc16 |
| 19 | `data.unitCode.length > 50` | Tc10 | Tc1, Tc11..Tc16 |
| 21 | `!isValidUnitType(data.unitType)` | Tc11 | Tc1, Tc12..Tc16 |
| 23 | `data.foundedOn && !isValidDate(data.foundedOn)` | Tc12 | Tc1, Tc13..Tc16 |
| 25 | `data.foundedOn && toIsoDate(data.foundedOn) > db.today()` | Tc13 | Tc1, Tc14..Tc16 |
| 27 | `data.email && !isValidEmail(data.email)` | Tc14 | Tc1, Tc15, Tc16 |
| 29 | `data.phone && !isDigitsOnly(data.phone)` | Tc15 | Tc1, Tc16 |
| 32 | `existing` | Tc16 | Tc1 |

*Bảng ca kiểm thử C2 (tách riêng cho độ đo phủ nhánh):*

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 27 → 29 → 31 → 32 → 34..36 → end | `D`, thay `unitName` = `"  Q  "`, `unitCode` = `"TT-DAO-TAO-QUOC-TE-HN-008"` | `{ unit, message: "Thêm mới đơn vị thành công" }`; lưu `unitName = "Q"`, `status = "active"`; ghi lịch sử `CREATE` | Đúng như mong đợi |
| Tc2 | start → 1 → 2 → 3 → end | `D`, thay `parentId` = `"u-khong-ton-tai"` | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi |
| Tc3 | start → 1 → 2 → 4 → 5 → end | `D`, thay `parentId` = `u-tth` (`dissolved`) | Lỗi "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập." | Đúng như mong đợi |
| Tc4 | start → 1 → 2 → 4 → 6 → 7 → end | `D`, thay `parentId` = `u-ptn-pm` (`isLeaf = true`) | Lỗi "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." | Đúng như mong đợi |
| Tc5 | start → 1 → 2 → 4 → 6 → 8 → 9 → 10 → end | `D`, thay `unitName` = `""`, `unitCode` = `"kt 01"` | Lỗi "Tên đơn vị không được để trống" | Đúng như mong đợi |
| Tc6 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → end | `D`, thay `unitName` = `"Khoa Kinh tế @HN"` | Lỗi "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng" | Đúng như mong đợi |
| Tc7 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 14 → end | `D`, thay `unitName` = `B×256` | Lỗi "Tên đơn vị không được vượt quá 255 ký tự" | Đúng như mong đợi |
| Tc8 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 16 → end | `D`, thay `unitCode` = `""` | Lỗi "Mã đơn vị không được để trống" | Đúng như mong đợi |
| Tc9 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 18 → end | `D`, thay `unitCode` = `"kt 01"` | Lỗi "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -" | Đúng như mong đợi |
| Tc10 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 20 → end | `D`, thay `unitCode` = `M×51` | Lỗi "Mã đơn vị không được vượt quá 50 ký tự" | Đúng như mong đợi |
| Tc11 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 22 → end | `D`, thay `unitType` = `""` | Lỗi "Vui lòng chọn loại đơn vị" | Đúng như mong đợi |
| Tc12 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 24 → end | `D`, thay `foundedOn` = `"31/02/2020"` | Lỗi "Ngày thành lập không hợp lệ" | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26 → end | `D`, thay `foundedOn` = `"26/10/2026"` | Lỗi "Ngày thành lập không được sau ngày hiện tại" | Đúng như mong đợi |
| Tc14 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 27 → 28 → end | `D`, thay `email` = `"luat.tlu.edu.vn"` | Lỗi "Email không hợp lệ" | Đúng như mong đợi |
| Tc15 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 27 → 29 → 30 → end | `D`, thay `phone` = `"0243-852202"` | Lỗi "Số điện thoại chỉ được nhập số" | Đúng như mong đợi |
| Tc16 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 27 → 29 → 31 → 32 → 33 → end | `D`, thay `unitCode` = `"CNTT"` | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Đúng như mong đợi |

*Kết luận C2:* bộ 16 ca **{Tc1 … Tc16}** phủ 30/30 nhánh, đạt **C2 = 100%**.

*Độ phức tạp V(G) và đường cơ sở* (tính trên đồ thị mục b, đếm cả đỉnh `start`, `end`): N = 36 đỉnh (`start`, 33 đỉnh `1 … 33`, `"34..36"`, `end`); E = 50 cạnh (`start→1`, `1→2`, `8→9`, `31→32`; 30 cạnh ra của 15 điểm quyết định; 15 cạnh `throw → end`; cạnh `"34..36" → end`) → **V(G) = 50 − 36 + 2 = 16**; kiểm tra lại: 15 điểm quyết định + 1 = 16. Mười sáu đường cơ sở, mỗi đường sau có ít nhất một cạnh mới, trùng 16 ca của C2:

| Đường cơ sở | Cách có được | Cạnh mới | Ca |
|---|---|---|---|
| B1 | Đường cơ sở ban đầu (thành công, mọi điểm quyết định đi nhánh Sai) | – | Tc1 |
| B2 | Lật điểm 2 của B1 | 2→3, 3→end | Tc2 |
| B3 | Lật điểm 4 của B1 | 4→5, 5→end | Tc3 |
| B4 | Lật điểm 6 của B1 | 6→7, 7→end | Tc4 |
| B5 | Lật điểm 9 của B1 | 9→10, 10→end | Tc5 |
| B6 | Lật điểm 11 của B1 | 11→12, 12→end | Tc6 |
| B7 | Lật điểm 13 của B1 | 13→14, 14→end | Tc7 |
| B8 | Lật điểm 15 của B1 | 15→16, 16→end | Tc8 |
| B9 | Lật điểm 17 của B1 | 17→18, 18→end | Tc9 |
| B10 | Lật điểm 19 của B1 | 19→20, 20→end | Tc10 |
| B11 | Lật điểm 21 của B1 | 21→22, 22→end | Tc11 |
| B12 | Lật điểm 23 của B1 | 23→24, 24→end | Tc12 |
| B13 | Lật điểm 25 của B1 | 25→26, 26→end | Tc13 |
| B14 | Lật điểm 27 của B1 | 27→28, 28→end | Tc14 |
| B15 | Lật điểm 29 của B1 | 29→30, 30→end | Tc15 |
| B16 | Lật điểm 32 của B1 | 32→33, 33→end | Tc16 |

Đường đi cụ thể của từng `Bk` chính là cột *Đường đi* của `Tck` trong bảng trên.

**e) Độ đo C3 – bao phủ điều kiện con**

*Đồ thị dòng điều khiển ứng với C3:* bốn điều kiện phức hợp được tách theo đánh giá tắt của `&&`: câu 23 → **23a** `data.foundedOn`, **23b** `!isValidDate(data.foundedOn)`; câu 25 → **25a** `data.foundedOn`, **25b** `toIsoDate(data.foundedOn) > db.today()`; câu 27 → **27a** `data.email`, **27b** `!isValidEmail(data.email)`; câu 29 → **29a** `data.phone`, **29b** `!isDigitsOnly(data.phone)`. Điều kiện con "a" Sai thì bỏ qua "b" và sang câu kế tiếp. Toàn hàm có **19 điều kiện con** (11 điểm quyết định đơn + 4 × 2), tương ứng 38 giá trị Đ/S cần phủ.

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
    n6 -->|S| n8[8]
    n8 --> n9{9}
    n9 -->|Đ| n10[10]
    n9 -->|S| n11{11}
    n11 -->|Đ| n12[12]
    n11 -->|S| n13{13}
    n13 -->|Đ| n14[14]
    n13 -->|S| n15{15}
    n15 -->|Đ| n16[16]
    n15 -->|S| n17{17}
    n17 -->|Đ| n18[18]
    n17 -->|S| n19{19}
    n19 -->|Đ| n20[20]
    n19 -->|S| n21{21}
    n21 -->|Đ| n22[22]
    n21 -->|S| n23a{"23a: data.foundedOn"}
    n23a -->|Đ| n23b{"23b: !isValidDate"}
    n23a -->|S| n25a{"25a: data.foundedOn"}
    n23b -->|Đ| n24[24]
    n23b -->|S| n25a
    n25a -->|Đ| n25b{"25b: > today"}
    n25a -->|S| n27a{"27a: data.email"}
    n25b -->|Đ| n26[26]
    n25b -->|S| n27a
    n27a -->|Đ| n27b{"27b: !isValidEmail"}
    n27a -->|S| n29a{"29a: data.phone"}
    n27b -->|Đ| n28[28]
    n27b -->|S| n29a
    n29a -->|Đ| n29b{"29b: !isDigitsOnly"}
    n29a -->|S| n31[31]
    n29b -->|Đ| n30[30]
    n29b -->|S| n31
    n31 --> n32{32}
    n32 -->|Đ| n33[33]
    n32 -->|S| n3436["34..36"]
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n10 --> E
    n12 --> E
    n14 --> E
    n16 --> E
    n18 --> E
    n20 --> E
    n22 --> E
    n24 --> E
    n26 --> E
    n28 --> E
    n30 --> E
    n33 --> E
    n3436 --> E
```

*Cách sinh ca kiểm thử:* ở bộ `Tc1 … Tc16`, mọi ca tới được câu 23 đều có đủ Ngày thành lập, Email, SĐT (dữ liệu `D`), nên các điều kiện con 23a, 25a, 27a, 29a chưa bao giờ Sai. Bổ sung **Tc17**: chỉ nhập các trường bắt buộc (Ngày thành lập, Email, SĐT để trống) – lấy dữ liệu của TC_UC1.8_28. Tc17 đi cùng đường với Tc1 trên đồ thị mục b nên không làm thay đổi C1, C2, nhưng cho 23a, 25a, 27a, 29a nhận giá trị Sai.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2 | `!parent` | Tc2 | Tc1, Tc3..Tc17 |
| 4 | `parent.status !== "active"` | Tc3 | Tc1, Tc4..Tc17 |
| 6 | `parent.isLeaf` | Tc4 | Tc1, Tc5..Tc17 |
| 9 | `!name` | Tc5 | Tc1, Tc6..Tc17 |
| 11 | `!isValidUnitName(name)` | Tc6 | Tc1, Tc7..Tc17 |
| 13 | `name.length > 255` | Tc7 | Tc1, Tc8..Tc17 |
| 15 | `!data.unitCode` | Tc8 | Tc1, Tc9..Tc17 |
| 17 | `!isValidUnitCode(data.unitCode)` | Tc9 | Tc1, Tc10..Tc17 |
| 19 | `data.unitCode.length > 50` | Tc10 | Tc1, Tc11..Tc17 |
| 21 | `!isValidUnitType(data.unitType)` | Tc11 | Tc1, Tc12..Tc17 |
| 23a | `data.foundedOn` | Tc1, Tc12..Tc16 | Tc17 |
| 23b | `!isValidDate(data.foundedOn)` | Tc12 | Tc1, Tc13..Tc16 |
| 25a | `data.foundedOn` | Tc1, Tc13..Tc16 | Tc17 |
| 25b | `toIsoDate(data.foundedOn) > db.today()` | Tc13 | Tc1, Tc14..Tc16 |
| 27a | `data.email` | Tc1, Tc14..Tc16 | Tc17 |
| 27b | `!isValidEmail(data.email)` | Tc14 | Tc1, Tc15, Tc16 |
| 29a | `data.phone` | Tc1, Tc15, Tc16 | Tc17 |
| 29b | `!isDigitsOnly(data.phone)` | Tc15 | Tc1, Tc16 |
| 32 | `existing` | Tc16 | Tc1, Tc17 |

*Bảng ca kiểm thử C3:* các ca `Tc2 … Tc11` dừng trước câu 23 nên giữ nguyên đường đi như mục d; dưới đây là các ca đi qua điều kiện con đã tách.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23a → 23b → 25a → 25b → 27a → 27b → 29a → 29b → 31 → 32 → 34..36 → end | `D`, thay `unitName` = `"  Q  "`, `unitCode` = `"TT-DAO-TAO-QUOC-TE-HN-008"` | `{ unit, message: "Thêm mới đơn vị thành công" }`; lưu `unitName = "Q"` | Đúng như mong đợi |
| Tc12 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23a → 23b → 24 → end | `D`, thay `foundedOn` = `"31/02/2020"` | Lỗi "Ngày thành lập không hợp lệ" | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23a → 23b → 25a → 25b → 26 → end | `D`, thay `foundedOn` = `"26/10/2026"` | Lỗi "Ngày thành lập không được sau ngày hiện tại" | Đúng như mong đợi |
| Tc14 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23a → 23b → 25a → 25b → 27a → 27b → 28 → end | `D`, thay `email` = `"luat.tlu.edu.vn"` | Lỗi "Email không hợp lệ" | Đúng như mong đợi |
| Tc15 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23a → 23b → 25a → 25b → 27a → 27b → 29a → 29b → 30 → end | `D`, thay `phone` = `"0243-852202"` | Lỗi "Số điện thoại chỉ được nhập số" | Đúng như mong đợi |
| Tc16 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23a → 23b → 25a → 25b → 27a → 27b → 29a → 29b → 31 → 32 → 33 → end | `D`, thay `unitCode` = `"CNTT"` | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Đúng như mong đợi |
| Tc17 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23a → 25a → 27a → 29a → 31 → 32 → 34..36 → end | `parentId` = `u-cntt` (Khoa CNTT), `unitName` = `"Phòng thí nghiệm Mạng"`, `unitCode` = `"PTN-MANG"`, `unitType` = `"Phòng thí nghiệm"`, `foundedOn` = `email` = `phone` = `""`, `isLeaf` = `true` | `{ unit, message: "Thêm mới đơn vị thành công" }`; đơn vị lưu dưới `u-cntt`, `isLeaf = true`, `status = "active"`; ghi lịch sử `CREATE` | Đúng như mong đợi |

*Kết luận C3:* bộ 17 ca **{Tc1 … Tc17}** phủ 38/38 giá trị điều kiện con, đạt **C3 = 100%**.

Hàm không có vòng lặp nên không áp dụng kiểm thử vòng lặp.

**f) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* tách từng câu lệnh thành 1 đỉnh (không gộp như CFG) và thêm đỉnh `1` làm `def` của tham số `data`, nên đỉnh `2 … 37` tương ứng với câu `1 … 36` ở mục a. Các đỉnh `if` là đỉnh `Null` (`def = {}`, `c-use = {}`), biến trong điều kiện đặt ở `p-use` của hai cạnh ra; điều kiện `&&` giữ nguyên là một đỉnh (cả hai điều kiện con chỉ dùng `data`). Đỉnh kết thúc là 4, 6, 8, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31, 34 (`throw`) và 37 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `data` – def tham số |
| 2 | `const parent = await db.findUnit(data.parentId)` (câu 1) |
| 3 | `if (!parent)` (câu 2) |
| 4 | `throw new Error("Đơn vị cha không tồn tại hoặc đã ngừng hoạt động")` (câu 3) |
| 5 | `if (parent.status !== "active")` (câu 4) |
| 6 | `throw new Error("Không thể tạo đơn vị trực thuộc …")` (câu 5) |
| 7 | `if (parent.isLeaf)` (câu 6) |
| 8 | `throw new Error("Đơn vị này đã được đánh dấu là đơn vị nút …")` (câu 7) |
| 9 | `const name = data.unitName.trim()` (câu 8) |
| 10 | `if (!name)` (câu 9) |
| 11 | `throw new Error("Tên đơn vị không được để trống")` (câu 10) |
| 12 | `if (!isValidUnitName(name))` (câu 11) |
| 13 | `throw new Error("Tên đơn vị chỉ được chứa …")` (câu 12) |
| 14 | `if (name.length > 255)` (câu 13) |
| 15 | `throw new Error("Tên đơn vị không được vượt quá 255 ký tự")` (câu 14) |
| 16 | `if (!data.unitCode)` (câu 15) |
| 17 | `throw new Error("Mã đơn vị không được để trống")` (câu 16) |
| 18 | `if (!isValidUnitCode(data.unitCode))` (câu 17) |
| 19 | `throw new Error("Mã đơn vị chỉ gồm …")` (câu 18) |
| 20 | `if (data.unitCode.length > 50)` (câu 19) |
| 21 | `throw new Error("Mã đơn vị không được vượt quá 50 ký tự")` (câu 20) |
| 22 | `if (!isValidUnitType(data.unitType))` (câu 21) |
| 23 | `throw new Error("Vui lòng chọn loại đơn vị")` (câu 22) |
| 24 | `if (data.foundedOn && !isValidDate(data.foundedOn))` (câu 23) |
| 25 | `throw new Error("Ngày thành lập không hợp lệ")` (câu 24) |
| 26 | `if (data.foundedOn && toIsoDate(data.foundedOn) > db.today())` (câu 25) |
| 27 | `throw new Error("Ngày thành lập không được sau ngày hiện tại")` (câu 26) |
| 28 | `if (data.email && !isValidEmail(data.email))` (câu 27) |
| 29 | `throw new Error("Email không hợp lệ")` (câu 28) |
| 30 | `if (data.phone && !isDigitsOnly(data.phone))` (câu 29) |
| 31 | `throw new Error("Số điện thoại chỉ được nhập số")` (câu 30) |
| 32 | `const existing = await db.findUnitByCode(data.unitCode)` (câu 31) |
| 33 | `if (existing)` (câu 32) |
| 34 | `throw new Error("Mã đơn vị đã tồn tại …")` (câu 33) |
| 35 | `const unit = await db.insertUnit({ ...data, unitName: name, status: "active" })` (câu 34) |
| 36 | `await db.insertHistory(unit.id, "CREATE")` (câu 35) |
| 37 | `return { unit, message: "Thêm mới đơn vị thành công" }` (câu 36) |

```mermaid
flowchart TD
    n1["1: data"] --> n2["2: parent = findUnit(data.parentId)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!parent"| n4(["4: throw"])
    n3 -->|"parent"| n5{"5: Null"}
    n5 -->|"status ≠ active"| n6(["6: throw"])
    n5 -->|"status = active"| n7{"7: Null"}
    n7 -->|"parent.isLeaf"| n8(["8: throw"])
    n7 -->|"!parent.isLeaf"| n9["9: name = data.unitName.trim()"]
    n9 --> n10{"10: Null"}
    n10 -->|"!name"| n11(["11: throw"])
    n10 -->|"name"| n12{"12: Null"}
    n12 -->|"!isValidUnitName(name)"| n13(["13: throw"])
    n12 -->|"isValidUnitName(name)"| n14{"14: Null"}
    n14 -->|"name.length > 255"| n15(["15: throw"])
    n14 -->|"name.length <= 255"| n16{"16: Null"}
    n16 -->|"!data.unitCode"| n17(["17: throw"])
    n16 -->|"data.unitCode"| n18{"18: Null"}
    n18 -->|"!isValidUnitCode"| n19(["19: throw"])
    n18 -->|"isValidUnitCode"| n20{"20: Null"}
    n20 -->|"unitCode.length > 50"| n21(["21: throw"])
    n20 -->|"unitCode.length <= 50"| n22{"22: Null"}
    n22 -->|"!isValidUnitType"| n23(["23: throw"])
    n22 -->|"isValidUnitType"| n24{"24: Null"}
    n24 -->|"foundedOn && !isValidDate"| n25(["25: throw"])
    n24 -->|"~(foundedOn && !isValidDate)"| n26{"26: Null"}
    n26 -->|"foundedOn && > today"| n27(["27: throw"])
    n26 -->|"~(foundedOn && > today)"| n28{"28: Null"}
    n28 -->|"email && !isValidEmail"| n29(["29: throw"])
    n28 -->|"~(email && !isValidEmail)"| n30{"30: Null"}
    n30 -->|"phone && !isDigitsOnly"| n31(["31: throw"])
    n30 -->|"~(phone && !isDigitsOnly)"| n32["32: existing = findUnitByCode(data.unitCode)"]
    n32 --> n33{"33: Null"}
    n33 -->|"existing"| n34(["34: throw"])
    n33 -->|"!existing"| n35["35: unit = insertUnit({...data, unitName: name, status})"]
    n35 --> n36["36: insertHistory(unit.id, 'CREATE')"]
    n36 --> n37(["37: return { unit, message }"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {data} | {} |
| 2 | {parent} | {data} |
| 3..8, 10..31, 33, 34 | {} | {} |
| 9 | {name} | {data} |
| 32 | {existing} | {data} |
| 35 | {unit} | {data, name} |
| 36 | {} | {unit} |
| 37 | {} | {unit} |

*Bảng 2 – điều kiện và p-use của các cạnh:*

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (1, 2), (2, 3), (9, 10), (32, 33), (35, 36), (36, 37) | `True` | {} |
| (3, 4) / (3, 5) | `!parent` / `~(!parent)` | {parent} |
| (5, 6) / (5, 7) | `parent.status !== "active"` / `~(parent.status !== "active")` | {parent} |
| (7, 8) / (7, 9) | `parent.isLeaf` / `~parent.isLeaf` | {parent} |
| (10, 11) / (10, 12) | `!name` / `~(!name)` | {name} |
| (12, 13) / (12, 14) | `!isValidUnitName(name)` / `~(!isValidUnitName(name))` | {name} |
| (14, 15) / (14, 16) | `name.length > 255` / `~(name.length > 255)` | {name} |
| (16, 17) / (16, 18) | `!data.unitCode` / `~(!data.unitCode)` | {data} |
| (18, 19) / (18, 20) | `!isValidUnitCode(data.unitCode)` / `~(!isValidUnitCode(data.unitCode))` | {data} |
| (20, 21) / (20, 22) | `data.unitCode.length > 50` / `~(data.unitCode.length > 50)` | {data} |
| (22, 23) / (22, 24) | `!isValidUnitType(data.unitType)` / `~(!isValidUnitType(data.unitType))` | {data} |
| (24, 25) / (24, 26) | `data.foundedOn && !isValidDate(data.foundedOn)` / `~(…)` | {data} |
| (26, 27) / (26, 28) | `data.foundedOn && toIsoDate(data.foundedOn) > db.today()` / `~(…)` | {data} |
| (28, 29) / (28, 30) | `data.email && !isValidEmail(data.email)` / `~(…)` | {data} |
| (30, 31) / (30, 32) | `data.phone && !isDigitsOnly(data.phone)` / `~(…)` | {data} |
| (33, 34) / (33, 35) | `existing` / `~existing` | {existing} |

*Các biến:* hàm có **5 biến** – `data` (1), `parent` (2), `name` (9), `existing` (32), `unit` (35).

*Các cặp def – use và du-path theo từng biến:*

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | data | 1 | c-use đỉnh 2 | 1-2 |
| 2 | data | 1 | c-use đỉnh 9 | 1-2-3-5-7-9 |
| 3 | data | 1 | p-use (16,17) / (16,18) | 1-2-3-5-7-9-10-12-14-16-17 / 1-2-3-5-7-9-10-12-14-16-18 |
| 4 | data | 1 | p-use (18,19) / (18,20) | 1-2-3-5-7-9-10-12-14-16-18-19 / 1-2-3-5-7-9-10-12-14-16-18-20 |
| 5 | data | 1 | p-use (20,21) / (20,22) | 1-2-3-5-7-9-10-12-14-16-18-20-21 / 1-2-3-5-7-9-10-12-14-16-18-20-22 |
| 6 | data | 1 | p-use (22,23) / (22,24) | 1-2-3-5-7-9-10-12-14-16-18-20-22-23 / 1-2-3-5-7-9-10-12-14-16-18-20-22-24 |
| 7 | data | 1 | p-use (24,25) / (24,26) | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-25 / 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26 |
| 8 | data | 1 | p-use (26,27) / (26,28) | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27 / 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-28 |
| 9 | data | 1 | p-use (28,29) / (28,30) | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-28-29 / 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-28-30 |
| 10 | data | 1 | p-use (30,31) / (30,32) | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-28-30-31 / 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-28-30-32 |
| 11 | data | 1 | c-use đỉnh 32 | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-28-30-32 |
| 12 | data | 1 | c-use đỉnh 35 | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-28-30-32-33-35 |
| 13 | parent | 2 | p-use (3,4) / (3,5) | 2-3-4 / 2-3-5 |
| 14 | parent | 2 | p-use (5,6) / (5,7) | 2-3-5-6 / 2-3-5-7 |
| 15 | parent | 2 | p-use (7,8) / (7,9) | 2-3-5-7-8 / 2-3-5-7-9 |
| 16 | name | 9 | p-use (10,11) / (10,12) | 9-10-11 / 9-10-12 |
| 17 | name | 9 | p-use (12,13) / (12,14) | 9-10-12-13 / 9-10-12-14 |
| 18 | name | 9 | p-use (14,15) / (14,16) | 9-10-12-14-15 / 9-10-12-14-16 |
| 19 | name | 9 | c-use đỉnh 35 | 9-10-12-14-16-18-20-22-24-26-28-30-32-33-35 |
| 20 | existing | 32 | p-use (33,34) / (33,35) | 32-33-34 / 32-33-35 |
| 21 | unit | 35 | c-use đỉnh 36 | 35-36 |
| 22 | unit | 35 | c-use đỉnh 37 | 35-36-37 |

Không biến nào bị gán lại sau lần gán đầu nên mọi đường đều def-clear; không có bất thường dòng dữ liệu (biến nào cũng được gán trước khi dùng và được dùng sau khi gán). Mỗi điểm quyết định chỉ rẽ ra một lệnh `throw`, nên giữa def và use của mọi cặp chỉ có một đường đơn duy nhất (mỗi cặp có đúng 1 du-path ứng với mỗi cạnh p-use); hàm không có vòng lặp nên mọi đường từ đỉnh 1 tới đỉnh kết thúc đều khả thi.

*Complete-path* (từ đỉnh 1 tới đỉnh kết thúc):
- **P1** = 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-28-30-32-33-35-36-37 (tạo đơn vị thành công)
- **P2** = 1-2-3-4 (đơn vị cha không tồn tại)
- **P3** = 1-2-3-5-6 (đơn vị cha giải thể / sáp nhập)
- **P4** = 1-2-3-5-7-8 (đơn vị cha là đơn vị nút)
- **P5** = 1-2-3-5-7-9-10-11 (Tên trống)
- **P6** = 1-2-3-5-7-9-10-12-13 (Tên có ký tự đặc biệt)
- **P7** = 1-2-3-5-7-9-10-12-14-15 (Tên > 255 ký tự)
- **P8** = 1-2-3-5-7-9-10-12-14-16-17 (Mã trống)
- **P9** = 1-2-3-5-7-9-10-12-14-16-18-19 (Mã sai loại ký tự)
- **P10** = 1-2-3-5-7-9-10-12-14-16-18-20-21 (Mã > 50 ký tự)
- **P11** = 1-2-3-5-7-9-10-12-14-16-18-20-22-23 (chưa chọn loại)
- **P12** = 1-2-3-5-7-9-10-12-14-16-18-20-22-24-25 (Ngày thành lập không hợp lệ)
- **P13** = 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27 (Ngày thành lập sau hôm nay)
- **P14** = 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-28-29 (Email không hợp lệ)
- **P15** = 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-28-30-31 (SĐT có ký tự khác số)
- **P16** = 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-28-30-32-33-34 (Mã đã tồn tại)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `data` | {P1}: `P1` đi qua đường `1-2` (def tại 1 tới c-use đầu tiên tại đỉnh 2). | {P1}: `P1` đi thẳng tới cuối hàm nên phủ đủ 4 `c-use` tại 2, 9, 32, 35. | {P1, P8, P9, P10, P11, P12, P13, P14, P15}: `P8 … P15` lần lượt phủ cạnh Đúng `(16,17), (18,19), (20,21), (22,23), (24,25), (26,27), (28,29), (30,31)`; `P1` phủ cả 8 cạnh Sai. | {P1, P8 … P15}: mỗi cặp `def–use` của `data` chỉ có 1 `du-path` duy nhất, nên tập All-p-uses (cùng `P1` cho các c-use) đã phủ đủ 20 du-path. |
| `parent` | {P1}: `P1` đi qua `2-3-5-7-9`. | không áp dụng – `parent` chỉ dùng trong điều kiện (không có `c-use`). | {P1, P2, P3, P4}: `P2` phủ `(3,4)`, `P3` phủ `(5,6)`, `P4` phủ `(7,8)`; `P1` phủ `(3,5)`, `(5,7)`, `(7,9)`. | {P1, P2, P3, P4}: có đúng 6 du-path đơn, mỗi đường nằm trọn trên một trong 4 đường. |
| `name` | {P1}: `P1` đi qua `9-10-12-14-16`. | {P1}: `P1` tới đỉnh `c-use` duy nhất là 35. | {P1, P5, P6, P7}: `P5` phủ `(10,11)`, `P6` phủ `(12,13)`, `P7` phủ `(14,15)`; `P1` phủ `(10,12)`, `(12,14)`, `(14,16)`. | {P1, P5, P6, P7}: 7 du-path của `name` (6 tới p-use, 1 tới c-use 35) đều nằm trên 4 đường này. |
| `existing` | {P1}: `P1` đi qua `32-33-35`. | không áp dụng – chỉ kiểm tra ở `if` (không có `c-use`). | {P1, P16}: `P1` phủ `(33,35)` (`~existing`), `P16` phủ `(33,34)` (`existing`). | {P1, P16}: có đúng 2 du-path đơn `32-33-34` và `32-33-35`. |
| `unit` | {P1}: `P1` đi qua `35-36`. | {P1}: `P1` đi qua cả 2 đỉnh `c-use` 36 và 37. | không áp dụng – `unit` không xuất hiện trong điều kiện rẽ nhánh. | {P1}: 2 du-path `35-36` và `35-36-37` đều nằm trên `P1`. |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:* lấy hội điều kiện các cạnh dọc theo từng đường `P1 … P16`, rút gọn sang dạng khẳng định (`~(a && !b)` ≡ `!a || b`) rồi đối chiếu dữ liệu mẫu để chọn nghiệm. Ký hiệu `Q` = `parent && parent.status === "active" && !parent.isLeaf && name && isValidUnitName(name) && name.length <= 255` (đơn vị cha và Tên hợp lệ), `R` = `Q && data.unitCode && isValidUnitCode(data.unitCode) && data.unitCode.length <= 50 && isValidUnitType(data.unitType)` (thêm Mã, Loại hợp lệ).

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `R && (!foundedOn \|\| isValidDate(foundedOn)) && (!foundedOn \|\| toIsoDate(foundedOn) <= today) && (!email \|\| isValidEmail(email)) && (!phone \|\| isDigitsOnly(phone)) && !existing` | `D`, `unitName` = `"  Q  "`, `unitCode` = `"TT-DAO-TAO-QUOC-TE-HN-008"` |
| P2 | `!parent` | `D`, `parentId` = `"u-khong-ton-tai"` |
| P3 | `parent && parent.status !== "active"` | `D`, `parentId` = `u-tth` |
| P4 | `parent && parent.status === "active" && parent.isLeaf` | `D`, `parentId` = `u-ptn-pm` |
| P5 | `parent && status === "active" && !isLeaf && !name` | `D`, `unitName` = `""`, `unitCode` = `"kt 01"` |
| P6 | `… && name && !isValidUnitName(name)` | `D`, `unitName` = `"Khoa Kinh tế @HN"` |
| P7 | `… && isValidUnitName(name) && name.length > 255` | `D`, `unitName` = `B×256` |
| P8 | `Q && !data.unitCode` | `D`, `unitCode` = `""` |
| P9 | `Q && data.unitCode && !isValidUnitCode(data.unitCode)` | `D`, `unitCode` = `"kt 01"` |
| P10 | `Q && data.unitCode && isValidUnitCode(data.unitCode) && data.unitCode.length > 50` | `D`, `unitCode` = `M×51` |
| P11 | `Q && … && data.unitCode.length <= 50 && !isValidUnitType(data.unitType)` | `D`, `unitType` = `""` |
| P12 | `R && foundedOn && !isValidDate(foundedOn)` | `D`, `foundedOn` = `"31/02/2020"` |
| P13 | `R && foundedOn && isValidDate(foundedOn) && toIsoDate(foundedOn) > today` | `D`, `foundedOn` = `"26/10/2026"` |
| P14 | `R && (ngày hợp lệ) && email && !isValidEmail(email)` | `D`, `email` = `"luat.tlu.edu.vn"` |
| P15 | `R && (ngày, email hợp lệ) && phone && !isDigitsOnly(phone)` | `D`, `phone` = `"0243-852202"` |
| P16 | `R && (ngày, email, SĐT hợp lệ) && existing` | `D`, `unitCode` = `"CNTT"` |

| Mã ca | Đường đi | Đầu vào chính | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
|---|---|---|---|---|---|
| DF1 | P1 | `D`, `unitName` = `"  Q  "`, `unitCode` = `"TT-DAO-TAO-QUOC-TE-HN-008"` | "Thêm mới đơn vị thành công"; lưu `unitName = "Q"` | Đúng như mong đợi | All-defs cả 5 biến; All-c-uses `data`, `name`, `unit`; p-use cạnh Sai của mọi điểm quyết định |
| DF2 | P2 | `parentId` = `"u-khong-ton-tai"` | Lỗi "Đơn vị cha không tồn tại hoặc đã ngừng hoạt động" | Đúng như mong đợi | p-use (3,4) của `parent` |
| DF3 | P3 | `parentId` = `u-tth` | Lỗi "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập." | Đúng như mong đợi | p-use (5,6) của `parent` |
| DF4 | P4 | `parentId` = `u-ptn-pm` | Lỗi "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." | Đúng như mong đợi | All-p-uses còn lại của `parent` (7,8) |
| DF5 | P5 | `unitName` = `""`, `unitCode` = `"kt 01"` | Lỗi "Tên đơn vị không được để trống" | Đúng như mong đợi | p-use (10,11) của `name` |
| DF6 | P6 | `unitName` = `"Khoa Kinh tế @HN"` | Lỗi "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng" | Đúng như mong đợi | p-use (12,13) của `name` |
| DF7 | P7 | `unitName` = `B×256` | Lỗi "Tên đơn vị không được vượt quá 255 ký tự" | Đúng như mong đợi | All-p-uses còn lại của `name` (14,15) |
| DF8 | P8 | `unitCode` = `""` | Lỗi "Mã đơn vị không được để trống" | Đúng như mong đợi | p-use (16,17) của `data` |
| DF9 | P9 | `unitCode` = `"kt 01"` | Lỗi "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -" | Đúng như mong đợi | p-use (18,19) của `data` |
| DF10 | P10 | `unitCode` = `M×51` | Lỗi "Mã đơn vị không được vượt quá 50 ký tự" | Đúng như mong đợi | p-use (20,21) của `data` |
| DF11 | P11 | `unitType` = `""` | Lỗi "Vui lòng chọn loại đơn vị" | Đúng như mong đợi | p-use (22,23) của `data` |
| DF12 | P12 | `foundedOn` = `"31/02/2020"` | Lỗi "Ngày thành lập không hợp lệ" | Đúng như mong đợi | p-use (24,25) của `data` |
| DF13 | P13 | `foundedOn` = `"26/10/2026"` | Lỗi "Ngày thành lập không được sau ngày hiện tại" | Đúng như mong đợi | p-use (26,27) của `data` |
| DF14 | P14 | `email` = `"luat.tlu.edu.vn"` | Lỗi "Email không hợp lệ" | Đúng như mong đợi | p-use (28,29) của `data` |
| DF15 | P15 | `phone` = `"0243-852202"` | Lỗi "Số điện thoại chỉ được nhập số" | Đúng như mong đợi | All-p-uses còn lại của `data` (30,31) |
| DF16 | P16 | `unitCode` = `"CNTT"` | Lỗi "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Đúng như mong đợi | All-p-uses còn lại của `existing` (33,34) |

*Kết luận dòng dữ liệu:* bộ 16 ca **{DF1 … DF16}** (trùng `Tc1 … Tc16`) đạt **All-du-paths** cho cả 5 biến `data`, `parent`, `name`, `existing`, `unit`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs. Ca `Tc17` của C3 đi cùng đường `P1` trên đồ thị dòng dữ liệu (điều kiện `&&` là một đỉnh) nên không sinh cặp def–use mới.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.10: GIẢI THỂ ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Hàm được phân tích (mã đầy đủ theo đặc tả UC 1.10):* `dissolveOrgUnit(id, body)` – kiểm tra đơn vị cần giải thể (`RB1`, `RB7`), lần lượt các trường `X2 → X3 → X4 → X5 → X6` rồi phương án đơn vị con `X7, X8` (`RB3`, `RB4`), nhân sự giữ chức vụ quản lý (`RB5`), sau đó giải thể đơn vị (và đơn vị con nếu chọn Tùy chọn A), cập nhật nhân sự, chuyển đơn vị con (Tùy chọn B) và ghi lịch sử trong cùng một lần lưu (`RB8`). Điểm cuối API tham chiếu: `POST /api/org-units/:id/dissolve`

*Tiền đề của hàm:* dùng bộ D của bảng ca kiểm thử hộp đen làm giá trị nền: Ngày hiệu lực `14/02/2026`, Số quyết định `1250/QĐ-ĐHTL-TCCB-GT-2026` (25 ký tự), Ngày quyết định `16/01/2026`, File `QD_1250_GiaiThe.pdf`, Lý do `Giải thể`. Trạng thái, đơn vị con và chức vụ quản lý của đơn vị được thiết lập theo nhánh cần kiểm tra trong từng ca.

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function dissolveOrgUnit(id, body) {
  const unit = await db.findUnit(id);                                   // 1
  if (!unit)                                                            // 2
    throw new Error("Không tìm thấy đơn vị tổ chức");                   // 3
  if (unit.status !== "active")                                         // 4
    throw new Error("Đơn vị này không còn hoạt động");                  // 5
  if (!body.effectiveOn)                                                // 6
    throw new Error("Ngày hiệu lực không được để trống");               // 7
  if (!isValidDate(body.effectiveOn))                                   // 8
    throw new Error("Ngày hiệu lực không hợp lệ");                      // 9
  const decisionNo = body.decisionNo.trim();                            // 10
  if (!decisionNo)                                                      // 11
    throw new Error("Số quyết định không được để trống");               // 12
  if (!isValidDecisionNo(decisionNo))                                   // 13
    throw new Error("Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"); // 14
  if (decisionNo.length > 50)                                           // 15
    throw new Error("Số quyết định không được vượt quá 50 ký tự");      // 16
  if (!body.decidedOn)                                                  // 17
    throw new Error("Ngày quyết định không được để trống");             // 18
  if (!isValidDate(body.decidedOn))                                     // 19
    throw new Error("Ngày quyết định không hợp lệ");                    // 20
  if (!body.decisionFile)                                               // 21
    throw new Error("Vui lòng đính kèm file quyết định");               // 22
  if (!isValidReason(body.reason))                                      // 23
    throw new Error("Vui lòng chọn lý do giải thể");                    // 24
  const children = await db.findActiveChildren(id);                     // 25
  if (children.length > 0 && body.childOption !== "A" && !body.newParentId) // 26
    throw new Error("Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."); // 27
  const unitIds = [id];                                                 // 28
  if (body.childOption === "A")                                         // 29
    for (const child of children)                                       // 30
      unitIds.push(child.id);                                           // 31
  const managers = await db.countManagers(unitIds);                     // 32
  if (managers > 0)                                                     // 33
    throw new Error("Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể."); // 34
  await db.updateUnitsStatus(unitIds, "dissolved");                     // 35
  await db.releaseEmployees(unitIds);                                   // 36
  if (children.length > 0 && body.childOption !== "A")                  // 37
    await db.moveChildren(id, body.newParentId);                        // 38
  await db.insertHistory(id, "DISSOLVE", { decisionNo, decidedOn: body.decidedOn, effectiveOn: body.effectiveOn }); // 39
  return { message: "Giải thể đơn vị thành công" };                     // 40
}
```

*Ghi chú:* Các trường văn bản bỏ trống từ biểu mẫu được truyền vào dưới dạng chuỗi `""`; chưa đính kèm file thì `decisionFile = null`. `childOption` là `"A"` (giải thể toàn bộ đơn vị con) hoặc `"B"` (điều chuyển sang đơn vị cha mới); biểu mẫu chọn sẵn `"B"` (giả định ở `X7`), và ở phía hàm mọi giá trị khác `"A"` (kể cả không gửi) đều được xử lý như Tùy chọn B. `isValidDate` kiểm tra đúng dạng `dd/mm/yyyy` và là ngày có thật trên lịch (`X2`, `X4`); `isValidDecisionNo` kiểm tra chỉ gồm chữ cái (kể cả chữ có dấu), chữ số, `/`, `-` (`X3`); `isValidReason` kiểm tra lý do thuộc 3 giá trị `Giải thể`, `Tái cơ cấu`, `Khác` (`X6`). `db.countManagers(unitIds)` đếm nhân sự đang giữ chức vụ quản lý tại các đơn vị trong `unitIds`; `db.releaseEmployees(unitIds)` thực hiện các cập nhật nhân sự ở bảng d của đặc tả (hợp đồng đang hiệu lực → "Hết hiệu lực", trạng thái hợp đồng → "Chưa hợp đồng", trạng thái làm việc → "Đang chờ xét", xóa liên kết đơn vị công tác); `db.insertHistory(unitId, action, detail)` thêm 1 dòng lịch sử thao tác `"DISSOLVE"` (cùng hàm ghi lịch sử với UC 1.8), `detail` lưu Số QĐ, Ngày QĐ, Ngày hiệu lực. Các lời gọi ghi ở câu 35–39 nằm trong một giao dịch do lớp `db` bảo đảm (`RB8`, giả định). Tiền đề dữ liệu mẫu (đồng bộ với bảng ca kiểm thử hộp đen): `Khoa Môi trường` (`u-mt`, `active`, 2 bộ môn trực thuộc đang hoạt động `bm-mt-1`, `bm-mt-2`, không ai giữ chức vụ quản lý); `Khoa Kỹ thuật tài nguyên nước` (`u-tnn`, `active`); `Bộ môn Tin học ứng dụng` (`u-tud`, `active`, không có đơn vị con); `Khoa Lý luận chính trị` (`u-llct`, `active`, không có đơn vị con, có "Trưởng khoa"); `Trung tâm Tin học` (`u-tth`, `dissolved`); không có đơn vị `id-khong-ton-tai`.

*Đối chiếu mã nguồn với đặc tả (`RB1–RB8` và `X1–X8`):*
- `RB1`, `RB7` *(câu 1–5 – đơn vị cần giải thể `X1`)*: tra đơn vị (`1`); đơn vị không tồn tại chỉ xảy ra khi gọi API trực tiếp, trả thông báo máy chủ "Không tìm thấy đơn vị tổ chức" (`2–3`); đơn vị "Giải thể" / "Sáp nhập" bị chặn bằng "Đơn vị này không còn hoạt động" (`4–5`). Việc vô hiệu hóa chức năng "Giải thể đơn vị" ngay khi chọn đơn vị là xử lý của giao diện; câu `4–5` là lần kiểm tra lại phía máy chủ.
- `RB2` *(Nút "Hủy")*: quay về sơ đồ cơ cấu tổ chức trên giao diện, không gọi `dissolveOrgUnit`.
- `RB3` *(câu 6–27 – kiểm tra lần lượt `X2 → X8`)*: Ngày hiệu lực `X2` – bắt buộc rồi định dạng / ngày có thật (`6–9`); Số quyết định `X3` – bỏ khoảng trắng đầu/cuối, bắt buộc, loại ký tự, độ dài `≤ 50` đúng thứ tự `C1 → C2 → C3` của bảng quyết định `X3` (`10–16`); Ngày quyết định `X4` (`17–20`); File `X5` (`21–22`); Lý do `X6` (`23–24`); phương án đơn vị con `X7, X8` (`25–27`). Mỗi lỗi `throw` và dừng ngay nên chỉ báo **trường sai đầu tiên**. Việc đánh dấu trường sai và giữ lại dữ liệu đã nhập là xử lý của giao diện.
- `RB4` *(câu 25–31, 35, 37–38 – `X7 ↔ X8`)*: còn đơn vị con đang hoạt động (`25`) mà không chọn Tùy chọn A và chưa có đơn vị cha mới thì báo lỗi `X8` (`26–27`). Tùy chọn A: gom mã các đơn vị con vào `unitIds` bằng vòng lặp (`29–31`) để giải thể cùng đơn vị cha (`35`). Tùy chọn B: chuyển đơn vị con sang đơn vị cha mới (`37–38`). Điều kiện "đơn vị cha mới đang hoạt động, không phải đơn vị nút, nằm ngoài cây con" do danh sách chọn của giao diện bảo đảm (`X8` giả định, TC_UC1.10_18–20), hàm chỉ nhận `newParentId` từ danh sách này.
- `RB5` *(câu 28–34 – chức vụ quản lý `X1` ↔ CSDL)*: chỉ khi mọi trường đã hợp lệ mới tra CSDL. Phạm vi tra là đơn vị cần giải thể, cộng các đơn vị con nếu chọn Tùy chọn A (`28–32`); còn chức vụ quản lý thì báo lỗi (`33–34`).
- `RB6` *(thứ tự Ngày quyết định ↔ Ngày hiệu lực)*: đặc tả giả định **không** kiểm tra nên mã không có câu lệnh tương ứng.
- `RB7`, `RB8` *(câu 35–40 – lưu trong một lần)*: đổi trạng thái các đơn vị trong `unitIds` sang `"dissolved"` (`35`), cập nhật nhân sự theo bảng d (`36`), chuyển đơn vị con khi chọn Tùy chọn B (`37–38`), ghi lịch sử (`39`), rồi trả thông báo máy chủ "Giải thể đơn vị thành công" (`40`); giao diện hiển thị "Giải thể thành công".

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

Hàm gồm 40 câu lệnh. Đồ thị gộp hai khối tuần tự `35,36` và `39,40`, có 16 điểm quyết định (`2, 4, 6, 8, 11, 13, 15, 17, 19, 21, 23, 26, 29, 30, 33, 37`; trong đó `30` là điều kiện lặp của `for`) ứng với 32 nhánh Đúng/Sai. 13 lệnh `throw` và khối `return` (`39,40`) nối về đỉnh `end`.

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
    n6 -->|"Đ: trống ngày HL"| n7[7]
    n6 -->|"S: có ngày HL"| n8{8}
    n8 -->|"Đ: ngày HL sai"| n9[9]
    n8 -->|"S: ngày HL đúng"| n10[10]
    n10 --> n11{11}
    n11 -->|"Đ: trống số QĐ"| n12[12]
    n11 -->|"S: có số QĐ"| n13{13}
    n13 -->|"Đ: ký tự sai"| n14[14]
    n13 -->|"S: ký tự đúng"| n15{15}
    n15 -->|"Đ: > 50 ký tự"| n16[16]
    n15 -->|"S: <= 50 ký tự"| n17{17}
    n17 -->|"Đ: trống ngày QĐ"| n18[18]
    n17 -->|"S: có ngày QĐ"| n19{19}
    n19 -->|"Đ: ngày QĐ sai"| n20[20]
    n19 -->|"S: ngày QĐ đúng"| n21{21}
    n21 -->|"Đ: chưa có file"| n22[22]
    n21 -->|"S: có file"| n23{23}
    n23 -->|"Đ: lý do sai"| n24[24]
    n23 -->|"S: lý do đúng"| n25[25]
    n25 --> n26{26}
    n26 -->|"Đ: thiếu ĐV cha mới"| n27[27]
    n26 -->|"S: phương án hợp lệ"| n28[28]
    n28 --> n29{29}
    n29 -->|"Đ: Tùy chọn A"| n30{30}
    n29 -->|"S: không phải A"| n32[32]
    n30 -->|"Đ: còn ĐV con"| n31[31]
    n31 --> n30
    n30 -->|"S: hết ĐV con"| n32
    n32 --> n33{33}
    n33 -->|"Đ: còn chức vụ QL"| n34[34]
    n33 -->|"S: không còn"| n3536["35,36"]
    n3536 --> n37{37}
    n37 -->|"Đ: có con, Tùy chọn B"| n38[38]
    n37 -->|"S: ngược lại"| n3940["39,40"]
    n38 --> n3940
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n12 --> E
    n14 --> E
    n16 --> E
    n18 --> E
    n20 --> E
    n22 --> E
    n24 --> E
    n27 --> E
    n34 --> E
    n3940 --> E
```

*Độ phức tạp V(G) và đường cơ sở* (tính trên đồ thị trên, đếm cả đỉnh start, end): N = 40 đỉnh (start, 1 … 34, "35,36", 37, 38, "39,40", end), E = 55 cạnh → **V(G) = 55 − 40 + 2 = 17**; kiểm tra lại: 16 điểm quyết định + 1 = 17. Mười bảy đường cơ sở, mỗi đường sau có ít nhất một cạnh mới:

| Đường cơ sở | Cách có được | Cạnh mới | Ca |
|---|---|---|---|
| B1 | Đường cơ sở ban đầu (giải thể thành công, Tùy chọn B, có đơn vị con) | – | Tc1 |
| B2 … B14 | Lần lượt lật 13 điểm `2, 4, 6, 8, 11, 13, 15, 17, 19, 21, 23, 26, 33` của B1 sang Đúng | cạnh tới lệnh `throw` tương ứng và cạnh `throw → end` | Tc2 … Tc14 |
| B15 | Lật `37` của B1 (đơn vị không có đơn vị con) | 37 → "39,40" | Tc16 |
| B16 | Lật `29` của B15 (Tùy chọn A, vòng lặp chạy 0 lần) | 29 → 30, 30 → 32 | Tc17 |
| B17 | Lật `30` của B16 (vòng lặp chạy ít nhất 1 lần) | 30 → 31, 31 → 30 | Tc15 |

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 13 lệnh `throw` (`3, 5, 7, 9, 12, 14, 16, 18, 20, 22, 24, 27, 34`) nằm trên 13 nhánh thoát khác nhau nên cần 13 đường riêng (`Tc2 … Tc14`). Phần cuối hàm có hai câu không cùng nằm trên một đường: câu `31` (thân vòng lặp) chỉ chạy khi chọn Tùy chọn A và có đơn vị con, còn câu `38` chỉ chạy khi có đơn vị con và **không** chọn Tùy chọn A. Vì vậy cần thêm 2 đường thành công: `Tc1` (Tùy chọn B) và `Tc15` (Tùy chọn A). Tổng cộng 15 ca. Với mỗi ca lỗi, các điểm quyết định đứng trước đi nhánh Sai, điểm ngay trước lệnh `throw` đi nhánh Đúng. Đầu vào được chọn để thỏa các giá trị đó (lấy từ bộ D, chỉ thay một trường); đầu ra mong đợi là thông báo của lệnh `throw` / `return` cuối đường.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26 → 28 → 29 → 32 → 33 → 35,36 → 37 → 38 → 39,40 → end | `id` = Khoa Môi trường (2 bộ môn); `body` = bộ D, `reason` = "Khác", `childOption` = "B", `newParentId` = Khoa Kỹ thuật tài nguyên nước | "Giải thể đơn vị thành công"; Khoa Môi trường → `"dissolved"`; 2 bộ môn chuyển sang Khoa Kỹ thuật tài nguyên nước; cập nhật nhân sự, ghi lịch sử | Đúng như mong đợi |
| Tc2 | start → 1 → 2 → 3 → end | `id` = "id-khong-ton-tai"; `body` = bộ D | Lỗi "Không tìm thấy đơn vị tổ chức" | Đúng như mong đợi |
| Tc3 | start → 1 → 2 → 4 → 5 → end | `id` = Trung tâm Tin học (`dissolved`); `body` = bộ D | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| Tc4 | start → 1 → 2 → 4 → 6 → 7 → end | `id` = Bộ môn Tin học ứng dụng; bộ D, `effectiveOn` = "" | Lỗi "Ngày hiệu lực không được để trống" | Đúng như mong đợi |
| Tc5 | start → 1 → 2 → 4 → 6 → 8 → 9 → end | `id` = Bộ môn Tin học ứng dụng; bộ D, `effectiveOn` = "14-02-2026" | Lỗi "Ngày hiệu lực không hợp lệ" | Đúng như mong đợi |
| Tc6 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 12 → end | `id` = Bộ môn Tin học ứng dụng; bộ D, `decisionNo` = "   " (3 khoảng trắng) | Lỗi "Số quyết định không được để trống" | Đúng như mong đợi |
| Tc7 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 14 → end | `id` = Bộ môn Tin học ứng dụng; bộ D, `decisionNo` = "1250/QĐ-ĐHTL#2026" | Lỗi "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" | Đúng như mong đợi |
| Tc8 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 16 → end | `id` = Bộ môn Tin học ứng dụng; bộ D, `decisionNo` = "1250/QĐ-ĐHTL-TCCB-GT-2026" + `X×26` (51 ký tự) | Lỗi "Số quyết định không được vượt quá 50 ký tự" | Đúng như mong đợi |
| Tc9 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 18 → end | `id` = Bộ môn Tin học ứng dụng; bộ D, `decidedOn` = "" | Lỗi "Ngày quyết định không được để trống" | Đúng như mong đợi |
| Tc10 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 20 → end | `id` = Bộ môn Tin học ứng dụng; bộ D, `decidedOn` = "32/01/2026" | Lỗi "Ngày quyết định không hợp lệ" | Đúng như mong đợi |
| Tc11 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 22 → end | `id` = Bộ môn Tin học ứng dụng; bộ D, `decisionFile` = `null` | Lỗi "Vui lòng đính kèm file quyết định" | Đúng như mong đợi |
| Tc12 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 24 → end | `id` = Bộ môn Tin học ứng dụng; bộ D, `reason` = "" | Lỗi "Vui lòng chọn lý do giải thể" | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26 → 27 → end | `id` = Khoa Môi trường (2 bộ môn); bộ D, `childOption` = "B", `newParentId` = "" | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể." | Đúng như mong đợi |
| Tc14 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26 → 28 → 29 → 32 → 33 → 34 → end | `id` = Khoa Lý luận chính trị (có "Trưởng khoa", không có đơn vị con); `body` = bộ D | Lỗi "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." | Đúng như mong đợi |
| Tc15 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26 → 28 → 29 → 30 → 31 → 30 → 31 → 30 → 32 → 33 → 35,36 → 37 → 39,40 → end | `id` = Khoa Môi trường (2 bộ môn); bộ D, `reason` = "Tái cơ cấu", `childOption` = "A" | "Giải thể đơn vị thành công"; Khoa Môi trường và 2 bộ môn → `"dissolved"`; không chuyển đơn vị con | Đúng như mong đợi |

*Kết luận C1:* bộ 15 ca **{Tc1 … Tc15}** phủ 40/40 câu lệnh, đạt **C1 = 100%**.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* 13 điểm quyết định đứng trước lệnh `throw` rẽ sang nhánh thoát ở nhánh Đúng và đi tiếp ở nhánh Sai. Ba điểm còn lại nằm ở phần cuối hàm: `29` và `37` được phủ đủ hai nhánh nhờ cặp `Tc1` (Tùy chọn B) – `Tc15` (Tùy chọn A); điều kiện lặp `30` nhận Đúng ở hai lần vào thân và Sai ở lần kiểm tra thứ ba của `Tc15`. Do đó 15 ca ở mục c đã đi qua đủ 32 nhánh.

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!unit` | Tc2 | Tc1, Tc3..Tc15 |
| 4 | `unit.status !== "active"` | Tc3 | Tc1, Tc4..Tc15 |
| 6 | `!body.effectiveOn` | Tc4 | Tc1, Tc5..Tc15 |
| 8 | `!isValidDate(body.effectiveOn)` | Tc5 | Tc1, Tc6..Tc15 |
| 11 | `!decisionNo` | Tc6 | Tc1, Tc7..Tc15 |
| 13 | `!isValidDecisionNo(decisionNo)` | Tc7 | Tc1, Tc8..Tc15 |
| 15 | `decisionNo.length > 50` | Tc8 | Tc1, Tc9..Tc15 |
| 17 | `!body.decidedOn` | Tc9 | Tc1, Tc10..Tc15 |
| 19 | `!isValidDate(body.decidedOn)` | Tc10 | Tc1, Tc11..Tc15 |
| 21 | `!body.decisionFile` | Tc11 | Tc1, Tc12..Tc15 |
| 23 | `!isValidReason(body.reason)` | Tc12 | Tc1, Tc13..Tc15 |
| 26 | `children.length > 0 && body.childOption !== "A" && !body.newParentId` | Tc13 | Tc1, Tc14, Tc15 |
| 29 | `body.childOption === "A"` | Tc15 | Tc1, Tc14 |
| 30 | còn đơn vị con chưa duyệt trong `children` | Tc15 (lần lặp 1, 2) | Tc15 (lần kiểm tra thứ 3) |
| 33 | `managers > 0` | Tc14 | Tc1, Tc15 |
| 37 | `children.length > 0 && body.childOption !== "A"` | Tc1 | Tc15 |

*Bảng ca kiểm thử C2:* trùng bảng ca kiểm thử ở mục c (Tc1 … Tc15, cùng đường đi, đầu vào và đầu ra).

*Kết luận C2:* bộ 15 ca **{Tc1 … Tc15}** phủ 32/32 nhánh, đạt **C2 = 100%**. Để đủ **V(G) = 17 đường cơ sở** (mục b), bổ sung hai ca:

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc16 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26 → 28 → 29 → 32 → 33 → 35,36 → 37 → 39,40 → end | `id` = Bộ môn Tin học ứng dụng (không có đơn vị con); `body` = bộ D | "Giải thể đơn vị thành công"; Bộ môn Tin học ứng dụng → `"dissolved"`; không chuyển đơn vị con | Đúng như mong đợi |
| Tc17 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26 → 28 → 29 → 30 → 32 → 33 → 35,36 → 37 → 39,40 → end | `id` = Bộ môn Tin học ứng dụng; bộ D, `childOption` = "A" (chỉ gửi được khi gọi API trực tiếp) | "Giải thể đơn vị thành công"; chỉ Bộ môn Tin học ứng dụng → `"dissolved"` | Đúng như mong đợi |

**e) Độ đo C3 – bao phủ điều kiện con**

*Đồ thị dòng điều khiển ứng với C3:* câu `26` (`&&` ba vế) tách thành **26a** `children.length > 0`, **26b** `body.childOption !== "A"`, **26c** `!body.newParentId`; một vế Sai thì sang `28` luôn. Câu `37` (`&&` hai vế) tách thành **37a** `children.length > 0`, **37b** `body.childOption !== "A"`; 37a Sai thì sang `39,40` luôn. Các điểm quyết định khác chỉ có một điều kiện. Toàn hàm có **19 điều kiện con** (14 điều kiện đơn + 3 + 2), tương ứng 38 giá trị Đ/S cần phủ.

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
    n6 -->|S| n8{8}
    n8 -->|Đ| n9[9]
    n8 -->|S| n10[10]
    n10 --> n11{11}
    n11 -->|Đ| n12[12]
    n11 -->|S| n13{13}
    n13 -->|Đ| n14[14]
    n13 -->|S| n15{15}
    n15 -->|Đ| n16[16]
    n15 -->|S| n17{17}
    n17 -->|Đ| n18[18]
    n17 -->|S| n19{19}
    n19 -->|Đ| n20[20]
    n19 -->|S| n21{21}
    n21 -->|Đ| n22[22]
    n21 -->|S| n23{23}
    n23 -->|Đ| n24[24]
    n23 -->|S| n25[25]
    n25 --> n26a{"26a: có ĐV con"}
    n26a -->|Đ| n26b{"26b: không phải A"}
    n26a -->|S| n28[28]
    n26b -->|Đ| n26c{"26c: !newParentId"}
    n26b -->|S| n28
    n26c -->|Đ| n27[27]
    n26c -->|S| n28
    n28 --> n29{29}
    n29 -->|Đ| n30{30}
    n29 -->|S| n32[32]
    n30 -->|Đ| n31[31]
    n31 --> n30
    n30 -->|S| n32
    n32 --> n33{33}
    n33 -->|Đ| n34[34]
    n33 -->|S| n3536["35,36"]
    n3536 --> n37a{"37a: có ĐV con"}
    n37a -->|Đ| n37b{"37b: không phải A"}
    n37a -->|S| n3940["39,40"]
    n37b -->|Đ| n38[38]
    n37b -->|S| n3940
    n38 --> n3940
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n9 --> E
    n12 --> E
    n14 --> E
    n16 --> E
    n18 --> E
    n20 --> E
    n22 --> E
    n24 --> E
    n27 --> E
    n34 --> E
    n3940 --> E
```

*Cách sinh ca kiểm thử:* 14 điều kiện đơn đã nhận đủ Đúng và Sai nhờ 15 ca của C2. Với câu `26`: 26a Sai có ở `Tc14` (Khoa Lý luận chính trị không có đơn vị con); 26b Sai có ở `Tc15` (Tùy chọn A); 26c Đúng / Sai có ở `Tc13` / `Tc1`. Với câu `37`: 37a Sai đòi hỏi đơn vị không có đơn vị con **và** đi tới câu `37`, nhưng `Tc14` dừng ở câu `34`. Vì vậy bổ sung `Tc16` (Bộ môn Tin học ứng dụng, giải thể thành công).

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2 | `!unit` | Tc2 | Tc1, Tc3..Tc16 |
| 4 | `unit.status !== "active"` | Tc3 | Tc1, Tc4..Tc16 |
| 6 | `!body.effectiveOn` | Tc4 | Tc1, Tc5..Tc16 |
| 8 | `!isValidDate(body.effectiveOn)` | Tc5 | Tc1, Tc6..Tc16 |
| 11 | `!decisionNo` | Tc6 | Tc1, Tc7..Tc16 |
| 13 | `!isValidDecisionNo(decisionNo)` | Tc7 | Tc1, Tc8..Tc16 |
| 15 | `decisionNo.length > 50` | Tc8 | Tc1, Tc9..Tc16 |
| 17 | `!body.decidedOn` | Tc9 | Tc1, Tc10..Tc16 |
| 19 | `!isValidDate(body.decidedOn)` | Tc10 | Tc1, Tc11..Tc16 |
| 21 | `!body.decisionFile` | Tc11 | Tc1, Tc12..Tc16 |
| 23 | `!isValidReason(body.reason)` | Tc12 | Tc1, Tc13..Tc16 |
| 26a | `children.length > 0` | Tc1, Tc13, Tc15 | Tc14, Tc16 |
| 26b | `body.childOption !== "A"` | Tc1, Tc13 | Tc15 |
| 26c | `!body.newParentId` | Tc13 | Tc1 |
| 29 | `body.childOption === "A"` | Tc15 | Tc1, Tc14, Tc16 |
| 30 | còn đơn vị con chưa duyệt trong `children` | Tc15 | Tc15 |
| 33 | `managers > 0` | Tc14 | Tc1, Tc15, Tc16 |
| 37a | `children.length > 0` | Tc1, Tc15 | Tc16 |
| 37b | `body.childOption !== "A"` | Tc1 | Tc15 |

*Bảng ca kiểm thử C3:* các ca `Tc2 … Tc12` giữ nguyên đường đi, đầu vào, đầu ra như mục c. Các ca đi qua câu `26`, `37` được viết lại đường đi trên đồ thị C3:

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26a → 26b → 26c → 28 → 29 → 32 → 33 → 35,36 → 37a → 37b → 38 → 39,40 → end | Khoa Môi trường; bộ D, `reason` = "Khác", `childOption` = "B", `newParentId` = Khoa Kỹ thuật tài nguyên nước | "Giải thể đơn vị thành công"; 2 bộ môn chuyển sang Khoa Kỹ thuật tài nguyên nước | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26a → 26b → 26c → 27 → end | Khoa Môi trường; bộ D, `childOption` = "B", `newParentId` = "" | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể." | Đúng như mong đợi |
| Tc14 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26a → 28 → 29 → 32 → 33 → 34 → end | Khoa Lý luận chính trị; bộ D | Lỗi "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." | Đúng như mong đợi |
| Tc15 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26a → 26b → 28 → 29 → 30 → 31 → 30 → 31 → 30 → 32 → 33 → 35,36 → 37a → 37b → 39,40 → end | Khoa Môi trường; bộ D, `reason` = "Tái cơ cấu", `childOption` = "A" | "Giải thể đơn vị thành công"; Khoa Môi trường và 2 bộ môn → `"dissolved"` | Đúng như mong đợi |
| Tc16 | start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26a → 28 → 29 → 32 → 33 → 35,36 → 37a → 39,40 → end | Bộ môn Tin học ứng dụng; bộ D | "Giải thể đơn vị thành công" | Đúng như mong đợi |

*Kết luận C3:* bộ 16 ca **{Tc1 … Tc16}** phủ 38/38 giá trị điều kiện con, đạt **C3 = 100%**.

**f) Kiểm thử vòng lặp (`for` ở câu 30)**

Vòng lặp chỉ chạy khi chọn Tùy chọn A; số lần lặp = số đơn vị con đang hoạt động do câu `25` trả về. Giả thiết một khoa có tối đa **n = 5** đơn vị con, k = 3. Mọi ca dùng `id` = Khoa Môi trường, `body` = bộ D, `reason` = "Tái cơ cấu", `childOption` = "A", không ai giữ chức vụ quản lý. Ký hiệu `H` = start → 1 → 2 → 4 → 6 → 8 → 10 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25 → 26 → 28 → 29 → 30, và `(31 → 30)×m` là thân vòng lặp chạy m lần.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| tcl0 | H → 32 → 33 → 35,36 → 37 → 39,40 → end | Khoa có 0 đơn vị con (trùng đường `Tc17`) | "Giải thể đơn vị thành công"; `unitIds` = [khoa] | Đúng như mong đợi |
| tcl1 | H → 31 → 30 → 32 → 33 → 35,36 → 37 → 39,40 → end | Khoa có 1 đơn vị con | Thành công; `unitIds` gồm khoa + 1 đơn vị con | Đúng như mong đợi |
| tcl2 | H → (31 → 30)×2 → 32 → 33 → 35,36 → 37 → 39,40 → end | Khoa có 2 đơn vị con (trùng đường `Tc15`) | Thành công; `unitIds` gồm khoa + 2 đơn vị con | Đúng như mong đợi |
| tclk (k = 3) | H → (31 → 30)×3 → 32 → 33 → 35,36 → 37 → 39,40 → end | Khoa có 3 đơn vị con | Thành công; `unitIds` gồm khoa + 3 đơn vị con | Đúng như mong đợi |
| tcl(n−1) | H → (31 → 30)×4 → 32 → 33 → 35,36 → 37 → 39,40 → end | Khoa có 4 đơn vị con | Thành công; `unitIds` gồm khoa + 4 đơn vị con | Đúng như mong đợi |
| tcln | H → (31 → 30)×5 → 32 → 33 → 35,36 → 37 → 39,40 → end | Khoa có 5 đơn vị con | Thành công; `unitIds` gồm khoa + 5 đơn vị con | Đúng như mong đợi |
| tcl(n+1) | H → (31 → 30)×6 → 32 → 33 → 35,36 → 37 → 39,40 → end | Khoa có 6 đơn vị con | Thành công; `unitIds` gồm khoa + 6 đơn vị con (mã không giới hạn số đơn vị con) | Đúng như mong đợi |

*Kết luận vòng lặp:* bộ 7 ca **{tcl0 … tcl(n+1)}** phủ đủ 0, 1, 2, 3, 4, 5, 6 lần lặp.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* mỗi câu lệnh là một đỉnh (không gộp); đỉnh 1 là def của hai tham số `id`, `body`; đỉnh `if` và điều kiện lặp là đỉnh `Null` (không def, không c-use), biến trong điều kiện ghi ở p-use của cạnh ra. Vòng `for (const child of children)` được hiểu như `while (còn đơn vị con chưa duyệt) { child = đơn vị con tiếp theo; thân vòng lặp }`: điều kiện lặp là đỉnh 31 (Null), phép gán ngầm `child` là đỉnh 32. Như vậy đỉnh `2 … 31` ứng với câu `1 … 30`, đỉnh `33 … 42` ứng với câu `31 … 40`. Câu `unitIds.push(child.id)` vừa dùng vừa gán lại `unitIds` (def và c-use tại đỉnh 33). Đỉnh kết thúc là 4, 6, 8, 10, 13, 15, 17, 19, 21, 23, 25, 28, 36 (`throw`) và 42 (`return`).

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `id`, `body` – def tham số |
| 2 | `const unit = await db.findUnit(id)` (câu 1) |
| 3 | `if (!unit)` (câu 2) |
| 4 | `throw new Error("Không tìm thấy đơn vị tổ chức")` (câu 3) |
| 5 | `if (unit.status !== "active")` (câu 4) |
| 6 | `throw new Error("Đơn vị này không còn hoạt động")` (câu 5) |
| 7 | `if (!body.effectiveOn)` (câu 6) |
| 8 | `throw new Error("Ngày hiệu lực không được để trống")` (câu 7) |
| 9 | `if (!isValidDate(body.effectiveOn))` (câu 8) |
| 10 | `throw new Error("Ngày hiệu lực không hợp lệ")` (câu 9) |
| 11 | `const decisionNo = body.decisionNo.trim()` (câu 10) |
| 12 | `if (!decisionNo)` (câu 11) |
| 13 | `throw new Error("Số quyết định không được để trống")` (câu 12) |
| 14 | `if (!isValidDecisionNo(decisionNo))` (câu 13) |
| 15 | `throw ...` (câu 14) |
| 16 | `if (decisionNo.length > 50)` (câu 15) |
| 17 | `throw ...` (câu 16) |
| 18 | `if (!body.decidedOn)` (câu 17) |
| 19 | `throw ...` (câu 18) |
| 20 | `if (!isValidDate(body.decidedOn))` (câu 19) |
| 21 | `throw ...` (câu 20) |
| 22 | `if (!body.decisionFile)` (câu 21) |
| 23 | `throw ...` (câu 22) |
| 24 | `if (!isValidReason(body.reason))` (câu 23) |
| 25 | `throw ...` (câu 24) |
| 26 | `const children = await db.findActiveChildren(id)` (câu 25) |
| 27 | `if (children.length > 0 && body.childOption !== "A" && !body.newParentId)` (câu 26) |
| 28 | `throw ...` (câu 27) |
| 29 | `const unitIds = [id]` (câu 28) |
| 30 | `if (body.childOption === "A")` (câu 29) |
| 31 | điều kiện lặp `for … of children`: còn đơn vị con chưa duyệt (câu 30) |
| 32 | `child` = đơn vị con tiếp theo của `children` (câu 30, phép gán ngầm của `for … of`) |
| 33 | `unitIds.push(child.id)` (câu 31) |
| 34 | `const managers = await db.countManagers(unitIds)` (câu 32) |
| 35 | `if (managers > 0)` (câu 33) |
| 36 | `throw ...` (câu 34) |
| 37 | `await db.updateUnitsStatus(unitIds, "dissolved")` (câu 35) |
| 38 | `await db.releaseEmployees(unitIds)` (câu 36) |
| 39 | `if (children.length > 0 && body.childOption !== "A")` (câu 37) |
| 40 | `await db.moveChildren(id, body.newParentId)` (câu 38) |
| 41 | `await db.insertHistory(id, "DISSOLVE", { decisionNo, decidedOn: body.decidedOn, effectiveOn: body.effectiveOn })` (câu 39) |
| 42 | `return { message: "Giải thể đơn vị thành công" }` (câu 40) |

```mermaid
flowchart TD
    n1["1: id, body"] --> n2["2: unit = findUnit(id)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!unit"| n4(["4: throw"])
    n3 -->|"~(!unit)"| n5{"5: Null"}
    n5 -->|"status ≠ active"| n6(["6: throw"])
    n5 -->|"~(status ≠ active)"| n7{"7: Null"}
    n7 -->|"!effectiveOn"| n8(["8: throw"])
    n7 -->|"~(!effectiveOn)"| n9{"9: Null"}
    n9 -->|"!isValidDate(effectiveOn)"| n10(["10: throw"])
    n9 -->|"isValidDate(effectiveOn)"| n11["11: decisionNo = body.decisionNo.trim()"]
    n11 --> n12{"12: Null"}
    n12 -->|"!decisionNo"| n13(["13: throw"])
    n12 -->|"~(!decisionNo)"| n14{"14: Null"}
    n14 -->|"!isValidDecisionNo"| n15(["15: throw"])
    n14 -->|"isValidDecisionNo"| n16{"16: Null"}
    n16 -->|"length > 50"| n17(["17: throw"])
    n16 -->|"length <= 50"| n18{"18: Null"}
    n18 -->|"!decidedOn"| n19(["19: throw"])
    n18 -->|"~(!decidedOn)"| n20{"20: Null"}
    n20 -->|"!isValidDate(decidedOn)"| n21(["21: throw"])
    n20 -->|"isValidDate(decidedOn)"| n22{"22: Null"}
    n22 -->|"!decisionFile"| n23(["23: throw"])
    n22 -->|"~(!decisionFile)"| n24{"24: Null"}
    n24 -->|"!isValidReason"| n25(["25: throw"])
    n24 -->|"isValidReason"| n26["26: children = findActiveChildren(id)"]
    n26 --> n27{"27: Null"}
    n27 -->|"có con AND không A AND !newParentId"| n28(["28: throw"])
    n27 -->|"~(...)"| n29["29: unitIds = [id]"]
    n29 --> n30{"30: Null"}
    n30 -->|"childOption = A"| n31{"31: Null"}
    n30 -->|"childOption ≠ A"| n34["34: managers = countManagers(unitIds)"]
    n31 -->|"còn ĐV con"| n32["32: child = ĐV con tiếp theo"]
    n32 --> n33["33: unitIds.push(child.id)"]
    n33 --> n31
    n31 -->|"hết ĐV con"| n34
    n34 --> n35{"35: Null"}
    n35 -->|"managers > 0"| n36(["36: throw"])
    n35 -->|"managers <= 0"| n37["37: updateUnitsStatus(unitIds, dissolved)"]
    n37 --> n38["38: releaseEmployees(unitIds)"]
    n38 --> n39{"39: Null"}
    n39 -->|"có con AND không A"| n40["40: moveChildren(id, body.newParentId)"]
    n39 -->|"~(có con AND không A)"| n41["41: insertHistory(id, DISSOLVE, {decisionNo, ...})"]
    n40 --> n41
    n41 --> n42(["42: return"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {id, body} | {} |
| 2 | {unit} | {id} |
| 11 | {decisionNo} | {body} |
| 26 | {children} | {id} |
| 29 | {unitIds} | {id} |
| 32 | {child} | {children} |
| 33 | {unitIds} | {unitIds, child} |
| 34 | {managers} | {unitIds} |
| 37, 38 | {} | {unitIds} |
| 40 | {} | {id, body} |
| 41 | {} | {id, decisionNo, body} |
| 3..10, 12..25, 27, 28, 30, 31, 35, 36, 39, 42 | {} | {} |

*Bảng 2 – điều kiện và p-use của các cạnh* (cạnh còn lại `(1,2)`, `(2,3)`, `(11,12)`, `(26,27)`, `(29,30)`, `(32,33)`, `(33,31)`, `(34,35)`, `(37,38)`, `(38,39)`, `(40,41)`, `(41,42)` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (3, 4) / (3, 5) | `!unit` / `~(!unit)` | {unit} |
| (5, 6) / (5, 7) | `unit.status !== "active"` / `~(...)` | {unit} |
| (7, 8) / (7, 9) | `!body.effectiveOn` / `~(!body.effectiveOn)` | {body} |
| (9, 10) / (9, 11) | `!isValidDate(body.effectiveOn)` / `~(...)` | {body} |
| (12, 13) / (12, 14) | `!decisionNo` / `~(!decisionNo)` | {decisionNo} |
| (14, 15) / (14, 16) | `!isValidDecisionNo(decisionNo)` / `~(...)` | {decisionNo} |
| (16, 17) / (16, 18) | `decisionNo.length > 50` / `~(decisionNo.length > 50)` | {decisionNo} |
| (18, 19) / (18, 20) | `!body.decidedOn` / `~(!body.decidedOn)` | {body} |
| (20, 21) / (20, 22) | `!isValidDate(body.decidedOn)` / `~(...)` | {body} |
| (22, 23) / (22, 24) | `!body.decisionFile` / `~(!body.decisionFile)` | {body} |
| (24, 25) / (24, 26) | `!isValidReason(body.reason)` / `~(...)` | {body} |
| (27, 28) / (27, 29) | `children.length > 0 && body.childOption !== "A" && !body.newParentId` / `~(...)` | {children, body} |
| (30, 31) / (30, 34) | `body.childOption === "A"` / `~(...)` | {body} |
| (31, 32) / (31, 34) | còn đơn vị con chưa duyệt trong `children` / `~(...)` | {children} |
| (35, 36) / (35, 37) | `managers > 0` / `~(managers > 0)` | {managers} |
| (39, 40) / (39, 41) | `children.length > 0 && body.childOption !== "A"` / `~(...)` | {children, body} |

*Các biến của hàm:* có **8 biến** – hai tham số `id` (1), `body` (1) và sáu biến cục bộ `unit` (2), `decisionNo` (11), `children` (26), `unitIds` (29 và 33), `child` (32), `managers` (34).

*Các cặp def – use và du-path theo từng biến* (du-path tới c-use là simple path, du-path tới p-use là loop-free path rồi đi qua cạnh p-use). Ký hiệu `R` = 1-2-3-5-7-9-11-12-14-16-18-20-22-24-26-27-29-30 (đoạn chung từ đỉnh 1 tới đỉnh 30), `T` = 35-37-38-39 (đoạn sau khi tính `managers`):

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | id | 1 | c-use đỉnh 2 | 1-2 |
| 2 | id | 1 | c-use đỉnh 26 | 1-2-3-5-7-9-11-12-14-16-18-20-22-24-26 |
| 3 | id | 1 | c-use đỉnh 29 | 1-2-3-5-7-9-11-12-14-16-18-20-22-24-26-27-29 |
| 4 | id | 1 | c-use đỉnh 40 | R-34-T-40 |
| 5 | id | 1 | c-use đỉnh 41 | R-34-T-40-41; R-34-T-41; R-31-34-T-41 |
| 6 | body | 1 | p-use (7,8) / (7,9) | 1-2-3-5-7-8 / 1-2-3-5-7-9 |
| 7 | body | 1 | p-use (9,10) / (9,11) | 1-2-3-5-7-9-10 / 1-2-3-5-7-9-11 |
| 8 | body | 1 | c-use đỉnh 11 | 1-2-3-5-7-9-11 |
| 9 | body | 1 | p-use (18,19) / (18,20) | 1-2-3-5-7-9-11-12-14-16-18-19 / 1-…-16-18-20 |
| 10 | body | 1 | p-use (20,21) / (20,22) | 1-…-18-20-21 / 1-…-18-20-22 |
| 11 | body | 1 | p-use (22,23) / (22,24) | 1-…-20-22-23 / 1-…-20-22-24 |
| 12 | body | 1 | p-use (24,25) / (24,26) | 1-…-22-24-25 / 1-…-22-24-26 |
| 13 | body | 1 | p-use (27,28) / (27,29) | 1-…-24-26-27-28 / 1-…-24-26-27-29 |
| 14 | body | 1 | p-use (30,31) / (30,34) | R-31 / R-34 |
| 15 | body | 1 | p-use (39,40) / (39,41) | R-34-T-40 / R-34-T-41; R-31-34-T-41 |
| 16 | body | 1 | c-use đỉnh 40 | R-34-T-40 |
| 17 | body | 1 | c-use đỉnh 41 | R-34-T-40-41; R-34-T-41; R-31-34-T-41 |
| 18 | unit | 2 | p-use (3,4) / (3,5) | 2-3-4 / 2-3-5 |
| 19 | unit | 2 | p-use (5,6) / (5,7) | 2-3-5-6 / 2-3-5-7 |
| 20 | decisionNo | 11 | p-use (12,13) / (12,14) | 11-12-13 / 11-12-14 |
| 21 | decisionNo | 11 | p-use (14,15) / (14,16) | 11-12-14-15 / 11-12-14-16 |
| 22 | decisionNo | 11 | p-use (16,17) / (16,18) | 11-12-14-16-17 / 11-12-14-16-18 |
| 23 | decisionNo | 11 | c-use đỉnh 41 | 11-…-30-34-T-40-41; 11-…-30-34-T-41; 11-…-30-31-34-T-41 |
| 24 | children | 26 | p-use (27,28) / (27,29) | 26-27-28 / 26-27-29 |
| 25 | children | 26 | p-use (31,32) / (31,34) | 26-27-29-30-31-32 / 26-27-29-30-31-34 |
| 26 | children | 26 | c-use đỉnh 32 | 26-27-29-30-31-32 |
| 27 | children | 26 | p-use (39,40) / (39,41) | 26-27-29-30-34-T-40 / 26-27-29-30-34-T-41; 26-27-29-30-31-34-T-41 |
| 28 | unitIds | 29 | c-use đỉnh 33 | 29-30-31-32-33 |
| 29 | unitIds | 29 | c-use đỉnh 34 | 29-30-34; 29-30-31-34 |
| 30 | unitIds | 29 | c-use đỉnh 37 | 29-30-34-35-37; 29-30-31-34-35-37 |
| 31 | unitIds | 29 | c-use đỉnh 38 | 29-30-34-35-37-38; 29-30-31-34-35-37-38 |
| 32 | unitIds | 33 | c-use đỉnh 33 | 33-31-32-33 |
| 33 | unitIds | 33 | c-use đỉnh 34 | 33-31-34 |
| 34 | unitIds | 33 | c-use đỉnh 37 | 33-31-34-35-37 |
| 35 | unitIds | 33 | c-use đỉnh 38 | 33-31-34-35-37-38 |
| 36 | child | 32 | c-use đỉnh 33 | 32-33 |
| 37 | managers | 34 | p-use (35,36) / (35,37) | 34-35-36 / 34-35-37 |

Chỉ `unitIds` bị gán lại (đỉnh 33), nên đường def-clear của def tại 29 không được đi qua đỉnh 33. Các biến còn lại chỉ gán một lần nên mọi đường đều def-clear. Đặc tả không ràng buộc gì thêm, nhưng có **5 đoạn đường bất khả thi** bị loại khỏi bảng: đi `30 → 31` (Tùy chọn A) rồi lại đi `39 → 40` (không phải Tùy chọn A) là mâu thuẫn. Vì vậy các đường `R-31-34-T-40` (`id`, `body` tới đỉnh 40 và cạnh (39,40)), `R-31-34-T-40-41` (`id`, `body`, `decisionNo` tới đỉnh 41) và `26-…-30-31-34-T-40` (`children` tới cạnh (39,40)) không xuất hiện. Không có bất thường dòng dữ liệu: mọi biến đều được gán trước khi dùng, mọi def đều có ít nhất một use.

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):

- **P1** = 1-2-3-5-7-9-11-12-14-16-18-20-22-24-26-27-29-30-34-35-37-38-39-40-41-42 (giải thể thành công, Tùy chọn B, chuyển đơn vị con)
- **P2** = 1-2-3-4 (không tìm thấy đơn vị)
- **P3** = 1-2-3-5-6 (đơn vị không còn hoạt động)
- **P4** = 1-2-3-5-7-8 (trống Ngày hiệu lực)
- **P5** = 1-2-3-5-7-9-10 (Ngày hiệu lực không hợp lệ)
- **P6** = 1-2-3-5-7-9-11-12-13 (trống Số quyết định)
- **P7** = 1-2-3-5-7-9-11-12-14-15 (Số quyết định có ký tự không hợp lệ)
- **P8** = 1-2-3-5-7-9-11-12-14-16-17 (Số quyết định quá 50 ký tự)
- **P9** = 1-2-3-5-7-9-11-12-14-16-18-19 (trống Ngày quyết định)
- **P10** = 1-2-3-5-7-9-11-12-14-16-18-20-21 (Ngày quyết định không hợp lệ)
- **P11** = 1-2-3-5-7-9-11-12-14-16-18-20-22-23 (chưa đính kèm file)
- **P12** = 1-2-3-5-7-9-11-12-14-16-18-20-22-24-25 (chưa chọn lý do)
- **P13** = 1-2-3-5-7-9-11-12-14-16-18-20-22-24-26-27-28 (Tùy chọn B, chưa chọn đơn vị cha mới)
- **P14** = 1-2-3-5-7-9-11-12-14-16-18-20-22-24-26-27-29-30-34-35-36 (còn chức vụ quản lý)
- **P15** = 1-2-3-5-7-9-11-12-14-16-18-20-22-24-26-27-29-30-31-32-33-31-32-33-31-34-35-37-38-39-41-42 (Tùy chọn A, 2 đơn vị con, vòng lặp chạy 2 lần)
- **P16** = 1-2-3-5-7-9-11-12-14-16-18-20-22-24-26-27-29-30-34-35-37-38-39-41-42 (đơn vị không có đơn vị con)
- **P17** = 1-2-3-5-7-9-11-12-14-16-18-20-22-24-26-27-29-30-31-34-35-37-38-39-41-42 (Tùy chọn A, 0 đơn vị con, vòng lặp chạy 0 lần)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `id` | {P1}: P1 chứa 1-2 (def tại 1 → c-use tại 2). | {P1}: P1 đi tới cả 5 đỉnh c-use 2, 26, 29, 40, 41. | không áp dụng – `id` không có p-use. | {P1, P16, P17}: tới đỉnh 41 có 3 du-path: qua `39-40-41` (P1), qua `30-34 … 39-41` (P16) và qua `30-31-34 … 39-41` (P17). |
| `body` | {P1}: P1 chứa 1-…-7-9 (tới cạnh (7, 9)). | {P1}: P1 đi tới cả 3 đỉnh c-use 11, 40, 41. | {P1, P4, P5, P9, P10, P11, P12, P13, P17}: P1 phủ các cạnh Sai (7,9), (9,11), (18,20), (20,22), (22,24), (24,26), (27,29), (30,34) và (39,40); P4, P5, P9 … P13 phủ lần lượt (7,8), (9,10), (18,19), (20,21), (22,23), (24,25), (27,28); P17 phủ (30,31) và (39,41). | {P1, P4, P5, P9, P10, P11, P12, P13, P16, P17}: thêm P16 vì cạnh (39,41) và đỉnh 41 có du-path qua `30-34` (P16) khác du-path qua `30-31-34` (P17). |
| `unit` | {P1} (2-3-5). | không áp dụng – chỉ dùng trong điều kiện. | {P1, P2, P3}: (3,5), (5,7) ở P1; (3,4) chỉ có ở P2; (5,6) chỉ có ở P3. | {P1, P2, P3}: mỗi cặp def – use có đúng một du-path. |
| `decisionNo` | {P1} (11-12-14). | {P1}: c-use duy nhất ở đỉnh 41. | {P1, P6, P7, P8}: P6, P7, P8 phủ (12,13), (14,15), (16,17); P1 phủ ba cạnh Sai. | {P1, P6, P7, P8, P16, P17}: tới đỉnh 41 có 3 du-path như `id`. |
| `children` | {P1} (26-27-29). | {P15}: c-use duy nhất ở đỉnh 32 (thân vòng lặp) chỉ có khi chọn Tùy chọn A và có đơn vị con. | {P1, P13, P15}: P13 phủ (27,28); P1 phủ (27,29), (39,40); P15 phủ (31,32), (31,34) và (39,41) (các đường này def-clear vì `children` không bị gán lại). | {P1, P13, P15, P16, P17}: du-path loop-free tới (31,34) là `26-27-29-30-31-34` chỉ có ở P17; tới (39,41) có 2 du-path qua `30-34` (P16) và `30-31-34` (P17). |
| `unitIds` | {P15}: P15 chứa 29-30-31-32-33 (def 29 → c-use 33) và 33-31-34 (def 33 → c-use 34). | {P1, P15}: def 29 tới đỉnh 34, 37, 38 ở P1 và tới đỉnh 33 ở P15; def 33 tới đỉnh 33 (lần lặp thứ 2), 34, 37, 38 ở P15. | không áp dụng – không có p-use. | {P1, P15, P17}: def 29 tới đỉnh 34, 37, 38 còn du-path qua `30-31-34` (vòng lặp 0 lần) chỉ có ở P17; du-path `33-31-32-33` cần ít nhất 2 lần lặp (P15). |
| `child` | {P15} (32-33). | {P15}: c-use duy nhất ở đỉnh 33. | không áp dụng. | {P15}. |
| `managers` | {P1} (34-35-37). | không áp dụng – chỉ dùng trong điều kiện. | {P1, P14}: (35,37) ở P1, (35,36) chỉ có ở P14. | {P1, P14}. |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:* lấy hội điều kiện các cạnh dọc theo từng đường `P1 … P17`, rút gọn sang dạng khẳng định rồi đối chiếu dữ liệu mẫu để chọn nghiệm. Ký hiệu `K` = `unit && unit.status === "active" && body.effectiveOn && isValidDate(body.effectiveOn) && decisionNo && isValidDecisionNo(decisionNo) && decisionNo.length <= 50 && body.decidedOn && isValidDate(body.decidedOn) && body.decisionFile && isValidReason(body.reason)` (mọi trường hợp lệ, điều kiện chung của P1, P13 … P17).

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `K && children.length > 0 && childOption !== "A" && newParentId && managers <= 0` | Khoa Môi trường (2 bộ môn); bộ D, `childOption` = "B", `newParentId` = Khoa Kỹ thuật tài nguyên nước |
| P2 | `!unit` | `id` = "id-khong-ton-tai" |
| P3 | `unit && unit.status !== "active"` | Trung tâm Tin học (`dissolved`) |
| P4 | `unit && active && !body.effectiveOn` | Bộ môn Tin học ứng dụng; `effectiveOn` = "" |
| P5 | `... && body.effectiveOn && !isValidDate(body.effectiveOn)` | `effectiveOn` = "14-02-2026" |
| P6 | `... && isValidDate(body.effectiveOn) && !decisionNo` | `decisionNo` = "   " |
| P7 | `... && decisionNo && !isValidDecisionNo(decisionNo)` | `decisionNo` = "1250/QĐ-ĐHTL#2026" |
| P8 | `... && isValidDecisionNo(decisionNo) && decisionNo.length > 50` | `decisionNo` = nom + `X×26` (51 ký tự) |
| P9 | `... && decisionNo.length <= 50 && !body.decidedOn` | `decidedOn` = "" |
| P10 | `... && body.decidedOn && !isValidDate(body.decidedOn)` | `decidedOn` = "32/01/2026" |
| P11 | `... && isValidDate(body.decidedOn) && !body.decisionFile` | `decisionFile` = `null` |
| P12 | `... && body.decisionFile && !isValidReason(body.reason)` | `reason` = "" |
| P13 | `K && children.length > 0 && childOption !== "A" && !newParentId` | Khoa Môi trường; `childOption` = "B", `newParentId` = "" |
| P14 | `K && ~(children.length > 0 && childOption !== "A" && !newParentId) && childOption !== "A" && managers > 0` | Khoa Lý luận chính trị (không có đơn vị con, có "Trưởng khoa"); bộ D |
| P15 | `K && childOption === "A" && children.length = 2 && managers <= 0` | Khoa Môi trường; `reason` = "Tái cơ cấu", `childOption` = "A" |
| P16 | `K && children.length = 0 && childOption !== "A" && managers <= 0` | Bộ môn Tin học ứng dụng; bộ D |
| P17 | `K && childOption === "A" && children.length = 0 && managers <= 0` | Bộ môn Tin học ứng dụng; bộ D, `childOption` = "A" |

| Mã ca | Đường đi | Đầu vào chính | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
|---|---|---|---|---|---|
| DF1 | P1 | Khoa Môi trường; bộ D, `childOption` = "B", `newParentId` = Khoa Kỹ thuật tài nguyên nước | "Giải thể đơn vị thành công"; 2 bộ môn chuyển sang Khoa Kỹ thuật tài nguyên nước | Đúng như mong đợi | All-defs của `id, body, unit, decisionNo, children, managers` và `unitIds` (def 29); All-c-uses của `id, body, decisionNo`; du-path qua `39-40` |
| DF2 | P2 | `id` = "id-khong-ton-tai" | Lỗi "Không tìm thấy đơn vị tổ chức" | Đúng như mong đợi | p-use (3,4) của `unit` |
| DF3 | P3 | Trung tâm Tin học | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi | p-use (5,6) của `unit` |
| DF4 | P4 | `effectiveOn` = "" | Lỗi "Ngày hiệu lực không được để trống" | Đúng như mong đợi | p-use (7,8) của `body` |
| DF5 | P5 | `effectiveOn` = "14-02-2026" | Lỗi "Ngày hiệu lực không hợp lệ" | Đúng như mong đợi | p-use (9,10) của `body` |
| DF6 | P6 | `decisionNo` = "   " | Lỗi "Số quyết định không được để trống" | Đúng như mong đợi | p-use (12,13) của `decisionNo` |
| DF7 | P7 | `decisionNo` = "1250/QĐ-ĐHTL#2026" | Lỗi "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" | Đúng như mong đợi | p-use (14,15) của `decisionNo` |
| DF8 | P8 | `decisionNo` 51 ký tự | Lỗi "Số quyết định không được vượt quá 50 ký tự" | Đúng như mong đợi | p-use (16,17) của `decisionNo` |
| DF9 | P9 | `decidedOn` = "" | Lỗi "Ngày quyết định không được để trống" | Đúng như mong đợi | p-use (18,19) của `body` |
| DF10 | P10 | `decidedOn` = "32/01/2026" | Lỗi "Ngày quyết định không hợp lệ" | Đúng như mong đợi | p-use (20,21) của `body` |
| DF11 | P11 | `decisionFile` = `null` | Lỗi "Vui lòng đính kèm file quyết định" | Đúng như mong đợi | p-use (22,23) của `body` |
| DF12 | P12 | `reason` = "" | Lỗi "Vui lòng chọn lý do giải thể" | Đúng như mong đợi | p-use (24,25) của `body` |
| DF13 | P13 | Khoa Môi trường; `childOption` = "B", `newParentId` = "" | Lỗi "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể." | Đúng như mong đợi | p-use (27,28) của `body`, `children` |
| DF14 | P14 | Khoa Lý luận chính trị; bộ D | Lỗi "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể." | Đúng như mong đợi | p-use (35,36) của `managers` |
| DF15 | P15 | Khoa Môi trường; `reason` = "Tái cơ cấu", `childOption` = "A" | "Giải thể đơn vị thành công"; khoa và 2 bộ môn → `"dissolved"` | Đúng như mong đợi | All-defs của `child`, `unitIds` (def 33); c-use đỉnh 32 của `children`, đỉnh 33 của `child`; p-use (31,32) của `children`; du-path `29-…-33`, `33-31-32-33`, `33-31-34/37/38` của `unitIds` |
| DF16 | P16 | Bộ môn Tin học ứng dụng; bộ D | "Giải thể đơn vị thành công" | Đúng như mong đợi | du-path qua `30-34 … 39-41` của `id, body, decisionNo, children` |
| DF17 | P17 | Bộ môn Tin học ứng dụng; bộ D, `childOption` = "A" | "Giải thể đơn vị thành công" | Đúng như mong đợi | p-use (30,31) của `body`; du-path loop-free `26-…-31-34` của `children`; du-path qua `30-31-34` của `id, body, decisionNo, children, unitIds` (def 29) |

*Kết luận dòng dữ liệu:* bộ 17 ca **{DF1 … DF17}** (trùng `Tc1 … Tc17`) đạt **All-du-paths** cho cả 8 biến, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.12: SÁP NHẬP ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Hàm được phân tích (mã đầy đủ theo đặc tả UC 1.12):* `mergeOrgUnit(id, body)` – kiểm tra trạng thái đơn vị cần sáp nhập (`RB1`, `RB7`), lần lượt kiểm tra `X2 → X7` và báo lỗi ở trường sai đầu tiên (`RB3`), kiểm tra lại Đơn vị nhận phía máy chủ (`X7`, `RB7`), kiểm tra chức vụ quản lý (`RB4`), sau đó chuyển từng nhân sự và các đơn vị con sang Đơn vị nhận (`RB5`), đổi trạng thái đơn vị thành "Sáp nhập" và ghi lịch sử (mục d của Đặc tả). Điểm cuối API tham chiếu: `POST /api/org-units/:id/merge`

**a) Mã nguồn và đánh số câu lệnh**

```ts
async function mergeOrgUnit(id, body) {
  const unit = await db.findUnit(id);                                    // 1
  if (!unit || unit.status !== "active")                                 // 2
    throw new Error("Đơn vị này không còn hoạt động");                   // 3
  if (!body.effectiveOn)                                                 // 4
    throw new Error("Ngày hiệu lực không được để trống");                // 5
  if (!isValidDate(body.effectiveOn))                                    // 6
    throw new Error("Ngày hiệu lực không hợp lệ");                       // 7
  const decisionNo = body.decisionNo.trim();                             // 8
  if (!decisionNo)                                                       // 9
    throw new Error("Số quyết định không được để trống");                // 10
  if (!isValidDecisionNo(decisionNo))                                    // 11
    throw new Error("Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"); // 12
  if (decisionNo.length > 50)                                            // 13
    throw new Error("Số quyết định không được vượt quá 50 ký tự");       // 14
  if (!body.decisionDate)                                                // 15
    throw new Error("Ngày quyết định không được để trống");              // 16
  if (!isValidDate(body.decisionDate))                                   // 17
    throw new Error("Ngày quyết định không hợp lệ");                     // 18
  if (!body.decisionFile)                                                // 19
    throw new Error("Vui lòng đính kèm file quyết định");                // 20
  if (!isMergeReason(body.reason))                                       // 21
    throw new Error("Vui lòng chọn lý do sáp nhập");                     // 22
  if (!body.targetId)                                                    // 23
    throw new Error("Đơn vị nhận sáp nhập không được để trống");         // 24
  const target = await db.findUnit(body.targetId);                       // 25
  const subtreeIds = await db.findSubtreeIds(id);                        // 26
  if (!target || target.status !== "active" || target.isLeaf || target.id === id || subtreeIds.includes(target.id)) // 27
    throw new Error("Đơn vị nhận sáp nhập không hợp lệ");                // 28
  const hasManager = await db.hasActiveManager(id);                      // 29
  if (hasManager)                                                        // 30
    throw new Error("Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập."); // 31
  const employees = await db.findEmployees(id);                          // 32
  for (const emp of employees) {                                         // 33
    await db.moveEmployee(emp.id, target.id);                            // 34
  }
  await db.moveChildren(id, target.id);                                  // 35
  await db.updateStatus(id, "merged");                                   // 36
  await db.insertHistory(id, "MERGE", { targetId: target.id, decisionNo, decisionDate: body.decisionDate, effectiveOn: body.effectiveOn }); // 37
  return { moved: employees.length, message: "Sáp nhập thành công" };    // 38
}
```

*Ghi chú:* `body` gồm `effectiveOn` (X2), `decisionNo` (X3), `decisionDate` (X4), `decisionFile` (X5), `reason` (X6), `targetId` (X7); trường bỏ trống từ biểu mẫu được truyền dạng chuỗi `""`. Hai trường ngày được truyền **nguyên dạng `dd/mm/yyyy`** của biểu mẫu (không chuẩn hóa trước) để hàm tự phát hiện vùng sai định dạng `X2-N2`, `X4-N2`. `isValidDate` (đúng mẫu `dd/mm/yyyy` và là ngày có thật trên lịch), `isValidDecisionNo` (chỉ chữ cái kể cả có dấu, chữ số, `/`, `-`) và `isMergeReason` (một trong `Sáp nhập`, `Tái cơ cấu`, `Khác`) là hàm xử lý thuần; `db.findSubtreeIds(id)` trả về mã mọi đơn vị trực thuộc (mọi cấp) của `id`, `db.insertHistory(unitId, action, detail)` ghi 1 dòng lịch sử (dùng chung với UC 1.8, UC 1.12 truyền thêm `detail` là thông tin quyết định), `db.hasActiveManager(id)` cho biết đơn vị còn nhân sự giữ chức vụ quản lý, `db.findEmployees(id)` trả về nhân sự **trực tiếp** của đơn vị; thuộc tính `isLeaf` đánh dấu loại "đơn vị nút". Mỗi lời gọi là 1 câu lệnh. Thao tác nhấn "Hủy" (`RB2`) và việc vô hiệu hóa chức năng ngay khi chọn đơn vị (`RB1`) xử lý trên giao diện trước khi gọi hàm. Tiền đề dữ liệu mẫu (đồng bộ với "CSDL có sẵn" của bảng ca hộp đen): **bộ D** = Ngày hiệu lực `14/02/2026`, Số quyết định `2150/QĐ-ĐHTL-TCCB-SN-2026` (25 ký tự), Ngày quyết định `16/01/2026`, File `QD_2150_SapNhap.pdf`, Lý do `Sáp nhập`, Đơn vị nhận Phòng Hành chính; Phòng Thiết bị đang hoạt động, 2 nhân sự `CB2026011`, `CB2026013`, không có đơn vị con; Khoa Cơ khí đang hoạt động, không có nhân sự trực tiếp, 2 đơn vị con Bộ môn Kỹ thuật cơ khí, Bộ môn Ô tô; Phòng Hành chính, Khoa Điện - Điện tử đang hoạt động; Phòng Đào tạo còn "Trưởng phòng"; Trung tâm Tin học đã giải thể (`dissolved`); Phòng thí nghiệm Phần mềm là đơn vị nút. Ký hiệu `X×n` là chuỗi gồm n chữ `X`.

*Đối chiếu mã nguồn với đặc tả (`RB1–RB8` và `X1–X7`):*
- `RB1`, `RB7` *(câu 1–3 – trạng thái `X1`)*: lấy đơn vị (`1`); đơn vị không tồn tại hoặc không "Đang hoạt động" (đã giải thể / sáp nhập) báo "Đơn vị này không còn hoạt động" (`2–3`) trước mọi kiểm tra khác. Trên giao diện chức năng đã bị vô hiệu hóa; máy chủ kiểm tra lại theo `RB7`.
- `RB2` *(Nút "Hủy")*: xử lý trên giao diện, không gọi `mergeOrgUnit`.
- `RB3` *(câu 4–24 – `X2 → X7`, trường sai đầu tiên)*: `X2` trống (`4–5`), sai định dạng hoặc ngày không có thật (`6–7`, cùng thông báo như Đặc tả); `X3` bỏ khoảng trắng đầu/cuối (`8`) rồi kiểm tra theo đúng thứ tự `C1 → C2 → C3` của bảng quyết định `X3`: trống (`9–10`), ký tự không hợp lệ (`11–12`), dài hơn 50 ký tự (`13–14`); `X4` như `X2` (`15–18`); `X5` (`19–20`); `X6` (`21–22`); `X7` trống (`23–24`). Gặp lỗi đầu tiên thì `throw` và dừng, nên hai trường sai cùng lúc chỉ báo trường đứng trước (ca TC_UC1.12_41).
- `X7`, `RB7` *(câu 25–28 – Đơn vị nhận phía máy chủ)*: lấy Đơn vị nhận (`25`) và cây con của đơn vị cần sáp nhập (`26`); câu `27` gộp 5 ràng buộc của `X7` theo thứ tự Đặc tả: không tồn tại, không "Đang hoạt động", là đơn vị nút, là chính đơn vị, là đơn vị trực thuộc – vi phạm bất kỳ ràng buộc nào đều báo chung "Đơn vị nhận sáp nhập không hợp lệ" (`28`). Trên giao diện các đơn vị này đã bị lọc khỏi danh sách (TC_UC1.12_18–20, 36).
- `RB4` *(câu 29–31 – `X1` ↔ CSDL)*: chỉ khi mọi trường hợp lệ mới tra chức vụ quản lý (`29`); còn chức vụ quản lý thì báo yêu cầu bãi nhiệm (`30–31`).
- `RB5`, `RB7` *(câu 32–35 – chuyển nhân sự và đơn vị con)*: lấy nhân sự trực tiếp (`32`), vòng lặp chuyển **từng** nhân sự sang Đơn vị nhận (`33–34`; `moveEmployee` chỉ đổi đơn vị công tác, giữ nguyên hợp đồng và "Đang công tác"); chuyển mọi đơn vị con sang Đơn vị nhận (`35`). Nhân sự của đơn vị con không thuộc `employees` nên vẫn ở đơn vị con.
- Mục d của Đặc tả, `RB7` *(câu 36–38)*: đổi trạng thái thành `merged` – "Sáp nhập" (`36`), ghi 1 dòng lịch sử `MERGE` gồm Đơn vị nhận, Số QĐ đã bỏ khoảng trắng, Ngày QĐ, Ngày hiệu lực (`37`), trả về số nhân sự đã chuyển và "Sáp nhập thành công" (`38`).
- `RB6` *(thứ tự hai ngày)*: theo giả định của Đặc tả, hệ thống không kiểm tra nên mã không có câu lệnh tương ứng. `RB8` *(cập nhật trong một lần lưu)*: do giao dịch CSDL đảm nhiệm, nằm ngoài đơn vị.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

Hàm gồm 38 câu lệnh, gộp các khối tuần tự (`25,26` và `35..38`) cùng 14 điểm quyết định (`2, 4, 6, 9, 11, 13, 15, 17, 19, 21, 23, 27, 30, 33`) ứng với 28 nhánh Đúng/Sai; điểm `33` là điều kiện lặp của `for … of` (còn / hết nhân sự), thân vòng lặp `34` quay về `33`. 13 lệnh `throw` và khối `return` đều nối về đỉnh `end`.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|"Đ: không có / không hoạt động"| n3[3]
    n2 -->|"S: đang hoạt động"| n4{4}
    n4 -->|"Đ: trống ngày HL"| n5[5]
    n4 -->|"S: có ngày HL"| n6{6}
    n6 -->|"Đ: ngày HL sai"| n7[7]
    n6 -->|"S: ngày HL hợp lệ"| n8[8]
    n8 --> n9{9}
    n9 -->|"Đ: trống số QĐ"| n10[10]
    n9 -->|"S: có số QĐ"| n11{11}
    n11 -->|"Đ: ký tự sai"| n12[12]
    n11 -->|"S: ký tự hợp lệ"| n13{13}
    n13 -->|"Đ: > 50 ký tự"| n14[14]
    n13 -->|"S: <= 50 ký tự"| n15{15}
    n15 -->|"Đ: trống ngày QĐ"| n16[16]
    n15 -->|"S: có ngày QĐ"| n17{17}
    n17 -->|"Đ: ngày QĐ sai"| n18[18]
    n17 -->|"S: ngày QĐ hợp lệ"| n19{19}
    n19 -->|"Đ: chưa có file"| n20[20]
    n19 -->|"S: có file"| n21{21}
    n21 -->|"Đ: chưa chọn lý do"| n22[22]
    n21 -->|"S: lý do hợp lệ"| n23{23}
    n23 -->|"Đ: trống ĐV nhận"| n24[24]
    n23 -->|"S: có ĐV nhận"| n2526["25,26"]
    n2526 --> n27{27}
    n27 -->|"Đ: ĐV nhận không hợp lệ"| n28[28]
    n27 -->|"S: ĐV nhận hợp lệ"| n29[29]
    n29 --> n30{30}
    n30 -->|"Đ: còn chức vụ QL"| n31[31]
    n30 -->|"S: không còn chức vụ QL"| n32[32]
    n32 --> n33{33}
    n33 -->|"Đ: còn nhân sự"| n34[34]
    n34 --> n33
    n33 -->|"S: hết nhân sự"| n3538["35..38"]
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n10 --> E
    n12 --> E
    n14 --> E
    n16 --> E
    n18 --> E
    n20 --> E
    n22 --> E
    n24 --> E
    n28 --> E
    n31 --> E
    n3538 --> E
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* 13 lệnh `throw` (`3, 5, 7, 10, 12, 14, 16, 18, 20, 22, 24, 28, 31`) nằm trên 13 nhánh thoát khác nhau, mỗi lệnh cần một đường riêng (`Tc2 … Tc14`); câu `34` nằm trong thân vòng lặp nên đường thành công `Tc1` phải dùng đơn vị có ít nhất 1 nhân sự (Phòng Thiết bị, 2 nhân sự). Câu `28` gom 5 ràng buộc của `X7`; ở C1 chỉ cần một đơn vị nhận không hợp lệ (đã giải thể, TC_UC1.12_18). Bộ 14 đường `Tc1 … Tc14` thực thi hết 38 câu lệnh.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25,26 → 27 → 29 → 30 → 32 → 33 → 34 → 33 → 34 → 33 → 35..38 → end | `id` = Phòng Thiết bị (2 nhân sự `CB2026011`, `CB2026013`), `body` = bộ D | `{ moved: 2, message: "Sáp nhập thành công" }`; 2 nhân sự chuyển sang Phòng Hành chính; chuyển đơn vị con, trạng thái `merged`, ghi lịch sử Số QĐ, Ngày QĐ, Ngày hiệu lực | Đúng như mong đợi |
| Tc2 | start → 1 → 2 → 3 → end | `id` = Trung tâm Tin học (`dissolved`), `body` = bộ D | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| Tc3 | start → 1 → 2 → 4 → 5 → end | `id` = Phòng Thiết bị, bộ D với `effectiveOn` = `""` | Lỗi "Ngày hiệu lực không được để trống" | Đúng như mong đợi |
| Tc4 | start → 1 → 2 → 4 → 6 → 7 → end | Phòng Thiết bị, `effectiveOn` = `"14-02-2026"` | Lỗi "Ngày hiệu lực không hợp lệ" | Đúng như mong đợi |
| Tc5 | start → 1 → 2 → 4 → 6 → 8 → 9 → 10 → end | Phòng Thiết bị, `decisionNo` = `""` | Lỗi "Số quyết định không được để trống" | Đúng như mong đợi |
| Tc6 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → end | Phòng Thiết bị, `decisionNo` = `"2150/QĐ-ĐHTL@2026"` | Lỗi "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" | Đúng như mong đợi |
| Tc7 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 14 → end | Phòng Thiết bị, `decisionNo` = `"2150/QĐ-ĐHTL-TCCB-SN-2026"` + `X×26` (51 ký tự) | Lỗi "Số quyết định không được vượt quá 50 ký tự" | Đúng như mong đợi |
| Tc8 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 16 → end | Phòng Thiết bị, `decisionDate` = `""` | Lỗi "Ngày quyết định không được để trống" | Đúng như mong đợi |
| Tc9 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 18 → end | Phòng Thiết bị, `decisionDate` = `"16-01-2026"` | Lỗi "Ngày quyết định không hợp lệ" | Đúng như mong đợi |
| Tc10 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 20 → end | Phòng Thiết bị, `decisionFile` = `""` | Lỗi "Vui lòng đính kèm file quyết định" | Đúng như mong đợi |
| Tc11 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 22 → end | Phòng Thiết bị, `reason` = `""` | Lỗi "Vui lòng chọn lý do sáp nhập" | Đúng như mong đợi |
| Tc12 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 24 → end | Phòng Thiết bị, `targetId` = `""` | Lỗi "Đơn vị nhận sáp nhập không được để trống" | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25,26 → 27 → 28 → end | Phòng Thiết bị, `targetId` = Trung tâm Tin học (`dissolved`) | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |
| Tc14 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25,26 → 27 → 29 → 30 → 31 → end | `id` = Phòng Đào tạo (còn "Trưởng phòng"), `body` = bộ D | Lỗi "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." | Đúng như mong đợi |

*Kết luận C1:* bộ 14 ca **{Tc1 … Tc14}** phủ 38/38 câu lệnh, đạt **C1 = 100%**.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* 13 điểm quyết định `2 … 30` đều rẽ ra một nhánh thoát riêng ở nhánh Đúng và đi tiếp ở nhánh Sai; điểm lặp `33` được `Tc1` (2 nhân sự) đi qua cả nhánh Đúng (vào thân) và nhánh Sai (thoát vòng lặp). Do đó 14 đường ở C1 đã đi qua đủ 28 nhánh. Để có đủ tập **đường cơ sở** cần thêm `Tc15` – đơn vị không có nhân sự trực tiếp, vòng lặp chạy 0 lần (cạnh `33 → 35..38` đi thẳng từ lần kiểm tra đầu).

| Điểm quyết định | Điều kiện | Đúng | Sai |
|---|---|---|---|
| 2 | `!unit \|\| unit.status !== "active"` | Tc2 | Tc1, Tc3..Tc15 |
| 4 | `!body.effectiveOn` | Tc3 | Tc1, Tc4..Tc15 |
| 6 | `!isValidDate(body.effectiveOn)` | Tc4 | Tc1, Tc5..Tc15 |
| 9 | `!decisionNo` | Tc5 | Tc1, Tc6..Tc15 |
| 11 | `!isValidDecisionNo(decisionNo)` | Tc6 | Tc1, Tc7..Tc15 |
| 13 | `decisionNo.length > 50` | Tc7 | Tc1, Tc8..Tc15 |
| 15 | `!body.decisionDate` | Tc8 | Tc1, Tc9..Tc15 |
| 17 | `!isValidDate(body.decisionDate)` | Tc9 | Tc1, Tc10..Tc15 |
| 19 | `!body.decisionFile` | Tc10 | Tc1, Tc11..Tc15 |
| 21 | `!isMergeReason(body.reason)` | Tc11 | Tc1, Tc12..Tc15 |
| 23 | `!body.targetId` | Tc12 | Tc1, Tc13..Tc15 |
| 27 | `!target \|\| target.status !== "active" \|\| target.isLeaf \|\| target.id === id \|\| subtreeIds.includes(target.id)` | Tc13 | Tc1, Tc14, Tc15 |
| 30 | `hasManager` | Tc14 | Tc1, Tc15 |
| 33 | còn nhân sự chưa chuyển trong `employees` | Tc1 | Tc1, Tc15 |

*Bảng ca kiểm thử C2 (tách riêng cho độ đo phủ nhánh):*

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25,26 → 27 → 29 → 30 → 32 → 33 → 34 → 33 → 34 → 33 → 35..38 → end | `id` = Phòng Thiết bị (2 nhân sự), `body` = bộ D | `{ moved: 2, message: "Sáp nhập thành công" }`; Phòng Thiết bị `merged` | Đúng như mong đợi |
| Tc2 | start → 1 → 2 → 3 → end | `id` = Trung tâm Tin học (`dissolved`), bộ D | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| Tc3 | start → 1 → 2 → 4 → 5 → end | `effectiveOn` = `""` | Lỗi "Ngày hiệu lực không được để trống" | Đúng như mong đợi |
| Tc4 | start → 1 → 2 → 4 → 6 → 7 → end | `effectiveOn` = `"14-02-2026"` | Lỗi "Ngày hiệu lực không hợp lệ" | Đúng như mong đợi |
| Tc5 | start → 1 → 2 → 4 → 6 → 8 → 9 → 10 → end | `decisionNo` = `""` | Lỗi "Số quyết định không được để trống" | Đúng như mong đợi |
| Tc6 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → end | `decisionNo` = `"2150/QĐ-ĐHTL@2026"` | Lỗi "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" | Đúng như mong đợi |
| Tc7 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 14 → end | `decisionNo` = 51 ký tự | Lỗi "Số quyết định không được vượt quá 50 ký tự" | Đúng như mong đợi |
| Tc8 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 16 → end | `decisionDate` = `""` | Lỗi "Ngày quyết định không được để trống" | Đúng như mong đợi |
| Tc9 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 18 → end | `decisionDate` = `"16-01-2026"` | Lỗi "Ngày quyết định không hợp lệ" | Đúng như mong đợi |
| Tc10 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 20 → end | `decisionFile` = `""` | Lỗi "Vui lòng đính kèm file quyết định" | Đúng như mong đợi |
| Tc11 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 22 → end | `reason` = `""` | Lỗi "Vui lòng chọn lý do sáp nhập" | Đúng như mong đợi |
| Tc12 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 24 → end | `targetId` = `""` | Lỗi "Đơn vị nhận sáp nhập không được để trống" | Đúng như mong đợi |
| Tc13 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25,26 → 27 → 28 → end | `targetId` = Trung tâm Tin học (`dissolved`) | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |
| Tc14 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25,26 → 27 → 29 → 30 → 31 → end | `id` = Phòng Đào tạo (còn "Trưởng phòng"), bộ D | Lỗi "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." | Đúng như mong đợi |
| Tc15 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25,26 → 27 → 29 → 30 → 32 → 33 → 35..38 → end | `id` = Khoa Cơ khí (0 nhân sự trực tiếp, 2 đơn vị con), bộ D với `targetId` = Khoa Điện - Điện tử, `reason` = `"Khác"` | `{ moved: 0, message: "Sáp nhập thành công" }`; 2 đơn vị con chuyển sang Khoa Điện - Điện tử; Khoa Cơ khí `merged` | Đúng như mong đợi |

*Độ phức tạp cyclomatic:* N = 36 đỉnh (`start, 1..24, "25,26", 27..34, "35..38", end`), E = 49 cạnh → **V(G) = 49 − 36 + 2 = 15** (= 14 điểm quyết định + 1).

| Đường cơ sở | Đường đi | Cách có được | Cạnh mới | Ca |
|---|---|---|---|---|
| B1 | start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25,26 → 27 → 29 → 30 → 32 → 33 → 35..38 → end | Đường cơ sở ban đầu (thành công, vòng lặp 0 lần) | – | Tc15 |
| B2 | … → 32 → 33 → 34 → 33 → 34 → 33 → 35..38 → end | Lật điểm 33 của B1 (vào thân vòng lặp) | 33→34, 34→33 | Tc1 |
| B3 | start → 1 → 2 → 3 → end | Lật điểm 2 | 2→3, 3→end | Tc2 |
| B4 | start → 1 → 2 → 4 → 5 → end | Lật điểm 4 | 4→5, 5→end | Tc3 |
| B5 | … → 4 → 6 → 7 → end | Lật điểm 6 | 6→7, 7→end | Tc4 |
| B6 | … → 8 → 9 → 10 → end | Lật điểm 9 | 9→10, 10→end | Tc5 |
| B7 | … → 9 → 11 → 12 → end | Lật điểm 11 | 11→12, 12→end | Tc6 |
| B8 | … → 11 → 13 → 14 → end | Lật điểm 13 | 13→14, 14→end | Tc7 |
| B9 | … → 13 → 15 → 16 → end | Lật điểm 15 | 15→16, 16→end | Tc8 |
| B10 | … → 15 → 17 → 18 → end | Lật điểm 17 | 17→18, 18→end | Tc9 |
| B11 | … → 17 → 19 → 20 → end | Lật điểm 19 | 19→20, 20→end | Tc10 |
| B12 | … → 19 → 21 → 22 → end | Lật điểm 21 | 21→22, 22→end | Tc11 |
| B13 | … → 21 → 23 → 24 → end | Lật điểm 23 | 23→24, 24→end | Tc12 |
| B14 | … → 25,26 → 27 → 28 → end | Lật điểm 27 | 27→28, 28→end | Tc13 |
| B15 | … → 27 → 29 → 30 → 31 → end | Lật điểm 30 | 30→31, 31→end | Tc14 |

*Kết luận C2:* bộ 14 ca **{Tc1 … Tc14}** phủ 28/28 nhánh, đạt **C2 = 100%**; thêm `Tc15` được bộ 15 ca **{Tc1 … Tc15}** phủ đủ **V(G) = 15 đường cơ sở** độc lập.

**e) Độ đo C3 – bao phủ điều kiện con**

*Đồ thị dòng điều khiển ứng với C3:* câu 2 tách thành **2a** `!unit`, **2b** `unit.status !== "active"`; câu 27 tách thành **27a** `!target`, **27b** `target.status !== "active"`, **27c** `target.isLeaf`, **27d** `target.id === id`, **27e** `subtreeIds.includes(target.id)`. Cả hai đều là `||`: một điều kiện con Đúng thì nhảy ngay tới lệnh `throw`, các điều kiện con sau không được xét. Toàn hàm có **19 điều kiện con** (2 + 5 + 12 điểm quyết định đơn) ứng với **38 giá trị Đ/S** cần phủ.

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
    n2b -->|S| n4{4}
    n4 -->|Đ| n5[5]
    n4 -->|S| n6{6}
    n6 -->|Đ| n7[7]
    n6 -->|S| n8[8]
    n8 --> n9{9}
    n9 -->|Đ| n10[10]
    n9 -->|S| n11{11}
    n11 -->|Đ| n12[12]
    n11 -->|S| n13{13}
    n13 -->|Đ| n14[14]
    n13 -->|S| n15{15}
    n15 -->|Đ| n16[16]
    n15 -->|S| n17{17}
    n17 -->|Đ| n18[18]
    n17 -->|S| n19{19}
    n19 -->|Đ| n20[20]
    n19 -->|S| n21{21}
    n21 -->|Đ| n22[22]
    n21 -->|S| n23{23}
    n23 -->|Đ| n24[24]
    n23 -->|S| n2526["25,26"]
    n2526 --> n27a{"27a: !target"}
    n27a -->|Đ| n28[28]
    n27a -->|S| n27b{"27b: target.status ≠ active"}
    n27b -->|Đ| n28
    n27b -->|S| n27c{"27c: target.isLeaf"}
    n27c -->|Đ| n28
    n27c -->|S| n27d{"27d: target.id = id"}
    n27d -->|Đ| n28
    n27d -->|S| n27e{"27e: target trong cây con"}
    n27e -->|Đ| n28
    n27e -->|S| n29[29]
    n29 --> n30{30}
    n30 -->|Đ| n31[31]
    n30 -->|S| n32[32]
    n32 --> n33{33}
    n33 -->|Đ| n34[34]
    n34 --> n33
    n33 -->|S| n3538["35..38"]
    n3 --> E(((end)))
    n5 --> E
    n7 --> E
    n10 --> E
    n12 --> E
    n14 --> E
    n16 --> E
    n18 --> E
    n20 --> E
    n22 --> E
    n24 --> E
    n28 --> E
    n31 --> E
    n3538 --> E
```

*Cách sinh ca kiểm thử:* bộ `Tc1 … Tc15` đã cho 12 điều kiện đơn nhận đủ Đ/S; ở câu 2, `Tc2` (đơn vị đã giải thể) cho 2b = Đ, còn 2a = Đ cần thêm `Tc16` (đơn vị không tồn tại); ở câu 27, `Tc13` (Đơn vị nhận đã giải thể) cho 27b = Đ, cần thêm 4 ca để lần lượt 27a, 27c, 27d, 27e = Đ (mỗi ca giữ các điều kiện con đứng trước = Sai): `Tc17` (Đơn vị nhận không tồn tại), `Tc18` (đơn vị nút, TC_UC1.12_19), `Tc19` (chính đơn vị, TC_UC1.12_20), `Tc20` (đơn vị trực thuộc, TC_UC1.12_36). Giá trị Sai của 27a…27e có ở `Tc1`, `Tc14`, `Tc15`.

| Điều kiện con | Biểu thức | Đúng | Sai |
|---|---|---|---|
| 2a | `!unit` | Tc16 | Tc1..Tc15, Tc17..Tc20 |
| 2b | `unit.status !== "active"` | Tc2 | Tc1, Tc3..Tc15, Tc17..Tc20 |
| 4 | `!body.effectiveOn` | Tc3 | Tc1, Tc4..Tc15, Tc17..Tc20 |
| 6 | `!isValidDate(body.effectiveOn)` | Tc4 | Tc1, Tc5..Tc15, Tc17..Tc20 |
| 9 | `!decisionNo` | Tc5 | Tc1, Tc6..Tc15, Tc17..Tc20 |
| 11 | `!isValidDecisionNo(decisionNo)` | Tc6 | Tc1, Tc7..Tc15, Tc17..Tc20 |
| 13 | `decisionNo.length > 50` | Tc7 | Tc1, Tc8..Tc15, Tc17..Tc20 |
| 15 | `!body.decisionDate` | Tc8 | Tc1, Tc9..Tc15, Tc17..Tc20 |
| 17 | `!isValidDate(body.decisionDate)` | Tc9 | Tc1, Tc10..Tc15, Tc17..Tc20 |
| 19 | `!body.decisionFile` | Tc10 | Tc1, Tc11..Tc15, Tc17..Tc20 |
| 21 | `!isMergeReason(body.reason)` | Tc11 | Tc1, Tc12..Tc15, Tc17..Tc20 |
| 23 | `!body.targetId` | Tc12 | Tc1, Tc13..Tc15, Tc17..Tc20 |
| 27a | `!target` | Tc17 | Tc1, Tc13..Tc15, Tc18..Tc20 |
| 27b | `target.status !== "active"` | Tc13 | Tc1, Tc14, Tc15, Tc18..Tc20 |
| 27c | `target.isLeaf` | Tc18 | Tc1, Tc14, Tc15, Tc19, Tc20 |
| 27d | `target.id === id` | Tc19 | Tc1, Tc14, Tc15, Tc20 |
| 27e | `subtreeIds.includes(target.id)` | Tc20 | Tc1, Tc14, Tc15 |
| 30 | `hasManager` | Tc14 | Tc1, Tc15 |
| 33 | còn nhân sự chưa chuyển | Tc1 | Tc1, Tc15 |

*Bảng ca kiểm thử C3* (đường đi trên đồ thị C3; `Tc3 … Tc12`, `Tc14`, `Tc15` giữ đường ở mục d, chỉ thay đỉnh `2` bằng `2a → 2b` và đỉnh `27` bằng `27a → 27b → 27c → 27d → 27e`):

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| Tc1 | start → 1 → 2a → 2b → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25,26 → 27a → 27b → 27c → 27d → 27e → 29 → 30 → 32 → 33 → 34 → 33 → 34 → 33 → 35..38 → end | `id` = Phòng Thiết bị (2 nhân sự), bộ D | `{ moved: 2, message: "Sáp nhập thành công" }` | Đúng như mong đợi |
| Tc2 | start → 1 → 2a → 2b → 3 → end | `id` = Trung tâm Tin học (`dissolved`) | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| Tc13 | start → 1 → 2a → 2b → 4 → … → 23 → 25,26 → 27a → 27b → 28 → end | `targetId` = Trung tâm Tin học (`dissolved`) | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |
| Tc16 | start → 1 → 2a → 3 → end | `id` = `"id-khong-ton-tai"`, bộ D | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi |
| Tc17 | start → 1 → 2a → 2b → 4 → … → 23 → 25,26 → 27a → 28 → end | Phòng Thiết bị, `targetId` = `"id-khong-ton-tai"` | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |
| Tc18 | start → 1 → 2a → 2b → 4 → … → 23 → 25,26 → 27a → 27b → 27c → 28 → end | Phòng Thiết bị, `targetId` = Phòng thí nghiệm Phần mềm (đơn vị nút) | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |
| Tc19 | start → 1 → 2a → 2b → 4 → … → 23 → 25,26 → 27a → 27b → 27c → 27d → 28 → end | Phòng Thiết bị, `targetId` = Phòng Thiết bị (chính nó) | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |
| Tc20 | start → 1 → 2a → 2b → 4 → … → 23 → 25,26 → 27a → 27b → 27c → 27d → 27e → 28 → end | `id` = Khoa Cơ khí, `targetId` = Bộ môn Ô tô (đơn vị trực thuộc) | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi |

(`4 → … → 23` viết tắt đoạn `4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23`.)

*Kết luận C3:* bộ 20 ca **{Tc1 … Tc20}** phủ 38/38 giá trị điều kiện con, đạt **C3 = 100%**.

**f) Kiểm thử vòng lặp (`for` ở câu 33)**

Số lần lặp = số nhân sự **trực tiếp** của đơn vị cần sáp nhập (danh sách do câu 32 trả về). Đặc tả không giới hạn số nhân sự; giả thiết một phòng có tối đa **n = 5** nhân sự, k = 3. Mọi ca dùng `id` = Phòng Thiết bị, `body` = bộ D (Đơn vị nhận Phòng Hành chính), chỉ thay số nhân sự. Đặt **Q** = `start → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 13 → 15 → 17 → 19 → 21 → 23 → 25,26 → 27 → 29 → 30 → 32 → 33`; ký hiệu `(34 → 33)×m` là thân vòng lặp chạy m lần.

| Mã ca | Đường đi (start → end) | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế |
|---|---|---|---|---|
| tcl0 | Q → 35..38 → end | Đơn vị có 0 nhân sự | `{ moved: 0, … }`; `moveEmployee` không được gọi | Đúng như mong đợi |
| tcl1 | Q → 34 → 33 → 35..38 → end | Đơn vị có 1 nhân sự | `{ moved: 1, … }` | Đúng như mong đợi |
| tcl2 | Q → (34 → 33)×2 → 35..38 → end | Đơn vị có 2 nhân sự | `{ moved: 2, … }` | Đúng như mong đợi |
| tclk (k = 3) | Q → (34 → 33)×3 → 35..38 → end | Đơn vị có 3 nhân sự | `{ moved: 3, … }` | Đúng như mong đợi |
| tcl(n−1) | Q → (34 → 33)×4 → 35..38 → end | Đơn vị có 4 nhân sự | `{ moved: 4, … }` | Đúng như mong đợi |
| tcln | Q → (34 → 33)×5 → 35..38 → end | Đơn vị có 5 nhân sự | `{ moved: 5, … }` | Đúng như mong đợi |
| tcl(n+1) | Q → (34 → 33)×6 → 35..38 → end | Đơn vị có 6 nhân sự | `{ moved: 6, … }` (mã không giới hạn số nhân sự) | Đúng như mong đợi |

*Kết luận vòng lặp:* bộ 7 ca **{tcl0 … tcl(n+1)}** phủ đủ 0, 1, 2, 3, 4, 5, 6 lần lặp; mỗi ca nhân sự thứ i được chuyển sang Phòng Hành chính đúng một lần, theo đúng thứ tự trong danh sách.

**g) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu:* tách từng câu lệnh thành 1 đỉnh (không gộp như CFG) và thêm đỉnh `1` làm `def` của hai tham số `id`, `body`; vòng `for (const emp of employees)` được hiểu như `while (còn nhân sự chưa duyệt) { emp = nhân sự tiếp theo; thân vòng lặp }` nên câu 33 tách thành đỉnh `34` (điều kiện lặp, Null) và đỉnh `35` (phép gán ngầm `emp`). Như vậy đỉnh `2 … 33` ứng với câu `1 … 32`, đỉnh `36 … 40` ứng với câu `34 … 38`; tổng cộng **40 đỉnh**. Các đỉnh `if` là đỉnh `Null` (`def = {}`, `c-use = {}`), biến điều kiện đặt ở `p-use` của hai cạnh ra. Đỉnh kết thúc là 4, 6, 8, 11, 13, 15, 17, 19, 21, 23, 25, 29, 32 (`throw`) và 40 (`return`). Các biến đối tượng / mảng (`body`, `unit`, `target`, `subtreeIds`, `employees`, `emp`) được xem như một biến đơn.

| Đỉnh | Câu lệnh (số ở mục a) |
| :---: | :--- |
| 1 | `id`, `body` – def tham số |
| 2 | `const unit = await db.findUnit(id)` (câu 1) |
| 3 | `if (!unit \|\| unit.status !== "active")` (câu 2) |
| 4 | `throw new Error("Đơn vị này không còn hoạt động")` (câu 3) |
| 5 | `if (!body.effectiveOn)` (câu 4) |
| 6 | `throw ...` (câu 5) |
| 7 | `if (!isValidDate(body.effectiveOn))` (câu 6) |
| 8 | `throw ...` (câu 7) |
| 9 | `const decisionNo = body.decisionNo.trim()` (câu 8) |
| 10 | `if (!decisionNo)` (câu 9) |
| 11 | `throw ...` (câu 10) |
| 12 | `if (!isValidDecisionNo(decisionNo))` (câu 11) |
| 13 | `throw ...` (câu 12) |
| 14 | `if (decisionNo.length > 50)` (câu 13) |
| 15 | `throw ...` (câu 14) |
| 16 | `if (!body.decisionDate)` (câu 15) |
| 17 | `throw ...` (câu 16) |
| 18 | `if (!isValidDate(body.decisionDate))` (câu 17) |
| 19 | `throw ...` (câu 18) |
| 20 | `if (!body.decisionFile)` (câu 19) |
| 21 | `throw ...` (câu 20) |
| 22 | `if (!isMergeReason(body.reason))` (câu 21) |
| 23 | `throw ...` (câu 22) |
| 24 | `if (!body.targetId)` (câu 23) |
| 25 | `throw ...` (câu 24) |
| 26 | `const target = await db.findUnit(body.targetId)` (câu 25) |
| 27 | `const subtreeIds = await db.findSubtreeIds(id)` (câu 26) |
| 28 | `if (!target \|\| … \|\| subtreeIds.includes(target.id))` (câu 27) |
| 29 | `throw new Error("Đơn vị nhận sáp nhập không hợp lệ")` (câu 28) |
| 30 | `const hasManager = await db.hasActiveManager(id)` (câu 29) |
| 31 | `if (hasManager)` (câu 30) |
| 32 | `throw ...` (câu 31) |
| 33 | `const employees = await db.findEmployees(id)` (câu 32) |
| 34 | điều kiện lặp `for … of employees`: còn nhân sự chưa duyệt (câu 33) |
| 35 | `emp` = nhân sự tiếp theo của `employees` (câu 33, phép gán ngầm) |
| 36 | `await db.moveEmployee(emp.id, target.id)` (câu 34) |
| 37 | `await db.moveChildren(id, target.id)` (câu 35) |
| 38 | `await db.updateStatus(id, "merged")` (câu 36) |
| 39 | `await db.insertHistory(id, "MERGE", { targetId: target.id, decisionNo, decisionDate: body.decisionDate, effectiveOn: body.effectiveOn })` (câu 37) |
| 40 | `return { moved: employees.length, message: "Sáp nhập thành công" }` (câu 38) |

```mermaid
flowchart TD
    n1["1: id, body"] --> n2["2: unit = findUnit(id)"]
    n2 --> n3{"3: Null"}
    n3 -->|"!unit OR status ≠ active"| n4(["4: throw"])
    n3 -->|"~(...)"| n5{"5: Null"}
    n5 -->|"!body.effectiveOn"| n6(["6: throw"])
    n5 -->|"body.effectiveOn"| n7{"7: Null"}
    n7 -->|"!isValidDate(effectiveOn)"| n8(["8: throw"])
    n7 -->|"isValidDate(effectiveOn)"| n9["9: decisionNo = body.decisionNo.trim()"]
    n9 --> n10{"10: Null"}
    n10 -->|"!decisionNo"| n11(["11: throw"])
    n10 -->|"decisionNo"| n12{"12: Null"}
    n12 -->|"!isValidDecisionNo"| n13(["13: throw"])
    n12 -->|"isValidDecisionNo"| n14{"14: Null"}
    n14 -->|"length > 50"| n15(["15: throw"])
    n14 -->|"length <= 50"| n16{"16: Null"}
    n16 -->|"!body.decisionDate"| n17(["17: throw"])
    n16 -->|"body.decisionDate"| n18{"18: Null"}
    n18 -->|"!isValidDate(decisionDate)"| n19(["19: throw"])
    n18 -->|"isValidDate(decisionDate)"| n20{"20: Null"}
    n20 -->|"!body.decisionFile"| n21(["21: throw"])
    n20 -->|"body.decisionFile"| n22{"22: Null"}
    n22 -->|"!isMergeReason"| n23(["23: throw"])
    n22 -->|"isMergeReason"| n24{"24: Null"}
    n24 -->|"!body.targetId"| n25(["25: throw"])
    n24 -->|"body.targetId"| n26["26: target = findUnit(body.targetId)"]
    n26 --> n27["27: subtreeIds = findSubtreeIds(id)"]
    n27 --> n28{"28: Null"}
    n28 -->|"ĐV nhận không hợp lệ"| n29(["29: throw"])
    n28 -->|"~(ĐV nhận không hợp lệ)"| n30["30: hasManager = hasActiveManager(id)"]
    n30 --> n31{"31: Null"}
    n31 -->|"hasManager"| n32(["32: throw"])
    n31 -->|"~hasManager"| n33["33: employees = findEmployees(id)"]
    n33 --> n34{"34: Null"}
    n34 -->|"còn nhân sự"| n35["35: emp = nhân sự tiếp theo"]
    n35 --> n36["36: moveEmployee(emp.id, target.id)"]
    n36 --> n34
    n34 -->|"~(còn nhân sự)"| n37["37: moveChildren(id, target.id)"]
    n37 --> n38["38: updateStatus(id, merged)"]
    n38 --> n39["39: insertHistory(id, MERGE, ...)"]
    n39 --> n40(["40: return"])
```

*Bảng 1 – def và c-use của các đỉnh:*

| Đỉnh i | def(i) | c-use(i) |
| :---: | :--- | :--- |
| 1 | {id, body} | {} |
| 2 | {unit} | {id} |
| 9 | {decisionNo} | {body} |
| 26 | {target} | {body} |
| 27 | {subtreeIds} | {id} |
| 30 | {hasManager} | {id} |
| 33 | {employees} | {id} |
| 35 | {emp} | {employees} |
| 36 | {} | {emp, target} |
| 37 | {} | {id, target} |
| 38 | {} | {id} |
| 39 | {} | {id, target, decisionNo, body} |
| 40 | {} | {employees} |
| 3..8, 10..25, 28, 29, 31, 32, 34 | {} | {} |

*Bảng 2 – điều kiện và p-use của các cạnh* (các cạnh `(1,2)`, `(2,3)`, `(9,10)`, `(26,27)`, `(27,28)`, `(30,31)`, `(33,34)`, `(35,36)`, `(36,34)`, `(37,38)`, `(38,39)`, `(39,40)` là `True`, p-use = {}):

| Cạnh (i, j) | Điều kiện | p-use(i, j) |
| :---: | :--- | :--- |
| (3, 4) / (3, 5) | `!unit \|\| unit.status !== "active"` / `~(…)` | {unit} |
| (5, 6) / (5, 7) | `!body.effectiveOn` / `~(!body.effectiveOn)` | {body} |
| (7, 8) / (7, 9) | `!isValidDate(body.effectiveOn)` / `~(…)` | {body} |
| (10, 11) / (10, 12) | `!decisionNo` / `~(!decisionNo)` | {decisionNo} |
| (12, 13) / (12, 14) | `!isValidDecisionNo(decisionNo)` / `~(…)` | {decisionNo} |
| (14, 15) / (14, 16) | `decisionNo.length > 50` / `~(…)` | {decisionNo} |
| (16, 17) / (16, 18) | `!body.decisionDate` / `~(…)` | {body} |
| (18, 19) / (18, 20) | `!isValidDate(body.decisionDate)` / `~(…)` | {body} |
| (20, 21) / (20, 22) | `!body.decisionFile` / `~(…)` | {body} |
| (22, 23) / (22, 24) | `!isMergeReason(body.reason)` / `~(…)` | {body} |
| (24, 25) / (24, 26) | `!body.targetId` / `~(!body.targetId)` | {body} |
| (28, 29) / (28, 30) | `!target \|\| target.status !== "active" \|\| target.isLeaf \|\| target.id === id \|\| subtreeIds.includes(target.id)` / `~(…)` | {target, id, subtreeIds} |
| (31, 32) / (31, 33) | `hasManager` / `~hasManager` | {hasManager} |
| (34, 35) / (34, 37) | còn nhân sự chưa duyệt trong `employees` / `~(…)` | {employees} |

*Các biến:* hàm có **9 biến** – hai tham số `id`, `body` (1) và bảy biến cục bộ `unit` (2), `decisionNo` (9), `target` (26), `subtreeIds` (27), `hasManager` (30), `employees` (33), `emp` (35).

*Các cặp def – use và du-path theo từng biến* (du-path tới c-use là simple path, du-path tới p-use là loop-free path rồi đi qua cạnh p-use):

| # | Biến | Def tại | Use | Du-path |
| :---: | :--- | :---: | :--- | :--- |
| 1 | `id` | 1 | c-use đỉnh 2 | 1-2 |
| 2 | `id` | 1 | c-use đỉnh 27 | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27 |
| 3 | `id` | 1 | p-use (28,29) / (28,30) | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27-28-29 / 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27-28-30 |
| 4 | `id` | 1 | c-use đỉnh 30 | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27-28-30 |
| 5 | `id` | 1 | c-use đỉnh 33 | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27-28-30-31-33 |
| 6 | `id` | 1 | c-use đỉnh 37 | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27-28-30-31-33-34-37 |
| 7 | `id` | 1 | c-use đỉnh 38 | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27-28-30-31-33-34-37-38 |
| 8 | `id` | 1 | c-use đỉnh 39 | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27-28-30-31-33-34-37-38-39 |
| 9 | `body` | 1 | p-use (5,6) / (5,7) | 1-2-3-5-6 / 1-2-3-5-7 |
| 10 | `body` | 1 | p-use (7,8) / (7,9) | 1-2-3-5-7-8 / 1-2-3-5-7-9 |
| 11 | `body` | 1 | c-use đỉnh 9 | 1-2-3-5-7-9 |
| 12 | `body` | 1 | p-use (16,17) / (16,18) | 1-2-3-5-7-9-10-12-14-16-17 / 1-2-3-5-7-9-10-12-14-16-18 |
| 13 | `body` | 1 | p-use (18,19) / (18,20) | 1-2-3-5-7-9-10-12-14-16-18-19 / 1-2-3-5-7-9-10-12-14-16-18-20 |
| 14 | `body` | 1 | p-use (20,21) / (20,22) | 1-2-3-5-7-9-10-12-14-16-18-20-21 / 1-2-3-5-7-9-10-12-14-16-18-20-22 |
| 15 | `body` | 1 | p-use (22,23) / (22,24) | 1-2-3-5-7-9-10-12-14-16-18-20-22-23 / 1-2-3-5-7-9-10-12-14-16-18-20-22-24 |
| 16 | `body` | 1 | p-use (24,25) / (24,26) | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-25 / 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26 |
| 17 | `body` | 1 | c-use đỉnh 26 | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26 |
| 18 | `body` | 1 | c-use đỉnh 39 | 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27-28-30-31-33-34-37-38-39 |
| 19 | `unit` | 2 | p-use (3,4) / (3,5) | 2-3-4 / 2-3-5 |
| 20 | `decisionNo` | 9 | p-use (10,11) / (10,12) | 9-10-11 / 9-10-12 |
| 21 | `decisionNo` | 9 | p-use (12,13) / (12,14) | 9-10-12-13 / 9-10-12-14 |
| 22 | `decisionNo` | 9 | p-use (14,15) / (14,16) | 9-10-12-14-15 / 9-10-12-14-16 |
| 23 | `decisionNo` | 9 | c-use đỉnh 39 | 9-10-12-14-16-18-20-22-24-26-27-28-30-31-33-34-37-38-39 |
| 24 | `target` | 26 | p-use (28,29) / (28,30) | 26-27-28-29 / 26-27-28-30 |
| 25 | `target` | 26 | c-use đỉnh 36 | 26-27-28-30-31-33-34-35-36 |
| 26 | `target` | 26 | c-use đỉnh 37 | 26-27-28-30-31-33-34-37 |
| 27 | `target` | 26 | c-use đỉnh 39 | 26-27-28-30-31-33-34-37-38-39 |
| 28 | `subtreeIds` | 27 | p-use (28,29) / (28,30) | 27-28-29 / 27-28-30 |
| 29 | `hasManager` | 30 | p-use (31,32) / (31,33) | 30-31-32 / 30-31-33 |
| 30 | `employees` | 33 | p-use (34,35) / (34,37) | 33-34-35 / 33-34-37 |
| 31 | `employees` | 33 | c-use đỉnh 35 | 33-34-35 |
| 32 | `employees` | 33 | c-use đỉnh 40 | 33-34-37-38-39-40 |
| 33 | `emp` | 35 | c-use đỉnh 36 | 35-36 |

*Kiểm tra def-clear và bất thường:* `id`, `body`, `unit`, `decisionNo`, `target`, `subtreeIds`, `hasManager`, `employees` chỉ được gán một lần nên mọi đường từ def tới use đều def-clear, kể cả đường đi qua vòng lặp (ví dụ 33-34-35-36-34-37-38-39-40 vẫn def-clear với `employees`). `emp` được gán lại ở đỉnh 35 mỗi vòng, nhưng giữa hai lần gán luôn có c-use ở đỉnh 36 (chuỗi d – r – d), nên không có bất thường "gán rồi gán tiếp"; du-path 35-36 là def-clear. Không biến nào được dùng trước khi gán, không def nào không có use → không có bất thường dòng dữ liệu. Mọi du-path tới c-use ở đỉnh 37, 38, 39, 40 và p-use (34,37) đi thẳng `34 → 37` (simple path không lặp lại đỉnh 34), nên chỉ được phủ bởi đường có vòng lặp chạy 0 lần.

*Complete-path* (từ đỉnh 1 tới một đỉnh kết thúc):
- **P1** = 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27-28-30-31-33-34-35-36-34-35-36-34-37-38-39-40 (sáp nhập đơn vị có 2 nhân sự, vòng lặp chạy 2 lần)
- **P2** = 1-2-3-4 (đơn vị không hoạt động)
- **P3** = 1-2-3-5-6 (trống Ngày hiệu lực)
- **P4** = 1-2-3-5-7-8 (Ngày hiệu lực không hợp lệ)
- **P5** = 1-2-3-5-7-9-10-11 (trống Số quyết định)
- **P6** = 1-2-3-5-7-9-10-12-13 (Số quyết định có ký tự không hợp lệ)
- **P7** = 1-2-3-5-7-9-10-12-14-15 (Số quyết định > 50 ký tự)
- **P8** = 1-2-3-5-7-9-10-12-14-16-17 (trống Ngày quyết định)
- **P9** = 1-2-3-5-7-9-10-12-14-16-18-19 (Ngày quyết định không hợp lệ)
- **P10** = 1-2-3-5-7-9-10-12-14-16-18-20-21 (chưa đính kèm file)
- **P11** = 1-2-3-5-7-9-10-12-14-16-18-20-22-23 (chưa chọn lý do)
- **P12** = 1-2-3-5-7-9-10-12-14-16-18-20-22-24-25 (trống Đơn vị nhận)
- **P13** = 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27-28-29 (Đơn vị nhận không hợp lệ)
- **P14** = 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27-28-30-31-32 (còn chức vụ quản lý)
- **P15** = 1-2-3-5-7-9-10-12-14-16-18-20-22-24-26-27-28-30-31-33-34-37-38-39-40 (sáp nhập đơn vị không có nhân sự trực tiếp, vòng lặp chạy 0 lần)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `id` | {P1}: `P1` chứa `1-2` (def tại 1 tới c-use đầu tiên tại 2). | {P1}: `P1` có đường def-clear từ 1 tới đủ 7 c-use tại 2, 27, 30, 33, 37, 38, 39. | {P1, P13}: `P1` phủ `(28,30)`, `(28,29)` chỉ có ở `P13`. | {P1, P13, P15}: 3 du-path tới 37, 38, 39 đi thẳng `34-37` nên chỉ có ở `P15`. |
| `body` | {P1}: `P1` chứa `1-2-3-5-7` tới p-use đầu tiên. | {P1}: `P1` đi qua đủ 3 c-use tại 9, 26, 39. | {P1, P3, P4, P8, P9, P10, P11, P12}: 7 đường lỗi phủ 7 cạnh Đúng `(5,6)`, `(7,8)`, `(16,17)`, `(18,19)`, `(20,21)`, `(22,23)`, `(24,25)`; `P1` phủ 7 cạnh Sai. | {P1, P3, P4, P8, P9, P10, P11, P12, P15}: thêm `P15` cho du-path tới 39 qua `34-37`. |
| `unit` | {P1}: `P1` chứa `2-3-5`. | không áp dụng – không có c-use. | {P1, P2}: `(3,5)` ở `P1`, `(3,4)` chỉ có ở `P2`. | {P1, P2}: đúng 2 du-path `2-3-4`, `2-3-5`. |
| `decisionNo` | {P1}: `P1` chứa `9-10-12`. | {P1}: `P1` có đường def-clear tới c-use duy nhất tại 39. | {P1, P5, P6, P7}: `P5` phủ `(10,11)`, `P6` phủ `(12,13)`, `P7` phủ `(14,15)`, `P1` phủ 3 cạnh Sai. | {P1, P5, P6, P7, P15}: du-path tới 39 chỉ có ở `P15`. |
| `target` | {P1}: `P1` chứa `26-27-28-30`. | {P1}: `P1` đi qua đủ 3 c-use tại 36, 37, 39. | {P1, P13}: `(28,30)` ở `P1`, `(28,29)` ở `P13`. | {P1, P13, P15}: du-path tới 36 có ở `P1`; du-path tới 37, 39 (qua `34-37`) chỉ có ở `P15`. |
| `subtreeIds` | {P1}: `P1` chứa `27-28-30`. | không áp dụng – không có c-use. | {P1, P13} | {P1, P13}: đúng 2 du-path `27-28-29`, `27-28-30`. |
| `hasManager` | {P1}: `P1` chứa `30-31-33`. | không áp dụng – không có c-use. | {P1, P14}: `(31,33)` ở `P1`, `(31,32)` ở `P14`. | {P1, P14} |
| `employees` | {P1}: `P1` chứa `33-34-35`. | {P1}: `P1` chứa `33-34-35` và đường def-clear `33-…-34-37-38-39-40`. | {P1}: `P1` đi qua cả `(34,35)` và `(34,37)`. | {P1, P15}: du-path `33-34-37` và `33-34-37-38-39-40` (vòng lặp 0 lần) chỉ có ở `P15`. |
| `emp` | {P1}: `P1` chứa `35-36`. | {P1} | không áp dụng – không có p-use. | {P1}: du-path duy nhất `35-36`. |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:* lấy hội điều kiện các cạnh dọc theo từng đường `P1 … P15`, rút gọn sang dạng khẳng định rồi đối chiếu dữ liệu mẫu để chọn nghiệm. Ký hiệu `hợpLệ(X2..X6)` là hội các điều kiện Sai của 10 điểm `5 … 22` (mọi trường X2–X6 hợp lệ), `ĐVNhậnHợpLệ` là `target && target.status === "active" && !target.isLeaf && target.id !== id && !subtreeIds.includes(target.id)`.

| Đường | Hệ điều kiện | Nghiệm (đầu vào) |
| :--- | :--- | :--- |
| P1 | `unit && unit.status === "active" && hợpLệ(X2..X6) && body.targetId && ĐVNhậnHợpLệ && !hasManager && employees.length = 2` | Phòng Thiết bị (2 nhân sự), bộ D |
| P2 | `!unit \|\| unit.status !== "active"` | Trung tâm Tin học, bộ D |
| P3 | `unit.status === "active" && !body.effectiveOn` | Phòng Thiết bị, `effectiveOn` = `""` |
| P4 | `… && body.effectiveOn && !isValidDate(body.effectiveOn)` | `effectiveOn` = `"14-02-2026"` |
| P5 | `… && isValidDate(body.effectiveOn) && !decisionNo` | `decisionNo` = `""` |
| P6 | `… && decisionNo && !isValidDecisionNo(decisionNo)` | `decisionNo` = `"2150/QĐ-ĐHTL@2026"` |
| P7 | `… && isValidDecisionNo(decisionNo) && decisionNo.length > 50` | `decisionNo` = 51 ký tự |
| P8 | `… && decisionNo.length <= 50 && !body.decisionDate` | `decisionDate` = `""` |
| P9 | `… && body.decisionDate && !isValidDate(body.decisionDate)` | `decisionDate` = `"16-01-2026"` |
| P10 | `… && isValidDate(body.decisionDate) && !body.decisionFile` | `decisionFile` = `""` |
| P11 | `… && body.decisionFile && !isMergeReason(body.reason)` | `reason` = `""` |
| P12 | `… && isMergeReason(body.reason) && !body.targetId` | `targetId` = `""` |
| P13 | `… && body.targetId && ~ĐVNhậnHợpLệ` | `targetId` = Trung tâm Tin học |
| P14 | `… && ĐVNhậnHợpLệ && hasManager` | Phòng Đào tạo, bộ D |
| P15 | `… && ĐVNhậnHợpLệ && !hasManager && employees.length = 0` | Khoa Cơ khí → Khoa Điện - Điện tử, `reason` = `"Khác"` |

| Mã ca | Đường đi | Đầu vào chính | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
|---|---|---|---|---|---|
| DF1 | P1 | Phòng Thiết bị (2 nhân sự), bộ D | `{ moved: 2, message: "Sáp nhập thành công" }` | Đúng như mong đợi | All-defs cả 9 biến; All-c-uses cả 6 biến có c-use (`id`, `body`, `decisionNo`, `target`, `employees`, `emp`); All-p-uses `employees`; các cạnh Sai của mọi điểm rẽ nhánh |
| DF2 | P2 | Trung tâm Tin học, bộ D | Lỗi "Đơn vị này không còn hoạt động" | Đúng như mong đợi | p-use (3,4) của `unit` |
| DF3 | P3 | `effectiveOn` = `""` | Lỗi "Ngày hiệu lực không được để trống" | Đúng như mong đợi | p-use (5,6) của `body` |
| DF4 | P4 | `effectiveOn` = `"14-02-2026"` | Lỗi "Ngày hiệu lực không hợp lệ" | Đúng như mong đợi | p-use (7,8) của `body` |
| DF5 | P5 | `decisionNo` = `""` | Lỗi "Số quyết định không được để trống" | Đúng như mong đợi | p-use (10,11) của `decisionNo` |
| DF6 | P6 | `decisionNo` = `"2150/QĐ-ĐHTL@2026"` | Lỗi "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -" | Đúng như mong đợi | p-use (12,13) của `decisionNo` |
| DF7 | P7 | `decisionNo` = 51 ký tự | Lỗi "Số quyết định không được vượt quá 50 ký tự" | Đúng như mong đợi | p-use (14,15) của `decisionNo` |
| DF8 | P8 | `decisionDate` = `""` | Lỗi "Ngày quyết định không được để trống" | Đúng như mong đợi | p-use (16,17) của `body` |
| DF9 | P9 | `decisionDate` = `"16-01-2026"` | Lỗi "Ngày quyết định không hợp lệ" | Đúng như mong đợi | p-use (18,19) của `body` |
| DF10 | P10 | `decisionFile` = `""` | Lỗi "Vui lòng đính kèm file quyết định" | Đúng như mong đợi | p-use (20,21) của `body` |
| DF11 | P11 | `reason` = `""` | Lỗi "Vui lòng chọn lý do sáp nhập" | Đúng như mong đợi | p-use (22,23) của `body` |
| DF12 | P12 | `targetId` = `""` | Lỗi "Đơn vị nhận sáp nhập không được để trống" | Đúng như mong đợi | p-use (24,25) của `body` |
| DF13 | P13 | `targetId` = Trung tâm Tin học | Lỗi "Đơn vị nhận sáp nhập không hợp lệ" | Đúng như mong đợi | p-use (28,29) của `id`, `target`, `subtreeIds` |
| DF14 | P14 | Phòng Đào tạo, bộ D | Lỗi "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập." | Đúng như mong đợi | p-use (31,32) của `hasManager` |
| DF15 | P15 | Khoa Cơ khí → Khoa Điện - Điện tử, `reason` = `"Khác"` | `{ moved: 0, message: "Sáp nhập thành công" }`; chuyển 2 đơn vị con | Đúng như mong đợi | Du-path qua `34-37` của `id`, `body`, `decisionNo`, `target`, `employees` |

*Kết luận dòng dữ liệu:* bộ 15 ca **{DF1 … DF15}** (trùng `Tc1 … Tc15`) đạt **All-du-paths** cho cả 9 biến, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

*Dòng tổng hợp đề xuất (thay dòng UC 1.12 trong bảng "Tổng hợp kiểm thử hộp trắng"):*

| 1.12 Sáp nhập đơn vị tổ chức nhân sự | `mergeOrgUnit()` | 20 + 7 vòng lặp = 27 | 38/38 = 100% | 28/28 = 100% | 38/38 = 100% | V(G) = 15; 9 biến, 15 ca DF (trùng Tc1..Tc15) – All-du-paths |
