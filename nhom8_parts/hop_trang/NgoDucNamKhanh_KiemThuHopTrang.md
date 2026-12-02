**Ngô Đức Nam Khánh – 2351060452**

**Phân hệ: Hợp đồng Lao động & Khen thưởng - Kỷ luật**

**Kiểm thử hộp trắng**

*Quy ước:* Đối tượng phân tích hộp trắng là 3 hàm dịch vụ `createContract` (UC 1.25), `updateContract` (UC 1.27) và `terminateContract` (UC 1.28) trong `src/contracts/contracts.service.ts` (cài đặt đầy đủ theo đặc tả, sử dụng các hàm thuần ở `src/contracts/helpers.ts` và lớp truy cập CSDL `db` ở `src/contracts/db.ts`). Mỗi lời gọi `db.xxx()`, `isValidContractNo()`, `toIsoDate()`, `trimOptional()`, `isPdfFile()`, `isDurationWithin()`, `hasContractOverlap()`, `resolveFileName()`, `hasValidContract()` được xem là 1 câu lệnh (không ghép thân hàm được gọi vào đồ thị). Trong CFG, mỗi câu lệnh hoặc nhánh thoát mang một nút riêng (`S0` là điểm bắt đầu, `KT` là điểm kết thúc chung sau mọi lệnh `throw` / `return`). Trong kiểm thử dòng dữ liệu (DFG), nút `0` là `def` của các tham số đầu vào, nút `1..N` khớp đánh số câu lệnh ở mục a), và biến đối tượng (`data`, `employee`, `type`, `existing`, `created`, `contract`, `others`, `updated`, `remaining`) được xem như một biến đơn (tương tự tham số mảng trong lý thuyết). Trong phạm vi từng UC, mã ca kiểm thử dòng điều khiển ký hiệu `Tc1, Tc2…` và dòng dữ liệu ký hiệu `DF1, DF2…`. Cả 3 hàm đều không có vòng lặp nên không áp dụng kiểm thử vòng lặp.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.25: THÊM MỚI HỢP ĐỒNG LAO ĐỘNG

*Quy ước:* Đối tượng kiểm thử hộp trắng là hàm `createContract(employeeId, data, actorUserId)` trong tệp `src/contracts/contracts.service.ts` (cài đặt đầy đủ theo đặc tả UC 1.25). Lớp truy cập CSDL `db` tách riêng tại `src/contracts/db.ts` và được thay bằng stub khi chạy kiểm thử đơn vị; ngày chạy hệ thống giả định qua `db.today()` là `"2026-10-09"` (tức ngày `09/10/2026` trong đặc tả hộp đen). Các trường ngày đầu vào theo định dạng `dd/mm/yyyy` được kiểm tra và chuyển sang chuẩn ISO `yyyy-mm-dd` thông qua các hàm thuần ở `src/contracts/helpers.ts`; mọi trường hợp vi phạm quy tắc đều ném `Error` với thông báo theo đặc tả để hủy thao tác và hoàn tác trước khi ghi CSDL.

**a) Mã nguồn và đánh số câu lệnh**

```ts
export async function createContract(
  employeeId: string,
  data: ContractFormData,
  actorUserId: string
) {
  const empId = employeeId.trim();                                              // 1
  if (!empId) {                                                                 // 2
    throw new Error("Không thể tạo hợp đồng mới");                              // 3
  }
  const employee = await db.findEmployee(empId);                                // 4
  if (!employee || employee.contractStatus === "valid") {                       // 5
    throw new Error("Không thể tạo hợp đồng mới");                              // 6
  }
  const type = await db.findContractType(data.contractTypeId);                  // 7
  if (!type || type.status !== "active") {                                      // 8
    throw new Error("Loại hợp đồng đã ngừng sử dụng");                          // 9
  }
  const signedCount = await db.countContractsByType(empId, type.id);            // 10
  if (signedCount >= 1 + type.maxRenewals) {                                    // 11
    throw new Error("Vui lòng chọn loại hợp đồng khác.");                       // 12
  }
  const contractNo = data.contractNo.trim();                                    // 13
  if (!contractNo) {                                                            // 14
    throw new Error("Số hợp đồng không được để trống");                         // 15
  }
  if (!isValidContractNo(contractNo)) {                                         // 16
    throw new Error("Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /");      // 17
  }
  if (!data.signedOn.trim()) {                                                  // 18
    throw new Error("Ngày ký không được để trống");                             // 19
  }
  const signedOn = toIsoDate(data.signedOn);                                    // 20
  if (!signedOn) {                                                              // 21
    throw new Error("Ngày ký không hợp lệ");                                    // 22
  }
  const today = db.today();                                                     // 23
  if (signedOn > today) {                                                       // 24
    throw new Error("Ngày ký không được trong tương lai");                      // 25
  }
  if (!data.effectiveFrom.trim()) {                                             // 26
    throw new Error("Ngày hiệu lực không được để trống");                       // 27
  }
  const effectiveFrom = toIsoDate(data.effectiveFrom);                          // 28
  if (!effectiveFrom) {                                                         // 29
    throw new Error("Ngày hiệu lực không hợp lệ");                              // 30
  }
  if (!data.effectiveTo.trim()) {                                               // 31
    throw new Error("Ngày hết hạn không được để trống");                        // 32
  }
  const effectiveTo = toIsoDate(data.effectiveTo);                              // 33
  if (!effectiveTo) {                                                           // 34
    throw new Error("Ngày hết hạn không hợp lệ");                               // 35
  }
  const orgUnitId = data.orgUnitId.trim();                                      // 36
  if (!orgUnitId) {                                                             // 37
    throw new Error("Vui lòng chọn đơn vị công tác");                           // 38
  }
  const fileName = trimOptional(data.fileName);                                 // 39
  if (fileName && !isPdfFile(fileName)) {                                       // 40
    throw new Error("Chỉ chấp nhận tệp PDF");                                   // 41
  }
  if (                                                                          // 42
    effectiveTo <= effectiveFrom ||
    !isDurationWithin(effectiveFrom, effectiveTo, type.minMonths, type.maxMonths)
  ) {
    throw new Error("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"); // 43
  }
  const existing = await db.findEmployeeContracts(empId);                       // 44
  if (hasContractOverlap(effectiveFrom, existing)) {                            // 45
    throw new Error("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"); // 46
  }
  const duplicated = await db.findContractByNo(contractNo);                     // 47
  if (duplicated) {                                                             // 48
    throw new Error("Số hợp đồng đã tồn tại");                                  // 49
  }
  let status: string;                                                           // 50
  if (effectiveFrom > today) {                                                  // 51
    status = "not_effective";                                                   // 52
  } else {
    status = "valid";                                                           // 53
  }
  const created = await db.insertContract(empId, {                              // 54
    contractTypeId: type.id,
    contractNo,
    signedOn,
    effectiveFrom,
    effectiveTo,
    orgUnitId,
    content: trimOptional(data.content),
    fileName,
    status,
  });
  if (status === "valid") {                                                     // 55
    await db.updateEmployeeContractStatus(empId, "valid");                      // 56
  }
  await db.insertAuditLog(actorUserId, "CREATE", created.id);                   // 57
  return {                                                                      // 58
    id: created.id,
    contractNo,
    status,
    message: "Thêm mới hợp đồng thành công",
  };
}
```

*Ghi chú:*
- Các hàm thuần ở `src/contracts/helpers.ts`: `isValidContractNo` kiểm tra mẫu `^[\p{Lu}0-9\-\/]+$`; `toIsoDate` kiểm tra định dạng `dd/mm/yyyy` và tính hợp lệ lịch (bao gồm năm nhuận) rồi trả về chuỗi ISO `yyyy-mm-dd` hoặc `null`; `trimOptional` cắt khoảng trắng hai đầu cho trường không bắt buộc; `isPdfFile` kiểm tra đuôi `.pdf` (không phân biệt hoa/thường); `isDurationWithin` đối chiếu `[Ngày hiệu lực + minMonths − 1 ngày, Ngày hiệu lực + maxMonths − 1 ngày]`; `hasContractOverlap` kiểm tra `effectiveFrom <= (c.terminatedOn || c.effectiveTo)` trên danh sách hợp đồng hiện có của nhân sự.
- Các dấu đóng ngoặc `}` và dòng `} else {` là ranh giới khối lệnh, không đánh số câu lệnh riêng.

*Đối chiếu mã nguồn với đặc tả:*
- **RB1 (nút "Hủy"):** thao tác thoát trên giao diện trước khi gọi dịch vụ nên nằm ngoài phạm vi hàm `createContract`.
- **RB2 (X1 – câu 1–6):** cắt khoảng trắng mã nhân sự (`1`), kiểm tra rỗng (`2–3`), kiểm tra tồn tại trong CSDL và trạng thái `"Còn hiệu lực"` (`4–6`).
- **RB3 (X2 – câu 7–12):** tra cứu loại hợp đồng (`7`), kiểm tra còn đang sử dụng trước (`8–9`) rồi kiểm tra giới hạn số lần ký `k ≤ 1 + maxRenewals` (`10–12`).
- **RB4 (X3–X9 – câu 13–41):** kiểm tra đúng thứ tự: Số HĐ (`13–17`), Ngày ký (`18–25`), Ngày hiệu lực (`26–30`), Ngày hết hạn (`31–35`), Đơn vị công tác (`36–38`), Nội dung (tự do, chuẩn hóa tùy chọn ở `54`), Tệp PDF (`39–41`).
- **RB5 (X2, X5, X6 – câu 42–46):** kiểm tra Ngày hết hạn sau Ngày hiệu lực và thời hạn nằm trong `[minMonths, maxMonths]` (`42–43`); kiểm tra Ngày hiệu lực không trùng với Ngày kết thúc (`terminatedOn` nếu đã chấm dứt trước hạn, ngược lại là `effectiveTo`) của các HĐ cũ (`44–46`).
- **RB6 (X3 – câu 47–49):** chỉ khi qua RB5 mới kiểm tra trùng Số HĐ trong CSDL (`47–49`).
- **RB7 (X5 ↔ hôm nay – câu 50–58):** xác định trạng thái `"Chưa có hiệu lực"` (`52`) hoặc `"Còn hiệu lực"` (`53`), lưu HĐ (`54`), chỉ cập nhật trạng thái HĐ của nhân sự sang `"Còn hiệu lực"` khi HĐ mới có hiệu lực ngay (`55–56`), ghi nhật ký thao tác (`57`) và trả kết quả (`58`).

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

Hàm gồm **58 câu lệnh** (`1..58`), trong đó có **20 điểm quyết định** (`2, 5, 8, 11, 14, 16, 18, 21, 24, 26, 29, 31, 34, 37, 40, 42, 45, 48, 51, 55`) ứng với **40 nhánh** Đúng/Sai (`T`/`F`); **18 lệnh `throw`** (`3, 6, 9, 12, 15, 17, 19, 22, 25, 27, 30, 32, 35, 38, 41, 43, 46, 49`) và lệnh `return` ở câu `58` đều nối về đỉnh `KT`. Quy ước nút: mỗi số hiệu câu lệnh từ `1` đến `58` ứng với một nút trên đồ thị (`N50` là khai báo biến `let status: string;` trước nhánh `N51`); nút `S0` là điểm bắt đầu và `KT` là điểm kết thúc chung.

```mermaid
flowchart TD
  S0(["Bắt đầu"]) --> N1["1: empId = employeeId.trim()"]
  N1 --> N2{"2: !empId"}
  N2 -->|T| N3["3: throw E1"] --> KT(["Kết thúc"])
  N2 -->|F| N4["4: findEmployee"]
  N4 --> N5{"5: !employee || valid"}
  N5 -->|T| N6["6: throw E1"] --> KT
  N5 -->|F| N7["7: findContractType"]
  N7 --> N8{"8: !type || inactive"}
  N8 -->|T| N9["9: throw Ngừng sử dụng"] --> KT
  N8 -->|F| N10["10: countContractsByType"]
  N10 --> N11{"11: signedCount >= 1 + maxRenewals"}
  N11 -->|T| N12["12: throw E2"] --> KT
  N11 -->|F| N13["13: contractNo = trim"]
  N13 --> N14{"14: !contractNo"}
  N14 -->|T| N15["15: throw Số HĐ trống"] --> KT
  N14 -->|F| N16{"16: !isValidContractNo"}
  N16 -->|T| N17["17: throw Sai ký tự Số HĐ"] --> KT
  N16 -->|F| N18{"18: !signedOn.trim()"}
  N18 -->|T| N19["19: throw Ngày ký trống"] --> KT
  N18 -->|F| N20["20: signedOn = toIsoDate"]
  N20 --> N21{"21: !signedOn"}
  N21 -->|T| N22["22: throw Ngày ký sai"] --> KT
  N21 -->|F| N23["23: today = db.today()"]
  N23 --> N24{"24: signedOn > today"}
  N24 -->|T| N25["25: throw Ngày ký tương lai"] --> KT
  N24 -->|F| N26{"26: !effectiveFrom.trim()"}
  N26 -->|T| N27["27: throw Hiệu lực trống"] --> KT
  N26 -->|F| N28["28: effectiveFrom = toIsoDate"]
  N28 --> N29{"29: !effectiveFrom"}
  N29 -->|T| N30["30: throw Hiệu lực sai"] --> KT
  N29 -->|F| N31{"31: !effectiveTo.trim()"}
  N31 -->|T| N32["32: throw Hết hạn trống"] --> KT
  N31 -->|F| N33["33: effectiveTo = toIsoDate"]
  N33 --> N34{"34: !effectiveTo"}
  N34 -->|T| N35["35: throw Hết hạn sai"] --> KT
  N34 -->|F| N36["36: orgUnitId = trim"]
  N36 --> N37{"37: !orgUnitId"}
  N37 -->|T| N38["38: throw Đơn vị trống"] --> KT
  N37 -->|F| N39["39: fileName = trimOptional"]
  N39 --> N40{"40: fileName && !isPdfFile"}
  N40 -->|T| N41["41: throw Chỉ nhận PDF"] --> KT
  N40 -->|F| N42{"42: effectiveTo <= from || !isDurationWithin"}
  N42 -->|T| N43["43: throw E3 thời hạn"] --> KT
  N42 -->|F| N44["44: findEmployeeContracts"]
  N44 --> N45{"45: hasContractOverlap"}
  N45 -->|T| N46["46: throw E3 trùng HĐ"] --> KT
  N45 -->|F| N47["47: findContractByNo"]
  N47 --> N48{"48: duplicated"}
  N48 -->|T| N49["49: throw Số HĐ tồn tại"] --> KT
  N48 -->|F| N50["50: let status"]
  N50 --> N51{"51: effectiveFrom > today"}
  N51 -->|T| N52["52: status = not_effective"] --> N54["54: insertContract"]
  N51 -->|F| N53["53: status = valid"] --> N54
  N54 --> N55{"55: status === valid"}
  N55 -->|T| N56["56: updateEmployeeContractStatus"] --> N57["57: insertAuditLog"]
  N55 -->|F| N57
  N57 --> N58["58: return kết quả"] --> KT
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* Hàm `createContract` có **58 câu lệnh** (`1..58`) với **18 lệnh `throw`** nằm trên 18 nhánh thoát lỗi riêng (`3, 6, 9, 12, 15, 17, 19, 22, 25, 27, 30, 32, 35, 38, 41, 43, 46, 49`) và **2 đường đi xuống cuối hàm** tại nhánh `51` (`51T → 52 → 54 → 55F → 57 → 58` cho HĐ `"Chưa có hiệu lực"` và `51F → 53 → 54 → 55T → 56 → 57 → 58` cho HĐ `"Còn hiệu lực"`). Vì vậy cần **20 đường đi riêng (`Tc1 … Tc20`)** để thực thi hết toàn bộ 58/58 câu lệnh. Các câu `3` và `6` (tương tự `43` và `46`) tuy dùng chung thông báo nhưng là hai câu lệnh khác nhau nên đều có ca riêng. Dữ liệu đầu vào và kết quả mong đợi lấy đồng bộ từ bảng ca hộp đen UC 1.25 (mặc định `STD`: `CB2026101`, `L1`, `HĐ-2026-101`, ngày ký `01/10/2026`, hiệu lực `10/10/2026`, hết hạn `09/10/2028`, đơn vị `KHOA_CNTT`, tệp `HD_2026_101.pdf`).

| Mã ca | Đường đi (`S0 → KT`) | Đầu vào (khác `STD`) | Đầu ra mong đợi | Đầu ra thực tế | Câu lệnh mới phủ | Phủ cộng dồn | Nguồn hộp đen |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| **Tc1** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 34 → 36 → 37 → 39 → 40 → 42 → 44 → 45 → 47 → 48 → 50 → 51 → 52 → 54 → 55 → 57 → 58 → KT` | `employeeId = "CB2026101"`, `data = STD` (`effectiveFrom = "10/10/2026" > today`) | Trả về `status = "not_effective"`, `"Thêm mới hợp đồng thành công"`; lưu HĐ `"HĐ-2026-101"`, ghi audit log `"CREATE"`, không đổi trạng thái nhân sự | Đúng như mong đợi | `1, 2, 4, 5, 7, 8, 10, 11, 13, 14, 16, 18, 20, 21, 23, 24, 26, 28, 29, 31, 33, 34, 36, 37, 39, 40, 42, 44, 45, 47, 48, 50, 51, 52, 54, 55, 57, 58` | `38/58` | **TC_UC1.25_25** |
| **Tc2** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 34 → 36 → 37 → 39 → 40 → 42 → 44 → 45 → 47 → 48 → 50 → 51 → 53 → 54 → 55 → 56 → 57 → 58 → KT` | `effectiveFrom = "09/10/2026"`, `effectiveTo = "08/10/2028"` | Trả về `status = "valid"`, `"Thêm mới hợp đồng thành công"`; cập nhật trạng thái nhân sự `"valid"` | Đúng như mong đợi | `53, 56` | `40/58` | **TC_UC1.25_24** |
| **Tc3** | `S0 → 1 → 2 → 3 → KT` | `employeeId = ""` | Lỗi `"Không thể tạo hợp đồng mới"` | Đúng như mong đợi | `3` | `41/58` | **TC_UC1.25_02** |
| **Tc4** | `S0 → 1 → 2 → 4 → 5 → 6 → KT` | `employeeId = "CB9999999"` | Lỗi `"Không thể tạo hợp đồng mới"` | Đúng như mong đợi | `6` | `42/58` | **TC_UC1.25_03** |
| **Tc5** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 9 → KT` | `contractTypeId = "L2"` (ngừng sử dụng) | Lỗi `"Loại hợp đồng đã ngừng sử dụng"` | Đúng như mong đợi | `9` | `43/58` | **TC_UC1.25_05** |
| **Tc6** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 12 → KT` | `employeeId = "CB2026106"` (đã ký `L1` 2 lần), `L1` | Lỗi `"Vui lòng chọn loại hợp đồng khác."` | Đúng như mong đợi | `12` | `44/58` | **TC_UC1.25_06** |
| **Tc7** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 15 → KT` | `contractNo = ""` | Lỗi `"Số hợp đồng không được để trống"` | Đúng như mong đợi | `15` | `45/58` | **TC_UC1.25_07** |
| **Tc8** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 17 → KT` | `contractNo = "hđ 2026#101"` | Lỗi `"Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /"` | Đúng như mong đợi | `17` | `46/58` | **TC_UC1.25_08** |
| **Tc9** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 19 → KT` | `signedOn = ""` | Lỗi `"Ngày ký không được để trống"` | Đúng như mong đợi | `19` | `47/58` | **TC_UC1.25_09** |
| **Tc10** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 22 → KT` | `signedOn = "31/09/2026"` | Lỗi `"Ngày ký không hợp lệ"` | Đúng như mong đợi | `22` | `48/58` | **TC_UC1.25_10** |
| **Tc11** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 25 → KT` | `signedOn = "10/10/2026"` | Lỗi `"Ngày ký không được trong tương lai"` | Đúng như mong đợi | `25` | `49/58` | **TC_UC1.25_11** |
| **Tc12** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 26 → 27 → KT` | `effectiveFrom = ""` | Lỗi `"Ngày hiệu lực không được để trống"` | Đúng như mong đợi | `27` | `50/58` | **TC_UC1.25_12** |
| **Tc13** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 26 → 28 → 29 → 30 → KT` | `effectiveFrom = "abc"` | Lỗi `"Ngày hiệu lực không hợp lệ"` | Đúng như mong đợi | `30` | `51/58` | **TC_UC1.25_47** |
| **Tc14** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 26 → 28 → 29 → 31 → 32 → KT` | `effectiveTo = ""` | Lỗi `"Ngày hết hạn không được để trống"` | Đúng như mong đợi | `32` | `52/58` | **TC_UC1.25_14** |
| **Tc15** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 34 → 35 → KT` | `effectiveTo = "30/02/2028"` | Lỗi `"Ngày hết hạn không hợp lệ"` | Đúng như mong đợi | `35` | `53/58` | **TC_UC1.25_15** |
| **Tc16** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 34 → 36 → 37 → 38 → KT` | `orgUnitId = ""` | Lỗi `"Vui lòng chọn đơn vị công tác"` | Đúng như mong đợi | `38` | `54/58` | **TC_UC1.25_16** |
| **Tc17** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 34 → 36 → 37 → 39 → 40 → 41 → KT` | `fileName = "HD_2026_101.docx"` | Lỗi `"Chỉ chấp nhận tệp PDF"` | Đúng như mong đợi | `41` | `55/58` | **TC_UC1.25_17** |
| **Tc18** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 34 → 36 → 37 → 39 → 40 → 42 → 43 → KT` | `effectiveTo = "01/01/2026"` | Lỗi `"Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"` (`effectiveTo <= effectiveFrom`) | Đúng như mong đợi | `43` | `56/58` | **TC_UC1.25_18** |
| **Tc19** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 34 → 36 → 37 → 39 → 40 → 42 → 44 → 45 → 46 → KT` | `employeeId = "CB2026102"`, `contractNo = "HĐ-2026-102"`, `effectiveFrom = "24/10/2026"`, `effectiveTo = "30/11/2028"` | Lỗi `"Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"` (trùng HĐ cũ) | Đúng như mong đợi | `46` | `57/58` | **TC_UC1.25_21** |
| **Tc20** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 34 → 36 → 37 → 39 → 40 → 42 → 44 → 45 → 47 → 48 → 49 → KT` | `contractNo = "HĐ-2025-102"` | Lỗi `"Số hợp đồng đã tồn tại"` | Đúng như mong đợi | `49` | `58/58` | **TC_UC1.25_22** |

*Kết luận C1:* Bộ 20 ca **`{Tc1 … Tc20}`** thực thi đầy đủ **58/58 câu lệnh**, đạt **C1 = 100%**.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* Hàm có **20 điểm quyết định** tương ứng **40 nhánh** Đúng/Sai (`T`/`F`). 18 điểm quyết định đầu (`2..48`) đều thoát ngay trên nhánh `T` (`Tc3..Tc20`) và đi tiếp trên nhánh `F` (`Tc1`). Hai điểm quyết định cuối (`51`, `55`) nối hai trạng thái đầu ra khác nhau: `Tc1` phủ `51T` và `55F`, còn `Tc2` phủ `51F` và `55T`. Vì vậy chính bộ 20 ca của C1 đã đi qua đủ cả 40 nhánh, không cần bổ sung ca mới.

Hàm có **20 nút quyết định** (`2, 5, 8, 11, 14, 16, 18, 21, 24, 26, 29, 31, 34, 37, 40, 42, 45, 48, 51, 55`), tương ứng **40 nhánh** (`20` nhánh `T` và `20` nhánh `F`). Bảng kiểm tra phủ nhánh từ `Tc1..Tc20`:

| Nút quyết định | Nhánh `T` (đích) | Ca phủ `T` | Nhánh `F` (đích) | Ca phủ `F` |
| :---: | :--- | :---: | :--- | :---: |
| `2` | `(2, 3)` | `Tc3` | `(2, 4)` | `Tc1` |
| `5` | `(5, 6)` | `Tc4` | `(5, 7)` | `Tc1` |
| `8` | `(8, 9)` | `Tc5` | `(8, 10)` | `Tc1` |
| `11` | `(11, 12)` | `Tc6` | `(11, 13)` | `Tc1` |
| `14` | `(14, 15)` | `Tc7` | `(14, 16)` | `Tc1` |
| `16` | `(16, 17)` | `Tc8` | `(16, 18)` | `Tc1` |
| `18` | `(18, 19)` | `Tc9` | `(18, 20)` | `Tc1` |
| `21` | `(21, 22)` | `Tc10` | `(21, 23)` | `Tc1` |
| `24` | `(24, 25)` | `Tc11` | `(24, 26)` | `Tc1` |
| `26` | `(26, 27)` | `Tc12` | `(26, 28)` | `Tc1` |
| `29` | `(29, 30)` | `Tc13` | `(29, 31)` | `Tc1` |
| `31` | `(31, 32)` | `Tc14` | `(31, 33)` | `Tc1` |
| `34` | `(34, 35)` | `Tc15` | `(34, 36)` | `Tc1` |
| `37` | `(37, 38)` | `Tc16` | `(37, 39)` | `Tc1` |
| `40` | `(40, 41)` | `Tc17` | `(40, 42)` | `Tc1` |
| `42` | `(42, 43)` | `Tc18` | `(42, 44)` | `Tc1` |
| `45` | `(45, 46)` | `Tc19` | `(45, 47)` | `Tc1` |
| `48` | `(48, 49)` | `Tc20` | `(48, 50)` | `Tc1` |
| `51` | `(51, 52)` | `Tc1` | `(51, 53)` | `Tc2` |
| `55` | `(55, 56)` | `Tc2` | `(55, 57)` | `Tc1` |

*Bảng tổng hợp ca phủ C2:*

| Nhóm nhánh | Các nhánh được phủ | Tập ca sử dụng | Số nhánh phủ cộng dồn |
| :--- | :--- | :--- | :---: |
| Đường chuẩn `"Chưa có hiệu lực"` | `2F..48F, 51T, 55F` | `Tc1` | `20/40` |
| Đường hiệu lực ngay `"Còn hiệu lực"` | `51F, 55T` | `Tc2` | `22/40` |
| 18 nhánh dừng lỗi theo thứ tự RB2–RB6 | `2T, 5T, 8T, 11T, 14T, 16T, 18T, 21T, 24T, 26T, 29T, 31T, 34T, 37T, 40T, 42T, 45T, 48T` | `Tc3..Tc20` | `40/40` |

*Kết luận C2:* Không cần bổ sung ca mới; chính 20 ca **`{Tc1 … Tc20}`** đã phủ đủ **40/40 nhánh**, đạt **C2 = 100%**.

*Bảng ca kiểm thử C2 (tách riêng cho độ đo phủ nhánh):*

| Mã ca | Đường đi (`S0 → KT`) | Đầu vào (khác `STD`) | Đầu ra mong đợi | Đầu ra thực tế |
| :---: | :--- | :--- | :--- | :--- |
| **Tc1** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 34 → 36 → 37 → 39 → 40 → 42 → 44 → 45 → 47 → 48 → 50 → 51 → 52 → 54 → 55 → 57 → 58 → KT` | `employeeId = "CB2026101"`, `data = STD` | `"Thêm mới hợp đồng thành công"`, `status = "not_effective"`, không đổi trạng thái nhân sự | Đúng như mong đợi |
| **Tc2** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 34 → 36 → 37 → 39 → 40 → 42 → 44 → 45 → 47 → 48 → 50 → 51 → 53 → 54 → 55 → 56 → 57 → 58 → KT` | `effectiveFrom = "09/10/2026"`, `effectiveTo = "08/10/2028"` | `"Thêm mới hợp đồng thành công"`, `status = "valid"`, cập nhật nhân sự `"valid"` | Đúng như mong đợi |
| **Tc3** | `S0 → 1 → 2 → 3 → KT` | `employeeId = ""` | Lỗi `"Không thể tạo hợp đồng mới"` | Đúng như mong đợi |
| **Tc4** | `S0 → 1 → 2 → 4 → 5 → 6 → KT` | `employeeId = "CB9999999"` | Lỗi `"Không thể tạo hợp đồng mới"` | Đúng như mong đợi |
| **Tc5** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 9 → KT` | `contractTypeId = "L2"` | Lỗi `"Loại hợp đồng đã ngừng sử dụng"` | Đúng như mong đợi |
| **Tc6** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 12 → KT` | `employeeId = "CB2026106"`, `L1` | Lỗi `"Vui lòng chọn loại hợp đồng khác."` | Đúng như mong đợi |
| **Tc7** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 15 → KT` | `contractNo = ""` | Lỗi `"Số hợp đồng không được để trống"` | Đúng như mong đợi |
| **Tc8** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 17 → KT` | `contractNo = "hđ 2026#101"` | Lỗi `"Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /"` | Đúng như mong đợi |
| **Tc9** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 19 → KT` | `signedOn = ""` | Lỗi `"Ngày ký không được để trống"` | Đúng như mong đợi |
| **Tc10** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 22 → KT` | `signedOn = "31/09/2026"` | Lỗi `"Ngày ký không hợp lệ"` | Đúng như mong đợi |
| **Tc11** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 25 → KT` | `signedOn = "10/10/2026"` | Lỗi `"Ngày ký không được trong tương lai"` | Đúng như mong đợi |
| **Tc12** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 26 → 27 → KT` | `effectiveFrom = ""` | Lỗi `"Ngày hiệu lực không được để trống"` | Đúng như mong đợi |
| **Tc13** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 26 → 28 → 29 → 30 → KT` | `effectiveFrom = "abc"` | Lỗi `"Ngày hiệu lực không hợp lệ"` | Đúng như mong đợi |
| **Tc14** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 26 → 28 → 29 → 31 → 32 → KT` | `effectiveTo = ""` | Lỗi `"Ngày hết hạn không được để trống"` | Đúng như mong đợi |
| **Tc15** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 34 → 35 → KT` | `effectiveTo = "30/02/2028"` | Lỗi `"Ngày hết hạn không hợp lệ"` | Đúng như mong đợi |
| **Tc16** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 34 → 36 → 37 → 38 → KT` | `orgUnitId = ""` | Lỗi `"Vui lòng chọn đơn vị công tác"` | Đúng như mong đợi |
| **Tc17** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 34 → 36 → 37 → 39 → 40 → 41 → KT` | `fileName = "HD_2026_101.docx"` | Lỗi `"Chỉ chấp nhận tệp PDF"` | Đúng như mong đợi |
| **Tc18** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 34 → 36 → 37 → 39 → 40 → 42 → 43 → KT` | `effectiveTo = "01/01/2026"` | Lỗi `"Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"` | Đúng như mong đợi |
| **Tc19** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 34 → 36 → 37 → 39 → 40 → 42 → 44 → 45 → 46 → KT` | `CB2026102`, `effectiveFrom = "24/10/2026"` | Lỗi `"Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"` | Đúng như mong đợi |
| **Tc20** | `S0 → 1 → 2 → 4 → 5 → 7 → 8 → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 34 → 36 → 37 → 39 → 40 → 42 → 44 → 45 → 47 → 48 → 49 → KT` | `contractNo = "HĐ-2025-102"` | Lỗi `"Số hợp đồng đã tồn tại"` | Đúng như mong đợi |

