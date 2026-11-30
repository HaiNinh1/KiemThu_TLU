**Ngô Đức Nam Khánh – 2351060452**

**Phân hệ: Hợp đồng Lao động & Khen thưởng - Kỷ luật**

**Kiểm thử tự động (Automation testing – Playwright)**

### KIỂM THỬ TỰ ĐỘNG - USE CASE 1.25: THÊM MỚI HỢP ĐỒNG LAO ĐỘNG

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.25-them-hop-dong.spec.ts`. Trong 55 ca hộp đen đã thiết kế: **13 đạt / 42 không đạt / 0 chưa có kết quả** trong báo cáo chạy (tỷ lệ đạt 23,6%).

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.25_01 | Hủy khi nhập Mã nhân sự | Mã nhân sự: `CB2026101` | Quay lại danh sách nhân sự; không tạo HĐ. | `tests/uc-1.25-them-hop-dong.spec.ts:132` |
| TC_UC1.25_02 | Mã nhân sự để trống | Mã nhân sự: *(trống)* | Báo "Không thể tạo hợp đồng mới" (E1); use case kết thúc. | `tests/uc-1.25-them-hop-dong.spec.ts:147` |
| TC_UC1.25_03 | Mã nhân sự không tồn tại | Mã nhân sự: `CB9999999` | Như TC_UC1.25_02. | `tests/uc-1.25-them-hop-dong.spec.ts:147` |
| TC_UC1.25_04 | Nhân sự "Còn hiệu lực", còn 31 ngày (max+) | Mã nhân sự: `CB2026105` (`HĐ-2025-105` hết hạn `09/11/2026`, r = 31) | Như TC_UC1.25_02. | `tests/uc-1.25-them-hop-dong.spec.ts:147` |
| TC_UC1.25_05 | Chọn loại đã ngừng sử dụng | Mã: `CB2026101`; Loại: `Hợp đồng theo mùa vụ` (L2) | Báo "Loại hợp đồng đã ngừng sử dụng"; quay lại chọn loại, biểu mẫu thông tin HĐ không mở. | `tests/uc-1.25-them-hop-dong.spec.ts:155` |
| TC_UC1.25_06 | Vượt số lần ký L1 (k = 3, max+) | Mã: `CB2026106` (đã ký L1 2 lần); Loại: L1 | Báo "Vui lòng chọn loại hợp đồng khác." (E2); quay lại chọn loại. | `tests/uc-1.25-them-hop-dong.spec.ts:163` |
| TC_UC1.25_07 | Số HĐ để trống | Số HĐ: *(trống)* | Báo "Số hợp đồng không được để trống"; giữ dữ liệu đã nhập; không tạo HĐ. | `tests/uc-1.25-them-hop-dong.spec.ts:226` |
| TC_UC1.25_08 | Số HĐ có chữ thường, khoảng trắng, ký tự đặc biệt | Số HĐ: `hđ 2026#101` | Báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /"; không tạo HĐ. | `tests/uc-1.25-them-hop-dong.spec.ts:226` |
| TC_UC1.25_09 | Ngày ký để trống | Ngày ký: *(trống)* | Báo "Ngày ký không được để trống"; không tạo HĐ. | `tests/uc-1.25-them-hop-dong.spec.ts:226` |
| TC_UC1.25_10 | Ngày ký không có thật | Ngày ký: `31/09/2026` | Báo "Ngày ký không hợp lệ"; không tạo HĐ. | `tests/uc-1.25-them-hop-dong.spec.ts:226` |
| TC_UC1.25_11 | Ngày ký sau hôm nay (max+) | Ngày ký: `10/10/2026` | Báo "Ngày ký không được trong tương lai"; không tạo HĐ. | `tests/uc-1.25-them-hop-dong.spec.ts:226` |
| TC_UC1.25_12 | Ngày hiệu lực để trống | Ngày hiệu lực: *(trống)* | Báo "Ngày hiệu lực không được để trống"; không tạo HĐ. | `tests/uc-1.25-them-hop-dong.spec.ts:226` |
| TC_UC1.25_13 | Ngày hiệu lực không có thật | Ngày hiệu lực: `31/11/2026` | Báo "Ngày hiệu lực không hợp lệ"; không tạo HĐ. | `tests/uc-1.25-them-hop-dong.spec.ts:226` |
| TC_UC1.25_14 | Ngày hết hạn để trống | Ngày hết hạn: *(trống)* | Báo "Ngày hết hạn không được để trống"; không tạo HĐ. | `tests/uc-1.25-them-hop-dong.spec.ts:226` |
| TC_UC1.25_15 | Ngày hết hạn không có thật | Ngày hết hạn: `30/02/2028` | Báo "Ngày hết hạn không hợp lệ"; không tạo HĐ. | `tests/uc-1.25-them-hop-dong.spec.ts:226` |
| TC_UC1.25_16 | Chưa chọn Đơn vị công tác | Đơn vị: *(chưa chọn)* | Báo "Vui lòng chọn đơn vị công tác"; không tạo HĐ. | `tests/uc-1.25-them-hop-dong.spec.ts:226` |
| TC_UC1.25_17 | Tệp đính kèm không phải PDF | File: `HD_2026_101.docx` | Báo "Chỉ chấp nhận tệp PDF"; không tạo HĐ. | `tests/uc-1.25-them-hop-dong.spec.ts:226` |
| TC_UC1.25_18 | Ngày hết hạn trước Ngày hiệu lực | Ngày hết hạn: `01/01/2026` | Báo "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" (E3); không tạo HĐ. | `tests/uc-1.25-them-hop-dong.spec.ts:226` |
| TC_UC1.25_19 | Thời hạn thiếu 1 ngày so với 12 tháng (min-) | Ngày hết hạn: `08/10/2027` | Như TC_UC1.25_18. | `tests/uc-1.25-them-hop-dong.spec.ts:226` |
| TC_UC1.25_20 | Thời hạn thừa 1 ngày so với 36 tháng (max+) | Ngày hết hạn: `10/10/2029` | Như TC_UC1.25_18. | `tests/uc-1.25-them-hop-dong.spec.ts:226` |
| TC_UC1.25_21 | Ngày hiệu lực trùng ngày hết hạn HĐ cũ (BR5 min-) | Mã: `CB2026102`; Số HĐ `HĐ-2026-102`; Ngày hiệu lực: `24/10/2026`; Ngày hết hạn `30/11/2028` | Như TC_UC1.25_18; `HĐ-2025-102` giữ nguyên. | `tests/uc-1.25-them-hop-dong.spec.ts:226` |
| TC_UC1.25_22 | Số HĐ đã tồn tại | Số HĐ: `HĐ-2025-102` | Báo "Số hợp đồng đã tồn tại"; không tạo HĐ. | `tests/uc-1.25-them-hop-dong.spec.ts:226` |
| TC_UC1.25_23 | Ngày hiệu lực hôm qua – HĐ "Còn hiệu lực" (max-) | Ngày hiệu lực: `08/10/2026`; Ngày hết hạn: `07/10/2028` | Báo "Thêm mới hợp đồng thành công"; HĐ `HĐ-2026-101` gắn vào hồ sơ CB2026101, trạng thái "Còn hiệu lực"; trạng thái hợp đồng của nhân sự chuyển "Còn hiệu lực"; số lần ký L1 = 1. | `tests/uc-1.25-them-hop-dong.spec.ts:409` |
| TC_UC1.25_24 | Ngày hiệu lực hôm nay – HĐ "Còn hiệu lực" (max) | Ngày hiệu lực: `09/10/2026`; Ngày hết hạn: `08/10/2028` | Như TC_UC1.25_23. | `tests/uc-1.25-them-hop-dong.spec.ts:409` |
| TC_UC1.25_25 | Tạo thành công – giá trị danh nghĩa | Dữ liệu chuẩn | Báo "Thêm mới hợp đồng thành công"; HĐ `HĐ-2026-101` gắn vào hồ sơ CB2026101 kèm tệp PDF, trạng thái "Chưa có hiệu lực"; trạng thái hợp đồng của CB2026101 vẫn "Chưa hợp đồng" (HĐ mới chưa áp dụng – RB7); số lần ký L1 = 1. | `tests/uc-1.25-them-hop-dong.spec.ts:409` |
| TC_UC1.25_26 | Ký tiếp, HĐ cũ còn 15 ngày (X1 nom, X2 k = 2 max) | Mã: `CB2026102`; Số HĐ `HĐ-2026-102`; Ngày hiệu lực `01/12/2026`; Ngày hết hạn `30/11/2028` | Báo "Thêm mới hợp đồng thành công"; HĐ `HĐ-2026-102` của CB2026102, "Chưa có hiệu lực"; `HĐ-2025-102` giữ nguyên; trạng thái hợp đồng của nhân sự vẫn "Chờ gia hạn" (HĐ đang áp dụng vẫn là HĐ cũ – RB7); số lần ký L1 = 2. | `tests/uc-1.25-them-hop-dong.spec.ts:409` |
| TC_UC1.25_27 | Ký tiếp, HĐ cũ còn 29 ngày (X1 max-) | Mã: `CB2026107` (`HĐ-2024-107` hết hạn `07/11/2026`); Số HĐ `HĐ-2026-107`; Ngày hiệu lực `01/12/2026`; Ngày hết hạn `30/11/2028` | Như TC_UC1.25_26 (HĐ `HĐ-2026-107` của CB2026107). | `tests/uc-1.25-them-hop-dong.spec.ts:409` |
| TC_UC1.25_28 | Ký tiếp, HĐ cũ còn 30 ngày (X1 max) | Như TC_UC1.25_27 nhưng `HĐ-2024-107` hết hạn `08/11/2026` | Như TC_UC1.25_27. | `tests/uc-1.25-them-hop-dong.spec.ts:409` |
| TC_UC1.25_29 | Ngày ký hôm qua (max-) | Ngày ký: `08/10/2026` | Như TC_UC1.25_25. | `tests/uc-1.25-them-hop-dong.spec.ts:409` |
| TC_UC1.25_30 | Ngày ký hôm nay (max) | Ngày ký: `09/10/2026` | Như TC_UC1.25_25. | `tests/uc-1.25-them-hop-dong.spec.ts:409` |
| TC_UC1.25_31 | Ngày hiệu lực sau hôm nay 2 ngày (min+) | Ngày hiệu lực: `11/10/2026`; Ngày hết hạn: `10/10/2028` | Như TC_UC1.25_25. | `tests/uc-1.25-them-hop-dong.spec.ts:409` |
| TC_UC1.25_32 | Ngày hiệu lực ngay sau ngày hết hạn HĐ cũ (BR5 min) | Mã: `CB2026102`; Số HĐ `HĐ-2026-102`; Ngày hiệu lực `25/10/2026`; Ngày hết hạn `24/10/2028` | Như TC_UC1.25_26. | `tests/uc-1.25-them-hop-dong.spec.ts:409` |
| TC_UC1.25_33 | Ngày hiệu lực sau ngày hết hạn HĐ cũ 2 ngày (BR5 min+) | Mã: `CB2026102`; Số HĐ `HĐ-2026-102`; Ngày hiệu lực `26/10/2026`; Ngày hết hạn `25/10/2028` | Như TC_UC1.25_26. | `tests/uc-1.25-them-hop-dong.spec.ts:409` |
| TC_UC1.25_34 | Thời hạn đúng 12 tháng (min) | Ngày hết hạn: `09/10/2027` | Như TC_UC1.25_25. | `tests/uc-1.25-them-hop-dong.spec.ts:409` |
| TC_UC1.25_35 | Thời hạn 12 tháng + 1 ngày (min+) | Ngày hết hạn: `10/10/2027` | Như TC_UC1.25_25. | `tests/uc-1.25-them-hop-dong.spec.ts:409` |
| TC_UC1.25_36 | Thời hạn 36 tháng − 1 ngày (max-) | Ngày hết hạn: `08/10/2029` | Như TC_UC1.25_25. | `tests/uc-1.25-them-hop-dong.spec.ts:409` |
| TC_UC1.25_37 | Thời hạn đúng 36 tháng (max) | Ngày hết hạn: `09/10/2029` | Như TC_UC1.25_25. | `tests/uc-1.25-them-hop-dong.spec.ts:409` |
| TC_UC1.25_38 | Chỉ nhập trường bắt buộc | Nội dung: *(trống)*; File: *(không tải)* | Như TC_UC1.25_25 nhưng HĐ không có nội dung và tệp đính kèm. | `tests/uc-1.25-them-hop-dong.spec.ts:409` |
| TC_UC1.25_39 | Ký tiếp sau ngày chấm dứt nhưng trước ngày hết hạn ban đầu | Số HĐ chưa dùng: `HĐ-2026-108`; Ngày hiệu lực: `12/10/2026`; Ngày hết hạn: `11/10/2028`; các trường khác theo dữ liệu chuẩn. | Báo "Thêm mới hợp đồng thành công"; thêm một HĐ của CB2026108 với ngày đã nhập, trạng thái "Chưa có hiệu lực"; số lần ký L1 = 2; Ngày chấm dứt và Ngày hết hạn ban đầu của `HĐ-2025-108` giữ nguyên. | `tests/uc-1.25-them-hop-dong.spec.ts:246` |
| TC_UC1.25_40 | Loại ngừng sử dụng, đồng thời vượt số lần ký loại đó | Mã: `CB2026109` (đã ký L2 2 lần); Loại: `Hợp đồng theo mùa vụ` (L2) | Báo "Loại hợp đồng đã ngừng sử dụng" (**không** phải "Vui lòng chọn loại hợp đồng khác."); quay lại chọn loại, biểu mẫu thông tin HĐ không mở. | `tests/uc-1.25-them-hop-dong.spec.ts:445` |
| TC_UC1.25_41 | Số HĐ chỉ sai chữ thường | Số HĐ: `hđ-2026-101` | Như TC_UC1.25_08. | `tests/uc-1.25-them-hop-dong.spec.ts:226` |
| TC_UC1.25_42 | Số HĐ chỉ sai khoảng trắng ở giữa | Số HĐ: `HĐ 2026 101` | Như TC_UC1.25_08. | `tests/uc-1.25-them-hop-dong.spec.ts:226` |
| TC_UC1.25_43 | Số HĐ chỉ sai ký tự đặc biệt | Số HĐ: `HĐ-2026#101` | Như TC_UC1.25_08. | `tests/uc-1.25-them-hop-dong.spec.ts:226` |
| TC_UC1.25_44 | Số HĐ chỉ gồm khoảng trắng | Số HĐ: `"   "` (3 khoảng trắng) | Như TC_UC1.25_07 ("Số hợp đồng không được để trống"). | `tests/uc-1.25-them-hop-dong.spec.ts:226` |
| TC_UC1.25_45 | Hai trường cùng sai: Số HĐ trống và Ngày ký sau hôm nay | Số HĐ: *(trống)*; Ngày ký: `10/10/2026` | Bước 4: chỉ báo "Số hợp đồng không được để trống" (trường sai đầu tiên), giữ dữ liệu đã nhập. Bước 5: báo "Ngày ký không được trong tương lai". Không tạo HĐ. | `tests/uc-1.25-them-hop-dong.spec.ts:468` |
| TC_UC1.25_46 | Ngày ký sai định dạng | Ngày ký: `2026-10-01` | Như TC_UC1.25_10. | `tests/uc-1.25-them-hop-dong.spec.ts:226` |
| TC_UC1.25_47 | Ngày hiệu lực không phải ngày | Ngày hiệu lực: `abc` | Như TC_UC1.25_13. | `tests/uc-1.25-them-hop-dong.spec.ts:226` |
| TC_UC1.25_48 | Ngày hết hạn sai định dạng | Ngày hết hạn: `09-10-2028` | Như TC_UC1.25_15. | `tests/uc-1.25-them-hop-dong.spec.ts:226` |
| TC_UC1.25_49 | Ngày hết hạn 29/02 năm không nhuận | Ngày hết hạn: `29/02/2027` | Như TC_UC1.25_15. | `tests/uc-1.25-them-hop-dong.spec.ts:226` |
| TC_UC1.25_50 | Nhân sự chỉ có HĐ "Chưa có hiệu lực", thêm HĐ trùng thời gian | Mã: `CB2026110` ("Chưa hợp đồng", `HĐ-2026-110` `01/11/2026` – `31/10/2028`); Số HĐ `HĐ-2026-111`; Ngày hiệu lực `10/10/2026`; Ngày hết hạn `09/10/2028` | Bước 1–2 qua được (nhân sự không "Còn hiệu lực", k = 2); khi Lưu báo E3 như TC_UC1.25_18; không tạo HĐ; `HĐ-2026-110` giữ nguyên. | `tests/uc-1.25-them-hop-dong.spec.ts:493` |
| TC_UC1.25_51 | Số HĐ có khoảng trắng hai đầu | Số HĐ: `" HĐ-2026-101 "` | Như TC_UC1.25_25; Số HĐ được lưu là `HĐ-2026-101` (đã cắt khoảng trắng). | `tests/uc-1.25-them-hop-dong.spec.ts:409` |
| TC_UC1.25_52 | Ký tiếp, HĐ cũ hết hạn hôm nay (X1 min, r = 0) | Như TC_UC1.25_27 nhưng `HĐ-2024-107` hết hạn `09/10/2026` (nhân sự "Chờ gia hạn") | Như TC_UC1.25_27. | `tests/uc-1.25-them-hop-dong.spec.ts:409` |
| TC_UC1.25_53 | Ký tiếp, HĐ cũ còn 1 ngày (X1 min+, r = 1) | Như TC_UC1.25_27 nhưng `HĐ-2024-107` hết hạn `10/10/2026` | Như TC_UC1.25_27. | `tests/uc-1.25-them-hop-dong.spec.ts:409` |
| TC_UC1.25_54 | Ký tiếp, HĐ cũ vừa hết hạn hôm qua (X1 min-, r = −1) | Như TC_UC1.25_27 nhưng `HĐ-2024-107` hết hạn `08/10/2026` | Bước 0: `HĐ-2024-107` "Hết hiệu lực", nhân sự "Chưa hợp đồng". Báo "Thêm mới hợp đồng thành công"; HĐ `HĐ-2026-107` "Chưa có hiệu lực"; nhân sự vẫn "Chưa hợp đồng"; số lần ký L1 = 2. | `tests/uc-1.25-them-hop-dong.spec.ts:518` |
| TC_UC1.25_55 | Ngày hết hạn 29/02 năm nhuận | Ngày hết hạn: `29/02/2028` | Như TC_UC1.25_25 (lưu Ngày hết hạn `29/02/2028`). | `tests/uc-1.25-them-hop-dong.spec.ts:549` |

