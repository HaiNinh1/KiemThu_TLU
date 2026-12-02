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

Quy ước nút: mỗi số hiệu câu lệnh từ `1` đến `58` ứng với một nút trên đồ thị (`N50` là khai báo biến `let status: string;` trước nhánh `N51`); nút `S0` là điểm bắt đầu và `KT` là điểm kết thúc chung sau mọi lệnh `throw` hoặc `return`.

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

**c) Độ đo C1 (bao phủ câu lệnh)**

Hàm `createContract` có **58 câu lệnh** (`1..58`). Để đạt 100% C1, mỗi câu lệnh phải được thực thi ít nhất một lần:

| Mã ca | Đường đi (qua các nút lệnh) | Câu lệnh mới phủ | Phủ cộng dồn | Kết quả mong đợi | Nguồn dữ liệu từ hộp đen |
| :---: | :--- | :--- | :---: | :--- | :--- |
| **Tc1** | `1 → 2(F) → 4 → 5(F) → 7 → 8(F) → 10 → 11(F) → 13 → 14(F) → 16(F) → 18(F) → 20 → 21(F) → 23 → 24(F) → 26(F) → 28 → 29(F) → 31(F) → 33 → 34(F) → 36 → 37(F) → 39 → 40(F) → 42(F) → 44 → 45(F) → 47 → 48(F) → 50 → 51(T) → 52 → 54 → 55(F) → 57 → 58 → KT` | `1, 2, 4, 5, 7, 8, 10, 11, 13, 14, 16, 18, 20, 21, 23, 24, 26, 28, 29, 31, 33, 34, 36, 37, 39, 40, 42, 44, 45, 47, 48, 50, 51, 52, 54, 55, 57, 58` | `38/58` | Tạo HĐ `"HĐ-2026-101"` thành công, trạng thái `"not_effective"` | **TC_UC1.25_25** |
| **Tc2** | `1 → … → 51(F) → 53 → 54 → 55(T) → 56 → 57 → 58 → KT` | `53, 56` | `40/58` | Tạo HĐ thành công, trạng thái `"valid"`, cập nhật trạng thái nhân sự | **TC_UC1.25_24** |
| **Tc3** | `1 → 2(T) → 3 → KT` | `3` | `41/58` | Lỗi `"Không thể tạo hợp đồng mới"` | **TC_UC1.25_02** |
| **Tc4** | `1 → … → 5(T) → 6 → KT` | `6` | `42/58` | Lỗi `"Không thể tạo hợp đồng mới"` | **TC_UC1.25_03** |
| **Tc5** | `1 → … → 8(T) → 9 → KT` | `9` | `43/58` | Lỗi `"Loại hợp đồng đã ngừng sử dụng"` | **TC_UC1.25_05** |
| **Tc6** | `1 → … → 11(T) → 12 → KT` | `12` | `44/58` | Lỗi `"Vui lòng chọn loại hợp đồng khác."` | **TC_UC1.25_06** |
| **Tc7** | `1 → … → 14(T) → 15 → KT` | `15` | `45/58` | Lỗi `"Số hợp đồng không được để trống"` | **TC_UC1.25_07** |
| **Tc8** | `1 → … → 16(T) → 17 → KT` | `17` | `46/58` | Lỗi `"Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /"` | **TC_UC1.25_08** |
| **Tc9** | `1 → … → 18(T) → 19 → KT` | `19` | `47/58` | Lỗi `"Ngày ký không được để trống"` | **TC_UC1.25_09** |
| **Tc10** | `1 → … → 21(T) → 22 → KT` | `22` | `48/58` | Lỗi `"Ngày ký không hợp lệ"` | **TC_UC1.25_10** |
| **Tc11** | `1 → … → 24(T) → 25 → KT` | `25` | `49/58` | Lỗi `"Ngày ký không được trong tương lai"` | **TC_UC1.25_11** |
| **Tc12** | `1 → … → 26(T) → 27 → KT` | `27` | `50/58` | Lỗi `"Ngày hiệu lực không được để trống"` | **TC_UC1.25_12** |
| **Tc13** | `1 → … → 29(T) → 30 → KT` | `30` | `51/58` | Lỗi `"Ngày hiệu lực không hợp lệ"` | **TC_UC1.25_47** |
| **Tc14** | `1 → … → 31(T) → 32 → KT` | `32` | `52/58` | Lỗi `"Ngày hết hạn không được để trống"` | **TC_UC1.25_14** |
| **Tc15** | `1 → … → 34(T) → 35 → KT` | `35` | `53/58` | Lỗi `"Ngày hết hạn không hợp lệ"` | **TC_UC1.25_15** |
| **Tc16** | `1 → … → 37(T) → 38 → KT` | `38` | `54/58` | Lỗi `"Vui lòng chọn đơn vị công tác"` | **TC_UC1.25_16** |
| **Tc17** | `1 → … → 40(T) → 41 → KT` | `41` | `55/58` | Lỗi `"Chỉ chấp nhận tệp PDF"` | **TC_UC1.25_17** |
| **Tc18** | `1 → … → 42(T) → 43 → KT` | `43` | `56/58` | Lỗi E3 (`effectiveTo <= effectiveFrom`) | **TC_UC1.25_18** |
| **Tc19** | `1 → … → 45(T) → 46 → KT` | `46` | `57/58` | Lỗi E3 (trùng thời gian HĐ cũ) | **TC_UC1.25_21** |
| **Tc20** | `1 → … → 48(T) → 49 → KT` | `49` | `58/58` | Lỗi `"Số hợp đồng đã tồn tại"` | **TC_UC1.25_22** |

*Kết luận C1:* Bộ 20 ca **`Tc1..Tc20`** thực thi đầy đủ **58/58 câu lệnh**, đạt độ phủ câu lệnh **100%**.

