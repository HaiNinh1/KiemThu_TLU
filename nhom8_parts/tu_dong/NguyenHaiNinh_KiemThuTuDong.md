**Nguyễn Hải Ninh – 2351170609**

**Phân hệ: Cơ cấu Tổ chức, Bổ nhiệm & Bãi nhiệm**

**Kiểm thử tự động (Automation testing – Playwright)**

### KIỂM THỬ TỰ ĐỘNG - USE CASE 1.8: TẠO MỚI ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.8-tao-don-vi.spec.ts` – 28 ca kiểm thử hộp đen, mỗi ca một `test(...)` mang đúng mã ca. Kết quả chạy thực tế: **10 đạt / 18 không đạt**.

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.8_01 | Đơn vị cha đã giải thể | Đơn vị cha: `Trung tâm Tin học` (Giải thể) | Báo "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập."; không mở biểu mẫu. | `tests/uc-1.8-tao-don-vi.spec.ts:109` |
| TC_UC1.8_02 | Đơn vị cha đã sáp nhập | Đơn vị cha: `Phòng Quản trị` (Sáp nhập) | Như TC_UC1.8_01. | `tests/uc-1.8-tao-don-vi.spec.ts:109` |
| TC_UC1.8_03 | Đơn vị cha là đơn vị nút | Đơn vị cha: `Phòng thí nghiệm Phần mềm` (đơn vị nút) | Nút "Thêm mới đơn vị" bị vô hiệu hóa; báo "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." | `tests/uc-1.8-tao-don-vi.spec.ts:117` |
| TC_UC1.8_04 | Tên để trống | Tên: *(trống)* | Báo "Tên đơn vị không được để trống"; đánh dấu trường Tên; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:153` |
| TC_UC1.8_05 | Tên có ký tự đặc biệt | Tên: `Khoa Kinh tế @HN` | Báo "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng"; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:153` |
| TC_UC1.8_06 | Tên dài 256 ký tự (max+) | Tên: `B×256` | Báo "Tên đơn vị không được vượt quá 255 ký tự"; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:153` |
| TC_UC1.8_07 | Mã để trống | Mã: *(trống)* | Báo "Mã đơn vị không được để trống"; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:153` |
| TC_UC1.8_08 | Mã có chữ thường, khoảng trắng | Mã: `kt 01` | Báo "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -"; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:153` |
| TC_UC1.8_09 | Mã dài 51 ký tự (max+) | Mã: `M×51` | Báo "Mã đơn vị không được vượt quá 50 ký tự"; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:153` |
| TC_UC1.8_10 | Chưa chọn loại đơn vị | Loại: *(chưa chọn)* | Báo "Vui lòng chọn loại đơn vị"; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:153` |
| TC_UC1.8_11 | Ngày thành lập không có thật | Ngày thành lập: `31/02/2020` | Báo "Ngày thành lập không hợp lệ"; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:153` |
| TC_UC1.8_12 | Ngày thành lập sau hôm nay (max+) | Ngày thành lập: `26/10/2026` (hôm nay `25/10/2026`) | Báo "Ngày thành lập không được sau ngày hiện tại"; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:153` |
| TC_UC1.8_13 | Email sai định dạng | Email: `luat.tlu.edu.vn` | Báo "Email không hợp lệ"; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:153` |
| TC_UC1.8_14 | Số điện thoại có ký tự không phải số | SĐT: `0243-852202` | Báo "Số điện thoại chỉ được nhập số"; không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:153` |
| TC_UC1.8_15 | Mã đã tồn tại | Mã: `CNTT` (Tên giữ `Khoa Kinh tế` của dữ liệu chuẩn) | Báo "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác."; quay lại biểu mẫu, không tạo đơn vị. | `tests/uc-1.8-tao-don-vi.spec.ts:175` |
| TC_UC1.8_16 | Hủy ở hộp xác nhận | Dữ liệu chuẩn | Quay lại cây tổ chức; không có đơn vị `KT`. | `tests/uc-1.8-tao-don-vi.spec.ts:200` |
| TC_UC1.8_17 | Tạo thành công – giá trị danh nghĩa | Tên: `B×128`, Mã: `TT-DAO-TAO-QUOC-TE-HN-001` (25 ký tự), các trường khác như dữ liệu chuẩn | Báo "Thêm mới đơn vị thành công"; đơn vị "Đang hoạt động" hiện dưới `Trường Đại học Thủy Lợi`; Tên, Mã lưu đủ độ dài; ghi lịch sử thay đổi. | `tests/uc-1.8-tao-don-vi.spec.ts:262` |
| TC_UC1.8_18 | Tên 1 ký tự (min) | Tên: `Q`, Mã: `TT-DAO-TAO-QUOC-TE-HN-002` | Như TC_UC1.8_17. | `tests/uc-1.8-tao-don-vi.spec.ts:262` |
| TC_UC1.8_19 | Tên 2 ký tự (min+) | Tên: `QT`, Mã: `TT-DAO-TAO-QUOC-TE-HN-003` | Như TC_UC1.8_17. | `tests/uc-1.8-tao-don-vi.spec.ts:262` |
| TC_UC1.8_20 | Tên 254 ký tự (max-) | Tên: `B×254`, Mã: `TT-DAO-TAO-QUOC-TE-HN-004` | Như TC_UC1.8_17. | `tests/uc-1.8-tao-don-vi.spec.ts:262` |
| TC_UC1.8_21 | Tên 255 ký tự (max) | Tên: `B×255`, Mã: `TT-DAO-TAO-QUOC-TE-HN-005` | Như TC_UC1.8_17. | `tests/uc-1.8-tao-don-vi.spec.ts:262` |
| TC_UC1.8_22 | Mã 1 ký tự (min) | Tên: `B×128`, Mã: `Q` | Như TC_UC1.8_17. | `tests/uc-1.8-tao-don-vi.spec.ts:262` |
| TC_UC1.8_23 | Mã 2 ký tự (min+) | Tên: `B×128`, Mã: `QT` | Như TC_UC1.8_17. | `tests/uc-1.8-tao-don-vi.spec.ts:262` |
| TC_UC1.8_24 | Mã 49 ký tự (max-) | Tên: `B×128`, Mã: `M×49` | Như TC_UC1.8_17. | `tests/uc-1.8-tao-don-vi.spec.ts:262` |
| TC_UC1.8_25 | Mã 50 ký tự (max) | Tên: `B×128`, Mã: `M×50` | Như TC_UC1.8_17. | `tests/uc-1.8-tao-don-vi.spec.ts:262` |
| TC_UC1.8_26 | Ngày thành lập hôm qua (max-) | Tên: `B×128`, Mã: `TT-DAO-TAO-QUOC-TE-HN-006`, Ngày thành lập: `24/10/2026` (Loại `Khoa` và các trường khác như dữ liệu chuẩn) | Như TC_UC1.8_17. | `tests/uc-1.8-tao-don-vi.spec.ts:262` |
| TC_UC1.8_27 | Ngày thành lập hôm nay (max) | Tên: `B×128`, Mã: `TT-DAO-TAO-QUOC-TE-HN-007`, Ngày thành lập: `25/10/2026` (Loại `Khoa` và các trường khác như dữ liệu chuẩn) | Như TC_UC1.8_17. | `tests/uc-1.8-tao-don-vi.spec.ts:262` |
| TC_UC1.8_28 | Chỉ nhập trường bắt buộc, đánh dấu đơn vị nút | Tên: `Phòng thí nghiệm Mạng`, Mã: `PTN-MANG`, Loại: `Phòng thí nghiệm`, Đơn vị nút: Có | Lưu thành công; đơn vị hiện dưới `Khoa CNTT`, được đánh dấu đơn vị nút (về sau nút "Thêm mới đơn vị" của đơn vị này bị vô hiệu hóa). | `tests/uc-1.8-tao-don-vi.spec.ts:262` |

**b) Mã kịch bản kiểm thử**

Tệp `tests/uc-1.8-tao-don-vi.spec.ts` (các hàm dùng chung – đăng nhập, khôi phục dữ liệu, so khớp thông báo, nhập ngày – nằm trong `tests/support/`, xem phần chung):

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.8: TẠO MỚI ĐƠN VỊ TỔ CHỨC NHÂN SỰ (Nguyễn Hải Ninh)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.8_01 … TC_UC1.8_28.
import type { Page } from "@playwright/test";
import { sql } from "./support/db";
import { expect, expectMessage, expectMessageSoft, isoDate, loginOk, pressButton, test, typeDate } from "./support/fixtures";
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
  "Q", "QT", M(49), M(50), "PTN-MANG",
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
    ],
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
      expect(row.unit_name).toBe(data.name);
      expect(row.unit_code).toBe(data.code);
      expect(row.founded_on).toBe(data.founded ? isoDate(data.founded) : null);
      expect(row.is_leaf_confirmed).toBe(data.leaf);
      expect(row.history, "ghi lịch sử thay đổi").toBeGreaterThanOrEqual(1);
      await expect(nodeRow(page, data.name).first()).toBeVisible();
      if (data.leaf) {
        // Về sau nút "Thêm mới đơn vị" của đơn vị này bị vô hiệu hóa
        await expect(addChildBtn(page, data.name)).toBeDisabled();
      }
    });
  }
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.8_01 | Đạt | 2.4 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.8_02 | Đạt | 2.3 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.8_03 | Đạt | 2.7 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.8_04 | Đạt | 4.2 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.8_05 | Không đạt | 11.6 | Không thấy thông báo "Tên đơn vị chỉ được chứa chữ cái, chữ số và khoảng trắng". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_06 | Đạt | 4.5 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.8_07 | Đạt | 4.8 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.8_08 | Không đạt | 11.6 | Không thấy thông báo "Mã đơn vị chỉ gồm chữ in hoa, chữ số và dấu -". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_09 | Đạt | 4.5 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.8_10 | Không đạt | 18.2 | Loại đơn vị ban đầu chưa được chọn (Expected pattern: /Chọn loại đơn vị/; Received string:  "Khoa") • Không thấy thông báo "Vui lòng chọn loại đơn vị". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_11 | Không đạt | 11.8 | Không thấy thông báo "Ngày thành lập không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.8_12 | Không đạt | 11.6 | Không thấy thông báo "Ngày thành lập không được sau ngày hiện tại". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.8_13 | Đạt | 4.3 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.8_14 | Đạt | 4.2 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.8_15 | Không đạt | 11.8 | báo mã trùng trước khi hỏi xác nhận (Expected: hidden; Received: visible) |
| TC_UC1.8_16 | Không đạt | 11.8 | quay lại cây tổ chức (Expected: hidden; Received: visible) |
| TC_UC1.8_17 | Không đạt | 12.4 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_18 | Không đạt | 12.5 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_19 | Không đạt | 12.4 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) |
| TC_UC1.8_20 | Không đạt | 12.3 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_21 | Không đạt | 13.0 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_22 | Không đạt | 13.0 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_23 | Không đạt | 12.5 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_24 | Không đạt | 13.2 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_25 | Không đạt | 12.9 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_26 | Không đạt | 12.6 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_27 | Không đạt | 12.2 | Không thấy thông báo "Thêm mới đơn vị thành công"; hệ thống hiển thị (Expected value: "Thêm mới đơn vị thành công"; Received array: ["Thêm đơn vị thành công"]) *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.8_28 | Đạt | 4.2 | Hệ thống cho kết quả đúng như mong đợi. |

*Trích đầu ra của reporter `list` (`npx playwright test tests/uc-1.8-tao-don-vi.spec.ts`):*

```text
  ✓  266 tests\uc-1.8-tao-don-vi.spec.ts:109:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_01 – Đơn vị cha đã giải thể (2.4s)
  ✓  267 tests\uc-1.8-tao-don-vi.spec.ts:109:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_02 – Đơn vị cha đã sáp nhập (2.3s)
  ✓  268 tests\uc-1.8-tao-don-vi.spec.ts:117:3 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_03 – Đơn vị cha là đơn vị nút (2.7s)
  ✓  269 tests\uc-1.8-tao-don-vi.spec.ts:153:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_04 – Tên để trống (4.2s)
  ✘  270 tests\uc-1.8-tao-don-vi.spec.ts:153:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_05 – Tên có ký tự đặc biệt (11.6s)
  ✓  271 tests\uc-1.8-tao-don-vi.spec.ts:153:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_06 – Tên dài 256 ký tự (max+) (4.5s)
  ✓  272 tests\uc-1.8-tao-don-vi.spec.ts:153:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_07 – Mã để trống (4.8s)
  ✘  273 tests\uc-1.8-tao-don-vi.spec.ts:153:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_08 – Mã có chữ thường, khoảng trắng (11.6s)
  ✓  274 tests\uc-1.8-tao-don-vi.spec.ts:153:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_09 – Mã dài 51 ký tự (max+) (4.5s)
  ✘  275 tests\uc-1.8-tao-don-vi.spec.ts:153:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_10 – Chưa chọn loại đơn vị (18.2s)
  ✘  276 tests\uc-1.8-tao-don-vi.spec.ts:153:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_11 – Ngày thành lập không có thật (11.8s)
  ✘  277 tests\uc-1.8-tao-don-vi.spec.ts:153:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_12 – Ngày thành lập sau hôm nay (max+) (11.6s)
  ✓  278 tests\uc-1.8-tao-don-vi.spec.ts:153:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_13 – Email sai định dạng (4.3s)
  ✓  279 tests\uc-1.8-tao-don-vi.spec.ts:153:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_14 – Số điện thoại có ký tự không phải số (4.2s)
  ✘  280 tests\uc-1.8-tao-don-vi.spec.ts:175:3 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_15 – Mã đã tồn tại (11.8s)
  ✘  281 tests\uc-1.8-tao-don-vi.spec.ts:200:3 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_16 – Hủy ở hộp xác nhận (11.8s)
  ✘  282 tests\uc-1.8-tao-don-vi.spec.ts:262:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_17 – Tạo thành công – giá trị danh nghĩa (12.4s)
  ✘  283 tests\uc-1.8-tao-don-vi.spec.ts:262:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_18 – Tên 1 ký tự (min) (12.5s)
  ✘  284 tests\uc-1.8-tao-don-vi.spec.ts:262:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_19 – Tên 2 ký tự (min+) (12.4s)
  ✘  285 tests\uc-1.8-tao-don-vi.spec.ts:262:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_20 – Tên 254 ký tự (max-) (12.3s)
  ✘  286 tests\uc-1.8-tao-don-vi.spec.ts:262:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_21 – Tên 255 ký tự (max) (13.0s)
  ✘  287 tests\uc-1.8-tao-don-vi.spec.ts:262:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_22 – Mã 1 ký tự (min) (13.0s)
  ✘  288 tests\uc-1.8-tao-don-vi.spec.ts:262:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_23 – Mã 2 ký tự (min+) (12.5s)
  ✘  289 tests\uc-1.8-tao-don-vi.spec.ts:262:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_24 – Mã 49 ký tự (max-) (13.2s)
  ✘  290 tests\uc-1.8-tao-don-vi.spec.ts:262:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_25 – Mã 50 ký tự (max) (12.9s)
  ✘  291 tests\uc-1.8-tao-don-vi.spec.ts:262:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_26 – Ngày thành lập hôm qua (max-) (12.6s)
  ✘  292 tests\uc-1.8-tao-don-vi.spec.ts:262:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_27 – Ngày thành lập hôm nay (max) (12.2s)
  ✓  293 tests\uc-1.8-tao-don-vi.spec.ts:262:5 › UC 1.8 – Tạo mới đơn vị tổ chức nhân sự › TC_UC1.8_28 – Chỉ nhập trường bắt buộc, đánh dấu đơn vị nút (4.2s)
  10 passed, 18 failed
