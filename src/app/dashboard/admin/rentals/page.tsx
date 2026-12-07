import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { RentalsTable } from "@/components/dashboard/RentalsTable";

export const metadata: Metadata = { title: "All Rentals | RentNest" };

export default function Page() {
  return (
    <DashboardPage title="All" accent="rentals" description="Monitor and manage every booking on the platform.">
      <RentalsTable view="admin" />
    </DashboardPage>
  );
}
