import { ReadOnlyField } from "@/components/shared/read-only-field";
import { formatDate } from "@/lib/date-utils";
import type { EmployeeAssignment, PreviousJob } from "../types";

/** Quá trình bổ nhiệm/công tác tại trường (employee_assignments). */
export function AssignmentHistory({ assignments }: { assignments: EmployeeAssignment[] }) {
  if (assignments.length === 0) {
    return (
      <p className="py-4 text-center text-sm text-muted-foreground">
        Chưa có thông tin bổ nhiệm/công tác tại trường.
      </p>
    );
  }
  return (
    <div className="overflow-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-blue-50 text-sm font-semibold text-gray-700">
            <th className="rounded-l-lg px-4 py-2.5 text-left font-medium">Đơn vị</th>
            <th className="px-4 py-2.5 text-left font-medium">Chức vụ</th>
            <th className="px-4 py-2.5 text-left font-medium">Từ ngày</th>
            <th className="rounded-r-lg px-4 py-2.5 text-left font-medium">Đến ngày</th>
          </tr>
        </thead>
        <tbody>
          {assignments.map((a) => (
            <tr key={a.id} className="border-b border-gray-100 last:border-0">
              <td className="px-4 py-2.5">{a.orgUnitName}</td>
              <td className="px-4 py-2.5">{a.positionTitle ?? "—"}</td>
              <td className="px-4 py-2.5">{formatDate(a.startedOn)}</td>
              <td className="px-4 py-2.5">{a.endedOn ? formatDate(a.endedOn) : "Hiện tại"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** UC 1.35 tab "Công tác": quá trình công tác trước khi về trường + tại trường. */
export function WorkHistoryView({
  previousJobs,
  assignments,
}: {
  previousJobs: PreviousJob[];
  assignments: EmployeeAssignment[];
}) {
  return (
    <div className="space-y-6 rounded-xl border bg-card p-6">
      <div className="space-y-4">
        <p className="text-sm font-semibold">Quá trình công tác trước khi về trường</p>
        {previousJobs.length > 0 ? (
          previousJobs.map((job) => (
            <div key={job.id} className="grid grid-cols-[2fr_1fr_1fr] gap-4">
              <ReadOnlyField label="Tên nơi công tác" value={job.workplace} />
              <ReadOnlyField label="Từ ngày" value={formatDate(job.startedOn)} />
              <ReadOnlyField label="Đến ngày" value={formatDate(job.endedOn)} />
            </div>
          ))
        ) : (
          <p className="py-4 text-center text-sm text-muted-foreground">
            Chưa có thông tin quá trình công tác.
          </p>
        )}
      </div>
      <div className="h-px bg-border" />
      <div className="space-y-4">
        <p className="text-sm font-semibold">Quá trình công tác tại trường</p>
        <AssignmentHistory assignments={assignments} />
      </div>
    </div>
  );
}
