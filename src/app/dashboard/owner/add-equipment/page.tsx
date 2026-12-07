import type { Metadata } from "next";
import { AddEquipment } from "@/components/equipment/AddEquipment";

export const metadata: Metadata = { title: "Add Equipment | RentNest" };

export default function AddEquipmentPage() {
  return (
    <section className="mx-auto w-full max-w-[900px] px-6 py-16">
      <h1 className="font-display text-5xl leading-tight">
        Add <em className="text-primary">equipment</em>
      </h1>
      <p className="mt-3 text-muted-foreground">
        New listings stay pending until an admin approves them.
      </p>
      <div className="mt-10 rounded-3xl bg-white/80 p-8 shadow-[0_36px_90px_rgba(79,91,219,.14)] backdrop-blur-[18px]">
        <AddEquipment />
      </div>
    </section>
  );
}
