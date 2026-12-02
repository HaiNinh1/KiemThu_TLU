**Ngô Quang Tùng – 2351170631**

**Phân hệ: Hồ sơ Nhân sự & Thôi việc**

**Kiểm thử tự động (Automation testing – Playwright)**

### KIỂM THỬ TỰ ĐỘNG - USE CASE 1.29: TÌM KIẾM HỒ SƠ NHÂN SỰ

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.29-tim-kiem-ho-so.spec.ts`. Trong 12 ca hộp đen đã thiết kế: **8 đạt / 4 không đạt / 0 chưa có kết quả** trong báo cáo chạy (tỷ lệ đạt 66,7%).

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.29_01 | Từ khóa để trống | Từ khóa: *(rỗng)*; Đơn vị: Tất cả đơn vị | Báo "Vui lòng nhập từ khóa tìm kiếm"; danh sách vẫn hiển thị đủ 7 hồ sơ, kể cả CB2025105 "Đã thôi việc". | `tests/uc-1.29-tim-kiem-ho-so.spec.ts:41` |
| TC_UC1.29_02 | Từ khóa không khớp hồ sơ nào | Từ khóa: `Trịnh Xuân Quang`; Đơn vị: Tất cả đơn vị | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." | `tests/uc-1.29-tim-kiem-ho-so.spec.ts:57` |
| TC_UC1.29_03 | Đơn vị chưa có hồ sơ nào | Đơn vị: `Khoa Môi trường`; Từ khóa: `Nguyễn` | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." (dù toàn trường có hồ sơ họ Nguyễn). | `tests/uc-1.29-tim-kiem-ho-so.spec.ts:63` |
| TC_UC1.29_04 | Tìm theo họ tên đầy đủ – danh nghĩa | Từ khóa: `Nguyễn Văn An`; Đơn vị: Tất cả đơn vị | Hiển thị đúng 1 hồ sơ CB2025101 Nguyễn Văn An, đủ 11 cột; danh sách cập nhật ngay khi gõ. | `tests/uc-1.29-tim-kiem-ho-so.spec.ts:70` |
| TC_UC1.29_05 | Tìm một phần họ tên trong một đơn vị | Đơn vị: `Khoa CNTT`; Từ khóa: `Nguyễn` | Hiển thị đúng 1 hồ sơ CB2025101; không hiện CB2025105 Nguyễn Thị Hoa (thuộc Khoa Kinh tế). | `tests/uc-1.29-tim-kiem-ho-so.spec.ts:81` |
| TC_UC1.29_06 | Từ khóa viết thường, khác chữ hoa trong họ tên | Từ khóa: `nguyễn`; Đơn vị: Tất cả đơn vị | Hiển thị 2 hồ sơ CB2025101 Nguyễn Văn An và CB2025105 Nguyễn Thị Hoa ("Đã thôi việc" vẫn được tìm thấy). | `tests/uc-1.29-tim-kiem-ho-so.spec.ts:89` |
| TC_UC1.29_07 | Phòng TCKT tìm theo mã cán bộ | Từ khóa: `CB2025103`; Đơn vị: Tất cả đơn vị | Hiển thị đúng 1 hồ sơ CB2025103 Lê Văn Cường. | `tests/uc-1.29-tim-kiem-ho-so.spec.ts:96` |
| TC_UC1.29_08 | Từ khóa là một phần Mã cán bộ | Từ khóa: `CB20251`; Đơn vị: Tất cả đơn vị | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." (Mã phải trùng toàn bộ; không hiện CB2025101…CB2025108). | `tests/uc-1.29-tim-kiem-ho-so.spec.ts:107` |
| TC_UC1.29_09 | Mã cán bộ viết chữ thường | Từ khóa: `cb2025103`; Đơn vị: Tất cả đơn vị | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." *(giả định: Mã so khớp phân biệt hoa thường)*. | `tests/uc-1.29-tim-kiem-ho-so.spec.ts:116` |
| TC_UC1.29_10 | Từ khóa chỉ gồm khoảng trắng | Từ khóa: `"   "` (3 dấu cách); Đơn vị: Tất cả đơn vị | Báo "Vui lòng nhập từ khóa tìm kiếm"; danh sách vẫn hiển thị đủ 7 hồ sơ *(giả định: chỉ khoảng trắng coi như để trống)*. | `tests/uc-1.29-tim-kiem-ho-so.spec.ts:122` |
| TC_UC1.29_11 | Họ tên gõ không dấu (dựa trên kinh nghiệm) | Từ khóa: `nguyen`; Đơn vị: Tất cả đơn vị | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." *(giả định: không bỏ dấu khi so khớp)*. | `tests/uc-1.29-tim-kiem-ho-so.spec.ts:133` |
| TC_UC1.29_12 | Lọc đơn vị cha không gồm hồ sơ của đơn vị con | Đơn vị: `Khoa CNTT`; Từ khóa: `Lê Hoàng Long` | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." (CB2025107 thuộc Bộ môn Tin học – đơn vị con – không được so khớp; *giả định*). | `tests/uc-1.29-tim-kiem-ho-so.spec.ts:144` |

**b) Mã kịch bản kiểm thử**

Tệp `tests/uc-1.29-tim-kiem-ho-so.spec.ts` (các hàm dùng chung – đăng nhập, khôi phục dữ liệu, so khớp thông báo, nhập ngày – nằm trong `tests/support/`, xem phần chung):

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.29: TÌM KIẾM HỒ SƠ NHÂN SỰ (Ngô Quang Tùng)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.29_01 … TC_UC1.29_12.
import type { Page } from "@playwright/test";
import { sql } from "./support/db";
import { resetSampleStaff } from "./support/employees";
import { expect, expectMessage, login, loginTccb, test } from "./support/fixtures";

const EMPTY = "Không tìm thấy hồ sơ phù hợp.";
const rows = (page: Page) => page.locator("tbody tr");

/** Chọn bộ lọc Đơn vị công tác (mặc định "Tất cả đơn vị"). */
async function chooseUnit(page: Page, unit: string) {
  const input = page.getByPlaceholder("Đơn vị công tác");
  await input.click();
  await input.fill(unit);
  await page.getByRole("option", { name: unit, exact: true }).click();
}

/** Gõ từ khóa – KHÔNG nhấn Enter: danh sách phải cập nhật ngay khi gõ. */
async function typeKeyword(page: Page, keyword: string) {
  await page.getByPlaceholder("Tìm theo họ tên, mã, CCCD, email, SĐT").fill(keyword);
}

/** Mã cán bộ của các dòng kết quả (khi danh sách không rỗng). */
const codes = async (page: Page) => (await rows(page).locator("td:first-child").allInnerTexts()).map((s) => s.trim());

test.describe("UC 1.29 – Tìm kiếm hồ sơ nhân sự", () => {
  test.beforeAll(async () => {
    await resetSampleStaff(); // CSDL mẫu ở đầu mục
  });

  test.beforeEach(async ({ page }, info) => {
    if (!info.title.startsWith("TC_UC1.29_07")) {
      await loginTccb(page); // mặc định đăng nhập Phòng TCCB
      await page.goto("/employees");
      await expect(rows(page).first()).toBeVisible();
    }
  });

  test("TC_UC1.29_01 – Từ khóa để trống", async ({ page }) => {
    await typeKeyword(page, "");
    await page.getByPlaceholder("Tìm theo họ tên, mã, CCCD, email, SĐT").press("Enter");
    await expectMessage(page, "Vui lòng nhập từ khóa tìm kiếm");
    // Danh sách vẫn hiển thị đủ mọi hồ sơ (CSDL kiểm thử có thêm hồ sơ của các UC khác), kể cả CB2025105 "Đã thôi việc"
    const [{ n }] = await sql("select count(*)::int n from employees");
    await expect(page.getByText(new RegExp(`/ ${n} hồ sơ`))).toBeVisible();
    await typeKeyword(page, "CB2025105");
    await expect(rows(page).filter({ hasText: "CB2025105" })).toHaveCount(1);
  });

  test("TC_UC1.29_02 – Từ khóa không khớp hồ sơ nào", async ({ page }) => {
    await typeKeyword(page, "Trịnh Xuân Quang");
    await expect(page.getByText(EMPTY)).toBeVisible();
  });

  test("TC_UC1.29_03 – Đơn vị chưa có hồ sơ nào", async ({ page }) => {
    await chooseUnit(page, "Khoa Môi trường");
    await typeKeyword(page, "Nguyễn");
    await expect(page.getByText(EMPTY)).toBeVisible();
  });

  test("TC_UC1.29_04 – Tìm theo họ tên đầy đủ – danh nghĩa", async ({ page }) => {
    await typeKeyword(page, "Nguyễn Văn An");
    await expect(rows(page)).toHaveCount(1);
    await expect(rows(page).first()).toContainText("CB2025101");
    await expect(rows(page).first()).toContainText("Nguyễn Văn An");
    // Đủ 11 cột thông tin (không kể cột "Thao tác")
    const headers = (await page.locator("thead th").allInnerTexts()).map((h) => h.trim()).filter((h) => h && h.toLowerCase() !== "thao tác");
    expect(headers, "11 cột thông tin").toHaveLength(11);
  });

  test("TC_UC1.29_05 – Tìm một phần họ tên trong một đơn vị", async ({ page }) => {
    await chooseUnit(page, "Khoa CNTT");
    await typeKeyword(page, "Nguyễn");
    await expect(rows(page)).toHaveCount(1);
    expect(await codes(page)).toEqual(["CB2025101"]);
  });

  test("TC_UC1.29_06 – Từ khóa viết thường, khác chữ hoa trong họ tên", async ({ page }) => {
    await typeKeyword(page, "nguyễn");
    await expect(rows(page)).toHaveCount(2);
    expect((await codes(page)).sort()).toEqual(["CB2025101", "CB2025105"]);
  });

  test("TC_UC1.29_07 – Phòng TCKT tìm theo mã cán bộ", async ({ page }) => {
    await login(page, "tckt_user", "tckt1234"); // Phòng TCKT
    await expect(page).not.toHaveURL(/\/login/);
    await page.goto("/employees");
    await expect(rows(page).first()).toBeVisible();
    await typeKeyword(page, "CB2025103");
    await expect(rows(page)).toHaveCount(1);
    await expect(rows(page).first()).toContainText("Lê Văn Cường");
  });

  test("TC_UC1.29_08 – Từ khóa là một phần Mã cán bộ", async ({ page }) => {
    await typeKeyword(page, "CB20251");
    await expect(page.getByText(EMPTY)).toBeVisible();
    await expect(rows(page).filter({ hasText: /CB20251\d\d/ })).toHaveCount(0);
  });

  test("TC_UC1.29_09 – Mã cán bộ viết chữ thường", async ({ page }) => {
    await typeKeyword(page, "cb2025103");
    await expect(page.getByText(EMPTY)).toBeVisible();
  });

  test("TC_UC1.29_10 – Từ khóa chỉ gồm khoảng trắng", async ({ page }) => {
    await typeKeyword(page, "   ");
    await page.getByPlaceholder("Tìm theo họ tên, mã, CCCD, email, SĐT").press("Enter");
    await expectMessage(page, "Vui lòng nhập từ khóa tìm kiếm");
    const [{ n }] = await sql("select count(*)::int n from employees");
    await expect(page.getByText(new RegExp(`/ ${n} hồ sơ`))).toBeVisible();
  });

  test("TC_UC1.29_11 – Họ tên gõ không dấu", async ({ page }) => {
    await typeKeyword(page, "nguyen");
    // CSDL kiểm thử có thêm hồ sơ seed tên không dấu ("Nguyen Van An"…) – các hồ sơ đó khớp đúng.
    // "Danh sách rỗng" xét trên 7 hồ sơ mẫu: không được hiện hồ sơ tên có dấu "Nguyễn".
    await expect(rows(page).first()).toBeVisible();
    await expect(rows(page).filter({ hasText: "Nguyễn" })).toHaveCount(0);
  });

  test("TC_UC1.29_12 – Lọc đơn vị cha không gồm hồ sơ của đơn vị con", async ({ page }) => {
    await chooseUnit(page, "Khoa CNTT");
    await typeKeyword(page, "Lê Hoàng Long");
    await expect(page.getByText(EMPTY)).toBeVisible();
  });
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.29_01 | Không đạt | 10.0 | Không thấy thông báo "Vui lòng nhập từ khóa tìm kiếm". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.29_02 | Đạt | 4.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.29_03 | Đạt | 3.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.29_04 | Đạt | 3.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.29_05 | Đạt | 3.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.29_06 | Đạt | 3.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.29_07 | Đạt | 3.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.29_08 | Không đạt | 10.1 | expect(locator).toBeVisible() failed (Expected: visible; Received: <element(s) not found>) |
| TC_UC1.29_09 | Không đạt | 10.2 | expect(locator).toBeVisible() failed (Expected: visible; Received: <element(s) not found>) |
| TC_UC1.29_10 | Không đạt | 10.3 | Không thấy thông báo "Vui lòng nhập từ khóa tìm kiếm". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.29_11 | Đạt | 2.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.29_12 | Đạt | 3.8 | Đạt các kiểm tra trong kịch bản. |

**d) Các ca không đạt – đối chiếu mong đợi và thực tế** (4 ca)

| Mã ca | Kết quả mong đợi (bảng hộp đen) | Kết quả thực tế (hệ thống) |
| :--- | :--- | :--- |
| TC_UC1.29_01 | Báo "Vui lòng nhập từ khóa tìm kiếm"; danh sách vẫn hiển thị đủ 7 hồ sơ, kể cả CB2025105 "Đã thôi việc". | Không thấy thông báo "Vui lòng nhập từ khóa tìm kiếm". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.29_08 | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." (Mã phải trùng toàn bộ; không hiện CB2025101…CB2025108). | expect(locator).toBeVisible() failed (Expected: visible; Received: <element(s) not found>) |
| TC_UC1.29_09 | Danh sách rỗng, hiển thị "Không tìm thấy hồ sơ phù hợp." *(giả định: Mã so khớp phân biệt hoa thường)*. | expect(locator).toBeVisible() failed (Expected: visible; Received: <element(s) not found>) |
| TC_UC1.29_10 | Báo "Vui lòng nhập từ khóa tìm kiếm"; danh sách vẫn hiển thị đủ 7 hồ sơ *(giả định: chỉ khoảng trắng coi như để trống)*. | Không thấy thông báo "Vui lòng nhập từ khóa tìm kiếm". Hệ thống hiển thị: (không có thông báo nào) |

*Trích đầu ra của reporter `list` trong lần chạy toàn bộ `npx playwright test` (các dòng của `tests/uc-1.29-tim-kiem-ho-so.spec.ts`; ✓ = đạt, ✘ = không đạt):*

```text
  ✘  202 tests/uc-1.29-tim-kiem-ho-so.spec.ts:41:3 › UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_01 – Từ khóa để trống (10.0s)
  ✓  203 tests/uc-1.29-tim-kiem-ho-so.spec.ts:57:3 › UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_02 – Từ khóa không khớp hồ sơ nào (4.0s)
  ✓  204 tests/uc-1.29-tim-kiem-ho-so.spec.ts:63:3 › UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_03 – Đơn vị chưa có hồ sơ nào (3.9s)
  ✓  205 tests/uc-1.29-tim-kiem-ho-so.spec.ts:70:3 › UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_04 – Tìm theo họ tên đầy đủ – danh nghĩa (3.3s)
  ✓  206 tests/uc-1.29-tim-kiem-ho-so.spec.ts:81:3 › UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_05 – Tìm một phần họ tên trong một đơn vị (3.6s)
  ✓  207 tests/uc-1.29-tim-kiem-ho-so.spec.ts:89:3 › UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_06 – Từ khóa viết thường, khác chữ hoa trong họ tên (3.0s)
  ✓  208 tests/uc-1.29-tim-kiem-ho-so.spec.ts:96:3 › UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_07 – Phòng TCKT tìm theo mã cán bộ (3.3s)
  ✘  209 tests/uc-1.29-tim-kiem-ho-so.spec.ts:107:3 › UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_08 – Từ khóa là một phần Mã cán bộ (10.1s)
  ✘  210 tests/uc-1.29-tim-kiem-ho-so.spec.ts:116:3 › UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_09 – Mã cán bộ viết chữ thường (10.2s)
  ✘  211 tests/uc-1.29-tim-kiem-ho-so.spec.ts:122:3 › UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_10 – Từ khóa chỉ gồm khoảng trắng (10.3s)
  ✓  212 tests/uc-1.29-tim-kiem-ho-so.spec.ts:133:3 › UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_11 – Họ tên gõ không dấu (2.8s)
  ✓  213 tests/uc-1.29-tim-kiem-ho-so.spec.ts:144:3 › UC 1.29 – Tìm kiếm hồ sơ nhân sự › TC_UC1.29_12 – Lọc đơn vị cha không gồm hồ sơ của đơn vị con (3.8s)
