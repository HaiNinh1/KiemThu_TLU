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