**e) Độ đo C3 – bao phủ điều kiện con**

Trong `createContract`, có **16 nút điều kiện đơn** và **4 nút chứa điều kiện ghép** (`5, 8, 40, 42`), tổng cộng **24 điều kiện con** (`48` giá trị Đúng/Sai lý thuyết; theo đánh giá đoản mạch `short-circuit` tại 4 nút ghép có **12 nhánh con** cộng với **32 nhánh** của 16 nút đơn). Sơ đồ tách điều kiện con tại 4 nút ghép:

```mermaid
flowchart LR
  subgraph G5["Nút 5: !employee || valid"]
    N5a{"5a: !employee"} -->|T| N6a["6"]
    N5a -->|F| N5b{"5b: status === valid"}
    N5b -->|T| N6a
    N5b -->|F| N7a["7"]
  end
  subgraph G8["Nút 8: !type || inactive"]
    N8a{"8a: !type"} -->|T| N9a["9"]
    N8a -->|F| N8b{"8b: status !== active"}
    N8b -->|T| N9a
    N8b -->|F| N10a["10"]
  end
  subgraph G40["Nút 40: fileName && !isPdfFile"]
    N40a{"40a: fileName !== ''"} -->|F| N42x["42"]
    N40a -->|T| N40b{"40b: !isPdfFile"}
    N40b -->|T| N41a["41"]
    N40b -->|F| N42x
  end
  subgraph G42["Nút 42: to <= from || !isDurationWithin"]
    N42a{"42a: to <= from"} -->|T| N43a["43"]
    N42a -->|F| N42b{"42b: !isDurationWithin"}
    N42b -->|T| N43a
    N42b -->|F| N44a["44"]
  end
```

Phân tích toàn bộ tổ hợp giá trị chân lý khả thi tại từng nút ghép:

| Nút ghép | Điều kiện thành phần | Tổ hợp | Nhánh | Ca đã phủ / bổ sung | Nguồn dữ liệu |
| :---: | :--- | :---: | :---: | :---: | :--- |
| `5` | `c1 = !employee`<br>`c2 = employee.contractStatus === "valid"` | `T, -`<br>`F, T`<br>`F, F` | `T → 6`<br>`T → 6`<br>`F → 7` | `Tc4`<br>**Tc21** *(bổ sung)*<br>`Tc1` | **TC_UC1.25_03**<br>**TC_UC1.25_04** (`CB2026105`)<br>**TC_UC1.25_25** |
| `8` | `c3 = !type`<br>`c4 = type.status !== "active"` | `T, -`<br>`F, T`<br>`F, F` | `T → 9`<br>`T → 9`<br>`F → 10` | **Tc22** *(bổ sung)*<br>`Tc5`<br>`Tc1` | Dữ liệu bổ sung ngoài hộp đen (`contractTypeId = "L999"`)<br>**TC_UC1.25_05**<br>**TC_UC1.25_25** |
| `40` | `c5 = fileName !== ""`<br>`c6 = !isPdfFile(fileName)` | `F, -`<br>`T, T`<br>`T, F` | `F → 42`<br>`T → 41`<br>`F → 42` | **Tc23** *(bổ sung)*<br>`Tc17`<br>`Tc1` | **TC_UC1.25_38** (không tải tệp)<br>**TC_UC1.25_17**<br>**TC_UC1.25_25** |
| `42` | `c7 = effectiveTo <= effectiveFrom`<br>`c8 = !isDurationWithin(...)` | `T, -`<br>`F, T`<br>`F, F` | `T → 43`<br>`T → 43`<br>`F → 44` | `Tc18`<br>**Tc24** *(bổ sung)*<br>`Tc1` | **TC_UC1.25_18**<br>**TC_UC1.25_19** (`08/10/2027`)<br>**TC_UC1.25_25** |

*4 ca bổ sung để đạt C3:*

| Mã ca | Đường đi (`S0 → KT`) | Đầu vào (khác `STD`) | Đầu ra mong đợi | Đầu ra thực tế | Điều kiện con mới phủ | Nguồn hộp đen |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| **Tc21** | `S0 → 1 → 2 → 4 → 5a → 5b → 6 → KT` | `employeeId = "CB2026105"` (`contractStatus = "valid"`) | Lỗi `"Không thể tạo hợp đồng mới"` | Đúng như mong đợi | `5a = F, 5b = T` | **TC_UC1.25_04** |
| **Tc22** | `S0 → 1 → 2 → 4 → 5a → 5b → 7 → 8a → 9 → KT` | `contractTypeId = "L999"` (không tồn tại) | Lỗi `"Loại hợp đồng đã ngừng sử dụng"` | Đúng như mong đợi | `8a = T` | Bổ sung phòng vệ API |
| **Tc23** | `S0 → 1 → 2 → 4 → 5a → 5b → 7 → 8a → 8b → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 34 → 36 → 37 → 39 → 40a → 42a → 42b → 44 → 45 → 47 → 48 → 50 → 51 → 52 → 54 → 55 → 57 → 58 → KT` | `content = ""`, `fileName = undefined` | Lưu thành công với `content = ""`, `fileName = ""` | Đúng như mong đợi | `40a = F` | **TC_UC1.25_38** |
| **Tc24** | `S0 → 1 → 2 → 4 → 5a → 5b → 7 → 8a → 8b → 10 → 11 → 13 → 14 → 16 → 18 → 20 → 21 → 23 → 24 → 26 → 28 → 29 → 31 → 33 → 34 → 36 → 37 → 39 → 40a → 40b → 42a → 42b → 43 → KT` | `effectiveTo = "08/10/2027"` (thiếu 1 ngày so với 12 tháng) | Lỗi `"Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"` | Đúng như mong đợi | `42a = F, 42b = T` | **TC_UC1.25_19** |

*Kết luận C3:* Tập 24 ca **`{Tc1 … Tc24}`** phủ đủ **100% điều kiện đơn và 12/12 nhánh điều kiện con đoản mạch của 4 điều kiện ghép** (tức mọi tổ hợp điều kiện con khả thi trên 24 điều kiện con đều nhận đủ cả giá trị Đúng và Sai), đạt **C3 = 100%**.

**f) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu (DFG):* Tách từng câu lệnh từ `1` đến `58` thành một đỉnh riêng (không gộp), thêm đỉnh `0` làm `def` của 3 tham số đầu vào `employeeId`, `data`, `actorUserId`; đỉnh kết thúc là 18 đỉnh `throw` (`3, 6, 9, 12, 15, 17, 19, 22, 25, 27, 30, 32, 35, 38, 41, 43, 46, 49`) và đỉnh `58` (`return`). Các biến xuất hiện trong câu lệnh điều kiện `if (...)` được đặt ở `p-use` trên hai cạnh ra `(i, đích T)` và `(i, đích F)`.

```mermaid
flowchart TD
  D0(["0 Vào: def employeeId, data, actorUserId"]) --> D1["1: def empId | c-use employeeId"]
  D1 --> D2{"2: p-use empId"}
  D2 -->|T| D3["3: throw"] --> KT(["KT"])
  D2 -->|F| D4["4: def employee | c-use empId"]
  D4 --> D5{"5: p-use employee"}
  D5 -->|T| D6["6: throw"] --> KT
  D5 -->|F| D7["7: def type | c-use data"]
  D7 --> D8{"8: p-use type"}
  D8 -->|T| D9["9: throw"] --> KT
  D8 -->|F| D10["10: def signedCount | c-use empId, type"]
  D10 --> D11{"11: p-use signedCount, type"}
  D11 -->|T| D12["12: throw"] --> KT
  D11 -->|F| D13["13: def contractNo | c-use data"]
  D13 --> D14{"14: p-use contractNo"}
  D14 -->|T| D15["15: throw"] --> KT
  D14 -->|F| D16{"16: p-use contractNo"}
  D16 -->|T| D17["17: throw"] --> KT
  D16 -->|F| D18{"18: p-use data"}
  D18 -->|T| D19["19: throw"] --> KT
  D18 -->|F| D20["20: def signedOn | c-use data"]
  D20 --> D21{"21: p-use signedOn"}
  D21 -->|T| D22["22: throw"] --> KT
  D21 -->|F| D23["23: def today"]
  D23 --> D24{"24: p-use signedOn, today"}
  D24 -->|T| D25["25: throw"] --> KT
  D24 -->|F| D26{"26: p-use data"}
  D26 -->|T| D27["27: throw"] --> KT
  D26 -->|F| D28["28: def effectiveFrom | c-use data"]
  D28 --> D29{"29: p-use effectiveFrom"}
  D29 -->|T| D30["30: throw"] --> KT
  D29 -->|F| D31{"31: p-use data"}
  D31 -->|T| D32["32: throw"] --> KT
  D31 -->|F| D33["33: def effectiveTo | c-use data"]
  D33 --> D34{"34: p-use effectiveTo"}
  D34 -->|T| D35["35: throw"] --> KT
  D34 -->|F| D36["36: def orgUnitId | c-use data"]
  D36 --> D37{"37: p-use orgUnitId"}
  D37 -->|T| D38["38: throw"] --> KT
  D37 -->|F| D39["39: def fileName | c-use data"]
  D39 --> D40{"40: p-use fileName"}
  D40 -->|T| D41["41: throw"] --> KT
  D40 -->|F| D42{"42: p-use effectiveTo, effectiveFrom, type"}
  D42 -->|T| D43["43: throw"] --> KT
  D42 -->|F| D44["44: def existing | c-use empId"]
  D44 --> D45{"45: p-use effectiveFrom, existing"}
  D45 -->|T| D46["46: throw"] --> KT
  D45 -->|F| D47["47: def duplicated | c-use contractNo"]
  D47 --> D48{"48: p-use duplicated"}
  D48 -->|T| D49["49: throw"] --> KT
  D48 -->|F| D50["50: let status"]
  D50 --> D51{"51: p-use effectiveFrom, today"}
  D51 -->|T| D52["52: def status"] --> D54["54: def created | c-use tất cả trường + status"]
  D51 -->|F| D53["53: def status"] --> D54
  D54 --> D55{"55: p-use status"}
  D55 -->|T| D56["56: c-use empId"] --> D57["57: c-use actorUserId, created"]
  D55 -->|F| D57
  D57 --> D58["58: c-use created, contractNo, status"] --> KT
```

*Bảng 1 – `def` và `c-use` của các đỉnh (`createContract`):*

| Đỉnh `i` | Mô tả ngắn | `def(i)` | `c-use(i)` |
| :---: | :--- | :--- | :--- |
| `0` | Tham số đầu vào hàm | `{employeeId, data, actorUserId}` | `{}` |
| `1` | `empId = employeeId.trim()` | `{empId}` | `{employeeId}` |
| `4` | `employee = db.findEmployee(empId)` | `{employee}` | `{empId}` |
| `7` | `type = db.findContractType(data.contractTypeId)` | `{type}` | `{data}` |
| `10` | `signedCount = db.countContractsByType(empId, type.id)` | `{signedCount}` | `{empId, type}` |
| `13` | `contractNo = data.contractNo.trim()` | `{contractNo}` | `{data}` |
| `20` | `signedOn = toIsoDate(data.signedOn)` | `{signedOn}` | `{data}` |
| `23` | `today = db.today()` | `{today}` | `{}` |
| `28` | `effectiveFrom = toIsoDate(data.effectiveFrom)` | `{effectiveFrom}` | `{data}` |
| `33` | `effectiveTo = toIsoDate(data.effectiveTo)` | `{effectiveTo}` | `{data}` |
| `36` | `orgUnitId = data.orgUnitId.trim()` | `{orgUnitId}` | `{data}` |
| `39` | `fileName = trimOptional(data.fileName)` | `{fileName}` | `{data}` |
| `44` | `existing = db.findEmployeeContracts(empId)` | `{existing}` | `{empId}` |
| `47` | `duplicated = db.findContractByNo(contractNo)` | `{duplicated}` | `{contractNo}` |
| `50` | `let status: string;` (khai báo, chưa gán) | `{}` | `{}` |
| `52` | `status = "not_effective"` | `{status}` | `{}` |
| `53` | `status = "valid"` | `{status}` | `{}` |
| `54` | `created = db.insertContract(...)` | `{created}` | `{empId, type, contractNo, signedOn, effectiveFrom, effectiveTo, orgUnitId, data, fileName, status}` |
| `56` | `db.updateEmployeeContractStatus(empId, "valid")` | `{}` | `{empId}` |
| `57` | `db.insertAuditLog(actorUserId, "CREATE", created.id)` | `{}` | `{actorUserId, created}` |
| `58` | `return { id, contractNo, status, message }` | `{}` | `{created, contractNo, status}` |
| Các đỉnh `if` (`2, 5, 8, 11, 14, 16, 18, 21, 24, 26, 29, 31, 34, 37, 40, 42, 45, 48, 51, 55`) và `throw` (`3, 6, 9, 12, 15, 17, 19, 22, 25, 27, 30, 32, 35, 38, 41, 43, 46, 49`) | Rẽ nhánh điều kiện / ném ngoại lệ | `{}` | `{}` |

