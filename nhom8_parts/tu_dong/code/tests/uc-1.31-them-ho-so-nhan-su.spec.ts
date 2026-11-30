// KIỂM THỬ TỰ ĐỘNG – UC 1.31: THÊM MỚI HỒ SƠ NHÂN SỰ (Ngô Quang Tùng)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.31_01 … TC_UC1.31_59.
import path from "node:path";
import type { Page } from "@playwright/test";
import { sql } from "./support/db";
import { resetSampleStaff } from "./support/employees";
import { FILES_DIR } from "./support/contracts";
import { expect, expectMessage, expectMessageSoft, isoDate, loginTccb, pressButton, shownMessages, test, typeDate } from "./support/fixtures";

type Job = { workplace: string; from: string; to: string } | null;
type Cert = { name: string; issuedBy: string; issuedOn: string; expiresOn: string; pdf?: string } | null;
type Foreign = { visa: string; visaExpiry: string; passport: string; passportExpiry: string; permit: string; permitExpiry: string; permitPdf: string } | null;
type Data = {
  fullName: string; dob: string; gender: string | null; cccd: string; email: string; phone: string;
  hometown: string; address: string; portrait: string | null; education: string; rank: string;
  family: { relation: string; name: string }; bank: { name: string; no: string };
  party: { type: string; joinedOn: string; details: string };
  degree: { name: string; school: string; pdf: string | null };
  job: Job; cert: Cert; foreign: Foreign; unit: string | null;
};

/** Dữ liệu chuẩn (X1–X11). Trường bắt buộc của biểu mẫu mà bảng ca không cho giá trị: ghi "(bổ sung)". */
const STD: Data = {
  fullName: "Lê Hoàng Long", dob: "15/05/1985", gender: "Nam", cccd: "001085012399",
  email: "long.lh@tlu.edu.vn", phone: "0987650001",
  hometown: "Nam Định", address: "175 Tây Sơn, Đống Đa, Hà Nội", portrait: "chan_dung.jpg",
  education: "12/12", rank: "Thạc sĩ",
  family: { relation: "Cha", name: "Lê Văn Hùng" },
  bank: { name: "Vietcombank", no: "0011004455667" },
  party: { type: "Đoàn", joinedOn: "26/03/2001", details: "Vào Đoàn TNCS Hồ Chí Minh" }, // details (bổ sung)
  degree: { name: "Thạc sĩ Khoa học máy tính", school: "Trường Đại học Thủy Lợi", pdf: "bang_ths.pdf" }, // school (bổ sung)
  job: { workplace: "Trường ĐH Bách khoa Hà Nội", from: "01/09/2008", to: "01/09/2012" },
  cert: { name: "Chứng chỉ tiếng Anh B2", issuedBy: "IIG Việt Nam", issuedOn: "10/05/2024", expiresOn: "10/05/2026" }, // issuedBy (bổ sung)
  foreign: null,
  unit: "Khoa CNTT",
};
const FOREIGN: NonNullable<Foreign> = {
  visa: "VN2026777", visaExpiry: "30/06/2028", passport: "C7654321", passportExpiry: "30/06/2028",
  permit: "LD-2026-101", permitExpiry: "30/06/2028", permitPdf: "gpld_anna.pdf",
};

/** Số CCCD mà các ca có thể tạo ra – xóa trước mỗi ca. */
const CREATED_CCCD = [
  "001085012399", "001085012400", "001085012401", "001085012402", "001085012403", "276090012301",
  "001086012301", "001086012302", "001086012303", "001086012311", "001086012312", "001086012313",
  "001086012314", "001086012315", "00108501239A", "00108501239", "0010850123990",
  "001085012404", "001085012405", "001086012321", "001086012323", "001086012331", "001086012310",
];

async function cleanup() {
  await sql("delete from employees where national_id = any($1)", [CREATED_CCCD]);
  await sql("delete from employees where full_name in ('Lê Hoàng Long 2', 'Anna Müller') or email in ('long.lh@tlu.edu.vn', 'anna.m@tlu.edu.vn')");
}
async function employeeByCccd(cccd: string) {
  const [row] = await sql(
    `select e.id, e.staff_code, e.full_name, e.contract_status, e.work_status, u.unit_name unit, e.is_foreigner,
            p.visa_no visa_number, p.visa_expires_on::text visa_expiry, p.passport_no passport_number,
            p.passport_expires_on::text passport_expiry, p.work_permit_no work_permit_number,
            p.work_permit_expires_on::text work_permit_expiry, p.work_permit_file_id
       from employees e left join org_units u on u.id = e.current_org_unit_id
       left join employee_foreign_work_permits p on p.employee_id = e.id
      where e.national_id = $1`,
    [cccd],
  );
  return row ?? null;
}

