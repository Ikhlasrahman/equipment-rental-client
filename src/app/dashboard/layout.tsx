import { DashboardNav } from "@/components/dashboard/DashboardNav";
import { requireUser, type Role } from "@/lib/session";

// Every page under /dashboard runs this first.
// The proxy already checked the cookie; this checks the REAL session on the server.
export default async function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  const user = await requireUser();
  const role = (user.role as Role) ?? "customer";

  return (
    <div className="flex w-full flex-1 flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:gap-10 lg:px-10">
      <aside className="lg:sticky lg:top-28 lg:h-fit lg:w-64 lg:shrink-0">
        <div className="mb-4 hidden rounded-3xl bg-white/80 p-5 lg:block">
          <p className="text-sm text-muted-foreground">Signed in as</p>
          <p className="truncate font-semibold">{user.name}</p>
          <p className="mt-1 inline-flex rounded-full bg-accent px-3 py-0.5 text-xs font-semibold text-primary capitalize">{role}</p>
        </div>
        <DashboardNav role={role} />
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
