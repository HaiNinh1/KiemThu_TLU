import {
  EMPLOYEE_PROFILE_MANAGE_ROLES,
  createEmployeeFamilyMemberSchema,
  employeeIdParamSchema,
  idParamSchema,
  paginationSchema,
  updateEmployeeFamilyMemberSchema,
} from "@hrms/shared";
import { Router } from "express";
import { requireAuth } from "../../common/middleware/auth";
import { requireRole } from "../../common/middleware/require-role";
import { validate } from "../../common/middleware/validate";
import { requireEmployeeViewAccess } from "../employees/employee-access";
import * as familyMemberService from "./family-member.service";

// Mounted at /api/employees/:employeeId/family-members
// mergeParams lets this router read :employeeId from the mount path.
export const familyMembersRouter = Router({ mergeParams: true });

const itemParamsSchema = employeeIdParamSchema.merge(idParamSchema);

familyMembersRouter.get(
  "/",
  requireAuth,
  requireEmployeeViewAccess,
  validate({ params: employeeIdParamSchema, query: paginationSchema }),
  async (req, res) => {
    const data = await familyMemberService.listByEmployee(
      req.params.employeeId,
      req.query.page,
      req.query.pageSize,
    );
    res.json({ data });
  },
);

familyMembersRouter.post(
  "/",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: employeeIdParamSchema, body: createEmployeeFamilyMemberSchema }),
  async (req, res) => {
    const data = await familyMemberService.create(req.params.employeeId, req.body);
    res.json({ data });
  },
);

familyMembersRouter.put(
  "/:id",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: itemParamsSchema, body: updateEmployeeFamilyMemberSchema }),
  async (req, res) => {
    const data = await familyMemberService.update(req.params.employeeId, req.params.id, req.body);
    res.json({ data });
  },
);

familyMembersRouter.delete(
  "/:id",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: itemParamsSchema }),
  async (req, res) => {
    const data = await familyMemberService.remove(req.params.employeeId, req.params.id);
    res.json({ data });
  },
);
