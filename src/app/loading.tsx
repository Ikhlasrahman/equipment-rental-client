// Shown automatically while a page is loading its data.
export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-32"
    >
      <div className="relative size-24">
        {/* A soft glow that breathes, with a thin spinning ring on top */}
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(closest-side,rgba(142,216,210,.7),rgba(184,194,255,.35),transparent)] blur-xl motion-safe:animate-pulse" />
        <div className="absolute inset-5 rounded-full border-2 border-primary/15 border-t-primary motion-safe:animate-spin" />
      </div>
      <p className="font-display text-2xl text-muted-foreground">
        Loading<em className="text-primary">…</em>
      </p>
    </div>
  );
}