**b) Mã kịch bản kiểm thử**

Tệp `tests/uc-1.25-them-hop-dong.spec.ts` (các hàm dùng chung – đăng nhập, khôi phục dữ liệu, so khớp thông báo, nhập ngày – nằm trong `tests/support/`, xem phần chung):

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.25: THÊM MỚI HỢP ĐỒNG LAO ĐỘNG (Ngô Đức Nam Khánh)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.25_01 … TC_UC1.25_55.
// Ngày trong bảng ca tính theo "hôm nay" 09/10/2026 – xem sd() trong support/contracts.ts.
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
import { expect, expectMessage, expectMessageSoft, loginTccb, test, typeDate } from "./support/fixtures";

const API = process.env.API_URL ?? "http://localhost:3000";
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
    ["TC_UC1.25_41", "Số HĐ chỉ sai chữ thường", { contractNo: "hđ-2026-101" }, MSG.noChars],
    ["TC_UC1.25_42", "Số HĐ chỉ sai khoảng trắng ở giữa", { contractNo: "HĐ 2026 101" }, MSG.noChars],
    ["TC_UC1.25_43", "Số HĐ chỉ sai ký tự đặc biệt", { contractNo: "HĐ-2026#101" }, MSG.noChars],
    ["TC_UC1.25_44", "Số HĐ chỉ gồm khoảng trắng", { contractNo: "   " }, MSG.noEmpty],
    ["TC_UC1.25_46", "Ngày ký sai định dạng", { signedOn: "2026-10-01" }, MSG.signedInvalid],
    ["TC_UC1.25_47", "Ngày hiệu lực không phải ngày", { effectiveFrom: "abc" }, MSG.effInvalid],
    ["TC_UC1.25_48", "Ngày hết hạn sai định dạng", { effectiveTo: "09-10-2028" }, MSG.toInvalid],
    ["TC_UC1.25_49", "Ngày hết hạn 29/02 năm không nhuận", { effectiveTo: "29/02/2027" }, MSG.toInvalid],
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
    ["TC_UC1.25_51", "Số HĐ có khoảng trắng hai đầu", { contractNo: " HĐ-2026-101 " }, { status: NE, count: 1 }],
    ["TC_UC1.25_52", "Ký tiếp, HĐ cũ hết hạn hôm nay (X1 min, r = 0)", { staff: "CB2026107", contractNo: "HĐ-2026-107", effectiveFrom: "01/12/2026", effectiveTo: "30/11/2028" }, { status: NE, count: 2, hd107To: "09/10/2026" }],
    ["TC_UC1.25_53", "Ký tiếp, HĐ cũ còn 1 ngày (X1 min+, r = 1)", { staff: "CB2026107", contractNo: "HĐ-2026-107", effectiveFrom: "01/12/2026", effectiveTo: "30/11/2028" }, { status: NE, count: 2, hd107To: "10/10/2026" }],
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

      const no = d.contractNo.trim(); // Số HĐ được lưu đã cắt khoảng trắng hai đầu
      const row = await contractRow(no);
      expect(row, `HĐ ${no} được tạo`).not.toBeNull();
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
        await expect(page.getByRole("row").filter({ hasText: no }).first(), "HĐ hiện trong tab Hợp đồng").toBeVisible();
      }
    });
  }

  test("TC_UC1.25_40 – Loại ngừng sử dụng, đồng thời vượt số lần ký loại đó", async ({ page }) => {
    await setupStaff("CB2026109", "Nhân sự kiểm thử 12540", "expired", [
      { no: "HĐ-2023-109", from: "01/01/2023", to: "31/12/2023", status: "expired", type: L2 },
      { no: "HĐ-2024-109", from: "01/01/2024", to: "31/12/2024", status: "expired", type: L2 },
    ]);
    expect(await signedCount("CB2026109", L2), "đã ký L2 2 lần").toBe(2);
    await enterStaff(page, "CB2026109");
    await chooseType(page, L2);
    await expectMessage(page, MSG.typeInactive);
    await expect(page.getByText(MSG.otherType), 'không báo "Vui lòng chọn loại hợp đồng khác."').toHaveCount(0);
    await expect(detailsForm(page), "biểu mẫu thông tin HĐ không mở").toBeHidden();
  });

  test("TC_UC1.25_45 – Hai trường cùng sai: Số HĐ trống và Ngày ký sau hôm nay", async ({ page }) => {
    const d = { ...STD, contractNo: "", signedOn: "10/10/2026" };
    const before = await sql("select count(*)::int n from employment_contracts");
    await enterStaff(page, d.staff);
    await chooseType(page, d.type);
    await fillAndSave(page, d);
    // Bước 4: chỉ báo trường sai đầu tiên
    await expectMessage(page, MSG.noEmpty);
    await expect(page.getByText(MSG.signedFuture), "chưa báo lỗi Ngày ký").toHaveCount(0);
    await expect(detailsForm(page).locator('input[name="contentHtml"], textarea[name="contentHtml"]'), "giữ dữ liệu đã nhập").toHaveValue(d.content);
    // Bước 5: nhập lại Số HĐ, giữ Ngày ký
    await detailsForm(page).locator('input[name="contractNo"]').fill("HĐ-2026-101");
    await dialog(page).getByRole("button", { name: "Lưu", exact: true }).click();
    await expectMessage(page, MSG.signedFuture);
    expect(await sql("select count(*)::int n from employment_contracts"), "không tạo HĐ").toEqual(before);
  });

  test("TC_UC1.25_50 – Nhân sự chỉ có HĐ \"Chưa có hiệu lực\", thêm HĐ trùng thời gian", async ({ page }) => {
    await sql("delete from employment_contracts where contract_no = 'HĐ-2026-111'");
    await setupStaff("CB2026110", "Nhân sự kiểm thử 12550", "none", [
      { no: "HĐ-2026-110", from: "01/11/2026", to: "31/10/2028", status: "not_effective" },
    ]);
    const prior = await contractRow("HĐ-2026-110");
    const d = { ...STD, staff: "CB2026110", contractNo: "HĐ-2026-111", effectiveFrom: "10/10/2026", effectiveTo: "09/10/2028" };
    await enterStaff(page, d.staff);
    await chooseType(page, d.type); // bước 1–2 qua được (k = 2)
    await fillAndSave(page, d);
    await expectMessage(page, MSG.period);
    expect(await contractRow("HĐ-2026-111"), "không tạo HĐ").toBeNull();
    expect(await contractRow("HĐ-2026-110"), "HĐ-2026-110 giữ nguyên").toEqual(prior);
  });

  test("TC_UC1.25_54 – Ký tiếp, HĐ cũ vừa hết hạn hôm qua (X1 min-, r = −1)", async ({ page }) => {
    await resetData("08/10/2026");
    // Bước 0: HĐ cũ đã tự chuyển "Hết hiệu lực", nhân sự "Chưa hợp đồng".
    // Dữ liệu vừa được dựng lại nên chạy job cập nhật trạng thái HĐ hằng ngày (00:05) của hệ thống trước khi kiểm tra.
    test.info().annotations.push({ type: "Ghi chú", description: "Bước 0: POST /api/jobs/contract-status/run (job hằng ngày của hệ thống)" });
    expect((await page.request.post(`${API}/api/jobs/contract-status/run`)).ok(), "chạy job trạng thái HĐ").toBeTruthy();
    await openContracts(page, "CB2026107");
    expect.soft((await contractRow("HĐ-2024-107")).status, 'HĐ-2024-107 "Hết hiệu lực"').toBe("expired");
    expect.soft((await staffContractStatus("CB2026107")).contract_status, 'nhân sự "Chưa hợp đồng"').toBe("none");
    const d = { ...STD, staff: "CB2026107", contractNo: "HĐ-2026-107", effectiveFrom: "01/12/2026", effectiveTo: "30/11/2028" };
    await enterStaff(page, d.staff);
    await chooseType(page, d.type);
    await fillAndSave(page, d);
    await expectMessageSoft(page, MSG.success);
    await expect(dialog(page)).toBeHidden();
    expect((await contractRow(d.contractNo))?.status, 'HĐ-2026-107 "Chưa có hiệu lực"').toBe("not_effective");
    expect((await staffContractStatus(d.staff)).contract_status, 'nhân sự vẫn "Chưa hợp đồng"').toBe("none");
    expect(await signedCount(d.staff), "số lần ký L1").toBe(2);
  });

  test("TC_UC1.25_55 – Ngày hết hạn 29/02 năm nhuận", async ({ page }) => {
    // Ngày 29/02 là giá trị đặc biệt nên gõ nguyên văn (không dời Δ); vẫn trong 12–36 tháng kể từ Ngày hiệu lực.
    const d = { ...STD };
    await enterStaff(page, d.staff);
    await chooseType(page, d.type);
    await expect(detailsForm(page)).toBeVisible();
    await fillDetails(page, detailsForm(page), d);
    await typeDate(detailsForm(page).locator('input[name="effectiveTo"]'), "29/02/2028");
    await dialog(page).getByRole("button", { name: "Lưu", exact: true }).click();
    await expectMessageSoft(page, MSG.success);
    await expect(dialog(page)).toBeHidden();
    const row = await contractRow(d.contractNo);
    expect(row, "HĐ được tạo").not.toBeNull();
    expect(row.effective_to, "lưu Ngày hết hạn 29/02/2028").toBe("2028-02-29");
    expect(row.status).toBe("not_effective");
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.25_01 | Không đạt | 10.0 | quay lại danh sách nhân sự (Expected pattern: /\/employees\/?(\?.*)?$/; Received string:  "http://localhost:5173/employees/c678786e-45a7-4af7-a6d0-99fac6efe9ed/contracts") |
| TC_UC1.25_02 | Không đạt | 10.3 | Không thấy thông báo "Không thể tạo hợp đồng mới". Hệ thống hiển thị: "Mã nhân sự không được để trống" |
| TC_UC1.25_03 | Đạt | 3.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_04 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_05 | Không đạt | 10.8 | Không thấy thông báo "Loại hợp đồng đã ngừng sử dụng". Hệ thống hiển thị: (không có thông báo nào) *Ghi chú:* "Hợp đồng theo mùa vụ" không có trong danh sách Loại hợp đồng (Hợp đồng thử việc; Hợp đồng xác định thời hạn (1 năm); Hợp đồng xác định thời hạn (2 năm); Hợp đồng xác định thời hạn (3 năm); Hợp đồng không xác định thời hạn; Hợp đồng vụ việc; Hợp đồng thỉnh giảng; Hợp đồng xác định thời hạn) |
| TC_UC1.25_06 | Đạt | 3.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_07 | Đạt | 5.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_08 | Không đạt | 12.6 | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_09 | Đạt | 6.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_10 | Không đạt | 14.5 | Không thấy thông báo "Ngày ký không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.25_11 | Đạt | 9.1 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_12 | Không đạt | 13.3 | Không thấy thông báo "Ngày hiệu lực không được để trống". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.25_13 | Không đạt | 14.7 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.25_14 | Không đạt | 15.3 | Không thấy thông báo "Ngày hết hạn không được để trống". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.25_15 | Không đạt | 14.7 | Không thấy thông báo "Ngày hết hạn không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.25_16 | Không đạt | 15.7 | Không thấy thông báo "Vui lòng chọn đơn vị công tác". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Đơn vị công tác không được để trống" |
| TC_UC1.25_17 | Không đạt | 14.1 | Không thấy thông báo "Chỉ chấp nhận tệp PDF". Hệ thống hiển thị: "Loại file không được hỗ trợ. Chỉ chấp nhận PDF, Excel, JPEG, PNG"; "Tải PDF thất bại"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_18 | Đạt | 8.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_19 | Đạt | 9.1 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_20 | Đạt | 7.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_21 | Đạt | 8.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_22 | Đạt | 7.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_23 | Không đạt | 14.7 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Còn hiệu lực)"]) |
| TC_UC1.25_24 | Không đạt | 16.0 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Còn hiệu lực)"]) |
| TC_UC1.25_25 | Không đạt | 16.2 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_26 | Không đạt | 17.2 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_27 | Không đạt | 16.5 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_28 | Không đạt | 15.5 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_29 | Không đạt | 14.6 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_30 | Không đạt | 15.0 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_31 | Không đạt | 15.7 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_32 | Không đạt | 15.6 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_33 | Không đạt | 15.4 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_34 | Không đạt | 14.6 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_35 | Không đạt | 13.1 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_36 | Không đạt | 13.3 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_37 | Không đạt | 14.3 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_38 | Không đạt | 12.4 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_39 | Không đạt | 14.2 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_40 | Không đạt | 11.1 | Không thấy thông báo "Loại hợp đồng đã ngừng sử dụng". Hệ thống hiển thị: (không có thông báo nào) *Ghi chú:* "Hợp đồng theo mùa vụ" không có trong danh sách Loại hợp đồng (Hợp đồng thử việc; Hợp đồng xác định thời hạn (1 năm); Hợp đồng xác định thời hạn (2 năm); Hợp đồng xác định thời hạn (3 năm); Hợp đồng không xác định thời hạn; Hợp đồng vụ việc; Hợp đồng thỉnh giảng; Hợp đồng xác định thời hạn) |
| TC_UC1.25_41 | Không đạt | 16.2 | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_42 | Không đạt | 15.5 | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_43 | Không đạt | 14.6 | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_44 | Đạt | 7.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_45 | Không đạt | 13.3 | chưa báo lỗi Ngày ký (Expected: 0; Received: 1) |
| TC_UC1.25_46 | Không đạt | 14.0 | Không thấy thông báo "Ngày ký không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Ngày không hợp lệ" |
| TC_UC1.25_47 | Không đạt | 13.9 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.25_48 | Không đạt | 14.3 | Không thấy thông báo "Ngày hết hạn không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_49 | Không đạt | 14.6 | Không thấy thông báo "Ngày hết hạn không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.25_50 | Đạt | 6.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.25_51 | Không đạt | 13.1 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_52 | Không đạt | 13.3 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_53 | Không đạt | 13.1 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_54 | Không đạt | 11.1 | nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") • expect(locator).toBeVisible() failed (Expected: visible; Received: <element(s) not found>) *Ghi chú:* Bước 0: POST /api/jobs/contract-status/run (job hằng ngày của hệ thống) |
| TC_UC1.25_55 | Không đạt | 13.8 | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |

