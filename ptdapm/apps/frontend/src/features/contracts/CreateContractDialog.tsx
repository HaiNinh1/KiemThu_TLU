import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCreateContract } from "@/features/employees/api";
import { applyFieldErrors } from "@/lib/error-handler";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ContractStatus,
  type CreateEmploymentContractInput,
  createEmploymentContractSchema,
} from "@hrms/shared";
import { Plus, Save, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { ContractDetailsFields, type ContractTypeOption } from "./ContractDetailsFields";
import { type ContractEligibility, checkContractEligibility, todayString } from "./api";

const emptyValues = (): CreateEmploymentContractInput => ({
  contractTypeId: "",
  contractNo: "",
  signedOn: todayString(),
  effectiveFrom: "",
  effectiveTo: "",
  orgUnitId: "",
  contentHtml: "",
  contractFileId: undefined,
});

/**
 * UC 1.25: enter the employee code → check eligibility → choose a contract type
 * (signing limit check) → enter the contract details.
 */
export function CreateContractDialog({
  open,
  onOpenChange,
  defaultStaffCode,
  contractTypes,
  orgUnits,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultStaffCode: string;
  contractTypes: ContractTypeOption[];
  orgUnits: Array<{ id: string; unitName: string }>;
}) {
  const createContract = useCreateContract();
  const [staffCode, setStaffCode] = useState(defaultStaffCode);
  const [eligibility, setEligibility] = useState<ContractEligibility | null>(null);
  const [checking, setChecking] = useState(false);
  const form = useForm<CreateEmploymentContractInput>({
    resolver: zodResolver(createEmploymentContractSchema),
    defaultValues: emptyValues(),
  });

  // Discontinued types cannot be chosen (UC 1.22)
  const activeTypes = contractTypes.filter((t) => t.status === "active");
  const typeChecked = !!eligibility?.contractType;

  useEffect(() => {
    if (!open) return;
    setStaffCode(defaultStaffCode);
    setEligibility(null);
    form.reset(emptyValues());
  }, [open, defaultStaffCode, form]);

  const checkEmployee = async () => {
    if (!staffCode.trim()) {
      toast.error("Mã nhân sự không được để trống");
      return;
    }
    setChecking(true);
    setEligibility(null);
    form.reset(emptyValues());
    try {
      setEligibility(await checkContractEligibility(staffCode.trim()));
    } catch {
      // "Không thể tạo hợp đồng mới" is toasted by the API client
    } finally {
      setChecking(false);
    }
  };

  const chooseType = async (contractTypeId: string) => {
    if (!eligibility) return;
    form.setValue("contractTypeId", contractTypeId);
    setChecking(true);
    try {
      setEligibility(await checkContractEligibility(eligibility.staffCode, contractTypeId));
    } catch {
      // "Vui lòng chọn loại hợp đồng khác." — back to choosing the type
      form.setValue("contractTypeId", "");
      setEligibility({ ...eligibility, contractType: undefined });
    } finally {
      setChecking(false);
    }
  };

  const onSubmit = async (values: CreateEmploymentContractInput) => {
    if (!eligibility) return;
    try {
      const res = await createContract.mutateAsync({
        employeeId: eligibility.employeeId,
        ...values,
      });
      const status = res.data.status === "not_effective" ? "Chưa có hiệu lực" : "Còn hiệu lực";
      toast.success(`Thêm hợp đồng thành công (${status})`);
      onOpenChange(false);
    } catch (error) {
      applyFieldErrors(form.setError, error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-50 text-blue-700">
              <Plus className="h-4 w-4" />
            </span>
            Thêm mới hợp đồng
          </DialogTitle>
          <DialogDescription>
            Nhập mã nhân sự, chọn loại hợp đồng rồi nhập thông tin hợp đồng.
          </DialogDescription>
        </DialogHeader>

        {/* Step 1 — employee code */}
        <div className="space-y-2">
          <Label htmlFor="contract-staff-code">
            Mã nhân sự <span className="text-red-500">*</span>
          </Label>
          <div className="flex gap-2">
            <Input
              id="contract-staff-code"
              value={staffCode}
              onChange={(e) => {
                setStaffCode(e.target.value);
                setEligibility(null);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  void checkEmployee();
                }
              }}
              placeholder="VD: CB2026101"
            />
            <Button type="button" variant="outline" onClick={checkEmployee} disabled={checking}>
              <Search className="mr-1.5 h-3.5 w-3.5" />
              Kiểm tra
            </Button>
          </div>
          {eligibility && (
            <p className="text-sm text-muted-foreground">
              {eligibility.fullName} — trạng thái hợp đồng:{" "}
              <span className="font-medium text-foreground">
                {ContractStatus[eligibility.contractStatus]?.label ?? eligibility.contractStatus}
              </span>
            </p>
          )}
        </div>

        {/* Step 2 — contract type */}
        {eligibility && (
          <div className="space-y-2">
            <Label>
              Loại hợp đồng <span className="text-red-500">*</span>
            </Label>
            <Select
              value={form.watch("contractTypeId")}
              onValueChange={(value) => void chooseType(value)}
              disabled={checking}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Chọn loại hợp đồng" />
              </SelectTrigger>
              <SelectContent>
                {activeTypes.map((item) => (
                  <SelectItem key={item.id} value={item.id}>
                    {item.contractTypeName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {eligibility.contractType && (
              <p className="text-xs text-muted-foreground">
                Đã ký {eligibility.contractType.signedCount}/{eligibility.contractType.maxSignings}{" "}
                lần với loại hợp đồng này.
              </p>
            )}
          </div>
        )}

        {/* Step 3 — details */}
        {typeChecked && (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <ContractDetailsFields
                form={form}
                contractTypes={activeTypes}
                orgUnits={orgUnits}
                showTypeSelect={false}
              />
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                  Hủy
                </Button>
                <Button type="submit" disabled={createContract.isPending}>
                  <Save className="mr-1.5 h-3.5 w-3.5" />
                  {createContract.isPending ? "Đang lưu..." : "Lưu"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        )}

        {!typeChecked && (
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Hủy
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
