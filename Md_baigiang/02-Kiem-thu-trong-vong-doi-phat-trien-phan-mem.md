# CHƯƠNG II. KIỂM THỬ TRONG VÒNG ĐỜI PHÁT TRIỂN HỆ THỐNG PHẦN MỀM

> Môn: Kiểm thử và đảm bảo chất lượng phần mềm — GV: Nguyễn Thị Phương Dung
> Nguồn: `Chuong 2.pdf` (72 slide)

---

## NỘI DUNG CHƯƠNG

1. Phát triển phần mềm và kiểm thử phần mềm
2. Các mô hình phát triển phần mềm
3. Mức độ kiểm thử
4. Các loại kiểm thử
5. Kiểm thử và bảo trì

<!-- slide 1-3 -->

---

## PHẦN 1. PHÁT TRIỂN PHẦN MỀM VÀ KIỂM THỬ PHẦN MỀM

### 1.1. Quan hệ giữa mô hình phát triển và kiểm thử

- **Mô hình phát triển phần mềm (software development model)** mô tả các loại hoạt động được thực hiện ở mỗi giai đoạn trong một dự án phát triển phần mềm, và cách các hoạt động liên quan với nhau theo một trình tự thời gian hợp lý.
- **Mô hình vòng đời phát triển (development lifecycle model)** được áp dụng cho dự án sẽ có tác động lớn đến quá trình thử nghiệm dự án.
- Cách tổ chức thử nghiệm phải **phù hợp với vòng đời phát triển**, nếu không sẽ không mang lại lợi ích.

### 1.2. Đặc điểm của kiểm thử tốt

- Đối với **mỗi hoạt động phát triển** cần có **một hoạt động kiểm thử tương ứng**.
- **Mỗi cấp độ kiểm thử** cần có các mục tiêu kiểm tra cụ thể và phải được **phân tích và thiết kế rõ ràng**.
- **Người kiểm thử cần tham gia thảo luận** để xác định và tinh chỉnh các yêu cầu, thiết kế; đồng thời tham gia vào việc **xem xét các sản phẩm ngay khi có bản nháp** (review sớm).

<!-- slide 4-5 -->

---

## PHẦN 2. CÁC MÔ HÌNH PHÁT TRIỂN PHẦN MỀM

### 2.0. Phân loại tổng quát

| Nhóm | Mô hình | Tên tiếng Việt |
|---|---|---|
| **Theo hướng phát triển tuần tự** | Waterfall model | Mô hình thác nước |
| | V model | Mô hình V (mô hình chữ V) |
| | Incremental model | Mô hình gia tăng |
| | RAD model | Mô hình RAD (Rapid Application Development) |
| **Theo hướng phát triển lặp** | Spiral model | Mô hình xoắn ốc |
| | Rational Unified Process Model | Mô hình RUP |
| | Agile model | Mô hình phát triển nhanh |

Trong nhóm phát triển lặp, **Agile** còn được chia nhỏ thành:
- Scrum model — Mô hình Scrum
- Kanban model — Mô hình Kanban

<!-- slide 6-7, 23 -->

---

### 2.1. Mô hình thác nước (Waterfall model)

#### Sơ đồ

Các giai đoạn nối tiếp nhau như bậc thang đổ xuống ("General Overview of Waterfall Model"):

```mermaid
flowchart TD
    A["Requirement gathering and analysis<br/>(Thu thập & phân tích yêu cầu)"] --> B["System Design<br/>(Thiết kế hệ thống)"]
    B --> C["Implementation<br/>(Lập trình / cài đặt)"]
    C --> D["Testing<br/>(Kiểm thử)"]
    D --> E["Deployment of System<br/>(Triển khai hệ thống)"]
    E --> F["Maintenance<br/>(Bảo trì)"]
```

Thứ tự 6 giai đoạn: Thu thập & phân tích yêu cầu → Thiết kế hệ thống → Cài đặt → Kiểm thử → Triển khai hệ thống → Bảo trì.

#### Đặc điểm

- Là **mô hình phát triển tuần tự**.
- Mô tả quá trình phát triển phần mềm như **một luồng tuyến tính**.
- Bất kỳ giai đoạn nào trong quá trình phát triển đều sẽ bắt đầu **khi giai đoạn trước đó được hoàn tất**. Về lý thuyết, **không có sự chồng chéo** của các giai đoạn, nhưng trong thực tế sẽ có lợi nếu có **phản hồi sớm** từ giai đoạn sau.
- **Hoạt động kiểm thử chỉ xảy ra sau khi tất cả các bước phát triển khác đã được hoàn thành** (kiểm thử ở cuối vòng đời).

#### Ưu điểm và nhược điểm

| Ưu điểm | Nhược điểm |
|---|---|
| Đơn giản, dễ hiểu và dễ sử dụng | Khi đang trong giai đoạn thử nghiệm, rất khó để quay lại và thay đổi |
| Dễ quản lý do độ cứng của mô hình | Có nhiều rủi ro và không chắc chắn vì không có phần mềm nào được sản xuất cho đến cuối vòng đời |
| Các giai đoạn được xử lý và hoàn thành độc lập, không trùng lặp | Không phải là một mô hình tốt cho các dự án phức tạp và hướng đối tượng |
| Hoạt động tốt cho các dự án nhỏ hơn, nơi các yêu cầu được hiểu rất rõ | Mô hình kém cho các dự án dài và đang diễn ra |
| | Không phù hợp với các dự án có yêu cầu từ trung bình đến cao |

<!-- slide 8-10 -->

---

### 2.2. Mô hình V (V model / Mô hình chữ V)

#### Sơ đồ

Nhánh trái là **vòng đời của nhà phát triển (Developer's Life Cycle — Verification phase)**, nhánh phải là **vòng đời của người kiểm thử (Tester's Life Cycle — Validation phase)**. Mỗi tài liệu phát triển bên trái tương ứng (liên kết ngang) với một mức kiểm thử bên phải.

