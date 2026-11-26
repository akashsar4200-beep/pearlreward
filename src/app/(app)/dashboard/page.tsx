"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Bell,
  Clock,
  Flame,
  ShieldAlert,
  Sparkles,
  Star,
  UserCheck,
  Zap,
} from "lucide-react";
import { CategoryIcon } from "@/components/app/category-icon";
import { SurveyModal } from "@/components/app/survey-modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { useAppState } from "@/context/app-state-context";
import { formatCurrency } from "@/lib/utils";
import type { Survey } from "@/types/database";

type SortMode = "best" | "fastest";

export default function DashboardPage() {
  const {
    profile,
    surveys,
    completions,
    loginLogs,
    updateProfileSettings,
    pushToast,
  } = useAppState();
  const [sortBy, setSortBy] = useState<SortMode>("best");
  const [activeSurvey, setActiveSurvey] = useState<Survey | null>(null);
  const [vpnWarningDismissed, setVpnWarningDismissed] = useState(false);

  const latestUserLog = useMemo(
    () => loginLogs.find((log) => log.user_id === profile.id),
    [loginLogs, profile.id]
  );

  const isVpnWarningTriggered =
    Boolean(profile.is_vpn_flagged) || latestUserLog?.status === "flagged";

  const showVpnWarningPopup = isVpnWarningTriggered && !vpnWarningDismissed;

  const isSecurityBlocked =
    profile.is_banned ||
    Boolean(profile.is_vpn_flagged) ||
    (profile.risk_score ?? 0) >= 75;

  const handleOpenSurvey = (survey: Survey) => {
    if (isSecurityBlocked) {
      pushToast({
        title: "Surveys Temporarily Restricted",
        description:
          "Disable VPN/Proxy routing or contact support to resolve your security flag.",
        variant: "error",
      });
      return;
    }
    setActiveSurvey(survey);
  };

  const completedIds = useMemo(
    () => new Set(completions.map((c) => c.survey_id)),
    [completions]
  );

  const availableSurveys = useMemo(() => {
    const remaining = surveys.filter((s) => !completedIds.has(s.id));
    const list = remaining.length > 0 ? remaining : surveys;
    return [...list].sort((a, b) =>
      sortBy === "fastest"
        ? a.loi_minutes - b.loi_minutes
        : b.match_score - a.match_score
    );
  }, [completedIds, sortBy, surveys]);

  const featuredSurvey =
    availableSurveys.find((s) => s.is_featured) ?? availableSurveys[0];

  return (
    <div className="space-y-7">
      {/* Gamification Overview Strip (#bonus-container equivalent) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-3xl border border-[#C5A059]/45 bg-[#FBF6EC] p-6 pp-shadow-soft lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#C5A059] shadow-2xs">
                <Flame className="h-5 w-5" />
              </span>
              <h2 className="font-outfit text-base font-bold text-[#111827]">
                Welcome Bonus Streak — Day {profile.streak_days} of 6
              </h2>
            </div>
            <Badge tone="gold">+10% Streak Boost</Badge>
          </div>
          <Progress
            value={(profile.streak_days / 6) * 100}
            className="mt-4 h-2.5 bg-white"
          />
          <p className="mt-2.5 text-xs text-[#4B5563]">
            Complete one survey today to unlock your next milestone toward a guaranteed bonus credit.
          </p>
        </div>

        {/* Featured High-Match Survey Slot (#featured-survey) */}
        {featuredSurvey && (
          <div className="flex items-center justify-between gap-4 rounded-3xl border border-[#E5E7EB] bg-white p-6 pp-shadow-soft lg:col-span-5">
            <div className="min-w-0">
              <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#9A7633]">
                <Sparkles className="h-3.5 w-3.5 text-[#C5A059]" /> Featured Match
              </span>
              <p className="mt-1 font-outfit text-lg font-extrabold text-[#111827] truncate">
                {featuredSurvey.title}
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#4B5563]">
                <span className="font-bold text-[#111827]">
                  {formatCurrency(featuredSurvey.payout_cents)}
                </span>
                <span>· {featuredSurvey.loi_minutes} Min ·</span>
                <Flame className="h-3.5 w-3.5 fill-[#C5A059]/30 text-[#C5A059]" />
                <span className="font-semibold text-[#111827]">
                  {featuredSurvey.match_score}
                </span>
              </p>
            </div>
            <Button
              variant="primary"
              size="sm"
              className="shrink-0 whitespace-nowrap"
              onClick={() => handleOpenSurvey(featuredSurvey)}
            >
              Take Now
            </Button>
          </div>
        )}
      </div>

      {/* Header Row: "Your Available Surveys" + Fastest / Best Sort Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-outfit text-[26px] font-bold text-[#111827]">
            Your Available Surveys
          </h1>
          <p className="text-sm text-[#4B5563]">
            {availableSurveys.length} curated opportunities ready for your opinion
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-[#E5E7EB] bg-white p-1 shadow-2xs">
          <button
            type="button"
            onClick={() => setSortBy("best")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 font-outfit text-sm font-semibold transition-all cursor-pointer ${
              sortBy === "best"
                ? "bg-[#1E1B4B] text-white shadow-xs"
                : "text-[#4B5563] hover:text-[#111827]"
            }`}
          >
            <Zap className="h-3.5 w-3.5" /> Best
          </button>
          <button
            type="button"
            onClick={() => setSortBy("fastest")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 font-outfit text-sm font-semibold transition-all cursor-pointer ${
              sortBy === "fastest"
                ? "bg-[#1E1B4B] text-white shadow-xs"
                : "text-[#4B5563] hover:text-[#111827]"
            }`}
          >
            <Clock className="h-3.5 w-3.5" /> Fastest
          </button>
        </div>
      </div>

      {/* Responsive Survey Grid — 6-Element Card Anatomy */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {availableSurveys.map((survey, idx) => (
          <motion.button
            key={survey.id}
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: idx * 0.03 }}
            onClick={() => handleOpenSurvey(survey)}
            className="group flex flex-col items-center rounded-3xl border border-[#E5E7EB] bg-white px-6 py-7 text-center pp-shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A059]/70 hover:pp-shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]/60 cursor-pointer"
          >
            <div className="mb-3.5 flex items-center gap-2">
              <CategoryIcon category={survey.category} className="h-8 w-8 rounded-lg" />
              <span className="line-clamp-1 rounded-full border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                {survey.category}
              </span>
            </div>

            {/* 1. Large Bold Payout */}
            <p className="font-outfit text-[32px] font-extrabold leading-none text-[#111827]">
              {formatCurrency(survey.payout_cents)}
            </p>

            {/* 2. Duration */}
            <p className="mt-2.5 flex items-center gap-1.5 text-sm font-medium text-[#4B5563]">
              <Clock className="h-4 w-4 text-[#C5A059]" />
              {survey.loi_minutes} Min
            </p>

            {/* 3. Accent Divider Bar */}
            <div className="my-3.5 h-[3px] w-12 rounded-full bg-[#C5A059] transition-all group-hover:w-16" />

            {/* 4. 5-Star Rating */}
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, starIdx) => (
                <Star
                  key={starIdx}
                  className="h-4 w-4 fill-[#C5A059] text-[#C5A059]"
                />
              ))}
            </div>

            {/* 5 & 6. Review Count + Popularity/Match Score */}
            <div className="mt-4 flex w-full items-center justify-between border-t border-[#F3F4F6] pt-3.5 text-sm">
              <span className="inline-flex items-center gap-1 text-[#4B5563]">
                <UserCheck className="h-4 w-4 text-[#6B7280]" />
                {survey.review_count}
              </span>
              <span className="inline-flex items-center gap-1 font-outfit font-extrabold text-[#111827]">
                <Flame className="h-4 w-4 fill-[#C5A059]/30 text-[#C5A059]" />
                {survey.match_score}
              </span>
            </div>
            <span className="mt-3 inline-flex h-5 items-center text-xs font-bold text-[#1E1B4B] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              Start survey →
            </span>
          </motion.button>
        ))}
      </div>

      {/* Push Notification Opt-in Banner */}
      {!profile.push_opt_in && (
        <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#E5E7EB] bg-white p-5 pp-shadow-soft sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E1B4B] text-[#C5A059]">
              <Bell className="h-5 w-5" />
            </span>
            <div>
              <p className="font-outfit font-bold text-[#111827]">
                Get Instant High-Payout Alerts
              </p>
              <p className="text-xs text-[#4B5563]">
                Receive a notification whenever a $3.00+ survey matches your profile.
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => updateProfileSettings({ push_opt_in: true })}
          >
            Enable Alerts
          </Button>
        </div>
      )}

      <SurveyModal
        survey={activeSurvey}
        onClose={() => setActiveSurvey(null)}
      />

      <Dialog
        open={showVpnWarningPopup}
        onOpenChange={(open) => {
          if (!open) setVpnWarningDismissed(true);
        }}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-200 bg-rose-50 text-rose-600">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <DialogTitle className="text-xl text-[#111827]">
              Security Notice
            </DialogTitle>
            <DialogDescription className="pt-1 text-base font-semibold text-rose-700">
              You are using a VPN or residential proxy
            </DialogDescription>
          </DialogHeader>
          <p className="text-sm text-[#4B5563]">
            Please disable any VPN, residential proxy, or anonymizer on your
            network to continue taking surveys and receiving payouts without
            interruption.
          </p>
          <div className="mt-4 flex justify-end">
            <Button
              variant="primary"
              onClick={() => setVpnWarningDismissed(true)}
            >
              I Understand
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
