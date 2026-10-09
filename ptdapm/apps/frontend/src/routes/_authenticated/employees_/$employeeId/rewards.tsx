import { FormSkeleton } from "@/components/shared/loading-skeleton";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/hooks";
import {
  useEmployeeDetail,
  useUpdateEvaluation,
} from "@/features/employees/api";
import { RecordEvaluationDialog } from "@/features/employees/components/RecordEvaluationDialog";
import {
  DisciplineFormDialog,
  RewardFormDialog,
  cleanEvaluationInput,
} from "@/features/employees/components/evaluation-form-dialogs";
import type { EmployeeEvaluation } from "@/features/employees/types";
import { formatDate } from "@/lib/date-utils";
import { applyFieldErrors } from "@/lib/error-handler";
import { type CreateEvaluationInput, EMPLOYEE_PROFILE_MANAGE_ROLES } from "@hrms/shared";
import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, Award, Pencil, Plus } from "lucide-react";
import { useState } from "react";
import type { UseFormSetError } from "react-hook-form";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/employees_/$employeeId/rewards")({
  component: RewardsTab,
});

function RewardsTab() {
  const { employeeId } = Route.useParams();
  const { aggregate, isLoading } = useEmployeeDetail(employeeId);
  const { user } = useAuth();
  const updateEvaluation = useUpdateEvaluation();

  const [showRecordDialog, setShowRecordDialog] = useState(false);
  const [editingReward, setEditingReward] = useState<EmployeeEvaluation | null>(null);
  const [editingDiscipline, setEditingDiscipline] = useState<EmployeeEvaluation | null>(null);

  if (isLoading) return <FormSkeleton fields={3} />;
  if (!aggregate) return null;

  const evaluations = (aggregate?.evaluations ?? []) as EmployeeEvaluation[];
  const rewards = evaluations.filter((e) => e.evalType === "REWARD");
  const disciplines = evaluations.filter((e) => e.evalType === "DISCIPLINE");
  const staffCode = aggregate.employee?.staffCode ?? "";
  // UC 1.40: chỉ TCCB ghi nhận/sửa đánh giá, và không áp dụng cho nhân sự đã thôi việc.
  const canManage =
    !!user &&
    EMPLOYEE_PROFILE_MANAGE_ROLES.includes(user.role) &&
    aggregate.employee.workStatus !== "terminated";

  const handleUpdateReward = async (
    id: string,
    input: CreateEvaluationInput,
    setError: UseFormSetError<CreateEvaluationInput>,
  ) => {
    try {
      await updateEvaluation.mutateAsync({ employeeId, id, ...cleanEvaluationInput(input) });
      toast.success("Cập nhật khen thưởng thành công");
      setEditingReward(null);
    } catch (error) {
      applyFieldErrors(setError, error);
    }
  };

  const handleUpdateDiscipline = async (
    id: string,
    input: CreateEvaluationInput,
    setError: UseFormSetError<CreateEvaluationInput>,
  ) => {
    try {
      await updateEvaluation.mutateAsync({ employeeId, id, ...cleanEvaluationInput(input) });
      toast.success("Cập nhật kỷ luật thành công");
      setEditingDiscipline(null);
    } catch (error) {
      applyFieldErrors(setError, error);
    }
  };

  return (
    <div className="space-y-6">
      {canManage && (
        <div className="flex justify-end">
          <Button size="sm" className="gap-1.5" onClick={() => setShowRecordDialog(true)}>
            <Plus className="h-4 w-4" />
            Thêm đánh giá
          </Button>
        </div>
      )}
      {/* ── Khen thưởng Section ── */}
      <div className="rounded-xl border bg-card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-base font-semibold">
            <Award className="h-4 w-4 text-yellow-500" />
            Khen thưởng
          </h3>
        </div>

        {rewards.length > 0 ? (
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-blue-50 text-sm font-semibold text-gray-700">
                  <th className="rounded-l-lg px-4 py-3 text-left font-medium">Loại khen thưởng</th>
                  <th className="px-4 py-3 text-left font-medium">Tên khen thưởng</th>
                  <th className="px-4 py-3 text-left font-medium">Ngày quyết định</th>
                  <th className="px-4 py-3 text-left font-medium">Số quyết định</th>
                  <th className="px-4 py-3 text-left font-medium">Nội dung</th>
                  <th className="px-4 py-3 text-left font-medium">Số tiền thưởng</th>
                  {canManage && (
                    <th className="rounded-r-lg px-4 py-3 text-left font-medium">Thao tác</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {rewards.map((r, i) => (
                  <tr key={r.id ?? i} className="border-b border-gray-100 last:border-0">
                    <td className="px-4 py-3">{r.rewardType ?? "—"}</td>
                    <td className="px-4 py-3">{r.rewardName ?? "—"}</td>
                    <td className="px-4 py-3">{formatDate(r.decisionOn)}</td>
                    <td className="px-4 py-3">{r.decisionNo ?? "—"}</td>
                    <td className="max-w-[200px] truncate px-4 py-3">{r.content ?? "—"}</td>
                    <td className="px-4 py-3">
                      {r.rewardAmount ? Number(r.rewardAmount).toLocaleString("vi-VN") : "—"}
                    </td>
                    {canManage && (
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          title="Chỉnh sửa"
                          className="rounded-md p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                          onClick={() => setEditingReward(r)}
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="py-12 text-center text-sm text-muted-foreground">Chưa có khen thưởng.</p>
        )}
      </div>

      {/* ── Kỷ luật Section ── */}
      <div className="rounded-xl border bg-card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-base font-semibold">
            <AlertTriangle className="h-4 w-4 text-destructive" />
            Kỷ luật
          </h3>
        </div>

        {disciplines.length > 0 ? (
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-blue-50 text-sm font-semibold text-gray-700">
                  <th className="rounded-l-lg px-4 py-3 text-left font-medium">Loại kỷ luật</th>
                  <th className="px-4 py-3 text-left font-medium">Tên kỷ luật</th>
                  <th className="px-4 py-3 text-left font-medium">Ngày quyết định</th>
                  <th className="px-4 py-3 text-left font-medium">Lý do</th>
                  <th className="px-4 py-3 text-left font-medium">Hình thức xử lý</th>
                  {canManage && (
                    <th className="rounded-r-lg px-4 py-3 text-left font-medium">Thao tác</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {disciplines.map((d, i) => (
                  <tr key={d.id ?? i} className="border-b border-gray-100 last:border-0">
                    <td className="px-4 py-3">{d.disciplineType ?? "—"}</td>
                    <td className="px-4 py-3">{d.disciplineName ?? "—"}</td>
                    <td className="px-4 py-3">{formatDate(d.decisionOn)}</td>
                    <td className="max-w-[200px] truncate px-4 py-3">{d.reason ?? "—"}</td>
                    <td className="px-4 py-3">{d.actionForm ?? "—"}</td>
                    {canManage && (
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          title="Chỉnh sửa"
                          className="rounded-md p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                          onClick={() => setEditingDiscipline(d)}
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="py-12 text-center text-sm text-muted-foreground">Chưa có kỷ luật.</p>
        )}
      </div>

      {/* ── Reward Dialogs ── */}
      <RecordEvaluationDialog
        open={showRecordDialog}
        onOpenChange={setShowRecordDialog}
        initialStaffCode={staffCode}
      />
      <RewardFormDialog
        open={!!editingReward}
        onOpenChange={(open) => {
          if (!open) setEditingReward(null);
        }}
        evaluation={editingReward}
        staffCode={staffCode}
        isSubmitting={updateEvaluation.isPending}
        onSubmit={(input, setError) => handleUpdateReward(editingReward!.id, input, setError)}
      />

      {/* ── Discipline Dialogs ── */}
      <DisciplineFormDialog
        open={!!editingDiscipline}
        onOpenChange={(open) => {
          if (!open) setEditingDiscipline(null);
        }}
        evaluation={editingDiscipline}
        staffCode={staffCode}
        isSubmitting={updateEvaluation.isPending}
        onSubmit={(input, setError) =>
          handleUpdateDiscipline(editingDiscipline!.id, input, setError)
        }
      />
    </div>
  );
}

