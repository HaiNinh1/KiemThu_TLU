import {
  createTrainingRegistrationSchema,
  listTrainingRegistrationsQuerySchema,
} from "@hrms/shared";
import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../common/middleware/auth";
import { requireRole } from "../../common/middleware/require-role";
import { validate } from "../../common/middleware/validate";
import * as trainingRegistrationsService from "./training-registrations.service";

const courseIdParamSchema = z.object({
  courseId: z.string().uuid(),
});

const registrationParamsSchema = z.object({
  courseId: z.string().uuid(),
  id: z.string().uuid(),
});

// Mounted at /api/training-courses
export const trainingRegistrationsRouter = Router();

trainingRegistrationsRouter.get(
  "/:courseId/registrations",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: courseIdParamSchema, query: listTrainingRegistrationsQuerySchema }),
  async (req, res) => {
    const { page, pageSize, participationStatus } = req.query;
    const data = await trainingRegistrationsService.list(
      req.params.courseId,
      page,
      pageSize,
      participationStatus,
    );
    res.json({ data });
  },
);

trainingRegistrationsRouter.get(
  "/:courseId/registrations/:id",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: registrationParamsSchema }),
  async (req, res) => {
    const data = await trainingRegistrationsService.getById(req.params.courseId, req.params.id);
    res.json({ data });
  },
);

// Any logged-in user may register; the service checks who may register whom.
trainingRegistrationsRouter.post(
  "/:courseId/registrations",
  requireAuth,
  validate({ params: courseIdParamSchema, body: createTrainingRegistrationSchema }),
  async (req, res) => {
    const { user } = req;
    const data = await trainingRegistrationsService.create(
      req.params.courseId,
      req.body,
      user.id,
      user.employeeId,
      user.role,
    );
    res.json({ data });
  },
);

trainingRegistrationsRouter.delete(
  "/:courseId/registrations/:id",
  requireAuth,
  validate({ params: registrationParamsSchema }),
  async (req, res) => {
    const { user } = req;
    const data = await trainingRegistrationsService.remove(
      req.params.courseId,
      req.params.id,
      user.id,
      user.employeeId,
      user.role,
    );
    res.json({ data });
  },
);
