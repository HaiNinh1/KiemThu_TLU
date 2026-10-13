**Nguyễn Hải Ninh – 2351170609**

**Phân hệ: Cơ cấu Tổ chức, Bổ nhiệm & Bãi nhiệm**

**Kiểm thử hộp trắng (White-box testing)**

*Phương pháp:* kiểm thử dòng điều khiển trên hàm xử lý backend của từng use case: đánh số câu lệnh, vẽ CFG, tính V(G), chọn đường cơ sở, thiết kế ca kiểm thử đạt C1, C2 (C3 với điều kiện phức hợp); hàm có vòng lặp được kiểm thử thêm 7 trường hợp số lần lặp.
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

**b) Đồ thị dòng điều khiển (CFG)**

```mermaid
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: có parentId"| n2{2}
    n1 -->|S| n7[7]
    n2 -->|"Đ: không tìm thấy (404)"| E(((end)))
    n2 -->|S| n3{3}
    n3 -->|Đ| n4[4]
    n3 -->|S| n5{5}
    n4 -->|"400 cha đã giải thể/sáp nhập"| E
    n5 -->|Đ| n6[6]
    n5 -->|S| n7
    n6 -->|"400 cha là đơn vị nút"| E
    n7 --> n8{8}
    n8 -->|Đ| n9[9]
    n8 -->|S| n10[10]
    n9 -->|"409 trùng mã"| E
    n10 --> n11{11}
    n11 -->|Đ| n12[12]
    n11 -->|S| n1315["13,14,15"]
    n12 -->|"400 không có cơ sở"| E
    n1315 --> E
```

Danh sách cạnh: `start→1, 1→2 (Đ), 1→7 (S), 2→end (Đ), 2→3 (S), 3→4 (Đ), 3→5 (S), 4→end, 5→6 (Đ), 5→7 (S), 6→end, 7→8, 8→9 (Đ), 8→10 (S), 9→end, 10→11, 11→12 (Đ), 11→13,14,15 (S), 12→end, 13,14,15→end`.

**c) Độ phức tạp cyclomatic V(G)**

- N = 13 đỉnh (`1, 2, …, 12, 13-15`) + end = **14**; E = **19** (bỏ `start→1`).
- Cách 1: `V(G) = E − N + 2 = 19 − 14 + 2 = 7`.
- Cách 2: điểm quyết định {1, 2, 3, 5, 8, 11} = 6 ⇒ `V(G) = P + 1 = 6 + 1 = 7` ✓.

**d) Tập đường cơ sở**

Đường gốc P1 (tạo đơn vị con hợp lệ) đi qua nhiều quyết định nhất; P2 lật 1; P3–P5 lật 2, 3, 5 từ P1; P6, P7 lật 8, 11 từ P2:

1. **P1:** 1, 2, 3, 5, 7, 8, 10, 11, 13-15 *(gốc: 1 Đ, 2 S, 3 S, 5 S, 8 S, 11 S)*
2. **P2:** 1, 7, 8, 10, 11, 13-15 *(lật 1)*
3. **P3:** 1, 2 → end *(lật 2)*
4. **P4:** 1, 2, 3, 4 *(lật 3)*
5. **P5:** 1, 2, 3, 5, 6 *(lật 5)*
6. **P6:** 1, 7, 8, 9 *(lật 8)*
7. **P7:** 1, 7, 8, 10, 11, 12 *(lật 11)*

**e) Bảng điểm quyết định (C2)**

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 1 | `data.parentId` (có chọn đơn vị cha) | WB_UC1.8_01 | WB_UC1.8_02 |
| 2 | `getById(parentId)` ném lỗi (đơn vị cha không tồn tại) | WB_UC1.8_03 | WB_UC1.8_01 |
| 3 | `parent.status !== "active"` | WB_UC1.8_04 | WB_UC1.8_01 |
| 5 | `parent.isLeafConfirmed` | WB_UC1.8_05 | WB_UC1.8_01 |
| 8 | `existing.length > 0` (trùng mã đơn vị) | WB_UC1.8_06 | WB_UC1.8_01 |
| 11 | `!campus` (chưa có cơ sở nào) | WB_UC1.8_07 | WB_UC1.8_01 |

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

- C1: 7 ca đi qua 15/15 câu lệnh ⇒ **C1 = 15/15 = 100%**.
- C2: 6 điểm quyết định × 2 = 12 nhánh, phủ đủ 12 (bảng e) ⇒ **C2 = 12/12 = 100%**.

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

*Ghi chú:* câu 16 là phép gán, không rẽ nhánh; `assertValidTargetUnit` và `collectDescendantIds` được phân tích riêng ở mục h) và i).

**b) Đồ thị dòng điều khiển (CFG)**

```mermaid
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: không tìm thấy (404)"| E(((end)))
    n1 -->|S| n2{2}
    n2 -->|Đ| n3[3]
    n2 -->|S| n456["4,5,6"]
    n3 -->|"400 không còn hoạt động"| E
    n456 --> n7{7}
    n7 -->|"Đ: có đơn vị con"| n8{8}
    n7 -->|S| n14{14}
    n8 -->|Đ| n9[9]
    n8 -->|S| n10{10}
    n9 -->|"400 chưa chọn phương án"| E
    n10 -->|"Đ: reassign"| n11{11}
    n10 -->|S| n14
    n11 -->|Đ| n12[12]
    n11 -->|S| n13{13}
    n12 -->|"400 thiếu đơn vị quản lý mới"| E
    n13 -->|"Đ: 400 đích không hợp lệ"| E
    n13 -->|S| n14
    n14 -->|"Đ: ZodError (400 fields)"| E
    n14 -->|S| n15{15}
    n15 -->|"Đ: 400 file không tồn tại"| E
    n15 -->|S| n16[16]
    n16 --> n17{17}
    n17 -->|Đ| n18[18]
    n17 -->|S| n19[19]
    n18 --> n20{20}
    n19 --> n20
    n20 -->|"Đ: 400 còn chức vụ quản lý"| E
    n20 -->|S| n21[21]
    n21 --> n22{22}
    n22 -->|Đ| n23[23]
    n22 -->|S| n2428["24-28"]
    n23 --> n2428
    n2428 --> E
```

