import { requireRole } from "@/lib/session";

// Every page under /dashboard/owner is for owners only. Anyone else goes back to /dashboard.
export default async function OwnerLayout({ children }: { children: React.ReactNode }) {
  await requireRole("owner");
  return children;
}
