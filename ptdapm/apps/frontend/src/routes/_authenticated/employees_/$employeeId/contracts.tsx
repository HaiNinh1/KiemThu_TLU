import { FormSkeleton } from "@/components/shared/loading-skeleton";
import { RoleGuard } from "@/components/shared/role-guard";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Form } from "@/components/ui/form";
import { useAuth } from "@/features/auth/hooks";
import { contractTypeListOptions } from "@/features/config/contract-types/api";
import {
  ContractDetailsFields,
  type ContractTypeOption,
} from "@/features/contracts/ContractDetailsFields";
import { CreateContractDialog } from "@/features/contracts/CreateContractDialog";
import { TerminateContractDialog } from "@/features/contracts/TerminateContractDialog";
import { getFileUrl, useEmployeeDetail, useUpdateContract } from "@/features/employees/api";
import type { EmploymentContract } from "@/features/employees/types";
import { orgUnitTreeOptions } from "@/features/org-units/api";
import { formatDate, formatForInput } from "@/lib/date-utils";
import { applyFieldErrors } from "@/lib/error-handler";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ContractDocStatus,
  type ContractDocStatusCode,
  type CreateEmploymentContractInput,
  EMPLOYEE_PROFILE_MANAGE_ROLES,
  createEmploymentContractSchema,
} from "@hrms/shared";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Ban, Eye, Pencil, Plus, Save } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

/** Contract with optional joined display names from the API */
type ContractRow = EmploymentContract & {
  contractTypeName?: string;
  orgUnitName?: string;
  terminatedOn?: string | null;
  terminationReason?: string | null;
};

type OrgUnitNode = { id: string; unitName: string; children?: OrgUnitNode[] };

const EDIT_ONLY_NOT_EFFECTIVE = "Chỉ được chỉnh sửa hợp đồng chưa có hiệu lực.";

const STATUS_VARIANT: Record<
  ContractDocStatusCode,
  "outline" | "success" | "warning" | "destructive"
> = {
  not_effective: "outline",
  valid: "success",
  renewal_wait: "warning",
  expired: "destructive",
};

export const Route = createFileRoute("/_authenticated/employees_/$employeeId/contracts")({
  component: ContractsTab,
});

function ContractStatusBadge({ status }: { status: string }) {
  const meta = ContractDocStatus[status as ContractDocStatusCode];
  return (
    <StatusBadge
      label={meta?.label ?? status}
      variant={STATUS_VARIANT[status as ContractDocStatusCode] ?? "outline"}
    />
  );
}

