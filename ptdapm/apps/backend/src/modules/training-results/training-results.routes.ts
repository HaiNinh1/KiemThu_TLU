import {
  createBatchTrainingResultSchema,
  createTrainingResultSchema,
  listTrainingResultsQuerySchema,
  updateTrainingResultSchema,
} from "@hrms/shared";
import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../common/middleware/auth";
import { requireRole } from "../../common/middleware/require-role";
import { validate } from "../../common/middleware/validate";
import * as trainingResultsService from "./training-results.service";

const courseIdParamSchema = z.object({
  courseId: z.string().uuid(),
});

const resultParamsSchema = z.object({
  courseId: z.string().uuid(),
  id: z.string().uuid(),
});

// Mounted at /api/training-courses
export const trainingResultsRouter = Router();

trainingResultsRouter.get(
  "/:courseId/results",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: courseIdParamSchema, query: listTrainingResultsQuerySchema }),
  async (req, res) => {
    const { page, pageSize, resultStatus } = req.query;
    const data = await trainingResultsService.list(
      req.params.courseId,
      page,
      pageSize,
      resultStatus,
    );
    res.json({ data });
  },
);

trainingResultsRouter.get(
  "/:courseId/results/:id",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: resultParamsSchema }),
  async (req, res) => {
    const data = await trainingResultsService.getById(req.params.courseId, req.params.id);
    res.json({ data });
  },
);

trainingResultsRouter.post(
  "/:courseId/results",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: courseIdParamSchema, body: createTrainingResultSchema }),
  async (req, res) => {
    const data = await trainingResultsService.create(req.params.courseId, req.body, req.user.id);
    res.json({ data });
  },
);

trainingResultsRouter.post(
  "/:courseId/results/batch",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: courseIdParamSchema, body: createBatchTrainingResultSchema }),
  async (req, res) => {
    const data = await trainingResultsService.createBatch(
      req.params.courseId,
      req.body,
      req.user.id,
    );
    res.json({ data });
  },
);

trainingResultsRouter.put(
  "/:courseId/results/:id",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: resultParamsSchema, body: updateTrainingResultSchema }),
  async (req, res) => {
    const { courseId, id } = req.params;
    const data = await trainingResultsService.update(courseId, id, req.body, req.user.id);
    res.json({ data });
  },
);

trainingResultsRouter.delete(
  "/:courseId/results/:id",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: resultParamsSchema }),
  async (req, res) => {
    const { courseId, id } = req.params;
    const data = await trainingResultsService.remove(courseId, id, req.user.id);
    res.json({ data });
  },
);
