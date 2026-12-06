import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <section className="mx-auto flex w-full max-w-[1180px] flex-1 flex-col items-start justify-center gap-6 px-6 py-24">
      <h1 className="font-display text-6xl leading-tight">
        Rent the right gear, <em className="text-primary">right now</em>
      </h1>
      <p className="max-w-xl text-lg text-muted-foreground">
        Theme test: Fanwood Text heading, Kulim Park body, Halation colours.
      </p>
      <Button size="lg" className="rounded-full px-8">
        Browse equipment
      </Button>
    </section>
  );
}