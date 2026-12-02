# Kiểm thử đơn vị – Lý thuyết, công cụ và phân công

Mỗi thành viên dùng Vitest kiểm thử **3 hàm trong mã được trình bày ở phần hộp trắng** của các UC phụ trách (mã rút gọn; riêng Nguyễn Hồng Phúc dùng mã đầy đủ theo đặc tả). Bộ test thay lớp truy cập CSDL bằng stub và không chạy backend HRMS. Ca kiểm thử và mã Vitest được trình bày ngay sau phần hộp trắng của mỗi UC.

| Thành viên | Phân hệ | Use Case | Đơn vị kiểm thử (hàm) | Số test |
| :--- | :--- | :--- | :--- | :---: |
| **Nguyễn Hồng Phúc** | Quản lý Tài khoản & Biến động Nhân sự | UC 1.5, 1.6, 1.7 | `createAccount()`, `createEvaluation()`, `appointEmployee()` | 74 |
| **Nguyễn Hải Ninh** | Cơ cấu Tổ chức | UC 1.8, 1.10, 1.12 | `createOrgUnit()`, `dissolveOrgUnit()`, `mergeOrgUnit()` | 28 |
| **Ngô Quang Tùng** | Hồ sơ Nhân sự & Thôi việc | UC 1.29, 1.31, 1.33 | `searchEmployees()`, `createEmployee()`, `terminateEmployee()` | 29 |
| **Ngô Đức Nam Khánh** | Hợp đồng Lao động | UC 1.25, 1.27, 1.28 | `createContract()`, `updateContract()`, `terminateContract()` | 23 |
| **Tổng** | | **12 Use Case** | **12 hàm** | **154** |

## 1. Tìm hiểu về kiểm thử đơn vị

**a) Khái niệm**

Kiểm thử đơn vị (unit testing) là phương pháp kiểm thử phần mềm trên **từng mô-đun nhỏ** của chương trình. Với ngôn ngữ hướng đối tượng, một đơn vị có thể là một **hàm / phương thức** hoặc một **lớp**. Mỗi đơn vị kiểm thử kiểm tra **một đơn vị công việc** với **một kết quả giả định**; nếu kết quả thực thi khác kết quả giả định thì đơn vị kiểm thử **thất bại** *(Bài giảng "Kiểm thử đơn vị – sd NUnit", slide 2)*.

Trong mô hình chữ V, kiểm thử đơn vị là mức kiểm thử đầu tiên, ứng với giai đoạn lập trình; nó còn được gọi là **kiểm thử thành phần (component testing)** hay **kiểm thử mô-đun (module testing)** *(Bài giảng Chương 2, slide 37)*. Đơn vị được kiểm thử **tách biệt (in isolation)** khỏi các đơn vị khác, nhờ vậy lỗi tìm được quy được ngay cho đơn vị đó và người kiểm thử điều khiển trực tiếp được đầu vào để đi qua từng đường đi trong đơn vị *(Naik & Tripathy, ch.3, tr. 83)*.

**b) Mục tiêu và đối tượng** *(Bài giảng Chương 2, slide 37–40)*

| Nội dung | Kiểm thử đơn vị |
| :--- | :--- |
| Mục tiêu | Giảm rủi ro; xác minh hành vi chức năng và phi chức năng của thành phần đúng thiết kế; xây dựng niềm tin vào chất lượng thành phần; tìm khuyết tật trong thành phần; ngăn khuyết tật lan lên các mức kiểm thử cao hơn |
| Cơ sở kiểm thử | Thiết kế chi tiết, mã nguồn, mô hình dữ liệu, đặc tả thành phần |
| Đối tượng kiểm thử | Thành phần, đơn vị, mô-đun nhỏ; mã nguồn và cấu trúc dữ liệu; lớp |
| Khuyết tật điển hình | Chức năng không chính xác, luồng dữ liệu sai, mã nguồn sai, logic không phù hợp |
| Người thực hiện | Lập trình viên viết ra đơn vị; chạy ngay sau khi viết mã, sửa ngay khi thấy lỗi; trong Agile có thể viết ca kiểm thử trước mã (TDD) |

