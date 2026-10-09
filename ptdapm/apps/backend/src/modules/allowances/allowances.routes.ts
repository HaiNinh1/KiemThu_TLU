import {
  EMPLOYEE_PROFILE_MANAGE_ROLES,
  createEmployeeAllowanceSchema,
  employeeIdParamSchema,
  idParamSchema,
  paginationSchema,
  updateEmployeeAllowanceSchema,
} from "@hrms/shared";
import { Router } from "express";
import { requireAuth } from "../../common/middleware/auth";
import { requireRole } from "../../common/middleware/require-role";
import { validate } from "../../common/middleware/validate";
import { requireEmployeeViewAccess } from "../employees/employee-access";
import * as allowanceService from "./allowance.service";

// Mounted at /api/employees/:employeeId/allowances
// mergeParams lets this router read :employeeId from the mount path.
export const allowancesRouter = Router({ mergeParams: true });

const itemParamsSchema = employeeIdParamSchema.merge(idParamSchema);

allowancesRouter.get(
  "/",
  requireAuth,
  requireEmployeeViewAccess,
  validate({ params: employeeIdParamSchema, query: paginationSchema }),
  async (req, res) => {
    const data = await allowanceService.listByEmployee(
      req.params.employeeId,
      req.query.page,
      req.query.pageSize,
    );
    res.json({ data });
  },
);

allowancesRouter.post(
  "/",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: employeeIdParamSchema, body: createEmployeeAllowanceSchema }),
  async (req, res) => {
    const data = await allowanceService.create(req.params.employeeId, req.body);
    res.json({ data });
  },
);

allowancesRouter.put(
  "/:id",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: itemParamsSchema, body: updateEmployeeAllowanceSchema }),
  async (req, res) => {
    const data = await allowanceService.update(req.params.employeeId, req.params.id, req.body);
    res.json({ data });
  },
);

allowancesRouter.delete(
  "/:id",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: itemParamsSchema }),
  async (req, res) => {
    const data = await allowanceService.remove(req.params.employeeId, req.params.id);
    res.json({ data });
  },
);
