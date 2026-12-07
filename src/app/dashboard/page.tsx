import type { Metadata } from "next";
import { AdminAnalytics, CustomerOverview, OwnerAnalytics } from "@/components/dashboard/Analytics";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Dashboard | RentNest" };

const DESCRIPTIONS = {
  admin: "How the whole platform is doing.",
  owner: "How your rental business is doing.",
  customer: "Your rentals and saved equipment at a glance.",
};

// The first dashboard page: each role gets its own overview
export default async function DashboardHome() {
  const user = await requireUser();
  const role = user.role as keyof typeof DESCRIPTIONS;

  return (
    <DashboardPage title="Welcome back," accent={user.name.split(" ")[0]} description={DESCRIPTIONS[role]}>
      {role === "admin" && <AdminAnalytics />}
      {role === "owner" && <OwnerAnalytics />}
      {role === "customer" && <CustomerOverview />}
    </DashboardPage>
  );
}
