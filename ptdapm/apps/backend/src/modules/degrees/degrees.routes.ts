import {
  EMPLOYEE_PROFILE_MANAGE_ROLES,
  createEmployeeDegreeSchema,
  employeeIdParamSchema,
  idParamSchema,
  paginationSchema,
  updateEmployeeDegreeSchema,
} from "@hrms/shared";
import { Router } from "express";
import { requireAuth } from "../../common/middleware/auth";
import { requireRole } from "../../common/middleware/require-role";
import { validate } from "../../common/middleware/validate";
import { requireEmployeeViewAccess } from "../employees/employee-access";
import * as degreeService from "./degree.service";

// Mounted at /api/employees/:employeeId/degrees
// mergeParams lets this router read :employeeId from the mount path.
export const degreesRouter = Router({ mergeParams: true });

const itemParamsSchema = employeeIdParamSchema.merge(idParamSchema);

degreesRouter.get(
  "/",
  requireAuth,
  requireEmployeeViewAccess,
  validate({ params: employeeIdParamSchema, query: paginationSchema }),
  async (req, res) => {
    const data = await degreeService.listByEmployee(
      req.params.employeeId,
      req.query.page,
      req.query.pageSize,
    );
    res.json({ data });
  },
);

degreesRouter.post(
  "/",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: employeeIdParamSchema, body: createEmployeeDegreeSchema }),
  async (req, res) => {
    const data = await degreeService.create(req.params.employeeId, req.body);
    res.json({ data });
  },
);

degreesRouter.put(
  "/:id",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: itemParamsSchema, body: updateEmployeeDegreeSchema }),
  async (req, res) => {
    const data = await degreeService.update(req.params.employeeId, req.params.id, req.body);
    res.json({ data });
  },
);

degreesRouter.delete(
  "/:id",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: itemParamsSchema }),
  async (req, res) => {
    const data = await degreeService.remove(req.params.employeeId, req.params.id);
    res.json({ data });
  },
);
