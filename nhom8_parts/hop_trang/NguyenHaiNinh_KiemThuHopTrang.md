**Nguyễn Hải Ninh – 2351170609**

**Phân hệ: Cơ cấu Tổ chức, Bổ nhiệm & Bãi nhiệm**

**Kiểm thử hộp trắng (White-box testing)**

*Phương pháp:* kiểm thử dòng điều khiển trên hàm xử lý backend của từng use case: đánh số câu lệnh, vẽ CFG, chọn đường cơ sở, thiết kế ca kiểm thử đạt C1, C2 (C3 với điều kiện phức hợp); hàm có vòng lặp được kiểm thử thêm 7 trường hợp số lần lặp.
*Quy ước:* mỗi truy vấn CSDL / `await` là 1 câu lệnh; kiểm tra Zod trong service là 1 điểm quyết định; hàm phụ chỉ gồm `if … throw` được vẽ thành 1 đỉnh quyết định (Đ = ném lỗi).
*Dữ liệu chung:* bộ quyết định mẫu **D** = `{ effectiveOn: "2026-06-01", decisionNo: "QD-01/2026", decisionOn: "2026-05-20", decisionFileId: <id file "QD_2026.pdf"> }`; ngày hiện tại `2026-10-09`.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.8: TẠO MỚI ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Đơn vị kiểm thử:* `apps/backend/src/modules/org-units/org-unit.service.ts` – hàm `create()` (dòng 163–216), kèm hàm phụ `getById()` (dòng 79–83); được gọi bởi `POST /api/org-units` (`org-units.routes.ts`), route đã kiểm tra `createOrgUnitSchema` trước khi vào hàm

**a) Mã nguồn và đánh số câu lệnh**

```ts
export async function create(data: CreateOrgUnitInput, createdByUserId?: string) {
  if (data.parentId) {                                                        // 1
    const parent = await getById(data.parentId);                              // 2
    if (parent.status !== "active")                                           // 3
      throw new BadRequestError(
        "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập.");  // 4
    if (parent.isLeafConfirmed)                                               // 5
      throw new BadRequestError(
        "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con."); // 6
  }
  const existing = await db.select({ id: orgUnits.id }).from(orgUnits)
    .where(eq(orgUnits.unitCode, data.unitCode)).limit(1);                     // 7
  if (existing.length > 0)                                                    // 8
    throw new ConflictError("Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.");  // 9
  const [campus] = await db.select({ id: campuses.id }).from(campuses).limit(1); // 10
  if (!campus)                                                                // 11
    throw new BadRequestError(
      "Không tìm thấy cơ sở — vui lòng kiểm tra dữ liệu hệ thống");           // 12
  return db.transaction(async (tx) => {
    const [created] = await tx.insert(orgUnits)
      .values({ ...data, foundedOn: data.foundedOn || null, campusId: campus.id,
                email: data.email || null }).returning();                     // 13
    await tx.insert(orgUnitStatusEvents).values({ orgUnitId: created.id, eventType: "CREATE",
      effectiveOn: created.foundedOn ?? getTodayDateString(), reason: "THANH_LAP", createdByUserId }); // 14
    return created;                                                           // 15
  });
}
```

*Ghi chú:* `getById` chỉ gồm `select` + `if (!item) throw` nên câu 2 là một đỉnh quyết định.

**b) Phân tích mã nguồn và lựa chọn phương pháp**

| Đặc điểm trong mã nguồn | Vị trí | Phương pháp / độ đo áp dụng |
| :--- | :--- | :--- |
| 15 câu lệnh, có bốn lệnh `throw` (câu 4, 6, 9, 12) và một lệnh `return` | Câu 1–15 | **C1**: mỗi câu lệnh chạy ít nhất một lần |
| Sáu điểm quyết định, mỗi điểm có nhánh Đúng và nhánh Sai; câu 2 là lời gọi `getById` có thể ném 404 nên cũng là một điểm quyết định | Câu 1, 2, 3, 5, 8, 11 | **C2**: phủ cả hai nhánh của mỗi điểm; thêm **đường cơ sở** vì V(G) = 7 |
| Mọi điều kiện rẽ nhánh đều là điều kiện đơn, không có `&&` hay `\|\|` | Câu 1, 3, 5, 8, 11 | **C3**: không có điều kiện con để tách ⇒ CFG C3 trùng CFG C2, C3 trùng C2 |
| Biểu thức chọn giá trị mặc định `data.foundedOn \|\| null`, `data.email \|\| null`, `created.foundedOn ?? getTodayDateString()` | Câu 13, 14 | Là phép gán giá trị, không phải điểm rẽ nhánh của CFG; hai trường hợp (có/không có giá trị) được thử bằng dữ liệu của WB_UC1.8_01 và WB_UC1.8_02 |
| Hàm phụ `getById` chỉ gồm `select` + `if (!item) throw` | Câu 2 | Vẽ thành một đỉnh quyết định (Đ = ném lỗi) theo quy ước chung |
| Không có vòng lặp | – | Không cần kiểm thử vòng lặp |

**c) Độ đo C1 – bao phủ câu lệnh**

*CFG cho C1:* mỗi đỉnh là một câu lệnh (hoặc khối câu lệnh tuần tự 13, 14, 15). Thành phần cần phủ là **15 câu lệnh**.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|Đ| n2{2}
    n1 -->|S| n7[7]
    n2 -->|Đ| E(((end)))
    n2 -->|S| n3{3}
    n3 -->|Đ| n4[4]
    n3 -->|S| n5{5}
    n5 -->|Đ| n6[6]
    n5 -->|S| n7
    n7 --> n8{8}
    n8 -->|Đ| n9[9]
    n8 -->|S| n10[10]
    n10 --> n11{11}
    n11 -->|Đ| n12[12]
    n11 -->|S| n1315["13,14,15"]
    n4 --> E
    n6 --> E
    n9 --> E
    n12 --> E
    n1315 --> E
```

Danh sách cạnh: `start→1, 1→2 (Đ), 1→7 (S), 2→end (Đ), 2→3 (S), 3→4 (Đ), 3→5 (S), 4→end, 5→6 (Đ), 5→7 (S), 6→end, 7→8, 8→9 (Đ), 8→10 (S), 9→end, 10→11, 11→12 (Đ), 11→13,14,15 (S), 12→end, 13,14,15→end`.

*Chọn đường đi:* bắt đầu bằng đường dài nhất (P1), sau đó chỉ thêm đường đi qua câu lệnh **chưa được phủ**.

| Ca kiểm thử | Đường đi | Câu lệnh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.8_01 | P1: 1, 2, 3, 5, 7, 8, 10, 11, 13-15 | 1, 2, 3, 5, 7, 8, 10, 11, 13, 14, 15 | 11/15 |
| WB_UC1.8_04 | P4: 1, 2, 3, 4 | 4 | 12/15 |
| WB_UC1.8_05 | P5: 1, 2, 3, 5, 6 | 6 | 13/15 |
| WB_UC1.8_06 | P6: 1, 7, 8, 9 | 9 | 14/15 |
| WB_UC1.8_07 | P7: 1, 7, 8, 10, 11, 12 | 12 | 15/15 |

⇒ Bộ ca tối thiểu cho C1: **{WB_UC1.8_01, 04, 05, 06, 07}**, **C1 = 15/15 = 100%**. Không thể ít hơn: bốn câu `throw` 4, 6, 9, 12 đều kết thúc hàm nên mỗi câu cần một ca riêng, cộng thêm một ca thành công để phủ 13–15.

**d) Độ đo C2 – bao phủ điểm quyết định**

*CFG cho C2:* cùng cấu trúc với CFG cho C1, nhưng thành phần cần phủ là **12 nhánh** Đ/S của 6 điểm quyết định, nên mọi cạnh ra từ đỉnh quyết định đều ghi điều kiện.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: có parentId"| n2{2}
    n1 -->|"S: không có parentId"| n7[7]
    n2 -->|"Đ: không tìm thấy cha (404)"| E(((end)))
    n2 -->|"S: tìm thấy cha"| n3{3}
    n3 -->|"Đ: cha không active"| n4[4]
    n3 -->|"S: cha active"| n5{5}
    n4 -->|"400 cha đã giải thể/sáp nhập"| E
    n5 -->|"Đ: cha là đơn vị nút"| n6[6]
    n5 -->|"S: cha không phải nút"| n7
    n6 -->|"400 cha là đơn vị nút"| E
    n7 --> n8{8}
    n8 -->|"Đ: existing.length > 0"| n9[9]
    n8 -->|"S: mã chưa tồn tại"| n10[10]
    n9 -->|"409 trùng mã"| E
    n10 --> n11{11}
    n11 -->|"Đ: !campus"| n12[12]
    n11 -->|"S: có cơ sở"| n1315["13,14,15"]
    n12 -->|"400 không có cơ sở"| E
    n1315 --> E
```

*Bảng điểm quyết định:*

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 1 | `data.parentId` (có chọn đơn vị cha) | WB_UC1.8_01 | WB_UC1.8_02 |
| 2 | `getById(parentId)` ném lỗi (đơn vị cha không tồn tại) | WB_UC1.8_03 | WB_UC1.8_01 |
| 3 | `parent.status !== "active"` | WB_UC1.8_04 | WB_UC1.8_01 |
| 5 | `parent.isLeafConfirmed` | WB_UC1.8_05 | WB_UC1.8_01 |
| 8 | `existing.length > 0` (trùng mã đơn vị) | WB_UC1.8_06 | WB_UC1.8_01 |
| 11 | `!campus` (chưa có cơ sở nào) | WB_UC1.8_07 | WB_UC1.8_01 |

*Tập đường cơ sở* (V(G) = E − N + 2 = 20 − 15 + 2 = 7 = 6 điểm quyết định + 1; N tính cả start, end). Đường gốc P1 (tạo đơn vị con hợp lệ) đi qua nhiều quyết định nhất; P2 lật 1; P3–P5 lật 2, 3, 5 từ P1; P6, P7 lật 8, 11 từ P2:

1. **P1:** 1, 2, 3, 5, 7, 8, 10, 11, 13-15 *(gốc: 1 Đ, 2 S, 3 S, 5 S, 8 S, 11 S)*
2. **P2:** 1, 7, 8, 10, 11, 13-15 *(lật 1)*
3. **P3:** 1, 2 → end *(lật 2)*
4. **P4:** 1, 2, 3, 4 *(lật 3)*
5. **P5:** 1, 2, 3, 5, 6 *(lật 5)*
6. **P6:** 1, 7, 8, 9 *(lật 8)*
7. **P7:** 1, 7, 8, 10, 11, 12 *(lật 11)*