Danh sách cạnh: `start→1, 1→end (Đ), 1→2 (S), 2→3 (Đ), 2→4,5,6 (S), 3→end, 4,5,6→7, 7→8 (Đ), 7→14 (S), 8→9 (Đ), 8→10 (S), 9→end, 10→11 (Đ), 10→14 (S), 11→12 (Đ), 11→13 (S), 12→end, 13→end (Đ), 13→14 (S), 14→end (Đ), 14→15 (S), 15→end (Đ), 15→16 (S), 16→17, 17→18 (Đ), 17→19 (S), 18→20, 19→20, 20→end (Đ), 20→21 (S), 21→22, 22→23 (Đ), 22→24-28 (S), 23→24-28, 24-28→end`.

**c) Độ phức tạp cyclomatic V(G)**

- N = 22 đỉnh (`1, 2, 3, 4-6, 7, 8, …, 23, 24-28`) + end = **23**; E = **34** (bỏ `start→1`).
- Cách 1: `V(G) = E − N + 2 = 34 − 23 + 2 = 13`.
- Cách 2: điểm quyết định {1, 2, 7, 8, 10, 11, 13, 14, 15, 17, 20, 22} = 12 ⇒ `V(G) = 12 + 1 = 13` ✓.

**d) Tập đường cơ sở**

Quyết định 17, 22 phụ thuộc vào 7, 10 nên chỉ có 3 kiểu đường thành công: **A** (không có con), **B** (`dissolve_all`), **C** (`reassign`). 13 đường dưới đây đều thực thi được và độc lập tuyến tính:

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

**e) Bảng điểm quyết định (C2)**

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

*C3 – điều kiện con* (chỉ tính điều kiện con thực sự được đánh giá theo đánh giá tắt):

| Điểm quyết định | Điều kiện con | Đúng | Sai |
|---|---|---|---|
| 8 | a: `raw.childAction !== "dissolve_all"` | WB_UC1.10_01, WB_UC1.10_06 | WB_UC1.10_02 |
| 8 | b: `raw.childAction !== "reassign"` (chỉ xét khi a Đ) | WB_UC1.10_06 | WB_UC1.10_01 |
| 22 | c: `activeChildren.length > 0` | WB_UC1.10_01, WB_UC1.10_02 | WB_UC1.10_03 |
| 22 | d: `data.childAction === "reassign"` (chỉ xét khi c Đ) | WB_UC1.10_01 | WB_UC1.10_02 |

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

- C1: 14 ca đi qua 28/28 câu lệnh ⇒ **C1 = 28/28 = 100%**.
- C2: 12 điểm quyết định × 2 = 24 nhánh, phủ đủ 24 ⇒ **C2 = 24/24 = 100%**. C3: 4 điều kiện con × 2 = 8 giá trị ⇒ **C3 = 8/8 = 100%**.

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

Danh sách cạnh (CFG C1/C2): `start→1, 1→2, 2→3 (Đ), 2→4 (S), 3→end, 4→5 (Đ), 4→6 (S), 5→end, 6→7 (Đ), 6→8 (S), 7→end, 8→9 (Đ), 8→end (S), 9→end`. N = 10 (`1, …, 9` + end), E = 13 (bỏ `start→1`) ⇒ `V(G) = 13 − 10 + 2 = 5` = 4 điểm quyết định {2, 4, 6, 8} + 1 ✓.
CFG cho C3: tách 8 thành `8a: targetId === sourceId` và `8b: descendants.includes(targetId)`; cạnh `8a→9 (Đ), 8a→8b (S), 8b→9 (Đ), 8b→end (S)` ⇒ N = 11, E = 15, V(G) = 6. Sáu đường của CFG C3 (gọi qua `POST /api/org-units/:id/merge` với body Dm):

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_AVT_01** | 1, 2, 3 | `targetId` = UUID không có trong `units` | 400 "Đơn vị nhận sáp nhập không tồn tại" | Đúng như mong đợi | Đạt |
| **WB_AVT_02** | 1, 2, 4, 5 | `targetId` = "Trung tâm Tin học" (`dissolved`) | 400 "Đơn vị nhận sáp nhập không còn hoạt động" | Đúng như mong đợi | Đạt |
| **WB_AVT_03** | 1, 2, 4, 6, 7 | `targetId` = "Phòng thí nghiệm Phần mềm" (đang hoạt động, `isLeafConfirmed = true`) | 400 "Đơn vị nhận sáp nhập là đơn vị nút, không thể nhận đơn vị trực thuộc" | Đúng như mong đợi | Đạt |
| **WB_AVT_04** | 1, 2, 4, 6, 8a, 9 | `targetId = sourceId` = "Phòng Thiết bị" | 400 "Đơn vị nhận sáp nhập không được là chính đơn vị này hoặc đơn vị trực thuộc" | Đúng như mong đợi | Đạt |
| **WB_AVT_05** | 1, 2, 4, 6, 8a, 8b, 9 | `sourceId` = "Phòng Thiết bị", `targetId` = con "Tổ Kỹ thuật thiết bị" | 400, cùng thông báo như WB_AVT_04 | Đúng như mong đợi | Đạt |
| **WB_AVT_06** | 1, 2, 4, 6, 8a, 8b → end | `sourceId` = "Phòng Thiết bị", `targetId` = "Phòng Hành chính" (đang hoạt động, không phải đơn vị nút, không là con cháu) | Không ném lỗi | Đúng như mong đợi | Đạt |
C1 = 9/9, C2 = 8/8, C3 = 4/4 (8a Đ/S, 8b Đ/S) ⇒ đều **100%**.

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

