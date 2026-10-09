import { type ApiResponse, api } from "@/api/client";
import type {
  CatalogStatusCode,
  CreateSalaryGradeInput,
  CreateSalaryGradeStepInput,
  DropdownOption,
  PaginatedResponse,
  UpdateSalaryGradeInput,
  UpdateSalaryGradeStepInput,
} from "@hrms/shared";
import { queryOptions, useMutation, useQueryClient } from "@tanstack/react-query";
import type { SalaryGradeRow } from "./columns";

// Mirrors the backend `salary_grade_steps` row
export type SalaryGradeStep = {
  id: string;
  salaryGradeId: string;
  stepNo: number;
  coefficient: string;
  status: CatalogStatusCode;
  createdAt: string;
  updatedAt: string;
};

export const salaryGradeKeys = {
  all: ["salary-grades"] as const,
  lists: () => [...salaryGradeKeys.all, "list"] as const,
  list: (params: Record<string, unknown>) => [...salaryGradeKeys.lists(), params] as const,
  detail: (id: string) => [...salaryGradeKeys.all, "detail", id] as const,
  dropdown: (search?: string) => [...salaryGradeKeys.all, "dropdown", search ?? ""] as const,
  steps: (gradeId: string, activeOnly = false) =>
    [...salaryGradeKeys.all, "steps", gradeId, activeOnly ? "active-only" : "all"] as const,
};

export const salaryGradeListOptions = (params: {
  page?: number;
  pageSize?: number;
  search?: string;
}) =>
  queryOptions({
    queryKey: salaryGradeKeys.list(params),
    queryFn: () =>
      api.get<ApiResponse<PaginatedResponse<SalaryGradeRow>>>("/api/config/salary-grades", {
        query: { page: 1, pageSize: 20, ...params },
      }),
  });

export const salaryGradeDetailOptions = (id: string) =>
  queryOptions({
    queryKey: salaryGradeKeys.detail(id),
    queryFn: () => api.get<ApiResponse<SalaryGradeRow>>(`/api/config/salary-grades/${id}`),
    enabled: !!id,
  });

export const salaryGradeDropdownOptions = (search?: string) =>
  queryOptions({
    queryKey: salaryGradeKeys.dropdown(search),
    queryFn: () =>
      api.get<ApiResponse<DropdownOption[]>>("/api/config/salary-grades/dropdown", {
        query: { search, limit: 50 },
      }),
    staleTime: 60_000,
  });

export const salaryGradeStepsOptions = (gradeId: string, options?: { activeOnly?: boolean }) =>
  queryOptions({
    queryKey: salaryGradeKeys.steps(gradeId, options?.activeOnly ?? false),
    queryFn: () =>
      api.get<ApiResponse<SalaryGradeStep[]>>(`/api/config/salary-grades/${gradeId}/steps`, {
        query: { activeOnly: options?.activeOnly ?? false },
      }),
    enabled: !!gradeId,
  });

export function useCreateSalaryGrade() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateSalaryGradeInput) =>
      api.post<ApiResponse<SalaryGradeRow>>("/api/config/salary-grades", input),
    onSuccess: () => qc.invalidateQueries({ queryKey: salaryGradeKeys.all }),
  });
}

export function useUpdateSalaryGrade() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...input }: UpdateSalaryGradeInput & { id: string }) =>
      api.put<ApiResponse<SalaryGradeRow>>(`/api/config/salary-grades/${id}`, input),
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: salaryGradeKeys.all });
    },
  });
}

export function useDeleteSalaryGrade() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      api.delete<ApiResponse<{ id: string }>>(`/api/config/salary-grades/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: salaryGradeKeys.all }),
  });
}

// ── Step Mutations ────────────────────────────────────────────────────────
export function useCreateSalaryGradeStep() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ gradeId, ...input }: CreateSalaryGradeStepInput & { gradeId: string }) =>
      api.post<ApiResponse<SalaryGradeStep>>(`/api/config/salary-grades/${gradeId}/steps`, input),
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: salaryGradeKeys.all });
    },
  });
}

export function useUpdateSalaryGradeStep() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      gradeId,
      stepId,
      ...input
    }: UpdateSalaryGradeStepInput & { gradeId: string; stepId: string }) =>
      api.put<ApiResponse<SalaryGradeStep>>(
        `/api/config/salary-grades/${gradeId}/steps/${stepId}`,
        input,
      ),
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: salaryGradeKeys.all });
    },
  });
}

export function useDeleteSalaryGradeStep() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      gradeId,
      stepId,
    }: {
      gradeId: string;
      stepId: string;
    }) =>
      api.delete<ApiResponse<{ id: string }>>(
        `/api/config/salary-grades/${gradeId}/steps/${stepId}`,
      ),
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: salaryGradeKeys.all });
    },
  });
}
