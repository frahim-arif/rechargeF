
"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../Components/Navbar";
import Image from "next/image";

import {
  Smartphone,
  Tv,
  Receipt,
  Wallet,
  ShieldCheck,
  Zap,
  ArrowRight,
  CheckCircle2,
  BadgeIndianRupee,
  FileText,
} from "lucide-react";

const API =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export default function HomePage() {
  const [user, setUser] = useState(null);
  const [walletBalance, setWalletBalance] = useState(null);
  const [walletLoading, setWalletLoading] = useState(true);
  const [walletError, setWalletError] = useState(false);

  // Load logged-in user and actual wallet balance
  const fetchHomeData = useCallback(async () => {
    try {
      const storedUser = localStorage.getItem("user");
      const token = localStorage.getItem("token");
      console.log("HOME USER:", !!storedUser);
console.log("HOME TOKEN:", !!token);
console.log("API URL:", API);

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
        headers: {
          Authorization: `Bearer ${token}`,
        },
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
      const updatedUser = {
        ...parsedUser,
        wallet: balance,
      };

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

    const handleFocus = () => {
      fetchHomeData();
    };

    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener("focus", handleFocus);
    };
  }, [fetchHomeData]);

  const formattedBalance =
    walletBalance === null
      ? "—"
      : walletBalance.toLocaleString("en-IN", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        });

  const services = [
    {
      title: "Mobile Recharge",
      desc: "Recharge Jio, Airtel, Vi & BSNL instantly.",
      icon: <Smartphone size={30} />,
      href: "/recharge",
      color: "from-blue-500 to-cyan-500",
      status: "Explore",
      button: "Recharge Now",
    },
    {
      title: "DTH Recharge",
      desc: "Recharge Tata Play, Airtel DTH & Dish TV.",
      icon: <Tv size={30} />,
      href: "/dth",
      color: "from-pink-500 to-red-500",
      status: "Explore",
      button: "Recharge",
    },
    {
      title: "BBPS Bill Payment",
      desc: "Electricity, Gas, Water & Broadband Bills.",
      icon: <Receipt size={30} />,
      href: "/bbps",
      color: "from-green-500 to-emerald-600",
      status: "Explore",
      button: "Pay Bill",
    },
    {
      title: "Money Transfer",
      desc: "Transfer money to any bank account instantly.",
      icon: <Wallet size={30} />,
      href: "/dmt",
      color: "from-orange-500 to-yellow-500",
      status: "Explore",
      button: "Transfer",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-slate-50 text-slate-900">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,#dbeafe,transparent_34%),radial-gradient(circle_at_top_right,#ede9fe,transparent_30%),radial-gradient(circle_at_bottom,#dcfce7,transparent_24%)]" />

      <Navbar />

      {/* HERO */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-2">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow-sm">
            🚀 Recharge • BBPS • DMT Platform
          </div>

          <h1 className="mt-4 text-3xl font-extrabold leading-[1.1] tracking-tight text-slate-900 md:text-4xl lg:text-5xl">
            <br />

            <span className="mt-2 inline-block bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 bg-clip-text text-3xl font-black tracking-wide text-transparent md:text-4xl lg:text-5xl">
              Fast & Secure
            </span>
          </h1>

          <p className="mt-8 max-w-1xl text-xl font-medium leading-9 text-slate-600 md:text-1xl">
            Experience{" "}
            <span className="text-blue-400">Mobile Recharge</span>,{" "}
            <span className="text-pink-400">DTH Recharge</span>,{" "}
            <span className="text-emerald-400">BBPS Bill Payments</span>{" "}
            and{" "}
            <span className="text-orange-400">
              Domestic Money Transfer
            </span>
          </p>

          <br />

          <div className="relative z-20 mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              href={user ? "/dashboard" : "/register"}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-8 py-4 text-lg font-bold text-white shadow-xl shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              {user ? "Go to Dashboard" : "Create Account"}
              <ArrowRight size={22} />
            </Link>

            <Link
              href={user ? "/recharge" : "/login"}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 px-8 py-4 text-lg font-bold text-slate-700 shadow-sm transition hover:bg-slate-50"
            >
              {user ? "Recharge Now" : "Login"}
              <ArrowRight size={22} />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              ["Instant Recharge", <Zap key="zap" size={24} />],
              ["Secure Payments", <ShieldCheck key="shield" size={24} />],
              ["Wallet System", <Wallet key="wallet" size={24} />],
            ].map(([title, icon]) => (
              <div
                key={title}
                className="flex items-center gap-3 rounded-2xl border border-white bg-white/80 p-4 shadow-sm backdrop-blur"
              >
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  {icon}
                </div>
                <p className="font-bold text-slate-800">{title}</p>
              </div>
            ))}
          </div>
        </div>

        {/* WALLET CARD */}
        <div className="relative px-4 md:px-0">
          <div className="pointer-events-none absolute -inset-3 rounded-[40px] bg-gradient-to-r from-blue-300/50 to-indigo-300/50 blur-2xl md:-inset-6 md:rounded-[48px] md:blur-3xl" />

          <div className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-blue-600 via-indigo-700 to-slate-950 p-5 text-white shadow-2xl md:rounded-[36px] md:p-8">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-blue-300/20 blur-3xl" />

            {/* HEADER */}
            <div className="relative flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-blue-100">
                  RechargeF Wallet
                </p>

                <h2 className="mt-1 text-2xl font-black leading-tight md:text-3xl">
                  Smart Balance
                </h2>
              </div>

              <div className="shrink-0 rounded-2xl border border-white/20 bg-white/15 p-3 backdrop-blur md:p-4">
                <Wallet size={30} className="md:size-[34px]" />
              </div>
            </div>

            {/* BALANCE BOX */}
            <div className="relative mt-7 rounded-3xl border border-white/20 bg-white/10 p-5 backdrop-blur-xl md:mt-8 md:p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg">
                    <Wallet size={18} className="text-white" />
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wider text-blue-200">
                      Available Balance
                    </p>

                    <p className="text-sm font-semibold text-white">
                      RechargeF Wallet
                    </p>
                  </div>
                </div>

                <span className="flex items-center gap-2 rounded-full border border-emerald-300/30 bg-gradient-to-r from-emerald-400 to-green-500 px-4 py-2 text-xs font-bold text-white shadow-lg">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                  {walletLoading
                    ? "Loading"
                    : walletError
                    ? "Unavailable"
                    : user
                    ? "Connected"
                    : "Guest"}
                </span>
              </div>

              <h1 className="mt-3 break-all text-4xl font-black tracking-tight md:text-6xl">
                ₹{formattedBalance}
              </h1>

              {walletError && (
                <p className="mt-2 text-xs font-medium text-red-200">
                  Unable to load balance. Please refresh the page.
                </p>
              )}

              {!user && (
                <p className="mt-2 text-xs text-blue-200">
                  Login to view your wallet balance.
                </p>
              )}

              <div className="mt-6 grid grid-cols-2 gap-3">
                <Link
                  href={user ? "/wallet" : "/login"}
                  className="rounded-2xl bg-white px-3 py-3 text-center text-sm font-bold text-blue-700 shadow-lg transition hover:scale-[1.02] md:text-base"
                >
                  Add Money
                </Link>

                <Link
                  href={user ? "/recharge" : "/login"}
                  className="rounded-2xl border border-white/30 px-3 py-3 text-center text-sm font-bold text-white transition hover:bg-white/10 md:text-base"
                >
                  Recharge
                </Link>
              </div>
            </div>

            {/* STATS */}
            <div className="relative mt-5 grid grid-cols-3 gap-2 text-center md:mt-6 md:gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-3 backdrop-blur md:p-4">
                <h3 className="text-lg font-black md:text-2xl">24/7</h3>
                <p className="mt-1 text-[11px] text-blue-100 md:text-xs">
                  Service
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-3 backdrop-blur md:p-4">
                <h3 className="text-lg font-black md:text-2xl">BBPS</h3>
                <p className="mt-1 text-[11px] text-blue-100 md:text-xs">
                  Bills
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-3 backdrop-blur md:p-4">
                <h3 className="text-lg font-black md:text-2xl">DMT</h3>
                <p className="mt-1 text-[11px] text-blue-100 md:text-xs">
                  Transfer
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <h1 className="text-center text-2xl">Our Services</h1>

      <div className="mt-10 grid gap-6 px-5 md:grid-cols-4 md:px-0">
        {services.map((service) => (
          <Link
            key={service.title}
            href={service.href}
            className="group relative overflow-hidden rounded-3xl border border-slate-200 p-4 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl md:p-6"
          >
            <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-blue-50 blur-3xl transition-all group-hover:bg-blue-100 md:h-32 md:w-32" />

            <div className="relative flex items-start gap-4 md:items-center md:gap-5">
              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${service.color} text-white shadow-lg transition duration-300 group-hover:rotate-6 group-hover:scale-110 md:h-20 md:w-20 md:rounded-3xl`}
              >
                {service.icon}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-bold leading-tight text-slate-900 md:text-2xl">
                    {service.title}
                  </h3>

                  <span className="shrink-0 rounded-full bg-blue-100 px-2.5 py-1 text-[10px] font-bold text-blue-600 md:px-3 md:text-xs">
                    {service.status}
                  </span>
                </div>

                <p className="mt-2 text-xs leading-5 text-slate-600 md:text-base md:leading-7">
                  {service.desc}
                </p>

                <span
                  className={`mt-4 inline-block rounded-xl bg-gradient-to-r ${service.color} px-4 py-2.5 text-xs font-bold text-white transition duration-300 group-hover:scale-105 md:mt-5 md:px-5 md:py-3 md:text-sm`}
                >
                  {service.button}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* INFO */}
      <section className="mx-auto max-w-7xl px-4 pb-20 md:px-8 md:pb-24">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* LEFT CARD */}
          <div className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-slate-950 via-slate-900 to-blue-900 p-6 text-white shadow-2xl md:rounded-[34px] md:p-10">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-500/20 blur-3xl" />

            <div className="relative">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-500/20">
                <BadgeIndianRupee
                  size={34}
                  className="text-green-400"
                />
              </div>

              <h2 className="mt-6 text-2xl font-black leading-tight md:text-4xl">
                Wallet Based Secure System
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-300 md:text-lg">
                Har recharge, BBPS bill payment aur DMT transaction wallet
                balance se securely process hota hai. Fast, safe aur
                reliable experience.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold backdrop-blur">
                  🔒 Secure
                </span>

                <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold backdrop-blur">
                  ⚡ Instant
                </span>

                <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold backdrop-blur">
                  🇮🇳 BBPS Ready
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="rounded-[30px] border border-slate-200 p-6 shadow-xl md:rounded-[34px] md:p-10">
            <h2 className="text-2xl font-black text-slate-900 md:text-4xl">
              Why RechargeF?
            </h2>

            <p className="mt-3 text-sm text-slate-500 md:text-base">
              Everything you need to run your recharge business efficiently.
            </p>

            <div className="mt-8 space-y-5">
              {[
                "Mobile Recharge & BBPS Services",
                "Domestic Money Transfer (DMT)",
                "Admin Dashboard with Reports",
                "Wallet & MongoDB Transaction History",
              ].map((text) => (
                <div
                  key={text}
                  className="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 transition hover:bg-blue-50"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-100">
                    <CheckCircle2 size={20} className="text-green-600" />
                  </div>

                  <p className="text-sm font-semibold leading-6 text-slate-700 md:text-lg">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <div className="overflow-hidden rounded-[36px] bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white shadow-2xl md:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <FileText size={42} className="text-blue-100" />

              <h2 className="mt-5 text-4xl font-black">
                Track every transaction
              </h2>

              <p className="mt-4 max-w-xl text-blue-100">
                Recharge, BBPS aur DMT ki history user aur admin dono ke
                liye clear report ke saath.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
              <Link
                href={user ? "/transactions" : "/login"}
                className="rounded-2xl bg-white px-7 py-4 text-center font-bold text-blue-700"
              >
                View Transactions
              </Link>

              <Link
                href={user ? "/wallet" : "/register"}
                className="rounded-2xl border border-white/30 px-7 py-4 text-center font-bold text-white"
              >
                {user ? "Add Wallet Money" : "Get Started"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-gradient-to-br from-slate-50 to-white py-10">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            {/* LOGO */}
            <div className="flex flex-col items-center gap-3 text-center md:flex-row md:items-center md:text-left">
              <Image
                src="/log.png"
                alt="RechargeF"
                width={60}
                height={60}
                className="h-14 w-auto md:h-16"
                priority
              />

              <div>
                <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                  India's Smart Recharge, BBPS & Money Transfer Platform.
                  Fast, Secure and Reliable Digital Payments.
                </p>
              </div>
            </div>

            {/* QUICK LINKS */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-slate-600">
              <Link href="/" className="transition hover:text-blue-600">
                Home
              </Link>

              <Link
                href="/recharge"
                className="transition hover:text-blue-600"
              >
                Recharge
              </Link>

              <Link
                href="/bbps"
                className="transition hover:text-blue-600"
              >
                BBPS
              </Link>

              <Link
                href="/wallet"
                className="transition hover:text-blue-600"
              >
                Wallet
              </Link>

              <Link
                href="/contact"
                className="transition hover:text-blue-600"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* BOTTOM */}
          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-center md:flex-row">
            <p className="text-sm text-slate-500">
              © 2026{" "}
              <span className="font-semibold text-slate-700">
                RechargeF
              </span>
              . All rights reserved.
            </p>

            <p className="text-sm text-slate-500">
              Made with ❤️ in India
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