Danh sách cạnh: `start→1,2, 1,2→3, 3→4 (Đ), 3→9 (S), 4→5, 5→6 (Đ), 5→3 (S), 6→7,8 (Đ), 6→5 (S), 7,8→5, 9→end`. N = 8, E = 10 ⇒ `V(G) = 10 − 8 + 2 = 4` = 3 + 1 ✓. Đường cơ sở `1,2, 3, 9` **không thực thi được** (hàng đợi khởi tạo `[rootId]` nên vòng `while` luôn chạy ≥ 1 lần, giống `do…while`); số lần lặp `while` luôn bằng 1 + số phần tử được đẩy vào hàng đợi, nên tập đường thực thi được chỉ có hạng 3. Ba đường còn lại được phủ bởi `tcl1`, `tcl2` dưới đây.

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

**b) Đồ thị dòng điều khiển (CFG)**

```mermaid
flowchart TD
    S((start)) --> n1{1}
    n1 -->|"Đ: không tìm thấy (404)"| E(((end)))
    n1 -->|S| n2{2}
    n2 -->|Đ| n3[3]
    n2 -->|S| n4{4}
    n3 -->|"400 không còn hoạt động"| E
    n4 -->|"Đ: ZodError (400 fields)"| E
    n4 -->|S| n5{5}
    n5 -->|"Đ: 400 file không tồn tại"| E
    n5 -->|S| n6[6]
    n6 --> n7{7}
    n7 -->|"Đ: 400 đích không hợp lệ"| E
    n7 -->|S| n8{8}
    n8 -->|"Đ: 400 còn chức vụ quản lý"| E
    n8 -->|S| n912["9-12"]
    n912 --> n13{13}
    n13 -->|"Đ: còn assignment"| n1415["14,15"]
    n13 -->|S| n1619["16-19"]
    n1415 --> n13
    n1619 --> E
```

Danh sách cạnh: `start→1, 1→end (Đ), 1→2 (S), 2→3 (Đ), 2→4 (S), 3→end, 4→end (Đ), 4→5 (S), 5→end (Đ), 5→6 (S), 6→7, 7→end (Đ), 7→8 (S), 8→end (Đ), 8→9-12 (S), 9-12→13, 13→14,15 (Đ), 13→16-19 (S), 14,15→13, 16-19→end`.

**c) Độ phức tạp cyclomatic V(G)**

- N = 12 đỉnh (`1, 2, 3, 4, 5, 6, 7, 8, 9-12, 13, 14-15, 16-19`) + end = **13**; E = **19** (bỏ `start→1`).
- Cách 1: `V(G) = E − N + 2 = 19 − 13 + 2 = 8`.
- Cách 2: điểm quyết định {1, 2, 4, 5, 7, 8, 13} = 7 ⇒ `V(G) = 7 + 1 = 8` ✓.

**d) Tập đường cơ sở**

1. **P1:** 1, 2, 4, 5, 6, 7, 8, 9-12, 13, 14-15, 13, 16-19 *(gốc: vòng lặp chạy 1 lần)*
2. **P2:** 1, 2, 4, 5, 6, 7, 8, 9-12, 13, 16-19 *(lật 13 ở lần xét đầu: vòng lặp 0 lần)*
3. **P3:** 1 → end *(lật 1)*
4. **P4:** 1, 2, 3 *(lật 2)*
5. **P5:** 1, 2, 4 → end *(lật 4)*
6. **P6:** 1, 2, 4, 5 → end *(lật 5)*
7. **P7:** 1, 2, 4, 5, 6, 7 → end *(lật 7)*
8. **P8:** 1, 2, 4, 5, 6, 7, 8 → end *(lật 8)*

**e) Bảng điểm quyết định (C2)**

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 1 | `getById(id)` ném lỗi (đơn vị không tồn tại) | WB_UC1.12_03 | WB_UC1.12_01 |
| 2 | `unit.status !== "active"` | WB_UC1.12_04 | WB_UC1.12_01 |
| 4 | body không hợp lệ theo `mergeOrgUnitSchema` | WB_UC1.12_05 | WB_UC1.12_01 |
| 5 | `assertFileExists(...)` ném lỗi | WB_UC1.12_06 | WB_UC1.12_01 |
| 7 | `assertValidTargetUnit(...)` ném lỗi | WB_UC1.12_07, WB_UC1.12_09 | WB_UC1.12_01 |
| 8 | `assertNoManagers([id], ...)` ném lỗi | WB_UC1.12_08 | WB_UC1.12_01 |
| 13 | còn phần tử `assignment` trong `openAssignments` | WB_UC1.12_01 | WB_UC1.12_01, WB_UC1.12_02 |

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

- C1: 9 ca đi qua 19/19 câu lệnh ⇒ **C1 = 19/19 = 100%**.
- C2: 7 điểm quyết định × 2 = 14 nhánh, phủ đủ 14 ⇒ **C2 = 14/14 = 100%**.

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

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.38: BỔ NHIỆM VÀ ĐIỀU CHUYỂN NHÂN SỰ CHO ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Đơn vị kiểm thử:* `apps/backend/src/modules/assignments/assignment.service.ts` – hàm `appoint()` (dòng 175–241), kèm hàm phụ `getActiveOrgUnit()` (dòng 24–37, viết thẳng vào), `getEmployeeOrThrow()` (dòng 39–43), `assertStartedOnNotPast()` (dòng 18–22), `listActiveAssignmentsByEmployee()` (dòng 46–64), `syncEmployeeAssignmentState()` (dòng 66–94); được gọi bởi `POST /api/org-units/:id/assignments` (route kiểm tra `createAssignmentSchema` trước)

