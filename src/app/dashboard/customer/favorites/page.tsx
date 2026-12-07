import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { FavoritesTable } from "@/components/dashboard/FavoritesTable";

export const metadata: Metadata = { title: "Favorites | RentNest" };

export default function Page() {
  return (
    <DashboardPage title="My" accent="favorites" description="Equipment you saved for later.">
      <FavoritesTable />
    </DashboardPage>
  );
}
