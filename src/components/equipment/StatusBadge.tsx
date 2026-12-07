import { cn } from "@/lib/utils";
import type { EquipmentStatus } from "@/lib/equipment";

const STYLES: Record<EquipmentStatus, string> = {
  pending: "bg-amber-100 text-amber-800",
  approved: "bg-emerald-100 text-emerald-800",
  rejected: "bg-red-100 text-red-700",
};

export function StatusBadge({ status }: { status: EquipmentStatus }) {
  return (
    <span className={cn("inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize", STYLES[status])}>
      {status}
    </span>
  );
}
