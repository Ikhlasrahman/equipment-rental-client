"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { DeleteEquipmentButton } from "@/components/equipment/DeleteEquipmentButton";
import { EquipmentThumb } from "@/components/equipment/EquipmentThumb";
import { StatusBadge } from "@/components/equipment/StatusBadge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { apiFetch } from "@/lib/api";
import { formatPrice, type Equipment } from "@/lib/equipment";

export function MyEquipmentTable() {
  // useQuery fetches once, caches the result under this key, and gives us loading / error states
  const { data, isPending, error } = useQuery({
    queryKey: ["equipment", "mine"],
    queryFn: () => apiFetch<Equipment[]>("/equipment/mine"),
  });

  if (isPending) return <p className="text-muted-foreground">Loading your equipment…</p>;
  if (error) return <p className="text-destructive">{error.message}</p>;
  if (data.length === 0) {
    return (
      <div className="rounded-3xl bg-white/70 p-10 text-center">
        <p className="text-muted-foreground">You haven&apos;t listed anything yet.</p>
        <Button asChild className="mt-4 rounded-full">
          <Link href="/dashboard/owner/add-equipment">Add your first equipment</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-3xl bg-white/80 p-4 shadow-[0_36px_90px_rgba(79,91,219,.10)]">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Equipment</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((item) => (
            <TableRow key={item._id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <EquipmentThumb src={item.image} alt={item.name} />
                  <span className="font-semibold">{item.name}</span>
                </div>
              </TableCell>
              <TableCell>{item.category}</TableCell>
              <TableCell>{formatPrice(item.price, item.rentalType)}</TableCell>
              <TableCell>
                <StatusBadge status={item.status} />
              </TableCell>
              <TableCell>
                <div className="flex justify-end gap-2">
                  <Button asChild variant="outline" size="sm" className="rounded-full">
                    <Link href={`/dashboard/owner/my-equipment/${item._id}/edit`}>Edit</Link>
                  </Button>
                  <DeleteEquipmentButton id={item._id} name={item.name} />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
