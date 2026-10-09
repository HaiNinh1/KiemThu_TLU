import { assignableEmployeesQuerySchema, createAssignmentSchema } from "@hrms/shared";
import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../common/middleware/auth";
import { requireRole } from "../../common/middleware/require-role";
import { validate } from "../../common/middleware/validate";
import * as assignmentService from "./assignment.service";

const orgUnitIdParam = z.object({ id: z.uuid() });
const assignmentIdParam = z.object({ id: z.uuid(), assignmentId: z.uuid() });

// Mounted at /api/org-units
export const assignmentsRouter = Router();

assignmentsRouter.get(
  "/:id/assignments",
  requireAuth,
  validate({ params: orgUnitIdParam }),
  async (req, res) => {
    const data = await assignmentService.listByOrgUnit(req.params.id);
    res.json({ data });
  },
);

assignmentsRouter.get(
  "/:id/assignable-employees",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: orgUnitIdParam, query: assignableEmployeesQuerySchema }),
  async (req, res) => {
    const data = await assignmentService.listAssignableEmployees(req.params.id, req.query);
    res.json({ data });
  },
);

assignmentsRouter.post(
  "/:id/assignments",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: orgUnitIdParam, body: createAssignmentSchema }),
  async (req, res) => {
    const data = await assignmentService.appoint(req.params.id, req.body, req.user.id);
    res.json({ data });
  },
);

assignmentsRouter.delete(
  "/:id/assignments/:assignmentId",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: assignmentIdParam }),
  async (req, res) => {
    const data = await assignmentService.dismiss(
      req.params.id,
      req.params.assignmentId,
      req.user.id,
    );
    res.json({ data });
  },
);