*Bảng 2 – điều kiện và `p-use` của các cạnh (`createContract`):*

| Cạnh `(i, j)` | Điều kiện | `p-use(i, j)` |
| :---: | :--- | :--- |
| `(0,1), (1,2), (4,5), (7,8), (10,11), (13,14), (20,21), (23,24), (28,29), (33,34), (36,37), (39,40), (44,45), (47,48), (50,51), (52,54), (53,54), (54,55), (56,57), (57,58)` | `True` (tuần tự) | `{}` |
| `(2,3) / (2,4)` | `!empId` / `~(!empId)` | `{empId}` |
| `(5,6) / (5,7)` | `!employee \|\| employee.contractStatus === "valid"` / `~(...)` | `{employee}` |
| `(8,9) / (8,10)` | `!type \|\| type.status !== "active"` / `~(...)` | `{type}` |
| `(11,12) / (11,13)` | `signedCount >= 1 + type.maxRenewals` / `~(...)` | `{signedCount, type}` |
| `(14,15) / (14,16)` | `!contractNo` / `~(!contractNo)` | `{contractNo}` |
| `(16,17) / (16,18)` | `!isValidContractNo(contractNo)` / `~(!isValidContractNo(contractNo))` | `{contractNo}` |
| `(18,19) / (18,20)` | `!data.signedOn.trim()` / `~(!data.signedOn.trim())` | `{data}` |
| `(21,22) / (21,23)` | `!signedOn` / `~(!signedOn)` | `{signedOn}` |
| `(24,25) / (24,26)` | `signedOn > today` / `~(signedOn > today)` | `{signedOn, today}` |
| `(26,27) / (26,28)` | `!data.effectiveFrom.trim()` / `~(!data.effectiveFrom.trim())` | `{data}` |
| `(29,30) / (29,31)` | `!effectiveFrom` / `~(!effectiveFrom)` | `{effectiveFrom}` |
| `(31,32) / (31,33)` | `!data.effectiveTo.trim()` / `~(!data.effectiveTo.trim())` | `{data}` |
| `(34,35) / (34,36)` | `!effectiveTo` / `~(!effectiveTo)` | `{effectiveTo}` |
| `(37,38) / (37,39)` | `!orgUnitId` / `~(!orgUnitId)` | `{orgUnitId}` |
| `(40,41) / (40,42)` | `fileName && !isPdfFile(fileName)` / `~(fileName && !isPdfFile(fileName))` | `{fileName}` |
| `(42,43) / (42,44)` | `effectiveTo <= effectiveFrom \|\| !isDurationWithin(...)` / `~(...)` | `{effectiveTo, effectiveFrom, type}` |
| `(45,46) / (45,47)` | `hasContractOverlap(effectiveFrom, existing)` / `~(...)` | `{effectiveFrom, existing}` |
| `(48,49) / (48,50)` | `duplicated` / `~duplicated` | `{duplicated}` |
| `(51,52) / (51,53)` | `effectiveFrom > today` / `~(effectiveFrom > today)` | `{effectiveFrom, today}` |
| `(55,56) / (55,57)` | `status === "valid"` / `~(status === "valid")` | `{status}` |

*Các biến:* Hàm có **18 biến** – 3 tham số `employeeId, data, actorUserId` (0) và 15 biến cục bộ `empId` (1), `employee` (4), `type` (7), `signedCount` (10), `contractNo` (13), `signedOn` (20), `today` (23), `effectiveFrom` (28), `effectiveTo` (33), `orgUnitId` (36), `fileName` (39), `existing` (44), `duplicated` (47), `status` (52 và 53), `created` (54). Mỗi biến chỉ được gán tối đa 1 lần trên mỗi đường đi khả thi nên mọi đường đi đều `def-clear`, **không có bất thường `dd`/`du`/`ur`**, không có biến chết.

*Các cặp `def – use` và `du-path` theo từng biến:*
*(Để dễ đọc cho phần từ `0..50` không rẽ nhánh, ký hiệu `S_0→7` viết tắt đoạn tuần tự `0-1-2-4-5-7`, `S_7→13` là `7-8-10-11-13`, `S_13→20` là `13-14-16-18-20`, `S_20→28` là `20-21-23-24-26-28`, `S_28→33` là `28-29-31-33`, `S_33→39` là `33-34-36-37-39`, `S_39→50` là `39-40-42-44-45-47-48-50`, với `S_0→50 = S_0→7-S_7→13-S_13→20-S_20→28-S_28→33-S_33→39-S_39→50`.)*

| # | Biến | `def` tại | `use` | `du-path` khả thi |
| :---: | :--- | :---: | :--- | :--- |
| 1 | `employeeId` | `0` | `c-use` đỉnh `1` | `0-1` |
| 2 | `data` | `0` | `c-use` đỉnh `7` | `0-1-2-4-5-7` |
| 3 | `data` | `0` | `c-use` đỉnh `13` | `0-1-2-4-5-7-8-10-11-13` |
| 4 | `data` | `0` | `p-use` `(18,19)/(18,20)` | `0-1-2-4-5-7-8-10-11-13-14-16-18-19` / `0-1-2-4-5-7-8-10-11-13-14-16-18-20` |
| 5 | `data` | `0` | `c-use` đỉnh `20` | `0-1-2-4-5-7-8-10-11-13-14-16-18-20` |
| 6 | `data` | `0` | `p-use` `(26,27)/(26,28)` | `S_0→20-21-23-24-26-27` / `S_0→20-21-23-24-26-28` |
| 7 | `data` | `0` | `c-use` đỉnh `28` | `S_0→20-21-23-24-26-28` |
| 8 | `data` | `0` | `p-use` `(31,32)/(31,33)` | `S_0→28-29-31-32` / `S_0→28-29-31-33` |
| 9 | `data` | `0` | `c-use` đỉnh `33, 36, 39` | `S_0→28-29-31-33`, `S_0→33-34-36`, `S_0→33-34-36-37-39` |
| 10 | `data` | `0` | `c-use` đỉnh `54` | `S_0→50-51-52-54`<br>`S_0→50-51-53-54` |
| 11 | `actorUserId` | `0` | `c-use` đỉnh `57` | `S_0→50-51-52-54-55-57`<br>`S_0→50-51-53-54-55-56-57` |
| 12 | `empId` | `1` | `p-use` `(2,3)/(2,4)` | `1-2-3` / `1-2-4` |
| 13 | `empId` | `1` | `c-use` đỉnh `4, 10, 44` | `1-2-4`, `1-2-4-5-7-8-10`, `1-2-4-5-7-S_7→39-40-42-44` |
| 14 | `empId` | `1` | `c-use` đỉnh `54` | `1-2-4-5-7-S_7→50-51-52-54`<br>`1-2-4-5-7-S_7→50-51-53-54` |
| 15 | `empId` | `1` | `c-use` đỉnh `56` | `1-2-4-5-7-S_7→50-51-53-54-55-56` *(qua `52` bất khả thi)* |
| 16 | `employee` | `4` | `p-use` `(5,6)/(5,7)` | `4-5-6` / `4-5-7` |
| 17 | `type` | `7` | `p-use` `(8,9)/(8,10)` | `7-8-9` / `7-8-10` |
| 18 | `type` | `7` | `c-use` đỉnh `10`; `p-use` `(11,12)/(11,13)` | `7-8-10`, `7-8-10-11-12` / `7-8-10-11-13` |
| 19 | `type` | `7` | `p-use` `(42,43)/(42,44)` | `7-S_7→39-40-42-43` / `7-S_7→39-40-42-44` |
| 20 | `type` | `7` | `c-use` đỉnh `54` | `7-S_7→50-51-52-54`<br>`7-S_7→50-51-53-54` |
| 21 | `signedCount` | `10` | `p-use` `(11,12)/(11,13)` | `10-11-12` / `10-11-13` |
| 22 | `contractNo` | `13` | `p-use` `(14,15)/(14,16)` | `13-14-15` / `13-14-16` |
| 23 | `contractNo` | `13` | `p-use` `(16,17)/(16,18)` | `13-14-16-17` / `13-14-16-18` |
| 24 | `contractNo` | `13` | `c-use` đỉnh `47` | `13-S_13→39-40-42-44-45-47` |
| 25 | `contractNo` | `13` | `c-use` đỉnh `54, 58` | `13-S_13→50-51-52-54-55-57-58`<br>`13-S_13→50-51-53-54-55-56-57-58` |
| 26 | `signedOn` | `20` | `p-use` `(21,22)/(21,23)` | `20-21-22` / `20-21-23` |
| 27 | `signedOn` | `20` | `p-use` `(24,25)/(24,26)` | `20-21-23-24-25` / `20-21-23-24-26` |
| 28 | `signedOn` | `20` | `c-use` đỉnh `54` | `20-S_20→50-51-52-54`<br>`20-S_20→50-51-53-54` |
| 29 | `today` | `23` | `p-use` `(24,25)/(24,26)` | `23-24-25` / `23-24-26` |
| 30 | `today` | `23` | `p-use` `(51,52)/(51,53)` | `23-24-26-S_28→50-51-52` / `23-24-26-S_28→50-51-53` |
| 31 | `effectiveFrom` | `28` | `p-use` `(29,30)/(29,31)` | `28-29-30` / `28-29-31` |
| 32 | `effectiveFrom` | `28` | `p-use` `(42,43)/(42,44)` | `28-29-31-S_33→39-40-42-43` / `28-29-31-S_33→39-40-42-44` |
| 33 | `effectiveFrom` | `28` | `p-use` `(45,46)/(45,47)` | `28-29-31-S_33→39-40-42-44-45-46` / `28-29-31-S_33→39-40-42-44-45-47` |
| 34 | `effectiveFrom` | `28` | `p-use` `(51,52)/(51,53)`; `c-use` đỉnh `54` | `28-29-31-S_33→50-51-52-54` / `28-29-31-S_33→50-51-53-54` |
| 35 | `effectiveTo` | `33` | `p-use` `(34,35)/(34,36)` | `33-34-35` / `33-34-36` |
| 36 | `effectiveTo` | `33` | `p-use` `(42,43)/(42,44)` | `33-34-36-37-39-40-42-43` / `33-34-36-37-39-40-42-44` |
| 37 | `effectiveTo` | `33` | `c-use` đỉnh `54` | `33-S_33→50-51-52-54` / `33-S_33→50-51-53-54` |
| 38 | `orgUnitId` | `36` | `p-use` `(37,38)/(37,39)`; `c-use` đỉnh `54` | `36-37-38`, `36-37-39-S_39→50-51-52-54`, `36-37-39-S_39→50-51-53-54` |
| 39 | `fileName` | `39` | `p-use` `(40,41)/(40,42)`; `c-use` đỉnh `54` | `39-40-41`, `39-40-42-44-45-47-48-50-51-52-54`, `39-40-42-44-45-47-48-50-51-53-54` |
| 40 | `existing` | `44` | `p-use` `(45,46)/(45,47)` | `44-45-46` / `44-45-47` |
| 41 | `duplicated` | `47` | `p-use` `(48,49)/(48,50)` | `47-48-49` / `47-48-50` |
| 42 | `status` | `52` | `c-use` `54, 58`; `p-use` `(55,57)` | `52-54`, `52-54-55-57`, `52-54-55-57-58` *(qua `(55,56)` bất khả thi)* |
| 43 | `status` | `53` | `c-use` `54, 58`; `p-use` `(55,56)` | `53-54`, `53-54-55-56`, `53-54-55-56-57-58` *(qua `(55,57)` bất khả thi)* |
| 44 | `created` | `54` | `c-use` đỉnh `57, 58` | `54-55-57-58` (qua `52`), `54-55-56-57-58` (qua `53`) |

*Phân tích bất khả thi:* Trên đoạn `50–58`, biến `status` được gán hằng `"not_effective"` ở `52` (khi `effectiveFrom > today`) và `"valid"` ở `53` (khi `effectiveFrom ≤ today`). Vì vậy hai `du-path` đi chéo `52-54-55-56` (`"not_effective" === "valid"`) và `53-54-55-57` (`"valid" !== "valid"`) có hệ điều kiện mâu thuẫn nên **bất khả thi**, không tính vào tập `du-path` cần phủ.

*Complete-path thực thi được* (24 đường từ đỉnh `0` tới đỉnh kết thúc, khớp với `Tc1 … Tc24`):
- **P1** = `0-1-2-4-5-7-8-10-11-13-14-16-18-20-21-23-24-26-28-29-31-33-34-36-37-39-40-42-44-45-47-48-50-51-52-54-55-57-58` (HĐ `"Chưa có hiệu lực"`, có tệp PDF)
- **P2** = `0-1-2-4-5-7-8-10-11-13-14-16-18-20-21-23-24-26-28-29-31-33-34-36-37-39-40-42-44-45-47-48-50-51-53-54-55-56-57-58` (HĐ `"Còn hiệu lực"`, cập nhật nhân sự)
- **P3** = `0-1-2-3` (Mã nhân sự rỗng)
- **P4** = `0-1-2-4-5-6` (Mã nhân sự không tồn tại)
- **P5** = `0-1-2-4-5-7-8-9` (Loại HĐ ngừng sử dụng)
- **P6** = `0-1-2-4-5-7-8-10-11-12` (Vượt số lần ký loại HĐ)
- **P7** = `0-1-2-4-5-7-8-10-11-13-14-15` (Số HĐ rỗng)
- **P8** = `0-1-2-4-5-7-8-10-11-13-14-16-17` (Số HĐ sai ký tự)
- **P9** = `0-1-2-4-5-7-8-10-11-13-14-16-18-19` (Ngày ký rỗng)
- **P10** = `0-1-2-4-5-7-8-10-11-13-14-16-18-20-21-22` (Ngày ký không có thật)
- **P11** = `0-1-2-4-5-7-8-10-11-13-14-16-18-20-21-23-24-25` (Ngày ký sau hôm nay)
- **P12** = `0-1-2-4-5-7-8-10-11-13-14-16-18-20-21-23-24-26-27` (Ngày hiệu lực rỗng)
- **P13** = `0-1-2-4-5-7-8-10-11-13-14-16-18-20-21-23-24-26-28-29-30` (Ngày hiệu lực không hợp lệ)
- **P14** = `0-1-2-4-5-7-8-10-11-13-14-16-18-20-21-23-24-26-28-29-31-32` (Ngày hết hạn rỗng)
- **P15** = `0-1-2-4-5-7-8-10-11-13-14-16-18-20-21-23-24-26-28-29-31-33-34-35` (Ngày hết hạn không hợp lệ)
- **P16** = `0-1-2-4-5-7-8-10-11-13-14-16-18-20-21-23-24-26-28-29-31-33-34-36-37-38` (Đơn vị công tác rỗng)
- **P17** = `0-1-2-4-5-7-8-10-11-13-14-16-18-20-21-23-24-26-28-29-31-33-34-36-37-39-40-41` (Tệp không phải PDF)
- **P18** = `0-1-2-4-5-7-8-10-11-13-14-16-18-20-21-23-24-26-28-29-31-33-34-36-37-39-40-42-43` (Ngày hết hạn ≤ hiệu lực)
- **P19** = `0-1-2-4-5-7-8-10-11-13-14-16-18-20-21-23-24-26-28-29-31-33-34-36-37-39-40-42-44-45-46` (Trùng HĐ cũ)
- **P20** = `0-1-2-4-5-7-8-10-11-13-14-16-18-20-21-23-24-26-28-29-31-33-34-36-37-39-40-42-44-45-47-48-49` (Số HĐ đã tồn tại)
- **P21** = `0-1-2-4-5-6` (C3 `5b=T`: nhân sự đang `"valid"`)
- **P22** = `0-1-2-4-5-7-8-9` (C3 `8a=T`: loại HĐ không tồn tại)
- **P23** = `0-1-2-4-5-7-8-10-11-13-14-16-18-20-21-23-24-26-28-29-31-33-34-36-37-39-40-42-44-45-47-48-50-51-52-54-55-57-58` (C3 `40a=F`: không nhập nội dung & không tải tệp)
- **P24** = `0-1-2-4-5-7-8-10-11-13-14-16-18-20-21-23-24-26-28-29-31-33-34-36-37-39-40-42-43` (C3 `42b=T`: thời hạn thiếu 1 ngày)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `employeeId` | `{P1}`: đi qua `0-1` tới `c-use` duy nhất ở đỉnh `1`. | `{P1}`: chỉ có 1 đỉnh `c-use` tại `1`. | không áp dụng – không xuất hiện trong `p-use`. | `{P1}`: chỉ có 1 `du-path` đơn `0-1`. |
| `data` | `{P1}`: đi qua `0-..-7` tới `c-use` đầu tiên tại `7`. | `{P1}`: `P1` đi thẳng xuống `54` nên phủ đủ cả 8 đỉnh `c-use` (`7, 13, 20, 28, 33, 36, 39, 54`). | `{P1, P9, P12, P14}`: `P9` phủ `(18,19)`, `P12` phủ `(26,27)`, `P14` phủ `(31,32)`, `P1` phủ các cạnh `F`. | `{P1, P2, P9, P12, P14}`: cần thêm `P2` để phủ `du-path` thứ hai từ `0` tới `54` qua nhánh `51F → 53 → 54`. |
| `actorUserId` | `{P1}`: đi qua nhánh `52` tới `c-use` tại `57`. | `{P1}`: chỉ có 1 đỉnh `c-use` tại `57`. | không áp dụng – không xuất hiện trong `p-use`. | `{P1, P2}`: có 2 `du-path` khả thi tới `57` tách tại `51` (`51T→52→54→55F→57` ở `P1` và `51F→53→54→55T→56→57` ở `P2`). |
| `empId` | `{P1}`: đi qua `1-2-4` tới `c-use` ở đỉnh `4`. | `{P2}`: `P2` đi qua đủ 5 đỉnh `c-use` (`4, 10, 44, 54, 56`), riêng `56` chỉ đi được qua `53`. | `{P1, P3}`: `P3` phủ `(2,3)`, `P1` phủ `(2,4)`. | `{P1, P2, P3}`: thêm `P1` để phủ `du-path` qua `52` tới `54` (`1-..-52-54`). |
| `employee` | `{P1}`: đi qua `4-5-7`. | không áp dụng – chỉ kiểm tra ở `if` (không có `c-use`). | `{P1, P4}` (và `P21` cho C3): `P4/P21` phủ `(5,6)`, `P1` phủ `(5,7)`. | `{P1, P4}` (kèm `P21` ở C3): có 2 `du-path` đơn `4-5-6` và `4-5-7`. |
| `type` | `{P1}`: đi qua `7-8-10`. | `{P1}`: `P1` qua đủ 2 đỉnh `c-use` tại `10` và `54`. | `{P1, P5, P6, P18}` (và `P22, P24` cho C3): `P5/P22` phủ `(8,9)`, `P6` phủ `(11,12)`, `P18/P24` phủ `(42,43)`, `P1` phủ các cạnh `F`. | `{P1, P2, P5, P6, P18}` (kèm `P22, P24`): thêm `P2` để phủ `du-path` qua `53` tới `54`. |
| `signedCount` | `{P1}`: đi qua `10-11-13`. | không áp dụng – chỉ kiểm tra điều kiện tại `11`. | `{P1, P6}`: `P6` phủ `(11,12)`, `P1` phủ `(11,13)`. | `{P1, P6}`: có đúng 2 `du-path` đơn `10-11-12` và `10-11-13`. |
| `contractNo` | `{P1}`: đi qua `13-14-16-..-47`. | `{P1}`: `P1` đi qua đủ 3 đỉnh `c-use` (`47, 54, 58`). | `{P1, P7, P8}`: `P7` phủ `(14,15)`, `P8` phủ `(16,17)`, `P1` phủ `(14,16)` và `(16,18)`. | `{P1, P2, P7, P8}`: thêm `P2` để phủ `du-path` thứ hai qua `53 → 54 → 55 → 56 → 57 → 58`. |
| `signedOn` | `{P1}`: đi qua `20-21-23-24-26`. | `{P1}`: `P1` qua đỉnh `c-use` duy nhất tại `54`. | `{P1, P10, P11}`: `P10` phủ `(21,22)`, `P11` phủ `(24,25)`, `P1` phủ các cạnh `F`. | `{P1, P2, P10, P11}`: thêm `P2` để phủ `du-path` qua `53` tới `54`. |
| `today` | `{P1}`: đi qua `23-24-26`. | không áp dụng – chỉ kiểm tra tại `24` và `51`. | `{P1, P2, P11}`: `P11` phủ `(24,25)`, `P1` phủ `(51,52)`, `P2` phủ `(51,53)`. | `{P1, P2, P11}`: mỗi cặp `def–use` chỉ có 1 `du-path` đơn. |
| `effectiveFrom` | `{P1}`: đi qua `28-29-31-..-42`. | `{P1}`: `P1` qua đỉnh `c-use` duy nhất tại `54`. | `{P1, P2, P13, P18, P19}`: `P13` phủ `(29,30)`, `P18` phủ `(42,43)`, `P19` phủ `(45,46)`, `P1` phủ `(51,52)`, `P2` phủ `(51,53)`. | `{P1, P2, P13, P18, P19}`: đã phủ cả 2 `du-path` qua `52` (`P1`) và `53` (`P2`) tới `54`. |
| `effectiveTo` | `{P1}`: đi qua `33-34-36-..-42`. | `{P1}`: `P1` qua đỉnh `c-use` duy nhất tại `54`. | `{P1, P15, P18}`: `P15` phủ `(34,35)`, `P18` phủ `(42,43)`, `P1` phủ các cạnh `F`. | `{P1, P2, P15, P18}`: thêm `P2` để phủ `du-path` qua `53` tới `54`. |
| `orgUnitId` | `{P1}`: đi qua `36-37-39`. | `{P1}`: `P1` qua đỉnh `c-use` duy nhất tại `54`. | `{P1, P16}`: `P16` phủ `(37,38)`, `P1` phủ `(37,39)`. | `{P1, P2, P16}`: thêm `P2` để phủ `du-path` qua `53` tới `54`. |
| `fileName` | `{P1}`: đi qua `39-40-42`. | `{P1}`: `P1` qua đỉnh `c-use` duy nhất tại `54`. | `{P1, P17}` (và `P23` cho C3): `P17` phủ `(40,41)`, `P1/P23` phủ `(40,42)`. | `{P1, P2, P17}` (kèm `P23`): thêm `P2` để phủ `du-path` qua `53` tới `54`. |
| `existing` | `{P1}`: đi qua `44-45-47`. | không áp dụng – chỉ kiểm tra tại `45`. | `{P1, P19}`: `P19` phủ `(45,46)`, `P1` phủ `(45,47)`. | `{P1, P19}`: có đúng 2 `du-path` đơn `44-45-46` và `44-45-47`. |
| `duplicated` | `{P1}`: đi qua `47-48-50`. | không áp dụng – chỉ kiểm tra tại `48`. | `{P1, P20}`: `P20` phủ `(48,49)`, `P1` phủ `(48,50)`. | `{P1, P20}`: có đúng 2 `du-path` đơn `47-48-49` và `47-48-50`. |
| `status` | `{P1, P2}`: `P1` qua `def` ở `52`, `P2` qua `def` ở `53`. | `{P1, P2}`: `P1` phủ `52 → 54, 58`; `P2` phủ `53 → 54, 58`. | `{P1, P2}`: `P1` phủ `(55,57)`, `P2` phủ `(55,56)` (hai đường chéo bất khả thi). | `{P1, P2}`: phủ đủ 100% `du-path` khả thi của cả 2 điểm `def` (`52` và `53`). |
| `created` | `{P1}`: đi qua `54-55-57`. | `{P1, P2}`: `P1` phủ `54-55-57-58`; `P2` phủ `54-55-56-57-58` tới đủ `57, 58`. | không áp dụng – không xuất hiện trong `p-use`. | `{P1, P2}`: có 2 `du-path` khả thi tách tại nhánh `55`. |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:* Lấy hội điều kiện các cạnh dọc theo `P1 … P24`, rút gọn sang dạng khẳng định và đối chiếu dữ liệu mẫu của Đặc tả để chọn nghiệm:

