import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { FacebookIcon, LinkedInIcon, XIcon } from "@/components/shared/SocialIcons";
import { siteConfig } from "@/config/site";

const socialLinks = [
  { label: "X", href: siteConfig.social.x, Icon: XIcon },
  { label: "Facebook", href: siteConfig.social.facebook, Icon: FacebookIcon },
  { label: "LinkedIn", href: siteConfig.social.linkedin, Icon: LinkedInIcon },
];

export function Footer() {
  return (
    <footer id="contact" className="relative mt-24 overflow-hidden">
      {/* The Halation "bloom": a soft blurred glow behind the footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 h-64 w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(142,216,210,.45),rgba(184,194,255,.25),transparent)] blur-[90px]"
      />

      <div className="relative mx-auto grid w-full max-w-[1180px] gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="space-y-5">
          <Logo />
          <p className="text-muted-foreground">{siteConfig.description}</p>
          <div className="flex gap-3">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex size-10 items-center justify-center rounded-full bg-white text-foreground ring-1 ring-primary/15 transition hover:-translate-y-0.5 hover:text-primary hover:shadow-[0_10px_28px_rgba(79,91,219,.25)]"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Explore */}
        <div>
          <h3 className="mb-4 font-display text-2xl">Explore</h3>
          <ul className="space-y-2.5">
            {siteConfig.navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-muted-foreground transition-colors hover:text-primary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="mb-4 font-display text-2xl">Categories</h3>
          <ul className="space-y-2.5">
            {siteConfig.categories.map((category) => (
              <li key={category}>
                <Link
                  href={`/equipment?category=${encodeURIComponent(category)}`}
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 font-display text-2xl">Contact</h3>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-center gap-3">
              <Mail className="size-4 shrink-0 text-primary" />
              <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-primary">
                {siteConfig.contact.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="size-4 shrink-0 text-primary" />
              {siteConfig.contact.phone}
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="size-4 shrink-0 text-primary" />
              {siteConfig.contact.address}
            </li>
          </ul>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[1180px] px-6 pb-8">
        <p className="pt-6 text-center text-sm text-muted-foreground shadow-[0_-1px_0_rgba(79,91,219,.10)]">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}