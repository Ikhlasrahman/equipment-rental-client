import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth/AuthShell";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { auth } from "@/lib/auth";
import { safeRedirect } from "@/lib/validators";

export const metadata: Metadata = { title: "Create account | RentNest" };

export default async function RegisterPage({ searchParams }: PageProps<"/register">) {
  const { redirect: redirectParam } = await searchParams;
  const redirectTo = safeRedirect(redirectParam);

  const session = await auth.api.getSession({ headers: await headers() });
  if (session) redirect(redirectTo);

  return (
    <AuthShell title="Join" accent="RentNest" subtitle="Create a free account to rent equipment from verified owners.">
      <RegisterForm redirectTo={redirectTo} />
    </AuthShell>
  );
}
