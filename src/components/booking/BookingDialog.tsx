"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { apiFetch } from "@/lib/api";
import { formatTaka, rentalPeriods, RENTAL_TYPES, type Equipment } from "@/lib/equipment";

const fieldClass = "h-12 rounded-2xl bg-white px-4 text-[16px] ring-1 ring-primary/15";
const today = () => new Date().toISOString().slice(0, 10);

type Props = {
  equipment: Equipment;
  defaults: { phone?: string | null; address?: string | null };
};

// "Book now" → a modal with the booking form → the server checks availability,
// saves the booking and returns a Stripe Checkout link → we send the browser there.
export function BookingDialog({ equipment, defaults }: Props) {
  const [open, setOpen] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  const unit = RENTAL_TYPES.find((type) => type.value === equipment.rentalType)?.unit ?? "day";
  const span = startDate && endDate ? rentalPeriods(equipment.rentalType, startDate, endDate) : null;
  const total = span ? equipment.price * span.periods * quantity : null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (!span) {
      toast.error("The end date must be on or after the start date");
      return;
    }

    setSubmitting(true);
    try {
      const { url } = await apiFetch<{ url: string }>("/bookings/checkout", {
        method: "POST",
        body: JSON.stringify({
          equipmentId: equipment._id,
          startDate,
          endDate,
          quantity,
          phone: String(form.get("phone")).trim(),
          address: String(form.get("address")).trim(),
          notes: String(form.get("notes")).trim(),
        }),
      });
      toast.success("Taking you to secure payment…");
      window.location.href = url; // Stripe Checkout lives on stripe.com
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Booking failed");
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="lg"
          className="h-[54px] rounded-full px-8 text-[17px] font-bold shadow-[0_14px_40px_rgba(79,91,219,.35)]"
        >
          Book now
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[92vh] overflow-y-auto rounded-3xl bg-background sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-3xl font-normal">
            Book <em className="text-primary">{equipment.name}</em>
          </DialogTitle>
          <DialogDescription>
            {formatTaka(equipment.price)} per {unit}. We check availability for your dates before payment.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="startDate">Rental start date</Label>
            <Input
              id="startDate"
              type="date"
              required
              min={today()}
              value={startDate}
              onChange={(e) => {
                setStartDate(e.target.value);
                if (endDate && e.target.value > endDate) setEndDate(e.target.value);
              }}
              className={fieldClass}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="endDate">Rental end date</Label>
            <Input
              id="endDate"
              type="date"
              required
              min={startDate || today()}
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className={fieldClass}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="quantity">Required quantity</Label>
            <Input
              id="quantity"
              type="number"
              required
              min={1}
              max={equipment.quantity}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Math.floor(Number(e.target.value)) || 1))}
              className={fieldClass}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Contact number</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              defaultValue={defaults.phone ?? ""}
              placeholder="01XXXXXXXXX"
              className={fieldClass}
            />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="address">Delivery address</Label>
            <Input
              id="address"
              name="address"
              required
              maxLength={300}
              autoComplete="street-address"
              defaultValue={defaults.address ?? ""}
              className={fieldClass}
            />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="notes">Additional notes (optional)</Label>
            <Textarea id="notes" name="notes" maxLength={500} rows={3} className="rounded-2xl bg-white px-4 py-3 ring-1 ring-primary/15" />
          </div>

          <div className="rounded-2xl bg-accent/60 p-4 sm:col-span-2" aria-live="polite">
            {span && total !== null ? (
              <div className="flex items-end justify-between gap-4">
                <p className="text-sm text-muted-foreground">
                  {span.days} day{span.days === 1 ? "" : "s"} = {span.periods} {unit}
                  {span.periods === 1 ? "" : "s"} × {quantity} unit{quantity === 1 ? "" : "s"}
                </p>
                <p className="text-2xl font-bold text-primary">{formatTaka(total)}</p>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Pick your dates to see the total.</p>
            )}
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={submitting}
            className="h-[54px] rounded-full text-[17px] font-bold sm:col-span-2"
          >
            {submitting ? "Checking availability…" : "Confirm and pay"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