| Nhánh trái — Hoạt động phát triển (Verification) | ↔ | Nhánh phải — Hoạt động kiểm thử (Validation) |
|---|---|---|
| BRS (Business requirement specifications) — Đặc tả yêu cầu nghiệp vụ | → | Acceptance testing — Kiểm thử chấp nhận |
| SRS (System requirement specifications) — Đặc tả yêu cầu hệ thống | → | System testing — Kiểm thử hệ thống |
| HLD (High level design) — Thiết kế mức cao | → | System integration testing — Kiểm thử tích hợp hệ thống |
| LLD (Low level design) — Thiết kế mức thấp | → | Component testing — Kiểm thử thành phần |
| Coding — Lập trình | → | Unit testing — Kiểm thử đơn vị |

Đáy chữ V là **CODE**: Coding → CODE → Unit testing, rồi đi ngược lên theo nhánh phải.

```mermaid
flowchart LR
    BRS["BRS<br/>Đặc tả yêu cầu nghiệp vụ"] --> SRS["SRS<br/>Đặc tả yêu cầu hệ thống"]
    SRS --> HLD["HLD<br/>Thiết kế mức cao"]
    HLD --> LLD["LLD<br/>Thiết kế mức thấp"]
    LLD --> COD["Coding"]
    COD --> CODE["CODE"]
    CODE --> UT["Unit testing"]
    UT --> CT["Component testing"]
    CT --> SIT["System integration testing"]
    SIT --> ST["System testing"]
    ST --> AT["Acceptance testing"]
    BRS -.-> AT
    SRS -.-> ST
    HLD -.-> SIT
    LLD -.-> CT
```

#### Đặc điểm

- **Tích hợp quy trình kiểm tra trong suốt quá trình phát triển.**
- Thực hiện **nguyên tắc kiểm tra sớm** (early testing).
- Bao gồm các cấp độ kiểm tra được **liên kết với mỗi giai đoạn phát triển tương ứng**.
- Bên trái là các hoạt động phát triển, bên phải là các hoạt động kiểm thử với các mức:
  - Kiểm thử thành phần (component testing)
  - Kiểm thử tích hợp (integration testing)
  - Kiểm thử hệ thống (system testing)
  - Kiểm thử chấp nhận (acceptance testing)

#### Ưu điểm và nhược điểm

| Ưu điểm | Nhược điểm |
|---|---|
| Đơn giản, dễ sử dụng | Rất cứng nhắc và kém linh hoạt |
| Có hoạt động, kế hoạch cụ thể cho quá trình test | Phần mềm được phát triển trong giai đoạn triển khai, do đó không có nguyên mẫu ban đầu của phần mềm được sản xuất |
| Tiết kiệm được thời gian, và có cơ hội thành công cao hơn waterfall | Nếu bất kỳ thay đổi nào xảy ra giữa chừng, thì các tài liệu kiểm tra cùng với các tài liệu yêu cầu phải được cập nhật |
| Chủ động trong việc phát hiện bug, sớm tìm ra bug ngay từ những bước đầu | |

<!-- slide 11-13 -->

---

### 2.3. Mô hình gia tăng (Incremental model)

#### Sơ đồ

Từ một tập **Requirements** chung, dự án tách thành nhiều **Build** (Build 1, Build 2, Build 3...). Mỗi build đi qua chuỗi: **Design & Development → Testing → Implement**.

```mermaid
flowchart LR
    R["Requirements"] --> D1["Build 1: Design & Development"] --> T1["Testing"] --> I1["Implement"]
    R --> D2["Build 2: Design & Development"] --> T2["Testing"] --> I2["Implement"]
    R --> D3["Build 3: Design & Development"] --> T3["Testing"] --> I3["Implement"]
```

#### Đặc điểm

- Với phương pháp chia nhỏ thành từng bản khác nhau, từ **một chu kỳ lớn sẽ được phân chia thành nhiều chu kỳ nhỏ** ứng với từng bản; do đó dự án là **một đa chu kỳ phát triển**.
- Mỗi chu kỳ nhỏ ứng với một bản phân chia gọi là **module** đơn giản hơn và dễ dàng quản lý hơn; mỗi module cũng được xây dựng theo từng bước như: phân tích, đọc yêu cầu dự án, viết thiết kế, tiến hành coding và thực hiện test.
- Nguyên lý của mô hình gia tăng giống như **việc xếp một bức tranh từ các miếng ghép**: miếng ghép nào được hoàn thành trước thì sẽ cho ra một phần bức tranh được thể hiện trước; theo thời gian, số miếng ghép được hoàn thành sẽ gia tăng và sản phẩm ngày càng đi vào hoàn thiện.

#### Ưu điểm và nhược điểm

| Ưu điểm | Nhược điểm |
|---|---|
| Phát triển nhanh chóng, sau khi hoàn thành 1 mô đun là có thể chuyển giao cho khách hàng | Cần lập kế hoạch và thiết kế tốt |
| Mô hình này linh hoạt hơn, ít tốn kém hơn khi thay đổi phạm vi và yêu cầu | Tổng chi phí là cao hơn so với mô hình thác nước |
| Dễ dàng hơn trong việc kiểm tra và sửa lỗi | |
| Giảm chi phí cho lần đầu giao sản phẩm | |

#### Khi nào sử dụng mô hình gia tăng

- Khi các **yêu cầu của hệ thống hoàn chỉnh được xác định và hiểu rõ ràng**.
- Các yêu cầu chính phải được xác định; tuy nhiên, một số chi tiết có thể phát triển theo thời gian.
- **Cần có sản phẩm ra thị trường sớm.**
- **Công nghệ mới** đang được sử dụng.
- **Không có sẵn các nguồn lực** với bộ kỹ năng cần thiết.
- Có một số tính năng và **mục tiêu rủi ro cao**.

<!-- slide 14-17 -->

---

### 2.4. Mô hình RAD (Rapid Application Development)

#### Sơ đồ

```mermaid
flowchart LR
    A["ANALYSIS AND QUICK DESIGN<br/>(Phân tích và thiết kế nhanh)"] --> B["Vòng lặp tạo mẫu:<br/>Demonstrate → Build → Refine"]
    B --> C["TESTING"]
    C --> D["IMPLEMENTATION"]
    B --> B
```

Giai đoạn giữa là một vòng lặp bánh răng gồm **Demonstrate (trình diễn) — Build (xây dựng) — Refine (tinh chỉnh)**, lặp đi lặp lại trước khi sang Testing và Implementation.