**d) Độ đo C2 (bao phủ nhánh / quyết định)**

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

*Kết luận C2:* Không cần bổ sung ca mới; chính 20 ca **`Tc1..Tc20`** đã phủ đủ **40/40 nhánh (100% C2)**.

**e) Độ đo C3 (bao phủ đa điều kiện)**

Trong `createContract`, có **4 nút chứa điều kiện ghép** (`5, 8, 40, 42`), các nút quyết định còn lại chỉ có một điều kiện đơn. Khi tách điều kiện ghép theo đánh giá đoản mạch (`short-circuit`):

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
- **Tc21** (`TC_UC1.25_04`): nhân sự `"CB2026105"` tồn tại nhưng đang `"valid"` (`c1=F, c2=T` tại nút `5`).
- **Tc22** (dữ liệu bổ sung phòng vệ API): `contractTypeId = "L999"` không tồn tại trong CSDL (`c3=T` tại nút `8`).
- **Tc23** (`TC_UC1.25_38`): không nhập Nội dung và không tải tệp PDF (`c5=F` tại nút `40`).
- **Tc24** (`TC_UC1.25_19`): `effectiveTo = "08/10/2027"` sau `effectiveFrom` nhưng thiếu 1 ngày so với 12 tháng (`c7=F, c8=T` tại nút `42`).

*Kết luận C3:* Tập **24 ca `Tc1..Tc24`** phủ **100% điều kiện đơn và 12/12 nhánh điều kiện con đoản mạch của 4 điều kiện ghép**, đạt chuẩn **C3**.

**f) Kiểm thử dòng dữ liệu (All-du-paths)**

*Quy ước nút và đồ thị DFG:* Giữ nguyên đánh số `0` (điểm vào hàm định nghĩa 3 tham số) và `1..58` theo mục a. Mọi biến xuất hiện trong biểu thức điều kiện của câu lệnh `if (...)` được tính là **p-use** trên cả hai cạnh ra `(n, đích T)` và `(n, đích F)`.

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

*Bảng 1 – Danh sách `def`, `c-use` và `p-use` tại mỗi nút/cạnh (`createContract`):*

| Nút / Cạnh | Mô tả ngắn | `def` | `c-use` | `p-use` |
| :---: | :--- | :--- | :--- | :--- |
| `0` | Tham số vào hàm | `employeeId, data, actorUserId` | – | – |
| `1` | `empId = employeeId.trim()` | `empId` | `employeeId` | – |
| `(2,3), (2,4)` | `if (!empId)` | – | – | `empId` |
| `4` | `employee = db.findEmployee(empId)` | `employee` | `empId` | – |
| `(5,6), (5,7)` | `if (!employee \|\| valid)` | – | – | `employee` |
| `7` | `type = db.findContractType(data.contractTypeId)` | `type` | `data` | – |
| `(8,9), (8,10)` | `if (!type \|\| type.status !== "active")` | – | – | `type` |
| `10` | `signedCount = db.countContractsByType(empId, type.id)` | `signedCount` | `empId, type` | – |
| `(11,12), (11,13)` | `if (signedCount >= 1 + type.maxRenewals)` | – | – | `signedCount, type` |
| `13` | `contractNo = data.contractNo.trim()` | `contractNo` | `data` | – |
| `(14,15), (14,16)` | `if (!contractNo)` | – | – | `contractNo` |
| `(16,17), (16,18)` | `if (!isValidContractNo(contractNo))` | – | – | `contractNo` |
| `(18,19), (18,20)` | `if (!data.signedOn.trim())` | – | – | `data` |
| `20` | `signedOn = toIsoDate(data.signedOn)` | `signedOn` | `data` | – |
| `(21,22), (21,23)` | `if (!signedOn)` | – | – | `signedOn` |
| `23` | `today = db.today()` | `today` | – | – |
| `(24,25), (24,26)` | `if (signedOn > today)` | – | – | `signedOn, today` |
| `(26,27), (26,28)` | `if (!data.effectiveFrom.trim())` | – | – | `data` |
| `28` | `effectiveFrom = toIsoDate(data.effectiveFrom)` | `effectiveFrom` | `data` | – |
| `(29,30), (29,31)` | `if (!effectiveFrom)` | – | – | `effectiveFrom` |
| `(31,32), (31,33)` | `if (!data.effectiveTo.trim())` | – | – | `data` |
| `33` | `effectiveTo = toIsoDate(data.effectiveTo)` | `effectiveTo` | `data` | – |
| `(34,35), (34,36)` | `if (!effectiveTo)` | – | – | `effectiveTo` |
| `36` | `orgUnitId = data.orgUnitId.trim()` | `orgUnitId` | `data` | – |
| `(37,38), (37,39)` | `if (!orgUnitId)` | – | – | `orgUnitId` |
| `39` | `fileName = trimOptional(data.fileName)` | `fileName` | `data` | – |
| `(40,41), (40,42)` | `if (fileName && !isPdfFile(fileName))` | – | – | `fileName` |
| `(42,43), (42,44)` | `if (effectiveTo <= effectiveFrom \|\| !isDurationWithin(...))` | – | – | `effectiveTo, effectiveFrom, type` |
| `44` | `existing = db.findEmployeeContracts(empId)` | `existing` | `empId` | – |
| `(45,46), (45,47)` | `if (hasContractOverlap(effectiveFrom, existing))` | – | – | `effectiveFrom, existing` |
| `47` | `duplicated = db.findContractByNo(contractNo)` | `duplicated` | `contractNo` | – |
| `(48,49), (48,50)` | `if (duplicated)` | – | – | `duplicated` |
| `50` | `let status: string;` | – | – | – |
| `(51,52), (51,53)` | `if (effectiveFrom > today)` | – | – | `effectiveFrom, today` |
| `52` | `status = "not_effective"` | `status` | – | – |
| `53` | `status = "valid"` | `status` | – | – |
| `54` | `created = db.insertContract(...)` | `created` | `empId, type, contractNo, signedOn, effectiveFrom, effectiveTo, orgUnitId, data, fileName, status` | – |
| `(55,56), (55,57)` | `if (status === "valid")` | – | – | `status` |
| `56` | `db.updateEmployeeContractStatus(empId, "valid")` | – | `empId` | – |
| `57` | `db.insertAuditLog(actorUserId, "CREATE", created.id)` | – | `actorUserId, created` | – |
| `58` | `return { id, contractNo, status, message }` | – | `created, contractNo, status` | – |
| Các nút `3,6,9,12,15,17,19,22,25,27,30,32,35,38,41,43,46,49` | Ném ngoại lệ và thoát | – | – | – |

