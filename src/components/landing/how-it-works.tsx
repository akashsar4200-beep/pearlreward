"use client";

import { ArrowRight } from "lucide-react";
import { StepPayoutArt, StepSignupArt, StepSurveyArt } from "@/components/illustrations";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const STEPS = [
  {
    n: "01",
    title: "Create your free account",
    text: "Sign up with email or a social account in seconds. No long onboarding forms.",
    Art: StepSignupArt,
  },
  {
    n: "02",
    title: "Take matched surveys",
    text: "Pick surveys with the payout, time and rating shown upfront, matched to your profile.",
    Art: StepSurveyArt,
  },
  {
    n: "03",
    title: "Cash out in minutes",
    text: "Withdraw to PayPal, a Virtual Visa or 155+ gift cards, usually in under 30 minutes.",
    Art: StepPayoutArt,
  },
];

export function HowItWorksSection() {
  const scrollToAuth = () => {
    document.getElementById("auth-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section id="how-it-works" className="mx-auto max-w-[1200px] scroll-mt-24 px-4 py-24 sm:px-6">
      <Reveal>
        <SectionHeading
          eyebrow="How it works"
          title="From sign-up to payout in three steps"
          subtitle="No points maze and no fine print. You always see what a survey pays before you start."
        />
      </Reveal>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {STEPS.map(({ n, title, text, Art }, idx) => (
          <Reveal key={n} delay={idx * 0.08}>
            <article className="group h-full rounded-3xl border border-[#E5E7EB] bg-white p-3 pp-shadow-soft transition-all duration-300 hover:-translate-y-1 hover:pp-shadow-lift">
              <div className="overflow-hidden rounded-2xl border border-[#EEF0F4]">
                <Art className="transition-transform duration-500 group-hover:scale-[1.03]" title={title} />
              </div>
              <div className="px-3 pt-5 pb-4">
                <span className="inline-flex items-center rounded-full bg-[#1E1B4B] px-2.5 py-0.5 font-outfit text-[11px] font-bold tracking-wider text-[#E6D2A2]">
                  STEP {n}
                </span>
                <h3 className="mt-3 font-outfit text-xl font-bold text-[#111827]">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">{text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Button size="lg" onClick={scrollToAuth} className="px-8 font-outfit font-bold">
          Start earning now <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </section>
  );
}
