import cron from "node-cron";
import { runContractStatusJob } from "./contract-status.job";

async function runSafely() {
  try {
    const result = await runContractStatusJob();
    console.log("[jobs] contract-status:", result);
  } catch (error) {
    console.error("[jobs] contract-status failed:", error);
  }
}

/** UC 1.34: run the contract status job once at startup, then daily at 00:05. */
export function startScheduler() {
  if (process.env.NODE_ENV === "test") return;
  void runSafely();
  cron.schedule("5 0 * * *", runSafely);
}