**a) Mã nguồn và đánh số câu lệnh**

```ts
export async function appoint(orgUnitId: string, data: CreateAssignmentInput, userId?: string) {
  const [unit] = await db.select().from(orgUnits).where(eq(orgUnits.id, orgUnitId)); // 1
  if (!unit)                                                                  // 2
    throw new NotFoundError("Không tìm thấy đơn vị tổ chức");                 // 3
  if (unit.status !== "active")                                               // 4
    throw new BadRequestError("Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm"); // 5
  const employee = await getEmployeeOrThrow(data.employeeId);                 // 6
  assertStartedOnNotPast(data.startedOn);                                     // 7
  if (employee.workStatus === "terminated")                                   // 8
    throw new BadRequestError("Nhân sự đã thôi việc, không thể bổ nhiệm");    // 9
  if (!(ASSIGNABLE_CONTRACT_STATUSES as readonly string[]).includes(employee.contractStatus)) // 10
    throw new BadRequestError(
      "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"); // 11
  const activeAssignments = await listActiveAssignmentsByEmployee(data.employeeId); // 12
  if (activeAssignments.some((a) => a.orgUnitId === orgUnitId))               // 13
    throw new BadRequestError("Nhân sự đã được bổ nhiệm tại đơn vị này");     // 14
  if (data.sourceOrgUnitId) {                                                 // 15
    if (!activeAssignments.some((a) => a.orgUnitId === data.sourceOrgUnitId)) // 16
      throw new BadRequestError("Nhân sự không đang công tác tại đơn vị nguồn đã chọn"); // 17
  } else if (employee.workStatus !== "pending" || activeAssignments.length > 0) // 18
    throw new BadRequestError(
      "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"); // 19
  const positionTitle =
    data.positionTitle && data.positionTitle !== NO_POSITION_TITLE            // 20
      ? data.positionTitle                                                    // 21
      : null;                                                                 // 22
  return db.transaction(async (tx) => {
    if (data.sourceOrgUnitId)                                                 // 23
      await tx.update(employeeAssignments).set({ endedOn: data.startedOn })
        .where(and(employeeId, eq(orgUnitId, data.sourceOrgUnitId), APPOINT, isNull(endedOn))); // 24
    const [assignment] = await tx.insert(employeeAssignments)
      .values({ employeeId: data.employeeId, orgUnitId, positionTitle, eventType: "APPOINT",
                startedOn: data.startedOn, createdByUserId: userId }).returning(); // 25
    await syncEmployeeAssignmentState(tx, data.employeeId, { orgUnitId, positionTitle }); // 26
    return assignment;                                                        // 27
  });
}
```

*Ghi chú:* `ASSIGNABLE_CONTRACT_STATUSES = ["valid", "renewal_wait"]`; `NO_POSITION_TITLE = "Không chức vụ"`.

**b) Đồ thị dòng điều khiển (CFG)**

```mermaid
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|Đ| n3[3]
    n2 -->|S| n4{4}
    n3 -->|"404 không tìm thấy đơn vị"| E(((end)))
    n4 -->|Đ| n5[5]
    n4 -->|S| n6{6}
    n5 -->|"400 đơn vị không hoạt động"| E
    n6 -->|"Đ: 404 không tìm thấy nhân sự"| E
    n6 -->|S| n7{7}
    n7 -->|"Đ: 400 ngày trong quá khứ"| E
    n7 -->|S| n8{8}
    n8 -->|Đ| n9[9]
    n8 -->|S| n10{10}
    n9 -->|"400 đã thôi việc"| E
    n10 -->|Đ| n11[11]
    n10 -->|S| n12[12]
    n11 -->|"400 hợp đồng không hợp lệ"| E
    n12 --> n13{13}
    n13 -->|Đ| n14[14]
    n13 -->|S| n15{15}
    n14 -->|"400 đã bổ nhiệm tại đơn vị"| E
    n15 -->|"Đ: điều chuyển"| n16{16}
    n15 -->|S| n18{18}
    n16 -->|Đ| n17[17]
    n16 -->|S| n20{20}
    n17 -->|"400 sai đơn vị nguồn"| E
    n18 -->|Đ| n19[19]
    n18 -->|S| n20
    n19 -->|"400 phải chọn điều chuyển"| E
    n20 -->|Đ| n21[21]
    n20 -->|S| n22[22]
    n21 --> n23{23}
    n22 --> n23
    n23 -->|Đ| n24[24]
    n23 -->|S| n2527["25-27"]
    n24 --> n2527
    n2527 --> E
```

Danh sách cạnh: `start→1, 1→2, 2→3 (Đ), 2→4 (S), 3→end, 4→5 (Đ), 4→6 (S), 5→end, 6→end (Đ), 6→7 (S), 7→end (Đ), 7→8 (S), 8→9 (Đ), 8→10 (S), 9→end, 10→11 (Đ), 10→12 (S), 11→end, 12→13, 13→14 (Đ), 13→15 (S), 14→end, 15→16 (Đ), 15→18 (S), 16→17 (Đ), 16→20 (S), 17→end, 18→19 (Đ), 18→20 (S), 19→end, 20→21 (Đ), 20→22 (S), 21→23, 22→23, 23→24 (Đ), 23→25-27 (S), 24→25-27, 25-27→end`.

**c) Độ phức tạp cyclomatic V(G)**