**c) Đặc điểm của một unit test tốt** *(Bài giảng "Kiểm thử đơn vị – sd NUnit", slide 3)*

- Mã kiểm thử ngắn gọn, dễ hiểu, dễ đọc.
- Mỗi unit test là một đơn vị riêng biệt, **độc lập**, không phụ thuộc unit test khác.
- Mỗi unit test là một phương thức trong lớp kiểm thử; tên phương thức nói rõ test cái gì, dạng `Test_A_Do_B` — tên dài cũng không sao.
- Unit test phải **nhanh** vì được chạy lại mỗi lần build, nên hạn chế gọi I/O, cơ sở dữ liệu, mạng.
- Chỉ kiểm thử **một đối tượng riêng biệt**: test lớp nghiệp vụ (Business) thì không đụng tới lớp truy cập dữ liệu (DataAccess) móc nối với nó.

**d) Driver và stub**

Để chạy một đơn vị tách khỏi môi trường thật, cần dựng môi trường giả lập gồm hai phần *(Naik & Tripathy, ch.3, tr. 94–96)*:

- **Test driver** – chương trình gọi đơn vị cần kiểm thử, truyền dữ liệu vào, so sánh kết quả thực tế với kết quả mong đợi và báo kết quả. Trong bài này, mỗi hàm `test(...)` của Vitest đóng vai trò driver.
- **Stub** – "chương trình con giả" thay cho các đơn vị mà đơn vị cần kiểm thử gọi tới; stub ghi nhận việc nó được gọi và trả về giá trị dựng sẵn. Trong bài này, lớp truy cập CSDL `db` của mỗi phân hệ được thay bằng stub nhờ `vi.mock()`, đúng tinh thần "không đụng tới DataAccess Class".

Driver và stub không bị bỏ đi sau khi kiểm thử xong mà được giữ lại để kiểm thử hồi quy (regression testing) mỗi khi đơn vị thay đổi *(Naik & Tripathy, ch.3, tr. 96)*.

**e) Framework kiểm thử đơn vị**

Kiểm thử đơn vị được thực hiện dễ dàng nhờ các framework. Với .NET phổ biến có **NUnit**, **xUnit**, **MSTest** *(Bài giảng "Kiểm thử đơn vị – sd NUnit", slide 4)*. Các framework này cùng họ **xUnit**, bắt nguồn từ JUnit của Java và được chuyển sang nhiều ngôn ngữ khác (C# – NUnit, Python – PyUnit, C++ – CPPUnit…) *(Naik & Tripathy, ch.3, tr. 105)*.

## 2. Công cụ kiểm thử đơn vị cho TypeScript: Vitest

**a) Lựa chọn công cụ**

