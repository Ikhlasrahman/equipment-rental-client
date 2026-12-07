import type { Equipment } from "./equipment";

export type PaymentStatus = "unpaid" | "paid";
export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";

export type Booking = {
  _id: string;
  equipmentId: string;
  equipment: Pick<Equipment, "name" | "image" | "category" | "price" | "rentalType">;
  customer: { id: string; name: string; email: string };
  owner: { id: string; name: string; email?: string };
  startDate: string;
  endDate: string;
  days: number;
  periods: number;
  quantity: number;
  totalAmount: number;
  phone: string;
  address: string;
  notes: string;
  paymentStatus: PaymentStatus;
  bookingStatus: BookingStatus;
  transactionId?: string;
  createdAt: string;
};

export type Payment = {
  _id: string;
  transactionId: string;
  amount: number;
  currency: string;
  equipmentName: string;
  createdAt: string;
};

export type Favorite = { _id: string; equipmentId: string; createdAt: string; equipment: Equipment };
