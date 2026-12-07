import { Banner } from "@/components/home/Banner";
import {
  Categories,
  FeaturedEquipment,
  HowItWorks,
  OwnerCta,
  PlatformStats,
  Reviews,
  WhyChooseUs,
} from "@/components/home/HomeSections";
import { siteConfig } from "@/config/site";
import type { Equipment } from "@/lib/equipment";
import { publicFetch } from "@/lib/public-api";

type Stats = { equipment: number; owners: number; customers: number; rentals: number };

// If the API is down, the landing page still renders (with empty sections) instead of erroring
async function safe<T>(path: string, fallback: T): Promise<T> {
  try {
    return await publicFetch<T>(path);
  } catch {
    return fallback;
  }
}

export default async function HomePage() {
  const [featured, categories, stats] = await Promise.all([
    safe<Equipment[]>("/equipment/featured", []),
    safe("/equipment/categories", siteConfig.categories.map((name) => ({ name, count: 0 }))),
    safe<Stats>("/stats", { equipment: 0, owners: 0, customers: 0, rentals: 0 }),
  ]);

  return (
    <>
      <Banner equipmentCount={stats.equipment} />
      <FeaturedEquipment items={featured} />
      <Categories categories={categories} />
      <HowItWorks />
      <WhyChooseUs />
      <PlatformStats stats={stats} />
      <Reviews />
      <OwnerCta />
    </>
  );
}
