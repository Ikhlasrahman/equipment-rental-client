"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname(); // the current URL path, e.g. "/equipment"
  const [menuOpen, setMenuOpen] = useState(false); // is the mobile menu open?

  // TODO (Phase 3): replace with the real logged-in user from BetterAuth
  const isLoggedIn = false;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const navLinks = (
    <>
      {siteConfig.navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={() => setMenuOpen(false)}
          className={cn(
            "rounded-full px-4 py-2 text-[17px] transition-colors hover:text-primary",
            isActive(link.href) ? "font-semibold text-primary" : "text-muted-foreground",
          )}
        >
          {link.label}
        </Link>
      ))}
      {isLoggedIn && (
        <Link
          href="/dashboard"
          onClick={() => setMenuOpen(false)}
          className={cn(
            "rounded-full px-4 py-2 text-[17px] transition-colors hover:text-primary",
            isActive("/dashboard") ? "font-semibold text-primary" : "text-muted-foreground",
          )}
        >
          Dashboard
        </Link>
      )}
    </>
  );

  const authButtons = isLoggedIn ? (
    <Button variant="outline" size="lg" className="rounded-full px-6">
      Logout
    </Button>
  ) : (
    <>
      <Button asChild variant="ghost" size="lg" className="rounded-full px-6">
        <Link href="/login" onClick={() => setMenuOpen(false)}>Login</Link>
      </Button>
      <Button
        asChild
        size="lg"
        className="rounded-full px-6 font-bold shadow-[0_14px_40px_rgba(79,91,219,.35)]"
      >
        <Link href="/register" onClick={() => setMenuOpen(false)}>Register</Link>
      </Button>
    </>
  );

  return (
    <header className="sticky top-0 z-50 bg-background/75 shadow-[0_1px_0_rgba(79,91,219,.08)] backdrop-blur-[18px]">
      <nav className="mx-auto flex h-20 w-full max-w-[1180px] items-center justify-between gap-6 px-6">
        <Logo />

        {/* Desktop: links in the middle, buttons on the right */}
        <div className="hidden items-center gap-1 lg:flex">{navLinks}</div>
        <div className="hidden items-center gap-2 lg:flex">{authButtons}</div>

        {/* Mobile and tablet: a menu button that opens a side panel */}
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
              <Menu className="size-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-80 bg-background">
            <SheetHeader>
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <Logo />
            </SheetHeader>
            <div className="flex flex-col gap-1 px-2">{navLinks}</div>
            <div className="flex flex-col gap-2 px-4">{authButtons}</div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}