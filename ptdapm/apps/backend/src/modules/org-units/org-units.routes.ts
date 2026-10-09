import {
  createOrgUnitSchema,
  dropdownQuerySchema,
  idParamSchema,
  updateOrgUnitSchema,
} from "@hrms/shared";
import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../common/middleware/auth";
import { requireRole } from "../../common/middleware/require-role";
import { validate } from "../../common/middleware/validate";
import * as assignmentService from "../assignments/assignment.service";
import * as orgUnitService from "./org-unit.service";

// Mounted at /api/org-units
// The other assignment routes (list/appoint/dismiss) live in assignments.routes.ts.
export const orgUnitsRouter = Router();

// "/tree" and "/dropdown" must be registered before "/:id", otherwise "/:id" would catch them.
orgUnitsRouter.get("/tree", requireAuth, async (_req, res) => {
  const data = await orgUnitService.getTree();
  res.json({ data });
});

orgUnitsRouter.get(
  "/dropdown",
  requireAuth,
  validate({ query: dropdownQuerySchema }),
  async (req, res) => {
    const data = await orgUnitService.dropdown(req.query.search, req.query.limit);
    res.json({ data });
  },
);

orgUnitsRouter.get("/:id", requireAuth, validate({ params: idParamSchema }), async (req, res) => {
  const data = await orgUnitService.getDetail(req.params.id);
  res.json({ data });
});

orgUnitsRouter.post(
  "/",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ body: createOrgUnitSchema }),
  async (req, res) => {
    const data = await orgUnitService.create(req.body, req.user.id);
    res.json({ data });
  },
);

orgUnitsRouter.put(
  "/:id",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: idParamSchema, body: updateOrgUnitSchema }),
  async (req, res) => {
    const data = await orgUnitService.update(req.params.id, req.body);
    res.json({ data });
  },
);

orgUnitsRouter.post(
  "/:id/dissolve",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  // Body được parse trong service để giữ đúng thứ tự kiểm tra của UC 1.10
  validate({ params: idParamSchema }),
  async (req, res) => {
    const data = await orgUnitService.dissolve(req.params.id, req.body, req.user.id);
    res.json({ data });
  },
);

orgUnitsRouter.post(
  "/:id/merge",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  // Body được parse trong service để giữ đúng thứ tự kiểm tra của UC 1.12
  validate({ params: idParamSchema }),
  async (req, res) => {
    const data = await orgUnitService.merge(req.params.id, req.body, req.user.id);
    res.json({ data });
  },
);

orgUnitsRouter.post(
  "/:id/assignments/:assignmentId/end",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: z.object({ id: z.uuid(), assignmentId: z.uuid() }) }),
  async (req, res) => {
    const data = await assignmentService.dismissAssignment(
      req.params.id,
      req.params.assignmentId,
      req.user.id,
    );
    res.json({ data });
  },
);