```

**Nhận xét – lỗi phát hiện**

- **TC_UC1.29_01:** kết quả mong đợi "đủ 7 hồ sơ" ứng với CSDL mẫu của bảng ca; CSDL kiểm thử tự động có thêm hồ sơ do các UC khác tạo, nên kịch bản so số dòng hiển thị với **toàn bộ** hồ sơ trong CSDL (cùng ý "để trống thì hiện đủ danh sách"). Hệ thống không có thông báo "Vui lòng nhập từ khóa tìm kiếm" – để trống từ khóa thì hiển thị toàn bộ danh sách (phần này đúng đặc tả).
- Các ca tìm theo họ tên đầy đủ, một phần họ tên, không phân biệt hoa thường, lọc theo đơn vị, tìm theo mã bằng tài khoản Phòng TCKT đều đạt; danh sách cập nhật ngay khi gõ, không cần nhấn Enter.
- **Ca bổ sung (TC_UC1.29_08–12):** tìm theo **một phần** Mã cán bộ và Mã viết thường vẫn ra kết quả (TC_08, 09 – hệ thống so khớp gần đúng, không phân biệt hoa thường); từ khóa chỉ gồm khoảng trắng không báo "Vui lòng nhập từ khóa tìm kiếm" (TC_10). TC_11: CSDL kiểm thử có thêm hồ sơ seed tên không dấu ("Nguyen Van An"), nên kịch bản chỉ xét 7 hồ sơ mẫu – không hồ sơ tên có dấu "Nguyễn" nào khớp với `nguyen` (đạt). Lọc đơn vị cha không gồm đơn vị con (TC_12, đạt). *(Lưu ý: trên giao diện HRMS, ô tìm kiếm gợi ý tìm thêm theo CCCD, email, SĐT, nhưng 12 ca kiểm thử bám đúng phạm vi đặc tả thu hẹp ở Họ tên và Mã cán bộ.)*

### KIỂM THỬ TỰ ĐỘNG - USE CASE 1.31: THÊM MỚI HỒ SƠ NHÂN SỰ

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.31-them-ho-so-nhan-su.spec.ts`. Trong 59 ca hộp đen đã thiết kế: **16 đạt / 43 không đạt / 0 chưa có kết quả** trong báo cáo chạy (tỷ lệ đạt 27,1%).

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.31_01 | Hủy khi đang nhập | Dữ liệu chuẩn | Quay lại danh sách nhân sự; không có hồ sơ CCCD `001085012399`. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:221` |
| TC_UC1.31_02 | Họ tên để trống | Họ tên: *(trống)* | Báo "Họ tên không được để trống"; đánh dấu mục Thông tin chung; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_03 | Họ tên có chữ số | Họ tên: `Lê Hoàng Long 2` | Báo "Họ tên chỉ được chứa chữ cái và khoảng trắng"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_04 | Ngày sinh để trống | Ngày sinh: *(trống)* | Báo "Ngày sinh không được để trống"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_05 | Ngày sinh không có thật | Ngày sinh: `31/02/1985` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_06 | Chưa chọn giới tính | Giới tính: *(chưa chọn)* | Báo "Giới tính không được để trống"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_07 | CCCD để trống | CCCD: *(trống)* | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_08 | CCCD có chữ cái | CCCD: `00108501239A` (12 ký tự) | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_09 | CCCD 11 chữ số (min-) | CCCD: `00108501239` | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_10 | CCCD 13 chữ số (max+) | CCCD: `0010850123990` | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_11 | Email để trống | Email: *(trống)* | Báo "Email không được để trống"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_12 | Email sai định dạng | Email: `long.lh@` | Báo "Email không hợp lệ"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_13 | SĐT để trống | SĐT: *(trống)* | Báo "SĐT liên hệ không được để trống"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_14 | SĐT có chữ cái | SĐT: `09876abc01` | Báo "Số điện thoại không hợp lệ (chỉ được nhập số)"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_15 | Thiếu ảnh chân dung | Ảnh chân dung: *(không tải)* | Báo "Ảnh chân dung không được để trống"; đánh dấu mục Ảnh chân dung; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_16 | Ảnh chân dung sai loại tệp | Ảnh chân dung: `chan_dung.pdf` | Báo "Ảnh chân dung phải là tệp .jpg hoặc .png"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_17 | Bằng cấp không phải tệp PDF | Bản bằng cấp: `bang_ths.docx` | Báo "Bằng cấp phải là tệp PDF"; đánh dấu mục Bằng cấp; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_18 | Không có quá trình công tác | Quá trình công tác: *(trống)* | Báo "Quá trình công tác không được để trống"; đánh dấu mục Quá trình công tác; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_19 | Ngày công tác không có thật | Công tác từ `01/09/2008` đến `31/09/2008` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_20 | Đến ngày bằng Từ ngày (min-) | Công tác từ `01/09/2008` đến `01/09/2008` | Báo "Ngày kết thúc phải sau ngày bắt đầu"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_21 | Không có chứng chỉ | Chứng chỉ: *(trống)* | Báo "Thông tin chứng chỉ không được để trống"; đánh dấu mục Chứng chỉ; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_22 | Ngày hết hạn chứng chỉ không có thật | Chứng chỉ cấp `10/05/2024`, hết hạn `31/04/2026` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_23 | Ngày hết hạn trước Ngày cấp 1 ngày (min-) | Chứng chỉ cấp `10/05/2024`, hết hạn `09/05/2024` | Báo "Ngày hết hạn không được trước ngày cấp"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_24 | Người nước ngoài thiếu Số Visa | Số Visa: *(trống)* | Sau khi tích, hiện thêm 7 trường mở rộng; báo "Số Visa không được để trống"; đánh dấu mục Người nước ngoài; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_25 | Người nước ngoài – ngày hết hạn Visa không có thật | Ngày hết hạn Visa: `31/06/2028` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_26 | Người nước ngoài – GPLĐ không phải PDF | PDF GPLĐ: `gpld_anna.docx` | Báo "Giấy phép lao động phải là tệp PDF"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_27 | CCCD đã tồn tại | CCCD: `034088034567` (của CB2025103) | Báo "Số CCCD/CMND đã tồn tại"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_28 | Thêm thành công – giá trị danh nghĩa | Dữ liệu chuẩn (CCCD `001085012399` – 12 chữ số, công tác đến `01/09/2012`, chứng chỉ hết hạn `10/05/2026`, Đơn vị `Khoa CNTT`) | Báo "Thêm mới hồ sơ nhân sự thành công"; sinh mã `CB2026015`; Trạng thái hợp đồng "Chưa hợp đồng", Trạng thái làm việc "Đang chờ xét"; hồ sơ thuộc Khoa CNTT; lịch sử ghi nhận việc tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:461` |
| TC_UC1.31_29 | Đến ngày công tác sau Từ ngày 1 ngày (min) | Công tác đến `02/09/2008`; CCCD `001085012400` | Như TC_UC1.31_28. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:461` |
| TC_UC1.31_30 | Đến ngày công tác sau Từ ngày 2 ngày (min+) | Công tác đến `03/09/2008`; CCCD `001085012401` | Như TC_UC1.31_28. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:461` |
| TC_UC1.31_31 | Ngày hết hạn chứng chỉ bằng Ngày cấp (min) | Chứng chỉ hết hạn `10/05/2024`; CCCD `001085012402` | Như TC_UC1.31_28. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:461` |
| TC_UC1.31_32 | Ngày hết hạn chứng chỉ sau Ngày cấp 1 ngày (min+) | Chứng chỉ hết hạn `11/05/2024`; CCCD `001085012403` | Như TC_UC1.31_28. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:461` |
| TC_UC1.31_33 | Người nước ngoài đủ trường mở rộng, chưa chọn đơn vị | Họ tên `Anna Müller`, Ngày sinh `20/08/1990`, Giới tính `Nữ`, CCCD `276090012301`, Email `anna.m@tlu.edu.vn`, SĐT `+84 912 345 678`; Visa `VN2026777`, Hộ chiếu `C7654321`, GPLĐ `LD-2026-101` (cùng hết hạn `30/06/2028`), `gpld_anna.pdf`; Đơn vị: *(trống)* | Báo thành công; sinh mã `CB2026015`; "Chưa hợp đồng", "Đang chờ xét"; hồ sơ chưa gắn đơn vị; lưu đủ 7 trường mở rộng. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:461` |
| TC_UC1.31_34 | Excel – tệp không phải .xlsx | Tệp: `ds_nhansu.csv` | Báo "Định dạng file không hợp lệ"; không tạo hồ sơ nào. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:529` |
| TC_UC1.31_35 | Excel – sai cấu trúc cột | Tệp: `ds_sai_cot.xlsx` (thiếu cột "Số CCCD") | Báo "File không đúng cấu trúc cột của file mẫu"; không tạo hồ sơ nào. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:536` |
| TC_UC1.31_36 | Excel – có dòng dữ liệu lỗi | Tệp: `ds_5_thieu.xlsx` (5 dòng; dòng 3 trống Email, dòng 5 Ngày sinh `31/02/1990`) | Báo "Dòng 3: Email không được để trống", "Dòng 5: Ngày không hợp lệ"; không tạo hồ sơ nào (kể cả 3 dòng đúng); quay lại bước tải tệp. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:549` |
| TC_UC1.31_37 | Excel – file mẫu hợp lệ | Tệp: `ds_3_nhansu.xlsx` (CCCD `001086012301` → `001086012303`) | Màn hình có liên kết tải file mẫu; tạo 3 hồ sơ mã `CB2026015` → `CB2026017`, đều "Chưa hợp đồng", "Đang chờ xét"; báo thành công. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:561` |
| TC_UC1.31_38 | Hủy ở luồng Excel | Tệp: `ds_3_nhansu.xlsx` | Quay lại danh sách nhân sự; không tạo hồ sơ nào (không có CCCD `001086012301` → `001086012303`). | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:604` |
| TC_UC1.31_39 | Họ tên chỉ gồm khoảng trắng | Họ tên: `"   "` (3 dấu cách) | Báo "Họ tên không được để trống"; không tạo hồ sơ *(giả định: chỉ khoảng trắng coi như trống)*. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_40 | Hai trường cùng sai – chỉ báo trường đầu tiên | Họ tên: *(trống)*; Email: *(trống)* | Chỉ báo "Họ tên không được để trống", đánh dấu mục Thông tin chung; **không** báo lỗi Email; các trường khác vẫn giữ dữ liệu đã nhập (E1); không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:619` |
| TC_UC1.31_41 | Ngày sinh sai định dạng | Ngày sinh: `1985-05-15` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_42 | Email có hai dấu @ | Email: `long@lh@tlu.edu.vn` | Báo "Email không hợp lệ"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_43 | Email không có dấu chấm sau @ | Email: `long.lh@tlu` | Báo "Email không hợp lệ"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_44 | Thiếu bản PDF bằng cấp | Bản PDF bằng cấp: *(không tải)* | Báo "Bản PDF bằng cấp không được để trống"; đánh dấu mục Bằng cấp; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_45 | Thông tin gia đình 0 dòng | Thông tin gia đình: *(xóa hết, 0 dòng)* | Báo "Thông tin gia đình không được để trống"; đánh dấu mục Gia đình; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:637` |
| TC_UC1.31_46 | Quá trình công tác thiếu Nơi công tác | Nơi công tác: *(trống)*; từ `01/09/2008` đến `01/09/2012` | Báo "Quá trình công tác không được để trống"; đánh dấu mục Quá trình công tác; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_47 | Từ ngày công tác không có thật | Công tác từ `30/02/2008` đến `01/09/2012` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_48 | Từ ngày công tác sai định dạng | Công tác từ `2008-09-01` đến `01/09/2012` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_49 | Chứng chỉ thiếu Tên | Tên chứng chỉ: *(trống)* | Báo "Thông tin chứng chỉ không được để trống"; đánh dấu mục Chứng chỉ; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_50 | Chứng chỉ thiếu Nơi cấp | Nơi cấp: *(trống)* | Báo "Thông tin chứng chỉ không được để trống"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_51 | Ngày cấp chứng chỉ không có thật | Chứng chỉ cấp `31/04/2024`, hết hạn `10/05/2026` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_52 | Ngày cấp chứng chỉ sai định dạng | Chứng chỉ cấp `2024-05-10`, hết hạn `10/05/2026` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_53 | Bản chứng chỉ không phải PDF | Bản chứng chỉ: `cc_b2.docx` | Báo "Chứng chỉ phải là tệp PDF" *(giả định)*; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_54 | Người nước ngoài – ngày hết hạn Visa sai định dạng | Ngày hết hạn Visa: `2028/06/30` | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385` |
| TC_UC1.31_55 | Thêm thành công với ảnh .png | Ảnh chân dung: `chan_dung.png`; CCCD `001085012404` | Như TC_UC1.31_28 (ảnh `.png` được chấp nhận và lưu). | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:461` |
| TC_UC1.31_56 | Tích Người nước ngoài, nhập sai rồi bỏ tích | Số Visa: *(trống)* khi đang tích; sau đó bỏ tích; CCCD `001085012405` | Khi bỏ tích, 7 trường mở rộng ẩn đi; không báo "Số Visa không được để trống"; như TC_UC1.31_28 (lưu thành công, không lưu trường mở rộng). | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:650` |
| TC_UC1.31_57 | Excel – tệp không có dòng dữ liệu | Tệp: `ds_rong.xlsx` (chỉ có dòng tiêu đề) | Báo "File không có dữ liệu" *(giả định)*; không tạo hồ sơ nào. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:675` |
| TC_UC1.31_58 | Excel – dòng có CCCD đã tồn tại trong CSDL | Tệp: `ds_trung_csdl.xlsx` (3 dòng; dòng 2 CCCD `034088034567`) | Báo "Dòng 2: Số CCCD/CMND đã tồn tại"; không tạo hồ sơ nào (kể cả 2 dòng đúng). | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:689` |
| TC_UC1.31_59 | Excel – hai dòng trùng CCCD trong cùng tệp | Tệp: `ds_trung_tep.xlsx` (3 dòng; dòng 2 và dòng 3 cùng CCCD `001086012310`) | Báo "Dòng 3: Số CCCD/CMND bị trùng với dòng 2" *(giả định)*; không tạo hồ sơ nào. | `tests/uc-1.31-them-ho-so-nhan-su.spec.ts:689` |

**b) Mã kịch bản kiểm thử**

Tệp `tests/uc-1.31-them-ho-so-nhan-su.spec.ts` (các hàm dùng chung – đăng nhập, khôi phục dữ liệu, so khớp thông báo, nhập ngày – nằm trong `tests/support/`, xem phần chung):

```ts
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
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.31_01 | Đạt | 8.0 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_02 | Đạt | 8.1 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_03 | Không đạt | 15.9 | Không thấy thông báo "Họ tên chỉ được chứa chữ cái và khoảng trắng". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_04 | Đạt | 8.5 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_05 | Không đạt | 16.7 | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_06 | Đạt | 7.8 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_07 | Không đạt | 16.5 | Không thấy thông báo "Số CCCD/CMND không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CÁ NHÂN"; "Số CCCD không được để trống" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_08 | Không đạt | 17.2 | Không thấy thông báo "Số CCCD/CMND không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CÁ NHÂN"; "Số CCCD phải gồm đúng 12 chữ số" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_09 | Không đạt | 16.6 | Không thấy thông báo "Số CCCD/CMND không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CÁ NHÂN"; "Số CCCD phải gồm đúng 12 chữ số" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_10 | Không đạt | 20.5 | Không thấy thông báo "Số CCCD/CMND không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CÁ NHÂN"; "Số CCCD phải gồm đúng 12 chữ số" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_11 | Đạt | 12.2 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_12 | Không đạt | 18.4 | Không thấy thông báo "Email không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a part following '@'. 'long.lh@' is incomplete." *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_13 | Không đạt | 17.3 | Không thấy thông báo "SĐT liên hệ không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CÁ NHÂN"; "Số điện thoại không được để trống" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_14 | Đạt | 8.9 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_15 | Đạt | 9.1 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_16 | Không đạt | 16.8 | Không thấy thông báo "Ảnh chân dung phải là tệp .jpg hoặc .png". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_17 | Không đạt | 16.7 | Không thấy thông báo "Bằng cấp phải là tệp PDF". Hệ thống hiển thị: "Loại file không được hỗ trợ. Chỉ chấp nhận PDF, Excel, JPEG, PNG"; "Tải PDF thất bại"; "Thêm nhân sự thành công" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_18 | Không đạt | 15.1 | Không thấy thông báo "Quá trình công tác không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_19 | Không đạt | 17.1 | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_20 | Đạt | 9.4 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_21 | Không đạt | 16.5 | Không thấy thông báo "Thông tin chứng chỉ không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" *Ghi chú:* Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_22 | Không đạt | 10.6 | biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ (Expected: 2; Received: 0) |
| TC_UC1.31_23 | Không đạt | 10.7 | biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ (Expected: 2; Received: 0) |
| TC_UC1.31_24 | Không đạt | 19.8 | Không thấy thông báo "Số Visa không được để trống". Hệ thống hiển thị: "Tải PDF giấy phép lao động thành công"; "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: NGƯỜI NƯỚC NGOÀI"; "Số visa là bắt buộc khi là người nước ngoài" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_25 | Không đạt | 22.5 | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF giấy phép lao động thành công"; "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_26 | Không đạt | 19.4 | Không thấy thông báo "Giấy phép lao động phải là tệp PDF". Hệ thống hiển thị: "Loại file không được hỗ trợ. Chỉ chấp nhận PDF, Excel, JPEG, PNG"; "Tải PDF thất bại"; "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: NGƯỜI NƯỚC NGOÀI" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_27 | Đạt | 8.6 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_28 | Không đạt | 16.1 | Không thấy thông báo "Thêm mới hồ sơ nhân sự thành công"; hệ thống hiển thị (Expected value: "Thêm mới hồ sơ nhân sự thành công"; Received array: ["Tải PDF bằng cấp thành công", "Thêm nhân sự thành công"]) • hồ sơ thuộc Khoa CNTT (Expected: "Khoa CNTT"; Received: null) *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề; CB2026135 |
| TC_UC1.31_29 | Không đạt | 18.3 | Không thấy thông báo "Thêm mới hồ sơ nhân sự thành công"; hệ thống hiển thị (Expected value: "Thêm mới hồ sơ nhân sự thành công"; Received array: ["Tải PDF bằng cấp thành công", "Thêm nhân sự thành công"]) • hồ sơ thuộc Khoa CNTT (Expected: "Khoa CNTT"; Received: null) *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề; CB2026135 |
| TC_UC1.31_30 | Không đạt | 16.6 | Không thấy thông báo "Thêm mới hồ sơ nhân sự thành công"; hệ thống hiển thị (Expected value: "Thêm mới hồ sơ nhân sự thành công"; Received array: ["Tải PDF bằng cấp thành công", "Thêm nhân sự thành công"]) • hồ sơ thuộc Khoa CNTT (Expected: "Khoa CNTT"; Received: null) *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề; CB2026135 |
| TC_UC1.31_31 | Không đạt | 10.2 | biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ (Expected: 2; Received: 0) |
| TC_UC1.31_32 | Không đạt | 10.2 | biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ (Expected: 2; Received: 0) |
| TC_UC1.31_33 | Đạt | 11.1 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề; CB2026135 |
| TC_UC1.31_34 | Đạt | 3.1 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Nút "Import" bị vô hiệu hóa sau khi chọn tệp ds_nhansu.csv |
| TC_UC1.31_35 | Không đạt | 10.3 | Không thấy thông báo "File không đúng cấu trúc cột của file mẫu". Hệ thống hiển thị: "Cấu trúc cột dữ liệu không hợp lệ. Thiếu trường thông tin bắt buộc trong file: nationalId" |
| TC_UC1.31_36 | Không đạt | 3.7 | báo "Dòng 3: Email không được để trống" (hệ thống hiển thị: 4 Email không được để trống \| 6 Ngày sinh không hợp lệ) (Expected: true; Received: false) • báo "Dòng 5: Ngày không hợp lệ" (hệ thống hiển thị: 4 Email không được để trống \| 6 Ngày sinh không hợp lệ) (Expected: true; Received: false) |
| TC_UC1.31_37 | Đạt | 3.6 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* CB2026135, CB2026136, CB2026137 |
| TC_UC1.31_38 | Đạt | 3.1 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.31_39 | Đạt | 8.9 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_40 | Không đạt | 16.2 | không báo lỗi Email (Expected: 0; Received: 1) *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_41 | Đạt | 8.6 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_42 | Không đạt | 16.6 | Không thấy thông báo "Email không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] A part following '@' should not contain the symbol '@'." *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_43 | Đạt | 9.9 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_44 | Không đạt | 19.2 | Không thấy thông báo "Bản PDF bằng cấp không được để trống". Hệ thống hiển thị: "Thêm nhân sự thành công" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_45 | Không đạt | 16.2 | Không thấy thông báo "Thông tin gia đình không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_46 | Không đạt | 17.8 | Không thấy thông báo "Quá trình công tác không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: LỊCH SỬ CÔNG TÁC"; "Nơi làm việc không được để trống" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_47 | Không đạt | 16.4 | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_48 | Không đạt | 15.9 | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: LỊCH SỬ CÔNG TÁC"; "Ngày kết thúc phải sau ngày bắt đầu" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_49 | Không đạt | 16.6 | Không thấy thông báo "Thông tin chứng chỉ không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CHỨNG CHỈ"; "Tên chứng chỉ không được để trống" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_50 | Không đạt | 16.3 | Không thấy thông báo "Thông tin chứng chỉ không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CHỨNG CHỈ"; "Nơi cấp không được để trống" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_51 | Không đạt | 17.0 | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_52 | Không đạt | 17.8 | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_53 | Không đạt | 16.3 | Không thấy thông báo "Chứng chỉ phải là tệp PDF". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Loại file không được hỗ trợ. Chỉ chấp nhận PDF, Excel, JPEG, PNG"; "Tải PDF thất bại"; "Thêm nhân sự thành công" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_54 | Không đạt | 18.4 | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF giấy phép lao động thành công"; "Tải PDF bằng cấp thành công"; "Dữ liệu không hợp lệ"; "Đã tạo nhân sự nhưng một số thông tin bổ sung lỗi: Giấy phép lao động: Dữ liệu không hợp lệ" *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_55 | Không đạt | 15.9 | Không thấy thông báo "Thêm mới hồ sơ nhân sự thành công"; hệ thống hiển thị (Expected value: "Thêm mới hồ sơ nhân sự thành công"; Received array: ["Tải PDF bằng cấp thành công", "Thêm nhân sự thành công"]) • hồ sơ thuộc Khoa CNTT (Expected: "Khoa CNTT"; Received: null) *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề; CB2026135 |
| TC_UC1.31_56 | Không đạt | 18.8 | Không thấy thông báo "Thêm mới hồ sơ nhân sự thành công"; hệ thống hiển thị (Expected value: "Thêm mới hồ sơ nhân sự thành công"; Received array: ["Tải PDF giấy phép lao động thành công", "Tải PDF bằng cấp thành công", "Thêm nhân sự thành công"]) *Ghi chú:* Biểu mẫu không có trường Ngày cấp / Ngày hết hạn chứng chỉ – không nhập được; Biểu mẫu không có trường Đơn vị công tác – không chọn được "Khoa CNTT"; Biểu mẫu không có mục Lương & Phụ cấp – bỏ qua giá trị Lương 2,34 / Phụ cấp ưu đãi nghề |
| TC_UC1.31_57 | Không đạt | 10.4 | Không thấy thông báo "File không có dữ liệu". Hệ thống hiển thị: "File Excel không có dữ liệu (file rỗng)" |
| TC_UC1.31_58 | Không đạt | 9.6 | báo "Dòng 2: Số CCCD/CMND đã tồn tại" (hệ thống hiển thị: 3 Số CCCD/CMND đã tồn tại trong hệ thống) (Expected: true; Received: false) |
| TC_UC1.31_59 | Không đạt | 9.7 | báo "Dòng 3: Số CCCD/CMND bị trùng với dòng 2" (hệ thống hiển thị: 3 Số CCCD/CMND bị trùng trong file import \| 4 Số CCCD/CMND bị trùng trong file import) (Expected: true; Received: false) |