*Đường không thực thi được:* 1, 2, 3, 5, 7, 8, 10, 11, 12 (lật 11 ngay trên P1) — khi đơn vị cha tồn tại thì bảng `org_units` không rỗng, mà `org_units.campusId` là `NOT NULL` tham chiếu `campuses` (`onDelete: "restrict"`) nên luôn có ít nhất một cơ sở. Vì vậy P7 lật 11 trên P2 (không có cha, CSDL mới).

| Ca kiểm thử | Đường đi | Nhánh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.8_01 | P1 | 1Đ, 2S, 3S, 5S, 8S, 11S | 6/12 |
| WB_UC1.8_03 | P3 | 2Đ | 7/12 |
| WB_UC1.8_04 | P4 | 3Đ | 8/12 |
| WB_UC1.8_05 | P5 | 5Đ | 9/12 |
| WB_UC1.8_06 | P6 | 1S, 8Đ | 11/12 |
| WB_UC1.8_07 | P7 | 11Đ | 12/12 |
| WB_UC1.8_02 | P2 | – (đường cơ sở thứ 7: tạo đơn vị gốc 1S → 8S → 11S) | 12/12 |

⇒ Bộ ca tối thiểu cho C2: **{WB_UC1.8_01, 03, 04, 05, 06, 07}**, **C2 = 12/12 = 100%**; thêm WB_UC1.8_02 để đủ 7 đường cơ sở. Không thể ít hơn 6 ca: năm nhánh 2Đ, 3Đ, 5Đ, 8Đ, 11Đ đều kết thúc hàm bằng lỗi, cộng một ca thành công.

**e) Độ đo C3 – bao phủ điều kiện con**

*CFG cho C3:* mọi điểm quyết định của `create()` là điều kiện đơn — `data.parentId`, `parent.status !== "active"`, `parent.isLeafConfirmed`, `existing.length > 0`, `!campus`, và lời gọi `getById` ở câu 2 — nên không có đỉnh nào phải tách theo đánh giá tắt. **CFG cho C3 trùng CFG cho C2** ở mục d (E = 20, N = 15, V(G) = 7).

Mỗi điều kiện chỉ gồm một điều kiện con, nên yêu cầu "mỗi điều kiện con nhận cả Đúng và Sai" trùng với yêu cầu của C2: 6 điều kiện con × 2 = 12 giá trị, được phủ bởi đúng bộ ca của C2 ⇒ **C3 không áp dụng riêng (C3 = C2 = 12/12 = 100%)**. Các phép `||`/`??` ở câu 13–14 chỉ chọn giá trị mặc định (xem mục b): WB_UC1.8_01 có `foundedOn`, `email`; WB_UC1.8_02 để trống cả hai ⇒ lưu `null` và sự kiện `CREATE` lấy ngày hiện tại.

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.8_01** | P1 | `{ parentId: <id Khoa Công nghệ thông tin>, unitCode: "BM-HTTT", unitName: "Bộ môn Hệ thống thông tin", unitType: "BO_MON", foundedOn: "2026-09-01", email: "httt@tlu.edu.vn" }`<br>Tiền đề: "Khoa Công nghệ thông tin" (`CNTT`) đang hoạt động, không phải đơn vị nút; chưa có mã `BM-HTTT`; có cơ sở "Cơ sở Hà Nội" | 200; `data.status = "active"`, `data.parentId` = id CNTT; có 1 sự kiện `CREATE` với `effectiveOn = "2026-09-01"`, `reason = "THANH_LAP"` | Đúng như mong đợi | Đạt |
| **WB_UC1.8_02** | P2 | `{ unitCode: "TT-DBCL", unitName: "Trung tâm Đảm bảo chất lượng", unitType: "TRUNG_TAM" }` (không có đơn vị cha) | 200; đơn vị gốc `parentId = null`, `status = "active"`; sự kiện `CREATE` có `effectiveOn` = ngày hiện tại (vì `foundedOn` trống) | Đúng như mong đợi | Đạt |
| **WB_UC1.8_03** | P3 | `{ parentId: "00000000-0000-0000-0000-000000000000", unitCode: "BM-X", unitName: "Bộ môn X", unitType: "BO_MON" }` | 404 "Không tìm thấy đơn vị tổ chức"; không tạo đơn vị | Đúng như mong đợi | Đạt |
| **WB_UC1.8_04** | P4 | `{ parentId: <id Trung tâm Tin học>, unitCode: "TT-TH-01", unitName: "Tổ Hỗ trợ kỹ thuật", unitType: "PHONG" }`<br>Tiền đề: "Trung tâm Tin học" có `status = "dissolved"` (lần 2: "Phòng Quản trị" `merged`) | 400 "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập." | Đúng như mong đợi | Đạt |
| **WB_UC1.8_05** | P5 | `{ parentId: <id Phòng thí nghiệm Phần mềm>, unitCode: "NHOM-PM", unitName: "Nhóm Kiểm thử", unitType: "PHONG" }`<br>Tiền đề: "Phòng thí nghiệm Phần mềm" đang hoạt động, `isLeafConfirmed = true` | 400 "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." | Đúng như mong đợi | Đạt |
| **WB_UC1.8_06** | P6 | `{ unitCode: "CNTT", unitName: "Khoa CNTT 2", unitType: "KHOA" }`<br>Tiền đề: đã có đơn vị mã `CNTT` | 409 "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | Đúng như mong đợi | Đạt |
| **WB_UC1.8_07** | P7 | `{ unitCode: "TRUONG", unitName: "Trường Đại học Thủy Lợi", unitType: "HOI_DONG" }`<br>Tiền đề: CSDL mới, bảng `campuses` rỗng (nên bảng `org_units` cũng rỗng) | 400 "Không tìm thấy cơ sở — vui lòng kiểm tra dữ liệu hệ thống" | Đúng như mong đợi | Đạt |

**g) Độ bao phủ**

| Độ đo | CFG sử dụng | Thành phần cần phủ | Bộ ca tối thiểu | Kết quả |
| :--- | :--- | :--- | :--- | :---: |
| C1 | CFG C1 (mục c) | 15 câu lệnh | WB_UC1.8_01, 04, 05, 06, 07 | 15/15 = **100%** |
| C2 | CFG C2 (mục d) | 6 điểm quyết định × 2 = 12 nhánh | WB_UC1.8_01, 03, 04, 05, 06, 07 (+02 cho đủ 7 đường cơ sở) | 12/12 = **100%** |
| C3 | CFG C3 ≡ CFG C2 (mục e) | Không có điều kiện phức hợp (6 điều kiện đơn) | Trùng bộ ca C2 | Không áp dụng riêng (= C2, 12/12) |

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.10: GIẢI THỂ ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Đơn vị kiểm thử:* `apps/backend/src/modules/org-units/org-unit.service.ts` – hàm `dissolve()` (dòng 260–337), kèm hàm phụ `assertValidTargetUnit()` (dòng 461–476), `collectDescendantIds()` (dòng 441–455), `assertFileExists()` (dòng 478–481), `assertNoManagers()` (dòng 483–502), `releaseEmployeesOnDissolve()` (dòng 509–560); được gọi bởi `POST /api/org-units/:id/dissolve` (route chỉ kiểm tra `id` là UUID, body được parse trong service)

**a) Mã nguồn và đánh số câu lệnh**

```ts
export async function dissolve(id: string, body: unknown, userId?: string) {
  const unit = await getById(id);                                             // 1
  if (unit.status !== "active")                                               // 2
    throw new BadRequestError(INACTIVE_UNIT_MESSAGE);                         // 3
  const raw = (body ?? {}) as { childAction?: unknown; newParentId?: unknown }; // 4
  const allUnits = await db.select({ id, parentId, status, isLeafConfirmed }).from(orgUnits); // 5
  const activeChildren = allUnits.filter((u) => u.parentId === id && u.status === "active"); // 6
  if (activeChildren.length > 0) {                                            // 7
    if (raw.childAction !== "dissolve_all" && raw.childAction !== "reassign") // 8
      throw new BadRequestError("Vui lòng chọn phương án xử lý các đơn vị trực thuộc."); // 9
    if (raw.childAction === "reassign") {                                     // 10
      if (!raw.newParentId)                                                   // 11
        throw new BadRequestError(
          "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."); // 12
      assertValidTargetUnit(allUnits, id, String(raw.newParentId), "Đơn vị quản lý mới"); // 13
    }
  }
  const data = dissolveOrgUnitSchema.parse(body);                             // 14
  await assertFileExists(data.decisionFileId);                                // 15
  const dissolveSubtree = activeChildren.length > 0 && data.childAction === "dissolve_all"; // 16
  const unitIds = dissolveSubtree                                             // 17
    ? [id, ...collectDescendantIds(allUnits, id).filter((d) => isActive(allUnits, d))] // 18
    : [id];                                                                   // 19
  await assertNoManagers(unitIds,
    "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể."); // 20
  return db.transaction(async (tx) => {
    const now = new Date();                                                   // 21
    if (activeChildren.length > 0 && data.childAction === "reassign")         // 22
      await tx.update(orgUnits).set({ parentId: data.newParentId, updatedAt: now })
        .where(and(eq(orgUnits.parentId, id), eq(orgUnits.status, "active"))); // 23
    await releaseEmployeesOnDissolve(tx, unitIds, data.effectiveOn);          // 24
    await tx.update(orgUnits).set({ status: "dissolved", statusUpdatedAt: now, updatedAt: now })
      .where(inArray(orgUnits.id, unitIds));                                  // 25
    await tx.insert(orgUnitStatusEvents).values(unitIds.map((unitId) => ({ ... }))); // 26
    const [updated] = await tx.select().from(orgUnits).where(eq(orgUnits.id, id)); // 27
    return updated;                                                           // 28
  });
}
```

*Ghi chú:* câu 16 là phép gán, không rẽ nhánh trên CFG C1/C2 (hai điều kiện con của nó được tách ở CFG C3, mục e); `assertValidTargetUnit` và `collectDescendantIds` được phân tích riêng ở mục h) và i).

**b) Phân tích mã nguồn và lựa chọn phương pháp**

