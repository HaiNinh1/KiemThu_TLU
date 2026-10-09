import { defineConfig } from "drizzle-kit";

// drizzle-kit loads this file with require(), so read the env var directly
// (the npm scripts load ../../.env with `node --env-file`).
const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) throw new Error("DATABASE_URL is not set");

export default defineConfig({
  schema: "./src/db/schema/index.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: databaseUrl,
  },
});