| Đường | Hệ điều kiện rút gọn | Nghiệm (đầu vào) |
| :---: | :--- | :--- |
| `P1` | `empId && employee && status !== "valid" && type && type.status === "active" && signedCount < 1 + maxRenewals && contractNo && isValidContractNo && signedOn && signedOn <= today && effectiveFrom && effectiveTo && orgUnitId && (!fileName \|\| isPdf) && effectiveTo > effectiveFrom && isDurationWithin && !overlap && !duplicated && effectiveFrom > today` | `CB2026101`, `STD` (`10/10/2026` – `09/10/2028`, `HD_2026_101.pdf`) |
| `P2` | Như `P1`, thay điều kiện cuối bằng `effectiveFrom <= today` | `CB2026101`, `STD` với `effectiveFrom = "09/10/2026"`, `effectiveTo = "08/10/2028"` |
| `P3` | `!empId` | `employeeId = ""` |
| `P4 / P21` | `empId && (!employee \|\| employee.contractStatus === "valid")` | `P4: "CB9999999"` / `P21: "CB2026105"` |
| `P5 / P22` | `... && employee && status !== "valid" && (!type \|\| type.status !== "active")` | `P5: L2` / `P22: "L999"` |
| `P6` | `... && type.status === "active" && signedCount >= 1 + maxRenewals` | `CB2026106`, `L1` |
| `P7` | `... && signedCount < 1 + maxRenewals && !contractNo` | `contractNo = ""` |
| `P8` | `... && contractNo && !isValidContractNo(contractNo)` | `contractNo = "hđ 2026#101"` |
| `P9` | `... && isValidContractNo && !data.signedOn.trim()` | `signedOn = ""` |
| `P10` | `... && data.signedOn.trim() && !toIsoDate(signedOn)` | `signedOn = "31/09/2026"` |
| `P11` | `... && signedOn && signedOn > today` | `signedOn = "10/10/2026"` |
| `P12` | `... && signedOn <= today && !data.effectiveFrom.trim()` | `effectiveFrom = ""` |
| `P13` | `... && data.effectiveFrom.trim() && !toIsoDate(effectiveFrom)` | `effectiveFrom = "abc"` |
| `P14` | `... && effectiveFrom && !data.effectiveTo.trim()` | `effectiveTo = ""` |
| `P15` | `... && data.effectiveTo.trim() && !toIsoDate(effectiveTo)` | `effectiveTo = "30/02/2028"` |
| `P16` | `... && effectiveTo && !orgUnitId` | `orgUnitId = ""` |
| `P17` | `... && orgUnitId && fileName && !isPdfFile(fileName)` | `fileName = "HD_2026_101.docx"` |
| `P18 / P24` | `... && (!fileName \|\| isPdf) && (effectiveTo <= effectiveFrom \|\| !isDurationWithin(...))` | `P18: "01/01/2026"` / `P24: "08/10/2027"` |
| `P19` | `... && isDurationWithin && hasContractOverlap(effectiveFrom, existing)` | `CB2026102`, `effectiveFrom = "24/10/2026"` |
| `P20` | `... && !overlap && duplicated` | `contractNo = "HĐ-2025-102"` |
| `P23` | Như `P1` với `fileName === ""` | `CB2026101`, `STD` với `content = ""`, `fileName = undefined` |

| Mã ca | Đường đi | Đầu vào chính (khác `STD`) | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :---: | :---: | :--- | :--- | :--- | :--- |
| **DF1** | `P1` | `CB2026101`, `STD` (`effectiveFrom = "10/10/2026"`) | Tạo HĐ `"not_effective"`, ghi audit log | Đúng như mong đợi | `All-defs` 17/18 biến (trừ `53`); `All-c-uses` `employeeId, data, type, signedOn, effectiveFrom, effectiveTo, orgUnitId, fileName`; `status` tại `52`; `p-use` `(51,52), (55,57)` |
| **DF2** | `P2` | `effectiveFrom = "09/10/2026"`, `effectiveTo = "08/10/2028"` | Tạo HĐ `"valid"`, cập nhật nhân sự `"valid"` | Đúng như mong đợi | `All-defs` `status` tại `53`; `All-c-uses` `empId` (56), `actorUserId`, `contractNo`, `created`; `p-use` `(51,53), (55,56)` |
| **DF3** | `P3` | `employeeId = ""` | Lỗi `"Không thể tạo hợp đồng mới"` | Đúng như mong đợi | `All-p-uses` `empId` tại `(2,3)` |
| **DF4** | `P4` | `employeeId = "CB9999999"` | Lỗi `"Không thể tạo hợp đồng mới"` | Đúng như mong đợi | `All-p-uses` `employee` tại `(5,6)` |
| **DF5** | `P5` | `contractTypeId = "L2"` | Lỗi `"Loại hợp đồng đã ngừng sử dụng"` | Đúng như mong đợi | `p-use` `type` tại `(8,9)` |
| **DF6** | `P6` | `CB2026106`, `L1` | Lỗi `"Vui lòng chọn loại hợp đồng khác."` | Đúng như mong đợi | `All-p-uses` `signedCount` tại `(11,12)` |
| **DF7** | `P7` | `contractNo = ""` | Lỗi `"Số hợp đồng không được để trống"` | Đúng như mong đợi | `p-use` `contractNo` tại `(14,15)` |
| **DF8** | `P8` | `contractNo = "hđ 2026#101"` | Lỗi `"Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /"` | Đúng như mong đợi | `All-p-uses` `contractNo` tại `(16,17)` |
| **DF9** | `P9` | `signedOn = ""` | Lỗi `"Ngày ký không được để trống"` | Đúng như mong đợi | `p-use` `data` tại `(18,19)` |
| **DF10** | `P10` | `signedOn = "31/09/2026"` | Lỗi `"Ngày ký không hợp lệ"` | Đúng như mong đợi | `p-use` `signedOn` tại `(21,22)` |
| **DF11** | `P11` | `signedOn = "10/10/2026"` | Lỗi `"Ngày ký không được trong tương lai"` | Đúng như mong đợi | `All-p-uses` `signedOn` tại `(24,25)` |
| **DF12** | `P12` | `effectiveFrom = ""` | Lỗi `"Ngày hiệu lực không được để trống"` | Đúng như mong đợi | `p-use` `data` tại `(26,27)` |
| **DF13** | `P13` | `effectiveFrom = "abc"` | Lỗi `"Ngày hiệu lực không hợp lệ"` | Đúng như mong đợi | `p-use` `effectiveFrom` tại `(29,30)` |
| **DF14** | `P14` | `effectiveTo = ""` | Lỗi `"Ngày hết hạn không được để trống"` | Đúng như mong đợi | `All-p-uses` `data` tại `(31,32)` |
| **DF15** | `P15` | `effectiveTo = "30/02/2028"` | Lỗi `"Ngày hết hạn không hợp lệ"` | Đúng như mong đợi | `All-p-uses` `effectiveTo` tại `(34,35)` |
| **DF16** | `P16` | `orgUnitId = ""` | Lỗi `"Vui lòng chọn đơn vị công tác"` | Đúng như mong đợi | `All-p-uses` `orgUnitId` tại `(37,38)` |
| **DF17** | `P17` | `fileName = "HD_2026_101.docx"` | Lỗi `"Chỉ chấp nhận tệp PDF"` | Đúng như mong đợi | `All-p-uses` `fileName` tại `(40,41)` |
| **DF18** | `P18` | `effectiveTo = "01/01/2026"` | Lỗi thời gian HĐ (`effectiveTo <= effectiveFrom`) | Đúng như mong đợi | `p-use` `effectiveTo, effectiveFrom` tại `(42,43)` |
| **DF19** | `P19` | `CB2026102`, `effectiveFrom = "24/10/2026"` | Lỗi trùng thời gian HĐ cũ | Đúng như mong đợi | `All-p-uses` `effectiveFrom, existing` tại `(45,46)` |
| **DF20** | `P20` | `contractNo = "HĐ-2025-102"` | Lỗi `"Số hợp đồng đã tồn tại"` | Đúng như mong đợi | `All-p-uses` `duplicated` tại `(48,49)` |
| **DF21** | `P21` | `employeeId = "CB2026105"` | Lỗi `"Không thể tạo hợp đồng mới"` | Đúng như mong đợi | `p-use` `employee` nhánh con `5b = T` |
| **DF22** | `P22` | `contractTypeId = "L999"` | Lỗi `"Loại hợp đồng đã ngừng sử dụng"` | Đúng như mong đợi | `p-use` `type` nhánh con `8a = T` |
| **DF23** | `P23` | `content = ""`, `fileName = undefined` | Tạo HĐ không nội dung, không tệp | Đúng như mong đợi | `p-use` `fileName` nhánh con `40a = F` |
| **DF24** | `P24` | `effectiveTo = "08/10/2027"` | Lỗi thời hạn thiếu 1 ngày | Đúng như mong đợi | `All-p-uses` `type` tại nhánh con `42b = T` |

*Kết luận dòng dữ liệu:* Bộ 24 ca **`{DF1 … DF24}`** (trùng `Tc1 … Tc24`, **0 ca bổ sung**) đạt **All-du-paths** cho toàn bộ **18 biến** trong `createContract`, do đó đồng thời đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.27: CHỈNH SỬA HỢP ĐỒNG LAO ĐỘNG CHƯA CÓ HIỆU LỰC

*Quy ước:* Đối tượng kiểm thử hộp trắng là hàm `updateContract(contractId, data, actorUserId)` trong `src/contracts/contracts.service.ts` (cài đặt đầy đủ theo đặc tả UC 1.27). Ngày hệ thống mặc định qua `db.today()` là `"2026-10-09"`. Trường `data.fileName` để trống (`""`) khi giữ nguyên tệp cũ đang lưu trên HĐ.

**a) Mã nguồn và đánh số câu lệnh**

```ts
export async function updateContract(
  contractId: string,
  data: ContractFormData,
  actorUserId: string
) {
  const contractNo = data.contractNo.trim();                                    // 1
  if (!contractNo) {                                                            // 2
    throw new Error("Số hợp đồng không được để trống");                         // 3
  }
  if (!isValidContractNo(contractNo)) {                                         // 4
    throw new Error("Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /");      // 5
  }
  if (!data.signedOn.trim()) {                                                  // 6
    throw new Error("Ngày ký không được để trống");                             // 7
  }
  const signedOn = toIsoDate(data.signedOn);                                    // 8
  if (!signedOn) {                                                              // 9
    throw new Error("Ngày ký không hợp lệ");                                    // 10
  }
  const today = db.today();                                                     // 11
  if (signedOn > today) {                                                       // 12
    throw new Error("Ngày ký không được trong tương lai");                      // 13
  }
  if (!data.effectiveFrom.trim()) {                                             // 14
    throw new Error("Ngày hiệu lực không được để trống");                       // 15
  }
  const effectiveFrom = toIsoDate(data.effectiveFrom);                          // 16
  if (!effectiveFrom) {                                                         // 17
    throw new Error("Ngày hiệu lực không hợp lệ");                              // 18
  }
  if (!data.effectiveTo.trim()) {                                               // 19
    throw new Error("Ngày hết hạn không được để trống");                        // 20
  }
  const effectiveTo = toIsoDate(data.effectiveTo);                              // 21
  if (!effectiveTo) {                                                           // 22
    throw new Error("Ngày hết hạn không hợp lệ");                               // 23
  }
  const orgUnitId = data.orgUnitId.trim();                                      // 24
  if (!orgUnitId) {                                                             // 25
    throw new Error("Vui lòng chọn đơn vị công tác");                           // 26
  }
  const fileName = trimOptional(data.fileName);                                 // 27
  if (fileName && !isPdfFile(fileName)) {                                       // 28
    throw new Error("Chỉ chấp nhận tệp PDF");                                   // 29
  }
  const contract = await db.findContract(contractId);                           // 30
  if (!contract) {                                                              // 31
    throw new Error("Không tìm thấy hợp đồng");                                 // 32
  }
  if (contract.status !== "not_effective" || contract.effectiveFrom <= today) { // 33
    throw new Error("Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.");           // 34
  }
  if (effectiveFrom <= today) {                                                 // 35
    throw new Error("Ngày hiệu lực phải sau ngày hiện tại");                    // 36
  }
  const type = await db.findContractType(data.contractTypeId);                  // 37
  if (                                                                          // 38
    effectiveTo <= effectiveFrom ||
    !isDurationWithin(effectiveFrom, effectiveTo, type.minMonths, type.maxMonths)
  ) {
    throw new Error("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"); // 39
  }
  const others = await db.findOtherEmployeeContracts(contract.employeeId, contractId); // 40
  if (hasContractOverlap(effectiveFrom, others)) {                              // 41
    throw new Error("Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"); // 42
  }
  const duplicated = await db.findOtherContractByNo(contractNo, contractId);    // 43
  if (duplicated) {                                                             // 44
    throw new Error("Số hợp đồng đã tồn tại");                                  // 45
  }
  const updated = await db.updateContract(contractId, {                         // 46
    contractTypeId: data.contractTypeId,
    contractNo,
    signedOn,
    effectiveFrom,
    effectiveTo,
    orgUnitId,
    content: trimOptional(data.content),
    fileName: resolveFileName(fileName, contract.fileName),
  });
  await db.insertAuditLog(actorUserId, "UPDATE", contractId);                   // 47
  return {                                                                      // 48
    id: updated.id,
    contractNo,
    status: contract.status,
    message: "Cập nhật hợp đồng thành công",
  };
}
```

*Ghi chú:*
- Sử dụng thêm `resolveFileName(newFileName, existingFileName)` trong `src/contracts/helpers.ts`: nếu người dùng không tải tệp mới (`fileName === ""`), giữ nguyên `contract.fileName`; nếu có tải tệp `.pdf` mới, cập nhật bằng tệp mới.

*Đối chiếu mã nguồn với đặc tả:*
- **RB1 (nút "Sửa hợp đồng" khi mở chi tiết):** kiểm tra trên giao diện; ngoài ra khi gửi lưu vẫn kiểm tra lại trạng thái HĐ ở câu `33–34`.
- **RB2 (X3–X9 – câu 1–29):** kiểm tra lần lượt Số HĐ (`1–5`), Ngày ký (`6–13`), Ngày hiệu lực (`14–18`), Ngày hết hạn (`19–23`), Đơn vị (`24–26`), Tệp mới (`27–29`), dừng ở lỗi đầu tiên.
- **RB3 (X1 ↔ hôm nay – câu 30–34):** kiểm tra HĐ còn tồn tại trong CSDL (`30–32`), trạng thái `"not_effective"` và Ngày hiệu lực hiện có `> hôm nay` (`33–34`).
- **RB4 (X5 ↔ hôm nay – câu 35–36):** Ngày hiệu lực mới phải `> hôm nay`.
- **RB5 (X2, X5, X6 – câu 37–42):** kiểm tra thứ tự ngày và thời hạn `[12, 36]` tháng (`37–39`), sau đó kiểm tra trùng thời gian với các HĐ khác của cùng nhân sự qua `terminatedOn || effectiveTo` (`40–42`).
- **RB6 (X3 ↔ CSDL – câu 43–45):** kiểm tra Số HĐ không trùng HĐ khác (`findOtherContractByNo`, bỏ qua chính `contractId`).
- **RB7 (câu 46–48):** cập nhật dữ liệu HĐ, ghi nhật ký chỉnh sửa (`"UPDATE"`) và trả kết quả giữ trạng thái `"not_effective"`.

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

Hàm `updateContract` gồm **48 câu lệnh** (`1..48`), trong đó có **17 điểm quyết định** (`2, 4, 6, 9, 12, 14, 17, 19, 22, 25, 28, 31, 33, 35, 38, 41, 44`) tương ứng **34 nhánh** Đúng/Sai (`T`/`F`); **17 lệnh `throw`** (`3, 5, 7, 10, 13, 15, 18, 20, 23, 26, 29, 32, 34, 36, 39, 42, 45`) và lệnh `return` ở câu `48` nối về `KT`. Nút `24` là lệnh tuần tự `const orgUnitId = data.orgUnitId.trim();` trước nút quyết định `25`.

```mermaid
flowchart TD
  S0(["Bắt đầu"]) --> N1["1: contractNo = trim"]
  N1 --> N2{"2: !contractNo"}
  N2 -->|T| N3["3: throw Số HĐ trống"] --> KT(["Kết thúc"])
  N2 -->|F| N4{"4: !isValidContractNo"}
  N4 -->|T| N5["5: throw Sai ký tự Số HĐ"] --> KT
  N4 -->|F| N6{"6: !signedOn.trim()"}
  N6 -->|T| N7["7: throw Ngày ký trống"] --> KT
  N6 -->|F| N8["8: signedOn = toIsoDate"]
  N8 --> N9{"9: !signedOn"}
  N9 -->|T| N10["10: throw Ngày ký sai"] --> KT
  N9 -->|F| N11["11: today = db.today()"]
  N11 --> N12{"12: signedOn > today"}
  N12 -->|T| N13["13: throw Ngày ký tương lai"] --> KT
  N12 -->|F| N14{"14: !effectiveFrom.trim()"}
  N14 -->|T| N15["15: throw Hiệu lực trống"] --> KT
  N14 -->|F| N16["16: effectiveFrom = toIsoDate"]
  N16 --> N17{"17: !effectiveFrom"}
  N17 -->|T| N18["18: throw Hiệu lực sai"] --> KT
  N17 -->|F| N19{"19: !effectiveTo.trim()"}
  N19 -->|T| N20["20: throw Hết hạn trống"] --> KT
  N19 -->|F| N21["21: effectiveTo = toIsoDate"]
  N21 --> N22{"22: !effectiveTo"}
  N22 -->|T| N23["23: throw Hết hạn sai"] --> KT
  N22 -->|F| N24["24: orgUnitId = trim"]
  N24 --> N25{"25: !orgUnitId"}
  N25 -->|T| N26["26: throw Đơn vị trống"] --> KT
  N25 -->|F| N27["27: fileName = trimOptional"]
  N27 --> N28{"28: fileName && !isPdfFile"}
  N28 -->|T| N29["29: throw Chỉ nhận PDF"] --> KT
  N28 -->|F| N30["30: findContract"]
  N30 --> N31{"31: !contract"}
  N31 -->|T| N32["32: throw Không tìm thấy HĐ"] --> KT
  N31 -->|F| N33{"33: status !== not_effective || c.from <= today"}
  N33 -->|T| N34["34: throw Chỉ sửa HĐ chưa hiệu lực"] --> KT
  N33 -->|F| N35{"35: effectiveFrom <= today"}
  N35 -->|T| N36["36: throw Hiệu lực <= hôm nay"] --> KT
  N35 -->|F| N37["37: findContractType"]
  N37 --> N38{"38: to <= from || !isDurationWithin"}
  N38 -->|T| N39["39: throw E1 thời hạn"] --> KT
  N38 -->|F| N40["40: findOtherEmployeeContracts"]
  N40 --> N41{"41: hasContractOverlap"}
  N41 -->|T| N42["42: throw E1 trùng HĐ trước"] --> KT
  N41 -->|F| N43["43: findOtherContractByNo"]
  N43 --> N44{"44: duplicated"}
  N44 -->|T| N45["45: throw Số HĐ đã tồn tại"] --> KT
  N44 -->|F| N46["46: updateContract"] --> N47["47: insertAuditLog"] --> N48["48: return kết quả"] --> KT
```