| Đặc điểm trong mã nguồn | Vị trí | Phương pháp / độ đo áp dụng |
| :--- | :--- | :--- |
| 28 câu lệnh, có ba lệnh `throw` (câu 3, 9, 12) và một lệnh `return` (câu 28) | Câu 1–28 | **C1**: mỗi câu lệnh chạy ít nhất một lần |
| Mười hai điểm quyết định: `if` ở câu 2, 7, 8, 10, 11, 22; toán tử `?:` ở câu 17; lời gọi có thể ném lỗi ở câu 1 (`getById`), 13 (`assertValidTargetUnit`), 15 (`assertFileExists`), 20 (`assertNoManagers`); kiểm tra Zod ở câu 14 | Câu 1, 2, 7, 8, 10, 11, 13, 14, 15, 17, 20, 22 | **C2**: phủ cả hai nhánh của mỗi điểm; thêm **đường cơ sở** vì V(G) = 13 |
| Điều kiện phức hợp nối bằng `&&`: câu 8 (2 điều kiện con), câu 22 (2 điều kiện con); câu 16 gán `dissolveSubtree` bằng biểu thức `&&` chỉ dùng ở câu 17 | Câu 8, 16–17, 22 | **C3**: vẽ CFG riêng, tách 6 điều kiện con theo đánh giá tắt |
| Quyết định phụ thuộc nhau: câu 16 và 22 lặp lại `activeChildren.length > 0` của câu 7; `data.childAction` bằng `raw.childAction` đã xét ở câu 8, 10 | Câu 7, 10, 16, 17, 22 | Ghi rõ **đường không thực thi được**, chọn đường cơ sở thay thế |
| Vòng lặp trong hàm phụ `collectDescendantIds` (gọi ở câu 18 và trong `assertValidTargetUnit`) | Câu 13, 18 | **Kiểm thử vòng lặp 7 trường hợp** (mục i) |
| Hàm phụ có rẽ nhánh riêng: `assertValidTargetUnit` (4 điểm quyết định, 1 điều kiện `\|\|`) | Câu 13 | Vẽ CFG riêng, tính C1/C2/C3 riêng (mục h) |
| Callback `filter(u => u.parentId === id && u.status === "active")` (câu 6), `.filter(isActive)` (câu 18), `body ?? {}` (câu 4); hàm phụ `releaseEmployeesOnDissolve`, `assertNoManagers` | Câu 4, 6, 18, 20, 24 | Vòng lặp ẩn của thư viện và phép chọn giá trị mặc định, không phải điểm rẽ nhánh của `dissolve()`; mỗi lời gọi tính là 1 câu lệnh, kiểm tra bằng dữ liệu (đơn vị con `active`/`dissolved`, có/không có nhân sự) |

**c) Độ đo C1 – bao phủ câu lệnh**

*CFG cho C1:* mỗi đỉnh là một câu lệnh hoặc khối tuần tự (4, 5, 6 và 24–28); điều kiện phức hợp ở câu 8, 22 giữ nguyên là **một** đỉnh, câu 16 là đỉnh gán. Thành phần cần phủ là **28 câu lệnh**.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|Đ| E(((end)))
    n1 -->|S| n2{2}
    n2 -->|Đ| n3[3]
    n2 -->|S| n456["4,5,6"]
    n3 --> E
    n456 --> n7{7}
    n7 -->|Đ| n8{8}
    n7 -->|S| n14{14}
    n8 -->|Đ| n9[9]
    n8 -->|S| n10{10}
    n9 --> E
    n10 -->|Đ| n11{11}
    n10 -->|S| n14
    n11 -->|Đ| n12[12]
    n11 -->|S| n13{13}
    n12 --> E
    n13 -->|Đ| E
    n13 -->|S| n14
    n14 -->|Đ| E
    n14 -->|S| n15{15}
    n15 -->|Đ| E
    n15 -->|S| n16[16]
    n16 --> n17{17}
    n17 -->|Đ| n18[18]
    n17 -->|S| n19[19]
    n18 --> n20{20}
    n19 --> n20
    n20 -->|Đ| E
    n20 -->|S| n21[21]
    n21 --> n22{22}
    n22 -->|Đ| n23[23]
    n22 -->|S| n2428["24-28"]
    n23 --> n2428
    n2428 --> E
```

Danh sách cạnh: `start→1, 1→end (Đ), 1→2 (S), 2→3 (Đ), 2→4,5,6 (S), 3→end, 4,5,6→7, 7→8 (Đ), 7→14 (S), 8→9 (Đ), 8→10 (S), 9→end, 10→11 (Đ), 10→14 (S), 11→12 (Đ), 11→13 (S), 12→end, 13→end (Đ), 13→14 (S), 14→end (Đ), 14→15 (S), 15→end (Đ), 15→16 (S), 16→17, 17→18 (Đ), 17→19 (S), 18→20, 19→20, 20→end (Đ), 20→21 (S), 21→22, 22→23 (Đ), 22→24-28 (S), 23→24-28, 24-28→end`.

*Chọn đường đi:* bắt đầu bằng đường dài nhất (P1, phương án `reassign`), sau đó chỉ thêm đường đi qua câu lệnh **chưa được phủ**.

| Ca kiểm thử | Đường đi | Câu lệnh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.10_01 | P1: 1, 2, 4-6, 7, 8, 10, 11, 13, 14, 15, 16, 17, 19, 20, 21, 22, 23, 24-28 | 1, 2, 4, 5, 6, 7, 8, 10, 11, 13, 14, 15, 16, 17, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28 | 24/28 |
| WB_UC1.10_02 | P2: 1, 2, 4-6, 7, 8, 10, 14, 15, 16, 17, 18, 20, 21, 22, 24-28 | 18 | 25/28 |
| WB_UC1.10_05 | P5: 1, 2, 3 | 3 | 26/28 |
| WB_UC1.10_06 | P6: 1, 2, 4-6, 7, 8, 9 | 9 | 27/28 |
| WB_UC1.10_07 | P7: 1, 2, 4-6, 7, 8, 10, 11, 12 | 12 | 28/28 |

⇒ Bộ ca tối thiểu cho C1: **{WB_UC1.10_01, 02, 05, 06, 07}**, **C1 = 28/28 = 100%**. Không thể ít hơn: ba câu `throw` 3, 9, 12 mỗi câu cần một ca; câu 18 (chỉ chạy với `dissolve_all`) và câu 23 (chỉ chạy với `reassign`) không cùng nằm trên một đường thực thi được nên cần hai ca thành công.

**d) Độ đo C2 – bao phủ điểm quyết định**

*CFG cho C2:* cùng cấu trúc với CFG cho C1 (điều kiện phức hợp 8, 22 vẫn là một đỉnh), nhưng thành phần cần phủ là **24 nhánh** Đ/S của 12 điểm quyết định, nên mọi cạnh ra từ đỉnh quyết định đều ghi điều kiện.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: không tìm thấy (404)"| E(((end)))
    n1 -->|"S: tìm thấy"| n2{2}
    n2 -->|"Đ: status ≠ active"| n3[3]
    n2 -->|"S: active"| n456["4,5,6"]
    n3 -->|"400 không còn hoạt động"| E
    n456 --> n7{7}
    n7 -->|"Đ: có đơn vị con active"| n8{8}
    n7 -->|"S: không có con"| n14{14}
    n8 -->|"Đ: chưa chọn phương án hợp lệ"| n9[9]
    n8 -->|"S: dissolve_all / reassign"| n10{10}
    n9 -->|"400 chưa chọn phương án"| E
    n10 -->|"Đ: reassign"| n11{11}
    n10 -->|"S: dissolve_all"| n14
    n11 -->|"Đ: thiếu newParentId"| n12[12]
    n11 -->|"S: có newParentId"| n13{13}
    n12 -->|"400 thiếu đơn vị quản lý mới"| E
    n13 -->|"Đ: 400 đích không hợp lệ"| E
    n13 -->|"S: đích hợp lệ"| n14
    n14 -->|"Đ: ZodError (400 fields)"| E
    n14 -->|"S: body hợp lệ"| n15{15}
    n15 -->|"Đ: 400 file không tồn tại"| E
    n15 -->|"S: file tồn tại"| n16[16]
    n16 --> n17{17}
    n17 -->|"Đ: dissolveSubtree"| n18[18]
    n17 -->|"S: !dissolveSubtree"| n19[19]
    n18 --> n20{20}
    n19 --> n20
    n20 -->|"Đ: 400 còn chức vụ quản lý"| E
    n20 -->|"S: không có quản lý"| n21[21]
    n21 --> n22{22}
    n22 -->|"Đ: có con và reassign"| n23[23]
    n22 -->|"S: ngược lại"| n2428["24-28"]
    n23 --> n2428
    n2428 --> E
```

*Bảng điểm quyết định:*

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 1 | `getById(id)` ném lỗi (đơn vị không tồn tại) | WB_UC1.10_04 | WB_UC1.10_01 |
| 2 | `unit.status !== "active"` | WB_UC1.10_05 | WB_UC1.10_01 |
| 7 | `activeChildren.length > 0` | WB_UC1.10_01 | WB_UC1.10_03 |
| 8 | `raw.childAction !== "dissolve_all" && raw.childAction !== "reassign"` | WB_UC1.10_06 | WB_UC1.10_01 |
| 10 | `raw.childAction === "reassign"` | WB_UC1.10_01 | WB_UC1.10_02 |
| 11 | `!raw.newParentId` | WB_UC1.10_07 | WB_UC1.10_01 |
| 13 | `assertValidTargetUnit(...)` ném lỗi | WB_UC1.10_08, WB_UC1.10_14 | WB_UC1.10_01 |
| 14 | body không hợp lệ theo `dissolveOrgUnitSchema` | WB_UC1.10_09 | WB_UC1.10_01 |
| 15 | `assertFileExists(...)` ném lỗi | WB_UC1.10_10 | WB_UC1.10_01 |
| 17 | `dissolveSubtree` | WB_UC1.10_02 | WB_UC1.10_01 |
| 20 | `assertNoManagers(...)` ném lỗi | WB_UC1.10_11 | WB_UC1.10_01 |
| 22 | `activeChildren.length > 0 && data.childAction === "reassign"` | WB_UC1.10_01 | WB_UC1.10_02 |

*Tập đường cơ sở* (V(G) = E − N + 2 = 35 − 24 + 2 = 13 = 12 điểm quyết định + 1; N tính cả start, end). Quyết định 17, 22 phụ thuộc vào 7, 10 nên chỉ có 3 kiểu đường thành công: **A** (không có con), **B** (`dissolve_all`), **C** (`reassign`). 13 đường dưới đây đều thực thi được và độc lập tuyến tính:

