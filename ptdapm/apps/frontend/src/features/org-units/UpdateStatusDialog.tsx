import { Button } from "@/components/ui/button";
import { Combobox, type DropdownOption } from "@/components/ui/combobox";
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
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { uploadFile } from "@/features/employees/api";
import { fetchOrgUnitDropdown } from "@/lib/api/config-dropdowns";
import { ApiResponseError, applyFieldErrors } from "@/lib/error-handler";
import { zodResolver } from "@hookform/resolvers/zod";
import { DISSOLVE_REASON_CODES, MERGE_REASON_CODES, OrgEventReason } from "@hrms/shared";
import { useQuery } from "@tanstack/react-query";
import { AlertTriangle, Upload } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import {
  type OrgUnit,
  type OrgUnitTreeNode,
  orgUnitTreeOptions,
  useDissolveOrgUnit,
  useMergeOrgUnit,
} from "./api";

export type OrgStatusAction = "DISSOLVE" | "MERGE";

const isValidDate = (value: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
};

const requiredDate = (label: string) =>
  z.string().min(1, `${label} không được để trống`).refine(isValidDate, `${label} không hợp lệ`);

const formSchema = z.object({
  effectiveOn: requiredDate("Ngày hiệu lực"),
  decisionNo: z.string().trim().min(1, "Số quyết định không được để trống"),
  decisionOn: requiredDate("Ngày quyết định"),
  decisionFileId: z.string().min(1, "Vui lòng đính kèm file quyết định"),
  reason: z.string().min(1, "Vui lòng chọn lý do"),
  note: z.string().optional(),
  childAction: z.enum(["dissolve_all", "reassign"]).optional(),
  newParentId: z.string().optional(),
  targetOrgUnitId: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const EMPTY_VALUES: FormValues = {
  effectiveOn: "",
  decisionNo: "",
  decisionOn: "",
  decisionFileId: "",
  reason: "",
  note: "",
  childAction: "dissolve_all",
  newParentId: "",
  targetOrgUnitId: "",
};

function findNode(nodes: OrgUnitTreeNode[], id: string): OrgUnitTreeNode | undefined {
  for (const node of nodes) {
    if (node.id === id) return node;
    const found = findNode(node.children, id);
    if (found) return found;
  }
  return undefined;
}

function collectIds(node: OrgUnitTreeNode, into: Set<string>) {
  into.add(node.id);
  for (const child of node.children) collectIds(child, into);
}

interface UpdateStatusDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  action: OrgStatusAction;
  orgUnitId: string;
  orgUnitName: string;
  /** Đơn vị trực thuộc còn hoạt động */
  activeChildren: OrgUnit[];
}

/** Giải thể (UC 1.10) / Sáp nhập (UC 1.12) đơn vị. */
export function UpdateStatusDialog({
  open,
  onOpenChange,
  action,
  orgUnitId,
  orgUnitName,
  activeChildren,
}: UpdateStatusDialogProps) {
  const dissolveMutation = useDissolveOrgUnit();
  const mergeMutation = useMergeOrgUnit();
  const { data: treeData } = useQuery(orgUnitTreeOptions());
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState("");
  const [uploading, setUploading] = useState(false);
  const isDissolve = action === "DISSOLVE";
  const hasChildren = activeChildren.length > 0;

  const form = useForm<FormValues>({
    resolver: zodResolver(
      formSchema.superRefine((data, ctx) => {
        if (isDissolve && hasChildren && data.childAction === "reassign" && !data.newParentId) {
          ctx.addIssue({
            code: "custom",
            message:
              "Vui lòng chọn đơn vị quản lý mới cho các đơn vị trực thuộc trước khi giải thể.",
            path: ["newParentId"],
          });
        }
        if (!isDissolve && !data.targetOrgUnitId) {
          ctx.addIssue({
            code: "custom",
            message: "Đơn vị nhận sáp nhập không được để trống",
            path: ["targetOrgUnitId"],
          });
        }
      }),
    ),
    defaultValues: EMPTY_VALUES,
  });

  const childAction = form.watch("childAction");

  useEffect(() => {
    if (!open) return;
    form.reset(EMPTY_VALUES);
    setFileName("");
  }, [open, form]);

  // Đơn vị đích không được là chính đơn vị này hoặc đơn vị con cháu
  const excludedIds = useMemo(() => {
    const ids = new Set<string>([orgUnitId]);
    const node = findNode(treeData?.data ?? [], orgUnitId);
    if (node) collectIds(node, ids);
    return ids;
  }, [treeData, orgUnitId]);

  const fetchTargetUnits = useMemo(
    () =>
      async (search: string): Promise<DropdownOption[]> =>
        (await fetchOrgUnitDropdown(search)).filter((o) => !excludedIds.has(o.value)),
    [excludedIds],
  );

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const uploaded = await uploadFile(file);
      form.setValue("decisionFileId", uploaded.id, { shouldValidate: true });
      setFileName(uploaded.originalName);
    } catch (error) {
      if (!(error instanceof ApiResponseError)) toast.error("Tải file thất bại");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const onSubmit = async (values: FormValues) => {
    const common = {
      id: orgUnitId,
      effectiveOn: values.effectiveOn,
      decisionNo: values.decisionNo,
      decisionOn: values.decisionOn,
      decisionFileId: values.decisionFileId,
      note: values.note || null,
    };
    try {
      if (isDissolve) {
        await dissolveMutation.mutateAsync({
          ...common,
          reason: values.reason as (typeof DISSOLVE_REASON_CODES)[number],
          childAction: hasChildren ? values.childAction : null,
          newParentId:
            hasChildren && values.childAction === "reassign" ? values.newParentId || null : null,
        });
        toast.success("Giải thể thành công");
      } else {
        await mergeMutation.mutateAsync({
          ...common,
          reason: values.reason as (typeof MERGE_REASON_CODES)[number],
          targetOrgUnitId: values.targetOrgUnitId!,
        });
        toast.success("Sáp nhập thành công");
      }
      onOpenChange(false);
    } catch (error) {
      if (error instanceof ApiResponseError) {
        applyFieldErrors(form.setError, error);
      } else {
        toast.error(error instanceof Error ? error.message : "Có lỗi xảy ra");
      }
    }
  };

  const isPending = dissolveMutation.isPending || mergeMutation.isPending;
  const reasonCodes = isDissolve ? DISSOLVE_REASON_CODES : MERGE_REASON_CODES;
  const title = isDissolve ? "Giải thể đơn vị" : "Sáp nhập đơn vị";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            {title} <strong>{orgUnitName}</strong>
          </DialogDescription>
        </DialogHeader>

        {hasChildren && (
          <div className="flex gap-3 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
            <div>
              <p className="font-medium">Đơn vị có {activeChildren.length} đơn vị trực thuộc:</p>
              <ul className="list-disc pl-5">
                {activeChildren.map((c) => (
                  <li key={c.id}>{c.unitName}</li>
                ))}
              </ul>
              {!isDissolve && (
                <p className="mt-1">Các đơn vị này sẽ được chuyển về đơn vị nhận sáp nhập.</p>
              )}
            </div>
          </div>
        )}

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="effectiveOn"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Ngày hiệu lực <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input type="date" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="rounded-lg border p-4 space-y-4">
              <h4 className="text-sm font-medium text-muted-foreground">Quyết định</h4>
              <div className="grid gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="decisionNo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Số quyết định <span className="text-destructive">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="VD: QĐ-001/2026" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="decisionOn"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Ngày quyết định <span className="text-destructive">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="decisionFileId"
                render={() => (
                  <FormItem>
                    <Label>
                      File đính kèm <span className="text-destructive">*</span>
                    </Label>
                    <div className="flex items-center gap-3">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={uploading}
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <Upload className="mr-2 h-4 w-4" />
                        {uploading ? "Đang tải..." : "Chọn file"}
                      </Button>
                      <span className="text-sm text-muted-foreground">
                        {fileName || "Chưa chọn file (.pdf, .jpg, .png)"}
                      </span>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        className="hidden"
                        onChange={handleFileSelect}
                      />
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="reason"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Lý do <span className="text-destructive">*</span>
                  </FormLabel>
                  <Select value={field.value} onValueChange={field.onChange}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Chọn lý do" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {reasonCodes.map((code) => (
                        <SelectItem key={code} value={code}>
                          {OrgEventReason[code].label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {isDissolve && hasChildren && (
              <FormField
                control={form.control}
                name="childAction"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Xử lý đơn vị trực thuộc <span className="text-destructive">*</span>
                    </FormLabel>
                    <FormControl>
                      <RadioGroup
                        value={field.value}
                        onValueChange={field.onChange}
                        className="space-y-1"
                      >
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="dissolve_all" id="child-dissolve" />
                          <Label htmlFor="child-dissolve" className="cursor-pointer font-normal">
                            Tùy chọn A: Giải thể toàn bộ đơn vị trực thuộc
                          </Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="reassign" id="child-reassign" />
                          <Label htmlFor="child-reassign" className="cursor-pointer font-normal">
                            Tùy chọn B: Chuyển đơn vị trực thuộc sang đơn vị quản lý khác
                          </Label>
                        </div>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {isDissolve && hasChildren && childAction === "reassign" && (
              <FormField
                control={form.control}
                name="newParentId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Đơn vị quản lý mới <span className="text-destructive">*</span>
                    </FormLabel>
                    <FormControl>
                      <Combobox
                        queryKey={["org-units", "reassign-target", orgUnitId]}
                        fetchOptions={fetchTargetUnits}
                        value={field.value ?? ""}
                        onChange={field.onChange}
                        placeholder="Chọn đơn vị quản lý mới..."
                        emptyMessage="Không tìm thấy đơn vị."
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {!isDissolve && (
              <FormField
                control={form.control}
                name="targetOrgUnitId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Đơn vị nhận sáp nhập <span className="text-destructive">*</span>
                    </FormLabel>
                    <FormControl>
                      <Combobox
                        queryKey={["org-units", "merge-target", orgUnitId]}
                        fetchOptions={fetchTargetUnits}
                        value={field.value ?? ""}
                        onChange={field.onChange}
                        placeholder="Chọn đơn vị nhận sáp nhập..."
                        emptyMessage="Không tìm thấy đơn vị."
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <FormField
              control={form.control}
              name="note"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ghi chú</FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      placeholder="Nhập ghi chú (nếu có)..."
                      className="min-h-20"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Hủy
              </Button>
              <Button type="submit" disabled={isPending || uploading} variant="destructive">
                {isPending ? "Đang xử lý..." : "Lưu xác nhận"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
