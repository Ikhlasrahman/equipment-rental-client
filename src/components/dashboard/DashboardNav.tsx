"use client";

import {
  CalendarCheck,
  ClipboardList,
  Heart,
  LayoutDashboard,
  Package,
  PlusCircle,
  Receipt,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Role } from "@/lib/session";
import { cn } from "@/lib/utils";

type NavLink = { href: string; label: string; icon: LucideIcon };

const LINKS: Record<Role, NavLink[]> = {
  customer: [
    { href: "/dashboard/customer/rentals", label: "My Rentals", icon: CalendarCheck },
    { href: "/dashboard/customer/favorites", label: "Favorites", icon: Heart },
  ],
  owner: [
    { href: "/dashboard/owner/add-equipment", label: "Add Equipment", icon: PlusCircle },
    { href: "/dashboard/owner/my-equipment", label: "My Equipment", icon: Package },
    { href: "/dashboard/owner/rentals", label: "Equipment Rentals", icon: Receipt },
  ],
  admin: [
    { href: "/dashboard/admin/users", label: "All Users", icon: Users },
    { href: "/dashboard/admin/equipment", label: "All Equipment", icon: Package },
    { href: "/dashboard/admin/rentals", label: "All Rentals", icon: ClipboardList },
  ],
};

// The dashboard menu. Each role sees only its own pages (the server checks again on every request).
export function DashboardNav({ role }: { role: Role }) {
  const pathname = usePathname();
  const links: NavLink[] = [
    { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
    ...LINKS[role],
    { href: "/dashboard/profile", label: "My Profile", icon: UserRound },
  ];

  return (
    <nav aria-label="Dashboard" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
      {links.map(({ href, label, icon: Icon }) => {
        const active = href === "/dashboard" ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-[15px] font-semibold whitespace-nowrap transition",
              active
                ? "bg-primary text-primary-foreground shadow-[0_14px_40px_rgba(79,91,219,.30)]"
                : "text-muted-foreground hover:bg-white hover:text-primary",
            )}
          >
            <Icon className="size-5" aria-hidden="true" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
