import { API_BASE_URL, type ApiResponse, api } from "@/api/client";
import { toApi } from "@/api/helpers";
import { handleApiError } from "@/lib/error-handler";
import type {
  AcademicRankCode,
  AllowanceAssignmentStatusCode,
  ContractStatusCode,
  CreateEmployeeBankAccountInput,
  CreateEmployeeDegreeInput,
  CreateEmployeeFamilyMemberInput,
  CreateEmployeeInput,
  CreateEmployeePartyMembershipInput,
  CreateEmploymentContractInput,
  CreateEvaluationInput,
  CreateTerminationFormInput,
  FamilyRelationCode,
  GenderCode,
  PaginatedResponse,
  PartyOrgTypeCode,
  UpdateEmployeeBankAccountInput,
  UpdateEmployeeFamilyMemberInput,
  UpdateEmployeeInput,
  UpdateEmployeePartyMembershipInput,
  UpdateEmploymentContractInput,
  UpdateEvaluationInput,
  WorkStatusCode,
} from "@hrms/shared";
import {
  createEmployeeDegreeSchema,
  createEvaluationSchema,
  updateEmployeeSchema,
  updateEvaluationSchema,
} from "@hrms/shared";
import { queryOptions, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  BankAccount,
  Certification,
  Degree,
  EmployeeAggregate,
  EmployeeAllowance,
  EmployeeCodeLookup,
  EmployeeEvaluation,
  EmployeeListRow,
  EmployeeRecord,
  EmployeeTermination,
  EmploymentContract,
  FamilyMember,
  ForeignWorkPermit,
  PartyMembership,
  PreviousJob,
} from "./types";
import { isEmployeeAggregate } from "./types";

export type UploadedFile = {
  id: string;
  originalName: string;
  mimeType: string | null;
};

export function getFileUrl(fileId: string): string {
  return `${API_BASE_URL}/api/files/${encodeURIComponent(fileId)}`;
}

export async function uploadFile(file: File): Promise<UploadedFile> {
  const formData = new FormData();
  formData.append("file", file);
  const { data } = await api.upload<ApiResponse<UploadedFile>>("/api/files/upload", formData);
  return data;
}

// ──────────────────────────────────────────
// Import from Excel
// ──────────────────────────────────────────

export type ImportResult = {
  imported: number;
  errors: Array<{ row: number; errors: string[] }>;
};

