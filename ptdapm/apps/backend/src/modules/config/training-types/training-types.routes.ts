import { dropdownQuerySchema, paginationSchema } from "@hrms/shared";
import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../../common/middleware/auth";
import { validate } from "../../../common/middleware/validate";
import * as trainingTypeService from "./training-type.service";

const listQuerySchema = paginationSchema.extend({
  search: z.string().optional(),
});

// Mounted at /api/config/training-types
export const trainingTypesRouter = Router();

trainingTypesRouter.get(
  "/dropdown",
  requireAuth,
  validate({ query: dropdownQuerySchema }),
  async (req, res) => {
    const data = await trainingTypeService.dropdown(req.query.search, req.query.limit);
    res.json({ data });
  },
);

trainingTypesRouter.get(
  "/",
  requireAuth,
  validate({ query: listQuerySchema }),
  async (req, res) => {
    const data = await trainingTypeService.list(
      req.query.page,
      req.query.pageSize,
      req.query.search,
    );
    res.json({ data });
  },
);