#### Đặc điểm

- Là một phương pháp phát triển phần mềm sử dụng **quy hoạch tối thiểu**, có lợi cho việc **tạo mẫu nhanh**.
- Tương tự mô hình gia tăng, dự án được chia thành nhiều modul nhỏ.
- **Khác với mô hình gia tăng**: các modun trong mô hình này được **phát triển song song**.

#### Ưu điểm và nhược điểm

| Ưu điểm | Nhược điểm (điều kiện áp dụng / hạn chế) |
|---|---|
| Cho phép xác định sớm rủi ro công nghệ | Chỉ áp dụng mô hình RAD khi dự án có thời gian gấp rút từ **2 đến 3 tháng** |
| Đáp ứng nhanh chóng với sự thay đổi yêu cầu của khách hàng | Chỉ được sử dụng khi thiết kế có sẵn các module |
| Giảm được thời gian phát triển của sản phẩm | Các yêu cầu dự án rõ ràng |
| Sớm đưa ra được những đánh giá, nhận xét, phản hồi từ khách hàng nên dễ dàng điều chỉnh | Có đủ nguồn lực cả về công cụ, con người, tài liệu, phần mềm hỗ trợ |
| | Tốn chi phí khi xây dựng nhiều team phát triển song song |

<!-- slide 18-20 -->

---

### 2.5. Mô hình lặp (Iterative model)

#### Sơ đồ

Dự án chia thành nhiều **Phase**; mỗi phase lặp lại đủ 5 bước **Define → Develop → Build → Test → Implement**. Kết quả của mỗi phase đều được đưa vào **Live Implementation** (triển khai thực tế).

| | Phase 1 | Phase 2 | Phase 3 |
|---|---|---|---|
| Bước 1 | Define | Define | Define |
| Bước 2 | Develop | Develop | Develop |
| Bước 3 | Build | Build | Build |
| Bước 4 | Test | Test | Test |
| Bước 5 | Implement → Live Implementation | Implement → Live Implementation | Implement → Live Implementation |

#### Đặc điểm

- Phát triển lặp đi lặp lại xảy ra khi các **nhóm tính năng được chỉ định, thiết kế, xây dựng và thử nghiệm cùng nhau** trong một loạt chu kỳ, **thường có thời hạn cố định**.
- Lặp lại có thể liên quan đến các thay đổi đối với các tính năng được phát triển trong các lần lặp trước đó, cùng với các thay đổi trong phạm vi dự án.
- **Mỗi lần lặp lại cung cấp phần mềm hoạt động** ngày càng tăng — là tập hợp con của tập hợp tính năng tổng thể — cho đến khi phần mềm cuối cùng được phân phối.

<!-- slide 21-22 -->

---

### 2.6. Mô hình xoắn ốc (Spiral model)

#### Sơ đồ

Đường xoắn ốc mở rộng dần theo trục **Cumulative cost (chi phí tích lũy)** và chiều **Progress (tiến độ)**. Mỗi vòng xoắn đi qua 4 góc phần tư:

| Góc phần tư | Nội dung |
|---|---|
| Trên–trái | **Objective Identification** — Xác định mục tiêu |
| Trên–phải | **Alternate Evaluation** — Đánh giá phương án: Risk Management (quản lý rủi ro), Prototypes (mẫu thử) |
| Dưới–phải | **Product Development** — Phát triển sản phẩm: Design → Code → Integration → Test → Implementation |
| Dưới–trái | **Next Phase Planning** — Lập kế hoạch pha tiếp theo; kết thúc mỗi vòng là **Release** |

Bên trái còn có mũi tên **Review** (xem xét lại).

#### Đặc điểm

- Mô hình xoắn ốc là **cải tiến của mô hình tuần tự và mẫu thử, thêm vào phân tích rủi ro**.
- Là **quá trình lặp hướng mở rộng, hoàn thiện dần**.
- Sau mỗi lần tăng vòng thì có thể **chuyển giao kết quả thực hiện được cho khách hàng**, nên các chức năng của hệ thống có thể nhìn thấy sớm hơn.
- Các vòng trước đóng vai trò là **mẫu thử** để giúp tìm hiểu thêm các yêu cầu ở những vòng tiếp theo.

#### Ưu điểm và nhược điểm

| Ưu điểm | Nhược điểm |
|---|---|
| Là mô hình kết hợp giữa các tính năng của mô hình prototyping và mô hình thác nước | Chi phí cao và thời gian dài để có sản phẩm cuối cùng |
| Được ưa chuộng cho các dự án lớn, đắt tiền và phức tạp | Phải có kỹ năng tốt để đánh giá rủi ro và giả định |
| Sử dụng nhiều những giai đoạn tương tự như mô hình thác nước, về thứ tự, plan, đánh giá rủi ro, … | |

<!-- slide 24-26 -->

---

### 2.7. Mô hình RUP (Rational Unified Process)

#### Sơ đồ

Biểu đồ RUP có **trục ngang là 4 pha (Phases)** và **trục dọc là các luồng công việc (Workflows)**; độ dày của mỗi dải thể hiện khối lượng công việc của luồng đó trong từng pha.

**4 pha:** Inception → Elaboration → Construction → Transition
**Các vòng lặp (Iterations):** Initial | Elab #1 | Elab #2 | Const #1 | Const #2 | Const #N | Tran #1 | Tran #2

**Các luồng công việc (Workflows):**

| Nhóm | Luồng công việc | Đỉnh cao hoạt động |
|---|---|---|
| Kỹ thuật | Business Modeling (mô hình hóa nghiệp vụ) | Inception |
| | Requirements (yêu cầu) | Inception → đầu Elaboration |
| | Analysis & Design (phân tích & thiết kế) | Elaboration |
| | Implementation (cài đặt) | Construction |
| | Test (kiểm thử) | Construction → Transition |
| | Deployment (triển khai) | Transition |
| Hỗ trợ | Configuration & Change Mgmt (quản lý cấu hình và thay đổi) | Trải đều, tăng dần |
| | Project Management (quản lý dự án) | Trải đều toàn bộ |
| | Environment (môi trường) | Trải đều toàn bộ |

#### Đặc điểm

