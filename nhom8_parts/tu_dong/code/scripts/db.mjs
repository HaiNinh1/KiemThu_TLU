// PostgreSQL nhúng (thay cho `docker compose up -d` khi máy không bật ảo hoá).
// Lắng nghe localhost:5432, user/password/db khớp ptdapm/.env:
//   postgres://user:password@localhost:5432/hrms
// Chạy: npm run db:start  (giữ tiến trình; Ctrl+C để dừng an toàn)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import EmbeddedPostgres from "embedded-postgres";

const here = path.dirname(fileURLToPath(import.meta.url));
const databaseDir = path.resolve(here, "..", ".pgdata");
const port = Number(process.env.PGPORT ?? 5432);

const pg = new EmbeddedPostgres({
  databaseDir,
  user: "user",
  password: "password",
  port,
  persistent: true,
  // UTF8 bắt buộc: dữ liệu seed có tiếng Việt (mặc định Windows là WIN1252 → lỗi 22P05)
  initdbFlags: ["--encoding=UTF8", "--locale=C"],
  onLog: () => {},
});

if (!fs.existsSync(path.join(databaseDir, "PG_VERSION"))) {
  console.log(`[db] initdb -> ${databaseDir}`);
  await pg.initialise();
}
await pg.start();
try {
  await pg.createDatabase("hrms");
  console.log("[db] created database hrms");
} catch {
  // đã tồn tại
}
console.log(`[db] PostgreSQL ready on localhost:${port} (db=hrms, user=user)`);

const stop = async () => {
  console.log("[db] stopping...");
  await pg.stop();
  process.exit(0);
};
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
setInterval(() => {}, 1 << 30);
