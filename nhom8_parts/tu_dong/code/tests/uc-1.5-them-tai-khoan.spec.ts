// KIỂM THỬ TỰ ĐỘNG – UC 1.5: THÊM MỚI TÀI KHOẢN NGƯỜI DÙNG (Nguyễn Hồng Phúc)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.5_01 … TC_UC1.5_26.
import type { Locator, Page } from "@playwright/test";
import { sql } from "./support/db";
import { expect, expectMessage, loginOk, test } from "./support/fixtures";
import { SmtpSink, decodeMail } from "./support/smtp-sink";
import { auditCount, ensureEmployee, resetAccountsOfCB010, userRow } from "./support/test-data";

/** Chuỗi Email biên E(m) của mục a: dài 196 + m ký tự, mọi nhãn tên miền ≤ 63 ký tự. */
const E = (m: number) =>
  `long.dv${"x".repeat(57)}@${"a".repeat(59)}.${"b".repeat(59)}.${"c".repeat(m)}.tlu.edu.vn`;

type Data = { email: string; employee: string | null; role: string | null };
// Dữ liệu chuẩn. Vai trò "Cán bộ nhân sự" của đặc tả là vai trò EMPLOYEE, nhãn trên giao diện: "Cán bộ".
const STD: Data = { email: "long.dv@tlu.edu.vn", employee: "CB010", role: "Cán bộ" };

const MSG = {
  emailEmpty: "Vui lòng nhập Email",
  employeeEmpty: "Vui lòng chọn hồ sơ nhân sự",
  roleEmpty: "Vui lòng chọn vai trò",
  emailFormat: "Email không đúng định dạng",
  emailLength: "Email không được vượt quá 255 ký tự",
  emailExists: "Email đã tồn tại",
  employeeInvalid: "Hồ sơ nhân sự không tồn tại hoặc đã được liên kết với tài khoản khác",
  employeeTerminated: "Không thể tạo tài khoản cho nhân sự đã thôi việc",
  usernameTaken: "Mã cán bộ đã được dùng làm tên đăng nhập của tài khoản khác",
  mailFailed: "Tài khoản đã được tạo nhưng không thể gửi email mật khẩu. Vui lòng thử gửi lại sau.",
  success: "Tạo tài khoản thành công",
};

const sink = new SmtpSink();

async function accountsCountOfEmployee(staffCode: string) {
  const [r] = await sql(
    `select count(*)::int n from auth_users u join employees e on e.id = u.employee_id where e.staff_code = $1`,
    [staffCode],
  );
  return r.n as number;
}

