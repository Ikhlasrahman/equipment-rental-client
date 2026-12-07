"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { DeleteEquipmentButton } from "@/components/equipment/DeleteEquipmentButton";
import { EquipmentThumb } from "@/components/equipment/EquipmentThumb";
import { StatusBadge } from "@/components/equipment/StatusBadge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { apiFetch } from "@/lib/api";
import { formatPrice, type Equipment, type EquipmentStatus } from "@/lib/equipment";
import { cn } from "@/lib/utils";

const FILTERS: { value: EquipmentStatus | "all"; label: string }[] = [
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "all", label: "All" },
];

export function AdminEquipmentTable() {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<EquipmentStatus | "all">("pending");

  // The filter is part of the key, so each tab gets its own cached list
  const { data, isPending, error } = useQuery({
    queryKey: ["equipment", "admin", filter],
    queryFn: () =>
      apiFetch<Equipment[]>(`/admin/equipment${filter === "all" ? "" : `?status=${filter}`}`),
  });

  const setStatus = useMutation({
    mutationFn: ({ id, status }: { id: string; status: EquipmentStatus }) =>
      apiFetch<Equipment>(`/admin/equipment/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      }),
    onSuccess: (item) => {
      toast.success(`"${item.name}" is now ${item.status}`);
      queryClient.invalidateQueries({ queryKey: ["equipment"] });
    },
    onError: (error) => toast.error(error.message),
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by status">
        {FILTERS.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => setFilter(option.value)}
            aria-pressed={filter === option.value}
            className={cn(
              "rounded-full px-5 py-2 text-sm font-semibold ring-1 ring-primary/15 transition",
              filter === option.value ? "bg-primary text-primary-foreground" : "bg-white hover:bg-primary/5",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>

      {isPending ? (
        <p className="text-muted-foreground">Loading…</p>
      ) : error ? (
        <p className="text-destructive">{error.message}</p>
      ) : data.length === 0 ? (
        <p className="rounded-3xl bg-white/70 p-10 text-center text-muted-foreground">Nothing here.</p>
      ) : (
        <div className="overflow-x-auto rounded-3xl bg-white p-4 shadow-[0_24px_60px_rgba(79,91,219,.08)] ring-1 ring-primary/10">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Equipment</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((item) => (
                <TableRow key={item._id}>
                  <TableCell>
                    <div className="flex w-max items-center gap-3">
                      <EquipmentThumb src={item.image} alt={item.name} />
                      <div>
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-sm text-muted-foreground">{item.category}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <p>{item.owner.name}</p>
                    <p className="text-sm text-muted-foreground">{item.owner.email}</p>
                  </TableCell>
                  <TableCell className="whitespace-nowrap">{formatPrice(item.price, item.rentalType)}</TableCell>
                  <TableCell>
                    <StatusBadge status={item.status} />
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-2">
                      {item.status !== "approved" && (
                        <Button
                          size="sm"
                          className="rounded-full"
                          disabled={setStatus.isPending}
                          onClick={() => setStatus.mutate({ id: item._id, status: "approved" })}
                        >
                          Approve
                        </Button>
                      )}
                      {item.status !== "rejected" && (
                        <Button
                          size="sm"
                          variant="outline"
                          className="rounded-full"
                          disabled={setStatus.isPending}
                          onClick={() => setStatus.mutate({ id: item._id, status: "rejected" })}
                        >
                          Reject
                        </Button>
                      )}
                      <Button asChild variant="outline" size="sm" className="rounded-full">
                        <Link href={`/dashboard/admin/equipment/${item._id}/edit`}>Edit</Link>
                      </Button>
                      <DeleteEquipmentButton id={item._id} name={item.name} />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
