import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { formatForInput } from "@/lib/date-utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { type CreateEvaluationInput, createEvaluationSchema } from "@hrms/shared";
import { Pencil, Plus } from "lucide-react";
import { useEffect } from "react";
import { type UseFormSetError, useForm } from "react-hook-form";
import type { EmployeeEvaluation } from "../types";

/** Convert empty/whitespace-only strings to null so Zod `.nullish()` accepts them. */
export function cleanEvaluationInput(input: CreateEvaluationInput): CreateEvaluationInput {
  const cleaned = { ...input };
  for (const key of Object.keys(cleaned) as (keyof typeof cleaned)[]) {
    const val = cleaned[key];
    if (typeof val === "string" && val.trim() === "") {
      (cleaned as Record<string, unknown>)[key] = null;
    }
  }
  return cleaned;
}

// ──────────────────────────────────────────────────────────────────────
// Reward Form Dialog
// ──────────────────────────────────────────────────────────────────────

export function RewardFormDialog({
  open,
  onOpenChange,
  evaluation,
  staffCode,
  isSubmitting,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  evaluation?: EmployeeEvaluation | null;
  staffCode?: string;
  isSubmitting: boolean;
  onSubmit: (
    input: CreateEvaluationInput,
    setError: UseFormSetError<CreateEvaluationInput>,
  ) => Promise<void>;
}) {
  const isEditing = !!evaluation;
  const form = useForm<CreateEvaluationInput>({
    resolver: zodResolver(createEvaluationSchema),
    defaultValues: {
      evalType: "REWARD",
      rewardType: "",
      rewardName: "",
      decisionOn: "",
      decisionNo: "",
      content: "",
      rewardAmount: "",
      visibleToEmployee: true,
      visibleToTckt: true,
    },
  });

  useEffect(() => {
    if (!open) return;
    form.reset({
      evalType: "REWARD",
      rewardType: evaluation?.rewardType ?? "",
      rewardName: evaluation?.rewardName ?? "",
      decisionOn: formatForInput(evaluation?.decisionOn),
      decisionNo: evaluation?.decisionNo ?? "",
      content: evaluation?.content ?? "",
      rewardAmount: evaluation?.rewardAmount ?? "",
      visibleToEmployee: evaluation?.visibleToEmployee ?? true,
      visibleToTckt: evaluation?.visibleToTckt ?? true,
    });
  }, [open, evaluation, form]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className="sm:max-w-2xl">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2">
              {isEditing ? (
                <Pencil className="h-4 w-4" />
              ) : (
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-50 text-blue-700">
                  <Plus className="h-4 w-4" />
                </span>
              )}
              {isEditing ? "Chỉnh sửa khen thưởng" : "Thêm khen thưởng"}
            </DialogTitle>
            {staffCode && (
              <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                Mã nhân sự: {staffCode}
              </span>
            )}
          </div>
          <DialogDescription className="sr-only">
            Nhập thông tin khen thưởng cho nhân sự.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit((values) => onSubmit(values, form.setError))}
            className="space-y-4"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="rewardType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Loại khen thưởng <span className="text-red-500">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Nhập loại khen thưởng"
                        {...field}
                        value={field.value ?? ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="rewardName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Tên khen thưởng <span className="text-red-500">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Nhập tên khen thưởng"
                        {...field}
                        value={field.value ?? ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="decisionOn"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Ngày quyết định <span className="text-red-500">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input type="date" {...field} value={field.value ?? ""} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="decisionNo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Số quyết định <span className="text-red-500">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Nhập số quyết định"
                        {...field}
                        value={field.value ?? ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Nội dung <span className="text-red-500">*</span>
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Nhập nội dung khen thưởng"
                      rows={3}
                      {...field}
                      value={field.value ?? ""}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="rewardAmount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Số tiền thưởng</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="VD: 1000000 hoặc 1000000.00"
                      inputMode="decimal"
                      {...field}
                      value={field.value ?? ""}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="rounded-lg border bg-muted/30 p-4">
              <p className="mb-3 text-sm font-medium text-muted-foreground">Cài đặt hiển thị</p>
              <div className="space-y-3">
                <FormField
                  control={form.control}
                  name="visibleToEmployee"
                  render={({ field }) => (
                    <FormItem className="flex items-center gap-2 space-y-0">
                      <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <FormLabel className="font-normal">Hiển thị với Cán bộ/Giảng viên</FormLabel>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="visibleToTckt"
                  render={({ field }) => (
                    <FormItem className="flex items-center gap-2 space-y-0">
                      <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <FormLabel className="font-normal">Hiển thị với Phòng TCKT</FormLabel>
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Hủy
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Đang lưu..." : "Lưu"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

// ──────────────────────────────────────────────────────────────────────
// Discipline Form Dialog
// ──────────────────────────────────────────────────────────────────────

export function DisciplineFormDialog({
  open,
  onOpenChange,
  evaluation,
  staffCode,
  isSubmitting,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  evaluation?: EmployeeEvaluation | null;
  staffCode?: string;
  isSubmitting: boolean;
  onSubmit: (
    input: CreateEvaluationInput,
    setError: UseFormSetError<CreateEvaluationInput>,
  ) => Promise<void>;
}) {
  const isEditing = !!evaluation;
  const form = useForm<CreateEvaluationInput>({
    resolver: zodResolver(createEvaluationSchema),
    defaultValues: {
      evalType: "DISCIPLINE",
      disciplineType: "",
      disciplineName: "",
      decisionOn: "",
      reason: "",
      actionForm: "",
      visibleToEmployee: true,
      visibleToTckt: true,
    },
  });

  useEffect(() => {
    if (!open) return;
    form.reset({
      evalType: "DISCIPLINE",
      disciplineType: evaluation?.disciplineType ?? "",
      disciplineName: evaluation?.disciplineName ?? "",
      decisionOn: formatForInput(evaluation?.decisionOn),
      reason: evaluation?.reason ?? "",
      actionForm: evaluation?.actionForm ?? "",
      visibleToEmployee: evaluation?.visibleToEmployee ?? true,
      visibleToTckt: evaluation?.visibleToTckt ?? true,
    });
  }, [open, evaluation, form]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className="sm:max-w-2xl">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2">
              {isEditing ? (
                <Pencil className="h-4 w-4" />
              ) : (
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-50 text-blue-700">
                  <Plus className="h-4 w-4" />
                </span>
              )}
              {isEditing ? "Chỉnh sửa kỷ luật" : "Thêm kỷ luật"}
            </DialogTitle>
            {staffCode && (
              <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                Mã nhân sự: {staffCode}
              </span>
            )}
          </div>
          <DialogDescription className="sr-only">
            Nhập thông tin kỷ luật cho nhân sự.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit((values) => onSubmit(values, form.setError))}
            className="space-y-4"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="disciplineType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Loại kỷ luật <span className="text-red-500">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="Nhập loại kỷ luật" {...field} value={field.value ?? ""} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="disciplineName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Tên kỷ luật <span className="text-red-500">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="Nhập tên kỷ luật" {...field} value={field.value ?? ""} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="decisionOn"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Ngày quyết định <span className="text-red-500">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input type="date" {...field} value={field.value ?? ""} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="reason"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Lý do <span className="text-red-500">*</span>
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Nhập lý do kỷ luật"
                      rows={3}
                      {...field}
                      value={field.value ?? ""}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="actionForm"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Hình thức xử lý <span className="text-red-500">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Nhập hình thức xử lý"
                      {...field}
                      value={field.value ?? ""}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="rounded-lg border bg-muted/30 p-4">
              <p className="mb-3 text-sm font-medium text-muted-foreground">Cài đặt hiển thị</p>
              <div className="space-y-3">
                <FormField
                  control={form.control}
                  name="visibleToEmployee"
                  render={({ field }) => (
                    <FormItem className="flex items-center gap-2 space-y-0">
                      <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <FormLabel className="font-normal">Hiển thị với Cán bộ/Giảng viên</FormLabel>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="visibleToTckt"
                  render={({ field }) => (
                    <FormItem className="flex items-center gap-2 space-y-0">
                      <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <FormLabel className="font-normal">Hiển thị với Phòng TCKT</FormLabel>
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Hủy
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Đang lưu..." : "Lưu"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
