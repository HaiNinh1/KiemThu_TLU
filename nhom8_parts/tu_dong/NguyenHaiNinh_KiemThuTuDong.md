**Nguyễn Hải Ninh – 2351170609**

**Phân hệ: Cơ cấu Tổ chức, Bổ nhiệm & Bãi nhiệm**

**Kiểm thử tự động (Automation testing – Playwright)**

### KIỂM THỬ TỰ ĐỘNG - USE CASE 1.8: TẠO MỚI ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.8-tao-don-vi.spec.ts`. Trong 37 ca hộp đen đã thiết kế: **13 đạt / 24 không đạt / 0 chưa có kết quả** trong báo cáo chạy (tỷ lệ đạt 35,1%).

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.8_01 | Đơn vị cha đã giải thể | Đơn vị cha: `Trung tâm Tin học` (Giải thể) | Báo "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập."; không mở biểu mẫu. | `tests/uc-1.8-tao-don-vi.spec.ts:109` |
| TC_UC1.8_02 | Đơn vị cha đã sáp nhập | Đơn vị cha: `Phòng Quản trị` (Sáp nhập) | Như TC_UC1.8_01. | `tests/uc-1.8-tao-don-vi.spec.ts:109` |
| TC_UC1.8_03 | Đơn vị cha là đơn vị nút | Đơn vị cha: `Phòng thí nghiệm Phần mềm` (đơn vị nút) | Nút "Thêm mới đơn vị" bị vô hiệu hóa; báo "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." | `tests/uc-1.8-tao-don-vi.spec.ts:117` |
| TC_UC1.8_04 | Tên để trống | Tên: *(trống)* | Báo "Tên đơn vị không được để trống"; đánh dấu trường Tên; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:163` |
| TC_UC1.8_05 | Tên có ký tự đặc biệt | Tên: `Khoa Kinh tế @HN` | Báo "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng"; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:163` |
| TC_UC1.8_06 | Tên dài 256 ký tự (max+) | Tên: `B×256` | Báo "Tên đơn vị không được vượt quá 255 ký tự"; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:163` |
| TC_UC1.8_07 | Mã để trống | Mã: *(trống)* | Báo "Mã đơn vị không được để trống"; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:163` |
| TC_UC1.8_08 | Mã có chữ thường, khoảng trắng | Mã: `kt 01` | Báo "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -"; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:163` |
| TC_UC1.8_09 | Mã dài 51 ký tự (max+) | Mã: `M×51` | Báo "Mã đơn vị không được vượt quá 50 ký tự"; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:163` |
| TC_UC1.8_10 | Chưa chọn loại đơn vị | Loại: *(chưa chọn)* | Báo "Vui lòng chọn loại đơn vị"; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:163` |
| TC_UC1.8_11 | Ngày thành lập không có thật | Ngày thành lập: `31/02/2020` | Báo "Ngày thành lập không hợp lệ"; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:163` |
| TC_UC1.8_12 | Ngày thành lập sau hôm nay (max+) | Ngày thành lập: `26/10/2026` (hôm nay `25/10/2026`) | Báo "Ngày thành lập không được sau ngày hiện tại"; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:163` |
| TC_UC1.8_13 | Email sai định dạng | Email: `luat.tlu.edu.vn` | Báo "Email không hợp lệ"; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:163` |
| TC_UC1.8_14 | Số điện thoại có ký tự không phải số | SĐT: `0243-852202` | Báo "Số điện thoại chỉ được nhập số"; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:163` |
| TC_UC1.8_15 | Mã đã tồn tại | Mã: `CNTT` (Tên giữ `Khoa Kinh tế` của dữ liệu chuẩn) | Báo "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; quay lại biểu mẫu, không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:188` |
| TC_UC1.8_16 | Hủy ở hộp xác nhận | Dữ liệu chuẩn | Quay lại cây tổ chức; không có đơn vị `KT`. | `tests/uc-1.8-tao-don-vi.spec.ts:213` |
| TC_UC1.8_17 | Tạo thành công – giá trị danh nghĩa | Tên: `B×128`, Mã: `TT-DAO-TAO-QUOC-TE-HN-001` (25 ký tự), các trường khác như dữ liệu chuẩn | Báo "Thêm mới đơn vị thành công"; đơn vị "Đang hoạt động" hiện dưới `Trường Đại học Thủy Lợi`; Tên, Mã lưu đủ độ dài; ghi lịch sử thay đổi. | `tests/uc-1.8-tao-don-vi.spec.ts:282` |
| TC_UC1.8_18 | Tên 1 ký tự (min) | Tên: `Q`, Mã: `TT-DAO-TAO-QUOC-TE-HN-002` | Như TC_UC1.8_17. | `tests/uc-1.8-tao-don-vi.spec.ts:282` |
| TC_UC1.8_19 | Tên 2 ký tự (min+) | Tên: `QT`, Mã: `TT-DAO-TAO-QUOC-TE-HN-003` | Như TC_UC1.8_17. | `tests/uc-1.8-tao-don-vi.spec.ts:282` |
| TC_UC1.8_20 | Tên 254 ký tự (max-) | Tên: `B×254`, Mã: `TT-DAO-TAO-QUOC-TE-HN-004` | Như TC_UC1.8_17. | `tests/uc-1.8-tao-don-vi.spec.ts:282` |
| TC_UC1.8_21 | Tên 255 ký tự (max) | Tên: `B×255`, Mã: `TT-DAO-TAO-QUOC-TE-HN-005` | Như TC_UC1.8_17. | `tests/uc-1.8-tao-don-vi.spec.ts:282` |
| TC_UC1.8_22 | Mã 1 ký tự (min) | Tên: `B×128`, Mã: `Q` | Như TC_UC1.8_17. | `tests/uc-1.8-tao-don-vi.spec.ts:282` |
| TC_UC1.8_23 | Mã 2 ký tự (min+) | Tên: `B×128`, Mã: `QT` | Như TC_UC1.8_17. | `tests/uc-1.8-tao-don-vi.spec.ts:282` |
| TC_UC1.8_24 | Mã 49 ký tự (max-) | Tên: `B×128`, Mã: `M×49` | Như TC_UC1.8_17. | `tests/uc-1.8-tao-don-vi.spec.ts:282` |
| TC_UC1.8_25 | Mã 50 ký tự (max) | Tên: `B×128`, Mã: `M×50` | Như TC_UC1.8_17. | `tests/uc-1.8-tao-don-vi.spec.ts:282` |
| TC_UC1.8_26 | Ngày thành lập hôm qua (max-) | Tên: `B×128`, Mã: `TT-DAO-TAO-QUOC-TE-HN-006`, Ngày thành lập: `24/10/2026` (Loại `Khoa` và các trường khác như dữ liệu chuẩn) | Như TC_UC1.8_17. | `tests/uc-1.8-tao-don-vi.spec.ts:282` |
| TC_UC1.8_27 | Ngày thành lập hôm nay (max) | Tên: `B×128`, Mã: `TT-DAO-TAO-QUOC-TE-HN-007`, Ngày thành lập: `25/10/2026` (Loại `Khoa` và các trường khác như dữ liệu chuẩn) | Như TC_UC1.8_17. | `tests/uc-1.8-tao-don-vi.spec.ts:282` |
| TC_UC1.8_28 | Chỉ nhập trường bắt buộc, đánh dấu đơn vị nút | Tên: `Phòng thí nghiệm Mạng`, Mã: `PTN-MANG`, Loại: `Phòng thí nghiệm`, Đơn vị nút: Có | Lưu thành công; đơn vị hiện dưới `Khoa CNTT`, được đánh dấu đơn vị nút (về sau nút "Thêm mới đơn vị" của đơn vị này bị vô hiệu hóa). | `tests/uc-1.8-tao-don-vi.spec.ts:282` |
| TC_UC1.8_29 | Tên chỉ gồm khoảng trắng | Tên: `   ` (3 khoảng trắng) | Báo "Tên đơn vị không được để trống"; đánh dấu trường Tên; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:163` |
| TC_UC1.8_30 | Tên có khoảng trắng đầu/cuối được bỏ | Tên: `"  Q  "` (2 khoảng trắng + `Q` + 2 khoảng trắng), Mã: `TT-DAO-TAO-QUOC-TE-HN-008` | Như TC_UC1.8_17; Tên được lưu là `Q` (không còn khoảng trắng đầu/cuối). | `tests/uc-1.8-tao-don-vi.spec.ts:282` |
| TC_UC1.8_31 | Mã trùng với đơn vị đã giải thể | Mã: `TTTH` (mã của `Trung tâm Tin học`, đã giải thể) | Báo "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; quay lại biểu mẫu, không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:318` |
| TC_UC1.8_32 | Ngày thành lập sai định dạng | Ngày thành lập: `2020-02-01` | Báo "Ngày thành lập không hợp lệ"; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:163` |
| TC_UC1.8_33 | Ngày thành lập 29/02 năm không nhuận | Ngày thành lập: `29/02/2023` | Báo "Ngày thành lập không hợp lệ"; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:163` |
| TC_UC1.8_34 | Ngày thành lập 29/02 năm nhuận | Tên: `B×128`, Mã: `TT-DAO-TAO-QUOC-TE-HN-009`, Ngày thành lập: `29/02/2024` | Như TC_UC1.8_17; Ngày thành lập lưu `29/02/2024`. | `tests/uc-1.8-tao-don-vi.spec.ts:282` |
| TC_UC1.8_35 | Email có hai dấu `@` | Email: `kt@@tlu.edu.vn` | Báo "Email không hợp lệ"; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:163` |
| TC_UC1.8_36 | Email không có dấu `.` sau `@` | Email: `kt@tlu` | Báo "Email không hợp lệ"; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:163` |
| TC_UC1.8_37 | Hai trường sai cùng lúc – chỉ báo trường đầu tiên | Tên: *(trống)*, Mã: `kt 01` (các trường khác như dữ liệu chuẩn) | Chỉ báo "Tên đơn vị không được để trống" (trường sai đầu tiên theo RB2); **không** báo lỗi Mã; các giá trị đã nhập (Mã `kt 01`, Loại, Ngày thành lập, Email, SĐT) vẫn được giữ trên biểu mẫu; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:343` |

**b) Mã kịch bản kiểm thử**

Tệp `tests/uc-1.8-tao-don-vi.spec.ts` (các hàm dùng chung – đăng nhập, khôi phục dữ liệu, so khớp thông báo, nhập ngày – nằm trong `tests/support/`, xem phần chung):

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.8: TẠO MỚI ĐƠN VỊ TỔ CHỨC NHÂN SỰ (Nguyễn Hải Ninh)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.8_01 … TC_UC1.8_37.
import type { Page } from "@playwright/test";
import { sql } from "./support/db";
import { invalidField, expect, expectMessage, expectMessageSoft, isoDate, loginOk, pressButton, test, typeDate } from "./support/fixtures";
import { deleteOrgUnits, orgUnitRow } from "./support/test-data";

const B = (n: number) => "B".repeat(n);
const M = (n: number) => "M".repeat(n);

/** Ngày dạng dd/mm/yyyy, lệch `offset` ngày so với hôm nay (ngày chạy kiểm thử). */
function day(offset: number) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
}

type Data = {
  parent: string;
  name: string;
  code: string;
  type: string | null;
  founded: string;
  email: string;
  phone: string;
  leaf: boolean;
};
/** Dữ liệu chuẩn của bảng ca kiểm thử. */
const STD: Data = {
  parent: "Trường Đại học Thủy Lợi",
  name: "Khoa Kinh tế",
  code: "KT",
  type: "Khoa",
  founded: "01/09/2000",
  email: "kt@tlu.edu.vn",
  phone: "0243852201",
  leaf: false,
};

const MSG = {
  inactiveParent: "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập.",
  leafParent: "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con.",
  nameEmpty: "Tên đơn vị không được để trống",
  nameChars: "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng",
  nameLong: "Tên đơn vị không được vượt quá 255 ký tự",
  codeEmpty: "Mã đơn vị không được để trống",
  codeChars: "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -",
  codeLong: "Mã đơn vị không được vượt quá 50 ký tự",
  typeEmpty: "Vui lòng chọn loại đơn vị",
  dateInvalid: "Ngày thành lập không hợp lệ",
  dateFuture: "Ngày thành lập không được sau ngày hiện tại",
  email: "Email không hợp lệ",
  phone: "Số điện thoại chỉ được nhập số",
  codeExists: "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.",
  success: "Thêm mới đơn vị thành công",
};

/** Mọi mã đơn vị mà các ca có thể tạo ra – xóa trước mỗi ca để CSDL trở về trạng thái có sẵn. */
const CREATED = [
  "KT", "kt 01", M(51), "TT-DAO-TAO-QUOC-TE-HN-001", "TT-DAO-TAO-QUOC-TE-HN-002", "TT-DAO-TAO-QUOC-TE-HN-003",
  "TT-DAO-TAO-QUOC-TE-HN-004", "TT-DAO-TAO-QUOC-TE-HN-005", "TT-DAO-TAO-QUOC-TE-HN-006", "TT-DAO-TAO-QUOC-TE-HN-007",
  "Q", "QT", M(49), M(50), "PTN-MANG", "TT-DAO-TAO-QUOC-TE-HN-008", "TT-DAO-TAO-QUOC-TE-HN-009",
];

const nodeRow = (page: Page, name: string) =>
  page.locator("div.group.rounded-md", { has: page.getByText(name, { exact: true }) });
const addChildBtn = (page: Page, name: string) =>
  nodeRow(page, name).getByRole("button", { name: "Thêm đơn vị con" });
const form = (page: Page) => page.getByRole("dialog", { name: "Thêm đơn vị" });
const confirmDialog = (page: Page) => page.getByRole("alertdialog", { name: "Xác nhận thêm đơn vị" });

/** Bước 1: chọn đơn vị cha trên cây, nhấn "Thêm mới đơn vị" (nút "+" – "Thêm đơn vị con"). */
async function openForm(page: Page, parent: string) {
  await nodeRow(page, parent).hover();
  await addChildBtn(page, parent).click();
}

/** Bước 2: nhập biểu mẫu theo dữ liệu kiểm thử. */
async function fill(page: Page, d: Data) {
  const f = form(page);
  await expect(f).toBeVisible();
  await f.locator('input[name="unitCode"]').fill(d.code);
  await f.locator('input[name="unitName"]').fill(d.name);
  if (d.type) {
    await f.locator('button[role="combobox"]').first().click();
    await page.getByRole("option", { name: d.type, exact: true }).click();
  }
  if (d.founded) await typeDate(f.locator('input[name="foundedOn"]'), d.founded);
  await f.locator('input[name="email"]').fill(d.email);
  await f.locator('input[name="phone"]').fill(d.phone);
  if (d.leaf) await f.getByRole("checkbox").check();
}

/** Bước 4: "Xác nhận" trên hộp xác nhận (tên dài liền có thể đẩy nút ra ngoài màn hình – xem pressButton). */
const confirmSave = (page: Page) => pressButton(confirmDialog(page).getByRole("button", { name: "Xác nhận" }));

/** Bước 3: nhấn "Lưu" (nút "Lưu đơn vị"). */
const save = (page: Page) => form(page).getByRole("button", { name: "Lưu đơn vị" }).click();

test.describe("UC 1.8 – Tạo mới đơn vị tổ chức nhân sự", () => {
  test.beforeEach(async ({ page }) => {
    await deleteOrgUnits(CREATED);
    await sql("update org_units set unit_name = 'Khoa CNTT' where unit_code = 'CNTT'");
    await loginOk(page, "CB001");
    await page.goto("/org-units"); // "Cơ cấu tổ chức"
    await expect(nodeRow(page, STD.parent)).toBeVisible();
  });

  // ---------------------------------------------------------------- R1, R2: đơn vị cha không hợp lệ
  for (const [id, title, parent] of [
    ["TC_UC1.8_01", "Đơn vị cha đã giải thể", "Trung tâm Tin học"],
    ["TC_UC1.8_02", "Đơn vị cha đã sáp nhập", "Phòng Quản trị"],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openForm(page, parent);
      await expectMessage(page, MSG.inactiveParent);
      await expect(form(page), "không mở biểu mẫu").toBeHidden();
    });
  }

  test("TC_UC1.8_03 – Đơn vị cha là đơn vị nút", async ({ page }) => {
    const parent = "Phòng thí nghiệm Phần mềm";
    await nodeRow(page, parent).hover();
    await expect(addChildBtn(page, parent), 'nút "Thêm mới đơn vị" bị vô hiệu hóa').toBeDisabled();
    await addChildBtn(page, parent).locator("..").hover(); // rê chuột vào nút để xem thông báo
    await expectMessage(page, MSG.leafParent);
    await expect(form(page)).toBeHidden();
  });

  // ---------------------------------------------------------------- R3–R8: một trường sai
  const invalid: Array<[string, string, Partial<Data>, string]> = [
    ["TC_UC1.8_04", "Tên để trống", { name: "" }, MSG.nameEmpty],
    ["TC_UC1.8_05", "Tên có ký tự đặc biệt", { name: "Khoa Kinh tế @HN" }, MSG.nameChars],
    ["TC_UC1.8_06", "Tên dài 256 ký tự (max+)", { name: B(256) }, MSG.nameLong],
    ["TC_UC1.8_07", "Mã để trống", { code: "" }, MSG.codeEmpty],
    ["TC_UC1.8_08", "Mã có chữ thường, khoảng trắng", { code: "kt 01" }, MSG.codeChars],
    ["TC_UC1.8_09", "Mã dài 51 ký tự (max+)", { code: M(51) }, MSG.codeLong],
    ["TC_UC1.8_10", "Chưa chọn loại đơn vị", { type: null }, MSG.typeEmpty],
    ["TC_UC1.8_11", "Ngày thành lập không có thật", { founded: "31/02/2020" }, MSG.dateInvalid],
    ["TC_UC1.8_12", "Ngày thành lập sau hôm nay (max+)", { founded: day(+1) }, MSG.dateFuture],
    ["TC_UC1.8_13", "Email sai định dạng", { email: "luat.tlu.edu.vn" }, MSG.email],
    ["TC_UC1.8_14", "Số điện thoại có ký tự không phải số", { phone: "0243-852202" }, MSG.phone],
    ["TC_UC1.8_29", "Tên chỉ gồm khoảng trắng", { name: "   " }, MSG.nameEmpty],
    ["TC_UC1.8_32", "Ngày thành lập sai định dạng", { founded: "2020-02-01" }, MSG.dateInvalid],
    ["TC_UC1.8_33", "Ngày thành lập 29/02 năm không nhuận", { founded: "29/02/2023" }, MSG.dateInvalid],
    ["TC_UC1.8_35", "Email có hai dấu @", { email: "kt@@tlu.edu.vn" }, MSG.email],
    ["TC_UC1.8_36", "Email không có dấu . sau @", { email: "kt@tlu" }, MSG.email],
  ];
  for (const [id, title, change, message] of invalid) {
    test(`${id} – ${title}`, async ({ page }) => {
      const data = { ...STD, ...change };
      await openForm(page, data.parent);
      if (id === "TC_UC1.8_10") {
        // Đặc tả: Loại đơn vị bắt buộc người dùng chọn – ban đầu phải chưa có giá trị
        await expect
          .soft(form(page).locator('button[role="combobox"]').first(), "Loại đơn vị ban đầu chưa được chọn")
          .toHaveText(/Chọn loại đơn vị/);
      }
      await fill(page, data);
      await save(page);
      await expectMessage(page, message);
      if (id === "TC_UC1.8_04" || id === "TC_UC1.8_29") {
        await expect.soft(invalidField(page, 'input[name="unitName"]'), "đánh dấu trường Tên").toHaveCount(1);
      }
      await expect(confirmDialog(page)).toBeHidden();
      await expect(form(page), "giữ biểu mẫu với dữ liệu đã nhập").toBeVisible();
      expect(await orgUnitRow(data.code), "không tạo đơn vị").toBeNull();
    });
  }

  // ---------------------------------------------------------------- R9: mã đã tồn tại
  test("TC_UC1.8_15 – Mã đã tồn tại", async ({ page }) => {
    await openForm(page, STD.parent);
    await fill(page, { ...STD, code: "CNTT" }); // Tên giữ "Khoa Kinh tế" của dữ liệu chuẩn
    await save(page);
    // Theo RB3–RB4: mã trùng được kiểm tra trước khi hỏi xác nhận
    await expect.soft(confirmDialog(page), "báo mã trùng trước khi hỏi xác nhận").toBeHidden();
    if (await confirmDialog(page).isVisible()) {
      await confirmDialog(page).getByRole("button", { name: "Xác nhận" }).click();
    }
    await expectMessage(page, MSG.codeExists);
    await expect(form(page), "quay lại biểu mẫu").toBeVisible();
    const units = await sql("select unit_name from org_units where unit_code = 'CNTT'");
    expect(units, "không tạo đơn vị").toEqual([{ unit_name: "Khoa CNTT" }]);
  });

  // ---------------------------------------------------------------- R10: hủy ở hộp xác nhận
  test("TC_UC1.8_16 – Hủy ở hộp xác nhận", async ({ page }) => {
    await openForm(page, STD.parent);
    await fill(page, STD);
    await save(page);
    await expect(confirmDialog(page)).toBeVisible();
    await confirmDialog(page).getByRole("button", { name: "Hủy" }).click(); // bước 4
    await expect(confirmDialog(page)).toBeHidden();
    await expect(form(page), "quay lại cây tổ chức").toBeHidden();
    expect(await orgUnitRow("KT"), "không có đơn vị KT").toBeNull();
  });

  // ---------------------------------------------------------------- R11: tạo thành công
  const ok: Array<[string, string, Partial<Data>]> = [
    ["TC_UC1.8_17", "Tạo thành công – giá trị danh nghĩa", { name: B(128), code: "TT-DAO-TAO-QUOC-TE-HN-001" }],
    ["TC_UC1.8_18", "Tên 1 ký tự (min)", { name: "Q", code: "TT-DAO-TAO-QUOC-TE-HN-002" }],
    ["TC_UC1.8_19", "Tên 2 ký tự (min+)", { name: "QT", code: "TT-DAO-TAO-QUOC-TE-HN-003" }],
    ["TC_UC1.8_20", "Tên 254 ký tự (max-)", { name: B(254), code: "TT-DAO-TAO-QUOC-TE-HN-004" }],
    ["TC_UC1.8_21", "Tên 255 ký tự (max)", { name: B(255), code: "TT-DAO-TAO-QUOC-TE-HN-005" }],
    ["TC_UC1.8_22", "Mã 1 ký tự (min)", { name: B(128), code: "Q" }],
    ["TC_UC1.8_23", "Mã 2 ký tự (min+)", { name: B(128), code: "QT" }],
    ["TC_UC1.8_24", "Mã 49 ký tự (max-)", { name: B(128), code: M(49) }],
    ["TC_UC1.8_25", "Mã 50 ký tự (max)", { name: B(128), code: M(50) }],
    ["TC_UC1.8_26", "Ngày thành lập hôm qua (max-)", { name: B(128), code: "TT-DAO-TAO-QUOC-TE-HN-006", founded: day(-1) }],
    ["TC_UC1.8_27", "Ngày thành lập hôm nay (max)", { name: B(128), code: "TT-DAO-TAO-QUOC-TE-HN-007", founded: day(0) }],
    [
      "TC_UC1.8_28",
      "Chỉ nhập trường bắt buộc, đánh dấu đơn vị nút",
      { parent: "Khoa CNTT", name: "Phòng thí nghiệm Mạng", code: "PTN-MANG", type: "Phòng thí nghiệm", founded: "", email: "", phone: "", leaf: true },
    ],    ["TC_UC1.8_30", "Tên có khoảng trắng đầu/cuối được bỏ", { name: "  Q  ", code: "TT-DAO-TAO-QUOC-TE-HN-008" }],
    ["TC_UC1.8_34", "Ngày thành lập 29/02 năm nhuận", { name: B(128), code: "TT-DAO-TAO-QUOC-TE-HN-009", founded: "29/02/2024" }],
  ];
  for (const [id, title, change] of ok) {
    test(`${id} – ${title}`, async ({ page }) => {
      const data = { ...STD, ...change };
      expect(data.code.length).toBeGreaterThan(0);
      await openForm(page, data.parent);
      await fill(page, data);
      await save(page);
      await expect(confirmDialog(page)).toBeVisible();
      await confirmSave(page); // bước 4: xác nhận lưu
      // TC_UC1.8_28 chỉ ghi "Lưu thành công" (không trích nguyên văn) → kiểm tra có báo thành công
      await expectMessageSoft(page, id === "TC_UC1.8_28" ? "thành công" : MSG.success);
      await expect(form(page)).toBeHidden();

      // Đơn vị "Đang hoạt động" hiện dưới đơn vị cha; Tên, Mã lưu đủ độ dài; ghi lịch sử
      const row = await orgUnitRow(data.code);
      expect(row, "đã thêm bản ghi đơn vị").not.toBeNull();
      expect(row.parent_code).toBe(data.parent === STD.parent ? "TRUONG" : "CNTT");
      expect(row.status).toBe("active");
      expect(row.unit_name, "Tên lưu đủ, bỏ khoảng trắng đầu/cuối").toBe(data.name.trim());
      expect(row.unit_code).toBe(data.code);
      expect(row.founded_on).toBe(data.founded ? isoDate(data.founded) : null);
      expect(row.is_leaf_confirmed).toBe(data.leaf);
      expect(row.history, "ghi lịch sử thay đổi").toBeGreaterThanOrEqual(1);
      await expect(nodeRow(page, data.name.trim()).first()).toBeVisible();
      if (data.leaf) {
        // Về sau nút "Thêm mới đơn vị" của đơn vị này bị vô hiệu hóa
        await expect(addChildBtn(page, data.name)).toBeDisabled();
      }
    });
  }

  // ---------------------------------------------------------------- R9: mã trùng đơn vị đã giải thể
  test("TC_UC1.8_31 – Mã trùng với đơn vị đã giải thể", async ({ page }) => {
    await openForm(page, STD.parent);
    await fill(page, { ...STD, code: "TTTH" });
    await save(page);
    await expect.soft(confirmDialog(page), "báo mã trùng trước khi hỏi xác nhận").toBeHidden();
    if (await confirmDialog(page).isVisible()) {
      await confirmDialog(page).getByRole("button", { name: "Xác nhận" }).click();
    }
    await expectMessage(page, MSG.codeExists);
    await expect(form(page), "quay lại biểu mẫu").toBeVisible();
    const units = await sql("select unit_name, status from org_units where unit_code = 'TTTH'");
    expect(units, "không tạo đơn vị").toEqual([{ unit_name: "Trung tâm Tin học", status: "dissolved" }]);
  });

  // ---------------------------------------------------------------- RB2: nhiều trường sai – chỉ báo trường đầu tiên
  test("TC_UC1.8_37 – Hai trường sai cùng lúc – chỉ báo trường đầu tiên", async ({ page }) => {
    const data = { ...STD, name: "", code: "kt 01" };
    await openForm(page, data.parent);
    await fill(page, data);
    await save(page);
    await expectMessage(page, MSG.nameEmpty);
    await expect(page.getByText(MSG.codeChars), "không báo lỗi Mã").toHaveCount(0);
    const f = form(page);
    await expect(f, "giữ biểu mẫu").toBeVisible();
    await expect(f.locator('input[name="unitCode"]')).toHaveValue("kt 01");
    await expect(f.locator('button[role="combobox"]').first()).toHaveText(new RegExp(STD.type!));
    await expect(f.locator('input[name="foundedOn"]')).toHaveValue(isoDate(STD.founded));
    await expect(f.locator('input[name="email"]')).toHaveValue(STD.email);
    await expect(f.locator('input[name="phone"]')).toHaveValue(STD.phone);
    expect(await orgUnitRow("kt 01"), "không tạo đơn vị").toBeNull();
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.8_01 | Đạt | 3.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.8_02 | Đạt | 3.1 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.8_03 | Đạt | 3.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.8_04 | Đạt | 4.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.8_05 | Không đạt | 12.0 | Không thấy thông báo "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_06 | Đạt | 4.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.8_07 | Đạt | 5.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.8_08 | Không đạt | 12.4 | Không thấy thông báo "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_09 | Đạt | 5.1 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.8_10 | Không đạt | 19.1 | Loại đơn vị ban đầu chưa được chọn (Expected pattern: /Chọn loại đơn vị/; Received string:  "Khoa") • Không thấy thông báo "Vui lòng chọn loại đơn vị". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_11 | Không đạt | 12.3 | Không thấy thông báo "Ngày thành lập không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.8_12 | Không đạt | 12.0 | Không thấy thông báo "Ngày thành lập không được sau ngày hiện tại". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_13 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.8_14 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.8_15 | Không đạt | 12.4 | báo mã trùng trước khi hỏi xác nhận (Expected: hidden; Received: visible) |
| TC_UC1.8_16 | Không đạt | 12.2 | quay lại cây tổ chức (Expected: hidden; Received: visible) |
| TC_UC1.8_17 | Không đạt | 12.7 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_18 | Không đạt | 12.4 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_19 | Không đạt | 12.2 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_20 | Không đạt | 12.5 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_21 | Không đạt | 12.5 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_22 | Không đạt | 12.4 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_23 | Không đạt | 12.3 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_24 | Không đạt | 12.3 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_25 | Không đạt | 12.4 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_26 | Không đạt | 12.5 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_27 | Không đạt | 12.5 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_28 | Đạt | 4.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.8_29 | Không đạt | 11.9 | Không thấy thông báo "Tên đơn vị không được để trống". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_30 | Không đạt | 12.2 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) • Tên lưu đủ, bỏ khoảng trắng đầu/cuối (Expected: "Q"; Received: "  Q  ") |
| TC_UC1.8_31 | Không đạt | 12.6 | báo mã trùng trước khi hỏi xác nhận (Expected: hidden; Received: visible) |
| TC_UC1.8_32 | Không đạt | 11.8 | Không thấy thông báo "Ngày thành lập không hợp lệ". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_33 | Không đạt | 12.2 | Không thấy thông báo "Ngày thành lập không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.8_34 | Không đạt | 12.5 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_35 | Đạt | 4.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.8_36 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.8_37 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |

**d) Các ca không đạt – đối chiếu mong đợi và thực tế** (24 ca)

| Mã ca | Kết quả mong đợi (bảng hộp đen) | Kết quả thực tế (hệ thống) |
| :--- | :--- | :--- |
| TC_UC1.8_05 | Báo "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng"; không tạo đơn vị. | Không thấy thông báo "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_08 | Báo "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -"; không tạo đơn vị. | Không thấy thông báo "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_10 | Báo "Vui lòng chọn loại đơn vị"; không tạo đơn vị. | Loại đơn vị ban đầu chưa được chọn (Expected pattern: /Chọn loại đơn vị/; Received string:  "Khoa") • Không thấy thông báo "Vui lòng chọn loại đơn vị". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_11 | Báo "Ngày thành lập không hợp lệ"; không tạo đơn vị. | Không thấy thông báo "Ngày thành lập không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.8_12 | Báo "Ngày thành lập không được sau ngày hiện tại"; không tạo đơn vị. | Không thấy thông báo "Ngày thành lập không được sau ngày hiện tại". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_15 | Báo "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; quay lại biểu mẫu, không tạo đơn vị. | báo mã trùng trước khi hỏi xác nhận (Expected: hidden; Received: visible) |
| TC_UC1.8_16 | Quay lại cây tổ chức; không có đơn vị `KT`. | quay lại cây tổ chức (Expected: hidden; Received: visible) |
| TC_UC1.8_17 | Báo "Thêm mới đơn vị thành công"; đơn vị "Đang hoạt động" hiện dưới `Trường Đại học Thủy Lợi`; Tên, Mã lưu đủ độ dài; ghi lịch sử thay đổi. | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_18 | Như TC_UC1.8_17. | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_19 | Như TC_UC1.8_17. | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_20 | Như TC_UC1.8_17. | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_21 | Như TC_UC1.8_17. | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_22 | Như TC_UC1.8_17. | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_23 | Như TC_UC1.8_17. | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_24 | Như TC_UC1.8_17. | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_25 | Như TC_UC1.8_17. | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_26 | Như TC_UC1.8_17. | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_27 | Như TC_UC1.8_17. | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_29 | Báo "Tên đơn vị không được để trống"; đánh dấu trường Tên; không tạo đơn vị. | Không thấy thông báo "Tên đơn vị không được để trống". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_30 | Như TC_UC1.8_17; Tên được lưu là `Q` (không còn khoảng trắng đầu/cuối). | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) • Tên lưu đủ, bỏ khoảng trắng đầu/cuối (Expected: "Q"; Received: "  Q  ") |
| TC_UC1.8_31 | Báo "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; quay lại biểu mẫu, không tạo đơn vị. | báo mã trùng trước khi hỏi xác nhận (Expected: hidden; Received: visible) |
| TC_UC1.8_32 | Báo "Ngày thành lập không hợp lệ"; không tạo đơn vị. | Không thấy thông báo "Ngày thành lập không hợp lệ". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_33 | Báo "Ngày thành lập không hợp lệ"; không tạo đơn vị. | Không thấy thông báo "Ngày thành lập không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.8_34 | Như TC_UC1.8_17; Ngày thành lập lưu `29/02/2024`. | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |

*Trích đầu ra của reporter `list` trong lần chạy toàn bộ `npx playwright test` (các dòng của `tests/uc-1.8-tao-don-vi.spec.ts`; ✓ = đạt, ✘ = không đạt):*

```text
  ✓  410 tests/uc-1.8-tao-don-vi.spec.ts:109:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_01 – Đơn vị cha đã giải thể (3.3s)
  ✓  411 tests/uc-1.8-tao-don-vi.spec.ts:109:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_02 – Đơn vị cha đã sáp nhập (3.1s)
  ✓  412 tests/uc-1.8-tao-don-vi.spec.ts:117:3 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_03 – Đơn vị cha là đơn vị nút (3.3s)
  ✓  413 tests/uc-1.8-tao-don-vi.spec.ts:163:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_04 – Tên để trống (4.5s)
  ✘  414 tests/uc-1.8-tao-don-vi.spec.ts:163:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_05 – Tên có ký tự đặc biệt (12.0s)
  ✓  415 tests/uc-1.8-tao-don-vi.spec.ts:163:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_06 – Tên dài 256 ký tự (max+) (4.9s)
  ✓  416 tests/uc-1.8-tao-don-vi.spec.ts:163:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_07 – Mã để trống (5.0s)
  ✘  417 tests/uc-1.8-tao-don-vi.spec.ts:163:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_08 – Mã có chữ thường, khoảng trắng (12.4s)
  ✓  418 tests/uc-1.8-tao-don-vi.spec.ts:163:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_09 – Mã dài 51 ký tự (max+) (5.1s)
  ✘  419 tests/uc-1.8-tao-don-vi.spec.ts:163:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_10 – Chưa chọn loại đơn vị (19.1s)
  ✘  420 tests/uc-1.8-tao-don-vi.spec.ts:163:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_11 – Ngày thành lập không có thật (12.3s)
  ✘  421 tests/uc-1.8-tao-don-vi.spec.ts:163:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_12 – Ngày thành lập sau hôm nay (max+) (12.0s)
  ✓  422 tests/uc-1.8-tao-don-vi.spec.ts:163:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_13 – Email sai định dạng (4.8s)
  ✓  423 tests/uc-1.8-tao-don-vi.spec.ts:163:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_14 – Số điện thoại có ký tự không phải số (4.7s)
  ✘  424 tests/uc-1.8-tao-don-vi.spec.ts:163:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_29 – Tên chỉ gồm khoảng trắng (11.9s)
  ✘  425 tests/uc-1.8-tao-don-vi.spec.ts:163:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_32 – Ngày thành lập sai định dạng (11.8s)
  ✘  426 tests/uc-1.8-tao-don-vi.spec.ts:163:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_33 – Ngày thành lập 29/02 năm không nhuận (12.2s)
  ✓  427 tests/uc-1.8-tao-don-vi.spec.ts:163:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_35 – Email có hai dấu @ (4.9s)
  ✓  428 tests/uc-1.8-tao-don-vi.spec.ts:163:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_36 – Email không có dấu . sau @ (4.8s)
  ✘  429 tests/uc-1.8-tao-don-vi.spec.ts:188:3 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_15 – Mã đã tồn tại (12.4s)
  ✘  430 tests/uc-1.8-tao-don-vi.spec.ts:213:3 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_16 – Hủy ở hộp xác nhận (12.2s)
  ✘  431 tests/uc-1.8-tao-don-vi.spec.ts:282:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_17 – Tạo thành công – giá trị danh nghĩa (12.7s)
  ✘  432 tests/uc-1.8-tao-don-vi.spec.ts:282:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_18 – Tên 1 ký tự (min) (12.4s)
  ✘  433 tests/uc-1.8-tao-don-vi.spec.ts:282:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_19 – Tên 2 ký tự (min+) (12.2s)
  ✘  434 tests/uc-1.8-tao-don-vi.spec.ts:282:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_20 – Tên 254 ký tự (max-) (12.5s)
  ✘  435 tests/uc-1.8-tao-don-vi.spec.ts:282:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_21 – Tên 255 ký tự (max) (12.5s)
  ✘  436 tests/uc-1.8-tao-don-vi.spec.ts:282:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_22 – Mã 1 ký tự (min) (12.4s)
  ✘  437 tests/uc-1.8-tao-don-vi.spec.ts:282:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_23 – Mã 2 ký tự (min+) (12.3s)
  ✘  438 tests/uc-1.8-tao-don-vi.spec.ts:282:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_24 – Mã 49 ký tự (max-) (12.3s)
  ✘  439 tests/uc-1.8-tao-don-vi.spec.ts:282:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_25 – Mã 50 ký tự (max) (12.4s)
  ✘  440 tests/uc-1.8-tao-don-vi.spec.ts:282:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_26 – Ngày thành lập hôm qua (max-) (12.5s)
  ✘  441 tests/uc-1.8-tao-don-vi.spec.ts:282:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_27 – Ngày thành lập hôm nay (max) (12.5s)
  ✓  442 tests/uc-1.8-tao-don-vi.spec.ts:282:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_28 – Chỉ nhập trường bắt buộc, đánh dấu đơn vị nút (4.6s)
  ✘  443 tests/uc-1.8-tao-don-vi.spec.ts:282:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_30 – Tên có khoảng trắng đầu/cuối được bỏ (12.2s)
  ✘  444 tests/uc-1.8-tao-don-vi.spec.ts:282:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_34 – Ngày thành lập 29/02 năm nhuận (12.5s)
  ✘  445 tests/uc-1.8-tao-don-vi.spec.ts:318:3 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_31 – Mã trùng với đơn vị đã giải thể (12.6s)
  ✓  446 tests/uc-1.8-tao-don-vi.spec.ts:343:3 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_37 – Hai trường sai cùng lúc – chỉ báo trường đầu tiên (4.8s)
