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
  LogIn,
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
  { icon: Zap, title: "Instant recharge", text: "Paid from your wallet, done in seconds." },
  { icon: ShieldCheck, title: "Secure payments", text: "Every transaction is verified and logged." },
  { icon: Landmark, title: "BBPS ready", text: "Pay utility bills from one place." },
];

const BENEFITS = [
  "Mobile recharge & BBPS bills",
  "Domestic money transfer (DMT)",
  "Admin dashboard with reports",
  "Full wallet transaction history",
];

const TABS = [
  { label: "Home", href: "/", icon: House },
  { label: "Recharge", href: "/recharge", icon: Smartphone },
  { label: "Wallet", href: "/wallet", icon: Wallet },
  { label: "History", href: "/transactions", icon: History },
  { label: "Account", href: "/dashboard", icon: UserRound },
];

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
    ? "Unavailable"
    : user
    ? "Live"
    : "Guest";

  return (
    <main className="min-h-screen bg-[#F3F5FA] pb-28 text-[#0B1437] md:pb-0">
      {/* Desktop navbar (mobile uses the app bar + bottom tabs below) */}
      <div className="hidden md:block">
        <Navbar />
      </div>

      {/* MOBILE APP BAR */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#E3E7F1] bg-[#F3F5FA]/90 px-5 py-3 backdrop-blur md:hidden">
        <div className="flex items-center gap-3">
          <Image
            src="/log.png"
            alt="RechargeF"
            width={36}
            height={36}
            className="h-9 w-9 rounded-xl object-contain"
            priority
          />
          <div className="leading-tight">
            <p className="text-xs text-slate-500">{greeting}</p>
            <p className="text-base font-extrabold">RechargeF</p>
          </div>
        </div>

        {user ? (
          <Link
            href="/dashboard"
            aria-label="Open account"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1437] text-sm font-bold text-white active:scale-95"
          >
            {firstName ? firstName[0].toUpperCase() : <UserRound size={18} />}
          </Link>
        ) : (
          <Link
            href="/login"
            className="flex items-center gap-2 rounded-full bg-[#0B1437] px-4 py-2 text-sm font-bold text-white active:scale-95"
          >
            <LogIn size={16} />
            Login
          </Link>
        )}
      </header>

      <div className="mx-auto max-w-6xl px-5 pt-5 md:px-8 md:pt-10">
        <div className="grid gap-6 lg:grid-cols-[400px_1fr] lg:gap-8">
          {/* ---------------- LEFT: WALLET ---------------- */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <p className="mb-3 hidden text-sm font-semibold text-slate-500 md:block">
              {greeting}
            </p>

            <section className="relative overflow-hidden rounded-[28px] bg-[#0B1437] p-6 text-white shadow-[0_24px_60px_-20px_rgba(11,20,55,0.55)]">
              {/* subtle ring pattern */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full border border-white/10" />

              <div className="relative flex items-center justify-between">
                <p className="text-sm font-medium text-slate-300">
                  Wallet balance
                </p>

                <span className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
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

              <div className="relative mt-3 flex items-center gap-3">
                {walletLoading ? (
                  <div className="h-12 w-48 animate-pulse rounded-xl bg-white/10" />
                ) : (
                  <p className="break-all text-[42px] font-black leading-none tracking-tight md:text-5xl">
                    {hideBalance ? "₹ ••••" : `₹${formattedBalance}`}
                  </p>
                )}

                {user && (
                  <button
                    type="button"
                    onClick={() => setHideBalance((v) => !v)}
                    aria-label={hideBalance ? "Show balance" : "Hide balance"}
                    className="rounded-full bg-white/10 p-2 text-slate-200 transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6F432]"
                  >
                    {hideBalance ? <Eye size={16} /> : <EyeOff size={16} />}
                  </button>
                )}
              </div>

              {walletError && (
                <button
                  type="button"
                  onClick={fetchHomeData}
                  className="relative mt-3 flex items-center gap-2 text-sm font-semibold text-red-200 underline-offset-4 hover:underline"
                >
                  <RefreshCw size={14} />
                  Couldn&apos;t load balance. Tap to retry
                </button>
              )}

              {!user && (
                <p className="relative mt-3 text-sm text-slate-300">
                  Log in to see your balance and start paying.
                </p>
              )}

              <div className="relative mt-6 grid grid-cols-2 gap-3">
                <Link
                  href={user ? "/wallet" : "/login"}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-[#C6F432] px-4 py-3.5 text-[15px] font-extrabold text-[#0B1437] transition active:scale-[0.97]"
                >
                  <Plus size={18} strokeWidth={3} />
                  Add money
                </Link>

                <Link
                  href={user ? "/recharge" : "/register"}
                  className="flex items-center justify-center gap-2 rounded-2xl border border-white/20 px-4 py-3.5 text-[15px] font-bold text-white transition hover:bg-white/10 active:scale-[0.97]"
                >
                  {user ? "Recharge" : "Create account"}
                </Link>
              </div>
            </section>

            {/* quick links under wallet */}
            <Link
              href={user ? "/transactions" : "/login"}
              className="mt-4 flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#E3E7F1] transition active:scale-[0.98]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF1FB] text-[#3A4BD1]">
                  <History size={20} />
                </span>
                <div>
                  <p className="font-bold">Transaction history</p>
                  <p className="text-sm text-slate-500">
                    Recharge, bills and transfers
                  </p>
                </div>
              </div>
              <ChevronRight className="text-slate-400" size={20} />
            </Link>
          </aside>

          {/* ---------------- RIGHT: CONTENT ---------------- */}
          <div className="space-y-8">
            {/* SERVICES */}
            <section>
              <div className="mb-3 flex items-end justify-between">
                <h2 className="text-xl font-extrabold">Pay & recharge</h2>
              </div>

              <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
                {SERVICES.map(({ title, desc, icon: Icon, href, tint }) => (
                  <Link
                    key={title}
                    href={href}
                    className="group flex flex-col rounded-3xl bg-white p-4 shadow-sm ring-1 ring-[#E3E7F1] transition hover:shadow-md active:scale-[0.97] md:p-5"
                  >
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${tint} md:h-14 md:w-14`}
                    >
                      <Icon size={26} />
                    </span>

                    <p className="mt-4 text-lg font-extrabold">{title}</p>
                    <p className="mt-0.5 text-sm leading-5 text-slate-500">
                      {desc}
                    </p>
                  </Link>
                ))}
              </div>
            </section>

            {/* HIGHLIGHTS — swipeable on mobile */}
            <section>
              <h2 className="mb-3 text-xl font-extrabold">Why people use it</h2>

              <div className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
                {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
                  <div
                    key={title}
                    className="w-[78%] shrink-0 snap-start rounded-3xl bg-white p-5 ring-1 ring-[#E3E7F1] md:w-auto"
                  >
                    <Icon size={22} className="text-[#3A4BD1]" />
                    <p className="mt-3 font-extrabold">{title}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* WALLET SYSTEM INFO */}
            <section className="rounded-3xl bg-white p-6 ring-1 ring-[#E3E7F1] md:p-8">
              <h2 className="text-xl font-extrabold md:text-2xl">
                One wallet for everything
              </h2>
              <p className="mt-2 max-w-xl text-slate-500">
                Every recharge, bill payment and transfer is paid from your
                wallet balance, so you always know what you have spent.
              </p>

              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {BENEFITS.map((text) => (
                  <li
                    key={text}
                    className="flex items-center gap-3 rounded-2xl bg-[#F3F5FA] px-4 py-3"
                  >
                    <CheckCircle2
                      size={20}
                      className="shrink-0 text-emerald-600"
                    />
                    <span className="text-sm font-semibold">{text}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={user ? "/dashboard" : "/register"}
                  className="rounded-2xl bg-[#0B1437] px-6 py-3.5 text-center font-bold text-white transition active:scale-[0.98]"
                >
                  {user ? "Open dashboard" : "Create free account"}
                </Link>
                <Link
                  href={user ? "/wallet" : "/login"}
                  className="rounded-2xl border border-[#D5DAE8] px-6 py-3.5 text-center font-bold transition hover:bg-[#F3F5FA] active:scale-[0.98]"
                >
                  {user ? "Add wallet money" : "Login"}
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* FOOTER (desktop) */}
      <footer className="mt-16 hidden border-t border-[#E3E7F1] bg-white py-8 md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-8">
          <div className="flex items-center gap-4">
            <Image
              src="/log.png"
              alt="RechargeF"
              width={48}
              height={48}
              className="h-12 w-auto"
            />
            <p className="max-w-sm text-sm leading-6 text-slate-500">
              India&apos;s smart recharge, BBPS and money transfer platform.
            </p>
          </div>

          <nav className="flex items-center gap-6 text-sm font-semibold text-slate-600">
            <Link href="/" className="hover:text-[#3A4BD1]">Home</Link>
            <Link href="/recharge" className="hover:text-[#3A4BD1]">Recharge</Link>
            <Link href="/bbps" className="hover:text-[#3A4BD1]">BBPS</Link>
            <Link href="/wallet" className="hover:text-[#3A4BD1]">Wallet</Link>
            <Link href="/contact" className="hover:text-[#3A4BD1]">Contact</Link>
          </nav>
        </div>

        <p className="mx-auto mt-6 max-w-6xl px-8 text-sm text-slate-400">
          © 2026 RechargeF. All rights reserved. Made in India.
        </p>
      </footer>

      {/* MOBILE BOTTOM TAB BAR */}
      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E3E7F1] bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        <ul className="mx-auto grid max-w-md grid-cols-5">
          {TABS.map(({ label, href, icon: Icon }) => {
            const active = pathname === href;
            return (
              <li key={label}>
                <Link
                  href={user || href === "/" || href === "/recharge" ? href : "/login"}
                  aria-current={active ? "page" : undefined}
                  className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-bold"
                >
                  <span
                    className={`flex h-8 w-14 items-center justify-center rounded-full transition ${
                      active
                        ? "bg-[#0B1437] text-white"
                        : "text-slate-500"
                    }`}
                  >
                    <Icon size={20} />
                  </span>
                  <span className={active ? "text-[#0B1437]" : "text-slate-500"}>
                    {label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </main>
  );
}