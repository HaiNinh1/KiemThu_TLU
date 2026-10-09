import { z } from "zod";
import { ORG_UNIT_TYPE_CODES } from "../constants/enums";
import { POSITION_TITLES } from "../constants/positions";

const orgUnitTypeSchema = z.enum(ORG_UNIT_TYPE_CODES, { error: "Vui lòng chọn loại đơn vị" });

/** Ngày hiện tại theo giờ địa phương, dạng YYYY-MM-DD. */
export const getTodayDateString = (now = new Date()) =>
  `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

export const isTodayOrFutureDateString = (value: string, now = new Date()) =>
  value >= getTodayDateString(now);

// ---------------------------------------------------------------------------
// Org Units
// ---------------------------------------------------------------------------
export const createOrgUnitSchema = z.object({
  parentId: z.string().uuid().nullable().optional(),
  unitCode: z
    .string({ error: "Mã đơn vị không được để trống" })
    .min(1, "Mã đơn vị không được để trống")
    .max(50, "Mã đơn vị không được vượt quá 50 ký tự"),
  unitName: z
    .string({ error: "Tên đơn vị không được để trống" })
    .min(1, "Tên đơn vị không được để trống")
    .max(255, "Tên đơn vị không được vượt quá 255 ký tự"),
  unitType: orgUnitTypeSchema,
  foundedOn: z.string().optional(),
  address: z.string().optional(),
  officeAddress: z.string().optional(),
  email: z.string().email("Email không hợp lệ").optional().or(z.literal("")),
  phone: z
    .string()
    .regex(/^[0-9]*$/, "Số điện thoại chỉ được nhập số")
    .optional()
    .or(z.literal("")),
  website: z.string().optional(),
  isLeafConfirmed: z.boolean().default(false),
});

export type CreateOrgUnitInput = z.infer<typeof createOrgUnitSchema>;

export const updateOrgUnitSchema = z.object({
  unitName: z
    .string({ error: "Tên đơn vị không được để trống" })
    .min(1, "Tên đơn vị không được để trống")
    .max(255, "Tên đơn vị không được vượt quá 255 ký tự")
    .optional(),
  unitType: orgUnitTypeSchema.optional(),
  foundedOn: z.string().optional(),
  address: z.string().optional(),
  officeAddress: z.string().optional(),
  email: z.string().email("Email không hợp lệ").optional().or(z.literal("")),
  phone: z
    .string()
    .regex(/^[0-9]*$/, "Số điện thoại chỉ được nhập số")
    .optional()
    .or(z.literal("")),
  website: z.string().optional(),
  isLeafConfirmed: z.boolean().optional(),
});

export type UpdateOrgUnitInput = z.infer<typeof updateOrgUnitSchema>;

const isValidDateString = (value: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
};

const requiredDateSchema = (label: string) =>
  z
    .string({ error: `${label} không được để trống` })
    .min(1, `${label} không được để trống`)
    .refine(isValidDateString, `${label} không hợp lệ`);

const decisionFields = {
  effectiveOn: requiredDateSchema("Ngày hiệu lực"),
  decisionNo: z
    .string({ error: "Số quyết định không được để trống" })
    .trim()
    .min(1, "Số quyết định không được để trống")
    .max(50, "Số quyết định không được vượt quá 50 ký tự"),
  decisionOn: requiredDateSchema("Ngày quyết định"),
  decisionFileId: z.uuid({ error: "Vui lòng đính kèm file quyết định" }),
  note: z.string().nullish(),
};

/** Lý do giải thể theo UC 1.10. */
export const DISSOLVE_REASON_CODES = ["GIAI_THE", "TAI_CO_CAU", "KHAC"] as const;
/** Lý do sáp nhập. */
export const MERGE_REASON_CODES = ["SAP_NHAP", "TAI_CO_CAU", "KHAC"] as const;

export const dissolveOrgUnitSchema = z.object({
  ...decisionFields,
  reason: z.enum(DISSOLVE_REASON_CODES, { error: "Vui lòng chọn lý do giải thể" }),
  // Chỉ bắt buộc khi đơn vị có đơn vị trực thuộc — kiểm tra trong service.
  childAction: z.enum(["dissolve_all", "reassign"]).nullish(),
  newParentId: z.uuid().nullish(),
});

export type DissolveOrgUnitInput = z.infer<typeof dissolveOrgUnitSchema>;

export const mergeOrgUnitSchema = z.object({
  ...decisionFields,
  reason: z.enum(MERGE_REASON_CODES, { error: "Vui lòng chọn lý do sáp nhập" }),
  targetOrgUnitId: z.uuid({ error: "Đơn vị nhận sáp nhập không được để trống" }),
});

export type MergeOrgUnitInput = z.infer<typeof mergeOrgUnitSchema>;

// ---------------------------------------------------------------------------
// Employee Assignments
// ---------------------------------------------------------------------------
export const createAssignmentSchema = z.object({
  employeeId: z.uuid({ error: "Mã nhân sự không được để trống" }),
  sourceOrgUnitId: z.uuid().optional().nullish(),
  positionTitle: z
    .string()
    .nullish()
    .refine(
      (val) => !val || (POSITION_TITLES as readonly string[]).includes(val),
      "Chức vụ không hợp lệ",
    ),
  startedOn: z
    .string({ error: "Ngày bắt đầu không được để trống" })
    .min(1, "Ngày bắt đầu không được để trống")
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Ngày bắt đầu không hợp lệ (YYYY-MM-DD)")
    .refine((val) => !Number.isNaN(Date.parse(val)), "Ngày bắt đầu không hợp lệ")
    .refine((val) => isTodayOrFutureDateString(val), "Ngày bắt đầu không được ở trong quá khứ"),
});

export type CreateAssignmentInput = z.infer<typeof createAssignmentSchema>;

export const assignableEmployeesQuerySchema = z.object({
  mode: z.enum(["new", "transfer"]).default("new"),
  sourceOrgUnitId: z.uuid().optional(),
  search: z.string().optional(),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export type AssignableEmployeesQuery = z.infer<typeof assignableEmployeesQuerySchema>;