```

**Nhận xét – lỗi phát hiện**

- **Không kiểm tra loại ký tự:** Tên có `@` (TC_UC1.8_05) và Mã có chữ thường, khoảng trắng (TC_UC1.8_08) được chấp nhận, đi thẳng tới hộp xác nhận.
- **TC_UC1.8_10:** Loại đơn vị mặc định là "Khoa", người dùng không thể để trống nên không bao giờ có "Vui lòng chọn loại đơn vị".
- **Ngày thành lập:** ngày không có thật bị chính ô chọn ngày của trình duyệt chặn (thông báo tiếng Anh); ngày sau hôm nay được chấp nhận (không có ràng buộc `≤ hôm nay`).
- **TC_UC1.8_15:** mã trùng chỉ được báo sau khi người dùng đã xác nhận lưu, trong khi quy tắc RB3–RB4 của đặc tả yêu cầu kiểm tra mã trùng *trước* khi hỏi xác nhận (ý này lấy từ quy tắc nghiệp vụ, cột Kết quả mong đợi của ca chỉ ghi thông báo); thông báo và dữ liệu đúng.
- **TC_UC1.8_16:** chọn "Hủy" ở hộp xác nhận chỉ đóng hộp xác nhận, biểu mẫu vẫn mở – không "quay lại cây tổ chức".
- **Các ca thành công (TC_UC1.8_17 – 27):** dữ liệu lưu đúng hết (đơn vị "Đang hoạt động", đúng đơn vị cha, Tên / Mã đủ độ dài biên, ngày thành lập, lịch sử) nhưng thông báo là "Thêm đơn vị thành công" thay cho "Thêm mới đơn vị thành công". TC_UC1.8_28 (đặc tả chỉ ghi "Lưu thành công") đạt.
- Ghi chú giao diện: với Tên dài liền không dấu cách (B×128 trở lên) hộp xác nhận bị kéo rộng, nút "Xác nhận" nằm ngoài màn hình; kịch bản chọn nút bằng bàn phím.
- **Ca bổ sung (TC_UC1.8_29–37):** Tên chỉ gồm khoảng trắng được chấp nhận, không báo lỗi (TC_29); tên `"  Q  "` được lưu nguyên khoảng trắng (TC_30); mã trùng đơn vị đã giải thể (`TTTH`) chỉ báo sau bước xác nhận (TC_31); ngày `2020-02-01` và `29/02/2023` không có thông báo "Ngày thành lập không hợp lệ" (TC_32, 33). TC_34 lưu đúng 29/02/2024, chỉ sai câu thông báo thành công. Email `kt@@tlu.edu.vn`, `kt@tlu` bị chặn đúng; TC_37 chỉ báo lỗi Tên, giữ dữ liệu đã nhập (đạt).

### KIỂM THỬ TỰ ĐỘNG - USE CASE 1.10: GIẢI THỂ ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.10-giai-the-don-vi.spec.ts`. Trong 42 ca hộp đen đã thiết kế: **29 đạt / 13 không đạt / 0 chưa có kết quả** trong báo cáo chạy (tỷ lệ đạt 69,0%).

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.10_01 | Đơn vị đã giải thể | Đơn vị: `Trung tâm Tin học` (Giải thể) | Chức năng "Giải thể đơn vị" bị vô hiệu hóa; báo "Đơn vị này không còn hoạt động"; không mở biểu mẫu. | `tests/uc-1.10-giai-the-don-vi.spec.ts:78` |
| TC_UC1.10_02 | Đơn vị đã sáp nhập | Đơn vị: `Phòng Quản trị` (Sáp nhập) | Như TC_UC1.10_01. | `tests/uc-1.10-giai-the-don-vi.spec.ts:78` |
| TC_UC1.10_03 | Nhấn "Hủy" trên biểu mẫu | Bộ D | Quay lại sơ đồ cơ cấu tổ chức; `Bộ môn Tin học ứng dụng` vẫn "Đang hoạt động", nhân sự không đổi. | `tests/uc-1.10-giai-the-don-vi.spec.ts:90` |
| TC_UC1.10_04 | Ngày hiệu lực để trống | Ngày hiệu lực: *(trống)* | Báo "Ngày hiệu lực không được để trống"; đánh dấu trường; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:136` |
| TC_UC1.10_05 | Ngày hiệu lực sai định dạng | Ngày hiệu lực: `14-02-2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:136` |
| TC_UC1.10_06 | Ngày hiệu lực ngày 00 (min-) | Ngày hiệu lực: `00/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:136` |
| TC_UC1.10_07 | Ngày hiệu lực 29/02/2026 (max+) | Ngày hiệu lực: `29/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:136` |
| TC_UC1.10_08 | Số quyết định để trống | Số quyết định: *(trống)* | Báo "Số quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:136` |
| TC_UC1.10_09 | Số quyết định có ký tự đặc biệt | Số quyết định: `1250/QĐ-ĐHTL#2026` | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:136` |
| TC_UC1.10_10 | Số quyết định 51 ký tự (max+) | Số quyết định: `1250/QĐ-ĐHTL-TCCB-GT-2026` + `X×26` | Báo "Số quyết định không được vượt quá 50 ký tự"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:136` |
| TC_UC1.10_11 | Ngày quyết định để trống | Ngày quyết định: *(trống)* | Báo "Ngày quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:136` |
| TC_UC1.10_12 | Ngày quyết định sai định dạng | Ngày quyết định: `16-01-2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:136` |
| TC_UC1.10_13 | Ngày quyết định ngày 00 (min-) | Ngày quyết định: `00/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:136` |
| TC_UC1.10_14 | Ngày quyết định 32/01/2026 (max+) | Ngày quyết định: `32/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:136` |
| TC_UC1.10_15 | Chưa đính kèm file quyết định | File: *(không đính kèm)* | Báo "Vui lòng đính kèm file quyết định"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:136` |
| TC_UC1.10_16 | Chưa chọn lý do | Lý do: *(chưa chọn)* | Báo "Vui lòng chọn lý do giải thể"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:136` |
| TC_UC1.10_17 | Tùy chọn B nhưng chưa chọn đơn vị cha mới | Đơn vị: `Khoa Môi trường`; Phương án: `Tùy chọn B`; Đơn vị cha mới: *(trống)* | Báo "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."; `Khoa Môi trường` và 2 bộ môn vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:153` |
| TC_UC1.10_18 | Tìm đơn vị đã giải thể trong danh sách đơn vị cha mới | Đơn vị: `Khoa Môi trường`, `Tùy chọn B`; tìm: `Trung tâm Tin học` | `Trung tâm Tin học` không có trong danh sách, không chọn được. | `tests/uc-1.10-giai-the-don-vi.spec.ts:171` |
| TC_UC1.10_19 | Tìm đơn vị nút trong danh sách đơn vị cha mới | Tìm: `Phòng thí nghiệm Phần mềm` | `Phòng thí nghiệm Phần mềm` không có trong danh sách, không chọn được. | `tests/uc-1.10-giai-the-don-vi.spec.ts:171` |
| TC_UC1.10_20 | Tìm chính đơn vị cần giải thể trong danh sách đơn vị cha mới | Tìm: `Khoa Môi trường` | `Khoa Môi trường` (và 2 bộ môn trực thuộc) không có trong danh sách, không chọn được. | `tests/uc-1.10-giai-the-don-vi.spec.ts:171` |
| TC_UC1.10_21 | Đơn vị còn nhân sự giữ chức vụ quản lý | Đơn vị: `Khoa Lý luận chính trị` (có "Trưởng khoa") | Báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể."; đơn vị và nhân sự không đổi. | `tests/uc-1.10-giai-the-don-vi.spec.ts:182` |
| TC_UC1.10_22 | Giải thể thành công – giá trị danh nghĩa | Bộ D | Biểu mẫu **không hiện** trường "Phương án xử lý đơn vị con" (X7-V1, đơn vị không có đơn vị con); báo "Giải thể thành công"; `Bộ môn Tin học ứng dụng` "Giải thể"; 2 nhân sự: hợp đồng "Hết hiệu lực", "Chưa hợp đồng", "Đang chờ xét", mất liên kết đơn vị công tác; lịch sử lưu đúng Số QĐ, Ngày QĐ, Ngày hiệu lực đã nhập. | `tests/uc-1.10-giai-the-don-vi.spec.ts:219` |
| TC_UC1.10_23 | Ngày hiệu lực 01/02/2026 (min) | Ngày hiệu lực: `01/02/2026` | Như TC_UC1.10_22. | `tests/uc-1.10-giai-the-don-vi.spec.ts:219` |
| TC_UC1.10_24 | Ngày hiệu lực 02/02/2026 (min+) | Ngày hiệu lực: `02/02/2026` | Như TC_UC1.10_22. | `tests/uc-1.10-giai-the-don-vi.spec.ts:219` |
| TC_UC1.10_25 | Ngày hiệu lực 27/02/2026 (max-) | Ngày hiệu lực: `27/02/2026` | Như TC_UC1.10_22. | `tests/uc-1.10-giai-the-don-vi.spec.ts:219` |
| TC_UC1.10_26 | Ngày hiệu lực 28/02/2026 (max) | Ngày hiệu lực: `28/02/2026` | Như TC_UC1.10_22. | `tests/uc-1.10-giai-the-don-vi.spec.ts:219` |
| TC_UC1.10_27 | Số quyết định 1 ký tự (min) | Số quyết định: `7` | Như TC_UC1.10_22; lịch sử lưu Số QĐ `7`. | `tests/uc-1.10-giai-the-don-vi.spec.ts:219` |
| TC_UC1.10_28 | Số quyết định 2 ký tự (min+) | Số quyết định: `75` | Như TC_UC1.10_22; lịch sử lưu Số QĐ `75`. | `tests/uc-1.10-giai-the-don-vi.spec.ts:219` |
| TC_UC1.10_29 | Số quyết định 49 ký tự (max-) | Số quyết định: `1250/QĐ-ĐHTL-TCCB-GT-2026` + `X×24` | Như TC_UC1.10_22; lịch sử lưu đủ 49 ký tự. | `tests/uc-1.10-giai-the-don-vi.spec.ts:219` |
| TC_UC1.10_30 | Số quyết định 50 ký tự (max) | Số quyết định: `1250/QĐ-ĐHTL-TCCB-GT-2026` + `X×25` | Như TC_UC1.10_22; lịch sử lưu đủ 50 ký tự. | `tests/uc-1.10-giai-the-don-vi.spec.ts:219` |
| TC_UC1.10_31 | Ngày quyết định 01/01/2026 (min) | Ngày quyết định: `01/01/2026` | Như TC_UC1.10_22. | `tests/uc-1.10-giai-the-don-vi.spec.ts:219` |
| TC_UC1.10_32 | Ngày quyết định 02/01/2026 (min+) | Ngày quyết định: `02/01/2026` | Như TC_UC1.10_22. | `tests/uc-1.10-giai-the-don-vi.spec.ts:219` |
| TC_UC1.10_33 | Ngày quyết định 30/01/2026 (max-) | Ngày quyết định: `30/01/2026` | Như TC_UC1.10_22. | `tests/uc-1.10-giai-the-don-vi.spec.ts:219` |
| TC_UC1.10_34 | Ngày quyết định 31/01/2026 (max) | Ngày quyết định: `31/01/2026` | Như TC_UC1.10_22. | `tests/uc-1.10-giai-the-don-vi.spec.ts:219` |
| TC_UC1.10_35 | Giải thể đơn vị có đơn vị con – Tùy chọn A | Đơn vị: `Khoa Môi trường`; Phương án: `Tùy chọn A`; Lý do: `Tái cơ cấu` | Báo "Giải thể thành công"; `Khoa Môi trường` và 2 bộ môn trực thuộc đều "Giải thể"; nhân sự của khoa và 2 bộ môn được cập nhật như TC_UC1.10_22. | `tests/uc-1.10-giai-the-don-vi.spec.ts:242` |
| TC_UC1.10_36 | Giải thể đơn vị có đơn vị con – Tùy chọn B | Đơn vị: `Khoa Môi trường`; Phương án: `Tùy chọn B`; Đơn vị cha mới: `Khoa Kỹ thuật tài nguyên nước`; Lý do: `Khác` | Báo "Giải thể thành công"; `Khoa Môi trường` "Giải thể"; 2 bộ môn vẫn "Đang hoạt động", hiển thị dưới `Khoa Kỹ thuật tài nguyên nước` trên cây. | `tests/uc-1.10-giai-the-don-vi.spec.ts:258` |
| TC_UC1.10_37 | Số quyết định chỉ gồm khoảng trắng | Số quyết định: `   ` (3 khoảng trắng) | Báo "Số quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:136` |
| TC_UC1.10_38 | Số quyết định có khoảng trắng ở giữa | Số quyết định: `1250/QĐ ĐHTL` | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:136` |
| TC_UC1.10_39 | Tùy chọn A – đơn vị con còn chức vụ quản lý | Đơn vị: `Viện Kỹ thuật biển` (viện không ai giữ chức vụ quản lý; `Bộ môn Công trình biển` có "Trưởng bộ môn"); Phương án: `Tùy chọn A` | Báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể."; `Viện Kỹ thuật biển` và `Bộ môn Công trình biển` vẫn "Đang hoạt động"; nhân sự, chức vụ không đổi. | `tests/uc-1.10-giai-the-don-vi.spec.ts:292` |
| TC_UC1.10_40 | Tùy chọn B – đối chứng của TC_UC1.10_39 | Đơn vị: `Viện Kỹ thuật biển`; Phương án: `Tùy chọn B`; Đơn vị cha mới: `Khoa Kỹ thuật tài nguyên nước` | Báo "Giải thể thành công"; `Viện Kỹ thuật biển` "Giải thể"; `Bộ môn Công trình biển` vẫn "Đang hoạt động", hiển thị dưới `Khoa Kỹ thuật tài nguyên nước`; "Trưởng bộ môn" giữ nguyên chức vụ. | `tests/uc-1.10-giai-the-don-vi.spec.ts:307` |
| TC_UC1.10_41 | Phương án đơn vị con mặc định là Tùy chọn B | Đơn vị: `Khoa Môi trường`; Phương án: *(giữ mặc định)*; Đơn vị cha mới: *(trống)* | Trường "Phương án xử lý đơn vị con" hiện, Tùy chọn B được chọn sẵn; báo "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."; `Khoa Môi trường` và 2 bộ môn vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:333` |
| TC_UC1.10_42 | Hai trường sai cùng lúc – chỉ báo trường đầu tiên | Ngày hiệu lực: *(trống)*, Số quyết định: *(trống)* (các trường khác như bộ D) | Chỉ báo "Ngày hiệu lực không được để trống" (trường sai đầu tiên theo RB3); **không** báo lỗi Số quyết định; Ngày quyết định, File, Lý do đã nhập vẫn được giữ; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:349` |

**b) Mã kịch bản kiểm thử**

Tệp `tests/uc-1.10-giai-the-don-vi.spec.ts` (các hàm dùng chung – đăng nhập, khôi phục dữ liệu, so khớp thông báo, nhập ngày – nằm trong `tests/support/`, xem phần chung):

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.10: GIẢI THỂ ĐƠN VỊ TỔ CHỨC NHÂN SỰ (Nguyễn Hải Ninh)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.10_01 … TC_UC1.10_42.
import type { Page } from "@playwright/test";
import { sql } from "./support/db";
import { invalidField, expect, expectMessage, isoDate, loginOk, test } from "./support/fixtures";
import {
  type StatusForm,
  fillStatusForm,
  lastEvent,
  openUnit,
  resetOrgStatusData,
  searchUnitOptions,
  staffRow,
  statusDialog,
  submitStatusForm,
  unitStatus,
} from "./support/org-status";

const TITLE = "Giải thể đơn vị";
const UNIT = { name: "Bộ môn Tin học ứng dụng", code: "BM-THUD", staff: ["CB2026001", "CB2026002"] };
const X = (n: number) => "X".repeat(n);
const QD = "1250/QĐ-ĐHTL-TCCB-GT-2026"; // 25 ký tự
/** Bộ D – dữ liệu chuẩn. */
const D: StatusForm = {
  effectiveOn: "14/02/2026",
  decisionNo: QD,
  decisionOn: "16/01/2026",
  file: "QD_1250_GiaiThe.pdf",
  reason: "Giải thể",
};
const NEW_PARENT_PH = "Chọn đơn vị quản lý mới...";

const MSG = {
  inactive: "Đơn vị này không còn hoạt động",
  effEmpty: "Ngày hiệu lực không được để trống",
  effInvalid: "Ngày hiệu lực không hợp lệ",
  noEmpty: "Số quyết định không được để trống",
  noChars: "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -",
  noLong: "Số quyết định không được vượt quá 50 ký tự",
  decEmpty: "Ngày quyết định không được để trống",
  decInvalid: "Ngày quyết định không hợp lệ",
  file: "Vui lòng đính kèm file quyết định",
  reason: "Vui lòng chọn lý do giải thể",
  newParent: "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể.",
  manager: "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể.",
  success: "Giải thể thành công",
};

/** Bước 1: chọn đơn vị trên sơ đồ, chọn chức năng "Giải thể đơn vị". */
async function openDissolve(page: Page, unitName: string) {
  await openUnit(page, unitName);
  await page.getByRole("button", { name: "Giải thể", exact: true }).click();
  await expect(statusDialog(page, TITLE)).toBeVisible();
}

/** Nhân sự của đơn vị bị giải thể: hợp đồng "Hết hiệu lực", "Chưa hợp đồng", "Đang chờ xét", mất đơn vị. */
async function expectStaffReleased(codes: readonly string[]) {
  for (const code of codes) {
    const s = await staffRow(code);
    expect(s.contracts, `${code}: hợp đồng "Hết hiệu lực"`).toBe("expired");
    expect(s.contract_status, `${code}: "Chưa hợp đồng"`).toBe("none");
    expect(s.work_status, `${code}: "Đang chờ xét"`).toBe("pending");
    expect(s.unit, `${code}: mất liên kết đơn vị công tác`).toBeNull();
  }
}

async function expectUnchanged(code = UNIT.code, staff: readonly string[] = UNIT.staff) {
  expect((await unitStatus(code)).status, "đơn vị vẫn Đang hoạt động").toBe("active");
  for (const s of staff) {
    const row = await staffRow(s);
    expect(row.work_status, `${s} không đổi`).toBe("working");
    expect(row.contracts).toBe("valid");
  }
}

test.describe("UC 1.10 – Giải thể đơn vị tổ chức nhân sự", () => {
  test.beforeEach(async ({ page }) => {
    await resetOrgStatusData(); // CSDL được khôi phục về trạng thái có sẵn
    await loginOk(page, "CB001");
  });

  // ------------------------------------------------------------------ R1: đơn vị không còn hoạt động
  for (const [id, title, unit] of [
    ["TC_UC1.10_01", "Đơn vị đã giải thể", "Trung tâm Tin học"],
    ["TC_UC1.10_02", "Đơn vị đã sáp nhập", "Phòng Quản trị"],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openUnit(page, unit);
      await expect(page.getByRole("button", { name: "Giải thể", exact: true }), "chức năng bị vô hiệu hóa").toBeDisabled();
      await expectMessage(page, MSG.inactive);
      await expect(statusDialog(page, TITLE), "không mở biểu mẫu").toBeHidden();
    });
  }

  test("TC_UC1.10_03 – Nhấn \"Hủy\" trên biểu mẫu", async ({ page }) => {
    await openDissolve(page, UNIT.name);
    await fillStatusForm(page, TITLE, D);
    await statusDialog(page, TITLE).getByRole("button", { name: "Hủy" }).click();
    await expect(statusDialog(page, TITLE)).toBeHidden();
    await expect(page, "quay lại sơ đồ cơ cấu tổ chức").toHaveURL(/\/org-units\/?$/);
    await expectUnchanged();
  });

  // ------------------------------------------------------------------ R2–R7: một trường sai
  const invalid: Array<[string, string, Partial<StatusForm>, string]> = [
    ["TC_UC1.10_04", "Ngày hiệu lực để trống", { effectiveOn: "" }, MSG.effEmpty],
    ["TC_UC1.10_05", "Ngày hiệu lực sai định dạng", { effectiveOn: "14-02-2026" }, MSG.effInvalid],
    ["TC_UC1.10_06", "Ngày hiệu lực ngày 00 (min-)", { effectiveOn: "00/02/2026" }, MSG.effInvalid],
    ["TC_UC1.10_07", "Ngày hiệu lực 29/02/2026 (max+)", { effectiveOn: "29/02/2026" }, MSG.effInvalid],
    ["TC_UC1.10_08", "Số quyết định để trống", { decisionNo: "" }, MSG.noEmpty],
    ["TC_UC1.10_09", "Số quyết định có ký tự đặc biệt", { decisionNo: "1250/QĐ-ĐHTL#2026" }, MSG.noChars],
    ["TC_UC1.10_10", "Số quyết định 51 ký tự (max+)", { decisionNo: QD + X(26) }, MSG.noLong],
    ["TC_UC1.10_11", "Ngày quyết định để trống", { decisionOn: "" }, MSG.decEmpty],
    ["TC_UC1.10_12", "Ngày quyết định sai định dạng", { decisionOn: "16-01-2026" }, MSG.decInvalid],
    ["TC_UC1.10_13", "Ngày quyết định ngày 00 (min-)", { decisionOn: "00/01/2026" }, MSG.decInvalid],
    ["TC_UC1.10_14", "Ngày quyết định 32/01/2026 (max+)", { decisionOn: "32/01/2026" }, MSG.decInvalid],
    ["TC_UC1.10_15", "Chưa đính kèm file quyết định", { file: null }, MSG.file],
    ["TC_UC1.10_16", "Chưa chọn lý do", { reason: null }, MSG.reason],
    ["TC_UC1.10_37", "Số quyết định chỉ gồm khoảng trắng", { decisionNo: "   " }, MSG.noEmpty],
    ["TC_UC1.10_38", "Số quyết định có khoảng trắng ở giữa", { decisionNo: "1250/QĐ ĐHTL" }, MSG.noChars],
  ];
  for (const [id, title, change, message] of invalid) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openDissolve(page, UNIT.name);
      await fillStatusForm(page, TITLE, { ...D, ...change });
      await submitStatusForm(page, TITLE);
      await expectMessage(page, message);
      if (id === "TC_UC1.10_04") {
        await expect.soft(invalidField(page, 'input[name="effectiveOn"]'), "đánh dấu trường Ngày hiệu lực").toHaveCount(1);
      }
      await expect(statusDialog(page, TITLE)).toBeVisible();
      await expectUnchanged();
    });
  }

  test("TC_UC1.10_17 – Tùy chọn B nhưng chưa chọn đơn vị cha mới", async ({ page }) => {
    await openDissolve(page, "Khoa Môi trường");
    await fillStatusForm(page, TITLE, { ...D, childAction: "B", newParent: null });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.newParent);
    await expectUnchanged("K_MT", ["CB2026003", "CB2026004"]);
    for (const c of ["BM-KTMT", "BM-QLMT"]) expect((await unitStatus(c)).status).toBe("active");
  });

  // ------------------------------------------------------------------ Danh sách đơn vị cha mới (Tùy chọn B)
  const searches: Array<[string, string, string[]]> = [
    ["TC_UC1.10_18", "Tìm đơn vị đã giải thể trong danh sách đơn vị cha mới", ["Trung tâm Tin học"]],
    ["TC_UC1.10_19", "Tìm đơn vị nút trong danh sách đơn vị cha mới", ["Phòng thí nghiệm Phần mềm"]],
    [
      "TC_UC1.10_20",
      "Tìm chính đơn vị cần giải thể trong danh sách đơn vị cha mới",
      ["Khoa Môi trường", "Bộ môn Kỹ thuật môi trường", "Bộ môn Quản lý môi trường"],
    ],
  ];
  for (const [id, title, names] of searches) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openDissolve(page, "Khoa Môi trường");
      await statusDialog(page, TITLE).locator("#child-reassign").click();
      for (const name of names) {
        const options = await searchUnitOptions(page, NEW_PARENT_PH, name);
        expect.soft(options, `"${name}" không có trong danh sách, không chọn được`).not.toContain(name);
      }
    });
  }

  test("TC_UC1.10_21 – Đơn vị còn nhân sự giữ chức vụ quản lý", async ({ page }) => {
    await openDissolve(page, "Khoa Lý luận chính trị");
    await fillStatusForm(page, TITLE, D);
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.manager);
    await expectUnchanged("K_LLD", ["CB2026005"]);
  });

  // ------------------------------------------------------------------ R8: giải thể thành công
  const ok: Array<[string, string, Partial<StatusForm>]> = [
    ["TC_UC1.10_22", "Giải thể thành công – giá trị danh nghĩa", {}],
    ["TC_UC1.10_23", "Ngày hiệu lực 01/02/2026 (min)", { effectiveOn: "01/02/2026" }],
    ["TC_UC1.10_24", "Ngày hiệu lực 02/02/2026 (min+)", { effectiveOn: "02/02/2026" }],
    ["TC_UC1.10_25", "Ngày hiệu lực 27/02/2026 (max-)", { effectiveOn: "27/02/2026" }],
    ["TC_UC1.10_26", "Ngày hiệu lực 28/02/2026 (max)", { effectiveOn: "28/02/2026" }],
    ["TC_UC1.10_27", "Số quyết định 1 ký tự (min)", { decisionNo: "7" }],
    ["TC_UC1.10_28", "Số quyết định 2 ký tự (min+)", { decisionNo: "75" }],
    ["TC_UC1.10_29", "Số quyết định 49 ký tự (max-)", { decisionNo: QD + X(24) }],
    ["TC_UC1.10_30", "Số quyết định 50 ký tự (max)", { decisionNo: QD + X(25) }],
    ["TC_UC1.10_31", "Ngày quyết định 01/01/2026 (min)", { decisionOn: "01/01/2026" }],
    ["TC_UC1.10_32", "Ngày quyết định 02/01/2026 (min+)", { decisionOn: "02/01/2026" }],
    ["TC_UC1.10_33", "Ngày quyết định 30/01/2026 (max-)", { decisionOn: "30/01/2026" }],
    ["TC_UC1.10_34", "Ngày quyết định 31/01/2026 (max)", { decisionOn: "31/01/2026" }],
  ];
  for (const [id, title, change] of ok) {
    test(`${id} – ${title}`, async ({ page }) => {
      const data = { ...D, ...change };
      await openDissolve(page, UNIT.name);
      await fillStatusForm(page, TITLE, data);
      await submitStatusForm(page, TITLE);
      await expectMessage(page, MSG.success);
      await expect(statusDialog(page, TITLE)).toBeHidden();
      expect((await unitStatus(UNIT.code)).status, `"${UNIT.name}" Giải thể`).toBe("dissolved");
      await expectStaffReleased(UNIT.staff);
      // Lịch sử lưu đúng Số QĐ, Ngày QĐ, Ngày hiệu lực đã nhập
      const ev = await lastEvent(UNIT.code, "DISSOLVE");
      expect(ev, "có dòng lịch sử giải thể").not.toBeNull();
      expect(ev.decision_no).toBe(data.decisionNo);
      expect(ev.decision_no).toHaveLength(data.decisionNo.length);
      expect(ev.decision_on).toBe(isoDate(data.decisionOn));
      expect(ev.effective_on).toBe(isoDate(data.effectiveOn));
    });
  }

  test("TC_UC1.10_35 – Giải thể đơn vị có đơn vị con – Tùy chọn A", async ({ page }) => {
    await openDissolve(page, "Khoa Môi trường");
    await fillStatusForm(page, TITLE, { ...D, childAction: "A", reason: "Tái cơ cấu" });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.success);
    for (const c of ["K_MT", "BM-KTMT", "BM-QLMT"]) {
      expect((await unitStatus(c)).status, `${c} "Giải thể"`).toBe("dissolved");
    }
    await expectStaffReleased(["CB2026003", "CB2026004"]);
  });

  test("TC_UC1.10_36 – Giải thể đơn vị có đơn vị con – Tùy chọn B", async ({ page }) => {
    await openDissolve(page, "Khoa Môi trường");
    await fillStatusForm(page, TITLE, {
      ...D,
      childAction: "B",
      newParent: "Khoa Kỹ thuật tài nguyên nước",
      reason: "Khác",
    });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.success);
    expect((await unitStatus("K_MT")).status).toBe("dissolved");
    for (const c of ["BM-KTMT", "BM-QLMT"]) {
      const u = await unitStatus(c);
      expect(u.status, `${c} vẫn "Đang hoạt động"`).toBe("active");
      expect(u.parent, `${c} trực thuộc Khoa Kỹ thuật tài nguyên nước`).toBe("KTTNN");
    }
    // Hiển thị dưới "Khoa Kỹ thuật tài nguyên nước" trên cây
    await page.goto("/org-units");
    await page.getByPlaceholder("Tìm kiếm đơn vị...").fill("Bộ môn Kỹ thuật môi trường");
    await expect(page.getByText("Khoa Kỹ thuật tài nguyên nước", { exact: true })).toBeVisible();
    await expect(page.getByText("Bộ môn Kỹ thuật môi trường", { exact: true })).toBeVisible();
  });

  /** Chức vụ hiện tại của nhân sự. */
  const position = async (code: string) =>
    (await sql("select current_position_title p from employees where staff_code = $1", [code]))[0]?.p;

  test("TC_UC1.10_39 – Tùy chọn A – đơn vị con còn chức vụ quản lý", async ({ page }) => {
    await openDissolve(page, "Viện Kỹ thuật biển");
    await expect(statusDialog(page, TITLE).getByText("Bộ môn Công trình biển"), "cảnh báo danh sách đơn vị con").toBeVisible();
    await fillStatusForm(page, TITLE, { ...D, childAction: "A" });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.manager);
    for (const c of ["V_KTB", "BM-CTB"]) expect((await unitStatus(c)).status, `${c} vẫn "Đang hoạt động"`).toBe("active");
    await expectUnchanged("V_KTB", ["CB2026006"]);
    expect(await position("CB2026006"), "chức vụ không đổi").toBe("Trưởng bộ môn");
  });

  test("TC_UC1.10_40 – Tùy chọn B – đối chứng của TC_UC1.10_39", async ({ page }) => {
    await openDissolve(page, "Viện Kỹ thuật biển");
    await expect(statusDialog(page, TITLE).getByText("Bộ môn Công trình biển")).toBeVisible();
    await fillStatusForm(page, TITLE, { ...D, childAction: "B", newParent: "Khoa Kỹ thuật tài nguyên nước" });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.success);
    expect((await unitStatus("V_KTB")).status, '"Viện Kỹ thuật biển" Giải thể').toBe("dissolved");
    const u = await unitStatus("BM-CTB");
    expect(u.status, 'Bộ môn Công trình biển vẫn "Đang hoạt động"').toBe("active");
    expect(u.parent, "trực thuộc Khoa Kỹ thuật tài nguyên nước").toBe("KTTNN");
    expect(await position("CB2026006"), "Trưởng bộ môn giữ nguyên chức vụ").toBe("Trưởng bộ môn");
    await page.goto("/org-units");
    await page.getByPlaceholder("Tìm kiếm đơn vị...").fill("Bộ môn Công trình biển");
    await expect(page.getByText("Khoa Kỹ thuật tài nguyên nước", { exact: true })).toBeVisible();
    await expect(page.getByText("Bộ môn Công trình biển", { exact: true })).toBeVisible();
  });

  test("TC_UC1.10_41 – Phương án đơn vị con mặc định là Tùy chọn B", async ({ page }) => {
    await openDissolve(page, "Khoa Môi trường");
    const reassign = statusDialog(page, TITLE).locator("#child-reassign");
    await expect(reassign, 'trường "Phương án xử lý đơn vị con" hiện').toBeVisible();
    await expect(reassign, "Tùy chọn B được chọn sẵn").toHaveAttribute("data-state", "checked");
    await fillStatusForm(page, TITLE, { ...D, newParent: null }); // không đổi phương án
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.newParent);
    await expectUnchanged("K_MT", ["CB2026003", "CB2026004"]);
    for (const c of ["BM-KTMT", "BM-QLMT"]) expect((await unitStatus(c)).status).toBe("active");
  });

  test("TC_UC1.10_42 – Hai trường sai cùng lúc – chỉ báo trường đầu tiên", async ({ page }) => {
    await openDissolve(page, UNIT.name);
    await fillStatusForm(page, TITLE, { ...D, effectiveOn: "", decisionNo: "" });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.effEmpty);
    await expect(page.getByText(MSG.noEmpty), "không báo lỗi Số quyết định").toHaveCount(0);
    const dlg = statusDialog(page, TITLE);
    await expect(dlg.locator('input[name="decisionOn"]'), "giữ Ngày quyết định").toHaveValue(isoDate(D.decisionOn));
    await expect(dlg.getByText(D.file!), "giữ File").toBeVisible();
    await expect(dlg.locator('button[role="combobox"]'), "giữ Lý do").toHaveText(new RegExp(D.reason!));
    await expectUnchanged();
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.10_01 | Đạt | 3.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.10_02 | Đạt | 3.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.10_03 | Không đạt | 12.7 | quay lại sơ đồ cơ cấu tổ chức (Expected pattern: /\/org-units\/?$/; Received string:  "http://localhost:5173/org-units/62aae60d-1b93-44e5-862d-974c175ea65e") |
| TC_UC1.10_04 | Đạt | 5.1 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_05 | Không đạt | 12.5 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-12-02", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_06 | Không đạt | 12.8 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-01", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_07 | Không đạt | 13.2 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." *Ghi chú:* Ngày hiệu lực = "", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_08 | Đạt | 5.8 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_09 | Không đạt | 13.4 | Không thấy thông báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_10 | Đạt | 6.1 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_11 | Đạt | 5.5 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "" |
| TC_UC1.10_12 | Không đạt | 12.7 | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-12-01" |
| TC_UC1.10_13 | Không đạt | 12.8 | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-01" |
| TC_UC1.10_14 | Không đạt | 12.5 | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-31" |
| TC_UC1.10_15 | Đạt | 5.5 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_16 | Không đạt | 12.2 | Không thấy thông báo "Vui lòng chọn lý do giải thể". Hệ thống hiển thị: "Vui lòng chọn lý do" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_17 | Đạt | 6.0 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_18 | Đạt | 4.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.10_19 | Không đạt | 6.5 | "Phòng thí nghiệm Phần mềm" không có trong danh sách, không chọn được (Expected value: not "Phòng thí nghiệm Phần mềm"; Received array:     ["Phòng thí nghiệm Phần mềm"]) |
| TC_UC1.10_20 | Đạt | 7.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.10_21 | Đạt | 6.1 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_22 | Đạt | 5.0 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_23 | Đạt | 5.8 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-01", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_24 | Đạt | 6.2 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-02", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_25 | Đạt | 5.7 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-27", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_26 | Đạt | 5.5 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-28", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_27 | Đạt | 6.2 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_28 | Đạt | 6.9 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_29 | Đạt | 6.2 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_30 | Đạt | 6.8 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_31 | Đạt | 7.8 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-01" |
| TC_UC1.10_32 | Đạt | 6.4 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-02" |
| TC_UC1.10_33 | Đạt | 6.1 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-30" |
| TC_UC1.10_34 | Đạt | 6.3 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-31" |
| TC_UC1.10_35 | Đạt | 8.4 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_36 | Đạt | 9.0 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_37 | Đạt | 5.6 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_38 | Không đạt | 12.7 | Không thấy thông báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_39 | Đạt | 6.6 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_40 | Đạt | 9.1 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_41 | Không đạt | 11.7 | Tùy chọn B được chọn sẵn (Expected string: "checked"; Received string: "unchecked") |
| TC_UC1.10_42 | Không đạt | 13.5 | không báo lỗi Số quyết định (Expected: 0; Received: 1) *Ghi chú:* Ngày hiệu lực = "", Ngày quyết định = "2026-01-16" |

**d) Các ca không đạt – đối chiếu mong đợi và thực tế** (13 ca)

| Mã ca | Kết quả mong đợi (bảng hộp đen) | Kết quả thực tế (hệ thống) |
| :--- | :--- | :--- |
| TC_UC1.10_03 | Quay lại sơ đồ cơ cấu tổ chức; `Bộ môn Tin học ứng dụng` vẫn "Đang hoạt động", nhân sự không đổi. | quay lại sơ đồ cơ cấu tổ chức (Expected pattern: /\/org-units\/?$/; Received string:  "http://localhost:5173/org-units/62aae60d-1b93-44e5-862d-974c175ea65e") |
| TC_UC1.10_05 | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" |
| TC_UC1.10_06 | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" |
| TC_UC1.10_07 | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.10_09 | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". Hệ thống hiển thị: "Giải thể thành công" |
| TC_UC1.10_12 | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" |
| TC_UC1.10_13 | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" |
| TC_UC1.10_14 | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" |
| TC_UC1.10_16 | Báo "Vui lòng chọn lý do giải thể"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Vui lòng chọn lý do giải thể". Hệ thống hiển thị: "Vui lòng chọn lý do" |
| TC_UC1.10_19 | `Phòng thí nghiệm Phần mềm` không có trong danh sách, không chọn được. | "Phòng thí nghiệm Phần mềm" không có trong danh sách, không chọn được (Expected value: not "Phòng thí nghiệm Phần mềm"; Received array:     ["Phòng thí nghiệm Phần mềm"]) |
| TC_UC1.10_38 | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". Hệ thống hiển thị: "Giải thể thành công" |
| TC_UC1.10_41 | Trường "Phương án xử lý đơn vị con" hiện, Tùy chọn B được chọn sẵn; báo "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."; `Khoa Môi trường` và 2 bộ môn vẫn "Đang hoạt động". | Tùy chọn B được chọn sẵn (Expected string: "checked"; Received string: "unchecked") |
| TC_UC1.10_42 | Chỉ báo "Ngày hiệu lực không được để trống" (trường sai đầu tiên theo RB3); **không** báo lỗi Số quyết định; Ngày quyết định, File, Lý do đã nhập vẫn được giữ; đơn vị vẫn "Đang hoạt động". | không báo lỗi Số quyết định (Expected: 0; Received: 1) |

*Trích đầu ra của reporter `list` trong lần chạy toàn bộ `npx playwright test` (các dòng của `tests/uc-1.10-giai-the-don-vi.spec.ts`; ✓ = đạt, ✘ = không đạt):*

```text
  ✓   1 tests/uc-1.10-giai-the-don-vi.spec.ts:78:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_01 – Đơn vị đã giải thể (3.5s)
  ✓   2 tests/uc-1.10-giai-the-don-vi.spec.ts:78:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_02 – Đơn vị đã sáp nhập (3.4s)
  ✘   3 tests/uc-1.10-giai-the-don-vi.spec.ts:90:3 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_03 – Nhấn "Hủy" trên biểu mẫu (12.7s)
  ✓   4 tests/uc-1.10-giai-the-don-vi.spec.ts:136:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_04 – Ngày hiệu lực để trống (5.1s)
  ✘   5 tests/uc-1.10-giai-the-don-vi.spec.ts:136:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_05 – Ngày hiệu lực sai định dạng (12.5s)
  ✘   6 tests/uc-1.10-giai-the-don-vi.spec.ts:136:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_06 – Ngày hiệu lực ngày 00 (min-) (12.8s)
  ✘   7 tests/uc-1.10-giai-the-don-vi.spec.ts:136:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_07 – Ngày hiệu lực 29/02/2026 (max+) (13.2s)
  ✓   8 tests/uc-1.10-giai-the-don-vi.spec.ts:136:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_08 – Số quyết định để trống (5.8s)
  ✘   9 tests/uc-1.10-giai-the-don-vi.spec.ts:136:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_09 – Số quyết định có ký tự đặc biệt (13.4s)
  ✓  10 tests/uc-1.10-giai-the-don-vi.spec.ts:136:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_10 – Số quyết định 51 ký tự (max+) (6.1s)
  ✓  11 tests/uc-1.10-giai-the-don-vi.spec.ts:136:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_11 – Ngày quyết định để trống (5.5s)
  ✘  12 tests/uc-1.10-giai-the-don-vi.spec.ts:136:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_12 – Ngày quyết định sai định dạng (12.7s)
  ✘  13 tests/uc-1.10-giai-the-don-vi.spec.ts:136:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_13 – Ngày quyết định ngày 00 (min-) (12.8s)
  ✘  14 tests/uc-1.10-giai-the-don-vi.spec.ts:136:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_14 – Ngày quyết định 32/01/2026 (max+) (12.5s)
  ✓  15 tests/uc-1.10-giai-the-don-vi.spec.ts:136:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_15 – Chưa đính kèm file quyết định (5.5s)
  ✘  16 tests/uc-1.10-giai-the-don-vi.spec.ts:136:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_16 – Chưa chọn lý do (12.2s)
  ✓  17 tests/uc-1.10-giai-the-don-vi.spec.ts:136:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_37 – Số quyết định chỉ gồm khoảng trắng (5.6s)
  ✘  18 tests/uc-1.10-giai-the-don-vi.spec.ts:136:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_38 – Số quyết định có khoảng trắng ở giữa (12.7s)
  ✓  19 tests/uc-1.10-giai-the-don-vi.spec.ts:153:3 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_17 – Tùy chọn B nhưng chưa chọn đơn vị cha mới (6.0s)
  ✓  20 tests/uc-1.10-giai-the-don-vi.spec.ts:171:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_18 – Tìm đơn vị đã giải thể trong danh sách đơn vị cha mới (4.5s)
  ✘  21 tests/uc-1.10-giai-the-don-vi.spec.ts:171:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_19 – Tìm đơn vị nút trong danh sách đơn vị cha mới (6.5s)
  ✓  22 tests/uc-1.10-giai-the-don-vi.spec.ts:171:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_20 – Tìm chính đơn vị cần giải thể trong danh sách đơn vị cha mới (7.4s)
  ✓  23 tests/uc-1.10-giai-the-don-vi.spec.ts:182:3 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_21 – Đơn vị còn nhân sự giữ chức vụ quản lý (6.1s)
  ✓  24 tests/uc-1.10-giai-the-don-vi.spec.ts:219:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_22 – Giải thể thành công – giá trị danh nghĩa (5.0s)
  ✓  25 tests/uc-1.10-giai-the-don-vi.spec.ts:219:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_23 – Ngày hiệu lực 01/02/2026 (min) (5.8s)
  ✓  26 tests/uc-1.10-giai-the-don-vi.spec.ts:219:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_24 – Ngày hiệu lực 02/02/2026 (min+) (6.2s)
  ✓  27 tests/uc-1.10-giai-the-don-vi.spec.ts:219:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_25 – Ngày hiệu lực 27/02/2026 (max-) (5.7s)
  ✓  28 tests/uc-1.10-giai-the-don-vi.spec.ts:219:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_26 – Ngày hiệu lực 28/02/2026 (max) (5.5s)
  ✓  29 tests/uc-1.10-giai-the-don-vi.spec.ts:219:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_27 – Số quyết định 1 ký tự (min) (6.2s)
  ✓  30 tests/uc-1.10-giai-the-don-vi.spec.ts:219:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_28 – Số quyết định 2 ký tự (min+) (6.9s)
  ✓  31 tests/uc-1.10-giai-the-don-vi.spec.ts:219:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_29 – Số quyết định 49 ký tự (max-) (6.2s)
  ✓  32 tests/uc-1.10-giai-the-don-vi.spec.ts:219:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_30 – Số quyết định 50 ký tự (max) (6.8s)
  ✓  33 tests/uc-1.10-giai-the-don-vi.spec.ts:219:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_31 – Ngày quyết định 01/01/2026 (min) (7.8s)
  ✓  34 tests/uc-1.10-giai-the-don-vi.spec.ts:219:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_32 – Ngày quyết định 02/01/2026 (min+) (6.4s)
  ✓  35 tests/uc-1.10-giai-the-don-vi.spec.ts:219:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_33 – Ngày quyết định 30/01/2026 (max-) (6.1s)
  ✓  36 tests/uc-1.10-giai-the-don-vi.spec.ts:219:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_34 – Ngày quyết định 31/01/2026 (max) (6.3s)
  ✓  37 tests/uc-1.10-giai-the-don-vi.spec.ts:242:3 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_35 – Giải thể đơn vị có đơn vị con – Tùy chọn A (8.4s)
  ✓  38 tests/uc-1.10-giai-the-don-vi.spec.ts:258:3 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_36 – Giải thể đơn vị có đơn vị con – Tùy chọn B (9.0s)
  ✓  39 tests/uc-1.10-giai-the-don-vi.spec.ts:292:3 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_39 – Tùy chọn A – đơn vị con còn chức vụ quản lý (6.6s)
  ✓  40 tests/uc-1.10-giai-the-don-vi.spec.ts:307:3 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_40 – Tùy chọn B – đối chứng của TC_UC1.10_39 (9.1s)
  ✘  41 tests/uc-1.10-giai-the-don-vi.spec.ts:333:3 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_41 – Phương án đơn vị con mặc định là Tùy chọn B (11.7s)
  ✘  42 tests/uc-1.10-giai-the-don-vi.spec.ts:349:3 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_42 – Hai trường sai cùng lúc – chỉ báo trường đầu tiên (13.5s)