*(Lưu ý: nút `24` là lệnh tuần tự `const orgUnitId = data.orgUnitId.trim();` trước nút quyết định `25`.)*

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* Hàm có **17 lệnh `throw`** nằm trên 17 nhánh thoát lỗi riêng (`3, 5, 7, 10, 13, 15, 18, 20, 23, 26, 29, 32, 34, 36, 39, 42, 45`) và **1 đường đi hoàn chỉnh** xuống khối cập nhật `46 → 47 → 48`. Do đó cần **18 đường đi riêng (`Tc1 … Tc18`)** để thực thi hết 48/48 câu lệnh. Dữ liệu mặc định `STD` của UC 1.27 sửa hợp đồng `hd-130` (`HĐ-2026-130` `"not_effective"`) thành `HĐ-2026-130A`, ngày ký `01/10/2026`, hiệu lực `20/10/2026`, hết hạn `19/10/2028`, đơn vị `KHOA_CNTT`, tệp `""` (giữ tệp cũ `HD_2026_130.pdf`).

| Mã ca | Đường đi (`S0 → KT`) | Đầu vào (khác `STD`) | Đầu ra mong đợi | Đầu ra thực tế | Câu lệnh mới phủ | Phủ cộng dồn | Nguồn hộp đen |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| **Tc1** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 25 → 27 → 28 → 30 → 31 → 33 → 35 → 37 → 38 → 40 → 41 → 43 → 44 → 46 → 47 → 48 → KT` | `contractId = "hd-130"`, `data = STD` (`fileName = ""` giữ tệp cũ) | `"Cập nhật hợp đồng thành công"`, giữ `HD_2026_130.pdf`, ghi audit log `"UPDATE"` | Đúng như mong đợi | `1, 2, 4, 6, 8, 9, 11, 12, 14, 16, 17, 19, 21, 22, 24, 25, 27, 28, 30, 31, 33, 35, 37, 38, 40, 41, 43, 44, 46, 47, 48` | `31/48` | **TC_UC1.27_22** |
| **Tc2** | `S0 → 1 → 2 → 3 → KT` | `contractNo = ""` | Lỗi `"Số hợp đồng không được để trống"` | Đúng như mong đợi | `3` | `32/48` | **TC_UC1.27_04** |
| **Tc3** | `S0 → 1 → 2 → 4 → 5 → KT` | `contractNo = "hđ 2026#130"` | Lỗi `"Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /"` | Đúng như mong đợi | `5` | `33/48` | **TC_UC1.27_05** |
| **Tc4** | `S0 → 1 → 2 → 4 → 6 → 7 → KT` | `signedOn = ""` | Lỗi `"Ngày ký không được để trống"` | Đúng như mong đợi | `7` | `34/48` | **TC_UC1.27_06** |
| **Tc5** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 10 → KT` | `signedOn = "31/09/2026"` | Lỗi `"Ngày ký không hợp lệ"` | Đúng như mong đợi | `10` | `35/48` | **TC_UC1.27_07** |
| **Tc6** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 13 → KT` | `signedOn = "10/10/2026"` | Lỗi `"Ngày ký không được trong tương lai"` | Đúng như mong đợi | `13` | `36/48` | **TC_UC1.27_08** |
| **Tc7** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 15 → KT` | `effectiveFrom = ""` | Lỗi `"Ngày hiệu lực không được để trống"` | Đúng như mong đợi | `15` | `37/48` | **TC_UC1.27_09** |
| **Tc8** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 18 → KT` | `effectiveFrom = "31/11/2026"` | Lỗi `"Ngày hiệu lực không hợp lệ"` | Đúng như mong đợi | `18` | `38/48` | **TC_UC1.27_10** |
| **Tc9** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 19 → 20 → KT` | `effectiveTo = ""` | Lỗi `"Ngày hết hạn không được để trống"` | Đúng như mong đợi | `20` | `39/48` | **TC_UC1.27_11** |
| **Tc10** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 19 → 21 → 22 → 23 → KT` | `effectiveTo = "30/02/2028"` | Lỗi `"Ngày hết hạn không hợp lệ"` | Đúng như mong đợi | `23` | `40/48` | **TC_UC1.27_12** |
| **Tc11** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 25 → 26 → KT` | `orgUnitId = ""` | Lỗi `"Vui lòng chọn đơn vị công tác"` | Đúng như mong đợi | `26` | `41/48` | **TC_UC1.27_13** |
| **Tc12** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 25 → 27 → 28 → 29 → KT` | `fileName = "HD_2026_130.docx"` | Lỗi `"Chỉ chấp nhận tệp PDF"` | Đúng như mong đợi | `29` | `42/48` | **TC_UC1.27_14** |
| **Tc13** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 25 → 27 → 28 → 30 → 31 → 32 → KT` | `contractId = "hd-deleted"` (không tồn tại) | Lỗi `"Không tìm thấy hợp đồng"` | Đúng như mong đợi | `32` | `43/48` | **TC_UC1.27_41** |
| **Tc14** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 25 → 27 → 28 → 30 → 31 → 33 → 34 → KT` | `contractId = "hd-131"` (`status = "valid"`) | Lỗi `"Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."` | Đúng như mong đợi | `34` | `44/48` | **TC_UC1.27_01** |
| **Tc15** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 25 → 27 → 28 → 30 → 31 → 33 → 35 → 36 → KT` | `effectiveFrom = "09/10/2026"` (`≤ today`) | Lỗi `"Ngày hiệu lực phải sau ngày hiện tại"` | Đúng như mong đợi | `36` | `45/48` | **TC_UC1.27_16** |
| **Tc16** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 25 → 27 → 28 → 30 → 31 → 33 → 35 → 37 → 38 → 39 → KT` | `effectiveTo = "20/10/2025"` (`≤ effectiveFrom`) | Lỗi `"Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"` | Đúng như mong đợi | `39` | `46/48` | **TC_UC1.27_17** |
| **Tc17** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 25 → 27 → 28 → 30 → 31 → 33 → 35 → 37 → 38 → 40 → 41 → 42 → KT` | `contractId = "hd-045"`, `effectiveFrom = "31/10/2026"` (trùng `hd-030`) | Lỗi `"Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"` | Đúng như mong đợi | `42` | `47/48` | **TC_UC1.27_20** |
| **Tc18** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 25 → 27 → 28 → 30 → 31 → 33 → 35 → 37 → 38 → 40 → 41 → 43 → 44 → 45 → KT` | `contractNo = "HĐ-2026-101"` (trùng HĐ khác) | Lỗi `"Số hợp đồng đã tồn tại"` | Đúng như mong đợi | `45` | `48/48` | **TC_UC1.27_21** |

*Kết luận C1:* Bộ 18 ca **`{Tc1 … Tc18}`** thực thi đầy đủ **48/48 câu lệnh**, đạt **C1 = 100%**.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* Mỗi điểm quyết định trong **17 điểm** đều thoát ngay trên nhánh `T` và đi tiếp xuống cuối hàm trên nhánh `F`. Vì vậy bộ 18 ca của C1 (`Tc1` phủ toàn bộ 17 nhánh `F`, `Tc2..Tc18` phủ lần lượt 17 nhánh `T`) đã đi qua đủ cả 34/34 nhánh mà không cần bổ sung ca.

Hàm có **17 nút quyết định** (`2, 4, 6, 9, 12, 14, 17, 19, 22, 25, 28, 31, 33, 35, 38, 41, 44`), tức **34 nhánh**:

| Nút quyết định | Nhánh `T` (đích) | Ca phủ `T` | Nhánh `F` (đích) | Ca phủ `F` |
| :---: | :--- | :---: | :--- | :---: |
| `2` | `(2, 3)` | `Tc2` | `(2, 4)` | `Tc1` |
| `4` | `(4, 5)` | `Tc3` | `(4, 6)` | `Tc1` |
| `6` | `(6, 7)` | `Tc4` | `(6, 8)` | `Tc1` |
| `9` | `(9, 10)` | `Tc5` | `(9, 11)` | `Tc1` |
| `12` | `(12, 13)` | `Tc6` | `(12, 14)` | `Tc1` |
| `14` | `(14, 15)` | `Tc7` | `(14, 16)` | `Tc1` |
| `17` | `(17, 18)` | `Tc8` | `(17, 19)` | `Tc1` |
| `19` | `(19, 20)` | `Tc9` | `(19, 21)` | `Tc1` |
| `22` | `(22, 23)` | `Tc10` | `(22, 24)` | `Tc1` |
| `25` | `(25, 26)` | `Tc11` | `(25, 27)` | `Tc1` |
| `28` | `(28, 29)` | `Tc12` | `(28, 30)` | `Tc1` |
| `31` | `(31, 32)` | `Tc13` | `(31, 33)` | `Tc1` |
| `33` | `(33, 34)` | `Tc14` | `(33, 35)` | `Tc1` |
| `35` | `(35, 36)` | `Tc15` | `(35, 37)` | `Tc1` |
| `38` | `(38, 39)` | `Tc16` | `(38, 40)` | `Tc1` |
| `41` | `(41, 42)` | `Tc17` | `(41, 43)` | `Tc1` |
| `44` | `(44, 45)` | `Tc18` | `(44, 46)` | `Tc1` |

*Bảng tổng hợp ca phủ C2:*

| Nhóm nhánh | Các nhánh được phủ | Tập ca sử dụng | Số nhánh phủ cộng dồn |
| :--- | :--- | :--- | :---: |
| Đường cập nhật hợp lệ | `2F, 4F, 6F, 9F, 12F, 14F, 17F, 19F, 22F, 25F, 28F, 31F, 33F, 35F, 38F, 41F, 44F` | `Tc1` | `17/34` |
| 17 nhánh thoát lỗi theo RB2–RB6 | `2T..44T` | `Tc2..Tc18` | `34/34` |

*Kết luận C2:* Chính 18 ca **`{Tc1 … Tc18}`** đã phủ đủ **34/34 nhánh**, đạt **C2 = 100%**.

*Bảng ca kiểm thử C2 (tách riêng cho độ đo phủ nhánh):*

| Mã ca | Đường đi (`S0 → KT`) | Đầu vào (khác `STD`) | Đầu ra mong đợi | Đầu ra thực tế |
| :---: | :--- | :--- | :--- | :--- |
| **Tc1** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 25 → 27 → 28 → 30 → 31 → 33 → 35 → 37 → 38 → 40 → 41 → 43 → 44 → 46 → 47 → 48 → KT` | `hd-130`, `STD` | `"Cập nhật hợp đồng thành công"`, giữ tệp cũ `HD_2026_130.pdf` | Đúng như mong đợi |
| **Tc2** | `S0 → 1 → 2 → 3 → KT` | `contractNo = ""` | Lỗi `"Số hợp đồng không được để trống"` | Đúng như mong đợi |
| **Tc3** | `S0 → 1 → 2 → 4 → 5 → KT` | `contractNo = "hđ 2026#130"` | Lỗi `"Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /"` | Đúng như mong đợi |
| **Tc4** | `S0 → 1 → 2 → 4 → 6 → 7 → KT` | `signedOn = ""` | Lỗi `"Ngày ký không được để trống"` | Đúng như mong đợi |
| **Tc5** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 10 → KT` | `signedOn = "31/09/2026"` | Lỗi `"Ngày ký không hợp lệ"` | Đúng như mong đợi |
| **Tc6** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 13 → KT` | `signedOn = "10/10/2026"` | Lỗi `"Ngày ký không được trong tương lai"` | Đúng như mong đợi |
| **Tc7** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 15 → KT` | `effectiveFrom = ""` | Lỗi `"Ngày hiệu lực không được để trống"` | Đúng như mong đợi |
| **Tc8** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 18 → KT` | `effectiveFrom = "31/11/2026"` | Lỗi `"Ngày hiệu lực không hợp lệ"` | Đúng như mong đợi |
| **Tc9** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 19 → 20 → KT` | `effectiveTo = ""` | Lỗi `"Ngày hết hạn không được để trống"` | Đúng như mong đợi |
| **Tc10** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 19 → 21 → 22 → 23 → KT` | `effectiveTo = "30/02/2028"` | Lỗi `"Ngày hết hạn không hợp lệ"` | Đúng như mong đợi |
| **Tc11** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 25 → 26 → KT` | `orgUnitId = ""` | Lỗi `"Vui lòng chọn đơn vị công tác"` | Đúng như mong đợi |
| **Tc12** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 25 → 27 → 28 → 29 → KT` | `fileName = "HD_2026_130.docx"` | Lỗi `"Chỉ chấp nhận tệp PDF"` | Đúng như mong đợi |
| **Tc13** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 25 → 27 → 28 → 30 → 31 → 32 → KT` | `contractId = "hd-deleted"` | Lỗi `"Không tìm thấy hợp đồng"` | Đúng như mong đợi |
| **Tc14** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 25 → 27 → 28 → 30 → 31 → 33 → 34 → KT` | `contractId = "hd-131"` (`"valid"`) | Lỗi `"Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."` | Đúng như mong đợi |
| **Tc15** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 25 → 27 → 28 → 30 → 31 → 33 → 35 → 36 → KT` | `effectiveFrom = "09/10/2026"` | Lỗi `"Ngày hiệu lực phải sau ngày hiện tại"` | Đúng như mong đợi |
| **Tc16** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 25 → 27 → 28 → 30 → 31 → 33 → 35 → 37 → 38 → 39 → KT` | `effectiveTo = "20/10/2025"` | Lỗi thời gian HĐ không hợp lệ | Đúng như mong đợi |
| **Tc17** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 25 → 27 → 28 → 30 → 31 → 33 → 35 → 37 → 38 → 40 → 41 → 42 → KT` | `hd-045`, `effectiveFrom = "31/10/2026"` | Lỗi trùng thời gian HĐ trước | Đúng như mong đợi |
| **Tc18** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 25 → 27 → 28 → 30 → 31 → 33 → 35 → 37 → 38 → 40 → 41 → 43 → 44 → 45 → KT` | `contractNo = "HĐ-2026-101"` | Lỗi `"Số hợp đồng đã tồn tại"` | Đúng như mong đợi |

**e) Độ đo C3 – bao phủ điều kiện con**

Hàm có **14 nút điều kiện đơn** và **3 nút chứa điều kiện ghép** (`28, 33, 38`), tổng cộng **20 điều kiện con** (`28` nhánh đơn + `9` nhánh đoản mạch của 3 nút ghép):

```mermaid
flowchart LR
  subgraph G28["Nút 28: fileName && !isPdfFile"]
    N28a{"28a: fileName !== ''"} -->|F| N30x["30"]
    N28a -->|T| N28b{"28b: !isPdfFile"}
    N28b -->|T| N29a["29"]
    N28b -->|F| N30x
  end
  subgraph G33["Nút 33: status !== not_effective || c.from <= today"]
    N33a{"33a: status !== not_effective"} -->|T| N34a["34"]
    N33a -->|F| N33b{"33b: c.from <= today"}
    N33b -->|T| N34a
    N33b -->|F| N35a["35"]
  end
  subgraph G38["Nút 38: to <= from || !isDurationWithin"]
    N38a{"38a: to <= from"} -->|T| N39a["39"]
    N38a -->|F| N38b{"38b: !isDurationWithin"}
    N38b -->|T| N39a
    N38b -->|F| N40a["40"]
  end
```

| Nút ghép | Điều kiện thành phần | Tổ hợp | Nhánh | Ca đã phủ / bổ sung | Nguồn dữ liệu |
| :---: | :--- | :---: | :---: | :---: | :--- |
| `28` | `c1 = fileName !== ""`<br>`c2 = !isPdfFile(fileName)` | `F, -`<br>`T, T`<br>`T, F` | `F → 30`<br>`T → 29`<br>`F → 30` | `Tc1`<br>`Tc12`<br>**Tc19** *(bổ sung)* | **TC_UC1.27_22** (giữ tệp cũ)<br>**TC_UC1.27_14**<br>**TC_UC1.27_36** (`HD_2026_130_ky_lai.pdf`) |
| `33` | `c3 = contract.status !== "not_effective"`<br>`c4 = contract.effectiveFrom <= today` | `T, -`<br>`F, T`<br>`F, F` | `T → 34`<br>`T → 34`<br>`F → 35` | `Tc14`<br>**Tc20** *(bổ sung)*<br>`Tc1` | **TC_UC1.27_01**<br>**TC_UC1.27_15** (`HĐ-2026-134`)<br>**TC_UC1.27_22** |
| `38` | `c5 = effectiveTo <= effectiveFrom`<br>`c6 = !isDurationWithin(...)` | `T, -`<br>`F, T`<br>`F, F` | `T → 39`<br>`T → 39`<br>`F → 40` | `Tc16`<br>**Tc21** *(bổ sung)*<br>`Tc1` | **TC_UC1.27_17**<br>**TC_UC1.27_18** (`18/10/2027`)<br>**TC_UC1.27_22** |

*3 ca bổ sung cho C3:*

| Mã ca | Đường đi (`S0 → KT`) | Đầu vào (khác `STD`) | Đầu ra mong đợi | Đầu ra thực tế | Điều kiện con mới phủ | Nguồn hộp đen |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| **Tc19** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 25 → 27 → 28a → 28b → 30 → 31 → 33a → 33b → 35 → 37 → 38a → 38b → 40 → 41 → 43 → 44 → 46 → 47 → 48 → KT` | `content = ""`, `fileName = "HD_2026_130_ky_lai.pdf"` | Cập nhật thành công, xóa nội dung, lưu tệp mới | Đúng như mong đợi | `28a = T, 28b = F` | **TC_UC1.27_36** |
| **Tc20** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 25 → 27 → 28a → 30 → 31 → 33a → 33b → 34 → KT` | `contractId = "hd-134"` (`not_effective`, `effectiveFrom = 09/10/2026`) | Lỗi `"Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."` | Đúng như mong đợi | `33a = F, 33b = T` | **TC_UC1.27_15** |
| **Tc21** | `S0 → 1 → 2 → 4 → 6 → 8 → 9 → 11 → 12 → 14 → 16 → 17 → 19 → 21 → 22 → 24 → 25 → 27 → 28a → 30 → 31 → 33a → 33b → 35 → 37 → 38a → 38b → 39 → KT` | `effectiveTo = "18/10/2027"` (thiếu 1 ngày so với 12 tháng) | Lỗi `"Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"` | Đúng như mong đợi | `38a = F, 38b = T` | **TC_UC1.27_18** |

*Kết luận C3:* Tập 21 ca **`{Tc1 … Tc21}`** phủ **100% điều kiện đơn và 9/9 nhánh con của 3 điều kiện ghép**, đạt **C3 = 100%**.

**f) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu (DFG):* Tách mỗi câu lệnh từ `1` đến `48` thành một đỉnh riêng, thêm đỉnh `0` làm `def` của 3 tham số đầu vào `contractId`, `data`, `actorUserId`; đỉnh kết thúc là 17 đỉnh `throw` (`3, 5, 7, 10, 13, 15, 18, 20, 23, 26, 29, 32, 34, 36, 39, 42, 45`) và đỉnh `48` (`return`). Các biến trong biểu thức điều kiện `if (...)` nằm ở `p-use` của hai cạnh ra.

```mermaid
flowchart TD
  D0(["0 Vào: def contractId, data, actorUserId"]) --> D1["1: def contractNo | c-use data"]
  D1 --> D2{"2: p-use contractNo"}
  D2 -->|T| D3["3: throw"] --> KT(["KT"])
  D2 -->|F| D4{"4: p-use contractNo"}
  D4 -->|T| D5["5: throw"] --> KT
  D4 -->|F| D6{"6: p-use data"}
  D6 -->|T| D7["7: throw"] --> KT
  D6 -->|F| D8["8: def signedOn | c-use data"]
  D8 --> D9{"9: p-use signedOn"}
  D9 -->|T| D10["10: throw"] --> KT
  D9 -->|F| D11["11: def today"]
  D11 --> D12{"12: p-use signedOn, today"}
  D12 -->|T| D13["13: throw"] --> KT
  D12 -->|F| D14{"14: p-use data"}
  D14 -->|T| D15["15: throw"] --> KT
  D14 -->|F| D16["16: def effectiveFrom | c-use data"]
  D16 --> D17{"17: p-use effectiveFrom"}
  D17 -->|T| D18["18: throw"] --> KT
  D17 -->|F| D19{"19: p-use data"}
  D19 -->|T| D20["20: throw"] --> KT
  D19 -->|F| D21["21: def effectiveTo | c-use data"]
  D21 --> D22{"22: p-use effectiveTo"}
  D22 -->|T| D23["23: throw"] --> KT
  D22 -->|F| D24["24: def orgUnitId | c-use data"]
  D24 --> D25{"25: p-use orgUnitId"}
  D25 -->|T| D26["26: throw"] --> KT
  D25 -->|F| D27["27: def fileName | c-use data"]
  D27 --> D28{"28: p-use fileName"}
  D28 -->|T| D29["29: throw"] --> KT
  D28 -->|F| D30["30: def contract | c-use contractId"]
  D30 --> D31{"31: p-use contract"}
  D31 -->|T| D32["32: throw"] --> KT
  D31 -->|F| D33{"33: p-use contract, today"}
  D33 -->|T| D34["34: throw"] --> KT
  D33 -->|F| D35{"35: p-use effectiveFrom, today"}
  D35 -->|T| D36["36: throw"] --> KT
  D35 -->|F| D37["37: def type | c-use data"]
  D37 --> D38{"38: p-use effectiveTo, effectiveFrom, type"}
  D38 -->|T| D39["39: throw"] --> KT
  D38 -->|F| D40["40: def others | c-use contract, contractId"]
  D40 --> D41{"41: p-use effectiveFrom, others"}
  D41 -->|T| D42["42: throw"] --> KT
  D41 -->|F| D43["43: def duplicated | c-use contractNo, contractId"]
  D43 --> D44{"44: p-use duplicated"}
  D44 -->|T| D45["45: throw"] --> KT
  D44 -->|F| D46["46: def updated | c-use mọi trường + contract"]
  D46 --> D47["47: c-use actorUserId, contractId"]
  D47 --> D48["48: c-use updated, contractNo, contract"] --> KT
```