- **Bắt nguồn từ mô hình xoắn ốc.**
- **Phát triển theo hướng đối tượng.**
- Yêu cầu việc phát triển ứng dụng một cách **chặt chẽ và nghiêm ngặt** với việc đưa ra các mẫu được thực hiện nhanh chóng qua các cuộc làm việc với khách hàng và nhóm dự án; việc lập kế hoạch và đưa ra các chức năng hệ thống một cách tích cực. Kết quả sẽ đưa ra một ứng dụng đáp ứng các yêu cầu của người sử dụng và giúp cho quá trình lên kế hoạch và thực thi nhanh chóng.

<!-- slide 27-28 -->

---

### 2.8. Mô hình Agile

#### Sơ đồ

Chuỗi các vòng lặp (Iteration 1 → Iteration 2 → Iteration 3), mỗi vòng lặp kéo dài khoảng **2–3 tháng** và lặp lại đủ 5 hoạt động:

```mermaid
flowchart LR
    P["Planning<br/>(Lập kế hoạch)"] --> R["Req Analysis<br/>(Phân tích yêu cầu)"]
    R --> D["Designing<br/>(Thiết kế)"]
    D --> B["Building<br/>(Xây dựng)"]
    B --> T["Testing<br/>(Kiểm thử)"]
    T --> P
```

Mỗi Iteration hoàn tất thì chuyển sang Iteration kế tiếp (mũi tên "2–3 Months").

#### Đặc điểm

- **Phát triển dựa trên mô hình lặp và gia tăng.**
- Hệ thống được chia thành các mô đun nhỏ; mỗi lần lặp liên quan đến các quy trình: **lập kế hoạch, phân tích yêu cầu, thiết kế, code, kiểm thử**.
- Vào cuối mỗi vòng lặp sẽ hoàn thành được **một module hoặc chức năng** và có thể đưa cho khách hàng đánh giá và phản hồi.
- Các yêu cầu và giải pháp phát triển sẽ dựa vào **sự kết hợp của các chức năng đã hoàn thành**.

#### Ưu điểm và nhược điểm

| Ưu điểm | Nhược điểm |
|---|---|
| Thường xuyên chuyển giao sản phẩm chất lượng tốt tới khách hàng trong thời gian ngắn | Không thích hợp để xử lý các phụ thuộc phức tạp |
| Khách hàng, nhà phát triển và người thử nghiệm liên tục trao đổi với nhau | Có nhiều rủi ro về tính bền vững, khả năng bảo trì và khả năng mở rộng |
| Tiếp nhận, xử lý những phản hồi và thay đổi của khách hàng một cách linh hoạt trong suốt quá trình phát triển | Cần một team có kinh nghiệm và am hiểu về Agile |
| Đạt được sự hài lòng của khách hàng | Phụ thuộc rất nhiều vào sự tương tác rõ ràng của khách hàng |
| | Chuyển giao công nghệ cho các thành viên mới trong nhóm có thể khá khó khăn do thiếu tài liệu |

<!-- slide 29-31 -->

---

### 2.9. Ngữ cảnh áp dụng vòng đời phát triển phần mềm

- Việc **lựa chọn mô hình vòng đời phát triển phần mềm** nào tùy thuộc vào:
  - **Mục tiêu của dự án**
  - **Các ưu tiên về kinh doanh**
  - **Các rủi ro có thể xảy ra**
- Đôi khi, tùy thuộc vào bối cảnh của dự án, có thể cần **kết hợp hoặc tổ chức lại** các mô hình phát triển phần mềm.

<!-- slide 32 -->

---

## PHẦN 3. MỨC ĐỘ KIỂM THỬ (TEST LEVELS)

### 3.1. Khái niệm

- Mức độ kiểm thử là **các nhóm hoạt động kiểm tra được tổ chức và quản lý cùng nhau**.
- Mỗi mức độ kiểm thử là **một ví dụ của quá trình thử nghiệm** được thực hiện liên quan đến phần mềm ở **cấp độ phát triển nhất định**, từ các đơn vị hoặc thành phần riêng lẻ đến hệ thống hoàn chỉnh hoặc, nếu có, các hệ thống nhỏ trong hệ thống lớn.
- Mỗi mức độ kiểm thử có liên quan đến **các hoạt động khác nhau trong vòng đời phát triển phần mềm**.

### 3.2. Phân loại mức độ kiểm thử

1. **Kiểm thử thành phần** (component testing)
2. **Kiểm thử tích hợp** (integration testing)
3. **Kiểm thử hệ thống** (system testing)
4. **Kiểm thử chấp nhận** (acceptance testing)

### 3.3. Đặc trưng chung của các mức độ kiểm thử

Mỗi mức độ kiểm thử đều được mô tả qua 5 đặc trưng:

1. **Mục tiêu cụ thể**
2. **Cơ sở kiểm thử** (test basis) — được tham chiếu để rút ra các trường hợp kiểm thử
3. **Đối tượng kiểm tra** (test object) — tức là những gì đang được kiểm tra
4. **Các khiếm khuyết và hư hỏng điển hình** (typical defects and failures)
5. **Các cách tiếp cận và trách nhiệm cụ thể** — ai thực hiện, tiếp cận thế nào

<!-- slide 33-36 -->

---

### 3.4. KIỂM THỬ THÀNH PHẦN (component testing)

Kiểm thử thành phần — còn được gọi là **kiểm thử đơn vị (unit testing)** hoặc **kiểm thử mô-đun (module testing)** — tập trung vào các thành phần riêng biệt có thể kiểm tra được.

#### Mục tiêu

- Giảm rủi ro
- Xác minh xem các **hành vi chức năng và phi chức năng của thành phần** có đúng như thiết kế không
- Xây dựng **niềm tin vào chất lượng của thành phần**
- **Tìm ra các khuyết tật trong thành phần**
- **Ngăn chặn các khuyết tật tiềm ẩn** có thể xảy ra ở các mức kiểm thử cao hơn

#### Cơ sở kiểm thử (cơ sở thử nghiệm)

- Thiết kế chi tiết
- Mã nguồn
- Mô hình dữ liệu
- Thông số kỹ thuật của thành phần

#### Đối tượng kiểm thử

