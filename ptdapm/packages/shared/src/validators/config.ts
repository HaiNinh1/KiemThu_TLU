import { z } from "zod";
import { CATALOG_STATUS_CODES } from "../constants/enums";

const catalogStatusSchema = z.enum(CATALOG_STATUS_CODES);

// ---------------------------------------------------------------------------
// Contract Types
// ---------------------------------------------------------------------------
const contractTypeFieldsSchema = z.object({
  contractTypeName: z
    .string({ error: "Tên loại hợp đồng không được để trống" })
    .min(1, "Tên loại hợp đồng không được để trống"),
  minMonths: z
    .number({ error: "Số tháng tối thiểu phải là một số" })
    .int({ error: "Số tháng tối thiểu phải là một số" })
    .min(0, "Số tháng tối thiểu phải lớn hơn hoặc bằng 0"),
  maxMonths: z
    .number({ error: "Số tháng tối đa phải là một số" })
    .int({ error: "Số tháng tối đa phải là một số" })
    .min(1, "Số tháng tối đa phải lớn hơn hoặc bằng 1"),
  maxRenewals: z
    .number({ error: "Số lần gia hạn tối đa phải là một số" })
    .int({ error: "Số lần gia hạn tối đa phải là một số" })
    .min(0, "Số lần gia hạn tối đa phải lớn hơn hoặc bằng 0"),
  renewalGraceDays: z
    .number({ error: "Số ngày cho phép gia hạn phải là một số" })
    .int({ error: "Số ngày cho phép gia hạn phải là một số" })
    .min(0, "Số ngày cho phép gia hạn phải lớn hơn hoặc bằng 0"),
});

function checkMonthRange(data: { minMonths: number; maxMonths: number }, ctx: z.RefinementCtx) {
  if (data.minMonths > data.maxMonths) {
    ctx.addIssue({
      code: "custom",
      message: "Số tháng tối thiểu không được lớn hơn số tháng tối đa",
      path: ["maxMonths"],
    });
  }
}

export const createContractTypeSchema = contractTypeFieldsSchema.superRefine(checkMonthRange);

export type CreateContractTypeInput = z.infer<typeof createContractTypeSchema>;

export const updateContractTypeSchema = contractTypeFieldsSchema
  .extend({ status: catalogStatusSchema.optional() })
  .superRefine(checkMonthRange);

export type UpdateContractTypeInput = z.infer<typeof updateContractTypeSchema>;

// UC 1.22 Thay đổi trạng thái danh mục ("Đang sử dụng" ↔ "Ngừng sử dụng")
export const setCatalogStatusSchema = z.object({
  status: catalogStatusSchema,
});

export type SetCatalogStatusInput = z.infer<typeof setCatalogStatusSchema>;

// ---------------------------------------------------------------------------
// Allowance Types
// ---------------------------------------------------------------------------
export const createAllowanceTypeSchema = z.object({
  allowanceName: z
    .string({ error: "Tên loại phụ cấp không được để trống" })
    .min(1, "Tên loại phụ cấp không được để trống"),
  defaultAmount: z.coerce
    .number({ error: "Mức phụ cấp phải là một số" })
    .min(0, "Mức phụ cấp phải lớn hơn hoặc bằng 0"),
  description: z.string().optional(),
  calcMethod: z.string().optional(),
});

export type CreateAllowanceTypeInput = z.infer<typeof createAllowanceTypeSchema>;

export const updateAllowanceTypeSchema = createAllowanceTypeSchema.partial().extend({
  status: catalogStatusSchema.optional(),
});

export type UpdateAllowanceTypeInput = z.infer<typeof updateAllowanceTypeSchema>;

// ---------------------------------------------------------------------------
// Salary Grades
// ---------------------------------------------------------------------------
export const createSalaryGradeSchema = z.object({
  gradeCode: z
    .string({ error: "Mã ngạch lương không được để trống" })
    .min(1, "Mã ngạch lương không được để trống"),
  gradeName: z
    .string({ error: "Tên ngạch lương không được để trống" })
    .min(1, "Tên ngạch lương không được để trống"),
});

export type CreateSalaryGradeInput = z.infer<typeof createSalaryGradeSchema>;

export const updateSalaryGradeSchema = createSalaryGradeSchema.partial().extend({
  status: catalogStatusSchema.optional(),
});

export type UpdateSalaryGradeInput = z.infer<typeof updateSalaryGradeSchema>;

// ---------------------------------------------------------------------------
// Salary Grade Steps
// ---------------------------------------------------------------------------
const STEP_NOT_INTEGER = "Bậc lương phải là số nguyên";
const COEFFICIENT_INVALID = "Hệ số lương phải là số thực, không được nhỏ hơn 0";

const isBlank = (value: unknown) =>
  value === undefined || value === null || (typeof value === "string" && value.trim() === "");

export const createSalaryGradeStepSchema = z.object({
  // Form gửi chuỗi ("2.5", "abc") hoặc số; chỉ nhận số nguyên
  stepNo: z
    .union([z.number(), z.string()], { error: "Bậc lương không được để trống" })
    .refine((value) => !isBlank(value), "Bậc lương không được để trống")
    .refine((value) => isBlank(value) || /^\s*-?\d+\s*$/.test(String(value)), STEP_NOT_INTEGER)
    .transform((value) => Number(value))
    .pipe(z.number().int(STEP_NOT_INTEGER).min(1, "Bậc lương phải lớn hơn hoặc bằng 1")),
  coefficient: z
    .union([z.number(), z.string()], { error: "Hệ số lương không được để trống" })
    .refine((value) => !isBlank(value), "Hệ số lương không được để trống")
    .refine(
      (value) =>
        isBlank(value) || (/^\s*-?\d+(\.\d+)?\s*$/.test(String(value)) && Number(value) >= 0),
      COEFFICIENT_INVALID,
    )
    .transform((value) => String(value).trim()),
});

export type CreateSalaryGradeStepInput = z.infer<typeof createSalaryGradeStepSchema>;

export const updateSalaryGradeStepSchema = createSalaryGradeStepSchema.partial().extend({
  status: catalogStatusSchema.optional(),
});

export type UpdateSalaryGradeStepInput = z.infer<typeof updateSalaryGradeStepSchema>;

// ---------------------------------------------------------------------------
// Training Course Types
// ---------------------------------------------------------------------------
export const createTrainingCourseTypeSchema = z.object({
  typeName: z
    .string({ error: "Tên loại khóa đào tạo không được để trống" })
    .min(1, "Tên loại khóa đào tạo không được để trống"),
  description: z.string().nullish(),
});

export type CreateTrainingCourseTypeInput = z.infer<typeof createTrainingCourseTypeSchema>;

export const updateTrainingCourseTypeSchema = createTrainingCourseTypeSchema.partial().extend({
  status: catalogStatusSchema.optional(),
});

export type UpdateTrainingCourseTypeInput = z.infer<typeof updateTrainingCourseTypeSchema>;
