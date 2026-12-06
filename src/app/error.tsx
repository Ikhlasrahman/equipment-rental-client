"use client"; // Error pages must be client components

import Link from "next/link";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

type ErrorPageProps = {
  error: unknown; // whatever was thrown
  retry: () => void; // asks Next.js to load the page again
};

export default function ErrorPage({ error, retry }: ErrorPageProps) {
  useEffect(() => {
    // Shows the real error in the browser console (F12) for debugging
    console.error(error);
  }, [error]);

  return (
    <section className="relative flex flex-1 items-center justify-center overflow-hidden px-6 py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(184,50,90,.16),rgba(184,194,255,.3),transparent)] blur-[90px]"
      />
      <div className="relative w-full max-w-lg rounded-3xl bg-white/80 p-10 text-center shadow-[0_36px_90px_rgba(79,91,219,.14)] backdrop-blur-[18px]">
        <p className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-destructive">
          <span className="size-2 rounded-full bg-destructive shadow-[0_0_12px_rgba(184,50,90,.6)]" />
          Something went wrong
        </p>
        <h1 className="font-display text-5xl leading-tight">
          We hit a <em className="text-primary">snag</em>
        </h1>
        <p className="mt-4 text-muted-foreground">
          This page couldn&apos;t load. Try again, or head back home.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button
            size="lg"
            onClick={() => retry()}
            className="rounded-full px-8 font-bold shadow-[0_14px_40px_rgba(79,91,219,.35)]"
          >
            Try again
          </Button>
          <Button asChild size="lg" variant="ghost" className="rounded-full px-8">
            <Link href="/">Go home</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