```

**Nhận xét – lỗi phát hiện**

- **Không kiểm tra loại ký tự:** Tên có `@` (TC_UC1.8_05) và Mã có chữ thường, khoảng trắng (TC_UC1.8_08) được chấp nhận, đi thẳng tới hộp xác nhận.
- **TC_UC1.8_10:** Loại đơn vị mặc định là "Khoa", người dùng không thể để trống nên không bao giờ có "Vui lòng chọn loại đơn vị".
- **Ngày thành lập:** ngày không có thật bị chính ô chọn ngày của trình duyệt chặn (thông báo tiếng Anh); ngày sau hôm nay được chấp nhận (không có ràng buộc `≤ hôm nay`).
- **TC_UC1.8_15:** mã trùng chỉ được báo sau khi người dùng đã xác nhận lưu (đặc tả: kiểm tra trước khi hỏi xác nhận); thông báo và dữ liệu đúng.
- **TC_UC1.8_16:** chọn "Hủy" ở hộp xác nhận chỉ đóng hộp xác nhận, biểu mẫu vẫn mở – không "quay lại cây tổ chức".
- **Các ca thành công (TC_UC1.8_17 – 27):** dữ liệu lưu đúng hết (đơn vị "Đang hoạt động", đúng đơn vị cha, Tên / Mã đủ độ dài biên, ngày thành lập, lịch sử) nhưng thông báo là "Thêm đơn vị thành công" thay cho "Thêm mới đơn vị thành công". TC_UC1.8_28 (đặc tả chỉ ghi "Lưu thành công") đạt.
- Ghi chú giao diện: với Tên dài liền không dấu cách (B×128 trở lên) hộp xác nhận bị kéo rộng, nút "Xác nhận" nằm ngoài màn hình; kịch bản chọn nút bằng bàn phím.

### KIỂM THỬ TỰ ĐỘNG - USE CASE 1.10: GIẢI THỂ ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.10-giai-the-don-vi.spec.ts` – 36 ca kiểm thử hộp đen, mỗi ca một `test(...)` mang đúng mã ca. Kết quả chạy thực tế: **26 đạt / 10 không đạt**.

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.10_01 | Đơn vị đã giải thể | Đơn vị: `Trung tâm Tin học` (Giải thể) | Chức năng "Giải thể đơn vị" bị vô hiệu hóa; báo "Đơn vị này không còn hoạt động"; không mở biểu mẫu. | `tests/uc-1.10-giai-the-don-vi.spec.ts:77` |
| TC_UC1.10_02 | Đơn vị đã sáp nhập | Đơn vị: `Phòng Quản trị` (Sáp nhập) | Như TC_UC1.10_01. | `tests/uc-1.10-giai-the-don-vi.spec.ts:77` |
| TC_UC1.10_03 | Nhấn "Hủy" trên biểu mẫu | Bộ D | Quay lại sơ đồ cơ cấu tổ chức; `Bộ môn Tin học ứng dụng` vẫn "Đang hoạt động", nhân sự không đổi. | `tests/uc-1.10-giai-the-don-vi.spec.ts:89` |
| TC_UC1.10_04 | Ngày hiệu lực để trống | Ngày hiệu lực: *(trống)* | Báo "Ngày hiệu lực không được để trống"; đánh dấu trường; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:131` |
| TC_UC1.10_05 | Ngày hiệu lực sai định dạng | Ngày hiệu lực: `14-02-2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:131` |
| TC_UC1.10_06 | Ngày hiệu lực ngày 00 (min-) | Ngày hiệu lực: `00/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:131` |
| TC_UC1.10_07 | Ngày hiệu lực 29/02/2026 (max+) | Ngày hiệu lực: `29/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:131` |
| TC_UC1.10_08 | Số quyết định để trống | Số quyết định: *(trống)* | Báo "Số quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:131` |
| TC_UC1.10_09 | Số quyết định có ký tự đặc biệt | Số quyết định: `1250/QĐ-ĐHTL#2026` | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:131` |
| TC_UC1.10_10 | Số quyết định 51 ký tự (max+) | Số quyết định: `1250/QĐ-ĐHTL-TCCB-GT-2026` + `X×26` | Báo "Số quyết định không được vượt quá 50 ký tự"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:131` |
| TC_UC1.10_11 | Ngày quyết định để trống | Ngày quyết định: *(trống)* | Báo "Ngày quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:131` |
| TC_UC1.10_12 | Ngày quyết định sai định dạng | Ngày quyết định: `16-01-2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:131` |
| TC_UC1.10_13 | Ngày quyết định ngày 00 (min-) | Ngày quyết định: `00/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:131` |
| TC_UC1.10_14 | Ngày quyết định 32/01/2026 (max+) | Ngày quyết định: `32/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:131` |
| TC_UC1.10_15 | Chưa đính kèm file quyết định | File: *(không đính kèm)* | Báo "Vui lòng đính kèm file quyết định"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:131` |
| TC_UC1.10_16 | Chưa chọn lý do | Lý do: *(chưa chọn)* | Báo "Vui lòng chọn lý do giải thể"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:131` |
| TC_UC1.10_17 | Tùy chọn B nhưng chưa chọn đơn vị cha mới | Đơn vị: `Khoa Môi trường`; Phương án: `Tùy chọn B`; Đơn vị cha mới: *(trống)* | Báo "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."; `Khoa Môi trường` và 2 bộ môn vẫn "Đang hoạt động". | `tests/uc-1.10-giai-the-don-vi.spec.ts:145` |
| TC_UC1.10_18 | Tìm đơn vị đã giải thể trong danh sách đơn vị cha mới | Đơn vị: `Khoa Môi trường`, `Tùy chọn B`; tìm: `Trung tâm Tin học` | `Trung tâm Tin học` không có trong danh sách, không chọn được. | `tests/uc-1.10-giai-the-don-vi.spec.ts:163` |
| TC_UC1.10_19 | Tìm đơn vị nút trong danh sách đơn vị cha mới | Tìm: `Phòng thí nghiệm Phần mềm` | `Phòng thí nghiệm Phần mềm` không có trong danh sách, không chọn được. | `tests/uc-1.10-giai-the-don-vi.spec.ts:163` |
| TC_UC1.10_20 | Tìm chính đơn vị cần giải thể trong danh sách đơn vị cha mới | Tìm: `Khoa Môi trường` | `Khoa Môi trường` (và 2 bộ môn trực thuộc) không có trong danh sách, không chọn được. | `tests/uc-1.10-giai-the-don-vi.spec.ts:163` |
| TC_UC1.10_21 | Đơn vị còn nhân sự giữ chức vụ quản lý | Đơn vị: `Khoa Lý luận chính trị` (có "Trưởng khoa") | Báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể."; đơn vị và nhân sự không đổi. | `tests/uc-1.10-giai-the-don-vi.spec.ts:174` |
| TC_UC1.10_22 | Giải thể thành công – giá trị danh nghĩa | Bộ D | Báo "Giải thể thành công"; `Bộ môn Tin học ứng dụng` "Giải thể"; 2 nhân sự: hợp đồng "Hết hiệu lực", "Chưa hợp đồng", "Đang chờ xét", mất liên kết đơn vị công tác; lịch sử lưu đúng Số QĐ, Ngày QĐ, Ngày hiệu lực đã nhập. | `tests/uc-1.10-giai-the-don-vi.spec.ts:211` |
| TC_UC1.10_23 | Ngày hiệu lực 01/02/2026 (min) | Ngày hiệu lực: `01/02/2026` | Như TC_UC1.10_22. | `tests/uc-1.10-giai-the-don-vi.spec.ts:211` |
| TC_UC1.10_24 | Ngày hiệu lực 02/02/2026 (min+) | Ngày hiệu lực: `02/02/2026` | Như TC_UC1.10_22. | `tests/uc-1.10-giai-the-don-vi.spec.ts:211` |
| TC_UC1.10_25 | Ngày hiệu lực 27/02/2026 (max-) | Ngày hiệu lực: `27/02/2026` | Như TC_UC1.10_22. | `tests/uc-1.10-giai-the-don-vi.spec.ts:211` |
| TC_UC1.10_26 | Ngày hiệu lực 28/02/2026 (max) | Ngày hiệu lực: `28/02/2026` | Như TC_UC1.10_22. | `tests/uc-1.10-giai-the-don-vi.spec.ts:211` |
| TC_UC1.10_27 | Số quyết định 1 ký tự (min) | Số quyết định: `7` | Như TC_UC1.10_22; lịch sử lưu Số QĐ `7`. | `tests/uc-1.10-giai-the-don-vi.spec.ts:211` |
| TC_UC1.10_28 | Số quyết định 2 ký tự (min+) | Số quyết định: `75` | Như TC_UC1.10_22; lịch sử lưu Số QĐ `75`. | `tests/uc-1.10-giai-the-don-vi.spec.ts:211` |
| TC_UC1.10_29 | Số quyết định 49 ký tự (max-) | Số quyết định: `1250/QĐ-ĐHTL-TCCB-GT-2026` + `X×24` | Như TC_UC1.10_22; lịch sử lưu đủ 49 ký tự. | `tests/uc-1.10-giai-the-don-vi.spec.ts:211` |
| TC_UC1.10_30 | Số quyết định 50 ký tự (max) | Số quyết định: `1250/QĐ-ĐHTL-TCCB-GT-2026` + `X×25` | Như TC_UC1.10_22; lịch sử lưu đủ 50 ký tự. | `tests/uc-1.10-giai-the-don-vi.spec.ts:211` |
| TC_UC1.10_31 | Ngày quyết định 01/01/2026 (min) | Ngày quyết định: `01/01/2026` | Như TC_UC1.10_22. | `tests/uc-1.10-giai-the-don-vi.spec.ts:211` |
| TC_UC1.10_32 | Ngày quyết định 02/01/2026 (min+) | Ngày quyết định: `02/01/2026` | Như TC_UC1.10_22. | `tests/uc-1.10-giai-the-don-vi.spec.ts:211` |
| TC_UC1.10_33 | Ngày quyết định 30/01/2026 (max-) | Ngày quyết định: `30/01/2026` | Như TC_UC1.10_22. | `tests/uc-1.10-giai-the-don-vi.spec.ts:211` |
| TC_UC1.10_34 | Ngày quyết định 31/01/2026 (max) | Ngày quyết định: `31/01/2026` | Như TC_UC1.10_22. | `tests/uc-1.10-giai-the-don-vi.spec.ts:211` |
| TC_UC1.10_35 | Giải thể đơn vị có đơn vị con – Tùy chọn A | Đơn vị: `Khoa Môi trường`; Phương án: `Tùy chọn A`; Lý do: `Tái cơ cấu` | Báo "Giải thể thành công"; `Khoa Môi trường` và 2 bộ môn trực thuộc đều "Giải thể"; nhân sự của khoa và 2 bộ môn được cập nhật như TC_UC1.10_22. | `tests/uc-1.10-giai-the-don-vi.spec.ts:234` |
| TC_UC1.10_36 | Giải thể đơn vị có đơn vị con – Tùy chọn B | Đơn vị: `Khoa Môi trường`; Phương án: `Tùy chọn B`; Đơn vị cha mới: `Khoa Kỹ thuật tài nguyên nước`; Lý do: `Khác` | Báo "Giải thể thành công"; `Khoa Môi trường` "Giải thể"; 2 bộ môn vẫn "Đang hoạt động", hiển thị dưới `Khoa Kỹ thuật tài nguyên nước` trên cây. | `tests/uc-1.10-giai-the-don-vi.spec.ts:250` |

