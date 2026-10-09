import { FormSkeleton } from "@/components/shared/loading-skeleton";
import { useMyEmployeeDetail } from "@/features/employees/api";
import { WorkHistoryView } from "@/features/employees/components/work-history-view";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/my/profile/work-history")({
  component: WorkHistoryTab,
});

function WorkHistoryTab() {
  const { aggregate, isLoading } = useMyEmployeeDetail();

  if (isLoading) return <FormSkeleton fields={3} />;

  return (
    <WorkHistoryView
      previousJobs={aggregate?.previousJobs ?? []}
      assignments={aggregate?.assignments ?? []}
    />
  );
}
