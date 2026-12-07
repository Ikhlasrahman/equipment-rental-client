import Link from "next/link";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CATEGORIES, RENTAL_TYPES, SORT_OPTIONS } from "@/lib/equipment";

export type Filters = {
  search?: string;
  category?: string;
  rentalType?: string;
  minPrice?: string;
  maxPrice?: string;
  availability?: string;
  sort?: string;
};

const field =
  "h-12 w-full rounded-2xl bg-white px-4 text-[15px] ring-1 ring-primary/15 outline-none focus-visible:ring-2 focus-visible:ring-primary";

// A plain GET form: submitting it puts every field into the URL (?search=…&category=…),
// the page re-renders on the server with those searchParams, and the API filters the data.
// It works even before JavaScript loads, and every result page has a shareable link.
export function EquipmentFilters({ filters }: { filters: Filters }) {
  return (
    <form
      method="get"
      action="/equipment"
      className="grid gap-4 rounded-3xl bg-white/80 p-6 shadow-[0_24px_60px_rgba(79,91,219,.10)] backdrop-blur-[18px] sm:grid-cols-2 lg:grid-cols-4"
    >
      <label className="relative sm:col-span-2">
        <span className="sr-only">Search by name or location</span>
        <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          name="search"
          type="search"
          defaultValue={filters.search}
          placeholder="Search by name or location"
          className={`${field} pl-11`}
        />
      </label>

      <label>
        <span className="sr-only">Category</span>
        <select name="category" defaultValue={filters.category ?? ""} className={field}>
          <option value="">All categories</option>
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>

      <label>
        <span className="sr-only">Rental type</span>
        <select name="rentalType" defaultValue={filters.rentalType ?? ""} className={field}>
          <option value="">Any rental type</option>
          {RENTAL_TYPES.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </label>

      <div className="flex gap-2">
        <label className="flex-1">
          <span className="sr-only">Minimum price</span>
          <input name="minPrice" type="number" min={0} defaultValue={filters.minPrice} placeholder="Min ৳" className={field} />
        </label>
        <label className="flex-1">
          <span className="sr-only">Maximum price</span>
          <input name="maxPrice" type="number" min={0} defaultValue={filters.maxPrice} placeholder="Max ৳" className={field} />
        </label>
      </div>

      <label>
        <span className="sr-only">Availability</span>
        <select name="availability" defaultValue={filters.availability ?? ""} className={field}>
          <option value="">Any availability</option>
          <option value="available">Available now</option>
          <option value="unavailable">Rented out</option>
        </select>
      </label>

      <label>
        <span className="sr-only">Sort by</span>
        <select name="sort" defaultValue={filters.sort ?? "newest"} className={field}>
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <div className="flex gap-2">
        <Button type="submit" className="h-12 flex-1 rounded-full font-bold">
          Apply
        </Button>
        <Button asChild variant="outline" className="h-12 rounded-full">
          <Link href="/equipment">Reset</Link>
        </Button>
      </div>
    </form>
  );
}
