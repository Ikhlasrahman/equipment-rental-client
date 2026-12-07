import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { UsersTable } from "@/components/dashboard/UsersTable";

export const metadata: Metadata = { title: "All Users | RentNest" };

export default function Page() {
  return (
    <DashboardPage title="All" accent="users" description="Change roles or remove accounts.">
      <UsersTable />
    </DashboardPage>
  );
}
