import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { StatusBadgeFromCode } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/hooks";
import type { CatalogStatusCode } from "@hrms/shared";
import { CatalogStatus } from "@hrms/shared";
import type { ColumnDef } from "@tanstack/react-table";
import { Power } from "lucide-react";
import { toast } from "sonner";
import { useSetContractTypeStatus } from "./api";

export interface ContractTypeRow {
  id: string;
  contractTypeName: string;
  minMonths: number;
  maxMonths: number;
  maxRenewals: number;
  renewalGraceDays: number;
  status: CatalogStatusCode;
}

/** UC 1.22: toggle "Đang sử dụng" ↔ "Ngừng sử dụng" after a confirmation dialog. */
function StatusToggle({ item }: { item: ContractTypeRow }) {
  const { hasRole } = useAuth();
  const setStatus = useSetContractTypeStatus();
  if (!hasRole("ADMIN", "TCCB")) return null;

  const next: CatalogStatusCode = item.status === "active" ? "inactive" : "active";
  const nextLabel = CatalogStatus[next].label;

  return (
    <ConfirmDialog
      trigger={
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-7 gap-1 px-2 text-xs"
          disabled={setStatus.isPending}
        >
          <Power className="h-3.5 w-3.5" />
          Thay đổi trạng thái
        </Button>
      }
      title="Thay đổi trạng thái loại hợp đồng"
      description={`Chuyển "${item.contractTypeName}" sang trạng thái "${nextLabel}"?`}
      variant={next === "inactive" ? "destructive" : "default"}
      onConfirm={async () => {
        try {
          await setStatus.mutateAsync({ id: item.id, status: next });
          toast.success("Cập nhật trạng thái thành công");
        } catch {
          // error toast is shown by the API client
        }
      }}
    />
  );
}

const muted = (row: ContractTypeRow) => (row.status === "inactive" ? "text-muted-foreground" : "");

export const contractTypeColumns: ColumnDef<ContractTypeRow, unknown>[] = [
  {
    accessorKey: "contractTypeName",
    header: "Tên loại hợp đồng",
    cell: ({ row }) => <span className={muted(row.original)}>{row.original.contractTypeName}</span>,
  },
  {
    accessorKey: "minMonths",
    header: "Tối thiểu (tháng)",
    cell: ({ row }) => <span className={muted(row.original)}>{row.original.minMonths}</span>,
  },
  {
    accessorKey: "maxMonths",
    header: "Tối đa (tháng)",
    cell: ({ row }) => <span className={muted(row.original)}>{row.original.maxMonths}</span>,
  },
  {
    accessorKey: "maxRenewals",
    header: "Gia hạn tối đa",
    cell: ({ row }) => <span className={muted(row.original)}>{row.original.maxRenewals}</span>,
  },
  {
    accessorKey: "renewalGraceDays",
    header: "Chờ gia hạn (ngày)",
    cell: ({ row }) => <span className={muted(row.original)}>{row.original.renewalGraceDays}</span>,
  },
  {
    accessorKey: "status",
    header: "Trạng thái",
    cell: ({ row }) => {
      const s = CatalogStatus[row.original.status as keyof typeof CatalogStatus];
      return (
        <div className="flex items-center gap-2">
          <StatusBadgeFromCode code={row.original.status} label={s?.label ?? row.original.status} />
          <StatusToggle item={row.original} />
        </div>
      );
    },
  },
];
