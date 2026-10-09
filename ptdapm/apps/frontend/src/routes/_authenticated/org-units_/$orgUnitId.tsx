import { FormSkeleton } from "@/components/shared/loading-skeleton";
import { QueryError } from "@/components/shared/query-error";
import { RoleGuard } from "@/components/shared/role-guard";
import { StatusBadgeFromCode } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { OrgUnitFormDialog } from "@/features/org-units/OrgUnitFormDialog";
import { type OrgStatusAction, UpdateStatusDialog } from "@/features/org-units/UpdateStatusDialog";
import { orgUnitDetailOptions } from "@/features/org-units/api";
import { useBreadcrumbOverrides } from "@/lib/breadcrumb-context";
import { authorizeRoute } from "@/lib/permissions";
import { OrgUnitStatus } from "@hrms/shared";
import { useQuery } from "@tanstack/react-query";
import { Outlet, createFileRoute, useNavigate, useRouterState } from "@tanstack/react-router";
import { Ban, GitMerge, Pencil } from "lucide-react";
import { useEffect, useState } from "react";

const TAB_ITEMS = [
  { value: "", label: "Thông tin chung", path: "" },
  { value: "staff", label: "Nhân sự", path: "/staff" },
  { value: "children", label: "Đơn vị trực thuộc", path: "/children" },
  { value: "history", label: "Lịch sử", path: "/history" },
] as const;

export const Route = createFileRoute("/_authenticated/org-units_/$orgUnitId")({
  beforeLoad: authorizeRoute("/org-units"),
  component: OrgUnitDetailLayout,
});

function OrgUnitDetailLayout() {
  const { orgUnitId } = Route.useParams();
  const navigate = useNavigate();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const { setOverrides } = useBreadcrumbOverrides();

  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [statusAction, setStatusAction] = useState<OrgStatusAction | null>(null);

  const {
    data: orgDetail,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery(orgUnitDetailOptions(orgUnitId));

  const unit = orgDetail?.data;

  // Set breadcrumb: "Sơ đồ tổ chức > DV001 - Ban Giám hiệu"
  useEffect(() => {
    if (unit) {
      setOverrides([
        { segment: orgUnitId, label: `${unit.unitCode} - ${unit.unitName}`, collapseAfter: true },
      ]);
    }
    return () => setOverrides([]);
  }, [orgUnitId, unit?.unitCode, unit?.unitName, setOverrides]);

  // Determine active tab from current path
  const basePath = `/org-units/${orgUnitId}`;
  const activeTab = (() => {
    const suffix = currentPath.replace(basePath, "").replace(/^\//, "");
    return suffix || "";
  })();

  const navigateToTab = (path: string) => {
    switch (path) {
      case "":
        return navigate({ to: "/org-units/$orgUnitId", params: { orgUnitId } });
      case "/staff":
        return navigate({ to: "/org-units/$orgUnitId/staff", params: { orgUnitId } });
      case "/children":
        return navigate({ to: "/org-units/$orgUnitId/children", params: { orgUnitId } });
      case "/history":
        return navigate({ to: "/org-units/$orgUnitId/history", params: { orgUnitId } });
      default:
        return navigate({ to: "/org-units/$orgUnitId", params: { orgUnitId } });
    }
  };

  if (isError) {
    return <QueryError error={error} onRetry={refetch} />;
  }

  if (isLoading) {
    return <FormSkeleton fields={6} />;
  }

  if (!unit) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-muted-foreground">Không tìm thấy đơn vị tổ chức.</p>
      </div>
    );
  }

  const isActive = unit.status === "active";

  return (
    <div>
      {/* ── Status + Action Buttons ─────── */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">Trạng thái:</span>
          <StatusBadgeFromCode
            code={unit.status}
            label={OrgUnitStatus[unit.status]?.label ?? unit.status}
          />
        </div>
        <div className="flex flex-wrap justify-end gap-2">
          <RoleGuard roles={["ADMIN"]}>
            {isActive && (
              <Button variant="outline" onClick={() => setEditDialogOpen(true)}>
                <Pencil className="mr-2 h-4 w-4" />
                Sửa đơn vị
              </Button>
            )}
          </RoleGuard>
          <RoleGuard roles={["ADMIN", "TCCB"]}>
            {(["MERGE", "DISSOLVE"] as const).map((action) => (
              <span key={action} title={isActive ? undefined : "Đơn vị này không còn hoạt động"}>
                <Button
                  variant={action === "DISSOLVE" ? "destructive" : "outline"}
                  disabled={!isActive}
                  onClick={() => setStatusAction(action)}
                >
                  {action === "DISSOLVE" ? (
                    <Ban className="mr-2 h-4 w-4" />
                  ) : (
                    <GitMerge className="mr-2 h-4 w-4" />
                  )}
                  {action === "DISSOLVE" ? "Giải thể" : "Sáp nhập"}
                </Button>
              </span>
            ))}
          </RoleGuard>
        </div>
      </div>
      {!isActive && (
        <p className="mb-4 rounded-md border bg-muted px-3 py-2 text-sm text-muted-foreground">
          Đơn vị này không còn hoạt động
        </p>
      )}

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
        <TabsList className="w-full justify-start" aria-label="Chi tiết đơn vị">
          {TAB_ITEMS.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} aria-label={`Tab ${tab.label}`}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* ── Tab Content (child routes) ──── */}
      <Outlet />

      {/* ── Edit Dialog ──────────────────── */}
      <OrgUnitFormDialog
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        editingItem={unit}
      />

      {statusAction && (
        <UpdateStatusDialog
          open={!!statusAction}
          onOpenChange={(open) => {
            if (!open) setStatusAction(null);
          }}
          action={statusAction}
          orgUnitId={unit.id}
          orgUnitName={unit.unitName}
          activeChildren={unit.children.filter((c) => c.status === "active")}
        />
      )}
    </div>
  );
}