- N = 25 đỉnh (`1, 2, …, 24, 25-27`) + end = **26**; E = **37** (bỏ `start→1`).
- Cách 1: `V(G) = E − N + 2 = 37 − 26 + 2 = 13`.
- Cách 2: điểm quyết định {2, 4, 6, 7, 8, 10, 13, 15, 16, 18, 20, 23} = 12 ⇒ `V(G) = 12 + 1 = 13` ✓.

**d) Tập đường cơ sở**

Quyết định 23 kiểm tra **cùng điều kiện** với 15 (`data.sourceOrgUnitId`) nên đường thứ 13 (lật riêng 23) **không thực thi được**:

1. **P1:** 1, 2, 4, 6, 7, 8, 10, 12, 13, 15, 16, 20, 21, 23, 24, 25-27 *(gốc: điều chuyển, có chức vụ)*
2. **P2:** 1, 2, 4, 6, 7, 8, 10, 12, 13, 15, 18, 20, 22, 23, 25-27 *(lật 15 ⇒ 23 S; và 20 S)*
3. **P3:** 1, 2, 3 *(lật 2)*
4. **P4:** 1, 2, 4, 5 *(lật 4)*
5. **P5:** 1, 2, 4, 6 → end *(lật 6)*
6. **P6:** 1, 2, 4, 6, 7 → end *(lật 7)*
7. **P7:** 1, 2, 4, 6, 7, 8, 9 *(lật 8)*
8. **P8:** 1, 2, 4, 6, 7, 8, 10, 11 *(lật 10)*
9. **P9:** 1, 2, 4, 6, 7, 8, 10, 12, 13, 14 *(lật 13)*
10. **P10:** 1, 2, 4, 6, 7, 8, 10, 12, 13, 15, 16, 17 *(lật 16)*
11. **P11:** 1, 2, 4, 6, 7, 8, 10, 12, 13, 15, 18, 19 *(lật 18, trên P2)*
12. **P12:** 1, 2, 4, 6, 7, 8, 10, 12, 13, 15, 16, 20, 22, 23, 24, 25-27 *(lật 20)*
13. **P13:** 1, 2, 4, 6, 7, 8, 10, 12, 13, 15, 16, 20, 21, 23, 25-27 *(lật 23) — **không thực thi được***

**e) Bảng điểm quyết định (C2)**

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 2 | `!unit` | WB_UC1.38_03 | WB_UC1.38_01 |
| 4 | `unit.status !== "active"` | WB_UC1.38_04 | WB_UC1.38_01 |
| 6 | `getEmployeeOrThrow(...)` ném lỗi | WB_UC1.38_05 | WB_UC1.38_01 |
| 7 | `assertStartedOnNotPast(...)` ném lỗi | WB_UC1.38_06 | WB_UC1.38_01 |
| 8 | `employee.workStatus === "terminated"` | WB_UC1.38_07 | WB_UC1.38_01 |
| 10 | `contractStatus` ∉ {`valid`, `renewal_wait`} | WB_UC1.38_08 | WB_UC1.38_01 |
| 13 | đã có bổ nhiệm mở tại `orgUnitId` | WB_UC1.38_09 | WB_UC1.38_01 |
| 15 | `data.sourceOrgUnitId` (điều chuyển) | WB_UC1.38_01 | WB_UC1.38_02 |
| 16 | không có bổ nhiệm mở tại đơn vị nguồn | WB_UC1.38_10 | WB_UC1.38_01 |
| 18 | `employee.workStatus !== "pending" \|\| activeAssignments.length > 0` | WB_UC1.38_11 | WB_UC1.38_02 |
| 20 | `data.positionTitle && data.positionTitle !== NO_POSITION_TITLE` | WB_UC1.38_01 | WB_UC1.38_02 |
| 23 | `data.sourceOrgUnitId` (trong giao dịch) | WB_UC1.38_01 | WB_UC1.38_02 |

*C3 – điều kiện con:*

| Điểm quyết định | Điều kiện con | Đúng | Sai |
|---|---|---|---|
| 18 | a: `employee.workStatus !== "pending"` | WB_UC1.38_11 | WB_UC1.38_02, WB_UC1.38_14 |
| 18 | b: `activeAssignments.length > 0` (chỉ xét khi a S) | WB_UC1.38_14 | WB_UC1.38_02 |
| 20 | c: `data.positionTitle` (có giá trị) | WB_UC1.38_01, WB_UC1.38_02 | WB_UC1.38_12 |
| 20 | d: `data.positionTitle !== "Không chức vụ"` (chỉ xét khi c Đ) | WB_UC1.38_01 | WB_UC1.38_02 |

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

