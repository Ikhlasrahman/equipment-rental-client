import { requireRole } from "@/lib/session";

// Every page under /dashboard/admin is for admins only.
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireRole("admin");
  return children;
}
