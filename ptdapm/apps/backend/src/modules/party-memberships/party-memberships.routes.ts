import {
  EMPLOYEE_PROFILE_MANAGE_ROLES,
  createEmployeePartyMembershipSchema,
  employeeIdParamSchema,
  idParamSchema,
  paginationSchema,
  updateEmployeePartyMembershipSchema,
} from "@hrms/shared";
import { Router } from "express";
import { requireAuth } from "../../common/middleware/auth";
import { requireRole } from "../../common/middleware/require-role";
import { validate } from "../../common/middleware/validate";
import { requireEmployeeViewAccess } from "../employees/employee-access";
import * as partyMembershipService from "./party-membership.service";

// Mounted at /api/employees/:employeeId/party-memberships
// mergeParams lets this router read :employeeId from the mount path.
export const partyMembershipsRouter = Router({ mergeParams: true });

const itemParamsSchema = employeeIdParamSchema.merge(idParamSchema);

partyMembershipsRouter.get(
  "/",
  requireAuth,
  requireEmployeeViewAccess,
  validate({ params: employeeIdParamSchema, query: paginationSchema }),
  async (req, res) => {
    const data = await partyMembershipService.listByEmployee(
      req.params.employeeId,
      req.query.page,
      req.query.pageSize,
    );
    res.json({ data });
  },
);

partyMembershipsRouter.post(
  "/",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: employeeIdParamSchema, body: createEmployeePartyMembershipSchema }),
  async (req, res) => {
    const data = await partyMembershipService.create(req.params.employeeId, req.body);
    res.json({ data });
  },
);

partyMembershipsRouter.put(
  "/:id",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: itemParamsSchema, body: updateEmployeePartyMembershipSchema }),
  async (req, res) => {
    const data = await partyMembershipService.update(
      req.params.employeeId,
      req.params.id,
      req.body,
    );
    res.json({ data });
  },
);

partyMembershipsRouter.delete(
  "/:id",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: itemParamsSchema }),
  async (req, res) => {
    const data = await partyMembershipService.remove(req.params.employeeId, req.params.id);
    res.json({ data });
  },
);
