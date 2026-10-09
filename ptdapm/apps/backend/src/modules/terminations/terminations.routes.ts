import {
  EMPLOYEE_PROFILE_MANAGE_ROLES,
  createTerminationSchema,
  employeeIdParamSchema,
} from "@hrms/shared";
import { Router } from "express";
import { requireAuth } from "../../common/middleware/auth";
import { requireRole } from "../../common/middleware/require-role";
import { validate } from "../../common/middleware/validate";
import { requireEmployeeViewAccess } from "../employees/employee-access";
import * as terminationService from "./termination.service";

// Mounted at /api/employees/:employeeId
export const terminationsRouter = Router({ mergeParams: true });

// Latest termination record; HR (TCCB/TCKT) or the employee themself.
terminationsRouter.get(
  "/termination",
  requireAuth,
  requireEmployeeViewAccess,
  validate({ params: employeeIdParamSchema }),
  async (req, res) => {
    const data = await terminationService.getByEmployeeId(req.params.employeeId);
    res.json({ data });
  },
);

// UC 1.33 — đánh dấu thôi việc (TCCB).
terminationsRouter.post(
  "/terminate",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: employeeIdParamSchema, body: createTerminationSchema }),
  async (req, res) => {
    const data = await terminationService.terminate(req.params.employeeId, req.body, req.user.id);
    res.json({ data });
  },
);
