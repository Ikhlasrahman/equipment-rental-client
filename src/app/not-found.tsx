import Link from "next/link";
import { Button } from "@/components/ui/button";

// Shown for any URL that doesn't exist (404)
export default function NotFound() {
  return (
    <section className="relative flex flex-1 items-center justify-center overflow-hidden px-6 py-32 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(142,216,210,.45),rgba(184,194,255,.3),transparent)] blur-[90px]"
      />
      <div className="relative max-w-xl">
        <p className="font-display text-[clamp(96px,18vw,180px)] leading-none text-primary [text-shadow:0_0_40px_rgba(111,124,255,.35)]">
          404
        </p>
        <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
          This page has <em className="text-primary">wandered off</em>
        </h1>
        <p className="mt-4 text-muted-foreground">
          The link may be broken, or the page may have moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button
            asChild
            size="lg"
            className="rounded-full px-8 font-bold shadow-[0_14px_40px_rgba(79,91,219,.35)]"
          >
            <Link href="/">Back to home</Link>
          </Button>
          <Button asChild size="lg" variant="ghost" className="rounded-full px-8">
            <Link href="/equipment">Browse equipment</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
