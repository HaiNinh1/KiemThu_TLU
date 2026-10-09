import { type ApiResponse, api } from "@/api/client";
import type { DropdownOption } from "@/components/ui/combobox";
import type { WorkStatusCode } from "@hrms/shared";

async function fetchDropdown(
  path: string,
  query: Record<string, string | number | undefined>,
): Promise<DropdownOption[]> {
  const { data } = await api.get<ApiResponse<DropdownOption[]>>(path, { query });
  return data ?? [];
}

export async function fetchContractTypeDropdown(search: string): Promise<DropdownOption[]> {
  return fetchDropdown("/api/config/contract-types/dropdown", { search, limit: 20 });
}

export async function fetchAllowanceTypeDropdown(search: string): Promise<DropdownOption[]> {
  return fetchDropdown("/api/config/allowance-types/dropdown", { search, limit: 20 });
}

export async function fetchSalaryGradeDropdown(search: string): Promise<DropdownOption[]> {
  return fetchDropdown("/api/config/salary-grades/dropdown", { search, limit: 50 });
}

export async function fetchOrgUnitDropdown(search: string): Promise<DropdownOption[]> {
  return fetchDropdown("/api/org-units/dropdown", { search, limit: 20 });
}

export async function fetchTrainingTypeDropdown(search: string): Promise<DropdownOption[]> {
  return fetchDropdown("/api/config/training-types/dropdown", { search, limit: 50 });
}

type EmployeeDropdownFilters = {
  orgUnitId?: string;
  workStatus?: WorkStatusCode;
};

export function createEmployeeDropdownFetcher(filters?: EmployeeDropdownFilters) {
  return async (search: string): Promise<DropdownOption[]> =>
    fetchDropdown("/api/employees/dropdown", {
      search,
      limit: 20,
      orgUnitId: filters?.orgUnitId,
      workStatus: filters?.workStatus,
    });
}

export async function fetchEmployeeDropdown(search: string): Promise<DropdownOption[]> {
  return createEmployeeDropdownFetcher()(search);
}
