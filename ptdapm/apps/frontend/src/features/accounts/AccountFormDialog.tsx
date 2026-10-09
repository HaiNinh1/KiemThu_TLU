import { Button } from "@/components/ui/button";
import { Combobox } from "@/components/ui/combobox";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { fetchEmployeeDropdown } from "@/lib/api/config-dropdowns";
import { applyFieldErrors } from "@/lib/error-handler";
import { zodResolver } from "@hookform/resolvers/zod";
import { type CreateAccountInput, Role, createAccountSchema, enumToSortedList } from "@hrms/shared";
import { KeyRound, Plus, Save } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useCreateAccount } from "./api";

interface AccountFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AccountFormDialog({ open, onOpenChange }: AccountFormDialogProps) {
  const createMutation = useCreateAccount();
  // Shown once after creation: SMTP may be unavailable, so the admin can hand the password over.
  const [created, setCreated] = useState<{ username: string; password: string } | null>(null);

  const form = useForm<CreateAccountInput>({
    resolver: zodResolver(createAccountSchema),
    defaultValues: {
      email: "",
      employeeId: "",
      roleCode: undefined as any,
    },
  });

  useEffect(() => {
    if (!open) return;
    form.reset({
      email: "",
      employeeId: "",
      roleCode: undefined as any,
    });
  }, [open, form]);

  const onSubmit = async (values: CreateAccountInput) => {
    try {
      const { data } = await createMutation.mutateAsync(values);
      // UC 1.5 E3: the account exists even when the password email could not be sent.
      if (data.emailSent) toast.success(data.message);
      else toast.warning(data.message);
      setCreated({
        username: data.account.staffCode ?? data.account.username,
        password: data.generatedPassword,
      });
      onOpenChange(false);
    } catch (error) {
      applyFieldErrors(form.setError, error);
    }
  };

  const isPending = createMutation.isPending;

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-lg" showCloseButton={false}>
          <DialogHeader className="border-b pb-4">
            <DialogTitle className="flex items-center gap-2">
              <div className="p-2 rounded-md bg-[#CAD6ED]">
                <Plus className="h-5 w-5 bg-[#CAD6ED] text-primary" />
              </div>
              Tạo tài khoản
            </DialogTitle>
          </DialogHeader>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Email <span className="text-destructive">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input {...field} type="email" placeholder="example@email.com" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="employeeId"
                render={({ field, fieldState }) => (
                  <FormItem>
                    <FormLabel>
                      Hồ sơ nhân sự <span className="text-destructive">*</span>
                    </FormLabel>
                    <FormControl>
                      <Combobox
                        queryKey={["employees", "combobox"]}
                        fetchOptions={fetchEmployeeDropdown}
                        value={field.value}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        placeholder="Chọn hồ sơ nhân sự"
                        emptyMessage="Không tìm thấy nhân sự."
                        invalid={!!fieldState.error}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="roleCode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Vai trò <span className="text-destructive">*</span>
                    </FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Chọn vai trò" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent position="popper">
                        {enumToSortedList(Role).map((r) => (
                          <SelectItem key={r.code} value={r.code}>
                            {r.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DialogFooter className="pt-4 border-t" showCloseButton={false}>
                <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                  Hủy
                </Button>
                <Button type="submit" disabled={isPending}>
                  <Save className="mr-2 h-4 w-4" />
                  {isPending ? "Đang tạo..." : "Tạo tài khoản"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!created} onOpenChange={(o) => !o && setCreated(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <KeyRound className="h-5 w-5 text-primary" />
              Thông tin đăng nhập
            </DialogTitle>
            <DialogDescription>
              Mật khẩu tạm thời chỉ hiển thị một lần. Hãy lưu lại và chuyển cho người dùng.
            </DialogDescription>
          </DialogHeader>
          <dl className="space-y-2 rounded-md bg-muted p-4 font-mono text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Tên đăng nhập</dt>
              <dd className="select-all font-medium">{created?.username}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Mật khẩu tạm thời</dt>
              <dd className="select-all font-medium">{created?.password}</dd>
            </div>
          </dl>
          <DialogFooter>
            <Button onClick={() => setCreated(null)}>Đã lưu</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
