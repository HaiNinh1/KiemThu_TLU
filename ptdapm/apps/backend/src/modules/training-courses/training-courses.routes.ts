import {
  changeTrainingCourseStatusSchema,
  createTrainingCourseSchema,
  listTrainingCoursesQuerySchema,
  updateTrainingCourseSchema,
} from "@hrms/shared";
import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../common/middleware/auth";
import { requireRole } from "../../common/middleware/require-role";
import { validate } from "../../common/middleware/validate";
import * as trainingCoursesService from "./training-courses.service";

const courseIdParamSchema = z.object({
  courseId: z.string().uuid(),
});

// Mounted at /api/training-courses
export const trainingCoursesRouter = Router();

trainingCoursesRouter.get(
  "/",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ query: listTrainingCoursesQuerySchema }),
  async (req, res) => {
    const { page, pageSize, status, search } = req.query;
    const data = await trainingCoursesService.list(page, pageSize, status, search);
    res.json({ data });
  },
);

trainingCoursesRouter.get(
  "/:courseId",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: courseIdParamSchema }),
  async (req, res) => {
    const data = await trainingCoursesService.getById(req.params.courseId);
    res.json({ data });
  },
);

trainingCoursesRouter.post(
  "/",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ body: createTrainingCourseSchema }),
  async (req, res) => {
    const data = await trainingCoursesService.create(req.body, req.user.id);
    res.json({ data });
  },
);

trainingCoursesRouter.put(
  "/:courseId",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: courseIdParamSchema, body: updateTrainingCourseSchema }),
  async (req, res) => {
    const data = await trainingCoursesService.update(req.params.courseId, req.body, req.user.id);
    res.json({ data });
  },
);

trainingCoursesRouter.patch(
  "/:courseId/status",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: courseIdParamSchema, body: changeTrainingCourseStatusSchema }),
  async (req, res) => {
    const data = await trainingCoursesService.changeStatus(
      req.params.courseId,
      req.body,
      req.user.id,
    );
    res.json({ data });
  },
);

trainingCoursesRouter.delete(
  "/:courseId",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: courseIdParamSchema }),
  async (req, res) => {
    const data = await trainingCoursesService.remove(req.params.courseId, req.user.id);
    res.json({ data });
  },
);
