"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { cn } from "@/lib/utils";

// Heart button for customers: saves or removes a favorite in the database
export function FavoriteButton({ equipmentId }: { equipmentId: string }) {
  const queryClient = useQueryClient();
  const { data: ids = [] } = useQuery({
    queryKey: ["favorites", "ids"],
    queryFn: () => apiFetch<string[]>("/favorites/ids"),
  });
  const saved = ids.includes(equipmentId);

  const toggle = useMutation({
    mutationFn: () =>
      saved
        ? apiFetch(`/favorites/${equipmentId}`, { method: "DELETE" })
        : apiFetch("/favorites", { method: "POST", body: JSON.stringify({ equipmentId }) }),
    onSuccess: () => {
      toast.success(saved ? "Removed from favorites" : "Saved to favorites");
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
    onError: (error) => toast.error(error.message),
  });

  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      onClick={() => toggle.mutate()}
      disabled={toggle.isPending}
      aria-pressed={saved}
      className="h-[54px] rounded-full px-6 text-[16px]"
    >
      <Heart className={cn("size-5", saved && "fill-destructive text-destructive")} aria-hidden="true" />
      {saved ? "Saved" : "Add to favorites"}
    </Button>
  );
}