test.describe("UC 1.5 – Thêm mới tài khoản người dùng", () => {
  test.beforeAll(async () => {
    await sink.start(); // dịch vụ gửi thư hoạt động bình thường
  });
  test.afterAll(async () => {
    await sink.stop();
  });

  test.beforeEach(async ({ page }) => {
    await resetAccountsOfCB010(); // CSDL có sẵn được khôi phục trước mỗi ca
    await loginOk(page, "CB001"); // tài khoản Quản trị viên
    await page.goto("/accounts");
    await page.getByRole("button", { name: "Thêm tài khoản" }).click(); // "Thêm mới người dùng"
  });

  const dialog = (page: Page) => page.getByRole("dialog", { name: "Tạo tài khoản" });

  async function pickEmployee(page: Page, d: Locator, staffCode: string) {
    const input = d.getByPlaceholder("Chọn hồ sơ nhân sự");
    await input.click();
    await input.fill(staffCode); // gõ mã hồ sơ vào ô tìm kiếm
    const option = page.getByRole("option", { name: new RegExp(staffCode) });
    const empty = page.getByText("Không tìm thấy nhân sự.");
    await expect(option.or(empty).first()).toBeVisible();
    if (await option.count()) await option.first().click();
    else await d.getByRole("heading", { name: "Tạo tài khoản" }).click(); // không có gợi ý nào để chọn
  }

  /** Bước 2: nhập biểu mẫu theo dữ liệu kiểm thử. */
  async function fill(page: Page, data: Data) {
    const d = dialog(page);
    await d.locator('input[name="email"]').fill(data.email);
    if (data.employee) await pickEmployee(page, d, data.employee);
    if (data.role) {
      await d.locator('button[role="combobox"]').click();
      await page.getByRole("option", { name: data.role, exact: true }).click();
    }
  }

  /** Bước 3: nhấn "Lưu" (nút "Tạo tài khoản"). */
  const save = (page: Page) => dialog(page).getByRole("button", { name: "Tạo tài khoản" }).click();

  async function expectRejected(page: Page, data: Data, message: string) {
    await fill(page, data);
    await save(page);
    await expectMessage(page, message);
    await expect(dialog(page)).toBeVisible(); // quay lại biểu mẫu
    expect(await userRow("CB010"), "không tạo tài khoản").toBeNull();
    expect(await accountsCountOfEmployee("CB010")).toBe(0);
  }

  test("TC_UC1.5_01 – Nhấn \"Hủy\" trên biểu mẫu", async ({ page }) => {
    await fill(page, STD);
    await dialog(page).getByRole("button", { name: "Hủy" }).click();
    await expect(dialog(page)).toBeHidden();
    await expect(page).toHaveURL(/\/accounts/);
    expect(await userRow("CB010")).toBeNull();
  });

  test("TC_UC1.5_02 – Email để trống", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "" }, MSG.emailEmpty);
  });

  test("TC_UC1.5_03 – Chưa chọn hồ sơ nhân sự", async ({ page }) => {
    await expectRejected(page, { ...STD, employee: null }, MSG.employeeEmpty);
  });

  test("TC_UC1.5_04 – Chưa chọn vai trò", async ({ page }) => {
    await expectRejected(page, { ...STD, role: null }, MSG.roleEmpty);
  });

  test("TC_UC1.5_05 – Email thiếu ký tự @", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "long.dvtlu.edu.vn" }, MSG.emailFormat);
  });

  test("TC_UC1.5_06 – Email thiếu tên miền sau @", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "long.dv@" }, MSG.emailFormat);
  });

  test("TC_UC1.5_07 – Email dài 256 ký tự (max+)", async ({ page }) => {
    expect(E(60)).toHaveLength(256);
    await expectRejected(page, { ...STD, email: E(60) }, MSG.emailLength);
  });

  test("TC_UC1.5_08 – Email trùng email đã có", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "binh.tt@tlu.edu.vn" }, MSG.emailExists);
    expect((await userRow("CB002")).email, "tài khoản cb002 không đổi").toBe("binh.tt@tlu.edu.vn");
  });

  test("TC_UC1.5_09 – Email trùng nhưng khác chữ hoa / thường", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "Binh.TT@tlu.edu.vn" }, MSG.emailExists);
    expect((await userRow("CB002")).email).toBe("binh.tt@tlu.edu.vn");
  });

  test("TC_UC1.5_10 – Hồ sơ nhân sự không tồn tại", async ({ page }) => {
    await expectRejected(page, { ...STD, employee: "CB998" }, MSG.employeeInvalid);
  });

  test("TC_UC1.5_11 – Hồ sơ đã có tài khoản", async ({ page }) => {
    await fill(page, { ...STD, employee: "CB004" });
    await save(page);
    await expectMessage(page, MSG.employeeInvalid);
    await expect(dialog(page)).toBeVisible();
    expect(await accountsCountOfEmployee("CB004"), "CB004 vẫn chỉ liên kết cb004").toBe(1);
    expect((await userRow("CB004")).staff_code).toBe("CB004");
  });

  test("TC_UC1.5_12 – Gửi email mật khẩu tạm thời thất bại", async ({ page }) => {
    await sink.stop(); // tiền đề: tắt dịch vụ gửi thư
    try {
      const mailsBefore = sink.mails.length;
      await fill(page, STD);
      await save(page);
      await expectMessage(page, MSG.mailFailed);
      const row = await userRow("CB010");
      expect(row, "tài khoản cb010 vẫn được lưu").not.toBeNull();
      expect(row.staff_code, "liên kết hồ sơ CB010").toBe("CB010");
      expect(sink.mails.length, "không có email gửi đi").toBe(mailsBefore);
    } finally {
      await sink.start();
    }
  });

  const success: Array<[string, string, string]> = [
    ["TC_UC1.5_13", "Thêm thành công – giá trị danh nghĩa", STD.email],
    ["TC_UC1.5_14", "Email dài 254 ký tự (max-)", E(58)],
    ["TC_UC1.5_15", "Email dài 255 ký tự (max)", E(59)],
  ];
  for (const [id, title, email] of success) {
    test(`${id} – ${title}`, async ({ page }) => {
      await fill(page, { ...STD, email });
      await save(page);
      await expectMessage(page, MSG.success);
      // Hệ thống hiện mật khẩu tạm thời một lần trong hộp "Thông tin đăng nhập"
      const info = page.getByRole("dialog", { name: "Thông tin đăng nhập" });
      await expect(info).toBeVisible();
      const password = (await info.locator("dd").nth(1).innerText()).trim();
      await info.getByRole("button", { name: "Đã lưu" }).click();

      // Tài khoản cb010 hiện trong danh sách, vai trò Cán bộ nhân sự
      const listRow = page.getByRole("row").filter({ hasText: "CB010" });
      await expect(listRow).toBeVisible();
      await expect(listRow).toContainText("Cán bộ");

      const row = await userRow("CB010");
      expect(row.staff_code, "liên kết hồ sơ CB010").toBe("CB010");
      expect(row.role_code).toBe("EMPLOYEE");
      expect(row.email, "Email được lưu đủ, không bị cắt").toBe(email.toLowerCase());
      expect(row.email).toHaveLength(email.length);
      expect(await auditCount(row.id, "CREATE"), "ghi lịch sử").toBe(1);

      // Hộp thư nhận email chứa mật khẩu tạm thời
      await expect.poll(() => sink.mailsTo(email).length).toBe(1);
      expect(decodeMail(sink.mailsTo(email)[0]!.data)).toContain(password);
    });
  }

  test("TC_UC1.5_16 – Email có khoảng trắng đầu/cuối và chữ hoa", async ({ page }) => {
    const mailsBefore = sink.mailsTo(STD.email).length;
    await fill(page, { ...STD, email: "  Long.DV@TLU.edu.vn " });
    await save(page);
    await expectMessage(page, MSG.success);
    const row = await userRow("CB010");
    expect(row, "tạo tài khoản cb010").not.toBeNull();
    expect(row.email, "Email đã bỏ khoảng trắng, chữ thường").toBe(STD.email);
    await expect.poll(() => sink.mailsTo(STD.email).length, "email mật khẩu gửi tới long.dv@tlu.edu.vn").toBe(mailsBefore + 1);
  });

  test("TC_UC1.5_17 – Email chỉ gồm khoảng trắng", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "   " }, MSG.emailEmpty);
  });

  test("TC_UC1.5_18 – Hai trường sai cùng lúc – chỉ báo lỗi đầu tiên", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "", role: null }, MSG.emailEmpty);
    await expect(page.getByText(MSG.roleEmpty), "không báo lỗi Vai trò").toHaveCount(0);
    await expect(dialog(page).getByText(/CB010/).first(), "vẫn giữ Hồ sơ CB010").toBeVisible();
  });

  test("TC_UC1.5_19 – Email chứa khoảng trắng ở giữa", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "long dv@tlu.edu.vn" }, MSG.emailFormat);
  });

  test("TC_UC1.5_20 – Email chứa hai dấu chấm liên tiếp", async ({ page }) => {
    await expectRejected(page, { ...STD, email: "long..dv@tlu.edu.vn" }, MSG.emailFormat);
  });

  test("TC_UC1.5_21 – Hồ sơ nhân sự đã thôi việc", async ({ page }) => {
    const empId = await ensureEmployee({
      code: "CB2025108",
      name: "Nguyễn Văn Nghỉ",
      workStatus: "terminated",
      contractStatus: "expired",
      terminatedOn: "2025-12-31",
    });
    await sql(`delete from auth_users where employee_id = $1 or username = 'cb2025108'`, [empId]);
    try {
      await fill(page, { ...STD, employee: "CB2025108" });
      await save(page);
      await expectMessage(page, MSG.employeeTerminated);
      expect(await userRow("CB2025108"), "không tạo tài khoản cho nhân sự đã thôi việc").toBeNull();
    } finally {
      await sql(`delete from auth_users where employee_id = $1 or username = 'cb2025108'`, [empId]);
    }
  });

  test("TC_UC1.5_22 – Mã cán bộ trùng tên đăng nhập đã có", async ({ page }) => {
    const empId = await ensureEmployee({
      code: "CB016",
      name: "Trần Minh Hải",
      workStatus: "working",
      contractStatus: "valid",
    });
    await sql(`delete from auth_users where employee_id = $1 or username = 'cb016'`, [empId]);
    await sql(
      `insert into auth_users (username, "displayUsername", full_name, email, employee_id, role_id, status)
       values ('cb016', 'CB016', 'Tài khoản CB016 cũ', 'cb016.cu@tlu.edu.vn', null,
               (select id from auth_roles where role_code = 'EMPLOYEE' limit 1), 'active')`,
    );
    try {
      await fill(page, { ...STD, employee: "CB016" });
      await save(page);
      await expectMessage(page, MSG.usernameTaken);
      expect(await accountsCountOfEmployee("CB016"), "không liên kết hồ sơ CB016").toBe(0);
    } finally {
      await sql(`delete from auth_users where employee_id = $1 or username = 'cb016'`, [empId]);
    }
  });

  async function expectCreatedWithEmail(page: Page, email: string) {
    await fill(page, { ...STD, email });
    await save(page);
    await expectMessage(page, MSG.success);
    const info = page.getByRole("dialog", { name: "Thông tin đăng nhập" });
    await expect(info).toBeVisible();
    const password = (await info.locator("dd").nth(1).innerText()).trim();
    await info.getByRole("button", { name: "Đã lưu" }).click();

    const row = await userRow("CB010");
    expect(row.staff_code, "liên kết hồ sơ CB010").toBe("CB010");
    expect(row.email, "Email được lưu đủ, không bị cắt").toBe(email.toLowerCase());
    expect(row.email).toHaveLength(email.length);
    expect(await auditCount(row.id, "CREATE"), "ghi lịch sử").toBe(1);
    await expect.poll(() => sink.mailsTo(email).length).toBe(1);
    expect(decodeMail(sink.mailsTo(email)[0]!.data)).toContain(password);
  }

  test("TC_UC1.5_23 – Phần tên Email dài 65 ký tự (max+ tên)", async ({ page }) => {
    const email = `long.dv${"x".repeat(58)}@tlu.edu.vn`;
    expect(email.split("@")[0]).toHaveLength(65);
    expect(email).toHaveLength(77);
    await expectRejected(page, { ...STD, email }, MSG.emailFormat);
  });

  test("TC_UC1.5_24 – Nhãn tên miền dài 63 ký tự (max nhãn)", async ({ page }) => {
    const email = `long.dv@${"a".repeat(63)}.tlu.edu.vn`;
    expect(email).toHaveLength(82);
    await expectCreatedWithEmail(page, email);
  });

  test("TC_UC1.5_25 – Nhãn tên miền dài 64 ký tự (max+ nhãn)", async ({ page }) => {
    const email = `long.dv@${"a".repeat(64)}.tlu.edu.vn`;
    expect(email).toHaveLength(83);
    await expectRejected(page, { ...STD, email }, MSG.emailFormat);
  });

  test("TC_UC1.5_26 – Phần tên và nhãn tên miền dài 1 ký tự (min)", async ({ page }) => {
    await expectCreatedWithEmail(page, "a@t.vn");
  });
});