export async function downloadImportTemplate(): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/api/employees/import/template`, {
    credentials: "include",
  });

  if (!response.ok) {
    throw handleApiError({
      status: response.status,
      value: { error: "Không thể tải file mẫu" },
    });
  }

  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "import-template.xlsx";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function useImportEmployees() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (file: File): Promise<ImportResult> => {
      const formData = new FormData();
      formData.append("file", file);
      const { data } = await api.upload<ApiResponse<ImportResult>>(
        "/api/employees/import",
        formData,
      );
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: employeeKeys.lists() }),
  });
}

// ──────────────────────────────────────────
// Keys
// ──────────────────────────────────────────
export const employeeKeys = {
  all: ["employees"] as const,
  lists: () => [...employeeKeys.all, "list"] as const,
  list: (params: Record<string, unknown>) => [...employeeKeys.lists(), params] as const,
  detail: (id: string) => [...employeeKeys.all, "detail", id] as const,
  me: () => [...employeeKeys.all, "me"] as const,
};

// ──────────────────────────────────────────
// Queries
// ──────────────────────────────────────────
export const employeeListOptions = (params: {
  page?: number;
  pageSize?: number;
  search?: string;
  orgUnitId?: string;
  workStatus?: WorkStatusCode;
  contractStatus?: ContractStatusCode;
  gender?: GenderCode;
  academicRank?: AcademicRankCode;
}) =>
  queryOptions({
    queryKey: employeeKeys.list(params),
    queryFn: () =>
      api.get<ApiResponse<PaginatedResponse<EmployeeListRow>>>("/api/employees", {
        query: { page: 1, pageSize: 20, ...params },
      }),
  });

export const employeeDetailOptions = (id: string) =>
  queryOptions({
    queryKey: employeeKeys.detail(id),
    queryFn: () => api.get<ApiResponse<EmployeeAggregate>>(`/api/employees/${id}`),
    enabled: !!id,
  });

export const myEmployeeOptions = () =>
  queryOptions({
    queryKey: employeeKeys.me(),
    queryFn: () => api.get<ApiResponse<EmployeeAggregate>>("/api/employees/me"),
  });

export function useEmployeeDetail(employeeId: string) {
  const { data, isLoading } = useQuery(employeeDetailOptions(employeeId));
  const raw = data?.data;
  const aggregate = isEmployeeAggregate(raw) ? raw : undefined;
  return { aggregate, employee: aggregate?.employee, isLoading };
}

export function useMyEmployeeDetail() {
  const { data, isLoading } = useQuery(myEmployeeOptions());
  const raw = data?.data;
  const aggregate = isEmployeeAggregate(raw) ? raw : undefined;
  return { aggregate, employee: aggregate?.employee, isLoading };
}

// ──────────────────────────────────────────
// Mutations
// ──────────────────────────────────────────
export function useCreateEmployee() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateEmployeeInput) =>
      api.post<ApiResponse<EmployeeRecord>>("/api/employees", input),
    onSuccess: () => qc.invalidateQueries({ queryKey: employeeKeys.lists() }),
  });
}

export function useUpdateEmployee() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...input }: UpdateEmployeeInput & { id: string }) => {
      const body = toApi(updateEmployeeSchema, input);
      return api.put<ApiResponse<EmployeeRecord>>(`/api/employees/${id}`, body);
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: employeeKeys.lists() });
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.id) });
    },
  });
}

export function useDeleteEmployee() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.delete<ApiResponse<{ id: string }>>(`/api/employees/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: employeeKeys.lists() }),
  });
}

/** UC 1.33 — POST /api/employees/:id/terminate (TCCB). */
export function useTerminateEmployee() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...body }: CreateTerminationFormInput & { id: string }) =>
      api.post<ApiResponse<EmployeeTermination>>(`/api/employees/${id}/terminate`, body),
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: employeeKeys.lists() });
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.id) });
    },
  });
}

/** UC 1.40 — tra cứu nhân sự theo mã cán bộ. */
export function lookupEmployeeByCode(staffCode: string) {
  return api.get<ApiResponse<EmployeeCodeLookup>>(
    `/api/employees/by-code/${encodeURIComponent(staffCode.trim())}`,
    { silent: true },
  );
}

// ──────────────────────────────────────────
// Sub-entity mutations
// ──────────────────────────────────────────

