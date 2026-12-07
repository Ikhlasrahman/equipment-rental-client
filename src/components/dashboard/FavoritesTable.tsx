"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { toast } from "sonner";
import { EmptyBox, ErrorBox, LoadingRows, TableCard } from "@/components/dashboard/DataState";
import { EquipmentThumb } from "@/components/equipment/EquipmentThumb";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { apiFetch } from "@/lib/api";
import type { Favorite } from "@/lib/booking";
import { formatPrice } from "@/lib/equipment";

export function FavoritesTable() {
  const queryClient = useQueryClient();
  const { data, isPending, error } = useQuery({
    queryKey: ["favorites", "list"],
    queryFn: () => apiFetch<Favorite[]>("/favorites"),
  });

  const remove = useMutation({
    mutationFn: (equipmentId: string) => apiFetch(`/favorites/${equipmentId}`, { method: "DELETE" }),
    onSuccess: () => {
      toast.success("Removed from favorites");
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
    onError: (err) => toast.error(err.message),
  });

  if (isPending) return <LoadingRows />;
  if (error) return <ErrorBox message={error.message} />;
  if (data.length === 0) {
    return (
      <EmptyBox>
        No favorites yet.{" "}
        <Link href="/equipment" className="font-semibold text-primary hover:underline">
          Browse equipment
        </Link>{" "}
        and tap the heart on anything you like.
      </EmptyBox>
    );
  }

  return (
    <TableCard>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Equipment</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Price</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map(({ _id, equipment }) => (
            <TableRow key={_id}>
              <TableCell>
                <div className="flex w-max items-center gap-3">
                  <EquipmentThumb src={equipment.image} alt={equipment.name} />
                  <span className="font-semibold">{equipment.name}</span>
                </div>
              </TableCell>
              <TableCell>{equipment.category}</TableCell>
              <TableCell>{equipment.location}</TableCell>
              <TableCell className="whitespace-nowrap">{formatPrice(equipment.price, equipment.rentalType)}</TableCell>
              <TableCell>
                <div className="flex justify-end gap-2">
                  <Button asChild size="sm" className="rounded-full">
                    <Link href={`/equipment/${equipment._id}`}>View details</Link>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-full text-destructive"
                    disabled={remove.isPending}
                    onClick={() => remove.mutate(equipment._id)}
                  >
                    Remove
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableCard>
  );
}
