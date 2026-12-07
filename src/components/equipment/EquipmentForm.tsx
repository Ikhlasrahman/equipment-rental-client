"use client";

import Image from "next/image";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  CATEGORIES,
  CONDITIONS,
  RENTAL_TYPES,
  type Equipment,
  type EquipmentInput,
} from "@/lib/equipment";
import { uploadImage } from "@/lib/upload";

const fieldClass = "h-[52px] rounded-2xl bg-white px-[18px] text-[17px] ring-1 ring-primary/15";
const selectClass = "h-[52px]! w-full rounded-2xl bg-white px-[18px] text-[17px] ring-1 ring-primary/15";

type Props = {
  initial?: Equipment; // given when editing, empty when adding
  submitLabel: string;
  onSubmit: (data: EquipmentInput) => Promise<void>;
};

// One form for both "Add equipment" and "Edit equipment".
// The page decides what happens with the data (POST or PATCH) through onSubmit.
export function EquipmentForm({ initial, submitLabel, onSubmit }: Props) {
  const [saving, setSaving] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(initial?.image ?? null);

  function handleImage(event: ChangeEvent<HTMLInputElement>) {
    const chosen = event.target.files?.[0] ?? null;
    setFile(chosen);
    // URL.createObjectURL makes a temporary local link so we can show the picture before uploading
    if (chosen) setPreview(URL.createObjectURL(chosen));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = (key: string) => String(form.get(key) ?? "").trim();

    if (!file && !initial?.image) {
      toast.error("Please choose a photo of the equipment");
      return;
    }
    for (const key of ["category", "rentalType", "condition"]) {
      if (!text(key)) {
        toast.error(`Please choose a ${key === "rentalType" ? "rental type" : key}`);
        return;
      }
    }

    setSaving(true);
    try {
      // 1. Upload a new photo first (if one was chosen), so we have its imgbb URL
      const image = file ? await uploadImage(file) : initial!.image;

      // 2. Hand the finished data to the page
      await onSubmit({
        name: text("name"),
        description: text("description"),
        category: text("category"),
        location: text("location"),
        price: Number(form.get("price")),
        rentalType: text("rentalType") as EquipmentInput["rentalType"],
        quantity: Number(form.get("quantity")),
        condition: text("condition") as EquipmentInput["condition"],
        brand: text("brand"),
        model: text("model"),
        image,
        terms: text("terms"),
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
      <div className="space-y-2 md:col-span-2">
        <Label htmlFor="name">Equipment name</Label>
        <Input id="name" name="name" required maxLength={100} defaultValue={initial?.name} className={fieldClass} />
      </div>

      <div className="space-y-2">
        <Label>Category</Label>
        <Select name="category" defaultValue={initial?.category}>
          <SelectTrigger className={selectClass}>
            <SelectValue placeholder="Choose a category" />
          </SelectTrigger>
          <SelectContent>
            {CATEGORIES.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="location">Location</Label>
        <Input id="location" name="location" required maxLength={100} placeholder="Dhaka" defaultValue={initial?.location} className={fieldClass} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="price">Price (৳)</Label>
        <Input id="price" name="price" type="number" required min={1} step="any" defaultValue={initial?.price} className={fieldClass} />
      </div>

      <div className="space-y-2">
        <Label>Rental type</Label>
        <Select name="rentalType" defaultValue={initial?.rentalType}>
          <SelectTrigger className={selectClass}>
            <SelectValue placeholder="Per day, week or month" />
          </SelectTrigger>
          <SelectContent>
            {RENTAL_TYPES.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                {type.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="quantity">Quantity available</Label>
        <Input id="quantity" name="quantity" type="number" required min={1} step={1} defaultValue={initial?.quantity ?? 1} className={fieldClass} />
      </div>

      <div className="space-y-2">
        <Label>Condition</Label>
        <Select name="condition" defaultValue={initial?.condition}>
          <SelectTrigger className={selectClass}>
            <SelectValue placeholder="Choose a condition" />
          </SelectTrigger>
          <SelectContent>
            {CONDITIONS.map((condition) => (
              <SelectItem key={condition.value} value={condition.value}>
                {condition.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="brand">Brand</Label>
        <Input id="brand" name="brand" required maxLength={60} defaultValue={initial?.brand} className={fieldClass} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="model">Model</Label>
        <Input id="model" name="model" required maxLength={60} defaultValue={initial?.model} className={fieldClass} />
      </div>

      <div className="space-y-2 md:col-span-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" required maxLength={2000} rows={5} defaultValue={initial?.description} className="rounded-2xl bg-white px-[18px] py-3 text-[17px] ring-1 ring-primary/15" />
      </div>

      <div className="space-y-2 md:col-span-2">
        <Label htmlFor="terms">Rental terms</Label>
        <Textarea id="terms" name="terms" required maxLength={2000} rows={4} placeholder="Deposit, late fees, pickup rules…" defaultValue={initial?.terms} className="rounded-2xl bg-white px-[18px] py-3 text-[17px] ring-1 ring-primary/15" />
      </div>

      <div className="space-y-2 md:col-span-2">
        <Label htmlFor="image">Photo</Label>
        <Input id="image" type="file" accept="image/*" onChange={handleImage} className="h-auto rounded-2xl bg-white px-[18px] py-3 ring-1 ring-primary/15" />
        <p className="text-sm text-muted-foreground">JPG, PNG or WebP, up to 4 MB.{initial && " Leave empty to keep the current photo."}</p>
        {preview && (
          <Image
            src={preview}
            alt="Equipment photo preview"
            width={320}
            height={220}
            unoptimized // the preview may be a local blob: link, which next/image can't optimize
            className="mt-2 h-[220px] w-[320px] rounded-2xl object-cover ring-1 ring-primary/15"
          />
        )}
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={saving}
        className="h-[54px] rounded-full text-[17px] font-bold shadow-[0_14px_40px_rgba(79,91,219,.35)] md:col-span-2"
      >
        {saving ? "Saving…" : submitLabel}
      </Button>
    </form>
  );
}
