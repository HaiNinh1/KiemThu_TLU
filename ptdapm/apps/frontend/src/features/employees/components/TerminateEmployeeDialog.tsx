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
import { applyFieldErrors } from "@/lib/error-handler";
import { zodResolver } from "@hookform/resolvers/zod";
import { createTerminationSchema } from "@hrms/shared";
import { AlertTriangle } from "lucide-react";
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { useTerminateEmployee } from "../api";
import type { EmployeeAggregate } from "../types";

export const ACTIVE_CONTRACT_WARNING =
  "Nhân sự này vẫn còn hợp đồng đang có hiệu lực. Tiếp tục sẽ thanh lý hợp đồng trước hạn.";

/** Same rule as the backend: "Còn hiệu lực" needs a liquidation reason, "Chờ gia hạn" does not. */
export function hasActiveContract(aggregate: EmployeeAggregate): boolean {
  const { contractStatus } = aggregate.employee;
  if (contractStatus === "valid") return true;
  if (contractStatus === "renewal_wait") return false;
  return aggregate.contracts.some((contract) => contract.status === "valid");
}

type Props = {
  aggregate: EmployeeAggregate;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onTerminated?: () => void;
  /** UC 1.33 E3: "Hủy" returns to the employee list. */
  onCancel?: () => void;
};

export function TerminateEmployeeDialog({
  aggregate,
  open,
  onOpenChange,
  onTerminated,
  onCancel,
}: Props) {
  const emp = aggregate.employee;
  const liquidatesContract = hasActiveContract(aggregate);
  const terminate = useTerminateEmployee();

  const schema = useMemo(
    () =>
      z
        .object({
          terminatedOn: createTerminationSchema.shape.terminatedOn,
          reason: createTerminationSchema.shape.reason,
          contractLiquidationReason: z.string().trim(),
        })
        .superRefine((data, ctx) => {
          if (liquidatesContract && !data.contractLiquidationReason) {
            ctx.addIssue({
              code: "custom",
              path: ["contractLiquidationReason"],
              message: "Lý do thanh lý hợp đồng trước hạn không được để trống",
            });
          }
        }),
    [liquidatesContract],
  );

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { terminatedOn: "", reason: "", contractLiquidationReason: "" },
  });

  useEffect(() => {
    if (!open) form.reset();
  }, [open, form]);

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      await terminate.mutateAsync({
        id: emp.id,
        ...values,
        contractLiquidationReason: liquidatesContract
          ? values.contractLiquidationReason
          : undefined,
      });
      toast.success("Đã đánh dấu thôi việc thành công");
      onOpenChange(false);
      onTerminated?.();
    } catch (error) {
      applyFieldErrors(form.setError, error);
    }
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Đánh dấu thôi việc</DialogTitle>
          <DialogDescription>
            {emp.staffCode} - <strong>{emp.fullName}</strong>. Sau khi xác nhận, nhân sự sẽ chuyển
            sang "Đã thôi việc", rời khỏi đơn vị và tài khoản bị khóa.
          </DialogDescription>
        </DialogHeader>

        {liquidatesContract && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>{ACTIVE_CONTRACT_WARNING}</AlertDescription>
          </Alert>
        )}

        <Form {...form}>
          <form id="terminate-employee-form" onSubmit={onSubmit} className="space-y-4" noValidate>
            <FormField
              control={form.control}
              name="terminatedOn"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Ngày thôi việc <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input type="date" {...field} />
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
                    Lý do thôi việc <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Textarea rows={3} placeholder="Nhập lý do thôi việc" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {liquidatesContract && (
              <FormField
                control={form.control}
                name="contractLiquidationReason"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Lý do thanh lý hợp đồng trước hạn <span className="text-destructive">*</span>
                    </FormLabel>
                    <FormControl>
                      <Textarea rows={3} placeholder="Nhập lý do thanh lý hợp đồng" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
          </form>
        </Form>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => {
              onOpenChange(false);
              onCancel?.();
            }}
          >
            Hủy
          </Button>
          <Button
            type="submit"
            form="terminate-employee-form"
            variant="destructive"
            disabled={terminate.isPending}
          >
            {terminate.isPending ? "Đang xử lý..." : "Xác nhận"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