1. **P1:** 1, 2, 4-6, 7, 8, 10, 11, 13, 14, 15, 16, 17, 19, 20, 21, 22, 23, 24-28 *(gốc, kiểu C)*
2. **P2:** 1, 2, 4-6, 7, 8, 10, 14, 15, 16, 17, 18, 20, 21, 22, 24-28 *(lật 10 ⇒ kéo theo 17 Đ, 22 S; kiểu B)*
3. **P3:** 1, 2, 4-6, 7, 14, 15, 16, 17, 19, 20, 21, 22, 24-28 *(lật 7; kiểu A)*
4. **P4:** 1 → end *(lật 1)*
5. **P5:** 1, 2, 3 *(lật 2)*
6. **P6:** 1, 2, 4-6, 7, 8, 9 *(lật 8)*
7. **P7:** 1, 2, 4-6, 7, 8, 10, 11, 12 *(lật 11)*
8. **P8:** 1, 2, 4-6, 7, 8, 10, 11, 13 → end *(lật 13)*
9. **P9:** 1, 2, 4-6, 7, 14 → end *(lật 14, trên P3)*
10. **P10:** 1, 2, 4-6, 7, 14, 15 → end *(lật 15, trên P3)*
11. **P11:** 1, 2, 4-6, 7, 14, 15, 16, 17, 19, 20 → end *(lật 20, trên P3)*
12. **P12:** 1, 2, 4-6, 7, 8, 10, 14 → end *(lật 14, trên P2)*
13. **P13:** 1, 2, 4-6, 7, 8, 10, 11, 13, 14, 15, 16, 17, 19, 20 → end *(lật 20, trên P1)*

*Đường không thực thi được:* lật riêng 17 hoặc 22 trên một đường thành công đều vô nghiệm — 7 S (không có con) ⇒ 17 S và 22 S; 7 Đ, 10 Đ (`reassign`) ⇒ 17 S, 22 Đ; 7 Đ, 8 S, 10 S (`dissolve_all`) ⇒ 17 Đ, 22 S. Ví dụ `…7, 14, 15, 16, 17, 18…` hay `…7, 8, 10, 14, …, 22, 23…` không có dữ liệu nào đi qua. Vì vậy nhánh 17 Đ và 22 S được phủ bằng P2 (lật 10), không phải bằng cách lật trực tiếp 17, 22.

| Ca kiểm thử | Đường đi | Nhánh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.10_01 | P1 | 1S, 2S, 7Đ, 8S, 10Đ, 11S, 13S, 14S, 15S, 17S, 20S, 22Đ | 12/24 |
| WB_UC1.10_02 | P2 | 10S, 17Đ, 22S | 15/24 |
| WB_UC1.10_04 | P4 | 1Đ | 16/24 |
| WB_UC1.10_05 | P5 | 2Đ | 17/24 |
| WB_UC1.10_06 | P6 | 8Đ | 18/24 |
| WB_UC1.10_07 | P7 | 11Đ | 19/24 |
| WB_UC1.10_08 | P8 | 13Đ | 20/24 |
| WB_UC1.10_09 | P9 | 7S, 14Đ | 22/24 |
| WB_UC1.10_10 | P10 | 15Đ | 23/24 |
| WB_UC1.10_11 | P11 | 20Đ | 24/24 |
| WB_UC1.10_03 | P3 | – (đường cơ sở: giải thể đơn vị không có con thành công) | 24/24 |
| WB_UC1.10_12 | P12 | – (đường cơ sở: 14 Đ sau `dissolve_all`) | 24/24 |
| WB_UC1.10_13 | P13 | – (đường cơ sở: 20 Đ sau `reassign`) | 24/24 |
| WB_UC1.10_14 | P8 (dữ liệu khác) | – (thêm nguyên nhân 13 Đ: đích là đơn vị nút) | 24/24 |

⇒ Bộ ca tối thiểu cho C2: **{WB_UC1.10_01, 02, 04, 05, 06, 07, 08, 09, 10, 11}**, **C2 = 24/24 = 100%**; thêm WB_UC1.10_03, 12, 13 để đủ 13 đường cơ sở. Không thể ít hơn 10 ca: tám nhánh 1Đ, 2Đ, 8Đ, 11Đ, 13Đ, 14Đ, 15Đ, 20Đ đều kết thúc bằng lỗi nên mỗi nhánh một ca, còn 17 Đ và 22 Đ cần hai ca thành công khác nhau (`dissolve_all` và `reassign`).

**e) Độ đo C3 – bao phủ điều kiện con**

*CFG cho C3:* tách điều kiện phức hợp thành các đỉnh điều kiện con, nối theo đánh giá tắt của `&&` (điều kiện con đầu Sai thì nhảy thẳng sang nhánh Sai, không đánh giá điều kiện con sau).

- Câu 8 → **8a** `a: raw.childAction !== "dissolve_all"`, **8b** `b: raw.childAction !== "reassign"`. Cả hai Đúng ⇒ câu 9; một điều kiện con Sai ⇒ câu 10.
- Câu 16–17 (`dissolveSubtree` chỉ dùng ở câu 17) → **16a** `c: activeChildren.length > 0`, **16b** `d: data.childAction === "dissolve_all"`. Cả hai Đúng ⇒ câu 18; một điều kiện con Sai ⇒ câu 19.
- Câu 22 → **22a** `e: activeChildren.length > 0`, **22b** `f: data.childAction === "reassign"`. Cả hai Đúng ⇒ câu 23; một điều kiện con Sai ⇒ 24–28.
- Các điểm quyết định còn lại là điều kiện đơn, giữ nguyên.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|Đ| E(((end)))
    n1 -->|S| n2{2}
    n2 -->|Đ| n3[3]
    n2 -->|S| n456["4,5,6"]
    n3 --> E
    n456 --> n7{7}
    n7 -->|Đ| n8a{"8a: a"}
    n7 -->|S| n14{14}
    n8a -->|Đ| n8b{"8b: b"}
    n8a -->|S| n10{10}
    n8b -->|Đ| n9[9]
    n8b -->|S| n10
    n9 --> E
    n10 -->|Đ| n11{11}
    n10 -->|S| n14
    n11 -->|Đ| n12[12]
    n11 -->|S| n13{13}
    n12 --> E
    n13 -->|Đ| E
    n13 -->|S| n14
    n14 -->|Đ| E
    n14 -->|S| n15{15}
    n15 -->|Đ| E
    n15 -->|S| n16a{"16a: c"}
    n16a -->|Đ| n16b{"16b: d"}
    n16a -->|S| n19[19]
    n16b -->|Đ| n18[18]
    n16b -->|S| n19
    n18 --> n20{20}
    n19 --> n20
    n20 -->|Đ| E
    n20 -->|S| n21[21]
    n21 --> n22a{"22a: e"}
    n22a -->|Đ| n22b{"22b: f"}
    n22a -->|S| n2428["24-28"]
    n22b -->|Đ| n23[23]
    n22b -->|S| n2428
    n23 --> n2428
    n2428 --> E
