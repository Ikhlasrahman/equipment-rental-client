import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { EditEquipment } from "@/components/equipment/EditEquipment";

export const metadata: Metadata = { title: "Edit Equipment | RentNest" };

// In Next.js 16, params is a Promise, so we await it
export default async function EditMyEquipmentPage({ params }: PageProps<"/dashboard/owner/my-equipment/[id]/edit">) {
  const { id } = await params;
  return (
    <DashboardPage title="Edit" accent="equipment" description="Saving sends the listing back to the admin for approval.">
      <div className="max-w-4xl rounded-3xl bg-white p-8 ring-1 ring-primary/10">
        <EditEquipment id={id} backTo="/dashboard/owner/my-equipment" />
      </div>
    </DashboardPage>
  );
}
