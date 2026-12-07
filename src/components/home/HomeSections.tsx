import {
  BadgeCheck,
  CalendarRange,
  CreditCard,
  HandCoins,
  PackageCheck,
  Search,
  Star,
  Users,
  Wrench,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { EquipmentCard } from "@/components/equipment/EquipmentCard";
import { Reveal, Stagger, StaggerItem } from "@/components/home/Motion";
import { SectionHeading } from "@/components/home/SectionHeading";
import { Button } from "@/components/ui/button";
import type { Equipment } from "@/lib/equipment";

const section = "mx-auto w-full max-w-[1180px] px-6 py-20 md:py-24";

// ---------- Featured equipment ----------
export function FeaturedEquipment({ items }: { items: Equipment[] }) {
  return (
    <section className={section}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Featured"
          title="Fresh on"
          accent="RentNest"
          text="The newest approved equipment from verified owners. Log in to see full details and book."
        />
        <Reveal>
          <Button asChild variant="outline" className="h-12 rounded-full bg-white px-6">
            <Link href="/equipment">View all equipment</Link>
          </Button>
        </Reveal>
      </div>
      {items.length === 0 ? (
        <p className="mt-10 rounded-3xl bg-white/70 p-10 text-center text-muted-foreground">
          New equipment is on its way. Check back soon!
        </p>
      ) : (
        <Stagger className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <StaggerItem key={item._id} className="h-full">
              <EquipmentCard item={item} />
            </StaggerItem>
          ))}
        </Stagger>
      )}
    </section>
  );
}

// ---------- Categories ----------
const CATEGORY_IMAGES: Record<string, string> = {
  "Construction Equipment": "photo-1504307651254-35680f356dfd",
  "Photography Equipment": "photo-1502920917128-1aa500764cbd",
  "Vehicles & Transportation": "photo-1492144534655-ae79c964c9d7",
  "Agriculture Equipment": "photo-1574943320219-553eb213f72d",
  Electronics: "photo-1517245386807-bb43f82c33c4",
  "Event Equipment": "photo-1464366400600-7168b8af9bc3",
};