```

Danh sách cạnh: `start→1, 1→end (Đ), 1→2 (S), 2→3 (Đ), 2→4,5,6 (S), 3→end, 4,5,6→7, 7→8a (Đ), 7→14 (S), 8a→8b (Đ), 8a→10 (S), 8b→9 (Đ), 8b→10 (S), 9→end, 10→11 (Đ), 10→14 (S), 11→12 (Đ), 11→13 (S), 12→end, 13→end (Đ), 13→14 (S), 14→end (Đ), 14→15 (S), 15→end (Đ), 15→16a (S), 16a→16b (Đ), 16a→19 (S), 16b→18 (Đ), 16b→19 (S), 18→20, 19→20, 20→end (Đ), 20→21 (S), 21→22a, 22a→22b (Đ), 22a→24-28 (S), 22b→23 (Đ), 22b→24-28 (S), 23→24-28, 24-28→end`.
V(G) trên CFG C3 = E − N + 2 = 40 − 26 + 2 = 16 = 15 đỉnh điều kiện (1, 2, 7, 8a, 8b, 10, 11, 13, 14, 15, 16a, 16b, 20, 22a, 22b) + 1. Do 16a, 22a luôn cùng giá trị với 7 và `data.childAction` = `raw.childAction`, nhiều đường của CFG C3 không thực thi được (ví dụ `7 S → … → 16a Đ`, `8a S → … → 22b Đ`).

*Bảng điều kiện con* (chỉ tính điều kiện con được đánh giá thật):

| Điểm quyết định | Điều kiện con | Đúng | Sai |
|---|---|---|---|
| 8 | 8a – a: `raw.childAction !== "dissolve_all"` | WB_UC1.10_01, WB_UC1.10_06 | WB_UC1.10_02 |
| 8 | 8b – b: `raw.childAction !== "reassign"` (chỉ xét khi a Đ) | WB_UC1.10_06 | WB_UC1.10_01 |
| 17 (câu 16) | 16a – c: `activeChildren.length > 0` | WB_UC1.10_01, WB_UC1.10_02 | WB_UC1.10_03 |
| 17 (câu 16) | 16b – d: `data.childAction === "dissolve_all"` (chỉ xét khi c Đ) | WB_UC1.10_02 | WB_UC1.10_01 |
| 22 | 22a – e: `activeChildren.length > 0` | WB_UC1.10_01, WB_UC1.10_02 | WB_UC1.10_03 |
| 22 | 22b – f: `data.childAction === "reassign"` (chỉ xét khi e Đ) | WB_UC1.10_01 | WB_UC1.10_02 |

| Ca kiểm thử | Đường đi trên CFG C3 | Giá trị điều kiện con | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.10_01 | 1, 2, 4-6, 7, 8a, 8b, 10, 11, 13, 14, 15, 16a, 16b, 19, 20, 21, 22a, 22b, 23, 24-28 | a=Đ, b=S, c=Đ, d=S, e=Đ, f=Đ | 6/12 |
| WB_UC1.10_02 | 1, 2, 4-6, 7, 8a, 10, 14, 15, 16a, 16b, 18, 20, 21, 22a, 22b, 24-28 | a=S, c=Đ, d=Đ, e=Đ, f=S | 9/12 |
| WB_UC1.10_03 | 1, 2, 4-6, 7, 14, 15, 16a, 19, 20, 21, 22a, 24-28 | c=S, e=S | 11/12 |
| WB_UC1.10_06 | 1, 2, 4-6, 7, 8a, 8b, 9 | a=Đ, b=Đ | 12/12 |

⇒ Bộ ca tối thiểu cho C3: **{WB_UC1.10_01, 02, 03, 06}**, **C3 = 12/12 = 100%**. Bốn ca này chỉ phủ 17/24 nhánh của CFG C2 (thiếu 1Đ, 2Đ, 11Đ, 13Đ, 14Đ, 15Đ, 20Đ), minh họa C3 không bao hàm C2.

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.10_01** | P1 | `id` = "Khoa Môi trường"; body = D + `{ reason: "KHAC", childAction: "reassign", newParentId: <id Khoa Kỹ thuật tài nguyên nước> }`<br>Tiền đề: "Khoa Môi trường" có 2 đơn vị con đang hoạt động "Bộ môn Kỹ thuật môi trường", "Bộ môn Quản lý môi trường"; không ai giữ chức vụ quản lý; "Khoa Kỹ thuật tài nguyên nước" đang hoạt động | 200; "Khoa Môi trường" `status = "dissolved"`, có sự kiện `DISSOLVE`; 2 bộ môn vẫn `active`, `parentId` = id Khoa Kỹ thuật tài nguyên nước | Đúng như mong đợi | Đạt |
| **WB_UC1.10_02** | P2 | `id` = "Khoa Môi trường"; body = D + `{ reason: "TAI_CO_CAU", childAction: "dissolve_all" }`<br>Tiền đề: con "Bộ môn Kỹ thuật môi trường", cháu "Phòng thí nghiệm Môi trường" (có nhân sự `CB2026031`, không chức vụ) | 200; khoa, bộ môn và phòng thí nghiệm đều `dissolved`, mỗi đơn vị một sự kiện `DISSOLVE` (đơn vị cấp dưới có ghi chú `Giải thể theo đơn vị cấp trên "Khoa Môi trường"`); `CB2026031` chuyển `workStatus = "pending"` | Đúng như mong đợi | Đạt |
| **WB_UC1.10_03** | P3 | `id` = "Bộ môn Tin học ứng dụng"; body = D + `{ reason: "GIAI_THE" }`<br>Tiền đề: không có đơn vị con; 2 nhân sự `CB2026021` ("Giảng viên", HĐ `valid`) và `CB2026022` (không chức vụ) | 200; đơn vị `dissolved`; HĐ còn hiệu lực chuyển `expired`; 2 nhân sự: `contractStatus = "none"`, `workStatus = "pending"`, `currentOrgUnitId = null`, `currentPositionTitle = null`; bổ nhiệm mở được đóng (`endedOn = "2026-06-01"`) | Đúng như mong đợi | Đạt |
| **WB_UC1.10_04** | P4 | `id` = `"00000000-0000-0000-0000-000000000000"`; body = D + `{ reason: "GIAI_THE" }` | 404 "Không tìm thấy đơn vị tổ chức" | Đúng như mong đợi | Đạt |
| **WB_UC1.10_05** | P5 | `id` = "Trung tâm Tin học" (`dissolved`), lần 2 "Phòng Quản trị" (`merged`); body = D + `{ reason: "GIAI_THE" }` | 400 "Đơn vị này không còn hoạt động" | Đúng như mong đợi | Đạt |
| **WB_UC1.10_06** | P6 | `id` = "Khoa Môi trường" (có 2 con); body = D + `{ reason: "GIAI_THE" }` (không có `childAction`) | 400 "Vui lòng chọn phương án xử lý các đơn vị trực thuộc."; đơn vị vẫn `active` | Đúng như mong đợi | Đạt |
| **WB_UC1.10_07** | P7 | `id` = "Khoa Môi trường" (có con); body = `{ childAction: "reassign" }` (không có `newParentId`, cũng không có D) | 400 "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."; đơn vị vẫn `active` | Đúng như mong đợi | Đạt |
| **WB_UC1.10_08** | P8 | `id` = "Khoa Môi trường" (con "Bộ môn Kỹ thuật môi trường", cháu "Phòng thí nghiệm Môi trường"); body = D + `{ reason: "GIAI_THE", childAction: "reassign", newParentId: <id Khoa Môi trường> }`, lần 2 `newParentId` = id phòng thí nghiệm (cháu) | 400 "Đơn vị quản lý mới không được là chính đơn vị này hoặc đơn vị trực thuộc"; đơn vị vẫn `active` | Đúng như mong đợi | Đạt |
| **WB_UC1.10_09** | P9 | `id` = "Bộ môn Tin học ứng dụng" (không có con); body = D + `{ reason: "GIAI_THE" }` nhưng bỏ `decisionNo` (lần 2: `effectiveOn: "2026-02-31"`) | 400 "Dữ liệu không hợp lệ", `fields.decisionNo` = "Số quyết định không được để trống" (lần 2: `fields.effectiveOn` = "Ngày hiệu lực không hợp lệ"); đơn vị vẫn `active` | Đúng như mong đợi | Đạt |
| **WB_UC1.10_10** | P10 | `id` = "Bộ môn Tin học ứng dụng"; body = D + `{ reason: "GIAI_THE", decisionFileId: "7d0c2f4e-9a1b-4c3d-8e5f-1a2b3c4d5e6f" }` (UUID hợp lệ nhưng không có trong bảng `files`) | 400 "File quyết định không tồn tại" | Đúng như mong đợi | Đạt |
| **WB_UC1.10_11** | P11 | `id` = "Khoa Kinh tế" (không có con); body = D + `{ reason: "GIAI_THE" }`<br>Tiền đề: `CB2026041` giữ chức vụ "Trưởng khoa" tại Khoa Kinh tế | 400 "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể."; đơn vị `active`, `CB2026041` vẫn `working` | Đúng như mong đợi | Đạt |
| **WB_UC1.10_12** | P12 | `id` = "Khoa Môi trường" (có con); body = D + `{ childAction: "dissolve_all" }` (thiếu `reason`) | 400 "Dữ liệu không hợp lệ", `fields.reason` = "Vui lòng chọn lý do giải thể" | Đúng như mong đợi | Đạt |
| **WB_UC1.10_13** | P13 | `id` = "Khoa Môi trường" (có con); body = D + `{ reason: "KHAC", childAction: "reassign", newParentId: <id Khoa Kỹ thuật tài nguyên nước> }`<br>Tiền đề: Khoa Môi trường có nhân sự giữ "Trưởng khoa" | 400 "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể."; các bộ môn **không** bị chuyển sang đơn vị mới (giao dịch chưa bắt đầu) | Đúng như mong đợi | Đạt |
| **WB_UC1.10_14** | P8 *(ca bổ sung: 13 Đ vì đích là đơn vị nút)* | `id` = "Khoa Môi trường" (con "Bộ môn Kỹ thuật môi trường"); body = D + `{ reason: "KHAC", childAction: "reassign", newParentId: <id Phòng thí nghiệm Phần mềm> }`<br>Tiền đề: "Phòng thí nghiệm Phần mềm" đang hoạt động, `isLeafConfirmed = true` | 400 "Đơn vị quản lý mới là đơn vị nút, không thể nhận đơn vị trực thuộc"; đơn vị vẫn `active`, bộ môn vẫn thuộc Khoa Môi trường | Đúng như mong đợi | Đạt |

**g) Độ bao phủ**

| Độ đo | CFG sử dụng | Thành phần cần phủ | Bộ ca tối thiểu | Kết quả |
| :--- | :--- | :--- | :--- | :---: |
| C1 | CFG C1 (mục c) | 28 câu lệnh | WB_UC1.10_01, 02, 05, 06, 07 | 28/28 = **100%** |
| C2 | CFG C2 (mục d) | 12 điểm quyết định × 2 = 24 nhánh | WB_UC1.10_01, 02, 04, 05, 06, 07, 08, 09, 10, 11 (+03, 12, 13 cho đủ 13 đường cơ sở; 14 bổ sung nguyên nhân 13 Đ) | 24/24 = **100%** |
| C3 | CFG C3 (mục e) | 6 điều kiện con × 2 = 12 giá trị | WB_UC1.10_01, 02, 03, 06 | 12/12 = **100%** |
| C1/C2/C3 hàm phụ `assertValidTargetUnit` | CFG mục h | 9 câu lệnh; 8 nhánh; 2 điều kiện con × 2 | WB_AVT_01–04; WB_AVT_01–04, 06; WB_AVT_04–06 | 9/9, 8/8, 4/4 = **100%** |
| Vòng lặp `collectDescendantIds` | CFG mục i | 7 trường hợp số lần lặp | tcl1 … tcl(n+1) | 6/7 thực thi được (tcl0 không thực thi được) |

**h) Hàm phụ `assertValidTargetUnit()` (dòng 461–476)**

```ts
function assertValidTargetUnit(units: UnitNode[], sourceId: string, targetId: string, label: string) {
  const target = units.find((u) => u.id === targetId);                        // 1
  if (!target)                                                                // 2
    throw new BadRequestError(`${label} không tồn tại`);                       // 3
  if (target.status !== "active")                                             // 4
    throw new BadRequestError(`${label} không còn hoạt động`);                 // 5
  if (target.isLeafConfirmed)                                                 // 6
    throw new BadRequestError(`${label} là đơn vị nút, không thể nhận đơn vị trực thuộc`); // 7
  if (targetId === sourceId || collectDescendantIds(units, sourceId).includes(targetId)) // 8
    throw new BadRequestError(`${label} không được là chính đơn vị này hoặc đơn vị trực thuộc`); // 9
}
```

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|Đ| n3[3]
    n2 -->|S| n4{4}
    n4 -->|Đ| n5[5]
    n4 -->|S| n6{6}
    n6 -->|"Đ: đơn vị nút"| n7[7]
    n6 -->|S| n8{8}
    n8 -->|Đ| n9[9]
    n8 -->|"S: hợp lệ"| E(((end)))
    n3 --> E
    n5 --> E
    n7 --> E
    n9 --> E
```

Danh sách cạnh (CFG C1/C2): `start→1, 1→2, 2→3 (Đ), 2→4 (S), 3→end, 4→5 (Đ), 4→6 (S), 5→end, 6→7 (Đ), 6→8 (S), 7→end, 8→9 (Đ), 8→end (S), 9→end`.

*Độ đo trên CFG C1/C2* (N = 11 kể cả start, end; E = 14 ⇒ V(G) = 14 − 11 + 2 = 5 = 4 điểm quyết định 2, 4, 6, 8 + 1):