**d) Các ca không đạt – đối chiếu mong đợi và thực tế** (43 ca)

| Mã ca | Kết quả mong đợi (bảng hộp đen) | Kết quả thực tế (hệ thống) |
| :--- | :--- | :--- |
| TC_UC1.31_03 | Báo "Họ tên chỉ được chứa chữ cái và khoảng trắng"; không tạo hồ sơ. | Không thấy thông báo "Họ tên chỉ được chứa chữ cái và khoảng trắng". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" |
| TC_UC1.31_05 | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.31_07 | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Số CCCD/CMND không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CÁ NHÂN"; "Số CCCD không được để trống" |
| TC_UC1.31_08 | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Số CCCD/CMND không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CÁ NHÂN"; "Số CCCD phải gồm đúng 12 chữ số" |
| TC_UC1.31_09 | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Số CCCD/CMND không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CÁ NHÂN"; "Số CCCD phải gồm đúng 12 chữ số" |
| TC_UC1.31_10 | Báo "Số CCCD/CMND không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Số CCCD/CMND không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CÁ NHÂN"; "Số CCCD phải gồm đúng 12 chữ số" |
| TC_UC1.31_12 | Báo "Email không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Email không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a part following '@'. 'long.lh@' is incomplete." |
| TC_UC1.31_13 | Báo "SĐT liên hệ không được để trống"; không tạo hồ sơ. | Không thấy thông báo "SĐT liên hệ không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CÁ NHÂN"; "Số điện thoại không được để trống" |
| TC_UC1.31_16 | Báo "Ảnh chân dung phải là tệp .jpg hoặc .png"; không tạo hồ sơ. | Không thấy thông báo "Ảnh chân dung phải là tệp .jpg hoặc .png". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" |
| TC_UC1.31_17 | Báo "Bằng cấp phải là tệp PDF"; đánh dấu mục Bằng cấp; không tạo hồ sơ. | Không thấy thông báo "Bằng cấp phải là tệp PDF". Hệ thống hiển thị: "Loại file không được hỗ trợ. Chỉ chấp nhận PDF, Excel, JPEG, PNG"; "Tải PDF thất bại"; "Thêm nhân sự thành công" |
| TC_UC1.31_18 | Báo "Quá trình công tác không được để trống"; đánh dấu mục Quá trình công tác; không tạo hồ sơ. | Không thấy thông báo "Quá trình công tác không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" |
| TC_UC1.31_19 | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.31_21 | Báo "Thông tin chứng chỉ không được để trống"; đánh dấu mục Chứng chỉ; không tạo hồ sơ. | Không thấy thông báo "Thông tin chứng chỉ không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" |
| TC_UC1.31_22 | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ (Expected: 2; Received: 0) |
| TC_UC1.31_23 | Báo "Ngày hết hạn không được trước ngày cấp"; không tạo hồ sơ. | biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ (Expected: 2; Received: 0) |
| TC_UC1.31_24 | Sau khi tích, hiện thêm 7 trường mở rộng; báo "Số Visa không được để trống"; đánh dấu mục Người nước ngoài; không tạo hồ sơ. | Không thấy thông báo "Số Visa không được để trống". Hệ thống hiển thị: "Tải PDF giấy phép lao động thành công"; "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: NGƯỜI NƯỚC NGOÀI"; "Số visa là bắt buộc khi là người nước ngoài" |
| TC_UC1.31_25 | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF giấy phép lao động thành công"; "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.31_26 | Báo "Giấy phép lao động phải là tệp PDF"; không tạo hồ sơ. | Không thấy thông báo "Giấy phép lao động phải là tệp PDF". Hệ thống hiển thị: "Loại file không được hỗ trợ. Chỉ chấp nhận PDF, Excel, JPEG, PNG"; "Tải PDF thất bại"; "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: NGƯỜI NƯỚC NGOÀI" |
| TC_UC1.31_28 | Báo "Thêm mới hồ sơ nhân sự thành công"; sinh mã `CB2026015`; Trạng thái hợp đồng "Chưa hợp đồng", Trạng thái làm việc "Đang chờ xét"; hồ sơ thuộc Khoa CNTT; lịch sử ghi nhận việc tạo hồ sơ. | Không thấy thông báo "Thêm mới hồ sơ nhân sự thành công"; hệ thống hiển thị (Expected value: "Thêm mới hồ sơ nhân sự thành công"; Received array: ["Tải PDF bằng cấp thành công", "Thêm nhân sự thành công"]) • hồ sơ thuộc Khoa CNTT (Expected: "Khoa CNTT"; Received: null) |
| TC_UC1.31_29 | Như TC_UC1.31_28. | Không thấy thông báo "Thêm mới hồ sơ nhân sự thành công"; hệ thống hiển thị (Expected value: "Thêm mới hồ sơ nhân sự thành công"; Received array: ["Tải PDF bằng cấp thành công", "Thêm nhân sự thành công"]) • hồ sơ thuộc Khoa CNTT (Expected: "Khoa CNTT"; Received: null) |
| TC_UC1.31_30 | Như TC_UC1.31_28. | Không thấy thông báo "Thêm mới hồ sơ nhân sự thành công"; hệ thống hiển thị (Expected value: "Thêm mới hồ sơ nhân sự thành công"; Received array: ["Tải PDF bằng cấp thành công", "Thêm nhân sự thành công"]) • hồ sơ thuộc Khoa CNTT (Expected: "Khoa CNTT"; Received: null) |
| TC_UC1.31_31 | Như TC_UC1.31_28. | biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ (Expected: 2; Received: 0) |
| TC_UC1.31_32 | Như TC_UC1.31_28. | biểu mẫu có Ngày cấp, Ngày hết hạn chứng chỉ (Expected: 2; Received: 0) |
| TC_UC1.31_35 | Báo "File không đúng cấu trúc cột của file mẫu"; không tạo hồ sơ nào. | Không thấy thông báo "File không đúng cấu trúc cột của file mẫu". Hệ thống hiển thị: "Cấu trúc cột dữ liệu không hợp lệ. Thiếu trường thông tin bắt buộc trong file: nationalId" |
| TC_UC1.31_36 | Báo "Dòng 3: Email không được để trống", "Dòng 5: Ngày không hợp lệ"; không tạo hồ sơ nào (kể cả 3 dòng đúng); quay lại bước tải tệp. | báo "Dòng 3: Email không được để trống" (hệ thống hiển thị: 4 Email không được để trống \| 6 Ngày sinh không hợp lệ) (Expected: true; Received: false) • báo "Dòng 5: Ngày không hợp lệ" (hệ thống hiển thị: 4 Email không được để trống \| 6 Ngày sinh không hợp lệ) (Expected: true; Received: false) |
| TC_UC1.31_40 | Chỉ báo "Họ tên không được để trống", đánh dấu mục Thông tin chung; **không** báo lỗi Email; các trường khác vẫn giữ dữ liệu đã nhập (E1); không tạo hồ sơ. | không báo lỗi Email (Expected: 0; Received: 1) |
| TC_UC1.31_42 | Báo "Email không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Email không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] A part following '@' should not contain the symbol '@'." |
| TC_UC1.31_44 | Báo "Bản PDF bằng cấp không được để trống"; đánh dấu mục Bằng cấp; không tạo hồ sơ. | Không thấy thông báo "Bản PDF bằng cấp không được để trống". Hệ thống hiển thị: "Thêm nhân sự thành công" |
| TC_UC1.31_45 | Báo "Thông tin gia đình không được để trống"; đánh dấu mục Gia đình; không tạo hồ sơ. | Không thấy thông báo "Thông tin gia đình không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" |
| TC_UC1.31_46 | Báo "Quá trình công tác không được để trống"; đánh dấu mục Quá trình công tác; không tạo hồ sơ. | Không thấy thông báo "Quá trình công tác không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: LỊCH SỬ CÔNG TÁC"; "Nơi làm việc không được để trống" |
| TC_UC1.31_47 | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.31_48 | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: LỊCH SỬ CÔNG TÁC"; "Ngày kết thúc phải sau ngày bắt đầu" |
| TC_UC1.31_49 | Báo "Thông tin chứng chỉ không được để trống"; đánh dấu mục Chứng chỉ; không tạo hồ sơ. | Không thấy thông báo "Thông tin chứng chỉ không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CHỨNG CHỈ"; "Tên chứng chỉ không được để trống" |
| TC_UC1.31_50 | Báo "Thông tin chứng chỉ không được để trống"; không tạo hồ sơ. | Không thấy thông báo "Thông tin chứng chỉ không được để trống". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Dữ liệu chưa hợp lệ, vui lòng kiểm tra: THÔNG TIN CHỨNG CHỈ"; "Nơi cấp không được để trống" |
| TC_UC1.31_51 | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" |
| TC_UC1.31_52 | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Thêm nhân sự thành công" |
| TC_UC1.31_53 | Báo "Chứng chỉ phải là tệp PDF" *(giả định)*; không tạo hồ sơ. | Không thấy thông báo "Chứng chỉ phải là tệp PDF". Hệ thống hiển thị: "Tải PDF bằng cấp thành công"; "Loại file không được hỗ trợ. Chỉ chấp nhận PDF, Excel, JPEG, PNG"; "Tải PDF thất bại"; "Thêm nhân sự thành công" |
| TC_UC1.31_54 | Báo "Ngày không hợp lệ"; không tạo hồ sơ. | Không thấy thông báo "Ngày không hợp lệ". Hệ thống hiển thị: "Tải PDF giấy phép lao động thành công"; "Tải PDF bằng cấp thành công"; "Dữ liệu không hợp lệ"; "Đã tạo nhân sự nhưng một số thông tin bổ sung lỗi: Giấy phép lao động: Dữ liệu không hợp lệ" |
| TC_UC1.31_55 | Như TC_UC1.31_28 (ảnh `.png` được chấp nhận và lưu). | Không thấy thông báo "Thêm mới hồ sơ nhân sự thành công"; hệ thống hiển thị (Expected value: "Thêm mới hồ sơ nhân sự thành công"; Received array: ["Tải PDF bằng cấp thành công", "Thêm nhân sự thành công"]) • hồ sơ thuộc Khoa CNTT (Expected: "Khoa CNTT"; Received: null) |
| TC_UC1.31_56 | Khi bỏ tích, 7 trường mở rộng ẩn đi; không báo "Số Visa không được để trống"; như TC_UC1.31_28 (lưu thành công, không lưu trường mở rộng). | Không thấy thông báo "Thêm mới hồ sơ nhân sự thành công"; hệ thống hiển thị (Expected value: "Thêm mới hồ sơ nhân sự thành công"; Received array: ["Tải PDF giấy phép lao động thành công", "Tải PDF bằng cấp thành công", "Thêm nhân sự thành công"]) |
| TC_UC1.31_57 | Báo "File không có dữ liệu" *(giả định)*; không tạo hồ sơ nào. | Không thấy thông báo "File không có dữ liệu". Hệ thống hiển thị: "File Excel không có dữ liệu (file rỗng)" |
| TC_UC1.31_58 | Báo "Dòng 2: Số CCCD/CMND đã tồn tại"; không tạo hồ sơ nào (kể cả 2 dòng đúng). | báo "Dòng 2: Số CCCD/CMND đã tồn tại" (hệ thống hiển thị: 3 Số CCCD/CMND đã tồn tại trong hệ thống) (Expected: true; Received: false) |
| TC_UC1.31_59 | Báo "Dòng 3: Số CCCD/CMND bị trùng với dòng 2" *(giả định)*; không tạo hồ sơ nào. | báo "Dòng 3: Số CCCD/CMND bị trùng với dòng 2" (hệ thống hiển thị: 3 Số CCCD/CMND bị trùng trong file import \| 4 Số CCCD/CMND bị trùng trong file import) (Expected: true; Received: false) |

