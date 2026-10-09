import { Router } from "express";
import { requireAuth } from "../../common/middleware/auth";
import { requireRole } from "../../common/middleware/require-role";
import { runContractStatusJob } from "./contract-status.job";

// Mounted at /api/jobs
export const jobsRouter = Router();

// Manual trigger for UC 1.34 (same job the scheduler runs daily)
jobsRouter.post(
  "/contract-status/run",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  async (_req, res) => {
    const data = await runContractStatusJob();
    res.json({ data });
  },
);