const MSG = {
  nameEmpty: "Họ tên không được để trống",
  nameChars: "Họ tên chỉ được chứa chữ cái và khoảng trắng",
  dobEmpty: "Ngày sinh không được để trống",
  dateInvalid: "Ngày không hợp lệ",
  gender: "Giới tính không được để trống",
  cccd: "Số CCCD/CMND không hợp lệ",
  emailEmpty: "Email không được để trống",
  email: "Email không hợp lệ",
  phoneEmpty: "SĐT liên hệ không được để trống",
  phone: "Số điện thoại không hợp lệ (chỉ được nhập số)",
  portraitEmpty: "Ảnh chân dung không được để trống",
  portraitType: "Ảnh chân dung phải là tệp .jpg hoặc .png",
  degreePdf: "Bằng cấp phải là tệp PDF",
  jobEmpty: "Quá trình công tác không được để trống",
  jobOrder: "Ngày kết thúc phải sau ngày bắt đầu",
  certEmpty: "Thông tin chứng chỉ không được để trống",
  certOrder: "Ngày hết hạn không được trước ngày cấp",
  visa: "Số Visa không được để trống",
  permitPdf: "Giấy phép lao động phải là tệp PDF",
  cccdExists: "Số CCCD/CMND đã tồn tại",
  success: "Thêm mới hồ sơ nhân sự thành công",
};

const section = (page: Page, title: string) => page.locator("section", { has: page.getByText(title, { exact: true }) });
const input = (page: Page, name: string) => page.locator(`[name="${name}"]`);
const file = (name: string) => path.join(FILES_DIR, name);

async function choose(page: Page, label: RegExp, option: string) {
  await page.getByRole("combobox", { name: label }).click();
  await page.getByRole("option", { name: option, exact: true }).click();
}

/** Trường của bảng ca mà biểu mẫu của hệ thống không có: ghi chú lại (không chặn ca kiểm thử). */
function note(text: string) {
  test.info().annotations.push({ type: "Ghi chú", description: text });
}

/** Bước 2: nhập biểu mẫu "Thêm hồ sơ nhân sự". */
async function fillForm(page: Page, d: Data) {
  if (d.portrait) await page.locator("#portrait-upload").setInputFiles(file(d.portrait));
  await input(page, "fullName").fill(d.fullName);
  if (d.gender) await choose(page, /^Giới tính/, d.gender);
  await typeDate(input(page, "dob"), d.dob);
  await input(page, "hometown").fill(d.hometown);
  await input(page, "email").fill(d.email);
  await input(page, "phone").fill(d.phone);
  await input(page, "address").fill(d.address);
  await input(page, "nationalId").fill(d.cccd);
  if (d.foreign) {
    await section(page, "NGƯỜI NƯỚC NGOÀI").getByRole("checkbox").check();
    await input(page, "visaNumber").fill(d.foreign.visa);
    await typeDate(input(page, "visaExpiry"), d.foreign.visaExpiry);
    await input(page, "passportNumber").fill(d.foreign.passport);
    await typeDate(input(page, "passportExpiry"), d.foreign.passportExpiry);
    await input(page, "workPermitNumber").fill(d.foreign.permit);
    await typeDate(input(page, "workPermitExpiry"), d.foreign.permitExpiry);
    await page.locator("#work-permit-pdf").setInputFiles(file(d.foreign.permitPdf));
  }
  await choose(page, /^Mối quan hệ/, d.family.relation);
  await input(page, "familyMembers.0.fullName").fill(d.family.name);
  if (d.job) {
    await input(page, "previousJobs.0.workplace").fill(d.job.workplace);
    await typeDate(input(page, "previousJobs.0.startedOn"), d.job.from);
    await typeDate(input(page, "previousJobs.0.endedOn"), d.job.to);
  } else {
    await section(page, "LỊCH SỬ CÔNG TÁC").locator("button:has(svg.lucide-minus)").first().click(); // bỏ dòng
  }
  await input(page, "bankAccounts.0.bankName").fill(d.bank.name);
  await input(page, "bankAccounts.0.accountNo").fill(d.bank.no);
  await choose(page, /^Loại tổ chức/, d.party.type);
  await typeDate(input(page, "partyMemberships.0.joinedOn"), d.party.joinedOn);
  await input(page, "partyMemberships.0.details").fill(d.party.details);
  await choose(page, /^Trình độ văn hóa/, d.education);
  await choose(page, /^Học hàm\/Học vị/, d.rank);
  await input(page, "degrees.0.degreeName").fill(d.degree.name);
  await input(page, "degrees.0.school").fill(d.degree.school);
  if (d.degree.pdf) await page.locator("#degree-pdf-0").setInputFiles(file(d.degree.pdf));
  if (d.cert) {
    await input(page, "certificates.0.certName").fill(d.cert.name);
    await input(page, "certificates.0.issuedBy").fill(d.cert.issuedBy);
    const dates = page.locator('[name^="certificates.0."][type="date"]');
    if ((await dates.count()) >= 2) {
      await typeDate(dates.nth(0), d.cert.issuedOn);
      await typeDate(dates.nth(1), d.cert.expiresOn);
    } else note("Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được");
    if (d.cert.pdf) await page.locator("#cert-pdf-0").setInputFiles(file(d.cert.pdf));
  } else {
    await section(page, "THÔNG TIN CHỨNG CHỈ").locator("button:has(svg.lucide-minus)").first().click(); // bỏ dòng
  }
  if (d.unit) note(`Biểu mẫu không có trường Đơn vị công tác – không chọn được "${d.unit}"`);
  note("Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề");
  await page.waitForTimeout(300); // chờ các tệp tải lên xong
}

