import {
  EMPLOYEE_PROFILE_MANAGE_ROLES,
  createForeignWorkPermitSchema,
  employeeIdParamSchema,
  idParamSchema,
  paginationSchema,
  updateForeignWorkPermitSchema,
} from "@hrms/shared";
import { Router } from "express";
import { requireAuth } from "../../common/middleware/auth";
import { requireRole } from "../../common/middleware/require-role";
import { validate } from "../../common/middleware/validate";
import { requireEmployeeViewAccess } from "../employees/employee-access";
import * as foreignWorkPermitService from "./foreign-work-permit.service";

// Mounted at /api/employees/:employeeId/foreign-work-permits
// mergeParams lets this router read :employeeId from the mount path.
export const foreignWorkPermitsRouter = Router({ mergeParams: true });

const itemParamsSchema = employeeIdParamSchema.merge(idParamSchema);

foreignWorkPermitsRouter.get(
  "/",
  requireAuth,
  requireEmployeeViewAccess,
  validate({ params: employeeIdParamSchema, query: paginationSchema }),
  async (req, res) => {
    const data = await foreignWorkPermitService.listByEmployee(
      req.params.employeeId,
      req.query.page,
      req.query.pageSize,
    );
    res.json({ data });
  },
);

foreignWorkPermitsRouter.post(
  "/",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: employeeIdParamSchema, body: createForeignWorkPermitSchema }),
  async (req, res) => {
    const data = await foreignWorkPermitService.create(req.params.employeeId, req.body);
    res.json({ data });
  },
);

foreignWorkPermitsRouter.put(
  "/:id",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: itemParamsSchema, body: updateForeignWorkPermitSchema }),
  async (req, res) => {
    const data = await foreignWorkPermitService.update(
      req.params.employeeId,
      req.params.id,
      req.body,
    );
    res.json({ data });
  },
);

foreignWorkPermitsRouter.delete(
  "/:id",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: itemParamsSchema }),
  async (req, res) => {
    const data = await foreignWorkPermitService.remove(req.params.employeeId, req.params.id);
    res.json({ data });
  },
);