- **C1** (9 câu lệnh): WB_AVT_01 phủ 1, 2, 3; WB_AVT_02 thêm 4, 5; WB_AVT_03 thêm 6, 7; WB_AVT_04 thêm 8, 9 ⇒ bộ tối thiểu **{WB_AVT_01, 02, 03, 04}**, **C1 = 9/9 = 100%**.
- **C2** (4 × 2 = 8 nhánh): WB_AVT_01 (2Đ), 02 (2S, 4Đ), 03 (4S, 6Đ), 04 (6S, 8Đ), 06 (8S) ⇒ bộ tối thiểu **{WB_AVT_01, 02, 03, 04, 06}**, **C2 = 8/8 = 100%**.
- **C3:** CFG cho C3 tách 8 thành `8a: targetId === sourceId` và `8b: collectDescendantIds(units, sourceId).includes(targetId)`, nối theo đánh giá tắt của `||` (8a Đúng thì đi thẳng tới 9, không đánh giá 8b); các cạnh `8→9, 8→end` được thay bằng `8a→9 (Đ), 8a→8b (S), 8b→9 (Đ), 8b→end (S)`. N = 12, E = 16 ⇒ V(G) = 16 − 12 + 2 = 6 = 5 đỉnh điều kiện + 1. Điều kiện con: 8a Đ (WB_AVT_04) / S (WB_AVT_05, 06); 8b Đ (WB_AVT_05) / S (WB_AVT_06) ⇒ bộ tối thiểu **{WB_AVT_04, 05, 06}**, **C3 = 4/4 = 100%**.

Sáu đường của CFG C3 (đúng bằng V(G) = 6), gọi qua `POST /api/org-units/:id/merge` với body Dm:

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_AVT_01** | 1, 2, 3 | `targetId` = UUID không có trong `units` | 400 "Đơn vị nhận sáp nhập không tồn tại" | Đúng như mong đợi | Đạt |
| **WB_AVT_02** | 1, 2, 4, 5 | `targetId` = "Trung tâm Tin học" (`dissolved`) | 400 "Đơn vị nhận sáp nhập không còn hoạt động" | Đúng như mong đợi | Đạt |
| **WB_AVT_03** | 1, 2, 4, 6, 7 | `targetId` = "Phòng thí nghiệm Phần mềm" (đang hoạt động, `isLeafConfirmed = true`) | 400 "Đơn vị nhận sáp nhập là đơn vị nút, không thể nhận đơn vị trực thuộc" | Đúng như mong đợi | Đạt |
| **WB_AVT_04** | 1, 2, 4, 6, 8a, 9 | `targetId = sourceId` = "Phòng Thiết bị" | 400 "Đơn vị nhận sáp nhập không được là chính đơn vị này hoặc đơn vị trực thuộc" | Đúng như mong đợi | Đạt |
| **WB_AVT_05** | 1, 2, 4, 6, 8a, 8b, 9 | `sourceId` = "Phòng Thiết bị", `targetId` = con "Tổ Kỹ thuật thiết bị" | 400, cùng thông báo như WB_AVT_04 | Đúng như mong đợi | Đạt |
| **WB_AVT_06** | 1, 2, 4, 6, 8a, 8b → end | `sourceId` = "Phòng Thiết bị", `targetId` = "Phòng Hành chính" (đang hoạt động, không phải đơn vị nút, không là con cháu) | Không ném lỗi | Đúng như mong đợi | Đạt |

⇒ C1 = 9/9, C2 = 8/8, C3 = 4/4 (8a Đ/S, 8b Đ/S) ⇒ đều **100%**.

**i) Kiểm thử vòng lặp – hàm phụ `collectDescendantIds()` (dòng 441–455)**

```ts
function collectDescendantIds(units: UnitNode[], rootId: string): string[] {
  const result: string[] = [];                                                // 1
  const queue = [rootId];                                                     // 2
  while (queue.length > 0) {                                                  // 3
    const current = queue.shift()!;                                           // 4
    for (const u of units) {                                                  // 5
      if (u.parentId === current && u.id !== rootId && !result.includes(u.id)) { // 6
        result.push(u.id);                                                    // 7
        queue.push(u.id);                                                     // 8
      }
    }
  }
  return result;                                                              // 9
}
```

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n12["1,2"]
    n12 --> n3{3}
    n3 -->|"Đ: queue.length > 0"| n4[4]
    n3 -->|S| n9[9]
    n4 --> n5{5}
    n5 -->|"Đ: còn u"| n6{6}
    n5 -->|S| n3
    n6 -->|Đ| n78["7,8"]
    n6 -->|S| n5
    n78 --> n5
    n9 --> E(((end)))
```

Danh sách cạnh: `start→1,2, 1,2→3, 3→4 (Đ), 3→9 (S), 4→5, 5→6 (Đ), 5→3 (S), 6→7,8 (Đ), 6→5 (S), 7,8→5, 9→end`. N = 9 (kể cả start, end), E = 11 ⇒ V(G) = 11 − 9 + 2 = 4 = 3 điểm quyết định (3, 5, 6) + 1. Đường `1,2, 3, 9` **không thực thi được** (hàng đợi khởi tạo `[rootId]` nên vòng `while` luôn chạy ≥ 1 lần, giống `do…while`); số lần lặp `while` luôn bằng 1 + số phần tử được đẩy vào hàng đợi, nên tập đường thực thi được chỉ có hạng 3. Ba đường còn lại được phủ bởi `tcl1`, `tcl2` dưới đây.

- **C1** (9 câu lệnh) và **C2** (3 × 2 = 6 nhánh): một mình `tcl2` (`rootId = CNPM`) đã đi `1,2 → 3 Đ → 4 → 5 Đ → 6 Đ (u = PTN-PM) → 7,8 → 5 → 6 S (đơn vị khác) … → 5 S → 3 Đ (current = PTN-PM) → 4 → 5 → 6 S … → 5 S → 3 S → 9` ⇒ **C1 = 9/9 = 100%**, **C2 = 6/6 = 100%**.
- **C3:** CFG cho C3 tách 6 thành 6a, 6b, 6c nối theo đánh giá tắt của `&&` (điều kiện con Sai ⇒ quay về 5, cả ba Đúng ⇒ 7,8): N = 11, E = 15 ⇒ V(G) = 15 − 11 + 2 = 6 = 5 đỉnh điều kiện + 1.

*C3 cho đỉnh 6* (đánh giá tắt):

| Điều kiện con | Đúng | Sai |
|---|---|---|
| a: `u.parentId === current` | `tcl2` | `tcl1` |
| b: `u.id !== rootId` (chỉ xét khi a Đ) | `tcl2` | `tcl(n+1)` (chu trình: `CNTT.parentId = NHOM-AI`, khi `current = NHOM-AI` gặp lại `CNTT`) |
| c: `!result.includes(u.id)` (chỉ xét khi a, b Đ) | `tcl2` | **Không thực thi được** |

*Ghi chú:* khi a, b Đúng thì c luôn Đúng (mỗi đơn vị chỉ có một `parentId`, gốc không vào lại hàng đợi) ⇒ **C3 = 5/6 ≈ 83,3%** (6/6 trên các giá trị khả thi).

*Phân tích:* vòng `while` chạy `1 + (số con cháu)` lần (vòng trong `for…of` luôn duyệt đủ `units` nên không xét). **Giả thiết:** `units` có 6 đơn vị ⇒ **n = 6**. Dữ liệu gốc **U**: `CNTT` (cha `null`), `CNPM`, `HTTT`, `KHMT` (cha `CNTT`), `PTN-PM` (cha `CNPM`), `NHOM-AI` (cha `KHMT`). Hàm không được export nên kiểm thử gián tiếp qua `merge` (tcl1) và `dissolve` với `childAction: "dissolve_all"`.

| ID | Số lần lặp | Inputs | EO | RO | Note |
|---|---|---|---|---|---|
| tcl0 | 0 | — | — | — | **Không thực thi được**: `queue` khởi tạo `[rootId]` |
| tcl1 | 1 | U, `rootId = HTTT` | `[]` | Đúng như mong đợi | Đạt |
| tcl2 | 2 | U, `rootId = CNPM` | `[PTN-PM]` | Đúng như mong đợi | Đạt |
| tclk (k = 3) | 3 | U nhưng `NHOM-AI.parentId = PTN-PM`, `rootId = CNPM` | `[PTN-PM, NHOM-AI]` | Đúng như mong đợi | Đạt |
| tcl(n−1) | 5 | U nhưng `HTTT.parentId = null`, `rootId = CNTT` | `[CNPM, KHMT, PTN-PM, NHOM-AI]` | Đúng như mong đợi | Đạt |
| tcln | 6 | U, `rootId = CNTT` | `[CNPM, HTTT, KHMT, PTN-PM, NHOM-AI]` | Đúng như mong đợi | Đạt |
| tcl(n+1) | 7 (dự kiến) | U nhưng `CNTT.parentId = NHOM-AI` (chu trình, chỉ tạo được khi sửa CSDL trực tiếp), `rootId = CNTT` | Không trả về chính `CNTT`: `[CNPM, HTTT, KHMT, PTN-PM, NHOM-AI]`; vòng lặp dừng sau 6 lượt (không thể vượt n vì gốc không vào lại hàng đợi) | Đúng như mong đợi | Đạt |

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.12: SÁP NHẬP ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Đơn vị kiểm thử:* `apps/backend/src/modules/org-units/org-unit.service.ts` – hàm `merge()` (dòng 342–431), dùng chung các hàm phụ `getById`, `assertFileExists`, `assertValidTargetUnit` (phân tích ở UC 1.10 mục h), `assertNoManagers`; được gọi bởi `POST /api/org-units/:id/merge`

**a) Mã nguồn và đánh số câu lệnh**

```ts
export async function merge(id: string, body: unknown, userId?: string) {
  const unit = await getById(id);                                             // 1
  if (unit.status !== "active")                                               // 2
    throw new BadRequestError(INACTIVE_UNIT_MESSAGE);                         // 3
  const data = mergeOrgUnitSchema.parse(body);                                // 4
  await assertFileExists(data.decisionFileId);                                // 5
  const allUnits = await db.select({ id, parentId, status, isLeafConfirmed }).from(orgUnits); // 6
  assertValidTargetUnit(allUnits, id, data.targetOrgUnitId, "Đơn vị nhận sáp nhập"); // 7
  await assertNoManagers([id],
    "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập."); // 8
  return db.transaction(async (tx) => {
    const now = new Date();                                                   // 9
    const targetId = data.targetOrgUnitId;                                    // 10
    await tx.update(orgUnits).set({ parentId: targetId, updatedAt: now })
      .where(and(eq(orgUnits.parentId, id), eq(orgUnits.status, "active")));  // 11
    const openAssignments = await tx.select().from(employeeAssignments)
      .where(and(eq(orgUnitId, id), eq(eventType, "APPOINT"), isNull(endedOn))); // 12
    for (const assignment of openAssignments) {                               // 13
      await tx.update(employeeAssignments).set({ endedOn: data.effectiveOn })
        .where(eq(employeeAssignments.id, assignment.id));                    // 14
      await tx.insert(employeeAssignments).values({ employeeId: assignment.employeeId,
        orgUnitId: targetId, positionTitle: assignment.positionTitle, eventType: "APPOINT",
        startedOn: data.effectiveOn, note: `Chuyển từ đơn vị sáp nhập "${unit.unitName}"`, createdByUserId: userId }); // 15
    }
    await tx.update(employees).set({ currentOrgUnitId: targetId, updatedAt: now })
      .where(eq(employees.currentOrgUnitId, id));                             // 16
    const [updated] = await tx.update(orgUnits)
      .set({ status: "merged", statusUpdatedAt: now, updatedAt: now })
      .where(eq(orgUnits.id, id)).returning();                                // 17
    await tx.insert(orgUnitStatusEvents).values({ orgUnitId: id, eventType: "MERGE",
      mergedIntoOrgUnitId: targetId, createdByUserId: userId });              // 18
    return updated;                                                           // 19
  });
}
```

**b) Phân tích mã nguồn và lựa chọn phương pháp**

| Đặc điểm trong mã nguồn | Vị trí | Phương pháp / độ đo áp dụng |
| :--- | :--- | :--- |
| 19 câu lệnh, có một lệnh `throw` (câu 3) và một lệnh `return` (câu 19) | Câu 1–19 | **C1**: mỗi câu lệnh chạy ít nhất một lần |
| Bảy điểm quyết định: `if` ở câu 2; lời gọi có thể ném lỗi ở câu 1 (`getById`), 5 (`assertFileExists`), 7 (`assertValidTargetUnit`), 8 (`assertNoManagers`); kiểm tra Zod ở câu 4; điều kiện lặp `for…of` ở câu 13 | Câu 1, 2, 4, 5, 7, 8, 13 | **C2**: phủ cả hai nhánh của mỗi điểm; thêm **đường cơ sở** vì V(G) = 8 |
| Trong `merge()` không có `&&`, `\|\|` ở điều kiện rẽ nhánh; điều kiện phức hợp `targetId === sourceId \|\| ...` nằm trong hàm phụ `assertValidTargetUnit` | Câu 7 (hàm phụ) | **C3**: CFG C3 của `merge()` trùng CFG C2; C3 của hàm phụ đã tính ở UC 1.10 mục h (WB_AVT_04–06 chạy qua `merge`) |
| Vòng lặp `for…of` duyệt `openAssignments`, số lần lặp phụ thuộc dữ liệu | Câu 13–15 | **Kiểm thử vòng lặp 7 trường hợp** (mục h) |
| `and(...)` trong `where` (câu 11, 12, 16) và `.some(...)` trong hàm phụ `assertNoManagers` | Câu 8, 11, 12 | Điều kiện truy vấn do CSDL thực hiện / vòng lặp ẩn của thư viện, không phải điểm rẽ nhánh của CFG; kiểm tra bằng dữ liệu (đơn vị con `active`, bổ nhiệm mở/đã đóng, chức vụ quản lý) |

**c) Độ đo C1 – bao phủ câu lệnh**

*CFG cho C1:* mỗi đỉnh là một câu lệnh hoặc khối tuần tự (9–12, 14–15, 16–19); câu 13 là đỉnh điều kiện lặp, thân 14,15 quay về 13. Thành phần cần phủ là **19 câu lệnh**.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|Đ| E(((end)))
    n1 -->|S| n2{2}
    n2 -->|Đ| n3[3]
    n2 -->|S| n4{4}
    n3 --> E
    n4 -->|Đ| E
    n4 -->|S| n5{5}
    n5 -->|Đ| E
    n5 -->|S| n6[6]
    n6 --> n7{7}
    n7 -->|Đ| E
    n7 -->|S| n8{8}
    n8 -->|Đ| E
    n8 -->|S| n912["9-12"]
    n912 --> n13{13}
    n13 -->|Đ| n1415["14,15"]
    n13 -->|S| n1619["16-19"]
    n1415 --> n13
    n1619 --> E
```