Đơn vị đích mặc định: "Khoa Công nghệ thông tin" (CNTT, đang hoạt động). Ngày hiện tại `2026-10-09`.

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.38_01** | P1 | `orgUnitId` = CNTT; `{ employeeId: <Trần Văn Hùng, CB2026005>, sourceOrgUnitId: <Khoa Kinh tế>, positionTitle: "Phó trưởng khoa", startedOn: "2026-10-09" }`<br>Tiền đề: `CB2026005` `working`, HĐ `valid`, có bổ nhiệm mở tại Khoa Kinh tế | 200; bản ghi mới `orgUnitId` = CNTT, `positionTitle = "Phó trưởng khoa"`; bổ nhiệm ở Khoa Kinh tế `endedOn = "2026-10-09"`, vẫn `eventType = "APPOINT"`; nhân sự `currentOrgUnitId` = CNTT, `currentPositionTitle = "Phó trưởng khoa"`, `workStatus = "working"` | Đúng như mong đợi | Đạt |
| **WB_UC1.38_02** | P2 | `orgUnitId` = CNTT; `{ employeeId: <Nguyễn Văn An, CB2026001>, positionTitle: "Không chức vụ", startedOn: "2026-10-09" }`<br>Tiền đề: `CB2026001` `pending`, HĐ `valid`, không có bổ nhiệm mở | 200; `data.positionTitle = null`; nhân sự `working`, `currentOrgUnitId` = CNTT | Đúng như mong đợi | Đạt |
| **WB_UC1.38_03** | P3 | `orgUnitId` = `"00000000-0000-0000-0000-000000000000"`; `{ employeeId: <CB2026001>, startedOn: "2026-10-09" }` | 404 "Không tìm thấy đơn vị tổ chức" | Đúng như mong đợi | Đạt |
| **WB_UC1.38_04** | P4 | `orgUnitId` = "Trung tâm Tin học" (`dissolved`), lần 2 "Phòng Quản trị" (`merged`); `{ employeeId: <CB2026001>, startedOn: "2026-10-09" }` | 400 "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" | Đúng như mong đợi | Đạt |
| **WB_UC1.38_05** | P5 | `orgUnitId` = CNTT; `{ employeeId: "00000000-0000-0000-0000-000000000000", startedOn: "2026-10-09" }` | 404 "Không tìm thấy nhân sự" | Đúng như mong đợi | Đạt |
| **WB_UC1.38_06** | P6 | Gọi trực tiếp `appoint(<CNTT>, { employeeId: <Phạm Thị Dung, CB2026004>, startedOn: "2026-10-08" })` (bỏ qua middleware) | Ném `BadRequestError` 400 "Ngày bắt đầu không được ở trong quá khứ"; không ghi dữ liệu | Đúng như mong đợi | Đạt |
| **WB_UC1.38_07** | P7 | `orgUnitId` = CNTT; `{ employeeId: <CB2026009>, startedOn: "2026-10-09" }`<br>Tiền đề: `CB2026009` `workStatus = "terminated"`, `contractStatus = "none"` | 400 "Nhân sự đã thôi việc, không thể bổ nhiệm" (câu 8 xét trước câu 10) | Đúng như mong đợi | Đạt |
| **WB_UC1.38_08** | P8 | `orgUnitId` = CNTT; `{ employeeId: <CB2026007>, startedOn: "2026-10-09" }`<br>Tiền đề: `CB2026007` `pending`, `contractStatus = "none"` | 400 "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm" | Đúng như mong đợi | Đạt |
| **WB_UC1.38_09** | P9 | `orgUnitId` = CNTT; `{ employeeId: <CB2026001>, startedOn: "2026-10-09" }`<br>Tiền đề: `CB2026001` đã có bổ nhiệm mở tại CNTT | 400 "Nhân sự đã được bổ nhiệm tại đơn vị này" | Đúng như mong đợi | Đạt |
| **WB_UC1.38_10** | P10 | `orgUnitId` = CNTT; `{ employeeId: <CB2026005>, sourceOrgUnitId: <Phòng Đào tạo>, startedOn: "2026-10-09" }`<br>Tiền đề: `CB2026005` chỉ đang công tác tại Khoa Kinh tế | 400 "Nhân sự không đang công tác tại đơn vị nguồn đã chọn" | Đúng như mong đợi | Đạt |
| **WB_UC1.38_11** | P11 | `orgUnitId` = CNTT; `{ employeeId: <CB2026005>, startedOn: "2026-10-09" }` (không có `sourceOrgUnitId`)<br>Tiền đề: `CB2026005` `working` tại Khoa Kinh tế | 400 "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" | Đúng như mong đợi | Đạt |
| **WB_UC1.38_12** | P12 | Như WB_UC1.38_01 nhưng **không gửi** `positionTitle` | 200; bổ nhiệm mới `positionTitle = null`; bổ nhiệm cũ được đóng; nhân sự `currentPositionTitle = null`, `working` | Đúng như mong đợi | Đạt |
| **WB_UC1.38_13** | P13 | — | — | — | **Không thực thi được** (15 Đ và 23 S mâu thuẫn) |
| **WB_UC1.38_14** | 1, 2, 4, 6, 7, 8, 10, 12, 13, 15, 18, 19 *(ca bổ sung cho C3)* | `orgUnitId` = CNTT; `{ employeeId: <CB2026010>, startedOn: "2026-10-09" }`<br>Tiền đề (sửa CSDL trực tiếp): `CB2026010` `workStatus = "pending"` nhưng vẫn còn bổ nhiệm mở tại Khoa Kinh tế | 400 "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" (a S, b Đ) | Đúng như mong đợi | Đạt |
**g) Độ bao phủ**

- C1: WB_UC1.38_01…12 đi qua 27/27 câu lệnh ⇒ **C1 = 27/27 = 100%**.
- C2: 12 điểm quyết định × 2 = 24 nhánh, phủ đủ 24 ⇒ **C2 = 24/24 = 100%**. C3: 4 điều kiện con × 2 = 8 giá trị, cần thêm WB_UC1.38_14 ⇒ **C3 = 8/8 = 100%**.

---

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.39: BÃI NHIỆM NHÂN SỰ KHỎI ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Đơn vị kiểm thử:* `apps/backend/src/modules/assignments/assignment.service.ts` – hàm `dismissAssignment()` (dòng 247–289), kèm `getActiveOrgUnit()` (dòng 24–37) và `syncEmployeeAssignmentState()` (dòng 66–94) viết thẳng vào; được gọi bởi `POST /api/org-units/:id/assignments/:assignmentId/end` (`org-units.routes.ts`, trả về bản ghi bổ nhiệm) và `DELETE /api/org-units/:id/assignments/:assignmentId` (`assignments.routes.ts`, qua `dismiss()` dòng 291–294, chỉ trả `{ id }`)

**a) Mã nguồn và đánh số câu lệnh**

