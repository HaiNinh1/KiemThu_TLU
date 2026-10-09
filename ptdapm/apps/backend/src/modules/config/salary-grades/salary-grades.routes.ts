import {
  createSalaryGradeSchema,
  createSalaryGradeStepSchema,
  dropdownQuerySchema,
  paginationSchema,
  updateSalaryGradeSchema,
  updateSalaryGradeStepSchema,
} from "@hrms/shared";
import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../../common/middleware/auth";
import { requireRole } from "../../../common/middleware/require-role";
import { validate } from "../../../common/middleware/validate";
import * as salaryGradeService from "./salary-grade.service";

const listQuerySchema = paginationSchema.extend({
  search: z.string().optional(),
});

const stepListQuerySchema = z.object({
  activeOnly: z.coerce.boolean().optional().default(false),
});

const gradeIdParam = z.object({ id: z.uuid() });
const stepIdParam = z.object({ id: z.uuid(), stepId: z.uuid() });

// Mounted at /api/config/salary-grades
export const salaryGradesRouter = Router();

// "/dropdown" must be registered before "/:id"
salaryGradesRouter.get(
  "/dropdown",
  requireAuth,
  validate({ query: dropdownQuerySchema }),
  async (req, res) => {
    const data = await salaryGradeService.dropdown(req.query.search, req.query.limit);
    res.json({ data });
  },
);

salaryGradesRouter.get("/", requireAuth, validate({ query: listQuerySchema }), async (req, res) => {
  const data = await salaryGradeService.list(req.query.page, req.query.pageSize, req.query.search);
  res.json({ data });
});

salaryGradesRouter.get(
  "/:id",
  requireAuth,
  validate({ params: gradeIdParam }),
  async (req, res) => {
    const data = await salaryGradeService.getById(req.params.id);
    res.json({ data });
  },
);

salaryGradesRouter.post(
  "/",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ body: createSalaryGradeSchema }),
  async (req, res) => {
    const data = await salaryGradeService.create(req.body);
    res.json({ data });
  },
);

salaryGradesRouter.put(
  "/:id",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: gradeIdParam, body: updateSalaryGradeSchema }),
  async (req, res) => {
    const data = await salaryGradeService.update(req.params.id, req.body);
    res.json({ data });
  },
);

salaryGradesRouter.delete(
  "/:id",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: gradeIdParam }),
  async (req, res) => {
    const data = await salaryGradeService.remove(req.params.id);
    res.json({ data });
  },
);

// ── Steps ────────────────────────────────────────────────────────────────

salaryGradesRouter.get(
  "/:id/steps",
  requireAuth,
  validate({ params: gradeIdParam, query: stepListQuerySchema }),
  async (req, res) => {
    const data = await salaryGradeService.listSteps(req.params.id, req.query.activeOnly);
    res.json({ data });
  },
);

salaryGradesRouter.post(
  "/:id/steps",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: gradeIdParam, body: createSalaryGradeStepSchema }),
  async (req, res) => {
    const data = await salaryGradeService.createStep(req.params.id, req.body, req.user.id);
    res.json({ data });
  },
);

salaryGradesRouter.put(
  "/:id/steps/:stepId",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: stepIdParam, body: updateSalaryGradeStepSchema }),
  async (req, res) => {
    const data = await salaryGradeService.updateStep(
      req.params.id,
      req.params.stepId,
      req.body,
      req.user.id,
    );
    res.json({ data });
  },
);

salaryGradesRouter.delete(
  "/:id/steps/:stepId",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: stepIdParam }),
  async (req, res) => {
    const data = await salaryGradeService.removeStep(req.params.id, req.params.stepId);
    res.json({ data });
  },
);
