import { z } from "zod";

// UC 1.1 — messages shown on the login screen
export const LOGIN_REQUIRED_MESSAGE = "Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu";
export const LOGIN_INVALID_MESSAGE = "Tên đăng nhập hoặc mật khẩu không đúng";
export const LOGIN_LOCKED_MESSAGE = "Tài khoản của bạn đã bị khóa. Vui lòng liên hệ Quản trị viên";

export const loginSchema = z.object({
  username: z.string({ error: LOGIN_REQUIRED_MESSAGE }).trim().min(1, LOGIN_REQUIRED_MESSAGE),
  password: z.string({ error: LOGIN_REQUIRED_MESSAGE }).min(1, LOGIN_REQUIRED_MESSAGE),
});

export type LoginInput = z.infer<typeof loginSchema>;

// UC 1.3 — password rule: 8–20 characters with at least one special character.
// Check order: current password → rule → confirmation → same as current.
export const CURRENT_PASSWORD_WRONG_MESSAGE = "Mật khẩu hiện tại không đúng";
export const PASSWORD_RULE_MESSAGE =
  "Mật khẩu mới phải dài 8–20 ký tự và chứa ít nhất 1 ký tự đặc biệt";
export const PASSWORD_CONFIRM_MISMATCH_MESSAGE = "Mật khẩu xác nhận không khớp";
export const PASSWORD_SAME_AS_CURRENT_MESSAGE =
  "Mật khẩu mới không được trùng với mật khẩu hiện tại";

export const changePasswordSchema = z
  .object({
    currentPassword: z
      .string({ error: CURRENT_PASSWORD_WRONG_MESSAGE })
      .min(1, CURRENT_PASSWORD_WRONG_MESSAGE),
    newPassword: z
      .string({ error: PASSWORD_RULE_MESSAGE })
      .min(8, PASSWORD_RULE_MESSAGE)
      .max(20, PASSWORD_RULE_MESSAGE)
      .regex(/[!-/:-@[-`{-~]/, PASSWORD_RULE_MESSAGE),
    confirmPassword: z.string({ error: PASSWORD_CONFIRM_MISMATCH_MESSAGE }),
  })
  .superRefine((data, ctx) => {
    if (data.newPassword !== data.confirmPassword) {
      ctx.addIssue({
        code: "custom",
        message: PASSWORD_CONFIRM_MISMATCH_MESSAGE,
        path: ["confirmPassword"],
      });
      return;
    }
    if (data.newPassword === data.currentPassword) {
      ctx.addIssue({
        code: "custom",
        message: PASSWORD_SAME_AS_CURRENT_MESSAGE,
        path: ["newPassword"],
      });
    }
  });

export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
