import type { Metadata } from "next";
import { EditEquipment } from "@/components/equipment/EditEquipment";

export const metadata: Metadata = { title: "Edit Equipment | RentNest" };

export default async function AdminEditEquipmentPage({ params }: PageProps<"/dashboard/admin/equipment/[id]/edit">) {
  const { id } = await params;

  return (
    <section className="mx-auto w-full max-w-[900px] px-6 py-16">
      <h1 className="font-display text-5xl leading-tight">
        Edit <em className="text-primary">equipment</em>
      </h1>
      <p className="mt-3 text-muted-foreground">Admin edits keep the current status.</p>
      <div className="mt-10 rounded-3xl bg-white/80 p-8 shadow-[0_36px_90px_rgba(79,91,219,.14)] backdrop-blur-[18px]">
        <EditEquipment id={id} backTo="/dashboard/admin/equipment" />
      </div>
    </section>
  );
}
