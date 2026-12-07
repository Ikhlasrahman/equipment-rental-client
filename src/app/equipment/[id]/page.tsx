import type { Metadata } from "next";
import { EquipmentDetails } from "@/components/equipment/EquipmentDetails";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Equipment Details | RentNest" };

// PRIVATE page: proxy.ts sends logged-out visitors to /login first, and we check again here
export default async function EquipmentDetailsPage({ params }: PageProps<"/equipment/[id]">) {
  const { id } = await params;
  await requireUser(`/equipment/${id}`);

  return (
    <section className="mx-auto w-full max-w-[1180px] px-6 py-12">
      <EquipmentDetails id={id} />
    </section>
  );
}
