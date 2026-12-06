import type { Metadata } from "next";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Admin | RentNest" };

// TEMPORARY admin page: only admins get in, everyone else goes back to /dashboard.
// The real admin dashboard comes in Phase 9.
export default async function AdminPage() {
  const user = await requireRole("admin");

  return (
    <section className="mx-auto w-full max-w-[1180px] px-6 py-20">
      <h1 className="font-display text-5xl leading-tight">
        Admin area, <em className="text-primary">{user.name}</em>
      </h1>
      <p className="mt-4 text-muted-foreground">Only admins can see this page.</p>
    </section>
  );
}