Hệ thống quản lý nhân sự của nhóm viết bằng **TypeScript** (backend Node.js + Express), nên không dùng được NUnit (dành cho C#/.NET) như ví dụ trong bài giảng. Công cụ tương ứng được chọn là **Vitest** – framework kiểm thử đơn vị họ xUnit cho JavaScript/TypeScript:

- Chạy trực tiếp tệp `.ts`, không cần biên dịch trước.
- Có sẵn bộ khẳng định `expect`, hàm tạo stub/mock `vi.fn()`, `vi.mock()` và đo độ bao phủ mã (`@vitest/coverage-v8`).
- Trong báo cáo, các ca Vitest chạy trên mã được trình bày ở mục hộp trắng (mã rút gọn, riêng phần Nguyễn Hồng Phúc là mã đầy đủ theo đặc tả), không phải trên backend HRMS.

Bảng đối chiếu khái niệm NUnit (theo slide) với Vitest:

| NUnit (C#) | Vitest (TypeScript) | Ý nghĩa |
| :--- | :--- | :--- |
| `using NUnit.Framework;` | `import { describe, test, expect, vi } from "vitest";` | Khai báo thư viện kiểm thử |
| Add → Reference tới `DuAnCanKiemThu` | `import { createOrgUnit } from "../src/org-units/org-units.service";` | Liên kết dự án kiểm thử với mã cần kiểm thử |
| `[TestFixture]` trước lớp | `describe("…", () => { … })` | Nhóm các đơn vị kiểm thử |
| `[Test]` trước phương thức | `test("…", async () => { … })` | Một đơn vị kiểm thử |
| `Assert.AreEqual(expected, actual)` | `expect(actual)` `.toBe(expected)` hoặc `.toEqual(expected)` | So sánh bằng (giá trị / đối tượng) |
| `Assert.IsTrue(c)` / `Assert.IsFalse(c)` | `expect(c).toBe(true)` / `expect(c).toBe(false)` | Khẳng định đúng / sai |
| `Assert.IsNull(o)` / `Assert.IsNotNull(o)` | `expect(o).toBeNull()` / `expect(o).not.toBeNull()` | Khẳng định null / khác null |
| `Assert.Greater(x, y)` / `Assert.Less(x, y)` | `expect(x)` `.toBeGreaterThan(y)` / `.toBeLessThan(y)` | x > y / x < y |
| `Assert.GreaterOrEqual(x, y)` / `Assert.LessOrEqual(x, y)` | `expect(x)` `.toBeGreaterThanOrEqual(y)` / `.toBeLessThanOrEqual(y)` | x ≥ y / x ≤ y |
| Tham số `message` | `expect(actual, "message")` | Thông điệp hiện khi test thất bại |
| `Assert.Throws` *(ngoài phạm vi slide)* | `await expect(promise)` `.rejects.toThrow("…")` | Khẳng định hàm ném ngoại lệ |
| `[TestCase]` *(ngoài phạm vi slide)* | `test.each([...])("…", …)` | Một khai báo sinh nhiều test với dữ liệu khác nhau |
| NUnit3TestAdapter + Test Explorer | Lệnh `npx vitest` hoặc tiện ích Vitest trong VS Code | Chạy test và xem kết quả |

*Ghi chú:* bảng Assert ở slide 25 ghi `GreaterOrEqual` là "x <= y" và `LessOrEqual` là "x >= y"; theo NUnit thực tế thì ngược lại (`GreaterOrEqual` là x ≥ y). Bảng trên dùng ngữ nghĩa đúng.

**b) Cài đặt**

Các bước tương ứng với 7 bước dùng NUnit trong bài giảng (slide 5–6):

| Bước | NUnit (slide) | Vitest (bài này) |
| :---: | :--- | :--- |
| 1 | Tạo dự án cần kiểm thử | Tạo thư mục `src/`, mỗi phân hệ một tệp `*.service.ts` chứa các hàm cần kiểm thử |
| 2 | Tạo dự án kiểm thử (Class Library) | Tạo thư mục `tests/`, tệp kiểm thử đặt tên `*.test.ts` |
| 3 | Add Reference giữa 2 dự án | Dùng `import` trong tệp kiểm thử |
| 4 | Cài NUnit qua NuGet | `npm install -D vitest` |
| 5 | Cài NUnit3TestAdapter | Thêm script `test` vào `package.json` (tùy chọn: cài tiện ích Vitest cho VS Code) |
| 6 | Viết lệnh kiểm thử | Viết các hàm `test(...)` trong `describe(...)` |
| 7 | Chạy trong Test Explorer | `npm test` |

*Bước 1 – Cài Node.js:* tải bản LTS tại `nodejs.org` (Vitest 3 cần Node.js 18 trở lên), cài đặt rồi kiểm tra:

```bash
node -v      # v24.18.0
npm -v
```

*Bước 2 – Tạo dự án và cài Vitest:*

```bash
mkdir code && cd code
npm init -y
npm install -D vitest@3.2.4 @vitest/coverage-v8@3.2.4
```

`@vitest/coverage-v8` là gói đo độ bao phủ mã, chỉ cần khi muốn xem báo cáo bao phủ.

*Bước 3 – Khai báo script trong `package.json`:*

```json
{
  "name": "nhom8-unit-tests",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "vitest run",
    "test:verbose": "vitest run --reporter=verbose",
    "coverage": "vitest run --coverage"
  },
  "devDependencies": {
    "@vitest/coverage-v8": "^3.2.4",
    "vitest": "^3.2.4"
  }
}
```

*Bước 4 – Tệp cấu hình `vitest.config.ts`:* chỉ ra nơi đặt tệp kiểm thử và các tệp cần đo bao phủ.

```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.service.ts"],
      reporter: ["text"],
      reportOnFailure: true,
    },
  },
});
```

Cấu trúc thư mục của nhóm (mỗi phân hệ có một lớp truy cập CSDL `db.ts` để thay bằng stub và một tệp nghiệp vụ `*.service.ts` chứa hàm cần kiểm thử):

```text
code/
├── package.json
├── vitest.config.ts
├── src/
│   ├── auth/          db.ts, mailer.ts, helpers.ts, auth.service.ts   (Nguyễn Hồng Phúc)
│   ├── org-units/     db.ts, org-units.service.ts      (Nguyễn Hải Ninh)
│   ├── employees/     db.ts, employees.service.ts      (Ngô Quang Tùng)
│   └── contracts/     db.ts, contracts.service.ts      (Ngô Đức Nam Khánh)
└── tests/
    ├── auth.test.ts
    ├── org-units.test.ts
    ├── employees.test.ts
    └── contracts.test.ts
```

**c) Sử dụng**