- Thành phần, đơn vị hoặc các mô đun nhỏ
- Mã nguồn và cấu trúc dữ liệu
- Lớp (class)
- Cơ sở dữ liệu

#### Các khuyết tật điển hình

- Chức năng không chính xác
- Các vấn đề về luồng dữ liệu không đúng
- Mã nguồn không chính xác
- Tính logic không phù hợp

#### Cách tiếp cận và trách nhiệm cụ thể

- **Thực hiện bởi người lập trình** (developer)
- Chạy thử sau khi viết mã nguồn, **sửa chữa ngay khi thấy lỗi**
- Trong **mô hình Agile**, các trường hợp kiểm thử ở mức này **có thể được viết trước khi viết mã nguồn** (TDD)

<!-- slide 37-40 -->

---

### 3.5. KIỂM THỬ TÍCH HỢP (integration testing)

Là kiểm thử **tương tác giữa các thành phần trong hệ thống**.

#### Mục tiêu

- Giảm rủi ro
- **Xác minh và chỉ ra các hành vi không đúng thiết kế** của các chức năng và phi chức năng của **các giao diện**
- Xây dựng **niềm tin vào chất lượng của các giao diện**
- **Tìm ra khiếm khuyết** (trong chính giao diện đang kiểm thử hoặc trong các thành phần tích hợp khác)
- Ngăn chặn các khiếm khuyết tiềm ẩn có thể xảy ra ở các mức kiểm thử cao hơn

#### Cơ sở kiểm thử (cơ sở thử nghiệm)

- Bản thiết kế phần mềm và hệ thống
- Biểu đồ trình tự (sequence diagram)
- Đặc điểm giao diện và giao thức truyền thông
- Kiến trúc ở cấp thành phần hoặc hệ thống
- Quy trình làm việc (workflow)
- Định nghĩa giao diện bên ngoài

#### Đối tượng kiểm thử

- Các thành phần hoặc hệ thống con
- Cơ sở dữ liệu
- Cơ sở hạ tầng
- Giao diện
- API
- Microservices

#### Các khuyết tật và hư hỏng điển hình **trong cấp độ thành phần**

- Dữ liệu không chính xác, thiếu dữ liệu hoặc mã hóa dữ liệu không đúng
- Trình tự hoặc thời gian gọi giao diện không chính xác
- Giao diện không khớp
- Lỗi trong giao tiếp giữa các thành phần
- Lỗi giao tiếp không được xử lý hoặc xử lý không đúng giữa các thành phần
- Các giả định không chính xác về ý nghĩa, đơn vị hoặc ranh giới của dữ liệu được chuyển giữa các thành phần

#### Các khuyết tật và hư hỏng điển hình **trong cấp độ hệ thống**

- Cấu trúc thông báo không nhất quán giữa các hệ thống
- Dữ liệu không chính xác, dữ liệu bị thiếu hoặc mã hóa dữ liệu không đúng
- Giao diện không khớp
- Lỗi trong giao tiếp giữa các hệ thống
- Lỗi giao tiếp không được xử lý hoặc xử lý không đúng giữa các hệ thống
- Các giả định không chính xác về ý nghĩa, đơn vị hoặc ranh giới của dữ liệu được chuyển giữa các hệ thống
- Không tuân thủ các quy định bảo mật bắt buộc

#### Cách tiếp cận và trách nhiệm cụ thể

- Tùy thuộc vào **cấp độ tích hợp** để tiếp cận vào đúng đối tượng của cấp độ đó:
  - **Tích hợp thành phần**: tập trung vào kiểm thử giao tiếp giữa các thành phần, các module
  - **Tích hợp hệ thống**: tập trung vào kiểm thử giao tiếp giữa các hệ thống
- Các loại kiểm thử cần tiếp cận: **chức năng, phi chức năng và kết cấu**
- **Trách nhiệm trong tích hợp thành phần là các nhà phát triển (developer)**
- **Trách nhiệm trong tích hợp hệ thống là của các nhà kiểm thử (tester)**

<!-- slide 41-46 -->

---

### 3.6. KIỂM THỬ HỆ THỐNG (system testing)

Kiểm thử hệ thống tập trung vào **hành vi và khả năng của toàn bộ hệ thống hoặc sản phẩm**, thường xem xét các tác vụ **từ đầu đến cuối (end-to-end)** mà hệ thống có thể thực hiện và các **hành vi phi chức năng** mà hệ thống thể hiện khi thực hiện các nhiệm vụ đó.

#### Mục tiêu

- Giảm rủi ro
- Xác minh xem các hành vi chức năng và phi chức năng của hệ thống có **đúng như thiết kế**
- **Xác nhận rằng hệ thống đã hoàn tất** và sẽ hoạt động như mong đợi
- Xây dựng **niềm tin vào chất lượng của toàn hệ thống**
- **Tìm ra các khiếm khuyết**
- Ngăn ngừa các khiếm khuyết tiềm ẩn có khả năng thoát ra các cấp kiểm tra cao hơn hoặc sản xuất

#### Cơ sở kiểm thử (cơ sở thử nghiệm)

- Đặc tả yêu cầu hệ thống và phần mềm (chức năng và phi chức năng)
- Báo cáo phân tích rủi ro
- Kịch bản các ca sử dụng (use case)
- Mô hình hành vi của hệ thống
- Biểu đồ trạng thái
- Hướng dẫn sử dụng hệ thống

#### Đối tượng kiểm thử

- Ứng dụng
- Hệ thống phần cứng / phần mềm
- Hệ điều hành
- Hệ thống đang kiểm tra (SUT — System Under Test)
- Cấu hình dữ liệu và cấu hình hệ thống

#### Các khuyết tật và hư hỏng điển hình

- Tính toán không chính xác
- Hành vi chức năng hoặc phi chức năng của hệ thống không chính xác hoặc không mong muốn
- Kiểm soát không chính xác luồng dữ liệu trong hệ thống
- Không thực hiện đúng và đầy đủ các chức năng, nhiệm vụ
- Hệ thống không hoạt động bình thường trong (các) môi trường hệ thống
- Hệ thống không hoạt động như mô tả trong hướng dẫn sử dụng

#### Các cách tiếp cận và trách nhiệm cụ thể

