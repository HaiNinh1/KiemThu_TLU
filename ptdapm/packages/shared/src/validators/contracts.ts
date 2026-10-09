import { z } from "zod";

// Thông báo E3 của UC 1.25 / dùng chung cho UC 1.27
export const CONTRACT_PERIOD_INVALID_MESSAGE =
  "Thời gian hợp đồng không hợp lệ hoặc bị trùng với hợp đồng trước";

const isValidDateInput = (value: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
};

const requiredDate = (message: string) =>
  z
    .string({ error: message })
    .trim()
    .min(1, message)
    .refine((value) => isValidDateInput(value), { message: "Ngày không hợp lệ" });

const contractFieldsSchema = z.object({
  contractTypeId: z.uuid({ error: "Loại hợp đồng không được để trống" }),
  contractNo: z
    .string({ error: "Số hợp đồng không được để trống" })
    .trim()
    .min(1, "Số hợp đồng không được để trống"),
  signedOn: requiredDate("Ngày ký không được để trống"),
  effectiveFrom: requiredDate(CONTRACT_PERIOD_INVALID_MESSAGE),
  effectiveTo: requiredDate(CONTRACT_PERIOD_INVALID_MESSAGE),
  orgUnitId: z.uuid({ error: "Đơn vị công tác không được để trống" }),
  contentHtml: z.string().nullish(),
  contractFileId: z.uuid().nullish(),
});

function checkContractDates(
  data: { signedOn?: string; effectiveFrom?: string; effectiveTo?: string },
  ctx: z.RefinementCtx,
) {
  // Ngày dạng YYYY-MM-DD nên so sánh chuỗi là đủ
  if (data.effectiveFrom && data.effectiveTo && data.effectiveTo < data.effectiveFrom) {
    ctx.addIssue({
      code: "custom",
      message: CONTRACT_PERIOD_INVALID_MESSAGE,
      path: ["effectiveTo"],
    });
  }
  if (data.signedOn) {
    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    if (data.signedOn > today) {
      ctx.addIssue({
        code: "custom",
        message: "Ngày ký không được trong tương lai",
        path: ["signedOn"],
      });
    }
  }
}

export const createEmploymentContractSchema = contractFieldsSchema.superRefine(checkContractDates);
export type CreateEmploymentContractInput = z.infer<typeof createEmploymentContractSchema>;

// Trạng thái hợp đồng do hệ thống quản lý nên không cho sửa trực tiếp
export const updateEmploymentContractSchema = contractFieldsSchema
  .partial()
  .superRefine(checkContractDates);
export type UpdateEmploymentContractInput = z.infer<typeof updateEmploymentContractSchema>;

// UC 1.28 Chấm dứt hợp đồng trước hạn
export const terminateContractSchema = z.object({
  terminatedOn: requiredDate("Ngày chấm dứt trước hạn không được để trống"),
  reason: z
    .string({ error: "Lý do chấm dứt không được để trống" })
    .trim()
    .min(1, "Lý do chấm dứt không được để trống"),
});
export type TerminateContractInput = z.infer<typeof terminateContractSchema>;

// UC 1.25 bước 2-6: kiểm tra mã nhân sự và loại hợp đồng trước khi nhập chi tiết
export const contractEligibilityQuerySchema = z.object({
  employeeCode: z
    .string({ error: "Mã nhân sự không được để trống" })
    .trim()
    .min(1, "Mã nhân sự không được để trống"),
  contractTypeId: z.uuid().optional(),
});
export type ContractEligibilityQuery = z.infer<typeof contractEligibilityQuerySchema>;
