import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  page: number;
  pages: number;
  basePath: string;
  params: Record<string, string | undefined>; // the current filters, kept on every link
};

// Page links that keep the current filters in the URL
export function Pagination({ page, pages, basePath, params }: Props) {
  if (pages <= 1) return null;

  const href = (target: number) => {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) if (value) query.set(key, value);
    query.set("page", String(target));
    return `${basePath}?${query}`;
  };

  const linkClass = "grid size-11 place-items-center rounded-full text-sm font-semibold ring-1 ring-primary/15 transition";

  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center justify-center gap-2">
      {page > 1 && (
        <Link href={href(page - 1)} className={cn(linkClass, "bg-white hover:bg-primary/5")} aria-label="Previous page">
          <ChevronLeft className="size-4" />
        </Link>
      )}
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
        <Link
          key={n}
          href={href(n)}
          aria-current={n === page ? "page" : undefined}
          className={cn(linkClass, n === page ? "bg-primary text-primary-foreground" : "bg-white hover:bg-primary/5")}
        >
          {n}
        </Link>
      ))}
      {page < pages && (
        <Link href={href(page + 1)} className={cn(linkClass, "bg-white hover:bg-primary/5")} aria-label="Next page">
          <ChevronRight className="size-4" />
        </Link>
      )}
    </nav>
  );
}
