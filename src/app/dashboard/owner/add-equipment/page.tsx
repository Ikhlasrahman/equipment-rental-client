import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { AddEquipment } from "@/components/equipment/AddEquipment";

export const metadata: Metadata = { title: "Add Equipment | RentNest" };

export default function AddEquipmentPage() {
  return (
    <DashboardPage title="Add" accent="equipment" description="New listings stay pending until an admin approves them.">
      <div className="max-w-4xl rounded-3xl bg-white p-8 ring-1 ring-primary/10">
        <AddEquipment />
      </div>
    </DashboardPage>
  );
}