*Bảng 1 – `def` và `c-use` của các đỉnh (`updateContract`):*

| Đỉnh `i` | Mô tả ngắn | `def(i)` | `c-use(i)` |
| :---: | :--- | :--- | :--- |
| `0` | Tham số đầu vào hàm | `{contractId, data, actorUserId}` | `{}` |
| `1` | `contractNo = data.contractNo.trim()` | `{contractNo}` | `{data}` |
| `8` | `signedOn = toIsoDate(data.signedOn)` | `{signedOn}` | `{data}` |
| `11` | `today = db.today()` | `{today}` | `{}` |
| `16` | `effectiveFrom = toIsoDate(data.effectiveFrom)` | `{effectiveFrom}` | `{data}` |
| `21` | `effectiveTo = toIsoDate(data.effectiveTo)` | `{effectiveTo}` | `{data}` |
| `24` | `orgUnitId = data.orgUnitId.trim()` | `{orgUnitId}` | `{data}` |
| `27` | `fileName = trimOptional(data.fileName)` | `{fileName}` | `{data}` |
| `30` | `contract = db.findContract(contractId)` | `{contract}` | `{contractId}` |
| `37` | `type = db.findContractType(data.contractTypeId)` | `{type}` | `{data}` |
| `40` | `others = db.findOtherEmployeeContracts(contract.employeeId, contractId)` | `{others}` | `{contract, contractId}` |
| `43` | `duplicated = db.findOtherContractByNo(contractNo, contractId)` | `{duplicated}` | `{contractNo, contractId}` |
| `46` | `updated = db.updateContract(...)` | `{updated}` | `{contractId, data, contractNo, signedOn, effectiveFrom, effectiveTo, orgUnitId, fileName, contract}` |
| `47` | `db.insertAuditLog(actorUserId, "UPDATE", contractId)` | `{}` | `{actorUserId, contractId}` |
| `48` | `return { id: updated.id, contractNo, status: contract.status, message }` | `{}` | `{updated, contractNo, contract}` |
| Các đỉnh `if` (`2, 4, 6, 9, 12, 14, 17, 19, 22, 25, 28, 31, 33, 35, 38, 41, 44`) và `throw` (`3, 5, 7, 10, 13, 15, 18, 20, 23, 26, 29, 32, 34, 36, 39, 42, 45`) | Rẽ nhánh điều kiện / ném ngoại lệ | `{}` | `{}` |

*Bảng 2 – điều kiện và `p-use` của các cạnh (`updateContract`):*

| Cạnh `(i, j)` | Điều kiện | `p-use(i, j)` |
| :---: | :--- | :--- |
| `(0,1), (1,2), (8,9), (11,12), (16,17), (21,22), (24,25), (27,28), (30,31), (37,38), (40,41), (43,44), (46,47), (47,48)` | `True` (tuần tự) | `{}` |
| `(2,3) / (2,4)` | `!contractNo` / `~(!contractNo)` | `{contractNo}` |
| `(4,5) / (4,6)` | `!isValidContractNo(contractNo)` / `~(!isValidContractNo(contractNo))` | `{contractNo}` |
| `(6,7) / (6,8)` | `!data.signedOn.trim()` / `~(!data.signedOn.trim())` | `{data}` |
| `(9,10) / (9,11)` | `!signedOn` / `~(!signedOn)` | `{signedOn}` |
| `(12,13) / (12,14)` | `signedOn > today` / `~(signedOn > today)` | `{signedOn, today}` |
| `(14,15) / (14,16)` | `!data.effectiveFrom.trim()` / `~(!data.effectiveFrom.trim())` | `{data}` |
| `(17,18) / (17,19)` | `!effectiveFrom` / `~(!effectiveFrom)` | `{effectiveFrom}` |
| `(19,20) / (19,21)` | `!data.effectiveTo.trim()` / `~(!data.effectiveTo.trim())` | `{data}` |
| `(22,23) / (22,24)` | `!effectiveTo` / `~(!effectiveTo)` | `{effectiveTo}` |
| `(25,26) / (25,27)` | `!orgUnitId` / `~(!orgUnitId)` | `{orgUnitId}` |
| `(28,29) / (28,30)` | `fileName && !isPdfFile(fileName)` / `~(fileName && !isPdfFile(fileName))` | `{fileName}` |
| `(31,32) / (31,33)` | `!contract` / `~(!contract)` | `{contract}` |
| `(33,34) / (33,35)` | `contract.status !== "not_effective" \|\| contract.effectiveFrom <= today` / `~(...)` | `{contract, today}` |
| `(35,36) / (35,37)` | `effectiveFrom <= today` / `~(effectiveFrom <= today)` | `{effectiveFrom, today}` |
| `(38,39) / (38,40)` | `effectiveTo <= effectiveFrom \|\| !isDurationWithin(...)` / `~(...)` | `{effectiveTo, effectiveFrom, type}` |
| `(41,42) / (41,43)` | `hasContractOverlap(effectiveFrom, others)` / `~(...)` | `{effectiveFrom, others}` |
| `(44,45) / (44,46)` | `duplicated` / `~duplicated` | `{duplicated}` |

*Các biến:* Hàm có **15 biến** – 3 tham số `contractId, data, actorUserId` (0) và 12 biến cục bộ `contractNo` (1), `signedOn` (8), `today` (11), `effectiveFrom` (16), `effectiveTo` (21), `orgUnitId` (24), `fileName` (27), `contract` (30), `type` (37), `others` (40), `duplicated` (43), `updated` (46). Mỗi biến chỉ gán **đúng 1 lần**, mọi đường đi đều `def-clear`, **không có bất thường `dd`/`du`/`ur`**, không có biến chết.

*Các cặp `def – use` và `du-path` theo từng biến:*
*(Do mọi rẽ nhánh `2..44` chỉ thoát ở nhánh `T` và đi tuyến tính ở nhánh `F`, ký hiệu đoạn tuyến tính: `S_0→8 = 0-1-2-4-6-8`, `S_8→16 = 8-9-11-12-14-16`, `S_16→24 = 16-17-19-21-22-24`, `S_24→30 = 24-25-27-28-30`, `S_30→40 = 30-31-33-35-37-38-40`, `S_40→48 = 40-41-43-44-46-47-48`.)*

| # | Biến | `def` tại | `use` | `du-path` khả thi |
| :---: | :--- | :---: | :--- | :--- |
| 1 | `contractId` | `0` | `c-use` `30, 40, 43, 46, 47` | `S_0→8-S_8→16-S_16→24-S_24→30` (tới `30`), tiếp tới `40`, `43`, `46`, `47` |
| 2 | `data` | `0` | `c-use` `1, 8, 16, 21, 24, 27, 37, 46` | `0-1`, `S_0→8`, `S_0→8-S_8→16`, `S_0→8-S_8→16-17-19-21`, `S_0→8-S_8→16-S_16→24`, `S_0→8-S_8→16-S_16→24-25-27`, `S_0→8-..-35-37`, `S_0→8-..-46` |
| 3 | `data` | `0` | `p-use` `(6,7)/(6,8)`, `(14,15)/(14,16)`, `(19,20)/(19,21)` | `0-1-2-4-6-7` / `0-1-2-4-6-8`, `S_0→8-9-11-12-14-15` / `14-16`, `S_0→8-S_8→16-17-19-20` / `19-21` |
| 4 | `actorUserId` | `0` | `c-use` đỉnh `47` | `S_0→8-S_8→16-S_16→24-S_24→30-S_30→40-41-43-44-46-47` |
| 5 | `contractNo` | `1` | `p-use` `(2,3)/(2,4)`, `(4,5)/(4,6)`; `c-use` `43, 46, 48` | `1-2-3` / `1-2-4`, `1-2-4-5` / `1-2-4-6`, `1-2-4-6-8-S_8→16-S_16→24-S_24→30-S_30→40-41-43-44-46-47-48` |
| 6 | `signedOn` | `8` | `p-use` `(9,10)/(9,11)`, `(12,13)/(12,14)`; `c-use` `46` | `8-9-10` / `8-9-11`, `8-9-11-12-13` / `8-9-11-12-14`, `8-9-11-12-14-16-S_16→24-S_24→30-S_30→40-41-43-44-46` |
| 7 | `today` | `11` | `p-use` `(12,13)/(12,14)`, `(33,34)/(33,35)`, `(35,36)/(35,37)` | `11-12-13` / `11-12-14`, `11-12-14-16-S_16→24-S_24→30-31-33-34` / `33-35`, `11-..-33-35-36` / `35-37` |
| 8 | `effectiveFrom` | `16` | `p-use` `(17,18)/(17,19)`, `(35,36)/(35,37)`, `(38,39)/(38,40)`, `(41,42)/(41,43)`; `c-use` `46` | `16-17-18` / `16-17-19`, `16-S_16→24-S_24→30-31-33-35-36` / `35-37-38-39` / `38-40-41-42` / `41-43-44-46` |
| 9 | `effectiveTo` | `21` | `p-use` `(22,23)/(22,24)`, `(38,39)/(38,40)`; `c-use` `46` | `21-22-23` / `21-22-24`, `21-22-24-S_24→30-31-33-35-37-38-39` / `38-40-41-43-44-46` |
| 10 | `orgUnitId` | `24` | `p-use` `(25,26)/(25,27)`; `c-use` `46` | `24-25-26` / `24-25-27-28-30-S_30→40-S_40→48` (tới `46`) |
| 11 | `fileName` | `27` | `p-use` `(28,29)/(28,30)`; `c-use` `46` | `27-28-29` / `27-28-30-S_30→40-41-43-44-46` |
| 12 | `contract` | `30` | `p-use` `(31,32)/(31,33)`, `(33,34)/(33,35)`; `c-use` `40, 46, 48` | `30-31-32` / `30-31-33-34` / `30-31-33-35-37-38-40-41-43-44-46-47-48` |
| 13 | `type` | `37` | `p-use` `(38,39)/(38,40)` | `37-38-39` / `37-38-40` |
| 14 | `others` | `40` | `p-use` `(41,42)/(41,43)` | `40-41-42` / `40-41-43` |
| 15 | `duplicated` | `43` | `p-use` `(44,45)/(44,46)` | `43-44-45` / `43-44-46` |
| 16 | `updated` | `46` | `c-use` đỉnh `48` | `46-47-48` |

*(Ghi chú: dòng 16 trên là cặp `def–use` thứ 16 của 15 biến – `data` có 2 dòng `c-use` và `p-use`.)*

*Complete-path thực thi được* (21 đường từ đỉnh `0` tới đỉnh kết thúc, khớp với `Tc1 … Tc21`):
- **P1** = `0-1-2-4-6-8-9-11-12-14-16-17-19-21-22-24-25-27-28-30-31-33-35-37-38-40-41-43-44-46-47-48` (Cập nhật thành công, giữ tệp cũ)
- **P2** = `0-1-2-3` (Số HĐ rỗng)
- **P3** = `0-1-2-4-5` (Số HĐ sai ký tự)
- **P4** = `0-1-2-4-6-7` (Ngày ký rỗng)
- **P5** = `0-1-2-4-6-8-9-10` (Ngày ký không có thật)
- **P6** = `0-1-2-4-6-8-9-11-12-13` (Ngày ký sau hôm nay)
- **P7** = `0-1-2-4-6-8-9-11-12-14-15` (Ngày hiệu lực rỗng)
- **P8** = `0-1-2-4-6-8-9-11-12-14-16-17-18` (Ngày hiệu lực không hợp lệ)
- **P9** = `0-1-2-4-6-8-9-11-12-14-16-17-19-20` (Ngày hết hạn rỗng)
- **P10** = `0-1-2-4-6-8-9-11-12-14-16-17-19-21-22-23` (Ngày hết hạn không hợp lệ)
- **P11** = `0-1-2-4-6-8-9-11-12-14-16-17-19-21-22-24-25-26` (Đơn vị công tác rỗng)
- **P12** = `0-1-2-4-6-8-9-11-12-14-16-17-19-21-22-24-25-27-28-29` (Tệp mới không phải PDF)
- **P13** = `0-1-2-4-6-8-9-11-12-14-16-17-19-21-22-24-25-27-28-30-31-32` (Hợp đồng không tồn tại)
- **P14** = `0-1-2-4-6-8-9-11-12-14-16-17-19-21-22-24-25-27-28-30-31-33-34` (Hợp đồng không ở trạng thái chưa hiệu lực)
- **P15** = `0-1-2-4-6-8-9-11-12-14-16-17-19-21-22-24-25-27-28-30-31-33-35-36` (Ngày hiệu lực mới `≤ today`)
- **P16** = `0-1-2-4-6-8-9-11-12-14-16-17-19-21-22-24-25-27-28-30-31-33-35-37-38-39` (Ngày hết hạn `≤` hiệu lực)
- **P17** = `0-1-2-4-6-8-9-11-12-14-16-17-19-21-22-24-25-27-28-30-31-33-35-37-38-40-41-42` (Trùng thời gian HĐ khác)
- **P18** = `0-1-2-4-6-8-9-11-12-14-16-17-19-21-22-24-25-27-28-30-31-33-35-37-38-40-41-43-44-45` (Trùng Số HĐ khác)
- **P19** = `0-1-2-4-6-8-9-11-12-14-16-17-19-21-22-24-25-27-28-30-31-33-35-37-38-40-41-43-44-46-47-48` (C3 `28a=T, 28b=F`: thay tệp PDF mới)
- **P20** = `0-1-2-4-6-8-9-11-12-14-16-17-19-21-22-24-25-27-28-30-31-33-34` (C3 `33a=F, 33b=T`: HĐ đã tới ngày hiệu lực)
- **P21** = `0-1-2-4-6-8-9-11-12-14-16-17-19-21-22-24-25-27-28-30-31-33-35-37-38-39` (C3 `38a=F, 38b=T`: thời hạn thiếu 1 ngày)

*Xét từng biến – đạt độ đo nào, vì sao:* Vì mọi điểm quyết định `2..44` đều thoát ngay trên nhánh `T` và đi tuyến tính trên nhánh `F`, chỉ có duy nhất một đường trục đi qua toàn hàm (`P1`), nên mỗi cặp `(def, use)` khả thi chỉ có đúng 1 `du-path` đơn; do đó khi đạt **All-c-uses + All-p-uses** thì tự động đạt **All-du-paths**:

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `contractId` | `{P1}`: đi qua `0-..-30` tới `c-use` đầu tiên tại `30`. | `{P1}`: `P1` đi thẳng xuống cuối hàm nên phủ đủ cả 5 đỉnh `c-use` (`30, 40, 43, 46, 47`). | không áp dụng – không xuất hiện trong `p-use`. | `{P1}`: mỗi cặp `def–use` chỉ có 1 `du-path` duy nhất trên `P1`. |
| `data` | `{P1}`: đi qua `0-1`. | `{P1}`: `P1` đi qua đủ cả 8 đỉnh `c-use` (`1, 8, 16, 21, 24, 27, 37, 46`). | `{P1, P4, P7, P9}`: `P4` phủ `(6,7)`, `P7` phủ `(14,15)`, `P9` phủ `(19,20)`, `P1` phủ các cạnh `F`. | `{P1, P4, P7, P9}`: không có rẽ nhánh hội tụ giữa `0` và các `use` nên trùng tập All-p-uses. |
| `actorUserId` | `{P1}`: đi qua toàn hàm tới `c-use` duy nhất ở `47`. | `{P1}`: chỉ có 1 đỉnh `c-use` tại `47`. | không áp dụng – không xuất hiện trong `p-use`. | `{P1}`: chỉ có 1 `du-path` khả thi tới `47`. |
| `contractNo` | `{P1}`: đi qua `1-2-4`. | `{P1}`: `P1` đi qua đủ 3 đỉnh `c-use` (`43, 46, 48`). | `{P1, P2, P3}`: `P2` phủ `(2,3)`, `P3` phủ `(4,5)`, `P1` phủ các cạnh `F`. | `{P1, P2, P3}`: mỗi cặp `def–use` có đúng 1 `du-path` đơn. |
| `signedOn` | `{P1}`: đi qua `8-9-11`. | `{P1}`: `P1` qua đỉnh `c-use` duy nhất tại `46`. | `{P1, P5, P6}`: `P5` phủ `(9,10)`, `P6` phủ `(12,13)`, `P1` phủ các cạnh `F`. | `{P1, P5, P6}`: trùng tập All-p-uses. |
| `today` | `{P1}`: đi qua `11-12-14`. | không áp dụng – chỉ kiểm tra điều kiện tại `12, 33, 35`. | `{P1, P6, P14, P15}` (kèm `P20` cho C3): `P6` phủ `(12,13)`, `P14/P20` phủ `(33,34)`, `P15` phủ `(35,36)`, `P1` phủ các cạnh `F`. | `{P1, P6, P14, P15}` (kèm `P20`): trùng tập All-p-uses. |
| `effectiveFrom` | `{P1}`: đi qua `16-17-19`. | `{P1}`: `P1` qua đỉnh `c-use` duy nhất tại `46`. | `{P1, P8, P15, P16, P17}`: `P8, P15, P16, P17` phủ các cạnh `T` tại `17, 35, 38, 41`; `P1` phủ các cạnh `F`. | `{P1, P8, P15, P16, P17}`: trùng tập All-p-uses. |
| `effectiveTo` | `{P1}`: đi qua `21-22-24`. | `{P1}`: `P1` qua đỉnh `c-use` duy nhất tại `46`. | `{P1, P10, P16}`: `P10` phủ `(22,23)`, `P16` phủ `(38,39)`, `P1` phủ các cạnh `F`. | `{P1, P10, P16}`: trùng tập All-p-uses. |
| `orgUnitId` | `{P1}`: đi qua `24-25-27`. | `{P1}`: `P1` qua đỉnh `c-use` duy nhất tại `46`. | `{P1, P11}`: `P11` phủ `(25,26)`, `P1` phủ `(25,27)`. | `{P1, P11}`: có đúng 2 `du-path` đơn. |
| `fileName` | `{P1}`: đi qua `27-28-30`. | `{P1}` (hoặc `P19`): qua đỉnh `c-use` tại `46`. | `{P1, P12}` (kèm `P19` cho C3): `P12` phủ `(28,29)`, `P1/P19` phủ `(28,30)`. | `{P1, P12}` (kèm `P19`): trùng tập All-p-uses. |
| `contract` | `{P1}`: đi qua `30-31-33`. | `{P1}`: `P1` qua đủ 3 đỉnh `c-use` (`40, 46, 48`). | `{P1, P13, P14}` (kèm `P20` cho C3): `P13` phủ `(31,32)`, `P14/P20` phủ `(33,34)`, `P1` phủ các cạnh `F`. | `{P1, P13, P14}` (kèm `P20`): trùng tập All-p-uses. |
| `type` | `{P1}`: đi qua `37-38-40`. | không áp dụng – chỉ kiểm tra tại `38`. | `{P1, P21}` (hoặc `P16`): `P21` phủ `(38,39)` qua nhánh con `38b=T`, `P1` phủ `(38,40)`. | `{P1, P21}`: phủ đủ 2 `du-path` đơn của `type`. |
| `others` | `{P1}`: đi qua `40-41-43`. | không áp dụng – chỉ kiểm tra tại `41`. | `{P1, P17}`: `P17` phủ `(41,42)`, `P1` phủ `(41,43)`. | `{P1, P17}`: có 2 `du-path` đơn `40-41-42` và `40-41-43`. |
| `duplicated` | `{P1}`: đi qua `43-44-46`. | không áp dụng – chỉ kiểm tra tại `44`. | `{P1, P18}`: `P18` phủ `(44,45)`, `P1` phủ `(44,46)`. | `{P1, P18}`: có 2 `du-path` đơn `43-44-45` và `43-44-46`. |
| `updated` | `{P1}`: đi qua `46-47-48`. | `{P1}`: `P1` đi tới đỉnh `c-use` duy nhất tại `48`. | không áp dụng – không xuất hiện trong `p-use`. | `{P1}`: chỉ có 1 `du-path` đơn `46-47-48`. |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện rút gọn | Nghiệm (đầu vào) |
| :---: | :--- | :--- |
| `P1 / P19` | `contractNo && isValidContractNo && signedOn && signedOn <= today && effectiveFrom && effectiveTo && orgUnitId && (!fileName \|\| isPdf) && contract && contract.status === "not_effective" && contract.effectiveFrom > today && effectiveFrom > today && effectiveTo > effectiveFrom && isDurationWithin && !overlap && !duplicated` | `P1`: `hd-130`, `STD` (`fileName = ""`)<br>`P19`: `hd-130`, `content = ""`, `fileName = "HD_2026_130_ky_lai.pdf"` |
| `P2` | `!contractNo` | `contractNo = ""` |
| `P3` | `contractNo && !isValidContractNo(contractNo)` | `contractNo = "hđ 2026#130"` |
| `P4` | `... && !data.signedOn.trim()` | `signedOn = ""` |
| `P5` | `... && data.signedOn.trim() && !toIsoDate(signedOn)` | `signedOn = "31/09/2026"` |
| `P6` | `... && signedOn && signedOn > today` | `signedOn = "10/10/2026"` |
| `P7` | `... && !data.effectiveFrom.trim()` | `effectiveFrom = ""` |
| `P8` | `... && data.effectiveFrom.trim() && !toIsoDate(effectiveFrom)` | `effectiveFrom = "31/11/2026"` |
| `P9` | `... && !data.effectiveTo.trim()` | `effectiveTo = ""` |
| `P10` | `... && data.effectiveTo.trim() && !toIsoDate(effectiveTo)` | `effectiveTo = "30/02/2028"` |
| `P11` | `... && !orgUnitId` | `orgUnitId = ""` |
| `P12` | `... && fileName && !isPdfFile(fileName)` | `fileName = "HD_2026_130.docx"` |
| `P13` | `... && (!fileName \|\| isPdf) && !contract` | `contractId = "hd-deleted"` |
| `P14 / P20` | `... && contract && (contract.status !== "not_effective" \|\| contract.effectiveFrom <= today)` | `P14: "hd-131"` (`valid`) / `P20: "hd-134"` (`effectiveFrom = today`) |
| `P15` | `... && contract.status === "not_effective" && contract.effectiveFrom > today && effectiveFrom <= today` | `effectiveFrom = "09/10/2026"` |
| `P16 / P21` | `... && effectiveFrom > today && (effectiveTo <= effectiveFrom \|\| !isDurationWithin(...))` | `P16: "20/10/2025"` / `P21: "18/10/2027"` |
| `P17` | `... && isDurationWithin && hasContractOverlap(effectiveFrom, others)` | `hd-045`, `effectiveFrom = "31/10/2026"` |
| `P18` | `... && !overlap && duplicated` | `contractNo = "HĐ-2026-101"` |

