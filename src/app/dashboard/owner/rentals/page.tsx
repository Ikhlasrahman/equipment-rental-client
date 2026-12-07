import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { RentalsTable } from "@/components/dashboard/RentalsTable";

export const metadata: Metadata = { title: "Equipment Rentals | RentNest" };

export default function Page() {
  return (
    <DashboardPage title="Equipment" accent="rentals" description="Who rented your equipment, when, and for how much.">
      <RentalsTable view="owner" />
    </DashboardPage>
  );
}
