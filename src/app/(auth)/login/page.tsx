import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth/AuthShell";
import { LoginForm } from "@/components/auth/LoginForm";
import { auth } from "@/lib/auth";
import { safeRedirect } from "@/lib/validators";

export const metadata: Metadata = { title: "Log in | RentNest" };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { redirect: redirectParam } = await searchParams;
  const redirectTo = safeRedirect(redirectParam);

  // Already logged in? Skip the form.
  const session = await auth.api.getSession({ headers: await headers() });
  if (session) redirect(redirectTo);

  return (
    <AuthShell title="Welcome" accent="back" subtitle="Log in to book equipment and manage your rentals.">
      <LoginForm redirectTo={redirectTo} />
    </AuthShell>
  );
}
