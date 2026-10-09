**Nguyễn Hải Ninh – 2351170609**

**Phân hệ: Cơ cấu Tổ chức, Bổ nhiệm & Bãi nhiệm**

**Kiểm thử hộp trắng (White-box testing)**

*Phương pháp:* Kiểm thử dòng điều khiển trên hàm xử lý nghiệp vụ phía backend (Express + Drizzle, `apps/backend/src/modules`) của từng use case: đánh số câu lệnh, vẽ đồ thị dòng điều khiển (CFG), tính độ phức tạp cyclomatic V(G), chọn tập đường cơ sở, rồi thiết kế dữ liệu để đạt **C1** (bao phủ câu lệnh) và **C2** (bao phủ nhánh). **C3** (bao phủ điều kiện con) chỉ làm ở điểm quyết định có điều kiện phức hợp thật sự (`&&`, `||`). Hàm có vòng lặp được kiểm thử thêm theo 7 trường hợp số lần lặp.
*Quy ước đánh số:* mỗi lệnh truy vấn CSDL hoặc `await` là 1 câu lệnh. Kiểm tra Zod schema (`schema.parse(body)` trong service) là 1 điểm quyết định (Đ = dữ liệu không hợp lệ, ném `ZodError` → 400 kèm `fields`). Kiểm tra Zod do middleware `validate()` của route làm thì nằm ngoài đơn vị kiểm thử (đã kiểm ở phần hộp đen). Lời gọi hàm phụ chỉ gồm một `if … throw` (`getById`, `getEmployeeOrThrow`, `assertStartedOnNotPast`, `assertFileExists`, `assertNoManagers`, `assertValidTargetUnit`) được tính là **1 câu lệnh**, vẽ thành **1 đỉnh quyết định** (Đ = hàm phụ ném lỗi). Riêng `getActiveOrgUnit` (2 quyết định) và `syncEmployeeAssignmentState` (1 quyết định) được viết thẳng vào hàm chính. Callback của `filter/some/map` là biểu thức, không tách đỉnh. Các kiểm tra phòng vệ sau `INSERT/UPDATE … returning()` hoặc sau lần đọc lại bản ghi vừa ghi (ví dụ `if (!created) throw …`) không thể xảy ra nên được lược bỏ khỏi CFG, có ghi chú ở từng chỗ.
*Đếm V(G):* không tính đỉnh start (cùng cạnh start→1), có tính một đỉnh kết thúc ◉ duy nhất; mọi `throw`/`return` đều nối về ◉. V(G) và đường cơ sở là *nội dung ngoài slide* (theo Spillner-ch04, Graham-ch03, Pezze-ch12). Nếu có hai quyết định phụ thuộc nhau, một số đường cơ sở có thể **không thực thi được**; khi đó ghi rõ và chọn đường thay thế vẫn độc lập tuyến tính.
*Dữ liệu chung:* các route trả về HTTP 200 khi thành công, `{ error: "…" }` khi có lỗi nghiệp vụ, `{ error: "Dữ liệu không hợp lệ", fields: { … } }` khi lỗi Zod. Bộ quyết định mẫu **D** = `{ effectiveOn: "2026-06-01", decisionNo: "QD-01/2026", decisionOn: "2026-05-20", decisionFileId: <id file "QD_2026.pdf" đã tải lên> }` (giống `decisionBody()` trong `org-units.test.ts`). Với UC 1.38, 1.39 giả sử ngày hiện tại là **`2026-10-09`**.
*Thực thi tự động:* mọi ca thực thi được đều đã cài thành test trong `apps/backend/src/test/whitebox/ninh.whitebox.test.ts` (vitest + supertest, mỗi ca một `it("WB_UC1.N_xx – …")`, ca vòng lặp đặt tên theo ID `tcl…`), chạy trên CSDL riêng `hrms_wb_ninh` (đã `db:push` + `seed`). Mỗi ca tự tạo dữ liệu tiền đề (đơn vị mới có mã tiền tố `WBN-`, tên giữ như cột Đầu vào; nhân sự tên `WBN Emp …`; file quyết định được chèn thẳng vào bảng `files`) và dọn sạch sau khi chạy. Cột "Đầu ra thực tế" ghi kết quả của lần chạy ngày 09/10/2026; "Bộ test có sẵn" là các file `*.test.ts` của module.

---

**1.8. Use Case: Tạo mới đơn vị tổ chức nhân sự**

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.8: TẠO MỚI ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Phụ trách: Nguyễn Hải Ninh (2351170609)*

*Đơn vị kiểm thử:* `apps/backend/src/modules/org-units/org-unit.service.ts` – hàm `create()` (dòng 163–216), kèm hàm phụ `getById()` (dòng 79–83); được gọi bởi `POST /api/org-units` (`org-units.routes.ts`), route đã kiểm tra `createOrgUnitSchema` trước khi vào hàm

**a) Mã nguồn và đánh số câu lệnh**

```ts
export async function create(data: CreateOrgUnitInput, createdByUserId?: string) {
  if (data.parentId) {                                                        // 1  (dòng 164)
    const parent = await getById(data.parentId);                              // 2  (dòng 165) – ném NotFoundError("Không tìm thấy đơn vị tổ chức")
    if (parent.status !== "active")                                           // 3  (dòng 166)
      throw new BadRequestError(
        "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập.");  // 4  (dòng 167–169)
    if (parent.isLeafConfirmed)                                               // 5  (dòng 171)
      throw new BadRequestError(
        "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con."); // 6  (dòng 172–174)
  }
  const existing = await db.select({ id: orgUnits.id }).from(orgUnits)
    .where(eq(orgUnits.unitCode, data.unitCode)).limit(1);                     // 7  (dòng 178–182)
  if (existing.length > 0)                                                    // 8  (dòng 184)
    throw new ConflictError("Mã đơn vị đã tồn tại. Vui lòng nhập mã khác.");  // 9  (dòng 185)
  const [campus] = await db.select({ id: campuses.id }).from(campuses).limit(1); // 10 (dòng 189)
  if (!campus)                                                                // 11 (dòng 190)
    throw new BadRequestError(
      "Không tìm thấy cơ sở — vui lòng kiểm tra dữ liệu hệ thống");           // 12 (dòng 191)
  return db.transaction(async (tx) => {
    const [created] = await tx.insert(orgUnits)
      .values({ ...data, foundedOn: data.foundedOn || null, campusId: campus.id,
                email: data.email || null }).returning();                     // 13 (dòng 194–202)
    // if (!created) throw new BadRequestError("Không thể tạo đơn vị tổ chức");  ← phòng vệ, lược bỏ (dòng 204)
    await tx.insert(orgUnitStatusEvents).values({ orgUnitId: created.id, eventType: "CREATE",
      effectiveOn: created.foundedOn ?? getTodayDateString(), reason: "THANH_LAP", createdByUserId }); // 14 (dòng 206–212)
    return created;                                                           // 15 (dòng 214)
  });
}
```

*Ghi chú:* `getById` (dòng 80–81) chỉ gồm `select` + `if (!item) throw new NotFoundError("Không tìm thấy đơn vị tổ chức")` nên câu 2 là một đỉnh quyết định. Thiếu Tên/Mã/Loại đơn vị bị middleware chặn trước (400, `fields.unitCode` = "Mã đơn vị không được để trống", …), không vào hàm.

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

**c) Độ phức tạp cyclomatic V(G)** *(nội dung ngoài slide)*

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
| **WB_UC1.8_01** | P1 | `{ parentId: <id Khoa Công nghệ thông tin>, unitCode: "BM-HTTT", unitName: "Bộ môn Hệ thống thông tin", unitType: "BO_MON", foundedOn: "2026-09-01", email: "httt@tlu.edu.vn" }`<br>Tiền đề: "Khoa Công nghệ thông tin" (`CNTT`) đang hoạt động, không phải đơn vị nút; chưa có mã `BM-HTTT`; có cơ sở "Cơ sở Hà Nội" | 200; `data.status = "active"`, `data.parentId` = id CNTT; có 1 sự kiện `CREATE` với `effectiveOn = "2026-09-01"`, `reason = "THANH_LAP"` | 200; `status = "active"`, `parentId` = id CNTT; 1 sự kiện `CREATE`, `effectiveOn = "2026-09-01"`, `reason = "THANH_LAP"` | `org-units.test.ts – TC_UC1.8_01`, `TC_UC1.8_02` và "child unit creation succeeds". `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.8_02** | P2 | `{ unitCode: "TT-DBCL", unitName: "Trung tâm Đảm bảo chất lượng", unitType: "TRUNG_TAM" }` (không có đơn vị cha) | 200; đơn vị gốc `parentId = null`, `status = "active"`; sự kiện `CREATE` có `effectiveOn` = ngày hiện tại (vì `foundedOn` trống) | 200; `parentId = null`, `status = "active"`; sự kiện `CREATE` có `effectiveOn = "2026-10-09"` | `org-units.test.ts` – "valid data creates org unit". `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.8_03** | P3 | `{ parentId: "00000000-0000-0000-0000-000000000000", unitCode: "BM-X", unitName: "Bộ môn X", unitType: "BO_MON" }` | 404 "Không tìm thấy đơn vị tổ chức"; không tạo đơn vị | 404 "Không tìm thấy đơn vị tổ chức"; không có đơn vị mã `BM-X` nào được tạo | **Bộ test có sẵn chưa phủ**. `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.8_04** | P4 | `{ parentId: <id Trung tâm Tin học>, unitCode: "TT-TH-01", unitName: "Tổ Hỗ trợ kỹ thuật", unitType: "PHONG" }`<br>Tiền đề: "Trung tâm Tin học" có `status = "dissolved"` (lần 2: "Phòng Quản trị" `merged`) | 400 "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập." | Cả 2 lần: 400 "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập." | `org-units.test.ts – TC_UC1.8_05` (2 lần đầu). `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.8_05** | P5 | `{ parentId: <id Phòng thí nghiệm Phần mềm>, unitCode: "NHOM-PM", unitName: "Nhóm Kiểm thử", unitType: "PHONG" }`<br>Tiền đề: "Phòng thí nghiệm Phần mềm" đang hoạt động, `isLeafConfirmed = true` | 400 "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." | 400 "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con." | `org-units.test.ts – TC_UC1.8_05` (lần 3). `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.8_06** | P6 | `{ unitCode: "CNTT", unitName: "Khoa CNTT 2", unitType: "KHOA" }`<br>Tiền đề: đã có đơn vị mã `CNTT` | 409 "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | 409 "Mã đơn vị đã tồn tại. Vui lòng nhập mã khác." | `org-units.test.ts – TC_UC1.8_04` và "duplicate unitCode → 409". `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.8_07** | P7 | `{ unitCode: "TRUONG", unitName: "Trường Đại học Thủy Lợi", unitType: "HOI_DONG" }`<br>Tiền đề: CSDL mới, bảng `campuses` rỗng (nên bảng `org_units` cũng rỗng) | 400 "Không tìm thấy cơ sở — vui lòng kiểm tra dữ liệu hệ thống" | 400 "Không tìm thấy cơ sở — vui lòng kiểm tra dữ liệu hệ thống" | **Bộ test có sẵn chưa phủ** (khó tạo trên CSDL dùng chung vì `beforeAll` luôn tạo cơ sở). Trong `ninh.whitebox.test.ts` (CSDL riêng) bảng `campuses` được thay tạm bằng bảng rỗng cùng cấu trúc (đổi tên bảng gốc, khôi phục ngay sau ca) – **Đạt** |