Danh sách cạnh: `start→1, 1→end (Đ), 1→2 (S), 2→3 (Đ), 2→4 (S), 3→end, 4→end (Đ), 4→5 (S), 5→end (Đ), 5→6 (S), 6→7, 7→end (Đ), 7→8 (S), 8→end (Đ), 8→9-12 (S), 9-12→13, 13→14,15 (Đ), 13→16-19 (S), 14,15→13, 16-19→end`.

*Chọn đường đi:* đường dài nhất P1 (vòng lặp chạy 1 lần) đã đi qua mọi câu lệnh trừ câu `throw` 3.

| Ca kiểm thử | Đường đi | Câu lệnh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.12_01 | P1: 1, 2, 4, 5, 6, 7, 8, 9-12, 13, 14-15, 13, 16-19 | 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19 | 18/19 |
| WB_UC1.12_04 | P4: 1, 2, 3 | 3 | 19/19 |

⇒ Bộ ca tối thiểu cho C1: **{WB_UC1.12_01, 04}**, **C1 = 19/19 = 100%**. Các lỗi còn lại (404, ZodError, file, đích, chức vụ quản lý) được ném bên trong hàm phụ/thư viện nên không có câu lệnh riêng trong `merge()`; chúng chỉ là nhánh, được đòi hỏi ở C2.

**d) Độ đo C2 – bao phủ điểm quyết định**

*CFG cho C2:* cùng cấu trúc với CFG cho C1, nhưng thành phần cần phủ là **14 nhánh** Đ/S của 7 điểm quyết định, nên mọi cạnh ra từ đỉnh quyết định đều ghi điều kiện.

```mermaid
---
config:
  layout: elk
---
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: không tìm thấy (404)"| E(((end)))
    n1 -->|"S: tìm thấy"| n2{2}
    n2 -->|"Đ: status ≠ active"| n3[3]
    n2 -->|"S: active"| n4{4}
    n3 -->|"400 không còn hoạt động"| E
    n4 -->|"Đ: ZodError (400 fields)"| E
    n4 -->|"S: body hợp lệ"| n5{5}
    n5 -->|"Đ: 400 file không tồn tại"| E
    n5 -->|"S: file tồn tại"| n6[6]
    n6 --> n7{7}
    n7 -->|"Đ: 400 đích không hợp lệ"| E
    n7 -->|"S: đích hợp lệ"| n8{8}
    n8 -->|"Đ: 400 còn chức vụ quản lý"| E
    n8 -->|"S: không có quản lý"| n912["9-12"]
    n912 --> n13{13}
    n13 -->|"Đ: còn assignment"| n1415["14,15"]
    n13 -->|"S: hết assignment"| n1619["16-19"]
    n1415 --> n13
    n1619 --> E
```

*Bảng điểm quyết định:*

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 1 | `getById(id)` ném lỗi (đơn vị không tồn tại) | WB_UC1.12_03 | WB_UC1.12_01 |
| 2 | `unit.status !== "active"` | WB_UC1.12_04 | WB_UC1.12_01 |
| 4 | body không hợp lệ theo `mergeOrgUnitSchema` | WB_UC1.12_05 | WB_UC1.12_01 |
| 5 | `assertFileExists(...)` ném lỗi | WB_UC1.12_06 | WB_UC1.12_01 |
| 7 | `assertValidTargetUnit(...)` ném lỗi | WB_UC1.12_07, WB_UC1.12_09 | WB_UC1.12_01 |
| 8 | `assertNoManagers([id], ...)` ném lỗi | WB_UC1.12_08 | WB_UC1.12_01 |
| 13 | còn phần tử `assignment` trong `openAssignments` | WB_UC1.12_01 | WB_UC1.12_01, WB_UC1.12_02 |

*Tập đường cơ sở* (V(G) = E − N + 2 = 20 − 14 + 2 = 8 = 7 điểm quyết định + 1; N tính cả start, end):

1. **P1:** 1, 2, 4, 5, 6, 7, 8, 9-12, 13, 14-15, 13, 16-19 *(gốc: vòng lặp chạy 1 lần)*
2. **P2:** 1, 2, 4, 5, 6, 7, 8, 9-12, 13, 16-19 *(lật 13 ở lần xét đầu: vòng lặp 0 lần)*
3. **P3:** 1 → end *(lật 1)*
4. **P4:** 1, 2, 3 *(lật 2)*
5. **P5:** 1, 2, 4 → end *(lật 4)*
6. **P6:** 1, 2, 4, 5 → end *(lật 5)*
7. **P7:** 1, 2, 4, 5, 6, 7 → end *(lật 7)*
8. **P8:** 1, 2, 4, 5, 6, 7, 8 → end *(lật 8)*

*Ghi chú:* P1 và P2 độc lập tuyến tính vì hiệu của chúng là chu trình `13→14,15→13`; xét theo thứ tự P2 trước thì P1 thêm hai cạnh mới `13→14,15` và `14,15→13`. Các quyết định 1, 2, 4, 5, 7, 8 phụ thuộc dữ liệu độc lập nhau, nên **không có đường cơ sở nào không thực thi được**; đường lặp từ 2 lần trở lên được xét ở mục h.

| Ca kiểm thử | Đường đi | Nhánh được phủ thêm | Lũy kế |
| :--- | :--- | :--- | :---: |
| WB_UC1.12_01 | P1 | 1S, 2S, 4S, 5S, 7S, 8S, 13Đ, 13S | 8/14 |
| WB_UC1.12_03 | P3 | 1Đ | 9/14 |
| WB_UC1.12_04 | P4 | 2Đ | 10/14 |
| WB_UC1.12_05 | P5 | 4Đ | 11/14 |
| WB_UC1.12_06 | P6 | 5Đ | 12/14 |
| WB_UC1.12_07 | P7 | 7Đ | 13/14 |
| WB_UC1.12_08 | P8 | 8Đ | 14/14 |
| WB_UC1.12_02 | P2 | – (đường cơ sở thứ 8: vòng lặp 0 lần) | 14/14 |
| WB_UC1.12_09 | P7 (dữ liệu khác) | – (thêm nguyên nhân 7 Đ: đích là đơn vị nút) | 14/14 |