**d) Các ca không đạt – đối chiếu mong đợi và thực tế** (42 ca)

| Mã ca | Kết quả mong đợi (bảng hộp đen) | Kết quả thực tế (hệ thống) |
| :--- | :--- | :--- |
| TC_UC1.25_01 | Quay lại danh sách nhân sự; không tạo HĐ. | quay lại danh sách nhân sự (Expected pattern: /\/employees\/?(\?.*)?$/; Received string:  "http://localhost:5173/employees/c678786e-45a7-4af7-a6d0-99fac6efe9ed/contracts") |
| TC_UC1.25_02 | Báo "Không thể tạo hợp đồng mới" (E1); use case kết thúc. | Không thấy thông báo "Không thể tạo hợp đồng mới". Hệ thống hiển thị: "Mã nhân sự không được để trống" |
| TC_UC1.25_05 | Báo "Loại hợp đồng đã ngừng sử dụng"; quay lại chọn loại, biểu mẫu thông tin HĐ không mở. | Không thấy thông báo "Loại hợp đồng đã ngừng sử dụng". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.25_08 | Báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /"; không tạo HĐ. | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_10 | Báo "Ngày ký không hợp lệ"; không tạo HĐ. | Không thấy thông báo "Ngày ký không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.25_12 | Báo "Ngày hiệu lực không được để trống"; không tạo HĐ. | Không thấy thông báo "Ngày hiệu lực không được để trống". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.25_13 | Báo "Ngày hiệu lực không hợp lệ"; không tạo HĐ. | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.25_14 | Báo "Ngày hết hạn không được để trống"; không tạo HĐ. | Không thấy thông báo "Ngày hết hạn không được để trống". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.25_15 | Báo "Ngày hết hạn không hợp lệ"; không tạo HĐ. | Không thấy thông báo "Ngày hết hạn không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.25_16 | Báo "Vui lòng chọn đơn vị công tác"; không tạo HĐ. | Không thấy thông báo "Vui lòng chọn đơn vị công tác". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Đơn vị công tác không được để trống" |
| TC_UC1.25_17 | Báo "Chỉ chấp nhận tệp PDF"; không tạo HĐ. | Không thấy thông báo "Chỉ chấp nhận tệp PDF". Hệ thống hiển thị: "Loại file không được hỗ trợ. Chỉ chấp nhận PDF, Excel, JPEG, PNG"; "Tải PDF thất bại"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_23 | Báo "Thêm mới hợp đồng thành công"; HĐ `HĐ-2026-101` gắn vào hồ sơ CB2026101, trạng thái "Còn hiệu lực"; trạng thái hợp đồng của nhân sự chuyển "Còn hiệu lực"; số lần ký L1 = 1. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Còn hiệu lực)"]) |
| TC_UC1.25_24 | Như TC_UC1.25_23. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Còn hiệu lực)"]) |
| TC_UC1.25_25 | Báo "Thêm mới hợp đồng thành công"; HĐ `HĐ-2026-101` gắn vào hồ sơ CB2026101 kèm tệp PDF, trạng thái "Chưa có hiệu lực"; trạng thái hợp đồng của CB2026101 vẫn "Chưa hợp đồng" (HĐ mới chưa áp dụng – RB7); số lần ký L1 = 1. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_26 | Báo "Thêm mới hợp đồng thành công"; HĐ `HĐ-2026-102` của CB2026102, "Chưa có hiệu lực"; `HĐ-2025-102` giữ nguyên; trạng thái hợp đồng của nhân sự vẫn "Chờ gia hạn" (HĐ đang áp dụng vẫn là HĐ cũ – RB7); số lần ký L1 = 2. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_27 | Như TC_UC1.25_26 (HĐ `HĐ-2026-107` của CB2026107). | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_28 | Như TC_UC1.25_27. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_29 | Như TC_UC1.25_25. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_30 | Như TC_UC1.25_25. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_31 | Như TC_UC1.25_25. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_32 | Như TC_UC1.25_26. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_33 | Như TC_UC1.25_26. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_34 | Như TC_UC1.25_25. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_35 | Như TC_UC1.25_25. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_36 | Như TC_UC1.25_25. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_37 | Như TC_UC1.25_25. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_38 | Như TC_UC1.25_25 nhưng HĐ không có nội dung và tệp đính kèm. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_39 | Báo "Thêm mới hợp đồng thành công"; thêm một HĐ của CB2026108 với ngày đã nhập, trạng thái "Chưa có hiệu lực"; số lần ký L1 = 2; Ngày chấm dứt và Ngày hết hạn ban đầu của `HĐ-2025-108` giữ nguyên. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_40 | Báo "Loại hợp đồng đã ngừng sử dụng" (**không** phải "Vui lòng chọn loại hợp đồng khác."); quay lại chọn loại, biểu mẫu thông tin HĐ không mở. | Không thấy thông báo "Loại hợp đồng đã ngừng sử dụng". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.25_41 | Như TC_UC1.25_08. | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_42 | Như TC_UC1.25_08. | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_43 | Như TC_UC1.25_08. | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_45 | Bước 4: chỉ báo "Số hợp đồng không được để trống" (trường sai đầu tiên), giữ dữ liệu đã nhập. Bước 5: báo "Ngày ký không được trong tương lai". Không tạo HĐ. | chưa báo lỗi Ngày ký (Expected: 0; Received: 1) |
| TC_UC1.25_46 | Như TC_UC1.25_10. | Không thấy thông báo "Ngày ký không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Ngày không hợp lệ" |
| TC_UC1.25_47 | Như TC_UC1.25_13. | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.25_48 | Như TC_UC1.25_15. | Không thấy thông báo "Ngày hết hạn không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "Thêm hợp đồng thành công (Chưa có hiệu lực)" |
| TC_UC1.25_49 | Như TC_UC1.25_15. | Không thấy thông báo "Ngày hết hạn không hợp lệ". Hệ thống hiển thị: "Tải PDF hợp đồng thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.25_51 | Như TC_UC1.25_25; Số HĐ được lưu là `HĐ-2026-101` (đã cắt khoảng trắng). | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_52 | Như TC_UC1.25_27. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_53 | Như TC_UC1.25_27. | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |
| TC_UC1.25_54 | Bước 0: `HĐ-2024-107` "Hết hiệu lực", nhân sự "Chưa hợp đồng". Báo "Thêm mới hợp đồng thành công"; HĐ `HĐ-2026-107` "Chưa có hiệu lực"; nhân sự vẫn "Chưa hợp đồng"; số lần ký L1 = 2. | nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") • expect(locator).toBeVisible() failed (Expected: visible; Received: <element(s) not found>) |
| TC_UC1.25_55 | Như TC_UC1.25_25 (lưu Ngày hết hạn `29/02/2028`). | Không thấy thông báo "Thêm mới hợp đồng thành công"; hệ thống hiển thị (Expected value: "Thêm mới hợp đồng thành công"; Received array: ["Tải PDF hợp đồng thành công", "Thêm hợp đồng thành công (Chưa có hiệu lực)"]) |

*Trích đầu ra của reporter `list` trong lần chạy toàn bộ `npx playwright test` (các dòng của `tests/uc-1.25-them-hop-dong.spec.ts`; ✓ = đạt, ✘ = không đạt):*

