import {
  createAccountSchema,
  idParamSchema,
  listAccountsQuerySchema,
  setAccountStatusSchema,
  updateAccountSchema,
} from "@hrms/shared";
import { Router } from "express";
import { requireAuth } from "../../common/middleware/auth";
import { requireRole } from "../../common/middleware/require-role";
import { validate } from "../../common/middleware/validate";
import * as accountService from "./accounts.service";

// Mounted at /api/accounts
export const accountsRouter = Router();

accountsRouter.get(
  "/",
  requireAuth,
  requireRole("ADMIN"),
  validate({ query: listAccountsQuerySchema }),
  async (req, res) => {
    const { page, pageSize, search, role, status } = req.query;
    const data = await accountService.list(page, pageSize, search, role, status);
    res.json({ data });
  },
);

accountsRouter.get(
  "/:id",
  requireAuth,
  requireRole("ADMIN"),
  validate({ params: idParamSchema }),
  async (req, res) => {
    const data = await accountService.getById(req.params.id);
    res.json({ data });
  },
);

accountsRouter.post(
  "/",
  requireAuth,
  requireRole("ADMIN"),
  validate({ body: createAccountSchema }),
  async (req, res) => {
    const data = await accountService.create(req.body, req.user.id);
    res.json({ data });
  },
);

accountsRouter.put(
  "/:id",
  requireAuth,
  requireRole("ADMIN"),
  validate({ params: idParamSchema, body: updateAccountSchema }),
  async (req, res) => {
    const data = await accountService.update(req.params.id, req.body, req.user.id);
    res.json({ data });
  },
);

accountsRouter.patch(
  "/:id/status",
  requireAuth,
  requireRole("ADMIN"),
  validate({ params: idParamSchema, body: setAccountStatusSchema }),
  async (req, res) => {
    const data = await accountService.setStatus(req.params.id, req.body.status, req.user.id);
    res.json({ data });
  },
);