```

**Nhận xét – lỗi phát hiện**

- **Ô ngày là bộ chọn ngày của trình duyệt:** chuỗi sai định dạng `14-02-2026`, `16-01-2026` được hiểu thành ngày hợp lệ; ngày `00/…`, `32/01/2026` bị ô ngày tự sửa thành ngày khác – hệ thống giải thể đơn vị thành công thay vì báo lỗi (TC_UC1.10_05, 06, 12, 13, 14; giá trị thực của ô ngày ghi trong cột Ghi chú). `29/02/2026` bị trình duyệt chặn với thông báo tiếng Anh (TC_UC1.10_07).
- **TC_UC1.10_09:** không kiểm tra loại ký tự của Số quyết định (`#` được chấp nhận).
- **TC_UC1.10_16:** thông báo "Vui lòng chọn lý do" thay cho "Vui lòng chọn lý do giải thể".
- **TC_UC1.10_19:** danh sách đơn vị cha mới vẫn có đơn vị nút `Phòng thí nghiệm Phần mềm`.
- **TC_UC1.10_03:** "Hủy" đóng hộp thoại nhưng ở lại trang chi tiết đơn vị, không quay lại sơ đồ cơ cấu tổ chức.
- Các ca thành công (TC_UC1.10_22 – 36) đều đạt: trạng thái đơn vị, xử lý nhân sự (hợp đồng "Hết hiệu lực", "Chưa hợp đồng", "Đang chờ xét", gỡ khỏi đơn vị), lịch sử lưu đủ Số QĐ (kể cả 49, 50 ký tự), xử lý đơn vị con theo Tùy chọn A / B.
- **Ca bổ sung (TC_UC1.10_37–42):** Số quyết định có khoảng trắng ở giữa (`1250/QĐ ĐHTL`) vẫn giải thể thành công (TC_38); phương án đơn vị con **không** chọn sẵn Tùy chọn B (TC_41); Ngày hiệu lực và Số QĐ cùng trống thì báo cả hai lỗi (TC_42). Đạt: Số QĐ chỉ khoảng trắng; Tùy chọn A bị chặn khi đơn vị con còn "Trưởng bộ môn" và Tùy chọn B đối chứng giải thể thành công, bộ môn chuyển sang Khoa Kỹ thuật tài nguyên nước (TC_39, 40).
- *Dữ liệu:* hệ thống không có loại đơn vị "Viện" – `Viện Kỹ thuật biển` được dựng với loại Trung tâm.

