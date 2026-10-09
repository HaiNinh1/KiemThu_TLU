import {
  CONTRACT_DOC_STATUS_CODES,
  EMPLOYEE_PROFILE_MANAGE_ROLES,
  EMPLOYEE_PROFILE_VIEW_ROLES,
  contractEligibilityQuerySchema,
  contractIdParamSchema,
  createContractAppendixSchema,
  createEmploymentContractSchema,
  employeeIdParamSchema,
  idParamSchema,
  paginationSchema,
  terminateContractSchema,
  updateContractAppendixSchema,
  updateEmploymentContractSchema,
} from "@hrms/shared";
import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../common/middleware/auth";
import { requireRole } from "../../common/middleware/require-role";
import { validate } from "../../common/middleware/validate";
import * as appendixService from "./contract-appendix.service";
import * as contractService from "./contract.service";

const contractListQuerySchema = paginationSchema.extend({
  status: z.enum(CONTRACT_DOC_STATUS_CODES).optional(),
});

const contractParamsSchema = employeeIdParamSchema.merge(contractIdParamSchema);

// ── Contracts ── mounted at /api/employees/:employeeId/contracts
export const contractsRouter = Router({ mergeParams: true });

contractsRouter.get(
  "/",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_VIEW_ROLES),
  validate({ params: employeeIdParamSchema, query: contractListQuerySchema }),
  async (req, res) => {
    const { page, pageSize, status } = req.query;
    const data = await contractService.listByEmployee(
      req.params.employeeId,
      page,
      pageSize,
      status,
    );
    res.json({ data });
  },
);

contractsRouter.get(
  "/:contractId",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_VIEW_ROLES),
  validate({ params: contractParamsSchema }),
  async (req, res) => {
    const { employeeId, contractId } = req.params;
    const data = await contractService.getByIdForEmployee(employeeId, contractId);
    res.json({ data });
  },
);

contractsRouter.post(
  "/",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: employeeIdParamSchema, body: createEmploymentContractSchema }),
  async (req, res) => {
    const data = await contractService.create(req.params.employeeId, req.body, req.user.id);
    res.json({ data });
  },
);

contractsRouter.put(
  "/:contractId",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: contractParamsSchema, body: updateEmploymentContractSchema }),
  async (req, res) => {
    const { employeeId, contractId } = req.params;
    const data = await contractService.update(employeeId, contractId, req.body, req.user.id);
    res.json({ data });
  },
);

// UC 1.28 Chấm dứt hợp đồng trước hạn
contractsRouter.post(
  "/:contractId/terminate",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: contractParamsSchema, body: terminateContractSchema }),
  async (req, res) => {
    const { employeeId, contractId } = req.params;
    const data = await contractService.terminate(employeeId, contractId, req.body, req.user.id);
    res.json({ data });
  },
);

contractsRouter.delete(
  "/:contractId",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: contractParamsSchema }),
  async (req, res) => {
    const { employeeId, contractId } = req.params;
    const data = await contractService.remove(employeeId, contractId);
    res.json({ data });
  },
);

// ── Contract appendices ── mounted at /api/employees/:employeeId/contracts/:contractId/appendices
export const contractAppendicesRouter = Router({ mergeParams: true });

const appendixItemParamsSchema = contractParamsSchema.merge(idParamSchema);

contractAppendicesRouter.get(
  "/",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_VIEW_ROLES),
  validate({ params: contractParamsSchema, query: paginationSchema }),
  async (req, res) => {
    const data = await appendixService.listByContract(
      req.params.employeeId,
      req.params.contractId,
      req.query.page,
      req.query.pageSize,
    );
    res.json({ data });
  },
);

contractAppendicesRouter.get(
  "/:id",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_VIEW_ROLES),
  validate({ params: appendixItemParamsSchema }),
  async (req, res) => {
    const { employeeId, contractId, id } = req.params;
    const data = await appendixService.getById(employeeId, contractId, id);
    res.json({ data });
  },
);

contractAppendicesRouter.post(
  "/",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: contractParamsSchema, body: createContractAppendixSchema }),
  async (req, res) => {
    const { employeeId, contractId } = req.params;
    const data = await appendixService.create(employeeId, contractId, req.body, req.user.id);
    res.json({ data });
  },
);

contractAppendicesRouter.put(
  "/:id",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: appendixItemParamsSchema, body: updateContractAppendixSchema }),
  async (req, res) => {
    const { employeeId, contractId, id } = req.params;
    const data = await appendixService.update(employeeId, contractId, id, req.body);
    res.json({ data });
  },
);

contractAppendicesRouter.delete(
  "/:id",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: appendixItemParamsSchema }),
  async (req, res) => {
    const { employeeId, contractId, id } = req.params;
    const data = await appendixService.remove(employeeId, contractId, id);
    res.json({ data });
  },
);

// ── UC 1.25 eligibility check ── mounted at /api/contracts
export const contractChecksRouter = Router();

contractChecksRouter.get(
  "/eligibility",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ query: contractEligibilityQuerySchema }),
  async (req, res) => {
    const data = await contractService.checkEligibility(
      req.query.employeeCode,
      req.query.contractTypeId,
    );
    res.json({ data });
  },
);
