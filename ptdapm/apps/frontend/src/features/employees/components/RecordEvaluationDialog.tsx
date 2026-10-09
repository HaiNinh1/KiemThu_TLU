import { ApiError } from "@/api/client";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { applyFieldErrors } from "@/lib/error-handler";
import type { CreateEvaluationInput, EvalTypeCode } from "@hrms/shared";
import { AlertTriangle } from "lucide-react";
import { useEffect, useState } from "react";
import type { UseFormSetError } from "react-hook-form";
import { toast } from "sonner";
import { lookupEmployeeByCode, useCreateEvaluation } from "../api";
import type { EmployeeCodeLookup } from "../types";
import {
  DisciplineFormDialog,
  RewardFormDialog,
  cleanEvaluationInput,
} from "./evaluation-form-dialogs";

export const TERMINATED_EVALUATION_MESSAGE =
  "Không thể ghi nhận đánh giá cho nhân sự đã thôi việc.";
const EMPLOYEE_NOT_FOUND_MESSAGE = "Không tìm thấy nhân sự";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Pre-fills the staff code (e.g. when opened from an employee's profile). */
  initialStaffCode?: string;
  /** UC 1.40 E3: "Hủy" at step 2 returns to the employee list. */
  onCancel?: () => void;
};

/**
 * UC 1.40 — Ghi nhận đánh giá: nhập mã nhân sự + chọn loại → kiểm tra mã (E1) và trạng thái
 * thôi việc (E4) → hiện form khen thưởng / kỷ luật tương ứng.
 */
export function RecordEvaluationDialog({ open, onOpenChange, initialStaffCode, onCancel }: Props) {
  const [staffCode, setStaffCode] = useState("");
  const [evalType, setEvalType] = useState<EvalTypeCode>("REWARD");
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [isLooking, setIsLooking] = useState(false);
  const [target, setTarget] = useState<EmployeeCodeLookup | null>(null);
  const createEvaluation = useCreateEvaluation();

  useEffect(() => {
    if (open) {
      setStaffCode(initialStaffCode ?? "");
      setEvalType("REWARD");
      setLookupError(null);
      setTarget(null);
    }
  }, [open, initialStaffCode]);

  const handleContinue = async () => {
    const code = staffCode.trim();
    if (!code) {
      setLookupError("Vui lòng nhập mã nhân sự");
      return;
    }
    setIsLooking(true);
    setLookupError(null);
    try {
      const { data } = await lookupEmployeeByCode(code);
      if (data.workStatus === "terminated") {
        setLookupError(TERMINATED_EVALUATION_MESSAGE);
        return;
      }
      setTarget(data);
      onOpenChange(false);
    } catch (error) {
      setLookupError(
        error instanceof ApiError && error.status === 404
          ? EMPLOYEE_NOT_FOUND_MESSAGE
          : "Không thể kiểm tra mã nhân sự, vui lòng thử lại",
      );
    } finally {
      setIsLooking(false);
    }
  };

  const handleSubmit = async (
    input: CreateEvaluationInput,
    setError: UseFormSetError<CreateEvaluationInput>,
  ) => {
    if (!target) return;
    try {
      await createEvaluation.mutateAsync({
        employeeId: target.id,
        ...cleanEvaluationInput(input),
      });
      toast.success(
        input.evalType === "REWARD"
          ? "Ghi nhận khen thưởng thành công"
          : "Ghi nhận kỷ luật thành công",
      );
      setTarget(null);
    } catch (error) {
      applyFieldErrors(setError, error);
    }
  };

  const closeForm = (formOpen: boolean) => {
    if (!formOpen) setTarget(null);
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Thêm đánh giá khen thưởng / kỷ luật</DialogTitle>
            <DialogDescription>Nhập mã nhân sự và chọn loại đánh giá.</DialogDescription>
          </DialogHeader>

          <form
            id="record-evaluation-lookup"
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              void handleContinue();
            }}
          >
            <div className="space-y-2">
              <Label htmlFor="evaluation-staff-code">
                Mã nhân sự <span className="text-red-500">*</span>
              </Label>
              <Input
                id="evaluation-staff-code"
                placeholder="VD: CB2026001"
                value={staffCode}
                onChange={(e) => {
                  setStaffCode(e.target.value);
                  setLookupError(null);
                }}
                autoFocus
              />
            </div>
            <div className="space-y-2">
              <Label>Loại đánh giá</Label>
              <RadioGroup
                value={evalType}
                onValueChange={(v) => setEvalType(v as EvalTypeCode)}
                className="flex gap-6"
              >
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="REWARD" id="eval-type-reward" />
                  <Label htmlFor="eval-type-reward" className="font-normal">
                    Khen thưởng
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="DISCIPLINE" id="eval-type-discipline" />
                  <Label htmlFor="eval-type-discipline" className="font-normal">
                    Kỷ luật
                  </Label>
                </div>
              </RadioGroup>
            </div>
            {lookupError && (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>{lookupError}</AlertDescription>
              </Alert>
            )}
          </form>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                onOpenChange(false);
                onCancel?.();
              }}
            >
              Hủy
            </Button>
            <Button type="submit" form="record-evaluation-lookup" disabled={isLooking}>
              {isLooking ? "Đang kiểm tra..." : "Tiếp tục"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <RewardFormDialog
        open={!!target && evalType === "REWARD"}
        onOpenChange={closeForm}
        staffCode={target ? `${target.staffCode} - ${target.fullName}` : undefined}
        isSubmitting={createEvaluation.isPending}
        onSubmit={handleSubmit}
      />
      <DisciplineFormDialog
        open={!!target && evalType === "DISCIPLINE"}
        onOpenChange={closeForm}
        staffCode={target ? `${target.staffCode} - ${target.fullName}` : undefined}
        isSubmitting={createEvaluation.isPending}
        onSubmit={handleSubmit}
      />
    </>
  );
}
