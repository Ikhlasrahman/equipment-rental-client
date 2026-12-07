"use client";

import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, BadgeCheck, MapPin, Package, Tag, Wrench } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BookingDialog } from "@/components/booking/BookingDialog";
import { FavoriteButton } from "@/components/equipment/FavoriteButton";
import { apiFetch } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { CONDITION_LABELS, formatPrice, type Equipment } from "@/lib/equipment";

// The details page needs the JWT (it's a private route), so it loads in the browser
export function EquipmentDetails({ id }: { id: string }) {
  const { data: session } = useSession();
  const user = session?.user;
  const { data: item, isPending, error } = useQuery({
    queryKey: ["equipment", id],
    queryFn: () => apiFetch<Equipment>(`/equipment/${id}`),
  });

  if (isPending) {
    return <div className="h-[520px] animate-pulse rounded-3xl bg-white/70" aria-label="Loading equipment" />;
  }
  if (error) {
    return (
      <div className="rounded-3xl bg-white/80 p-10 text-center">
        <p className="font-display text-3xl">Equipment not found</p>
        <p className="mt-2 text-muted-foreground">{error.message}</p>
        <Link href="/equipment" className="mt-6 inline-block font-semibold text-primary hover:underline">
          Back to all equipment
        </Link>
      </div>
    );
  }

  const available = item.availableNow ?? item.quantity;
  const facts = [
    { icon: Tag, label: "Category", value: item.category },
    { icon: MapPin, label: "Location", value: item.location },
    { icon: Package, label: "Available quantity", value: `${available} of ${item.quantity}` },
    { icon: Wrench, label: "Condition", value: CONDITION_LABELS[item.condition] },
    { icon: BadgeCheck, label: "Brand / model", value: `${item.brand} · ${item.model}` },
  ];

  return (
    <div className="space-y-10">
      <Link href="/equipment" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
        <ArrowLeft className="size-4" aria-hidden="true" /> All equipment
      </Link>

      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-muted shadow-[0_36px_90px_rgba(79,91,219,.14)]">
          <Image src={item.image} alt={item.name} fill priority sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <p className="font-semibold text-primary">{item.category}</p>
            <h1 className="mt-2 font-display text-5xl leading-tight">{item.name}</h1>
            <p className="mt-4 text-3xl font-bold">{formatPrice(item.price, item.rentalType)}</p>
            <p className={available > 0 ? "mt-1 font-semibold text-emerald-700" : "mt-1 font-semibold text-destructive"}>
              {available > 0 ? `${available} available today` : "Rented out today (other dates may be free)"}
            </p>
          </div>

          <dl className="grid gap-3 sm:grid-cols-2">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-primary/10">
                <Icon className="mt-0.5 size-5 text-primary" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-muted-foreground">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          {user?.role === "customer" ? (
            <div className="flex flex-wrap gap-3">
              <BookingDialog equipment={item} defaults={{ phone: user.phone, address: user.address }} />
              <FavoriteButton equipmentId={item._id} />
            </div>
          ) : (
            <p className="rounded-2xl bg-accent/60 p-4 text-sm text-muted-foreground">
              Booking and favorites are for customer accounts. You&apos;re signed in as {user?.role ?? "…"}.
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <section className="rounded-3xl bg-white p-8 ring-1 ring-primary/10">
          <h2 className="font-display text-3xl">About this equipment</h2>
          <p className="mt-4 leading-relaxed whitespace-pre-line text-muted-foreground">{item.description}</p>
          <h2 className="mt-8 font-display text-3xl">Rental terms</h2>
          <p className="mt-4 leading-relaxed whitespace-pre-line text-muted-foreground">{item.terms}</p>
        </section>
        <section className="h-fit rounded-3xl bg-white p-8 ring-1 ring-primary/10">
          <h2 className="font-display text-3xl">Owner</h2>
          <div className="mt-5 flex items-center gap-4">
            <span className="grid size-14 place-items-center rounded-full bg-accent font-display text-2xl text-primary">
              {item.owner.name.charAt(0).toUpperCase()}
            </span>
            <div>
              <p className="font-semibold">{item.owner.name}</p>
              {item.owner.email && <p className="text-sm text-muted-foreground">{item.owner.email}</p>}
              <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <BadgeCheck className="size-4" aria-hidden="true" /> Verified owner
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
