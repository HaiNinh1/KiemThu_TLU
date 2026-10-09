import {
  createContractTypeSchema,
  dropdownQuerySchema,
  idParamSchema,
  paginationSchema,
  setCatalogStatusSchema,
  updateContractTypeSchema,
} from "@hrms/shared";
import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../../common/middleware/auth";
import { requireRole } from "../../../common/middleware/require-role";
import { validate } from "../../../common/middleware/validate";
import * as contractTypeService from "./contract-type.service";

const listQuerySchema = paginationSchema.extend({
  search: z.string().optional(),
});

// Mounted at /api/config/contract-types
export const contractTypesRouter = Router();

// "/dropdown" must be registered before "/:id"
contractTypesRouter.get(
  "/dropdown",
  requireAuth,
  validate({ query: dropdownQuerySchema }),
  async (req, res) => {
    const data = await contractTypeService.dropdown(req.query.search, req.query.limit);
    res.json({ data });
  },
);

contractTypesRouter.get(
  "/",
  requireAuth,
  validate({ query: listQuerySchema }),
  async (req, res) => {
    const data = await contractTypeService.list(
      req.query.page,
      req.query.pageSize,
      req.query.search,
    );
    res.json({ data });
  },
);

contractTypesRouter.get(
  "/:id",
  requireAuth,
  validate({ params: idParamSchema }),
  async (req, res) => {
    const data = await contractTypeService.getById(req.params.id);
    res.json({ data });
  },
);

contractTypesRouter.post(
  "/",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ body: createContractTypeSchema }),
  async (req, res) => {
    const data = await contractTypeService.create(req.body, req.user.id);
    res.json({ data });
  },
);

contractTypesRouter.put(
  "/:id",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: idParamSchema, body: updateContractTypeSchema }),
  async (req, res) => {
    const data = await contractTypeService.update(req.params.id, req.body, req.user.id);
    res.json({ data });
  },
);

contractTypesRouter.patch(
  "/:id/status",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: idParamSchema, body: setCatalogStatusSchema }),
  async (req, res) => {
    const data = await contractTypeService.setStatus(req.params.id, req.body.status, req.user.id);
    res.json({ data });
  },
);

contractTypesRouter.delete(
  "/:id",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: idParamSchema }),
  async (req, res) => {
    const data = await contractTypeService.remove(req.params.id);
    res.json({ data });
  },
);
