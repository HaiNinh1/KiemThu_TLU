import { defineConfig, devices } from "@playwright/test";

// Hệ thống bị kiểm thử (ptdapm) phải đang chạy:
//   - PostgreSQL: npm run db:start          (thư mục này)
//   - Backend  :  http://localhost:3000     (npm run dev -w @hrms/backend   trong ptdapm)
//   - Frontend :  http://localhost:5173     (npm run dev -w @hrms/frontend  trong ptdapm)
// Các ca kiểm thử đọc/ghi chung một CSDL nên chạy tuần tự (workers: 1).
export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  globalSetup: "./tests/support/global-setup.ts",
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 60_000,
  expect: { timeout: 7_000 },
  reporter: [
    ["list"],
    ["html", { open: "never", outputFolder: "playwright-report" }],
    ["json", { outputFile: "results/results.json" }],
  ],
  use: {
    baseURL: process.env.BASE_URL ?? "http://localhost:5173",
    // Ô ngày <input type="date"> hiển thị dd/mm/yyyy như người dùng Việt Nam
    locale: "vi-VN",
    timezoneId: "Asia/Ho_Chi_Minh",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    actionTimeout: 10_000,
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"], locale: "vi-VN", viewport: { width: 1440, height: 900 } },
    },
  ],
});
