"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ShieldCheck, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const ease = [0.22, 1, 0.36, 1] as const;

export function Banner({ equipmentCount }: { equipmentCount: number }) {
  const reduce = useReducedMotion();
  const enter = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay, ease } };

  return (
    <section className="relative overflow-hidden">
      {/* Halation bloom: soft mint and periwinkle light behind the hero */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 -right-40 size-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(142,216,210,.55),transparent)] blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute top-40 -left-52 size-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(184,194,255,.55),transparent)] blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-[1180px] items-center gap-12 px-6 pt-16 pb-20 lg:grid-cols-[1.05fr_1fr] lg:pt-24">
        <div>
          <motion.p {...enter(0)} className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-primary shadow-[0_10px_30px_rgba(79,91,219,.12)]">
            <ShieldCheck className="size-4" aria-hidden="true" /> Every listing checked by our team
          </motion.p>
          <motion.h1 {...enter(0.1)} className="mt-6 font-display text-5xl leading-[1.05] md:text-7xl">
            Rent the right gear, <em className="text-primary">right when</em> you need it
          </motion.h1>
          <motion.p {...enter(0.2)} className="mt-6 max-w-xl text-lg text-muted-foreground md:text-xl">
            RentNest connects you with verified owners of construction tools, cameras, vehicles, farm machines and
            event kit across Bangladesh. Book by the day, week or month and pay securely online.
          </motion.p>
          <motion.div {...enter(0.3)} className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-[56px] rounded-full px-8 text-[17px] font-bold shadow-[0_14px_40px_rgba(79,91,219,.35)]">
              <Link href="/equipment">
                Browse equipment <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-[56px] rounded-full bg-white/70 px-8 text-[17px]">
              <Link href="/register">List your equipment</Link>
            </Button>
          </motion.div>
          <motion.dl {...enter(0.4)} className="mt-10 flex flex-wrap gap-8">
            <div>
              <dt className="text-sm text-muted-foreground">Listings live</dt>
              <dd className="font-display text-3xl">{equipmentCount}+</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Categories</dt>
              <dd className="font-display text-3xl">6</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Payment</dt>
              <dd className="font-display text-3xl">Stripe</dd>
            </div>
          </motion.dl>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] shadow-[0_40px_100px_rgba(79,91,219,.25)] sm:aspect-[5/5]">
            <Image
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80"
              alt="Engineers working on a construction site with rented equipment"
              fill
              priority
              sizes="(min-width: 1024px) 540px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#20283F]/35 via-transparent to-transparent" />
          </div>
          {/* The one glass panel of this view */}
          <motion.div
            animate={reduce ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 left-4 rounded-3xl bg-white/80 p-5 shadow-[0_24px_60px_rgba(79,91,219,.22)] backdrop-blur-[18px] sm:-left-8"
          >
            <div className="flex items-center gap-1 text-amber-500" aria-label="Rated 4.9 out of 5">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} className="size-4 fill-current" aria-hidden="true" />
              ))}
            </div>
            <p className="mt-2 font-semibold">4.9 average rating</p>
            <p className="text-sm text-muted-foreground">from customers across Bangladesh</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
