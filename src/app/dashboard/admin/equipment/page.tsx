import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { AdminEquipmentTable } from "@/components/equipment/AdminEquipmentTable";

export const metadata: Metadata = { title: "All Equipment | RentNest" };

export default function AdminEquipmentPage() {
  return (
    <DashboardPage title="All" accent="equipment" description="Approve, reject, update or delete any listing.">
      <AdminEquipmentTable />
    </DashboardPage>
  );
}
