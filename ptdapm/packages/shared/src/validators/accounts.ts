import { z } from "zod";
import { AUTH_USER_STATUS_CODES, ROLE_CODES } from "../constants/enums";
import { paginationSchema } from "./common";

// ---------------------------------------------------------------------------
// Create Account
// ---------------------------------------------------------------------------
// UC 1.5 — Email, linked employee and role are all required.
export const createAccountSchema = z.object({
  email: z
    .string({ error: "Vui lòng nhập Email" })
    .trim()
    .min(1, "Vui lòng nhập Email")
    .pipe(z.email("Email không đúng định dạng")),
  employeeId: z
    .string({ error: "Vui lòng chọn hồ sơ nhân sự" })
    .min(1, "Vui lòng chọn hồ sơ nhân sự")
    .pipe(z.uuid("Hồ sơ nhân sự không tồn tại")),
  roleCode: z.enum(ROLE_CODES, {
    error: (issue) =>
      issue.input === undefined || issue.input === ""
        ? "Vui lòng chọn vai trò"
        : "Vai trò không hợp lệ",
  }),
});

export type CreateAccountInput = z.infer<typeof createAccountSchema>;

// ---------------------------------------------------------------------------
// Update Account
// ---------------------------------------------------------------------------
// Status is changed only through PATCH /:id/status (UC 1.7), never through this schema.
export const updateAccountSchema = z.object({
  email: z.email("Email không đúng định dạng").optional(),
  roleCode: z
    .enum(ROLE_CODES, {
      error: "Vai trò không hợp lệ",
    })
    .optional(),
});

export type UpdateAccountInput = z.infer<typeof updateAccountSchema>;

// ---------------------------------------------------------------------------
// Set Account Status
// ---------------------------------------------------------------------------
export const setAccountStatusSchema = z.object({
  status: z.enum(AUTH_USER_STATUS_CODES, {
    error: "Trạng thái không hợp lệ",
  }),
});

export type SetAccountStatusInput = z.infer<typeof setAccountStatusSchema>;

// ---------------------------------------------------------------------------
// List Accounts Query
// ---------------------------------------------------------------------------
export const listAccountsQuerySchema = paginationSchema.extend({
  search: z.string().optional(),
  role: z.enum(ROLE_CODES).optional(),
  status: z.enum(AUTH_USER_STATUS_CODES).optional(),
});

export type ListAccountsQuery = z.infer<typeof listAccountsQuerySchema>;