*Trích đầu ra của reporter `list` trong lần chạy toàn bộ `npx playwright test` (các dòng của `tests/uc-1.31-them-ho-so-nhan-su.spec.ts`; ✓ = đạt, ✘ = không đạt):*

```text
  ✓  214 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:221:3 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_01 – Hủy khi đang nhập (8.0s)
  ✓  215 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_02 – Họ tên để trống (8.1s)
  ✘  216 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_03 – Họ tên có chữ số (15.9s)
  ✓  217 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_04 – Ngày sinh để trống (8.5s)
  ✘  218 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_05 – Ngày sinh không có thật (16.7s)
  ✓  219 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_06 – Chưa chọn giới tính (7.8s)
  ✘  220 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_07 – CCCD để trống (16.5s)
  ✘  221 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_08 – CCCD có chữ cái (17.2s)
  ✘  222 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_09 – CCCD 11 chữ số (min-) (16.6s)
  ✘  223 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_10 – CCCD 13 chữ số (max+) (20.5s)
  ✓  224 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_11 – Email để trống (12.2s)
  ✘  225 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_12 – Email sai định dạng (18.4s)
  ✘  226 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_13 – SĐT để trống (17.3s)
  ✓  227 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_14 – SĐT có chữ cái (8.9s)
  ✓  228 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_15 – Thiếu ảnh chân dung (9.1s)
  ✘  229 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_16 – Ảnh chân dung sai loại tệp (16.8s)
  ✘  230 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_17 – Bằng cấp không phải tệp PDF (16.7s)
  ✘  231 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_18 – Không có quá trình công tác (15.1s)
  ✘  232 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_19 – Ngày công tác không có thật (17.1s)
  ✓  233 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_20 – Đến ngày bằng Từ ngày (min-) (9.4s)
  ✘  234 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_21 – Không có chứng chỉ (16.5s)
  ✘  235 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_22 – Ngày hết hạn chứng chỉ không có thật (10.6s)
  ✘  236 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_23 – Ngày hết hạn trước Ngày cấp 1 ngày (min-) (10.7s)
  ✘  237 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_24 – Người nước ngoài thiếu Số Visa (19.8s)
  ✘  238 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_25 – Người nước ngoài – ngày hết hạn Visa không có thật (22.5s)
  ✘  239 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_26 – Người nước ngoài – GPLĐ không phải PDF (19.4s)
  ✓  240 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_27 – CCCD đã tồn tại (8.6s)
  ✓  241 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_39 – Họ tên chỉ gồm khoảng trắng (8.9s)
  ✓  242 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_41 – Ngày sinh sai định dạng (8.6s)
  ✘  243 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_42 – Email có hai dấu @ (16.6s)
  ✓  244 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_43 – Email không có dấu chấm sau @ (9.9s)
  ✘  245 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_44 – Thiếu bản PDF bằng cấp (19.2s)
  ✘  246 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_46 – Quá trình công tác thiếu Nơi công tác (17.8s)
  ✘  247 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_47 – Từ ngày công tác không có thật (16.4s)
  ✘  248 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_48 – Từ ngày công tác sai định dạng (15.9s)
  ✘  249 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_49 – Chứng chỉ thiếu Tên (16.6s)
  ✘  250 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_50 – Chứng chỉ thiếu Nơi cấp (16.3s)
  ✘  251 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_51 – Ngày cấp chứng chỉ không có thật (17.0s)
  ✘  252 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_52 – Ngày cấp chứng chỉ sai định dạng (17.8s)
  ✘  253 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_53 – Bản chứng chỉ không phải PDF (16.3s)
  ✘  254 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:385:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_54 – Người nước ngoài – ngày hết hạn Visa sai định dạng (18.4s)
  ✘  255 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:461:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_28 – Thêm thành công – giá trị danh nghĩa (16.1s)
  ✘  256 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:461:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_29 – Đến ngày công tác sau Từ ngày 1 ngày (min) (18.3s)
  ✘  257 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:461:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_30 – Đến ngày công tác sau Từ ngày 2 ngày (min+) (16.6s)
  ✘  258 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:461:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_31 – Ngày hết hạn chứng chỉ bằng Ngày cấp (min) (10.2s)
  ✘  259 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:461:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_32 – Ngày hết hạn chứng chỉ sau Ngày cấp 1 ngày (min+) (10.2s)
  ✓  260 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:461:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_33 – Người nước ngoài đủ trường mở rộng, chưa chọn đơn vị (11.1s)
  ✘  261 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:461:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_55 – Thêm thành công với ảnh .png (15.9s)
  ✓  262 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:529:3 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_34 – Excel – tệp không phải .xlsx (3.1s)
  ✘  263 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:536:3 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_35 – Excel – sai cấu trúc cột (10.3s)
  ✘  264 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:549:3 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_36 – Excel – có dòng dữ liệu lỗi (3.7s)
  ✓  265 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:561:3 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_37 – Excel – file mẫu hợp lệ (3.6s)
  ✓  266 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:604:3 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_38 – Hủy ở luồng Excel (3.1s)
  ✘  267 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:619:3 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_40 – Hai trường cùng sai – chỉ báo trường đầu tiên (16.2s)
  ✘  268 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:637:3 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_45 – Thông tin gia đình 0 dòng (16.2s)
  ✘  269 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:650:3 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_56 – Tích Người nước ngoài, nhập sai rồi bỏ tích (18.8s)
  ✘  270 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:675:3 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_57 – Excel – tệp không có dòng dữ liệu (10.4s)
  ✘  271 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:689:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_58 – Excel – dòng có CCCD đã tồn tại trong CSDL (9.6s)
  ✘  272 tests/uc-1.31-them-ho-so-nhan-su.spec.ts:689:5 › UC 1.31 – Thêm mới hồ sơ nhân sự › TC_UC1.31_59 – Excel – hai dòng trùng CCCD trong cùng tệp (9.7s)
```

