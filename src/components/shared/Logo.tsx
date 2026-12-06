import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 text-primary"
      aria-label={`${siteConfig.name} home`}
    >
      {/* A hairline nest with a soft mint-to-periwinkle glow behind it */}
      <svg viewBox="0 0 32 32" className="size-9" aria-hidden="true">
        <defs>
          <radialGradient id="logo-bloom" cx="50%" cy="60%" r="55%">
            <stop offset="0%" stopColor="#8ED8D2" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#B8C2FF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="16" cy="17" r="15" fill="url(#logo-bloom)" />
        <path d="M9 17v-5l7-5 7 5v5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M5 18c3.5 7 18.5 7 22 0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span className="font-display text-[28px] leading-none tracking-tight text-foreground">
        {siteConfig.name}
      </span>
    </Link>
  );
}