**b) Mã kịch bản kiểm thử**

Tệp `tests/uc-1.10-giai-the-don-vi.spec.ts` (các hàm dùng chung – đăng nhập, khôi phục dữ liệu, so khớp thông báo, nhập ngày – nằm trong `tests/support/`, xem phần chung):

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.10: GIẢI THỂ ĐƠN VỊ TỔ CHỨC NHÂN SỰ (Nguyễn Hải Ninh)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.10_01 … TC_UC1.10_36.
import type { Page } from "@playwright/test";
import { expect, expectMessage, isoDate, loginOk, test } from "./support/fixtures";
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
  ];
  for (const [id, title, change, message] of invalid) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openDissolve(page, UNIT.name);
      await fillStatusForm(page, TITLE, { ...D, ...change });
      await submitStatusForm(page, TITLE);
      await expectMessage(page, message);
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
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.10_01 | Đạt | 2.7 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.10_02 | Đạt | 2.3 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.10_03 | Không đạt | 11.5 | quay lại sơ đồ cơ cấu tổ chức (Expected pattern: /\/org-units\/?$/; Received string:  "http://localhost:5173/org-units/e59781c4-e97b-4680-8e91-c14522dc8c5b") |
| TC_UC1.10_04 | Đạt | 4.1 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_05 | Không đạt | 11.3 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-12-02", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_06 | Không đạt | 11.8 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-01", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_07 | Không đạt | 12.1 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." *Ghi chú:* Ngày hiệu lực = "", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_08 | Đạt | 4.5 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_09 | Không đạt | 11.3 | Không thấy thông báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_10 | Đạt | 5.4 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_11 | Đạt | 4.5 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "" |
| TC_UC1.10_12 | Không đạt | 11.6 | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-12-01" |
| TC_UC1.10_13 | Không đạt | 11.9 | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-01" |
| TC_UC1.10_14 | Không đạt | 12.2 | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Giải thể thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-31" |
| TC_UC1.10_15 | Đạt | 4.6 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_16 | Không đạt | 11.2 | Không thấy thông báo "Vui lòng chọn lý do giải thể". Hệ thống hiển thị: "Vui lòng chọn lý do" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_17 | Đạt | 4.7 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_18 | Đạt | 3.4 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.10_19 | Không đạt | 3.6 | "Phòng thí nghiệm Phần mềm" không có trong danh sách, không chọn được (Expected value: not "Phòng thí nghiệm Phần mềm"; Received array:     ["Phòng thí nghiệm Phần mềm"]) |
| TC_UC1.10_20 | Đạt | 4.4 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.10_21 | Đạt | 4.5 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_22 | Đạt | 4.3 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_23 | Đạt | 4.3 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-01", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_24 | Đạt | 4.6 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-02", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_25 | Đạt | 4.2 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-27", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_26 | Đạt | 4.3 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-28", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_27 | Đạt | 4.4 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_28 | Đạt | 4.5 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_29 | Đạt | 5.1 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_30 | Đạt | 4.8 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_31 | Đạt | 5.9 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-01" |
| TC_UC1.10_32 | Đạt | 4.8 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-02" |
| TC_UC1.10_33 | Đạt | 7.2 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-30" |
| TC_UC1.10_34 | Đạt | 4.6 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-31" |
| TC_UC1.10_35 | Đạt | 5.3 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.10_36 | Đạt | 5.9 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |

