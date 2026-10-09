import {
  EMPLOYEE_PROFILE_MANAGE_ROLES,
  createEvaluationSchema,
  employeeIdParamSchema,
  listEvaluationsQuerySchema,
  updateEvaluationSchema,
} from "@hrms/shared";
import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../common/middleware/auth";
import { requireRole } from "../../common/middleware/require-role";
import { validate } from "../../common/middleware/validate";
import * as evaluationsService from "./evaluations.service";

const evaluationParamsSchema = z.object({
  employeeId: z.string().uuid(),
  id: z.string().uuid(),
});

// Mounted at /api/employees — UC 1.40, Phòng TCCB.
export const evaluationsRouter = Router();

evaluationsRouter.get(
  "/:employeeId/evaluations",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: employeeIdParamSchema, query: listEvaluationsQuerySchema }),
  async (req, res) => {
    const { page, pageSize, evalType } = req.query;
    const data = await evaluationsService.list(req.params.employeeId, page, pageSize, evalType);
    res.json({ data });
  },
);

evaluationsRouter.get(
  "/:employeeId/evaluations/:id",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: evaluationParamsSchema }),
  async (req, res) => {
    const data = await evaluationsService.getById(req.params.employeeId, req.params.id);
    res.json({ data });
  },
);

evaluationsRouter.post(
  "/:employeeId/evaluations",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: employeeIdParamSchema, body: createEvaluationSchema }),
  async (req, res) => {
    const data = await evaluationsService.create(req.params.employeeId, req.body, req.user.id);
    res.json({ data });
  },
);

evaluationsRouter.put(
  "/:employeeId/evaluations/:id",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: evaluationParamsSchema, body: updateEvaluationSchema }),
  async (req, res) => {
    const { employeeId, id } = req.params;
    const data = await evaluationsService.update(employeeId, id, req.body, req.user.id);
    res.json({ data });
  },
);

evaluationsRouter.delete(
  "/:employeeId/evaluations/:id",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: evaluationParamsSchema }),
  async (req, res) => {
    const { employeeId, id } = req.params;
    const data = await evaluationsService.remove(employeeId, id, req.user.id);
    res.json({ data });
  },
);