```text
  ✘   84 tests/uc-1.25-them-hop-dong.spec.ts:132:3 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_01 – Hủy khi nhập Mã nhân sự (10.0s)
  ✘   85 tests/uc-1.25-them-hop-dong.spec.ts:147:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_02 – Mã nhân sự để trống (10.3s)
  ✓   86 tests/uc-1.25-them-hop-dong.spec.ts:147:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_03 – Mã nhân sự không tồn tại (3.5s)
  ✓   87 tests/uc-1.25-them-hop-dong.spec.ts:147:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_04 – Nhân sự "Còn hiệu lực", còn 31 ngày (max+) (4.7s)
  ✘   88 tests/uc-1.25-them-hop-dong.spec.ts:155:3 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_05 – Chọn loại đã ngừng sử dụng (10.8s)
  ✓   89 tests/uc-1.25-them-hop-dong.spec.ts:163:3 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_06 – Vượt số lần ký L1 (k = 3, max+) (3.6s)
  ✓   90 tests/uc-1.25-them-hop-dong.spec.ts:226:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_07 – Số HĐ để trống (5.5s)
  ✘   91 tests/uc-1.25-them-hop-dong.spec.ts:226:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_08 – Số HĐ có chữ thường, khoảng trắng, ký tự đặc biệt (12.6s)
  ✓   92 tests/uc-1.25-them-hop-dong.spec.ts:226:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_09 – Ngày ký để trống (6.0s)
  ✘   93 tests/uc-1.25-them-hop-dong.spec.ts:226:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_10 – Ngày ký không có thật (14.5s)
  ✓   94 tests/uc-1.25-them-hop-dong.spec.ts:226:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_11 – Ngày ký sau hôm nay (max+) (9.1s)
  ✘   95 tests/uc-1.25-them-hop-dong.spec.ts:226:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_12 – Ngày hiệu lực để trống (13.3s)
  ✘   96 tests/uc-1.25-them-hop-dong.spec.ts:226:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_13 – Ngày hiệu lực không có thật (14.7s)
  ✘   97 tests/uc-1.25-them-hop-dong.spec.ts:226:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_14 – Ngày hết hạn để trống (15.3s)
  ✘   98 tests/uc-1.25-them-hop-dong.spec.ts:226:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_15 – Ngày hết hạn không có thật (14.7s)
  ✘   99 tests/uc-1.25-them-hop-dong.spec.ts:226:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_16 – Chưa chọn Đơn vị công tác (15.7s)
  ✘  100 tests/uc-1.25-them-hop-dong.spec.ts:226:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_17 – Tệp đính kèm không phải PDF (14.1s)
  ✓  101 tests/uc-1.25-them-hop-dong.spec.ts:226:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_18 – Ngày hết hạn trước Ngày hiệu lực (8.0s)
  ✓  102 tests/uc-1.25-them-hop-dong.spec.ts:226:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_19 – Thời hạn thiếu 1 ngày so với 12 tháng (min-) (9.1s)
  ✓  103 tests/uc-1.25-them-hop-dong.spec.ts:226:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_20 – Thời hạn thừa 1 ngày so với 36 tháng (max+) (7.4s)
  ✓  104 tests/uc-1.25-them-hop-dong.spec.ts:226:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_21 – Ngày hiệu lực trùng ngày hết hạn HĐ cũ (BR5 min-) (8.0s)
  ✓  105 tests/uc-1.25-them-hop-dong.spec.ts:226:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_22 – Số HĐ đã tồn tại (7.3s)
  ✘  106 tests/uc-1.25-them-hop-dong.spec.ts:226:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_41 – Số HĐ chỉ sai chữ thường (16.2s)
  ✘  107 tests/uc-1.25-them-hop-dong.spec.ts:226:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_42 – Số HĐ chỉ sai khoảng trắng ở giữa (15.5s)
  ✘  108 tests/uc-1.25-them-hop-dong.spec.ts:226:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_43 – Số HĐ chỉ sai ký tự đặc biệt (14.6s)
  ✓  109 tests/uc-1.25-them-hop-dong.spec.ts:226:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_44 – Số HĐ chỉ gồm khoảng trắng (7.4s)
  ✘  110 tests/uc-1.25-them-hop-dong.spec.ts:226:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_46 – Ngày ký sai định dạng (14.0s)
  ✘  111 tests/uc-1.25-them-hop-dong.spec.ts:226:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_47 – Ngày hiệu lực không phải ngày (13.9s)
  ✘  112 tests/uc-1.25-them-hop-dong.spec.ts:226:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_48 – Ngày hết hạn sai định dạng (14.3s)
  ✘  113 tests/uc-1.25-them-hop-dong.spec.ts:226:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_49 – Ngày hết hạn 29/02 năm không nhuận (14.6s)
  ✘  114 tests/uc-1.25-them-hop-dong.spec.ts:246:3 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_39 – Ký tiếp sau ngày chấm dứt nhưng trước ngày hết hạn ban đầu (14.2s)
  ✘  115 tests/uc-1.25-them-hop-dong.spec.ts:409:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_23 – Ngày hiệu lực hôm qua – HĐ "Còn hiệu lực" (max-) (14.7s)
  ✘  116 tests/uc-1.25-them-hop-dong.spec.ts:409:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_24 – Ngày hiệu lực hôm nay – HĐ "Còn hiệu lực" (max) (16.0s)
  ✘  117 tests/uc-1.25-them-hop-dong.spec.ts:409:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_25 – Tạo thành công – giá trị danh nghĩa (16.2s)
  ✘  118 tests/uc-1.25-them-hop-dong.spec.ts:409:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_26 – Ký tiếp, HĐ cũ còn 15 ngày (X1 nom, X2 k = 2 max) (17.2s)
  ✘  119 tests/uc-1.25-them-hop-dong.spec.ts:409:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_27 – Ký tiếp, HĐ cũ còn 29 ngày (X1 max-) (16.5s)
  ✘  120 tests/uc-1.25-them-hop-dong.spec.ts:409:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_28 – Ký tiếp, HĐ cũ còn 30 ngày (X1 max) (15.5s)
  ✘  121 tests/uc-1.25-them-hop-dong.spec.ts:409:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_29 – Ngày ký hôm qua (max-) (14.6s)
  ✘  122 tests/uc-1.25-them-hop-dong.spec.ts:409:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_30 – Ngày ký hôm nay (max) (15.0s)
  ✘  123 tests/uc-1.25-them-hop-dong.spec.ts:409:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_31 – Ngày hiệu lực sau hôm nay 2 ngày (min+) (15.7s)
  ✘  124 tests/uc-1.25-them-hop-dong.spec.ts:409:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_32 – Ngày hiệu lực ngay sau ngày hết hạn HĐ cũ (BR5 min) (15.6s)
  ✘  125 tests/uc-1.25-them-hop-dong.spec.ts:409:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_33 – Ngày hiệu lực sau ngày hết hạn HĐ cũ 2 ngày (BR5 min+) (15.4s)
  ✘  126 tests/uc-1.25-them-hop-dong.spec.ts:409:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_34 – Thời hạn đúng 12 tháng (min) (14.6s)
  ✘  127 tests/uc-1.25-them-hop-dong.spec.ts:409:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_35 – Thời hạn 12 tháng + 1 ngày (min+) (13.1s)
  ✘  128 tests/uc-1.25-them-hop-dong.spec.ts:409:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_36 – Thời hạn 36 tháng − 1 ngày (max-) (13.3s)
  ✘  129 tests/uc-1.25-them-hop-dong.spec.ts:409:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_37 – Thời hạn đúng 36 tháng (max) (14.3s)
  ✘  130 tests/uc-1.25-them-hop-dong.spec.ts:409:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_38 – Chỉ nhập trường bắt buộc (12.4s)
  ✘  131 tests/uc-1.25-them-hop-dong.spec.ts:409:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_51 – Số HĐ có khoảng trắng hai đầu (13.1s)
  ✘  132 tests/uc-1.25-them-hop-dong.spec.ts:409:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_52 – Ký tiếp, HĐ cũ hết hạn hôm nay (X1 min, r = 0) (13.3s)
  ✘  133 tests/uc-1.25-them-hop-dong.spec.ts:409:5 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_53 – Ký tiếp, HĐ cũ còn 1 ngày (X1 min+, r = 1) (13.1s)
  ✘  134 tests/uc-1.25-them-hop-dong.spec.ts:445:3 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_40 – Loại ngừng sử dụng, đồng thời vượt số lần ký loại đó (11.1s)
  ✘  135 tests/uc-1.25-them-hop-dong.spec.ts:468:3 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_45 – Hai trường cùng sai: Số HĐ trống và Ngày ký sau hôm nay (13.3s)
  ✓  136 tests/uc-1.25-them-hop-dong.spec.ts:493:3 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_50 – Nhân sự chỉ có HĐ "Chưa có hiệu lực", thêm HĐ trùng thời gian (6.2s)
  ✘  137 tests/uc-1.25-them-hop-dong.spec.ts:518:3 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_54 – Ký tiếp, HĐ cũ vừa hết hạn hôm qua (X1 min-, r = −1) (11.1s)
  ✘  138 tests/uc-1.25-them-hop-dong.spec.ts:549:3 › UC 1.25 – Thêm mới hợp đồng lao động › TC_UC1.25_55 – Ngày hết hạn 29/02 năm nhuận (13.8s)
```

**Nhận xét – lỗi phát hiện**

- **Thông báo thành công:** hệ thống báo "Thêm hợp đồng thành công (Chưa có hiệu lực / Còn hiệu lực)" thay cho "Thêm mới hợp đồng thành công" – 16 ca thành công (TC_UC1.25_23 – 38) không đạt chỉ vì câu thông báo; phần dữ liệu (HĐ gắn đúng hồ sơ, trạng thái HĐ theo Ngày hiệu lực so với hôm nay, số lần ký, tệp PDF, HĐ cũ giữ nguyên, trạng thái HĐ của nhân sự) đều đúng.
- **Không kiểm tra loại ký tự Số HĐ** (TC_UC1.25_08: `hđ 2026#101` được lưu).
- **Loại HĐ ngừng sử dụng bị ẩn khỏi danh sách** nên không có thông báo "Loại hợp đồng đã ngừng sử dụng" (TC_UC1.25_05).
- **Thông báo khác đặc tả:** mã nhân sự trống → "Mã nhân sự không được để trống" (TC_02); ngày trống → "Thời gian hợp đồng không hợp lệ…" (TC_12, 14); chưa chọn đơn vị → "Đơn vị công tác không được để trống" (TC_16); ngày không có thật bị trình duyệt chặn (TC_10, 13, 15).
- **TC_UC1.25_17:** tệp `.docx` bị từ chối khi tải lên ("Loại file không được hỗ trợ…") nhưng hợp đồng vẫn được lưu (không có tệp) thay vì không tạo HĐ.
- **TC_UC1.25_01:** "Hủy" đóng hộp thoại, ở lại tab Hợp đồng của hồ sơ, không quay lại danh sách nhân sự.
- **Ca bổ sung (TC_UC1.25_40–55):** Số HĐ chữ thường / khoảng trắng / ký tự đặc biệt đều được lưu (TC_41–43); hai trường sai cùng lúc báo cả hai lỗi (TC_45); ngày sai định dạng báo "Ngày không hợp lệ" chung hoặc bị trình duyệt chặn, `09-10-2028` còn được lưu thành công (TC_46–49). Loại ngừng sử dụng không có trong danh sách chọn nên không có thông báo (TC_40). TC_51–53, 55 lưu đúng dữ liệu (cắt khoảng trắng Số HĐ, ngày 29/02/2028…), chỉ sai câu thông báo thành công.
- **TC_UC1.25_54:** bước 0 chạy job cập nhật trạng thái HĐ hằng ngày của hệ thống (`POST /api/jobs/contract-status/run`): HĐ-2024-107 chuyển "Hết hiệu lực" đúng, nhưng job đồng thời chuyển CB2026107 sang **"Đã thôi việc"** (không phải "Chưa hợp đồng") nên không thêm được HĐ ký tiếp.