| Lệnh | Tác dụng |
| :--- | :--- |
| `npm test` | Chạy toàn bộ test một lần, in số test đạt / không đạt |
| `npm run test:verbose` | Như trên, liệt kê từng test kèm thời gian chạy |
| `npx vitest run tests/auth.test.ts` | Chỉ chạy tệp kiểm thử của một thành viên |
| `npx vitest run -t "UT_UC1.10"` | Chỉ chạy các test có tên chứa `UT_UC1.10` |
| `npx vitest` | Chế độ theo dõi (watch): tự chạy lại khi sửa mã |
| `npm run coverage` | Chạy test và in bảng độ bao phủ câu lệnh / nhánh / hàm / dòng |

Trong VS Code có thể cài tiện ích **Vitest** (`vitest.explorer`): các test hiện trong khung **Testing**, bấm nút ▶ cạnh từng test để chạy, giống thao tác *Run Selected Tests* trong Test Explorer của Visual Studio (slide 28–29).

Khi một test thất bại, Vitest in tên test, vị trí dòng lỗi, giá trị mong đợi (`Expected`) và giá trị thực tế (`Received`) – tương đương các mục `Source`, `Message: Expected … But was …` của Test Explorer.

## 3. Phương pháp thực hiện

- **Stub cho lớp truy cập CSDL:** mỗi tệp kiểm thử gọi `vi.mock("../src/<phân hệ>/db")`; Vitest thay mọi hàm của `db` bằng stub `vi.fn()`. Mỗi ca tự quy định stub trả về gì (`mockResolvedValue`, `mockImplementation`) và kiểm tra stub được gọi đúng hay không (`toHaveBeenCalledWith`, `not.toHaveBeenCalled`). `beforeEach(() => vi.resetAllMocks())` xóa trạng thái stub trước mỗi test để các test **độc lập** (slide 3).
- **Dữ liệu kiểm thử lấy từ hộp đen, đường đi lấy từ hộp trắng:** dữ liệu đầu vào của mỗi test lấy từ **bảng ca kiểm thử hộp đen** của Use Case (cột *Dữ liệu lấy từ ca hộp đen* ghi mã ca `TC_UC1.N_xx`; trong mã có chú thích `// Dữ liệu: TC_UC1.N_xx`). Các đường đi `WB_UC1.N_xx` của phần hộp trắng cho biết cần bao nhiêu test và mỗi test phải đi nhánh nào, nên bộ test giữ được độ bao phủ C1, C2, C3 đã chứng minh. Nhánh nào không gọi được từ giao diện (không có ca hộp đen tương ứng) thì dữ liệu bổ sung từ hộp trắng và ghi rõ. Hàm có vòng lặp được cài thêm 7 test số lần lặp (`test.each`).
- **Ca kiểm thử bổ sung theo đặc tả:** mỗi thành viên thêm ca kiểm thử từ quy tắc nghiệp vụ (BR) của đặc tả Use Case mà mã nguồn chưa xử lý. Các ca này kiểm tra những gì mã **phải làm** chứ không chỉ những gì mã **đang làm**.
- **Kiểm tra cả tác dụng phụ:** ngoài kết quả trả về, ca lỗi phải *không* ghi CSDL (hàm ghi của stub không được gọi), ca thành công phải ghi đúng dữ liệu.
- **Trình tự trình bày mỗi Use Case** (dẫn dắt từ mã nguồn ra mã kiểm thử):
  a) *Mã nguồn* của đơn vị, đánh số câu lệnh như phần hộp trắng;
  b) *Phân tích mã nguồn* – xác định **đầu vào** của đơn vị (tham số + giá trị stub trả về) và **đầu ra** (giá trị `return`, lỗi `throw`, lời gọi ghi CSDL); với từng câu lệnh rẽ nhánh, chỉ ra nhánh nào cần thử, cần đầu vào gì và kiểm tra đầu ra nào;
  c) *Bảng ca kiểm thử* – mỗi ca một dòng: ca hộp trắng cần phủ, ca hộp đen cung cấp dữ liệu, đầu vào, giá trị stub, đầu ra mong đợi, kết quả chạy;
  d) *Mã kiểm thử* – cài đặt bảng c bằng Vitest;
  e) *Giải thích mã* – mỗi test gồm 3 phần **Arrange** (lấy từ cột đầu vào và stub), **Act** (gọi hàm cần kiểm thử), **Assert** (lấy từ cột đầu ra mong đợi).
