import type { Metadata } from "next";
import { EquipmentCard } from "@/components/equipment/EquipmentCard";
import { EquipmentFilters, type Filters } from "@/components/equipment/EquipmentFilters";
import { Pagination } from "@/components/shared/Pagination";
import type { EquipmentPage } from "@/lib/equipment";
import { publicFetch } from "@/lib/public-api";

export const metadata: Metadata = { title: "All Equipment | RentNest" };

const FILTER_KEYS = ["search", "category", "rentalType", "minPrice", "maxPrice", "availability", "sort"] as const;

// PUBLIC page. The URL's searchParams ARE the filters: we pass them straight to the API.
export default async function AllEquipmentPage({ searchParams }: PageProps<"/equipment">) {
  const params = await searchParams;
  const filters: Filters = {};
  for (const key of FILTER_KEYS) {
    const value = params[key];
    if (typeof value === "string" && value) filters[key] = value;
  }
  const page = typeof params.page === "string" ? params.page : "1";

  const query = new URLSearchParams({ ...filters, page, limit: "9" });
  const data = await publicFetch<EquipmentPage>(`/equipment?${query}`);

  return (
    <section className="mx-auto w-full max-w-[1180px] px-6 py-16">
      <p className="font-semibold text-primary">Browse the catalogue</p>
      <h1 className="mt-2 font-display text-5xl leading-tight md:text-6xl">
        All <em className="text-primary">equipment</em>
      </h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
        Every listing here is checked by our team. Filter by category, price and rental period to find the right gear.
      </p>

      <div className="mt-10">
        <EquipmentFilters filters={filters} />
      </div>

      <p className="mt-8 text-muted-foreground" aria-live="polite">
        {data.total === 0 ? "No equipment matches these filters." : `${data.total} item${data.total === 1 ? "" : "s"} found`}
      </p>

      {data.items.length > 0 && (
        <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item) => (
            <EquipmentCard key={item._id} item={item} />
          ))}
        </div>
      )}

      <div className="mt-12">
        <Pagination page={data.page} pages={data.pages} basePath="/equipment" params={filters} />
      </div>
    </section>
  );
}
