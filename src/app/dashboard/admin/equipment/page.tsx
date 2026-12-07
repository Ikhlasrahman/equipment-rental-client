import type { Metadata } from "next";
import { AdminEquipmentTable } from "@/components/equipment/AdminEquipmentTable";

export const metadata: Metadata = { title: "Manage Equipment | RentNest" };

export default function AdminEquipmentPage() {
  return (
    <section className="mx-auto w-full max-w-[1180px] px-6 py-16">
      <h1 className="mb-10 font-display text-5xl leading-tight">
        Manage <em className="text-primary">equipment</em>
      </h1>
      <AdminEquipmentTable />
    </section>
  );
}
