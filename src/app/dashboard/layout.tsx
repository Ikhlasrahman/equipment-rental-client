import { requireUser } from "@/lib/session";

// Every page under /dashboard runs this first.
// The proxy already checked the cookie; this checks the REAL session on the server.
export default async function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  await requireUser();
  return <>{children}</>;
}
