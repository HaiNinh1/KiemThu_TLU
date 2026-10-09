import { type ApiResponse, api } from "@/api/client";
import { employeeKeys } from "@/features/employees/api";
import type { EmploymentContract } from "@/features/employees/types";
import type { ContractStatusCode, TerminateContractInput } from "@hrms/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export type ContractEligibility = {
  employeeId: string;
  staffCode: string;
  fullName: string;
  contractStatus: ContractStatusCode;
  contractType?: {
    id: string;
    contractTypeName: string;
    minMonths: number;
    maxMonths: number;
    signedCount: number;
    maxSignings: number;
  };
};

/** UC 1.25 steps 3–6. Errors ("Không thể tạo hợp đồng mới", "Vui lòng chọn loại hợp đồng khác.") are toasted by the client. */
export async function checkContractEligibility(
  employeeCode: string,
  contractTypeId?: string,
): Promise<ContractEligibility> {
  const { data } = await api.get<ApiResponse<ContractEligibility>>("/api/contracts/eligibility", {
    query: { employeeCode, contractTypeId },
  });
  return data;
}

export type TerminateContractResult = {
  contract: EmploymentContract;
  noValidContractLeft: boolean;
};

/** UC 1.28 */
export function useTerminateContract() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      contractId,
      ...input
    }: { employeeId: string; contractId: string } & TerminateContractInput) =>
      api.post<ApiResponse<TerminateContractResult>>(
        `/api/employees/${employeeId}/contracts/${contractId}/terminate`,
        input,
      ),
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: employeeKeys.detail(vars.employeeId) }),
  });
}

/** Expiry of an N-month contract: effective date + N months − 1 day ("YYYY-MM-DD"). */
export function contractExpiryFor(effectiveFrom: string, months: number): string {
  const [y, m, d] = effectiveFrom.split("-").map(Number) as [number, number, number];
  const target = new Date(Date.UTC(y, m - 1 + months, 1));
  const lastDay = new Date(
    Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0),
  ).getUTCDate();
  target.setUTCDate(Math.min(d, lastDay) - 1);
  return target.toISOString().slice(0, 10);
}

export function todayString(): string {
  const now = new Date();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${mm}-${dd}`;
}
