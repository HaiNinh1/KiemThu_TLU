import {
  EMPLOYEE_PROFILE_MANAGE_ROLES,
  createEmployeeBankAccountSchema,
  employeeIdParamSchema,
  idParamSchema,
  paginationSchema,
  updateEmployeeBankAccountSchema,
} from "@hrms/shared";
import { Router } from "express";
import { requireAuth } from "../../common/middleware/auth";
import { requireRole } from "../../common/middleware/require-role";
import { validate } from "../../common/middleware/validate";
import { requireEmployeeViewAccess } from "../employees/employee-access";
import * as bankAccountService from "./bank-account.service";

// Mounted at /api/employees/:employeeId/bank-accounts
// mergeParams lets this router read :employeeId from the mount path.
export const bankAccountsRouter = Router({ mergeParams: true });

const itemParamsSchema = employeeIdParamSchema.merge(idParamSchema);

bankAccountsRouter.get(
  "/",
  requireAuth,
  requireEmployeeViewAccess,
  validate({ params: employeeIdParamSchema, query: paginationSchema }),
  async (req, res) => {
    const data = await bankAccountService.listByEmployee(
      req.params.employeeId,
      req.query.page,
      req.query.pageSize,
    );
    res.json({ data });
  },
);

bankAccountsRouter.post(
  "/",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: employeeIdParamSchema, body: createEmployeeBankAccountSchema }),
  async (req, res) => {
    const data = await bankAccountService.create(req.params.employeeId, req.body);
    res.json({ data });
  },
);

bankAccountsRouter.put(
  "/:id",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: itemParamsSchema, body: updateEmployeeBankAccountSchema }),
  async (req, res) => {
    const data = await bankAccountService.update(req.params.employeeId, req.params.id, req.body);
    res.json({ data });
  },
);

bankAccountsRouter.delete(
  "/:id",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: itemParamsSchema }),
  async (req, res) => {
    const data = await bankAccountService.remove(req.params.employeeId, req.params.id);
    res.json({ data });
  },
);
