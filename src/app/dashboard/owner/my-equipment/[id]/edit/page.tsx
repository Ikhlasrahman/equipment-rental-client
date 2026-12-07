import type { Metadata } from "next";
import { EditEquipment } from "@/components/equipment/EditEquipment";

export const metadata: Metadata = { title: "Edit Equipment | RentNest" };

// In Next.js 16, params is a Promise, so we await it
export default async function EditMyEquipmentPage({ params }: PageProps<"/dashboard/owner/my-equipment/[id]/edit">) {
  const { id } = await params;

  return (
    <section className="mx-auto w-full max-w-[900px] px-6 py-16">
      <h1 className="font-display text-5xl leading-tight">
        Edit <em className="text-primary">equipment</em>
      </h1>
      <p className="mt-3 text-muted-foreground">Saving sends the listing back to the admin for approval.</p>
      <div className="mt-10 rounded-3xl bg-white/80 p-8 shadow-[0_36px_90px_rgba(79,91,219,.14)] backdrop-blur-[18px]">
        <EditEquipment id={id} backTo="/dashboard/owner/my-equipment" />
      </div>
    </section>
  );
}
