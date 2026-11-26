"use client";

import { cn } from "@/lib/utils";

interface LogoProps {
  compact?: boolean;
  dark?: boolean;
  className?: string;
}

export function PearlPulseLogo({
  compact = false,
  dark = false,
  className,
}: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E1B4B] shadow-sm ring-1 ring-[#C5A059]/40">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="12"
            cy="12"
            r="8.5"
            stroke="#C5A059"
            strokeWidth="1.75"
          />
          <circle cx="12" cy="12" r="4" fill="#FFFFFF" />
          <circle cx="13.5" cy="10.5" r="1.2" fill="#C5A059" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-outfit text-xl font-extrabold tracking-tight",
              dark ? "text-white" : "text-[#111827]"
            )}
          >
            rewardgrip<span className="text-[#C5A059]">.com</span>
          </span>
          <span
            className={cn(
              "hidden text-[10px] font-semibold uppercase tracking-[0.18em] sm:block",
              dark ? "text-[#E5E7EB]/70" : "text-[#4B5563]"
            )}
          >
            Rewards Studio
          </span>
        </span>
      )}
    </span>
  );
}