export function Categories({ categories }: { categories: { name: string; count: number }[] }) {
  return (
    <section className="bg-white/60">
      <div className={section}>
        <SectionHeading
          center
          eyebrow="Categories"
          title="Whatever the job,"
          accent="we have the kit"
          text="From a weekend wedding to a month-long build, start with the right category."
        />
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <StaggerItem key={category.name}>
              <Link
                href={`/equipment?category=${encodeURIComponent(category.name)}`}
                className="group relative block aspect-[16/10] overflow-hidden rounded-3xl shadow-[0_24px_60px_rgba(79,91,219,.12)] focus-visible:ring-4 focus-visible:ring-primary/40 focus-visible:outline-none"
              >
                <Image
                  src={`https://images.unsplash.com/${CATEGORY_IMAGES[category.name]}?w=800&q=75`}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#20283F]/85 via-[#20283F]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <h3 className="font-display text-2xl">{category.name}</h3>
                  <p className="mt-1 text-sm text-white/85">
                    {category.count} listing{category.count === 1 ? "" : "s"} available
                  </p>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

// ---------- How it works (extra section 1) ----------
const STEPS = [
  { icon: Search, title: "Find your gear", text: "Search by name or location, then filter by category, price, rental period and availability." },
  { icon: CalendarRange, title: "Pick your dates", text: "Choose start and end dates and the quantity. We check availability and show the total instantly." },
  { icon: CreditCard, title: "Pay securely", text: "Complete payment on Stripe Checkout. Your booking is confirmed the moment payment succeeds." },
  { icon: PackageCheck, title: "Get it delivered", text: "The owner sees your booking with your contact details and delivers to your address." },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className={`${section} scroll-mt-24`}>
      <SectionHeading center eyebrow="How it works" title="Booked in" accent="four steps" />
      <Stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, i) => (
          <StaggerItem key={step.title} className="h-full">
            <div className="flex h-full flex-col rounded-3xl bg-white p-7 ring-1 ring-primary/10">
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-2xl bg-accent text-primary">
                  <step.icon className="size-6" aria-hidden="true" />
                </span>
                <span className="font-display text-4xl text-primary/25">0{i + 1}</span>
              </div>
              <h3 className="mt-6 font-display text-2xl">{step.title}</h3>
              <p className="mt-2 text-muted-foreground">{step.text}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

// ---------- Why choose us ----------
const BENEFITS = [
  { icon: HandCoins, title: "Affordable prices", text: "Rent for a fraction of the buying price, with daily, weekly and monthly rates." },
  { icon: BadgeCheck, title: "Verified owners", text: "Every listing is reviewed by our admin team before customers can see it." },
  { icon: CalendarRange, title: "Flexible periods", text: "Book a single day or a whole season. Weekly and monthly rates save more." },
  { icon: CreditCard, title: "Secure payments", text: "Payments run through Stripe, and every transaction is recorded for you." },
];

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute top-10 right-0 size-[480px] rounded-full bg-[radial-gradient(closest-side,rgba(142,216,210,.45),transparent)] blur-3xl" />
      <div className={`${section} relative grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]`}>
        <div>
          <SectionHeading
            eyebrow="Why RentNest"
            title="Renting made"
            accent="simple and safe"
            text="We built RentNest so small businesses, photographers, farmers and event planners can get professional equipment without buying it."
          />
          <Reveal delay={0.1}>
            <Button asChild size="lg" className="mt-8 h-[54px] rounded-full px-8 font-bold">
              <Link href="/equipment">Start browsing</Link>
            </Button>
          </Reveal>
        </div>
        <Stagger className="grid gap-5 sm:grid-cols-2">
          {BENEFITS.map((benefit) => (
            <StaggerItem key={benefit.title} className="h-full">
              <div className="h-full rounded-3xl bg-white p-7 ring-1 ring-primary/10">
                <benefit.icon className="size-8 text-primary" aria-hidden="true" />
                <h3 className="mt-4 font-display text-2xl">{benefit.title}</h3>
                <p className="mt-2 text-muted-foreground">{benefit.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

// ---------- Platform in numbers (extra section 2) ----------
export function PlatformStats({ stats }: { stats: { equipment: number; owners: number; customers: number; rentals: number } }) {
  const items = [
    { icon: Wrench, label: "Approved listings", value: stats.equipment },
    { icon: BadgeCheck, label: "Trusted owners", value: stats.owners },
    { icon: Users, label: "Happy customers", value: stats.customers },
    { icon: PackageCheck, label: "Paid rentals", value: stats.rentals },
  ];
  return (
    <section className="mx-auto w-full max-w-[1180px] px-6">
      <Reveal className="grid gap-6 rounded-[32px] bg-primary px-8 py-12 text-primary-foreground shadow-[0_36px_90px_rgba(79,91,219,.35)] sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-4">
            <span className="grid size-14 place-items-center rounded-2xl bg-white/15">
              <item.icon className="size-7" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-4xl">{item.value.toLocaleString()}</p>
              <p className="text-sm text-primary-foreground/80">{item.label}</p>
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

// ---------- Customer reviews ----------
const REVIEWS = [
  { name: "Tanvir Ahmed", role: "Site engineer, Dhaka", rating: 5, text: "Rented a concrete mixer and scaffolding for two weeks. Delivery was on time and the weekly rate saved us a lot." },
  { name: "Nusrat Jahan", role: "Wedding photographer", rating: 5, text: "I rent a second camera body and lenses for big weddings. Booking takes two minutes and the gear is always clean." },
  { name: "Rakib Hasan", role: "Farmer, Rajshahi", rating: 4, text: "Got a power tiller for the planting season. Much cheaper than buying, and the owner explained everything." },
  { name: "Sadia Islam", role: "Event planner, Chattogram", rating: 5, text: "Tents, lights and a sound system for a corporate event, all from one place. Paying online made it easy." },
];

export function Reviews() {
  return (
    <section className={section}>
      <SectionHeading center eyebrow="Reviews" title="Loved by" accent="our renters" />
      <Stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {REVIEWS.map((review) => (
          <StaggerItem key={review.name} className="h-full">
            <figure className="flex h-full flex-col rounded-3xl bg-white p-7 ring-1 ring-primary/10">
              <div className="flex gap-1 text-amber-500" aria-label={`Rated ${review.rating} out of 5`}>
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className={i < review.rating ? "size-4 fill-current" : "size-4 text-muted-foreground/30"} aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-muted-foreground">“{review.text}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-accent font-display text-xl text-primary">
                  {review.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-semibold">{review.name}</span>
                  <span className="block text-sm text-muted-foreground">{review.role}</span>
                </span>
              </figcaption>
            </figure>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

// ---------- Owner call to action ----------
export function OwnerCta() {
  return (
    <section className="mx-auto w-full max-w-[1180px] px-6 pb-8">
      <Reveal className="relative overflow-hidden rounded-[32px] bg-white p-10 text-center shadow-[0_36px_90px_rgba(79,91,219,.14)] md:p-16">
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[560px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(142,216,210,.6),transparent)] blur-3xl" />
        <h2 className="relative font-display text-4xl md:text-5xl">
          Own equipment that sits <em className="text-primary">idle?</em>
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
          List it on RentNest and earn from every day it would otherwise gather dust. You set the price and the terms.
        </p>
        <Button asChild size="lg" className="relative mt-8 h-[56px] rounded-full px-8 text-[17px] font-bold shadow-[0_14px_40px_rgba(79,91,219,.35)]">
          <Link href="/register">Become an owner</Link>
        </Button>
      </Reveal>
    </section>
  );
}