export function useCreateFamilyMember() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      ...input
    }: {
      employeeId: string;
      relation: FamilyRelationCode;
      fullName: string;
      dob?: string;
      phone?: string;
      note?: string;
      isDependent: boolean;
    }) => api.post<ApiResponse<FamilyMember>>(`/api/employees/${employeeId}/family-members`, input),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useCreateBankAccount() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      ...input
    }: {
      employeeId: string;
      bankName: string;
      accountNo: string;
      isPrimary: boolean;
    }) => api.post<ApiResponse<BankAccount>>(`/api/employees/${employeeId}/bank-accounts`, input),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useCreatePreviousJob() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      ...input
    }: {
      employeeId: string;
      workplace: string;
      startedOn: string;
      endedOn: string;
      note?: string;
    }) => api.post<ApiResponse<PreviousJob>>(`/api/employees/${employeeId}/previous-jobs`, input),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useCreatePartyMembership() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      ...input
    }: {
      employeeId: string;
      organizationType: PartyOrgTypeCode;
      joinedOn: string;
      details: string;
    }) =>
      api.post<ApiResponse<PartyMembership>>(
        `/api/employees/${employeeId}/party-memberships`,
        input,
      ),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useUpdateFamilyMember() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      id,
      ...input
    }: {
      employeeId: string;
      id: string;
      relation?: FamilyRelationCode;
      fullName?: string;
      dob?: string;
      phone?: string;
      note?: string;
      isDependent?: boolean;
    }) =>
      api.put<ApiResponse<FamilyMember>>(
        `/api/employees/${employeeId}/family-members/${id}`,
        input,
      ),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useUpdateBankAccount() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      id,
      ...input
    }: {
      employeeId: string;
      id: string;
      bankName?: string;
      accountNo?: string;
      isPrimary?: boolean;
    }) =>
      api.put<ApiResponse<BankAccount>>(`/api/employees/${employeeId}/bank-accounts/${id}`, input),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useUpdatePreviousJob() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      id,
      ...input
    }: {
      employeeId: string;
      id: string;
      workplace?: string;
      startedOn?: string;
      endedOn?: string;
      note?: string;
    }) =>
      api.put<ApiResponse<PreviousJob>>(`/api/employees/${employeeId}/previous-jobs/${id}`, input),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useUpdatePartyMembership() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      id,
      ...input
    }: {
      employeeId: string;
      id: string;
      organizationType?: PartyOrgTypeCode;
      joinedOn?: string;
      details?: string;
    }) =>
      api.put<ApiResponse<PartyMembership>>(
        `/api/employees/${employeeId}/party-memberships/${id}`,
        input,
      ),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useCreateDegree() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      employeeId,
      ...input
    }: { employeeId: string } & CreateEmployeeDegreeInput) => {
      const body = toApi(createEmployeeDegreeSchema, input);
      return api.post<ApiResponse<Degree>>(`/api/employees/${employeeId}/degrees`, body);
    },
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useUpdateDegree() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      id,
      ...input
    }: {
      employeeId: string;
      id: string;
      degreeName?: string;
      school?: string;
      degreeFileId?: string;
    }) => api.put<ApiResponse<Degree>>(`/api/employees/${employeeId}/degrees/${id}`, input),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useCreateCertification() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      ...input
    }: {
      employeeId: string;
      certName: string;
      issuedBy: string;
      issuedOn?: string;
      expiresOn?: string;
      certFileId?: string;
    }) =>
      api.post<ApiResponse<Certification>>(`/api/employees/${employeeId}/certifications`, input),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useUpdateCertification() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      id,
      ...input
    }: {
      employeeId: string;
      id: string;
      certName: string;
      issuedBy: string;
      issuedOn?: string;
      expiresOn?: string;
      certFileId?: string;
    }) =>
      api.put<ApiResponse<Certification>>(
        `/api/employees/${employeeId}/certifications/${id}`,
        input,
      ),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useCreateForeignWorkPermit() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      ...input
    }: {
      employeeId: string;
      visaNo?: string;
      visaExpiresOn?: string;
      passportNo?: string;
      passportExpiresOn?: string;
      workPermitNo?: string;
      workPermitExpiresOn?: string;
      workPermitFileId?: string;
    }) =>
      api.post<ApiResponse<ForeignWorkPermit>>(
        `/api/employees/${employeeId}/foreign-work-permits`,
        input,
      ),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useUpdateForeignWorkPermit() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      id,
      ...input
    }: {
      employeeId: string;
      id: string;
      visaNo?: string;
      visaExpiresOn?: string;
      passportNo?: string;
      passportExpiresOn?: string;
      workPermitNo?: string;
      workPermitExpiresOn?: string;
      workPermitFileId?: string;
    }) =>
      api.put<ApiResponse<ForeignWorkPermit>>(
        `/api/employees/${employeeId}/foreign-work-permits/${id}`,
        input,
      ),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useDeleteFamilyMember() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      id,
    }: {
      employeeId: string;
      id: string;
    }) =>
      api.delete<ApiResponse<{ id: string }>>(`/api/employees/${employeeId}/family-members/${id}`),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useDeleteBankAccount() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      id,
    }: {
      employeeId: string;
      id: string;
    }) =>
      api.delete<ApiResponse<{ id: string }>>(`/api/employees/${employeeId}/bank-accounts/${id}`),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useDeletePreviousJob() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      id,
    }: {
      employeeId: string;
      id: string;
    }) =>
      api.delete<ApiResponse<{ id: string }>>(`/api/employees/${employeeId}/previous-jobs/${id}`),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useDeletePartyMembership() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      id,
    }: {
      employeeId: string;
      id: string;
    }) =>
      api.delete<ApiResponse<{ id: string }>>(
        `/api/employees/${employeeId}/party-memberships/${id}`,
      ),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useDeleteDegree() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      id,
    }: {
      employeeId: string;
      id: string;
    }) => api.delete<ApiResponse<{ id: string }>>(`/api/employees/${employeeId}/degrees/${id}`),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useDeleteCertification() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      id,
    }: {
      employeeId: string;
      id: string;
    }) =>
      api.delete<ApiResponse<{ id: string }>>(`/api/employees/${employeeId}/certifications/${id}`),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

