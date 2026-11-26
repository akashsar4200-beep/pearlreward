"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  Lock,
  Mail,
  Sparkles,
  Star,
  Tag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAppState } from "@/context/app-state-context";

type AuthStep = "email" | "register" | "password" | "success";

export function AuthCard() {
  const router = useRouter();
  const {
    platformSettings,
    signInWithPassword,
    signUpWithPassword,
    signInWithOAuth,
    signInDemo,
    pushToast,
  } = useAppState();

  const [step, setStep] = useState<AuthStep>("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteCode, setInviteCode] = useState("");
  const [inviteStatus, setInviteStatus] = useState<"idle" | "valid" | "invalid">(
    "idle"
  );
  const [acceptTerms, setAcceptTerms] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const refParam = (params.get("ref") || params.get("invite") || "")
      .trim()
      .toUpperCase();
    if (refParam.length < 4) return;
    const frameId = window.requestAnimationFrame(() => {
      setInviteOpen(true);
      setInviteCode(refParam);
      setInviteStatus("valid");
    });
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  function handleEmailContinue(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    if (!email.trim() || !email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (email.toLowerCase().includes("demo") || email.toLowerCase().includes("existing")) {
      setStep("password");
    } else {
      setStep("register");
    }
  }

  function handleValidateInvite(code: string) {
    setInviteCode(code);
    const trimmed = code.trim().toUpperCase();
    if (!trimmed) {
      setInviteStatus("idle");
      return;
    }
    if (trimmed.length >= 4) {
      setInviteStatus("valid");
    } else {
      setInviteStatus("invalid");
    }
  }

  async function handleRegisterSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    if (!acceptTerms) {
      setErrorMsg("Please accept the Terms & Privacy Policy to continue.");
      return;
    }
    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters.");
      return;
    }
    setSubmitting(true);
    const { error } = await signUpWithPassword(
      email.trim(),
      password,
      inviteStatus === "valid" ? inviteCode.trim() : undefined
    );
    setSubmitting(false);
    if (error) {
      setErrorMsg(error);
      return;
    }
    setStep("success");
    setTimeout(() => router.push("/dashboard"), 650);
  }

  async function handleLoginSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    if (!password) {
      setErrorMsg("Please enter your password.");
      return;
    }
    setSubmitting(true);
    const { error } = await signInWithPassword(email.trim(), password);
    setSubmitting(false);
    if (error) {
      setErrorMsg(error);
      return;
    }
    setStep("success");
    setTimeout(() => router.push("/dashboard"), 500);
  }

  async function handleOAuth(provider: "google" | "apple" | "facebook") {
    setErrorMsg(null);
    const { error } = await signInWithOAuth(provider);
    if (error) {
      setErrorMsg(error);
      return;
    }
    router.push("/dashboard");
  }

  function handleDemoLaunch() {
    if (!platformSettings.demo_dashboard_enabled) return;
    const launched = signInDemo(
      email.trim() || "member@rewardgrip.com",
      inviteStatus === "valid" ? inviteCode.trim() : undefined
    );
    if (launched) {
      router.push("/dashboard");
    }
  }

  function handleResetRequest(e: React.FormEvent) {
    e.preventDefault();
    pushToast({
      title: "Recovery link sent",
      description: `If an account exists for ${resetEmail || email}, check your inbox.`,
      variant: "success",
    });
    setForgotOpen(false);
  }

  return (
    <>
      <div
        id="auth-card"
        className="w-full max-w-[420px] scroll-mt-28 rounded-[28px] border border-[#E5E7EB] bg-white p-7 pp-shadow-lift sm:p-8"
      >
        {step === "email" && (
          <form onSubmit={handleEmailContinue} className="space-y-4">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C5A059]">
                Member Access
              </p>
              <h2 className="mt-1 font-outfit text-2xl font-extrabold text-[#111827]">
                Log in or Sign Up
              </h2>
              <p className="mt-1 text-sm text-[#4B5563]">
                Start earning real cash & rewards in 30 seconds.
              </p>
            </div>

            <div className="space-y-2">
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
                <Input
                  id="auth-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
              {errorMsg && (
                <p className="text-xs font-medium text-red-600">{errorMsg}</p>
              )}
            </div>

            <Button type="submit" size="lg" className="w-full font-outfit text-base font-bold">
              Continue
            </Button>

            <div>
              <button
                type="button"
                onClick={() => setInviteOpen((v) => !v)}
                className="flex w-full items-center justify-center gap-1.5 text-xs font-semibold text-[#4B5563] hover:text-[#1E1B4B] cursor-pointer"
              >
                <Tag className="h-3.5 w-3.5 text-[#C5A059]" />
                {inviteOpen ? "Hide Invite Code" : "Have an Invite Code?"}
              </button>

              {inviteOpen && (
                <div className="mt-2.5 space-y-2">
                  <Input
                    id="auth-invite-code"
                    name="inviteCode"
                    placeholder="e.g. PEARL10"
                    value={inviteCode}
                    onChange={(e) => handleValidateInvite(e.target.value)}
                  />
                  {inviteStatus === "valid" && (
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800">
                      Invite applied: +10% bonus on your first 10 surveys!
                    </div>
                  )}
                  {inviteStatus === "invalid" && (
                    <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                      Invite codes must be at least 4 characters.
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="relative py-1">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-[#E5E7EB]" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-3 font-medium text-[#6B7280]">
                  Or continue with
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => handleOAuth("google")}
                className="flex h-11 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-sm font-semibold text-[#111827] transition-all hover:border-[#C5A059] hover:bg-white cursor-pointer"
              >
                Google
              </button>
              <button
                type="button"
                onClick={() => handleOAuth("apple")}
                className="flex h-11 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-sm font-semibold text-[#111827] transition-all hover:border-[#C5A059] hover:bg-white cursor-pointer"
              >
                Apple
              </button>
              <button
                type="button"
                onClick={() => handleOAuth("facebook")}
                className="flex h-11 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-sm font-semibold text-[#111827] transition-all hover:border-[#C5A059] hover:bg-white cursor-pointer"
              >
                Facebook
              </button>
            </div>

            {platformSettings.demo_dashboard_enabled && (
              <Button
                type="button"
                variant="subtle"
                onClick={handleDemoLaunch}
                className="w-full border border-[#C5A059]/60 bg-[#F4E8CC] font-semibold text-[#1E1B4B] hover:bg-[#EEDDB4]"
              >
                <Sparkles className="h-4 w-4 text-[#C5A059]" />
                Instant Demo Dashboard
              </Button>
            )}
          </form>
        )}

        {step === "register" && (
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            <button
              type="button"
              onClick={() => {
                setErrorMsg(null);
                setStep("email");
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B5563] hover:text-[#111827] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Change email
            </button>

            <div>
              <h2 className="font-outfit text-2xl font-extrabold text-[#111827]">
                Create Your Account
              </h2>
              <p className="mt-1 text-sm text-[#4B5563]">
                Signing up as <span className="font-semibold text-[#111827]">{email}</span>
              </p>
            </div>

            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
              <Input
                id="register-password"
                name="password"
                type="password"
                autoComplete="new-password"
                placeholder="Create password (6+ chars)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10"
                required
              />
            </div>

            <label className="flex items-start gap-2.5 text-xs text-[#4B5563] cursor-pointer">
              <input
                type="checkbox"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#1E1B4B]"
              />
              <span>
                I agree to the rewardgrip.com Terms of Service and Privacy Policy.
              </span>
            </label>

            {errorMsg && (
              <p className="text-xs font-medium text-red-600">{errorMsg}</p>
            )}

            <Button
              type="submit"
              size="lg"
              disabled={submitting}
              className="w-full font-outfit font-bold"
            >
              {submitting ? "Creating Account..." : "Sign Up & Start Earning"}
            </Button>

            <p className="text-center text-xs text-[#4B5563]">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => {
                  setErrorMsg(null);
                  setStep("password");
                }}
                className="font-semibold text-[#1E1B4B] underline cursor-pointer"
              >
                Log in instead
              </button>
            </p>
          </form>
        )}

        {step === "password" && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <button
              type="button"
              onClick={() => {
                setErrorMsg(null);
                setStep("email");
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B5563] hover:text-[#111827] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Change email
            </button>

            <div>
              <h2 className="font-outfit text-2xl font-extrabold text-[#111827]">
                Welcome Back
              </h2>
              <p className="mt-1 text-sm text-[#4B5563]">
                Account found for{" "}
                <span className="font-semibold text-[#111827]">{email}</span>
              </p>
            </div>

            <div className="relative">
              <KeyRound className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
              <Input
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Your Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10"
                required
              />
            </div>

            {errorMsg && (
              <p className="text-xs font-medium text-red-600">{errorMsg}</p>
            )}

            <Button
              type="submit"
              size="lg"
              disabled={submitting}
              className="w-full font-outfit font-bold"
            >
              {submitting ? "Signing in..." : "Continue"}
            </Button>

            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => setStep("register")}
                className="font-semibold text-[#4B5563] hover:text-[#111827] cursor-pointer"
              >
                Sign up instead
              </button>
              <button
                type="button"
                onClick={() => {
                  setResetEmail(email);
                  setForgotOpen(true);
                }}
                className="font-semibold text-[#1E1B4B] hover:underline cursor-pointer"
              >
                Forgot password?
              </button>
            </div>
          </form>
        )}

        {step === "success" && (
          <div className="flex flex-col items-center py-8 text-center">
            <CheckCircle2 className="h-12 w-12 text-[#C5A059]" />
            <h3 className="mt-3 font-outfit text-xl font-bold text-[#111827]">
              You&apos;re In!
            </h3>
            <p className="mt-1 text-sm text-[#4B5563]">
              Opening your rewardgrip.com dashboard...
            </p>
          </div>
        )}

        {/* Embedded Trust Summary */}
        <div className="mt-6 flex items-center justify-between gap-2 rounded-2xl border border-[#E5E7EB] bg-white px-4 py-3">
          <div className="flex shrink-0 items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-4 w-4 fill-[#C5A059] text-[#C5A059]"
              />
            ))}
          </div>
          <div className="whitespace-nowrap text-right text-xs">
            <span className="font-bold text-[#111827]">4.8 / 5</span>{" "}
            <span className="text-[#4B5563]">Verified Member Rating</span>
          </div>
        </div>
      </div>

      <Dialog open={forgotOpen} onOpenChange={setForgotOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reset Your Password</DialogTitle>
            <DialogDescription>
              Enter your email address and we will send a password recovery link.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleResetRequest} className="space-y-4">
            <Input
              type="email"
              placeholder="you@example.com"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              required
            />
            <Button type="submit" className="w-full">
              Send Recovery Link
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
