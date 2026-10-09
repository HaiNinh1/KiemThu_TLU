import {
  ACADEMIC_RANK_CODES,
  CONTRACT_STATUS_CODES,
  EMPLOYEE_PROFILE_MANAGE_ROLES,
  EMPLOYEE_PROFILE_VIEW_ROLES,
  GENDER_CODES,
  WORK_STATUS_CODES,
  createEmployeeSchema,
  dropdownQuerySchema,
  paginationSchema,
  updateEmployeeSchema,
} from "@hrms/shared";
import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../common/middleware/auth";
import { requireRole } from "../../common/middleware/require-role";
import { toWebFile, upload } from "../../common/middleware/upload";
import { validate } from "../../common/middleware/validate";
import { BadRequestError, NotFoundError } from "../../common/utils/errors";
import { EMPLOYEE_NOT_FOUND_MESSAGE } from "./employee-access";
import * as employeeService from "./employee.service";

const listQuerySchema = paginationSchema.extend({
  search: z.string().optional(),
  orgUnitId: z.string().optional(),
  workStatus: z.enum(WORK_STATUS_CODES).optional(),
  contractStatus: z.enum(CONTRACT_STATUS_CODES).optional(),
  gender: z.enum(GENDER_CODES).optional(),
  academicRank: z.enum(ACADEMIC_RANK_CODES).optional(),
  positionTitle: z.string().optional(),
});

const employeeDropdownQuerySchema = dropdownQuerySchema.extend({
  orgUnitId: z.string().uuid().optional(),
  workStatus: z.enum(WORK_STATUS_CODES).optional(),
});

const employeeIdParamSchema = z.object({ employeeId: z.string().uuid() });

// Mounted at /api/employees
// Fixed paths ("/me", "/import/...", "/dropdown") must come before "/:employeeId".
export const employeesRouter = Router();

// Self view (UC 1.35): evaluations are filtered as for an employee, whatever the user's role.
employeesRouter.get("/me", requireAuth, async (req, res) => {
  const { user } = req;
  if (user.employeeId) {
    const data = await employeeService.getAggregateById(user.employeeId, "EMPLOYEE");
    res.json({ data });
    return;
  }

  const employee = await employeeService.getByEmail(user.email ?? "");
  if (!employee) throw new NotFoundError(EMPLOYEE_NOT_FOUND_MESSAGE);
  const data = await employeeService.getAggregateById(employee.id, "EMPLOYEE");
  res.json({ data });
});

employeesRouter.get(
  "/import/template",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  async (_req, res) => {
    const data = await employeeService.generateImportTemplate();
    res.set({
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": 'attachment; filename="import-template.xlsx"',
    });
    res.send(Buffer.from(data));
  },
);

employeesRouter.post(
  "/import",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  upload.single("file"),
  async (req, res) => {
    if (!req.file) throw new BadRequestError("File không được để trống");
    const file = toWebFile(req.file);
    if (!file.name.toLowerCase().endsWith(".xlsx")) {
      throw new BadRequestError("Định dạng file không hợp lệ. Chỉ chấp nhận file Excel (.xlsx)");
    }
    if (file.size > 5 * 1024 * 1024) {
      throw new BadRequestError("File quá lớn (tối đa 5MB)");
    }
    const buffer = await file.arrayBuffer();
    const data = await employeeService.importFromExcel(buffer, req.user.id);
    res.json({ data });
  },
);

employeesRouter.get(
  "/",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_VIEW_ROLES),
  validate({ query: listQuerySchema }),
  async (req, res) => {
    const q = req.query;
    const data = await employeeService.list(
      q.page,
      q.pageSize,
      q.search,
      q.orgUnitId,
      q.workStatus as Parameters<typeof employeeService.list>[4],
      q.contractStatus as Parameters<typeof employeeService.list>[5],
      q.gender as Parameters<typeof employeeService.list>[6],
      q.academicRank as Parameters<typeof employeeService.list>[7],
      q.positionTitle,
    );
    res.json({ data });
  },
);

employeesRouter.get(
  "/dropdown",
  requireAuth,
  validate({ query: employeeDropdownQuerySchema }),
  async (req, res) => {
    const q = req.query;
    const data = await employeeService.dropdown(
      q.search,
      q.limit,
      q.workStatus as Parameters<typeof employeeService.dropdown>[2],
      q.orgUnitId,
    );
    res.json({ data });
  },
);

// UC 1.40: tra cứu nhân sự theo mã cán bộ trước khi ghi nhận đánh giá.
employeesRouter.get(
  "/by-code/:staffCode",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: z.object({ staffCode: z.string().trim().min(1).max(30) }) }),
  async (req, res) => {
    const data = await employeeService.getByStaffCode(req.params.staffCode);
    res.json({ data });
  },
);

employeesRouter.get(
  "/:employeeId",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_VIEW_ROLES),
  validate({ params: employeeIdParamSchema }),
  async (req, res) => {
    const data = await employeeService.getAggregateById(req.params.employeeId, req.user.role);
    res.json({ data });
  },
);

employeesRouter.post(
  "/",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ body: createEmployeeSchema }),
  async (req, res) => {
    const data = await employeeService.create(req.body, req.user.id);
    res.json({ data });
  },
);

employeesRouter.put(
  "/:employeeId",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: employeeIdParamSchema, body: updateEmployeeSchema }),
  async (req, res) => {
    const data = await employeeService.update(req.params.employeeId, req.body);
    res.json({ data });
  },
);

employeesRouter.delete(
  "/:employeeId",
  requireAuth,
  requireRole(...EMPLOYEE_PROFILE_MANAGE_ROLES),
  validate({ params: employeeIdParamSchema }),
  async (req, res) => {
    const data = await employeeService.remove(req.params.employeeId);
    res.json({ data });
  },
);
