import { MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { formatPrice, RENTAL_TYPES, type Equipment } from "@/lib/equipment";

// One equipment card. h-full + flex-col + mt-auto keep every card in a row the same height.
export function EquipmentCard({ item }: { item: Equipment }) {
  const available = (item.availableNow ?? item.quantity) > 0;
  const rentalLabel = RENTAL_TYPES.find((type) => type.value === item.rentalType)?.label;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_24px_60px_rgba(79,91,219,.10)] ring-1 ring-primary/10 transition hover:-translate-y-1 hover:shadow-[0_30px_70px_rgba(79,91,219,.18)]">
      <div className="relative aspect-[4/3] bg-muted">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <span
          className={`absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur ${
            available ? "bg-emerald-50/90 text-emerald-800" : "bg-red-50/90 text-red-700"
          }`}
        >
          {available ? `Available · ${item.availableNow ?? item.quantity} left` : "Rented out"}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="text-sm font-semibold text-primary">{item.category}</p>
        <h3 className="font-display text-2xl leading-snug">{item.name}</h3>
        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="size-4" aria-hidden="true" />
          {item.location}
        </p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          <div>
            <p className="text-lg font-bold whitespace-nowrap">{formatPrice(item.price, item.rentalType)}</p>
            <p className="text-xs text-muted-foreground">{rentalLabel} rental</p>
          </div>
          <Button asChild className="rounded-full px-5 font-semibold">
            <Link href={`/equipment/${item._id}`}>View details</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