### KIỂM THỬ TỰ ĐỘNG - USE CASE 1.12: SÁP NHẬP ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.12-sap-nhap-don-vi.spec.ts`. Trong 41 ca hộp đen đã thiết kế: **29 đạt / 12 không đạt / 0 chưa có kết quả** trong báo cáo chạy (tỷ lệ đạt 70,7%).

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.12_01 | Đơn vị đã giải thể | Đơn vị: `Trung tâm Tin học` (Giải thể) | Chức năng "Sáp nhập đơn vị" bị vô hiệu hóa; báo "Đơn vị này không còn hoạt động"; không mở biểu mẫu. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:68` |
| TC_UC1.12_02 | Đơn vị đã sáp nhập | Đơn vị: `Phòng Quản trị` (Sáp nhập) | Như TC_UC1.12_01. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:68` |
| TC_UC1.12_03 | Nhấn "Hủy" trên biểu mẫu | Bộ D | Quay lại sơ đồ cơ cấu tổ chức; `Phòng Thiết bị` vẫn "Đang hoạt động", 2 nhân sự vẫn thuộc `Phòng Thiết bị`. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:80` |
| TC_UC1.12_04 | Ngày hiệu lực để trống | Ngày hiệu lực: *(trống)* | Báo "Ngày hiệu lực không được để trống"; đánh dấu trường; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:128` |
| TC_UC1.12_05 | Ngày hiệu lực sai định dạng | Ngày hiệu lực: `14-02-2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:128` |
| TC_UC1.12_06 | Ngày hiệu lực ngày 00 (min-) | Ngày hiệu lực: `00/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:128` |
| TC_UC1.12_07 | Ngày hiệu lực 29/02/2026 (max+) | Ngày hiệu lực: `29/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:128` |
| TC_UC1.12_08 | Số quyết định để trống | Số quyết định: *(trống)* | Báo "Số quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:128` |
| TC_UC1.12_09 | Số quyết định có ký tự đặc biệt | Số quyết định: `2150/QĐ-ĐHTL@2026` | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:128` |
| TC_UC1.12_10 | Số quyết định 51 ký tự (max+) | Số quyết định: `2150/QĐ-ĐHTL-TCCB-SN-2026` + `X×26` | Báo "Số quyết định không được vượt quá 50 ký tự"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:128` |
| TC_UC1.12_11 | Ngày quyết định để trống | Ngày quyết định: *(trống)* | Báo "Ngày quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:128` |
| TC_UC1.12_12 | Ngày quyết định sai định dạng | Ngày quyết định: `16-01-2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:128` |
| TC_UC1.12_13 | Ngày quyết định ngày 00 (min-) | Ngày quyết định: `00/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:128` |
| TC_UC1.12_14 | Ngày quyết định 32/01/2026 (max+) | Ngày quyết định: `32/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:128` |
| TC_UC1.12_15 | Chưa đính kèm file quyết định | File: *(không đính kèm)* | Báo "Vui lòng đính kèm file quyết định"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:128` |
| TC_UC1.12_16 | Chưa chọn lý do | Lý do: *(chưa chọn)* | Báo "Vui lòng chọn lý do sáp nhập"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:128` |
| TC_UC1.12_17 | Đơn vị nhận để trống | Đơn vị nhận: *(trống)* | Báo "Đơn vị nhận sáp nhập không được để trống"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:128` |
| TC_UC1.12_18 | Tìm đơn vị đã giải thể trong danh sách Đơn vị nhận | Tìm: `Trung tâm Tin học` | `Trung tâm Tin học` không có trong danh sách, không chọn được. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:149` |
| TC_UC1.12_19 | Tìm đơn vị nút trong danh sách Đơn vị nhận | Tìm: `Phòng thí nghiệm Phần mềm` | `Phòng thí nghiệm Phần mềm` không có trong danh sách, không chọn được. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:149` |
| TC_UC1.12_20 | Tìm chính đơn vị cần sáp nhập trong danh sách Đơn vị nhận | Tìm: `Phòng Thiết bị` | `Phòng Thiết bị` không có trong danh sách, không chọn được. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:149` |
| TC_UC1.12_21 | Đơn vị còn nhân sự giữ chức vụ quản lý | Đơn vị: `Phòng Đào tạo` (có "Trưởng phòng") | Báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập."; dữ liệu không đổi. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:157` |
| TC_UC1.12_22 | Sáp nhập thành công – giá trị danh nghĩa | Bộ D | Báo "Sáp nhập thành công"; `Phòng Thiết bị` "Sáp nhập"; 2 nhân sự `CB2026011`, `CB2026013` chuyển sang `Phòng Hành chính`, giữ nguyên trạng thái hợp đồng và "Đang công tác"; lịch sử lưu đúng Số QĐ, Ngày QĐ, Ngày hiệu lực đã nhập. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:194` |
| TC_UC1.12_23 | Ngày hiệu lực 01/02/2026 (min) | Ngày hiệu lực: `01/02/2026` | Như TC_UC1.12_22. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:194` |
| TC_UC1.12_24 | Ngày hiệu lực 02/02/2026 (min+) | Ngày hiệu lực: `02/02/2026` | Như TC_UC1.12_22. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:194` |
| TC_UC1.12_25 | Ngày hiệu lực 27/02/2026 (max-) | Ngày hiệu lực: `27/02/2026` | Như TC_UC1.12_22. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:194` |
| TC_UC1.12_26 | Ngày hiệu lực 28/02/2026 (max) | Ngày hiệu lực: `28/02/2026` | Như TC_UC1.12_22. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:194` |
| TC_UC1.12_27 | Số quyết định 1 ký tự (min) | Số quyết định: `8` | Như TC_UC1.12_22; lịch sử lưu Số QĐ `8`. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:194` |
| TC_UC1.12_28 | Số quyết định 2 ký tự (min+) | Số quyết định: `85` | Như TC_UC1.12_22; lịch sử lưu Số QĐ `85`. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:194` |
| TC_UC1.12_29 | Số quyết định 49 ký tự (max-) | Số quyết định: `2150/QĐ-ĐHTL-TCCB-SN-2026` + `X×24` | Như TC_UC1.12_22; lịch sử lưu đủ 49 ký tự. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:194` |
| TC_UC1.12_30 | Số quyết định 50 ký tự (max) | Số quyết định: `2150/QĐ-ĐHTL-TCCB-SN-2026` + `X×25` | Như TC_UC1.12_22; lịch sử lưu đủ 50 ký tự. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:194` |
| TC_UC1.12_31 | Ngày quyết định 01/01/2026 (min) | Ngày quyết định: `01/01/2026` | Như TC_UC1.12_22. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:194` |
| TC_UC1.12_32 | Ngày quyết định 02/01/2026 (min+) | Ngày quyết định: `02/01/2026` | Như TC_UC1.12_22. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:194` |
| TC_UC1.12_33 | Ngày quyết định 30/01/2026 (max-) | Ngày quyết định: `30/01/2026` | Như TC_UC1.12_22. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:194` |
| TC_UC1.12_34 | Ngày quyết định 31/01/2026 (max) | Ngày quyết định: `31/01/2026` | Như TC_UC1.12_22. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:194` |
| TC_UC1.12_35 | Sáp nhập đơn vị có đơn vị con | Đơn vị: `Khoa Cơ khí`; Đơn vị nhận: `Khoa Điện - Điện tử`; Lý do: `Khác` | Báo "Sáp nhập thành công"; `Khoa Cơ khí` "Sáp nhập"; `Bộ môn Kỹ thuật cơ khí`, `Bộ môn Ô tô` vẫn "Đang hoạt động", hiển thị dưới `Khoa Điện - Điện tử` trên cây; nhân sự của 2 bộ môn vẫn thuộc bộ môn đó (khoa không có nhân sự trực tiếp nên không có nhân sự nào được chuyển). | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:222` |
| TC_UC1.12_36 | Tìm đơn vị con của đơn vị cần sáp nhập trong danh sách Đơn vị nhận | Đơn vị: `Khoa Cơ khí`; tìm: `Bộ môn Ô tô` | `Bộ môn Ô tô` (và `Bộ môn Kỹ thuật cơ khí`, `Khoa Cơ khí`) không có trong danh sách, không chọn được. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:252` |
| TC_UC1.12_37 | Sáp nhập đơn vị có cả nhân sự và đơn vị con | Đơn vị: `Viện Thủy điện và Năng lượng tái tạo`; Đơn vị nhận: `Khoa Điện - Điện tử`; Lý do: `Tái cơ cấu` | Báo "Sáp nhập thành công"; viện "Sáp nhập"; 2 nhân sự `CB2026021`, `CB2026022` chuyển sang `Khoa Điện - Điện tử`, giữ nguyên trạng thái hợp đồng và "Đang công tác"; `Phòng thí nghiệm Thủy lực` vẫn "Đang hoạt động", hiển thị dưới `Khoa Điện - Điện tử`; `CB2026023` vẫn thuộc `Phòng thí nghiệm Thủy lực`. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:265` |
| TC_UC1.12_38 | Số quyết định chỉ gồm khoảng trắng | Số quyết định: `   ` (3 khoảng trắng) | Báo "Số quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:128` |
| TC_UC1.12_39 | Số quyết định có khoảng trắng ở giữa | Số quyết định: `2150/QĐ ĐHTL` | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:128` |
| TC_UC1.12_40 | Số quyết định có khoảng trắng đầu/cuối được bỏ | Số quyết định: `"  85  "` (2 khoảng trắng + `85` + 2 khoảng trắng) | Như TC_UC1.12_22; lịch sử lưu Số QĐ `85` (không còn khoảng trắng đầu/cuối). | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:289` |
| TC_UC1.12_41 | Hai trường sai cùng lúc – chỉ báo trường đầu tiên | Ngày hiệu lực: *(trống)*, Đơn vị nhận: *(trống)* (các trường khác như bộ D) | Chỉ báo "Ngày hiệu lực không được để trống" (trường sai đầu tiên theo RB3); **không** báo lỗi Đơn vị nhận; Số QĐ, Ngày QĐ, File, Lý do đã nhập vẫn được giữ; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:304` |

**b) Mã kịch bản kiểm thử**

Tệp `tests/uc-1.12-sap-nhap-don-vi.spec.ts` (các hàm dùng chung – đăng nhập, khôi phục dữ liệu, so khớp thông báo, nhập ngày – nằm trong `tests/support/`, xem phần chung):

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.12: SÁP NHẬP ĐƠN VỊ TỔ CHỨC NHÂN SỰ (Nguyễn Hải Ninh)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.12_01 … TC_UC1.12_41.
import type { Page } from "@playwright/test";
import { invalidField, expect, expectMessage, isoDate, loginOk, test } from "./support/fixtures";
import {
  type StatusForm,
  fillStatusForm,
  lastEvent,
  openUnit,
  resetOrgStatusData,
  searchUnitOptions,
  staffRow,
  statusDialog,
  submitStatusForm,
  unitStatus,
} from "./support/org-status";

const TITLE = "Sáp nhập đơn vị";
const UNIT = { name: "Phòng Thiết bị", code: "PTB", staff: ["CB2026011", "CB2026013"] };
const X = (n: number) => "X".repeat(n);
const QD = "2150/QĐ-ĐHTL-TCCB-SN-2026"; // 25 ký tự
/** Bộ D – dữ liệu chuẩn. */
const D: StatusForm = {
  effectiveOn: "14/02/2026",
  decisionNo: QD,
  decisionOn: "16/01/2026",
  file: "QD_2150_SapNhap.pdf",
  reason: "Sáp nhập",
  target: "Phòng Hành chính",
};
const TARGET_PH = "Chọn đơn vị nhận sáp nhập...";

const MSG = {
  inactive: "Đơn vị này không còn hoạt động",
  effEmpty: "Ngày hiệu lực không được để trống",
  effInvalid: "Ngày hiệu lực không hợp lệ",
  noEmpty: "Số quyết định không được để trống",
  noChars: "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -",
  noLong: "Số quyết định không được vượt quá 50 ký tự",
  decEmpty: "Ngày quyết định không được để trống",
  decInvalid: "Ngày quyết định không hợp lệ",
  file: "Vui lòng đính kèm file quyết định",
  reason: "Vui lòng chọn lý do sáp nhập",
  target: "Đơn vị nhận sáp nhập không được để trống",
  manager: "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập.",
  success: "Sáp nhập thành công",
};

/** Bước 1: chọn đơn vị trên sơ đồ, chọn chức năng "Sáp nhập đơn vị". */
async function openMerge(page: Page, unitName: string) {
  await openUnit(page, unitName);
  await page.getByRole("button", { name: "Sáp nhập", exact: true }).click();
  await expect(statusDialog(page, TITLE)).toBeVisible();
}

async function expectUnchanged(code = UNIT.code, staff: readonly string[] = UNIT.staff, unit = UNIT.code) {
  expect((await unitStatus(code)).status, "đơn vị vẫn Đang hoạt động").toBe("active");
  for (const s of staff) {
    const row = await staffRow(s);
    expect(row.unit, `${s} vẫn thuộc đơn vị cũ`).toBe(unit);
    expect(row.work_status).toBe("working");
    expect(row.contracts).toBe("valid");
  }
}

test.describe("UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự", () => {
  test.beforeEach(async ({ page }) => {
    await resetOrgStatusData(); // CSDL được khôi phục về trạng thái có sẵn
    await loginOk(page, "CB001");
  });

  // ------------------------------------------------------------------ R1: đơn vị không còn hoạt động
  for (const [id, title, unit] of [
    ["TC_UC1.12_01", "Đơn vị đã giải thể", "Trung tâm Tin học"],
    ["TC_UC1.12_02", "Đơn vị đã sáp nhập", "Phòng Quản trị"],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openUnit(page, unit);
      await expect(page.getByRole("button", { name: "Sáp nhập", exact: true }), "chức năng bị vô hiệu hóa").toBeDisabled();
      await expectMessage(page, MSG.inactive);
      await expect(statusDialog(page, TITLE), "không mở biểu mẫu").toBeHidden();
    });
  }

  test("TC_UC1.12_03 – Nhấn \"Hủy\" trên biểu mẫu", async ({ page }) => {
    await openMerge(page, UNIT.name);
    await fillStatusForm(page, TITLE, D);
    await statusDialog(page, TITLE).getByRole("button", { name: "Hủy" }).click();
    await expect(statusDialog(page, TITLE)).toBeHidden();
    await expect(page, "quay lại sơ đồ cơ cấu tổ chức").toHaveURL(/\/org-units\/?$/);
    await expectUnchanged();
  });

  // ------------------------------------------------------------------ một trường sai
  const invalid: Array<[string, string, Partial<StatusForm>, string]> = [
    ["TC_UC1.12_04", "Ngày hiệu lực để trống", { effectiveOn: "" }, MSG.effEmpty],
    ["TC_UC1.12_05", "Ngày hiệu lực sai định dạng", { effectiveOn: "14-02-2026" }, MSG.effInvalid],
    ["TC_UC1.12_06", "Ngày hiệu lực ngày 00 (min-)", { effectiveOn: "00/02/2026" }, MSG.effInvalid],
    ["TC_UC1.12_07", "Ngày hiệu lực 29/02/2026 (max+)", { effectiveOn: "29/02/2026" }, MSG.effInvalid],
    ["TC_UC1.12_08", "Số quyết định để trống", { decisionNo: "" }, MSG.noEmpty],
    ["TC_UC1.12_09", "Số quyết định có ký tự đặc biệt", { decisionNo: "2150/QĐ-ĐHTL@2026" }, MSG.noChars],
    ["TC_UC1.12_10", "Số quyết định 51 ký tự (max+)", { decisionNo: QD + X(26) }, MSG.noLong],
    ["TC_UC1.12_11", "Ngày quyết định để trống", { decisionOn: "" }, MSG.decEmpty],
    ["TC_UC1.12_12", "Ngày quyết định sai định dạng", { decisionOn: "16-01-2026" }, MSG.decInvalid],
    ["TC_UC1.12_13", "Ngày quyết định ngày 00 (min-)", { decisionOn: "00/01/2026" }, MSG.decInvalid],
    ["TC_UC1.12_14", "Ngày quyết định 32/01/2026 (max+)", { decisionOn: "32/01/2026" }, MSG.decInvalid],
    ["TC_UC1.12_15", "Chưa đính kèm file quyết định", { file: null }, MSG.file],
    ["TC_UC1.12_16", "Chưa chọn lý do", { reason: null }, MSG.reason],
    ["TC_UC1.12_17", "Đơn vị nhận để trống", { target: null }, MSG.target],
    ["TC_UC1.12_38", "Số quyết định chỉ gồm khoảng trắng", { decisionNo: "   " }, MSG.noEmpty],
    ["TC_UC1.12_39", "Số quyết định có khoảng trắng ở giữa", { decisionNo: "2150/QĐ ĐHTL" }, MSG.noChars],
  ];
  for (const [id, title, change, message] of invalid) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openMerge(page, UNIT.name);
      await fillStatusForm(page, TITLE, { ...D, ...change });
      await submitStatusForm(page, TITLE);
      await expectMessage(page, message);
      if (id === "TC_UC1.12_04") {
        await expect.soft(invalidField(page, 'input[name="effectiveOn"]'), "đánh dấu trường Ngày hiệu lực").toHaveCount(1);
      }
      await expect(statusDialog(page, TITLE)).toBeVisible();
      await expectUnchanged();
    });
  }

  // ------------------------------------------------------------------ danh sách Đơn vị nhận
  const searches: Array<[string, string, string]> = [
    ["TC_UC1.12_18", "Tìm đơn vị đã giải thể trong danh sách Đơn vị nhận", "Trung tâm Tin học"],
    ["TC_UC1.12_19", "Tìm đơn vị nút trong danh sách Đơn vị nhận", "Phòng thí nghiệm Phần mềm"],
    ["TC_UC1.12_20", "Tìm chính đơn vị cần sáp nhập trong danh sách Đơn vị nhận", "Phòng Thiết bị"],
  ];
  for (const [id, title, name] of searches) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openMerge(page, UNIT.name);
      const options = await searchUnitOptions(page, TARGET_PH, name);
      expect(options, `"${name}" không có trong danh sách, không chọn được`).not.toContain(name);
    });
  }

  test("TC_UC1.12_21 – Đơn vị còn nhân sự giữ chức vụ quản lý", async ({ page }) => {
    await openMerge(page, "Phòng Đào tạo");
    await fillStatusForm(page, TITLE, D);
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.manager);
    await expectUnchanged("P_DT", ["CB2026030"], "P_DT");
  });

  // ------------------------------------------------------------------ sáp nhập thành công
  const ok: Array<[string, string, Partial<StatusForm>]> = [
    ["TC_UC1.12_22", "Sáp nhập thành công – giá trị danh nghĩa", {}],
    ["TC_UC1.12_23", "Ngày hiệu lực 01/02/2026 (min)", { effectiveOn: "01/02/2026" }],
    ["TC_UC1.12_24", "Ngày hiệu lực 02/02/2026 (min+)", { effectiveOn: "02/02/2026" }],
    ["TC_UC1.12_25", "Ngày hiệu lực 27/02/2026 (max-)", { effectiveOn: "27/02/2026" }],
    ["TC_UC1.12_26", "Ngày hiệu lực 28/02/2026 (max)", { effectiveOn: "28/02/2026" }],
    ["TC_UC1.12_27", "Số quyết định 1 ký tự (min)", { decisionNo: "8" }],
    ["TC_UC1.12_28", "Số quyết định 2 ký tự (min+)", { decisionNo: "85" }],
    ["TC_UC1.12_29", "Số quyết định 49 ký tự (max-)", { decisionNo: QD + X(24) }],
    ["TC_UC1.12_30", "Số quyết định 50 ký tự (max)", { decisionNo: QD + X(25) }],
    ["TC_UC1.12_31", "Ngày quyết định 01/01/2026 (min)", { decisionOn: "01/01/2026" }],
    ["TC_UC1.12_32", "Ngày quyết định 02/01/2026 (min+)", { decisionOn: "02/01/2026" }],
    ["TC_UC1.12_33", "Ngày quyết định 30/01/2026 (max-)", { decisionOn: "30/01/2026" }],
    ["TC_UC1.12_34", "Ngày quyết định 31/01/2026 (max)", { decisionOn: "31/01/2026" }],
  ];
  for (const [id, title, change] of ok) {
    test(`${id} – ${title}`, async ({ page }) => {
      const data = { ...D, ...change };
      await openMerge(page, UNIT.name);
      await fillStatusForm(page, TITLE, data);
      await submitStatusForm(page, TITLE);
      await expectMessage(page, MSG.success);
      await expect(statusDialog(page, TITLE)).toBeHidden();
      expect((await unitStatus(UNIT.code)).status, `"${UNIT.name}" Sáp nhập`).toBe("merged");
      for (const s of UNIT.staff) {
        const row = await staffRow(s);
        expect(row.unit, `${s} chuyển sang Phòng Hành chính`).toBe("PHC");
        expect(row.contracts, `${s} giữ nguyên trạng thái hợp đồng`).toBe("valid");
        expect(row.contract_status).toBe("valid");
        expect(row.work_status, `${s} "Đang công tác"`).toBe("working");
      }
      const ev = await lastEvent(UNIT.code, "MERGE");
      expect(ev, "có dòng lịch sử sáp nhập").not.toBeNull();
      expect(ev.decision_no).toBe(data.decisionNo);
      expect(ev.decision_on).toBe(isoDate(data.decisionOn));
      expect(ev.effective_on).toBe(isoDate(data.effectiveOn));
      expect(ev.merged_into).toBe("PHC");
    });
  }

  test("TC_UC1.12_35 – Sáp nhập đơn vị có đơn vị con", async ({ page }) => {
    await openMerge(page, "Khoa Cơ khí");
    await fillStatusForm(page, TITLE, { ...D, target: "Khoa Điện - Điện tử", reason: "Khác" });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.success);
    expect((await unitStatus("K_CK")).status, '"Khoa Cơ khí" Sáp nhập').toBe("merged");
    for (const [unit, staff] of [["BM-KTCK", "CB2026025"], ["BM-OTO", "CB2026024"]] as const) {
      const u = await unitStatus(unit);
      expect(u.status, `${unit} vẫn "Đang hoạt động"`).toBe("active");
      expect(u.parent, `${unit} hiển thị dưới Khoa Điện - Điện tử`).toBe("K_DDT");
      const s = await staffRow(staff);
      expect(s.unit, `${staff} vẫn thuộc ${unit}`).toBe(unit);
      expect(s.contracts).toBe("valid");
      expect(s.work_status).toBe("working");
    }
    await page.goto("/org-units");
    await page.getByPlaceholder("Tìm kiếm đơn vị...").fill("Bộ môn Ô tô");
    await expect(page.getByText("Khoa Điện - Điện tử", { exact: true })).toBeVisible();
    await expect(page.getByText("Bộ môn Ô tô", { exact: true })).toBeVisible();
  });

  test("TC_UC1.12_36 – Tìm đơn vị con của đơn vị cần sáp nhập trong danh sách Đơn vị nhận", async ({ page }) => {
    await openMerge(page, "Khoa Cơ khí");
    await fillStatusForm(page, TITLE, { ...D, target: null });
    for (const name of ["Bộ môn Ô tô", "Bộ môn Kỹ thuật cơ khí", "Khoa Cơ khí"]) {
      const options = await searchUnitOptions(page, TARGET_PH, name);
      expect.soft(options, `"${name}" không có trong danh sách, không chọn được`).not.toContain(name);
    }
  });

  test("TC_UC1.12_37 – Sáp nhập đơn vị có cả nhân sự và đơn vị con", async ({ page }) => {
    await openMerge(page, "Viện Thủy điện và Năng lượng tái tạo");
    await expect(statusDialog(page, TITLE).getByText("Phòng thí nghiệm Thủy lực"), "danh sách đơn vị con").toBeVisible();
    await fillStatusForm(page, TITLE, { ...D, target: "Khoa Điện - Điện tử", reason: "Tái cơ cấu" });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.success);
    expect((await unitStatus("V_TDNL")).status, "viện Sáp nhập").toBe("merged");
    for (const code of ["CB2026021", "CB2026022"]) {
      const r = await staffRow(code);
      expect(r.unit, `${code} chuyển sang Khoa Điện - Điện tử`).toBe("K_DDT");
      expect(r.contracts, `${code} giữ nguyên trạng thái hợp đồng`).toBe("valid");
      expect(r.work_status, `${code} "Đang công tác"`).toBe("working");
    }
    const u = await unitStatus("PTN-TL");
    expect(u.status, 'Phòng thí nghiệm Thủy lực vẫn "Đang hoạt động"').toBe("active");
    expect(u.parent, "hiển thị dưới Khoa Điện - Điện tử").toBe("K_DDT");
    expect((await staffRow("CB2026023")).unit, "CB2026023 vẫn thuộc Phòng thí nghiệm Thủy lực").toBe("PTN-TL");
  });

  test("TC_UC1.12_40 – Số quyết định có khoảng trắng đầu/cuối được bỏ", async ({ page }) => {
    await openMerge(page, UNIT.name);
    await fillStatusForm(page, TITLE, { ...D, decisionNo: "  85  " });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.success);
    expect((await unitStatus(UNIT.code)).status).toBe("merged");
    for (const s of UNIT.staff) expect((await staffRow(s)).unit, `${s} chuyển sang Phòng Hành chính`).toBe("PHC");
    const ev = await lastEvent(UNIT.code, "MERGE");
    expect(ev?.decision_no, "lịch sử lưu Số QĐ đã bỏ khoảng trắng").toBe("85");
  });

  test("TC_UC1.12_41 – Hai trường sai cùng lúc – chỉ báo trường đầu tiên", async ({ page }) => {
    await openMerge(page, UNIT.name);
    await fillStatusForm(page, TITLE, { ...D, effectiveOn: "", target: null });
    await submitStatusForm(page, TITLE);
    await expectMessage(page, MSG.effEmpty);
    await expect(page.getByText(MSG.target), "không báo lỗi Đơn vị nhận").toHaveCount(0);
    const dlg = statusDialog(page, TITLE);
    await expect(dlg.locator('input[name="decisionNo"]'), "giữ Số QĐ").toHaveValue(D.decisionNo);
    await expect(dlg.locator('input[name="decisionOn"]'), "giữ Ngày QĐ").toHaveValue(isoDate(D.decisionOn));
    await expect(dlg.getByText(D.file!), "giữ File").toBeVisible();
    await expect(dlg.locator('button[role="combobox"]'), "giữ Lý do").toHaveText(new RegExp(D.reason!));
    await expectUnchanged();
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.12_01 | Đạt | 3.4 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.12_02 | Đạt | 3.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.12_03 | Không đạt | 13.7 | quay lại sơ đồ cơ cấu tổ chức (Expected pattern: /\/org-units\/?$/; Received string:  "http://localhost:5173/org-units/465799c8-41f8-40fb-8fb4-c10dd594066f") |
| TC_UC1.12_04 | Đạt | 5.4 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_05 | Không đạt | 12.9 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-12-02", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_06 | Không đạt | 13.0 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-01", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_07 | Không đạt | 13.5 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." *Ghi chú:* Ngày hiệu lực = "", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_08 | Đạt | 6.4 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_09 | Không đạt | 13.0 | Không thấy thông báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_10 | Đạt | 5.9 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_11 | Đạt | 5.7 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "" |
| TC_UC1.12_12 | Không đạt | 12.9 | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-12-01" |
| TC_UC1.12_13 | Không đạt | 13.1 | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-01" |
| TC_UC1.12_14 | Không đạt | 13.0 | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-31" |
| TC_UC1.12_15 | Đạt | 5.6 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_16 | Không đạt | 13.4 | Không thấy thông báo "Vui lòng chọn lý do sáp nhập". Hệ thống hiển thị: "Vui lòng chọn lý do" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_17 | Đạt | 5.3 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_18 | Đạt | 4.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.12_19 | Không đạt | 4.4 | "Phòng thí nghiệm Phần mềm" không có trong danh sách, không chọn được (Expected value: not "Phòng thí nghiệm Phần mềm"; Received array:     ["Phòng thí nghiệm Phần mềm"]) |
| TC_UC1.12_20 | Đạt | 4.2 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.12_21 | Đạt | 6.0 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_22 | Đạt | 6.5 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_23 | Đạt | 7.6 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-01", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_24 | Đạt | 5.9 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-02", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_25 | Đạt | 6.0 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-27", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_26 | Đạt | 5.7 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-28", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_27 | Đạt | 6.1 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_28 | Đạt | 5.9 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_29 | Đạt | 5.7 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_30 | Đạt | 6.0 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_31 | Đạt | 5.9 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-01" |
| TC_UC1.12_32 | Đạt | 6.9 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-02" |
| TC_UC1.12_33 | Đạt | 9.2 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-30" |
| TC_UC1.12_34 | Đạt | 7.3 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-31" |
| TC_UC1.12_35 | Đạt | 7.5 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_36 | Đạt | 8.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.12_37 | Đạt | 6.3 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_38 | Đạt | 5.7 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_39 | Không đạt | 12.7 | Không thấy thông báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_40 | Đạt | 6.4 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_41 | Không đạt | 13.0 | không báo lỗi Đơn vị nhận (Expected: 0; Received: 1) *Ghi chú:* Ngày hiệu lực = "", Ngày quyết định = "2026-01-16" |

**d) Các ca không đạt – đối chiếu mong đợi và thực tế** (12 ca)

| Mã ca | Kết quả mong đợi (bảng hộp đen) | Kết quả thực tế (hệ thống) |
| :--- | :--- | :--- |
| TC_UC1.12_03 | Quay lại sơ đồ cơ cấu tổ chức; `Phòng Thiết bị` vẫn "Đang hoạt động", 2 nhân sự vẫn thuộc `Phòng Thiết bị`. | quay lại sơ đồ cơ cấu tổ chức (Expected pattern: /\/org-units\/?$/; Received string:  "http://localhost:5173/org-units/465799c8-41f8-40fb-8fb4-c10dd594066f") |
| TC_UC1.12_05 | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" |
| TC_UC1.12_06 | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" |
| TC_UC1.12_07 | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.12_09 | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". Hệ thống hiển thị: "Sáp nhập thành công" |
| TC_UC1.12_12 | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" |
| TC_UC1.12_13 | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" |
| TC_UC1.12_14 | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" |
| TC_UC1.12_16 | Báo "Vui lòng chọn lý do sáp nhập"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Vui lòng chọn lý do sáp nhập". Hệ thống hiển thị: "Vui lòng chọn lý do" |
| TC_UC1.12_19 | `Phòng thí nghiệm Phần mềm` không có trong danh sách, không chọn được. | "Phòng thí nghiệm Phần mềm" không có trong danh sách, không chọn được (Expected value: not "Phòng thí nghiệm Phần mềm"; Received array:     ["Phòng thí nghiệm Phần mềm"]) |
| TC_UC1.12_39 | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". | Không thấy thông báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". Hệ thống hiển thị: "Sáp nhập thành công" |
| TC_UC1.12_41 | Chỉ báo "Ngày hiệu lực không được để trống" (trường sai đầu tiên theo RB3); **không** báo lỗi Đơn vị nhận; Số QĐ, Ngày QĐ, File, Lý do đã nhập vẫn được giữ; đơn vị vẫn "Đang hoạt động". | không báo lỗi Đơn vị nhận (Expected: 0; Received: 1) |

*Trích đầu ra của reporter `list` trong lần chạy toàn bộ `npx playwright test` (các dòng của `tests/uc-1.12-sap-nhap-don-vi.spec.ts`; ✓ = đạt, ✘ = không đạt):*

```text
  ✓  43 tests/uc-1.12-sap-nhap-don-vi.spec.ts:68:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_01 – Đơn vị đã giải thể (3.4s)
  ✓  44 tests/uc-1.12-sap-nhap-don-vi.spec.ts:68:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_02 – Đơn vị đã sáp nhập (3.2s)
  ✘  45 tests/uc-1.12-sap-nhap-don-vi.spec.ts:80:3 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_03 – Nhấn "Hủy" trên biểu mẫu (13.7s)
  ✓  46 tests/uc-1.12-sap-nhap-don-vi.spec.ts:128:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_04 – Ngày hiệu lực để trống (5.4s)
  ✘  47 tests/uc-1.12-sap-nhap-don-vi.spec.ts:128:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_05 – Ngày hiệu lực sai định dạng (12.9s)
  ✘  48 tests/uc-1.12-sap-nhap-don-vi.spec.ts:128:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_06 – Ngày hiệu lực ngày 00 (min-) (13.0s)
  ✘  49 tests/uc-1.12-sap-nhap-don-vi.spec.ts:128:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_07 – Ngày hiệu lực 29/02/2026 (max+) (13.5s)
  ✓  50 tests/uc-1.12-sap-nhap-don-vi.spec.ts:128:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_08 – Số quyết định để trống (6.4s)
  ✘  51 tests/uc-1.12-sap-nhap-don-vi.spec.ts:128:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_09 – Số quyết định có ký tự đặc biệt (13.0s)
  ✓  52 tests/uc-1.12-sap-nhap-don-vi.spec.ts:128:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_10 – Số quyết định 51 ký tự (max+) (5.9s)
  ✓  53 tests/uc-1.12-sap-nhap-don-vi.spec.ts:128:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_11 – Ngày quyết định để trống (5.7s)
  ✘  54 tests/uc-1.12-sap-nhap-don-vi.spec.ts:128:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_12 – Ngày quyết định sai định dạng (12.9s)
  ✘  55 tests/uc-1.12-sap-nhap-don-vi.spec.ts:128:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_13 – Ngày quyết định ngày 00 (min-) (13.1s)
  ✘  56 tests/uc-1.12-sap-nhap-don-vi.spec.ts:128:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_14 – Ngày quyết định 32/01/2026 (max+) (13.0s)
  ✓  57 tests/uc-1.12-sap-nhap-don-vi.spec.ts:128:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_15 – Chưa đính kèm file quyết định (5.6s)
  ✘  58 tests/uc-1.12-sap-nhap-don-vi.spec.ts:128:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_16 – Chưa chọn lý do (13.4s)
  ✓  59 tests/uc-1.12-sap-nhap-don-vi.spec.ts:128:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_17 – Đơn vị nhận để trống (5.3s)
  ✓  60 tests/uc-1.12-sap-nhap-don-vi.spec.ts:128:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_38 – Số quyết định chỉ gồm khoảng trắng (5.7s)
  ✘  61 tests/uc-1.12-sap-nhap-don-vi.spec.ts:128:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_39 – Số quyết định có khoảng trắng ở giữa (12.7s)
  ✓  62 tests/uc-1.12-sap-nhap-don-vi.spec.ts:149:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_18 – Tìm đơn vị đã giải thể trong danh sách Đơn vị nhận (4.3s)
  ✘  63 tests/uc-1.12-sap-nhap-don-vi.spec.ts:149:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_19 – Tìm đơn vị nút trong danh sách Đơn vị nhận (4.4s)
  ✓  64 tests/uc-1.12-sap-nhap-don-vi.spec.ts:149:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_20 – Tìm chính đơn vị cần sáp nhập trong danh sách Đơn vị nhận (4.2s)
  ✓  65 tests/uc-1.12-sap-nhap-don-vi.spec.ts:157:3 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_21 – Đơn vị còn nhân sự giữ chức vụ quản lý (6.0s)
  ✓  66 tests/uc-1.12-sap-nhap-don-vi.spec.ts:194:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_22 – Sáp nhập thành công – giá trị danh nghĩa (6.5s)
  ✓  67 tests/uc-1.12-sap-nhap-don-vi.spec.ts:194:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_23 – Ngày hiệu lực 01/02/2026 (min) (7.6s)
  ✓  68 tests/uc-1.12-sap-nhap-don-vi.spec.ts:194:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_24 – Ngày hiệu lực 02/02/2026 (min+) (5.9s)
  ✓  69 tests/uc-1.12-sap-nhap-don-vi.spec.ts:194:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_25 – Ngày hiệu lực 27/02/2026 (max-) (6.0s)
  ✓  70 tests/uc-1.12-sap-nhap-don-vi.spec.ts:194:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_26 – Ngày hiệu lực 28/02/2026 (max) (5.7s)
  ✓  71 tests/uc-1.12-sap-nhap-don-vi.spec.ts:194:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_27 – Số quyết định 1 ký tự (min) (6.1s)
  ✓  72 tests/uc-1.12-sap-nhap-don-vi.spec.ts:194:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_28 – Số quyết định 2 ký tự (min+) (5.9s)
  ✓  73 tests/uc-1.12-sap-nhap-don-vi.spec.ts:194:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_29 – Số quyết định 49 ký tự (max-) (5.7s)
  ✓  74 tests/uc-1.12-sap-nhap-don-vi.spec.ts:194:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_30 – Số quyết định 50 ký tự (max) (6.0s)
  ✓  75 tests/uc-1.12-sap-nhap-don-vi.spec.ts:194:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_31 – Ngày quyết định 01/01/2026 (min) (5.9s)
  ✓  76 tests/uc-1.12-sap-nhap-don-vi.spec.ts:194:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_32 – Ngày quyết định 02/01/2026 (min+) (6.9s)
  ✓  77 tests/uc-1.12-sap-nhap-don-vi.spec.ts:194:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_33 – Ngày quyết định 30/01/2026 (max-) (9.2s)
  ✓  78 tests/uc-1.12-sap-nhap-don-vi.spec.ts:194:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_34 – Ngày quyết định 31/01/2026 (max) (7.3s)
  ✓  79 tests/uc-1.12-sap-nhap-don-vi.spec.ts:222:3 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_35 – Sáp nhập đơn vị có đơn vị con (7.5s)
  ✓  80 tests/uc-1.12-sap-nhap-don-vi.spec.ts:252:3 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_36 – Tìm đơn vị con của đơn vị cần sáp nhập trong danh sách Đơn vị nhận (8.0s)
  ✓  81 tests/uc-1.12-sap-nhap-don-vi.spec.ts:265:3 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_37 – Sáp nhập đơn vị có cả nhân sự và đơn vị con (6.3s)
  ✓  82 tests/uc-1.12-sap-nhap-don-vi.spec.ts:289:3 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_40 – Số quyết định có khoảng trắng đầu/cuối được bỏ (6.4s)
  ✘  83 tests/uc-1.12-sap-nhap-don-vi.spec.ts:304:3 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_41 – Hai trường sai cùng lúc – chỉ báo trường đầu tiên (13.0s)