/** Bước 3: nhấn "Lưu" (nút "Lưu hồ sơ nhân sự"). */
async function save(page: Page) {
  const btn = page.getByRole("button", { name: /Lưu hồ sơ nhân sự|Đang tải file|Đang lưu/ });
  await expect(page.getByRole("button", { name: "Lưu hồ sơ nhân sự" })).toBeEnabled({ timeout: 15_000 });
  await pressButton(btn);
}

test.describe("UC 1.31 – Thêm mới hồ sơ nhân sự", () => {
  test.beforeAll(async () => {
    await resetSampleStaff(); // CB2025103 dùng CCCD 034088034567
  });
  test.afterAll(async () => {
    await cleanup();
  });

  test.beforeEach(async ({ page }) => {
    await cleanup();
    await loginTccb(page);
    await page.goto("/employees");
  });

  /** Bước 1: tại danh sách nhân sự nhấn "Thêm mới" (nút "Thêm hồ sơ nhân sự"). */
  async function openForm(page: Page) {
    await page.getByRole("link", { name: "Thêm hồ sơ nhân sự" }).click();
    await expect(input(page, "fullName")).toBeVisible();
  }

  test("TC_UC1.31_01 – Hủy khi đang nhập", async ({ page }) => {
    await openForm(page);
    await fillForm(page, STD);
    await page.getByRole("button", { name: "Hủy" }).click();
    await expect(page, "quay lại danh sách nhân sự").toHaveURL(/\/employees\/?(\?.*)?$/);
    expect(await employeeByCccd(STD.cccd), "không có hồ sơ CCCD 001085012399").toBeNull();
  });

  // ------------------------------------------------------------------ một trường sai
  const invalid: Array<[string, string, Partial<Data>, string]> = [
    ["TC_UC1.31_02", "Họ tên để trống", { fullName: "" }, MSG.nameEmpty],
    ["TC_UC1.31_03", "Họ tên có chữ số", { fullName: "Lê Hoàng Long 2" }, MSG.nameChars],
    ["TC_UC1.31_04", "Ngày sinh để trống", { dob: "" }, MSG.dobEmpty],
    ["TC_UC1.31_05", "Ngày sinh không có thật", { dob: "31/02/1985" }, MSG.dateInvalid],
    ["TC_UC1.31_06", "Chưa chọn giới tính", { gender: null }, MSG.gender],
    ["TC_UC1.31_07", "CCCD để trống", { cccd: "" }, MSG.cccd],
    ["TC_UC1.31_08", "CCCD có chữ cái", { cccd: "00108501239A" }, MSG.cccd],
    ["TC_UC1.31_09", "CCCD 11 chữ số (min-)", { cccd: "00108501239" }, MSG.cccd],
    ["TC_UC1.31_10", "CCCD 13 chữ số (max+)", { cccd: "0010850123990" }, MSG.cccd],
    ["TC_UC1.31_11", "Email để trống", { email: "" }, MSG.emailEmpty],
    ["TC_UC1.31_12", "Email sai định dạng", { email: "long.lh@" }, MSG.email],
    ["TC_UC1.31_13", "SĐT để trống", { phone: "" }, MSG.phoneEmpty],
    ["TC_UC1.31_14", "SĐT có chữ cái", { phone: "09876abc01" }, MSG.phone],
    ["TC_UC1.31_15", "Thiếu ảnh chân dung", { portrait: null }, MSG.portraitEmpty],
    ["TC_UC1.31_16", "Ảnh chân dung sai loại tệp", { portrait: "chan_dung.pdf" }, MSG.portraitType],
    ["TC_UC1.31_17", "Bằng cấp không phải tệp PDF", { degree: { ...STD.degree, pdf: "bang_ths.docx" } }, MSG.degreePdf],
    ["TC_UC1.31_18", "Không có quá trình công tác", { job: null }, MSG.jobEmpty],
    ["TC_UC1.31_19", "Ngày công tác không có thật", { job: { ...STD.job!, to: "31/09/2008" } }, MSG.dateInvalid],
    ["TC_UC1.31_20", "Đến ngày bằng Từ ngày (min-)", { job: { ...STD.job!, to: "01/09/2008" } }, MSG.jobOrder],
    ["TC_UC1.31_21", "Không có chứng chỉ", { cert: null }, MSG.certEmpty],
    ["TC_UC1.31_22", "Ngày hết hạn chứng chỉ không có thật", { cert: { ...STD.cert!, expiresOn: "31/04/2026" } }, MSG.dateInvalid],
    ["TC_UC1.31_23", "Ngày hết hạn trước Ngày cấp 1 ngày (min-)", { cert: { ...STD.cert!, expiresOn: "09/05/2024" } }, MSG.certOrder],
    ["TC_UC1.31_24", "Người nước ngoài thiếu Số Visa", { foreign: { ...FOREIGN, visa: "" } }, MSG.visa],
    ["TC_UC1.31_25", "Người nước ngoài – ngày hết hạn Visa không có thật", { foreign: { ...FOREIGN, visaExpiry: "31/06/2028" } }, MSG.dateInvalid],
    ["TC_UC1.31_26", "Người nước ngoài – GPLĐ không phải PDF", { foreign: { ...FOREIGN, permitPdf: "gpld_anna.docx" } }, MSG.permitPdf],
    ["TC_UC1.31_27", "CCCD đã tồn tại", { cccd: "034088034567" }, MSG.cccdExists],
    ["TC_UC1.31_39", "Họ tên chỉ gồm khoảng trắng", { fullName: "   " }, MSG.nameEmpty],
    ["TC_UC1.31_41", "Ngày sinh sai định dạng", { dob: "1985-05-15" }, MSG.dateInvalid],
    ["TC_UC1.31_42", "Email có hai dấu @", { email: "long@lh@tlu.edu.vn" }, MSG.email],
    ["TC_UC1.31_43", "Email không có dấu chấm sau @", { email: "long.lh@tlu" }, MSG.email],
    ["TC_UC1.31_44", "Thiếu bản PDF bằng cấp", { degree: { ...STD.degree, pdf: null } }, "Bản PDF bằng cấp không được để trống"],
    ["TC_UC1.31_46", "Quá trình công tác thiếu Nơi công tác", { job: { ...STD.job!, workplace: "" } }, MSG.jobEmpty],
    ["TC_UC1.31_47", "Từ ngày công tác không có thật", { job: { ...STD.job!, from: "30/02/2008" } }, MSG.dateInvalid],
    ["TC_UC1.31_48", "Từ ngày công tác sai định dạng", { job: { ...STD.job!, from: "2008-09-01" } }, MSG.dateInvalid],
    ["TC_UC1.31_49", "Chứng chỉ thiếu Tên", { cert: { ...STD.cert!, name: "" } }, MSG.certEmpty],
    ["TC_UC1.31_50", "Chứng chỉ thiếu Nơi cấp", { cert: { ...STD.cert!, issuedBy: "" } }, MSG.certEmpty],
    ["TC_UC1.31_51", "Ngày cấp chứng chỉ không có thật", { cert: { ...STD.cert!, issuedOn: "31/04/2024" } }, MSG.dateInvalid],
    ["TC_UC1.31_52", "Ngày cấp chứng chỉ sai định dạng", { cert: { ...STD.cert!, issuedOn: "2024-05-10" } }, MSG.dateInvalid],
    ["TC_UC1.31_53", "Bản chứng chỉ không phải PDF", { cert: { ...STD.cert!, pdf: "cc_b2.docx" } }, "Chứng chỉ phải là tệp PDF"],
    ["TC_UC1.31_54", "Người nước ngoài – ngày hết hạn Visa sai định dạng", { foreign: { ...FOREIGN, visaExpiry: "2028/06/30" } }, MSG.dateInvalid],
  ];
  /** Ca có kết quả mong đợi "đánh dấu tab …" → mục tương ứng của biểu mẫu. */
  const MARKED_TAB: Record<string, string> = {
    "TC_UC1.31_02": "THÔNG TIN CÁ NHÂN", // tab Thông tin chung
    "TC_UC1.31_15": "THÔNG TIN CÁ NHÂN", // tab Ảnh chân dung (ô ảnh nằm trong mục này)
    "TC_UC1.31_17": "THÔNG TIN BẰNG CẤP",
    "TC_UC1.31_18": "LỊCH SỬ CÔNG TÁC", // tab Quá trình công tác
    "TC_UC1.31_21": "THÔNG TIN CHỨNG CHỈ",
    "TC_UC1.31_24": "NGƯỜI NƯỚC NGOÀI",
    "TC_UC1.31_44": "THÔNG TIN BẰNG CẤP",
    "TC_UC1.31_46": "LỊCH SỬ CÔNG TÁC",
    "TC_UC1.31_49": "THÔNG TIN CHỨNG CHỈ",
  };
  for (const [id, title, change, message] of invalid) {
    test(`${id} – ${title}`, async ({ page }) => {
      const d = { ...STD, ...change };
      const [{ n: before }] = await sql("select count(*)::int n from employees");
      await openForm(page);
      if (["TC_UC1.31_22", "TC_UC1.31_23"].includes(id)) {
        // Biến của ca là Ngày cấp / Ngày hết hạn chứng chỉ – biểu mẫu phải có hai trường này
        await expect(page.locator('[name^="certificates.0."][type="date"]'), "biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ").toHaveCount(2);
      }
      await fillForm(page, d);
      if (d.foreign) {
        await expect(
          page.locator(
            '[name="visaNumber"], [name="visaExpiry"], [name="passportNumber"], [name="passportExpiry"], [name="workPermitNumber"], [name="workPermitExpiry"], #work-permit-pdf',
          ),
          "tích Người nước ngoài thì hiện thêm 7 trường mở rộng",
        ).toHaveCount(7);
      }
      await save(page);
      await expectMessage(page, message);
      if (MARKED_TAB[id]) {
        // Biểu mẫu của hệ thống chia thành các mục (không phải tab); mục có lỗi hiện "(có lỗi)" ở tiêu đề
        await expect
          .soft(page.locator("span", { hasText: MARKED_TAB[id] }).filter({ hasText: "(có lỗi)" }), `đánh dấu mục ${MARKED_TAB[id]}`)
          .toHaveCount(1);
      }
      await expect(input(page, "fullName"), "quay lại biểu mẫu, giữ dữ liệu").toBeVisible();
      const [{ n: after }] = await sql("select count(*)::int n from employees");
      expect(after, "không tạo hồ sơ").toBe(before);
    });
  }

  // ------------------------------------------------------------------ thêm thành công
  const ok: Array<[string, string, Partial<Data>]> = [
    ["TC_UC1.31_28", "Thêm thành công – giá trị danh nghĩa", {}],
    ["TC_UC1.31_29", "Đến ngày công tác sau Từ ngày 1 ngày (min)", { cccd: "001085012400", job: { ...STD.job!, to: "02/09/2008" } }],
    ["TC_UC1.31_30", "Đến ngày công tác sau Từ ngày 2 ngày (min+)", { cccd: "001085012401", job: { ...STD.job!, to: "03/09/2008" } }],
    ["TC_UC1.31_31", "Ngày hết hạn chứng chỉ bằng Ngày cấp (min)", { cccd: "001085012402", cert: { ...STD.cert!, expiresOn: "10/05/2024" } }],
    ["TC_UC1.31_32", "Ngày hết hạn chứng chỉ sau Ngày cấp 1 ngày (min+)", { cccd: "001085012403", cert: { ...STD.cert!, expiresOn: "11/05/2024" } }],
    [
      "TC_UC1.31_33",
      "Người nước ngoài đủ trường mở rộng, chưa chọn đơn vị",
      { fullName: "Anna Müller", dob: "20/08/1990", gender: "Nữ", cccd: "276090012301", email: "anna.m@tlu.edu.vn", phone: "+84 912 345 678", foreign: FOREIGN, unit: null },
    ],    ["TC_UC1.31_55", "Thêm thành công với ảnh .png", { cccd: "001085012404", portrait: "chan_dung.png" }],
  ];
  for (const [id, title, change] of ok) {
    test(`${id} – ${title}`, async ({ page }) => {
      const d = { ...STD, ...change };
      if (["TC_UC1.31_31", "TC_UC1.31_32"].includes(id)) {
        await openForm(page);
        await expect(page.locator('[name^="certificates.0."][type="date"]'), "biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ").toHaveCount(2);
      } else await openForm(page);
      await fillForm(page, d);
      const [expectedCode] = await nextStaffCodes(1);
      await save(page);
      await expectMessageSoft(page, id === "TC_UC1.31_33" ? "thành công" : MSG.success);
      await expect(page, "quay lại danh sách").toHaveURL(/\/employees\/?(\?.*)?$/);
      const e = await employeeByCccd(d.cccd);
      expect(e, "đã tạo hồ sơ").not.toBeNull();
      test.info().annotations.push({ type: "Mã cán bộ được sinh", description: e.staff_code });
      expect(e.staff_code, `sinh mã kế tiếp ${expectedCode} (CB + năm + số thứ tự)`).toBe(expectedCode);
      expect([e.contract_status, e.work_status], '"Chưa hợp đồng", "Đang chờ xét"').toEqual(["none", "pending"]);
      if (d.foreign) {
        expect(e.unit, "hồ sơ chưa gắn đơn vị").toBeNull();
        expect(
          [e.visa_number, e.visa_expiry, e.passport_number, e.passport_expiry, e.work_permit_number, e.work_permit_expiry, !!e.work_permit_file_id],
          "lưu đủ 7 trường mở rộng",
        ).toEqual([FOREIGN.visa, isoDate(FOREIGN.visaExpiry), FOREIGN.passport, isoDate(FOREIGN.passportExpiry), FOREIGN.permit, isoDate(FOREIGN.permitExpiry), true]);
      } else {
        expect.soft(e.unit, "hồ sơ thuộc Khoa CNTT").toBe("Khoa CNTT");
        const [{ n }] = await sql("select count(*)::int n from audit_logs where entity_id = $1", [e.id]);
        expect(n, "lịch sử ghi nhận việc tạo hồ sơ").toBeGreaterThanOrEqual(1);
      }
    });
  }

  /**
   * Bảng ca giả định CSDL được khôi phục trước mỗi ca (năm 2026 có sẵn 14 hồ sơ → mã mới là CB2026015).
   * Bộ kiểm thử tự động không khôi phục CSDL giữa các ca, nên "CB2026015" được hiểu đúng nghĩa của nó:
   * mã kế tiếp sau mã lớn nhất của năm 2026 đang có trong CSDL ngay trước khi lưu.
   */
  async function nextStaffCodes(n: number) {
    const [{ max }] = await sql(
      "select coalesce(max(substring(staff_code from 7)::int), 0) max from employees where staff_code ~ '^CB2026[0-9]{3}$'",
    );
    return Array.from({ length: n }, (_, i) => `CB2026${String(max + 1 + i).padStart(3, "0")}`);
  }

  // ------------------------------------------------------------------ luồng A1: thêm từ Excel
  const excelDialog = (page: Page) => page.getByRole("dialog", { name: "Thêm mới từ Excel" });
  async function importExcel(page: Page, name: string) {
    await page.getByRole("button", { name: "Thêm mới từ Excel" }).click();
    await expect(excelDialog(page)).toBeVisible();
    await excelDialog(page).locator('input[type="file"]').setInputFiles(file(name));
    const importBtn = excelDialog(page).getByRole("button", { name: "Import", exact: true });
    if (await importBtn.isEnabled()) await importBtn.click();
    else note(`Nút "Import" bị vô hiệu hóa sau khi chọn tệp ${name}`);
  }
  const importedCount = async (cccds: string[]) =>
    (await sql("select count(*)::int n from employees where national_id = any($1)", [cccds]))[0].n as number;

  test("TC_UC1.31_34 – Excel – tệp không phải .xlsx", async ({ page }) => {
    await importExcel(page, "ds_nhansu.csv");
    await expectMessage(page, "Định dạng file không hợp lệ");
    expect(await importedCount(["001086012301"]), "không tạo hồ sơ nào").toBe(0);
  });

  test("TC_UC1.31_35 – Excel – sai cấu trúc cột", async ({ page }) => {
    const [{ n: before }] = await sql("select count(*)::int n from employees");
    await importExcel(page, "ds_sai_cot.xlsx");
    await expectMessage(page, "File không đúng cấu trúc cột của file mẫu");
    const [{ n: after }] = await sql("select count(*)::int n from employees");
    expect(after, "không tạo hồ sơ nào").toBe(before);
  });

  test("TC_UC1.31_36 – Excel – có dòng dữ liệu lỗi", async ({ page }) => {
    await importExcel(page, "ds_5_thieu.xlsx");
    await expect(excelDialog(page).locator("tbody tr").first(), "hiện bảng lỗi theo dòng").toBeVisible();
    for (const [row, msg] of [["3", "Email không được để trống"], ["5", "Ngày không hợp lệ"]]) {
      const shown = (await excelDialog(page).locator("tbody tr").allInnerTexts()).map((t) => t.replace(/\s+/g, " ").trim());
      expect.soft(shown.some((t) => t.trim().startsWith(row) && t.includes(msg)), `báo "Dòng ${row}: ${msg}" (hệ thống hiển thị: ${shown.join(" | ")})`).toBe(true);
    }
    expect(await importedCount(["001086012311", "001086012312", "001086012313", "001086012314", "001086012315"]), "không tạo hồ sơ nào (kể cả 3 dòng đúng)").toBe(0);
    await expect(excelDialog(page), "quay lại bước tải tệp").toBeVisible();
  });

  test("TC_UC1.31_37 – Excel – file mẫu hợp lệ", async ({ page }) => {
    await page.getByRole("button", { name: "Thêm mới từ Excel" }).click();
    await expect(excelDialog(page).getByText("Tải về file mẫu theo định dạng quy định"), "có liên kết tải file mẫu").toBeVisible();
    await excelDialog(page).locator('input[type="file"]').setInputFiles(file("ds_3_nhansu.xlsx"));
    const expectedCodes = await nextStaffCodes(3);
    await excelDialog(page).getByRole("button", { name: "Import", exact: true }).click();
    await expectMessage(page, "thành công");
    const rows = await sql(
      "select staff_code, contract_status, work_status from employees where national_id = any($1) order by national_id",
      [["001086012301", "001086012302", "001086012303"]],
    );
    expect(rows, "tạo 3 hồ sơ").toHaveLength(3);
    expect(rows.map((r) => r.staff_code), `sinh 3 mã liên tiếp ${expectedCodes.join(" → ")}`).toEqual(expectedCodes);
    for (const r of rows) {
      expect([r.contract_status, r.work_status], '"Chưa hợp đồng", "Đang chờ xét"').toEqual(["none", "pending"]);
    }
    test.info().annotations.push({ type: "Mã cán bộ được sinh", description: rows.map((r) => r.staff_code).join(", ") });
  });

  // ------------------------------------------------------------------ các ca bổ sung
  /** Lỗi + đánh dấu mục + không tạo hồ sơ (như vòng lặp ca không hợp lệ). */
  async function expectRejected(page: Page, message: string, before: number, tab?: string) {
    await expectMessage(page, message);
    if (tab) {
      await expect
        .soft(page.locator("span", { hasText: tab }).filter({ hasText: "(có lỗi)" }), `đánh dấu mục ${tab}`)
        .toHaveCount(1);
    }
    await expect(input(page, "fullName"), "quay lại biểu mẫu, giữ dữ liệu").toBeVisible();
    const [{ n: after }] = await sql("select count(*)::int n from employees");
    expect(after, "không tạo hồ sơ").toBe(before);
  }

  test("TC_UC1.31_38 – Hủy ở luồng Excel", async ({ page }) => {
    await page.getByRole("button", { name: "Thêm mới từ Excel" }).click();
    await expect(excelDialog(page)).toBeVisible();
    await excelDialog(page).locator('input[type="file"]').setInputFiles(file("ds_3_nhansu.xlsx"));
    await excelDialog(page).getByRole("button", { name: "Hủy" }).click();
    await expect(excelDialog(page)).toBeHidden();
    await expect(page, "quay lại danh sách nhân sự").toHaveURL(/\/employees\/?(\?.*)?$/);
    expect(await importedCount(["001086012301", "001086012302", "001086012303"]), "không tạo hồ sơ nào").toBe(0);
  });

  test("TC_UC1.31_40 – Hai trường cùng sai – chỉ báo trường đầu tiên", async ({ page }) => {
    const [{ n: before }] = await sql("select count(*)::int n from employees");
    await openForm(page);
    await fillForm(page, { ...STD, fullName: "", email: "" });
    await save(page);
    await expectRejected(page, MSG.nameEmpty, before, "THÔNG TIN CÁ NHÂN");
    await expect(page.getByText(MSG.emailEmpty), "không báo lỗi Email").toHaveCount(0);
    await expect(input(page, "phone"), "các trường khác giữ dữ liệu đã nhập").toHaveValue(STD.phone);
    await expect(input(page, "nationalId")).toHaveValue(STD.cccd);
  });

  test("TC_UC1.31_45 – Thông tin gia đình 0 dòng", async ({ page }) => {
    const [{ n: before }] = await sql("select count(*)::int n from employees");
    await openForm(page);
    await fillForm(page, STD);
    await section(page, "THÔNG TIN GIA ĐÌNH").locator("button:has(svg.lucide-minus)").first().click(); // xóa hết, 0 dòng
    await expect(input(page, "familyMembers.0.fullName")).toHaveCount(0);
    await save(page);
    await expectRejected(page, "Thông tin gia đình không được để trống", before, "THÔNG TIN GIA ĐÌNH");
  });

  test("TC_UC1.31_56 – Tích Người nước ngoài, nhập sai rồi bỏ tích", async ({ page }) => {
    const d = { ...STD, cccd: "001085012405", foreign: { ...FOREIGN, visa: "" } };
    await openForm(page);
    await fillForm(page, d);
    await section(page, "NGƯỜI NƯỚC NGOÀI").getByRole("checkbox").uncheck();
    await expect(
      page.locator('[name="visaNumber"], [name="visaExpiry"], [name="passportNumber"], [name="passportExpiry"], [name="workPermitNumber"], [name="workPermitExpiry"], #work-permit-pdf'),
      "bỏ tích thì 7 trường mở rộng ẩn đi",
    ).toHaveCount(0);
    const [expectedCode] = await nextStaffCodes(1);
    await save(page);
    await expectMessageSoft(page, MSG.success);
    await expect(page.getByText(MSG.visa), 'không báo "Số Visa không được để trống"').toHaveCount(0);
    const e = await employeeByCccd(d.cccd);
    expect(e, "đã tạo hồ sơ").not.toBeNull();
    expect(e.staff_code).toBe(expectedCode);
    expect(e.is_foreigner, "không phải người nước ngoài").toBe(false);
    expect([e.visa_number, e.passport_number, e.work_permit_number], "không lưu trường mở rộng").toEqual([null, null, null]);
  });

  test("TC_UC1.31_57 – Excel – tệp không có dòng dữ liệu", async ({ page }) => {
    const [{ n: before }] = await sql("select count(*)::int n from employees");
    await importExcel(page, "ds_rong.xlsx");
    await expectMessage(page, "File không có dữ liệu");
    const [{ n: after }] = await sql("select count(*)::int n from employees");
    expect(after, "không tạo hồ sơ nào").toBe(before);
  });

  for (const [id, title, name, row, msg, cccds] of [
    ["TC_UC1.31_58", "Excel – dòng có CCCD đã tồn tại trong CSDL", "ds_trung_csdl.xlsx", "2", "Số CCCD/CMND đã tồn tại", ["001086012321", "001086012323"]],
    ["TC_UC1.31_59", "Excel – hai dòng trùng CCCD trong cùng tệp", "ds_trung_tep.xlsx", "3", "Số CCCD/CMND bị trùng với dòng 2", ["001086012331", "001086012310"]],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await importExcel(page, name);
      // "Dòng n: …" có thể hiện ở thông báo hoặc ở bảng lỗi theo dòng (như TC_UC1.31_36)
      const found = async () => {
        const rows = (await excelDialog(page).locator("tbody tr").allInnerTexts()).map((t) => t.replace(/\s+/g, " ").trim());
        const msgs = await shownMessages(page);
        return { ok: rows.some((t) => t.startsWith(row) && t.includes(msg)) || msgs.some((t) => t.includes(`Dòng ${row}: ${msg}`)), shown: [...msgs, ...rows] };
      };
      await expect.poll(async () => (await found()).ok).toBe(true).catch(() => {});
      const r = await found();
      expect.soft(r.ok, `báo "Dòng ${row}: ${msg}" (hệ thống hiển thị: ${r.shown.join(" | ") || "không có thông báo nào"})`).toBe(true);
      expect(await importedCount([...cccds]), "không tạo hồ sơ nào (kể cả dòng đúng)").toBe(0);
    });
  }
});