- Tiếp cận tập trung vào **hành vi tổng thể, từ đầu đến cuối** của hệ thống nói chung, **cả về chức năng và phi chức năng**.
- Thường được thực hiện bởi **những người kiểm tra độc lập**, những người phụ thuộc nhiều vào các thông số kỹ thuật.
- **Khuyết tật trong thông số kỹ thuật** có thể dẫn đến thiếu hiểu biết hoặc bất đồng về hành vi hệ thống mong đợi, tạo ra những **kết quả lỗi giả (false positive/negative)**, làm lãng phí thời gian và giảm hiệu quả phát hiện khuyết tật.

<!-- slide 47-51 -->

---

### 3.7. KIỂM THỬ CHẤP NHẬN (acceptance testing)

Kiểm thử chấp nhận, giống như kiểm thử hệ thống, thường tập trung vào **hành vi và khả năng của toàn bộ hệ thống hoặc sản phẩm**.

#### Mục tiêu

- **Thiết lập niềm tin vào chất lượng của toàn bộ hệ thống**
- **Xác nhận hệ thống đã hoàn thiện** và sẽ hoạt động như mong đợi
- **Xác minh các hành vi chức năng và phi chức năng** của hệ thống như mong đợi

#### Các hình thức kiểm thử chấp nhận phổ biến

1. **Kiểm tra chấp nhận của người dùng** (User Acceptance Testing — UAT)
2. **Kiểm tra chấp nhận hoạt động / vận hành** (Operational Acceptance Testing — OAT)
3. **Kiểm tra chấp nhận theo hợp đồng và quy định** (Contractual and Regulatory Acceptance Testing)
4. **Kiểm tra alpha và beta**

##### (1) Kiểm tra sự chấp nhận của người dùng

- Tập trung vào việc **xác nhận tính phù hợp để sử dụng hệ thống** trong một môi trường hoạt động thực tế hoặc mô phỏng.
- Mục tiêu chính là **xây dựng tin tưởng rằng người dùng có thể sử dụng hệ thống để đáp ứng nhu cầu của họ**, đáp ứng các yêu cầu và thực hiện quy trình kinh doanh với khó khăn, chi phí và rủi ro tối thiểu.

##### (2) Kiểm tra chấp nhận hoạt động

- **Thực hiện bởi nhân viên vận hành hoặc quản trị hệ thống** trong một môi trường sản xuất (hoặc mô phỏng).
- Mục tiêu chính: xây dựng niềm tin rằng các nhà điều hành hoặc quản trị viên hệ thống **có thể giữ cho hệ thống hoạt động bình thường** cho người dùng trong môi trường hoạt động, thậm chí trong những điều kiện đặc biệt hoặc khó khăn.
- Các bài kiểm tra tập trung vào các khía cạnh hoạt động:
  - Kiểm tra **sao lưu và khôi phục**
  - **Cài đặt, gỡ cài đặt và nâng cấp**
  - **Khôi phục sau thảm họa**
  - **Quản lý người dùng**
  - **Tác vụ bảo trì**
  - **Nhiệm vụ tải và di chuyển dữ liệu**
  - **Kiểm tra lỗ hổng bảo mật**
  - **Kiểm tra hiệu suất**

##### (3) Kiểm tra chấp nhận theo hợp đồng và quy định

- **Kiểm tra chấp nhận hợp đồng** được thực hiện dựa trên các **tiêu chí chấp nhận của hợp đồng**, khi các bên đồng ý với hợp đồng; thường được thực hiện bởi **người dùng hoặc bởi những người kiểm tra độc lập**.
- **Thử nghiệm chấp nhận theo quy định** được thực hiện dựa trên bất kỳ **quy định nào phải tuân thủ**, chẳng hạn như các quy định của chính phủ, luật pháp hoặc an toàn. Thường được thực hiện bởi người dùng hoặc bởi những người kiểm tra độc lập; đôi khi kết quả được **chứng kiến hoặc kiểm toán bởi các cơ quan quản lý**.
- **Mục tiêu chính**: xây dựng niềm tin rằng **cần phải tuân thủ theo hợp đồng hoặc quy định**.

##### (4) Thử nghiệm alpha và beta

- **Thử nghiệm alpha** được thực hiện **tại tổ chức đang phát triển**, **không phải bởi nhóm phát triển**, mà bởi **khách hàng tiềm năng hoặc khách hàng hiện tại**, hoặc nhà điều hành hoặc **nhóm kiểm tra độc lập**.
- **Thử nghiệm beta** được thực hiện bởi **khách hàng tiềm năng hoặc hiện tại hoặc các nhà khai thác tại địa điểm của chính họ**. Beta thử nghiệm có thể đến sau thử nghiệm alpha, hoặc có thể xảy ra mà không xảy ra bất kỳ thử nghiệm alpha nào trước đó.
- **Mục tiêu của thử nghiệm alpha và beta:**
  - Xây dựng niềm tin cho khách hàng tiềm năng hoặc hiện tại, hoặc người vận hành, rằng họ có thể sử dụng hệ thống trong các **điều kiện bình thường, hàng ngày** và trong hoạt động các môi trường để đạt được mục tiêu với khó khăn, chi phí và rủi ro tối thiểu.
  - **Phát hiện các khiếm khuyết liên quan đến các điều kiện và môi trường mà hệ thống sẽ được sử dụng**, đặc biệt là khi các điều kiện và môi trường đó **khó có thể tái tạo bởi nhóm phát triển**.

#### Cơ sở kiểm thử (cơ sở thử nghiệm)

- Quy trình nghiệp vụ
- Yêu cầu của người dùng hoặc doanh nghiệp
- Quy định, hợp đồng pháp lý và tiêu chuẩn
- Các trường hợp sử dụng của người dùng
- Yêu cầu hệ thống
- Tài liệu hệ thống hoặc tài liệu người dùng
- Quy trình cài đặt
- Báo cáo phân tích rủi ro

Ngoài ra, **cơ sở thử nghiệm chấp nhận vận hành** có thể sử dụng các sản phẩm công việc sau:

- Quy trình sao lưu và khôi phục
- Quy trình khôi phục sau thảm họa
- Yêu cầu phi chức năng
- Tài liệu vận hành
- Hướng dẫn triển khai và cài đặt
- Mục tiêu hiệu suất
- Gói cơ sở dữ liệu
- Các tiêu chuẩn hoặc quy định bảo mật

