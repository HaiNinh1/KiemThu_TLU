import { z } from "zod";

const isRealDate = (value: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
};

export const createTerminationSchema = z.object({
  terminatedOn: z
    .string({ error: "Ngày thôi việc không được để trống" })
    .trim()
    .min(1, "Ngày thôi việc không được để trống")
    .refine(isRealDate, "Ngày thôi việc không hợp lệ"),
  reason: z
    .string({ error: "Lý do thôi việc không được để trống" })
    .trim()
    .min(1, "Lý do thôi việc không được để trống")
    .max(1000, "Lý do thôi việc không được quá 1000 ký tự"),
  // Bắt buộc khi nhân sự còn hợp đồng "Còn hiệu lực" (UC 1.33 A1) — kiểm tra ở backend.
  contractLiquidationReason: z.preprocess(
    (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
    z.string().trim().max(1000, "Lý do thanh lý hợp đồng không được quá 1000 ký tự").optional(),
  ),
});

export type CreateTerminationInput = z.infer<typeof createTerminationSchema>;
export type CreateTerminationFormInput = z.input<typeof createTerminationSchema>;
