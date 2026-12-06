"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { GoogleButton } from "@/components/auth/GoogleButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signUp } from "@/lib/auth-client";
import { validatePassword } from "@/lib/validators";

const fieldClass = "h-[52px] rounded-2xl bg-white px-[18px] text-[17px] ring-1 ring-primary/15";

export function RegisterForm({ redirectTo }: { redirectTo: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); // stop the browser's default full-page form submit
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name")).trim();
    const email = String(form.get("email")).trim();
    const photo = String(form.get("photo")).trim();
    const password = String(form.get("password"));

    // 1. Check the password rule before calling the server
    const problem = validatePassword(password);
    setPasswordError(problem);
    if (problem) {
      toast.error(problem);
      return;
    }

    // 2. Create the account. BetterAuth also logs the new user in.
    setLoading(true);
    const { error } = await signUp.email({
      name,
      email,
      password,
      image: photo || undefined,
    });
    setLoading(false);

    if (error) {
      toast.error(error.message ?? "Registration failed. Please try again.");
      return;
    }

    toast.success(`Welcome to RentNest, ${name}!`);
    router.push(redirectTo);
    router.refresh(); // re-render server components so they see the new session
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" required autoComplete="name" className={fieldClass} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required autoComplete="email" className={fieldClass} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="photo">Photo URL</Label>
          <Input
            id="photo"
            name="photo"
            type="url"
            placeholder="https://i.ibb.co/..."
            className={fieldClass}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="new-password"
            aria-invalid={passwordError ? true : undefined}
            aria-describedby="password-help"
            className={fieldClass}
          />
          <p
            id="password-help"
            className={passwordError ? "text-sm text-destructive" : "text-sm text-muted-foreground"}
          >
            {passwordError ?? "At least 6 characters, with an uppercase and a lowercase letter."}
          </p>
        </div>
        <Button
          type="submit"
          size="lg"
          disabled={loading}
          className="h-[54px] w-full rounded-full text-[17px] font-bold shadow-[0_14px_40px_rgba(79,91,219,.35)]"
        >
          {loading ? "Creating your account…" : "Create account"}
        </Button>
      </form>

      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <span className="h-px flex-1 bg-primary/15" />
        or
        <span className="h-px flex-1 bg-primary/15" />
      </div>

      <GoogleButton redirectTo={redirectTo} />

      <p className="text-center text-muted-foreground">
        Already have an account?{" "}
        <Link
          href={`/login?redirect=${encodeURIComponent(redirectTo)}`}
          className="font-semibold text-primary hover:underline"
        >
          Log in
        </Link>
      </p>
    </div>
  );
}