#### Đối tượng thử nghiệm điển hình

- Hệ thống đang kiểm thử
- Cấu hình dữ liệu và cấu hình hệ thống
- Quy trình nghiệp vụ cho một hệ thống tích hợp đầy đủ
- Hệ thống khôi phục
- Quy trình vận hành và bảo trì
- Biểu mẫu
- Báo cáo
- Dữ liệu sản xuất hiện có và được chuyển đổi

#### Các khuyết tật và hư hỏng điển hình

- Quy trình làm việc của hệ thống **không đáp ứng các yêu cầu của doanh nghiệp hoặc người dùng**
- Các **quy tắc nghiệp vụ không được thực hiện đúng**
- Hệ thống **không đáp ứng các yêu cầu theo hợp đồng hoặc quy định**
- Các **lỗi phi chức năng** như lỗ hổng bảo mật, hiệu suất không đầy đủ hiệu quả dưới tải cao, hoặc hoạt động không đúng trên nền tảng được hỗ trợ

#### Các cách tiếp cận và trách nhiệm cụ thể

- Kiểm tra chấp nhận thường là **trách nhiệm của khách hàng, người dùng doanh nghiệp, chủ sở hữu sản phẩm hoặc người vận hành hệ thống**; các bên liên quan khác cũng có thể tham gia.
- Kiểm thử chấp nhận thường được coi là **cấp kiểm tra cuối cùng trong vòng đời phát triển tuần tự**, nhưng nó cũng có thể xảy ra vào những thời điểm khác — ví dụ: khi nó được cài đặt hoặc tích hợp; hoặc kiểm tra chấp nhận một cải tiến chức năng mới có thể xảy ra **trước khi kiểm tra hệ thống**.

<!-- slide 52-64 -->

---

### 3.8. Bảng tổng hợp 4 mức độ kiểm thử

| Tiêu chí | Kiểm thử thành phần | Kiểm thử tích hợp | Kiểm thử hệ thống | Kiểm thử chấp nhận |
|---|---|---|---|---|
| **Mục tiêu** | Giảm rủi ro; xác minh hành vi chức năng/phi chức năng của thành phần đúng thiết kế; tạo niềm tin vào chất lượng thành phần; tìm khuyết tật; ngăn khuyết tật lọt lên mức cao hơn | Giảm rủi ro; xác minh hành vi của **giao diện**; tạo niềm tin vào chất lượng giao diện; tìm khiếm khuyết trong giao diện/thành phần tích hợp; ngăn khuyết tật lọt lên mức cao hơn | Giảm rủi ro; xác minh hành vi toàn hệ thống đúng thiết kế; xác nhận hệ thống đã hoàn tất; tạo niềm tin vào chất lượng toàn hệ thống; tìm khiếm khuyết; ngăn khuyết tật lọt sang sản xuất | Thiết lập niềm tin vào chất lượng toàn hệ thống; xác nhận hệ thống đã hoàn thiện và hoạt động như mong đợi; xác minh hành vi chức năng và phi chức năng |
| **Cơ sở kiểm thử** | Thiết kế chi tiết; mã nguồn; mô hình dữ liệu; thông số kỹ thuật của thành phần | Bản thiết kế phần mềm/hệ thống; biểu đồ trình tự; đặc điểm giao diện & giao thức truyền thông; kiến trúc; quy trình làm việc; định nghĩa giao diện bên ngoài | Đặc tả yêu cầu hệ thống & phần mềm; báo cáo phân tích rủi ro; kịch bản use case; mô hình hành vi hệ thống; biểu đồ trạng thái; hướng dẫn sử dụng | Quy trình nghiệp vụ; yêu cầu người dùng/doanh nghiệp; quy định & hợp đồng; use case; yêu cầu hệ thống; tài liệu hệ thống/người dùng; quy trình cài đặt; báo cáo phân tích rủi ro |
| **Đối tượng kiểm thử** | Thành phần, đơn vị, mô đun nhỏ; mã nguồn & cấu trúc dữ liệu; lớp; cơ sở dữ liệu | Các thành phần / hệ thống con; cơ sở dữ liệu; cơ sở hạ tầng; giao diện; API; microservices | Ứng dụng; hệ thống phần cứng/phần mềm; hệ điều hành; SUT; cấu hình dữ liệu & hệ thống | Hệ thống đang kiểm thử; cấu hình dữ liệu & hệ thống; quy trình nghiệp vụ; hệ thống khôi phục; quy trình vận hành & bảo trì; biểu mẫu; báo cáo; dữ liệu sản xuất |
| **Khuyết tật điển hình** | Chức năng không chính xác; luồng dữ liệu không đúng; mã nguồn không chính xác; logic không phù hợp | Dữ liệu sai/thiếu/mã hóa sai; trình tự & thời gian gọi giao diện sai; giao diện không khớp; lỗi giao tiếp giữa thành phần/hệ thống; giả định sai về dữ liệu; không tuân thủ quy định bảo mật | Tính toán sai; hành vi chức năng/phi chức năng sai; kiểm soát luồng dữ liệu sai; thiếu chức năng; không chạy được trong môi trường hệ thống; không hoạt động như hướng dẫn sử dụng | Quy trình không đáp ứng yêu cầu doanh nghiệp/người dùng; quy tắc nghiệp vụ sai; không đáp ứng hợp đồng/quy định; lỗi phi chức năng (bảo mật, hiệu suất dưới tải cao, nền tảng) |
| **Ai thực hiện** | **Người lập trình (developer)** — chạy thử sau khi viết code, sửa ngay; Agile có thể viết test trước khi code | **Tích hợp thành phần: nhà phát triển**; **tích hợp hệ thống: nhà kiểm thử (tester)** | **Người kiểm tra độc lập**, phụ thuộc nhiều vào thông số kỹ thuật | **Khách hàng, người dùng doanh nghiệp, chủ sở hữu sản phẩm hoặc người vận hành hệ thống**; các bên liên quan khác có thể tham gia |

---

## PHẦN 4. CÁC LOẠI KIỂM THỬ (TEST TYPES)

