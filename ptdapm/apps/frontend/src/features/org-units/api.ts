import { type ApiResponse, api } from "@/api/client";
import type {
  AssignmentEventTypeCode,
  ContractStatusCode,
  CreateOrgUnitInput,
  DissolveOrgUnitInput,
  DropdownOption,
  MergeOrgUnitInput,
  OrgEventReasonCode,
  OrgEventTypeCode,
  OrgUnitStatusCode,
  OrgUnitTypeCode,
  UpdateOrgUnitInput,
  WorkStatusCode,
} from "@hrms/shared";
import { queryOptions, useMutation, useQueryClient } from "@tanstack/react-query";

// ──────────────────────────────────────────
// Types (mirror org-unit.service.ts)
// ──────────────────────────────────────────
export type OrgUnit = {
  id: string;
  campusId: string;
  parentId: string | null;
  unitCode: string;
  unitName: string;
  unitType: OrgUnitTypeCode;
  foundedOn: string | null;
  address: string | null;
  officeAddress: string | null;
  email: string | null;
  phone: string | null;
  website: string | null;
  isLeafConfirmed: boolean;
  status: OrgUnitStatusCode;
  statusUpdatedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type OrgUnitTreeNode = OrgUnit & { children: OrgUnitTreeNode[] };

export type OrgUnitStatusEvent = {
  id: string;
  orgUnitId: string;
  eventType: OrgEventTypeCode;
  effectiveOn: string;
  decisionNo: string | null;
  decisionOn: string | null;
  decisionFileId: string | null;
  decisionFileName: string | null;
  reason: OrgEventReasonCode;
  note: string | null;
  mergedIntoOrgUnitId: string | null;
  mergedIntoOrgUnitName: string | null;
  createdByUserId: string | null;
  createdAt: string;
};

export type OrgUnitDetail = OrgUnit & {
  children: OrgUnit[];
  assignments: Array<{
    id: string;
    employeeId: string;
    positionTitle: string | null;
    startedOn: string;
    endedOn: string | null;
    staffCode: string;
    fullName: string;
    workStatus: WorkStatusCode;
    contractStatus: ContractStatusCode;
  }>;
  statusEvents: OrgUnitStatusEvent[];
  assignmentEvents: OrgUnitAssignmentEvent[];
};

export type OrgUnitAssignmentEvent = {
  id: string;
  employeeId: string;
  eventType: AssignmentEventTypeCode;
  positionTitle: string | null;
  startedOn: string;
  endedOn: string | null;
  note: string | null;
  createdAt: string;
  staffCode: string;
  fullName: string;
};

export const orgUnitKeys = {
  all: ["org-units"] as const,
  tree: () => [...orgUnitKeys.all, "tree"] as const,
  dropdown: (search?: string) => [...orgUnitKeys.all, "dropdown", search ?? ""] as const,
  detail: (id: string) => [...orgUnitKeys.all, "detail", id] as const,
};

export const orgUnitTreeOptions = () =>
  queryOptions({
    queryKey: orgUnitKeys.tree(),
    queryFn: () => api.get<ApiResponse<OrgUnitTreeNode[]>>("/api/org-units/tree"),
    staleTime: 60_000,
  });

export const orgUnitDropdownOptions = (search?: string) =>
  queryOptions({
    queryKey: orgUnitKeys.dropdown(search),
    queryFn: () =>
      api.get<ApiResponse<DropdownOption[]>>("/api/org-units/dropdown", {
        query: { search, limit: 20 },
      }),
    staleTime: 30_000,
  });

export const orgUnitDetailOptions = (id: string) =>
  queryOptions({
    queryKey: orgUnitKeys.detail(id),
    queryFn: () => api.get<ApiResponse<OrgUnitDetail>>(`/api/org-units/${id}`),
    enabled: !!id,
  });

/** Nhân sự đủ điều kiện bổ nhiệm vào đơn vị (UC 1.38). */
export function createAssignableEmployeeFetcher(
  orgUnitId: string,
  mode: "new" | "transfer",
  sourceOrgUnitId?: string,
) {
  return async (search: string): Promise<DropdownOption[]> => {
    if (mode === "transfer" && !sourceOrgUnitId) return [];
    const { data } = await api.get<
      ApiResponse<Array<{ value: string; label: string; staffCode: string }>>
    >(`/api/org-units/${orgUnitId}/assignable-employees`, {
      query: { mode, sourceOrgUnitId, search, limit: 20 },
    });
    return (data ?? []).map((e) => ({ value: e.value, label: `${e.staffCode} - ${e.label}` }));
  };
}

export function useCreateOrgUnit() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateOrgUnitInput) =>
      api.post<ApiResponse<OrgUnit>>("/api/org-units", input),
    onSuccess: () => qc.invalidateQueries({ queryKey: orgUnitKeys.all }),
  });
}

export function useUpdateOrgUnit() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...input }: UpdateOrgUnitInput & { id: string }) =>
      api.put<ApiResponse<OrgUnit>>(`/api/org-units/${id}`, input),
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: orgUnitKeys.all });
      qc.invalidateQueries({ queryKey: orgUnitKeys.detail(vars.id) });
    },
  });
}

export function useDissolveOrgUnit() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...input }: DissolveOrgUnitInput & { id: string }) =>
      api.post<ApiResponse<OrgUnit>>(`/api/org-units/${id}/dissolve`, input),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: orgUnitKeys.all });
      qc.invalidateQueries({ queryKey: ["employees"] });
    },
  });
}

export function useMergeOrgUnit() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...input }: MergeOrgUnitInput & { id: string }) =>
      api.post<ApiResponse<OrgUnit>>(`/api/org-units/${id}/merge`, input),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: orgUnitKeys.all });
      qc.invalidateQueries({ queryKey: ["employees"] });
    },
  });
}

export function useAddAssignment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      orgUnitId,
      ...body
    }: {
      orgUnitId: string;
      employeeId: string;
      sourceOrgUnitId?: string;
      positionTitle?: string;
      startedOn: string;
    }) => api.post<ApiResponse<{ id: string }>>(`/api/org-units/${orgUnitId}/assignments`, body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: orgUnitKeys.all });
      qc.invalidateQueries({ queryKey: ["employees"] });
    },
  });
}

export function useEndAssignment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      orgUnitId,
      assignmentId,
    }: {
      orgUnitId: string;
      assignmentId: string;
    }) =>
      api.post<ApiResponse<{ id: string }>>(
        `/api/org-units/${orgUnitId}/assignments/${assignmentId}/end`,
      ),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: orgUnitKeys.all });
      qc.invalidateQueries({ queryKey: ["employees"] });
    },
  });
}