### KIỂM THỬ TỰ ĐỘNG - USE CASE 1.27: CHỈNH SỬA HỢP ĐỒNG LAO ĐỘNG CHƯA CÓ HIỆU LỰC

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.27-sua-hop-dong.spec.ts`. Trong 42 ca hộp đen đã thiết kế: **28 đạt / 14 không đạt / 0 chưa có kết quả** trong báo cáo chạy (tỷ lệ đạt 66,7%).

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.27_01 | Mở HĐ "Còn hiệu lực" | HĐ: `HĐ-2025-131` ("Còn hiệu lực") | Nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa; báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."; HĐ không đổi. | `tests/uc-1.27-sua-hop-dong.spec.ts:152` |
| TC_UC1.27_02 | Mở HĐ "Chờ gia hạn" | HĐ: `HĐ-2024-030` ("Chờ gia hạn") | Như TC_UC1.27_01. | `tests/uc-1.27-sua-hop-dong.spec.ts:152` |
| TC_UC1.27_03 | Mở HĐ "Hết hiệu lực" | HĐ: `HĐ-2022-011` ("Hết hiệu lực") | Như TC_UC1.27_01. | `tests/uc-1.27-sua-hop-dong.spec.ts:152` |
| TC_UC1.27_04 | Số HĐ bị xóa trắng | Số HĐ: *(trống)* | Báo "Số hợp đồng không được để trống"; quay lại màn hình chỉnh sửa, giữ dữ liệu đã nhập; HĐ không đổi. | `tests/uc-1.27-sua-hop-dong.spec.ts:221` |
| TC_UC1.27_05 | Số HĐ có chữ thường, khoảng trắng, ký tự đặc biệt | Số HĐ: `hđ 2026#130` | Báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /"; HĐ không đổi. | `tests/uc-1.27-sua-hop-dong.spec.ts:221` |
| TC_UC1.27_06 | Ngày ký bị xóa trắng | Ngày ký: *(trống)* | Báo "Ngày ký không được để trống"; HĐ không đổi. | `tests/uc-1.27-sua-hop-dong.spec.ts:221` |
| TC_UC1.27_07 | Ngày ký không có thật | Ngày ký: `31/09/2026` | Báo "Ngày ký không hợp lệ"; HĐ không đổi. | `tests/uc-1.27-sua-hop-dong.spec.ts:221` |
| TC_UC1.27_08 | Ngày ký sau hôm nay (max+) | Ngày ký: `10/10/2026` | Báo "Ngày ký không được trong tương lai"; HĐ không đổi. | `tests/uc-1.27-sua-hop-dong.spec.ts:221` |
| TC_UC1.27_09 | Ngày hiệu lực bị xóa trắng | Ngày hiệu lực: *(trống)* | Báo "Ngày hiệu lực không được để trống"; HĐ không đổi. | `tests/uc-1.27-sua-hop-dong.spec.ts:221` |
| TC_UC1.27_10 | Ngày hiệu lực không có thật | Ngày hiệu lực: `31/11/2026` | Báo "Ngày hiệu lực không hợp lệ"; HĐ không đổi. | `tests/uc-1.27-sua-hop-dong.spec.ts:221` |
| TC_UC1.27_11 | Ngày hết hạn bị xóa trắng | Ngày hết hạn: *(trống)* | Báo "Ngày hết hạn không được để trống"; HĐ không đổi. | `tests/uc-1.27-sua-hop-dong.spec.ts:221` |
| TC_UC1.27_12 | Ngày hết hạn không có thật | Ngày hết hạn: `30/02/2028` | Báo "Ngày hết hạn không hợp lệ"; HĐ không đổi. | `tests/uc-1.27-sua-hop-dong.spec.ts:221` |
| TC_UC1.27_13 | Đơn vị công tác bị xóa trắng | Đơn vị: *(chưa chọn)* | Báo "Vui lòng chọn đơn vị công tác"; HĐ không đổi. | `tests/uc-1.27-sua-hop-dong.spec.ts:244` |
| TC_UC1.27_14 | Thay tệp không phải PDF | File: `HD_2026_130.docx` | Báo "Chỉ chấp nhận tệp PDF"; HĐ giữ tệp cũ. | `tests/uc-1.27-sua-hop-dong.spec.ts:221` |
| TC_UC1.27_15 | HĐ đến Ngày hiệu lực trong lúc đang sửa (min-) | HĐ: `HĐ-2026-134` (Ngày hiệu lực hiện có `09/10/2026`); Nội dung: `Sửa đổi mô tả công việc` | Từ chối lưu, báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."; HĐ không đổi. | `tests/uc-1.27-sua-hop-dong.spec.ts:221` |
| TC_UC1.27_16 | Ngày hiệu lực mới là hôm nay (RB4 min-) | Ngày hiệu lực: `09/10/2026` | Báo "Ngày hiệu lực phải sau ngày hiện tại"; HĐ không đổi. | `tests/uc-1.27-sua-hop-dong.spec.ts:221` |
| TC_UC1.27_17 | Ngày hết hạn trước Ngày hiệu lực | Ngày hết hạn: `20/10/2025` | Báo "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"; HĐ không đổi. | `tests/uc-1.27-sua-hop-dong.spec.ts:221` |
| TC_UC1.27_18 | Thời hạn thiếu 1 ngày so với 12 tháng (min-) | Ngày hết hạn: `18/10/2027` | Như TC_UC1.27_17. | `tests/uc-1.27-sua-hop-dong.spec.ts:221` |
| TC_UC1.27_19 | Thời hạn thừa 1 ngày so với 36 tháng (max+) | Ngày hết hạn: `20/10/2029` | Như TC_UC1.27_17. | `tests/uc-1.27-sua-hop-dong.spec.ts:221` |
| TC_UC1.27_20 | Ngày hiệu lực trùng ngày hết hạn HĐ trước (RB5 min-) | HĐ: `HĐ-2026-045`; Ngày hiệu lực: `31/10/2026` (giữ hết hạn `31/10/2028`) | Như TC_UC1.27_17; `HĐ-2026-045` và `HĐ-2024-030` không đổi. | `tests/uc-1.27-sua-hop-dong.spec.ts:221` |
| TC_UC1.27_21 | Số HĐ trùng HĐ khác | Số HĐ: `HĐ-2026-101` | Báo "Số hợp đồng đã tồn tại"; HĐ không đổi. | `tests/uc-1.27-sua-hop-dong.spec.ts:221` |
| TC_UC1.27_22 | Sửa thành công – giá trị danh nghĩa | Dữ liệu chuẩn | Báo "Cập nhật hợp đồng thành công"; HĐ hiện Số `HĐ-2026-130A`, hiệu lực `20/10/2026` – `19/10/2028`, nội dung mới, vẫn "Chưa có hiệu lực"; lịch sử thay đổi thêm 1 dòng. | `tests/uc-1.27-sua-hop-dong.spec.ts:364` |
| TC_UC1.27_23 | HĐ có Ngày hiệu lực hiện có là ngày mai (X1 min) | HĐ: `HĐ-2026-132` (hiệu lực hiện có `10/10/2026`); Số HĐ `HĐ-2026-132A`; các trường khác như dữ liệu chuẩn | Như TC_UC1.27_22 (đối với `HĐ-2026-132`). | `tests/uc-1.27-sua-hop-dong.spec.ts:364` |
| TC_UC1.27_24 | HĐ có Ngày hiệu lực hiện có sau hôm nay 2 ngày (X1 min+) | HĐ: `HĐ-2026-133` (hiệu lực hiện có `11/10/2026`); Số HĐ `HĐ-2026-133A`; các trường khác như dữ liệu chuẩn | Như TC_UC1.27_22 (đối với `HĐ-2026-133`). | `tests/uc-1.27-sua-hop-dong.spec.ts:364` |
| TC_UC1.27_25 | Giữ nguyên Số HĐ cũ | Số HĐ: `HĐ-2026-130` (không đổi) | Như TC_UC1.27_22, Số HĐ vẫn `HĐ-2026-130` (không bị báo trùng với chính nó). | `tests/uc-1.27-sua-hop-dong.spec.ts:364` |
| TC_UC1.27_26 | Ngày ký hôm qua (max-) | Ngày ký: `08/10/2026` | Như TC_UC1.27_22. | `tests/uc-1.27-sua-hop-dong.spec.ts:364` |
| TC_UC1.27_27 | Ngày ký hôm nay (max) | Ngày ký: `09/10/2026` | Như TC_UC1.27_22. | `tests/uc-1.27-sua-hop-dong.spec.ts:364` |
| TC_UC1.27_28 | Ngày hiệu lực mới là ngày mai (RB4 min) | Ngày hiệu lực: `10/10/2026`; Ngày hết hạn: `09/10/2028` | Như TC_UC1.27_22. | `tests/uc-1.27-sua-hop-dong.spec.ts:364` |
| TC_UC1.27_29 | Ngày hiệu lực mới sau hôm nay 2 ngày (RB4 min+) | Ngày hiệu lực: `11/10/2026`; Ngày hết hạn: `10/10/2028` | Như TC_UC1.27_22. | `tests/uc-1.27-sua-hop-dong.spec.ts:364` |
| TC_UC1.27_30 | Ngày hiệu lực ngay sau HĐ trước (RB5 min) | HĐ: `HĐ-2026-045`; Ngày hiệu lực: `01/11/2026` (biên min, bằng giá trị hiện có); Ngày hết hạn: `31/10/2028`; Nội dung: `Bổ sung điều khoản làm việc tại cơ sở 2` | Cập nhật thành công, nội dung mới được lưu, lịch sử thay đổi thêm 1 dòng; `HĐ-2026-045` vẫn "Chưa có hiệu lực"; `HĐ-2024-030` không đổi. | `tests/uc-1.27-sua-hop-dong.spec.ts:364` |
| TC_UC1.27_31 | Ngày hiệu lực sau HĐ trước 2 ngày (RB5 min+) | HĐ: `HĐ-2026-045`; Ngày hiệu lực: `02/11/2026`; Ngày hết hạn: `01/11/2028`; Nội dung: `Bổ sung điều khoản làm việc tại cơ sở 2` | Như TC_UC1.27_30. | `tests/uc-1.27-sua-hop-dong.spec.ts:364` |
| TC_UC1.27_32 | Thời hạn đúng 12 tháng (min) | Ngày hết hạn: `19/10/2027` | Như TC_UC1.27_22. | `tests/uc-1.27-sua-hop-dong.spec.ts:364` |
| TC_UC1.27_33 | Thời hạn 12 tháng + 1 ngày (min+) | Ngày hết hạn: `20/10/2027` | Như TC_UC1.27_22. | `tests/uc-1.27-sua-hop-dong.spec.ts:364` |
| TC_UC1.27_34 | Thời hạn 36 tháng − 1 ngày (max-) | Ngày hết hạn: `18/10/2029` | Như TC_UC1.27_22. | `tests/uc-1.27-sua-hop-dong.spec.ts:364` |
| TC_UC1.27_35 | Thời hạn đúng 36 tháng (max) | Ngày hết hạn: `19/10/2029` | Như TC_UC1.27_22. | `tests/uc-1.27-sua-hop-dong.spec.ts:364` |
| TC_UC1.27_36 | Xóa Nội dung, thay tệp PDF mới | Nội dung: *(trống)*; File: `HD_2026_130_ky_lai.pdf` | Như TC_UC1.27_22; HĐ không có nội dung, tệp đính kèm là `HD_2026_130_ky_lai.pdf`. | `tests/uc-1.27-sua-hop-dong.spec.ts:364` |
| TC_UC1.27_37 | Dời ngày hiệu lực về sau ngày chấm dứt nhưng trước ngày hết hạn ban đầu của HĐ trước | Ngày hiệu lực mới: `12/10/2026`; Ngày hết hạn mới: `11/10/2028`; giữ nguyên các trường khác. | Báo "Cập nhật hợp đồng thành công"; lưu hai ngày mới, giữ trạng thái "Chưa có hiệu lực" và thêm 1 dòng lịch sử; Ngày chấm dứt và Ngày hết hạn ban đầu của `HĐ-2024-031` giữ nguyên. | `tests/uc-1.27-sua-hop-dong.spec.ts:267` |
| TC_UC1.27_38 | HĐ vừa tự chuyển sang "Còn hiệu lực" khi đến Ngày hiệu lực (T4) | HĐ: `HĐ-2026-132` (Ngày hiệu lực `10/10/2026`) | Bước 1: `HĐ-2026-132` chuyển "Còn hiệu lực" (T4). Bước 2: như TC_UC1.27_01. | `tests/uc-1.27-sua-hop-dong.spec.ts:398` |
| TC_UC1.27_39 | Hai trường cùng sai: Số HĐ sai ký tự và Ngày ký trống | Số HĐ: `hđ-2026-130`; Ngày ký: *(trống)* | Bước 3: chỉ báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /" (trường sai đầu tiên), giữ dữ liệu đã nhập. Bước 4: báo "Ngày ký không được để trống". HĐ không đổi. | `tests/uc-1.27-sua-hop-dong.spec.ts:423` |
| TC_UC1.27_40 | Ngày hiệu lực sai định dạng | Ngày hiệu lực: `2026-10-20` | Như TC_UC1.27_10. | `tests/uc-1.27-sua-hop-dong.spec.ts:221` |
| TC_UC1.27_41 | HĐ bị xóa trong lúc đang sửa | Dữ liệu chuẩn | Từ chối lưu, báo "Không tìm thấy hợp đồng"; không tạo lại HĐ, không ghi lịch sử thay đổi. | `tests/uc-1.27-sua-hop-dong.spec.ts:452` |
| TC_UC1.27_42 | Ngày hiệu lực mới ở quá khứ | Ngày hiệu lực: `01/10/2026` | Như TC_UC1.27_16. | `tests/uc-1.27-sua-hop-dong.spec.ts:221` |

**b) Mã kịch bản kiểm thử**

