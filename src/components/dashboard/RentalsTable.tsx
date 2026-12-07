"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { EmptyBox, ErrorBox, LoadingRows, TableCard } from "@/components/dashboard/DataState";
import { EquipmentThumb } from "@/components/equipment/EquipmentThumb";
import { Pill } from "@/components/shared/Pill";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { apiFetch } from "@/lib/api";
import type { Booking, BookingStatus } from "@/lib/booking";
import { formatDate, formatTaka } from "@/lib/equipment";

type View = "customer" | "owner" | "admin";

const SOURCES: Record<View, string> = {
  customer: "/bookings/mine",
  owner: "/bookings/owner",
  admin: "/admin/bookings",
};

function Person({ person }: { person: { name: string; email?: string } }) {
  return (
    <div className="w-max">
      <p className="font-semibold">{person.name}</p>
      {person.email && <p className="text-sm text-muted-foreground">{person.email}</p>}
    </div>
  );
}

// One table, three views: My Rentals (customer), Equipment Rentals (owner), All Rentals (admin)
export function RentalsTable({ view }: { view: View }) {
  const queryClient = useQueryClient();
  const { data, isPending, error } = useQuery({
    queryKey: ["bookings", view],
    queryFn: () => apiFetch<Booking[]>(SOURCES[view]),
  });

  const update = useMutation({
    mutationFn: ({ id, status }: { id: string; status: BookingStatus }) =>
      view === "customer"
        ? apiFetch<Booking>(`/bookings/${id}/cancel`, { method: "PATCH" })
        : apiFetch<Booking>(`/admin/bookings/${id}/status`, {
            method: "PATCH",
            body: JSON.stringify({ bookingStatus: status }),
          }),
    onSuccess: (booking) => {
      toast.success(`Booking is now ${booking.bookingStatus}`);
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    },
    onError: (err) => toast.error(err.message),
  });

  if (isPending) return <LoadingRows />;
  if (error) return <ErrorBox message={error.message} />;
  if (data.length === 0) {
    return <EmptyBox>{view === "customer" ? "You haven't rented anything yet." : "No rentals yet."}</EmptyBox>;
  }

  return (
    <TableCard>
      <Table>
        <TableHeader>
          <TableRow>
            {view !== "customer" && <TableHead>Customer</TableHead>}
            {view === "admin" && <TableHead>Owner</TableHead>}
            <TableHead>Equipment</TableHead>
            <TableHead>Rental period</TableHead>
            {view === "customer" && <TableHead>Booked on</TableHead>}
            {view !== "admin" && <TableHead>Qty</TableHead>}
            <TableHead>Amount</TableHead>
            <TableHead>Payment</TableHead>
            <TableHead>Status</TableHead>
            {view !== "owner" && <TableHead className="text-right">Actions</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((booking) => (
            <TableRow key={booking._id}>
              {view !== "customer" && (
                <TableCell>
                  <Person person={booking.customer} />
                  {view === "owner" && <p className="text-sm text-muted-foreground">{booking.phone}</p>}
                </TableCell>
              )}
              {view === "admin" && (
                <TableCell>
                  <Person person={booking.owner} />
                </TableCell>
              )}
              <TableCell>
                <div className="flex w-max items-center gap-3">
                  <EquipmentThumb src={booking.equipment.image} alt={booking.equipment.name} />
                  <div>
                    <p className="font-semibold">{booking.equipment.name}</p>
                    <p className="text-sm text-muted-foreground">{booking.equipment.category}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="whitespace-nowrap">
                {formatDate(booking.startDate)} – {formatDate(booking.endDate)}
                <p className="text-sm text-muted-foreground">
                  {booking.days} day{booking.days === 1 ? "" : "s"}
                  {view === "admin" && ` · ${booking.quantity} unit${booking.quantity === 1 ? "" : "s"}`}
                </p>
              </TableCell>
              {view === "customer" && <TableCell className="whitespace-nowrap">{formatDate(booking.createdAt)}</TableCell>}
              {view !== "admin" && <TableCell>{booking.quantity}</TableCell>}
              <TableCell className="font-semibold whitespace-nowrap">{formatTaka(booking.totalAmount)}</TableCell>
              <TableCell>
                <Pill status={booking.paymentStatus} />
              </TableCell>
              <TableCell>
                <Pill status={booking.bookingStatus} />
              </TableCell>
              {view === "customer" && (
                <TableCell className="text-right">
                  {booking.paymentStatus === "unpaid" && booking.bookingStatus === "pending" ? (
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-full text-destructive"
                      disabled={update.isPending}
                      onClick={() => update.mutate({ id: booking._id, status: "cancelled" })}
                    >
                      Cancel
                    </Button>
                  ) : (
                    <span className="text-sm text-muted-foreground">—</span>
                  )}
                </TableCell>
              )}
              {view === "admin" && (
                <TableCell className="text-right">
                  <label className="sr-only" htmlFor={`status-${booking._id}`}>
                    Change booking status
                  </label>
                  <select
                    id={`status-${booking._id}`}
                    value=""
                    disabled={update.isPending}
                    onChange={(e) => update.mutate({ id: booking._id, status: e.target.value as BookingStatus })}
                    className="h-9 rounded-full bg-white px-3 text-sm ring-1 ring-primary/15"
                  >
                    <option value="" disabled>
                      Manage…
                    </option>
                    {booking.paymentStatus === "paid" && booking.bookingStatus !== "confirmed" && <option value="confirmed">Mark confirmed</option>}
                    {booking.paymentStatus === "paid" && booking.bookingStatus !== "completed" && <option value="completed">Mark completed</option>}
                    {booking.bookingStatus !== "cancelled" && <option value="cancelled">Cancel booking</option>}
                  </select>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableCard>
  );
}