**Nhận xét – lỗi phát hiện**

- *Phân nhóm 43 ca không đạt:* (1) lỗi hệ thống thiếu kiểm tra đầu vào hoặc thiếu trường trên biểu mẫu (`TC_03, 16–18, 21–23, 26, 28–32, 44, 45, 51–55`); (2) khác câu chữ thông báo hoặc bị trình duyệt chặn trước bằng HTML5 validation (`TC_05, 07–10, 12, 13, 19, 24, 25, 35, 42, 46–50, 56, 57`, cùng `TC_40` kiểm tra đủ/thừa thông báo); (3) lệch đánh số dòng Excel +1 do hệ thống tính từ dòng tiêu đề (`TC_36, 58, 59`).
- **X8 – ngày công tác (TC_UC1.31_20, Đạt):** khi hai ngày bằng nhau, kịch bản xác nhận thông báo lỗi, biểu mẫu vẫn mở và số hồ sơ trong CSDL không tăng. Kết quả này chỉ xác nhận trường hợp ngày bằng nhau.
- **X9 – ngày chứng chỉ (TC_UC1.31_22, _23, _31, _32, Không đạt):** kịch bản dừng trước khi nhập ngày vì tìm thấy 0 trong 2 ô ngày cần có. Lần chạy xác nhận thiếu hai ô trên biểu mẫu, chưa kiểm được định dạng hay quan hệ giữa Ngày cấp và Ngày hết hạn.
- **X10 – người nước ngoài (TC_UC1.31_33, Đạt):** kịch bản xác nhận hồ sơ được tạo, sinh mã cán bộ, lưu đúng trạng thái, không gắn đơn vị và lưu đủ 7 trường mở rộng. Ca này không kiểm việc gán Đơn vị công tác, nhập ngày chứng chỉ, Lương hay Phụ cấp. Lần chạy cũng ghi nhận biểu mẫu thiếu trường Đơn vị công tác (TC_UC1.31_28–_30: hồ sơ không thuộc Khoa CNTT) và mục Lương & Phụ cấp.
- **Không kiểm tra theo đặc tả:** Họ tên có chữ số (TC_03), ảnh chân dung là PDF (TC_16), không có quá trình công tác (TC_18), không có chứng chỉ (TC_21) đều được lưu thành công; bằng cấp / GPLĐ `.docx` bị từ chối khi tải tệp nhưng hồ sơ vẫn được lưu (TC_17, 26).
- **Thông báo khác đặc tả:** CCCD sai ("Số CCCD không được để trống", "Số CCCD phải gồm đúng 12 chữ số" thay cho "Số CCCD/CMND không hợp lệ" – TC_07 – 10), SĐT trống (TC_13), Số Visa trống ("… là bắt buộc khi là người nước ngoài" – TC_24), thông báo thành công "Thêm nhân sự thành công" (TC_28 – 30); ngày không có thật / email sai bị trình duyệt chặn (TC_05, 12, 19, 25).
- **Đánh dấu mục có lỗi:** biểu mẫu chia thành các mục (không phải tab); mục có lỗi hiện "(có lỗi)" ở tiêu đề – TC_02, 15 đạt. Ở TC_17, 18, 21 hồ sơ được lưu luôn nên không có mục nào bị đánh dấu.
- **Mã cán bộ sinh tự động:** bảng ca giả định CSDL được khôi phục trước mỗi ca (mã mới luôn là `CB2026015`); CSDL kiểm thử tự động không khôi phục giữa các ca, nên kịch bản so với mã kế tiếp sau mã lớn nhất của năm 2026 ngay trước khi lưu – TC_33 (1 mã) và TC_37 (3 mã liên tiếp) đều đạt.
- **Thêm từ Excel:** sai cấu trúc cột báo "Cấu trúc cột dữ liệu không hợp lệ. Thiếu trường thông tin bắt buộc trong file: nationalId" (TC_35); dòng lỗi được đánh số theo dòng của trang tính (dòng tiêu đề là dòng 1) nên "dòng 3", "dòng 5" của tệp được báo là dòng 4, 6 (TC_36); không tạo hồ sơ nào – đúng.
- **Ca bổ sung (TC_UC1.31_38–59):** Hủy ở luồng Excel, Họ tên chỉ khoảng trắng, ngày sinh sai định dạng, Email không có dấu chấm sau @ đạt. Hồ sơ vẫn được lưu khi thiếu PDF bằng cấp (TC_44), không có dòng gia đình (TC_45), ngày cấp chứng chỉ không có thật / sai định dạng (TC_51, 52). Thiếu Nơi công tác / Tên / Nơi cấp chứng chỉ báo thông báo riêng từng trường thay cho câu chung của đặc tả (TC_46, 49, 50). Chứng chỉ `.docx` bị chặn tải lên nhưng hồ sơ vẫn được tạo (TC_53). Excel: tệp rỗng báo "File Excel không có dữ liệu (file rỗng)" (TC_57); lỗi trùng CCCD đánh số theo dòng trang tính (TC_58, 59 – lệch 1 so với bảng ca, như TC_36); không tạo hồ sơ nào (đúng).

### KIỂM THỬ TỰ ĐỘNG - USE CASE 1.33: ĐÁNH DẤU THÔI VIỆC NHÂN SỰ

*Tệp kịch bản:* `tu_dong/code/tests/uc-1.33-danh-dau-thoi-viec.spec.ts`. Trong 33 ca hộp đen đã thiết kế: **28 đạt / 5 không đạt / 0 chưa có kết quả** trong báo cáo chạy (tỷ lệ đạt 84,8%).

**a) Bảng ánh xạ ca kiểm thử hộp đen → kịch bản Playwright**