*Trích đầu ra của reporter `list` (`npx playwright test tests/uc-1.10-giai-the-don-vi.spec.ts`):*

```text
  ✓    1 tests\uc-1.10-giai-the-don-vi.spec.ts:77:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_01 – Đơn vị đã giải thể (2.7s)
  ✓    2 tests\uc-1.10-giai-the-don-vi.spec.ts:77:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_02 – Đơn vị đã sáp nhập (2.3s)
  ✘    3 tests\uc-1.10-giai-the-don-vi.spec.ts:89:3 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_03 – Nhấn "Hủy" trên biểu mẫu (11.5s)
  ✓    4 tests\uc-1.10-giai-the-don-vi.spec.ts:131:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_04 – Ngày hiệu lực để trống (4.1s)
  ✘    5 tests\uc-1.10-giai-the-don-vi.spec.ts:131:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_05 – Ngày hiệu lực sai định dạng (11.3s)
  ✘    6 tests\uc-1.10-giai-the-don-vi.spec.ts:131:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_06 – Ngày hiệu lực ngày 00 (min-) (11.8s)
  ✘    7 tests\uc-1.10-giai-the-don-vi.spec.ts:131:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_07 – Ngày hiệu lực 29/02/2026 (max+) (12.1s)
  ✓    8 tests\uc-1.10-giai-the-don-vi.spec.ts:131:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_08 – Số quyết định để trống (4.5s)
  ✘    9 tests\uc-1.10-giai-the-don-vi.spec.ts:131:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_09 – Số quyết định có ký tự đặc biệt (11.3s)
  ✓   10 tests\uc-1.10-giai-the-don-vi.spec.ts:131:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_10 – Số quyết định 51 ký tự (max+) (5.4s)
  ✓   11 tests\uc-1.10-giai-the-don-vi.spec.ts:131:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_11 – Ngày quyết định để trống (4.5s)
  ✘   12 tests\uc-1.10-giai-the-don-vi.spec.ts:131:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_12 – Ngày quyết định sai định dạng (11.6s)
  ✘   13 tests\uc-1.10-giai-the-don-vi.spec.ts:131:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_13 – Ngày quyết định ngày 00 (min-) (11.9s)
  ✘   14 tests\uc-1.10-giai-the-don-vi.spec.ts:131:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_14 – Ngày quyết định 32/01/2026 (max+) (12.2s)
  ✓   15 tests\uc-1.10-giai-the-don-vi.spec.ts:131:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_15 – Chưa đính kèm file quyết định (4.6s)
  ✘   16 tests\uc-1.10-giai-the-don-vi.spec.ts:131:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_16 – Chưa chọn lý do (11.3s)
  ✓   17 tests\uc-1.10-giai-the-don-vi.spec.ts:145:3 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_17 – Tùy chọn B nhưng chưa chọn đơn vị cha mới (4.7s)
  ✓   18 tests\uc-1.10-giai-the-don-vi.spec.ts:163:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_18 – Tìm đơn vị đã giải thể trong danh sách đơn vị cha mới (3.4s)
  ✘   19 tests\uc-1.10-giai-the-don-vi.spec.ts:163:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_19 – Tìm đơn vị nút trong danh sách đơn vị cha mới (3.6s)
  ✓   20 tests\uc-1.10-giai-the-don-vi.spec.ts:163:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_20 – Tìm chính đơn vị cần giải thể trong danh sách đơn vị cha mới (4.4s)
  ✓   21 tests\uc-1.10-giai-the-don-vi.spec.ts:174:3 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_21 – Đơn vị còn nhân sự giữ chức vụ quản lý (4.5s)
  ✓   22 tests\uc-1.10-giai-the-don-vi.spec.ts:211:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_22 – Giải thể thành công – giá trị danh nghĩa (4.3s)
  ✓   23 tests\uc-1.10-giai-the-don-vi.spec.ts:211:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_23 – Ngày hiệu lực 01/02/2026 (min) (4.3s)
  ✓   24 tests\uc-1.10-giai-the-don-vi.spec.ts:211:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_24 – Ngày hiệu lực 02/02/2026 (min+) (4.6s)
  ✓   25 tests\uc-1.10-giai-the-don-vi.spec.ts:211:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_25 – Ngày hiệu lực 27/02/2026 (max-) (4.2s)
  ✓   26 tests\uc-1.10-giai-the-don-vi.spec.ts:211:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_26 – Ngày hiệu lực 28/02/2026 (max) (4.3s)
  ✓   27 tests\uc-1.10-giai-the-don-vi.spec.ts:211:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_27 – Số quyết định 1 ký tự (min) (4.4s)
  ✓   28 tests\uc-1.10-giai-the-don-vi.spec.ts:211:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_28 – Số quyết định 2 ký tự (min+) (4.5s)
  ✓   29 tests\uc-1.10-giai-the-don-vi.spec.ts:211:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_29 – Số quyết định 49 ký tự (max-) (5.1s)
  ✓   30 tests\uc-1.10-giai-the-don-vi.spec.ts:211:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_30 – Số quyết định 50 ký tự (max) (4.8s)
  ✓   31 tests\uc-1.10-giai-the-don-vi.spec.ts:211:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_31 – Ngày quyết định 01/01/2026 (min) (5.9s)
  ✓   32 tests\uc-1.10-giai-the-don-vi.spec.ts:211:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_32 – Ngày quyết định 02/01/2026 (min+) (4.8s)
  ✓   33 tests\uc-1.10-giai-the-don-vi.spec.ts:211:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_33 – Ngày quyết định 30/01/2026 (max-) (7.2s)
  ✓   34 tests\uc-1.10-giai-the-don-vi.spec.ts:211:5 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_34 – Ngày quyết định 31/01/2026 (max) (4.6s)
  ✓   35 tests\uc-1.10-giai-the-don-vi.spec.ts:234:3 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_35 – Giải thể đơn vị có đơn vị con – Tùy chọn A (5.3s)
  ✓   36 tests\uc-1.10-giai-the-don-vi.spec.ts:250:3 › UC 1.10 – Giải thể đơn vị tổ chức nhân sự › TC_UC1.10_36 – Giải thể đơn vị có đơn vị con – Tùy chọn B (5.9s)
  26 passed, 10 failed
```

