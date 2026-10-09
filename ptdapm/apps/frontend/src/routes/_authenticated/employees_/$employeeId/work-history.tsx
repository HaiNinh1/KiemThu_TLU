import { FormSkeleton } from "@/components/shared/loading-skeleton";
import { useEmployeeDetail } from "@/features/employees/api";
import { WorkHistoryView } from "@/features/employees/components/work-history-view";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/employees_/$employeeId/work-history")({
  component: WorkHistoryTab,
});

function WorkHistoryTab() {
  const { employeeId } = Route.useParams();
  const { aggregate, isLoading } = useEmployeeDetail(employeeId);

  if (isLoading) return <FormSkeleton fields={3} />;

  return (
    <WorkHistoryView
      previousJobs={aggregate?.previousJobs ?? []}
      assignments={aggregate?.assignments ?? []}
    />
  );
}
