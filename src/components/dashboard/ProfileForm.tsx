"use client";

import { useRouter } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { uploadImage } from "@/lib/upload";

const fieldClass = "h-[52px] rounded-2xl bg-white px-[18px] text-[17px] ring-1 ring-primary/15";

type Props = {
  user: { name: string; email: string; image?: string | null; phone?: string | null; address?: string | null; role: string };
};

// Every role has this page. BetterAuth's updateUser saves name, image, phone and address
// (phone and address are the extra fields we added in lib/auth.ts).
export function ProfileForm({ user }: Props) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState(user.image ?? "");

  function handleImage(event: ChangeEvent<HTMLInputElement>) {
    const chosen = event.target.files?.[0] ?? null;
    setFile(chosen);
    if (chosen) setPreview(URL.createObjectURL(chosen));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name")).trim();
    if (!name) {
      toast.error("Name is required");
      return;
    }

    setSaving(true);
    try {
      const image = file ? await uploadImage(file) : String(form.get("imageUrl")).trim() || undefined;
      const { error } = await authClient.updateUser({
        name,
        image,
        phone: String(form.get("phone")).trim(),
        address: String(form.get("address")).trim(),
      });
      if (error) throw new Error(error.message ?? "Couldn't save your profile");
      toast.success("Profile updated");
      setFile(null);
      router.refresh(); // re-render server parts (sidebar, navbar) with the new details
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Couldn't save your profile");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
      <div className="h-fit rounded-3xl bg-white p-8 text-center ring-1 ring-primary/10">
        <Avatar className="mx-auto size-28 ring-4 ring-primary/15">
          <AvatarImage src={preview || undefined} alt={user.name} className="object-cover" />
          <AvatarFallback className="bg-accent font-display text-4xl text-primary">{user.name.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
        <p className="mt-4 font-display text-2xl">{user.name}</p>
        <p className="text-sm break-all text-muted-foreground">{user.email}</p>
        <p className="mt-3 inline-flex rounded-full bg-accent px-3 py-1 text-xs font-semibold text-primary capitalize">{user.role}</p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-5 rounded-3xl bg-white p-8 ring-1 ring-primary/10 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" required maxLength={80} defaultValue={user.name} autoComplete="name" className={fieldClass} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" value={user.email} disabled className={fieldClass} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone number</Label>
          <Input id="phone" name="phone" type="tel" maxLength={20} defaultValue={user.phone ?? ""} autoComplete="tel" className={fieldClass} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="address">Address</Label>
          <Input id="address" name="address" maxLength={300} defaultValue={user.address ?? ""} autoComplete="street-address" className={fieldClass} />
        </div>
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="imageUrl">Profile image URL</Label>
          <Input
            id="imageUrl"
            name="imageUrl"
            type="url"
            defaultValue={user.image ?? ""}
            placeholder="https://i.ibb.co/..."
            onChange={(e) => !file && setPreview(e.target.value)}
            className={fieldClass}
          />
        </div>
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="imageFile">…or upload a new photo</Label>
          <Input id="imageFile" type="file" accept="image/*" onChange={handleImage} className="h-auto rounded-2xl bg-white px-[18px] py-3 ring-1 ring-primary/15" />
        </div>
        <Button type="submit" size="lg" disabled={saving} className="h-[54px] rounded-full text-[17px] font-bold md:col-span-2">
          {saving ? "Saving…" : "Save profile"}
        </Button>
      </form>
    </div>
  );
}