Hàm có **18 biến** (`3` tham số + `15` biến cục bộ). **Không** có bất thường `dd` (mọi biến chỉ gán một lần trên mỗi đường đi, `status` khai báo không giá trị đầu ở `50` và chỉ gán ở một trong hai nhánh `52`/`53`), không có biến chết.

*Bảng 2 – Cặp `def–use` và đường đi `du-path` tiêu biểu của tất cả biến (`createContract`):*

| Biến | `def` tại | `use` tại (`c-use` / `p-use`) | Đường đi đơn giản (`du-path`) | Ghi chú / Tính khả thi |
| :--- | :---: | :--- | :--- | :--- |
| `employeeId` | `0` | `c: 1` | `0 → 1` | Khả thi (`Tc1`) |
| `data` | `0` | `c: 7, 13, 20, 28, 33, 36, 39, 54`; `p: (18,19/20), (26,27/28), (31,32/33)` | `0 → … → 54` (qua `51T→52` và `51F→53`) và qua `18T, 26T, 31T` | Khả thi (`Tc1, Tc2, Tc9, Tc12, Tc14`) |
| `actorUserId` | `0` | `c: 57` | `0 → … → 51T→52 → 54 → 55F → 57` và `… → 51F→53 → 54 → 55T → 56 → 57` | Khả thi (`Tc1, Tc2`) |
| `empId` | `1` | `p: (2,3/4)`; `c: 4, 10, 44, 54, 56` | `1 → 2T`; `1 → … → 54` (qua `52` và `53`); `1 → … → 53 → 54 → 55T → 56` | Khả thi (`Tc3, Tc1, Tc2`); nhánh `52→54→55T→56` bất khả thi |
| `employee` | `4` | `p: (5,6), (5,7)` | `4 → 5 → 6`; `4 → 5 → 7` | Khả thi (`Tc4, Tc21, Tc1`) |
| `type` | `7` | `p: (8,9/10), (11,12/13), (42,43/44)`; `c: 10, 54` | `7 → 8T`; `7 → … → 11T`; `7 → … → 42T` (`c8=T`); `7 → … → 54` (qua `52, 53`) | Khả thi (`Tc5, Tc22, Tc6, Tc24, Tc1, Tc2`) |
| `signedCount` | `10` | `p: (11,12), (11,13)` | `10 → 11 → 12`; `10 → 11 → 13` | Khả thi (`Tc6, Tc1`) |
| `contractNo` | `13` | `p: (14,15/16), (16,17/18)`; `c: 47, 54, 58` | `13 → 14T`; `13 → 14F → 16T`; `13 → … → 54/58` (qua `52` và `53`) | Khả thi (`Tc7, Tc8, Tc1, Tc2`) |
| `signedOn` | `20` | `p: (21,22/23), (24,25/26)`; `c: 54` | `20 → 21T`; `20 → 21F → 23 → 24T`; `20 → … → 54` (qua `52, 53`) | Khả thi (`Tc10, Tc11, Tc1, Tc2`) |
| `today` | `23` | `p: (24,25/26), (51,52/53)` | `23 → 24T`; `23 → 24F → … → 51 → 52`; `23 → 24F → … → 51 → 53` | Khả thi (`Tc11, Tc1, Tc2`) |
| `effectiveFrom` | `28` | `p: (29,30/31), (42,43/44), (45,46/47), (51,52/53)`; `c: 54` | `28 → 29T`; `28 → … → 42T`; `28 → … → 45T`; `28 → … → 51T→52→54`; `28 → … → 51F→53→54` | Khả thi (`Tc13, Tc18, Tc19, Tc1, Tc2`) |
| `effectiveTo` | `33` | `p: (34,35/36), (42,43/44)`; `c: 54` | `33 → 34T`; `33 → … → 42T`; `33 → … → 54` (qua `52, 53`) | Khả thi (`Tc15, Tc18, Tc1, Tc2`) |
| `orgUnitId` | `36` | `p: (37,38/39)`; `c: 54` | `36 → 37T`; `36 → … → 54` (qua `52, 53`) | Khả thi (`Tc16, Tc1, Tc2`) |
| `fileName` | `39` | `p: (40,41/42)`; `c: 54` | `39 → 40T`; `39 → … → 54` (qua `52, 53`) | Khả thi (`Tc17, Tc1, Tc2, Tc23`) |
| `existing` | `44` | `p: (45,46), (45,47)` | `44 → 45 → 46`; `44 → 45 → 47` | Khả thi (`Tc19, Tc1`) |
| `duplicated` | `47` | `p: (48,49), (48,50)` | `47 → 48 → 49`; `47 → 48 → 50` | Khả thi (`Tc20, Tc1`) |
| `status` | `52`<br>`53` | `c: 54, 58`; `p: (55,56/57)`<br>`c: 54, 58`; `p: (55,56/57)` | `52 → 54 → 55F → 57 → 58` (qua `55T` **bất khả thi**)<br>`53 → 54 → 55T → 56 → 57 → 58` (qua `55F` **bất khả thi**) | Khả thi (`Tc1` cho `52`, `Tc2` cho `53`) |
| `created` | `54` | `c: 57, 58` | `54 → 55F → 57 → 58`; `54 → 55T → 56 → 57 → 58` | Khả thi (`Tc1, Tc2`) |

