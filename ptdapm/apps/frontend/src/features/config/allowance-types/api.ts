import { type ApiResponse, api } from "@/api/client";
import type {
  CreateAllowanceTypeInput,
  PaginatedResponse,
  UpdateAllowanceTypeInput,
} from "@hrms/shared";
import { queryOptions, useMutation, useQueryClient } from "@tanstack/react-query";
import type { AllowanceTypeRow } from "./columns";

export const allowanceTypeKeys = {
  all: ["allowance-types"] as const,
  lists: () => [...allowanceTypeKeys.all, "list"] as const,
  list: (params: Record<string, unknown>) => [...allowanceTypeKeys.lists(), params] as const,
};

export const allowanceTypeListOptions = (params: {
  page?: number;
  pageSize?: number;
  search?: string;
}) =>
  queryOptions({
    queryKey: allowanceTypeKeys.list(params),
    queryFn: () =>
      api.get<ApiResponse<PaginatedResponse<AllowanceTypeRow>>>("/api/config/allowance-types", {
        query: { page: 1, pageSize: 20, ...params },
      }),
  });

export function useCreateAllowanceType() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateAllowanceTypeInput) =>
      api.post<ApiResponse<AllowanceTypeRow>>("/api/config/allowance-types", input),
    onSuccess: () => qc.invalidateQueries({ queryKey: allowanceTypeKeys.lists() }),
  });
}

export function useUpdateAllowanceType() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...input }: UpdateAllowanceTypeInput & { id: string }) =>
      api.put<ApiResponse<AllowanceTypeRow>>(`/api/config/allowance-types/${id}`, input),
    onSuccess: () => qc.invalidateQueries({ queryKey: allowanceTypeKeys.lists() }),
  });
}

export function useDeleteAllowanceType() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      // TODO: Backend has no DELETE route for allowance-types — this call will 404 at runtime.
      api.delete<ApiResponse<{ id: string }>>(`/api/config/allowance-types/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: allowanceTypeKeys.lists() }),
  });
}