```ts
export async function dismissAssignment(orgUnitId: string, assignmentId: string, userId?: string) {
  const [unit] = await db.select().from(orgUnits).where(eq(orgUnits.id, orgUnitId)); // 1
  if (!unit)                                                                  // 2
    throw new NotFoundError("Không tìm thấy đơn vị tổ chức");                 // 3
  if (unit.status !== "active")                                               // 4
    throw new BadRequestError("Đơn vị này không còn hoạt động, không thể tiếp tục bãi nhiệm"); // 5
  const [assignment] = await db.select().from(employeeAssignments)
    .where(and(eq(employeeAssignments.id, assignmentId), eq(employeeAssignments.orgUnitId, orgUnitId))); // 6
  if (!assignment || assignment.eventType !== "APPOINT")                      // 7
    throw new NotFoundError("Không tìm thấy bổ nhiệm");                       // 8
  if (assignment.endedOn)                                                     // 9
    throw new BadRequestError("Bổ nhiệm này đã kết thúc");                    // 10
  const today = getTodayDateString();                                         // 11
  return db.transaction(async (tx) => {
    const [updatedAssignment] = await tx.update(employeeAssignments)
      .set({ endedOn: today }).where(eq(employeeAssignments.id, assignmentId)).returning(); // 12
    await tx.insert(employeeAssignments).values({ employeeId: assignment.employeeId, orgUnitId,
      positionTitle: assignment.positionTitle, eventType: "DISMISS", startedOn: today, endedOn: today,
      createdByUserId: userId });                                             // 13
    const [nextAssignment] = await listActiveAssignmentsByEmployee(assignment.employeeId, tx); // 14
    if (nextAssignment)                                                       // 15
      await tx.update(employees).set({ currentOrgUnitId: nextAssignment.orgUnitId,
        currentPositionTitle: nextAssignment.positionTitle ?? null, workStatus: "working",
        updatedAt: new Date() }).where(eq(employees.id, employeeId));         // 16
    else
      await tx.update(employees).set({ currentOrgUnitId: null, currentPositionTitle: null,
        workStatus: "pending", updatedAt: new Date() }).where(eq(employees.id, employeeId)); // 17
    return updatedAssignment;                                                 // 18
  });
}
```

**b) Đồ thị dòng điều khiển (CFG)**

```mermaid
flowchart TD
    S((start)) --> n1[1]
    n1 --> n2{2}
    n2 -->|Đ| n3[3]
    n2 -->|S| n4{4}
    n3 -->|"404 không tìm thấy đơn vị"| E(((end)))
    n4 -->|Đ| n5[5]
    n4 -->|S| n6[6]
    n5 -->|"400 đơn vị không hoạt động"| E
    n6 --> n7{7}
    n7 -->|Đ| n8[8]
    n7 -->|S| n9{9}
    n8 -->|"404 không tìm thấy bổ nhiệm"| E
    n9 -->|Đ| n10[10]
    n9 -->|S| n1114["11-14"]
    n10 -->|"400 đã kết thúc"| E
    n1114 --> n15{15}
    n15 -->|"Đ: còn bổ nhiệm khác"| n16[16]
    n15 -->|S| n17[17]
    n16 --> n18[18]
    n17 --> n18
    n18 --> E
```

Danh sách cạnh: `start→1, 1→2, 2→3 (Đ), 2→4 (S), 3→end, 4→5 (Đ), 4→6 (S), 5→end, 6→7, 7→8 (Đ), 7→9 (S), 8→end, 9→10 (Đ), 9→11-14 (S), 10→end, 11-14→15, 15→16 (Đ), 15→17 (S), 16→18, 17→18, 18→end`.

**c) Độ phức tạp cyclomatic V(G)**

- N = 15 đỉnh (`1, …, 10, 11-14, 15, 16, 17, 18`) + end = **16**; E = **20** (bỏ `start→1`).
- Cách 1: `V(G) = E − N + 2 = 20 − 16 + 2 = 6`.
- Cách 2: điểm quyết định {2, 4, 7, 9, 15} = 5 ⇒ `V(G) = 5 + 1 = 6` ✓.

**d) Tập đường cơ sở**

1. **P1:** 1, 2, 4, 6, 7, 9, 11-14, 15, 17, 18 *(gốc: bãi nhiệm, không còn bổ nhiệm khác)*
2. **P2:** 1, 2, 4, 6, 7, 9, 11-14, 15, 16, 18 *(lật 15)*
3. **P3:** 1, 2, 3 *(lật 2)*
4. **P4:** 1, 2, 4, 5 *(lật 4)*
5. **P5:** 1, 2, 4, 6, 7, 8 *(lật 7)*
6. **P6:** 1, 2, 4, 6, 7, 9, 10 *(lật 9)*

**e) Bảng điểm quyết định (C2)**

| Điểm quyết định | Điều kiện tương ứng | Đúng | Sai |
|---|---|---|---|
| 2 | `!unit` | WB_UC1.39_03 | WB_UC1.39_01 |
| 4 | `unit.status !== "active"` | WB_UC1.39_04 | WB_UC1.39_01 |
| 7 | `!assignment \|\| assignment.eventType !== "APPOINT"` | WB_UC1.39_05 | WB_UC1.39_01 |
| 9 | `assignment.endedOn` (đã kết thúc) | WB_UC1.39_06 | WB_UC1.39_01 |
| 15 | `nextAssignment` (còn bổ nhiệm mở khác) | WB_UC1.39_02 | WB_UC1.39_01 |

*C3 – điều kiện con:*