**g) Độ bao phủ**

- C1: 7 ca đi qua 15/15 câu lệnh ⇒ **C1 = 15/15 = 100%**.
- C2: 6 điểm quyết định × 2 = 12 nhánh, phủ đủ 12 (bảng e) ⇒ **C2 = 12/12 = 100%**.
- *Kết quả thực thi:* 7/7 ca đạt (vitest, ngày 09/10/2026).
- *Nhận xét:* bộ test có sẵn chưa phủ nhánh 2 Đ và 11 Đ ⇒ **C2 = 10/12 ≈ 83,3%**, C1 = 14/15 ≈ 93,3% (thiếu câu 12). Thứ tự kiểm tra trong mã (đơn vị cha → trùng mã → cơ sở) khớp với đặc tả: với đơn vị cha không hợp lệ, hàm báo lỗi ngay mà không xét mã đơn vị. Hàm không có vòng lặp.

---

**1.10. Use Case: Giải thể đơn vị tổ chức nhân sự**

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.10: GIẢI THỂ ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Phụ trách: Nguyễn Hải Ninh (2351170609)*

*Đơn vị kiểm thử:* `apps/backend/src/modules/org-units/org-unit.service.ts` – hàm `dissolve()` (dòng 260–337), kèm hàm phụ `assertValidTargetUnit()` (dòng 461–476), `collectDescendantIds()` (dòng 441–455), `assertFileExists()` (dòng 478–481), `assertNoManagers()` (dòng 483–502), `releaseEmployeesOnDissolve()` (dòng 509–560); được gọi bởi `POST /api/org-units/:id/dissolve` (route chỉ kiểm tra `id` là UUID, body được parse trong service)

**a) Mã nguồn và đánh số câu lệnh**

```ts
export async function dissolve(id: string, body: unknown, userId?: string) {
  const unit = await getById(id);                                             // 1  (dòng 261) – ném NotFoundError
  if (unit.status !== "active")                                               // 2  (dòng 262)
    throw new BadRequestError(INACTIVE_UNIT_MESSAGE);                         // 3  (dòng 262) "Đơn vị này không còn hoạt động"
  const raw = (body ?? {}) as { childAction?: unknown; newParentId?: unknown }; // 4 (dòng 264)
  const allUnits = await db.select({ id, parentId, status, isLeafConfirmed }).from(orgUnits); // 5 (dòng 265–272)
  const activeChildren = allUnits.filter((u) => u.parentId === id && u.status === "active"); // 6 (dòng 273)
  if (activeChildren.length > 0) {                                            // 7  (dòng 275)
    if (raw.childAction !== "dissolve_all" && raw.childAction !== "reassign") // 8  (dòng 276)
      throw new BadRequestError("Vui lòng chọn phương án xử lý các đơn vị trực thuộc."); // 9 (dòng 277)
    if (raw.childAction === "reassign") {                                     // 10 (dòng 279)
      if (!raw.newParentId)                                                   // 11 (dòng 280)
        throw new BadRequestError(
          "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."); // 12 (dòng 281–283)
      assertValidTargetUnit(allUnits, id, String(raw.newParentId), "Đơn vị quản lý mới"); // 13 (dòng 285) – có thể ném lỗi
    }
  }
  const data = dissolveOrgUnitSchema.parse(body);                             // 14 (dòng 289) – ZodError
  await assertFileExists(data.decisionFileId);                                // 15 (dòng 290) – "File quyết định không tồn tại"
  const dissolveSubtree = activeChildren.length > 0 && data.childAction === "dissolve_all"; // 16 (dòng 292)
  const unitIds = dissolveSubtree                                             // 17 (dòng 293)
    ? [id, ...collectDescendantIds(allUnits, id).filter((d) => isActive(allUnits, d))] // 18 (dòng 294)
    : [id];                                                                   // 19 (dòng 295)
  await assertNoManagers(unitIds,
    "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể."); // 20 (dòng 297–300)
  return db.transaction(async (tx) => {
    const now = new Date();                                                   // 21 (dòng 303)
    if (activeChildren.length > 0 && data.childAction === "reassign")         // 22 (dòng 305)
      await tx.update(orgUnits).set({ parentId: data.newParentId, updatedAt: now })
        .where(and(eq(orgUnits.parentId, id), eq(orgUnits.status, "active"))); // 23 (dòng 306–309)
    await releaseEmployeesOnDissolve(tx, unitIds, data.effectiveOn);          // 24 (dòng 312)
    await tx.update(orgUnits).set({ status: "dissolved", statusUpdatedAt: now, updatedAt: now })
      .where(inArray(orgUnits.id, unitIds));                                  // 25 (dòng 314–317)
    await tx.insert(orgUnitStatusEvents).values(unitIds.map((unitId) => ({ /* DISSOLVE, D, reason, note */ }))); // 26 (dòng 319–331)
    const [updated] = await tx.select().from(orgUnits).where(eq(orgUnits.id, id)); // 27 (dòng 333)
    // if (!updated) throw new BadRequestError("Không thể cập nhật trạng thái đơn vị");  ← phòng vệ, lược bỏ (dòng 334)
    return updated;                                                           // 28 (dòng 335)
  });
}
```

*Ghi chú:* câu 16 là phép gán biểu thức `&&`, không rẽ nhánh nên không là điểm quyết định; giá trị của nó được rẽ nhánh ở câu 17. `releaseEmployeesOnDissolve` (câu 24) có `if (employeeIds.length === 0) return;` nhưng không ném lỗi, coi là 1 câu lệnh. `assertValidTargetUnit` và `collectDescendantIds` được phân tích riêng ở mục h) và i).
**Đã sửa:** trước đây câu 5 chỉ lấy `{ id, parentId, status }` nên `assertValidTargetUnit` (câu 13) không biết đơn vị đích có phải đơn vị nút. Nay câu 5 lấy thêm `isLeafConfirmed` và hàm phụ từ chối đích là đơn vị nút (xem mục h). Câu 13 vẫn là **1 đỉnh quyết định** (Đ = hàm phụ ném lỗi), nên CFG, V(G) và tập đường cơ sở của `dissolve()` không đổi; chỉ thêm ca WB_UC1.10_14 (một cách khác làm 13 Đ).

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

**c) Độ phức tạp cyclomatic V(G)** *(nội dung ngoài slide)*

- N = 22 đỉnh (`1, 2, 3, 4-6, 7, 8, …, 23, 24-28`) + end = **23**; E = **34** (bỏ `start→1`).
- Cách 1: `V(G) = E − N + 2 = 34 − 23 + 2 = 13`.
- Cách 2: điểm quyết định {1, 2, 7, 8, 10, 11, 13, 14, 15, 17, 20, 22} = 12 ⇒ `V(G) = 12 + 1 = 13` ✓.
- Trên CFG cho C3 (tách 8 và 22 thành 2 điều kiện con mỗi đỉnh) V(G) = 15. Hàm có V(G) > 10 (ngưỡng McCabe) — nên tách thành các hàm kiểm tra nhỏ hơn.

**d) Tập đường cơ sở**

