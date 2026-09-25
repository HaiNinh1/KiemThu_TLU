---
name: nunit
description: Viết và chạy kiểm thử đơn vị (unit test) bằng NUnit + C# theo đúng cách giảng viên môn CSE462 dạy. Dùng khi đề bài yêu cầu cài đặt ca kiểm thử bằng code, viết test class, dùng Assert, tạo project kiểm thử trong Visual Studio, hoặc chạy Test Explorer.
user-invocable: true
triggers: ["NUnit", "unit test", "kiểm thử đơn vị", "Assert", "TestFixture", "Test Explorer", "viết test C#"]
---

# Kiểm thử đơn vị với NUnit

Nguồn bắt buộc: `Md_baigiang/Kiem-thu-don-vi-voi-NUnit.md` (slide thực hành của GV).
Bổ sung lý thuyết: `Md_baigiang/Naik-ch03-Unit-Testing.md`.

**Đọc file slide trước khi viết code**, kể cả khi đã thuộc NUnit — cách đặt tên và cấu trúc project trong bài phải khớp slide.

## Cảnh báo về sai sót trong slide gốc

Ba chỗ slide sai, đã được ghi chú trong file `.md`. Xử lý như sau:

| Chỗ | Slide viết | Đúng phải là | Cách xử lý trong bài |
|---|---|---|---|
| Bảng Assert, slide 25 | `Assert.GreaterOrEqual(x,y)` = "xác nhận x <= y" | `x >= y` | Dùng ngữ nghĩa đúng của NUnit. Nếu bài yêu cầu chép bảng, chép nguyên văn slide và thêm chú thích. |
| Ví dụ slide 27 | `Assert.AreEqual(kt.cong(8,9), 17)` | `Assert.AreEqual(17, kt.cong(8,9))` | NUnit quy ước `(expected, actual)`. Viết đúng thứ tự, ghi chú một dòng rằng slide đảo tham số. |
| Test Explorer slide 29 | Hiện `Test_KtraCP`, `Test_Nhapso` | Không có trong code slide 27 | Bỏ qua, không bịa thêm hàm để khớp ảnh. |

## Quy ước đặt tên (theo slide)

- Solution: `KiemThuPM`
- Project cần kiểm thử: `DuAnCanKiemThu` — kiểu **Console App (.NET Framework)**
- Project kiểm thử: `DuAnKiemThu` — kiểu **Class Library (.NET Framework)**, *không* phải .NET Standard
- Tên phương thức test: `Test_<TênHàmĐượcKiểmThử>` — ví dụ `Test_KtraNT`, `Test_Cong`
- Slide 3 dặn: tên hàm test phải nói rõ test cái gì, dạng `Test_A_Do_B`, **tên dài không sao**

Khi làm bài tập lớn, giữ nguyên bộ tên này trừ khi đề yêu cầu khác — chấm bài sẽ đối chiếu với slide.

## Các bước tạo project (slide 6–19)

1. **File → New → Project** → `Console App (.NET Framework)` → Name `DuAnCanKiemThu`, Solution name `KiemThuPM`, tích **Create directory for solution**.
2. Chuột phải **solution** → **Add → New Project** → `Class Library (.NET Framework)` → Name `DuAnKiemThu`.
3. Chuột phải **project kiểm thử** → **Add → Reference** → tab **Projects → Solution** → tích `DuAnCanKiemThu` → OK.
4. **Tools → NuGet Package Manager → Manage NuGet Packages for Solution** → tab **Browse** → tìm `nunit` → chọn **cả hai project** → **Install**.
5. Cài thêm **NUnit3TestAdapter** (slide 16 hiện `v3.15.1`) để Test Explorer nhận diện và chạy được test.
6. Viết code test.
7. **Test → Windows → Test Explorer** (`Ctrl+E, T`) → chuột phải test → **Run Selected Tests**.

Khi đề bài chỉ hỏi code, bỏ qua bước 1–5 nhưng vẫn nêu một câu là cần `NUnit` + `NUnit3TestAdapter`.

## Bộ attribute và Assert được phép dùng

