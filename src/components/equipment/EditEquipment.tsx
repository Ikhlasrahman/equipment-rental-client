"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { EquipmentForm } from "@/components/equipment/EquipmentForm";
import { apiFetch } from "@/lib/api";
import type { Equipment, EquipmentInput } from "@/lib/equipment";

// Used by both the owner and the admin edit pages. backTo = where to go after saving.
export function EditEquipment({ id, backTo }: { id: string; backTo: string }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data, isPending, error } = useQuery({
    queryKey: ["equipment", id],
    queryFn: () => apiFetch<Equipment>(`/equipment/${id}`),
  });

  async function save(input: EquipmentInput) {
    const updated = await apiFetch<Equipment>(`/equipment/${id}`, {
      method: "PATCH",
      body: JSON.stringify(input),
    });
    await queryClient.invalidateQueries({ queryKey: ["equipment"] });
    toast.success(
      updated.status === "pending" ? "Saved. It goes back to the admin for approval." : "Saved",
    );
    router.push(backTo);
  }

  if (isPending) return <p className="text-muted-foreground">Loading…</p>;
  if (error) return <p className="text-destructive">{error.message}</p>;
  return <EquipmentForm initial={data} submitLabel="Save changes" onSubmit={save} />;
}
