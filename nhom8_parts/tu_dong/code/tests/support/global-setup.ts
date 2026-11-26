// Chạy một lần trước toàn bộ bộ kiểm thử: kiểm tra hệ thống đang chạy và nạp dữ liệu kiểm thử.
import { closeDb, sql } from "./db";
import { seedTestData } from "./test-data";

export default async function globalSetup() {
  const backend = process.env.API_URL ?? "http://localhost:3000";
  const frontend = process.env.BASE_URL ?? "http://localhost:5173";
  for (const url of [frontend, `${backend}/api/auth/me`]) {
    try {
      await fetch(url);
    } catch {
      throw new Error(`Không kết nối được ${url} – hãy dựng hệ thống trước (xem 00_kiem_thu_tu_dong_chung.md)`);
    }
  }
  await sql("select 1");
  await seedTestData();
  await closeDb();
}
