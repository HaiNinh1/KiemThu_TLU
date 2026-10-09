import { type ApiResponse, api } from "@/api/client";
import type {
  AuthUserStatusCode,
  CreateAccountInput,
  PaginatedResponse,
  RoleCode,
  UpdateAccountInput,
} from "@hrms/shared";
import { queryOptions, useMutation, useQueryClient } from "@tanstack/react-query";

// ──────────────────────────────────────────
// Types (mirror accounts.service.ts)
// ──────────────────────────────────────────
export type Account = {
  id: string;
  username: string;
  name: string;
  email: string | null;
  roleCode: RoleCode;
  roleName: string;
  status: AuthUserStatusCode;
  employeeId: string | null;
  staffCode: string | null;
  createdAt: string;
  updatedAt: string;
};

// ──────────────────────────────────────────
// Keys
// ──────────────────────────────────────────
export const accountKeys = {
  all: ["accounts"] as const,
  lists: () => [...accountKeys.all, "list"] as const,
  list: (params: Record<string, unknown>) => [...accountKeys.lists(), params] as const,
  detail: (id: string) => [...accountKeys.all, "detail", id] as const,
};

// ──────────────────────────────────────────
// Queries
// ──────────────────────────────────────────
export const accountListOptions = (params: {
  page?: number;
  pageSize?: number;
  search?: string;
  role?: RoleCode;
  status?: AuthUserStatusCode;
}) =>
  queryOptions({
    queryKey: accountKeys.list(params),
    queryFn: () =>
      api.get<ApiResponse<PaginatedResponse<Account>>>("/api/accounts", {
        query: {
          ...params,
          page: params.page ?? 1,
          pageSize: params.pageSize ?? 20,
        },
      }),
  });

export const accountDetailOptions = (id: string) =>
  queryOptions({
    queryKey: accountKeys.detail(id),
    queryFn: () => api.get<ApiResponse<Account>>(`/api/accounts/${id}`),
    enabled: !!id,
  });

// ──────────────────────────────────────────
// Mutations
// ──────────────────────────────────────────
export function useCreateAccount() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateAccountInput) =>
      api.post<
        ApiResponse<{
          account: Account;
          generatedPassword: string;
          emailSent: boolean;
          message: string;
        }>
      >("/api/accounts", input),
    onSuccess: () => qc.invalidateQueries({ queryKey: accountKeys.lists() }),
  });
}

export function useUpdateAccount() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...input }: UpdateAccountInput & { id: string }) =>
      api.put<ApiResponse<Account>>(`/api/accounts/${id}`, input),
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: accountKeys.lists() });
      qc.invalidateQueries({ queryKey: accountKeys.detail(vars.id) });
    },
  });
}

export function useSetAccountStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: AuthUserStatusCode }) =>
      api.patch<ApiResponse<Account>>(`/api/accounts/${id}/status`, { status }),
    onSuccess: () => qc.invalidateQueries({ queryKey: accountKeys.lists() }),
  });
}
