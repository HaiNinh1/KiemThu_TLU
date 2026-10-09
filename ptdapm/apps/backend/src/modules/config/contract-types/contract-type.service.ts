import type {
  CatalogStatusCode,
  CreateContractTypeInput,
  DropdownOption,
  PaginatedResponse,
  UpdateContractTypeInput,
} from "@hrms/shared";
import { type SQL, and, eq, ilike, ne } from "drizzle-orm";
import { queryDropdown } from "../../../common/utils/dropdown";
import { BadRequestError, ConflictError, NotFoundError } from "../../../common/utils/errors";
import { buildPaginatedResponse, countRows } from "../../../common/utils/pagination";
import { db } from "../../../db";
import { type ContractType, contractTypes } from "../../../db/schema";
import { auditLogs } from "../../../db/schema/audit";
import type { DbOrTx } from "../../contracts/contract-status";

export async function list(
  page: number,
  pageSize: number,
  search?: string,
): Promise<PaginatedResponse<ContractType>> {
  const where: SQL | undefined = search
    ? ilike(contractTypes.contractTypeName, `%${search}%`)
    : undefined;

  const [items, total]: [ContractType[], number] = await Promise.all([
    db
      .select()
      .from(contractTypes)
      .where(where)
      .limit(pageSize)
      .offset((page - 1) * pageSize)
      .orderBy(contractTypes.createdAt),
    countRows(contractTypes, where),
  ]);

  return buildPaginatedResponse(items, total, page, pageSize);
}

export async function dropdown(search?: string, limit?: number): Promise<DropdownOption[]> {
  return queryDropdown(
    {
      table: contractTypes,
      valueColumn: contractTypes.id,
      labelColumns: [contractTypes.contractTypeName],
      statusColumn: contractTypes.status,
    },
    search,
    limit,
  );
}

export async function getById(id: string): Promise<ContractType> {
  const [item] = await db.select().from(contractTypes).where(eq(contractTypes.id, id));

  if (!item) throw new NotFoundError("Không tìm thấy loại hợp đồng");
  return item;
}

export async function create(
  data: CreateContractTypeInput,
  actorUserId: string,
): Promise<ContractType> {
  const existing = await db
    .select({ id: contractTypes.id })
    .from(contractTypes)
    .where(eq(contractTypes.contractTypeName, data.contractTypeName))
    .limit(1);

  if (existing.length > 0) {
    throw new ConflictError("Loại hợp đồng đã tồn tại");
  }

  return db.transaction(async (tx) => {
    const [created] = await tx.insert(contractTypes).values(data).returning();
    if (!created) throw new BadRequestError("Không thể tạo loại hợp đồng");
    await writeAudit(tx, actorUserId, "CREATE", created.id, undefined, created);
    return created;
  });
}

export async function update(
  id: string,
  data: UpdateContractTypeInput,
  actorUserId: string,
): Promise<ContractType> {
  const item = await getById(id);

  if (data.contractTypeName && data.contractTypeName !== item.contractTypeName) {
    const existing = await db
      .select({ id: contractTypes.id })
      .from(contractTypes)
      .where(
        and(eq(contractTypes.contractTypeName, data.contractTypeName), ne(contractTypes.id, id)),
      )
      .limit(1);

    if (existing.length > 0) {
      throw new ConflictError("Loại hợp đồng đã tồn tại");
    }
  }

  return db.transaction(async (tx) => {
    const [updated] = await tx
      .update(contractTypes)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(contractTypes.id, id))
      .returning();
    if (!updated) throw new BadRequestError("Không thể cập nhật loại hợp đồng");
    await writeAudit(tx, actorUserId, "UPDATE", id, item, updated);
    return updated;
  });
}

/**
 * UC 1.22: toggle "Đang sử dụng" ↔ "Ngừng sử dụng". Existing contracts keep their type;
 * a discontinued type just can no longer be chosen for new or edited contracts.
 */
export async function setStatus(
  id: string,
  status: CatalogStatusCode,
  actorUserId: string,
): Promise<ContractType> {
  const item = await getById(id);
  if (item.status === status) throw new BadRequestError("Loại hợp đồng đã ở trạng thái này");

  return db.transaction(async (tx) => {
    const [updated] = await tx
      .update(contractTypes)
      .set({ status, updatedAt: new Date() })
      .where(eq(contractTypes.id, id))
      .returning();
    if (!updated) throw new BadRequestError("Không thể cập nhật trạng thái loại hợp đồng");
    await writeAudit(
      tx,
      actorUserId,
      "UPDATE_STATUS",
      id,
      { status: item.status },
      { status: updated.status },
    );
    return updated;
  });
}

export async function remove(id: string): Promise<{ id: string }> {
  await getById(id);

  await db.delete(contractTypes).where(eq(contractTypes.id, id));
  return { id };
}

async function writeAudit(
  tx: DbOrTx,
  actorUserId: string,
  action: string,
  entityId: string,
  oldValues?: Record<string, unknown>,
  newValues?: Record<string, unknown>,
) {
  await tx
    .insert(auditLogs)
    .values({ actorUserId, action, entityType: "contract_type", entityId, oldValues, newValues });
}
