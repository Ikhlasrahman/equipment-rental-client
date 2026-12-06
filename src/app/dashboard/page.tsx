import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export const metadata: Metadata = { title: "Dashboard | RentNest" };

// TEMPORARY dashboard: proves login, sessions and roles work.
// The real Customer / Owner / Admin dashboards come in Phase 9.
export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login?redirect=/dashboard");

  const { user } = session;

  return (
    <section className="mx-auto w-full max-w-[1180px] px-6 py-20">
      <div className="max-w-xl rounded-3xl bg-white/80 p-10 shadow-[0_36px_90px_rgba(79,91,219,.14)] backdrop-blur-[18px]">
        <h1 className="font-display text-5xl leading-tight">
          Hello, <em className="text-primary">{user.name}</em>
        </h1>
        <dl className="mt-6 space-y-2 text-muted-foreground">
          <div>
            <dt className="inline font-semibold text-foreground">Email: </dt>
            <dd className="inline">{user.email}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-foreground">Role: </dt>
            <dd className="inline capitalize">{user.role}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
