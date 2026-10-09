import { StatusBadge } from "@/components/shared/status-badge";
import { getFileUrl } from "@/features/employees/api";
import { orgUnitDetailOptions } from "@/features/org-units/api";
import { formatDate } from "@/lib/date-utils";
import { AssignmentEventType, OrgEventReason, OrgEventType } from "@hrms/shared";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/org-units_/$orgUnitId/history")({
  component: HistoryTab,
});

/** Tab "Lịch sử": sự kiện trạng thái đơn vị + lịch sử bổ nhiệm/bãi nhiệm (UC 1.8, 1.10, 1.12, 1.39). */
function HistoryTab() {
  const { orgUnitId } = Route.useParams();
  const { data: orgDetail } = useQuery(orgUnitDetailOptions(orgUnitId));
  const unit = orgDetail?.data;
  if (!unit) return null;

  const statusEvents = [...(unit.statusEvents ?? [])].reverse();
  const assignmentEvents = unit.assignmentEvents ?? [];

  return (
    <div className="space-y-6">
      <section className="rounded-xl border bg-card p-6">
        <h3 className="mb-4 font-semibold">Lịch sử trạng thái đơn vị</h3>
        {statusEvents.length > 0 ? (
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-blue-50 text-sm font-semibold text-gray-700">
                  <th className="rounded-l-lg px-4 py-2.5 text-left font-medium">Sự kiện</th>
                  <th className="px-4 py-2.5 text-left font-medium">Ngày hiệu lực</th>
                  <th className="px-4 py-2.5 text-left font-medium">Quyết định</th>
                  <th className="px-4 py-2.5 text-left font-medium">Lý do</th>
                  <th className="rounded-r-lg px-4 py-2.5 text-left font-medium">Ghi chú</th>
                </tr>
              </thead>
              <tbody>
                {statusEvents.map((e) => (
                  <tr key={e.id} className="border-b border-gray-100 last:border-0">
                    <td className="px-4 py-2.5">
                      {OrgEventType[e.eventType]?.label ?? e.eventType}
                      {e.mergedIntoOrgUnitName && (
                        <span className="text-muted-foreground"> → {e.mergedIntoOrgUnitName}</span>
                      )}
                    </td>
                    <td className="px-4 py-2.5">{formatDate(e.effectiveOn)}</td>
                    <td className="px-4 py-2.5">
                      {e.decisionNo ? (
                        <>
                          {e.decisionNo}
                          {e.decisionOn && ` (${formatDate(e.decisionOn)})`}
                          {e.decisionFileId && (
                            <a
                              href={getFileUrl(e.decisionFileId)}
                              target="_blank"
                              rel="noreferrer"
                              className="ml-2 text-primary underline"
                            >
                              {e.decisionFileName ?? "File"}
                            </a>
                          )}
                        </>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="px-4 py-2.5">{OrgEventReason[e.reason]?.label ?? e.reason}</td>
                    <td className="px-4 py-2.5">{e.note ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="py-6 text-center text-sm text-muted-foreground">Chưa có sự kiện.</p>
        )}
      </section>

      <section className="rounded-xl border bg-card p-6">
        <h3 className="mb-4 font-semibold">Lịch sử bổ nhiệm / bãi nhiệm</h3>
        {assignmentEvents.length > 0 ? (
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-blue-50 text-sm font-semibold text-gray-700">
                  <th className="rounded-l-lg px-4 py-2.5 text-left font-medium">Sự kiện</th>
                  <th className="px-4 py-2.5 text-left font-medium">Ngày</th>
                  <th className="px-4 py-2.5 text-left font-medium">Mã NS</th>
                  <th className="px-4 py-2.5 text-left font-medium">Họ tên</th>
                  <th className="px-4 py-2.5 text-left font-medium">Chức vụ</th>
                  <th className="rounded-r-lg px-4 py-2.5 text-left font-medium">Kết thúc</th>
                </tr>
              </thead>
              <tbody>
                {assignmentEvents.map((a) => {
                  const isDismiss = a.eventType === "DISMISS";
                  return (
                    <tr key={a.id} className="border-b border-gray-100 last:border-0">
                      <td className="px-4 py-2.5">
                        <StatusBadge
                          label={AssignmentEventType[a.eventType]?.label ?? a.eventType}
                          variant={isDismiss ? "destructive" : "success"}
                        />
                      </td>
                      <td className="px-4 py-2.5">{formatDate(a.startedOn)}</td>
                      <td className="px-4 py-2.5">{a.staffCode}</td>
                      <td className="px-4 py-2.5">{a.fullName}</td>
                      <td className="px-4 py-2.5">{a.positionTitle ?? "Không chức vụ"}</td>
                      <td className="px-4 py-2.5">
                        {isDismiss ? "—" : a.endedOn ? formatDate(a.endedOn) : "Đang công tác"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="py-6 text-center text-sm text-muted-foreground">Chưa có sự kiện.</p>
        )}
      </section>
    </div>
  );
}
