"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../Components/Navbar";

import {
  Smartphone,
  Tv,
  Receipt,
  Send,
  ShieldCheck,
  Zap,
  Wallet,
  Plus,
  Eye,
  EyeOff,
  RefreshCw,
  ChevronRight,
  History,
  House,
  UserRound,
  CheckCircle2,
  Landmark,
} from "lucide-react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

/* ---------- static data ---------- */

const SERVICES = [
  {
    title: "Mobile",
    desc: "Jio, Airtel, Vi, BSNL",
    icon: Smartphone,
    href: "/recharge",
    tint: "bg-sky-100 text-sky-700",
  },
  {
    title: "DTH",
    desc: "Tata Play, Dish TV",
    icon: Tv,
    href: "/dth",
    tint: "bg-rose-100 text-rose-700",
  },
  {
    title: "Bills",
    desc: "Electricity, gas, water",
    icon: Receipt,
    href: "/bbps",
    tint: "bg-emerald-100 text-emerald-700",
  },
  {
    title: "Transfer",
    desc: "To any bank account",
    icon: Send,
    href: "/dmt",
    tint: "bg-amber-100 text-amber-700",
  },
];

const HIGHLIGHTS = [
  { icon: Zap, title: "Instant recharge", text: "Paid from wallet in seconds." },
  { icon: ShieldCheck, title: "Secure payments", text: "Every transaction is logged." },
  { icon: Landmark, title: "BBPS ready", text: "All utility bills in one place." },
];

const BENEFITS = [
  "Mobile recharge & BBPS bills",
  "Domestic money transfer",
  "Admin dashboard & reports",
  "Full wallet history",
];

const TABS = [
  { label: "Home", href: "/", icon: House },
  { label: "Recharge", href: "/recharge", icon: Smartphone },
  { label: "Wallet", href: "/wallet", icon: Wallet },
  { label: "History", href: "/transactions", icon: History },
  { label: "Account", href: "/dashboard", icon: UserRound },
];

const CARD_PATTERN = {
  backgroundImage:
    "repeating-linear-gradient(135deg, rgba(255,255,255,0.045) 0 1px, transparent 1px 12px)",
};

/* ---------- page ---------- */

