import {
  EMPLOYEE_PROFILE_MANAGE_ROLES,
  createEmployeePreviousJobSchema,
  employeeIdParamSchema,
  idParamSchema,
  paginationSchema,
  updateEmployeePreviousJobSchema,
} from "@hrms/shared";
import { Router } from "express";
import { requireAuth } from "../../common/middleware/auth";
import { requireRole } from "../../common/middleware/require-role";
import { validate } from "../../common/middleware/validate";
import { requireEmployeeViewAccess } from "../employees/employee-access";
import * as previousJobService from "./previous-job.service";

// Mounted at /api/employees/:employeeId/previous-jobs
// mergeParams lets this router read :employeeId from the mount path.
export const previousJobsRouter = Router({ mergeParams: true });

const itemParamsSchema = employeeIdParamSchema.merge(idParamSchema);

previousJobsRouter.get(
  "/",
  requireAuth,
  requireEmployeeViewAccess,
  validate({ params: employeeIdParamSchema, query: paginationSchema }),
  async (req, res) => {
    const data = await previousJobService.listByEmployee(
      req.params.employeeId,
      req.query.page,
      req.query.pageSize,
    );
    res.json({ data });
  },
);

previousJobsRouter.post(
  "/",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: employeeIdParamSchema, body: createEmployeePreviousJobSchema }),
  async (req, res) => {
    const data = await previousJobService.create(req.params.employeeId, req.body);
    res.json({ data });
  },
);

previousJobsRouter.put(
  "/:id",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: itemParamsSchema, body: updateEmployeePreviousJobSchema }),
  async (req, res) => {
    const data = await previousJobService.update(req.params.employeeId, req.params.id, req.body);
    res.json({ data });
  },
);

previousJobsRouter.delete(
  "/:id",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: itemParamsSchema }),
  async (req, res) => {
    const data = await previousJobService.remove(req.params.employeeId, req.params.id);
    res.json({ data });
  },
);