*Phân tích bất khả thi và hệ điều kiện cạnh (Complete-paths):*
- Trên đoạn `50–58`, biến `status` được gán hằng `"not_effective"` ở `52` (khi `effectiveFrom > today`) và `"valid"` ở `53` (khi `effectiveFrom ≤ today`). Do đó hai `du-path` đi chéo `[52 → 54 → 55 → 56]` và `[53 → 54 → 55 → 57]` có hệ điều kiện mâu thuẫn (`"not_effective" === "valid"` và `"valid" !== "valid"`), là **2 du-path bất khả thi**.
- Mọi rẽ nhánh `1..48` đều thoát ngay tại `throw`, còn rẽ nhánh đôi ở `51` và `55` liên kết thành đúng 2 đường đi đầy đủ khả thi xuống cuối hàm (`Tc1` cho `51T→52→54→55F→57→58`, `Tc2` cho `51F→53→54→55T→56→57→58`). Vì vậy **không tồn tại `du-path` khả thi nào bị bỏ sót**.

| Biến | Số `du-path` khả thi | Tập ca phủ | Số ca DF bổ sung |
| :--- | :---: | :--- | :---: |
| `employeeId, actorUserId` | 3 | `Tc1, Tc2` | 0 |
| `data` | 21 | `Tc1, Tc2, Tc9, Tc12, Tc14` | 0 |
| `empId, type, contractNo, signedOn, effectiveFrom, effectiveTo, orgUnitId, fileName` | Đều phủ đủ qua nhánh `52`, `53` và các nhánh dừng `T` | `Tc1..Tc20, Tc22, Tc23, Tc24` | 0 |
| `employee, signedCount, today, existing, duplicated, status, created` | 100% đường đi khả thi (trừ 2 đường bất khả thi của `status`) | `Tc1, Tc2, Tc4, Tc6, Tc11, Tc19, Tc20, Tc21` | 0 |

*Bảng kiểm tra tổng hợp kiểm thử dòng dữ liệu (`createContract`):*

| Mã ca | Nguồn (Tc hoặc bổ sung) | Nhóm `du-path` trọng tâm được phủ | Dữ liệu lấy từ hộp đen |
| :---: | :---: | :--- | :--- |
| **DF1..DF20** | Chính bộ **`Tc1..Tc20`** | Phủ toàn bộ cặp `def → c-use` qua cả hai nhánh `52`, `53` (`55F`, `55T→56`) và toàn bộ các `p-use` tại `2..55` | `TC_UC1.25_25, 24, 02, 03, 05, 06, 07, 08, 09, 10, 11, 12, 47, 14, 15, 16, 17, 18, 21, 22` |
| **DF21..DF24** | Chính bộ **`Tc21..Tc24`** | Phủ nốt `p-use` nhánh con `5(c2)`, `8(c3)`, `40(c5)` và `type` tại `42(c8)` | `TC_UC1.25_04`, `L999` *(API)*, `TC_UC1.25_38`, `TC_UC1.25_19` |

*Kết luận dòng dữ liệu (All-du-paths):* Bộ **24 ca `Tc1..Tc24`** đã phủ **100% đường đi `du-path` khả thi** của cả **18 biến** trong `createContract` (**0 ca DF bổ sung**).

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

**c) Độ đo C1 (bao phủ câu lệnh)**

Hàm `updateContract` có **48 câu lệnh** (`1..48`):