| Mã ca | Đường đi | Đầu vào chính (khác `STD`) | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :---: | :---: | :--- | :--- | :--- | :--- |
| **DF1** | `P1` | `hd-130`, `STD` (`fileName = ""`) | Cập nhật HĐ, giữ tệp cũ, ghi audit `"UPDATE"` | Đúng như mong đợi | `All-defs` cả 15 biến; `All-c-uses` `contractId, data, actorUserId, contractNo, signedOn, effectiveFrom, effectiveTo, orgUnitId, fileName, contract, updated` |
| **DF2** | `P2` | `contractNo = ""` | Lỗi `"Số hợp đồng không được để trống"` | Đúng như mong đợi | `p-use` `contractNo` tại `(2,3)` |
| **DF3** | `P3` | `contractNo = "hđ 2026#130"` | Lỗi `"Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /"` | Đúng như mong đợi | `All-p-uses` `contractNo` tại `(4,5)` |
| **DF4** | `P4` | `signedOn = ""` | Lỗi `"Ngày ký không được để trống"` | Đúng như mong đợi | `p-use` `data` tại `(6,7)` |
| **DF5** | `P5` | `signedOn = "31/09/2026"` | Lỗi `"Ngày ký không hợp lệ"` | Đúng như mong đợi | `p-use` `signedOn` tại `(9,10)` |
| **DF6** | `P6` | `signedOn = "10/10/2026"` | Lỗi `"Ngày ký không được trong tương lai"` | Đúng như mong đợi | `All-p-uses` `signedOn` tại `(12,13)` |
| **DF7** | `P7` | `effectiveFrom = ""` | Lỗi `"Ngày hiệu lực không được để trống"` | Đúng như mong đợi | `p-use` `data` tại `(14,15)` |
| **DF8** | `P8` | `effectiveFrom = "31/11/2026"` | Lỗi `"Ngày hiệu lực không hợp lệ"` | Đúng như mong đợi | `p-use` `effectiveFrom` tại `(17,18)` |
| **DF9** | `P9` | `effectiveTo = ""` | Lỗi `"Ngày hết hạn không được để trống"` | Đúng như mong đợi | `All-p-uses` `data` tại `(19,20)` |
| **DF10** | `P10` | `effectiveTo = "30/02/2028"` | Lỗi `"Ngày hết hạn không hợp lệ"` | Đúng như mong đợi | `p-use` `effectiveTo` tại `(22,23)` |
| **DF11** | `P11` | `orgUnitId = ""` | Lỗi `"Vui lòng chọn đơn vị công tác"` | Đúng như mong đợi | `All-p-uses` `orgUnitId` tại `(25,26)` |
| **DF12** | `P12` | `fileName = "HD_2026_130.docx"` | Lỗi `"Chỉ chấp nhận tệp PDF"` | Đúng như mong đợi | `p-use` `fileName` tại `(28,29)` |
| **DF13** | `P13` | `contractId = "hd-deleted"` | Lỗi `"Không tìm thấy hợp đồng"` | Đúng như mong đợi | `p-use` `contract` tại `(31,32)` |
| **DF14** | `P14` | `contractId = "hd-131"` (`"valid"`) | Lỗi `"Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."` | Đúng như mong đợi | `All-p-uses` `contract` tại `(33,34)` |
| **DF15** | `P15` | `effectiveFrom = "09/10/2026"` | Lỗi `"Ngày hiệu lực phải sau ngày hiện tại"` | Đúng như mong đợi | `All-p-uses` `today` tại `(35,36)` |
| **DF16** | `P16` | `effectiveTo = "20/10/2025"` | Lỗi `effectiveTo <= effectiveFrom` | Đúng như mong đợi | `All-p-uses` `effectiveTo` tại `(38,39)` |
| **DF17** | `P17` | `hd-045`, `effectiveFrom = "31/10/2026"` | Lỗi trùng thời gian HĐ trước | Đúng như mong đợi | `All-p-uses` `effectiveFrom, others` tại `(41,42)` |
| **DF18** | `P18` | `contractNo = "HĐ-2026-101"` | Lỗi `"Số hợp đồng đã tồn tại"` | Đúng như mong đợi | `All-p-uses` `duplicated` tại `(44,45)` |
| **DF19** | `P19` | `content = ""`, `fileName = "HD_2026_130_ky_lai.pdf"` | Cập nhật thành công, lưu tệp PDF mới | Đúng như mong đợi | `All-p-uses` `fileName` tại nhánh con `28a=T, 28b=F` |
| **DF20** | `P20` | `contractId = "hd-134"` (`effectiveFrom = today`) | Lỗi `"Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."` | Đúng như mong đợi | `p-use` `contract, today` tại nhánh con `33b=T` |
| **DF21** | `P21` | `effectiveTo = "18/10/2027"` | Lỗi thời hạn thiếu 1 ngày | Đúng như mong đợi | `All-p-uses` `type` tại nhánh con `38b=T` |

*Kết luận dòng dữ liệu:* Bộ 21 ca **`{DF1 … DF21}`** (trùng `Tc1 … Tc21`, **0 ca bổ sung**) đạt **All-du-paths** cho cả **15 biến** trong `updateContract`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.28: CHẤM DỨT HỢP ĐỒNG LAO ĐỘNG TRƯỚC HẠN

*Quy ước:* Đối tượng kiểm thử hộp trắng là hàm `terminateContract(contractId, data, actorUserId)` trong `src/contracts/contracts.service.ts` (cài đặt đầy đủ theo đặc tả UC 1.28).

**a) Mã nguồn và đánh số câu lệnh**

```ts
export async function terminateContract(
  contractId: string,
  data: TerminateContractData,
  actorUserId: string
) {
  if (!data.terminatedOn.trim()) {                                              // 1
    throw new Error("Ngày chấm dứt trước hạn không được để trống");             // 2
  }
  const terminatedOn = toIsoDate(data.terminatedOn);                            // 3
  if (!terminatedOn) {                                                          // 4
    throw new Error("Ngày chấm dứt trước hạn không hợp lệ");                    // 5
  }
  const reason = data.reason.trim();                                            // 6
  if (!reason) {                                                                // 7
    throw new Error("Lý do chấm dứt không được để trống");                      // 8
  }
  const contract = await db.findContract(contractId);                           // 9
  if (!contract) {                                                              // 10
    throw new Error("Không tìm thấy hợp đồng");                                 // 11
  }
  if (contract.status !== "valid") {                                            // 12
    throw new Error("Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực");  // 13
  }
  if (terminatedOn < contract.effectiveFrom || terminatedOn >= contract.effectiveTo) { // 14
    throw new Error("Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"); // 15
  }
  await db.updateContract(contractId, {                                         // 16
    status: "expired",
    terminatedOn,
    reason,
  });
  await db.insertAuditLog(actorUserId, "TERMINATE", contractId);                // 17
  const remaining = await db.findAppliedContracts(contract.employeeId);         // 18
  let nextEmpStatus: string;                                                    // 19
  if (remaining.length === 0) {                                                 // 20
    nextEmpStatus = "none";                                                     // 21
  } else if (hasValidContract(remaining)) {                                     // 22
    nextEmpStatus = "valid";                                                    // 23
  } else {
    nextEmpStatus = "renewal_wait";                                             // 24
  }
  await db.updateEmployeeContractStatus(contract.employeeId, nextEmpStatus);    // 25
  return {                                                                      // 26
    noValidContractLeft: nextEmpStatus === "none",
    message: "Chấm dứt hợp đồng trước hạn thành công",
  };
}
```

*Ghi chú:*
- `hasValidContract(contracts)` trong `src/contracts/helpers.ts` kiểm tra nhân sự còn ít nhất một hợp đồng đang áp dụng có trạng thái `"valid"` hay không.
- `db.findAppliedContracts(employeeId)` trả danh sách HĐ **đang áp dụng** còn lại của nhân sự (`status` thuộc `"valid"` hoặc `"renewal_wait"`), bỏ qua HĐ vừa chấm dứt và các HĐ `"not_effective"`, `"expired"`.

*Đối chiếu mã nguồn với đặc tả:*
- **RB1, RB3 (nút "Chấm dứt trước hạn" và hộp thoại Xác nhận/Hủy):** xử lý trên giao diện trước khi gọi dịch vụ (hàm vẫn kiểm tra lại `contract.status !== "valid"` ở câu `12–13` khi người dùng xác nhận).
- **RB2 (X2, X3 – câu 1–8):** kiểm tra Ngày chấm dứt trống (`1–2`), đúng định dạng `dd/mm/yyyy` và ngày có thật (`3–5`), Lý do chấm dứt khác rỗng sau khi cắt khoảng trắng hai đầu (`6–8`).
- **RB4 (X1, X2 ↔ CSDL – câu 9–15):** kiểm tra HĐ tồn tại (`9–11`), vẫn `"Còn hiệu lực"` (`12–13`), và `Ngày hiệu lực ≤ Ngày chấm dứt < Ngày hết hạn` (`14–15`).
- **RB5, RB6 (cập nhật & bước 10 – câu 16–26):** chuyển HĐ sang `"expired"` kèm `terminatedOn`, `reason` (`16`), ghi nhật ký (`17`), tra HĐ đang áp dụng còn lại (`18`), cập nhật trạng thái HĐ của nhân sự sang `"none"` / `"valid"` / `"renewal_wait"` (`19–25`) và trả `noValidContractLeft` để thông báo xem xét UC 1.33 khi không còn HĐ đang áp dụng (`26`).

**b) Đồ thị dòng điều khiển ứng với C1 và C2**

Hàm `terminateContract` gồm **26 câu lệnh** (`1..26`), trong đó có **8 điểm quyết định** (`1, 4, 7, 10, 12, 14, 20, 22`) tương ứng **16 nhánh** Đúng/Sai (`T`/`F`); **6 lệnh `throw`** (`2, 5, 8, 11, 13, 15`) và lệnh `return` ở câu `26` nối về `KT`. Nút `19` là khai báo `let nextEmpStatus: string;` trước nhánh `20`.

```mermaid
flowchart TD
  S0(["Bắt đầu"]) --> N1{"1: !terminatedOn.trim()"}
  N1 -->|T| N2["2: throw Ngày trống"] --> KT(["Kết thúc"])
  N1 -->|F| N3["3: terminatedOn = toIsoDate"]
  N3 --> N4{"4: !terminatedOn"}
  N4 -->|T| N5["5: throw Ngày không hợp lệ"] --> KT
  N4 -->|F| N6["6: reason = reason.trim()"]
  N6 --> N7{"7: !reason"}
  N7 -->|T| N8["8: throw Lý do trống"] --> KT
  N7 -->|F| N9["9: findContract"]
  N9 --> N10{"10: !contract"}
  N10 -->|T| N11["11: throw Không tìm thấy HĐ"] --> KT
  N10 -->|F| N12{"12: contract.status !== valid"}
  N12 -->|T| N13["13: throw Chỉ chấm dứt HĐ còn hiệu lực"] --> KT
  N12 -->|F| N14{"14: d < effFrom || d >= effTo"}
  N14 -->|T| N15["15: throw Ngày ngoài thời hạn"] --> KT
  N14 -->|F| N16["16: updateContract expired"] --> N17["17: insertAuditLog"] --> N18["18: findAppliedContracts"] --> N19["19: let nextEmpStatus"]
  N19 --> N20{"20: remaining.length === 0"}
  N20 -->|T| N21["21: nextEmpStatus = none"] --> N25["25: updateEmployeeContractStatus"]
  N20 -->|F| N22{"22: hasValidContract(remaining)"}
  N22 -->|T| N23["23: nextEmpStatus = valid"] --> N25
  N22 -->|F| N24["24: nextEmpStatus = renewal_wait"] --> N25
  N25 --> N26["26: return noValidContractLeft, message"] --> KT
```

**c) Độ đo C1 – bao phủ câu lệnh**

*Cách sinh ca kiểm thử:* Hàm có **6 lệnh `throw`** (`2, 5, 8, 11, 13, 15`) và **3 đường đi hội tụ** về câu `25 → 26` sau khi chấm dứt (nhánh `20T → 21` không còn HĐ áp dụng, `20F → 22T → 23` còn HĐ `"valid"`, `20F → 22F → 24` chỉ còn HĐ `"renewal_wait"`). Vì vậy cần **9 đường đi riêng (`Tc1 … Tc9`)** để thực thi hết toàn bộ 26/26 câu lệnh. Dữ liệu mặc định `STD` của UC 1.28 chấm dứt `hd-120` (`HĐ-2025-120` của `CB2026120`, không còn HĐ khác), `terminatedOn = "30/09/2026"`, `reason = "Nhân sự xin nghỉ việc theo nguyện vọng"`.

| Mã ca | Đường đi (`S0 → KT`) | Đầu vào (khác `STD`) | Đầu ra mong đợi | Đầu ra thực tế | Câu lệnh mới phủ | Phủ cộng dồn | Nguồn hộp đen |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| **Tc1** | `S0 → 1 → 3 → 4 → 6 → 7 → 9 → 10 → 12 → 14 → 16 → 17 → 18 → 19 → 20 → 21 → 25 → 26 → KT` | `contractId = "hd-120"`, `data = STD` | `"Chấm dứt hợp đồng trước hạn thành công"`, `noValidContractLeft = true`, nhân sự `"none"` | Đúng như mong đợi | `1, 3, 4, 6, 7, 9, 10, 12, 14, 16, 17, 18, 19, 20, 21, 25, 26` | `17/26` | **TC_UC1.28_11** |
| **Tc2** | `S0 → 1 → 3 → 4 → 6 → 7 → 9 → 10 → 12 → 14 → 16 → 17 → 18 → 19 → 20 → 22 → 23 → 25 → 26 → KT` | `contractId = "hd-121"` (`CB2026121` còn `hd-122` `"valid"`) | `"Chấm dứt hợp đồng trước hạn thành công"`, `noValidContractLeft = false`, nhân sự giữ `"valid"` | Đúng như mong đợi | `22, 23` | `19/26` | **TC_UC1.28_16** |
| **Tc3** | `S0 → 1 → 3 → 4 → 6 → 7 → 9 → 10 → 12 → 14 → 16 → 17 → 18 → 19 → 20 → 22 → 24 → 25 → 26 → KT` | `contractId = "hd-124"` (`CB2026124` còn `hd-129` `"renewal_wait"`) | `"Chấm dứt hợp đồng trước hạn thành công"`, `noValidContractLeft = false`, nhân sự `"renewal_wait"` | Đúng như mong đợi | `24` | `20/26` | **TC_UC1.28_21** |
| **Tc4** | `S0 → 1 → 2 → KT` | `terminatedOn = ""` | Lỗi `"Ngày chấm dứt trước hạn không được để trống"` | Đúng như mong đợi | `2` | `21/26` | **TC_UC1.28_04** |
| **Tc5** | `S0 → 1 → 3 → 4 → 5 → KT` | `terminatedOn = "31/09/2026"` | Lỗi `"Ngày chấm dứt trước hạn không hợp lệ"` | Đúng như mong đợi | `5` | `22/26` | **TC_UC1.28_05** |
| **Tc6** | `S0 → 1 → 3 → 4 → 6 → 7 → 8 → KT` | `reason = ""` | Lỗi `"Lý do chấm dứt không được để trống"` | Đúng như mong đợi | `8` | `23/26` | **TC_UC1.28_06** |
| **Tc7** | `S0 → 1 → 3 → 4 → 6 → 7 → 9 → 10 → 11 → KT` | `contractId = "hd-deleted"` (không tồn tại) | Lỗi `"Không tìm thấy hợp đồng"` | Đúng như mong đợi | `11` | `24/26` | **TC_UC1.28_18** |
| **Tc8** | `S0 → 1 → 3 → 4 → 6 → 7 → 9 → 10 → 12 → 13 → KT` | `contractId = "hd-125"` (`status = "renewal_wait"`) | Lỗi `"Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"` | Đúng như mong đợi | `13` | `25/26` | **TC_UC1.28_19** |
| **Tc9** | `S0 → 1 → 3 → 4 → 6 → 7 → 9 → 10 → 12 → 14 → 15 → KT` | `terminatedOn = "30/09/2025"` (`< effectiveFrom`) | Lỗi `"Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"` | Đúng như mong đợi | `15` | `26/26` | **TC_UC1.28_09** |

*Kết luận C1:* Bộ 9 ca **`{Tc1 … Tc9}`** thực thi **26/26 câu lệnh**, đạt **C1 = 100%**.

**d) Độ đo C2 – bao phủ nhánh**

*Cách sinh ca kiểm thử:* Hàm có **8 điểm quyết định** tương ứng **16 nhánh** Đúng/Sai (`T`/`F`). 6 điểm quyết định đầu (`1..14`) thoát ở nhánh `T` (`Tc4..Tc9`) và đi tiếp ở nhánh `F` (`Tc1`), còn 2 điểm quyết định cuối (`20, 22`) có cả 4 nhánh được phủ bởi `Tc1` (`20T`), `Tc2` (`20F, 22T`), `Tc3` (`20F, 22F`). Vì vậy bộ 9 ca của C1 đã phủ đủ 16/16 nhánh.

Hàm có **8 nút quyết định** (`1, 4, 7, 10, 12, 14, 20, 22`), tức **16 nhánh**:

| Nút quyết định | Nhánh `T` (đích) | Ca phủ `T` | Nhánh `F` (đích) | Ca phủ `F` |
| :---: | :--- | :---: | :--- | :---: |
| `1` | `(1, 2)` | `Tc4` | `(1, 3)` | `Tc1` |
| `4` | `(4, 5)` | `Tc5` | `(4, 6)` | `Tc1` |
| `7` | `(7, 8)` | `Tc6` | `(7, 9)` | `Tc1` |
| `10` | `(10, 11)` | `Tc7` | `(10, 12)` | `Tc1` |
| `12` | `(12, 13)` | `Tc8` | `(12, 14)` | `Tc1` |
| `14` | `(14, 15)` | `Tc9` | `(14, 16)` | `Tc1` |
| `20` | `(20, 21)` | `Tc1` | `(20, 22)` | `Tc2` |
| `22` | `(22, 23)` | `Tc2` | `(22, 24)` | `Tc3` |

*Bảng tổng hợp ca phủ C2:*

| Nhóm nhánh | Các nhánh được phủ | Tập ca sử dụng | Số nhánh phủ cộng dồn |
| :--- | :--- | :--- | :---: |
| 3 nhánh kết thúc hợp lệ | `1F..14F, 20T, 20F, 22T, 22F` | `Tc1, Tc2, Tc3` | `10/16` |
| 6 nhánh thoát lỗi kiểm tra | `1T, 4T, 7T, 10T, 12T, 14T` | `Tc4..Tc9` | `16/16` |

*Kết luận C2:* Chính 9 ca **`{Tc1 … Tc9}`** đã phủ đủ **16/16 nhánh**, đạt **C2 = 100%**.

*Bảng ca kiểm thử C2 (tách riêng cho độ đo phủ nhánh):*

