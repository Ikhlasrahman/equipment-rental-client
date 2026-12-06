import type { ReactNode } from "react";

type AuthShellProps = {
  title: string;
  accent: string; // the one italic, glowing word in the heading
  subtitle: string;
  children: ReactNode;
};

// The glass panel on a soft bloom that both Login and Register sit in
export function AuthShell({ title, accent, subtitle, children }: AuthShellProps) {
  return (
    <section className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-16 sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(142,216,210,.45),rgba(184,194,255,.35),transparent)] blur-[90px]"
      />
      <div className="relative w-full max-w-md rounded-3xl bg-white/80 p-8 shadow-[0_36px_90px_rgba(79,91,219,.14)] backdrop-blur-[18px] sm:p-10">
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">
          {title} <em className="text-primary">{accent}</em>
        </h1>
        <p className="mt-3 text-muted-foreground">{subtitle}</p>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
