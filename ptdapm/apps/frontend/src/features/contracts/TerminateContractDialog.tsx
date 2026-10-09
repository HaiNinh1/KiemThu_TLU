import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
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
import type { EmploymentContract } from "@/features/employees/types";
import { applyFieldErrors } from "@/lib/error-handler";
import { zodResolver } from "@hookform/resolvers/zod";
import { type TerminateContractInput, terminateContractSchema } from "@hrms/shared";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { todayString, useTerminateContract } from "./api";

/** UC 1.28: early termination with a confirmation step and the UC 1.33 suggestion. */
export function TerminateContractDialog({
  contract,
  onClose,
}: {
  contract: EmploymentContract | null;
  onClose: () => void;
}) {
  const terminate = useTerminateContract();
  const [pending, setPending] = useState<TerminateContractInput | null>(null);
  const [suggestTermination, setSuggestTermination] = useState(false);
  const form = useForm<TerminateContractInput>({
    resolver: zodResolver(terminateContractSchema),
    defaultValues: { terminatedOn: todayString(), reason: "" },
  });

  useEffect(() => {
    if (contract) form.reset({ terminatedOn: todayString(), reason: "" });
  }, [contract, form]);

  const confirm = async () => {
    if (!contract || !pending) return;
    try {
      const res = await terminate.mutateAsync({
        employeeId: contract.employeeId,
        contractId: contract.id,
        ...pending,
      });
      toast.success("Đã chấm dứt hợp đồng trước hạn");
      setPending(null);
      onClose();
      if (res.data.noValidContractLeft) setSuggestTermination(true);
    } catch (error) {
      setPending(null);
      applyFieldErrors(form.setError, error);
    }
  };

  return (
    <>
      <Dialog open={!!contract} onOpenChange={(open) => !open && onClose()}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Chấm dứt hợp đồng trước hạn</DialogTitle>
            <DialogDescription>
              Hợp đồng {contract?.contractNo} sẽ chuyển sang trạng thái "Hết hiệu lực".
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit((values) => setPending(values))}
              className="space-y-4"
            >
              <FormField
                control={form.control}
                name="terminatedOn"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Ngày chấm dứt trước hạn <span className="text-red-500">*</span>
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
                      Lý do chấm dứt <span className="text-red-500">*</span>
                    </FormLabel>
                    <FormControl>
                      <Textarea rows={3} {...field} value={field.value ?? ""} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button type="button" variant="outline" onClick={onClose}>
                  Hủy
                </Button>
                <Button type="submit" variant="destructive">
                  Xác nhận
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!pending} onOpenChange={(open) => !open && setPending(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xác nhận chấm dứt hợp đồng</AlertDialogTitle>
            <AlertDialogDescription>
              Bạn có chắc chắn muốn chấm dứt trước hạn hợp đồng {contract?.contractNo}?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Hủy</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive"
              disabled={terminate.isPending}
              onClick={(e) => {
                e.preventDefault();
                void confirm();
              }}
            >
              Xác nhận
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={suggestTermination} onOpenChange={setSuggestTermination}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Nhân sự không còn hợp đồng còn hiệu lực</AlertDialogTitle>
            <AlertDialogDescription>
              Bạn có thể dùng chức năng "Đánh dấu thôi việc" ở đầu trang hồ sơ nhân sự để cập nhật
              trạng thái công tác (UC 1.33).
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction>Đã hiểu</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