### 4.1. Khái niệm

- **Loại kiểm thử** là một nhóm các hoạt động kiểm tra nhằm mục đích kiểm tra **các đặc tính cụ thể của hệ thống phần mềm, hoặc một phần của hệ thống**, dựa trên các **mục tiêu thử nghiệm cụ thể**.
- Phân loại mục tiêu kiểm thử:
  - Đánh giá **các đặc điểm chất lượng chức năng**
  - Đánh giá **các đặc điểm chất lượng phi chức năng**
  - Đánh giá xem **cấu trúc hoặc kiến trúc** của thành phần hoặc hệ thống có đúng, đầy đủ, và theo quy định
  - Đánh giá **tác động của các thay đổi**

<!-- slide 65-66 -->

---

### 4.2. Kiểm thử chức năng (functional testing)

- Là **kiểm tra, đánh giá các chức năng mà hệ thống cần thực hiện**.
- **Cần được thực hiện ở tất cả các mức thử nghiệm** (mọi test level).
- Thường sử dụng **kỹ thuật kiểm thử hộp đen (black-box)**.
- Đôi khi cần **nắm vững kiến thức chuyên môn, nghiệp vụ**.
- **Tính kỹ lưỡng được đo lường thông qua phạm vi bao phủ chức năng** (functional coverage).

<!-- slide 67 -->

---

### 4.3. Kiểm thử phi chức năng (non-functional testing)

- Là **kiểm tra, đánh giá đặc điểm của hệ thống qua cách thức hoạt động của hệ thống**. Ví dụ: khả năng sử dụng, hiệu quả hoạt động, tính bảo mật, …
- Thường dựa theo các tiêu chí của các **tiêu chuẩn ISO (ISO/IEC-25010)**.
- Sử dụng **kỹ thuật kiểm thử hộp đen**.
- **Tính kỹ lưỡng được đo lường thông qua phạm vi bao phủ phi chức năng** (non-functional coverage).

<!-- slide 68 -->

---

### 4.4. Kiểm thử kiến trúc, cấu trúc hệ thống (structural testing)

- Là việc **kiểm tra các cấu trúc bên trong của hệ thống** như: mã nguồn, kiến trúc, luồng công việc và luồng dữ liệu trong hệ thống.
- **Tính kỹ lưỡng của thử nghiệm hộp trắng có thể được đo lường thông qua độ bao phủ của cấu trúc** (structural coverage).
- Thường sử dụng **kỹ thuật kiểm thử hộp trắng (white-box)**.

<!-- slide 69 -->

---

### 4.5. Kiểm thử thay đổi (change-related testing)

- **Được thực hiện sau mỗi lần sửa lỗi.**
- Bao gồm 2 loại:
  - **Kiểm thử xác nhận (confirmation testing)**: xác nhận xem **lỗi ban đầu đã được sửa thành công hay chưa**.
  - **Kiểm thử hồi quy (regression testing)**: **chạy lại các bài kiểm tra trước** để đảm bảo lỗi vừa sửa **không làm ảnh hưởng** đến các chức năng khác hay các hoạt động khác của hệ thống.
- **Được thực hiện ở tất cả các cấp độ kiểm thử.**

<!-- slide 70 -->

---

### 4.6. Bảng so sánh nhanh 4 loại kiểm thử

| Loại kiểm thử | Kiểm tra cái gì | Kỹ thuật thường dùng | Đo độ bao phủ theo |
|---|---|---|---|
| **Kiểm thử chức năng** (functional) | Các chức năng hệ thống cần thực hiện | Hộp đen | Phạm vi bao phủ chức năng |
| **Kiểm thử phi chức năng** (non-functional) | Cách thức hoạt động: khả năng sử dụng, hiệu quả, bảo mật… (ISO/IEC-25010) | Hộp đen | Phạm vi bao phủ phi chức năng |
| **Kiểm thử kiến trúc/cấu trúc** (structural) | Mã nguồn, kiến trúc, luồng công việc, luồng dữ liệu | Hộp trắng | Độ bao phủ của cấu trúc |
| **Kiểm thử thay đổi** (change-related) | Lỗi đã sửa (xác nhận) và ảnh hưởng của việc sửa (hồi quy) | — (áp dụng mọi cấp độ) | — |

---

## PHẦN 5. KIỂM THỬ VÀ BẢO TRÌ

> Ghi chú: đây là mục thứ 5 trong danh sách "Nội dung" (slide 3). Trong bộ slide 72 trang, nội dung liên quan trực tiếp đến bảo trì xuất hiện rải rác chứ không có phần riêng biệt. Các điểm liên quan trong slide:

- **Bảo trì (Maintenance)** là **giai đoạn cuối cùng của mô hình thác nước**, sau khi triển khai hệ thống (slide 8).
- Trong **kiểm thử chấp nhận hoạt động (OAT)**, các bài kiểm tra bao gồm **tác vụ bảo trì**, sao lưu và khôi phục, cài đặt/gỡ cài đặt/nâng cấp, khôi phục sau thảm họa (slide 56).
- **Quy trình vận hành và bảo trì** là một trong các **đối tượng thử nghiệm điển hình của kiểm thử chấp nhận** (slide 62).
- **Kiểm thử thay đổi** (xác nhận + hồi quy) chính là hoạt động kiểm thử đi kèm mọi lần sửa lỗi/bảo trì, thực hiện ở **tất cả các cấp độ kiểm thử** (slide 70).
- Mô hình **Agile** có rủi ro về **khả năng bảo trì và khả năng mở rộng** (slide 31).

<!-- slide 8, 31, 56, 62, 70 -->

---

## TỔNG KẾT CHƯƠNG

- Kiểm thử trong vòng đời phát triển hệ thống phần mềm
- Mức độ kiểm thử
- Các loại kiểm thử

<!-- slide 71 -->

---

## BÀI TẬP

**Đề bài (slide 72):**

Chuẩn bị một hệ thống phần mềm bao gồm:
- Các đặc tả chi tiết của hệ thống
- Tài liệu phân tích thiết kế hệ thống
- Code hệ thống

*(Slide chỉ nêu yêu cầu chuẩn bị, không kèm đáp án.)*

<!-- slide 72 -->
