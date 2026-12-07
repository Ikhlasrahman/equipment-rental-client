import type { Metadata } from "next";
import Link from "next/link";
import { MyEquipmentTable } from "@/components/equipment/MyEquipmentTable";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "My Equipment | RentNest" };

export default function MyEquipmentPage() {
  return (
    <section className="mx-auto w-full max-w-[1180px] px-6 py-16">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-5xl leading-tight">
          My <em className="text-primary">equipment</em>
        </h1>
        <Button asChild className="rounded-full">
          <Link href="/dashboard/owner/add-equipment">Add equipment</Link>
        </Button>
      </div>
      <MyEquipmentTable />
    </section>
  );
}