| Mã ca hộp đen | Tên ca kiểm thử | Dữ liệu kiểm thử (từ bảng hộp đen) | Kết quả mong đợi (từ bảng hộp đen) | Kịch bản Playwright |
| :--- | :--- | :--- | :--- | :--- |
| TC_UC1.33_01 | Nhân sự đã thôi việc | Nhân sự: `CB2025105` Nguyễn Thị Hoa ("Đã thôi việc") | Báo "Nhân sự này đã được đánh dấu thôi việc trước đó."; không mở hộp thoại; dữ liệu không đổi. | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:60` |
| TC_UC1.33_02 | Hủy trong hộp thoại | Dữ liệu chuẩn | Quay lại danh sách nhân sự; CB2025108 vẫn "Đang công tác" tại Bộ môn Tin học, tài khoản "Hoạt động". | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:80` |
| TC_UC1.33_03 | Ngày thôi việc để trống | Ngày thôi việc: *(trống)* | Báo "Ngày thôi việc không được để trống"; không cho xác nhận; trạng thái, đơn vị, tài khoản không đổi. | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:114` |
| TC_UC1.33_04 | Ngày thôi việc không có thật | Ngày thôi việc: `31/09/2026` | Báo "Ngày thôi việc không hợp lệ"; không thay đổi dữ liệu. | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:114` |
| TC_UC1.33_05 | Lý do thôi việc để trống (min-) | Lý do thôi việc: *(trống)* | Báo "Lý do thôi việc không được để trống"; không thay đổi dữ liệu. | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:114` |
| TC_UC1.33_06 | Lý do thôi việc chỉ gồm khoảng trắng | Lý do thôi việc: `"   "` (3 dấu cách) | Báo "Lý do thôi việc không được để trống"; không thay đổi dữ liệu. | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:114` |
| TC_UC1.33_07 | Lý do thôi việc 1001 ký tự (max+) | Lý do thôi việc: `L×1001` | Báo "Lý do thôi việc không được quá 1000 ký tự"; không thay đổi dữ liệu. | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:114` |
| TC_UC1.33_08 | Nhân sự đang giữ chức vụ Trưởng khoa | Nhân sự: `CB2025101` Nguyễn Văn An; Lý do: `Nghỉ hưu`; Lý do thanh lý: `Nghỉ hưu` | Khi mở hộp thoại hiện cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." và trường Lý do thanh lý (HĐ "Còn hiệu lực", RB2); khi xác nhận báo "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc."; vẫn "Đang công tác", HĐ vẫn "Còn hiệu lực", tài khoản "Hoạt động". | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:114` |
| TC_UC1.33_09 | HĐ còn hiệu lực, Lý do thanh lý để trống (min-) | Nhân sự: `CB2025107` Lê Hoàng Long; Lý do thôi việc: `Định cư nước ngoài`; Lý do thanh lý: *(trống)* | Khi mở hộp thoại hiện cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." và trường Lý do thanh lý; khi xác nhận hiện lại cảnh báo, đánh dấu trường; HĐ vẫn "Còn hiệu lực", vẫn "Đang công tác". | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:137` |
| TC_UC1.33_10 | HĐ còn hiệu lực, Lý do thanh lý chỉ gồm khoảng trắng | Như TC_UC1.33_09, Lý do thanh lý: `"   "` (3 dấu cách) | Như TC_UC1.33_09: hiện lại cảnh báo thanh lý, đánh dấu trường; không thay đổi dữ liệu. | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:137` |
| TC_UC1.33_11 | HĐ còn hiệu lực, Lý do thanh lý 1001 ký tự (max+) | Như TC_UC1.33_09, Lý do thanh lý: `T×1001` | Báo "Lý do thanh lý hợp đồng không được quá 1000 ký tự"; không thay đổi dữ liệu. | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:153` |
| TC_UC1.33_12 | HĐ còn hiệu lực – thanh lý thành công, giá trị danh nghĩa | Như TC_UC1.33_09, Lý do thanh lý: `T×500` | Có cảnh báo thanh lý khi mở hộp thoại; báo "Đánh dấu thôi việc thành công"; "Đã thôi việc", lưu Ngày `30/09/2026` và Lý do; HĐ "Hết hiệu lực", lưu Lý do thanh lý đủ 500 ký tự; gỡ khỏi Bộ môn Tin học; tài khoản "Bị khóa". | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:166` |
| TC_UC1.33_13 | Lý do thanh lý 1 ký tự (min) | Như TC_UC1.33_09, Lý do thanh lý: `T` | Như TC_UC1.33_12 (Lý do thanh lý `T`). | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:166` |
| TC_UC1.33_14 | Lý do thanh lý 2 ký tự (min+) | Như TC_UC1.33_09, Lý do thanh lý: `TT` | Như TC_UC1.33_12. | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:166` |
| TC_UC1.33_15 | Lý do thanh lý 999 ký tự (max-) | Như TC_UC1.33_09, Lý do thanh lý: `T×999` | Như TC_UC1.33_12. | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:166` |
| TC_UC1.33_16 | Lý do thanh lý 1000 ký tự (max) | Như TC_UC1.33_09, Lý do thanh lý: `T×1000` | Như TC_UC1.33_12 (lưu đủ 1000 ký tự). | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:166` |
| TC_UC1.33_17 | HĐ "Chờ gia hạn" | Nhân sự: `CB2025102` Trần Minh Đức; Lý do: `Không có nhu cầu ký tiếp` | Không hiện cảnh báo thanh lý, không có trường Lý do thanh lý; báo thành công; HĐ "Hết hiệu lực"; "Đã thôi việc", gỡ khỏi Khoa CNTT, tài khoản "Bị khóa". | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:184` |
| TC_UC1.33_18 | HĐ đã hết hiệu lực – giá trị danh nghĩa | Nhân sự: `CB2025108` Vũ Thị Mai; Lý do: `L×500` | Không hiện cảnh báo thanh lý; báo thành công; "Đã thôi việc", lưu Lý do đủ 500 ký tự; gỡ khỏi Bộ môn Tin học; HĐ vẫn "Hết hiệu lực"; tài khoản "Bị khóa". | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:204` |
| TC_UC1.33_19 | Lý do thôi việc 1 ký tự (min) | Lý do: `N` | Như TC_UC1.33_18 (Lý do `N`). | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:204` |
| TC_UC1.33_20 | Lý do thôi việc 2 ký tự (min+) | Lý do: `NV` | Như TC_UC1.33_18. | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:204` |
| TC_UC1.33_21 | Lý do thôi việc 999 ký tự (max-) | Lý do: `L×999` | Như TC_UC1.33_18. | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:204` |
| TC_UC1.33_22 | Lý do thôi việc 1000 ký tự (max) | Lý do: `L×1000` | Như TC_UC1.33_18 (lưu đủ 1000 ký tự). | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:204` |
| TC_UC1.33_23 | Nhân sự đang chờ xét, chưa có hợp đồng | Nhân sự: `CB2025104` Phạm Thị Dung; Lý do: `Không nhận việc` | Không hiện cảnh báo thanh lý; báo thành công; "Đã thôi việc", gỡ khỏi Khoa Kinh tế; trạng thái hợp đồng vẫn "Chưa hợp đồng"; tài khoản "Bị khóa". | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:222` |
| TC_UC1.33_24 | Giữ chức vụ nhưng Ngày thôi việc trống – lỗi ngày báo trước | Nhân sự: `CB2025101` Nguyễn Văn An; Ngày thôi việc: *(trống)*; Lý do: `Nghỉ hưu`; Lý do thanh lý: `Nghỉ hưu` | Báo "Ngày thôi việc không được để trống" (X3 kiểm tra trước chức vụ theo RB4); **không** báo thông báo bãi nhiệm chức vụ; không thay đổi dữ liệu. | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:248` |
| TC_UC1.33_25 | Giữ chức vụ, Lý do thanh lý trống – báo chức vụ trước | Nhân sự: `CB2025101` Nguyễn Văn An; Lý do: `Nghỉ hưu`; Lý do thanh lý: *(trống)* | Có cảnh báo thanh lý khi mở hộp thoại; khi xác nhận báo "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." (chức vụ kiểm tra trước X5), không đánh dấu trường Lý do thanh lý; vẫn "Đang công tác", HĐ "Còn hiệu lực", tài khoản "Hoạt động". | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:261` |
| TC_UC1.33_26 | Hủy sau khi đã hiện cảnh báo thanh lý | Nhân sự: `CB2025101` Nguyễn Văn An; Lý do: `Nghỉ hưu`; Lý do thanh lý: `Nghỉ hưu` | Hiện cảnh báo thanh lý khi mở hộp thoại; sau "Hủy" quay lại danh sách; HĐ vẫn "Còn hiệu lực", vẫn "Đang công tác", Trưởng khoa, tài khoản "Hoạt động". | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:276` |
| TC_UC1.33_27 | Nhân sự đang chờ xét, Lý do thôi việc trống | Nhân sự: `CB2025104` Phạm Thị Dung; Lý do: *(trống)* | Báo "Lý do thôi việc không được để trống"; vẫn "Đang chờ xét", "Chưa hợp đồng", tài khoản "Hoạt động". | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:114` |
| TC_UC1.33_28 | Nhân sự đang chờ xét – nhấn Hủy | Nhân sự: `CB2025104` Phạm Thị Dung; Lý do: `Không nhận việc` | Quay lại danh sách; CB2025104 vẫn "Đang chờ xét" tại Khoa Kinh tế, "Chưa hợp đồng", tài khoản "Hoạt động". | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:292` |
| TC_UC1.33_29 | Ngày thôi việc sai định dạng | Ngày thôi việc: `2026-09-30` | Báo "Ngày thôi việc không hợp lệ"; không thay đổi dữ liệu. | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:114` |
| TC_UC1.33_30 | Lý do thôi việc 1 ký tự kèm khoảng trắng hai đầu (min sau khi bỏ khoảng trắng) | Lý do: `" N "` (3 ký tự thô) | Như TC_UC1.33_18; lưu Lý do `N` (đã bỏ khoảng trắng hai đầu). | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:310` |
| TC_UC1.33_31 | Lý do thôi việc 1000 ký tự kèm khoảng trắng hai đầu (max sau khi bỏ khoảng trắng) | Lý do: `" " + L×1000 + " "` (1002 ký tự thô) | Như TC_UC1.33_18; không báo "quá 1000 ký tự"; lưu đủ 1000 ký tự `L`. | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:310` |
| TC_UC1.33_32 | Lý do thanh lý 1 ký tự kèm khoảng trắng hai đầu | Như TC_UC1.33_09, Lý do thanh lý: `" T "` | Như TC_UC1.33_12; lưu Lý do thanh lý `T`. | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:327` |
| TC_UC1.33_33 | Lý do thanh lý 1000 ký tự kèm khoảng trắng hai đầu | Như TC_UC1.33_09, Lý do thanh lý: `" " + T×1000 + " "` | Như TC_UC1.33_12; không báo "quá 1000 ký tự"; lưu đủ 1000 ký tự `T`. | `tests/uc-1.33-danh-dau-thoi-viec.spec.ts:327` |

**b) Mã kịch bản kiểm thử**

Tệp `tests/uc-1.33-danh-dau-thoi-viec.spec.ts` (các hàm dùng chung – đăng nhập, khôi phục dữ liệu, so khớp thông báo, nhập ngày – nằm trong `tests/support/`, xem phần chung):

```ts
// KIỂM THỬ TỰ ĐỘNG – UC 1.33: ĐÁNH DẤU THÔI VIỆC NHÂN SỰ (Ngô Quang Tùng)
// Dữ liệu và kết quả mong đợi: bảng ca kiểm thử hộp đen TC_UC1.33_01 … TC_UC1.33_33.
import type { Page } from "@playwright/test";
import { resetSampleStaff, staff } from "./support/employees";
import { expect, expectFeedbackMessage, expectMessage, invalidField, isoDate, loginTccb, pressButton, test, typeDate } from "./support/fixtures";
import { employeeId } from "./support/test-data";

const L = (n: number) => "L".repeat(n);
const T = (n: number) => "T".repeat(n);
/** Dữ liệu chuẩn. */
const STD = { staff: "CB2025108", date: "30/09/2026", reason: "Chuyển công tác theo nguyện vọng", liquidation: undefined as string | undefined };
const WARNING = "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn.";

const MSG = {
  already: "Nhân sự này đã được đánh dấu thôi việc trước đó.",
  dateEmpty: "Ngày thôi việc không được để trống",
  dateInvalid: "Ngày thôi việc không hợp lệ",
  reasonEmpty: "Lý do thôi việc không được để trống",
  reasonLong: "Lý do thôi việc không được quá 1000 ký tự",
  manager: "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc.",
  liquidationLong: "Lý do thanh lý hợp đồng không được quá 1000 ký tự",
  success: "Đánh dấu thôi việc thành công",
};

const dialog = (page: Page) => page.getByRole("dialog", { name: "Đánh dấu thôi việc" });
const liquidationField = (page: Page) => dialog(page).locator('textarea[name="contractLiquidationReason"]');

/** Bước 1: chọn "Đánh dấu thôi việc" ở nhân sự (nút trên trang hồ sơ nhân sự). */
async function openDialog(page: Page, code: string) {
  await page.goto(`/employees/${await employeeId(code)}`);
  await page.getByRole("button", { name: "Đánh dấu thôi việc" }).click();
  await expect(dialog(page)).toBeVisible();
}

/** Bước 2–3: nhập Ngày thôi việc, Lý do (và Lý do thanh lý nếu có), nhấn "Xác nhận". */
async function fillAndConfirm(page: Page, d: typeof STD) {
  await typeDate(dialog(page).locator('input[name="terminatedOn"]'), d.date);
  await dialog(page).locator('textarea[name="reason"]').fill(d.reason);
  if (d.liquidation !== undefined) await liquidationField(page).fill(d.liquidation);
  await pressButton(dialog(page).getByRole("button", { name: "Xác nhận" }));
}

async function expectUnchanged(code: string, before: Awaited<ReturnType<typeof staff>>) {
  expect(await staff(code), "trạng thái, đơn vị, hợp đồng, tài khoản không đổi").toEqual(before);
}

