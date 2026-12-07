"use client";

import { useQuery } from "@tanstack/react-query";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import type { Booking, Payment } from "@/lib/booking";
import { formatDate, formatTaka } from "@/lib/equipment";

// Asks OUR server to check the Stripe session. The server asks Stripe directly,
// so a fake ?session_id= in the URL can never mark a booking as paid.
export function PaymentResult({ sessionId }: { sessionId: string }) {
  const { data, isPending, error } = useQuery({
    queryKey: ["payment", sessionId],
    queryFn: () =>
      apiFetch<{ booking: Booking; payment: Payment }>("/payments/confirm", {
        method: "POST",
        body: JSON.stringify({ sessionId }),
      }),
    retry: false,
    staleTime: Infinity,
  });

  if (isPending) return <p className="text-center text-muted-foreground">Confirming your payment…</p>;
  if (error) {
    return (
      <div className="text-center">
        <h1 className="font-display text-4xl">We couldn&apos;t confirm this payment</h1>
        <p className="mt-3 text-muted-foreground">{error.message}</p>
        <Button asChild className="mt-6 rounded-full">
          <Link href="/dashboard/customer/rentals">Go to my rentals</Link>
        </Button>
      </div>
    );
  }

  const { booking, payment } = data;
  const rows = [
    ["Equipment", booking.equipment.name],
    ["Rental period", `${formatDate(booking.startDate)} – ${formatDate(booking.endDate)}`],
    ["Quantity", String(booking.quantity)],
    ["Amount paid", formatTaka(payment.amount)],
    ["Transaction ID", payment.transactionId],
    ["Booking status", booking.bookingStatus],
  ];

  return (
    <div>
      <div className="text-center">
        <CheckCircle2 className="mx-auto size-16 text-emerald-600" aria-hidden="true" />
        <h1 className="mt-4 font-display text-5xl">
          Payment <em className="text-primary">successful</em>
        </h1>
        <p className="mt-3 text-muted-foreground">Your booking is confirmed. The owner can now see it.</p>
      </div>
      <dl className="mt-8 divide-y divide-primary/10 rounded-2xl bg-white ring-1 ring-primary/10">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-6 px-5 py-3">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="text-right font-semibold break-all capitalize">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild className="rounded-full px-6">
          <Link href="/dashboard/customer/rentals">View my rentals</Link>
        </Button>
        <Button asChild variant="outline" className="rounded-full px-6">
          <Link href="/equipment">Browse more equipment</Link>
        </Button>
      </div>
    </div>
  );
}