- **Tên test:** `<mã ca> Test_<TênHàm>_<TìnhHuống>_<KếtQuả>`, theo quy ước `Test_A_Do_B` của slide 3. Trong các bảng, cột *Mã ca* là phần đầu tên test.
- **Kết quả:** "Đạt" khi test qua; "Không đạt" kèm thông báo lỗi của Vitest. Các sai khác được phân tích trên mã rút gọn trong mục kết quả của từng thành viên.

**Tổng hợp kết quả lần chạy trên mã trình bày ở phần hộp trắng** (Vitest 3.2.4, Node.js 24; v8 đo độ bao phủ trên các tệp `*.service.ts` trong `don_vi/code/src/`)

| Thành viên | Số test | Đạt | Không đạt | Bao phủ câu lệnh | Bao phủ nhánh | Sai khác với đặc tả |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| Nguyễn Hồng Phúc | 74 | 74 | 0 | 100% | 100% | 0 |
| Nguyễn Hải Ninh | 28 | 26 | 2 | 100% | 100% | 2 |
| Ngô Quang Tùng | 29 | 22 | 7 | 100% | 100% | 7 |
| Ngô Đức Nam Khánh | 23 | 19 | 4 | 100% | 100% | 4 |
| **Tổng** | **154** | **141** | **13** | | | **13** |

13 test không đạt ghi nhận **sai khác giữa mã rút gọn và đặc tả**, chẳng hạn thiếu kiểm tra định dạng email/họ tên/CCCD, bỏ sót chuẩn hóa khoảng trắng từ khóa tìm kiếm, thiếu kiểm tra chéo ngữ nghĩa giữa các trường (ngày hiệu lực với ngày hết hạn hợp đồng, đơn vị nhận sáp nhập đã giải thể) hoặc thời hạn hợp đồng. Riêng phần Nguyễn Hồng Phúc kiểm thử mã đầy đủ theo đặc tả ở phần hộp trắng nên 74/74 test đạt, không ghi nhận sai khác. Kết quả đo C1/C2 và kết luận C3 từ các ca đường đi chỉ áp dụng cho mã rút gọn; chúng không kiểm chứng những quy tắc chưa được cài trong mã đó. Các đề xuất sửa trong từng phần kiểm thử đơn vị chỉ dành cho mã rút gọn và chưa áp dụng. Muốn kết luận HRMS có cùng lỗi hay không, cần bằng chứng từ kiểm thử trên HRMS.