test.describe("UC 1.33 – Đánh dấu thôi việc nhân sự", () => {
  test.beforeEach(async ({ page }) => {
    await resetSampleStaff(); // CSDL mẫu, khôi phục trước mỗi ca
    await loginTccb(page);
  });

  test("TC_UC1.33_01 – Nhân sự đã thôi việc", async ({ page }) => {
    const before = await staff("CB2025105");
    await page.goto(`/employees/${await employeeId("CB2025105")}`);
    const btn = page.getByRole("button", { name: /Đánh dấu thôi việc|Đã thôi việc/ });
    await expect(btn).toBeVisible();
    if (await btn.isEnabled()) await btn.click();
    else {
      const title = await btn.getAttribute("title");
      test.info().annotations.push({
        type: "Ghi chú",
        description: `Nút "${(await btn.innerText()).trim()}" bị vô hiệu hóa; câu "${title}" chỉ nằm trong thuộc tính title của nút bị vô hiệu hóa (không nhận rê chuột nên không hiện ra)`,
      });
    }
    await expectMessage(page, MSG.already);
    await expect(dialog(page), "không mở hộp thoại").toBeHidden();
    await expectUnchanged("CB2025105", before);
  });

  test("TC_UC1.33_02 – Hủy trong hộp thoại", async ({ page }) => {
    const before = await staff(STD.staff);
    await openDialog(page, STD.staff);
    await typeDate(dialog(page).locator('input[name="terminatedOn"]'), STD.date);
    await dialog(page).locator('textarea[name="reason"]').fill(STD.reason);
    await dialog(page).getByRole("button", { name: "Hủy" }).click();
    await expect(page, "quay lại danh sách nhân sự").toHaveURL(/\/employees\/?(\?.*)?$/);
    await expectUnchanged(STD.staff, before);
    expect([before.work_status, before.unit, before.account]).toEqual(["working", "BMTH", "active"]);
  });

  const invalid: Array<[string, string, Partial<typeof STD>, string]> = [
    ["TC_UC1.33_03", "Ngày thôi việc để trống", { date: "" }, MSG.dateEmpty],
    ["TC_UC1.33_04", "Ngày thôi việc không có thật", { date: "31/09/2026" }, MSG.dateInvalid],
    ["TC_UC1.33_05", "Lý do thôi việc để trống (min-)", { reason: "" }, MSG.reasonEmpty],
    ["TC_UC1.33_06", "Lý do thôi việc chỉ gồm khoảng trắng", { reason: "   " }, MSG.reasonEmpty],
    ["TC_UC1.33_07", "Lý do thôi việc 1001 ký tự (max+)", { reason: L(1001) }, MSG.reasonLong],
    ["TC_UC1.33_08", "Nhân sự đang giữ chức vụ Trưởng khoa", { staff: "CB2025101", reason: "Nghỉ hưu" }, MSG.manager],
    ["TC_UC1.33_27", "Nhân sự đang chờ xét, Lý do thôi việc trống", { staff: "CB2025104", reason: "" }, MSG.reasonEmpty],
    ["TC_UC1.33_29", "Ngày thôi việc sai định dạng", { date: "2026-09-30" }, MSG.dateInvalid],
  ];
  for (const [id, title, change, message] of invalid) {
    test(`${id} – ${title}`, async ({ page }) => {
      const d = { ...STD, ...change };
      if (d.staff === "CB2025101") d.liquidation = "Nghỉ hưu"; // nhân sự có HĐ còn hiệu lực
      const before = await staff(d.staff);
      await openDialog(page, d.staff);
      await fillAndConfirm(page, d);
      await expectMessage(page, message);
      await expectUnchanged(d.staff, before);
    });
  }

  // ------------------------------------------------------------------ HĐ còn hiệu lực (CB2025107)
  const LONG = { staff: "CB2025107", date: STD.date, reason: "Định cư nước ngoài" };
  for (const [id, title, liquidation] of [
    ["TC_UC1.33_09", "HĐ còn hiệu lực, Lý do thanh lý để trống (min-)", ""],
    ["TC_UC1.33_10", "HĐ còn hiệu lực, Lý do thanh lý chỉ gồm khoảng trắng", "   "],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      const before = await staff(LONG.staff);
      await openDialog(page, LONG.staff);
      await expect(dialog(page).getByText(WARNING), "khi mở hộp thoại hiện cảnh báo thanh lý").toBeVisible();
      await expect(liquidationField(page), "có trường Lý do thanh lý").toBeVisible();
      await fillAndConfirm(page, { ...LONG, liquidation });
      await expectFeedbackMessage(page, WARNING); // khi xác nhận hiện lại cảnh báo (toast/lỗi dưới trường, không tính chữ tĩnh trong hộp thoại)
      await expect(invalidField(page, 'textarea[name="contractLiquidationReason"]'), "đánh dấu trường").toHaveCount(1);
      await expectUnchanged(LONG.staff, before);
    });
  }

  test("TC_UC1.33_11 – HĐ còn hiệu lực, Lý do thanh lý 1001 ký tự (max+)", async ({ page }) => {
    const before = await staff(LONG.staff);
    await openDialog(page, LONG.staff);
    await fillAndConfirm(page, { ...LONG, liquidation: T(1001) });
    await expectMessage(page, MSG.liquidationLong);
    await expectUnchanged(LONG.staff, before);
  });

  for (const [id, title, n] of [
    ["TC_UC1.33_12", "HĐ còn hiệu lực – thanh lý thành công, giá trị danh nghĩa", 500],
    ["TC_UC1.33_13", "Lý do thanh lý 1 ký tự (min)", 1],
    ["TC_UC1.33_14", "Lý do thanh lý 2 ký tự (min+)", 2],
    ["TC_UC1.33_15", "Lý do thanh lý 999 ký tự (max-)", 999],
    ["TC_UC1.33_16", "Lý do thanh lý 1000 ký tự (max)", 1000],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openDialog(page, LONG.staff);
      await expect(dialog(page).getByText(WARNING), "có cảnh báo thanh lý khi mở hộp thoại").toBeVisible();
      await fillAndConfirm(page, { ...LONG, liquidation: T(n) });
      await expectMessage(page, MSG.success);
      const s = await staff(LONG.staff);
      expect([s.work_status, s.terminated_on, s.termination_reason], '"Đã thôi việc", lưu Ngày và Lý do').toEqual([
        "terminated", isoDate(LONG.date), LONG.reason,
      ]);
      expect(s.contracts, 'HĐ "Hết hiệu lực"').toBe("expired");
      expect(s.contract_reasons, `lưu Lý do thanh lý đủ ${n} ký tự`).toBe(T(n));
      expect(s.unit, "gỡ khỏi Bộ môn Tin học").toBeNull();
      expect(s.account, 'tài khoản "Bị khóa"').toBe("locked");
    });
  }

  test("TC_UC1.33_17 – HĐ \"Chờ gia hạn\"", async ({ page }) => {
    const d = { ...STD, staff: "CB2025102", reason: "Không có nhu cầu ký tiếp" };
    await openDialog(page, d.staff);
    await expect(dialog(page).getByText(WARNING), "không hiện cảnh báo thanh lý").toBeHidden();
    await expect(liquidationField(page), "không có trường Lý do thanh lý").toHaveCount(0);
    await fillAndConfirm(page, d);
    await expectMessage(page, MSG.success);
    const s = await staff(d.staff);
    expect(s.contracts, 'HĐ "Hết hiệu lực"').toBe("expired");
    expect(s.work_status).toBe("terminated");
    expect(s.unit, "gỡ khỏi Khoa CNTT").toBeNull();
    expect(s.account, 'tài khoản "Bị khóa"').toBe("locked");
  });

  for (const [id, title, reason] of [
    ["TC_UC1.33_18", "HĐ đã hết hiệu lực – giá trị danh nghĩa", L(500)],
    ["TC_UC1.33_19", "Lý do thôi việc 1 ký tự (min)", "N"],
    ["TC_UC1.33_20", "Lý do thôi việc 2 ký tự (min+)", "NV"],
    ["TC_UC1.33_21", "Lý do thôi việc 999 ký tự (max-)", L(999)],
    ["TC_UC1.33_22", "Lý do thôi việc 1000 ký tự (max)", L(1000)],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openDialog(page, STD.staff);
      await expect(dialog(page).getByText(WARNING), "không hiện cảnh báo thanh lý").toBeHidden();
      await fillAndConfirm(page, { ...STD, reason });
      await expectMessage(page, MSG.success);
      const s = await staff(STD.staff);
      expect([s.work_status, s.terminated_on], '"Đã thôi việc"').toEqual(["terminated", isoDate(STD.date)]);
      expect(s.termination_reason, `lưu Lý do đủ ${reason.length} ký tự`).toBe(reason);
      expect(s.unit, "gỡ khỏi Bộ môn Tin học").toBeNull();
      expect(s.contracts, 'HĐ vẫn "Hết hiệu lực"').toBe("expired");
      expect(s.account, 'tài khoản "Bị khóa"').toBe("locked");
    });
  }

  test("TC_UC1.33_23 – Nhân sự đang chờ xét, chưa có hợp đồng", async ({ page }) => {
    const d = { ...STD, staff: "CB2025104", reason: "Không nhận việc" };
    await openDialog(page, d.staff);
    await expect(dialog(page).getByText(WARNING), "không hiện cảnh báo thanh lý").toBeHidden();
    await fillAndConfirm(page, d);
    await expectMessage(page, MSG.success);
    const s = await staff(d.staff);
    expect(s.work_status, '"Đã thôi việc"').toBe("terminated");
    expect(s.unit, "gỡ khỏi Khoa Kinh tế").toBeNull();
    expect(s.contract_status, 'trạng thái hợp đồng vẫn "Chưa hợp đồng"').toBe("none");
    expect(s.account, 'tài khoản "Bị khóa"').toBe("locked");
  });

  // ------------------------------------------------------------------ RB3, RB4: thứ tự kiểm tra, Hủy
  const HEAD = { staff: "CB2025101", date: STD.date, reason: "Nghỉ hưu", liquidation: "Nghỉ hưu" as string | undefined };

  test("TC_UC1.33_24 – Giữ chức vụ nhưng Ngày thôi việc trống – lỗi ngày báo trước", async ({ page }) => {
    const before = await staff(HEAD.staff);
    await openDialog(page, HEAD.staff);
    await fillAndConfirm(page, { ...HEAD, date: "" });
    await expectMessage(page, MSG.dateEmpty);
    await expect(page.getByText(MSG.manager), "không báo thông báo bãi nhiệm chức vụ").toHaveCount(0);
    await expectUnchanged(HEAD.staff, before);
  });

  test("TC_UC1.33_25 – Giữ chức vụ, Lý do thanh lý trống – báo chức vụ trước", async ({ page }) => {
    const before = await staff(HEAD.staff);
    await openDialog(page, HEAD.staff);
    await expect(dialog(page).getByText(WARNING), "có cảnh báo thanh lý khi mở hộp thoại").toBeVisible();
    await fillAndConfirm(page, { ...HEAD, liquidation: "" });
    await expectMessage(page, MSG.manager);
    await expect(invalidField(page, 'textarea[name="contractLiquidationReason"]'), "không đánh dấu trường Lý do thanh lý").toHaveCount(0);
    await expectUnchanged(HEAD.staff, before);
    expect([before.work_status, before.contracts, before.account]).toEqual(["working", "valid", "active"]);
  });

  test("TC_UC1.33_26 – Hủy sau khi đã hiện cảnh báo thanh lý", async ({ page }) => {
    const before = await staff(HEAD.staff);
    await openDialog(page, HEAD.staff);
    await expect(dialog(page).getByText(WARNING), "có cảnh báo thanh lý khi mở hộp thoại").toBeVisible();
    await typeDate(dialog(page).locator('input[name="terminatedOn"]'), HEAD.date);
    await dialog(page).locator('textarea[name="reason"]').fill(HEAD.reason);
    await liquidationField(page).fill(HEAD.liquidation!);
    await dialog(page).getByRole("button", { name: "Hủy" }).click();
    await expect(page, "quay lại danh sách nhân sự").toHaveURL(/\/employees\/?(\?.*)?$/);
    await expectUnchanged(HEAD.staff, before);
    expect([before.work_status, before.contracts, before.account]).toEqual(["working", "valid", "active"]);
  });

  test("TC_UC1.33_28 – Nhân sự đang chờ xét – nhấn Hủy", async ({ page }) => {
    const code = "CB2025104";
    const before = await staff(code);
    await openDialog(page, code);
    await typeDate(dialog(page).locator('input[name="terminatedOn"]'), STD.date);
    await dialog(page).locator('textarea[name="reason"]').fill("Không nhận việc");
    await dialog(page).getByRole("button", { name: "Hủy" }).click();
    await expect(page, "quay lại danh sách nhân sự").toHaveURL(/\/employees\/?(\?.*)?$/);
    await expectUnchanged(code, before);
    expect([before.work_status, before.unit, before.contract_status, before.account]).toEqual(["pending", "KKT", "none", "active"]);
  });

  // ------------------------------------------------------------------ bỏ khoảng trắng hai đầu
  for (const [id, title, raw, saved] of [
    ["TC_UC1.33_30", "Lý do thôi việc 1 ký tự kèm khoảng trắng hai đầu", " N ", "N"],
    ["TC_UC1.33_31", "Lý do thôi việc 1000 ký tự kèm khoảng trắng hai đầu", ` ${L(1000)} `, L(1000)],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openDialog(page, STD.staff);
      await fillAndConfirm(page, { ...STD, reason: raw });
      await expectMessage(page, MSG.success);
      await expect(page.getByText(MSG.reasonLong), 'không báo "quá 1000 ký tự"').toHaveCount(0);
      const s = await staff(STD.staff);
      expect([s.work_status, s.terminated_on], '"Đã thôi việc"').toEqual(["terminated", isoDate(STD.date)]);
      expect(s.termination_reason, "lưu Lý do đã bỏ khoảng trắng hai đầu").toBe(saved);
      expect(s.account, 'tài khoản "Bị khóa"').toBe("locked");
    });
  }

  for (const [id, title, raw, saved] of [
    ["TC_UC1.33_32", "Lý do thanh lý 1 ký tự kèm khoảng trắng hai đầu", " T ", "T"],
    ["TC_UC1.33_33", "Lý do thanh lý 1000 ký tự kèm khoảng trắng hai đầu", ` ${T(1000)} `, T(1000)],
  ] as const) {
    test(`${id} – ${title}`, async ({ page }) => {
      await openDialog(page, LONG.staff);
      await fillAndConfirm(page, { ...LONG, liquidation: raw });
      await expectMessage(page, MSG.success);
      await expect(page.getByText(MSG.liquidationLong), 'không báo "quá 1000 ký tự"').toHaveCount(0);
      const s = await staff(LONG.staff);
      expect(s.work_status).toBe("terminated");
      expect(s.contracts, 'HĐ "Hết hiệu lực"').toBe("expired");
      expect(s.contract_reasons, "lưu Lý do thanh lý đã bỏ khoảng trắng hai đầu").toBe(saved);
      expect(s.account, 'tài khoản "Bị khóa"').toBe("locked");
    });
  }
});
```

**c) Kết quả chạy thực tế**

| Mã ca | Kết quả | Thời gian (s) | Kết quả thực tế / lý do không đạt |
| :--- | :---: | ---: | :--- |
| TC_UC1.33_01 | Không đạt | 11.1 | Không thấy thông báo "Nhân sự này đã được đánh dấu thôi việc trước đó.". Hệ thống hiển thị: (không có thông báo nào) *Ghi chú:* Nút "Đã thôi việc" bị vô hiệu hóa; câu "Nhân sự này đã được đánh dấu thôi việc trước đó." chỉ nằm trong thuộc tính title của nút bị vô hiệu hóa (không nhận rê chuột nên không hiện ra) |
| TC_UC1.33_02 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_03 | Đạt | 4.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_04 | Không đạt | 11.6 | Không thấy thông báo "Ngày thôi việc không hợp lệ". Hệ thống hiển thị: "Ngày thôi việc không được để trống"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.33_05 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_06 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_07 | Đạt | 4.4 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_08 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_09 | Không đạt | 11.9 | Không thấy thông báo phản hồi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." (toast hoặc lỗi dưới trường); hệ thống hiển thị: Lý do thanh lý hợp đồng trước hạn không được để trống (Expected: true; Received: false) |
| TC_UC1.33_10 | Không đạt | 12.2 | Không thấy thông báo phản hồi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." (toast hoặc lỗi dưới trường); hệ thống hiển thị: Lý do thanh lý hợp đồng trước hạn không được để trống (Expected: true; Received: false) |
| TC_UC1.33_11 | Đạt | 5.0 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_12 | Đạt | 4.5 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_13 | Đạt | 4.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_14 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_15 | Đạt | 4.6 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_16 | Đạt | 4.5 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_17 | Đạt | 4.5 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_18 | Đạt | 4.6 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_19 | Đạt | 5.0 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_20 | Đạt | 4.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_21 | Đạt | 4.5 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_22 | Đạt | 4.4 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_23 | Đạt | 4.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_24 | Đạt | 4.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_25 | Không đạt | 11.9 | Không thấy thông báo "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc.". Hệ thống hiển thị: "Lý do thanh lý hợp đồng trước hạn không được để trống" |
| TC_UC1.33_26 | Đạt | 4.8 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_27 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_28 | Đạt | 4.9 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_29 | Đạt | 4.3 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_30 | Đạt | 4.6 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_31 | Đạt | 4.5 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |
| TC_UC1.33_32 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. |
| TC_UC1.33_33 | Đạt | 4.7 | Đạt các kiểm tra trong kịch bản. *Ghi chú:* Nút "Xác nhận" nằm ngoài màn hình, không bấm chuột được – chọn bằng bàn phím |

**d) Các ca không đạt – đối chiếu mong đợi và thực tế** (5 ca)

| Mã ca | Kết quả mong đợi (bảng hộp đen) | Kết quả thực tế (hệ thống) |
| :--- | :--- | :--- |
| TC_UC1.33_01 | Báo "Nhân sự này đã được đánh dấu thôi việc trước đó."; không mở hộp thoại; dữ liệu không đổi. | Không thấy thông báo "Nhân sự này đã được đánh dấu thôi việc trước đó.". Hệ thống hiển thị: (không có thông báo nào) |
| TC_UC1.33_04 | Báo "Ngày thôi việc không hợp lệ"; không thay đổi dữ liệu. | Không thấy thông báo "Ngày thôi việc không hợp lệ". Hệ thống hiển thị: "Ngày thôi việc không được để trống"; "[trình duyệt chặn gửi biểu mẫu] Please enter a valid value. The field is incomplete or has an invalid date." |
| TC_UC1.33_09 | Khi mở hộp thoại hiện cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." và trường Lý do thanh lý; khi xác nhận hiện lại cảnh báo, đánh dấu trường; HĐ vẫn "Còn hiệu lực", vẫn "Đang công tác". | Không thấy thông báo phản hồi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." (toast hoặc lỗi dưới trường); hệ thống hiển thị: Lý do thanh lý hợp đồng trước hạn không được để trống (Expected: true; Received: false) |
| TC_UC1.33_10 | Như TC_UC1.33_09: hiện lại cảnh báo thanh lý, đánh dấu trường; không thay đổi dữ liệu. | Không thấy thông báo phản hồi "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn." (toast hoặc lỗi dưới trường); hệ thống hiển thị: Lý do thanh lý hợp đồng trước hạn không được để trống (Expected: true; Received: false) |
| TC_UC1.33_25 | Có cảnh báo thanh lý khi mở hộp thoại; khi xác nhận báo "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc." (chức vụ kiểm tra trước X5), không đánh dấu trường Lý do thanh lý; vẫn "Đang công tác", HĐ "Còn hiệu lực", tài khoản "Hoạt động". | Không thấy thông báo "Vui lòng bãi nhiệm chức vụ của nhân sự trước khi đánh dấu thôi việc.". Hệ thống hiển thị: "Lý do thanh lý hợp đồng trước hạn không được để trống" |

*Trích đầu ra của reporter `list` trong lần chạy toàn bộ `npx playwright test` (các dòng của `tests/uc-1.33-danh-dau-thoi-viec.spec.ts`; ✓ = đạt, ✘ = không đạt):*

```text
  ✘  273 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:60:3 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_01 – Nhân sự đã thôi việc (11.1s)
  ✓  274 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:80:3 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_02 – Hủy trong hộp thoại (4.8s)
  ✓  275 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:114:5 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_03 – Ngày thôi việc để trống (4.3s)
  ✘  276 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:114:5 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_04 – Ngày thôi việc không có thật (11.6s)
  ✓  277 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:114:5 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_05 – Lý do thôi việc để trống (min-) (4.8s)
  ✓  278 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:114:5 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_06 – Lý do thôi việc chỉ gồm khoảng trắng (4.8s)
  ✓  279 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:114:5 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_07 – Lý do thôi việc 1001 ký tự (max+) (4.4s)
  ✓  280 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:114:5 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_08 – Nhân sự đang giữ chức vụ Trưởng khoa (4.8s)
  ✓  281 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:114:5 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_27 – Nhân sự đang chờ xét, Lý do thôi việc trống (4.7s)
  ✓  282 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:114:5 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_29 – Ngày thôi việc sai định dạng (4.3s)
  ✘  283 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:137:5 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_09 – HĐ còn hiệu lực, Lý do thanh lý để trống (min-) (11.9s)
  ✘  284 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:137:5 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_10 – HĐ còn hiệu lực, Lý do thanh lý chỉ gồm khoảng trắng (12.2s)
  ✓  285 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:153:3 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_11 – HĐ còn hiệu lực, Lý do thanh lý 1001 ký tự (max+) (5.0s)
  ✓  286 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:166:5 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_12 – HĐ còn hiệu lực – thanh lý thành công, giá trị danh nghĩa (4.5s)
  ✓  287 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:166:5 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_13 – Lý do thanh lý 1 ký tự (min) (4.5s)
  ✓  288 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:166:5 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_14 – Lý do thanh lý 2 ký tự (min+) (4.7s)
  ✓  289 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:166:5 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_15 – Lý do thanh lý 999 ký tự (max-) (4.6s)
  ✓  290 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:166:5 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_16 – Lý do thanh lý 1000 ký tự (max) (4.5s)
  ✓  291 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:184:3 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_17 – HĐ "Chờ gia hạn" (4.5s)
  ✓  292 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:204:5 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_18 – HĐ đã hết hiệu lực – giá trị danh nghĩa (4.6s)
  ✓  293 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:204:5 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_19 – Lý do thôi việc 1 ký tự (min) (5.0s)
  ✓  294 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:204:5 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_20 – Lý do thôi việc 2 ký tự (min+) (4.6s)
  ✓  295 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:204:5 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_21 – Lý do thôi việc 999 ký tự (max-) (4.5s)
  ✓  296 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:204:5 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_22 – Lý do thôi việc 1000 ký tự (max) (4.4s)
  ✓  297 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:222:3 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_23 – Nhân sự đang chờ xét, chưa có hợp đồng (4.6s)
  ✓  298 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:248:3 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_24 – Giữ chức vụ nhưng Ngày thôi việc trống – lỗi ngày báo trước (4.3s)
  ✘  299 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:261:3 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_25 – Giữ chức vụ, Lý do thanh lý trống – báo chức vụ trước (11.9s)
  ✓  300 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:276:3 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_26 – Hủy sau khi đã hiện cảnh báo thanh lý (4.8s)
  ✓  301 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:292:3 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_28 – Nhân sự đang chờ xét – nhấn Hủy (4.9s)
  ✓  302 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:310:5 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_30 – Lý do thôi việc 1 ký tự kèm khoảng trắng hai đầu (4.6s)
  ✓  303 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:310:5 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_31 – Lý do thôi việc 1000 ký tự kèm khoảng trắng hai đầu (4.5s)
  ✓  304 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:327:5 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_32 – Lý do thanh lý 1 ký tự kèm khoảng trắng hai đầu (4.7s)
  ✓  305 tests/uc-1.33-danh-dau-thoi-viec.spec.ts:327:5 › UC 1.33 – Đánh dấu thôi việc nhân sự › TC_UC1.33_33 – Lý do thanh lý 1000 ký tự kèm khoảng trắng hai đầu (4.7s)
