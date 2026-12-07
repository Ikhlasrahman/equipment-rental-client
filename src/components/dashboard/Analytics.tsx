"use client";

import { useQuery } from "@tanstack/react-query";
import { BadgeDollarSign, CalendarCheck, CheckCircle2, Clock, Heart, Package, Users, Wallet } from "lucide-react";
import Link from "next/link";
import { ErrorBox, LoadingRows } from "@/components/dashboard/DataState";
import { ChartCard, StatCard } from "@/components/dashboard/StatCard";
import { DonutChart, MonthlyAreaChart, MonthlyBarChart } from "@/components/dashboard/charts";
import { Pill } from "@/components/shared/Pill";
import { apiFetch } from "@/lib/api";
import type { Booking, Favorite } from "@/lib/booking";
import { formatDate, formatTaka } from "@/lib/equipment";

type AdminData = {
  totalUsers: number;
  usersByRole: { role: string; count: number }[];
  totalEquipment: number;
  pendingApprovals: number;
  totalBookings: number;
  completedRentals: number;
  totalRevenue: number;
  monthly: { month: string; bookings: number; revenue: number }[];
  equipmentByCategory: { category: string; count: number }[];
};

type OwnerData = {
  totalEquipment: number;
  approvedEquipment: number;
  pendingEquipment: number;
  totalBookings: number;
  completedRentals: number;
  totalEarnings: number;
  monthly: { month: string; rentals: number; earnings: number }[];
};

const grid = "grid gap-4 sm:grid-cols-2 xl:grid-cols-3";

export function AdminAnalytics() {
  const { data, isPending, error } = useQuery({
    queryKey: ["analytics", "admin"],
    queryFn: () => apiFetch<AdminData>("/admin/analytics"),
  });
  if (isPending) return <LoadingRows />;
  if (error) return <ErrorBox message={error.message} />;

  return (
    <div className="space-y-6">
      <div className={grid}>
        <StatCard label="Total users" value={data.totalUsers} icon={Users} />
        <StatCard label="Total equipment" value={data.totalEquipment} icon={Package} />
        <StatCard label="Paid bookings" value={data.totalBookings} icon={CalendarCheck} />
        <StatCard
          label="Pending approvals"
          value={data.pendingApprovals}
          icon={Clock}
          hint={data.pendingApprovals ? "Review them in All Equipment" : "All caught up"}
        />
        <StatCard label="Completed rentals" value={data.completedRentals} icon={CheckCircle2} />
        <StatCard label="Total revenue" value={formatTaka(data.totalRevenue)} icon={BadgeDollarSign} />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <ChartCard title="Monthly bookings">
          <MonthlyBarChart data={data.monthly} dataKey="bookings" label="Bookings" />
        </ChartCard>
        <ChartCard title="Monthly revenue">
          <MonthlyAreaChart data={data.monthly} dataKey="revenue" label="Revenue" money />
        </ChartCard>
        <ChartCard title="Users by role">
          <DonutChart data={data.usersByRole} nameKey="role" valueKey="count" />
        </ChartCard>
        <ChartCard title="Equipment by category">
          <DonutChart data={data.equipmentByCategory} nameKey="category" valueKey="count" />
        </ChartCard>
      </div>
    </div>
  );
}

export function OwnerAnalytics() {
  const { data, isPending, error } = useQuery({
    queryKey: ["analytics", "owner"],
    queryFn: () => apiFetch<OwnerData>("/owner/analytics"),
  });
  if (isPending) return <LoadingRows />;
  if (error) return <ErrorBox message={error.message} />;

  return (
    <div className="space-y-6">
      <div className={grid}>
        <StatCard
          label="Listed equipment"
          value={data.totalEquipment}
          icon={Package}
          hint={`${data.approvedEquipment} approved · ${data.pendingEquipment} pending`}
        />
        <StatCard label="Paid bookings" value={data.totalBookings} icon={CalendarCheck} />
        <StatCard label="Completed rentals" value={data.completedRentals} icon={CheckCircle2} />
        <StatCard label="Total earnings" value={formatTaka(data.totalEarnings)} icon={Wallet} />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <ChartCard title="Monthly earnings">
          <MonthlyBarChart data={data.monthly} dataKey="earnings" label="Earnings" money />
        </ChartCard>
        <ChartCard title="Monthly rentals">
          <MonthlyAreaChart data={data.monthly} dataKey="rentals" label="Rentals" />
        </ChartCard>
      </div>
    </div>
  );
}

export function CustomerOverview() {
  const bookings = useQuery({ queryKey: ["bookings", "customer"], queryFn: () => apiFetch<Booking[]>("/bookings/mine") });
  const favorites = useQuery({ queryKey: ["favorites", "list"], queryFn: () => apiFetch<Favorite[]>("/favorites") });
  if (bookings.isPending || favorites.isPending) return <LoadingRows />;
  if (bookings.error) return <ErrorBox message={bookings.error.message} />;

  const list = bookings.data;
  const paid = list.filter((b) => b.paymentStatus === "paid");
  const active = list.filter((b) => b.bookingStatus === "confirmed").length;
  const spent = paid.reduce((sum, b) => sum + b.totalAmount, 0);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total rentals" value={paid.length} icon={CalendarCheck} />
        <StatCard label="Active rentals" value={active} icon={Clock} />
        <StatCard label="Total spent" value={formatTaka(spent)} icon={Wallet} />
        <StatCard label="Favorites" value={favorites.data?.length ?? 0} icon={Heart} />
      </div>
      <section className="rounded-3xl bg-white p-6 ring-1 ring-primary/10">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl">Recent rentals</h2>
          <Link href="/dashboard/customer/rentals" className="text-sm font-semibold text-primary hover:underline">
            See all
          </Link>
        </div>
        {list.length === 0 ? (
          <p className="mt-4 text-muted-foreground">
            No rentals yet.{" "}
            <Link href="/equipment" className="font-semibold text-primary hover:underline">
              Find equipment
            </Link>
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-primary/10">
            {list.slice(0, 5).map((b) => (
              <li key={b._id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div>
                  <p className="font-semibold">{b.equipment.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatDate(b.startDate)} – {formatDate(b.endDate)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{formatTaka(b.totalAmount)}</span>
                  <Pill status={b.bookingStatus} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
