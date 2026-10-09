import { FormSkeleton } from "@/components/shared/loading-skeleton";
import { RoleGuard } from "@/components/shared/role-guard";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/features/auth/hooks";
import { useEmployeeDetail } from "@/features/employees/api";
import { TerminateEmployeeDialog } from "@/features/employees/components/TerminateEmployeeDialog";
import { useBreadcrumbOverrides } from "@/lib/breadcrumb-context";
import { authorizeRoute } from "@/lib/permissions";
import { EMPLOYEE_PROFILE_MANAGE_ROLES } from "@hrms/shared";
import { Link, Outlet, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useRouterState } from "@tanstack/react-router";
import { ArrowLeft, Pencil, SearchX, UserX } from "lucide-react";
import { useEffect, useState } from "react";

// UC 1.35: 7 read-only tabs.
const TAB_ITEMS = [
  { value: "", label: "Thông tin chung", path: "" },
  { value: "education", label: "Trình độ & Chức danh", path: "/education" },
  { value: "party", label: "Đảng/Đoàn", path: "/party" },
  { value: "salary", label: "Lương & Phụ cấp", path: "/salary" },
  { value: "contracts", label: "Hợp đồng", path: "/contracts" },
  { value: "rewards", label: "Khen thưởng/Kỷ luật", path: "/rewards" },
  { value: "work-history", label: "Công tác", path: "/work-history" },
] as const;

export const Route = createFileRoute("/_authenticated/employees_/$employeeId")({
  beforeLoad: authorizeRoute("/employees"),
  component: EmployeeDetailLayout,
});

function EmployeeDetailLayout() {
  const { employeeId } = Route.useParams();
  const navigate = useNavigate({ from: "/employees/$employeeId" });
  const { user } = useAuth();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const [showResignDialog, setShowResignDialog] = useState(false);

  const { aggregate, employee: emp, isLoading } = useEmployeeDetail(employeeId);
  const { setOverrides } = useBreadcrumbOverrides();

  useEffect(() => {
    if (emp) {
      setOverrides([
        { segment: employeeId, label: `${emp.staffCode} - ${emp.fullName}`, collapseAfter: true },
      ]);
    }
    return () => setOverrides([]);
  }, [employeeId, emp?.staffCode, emp?.fullName, setOverrides]);

  // Determine active tab from current path
  const basePath = `/employees/${employeeId}`;
  const activeTab = (() => {
    const suffix = currentPath.replace(basePath, "").replace(/^\//, "");
    return suffix || "";
  })();

  const canManage = !!user && EMPLOYEE_PROFILE_MANAGE_ROLES.includes(user.role);
  const canEdit = canManage && emp?.workStatus !== "terminated";
  const isTerminated = emp?.workStatus === "terminated";
  // TCKT only receives evaluations marked visibleToTckt; with none, the tab is hidden.
  const visibleTabs = TAB_ITEMS.filter(
    (tab) => tab.value !== "rewards" || canManage || (aggregate?.evaluations.length ?? 0) > 0,
  );

  if (isLoading) {
    return <FormSkeleton fields={8} />;
  }

  if (!emp || !aggregate) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
        <SearchX className="h-10 w-10 text-muted-foreground" />
        <div>
          <p className="text-lg font-semibold">Không tìm thấy hồ sơ</p>
          <p className="text-sm text-muted-foreground">
            Hồ sơ nhân sự không tồn tại hoặc đã bị xóa.
          </p>
        </div>
        <Button variant="outline" asChild>
          <Link to="/employees">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Về danh sách hồ sơ
          </Link>
        </Button>
      </div>
    );
  }

  const navigateToTab = (path: (typeof TAB_ITEMS)[number]["path"]) => {
    switch (path) {
      case "":
        return navigate({ to: "/employees/$employeeId", params: { employeeId } });
      case "/work-history":
        return navigate({ to: "/employees/$employeeId/work-history", params: { employeeId } });
      case "/education":
        return navigate({ to: "/employees/$employeeId/education", params: { employeeId } });
      case "/party":
        return navigate({ to: "/employees/$employeeId/party", params: { employeeId } });
      case "/salary":
        return navigate({ to: "/employees/$employeeId/salary", params: { employeeId } });
      case "/contracts":
        return navigate({ to: "/employees/$employeeId/contracts", params: { employeeId } });
      case "/rewards":
        return navigate({ to: "/employees/$employeeId/rewards", params: { employeeId } });
      default:
        return navigate({ to: "/employees/$employeeId", params: { employeeId } });
    }
  };

  return (
    <div>
      {/* ── Action Buttons ───────────────── */}
      <div className="flex items-center justify-end gap-3 mb-4">
        <RoleGuard roles={[...EMPLOYEE_PROFILE_MANAGE_ROLES]}>
          {canEdit && (
            <Button variant="outline" asChild>
              <Link
                to="/employees/$employeeId/edit"
                params={{ employeeId }}
                search={{ from: "detail" }}
              >
                <Pencil className="mr-2 h-4 w-4" />
                Sửa hồ sơ
              </Link>
            </Button>
          )}
          {canManage && (
            <Button
              variant="destructive"
              disabled={isTerminated}
              title={isTerminated ? "Nhân sự này đã được đánh dấu thôi việc trước đó." : undefined}
              onClick={() => setShowResignDialog(true)}
            >
              <UserX className="mr-2 h-4 w-4" />
              {isTerminated ? "Đã thôi việc" : "Đánh dấu thôi việc"}
            </Button>
          )}
        </RoleGuard>
      </div>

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
        <TabsList className="w-full justify-start overflow-x-auto" aria-label="Chi tiết nhân sự">
          {visibleTabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} aria-label={`Tab ${tab.label}`}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* ── Tab Content (child routes) ──── */}
      <Outlet />

      <TerminateEmployeeDialog
        aggregate={aggregate}
        open={showResignDialog}
        onOpenChange={setShowResignDialog}
        onCancel={() => navigate({ to: "/employees" })}
      />
    </div>
  );
}
