import { requireRole } from "@/lib/session";

// Every page under /dashboard/customer is for customers only.
export default async function CustomerLayout({ children }: { children: React.ReactNode }) {
  await requireRole("customer");
  return children;
}