**Nhận xét – lỗi phát hiện**

- **Ô ngày là bộ chọn ngày của trình duyệt:** chuỗi sai định dạng `14-02-2026`, `16-01-2026` được hiểu thành ngày hợp lệ; ngày `00/…`, `32/01/2026` bị ô ngày tự sửa thành ngày khác – hệ thống giải thể đơn vị thành công thay vì báo lỗi (TC_UC1.10_05, 06, 12, 13, 14; giá trị thực của ô ngày ghi trong cột Ghi chú). `29/02/2026` bị trình duyệt chặn với thông báo tiếng Anh (TC_UC1.10_07).
- **TC_UC1.10_09:** không kiểm tra loại ký tự của Số quyết định (`#` được chấp nhận).
- **TC_UC1.10_16:** thông báo "Vui lòng chọn lý do" thay cho "Vui lòng chọn lý do giải thể".
- **TC_UC1.10_19:** danh sách đơn vị cha mới vẫn có đơn vị nút `Phòng thí nghiệm Phần mềm`.
- **TC_UC1.10_03:** "Hủy" đóng hộp thoại nhưng ở lại trang chi tiết đơn vị, không quay lại sơ đồ cơ cấu tổ chức.
- Các ca thành công (TC_UC1.10_22 – 36) đều đạt: trạng thái đơn vị, xử lý nhân sự (hợp đồng "Hết hiệu lực", "Chưa hợp đồng", "Đang chờ xét", gỡ khỏi đơn vị), lịch sử lưu đủ Số QĐ (kể cả 49, 50 ký tự), xử lý đơn vị con theo Tùy chọn A / B.

