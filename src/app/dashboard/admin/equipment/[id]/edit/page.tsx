import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { EditEquipment } from "@/components/equipment/EditEquipment";

export const metadata: Metadata = { title: "Edit Equipment | RentNest" };

export default async function AdminEditEquipmentPage({ params }: PageProps<"/dashboard/admin/equipment/[id]/edit">) {
  const { id } = await params;
  return (
    <DashboardPage title="Edit" accent="equipment" description="Admin edits keep the current status.">
      <div className="max-w-4xl rounded-3xl bg-white p-8 ring-1 ring-primary/10">
        <EditEquipment id={id} backTo="/dashboard/admin/equipment" />
      </div>
    </DashboardPage>
  );
}
