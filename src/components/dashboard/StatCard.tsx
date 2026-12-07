import type { LucideIcon } from "lucide-react";

export function StatCard({ label, value, icon: Icon, hint }: { label: string; value: string | number; icon: LucideIcon; hint?: string }) {
  return (
    <div className="flex items-start gap-4 rounded-3xl bg-white p-6 ring-1 ring-primary/10">
      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent text-primary">
        <Icon className="size-6" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="mt-1 truncate font-display text-3xl">{value}</p>
        {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
      </div>
    </div>
  );
}

export function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl bg-white p-6 ring-1 ring-primary/10">
      <h2 className="font-display text-2xl">{title}</h2>
      <div className="mt-4 h-72">{children}</div>
    </section>
  );
}
