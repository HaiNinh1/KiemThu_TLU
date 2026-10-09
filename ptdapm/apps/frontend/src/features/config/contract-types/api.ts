import { type ApiResponse, api } from "@/api/client";
import type {
  CatalogStatusCode,
  CreateContractTypeInput,
  PaginatedResponse,
  UpdateContractTypeInput,
} from "@hrms/shared";
import { queryOptions, useMutation, useQueryClient } from "@tanstack/react-query";
import type { ContractTypeRow } from "./columns";

export const contractTypeKeys = {
  all: ["contract-types"] as const,
  lists: () => [...contractTypeKeys.all, "list"] as const,
  list: (params: Record<string, unknown>) => [...contractTypeKeys.lists(), params] as const,
};

export const contractTypeListOptions = (params: {
  page?: number;
  pageSize?: number;
  search?: string;
}) =>
  queryOptions({
    queryKey: contractTypeKeys.list(params),
    queryFn: () =>
      api.get<ApiResponse<PaginatedResponse<ContractTypeRow>>>("/api/config/contract-types", {
        query: { page: 1, pageSize: 20, ...params },
      }),
  });

export function useCreateContractType() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateContractTypeInput) =>
      api.post<ApiResponse<ContractTypeRow>>("/api/config/contract-types", input),
    onSuccess: () => qc.invalidateQueries({ queryKey: contractTypeKeys.lists() }),
  });
}

export function useUpdateContractType() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...input }: UpdateContractTypeInput & { id: string }) =>
      api.put<ApiResponse<ContractTypeRow>>(`/api/config/contract-types/${id}`, input),
    onSuccess: () => qc.invalidateQueries({ queryKey: contractTypeKeys.lists() }),
  });
}

export function useDeleteContractType() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      api.delete<ApiResponse<{ id: string }>>(`/api/config/contract-types/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: contractTypeKeys.lists() }),
  });
}

/** UC 1.22: "Đang sử dụng" ↔ "Ngừng sử dụng" */
export function useSetContractTypeStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: CatalogStatusCode }) =>
      api.patch<ApiResponse<ContractTypeRow>>(`/api/config/contract-types/${id}/status`, {
        status,
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: contractTypeKeys.all }),
  });
}
