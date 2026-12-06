"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { LogOut, Menu } from "lucide-react";
import { toast } from "sonner";
import { Logo } from "@/components/shared/Logo";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/config/site";
import { signOut, useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname(); // the current URL path, e.g. "/equipment"
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false); // is the mobile menu open?

  // The logged-in user (or null). isPending is true while it's still being checked.
  const { data: session, isPending } = useSession();
  const user = session?.user;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  async function handleLogout() {
    await signOut();
    setMenuOpen(false);
    toast.success("You've been logged out.");
    router.push("/");
    router.refresh();
  }

  const linkClass = (href: string) =>
    cn(
      "rounded-full px-4 py-2 text-[17px] transition-colors hover:text-primary",
      isActive(href) ? "font-semibold text-primary" : "text-muted-foreground",
    );

  const navLinks = (
    <>
      {siteConfig.navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={() => setMenuOpen(false)}
          className={linkClass(link.href)}
        >
          {link.label}
        </Link>
      ))}
      {user && (
        <Link href="/dashboard" onClick={() => setMenuOpen(false)} className={linkClass("/dashboard")}>
          Dashboard
        </Link>
      )}
    </>
  );

  let authArea;
  if (isPending) {
    // Keep the space while checking, so the navbar doesn't jump
    authArea = <div className="h-11 w-44" aria-hidden="true" />;
  } else if (user) {
    authArea = (
      <>
        <Avatar className="size-10 ring-2 ring-primary/20" title={user.name}>
          <AvatarImage src={user.image ?? undefined} alt={user.name} />
          <AvatarFallback className="bg-accent font-semibold text-primary">
            {user.name.charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <Button variant="outline" size="lg" onClick={handleLogout} className="rounded-full px-6">
          <LogOut className="size-4" />
          Logout
        </Button>
      </>
    );
  } else {
    authArea = (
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
  }

  return (
    <header className="sticky top-0 z-50 bg-background/75 shadow-[0_1px_0_rgba(79,91,219,.08)] backdrop-blur-[18px]">
      <nav className="mx-auto flex h-20 w-full max-w-[1180px] items-center justify-between gap-6 px-6">
        <Logo />

        {/* Desktop: links in the middle, buttons on the right */}
        <div className="hidden items-center gap-1 lg:flex">{navLinks}</div>
        <div className="hidden items-center gap-3 lg:flex">{authArea}</div>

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
            <div className="flex flex-col items-start gap-3 px-4">{authArea}</div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
