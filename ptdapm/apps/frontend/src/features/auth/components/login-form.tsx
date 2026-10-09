import { ApiError } from "@/api/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { type LoginInput, loginSchema } from "@hrms/shared";
import { useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import logoImg from "../../../../assets/tlu-logo.png";
import { useLogin } from "../api";

/** Message from a failed login response (UC 1.1 E1/E2/E3), shown on the form itself. */
function loginErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    const value = error.value;
    if (typeof value === "object" && value !== null && "error" in value) {
      if (typeof value.error === "string") return value.error;
    }
  }
  return "Lỗi hệ thống";
}

export function LoginForm() {
  const navigate = useNavigate();
  const loginMutation = useLogin();
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      await loginMutation.mutateAsync(values);
      toast.success("Đăng nhập thành công");
      navigate({ to: "/" });
    } catch (error) {
      form.setError("root", { message: loginErrorMessage(error) });
    }
  });

  // Both empty-field errors carry the same UC 1.1 E3 message, so show it once.
  const { errors } = form.formState;
  const formError = errors.username?.message ?? errors.password?.message ?? errors.root?.message;

  return (
    <div
      className="w-[460px] rounded-2xl px-10 py-10"
      style={{
        background: "rgba(255, 255, 255, 0.75)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12)",
      }}
    >
      {/* Logo */}
      <div className="mb-4 flex justify-center">
        <img
          src={logoImg}
          alt="Logo Trường Đại học Thủy Lợi"
          className="h-20 w-20 rounded-full object-contain"
        />
      </div>

      {/* Title */}
      <h1 className="mb-8 text-center text-2xl font-bold text-foreground">Đăng nhập</h1>

      <form onSubmit={onSubmit} className="space-y-6">
        {/* Username */}
        <div className="space-y-2">
          <label htmlFor="login-username" className="block text-sm font-medium text-foreground">
            Tên đăng nhập
          </label>
          <Input
            id="login-username"
            placeholder="admin"
            autoComplete="username"
            className="h-11 border-gray-300 bg-white/80 text-base placeholder:text-gray-400 focus-visible:ring-primary"
            {...form.register("username")}
          />
        </div>

        {/* Password */}
        <div className="space-y-2">
          <label htmlFor="login-password" className="block text-sm font-medium text-foreground">
            Mật khẩu
          </label>
          <div className="relative">
            <Input
              id="login-password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••"
              autoComplete="current-password"
              className="h-11 border-gray-300 bg-white/80 pr-10 text-base placeholder:text-gray-400 focus-visible:ring-primary"
              {...form.register("password")}
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              onClick={() => setShowPassword(!showPassword)}
              tabIndex={-1}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {formError && (
          <p role="alert" className="text-center text-sm font-medium text-destructive">
            {formError}
          </p>
        )}

        {/* Submit */}
        <Button
          type="submit"
          className="h-12 w-full rounded-lg text-base font-semibold"
          disabled={loginMutation.isPending}
        >
          {loginMutation.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Đang đăng nhập...
            </>
          ) : (
            "Đăng nhập"
          )}
        </Button>
      </form>
    </div>
  );
}
