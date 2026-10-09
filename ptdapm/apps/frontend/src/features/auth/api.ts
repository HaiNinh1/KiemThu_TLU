import { type ApiResponse, api } from "@/api/client";
import type { SessionInfo } from "@hrms/shared";
import { queryOptions, useMutation, useQueryClient } from "@tanstack/react-query";

// ──────────────────────────────────────────
// Query Keys
// ──────────────────────────────────────────
export const authKeys = {
  session: ["auth", "session"] as const,
};

// ──────────────────────────────────────────
// Session Query Options
// ──────────────────────────────────────────
export const sessionOptions = () =>
  queryOptions({
    queryKey: authKeys.session,
    queryFn: async () => {
      try {
        const { data } = await api.get<ApiResponse<SessionInfo>>("/auth/session", {
          silent: true,
        });
        return data;
      } catch {
        throw new Error("Not authenticated");
      }
    },
    staleTime: 5 * 60 * 1000, // 5 minutes — session doesn't change often
    retry: false, // Don't retry auth — redirect on failure
  });

// ──────────────────────────────────────────
// Login Mutation
// ──────────────────────────────────────────
export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (credentials: {
      username: string;
      password: string;
    }) => {
      // Silent: the login form shows the error message itself (UC 1.1).
      return api.post<ApiResponse<SessionInfo>>("/auth/login", credentials, { silent: true });
    },
    onSuccess: () => {
      // Invalidate session query to refetch user info
      queryClient.invalidateQueries({ queryKey: authKeys.session });
    },
  });
}

// ──────────────────────────────────────────
// Logout Mutation
// ──────────────────────────────────────────
export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      // Logout must always clear local state, even if the request fails
      await api.post("/auth/logout", undefined, { silent: true }).catch(() => undefined);
    },
    onSuccess: () => {
      queryClient.clear(); // Wipe all cached data on logout
      window.location.href = "/login"; // Hard redirect to clear all state
    },
  });
}

// ──────────────────────────────────────────
// Change Password (UC 1.3)
// ──────────────────────────────────────────
/** Runs the server-side checks only, so the form can show its confirmation dialog afterwards. */
export function useValidateChangePassword() {
  return useMutation({
    mutationFn: async (body: {
      currentPassword: string;
      newPassword: string;
      confirmPassword: string;
    }) => {
      return api.post<ApiResponse<{ valid: true }>>("/auth/change-password/validate", body);
    },
  });
}

export function useChangePassword() {
  return useMutation({
    mutationFn: async (body: {
      currentPassword: string;
      newPassword: string;
      confirmPassword: string;
    }) => {
      return api.post<{ message: string }>("/auth/change-password", body);
    },
  });
}
