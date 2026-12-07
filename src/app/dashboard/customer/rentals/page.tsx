import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { RentalsTable } from "@/components/dashboard/RentalsTable";

export const metadata: Metadata = { title: "My Rentals | RentNest" };

export default function Page() {
  return (
    <DashboardPage title="My" accent="rentals" description="Every booking you've made, with its payment and status.">
      <RentalsTable view="customer" />
    </DashboardPage>
  );
}
