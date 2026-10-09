import { FormSkeleton } from "@/components/shared/loading-skeleton";
import { useEmployeeDetail } from "@/features/employees/api";
import { AssignmentHistory } from "@/features/employees/components/work-history-view";
import { createFileRoute } from "@tanstack/react-router";
import { Building2 } from "lucide-react";

export const Route = createFileRoute("/_authenticated/employees_/$employeeId/assignments")({
  component: AssignmentsTab,
});

function AssignmentsTab() {
  const { employeeId } = Route.useParams();
  const { aggregate, isLoading } = useEmployeeDetail(employeeId);

  if (isLoading) return <FormSkeleton fields={3} />;

  return (
    <div className="rounded-xl border bg-card p-6">
      <div className="mb-4 flex items-center gap-2">
        <Building2 className="h-5 w-5 text-muted-foreground" />
        <h3 className="text-base font-semibold">Quá trình bổ nhiệm</h3>
      </div>
      <AssignmentHistory assignments={aggregate?.assignments ?? []} />
    </div>
  );
}