| Mã ca | Đường đi (qua các nút lệnh) | Câu lệnh mới phủ | Phủ cộng dồn | Kết quả mong đợi | Nguồn dữ liệu từ hộp đen |
| :---: | :--- | :--- | :---: | :--- | :--- |
| **Tc1** | `1 → 2(F) → 4(F) → 6(F) → 8 → 9(F) → 11 → 12(F) → 14(F) → 16 → 17(F) → 19(F) → 21 → 22(F) → 24 → 25(F) → 27 → 28(F) → 30 → 31(F) → 33(F) → 35(F) → 37 → 38(F) → 40 → 41(F) → 43 → 44(F) → 46 → 47 → 48 → KT` | `1, 2, 4, 6, 8, 9, 11, 12, 14, 16, 17, 19, 21, 22, 24, 25, 27, 28, 30, 31, 33, 35, 37, 38, 40, 41, 43, 44, 46, 47, 48` | `31/48` | Cập nhật thành công `HĐ-2026-130A`, giữ tệp cũ `HD_2026_130.pdf` | **TC_UC1.27_22** |
| **Tc2** | `1 → 2(T) → 3 → KT` | `3` | `32/48` | Lỗi `"Số hợp đồng không được để trống"` | **TC_UC1.27_04** |
| **Tc3** | `1 → 2(F) → 4(T) → 5 → KT` | `5` | `33/48` | Lỗi `"Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /"` | **TC_UC1.27_05** |
| **Tc4** | `1 → … → 6(T) → 7 → KT` | `7` | `34/48` | Lỗi `"Ngày ký không được để trống"` | **TC_UC1.27_06** |
| **Tc5** | `1 → … → 9(T) → 10 → KT` | `10` | `35/48` | Lỗi `"Ngày ký không hợp lệ"` | **TC_UC1.27_07** |
| **Tc6** | `1 → … → 12(T) → 13 → KT` | `13` | `36/48` | Lỗi `"Ngày ký không được trong tương lai"` | **TC_UC1.27_08** |
| **Tc7** | `1 → … → 14(T) → 15 → KT` | `15` | `37/48` | Lỗi `"Ngày hiệu lực không được để trống"` | **TC_UC1.27_09** |
| **Tc8** | `1 → … → 17(T) → 18 → KT` | `18` | `38/48` | Lỗi `"Ngày hiệu lực không hợp lệ"` | **TC_UC1.27_10** |
| **Tc9** | `1 → … → 19(T) → 20 → KT` | `20` | `39/48` | Lỗi `"Ngày hết hạn không được để trống"` | **TC_UC1.27_11** |
| **Tc10** | `1 → … → 22(T) → 23 → KT` | `23` | `40/48` | Lỗi `"Ngày hết hạn không hợp lệ"` | **TC_UC1.27_12** |
| **Tc11** | `1 → … → 25(T) → 26 → KT` | `26` | `41/48` | Lỗi `"Vui lòng chọn đơn vị công tác"` | **TC_UC1.27_13** |
| **Tc12** | `1 → … → 28(T) → 29 → KT` | `29` | `42/48` | Lỗi `"Chỉ chấp nhận tệp PDF"` | **TC_UC1.27_14** |
| **Tc13** | `1 → … → 31(T) → 32 → KT` | `32` | `43/48` | Lỗi `"Không tìm thấy hợp đồng"` | **TC_UC1.27_41** |
| **Tc14** | `1 → … → 33(T) → 34 → KT` | `34` | `44/48` | Lỗi `"Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."` | **TC_UC1.27_01** |
| **Tc15** | `1 → … → 35(T) → 36 → KT` | `36` | `45/48` | Lỗi `"Ngày hiệu lực phải sau ngày hiện tại"` | **TC_UC1.27_16** |
| **Tc16** | `1 → … → 38(T) → 39 → KT` | `39` | `46/48` | Lỗi thời gian HĐ không hợp lệ | **TC_UC1.27_17** |
| **Tc17** | `1 → … → 41(T) → 42 → KT` | `42` | `47/48` | Lỗi trùng thời gian HĐ trước | **TC_UC1.27_20** |
| **Tc18** | `1 → … → 44(T) → 45 → KT` | `45` | `48/48` | Lỗi `"Số hợp đồng đã tồn tại"` | **TC_UC1.27_21** |

*Kết luận C1:* Bộ 18 ca **`Tc1..Tc18`** phủ **48/48 câu lệnh (100% C1)**.

**d) Độ đo C2 (bao phủ nhánh / quyết định)**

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

*Kết luận C2:* Chính **18 ca `Tc1..Tc18`** đã phủ đủ **34/34 nhánh (100% C2)**.

**e) Độ đo C3 (bao phủ đa điều kiện)**

Hàm có **3 nút chứa điều kiện ghép**: `28`, `33`, `38`:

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
- **Tc19** (`TC_UC1.27_36`): xóa Nội dung, thay tệp PDF mới `HD_2026_130_ky_lai.pdf` (`c1=T, c2=F` tại `28`).
- **Tc20** (`TC_UC1.27_15`): `HĐ-2026-134` vẫn gắn nhãn `"not_effective"` trong CSDL nhưng `effectiveFrom` (`09/10/2026`) đã bằng `today` (`c3=F, c4=T` tại `33`).
- **Tc21** (`TC_UC1.27_18`): `effectiveTo = "18/10/2027"` thiếu 1 ngày so với 12 tháng (`c5=F, c6=T` tại `38`).

*Kết luận C3:* Tập **21 ca `Tc1..Tc21`** phủ **100% điều kiện đơn và 9/9 nhánh con của 3 điều kiện ghép (đạt chuẩn C3)**.

**f) Kiểm thử dòng dữ liệu (All-du-paths)**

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

*Bảng 1 – Danh sách `def`, `c-use` và `p-use` tại mỗi nút/cạnh (`updateContract`):*