```

**Nhận xét – lỗi phát hiện**

- **TC_UC1.33_01:** nút chuyển thành "Đã thôi việc" và bị vô hiệu hóa (không mở được hộp thoại – đúng), nhưng câu "Nhân sự này đã được đánh dấu thôi việc trước đó." chỉ nằm trong thuộc tính `title` của nút bị vô hiệu hóa nên không hiện ra cho người dùng.
- **TC_UC1.33_08:** bảng ca không ghi Lý do thanh lý, nhưng CB2025101 đang có HĐ còn hiệu lực nên hộp thoại bắt buộc trường này; kịch bản điền một Lý do thanh lý hợp lệ để kiểm tra đúng biến của ca (chức vụ quản lý).
- **TC_UC1.33_04:** ngày không có thật bị trình duyệt chặn (thông báo tiếng Anh).
- **TC_UC1.33_09, 10:** khi mở hộp thoại có hiện cảnh báo thanh lý và trường Lý do thanh lý; khi nhấn "Xác nhận" với Lý do thanh lý trống / chỉ khoảng trắng, hệ thống đánh dấu trường và báo "Lý do thanh lý hợp đồng trước hạn không được để trống" nhưng **không hiện lại** câu cảnh báo "Nhân sự này vẫn còn hợp đồng đang có hiệu lực…" như đặc tả; dữ liệu không đổi.
- Các ca còn lại đạt: kiểm tra Lý do (trống, khoảng trắng, quá 1000 ký tự), chức vụ quản lý, Lý do thanh lý quá 1000 ký tự, lưu đủ 1000 ký tự, gỡ khỏi đơn vị, HĐ "Hết hiệu lực", khóa tài khoản.
- **Ca bổ sung (TC_UC1.33_24–33):** đạt 9/10 – lỗi ngày được báo trước lỗi chức vụ; Hủy giữ nguyên dữ liệu; Lý do / Lý do thanh lý có khoảng trắng hai đầu được cắt và lưu đủ 1 / 1000 ký tự. TC_25 không đạt: khi Lý do thanh lý trống, hệ thống báo lỗi Lý do thanh lý trước, không kiểm tra chức vụ trước như RB4.