// Allowance mutations
export function useCreateAllowance() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      ...input
    }: {
      employeeId: string;
      allowanceTypeId: string;
      status: AllowanceAssignmentStatusCode;
      note?: string | null;
    }) =>
      api.post<ApiResponse<EmployeeAllowance>>(`/api/employees/${employeeId}/allowances`, input),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useUpdateAllowance() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      id,
      ...input
    }: {
      employeeId: string;
      id: string;
      allowanceTypeId?: string;
      status?: AllowanceAssignmentStatusCode;
      note?: string | null;
    }) =>
      api.put<ApiResponse<EmployeeAllowance>>(
        `/api/employees/${employeeId}/allowances/${id}`,
        input,
      ),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useDeleteAllowance() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      id,
    }: {
      employeeId: string;
      id: string;
    }) => api.delete<ApiResponse<{ id: string }>>(`/api/employees/${employeeId}/allowances/${id}`),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useCreateContract() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      ...input
    }: { employeeId: string } & CreateEmploymentContractInput) =>
      api.post<ApiResponse<EmploymentContract>>(`/api/employees/${employeeId}/contracts`, input),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useUpdateContract() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      id,
      ...input
    }: { employeeId: string; id: string } & UpdateEmploymentContractInput) =>
      api.put<ApiResponse<EmploymentContract>>(
        `/api/employees/${employeeId}/contracts/${id}`,
        input,
      ),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useDeleteContract() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      id,
    }: {
      employeeId: string;
      id: string;
    }) => api.delete<ApiResponse<{ id: string }>>(`/api/employees/${employeeId}/contracts/${id}`),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

// ──────────────────────────────────────────
// Evaluation mutations
// ──────────────────────────────────────────

export function useCreateEvaluation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      employeeId,
      ...input
    }: { employeeId: string } & CreateEvaluationInput) => {
      const body = toApi(createEvaluationSchema, input);
      return api.post<ApiResponse<EmployeeEvaluation>>(
        `/api/employees/${employeeId}/evaluations`,
        body,
      );
    },
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useUpdateEvaluation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      employeeId,
      id,
      ...input
    }: { employeeId: string; id: string } & UpdateEvaluationInput) => {
      const body = toApi(updateEvaluationSchema, input);
      return api.put<ApiResponse<EmployeeEvaluation>>(
        `/api/employees/${employeeId}/evaluations/${id}`,
        body,
      );
    },
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

export function useDeleteEvaluation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ employeeId, id }: { employeeId: string; id: string }) =>
      api.delete<ApiResponse<{ id: string }>>(`/api/employees/${employeeId}/evaluations/${id}`),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}
