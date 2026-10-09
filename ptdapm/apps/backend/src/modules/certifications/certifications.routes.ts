import {
  EMPLOYEE_PROFILE_MANAGE_ROLES,
  createEmployeeCertificationSchema,
  employeeIdParamSchema,
  idParamSchema,
  paginationSchema,
  updateEmployeeCertificationSchema,
} from "@hrms/shared";
import { Router } from "express";
import { requireAuth } from "../../common/middleware/auth";
import { requireRole } from "../../common/middleware/require-role";
import { validate } from "../../common/middleware/validate";
import { requireEmployeeViewAccess } from "../employees/employee-access";
import * as certificationService from "./certification.service";

// Mounted at /api/employees/:employeeId/certifications
// mergeParams lets this router read :employeeId from the mount path.
export const certificationsRouter = Router({ mergeParams: true });

const itemParamsSchema = employeeIdParamSchema.merge(idParamSchema);

certificationsRouter.get(
  "/",
  requireAuth,
  requireEmployeeViewAccess,
  validate({ params: employeeIdParamSchema, query: paginationSchema }),
  async (req, res) => {
    const data = await certificationService.listByEmployee(
      req.params.employeeId,
      req.query.page,
      req.query.pageSize,
    );
    res.json({ data });
  },
);

certificationsRouter.post(
  "/",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: employeeIdParamSchema, body: createEmployeeCertificationSchema }),
  async (req, res) => {
    const data = await certificationService.create(req.params.employeeId, req.body);
    res.json({ data });
  },
);

certificationsRouter.put(
  "/:id",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: itemParamsSchema, body: updateEmployeeCertificationSchema }),
  async (req, res) => {
    const data = await certificationService.update(req.params.employeeId, req.params.id, req.body);
    res.json({ data });
  },
);

certificationsRouter.delete(
  "/:id",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: itemParamsSchema }),
  async (req, res) => {
    const data = await certificationService.remove(req.params.employeeId, req.params.id);
    res.json({ data });
  },
);
