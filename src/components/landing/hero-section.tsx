"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BadgeCheck, Clock3, Layers, ShieldCheck, Sparkles, Star, Wallet, Zap } from "lucide-react";
import { AuthCard } from "@/components/landing/auth-card";
import { DashboardPreviewArt, GoldUnderline, RewardItemBadge } from "@/components/illustrations";
import { PARTNER_BRANDS } from "@/data/seed-data";

const HERO_BENEFITS = [
  { icon: Wallet, title: "Payout from $5.00", text: "Low threshold, no waiting weeks." },
  { icon: Layers, title: "Thousands of surveys", text: "Fresh matches every day." },
  { icon: ShieldCheck, title: "Fewer disqualifications", text: "AI matching before you start." },
  { icon: Zap, title: "Paid in under 30 min", text: "PayPal, Visa and gift cards." },
];

export function HeroSection() {
  return (
    <section className="pearl-hero-gradient relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="pp-dot-grid pp-fade-mask absolute inset-x-0 top-0 h-[760px] opacity-60" />
        <div className="absolute -top-48 left-1/2 h-[520px] w-[960px] -translate-x-1/2 rounded-full bg-[#1E1B4B]/[0.035] blur-3xl" />
        <div className="absolute top-36 -right-24 h-80 w-80 rounded-full bg-[#C5A059]/[0.1] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-4 pt-8 pb-16 sm:px-6 lg:pt-14">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E6E4DD] bg-white py-1 pr-3.5 pl-1 text-xs font-semibold text-[#4B5563] pp-shadow-soft">
              <span className="rounded-full bg-[#1E1B4B] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#E6D2A2]">
                New
              </span>
              Instant PayPal payouts in under 30 minutes
            </span>

            <h1 className="mt-6 font-outfit text-[40px] leading-[1.04] font-black tracking-tight text-[#111827] sm:text-[56px] lg:text-[62px]">
              Earn{" "}
              <span className="relative inline-block whitespace-nowrap text-[#1E1B4B]">
                real cash
                <GoldUnderline className="absolute -bottom-1.5 left-0 h-3 w-full" />
              </span>{" "}
              for sharing your opinion
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#4B5563]">
              Paid online surveys matched to your profile, with the payout and time shown before you start.
              Cash out to PayPal, Visa or 155+ gift cards.
            </p>

            <ul className="mt-8 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
              {HERO_BENEFITS.map(({ icon: Icon, title, text }) => (
                <li
                  key={title}
                  className="flex items-start gap-3 rounded-2xl border border-[#E6E4DD] bg-white p-4 pp-shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C5A059]/60"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F7F6F2] text-[#1E1B4B] ring-1 ring-[#E6E4DD]">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span>
                    <span className="block font-outfit text-sm font-bold text-[#111827]">{title}</span>
                    <span className="block text-xs text-[#4B5563]">{text}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex -space-x-2.5">
                {[1, 2, 3].map((n) => (
                  <Image
                    key={n}
                    src={`/images/avatar-${n}.svg`}
                    alt=""
                    width={36}
                    height={36}
                    className="h-9 w-9 rounded-full border-2 border-[#F7F6F2] bg-white"
                  />
                ))}
                <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#F7F6F2] bg-[#1E1B4B] font-tabular text-[9px] font-bold text-[#E6D2A2]">
                  120k+
                </span>
              </div>
              <div>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#C5A059] text-[#C5A059]" />
                  ))}
                </div>
                <p className="mt-0.5 text-xs text-[#4B5563]">
                  <span className="font-tabular font-bold text-[#111827]">4.8 / 5</span> from verified members
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <AuthCard />
          </motion.div>
        </div>

        {/* Product preview */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="relative mx-auto mt-16 max-w-[1080px] lg:mt-20"
        >
          <div className="rounded-[26px] border border-[#E6E4DD] bg-white p-2.5 pp-shadow-lift sm:p-3.5">
            <DashboardPreviewArt className="rounded-[18px]" title="rewardgrip.com member dashboard preview" />
          </div>

          <div className="animate-pp-float absolute top-[16%] -left-4 hidden items-center gap-3 rounded-2xl border border-[#E6E4DD] bg-white px-4 py-3 pp-shadow-lift md:flex lg:-left-10">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <BadgeCheck className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-outfit font-tabular text-sm font-bold text-[#111827]">+$3.29 credited</span>
              <span className="block text-xs text-[#4B5563]">Luxury Retail Study</span>
            </span>
          </div>

          <div className="animate-pp-float-slow absolute top-[48%] -right-4 hidden items-center gap-3 rounded-2xl border border-[#E6E4DD] bg-white px-4 py-3 pp-shadow-lift md:flex lg:-right-10">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF0FA] text-[#1E1B4B]">
              <Clock3 className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-outfit font-tabular text-sm font-bold text-[#111827]">Paid out in 12 min</span>
              <span className="block text-xs text-[#4B5563]">PayPal Instant Cash</span>
            </span>
          </div>

          <div className="absolute -bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-[#C5A059]/40 bg-[#FBF6EC] px-4 py-2 font-tabular text-xs font-bold text-[#7A5D24] pp-shadow-soft sm:flex">
            <Sparkles className="h-4 w-4 text-[#C5A059]" />
            Day 4 of 6 welcome streak · +10% boost active
          </div>
        </motion.div>

        {/* Partner marquee */}
        <div className="mt-20">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#6B7280]">
            Redeem with brands members love
          </p>
          <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
            <div className="animate-pearl-marquee items-center gap-12">
              {[...PARTNER_BRANDS, ...PARTNER_BRANDS].map((brand, idx) => (
                <div
                  key={`${brand.name}-${idx}`}
                  className="flex shrink-0 items-center gap-2.5 opacity-90 transition-opacity hover:opacity-100"
                >
                  <RewardItemBadge
                    provider={brand.name}
                    category={brand.category}
                    className="h-8 w-8"
                  />
                  <span className="font-outfit text-base font-bold text-[#111827]">{brand.name}</span>
                  <span className="text-xs text-[#6B7280]">{brand.tag}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
