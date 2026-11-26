// Truy cập trực tiếp CSDL của hệ thống bị kiểm thử – chỉ để chuẩn bị dữ liệu kiểm thử
// và kiểm tra "Thay đổi dữ liệu" mà bảng ca kiểm thử yêu cầu (bản ghi, lịch sử).
import pg from "pg";

export const DATABASE_URL =
  process.env.DATABASE_URL ?? "postgres://user:password@localhost:5432/hrms";

let pool: pg.Pool | null = null;

function getPool() {
  if (!pool) pool = new pg.Pool({ connectionString: DATABASE_URL, max: 2 });
  return pool;
}

export async function sql<T extends pg.QueryResultRow = any>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  const res = await getPool().query<T>(text, params);
  return res.rows;
}

export async function closeDb() {
  await pool?.end();
  pool = null;
}
