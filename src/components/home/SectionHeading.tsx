import { Reveal } from "@/components/home/Motion";

// The same heading style for every home section
export function SectionHeading({ eyebrow, title, accent, text, center }: { eyebrow: string; title: string; accent: string; text?: string; center?: boolean }) {
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="font-semibold text-primary">{eyebrow}</p>
      <h2 className="mt-2 font-display text-4xl leading-tight md:text-5xl">
        {title} <em className="text-primary">{accent}</em>
      </h2>
      {text && <p className="mt-4 text-lg text-muted-foreground">{text}</p>}
    </Reveal>
  );
}
