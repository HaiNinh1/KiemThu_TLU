import path from "node:path";

// Load DATABASE_URL etc. from the repo-root .env before any app code reads process.env.
process.loadEnvFile(path.resolve(import.meta.dirname, "../../../../.env"));