### KIỂM THỬ TỰ ĐỘNG - USE CASE 1.12: SÁP NHẬP ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.12-sap-nhap-don-vi.spec.ts` – 35 ca kiểm thử hộp đen, mỗi ca một `test(...)` mang đúng mã ca. Kết quả chạy thực tế: **25 đạt / 10 không đạt**.

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.12_01 | Đơn vị đã giải thể | Đơn vị: `Trung tâm Tin học` (Giải thể) | Chức năng "Sáp nhập đơn vị" bị vô hiệu hóa; báo "Đơn vị này không còn hoạt động"; không mở biểu mẫu. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:68` |
| TC_UC1.12_02 | Đơn vị đã sáp nhập | Đơn vị: `Phòng Quản trị` (Sáp nhập) | Như TC_UC1.12_01. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:68` |
| TC_UC1.12_03 | Nhấn "Hủy" trên biểu mẫu | Bộ D | Quay lại sơ đồ cơ cấu tổ chức; `Phòng Thiết bị` vẫn "Đang hoạt động", 2 nhân sự vẫn thuộc `Phòng Thiết bị`. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:80` |
| TC_UC1.12_04 | Ngày hiệu lực để trống | Ngày hiệu lực: *(trống)* | Báo "Ngày hiệu lực không được để trống"; đánh dấu trường; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:124` |
| TC_UC1.12_05 | Ngày hiệu lực sai định dạng | Ngày hiệu lực: `14-02-2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:124` |
| TC_UC1.12_06 | Ngày hiệu lực ngày 00 (min-) | Ngày hiệu lực: `00/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:124` |
| TC_UC1.12_07 | Ngày hiệu lực 29/02/2026 (max+) | Ngày hiệu lực: `29/02/2026` | Báo "Ngày hiệu lực không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:124` |
| TC_UC1.12_08 | Số quyết định để trống | Số quyết định: *(trống)* | Báo "Số quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:124` |
| TC_UC1.12_09 | Số quyết định có ký tự đặc biệt | Số quyết định: `2150/QĐ-ĐHTL@2026` | Báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:124` |
| TC_UC1.12_10 | Số quyết định 51 ký tự (max+) | Số quyết định: `2150/QĐ-ĐHTL-TCCB-SN-2026` + `X×26` | Báo "Số quyết định không được vượt quá 50 ký tự"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:124` |
| TC_UC1.12_11 | Ngày quyết định để trống | Ngày quyết định: *(trống)* | Báo "Ngày quyết định không được để trống"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:124` |
| TC_UC1.12_12 | Ngày quyết định sai định dạng | Ngày quyết định: `16-01-2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:124` |
| TC_UC1.12_13 | Ngày quyết định ngày 00 (min-) | Ngày quyết định: `00/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:124` |
| TC_UC1.12_14 | Ngày quyết định 32/01/2026 (max+) | Ngày quyết định: `32/01/2026` | Báo "Ngày quyết định không hợp lệ"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:124` |
| TC_UC1.12_15 | Chưa đính kèm file quyết định | File: *(không đính kèm)* | Báo "Vui lòng đính kèm file quyết định"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:124` |
| TC_UC1.12_16 | Chưa chọn lý do | Lý do: *(chưa chọn)* | Báo "Vui lòng chọn lý do sáp nhập"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:124` |
| TC_UC1.12_17 | Đơn vị nhận để trống | Đơn vị nhận: *(trống)* | Báo "Đơn vị nhận sáp nhập không được để trống"; đơn vị vẫn "Đang hoạt động". | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:124` |
| TC_UC1.12_18 | Tìm đơn vị đã giải thể trong danh sách Đơn vị nhận | Tìm: `Trung tâm Tin học` | `Trung tâm Tin học` không có trong danh sách, không chọn được. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:142` |
| TC_UC1.12_19 | Tìm đơn vị nút trong danh sách Đơn vị nhận | Tìm: `Phòng thí nghiệm Phần mềm` | `Phòng thí nghiệm Phần mềm` không có trong danh sách, không chọn được. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:142` |
| TC_UC1.12_20 | Tìm chính đơn vị cần sáp nhập trong danh sách Đơn vị nhận | Tìm: `Phòng Thiết bị` | `Phòng Thiết bị` không có trong danh sách, không chọn được. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:142` |
| TC_UC1.12_21 | Đơn vị còn nhân sự giữ chức vụ quản lý | Đơn vị: `Phòng Đào tạo` (có "Trưởng phòng") | Báo "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập."; dữ liệu không đổi. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:150` |
| TC_UC1.12_22 | Sáp nhập thành công – giá trị danh nghĩa | Bộ D | Báo "Sáp nhập thành công"; `Phòng Thiết bị` "Sáp nhập"; 2 nhân sự `CB2026011`, `CB2026013` chuyển sang `Phòng Hành chính`, giữ nguyên trạng thái hợp đồng và "Đang công tác"; lịch sử lưu đúng Số QĐ, Ngày QĐ, Ngày hiệu lực đã nhập. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:187` |
| TC_UC1.12_23 | Ngày hiệu lực 01/02/2026 (min) | Ngày hiệu lực: `01/02/2026` | Như TC_UC1.12_22. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:187` |
| TC_UC1.12_24 | Ngày hiệu lực 02/02/2026 (min+) | Ngày hiệu lực: `02/02/2026` | Như TC_UC1.12_22. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:187` |
| TC_UC1.12_25 | Ngày hiệu lực 27/02/2026 (max-) | Ngày hiệu lực: `27/02/2026` | Như TC_UC1.12_22. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:187` |
| TC_UC1.12_26 | Ngày hiệu lực 28/02/2026 (max) | Ngày hiệu lực: `28/02/2026` | Như TC_UC1.12_22. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:187` |
| TC_UC1.12_27 | Số quyết định 1 ký tự (min) | Số quyết định: `8` | Như TC_UC1.12_22; lịch sử lưu Số QĐ `8`. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:187` |
| TC_UC1.12_28 | Số quyết định 2 ký tự (min+) | Số quyết định: `85` | Như TC_UC1.12_22; lịch sử lưu Số QĐ `85`. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:187` |
| TC_UC1.12_29 | Số quyết định 49 ký tự (max-) | Số quyết định: `2150/QĐ-ĐHTL-TCCB-SN-2026` + `X×24` | Như TC_UC1.12_22; lịch sử lưu đủ 49 ký tự. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:187` |
| TC_UC1.12_30 | Số quyết định 50 ký tự (max) | Số quyết định: `2150/QĐ-ĐHTL-TCCB-SN-2026` + `X×25` | Như TC_UC1.12_22; lịch sử lưu đủ 50 ký tự. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:187` |
| TC_UC1.12_31 | Ngày quyết định 01/01/2026 (min) | Ngày quyết định: `01/01/2026` | Như TC_UC1.12_22. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:187` |
| TC_UC1.12_32 | Ngày quyết định 02/01/2026 (min+) | Ngày quyết định: `02/01/2026` | Như TC_UC1.12_22. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:187` |
| TC_UC1.12_33 | Ngày quyết định 30/01/2026 (max-) | Ngày quyết định: `30/01/2026` | Như TC_UC1.12_22. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:187` |
| TC_UC1.12_34 | Ngày quyết định 31/01/2026 (max) | Ngày quyết định: `31/01/2026` | Như TC_UC1.12_22. | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:187` |
| TC_UC1.12_35 | Sáp nhập đơn vị có đơn vị con | Đơn vị: `Khoa Cơ khí`; Đơn vị nhận: `Khoa Điện - Điện tử`; Lý do: `Khác` | Báo "Sáp nhập thành công"; `Khoa Cơ khí` "Sáp nhập"; `Bộ môn Kỹ thuật cơ khí`, `Bộ môn Ô tô` vẫn "Đang hoạt động", hiển thị dưới `Khoa Điện - Điện tử` trên cây; nhân sự của 2 bộ môn vẫn thuộc bộ môn đó (khoa không có nhân sự trực tiếp nên không có nhân sự nào được chuyển). | `tests/uc-1.12-sap-nhap-don-vi.spec.ts:215` |

