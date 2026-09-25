# KIỂM THỬ ĐƠN VỊ VỚI NUNIT

> Môn: Kiểm thử và đảm bảo chất lượng phần mềm — GV: Nguyễn Thị Phương Dung
> Nguồn: `Kiểm thử đơn vị - sd NUnit.pdf` (29 slide)

---

## PHẦN 1. LÝ THUYẾT KIỂM THỬ ĐƠN VỊ

### 1.1. Kiểm thử đơn vị là gì

- Là phương pháp kiểm thử phần mềm trên **từng modul nhỏ** của chương trình.
- Trong các ngôn ngữ hướng đối tượng (ví dụ C#), các đơn vị kiểm thử này có thể là các **hàm / phương thức** hay **lớp**.
- Một đơn vị kiểm thử được dùng để kiểm tra **một đơn vị công việc** với **một kết quả giả định** nào đó.
- Nếu kết quả thực thi của đơn vị công việc cần kiểm tra **khác** với kết quả giả định thì đơn vị kiểm thử **thất bại**.

<!-- slide 2 -->

### 1.2. Một số đặc điểm của unit test

- Code unit test phải **ngắn gọn, dễ hiểu, dễ đọc**.
- Mỗi unit test là **1 đơn vị riêng biệt, độc lập**, không phụ thuộc vào unit khác.
- Mỗi unit test là **1 method trong test class**, tên method cũng là tên UnitTest. Do đó nên đặt tên hàm rõ ràng, nói rõ unit test này test cái gì (dạng `Test_A_Do_B`); tên method có thể rất dài cũng không sao.
- Unit Test phải **nhanh**, vì nó sẽ được chạy để kiểm định lỗi **mỗi lần build**. Do đó trong unit test nên hạn chế các task tốn thời gian như gọi I/O, database, network,…
- Unit Test nên **test từng đối tượng riêng biệt**. Ví dụ: Unit Test cho Business Class thì chỉ test chính BusinessClass đó, không nên đụng tới các class móc nối với nó (DataAccess Class chẳng hạn).

<!-- slide 3 -->

### 1.3. Framework cho Unit Testing

- Unit Testing có thể được thực hiện dễ dàng nhờ các **framework**.
- Một số Framework phổ biến hỗ trợ cho các nhà phát triển .NET:
  - **NUnit**
  - **xUnit**
  - **MSTest**

<!-- slide 4 -->

---

## PHẦN 2. SỬ DỤNG NUNIT

### 2.1. Các bước sử dụng NUnit

1. Tạo dự án cần kiểm thử.
2. Tạo dự án kiểm thử.
3. Tạo liên kết giữa 2 dự án trên.
4. Cài đặt **NUnit** để được hỗ trợ framework test.
5. Cài đặt **NUnit3TestAdapter** để sử dụng các phương thức thực thi các đơn vị kiểm thử.
6. Thực hiện viết lệnh.
7. Thực hiện test.

<!-- slide 5-6 -->

---

### 2.2. Bước 1 — Tạo dự án cần kiểm thử

Lý thuyết:
- Sử dụng Visual Studio tạo một **solution**.
- Trong solution tạo một **project cần kiểm thử**.
- Trong project tạo các **hàm cần kiểm thử** — đây chính là các đơn vị cần kiểm thử.

Thao tác cụ thể trên Visual Studio (theo ảnh chụp hộp thoại **New Project**):

1. Mở Visual Studio → menu **File → New → Project…**
2. Ở khung bên trái chọn **Installed → Visual C#**.
3. Ở danh sách template giữa chọn **Console App (.NET Framework) — Visual C#**.
   (Mô tả template: *A project for creating a command-line application*.)
4. Điền các ô ở dưới:
   - **Name**: `DuAnCanKiemThu`
   - **Location**: `D:\TLU\Kiemthu&DBCLPM\ThucHanh\`
   - **Solution name**: `KiemThuPM`
   - **Framework**: `.NET Framework 3.5`
5. Tích chọn **Create directory for solution** (không tích **Add to Source Control**).
6. Nhấn **OK**.

Kết quả: có solution `KiemThuPM` chứa project `DuAnCanKiemThu`.

<!-- slide 7-8 -->

---

### 2.3. Bước 2 — Tạo dự án kiểm thử

Lý thuyết:
- Tạo project kiểm thử đơn vị **trong cùng solution** với project cần kiểm thử.
- Kiểu của project là **Class Library**.

Thao tác cụ thể (theo ảnh chụp hộp thoại **Add New Project**):

1. Trong **Solution Explorer**, nhấn chuột phải vào **solution** `KiemThuPM` → **Add → New Project…**
2. Khung bên trái chọn **Installed → Visual C#**.
3. Trong danh sách template chọn **Class Library (.NET Framework) — Visual C#**
   (chú ý: **không** chọn `Class Library (.NET Standard)`; mô tả template đúng là *A project for creating a C# class library (.dll)*).
4. Điền:
   - **Name**: `DuAnKiemThu`
   - **Location**: `D:\TLU\Kiemthu&DBCLPM\ThucHanh\KiemThuPM`
   - **Framework**: `.NET Framework 3.5`
5. Nhấn **OK**.

Kết quả: solution `KiemThuPM` có **2 project**: `DuAnCanKiemThu` và `DuAnKiemThu`.

<!-- slide 9-10 -->

---

### 2.4. Bước 3 — Tạo liên kết giữa 2 dự án

Lý thuyết:
- Trong cửa sổ solution, nhấn **chuột phải vào dự án kiểm thử**, chọn **Add > Reference**.
- Trong cửa sổ **Reference Manager** chọn **dự án cần kiểm thử**.

Thao tác cụ thể (theo ảnh chụp menu chuột phải và cửa sổ Reference Manager):

1. Trong **Solution Explorer**, nhấn chuột phải vào project **`DuAnKiemThu`** (dự án kiểm thử).
2. Trong menu ngữ cảnh chọn **Add** → menu con hiện ra gồm: `New Item… (Ctrl+Shift+A)`, `Existing Item… (Shift+Alt+A)`, `New Folder`, **`Reference…`**, `Web Reference…`, `Service Reference…`, `Connected Service`, `Analyzer…`, `Windows Form…`, `User Control…`, `Component…`, `Class… (Shift+Alt+C)`.
3. Chọn **Reference…**
4. Cửa sổ **Reference Manager - DuAnKiemThu** mở ra → khung trái chọn tab **Projects → Solution**.
5. Trong danh sách bên phải **tích vào ô checkbox** của **`DuAnCanKiemThu`**.
6. Nhấn **OK**.

Kiểm tra kết quả: mở nhánh **`DuAnKiemThu` → References** trong Solution Explorer sẽ thấy xuất hiện mục **`DuAnCanKiemThu`** nằm cùng với `Analyzers`, `System`, `System.Core`, `System.Data`, `System.Data.DataSetExtensions`, `System.Xml`, `System.Xml.Linq`.

<!-- slide 11-13 -->

---

### 2.5. Bước 4 — Cài đặt NUnit

Lý thuyết:
- Chọn **Tool / NuGet Package Manager / Manage NuGet Packages for Solution**.
- Trong cửa sổ **NuGet – Solution** chọn tab **Browse** và gõ cụm từ `nunit` trong ô tìm kiếm, chọn **NUnit**.
- Bên khung cửa sổ NUnit bên phải chọn **Project** (bao gồm **hai dự án**) và nhấn **Install**.

Thao tác cụ thể (theo các ảnh chụp màn hình):

1. Vào menu **Tools** → **NuGet Package Manager** → **Manage NuGet Packages for Solution…**
   (menu con còn có `Package Manager Console` và `Package Manager Settings`).
2. Cửa sổ **NuGet - Solution** mở ra với tiêu đề **Manage Packages for Solution**. Chọn tab **Browse** (các tab: `Browse`, `Installed`, `Updates`, `Consolidate`).
3. Gõ `nunit` vào ô tìm kiếm. Có thể tích **Include prerelease**. **Package source**: `nuget.org`.
4. Trong danh sách kết quả chọn gói đầu tiên: **NUnit** — *by Charlie Poole, Rob Prouse, 56M downloads* — `v3.12.0`
   (mô tả: *NUnit is a unit-testing framework for all .NET languages with a strong TDD focus*).
5. Ở khung bên phải, trong bảng **Project / Version**, **tích chọn cả hai dự án**: `DuAnCanKiemThu` và `DuAnKiemThu`.
6. Ở mục **Version** chọn `Latest stable 3.12.0` → nhấn nút **Install**.
7. Nếu xuất hiện cửa sổ **Preview Changes** (nội dung: *Visual Studio is about to make changes to this solution. Click OK to proceed with the changes listed below* — liệt kê `DuAnKiemThu / Installing: NUnit.3.12.0` và `DuAnCanKiemThu / Installing: NUnit.3.12.0`) thì ấn nút **OK**.

**Kiểm tra cài đặt NUnit**: trong **References** của **mỗi dự án** sẽ thấy xuất hiện **`nunit.framework`**.
Cụ thể trong Solution Explorer, `Solution 'KiemThuPM' (2 projects)`:
- `DuAnCanKiemThu → References →` `Analyzers`, **`nunit.framework`**, `System`, `System.Core`, `System.Data`, `System.Data.DataSetExtensions`, `System.Xml`, `System.Xml.Linq`; ngoài ra project có thêm file `packages.config` và `Program.cs`.
- `DuAnKiemThu → References →` `Analyzers`, `DuAnCanKiemThu`, **`nunit.framework`**, `System`, `System.Core`, `System.Data`, …

<!-- slide 14-18 -->

---

### 2.6. Bước 5 — Cài đặt NUnit3TestAdapter

- **Mục đích**: để sử dụng các **phương thức thực thi các đơn vị kiểm thử NUnit** trong Visual Studio.
- Cách làm giống hệt bước cài NUnit: **Tools → NuGet Package Manager → Manage NuGet Packages for Solution → tab Browse →** gõ `nunit` → trong danh sách kết quả chọn gói **NUnit3TestAdapter** (*by Charlie Poole, Terje Sandstrom, 20.9M downloads*, `v3.15.1` — mô tả: *NUnit 3 adapter for running tests in Visual Studio. Works with NUnit 3.x, use the NUnit…*) → tích chọn các project → **Install** → **OK** ở cửa sổ Preview Changes nếu có.

> Các gói khác cùng xuất hiện trong kết quả tìm kiếm (không cài): `NUnit.Extension.NUnitProjectLoader` (v3.6.0), `NUnit.ConsoleRunner` (v3.10.0).

<!-- slide 19 -->

---

## PHẦN 3. VIẾT MÃ KIỂM THỬ

### 3.1. Các thuộc tính TestFixture, Test

- **NUnit** chứa hai thuộc tính **TestFixture** và **Test** dùng để đánh dấu **lớp** và **phương thức** sẽ là các đơn vị kiểm thử (unit tests).
- Trước khi sử dụng hai thuộc tính này, cần khai báo thư viện NUnit:

```csharp
using NUnit.Framework;
```

- Thuộc tính **TestFixture** được đặt trong cặp dấu ngoặc vuông `[]` **trước tên lớp kiểm thử**.
- Thuộc tính **Test** được đặt trong cặp dấu ngoặc vuông `[]` **trước tên phương thức kiểm thử**.

Mã minh họa trên slide:

```csharp
using NUnit.Framework;

namespace DuAnKiemThu
{
    [TestFixture]
    public class KiemThu
    {
        [Test]
        public void Test_KtraNT()
        {

        }
        [Test]
        public void Test_Nhapso()
        {

        }
    }
}
```

<!-- slide 20-22 -->

---

### 3.2. Lớp Assert

- Lớp **Assert** như chiếc **cầu nối** giữa mã chương trình cần kiểm thử và NUnit.
- Mỗi đơn vị kiểm thử sẽ dùng lớp này với mục đích **khai báo một giả định nào đó là tồn tại**.
- Nếu các đối số được chuyển vào lớp **Assert** thực hiện cho ra kết quả **khác với giả định** thì đơn vị kiểm thử này **tìm ra lỗi**; ngược lại chương trình không bị lỗi.

<!-- slide 23 -->

### 3.3. Các phương thức của lớp Assert

| Phương thức | Mô tả |
|---|---|
| `Assert.AreEqual(expected, actual [, string message])` | Là phương thức thường xuyên được dùng trong quá trình kiểm thử. `expected` là giá trị **kỳ vọng**; `actual` là giá trị **thực**; `message` là thông điệp sẽ hiển thị nếu kiểm thử thất bại. |
| `Assert.Less(x, y)` | Xác nhận `x < y` |
| `Assert.Greater(x, y)` | Xác nhận `x > y` |
| `Assert.GreaterOrEqual(x, y)` | Xác nhận `x <= y` *(nguyên văn slide; theo NUnit thực tế phương thức này xác nhận `x >= y`)* |
| `Assert.LessOrEqual(x, y)` | Xác nhận `x >= y` *(nguyên văn slide; theo NUnit thực tế phương thức này xác nhận `x <= y`)* |
| `Assert.IsNull(object [, string message])` | Xác nhận một đối tượng là `null`, ngược lại kiểm thử thất bại. |
| `Assert.IsNotNull(object [, string message])` | Xác nhận một đối tượng là **khác** `null`, ngược lại kiểm thử thất bại. |
| `Assert.IsTrue(bool condition [, string message])` | Xác nhận điều kiện đã cho là **đúng**, ngược lại kiểm thử thất bại. |
| `Assert.IsFalse(bool condition [, string message])` | Xác nhận điều kiện đã cho là **sai**, ngược lại kiểm thử thất bại. |

<!-- slide 24-26 -->

---

## PHẦN 4. VÍ DỤ ĐẦY ĐỦ

Slide đặt hai file cạnh nhau: bên trái là **dự án cần kiểm thử**, bên phải là **dự án kiểm thử**.

### 4.1. Dự án cần kiểm thử — `DuAnCanKiemThu`

```csharp
using System.Text;

namespace DuAnCanKiemThu
{
    public class KiemTraSo
    {
        public bool KtraSoNT(int x)
        {
            int a;
            for (int i = 2; i <= x / 2; i++)
                if (x % i == 0)
                    return false;
            return true;
        }
        public int cong(int a, int b)
        {
            return a - b;
        }
    }
}
```

> Ghi chú: biến `int a;` được khai báo nhưng không dùng (đúng như trong ảnh). Phương thức `cong` cố tình viết sai (`a - b` thay vì `a + b`) để minh họa việc unit test phát hiện lỗi.

### 4.2. Dự án kiểm thử — `DuAnKiemThu`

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
        public void Test_KtraNT()
        {
            bool x = kt.KtraSoNT(1);
            Assert.IsFalse(x);
        }
        [Test]
        public void Test_Cong()
        {
            Assert.AreEqual(kt.cong(8, 9), 17);
        }
    }
}
```

### 4.3. Kết quả mong đợi

- `Test_KtraNT`: gọi `KtraSoNT(1)`. Vòng `for` không chạy lần nào (vì `x/2 = 0`) nên hàm trả về `true`, trong khi test kỳ vọng `false` ⇒ **test thất bại**, thông báo: `Expected: False But was: True`.
- `Test_Cong`: `cong(8, 9)` trả về `8 - 9 = -1`, kỳ vọng `17` ⇒ **test thất bại**.

<!-- slide 27 -->

---

## PHẦN 5. THỰC HIỆN KIỂM THỬ

### 5.1. Mở cửa sổ Test Explorer

- Sử dụng cửa sổ **Test Explorer** để thực thi các unit test.
- Mở cửa sổ Test Explorer bằng cách vào menu **Test / Windows / Test Explorer**.

Thao tác cụ thể:

1. Trên thanh menu chọn **Test**.
2. Menu xổ xuống gồm: `Run`, `Debug`, `Playlist`, `Test Settings`, **`Windows`**.
3. Trỏ vào **Windows** → menu con hiện ra: **`Test Explorer` (Ctrl+E, T)** và `Code Coverage Results` (Ctrl+E, C).
4. Chọn **Test Explorer**.

<!-- slide 28 -->

### 5.2. Chạy test và xem kết quả

Tại cửa sổ **Test Explorer**:

1. **Bấm chuột phải** vào đơn vị test cần chạy.
2. Chọn **Run Selected Tests**
   (menu chuột phải còn có: `Debug Selected Tests`, `Associate to Test Case`, `Expand All` (Ctrl+Right Arrow), `Collapse All` (Ctrl+Left Arrow), `Add to Playlist`, `Copy`, `Select All` (Ctrl+A), `Open Test` (F12)).
3. **Kết quả** sẽ được hiển thị ở **bên dưới** cửa sổ Test Explorer.

Ảnh chụp minh họa cửa sổ Test Explorer:
- Thanh công cụ có: ô **Search**, các nút **Run All**, **Run…**, **Playlist : All Tests**.
- Cây kết quả: `KiemThuPM (3 tests) 2 failed` → `DuAnKiemThu (3)` — 334 ms → `DuAnKiemThu (3)` — 334 ms → `KiemThu (3)` — 334 ms, gồm các test:
  - `Test_KtraCP` — 193 ms — thất bại
  - `Test_KtraNT` — 141 ms — thất bại (đang được chọn)
  - `Test_Nhapso`
- Khung chi tiết bên dưới hiển thị:
  - Tên test: `Test_KtraNT`
  - `Source: KiemThu.cs line 16`
  - `Message: Expected: False But was: True`
  - `Elapsed time: 0:00:00.141`
  - `StackTrace: KiemThu.Test_KtraNT()`

<!-- slide 29 -->
