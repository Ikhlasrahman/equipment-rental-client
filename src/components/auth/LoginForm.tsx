"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { GoogleButton } from "@/components/auth/GoogleButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signIn } from "@/lib/auth-client";

const fieldClass = "h-[52px] rounded-2xl bg-white px-[18px] text-[17px] ring-1 ring-primary/15";

export function LoginForm({ redirectTo }: { redirectTo: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    setLoading(true);
    const { data, error } = await signIn.email({
      email: String(form.get("email")).trim(),
      password: String(form.get("password")),
    });
    setLoading(false);

    if (error) {
      toast.error(error.message ?? "Login failed. Check your email and password.");
      return;
    }

    toast.success(`Welcome back, ${data.user.name}!`);
    router.push(redirectTo);
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required autoComplete="email" className={fieldClass} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className={fieldClass}
          />
        </div>
        <Button
          type="submit"
          size="lg"
          disabled={loading}
          className="h-[54px] w-full rounded-full text-[17px] font-bold shadow-[0_14px_40px_rgba(79,91,219,.35)]"
        >
          {loading ? "Logging in…" : "Log in"}
        </Button>
      </form>

      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <span className="h-px flex-1 bg-primary/15" />
        or
        <span className="h-px flex-1 bg-primary/15" />
      </div>

      <GoogleButton redirectTo={redirectTo} />

      <p className="text-center text-muted-foreground">
        New to RentNest?{" "}
        <Link
          href={`/register?redirect=${encodeURIComponent(redirectTo)}`}
          className="font-semibold text-primary hover:underline"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}
