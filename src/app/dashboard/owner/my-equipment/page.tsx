import type { Metadata } from "next";
import Link from "next/link";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { MyEquipmentTable } from "@/components/equipment/MyEquipmentTable";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "My Equipment | RentNest" };

export default function MyEquipmentPage() {
  return (
    <DashboardPage
      title="My"
      accent="equipment"
      description="Everything you've listed. Edits go back to the admin for approval."
      action={
        <Button asChild className="rounded-full px-6">
          <Link href="/dashboard/owner/add-equipment">Add equipment</Link>
        </Button>
      }
    >
      <MyEquipmentTable />
    </DashboardPage>
  );
}
