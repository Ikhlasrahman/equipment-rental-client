import { siteConfig } from "@/config/site";

// Shapes and option lists for equipment. They match the server's utils/equipment.js.

export type EquipmentStatus = "pending" | "approved" | "rejected";
export type RentalType = "daily" | "weekly" | "monthly";
export type Condition = "new" | "like-new" | "good" | "fair";

export type Equipment = {
  _id: string;
  name: string;
  description: string;
  category: string;
  location: string;
  price: number;
  rentalType: RentalType;
  quantity: number;
  condition: Condition;
  brand: string;
  model: string;
  image: string;
  terms: string;
  status: EquipmentStatus;
  owner: { id: string; name: string; email?: string };
  createdAt: string;
  updatedAt: string;
  availableNow?: number; // units free today (sent by the public list and details routes)
};

// One page of results from GET /equipment
export type EquipmentPage = { items: Equipment[]; total: number; page: number; pages: number };

// What the form sends: everything the owner fills in (the server adds the rest)
export type EquipmentInput = Pick<
  Equipment,
  | "name"
  | "description"
  | "category"
  | "location"
  | "price"
  | "rentalType"
  | "quantity"
  | "condition"
  | "brand"
  | "model"
  | "image"
  | "terms"
>;

export const CATEGORIES = siteConfig.categories;

export const SORT_OPTIONS = [
  { value: "newest", label: "Recently added" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

export const RENTAL_TYPES: { value: RentalType; label: string; unit: string }[] = [
  { value: "daily", label: "Daily", unit: "day" },
  { value: "weekly", label: "Weekly", unit: "week" },
  { value: "monthly", label: "Monthly", unit: "month" },
];

export const CONDITIONS: { value: Condition; label: string }[] = [
  { value: "new", label: "New" },
  { value: "like-new", label: "Like new" },
  { value: "good", label: "Good" },
  { value: "fair", label: "Fair" },
];

// "৳1,500 / day"
export function formatPrice(price: number, rentalType: RentalType) {
  const unit = RENTAL_TYPES.find((type) => type.value === rentalType)?.unit ?? "day";
  return `৳${price.toLocaleString("en-US")} / ${unit}`;
}

// Same rule as the server: both dates count, weekly/monthly round UP to whole periods
export function rentalPeriods(rentalType: RentalType, startDate: string, endDate: string) {
  const start = new Date(`${startDate}T00:00:00Z`).getTime();
  const end = new Date(`${endDate}T00:00:00Z`).getTime();
  if (Number.isNaN(start) || Number.isNaN(end) || end < start) return null;
  const days = Math.round((end - start) / 86_400_000) + 1;
  const periods = rentalType === "weekly" ? Math.ceil(days / 7) : rentalType === "monthly" ? Math.ceil(days / 30) : days;
  return { days, periods };
}

export const CONDITION_LABELS = Object.fromEntries(CONDITIONS.map((c) => [c.value, c.label])) as Record<Condition, string>;

// "12 Dec 2026"
export function formatDate(value: string | Date) {
  return new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

export function formatTaka(amount: number) {
  return `৳${amount.toLocaleString("en-US")}`;
}