| Nút / Cạnh | Mô tả ngắn | `def` | `c-use` | `p-use` |
| :---: | :--- | :--- | :--- | :--- |
| `0` | Tham số vào hàm | `contractId, data, actorUserId` | – | – |
| `1` | `contractNo = data.contractNo.trim()` | `contractNo` | `data` | – |
| `(2,3), (2,4)` | `if (!contractNo)` | – | – | `contractNo` |
| `(4,5), (4,6)` | `if (!isValidContractNo(contractNo))` | – | – | `contractNo` |
| `(6,7), (6,8)` | `if (!data.signedOn.trim())` | – | – | `data` |
| `8` | `signedOn = toIsoDate(data.signedOn)` | `signedOn` | `data` | – |
| `(9,10), (9,11)` | `if (!signedOn)` | – | – | `signedOn` |
| `11` | `today = db.today()` | `today` | – | – |
| `(12,13), (12,14)` | `if (signedOn > today)` | – | – | `signedOn, today` |
| `(14,15), (14,16)` | `if (!data.effectiveFrom.trim())` | – | – | `data` |
| `16` | `effectiveFrom = toIsoDate(data.effectiveFrom)` | `effectiveFrom` | `data` | – |
| `(17,18), (17,19)` | `if (!effectiveFrom)` | – | – | `effectiveFrom` |
| `(19,20), (19,21)` | `if (!data.effectiveTo.trim())` | – | – | `data` |
| `21` | `effectiveTo = toIsoDate(data.effectiveTo)` | `effectiveTo` | `data` | – |
| `(22,23), (22,24)` | `if (!effectiveTo)` | – | – | `effectiveTo` |
| `24` | `orgUnitId = data.orgUnitId.trim()` | `orgUnitId` | `data` | – |
| `(25,26), (25,27)` | `if (!orgUnitId)` | – | – | `orgUnitId` |
| `27` | `fileName = trimOptional(data.fileName)` | `fileName` | `data` | – |
| `(28,29), (28,30)` | `if (fileName && !isPdfFile(fileName))` | – | – | `fileName` |
| `30` | `contract = db.findContract(contractId)` | `contract` | `contractId` | – |
| `(31,32), (31,33)` | `if (!contract)` | – | – | `contract` |
| `(33,34), (33,35)` | `if (contract.status !== "not_effective" \|\| c.effectiveFrom <= today)` | – | – | `contract, today` |
| `(35,36), (35,37)` | `if (effectiveFrom <= today)` | – | – | `effectiveFrom, today` |
| `37` | `type = db.findContractType(data.contractTypeId)` | `type` | `data` | – |
| `(38,39), (38,40)` | `if (effectiveTo <= effectiveFrom \|\| !isDurationWithin(...))` | – | – | `effectiveTo, effectiveFrom, type` |
| `40` | `others = db.findOtherEmployeeContracts(contract.employeeId, contractId)` | `others` | `contract, contractId` | – |
| `(41,42), (41,43)` | `if (hasContractOverlap(effectiveFrom, others))` | – | – | `effectiveFrom, others` |
| `43` | `duplicated = db.findOtherContractByNo(contractNo, contractId)` | `duplicated` | `contractNo, contractId` | – |
| `(44,45), (44,46)` | `if (duplicated)` | – | – | `duplicated` |
| `46` | `updated = db.updateContract(...)` | `updated` | `contractId, data, contractNo, signedOn, effectiveFrom, effectiveTo, orgUnitId, fileName, contract` | – |
| `47` | `db.insertAuditLog(actorUserId, "UPDATE", contractId)` | – | `actorUserId, contractId` | – |
| `48` | `return { id: updated.id, contractNo, status: contract.status, message }` | – | `updated, contractNo, contract` | – |

Hàm có **15 biến** (`3` tham số + `12` biến cục bộ), mỗi biến được gán **đúng 1 lần**, không có bất thường `dd`/`du`/`ur`.

*Bảng 2 – Cặp `def–use` và đường đi `du-path` (`updateContract`):*

| Biến | `def` tại | `use` tại (`c-use` / `p-use`) | Đường đi đơn giản (`du-path`) | Ca phủ |
| :--- | :---: | :--- | :--- | :---: |
| `contractId` | `0` | `c: 30, 40, 43, 46, 47` | `0 → … → 47` | `Tc1` |
| `data` | `0` | `c: 1, 8, 16, 21, 24, 27, 37, 46`; `p: (6,7/8), (14,15/16), (19,20/21)` | `0 → … → 46` và `0→…→6T/14T/19T` | `Tc1, Tc4, Tc7, Tc9` |
| `actorUserId` | `0` | `c: 47` | `0 → … → 47` | `Tc1` |
| `contractNo` | `1` | `p: (2,3/4), (4,5/6)`; `c: 43, 46, 48` | `1→2T`; `1→2F→4T`; `1→…→48` | `Tc2, Tc3, Tc1` |
| `signedOn` | `8` | `p: (9,10/11), (12,13/14)`; `c: 46` | `8→9T`; `8→9F→11→12T`; `8→…→46` | `Tc5, Tc6, Tc1` |
| `today` | `11` | `p: (12,13/14), (33,34/35), (35,36/37)` | `11→12T`; `11→…→33T`; `11→…→35T`; `11→…→35F` | `Tc6, Tc14, Tc20, Tc15, Tc1` |
| `effectiveFrom` | `16` | `p: (17,18/19), (35,36/37), (38,39/40), (41,42/43)`; `c: 46` | `16→17T`; `16→…→35T`; `16→…→38T`; `16→…→41T`; `16→…→46` | `Tc8, Tc15, Tc16, Tc17, Tc1` |
| `effectiveTo` | `21` | `p: (22,23/24), (38,39/40)`; `c: 46` | `21→22T`; `21→…→38T`; `21→…→46` | `Tc10, Tc16, Tc1` |
| `orgUnitId` | `24` | `p: (25,26/27)`; `c: 46` | `24→25T`; `24→…→46` | `Tc11, Tc1` |
| `fileName` | `27` | `p: (28,29/30)`; `c: 46` | `27→28T`; `27→…→46` | `Tc12, Tc1, Tc19` |
| `contract` | `30` | `p: (31,32/33), (33,34/35)`; `c: 40, 46, 48` | `30→31T`; `30→31F→33T`; `30→…→48` | `Tc13, Tc14, Tc20, Tc1` |
| `type` | `37` | `p: (38,39/40)` | `37→38T` (`c6=T`); `37→38F` | `Tc21, Tc1` |
| `others` | `40` | `p: (41,42/43)` | `40→41T`; `40→41F` | `Tc17, Tc1` |
| `duplicated` | `43` | `p: (44,45/46)` | `43→44T`; `43→44F` | `Tc18, Tc1` |
| `updated` | `46` | `c: 48` | `46→47→48` | `Tc1` |

*Phân tích Complete-paths và tổng hợp dòng dữ liệu:* Vì mọi nút quyết định trong `updateContract` đều thoát ngay ở nhánh `T` và nối tuyến tính ở nhánh `F`, chỉ có duy nhất một đường đi đầy đủ khả thi xuống cuối hàm (`Tc1`), không có rẽ nhánh hội tụ tạo đa đường đi. Tất cả **15 biến** và **100% du-path khả thi** đều đã được phủ trọn vẹn bởi chính **21 ca `Tc1..Tc21`** (**0 ca DF bổ sung**).

