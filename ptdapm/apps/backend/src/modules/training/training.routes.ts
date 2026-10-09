import { listMyTrainingQuerySchema } from "@hrms/shared";
import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../common/middleware/auth";
import { validate } from "../../common/middleware/validate";
import * as myTrainingService from "./my-training.service";

const listMyAvailableTrainingQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

const courseIdParamSchema = z.object({
  courseId: z.string().uuid(),
});

// Mounted at /api/my — the logged-in employee's own training
export const myTrainingRouter = Router();

myTrainingRouter.get(
  "/training",
  requireAuth,
  validate({ query: listMyTrainingQuerySchema }),
  async (req, res) => {
    const { page, pageSize, participationStatus } = req.query;
    const data = await myTrainingService.list(
      req.user.employeeId,
      page,
      pageSize,
      participationStatus,
    );
    res.json({ data });
  },
);

myTrainingRouter.get(
  "/training/available",
  requireAuth,
  validate({ query: listMyAvailableTrainingQuerySchema }),
  async (req, res) => {
    const data = await myTrainingService.listAvailable(req.query.page, req.query.pageSize);
    res.json({ data });
  },
);

myTrainingRouter.get(
  "/training/courses/:courseId",
  requireAuth,
  validate({ params: courseIdParamSchema }),
  async (req, res) => {
    const data = await myTrainingService.getCourseDetail(req.params.courseId, req.user.employeeId);
    res.json({ data });
  },
);
