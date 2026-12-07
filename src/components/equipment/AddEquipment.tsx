"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { EquipmentForm } from "@/components/equipment/EquipmentForm";
import { apiFetch } from "@/lib/api";
import type { Equipment, EquipmentInput } from "@/lib/equipment";

export function AddEquipment() {
  const router = useRouter();
  const queryClient = useQueryClient();

  async function create(data: EquipmentInput) {
    await apiFetch<Equipment>("/equipment", { method: "POST", body: JSON.stringify(data) });
    // The cached "my equipment" list is now out of date: mark it stale so it reloads
    await queryClient.invalidateQueries({ queryKey: ["equipment"] });
    toast.success("Equipment added. It will appear after an admin approves it.");
    router.push("/dashboard/owner/my-equipment");
  }

  return <EquipmentForm submitLabel="Add equipment" onSubmit={create} />;
}