| Biến | Số `du-path` khả thi | Tập ca phủ | Số ca DF bổ sung |
| :--- | :---: | :--- | :---: |
| Tất cả 15 biến (`contractId..updated`) | 100% đường đi đơn giản duy nhất cho mỗi cặp `(def, use)` khả thi | `Tc1..Tc21` | 0 |

| Mã ca | Nguồn | Nhóm `du-path` trọng tâm được phủ | Dữ liệu lấy từ hộp đen |
| :---: | :---: | :--- | :--- |
| **DF1..DF18** | Chính **`Tc1..Tc18`** | Đường chính `0→…→48` qua toàn bộ `F` và các nhánh dừng `2T..44T` | `TC_UC1.27_22, 04..14, 41, 01, 16, 17, 20, 21` |
| **DF19..DF21** | Chính **`Tc19..Tc21`** | Bổ sung `fileName` nhánh `T&&F`, `today` tại `33(c4)`, `type` tại `38(c6)` | `TC_UC1.27_36, 15, 18` |

*Kết luận dòng dữ liệu (All-du-paths):* Bộ **21 ca `Tc1..Tc21`** phủ **100% `du-path` khả thi** của cả **15 biến** trong `updateContract` (**0 ca DF bổ sung**).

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

**c) Độ đo C1 (bao phủ câu lệnh)**

Hàm `terminateContract` có **26 câu lệnh** (`1..26`):

| Mã ca | Đường đi (qua các nút lệnh) | Câu lệnh mới phủ | Phủ cộng dồn | Kết quả mong đợi | Nguồn dữ liệu từ hộp đen |
| :---: | :--- | :--- | :---: | :--- | :--- |
| **Tc1** | `1(F) → 3 → 4(F) → 6 → 7(F) → 9 → 10(F) → 12(F) → 14(F) → 16 → 17 → 18 → 19 → 20(T) → 21 → 25 → 26 → KT` | `1, 3, 4, 6, 7, 9, 10, 12, 14, 16, 17, 18, 19, 20, 21, 25, 26` | `17/26` | Chấm dứt `HĐ-2025-120`, nhân sự về `"none"`, `noValidContractLeft = true` | **TC_UC1.28_11** |
| **Tc2** | `1(F) → … → 20(F) → 22(T) → 23 → 25 → 26 → KT` | `22, 23` | `19/26` | Còn `HĐ-2026-122` hiệu lực, nhân sự giữ `"valid"`, `noValidContractLeft = false` | **TC_UC1.28_16** |
| **Tc3** | `1(F) → … → 20(F) → 22(F) → 24 → 25 → 26 → KT` | `24` | `20/26` | Chỉ còn `HĐ-2024-129` chờ gia hạn, nhân sự về `"renewal_wait"` | **TC_UC1.28_21** |
| **Tc4** | `1(T) → 2 → KT` | `2` | `21/26` | Lỗi `"Ngày chấm dứt trước hạn không được để trống"` | **TC_UC1.28_04** |
| **Tc5** | `1(F) → 3 → 4(T) → 5 → KT` | `5` | `22/26` | Lỗi `"Ngày chấm dứt trước hạn không hợp lệ"` | **TC_UC1.28_05** |
| **Tc6** | `1(F) → … → 7(T) → 8 → KT` | `8` | `23/26` | Lỗi `"Lý do chấm dứt không được để trống"` | **TC_UC1.28_06** |
| **Tc7** | `1(F) → … → 10(T) → 11 → KT` | `11` | `24/26` | Lỗi `"Không tìm thấy hợp đồng"` | **TC_UC1.28_18** |
| **Tc8** | `1(F) → … → 12(T) → 13 → KT` | `13` | `25/26` | Lỗi `"Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"` | **TC_UC1.28_19** |
| **Tc9** | `1(F) → … → 14(T) → 15 → KT` | `15` | `26/26` | Lỗi ngày chấm dứt trước Ngày hiệu lực | **TC_UC1.28_09** |

*Kết luận C1:* Bộ 9 ca **`Tc1..Tc9`** thực thi **26/26 câu lệnh (100% C1)**.

**d) Độ đo C2 (bao phủ nhánh / quyết định)**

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

*Kết luận C2:* Chính **9 ca `Tc1..Tc9`** đã phủ đủ **16/16 nhánh (100% C2)**.

**e) Độ đo C3 (bao phủ đa điều kiện)**

Hàm có **1 nút chứa điều kiện ghép** là nút `14`: `terminatedOn < contract.effectiveFrom || terminatedOn >= contract.effectiveTo`.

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
- **Tc10** (`TC_UC1.28_10`): Ngày chấm dứt bằng đúng Ngày hết hạn (`30/09/2027`, tức `c1=F, c2=T` tại nút `14`).

*Kết luận C3:* Tập **10 ca `Tc1..Tc10`** phủ **100% điều kiện đơn và 3/3 nhánh con của điều kiện ghép (đạt chuẩn C3)**.

**f) Kiểm thử dòng dữ liệu (All-du-paths)**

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

*Bảng 1 – Danh sách `def`, `c-use` và `p-use` tại mỗi nút/cạnh (`terminateContract`):*

