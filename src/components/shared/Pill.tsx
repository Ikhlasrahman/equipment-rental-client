import { cn } from "@/lib/utils";

const TONES = {
  green: "bg-emerald-100 text-emerald-800",
  amber: "bg-amber-100 text-amber-800",
  red: "bg-red-100 text-red-700",
  blue: "bg-accent text-primary",
  gray: "bg-muted text-muted-foreground",
};

const STATUS_TONES: Record<string, keyof typeof TONES> = {
  paid: "green",
  unpaid: "amber",
  pending: "amber",
  confirmed: "blue",
  completed: "green",
  cancelled: "red",
  approved: "green",
  rejected: "red",
  customer: "gray",
  owner: "blue",
  admin: "green",
};

// A small rounded label. Picks its colour from the status word.
export function Pill({ status, className }: { status: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap capitalize",
        TONES[STATUS_TONES[status] ?? "gray"],
        className,
      )}
    >
      {status}
    </span>
  );
}