| Mã ca | Đường đi (`S0 → KT`) | Đầu vào (khác `STD`) | Đầu ra mong đợi | Đầu ra thực tế |
| :---: | :--- | :--- | :--- | :--- |
| **Tc1** | `S0 → 1 → 3 → 4 → 6 → 7 → 9 → 10 → 12 → 14 → 16 → 17 → 18 → 19 → 20 → 21 → 25 → 26 → KT` | `hd-120`, `STD` | `"Chấm dứt hợp đồng trước hạn thành công"`, `noValidContractLeft = true` | Đúng như mong đợi |
| **Tc2** | `S0 → 1 → 3 → 4 → 6 → 7 → 9 → 10 → 12 → 14 → 16 → 17 → 18 → 19 → 20 → 22 → 23 → 25 → 26 → KT` | `hd-121` (còn `hd-122` `"valid"`) | Nhân sự giữ `"valid"`, `noValidContractLeft = false` | Đúng như mong đợi |
| **Tc3** | `S0 → 1 → 3 → 4 → 6 → 7 → 9 → 10 → 12 → 14 → 16 → 17 → 18 → 19 → 20 → 22 → 24 → 25 → 26 → KT` | `hd-124` (chỉ còn `hd-129` `"renewal_wait"`) | Nhân sự `"renewal_wait"`, `noValidContractLeft = false` | Đúng như mong đợi |
| **Tc4** | `S0 → 1 → 2 → KT` | `terminatedOn = ""` | Lỗi `"Ngày chấm dứt trước hạn không được để trống"` | Đúng như mong đợi |
| **Tc5** | `S0 → 1 → 3 → 4 → 5 → KT` | `terminatedOn = "31/09/2026"` | Lỗi `"Ngày chấm dứt trước hạn không hợp lệ"` | Đúng như mong đợi |
| **Tc6** | `S0 → 1 → 3 → 4 → 6 → 7 → 8 → KT` | `reason = ""` | Lỗi `"Lý do chấm dứt không được để trống"` | Đúng như mong đợi |
| **Tc7** | `S0 → 1 → 3 → 4 → 6 → 7 → 9 → 10 → 11 → KT` | `contractId = "hd-deleted"` | Lỗi `"Không tìm thấy hợp đồng"` | Đúng như mong đợi |
| **Tc8** | `S0 → 1 → 3 → 4 → 6 → 7 → 9 → 10 → 12 → 13 → KT` | `contractId = "hd-125"` (`"renewal_wait"`) | Lỗi `"Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"` | Đúng như mong đợi |
| **Tc9** | `S0 → 1 → 3 → 4 → 6 → 7 → 9 → 10 → 12 → 14 → 15 → KT` | `terminatedOn = "30/09/2025"` | Lỗi ngày chấm dứt trước Ngày hiệu lực | Đúng như mong đợi |

**e) Độ đo C3 – bao phủ điều kiện con**

Hàm có **7 nút điều kiện đơn** và **1 nút chứa điều kiện ghép** là nút `14`: `terminatedOn < contract.effectiveFrom || terminatedOn >= contract.effectiveTo`, tổng cộng **9 điều kiện con** (`14` nhánh đơn + `3` nhánh đoản mạch tại `14`):

```mermaid
flowchart LR
  subgraph G14["Nút 14: d < effFrom || d >= effTo"]
    N14a{"14a: terminatedOn < effFrom"} -->|T| N15a["15"]
    N14a -->|F| N14b{"14b: terminatedOn >= effTo"}
    N14b -->|T| N15a
    N14b -->|F| N16a["16"]
  end
```

| Nút ghép | Điều kiện thành phần | Tổ hợp | Nhánh | Ca đã phủ / bổ sung | Nguồn dữ liệu |
| :---: | :--- | :---: | :---: | :---: | :--- |
| `14` | `c1 = terminatedOn < contract.effectiveFrom`<br>`c2 = terminatedOn >= contract.effectiveTo` | `T, -`<br>`F, T`<br>`F, F` | `T → 15`<br>`T → 15`<br>`F → 16` | `Tc9`<br>**Tc10** *(bổ sung)*<br>`Tc1` | **TC_UC1.28_09** (`30/09/2025`)<br>**TC_UC1.28_10** (`30/09/2027`)<br>**TC_UC1.28_11** (`30/09/2026`) |

*1 ca bổ sung cho C3:*

| Mã ca | Đường đi (`S0 → KT`) | Đầu vào (khác `STD`) | Đầu ra mong đợi | Đầu ra thực tế | Điều kiện con mới phủ | Nguồn hộp đen |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| **Tc10** | `S0 → 1 → 3 → 4 → 6 → 7 → 9 → 10 → 12 → 14a → 14b → 15 → KT` | `terminatedOn = "30/09/2027"` (`== effectiveTo`) | Lỗi `"Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"` | Đúng như mong đợi | `14a = F, 14b = T` | **TC_UC1.28_10** |

*Kết luận C3:* Tập 10 ca **`{Tc1 … Tc10}`** phủ **100% điều kiện đơn và 3/3 nhánh con của điều kiện ghép**, đạt **C3 = 100%**.

**f) Kiểm thử dòng dữ liệu**

*Đồ thị dòng dữ liệu (DFG):* Tách mỗi câu lệnh từ `1` đến `26` thành một đỉnh riêng, thêm đỉnh `0` làm `def` của 3 tham số đầu vào `contractId`, `data`, `actorUserId`; đỉnh kết thúc là 6 đỉnh `throw` (`2, 5, 8, 11, 13, 15`) và đỉnh `26` (`return`). Các biến trong biểu thức điều kiện `if (...)` nằm ở `p-use` của hai cạnh ra.

```mermaid
flowchart TD
  D0(["0 Vào: def contractId, data, actorUserId"]) --> D1{"1: p-use data"}
  D1 -->|T| D2["2: throw"] --> KT(["KT"])
  D1 -->|F| D3["3: def terminatedOn | c-use data"]
  D3 --> D4{"4: p-use terminatedOn"}
  D4 -->|T| D5["5: throw"] --> KT
  D4 -->|F| D6["6: def reason | c-use data"]
  D6 --> D7{"7: p-use reason"}
  D7 -->|T| D8["8: throw"] --> KT
  D7 -->|F| D9["9: def contract | c-use contractId"]
  D9 --> D10{"10: p-use contract"}
  D10 -->|T| D11["11: throw"] --> KT
  D10 -->|F| D12{"12: p-use contract"}
  D12 -->|T| D13["13: throw"] --> KT
  D12 -->|F| D14{"14: p-use terminatedOn, contract"}
  D14 -->|T| D15["15: throw"] --> KT
  D14 -->|F| D16["16: c-use contractId, terminatedOn, reason"] --> D17["17: c-use actorUserId, contractId"] --> D18["18: def remaining | c-use contract"] --> D19["19: let nextEmpStatus"]
  D19 --> D20{"20: p-use remaining"}
  D20 -->|T| D21["21: def nextEmpStatus"] --> D25["25: c-use contract, nextEmpStatus"]
  D20 -->|F| D22{"22: p-use remaining"}
  D22 -->|T| D23["23: def nextEmpStatus"] --> D25
  D22 -->|F| D24["24: def nextEmpStatus"] --> D25
  D25 --> D26["26: c-use nextEmpStatus"] --> KT
```

*Bảng 1 – `def` và `c-use` của các đỉnh (`terminateContract`):*

| Đỉnh `i` | Mô tả ngắn | `def(i)` | `c-use(i)` |
| :---: | :--- | :--- | :--- |
| `0` | Tham số đầu vào hàm | `{contractId, data, actorUserId}` | `{}` |
| `3` | `terminatedOn = toIsoDate(data.terminatedOn)` | `{terminatedOn}` | `{data}` |
| `6` | `reason = data.reason.trim()` | `{reason}` | `{data}` |
| `9` | `contract = db.findContract(contractId)` | `{contract}` | `{contractId}` |
| `16` | `db.updateContract(contractId, { status, terminatedOn, reason })` | `{}` | `{contractId, terminatedOn, reason}` |
| `17` | `db.insertAuditLog(actorUserId, "TERMINATE", contractId)` | `{}` | `{actorUserId, contractId}` |
| `18` | `remaining = db.findAppliedContracts(contract.employeeId)` | `{remaining}` | `{contract}` |
| `19` | `let nextEmpStatus: string;` (khai báo, chưa gán) | `{}` | `{}` |
| `21` | `nextEmpStatus = "none"` | `{nextEmpStatus}` | `{}` |
| `23` | `nextEmpStatus = "valid"` | `{nextEmpStatus}` | `{}` |
| `24` | `nextEmpStatus = "renewal_wait"` | `{nextEmpStatus}` | `{}` |
| `25` | `db.updateEmployeeContractStatus(contract.employeeId, nextEmpStatus)` | `{}` | `{contract, nextEmpStatus}` |
| `26` | `return { noValidContractLeft, message }` | `{}` | `{nextEmpStatus}` |
| Các đỉnh `if` (`1, 4, 7, 10, 12, 14, 20, 22`) và `throw` (`2, 5, 8, 11, 13, 15`) | Rẽ nhánh điều kiện / ném ngoại lệ | `{}` | `{}` |

*Bảng 2 – điều kiện và `p-use` của các cạnh (`terminateContract`):*

| Cạnh `(i, j)` | Điều kiện | `p-use(i, j)` |
| :---: | :--- | :--- |
| `(0,1), (3,4), (6,7), (9,10), (16,17), (17,18), (18,19), (19,20), (21,25), (23,25), (24,25), (25,26)` | `True` (tuần tự) | `{}` |
| `(1,2) / (1,3)` | `!data.terminatedOn.trim()` / `~(!data.terminatedOn.trim())` | `{data}` |
| `(4,5) / (4,6)` | `!terminatedOn` / `~(!terminatedOn)` | `{terminatedOn}` |
| `(7,8) / (7,9)` | `!reason` / `~(!reason)` | `{reason}` |
| `(10,11) / (10,12)` | `!contract` / `~(!contract)` | `{contract}` |
| `(12,13) / (12,14)` | `contract.status !== "valid"` / `~(contract.status !== "valid")` | `{contract}` |
| `(14,15) / (14,16)` | `terminatedOn < contract.effectiveFrom \|\| terminatedOn >= contract.effectiveTo` / `~(...)` | `{terminatedOn, contract}` |
| `(20,21) / (20,22)` | `remaining.length === 0` / `~(remaining.length === 0)` | `{remaining}` |
| `(22,23) / (22,24)` | `hasValidContract(remaining)` / `~hasValidContract(remaining)` | `{remaining}` |

*Các biến:* Hàm có **8 biến** – 3 tham số `contractId, data, actorUserId` (0) và 5 biến cục bộ `terminatedOn` (3), `reason` (6), `contract` (9), `remaining` (18), `nextEmpStatus` (`21`, `23` và `24`). Trên mỗi đường đi khả thi, mỗi biến được gán tối đa 1 lần nên mọi `du-path` đều `def-clear`, **không có bất thường `dd`/`du`/`ur`**, không có biến chết.

*Các cặp `def – use` và `du-path` theo từng biến:*

| # | Biến | `def` tại | `use` | `du-path` khả thi |
| :---: | :--- | :---: | :--- | :--- |
| 1 | `contractId` | `0` | `c-use` `9, 16, 17` | `0-1-3-4-6-7-9`, `0-1-3-4-6-7-9-10-12-14-16`, `0-1-3-4-6-7-9-10-12-14-16-17` |
| 2 | `data` | `0` | `p-use` `(1,2)/(1,3)`; `c-use` `3, 6` | `0-1-2` / `0-1-3`, `0-1-3-4-6` |
| 3 | `actorUserId` | `0` | `c-use` đỉnh `17` | `0-1-3-4-6-7-9-10-12-14-16-17` |
| 4 | `terminatedOn` | `3` | `p-use` `(4,5)/(4,6)`, `(14,15)/(14,16)`; `c-use` `16` | `3-4-5` / `3-4-6`, `3-4-6-7-9-10-12-14-15` / `3-4-6-7-9-10-12-14-16` |
| 5 | `reason` | `6` | `p-use` `(7,8)/(7,9)`; `c-use` `16` | `6-7-8` / `6-7-9`, `6-7-9-10-12-14-16` |
| 6 | `contract` | `9` | `p-use` `(10,11)/(10,12)`, `(12,13)/(12,14)`, `(14,15)/(14,16)` | `9-10-11` / `9-10-12-13` / `9-10-12-14-15` / `9-10-12-14-16` |
| 7 | `contract` | `9` | `c-use` đỉnh `18` | `9-10-12-14-16-17-18` |
| 8 | `contract` | `9` | `c-use` đỉnh `25` | `9-10-12-14-16-17-18-19-20-21-25`<br>`9-10-12-14-16-17-18-19-20-22-23-25`<br>`9-10-12-14-16-17-18-19-20-22-24-25` |
| 9 | `remaining` | `18` | `p-use` `(20,21)/(20,22)`, `(22,23)/(22,24)` | `18-19-20-21`, `18-19-20-22-23`, `18-19-20-22-24` |
| 10 | `nextEmpStatus` | `21` | `c-use` `25, 26` | `21-25`, `21-25-26` |
| 11 | `nextEmpStatus` | `23` | `c-use` `25, 26` | `23-25`, `23-25-26` |
| 12 | `nextEmpStatus` | `24` | `c-use` `25, 26` | `24-25`, `24-25-26` |

*Complete-path thực thi được* (10 đường từ đỉnh `0` tới đỉnh kết thúc, khớp với `Tc1 … Tc10`):
- **P1** = `0-1-3-4-6-7-9-10-12-14-16-17-18-19-20-21-25-26` (Không còn HĐ áp dụng khác → nhân sự `"none"`)
- **P2** = `0-1-3-4-6-7-9-10-12-14-16-17-18-19-20-22-23-25-26` (Vẫn còn HĐ `"valid"` khác → giữ `"valid"`)
- **P3** = `0-1-3-4-6-7-9-10-12-14-16-17-18-19-20-22-24-25-26` (Chỉ còn HĐ `"renewal_wait"` → `"renewal_wait"`)
- **P4** = `0-1-2` (Ngày chấm dứt rỗng)
- **P5** = `0-1-3-4-5` (Ngày chấm dứt không hợp lệ)
- **P6** = `0-1-3-4-6-7-8` (Lý do rỗng)
- **P7** = `0-1-3-4-6-7-9-10-11` (Hợp đồng không tồn tại)
- **P8** = `0-1-3-4-6-7-9-10-12-13` (Hợp đồng không `"valid"`)
- **P9** = `0-1-3-4-6-7-9-10-12-14-15` (Ngày chấm dứt `< effectiveFrom`)
- **P10** = `0-1-3-4-6-7-9-10-12-14-15` (C3 `14b=T`: Ngày chấm dứt `>= effectiveTo`)

*Xét từng biến – đạt độ đo nào, vì sao:*

| Biến | All-defs | All-c-uses | All-p-uses | All-du-paths |
| :--- | :--- | :--- | :--- | :--- |
| `contractId` | `{P1}`: đi qua `0-..-9` tới `c-use` đầu tiên tại `9`. | `{P1}`: `P1` qua đủ 3 đỉnh `c-use` (`9, 16, 17`). | không áp dụng – không xuất hiện trong `p-use`. | `{P1}`: đoạn `0..17` tuyến tính nên mỗi cặp `def–use` chỉ có 1 `du-path`. |
| `data` | `{P1}`: đi qua `0-1-3` tới `c-use` tại `3`. | `{P1}`: `P1` qua đủ 2 đỉnh `c-use` (`3, 6`). | `{P1, P4}`: `P4` phủ `(1,2)`, `P1` phủ `(1,3)`. | `{P1, P4}`: trùng tập All-p-uses. |
| `actorUserId` | `{P1}`: đi qua tới `c-use` duy nhất ở `17`. | `{P1}`: chỉ có 1 đỉnh `c-use` tại `17`. | không áp dụng – không xuất hiện trong `p-use`. | `{P1}`: chỉ có 1 `du-path` tới `17`. |
| `terminatedOn` | `{P1}`: đi qua `3-4-6`. | `{P1}`: `P1` qua đỉnh `c-use` duy nhất tại `16`. | `{P1, P5, P9}` (kèm `P10` cho C3): `P5` phủ `(4,5)`, `P9/P10` phủ `(14,15)`, `P1` phủ `(4,6)` và `(14,16)`. | `{P1, P5, P9}` (kèm `P10`): đoạn `3..16` không rẽ nhánh hội tụ nên trùng tập All-p-uses. |
| `reason` | `{P1}`: đi qua `6-7-9`. | `{P1}`: `P1` qua đỉnh `c-use` duy nhất tại `16`. | `{P1, P6}`: `P6` phủ `(7,8)`, `P1` phủ `(7,9)`. | `{P1, P6}`: trùng tập All-p-uses. |
| `contract` | `{P1}`: đi qua `9-10-12-14-16-17-18`. | `{P1, P2, P3}`: `P1` qua `18` và `25` nhánh `21`; bắt buộc thêm `P2` (nhánh `23`) và `P3` (nhánh `24`) để đi qua đủ cả 3 `du-path` tới `25`. | `{P1, P7, P8, P9}` (kèm `P10` cho C3): `P7, P8, P9/P10` phủ các cạnh `T` tại `10, 12, 14`; `P1` phủ các cạnh `F`. | `{P1, P2, P3, P7, P8, P9}` (kèm `P10`): tách tại `20, 22` tạo 3 `du-path` phân biệt từ `9` tới `25`, tất cả đều được phủ. |
| `remaining` | `{P1}`: đi qua `18-19-20-21`. | không áp dụng – chỉ dùng trong điều kiện `p-use` tại `20, 22`. | `{P1, P2, P3}`: `P1` phủ `(20,21)`, `P2` phủ `(20,22)` và `(22,23)`, `P3` phủ `(20,22)` và `(22,24)`. | `{P1, P2, P3}`: mỗi cặp `def–use` chỉ có 1 `du-path` đơn. |
| `nextEmpStatus` | `{P1, P2, P3}`: có 3 điểm `def` độc lập ở `21` (`P1`), `23` (`P2`) và `24` (`P3`). | `{P1, P2, P3}`: mỗi điểm `def` đi qua nhánh riêng tới `25, 26`. | không áp dụng – không xuất hiện trong `p-use`. | `{P1, P2, P3}`: phủ trọn vẹn 6 cặp `def–use` của cả 3 điểm gán `21, 23, 24`. |

*Sinh ca kiểm thử – hệ điều kiện trên các cạnh của từng đường:*

| Đường | Hệ điều kiện rút gọn | Nghiệm (đầu vào) |
| :---: | :--- | :--- |
| `P1` | `data.terminatedOn.trim() && terminatedOn && reason && contract && contract.status === "valid" && terminatedOn >= effFrom && terminatedOn < effTo && remaining.length === 0` | `hd-120` (`CB2026120`, không còn HĐ khác), `STD` |
| `P2` | Như `P1`, thay điều kiện cuối bằng `remaining.length > 0 && hasValidContract(remaining)` | `hd-121` (`CB2026121` còn `hd-122` `"valid"`), `STD` |
| `P3` | Như `P1`, thay điều kiện cuối bằng `remaining.length > 0 && !hasValidContract(remaining)` | `hd-124` (`CB2026124` chỉ còn `hd-129` `"renewal_wait"`), `STD` |
| `P4` | `!data.terminatedOn.trim()` | `terminatedOn = ""` |
| `P5` | `data.terminatedOn.trim() && !toIsoDate(data.terminatedOn)` | `terminatedOn = "31/09/2026"` |
| `P6` | `terminatedOn && !reason` | `reason = ""` |
| `P7` | `terminatedOn && reason && !contract` | `contractId = "hd-deleted"` |
| `P8` | `terminatedOn && reason && contract && contract.status !== "valid"` | `contractId = "hd-125"` (`"renewal_wait"`) |
| `P9 / P10` | `terminatedOn && reason && contract.status === "valid" && (terminatedOn < effFrom \|\| terminatedOn >= effTo)` | `P9: "30/09/2025"` / `P10: "30/09/2027"` |

| Mã ca | Đường đi | Đầu vào chính (khác `STD`) | Đầu ra mong đợi | Đầu ra thực tế | Độ đo được phủ |
| :---: | :---: | :--- | :--- | :--- | :--- |
| **DF1** | `P1` | `hd-120`, `STD` | Chấm dứt HĐ, nhân sự `"none"`, `noValidContractLeft = true` | Đúng như mong đợi | `All-defs` 6/8 biến (gồm `nextEmpStatus` tại `21`); `All-c-uses` `contractId, data, actorUserId, terminatedOn, reason`; `p-use` `(20,21)` |
| **DF2** | `P2` | `hd-121` (còn `hd-122` `"valid"`) | Nhân sự giữ `"valid"`, `noValidContractLeft = false` | Đúng như mong đợi | `def` `nextEmpStatus` tại `23`; `du-path` nhánh `23` của `contract`; `p-use` `(22,23)` |
| **DF3** | `P3` | `hd-124` (còn `hd-129` `"renewal_wait"`) | Nhân sự `"renewal_wait"`, `noValidContractLeft = false` | Đúng như mong đợi | `def` `nextEmpStatus` tại `24`; `All-c-uses` `contract, nextEmpStatus`; `All-p-uses` `remaining` |
| **DF4** | `P4` | `terminatedOn = ""` | Lỗi `"Ngày chấm dứt trước hạn không được để trống"` | Đúng như mong đợi | `All-p-uses` `data` tại `(1,2)` |
| **DF5** | `P5` | `terminatedOn = "31/09/2026"` | Lỗi `"Ngày chấm dứt trước hạn không hợp lệ"` | Đúng như mong đợi | `p-use` `terminatedOn` tại `(4,5)` |
| **DF6** | `P6` | `reason = ""` | Lỗi `"Lý do chấm dứt không được để trống"` | Đúng như mong đợi | `All-p-uses` `reason` tại `(7,8)` |
| **DF7** | `P7` | `contractId = "hd-deleted"` | Lỗi `"Không tìm thấy hợp đồng"` | Đúng như mong đợi | `p-use` `contract` tại `(10,11)` |
| **DF8** | `P8` | `contractId = "hd-125"` (`"renewal_wait"`) | Lỗi `"Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"` | Đúng như mong đợi | `p-use` `contract` tại `(12,13)` |
| **DF9** | `P9` | `terminatedOn = "30/09/2025"` | Lỗi `terminatedOn < effectiveFrom` | Đúng như mong đợi | `p-use` `terminatedOn, contract` tại `14a=T` |
| **DF10** | `P10` | `terminatedOn = "30/09/2027"` | Lỗi `terminatedOn >= effectiveTo` | Đúng như mong đợi | `All-p-uses` `terminatedOn, contract` tại nhánh con `14b=T` |

*Kết luận dòng dữ liệu:* Bộ 10 ca **`{DF1 … DF10}`** (trùng `Tc1 … Tc10`, **0 ca bổ sung**) đạt **All-du-paths** cho cả **8 biến** trong `terminateContract`, do đó cũng đạt All-uses, All-p-uses, All-c-uses và All-defs.
