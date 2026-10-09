import { PageHeader } from "@/components/layout/page-header";
import { FormSkeleton } from "@/components/shared/loading-skeleton";
import { QueryError } from "@/components/shared/query-error";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMyEmployeeDetail } from "@/features/employees/api";
import { orgUnitDetailOptions } from "@/features/org-units/api";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { Outlet, createFileRoute, useNavigate, useRouterState } from "@tanstack/react-router";

const TAB_ITEMS = [
  { value: "", label: "Thông tin chung", path: "" },
  { value: "staff", label: "Nhân sự", path: "/staff" },
  { value: "children", label: "Đơn vị trực thuộc", path: "/children" },
] as const;

export const Route = createFileRoute("/_authenticated/my/org")({
  component: MyOrgLayout,
});

function MyOrgLayout() {
  const navigate = useNavigate();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const { employee, isLoading: empLoading } = useMyEmployeeDetail();
  const orgUnitId = employee?.currentOrgUnitId;

  const {
    data: orgDetail,
    isLoading: orgLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    ...orgUnitDetailOptions(orgUnitId ?? ""),
    enabled: !!orgUnitId,
  });

  const isLoading = empLoading || orgLoading;

  // Determine active tab from current path
  const basePath = "/my/org";
  const activeTab = (() => {
    const suffix = currentPath.replace(basePath, "").replace(/^\//, "");
    return suffix || "";
  })();

  const navigateToTab = (path: string) => {
    switch (path) {
      case "":
        return navigate({ to: "/my/org" });
      case "/staff":
        return navigate({ to: "/my/org/staff" });
      case "/children":
        return navigate({ to: "/my/org/children" });
      default:
        return navigate({ to: "/my/org" });
    }
  };

  if (isError) {
    return (
      <div>
        <PageHeader title="Đơn vị công tác" description="Thông tin đơn vị công tác của bạn" />
        <QueryError error={error} onRetry={refetch} />
      </div>
    );
  }

  if (isLoading) {
    return (
      <div>
        <PageHeader title="Đơn vị công tác" description="Thông tin đơn vị công tác của bạn" />
        <FormSkeleton fields={6} />
      </div>
    );
  }

  if (!orgUnitId || !orgDetail?.data) {
    return (
      <div>
        <PageHeader title="Đơn vị công tác" description="Thông tin đơn vị công tác của bạn" />
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            Chưa có thông tin đơn vị công tác.
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Đơn vị công tác" description="Thông tin đơn vị công tác của bạn" />

      {/* ── Tab Navigation ───────────────── */}
      <Tabs
        value={activeTab}
        onValueChange={(val) => {
          const tab = TAB_ITEMS.find((t) => t.value === val);
          if (tab) {
            void navigateToTab(tab.path);
          }
        }}
        className="mb-6"
      >
        <TabsList className="w-full justify-start" aria-label="Đơn vị công tác">
          {TAB_ITEMS.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} aria-label={`Tab ${tab.label}`}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* ── Tab Content (child routes) ──── */}
      <Outlet />
    </div>
  );
}
