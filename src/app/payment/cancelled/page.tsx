import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Payment Cancelled | RentNest" };

// Stripe sends the customer here when they press "back" on the payment page
export default async function PaymentCancelledPage({ searchParams }: PageProps<"/payment/cancelled">) {
  await requireUser("/dashboard/customer/rentals");
  const { equipment } = await searchParams;
  const backTo = typeof equipment === "string" && /^[a-f0-9]{24}$/.test(equipment) ? `/equipment/${equipment}` : "/equipment";

  return (
    <section className="mx-auto w-full max-w-xl px-6 py-20">
      <div className="rounded-3xl bg-white/80 p-10 text-center shadow-[0_36px_90px_rgba(79,91,219,.14)] backdrop-blur-[18px]">
        <h1 className="font-display text-5xl">
          Payment <em className="text-primary">cancelled</em>
        </h1>
        <p className="mt-4 text-muted-foreground">
          No money was taken. Your booking stays unpaid and its dates are released after 30 minutes.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild className="rounded-full px-6">
            <Link href={backTo}>Try again</Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full px-6">
            <Link href="/dashboard/customer/rentals">My rentals</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