Tệp `tests/uc-1.27-sua-hop-dong.spec.ts` (các hàm dùng chung – đăng nhập, khôi phục dữ liệu, so khớp thông báo, nhập ngày – nằm trong `tests/support/`, xem phần chung):

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.27: CHỈNH SỬA HỢP ĐỒNG LAO ĐỘNG CHƯA CÓ HIỆU LỰC (Ngô Đức Nam Khánh)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.27_01 … TC_UC1.27_42.
// Ngày trong bảng ca tính theo "hôm nay" 09/10/2026 – xem sd() trong support/contracts.ts.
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
  "HĐ-2026-046": "CB2026022",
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
    ["TC_UC1.27_40", "Ngày hiệu lực sai định dạng", { effectiveFrom: "2026-10-20" }, MSG.effInvalid],
    ["TC_UC1.27_42", "Ngày hiệu lực mới ở quá khứ", { effectiveFrom: "01/10/2026" }, MSG.effAfterToday],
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

  test("TC_UC1.27_38 – HĐ vừa tự chuyển sang \"Còn hiệu lực\" khi đến Ngày hiệu lực (T4)", async ({ page }) => {
    // Bước 1: "đặt ngày hệ thống 10/10/2026" – không đổi được đồng hồ máy chủ khi đang chạy: lùi các mốc ngày của
    // HĐ-2026-132 1 ngày (tương đương đồng hồ tiến 1 ngày) rồi chạy job cập nhật trạng thái HĐ của hệ thống (UC 1.34).
    test.info().annotations.push({ type: "Ghi chú", description: "Bước 1: lùi mốc ngày HĐ-2026-132 1 ngày + POST /api/jobs/contract-status/run" });
    const no = "HĐ-2026-132";
    await sql("update employment_contracts set signed_on = signed_on - 1, effective_from = effective_from - 1, effective_to = effective_to - 1 where contract_no = $1", [no]);
    expect((await page.request.post(`${API}/api/jobs/contract-status/run`)).ok(), "chạy job trạng thái HĐ").toBeTruthy();
    expect((await contractRow(no)).status, 'Bước 1: HĐ-2026-132 chuyển "Còn hiệu lực" (T4)').toBe("valid");
    // Bước 2: như TC_UC1.27_01
    const before = await snapshot(no);
    await openContracts(page, OWNER[no]!);
    const editBtn = contractRowUi(page, no).locator("button:has(svg.lucide-pencil)");
    const shown = (await editBtn.count()) > 0 && (await editBtn.isVisible());
    const usable = shown && (await editBtn.isEnabled());
    expect.soft(usable, 'nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa').toBe(false);
    if (usable) await editBtn.click();
    else if (shown) await editBtn.locator("..").hover();
    await expectMessage(page, MSG.onlyNotEffective);
    await expect(editDialog(page), "không mở màn hình chỉnh sửa").toBeHidden();
    expect(await snapshot(no), "HĐ không đổi").toEqual(before);
  });

  test("TC_UC1.27_39 – Hai trường cùng sai: Số HĐ sai ký tự và Ngày ký trống", async ({ page }) => {
    const no = "HĐ-2026-130";
    const before = await snapshot(no);
    await openEdit(page, no);
    await expect(editForm(page)).toBeVisible();
    await fillDetails(page, editForm(page), { ...STD, contractNo: "hđ-2026-130", signedOn: "" });
    await editDialog(page).getByRole("button", { name: "Lưu", exact: true }).click();
    // Bước 3: chỉ báo trường sai đầu tiên, giữ dữ liệu đã nhập
    await expectMessage(page, MSG.noChars);
    await expect(page.getByText(MSG.signedEmpty), "chưa báo lỗi Ngày ký").toHaveCount(0);
    await expect(editForm(page).locator('textarea[name="contentHtml"]'), "giữ dữ liệu đã nhập").toHaveValue(STD.content!);
    // Bước 4: sửa Số HĐ, giữ Ngày ký trống
    await editForm(page).locator('input[name="contractNo"]').fill("HĐ-2026-130A");
    await editDialog(page).getByRole("button", { name: "Lưu", exact: true }).click();
    await expectMessage(page, MSG.signedEmpty);
    expect(await snapshot(no), "HĐ không đổi").toEqual(before);
  });

  test("TC_UC1.27_41 – HĐ bị xóa trong lúc đang sửa", async ({ page }) => {
    const before = await contractRow("HĐ-2026-130");
    const history = await auditCount(before.id);
    await openEdit(page, "HĐ-2026-130");
    await expect(editForm(page)).toBeVisible();
    await fillDetails(page, editForm(page), STD);
    await sql("delete from employment_contracts where contract_no = 'HĐ-2026-130'"); // phiên khác xóa HĐ
    await editDialog(page).getByRole("button", { name: "Lưu", exact: true }).click();
    await expectMessage(page, "Không tìm thấy hợp đồng");
    expect(await contractRow("HĐ-2026-130"), "không tạo lại HĐ").toBeNull();
    expect(await contractRow(STD.contractNo!), "không tạo HĐ mới").toBeNull();
    expect(await auditCount(before.id), "không ghi lịch sử thay đổi").toBe(history);
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.27_01 | Không đạt | 3.0 | nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa (Expected: false; Received: true) |
| TC_UC1.27_02 | Không đạt | 3.1 | nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa (Expected: false; Received: true) |
| TC_UC1.27_03 | Không đạt | 3.2 | nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa (Expected: false; Received: true) |
| TC_UC1.27_04 | Đạt | 4.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_05 | Không đạt | 11.5 | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Cập nhật hợp đồng thành công" |
| TC_UC1.27_06 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_07 | Không đạt | 12.1 | Không thấy thông báo "Ngày ký không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.27_08 | Đạt | 5.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_09 | Không đạt | 11.6 | Không thấy thông báo "Ngày hiệu lực không được để trống". Hệ thống hiển thị: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.27_10 | Không đạt | 12.3 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.27_11 | Không đạt | 11.8 | Không thấy thông báo "Ngày hết hạn không được để trống". Hệ thống hiển thị: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.27_12 | Không đạt | 12.0 | Không thấy thông báo "Ngày hết hạn không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.27_13 | Không đạt | 5.7 | không xóa trắng được Đơn vị công tác (các lựa chọn: Ban Giám hiệu; Hội đồng trường; Khoa Công nghệ thông tin; Bộ môn Công nghệ Phần mềm; Bộ môn Hệ thống Thông tin; Bộ môn Khoa học Máy tính; Bộ môn Mạng Máy tính; Khoa Công trình; Bộ môn Công trình Thủy nông; Bộ môn Vật liệu Xây dựng; Bộ môn Xây dựng Dân dụng; Khoa Cơ bản; Khoa Cơ khí; Bộ môn Kỹ thuật cơ khí; Bộ môn Ô tô; Khoa Kinh tế và Quản lý; Khoa Kỹ thuật Tài nguyên nước; Khoa Lý luận chính trị; Khoa Môi trường; Bộ môn Kỹ thuật môi trường; Bộ môn Quản lý môi trường; Khoa Ngoại ngữ; Khoa Điện - Điện tử; Phòng Công tác Sinh viên; Phòng Cơ sở Vật chất; Phòng Hợp tác Quốc tế; Phòng Khoa học Công nghệ; Phòng Kế hoạch - Tài chính; Phòng Thanh tra - Pháp chế; Phòng Tổ chức - Hành chính; Phòng Đào tạo Đại học; Trung tâm CNTT và Truyền thông; Trung tâm Thông tin - Thư viện; Trung tâm Đào tạo và HTQT; Trường Đại học Thủy Lợi; Khoa CNTT; Bộ môn Tin học; Bộ môn Tin học ứng dụng; Khoa Kinh tế; Khoa Kỹ thuật Tài nguyên nước; Khoa Kỹ thuật tài nguyên nước; Phòng Hành chính; Phòng Quản trị; Phòng Thiết bị; Phòng thí nghiệm Phần mềm; Phòng Đào tạo; Trung tâm Tin học; Viện Kỹ thuật biển; Bộ môn Công trình biển; Viện Thủy điện và Năng lượng tái tạo; Phòng thí nghiệm Thủy lực; Đơn vị mới) (Expected: > 0; Received:   0) |
| TC_UC1.27_14 | Không đạt | 12.6 | Không thấy thông báo "Chỉ chấp nhận tệp PDF". Hệ thống hiển thị: "Loại file không được hỗ trợ. Chỉ chấp nhận PDF, Excel, JPEG, PNG"; "Tải PDF thất bại"; "Cập nhật hợp đồng thành công" |
| TC_UC1.27_15 | Đạt | 4.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_16 | Đạt | 5.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_17 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_18 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_19 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_20 | Đạt | 4.1 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_21 | Đạt | 5.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_22 | Đạt | 4.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_23 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_24 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_25 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_26 | Đạt | 4.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_27 | Đạt | 4.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_28 | Đạt | 4.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_29 | Đạt | 4.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_30 | Đạt | 4.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_31 | Đạt | 4.1 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_32 | Đạt | 4.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_33 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_34 | Đạt | 4.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_35 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_36 | Đạt | 5.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_37 | Đạt | 5.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_38 | Không đạt | 3.2 | nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa (Expected: false; Received: true) *Ghi chú:* Bước 1: lùi mốc ngày HĐ-2026-132 1 ngày + POST /api/jobs/contract-status/run |
| TC_UC1.27_39 | Không đạt | 11.9 | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Ngày ký không được để trống" |
| TC_UC1.27_40 | Không đạt | 11.6 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Ngày không hợp lệ"; "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.27_41 | Đạt | 5.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.27_42 | Đạt | 5.7 | Đạt các kiểm tra trong kịch bản. |

**d) Các ca không đạt – đối chiếu mong đợi và thực tế** (14 ca)

| Mã ca | Kết quả mong đợi (bảng hộp đen) | Kết quả thực tế (hệ thống) |
| :--- | :--- | :--- |
| TC_UC1.27_01 | Nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa; báo "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực."; HĐ không đổi. | nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa (Expected: false; Received: true) |
| TC_UC1.27_02 | Như TC_UC1.27_01. | nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa (Expected: false; Received: true) |
| TC_UC1.27_03 | Như TC_UC1.27_01. | nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa (Expected: false; Received: true) |
| TC_UC1.27_05 | Báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /"; HĐ không đổi. | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Cập nhật hợp đồng thành công" |
| TC_UC1.27_07 | Báo "Ngày ký không hợp lệ"; HĐ không đổi. | Không thấy thông báo "Ngày ký không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.27_09 | Báo "Ngày hiệu lực không được để trống"; HĐ không đổi. | Không thấy thông báo "Ngày hiệu lực không được để trống". Hệ thống hiển thị: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.27_10 | Báo "Ngày hiệu lực không hợp lệ"; HĐ không đổi. | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.27_11 | Báo "Ngày hết hạn không được để trống"; HĐ không đổi. | Không thấy thông báo "Ngày hết hạn không được để trống". Hệ thống hiển thị: "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |
| TC_UC1.27_12 | Báo "Ngày hết hạn không hợp lệ"; HĐ không đổi. | Không thấy thông báo "Ngày hết hạn không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.27_13 | Báo "Vui lòng chọn đơn vị công tác"; HĐ không đổi. | không xóa trắng được Đơn vị công tác (các lựa chọn: Ban Giám hiệu; Hội đồng trường; Khoa Công nghệ thông tin; Bộ môn Công nghệ Phần mềm; Bộ môn Hệ thống Thông tin; Bộ môn Khoa học Máy tính; Bộ môn Mạng Máy tính; Khoa Công trình; Bộ môn Công trình Thủy nông; Bộ môn Vật liệu Xây dựng; Bộ môn Xây dựng Dân dụng; Khoa Cơ bản; Khoa Cơ khí; Bộ môn Kỹ thuật cơ khí; Bộ môn Ô tô; Khoa Kinh tế và Quản lý; Khoa Kỹ thuật Tài nguyên nước; Khoa Lý luận chính trị; Khoa Môi trường; Bộ môn Kỹ thuật môi trường; Bộ môn Quản lý môi trường; Khoa Ngoại ngữ; Khoa Điện - Điện tử; Phòng Công tác Sinh viên; Phòng Cơ sở Vật chất; Phòng Hợp tác Quốc tế; Phòng Khoa học Công nghệ; Phòng Kế hoạch - Tài chính; Phòng Thanh tra - Pháp chế; Phòng Tổ chức - Hành chính; Phòng Đào tạo Đại học; Trung tâm CNTT và Truyền thông; Trung tâm Thông tin - Thư viện; Trung tâm Đào tạo và HTQT; Trường Đại học Thủy Lợi; Khoa CNTT; Bộ môn Tin học; Bộ môn Tin học ứng dụng; Khoa Kinh tế; Khoa Kỹ thuật Tài nguyên nước; Khoa Kỹ thuật tài nguyên nước; Phòng Hành chính; Phòng Quản trị; Phòng Thiết bị; Phòng thí nghiệm Phần mềm; Phòng Đào tạo; Trung tâm Tin học; Viện Kỹ thuật biển; Bộ môn Công trình biển; Viện Thủy điện và Năng lượng tái tạo; Phòng thí nghiệm Thủy lực; Đơn vị mới) (Expected: > 0; Received:   0) |
| TC_UC1.27_14 | Báo "Chỉ chấp nhận tệp PDF"; HĐ giữ tệp cũ. | Không thấy thông báo "Chỉ chấp nhận tệp PDF". Hệ thống hiển thị: "Loại file không được hỗ trợ. Chỉ chấp nhận PDF, Excel, JPEG, PNG"; "Tải PDF thất bại"; "Cập nhật hợp đồng thành công" |
| TC_UC1.27_38 | Bước 1: `HĐ-2026-132` chuyển "Còn hiệu lực" (T4). Bước 2: như TC_UC1.27_01. | nút "Sửa hợp đồng" bị ẩn / vô hiệu hóa (Expected: false; Received: true) |
| TC_UC1.27_39 | Bước 3: chỉ báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /" (trường sai đầu tiên), giữ dữ liệu đã nhập. Bước 4: báo "Ngày ký không được để trống". HĐ không đổi. | Không thấy thông báo "Số hợp đồng chỉ gồm chữ in hoa, chữ số, dấu - và /". Hệ thống hiển thị: "Ngày ký không được để trống" |
| TC_UC1.27_40 | Như TC_UC1.27_10. | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Ngày không hợp lệ"; "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước" |

*Trích đầu ra của reporter `list` trong lần chạy toàn bộ `npx playwright test` (các dòng của `tests/uc-1.27-sua-hop-dong.spec.ts`; ✓ = đạt, ✘ = không đạt):*

```text
  ✘  139 tests/uc-1.27-sua-hop-dong.spec.ts:152:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_01 – Mở HĐ "Còn hiệu lực" (3.0s)
  ✘  140 tests/uc-1.27-sua-hop-dong.spec.ts:152:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_02 – Mở HĐ "Chờ gia hạn" (3.1s)
  ✘  141 tests/uc-1.27-sua-hop-dong.spec.ts:152:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_03 – Mở HĐ "Hết hiệu lực" (3.2s)
  ✓  142 tests/uc-1.27-sua-hop-dong.spec.ts:221:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_04 – Số HĐ bị xóa trắng (4.5s)
  ✘  143 tests/uc-1.27-sua-hop-dong.spec.ts:221:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_05 – Số HĐ có chữ thường, khoảng trắng, ký tự đặc biệt (11.5s)
  ✓  144 tests/uc-1.27-sua-hop-dong.spec.ts:221:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_06 – Ngày ký bị xóa trắng (4.8s)
  ✘  145 tests/uc-1.27-sua-hop-dong.spec.ts:221:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_07 – Ngày ký không có thật (12.1s)
  ✓  146 tests/uc-1.27-sua-hop-dong.spec.ts:221:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_08 – Ngày ký sau hôm nay (max+) (5.4s)
  ✘  147 tests/uc-1.27-sua-hop-dong.spec.ts:221:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_09 – Ngày hiệu lực bị xóa trắng (11.6s)
  ✘  148 tests/uc-1.27-sua-hop-dong.spec.ts:221:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_10 – Ngày hiệu lực không có thật (12.3s)
  ✘  149 tests/uc-1.27-sua-hop-dong.spec.ts:221:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_11 – Ngày hết hạn bị xóa trắng (11.8s)
  ✘  150 tests/uc-1.27-sua-hop-dong.spec.ts:221:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_12 – Ngày hết hạn không có thật (12.0s)
  ✘  151 tests/uc-1.27-sua-hop-dong.spec.ts:221:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_14 – Thay tệp không phải PDF (12.6s)
  ✓  152 tests/uc-1.27-sua-hop-dong.spec.ts:221:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_15 – HĐ đến Ngày hiệu lực trong lúc đang sửa (min-) (4.0s)
  ✓  153 tests/uc-1.27-sua-hop-dong.spec.ts:221:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_16 – Ngày hiệu lực mới là hôm nay (RB4 min-) (5.3s)
  ✓  154 tests/uc-1.27-sua-hop-dong.spec.ts:221:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_17 – Ngày hết hạn trước Ngày hiệu lực (4.7s)
  ✓  155 tests/uc-1.27-sua-hop-dong.spec.ts:221:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_18 – Thời hạn thiếu 1 ngày so với 12 tháng (min-) (4.7s)
  ✓  156 tests/uc-1.27-sua-hop-dong.spec.ts:221:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_19 – Thời hạn thừa 1 ngày so với 36 tháng (max+) (4.8s)
  ✓  157 tests/uc-1.27-sua-hop-dong.spec.ts:221:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_20 – Ngày hiệu lực trùng ngày hết hạn HĐ trước (RB5 min-) (4.1s)
  ✓  158 tests/uc-1.27-sua-hop-dong.spec.ts:221:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_21 – Số HĐ trùng HĐ khác (5.2s)
  ✘  159 tests/uc-1.27-sua-hop-dong.spec.ts:221:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_40 – Ngày hiệu lực sai định dạng (11.6s)
  ✓  160 tests/uc-1.27-sua-hop-dong.spec.ts:221:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_42 – Ngày hiệu lực mới ở quá khứ (5.7s)
  ✘  161 tests/uc-1.27-sua-hop-dong.spec.ts:244:3 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_13 – Đơn vị công tác bị xóa trắng (5.7s)
  ✓  162 tests/uc-1.27-sua-hop-dong.spec.ts:267:3 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_37 – Dời ngày hiệu lực về sau ngày chấm dứt nhưng trước ngày hết hạn ban đầu (5.3s)
  ✓  163 tests/uc-1.27-sua-hop-dong.spec.ts:364:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_22 – Sửa thành công – giá trị danh nghĩa (4.9s)
  ✓  164 tests/uc-1.27-sua-hop-dong.spec.ts:364:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_23 – HĐ có Ngày hiệu lực hiện có là ngày mai (X1 min) (4.8s)
  ✓  165 tests/uc-1.27-sua-hop-dong.spec.ts:364:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_24 – HĐ có Ngày hiệu lực hiện có sau hôm nay 2 ngày (X1 min+) (4.8s)
  ✓  166 tests/uc-1.27-sua-hop-dong.spec.ts:364:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_25 – Giữ nguyên Số HĐ cũ (4.7s)
  ✓  167 tests/uc-1.27-sua-hop-dong.spec.ts:364:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_26 – Ngày ký hôm qua (max-) (4.4s)
  ✓  168 tests/uc-1.27-sua-hop-dong.spec.ts:364:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_27 – Ngày ký hôm nay (max) (4.9s)
  ✓  169 tests/uc-1.27-sua-hop-dong.spec.ts:364:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_28 – Ngày hiệu lực mới là ngày mai (RB4 min) (4.5s)
  ✓  170 tests/uc-1.27-sua-hop-dong.spec.ts:364:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_29 – Ngày hiệu lực mới sau hôm nay 2 ngày (RB4 min+) (4.4s)
  ✓  171 tests/uc-1.27-sua-hop-dong.spec.ts:364:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_30 – Ngày hiệu lực ngay sau HĐ trước (RB5 min) (4.2s)
  ✓  172 tests/uc-1.27-sua-hop-dong.spec.ts:364:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_31 – Ngày hiệu lực sau HĐ trước 2 ngày (RB5 min+) (4.1s)
  ✓  173 tests/uc-1.27-sua-hop-dong.spec.ts:364:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_32 – Thời hạn đúng 12 tháng (min) (4.6s)
  ✓  174 tests/uc-1.27-sua-hop-dong.spec.ts:364:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_33 – Thời hạn 12 tháng + 1 ngày (min+) (4.7s)
  ✓  175 tests/uc-1.27-sua-hop-dong.spec.ts:364:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_34 – Thời hạn 36 tháng − 1 ngày (max-) (4.6s)
  ✓  176 tests/uc-1.27-sua-hop-dong.spec.ts:364:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_35 – Thời hạn đúng 36 tháng (max) (4.8s)
  ✓  177 tests/uc-1.27-sua-hop-dong.spec.ts:364:5 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_36 – Xóa Nội dung, thay tệp PDF mới (5.5s)
  ✘  178 tests/uc-1.27-sua-hop-dong.spec.ts:398:3 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_38 – HĐ vừa tự chuyển sang "Còn hiệu lực" khi đến Ngày hiệu lực (T4) (3.2s)
  ✘  179 tests/uc-1.27-sua-hop-dong.spec.ts:423:3 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_39 – Hai trường cùng sai: Số HĐ sai ký tự và Ngày ký trống (11.9s)
  ✓  180 tests/uc-1.27-sua-hop-dong.spec.ts:452:3 › UC 1.27 – Chỉnh sửa hợp đồng lao động chưa có hiệu lực › TC_UC1.27_41 – HĐ bị xóa trong lúc đang sửa (5.0s)
```

**Nhận xét – lỗi phát hiện**

- **TC_UC1.27_01 – 03:** với HĐ "Còn hiệu lực", "Chờ gia hạn", "Hết hiệu lực", nút "Sửa hợp đồng" (biểu tượng bút) vẫn hiện và bấm được – đặc tả yêu cầu nút bị ẩn / vô hiệu hóa; khi bấm hệ thống báo đúng "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực." và HĐ không đổi.
- **Không kiểm tra loại ký tự Số HĐ** (TC_UC1.27_05: hợp đồng bị sửa thành `hđ 2026#130`).
- **Ngày bị xóa trắng** (TC_UC1.27_09, 11) cho thông báo chung "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước"; ngày không có thật bị trình duyệt chặn (TC_UC1.27_07, 10, 12).
- **TC_UC1.27_13:** ô Đơn vị công tác không có lựa chọn trống – không xóa trắng được.
- **TC_UC1.27_14:** tệp `.docx` bị từ chối khi tải lên nhưng các thay đổi khác vẫn được lưu ("HĐ giữ tệp cũ" đúng, nhưng HĐ đã bị sửa).
- **TC_UC1.27_21:** trong lần chạy toàn bộ, yêu cầu tải tệp lên bị ngắt kết nối (`ECONNRESET`, lỗi môi trường – máy chủ không khởi động lại, không ghi lỗi); chạy lại riêng ca này thì đạt. Kết quả ghi trong bảng là lần chạy lại.
- Các ca thành công (TC_UC1.27_22 – 36), kể cả kiểm tra lại "chưa có hiệu lực" khi lưu (TC_15), "Ngày hiệu lực phải sau ngày hiện tại" (TC_16), RB5 với HĐ trước (TC_20, 30, 31), đều đạt.
- **Ca bổ sung (TC_UC1.27_38–42):** TC_38 mô phỏng "đổi ngày hệ thống" bằng cách lùi các mốc ngày của HĐ-2026-132 1 ngày rồi chạy job trạng thái HĐ của hệ thống: HĐ chuyển "Còn hiệu lực" (T4) đúng và bị chặn sửa với đúng thông báo, nhưng nút "Sửa hợp đồng" vẫn bấm được. TC_39: hệ thống báo lỗi Ngày ký trước lỗi Số HĐ (không theo thứ tự trường). TC_40 báo thông báo chung. Đạt: HĐ bị xóa trong lúc sửa báo "Không tìm thấy hợp đồng", Ngày hiệu lực ở quá khứ bị chặn.

### KIỂM THỬ TỰ ĐỘNG - USE CASE 1.28: CHẤM DỨT HỢP ĐỒNG LAO ĐỘNG TRƯỚC HẠN

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.28-cham-dut-hop-dong.spec.ts`. Trong 21 ca hộp đen đã thiết kế: **9 đạt / 12 không đạt / 0 chưa có kết quả** trong báo cáo chạy (tỷ lệ đạt 42,9%).

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.28_01 | Chấm dứt HĐ "Chưa có hiệu lực" | HĐ: `HĐ-2026-123` ("Chưa có hiệu lực") | Không mở biểu mẫu; báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"; trạng thái HĐ không đổi. | `tests/uc-1.28-cham-dut-hop-dong.spec.ts:113` |
| TC_UC1.28_02 | Chấm dứt HĐ "Chờ gia hạn" | HĐ: `HĐ-2024-030` ("Chờ gia hạn") | Như TC_UC1.28_01. | `tests/uc-1.28-cham-dut-hop-dong.spec.ts:113` |
| TC_UC1.28_03 | Chấm dứt HĐ "Hết hiệu lực" | HĐ: `HĐ-2022-011` ("Hết hiệu lực") | Như TC_UC1.28_01. | `tests/uc-1.28-cham-dut-hop-dong.spec.ts:113` |
| TC_UC1.28_04 | Ngày chấm dứt để trống | Ngày chấm dứt: *(trống)* | Báo "Ngày chấm dứt trước hạn không được để trống"; không hiện hộp thoại; HĐ vẫn "Còn hiệu lực". | `tests/uc-1.28-cham-dut-hop-dong.spec.ts:146` |
| TC_UC1.28_05 | Ngày chấm dứt không có thật | Ngày chấm dứt: `31/09/2026` | Báo "Ngày chấm dứt trước hạn không hợp lệ"; không hiện hộp thoại; HĐ vẫn "Còn hiệu lực". | `tests/uc-1.28-cham-dut-hop-dong.spec.ts:146` |
| TC_UC1.28_06 | Lý do để trống | Lý do: *(trống)* | Báo "Lý do chấm dứt không được để trống"; không hiện hộp thoại; HĐ vẫn "Còn hiệu lực". | `tests/uc-1.28-cham-dut-hop-dong.spec.ts:146` |
| TC_UC1.28_07 | Lý do chỉ gồm khoảng trắng | Lý do: `"   "` (3 khoảng trắng) | Như TC_UC1.28_06. | `tests/uc-1.28-cham-dut-hop-dong.spec.ts:146` |
| TC_UC1.28_08 | Hủy ở hộp thoại xác nhận | Dữ liệu chuẩn | Hộp thoại đóng, không cập nhật; HĐ vẫn "Còn hiệu lực", không có ngày và lý do chấm dứt. | `tests/uc-1.28-cham-dut-hop-dong.spec.ts:165` |
| TC_UC1.28_09 | Ngày chấm dứt trước Ngày hiệu lực 1 ngày (min-) | Ngày chấm dứt: `30/09/2025` | Báo "Ngày chấm dứt phải nằm trong thời hạn hợp đồng và trước ngày hết hạn"; HĐ vẫn "Còn hiệu lực". | `tests/uc-1.28-cham-dut-hop-dong.spec.ts:146` |
| TC_UC1.28_10 | Ngày chấm dứt bằng Ngày hết hạn (max+) | Ngày chấm dứt: `30/09/2027` | Như TC_UC1.28_09. | `tests/uc-1.28-cham-dut-hop-dong.spec.ts:146` |
| TC_UC1.28_11 | Chấm dứt thành công – giá trị danh nghĩa | Dữ liệu chuẩn | Báo "Chấm dứt hợp đồng trước hạn thành công"; `HĐ-2025-120` chuyển "Hết hiệu lực", lưu Ngày chấm dứt `30/09/2026` và Lý do; trạng thái hợp đồng của CB2026120 cập nhật ("Chưa hợp đồng"); hiển thị thông báo xem xét UC 1.33 "Đánh dấu thôi việc nhân sự". | `tests/uc-1.28-cham-dut-hop-dong.spec.ts:179` |
| TC_UC1.28_12 | Chấm dứt đúng Ngày hiệu lực (min) | Ngày chấm dứt: `01/10/2025` | Như TC_UC1.28_11 (lưu Ngày chấm dứt `01/10/2025`). | `tests/uc-1.28-cham-dut-hop-dong.spec.ts:179` |
| TC_UC1.28_13 | Chấm dứt sau Ngày hiệu lực 1 ngày (min+) | Ngày chấm dứt: `02/10/2025` | Như TC_UC1.28_11 (lưu Ngày chấm dứt `02/10/2025`). | `tests/uc-1.28-cham-dut-hop-dong.spec.ts:179` |
| TC_UC1.28_14 | Chấm dứt trước Ngày hết hạn 2 ngày (max-) | Ngày chấm dứt: `28/09/2027` | Như TC_UC1.28_11 (lưu Ngày chấm dứt `28/09/2027`). | `tests/uc-1.28-cham-dut-hop-dong.spec.ts:179` |
| TC_UC1.28_15 | Chấm dứt trước Ngày hết hạn 1 ngày (max) | Ngày chấm dứt: `29/09/2027` | Như TC_UC1.28_11 (lưu Ngày chấm dứt `29/09/2027`). | `tests/uc-1.28-cham-dut-hop-dong.spec.ts:179` |
| TC_UC1.28_16 | Chấm dứt một trong hai HĐ đang áp dụng | HĐ: `HĐ-2025-121` (CB2026121 còn `HĐ-2026-122`); Ngày chấm dứt `30/09/2026`; Lý do `Nhân sự xin nghỉ việc theo nguyện vọng` | `HĐ-2025-121` chuyển "Hết hiệu lực", lưu ngày và lý do; `HĐ-2026-122` vẫn "Còn hiệu lực"; **không** hiển thị thông báo xem xét UC 1.33. | `tests/uc-1.28-cham-dut-hop-dong.spec.ts:200` |
| TC_UC1.28_17 | Ngày chấm dứt sai định dạng | Ngày chấm dứt: `2026-09-30` | Như TC_UC1.28_05. | `tests/uc-1.28-cham-dut-hop-dong.spec.ts:146` |
| TC_UC1.28_18 | HĐ bị xóa sau khi mở biểu mẫu | Dữ liệu chuẩn | Báo "Không tìm thấy hợp đồng"; không cập nhật, không hiển thị thông báo UC 1.33. | `tests/uc-1.28-cham-dut-hop-dong.spec.ts:217` |
| TC_UC1.28_19 | HĐ tự chuyển "Chờ gia hạn" giữa lúc mở biểu mẫu và lúc xác nhận | HĐ: `HĐ-2025-125`; Ngày chấm dứt `30/09/2026`; Lý do `Nhân sự xin nghỉ việc theo nguyện vọng` | Bước 3: `HĐ-2025-125` chuyển "Chờ gia hạn" (T5). Bước 4: báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"; HĐ vẫn "Chờ gia hạn", không lưu ngày và lý do chấm dứt. | `tests/uc-1.28-cham-dut-hop-dong.spec.ts:234` |
| TC_UC1.28_20 | Chấm dứt HĐ, nhân sự chỉ còn HĐ "Chưa có hiệu lực" | HĐ: `HĐ-2025-127` (CB2026126 còn `HĐ-2026-128` "Chưa có hiệu lực"); Ngày chấm dứt `30/09/2026`; Lý do `Nhân sự xin nghỉ việc theo nguyện vọng` | `HĐ-2025-127` chuyển "Hết hiệu lực", lưu ngày và lý do; `HĐ-2026-128` vẫn "Chưa có hiệu lực"; trạng thái hợp đồng của CB2026126 "Chưa hợp đồng"; **có** hiển thị thông báo xem xét UC 1.33. | `tests/uc-1.28-cham-dut-hop-dong.spec.ts:264` |
| TC_UC1.28_21 | Chấm dứt HĐ, nhân sự còn HĐ "Chờ gia hạn" | HĐ: `HĐ-2025-124` (CB2026124 còn `HĐ-2024-129` "Chờ gia hạn"); Ngày chấm dứt `30/09/2026`; Lý do `Nhân sự xin nghỉ việc theo nguyện vọng` | `HĐ-2025-124` chuyển "Hết hiệu lực", lưu ngày và lý do; `HĐ-2024-129` vẫn "Chờ gia hạn"; trạng thái hợp đồng của CB2026124 "Chờ gia hạn"; **không** hiển thị thông báo xem xét UC 1.33. | `tests/uc-1.28-cham-dut-hop-dong.spec.ts:293` |

**b) Mã kịch bản kiểm thử**

Tệp `tests/uc-1.28-cham-dut-hop-dong.spec.ts` (các hàm dùng chung – đăng nhập, khôi phục dữ liệu, so khớp thông báo, nhập ngày – nằm trong `tests/support/`, xem phần chung):

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.28: CHẤM DỨT HỢP ĐỒNG LAO ĐỘNG TRƯỚC HẠN (Ngô Đức Nam Khánh)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.28_01 … TC_UC1.28_21.
// Ngày trong bảng ca tính theo "hôm nay" 09/10/2026 – xem sd() trong support/contracts.ts.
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
import { sql } from "./support/db";
import { expect, expectMessage, expectMessageSoft, loginTccb, test, typeDate } from "./support/fixtures";

const API = process.env.API_URL ?? "http://localhost:3000";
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
  "HĐ-2025-125": "CB2026125",
  "HĐ-2025-127": "CB2026126",
  "HĐ-2025-124": "CB2026124",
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
    ["TC_UC1.28_17", "Ngày chấm dứt sai định dạng", { date: "2026-09-30" }, MSG.dateInvalid, true],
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

  test("TC_UC1.28_18 – HĐ bị xóa sau khi mở biểu mẫu", async ({ page }) => {
    await openTerminate(page, STD.contract);
    await fillAndSubmit(page, STD.date, STD.reason);
    await expect(confirm(page)).toBeVisible();
    await sql("delete from employment_contracts where contract_no = $1", [STD.contract]); // phiên khác xóa HĐ
    await confirm(page).getByRole("button", { name: "Xác nhận" }).click();
    await expectMessage(page, "Không tìm thấy hợp đồng");
    expect(await contractRow(STD.contract), "không tạo lại / cập nhật HĐ").toBeNull();
    await page.waitForTimeout(1500);
    await expect(page.getByRole("alertdialog").filter({ hasText: MSG.uc133 }), "không hiển thị thông báo UC 1.33").toHaveCount(0);
  });

  test("TC_UC1.28_19 – HĐ tự chuyển \"Chờ gia hạn\" giữa lúc mở biểu mẫu và lúc xác nhận", async ({ page }) => {
    // Bước 1: "hôm nay" 08/10/2026 – HĐ còn 31 ngày (hết hạn 08/11/2026), "Còn hiệu lực".
    // Kịch bản chạy với "hôm nay" 09/10/2026 (đã dời Δ) nên HĐ được đặt hết hạn 09/11/2026 (r = 31).
    await setupStaff("CB2026125", "Nhân sự kiểm thử 12819", "valid", [{ no: "HĐ-2025-125", from: "10/11/2025", to: "09/11/2026", status: "valid" }]);
    await openTerminate(page, "HĐ-2025-125");
    await fillAndSubmit(page, STD.date, STD.reason);
    await expect(confirm(page)).toBeVisible();
    // Bước 3: sang ngày hôm sau (r = 30). Không đổi được đồng hồ máy chủ khi đang chạy: lùi các mốc ngày của HĐ
    // 1 ngày (tương đương đồng hồ tiến 1 ngày) rồi chạy job cập nhật trạng thái HĐ của hệ thống (UC 1.34).
    test.info().annotations.push({ type: "Ghi chú", description: "Bước 3: lùi mốc ngày HĐ-2025-125 1 ngày + POST /api/jobs/contract-status/run" });
    await sql("update employment_contracts set effective_from = effective_from - 1, effective_to = effective_to - 1 where contract_no = 'HĐ-2025-125'");
    expect((await page.request.post(`${API}/api/jobs/contract-status/run`)).ok(), "chạy job trạng thái HĐ").toBeTruthy();
    expect((await contractRow("HĐ-2025-125")).status, 'Bước 3: HĐ-2025-125 chuyển "Chờ gia hạn" (T5)').toBe("renewal_wait");
    await confirm(page).getByRole("button", { name: "Xác nhận" }).click();
    await expectMessage(page, MSG.onlyValid);
    const r = await contractRow("HĐ-2025-125");
    expect([r.status, r.terminated_on, r.termination_reason], 'HĐ vẫn "Chờ gia hạn", không lưu ngày và lý do').toEqual(["renewal_wait", null, null]);
  });

  test("TC_UC1.28_20 – Chấm dứt HĐ, nhân sự chỉ còn HĐ \"Chưa có hiệu lực\"", async ({ page }) => {
    await setupStaff("CB2026126", "Nhân sự kiểm thử 12820", "valid", [
      { no: "HĐ-2025-127", from: "01/10/2025", to: "30/09/2027", status: "valid" },
      { no: "HĐ-2026-128", signed: "01/10/2026", from: "01/10/2027", to: "30/09/2029", status: "not_effective" },
    ]);
    await openTerminate(page, "HĐ-2025-127");
    await fillAndSubmit(page, STD.date, STD.reason);
    await confirm(page).getByRole("button", { name: "Xác nhận" }).click();
    await expectMessageSoft(page, MSG.success);
    const r = await contractRow("HĐ-2025-127");
    expect([r.status, r.terminated_on, r.termination_reason]).toEqual(["expired", sdIso(STD.date), STD.reason]);
    expect((await contractRow("HĐ-2026-128")).status, 'HĐ-2026-128 vẫn "Chưa có hiệu lực"').toBe("not_effective");
    expect((await staffContractStatus("CB2026126")).contract_status, 'CB2026126 "Chưa hợp đồng"').toBe("none");
    await expect(page.getByRole("alertdialog").filter({ hasText: MSG.uc133 }), "có thông báo xem xét UC 1.33").toBeVisible();
  });

  test("TC_UC1.28_21 – Chấm dứt HĐ, nhân sự còn HĐ \"Chờ gia hạn\"", async ({ page }) => {
    await setupStaff("CB2026124", "Nhân sự kiểm thử 12821", "valid", [
      { no: "HĐ-2025-124", from: "01/10/2025", to: "30/09/2027", status: "valid" },
      { no: "HĐ-2024-129", from: "01/11/2024", to: "31/10/2026", status: "renewal_wait" },
    ]);
    await openTerminate(page, "HĐ-2025-124");
    await fillAndSubmit(page, STD.date, STD.reason);
    await confirm(page).getByRole("button", { name: "Xác nhận" }).click();
    await expectMessageSoft(page, MSG.success);
    const r = await contractRow("HĐ-2025-124");
    expect([r.status, r.terminated_on, r.termination_reason]).toEqual(["expired", sdIso(STD.date), STD.reason]);
    expect((await contractRow("HĐ-2024-129")).status, 'HĐ-2024-129 vẫn "Chờ gia hạn"').toBe("renewal_wait");
    expect((await staffContractStatus("CB2026124")).contract_status, 'CB2026124 "Chờ gia hạn"').toBe("renewal_wait");
    await page.waitForTimeout(1500);
    await expect(page.getByRole("alertdialog").filter({ hasText: MSG.uc133 }), "không hiển thị thông báo UC 1.33").toHaveCount(0);
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.28_01 | Không đạt | 9.9 | Không thấy thông báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực". Hệ thống hiển thị: (không có thông báo nào) *Ghi chú:* Dòng HĐ không có nút "Chấm dứt trước hạn" |
| TC_UC1.28_02 | Không đạt | 10.7 | Không thấy thông báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực". Hệ thống hiển thị: (không có thông báo nào) *Ghi chú:* Dòng HĐ không có nút "Chấm dứt trước hạn" |
| TC_UC1.28_03 | Không đạt | 9.9 | Không thấy thông báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực". Hệ thống hiển thị: (không có thông báo nào) *Ghi chú:* Dòng HĐ không có nút "Chấm dứt trước hạn" |
| TC_UC1.28_04 | Đạt | 3.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.28_05 | Không đạt | 10.9 | Không thấy thông báo "Ngày chấm dứt trước hạn không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.28_06 | Đạt | 3.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.28_07 | Đạt | 3.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.28_08 | Đạt | 3.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.28_09 | Đạt | 3.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.28_10 | Đạt | 3.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.28_11 | Không đạt | 10.8 | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") |
| TC_UC1.28_12 | Không đạt | 10.9 | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") |
| TC_UC1.28_13 | Không đạt | 11.2 | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") |
| TC_UC1.28_14 | Không đạt | 11.4 | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") |
| TC_UC1.28_15 | Không đạt | 10.9 | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") |
| TC_UC1.28_16 | Đạt | 5.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.28_17 | Không đạt | 10.3 | Không thấy thông báo "Ngày chấm dứt trước hạn không hợp lệ". Hệ thống hiển thị: "Ngày không hợp lệ" |
| TC_UC1.28_18 | Đạt | 5.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.28_19 | Đạt | 3.8 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Bước 3: lùi mốc ngày HĐ-2025-125 1 ngày + POST /api/jobs/contract-status/run |
| TC_UC1.28_20 | Không đạt | 10.5 | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • CB2026126 "Chưa hợp đồng" (Expected: "none"; Received: "not_effective") |
| TC_UC1.28_21 | Không đạt | 12.2 | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) |

**d) Các ca không đạt – đối chiếu mong đợi và thực tế** (12 ca)

| Mã ca | Kết quả mong đợi (bảng hộp đen) | Kết quả thực tế (hệ thống) |
| :--- | :--- | :--- |
| TC_UC1.28_01 | Không mở biểu mẫu; báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực"; trạng thái HĐ không đổi. | Không thấy thông báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.28_02 | Như TC_UC1.28_01. | Không thấy thông báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.28_03 | Như TC_UC1.28_01. | Không thấy thông báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.28_05 | Báo "Ngày chấm dứt trước hạn không hợp lệ"; không hiện hộp thoại; HĐ vẫn "Còn hiệu lực". | Không thấy thông báo "Ngày chấm dứt trước hạn không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.28_11 | Báo "Chấm dứt hợp đồng trước hạn thành công"; `HĐ-2025-120` chuyển "Hết hiệu lực", lưu Ngày chấm dứt `30/09/2026` và Lý do; trạng thái hợp đồng của CB2026120 cập nhật ("Chưa hợp đồng"); hiển thị thông báo xem xét UC 1.33 "Đánh dấu thôi việc nhân sự". | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") |
| TC_UC1.28_12 | Như TC_UC1.28_11 (lưu Ngày chấm dứt `01/10/2025`). | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") |
| TC_UC1.28_13 | Như TC_UC1.28_11 (lưu Ngày chấm dứt `02/10/2025`). | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") |
| TC_UC1.28_14 | Như TC_UC1.28_11 (lưu Ngày chấm dứt `28/09/2027`). | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") |
| TC_UC1.28_15 | Như TC_UC1.28_11 (lưu Ngày chấm dứt `29/09/2027`). | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • nhân sự "Chưa hợp đồng" (Expected: "none"; Received: "expired") |
| TC_UC1.28_17 | Như TC_UC1.28_05. | Không thấy thông báo "Ngày chấm dứt trước hạn không hợp lệ". Hệ thống hiển thị: "Ngày không hợp lệ" |
| TC_UC1.28_20 | `HĐ-2025-127` chuyển "Hết hiệu lực", lưu ngày và lý do; `HĐ-2026-128` vẫn "Chưa có hiệu lực"; trạng thái hợp đồng của CB2026126 "Chưa hợp đồng"; **có** hiển thị thông báo xem xét UC 1.33. | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) • CB2026126 "Chưa hợp đồng" (Expected: "none"; Received: "not_effective") |
| TC_UC1.28_21 | `HĐ-2025-124` chuyển "Hết hiệu lực", lưu ngày và lý do; `HĐ-2024-129` vẫn "Chờ gia hạn"; trạng thái hợp đồng của CB2026124 "Chờ gia hạn"; **không** hiển thị thông báo xem xét UC 1.33. | Không thấy thông báo "Chấm dứt hợp đồng trước hạn thành công"; hệ thống hiển thị (Expected value: "Chấm dứt hợp đồng trước hạn thành công"; Received array: ["Đã chấm dứt hợp đồng trước hạn"]) |

*Trích đầu ra của reporter `list` trong lần chạy toàn bộ `npx playwright test` (các dòng của `tests/uc-1.28-cham-dut-hop-dong.spec.ts`; ✓ = đạt, ✘ = không đạt):*

```text
  ✘  181 tests/uc-1.28-cham-dut-hop-dong.spec.ts:113:5 › UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_01 – Chấm dứt HĐ "Chưa có hiệu lực" (9.9s)
  ✘  182 tests/uc-1.28-cham-dut-hop-dong.spec.ts:113:5 › UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_02 – Chấm dứt HĐ "Chờ gia hạn" (10.7s)
  ✘  183 tests/uc-1.28-cham-dut-hop-dong.spec.ts:113:5 › UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_03 – Chấm dứt HĐ "Hết hiệu lực" (9.9s)
  ✓  184 tests/uc-1.28-cham-dut-hop-dong.spec.ts:146:5 › UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_04 – Ngày chấm dứt để trống (3.3s)
  ✘  185 tests/uc-1.28-cham-dut-hop-dong.spec.ts:146:5 › UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_05 – Ngày chấm dứt không có thật (10.9s)
  ✓  186 tests/uc-1.28-cham-dut-hop-dong.spec.ts:146:5 › UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_06 – Lý do để trống (3.6s)
  ✓  187 tests/uc-1.28-cham-dut-hop-dong.spec.ts:146:5 › UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_07 – Lý do chỉ gồm khoảng trắng (3.6s)
  ✓  188 tests/uc-1.28-cham-dut-hop-dong.spec.ts:146:5 › UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_09 – Ngày chấm dứt trước Ngày hiệu lực 1 ngày (min-) (3.9s)
  ✓  189 tests/uc-1.28-cham-dut-hop-dong.spec.ts:146:5 › UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_10 – Ngày chấm dứt bằng Ngày hết hạn (max+) (3.8s)
  ✘  190 tests/uc-1.28-cham-dut-hop-dong.spec.ts:146:5 › UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_17 – Ngày chấm dứt sai định dạng (10.3s)
  ✓  191 tests/uc-1.28-cham-dut-hop-dong.spec.ts:165:3 › UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_08 – Hủy ở hộp thoại xác nhận (3.9s)
  ✘  192 tests/uc-1.28-cham-dut-hop-dong.spec.ts:179:5 › UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_11 – Chấm dứt thành công – giá trị danh nghĩa (10.8s)
  ✘  193 tests/uc-1.28-cham-dut-hop-dong.spec.ts:179:5 › UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_12 – Chấm dứt đúng Ngày hiệu lực (min) (10.9s)
  ✘  194 tests/uc-1.28-cham-dut-hop-dong.spec.ts:179:5 › UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_13 – Chấm dứt sau Ngày hiệu lực 1 ngày (min+) (11.2s)
  ✘  195 tests/uc-1.28-cham-dut-hop-dong.spec.ts:179:5 › UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_14 – Chấm dứt trước Ngày hết hạn 2 ngày (max-) (11.4s)
  ✘  196 tests/uc-1.28-cham-dut-hop-dong.spec.ts:179:5 › UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_15 – Chấm dứt trước Ngày hết hạn 1 ngày (max) (10.9s)
  ✓  197 tests/uc-1.28-cham-dut-hop-dong.spec.ts:200:3 › UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_16 – Chấm dứt một trong hai HĐ đang áp dụng (5.4s)
  ✓  198 tests/uc-1.28-cham-dut-hop-dong.spec.ts:217:3 › UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_18 – HĐ bị xóa sau khi mở biểu mẫu (5.0s)
  ✓  199 tests/uc-1.28-cham-dut-hop-dong.spec.ts:234:3 › UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_19 – HĐ tự chuyển "Chờ gia hạn" giữa lúc mở biểu mẫu và lúc xác nhận (3.8s)
  ✘  200 tests/uc-1.28-cham-dut-hop-dong.spec.ts:264:3 › UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_20 – Chấm dứt HĐ, nhân sự chỉ còn HĐ "Chưa có hiệu lực" (10.5s)
  ✘  201 tests/uc-1.28-cham-dut-hop-dong.spec.ts:293:3 › UC 1.28 – Chấm dứt hợp đồng lao động trước hạn › TC_UC1.28_21 – Chấm dứt HĐ, nhân sự còn HĐ "Chờ gia hạn" (12.2s)
```

**Nhận xét – lỗi phát hiện**

- **TC_UC1.28_01 – 03:** dòng HĐ không "Còn hiệu lực" không có nút "Chấm dứt trước hạn" nên không có thông báo "Chỉ được chấm dứt trước hạn hợp đồng đang còn hiệu lực" (hệ thống ẩn chức năng thay vì báo).
- **TC_UC1.28_05:** ngày không có thật bị trình duyệt chặn (thông báo tiếng Anh).
- **TC_UC1.28_11 – 15:** HĐ chuyển "Hết hiệu lực", lưu đúng ngày và lý do, có thông báo xem xét UC 1.33; nhưng thông báo là "Đã chấm dứt hợp đồng trước hạn" (đặc tả: "Chấm dứt hợp đồng trước hạn thành công") và trạng thái hợp đồng của nhân sự là "Hết hiệu lực" thay cho "Chưa hợp đồng".
- **Ca bổ sung (TC_UC1.28_17–21):** ngày sai định dạng báo "Ngày không hợp lệ" chung (TC_17). Đạt: HĐ bị xóa sau khi mở biểu mẫu (TC_18); TC_19 mô phỏng sang ngày hôm sau bằng job trạng thái HĐ – HĐ chuyển "Chờ gia hạn" và việc chấm dứt bị chặn đúng. TC_20: nhân sự chỉ còn HĐ "Chưa có hiệu lực" thì trạng thái HĐ của nhân sự là "Chưa có hiệu lực" thay vì "Chưa hợp đồng"; TC_21 lưu đúng, chỉ sai câu thông báo ("Đã chấm dứt hợp đồng trước hạn").