export default function HomePage() {
  const pathname = usePathname();

  const [user, setUser] = useState(null);
  const [walletBalance, setWalletBalance] = useState(null);
  const [walletLoading, setWalletLoading] = useState(true);
  const [walletError, setWalletError] = useState(false);
  const [hideBalance, setHideBalance] = useState(false);

  // Load logged-in user and actual wallet balance
  const fetchHomeData = useCallback(async () => {
    try {
      const storedUser = localStorage.getItem("user");
      const token = localStorage.getItem("token");

      if (!storedUser) {
        setUser(null);
        setWalletBalance(null);
        setWalletLoading(false);
        setWalletError(false);
        return;
      }

      let parsedUser;

      try {
        parsedUser = JSON.parse(storedUser);
      } catch {
        localStorage.removeItem("user");
        setUser(null);
        setWalletBalance(null);
        setWalletLoading(false);
        return;
      }

      setUser(parsedUser);

      if (!token) {
        setWalletBalance(null);
        setWalletLoading(false);
        return;
      }

      setWalletLoading(true);
      setWalletError(false);

      const response = await axios.get(`${API}/wallet/balance`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.data?.success === false) {
        throw new Error("Wallet balance could not be loaded");
      }

      const balance = Number(
        response.data?.wallet ?? response.data?.balance ?? 0
      );

      if (!Number.isFinite(balance)) {
        throw new Error("Invalid wallet balance received");
      }

      setWalletBalance(balance);

      // Update local user cache with the latest balance
      const updatedUser = { ...parsedUser, wallet: balance };
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
    } catch (error) {
      console.error("Home Wallet Error:", error);
      setWalletBalance(null);
      setWalletError(true);

      if (error.response?.status === 401) {
        setUser(null);
      }
    } finally {
      setWalletLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHomeData();

    const handleFocus = () => fetchHomeData();
    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, [fetchHomeData]);

  const formattedBalance =
    walletBalance === null
      ? "—"
      : walletBalance.toLocaleString("en-IN", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        });

  const firstName = (user?.name || user?.fullName || "").trim().split(" ")[0];
  const greeting = user ? `Hi${firstName ? `, ${firstName}` : ""}` : "Welcome";

  const statusLabel = walletLoading
    ? "Updating"
    : walletError
    ? "Offline"
    : user
    ? "Live"
    : "Guest";

  return (
    <main className="min-h-screen bg-[#F3F5FA] pb-24 text-[#0B1437] md:pb-0">
      <Navbar />

      <div className="mx-auto max-w-5xl px-4 pt-4 md:px-6 md:pt-8">
        <div className="grid gap-5 lg:grid-cols-[340px_1fr] lg:gap-7">
          {/* ---------------- LEFT: WALLET ---------------- */}
          <aside className="space-y-3 lg:sticky lg:top-[88px] lg:self-start">
            <section
              style={CARD_PATTERN}
              className="relative overflow-hidden rounded-3xl bg-[#0B1437] p-5 text-white shadow-[0_20px_50px_-22px_rgba(11,20,55,0.7)]"
            >
              {/* lime glow, the one bold accent */}
              <div className="pointer-events-none absolute -right-10 -top-14 h-40 w-40 rounded-full bg-[#C6F432]/25 blur-3xl" />

              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10">
                    <Wallet size={14} />
                  </span>
                  <p className="text-xs font-semibold text-slate-300">
                    {greeting} · Wallet
                  </p>
                </div>

                <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      walletError
                        ? "bg-red-400"
                        : user
                        ? "bg-[#C6F432]"
                        : "bg-slate-400"
                    }`}
                  />
                  {statusLabel}
                </span>
              </div>

              <div className="relative mt-4 flex items-center gap-2">
                {walletLoading ? (
                  <div className="h-9 w-40 animate-pulse rounded-lg bg-white/10" />
                ) : (
                  <p className="break-all text-[32px] font-black leading-none tracking-tight">
                    {hideBalance ? "₹ ••••" : `₹${formattedBalance}`}
                  </p>
                )}

                {user && (
                  <button
                    type="button"
                    onClick={() => setHideBalance((v) => !v)}
                    aria-label={hideBalance ? "Show balance" : "Hide balance"}
                    className="rounded-full bg-white/10 p-1.5 text-slate-200 transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6F432]"
                  >
                    {hideBalance ? <Eye size={14} /> : <EyeOff size={14} />}
                  </button>
                )}
              </div>

              {walletError && (
                <button
                  type="button"
                  onClick={fetchHomeData}
                  className="relative mt-2 flex items-center gap-1.5 text-xs font-semibold text-red-200 underline-offset-4 hover:underline"
                >
                  <RefreshCw size={12} />
                  Couldn&apos;t load balance. Tap to retry
                </button>
              )}

              {!user && (
                <p className="relative mt-2 text-xs text-slate-300">
                  Log in to see your balance and start paying.
                </p>
              )}

              <div className="relative mt-4 grid grid-cols-2 gap-2">
                <Link
                  href={user ? "/wallet" : "/login"}
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-[#C6F432] py-2.5 text-sm font-extrabold text-[#0B1437] transition active:scale-[0.97]"
                >
                  <Plus size={15} strokeWidth={3} />
                  Add money
                </Link>

                <Link
                  href={user ? "/recharge" : "/register"}
                  className="flex items-center justify-center rounded-xl border border-white/20 py-2.5 text-sm font-bold transition hover:bg-white/10 active:scale-[0.97]"
                >
                  {user ? "Recharge" : "Sign up"}
                </Link>
              </div>
            </section>

            <Link
              href={user ? "/transactions" : "/login"}
              className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 ring-1 ring-[#E3E7F1] transition active:scale-[0.98]"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF1FB] text-[#3A4BD1]">
                  <History size={17} />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-bold">
                    Transaction history
                  </span>
                  <span className="block text-xs text-slate-500">
                    Recharge, bills & transfers
                  </span>
                </span>
              </span>
              <ChevronRight className="text-slate-400" size={18} />
            </Link>
          </aside>

          {/* ---------------- RIGHT: CONTENT ---------------- */}
          <div className="space-y-6">
            {/* SERVICES */}
            <section id="services" className="scroll-mt-24">
              <h2 className="mb-2.5 text-base font-extrabold md:text-lg">
                Pay & recharge
              </h2>

              <div className="grid grid-cols-4 gap-2 md:gap-3">
                {SERVICES.map(({ title, desc, icon: Icon, href, tint }) => (
                  <Link
                    key={title}
                    href={href}
                    className="flex flex-col items-center gap-2 rounded-2xl bg-white p-3 text-center ring-1 ring-[#E3E7F1] transition hover:shadow-md active:scale-95 md:flex-col md:items-start md:p-4 md:text-left"
                  >
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl md:h-11 md:w-11 ${tint}`}
                    >
                      <Icon size={20} />
                    </span>

                    <span>
                      <span className="block text-xs font-extrabold md:text-sm">
                        {title}
                      </span>
                      <span className="mt-0.5 hidden text-xs leading-4 text-slate-500 md:block">
                        {desc}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            {/* HIGHLIGHTS: swipe on mobile, 3 columns on desktop */}
            <section>
              <div className="-mx-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
                {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
                  <div
                    key={title}
                    className="flex w-[72%] shrink-0 snap-start items-center gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-[#E3E7F1] md:w-auto"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B1437] text-[#C6F432]">
                      <Icon size={17} />
                    </span>
                    <span className="leading-tight">
                      <span className="block text-sm font-extrabold">
                        {title}
                      </span>
                      <span className="mt-0.5 block text-xs text-slate-500">
                        {text}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* WALLET SYSTEM */}
            <section className="rounded-3xl bg-white p-5 ring-1 ring-[#E3E7F1] md:p-6">
              <h2 className="text-base font-extrabold md:text-lg">
                One wallet for everything
              </h2>
              <p className="mt-1 max-w-md text-sm text-slate-500">
                Every recharge, bill and transfer is paid from your wallet, so
                you always know what you spent.
              </p>

              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {BENEFITS.map((text) => (
                  <li
                    key={text}
                    className="flex items-center gap-2.5 rounded-xl bg-[#F3F5FA] px-3 py-2.5"
                  >
                    <CheckCircle2
                      size={16}
                      className="shrink-0 text-emerald-600"
                    />
                    <span className="text-xs font-semibold md:text-sm">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:flex">
                <Link
                  href={user ? "/dashboard" : "/register"}
                  className="rounded-xl bg-[#0B1437] px-5 py-2.5 text-center text-sm font-bold text-white transition active:scale-[0.97]"
                >
                  {user ? "Open dashboard" : "Create account"}
                </Link>
                <Link
                  href={user ? "/wallet" : "/login"}
                  className="rounded-xl border border-[#D5DAE8] px-5 py-2.5 text-center text-sm font-bold transition hover:bg-[#F3F5FA] active:scale-[0.97]"
                >
                  {user ? "Add money" : "Login"}
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* FOOTER (desktop) */}
      <footer className="mt-12 hidden border-t border-[#E3E7F1] bg-white py-6 md:block">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-6">
          <div className="flex items-center gap-3">
            <Image
              src="/log.png"
              alt="RechargeF"
              width={36}
              height={36}
              className="h-9 w-auto"
            />
            <p className="max-w-xs text-xs leading-5 text-slate-500">
              India&apos;s smart recharge, BBPS and money transfer platform.
            </p>
          </div>

          <nav className="flex items-center gap-5 text-xs font-semibold text-slate-600">
            <Link href="/" className="hover:text-[#3A4BD1]">Home</Link>
            <Link href="/recharge" className="hover:text-[#3A4BD1]">Recharge</Link>
            <Link href="/bbps" className="hover:text-[#3A4BD1]">BBPS</Link>
            <Link href="/wallet" className="hover:text-[#3A4BD1]">Wallet</Link>
            <Link href="/contact" className="hover:text-[#3A4BD1]">Contact</Link>
          </nav>
        </div>

        <p className="mx-auto mt-4 max-w-5xl px-6 text-xs text-slate-400">
          © 2026 RechargeF. All rights reserved. Made in India.
        </p>
      </footer>

      {/* MOBILE FLOATING TAB BAR */}
      <nav
        aria-label="Quick navigation"
        className="fixed inset-x-4 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 md:hidden"
      >
        <ul className="mx-auto flex max-w-sm items-center justify-between rounded-full bg-[#0B1437] p-1.5 shadow-[0_12px_30px_-8px_rgba(11,20,55,0.6)]">
          {TABS.map(({ label, href, icon: Icon }) => {
            const active = pathname === href;
            const needsLogin = !user && href !== "/" && href !== "/recharge";

            return (
              <li key={label}>
                <Link
                  href={needsLogin ? "/login" : href}
                  aria-label={label}
                  aria-current={active ? "page" : undefined}
                  className={`flex h-11 items-center justify-center gap-1.5 rounded-full transition-all duration-200 active:scale-95 ${
                    active
                      ? "bg-[#C6F432] px-4 text-[#0B1437]"
                      : "w-11 text-slate-300"
                  }`}
                >
                  <Icon size={19} />
                  {active && (
                    <span className="text-xs font-extrabold">{label}</span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </main>
  );
}