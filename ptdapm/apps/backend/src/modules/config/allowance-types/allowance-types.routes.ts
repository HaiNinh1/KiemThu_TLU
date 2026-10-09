import {
  createAllowanceTypeSchema,
  dropdownQuerySchema,
  idParamSchema,
  paginationSchema,
  updateAllowanceTypeSchema,
} from "@hrms/shared";
import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../../common/middleware/auth";
import { requireRole } from "../../../common/middleware/require-role";
import { validate } from "../../../common/middleware/validate";
import * as allowanceTypeService from "./allowance-type.service";

const listQuerySchema = paginationSchema.extend({
  search: z.string().optional(),
});

// Mounted at /api/config/allowance-types
export const allowanceTypesRouter = Router();

// "/dropdown" must be registered before "/:id"
allowanceTypesRouter.get(
  "/dropdown",
  requireAuth,
  validate({ query: dropdownQuerySchema }),
  async (req, res) => {
    const data = await allowanceTypeService.dropdown(req.query.search, req.query.limit);
    res.json({ data });
  },
);

allowanceTypesRouter.get(
  "/",
  requireAuth,
  validate({ query: listQuerySchema }),
  async (req, res) => {
    const data = await allowanceTypeService.list(
      req.query.page,
      req.query.pageSize,
      req.query.search,
    );
    res.json({ data });
  },
);

allowanceTypesRouter.get(
  "/:id",
  requireAuth,
  validate({ params: idParamSchema }),
  async (req, res) => {
    const data = await allowanceTypeService.getById(req.params.id);
    res.json({ data });
  },
);

allowanceTypesRouter.post(
  "/",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ body: createAllowanceTypeSchema }),
  async (req, res) => {
    const data = await allowanceTypeService.create(req.body);
    res.json({ data });
  },
);

allowanceTypesRouter.put(
  "/:id",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  validate({ params: idParamSchema, body: updateAllowanceTypeSchema }),
  async (req, res) => {
    const data = await allowanceTypeService.update(req.params.id, req.body);
    res.json({ data });
  },
);
