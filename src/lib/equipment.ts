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
