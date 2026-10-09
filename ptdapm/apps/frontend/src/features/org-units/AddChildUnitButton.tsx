import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Plus } from "lucide-react";
import { toast } from "sonner";

export const INACTIVE_PARENT_MESSAGE =
  "Không thể tạo đơn vị trực thuộc đơn vị đã giải thể hoặc sáp nhập.";
export const LEAF_PARENT_MESSAGE =
  "Đơn vị này đã được đánh dấu là đơn vị nút, không thể thêm đơn vị con.";

/**
 * Nút "Thêm đơn vị con" trên cây (UC 1.8):
 * - đơn vị cha đã giải thể/sáp nhập → báo E3, không mở biểu mẫu
 * - đơn vị cha là đơn vị nút → nút bị vô hiệu hóa, hiển thị E5
 */
export function AddChildUnitButton({
  node,
  onAdd,
}: {
  node: { id: string; status: string; isLeafConfirmed?: boolean };
  onAdd: (parentId: string) => void;
}) {
  const isLeaf = !!node.isLeafConfirmed && node.status === "active";

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        {/* span giữ tooltip hoạt động khi nút bị disabled */}
        <span>
          <Button
            variant="ghost"
            size="icon-sm"
            disabled={isLeaf}
            aria-label="Thêm đơn vị con"
            onClick={(e) => {
              e.stopPropagation();
              if (node.status !== "active") {
                toast.error(INACTIVE_PARENT_MESSAGE);
                return;
              }
              onAdd(node.id);
            }}
          >
            <Plus className="h-3.5 w-3.5" />
          </Button>
        </span>
      </TooltipTrigger>
      <TooltipContent>{isLeaf ? LEAF_PARENT_MESSAGE : "Thêm đơn vị con"}</TooltipContent>
    </Tooltip>
  );
}