Slide chỉ dạy tập dưới đây. **Mặc định chỉ dùng những cái này.** Nếu cần cái khác (`[TestCase]`, `[SetUp]`, `Assert.Throws`…), được dùng nhưng phải ghi chú "ngoài phạm vi slide".

### Attribute (slide 20–22)

| Attribute | Ý nghĩa |
|---|---|
| `[TestFixture]` | Đánh dấu lớp chứa các đơn vị kiểm thử |
| `[Test]` | Đánh dấu một phương thức là một đơn vị kiểm thử |

Bắt buộc có `using NUnit.Framework;` và `using <NamespaceDựÁnCầnKiểmThử>;`.

### Phương thức Assert (slide 24–26)

`Assert.AreEqual(expected, actual, message)` · `Assert.Less(x,y)` · `Assert.Greater(x,y)` ·
`Assert.GreaterOrEqual(x,y)` · `Assert.LessOrEqual(x,y)` · `Assert.IsNull(obj, msg)` ·
`Assert.IsNotNull(obj, msg)` · `Assert.IsTrue(cond, msg)` · `Assert.IsFalse(cond, msg)`

Luôn truyền `message` khi có nhiều ca dễ nhầm — slide nói `message` là thông điệp hiển thị khi test thất bại.

## Khung code chuẩn

```csharp
using NUnit.Framework;
using DuAnCanKiemThu;

namespace DuAnKiemThu
{
    [TestFixture]
    public class KiemThu
    {
        KiemTraSo kt = new KiemTraSo();

        [Test]
        public void Test_KtraSoNT_SoNguyenTo_TraVeTrue()
        {
            Assert.IsTrue(kt.KtraSoNT(7), "7 la so nguyen to");
        }

        [Test]
        public void Test_KtraSoNT_So1_TraVeFalse()
        {
            Assert.IsFalse(kt.KtraSoNT(1), "1 khong phai so nguyen to");
        }
    }
}
```

## Quy trình làm bài

1. **Đọc đề, xác định các hàm cần kiểm thử.**
2. **Thiết kế ca kiểm thử trước, code sau.** Nếu đề chưa cho danh sách ca, gọi skill `hop-den` (EP/BVA) hoặc `hop-trang` (bao phủ) để sinh ca, rồi mới ánh xạ mỗi ca thành một `[Test]`.
3. **Một ca kiểm thử = một phương thức `[Test]`.** Không gộp nhiều ca vào một hàm bằng nhiều `Assert` liên tiếp — hàm sẽ dừng ở `Assert` đầu tiên thất bại, che mất các ca sau.
4. **Bảng ánh xạ** — luôn kèm bảng này trong bài nộp:

   | Mã ca | Đầu vào | Kết quả mong đợi | Phương thức test | Kết quả chạy |
   |---|---|---|---|---|
   | TC01 | `x = 7` | `true` | `Test_KtraSoNT_SoNguyenTo_TraVeTrue` | Pass |
   | TC02 | `x = 1` | `false` | `Test_KtraSoNT_So1_TraVeFalse` | Fail — `Expected: False But was: True` |

5. **Nếu test thất bại vì code sai (không phải test sai), đó là kết quả đúng của bài.** Ghi rõ lỗi tìm được và nguyên nhân trong mã nguồn — đây thường là phần lấy điểm. Ví dụ mẫu của slide cố tình cài `cong(a,b) { return a - b; }` và `KtraSoNT(1)` trả `true` để test bắt lỗi.
6. **Báo cáo kết quả theo đúng định dạng Test Explorer**: `Message: Expected: <X> But was: <Y>`, kèm `Source`, `Elapsed time`.

## Đặc điểm unit test cần nêu khi đề hỏi lý thuyết (slide 3)

- Code test ngắn gọn, dễ hiểu, dễ đọc.
- Mỗi unit test độc lập, không phụ thuộc unit khác.
- Mỗi unit test là một method trong test class; tên method nói rõ test cái gì.
- Unit test phải nhanh — hạn chế I/O, database, network.
- Chỉ test một đối tượng riêng biệt, không kéo theo class móc nối (ví dụ test Business Class thì không đụng DataAccess Class).

Framework phổ biến cho .NET (slide 4): **NUnit**, **xUnit**, **MSTest**.
