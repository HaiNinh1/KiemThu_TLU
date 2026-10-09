import { defineConfig } from "tsup";

// Production build: bundle src/server.ts into dist/server.js (run with `node dist/server.js`).
// Our workspace packages are TypeScript source, so they are bundled in; npm packages stay external.
export default defineConfig({
  entry: ["src/server.ts"],
  format: "esm",
  target: "node24",
  outDir: "dist",
  clean: true,
  noExternal: ["@hrms/shared", "@hrms/env"],
});