| Nút / Cạnh | Mô tả ngắn | `def` | `c-use` | `p-use` |
| :---: | :--- | :--- | :--- | :--- |
| `0` | Tham số vào hàm | `contractId, data, actorUserId` | – | – |
| `(1,2), (1,3)` | `if (!data.terminatedOn.trim())` | – | – | `data` |
| `3` | `terminatedOn = toIsoDate(data.terminatedOn)` | `terminatedOn` | `data` | – |
| `(4,5), (4,6)` | `if (!terminatedOn)` | – | – | `terminatedOn` |
| `6` | `reason = data.reason.trim()` | `reason` | `data` | – |
| `(7,8), (7,9)` | `if (!reason)` | – | – | `reason` |
| `9` | `contract = db.findContract(contractId)` | `contract` | `contractId` | – |
| `(10,11), (10,12)` | `if (!contract)` | – | – | `contract` |
| `(12,13), (12,14)` | `if (contract.status !== "valid")` | – | – | `contract` |
| `(14,15), (14,16)` | `if (d < effFrom \|\| d >= effTo)` | – | – | `terminatedOn, contract` |
| `16` | `db.updateContract(contractId, { status, terminatedOn, reason })` | – | `contractId, terminatedOn, reason` | – |
| `17` | `db.insertAuditLog(actorUserId, "TERMINATE", contractId)` | – | `actorUserId, contractId` | – |
| `18` | `remaining = db.findAppliedContracts(contract.employeeId)` | `remaining` | `contract` | – |
| `19` | `let nextEmpStatus: string;` | – | – | – |
| `(20,21), (20,22)` | `if (remaining.length === 0)` | – | – | `remaining` |
| `21` | `nextEmpStatus = "none"` | `nextEmpStatus` | – | – |
| `(22,23), (22,24)` | `else if (hasValidContract(remaining))` | – | – | `remaining` |
| `23` | `nextEmpStatus = "valid"` | `nextEmpStatus` | – | – |
| `24` | `nextEmpStatus = "renewal_wait"` | `nextEmpStatus` | – | – |
| `25` | `db.updateEmployeeContractStatus(contract.employeeId, nextEmpStatus)` | – | `contract, nextEmpStatus` | – |
| `26` | `return { noValidContractLeft, message }` | – | `nextEmpStatus` | – |

Hàm có **8 biến** (`3` tham số + `5` biến cục bộ), mỗi biến chỉ định nghĩa tối đa một lần trên mỗi đường đi, **không** có bất thường `dd`/`du`/`ur`.

*Bảng 2 – Cặp `def–use` và đường đi `du-path` (`terminateContract`):*

| Biến | `def` tại | `use` tại (`c-use` / `p-use`) | Đường đi đơn giản (`du-path`) | Ca phủ |
| :--- | :---: | :--- | :--- | :---: |
| `contractId` | `0` | `c: 9, 16, 17` | `0 → … → 9`; `0 → … → 16 → 17` | `Tc1` |
| `data` | `0` | `p: (1,2/3)`; `c: 3, 6` | `0 → 1T`; `0 → 1F → 3`; `0 → … → 6` | `Tc4, Tc5, Tc1` |
| `actorUserId` | `0` | `c: 17` | `0 → … → 17` | `Tc1` |
| `terminatedOn` | `3` | `p: (4,5/6), (14,15/16)`; `c: 16` | `3→4T`; `3→…→14T` (`c1=T`, `c2=T`); `3→…→16` | `Tc5, Tc9, Tc10, Tc1` |
| `reason` | `6` | `p: (7,8/9)`; `c: 16` | `6→7T`; `6→…→16` | `Tc6, Tc1` |
| `contract` | `9` | `p: (10,11/12), (12,13/14), (14,15/16)`; `c: 18, 25` | `9→10T`; `9→10F→12T`; `9→…→14T`; `9→…→18`; và 3 đường `18→19→20T→21→25`, `18→19→20F→22T→23→25`, `18→19→20F→22F→24→25` | `Tc7, Tc8, Tc9, Tc1, Tc2, Tc3` |
| `remaining` | `18` | `p: (20,21/22), (22,23/24)` | `18→19→20T`; `18→19→20F→22T`; `18→19→20F→22F` | `Tc1, Tc2, Tc3` |
| `nextEmpStatus` | `21`<br>`23`<br>`24` | `c: 25, 26`<br>`c: 25, 26`<br>`c: 25, 26` | `21 → 25 → 26`<br>`23 → 25 → 26`<br>`24 → 25 → 26` | `Tc1`<br>`Tc2`<br>`Tc3` |

*Phân tích Complete-paths và tổng hợp dòng dữ liệu:* Từ `19`, đồ thị phân thành 3 đường đi đầy đủ khả thi xuống `25 → 26`: qua `21` (`Tc1`), qua `23` (`Tc2`) và qua `24` (`Tc3`). Cả 3 đường `du-path` của biến `contract` (từ `9` tới `25`) và 3 cặp của `nextEmpStatus` đều đã được 3 ca `Tc1, Tc2, Tc3` đi qua đủ. Mọi điều kiện dừng trước `16` cũng đã được `Tc4..Tc10` phủ trọn vẹn.

| Biến | Số `du-path` khả thi | Tập ca phủ | Số ca DF bổ sung |
| :--- | :---: | :--- | :---: |
| Tất cả 8 biến (`contractId..nextEmpStatus`) | 100% đường đi đơn giản khả thi | `Tc1..Tc10` | 0 |

| Mã ca | Nguồn | Nhóm `du-path` trọng tâm được phủ | Dữ liệu lấy từ hộp đen |
| :---: | :---: | :--- | :--- |
| **DF1..DF9** | Chính **`Tc1..Tc9`** | Phủ đủ cả 3 nhánh hợp nhất `21, 23, 24 → 25 → 26` và các nhánh dừng `1T..14T` | `TC_UC1.28_11, 16, 21, 04, 05, 06, 18, 19, 09` |
| **DF10** | Chính **`Tc10`** | Phủ `terminatedOn` và `contract` tại điều kiện con `14(c2)` | `TC_UC1.28_10` |

*Kết luận dòng dữ liệu (All-du-paths):* Bộ **10 ca `Tc1..Tc10`** phủ **100% đường đi `du-path` khả thi** của cả **8 biến** trong `terminateContract` (**0 ca DF bổ sung**).
