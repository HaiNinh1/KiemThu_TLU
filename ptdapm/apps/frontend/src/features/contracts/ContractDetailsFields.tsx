import { Button } from "@/components/ui/button";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { uploadFile } from "@/features/employees/api";
import type { CreateEmploymentContractInput } from "@hrms/shared";
import { Upload } from "lucide-react";
import { useRef, useState } from "react";
import type { UseFormReturn } from "react-hook-form";
import { toast } from "sonner";
import { contractExpiryFor } from "./api";

export type ContractTypeOption = {
  id: string;
  contractTypeName: string;
  minMonths: number;
  maxMonths: number;
  status: string;
};

/** Fields of UC 1.25 step 7 / UC 1.27 step 5 (everything except the type when it is chosen earlier). */
export function ContractDetailsFields({
  form,
  contractTypes,
  orgUnits,
  showTypeSelect,
}: {
  form: UseFormReturn<CreateEmploymentContractInput>;
  contractTypes: ContractTypeOption[];
  orgUnits: Array<{ id: string; unitName: string }>;
  showTypeSelect: boolean;
}) {
  const [isUploading, setIsUploading] = useState(false);
  const [months, setMonths] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const selectedType = contractTypes.find((t) => t.id === form.watch("contractTypeId"));

  const applyMonths = (value: string) => {
    setMonths(value);
    const from = form.getValues("effectiveFrom");
    const n = Number(value);
    if (from && Number.isInteger(n) && n > 0) {
      form.setValue("effectiveTo", contractExpiryFor(from, n), { shouldDirty: true });
    }
  };

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        {showTypeSelect && (
          <FormField
            control={form.control}
            name="contractTypeId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  Loại hợp đồng <span className="text-red-500">*</span>
                </FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Chọn loại hợp đồng" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {contractTypes.map((item) => (
                      <SelectItem key={item.id} value={item.id}>
                        {item.contractTypeName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <FormField
          control={form.control}
          name="contractNo"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                Số hợp đồng <span className="text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input placeholder="Nhập số hợp đồng" {...field} value={field.value ?? ""} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="signedOn"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                Ngày ký <span className="text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input type="date" {...field} value={field.value ?? ""} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <FormField
          control={form.control}
          name="effectiveFrom"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                Ngày hiệu lực <span className="text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  type="date"
                  {...field}
                  value={field.value ?? ""}
                  onChange={(e) => {
                    field.onChange(e);
                    if (months) {
                      const n = Number(months);
                      if (e.target.value && Number.isInteger(n) && n > 0) {
                        form.setValue("effectiveTo", contractExpiryFor(e.target.value, n));
                      }
                    }
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormItem>
          <FormLabel>Thời hạn (tháng)</FormLabel>
          <Input
            type="number"
            min={1}
            value={months}
            placeholder={
              selectedType ? `${selectedType.minMonths}–${selectedType.maxMonths}` : "VD: 12"
            }
            onChange={(e) => applyMonths(e.target.value)}
          />
        </FormItem>

        <FormField
          control={form.control}
          name="effectiveTo"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                Ngày hết hạn <span className="text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input type="date" {...field} value={field.value ?? ""} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
      {selectedType && (
        <p className="-mt-2 text-xs text-muted-foreground">
          Thời hạn cho phép: {selectedType.minMonths}–{selectedType.maxMonths} tháng (ngày hết hạn =
          ngày hiệu lực + N tháng − 1 ngày).
        </p>
      )}

      <div className="grid grid-cols-[1fr_auto] items-end gap-4">
        <FormField
          control={form.control}
          name="orgUnitId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                Đơn vị công tác theo hợp đồng <span className="text-red-500">*</span>
              </FormLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Chọn đơn vị công tác" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {orgUnits.map((item) => (
                    <SelectItem key={item.id} value={item.id}>
                      {item.unitName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          className="mb-[8px]"
          type="button"
          disabled={isUploading}
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload className="mr-1.5 h-3.5 w-3.5" />
          {isUploading ? "Đang tải..." : form.watch("contractFileId") ? "Đã tải PDF" : "Tải PDF"}
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,application/pdf"
          className="hidden"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            setIsUploading(true);
            try {
              const uploaded = await uploadFile(file);
              form.setValue("contractFileId", uploaded.id, { shouldDirty: true });
              toast.success("Tải PDF hợp đồng thành công");
            } catch {
              toast.error("Tải PDF thất bại");
            } finally {
              setIsUploading(false);
              if (fileInputRef.current) fileInputRef.current.value = "";
            }
          }}
        />
      </div>

      <FormField
        control={form.control}
        name="contentHtml"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Nội dung hợp đồng</FormLabel>
            <FormControl>
              <Textarea
                rows={5}
                placeholder="Nhập nội dung hợp đồng"
                {...field}
                value={field.value ?? ""}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </>
  );
}