**b) Mã kịch bản kiểm thử**

Tệp `tests/uc-1.12-sap-nhap-don-vi.spec.ts` (các hàm dùng chung – đăng nhập, khôi phục dữ liệu, so khớp thông báo, nhập ngày – nằm trong `tests/support/`, xem phần chung):

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.12: SÁP NHẬP ĐƠN VỊ TỔ CHỨC NHÂN SỰ (Nguyễn Hải Ninh)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.12_01 … TC_UC1.12_35.
import type { Page } from "@playwright/test";
import { expect, expectMessage, isoDate, loginOk, test } from "./support/fixtures";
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
  ];
  for (const [id, title, change, message] of invalid) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openMerge(page, UNIT.name);
      await fillStatusForm(page, TITLE, { ...D, ...change });
      await submitStatusForm(page, TITLE);
      await expectMessage(page, message);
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
    for (const [unit, staff] of [["BM-KTCK", "CB2026023"], ["BM-OTO", "CB2026024"]] as const) {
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
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.12_01 | Đạt | 2.4 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.12_02 | Đạt | 2.5 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.12_03 | Không đạt | 12.1 | quay lại sơ đồ cơ cấu tổ chức (Expected pattern: /\/org-units\/?$/; Received string:  "http://localhost:5173/org-units/9f342212-8e5e-4bd4-989e-24cfaf879349") |
| TC_UC1.12_04 | Đạt | 5.2 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_05 | Không đạt | 11.9 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-12-02", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_06 | Không đạt | 12.8 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-01", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_07 | Không đạt | 12.7 | Không thấy thông báo "Ngày hiệu lực không hợp lệ". Hệ thống hiển thị: "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." *Ghi chú:* Ngày hiệu lực = "", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_08 | Đạt | 5.0 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_09 | Không đạt | 12.3 | Không thấy thông báo "Số quyết định chỉ gồm chữ cái, chữ số, dấu / và dấu -". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_10 | Đạt | 5.6 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_11 | Đạt | 5.0 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "" |
| TC_UC1.12_12 | Không đạt | 11.8 | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-12-01" |
| TC_UC1.12_13 | Không đạt | 12.4 | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-01" |
| TC_UC1.12_14 | Không đạt | 12.4 | Không thấy thông báo "Ngày quyết định không hợp lệ". Hệ thống hiển thị: "Sáp nhập thành công" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-31" |
| TC_UC1.12_15 | Đạt | 5.2 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_16 | Không đạt | 11.9 | Không thấy thông báo "Vui lòng chọn lý do sáp nhập". Hệ thống hiển thị: "Vui lòng chọn lý do" *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_17 | Đạt | 4.9 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_18 | Đạt | 3.4 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.12_19 | Không đạt | 3.9 | "Phòng thí nghiệm Phần mềm" không có trong danh sách, không chọn được (Expected value: not "Phòng thí nghiệm Phần mềm"; Received array:     ["Phòng thí nghiệm Phần mềm"]) |
| TC_UC1.12_20 | Đạt | 3.6 | Hệ thống cho kết quả đúng như mong đợi. |
| TC_UC1.12_21 | Đạt | 5.2 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_22 | Đạt | 4.7 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_23 | Đạt | 4.8 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-01", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_24 | Đạt | 5.0 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-02", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_25 | Đạt | 4.8 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-27", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_26 | Đạt | 4.9 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-28", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_27 | Đạt | 5.0 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_28 | Đạt | 5.0 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_29 | Đạt | 5.0 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_30 | Đạt | 4.9 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |
| TC_UC1.12_31 | Đạt | 5.0 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-01" |
| TC_UC1.12_32 | Đạt | 4.9 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-02" |
| TC_UC1.12_33 | Đạt | 4.8 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-30" |
| TC_UC1.12_34 | Đạt | 5.0 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-31" |
| TC_UC1.12_35 | Đạt | 5.7 | Hệ thống cho kết quả đúng như mong đợi. *Ghi chú:* Ngày hiệu lực = "2026-02-14", Ngày quyết định = "2026-01-16" |

*Trích đầu ra của reporter `list` (`npx playwright test tests/uc-1.12-sap-nhap-don-vi.spec.ts`):*

```text
  ✓   37 tests\uc-1.12-sap-nhap-don-vi.spec.ts:68:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_01 – Đơn vị đã giải thể (2.4s)
  ✓   38 tests\uc-1.12-sap-nhap-don-vi.spec.ts:68:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_02 – Đơn vị đã sáp nhập (2.5s)
  ✘   39 tests\uc-1.12-sap-nhap-don-vi.spec.ts:80:3 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_03 – Nhấn "Hủy" trên biểu mẫu (12.1s)
  ✓   40 tests\uc-1.12-sap-nhap-don-vi.spec.ts:124:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_04 – Ngày hiệu lực để trống (5.2s)
  ✘   41 tests\uc-1.12-sap-nhap-don-vi.spec.ts:124:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_05 – Ngày hiệu lực sai định dạng (11.9s)
  ✘   42 tests\uc-1.12-sap-nhap-don-vi.spec.ts:124:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_06 – Ngày hiệu lực ngày 00 (min-) (12.8s)
  ✘   43 tests\uc-1.12-sap-nhap-don-vi.spec.ts:124:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_07 – Ngày hiệu lực 29/02/2026 (max+) (12.7s)
  ✓   44 tests\uc-1.12-sap-nhap-don-vi.spec.ts:124:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_08 – Số quyết định để trống (5.0s)
  ✘   45 tests\uc-1.12-sap-nhap-don-vi.spec.ts:124:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_09 – Số quyết định có ký tự đặc biệt (12.3s)
  ✓   46 tests\uc-1.12-sap-nhap-don-vi.spec.ts:124:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_10 – Số quyết định 51 ký tự (max+) (5.6s)
  ✓   47 tests\uc-1.12-sap-nhap-don-vi.spec.ts:124:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_11 – Ngày quyết định để trống (5.0s)
  ✘   48 tests\uc-1.12-sap-nhap-don-vi.spec.ts:124:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_12 – Ngày quyết định sai định dạng (11.8s)
  ✘   49 tests\uc-1.12-sap-nhap-don-vi.spec.ts:124:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_13 – Ngày quyết định ngày 00 (min-) (12.4s)
  ✘   50 tests\uc-1.12-sap-nhap-don-vi.spec.ts:124:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_14 – Ngày quyết định 32/01/2026 (max+) (12.4s)
  ✓   51 tests\uc-1.12-sap-nhap-don-vi.spec.ts:124:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_15 – Chưa đính kèm file quyết định (5.2s)
  ✘   52 tests\uc-1.12-sap-nhap-don-vi.spec.ts:124:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_16 – Chưa chọn lý do (11.9s)
  ✓   53 tests\uc-1.12-sap-nhap-don-vi.spec.ts:124:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_17 – Đơn vị nhận để trống (4.9s)
  ✓   54 tests\uc-1.12-sap-nhap-don-vi.spec.ts:142:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_18 – Tìm đơn vị đã giải thể trong danh sách Đơn vị nhận (3.4s)
  ✘   55 tests\uc-1.12-sap-nhap-don-vi.spec.ts:142:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_19 – Tìm đơn vị nút trong danh sách Đơn vị nhận (3.9s)
  ✓   56 tests\uc-1.12-sap-nhap-don-vi.spec.ts:142:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_20 – Tìm chính đơn vị cần sáp nhập trong danh sách Đơn vị nhận (3.6s)
  ✓   57 tests\uc-1.12-sap-nhap-don-vi.spec.ts:150:3 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_21 – Đơn vị còn nhân sự giữ chức vụ quản lý (5.2s)
  ✓   58 tests\uc-1.12-sap-nhap-don-vi.spec.ts:187:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_22 – Sáp nhập thành công – giá trị danh nghĩa (4.7s)
  ✓   59 tests\uc-1.12-sap-nhap-don-vi.spec.ts:187:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_23 – Ngày hiệu lực 01/02/2026 (min) (4.8s)
  ✓   60 tests\uc-1.12-sap-nhap-don-vi.spec.ts:187:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_24 – Ngày hiệu lực 02/02/2026 (min+) (5.0s)
  ✓   61 tests\uc-1.12-sap-nhap-don-vi.spec.ts:187:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_25 – Ngày hiệu lực 27/02/2026 (max-) (4.8s)
  ✓   62 tests\uc-1.12-sap-nhap-don-vi.spec.ts:187:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_26 – Ngày hiệu lực 28/02/2026 (max) (4.9s)
  ✓   63 tests\uc-1.12-sap-nhap-don-vi.spec.ts:187:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_27 – Số quyết định 1 ký tự (min) (5.0s)
  ✓   64 tests\uc-1.12-sap-nhap-don-vi.spec.ts:187:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_28 – Số quyết định 2 ký tự (min+) (5.0s)
  ✓   65 tests\uc-1.12-sap-nhap-don-vi.spec.ts:187:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_29 – Số quyết định 49 ký tự (max-) (5.0s)
  ✓   66 tests\uc-1.12-sap-nhap-don-vi.spec.ts:187:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_30 – Số quyết định 50 ký tự (max) (4.9s)
  ✓   67 tests\uc-1.12-sap-nhap-don-vi.spec.ts:187:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_31 – Ngày quyết định 01/01/2026 (min) (5.0s)
  ✓   68 tests\uc-1.12-sap-nhap-don-vi.spec.ts:187:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_32 – Ngày quyết định 02/01/2026 (min+) (4.9s)
  ✓   69 tests\uc-1.12-sap-nhap-don-vi.spec.ts:187:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_33 – Ngày quyết định 30/01/2026 (max-) (4.8s)
  ✓   70 tests\uc-1.12-sap-nhap-don-vi.spec.ts:187:5 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_34 – Ngày quyết định 31/01/2026 (max) (5.0s)
  ✓   71 tests\uc-1.12-sap-nhap-don-vi.spec.ts:215:3 › UC 1.12 – Sáp nhập đơn vị tổ chức nhân sự › TC_UC1.12_35 – Sáp nhập đơn vị có đơn vị con (5.7s)
  25 passed, 10 failed
```

**Nhận xét – lỗi phát hiện**

- Cùng hộp thoại với UC 1.10 nên có cùng nhóm lỗi: ô ngày (TC_UC1.12_05, 06, 07, 12, 13, 14), Số quyết định có ký tự đặc biệt được chấp nhận (TC_UC1.12_09), thông báo "Vui lòng chọn lý do" thay cho "Vui lòng chọn lý do sáp nhập" (TC_UC1.12_16), danh sách Đơn vị nhận có đơn vị nút (TC_UC1.12_19), "Hủy" không quay lại sơ đồ (TC_UC1.12_03).
- Các ca thành công đều đạt: đơn vị "Sáp nhập", nhân sự chuyển sang đơn vị nhận và giữ nguyên trạng thái, đơn vị con chuyển về đơn vị nhận (TC_UC1.12_35), lịch sử lưu đúng.
