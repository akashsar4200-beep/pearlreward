"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Award,
  Bell,
  Check,
  ChevronDown,
  ClipboardList,
  Copy,
  Flame,
  HelpCircle,
  Link2,
  LogOut,
  Megaphone,
  Menu,
  Settings,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { PearlPulseLogo } from "@/components/brand/logo";
import { EmptyArt, LevelArt } from "@/components/illustrations";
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
import { cn, formatCurrency } from "@/lib/utils";

const SIDEBAR_LINKS = [
  { href: "/dashboard", label: "Surveys", icon: ClipboardList },
  { href: "/cashout", label: "Cashout", icon: Wallet },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/help", label: "Help", icon: HelpCircle },
];

const PLAYTIME_OFFERS = [
  { name: "Zen Tile Studio", rewardCents: 85, requirement: "Play 3 minutes" },
  { name: "Solitaire Pearl", rewardCents: 120, requirement: "Reach Level 2" },
  { name: "Word Atelier", rewardCents: 160, requirement: "Complete 5 puzzles" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    profile,
    isAuthenticated,
    isLoading,
    isDemoMode,
    platformSettings,
    referrals,
    notifications,
    announcements,
    markAllNotificationsRead,
    claimReferralBonus,
    claimPlaytimeBonus,
    signOut,
    pushToast,
  } = useAppState();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [levelModalOpen, setLevelModalOpen] = useState(false);
  const [streakModalOpen, setStreakModalOpen] = useState(false);
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [gamesModalOpen, setGamesModalOpen] = useState(false);
  const [notifModalOpen, setNotifModalOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/#auth-card");
    }
  }, [isAuthenticated, isLoading, router]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(e.target as Node)
      ) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const bonusPerSurvey = (profile.level * 0.05).toFixed(2);
  const unclaimedReferrals = referrals.filter((r) => !r.claimed);
  const userNotifs = notifications.filter((n) => n.user_id === profile.id);
  const unreadNotifs = userNotifs.filter((n) => !n.is_read);
  const activeAnnouncement = announcements.find((a) => a.is_active);

  const effectiveInviteCode =
    profile.invite_code?.trim() ||
    (profile.id
      ? `RG${profile.id.replace(/[^a-zA-Z0-9]/g, "").toUpperCase().slice(0, 6)}`
      : "RGMEMBER");

  const referralLink =
    typeof window !== "undefined"
      ? `${window.location.origin}/?ref=${effectiveInviteCode}`
      : `https://rewardgrip.com/?ref=${effectiveInviteCode}`;

  const handleCopyInvite = async () => {
    try {
      await navigator.clipboard.writeText(effectiveInviteCode);
      setCopiedCode(true);
      pushToast({
        title: "Invite code copied",
        description: `Share ${effectiveInviteCode} for a 10% referral bonus.`,
        variant: "success",
      });
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      pushToast({ title: `Your code: ${effectiveInviteCode}` });
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopiedLink(true);
      pushToast({
        title: "Referral link copied",
        description: "Share your link with friends to earn referral bonuses.",
        variant: "success",
      });
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      pushToast({ title: referralLink });
    }
  };

  const handleLogout = async () => {
    setSidebarOpen(false);
    await signOut();
    router.push("/");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <header className="h-[71px] border-b border-[#E5E7EB]/80 bg-white">
          <div className="mx-auto flex h-[68px] max-w-[1360px] items-center justify-between px-4 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 animate-pulse rounded-xl bg-[#F1F5F9]" />
              <div className="h-8 w-28 animate-pulse rounded-xl bg-[#F1F5F9]" />
            </div>
            <div className="flex items-center gap-2">
              <div className="h-10 w-24 animate-pulse rounded-xl bg-[#F1F5F9]" />
              <div className="h-10 w-10 animate-pulse rounded-xl bg-[#F1F5F9]" />
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-[1360px] space-y-6 px-4 pt-6 sm:px-6">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="h-36 animate-pulse rounded-3xl bg-[#F1F5F9] lg:col-span-7" />
            <div className="h-36 animate-pulse rounded-3xl bg-[#F1F5F9] lg:col-span-5" />
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-56 animate-pulse rounded-3xl bg-[#F1F5F9]"
              />
            ))}
          </div>
        </main>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  if (isDemoMode && !platformSettings.demo_dashboard_enabled) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#C5A059]/40 bg-[#FBF6EC] text-[#1E1B4B]">
          <ShieldCheck className="h-8 w-8 text-[#C5A059]" />
        </span>
        <h1 className="mt-5 font-outfit text-3xl font-black text-[#111827]">
          Instant Demo Dashboard Disabled
        </h1>
        <p className="mt-2 max-w-md text-sm text-[#4B5563]">
          An administrator has turned off Instant Demo Dashboard access. Please
          sign in or create a registered account to continue.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button onClick={handleLogout}>Back to Sign In</Button>
          {profile.role === "admin" && (
            <Button asChild variant="outline">
              <Link href="/admin">Open Admin Panel</Link>
            </Button>
          )}
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-20 md:pb-8">
      {/* Sticky 71px Header */}
      <header className="sticky top-0 z-40 h-[71px] border-b border-[#E5E7EB]/80 bg-white/85 backdrop-blur-lg shadow-[0_1px_12px_-4px_rgba(17,24,39,0.06)]">
        <div className="mx-auto flex h-[68px] max-w-[1360px] items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6">
          {/* Left: Hamburger + Compact Logo + Level Pill + Streak Pill */}
          <div className="flex min-w-0 items-center gap-2 sm:gap-3.5">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#111827] transition-colors hover:border-[#C5A059] cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link href="/dashboard" aria-label="rewardgrip.com Dashboard">
              <PearlPulseLogo compact />
            </Link>

            {/* Clickable Level & XP Pill */}
            <button
              type="button"
              onClick={() => setLevelModalOpen(true)}
              className="flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-3 py-2 text-xs font-semibold text-[#111827] transition-transform duration-200 hover:scale-[1.03] hover:border-[#C5A059] cursor-pointer"
            >
              <Award className="h-4 w-4 text-[#C5A059]" />
              <span className="font-outfit font-bold">
                Level {profile.level}
              </span>
              <span className="hidden text-[#4B5563] lg:inline">
                ({profile.xp_points}%) +${bonusPerSurvey}
              </span>
            </button>

            {/* Clickable Welcome Streak Pill */}
            <button
              type="button"
              onClick={() => setStreakModalOpen(true)}
              className="hidden items-center gap-1.5 rounded-xl border border-[#C5A059]/40 bg-[#FBF6EC] px-3 py-2 text-xs font-bold text-[#8A6A28] transition-transform duration-200 hover:scale-[1.03] md:flex cursor-pointer"
            >
              <Flame className="h-3.5 w-3.5 text-[#C5A059]" />
              <span>Day {profile.streak_days}/6</span>
            </button>
          </div>

          {/* Right: Admin Button (RBAC) + Notifications + Invite + Balance Pill */}
          <div className="flex items-center gap-2">
            {profile.role === "admin" && (
              <Link
                href="/admin"
                className="hidden items-center gap-1.5 rounded-xl border border-[#C5A059]/60 bg-[#1E1B4B] px-3 py-2 text-xs font-bold text-[#E6D2A2] shadow-2xs transition-transform duration-200 hover:scale-[1.03] sm:inline-flex"
              >
                <ShieldCheck className="h-4 w-4 text-[#C5A059]" />
                Admin Panel
              </Link>
            )}

            <button
              type="button"
              onClick={() => {
                setNotifModalOpen(true);
                void markAllNotificationsRead();
              }}
              aria-label="Notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#111827] transition-colors hover:border-[#C5A059] cursor-pointer"
            >
              <Bell className="h-4 w-4 text-[#1E1B4B]" />
              {unreadNotifs.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#C5A059] text-[10px] font-bold text-[#111827]">
                  {unreadNotifs.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setInviteModalOpen(true)}
              className="hidden items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2 text-xs font-semibold text-[#1E1B4B] transition-colors hover:border-[#C5A059] md:inline-flex cursor-pointer"
            >
              <Users className="h-4 w-4 text-[#C5A059]" />
              Invite Friends
              {unclaimedReferrals.length > 0 && (
                <span className="ml-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#1E1B4B] text-[10px] text-[#C5A059]">
                  {unclaimedReferrals.length}
                </span>
              )}
            </button>

            <Link
              href="/cashout"
              className="flex h-[44px] shrink-0 items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-3 font-outfit text-base font-extrabold text-[#111827] shadow-2xs transition-transform duration-200 hover:scale-[1.03] hover:border-[#C5A059] sm:px-4"
            >
              <Wallet className="h-4 w-4 text-[#C5A059]" />
              <span>{formatCurrency(profile.balance_cents)}</span>
            </Link>

            {/* User Profile Dropdown Menu */}
            <div ref={profileMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setProfileMenuOpen((v) => !v)}
                aria-label="User profile menu"
                aria-expanded={profileMenuOpen}
                className="flex h-[44px] items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-2.5 text-sm font-semibold text-[#111827] transition-colors hover:border-[#C5A059] cursor-pointer"
              >
                <Image
                  src="/images/avatar-1.svg"
                  alt={profile.display_name}
                  width={28}
                  height={28}
                  className="h-7 w-7 rounded-full border border-[#E5E7EB] object-cover"
                />
                <ChevronDown className="h-3.5 w-3.5 text-[#4B5563]" />
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-60 rounded-2xl border border-[#E5E7EB] bg-white p-2 shadow-xl z-50">
                  <div className="border-b border-[#F3F4F6] px-3 py-2.5">
                    <p className="truncate font-outfit text-sm font-bold text-[#111827]">
                      {profile.display_name}
                    </p>
                    <p className="truncate text-xs text-[#4B5563]">
                      {profile.email}
                    </p>
                  </div>

                  <div className="py-1.5 space-y-0.5">
                    {profile.role === "admin" && (
                      <Link
                        href="/admin"
                        onClick={() => setProfileMenuOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl bg-[#1E1B4B] px-3 py-2 text-xs font-bold text-[#E6D2A2] transition-colors hover:bg-[#2E296E]"
                      >
                        <ShieldCheck className="h-4 w-4 text-[#C5A059]" />
                        Admin Panel
                      </Link>
                    )}

                    <Link
                      href="/settings"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#111827] hover:bg-[#F8FAFC]"
                    >
                      <Settings className="h-4 w-4 text-[#4B5563]" />
                      Account Settings
                    </Link>

                    <Link
                      href="/cashout"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#111827] hover:bg-[#F8FAFC]"
                    >
                      <Wallet className="h-4 w-4 text-[#4B5563]" />
                      Cashout & History
                    </Link>

                    <Link
                      href="/help"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#111827] hover:bg-[#F8FAFC]"
                    >
                      <HelpCircle className="h-4 w-4 text-[#4B5563]" />
                      Help & Support
                    </Link>
                  </div>

                  <div className="border-t border-[#F3F4F6] pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setProfileMenuOpen(false);
                        void handleLogout();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 cursor-pointer"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 3px Bottom Level Progress Bar */}
        <div className="h-[3px] w-full bg-[#E5E7EB]">
          <div
            className="h-full bg-[#C5A059] transition-all duration-500"
            style={{ width: `${Math.max(4, profile.xp_points)}%` }}
          />
        </div>
      </header>

      {/* Off-Canvas Left Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-50 bg-[#111827]/40 backdrop-blur-xs"
        />
      )}

      {/* Off-Canvas 300px Deep Indigo Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-50 flex h-full w-[300px] max-w-[85vw] flex-col justify-between bg-[#1E1B4B] p-7 text-white transition-all duration-300 ease-in-out",
          sidebarOpen
            ? "translate-x-0 shadow-2xl visible"
            : "-translate-x-full invisible shadow-none"
        )}
        aria-hidden={!sidebarOpen}
      >
        <div>
          <div className="flex items-center justify-between">
            <PearlPulseLogo dark />
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-white/70 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="mt-14 space-y-5">
            {SIDEBAR_LINKS.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    "flex items-center gap-3.5 rounded-xl px-3 py-2 font-outfit text-2xl font-semibold transition-colors",
                    active
                      ? "bg-white/10 text-white"
                      : "text-[#C4C2DB] hover:text-white"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-6 w-6",
                      active ? "text-[#C5A059]" : "text-[#C4C2DB]"
                    )}
                  />
                  {item.label}
                </Link>
              );
            })}

            <button
              type="button"
              onClick={() => {
                setSidebarOpen(false);
                setInviteModalOpen(true);
              }}
              className="flex w-full items-center gap-3.5 rounded-xl px-3 py-2 font-outfit text-2xl font-semibold text-[#C4C2DB] transition-colors hover:text-white cursor-pointer"
            >
              <Users className="h-6 w-6 text-[#C5A059]" />
              Invite
            </button>

            {profile.role === "admin" && (
              <Link
                href="/admin"
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-3.5 rounded-xl border border-[#C5A059]/40 bg-white/10 px-3 py-2.5 font-outfit text-xl font-bold text-[#E6D2A2] transition-colors hover:bg-white/15"
              >
                <ShieldCheck className="h-6 w-6 text-[#C5A059]" />
                Admin Panel
              </Link>
            )}
          </nav>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-3 rounded-xl border border-white/15 px-4 py-3 font-outfit text-lg font-semibold text-white transition-colors hover:bg-white/10 cursor-pointer"
        >
          <LogOut className="h-5 w-5 text-[#C5A059]" />
          Logout
        </button>
      </aside>

      {/* Main Page Content */}
      <main className="mx-auto max-w-[1360px] px-4 py-7 sm:px-6">
        {activeAnnouncement && (
          <div className="mb-5 flex items-center gap-3 rounded-2xl border border-[#C5A059]/45 bg-[#FBF6EC] px-4 py-3 text-sm text-[#111827] shadow-2xs">
            <Megaphone className="h-4 w-4 shrink-0 text-[#C5A059]" />
            <p className="font-medium">
              <span className="font-bold">{activeAnnouncement.title}:</span>{" "}
              <span className="text-[#4B5563]">{activeAnnouncement.message}</span>
            </p>
          </div>
        )}

        {profile.is_banned && (
          <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
            Account Suspended: {profile.ban_reason || "Earning and cashout features are currently disabled."}
          </div>
        )}

        {children}
      </main>

      {/* Mobile Bottom Tab Bar (5 tabs matching HeyPiggy) */}
      <footer className="fixed bottom-0 left-0 z-40 grid w-full grid-cols-5 border-t border-white/10 bg-[#1E1B4B] py-2.5 text-white md:hidden">
        <Link
          href="/dashboard"
          className={cn(
            "flex flex-col items-center gap-1 text-[11px]",
            pathname === "/dashboard"
              ? "font-bold text-[#C5A059]"
              : "font-medium text-[#C4C2DB]"
          )}
        >
          <ClipboardList className="h-5 w-5" />
          Surveys
        </Link>

        <button
          type="button"
          onClick={() => setInviteModalOpen(true)}
          className="relative flex flex-col items-center gap-1 text-[11px] font-medium text-[#C4C2DB] cursor-pointer"
        >
          <Users className="h-5 w-5" />
          Invite
          {unclaimedReferrals.length > 0 && (
            <span className="absolute top-0 right-4 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#C5A059] text-[9px] font-bold text-[#111827]">
              {unclaimedReferrals.length}
            </span>
          )}
        </button>

        <Link
          href="/cashout"
          className={cn(
            "flex flex-col items-center gap-1 text-[11px]",
            pathname === "/cashout"
              ? "font-bold text-[#C5A059]"
              : "font-medium text-[#C4C2DB]"
          )}
        >
          <Wallet className="h-5 w-5" />
          Cashout
        </Link>

        <Link
          href="/settings"
          className={cn(
            "flex flex-col items-center gap-1 text-[11px]",
            pathname === "/settings"
              ? "font-bold text-[#C5A059]"
              : "font-medium text-[#C4C2DB]"
          )}
        >
          <Settings className="h-5 w-5" />
          Settings
        </Link>

        <Link
          href="/help"
          className={cn(
            "flex flex-col items-center gap-1 text-[11px]",
            pathname === "/help"
              ? "font-bold text-[#C5A059]"
              : "font-medium text-[#C4C2DB]"
          )}
        >
          <HelpCircle className="h-5 w-5" />
          Help
        </Link>
      </footer>

      {/* Level Progress Modal */}
      <Dialog open={levelModalOpen} onOpenChange={setLevelModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Member Level {profile.level}</DialogTitle>
            <DialogDescription>
              Earn +25 XP per completed survey to unlock higher payout multipliers.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center justify-center rounded-2xl bg-[#1E1B4B] py-4">
              <LevelArt className="h-32 w-40" title={`Level ${profile.level} badge`} />
            </div>
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4 pp-shadow-soft">
              <div className="flex items-center justify-between text-sm font-semibold">
                <span>Progress to Level {profile.level + 1}</span>
                <span className="text-[#1E1B4B]">{profile.xp_points} / 100 XP</span>
              </div>
              <Progress value={profile.xp_points} className="mt-3 h-2.5" />
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-[#C5A059]/40 bg-[#FBF6EC] p-4">
              <div>
                <p className="text-xs font-semibold uppercase text-[#8A6A28]">
                  Current Level Perk
                </p>
                <p className="font-outfit text-lg font-bold text-[#111827]">
                  +${bonusPerSurvey} Bonus / Survey
                </p>
              </div>
              <Badge tone="gold">
                <Sparkles className="h-3.5 w-3.5" /> Active
              </Badge>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* 6-Day Welcome Bonus Streak Modal */}
      <Dialog open={streakModalOpen} onOpenChange={setStreakModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>6-Day Welcome Streak</DialogTitle>
            <DialogDescription>
              Complete at least one survey each day to fill your streak meter and unlock bonus cash.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Progress value={(profile.streak_days / 6) * 100} className="h-3" />
            <div className="grid grid-cols-6 gap-2">
              {[1, 2, 3, 4, 5, 6].map((day) => {
                const done = day <= profile.streak_days;
                return (
                  <div
                    key={day}
                    className={cn(
                      "flex flex-col items-center rounded-xl border p-2.5 text-center",
                      done
                        ? "border-[#C5A059] bg-[#FBF6EC] text-[#111827]"
                        : "border-[#E5E7EB] bg-white text-[#6B7280]"
                    )}
                  >
                    <span className="text-[11px] font-bold">D{day}</span>
                    {done ? (
                      <Check className="mt-1 h-4 w-4 text-[#C5A059]" />
                    ) : (
                      <span className="mt-1 h-4 w-4 rounded-full border border-dashed border-[#D1D5DB]" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Invite Friends Modal */}
      <Dialog open={inviteModalOpen} onOpenChange={setInviteModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Invite Friends & Earn 10%</DialogTitle>
            <DialogDescription>
              Share your code so friends receive a 10% boost on their first 10 surveys and you earn bonus commissions.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-4">
                <div>
                  <p className="text-xs font-semibold uppercase text-[#4B5563]">
                    Your Invite Code
                  </p>
                  <p className="font-outfit text-2xl font-black tracking-wider text-[#1E1B4B]">
                    {effectiveInviteCode}
                  </p>
                </div>
                <Button size="sm" variant="gold" onClick={handleCopyInvite}>
                  {copiedCode ? (
                    <>
                      <Check className="h-4 w-4" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" /> Copy Code
                    </>
                  )}
                </Button>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-3.5">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase text-[#4B5563]">
                    Your Referral Link
                  </p>
                  <p className="truncate font-mono text-xs font-medium text-[#1E1B4B]">
                    {referralLink}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  className="shrink-0"
                  onClick={handleCopyLink}
                >
                  {copiedLink ? (
                    <>
                      <Check className="h-4 w-4" /> Copied
                    </>
                  ) : (
                    <>
                      <Link2 className="h-4 w-4" /> Copy Link
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
                Invited Friends ({referrals.length})
              </p>
              {referrals.length === 0 ? (
                <div className="rounded-2xl border border-[#E5E7EB] bg-white py-5 text-center">
                  <EmptyArt variant="inbox" className="mx-auto h-24 w-32" />
                  <p className="mt-2 text-xs text-[#4B5563]">
                    Share your code above to invite friends and earn 10% commission.
                  </p>
                </div>
              ) : (
                referrals.map((ref) => (
                <div
                  key={ref.id}
                  className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-white px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#111827]">
                      {ref.referred_email}
                    </p>
                    <p className="text-xs text-[#4B5563]">
                      Commission: {formatCurrency(ref.bonus_cents)}
                    </p>
                  </div>
                  {ref.claimed ? (
                    <Badge tone="emerald">Claimed</Badge>
                  ) : (
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => claimReferralBonus(ref.id)}
                    >
                      Claim Revenue
                    </Button>
                  )}
                </div>
              ))
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Playtime Games Modal */}
      <Dialog open={gamesModalOpen} onOpenChange={setGamesModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Playtime Partner Games</DialogTitle>
            <DialogDescription>
              Try featured mobile games and collect instant bonus rewards.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            {PLAYTIME_OFFERS.map((offer) => (
              <div
                key={offer.name}
                className="flex items-center justify-between rounded-2xl border border-[#E5E7EB] bg-white p-4"
              >
                <div>
                  <p className="font-outfit font-bold text-[#111827]">
                    {offer.name}
                  </p>
                  <p className="text-xs text-[#4B5563]">{offer.requirement}</p>
                </div>
                <Button
                  size="sm"
                  variant="gold"
                  onClick={() => {
                    void claimPlaytimeBonus(offer.name, offer.rewardCents);
                    setGamesModalOpen(false);
                  }}
                >
                  +{formatCurrency(offer.rewardCents)}
                </Button>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* In-App Notification Center Modal */}
      <Dialog open={notifModalOpen} onOpenChange={setNotifModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Notification Center</DialogTitle>
            <DialogDescription>
              Payout updates, admin messages, and account alerts.
            </DialogDescription>
          </DialogHeader>
          {userNotifs.length === 0 ? (
            <p className="py-6 text-center text-sm text-[#4B5563]">
              You have no notifications yet.
            </p>
          ) : (
            <div className="space-y-2.5">
              {userNotifs.map((n) => (
                <div
                  key={n.id}
                  className="rounded-xl border border-[#E5E7EB] bg-white p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-outfit text-sm font-bold text-[#111827]">
                      {n.title}
                    </p>
                    <Badge tone={n.type === "warning" ? "neutral" : "gold"}>
                      {n.type}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                    {n.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
