"use client";

import { useMemo, useState } from "react";
import { History } from "lucide-react";
import {
  EmptyArt,
  RewardArt,
  RewardFanArt,
  RewardItemBadge,
  SuccessArt,
} from "@/components/illustrations";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input, Label } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { useAppState } from "@/context/app-state-context";
import { formatCurrency } from "@/lib/utils";
import type { PayoutRequest, Reward, RewardCategory } from "@/types/database";

type FilterCategory = "all" | RewardCategory;

const FILTERS: { key: FilterCategory; label: string }[] = [
  { key: "all", label: "All Rewards" },
  { key: "cash", label: "Cash" },
  { key: "gift_cards", label: "Gift Cards" },
  { key: "credit_card", label: "Credit Card" },
  { key: "donations", label: "Donations" },
];

export default function CashoutPage() {
  const { profile, rewards, payouts, completions, requestPayout } =
    useAppState();
  const [filter, setFilter] = useState<FilterCategory>("all");
  const [selectedReward, setSelectedReward] = useState<Reward | null>(null);
  const [denomination, setDenomination] = useState<number>(500);
  const [destEmail, setDestEmail] = useState(profile.email);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<PayoutRequest | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);

  const visibleRewards = useMemo(() => {
    const activeOnly = rewards.filter((r) => r.is_active);
    return filter === "all"
      ? activeOnly
      : activeOnly.filter((r) => r.category === filter);
  }, [filter, rewards]);

  const openRedeem = (reward: Reward) => {
    setSelectedReward(reward);
    setDenomination(reward.denominations_cents[0] ?? reward.min_cents);
    setDestEmail(profile.email);
    setErrorMsg(null);
  };

  const handleConfirmPayout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedReward) return;
    setErrorMsg(null);
    setSubmitting(true);
    const { payout, error } = await requestPayout(
      selectedReward,
      denomination,
      destEmail.trim() || profile.email
    );
    setSubmitting(false);
    if (error) {
      setErrorMsg(error);
      return;
    }
    setSelectedReward(null);
    if (payout) {
      setReceipt(payout);
    }
  };

  return (
    <div className="space-y-7">
      {/* Balance Summary Card */}
      <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#E5E7EB] bg-white p-7 shadow-sm sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C5A059]">
            Redeemable Balance
          </p>
          <h1 className="mt-1 font-outfit text-4xl font-black text-[#111827]">
            {formatCurrency(profile.balance_cents)}
          </h1>
          <p className="mt-1 text-sm text-[#4B5563]">
            Lifetime earned: {formatCurrency(profile.lifetime_earned_cents)} ·{" "}
            {completions.length} completed surveys
          </p>
        </div>

        <div className="flex items-center gap-5">
          <RewardFanArt
            className="hidden h-auto w-[190px] md:block"
            title="rewardgrip.com reward cards"
          />
          <Button variant="outline" onClick={() => setHistoryOpen(true)}>
            <History className="h-4 w-4 text-[#C5A059]" />
            Transaction History ({payouts.length})
          </Button>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            className={`rounded-full px-4 py-2 font-outfit text-sm font-semibold transition-all cursor-pointer ${
              filter === f.key
                ? "bg-[#1E1B4B] text-white shadow-xs"
                : "border border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#C5A059] hover:text-[#111827]"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Rewards Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleRewards.map((reward) => {
          const progressPct = Math.min(
            100,
            Math.round((profile.balance_cents / reward.min_cents) * 100)
          );
          const unlocked = profile.balance_cents >= reward.min_cents;

          return (
            <div
              key={reward.id}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white p-5 pp-shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C5A059]/70 hover:pp-shadow-lift"
            >
              <div>
                <div className="relative h-36 overflow-hidden rounded-2xl">
                  <RewardArt
                    category={reward.category}
                    color={reward.accent_color}
                    provider={reward.provider}
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex flex-col justify-between p-4 text-white">
                    <div className="flex items-center justify-between">
                      <RewardItemBadge
                        provider={reward.provider}
                        category={reward.category}
                        className="h-9 w-9"
                      />
                      <span className="rounded-full border border-white/20 bg-black/25 px-2.5 py-0.5 text-[10px] font-semibold backdrop-blur-md">
                        {reward.delivery_estimate}
                      </span>
                    </div>
                    <div className="max-w-[60%]">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[#F3E3BC]">
                        {reward.provider}
                      </p>
                      <p className="font-outfit text-base leading-tight font-bold">
                        {reward.name}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-[#4B5563]">
                  <span>Min {formatCurrency(reward.min_cents)}</span>
                  <Badge tone={unlocked ? "emerald" : "neutral"}>
                    {unlocked ? "Ready to Cashout" : `${progressPct}% to unlock`}
                  </Badge>
                </div>
                <Progress value={progressPct} className="mt-2 h-1.5" />
              </div>

              <Button
                className="mt-5 w-full"
                variant={unlocked ? "primary" : "outline"}
                onClick={() => openRedeem(reward)}
              >
                {unlocked ? "Cashout" : "View Options"}
              </Button>
            </div>
          );
        })}
      </div>

      {/* Redeem Modal (#redeem-modal) */}
      <Dialog
        open={Boolean(selectedReward)}
        onOpenChange={() => setSelectedReward(null)}
      >
        <DialogContent>
          {selectedReward && (
            <>
              <DialogHeader>
                <DialogTitle>Redeem {selectedReward.name}</DialogTitle>
                <DialogDescription>
                  Delivery estimate: {selectedReward.delivery_estimate}. Available
                  balance: {formatCurrency(profile.balance_cents)}.
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleConfirmPayout} className="space-y-4">
                <div>
                  <Label>Select Denomination</Label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedReward.denominations_cents.map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setDenomination(amt)}
                        className={`rounded-xl border px-4 py-2 font-outfit text-sm font-bold transition-all cursor-pointer ${
                          denomination === amt
                            ? "border-[#1E1B4B] bg-[#1E1B4B] text-white"
                            : "border-[#E5E7EB] bg-white text-[#111827] hover:border-[#C5A059]"
                        }`}
                      >
                        {formatCurrency(amt)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="payout-email">Recipient Email</Label>
                  <Input
                    id="payout-email"
                    type="email"
                    value={destEmail}
                    onChange={(e) => setDestEmail(e.target.value)}
                    required
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs font-semibold text-red-600">
                    {errorMsg}
                  </p>
                )}

                <div className="flex gap-3 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSelectedReward(null)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="gold"
                    disabled={submitting}
                    className="flex-1"
                  >
                    {submitting ? "Processing..." : "Confirm Cashout"}
                  </Button>
                </div>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Voucher Details / Receipt Modal (#voucher-details) */}
      <Dialog open={Boolean(receipt)} onOpenChange={() => setReceipt(null)}>
        <DialogContent>
          {receipt && (
            <div className="space-y-4 text-center">
              <SuccessArt className="mx-auto h-28 w-40" title="Payout delivered" />
              <DialogHeader>
                <DialogTitle>Payout Delivered!</DialogTitle>
                <DialogDescription>
                  {formatCurrency(receipt.amount_cents)} · {receipt.reward_name}
                </DialogDescription>
              </DialogHeader>
              <div className="rounded-2xl border border-[#C5A059]/40 bg-[#FBF6EC] p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8A6A28]">
                  Voucher / Reference Code
                </p>
                <p className="mt-1 font-mono text-lg font-bold text-[#111827]">
                  {receipt.voucher_code}
                </p>
              </div>
              <Button className="w-full" onClick={() => setReceipt(null)}>
                Done
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Transaction History Modal (#transaction-history-modal) */}
      <Dialog open={historyOpen} onOpenChange={setHistoryOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Transaction History</DialogTitle>
            <DialogDescription>
              Your recent cashouts and reward vouchers.
            </DialogDescription>
          </DialogHeader>
          {payouts.length === 0 ? (
            <div className="py-6 text-center">
              <EmptyArt
                variant="wallet"
                className="mx-auto mb-3 h-28 w-36"
                title="No payouts yet"
              />
              <p className="text-sm text-[#4B5563]">
                No payouts yet. Complete surveys to unlock your first cashout!
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {payouts.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-white p-3.5"
                >
                  <div>
                    <p className="font-outfit text-sm font-bold text-[#111827]">
                      {p.reward_name ?? "Reward"}
                    </p>
                    <p className="text-xs text-[#4B5563]">
                      {p.destination_email} · {p.voucher_code}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-outfit font-extrabold text-[#111827]">
                      {formatCurrency(p.amount_cents)}
                    </p>
                    <Badge tone="emerald">{p.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