| Điểm quyết định | Điều kiện con | Đúng | Sai |
|---|---|---|---|
| 7 | a: `!assignment` | WB_UC1.39_05 | WB_UC1.39_01, WB_UC1.39_07 |
| 7 | b: `assignment.eventType !== "APPOINT"` (chỉ xét khi a S) | WB_UC1.39_07 | WB_UC1.39_01 |

**f) Bảng ca kiểm thử (đường đi và dữ liệu)**

Ngày hiện tại `2026-10-09`; đơn vị mặc định "Khoa Công nghệ thông tin" (CNTT, đang hoạt động).

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_UC1.39_01** | P1 | `orgUnitId` = CNTT; `assignmentId` = bổ nhiệm mở của "Lê Thị Hoa" (`CB2026006`, "Trưởng khoa")<br>Tiền đề: `CB2026006` không còn bổ nhiệm mở nào khác | 200; bản ghi `APPOINT` có `endedOn = "2026-10-09"` (vẫn `eventType = "APPOINT"`); thêm bản ghi `DISMISS` (`startedOn = endedOn = "2026-10-09"`, `positionTitle = "Trưởng khoa"`); nhân sự `workStatus = "pending"`, `currentOrgUnitId = null`, `currentPositionTitle = null` | Đúng như mong đợi | Đạt |
| **WB_UC1.39_02** | P2 | `orgUnitId` = CNTT; `assignmentId` = bổ nhiệm "Giảng viên" của "Nguyễn Văn An" (`CB2026001`)<br>Tiền đề (tạo trực tiếp trong CSDL): `CB2026001` kiêm nhiệm, còn bổ nhiệm mở "Chuyên viên" tại "Trung tâm Thông tin – Thư viện" | 200; bổ nhiệm tại CNTT được đóng, có bản ghi `DISMISS`; nhân sự vẫn `working`, `currentOrgUnitId` = Trung tâm Thông tin – Thư viện, `currentPositionTitle = "Chuyên viên"` | Đúng như mong đợi | Đạt |
| **WB_UC1.39_03** | P3 | `orgUnitId` = `"00000000-0000-0000-0000-000000000000"`; `assignmentId` bất kỳ (UUID) | 404 "Không tìm thấy đơn vị tổ chức" | Đúng như mong đợi | Đạt |
| **WB_UC1.39_04** | P4 | `orgUnitId` = "Trung tâm Tin học" (`dissolved`), lần 2 "Phòng Quản trị" (`merged`); `assignmentId` = bổ nhiệm tạo trước khi đơn vị bị đổi trạng thái | 400 "Đơn vị này không còn hoạt động, không thể tiếp tục bãi nhiệm" | Đúng như mong đợi | Đạt |
| **WB_UC1.39_05** | P5 | `orgUnitId` = CNTT; `assignmentId` = `"00000000-0000-0000-0000-000000000000"` | 404 "Không tìm thấy bổ nhiệm" (a Đ) | Đúng như mong đợi | Đạt |
| **WB_UC1.39_06** | P6 | `orgUnitId` = CNTT; `assignmentId` = bổ nhiệm `APPOINT` của `CB2026006` đã bãi nhiệm ở WB_UC1.39_01 (`endedOn = "2026-10-09"`) | 400 "Bổ nhiệm này đã kết thúc"; không ghi thêm bản ghi `DISMISS` | Đúng như mong đợi | Đạt |
| **WB_UC1.39_07** | 1, 2, 4, 6, 7, 8 *(ca bổ sung cho C3)* | `orgUnitId` = CNTT; `assignmentId` = id bản ghi `DISMISS` sinh ra ở WB_UC1.39_01 | 404 "Không tìm thấy bổ nhiệm" (a S, b Đ) | Đúng như mong đợi | Đạt |
**g) Độ bao phủ**

- C1: WB_UC1.39_01…06 đi qua 18/18 câu lệnh ⇒ **C1 = 18/18 = 100%**.
- C2: 5 điểm quyết định × 2 = 10 nhánh, phủ đủ 10 ⇒ **C2 = 10/10 = 100%**. C3 (đỉnh 7): 2 điều kiện con × 2 = 4 giá trị, cần thêm WB_UC1.39_07 ⇒ **C3 = 4/4 = 100%**.

---

**Tổng hợp kiểm thử hộp trắng – Nguyễn Hải Ninh (2351170609)**

| Use Case | Hàm | V(G) | Số ca | C1 | C2 |
|---|---|---|---|---|---|
| 1.8 Tạo mới đơn vị tổ chức nhân sự | `create()` (+ `getById`) | 7 | 7 | 15/15 = 100% | 12/12 = 100% |
| 1.10 Giải thể đơn vị tổ chức nhân sự | `dissolve()`; hàm phụ `assertValidTargetUnit()` (V(G) = 5), `collectDescendantIds()` (V(G) = 4) | 13 | 14 + 6 + 7 vòng lặp = 27 (tcl0 không thực thi được) | 28/28 = 100% | 24/24 = 100% (C3 8/8) |
| 1.12 Sáp nhập đơn vị tổ chức nhân sự | `merge()` | 8 | 9 + 7 vòng lặp = 16 | 19/19 = 100% | 14/14 = 100% |
| 1.38 Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự | `appoint()` (+ `getActiveOrgUnit`) | 13 | 14 (1 đường không thực thi được) | 27/27 = 100% | 24/24 = 100% (C3 8/8) |
| 1.39 Bãi nhiệm nhân sự khỏi đơn vị tổ chức nhân sự | `dismissAssignment()` (+ `getActiveOrgUnit`, `syncEmployeeAssignmentState`) | 6 | 7 | 18/18 = 100% | 10/10 = 100% (C3 4/4) |
| **Tổng** | | **47** | **71** (69 ca thực thi được, 2 không thực thi được) | | |

*Kết quả thực thi* (vitest, 09/10/2026): **69/69 ca đạt**.
