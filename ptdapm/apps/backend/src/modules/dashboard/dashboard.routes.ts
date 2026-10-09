import { Router } from "express";
import { requireAuth } from "../../common/middleware/auth";
import * as dashboardService from "./dashboard.service";

// Mounted at /api/dashboard
export const dashboardRouter = Router();

dashboardRouter.get("/statistics", requireAuth, async (_req, res) => {
  const data = await dashboardService.getStatistics();
  res.json({ data });
});