⇒ Bộ ca tối thiểu cho C2: **{WB_UC1.12_01, 03, 04, 05, 06, 07, 08}**, **C2 = 14/14 = 100%**; thêm WB_UC1.12_02 để đủ 8 đường cơ sở. Không thể ít hơn 7 ca: sáu nhánh 1Đ, 2Đ, 4Đ, 5Đ, 7Đ, 8Đ đều kết thúc bằng lỗi, cộng một ca thành công.

**e) Độ đo C3 – bao phủ điều kiện con**

*CFG cho C3:* mọi điểm quyết định của `merge()` là điều kiện đơn (`unit.status !== "active"`, điều kiện lặp `for…of`) hoặc lời gọi hàm có thể ném lỗi, nên không có đỉnh nào phải tách theo đánh giá tắt. **CFG cho C3 trùng CFG cho C2** ở mục d (E = 20, N = 14, V(G) = 8).

Mỗi điều kiện chỉ gồm một điều kiện con, nên C3 trùng C2: 7 điều kiện con × 2 = 14 giá trị, phủ bởi đúng bộ ca của C2 ⇒ **C3 không áp dụng riêng (C3 = C2 = 14/14 = 100%)**. Điều kiện phức hợp duy nhất trên đường đi của `merge()` là `targetId === sourceId || collectDescendantIds(...).includes(targetId)` trong hàm phụ `assertValidTargetUnit` (câu 7); hai điều kiện con 8a, 8b của nó đã nhận đủ Đ/S bằng WB_AVT_04–06 (UC 1.10 mục h), cùng dữ liệu với WB_UC1.12_07 (đích là chính đơn vị / đơn vị con).

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

Body hợp lệ **Dm** = D + `{ reason: "SAP_NHAP", targetOrgUnitId: <id Phòng Hành chính> }`.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.12_01** | P1 | `id` = "Phòng Thiết bị"; body = Dm<br>Tiền đề: đơn vị con "Tổ Kỹ thuật thiết bị"; 1 nhân sự `CB2026011` "Chuyên viên" (bổ nhiệm mở, HĐ `valid`, `working`) | 200; `data.status = "merged"`; tổ chuyển `parentId` = Phòng Hành chính; bổ nhiệm cũ `endedOn = "2026-06-01"`; bổ nhiệm mới tại Phòng Hành chính `startedOn = "2026-06-01"`, ghi chú `Chuyển từ đơn vị sáp nhập "Phòng Thiết bị"`; `CB2026011` giữ `valid`, `working`, `currentOrgUnitId` = Phòng Hành chính; sự kiện `MERGE` có `mergedIntoOrgUnitId` | Đúng như mong đợi | Đạt |
| **WB_UC1.12_02** | P2 | `id` = "Phòng Thiết bị"; body = Dm<br>Tiền đề: không có bổ nhiệm mở nào, không có nhân sự | 200; `status = "merged"`; không tạo bản ghi bổ nhiệm nào | Đúng như mong đợi | Đạt |
| **WB_UC1.12_03** | P3 | `id` = `"00000000-0000-0000-0000-000000000000"`; body = Dm | 404 "Không tìm thấy đơn vị tổ chức" | Đúng như mong đợi | Đạt |
| **WB_UC1.12_04** | P4 | `id` = "Trung tâm Tin học" (`dissolved`), lần 2 "Phòng Quản trị" (`merged`); body = Dm | 400 "Đơn vị này không còn hoạt động" | Đúng như mong đợi | Đạt |
| **WB_UC1.12_05** | P5 | `id` = "Phòng Thiết bị"; body = Dm với `effectiveOn: "2026-02-30"` (lần 2: bỏ `targetOrgUnitId`; lần 3: bỏ `decisionFileId`) | 400 "Dữ liệu không hợp lệ", `fields.effectiveOn` = "Ngày hiệu lực không hợp lệ" (lần 2: `fields.targetOrgUnitId` = "Đơn vị nhận sáp nhập không được để trống"; lần 3: `fields.decisionFileId` = "Vui lòng đính kèm file quyết định") | Đúng như mong đợi | Đạt |
| **WB_UC1.12_06** | P6 | `id` = "Phòng Thiết bị"; body = Dm với `decisionFileId: "7d0c2f4e-9a1b-4c3d-8e5f-1a2b3c4d5e6f"` (không có trong `files`) | 400 "File quyết định không tồn tại" | Đúng như mong đợi | Đạt |
| **WB_UC1.12_07** | P7 | `id` = "Phòng Thiết bị"; body = Dm với `targetOrgUnitId` = id "Phòng Thiết bị" (lần 2: id "Tổ Kỹ thuật thiết bị") | 400 "Đơn vị nhận sáp nhập không được là chính đơn vị này hoặc đơn vị trực thuộc" | Đúng như mong đợi | Đạt |
| **WB_UC1.12_08** | P8 | `id` = "Phòng Đào tạo"; body = Dm<br>Tiền đề: `CB2026012` giữ "Trưởng phòng" tại Phòng Đào tạo | 400 "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập."; đơn vị vẫn `active` | Đúng như mong đợi | Đạt |
| **WB_UC1.12_09** | P7 *(ca bổ sung: 7 Đ vì đích là đơn vị nút)* | `id` = "Phòng Thiết bị" (con "Tổ Kỹ thuật thiết bị"); body = Dm với `targetOrgUnitId` = id "Phòng thí nghiệm Phần mềm"<br>Tiền đề: "Phòng thí nghiệm Phần mềm" đang hoạt động, `isLeafConfirmed = true` | 400 "Đơn vị nhận sáp nhập là đơn vị nút, không thể nhận đơn vị trực thuộc"; đơn vị vẫn `active`, tổ vẫn thuộc Phòng Thiết bị | Đúng như mong đợi | Đạt |

**g) Độ bao phủ**

| Độ đo | CFG sử dụng | Thành phần cần phủ | Bộ ca tối thiểu | Kết quả |
| :--- | :--- | :--- | :--- | :---: |
| C1 | CFG C1 (mục c) | 19 câu lệnh | WB_UC1.12_01, 04 | 19/19 = **100%** |
| C2 | CFG C2 (mục d) | 7 điểm quyết định × 2 = 14 nhánh | WB_UC1.12_01, 03, 04, 05, 06, 07, 08 (+02 cho đủ 8 đường cơ sở; 09 bổ sung nguyên nhân 7 Đ) | 14/14 = **100%** |
| C3 | CFG C3 ≡ CFG C2 (mục e) | Không có điều kiện phức hợp trong `merge()` (7 điều kiện đơn) | Trùng bộ ca C2 | Không áp dụng riêng (= C2, 14/14); hàm phụ `assertValidTargetUnit`: 4/4 (UC 1.10 mục h) |
| Vòng lặp câu 13 | CFG C2 (mục d) | 7 trường hợp số lần lặp | tcl0 … tcl(n+1) (mục h) | 7/7 thực thi được |

**h) Kiểm thử vòng lặp (`for` ở câu 13)**

Số lần lặp = số bổ nhiệm `APPOINT` đang mở của đơn vị nguồn. Mã không giới hạn số lần lặp; **giả thiết** dữ liệu mẫu "Phòng Thiết bị" có tối đa **n = 6** bổ nhiệm mở. Nhân sự dùng chức vụ không quản lý ("Chuyên viên", "Kỹ thuật viên", "Nhân viên") để đi qua câu 8. Body = Dm.

| ID | Số lần lặp | Inputs | EO | RO | Note |
|---|---|---|---|---|---|
| tcl0 | 0 | "Phòng Thiết bị" không có bổ nhiệm mở | 200; `merged`; không có bản ghi bổ nhiệm mới | Đúng như mong đợi | Đạt |
| tcl1 | 1 | 1 bổ nhiệm mở: `CB2026011` | 200; 1 bản ghi cũ được đóng, 1 bản ghi mới tại Phòng Hành chính | Đúng như mong đợi | Đạt |
| tcl2 | 2 | `CB2026011`, `CB2026013` (HĐ `renewal_wait`) | 200; 2 cặp đóng/mở; `CB2026013` vẫn `renewal_wait` | Đúng như mong đợi | Đạt |
| tclk (k = 3) | 3 | `CB2026011`, `CB2026013`, `CB2026014` | 200; 3 cặp đóng/mở; Phòng Hành chính có thêm 3 bổ nhiệm mở | Đúng như mong đợi | Đạt |
| tcl(n−1) | 5 | 5 nhân sự `CB2026011`, `CB2026013`…`CB2026016` | 200; 5 cặp đóng/mở | Đúng như mong đợi | Đạt |
| tcln | 6 | 6 nhân sự `CB2026011`, `CB2026013`…`CB2026017` | 200; 6 cặp đóng/mở; cả 6 có `currentOrgUnitId` = Phòng Hành chính | Đúng như mong đợi | Đạt |
| tcl(n+1) | 7 | 7 nhân sự `CB2026011`, `CB2026013`…`CB2026018` | 200; 7 cặp đóng/mở | Đúng như mong đợi | Đạt |

---

**Tổng hợp kiểm thử hộp trắng – Nguyễn Hải Ninh (2351170609)**

| Use Case | Hàm | Số ca | C1 | C2 | C3 |
|---|---|---|---|---|---|
| 1.8 Tạo mới đơn vị tổ chức nhân sự | `create()` (+ `getById`) | 7 | 15/15 = 100% | 12/12 = 100% | Không có điều kiện phức hợp (= C2) |
| 1.10 Giải thể đơn vị tổ chức nhân sự | `dissolve()`; hàm phụ `assertValidTargetUnit()`, `collectDescendantIds()` | 14 + 6 + 7 vòng lặp = 27 (tcl0 không thực thi được) | 28/28 = 100% | 24/24 = 100% | 12/12 = 100% (hàm phụ 4/4; đỉnh 6 của vòng lặp 5/6) |
| 1.12 Sáp nhập đơn vị tổ chức nhân sự | `merge()` | 9 + 7 vòng lặp = 16 | 19/19 = 100% | 14/14 = 100% | Không có điều kiện phức hợp (= C2) |
| **Tổng** | | **50** (49 ca thực thi được, 1 không thực thi được) | | | |

*Kết quả thực thi* (vitest, 09/10/2026): **49/49 ca đạt**.
