import type { Metadata } from "next";
import { PaymentResult } from "@/components/booking/PaymentResult";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Payment | RentNest" };

// Stripe sends the customer here with ?session_id=cs_…
export default async function PaymentSuccessPage({ searchParams }: PageProps<"/payment/success">) {
  const { session_id } = await searchParams;
  const sessionId = typeof session_id === "string" ? session_id : "";
  await requireUser(`/payment/success?session_id=${sessionId}`);

  return (
    <section className="mx-auto w-full max-w-xl px-6 py-20">
      <div className="rounded-3xl bg-white/80 p-10 shadow-[0_36px_90px_rgba(79,91,219,.14)] backdrop-blur-[18px]">
        <PaymentResult sessionId={sessionId} />
      </div>
    </section>
  );
}