Ba quyết định 17, 22 phụ thuộc vào 7, 10 (`dissolveSubtree` Đ ⇔ có con và chọn `dissolve_all`; 22 Đ ⇔ có con và chọn `reassign`), nên chỉ có 3 kiểu đường đi tới kết thúc thành công: **A** (không có con: 7 S, 17 S, 22 S), **B** (`dissolve_all`: 17 Đ, 22 S), **C** (`reassign`: 17 S, 22 Đ). Tập 13 đường dưới đây đều thực thi được và đã kiểm tra hạng ma trận cạnh–đường = 13 (độc lập tuyến tính). Vì P1–P11 đã phủ hết 34 cạnh, P12 và P13 không thêm cạnh mới nếu xét theo thứ tự đánh số; xét theo thứ tự P4, P5, P6, P7, P8, P12, P9, P10, P11, P13, P3, P2, P1 thì mỗi đường đều thêm ít nhất một cạnh mới (P12 thêm `10→14`, P13 thêm `13→14`):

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
| **WB_UC1.10_01** | P1 | `id` = "Khoa Môi trường"; body = D + `{ reason: "KHAC", childAction: "reassign", newParentId: <id Khoa Kỹ thuật tài nguyên nước> }`<br>Tiền đề: "Khoa Môi trường" có 2 đơn vị con đang hoạt động "Bộ môn Kỹ thuật môi trường", "Bộ môn Quản lý môi trường"; không ai giữ chức vụ quản lý; "Khoa Kỹ thuật tài nguyên nước" đang hoạt động | 200; "Khoa Môi trường" `status = "dissolved"`, có sự kiện `DISSOLVE`; 2 bộ môn vẫn `active`, `parentId` = id Khoa Kỹ thuật tài nguyên nước | 200; khoa `dissolved`, 1 sự kiện `DISSOLVE`; 2 bộ môn `active`, `parentId` = Khoa KTTNN | `org-units.test.ts – TC_UC1.10_01 (lần 3)`. `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.10_02** | P2 | `id` = "Khoa Môi trường"; body = D + `{ reason: "TAI_CO_CAU", childAction: "dissolve_all" }`<br>Tiền đề: con "Bộ môn Kỹ thuật môi trường", cháu "Phòng thí nghiệm Môi trường" (có nhân sự `CB2026031`, không chức vụ) | 200; khoa, bộ môn và phòng thí nghiệm đều `dissolved`, mỗi đơn vị một sự kiện `DISSOLVE` (đơn vị cấp dưới có ghi chú `Giải thể theo đơn vị cấp trên "Khoa Môi trường"`); `CB2026031` chuyển `workStatus = "pending"` | 200; 3 đơn vị `dissolved`, 3 sự kiện `DISSOLVE`, 2 đơn vị cấp dưới có ghi chú `Giải thể theo đơn vị cấp trên "Khoa Môi trường"`; `CB2026031` `pending` | `org-units.test.ts – TC_UC1.10_01 (lần 2)`. `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.10_03** | P3 | `id` = "Bộ môn Tin học ứng dụng"; body = D + `{ reason: "GIAI_THE" }`<br>Tiền đề: không có đơn vị con; 2 nhân sự `CB2026021` ("Giảng viên", HĐ `valid`) và `CB2026022` (không chức vụ) | 200; đơn vị `dissolved`; HĐ còn hiệu lực chuyển `expired`; 2 nhân sự: `contractStatus = "none"`, `workStatus = "pending"`, `currentOrgUnitId = null`, `currentPositionTitle = null`; bổ nhiệm mở được đóng (`endedOn = "2026-06-01"`) | 200; `dissolved`; HĐ → `expired`; 2 nhân sự `none`/`pending`, đơn vị và chức vụ = `null`; bổ nhiệm `endedOn = "2026-06-01"` | `org-units.test.ts – TC_UC1.10_01 (lần 1)`. `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.10_04** | P4 | `id` = `"00000000-0000-0000-0000-000000000000"`; body = D + `{ reason: "GIAI_THE" }` | 404 "Không tìm thấy đơn vị tổ chức" | 404 "Không tìm thấy đơn vị tổ chức" | **Bộ test có sẵn chưa phủ**. `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.10_05** | P5 | `id` = "Trung tâm Tin học" (`dissolved`), lần 2 "Phòng Quản trị" (`merged`); body = D + `{ reason: "GIAI_THE" }` | 400 "Đơn vị này không còn hoạt động" | Cả 2 lần: 400 "Đơn vị này không còn hoạt động" | `org-units.test.ts – TC_UC1.10_05`. `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.10_06** | P6 | `id` = "Khoa Môi trường" (có 2 con); body = D + `{ reason: "GIAI_THE" }` (không có `childAction`) | 400 "Vui lòng chọn phương án xử lý các đơn vị trực thuộc."; đơn vị vẫn `active` | 400 "Vui lòng chọn phương án xử lý các đơn vị trực thuộc."; đơn vị `active` | **Bộ test có sẵn chưa phủ**. `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.10_07** | P7 | `id` = "Khoa Môi trường" (có con); body = `{ childAction: "reassign" }` (không có `newParentId`, cũng không có D) | 400 "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."; đơn vị vẫn `active` | 400 "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể."; đơn vị `active` | `org-units.test.ts – TC_UC1.10_02`. Xác nhận câu 11 được xét **trước** Zod (câu 14). `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.10_08** | P8 | `id` = "Khoa Môi trường" (con "Bộ môn Kỹ thuật môi trường", cháu "Phòng thí nghiệm Môi trường"); body = D + `{ reason: "GIAI_THE", childAction: "reassign", newParentId: <id Khoa Môi trường> }`, lần 2 `newParentId` = id phòng thí nghiệm (cháu) | 400 "Đơn vị quản lý mới không được là chính đơn vị này hoặc đơn vị trực thuộc"; đơn vị vẫn `active` | Cả 2 lần: 400 "Đơn vị quản lý mới không được là chính đơn vị này hoặc đơn vị trực thuộc"; đơn vị `active` | `org-units.test.ts` – "option B to self or a descendant is rejected" (test chỉ kiểm mã 400). `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.10_09** | P9 | `id` = "Bộ môn Tin học ứng dụng" (không có con); body = D + `{ reason: "GIAI_THE" }` nhưng bỏ `decisionNo` (lần 2: `effectiveOn: "2026-02-31"`) | 400 "Dữ liệu không hợp lệ", `fields.decisionNo` = "Số quyết định không được để trống" (lần 2: `fields.effectiveOn` = "Ngày hiệu lực không hợp lệ"); đơn vị vẫn `active` | 400 "Dữ liệu không hợp lệ", `fields.decisionNo` = "Số quyết định không được để trống"; lần 2 `fields.effectiveOn` = "Ngày hiệu lực không hợp lệ"; đơn vị `active` | `org-units.test.ts – TC_UC1.10_03`. `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.10_10** | P10 | `id` = "Bộ môn Tin học ứng dụng"; body = D + `{ reason: "GIAI_THE", decisionFileId: "7d0c2f4e-9a1b-4c3d-8e5f-1a2b3c4d5e6f" }` (UUID hợp lệ nhưng không có trong bảng `files`) | 400 "File quyết định không tồn tại" | 400 "File quyết định không tồn tại"; đơn vị `active` | **Bộ test có sẵn chưa phủ**. `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.10_11** | P11 | `id` = "Khoa Kinh tế" (không có con); body = D + `{ reason: "GIAI_THE" }`<br>Tiền đề: `CB2026041` giữ chức vụ "Trưởng khoa" tại Khoa Kinh tế | 400 "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể."; đơn vị `active`, `CB2026041` vẫn `working` | 400 "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể."; đơn vị `active`, `CB2026041` `working` | `org-units.test.ts – TC_UC1.10_04`. `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.10_12** | P12 | `id` = "Khoa Môi trường" (có con); body = D + `{ childAction: "dissolve_all" }` (thiếu `reason`) | 400 "Dữ liệu không hợp lệ", `fields.reason` = "Vui lòng chọn lý do giải thể" | 400 "Dữ liệu không hợp lệ", `fields.reason` = "Vui lòng chọn lý do giải thể"; đơn vị `active` | **Bộ test có sẵn chưa phủ**. `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.10_13** | P13 | `id` = "Khoa Môi trường" (có con); body = D + `{ reason: "KHAC", childAction: "reassign", newParentId: <id Khoa Kỹ thuật tài nguyên nước> }`<br>Tiền đề: Khoa Môi trường có nhân sự giữ "Trưởng khoa" | 400 "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể."; các bộ môn **không** bị chuyển sang đơn vị mới (giao dịch chưa bắt đầu) | 400 "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện giải thể."; 2 bộ môn vẫn `parentId` = Khoa Môi trường; khoa `active` | **Bộ test có sẵn chưa phủ**. `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.10_14** | P8 *(ca bổ sung: 13 Đ vì đích là đơn vị nút)* | `id` = "Khoa Môi trường" (con "Bộ môn Kỹ thuật môi trường"); body = D + `{ reason: "KHAC", childAction: "reassign", newParentId: <id Phòng thí nghiệm Phần mềm> }`<br>Tiền đề: "Phòng thí nghiệm Phần mềm" đang hoạt động, `isLeafConfirmed = true` | 400 "Đơn vị quản lý mới là đơn vị nút, không thể nhận đơn vị trực thuộc"; đơn vị vẫn `active`, bộ môn vẫn thuộc Khoa Môi trường | 400 "Đơn vị quản lý mới là đơn vị nút, không thể nhận đơn vị trực thuộc"; khoa `active`, bộ môn vẫn thuộc khoa | Ca cho phần **đã sửa** của `assertValidTargetUnit`; bộ test có sẵn: `org-units.test.ts` – "Fix: dissolve option B to a leaf unit is rejected". `ninh.whitebox.test.ts` – **Đạt** |

**g) Độ bao phủ**

- C1: 14 ca đi qua 28/28 câu lệnh ⇒ **C1 = 28/28 = 100%**.
- C2: 12 điểm quyết định × 2 = 24 nhánh, phủ đủ 24 ⇒ **C2 = 24/24 = 100%**. C3: 4 điều kiện con × 2 = 8 giá trị ⇒ **C3 = 8/8 = 100%**.
- *Kết quả thực thi:* 26/26 ca đạt (vitest, ngày 09/10/2026) — 14 ca `dissolve()`, 6 ca `assertValidTargetUnit()` (mục h), 6 ca vòng lặp `collectDescendantIds()` (mục i).
- *Nhận xét:* bộ test có sẵn thiếu nhánh 1 Đ, 8 Đ, 15 Đ ⇒ **C2 = 21/24 = 87,5%**, C1 = 27/28 (thiếu câu 9). Thứ tự kiểm tra trong mã (hoạt động → phương án đơn vị con → thông tin bắt buộc → chức vụ quản lý) khớp bảng quyết định hộp đen. **Đã sửa:** trước đây `assertValidTargetUnit` không kiểm tra `isLeafConfirmed` của đơn vị đích, nên phương án B có thể chuyển đơn vị con vào dưới một **đơn vị nút** — trái với quy tắc ở UC 1.8 ("Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con."). Nay `allUnits` lấy thêm `isLeafConfirmed` và hàm phụ ném "Đơn vị quản lý mới là đơn vị nút, không thể nhận đơn vị trực thuộc" (WB_UC1.10_14). Khi đơn vị không có con, `childAction`/`newParentId` gửi kèm bị bỏ qua mà không kiểm tra (vô hại).

**h) Hàm phụ `assertValidTargetUnit()` (dòng 461–476)**

```ts
function assertValidTargetUnit(units: UnitNode[], sourceId: string, targetId: string, label: string) {
  const target = units.find((u) => u.id === targetId);                        // 1 (dòng 467)
  if (!target)                                                                // 2 (dòng 468)
    throw new BadRequestError(`${label} không tồn tại`);                       // 3 (dòng 468)
  if (target.status !== "active")                                             // 4 (dòng 469)
    throw new BadRequestError(`${label} không còn hoạt động`);                 // 5 (dòng 469)
  if (target.isLeafConfirmed)                                                 // 6 (dòng 470)
    throw new BadRequestError(`${label} là đơn vị nút, không thể nhận đơn vị trực thuộc`); // 7 (dòng 471)
  if (targetId === sourceId || collectDescendantIds(units, sourceId).includes(targetId)) // 8 (dòng 473)
    throw new BadRequestError(`${label} không được là chính đơn vị này hoặc đơn vị trực thuộc`); // 9 (dòng 474)
}
```

**Đã sửa:** bản trước chỉ có 3 quyết định (tồn tại → hoạt động → chính nó/con cháu) nên đơn vị nút vẫn được nhận đơn vị trực thuộc khi giải thể theo phương án B hoặc sáp nhập. Nay thêm quyết định 6 `target.isLeafConfirmed` (câu 6–7), làm các câu sau đổi số (6 → 8, 7 → 9).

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
CFG cho C3: tách 8 thành `8a: targetId === sourceId` và `8b: descendants.includes(targetId)`; cạnh `8a→9 (Đ), 8a→8b (S), 8b→9 (Đ), 8b→end (S)` ⇒ N = 11, E = 15, V(G) = 6. Sáu đường của CFG C3 (`label` = "Đơn vị nhận sáp nhập": hàm không được export nên test gọi qua `POST /api/org-units/:id/merge` với body Dm; nhãn "Đơn vị quản lý mới" khi gọi từ UC 1.10):

| TT | Đường đi | Đầu vào | Đầu ra mong đợi | Đầu ra thực tế | Ghi chú |
|---|---|---|---|---|---|
| **WB_AVT_01** | 1, 2, 3 | `targetId` = UUID không có trong `units` | 400 "Đơn vị nhận sáp nhập không tồn tại" | 400 "Đơn vị nhận sáp nhập không tồn tại" | Bộ test có sẵn chưa phủ. `ninh.whitebox.test.ts` – **Đạt** |
| **WB_AVT_02** | 1, 2, 4, 5 | `targetId` = "Trung tâm Tin học" (`dissolved`) | 400 "Đơn vị nhận sáp nhập không còn hoạt động" | 400 "Đơn vị nhận sáp nhập không còn hoạt động" | Bộ test có sẵn chưa phủ. `ninh.whitebox.test.ts` – **Đạt** |
| **WB_AVT_03** | 1, 2, 4, 6, 7 | `targetId` = "Phòng thí nghiệm Phần mềm" (đang hoạt động, `isLeafConfirmed = true`) | 400 "Đơn vị nhận sáp nhập là đơn vị nút, không thể nhận đơn vị trực thuộc" | 400 "Đơn vị nhận sáp nhập là đơn vị nút, không thể nhận đơn vị trực thuộc" | Nhánh mới sau khi sửa; `org-units.test.ts` – "Fix: merge into a leaf unit is rejected". `ninh.whitebox.test.ts` – **Đạt** |
| **WB_AVT_04** | 1, 2, 4, 6, 8a, 9 | `targetId = sourceId` = "Phòng Thiết bị" | 400 "Đơn vị nhận sáp nhập không được là chính đơn vị này hoặc đơn vị trực thuộc" | 400, đúng thông báo mong đợi | `org-units.test.ts` – "merge into self or a descendant is rejected" (lần 1). `ninh.whitebox.test.ts` – **Đạt** |
| **WB_AVT_05** | 1, 2, 4, 6, 8a, 8b, 9 | `sourceId` = "Phòng Thiết bị", `targetId` = con "Tổ Kỹ thuật thiết bị" | 400, cùng thông báo như WB_AVT_04 | 400, cùng thông báo như WB_AVT_04 | như trên (lần 2). `ninh.whitebox.test.ts` – **Đạt** |
| **WB_AVT_06** | 1, 2, 4, 6, 8a, 8b → end | `sourceId` = "Phòng Thiết bị", `targetId` = "Phòng Hành chính" (đang hoạt động, không phải đơn vị nút, không là con cháu) | Không ném lỗi | Không ném lỗi: merge trả 200, `status = "merged"` | `TC_UC1.12_01/02`, `TC_UC1.10_01 (lần 3)`. `ninh.whitebox.test.ts` – **Đạt** |

C1 = 9/9, C2 = 8/8, C3 = 4/4 (8a Đ/S, 8b Đ/S) ⇒ đều **100%**.

**i) Kiểm thử vòng lặp – hàm phụ `collectDescendantIds()` (dòng 441–455)**

```ts
function collectDescendantIds(units: UnitNode[], rootId: string): string[] {
  const result: string[] = [];                                                // 1 (dòng 442)
  const queue = [rootId];                                                     // 2 (dòng 443)
  while (queue.length > 0) {                                                  // 3 (dòng 444)
    const current = queue.shift()!;                                           // 4 (dòng 445)
    for (const u of units) {                                                  // 5 (dòng 446) – còn phần tử u?
      if (u.parentId === current && u.id !== rootId && !result.includes(u.id)) { // 6 (dòng 448)
        result.push(u.id);                                                    // 7 (dòng 449)
        queue.push(u.id);                                                     // 8 (dòng 450)
      }
    }
  }
  return result;                                                              // 9 (dòng 454)
}
```

*Ghi chú:* `for…of` không có khởi tạo/bước tăng tường minh nên tính là 1 câu lệnh (điểm quyết định "còn phần tử").
**Đã sửa:** điều kiện ở câu 6 trước đây chỉ là `u.parentId === current && !result.includes(u.id)`; khi dữ liệu có chu trình (gốc là con cháu của chính nó), `rootId` bị đẩy vào `result` nên `dissolve` (`dissolve_all`) có `unitIds` chứa `id` hai lần và ghi 2 sự kiện `DISSOLVE` cho cùng một đơn vị. Nay thêm điều kiện con `u.id !== rootId` (chặn chu trình). Câu 6 vẫn là 1 đỉnh quyết định nên CFG không đổi; chỉ C3 có thêm điều kiện con.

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

*Lý giải c S:* mỗi đơn vị chỉ có một `parentId`, nên `u` chỉ khớp a khi `current` = cha của nó; gốc không bao giờ vào lại hàng đợi (nhờ b), nên mỗi đơn vị được lấy ra khỏi hàng đợi tối đa một lần và `u` được đẩy tối đa một lần ⇒ khi a, b Đ thì c luôn Đ. Sau khi sửa, c trở thành kiểm tra phòng vệ ⇒ **C3 = 5/6 ≈ 83,3%** (6/6 trên các giá trị khả thi).

*Phân tích:* vòng ngoài `while` chạy `1 + (số con cháu)` lần; vòng trong `for…of` luôn duyệt đủ `|units|` phần tử mỗi lượt, không phụ thuộc dữ liệu riêng nên chỉ kiểm thử vòng `while`. **Giả thiết:** mảng `units` có 6 đơn vị ⇒ số lần lặp tối đa **n = 6** (gốc + 5 con cháu). Dữ liệu gốc **U**: `CNTT` (cha `null`), `CNPM` (cha `CNTT`), `HTTT` (cha `CNTT`), `KHMT` (cha `CNTT`), `PTN-PM` (cha `CNPM`), `NHOM-AI` (cha `KHMT`). Hàm không được export ⇒ kiểm thử gián tiếp: `tcl1` qua `merge` (`assertValidTargetUnit` gọi `collectDescendantIds(units, sourceId)`), các ca còn lại qua `dissolve` với `childAction: "dissolve_all"` (tập đơn vị bị giải thể = `[rootId, ...kết quả]`, mỗi đơn vị 1 sự kiện `DISSOLVE`). Trong CSDL thật `units` còn nhiều đơn vị khác nhưng không thuộc cây U nên số lần lặp `while` không đổi; thứ tự BFS không quan sát được qua API nên RO ghi theo tập.

| ID | Số lần lặp | Inputs | EO | RO | Note |
|---|---|---|---|---|---|
| tcl0 | 0 | — | — | — | **Không thực thi được**: `queue` khởi tạo `[rootId]` |
| tcl1 | 1 | U, `rootId = HTTT` | `[]` | Merge HTTT → Phòng Hành chính: 200, `merged` (HTTT không có con cháu, không ném lỗi) | Đơn vị lá; 6 S ở mọi `u`. `ninh.whitebox.test.ts` – **Đạt** |
| tcl2 | 2 | U, `rootId = CNPM` | `[PTN-PM]` | Dissolve CNPM: 200; giải thể đúng {CNPM, PTN-PM}, 2 sự kiện `DISSOLVE` | Phủ 6 Đ, 7–8. `ninh.whitebox.test.ts` – **Đạt** |
| tclk (k = 3) | 3 | U nhưng `NHOM-AI.parentId = PTN-PM`, `rootId = CNPM` | `[PTN-PM, NHOM-AI]` | Dissolve CNPM: 200; giải thể đúng {CNPM, PTN-PM, NHOM-AI}, 3 sự kiện | 2 < k < n−1. `ninh.whitebox.test.ts` – **Đạt** |
| tcl(n−1) | 5 | U nhưng `HTTT.parentId = null`, `rootId = CNTT` | `[CNPM, KHMT, PTN-PM, NHOM-AI]` | Dissolve CNTT: 200; giải thể {CNTT, CNPM, KHMT, PTN-PM, NHOM-AI}, HTTT vẫn `active`; 5 sự kiện | Thứ tự theo chiều rộng (BFS). `ninh.whitebox.test.ts` – **Đạt** |
| tcln | 6 | U, `rootId = CNTT` | `[CNPM, HTTT, KHMT, PTN-PM, NHOM-AI]` | Dissolve CNTT: 200; cả 6 đơn vị `dissolved`, 6 sự kiện | Toàn bộ 5 đơn vị còn lại là con cháu. `ninh.whitebox.test.ts` – **Đạt** |
| tcl(n+1) | 7 (dự kiến) | U nhưng `CNTT.parentId = NHOM-AI` (chu trình, chỉ tạo được khi sửa CSDL trực tiếp), `rootId = CNTT` | Không trả về chính `CNTT`: `[CNPM, HTTT, KHMT, PTN-PM, NHOM-AI]`; vòng lặp dừng sau 6 lượt (không thể vượt n vì gốc không vào lại hàng đợi) | Dissolve CNTT: 200; 6 đơn vị `dissolved`, CNTT chỉ có **1** sự kiện `DISSOLVE` (tổng 6) | **Đã sửa:** trước đây trả về `[…, NHOM-AI, CNTT]` (chứa rootId, lặp 7 lượt) ⇒ ghi 2 sự kiện `DISSOLVE` cho CNTT. Nay điều kiện b chặn ⇒ phủ b S. `ninh.whitebox.test.ts` – **Đạt** |

---

**1.12. Use Case: Sáp nhập đơn vị tổ chức nhân sự**

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.12: SÁP NHẬP ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Phụ trách: Nguyễn Hải Ninh (2351170609)*

*Đơn vị kiểm thử:* `apps/backend/src/modules/org-units/org-unit.service.ts` – hàm `merge()` (dòng 342–431), dùng chung các hàm phụ `getById`, `assertFileExists`, `assertValidTargetUnit` (phân tích ở UC 1.10 mục h), `assertNoManagers`; được gọi bởi `POST /api/org-units/:id/merge`

**a) Mã nguồn và đánh số câu lệnh**

```ts
export async function merge(id: string, body: unknown, userId?: string) {
  const unit = await getById(id);                                             // 1  (dòng 343) – ném NotFoundError
  if (unit.status !== "active")                                               // 2  (dòng 344)
    throw new BadRequestError(INACTIVE_UNIT_MESSAGE);                         // 3  (dòng 344) "Đơn vị này không còn hoạt động"
  const data = mergeOrgUnitSchema.parse(body);                                // 4  (dòng 346) – ZodError
  await assertFileExists(data.decisionFileId);                                // 5  (dòng 347) – "File quyết định không tồn tại"
  const allUnits = await db.select({ id, parentId, status, isLeafConfirmed }).from(orgUnits); // 6 (dòng 349–356)
  assertValidTargetUnit(allUnits, id, data.targetOrgUnitId, "Đơn vị nhận sáp nhập"); // 7 (dòng 357)
  await assertNoManagers([id],
    "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập."); // 8 (dòng 359–362)
  return db.transaction(async (tx) => {
    const now = new Date();                                                   // 9  (dòng 365)
    const targetId = data.targetOrgUnitId;                                    // 10 (dòng 366)
    await tx.update(orgUnits).set({ parentId: targetId, updatedAt: now })
      .where(and(eq(orgUnits.parentId, id), eq(orgUnits.status, "active")));  // 11 (dòng 369–372)
    const openAssignments = await tx.select().from(employeeAssignments)
      .where(and(eq(orgUnitId, id), eq(eventType, "APPOINT"), isNull(endedOn))); // 12 (dòng 375–384)
    for (const assignment of openAssignments) {                               // 13 (dòng 386)
      await tx.update(employeeAssignments).set({ endedOn: data.effectiveOn })
        .where(eq(employeeAssignments.id, assignment.id));                    // 14 (dòng 387–390)
      await tx.insert(employeeAssignments).values({ employeeId: assignment.employeeId,
        orgUnitId: targetId, positionTitle: assignment.positionTitle, eventType: "APPOINT",
        startedOn: data.effectiveOn, note: `Chuyển từ đơn vị sáp nhập "${unit.unitName}"`, createdByUserId: userId }); // 15 (dòng 392–400)
    }
    await tx.update(employees).set({ currentOrgUnitId: targetId, updatedAt: now })
      .where(eq(employees.currentOrgUnitId, id));                             // 16 (dòng 404–407)
    const [updated] = await tx.update(orgUnits)
      .set({ status: "merged", statusUpdatedAt: now, updatedAt: now })
      .where(eq(orgUnits.id, id)).returning();                                // 17 (dòng 409–413)
    await tx.insert(orgUnitStatusEvents).values({ orgUnitId: id, eventType: "MERGE", /* D, reason, note */
      mergedIntoOrgUnitId: targetId, createdByUserId: userId });              // 18 (dòng 415–426)
    // if (!updated) throw new BadRequestError("Không thể cập nhật trạng thái đơn vị");  ← phòng vệ, lược bỏ (dòng 428)
    return updated;                                                           // 19 (dòng 429)
  });
}
```

**Đã sửa:** câu 6 nay lấy thêm `isLeafConfirmed` để `assertValidTargetUnit` (câu 7) từ chối đơn vị nhận sáp nhập là **đơn vị nút** ("Đơn vị nhận sáp nhập là đơn vị nút, không thể nhận đơn vị trực thuộc"). Câu 7 vẫn là 1 đỉnh quyết định nên CFG, V(G) và đường cơ sở không đổi; thêm ca WB_UC1.12_09.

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

**c) Độ phức tạp cyclomatic V(G)** *(nội dung ngoài slide)*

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

*Ghi chú:* cạnh của P2 đều nằm trong P1 (P1 chỉ thêm vòng `13→14,15→13`), nhưng P2 vẫn độc lập tuyến tính với P1. Xét theo thứ tự P3, P4, P5, P6, P7, P8, P2, P1 thì mỗi đường đều thêm ít nhất một cạnh mới (P2 thêm `8→9-12, 9-12→13, 13→16-19, 16-19→end`; P1 thêm `13→14,15`, `14,15→13`).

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
| **WB_UC1.12_01** | P1 | `id` = "Phòng Thiết bị"; body = Dm<br>Tiền đề: đơn vị con "Tổ Kỹ thuật thiết bị"; 1 nhân sự `CB2026011` "Chuyên viên" (bổ nhiệm mở, HĐ `valid`, `working`) | 200; `data.status = "merged"`; tổ chuyển `parentId` = Phòng Hành chính; bổ nhiệm cũ `endedOn = "2026-06-01"`; bổ nhiệm mới tại Phòng Hành chính `startedOn = "2026-06-01"`, ghi chú `Chuyển từ đơn vị sáp nhập "Phòng Thiết bị"`; `CB2026011` giữ `valid`, `working`, `currentOrgUnitId` = Phòng Hành chính; sự kiện `MERGE` có `mergedIntoOrgUnitId` | 200; `merged`; tổ `parentId` = Phòng Hành chính; bổ nhiệm cũ `endedOn = "2026-06-01"`, bổ nhiệm mới tại Phòng Hành chính `startedOn = "2026-06-01"`, đúng ghi chú; `CB2026011` `valid`, `working`, `currentOrgUnitId` = Phòng Hành chính; sự kiện `MERGE` có `mergedIntoOrgUnitId` | `org-units.test.ts – TC_UC1.12_01/02` (cùng các cạnh, vòng lặp 2 lần). `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.12_02** | P2 | `id` = "Phòng Thiết bị"; body = Dm<br>Tiền đề: không có bổ nhiệm mở nào, không có nhân sự | 200; `status = "merged"`; không tạo bản ghi bổ nhiệm nào | 200; `merged`; Phòng Hành chính không có bản ghi bổ nhiệm nào | **Bộ test có sẵn chưa phủ**. `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.12_03** | P3 | `id` = `"00000000-0000-0000-0000-000000000000"`; body = Dm | 404 "Không tìm thấy đơn vị tổ chức" | 404 "Không tìm thấy đơn vị tổ chức" | **Bộ test có sẵn chưa phủ**. `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.12_04** | P4 | `id` = "Trung tâm Tin học" (`dissolved`), lần 2 "Phòng Quản trị" (`merged`); body = Dm | 400 "Đơn vị này không còn hoạt động" | Cả 2 lần: 400 "Đơn vị này không còn hoạt động" | `org-units.test.ts – TC_UC1.12_05`. `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.12_05** | P5 | `id` = "Phòng Thiết bị"; body = Dm với `effectiveOn: "2026-02-30"` (lần 2: bỏ `targetOrgUnitId`; lần 3: bỏ `decisionFileId`) | 400 "Dữ liệu không hợp lệ", `fields.effectiveOn` = "Ngày hiệu lực không hợp lệ" (lần 2: `fields.targetOrgUnitId` = "Đơn vị nhận sáp nhập không được để trống"; lần 3: `fields.decisionFileId` = "Vui lòng đính kèm file quyết định") | 400 "Dữ liệu không hợp lệ", `fields.effectiveOn` = "Ngày hiệu lực không hợp lệ"; lần 2 `fields.targetOrgUnitId` = "Đơn vị nhận sáp nhập không được để trống"; lần 3 `fields.decisionFileId` = "Vui lòng đính kèm file quyết định"; đơn vị `active` | `org-units.test.ts – TC_UC1.12_04`. Trường hợp "không đính kèm file" của hộp đen đi theo P5, không phải P6. `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.12_06** | P6 | `id` = "Phòng Thiết bị"; body = Dm với `decisionFileId: "7d0c2f4e-9a1b-4c3d-8e5f-1a2b3c4d5e6f"` (không có trong `files`) | 400 "File quyết định không tồn tại" | 400 "File quyết định không tồn tại" | **Bộ test có sẵn chưa phủ**. `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.12_07** | P7 | `id` = "Phòng Thiết bị"; body = Dm với `targetOrgUnitId` = id "Phòng Thiết bị" (lần 2: id "Tổ Kỹ thuật thiết bị") | 400 "Đơn vị nhận sáp nhập không được là chính đơn vị này hoặc đơn vị trực thuộc" | Cả 2 lần: 400 "Đơn vị nhận sáp nhập không được là chính đơn vị này hoặc đơn vị trực thuộc" | `org-units.test.ts` – "merge into self or a descendant is rejected". `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.12_08** | P8 | `id` = "Phòng Đào tạo"; body = Dm<br>Tiền đề: `CB2026012` giữ "Trưởng phòng" tại Phòng Đào tạo | 400 "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập."; đơn vị vẫn `active` | 400 "Vui lòng thực hiện bãi nhiệm chức vụ quản lý của đơn vị trước khi thực hiện sáp nhập."; đơn vị `active` | `org-units.test.ts – TC_UC1.12_03`. `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.12_09** | P7 *(ca bổ sung: 7 Đ vì đích là đơn vị nút)* | `id` = "Phòng Thiết bị" (con "Tổ Kỹ thuật thiết bị"); body = Dm với `targetOrgUnitId` = id "Phòng thí nghiệm Phần mềm"<br>Tiền đề: "Phòng thí nghiệm Phần mềm" đang hoạt động, `isLeafConfirmed = true` | 400 "Đơn vị nhận sáp nhập là đơn vị nút, không thể nhận đơn vị trực thuộc"; đơn vị vẫn `active`, tổ vẫn thuộc Phòng Thiết bị | 400 "Đơn vị nhận sáp nhập là đơn vị nút, không thể nhận đơn vị trực thuộc"; đơn vị `active`, tổ vẫn thuộc Phòng Thiết bị | Ca cho phần **đã sửa**; bộ test có sẵn: `org-units.test.ts` – "Fix: merge into a leaf unit is rejected". `ninh.whitebox.test.ts` – **Đạt** |

**g) Độ bao phủ**

- C1: 9 ca đi qua 19/19 câu lệnh ⇒ **C1 = 19/19 = 100%**.
- C2: 7 điểm quyết định × 2 = 14 nhánh, phủ đủ 14 ⇒ **C2 = 14/14 = 100%**.
- *Kết quả thực thi:* 16/16 ca đạt (vitest, ngày 09/10/2026) — 9 ca `merge()`, 7 ca vòng lặp.
- *Nhận xét:* bộ test có sẵn thiếu nhánh 1 Đ và 5 Đ ⇒ **C2 = 12/14 ≈ 85,7%** (C1 vẫn 19/19). **Đã sửa:** giống UC 1.10, trước đây đơn vị nhận sáp nhập không bị kiểm tra `isLeafConfirmed`, nên các đơn vị con có thể bị chuyển vào dưới một **đơn vị nút** (mâu thuẫn quy tắc UC 1.8); nay `assertValidTargetUnit` từ chối (WB_UC1.12_09). Thứ tự kiểm tra (hoạt động → thông tin bắt buộc → đơn vị nhận → chức vụ quản lý) khớp bảng quyết định hộp đen.

**h) Kiểm thử vòng lặp (`for` ở câu 13)**

Số lần lặp = số bổ nhiệm `APPOINT` đang mở của đơn vị nguồn. Mã không giới hạn số lần lặp; **giả thiết** dữ liệu mẫu "Phòng Thiết bị" có tối đa **n = 6** bổ nhiệm mở. Nhân sự dùng chức vụ không quản lý ("Chuyên viên", "Kỹ thuật viên", "Nhân viên") để đi qua câu 8. Body = Dm.

| ID | Số lần lặp | Inputs | EO | RO | Note |
|---|---|---|---|---|---|
| tcl0 | 0 | "Phòng Thiết bị" không có bổ nhiệm mở | 200; `merged`; không có bản ghi bổ nhiệm mới | 200; `merged`; 0 bản ghi đóng, 0 bản ghi mới | Trùng WB_UC1.12_02. `ninh.whitebox.test.ts` – **Đạt** |
| tcl1 | 1 | 1 bổ nhiệm mở: `CB2026011` | 200; 1 bản ghi cũ được đóng, 1 bản ghi mới tại Phòng Hành chính | 200; 1 bản ghi đóng (`endedOn = "2026-06-01"`), 1 bản ghi mới tại Phòng Hành chính | Trùng WB_UC1.12_01. `ninh.whitebox.test.ts` – **Đạt** |
| tcl2 | 2 | `CB2026011`, `CB2026013` (HĐ `renewal_wait`) | 200; 2 cặp đóng/mở; `CB2026013` vẫn `renewal_wait` | 200; 2 cặp đóng/mở; `CB2026013` vẫn `renewal_wait` | `org-units.test.ts – TC_UC1.12_01/02`. `ninh.whitebox.test.ts` – **Đạt** |
| tclk (k = 3) | 3 | `CB2026011`, `CB2026013`, `CB2026014` | 200; 3 cặp đóng/mở; Phòng Hành chính có thêm 3 bổ nhiệm mở | 200; 3 cặp đóng/mở; Phòng Hành chính có 3 bổ nhiệm mở | 2 < k < n−1. `ninh.whitebox.test.ts` – **Đạt** |
| tcl(n−1) | 5 | 5 nhân sự `CB2026011`, `CB2026013`…`CB2026016` | 200; 5 cặp đóng/mở | 200; 5 cặp đóng/mở | `ninh.whitebox.test.ts` – **Đạt** |
| tcln | 6 | 6 nhân sự `CB2026011`, `CB2026013`…`CB2026017` | 200; 6 cặp đóng/mở; cả 6 có `currentOrgUnitId` = Phòng Hành chính | 200; 6 cặp đóng/mở; cả 6 nhân sự `currentOrgUnitId` = Phòng Hành chính | `ninh.whitebox.test.ts` – **Đạt** |
| tcl(n+1) | 7 | 7 nhân sự `CB2026011`, `CB2026013`…`CB2026018` | 200; 7 cặp đóng/mở | 200; 7 cặp đóng/mở, cả 7 nhân sự chuyển sang Phòng Hành chính | Mã không có giới hạn trên ⇒ ca này xác nhận không có giới hạn ẩn; toàn bộ chạy trong 1 giao dịch nên nếu lỗi giữa chừng thì không có bản ghi nào bị đổi. `ninh.whitebox.test.ts` – **Đạt** |

---

**1.38. Use Case: Bổ nhiệm và điều chuyển nhân sự cho đơn vị tổ chức nhân sự**

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.38: BỔ NHIỆM VÀ ĐIỀU CHUYỂN NHÂN SỰ CHO ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Phụ trách: Nguyễn Hải Ninh (2351170609)*

*Đơn vị kiểm thử:* `apps/backend/src/modules/assignments/assignment.service.ts` – hàm `appoint()` (dòng 175–241), kèm hàm phụ `getActiveOrgUnit()` (dòng 24–37, viết thẳng vào), `getEmployeeOrThrow()` (dòng 39–43), `assertStartedOnNotPast()` (dòng 18–22), `listActiveAssignmentsByEmployee()` (dòng 46–64), `syncEmployeeAssignmentState()` (dòng 66–94); được gọi bởi `POST /api/org-units/:id/assignments` (route kiểm tra `createAssignmentSchema` trước)

**a) Mã nguồn và đánh số câu lệnh**

```ts
export async function appoint(orgUnitId: string, data: CreateAssignmentInput, userId?: string) {
  // await getActiveOrgUnit(orgUnitId, "appoint");  — viết thẳng vào (dòng 25–34)
  const [unit] = await db.select().from(orgUnits).where(eq(orgUnits.id, orgUnitId)); // 1 (dòng 25)
  if (!unit)                                                                  // 2  (dòng 26)
    throw new NotFoundError("Không tìm thấy đơn vị tổ chức");                 // 3  (dòng 26)
  if (unit.status !== "active")                                               // 4  (dòng 28)
    throw new BadRequestError("Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm"); // 5 (dòng 29–33)
  const employee = await getEmployeeOrThrow(data.employeeId);                 // 6  (dòng 177) – "Không tìm thấy nhân sự"
  assertStartedOnNotPast(data.startedOn);                                     // 7  (dòng 178) – "Ngày bắt đầu không được ở trong quá khứ"
  if (employee.workStatus === "terminated")                                   // 8  (dòng 180)
    throw new BadRequestError("Nhân sự đã thôi việc, không thể bổ nhiệm");    // 9  (dòng 181)
  if (!(ASSIGNABLE_CONTRACT_STATUSES as readonly string[]).includes(employee.contractStatus)) // 10 (dòng 183)
    throw new BadRequestError(
      "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm"); // 11 (dòng 184–186)
  const activeAssignments = await listActiveAssignmentsByEmployee(data.employeeId); // 12 (dòng 189)
  if (activeAssignments.some((a) => a.orgUnitId === orgUnitId))               // 13 (dòng 190)
    throw new BadRequestError("Nhân sự đã được bổ nhiệm tại đơn vị này");     // 14 (dòng 191)
  if (data.sourceOrgUnitId) {                                                 // 15 (dòng 194)
    if (!activeAssignments.some((a) => a.orgUnitId === data.sourceOrgUnitId)) // 16 (dòng 196)
      throw new BadRequestError("Nhân sự không đang công tác tại đơn vị nguồn đã chọn"); // 17 (dòng 197)
  } else if (employee.workStatus !== "pending" || activeAssignments.length > 0) // 18 (dòng 199)
    throw new BadRequestError(
      "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển"); // 19 (dòng 200–202)
  const positionTitle =
    data.positionTitle && data.positionTitle !== NO_POSITION_TITLE            // 20 (dòng 206)
      ? data.positionTitle                                                    // 21
      : null;                                                                 // 22
  return db.transaction(async (tx) => {
    if (data.sourceOrgUnitId)                                                 // 23 (dòng 209)
      await tx.update(employeeAssignments).set({ endedOn: data.startedOn })
        .where(and(employeeId, eq(orgUnitId, data.sourceOrgUnitId), APPOINT, isNull(endedOn))); // 24 (dòng 211–221)
    const [assignment] = await tx.insert(employeeAssignments)
      .values({ employeeId: data.employeeId, orgUnitId, positionTitle, eventType: "APPOINT",
                startedOn: data.startedOn, createdByUserId: userId }).returning(); // 25 (dòng 224–234)
    await syncEmployeeAssignmentState(tx, data.employeeId, { orgUnitId, positionTitle }); // 26 (dòng 236) – luôn đi nhánh có assignment
    // if (!assignment) throw new Error("Insert failed");  ← phòng vệ, lược bỏ (dòng 238)
    return assignment;                                                        // 27 (dòng 239)
  });
}
```

*Ghi chú:* `ASSIGNABLE_CONTRACT_STATUSES = ["valid", "renewal_wait"]`; `NO_POSITION_TITLE = "Không chức vụ"`. Toán tử `?:` của `getActiveOrgUnit` (dòng 30) luôn chọn thông báo "bổ nhiệm" vì `action = "appoint"` cố định nên không tách đỉnh. `syncEmployeeAssignmentState` luôn được gọi với `assignment` nên nhánh `if (assignment)` (dòng 71) luôn Đ, coi là 1 câu lệnh.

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

**c) Độ phức tạp cyclomatic V(G)** *(nội dung ngoài slide)*

- N = 25 đỉnh (`1, 2, …, 24, 25-27`) + end = **26**; E = **37** (bỏ `start→1`).
- Cách 1: `V(G) = E − N + 2 = 37 − 26 + 2 = 13`.
- Cách 2: điểm quyết định {2, 4, 6, 7, 8, 10, 13, 15, 16, 18, 20, 23} = 12 ⇒ `V(G) = 12 + 1 = 13` ✓.
- Trên CFG cho C3 (tách 18 và 20) V(G) = 15.

**d) Tập đường cơ sở**

Quyết định 23 kiểm tra **cùng điều kiện** với 15 (`data.sourceOrgUnitId`), nên 15 Đ ⇒ 23 Đ và 15 S ⇒ 23 S. Vì vậy 4 tổ hợp (15, 20) chỉ cho hạng 3; tập đường thực thi được có hạng 12, đường thứ 13 bắt buộc lật riêng 23 và **không thực thi được**. Cạnh của P12 (`20→22`, `22→23`) đã có trong P2 nên xét theo thứ tự P1, P12, P2, P3, …, P11 thì mỗi đường mới thêm ít nhất một cạnh mới (P12 thêm `20→22, 22→23`; P2 thêm `15→18, 18→20, 23→25-27`):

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
| **WB_UC1.38_01** | P1 | `orgUnitId` = CNTT; `{ employeeId: <Trần Văn Hùng, CB2026005>, sourceOrgUnitId: <Khoa Kinh tế>, positionTitle: "Phó trưởng khoa", startedOn: "2026-10-09" }`<br>Tiền đề: `CB2026005` `working`, HĐ `valid`, có bổ nhiệm mở tại Khoa Kinh tế | 200; bản ghi mới `orgUnitId` = CNTT, `positionTitle = "Phó trưởng khoa"`; bổ nhiệm ở Khoa Kinh tế `endedOn = "2026-10-09"`, vẫn `eventType = "APPOINT"`; nhân sự `currentOrgUnitId` = CNTT, `currentPositionTitle = "Phó trưởng khoa"`, `workStatus = "working"` | 200; bản ghi mới `orgUnitId` = CNTT, `positionTitle = "Phó trưởng khoa"`; bổ nhiệm ở Khoa Kinh tế `endedOn = "2026-10-09"`, `eventType = "APPOINT"`; nhân sự CNTT / "Phó trưởng khoa" / `working` | `assignments.test.ts` – "appointment transfers employee from previous org unit"; `org-units.test.ts` – "handles transfer and clears employee state on /end dismissal". `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.38_02** | P2 | `orgUnitId` = CNTT; `{ employeeId: <Nguyễn Văn An, CB2026001>, positionTitle: "Không chức vụ", startedOn: "2026-10-09" }`<br>Tiền đề: `CB2026001` `pending`, HĐ `valid`, không có bổ nhiệm mở | 200; `data.positionTitle = null`; nhân sự `working`, `currentOrgUnitId` = CNTT | 200; `data.positionTitle = null`; nhân sự `working`, `currentOrgUnitId` = CNTT | `assignments.test.ts – TC_UC1.38_01` (lần 1). Lần 2 của test ("Trưởng khoa", ngày +30) đi cùng đường nhưng 20 Đ. `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.38_03** | P3 | `orgUnitId` = `"00000000-0000-0000-0000-000000000000"`; `{ employeeId: <CB2026001>, startedOn: "2026-10-09" }` | 404 "Không tìm thấy đơn vị tổ chức" | 404 "Không tìm thấy đơn vị tổ chức" | **Bộ test có sẵn chưa phủ** ("non-existent org unit → 404" là của API danh sách). `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.38_04** | P4 | `orgUnitId` = "Trung tâm Tin học" (`dissolved`), lần 2 "Phòng Quản trị" (`merged`); `{ employeeId: <CB2026001>, startedOn: "2026-10-09" }` | 400 "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" | Cả 2 lần: 400 "Đơn vị này không còn hoạt động, không thể tiếp tục bổ nhiệm" | `assignments.test.ts – TC_UC1.38_05` (test chỉ kiểm mã 400). `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.38_05** | P5 | `orgUnitId` = CNTT; `{ employeeId: "00000000-0000-0000-0000-000000000000", startedOn: "2026-10-09" }` | 404 "Không tìm thấy nhân sự" | 404 "Không tìm thấy nhân sự" | `assignments.test.ts` – "non-existent employee → 404". `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.38_06** | P6 | Gọi trực tiếp `appoint(<CNTT>, { employeeId: <Phạm Thị Dung, CB2026004>, startedOn: "2026-10-08" })` (bỏ qua middleware) | Ném `BadRequestError` 400 "Ngày bắt đầu không được ở trong quá khứ"; không ghi dữ liệu | Ném `BadRequestError` (`statusCode = 400`) "Ngày bắt đầu không được ở trong quá khứ"; không có bản ghi bổ nhiệm nào | **Bộ test có sẵn chưa có test mức service.** Qua HTTP, `createAssignmentSchema` (refine dòng 130 của `packages/shared/src/validators/org-units.ts`) chặn trước ⇒ 400 "Dữ liệu không hợp lệ", `fields.startedOn` cùng thông báo — các test "past startedOn is rejected", `TC_UC1.38_03` dừng ở middleware, **không vào hàm**. Câu 7 là kiểm tra trùng lặp, không đạt được qua API. `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.38_07** | P7 | `orgUnitId` = CNTT; `{ employeeId: <CB2026009>, startedOn: "2026-10-09" }`<br>Tiền đề: `CB2026009` `workStatus = "terminated"`, `contractStatus = "none"` | 400 "Nhân sự đã thôi việc, không thể bổ nhiệm" (câu 8 xét trước câu 10) | 400 "Nhân sự đã thôi việc, không thể bổ nhiệm" | **Bộ test có sẵn chưa phủ** (`TC_UC1.38_04` chỉ kiểm danh sách chọn). `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.38_08** | P8 | `orgUnitId` = CNTT; `{ employeeId: <CB2026007>, startedOn: "2026-10-09" }`<br>Tiền đề: `CB2026007` `pending`, `contractStatus = "none"` | 400 "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm" | 400 "Nhân sự phải có hợp đồng ở trạng thái Còn hiệu lực hoặc Chờ gia hạn mới được bổ nhiệm" | `assignments.test.ts` – "employee without valid contract cannot be appointed". `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.38_09** | P9 | `orgUnitId` = CNTT; `{ employeeId: <CB2026001>, startedOn: "2026-10-09" }`<br>Tiền đề: `CB2026001` đã có bổ nhiệm mở tại CNTT | 400 "Nhân sự đã được bổ nhiệm tại đơn vị này" | 400 "Nhân sự đã được bổ nhiệm tại đơn vị này" | `assignments.test.ts` – "duplicate appointment → 400". `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.38_10** | P10 | `orgUnitId` = CNTT; `{ employeeId: <CB2026005>, sourceOrgUnitId: <Phòng Đào tạo>, startedOn: "2026-10-09" }`<br>Tiền đề: `CB2026005` chỉ đang công tác tại Khoa Kinh tế | 400 "Nhân sự không đang công tác tại đơn vị nguồn đã chọn" | 400 "Nhân sự không đang công tác tại đơn vị nguồn đã chọn" | `assignments.test.ts` – "transfer rejects mismatched source org unit". `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.38_11** | P11 | `orgUnitId` = CNTT; `{ employeeId: <CB2026005>, startedOn: "2026-10-09" }` (không có `sourceOrgUnitId`)<br>Tiền đề: `CB2026005` `working` tại Khoa Kinh tế | 400 "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" | 400 "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" | `assignments.test.ts` – "working employee in 'new' mode is rejected (must use transfer)". `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.38_12** | P12 | Như WB_UC1.38_01 nhưng **không gửi** `positionTitle` | 200; bổ nhiệm mới `positionTitle = null`; bổ nhiệm cũ được đóng; nhân sự `currentPositionTitle = null`, `working` | 200; `positionTitle = null`; bổ nhiệm cũ `endedOn = "2026-10-09"`; nhân sự `currentPositionTitle = null`, `working` | **Bộ test có sẵn chưa phủ** (các test điều chuyển đều có chức vụ). `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.38_13** | P13 | — | — | — | **Không thực thi được**: 15 Đ và 23 S mâu thuẫn (cùng điều kiện `data.sourceOrgUnitId`, không đổi giữa hai câu). Không có test (đường không thực thi được) |
| **WB_UC1.38_14** | 1, 2, 4, 6, 7, 8, 10, 12, 13, 15, 18, 19 *(ca bổ sung cho C3)* | `orgUnitId` = CNTT; `{ employeeId: <CB2026010>, startedOn: "2026-10-09" }`<br>Tiền đề (sửa CSDL trực tiếp): `CB2026010` `workStatus = "pending"` nhưng vẫn còn bổ nhiệm mở tại Khoa Kinh tế | 400 "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" (a S, b Đ) | 400 "Nhân sự đang công tác tại đơn vị khác, vui lòng chọn hình thức điều chuyển" | **Bộ test có sẵn chưa phủ.** Dữ liệu không nhất quán, qua API không tạo được (bãi nhiệm/giải thể luôn đồng bộ `workStatus`) — điều kiện b là kiểm tra phòng vệ. `ninh.whitebox.test.ts` – **Đạt** |

**g) Độ bao phủ**

- C1: WB_UC1.38_01…12 đi qua 27/27 câu lệnh ⇒ **C1 = 27/27 = 100%**.
- C2: 12 điểm quyết định × 2 = 24 nhánh, phủ đủ 24 ⇒ **C2 = 24/24 = 100%**. C3: 4 điều kiện con × 2 = 8 giá trị, cần thêm WB_UC1.38_14 ⇒ **C3 = 8/8 = 100%**.
- *Kết quả thực thi:* 13/13 ca đạt (vitest, ngày 09/10/2026); WB_UC1.38_13 không thực thi được nên không có test.
- *Nhận xét:* bộ test có sẵn thiếu nhánh 2 Đ, 7 Đ, 8 Đ ⇒ **C2 = 21/24 = 87,5%**, C1 = 25/27 (thiếu câu 3, 9); nhánh 7 Đ không thể phủ qua HTTP vì trùng với kiểm tra Zod ở middleware (có thể bỏ câu 7 hoặc giữ làm phòng vệ khi service được gọi từ nơi khác). Hàm không có vòng lặp do người viết (`.some()` là lời gọi thư viện).

---

**1.39. Use Case: Bãi nhiệm nhân sự khỏi đơn vị tổ chức nhân sự**

### KIỂM THỬ HỘP TRẮNG - USE CASE 1.39: BÃI NHIỆM NHÂN SỰ KHỎI ĐƠN VỊ TỔ CHỨC NHÂN SỰ

*Phụ trách: Nguyễn Hải Ninh (2351170609)*

*Đơn vị kiểm thử:* `apps/backend/src/modules/assignments/assignment.service.ts` – hàm `dismissAssignment()` (dòng 247–289), kèm `getActiveOrgUnit()` (dòng 24–37) và `syncEmployeeAssignmentState()` (dòng 66–94) viết thẳng vào; được gọi bởi `POST /api/org-units/:id/assignments/:assignmentId/end` (`org-units.routes.ts`, trả về bản ghi bổ nhiệm) và `DELETE /api/org-units/:id/assignments/:assignmentId` (`assignments.routes.ts`, qua `dismiss()` dòng 291–294, chỉ trả `{ id }`)

**a) Mã nguồn và đánh số câu lệnh**

```ts
export async function dismissAssignment(orgUnitId: string, assignmentId: string, userId?: string) {
  // await getActiveOrgUnit(orgUnitId, "dismiss");  — viết thẳng vào (dòng 25–34)
  const [unit] = await db.select().from(orgUnits).where(eq(orgUnits.id, orgUnitId)); // 1 (dòng 25)
  if (!unit)                                                                  // 2  (dòng 26)
    throw new NotFoundError("Không tìm thấy đơn vị tổ chức");                 // 3  (dòng 26)
  if (unit.status !== "active")                                               // 4  (dòng 28)
    throw new BadRequestError("Đơn vị này không còn hoạt động, không thể tiếp tục bãi nhiệm"); // 5 (dòng 29–33)
  const [assignment] = await db.select().from(employeeAssignments)
    .where(and(eq(employeeAssignments.id, assignmentId), eq(employeeAssignments.orgUnitId, orgUnitId))); // 6 (dòng 250–255)
  if (!assignment || assignment.eventType !== "APPOINT")                      // 7  (dòng 257)
    throw new NotFoundError("Không tìm thấy bổ nhiệm");                       // 8  (dòng 258)
  if (assignment.endedOn)                                                     // 9  (dòng 260)
    throw new BadRequestError("Bổ nhiệm này đã kết thúc");                    // 10 (dòng 261)
  const today = getTodayDateString();                                         // 11 (dòng 264)
  return db.transaction(async (tx) => {
    const [updatedAssignment] = await tx.update(employeeAssignments)
      .set({ endedOn: today }).where(eq(employeeAssignments.id, assignmentId)).returning(); // 12 (dòng 267–271)
    await tx.insert(employeeAssignments).values({ employeeId: assignment.employeeId, orgUnitId,
      positionTitle: assignment.positionTitle, eventType: "DISMISS", startedOn: today, endedOn: today,
      createdByUserId: userId });                                             // 13 (dòng 273–281)
    const [nextAssignment] = await listActiveAssignmentsByEmployee(assignment.employeeId, tx); // 14 (dòng 283)
    // await syncEmployeeAssignmentState(tx, assignment.employeeId, nextAssignment);  — viết thẳng vào (dòng 71–93)
    if (nextAssignment)                                                       // 15 (dòng 71)
      await tx.update(employees).set({ currentOrgUnitId: nextAssignment.orgUnitId,
        currentPositionTitle: nextAssignment.positionTitle ?? null, workStatus: "working",
        updatedAt: new Date() }).where(eq(employees.id, employeeId));         // 16 (dòng 72–82, kèm return)
    else
      await tx.update(employees).set({ currentOrgUnitId: null, currentPositionTitle: null,
        workStatus: "pending", updatedAt: new Date() }).where(eq(employees.id, employeeId)); // 17 (dòng 85–93)
    // if (!updatedAssignment) throw new Error("Update failed");  ← phòng vệ, lược bỏ (dòng 286)
    return updatedAssignment;                                                 // 18 (dòng 287)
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

**c) Độ phức tạp cyclomatic V(G)** *(nội dung ngoài slide)*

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
| **WB_UC1.39_01** | P1 | `orgUnitId` = CNTT; `assignmentId` = bổ nhiệm mở của "Lê Thị Hoa" (`CB2026006`, "Trưởng khoa")<br>Tiền đề: `CB2026006` không còn bổ nhiệm mở nào khác | 200; bản ghi `APPOINT` có `endedOn = "2026-10-09"` (vẫn `eventType = "APPOINT"`); thêm bản ghi `DISMISS` (`startedOn = endedOn = "2026-10-09"`, `positionTitle = "Trưởng khoa"`); nhân sự `workStatus = "pending"`, `currentOrgUnitId = null`, `currentPositionTitle = null` | 200; `APPOINT` `endedOn = "2026-10-09"`; 1 bản ghi `DISMISS` (`startedOn = endedOn = "2026-10-09"`, "Trưởng khoa"); nhân sự `pending`, đơn vị và chức vụ = `null` | `assignments.test.ts – TC_UC1.39_02/04`, "dismiss employee succeeds" (route DELETE); `org-units.test.ts` – "handles transfer and clears employee state on /end dismissal". `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.39_02** | P2 | `orgUnitId` = CNTT; `assignmentId` = bổ nhiệm "Giảng viên" của "Nguyễn Văn An" (`CB2026001`)<br>Tiền đề (tạo trực tiếp trong CSDL): `CB2026001` kiêm nhiệm, còn bổ nhiệm mở "Chuyên viên" tại "Trung tâm Thông tin – Thư viện" | 200; bổ nhiệm tại CNTT được đóng, có bản ghi `DISMISS`; nhân sự vẫn `working`, `currentOrgUnitId` = Trung tâm Thông tin – Thư viện, `currentPositionTitle = "Chuyên viên"` | 200; bổ nhiệm CNTT đóng, 1 bản ghi `DISMISS`; nhân sự `working`, đơn vị = Trung tâm Thông tin – Thư viện, "Chuyên viên" | **Bộ test có sẵn chưa phủ.** Qua API hiện tại không tạo được 2 bổ nhiệm mở cùng lúc (bổ nhiệm mới đòi `pending`, điều chuyển đóng bổ nhiệm cũ) ⇒ nhánh 15 Đ chỉ chạy với dữ liệu kiêm nhiệm/dữ liệu cũ. `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.39_03** | P3 | `orgUnitId` = `"00000000-0000-0000-0000-000000000000"`; `assignmentId` bất kỳ (UUID) | 404 "Không tìm thấy đơn vị tổ chức" | 404 "Không tìm thấy đơn vị tổ chức" | **Bộ test có sẵn chưa phủ**. `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.39_04** | P4 | `orgUnitId` = "Trung tâm Tin học" (`dissolved`), lần 2 "Phòng Quản trị" (`merged`); `assignmentId` = bổ nhiệm tạo trước khi đơn vị bị đổi trạng thái | 400 "Đơn vị này không còn hoạt động, không thể tiếp tục bãi nhiệm" | Cả 2 lần: 400 "Đơn vị này không còn hoạt động, không thể tiếp tục bãi nhiệm" | `assignments.test.ts – TC_UC1.39_05` (chỉ lần 1, chỉ kiểm mã 400). `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.39_05** | P5 | `orgUnitId` = CNTT; `assignmentId` = `"00000000-0000-0000-0000-000000000000"` | 404 "Không tìm thấy bổ nhiệm" (a Đ) | 404 "Không tìm thấy bổ nhiệm" | `assignments.test.ts` – "non-existent assignment → 404". `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.39_06** | P6 | `orgUnitId` = CNTT; `assignmentId` = bổ nhiệm `APPOINT` của `CB2026006` đã bãi nhiệm ở WB_UC1.39_01 (`endedOn = "2026-10-09"`) | 400 "Bổ nhiệm này đã kết thúc"; không ghi thêm bản ghi `DISMISS` | 400 "Bổ nhiệm này đã kết thúc"; vẫn chỉ 1 bản ghi `DISMISS` | **Bộ test có sẵn chưa phủ** (bấm bãi nhiệm 2 lần). `ninh.whitebox.test.ts` – **Đạt** |
| **WB_UC1.39_07** | 1, 2, 4, 6, 7, 8 *(ca bổ sung cho C3)* | `orgUnitId` = CNTT; `assignmentId` = id bản ghi `DISMISS` sinh ra ở WB_UC1.39_01 | 404 "Không tìm thấy bổ nhiệm" (a S, b Đ) | 404 "Không tìm thấy bổ nhiệm" | **Bộ test có sẵn chưa phủ**. `ninh.whitebox.test.ts` – **Đạt** |

**g) Độ bao phủ**

- C1: WB_UC1.39_01…06 đi qua 18/18 câu lệnh ⇒ **C1 = 18/18 = 100%**.
- C2: 5 điểm quyết định × 2 = 10 nhánh, phủ đủ 10 ⇒ **C2 = 10/10 = 100%**. C3 (đỉnh 7): 2 điều kiện con × 2 = 4 giá trị, cần thêm WB_UC1.39_07 ⇒ **C3 = 4/4 = 100%**.
- *Kết quả thực thi:* 7/7 ca đạt (vitest, ngày 09/10/2026).
- *Nhận xét:* bộ test có sẵn thiếu nhánh 2 Đ, 9 Đ, 15 Đ ⇒ **C2 = 7/10 = 70%**, C1 = 15/18 (thiếu câu 3, 10, 16). Kết quả khớp đặc tả: nhân sự về "Đang chờ xét", lịch sử giữ cả `APPOINT` và `DISMISS`. Ca "Hủy tại hộp thoại xác nhận" (TC_UC1.39_03 hộp đen) chỉ xảy ra ở giao diện, không gọi tới hàm. Hàm không có vòng lặp.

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

*Kết quả thực thi:* 69/69 ca đạt — `apps/backend/src/test/whitebox/ninh.whitebox.test.ts`, `npx vitest run src/test/whitebox/ninh.whitebox.test.ts` trên CSDL riêng `hrms_wb_ninh` (vitest 3.2.7, ngày 09/10/2026). Không phát hiện lỗi mới; hai lỗi đã nêu ở bản trước (đích là đơn vị nút ở UC 1.10/1.12, `collectDescendantIds` trả về chính gốc khi dữ liệu có chu trình) đã được sửa và được xác nhận bởi WB_UC1.10_14, WB_UC1.12_09, WB_AVT_03, `tcl(n+1)`.