```

**Nhận xét – lỗi phát hiện**

- Cùng hộp thoại với UC 1.10 nên có cùng nhóm lỗi: ô ngày (TC_UC1.12_05, 06, 07, 12, 13, 14), Số quyết định có ký tự đặc biệt được chấp nhận (TC_UC1.12_09), thông báo "Vui lòng chọn lý do" thay cho "Vui lòng chọn lý do sáp nhập" (TC_UC1.12_16), danh sách Đơn vị nhận có đơn vị nút (TC_UC1.12_19), "Hủy" không quay lại sơ đồ (TC_UC1.12_03).
- Các ca thành công đều đạt: đơn vị "Sáp nhập", nhân sự chuyển sang đơn vị nhận và giữ nguyên trạng thái, đơn vị con chuyển về đơn vị nhận (TC_UC1.12_35), lịch sử lưu đúng.
- **Ca bổ sung (TC_UC1.12_36–41):** đơn vị con của chính đơn vị cần sáp nhập không có trong danh sách Đơn vị nhận (TC_36, đạt); sáp nhập viện có cả nhân sự và đơn vị con chuyển đúng nhân sự và Phòng thí nghiệm Thủy lực (TC_37, đạt); Số QĐ `"  85  "` lưu `85` (TC_40, đạt). Không đạt: Số QĐ có khoảng trắng ở giữa vẫn sáp nhập (TC_39); hai trường sai cùng lúc báo cả hai lỗi (TC_41).
- *Dữ liệu:* bảng hộp đen dùng `CB2026023` cho Phòng thí nghiệm Thủy lực, nên nhân sự Bộ môn Kỹ thuật cơ khí của TC_UC1.12_35 dùng mã `CB2026025`.