function ContractsTab() {
  const { employeeId } = Route.useParams();
  const { hasRole } = useAuth();
  const { aggregate, isLoading } = useEmployeeDetail(employeeId);
  const { data: contractTypesData } = useQuery(
    contractTypeListOptions({ page: 1, pageSize: 100, search: undefined }),
  );
  const { data: orgUnitsData } = useQuery(orgUnitTreeOptions());
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [editingContract, setEditingContract] = useState<ContractRow | null>(null);
  const [terminatingContract, setTerminatingContract] = useState<ContractRow | null>(null);
  const contracts = aggregate?.contracts as ContractRow[] | undefined;
  const staffCode = aggregate?.employee?.staffCode ?? "";
  const contractTypes = (contractTypesData?.data?.items ?? []) as ContractTypeOption[];

  const orgUnitOptions = useMemo(() => {
    const flatten = (
      nodes: OrgUnitNode[] | undefined,
      acc: Array<{ id: string; unitName: string }> = [],
    ) => {
      for (const node of nodes ?? []) {
        acc.push({ id: node.id, unitName: node.unitName });
        flatten(node.children, acc);
      }
      return acc;
    };

    return flatten((orgUnitsData?.data ?? []) as OrgUnitNode[]);
  }, [orgUnitsData?.data]);

  const contractTypeMap = useMemo(
    () => new Map(contractTypes.map((item) => [item.id, item])),
    [contractTypes],
  );
  const orgUnitMap = useMemo(
    () => new Map(orgUnitOptions.map((item) => [item.id, item.unitName])),
    [orgUnitOptions],
  );
  const canManage = hasRole(...EMPLOYEE_PROFILE_MANAGE_ROLES);

  if (isLoading) return <FormSkeleton fields={3} />;

  return (
    <div className="rounded-xl border bg-card p-6">
      <div className="mb-4 flex justify-end">
        <RoleGuard roles={[...EMPLOYEE_PROFILE_MANAGE_ROLES]}>
          <Button size="sm" className="gap-1.5" onClick={() => setShowCreateDialog(true)}>
            <Plus className="h-4 w-4" />
            Thêm mới hợp đồng
          </Button>
        </RoleGuard>
      </div>

      {contracts && contracts.length > 0 ? (
        <div className="overflow-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-blue-50 text-sm font-semibold text-gray-700">
                <th className="rounded-l-lg px-4 py-3 text-left font-medium">Số hợp đồng</th>
                <th className="px-4 py-3 text-left font-medium">Loại hợp đồng</th>
                <th className="px-4 py-3 text-left font-medium">Ngày ký</th>
                <th className="px-4 py-3 text-left font-medium">Ngày hiệu lực</th>
                <th className="px-4 py-3 text-left font-medium">Ngày hết hạn</th>
                <th className="px-4 py-3 text-left font-medium">Đơn vị công tác</th>
                <th className="px-4 py-3 text-left font-medium">Trạng thái</th>
                <th className="rounded-r-lg px-4 py-3 text-left font-medium">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {contracts.map((c, i) => {
                const type = contractTypeMap.get(c.contractTypeId);
                const typeInactive = type?.status === "inactive";
                return (
                  <tr key={c.id ?? i} className="border-b border-gray-100 last:border-0">
                    <td className="px-4 py-3">{c.contractNo}</td>
                    <td className="px-4 py-3">
                      <span className={typeInactive ? "text-muted-foreground" : ""}>
                        {c.contractTypeName ?? type?.contractTypeName ?? "—"}
                      </span>
                      {typeInactive && (
                        <span className="ml-2 rounded bg-muted px-1.5 py-0.5 text-[11px] text-muted-foreground">
                          Ngừng sử dụng
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">{formatDate(c.signedOn)}</td>
                    <td className="px-4 py-3">{formatDate(c.effectiveFrom)}</td>
                    <td className="px-4 py-3">
                      {formatDate(c.effectiveTo)}
                      {c.terminatedOn && (
                        <div
                          className="text-xs text-red-600"
                          title={c.terminationReason ?? undefined}
                        >
                          Chấm dứt: {formatDate(c.terminatedOn)}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {c.orgUnitName ?? orgUnitMap.get(c.orgUnitId) ?? "—"}
                    </td>
                    <td className="px-4 py-3">
                      <ContractStatusBadge status={c.status} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <RoleGuard roles={[...EMPLOYEE_PROFILE_MANAGE_ROLES]}>
                          <button
                            type="button"
                            title={
                              c.status === "not_effective"
                                ? "Sửa hợp đồng"
                                : EDIT_ONLY_NOT_EFFECTIVE
                            }
                            className={
                              c.status === "not_effective"
                                ? "rounded-md p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                                : "cursor-not-allowed rounded-md p-1.5 text-gray-300"
                            }
                            onClick={() => {
                              if (c.status === "not_effective") setEditingContract(c);
                              else toast.warning(EDIT_ONLY_NOT_EFFECTIVE);
                            }}
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          {c.status === "valid" && (
                            <button
                              type="button"
                              title="Chấm dứt trước hạn"
                              className="rounded-md p-1.5 text-red-500 hover:bg-red-50 hover:text-red-700"
                              onClick={() => setTerminatingContract(c)}
                            >
                              <Ban className="h-4 w-4" />
                            </button>
                          )}
                        </RoleGuard>
                        <button
                          type="button"
                          title="Xem file PDF"
                          className="rounded-md p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                          onClick={() => {
                            if (c.contractFileId) {
                              window.open(
                                getFileUrl(c.contractFileId),
                                "_blank",
                                "noopener,noreferrer",
                              );
                            } else {
                              toast.warning("Hợp đồng này chưa có file PDF đính kèm");
                            }
                          }}
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="py-12 text-center text-sm text-muted-foreground">Chưa có hợp đồng nào.</p>
      )}

      <CreateContractDialog
        open={canManage && showCreateDialog}
        onOpenChange={setShowCreateDialog}
        defaultStaffCode={staffCode}
        contractTypes={contractTypes}
        orgUnits={orgUnitOptions}
      />

      <EditContractDialog
        contract={canManage ? editingContract : null}
        onClose={() => setEditingContract(null)}
        contractTypes={contractTypes}
        orgUnits={orgUnitOptions}
      />

      <TerminateContractDialog
        contract={canManage ? terminatingContract : null}
        onClose={() => setTerminatingContract(null)}
      />
    </div>
  );
}

/** UC 1.27: edit a contract that is not yet effective. */
function EditContractDialog({
  contract,
  onClose,
  contractTypes,
  orgUnits,
}: {
  contract: ContractRow | null;
  onClose: () => void;
  contractTypes: ContractTypeOption[];
  orgUnits: Array<{ id: string; unitName: string }>;
}) {
  const updateContract = useUpdateContract();
  const form = useForm<CreateEmploymentContractInput>({
    resolver: zodResolver(createEmploymentContractSchema),
  });
  // Discontinued types can't be chosen, but the contract's current type stays listed
  const selectableTypes = contractTypes.filter(
    (t) => t.status === "active" || t.id === contract?.contractTypeId,
  );

  useEffect(() => {
    if (!contract) return;
    form.reset({
      contractTypeId: contract.contractTypeId,
      contractNo: contract.contractNo,
      signedOn: formatForInput(contract.signedOn),
      effectiveFrom: formatForInput(contract.effectiveFrom),
      effectiveTo: formatForInput(contract.effectiveTo),
      orgUnitId: contract.orgUnitId,
      contentHtml: contract.contentHtml ?? "",
      contractFileId: contract.contractFileId ?? undefined,
    });
  }, [contract, form]);

  const onSubmit = async (values: CreateEmploymentContractInput) => {
    if (!contract) return;
    try {
      await updateContract.mutateAsync({
        employeeId: contract.employeeId,
        id: contract.id,
        ...values,
      });
      toast.success("Cập nhật hợp đồng thành công");
      onClose();
    } catch (error) {
      applyFieldErrors(form.setError, error);
    }
  };

  return (
    <Dialog open={!!contract} onOpenChange={(open) => !open && onClose()}>
      <DialogContent showCloseButton={false} className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Pencil className="h-4 w-4" />
            Sửa hợp đồng
          </DialogTitle>
          <DialogDescription>
            Chỉ hợp đồng "Chưa có hiệu lực" được chỉnh sửa; ngày hiệu lực phải sau hôm nay.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <ContractDetailsFields
              form={form}
              contractTypes={selectableTypes}
              orgUnits={orgUnits}
              showTypeSelect
            />
            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>
                Hủy
              </Button>
              <Button type="submit" disabled={updateContract.isPending}>
                <Save className="mr-1.5 h-3.5 w-3.5" />
                {updateContract.isPending ? "Đang lưu..." : "Lưu"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
